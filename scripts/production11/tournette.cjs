// The running garage updates its own yaw and camera on the native animation
// clock. No framebuffer reads or screenshot work in a timing interval.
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
    const p = await b.newPage({
        viewport: { width: 704, height: 396 },
        deviceScaleFactor: 1,
      }),
      errors = [];
    p.on("pageerror", (m) => errors.push(m.message));
    p.on("console", (m) => {
      if (m.type() === "error" || /INVALID_OPERATION/.test(m.text()))
        errors.push(m.text());
    });
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 100,
      timeout: 180000,
    });
    const rows = [];
    for (let f = 0; f < 6; f++) {
      const v = await p.evaluate(async (f) => {
        const { engine: e, manager: m } = __PACK_ATTACK__;
        e.chooseQuality?.("MEDIUM");
        e.setQuality("MEDIUM");
        m.selectedFactionIdx = f;
        m.selectedSkinIdx = 1;
        m.selectedAccessoryIdx = 4;
        m.enterGarage();
        let last = -1,
          warm = 0,
          a;
        const ms = [];
        await new Promise((done) => {
          requestAnimationFrame(function cb(t) {
            if (warm >= 5 && last >= 0) {
              a ??= m.garageOrbitYaw;
              ms.push(t - last);
            }
            last = t;
            warm++;
            if (ms.length < 24) requestAnimationFrame(cb);
            else done();
          });
        });
        return {
          f,
          ms,
          angle0: a,
          angle1: m.garageOrbitYaw,
          buffer: [e.renderer.domElement.width, e.renderer.domElement.height],
        };
      }, f);
      assert(v.angle1 > v.angle0);
      const a = v.ms.slice().sort((a, b) => a - b);
      rows.push({
        ...v,
        p50: a[11],
        p95: a[22],
        p99: a[23],
        fps: 24000 / a.reduce((x, y) => x + y),
        stutters: a.filter((t) => t > 50).length,
      });
      await fs.writeFile(
        file,
        JSON.stringify(
          {
            build: await p.evaluate(() => __PACK_ATTACK__.build),
            browser: b.version(),
            quality: "MEDIUM",
            rows,
            errors,
          },
          null,
          2,
        ) + "\n",
      );
    }
    assert.deepEqual(errors, []);
    console.log("6 rotations natives, Équilibré, 24 intervalles par matière");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
