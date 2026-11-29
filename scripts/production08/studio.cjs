// Matched stage, four azimuths. The avatar/materials are selected in the shipping garage.
const path = require("node:path"),
  assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 480 },
  async ({ run, p, shot, save, click, errors }) => {
    await click("btn-play");
    await run(
      `e.setQuality('MEDIUM');e.scene.environmentIntensity=.53;document.querySelector('#ui-layer').style.visibility='hidden'`,
    );
    const ledger = [];
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 4; j++) {
        if (
          process.env.PACK_STUDIO_ONLY &&
          process.env.PACK_STUDIO_ONLY !== `${i + 1}-${j + 1}`
        )
          continue;
        const acc = j === 0 ? 0 : [1, 2, 3, 4, 5, 6, 7][(i + j - 1) % 7];
        await run(
          `m.selectedFactionIdx=arg[0];m.selectedSkinIdx=arg[1];m.selectedAccessoryIdx=arg[2];m.rebuildGarageAvatar();m.updateFrame(1/60);`,
          [i, j, acc],
        );
        const info = await run(
          `(()=>{const mat=[],nodes=[];m.garageGroup.traverse(o=>{if(o.isMesh){nodes.push(o.name);for(const a of [o.material].flat())mat.push(a.name)}});return {nodes,wrap:mat.some(n=>n.startsWith('Mat_Body_Wrap'))}})()`,
        );
        assert(info.wrap);
        ledger.push([i, j, acc, info]);
        for (const [k, a] of [0, 0.65, 1.571, 3.142].entries()) {
          await run("m.garageGroup.rotation.y=arg;", a);
          await shot(`${i + 1}-${j + 1}-${k}`);
        }
      }
    assert(!errors.length);
    await save("peaux", {
      build: await run("build"),
      light: await run(
        "({key:e.sunLight.position.toArray(),power:e.sunLight.intensity,probe:e.scene.environmentIntensity,rotation:e.scene.environmentRotation.y,exposure:e.renderer.toneMappingExposure})",
      ),
      ledger,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
