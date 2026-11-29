// Browser-only workbench. The player is served unchanged. Tick the real game
// in game time; deliver all steering, flight and view changes as DOM input.
const { chromium } = require("playwright-core"),
  fs = require("node:fs/promises"),
  path = require("node:path");
module.exports = async function atelier(url, out, viewport, body) {
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 100,
      timeout: 180000,
    });
    const run = (code, arg) =>
      p.evaluate(
        ({ code, arg }) => {
          const { manager: m, engine: e, build } = __PACK_ATTACK__,
            c = e.camera,
            w = m.world,
            d = m.desk,
            r = m.getPlayerState();
          return eval(code);
        },
        { code, arg },
      );
    await run("window.draw=e.render.bind(e);e.render=()=>{};");
    const keys = p.keyboard,
      press = (k) => keys.press(k),
      click = (id) => p.locator("#" + id).click({ force: true }),
      dt = (seconds) =>
        run(
          "for(let i=0;i<Math.floor(arg*60);i++)m.updateFrame(1/60);if(arg% (1/60)>.000999 && arg*60-Math.floor(arg*60)>.0599)m.updateFrame((arg*60-Math.floor(arg*60))/60)",
          seconds,
        );
    const shot = async (file) => {
      await run("draw()");
      await p.screenshot({
        path: path.join(out, file + ".jpg"),
        quality: 92,
        type: "jpeg",
        timeout: 180000,
      });
    };
    const save = async (file, v) =>
      fs.writeFile(
        path.join(out, file + ".json"),
        JSON.stringify(v, null, 2) + "\n",
      );
    await body({ p, b, out, keys, press, click, run, dt, shot, save, errors });
  } finally {
    await b.close();
  }
};
