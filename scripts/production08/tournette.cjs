// Six commercial base editions, one full revolution each on the real garage
// stage. Same 32 evenly spaced angles / body-centric lens in both editions.
const path = require("node:path");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 480 },
  async ({ p, run, click, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await click("btn-play");
    await run(
      "e.setQuality('MEDIUM');e.scene.environmentIntensity=.53;document.querySelector('#ui-layer').style.visibility='hidden'",
    );
    const enc = await require("../production06/projection.cjs")(
      p,
      path.join(out, "tournette.mp4"),
    );
    let n = 0;
    try {
      for (let f = 0; f < 6; f++) {
        await run(
          "m.selectedFactionIdx=arg;m.selectedSkinIdx=m.selectedAccessoryIdx=0;m.rebuildGarageAvatar();m.updateFrame(1/60)",
          f,
        );
        for (let i = 0; i < 32; i++) {
          await run("m.garageGroup.rotation.y=arg;draw()", (i * Math.PI) / 16);
          await enc.frame();
          n++;
        }
      }
      await enc.finish();
      require("node:assert/strict").deepEqual(errors, []);
      await save("tournette", {
        build: await run("build"),
        angles: 32,
        frames: n,
        fps: 10,
        light: await run(
          "({key:e.sunLight.position.toArray(),intensity:e.sunLight.intensity,probe:e.scene.environmentIntensity,rotation:e.scene.environmentRotation.y,exposure:e.renderer.toneMappingExposure})",
        ),
        errors,
      });
    } catch (e) {
      enc.abort();
      throw e;
    }
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
