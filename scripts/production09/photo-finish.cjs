// Listen to the real player crossing. No calls to signalDispatch/dispatchBell
// by the harness, pose placement or substitute audio/rail animation.
const assert = require("node:assert/strict"),
  [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 896, height: 504 },
  async ({ p, run, click, shot, save, errors }) => {
    await click("btn-play");
    await run(
      `e.setQuality('PERFORMANCE');m.startRace(2026);window.ringLog=[];const bell=m.audio.dispatchBell.bind(m.audio);m.audio.dispatchBell=()=>{const v=m.getPlayerState();ringLog.push({t:m.raceTime,z:v.z,finished:v.finished,finish:v.finishTime});bell()}`,
    );
    const book = require("../production05/keyboard.cjs")(p),
      marks = [],
      states = [];
    const readRail = () =>
      run(
        `(()=>{const rail=w.root.getObjectByName('Accusé de réception lumineux');return {cells:rail.count,colours:Array.from(rail.instanceColor.array),t:m.raceTime,arrived:m.racers.filter(q=>q.finished).length,player:r.finished}})()`,
      );
    const quiet = await readRail();
    assert.equal(quiet.cells, 20);
    for (let i = 0; i < 1400; i++) {
      const r = await run(
        "({phase:m.phase,x:r.x,vx:r.vx,z:r.z,t:+m.raceTime.toFixed(3),ground:r.grounded,finished:r.finished})",
      );
      if (r.z < -1309 && !marks.length) {
        // Project the printed word, not the centre point of its board. Read
        // the finished atlas, isolating the headline from the small subtitle,
        // three left-hand stripes and underline; include its acute accent.
        const placement = await p.evaluate(() => {
          const { manager: m, engine: e } = __PACK_ATTACK__,
            c = e.camera;
          const mesh = m.world.root.getObjectByName("Émaux de destination");
          const tex = mesh.material.map,
            canvas = document.createElement("canvas");
          canvas.width = tex.image.width;
          canvas.height = tex.image.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(tex.image, 0, 0);
          const w = canvas.width / 4,
            h = canvas.height / 4,
            rgba = ctx.getImageData(0, 0, w, h).data;
          let x0 = w,
            y0 = h,
            x1 = 0,
            y1 = 0,
            count = 0;
          for (let y = Math.floor(0.205 * h); y < 0.82 * h; y++)
            for (let x = Math.floor(0.25 * w); x < 0.75 * w; x++) {
              const i = (y * w + x) * 4;
              if (rgba[i] < 140 || rgba[i + 1] < 150 || rgba[i + 2] < 145)
                continue;
              count++;
              x0 = Math.min(x0, x);
              x1 = Math.max(x1, x + 1);
              y0 = Math.min(y0, y);
              y1 = Math.max(y1, y + 1);
            }
          const { position, uv } = mesh.geometry.attributes,
            quad = [];
          for (let i = 0; i < uv.count; i++)
            if (uv.getX(i) < 0.25 && uv.getY(i) > 0.75) quad.push(i);
          if (quad.length !== 4 || count < 400)
            throw Error("Invalid destination plate");
          const point = (i) =>
            c.position.clone().fromBufferAttribute(position, i);
          const [a, b, , d] = quad,
            origin = point(a),
            ex = point(b).sub(origin),
            ey = point(d).sub(origin);
          mesh.updateWorldMatrix(true, false);
          c.updateMatrixWorld(true);
          const pts = [];
          for (const x of [x0, x1])
            for (const y of [y0, y1]) {
              const u = x / canvas.width,
                v = 1 - y / canvas.height;
              const p = mesh
                .localToWorld(
                  origin
                    .clone()
                    .addScaledVector(
                      ex,
                      (u - uv.getX(a)) / (uv.getX(b) - uv.getX(a)),
                    )
                    .addScaledVector(
                      ey,
                      (v - uv.getY(a)) / (uv.getY(d) - uv.getY(a)),
                    ),
                )
                .project(c);
              pts.push([
                ((1 + p.x) * innerWidth) / 2,
                ((1 - p.y) * innerHeight) / 2,
              ]);
            }
          const box = (id) => {
            const b = document.getElementById(id).getBoundingClientRect();
            return [b.left, b.top, b.right, b.bottom];
          };
          return {
            tilePixels: [x0, y0, x1, y1],
            inkPixels: count,
            word: [
              Math.min(...pts.map((a) => a[0])),
              Math.min(...pts.map((a) => a[1])),
              Math.max(...pts.map((a) => a[0])),
              Math.max(...pts.map((a) => a[1])),
            ],
            toast: box("hud-toast"),
            ranks: box("hud-standings"),
            fov: c.fov,
          };
        });
        await shot("approche-live");
        const [x, y, X, Y] = placement.word;
        assert(
          x > 0 && X < 896 && y > 0 && Y < 504 && X - x > 10 && Y - y > 3,
          JSON.stringify(placement),
        );
        for (const [l, t, h, b] of [placement.toast, placement.ranks])
          assert(
            x >= h || X <= l || y >= b || Y <= t,
            JSON.stringify(placement),
          );
        marks.push({ r, placement });
      }
      if (r.t >= 107.3) states.push(await readRail());
      if (r.finished && marks.length === 1) {
        await shot("ligne-live");
        marks.push({ r });
      }
      if (r.phase === "RESULTS") break;
      await book.drive(r);
      await run("for(let i=0;i<6;i++)m.updateFrame(1/60)");
    }
    const bell = await run("ringLog");
    assert.equal(bell.length, 1);
    assert(bell[0].finished && Math.abs(bell[0].t - bell[0].finish) < 0.03);
    const rows = states.map((s) => ({
      t: s.t,
      arrived: s.arrived,
      player: s.player,
      changed: s.colours.filter((v, i) => i % 3 === 0 && v !== quiet.colours[i])
        .length,
    }));
    assert(rows.some((v) => !v.player && v.arrived === 11 && v.changed === 0));
    assert(rows.some((v) => v.player && v.changed > 0));
    assert(rows.at(-1).player && rows.at(-1).changed === 0);
    assert.deepEqual(errors, []);
    await save("photo-finish", {
      build: await run("build"),
      marks,
      rows,
      bell,
      cells: quiet.cells,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
