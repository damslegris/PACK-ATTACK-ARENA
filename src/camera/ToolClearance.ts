import type { Vector3 } from "three";
import { nearbyWorks, inWorkFrame, readBodies, workPose } from "../config/shiftWorks";
import {
  ROBOT_ARMS,
  SORTING_PORTALS,
  STATIC_BARRIERS,
} from "../config/courseData";
import { readTool, sorterPose } from "../config/sorterCycle";
import type { RacerPhysicsState } from "../physics/ArenaPhysics";
const partitions = STATIC_BARRIERS.filter((b) => b.style === "divider");
const arms = ROBOT_ARMS.filter((m) => m.cycle);
// A passed hammer can swing back BETWEEN lens and runner. Pull the boom in
// against the iron, not through it. A rounded allowance includes shake; the
// normal chase springs/racer/orbit are untouched outside that narrow window.
export function clearToolBoom(
  r: RacerPhysicsState,
  eye: Vector3,
  time: number,
) {
  const ax = r.x,
    ay = r.y + 0.82,
    az = r.z,
    dx = eye.x - ax,
    dy = eye.y - ay,
    dz = eye.z - az;
  let reach = 1;
  const len = Math.max(0.1, Math.hypot(dx, dy, dz));
  const trace = (occupied: (x: number, y: number, z: number) => boolean) => {
    const n = Math.ceil(len / 0.26);
    for (let i = 1; i <= n && i / n <= reach; i++) {
      const u = i / n;
      if (!occupied(ax + dx * u, ay + dy * u, az + dz * u)) continue;
      reach = Math.min(reach, Math.max(1.04 / len, u - 0.46 / len));
      break;
    }
  };
  // Right after a sorting gate the free camera can still be *inside* the
  // jamb. Include the width of the near plane, not just a centre ray.
  for (const g of SORTING_PORTALS) {
    if (Math.abs(az - g.z) > len + 2) continue;
    trace(
      (x, y, z) =>
        Math.abs(z - g.z + 0.5) < 1.47 &&
        y > g.yBase - 0.24 &&
        y < g.yBase + g.height + 2.6 &&
        (Math.abs(Math.abs(x - g.x) - g.width / 2) < 0.79 ||
          (Math.abs(x - g.x) < g.width / 2 && y > g.yBase + g.height - 0.46)),
    );
  }
  for (const b of partitions) {
    if (Math.abs(az - b.z) > b.depth / 2 + len) continue;
    trace(
      (x, y, z) =>
        Math.abs(z - b.z) < b.depth / 2 + 0.3 &&
        Math.abs(x - b.x) < b.width / 2 + 0.28 &&
        y < b.yBase + b.height + 0.26,
    );
  }
  for (const m of nearbyWorks(az)) {
    if (Math.abs(az - m.z) > len + 2.8) continue;
    const q = workPose(m, time);
    trace((x, y, z) => {
      if (Math.abs(z - m.z) > m.d + 1) return false;
      const v = inWorkFrame(m, x, z);
      let hit = false;
      readBodies(m, q, y - 0.24, 0.48, (cx, cz, _b, _t, w, d) => {
        if (Math.abs(v.x - cx) < w + 0.25 && Math.abs(v.z - cz) < d + 0.25)
          hit = true;
      });
      return hit;
    });
  }
  for (const a of arms) {
    if (Math.abs(az - a.zBase) > a.reachRadius + len + 2.4) continue;
    const q = sorterPose(a, time);
    trace((x, y, z) => {
      let hit =
        Math.hypot(x - a.xBase, z - a.zBase) < 1.27 && y < a.yBase + 5.6;
      readTool(a, q, x, y - 0.24, z, 0.48, (cx, cz, _b, _t, w, d) => {
        if (Math.abs(x - cx) < w + 0.25 && Math.abs(z - cz) < d + 0.25)
          hit = true;
      });
      return hit;
    });
  }
  return reach;
}
