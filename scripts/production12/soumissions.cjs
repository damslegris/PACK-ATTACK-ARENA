// Synthetic callback times, but NOT synthetic draws: count all real nested
// Three passes/triangles in a running field. One final GL fence per series.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 480, height: 270 },
  async ({ p, run, save, keys, errors }) => {
    p.on("console", (v) => {
      if (v.type() === "error" || /INVALID_OPERATION/.test(v.text()))
        errors.push(v.text());
    });
    await run(
      `window.acc=null;const rr=e.renderer;rr.info.autoReset=false;e.render=()=>{rr.info.reset();draw();if(acc){acc.draws++;acc.calls+=rr.info.render.calls;acc.tris+=rr.info.render.triangles}};const orig=w.update.bind(w);w.update=(...args)=>{if(acc)acc.poses++;return orig(...args)};e.chooseQuality('PERFORMANCE')`,
    );
    await p.locator("#btn-options").click({ force: true });
    await p.selectOption("#opt-hz", "30");
    await p.locator("#opt-log").check({ force: true });
    assert.deepEqual(await run("[e.pilot.target,e.pilot.log]"), [30, true]);
    await p.locator("#opt-log").uncheck({ force: true });
    await p.locator("#btn-opt-close").click({ force: true });
    const rows = [];
    for (const cap of [0, 60, 30]) {
      await run(
        `window.acc=null;e.pilot.setTarget(arg);m.startRace(2026);for(let i=0;i<207;i++)m.updateFrame(1/60,false)`,
        cap,
      );
      await keys.down("ArrowUp");
      const r = await run(
        `(()=>{const gl=e.renderer.getContext();window.acc={draws:0,calls:0,tris:0,poses:0};const z=r.z,t=m.raceTime;for(let i=0;i<12;i++)e.observer.frame(1000+i*(1000/120),1/120,m);gl.readPixels(1,1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));return {...acc,dt:m.raceTime-t,initialZ:z,z:r.z,t:m.raceTime,gl:gl.getError(),buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]}})()`,
      );
      await keys.up("ArrowUp");
      assert.equal(r.gl, 0);
      assert.equal(r.poses, r.draws);
      assert.equal(r.draws, cap ? cap / 10 : 12);
      assert(r.z < r.initialZ);
      if (rows.length) {
        assert.deepEqual([r.z, r.t], [rows[0].z, rows[0].t]);
        assert(r.calls < rows.at(-1).calls && r.tris < rows.at(-1).tris);
      }
      rows.push({ target: cap, ...r });
    }
    const corridor = await run(
      `(()=>{const slot=e.detail.staticSlots.find(v=>v.hi.userData.bed&&v.reach>2),cam=c.clone();cam.position.set(3000,2500,3000);return [[60,0],[60,33],[-1000,33]].map(([dz,speed])=>{e.detail.update(cam,false,slot.station+slot.reach+dz,speed);return {dz,speed,hi:slot.mesh.geometry===slot.hi,station:slot.station,half:slot.reach}})})()`,
    );
    assert.deepEqual(
      corridor.map((v) => v.hi),
      [false, true, false],
    );
    assert.deepEqual(errors, []);
    await save("soumissions", {
      build: await run("build"),
      scope:
        "Douze callbacks à 120 Hz injectés, vraies passes WebGL, seed et commandes identiques. Pas une mesure de cadence physique.",
      rows,
      corridor,
      errors,
    });
    console.log(rows);
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
