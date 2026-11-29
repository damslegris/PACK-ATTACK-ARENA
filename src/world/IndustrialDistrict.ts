import * as THREE from 'three';
import { ArchitectureMesh, PlantMaterials, box, member, round } from './ProcessingArchitecture';

const grade = -10.5;
const cladding = new THREE.MeshStandardMaterial({ color: 0x9fa9aa, roughness: 0.7 });
const steel = new THREE.MeshStandardMaterial({ color: 0x50696b, roughness: 0.61, metalness: 0.28 });
const glazing = new THREE.MeshStandardMaterial({ color: 0x3c5c69, roughness: 0.28, metalness: 0.3 });
const distant = new THREE.MeshStandardMaterial({ color: 0x81959d, roughness: 0.92 });

function loadingSheds(emit: ArchitectureMesh, x: number, z: number, scale: number) {
  const width = 24 * scale;
  const height = 11 * scale;
  const bays = 4;
  emit(new THREE.BoxGeometry(width, height, 52 * scale), cladding, [x, grade + height / 2, z], false);
  for (let i = 0; i < bays; i++) {
    const at = z + (i - 1.5) * 13 * scale;
    const ridge = new THREE.Shape()
      .moveTo(-6.5 * scale, 0)
      .lineTo(5.2 * scale, 4.9 * scale)
      .lineTo(6.5 * scale, 0)
      .closePath();
    const roof = new THREE.ExtrudeGeometry(ridge, { depth: width + scale, bevelEnabled: false });
    roof.translate(0, 0, -(width + scale) / 2);
    roof.rotateY(Math.PI / 2);
    emit(roof, steel, [x, grade + height, at], false);
    emit(new THREE.BoxGeometry(width * 0.9, 2.75 * scale, 0.11), glazing,
      [x, grade + height + 1.8 * scale, at - 5.08 * scale], false);
  }
}

function siloYard(emit: ArchitectureMesh, x: number, z: number, scale: number, mirrored: boolean) {
  const radii = [5.4, 4.6, 6.1];
  const heights = [26, 21, 32];
  const side = mirrored ? -1 : 1;
  for (let i = 0; i < radii.length; i++) {
    const xx = x + side * (i % 2) * 12 * scale;
    const zz = z + (i - 1) * 14 * scale;
    const r = radii[i] * scale;
    const h = heights[i] * scale;
    round(emit, cladding, [xx, grade + h / 2, zz], r, h, 'y');
    round(emit, steel, [xx, grade + h + 0.9 * scale, zz], r + 0.15, 1.8 * scale, 'y', r * 0.71);
    round(emit, steel, [xx, grade + h - 1.45 * scale, zz], r + 0.15, 0.66 * scale, 'y');
    round(emit, distant, [xx, grade + h + 2.7 * scale, zz], r * 0.27, 1.9 * scale, 'y');
    member(emit, steel, [xx, grade + h + 2.8 * scale, zz], [x + side * 18 * scale, grade + 20 * scale, zz], 1.05 * scale);
  }
  member(emit, steel, [x + side * 18 * scale, grade + 20 * scale, z - 19 * scale],
    [x + side * 18 * scale, grade + 20 * scale, z + 19 * scale], 2.1 * scale, 2.4 * scale);
}

function stack(emit: ArchitectureMesh, x: number, z: number, h: number, radius: number) {
  emit(new THREE.CylinderGeometry(radius * 0.72, radius, h, 14), distant, [x, grade + h * 0.5, z], false);
  emit(new THREE.CylinderGeometry(radius * 0.76, radius * 0.73, h * 0.035, 14), steel,
    [x, grade + h * 0.989, z], false);
}

