import * as T from "three";
import { DECK_SEGMENTS } from "../../config/courseData";
import { coursePoint, courseYaw } from "../../config/courseSpace";
import {
  WORKS,
  workPose,
  type Work,
  type WorkPose,
} from "../../config/shiftWorks";
import { C, Jig, chord, type P } from "./Fabrication";
import type { Stockroom } from "./Stock";
import type { LoadedAssets } from "../../core/AssetLoader";

import {toolFinish} from "./Toolmaker";

const orange = 0xe99827,
  deep = 0x214a4c,
  boot = 0x31403d,
  linen = 0xe4ddc8,
  glow = 0xffdc52;
const axis = (
  j: Jig,
  x: number,
  y: number,
  z: number,
  r: number,
  l: number,
  color: number,
) => j.rod([x, y, z - l / 2], [x, y, z + l / 2], r, color, r, 24, 1);
function bolts(j: Jig, x: number, y: number, z: number, w: number, d: number) {
  for (const k of [-1, 1])
    for (const s of [-1, 1])
      j.rod(
        [x + k * w, y, z + s * d],
        [x + k * w, y + 0.095, z + s * d],
        0.114,
        C.zinc,
        0.114,
        6,
        1,
      );
}
function footing(
  j: Jig,
  x: number,
  z: number,
  w: number,
  d: number,
  base: number,
) {
  j.box(x, base / 2 - 0.32, z, w, -base + 0.64, d, 0x747f78);
  j.box(x, -0.29, z, w + 0.34, 0.39, d + 0.39, C.ink);
  j.box(x, -0.05, z, w + 0.21, 0.16, d + 0.28, C.zinc, 1);
  bolts(j, x, 0.03, z, w * 0.41, d * 0.42);
}
function pump(j: Jig, x: number, y: number, z: number, hand: number) {
  j.cast(x, y + 0.51, z, 1.74, 1.02, 2.06, .081,deep);
  j.box(x, y + 1.04, z, 1.9, 0.16, 2.2, C.zinc, 1);
  bolts(j, x, y + 1.12, z, 0.78, 0.94);
  j.lathe(
    x,
    y + 1.1,
    z + 0.29,
    [
      [0.54, 0],
      [0.54, 0.23],
      [0.35, 0.25],
      [0.37, 0.92],
      [0.35, 1.02],
      [0.22, 1.12],
    ],
    C.leaf,
    18,
  );
  for (let k = 0; k < 6; k++)
    j.rod(
      [x, y + 1.43 + k * 0.085, z + 0.29],
      [x, y + 1.46 + k * 0.085, z + 0.29],
      0.421,
      C.iron,
      0.42,
      18,
      1,
    );
  j.hose(
    [
      [x + hand * 0.5, y + 0.82, z + 0.61],
      [x + hand * 1.24, y + 1.54, z + 0.82],
      [x + hand * 0.8, y + 2.9, z - 0.1],
      [x + hand * 0.24, y + 3.21, z - 0.4],
    ],
    0.103,
    boot,
  );
}
function badge(
  j: Jig,
  p: Jig,
  x: number,
  y: number,
  z: number,
  w: number,
  index: number,
) {
  j.box(x, y, z, w * 1.035, w * 0.4, 0.105, C.ink);
  p.front(x, y, z + 0.056, w, w * 0.368, index);
}
function deckInk(j: Jig, x: number, w: number, d: number, depth: number) {
  // Contact perimeter; centre is the actual road, not a second floor.
  for (const s of [-1, 1]) {
    j.box(x + s * (w / 2 + 0.13), depth, 0, 0.095, 0.023, d + 0.62, C.gold);
    for (let k = 0; k < 5; k++) {
      const xx = x + (k - 2) * w * 0.2;
      j.box(
        xx,
        depth,
        s * (d / 2 + 0.22),
        w * 0.135,
        0.019,
        0.115,
        k % 2 ? linen : C.gold,
      );
    }
  }
}
function cheek(
  j: Jig,
  pts: Array<[number, number]>,
  z: number,
  d: number,
  c: number,
) {
  j.web(pts, z, d, c, 0.026);
}
function support(
  j: Jig,
  anchor: number,
  top: number,
  base: number,
  depth: number,
) {
  for (const k of [-1, 1]) {
    const z = k * depth;
    footing(j, anchor, z, 1.63, 1.68, base);
    j.box(anchor, top / 2, z, 1.02, top, 1.15, deep);
    j.box(anchor, top * 0.32, z, 0.66, top * 0.61, 1.25, C.jade);
    j.box(anchor, 0.38, z, 1.27, 0.63, 1.38, C.iron);
  }
  j.span(
    [anchor, 0.86, -depth],
    [anchor, top - 0.72, depth],
    0.34,
    0.31,
    C.zinc,
  );
  j.box(anchor, top, 0, 1.54, 0.68, depth * 2 + 1.44, C.leaf);
}
interface Rig {
  root: T.Group;
  id: string;
  z: number;
  pose: (t: number) => void;
  head: T.Object3D;
}
export function installWorks(
  root: T.Group,
  finish: T.Material,
  a: LoadedAssets,
  stock: Stockroom,
) {
  const enamel = new T.MeshStandardMaterial({
    map: a.envTextures.get("work_enamels"),
    roughness: 0.5,
    metalness: 0.13,
  });
  const sequences = enamel.clone();
  sequences.map = a.envTextures.get("sequence_enamels")!;
  const amberGlass = new T.MeshBasicMaterial({ color: glow }),
    openGlass = new T.MeshBasicMaterial({ color: 0x89efb8 });
  const rigs: Rig[] = [];
  for (const [index, m] of WORKS.entries()) {
    const rig = new T.Group();
    rig.name = (m.id.startsWith("D7_") ? "Jumeau07 • " : m.id.startsWith("V6_") ? "Réglage06 • " : m.group ? "Cadence05 • " : "Poste04 • ") + m.id;
    coursePoint(rig.position, 0, m.y, m.z);
    rig.rotation.y = courseYaw(m.z);
    root.add(rig);
    const tile =
      m.plate ?? (m.kind === "comb" ? 14 : m.id === "courrier_09" ? 8 : index);
    const j = new Jig(),
      print = new Jig(),
      moving = new Jig(),
      flag = new Jig(),
      signal = new Jig();
    let motion: (q: WorkPose) => void = () => {};
    const head = new T.Group();
    head.name = "Organe actif • " + m.id;
    rig.add(head);
    const anchor = m.anchor,
      s = m.side,
      base = -10.68 - m.y;
    function carriage(jig: Jig, name: string) {
      const o = jig.finish(finish, name);
      rig.add(o);
      return o;
    }
    const bed = m.bed && DECK_SEGMENTS.find((d) => d.id === m.bed);
    // Paint the physical tangent, don't float a level rectangular decal over
    // a sloping conveyor. Do not paint a fictitious floor between galleries.
    const mark = (x: number, w: number, d: number, h: number) => {
      const offset = j.pos.length;
      deckInk(j, x, w, d, h);
      if (bed) {
        const slope = (bed.yEnd - bed.yStart) / (bed.zEnd - bed.zStart);
        for (let i = offset; i < j.pos.length; i += 3)
          j.pos[i + 1] += j.pos[i + 2] * slope;
      }
    };
    let lampX = anchor,
      lampY = 3,
      lampZ = 1.4;
    if (m.kind === "press") {
      // Two split C cheeks with an open throat: the skyline remains visible
      // between them. The bolster, gooseneck and cantilever share a foundation.
      const crown = 7.52,
        shank = m.x + s * 1.06;
      support(j, anchor, crown, base, 1.58);
      pump(j, anchor + s * 1.14, 0.06, -1.23, -s);
      for (const k of [-1, 1]) {
        const z = k * 1.32;
        cheek(
          j,
          [
            [anchor - s * 0.7, 3.95],
            [anchor + s * 0.78, 5.44],
            [anchor + s * 0.78, crown + 0.78],
            [m.x - s * 2.14, crown + 0.78],
            [m.x - s * 2.57, crown + 0.18],
            [m.x - s * 2.4, crown - 0.72],
            [shank, crown - 0.72],
            [anchor - s * 1.62, crown - 1.28],
          ],
          z,
          0.53,
          k === 1 ? linen : C.iron,
        );
        j.span(
          [anchor, crown + 0.55, z],
          [m.x - s * 2.06, crown + 0.55, z],
          0.19,
          0.65,
          C.jade,
        );
      }
      j.cast(m.x, crown, 0, 4.35, 0.87, 3.16, .11, deep);
      for (const k of [-1, 1]) {
        const x = m.x + k * m.w * 0.275;
        j.lathe(
          x,
          crown - 0.98,
          0,
          [
            [0.58, 0],
            [0.66, 0.1],
            [0.65, 0.31],
            [0.55, 0.36],
            [0.55, 1.96],
            [0.7, 2.05],
            [0.69, 2.28],
            [0.54, 2.37],
          ],
          C.jade,
          24,
        );
        j.hose(
          [
            [x, crown + 1.21, 0.27],
            [x, crown + 1.74, 0.38],
            [x + s * 1.29, crown + 1.84, 0.51],
            [anchor, crown + 0.59, 0.47],
          ],
          0.105,
          boot,
        );
      }
      const fingers = new Jig();
      for (const k of [-1, 1]) {
        const x = k * m.w * 0.275;
        fingers.rod([x, 0, 0], [x, 1, 0], 0.29, C.zinc, 0.29, 20, 1);
      }
      const pistons = carriage(fingers, "Deux tiges chromées");
      pistons.position.x = m.x;
      if (m.gauge) {
        // Two calibrated shoes, not a solid platen. The ring gauge is open
        // at capsule height; a racer aligned on the datum passes BETWEEN them.
        for(const k of [-1,1]) {
          const x=k*m.w*.36, w=m.w*.28;
          moving.box(x,m.h/2,0,w,m.h,m.d,deep);
          moving.box(x,.14,0,w+.008,.28,m.d+.01,orange);
          moving.box(x,m.h*.55,m.d/2+.012,w*.7,.76,.028,C.zinc,1);
          for(let i=0;i<6;i++) moving.box(x-k*w*.19,.57+i*.13,m.d/2+.035,i%2?w*.25:w*.42,.033,.018,boot);
        }
        moving.box(0,m.h-.14,0,m.w,.28,m.d,orange);
      } else {
      moving.box(0, 0.12, 0, m.w * 0.97, 0.24, m.d * 0.98, boot, 2);
      cheek(
        moving,
        [
          [-m.w / 2, 0.22],
          [m.w / 2, 0.22],
          [m.w / 2, 0.5],
          [m.w * 0.36, m.h],
          [-m.w * 0.36, m.h],
          [-m.w / 2, 0.5],
        ],
        0,
        m.d,
        orange,
      );
      for (const k of [-1, 1]) {
        moving.box(
          k * m.w * 0.27,
          m.h - 0.04,
          0,
          m.w * 0.29,
          0.18,
          m.d * 0.78,
          C.iron,
        );
        bolts(moving, k * m.w * 0.27, m.h + 0.05, 0, 0.32, m.d * 0.27);
      }
      for (let k = 0; k < 7; k++)
        moving.box(
          (k - 3) * m.w * 0.122,
          0.33,
          m.d / 2 + 0.018,
          m.w * 0.077,
          0.104,
          0.038,
          boot,
        );
      }
      badge(j, print, m.x, crown + 0.02, 1.66, 4.13, tile);
      mark(m.x, m.w, m.d, 0.054);
      lampX = m.x - s * 2.05;
      lampY = crown - 0.57;
      lampZ = 1.62;
      motion = (q) => {
        const h = q.bottom - m.y;
        head.position.set(m.x, h, 0);
        pistons.position.y = h + m.h - 0.04;
        pistons.scale.y = crown - 0.91 - pistons.position.y;
      };
    } else if (m.kind === "hammer") {
      const pivot = 0.12 + m.h * 0.5 + m.travel;
      support(j, anchor, pivot + 0.24, base, 1.41);
      pump(j, anchor + s * 1.35, 0.0, -0.52, -s);
      for (const k of [-1, 1]) {
        const z = k * (m.d * 0.45 + 0.24);
        j.span(
          [anchor, pivot + 0.42, z],
          [m.x, pivot + 0.42, z],
          0.54,
          0.44,
          C.leaf,
        );
        j.span(
          [anchor, pivot - 1.97, z],
          [m.x + 0.86 * s, pivot + 0.08, z],
          0.4,
          0.3,
          C.iron,
        );
        cheek(
          j,
          [
            [m.x - 0.58, pivot + 0.67],
            [m.x + 0.58, pivot + 0.67],
            [m.x + 0.71, pivot + 0.11],
            [m.x + 0.35, pivot - 0.53],
            [m.x - 0.35, pivot - 0.53],
            [m.x - 0.71, pivot + 0.11],
          ],
          z,
          0.28,
          linen,
        );
        axis(j, m.x, pivot, z, 0.31, 0.57, deep);
      }
      axis(j, m.x, pivot, 0, 0.205, m.d + 1.3, C.zinc);
      badge(j, print, (2 * anchor + m.x) / 3, pivot + 0.76, 1.55, 2.75, tile);
      for (const k of [-1, 1]) {
        const z = k * m.d * 0.4;
        moving.span([0, 0, z], [0, -m.travel, z], 0.209, 0.17, C.iron);
        axis(moving, 0, -m.travel, z, 0.34, 0.29, C.zinc);
        axis(moving, 0, 0, z, 0.34, 0.31, orange);
      }
      const r = m.h * 0.5;
      axis(moving, 0, -m.travel, 0, r * 0.95, m.d, deep);
      for (const k of [-1, 1]) {
        axis(moving, 0, -m.travel, k * m.d * 0.35, r, m.d * 0.24, orange);
        axis(moving, 0, -m.travel, k * m.d * 0.49, r * 0.73, 0.1, C.iron);
        axis(moving, 0, -m.travel, k * m.d * 0.522, r * 0.34, 0.075, linen);
      }
      for (const k of [-1, 1]) {
        const xx = m.x + k * Math.sin(Math.abs(m.angle ?? 0.8)) * m.travel;
        j.box(xx, 0.055, 0, 0.075, 0.025, m.d + 0.35, C.gold);
      }
      head.position.set(m.x, pivot, 0);
      motion = (q) => (head.rotation.z = q.roll);
      lampX = m.x;
      lampY = pivot + 0.79;
      lampZ = m.d * 0.55 + 0.28;
    } else if (m.kind === "ram") {
      footing(j, anchor + s * 0.52, 0, 2.8, m.d + 1.05, base);
      j.box(anchor + s * 0.33, 0.33, 0, 1.83, 0.65, m.d + 0.39, C.iron);
      const edge = m.x - s * m.travel,
        hw = m.w / 2;
      for (const k of [-1, 1]) {
        const z = k * m.d * 0.27,
          y = m.h * 0.43;
        j.rod(
          [anchor - s * 0.19, y, z],
          [anchor + s * 1.75, y, z],
          0.295,
          C.leaf,
          0.295,
          20,
        );
        j.rod(
          [anchor - s * 0.3, y, z],
          [anchor - s * 0.1, y, z],
          0.352,
          C.iron,
          0.352,
          18,
          1,
        );
      }
      pump(j, anchor + s * 1.42, 0, -0.22, -s);
      const h = m.h;
      cheek(
        moving,
        [
          [-hw, 0.11],
          [-hw + 0.13, 0.025],
          [hw - 0.12, 0.025],
          [hw, 0.13],
          [hw, h * 0.69],
          [hw - 0.18, h],
          [-hw + 0.12, h],
          [-hw, h * 0.76],
        ],
        0,
        m.d,
        orange,
      );
      for (const k of [-1, 1]) {
        moving.box(
          -s * hw,
          h * 0.53,
          k * m.d * 0.27,
          0.075,
          h * 0.6,
          m.d * 0.31,
          boot,
          2,
        );
        axis(moving, 0, h * 0.53, k * m.d * 0.492, 0.15, 0.07, C.zinc);
      }
      const shafts = new Jig();
      for (const k of [-1, 1])
        shafts.rod(
          [0, m.h * 0.43, k * m.d * 0.27],
          [1, m.h * 0.43, k * m.d * 0.27],
          0.109,
          C.zinc,
          0.109,
          16,
          1,
        );
      const rods = carriage(shafts, "Guides de tiroir");
      j.box(anchor, 1.72, 0, 1.98, 2.82, m.d + 0.13, deep);
      badge(j, print, anchor, 2.13, m.d / 2 + 0.08, 1.83, tile);
      if (m.id === "taquet_Q9") {
        // Consignment booth above the post: not a support through the mail slot.
        j.box(anchor - 1.65, 1.99, -2.66, 4.5, 4.05, 4.84, linen);
        j.box(anchor - 1.65, 2.47, -0.2, 3.65, 1.34, 0.11, C.glass, 1);
        j.box(anchor - 1.48, 4.13, -2.5, 5.18, 0.29, 5.35, C.leaf);
        j.box(anchor - 1.75, 1.08, -0.16, 3.73, 0.14, 0.14, C.gold);
        footing(j, anchor - 1.61, -2.8, 3.57, 4.62, base);
      } else {
        for (const k of [-1, 1]) {
          const z = k * (m.d * 0.5 + 0.15);
          j.span([anchor, -0.52, z], [edge, -0.52, z], 0.19, 0.16, C.iron);
          j.span(
            [anchor, -2.64, z],
            [edge + s * 0.51, -0.54, z],
            0.16,
            0.17,
            C.zinc,
          );
        }
      }
      if (m.id === "aiguille_03") {
        // The oncoming cartridge magazine leads across the seam into the lift hall.
        for (const k of [0, 1, 2]) {
          const z = -4.0 * k - 2.92;
          footing(j, anchor + 1.32, z, 2.05, 2.53, base);
          j.box(anchor + 1.3, 1.34, z, 2.37, 2.4, 3.75, k % 2 ? C.jade : deep);
          j.box(anchor + 1.3, 2.65, z, 2.57, 0.19, 3.87, linen);
          for (let i = 0; i < 5; i++)
            j.box(
              anchor + 0.09,
              1.25 + i * 0.213,
              z,
              0.117,
              0.085,
              2.93,
              C.zinc,
              1,
            );
        }
        chord(
          j,
          [anchor, 0.04, 1.41],
          [anchor, 0.04, -13],
          1.12,
          1.65,
          C.jade,
          C.iron,
        );
      }
      mark((edge + m.x) / 2, Math.abs(m.x - edge) + m.w, m.d, 0.062);
      lampX = anchor;
      lampY = 3.28;
      lampZ = m.d / 2;
      motion = (q) => {
        head.position.set(q.x, 0.01, 0);
        const end = q.x + s * hw;
        rods.position.x = Math.min(end, anchor);
        rods.scale.x = Math.abs(anchor - end);
      };
    } else if (m.kind === "comb") {
      // An indexed stop rises OUT of the express belt. The continuous inner
      // half, yellow end cap and two side lines are never shut by this unit.
      j.box(m.x, -1.04, 0, m.w + 0.44, 1.88, m.d + 0.48, deep);
      j.box(m.x, -0.11, 0, m.w + 0.29, 0.18, m.d + 0.41, C.zinc, 1);
      for (const k of [-1, 1]) {
        j.rod(
          [m.x + 0.54 * k, -2.7, 0],
          [m.x + 0.54 * k, -0.4, 0],
          0.23,
          C.jade,
          0.23,
          16,
        );
        j.box(m.x + 0.54 * k, -2.76, 0, 0.57, 0.18, 0.61, C.iron);
      }
      moving.box(0, m.h - 0.075, 0, m.w, 0.15, m.d, orange);
      for (let k = 0; k < 4; k++) {
        const x = (k - 1.5) * m.w * 0.237;
        moving.box(
          x,
          m.h * 0.494,
          0,
          m.w * 0.21,
          m.h * 0.91,
          m.d * 0.85,
          linen,
        );
        moving.box(x, m.h * 0.675, m.d * 0.43, m.w * 0.205, 0.13, 0.035, C.ink);
      }
      const booth = m.anchor;
      j.box(booth, 1.57, 0, 2.49, 3.25, 3.88, deep);
      footing(j, booth, 0, 2.58, 3.98, base);
      j.box(booth, 3.32, -0.1, 3.13, 0.19, 4.29, C.jade);
      badge(j, print, booth, 2.3, 2.01, 2.31, tile);
      j.span([booth, -2.66, 0], [m.x, -2.66, 0], 0.24, 0.32, C.iron);
      mark(m.x, m.w, m.d, 0.026);
      lampX = booth;
      lampY = 3.18;
      lampZ = 1.95;
      motion = (q) => head.position.set(m.x, q.bottom - m.y, 0);
    } else if (m.kind === "feed") {
      // An underhung indexing truck, not a gantry with invisible strings.
      // The carton rests on a pallet. A double flanged beam guides the chain
      // under the table; the drive, crate stop and incoming stock live off-line.
      const outside = anchor + s * 1.15,
        far = m.x - s * m.travel,
        nose = m.x + s * m.travel;
      footing(j, outside, 0, 2.8, m.d + 1.61, base);
      for (const hand of [-1, 1]) {
        const z = hand * (m.d * 0.4 + 0.16);
        j.span([far, -0.46, z], [outside, -0.46, z], 0.21, 0.18, C.iron);
        j.span([far, -0.78, z], [outside, -0.78, z], 0.23, 0.26, C.zinc);
        j.span(
          [outside, -2.57, z],
          [nose - s * 0.67, -0.71, z],
          0.195,
          0.205,
          C.jade,
        );
        j.box(outside, -0.13, z, 2.86, 0.27, 0.23, orange);
      }
      const drive = j;
      axis(drive, outside, -0.41, 0, 0.49, m.d + 1.35, C.jade);
      axis(drive, outside, -0.41, m.d * 0.5 + 0.65, 0.305, 0.17, C.zinc);
      j.box(outside, 0.49, -m.d * 0.76, 2.79, 0.98, 1.33, deep);
      j.box(outside, 1.02, -m.d * 0.76, 3.02, 0.14, 1.48, linen);
      j.box(outside + s * 0.51, 0.99, 0, 1.58, 1.94, m.d + 0.25, deep);
      badge(j, print, outside + s * 0.47, 1.52, m.d * 0.5 + 0.19, 2.07, tile);
      const type =
        m.id === "T5_mandrins" || m.id === "G4_convoyage"
          ? 1
          : m.h > 1.05
            ? 2
            : 0;
      const parcel = stock(type, m.w * 0.982, m.h - 0.12, m.d * 0.98);
      parcel.position.y = (m.h + 0.12) * 0.5;
      head.add(parcel);
      moving.box(0, 0.058, 0, m.w, 0.116, m.d, C.iron);
      for (const hand of [-1, 1])
        moving.box(
          0,
          0.086,
          hand * m.d * 0.463,
          m.w * 0.97,
          0.139,
          0.079,
          orange,
        );
      lampX = outside;
      lampY = 2.2;
      lampZ = m.d * 0.5 + 0.22;
      motion = (q) => head.position.set(q.x, q.bottom - m.y, 0);
    } else {
      const high = 8.2,
        span = m.anchor;
      for (const k of [-1, 1]) {
        const x = k * span;
        support(j, x, high, base, 1.2);
        j.box(x - k * 0.78, 0.46, 0, 3.5, 0.87, 2.92, deep);
        for (let i = 0; i < 10; i++)
          axis(
            j,
            x - k * 0.73 + (i - 4.5) * 0.32,
            0.96,
            0,
            0.143,
            2.65,
            C.zinc,
          );
      }
      chord(j, [-span, high, 0], [span, high, 0], 1.04, 2.18, deep, C.zinc);
      j.box(0, high - 0.26, 0, 2 * span, 0.26, 1.36, orange);
      badge(j, print, m.side * span * 0.58, high + 0.49, 1.16, 4, tile);
      const car = new Jig();
      car.box(0, 0, 0, m.w + 0.42, 0.53, 1.84, C.jade);
      for (const k of [-1, 1]) {
        axis(car, k * m.w * 0.33, 0.28, 0, 0.43, 2.05, C.iron);
        axis(car, k * m.w * 0.33, 0.28, 1, 0.24, 0.13, C.zinc);
      }
      axis(car, 0, -0.18, 0, 0.33, m.d * 0.9, orange);
      const trolley = carriage(car, "Chariot de palan");
      trolley.position.y = 7.7;
      const cables = new Jig();
      for (const k of [-1, 1])
        cables.rod(
          [k * m.w * 0.36, 0, 0],
          [k * m.w * 0.36, 1, 0],
          0.041,
          boot,
          0.041,
          8,
        );
      const lift = carriage(cables, "Élingues de charge");
      const parcel = stock(m.h > 1 ? 2 : 0, m.w * 0.98, m.h * 0.89, m.d * 0.98);
      parcel.position.y = m.h * 0.53;
      head.add(parcel);
      moving.box(0, 0.055, 0, m.w, 0.11, m.d, C.iron);
      for (const k of [-1, 1]) {
        moving.box(
          k * m.w * 0.36,
          m.h * 0.52,
          0,
          0.076,
          m.h,
          m.d + 0.02,
          0x405652,
        );
        moving.box(k * m.w * 0.36, m.h, 0, 0.22, 0.11, 0.29, C.zinc, 1);
      }
      if (m.id === "courrier_09")
        for (const side of [-1, 1]) mark(side * 5.13, 3.65, m.d, 0.09);
      else mark(0, Math.min(17, m.travel * 1.55), m.d, 0.054);
      lampX = span * 0.48 * m.side;
      lampY = high - 0.04;
      lampZ = 1.24;
      motion = (q) => {
        head.position.set(q.x, q.bottom - m.y, 0);
        trolley.position.x = q.x;
        lift.position.set(q.x, head.position.y + m.h, 0);
        lift.scale.y = 7.63 - lift.position.y;
      };
    }
    toolFinish(m,j,moving);
    j.box(lampX, lampY, lampZ, 0.87, 0.28, 0.24, boot);
    signal.box(0, 0, 0, 0.65, 0.13, 0.03, glow);
    flag.box(0, 0, 0, 0.65, 0.13, 0.03, 0x60eac0);
    if (m.kind === "press") {
      const near = anchor - m.side * 0.48,
        lip = 2.38;
      j.span([anchor, 2.74, lip], [near, 2.74, lip], 0.16, 0.14, C.iron);
      j.box(near, 2.73, lip, 1.38, 0.53, 0.27, deep);
      for (const g of [signal, flag])
        g.box(
          near - lampX,
          2.73 - lampY,
          lip - lampZ + 0.02,
          1.09,
          0.25,
          0.045,
          glow,
        );
    }
    const amber = signal.finish(amberGlass, "Préavis ambre"),
      clear = flag.finish(openGlass, "Ligne ouverte");
    rig.add(amber, clear);
    amber.position.set(lampX, lampY, lampZ + 0.132);
    clear.position.copy(amber.position);
    head.add(moving.finish(finish, "Outillage mobile"));
    rig.add(
      j.finish(finish, "Bâti et ancrages"),
      print.finish(m.group ? sequences : enamel, "Plaque émaillée"),
    );
    const pose = (t: number) => {
      const q = workPose(m, t);
      motion(q);
      amber.visible = q.warn;
      clear.visible = !q.warn;
    };
    pose(0);
    rigs.push({ root: rig, id: m.id, z: m.z, head, pose });
  }
  return {
    rigs,
    update(t: number, station: number, survey = false) {
      for (const r of rigs) {
        const gap = station - r.z;
        r.root.visible = survey || (gap < 138 && gap > -35);
        if (r.root.visible) r.pose(t);
      }
    },
  };
}

