// Same keyboard run twice. Within the first run the three shutter gains are
// photographed without a physics step between them. The second run engages
// the shipping reduced-motion option, including the different chase response.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 704, height: 396 },
  async ({ p, run, click, shot, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const takes = [];
    for (const reduced of [false, true]) {
      await run("m.enterTitle()");
      await click("btn-options");
      if ((await run("e.reducedMotion")) !== reduced) await click("opt-motion");
      assert.equal(await run("e.reducedMotion"), reduced);
      await run("e.setQuality('PERFORMANCE');m.startRace(2026)");
      const book = require("../production05/keyboard.cjs")(p);
      let rows = [];
      for (let i = 0; i < 89; i++) {
        const r = await run(
          "({phase:m.phase,x:r.x,vx:r.vx,z:r.z,t:+m.raceTime.toFixed(3),ground:r.grounded,finished:r.finished,d:r.dashTimer})",
        );
        if (i >= 72 && i <= 87) {
          const lens = await run(
            "({fov:c.fov,p:e.slipstream.strength,axis:e.slipstream.target.toArray(),reduced:e.reducedMotion})",
          );
          for (const [n, g] of reduced
            ? [["attenuee", 1.15]]
            : [
                ["retenue", 0.55],
                ["course", 1.15],
                ["spectacle", 1.45],
              ]) {
            await run("e.slipstream.gain=arg", g);
            await shot(n + "-" + i);
          }
          await run("e.slipstream.gain=1.15");
          rows.push({ i, r, lens });
        }
        await book.drive(r);
        await run("for(let s=0;s<6;s++)m.updateFrame(1/60)");
      }
      await book.drive({ phase: "TITLE", z: 0, finished: true, t: 9 });
      takes.push({ reduced, rows, changes: book.changes });
    }
    const [full, calm] = takes;
    assert.deepEqual(full.changes, calm.changes);
    assert.deepEqual(
      full.rows.map((v) => v.r),
      calm.rows.map((v) => v.r),
    );
    assert(
      full.rows.some((v) => v.r.d > 0) && full.rows.some((v) => v.r.d === 0),
    );
    assert(full.rows.some((v, i) => v.lens.fov > calm.rows[i].lens.fov + 5));
    assert.deepEqual(errors, []);
    await save("rafale", { build: await run("build"), takes, errors });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
