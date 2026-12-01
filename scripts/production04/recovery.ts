// Isolated strike & recovery drives, not photos and not free race statistics.
import assert from "node:assert/strict";
import {
  ArenaPhysics,
  sampleDeckHeightAt,
} from "../../src/physics/ArenaPhysics";
import { WORKS, workPose } from "../../src/config/shiftWorks";
import { CHECKPOINTS } from "../../src/config/courseData";
const cases = ["sertisseuse_04", "balancier_06", "courrier_09"];
const rows = [];
for (const id of cases) {
  const m = WORKS.find((w) => w.id === id)!,
    ph = new ArenaPhysics();
  const run = (ai: boolean) => {
    const at = (3 - m.phase + (m.kind === "press" ? 0.54 : 0)) * m.period,
      q = workPose(m, at);
    let t = at - 0.23;
    const r = ph.createRacerState(0, !ai, "ESSAI", 0, 0, 0, q.x, m.z + 3.1);
    r.y = sampleDeckHeightAt(r.x, r.z, t).y;
    r.vz = -12.6;
    r.checkpointIndex = CHECKPOINTS.filter((c) => r.z <= c.zTrigger).at(
      -1,
    )!.index;
    let hit: any,
      ground: number | undefined,
      shape: number | undefined,
      control: number | undefined,
      maxSide = 0,
      maxRise = 0;
    const trail: any[] = [];
    for (let i = 0; i < 200; i++) {
      t += 1 / 60;
      let steer = 0;
      if (hit && m.kind === "press")
        steer = r.x < m.x + m.w * 0.5 + 0.7 ? 0.91 : 0;
      const ev = ph.step(
        [r],
        [
          {
            moveX: steer,
            moveZ: -1,
            cameraYaw: 0,
            jumpPressed: false,
            dashPressed: false,
          },
        ],
        t,
        1 / 60,
        true,
      );
      assert(!ev.some((e) => e.kind === "RESPAWN"));
      if (!hit && ev.some((e) => e.machine === id))
        hit = {
          t,
          x: r.x,
          y: r.y,
          z: r.z,
          squash: r.squash,
          speed: [r.vx, r.vy, r.vz],
        };
      if (hit) {
        const elapsed = t - hit.t;
        maxSide = Math.max(maxSide, Math.abs(r.x - hit.x));
        maxRise = Math.max(maxRise, r.y - hit.y);
        if (r.hitStunTimer === 0) control ??= elapsed;
        if (r.grounded && -r.vz >= 10.08) ground ??= elapsed;
        if (ground !== undefined && r.squash === 0) shape ??= elapsed;
      }
      if (i % 3 === 0)
        trail.push([t, r.x, r.y, r.z, r.vz, r.squash, r.grounded]);
      if (shape !== undefined) break;
    }
    assert(hit && hit.squash > 0.2, id);
    assert(control !== undefined && control < 0.26, id + " input");
    assert(
      ground !== undefined && shape !== undefined && shape < 2.8,
      id + " shape",
    );
    return {
      id,
      hit,
      control,
      groundedAt80pc: ground,
      shapeNeutral: shape,
      maxSide,
      maxRise,
      trail,
    };
  };
  const human = run(false);
  assert.deepEqual(
    run(true),
    human,
    "physics must not know which driver generated this input",
  );
  rows.push(human);
}
console.log(JSON.stringify(rows));
