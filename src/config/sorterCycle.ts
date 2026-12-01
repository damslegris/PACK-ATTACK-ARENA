import type { RobotArmObstacleSpec as Arm } from "./courseData";
import type { BodyReader } from "./shiftWorks";
/** The head of the squeegee is carried by a slender attachment at the heel.
 * Jump the orange toe, not the vertical spindle. The gripper picks low on
 * the delivery half and clears a standing package on its return. */
export function sorterPose(a: Arm, t: number) {
  const u = 2 * Math.PI * t * a.freq + a.phase,
    s = Math.sin(u),
    c = Math.cos(u),
    lift = a.cycle === "lift";
  const yaw = a.facingYaw + a.sweepAmpYaw * s,
    reach = a.reachRadius * (0.9 + 0.1 * c),
    dx = Math.sin(yaw),
    dz = Math.cos(yaw);
  const dip = lift
    ? 0.5 + (0.5 * Math.tanh(2.25 * c)) / Math.tanh(2.25)
    : 0.5 + 0.5 * c;
  const clawX = a.xBase + dx * reach,
    clawZ = a.zBase + dz * reach,
    clawY = a.yBase + (lift ? 0.8 + 2.64 * (1 - dip) : 0.47 + 0.12 * (1 - dip));
  // Centre bearing of a horizontal two-link SCARA. Factor widths in world
  // later: the elbow and the tool are both actual points on the curved course.
  const l = a.reachRadius * 0.55,
    sag = Math.sqrt(Math.max(0, l * l - reach * reach * 0.25)),
    hand = a.xBase < 0 ? -1 : 1;
  return {
    yaw,
    dip,
    clawX,
    clawY,
    clawZ,
    dirX: dx,
    dirZ: dz,
    elbowX: (a.xBase + clawX) * 0.5 + dz * sag * hand,
    elbowZ: (a.zBase + clawZ) * 0.5 - dx * sag * hand,
    vx:
      2 *
      Math.PI *
      a.freq *
      (dz * a.sweepAmpYaw * c * reach - dx * 0.1 * a.reachRadius * s),
    vz:
      2 *
      Math.PI *
      a.freq *
      (-dx * a.sweepAmpYaw * c * reach - dz * 0.1 * a.reachRadius * s),
  };
}
export type SortPose = ReturnType<typeof sorterPose>;
export function readTool(
  a: Arm,
  q: SortPose,
  x: number,
  y: number,
  z: number,
  h: number,
  read: BodyReader,
) {
  const { clawX: cx, clawY: cy, clawZ: cz } = q;
  if (a.cycle === "lift") {
    if (y < cy + 0.68 && y + h > cy - 0.62)
      read(cx, cz, cy - 0.62, cy + 0.68, 0.87, 0.78);
  } else if (y < cy + 0.27 && y + h > cy - 0.26) {
    const reach = Math.max(
      -0.24,
      Math.min(1.93, (x - cx) * q.dirX + (z - cz) * q.dirZ),
    );
    read(
      cx + q.dirX * reach,
      cz + q.dirZ * reach,
      cy - 0.26,
      cy + 0.27,
      0.26,
      0.26,
    );
  }
  if (y < a.yBase + 5.72 && y + h > cy + 0.1)
    read(cx, cz, cy + 0.1, a.yBase + 5.72, 0.18, 0.18);
}
