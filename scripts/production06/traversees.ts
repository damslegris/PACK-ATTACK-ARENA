import assert from "node:assert/strict";
import {
  ArenaPhysics,
  sampleDeckHeightAt,
  getMovingPlatformPose,
} from "../../src/physics/ArenaPhysics";
import {
  CHECKPOINTS,
  DECK_SEGMENTS,
  deckCenterAt,
  MOVING_PLATFORMS,
} from "../../src/config/courseData";
import { WORKS, workPose, readBodies } from "../../src/config/shiftWorks";
const dt = 1 / 60,
  n = (v: number) => +v.toFixed(3),
  clamp = (v: number) => Math.max(-0.95, Math.min(0.95, v));
type Line = {
  id: string;
  from: number;
  to: number;
  start: number;
  aim: (s: number) => number;
  jump?: number[];
  lower?: boolean;
};
const bank = (s: number) =>
  deckCenterAt(
    DECK_SEGMENTS.find((b) => b.id === "s8_belt_aiguillage")!,
    -s - 2.5,
  );
const mail = (s: number) =>
  s < 1160
    ? deckCenterAt(
        DECK_SEGMENTS.find((b) => b.id === "s8_mail_cross")!,
        -s - 2.5,
      )
    : 5.43;
const lines: Line[] = [
  {
    id: "13 / poche droite",
    from: 78,
    to: 122,
    start: 4.86,
    aim: (s) => (s < 98 ? 4.73 : s < 109 ? 3.34 : 3.74),
    jump: [89.1, 115.2],
  },
  {
    id: "13 / intérieur gauche",
    from: 78,
    to: 122,
    start: -5.66,
    aim: (s) => (s < 98 ? -6.55 : -4.96),
    jump: [79.4, 91.6, 105.2],
  },
  {
    id: "14 / sortie aval",
    from: 125,
    to: 164,
    start: 0.23,
    aim: (s) => (s < 139 ? -0.95 : 2.95),
  },
  {
    id: "15 / prise bac jaune",
    from: 253,
    to: 290,
    start: -3.3,
    aim: (s) => (s < 265 ? -3 : -5.24),
    jump: [269.3],
  },
  {
    id: "15 / prise réemploi",
    from: 253,
    to: 290,
    start: 4.1,
    aim: (s) => (s < 266 ? 3.77 : 5.38),
    jump: [258.3],
  },
  {
    id: "16 / entre les touches",
    from: 298.7,
    to: 323,
    start: -4.94,
    aim: () => -4.94,
  },
  {
    id: "17 / rive gauche",
    from: 355,
    to: 378,
    start: -4.7,
    aim: (s) => (s < 373 ? -4.9 : -4.53),
    jump: [365.25],
  },
  {
    id: "17 / pad central",
    from: 355,
    to: 373.8,
    start: 0.06,
    aim: () => 0.06,
  },
  {
    id: "17 / verrou à droite",
    from: 355,
    to: 378,
    start: 4.05,
    aim: (s) => (s < 369 ? 3.48 : 4.18),
    jump: [363.2],
  },
  {
    id: "18 / tangente lancée",
    from: 926,
    to: 980,
    start: 1.36,
    aim: (s) => (s < 944 ? 1.4 : s < 953 ? 0.01 : -0.64),
  },
  {
    id: "19 / ruban haut",
    from: 1139.45,
    to: 1182,
    start: -0.27,
    aim: (s) => (s < 1160 ? bank(s) : -4.75),
  },
  {
    id: "19 / dépêche basse",
    from: 1139.45,
    to: 1182,
    start: -5.35,
    aim: mail,
    lower: true,
    jump: [1152.1],
  },
];
function enter(
  ph: ArenaPhysics,
  x: number,
  s: number,
  t: number,
  ceiling = Infinity,
) {
  const r = ph.createRacerState(0, true, "ATELIER", 0, 0, 0, x, -s),
    f = sampleDeckHeightAt(x, -s, t, ceiling);
  assert(f.found);
  r.y = f.y;
  r.vz = -12.6;
  r.checkpointIndex = CHECKPOINTS.filter((c) => c.zTrigger >= r.z).at(
    -1,
  )!.index;
  return r;
}
const report = [];
for (const L of lines)
  for (const clock of [0, 0.89, 1.82, 2.73, 3.46, 4.25]) {
    const ph = new ArenaPhysics(),
      r = enter(ph, L.start, L.from, clock, L.lower ? -0.5 : Infinity),
      ev = [];
    let t = clock,
      prev = L.from - 0.01,
      belt = 0,
      low = 0,
      max = 0;
    for (let i = 0; -r.z < L.to && i < 720; i++) {
      const s = -r.z;
      t += dt;
      const events = ph.step(
        [r],
        [
          {
            moveX: clamp((L.aim(s) - r.x) * 0.58 - r.vx * 0.064),
            moveZ: -1,
            jumpPressed: !!L.jump?.some((j) => prev < j && s >= j),
            dashPressed: false,
            cameraYaw: 0,
          },
        ],
        t,
        dt,
        true,
      );
      prev = s;
      ev.push(
        ...events.map((e) => ({
          k: e.kind,
          m: e.machine,
          s: n(-e.z),
          t: n(t - clock),
        })),
      );
      const f = sampleDeckHeightAt(r.x, r.z, t, r.y + 0.1);
      if (r.grounded && s >= 1142.2 && s < 1159.2 && f.convVz === -4.35) belt++;
      if (r.grounded && s > 1142 && s < 1159 && r.y < 0) low++;
      max = Math.max(max, -r.vz);
    }
    assert(
      -r.z >= L.to && !ev.some((e) => e.k === "RESPAWN"),
      `${L.id} / ${clock} at ${-r.z}`,
    );
    if (L.id.startsWith("16")) assert(!ev.some((e) => e.m === "V6_calibre"));
    if (L.id === "17 / pad central")
      assert(
        ev.some((e) => e.k === "BOOST_PAD") &&
          !ev.some((e) => e.k === "OBSTACLE_HIT"),
      );
    if (L.id.startsWith("18"))
      assert(ev.some((e) => e.k === "BOOST_PAD") && max >= 23);
    if (L.id.includes("ruban haut")) assert(belt >= 6);
    if (L.lower) assert(low >= 6);
    if (L.id.startsWith("15"))
      assert(
        ev.some(
          (e) =>
            e.k === (L.id.includes("jaune") ? "OPTIMAL_SORT" : "WRONG_SORT"),
        ),
      );
    report.push({
      line: L.id,
      clock,
      seconds: n(t - clock),
      belt,
      low,
      max: n(max),
      ev,
    });
  }
