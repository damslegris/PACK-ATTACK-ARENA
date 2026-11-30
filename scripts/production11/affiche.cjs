// Record compositor frames with their actual wall timestamps. No script
// replaces rAF, seeks a CSS clock, writes a transform or runs physics ticks.
const { chromium } = require("playwright-core"),
  fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { execFileSync } = require("node:child_process");
const [url, out] = process.argv.slice(2);
(async () => {
  await fs.mkdir(out, { recursive: true });
  const br = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await br.newPage({ viewport: { width: 1088, height: 612 } }),
      c = await p.context().newCDPSession(p),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      timeout: 180000,
    });
    await p.evaluate(() => document.fonts.ready);
    const rects = () =>
      p.locator(".poster-chips i").evaluateAll((v) =>
        v.map((e) => {
          const r = e.getBoundingClientRect(),
            s = getComputedStyle(e);
          return [
            r.x,
            r.y,
            r.width,
            r.height,
            s.opacity,
            s.visibility,
            s.animationPlayState,
          ];
        }),
      );
    const poses = [await rects()];
    assert.equal(poses[0].length, 6);
    await p.screenshot({ path: path.join(out, "titre.jpg"), quality: 90 });
    const frames = [],
      writes = [];
    let live = true;
    c.on("Page.screencastFrame", (v) => {
      void c
        .send("Page.screencastFrameAck", { sessionId: v.sessionId })
        .catch(() => {});
      const t = v.metadata.timestamp;
      if (!live || (frames.length && t - frames.at(-1).t < 0.065)) return;
      const name = `vue-${String(frames.length).padStart(4, "0")}.jpg`;
      frames.push({ name, t });
      writes.push(
        fs.writeFile(path.join(out, name), Buffer.from(v.data, "base64")),
      );
    });
    await c.send("Page.startScreencast", {
      format: "jpeg",
      quality: 93,
      maxWidth: 1088,
      maxHeight: 612,
    });
    for (let i = 0; i < 3; i++) {
      await p.waitForTimeout(3000);
      poses.push(await rects());
    }
    live = false;
    await c.send("Page.stopScreencast");
    await Promise.all(writes);
    const span = frames.at(-1).t - frames[0].t;
    assert(
      span > 8 && frames.length > 30,
      JSON.stringify({ span, frames: frames.length }),
    );
    assert(
      Math.max(
        ...poses[0].map((v, i) =>
          Math.hypot(v[0] - poses[1][i][0], v[1] - poses[1][i][1]),
        ),
      ) > 10,
    );
    const list =
      frames
        .map(
          (v, i) =>
            `file '${v.name}'\nduration ${(frames[i + 1]?.t - v.t || 0.066).toFixed(6)}`,
        )
        .join("\n") + `\nfile '${frames.at(-1).name}'\n`;
    await fs.writeFile(path.join(out, "ordre.ffconcat"), list);
    execFileSync(
      process.env.FFMPEG || "ffmpeg",
      [
        "-loglevel",
        "error",
        "-y",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        "ordre.ffconcat",
        "-vf",
        "fps=20",
        "-an",
        "-c:v",
        "libx264",
        "-threads",
        "2",
        "-preset",
        "veryfast",
        "-crf",
        "19",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        "affiche.mp4",
      ],
      { cwd: out },
    );
    const first = p.locator(".poster-chips i").first();
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await first.evaluate((e) => getComputedStyle(e).visibility),
      "hidden",
    );
    await p.emulateMedia({ reducedMotion: "no-preference" });
    const click = (s) => p.locator(s).click({ force: true });
    await click("#btn-options");
    assert.equal(
      await first.evaluate((e) => getComputedStyle(e).animationPlayState),
      "paused",
    );
    await click("#opt-motion");
    await click("#btn-opt-close");
    assert.equal(
      await first.evaluate((e) => getComputedStyle(e).visibility),
      "hidden",
    );
    await click("#btn-options");
    await click("#opt-motion");
    await click('[data-qual="MEDIUM"]');
    await p.selectOption("#opt-scale", "0.9");
    await click("#btn-opt-close");
    await p.reload();
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      timeout: 180000,
    });
    const restored = await p.evaluate(() => {
      const e = __PACK_ATTACK__.engine;
      return [e.pilot.choice, e.pilot.manual, e.reducedMotion];
    });
    assert.deepEqual(restored, ["MEDIUM", 0.9, false]);
    await p.keyboard.press("F8");
    await click("#btn-play");
    await p.waitForFunction(
      () =>
        document.querySelector("#frame-meter")?.textContent.includes("appels"),
      null,
      { polling: 150, timeout: 60000 },
    );
    await p.waitForTimeout(2200);
    const meter = await p.locator("#frame-meter").innerText();
    assert(meter.includes("Équilibré"));
    await p.keyboard.press("F8");
    assert(await p.locator("#frame-meter").isHidden());
    assert.equal(await first.count(), 0);
    const report = {
      build: await p.evaluate(() => __PACK_ATTACK__.build),
      browser: br.version(),
      viewport: [1088, 612],
      span,
      frames: frames.length,
      poses,
      wallTimestamps: frames.map((v) => v.t - frames[0].t),
      restored,
      meter,
      errors,
    };
    await fs.writeFile(
      path.join(out, "affiche.json"),
      JSON.stringify(report, null, 2) + "\n",
    );
    assert.deepEqual(errors, []);
    console.log(
      frames.length,
      "images du compositeur",
      span.toFixed(2),
      "s",
      meter,
    );
  } finally {
    await br.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
