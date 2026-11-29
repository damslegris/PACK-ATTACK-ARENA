// Simulation-only instrumented intervals; NOT GPU time or native FPS.
const { chromium } = require("playwright-core"),
  fs = require("fs");
(async () => {
  const [url, out] = process.argv.slice(2),
    b = await chromium.launch({
      executablePath: process.env.PACK_CHROME_BIN,
      args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
    });
  try {
    const p = await b.newPage({ viewport: { width: 848, height: 480 } });
    const errors = [];
    p.on("pageerror", (err) => errors.push(err.message));
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 180000,
    });
    const report = await p.evaluate(() => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__;
      m.startRace(2026);
      m.autoPilotPlayer = true;
      e.render = () => {};
      const total = {};
      function wrap(obj, k, group = k) {
        if (!obj?.[k]) return;
        const call = obj[k].bind(obj);
        obj[k] = (...args) => {
          const a = performance.now(),
            res = call(...args);
          total[group] = (total[group] || 0) + performance.now() - a;
          return res;
        };
      }
      for (const bot of [...m.botBrains, m.playerTestBrain])
        wrap(bot, "computeInput", "planner");
      wrap(m.physics, "step");
      wrap(m.world, "driveBeds");
      wrap(m.world, "update", "world");
      const windows = [];
      for (const station of [280, 440, 592, 1150]) {
        let k = 0;
        while (m.getPlayerState().z > -station && k++ < 6000)
          m.updateFrame(1 / 60);
        if (k >= 6000) throw Error("station");
        for (const key of Object.keys(total)) total[key] = 0;
        const frames = [];
        for (let i = 0; i < 90; i++) {
          const a = performance.now();
          m.updateFrame(1 / 60);
          frames.push(performance.now() - a);
        }
        frames.sort((a, b) => a - b);
        windows.push({
          station,
          end: m.getPlayerState().z,
          frames: 90,
          totalMs: { ...total },
          p50: frames[44],
          p95: frames[85],
        });
      }
      return {
        build,
        seed: 2026,
        viewport: [innerWidth, innerHeight],
        windows,
        method:
          "instrumented updateFrame; no drawing; 90 fixed ticks per window; world includes driveBeds",
      };
    });
    if (errors.length) throw Error(errors.join("; "));
    report.browser = b.version();
    fs.writeFileSync(out, JSON.stringify(report, null, 2) + "\n");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
