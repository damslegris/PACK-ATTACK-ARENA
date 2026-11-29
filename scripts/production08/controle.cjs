// Real garage selections passed to real race actors. Verify a contact pose in
// each material family and test inspection inputs separate from the film.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 896, height: 504 },
  async ({ run, p, keys, click, dt, press, shot, save, errors, b }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const rows = [];
    const select = (sel) => p.locator(sel).click({ force: true });
    await click("btn-play");
    for (let f = 0; f < 6; f++)
      for (let s = 0; s < 4; s++) {
        await select(`[data-fac="${f}"]`);
        await select(`[data-skin="${s}"]`);
        const a = s ? ((f + s - 1) % 7) + 1 : 0;
        await select(`[data-acc="${a}"]`);
        await click("btn-start-race");
        const actor = await run(
          `(()=>{const ent=m.racerEntities.find(x=>x.state===r),want=m.assets.skinTextures.get(r.faction.id+'_'+r.skinIndex),materials=[],acc=[];ent.animPivot.traverse(o=>{if(o.isMesh)for(const mat of [o.material].flat())if(mat.map===want)materials.push(mat.name);if(o.name.startsWith('acc_'))acc.push(o.name)});return {id:r.faction.index,skin:r.skinIndex,cosmetic:r.accessoryIndex,acc,materials,field:m.racers.length}})()`,
        );
        assert.equal(actor.id, f);
        assert.equal(actor.skin, s);
        assert.equal(actor.cosmetic, a);
        assert.equal(actor.field, 12);
        assert(actor.materials.length && (!a || actor.acc.length));
        if (!s) {
          await dt(3.5);
          await keys.down("ArrowUp");
          await dt(0.75);
          await press("Shift");
          await dt(0.15);
          actor.thrust = await run(
            `(()=>{const obj=m.racerEntities.find(e=>e.state===r).animPivot;obj.updateWorldMatrix(true,true);const v=c.position.clone();let lowest=Infinity;obj.traverse(o=>{if(o.isMesh){const pos=o.geometry.attributes.position;for(let i=0;i<pos.count;i++)lowest=Math.min(lowest,v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld).y)}});return {active:r.dashTimer,tilt:obj.rotation.toArray(),lowest:lowest-r.y,fov:c.fov}})()`,
          );
          await shot("depart-" + (f + 1));
          await keys.up("ArrowUp");
          assert(actor.thrust.active > 0);
          assert(actor.thrust.lowest > -0.1, JSON.stringify(actor));
        }
        rows.push(actor);
        await run("m.enterGarage()");
      }
    await run("m.enterTitle()");
    await click("btn-options");
    const old = await run("e.reducedMotion");
    await click("opt-motion");
    assert.notEqual(old, await run("e.reducedMotion"));
    await click("opt-motion");
    await click("btn-inspect");
    await press("KeyP");
    const n = await run("d.time");
    await press("KeyG");
    const v = await run("d.speed");
    await press("KeyK");
    assert((await run("d.speed")) > v);
    await press("KeyJ");
    assert.equal(await run("d.speed"), v);
    const lens = await run("d.extent");
    await keys.down("Shift");
    await p.mouse.wheel(0, -98);
    await dt(0.22);
    await keys.up("Shift");
    assert.equal(await run("d.extent"), lens);
    const park = await run("[r.x,r.y,r.z]");
    for (const key of ["KeyW", "KeyQ", "ArrowRight", "Space", "KeyC"]) {
      await keys.down(key);
      await dt(0.15);
      await keys.up(key);
    }
    assert.deepEqual(await run("[r.x,r.y,r.z]"), park);
    for (let k = 1; k <= 9; k++) await press("Digit" + k);
    assert.equal(await run("d.time"), n);
    await press("KeyR");
    await press("Shift");
    await dt(0.06);
    assert.equal(await run("r.dashTimer"), 0);
    await press("Escape");
    assert.equal(await run("m.phase"), "TITLE");
    assert.equal(await run("e.surveyPlan"), null);
    assert.equal(await run("e.slipstream.strength"), 0);
    assert.deepEqual(errors, []);
    await save("controle", {
      build: await run("build"),
      browser: b.version(),
      rows,
      solo: { park, clock: n, gear: v, shiftUnbound: true },
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
