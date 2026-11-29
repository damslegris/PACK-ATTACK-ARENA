import assert from "node:assert/strict";
import {
  ArenaPhysics,
  sampleDeckHeightAt,
} from "../../src/physics/ArenaPhysics";
import { CHECKPOINTS } from "../../src/config/courseData";
import { WORKS, workPose, readBodies } from "../../src/config/shiftWorks";
import { PHYSICS_CONFIG as P } from "../../src/config/physicsConfig";
const ids = [
    ["V6_bielle", "D7_bielle"],
    ["sertisseuse_04", "D7_sertir"],
    ["F9_affranchir", "D7_affranchir"],
  ],
  dt = P.fixedDt,
  n = (x: number) => +x.toFixed(3);
const plans = [
  { from: 139, to: 161.9, lanes: [-0.44, 0, 0.41, -4.7, 4.7] },
  { from: 399, to: 428, lanes: [0, -6.5, 6.5] },
  { from: 1249, to: 1284, lanes: [0, -6.85, 6.85] },
];
const report = [];
for (const [j, pair] of ids.entries()) {
  const [a, b] = pair.map((id) => WORKS.find((m) => m.id === id)!);
  assert(Math.abs(a.x - a.anchor + (b.x - b.anchor)) < 1e-6);
  assert.deepEqual(
    [a.kind, a.travel, a.w, a.d, a.h, a.period, a.plate],
    [b.kind, b.travel, b.w, b.d, b.h, b.period, b.plate],
  );
  assert.notEqual(a.phase, b.phase);
  const plan = plans[j],
    runs: any[] = [],
    minLane = [Infinity, Infinity];
  let bothClosed = 0,
    oneClosed = 0;
  for (let k = 0; k < 720; k++) {
    const pass = [a, b].map((m, i) => {
      const q = workPose(m, (k * m.period) / 720);
      let mid = Infinity;
      readBodies(
        m,
        q,
        m.y,
        P.colliderHeight,
        (x, z, lo, hi, w, d) =>
          (mid = Math.min(mid, Math.abs(x) - w - P.colliderRadius)),
      );
      minLane[i] = Math.min(minLane[i], mid);
      return q.bottom < m.y + P.colliderHeight;
    });
    if (pass.every(Boolean)) bothClosed++;
    else if (pass.some(Boolean)) oneClosed++;
  }
  if (a.kind === "press") {
    assert.equal(bothClosed, 0);
    assert(minLane.every((l) => l > 3));
  }
  for (const lane of plan.lanes)
    for (let k = 0; k < 32; k++) {
      const faction = j === 2 && k % 2 ? 1 : 0,
        gate = faction === 1 ? 5.8 : -5.8;
      const ph = new ArenaPhysics(),
        clock = (k * a.period) / 32,
        r = ph.createRacerState(
          0,
          true,
          "APPROCHE",
          faction,
          0,
          0,
          lane,
          -plan.from,
        );
      r.vz = -12.6;
      r.y = sampleDeckHeightAt(r.x, r.z, clock).y;
      r.checkpointIndex = CHECKPOINTS.filter((c) => c.zTrigger >= r.z).at(
        -1,
      )!.index;
      const ev: any[] = [];
      let max = 0,
        gateX = null,
        farthest = 0,
        minSpeed = Infinity,
        peak = 0;
      const startX = r.x;
      for (let i = 0; i < 600 && -r.z < plan.to; i++) {
        const s = -r.z,
          t = clock + i * dt;
        // Choose the pad / faction *after* the pair. At the pendulums allow a
        // half-metre change of line between strikes for the offset centre routes.
        const aim =
          j === 2 && s > 1264.35
            ? gate
            : j === 1 && s > 413.7
              ? -2.35
              : j === 0 && Math.abs(lane) < 1 && lane !== 0
                ? s < 156.5
                  ? 0.36
                  : -0.36
                : lane;
        const out = ph.step(
          [r],
          [
            {
              moveX: Math.max(
                -1,
                Math.min(1, (aim - r.x) * 0.83 - r.vx * 0.075),
              ),
              moveZ: -1,
              jumpPressed: false,
              dashPressed: j === 2 && s > 1264.5 && s < 1264.9 && k % 4 >= 2,
              cameraYaw: 0,
            },
          ],
          t,
          dt,
          true,
        );
        for (const e of out) {
          ev.push({
            k: e.kind,
            m: e.machine,
            x: n(r.x),
            s: n(-r.z),
            dx: n(r.vx),
            dy: n(r.vy),
            forward: n(-r.vz),
          });
          if (e.kind === "OPTIMAL_SORT") gateX = n(r.x);
        }
        max = Math.max(max, -r.vz);
        minSpeed = Math.min(minSpeed, -r.vz);
        if (pair.some((id) => ev.some((e) => e.m === id)))
          farthest = Math.max(farthest, Math.abs(r.x - startX));
        const floor = sampleDeckHeightAt(r.x, r.z, t);
        if (floor.found) peak = Math.max(peak, r.y - floor.y);
      }
      assert(
        -r.z >= plan.to && !ev.some((e) => e.k === "RESPAWN"),
        JSON.stringify({ pair, lane, k, ev }),
      );
      if (j === 2) assert(gateX !== null, JSON.stringify({ lane, k, ev }));
      if (j === 1) assert(ev.some((e) => e.k === "BOOST_PAD"));
      runs.push({
        lane,
        k,
        sort: gateX,
        vmax: n(max),
        vmin: n(minSpeed),
        peak: n(peak),
        excursion: n(farthest),
        events: ev.filter(
          (e) => e.m || e.k === "BOOST_PAD" || e.k.endsWith("_SORT"),
        ),
      });
    }
  const scores = plan.lanes.map((lane) => {
    const v = runs.filter((r) => r.lane === lane),
      hit = v.filter((r) => r.events.some((e: any) => pair.includes(e.m)));
    return {
      lane,
      tries: v.length,
      hits: hit.length,
      open: v.length - hit.length,
    };
  });
  assert(
    scores.find((s) => s.lane === 0 && s.open === 32),
    "No reliable centre line: " + JSON.stringify(scores),
  );
  for (const lane of scores.filter((s) => Math.abs(s.lane) > 1))
    assert(lane.hits && lane.open, JSON.stringify({ pair, lane }));
  report.push({
    pair,
    a,
    b,
    minimumCentreAllowance: minLane.map(n),
    samples: 720,
    bothAtRacerHeight: bothClosed,
    oneAtRacerHeight: oneClosed,
    scores,
    runs,
  });
}
console.log(
  JSON.stringify({
    method:
      "Continuous placed approaches, normal input/step including pads and sorting; 32 start phases per lane. Not free grid results. Clearances are capsule-centre allowances in the local tool frame.",
    report,
  }),
);
