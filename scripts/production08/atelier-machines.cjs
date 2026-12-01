const path = require("node:path");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 1000, height: 596 },
  async ({ p, run, shot, click, press, dt, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const g = await require("esbuild").build({
      entryPoints: [path.join(__dirname, "../../src/config/courseSpace.ts")],
      bundle: true,
      format: "iife",
      globalName: "Chart",
      write: false,
    });
    await p.addScriptTag({ content: g.outputFiles[0].text });
    await click("btn-options");
    await click("btn-inspect");
    await press("KeyG");
    await press("KeyP");
    await press("KeyH");
    await dt(0.05);
    await run("e.setQuality('MEDIUM')");
    const plans = [
      ["portique", [2.3, 5, 17.7], [0, 2, -6.7]],
      ["sertir", [-1.6, 11, -404.8], [-8, 11.2, -411.4]],
      ["convoyeur", [1.5, 4, -165], [-3.2, 2.8, -173]],
      ["bielles", [1, 4.8, -148], [-3.7, 4.2, -156]],
      ["robot", [1.8, 12.3, -475], [7.1, 11.9, -482]],
      ["carton", [3.5, 4.6, -165.9], [6.2, 2.28, -171]],
      ["descente", [1, 36, -964], [0, 16, -1010]],
    ];
    for (const [k, a, b] of plans) {
      if (
        process.env.PACK_PLANS &&
        !process.env.PACK_PLANS.split(",").includes(k)
      )
        continue;
      await run(
        `Chart.coursePoint(c.position,...arg[0]);c.lookAt(Chart.coursePoint(c.position.clone(),...arg[1]));c.fov=48;c.updateProjectionMatrix();w.update(d.time,0,c.position,r.collectedTokens,arg[0][2],true);e.updateSunTarget(...arg[1]);e.surveyAtmosphere(20);`,
        [a, b],
      );
      await shot(k);
    }
    require("node:assert/strict").deepEqual(errors, []);
    await save("plans", { plans, build: await run("build"), errors });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
