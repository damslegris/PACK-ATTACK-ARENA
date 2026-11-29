// Supplemental service-camera views are explicitly NOT chase-camera evidence.
const fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core'),esbuild=require('esbuild');
const [url,qa,details,retake]=process.argv.slice(2);
(async()=>{await fs.mkdir(qa,{recursive:true});if(details)await fs.mkdir(details,{recursive:true});const bundle=await esbuild.build({entryPoints:[path.join(__dirname,'inspection.ts')],bundle:true,write:false,format:'iife',globalName:'PackMill',minify:true});
 const b=await chromium.launch({executablePath:process.env.PACK_CHROME_BIN,args:JSON.parse(process.env.PACK_CHROME_ARGS||'[]')});try{
  const p=await b.newPage({viewport:{width:1440,height:810}}),errors=[],files=[];
  // Fingerprint what V8 parsed in this tab, not a second HTTP client (which
  // can have a different cached representation at the very same URL).
  const debug=await p.context().newCDPSession(p);let gameScript;
  debug.on('Debugger.scriptParsed',s=>{if(s.url.startsWith(new URL('/runtime/pack-attack.bundle.js',url).href))gameScript=s.scriptId});
  await debug.send('Debugger.enable');
  p.on('response',r=>{if(r.url().startsWith(new URL(url).origin+'/'))files.push({path:new URL(r.url()).pathname.slice(1)||'index.html',status:r.status(),bodyBytes:Number(r.headers()['content-length'])||0})});p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});await p.addInitScript(()=>{performance.setResourceTimingBufferSize(1024);window.requestAnimationFrame=()=>0;});await p.goto(url);await p.waitForFunction(()=>window.__PACK_ATTACK__?.ready,null,{polling:200,timeout:180000});await p.addScriptTag({content:bundle.outputFiles[0].text});
  const run=s=>p.evaluate(`(()=>{const {manager:m,engine:e}=__PACK_ATTACK__;${s}})()`);
  assert(gameScript,'No player script parsed');const source=await debug.send('Debugger.getScriptSource',{scriptId:gameScript});
  const bundleSHA256=require('node:crypto').createHash('sha256').update(source.scriptSource).digest('hex');
  // Optional single service-view retake. Keep all drive/trace measurements;
  // only replace that view's pose + image, from the same playable bundle.
  if(retake){assert(details);const report=JSON.parse(await fs.readFile(path.join(qa,'inspection.json'),'utf8'));assert(report.views.some(v=>v.id===retake));
    assert.equal(bundleSHA256,report.bundleSHA256,'Cannot mix evidence from different game builds');
    await run("m.startRace(2026);e.setQuality('HIGH');m.updateFrame(1/60);document.querySelector('#ui-layer').style.visibility='hidden';document.querySelector('#speed-lines-overlay').style.visibility='hidden'");
    const view=await run(`return PackMill.crop(m,e,${JSON.stringify(retake)})`);await p.screenshot({path:path.join(details,retake+'.jpg'),type:'jpeg',quality:93,timeout:90000});assert.deepEqual(errors,[]);report.views=report.views.map(v=>v.id===retake?view:v);await fs.writeFile(path.join(qa,'inspection.json'),JSON.stringify(report,null,2)+'\n');return;}
  const pose=await run('return PackMill.auditMoving(m)');const trace=await run('return PackMill.traceChase(m,e)');console.log('Trace',trace.samples,trace.hits.length,trace.airborneFloorIntersections.length,'jaw m',pose.maxJawError);
  await run("m.startRace(2026);e.setQuality('HIGH');m.updateFrame(1/60)");const inventory=await run('return PackMill.inventory(m,e)');const views=[],branches=[];
  for(const left of [true,false]){const r=await run(`return PackMill.forkTrial(m,e,${left})`);branches.push(r);console.log(left?'return lane':'main bed',r.min,r.lens.x,r.lens.y,r.respawns);if(details)await p.screenshot({path:path.join(details,left?'10-reprise-en-course.jpg':'11-principal-en-course.jpg'),type:'jpeg',quality:91,timeout:90000});}
  if(details){await run("document.querySelector('#ui-layer').style.visibility='hidden';document.querySelector('#speed-lines-overlay').style.visibility='hidden'");for(const id of ['01-manipulateur','02-colis','03-amortisseur','04-sous-pont','05-double-lit','06-quai','07-campus','08-panorama','09-bac']){views.push(await run(`return PackMill.crop(m,e,'${id}')`));await p.screenshot({path:path.join(details,id+'.jpg'),type:'jpeg',quality:93,timeout:90000});console.log(id)}}
  const report={bundleSHA256,browser:b.version(),method:'Clean local HTTP; no node_modules in the served checkout. Service views have an explicit camera; gameplay pairs and film are separate.',errors,pose,trace,inventory,branches,views,files,responseContentLengthSum:files.reduce((v,f)=>v+f.bodyBytes,0)};
  await fs.writeFile(path.join(qa,'inspection.json'),JSON.stringify(report,null,2)+'\n');assert.deepEqual(errors,[]);assert.equal(trace.endPhase,'RESULTS');assert(pose.maxJawError<.018&&pose.maxTransferError<.002);assert.equal(trace.hits.length,0);assert.equal(trace.airborneFloorIntersections.length,0);assert(pose.maxTableError<.002&&pose.maxRotorPhaseError<.001);assert(branches.every(r=>!r.respawns&&r.lens.grounded&&r.lens.z<=-702.2));assert(branches[0].lens.y<9.02&&branches[1].lens.y>10.20);
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
