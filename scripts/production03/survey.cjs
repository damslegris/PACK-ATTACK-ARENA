const fs = require("node:fs/promises"),
  assert = require("node:assert/strict"),
  path = require("node:path"),
  { chromium } = require("playwright-core"),
  esbuild = require("esbuild");
const [url, out] = process.argv.slice(2);
(async () => {
  await fs.mkdir(out, { recursive: true });
  const code = (
    await esbuild.build({
      entryPoints: [path.resolve(__dirname, "../survey_paddock.ts")],
      write: false,
      bundle: true,
      format: "iife",
      globalName: "Audit",
    })
  ).outputFiles[0].text;
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const page = await b.newPage();
    await page.addInitScript(() => (requestAnimationFrame = () => 0));
    await page.goto(url);
    await page.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 150000,
    });
    await page.addScriptTag({ content: code });
    const audit = await page.evaluate(() =>
      Audit.surveyPaddock(__PACK_ATTACK__.manager),
    );
    console.log(audit.lines, audit.hits, JSON.stringify(audit.spotHits));
    await fs.writeFile(
      path.join(out, "field.json"),
      JSON.stringify(audit) + "\n",
    );
    assert.equal(audit.hits, 0);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
