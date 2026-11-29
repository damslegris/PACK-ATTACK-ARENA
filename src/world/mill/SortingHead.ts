import * as T from "three";
import type { RobotArmObstacleSpec } from "../../config/courseData";
import { sorterPose } from "../../config/sorterCycle";
import { courseFrame } from "../../config/courseSpace";
import { C, Jig, part } from "./Fabrication";
import type { Stockroom } from "./Stock";
const linen = C.cream,
  blue = 0x386c7c,
  iron = 0x293e3d;
/** Four-axis planar sorter. The cast spar has two working ribs and an open
 * lightening window. Links are drawn BETWEEN three course-space bearings;
 * there is no stretch of nested elbows, clipped IK target or separate clip. */
export function sortingHead(
  library: T.Object3D,
  spec: RobotArmObstacleSpec,
  stock: Stockroom,
  finish: T.Material,
  print: T.Material,
) {
  const arm = new T.Group();
  arm.name = "Manipulateur " + spec.id;
  arm.position.set(spec.xBase, spec.yBase, spec.zBase);
  const rake = spec.cycle === "rake",
    palette = rake ? 0xefab36 : blue,
    base = new Jig(),
    plates = new Jig(),
    jaw = new Jig(),
    mast = new Jig(),
    seal = new Jig();
  arm.add(part(library, "Base_TR"));
  base.lathe(
    0,
    0,
    0,
    [
      [1.01, 0.73],
      [1.07, 1.04],
      [0.74, 1.15],
      [0.71, 1.81],
      [0.59, 2.24],
      [0.58, 4.64],
      [0.81, 4.77],
      [0.85, 5.18],
      [0.73, 5.32],
    ],
    rake ? C.jade : blue,
    32,
  );
  for (const y of [1.08, 1.72, 4.68, 5.18])
    base.lathe(
      0,
      y,
      0,
      [
        [0.56, 0],
        [0.77, 0.07],
        [0.77, 0.16],
        [0.58, 0.21],
      ],
      C.zinc,
      24,
      1,
    );
  base.box(0, 3.03, 0.6, 0.97, 1.25, 0.21, iron);
  plates.front(0, 3.08, 0.716, 0.94, 0.41, rake ? 10 : 11);
  base.hose(
    [
      [-0.48, 1.32, 0],
      [-0.89, 2.26, 0],
      [-0.68, 4.48, -0.18],
      [-0.45, 4.87, -0.2],
    ],
    0.09,
    iron,
  );
  arm.add(
    base.finish(finish, "Fût et sellette"),
    plates.finish(print, "Frappe atelier"),
  );
  const joint = (r: number) => {
    const j = new Jig();
    j.lathe(
      0,
      0,
      0,
      [
        [r * 0.8, -0.41],
        [r, -0.34],
        [r, 0.12],
        [r * 0.9, 0.22],
        [r * 0.57, 0.23],
        [r * 0.57, 0.35],
      ],
      palette,
      24,
    );
    for (let k = 0; k < 8; k++) {
      let a = (k * Math.PI) / 4;
      j.rod(
        [r * 0.73 * Math.cos(a), 0.214, r * 0.73 * Math.sin(a)],
        [r * 0.73 * Math.cos(a), 0.275, r * 0.73 * Math.sin(a)],
        0.062,
        C.zinc,
        0.062,
        6,
        1,
      );
    }
    return j.finish(finish, "Couronne boulonnée");
  };
  const spar = (width: number) => {
    const j = new Jig();
    for (const k of [-1, 1]) {
      const x = k * width;
      j.span([x, 0, 0.036], [x * 0.66, 0, 0.967], 0.17, 0.18, linen);
      j.span([x, 0.025, 0.08], [x * 0.67, 0.36, 0.43], 0.211, 0.18, palette);
      j.span(
        [x * 0.67, 0.36, 0.43],
        [x * 0.66, 0.04, 0.92],
        0.211,
        0.18,
        palette,
      );
    }
    for (const z of [0.11, 0.41, 0.88])
      j.box(0, 0.08, z, width * 1.66, 0.19, 0.045, iron);
    return j.finish(finish, "Bielle évidée");
  };
  const a = spar(0.38),
    b = spar(0.3),
    pivot = joint(0.81),
    elbow = joint(0.63),
    end = joint(0.44),
    wrist = new T.Group();
  arm.add(a, b, pivot, elbow, end, wrist);
  mast.rod([0, 0, 0], [0, 1, 0], 0.161, C.zinc, 0.161, 16, 1);
  seal.lathe(
    0,
    0,
    0,
    [
      [0.27, 0],
      [0.32, 0.13],
      [0.265, 0.18],
      [0.27, 1.01],
      [0.34, 1.09],
      [0.32, 1.25],
    ],
    blue,
    20,
  );
  const stem = mast.finish(finish, "Tige du poignet"),
    guide = seal.finish(finish, "Fourreau");
  arm.add(stem, guide);
  if (rake) {
    jaw.box(0, -0.99, 0.82, 0.4, 0.41, 2.19, palette);
    jaw.box(0, -1.16, 0.83, 0.48, 0.19, 2.35, iron, 2);
    for (const side of [-1, 1])
      jaw.rod(
        [side * 0.21, -0.98, 1.86],
        [side * 0.27, -0.98, 1.86],
        0.21,
        C.zinc,
        0.21,
        14,
        1,
      );
    for (let k = 0; k < 5; k++)
      jaw.box(0, -0.77, 0.22 + k * 0.34, 0.23, 0.055, 0.12, linen);
  } else {
    const box = stock(spec.id.endsWith("4") ? 1 : 2, 1.59, 1.12, 1.38);
    box.position.y = -1.06;
    wrist.add(box);
    jaw.box(0, -0.37, 0, 1.77, 0.18, 1.14, palette);
    for (const k of [-1, 1]) {
      jaw.box(k * 0.82, -0.8, 0, 0.108, 0.69, 1.07, C.zinc, 1);
      jaw.box(k * 0.785, -1.08, 0, 0.14, 0.26, 0.85, iron, 2);
    }
  }
  wrist.add(jaw.finish(finish, "Outil et semelle"));
  pivot.position.y = 5.25;
  const f = courseFrame(spec.zBase),
    c = Math.cos(f.yaw),
    s = Math.sin(f.yaw),
    origin = new T.Vector3(),
    e = new T.Vector3(),
    h = new T.Vector3(),
    toe = new T.Vector3();
  function local(v: T.Vector3, x: number, z: number) {
    const fr = courseFrame(z),
      dx = fr.x + Math.cos(fr.yaw) * x - (f.x + c * spec.xBase),
      dz = fr.z - Math.sin(fr.yaw) * x - (f.z - s * spec.xBase);
    return v.set(c * dx - s * dz, 0, s * dx + c * dz);
  }
  function pointLink(link: T.Mesh, from: T.Vector3, to: T.Vector3, y: number) {
    link.position.set(from.x, y, from.z);
    link.rotation.y = Math.atan2(to.x - from.x, to.z - from.z);
    link.scale.z = Math.hypot(to.x - from.x, to.z - from.z);
  }
  return {
    arm,
    wrist,
    spec,
    size: 1,
    pose(t: number) {
      const q = sorterPose(spec, t);
      local(e, q.elbowX, q.elbowZ);
      local(h, q.clawX, q.clawZ);
      local(toe, q.clawX + q.dirX * 1.93, q.clawZ + q.dirZ * 1.93);
      pointLink(a, origin, e, 5.31);
      pointLink(b, e, h, 5.6);
      elbow.position.set(e.x, 5.58, e.z);
      end.position.set(h.x, 5.65, h.z);
      guide.position.set(h.x, 4.53, h.z);
      const y = q.clawY - spec.yBase;
      stem.position.set(h.x, y + 0.12, h.z);
      stem.scale.y = 4.73 - y;
      wrist.position.set(h.x, y + 1, h.z);
      wrist.rotation.y = rake
        ? Math.atan2(toe.x - h.x, toe.z - h.z)
        : courseFrame(q.clawZ).yaw - f.yaw;
      if (rake) wrist.scale.z = Math.hypot(toe.x - h.x, toe.z - h.z) / 1.93;
    },
  };
}
