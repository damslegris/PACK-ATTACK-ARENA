/* Usage: use the browser environment documented in review_paddock.cjs.
 * node scripts/capture_atelier.cjs <url> <output-dir> [--levage-only]
 * Captures the real canvas AND the live HUD. No camera assignments.
 */
const {chromium} = require('playwright-core');
const fs = require('node:fs/promises'), path = require('node:path');
(async()=>{
  const url=process.argv[2],out=path.resolve(process.argv[3]),single=process.argv.includes('--levage-only');
  await fs.mkdir(out,{recursive:true});
  const b=await chromium.launch({executablePath:process.env.PACK_CHROME_BIN,args:JSON.parse(process.env.PACK_CHROME_ARGS||'[]')});
  try{
    const p=await b.newPage({viewport: single?{width:1280,height:720}:{width:1440,height:900},deviceScaleFactor:1});
    const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
    await p.addInitScript(()=>{window.nativeFrame=requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0});
    await p.goto(url);await p.waitForFunction(()=>window.__PACK_ATTACK__?.ready,null,{polling:150,timeout:120000});await p.evaluate(()=>document.fonts.ready);
    const run=body=>p.evaluate(`(()=>{const {manager:m,engine:e}=__PACK_ATTACK__;${body}})()`);
    const viewport=async(w,h)=>{await p.setViewportSize({width:w,height:h});await p.evaluate(()=>new Promise(resolve=>nativeFrame(()=>nativeFrame(resolve))));await run('e.handleResize()');};
    const shot=async name=>{await p.screenshot({path:path.join(out,name+'.jpg'),type:'jpeg',quality:94,timeout:90000});console.log('Captured',name)};
    async function field(name,z){const info=await run(`const p=m.getPlayerState(),render=e.render;
      try{e.render=()=>{};while(p.z>${z}+3&&m.raceTime<190)m.fastForwardSimulation(m.raceTime+.18);
        m.autoPilotPlayer=true;for(let i=0;i<180&&p.z>${z};i++)m.updateFrame(1/60);}finally{e.render=render;}
      e.render();return {station:p.z,x:p.x,y:p.y,time:m.raceTime,rank:p.liveRank,camera:e.camera.position.toArray(),calls:e.renderer.info.render.calls,triangles:e.renderer.info.render.triangles}`);
      await shot(name);return {name,...info};}
    await run("e.setQuality('HIGH');m.updateFrame(1/60)");
    if(!single){
      await shot('00-menu');await run('m.enterGarage();m.updateFrame(1/60)');await shot('01-garage');await viewport(1600,900);
      await run('m.startRace(2026);m.updateFrame(1/60)');await shot('02-grid');const locations=[];
      for(const [name,z] of [['03-intake',-69],['04-transfer',-188],['05-optics',-519],['06-summit',-947],['07-descent',-998],['08-runout',-1192]])locations.push(await field(name,z));
      await fs.writeFile(path.join(out,'locations.json'),JSON.stringify(locations,null,2)+'\n');
    }
    await viewport(1280,720);await run('m.startRace(2026)');const extra=[];
    for(const [name,z] of [['09-levage',-349],['10-compactage',-669],['11-transbordeur',-862],['12-expedition',-1331]]){
      extra.push(await field(name,z));if(single)break;
    }
    await fs.writeFile(path.join(out,single?'levage-observation.json':'extra.json'),JSON.stringify(extra,null,2)+'\n');
    if(errors.length)throw Error(errors.join('\n'));
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
