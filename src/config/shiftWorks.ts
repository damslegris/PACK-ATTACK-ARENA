import { FINAL_CELLS } from "./finalStations";
import { cell, SEQUENCE_CELLS } from "./sequenceBook";
import { courseFrame, courseStationScale } from "./courseSpace";
// Course-space drawings for the working line. The render rig, body solver and
// driver's look-ahead all read this clock; nothing runs on wall time or RNG.
export type Process = "ram" | "press" | "hammer" | "carrier" | "comb" | "feed";
export interface Work {
  id: string;
  kind: Process;
  x: number;
  y: number;
  z: number;
  side: -1 | 1;
  travel: number;
  period: number;
  phase: number;
  w: number;
  h: number;
  d: number;
  anchor: number;
  angle?: number;
  group?: string;
  bed?: string;
  plate?: number;
  gauge?: boolean; // Go/no-go head: two cheeks and an open calibrated throat.
}
// x is the parked shoe, press centre, journal centre or trolley mid-stroke.
const originals: Work[] = [
  {
    id: "aiguille_03",
    kind: "ram",
    x: 9.6,
    y: 4,
    z: -296,
    side: 1,
    travel: 5.3,
    period: 3.35,
    phase: 0.14,
    w: 1.15,
    h: 0.92,
    d: 2.6,
    anchor: 12,
  },
  {
    id: "indexeur_G4",
    kind: "ram",
    x: -8.65,
    y: 4.48,
    z: -329,
    side: -1,
    travel: 3.7,
    period: 2.8,
    phase: 0.44,
    w: 1.05,
    h: 0.69,
    d: 2.25,
    anchor: -11.2,
  },
  {
    id: "battant_D4",
    kind: "hammer",
    x: 6.7,
    y: 5.34,
    z: -354.4,
    side: 1,
    travel: 4.65,
    period: 3.7,
    phase: 0.07,
    w: 1.64,
    h: 1.64,
    d: 1.77,
    anchor: 10.2,
  },
  // Both Mac views (394 and 399 m) face this ONE tool, before the 417 m arch.
  cell(
    "sertisseuse_04",
    "",
    "press",
    "s4_factory_dock",
    411.4,
    -6.5,
    -1,
    4.65,
    3.65,
    0.18,
    [5.4, 1.18, 2.24],
    -17.4,
    3,
  ),
  {
    id: "transbordeur_05",
    kind: "carrier",
    x: 0,
    y: 8.04,
    z: -589.5,
    side: 1,
    travel: 9.35,
    period: 4.85,
    phase: 0.21,
    w: 2.15,
    h: 1.9,
    d: 1.64,
    anchor: 12.7,
  },
  {
    id: "emboutisseuse_06",
    kind: "press",
    x: 2.4,
    y: 9.31,
    z: -626,
    side: 1,
    travel: 4.88,
    period: 3.05,
    phase: 0.28,
    w: 5.0,
    h: 1.42,
    d: 2.5,
    anchor: 10.5,
  },
  {
    id: "balancier_06",
    kind: "hammer",
    x: 0.8,
    y: 11,
    z: -777,
    side: 1,
    travel: 6.1,
    period: 3.45,
    phase: 0.45,
    w: 2.18,
    h: 2.18,
    d: 2.15,
    anchor: 10.8,
  },
  {
    id: "taquet_Q9",
    kind: "ram",
    x: -8.8,
    y: 2,
    z: -1168.6,
    side: -1,
    travel: 5.55,
    period: 2.95,
    phase: 0.8,
    w: 1.34,
    h: 0.91,
    d: 2.3,
    anchor: -11.5,
  },
  {
    id: "peigne_X9",
    kind: "comb",
    x: 0.97,
    y: 2.55,
    z: -1230.4,
    side: 1,
    travel: 1.37,
    period: 2.55,
    phase: 0.32,
    w: 1.74,
    h: 1.38,
    d: 0.84,
    anchor: 10.9,
  },
  {
    id: "courrier_09",
    kind: "carrier",
    x: 0.35,
    y: 3.46,
    z: -1299.4,
    side: -1,
    travel: 9.75,
    period: 4.2,
    phase: 0.78,
    w: 3.18,
    h: 0.76,
    d: 1.42,
    anchor: 13.25,
  },
  ...SEQUENCE_CELLS,
  ...FINAL_CELLS,
];
// Identical right-hand tooling. Mirror the complete cantilever reach, stroke,
// badge and hanger geometry, not just the coloured contact head. No scaled assets.
function opposite(
  id: string,
  newID: string,
  phase: number,
  advance = 0,
  out = 0,
): Work {
  const m = originals.find((w) => w.id === id)!;
  // Use the receiving bed's elevation at the *new* station, not a copied y.
  return cell(
    newID,
    m.group!,
    m.kind,
    m.bed!,
    -m.z + advance,
    -m.x + out,
    1,
    m.travel,
    m.period,
    phase,
    [m.w, m.h, m.d],
    -m.anchor + out,
    m.plate!,
    m.angle === undefined ? undefined : -m.angle,
  );
}
export const WORKS: Work[] = [
  ...originals,
  opposite("V6_bielle", "D7_bielle", 0.95, 1.8, 0.15),
  opposite("sertisseuse_04", "D7_sertir", 0.7),
  opposite("F9_affranchir", "D7_affranchir", 0.73),
];
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => {
  const v = clamp(n);
  return v * v * (3 - 2 * v);
};
// Load, pre-stroke, fast working stroke, bottom dwell, slower return.
function cam(p: number) {
  return (
    0.075 * ease((p - 0.14) / 0.15) +
    0.925 * ease((p - 0.36) / 0.16) -
    ease((p - 0.62) / 0.3)
  );
}
export function workPose(m: Work, t: number) {
  const p = (((t / m.period + m.phase) % 1) + 1) % 1,
    angle = 2 * Math.PI * p,
    s = Math.sin(angle),
    r = cam(p);
  let x = m.x,
    bottom = m.y,
    roll = 0,
    vx = 0;
  if (m.kind === "press") bottom += 0.065 + (1 - r) * m.travel;
  if (m.kind === "comb") bottom -= m.travel * (1 - r);
  if (m.kind === "ram") {
    x -= m.side * r * m.travel;
    vx =
      (-m.side * m.travel * (cam((p + 0.001) % 1) - cam((p + 0.999) % 1))) /
      (0.002 * m.period);
  }
  if (m.kind === "hammer") {
    roll = (m.angle ?? 0.8) * s;
    x += m.travel * Math.sin(roll);
    bottom += 0.12 + m.travel * (1 - Math.cos(roll));
    vx =
      (m.travel *
        Math.cos(roll) *
        (m.angle ?? 0.8) *
        Math.cos(angle) *
        2 *
        Math.PI) /
      m.period;
  }
  if (m.kind === "carrier") {
    x += m.travel * s;
    vx = (m.travel * Math.cos(angle) * 2 * Math.PI) / m.period;
    // The finish trolley winds in as it crosses the raised centre launch;
    // its entire pallet clears the lip, not only its centre point.
    if (m.id === "courrier_09")
      bottom += 0.91 * ease((7.1 - Math.abs(x)) / 3.13);
    // Laden outward stroke skims its audience. Empty-looking return would be
    // misleading: the actual parcel is lifted completely above the running line.
    bottom +=
      0.11 +
      (m.id === "courrier_09" ? 3.85 : 3.45) *
        ease(0.5 - 0.78 * Math.cos(angle));
  }
  if (m.kind === "feed") {
    // Intermittent cross-chain: dwell in its cradle, travel, settle, return.
    // Both position and outgoing impulse use the same C1 continuous index.
    const u = clamp((p - 0.09) / 0.37),
      v = clamp((p - 0.56) / 0.37);
    x += m.side * m.travel * (1 - 2 * (ease(u) - ease(v)));
    vx =
      (-2 * m.side * m.travel * (6 * u * (1 - u) - 6 * v * (1 - v))) /
      (0.37 * m.period);
    bottom += 0.048;
  }
  const warn =
    m.kind === "ram" || m.kind === "press" || m.kind === "comb"
      ? p >= 0.14 &&
        (p < 0.52 || r > (m.kind === "press" ? 1 - 1.5 / m.travel : 0.06))
      : m.kind === "hammer"
        ? Math.abs(s) < 0.57
        : m.kind === "feed"
          ? Math.abs(vx) > 0.9
          : Math.cos(angle) > 0.35;
  return { x, bottom, roll, vx, p, warn };
}
const beds = new Map(WORKS.map((m) => [m, courseFrame(m.z)]));
// Broad-phase uses signed station. Narrow-phase uses the actual rigid frame
// of the tool so the outside of a curve does not acquire a longer jaw.
export function inWorkFrame(m: Work, x: number, z: number) {
  const f = beds.get(m)!,
    p = courseFrame(z),
    c = Math.cos(f.yaw),
    s = Math.sin(f.yaw),
    dx = p.x + Math.cos(p.yaw) * x - f.x,
    dz = p.z - Math.sin(p.yaw) * x - f.z;
  return {
    x: c * dx - s * dz,
    z: m.z + s * dx + c * dz,
    turn: p.yaw - f.yaw,
    scale: courseStationScale(x, z),
  };
}
export type WorkPose = ReturnType<typeof workPose>;
export type BodyReader = (
  x: number,
  z: number,
  bottom: number,
  top: number,
  halfWidth: number,
  halfDepth: number,
) => void;
// Actual occupied horizontal slices at the racer's height. For the hammer
// the drum has a circular (not box) profile and the two hangers follow its arc.
export function readBodies(
  m: Work,
  q: WorkPose,
  y: number,
  height: number,
  read: BodyReader,
) {
  const top = y + height,
    box = (
      x: number,
      z: number,
      b: number,
      t: number,
      w: number,
      d: number,
    ) => {
      if (y < t && top > b) read(x, z, b, t, w, d);
    };
  const b = q.bottom;
  if (m.kind === "hammer") {
    const r = m.h / 2,
      cy = b + r,
      dy = Math.max(0, cy - top, y - cy);
    if (dy < r) read(q.x, m.z, b, cy + r, Math.sqrt(r * r - dy * dy), m.d / 2);
    const pivot = m.y + 0.12 + r + m.travel,
      l = Math.cos(q.roll) * m.travel;
    if (y < pivot && top > cy) {
      const lo = clamp((pivot - top) / l),
        hi = clamp((pivot - y) / l),
        dx = q.x - m.x;
      for (const side of [-1, 1])
        read(
          m.x + (lo + hi) * 0.5 * dx,
          m.z + side * m.d * 0.4,
          cy,
          pivot,
          0.105 + Math.abs(((hi - lo) * dx) / 2),
          0.09,
        );
    }
    return;
  }
  if (m.kind === "comb" && b + m.h <= m.y + 0.08) return; // flush stainless lip, like the joints in the bed
  if (m.gauge) {
    for (const k of [-1, 1])
      box(q.x + k * m.w * 0.36, m.z, b, b + m.h, m.w * 0.14, m.d / 2);
    box(q.x, m.z, b + m.h - 0.28, b + m.h, m.w / 2, m.d / 2);
    return;
  }
  box(q.x, m.z, b, b + m.h, m.w / 2, m.d / 2);
  if (m.kind === "ram") {
    const end = q.x + (m.side * m.w) / 2;
    for (const k of [-0.27, 0.27])
      box(
        (end + m.anchor) / 2,
        m.z + k * m.d,
        m.y + m.h * 0.43 - 0.115,
        m.y + m.h * 0.43 + 0.115,
        Math.abs(m.anchor - end) / 2,
        0.115,
      );
  } else if (m.kind === "carrier") {
    for (const k of [-1, 1])
      box(q.x + k * m.w * 0.36, m.z, b + m.h, m.y + 7.35, 0.045, 0.055);
  }
}
// Reversible capstan: the transport is the derivative of this displacement.
// No UV reset or sudden direction flip at reversal. Positive = against travel.
export type DriveKey = "gallery" | "port" | "starboard";
export function drumDrive(k: DriveKey, t: number) {
  const gallery = k === "gallery",
    w = (2 * Math.PI) / (gallery ? 4.8 : 4.25),
    a = t * w + (k === "starboard" ? Math.PI : 0.38),
    v = gallery ? -1.15 : -3.55,
    amp = gallery ? 4.75 : 6.45;
  return {
    speed: v + amp * Math.cos(a),
    distance: v * t + (amp * Math.sin(a)) / w,
  };
}

// Lobe-driven transverse rollers. The pulse has zero acceleration at both
// ends; witness marks integrate exactly the same motion as grounded racers.
export function crossRoll(key: "index" | "weigh", t: number) {
  const p = key === "index" ? 3.25 : 3.86,
    v = key === "index" ? -3.12 : -3.68;
  const w = (2 * Math.PI) / p,
    a = t * w + (key === "index" ? 0.63 : 2.04);
  return { speed: v * (1 - Math.cos(a)), distance: v * (t - Math.sin(a) / w) };
}
// Only visit cells which can intersect the current broad-phase span. Used in
// the hot physics and camera loops; the test for the actual curved body stays.
const bins = new Map<number, Work[]>(),
  empty: Work[] = [];
for (const m of WORKS)
  for (
    let k = Math.floor((m.z - 18) / 12);
    k <= Math.floor((m.z + 18) / 12);
    k++
  ) {
    let list = bins.get(k);
    if (!list) bins.set(k, (list = []));
    list.push(m);
  }
export const nearbyWorks = (z: number) => bins.get(Math.floor(z / 12)) ?? empty;
