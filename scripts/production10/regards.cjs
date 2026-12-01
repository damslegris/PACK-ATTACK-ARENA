const path = require("node:path"),
  assert = require("node:assert/strict");
const [url, out, subset = "all"] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 864, height: 486 },
  async ({ run, p, shot, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const g = await require("esbuild").build({
      entryPoints: [path.resolve(__dirname, "../../src/config/courseSpace.ts")],
      bundle: true,
      format: "iife",
      globalName: "Chart",
      write: false,
    });
    await p.addScriptTag({ content: g.outputFiles[0].text });
    await run(
      "e.setQuality('MEDIUM');m.startInspection();m.desk.free=true;document.querySelector('#ui-layer').style.visibility='hidden';m.racerEntities[0].root.visible=false",
    );
    const book = [
      ["31", [50, 52, 76], [170, 4, -260], 64, true],
      ["32", [0, 2.8, 14.6], [0, 4, -7]],
      ["32G", [-5.8, 2.59, 4.83], [-7.8, 2.51, 3.1], 48],
      ["32D", [5.8, 2.59, 4.83], [7.8, 2.51, 3.1], 48],
      ["33", [0, 4.9, -175], [1.2, 3.3, -194]],
      ["34", [-0.15, 6.25, -269], [0, 7.1, -286]],
      ["35", [-5.8, 7.4, -345], [-0.7, 6.73, -365]],
      ["36", [4.1, 11.9, -653], [5.5, 10.8, -668]],
      ["37", [0.2, 12.9, -685], [0.5, 10.3, -705]],
      ["38", [-0.6, 12.62, -708], [-1.3, 10.56, -724]],
      ["39", [-4.9, 14.6, -801], [-6.3, 15.5, -822]],
      ["40", [-3.8, 13.55, -766], [-5.3, 14.7, -795]],
      ["41", [0, 32.4, -943], [0, 36.3, -962]],
      ["arrivee", [0, 7, -1306], [0, 11, -1340]],
      ["atelier", [1.8, 12.3, -475], [7.1, 11.9, -482], 47],
      ["hauteur", [0, 41, -957], [1, 10, -1030]],
      ["presse", [-1.6, 11, -404.8], [-8, 11.2, -411.4], 48],
    ];
    const rows = [];
    for (const [k, a, b, f = 57, site = false] of book) {
      if (subset !== "all" && !subset.split(",").includes(k)) continue;
      await run(
        `(()=>{const [a,b,f,site]=arg,dest=c.position.clone();if(site){c.position.fromArray(a);dest.fromArray(b)}else{Chart.coursePoint(c.position,...a);Chart.coursePoint(dest,...b)}c.lookAt(dest);c.fov=f;c.updateProjectionMatrix();w.update(1.27,0,c.position,r.collectedTokens,b[2],site);e.updateSunTarget(...b);if(site)e.surveyAtmosphere(25);e.setDepthOfField('off');})()`,
        [a, b, f, site],
      );
      await shot(k);
      rows.push({ k, a, b, f, site });
    }
    assert.deepEqual(errors, []);
    await save("regards", { build: await run("build"), rows, errors });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
