// External optics bench. readPixels is a fence HERE ONLY. No wall-rate estimates
// from fixed shutter marks. A/B mutations live for one draw series then restore.
const path = require("node:path"),
  fs = require("node:fs/promises"),
  assert = require("node:assert/strict");
const [url, out, mode = "plates"] = process.argv.slice(2);
const size = { width: 704, height: 396 };
require("../production07/atelier.cjs")(
  url,
  out,
  size,
  async ({ p, b, run, save, errors, keys }) => {
    p.on("console", (m) => {
      if (
        m.type() === "error" ||
        /GL_INVALID|INVALID_OPERATION/i.test(m.text())
      )
        errors.push(m.text());
    });
    const code = await require("esbuild").build({
      entryPoints: [path.resolve(__dirname, "../../src/config/courseSpace.ts")],
      bundle: true,
      write: false,
      format: "iife",
      globalName: "Chart",
    });
    await p.addScriptTag({ content: code.outputFiles[0].text });
    await p.addScriptTag({
      path: path.resolve(__dirname, "../../review/production10/poses.js"),
    });
    const meta = await run(
      `(()=>{const gl=e.renderer.getContext(),v=gl.getExtension('WEBGL_debug_renderer_info');return {build,device:gl.getParameter(v.UNMASKED_RENDERER_WEBGL),timerQuery:!!gl.getExtension('EXT_disjoint_timer_query_webgl2'),dpr:devicePixelRatio,readyObservedMs:performance.now(),transfer:performance.getEntriesByType('resource').reduce((n,r)=>n+r.encodedBodySize,0)}})()`,
    );
    const rows = [];
    async function record(k, q, test = "reference", pic = true) {
      const data = await run(
        `(()=>{const gl=e.renderer.getContext(),rr=e.renderer,info=rr.info,buf=new Uint8Array(4),ms=[],submit=[],prev=info.autoReset,targets=[],set=rr.setRenderTarget;info.autoReset=false;let calls,tris;try{for(let i=-1;i<arg;i++){info.reset();let start=performance.now();draw();let issued=performance.now();gl.readPixels(2,2,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buf);if(i>=0){ms.push(+(performance.now()-start).toFixed(2));submit.push(+(issued-start).toFixed(2));}calls=info.render.calls;tris=info.render.triangles;}
 const textures=new Map(),top=new Map();let meshes=0;const kids=[],note=t=>{if(!t?.isTexture||!t.image)return;const a=t.image,w=a.width||0,h=a.height||0;if(w&&h)textures.set(t.source.uuid+':'+t.type,Math.ceil(w*h*(t.type===1016?8:4)*(t.generateMipmaps?4/3:1)))};note(e.scene.environment);e.scene.traverseVisible(o=>{if(!o.isMesh)return;const prev=o.onBeforeRender;kids.push([o,prev]);o.onBeforeRender=function(...a){meshes++;const g=this.geometry;const key=this.name|| (a[4].name||a[4].type);top.set(key,(top.get(key)||0)+(g.index?.count??g.attributes.position.count)/3*(this.isInstancedMesh?this.count:1));Object.values(a[4]).forEach(note);prev.apply(this,a)};});rr.setRenderTarget=function(t,...a){const id=t?.texture?.uuid??'screen';if(id!==targets.at(-1))targets.push(id);return set.call(this,t,...a)};try{draw();gl.readPixels(2,2,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buf)}finally{rr.setRenderTarget=set;for(const [o,f] of kids)o.onBeforeRender=f}
 const s=ms.slice().sort((a,b)=>a-b),q=f=>s[Math.ceil(f*s.length)-1];return {glError:gl.getError(),ms,submit,p50:q(.5),p95:q(.95),p99:q(.99),calls,tris,targetPasses:Math.max(1,targets.length),meshDraws:meshes,largest:[...top].sort((a,b)=>b[1]-a[1]).slice(0,8),visibleTextureBytes:[...textures.values()].reduce((a,b)=>a+b,0),residentTextures:info.memory.textures,heap:performance.memory?.usedJSHeapSize??null,eye:c.position.toArray(),rot:c.quaternion.toArray(),fov:c.fov,phase:m.phase,time:m.raceTime,actors:m.racers.map(v=>[v.x,v.y,v.z,v.checkpointIndex,v.liveRank]),buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],lens:e.slipstream.strength};}finally{info.autoReset=prev}})()`,
        mode === "isolate" ? 3 : 5,
      );
      assert.equal(data.glError, 0, `${k}/${q}/${test}: WebGL rejected a draw`);
      const id = [k, q, test].join("-");
      if (pic)
        await p.screenshot({
          path: path.join(out, id + ".jpg"),
          quality: 93,
          type: "jpeg",
          timeout: 180000,
        });
      rows.push({ k, q, test, ...data });
      console.log(id, data.p50, data.calls, data.tris);
      await save("mesures", { meta, browser: b.version(), size, rows, errors });
      assert.deepEqual(errors, []);
    }
    const plate = (k, q) =>
      p.evaluate(
        ([k, q]) => exposePlate(__PACK_ATTACK__, Chart.coursePoint, k, q),
        [k, q],
      );
    if (mode === "ombres") {
      // Same moving pose; remove only shadow *casters*, not the beauty mesh
      // or receiving material. Separate the frozen steelwork of the grid from
      // the field and the two mobile arm links. Neither ablation is shipped.
      await plate("A", "MEDIUM");
      await record("A", "MEDIUM", "reference", false);
      for (const subset of ["terrasses-portique-socle", "bras-et-peloton"]) {
        await run(
          `(()=>{const saved=[],fixed=new Set();w.root.traverse(o=>{if(/^(R08_|TRI_OR_DIE_)/.test(o.name)||o.name==='Socle')o.traverse(k=>fixed.add(k))});const moving=new Set();for(const x of [...m.racerEntities.map(k=>k.root),...w.startAxes])x.traverse(o=>moving.add(o));for(const o of arg==='bras-et-peloton'?moving:fixed){if(o.isMesh&&o.castShadow){saved.push(o);o.castShadow=false;}}if(!saved.length)throw Error('Aucun caster '+arg);window.remettre=()=>saved.forEach(o=>o.castShadow=true)})()`,
          subset,
        );
        try {
          await record("A", "MEDIUM", subset, false);
        } finally {
          await run("remettre()");
        }
      }
      return;
    }
    if (mode === "isolate" || mode === "cpu") {
      if (mode !== "cpu")
        for (const [k, q, tests] of [
          [
            "A",
            "PERFORMANCE",
            [
              "field",
              "probe",
              "unlit",
              "actors",
              "plant",
              "transparent",
              "contact",
              "repeat",
            ],
          ],
          ["B", "MEDIUM", ["field", "normal", "frozen-shadow", "no-shadow"]],
          ["A", "HIGH", ["ambient", "reflection", "single-sample"]],
          ["D", "PERFORMANCE", ["no-lens", "no-streak", "no-drag", "no-warp"]],
        ]) {
          await plate(k, q);
          await record(k, q);
          for (const test of tests) {
            await run(
              `(()=>{const mats=new Set(),undo=[],change=(o,k,v)=>{const old=o[k];o[k]=v;undo.push(()=>o[k]=old)};e.scene.traverseVisible(o=>{if(o.isMesh)for(const m of [].concat(o.material))mats.add(m)});window.undoAB=()=>{for(const f of undo.reverse())f();for(const m of mats)m.needsUpdate=true};if(arg==='field'||arg==='unlit'||arg==='normal'){for(const m of mats){if(!m.isMeshStandardMaterial)continue;const hook=m.onBeforeCompile,key=m.customProgramCacheKey();change(m,'onBeforeCompile',function(s,r){hook.call(m,s,r);if(arg==='field')s.fragmentShader=s.fragmentShader.replace('vec3 aperture=hallExposure(inverseTransformDirection(normal,viewMatrix));','vec3 aperture=vec3(1.);');if(arg==='unlit')s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=diffuseColor.rgb+totalEmissiveRadiance;\\n#include <opaque_fragment>');if(arg==='normal'){s.fragmentShader=s.fragmentShader.replace('normal=normalize(tbn*vec3(slope,sqrt(max(.02,1.-dot(slope,slope)))));','').replace('#include <normal_fragment_maps>','');}});change(m,'customProgramCacheKey',()=>key+'/test/'+arg);m.needsUpdate=true;}}
 if(arg==='actors')m.racerEntities.forEach(x=>change(x.root,'visible',false));if(arg==='plant')change(w.root,'visible',false);if(arg==='contact')m.racerEntities.forEach(x=>change(x.shadowMesh,'visible',false));if(arg==='transparent')for(const m of mats){if(m.transparent)change(m,'visible',false)}if(arg==='probe')change(e.scene,'environment',null);if(arg==='frozen-shadow')change(e.renderer.shadowMap,'autoUpdate',false);if(arg==='no-shadow')change(e.renderer.shadowMap,'enabled',false);
 const cl=e.contactLighting;if(arg==='ambient')change(cl.ambient,'render',rr=>{const co=e.sunLight.color.clone();rr.getClearColor(co);const a=rr.getClearAlpha();rr.setClearColor(0xffffff,1);rr.clear();rr.setClearColor(co,a)});if(arg==='reflection')change(cl.gloss,'render',()=>{});if(arg==='single-sample'){cl.color.dispose();change(cl.color,'samples',0);undo.push(()=>cl.color.dispose());}
 if(arg==='no-lens')change(e.slipstream,'strength',0);if(['no-streak','no-drag','no-warp'].includes(arg)){const sm=e.slipstream.material;change(sm,'fragmentShader',arg==='no-streak'?sm.fragmentShader.replace('float flash=engraving(ray,0.,73.,.020),hair=engraving(ray,1.73,45.,.011);','float flash=0., hair=0.;'):arg==='no-drag'?sm.fragmentShader.replace('mix(base,sum/mass,clamp(g*1.23,0.,.94))','base'):sm.fragmentShader.replace('axis+p/(1.+g*(.058+.146*r2))','st'));sm.needsUpdate=true;undo.push(()=>sm.needsUpdate=true)};})()`,
              test,
            );
            try {
              await record(k, q, test);
            } finally {
              await run("undoAB()");
            }
          }
        }
      // Isolate visual simulation separately from GL. Sample complete physics/AI ticks
      // and environment animation without submitting draws, not real-time FPS.
      await run("m.startRace(2026);for(let i=0;i<210;i++)m.updateFrame(1/60)");
      const profile = await run(
        `(()=>{const stats={},install=(obj,key,group)=>{const f=obj[key];obj[key]=function(...a){const t=performance.now();try{return f.apply(this,a)}finally{stats[group]=(stats[group]||0)+performance.now()-t}}};install(m.physics,'step','physics');for(const b of m.botBrains)if(b)install(b,'computeInput','AI');install(w,'update','worldAnimation');install(m.ui,'updateHUD','HUD');install(m.particles,'update','particles');const t=performance.now();for(let i=0;i<240;i++)m.updateFrame(1/60);return {ticks:240,totalMs:performance.now()-t,ms:stats}})()`,
      );
      await save("cpu", profile);
      return;
    }
    if (mode === "grid") {
      for (const q of ["PERFORMANCE", "MEDIUM"]) {
        await plate("A", q);
        await record("A", q);
      }
      return;
    }
    const quals =
      mode === "quick" ? ["PERFORMANCE"] : ["PERFORMANCE", "MEDIUM", "HIGH"];
    if (mode !== "garage") {
      for (const k of ["A", "B"])
        for (const q of quals) {
          await plate(k, q);
          await record(k, q);
        }
      // Real course marks from a single seed/keyboard run, including all competitors.
      await run(
        "m.selectedFactionIdx=m.selectedSkinIdx=m.selectedAccessoryIdx=0;m.startRace(2026);document.getElementById('ui-layer').style.visibility='hidden'",
      );
      const book = require("../production05/keyboard.cjs")(p);
      for (let i = 0; i <= 1115; i++) {
        const r = await run(
          "({phase:m.phase,z:r.z,x:r.x,vx:r.vx,t:+m.raceTime.toFixed(3),ground:r.grounded,finished:r.finished,rank:r.liveRank,cp:r.checkpointIndex})",
        );
        const k = {
          72: "C-normal",
          80: "C-maj",
          284: "C-tri",
          855: "C-pente",
          1115: "D-quai",
        }[i];
        if (k) {
          for (const q of ["C-normal", "C-maj", "C-pente"].includes(k)
            ? ["PERFORMANCE"]
            : quals) {
            await run("e.setQuality(arg)", q);
            await record(
              k,
              q,
              "reference",
              !["C-normal", "C-maj", "C-pente"].includes(k),
            );
          }
        }
        await book.drive(r);
        await run("for(let j=0;j<6;j++)m.updateFrame(1/60)");
      }
    }
    for (const q of quals) {
      await run(
        "e.setQuality(arg);m.raceTime=0;m.selectedFactionIdx=3;m.selectedSkinIdx=1;m.selectedAccessoryIdx=4;m.enterGarage();m.updateFrame(1/60);document.getElementById('ui-layer').style.visibility='hidden'",
        q,
      );
      await record("E-bocal", q);
    }
    for (let f = 0; f < 6; f++) {
      if (f === 3) continue;
      await run(
        "e.setQuality('PERFORMANCE');m.selectedFactionIdx=arg;m.rebuildGarageAvatar();m.garageOrbitYaw=.50;m.updateFrame(1/60)",
        f,
      );
      await record("E-" + (f + 1), "PERFORMANCE", "reference", false);
    }
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
