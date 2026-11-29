import * as THREE from 'three';
import { ArchitectureMesh, PlantMaterials, box, member } from './ProcessingArchitecture';

type Point = [number, number, number];

function slab(emit: ArchitectureMesh, material: THREE.Material, outline: Point[], thickness: number) {
  const geometry = new THREE.BufferGeometry();
  const positions: number[] = [];
  for (const depth of [0, thickness]) for (const [x, y, z] of outline) positions.push(x, y - depth, z);
  const faces: number[] = [];
  const n = outline.length;
  for (let i = 1; i < n - 1; i++) faces.push(0, i, i + 1, n, n + i + 1, n + i);
  for (let a = 0; a < n; a++) {
    const b = (a + 1) % n;
    faces.push(a, b + n, b, a, a + n, b + n);
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(faces);
  const flat = geometry.toNonIndexed();
  geometry.dispose();
  flat.computeVertexNormals();
  emit(flat, material, [0, 0, 0]);
}

function pipe(emit: ArchitectureMesh, material: THREE.Material, knots: Point[], radius: number) {
  const start = new THREE.Vector3(...knots[0]);
  const path = new THREE.CatmullRomCurve3(knots.map(knot => new THREE.Vector3(...knot).sub(start)));
  emit(new THREE.TubeGeometry(path, (knots.length - 1) * 6, radius, 14, false), material, knots[0]);
}

function guardrail(emit: ArchitectureMesh, m: PlantMaterials, a: Point, b: Point) {
  const lifted = ([x, y, z]: Point, dy: number): Point => [x, y + dy, z];
  member(emit, m.alloy, lifted(a, 1.03), lifted(b, 1.03), 0.088, 0.09);
  member(emit, m.alloy, lifted(a, 0.54), lifted(b, 0.54), 0.059, 0.065);
  const length = Math.hypot(a[0] - b[0], a[2] - b[2]);
  const count = Math.max(1, Math.round(length / 3.5));
  const point = new THREE.Vector3(...a);
  const end = new THREE.Vector3(...b);
  for (let i = 0; i <= count; i++) {
    const pos = point.clone().lerp(end, i / count);
    box(emit, m.structure, [0.115, 1.06, 0.114], [pos.x, pos.y + 0.53, pos.z]);
  }
}

export function populateDescentTerraces(emit: ArchitectureMesh, m: PlantMaterials) {
  // A stepped maintenance court follows the racing grade on the east side.
  // The track's guardrail is the near horizontal datum, with two lower working
  // levels, not simply another ground plane behind it.
  const z0 = -1035;
  const z1 = -1097;
  const upper: Point[] = [[17.3, 10.1, z0], [38.6, 10.1, z0 - 5], [42.8, 3.45, z1], [19.4, 3.45, z1]];
  const lower: Point[] = [[41.5, 2.8, z0 + 3], [64.1, 2.8, z0 - 0.4], [61.9, -4.8, z1 - 7], [45.2, -4.8, z1 - 2]];
  slab(emit, m.concrete, upper, 1.18);
  slab(emit, m.concreteWarm, lower, 1.28);
  guardrail(emit, m, upper[0], upper[3]);
  guardrail(emit, m, upper[1], upper[2]);
  guardrail(emit, m, lower[1], lower[2]);

  for (const t of [0.12, 0.31, 0.50, 0.69, 0.88]) {
    const z = THREE.MathUtils.lerp(z0, z1, t);
    const y = THREE.MathUtils.lerp(10.1, 3.45, t);
    const x = THREE.MathUtils.lerp(17.3, 19.4, t);
    box(emit, m.concrete, [24.2, 1.0, 2.0], [x + 10.7, y - 1.19, z], 0.085);
    box(emit, m.concreteWarm, [2.82, 1.08, 3.4], [x + 1.96, -9.92, z], 0.13);
    member(emit, m.cladding, [x + 1.95, -9.5, z], [x + 6.7, y - 1.68, z], 1.36, 1.1);
    member(emit, m.structure, [x + 19.4, -10.1, z], [x + 19.1, y - 1.3, z], 1.16, 1.4);
    box(emit, m.structure, [4.0, 2.3, 4.7], [x + 16.5, y + 1.10, z], 0.14);
    box(emit, m.cladding, [4.13, 0.14, 4.85], [x + 16.5, y + 2.28, z], 0.04);
    for (let i = 0; i < 4; i++) {
      box(emit, m.alloy, [0.12, 0.11, 3.42], [x + 14.44, y + 0.82 + 0.25 * i, z]);
    }
  }
  for (const offset of [0, 2.1]) {
    const conduit: Point[] = [[25 + offset, 6.9, -1037], [28 + offset, 7.0, -1052],
      [32 + offset, 4.0, -1076], [34 + offset, 2.2, -1097], [37.5 + offset, 1.6, -1111]];
    pipe(emit, offset === 0 ? m.alloy : m.enamel, conduit, 0.58);
    for (const [x, y, z] of conduit.slice(1, -1)) {
      const collar = new THREE.CylinderGeometry(0.73, 0.73, 0.27, 20).rotateX(Math.PI * 0.5);
      emit(collar, m.structure, [x, y, z]);
    }
  }

  // A utility crossing passes under the racing deck, connecting the court
  // to the receiving hall without touching the race envelope.
  member(emit, m.structure, [-26.5, 2.5, -1078.5], [24.5, 4.7, -1072], 3.8, 2.7);
  member(emit, m.cladding, [-26.5, 3.55, -1078.5], [24.5, 5.75, -1072], 3.65, 0.82);
  for (const x of [-19.9, 20.2]) {
    member(emit, m.concrete, [x, -10.3, -1075.1], [x, 3.32, -1075.1], 2.6, 3.3);
    box(emit, m.structure, [3.01, 0.24, 4.04], [x, 3.42, -1075.1], 0.06);
  }
}
