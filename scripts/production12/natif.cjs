// Native rAF without a screenshot, readPixels, another timer or a replacement
// updateFrame. Uses the exact game journal; capture a short *partial* window.
const { chromium } = require("playwright-core"),
  fs = require("node:fs/promises"),
  assert = require("node:assert/strict");
const [url, file] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 704, height: 396 } }),
      errors = [];
    p.on("pageerror", (v) => errors.push(v.message));
    p.on("console", (v) => {
      if (v.type() === "error" || /INVALID_OPERATION/.test(v.text()))
        errors.push(v.text());
    });
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 200,
      timeout: 240000,
    });
    const meta = await p.evaluate(() => {
      const { engine: e, manager: m, build } = __PACK_ATTACK__;
      e.chooseQuality("PERFORMANCE");
      e.pilot.setLog(true);
      e.pilot.setTarget(60);
      m.startRace(2026);
      const g = e.renderer.getContext(),
        ext = g.getExtension("WEBGL_debug_renderer_info");
      return {
        build,
        browser: navigator.userAgent,
        device: ext && g.getParameter(ext.UNMASKED_RENDERER_WEBGL),
        buffer: [g.drawingBufferWidth, g.drawingBufferHeight],
      };
    });
    await p.keyboard.press("F8");
    await p.keyboard.down("ArrowUp");
    await p.waitForFunction(
      () => __PACK_ATTACK__.engine.journal.total.cb.n >= 60,
      null,
      { polling: 250, timeout: 900000 },
    );
    const panel = await p.locator("#frame-meter").innerText();
    assert(panel.includes("Soumis") && /\b[1-9]\d* appels/.test(panel), panel);
    const result = await p.evaluate(() => {
      const { engine: e, manager: m } = __PACK_ATTACK__;
      const j = e.journal.report();
      m.enterTitle();
      return j;
    });
    await p.keyboard.up("ArrowUp");
    assert.deepEqual(errors, []);
    assert(result.total.submissions > 0);
    await fs.writeFile(
      file,
      JSON.stringify({ meta, partial: true, panel, result, errors }, null, 2) +
        "\n",
    );
    console.log(result.total);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
