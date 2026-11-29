/* Resume a short piece of recorded *driving* for exact comparisons after the
 * S6 route fork. Do not move the camera, car or technology to the end pose.
 * Two seconds of ordinary updateFrame, same 12 inputs per physics tick. The
 * separately captured uninterrupted race remains the gameplay/AI test.
 * Args: d52 HTTP URL, candidate HTTP URL, before observations.json, output.
 */
const {chromium}=require('playwright-core'),fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
const [reference,candidate,log,dir]=process.argv.slice(2);
(async()=>{const expected=(JSON.parse(await fs.readFile(log))).spots.filter(s=>/^(07|08|09)/.test(s.name));await fs.mkdir(dir,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.PACK_CHROME_BIN,args:JSON.parse(process.env.PACK_CHROME_ARGS||'[]')});const errors=[];
 const open=async url=>{const p=await b.newPage({viewport:{width:1440,height:810},deviceScaleFactor:1});p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});await p.addInitScript(()=>{requestAnimationFrame=()=>0});await p.goto(url);await p.waitForFunction(()=>window.__PACK_ATTACK__?.ready,null,{polling:200,timeout:180000});await p.evaluate(()=>document.fonts.ready);return p;};
 try{const p=await open(reference);const windows=await p.evaluate(stops=>{const {manager:m,engine:e}=__PACK_ATTACK__;const render=e.render,windows=[];try{e.render=()=>{};m.startRace(2026);m.autoPilotPlayer=true;
   for(const s of stops){const target=Math.round(s.time*60),start=target-120;while(Math.round(m.raceTime*60)<start)m.updateFrame(1/60);
     const cam={};for(const [k,v] of Object.entries(m.arcadeCam))cam[k]=v?.isVector3?v.toArray():v;
     const record={name:s.name,time:m.raceTime,acc:m.accumulator,cam,fov:e.camera.fov,racers:m.racers.map(r=>({...r,usedPortals:[...r.usedPortals],collectedTokens:[...r.collectedTokens]})),input:[]};
     const real=m.physics.step;try{m.physics.step=function(states,inputs,...args){record.input.push(inputs.map(q=>({...q})));return real.call(this,states,inputs,...args)};for(let i=0;i<120;i++)m.updateFrame(1/60);}finally{m.physics.step=real;}
     record.end={z:m.getPlayerState().z,camera:e.camera.position.toArray(),fov:e.camera.fov};windows.push(record);}
   }finally{e.render=render;}return windows;},expected);
   // Navigate the existing context: single-process headless Chromium cannot
   // always reopen a context after its last page is destroyed.
   const q=p;await q.goto(candidate);await q.waitForFunction(()=>window.__PACK_ATTACK__?.ready,null,{polling:200,timeout:180000});await q.evaluate(()=>document.fonts.ready);await q.evaluate(()=>{__PACK_ATTACK__.engine.setQuality('HIGH')});const spots=[];
   for(const [i,r] of windows.entries()){
     assert(Math.abs(r.end.z-expected[i].z)<.0001,'reference run does not reproduce witness');const s=await q.evaluate(r=>{const {manager:m,engine:e}=__PACK_ATTACK__;m.startRace(2026);m.phase='RACING';m.countdownTimer=0;m.raceTime=r.time;m.accumulator=r.acc;
       m.racers.forEach((p,i)=>{const {faction,usedPortals,collectedTokens,...state}=r.racers[i];Object.assign(p,state);p.usedPortals=new Set(usedPortals);p.collectedTokens=new Set(collectedTokens);});for(const [k,v] of Object.entries(r.cam)){if(m.arcadeCam[k]?.isVector3)m.arcadeCam[k].fromArray(v);else m.arcadeCam[k]=v;}
       // Restore integrator state only at the common upstream instant.
       e.camera.fov=r.fov;e.camera.updateProjectionMatrix();m.autoPilotPlayer=false;const real=m.physics.step,render=e.render;let frame=0;
       try{e.render=()=>{};m.physics.step=function(states,inputs,...tail){return real.call(this,states,r.input[frame++],...tail)};for(let j=0;j<r.input.length;j++)m.updateFrame(1/60);}finally{m.physics.step=real;e.render=render;}
       e.render();const p=m.getPlayerState();return {name:r.name,startTime:r.time,replayedTicks:frame,z:p.z,x:p.x,y:p.y,time:m.raceTime,rank:p.liveRank,camera:e.camera.position.toArray(),quaternion:e.camera.quaternion.toArray(),fov:e.camera.fov,calls:e.renderer.info.render.calls,triangles:e.renderer.info.render.triangles};},r);
     await q.screenshot({path:path.join(dir,s.name+'.jpg'),type:'jpeg',quality:91,timeout:120000});s.cameraDeltaMetres=Math.hypot(...s.camera.map((n,j)=>n-expected[i].camera[j]));spots.push(s);console.log(s.name,s.cameraDeltaMetres,'m',s.fov-expected[i].fov,'deg');
   }
   await fs.writeFile(path.join(dir,'observations.json'),JSON.stringify({method:'Upstream resume; two seconds of recorded twelve-racer inputs. Production physics, follow camera and HUD. Not the uninterrupted AI race.',spots,errors},null,2)+'\n');assert.deepEqual(errors,[]);assert(spots.every((s,i)=>s.cameraDeltaMetres<.002&&Math.abs(s.fov-expected[i].fov)<.01&&s.rank===expected[i].rank));
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
