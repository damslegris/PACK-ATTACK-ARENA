const assert = require("node:assert/strict"),
  path = require("node:path");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 896, height: 504 },
  async ({ p, run, shot, dt, save, keys, click, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const enc = await require("../production06/projection.cjs")(
      p,
      path.join(out, "affiche.mp4"),
    );
    const chips = p.locator(".poster-chips i");
    assert.equal(await chips.count(), 11);
    try {
      for (let i = 0; i < 24; i++) {
        await p.evaluate(
          (t) =>
            document.querySelectorAll(".poster-chips i").forEach((e) => {
              const a = e.getAnimations()[0];
              a.pause();
              a.currentTime = t;
            }),
          i * 100,
        );
        await enc.frame();
      }
      await enc.finish();
    } catch (e) {
      enc.abort();
      throw e;
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await chips.first().evaluate((e) => getComputedStyle(e).animationName),
      "none",
    );
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await click("btn-options");
    assert.equal(
      await chips.first().evaluate((e) => getComputedStyle(e).visibility),
      "hidden",
    );
    await click("opt-motion");
    await click("btn-opt-close");
    assert.equal(
      await chips.first().evaluate((e) => getComputedStyle(e).visibility),
      "hidden",
    );
    await click("btn-options");
    await click("opt-motion");
    await click("btn-opt-close");
    await run(
      `window.beep=[];window.tickets=[];window.evt=[];const step=m.physics.step.bind(m.physics);m.physics.step=(...a)=>{const ev=step(...a);evt.push(...ev.map(v=>({who:v.racerIndex,kind:v.kind})));return ev;};const confirm=m.ui.confirmSort.bind(m.ui);m.ui.confirmSort=t=>{tickets.push(t);confirm(t);};const sound=m.audio.playSfx.bind(m.audio);m.audio.playSfx=(s,...a)=>{if(s.startsWith('countdown'))beep.push([s,m.countdownTimer]);return sound(s,...a);};m.startRace(2026);`,
    );
    let count = [];
    for (let i = 0; i < 207; i++) {
      await run("m.updateFrame(1/60)");
      const k = await run(
        "({text:document.querySelector('#hud-countdown:not(.hidden)')?.textContent??'',phase:m.phase,t:m.raceTime})",
      );
      if (k.text !== count.at(-1)?.text) {
        count.push({ i, ...k });
        if (k.text) await shot("tempo-" + (k.text === "GO !" ? "go" : k.text));
      }
    }
    assert.deepEqual(
      count.map((r) => r.text),
      ["", "3", "2", "1", "GO !"],
    );
    const sounds = await run("beep");
    assert.deepEqual(
      sounds.map((r) => r[0]),
      ["countdown_beep", "countdown_beep", "countdown_beep", "countdown_go"],
    );
    const rows = [];
    for (const [key, x, z, y, cp, mode] of [
      ["juste", -5.5, -282, 4, 2, "player"],
      ["optique", 0, -547, 7, 3, "player"],
      ["erreur", 5.5, -282, 4, 2, "player"],
      ["rouleau", 4.1, -665, 9.98, 4, "pad"],
      ["rival", 0, -547, 7, 3, "bot"],
      ["commande", 0, -30, 3, 0, "dash"],
    ]) {
      await run(
        "m.startRace(2026);for(let i=0;i<205;i++)m.updateFrame(1/60);tickets.length=evt.length=0;",
      );
      await run(
        `const h=arg[5]==='bot'?m.racers.find(v=>!v.isPlayer):r;Object.assign(h,{x:arg[1],z:arg[2],y:arg[3],checkpointIndex:arg[4],grounded:true,vx:0,vy:0,vz:-20});m.arcadeCam.snapBehindRacer(r);`,
        [key, x, z, y, cp, mode],
      );
      if (mode === "dash") {
        await keys.down("ArrowUp");
        await keys.down("Shift");
      }
      await dt(0.47);
      if (mode === "dash") {
        await keys.up("Shift");
        await keys.up("ArrowUp");
      }
      const row = await run(
        `({key:arg,t:tickets.slice(),events:evt.slice(),visible:!document.querySelector('#hud-sort-ticket').classList.contains('hidden'),until:m.ui.sortUntil,time:m.raceTime})`,
        key,
      );
      rows.push(row);
      const yes = ["juste", "optique"].includes(key);
      assert.equal(row.t.length, +yes, key);
      assert.equal(row.visible, yes, key);
      if (yes) {
        assert(Math.abs(row.until - row.t[0] - 1.08) < 1e-8);
        await shot("ticket-" + key);
        await dt(1.1);
        assert(
          await run(
            "document.querySelector('#hud-sort-ticket').classList.contains('hidden')",
          ),
        );
      }
      assert(
        row.events.some(
          (e) =>
            e.kind ===
            {
              juste: "OPTIMAL_SORT",
              optique: "OPTIQUE_SORT",
              erreur: "WRONG_SORT",
              rouleau: "BOOST_PAD",
              rival: "OPTIQUE_SORT",
              commande: "DASH",
            }[key],
        ),
        key,
      );
    }
    assert.deepEqual(errors, []);
    await save("regie-affiche", {
      build: await run("build"),
      count,
      sounds,
      rows,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
