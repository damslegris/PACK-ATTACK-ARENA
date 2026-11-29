/** Small production dies in the existing machine batches. All dimensions in
 * metres, expressed relative to the installed axes; no duplicate collision
 * or animation clock. Seals belong to the stationary gland, shoes to the ram. */
import type { Work } from "../../config/shiftWorks";
import { C, Jig } from "./Fabrication";
const steel = 0xc3c9c2,
  dark = 0x273a39,
  bakelite = 0x393b2e,
  orange = 0xf2ad37;
function face(
  j: Jig,
  x: number,
  y: number,
  z: number,
  r: number,
  thickness: number,
  color: number,
  finish = 1,
  n = 20,
) {
  j.rod([x, y, z], [x, y, z + thickness], r, color, r, n, finish);
}
function bezel(j: Jig, x: number, y: number, z: number, r: number) {
  face(j, x, y, z, r, 0.13, dark);
  face(j, x, y, z + 0.1, r * 0.93, 0.055, steel);
  face(j, x, y, z + 0.155, r * 0.78, 0.016, 0xf2edd7, 0);
  for (let k = 0; k < 9; k++) {
    const a = (k - 4) * 0.44,
      xx = x + r * 0.65 * Math.sin(a),
      yy = y + r * 0.65 * Math.cos(a);
    j.span(
      [xx, yy, z + 0.178],
      [x + (xx - x) * 0.76, y + (yy - y) * 0.76, z + 0.178],
      0.027,
      0.016,
      k > 6 ? C.red : dark,
    );
  }
  j.span(
    [x - r * 0.09, y - r * 0.11, z + 0.189],
    [x + r * 0.32, y + r * 0.45, z + 0.189],
    0.041,
    0.021,
    C.red,
  );
  face(j, x, y, z + 0.187, r * 0.11, 0.021, dark, 1, 12);
}
export function toolFinish(m: Work, frame: Jig, die: Jig) {
  if (m.kind === "press") {
    const h = 7.52,
      sign = m.side;
    // Ribbed split gland, dust wiper, stepped neck and two service unions.
    for (const k of [-1, 1]) {
      const x = m.x + k * m.w * 0.275;
      frame.lathe(
        x,
        h - 1.23,
        0,
        [
          [0.31, 0],
          [0.43, 0],
          [0.47, 0.055],
          [0.47, 0.094],
          [0.39, 0.106],
          [0.39, 0.143],
          [0.538, 0.16],
          [0.553, 0.29],
          [0.48, 0.32],
        ],
        steel,
        28,
        1,
      );
      frame.lathe(
        x,
        h - 1.255,
        0,
        [
          [0.29, 0],
          [0.387, 0],
          [0.408, 0.034],
          [0.391, 0.059],
        ],
        dark,
        24,
        2,
      );
      for (const side of [-1, 1]) {
        frame.rod(
          [x, 0.01 + h + 1.04, side * 0.5],
          [x, h + 1.04, side * 0.72],
          0.144,
          steel,
          0.144,
          6,
          1,
        );
        frame.hose(
          [
            [x, h + 1.04, side * 0.69],
            [x, h + 1.08, side * 0.89],
            [x + sign * 0.78, h + 0.68, side * 1.04],
            [m.anchor, h + 0.47, side * 0.98],
          ],
          0.055,
          dark,
          7,
        );
      }
      // Tool steel keeper is bolted to the upper shoe. The piston remains
      // visible entering it, not glued to an unrelated decorative block.
      die.lathe(
        k * m.w * 0.275,
        m.h + 0.013,
        0,
        [
          [0.31, 0],
          [0.48, 0],
          [0.51, 0.038],
          [0.51, 0.091],
          [0.42, 0.12],
          [0.34, 0.12],
        ],
        steel,
        24,
        1,
      );
    }
    if (!m.gauge) {
      const w = m.w * 0.7,
        h0 = m.h * 0.6,
        z = m.d / 2 + 0.031;
      // A shallow arched front insert, two alignment keys and line-bored die
      // fasteners. Preserve the full orange strike edge as the hazard read.
      die.web(
        [
          [-w * 0.5, 0.52],
          [-w * 0.41, h0],
          [-w * 0.29, h0 + 0.1],
          [w * 0.31, h0 + 0.1],
          [w * 0.43, h0],
          [w * 0.5, 0.52],
        ],
        z,
        0.061,
        0xbd702d,
        0.024,
      );
      for (const k of [-1, 1]) {
        face(die, w * k * 0.35, h0 - 0.12, z + 0.043, 0.119, 0.042, dark);
        face(
          die,
          w * k * 0.35,
          h0 - 0.12,
          z + 0.083,
          0.068,
          0.036,
          steel,
          1,
          6,
        );
      }
      for (let i = -1; i <= 1; i++)
        die.cast(
          i * 0.37,
          h0 - 0.08,
          z + 0.062,
          0.21,
          0.091,
          0.054,
          0.015,
          0xefbd6b,
        );
    }
    const xx = m.anchor - sign * 0.39;
    frame.cast(xx, h * 0.59, 1.81, 1.24, 1.67, 0.47, 0.091, C.jade);
    frame.cast(xx, h * 0.59, 2.061, 1.04, 1.44, 0.064, 0.023, dark);
    bezel(frame, xx, h * 0.59 + 0.21, 2.095, 0.355);
    for (const k of [-1, 1]) {
      face(
        frame,
        xx + 0.29 * k,
        h * 0.59 - 0.38,
        2.1,
        0.104,
        0.095,
        k < 0 ? C.red : C.gold,
        0,
      );
      frame.hose(
        [
          [xx + 0.31 * k, h * 0.59 - 0.78, 1.89],
          [xx + 0.34 * k, h * 0.59 - 1.18, 1.85],
          [xx + 0.36 * k, h * 0.31, 1.63],
        ],
        0.06,
        dark,
      );
    }
  } else if (m.kind === "hammer") {
    // A forged fork, a separately retained pin and a laminated striking drum.
    const r = m.h * 0.5,
      y = -m.travel;
    for (const k of [-1, 1]) {
      const z = k * m.d * 0.41;
      die.web(
        [
          [-0.29, -0.1],
          [-0.16, -0.39],
          [-0.136, y + 0.42],
          [-0.33, y + 0.2],
          [0.28, y + 0.2],
          [0.15, y + 0.43],
          [0.164, -0.39],
          [0.27, -0.1],
        ],
        z,
        0.12,
        C.cream,
        0.023,
      );
      for (const a of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5])
        face(
          die,
          0.53 * r * Math.cos(a),
          y + 0.53 * r * Math.sin(a),
          k * (m.d * 0.548),
          0.078,
          0.041 * k,
          steel,
          1,
          6,
        );
      for (let f = 0; f < 3; f++)
        face(
          die,
          0,
          y,
          k * (m.d * 0.192 + f * 0.107),
          r * 0.985,
          0.044 * k,
          steel,
        );
      const z0 = k * (m.d * 0.45 + 0.54);
      face(frame, m.x, 0.12 + r + m.travel, z0, 0.39, 0.071 * k, steel);
      face(
        frame,
        m.x,
        0.12 + r + m.travel,
        z0 + 0.075 * k,
        0.22,
        0.039 * k,
        C.jade,
        0,
        8,
      );
    }
  }
}
export function cabinet(
  j: Jig,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) {
  // One folded outer return, gasket, inset service door and quarter-turn latch.
  j.cast(x, y, z, w, h, d, 0.055, C.cream);
  j.box(x, y, z + d * 0.51, w * 0.91, h * 0.91, 0.041, dark);
  j.cast(
    x,
    y,
    z + d * 0.51 + 0.031,
    w * 0.86,
    h * 0.87,
    0.061,
    0.017,
    0x9fbcb0,
  );
  for (let i = 0; i < 5; i++)
    j.box(
      x + w * 0.13,
      y + h * 0.21 - i * 0.072,
      z + d * 0.51 + 0.075,
      w * 0.41,
      0.028,
      0.042,
      bakelite,
    );
  face(
    j,
    x - w * 0.29,
    y - h * 0.24,
    z + d * 0.51 + 0.067,
    0.047,
    0.045,
    steel,
    1,
    8,
  );
}
