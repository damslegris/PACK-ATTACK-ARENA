// Photography of all eight sector joints. The witness runs from the grid.
// Matched plates restore that exact race instant (including shells and lens),
// NOT a claim that a new AI race drove through identical coordinates.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright-core");
const [url, out, record] = process.argv.slice(2);
const stops = [
  ["01-02", -29],
  ["02-03", -151],
  ["03-04", -292],
  ["04-05", -427],
  ["05-06", -592],
  ["06-07", -785],
  ["07-08", -954],
  ["08-09", -1146],
];
(async () => {
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const page = await b.newPage({
        viewport: { width: 1440, height: 810 },
        deviceScaleFactor: 1,
      }),
      errors = [],
      rows = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.addInitScript(() => (requestAnimationFrame = () => 0));
    await page.goto(url);
    await page.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 100,
      timeout: 180000,
    });
    await page.evaluate(() => document.fonts.ready);
    const build = await page.evaluate(() => {
      const { engine: e, manager: m, build } = __PACK_ATTACK__;
      e.setQuality("HIGH");
      m.startRace(2026);
      m.autoPilotPlayer = true;
      return build;
    });
    const ref = record ? JSON.parse(await fs.readFile(record)) : null;
    for (const [i, [id, z]] of stops.entries()) {
      const row = await page.evaluate(
        ({ id, z, s }) => {
          const { engine: e, manager: m } = __PACK_ATTACK__,
            p = m.getPlayerState(),
            draw = e.render;
          if (!s) {
            try {
              e.render = () => {};
              for (let k = 0; k < 12000 && p.z > z; k++) m.updateFrame(1 / 60);
            } finally {
              e.render = draw;
            }
          } else {
            m.phase = "RACING";
            m.raceTime = s.time;
            m.racers.forEach((r, i) => {
              const { usedPortals, collectedTokens, ...v } = s.racers[i];
              Object.assign(r, v);
              r.usedPortals = new Set(usedPortals);
              r.collectedTokens = new Set(collectedTokens);
            });
            for (const ent of m.racerEntities) ent.syncVisuals(s.time, 1 / 60);
            e.camera.position.fromArray(s.eye);
            e.camera.quaternion.fromArray(s.rot);
            e.camera.fov = s.fov;
            e.camera.updateProjectionMatrix();
            e.setDepthOfField("race", 0, Math.hypot(p.vx, p.vz));
            e.updateSunTarget(p.x, p.y, p.z);
            m.world.update(
              s.time,
              1 / 60,
              e.camera.position,
              p.collectedTokens,
              p.z,
            );
            m.ui.updateHUD(m.racers, p, s.time, null);
          }
          e.render();
          return {
            id,
            z: p.z,
            time: m.raceTime,
            rank: p.liveRank,
            eye: e.camera.position.toArray(),
            rot: e.camera.quaternion.toArray(),
            fov: e.camera.fov,
            calls: e.renderer.info.render.calls,
            triangles: e.renderer.info.render.triangles,
            racers: m.racers.map(
              ({ faction, usedPortals, collectedTokens, ...r }) => ({
                ...r,
                usedPortals: [...usedPortals],
                collectedTokens: [...collectedTokens],
              }),
            ),
          };
        },
        { id, z, s: ref?.rows[i] },
      );
      await page.screenshot({
        path: path.join(out, id + ".jpg"),
        type: "jpeg",
        quality: 91,
        timeout: 120000,
      });
      console.log(id, row.z, row.calls);
      if (ref) {
        for (const k of ["eye", "rot", "fov", "z", "rank", "time"])
          assert.deepEqual(row[k], ref.rows[i][k]);
        delete row.racers;
      }
      rows.push(row);
    }
    await fs.writeFile(
      path.join(out, "observations.json"),
      JSON.stringify({
        build,
        method: ref
          ? "same recorded race instant and actual chase lens"
          : "continuous chase race",
        quality: "HIGH",
        seed: 2026,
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
