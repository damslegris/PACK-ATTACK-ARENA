/* Optional production QA, not a runtime dependency. Install playwright-core
 * outside the checkout and set NODE_PATH, PACK_CHROME_BIN and PACK_CHROME_ARGS
 * (a JSON array). Run with a game URL, an output dir and optional --film.
 * The page's own updateFrame/physics, sounds and DOM are used, but its RAF is
 * driven in fixed increments. This is NOT a real-time FPS benchmark. */
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
const url=process.argv[2]||'http://127.0.0.1:8080',out=path.resolve(process.argv[3]||'.cache/review');
// Keep the UI regression and the timing windows independently runnable: a long
// film encode must not contend with a reported native-callback measurement.
async function measure(page,run,report){
    await page.setViewportSize({width:848,height:480});await run('m.selectedFactionIdx=0;m.startRace(2026);');
    report.costSamples=[];
    for(const quality of ['PERFORMANCE','HIGH']){
      const stats=await run(`e.setQuality('${quality}');m.updateFrame(1/60);const gl=e.renderer.getContext(),pixel=new Uint8Array(4),durations=[];for(let i=0;i<4;i++){const t=performance.now();e.render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);if(i)durations.push(+(performance.now()-t).toFixed(2));}return {station:'grid',quality:e.quality,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],synchronousFrameMs:durations,calls:e.renderer.info.render.calls,triangles:e.renderer.info.render.triangles};`);report.costSamples.push(stats);
    }
    report.callbackSample=await run(`e.setQuality('PERFORMANCE');m.startRace(2026);const render=e.render;try{e.render=()=>{};m.fastForwardSimulation(5.6)}finally{e.render=render}m.autoPilotPlayer=true;
      return new Promise(resolve=>{const intervals=[],draws=[],tri=[];let prior=0;const tick=now=>{const delta=prior?now-prior:16.67;prior=now;m.updateFrame(delta/1000);intervals.push(delta);draws.push(e.renderer.info.render.calls);tri.push(e.renderer.info.render.triangles);
      if(intervals.length<26)return paNativeRAF(tick);m.autoPilotPlayer=false;const vals=intervals.slice(6).sort((a,b)=>a-b),mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length;
      resolve({description:'Native RAF drives real updateFrame and WebGL. Warmup 6, 20 intervals. Not display/compositor feedback.',quality:e.quality,n:vals.length,callbackHz:1000/mean(vals),p50ms:vals[9],p95ms:vals[18],maxMs:vals.at(-1),meanCalls:mean(draws.slice(6)),meanTriangles:mean(tri.slice(6)),endStation:m.getPlayerState().z});};paNativeRAF(tick);});`);
}
(async()=>{
  await fs.mkdir(out,{recursive:true});const film=process.argv.includes('--film'),production02=process.argv.includes('--production02');
  if(film)await fs.mkdir(path.join(out,'frames'),{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.PACK_CHROME_BIN,args:JSON.parse(process.env.PACK_CHROME_ARGS||'[]'),headless:true});
  const errors=[],httpRequests=[],report={browser:browser.version(),method:'Fixed-step browser interaction and sampled WebGL renders. Autopilot for end-to-end races.',errors};
  try{
    const page=await browser.newPage({viewport:{width:1360,height:768},deviceScaleFactor:1});
    page.on('request',r=>{if(/^https?:/.test(r.url()))httpRequests.push(r.url())});page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
    await page.addInitScript(()=>{window.paNativeRAF=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;});const load=Date.now();await page.goto(url);
    await page.waitForFunction(()=>window.__PACK_ATTACK__?.ready,null,{polling:150,timeout:120000});await page.evaluate(()=>document.fonts.ready);
    const run=body=>page.evaluate(`(()=>{const {manager:m,engine:e}=__PACK_ATTACK__;${body}})()`);
    const click=async selector=>{const point=await page.locator(selector).evaluate(el=>{el.scrollIntoView({block:'nearest'});const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});await page.mouse.click(...point)};
    const shot=(name,quality=92)=>page.screenshot({path:path.join(out,name+'.jpg'),type:'jpeg',quality,timeout:90000});
    const phase=()=>run('return m.phase');
    const step=n=>run(`const render=e.render;try{e.render=()=>{};for(let i=0;i<${n};i++)m.updateFrame(1/60)}finally{e.render=render;}`);
    const allEvents=`const real=m.physics.step.bind(m.physics);window.countEvents={};window.playerEvents={};m.physics.step=(...args)=>{const ev=real(...args);for(const item of ev){countEvents[item.kind]=(countEvents[item.kind]||0)+1;if(m.racers[item.racerIndex]?.isPlayer)playerEvents[item.kind]=(playerEvents[item.kind]||0)+1}return ev;};`;
    report.loadToReadyMs=Date.now()-load;report.device=await run(`const gl=e.renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');return {renderer:gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL||gl.RENDERER),initialQuality:e.quality}`);
    report.build=await run('return __PACK_ATTACK__.build');
    if(process.argv.includes('--timing-only')){
      await measure(page,run,report);
      // Measure where the new material actually sits, not only on the grid.
      // Both editions see the same recorded bodies, direction and FOV.
      const witness=JSON.parse(await fs.readFile(path.join(__dirname,'../review/production03/before/observations.json')));
      const poses=witness.rows.filter(r=>r.id==='05-06'||r.id==='08-09');
      if (process.argv.includes('--postes')) {
        const stations = JSON.parse(await fs.readFile(path.join(__dirname, '../review/production04/avant/observations.json')));
        const wanted = ['02-poussoir','05-balayeuse','08-matrice','11b-peigne','12-dernier-tri'];
        poses.push(...stations.rows.filter(r => wanted.includes(r.id)));
      }
      if (process.argv.includes('--cadences')) {
        const stations=JSON.parse(await fs.readFile(path.join(__dirname,'../review/production05/avant/observations.json')));
        poses.push(...stations.rows.filter(r=>['02-double-effet','07-etiqueteuse','09-tandem','10-echappement','15-photo-finish'].includes(r.id)));
      }
      if (process.argv.includes('--1080')) {
        const source = poses.find(r => r.id === (process.argv.includes('--cadences') ? '09-tandem' : '08-matrice'));
        if (!source) throw Error('--1080 needs --postes or --cadences');
        poses.push({...source, id:source.id+' / 1080 Haute', high1080:true});
      }
      report.method = 'Sequential software/hardware renderer as reported below. Sync grid: 1 warm + 3 hot draws with pixel readback; sync stations: 2 warm + 3 hot. Native callbacks measured separately (6 warm + 20). Fixed camera measurements are not display FPS.';
      report.matchedJunctions=[];
      for (const s of poses) {
        if (s.high1080) await page.setViewportSize({width:1920, height:1080});
        const row = await page.evaluate(s => {
          const {manager:m,engine:e} = __PACK_ATTACK__;
          m.startRace(2026); e.setQuality(s.high1080 ? 'HIGH' : 'PERFORMANCE');
          m.phase='RACING'; m.raceTime=s.time;
          m.racers.forEach((r,i) => {
            const {usedPortals,collectedTokens,...state}=s.racers[i]; Object.assign(r,state);
            r.usedPortals=new Set(usedPortals); r.collectedTokens=new Set(collectedTokens);
          });
          const p=m.getPlayerState();
          for (const ent of m.racerEntities) ent.syncVisuals(s.time,1/60);
          e.camera.position.fromArray(s.eye); e.camera.quaternion.fromArray(s.rot);
          e.camera.fov=s.fov; e.camera.updateProjectionMatrix();
          e.setDepthOfField('race',0,Math.hypot(p.vx,p.vz)); e.updateSunTarget(p.x,p.y,p.z);
          m.world.update(s.time,1/60,e.camera.position,p.collectedTokens,p.z);
          m.ui.updateHUD(m.racers,p,s.time,null);
          const gl=e.renderer.getContext(), pixel=new Uint8Array(4), ms=[];
          for (let i=0;i<5;i++) {
            const begin=performance.now(); e.render(); gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
            if(i>1) ms.push(+(performance.now()-begin).toFixed(2));
          }
          return {id:s.id,z:p.z,quality:e.quality,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],calls:e.renderer.info.render.calls,triangles:e.renderer.info.render.triangles,synchronousFrameMs:ms};
        }, s);
        if (s.high1080) assert.deepEqual(row.buffer,[1920,1080]);
        report.matchedJunctions.push(row);
        console.log(row.id,row.buffer.join('×'),row.synchronousFrameMs);
        await fs.writeFile(path.join(out,'timing-in-progress.json'),JSON.stringify(report,null,2)+'\n');
      }
      assert.deepEqual(errors,[]);
      await fs.writeFile(path.join(out,'timing.json'),JSON.stringify(report,null,2)+'\n');
      await fs.rm(path.join(out,'timing-in-progress.json'),{force:true});return;
    }
    const surveyJS=await require('esbuild').build({entryPoints:[path.join(__dirname,'survey_paddock.ts')],write:false,bundle:true,platform:'browser',format:'iife',globalName:'PackSurvey',minify:true});
    await page.addScriptTag({content:surveyJS.outputFiles[0].text});
    const site=await run('return PackSurvey.surveyPaddock(m)');await fs.writeFile(path.join(out,'site-survey.json'),JSON.stringify(site)+'\n');
    report.clearance={installations:site.footprints.length,lines:site.lines,hits:site.hits,first:site.spotHits[0]};console.log('Installed field survey:',JSON.stringify(report.clearance));if(production02||process.argv.includes('--production03')||['04','05'].includes(report.build?.production))assert.equal(site.hits,0);
    if(url.startsWith('file:')){
      const {fileURLToPath}=require('node:url');const wanted=JSON.parse(await fs.readFile(path.join(path.dirname(fileURLToPath(url)),'asset-sha256.json'),'utf8'));
      const proof=await page.evaluate(async wanted=>{let count=0,bytes=0;const bad=[];for(const [name,url] of __PACK_DISK_ASSETS__){const ab=await (await fetch(url)).arrayBuffer();
        const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',ab)),x=>x.toString(16).padStart(2,'0')).join('');if(hash!==wanted[name])bad.push(name);count++;bytes+=ab.byteLength;}return {count,bytes,bad}},wanted);
      assert.deepEqual(proof.bad,[]);assert.equal(proof.count,Object.keys(wanted).length);report.diskPlayer=proof;
    }
    assert.equal(await phase(),'TITLE');await click('#btn-help');assert.equal(await page.locator('[role=dialog]').count(),1);await page.keyboard.press('Escape');
    await click('#btn-records');await click('#btn-rec-close');await click('#btn-sound');assert(await run('return m.audio.muted'));await click('#btn-sound');
    await click('#btn-options');for(const quality of ['MEDIUM','HIGH','PERFORMANCE']){await click(`[data-qual="${quality}"]`);assert.equal(await run('return e.quality'),quality)}
    await page.locator('#opt-music').evaluate(el=>{el.value='37';el.dispatchEvent(new Event('input'))});assert.equal(await run('return m.audio.musicVol'),.37);await click('#btn-opt-close');
    for(let i=0;i<6;i++){await click(`[data-team="${i}"]`);assert.equal(await phase(),'GARAGE');assert.equal(await run('return m.selectedFactionIdx'),i);await click('#btn-garage-back')}
    await click('#btn-play');for(let i=0;i<6;i++){
      await click(`[data-fac="${i}"]`);for(let j=0;j<4;j++){await click(`[data-skin="${j}"]`);
        assert(await run(`const wanted=m.assets.skinTextures.get('${String(i+1).padStart(2,'0')}_${j}');let seen=false;m.garageGroup.traverse(o=>{for(const mat of [o.material].flat()){if(mat?.name.startsWith('Mat_Body_Wrap')&&mat.map===wanted)seen=true}});return seen`));}
      await run('m.updateFrame(1/60)');
    }
    await click('[data-fac="0"]');for(const [idx,node] of [null,'acc_horns','acc_cap','acc_headphones','acc_crown','acc_tophat','acc_ribbon','acc_wings'].entries()){
      await click(`[data-acc="${idx}"]`);assert.equal(await run('return m.selectedAccessoryIdx'),idx);if(node)assert(await run(`return !!m.garageGroup.getObjectByName('${node}')`));}
    await click('[data-acc="0"]');await click('[data-skin="0"]');await click('#btn-start-race');assert.equal(await phase(),'COUNTDOWN');
    assert.deepEqual(await run('return m.racers.reduce((a,r)=>(a[r.faction.index]++,a),Array(6).fill(0))'),[2,2,2,2,2,2]);
    await run(allEvents);await step(210);assert.equal(await phase(),'RACING');
    const start=await run('return m.getPlayerState().z');await page.keyboard.down('ArrowUp');await step(24);await page.keyboard.up('ArrowUp');assert(await run('return m.getPlayerState().z')<start-.4);
    for(const key of ['w','z']){await page.keyboard.down(key);assert.equal(await run('return m.controller.sampleInput(0,0).moveZ'),-1);await page.keyboard.up(key)}
    await page.keyboard.press('Space');await step(1);await page.keyboard.press('Shift');await step(1);assert(await run('return playerEvents.JUMP&&playerEvents.DASH'));
    await page.keyboard.press('Escape');assert.equal(await phase(),'PAUSED');await click('#btn-pause-resume');assert.equal(await phase(),'RACING');await page.keyboard.press('r');assert.equal(await phase(),'COUNTDOWN');
    report.interaction={sixQuickPicks:true,actualWraps:24,accessorySelections:8,roster:12,arrows:true,wasdAzerty:true,jump:true,dash:true,pauseResume:true,restart:true,options:true,help:true,localRecords:true};
    report.audio=await run('return {context:m.audio.ctx.state,decoded:m.audio.buffers.size,playing:!!m.audio.currentMusicSource,key:m.audio.currentMusicKey}');assert.deepEqual(report.audio,{context:'running',decoded:20,playing:true,key:'music_race'});
    report.races=[];
    for(const [seed,faction] of [[2026,0],[2028,2],[2031,5]]){
      const race=await run(`m.selectedFactionIdx=${faction};m.startRace(${seed});m.autoPilotPlayer=true;window.countEvents={};window.playerEvents={};const render=e.render;try{e.render=()=>{};for(let i=0;i<4400&&m.phase!=='RESULTS';i++)m.updateFrame(1/20)}finally{e.render=render;m.autoPilotPlayer=false;}const p=m.getPlayerState();return {seed:${seed},faction:${faction+1},phase:m.phase,seconds:p.finishTime,rank:p.liveRank,score:p.triScore,rows:document.querySelectorAll('.results-table tbody tr').length,events:countEvents,player:playerEvents};`);
      assert.equal(race.phase,'RESULTS');assert.equal(race.rows,12);assert.equal(race.player.CHECKPOINT,7);assert(race.events.OBSTACLE_HIT);assert(race.player.OPTIMAL_SORT||race.player.OPTIQUE_SORT);report.races.push(race);
      if(seed===2026){await run('e.render()');await shot('results');}
      await click('#btn-res-replay');assert.equal(await phase(),'COUNTDOWN');
    }
    report.interaction.replay=true;console.log('Interactions, audio and three complete browser races passed');
    await run('m.enterTitle()');await click('#btn-records');assert(await page.locator('.results-table tbody tr').count()>=3);await click('#btn-rec-close');
    await page.setViewportSize({width:390,height:844});await shot('portrait-menu');assert(await page.locator('#btn-play').evaluate(el=>el.getBoundingClientRect().right<=innerWidth));await click('[data-team="4"]');await run('m.updateFrame(1/60)');await shot('portrait-garage');await click('#btn-start-race');assert.equal(await phase(),'COUNTDOWN');
    if(!process.argv.includes('--interaction-only'))await measure(page,run,report);
    if(url.startsWith('file:')){report.diskPlayer.httpRequests=httpRequests.length;assert.equal(httpRequests.length,0)}
    assert.deepEqual(errors,[]);await fs.writeFile(path.join(out,'browser-qa.json'),JSON.stringify(report,null,2)+'\n');
    if(film){
      // Two-second extracts at 18 frames per simulation second. No camera
      // override. Intervening race uses the same 60 Hz fixed step / two substeps.
      await run("e.setQuality('MEDIUM');m.selectedFactionIdx=0;m.startRace(2026);m.autoPilotPlayer=true;");let frame=0;const shots=[];
      const extracts=production02?[[6.4,'Presses'],[28.6,'Automates'],[40.8,'Compacteur'],[60.0,'Plongée']]:[[5.6,'Compression'],[12.4,'Transfert'],[60.2,'Plongée']];
      for(const [start,label] of extracts){
        await run(`const render=e.render;try{e.render=()=>{};while(m.raceTime<${start})m.updateFrame(1/36)}finally{e.render=render;}`);
        for(let i=0;i<36;i++){
          const data=await run('const render=e.render;try{e.render=()=>{};m.updateFrame(1/36);m.updateFrame(1/36)}finally{e.render=render}e.render();return {time:m.raceTime,z:m.getPlayerState().z}');
          await shot('frames/'+String(frame).padStart(4,'0'),89);shots.push({frame:frame++,label,...data});
        }
        console.log('Film section:',label,frame,'frames');
      }
      await run('const render=e.render;try{e.render=()=>{};while(m.phase!=="RESULTS")m.updateFrame(1/36)}finally{e.render=render;}e.render();');assert.equal(await phase(),'RESULTS');
      await fs.writeFile(path.join(out,'frame-log.json'),JSON.stringify({simulationFps:18,capture:'848 × 480 / MEDIUM / live DOM HUD / no audio track',frames:shots},null,2));
    }
    assert.deepEqual(errors,[]);
  }finally{await fs.writeFile(path.join(out,'session-log.json'),JSON.stringify(report,null,2)+'\n');await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
