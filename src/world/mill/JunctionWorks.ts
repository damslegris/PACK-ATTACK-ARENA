import * as T from "three";
import type { LoadedAssets } from "../../core/AssetLoader";
import { C, Jig, chord, mix, railing, type P } from "./Fabrication";
import { DECK_SEGMENTS, deckCenterAt } from "../../config/courseData";

/** Connectors in station space. Structure, fittings and screen print each
 * batch to ONE mesh per site. Service hardware drops away before the shell;
 * the profile and all race signs remain. No new full-screen or light pass. */
export function buildJunctions(
  root: T.Group,
  finish: T.Material,
  assets: LoadedAssets,
) {
  const transfers = new T.MeshStandardMaterial({
    map: assets.envTextures.get("junction_transfers"),
    roughness: 0.56,
    metalness: 0.16,
  });
  const slots: {
    mesh: T.Mesh;
    z: number;
    range: number;
    center: T.Vector3;
    reach: number;
  }[] = [];
  function site(
    label: string,
    z: number,
    build: (j: Jig, d: Jig, print: Jig) => void,
  ) {
    const a = new Jig(),
      b = new Jig(),
      c = new Jig();
    build(a, b, c);
    for (const [j, mat, layer, range] of [
      [a, finish, "carcasse", 221],
      [b, finish, "garnitures", 91],
      [c, transfers, "émail", 137],
    ] as const) {
      if (!j.pos.length) continue;
      const m = j.finish(mat, `Raccord03 • ${label} / ${layer}`, true);
      m.castShadow = j === a;
      root.add(m);
      const sphere = m.geometry.boundingSphere!;
      slots.push({
        mesh: m,
        z,
        range,
        center: sphere.center.clone(),
        reach: (range + sphere.radius) ** 2,
      });
    }
  }
  const base = -10.39,
    light = 0xffe6a0;
  function pier(
    j: Jig,
    x: number,
    z: number,
    top: number,
    w: number,
    d: number,
  ) {
    j.box(x, (top + base) / 2, z, w, top - base, d, C.cream);
    j.box(x, top - 0.23, z, w + 0.31, 0.46, d + 0.32, C.iron);
  }
  function decal(
    j: Jig,
    d: Jig,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    index: number,
    angle = 0,
  ) {
    const u = Math.cos(angle),
      v = -Math.sin(angle),
      n = Math.sin(angle),
      m = Math.cos(angle);
    const p = (a: number, b: number, c: number): P => [
      x + u * a + n * c,
      y + b,
      z + v * a + m * c,
    ];
    j.quad(
      p(-w * 0.52, -h * 0.56, -0.045),
      p(w * 0.52, -h * 0.56, -0.045),
      p(w * 0.52, h * 0.56, -0.045),
      p(-w * 0.52, h * 0.56, -0.045),
      C.ink,
    );
    d.quad(
      p(-w / 2, -h / 2, 0),
      p(w / 2, -h / 2, 0),
      p(w / 2, h / 2, 0),
      p(-w / 2, h / 2, 0),
      0xffffff,
      0,
      index,
    );
  }
  // An opaque formed conveyor hood: low haunch, sloping facets and a folded
  // weather cap. Short bays follow the plant curve rather than chord-cut it.
  function hood(
    j: Jig,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    depth: number,
    paint: number,
  ) {
    const a = x - w / 2,
      b = x + w / 2,
      k = w * 0.17;
    j.web(
      [
        [a, y],
        [b, y],
        [b, y + h * 0.63],
        [b - k, y + h],
        [a + k, y + h],
        [a, y + h * 0.63],
      ],
      z,
      depth,
      paint,
      0.028,
    );
    j.box(x, y + 0.13, z, w + 0.12, 0.27, depth + 0.11, C.ink);
    j.box(x, y + h + 0.066, z, w - 2 * k + 0.18, 0.14, depth + 0.15, C.cream);
  }
  function ribs(d: Jig, x: number, y: number, z: number, w: number, h: number) {
    d.box(x, y, z, w, h, 0.11, C.ink);
    const n = Math.max(3, Math.round(h / 0.35));
    for (let k = 0; k < n; k++)
      d.box(
        x,
        y - h * 0.41 + (k * h * 0.82) / (n - 1),
        z + 0.095,
        w * 0.92,
        0.13,
        0.17,
        C.zinc,
      );
  }
  // Sheet-metal involute blower: outer scroll grows into a tangential outlet;
  // ring, blades, motor spindle and feet are part of the same local machine.
  function volute(
    j: Jig,
    d: Jig,
    x: number,
    y: number,
    z: number,
    r: number,
    color: number,
  ) {
    const at = (a: number, rad: number, dz: number): P => [
      x + Math.cos(a) * rad,
      y + Math.sin(a) * rad,
      z + dz,
    ];
    const q = 24,
      depth = r * 0.94;
    for (let i = 0; i < q; i++) {
      const a = (0.25 + (2 * i) / q) * Math.PI,
        b = (0.25 + (2 * (i + 1)) / q) * Math.PI,
        ra = r * (1 + (0.35 * i) / q),
        rb = r * (1 + (0.35 * (i + 1)) / q);
      j.quad(
        at(a, r * 0.61, 0),
        at(a, ra, 0),
        at(b, rb, 0),
        at(b, r * 0.61, 0),
        color,
      );
      j.quad(
        at(a, ra, -depth),
        at(b, rb, -depth),
        at(b, rb, 0),
        at(a, ra, 0),
        C.jade,
      );
      if (i % 3 === 0) {
        const p = at(a, r * 0.81, 0.03);
        d.rod(p, [p[0], p[1], p[2] + 0.1], 0.097, C.zinc, 0.097, 6, 1);
      }
      if (i % 3 === 1) {
        d.span(
          at(a, r * 0.14, -0.19),
          at(a + 0.54, r * 0.58, -0.15),
          0.2,
          0.19,
          C.zinc,
        );
      }
    }
    j.rod([x, y, z - 0.55], [x, y, z - 0.37], r * 0.66, C.ink, r * 0.66, 32);
    j.rod([x, y, z - 0.12], [x, y, z + 0.1], r * 0.18, C.gold, r * 0.15, 20);
    hood(
      j,
      x + r * 0.91,
      y + r * 0.61,
      z - depth * 0.51,
      r * 0.71,
      r * 0.62,
      depth,
      color,
    );
    j.box(
      x,
      y - r * 1.08,
      z - depth * 0.58,
      r * 2.4,
      0.52,
      depth * 1.49,
      C.jade,
    );
  }
  function sideGallery(
    j: Jig,
    d: Jig,
    s: number,
    x: number,
    y: number,
    front: number,
    bays: number,
    pitch: number,
    paint: number,
  ) {
    // Inner face is alternately pressed sill and clerestory. No free-standing
    // boxes: the ends, rear and interlocking roof close an actual volume.
    const w = 6.4,
      xc = x + (s * w) / 2,
      roof = y + 5.84;
    for (let i = 0; i < bays; i++) {
      const z = front - (i + 0.5) * pitch;
      pier(j, xc, z, y, w, pitch + 0.08);
      j.box(xc, y + 0.16, z, w + 0.52, 0.32, pitch + 0.1, C.iron);
      j.box(x + s * (w - 0.18), y + 3, z, 0.4, 5.8, pitch + 0.11, paint);
      j.box(x, y + 1.55, z, 0.52, 2.79, pitch + 0.06, paint);
      j.box(x + s * 0.18, y + 4.39, z, 0.21, 2.68, pitch + 0.06, C.glass, 3);
      j.box(xc, roof, z, w + 0.78, 0.47, pitch + 0.1, C.cream);
      j.box(x - s * 0.33, roof - 0.23, z, 0.33, 0.58, pitch + 0.13, paint);
      for (const off of [-pitch * 0.5, 0]) {
        d.box(x - s * 0.1, y + 4.35, z + off, 0.35, 2.88, 0.14, C.iron);
      }
      d.box(x - s * 0.24, y + 3.06, z, 0.24, 0.15, pitch + 0.12, C.gold);
      d.box(x - s * 0.22, y + 0.58, z, 0.28, 0.22, pitch + 0.12, C.cream);
      if (i === 0 || i === bays - 1)
        j.box(
          xc,
          y + 3.0,
          z + (i === 0 ? 1 : -1) * (pitch * 0.5 - 0.12),
          w - 0.12,
          5.68,
          0.32,
          paint,
        );
    }
  }
  function interduct(j: Jig, a: P, b: P, width: number, height: number) {
    // Four sided rectangular trunk with flanges normal to the axial run.
    const dir = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const side = new T.Vector3(-dir.z, 0, dir.x).normalize();
    const p = (t: number, w: number, h: number): P => [
      mix(a[0], b[0], t) + side.x * w,
      mix(a[1], b[1], t) + h,
      mix(a[2], b[2], t) + side.z * w,
    ];
    const n = Math.ceil(dir.length() / 4.25);
    for (let i = 0; i < n; i++) {
      const s = i / n,
        t = (i + 1) / n;
      for (const [w, h, c] of [
        [width / 2, height / 2, C.cream],
        [width / 2 + 0.1, height / 2 + 0.1, C.iron],
      ]) {
        const end = c === C.iron ? s + 0.035 / n : t;
        j.quad(p(s, -w, -h), p(end, -w, -h), p(end, w, -h), p(s, w, -h), c);
        j.quad(p(s, -w, h), p(s, w, h), p(end, w, h), p(end, -w, h), c);
        for (const k of [-1, 1]) {
          const l = k < 0 ? s : end,
            u = k < 0 ? end : s;
          j.quad(
            p(l, k * w, -h),
            p(l, k * w, h),
            p(u, k * w, h),
            p(u, k * w, -h),
            c,
          );
        }
      }
    }
  }
  // 01→02. The open landing feeds two asymmetric cheeks; one contains the
  // scroll and the other the motor cellar. Never canopy the starting arch.
  site("Amenée de la presse", -48, (j, d, p) => {
    for (const [s, front, n] of [
      [-1, -35, 5],
      [1, -42, 3],
    ]) {
      const x = s * 11.45;
      for (let i = 0; i < n; i++) {
        const z = front - i * 4.8,
          h = 6.2 - i * 0.28;
        pier(j, x + s * 2.51, z, -0.3, 5.6, 4.85);
        hood(
          j,
          x + s * 2.52,
          -0.28,
          z,
          5.65,
          h,
          4.86,
          i % 3 === 0 ? C.jade : C.cream,
        );
        j.box(x - s * 0.25, 1.15, z, 0.31, 0.44, 4.94, C.gold);
        if (i % 2 === 0)
          d.box(x + s * 0.03, 3.13, z, 0.22, 1.52, 3.45, C.glass, 3);
      }
    }
    volute(j, d, 13.7, 4.68, -37.7, 2.64, C.gold);
    decal(j, p, -13.97, 3.42, -32.52, 4.71, 1.86, 0);
    interduct(j, [14.88, 7.01, -39.05], [14.91, 6.83, -60.2], 2.36, 1.6);
  });
  // 02→03. Two discharge cones terminate a transverse jacketed feed. Windows
  // between the conical bottoms preserve an early view of the roller lines.
  site("Trémie bifide", -166, (j, d, p) => {
    for (const [s, z] of [
      [1, -157],
      [-1, -172],
    ]) {
      // Recess only the starboard receiver to leave a service aisle behind the second pendulum.
      const x = s * 14.25 + (s > 0 ? 3.3 : 0);
      sideGallery(j, d, s, x + s * 0.9, 1.08, z + 5, 3, 4.0, C.jade);
      for (const off of [-2.64, 2.64]) {
        const zz = z + off;
        j.lathe(
          x,
          2.46,
          zz,
          [
            [0.72, 0],
            [0.73, 0.55],
            [2.19, 3.56],
            [2.24, 6.1],
            [2.37, 6.22],
            [2.37, 6.49],
            [1.82, 7.18],
            [0.87, 7.51],
          ],
          C.cream,
          22,
        );
        j.rod([x, 8.41, zz], [x, 8.75, zz], 2.28, C.gold, 2.28, 24);
        d.hose(
          [
            [x, 2.55, zz],
            [x, 1.18, zz],
            [x - s * 0.88, 0.7, zz],
            [x - s * 2.23, 0.63, zz],
          ],
          0.49,
          C.iron,
        );
      }
    }
    interduct(j, [-15.32, 10.13, -171.7], [18.0, 10.89, -163.4], 3.68, 2.37);
    decal(j, p, 17.15, 7.61, -151.99, 5.0, 1.89, 1);
    j.box(18.92, 10.87, -163.4, 3.69, 3.53, 4.54, C.jade);
    ribs(d, 18.92, 10.84, -161.07, 2.69, 2.07);
  });
  // 03→04. Keep the bridge portal open. An outboard sling magazine stacks
  // real pulley blocks between its two cantilever beams; no extra race roof.
  site("Magasin des palans", -300, (j, d, p) => {
    sideGallery(j, d, 1, 12.65, -1.52, -282, 5, 4.4, C.blue);
    for (const side of [-1, 1]) {
      const x = 16.05 + side * 2.9;
      chord(j, [x, 11.4, -288], [x, 12.8, -316], 1.47, 1.06, C.gold, C.iron);
      for (const z of [-289, -312]) {
        pier(j, x, z, 4.65, 1.56, 2.11);
        j.span([x, 4.6, z], [x, 12.6, z], 0.71, 1.14, C.iron);
      }
    }
    for (let i = 0; i < 4; i++) {
      const z = -290 - i * 5.7,
        h = 10.92 + i * 0.22,
        x = 16.1;
      j.box(x, h + 0.87, z, 6.87, 0.59, 1.03, C.iron);
      for (const dx of [-0.68, 0.68])
        d.rod([x + dx, 7.92, z], [x + dx, h + 0.74, z], 0.095, C.zinc);
      j.rod([x - 0.84, 7.7, z], [x + 0.84, 7.7, z], 0.86, C.gold, 0.86, 18);
      j.box(x, 6.82, z, 1.89, 1.22, 1.62, C.ink);
    }
    decal(j, p, 16.09, 6.7, -284.82, 4.95, 2.0, 2);
    // Head of the sling return on the blind side of the joint. The flange
    // faces upstream, making an identifiable machine at the end of the rail.
    const x = -13.22,
      y = 7.25,
      z = -304.2;
    pier(j, x, z, y - 2.43, 6.49, 6.64);
    for (const dx of [-2.68, 2.68])
      j.web(
        [
          [x + dx - 0.59, y - 2.42],
          [x + dx + 0.67, y - 2.42],
          [x + dx + 0.58, y + 0.31],
          [x + dx + 0.19, y + 1.32],
          [x + dx - 0.48, y + 0.31],
        ],
        z,
        4.98,
        C.jade,
        0.06,
      );
    j.rod([x, y, z - 2.1], [x, y, z + 2.1], 2.26, C.iron, 2.26, 28);
    for (const off of [-2.12, -1.21, -0.37, 0.61, 1.44, 2.26])
      j.rod(
        [x, y, z + off],
        [x, y, z + off + 0.13],
        off > 2 ? 2.71 : 2.41,
        off > 2 ? C.gold : C.zinc,
        off > 2 ? 2.71 : 2.41,
        28,
      );
    j.rod([x, y, z + 2.4], [x, y, z + 2.52], 1.66, C.jade, 1.43, 24);
    d.rod([x, y, z + 2.52], [x, y, z + 2.84], 0.58, C.ink, 0.58, 12);
    for (const off of [-1.15, 1.1])
      d.rod([x, y + 2.36, z + off], [14.8, 12.78, -313.6 + off], 0.12, C.iron);
    // Wires climb rapidly above the gallery; keep their lowest point outboard.
  });
  // 04→05. The laboratory vestibule stops before the original intake.
  // Full glazing on the outside of the turn, short louvers on the inside.
  site("Sas métrologique", -425, (j, d, p) => {
    sideGallery(j, d, -1, -12.32, 5.83, -415.0, 6, 2.9, C.jade);
    sideGallery(j, d, 1, 13.22, 6.11, -418.4, 4, 4.5, C.cream);
    for (const [i, z] of [-421.6, -428.8, -435.6].entries()) {
      const h = 15.6 + i * 0.33;
      for (const s of [-1, 1]) {
        j.web(
          [
            [s * 15, h + 1.3],
            [s * 15, h - 3.6],
            [s * 12.7, h - 3.6],
            [s * 10.55, h - 0.51],
            [s * 7.73, h - 0.31],
            [s * 7.73, h + 0.85],
          ],
          z,
          1.42,
          C.jade,
        );
      }
      j.box(0, h + 0.33, z, 23.5, 0.89, 1.42, C.cream);
      d.box(0, h - 0.14, z + 0.42, 15.4, 0.09, 0.19, light);
      if (i < 2) {
        for (const s of [-1, 1]) {
          const w = s < 0 ? 8.31 : 5.28,
            x = s * (13.1 - w / 2);
          j.box(x, h + 1.18, z - 3.59, w, 0.31, 7.29, C.blue);
          j.box(x - s * w * 0.5, h + 1.1, z - 3.59, 0.23, 0.64, 7.32, C.cream);
        }
      }
    }
    decal(j, p, -14.96, 10.05, -414.74, 4.7, 1.56, 3);
  });
  // 05→06. A closed filter house collects from the press and discharges
  // into paired cyclone cones. Successive baffles reveal the first die.
  site("Dépoussiérage", -600, (j, d, p) => {
    sideGallery(j, d, -1, -10.03, 7.11, -577.3, 8, 4.92, C.cream);
    for (const [i, z] of [-586, -596, -606].entries()) {
      const x = 14.63 + i * 0.35;
      pier(j, x, z, 5.1, 7.64, 8.6);
      j.box(x, 6.03, z, 8.18, 1.23, 8.97, C.ink);
      for (const k of [-1, 1]) {
        j.span(
          [x + k * 3.24, 6.2, z + 2.1],
          [x + k * 2.85, 16.6, z + 0.9],
          0.55,
          0.8,
          C.iron,
        );
      }
      j.lathe(
        x,
        6.43,
        z,
        [
          [0.67, 0],
          [0.9, 0.74],
          [0.93, 1.32],
          [3.34, 7.32],
          [3.41, 12.15],
          [3.63, 12.35],
          [3.63, 12.73],
          [2.78, 13.65],
          [1.31, 13.81],
          [1.21, 15.11],
        ],
        i === 1 ? C.blue : C.white,
        32,
      );
      for (const [h, r] of [
        [1.24, 0.98],
        [7.38, 3.43],
        [11.72, 3.45],
      ])
        j.rod([x, 6.43 + h, z], [x, 6.43 + h + 0.22, z], r, C.jade, r, 24);
      interduct(
        j,
        [x - 2.75, 17.43, z + 1.23],
        [x - 2.7, 17.86, z + 6.75],
        2.2,
        1.8,
      );
    }
    // Step the roof; two shafts of daylight remain between opaque bays.
    for (const [i, z] of [-586.9, -599.6, -611.7].entries()) {
      const h = 17.1 + i * 0.48;
      interduct(j, [-15.8, h, z + 1.43], [14.1, h + 1.9, z - 3.47], 4.2, 2.32);
      j.box(-13.88, h - 1.46, z, 6.69, 4.56, 5.84, C.jade);
      ribs(d, -13.86, h - 1.56, z + 2.99, 4.67, 2.07);
      if (i === 1) {
        j.box(-1.7, h + 0.08, z + 1.22, 10.24, 2.8, 0.39, C.cream);
        decal(j, p, -1.7, h + 0.1, z + 1.43, 9.72, 2.45, 4);
      }
    }
    for (const z of [-584, -603.7]) {
      j.rod([-10.57, 9.27, z], [-10.57, 9.27, z - 15.2], 0.5, C.jade, 0.5, 16);
    }
  });
  // Antechamber of the tension tower. The low blind side stops the raw
  // horizon; the open wheel bay lets the next ascending chain show through.
  site("Station de tension", -792, (j, d, p) => {
    sideGallery(j, d, 1, 10.17, 9.7, -765.5, 7, 5.44, C.jade);
    for (const [i, z] of [-780.6, -797.9].entries()) {
      const x = -14.4,
        h = 21.3 + i * 1.85;
      // Both old coplanar faces were at 10.83: the cream pier flickered
      // through its iron top. Land ONE shot-blasted bearing table on grout.
      const crown=10.83,soffit=crown-.43;
      j.box(x,(soffit+base)/2,z,6.64,soffit-base,8.39,0xb2b4a6,6);
      j.cast(x,crown-.215,z,6.95,.43,8.71,.084,0x647771,6);
      for (const dx of [-2.75, 2.75]) {
        j.span(
          [x + dx, 10.9, z + 2.47],
          [x + dx * 0.71, h + 0.99, z - 0.54],
          0.89,
          1.29,
          C.jade,
        );
      }
      j.rod([x - 2.51, h, z], [x + 2.51, h, z], 3.02, C.gold, 3.02, 32);
      for (const dx of [-2.58, 2.51]) {
        j.rod([x + dx, h, z], [x + dx + 0.16, h, z], 3.29, C.ink, 3.29, 32);
        d.rod(
          [x + dx - 0.025, h, z],
          [x + dx + 0.19, h, z],
          1.68,
          C.zinc,
          1.68,
          20,
        );
      }
      j.box(x, h + 3.43, z, 7.16, 0.49, 7.19, C.cream);
      j.box(x, 16.24, z + 2.6, 5.74, 3.14, 2.55, C.jade);
      decal(j, p, x, 16.24, z + 3.9, 5.24, 2.13, 5);
    }
    for (const x of [-15.74, -14.59, -13.44]) {
      d.rod([x, 24.28, -780.62], [x, 26.17, -797.99], 0.117, C.iron);
      d.rod([x, 18.32, -780.62], [x, 20.14, -797.99], 0.117, C.iron);
    }
  });
  // Peak overlook: deliberately NO new overhead member. The staggered
  // parapet clips the empty basin only below the eyeline, not the valley.
  site("Loge des évents", -969, (j, d, p) => {
    for (const [i, z] of [-951.7, -961.8, -971.1, -980.0].entries()) {
      const x = i % 2 === 0 ? 15.95 : 17.2,
        h = 30.0 - i * 0.44;
      for (const dx of [-3.1, 3.1]) pier(j, x + dx, z, h - 1.7, 1.52, 4.2);
      hood(j, x, h - 1.7, z, 8.83, 3.01, 9.29, i % 2 ? C.blue : C.jade);
      d.box(x, h + 1.47, z, 5.0, 0.17, 7.91, C.gold);
      if (i === 2) {
        j.lathe(
          x,
          h + 1.45,
          z,
          [
            [1.83, 0],
            [1.76, 1.38],
            [2.28, 1.62],
            [2.28, 1.92],
            [0.85, 2.25],
          ],
          C.white,
          20,
        );
        decal(j, p, x, h - 0.36, z + 4.71, 5.46, 1.77, 6);
      }
    }
  });
  // The skyline beyond the crest terminates in the dust recovery plant.
  // Silhouette-sized louvers, flared ducts and a connecting bridge rather
  // than the tiny bolts used on a foreground machine. Leave the lake-facing
  // wedge between the banks open. This remains visible across course folds.
  site("Batterie de récupération haute", -1008, (j, d, p) => {
    for (const [i, z] of [-991, -1004.4, -1018].entries()) {
      const x = 28.7 + i * 3.4,
        h = 31.2 + i * 2.26;
      for (const dx of [-4.2, 4.2]) pier(j, x + dx, z, h - 4.2, 1.85, 5.25);
      hood(j, x, h - 4.2, z, 11.26, 4.21, 10.37, C.jade);
      for (let k = 0; k < 4; k++) {
        const xx = x - 4.16 + k * 2.78;
        j.web(
          [
            [xx - 1.29, h],
            [xx + 1.28, h],
            [xx + 1.17, h + 4.19],
            [xx - 0.52, h + 5.65],
            [xx - 1.27, h + 5.65],
          ],
          z,
          8.52,
          k % 2 ? C.blue : C.cream,
        );
        ribs(d, xx, h + 2.25, z + 4.35, 1.77, 2.5);
      }
      j.box(x, h + 0.55, z + 4.55, 11.39, 0.52, 0.65, C.gold);
      if (i === 0) decal(j, p, x, h - 1.91, z + 5.22, 7.48, 2.38, 15);
    }
    chord(j, [21.3, 24.7, -978.5], [31.4, 28.3, -1004.6], 2.42, 3.15, C.iron);
    interduct(j, [21.3, 28.42, -978.5], [31.4, 31.92, -1004.6], 3.68, 1.89);
  });
  // Ink on the actual running surface (not a HUD route arrow). Split points
  // get broad chevrons; the narrow tip/reunion just has edge witness marks.
  function stencil(
    j: Jig,
    deck: string,
    station: number,
    w: number,
    color: number,
  ) {
    const d = DECK_SEGMENTS.find((d) => d.id === deck)!;
    const at = (x: number, dz: number): P => {
      const z = station + dz,
        t = (d.zStart - z) / (d.zStart - d.zEnd);
      return [deckCenterAt(d, z) + x, mix(d.yStart, d.yEnd, t) + 0.055, z];
    };
    for (const k of [-1, 1]) {
      const q: [P, P, P, P] = [
        at(0, -0.85),
        at(k * w * 0.5, 0.22),
        at(k * w * 0.5, 0.65),
        at(0, -0.39),
      ];
      if (k > 0) q.reverse();
      j.quad(...q, color);
    }
  }
  site("Aiguillage M6", -680, (j, d, p) => {
    // Physical station board mounted BESIDE the feeder. The belt and pressed
    // die retain their original close view into the lower well.
    for (const [z, x, y, id] of [
      [-661, -7.35, 12.48, 8],
      [-689, -10.46, 12.83, 9],
    ]) {
      pier(j, x, z, y - 1.24, 1.23, 1.68);
      hood(j, x, y - 1.23, z, 4.15, 2.26, 1.21, C.jade);
      decal(j, p, x, y - 0.12, z + 0.65, 3.85, 1.46, id);
    }
    for (const [id, z] of [
      ["s6_belt_pick", -666],
      ["s6_belt_divert", -679],
      ["s6_belt_nose", -690],
    ] as const)
      stencil(d, id, z, 2.38, C.gold);
  });
  site("Chaîne du palonnier", -889, (j, d, p) => {
    // Forked carrier under the CENTRAL chain only: nothing suspended into
    // either accessible flank. A slot at the slip joint stays genuinely open.
    for (const id of ["s7_crown_pickup", "s7_crown_lip", "s7_crown_catch"]) {
      const e = DECK_SEGMENTS.find((d) => d.id === id)!;
      for (const k of [-1, 1]) {
        const x = k * (e.width * 0.5 - 0.31);
        j.span(
          [x, e.yStart - 0.74, e.zStart],
          [x, e.yEnd - 0.74, e.zEnd],
          0.38,
          0.58,
          C.gold,
        );
        chord(
          j,
          [x * 0.82, e.yStart - 1.88, e.zStart - 0.07],
          [x * 0.82, e.yEnd - 1.88, e.zEnd + 0.07],
          0.96,
          0.36,
          C.iron,
        );
      }
      for (const q of [0.17, 0.77])
        stencil(d, id, mix(e.zStart, e.zEnd, q), e.width * 0.62, C.gold);
    }
    for (const [z, y] of [
      [-877.8, 24.02],
      [-896.8, 27.37],
    ]) {
      // Fixed swivel carrier on the central spine, no long pillars in the views.
      pier(j, 0, z, y - 2.22, 1.2, 1.72);
      j.rod([-1.51, y - 1.39, z], [1.51, y - 1.39, z], 0.64, C.gold, 0.64, 18);
      j.rod([-1.6, y - 1.39, z], [1.6, y - 1.39, z], 0.28, C.ink, 0.28, 16);
    }
    const label = (s: number, z: number, y: number, idx: number) => {
      const x = s * 10.62;
      j.span([x, y - 4.4, z], [x, y + 1, z], 0.47, 0.64, C.jade);
      j.box(x, y, z, 4.6, 2.0, 0.49, C.ink);
      decal(j, p, x, y, z + 0.27, 4.42, 1.79, idx);
    };
    label(1, -852.2, 20.71, 10);
    label(-1, -885.7, 27.9, 11);
    // The two slip-joint noses are high-visibility physical end bearings.
    for (const [z, y] of [
      [-891.75, 27.54],
      [-895.67, 27.52],
    ]) {
      j.rod([-1.82, y - 0.32, z], [1.82, y - 0.32, z], 0.31, C.gold, 0.31, 20);
    }
  });
  site("Ciseaux du quai postal", -1148, (j, d, p) => {
    // A lined excavation, rather than a second road above empty terrain. The
    // two side walls remain open to the sky until the upper bed crosses it.
    for (const [id, sgn, bays] of [
      ["s8_mail_pickup", -1, 2],
      ["s8_mail_in", -1, 3],
      ["s9_mail_out", 1, 3],
      ["s9_mail_release", 1, 2],
    ] as const) {
      const e = DECK_SEGMENTS.find((d) => d.id === id)!;
      for (let k = 0; k < bays; k++) {
        const a = k / bays,
          b = (k + 1) / bays,
          za = mix(e.zStart, e.zEnd, a),
          zb = mix(e.zStart, e.zEnd, b),
          ya = mix(e.yStart, e.yEnd, a),
          yb = mix(e.yStart, e.yEnd, b);
        const v = e.xCenter + sgn * (e.width * 0.5 + 0.98);
        j.box(
          v,
          (base + 3.24) * 0.5,
          (za + zb) / 2,
          0.73,
          3.24 - base,
          za - zb + 0.07,
          C.cream,
        );
        j.span(
          [v, Math.max(ya + 0.5, 3.34), za],
          [v, Math.max(yb + 0.5, 3.34), zb],
          0.93,
          0.31,
          C.jade,
        );
        d.span(
          [v - sgn * 0.39, ya + 0.57, za],
          [v - sgn * 0.39, yb + 0.57, zb],
          0.12,
          0.23,
          C.gold,
        );
        // Separate cheek on the inner side only where beds are far apart in y.
        if (e.hasLeftRail && e.hasRightRail) {
          const x = e.xCenter - sgn * (e.width * 0.5 + 0.14);
          j.box(
            x,
            (base + 1.81) / 2,
            (za + zb) / 2,
            0.27,
            1.81 - base,
            za - zb + 0.04,
            C.iron,
          );
          d.span(
            [x + sgn * 0.16, ya + 1.56, za],
            [x + sgn * 0.16, yb + 1.56, zb],
            0.1,
            0.14,
            light,
          );
        }
      }
    }
    // The first inspection from BELOW exposed a forest of unrelated piers.
    // Line the crossing with a real, skew cable vault. Recessed side windows
    // look *into the trunking* rather than onto the underside of another road.
    const mail = DECK_SEGMENTS.find((e) => e.id === "s8_mail_cross")!;
    for (const side of [-1, 1]) {
      const at = (z: number, y: number, off = 0): P => [
        deckCenterAt(mail, z) + side * (2.84 + off),
        y,
        z,
      ];
      function panel(
        g: Jig,
        a: number,
        b: number,
        low: number,
        high: number,
        off: number,
        c: number,
      ) {
        const q: [P, P, P, P] = [
          at(a, low, off),
          at(b, low, off),
          at(b, high, off),
          at(a, high, off),
        ];
        if (side > 0) q.reverse();
        g.quad(...q, c);
      }
      for (let i = 0; i < 5; i++) {
        const a = mail.zStart - 4.2 * i,
          b = a - 4.2,
          port = side > 0 ? i % 2 === 0 : i === 3;
        panel(j, a, b, -6.35, -3.68, 0, C.iron);
        panel(j, a, b, -3.68, -3.4, 0, C.gold);
        panel(j, a, b, -3.4, -2.96, 0, C.cream);
        if (!port) panel(j, a, b, -2.96, -0.93, 0, i % 2 ? C.jade : C.blue);
        else {
          panel(j, a + 0.08, b - 0.08, -3.2, -0.54, 1.14, C.ink);
          for (const [y, r] of [
            [-2.49, 0.28],
            [-1.68, 0.18],
          ]) {
            d.rod(at(a, y, 0.71), at(b, y, 0.71), r, C.zinc, r, 14);
            for (const z of [a - 0.58, b + 0.58])
              d.rod(
                at(z, y, 0.71),
                at(z - 0.14, y, 0.71),
                r + 0.064,
                C.gold,
                r + 0.064,
                14,
              );
          }
          for (const z of [a, b]) {
            j.span(at(z, -3.24, 0), at(z, -0.64, 0), 0.34, 0.44, C.iron);
          }
        }
        panel(j, a, b, -0.93, 0.02, 0, C.cream);
        panel(j, a, b, -0.15, -0.02, -0.036, light);
        j.span(at(a, -0.04, 0.2), at(b, -0.04, 0.2), 0.74, 0.23, C.jade);
        if (!port) {
          d.span(
            at(a - 0.26, -2.94, -0.085),
            at(a - 0.26, -1.13, -0.085),
            0.13,
            0.13,
            C.zinc,
          );
        }
      }
    }
    // Ribbed carrying soffit: no piers in the mail line. The splayed beams
    // land on bank abutments, retaining 5.6 m clear at the intersection.
    const b = DECK_SEGMENTS.find((d) => d.id === "s8_dispatch_bridge")!;
    for (let i = 0; i < 7; i++) {
      const a = b.zStart - 3 * i,
        t = a - 3,
        xa = deckCenterAt(b, a),
        xb = deckCenterAt(b, t),
        y = 0.98;
      j.quad(
        [xa - 5.38, y, a],
        [xb - 5.38, y, t],
        [xb + 5.38, y, t],
        [xa + 5.38, y, a],
        C.cream,
      );
      j.box(xa, y - 0.15, a, 10.76, 0.32, 0.37, C.iron);
      for (const s of [-1, 1]) {
        j.span(
          [xa + s * 5.31, 1.41, a],
          [xb + s * 5.31, 1.41, t],
          0.29,
          0.85,
          i % 2 ? C.jade : C.gold,
        );
      }
      if (i % 2 === 1) d.box(xa, y - 0.339, a, 6.6, 0.09, 0.2, light);
    }
    for (const [z, x] of [
      [-1139.4, 3.4],
      [-1159.6, -3.4],
    ]) {
      for (const s of [-1, 1]) {
        const xx = x + s * 3.39;
        pier(j, xx, z, 1.15, 0.96, 1.5);
        j.box(xx, 1.35, z, 1.34, 0.48, 1.7, C.ink);
      }
    }
    // A stepped dispatch office on one bank, the exposed inspection stair on
    // the opposite bank: shutters mask raw ground, windows frame the bridge.
    sideGallery(j, d, -1, -10.02, 1.66, -1131.4, 6, 5.24, C.jade);
    sideGallery(j, d, 1, 10.48, -4.9, -1141, 6, 5.34, C.blue);
    for (const [z, x, y, w, idx] of [
      [-1109.7, -8, 7.91, 5.44, 12],
      [-1127.9, 8.97, 5.77, 4.53, 13],
      [-1164.4, 10.65, 0.23, 4.43, 14],
    ]) {
      pier(j, x, z, y - 0.68, 1.2, 1.42);
      j.box(x, y + 0.27, z, w + 0.26, 2.46, 0.56, C.jade);
      decal(j, p, x, y + 0.27, z + 0.3, w, 2.12, idx);
    }
    for (const [id, z] of [
      ["s8_mail_pickup", -1122],
      ["s8_mail_in", -1134],
      ["s8_mail_cross", -1145],
      ["s8_mail_cross", -1153],
      ["s9_mail_out", -1168],
      ["s9_mail_release", -1176],
    ] as const)
      stencil(d, id, z, 3.35, C.gold);
  });
  return (z: number, eye: T.Vector3, survey=false) => {
    for (const s of slots)
      s.mesh.visible = survey ||
        Math.abs(s.z - z) < s.range ||
        eye.distanceToSquared(s.center) < s.reach;
  };
}
