// One independent observer per race. Counts occupied deck + level, not a
// planner request. Require an observed entrance AND a supported common exit.
import type {
  RacerPhysicsState as Racer,
  PhysicsEvent,
} from "../../src/physics/ArenaPhysics";
import { courseStationScale } from "../../src/config/courseSpace";
import { deckCenterAt, DECK_SEGMENTS } from "../../src/config/courseData";
const specs = [
  {
    name: "compacteur",
    entry: 689,
    exit: 712,
    gates: [{ z: 702, lanes: ["s6_return_drum", "s6_transfer_pit"] }],
  },
  {
    name: "palonnier",
    entry: 855,
    exit: 917,
    gates: [
      { z: 883, lanes: ["s7_crown_lip", "s7_stairs_left", "s7_stairs_right"] },
      {
        z: 904,
        lanes: ["s7_crown_catch", "s7_stairs_left", "s7_stairs_right"],
      },
    ],
  },
  {
    name: "ciseaux",
    entry: 1115,
    exit: 1183,
    gates: [
      { z: 1131, lanes: ["s8_mail_in", "s8_runoff"] },
      { z: 1149.5, lanes: ["s8_mail_cross", "s8_dispatch_bridge"] },
      { z: 1171, lanes: ["s9_mail_out", "s9_dispatch_out"] },
    ],
  },
];
const decks = new Map(DECK_SEGMENTS.map((d) => [d.id, d]));
export class Traffic {
  rows: any[] = [];
  overlaps: { slots: number[]; time: number; poses: number[][] }[] = [];
  private pairs = new Set<string>();
  private runs = new Map<
    string,
    {
      enter: number;
      distance: number;
      exitTime?: number;
      exitDistance?: number;
      last: number[];
      bands: Set<string>[];
      jump: boolean;
      land: boolean;
      fromRank: number;
    }
  >();
  sample(
    racers: Racer[],
    profiles: string[],
    t: number,
    events: PhysicsEvent[],
  ) {
    for (const a of racers) {
      if (a.isPlayer || !a.grounded || a.z > -1140 || a.z < -1159 || a.y > 0)
        continue;
      for (const b of racers) {
        if (
          b.isPlayer ||
          !b.grounded ||
          Math.abs(a.z - b.z) > 3 ||
          Math.abs(a.x - b.x) > 2.1 ||
          b.y - a.y < 5.5
        )
          continue;
        const key = a.index + ":" + b.index;
        if (this.pairs.has(key)) continue;
        this.pairs.add(key);
        this.overlaps.push({
          slots: [a.index, b.index],
          time: +t.toFixed(3),
          poses: [a, b].map((v) => [v.x, v.y, v.z].map((x) => +x.toFixed(2))),
        });
      }
    }
    for (const s of specs)
      for (const r of racers) {
        if (r.isPlayer) continue;
        const id = s.name + ":" + r.index,
          z = -r.z;
        if (
          events.some((e) => e.racerIndex === r.index && e.kind === "RESPAWN")
        )
          this.runs.delete(id);
        if (z < s.entry - 0.8 || z > s.exit + 34) continue;
        if (z < s.entry + 0.15 && !this.runs.has(id))
          this.runs.set(id, {
            enter: t,
            distance: 0,
            last: [r.x, r.y, r.z],
            bands: s.gates.map(() => new Set()),
            jump: false,
            land: false,
            fromRank: r.liveRank,
          });
        const run = this.runs.get(id);
        if (!run) continue;
        run.distance += Math.hypot(
          r.x - run.last[0],
          r.y - run.last[1],
          (r.z - run.last[2]) *
            courseStationScale(
              (r.x + run.last[0]) / 2,
              (r.z + run.last[2]) / 2,
            ),
        );
        run.last = [r.x, r.y, r.z];
        if (s.name === "palonnier" && z > 882 && z < 905)
          for (const e of events) {
            if (e.racerIndex !== r.index) continue;
            if (e.kind === "JUMP") run.jump = true;
            if (e.kind === "LAND") run.land = true;
          }
        if (z >= s.exit && run.exitTime === undefined) {
          run.exitTime = t;
          run.exitDistance = run.distance;
        }
        if (!r.grounded) continue;
        s.gates.forEach((g, k) => {
          if (Math.abs(z - g.z) > 1.9) return;
          for (const id of g.lanes) {
            const d = decks.get(id)!;
            if (r.z > d.zStart || r.z < d.zEnd) continue;
            const y =
              d.yStart +
              ((d.yEnd - d.yStart) * (d.zStart - r.z)) / (d.zStart - d.zEnd);
            if (
              Math.abs(r.x - deckCenterAt(d, r.z)) <= d.width / 2 + 0.15 &&
              Math.abs(r.y - y) < 0.16
            )
              run.bands[k].add(id);
          }
        });
        if (z >= s.exit) {
          this.rows.push({
            site: s.name,
            slot: r.index,
            profile: profiles[r.index],
            gates: run.bands.map((b) => [...b]),
            jump: run.jump,
            land: run.land,
            seconds: +(run.exitTime! - run.enter).toFixed(3),
            metres: +run.exitDistance!.toFixed(2),
            supportedExitZ: +r.z.toFixed(2),
            entryRank: run.fromRank,
            exitRank: r.liveRank,
          });
          this.runs.delete(id);
        }
      }
  }
}
