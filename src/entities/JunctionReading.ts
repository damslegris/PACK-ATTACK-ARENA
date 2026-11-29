import {
  DECK_SEGMENTS,
  SWEEPERS,
  deckCenterAt,
  type DeckSegment,
} from "../config/courseData";
import { courseStationScale } from "../config/courseSpace";
import { PHYSICS_CONFIG as rules } from "../config/physicsConfig";
import type { RacerPhysicsState } from "../physics/ArenaPhysics";

// A course note describes a connected line, never an assignment to a bot.
// Estimate seconds across the whole machine: a short beam alone cannot see
// the head drum from the receiving apron. Lateral approach, queue, driving
// style and missed-landing risk can make the wide main cheaper than the drive.
function line(ids: string[], jumps = 0, freeApproach = 0) {
  const decks = ids.map((id) => {
    const d = DECK_SEGMENTS.find((s) => s.id === id);
    if (!d) throw Error(id);
    return d;
  });
  let seconds = freeApproach / rules.runSpeed,
    exposure = 0;
  for (const [i, d] of decks.entries()) {
    const z = (d.zStart + d.zEnd) * 0.5,
      dz = d.zStart - d.zEnd;
    const metres = Math.hypot(
      dz * courseStationScale(deckCenterAt(d, z), z),
      (d.xEnd ?? d.xCenter) - d.xCenter,
      d.yEnd - d.yStart,
    );
    seconds +=
      metres /
      ((d.isDownhill ? rules.downhillTargetSpeed : rules.runSpeed) -
        (d.conveyorVelZ ?? 0));
    if (i)
      seconds += Math.max(0, decks[i - 1].zEnd - d.zStart) / rules.runSpeed;
    exposure += (metres / 100) * Math.max(0, 6 / d.width - 1);
  }
  return { mouth: decks[0], seconds, exposure, jumps };
}
const notes = [
  {
    approach: -652,
    split: -663,
    lines: [
      line(["s6_transfer_pit"], 0, 31),
      line([
        "s6_belt_pick",
        "s6_belt_divert",
        "s6_belt_nose",
        "s6_return_in",
        "s6_return_drum",
        "s6_return_out",
      ]),
    ],
  },
  {
    approach: -675,
    split: -694,
    lines: [
      line(["s6_transfer_pit"]),
      line(["s6_return_in", "s6_return_drum", "s6_return_out"]),
    ],
  },
  {
    approach: -840,
    split: -859,
    lines: [
      ...["left", "right"].map((s, i) =>
        line([`s7_terrace_wing_${i ? 1 : -1}`, `s7_stairs_${s}`]),
      ),
      line(["s7_crown_pickup", "s7_crown_lip", "s7_crown_catch"], 1),
    ],
  },
  {
    approach: -1097,
    split: -1118,
    lines: [
      line(["s8_runoff", "s8_dispatch_bridge", "s9_dispatch_out"]),
      line([
        "s8_mail_pickup",
        "s8_mail_in",
        "s8_mail_cross",
        "s9_mail_out",
        "s9_mail_release",
      ]),
    ],
  },
];
const clamp = (v: number, l: number, h: number) => Math.min(h, Math.max(l, v));
function gateX(x: number, d: DeckSegment) {
  const edge = Math.max(0, d.width * 0.5 - 1.0);
  return clamp(x, d.xCenter - edge, d.xCenter + edge);
}
export function readJunction(
  r: RacerPhysicsState,
  field: readonly RacerPhysicsState[],
  risk: number,
  bias: number,
  recovery: number,
) {
  const note = notes.find((n) => r.z <= n.approach && r.z >= n.split + 0.7);
  if (!note) return;
  let target = 0,
    best = Infinity;
  const ahead = r.z - note.split;
  for (const line of note.lines) {
    const d = line.mouth,
      x = gateX(r.x * 0.74 + bias * 0.26, d),
      dx = Math.abs(x - r.x);
    if (dx > ahead * 0.75 + 0.6) continue;
    let seconds =
      line.seconds +
      dx * (0.085 + 0.045 * (1 - risk)) +
      line.exposure * (1.25 - risk) +
      line.jumps * (0.1 + 2.05 * (1 - risk) ** 1.45 + 0.5 * recovery);
    // A queue-free lane can still have a rotor in its approach. Judge the
    // clearance of the entry chord: the quicker outside conveyor isn't free
    // if the driver has to cross the sweep to reach it.
    if (note.split === -859) {
      for (const rotor of SWEEPERS) {
        if (rotor.z >= r.z || rotor.z < note.split) continue;
        const u = (r.z - rotor.z) / ahead,
          passX = r.x + (x - r.x) * u;
        seconds +=
          Math.max(0, rotor.armRadius + 0.6 - Math.abs(passX - rotor.x)) *
          (0.56 - 0.28 * risk);
      }
    }
    for (const other of field) {
      const gap = r.z - other.z;
      if (
        other === r ||
        other.finished ||
        gap <= -0.4 ||
        gap > 13 ||
        Math.abs(r.y - other.y) > 2.7
      )
        continue;
      const lane = Math.abs(x - other.x - other.vx * 0.2);
      if (lane < 2) seconds += (2 - lane) * 0.25 * (1 - gap / 17);
    }
    if (seconds < best) {
      best = seconds;
      target = x;
    }
  }
  return Number.isFinite(best) ? { x: target, split: note.split } : undefined;
}
