// Seeded keyboard lap. Samples the camera, actual timers and visual-only motion
// without moving a racer. At a single boosted frame, print three shutter trials.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 896, height: 504 },
  async ({ run, p, shot, errors, save }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await run(
      `e.setQuality('PERFORMANCE');m.startRace(2026);window.events08=[];const fn=m.physics.step.bind(m.physics);m.physics.step=(...args)=>{const ev=fn(...args);for(const v of ev)if(v.racerIndex===m.getPlayerState().index)events08.push({...v,t:m.raceTime});return ev;}`,
    );
    const book = require("../production05/keyboard.cjs")(p),
      marks = [0, 50, 183, 397, 478, 668, 914, 986, 1266];
    let take = 0,
      power = false,
      normal = false,
      dash = false;
    const view = [],
      camera = () =>
        run(
          "(()=>{const a=m.racerEntities.find(o=>o.state===r)??m.racerEntities[r.index],gl=e.renderer.getContext(),info=e.renderer.info;return {t:m.raceTime,fov:c.fov,eye:c.position.toArray(),tilt:a?.animPivot.rotation.toArray(),strength:e.slipstream?.strength,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],geometries:info.memory.geometries,textures:info.memory.textures,heap:performance.memory?.usedJSHeapSize}})()",
        );
    let timeline = [];
    for (let i = 0; i < 1600; i++) {
      const r = await run(
        "({phase:m.phase,t:+m.raceTime.toFixed(3),x:r.x,vx:r.vx,z:r.z,ground:r.grounded,finished:r.finished,b:r.boostTimer,d:r.dashTimer,sorts:r.correctSorts,cp:r.checkpointIndex,rank:r.liveRank})",
      );
      timeline.push(r);
      if (i % 5 === 0) view.push(await camera());
      if (i === 1) await shot("grille");
      if (r.phase === "RESULTS") break;
      if (take < 9 && -r.z >= marks[take]) {
        await shot("secteur-" + ++take);
      }
      if (!normal && r.t > 4.95) {
        await shot("regime");
        normal = true;
      }
      if (!dash && r.d > 0 && r.t > 3.8) {
        await shot("impulsion");
        dash = true;
      }
      if (!power && r.sorts > 0 && r.b > 0.68 && r.b < 1.03) {
        await shot("super");
        if (await run("!!e.slipstream")) {
          const gain = await run("e.slipstream.gain");
          for (const g of [0, 0.55, 1.45]) {
            await run("e.slipstream.gain=arg", g);
            await shot("obturation-" + g);
          }
          await run("e.slipstream.gain=arg", gain);
        }
        power = true;
      }
      await book.drive(r);
      await run("for(let i=0;i<6;i++)m.updateFrame(1/60)");
    }
    assert.equal(take, 9);
    assert(power && normal && dash);
    assert.equal(timeline.at(-1).phase, "RESULTS");
    assert.deepEqual(errors, []);
    await save("conduite", {
      build: await run("build"),
      events: await run("events08"),
      changes: book.changes,
      view,
      timeline,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
