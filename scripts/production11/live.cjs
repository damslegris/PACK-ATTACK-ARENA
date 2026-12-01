// Native clock, no framebuffer read, manual profile and identical seed. The
// tiny timing wrapper queues one GPU query for ~1/12 frames, never waits for it.
const { chromium } = require("playwright-core"),
  fs = require("node:fs/promises"),
  assert = require("node:assert/strict");
const [url, out, quality = "PERFORMANCE"] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 704, height: 396 },
      deviceScaleFactor: 1,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    let cold = Date.now();
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 240000,
    });
    cold = Date.now() - cold;
    const start = await p.evaluate((q) => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__;
      e.chooseQuality?.(q);
      e.setQuality(q);
      const rr = e.renderer,
        gl = rr.getContext(),
        ext = gl.getExtension("EXT_disjoint_timer_query_webgl2"),
        debug = gl.getExtension("WEBGL_debug_renderer_info");
      const gpu = [],
        rows = [],
        update = m.updateFrame,
        draw = e.render;
      let since = 0,
        f = 0,
        sub = 0,
        t0 = -1,
        query = null,
        qrow = -1,
        prior = "",
        cpu = 0,
        sim = 0;
      window.mural = { gpu, rows, stop: false };
      m.updateFrame = function (dt) {
        if (mural.stop) return update.call(this, dt);
        const t = performance.now();
        sub = 0;
        try {
          return update.call(this, dt);
        } finally {
          cpu = performance.now() - t;
          sim = cpu - sub;
        }
      };
      e.render = function () {
        if (mural.stop) return draw.call(this);
        if (query) {
          if (gl.getParameter(ext.GPU_DISJOINT_EXT)) {
            gl.deleteQuery(query);
            query = null;
          } else if (gl.getQueryParameter(query, gl.QUERY_RESULT_AVAILABLE)) {
            gpu.push({
              f: qrow,
              ms: gl.getQueryParameter(query, gl.QUERY_RESULT) / 1e6,
            });
            gl.deleteQuery(query);
            query = null;
          }
        }
        let issue = !!ext && !query && f % 12 === 0;
        if (issue) {
          query = gl.createQuery();
          qrow = f;
          gl.beginQuery(ext.TIME_ELAPSED_EXT, query);
        }
        const t = performance.now();
        try {
          return draw.call(this);
        } finally {
          sub += performance.now() - t;
          if (issue) gl.endQuery(ext.TIME_ELAPSED_EXT);
        }
      };
      m.startRace(2026);
      requestAnimationFrame(function observe(t) {
        if (mural.stop) return;
        const r = m.getPlayerState();
        if (t0 >= 0)
          rows.push({
            f,
            wall: t,
            interval: t - t0,
            phase: m.phase,
            previous: prior,
            sim,
            submit: sub,
            js: cpu,
            z: r.z,
            t: m.raceTime,
            dash: r.dashTimer,
            buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
          });
        t0 = t;
        prior = m.phase;
        f++;
        requestAnimationFrame(observe);
      });
      return {
        build,
        quality: e.quality,
        buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
        dpr: devicePixelRatio,
        device: debug && gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
        queryAvailable: !!ext,
        seed: m.raceSeed,
        transfer: performance
          .getEntriesByType("resource")
          .reduce((s, r) => s + r.encodedBodySize, 0),
      };
    }, quality);
    await p.keyboard.down("ArrowUp");
    const wait = (fn) =>
      p.waitForFunction(fn, null, { polling: 200, timeout: 900000 });
    await wait(() => __PACK_ATTACK__.manager.getPlayerState().z < 2);
    await p.keyboard.press("Shift");
    await wait(
      () =>
        mural.rows.filter(
          (v) => v.phase === "RACING" && v.previous === "RACING",
        ).length >= 62,
    );
    await p.keyboard.up("ArrowUp");
    const { gpu, rows } = await p.evaluate(() => {
      mural.stop = true;
      return { gpu: mural.gpu, rows: mural.rows };
    });
    assert(rows.some((v) => v.dash > 0));
    const race = rows
        .filter((v) => v.phase === "RACING" && v.previous === "RACING")
        .slice(2, 62),
      stats = (arr) => {
        let s = arr.slice().sort((a, b) => a - b);
        return Object.fromEntries(
          [0.5, 0.95, 0.99].map((f) => [
            "p" + Math.round(f * 100),
            s[Math.ceil(f * s.length) - 1] ?? null,
          ]),
        );
      };
    const dt = race.map((v) => v.interval);
    const report = {
      start,
      browser: browser.version(),
      coldMs: cold,
      raceIntervals: dt.length,
      fps: (1000 * dt.length) / dt.reduce((a, b) => a + b),
      wall: stats(dt),
      cpu: stats(race.map((v) => v.sim)),
      submit: stats(race.map((v) => v.submit)),
      gpuStats: stats(
        gpu
          .filter((v) => v.f >= race[0].f && v.f <= race.at(-1).f)
          .map((v) => v.ms),
      ),
      over50ms: dt.filter((x) => x > 50).length,
      rows,
      gpu,
      errors,
    };
    await fs.writeFile(out, JSON.stringify(report, null, 2) + "\n");
    assert.deepEqual(errors, []);
    console.log(start.build, report.fps, report.wall, report.gpuStats);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
