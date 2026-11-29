// Independent, read-only race observer. Nothing goes back into the solver.
import type {
  RacerPhysicsState as Racer,
  PhysicsEvent,
} from "../../src/physics/ArenaPhysics";
import {
  DECK_SEGMENTS,
  deckCenterAt,
  type DeckSegment,
} from "../../src/config/courseData";
const bands = [
  162, 174, 194, 214, 242, 268, 305, 335, 366, 394, 551, 567, 575, 583, 594,
  607, 623, 643, 669, 750, 771, 789, 1105, 1133, 1167, 1199, 1220, 1240, 1265,
  1287, 1314, 1326, 1335,
];
const n = (x: number) => +x.toFixed(3);
type Reset = {
  who: number;
  cp: number;
  t: number;
  lostZ: number;
  readyS: number | null;
  regainS: number | null;
};
const routeDecks = DECK_SEGMENTS.filter((d) =>
  /^(s3_recette|s5_(table_|recuperation|rouleau_recue|alimenteur|degroupage|retour_pesee|aval_pesee)|s6_recette|s9_(belt_(pointe|reception|photo_)|sous_ligne|nez_recue))/.test(
    d.id,
  ),
);
function onBed(r: Racer, d: DeckSegment) {
  return (
    r.grounded &&
    r.z <= d.zStart &&
    r.z >= d.zEnd &&
    Math.abs(r.x - deckCenterAt(d, r.z)) <= d.width * 0.5 &&
    Math.abs(
      r.y -
        d.yStart -
        ((d.yEnd - d.yStart) * (d.zStart - r.z)) / (d.zStart - d.zEnd),
    ) < 0.09
  );
}
export class RaceWatch {
  passes: { at: number; t: number; by: number; past: number; dy: number }[] =
    [];
  bands: {
    m: number;
    t: number;
    x: number;
    y: number;
    v: number;
    rank: number;
    bed: string[];
  }[][] = [];
  checkpoints: number[][] = [];
  resets: Reset[] = [];
  supports: Record<string, Record<number, number>> = {};
  private lastGround: number[] = [];
  private returning = new Map<number, Reset>();
  private order = new Int8Array(144);
  sample(rr: Racer[], t: number, ev: PhysicsEvent[]) {
    for (const e of ev) {
      const r = rr[e.racerIndex];
      if (e.kind === "CHECKPOINT")
        (this.checkpoints[r.index] ??= []).push(r.checkpointIndex);
      if (e.kind === "RESPAWN") {
        const reset = {
          who: r.index,
          t: n(t),
          cp: r.checkpointIndex,
          lostZ: n(this.lastGround[r.index] ?? e.z),
          readyS: null,
          regainS: null,
        };
        this.resets.push(reset);
        this.returning.set(r.index, reset);
      }
    }
    for (const r of rr) {
      if (r.grounded) {
        this.lastGround[r.index] = r.z;
        for (const d of routeDecks)
          if (onBed(r, d)) {
            const a = (this.supports[d.id] ??= {});
            a[r.index] = (a[r.index] ?? 0) + 1;
          }
      }
      const reset = this.returning.get(r.index);
      if (reset) {
        if (
          reset.readyS === null &&
          r.grounded &&
          r.hitStunTimer === 0 &&
          -r.vz >= 10.08
        )
          reset.readyS = n(t - reset.t);
        if (r.z <= reset.lostZ) {
          reset.regainS = n(t - reset.t);
          this.returning.delete(r.index);
        }
      }
      const row = (this.bands[r.index] ??= []);
      if (row.length < bands.length && -r.z >= bands[row.length]) {
        const bed = DECK_SEGMENTS.filter((d) => onBed(r, d)).map((d) => d.id);
        row.push({
          m: bands[row.length],
          t: n(t),
          x: n(r.x),
          y: n(r.y),
          v: n(-r.vz),
          rank: r.liveRank,
          bed,
        });
      }
    }
    for (let i = 0; i < rr.length; i++)
      for (let j = i + 1; j < rr.length; j++) {
        const a = rr[i],
          b = rr[j],
          key = i * 12 + j;
        if (
          a.finished ||
          b.finished ||
          a.z > -24 ||
          b.z > -24 ||
          a.respawnInvulnTimer > 0 ||
          b.respawnInvulnTimer > 0 ||
          ev.some(
            (e) =>
              e.kind === "RESPAWN" &&
              (e.racerIndex === i || e.racerIndex === j),
          )
        ) {
          this.order[key] = 0;
          continue;
        }
        const dx = b.z - a.z;
        if (Math.abs(dx) < 0.8) continue;
        const now = Math.sign(dx),
          old = this.order[key];
        if (old && old !== now)
          this.passes.push({
            at: n(-(a.z + b.z) / 2),
            t: n(t),
            by: now > 0 ? i : j,
            past: now > 0 ? j : i,
            dy: n(Math.abs(a.y - b.y)),
          });
        this.order[key] = now;
      }
  }
}
