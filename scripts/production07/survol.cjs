const assert = require("node:assert/strict"),
  path = require("node:path"),
  film = require("../production06/projection.cjs");
const [url, out, mode = "preuves"] = process.argv.slice(2);
const probe = mode === "cadre",
  movie = mode === "film";
require("./atelier.cjs")(
  url,
  out,
  movie ? { width: 896, height: 504 } : { width: 1440, height: 810 },
  async ({ p, b, keys, press, click, run, dt, shot, save, errors }) => {
    if (!movie) await run("e.setQuality('HIGH')");
    await click("btn-options");
    await click("btn-inspect");
    await dt(0.2);
    const pose = () =>
        run(
          "[r.x,r.y,r.z,r.vx,r.vy,r.vz,r.facingYaw,m.racerEntities[0].root.quaternion.toArray()]",
        ),
      eye = () => run("c.position.toArray()"),
      rot = () => run("c.quaternion.toArray()"),
      state = () =>
        run(
          "[c.near,c.far,e.scene.fog.density,c.fov,w.skyDome.position.toArray()]",
        );
    const recorded = [],
      read = async (label) => {
        recorded.push({
          label,
          eye: await eye(),
          rot: await rot(),
          state: await state(),
          speed: await run("d.speed"),
          top: await run("d.topDown"),
        });
      };
    const held = async (k, t) => {
      if (t <= 0.00099) return;
      await keys.down(k);
      await dt(t);
      await keys.up(k);
    };
    const gear = async (v) => {
      let k = await run("d.speed");
      while (k !== v) {
        await press(k < v ? "KeyK" : "KeyJ");
        const n = await run("d.speed");
        assert.notEqual(n, k, "vitesse inaccessible");
        k = n;
      }
    };
    const drag = async (dx, dy) => {
      for (let x = Math.round(dx), y = Math.round(dy); x || y; ) {
        const a = Math.max(-260, Math.min(260, x)),
          b = Math.max(-160, Math.min(160, y));
        await p.mouse.move(400, 205);
        await p.mouse.down();
        await p.mouse.move(400 + a, 205 + b);
        await p.mouse.up();
        x -= a;
        y -= b;
      }
    };
    const look = async (yaw, pitch) => {
      const a = await run("[d.angles.y,d.angles.x]");
      await drag(
        Math.atan2(Math.sin(yaw - a[0]), Math.cos(yaw - a[0])) / -0.0033,
        (pitch - a[1]) / -0.0033,
      );
    };
    const target = async (x, y, z) => {
      const a = await eye(),
        dx = x - a[0],
        dz = z - a[2];
      await look(
        Math.atan2(-dx, -dz),
        Math.atan2(y - a[1], Math.hypot(dx, dz)),
      );
    };
    // Pan to a chart position by projecting the displacement onto the current
    // pilot-independent keyboard axes. Never write the camera or the racer.
    const go = async (point, v = 32) => {
      await gear(v);
      const q = await eye(),
        yaw = await run("d.angles.y"),
        dx = point[0] - q[0],
        dy = point[1] - q[1],
        dz = point[2] - q[2];
      const f = -dx * Math.sin(yaw) - dz * Math.cos(yaw),
        r = dx * Math.cos(yaw) - dz * Math.sin(yaw);
      await held(f >= 0 ? "KeyW" : "KeyS", Math.abs(f) / v);
      await held(r >= 0 ? "KeyD" : "KeyQ", Math.abs(r) / v);
      await held(dy >= 0 ? "Space" : "KeyC", Math.abs(dy) / v);
    };
    const views = () =>
      run(
        `(()=>{const bounds=w.inspectionBounds(),missing=[],layers={};w.root.traverse(o=>{if(!o.visible&&o.name)missing.push(o.name);});const zone=w.root.children.filter(o=>o.name.includes('Réserve')||o.name.includes('Préparation des fibres')||o.name.startsWith('D7')||o.name.includes('Courrier'));return {box:[bounds.min.toArray(),bounds.max.toArray()],missing,zone:zone.map(o=>[o.name,o.visible]),cells:Object.keys(w.works),tools:w.works.rigs.length,visibleTools:w.works.rigs.filter(t=>t.root.visible).length,sky:w.skyDome.scale.toArray(),lens:c.fov,stats:e.renderer.info.render,ndc:[bounds.min.x,bounds.max.x].flatMap(x=>[bounds.min.y,bounds.max.y].flatMap(y=>[bounds.min.z,bounds.max.z].map(z=>c.position.clone().set(x,y,z).project(c).toArray())))};})()`,
      );
    const org = await state(),
      parked = await pose();
    await press("KeyG");
    await dt(0.05);
    await press("KeyP");
    await press("KeyH");
    const clock = await run("d.time");
    assert(
      await run(
        "d.free && d.hidden && d.stopped && !m.racerEntities[0].playerRing.visible",
      ),
    );
    assert.equal(
      await run(
        "[...document.querySelector('#ui-layer')?.children||[]].filter(v=>v.getClientRects().length).length",
      ),
      0,
    );
    const group = await run(
      "w.root.children.filter(o=>o.name).map(o=>[o.name,o.position.toArray()]).filter(a=>/sert|bielle|ffranch|décharg|CONVOYEURS|Vallon/i.test(a[0]))",
    );
    await press("KeyO");
    await dt(0.02);
    await shot("campus-aerien");
    const oblique = await views();
    await read("Ensemble oblique · O");
    const orientation = await rot(),
      beforeTop = await eye();
    await press("KeyT");
    assert.deepEqual(await eye(), beforeTop);
    await press("KeyO");
    await dt(0.017);
    await shot("campus-vertical");
    const vertical = await views(),
      overview = await eye();
    const ray = await run("c.getWorldDirection(c.position.clone()).toArray()");
    assert(Math.abs(ray[1] + 1) < 1e-12);
    await read("Nadir cadré · T O");
    for (const take of [oblique, vertical])
      assert(
        take.tools === 53 &&
          take.visibleTools === 53 &&
          take.ndc.every(
            (p) =>
              Math.abs(p[0]) < 1 && Math.abs(p[1]) < 1 && p[2] > -1 && p[2] < 1,
          ),
        JSON.stringify(take.ndc),
      );
    if (probe) {
      await save("cadre", { oblique, vertical, recorded, group });
      return;
    }
    const log = movie ? await film(p, path.join(out, "camera-dieu.mp4")) : null;
    const filmFrames = [];
    async function seq(label, k, seconds, n) {
      if (!log) return;
      filmFrames.push([label, n, k, seconds]);
      if (k) await keys.down(k);
      for (let i = 0; i < n; i++) {
        await dt(seconds / n);
        await run("draw()");
        await log.frame();
      }
      if (k) await keys.up(k);
    }
    try {
      const grab = await eye();
      await drag(48, 18);
      const shifted = await eye();
      assert(
        shifted[0] < grab[0] - 1 &&
          shifted[2] < grab[2] - 1 &&
          shifted[1] === grab[1],
      );
      await read("Plan déplacé à la souris");
      await gear(128);
      const fixed = await eye();
      await held("ArrowRight", 0.5);
      await held("ArrowUp", 0.25);
      await held("Space", 0.5);
      const pan = await eye();
      assert(
        Math.abs(pan[0] - fixed[0] - 64) < 0.01 &&
          Math.abs(pan[2] - fixed[2] + 32) < 0.01 &&
          Math.abs(pan[1] - fixed[1] - 64) < 0.01,
      );
      await read("Translation verticale indépendante");
      await seq("Translation du plan", "KeyQ", 1, 13);
      await seq("Vol vertical · altitude", "KeyC", 0.62, 10);
      await gear(1024);
      await held("Space", 2);
      assert((await eye())[1] > overview[1] + 1900);
      await read("Grande altitude");
      await press("KeyT");
      assert(
        (await rot()).every((n, j) => Math.abs(n - orientation[j]) < 1e-10),
      );
      await press("KeyO");
      await dt(0.017);
      await seq("Campus en perspective", null, 0.3, 6);
      await gear(64);
      await seq("Glissement oblique", "KeyD", 1.4, 15);
      await press("KeyR");
      await dt(0.017);
      assert.deepEqual(await pose(), parked);
      assert(!(await run("d.free || d.topDown")));
      const restored = await state();
      assert.deepEqual(restored.slice(0, 3), org.slice(0, 3));
      await press("Digit4");
      await dt(0.02);
      await press("KeyG");
      await dt(0.02);
      const geo = await require("esbuild").build({
        entryPoints: [path.join(__dirname, "../../src/config/courseSpace.ts")],
        bundle: true,
        format: "iife",
        globalName: "Chart",
        write: false,
      });
      await p.addScriptTag({ content: geo.outputFiles[0].text });
      const chart = (x, y, s) =>
        run("Chart.coursePoint(c.position.clone(),...arg).toArray()", [
          x,
          y,
          -s,
        ]);
      const loc = await run(
        `w.works.rigs.find(o=>o.id==='sertisseuse_04').head.localToWorld(c.position.clone().set(.1,.61,.12)).toArray()`,
      );
      const approach = await chart(-2.7, loc[1] + 1.45, 407.6);
      await go(approach, 128);
      await target(...loc);
      await dt(0.017);
      await shot("presse-detail");
      await read("Outil gauche · bloc et commande");
      await gear(1);
      await seq("Approche mécanique", "KeyW", 2, 16);
      await press("KeyP");
      await seq("Presse · reprise de cadence", null, 1.4, 14);
      await press("KeyP");
      // Cross a visible, solid structural head and descend below the plant grade.
      const centre = await run(
        `(()=>{const row=w.works.rigs.find(o=>o.id==='sertisseuse_04');return row.head.localToWorld(c.position.clone().set(0,.5,0)).toArray()})()`,
      );
      await go(centre, 8);
      await dt(0.017);
      const inside = await eye();
      assert(Math.hypot(...inside.map((v, i) => v - centre[i])) < 0.04);
      await read("À l’intérieur du plateau");
      await go([centre[0], -19, centre[2]], 32);
      await look(await run("d.angles.y"), 1.24);
      await dt(0.017);
      await read("Franchissement du sol · Y −19");
      await go(await chart(-3.3, -2.6, 404), 32);
      await target(...(await chart(-1.2, 4.65, 414)));
      await dt(0.017);
      await shot("sous-structure");
      await read("Sous les structures");
      await gear(8);
      await seq("Sous le quai", "KeyD", 1.4, 14);
      // Screenshot on the opposite carriage from above, still aimed into the 3D site.
      const high = await chart(13, 42, 421),
        aim = await chart(0, 6.7, 405);
      await go(high, 64);
      await target(...aim);
      await dt(0.017);
      await shot("quai-eleve");
      await read("Quai en plongée");
      await seq("Plongée sur le quai", "KeyA", 1.2, 13);
      await gear(0.2);
      const precision = await eye();
      await held("KeyD", 0.25);
      const delta = Math.hypot(
        ...(await eye()).map((v, i) => v - precision[i]),
      );
      assert(Math.abs(delta - 0.05) < 1e-8);
      await read("Précision · 5 cm");
      await press("KeyH");
      assert(await p.locator(".inspection-desk").isVisible());
      await dt(0.02);
      await shot("pupitre");
      const label = await p.locator(".inspection-desk").innerText();
      assert(label.includes("0,2 m/s"));
      await press("KeyH");
      await press("KeyT");
      await press("KeyO");
      await dt(0.017);
      await seq("Plan général", null, 0.2, 7);
      await press("KeyR");
      await dt(0.017);
      await press("Escape");
      assert.equal(await run("m.phase"), "TITLE");
      assert.deepEqual(errors, []);
      if (log) await log.finish();
      await save("survol", {
        build: await run("build"),
        browser: b.version(),
        method:
          "Real G/T/O/H/P/R, mouse drag and keys via Playwright; stepped browser clock; no camera or pilot placement. H.264 is sampled at 10 fps, not a throughput measurement.",
        parked,
        org,
        restored,
        clock,
        ray,
        oblique,
        vertical,
        group,
        inside,
        centre,
        precision: delta,
        label,
        recorded,
        filmFrames,
        errors,
      });
    } catch (e) {
      log?.abort();
      throw e;
    }
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
