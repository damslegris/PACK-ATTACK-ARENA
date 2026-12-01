const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  esbuild = require("esbuild"),
  { chromium } = require("playwright-core");
const [url, out] = process.argv.slice(2);
const plans = [
  ["compacteur", true, [682, 701.3]],
  ["compacteur", false, [701.3]],
  ["palonnier", true, [873, 890.8, 896.1]],
  ["palonnier", false, [875.8]],
  ["ciseaux", true, [1127, 1149.8, 1167.5]],
  ["ciseaux", false, [1146.6]],
];
(async () => {
  await fs.mkdir(out, { recursive: true });
  const bundle = (
    await esbuild.build({
      entryPoints: [path.join(__dirname, "drive.ts")],
      bundle: true,
      write: false,
      format: "iife",
      globalName: "QA",
      minify: true,
    })
  ).outputFiles[0].text;
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 810 } }),
      errors = [],
      trials = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (v) => {
      if (v.type() === "error") errors.push(v.text());
    });
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 180000,
    });
    await p.addScriptTag({ content: bundle });
    await p.evaluate(() => document.fonts.ready);
    const run = (s) =>
      p.evaluate(`(()=>{const {engine:e,manager:m}=__PACK_ATTACK__;${s}})()`);
    await run("e.setQuality('HIGH')");
    const identity = await run("return __PACK_ATTACK__.build");
    // Retake only the three shared exits without splicing a different run into
    // the record. The old chase pose must reproduce before accepting the photo.
    if (process.argv.includes("--merges")) {
      const file = path.join(out, "conduite.json"),
        record = JSON.parse(await fs.readFile(file));
      assert.deepEqual(record.build, identity);
      for (const t of record.trials.filter((t) => t.alternate)) {
        const trial = await run(
          `return QA.trial(m,e,'${t.site}',true,${t.seed}).close()`,
        );
        // JSON records -0 as 0; compare in the same format, with no numeric tolerance.
        assert.deepEqual(JSON.parse(JSON.stringify(trial.merge)), t.merge);
        t.mergeFile = `${t.site}-retour.jpg`;
        await p.screenshot({
          type: "jpeg",
          quality: 90,
          path: path.join(out, t.mergeFile),
          timeout: 120000,
        });
      }
      assert.deepEqual(errors, []);
      await fs.writeFile(file, JSON.stringify(record) + "\n");
      return;
    }
    const full = await run("return QA.whole(m,e)");
    console.log("course", full.phase, full.hits.length);
    for (const [site, alt, stops] of plans) {
      await run(`window.drive=QA.trial(m,e,'${site}',${alt},2026)`);
      const photos = [];
      for (const z of stops) {
        const plate = await run(`return drive.drive(${z})`),
          file = `${site}-${alt ? "bis" : "principal"}-${Math.floor(z)}.jpg`;
        await p.screenshot({
          type: "jpeg",
          quality: 91,
          path: path.join(out, file),
          timeout: 120000,
        });
        photos.push({ file, ...plate });
      }
      const trial = await run("return drive.close()");
      if (alt) {
        trial.mergeFile = `${site}-retour.jpg`;
        await p.screenshot({
          type: "jpeg",
          quality: 90,
          path: path.join(out, trial.mergeFile),
          timeout: 120000,
        });
      }
      trials.push({ ...trial, photos });
      console.log(
        site,
        alt,
        trial.merge.z,
        trial.hits.length,
        trial.respawns,
        trial.jump,
        trial.land,
      );
      await fs.writeFile(
        path.join(out, "conduite.json"),
        JSON.stringify({
          build: identity,
          viewport: [1440, 810],
          quality: "HIGH",
          full,
          trials,
          errors,
        }) + "\n",
      );
    }
    assert.deepEqual(errors, []);
    assert.equal(full.phase, "RESULTS");
    assert.deepEqual(full.hits, []);
    for (const t of trials) {
      assert.deepEqual(t.hits, []);
      assert.equal(t.respawns, 0);
      if (t.site === "compacteur")
        assert(t.alternate ? t.photos.at(-1).y < 9 : t.photos.at(-1).y > 10);
      if (t.site === "palonnier")
        assert(t.alternate ? t.photos[1].y > 27 : t.photos[0].y < 20);
      if (t.site === "ciseaux") {
        assert.equal(t.gate, 7);
        assert(t.alternate ? t.photos[1].y < -4.7 : t.photos[0].y > 1.96);
      }
      if (t.site === "palonnier" && t.alternate) assert(t.jump && t.land);
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