function serviceYards(emit: ArchitectureMesh, m: PlantMaterials) {
  const apron = new THREE.MeshStandardMaterial({ color: 0xa3a69a, roughness: 0.91 });
  const bitumen = new THREE.MeshStandardMaterial({ color: 0x464e50, roughness: 0.96 });
  const paint = new THREE.MeshStandardMaterial({ color: 0xbcc5be, roughness: 0.80 });
  const curbs = new THREE.MeshStandardMaterial({ color: 0xbcc0b4, roughness: 0.89 });
  function surface(material: THREE.Material, x: number, y: number, z: number, width: number, length: number, yaw = 0) {
    const geo = new THREE.PlaneGeometry(width, length).rotateX(-Math.PI / 2).rotateY(yaw);
    emit(geo, material, [x, grade + y, z], false);
  }

  // Lower-level transport loop. Two diagonals follow the yards on each bank
  // so the descent looks down onto circulation and loading aprons.
  for (const [x0, z0, x1, z1] of [
    [25, -1010, 68, -1165], [68, -1165, 53, -1252],
    [-30, -1006, -76, -1136], [-76, -1136, -38, -1273],
    [68, -1165, -76, -1136],
  ]) {
    const x = (x0 + x1) / 2;
    const z = (z0 + z1) / 2;
    const length = Math.hypot(x1 - x0, z1 - z0);
    const yaw = Math.atan2(x1 - x0, z1 - z0);
    surface(curbs, x, 0.027, z, 9.8, length + 3.5, yaw);
    surface(bitumen, x, 0.046, z, 8.5, length + 2, yaw);
    for (let i = 6; i < length - 3; i += 10) {
      const t = i / length;
      surface(paint, THREE.MathUtils.lerp(x0, x1, t), 0.053, THREE.MathUtils.lerp(z0, z1, t), 0.19, 4, yaw);
    }
  }

  for (const [x, z, width, depth] of [
    [31.5, -1039, 10, 32], [56, -1107, 20, 34], [-63, -1106, 12, 27],
    [-40, -1191, 18, 34], [48, -1206, 16, 40],
  ]) {
    surface(apron, x, 0.018, z, width, depth);
    for (let i = -1; i <= 1; i++) {
      const edgeZ = z + i * depth / 3;
      surface(paint, x, 0.027, edgeZ, width * 0.87, 0.17);
      surface(paint, x + width * 0.39, 0.027, edgeZ - 2.5, 0.16, 5);
    }
    // Lower loading buffers are aligned on the apron. All sit beneath the
    // race track and serve as depth cues at a known human/equipment scale.
    for (const offset of [-0.21, 0.20]) {
      box(emit, m.structure, [3.0, 2.0, 5.8], [x + offset * width, grade + 1.05, z + depth * 0.26], 0.07);
      box(emit, m.alloy, [3.08, 0.24, 5.95], [x + offset * width, grade + 2.12, z + depth * 0.26], 0.06);
    }
  }
}

export function buildIndustrialDistrict(emit: ArchitectureMesh, m: PlantMaterials) {
  serviceYards(emit, m);

  // The midground changes use along the course. Loading sheds and silos occupy
  // separate yards linked by equipment at the same elevation as their roofs.
  for (const [x, z, scale] of [
    [-69, -21, 1.10], [62, -191, 1.0], [-52, -311, 1.0], [76, -454, 0.95],
    [-67, -661, 1.20], [56, -849, 1.20], [-69, -1320, 1.18], [71, -1417, 1.20],
  ]) {
    loadingSheds(emit, x, z, scale);
  }
  for (const [x, z, scale] of [
    [57, -72, 1.10], [-56, -172, 0.9], [60, -373, 1.0], [-58, -509, 1.10],
    [59, -708, 1.2], [-70, -807, 1.15], [-65, -912, 1.10], [74, -1310, 1.05],
  ]) {
    siloYard(emit, x, z, scale, x < 0);
  }

  // Warehouse terraces and utilities recede into haze. Keep the high skyline
  // behind the descent low enough that the plume stacks, towers and bridge read.
  for (const side of [-1, 1]) {
    for (const [i, z] of [75, -126, -279, -515, -726, -889, -1104, -1280, -1490].entries()) {
      const x = side * (137 + (i % 3) * 28);
      loadingSheds(emit, x + side * 30, z - 26, 1.55);
      const scale = 1.45 + (i % 2) * 0.29;
      siloYard(emit, x, z + 26, scale, side < 0);
      if (i % 3 !== 0) {
        stack(emit, x + side * 54, z + 12, 57 + (i % 4) * 7, 2.85);
        stack(emit, x + side * 65, z - 2, 49 + (i % 4) * 6, 2.3);
      }
    }
  }

  // Two perimeter transfer gantries put a horizontal focus behind the arena
  // without filling the downhill vanishing point with uniformly spaced towers.
  for (const [z, y, x] of [[-1460, 16, 19], [-1524, 23, -35]]) {
    for (const side of [-1, 1]) {
      box(emit, m.concrete, [5.4, y - grade, 7.4], [x + side * 32, (y + grade) / 2, z]);
      member(emit, steel, [x + side * 32, y - 10, z], [x + side * 18, y, z], 1.35);
    }
    box(emit, steel, [70, 2.2, 5.2], [x, y, z], 0.05);
    box(emit, distant, [67, 0.55, 5.6], [x, y + 1.2, z]);
  }
}
