// Photography of the working stations. The witness runs from the grid.
// Matched plates restore that exact race instant (including shells and lens),
// NOT a claim that a new AI race drove through identical coordinates.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright-core");
const [url, out, record] = process.argv.slice(2);
// Designated lanes plus unmodified race views. Recorded and restored
// poses have the same bodies, lens, clock and HUD in both editions.
const stops = JSON.parse(
  require("node:fs").readFileSync(
    process.env.PACK_STATIONS || path.join(__dirname, "stations.json"),
  ),
).filter((v) => !process.env.PACK_SHOT || v[0] === process.env.PACK_SHOT);
(async () => {
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const page = await b.newPage({
        viewport: { width: 1280, height: 720 },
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
    if (ref)
      for (const [id] of stops)
        assert(
          ref.rows.some((v) => v.id === id),
          `Missing witness pose ${id}`,
        );
    for (const [i, [id, z, lane]] of stops.entries()) {
      const row = await page.evaluate(
        ({ id, z, s, lane }) => {
          const { engine: e, manager: m } = __PACK_ATTACK__,
            p = m.getPlayerState(),
            draw = e.render;
          let restore;
          if (!s) {
            try {
              e.render = () => {};
              for (let k = 0; k < 12000 && p.z > z; k++) m.updateFrame(1 / 60);
            } finally {
              e.render = draw;
            }
            if (lane) {
              const backup = { ...p },
                rig = m.arcadeCam;
              p.x = lane[0];
              p.y = lane[1];
              p.grounded = true;
              p.vx = p.vy = 0;
              p.vz = -12.6;
              p.facingYaw = 0;
              rig.snapBehindRacer(p);
              for (let k = 0; k < 90; k++)
                rig.updateGameplay(
                  e.camera,
                  p,
                  0,
                  0,
                  m.raceTime,
                  false,
                  1 / 60,
                );
              m.racerEntities.forEach((r) => r.syncVisuals(m.raceTime, 1 / 60));
              m.world.update(
                m.raceTime,
                0,
                e.camera.position,
                p.collectedTokens,
                p.z,
              );
              e.updateSunTarget(p.x, p.y, p.z);
              m.ui.updateHUD(m.racers, p, m.raceTime, null);
              restore = () => {
                Object.assign(p, backup);
                rig.snapBehindRacer(p);
              };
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
          const shot = {
            id,
            lane: lane ?? null,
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
          restore?.();
          return shot;
        },
        { id, z, lane, s: ref?.rows.find((r) => r.id === id) },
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
          assert.deepEqual(row[k], ref.rows.find((r) => r.id === id)[k]);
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
          : "grid race; specified service lanes only reposition the player for a still; chase rig unchanged",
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
