// A/B fixed lens and bodies, not FPS. Software WebGL may take seconds per
// synchronous readback; measure away from the capture/encoding jobs.
const { chromium } = require("playwright-core"),
  fs = require("node:fs/promises"),
  path = require("node:path");
(async () => {
  const plans07 = process.argv.includes("--plans07");
  const [url, file] = process.argv.slice(2),
    w = JSON.parse(
      await fs.readFile(
        path.join(
          __dirname,
          plans07
            ? "../../review/production07/avant/prises.json"
            : "../../review/production06/avant/prises.json",
        ),
      ),
    ),
    b = await chromium.launch({
      executablePath: process.env.PACK_CHROME_BIN,
      args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
    });
  try {
    const p = await b.newPage({
      viewport: { width: 960, height: 556 },
      deviceScaleFactor: 1,
    });
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 160,
      timeout: 180000,
    });
    const header = await p.evaluate(() => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__;
      m.startRace(2026);
      const gl = e.renderer.getContext(),
        ext = gl.getExtension("WEBGL_debug_renderer_info");
      return { build, device: gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) };
    });
    const samples = [];
    for (const [ref, q, full] of plans07
      ? [
          [20, "PERFORMANCE", false],
          [21, "PERFORMANCE", false],
          [22, "PERFORMANCE", false],
          [23, "HIGH", true],
        ]
      : [
          [13, "PERFORMANCE", false],
          [18, "PERFORMANCE", false],
          [19, "PERFORMANCE", false],
          [17, "HIGH", true],
        ]) {
      if (full) await p.setViewportSize({ width: 1920, height: 1080 });
      const sample = await p.evaluate(
        ({ s, q }) => {
          const { manager: m, engine: e } = __PACK_ATTACK__,
            r = m.getPlayerState(),
            c = e.camera;
          Object.assign(r, {
            x: s.x,
            y: s.y,
            z: -s.s,
            vx: s.vx,
            vy: 0,
            vz: -s.v,
            grounded: true,
          });
          m.racerEntities.forEach((a) => a.syncVisuals(s.t, 1 / 60));
          e.setQuality(q);
          c.fov = s.fov;
          c.updateProjectionMatrix();
          c.position.fromArray(s.eye);
          c.quaternion.fromArray(s.rot);
          e.updateSunTarget(r.x, r.y, r.z);
          m.world.update(s.t, 0, c.position, r.collectedTokens, r.z);
          e.setDepthOfField("race", 0, s.v);
          const gl = e.renderer.getContext(),
            pixel = new Uint8Array(4),
            ms = [];
          for (let k = 0; k < 4; k++) {
            const before = performance.now();
            e.render();
            gl.readPixels(4, 4, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
            if (k) ms.push(+(performance.now() - before).toFixed(2));
          }
          return {
            ref: s.ref,
            preset: q,
            buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
            calls: e.renderer.info.render.calls,
            triangles: e.renderer.info.render.triangles,
            ms,
          };
        },
        { s: w.rows.find((r) => r.ref === ref), q },
      );
      samples.push(sample);
      console.log(ref, sample.calls, sample.triangles, sample.ms);
    }
    await fs.writeFile(
      file,
      JSON.stringify(
        {
          ...header,
          browser: b.version(),
          method:
            "Sequential readers, identical chase pose, one warm draw then three synchronous render + pixel readbacks. These are not display FPS.",
          samples,
        },
        null,
        2,
      ) + "\n",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
