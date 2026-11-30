// Observe the meshes which the GPU actually receives, including in the
// countdown (raceTime==0) and in a detached, stopped inspection. No direct
// writes to joints, flags, LOD slots, physics inputs or the factory clock.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 800, height: 450 },
  async ({ p, run, click, press, dt, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const state = () =>
      run(
        `(()=>{const lod=slots=>({near:slots.filter(v=>v.mesh.geometry===v.hi).length,field:slots.filter(v=>v.mesh.geometry===v.lo).length}),f=w.root.getObjectByName('Pavillon du tri 0'),shoes=w.animatedPushers.filter(v=>v.spec.id.startsWith('jauge6_')||v.spec.id.startsWith('pb_s6_'));return {phase:m.phase,t:m.raceTime,clock:d?.time??null,axes:w.startAxes.map(v=>[v.name,v.rotation.y]),socle:w.root.getObjectByName('Socle').matrixWorld.toArray(),flag:Array.from(f.geometry.attributes.position.array.slice(-15)),shoes:shoes.map(b=>[b.spec.id,...b.mesh.position.toArray()]),r:[r.x,r.y,r.z],roster:m.racers.length,camera:c.position.toArray(),plant:lod(e.detail.staticSlots),stock:lod(e.detail.actorSlots),lens:[c.fov,e.slipstream.strength]}})()`,
      );
    await run("m.startRace(2026)");
    await dt(0.22);
    await run("draw()");
    const a = await state();
    await dt(0.56);
    await run("draw()");
    const b = await state();
    assert.equal(b.phase, "COUNTDOWN");
    assert.equal(a.t, b.t);
    assert.equal(a.clock, null);
    assert.equal(a.roster, 12);
    assert.deepEqual(a.r, b.r);
    assert.deepEqual(a.socle, b.socle);
    assert.equal(b.axes.length, 2);
    for (let i = 0; i < 2; i++)
      assert(Math.abs(b.axes[i][1] - a.axes[i][1]) > 0.02);
    assert.notDeepEqual(a.flag, b.flag);
    assert(b.stock.field > 0 && !b.stock.near);
    await run("e.setQuality('MEDIUM');draw()");
    const medium = await state();
    assert(medium.stock.near > 0);
    // At the grid all twelve can legitimately be nearer than 16 m. Wait
    // normally as the AI field pulls away from the stationary human.
    await dt(7);
    await run("draw()");
    const away = await state();
    assert(away.stock.near && away.stock.field);
    await run("m.enterTitle()");
    await click("btn-options");
    await click("btn-inspect");
    await press("KeyG");
    await press("KeyP");
    await dt(0.1);
    const parked = await state();
    await dt(1);
    const frozen = await state();
    for (const k of ["clock", "axes", "flag", "shoes", "socle", "r"])
      assert.deepEqual(frozen[k], parked[k], k);
    assert.equal(parked.roster, 1);
    assert.equal(typeof parked.clock, "number");
    assert.equal(parked.shoes.length, 6);
    await press("KeyP");
    await dt(0.32);
    const resumed = await state();
    assert(resumed.clock > parked.clock);
    assert.notDeepEqual(resumed.axes, frozen.axes);
    assert.notDeepEqual(resumed.shoes, frozen.shoes);
    assert.deepEqual(resumed.r, parked.r);
    assert.deepEqual(errors, []);
    await save("horloge", {
      build: await run("build"),
      a,
      b,
      medium,
      away,
      parked,
      frozen,
      resumed,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
