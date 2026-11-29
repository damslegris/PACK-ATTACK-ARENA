// Unmatched travel through each seam: upstream, crossing, downstream. Not
// a set of service-camera poses. Rendered exposures are saved as one strip.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  { chromium } = require("playwright-core"),
  sharp = require("sharp"),
  assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
(async () => {
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 960, height: 540 } }),
      rows = [],
      images = [],
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 200,
      timeout: 180000,
    });
    await p.evaluate(() => {
      __PACK_ATTACK__.engine.setQuality("PERFORMANCE");
      __PACK_ATTACK__.manager.startRace(2026);
      __PACK_ATTACK__.manager.autoPilotPlayer = true;
    });
    const c = await p.context().newCDPSession(p);
    for (const [i, boundary] of [
      36, 158, 296, 434, 604, 796, 964, 1156,
    ].entries())
      for (const [j, offset] of [-16, 0, 17].entries()) {
        const row = await p.evaluate((z) => {
          const { engine: e, manager: m } = __PACK_ATTACK__,
            r = m.getPlayerState(),
            render = e.render;
          try {
            e.render = () => {};
            for (let k = 0; k < 10000 && r.z > -z; k++) m.updateFrame(1 / 60);
          } finally {
            e.render = render;
          }
          e.render();
          return { z: r.z, time: m.raceTime, eye: e.camera.position.toArray() };
        }, boundary + offset);
        rows.push({ boundary, offset, ...row });
        const { data } = await c.send("Page.captureScreenshot", {
          format: "jpeg",
          quality: 85,
        });
        images.push({
          input: await sharp(Buffer.from(data, "base64"))
            .resize(384, 216)
            .jpeg()
            .toBuffer(),
          top: i * 220,
          left: j * 388,
        });
      }
    await sharp({
      create: { width: 1160, height: 1756, channels: 3, background: "#14322d" },
    })
      .composite(images)
      .jpeg({ quality: 90 })
      .toFile(path.join(out, "traversee.jpg"));
    await fs.writeFile(
      path.join(out, "traversee.json"),
      JSON.stringify({
        build: await p.evaluate(() => __PACK_ATTACK__.build),
        quality: "PERFORMANCE",
        rows,
        errors,
      }) + "\n",
    );
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
