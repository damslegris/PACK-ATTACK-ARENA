// Independent wall-clock spot check. Add a read-only rAF observer *after*
// loading; never replace a callback, move an actor, call updateFrame or render.
const fs = require("node:fs/promises"),
  { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({
        viewport: { width: 800, height: 460 },
        deviceScaleFactor: 1,
      }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
      else if (m.text().startsWith("[rAF]")) console.log(m.text());
    });
    // Timeout is a harness budget, not game time. Keep the native clock, full
    // countdown, input, quality and z thresholds identical on a slow CPU.
    const budget = Number(process.env.PACK_NATIVE_WAIT_MS || 240000);
    assert(Number.isFinite(budget) && budget > 0);
    const wait = (fn, arg) =>
      p.waitForFunction(fn, arg, { polling: 175, timeout: budget });
    await p.goto(url);
    await wait(() => window.__PACK_ATTACK__?.ready);
    await p.locator("#btn-play").click({ force: true });
    await p.locator("#btn-start-race").click({ force: true });
    const start = await p.evaluate(() => {
      const { manager: m, engine: e, build } = window.__PACK_ATTACK__,
        gl = e.renderer.getContext(),
        v = gl.getExtension("WEBGL_debug_renderer_info");
      window.p08frames = [];
      requestAnimationFrame(function observe(t) {
        const r = m.getPlayerState();
        p08frames.push({
          wall: t,
          phase: m.phase,
          t: m.raceTime,
          z: r.z,
          dash: r.dashTimer,
        });
        if (p08frames.length % 25 === 0)
          console.info(
            "[rAF]",
            p08frames.length,
            m.phase,
            m.raceTime.toFixed(2),
            r.z.toFixed(2),
          );
        if (m.phase === "COUNTDOWN" || m.phase === "RACING")
          requestAnimationFrame(observe);
      });
      return {
        build,
        phase: m.phase,
        z: m.getPlayerState().z,
        quality: e.quality,
        device: gl.getParameter(v.UNMASKED_RENDERER_WEBGL),
        buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
        auto: m.autoPilotPlayer,
        seed: m.raceSeed,
      };
    });
    assert.equal(start.phase, "COUNTDOWN");
    assert(!start.auto);
    await p.keyboard.down("ArrowUp");
    try {
      await wait(() => __PACK_ATTACK__.manager.getPlayerState().z < 2);
      await p.keyboard.press("Shift");
      await wait(() => __PACK_ATTACK__.manager.getPlayerState().z < -23);
    } catch (error) {
      // Preserve the actual incomplete observation separately, never as a pass.
      const frames = await p.evaluate(() => p08frames.slice());
      await fs.writeFile(
        out + ".partiel",
        JSON.stringify(
          { start, frames, errors, budget, message: String(error) },
          null,
          2,
        ) + "\n",
      );
      throw error;
    }
    await p.keyboard.up("ArrowUp");
    const frames = await p.evaluate(() => p08frames.slice());
    const race = frames.filter((f) => f.phase === "RACING"),
      dt = race
        .slice(1)
        .map((f, i) => f.wall - race[i].wall)
        .sort((a, b) => a - b);
    assert(dt.length >= 18 && race.some((f) => f.dash > 0));
    assert.deepEqual(errors, []);
    await fs.writeFile(
      out,
      JSON.stringify(
        {
          start,
          browser: b.version(),
          viewport: [800, 460],
          frames,
          p50: dt[Math.floor((dt.length - 1) * 0.5)],
          p95: dt[Math.ceil((dt.length - 1) * 0.95)],
          raceIntervals: dt.length,
          waitBudgetMs: budget,
          errors,
          method:
            "Native rAF intervalles muraux sur un court départ clavier Fluide ; aucune substitution du temps. Non représentatif du GPU Mac.",
        },
        null,
        2,
      ) + "\n",
    );
    console.log("Roulage natif", race.at(-1).z, dt.length, "intervalles");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
