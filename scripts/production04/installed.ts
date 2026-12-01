// Browser-only instruments. Compare the installed rigid bodies (not a second model)
// and measure sightlines in a real race, including unposed competitors in the field.
import { Vector3, Raycaster } from "three";
import { coursePoint } from "../../src/config/courseSpace";
import { WORKS, workPose } from "../../src/config/shiftWorks";
import { getRobotArmClawWorld } from "../../src/physics/ArenaPhysics";
export function inspect(m: any, e: any) {
  const w = m.world,
    v = new Vector3(),
    p = new Vector3(),
    a = new Vector3(),
    b = new Vector3();
  const align = [];
  for (const rig of w.works.rigs) {
    const s = WORKS.find((o) => o.id === rig.id)!;
    let worst = 0;
    for (let k = 0; k < 120; k++) {
      const t = (s.period * k) / 120;
      rig.pose(t);
      rig.root.updateWorldMatrix(true, true);
      const q = workPose(s, t);
      if (s.kind === "hammer") {
        rig.head.localToWorld(p.set(0, -s.travel, 0));
        coursePoint(v, q.x, q.bottom + s.h / 2, s.z);
      } else {
        rig.head.localToWorld(p.set(0, 0, 0));
        coursePoint(v, q.x, q.bottom + (s.kind === "ram" ? 0.01 : 0), s.z);
      }
      worst = Math.max(worst, p.distanceTo(v));
    }
    align.push({ id: s.id, samples: 120, maxM: worst });
  }
  for (const rig of w.animatedRobots) {
    let worst = 0;
    for (let k = 0; k < 120; k++) {
      const t = k / (120 * rig.spec.freq);
      rig.pose(t);
      rig.arm.updateWorldMatrix(true, true);
      const q = getRobotArmClawWorld(rig.spec, t);
      coursePoint(v, q.clawX, q.clawY, q.clawZ);
      rig.wrist.localToWorld(p.set(0, -1, 0));
      worst = Math.max(worst, p.distanceTo(v));
    }
    align.push({ id: rig.spec.id, samples: 120, maxM: worst });
  }
  const draw = e.render,
    ray = new Raycaster(),
    blocked: any[] = [],
    events: any[] = [],
    original = m.physics.step.bind(m.physics),
    groups = [
      ...w.works.rigs.map((r: any) => [r.z, r.root]),
      ...w.animatedRobots.map((r: any) => [r.spec.zBase, r.arm]),
    ];
  let samples = 0;
  m.startRace(2026);
  m.autoPilotPlayer = true;
  m.physics.step = (...args: any[]) => {
    const ev = original(...args);
    for (const h of ev)
      if (h.kind === "OBSTACLE_HIT")
        events.push({
          ...h,
          t: m.raceTime,
          driver: m.racers[h.racerIndex].callsign,
        });
    return ev;
  };
  try {
    e.render = () => {};
    for (let k = 0; k < 14000 && m.phase !== "RESULTS"; k++) {
      m.updateFrame(1 / 60);
      if (k % 3 || m.phase !== "RACING") continue;
      samples++;
      const r = m.getPlayerState();
      coursePoint(a, r.x, r.y + 0.82, r.z);
      b.copy(e.camera.position).sub(a);
      ray.near = 0.045;
      ray.far = b.length() - 0.025;
      ray.set(a, b.normalize());
      for (const [z, root] of groups) {
        if (Math.abs(r.z - z) > 15) continue;
        root.updateWorldMatrix(true, true);
        const hit = ray.intersectObject(root, true)[0];
        if (hit)
          blocked.push({
            z: r.z,
            t: m.raceTime,
            part: hit.object.name,
            group: root.name,
            distance: hit.distance,
            stun: r.hitStunTimer,
          });
      }
    }
  } finally {
    e.render = draw;
    m.physics.step = original;
  }
  return {
    build: (window as any).__PACK_ATTACK__.build,
    align,
    samples,
    phase: m.phase,
    events,
    blocked,
  };
}
export const shots = [
  // id, station, race time, eye x y relative-z, focus x y relative-z
  ["aiguille", -296, 2.02, 2, 7.6, 6.9, 9.1, 4.8, 0],
  ["poussoir", -329, 3.27, -3, 7.1, 4.8, -8.64, 5.29, 0],
  ["battant", -354.4, 7.36, -1, 8.1, 8.8, 6.93, 8.04, 0],
  ["sertisseuse", -414, 6.56, 6, 11.5, 10.1, -5.4, 10.58, 0],
  ["peigne-rotatif", -454, 6.35, 1.9, 10.2, 8.0, -5.0, 9.47, 0],
  ["pince", -482, 4.33, -2, 11.2, 8.54, 5.2, 10.29, 0],
  ["palan", -589.5, 9.32, -4, 11.3, 12.5, 1.0, 11.9, 0],
  ["matrice", -626, 7.01, -5.4, 14.15, 11.2, 5.25, 12.82, 0],
  ["balancier", -777, 5.62, -6.6, 14.75, 10.4, 3.82, 13.9, 0],
  ["plenum", -854, 0, -5.93, 21, 5.14, -13, 20.23, 0],
  ["taquet", -1168.6, 2.33, -1.85, 5.1, 7.36, -6.7, 3.04, 0],
  ["vanne", -1230.4, 3.16, -2.04, 4.5, 3.85, 1.07, 3.13, 0],
  ["courrier", -1299.4, 1.22, -4.4, 6.12, 10.5, 1.1, 6.68, 0],
  ["tiroir", -377, 1.33, 1.69, 7.66, -3.85, 0, 5.78, 0],
] as const;
export function photo(m: any, e: any, index: number) {
  const [id, z, t, x, y, d, tx, ty, td] = shots[index];
  coursePoint(e.camera.position, x, y, z + d);
  e.camera.lookAt(coursePoint(new Vector3(), tx, ty, z + td));
  e.camera.fov = 54;
  e.camera.updateProjectionMatrix();
  e.updateSunTarget(tx, ty, z);
  e.setDepthOfField("race", 0, 0);
  m.world.update(t, 0, e.camera.position, new Set(), z);
  e.render();
  return {
    id,
    z,
    t,
    eye: e.camera.position.toArray(),
    calls: e.renderer.info.render.calls,
  };
}
