import * as T from "three";
import { WORKS } from "../../src/config/shiftWorks";
import { courseYaw, coursePoint } from "../../src/config/courseSpace";
import { DECK_SEGMENTS } from "../../src/config/courseData";
// Intersection of installed triangles (including normally culled scenery) with
// the *interior* of work/structure volumes. Deck/foundation contact is intended.
export function gouges(world: any, wide: boolean) {
  const result: any[] = [];
  world.root.updateMatrixWorld(true);
  const targets = [
    "sertisseuse_04",
    "D7_sertir",
    "V6_bielle",
    "D7_bielle",
    "F9_affranchir",
    "D7_affranchir",
  ];
  const meshes: any[] = [];
  for (const child of world.root.children) {
    if (
      child.userData.horizon ||
      targets.some((id) => child.name.endsWith("• " + id)) ||
      child.name.endsWith(" / silhouette")
    )
      continue;
    child.traverse((o: any) => {
      if (!o.isMesh) return;
      const g = o.geometry;
      if (!g.boundingBox) g.computeBoundingBox();
      const emit = (matrix: T.Matrix4) =>
        meshes.push({
          o,
          matrix,
          name: child.name || o.name || o.material?.name || "Lot statique",
          bounds: g.boundingBox.clone().applyMatrix4(matrix),
        });
      if (o.isInstancedMesh)
        for (let i = 0; i < o.count; i++) {
          const mat = new T.Matrix4();
          o.getMatrixAt(i, mat);
          emit(mat.premultiply(o.matrixWorld));
        }
      else emit(o.matrixWorld);
    });
  }
  const vec = (x: number, y: number, z: number) => new T.Vector3(x, y, z),
    tri = new T.Triangle(),
    mat = new T.Matrix4();
  for (const id of targets) {
    const m = WORKS.find((o) => o.id === id)!,
      hammer = m.kind === "hammer";
    const stations = wide
      ? id.includes("affranchir")
        ? [1251.25, 1259.6, 1260.3, 1261, 1262, 1263]
        : id.includes("bielle")
          ? [146, 147.1, 153.9, 154.8, 155.6, 156.7, 157.2, 158.9, 160.5]
          : [409.7, 411.1, 412.7]
      : [-m.z];
    for (const s of stations) {
      const deck = DECK_SEGMENTS.find((d) => d.id === m.bed)!,
        y =
          deck.yStart +
          ((-s - deck.zStart) / (deck.zEnd - deck.zStart)) *
            (deck.yEnd - deck.yStart);
      const fw = new T.Matrix4()
        .makeRotationY(courseYaw(-s))
        .setPosition(coursePoint(vec(0, 0, 0), 0, y, -s));
      const inv = fw.clone().invert(),
        parts: any[] = [];
      const box = (
        part: string,
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
      ) => {
        const b = new T.Box3(
          vec(x - w / 2, y - h / 2, z - d / 2),
          vec(x + w / 2, y + h / 2, z + d / 2),
        );
        parts.push({ part, b, w: b.clone().applyMatrix4(fw), hits: new Map() });
      };
      // The entire swept head incl. chucks/hangers, not its position at one
      // time. Above the survey paint; the press is allowed to meet its bed.
      const sweep = hammer ? Math.abs(Math.sin(m.angle!)) * m.travel : 0;
      const h = hammer ? m.travel + m.h * 0.5 + 0.34 : m.travel + m.h + 0.26;
      box(
        "course",
        m.x,
        (0.075 + h) / 2,
        0,
        m.w + 2 * sweep + 0.05,
        h - 0.075,
        m.d + 0.18,
      );
      for (const sign of [-1, 1]) {
        const depth = hammer ? 1.41 : 1.58,
          top = hammer ? 5.4 : 7.9;
        box(
          "massif",
          m.anchor,
          (-10.32 - y) / 2,
          depth * sign,
          1.99,
          y + 10.32,
          2.08,
        );
        box("montant", m.anchor, top * 0.5, depth * sign, 1.36, top, 1.42);
        const a = m.anchor + m.side * 0.8,
          b = m.x - m.side * (hammer ? 0.72 : 2.57);
        box(
          "console",
          (a + b) / 2,
          hammer ? 4.42 : 7.48,
          sign * (hammer ? 1.01 : 1.32),
          Math.abs(b - a),
          hammer ? 2.3 : 1.84,
          hammer ? 0.51 : 0.67,
        );
      }
      box(
        "centrale",
        m.anchor + m.side * (hammer ? 1.35 : 1.14),
        1.16,
        hammer ? -0.52 : -1.23,
        2.15,
        2.35,
        2.4,
      );
      box(
        "émail",
        hammer ? (2 * m.anchor + m.x) / 3 : m.x,
        hammer ? 5.4 : 7.54,
        1.75,
        hammer ? 2.81 : 4.2,
        hammer ? 1.12 : 1.64,
        0.42,
      );
      for (const { o, matrix, name, bounds } of meshes) {
        const active = parts.filter((p) => p.w.intersectsBox(bounds));
        if (!active.length) continue;
        const g = o.geometry,
          pos = g.attributes.position,
          idx = g.index;
        mat.multiplyMatrices(inv, matrix);
        for (let i = 0, n = idx ? idx.count : pos.count; i < n; i += 3) {
          const vertex = (v: T.Vector3, j: number) =>
            v
              .fromBufferAttribute(pos, idx ? idx.getX(i + j) : i + j)
              .applyMatrix4(mat);
          vertex(tri.a, 0);
          vertex(tri.b, 1);
          vertex(tri.c, 2);
          for (const p of active)
            if (p.b.intersectsTriangle(tri))
              p.hits.set(name, (p.hits.get(name) || 0) + 1);
        }
      }
      result.push({
        id,
        s,
        y,
        volumes: parts.length,
        parts: parts
          .filter((p) => p.hits.size)
          .map((p) => [p.part, Object.fromEntries(p.hits)]),
      });
    }
  }
  return result;
}
