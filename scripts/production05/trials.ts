// Placed trials: an entry speed and a clock, then only ordinary inputs. Not
// part of the free grids. No repositioning, immunity or writes after launch.
import assert from "node:assert/strict";
import {
  ArenaPhysics,
  sampleDeckHeightAt,
  type RacerPhysicsState,
} from "../../src/physics/ArenaPhysics";
import {
  CHECKPOINTS,
  DECK_SEGMENTS,
  deckCenterAt,
} from "../../src/config/courseData";
import { WORKS, workPose, crossRoll } from "../../src/config/shiftWorks";
const dt = 1 / 60,
  n = (v: number) => +v.toFixed(3),
  clamp = (v: number) => Math.max(-1, Math.min(1, v));
const route = (
  id: string,
  from: number,
  to: number,
  x: number,
  aim: (s: number, x: number) => number,
  lips: number[] = [],
  fire: number[] = [],
) => ({ id, from, to, x, aim, lips, fire });
const ways = [
  route(
    "CV / rouleaux et cliquet",
    160,
    271,
    -5.9,
    (s) => (s < 179 ? -6.25 : s < 211 ? -3.26 : s < 222 ? -4.1 : -5.73),
    [182.6, 194, 226.5],
  ),
  route(
    "CV / retour rouge",
    160,
    271,
    5.5,
    (s) => (s < 205 ? 5.18 : s < 220 ? 3.55 : 5.25),
    [167.7, 212.5, 235.8],
  ),
  route(
    "T5 / appel haut",
    557.8,
    594,
    -8.05,
    (s) => (s < 569 ? -6.85 : s < 580 ? -5.88 : -5.42),
    [569.5],
    [583.7],
  ),
  route(
    "T5 / pesée basse",
    557.8,
    594,
    8.15,
    (s) => (s < 573 ? 7.65 : s < 583 ? 4.48 : 2.67),
    [569.65],
  ),
  route("P6 / contretemps", 604.1, 660, 3.55, (s) =>
    s < 616 ? 4.78 : s < 631 ? -2.67 : s < 651 ? 6.75 : 3.8,
  ),
  route(
    "B6 / échappement",
    744.1,
    795,
    1.23,
    (s) => (s < 755 ? -0.63 : s < 769 ? 2.63 : -4.61),
    [773.45],
  ),
  route(
    "X9 / pont photo",
    1288.1,
    1335.2,
    -0.15,
    (s) => (s < 1321 ? 0.06 : 4.65),
    [1303.8, 1322.15],
    [1315.3],
  ),
  route(
    "X9 / courrier gauche",
    1288.1,
    1335.2,
    -5.25,
    (s) => (s < 1313 ? -5.28 : -5.88),
    [1296.1, 1311.9],
    [1325.7],
  ),
  route(
    "X9 / courrier droit",
    1288.1,
    1335.2,
    5.25,
    (s) => (s < 1321 ? 5.3 : 4.65),
    [1322.15],
    [1311.1],
  ),
];
function entry(ph: ArenaPhysics, x: number, s: number, t: number, i = 0) {
  const r = ph.createRacerState(i, i === 0, "BANC " + i, 0, 0, 0, x, -s);
  r.y = sampleDeckHeightAt(x, -s, t).y;
  r.grounded = true;
  r.vz = -12.6;
  r.checkpointIndex = CHECKPOINTS.filter((c) => c.zTrigger >= -s).at(-1)!.index;
  return r;
}
const nearest = (r: RacerPhysicsState) =>
  DECK_SEGMENTS.filter(
    (d) =>
      r.grounded &&
      r.z <= d.zStart &&
      r.z >= d.zEnd &&
      Math.abs(r.x - deckCenterAt(d, r.z)) <= d.width / 2 &&
      Math.abs(
        r.y -
          d.yStart -
          ((d.yEnd - d.yStart) * (d.zStart - r.z)) / (d.zStart - d.zEnd),
      ) < 0.065,
  ).at(-1)?.id;
function input(r: RacerPhysicsState, w: (typeof ways)[number], prev: number) {
  const s = -r.z,
    aim = w.aim(s, r.x);
  return {
    moveZ: -1,
    moveX: clamp((aim - r.x) * 0.55 - r.vx * 0.064),
    jumpPressed: w.lips.some((m) => prev < m && s >= m),
    dashPressed: w.fire.some((m) => prev < m && s >= m),
    cameraYaw: 0,
  };
}
const clocks = [0.15, 1.27, 2.41, 3.62],
  trials = [];
for (const w of [
  ...ways,
  { ...ways[7], id: "X9 / gauche à plat", lips: [1311.9] },
  { ...ways[8], id: "X9 / droite à plat", lips: [] },
])
  for (const clock of clocks) {
    const ph = new ArenaPhysics(),
      r = entry(ph, w.x, w.from, clock),
      beds: Record<string, number> = {},
      hits: string[] = [],
      events: string[] = [];
    let prev = w.from - 0.05,
      t = clock;
    for (let k = 0; k < 1050 && !r.finished && -r.z < w.to; k++) {
      const cmd = input(r, w, prev);
      prev = -r.z;
      t += dt;
      for (const e of ph.step([r], [cmd], t, dt, true)) {
        events.push(e.kind);
        if (e.machine) hits.push(e.machine);
      }
      const bed = nearest(r);
      if (bed) beds[bed] = (beds[bed] ?? 0) + 1;
      if (events.includes("RESPAWN")) break;
    }
    const reset = events.includes("RESPAWN");
    assert(!reset && (r.finished || -r.z >= w.to), `${w.id} à ${clock} s`);
    trials.push({
      name: w.id,
      clock,
      reset,
      seconds: n(t - clock),
      beds,
      hits,
      jumps: events.filter((e) => e === "JUMP").length,
      pads: events.filter((e) => e === "BOOST_PAD").length,
    });
  }
