import { MOVING_PLATFORMS } from "../../src/config/courseData";
import {
  sampleDeckHeightAt,
  getMovingPlatformPose,
} from "../../src/physics/ArenaPhysics";
import type {
  RacerPhysicsState as Racer,
  PhysicsEvent,
} from "../../src/physics/ArenaPhysics";
const marks = [
  296, 325, 351, 382, 405, 430, 445, 471, 491, 515, 545, 579, 604, 639, 694,
  713, 768, 794, 845, 918, 1119, 1167, 1182, 1249, 1287, 1320, 1335,
];
const n = (x: number) => +x.toFixed(3);
export class FieldBook {
  impacts: any[] = [];
  tables: Record<string, Record<number, number>> = {};
  resets: any[] = [];
  passages: any[][] = [];
  jumps: any[] = [];
  launches: any[] = [];
  finishers: any[] = [];
  private last: any[] = [];
  private support: any[] = [];
  private open = new Map<number, any>();
  private speed: number[] = [];
  private finished = new Set<number>();
  sample(
    racers: Racer[],
    profiles: string[],
    t: number,
    events: PhysicsEvent[],
  ) {
    for (const e of events) {
      const r = racers[e.racerIndex];
      if (e.kind === "RESPAWN")
        this.resets.push({
          who: r.index,
          t: n(t),
          cp: r.checkpointIndex,
          last: this.last[r.index],
          lastGround: this.support[r.index],
          afterHit: this.open.get(r.index)?.id ?? null,
        });
      if (e.kind === "JUMP") this.jumps.push([r.index, n(t), n(e.z)]);
      if (e.kind === "BOOST_PAD" || e.kind === "DASH")
        this.launches.push([r.index, n(t), n(e.z), e.kind]);
      if (e.kind !== "OBSTACLE_HIT") continue;
      const prev = this.open.get(r.index);
      if (prev) {
        prev.end = "second impact";
        prev.seconds = n(t - prev.t);
      }
      const item = {
        who: r.index,
        id: e.machine ?? "non attribué (03)",
        t: n(t),
        x: n(e.x),
        y: n(e.y),
        z: n(e.z),
        entry: n(this.speed[r.index] ?? 0),
        rank: r.liveRank,
        minForward: n(-r.vz),
        lateral: 0,
        rise: 0,
        offDeck: false,
        end: "open",
        seconds: null,
        rankOut: null,
      };
      this.open.set(r.index, item);
      this.impacts.push(item);
    }
    for (const r of racers) {
      const i = r.index;
      this.last[i] = [n(r.x), n(r.y), n(r.z)];
      if (r.grounded) this.support[i] = this.last[i];
      if (r.grounded && r.z < -320 && r.z > -381)
        for (const mp of MOVING_PLATFORMS) {
          if (r.z > mp.zStart || r.z < mp.zEnd) continue;
          const q = getMovingPlatformPose(mp, t);
          if (
            Math.abs(r.y - q.y) < 0.08 &&
            Math.abs(r.x - q.x) < mp.width / 2
          ) {
            const table = (this.tables[mp.id] ??= {});
            table[i] = (table[i] ?? 0) + 1;
          }
        }
      this.speed[i] = -r.vz;
      const list = (this.passages[i] ??= []);
      if (list.length < marks.length && -r.z >= marks[list.length])
        list.push({
          m: marks[list.length],
          t: n(t),
          x: n(r.x),
          y: n(r.y),
          rank: r.liveRank,
          speed: n(-r.vz),
          ground: r.grounded,
        });
      if (r.finished && !this.finished.has(i)) {
        this.finished.add(i);
        this.finishers.push({
          who: i,
          driver: r.callsign,
          profile: profiles[i],
          player: r.isPlayer,
          rank: r.finalRank,
          time: n(r.finishTime),
          cp: r.checkpointIndex,
          sorts: [...r.usedPortals],
        });
      }
      const hit = this.open.get(i);
      if (!hit) continue;
      const floor = sampleDeckHeightAt(r.x, r.z, t, r.y + 0.42);
      hit.offDeck ||= !floor.found;
      hit.rise = Math.max(hit.rise, n(r.y - hit.y));
      hit.lateral = Math.max(hit.lateral, n(Math.abs(r.x - hit.x)));
      hit.minForward = Math.min(hit.minForward, n(-r.vz));
      const end =
        r.respawnInvulnTimer > 0
          ? "reset"
          : r.finished
            ? "finish"
            : r.grounded && r.hitStunTimer === 0 && -r.vz >= 10.08
              ? "racing"
              : null;
      if (end) {
        hit.end = end;
        hit.seconds = n(t - hit.t);
        hit.rankOut = r.liveRank;
        this.open.delete(i);
      }
    }
  }
}
