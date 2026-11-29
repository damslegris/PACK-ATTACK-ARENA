// Isolated approach, not a complete grid: give the NORMAL driver a place on
// the centre feed. Never assign a target, jump, route or a platform pose.
import assert from "node:assert/strict";
import { BotBrain } from "../../src/entities/BotAI";
import {
  ArenaPhysics,
  sampleDeckHeightAt,
  getMovingPlatformPose,
} from "../../src/physics/ArenaPhysics";
import { MOVING_PLATFORMS } from "../../src/config/courseData";
const dt = 1 / 60,
  rows = [];
for (const profile of [
  "CAUTIOUS",
  "BALANCED",
  "AGGRESSIVE",
  "RISK_TAKER",
  "INCONSISTENT",
] as const) {
  for (const clock of [0, 0.85, 1.95, 2.82])
    for (const x of [-0.45, 0.45]) {
      const ph = new ArenaPhysics(),
        r = ph.createRacerState(0, false, profile, 2, 0, 0, x, -318),
        brain = new BotBrain(0, profile, 2293 + rows.length);
      r.checkpointIndex = 2;
      r.y = sampleDeckHeightAt(x, r.z, clock).y;
      r.vz = -12.6;
      let t = clock,
        reset = 0;
      const tables: Record<string, number> = {},
        jumps: number[] = [];
      for (let k = 0; k < 1800 && r.z > -407; k++) {
        t += dt;
        const inputs = brain.computeInput(r, [r], t, dt, ph),
          events = ph.step([r], [inputs], t, dt, true);
        reset += events.filter((e) => e.kind === "RESPAWN").length;
        for (const e of events)
          if (e.kind === "JUMP") jumps.push(+e.z.toFixed(2));
        for (const m of MOVING_PLATFORMS) {
          if (!r.grounded || r.z > m.zStart || r.z < m.zEnd) continue;
          const p = getMovingPlatformPose(m, t);
          if (Math.abs(p.y - r.y) < 0.08 && Math.abs(p.x - r.x) < m.width * 0.5)
            tables[m.id] = (tables[m.id] ?? 0) + 1;
        }
      }
      assert(r.z <= -407, "no supported return");
      rows.push({
        profile,
        clock,
        x,
        end: r.z,
        seconds: +(t - clock).toFixed(3),
        cp: r.checkpointIndex,
        reset,
        tables,
        jumps,
      });
    }
}
for (const m of MOVING_PLATFORMS)
  assert(
    rows.some((r) => !r.reset && (r.tables[m.id] ?? 0) >= 6),
    "need actual AI traversal of " + m.id,
  );
console.log(
  JSON.stringify({
    method:
      "40 independent normal BotBrains entering the centre feed at 318 m. Ticks on table require grounded height and width; no line assignments, no boost/steer injected after start.",
    rows,
  }),
);
