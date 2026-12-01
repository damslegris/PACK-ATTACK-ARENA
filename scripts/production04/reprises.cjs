// Four true contacts located by the browser race observer, replayed once from
// the grid. The other driver's camera is editorial; never write a racer pose.
const fs = require("fs/promises"),
  path = require("path"),
  { once } = require("events"),
  { spawn } = require("child_process"),
  assert = require("assert/strict"),
  { chromium } = require("playwright-core");
(async () => {
  const [url, log, out] = process.argv.slice(2),
    audit = JSON.parse(await fs.readFile(log));
  await fs.mkdir(out, { recursive: true });
  const takes = (
    audit.build.production === "05"
      ? [
          ["C3_allotir", "Sortie des convoyeurs"],
          ["G4_verrou", "Le verrou dans la galerie"],
          ["T5_mandrins", "La table des mandrins"],
          ["F9_bascule", "Dernière levée"],
        ]
      : [
          ["battant_D4", "Le battant"],
          ["sertisseuse_04", "Sous la matrice"],
          ["rob_s5_2", "Le préhenseur"],
          ["transbordeur_05", "Le transbordeur"],
        ]
  ).map(([id, title]) => {
    const ev = audit.events.find((x) => x.machine === id);
    assert(ev, id);
    return { ...ev, title };
  });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  let enc;
  try {
    const p = await b.newPage({ viewport: { width: 896, height: 504 } }),
      c = await p.context().newCDPSession(p),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 180000,
    });
    const build = await p.evaluate(() => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__;
      e.setQuality("PERFORMANCE");
      m.startRace(2026);
      m.autoPilotPlayer = true;
      window.draw = e.render.bind(e);
      e.render = () => {};
      window.eye = new m.arcadeCam.constructor();
      window.seen = [];
      const step = m.physics.step.bind(m.physics);
      m.physics.step = (...args) => {
        const events = step(...args);
        for (const v of events)
          if (v.machine) seen.push({ ...v, time: m.raceTime });
        return events;
      };
      document.querySelector("#ui-layer").style.display = "none";
      document.querySelector("#speed-lines-overlay").style.display = "none";
      const strip = document.createElement("div");
      strip.id = "rep-strip";
      strip.style.cssText =
        "position:fixed;left:12px;top:10px;background:#143c32f2;color:#fff4d6;border-left:5px solid #f1c03a;padding:7px 12px;font:700 14px system-ui;line-height:1.3";
      document.body.append(strip);
      return build;
    });
    assert.deepEqual(build, audit.build);
    enc = spawn(
      process.env.FFMPEG || "ffmpeg",
      [
        "-loglevel",
        "error",
        "-y",
        "-f",
        "image2pipe",
        "-c:v",
        "mjpeg",
        "-framerate",
        "12",
        "-i",
        "pipe:0",
        "-an",
        "-c:v",
        "libx264",
        "-threads",
        "2",
        "-preset",
        "veryfast",
        "-crf",
        "20",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        path.join(out, "reprises.mp4"),
      ],
      { stdio: ["pipe", "ignore", "inherit"] },
    );
    const done = once(enc, "close"),
      rows = [];
    for (const [i, take] of takes.entries()) {
      await p.evaluate(
        ({ take }) => {
          const { manager: m, engine: e } = __PACK_ATTACK__,
            r = m.racers[take.racerIndex];
          for (let k = 0; k < 9900 && m.raceTime < take.t - 1.48; k++)
            m.updateFrame(1 / 60);
          eye.snapBehindRacer(r);
          for (let j = 0; j < 70; j++)
            eye.updateGameplay(e.camera, r, 0, 0, m.raceTime, false, 1 / 60);
        },
        { take },
      );
      const frames = [];
      for (let j = 0; j < 40; j++) {
        const row = await p.evaluate(
          ({ take, i }) => {
            const { manager: m, engine: e } = __PACK_ATTACK__,
              r = m.racers[take.racerIndex];
            for (let k = 0; k < 5; k++) {
              m.updateFrame(1 / 60);
              eye.updateGameplay(e.camera, r, 0, 0, m.raceTime, false, 1 / 60);
            }
            e.updateSunTarget(r.x, r.y, r.z);
            m.world.update(
              m.raceTime,
              0,
              e.camera.position,
              r.collectedTokens,
              r.z,
            );
            const hit = seen.find(
              (v) =>
                v.machine === take.machine &&
                v.racerIndex === r.index &&
                Math.abs(v.time - take.t) < 0.00001,
            );
            document.querySelector("#rep-strip").textContent =
              `0${i + 1} / 04   ${take.title.toUpperCase()}  ·  ${r.callsign}  |  ${hit ? "CONTACT" : "APPROCHE"}   ${m.raceTime.toFixed(2)} s   ·   P${r.liveRank}`;
            draw();
            return {
              t: +m.raceTime.toFixed(3),
              x: +r.x.toFixed(3),
              y: +r.y.toFixed(3),
              z: +r.z.toFixed(3),
              rank: r.liveRank,
              vz: +r.vz.toFixed(3),
              ground: r.grounded,
              contact: !!hit,
            };
          },
          { take, i },
        );
        frames.push(row);
        const { data } = await c.send("Page.captureScreenshot", {
          format: "jpeg",
          quality: 87,
          fromSurface: true,
        });
        if (!enc.stdin.write(Buffer.from(data, "base64")))
          await once(enc.stdin, "drain");
      }
      assert(
        !frames[0].contact && frames.at(-1).contact,
        take.machine + " must replay at exact original tick",
      );
      rows.push({ take, frames });
      console.log(take.title, take.driver, frames[0].t, frames.at(-1).t);
    }
    enc.stdin.end();
    assert.equal((await done)[0], 0);
    assert.deepEqual(errors, []);
    await fs.writeFile(
      path.join(out, "reprises.json"),
      JSON.stringify({
        build,
        seed: 2026,
        method:
          "4 windows from one replay, original inputs and physics; new chase on named racer and editorial strip; 5 ticks/picture, 12 fps silent",
        rows,
        errors,
      }) + "\n",
    );
  } finally {
    if (enc && enc.exitCode === null) {
      enc.stdin.destroy();
      enc.kill("SIGKILL");
    }
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
