// Actual garage negative: fitted body still on its normal turntable, then a
// separate magnifying lens on the closure. The latter is explicitly a detail.
const assert = require("node:assert/strict");
const [url, out, mode = "corps"] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 720, height: 520 },
  async ({ run, click, shot, save, errors, p }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await click("btn-play");
    await run(
      "e.setQuality('MEDIUM');e.scene.environmentIntensity=.53;document.querySelector('#ui-layer').style.visibility='hidden'",
    );
    const rows = [];
    for (let i = 0; i < 6; i++) {
      for (let s = 0; s < (mode === "catalogue" ? 4 : 1); s++) {
        await run(
          "m.selectedFactionIdx=arg[0];m.selectedSkinIdx=arg[1];m.selectedAccessoryIdx=0;m.rebuildGarageAvatar();m.updateFrame(1/60);",
          [i, s],
        );
        const h = [1.02, 1.185, 1.52, 1.21, 0.64, 1.65][i];
        await run(
          "c.clearViewOffset();c.fov=29;c.position.set(0,.28+arg*.5+.52,9.12+arg*.49);c.lookAt(0,.28+arg*.50,6);c.updateProjectionMatrix()",
          h,
        );
        for (const [k, angle] of [0, 0.71, Math.PI / 2, Math.PI].entries()) {
          if (s > 0 && k !== 1) continue;
          await run("m.garageGroup.rotation.y=arg", angle);
          await shot(`${i + 1}-${s + 1}-${k}`);
        }
        if (!s) {
          await run(
            `m.garageGroup.rotation.y=.52;const hh=.28+arg;c.fov=29;c.position.set(.37,hh+.54,7.12);c.lookAt(0,hh-.073,6);c.updateProjectionMatrix()`,
            [1.005, 1.073, 1.36, 1.09, 0.603, 1.49][i],
          );
          await shot(`detail-${i + 1}`);
        }
        rows.push([i, s]);
      }
    }
    assert.deepEqual(errors, []);
    await save("bat", {
      build: await run("build"),
      rows,
      light: await run(
        "({probe:e.scene.environmentIntensity,key:e.sunLight.position.toArray(),intensity:e.sunLight.intensity,ev:e.renderer.toneMappingExposure})",
      ),
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
