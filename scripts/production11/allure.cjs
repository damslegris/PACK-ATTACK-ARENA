// Additional normal-speed shot: ordinary player input, not an extracted
// nine-frame gap between two dashes. Use the actual chase camera throughout.
const [url, out] = process.argv.slice(2),
  path = require("node:path"),
  assert = require("node:assert/strict");
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 360 },
  async ({ p, run, keys, dt, save, errors }) => {
    await run("e.chooseQuality('PERFORMANCE');m.startRace(2026)");
    await dt(3.42);
    await keys.down("ArrowUp");
    await dt(0.16);
    const enc = await require("../production06/projection.cjs")(
        p,
        path.join(out, "normal.mp4"),
      ),
      rows = [];
    try {
      for (let i = 0; i < 30; i++) {
        await dt(0.1);
        rows.push(
          await run(
            "(()=>{draw();return {t:m.raceTime,z:r.z,pace:Math.hypot(r.vx,r.vz),dash:r.dashTimer,pad:r.boostTimer,phase:m.phase}})()",
          ),
        );
        await enc.frame();
      }
      await enc.finish();
    } catch (e) {
      enc.abort();
      throw e;
    }
    await keys.up("ArrowUp");
    assert(rows.every((r) => r.phase === "RACING" && r.dash === 0 && !r.pad));
    assert(rows[0].z > rows.at(-1).z + 15);
    assert.deepEqual(errors, []);
    await save("allure", {
      build: await run("build"),
      seed: 2026,
      rows,
      keys: ["ArrowUp"],
      fpsOfFilm: 10,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