for (const id of ["s5_table_recue", "s5_retour_pesee", "s9_belt_reception"])
  assert(
    trials.some((r) => r.beds[id] >= 6),
    id,
  );
// Two racers start 1.6 m apart, a narrow raised launch against the port belt.
// Leave the ordinary inter-racer collisions, wake and finish sorter enabled.
const duels = [];
for (const clock of clocks) {
  const ph = new ArenaPhysics(),
    a = ways[6],
    b = ways[7],
    rr = [entry(ph, a.x, 1288.1, clock, 0), entry(ph, b.x, 1289.7, clock, 1)];
  let prev = [1288, 1289.6],
    t = clock,
    order = -1,
    reset = false;
  const passes = [];
  for (let k = 0; k < 600 && !rr.every((r) => r.finished); k++) {
    const cmds = rr.map((r, i) => input(r, i === 0 ? a : b, prev[i]));
    prev = rr.map((r) => -r.z);
    if (
      ph.step(rr, cmds, (t += dt), dt, true).some((e) => e.kind === "RESPAWN")
    ) {
      reset = true;
      break;
    }
    const delta = rr[1].z - rr[0].z;
    if (
      !rr.some((r) => r.finished) &&
      Math.abs(delta) > 0.8 &&
      Math.sign(delta) !== order
    ) {
      order = Math.sign(delta);
      passes.push({
        t: n(t),
        at: n(-(rr[0].z + rr[1].z) / 2),
        by: order > 0 ? "pont" : "gauche",
      });
    }
  }
  assert(!reset && rr.every((r) => r.finished), `duel à ${clock} s`);
  duels.push({
    clock,
    reset,
    passes,
    seconds: rr.map((r) => (r.finished ? n(r.finishTime - clock) : null)),
    ranks: rr.map((r) => (r.finished ? r.finalRank : null)),
  });
}
assert(
  duels.every((d) => !d.reset && d.passes.length),
  "physical pass in each completed duel",
);
assert(
  duels.some((d) => d.ranks[0] === 1) && duels.some((d) => d.ranks[1] === 1),
  "both final routes can win",
);
const presses = WORKS.filter((m) => m.kind === "press").map((m) => {
  let crossing = 1;
  for (let i = 0; i <= 600; i++) {
    const p = i / 600,
      t = (1 + p - m.phase) * m.period;
    if (workPose(m, t).bottom <= m.y + 1.2) {
      crossing = p;
      break;
    }
  }
  const lead = n((crossing - 0.14) * m.period);
  assert(lead > 0.65);
  return {
    id: m.id,
    period: m.period,
    stroke: m.travel,
    width: m.w,
    advanceSeconds: lead,
  };
});
const cross = DECK_SEGMENTS.filter((d) => d.crossDrive).map((d) => {
  let min = 0,
    max = -999;
  for (let k = 0; k < 500; k++) {
    const t = k * 0.03,
      x = d.id === "s3_transfer" ? 5.4 : d.xCenter,
      z = (d.zStart + d.zEnd) / 2,
      q = crossRoll(d.crossDrive!, t);
    const f = sampleDeckHeightAt(x, z, t, d.yStart + 0.1);
    assert(Math.abs(f.convVx - q.speed) < 1e-9);
    const derivative =
      (crossRoll(d.crossDrive!, t + 0.0001).distance -
        crossRoll(d.crossDrive!, t - 0.0001).distance) /
      0.0002;
    assert(Math.abs(q.speed - derivative) < 1e-6);
    min = Math.min(min, q.speed);
    max = Math.max(max, q.speed);
  }
  return { id: d.id, min: n(min), max: n(max), samples: 500 };
});
// Recoverable ejection: sweep entry clocks without writing a trajectory. The
// first free strike that actually LANDS on the salvage shelf is documented.
let ejection: unknown = null;
for (let j = 0; j < 48 && !ejection; j++)
  for (const x of [3.35, 4.01, 4.57, 4.88]) {
    const ph = new ArenaPhysics(),
      clock = j * 0.13,
      r = entry(ph, x, 748.5, clock);
    let t = clock,
      hit: number | null = null,
      side = 0,
      shelf = 0,
      back = false,
      maxX = x;
    let resets = 0;
    for (let k = 0; k < 180 && -r.z < 784; k++) {
      t += dt;
      const goal = hit === null ? x : -r.z < 762 ? 6.9 : 4.81;
      const ev = ph.step(
        [r],
        [
          {
            moveX: clamp((goal - r.x) * 0.35 - r.vx * 0.043),
            moveZ: -1,
            jumpPressed: false,
            dashPressed: false,
            cameraYaw: 0,
          },
        ],
        t,
        dt,
        true,
      );
      if (ev.some((e) => e.machine === "B6_contrepoids") && hit === null)
        hit = n(t);
      resets += ev.filter((e) => e.kind === "RESPAWN").length;
      if (hit !== null) {
        maxX = Math.max(maxX, r.x);
        if (r.x > 5.45 && r.z >= -759.6 && r.z <= -749.1) side++;
        if (nearest(r) === "s6_recette") shelf++;
        if (shelf && nearest(r) === "s6_service_dock") back = true;
      }
    }
    if (hit !== null && side && shelf && back && resets === 0) {
      ejection = {
        clock: n(clock),
        startX: x,
        hit,
        outsideTicks: side,
        lowerSupportedTicks: shelf,
        maxX: n(maxX),
        backOnDock: true,
        resets,
      };
      break;
    }
  }
assert(
  ejection,
  "struck runner must actually be able to leave the upper line and rejoin",
);
console.log(
  JSON.stringify({ placed: true, trials, duels, presses, cross, ejection }),
);
