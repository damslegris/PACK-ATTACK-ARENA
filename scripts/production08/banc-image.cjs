// Three actual driving instants sampled sequentially; disable renderer.info's
// per-render reset so the full-screen shutter doesn't hide the scene's calls.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 896, height: 504 },
  async ({ run, p, b, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await run("e.setQuality('PERFORMANCE');m.startRace(2026)");
    const book = require("../production05/keyboard.cjs")(p);
    const rows = [];
    const times = [
      [4.3, "MAJ"],
      [5, "régime"],
      [24.8, "tri optimal"],
    ];
    // Sum scene, shadows and any compositor pass; query LOD bindings after the
    // draw rather than inferring a runtime saving from the offline mesh files.
    const measure = () =>
      p.evaluate(() => {
        const { engine: e } = window.__PACK_ATTACK__,
          gl = e.renderer.getContext(),
          pix = new Uint8Array(4),
          info = e.renderer.info,
          reset = info.autoReset;
        const ms = [];
        try {
          info.autoReset = false;
          for (let i = 0; i < 4; i++) {
            info.reset();
            const from = performance.now();
            window.draw();
            gl.readPixels(4, 4, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pix);
            if (i) ms.push(+(performance.now() - from).toFixed(1));
          }
          const lod = (slots) => ({
            high: slots.filter((s) => s.mesh.geometry === s.hi).length,
            field: slots.filter((s) => s.mesh.geometry === s.lo).length,
          });
          return {
            quality: e.quality,
            calls: info.render.calls,
            triangles: info.render.triangles,
            textures: info.memory.textures,
            geometries: info.memory.geometries,
            programs: info.programs.length,
            heap: performance.memory?.usedJSHeapSize,
            actors: lod(e.detail.actorSlots),
            plant: lod(e.detail.staticSlots),
            buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
            ms,
            fov: e.camera.fov,
            eye: e.camera.position.toArray(),
          };
        } finally {
          info.autoReset = reset;
        }
      });
    for (let i = 0; i < 315 && times.length; i++) {
      const r = await run(
        "({phase:m.phase,z:r.z,x:r.x,vx:r.vx,t:+m.raceTime.toFixed(3),ground:r.grounded,finished:r.finished,b:r.boostTimer,d:r.dashTimer})",
      );
      if (r.t >= times[0][0]) {
        const [_, where] = times.shift();
        const row = { where, r, fluid: await measure() };
        if (where === "tri optimal" && (await run("!!e.slipstream"))) {
          await run("e.reducedMotion=true");
          row.withoutShutter = await measure();
          await run("e.reducedMotion=false");
        }
        if (where === "tri optimal") {
          if (row.withoutShutter) {
            assert.equal(row.fluid.calls, row.withoutShutter.calls + 1);
            assert.equal(row.fluid.triangles, row.withoutShutter.triangles + 1);
          }
          assert(row.fluid.actors.field > 0);
          await run("e.setQuality('MEDIUM')");
          row.medium = await measure();
          await run("e.setQuality('HIGH')");
          row.high = await measure();
          assert(row.medium.actors.high > 0 && row.high.actors.high > 0);
        }
        rows.push(row);
        console.log(where, r.t, r.z, row.fluid.calls, row.fluid.ms);
      }
      await book.drive(r);
      await run("for(let j=0;j<6;j++)m.updateFrame(1/60)");
    }
    assert.deepEqual(times, []);
    assert.deepEqual(errors, []);
    await save("obturateur", {
      build: await run("build"),
      browser: b.version(),
      device: await run(
        "(()=>{const g=e.renderer.getContext(),v=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(v.UNMASKED_RENDERER_WEBGL)})()",
      ),
      rows,
      errors,
      method:
        "Actual matched keyboard race, one warm draw + three sync draws with readPixels. Sum of all render submissions. JS heap is Chromium coarse estimate, not VRAM.",
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
