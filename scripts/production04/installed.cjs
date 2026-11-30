const { chromium } = require("playwright-core"),
  path = require("path"),
  fs = require("fs/promises"),
  assert = require("assert/strict");
(async () => {
  const [url, out, task] = process.argv.slice(2);
  await fs.mkdir(out, { recursive: true });
  const js = await require("esbuild").build({
      entryPoints: [path.join(__dirname, "installed.ts")],
      bundle: true,
      write: false,
      format: "iife",
      globalName: "QA",
      minify: true,
    }),
    b = await chromium.launch({
      executablePath: process.env.PACK_CHROME_BIN,
      args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
    });
  try {
    const p = await b.newPage({ viewport: { width: 1088, height: 612 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 180000,
    });
    await p.addScriptTag({ content: js.outputFiles[0].text });
    const run = (s) =>
      p.evaluate(
        `(()=>{const {engine:e,manager:m,build}=__PACK_ATTACK__;${s}})()`,
      );
    if (task !== "photos") {
      const info = await run("return QA.inspect(m,e)");
      await fs.writeFile(
        path.join(out, "organes.json"),
        JSON.stringify(info) + "\n",
      );
      assert.equal(info.phase, "RESULTS");
      assert(
        info.align.length ===
          (["07","08","09","10"].includes(info.build.production)
            ? 57
            : info.build.production === "06"
              ? 54
              : info.build.production === "05"
                ? 38
                : 14) && info.align.every((a) => a.maxM < 0.002),
      );
      assert.equal(
        info.blocked.length,
        0,
        "Machine between player and the chase lens",
      );
      console.log(
        info.samples,
        "sightlines",
        info.blocked.length,
        "occlusions",
      );
    }
    if (task !== "audit") {
      await run(
        "e.setQuality('HIGH');m.startRace(2026);document.getElementById('ui-layer').style.display='none';document.getElementById('speed-lines-overlay').style.display='none';",
      );
      const list = await run("return QA.shots.length"),
        images = [];
      const filter = process.env.PACK_PHOTOS?.split(",");
      for (let i = 0; i < list; i++) {
        if (filter && !filter.includes(await run(`return QA.shots[${i}][0]`)))
          continue;
        const row = await run("return QA.photo(m,e," + i + ")");
        await p.screenshot({
          path: path.join(out, row.id + ".jpg"),
          quality: 90,
          type: "jpeg",
          timeout: 120000,
        });
        console.log(row.id);
        images.push(row);
      }
      await fs.writeFile(
        path.join(out, "poses.json"),
        JSON.stringify({ build: await run("return build"), images, errors }) +
          "\n",
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
