const path = require("node:path"),
  assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 480 },
  async ({ p, run, click, save, shot, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await click("btn-play");
    await run(
      "e.setQuality('MEDIUM');document.getElementById('ui-layer').style.visibility='hidden';m.selectedFactionIdx=5;",
    );
    const enc = await require("../production06/projection.cjs")(
      p,
      path.join(out, "soufflets.mp4"),
    );
    let n = 0;
    try {
      for (let i = 0; i < 4; i++) {
        await run(
          "m.selectedSkinIdx=arg;m.selectedAccessoryIdx=[0,4,7,1][arg];m.rebuildGarageAvatar();m.updateFrame(1/60);c.clearViewOffset();c.position.set(.1,1.47,9.22);c.lookAt(0,1.13,6);c.fov=37;c.updateProjectionMatrix()",
          i,
        );
        for (let j = 0; j < 32; j++) {
          await run("m.garageGroup.rotation.y=arg;draw()", (j * Math.PI) / 16);
          await enc.frame();
          if (j % 8 === 0) await shot(`soufflet-${i}-${j / 8}`);
          n++;
        }
      }
      await enc.finish();
    } catch (e) {
      enc.abort();
      throw e;
    }
    assert.equal(n, 128);
    assert.deepEqual(errors, []);
    await save("rotation", {
      build: await run("build"),
      pictures: n,
      anglesPerSkin: 32,
      cosmetics: [0, 4, 7, 1],
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
