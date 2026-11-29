import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const axial = Math.PI / 2;
const radius = 3.06;
const rotorHeight = 3.56;
const paint = new THREE.MeshPhysicalMaterial({
  color: 0xe2b918, metalness: 0.36, roughness: 0.31, clearcoat: 0.42, clearcoatRoughness: 0.25,
});
const steel = new THREE.MeshStandardMaterial({ color: 0x313b3a, roughness: 0.48, metalness: 0.61 });
const machined = new THREE.MeshPhysicalMaterial({ color: 0xa1afa9, roughness: 0.35, metalness: 0.85, anisotropy: 0.46 });
const rubber = new THREE.MeshStandardMaterial({ color: 0x121715, roughness: 0.84 });
const bladeFinish = new THREE.MeshPhysicalMaterial({
  color: 0x007558, metalness: 0.39, roughness: 0.33, clearcoat: 0.52, clearcoatRoughness: 0.25,
});

function ring(points: [number, number][], from = 0, arc = Math.PI * 2) {
  return new THREE.LatheGeometry(points.map(([r, z]) => new THREE.Vector2(r, z)), 56, from, arc).rotateX(axial);
}

function cylinder(radius: number, depth: number, sides = 20) {
  return new THREE.CylinderGeometry(radius, radius, depth, sides).rotateX(axial);
}

// Rounded 3D aerofoil sections twist from the hub to the tip. Both sides and
// narrow edges are modeled so the blades read from oblique camera angles.
function blade() {
  const positions: number[] = [];
  const indexes: number[] = [];
  const sections = 12;
  const around = 14;
  for (let i = 0; i <= sections; i++) {
    const span = i / sections;
    const len = 0.74 + span * 2.24;
    const chord = 0.59 + 0.29 * Math.sin(span * Math.PI * 0.84) - 0.18 * span;
    const twist = 0.83 - span * 0.54;
    for (let j = 0; j < around; j++) {
      const theta = j * Math.PI * 2 / around;
      const curve = Math.cos(theta);
      const width = chord * curve * 0.5;
      const thickness = Math.sin(theta) * (0.085 - 0.035 * span) * (0.86 - 0.29 * curve);
      const sweep = 0.47 * span ** 1.7;
      positions.push(len, sweep + Math.cos(twist) * width - Math.sin(twist) * thickness,
        Math.sin(twist) * width + Math.cos(twist) * thickness + 0.13 * span ** 2);
    }
  }

  for (let i = 0; i < sections; i++) {
    for (let j = 0; j < around; j++) {
      const a = i * around + j;
      const b = i * around + (j + 1) % around;
      indexes.push(a, b, b + around, a, b + around, a + around);
    }
  }
  const last = sections * around;
  for (let j = 1; j < around - 1; j++) {
    indexes.push(0, j + 1, j, last, last + j, last + j + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indexes);
  geo.computeVertexNormals();
  const uv = new Float32Array(positions.length / 3 * 2);
  for (let i = 0; i < uv.length / 2; i++) {
    uv[i * 2] = Math.floor(i / around) / sections;
    uv[i * 2 + 1] = (i % around) / around;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

class Assembly {
  private readonly parts = new Map<THREE.Material, THREE.BufferGeometry[]>();

  place(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) {
    geometry.translate(x, y, z);
    const normalized = geometry.index ? geometry.toNonIndexed() : geometry;
    if (normalized !== geometry) geometry.dispose();
    const batch = this.parts.get(material) ?? [];
    batch.push(normalized);
    this.parts.set(material, batch);
  }

  finish(parent: THREE.Group) {
    for (const [material, batch] of this.parts) {
      const geometry = mergeGeometries(batch);
      for (const part of batch) part.dispose();
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
    }
  }
}

export function buildExtractionTurbine(): THREE.Group {
  const fan = new THREE.Group();
  const rotor = new THREE.Group();
  rotor.name = 'Pivot_Rotor';
  rotor.position.y = rotorHeight;
  fan.add(rotor);

  const fixed = new Assembly();
  fixed.place(ring([
    [radius, -0.63], [radius, 0.43], [3.13, 0.55], [3.29, 0.55], [3.38, 0.41],
    [3.38, -0.62], [3.30, -0.75], [3.15, -0.75], [radius, -0.63],
  ].reverse() as [number, number][]), steel, 0, rotorHeight, 0);
  fixed.place(ring([[3.27, 0.49], [3.26, 0.565], [3.12, 0.56], [3.06, 0.43]]),
    rubber, 0, rotorHeight, 0);
  fixed.place(ring([[3.12, -0.69], [3.27, -0.76], [3.32, -0.69], [3.32, -0.65]]),
    machined, 0, rotorHeight, 0);
  for (let i = 0; i < 8; i++) {
    const span = Math.PI / 4;
    const angle = i * span;
    fixed.place(ring([[3.37, -0.70], [3.43, -0.58], [3.43, 0.43],
      [3.38, 0.53], [3.20, 0.53]], angle + 0.019, span - 0.038), paint, 0, rotorHeight, 0);
    const x = Math.sin(angle) * 3.26;
    const y = -Math.cos(angle) * 3.26;
    fixed.place(cylinder(0.047, 0.095, 6), machined, x, y + rotorHeight, 0.585);
    fixed.place(cylinder(0.047, 0.095, 6), machined, x, y + rotorHeight, -0.752);
  }
  // Diagonal support braces follow the shroud load into a wide anchored bed.
  fixed.place(new RoundedBoxGeometry(4.03, 0.25, 2.26, 2, 0.081), steel, 0, 0.14, -0.38);
  fixed.place(new RoundedBoxGeometry(3.67, 0.14, 1.9, 2, 0.062), rubber, 0, 0.31, -0.38);
  for (const side of [-1, 1]) {
    fixed.place(new RoundedBoxGeometry(0.33, 1.78, 1.12, 2, 0.075).rotateZ(side * -0.48),
      steel, side * 1.53, 0.92, -0.60);
    for (const z of [-1.10, 0.43]) {
      fixed.place(new THREE.CylinderGeometry(0.114, 0.114, 0.075, 6), machined, side * 1.76, 0.32, z);
    }
  }
  for (let i = 0; i < 4; i++) {
    const angle = i * Math.PI / 2 + 0.72;
    const p = new THREE.Vector2(Math.cos(angle), Math.sin(angle)).multiplyScalar(1.86);
    const grille = new RoundedBoxGeometry(2.37, 0.135, 0.36, 2, 0.044).rotateZ(angle);
    fixed.place(grille, steel, p.x, rotorHeight + p.y, -0.56);
  }
  fixed.place(cylinder(0.77, 0.54), rubber, 0, rotorHeight, -0.62);

  const spinning = new Assembly();
  for (let i = 0; i < 7; i++) {
    const angle = i * Math.PI * 2 / 7;
    spinning.place(blade().rotateZ(angle), bladeFinish, 0, 0, 0);
    spinning.place(cylinder(0.045, 0.058, 8), machined, Math.cos(angle) * 0.654, Math.sin(angle) * 0.654, 0.594);
  }
  spinning.place(ring([[0, -0.38], [0.54, -0.38], [0.70, -0.27], [0.70, 0.43],
    [0.62, 0.56], [0.45, 0.56], [0.45, 0.47], [0, 0.47]]), steel, 0, 0, 0);
  spinning.place(ring([[0.43, 0.46], [0.445, 0.53], [0.397, 0.65], [0.31, 0.72], [0, 0.77]]),
    machined, 0, 0, 0);
  fixed.finish(fan);
  spinning.finish(rotor);
  return fan;
}
