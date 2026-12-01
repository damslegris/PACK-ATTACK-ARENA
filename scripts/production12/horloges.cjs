// The real scheduling, game and journal, with controlled callback timestamps.
// Stub ONLY the expensive scene contents; these are contracts, not display FPS.
const assert = require("node:assert/strict"),
  fs = require("node:fs/promises");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 704, height: 396 },
  async ({ p, run, save, press, errors }) => {
    await run(
      "e.render=draw;e.submitScene=()=>{window.issued++};window.issued=0;window.wall=0;e.chooseQuality('MEDIUM');window.tick=(dt)=>{wall+=dt*1000;e.observer.frame(wall,dt,m)}",
    );
    const rows = [];
    let ref;
    for (const cap of [60, 0, 30]) {
      const row = await run(
        `(()=>{e.pilot.setTarget(arg);m.startRace(2026);m.autoPilotPlayer=true;issued=0;for(let i=0;i<1440;i++)tick(1/120);return {cap:arg,callbacks:1440,issued,t:m.raceTime,all:m.racers.map(v=>[v.x,v.y,v.z,v.vx,v.vz,v.liveRank,v.checkpointIndex])}})()`,
        cap,
      );
      if (ref) assert.deepEqual(row.all, ref.all);
      else ref = row;
      assert(Math.abs(row.issued - (cap || 120) * 12) <= 2);
      assert.equal(row.t, ref.t);
      rows.push({
        cap,
        callbacks: row.callbacks,
        issued: row.issued,
        t: row.t,
      });
    }
    const stalls = await run(
      `(()=>{const t=m.raceTime,start=wall;for(let i=0;i<10;i++)tick(.12);return {wallSec:(wall-start)/1000,simSec:m.raceTime-t,bound:.05}})()`,
    );
    assert(Math.abs(stalls.simSec - 0.5) < 0.0001);
    const still = await run(
      `(()=>{m.controller.onPauseRequested();const a=issued;for(let i=0;i<48;i++)tick(1/120);const b=issued;m.enterTitle();for(let i=0;i<48;i++)tick(1/120);return [b-a,issued-b]})()`,
    );
    assert.deepEqual(still, [1, 0]);
    await press("F8");
    await run(
      "e.pilot.setTarget(60);e.pilot.setLog(true);m.startRace(2026);m.autoPilotPlayer=true;for(let i=0;i<2400;i++)tick(1/120)",
    );
    const panel = await p.locator("#frame-meter").innerText();
    assert(
      panel.includes("rAF 120.0/s") && panel.includes("Soumis 60.0/s"),
      panel,
    );
    await press("F8");
    const summary = await run(
      `(()=>{for(let i=0;i<10000&&m.phase!=='RESULTS';i++)tick(1/60);return {phase:m.phase,ready:e.journal.available,report:e.journal.report()}})()`,
    );
    assert.equal(summary.phase, "RESULTS");
    assert(summary.ready);
    assert(summary.report.sectors.every((s) => s.submissions > 1));
    assert.equal(summary.report.total.over50msBoundSec, 0);
    assert(summary.report.total.submissions < summary.report.total.callbacks.n);
    const [down] = await Promise.all([
      p.waitForEvent("download"),
      p.locator("#btn-res-log").click({ force: true }),
    ]);
    const exported = JSON.parse(await fs.readFile(await down.path(), "utf8"));
    assert.deepEqual(exported, summary.report);
    const before = await run("m.raceSeed");
    await p.locator("#btn-res-replay").click({ force: true });
    assert.equal(await run("m.raceSeed"), (before + 137) & 65535);
    assert.equal(await run("m.racers.length"), 12);
    const report = {
      build: await run("build"),
      clock:
        "Horloge injectée, contenu du draw remplacé. Ne mesure pas le GPU.",
      rows,
      stalls,
      still,
      panel,
      official: exported.officialFinishSec,
      total: exported.total,
      sectors: exported.sectors.map((v) => v.submissions),
      download: down.suggestedFilename(),
      replay: true,
      errors,
    };
    assert.deepEqual(errors, []);
    await save("horloges", report);
    console.log(rows, stalls);
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
