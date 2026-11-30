const path=require('node:path'),assert=require('node:assert/strict');const [url,out,mode='plates']=process.argv.slice(2);
require('../production07/atelier.cjs')(url,out,{width:896,height:504},async({p,run,save,errors})=>{
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 const g=await require('esbuild').build({entryPoints:[path.resolve(__dirname,'../../src/config/courseSpace.ts')],bundle:true,write:false,format:'iife',globalName:'LabChart'});await p.addScriptTag({content:g.outputFiles[0].text});await p.addScriptTag({path:path.resolve(__dirname,'../../review/production10/poses.js')});let rows=[];
 for(const k of ['A','B','C','D'])for(const quality of (k==='A'||k==='B'?['PERFORMANCE','MEDIUM']:['PERFORMANCE']))for(const look of (mode==='etude'&&quality==='MEDIUM'?['serie','miel','verriere']:['serie'])){
 const row=await p.evaluate(opts=>exposePlate(__PACK_ATTACK__,LabChart.coursePoint,...opts),[k,quality,look]);await run('draw();e.renderer.getContext().finish()');
 await p.screenshot({path:path.join(out,[k,quality,look].join('-')+'.jpg'),type:'jpeg',quality:92,timeout:150000});const stats=await run('({calls:e.renderer.info.render.calls,tris:e.renderer.info.render.triangles})');rows.push({...row,stats});}
 assert(rows.find(row=>row.k==='C').boost===0 && rows.find(row=>row.k==='D').boost>0,'The C pair must bracket a real optimal crossing');assert.deepEqual(errors,[]);await save('poses',{rows,errors});}).catch(e=>{console.error(e);process.exitCode=1});
