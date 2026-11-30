// Matched exposure strips, at driver height and in the sorting shed. These
// are alternate LIGHT SOURCES rendered by the actual build, not image edits.
const path = require("node:path"),
  assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 864, height: 500 },
  async ({ run, p, shot, click, press, dt, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const g = await require("esbuild").build({
      entryPoints: [path.join(__dirname, "../../src/config/courseSpace.ts")],
      bundle: true,
      write: false,
      format: "iife",
      globalName: "Chart",
    });
    await p.addScriptTag({ content: g.outputFiles[0].text });
    await click("btn-options");
    await click("btn-inspect");
    await press("KeyG");
    await press("KeyP");
    await press("KeyH");
    await dt(0.05);
    await run("e.setQuality('MEDIUM')");
    let rows = [];
    const plans = [
      ["traverse", [0, 7, -164], [1, 4, -184]],
      ["tri", [1.8, 12.3, -475], [7.1, 11.9, -482]],
      ["destination", [-17, 18, -1342], [1, 11, -1396]],
      ["façade", [2, 9, -1351], [0, 10, -1394]],
    ];
    for (const [n, a, b] of plans) {
      for (const look of n === "tri" || n === "traverse"
        ? ["diffuse", "rasante", "jour"]
        : ["jour"]) {
        const light = await run(
          `(()=>{const [a,b,k]=arg;Chart.coursePoint(c.position,...a);c.lookAt(Chart.coursePoint(c.position.clone(),...b));c.fov=49;c.updateProjectionMatrix();w.update(d.time,0,c.position,r.collectedTokens,a[2],true);e.updateSunTarget(...b);e.surveyAtmosphere(24);if(k!=='jour'){e.sunLight.position.copy(e.sunLight.target.position).add(c.position.clone().set(...(k==='diffuse'?[-22,63,20]:[-62,21,13])));e.sunLight.intensity=k==='diffuse'?1.8:3.8;e.hemiLight.intensity=k==='diffuse'?1.37:.47;e.rimLight.intensity=k==='diffuse'?.30:.71;}return {eye:c.position.toArray(),key:e.sunLight.position.toArray(),sun:e.sunLight.intensity,sky:e.hemiLight.intensity,edge:e.rimLight.intensity,probe:e.scene.environmentIntensity}})()`,
          [a, b, look],
        );
        await shot(n + "-" + look);
        rows.push({ n, look, a, b, light });
      }
    }
    assert.deepEqual(errors, []);
    await save("lumiere", { build: await run("build"), rows, errors });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
