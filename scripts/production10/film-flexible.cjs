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
    // Set one lens from the tallest mounted outfit, then keep that lens for
    // every azimuth and livery. The first trial cropped the crown at its tip.
    const fit = await run(
      `(()=>{let lo=Infinity,hi=-Infinity,rad=0;const v=c.position.clone();for(let i=0;i<4;i++){m.selectedSkinIdx=i;m.selectedAccessoryIdx=[0,4,7,1][i];m.rebuildGarageAvatar();m.garageGroup.updateWorldMatrix(true,true);m.garageGroup.traverseVisible(o=>{if(!o.isMesh)return;const at=o.geometry.attributes.position;for(let j=0;j<at.count;j++){v.fromBufferAttribute(at,j).applyMatrix4(o.matrixWorld);lo=Math.min(lo,v.y);hi=Math.max(hi,v.y);rad=Math.max(rad,Math.hypot(v.x,v.z-6));}})}return {cy:(lo+hi)/2,dist:1.075*Math.hypot(rad,(hi-lo)/2)/Math.sin(20*Math.PI/180),lo,hi,rad}})()`,
    );
    let maxNDC = 0;
    const enc = await require("../production06/projection.cjs")(
      p,
      path.join(out, "soufflets.mp4"),
    );
    let n = 0;
    try {
      for (let i = 0; i < 4; i++) {
        await run(
          "const [i,b]=arg;m.selectedSkinIdx=i;m.selectedAccessoryIdx=[0,4,7,1][i];m.rebuildGarageAvatar();m.updateFrame(1/60);c.clearViewOffset();c.position.set(.1,b.cy+.21,6+b.dist);c.lookAt(0,b.cy,6);c.fov=40;c.updateProjectionMatrix()",
          [i, fit],
        );
        for (let j = 0; j < 32; j++) {
          const edge = await run(
            `(()=>{m.garageGroup.rotation.y=arg;draw();let n=0;const v=c.position.clone();m.garageGroup.traverseVisible(o=>{if(!o.isMesh)return;const at=o.geometry.attributes.position;for(let k=0;k<at.count;k++){v.fromBufferAttribute(at,k).applyMatrix4(o.matrixWorld).project(c);n=Math.max(n,Math.abs(v.x),Math.abs(v.y));}});return n})()`,
            (j * Math.PI) / 16,
          );
          assert(
            edge < 0.965,
            `mounted silhouette outside print margin: ${edge}`,
          );
          maxNDC = Math.max(maxNDC, edge);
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
      fit,
      maxNDC,
      anglesPerSkin: 32,
      cosmetics: [0, 4, 7, 1],
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