// Inspecting the physical switch at a standstill: still solid where pictured,
// zero conveyor/vertical carriage drift. In RUN the very same surfaces transport.
const idle = {
  moveX: 0,
  moveZ: 0,
  jumpPressed: false,
  dashPressed: true,
  cameraYaw: 0,
};
const freeze = [];
for (const [id, x, z, clock] of [
  ["bande", -5.55, -181, 1],
  ["table X", 0, -330, 2.15],
  ["table Y", 0, -345, 1.94],
] as const) {
  for (const stopped of [true, false]) {
    const ph = new ArenaPhysics(),
      mp = MOVING_PLATFORMS.find((p) => p.zStart >= z && p.zEnd <= z),
      px = mp ? getMovingPlatformPose(mp, clock).x : x,
      r = enter(ph, px, -z, clock);
    r.vz = 0;
    const a = [r.x, r.y, r.z];
    let hits = 0;
    for (let i = 1; i <= 28; i++)
      hits += ph
        .stepInspection(r, idle, clock + (stopped ? 0 : i * dt), dt, stopped)
        .filter((e) => e.kind === "DASH").length;
    const b = [r.x, r.y, r.z],
      delta = Math.hypot(...b.map((v, i) => v - a[i]));
    assert.equal(hits, 0);
    assert(
      stopped ? delta < 0.001 : delta > 0.015,
      id + "/" + stopped + ": " + delta,
    );
    freeze.push({ id, stopped, delta: n(delta) });
  }
}
const g = WORKS.find((m) => m.gauge)!;
let tight = 0;
for (let k = 0; k < 240; k++) {
  const q = workPose(g, (k * g.period) / 240);
  let centre = false,
    shoe = false;
  readBodies(g, q, g.y, 1.2, (x, _z, _b, _t, w) => {
    if (Math.abs(g.x - x) < w + 0.46) centre = true;
    if (Math.abs(g.x + g.w * 0.36 - x) < w + 0.46) shoe = true;
  });
  assert(!centre);
  if (shoe) tight++;
}
assert(tight > 18);
const ph = new ArenaPhysics(),
  fall = enter(ph, 0, 438, 1);
fall.y = -18;
const reset = ph
  .stepInspection(fall, idle, 1, dt, true)
  .some((e) => e.kind === "RESPAWN");
assert(reset && fall.checkpointIndex === 3 && Math.abs(fall.z + 420) < 1);
console.log(
  JSON.stringify({
    method:
      "Placed approaches at running speed, six independent clocks, no intermediate relocation, throttle held. Not free-grid traffic.",
    report,
    freeze,
    gauge: { occupiedSamples: tight, phases: 240 },
    inspectionFall: { reset, cp: fall.checkpointIndex, z: fall.z },
  }),
);
