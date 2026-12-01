// Optional observer for edition 05, not used by either controller. An actual
// first passage through a machine station, not a notional count of dodges.
import { WORKS, workPose, readBodies } from "../../src/config/shiftWorks";
import type {
  RacerPhysicsState as Racer,
  PhysicsEvent,
} from "../../src/physics/ArenaPhysics";
const cells = WORKS.filter(
    (w) => w.group || w.id === "D7_sertir" || w.id === "sertisseuse_04",
  ),
  n = (x: number) => +x.toFixed(3);
// Outer bounds of horizontal slices at running height over a cycle. A runner
// above/below the relevant deck is NOT a driver in this tool's stroke.
const sweeps = cells.map((m) => {
  let left = Infinity,
    right = -Infinity;
  for (let k = 0; k < 180; k++)
    readBodies(
      m,
      workPose(m, (k * m.period) / 180),
      m.y + 0.05,
      1.2,
      (x, _z, _b, _t, w) => {
        left = Math.min(left, x - w - 0.46);
        right = Math.max(right, x + w + 0.46);
      },
    );
  return [left, right];
});
export class Throats {
  rows: {
    who: number;
    id: string;
    group: string;
    kind: string;
    t: number;
    x: number;
    y: number;
    stroke: boolean;
    recentJump: boolean;
    air: boolean;
  }[] = [];
  private passed = new Set<number>();
  private previous: number[] = [];
  private hops: number[] = [];
  sample(rr: Racer[], t: number, events: PhysicsEvent[]) {
    for (const e of events) if (e.kind === "JUMP") this.hops[e.racerIndex] = t;
    for (const r of rr) {
      const prev = this.previous[r.index] ?? r.z;
      this.previous[r.index] = r.z;
      if (prev <= r.z || r.isPlayer) continue;
      for (let j = 0; j < cells.length; j++) {
        const m = cells[j],
          key = cells.length * r.index + j;
        if (prev < m.z || r.z > m.z || this.passed.has(key)) continue;
        this.passed.add(key);
        const [left, right] = sweeps[j];
        this.rows.push({
          who: r.index,
          id: m.id,
          group: m.group!,
          kind: m.kind,
          t: n(t),
          x: n(r.x),
          y: n(r.y),
          stroke:
            r.x >= left &&
            r.x <= right &&
            r.y >= m.y - 0.5 &&
            r.y <= m.y + 2.45,
          recentJump: t - (this.hops[r.index] ?? -5) < 0.78,
          air: !r.grounded,
        });
      }
    }
  }
}
