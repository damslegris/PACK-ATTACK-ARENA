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
    palette = rake ? 0xf4bc22 : 0xefaa28,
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
      [.63, 1.38], [.62, 1.55], [.76, 1.63], [.79,1.78], [.72,1.86],
    ],
    rake ? C.jade : blue,
    32,
  );
  // Open saddle instead of a five-metre covered pipe. The twin shoulders
  // transfer bearing load back to the footprint of the original pedestal.
  for(const hand of [-1,1])base.pressing([[-.68,1.74],[.68,1.74],[.74,2.12],[.37,3.19],[.29,3.84],[.59,4.48],[.83,4.67],[.78,5.07],[.38,5.27],[-.56,5.18],[-.78,4.83],[-.61,3.66]],[[[-.31,2.34],[.32,2.17],[.07,3.14],[-.10,3.84],[-.31,3.62]]],hand*.39,.29,hand===1?palette:blue,.072);
  base.lathe(0,4.64,0,[[.48,0],[.82,.09],[.84,.31],[.77,.45],[.56,.54]],iron,36);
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
  base.cast(0, 2.02, .56, .98, .61, .22, .06, iron);
  plates.front(0, 2.02, 0.68, 0.94, 0.41, rake ? 10 : 11);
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
    j.lathe(0,-.27,0,[[r*.973,0],[r*1.02,.028],[r*1.02,.094],[r*.99,.11]],C.zinc,28,1);
    j.lathe(0,.338,0,[[r*.53,0],[r*.55,.028],[r*.49,.101],[r*.36,.117],[.002,.117]],C.cream,24);
    for(const side of [-1,1])j.cast(side*r*.90,-.08,0,.19,.22,r*.58,.037,iron);
    return j.finish(finish, "Couronne boulonnée");
  };
  const spar = (width: number) => {
    const j = new Jig();
    for (const k of [-1, 1]) {
      const x = k * width;
      // Two tapered, pierced cast cheek shells rather than three bars laid
      // over one another. Local z=0..1 is mapped between the actual joints.
      j.pressing([[.015,-.095],[.015,.22],[.083,.36],[.30,.73],[.49,.64],[.83,.28],[.97,.19],[.985,-.038],[.80,-.108],[.22,-.164]],
        [[[.21,.07],[.25,.34],[.36,.48],[.63,.196],[.65,.09],[.60,.034],[.29,.014]]],x,.14,k<0?palette:linen,.019,true);
      j.span([x,.36,.107],[x,.47,.30],.08,.064,C.zinc,1);
    }
    j.hose([[-width*.82,.21,.12],[-width*1.19,.37,.23],[-width*.93,.42,.38],[-width*.65,.18,.77],[-width*.54,.11,.89]],.065,iron,7);
    for(const z of [.18,.72]) j.cast(-width*.89,.24,z,.28,.14,.045,.018,C.zinc,1);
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
    jaw.cast(0,-.30,0,1.82,.33,1.14,.092,palette);
    for(const z of [-.36,.36]){jaw.rod([-.78,-.41,z],[.78,-.41,z],.078,C.zinc,.078,16,1);}
    jaw.hose([[.07,-.09,.26],[.36,.048,.31],[.84,-.02,.25],[.83,-.36,.22]],.046,iron,7);
    for (const k of [-1, 1]) {
      jaw.box(k * 0.82, -0.8, 0, 0.108, 0.69, 1.07, C.zinc, 1);
      for(const z of [-.34,0,.34])jaw.cast(k*.846,-.84,z,.123,.47,.12,.027,C.cream);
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
