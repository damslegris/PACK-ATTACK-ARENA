const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright-core"),
  esbuild = require("esbuild");
const [url, out] = process.argv.slice(2);
(async () => {
  await fs.mkdir(out, { recursive: true });
  const code = (
    await esbuild.build({
      entryPoints: [path.join(__dirname, "sighting.ts")],
      write: false,
      bundle: true,
      format: "iife",
      globalName: "Look",
    })
  ).outputFiles[0].text;
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({
        viewport: { width: 1280, height: 720 },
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
    await p.addScriptTag({ content: code });
    await p.evaluate(() => document.fonts.ready);
    const build = await p.evaluate(() => {
      __PACK_ATTACK__.engine.setQuality("PERFORMANCE");
      return __PACK_ATTACK__.build;
    });
    const attempts = [],
      views = [];
    for (const site of ["palonnier", "ciseaux"]) {
      let best;
      for (let seed = 2026; seed <= 2037; seed++) {
        const row = await p.evaluate(
          ([site, seed]) =>
            Look.find(
              __PACK_ATTACK__.manager,
              __PACK_ATTACK__.engine,
              site,
              seed,
            ),
          [site, seed],
        );
        attempts.push({ site, seed, found: !!row });
        if (row && (!best || row.score < best.score)) best = row;
        if (best && best.distance < 14) break;
      }
      if (!best) continue;
      // Replay the grid, not a snapshot. Verify the occupants and chase lens
      // before photographing the best fully exposed shell that was observed.
      const pose = await p.evaluate(({ seed, frame, rival }) => {
        const { manager: m, engine: e } = __PACK_ATTACK__;
        m.startRace(seed);
        m.autoPilotPlayer = true;
        const draw = e.render;
        try {
          e.render = () => {};
          for (let i = 0; i <= frame; i++) m.updateFrame(1 / 60);
        } finally {
          e.render = draw;
        }
        e.render();
        const a = m.getPlayerState(),
          b = m.racers.find((r) => r.callsign === rival.callsign);
        return [a.x, a.y, a.z, b.x, b.y, b.z, ...e.camera.position.toArray()];
      }, best);
      assert.deepEqual(pose, [
        best.player.x,
        best.player.y,
        best.player.z,
        best.rival.x,
        best.rival.y,
        best.rival.z,
        ...best.eye,
      ]);
      const file = `${site}-rival.jpg`;
      await p.screenshot({
        path: path.join(out, file),
        type: "jpeg",
        quality: 90,
        timeout: 120000,
      });
      views.push({ ...best, file });
      console.log(
        site,
        best.seed,
        best.rival.callsign,
        best.time,
        best.rival.deck,
        best.distance,
      );
    }
    await fs.writeFile(
      path.join(out, "rivaux.json"),
      JSON.stringify(
        {
          build,
          method:
            "Straight from the grid, same player chase camera. Opposite supported lines, visible-frustum check and six clear rays across the rival shell. Other seeds may produce other traffic.",
          quality: "PERFORMANCE",
          views,
          attempts,
          errors,
        },
        null,
        2,
      ) + "\n",
    );
    assert.deepEqual(errors, []);
    assert.equal(views.length, 2);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
