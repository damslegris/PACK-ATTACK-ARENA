// Identical real inputs up to the first splitter and beyond its unwind. Read
// the actual lens and actor matrices, not the nominal spring constants.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 360 },
  async ({ p, run, save, errors }) => {
    await run("e.setQuality('PERFORMANCE');m.startRace(2026)");
    const book = require("../production05/keyboard.cjs")(p),
      rows = [];
    for (let i = 0; i < 323; i++) {
      const r = await run(
        `(()=>{const body=m.racerEntities.find(v=>v.state===r).root.position,screen=body.clone();screen.y+=r.faction.heightMeters*.55;screen.project(c);return {phase:m.phase,z:r.z,x:r.x,vx:r.vx,t:+m.raceTime.toFixed(3),ground:r.grounded,finished:r.finished,boost:r.boostTimer,dash:r.dashTimer,sorts:r.correctSorts,fov:c.fov,dist:c.position.distanceTo(body),ndc:[screen.x,screen.y],strength:e.slipstream.strength,eye:c.position.toArray()}})()`,
      );
      rows.push(r);
      await book.drive(r);
      await run("for(let j=0;j<6;j++)m.updateFrame(1/60)");
    }
    const cross = rows.findIndex((r) => r.sorts > 0);
    assert(cross > 150 && rows[cross].boost > 0);
    const peak = rows
      .slice(cross, cross + 10)
      .reduce((p, r) => (r.fov > p.fov ? r : p));
    const unwind = rows
      .slice(cross + 17)
      .find(
        (r) =>
          r.ground &&
          !r.boost &&
          !r.dash &&
          r.strength < 0.08 &&
          r.fov < peak.fov - 7,
      );
    assert(unwind, "Field did not wind back after the earned boost");
    assert.deepEqual(errors, []);
    await save("suivi", {
      build: await run("build"),
      changes: book.changes,
      cross,
      peak,
      unwind,
      rows,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