// Replace the unsupported toy propellers with a duct terminal. Air comes
// through a slotted nozzle, from a folded trunk bolted to a continuous pier.
export function blower(
  m: { id: string; yBase: number },
  finish: T.Material,
  art: T.Material,
) {
  const frame = new T.Group(),
    j = new Jig(),
    p = new Jig(),
    s7 = m.id === "fan_s7_wind",
    w = s7 ? 5.8 : 4.5,
    base = -10.63 - m.yBase;
  footing(j, 0, -1.55, w - 0.33, 4.5, base);
  j.box(0, 2.18, -1.8, w, 4.4, 3.45, deep);
  j.box(0, 4.52, -1.83, w + 0.25, 0.28, 3.74, C.jade);
  for (const k of [-1, 1]) {
    j.box(k * (w * 0.5 - 0.13), 2.27, -0.02, 0.25, 4.49, 0.41, C.leaf);
    j.box(k * (w * 0.5 - 0.42), 2.79, 0.17, 0.18, 2.64, 0.26, C.zinc, 1);
  }
  j.box(0, 2.7, 0.02, w - 0.4, 2.72, 0.21, boot);
  for (let k = 0; k < 7; k++) {
    const h = 1.53 + k * 0.39;
    j.quad(
      [-w * 0.45, h, 0.43],
      [w * 0.45, h, 0.43],
      [w * 0.45, h + 0.245, 0.14],
      [-w * 0.45, h + 0.245, 0.14],
      k % 3 === 1 ? linen : C.zinc,
      1,
    );
  }
  badge(j, p, 0, 0.81, 0.12, w * 0.66, 9);
  for (const k of [-1, 1]) {
    j.rod(
      [k * w * 0.29, 4.62, -1.78],
      [k * w * 0.29, 5.4, -1.78],
      0.62,
      linen,
      0.48,
      18,
    );
    j.rod(
      [k * w * 0.29, 5.39, -1.78],
      [k * w * 0.29, 5.54, -1.78],
      0.56,
      C.iron,
      0.56,
      18,
    );
  }
  frame.add(
    j.finish(finish, "Plénum, ailettes et massif"),
    p.finish(art, "Plaque du caisson"),
  );
  frame.name = "Soufflerie carénée • " + m.id;
  return frame;
}
