// One continuous 60 Hz keyboard lap in the HTTP player. Observer samples all
// nine sectors, including the passages between them. Never writes a pose/AI.
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("node:fs/promises"),
  path = require("node:path");
(async () => {
  const [url, out, mode = "solo"] = process.argv.slice(2);
  const solo = mode === "solo",
    film = process.argv.includes("--film");
  let enc;
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 880, height: 508 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 180000,
    });
    const click = (id) => p.locator("#" + id).click({ force: true });
    if (solo) {
      await click("btn-options");
      await click("btn-inspect");
    } else {
      await p.evaluate(() => __PACK_ATTACK__.manager.startRace(2026));
    }
    await p.evaluate((solo) => {
      const { manager: m, engine: e } = __PACK_ATTACK__;
      window.draw = e.render.bind(e);
      e.render = () => {};
      window.ev = [];
      window.store = localStorage.getItem("pack_attack_citeo_records_v1");
      const fn = solo ? "stepInspection" : "step",
        step = m.physics[fn].bind(m.physics);
      m.physics[fn] = (...a) => {
        const events = step(...a);
        ev.push(
          ...events
            .filter((v) => v.racerIndex === m.getPlayerState().index)
            .map((v) => ({ ...v, t: +m.raceTime.toFixed(3) })),
        );
        return events;
      };
    }, solo);
    const frames = [];
    if (film) {
      enc = await require("./projection.cjs")(
        p,
        path.join(out, "passages.mp4"),
      );
      await p.evaluate(() => {
        const tag = document.createElement("div");
        tag.id = "repere-film";
        tag.style.cssText =
          "position:fixed;left:12px;top:17%;border-left:4px solid #dbe839;background:#15251de0;color:#fff;padding:4px 8px;font:700 12px monospace";
        document.body.append(tag);
      });
    }
    const edition = await p.evaluate(() => __PACK_ATTACK__.build.production);
    const cuts =
      edition === "07" && solo
        ? [[21, 136, 166]]
        : edition === "07"
          ? [
              [21, 129, 167],
              [20, 385, 430],
              [23, 1235, 1291],
            ]
          : [
              [12, 37, 77],
              [13, 78, 109],
              [14, 126, 164],
              [15, 253, 286],
              [16, 294, 323],
              [17, 350, 377],
              [18, 924, 971],
              [19, 1138, 1183],
            ];
    const book = require("../production05/keyboard.cjs")(p, { solo });
    const rows = [],
      shots = [],
      marks = [
        36, 78, 130, 255, 295, 352, 423, 574, 655, 791, 927, 988, 1142, 1271,
        1325,
      ];
    for (let i = 0; i < 2000; i++) {
      const s = await p.evaluate(() => {
        const m = __PACK_ATTACK__.manager,
          r = m.getPlayerState();
        return {
          phase: m.phase,
          z: r.z,
          x: r.x,
          y: r.y,
          vx: r.vx,
          v: -r.vz,
          t: +m.raceTime.toFixed(3),
          ground: r.grounded,
          finished: r.finished,
          cp: r.checkpointIndex,
        };
      });
      if (s.t > 0 && i % 3 === 0) rows.push(s);
      if (s.finished && (solo || s.phase === "RESULTS")) break;
      await book.drive(s);
      await p.evaluate(() => {
        const m = __PACK_ATTACK__.manager;
        for (let k = 0; k < 6; k++) m.updateFrame(1 / 60);
      });
      const cut = film && cuts.find((v) => -s.z >= v[1] && -s.z < v[2]);
      if (cut) {
        await p.evaluate(
          ([id, local]) => {
            document.querySelector("#repere-film").textContent =
              "PRISE " + id + (local ? " / CONDUITE SOLO" : " / CAMÉRA PILOTE");
            draw();
          },
          [cut[0], solo],
        );
        await enc.frame();
        frames.push({ ref: cut[0], t: s.t, s: -s.z });
      }
      if (marks.length && -s.z >= marks[0]) {
        const mark = marks.shift();
        if (!solo) {
          await p.evaluate(() => draw());
          await p.screenshot({
            path: path.join(out, "passage-" + mark + ".jpg"),
            type: "jpeg",
            quality: 87,
          });
        }
        shots.push([mark, s.t, s.z]);
      }
    }
    if (enc) {
      await enc.finish();
      enc = null;
      assert(cuts.every((c) => frames.some((f) => f.ref === c[0])));
      await fs.writeFile(
        path.join(out, "montage.json"),
        JSON.stringify({
          fps: 10,
          frames,
          method:
            "Extracts from the same keyboard race; six physics ticks per captured frame.",
        }) + "\n",
      );
    }
    const result = await p.evaluate(() => {
      const m = __PACK_ATTACK__.manager,
        r = m.getPlayerState();
      return {
        build: __PACK_ATTACK__.build,
        phase: m.phase,
        roster: m.racers.length,
        brains: m.botBrains.filter(Boolean).length,
        cp: r.checkpointIndex,
        finished: r.finished,
        rank: r.liveRank,
        auto: m.autoPilotPlayer,
        recordsChanged:
          localStorage.getItem("pack_attack_citeo_records_v1") !== store,
        events: ev,
      };
    });
    await fs.writeFile(
      path.join(out, mode + ".json"),
      JSON.stringify({
        ...result,
        shots,
        rows,
        changes: book.changes,
        errors,
        method:
          "Trusted browser key input, one start to finish. No teleport or player AI. Ticks driven at game time.",
      }) + "\n",
    );
    assert(result.finished && result.cp === 7);
    assert.equal(result.phase, solo ? "INSPECTION" : "RESULTS");
    assert.equal(result.recordsChanged, !solo);
    assert.equal(result.roster, solo ? 1 : 12);
    assert.equal(result.brains, solo ? 0 : 11);
    assert.equal(result.auto, false);
    assert.equal(
      result.events.some((v) => v.kind === "DASH"),
      !solo,
    );
    assert(result.events.some((v) => v.kind === "BOOST_PAD"));
    assert.equal(
      result.events.filter((v) => v.kind === "CHECKPOINT").length,
      7,
    );
    assert.deepEqual(errors, []);
    console.log(mode, result.phase, rows.at(-1).t, shots.length);
    if (solo) {
      await p.keyboard.press("Digit1");
      assert.equal(
        await p.evaluate(
          () => __PACK_ATTACK__.manager.getPlayerState().finished,
        ),
        false,
      );
    }
  } finally {
    enc?.abort();
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
