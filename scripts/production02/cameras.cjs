// Real player camera. Drive the game clock, not the camera or the racers.
// Optional: PACK_CHROME_BIN, PACK_CHROME_ARGS (JSON), NODE_PATH for playwright-core.
const {chromium}=require('playwright-core'),fs=require('node:fs/promises'),path=require('node:path');
const [url,dir,subset='']=process.argv.slice(2);
const stops=[['01-grid',12],['02-press',-69],['03-transfer',-188],['04-hoist',-349],['05-robot',-475],['05-optics',-519],['06-die',-669],['06-buffer',-700],['07-elevator',-866],['08-cascade',-997],['09-quay',-1200],['09-arrival',-1330]];
(async()=>{await fs.mkdir(dir,{recursive:true});const b=await chromium.launch({executablePath:process.env.PACK_CHROME_BIN,args:JSON.parse(process.env.PACK_CHROME_ARGS||'[]')});try{
  const p=await b.newPage({viewport:{width:1440,height:810},deviceScaleFactor:1}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});await p.goto(url);await p.waitForFunction(()=>window.__PACK_ATTACK__?.ready,null,{polling:150,timeout:180000});await p.evaluate(()=>document.fonts.ready);
  const run=s=>p.evaluate(`(()=>{const {manager:m,engine:e}=__PACK_ATTACK__;${s}})()`);
  await run("e.setQuality('HIGH');m.startRace(2026)");const spots=[];
  for(const [name,z] of stops){const selected=!subset||subset.split(',').includes(name);
    const row=await run(`const p=m.getPlayerState(),render=e.render;try{e.render=()=>{};m.autoPilotPlayer=true;if('${name}'==='01-grid')m.updateFrame(1/60);else{for(let i=0;i<12000&&p.z>${z}&&m.phase!=='RESULTS';i++)m.updateFrame(1/60);}}finally{e.render=render}if(${selected})e.render();return {z:p.z,x:p.x,y:p.y,rank:p.liveRank,time:m.raceTime,camera:e.camera.position.toArray(),quaternion:e.camera.quaternion.toArray(),fov:e.camera.fov,calls:e.renderer.info.render.calls,triangles:e.renderer.info.render.triangles}`);
    if(selected){await p.screenshot({path:path.join(dir,name+'.jpg'),type:'jpeg',quality:91,timeout:120000});console.log(name,row.z,row.calls,row.triangles)}spots.push({name,...row});}
  await fs.writeFile(path.join(dir,'observations.json'),JSON.stringify({seed:2026,preset:'HIGH',viewport:[1440,810],errors,spots},null,2)+'\n');if(errors.length)throw Error(errors.join('\n'));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
