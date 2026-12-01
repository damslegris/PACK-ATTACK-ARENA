// Follow a rival that actually chose the lower dispatch conveyor in the free
// race. Three stills, not a shortcut in the keyboard film or a posed landing.
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("node:fs/promises"),
  path = require("node:path");
(async () => {
  const [url, out] = process.argv.slice(2);
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 960, height: 540 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 180000,
    });
    const start = await p.evaluate(() => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__;
      e.setQuality("PERFORMANCE");
      m.startRace(2026);
      m.autoPilotPlayer = true;
      window.draw = e.render.bind(e);
      e.render = () => {};
      for (let k = 0; k < 9000; k++) {
        m.updateFrame(1 / 60);
        const r = m.racers.find(
          (r) =>
            !r.isPlayer &&
            r.grounded &&
            r.y < -1.8 &&
            r.z < -1133 &&
            r.z > -1138,
        );
        if (!r) continue;
        window.who = r.index;
        window.lens = e.camera.clone();
        window.chase = new m.arcadeCam.constructor();
        chase.snapBehindRacer(r);
        document.getElementById("ui-layer").style.display = "none";
        document.getElementById("speed-lines-overlay").style.display = "none";
        const strip = document.createElement("div");
        strip.id = "dispatch-label";
        strip.style.cssText =
          "position:fixed;top:10px;left:12px;padding:6px 12px;background:#183e36e8;border-left:4px solid #eec541;color:white;font:700 14px system-ui";
        document.body.append(strip);
        return {
          build,
          driver: r.callsign,
          who: r.index,
          selectedAt: m.raceTime,
          x: r.x,
          y: r.y,
          z: r.z,
        };
      }
      throw Error("No independent rival on the lower inlet");
    });
    assert.equal(start.build.production, "05");
    const rows = [];
    for (const [id, mark] of [
      ["entree", 1148],
      ["charge", 1154],
      ["remontee", 1163],
    ]) {
      const row = await p.evaluate((mark) => {
        const { manager: m, engine: e } = __PACK_ATTACK__,
          r = m.racers[who];
        for (let k = 0; k < 420 && -r.z < mark; k++) {
          m.updateFrame(1 / 60);
          chase.updateGameplay(lens, r, 0, 0, m.raceTime, false, 1 / 60);
        }
        if (-r.z < mark || -r.z > mark + 1 || r.y > -0.1)
          throw Error("Missing ordinary passage below the upper deck");
        const cam = e.camera.clone();
        e.camera.copy(lens, false);
        e.updateSunTarget(r.x, r.y, r.z);
        m.world.update(
          m.raceTime,
          0,
          e.camera.position,
          r.collectedTokens,
          r.z,
        );
        document.getElementById("dispatch-label").textContent =
          `QUAI INFÉRIEUR  /  ${r.callsign}  ·  ${(-r.z).toFixed(1)} m`;
        draw();
        e.camera.copy(cam, false);
        return {
          x: r.x,
          y: r.y,
          z: r.z,
          t: m.raceTime,
          rank: r.liveRank,
          ground: r.grounded,
          eye: lens.position.toArray(),
        };
      }, mark);
      await p.screenshot({
        path: path.join(out, id + ".jpg"),
        type: "jpeg",
        quality: 91,
        timeout: 90000,
      });
      rows.push({ id, ...row });
    }
    assert.deepEqual(errors, []);
    await fs.writeFile(
      path.join(out, "observations.json"),
      JSON.stringify(
        {
          method:
            "Three unposed free-race observations of one non-player, ordinary pursuit camera on that rival; editorial strip, no HUD swap or racer writes.",
          seed: 2026,
          start,
          rows,
          errors,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(
      start.driver,
      rows.map((r) => [r.id, r.z, r.y]),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
