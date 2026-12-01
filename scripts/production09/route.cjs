// Keyboard run. Save the physical and lens coordinates at each shutter mark;
// an optional negative sets only the photographic lens AFTER the step and
// restores it before the next one. Statistics and finish are never staged.
const assert = require("node:assert/strict"),
  fs = require("node:fs");
const [url, out, reference] = process.argv.slice(2),
  old = reference ? JSON.parse(fs.readFileSync(reference, "utf8")).rows : null;
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 896, height: 504 },
  async ({ run, shot, save, p, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await run("e.setQuality('PERFORMANCE');m.startRace(2026)");
    const book = require("../production05/keyboard.cjs")(p);
    let mark = 0;
    const rows = [];
    const marks = [3, 58, 178, 399, 477, 649, 891, 980, 1268, 1309, 1335, 1342];
    const names = [
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "approche",
      "ligne",
      "quai",
    ];
    for (let i = 0; i < 1400; i++) {
      const a = await run(
        "({phase:m.phase,x:r.x,vx:r.vx,z:r.z,t:+m.raceTime.toFixed(3),ground:r.grounded,finished:r.finished,cp:r.checkpointIndex,rank:r.liveRank})",
      );
      const k =
        a.phase === "RESULTS"
          ? "resultats"
          : mark < marks.length && -a.z >= marks[mark]
            ? names[mark++]
            : null;
      if (k) {
        let pose = await run(
          "({eye:c.position.toArray(),q:c.quaternion.toArray(),fov:c.fov})",
        );
        const set = (b) =>
          run(
            "c.position.fromArray(arg.eye);c.quaternion.fromArray(arg.q);c.fov=arg.fov;c.updateProjectionMatrix()",
            b,
          );
        if (old) {
          const v = old.find((r) => r.k === k);
          assert.equal(v.i, i);
          assert.deepEqual(v.a, a);
          if (k !== "resultats") await set(v.pose);
        }
        await shot(k);
        if (process.env.PACK_BRACKET === "1" && /^0[1-9]$/.test(k)) {
          for (const q of ["MEDIUM", "HIGH"]) {
            await run("e.setQuality(arg)", q);
            await shot(k + "-" + q);
          }
          await run("e.setQuality('PERFORMANCE')");
        }
        if (old) await set(pose);
        rows.push({ k, i, a, pose });
      }
      if (a.phase === "RESULTS") break;
      await book.drive(a);
      await run("for(let j=0;j<6;j++)m.updateFrame(1/60)");
    }
    assert.equal(rows.length, 13);
    assert.deepEqual(errors, []);
    await save("positions", {
      build: await run("build"),
      rows,
      changes: book.changes,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
