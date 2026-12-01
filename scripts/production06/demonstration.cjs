const { chromium } = require("playwright-core"),
  fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict");
(async () => {
  const [url, out] = process.argv.slice(2);
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  let enc;
  try {
    const p = await b.newPage({ viewport: { width: 880, height: 508 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 160,
      timeout: 180000,
    });
    await p.locator("#btn-options").click({ force: true });
    const build = await p.evaluate(() => __PACK_ATTACK__.build);
    await p.evaluate(() => {
      const e = __PACK_ATTACK__.engine;
      window.draw = e.render.bind(e);
      e.render = () => {};
    });
    enc = await require("./projection.cjs")(
      p,
      path.join(out, "inspection.mp4"),
    );
    const frames = [],
      chapters = [],
      mark = (name) => chapters.push({ s: frames.length / 10, name }),
      press = (k) => p.keyboard.press(k),
      down = (k) => p.keyboard.down(k),
      up = (k) => p.keyboard.up(k);
    async function take(n, pan = 0) {
      for (let i = 0; i < n; i++) {
        if (pan) await p.mouse.move(360 + i * pan, 232 + i * 1.4);
        const row = await p.evaluate(() => {
          const { manager: m, engine: e } = __PACK_ATTACK__;
          for (let j = 0; j < 6; j++) m.updateFrame(1 / 60);
          if (m.desk) draw();
          const r = m.getPlayerState(),
            d = m.desk;
          return {
            view: d?.free ? "vol" : m.phase,
            machine: d?.time,
            hidden: d?.hidden,
            stopped: d?.stopped,
            s: r && -r.z,
            eye: e.camera.position.toArray(),
          };
        });
        await enc.frame();
        frames.push(row);
      }
    }
    mark("Options · entrée en régie");
    await take(6);
    await p.locator("#btn-inspect").click({ force: true });
    await take(7);
    mark("4 · contrôle du gabarit");
    await press("Digit4");
    await take(7);
    await down("KeyW");
    await take(4);
    await up("KeyW");
    mark("V · quitter le pilote");
    await press("KeyV");
    await down("Space");
    await down("KeyA");
    await take(3);
    await up("Space");
    await up("KeyA");
    await p.mouse.move(360, 232);
    await p.mouse.down();
    await take(12, 11);
    await p.mouse.up();
    mark("P · arrêter la ligne");
    await press("KeyP");
    await take(6);
    const startFreeze = frames.at(-1).machine;
    await press("KeyH");
    await down("KeyC");
    await take(4);
    await up("KeyC");
    await down("KeyD");
    await take(3);
    await up("KeyD");
    assert.equal(frames.at(-1).machine, startFreeze);
    mark("Sous le tablier · reprise");
    await press("KeyP");
    await down("Space");
    await take(4);
    await up("Space");
    await press("KeyH");
    await take(6);
    mark("R · retrouver exactement le pilote");
    await press("KeyR");
    await take(10);
    mark("9 · quai supérieur, sans peloton");
    await press("Digit9");
    await take(7);
    await down("KeyZ");
    await take(17);
    await up("KeyZ");
    await enc.finish();
    enc = null;
    assert.deepEqual(errors, []);
    await fs.writeFile(
      path.join(out, "demonstration.json"),
      JSON.stringify({
        build,
        chapters,
        frames,
        fps: 10,
        errors,
        method:
          "Menu, keys and drag in actual HTTP build. Six 60 Hz updates per composed picture. No camera or actor placement by recorder.",
      }) + "\n",
    );
    console.log(frames.length, "frames", chapters.length, "chapters");
  } finally {
    enc?.abort();
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
