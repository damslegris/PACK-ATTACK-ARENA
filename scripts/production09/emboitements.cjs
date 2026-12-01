// Actual body/fixture intersections against vertical probing rays. Each sample
// takes the highest body triangle and the lowest underside triangle at EXACTLY
// the same x/z. A pair of merely overlapping bounding boxes is not evidence.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 720, height: 510 },
  async ({ p, run, click, press, dt, save, errors }) => {
    await click("btn-play");
    const data = await p.evaluate(() => {
      const { manager: m, engine: e } = __PACK_ATTACK__;
      // Probe the complete diameter of the central mount, including its
      // annular foot. Seven central rays can land inside its recess and miss
      // the clamped free edge of the can tab. Keep the same gap tolerance.
      const N = 33,
        rows = [];
      function profile(root, radius, top) {
        const cuts = new Float64Array(N * N).fill(top ? -Infinity : Infinity);
        const step = (2 * radius) / (N - 1),
          v = e.camera.position.clone();
        let low = Infinity;
        root.updateWorldMatrix(true, true);
        root.traverse((o) => {
          if (!o.isMesh) return;
          const {
              attributes: { position: pos },
              index,
            } = o.geometry,
            vs = [];
          for (let i = 0; i < pos.count; i++) {
            v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
            vs.push([v.x, v.y - 0.28, v.z - 6]);
            low = Math.min(low, v.y - 0.28);
          }
          for (let i = 0; i < (index?.count ?? vs.length); i += 3) {
            const [a, b, h] = [i, i + 1, i + 2].map(
              (j) => vs[index ? index.getX(j) : j],
            );
            const dx = b[0] - a[0],
              dz = b[2] - a[2],
              ex = h[0] - a[0],
              ez = h[2] - a[2],
              det = dx * ez - ex * dz;
            if (Math.abs(det) < 1e-10) continue;
            const range = (k) => [
              Math.max(
                0,
                Math.ceil((Math.min(a[k], b[k], h[k]) + radius) / step - 1e-6),
              ),
              Math.min(
                N - 1,
                Math.floor((Math.max(a[k], b[k], h[k]) + radius) / step + 1e-6),
              ),
            ];
            const [x0, x1] = range(0),
              [z0, z1] = range(2);
            for (let iz = z0; iz <= z1; iz++)
              for (let ix = x0; ix <= x1; ix++) {
                const x = ix * step - radius,
                  z = iz * step - radius;
                if (x * x + z * z > radius * radius) continue;
                const u = ((x - a[0]) * ez - (z - a[2]) * ex) / det,
                  w = (dx * (z - a[2]) - dz * (x - a[0])) / det;
                if (Math.min(u, w, 1 - u - w) < -1e-6) continue;
                const y = a[1] + u * (b[1] - a[1]) + w * (h[1] - a[1]),
                  k = iz * N + ix;
                cuts[k] = top ? Math.max(y, cuts[k]) : Math.min(y, cuts[k]);
              }
          }
        });
        return { cuts, low };
      }
      for (let f = 0; f < 6; f++) {
        m.selectedFactionIdx = f;
        m.selectedSkinIdx = f % 4;
        m.selectedAccessoryIdx = 1;
        m.rebuildGarageAvatar();
        const pivot = m.garageGroup.children[0],
          radius = pivot.children[1].scale.x * 0.106;
        const base = profile(pivot.children[0], radius, true);
        for (let a = 1; a < 8; a++) {
          m.selectedAccessoryIdx = a;
          m.rebuildGarageAvatar();
          const acc = m.garageGroup.children[0].children[1];
          const foot = profile(acc, radius, false),
            gaps = foot.cuts
              .map((y, i) => y - base.cuts[i])
              .filter(Number.isFinite);
          rows.push({
            f: f + 1,
            trim: acc.name,
            ground: base.low,
            available: gaps.length,
            radius,
            probePitch: (2 * radius) / (N - 1),
            contact: Math.min(...gaps),
            touching: gaps.filter((y) => y <= 0).length,
            mount: acc.position.toArray(),
          });
        }
      }
      return rows;
    });
    for (const r of data) {
      assert(Math.abs(r.ground) < 0.001, JSON.stringify(r));
      assert(
        r.available >= 100 && r.contact < 0.006 && r.contact > -0.16,
        JSON.stringify(r),
      );
    }
    await run(
      "m.selectedFactionIdx=5;m.selectedSkinIdx=0;m.selectedAccessoryIdx=0;m.startRace(2026)",
    );
    await dt(3.55);
    await press("Shift");
    await dt(0.1);
    const flex = await run(
      `(()=>{const e=m.racerEntities.find(v=>v.state===r);return {weights:e.folds.map(v=>v[0]),timer:r.dashTimer}})()`,
    );
    assert(
      flex.timer > 0 &&
        flex.weights.every((v) => Math.abs(v) > 0.04) &&
        flex.weights.length > 0,
    );
    await run("m.enterTitle()");
    await click("btn-options");
    await click("btn-inspect");
    await press("KeyG");
    await press("KeyP");
    await dt(0.1);
    const state = () =>
      run(
        `(()=>{const g=w.root.getObjectByName('Manufacture 09 • gare d’expédition'),p=g.children.filter(o=>['Colis scellé','Bac à mandrins','Caisse cerclée'].includes(o.name));return {time:d.time,loads:p.map(s=>s.position.toArray())}})()`,
      );
    const parked = await state();
    await press("Shift");
    await dt(0.5);
    assert.deepEqual(await state(), parked);
    await press("KeyP");
    await dt(0.4);
    const live = await state();
    assert(
      live.loads.length === 6 &&
        live.time > parked.time &&
        JSON.stringify(parked.loads) !== JSON.stringify(live.loads),
    );
    assert.deepEqual(errors, []);
    await save("montage", {
      build: await run("build"),
      rows: data,
      flex,
      parked,
      live,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
