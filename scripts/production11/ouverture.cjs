// Separate first visit and reload in a new browser profile; no measurement
// runs during a race. Keep wire length, encoded entity and decoded size apart.
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("node:fs/promises");
const [url, out] = process.argv.slice(2);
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
      c = await p.context().newCDPSession(p),
      rows = [],
      errors = [];
    let codes = {};
    c.on(
      "Network.responseReceivedExtraInfo",
      (s) => (codes[s.statusCode] = (codes[s.statusCode] || 0) + 1),
    );
    await c.send("Network.enable");
    p.on("pageerror", (m) => errors.push(m.message));
    for (const visit of ["cold", "reload"]) {
      codes = {};
      let t = Date.now();
      if (visit === "cold") await p.goto(url);
      else await p.reload();
      await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
        polling: 100,
        timeout: 180000,
      });
      t = Date.now() - t;
      const r = await p.evaluate(() => {
        const list = performance
          .getEntriesByType("resource")
          .filter((e) => e.name.startsWith(location.origin + "/"));
        return {
          build: __PACK_ATTACK__.build,
          resources: list.length,
          encoded: list.reduce((a, b) => a + b.encodedBodySize, 0),
          transferred: list.reduce((a, b) => a + b.transferSize, 0),
          decoded: list.reduce((a, b) => a + b.decodedBodySize, 0),
          cacheHits: list.filter((x) => !x.transferSize).length,
          review: list.filter((x) => x.name.includes("/review/")).length,
        };
      });
      assert.equal(r.review, 0);
      rows.push({ visit, readyMs: t, httpStatuses: { ...codes }, ...r });
    }
    assert.deepEqual(errors, []);
    await fs.writeFile(
      out,
      JSON.stringify({ browser: b.version(), rows, errors }, null, 2) + "\n",
    );
    console.log(
      rows.map((r) => [
        r.visit,
        r.readyMs,
        r.encoded,
        r.transferred,
        r.httpStatuses,
      ]),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
