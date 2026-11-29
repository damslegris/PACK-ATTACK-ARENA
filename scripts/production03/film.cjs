// A single playthrough. No reset, teleport, fast-forward, camera scripting,
// interpolated frame or edit. Six 1/60 ticks per recorded picture; 10 fps.
// Capture HUD via the compositor, encode progressively (no large JPEG dump).
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { once } = require("node:events"),
  { spawn } = require("node:child_process"),
  { chromium } = require("playwright-core");
const [url, out] = process.argv.slice(2);
(async () => {
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  let enc;
  try {
    const p = await b.newPage({
        viewport: { width: 896, height: 504 },
        deviceScaleFactor: 1,
      }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 200,
      timeout: 180000,
    });
    await p.evaluate(() => document.fonts.ready);
    const build = await p.evaluate(() => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__;
      e.setQuality("PERFORMANCE");
      m.startRace(2026);
      m.autoPilotPlayer = true;
      e.render();
      return build;
    });
    const cdp = await p.context().newCDPSession(p);
    enc = spawn(
      process.env.FFMPEG || "ffmpeg",
      [
        "-loglevel",
        "error",
        "-y",
        "-f",
        "image2pipe",
        "-c:v",
        "mjpeg",
        "-framerate",
        "10",
        "-i",
        "pipe:0",
        "-an",
        "-c:v",
        "libx264",
        "-threads",
        "2",
        "-preset",
        "veryfast",
        "-crf",
        "20",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        path.join(out, "course-integrale.mp4"),
      ],
      { stdio: ["pipe", "ignore", "inherit"] },
    );
    const ended = once(enc, "close");
    const rows = [];
    let finals = 0;
    for (let i = 0; i < 1800; i++) {
      const row = await p.evaluate((i) => {
        const { manager: m, engine: e } = __PACK_ATTACK__,
          draw = e.render;
        if (i) {
          try {
            e.render = () => {};
            for (let k = 0; k < 6; k++) m.updateFrame(1 / 60);
          } finally {
            e.render = draw;
          }
          if (m.phase !== "RESULTS") e.render();
        }
        const r = m.getPlayerState();
        return [
          m.phase,
          +m.raceTime.toFixed(3),
          +r.z.toFixed(2),
          r.liveRank,
          r.checkpointIndex,
        ];
      }, i);
      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "jpeg",
        quality: 87,
        fromSurface: true,
      });
      if (!enc.stdin.write(Buffer.from(data, "base64")))
        await once(enc.stdin, "drain");
      rows.push(row);
      if (i % 100 === 0) console.log(i, row);
      if (row[0] === "RESULTS" && ++finals === 12) break;
    }
    enc.stdin.end();
    const [code] = await ended;
    assert.equal(code, 0);
    assert.equal(rows.at(-1)[0], "RESULTS");
    assert.deepEqual(errors, []);
    await fs.writeFile(
      path.join(out, "film.json"),
      JSON.stringify({
        build,
        method:
          "one grid-to-results race, 6 fixed ticks per frame, 10 fps at game time, no cuts, silent",
        seed: 2026,
        viewport: [896, 504],
        preset: "PERFORMANCE",
        frames: rows.length,
        seconds: rows.length / 10,
        rows,
        errors,
      }) + "\n",
    );
    console.log("Film", rows.length);
  } finally {
    // Close the pipe on a cancelled compositor capture as well as on success.
    if (enc && enc.exitCode === null && enc.signalCode === null) {
      enc.stdin.destroy();
      enc.kill("SIGKILL");
    }
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
