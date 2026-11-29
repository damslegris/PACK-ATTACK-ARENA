import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { DECK_SEGMENTS } from '../config/courseData';
import type { IndustrialMaterials as PlantMaterials } from './IndustrialMaterials';
export type { IndustrialMaterials as PlantMaterials } from './IndustrialMaterials';

type Point = readonly [number, number, number];

export type ArchitectureMesh = (
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: Point,
  castShadow?: boolean,
  preserveUVs?: boolean
) => void;

const WHITE = '#EBECE6';
const YELLOW = '#F4FF00';
const CARBON = '#101010';

export function box(
  emit: ArchitectureMesh, material: THREE.Material, size: Point, position: Point, bevel = 0
) {
  const geometry = bevel > 0
    ? new RoundedBoxGeometry(...size, 2, bevel)
    : new THREE.BoxGeometry(...size);
  emit(geometry, material, position);
}

// Beam length and local frame come from the connection points. The helper works for
// bracing, handrails and column heads without shearing the joints or the material.
export function member(
  emit: ArchitectureMesh, material: THREE.Material, start: Point, end: Point,
  width: number, depth = width
) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const delta = b.clone().sub(a);
  const geometry = new THREE.BoxGeometry(width, delta.length(), depth);
  geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0), delta.normalize()
  ));
  const center = a.lerp(b, 0.5);
  emit(geometry, material, [center.x, center.y, center.z]);
}

export function round(
  emit: ArchitectureMesh, material: THREE.Material, center: Point,
  radius: number, length: number, axis: 'x' | 'y' | 'z', taper = radius
) {
  const geometry = new THREE.CylinderGeometry(taper, radius, length, 18);
  if (axis === 'x') geometry.rotateZ(Math.PI / 2);
  if (axis === 'z') geometry.rotateX(Math.PI / 2);
  emit(geometry, material, center);
}

function sign(
  emit: ArchitectureMesh, position: Point, width: number, height: number,
  index: string, title: string, detail: string, yaw = 0, light = false
) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = light ? WHITE : '#123B34';
  ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = YELLOW;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(236, 0);
  ctx.lineTo(171, 256);
  ctx.lineTo(0, 256);
  ctx.fill();
  ctx.fillStyle = CARBON;
  ctx.font = 'italic 900 114px "Arial Black", Arial, sans-serif';
  ctx.fillText(index, 26, 167, 149);
  ctx.fillStyle = light ? CARBON : WHITE;
  ctx.font = 'italic 900 79px "Arial Black", Arial, sans-serif';
  ctx.fillText(title, 251, 130, 707);
  ctx.fillStyle = light ? '#345950' : YELLOW;
  ctx.font = 'bold 29px monospace';
  ctx.fillText(detail, 258, 195, 695);
  ctx.fillRect(255, 151, 707, 3);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const material = new THREE.MeshStandardMaterial({
    map: texture, emissiveMap: texture, emissive: 0xffffff,
    emissiveIntensity: 0.18, roughness: 0.72, metalness: 0
  });
  const plane = new THREE.PlaneGeometry(width, height);
  plane.rotateY(yaw);
  emit(plane, material, position, false, true);
}

function glazing() {
  return new THREE.MeshPhysicalMaterial({
    color: 0x386f77, roughness: 0.27, metalness: 0.54,
    clearcoat: 0.5, clearcoatRoughness: 0.26
  });
}

function canopyBent(emit: ArchitectureMesh, m: PlantMaterials, z: number, high: number, base = 7.25) {
  for (const side of [-1, 1]) {
    box(emit, m.concrete, [2.6, 3.9, 4.2], [side * 15.1, base, z], 0.12);
    box(emit, m.alloy, [2.8, 0.29, 4.4], [side * 15.1, base + 1.98, z], 0.04);
    member(emit, m.structure, [side * 15.15, base + 2.15, z], [side * 14.95, high - 3.15, z], 1.64, 2.1);
    member(emit, m.enamel, [side * 14.95, high - 3.15, z], [side * 10.55, high, z], 1.88, 2.08);
  }
  box(emit, m.enamel, [22.24, 1.88, 2.08], [0, high, z], 0.14);
  box(emit, m.structure, [21, 0.29, 1.98], [0, high - 0.87, z], 0.06);
}

function deckY(z: number, section: number) {
  const deck = DECK_SEGMENTS.find(s => s.section === section && s.zStart >= z && s.zEnd <= z);
  if (!deck) throw new Error(`Architecture outside section ${section} at Z=${z}`);
  return THREE.MathUtils.lerp(deck.yStart, deck.yEnd, (deck.zStart - z) / (deck.zStart - deck.zEnd));
}

function tensionTower(
  emit: ArchitectureMesh, m: PlantMaterials, side: number, z: number,
  platform: number, height: number, index: string
) {
  const base = platform - 12;
  const x = side * 17.6;
  box(emit, m.concrete, [8.5, 9.4, 10.0], [x + side * 2.6, base, z], 0.16);
  for (const dz of [-4.75, 4.75]) {
    member(emit, m.structure, [x + side * 4.2, base + 3.7, z + dz], [x, height, z + dz * 0.38], 1.32, 1.58);
    member(emit, m.enamel, [x - side * 2.4, base + 3.7, z + dz], [x, height, z + dz * 0.38], 1.25, 1.45);
    box(emit, m.safety, [2.05, 0.48, 1.7], [x, height + 0.23, z + dz * 0.38], 0.065);
  }
  box(emit, m.structure, [3.0, 3.3, 6.4], [x, height + 1.72, z], 0.19);
  box(emit, m.enamel, [3.35, 0.52, 6.67], [x, height + 3.6, z], 0.10);
  round(emit, m.alloy, [x - side * 1.53, height + 1.62, z], 0.84, 0.34, 'x');
  round(emit, m.safety, [x - side * 1.76, height + 1.62, z], 0.40, 0.17, 'x');
  sign(emit, [x, height + 1.81, z + 3.22], 2.65, 1.1, index, 'LEVAGE', 'ASCENSION', 0);
}

export function buildMechanicalAscent(emit: ArchitectureMesh, m: PlantMaterials) {
  const glass = glazing();
  const towers = [-821, -860, -909, -951].map((z, i) => {
    const deck = deckY(z, 7);
    const high = deck + (i === 3 ? 9.4 : 8.1 + (i % 2) * 3.2);
    return { z, deck, high };
  });
  for (const sx of [-1, 1]) {
    towers.forEach(({ z, deck, high }, i) => {
      tensionTower(emit, m, sx, z, deck, high, String(i + 1).padStart(2, '0'));
    });
    for (let i = 0; i < towers.length - 1; i++) {
      const a = towers[i];
      const b = towers[i + 1];
      const x = sx * 16.36;
      const midZ = (a.z + b.z) / 2;
      const midY = (a.high + b.high) / 2 - 0.15;
      member(emit, m.alloy, [x, a.high + 1.63, a.z], [x, midY, midZ], 0.16);
      member(emit, m.alloy, [x, midY, midZ], [x, b.high + 1.63, b.z], 0.16);
      member(emit, m.structure, [x, a.high + 1.14, a.z], [x, midY - 0.49, midZ], 0.105);
      member(emit, m.structure, [x, midY - 0.49, midZ], [x, b.high + 1.14, b.z], 0.105);
    }
    // Counterweighted service walk, following the ramp profile on each side.
    for (const [z1, z2] of [[-796, -844], [-844, -864], [-864, -912], [-912, -926], [-926, -950]]) {
      const y1 = deckY(z1, 7) + 2.2;
      const y2 = deckY(z2, 7) + 2.2;
      const centerX = sx * 15.3;
      const length = Math.hypot(z2 - z1, y2 - y1);
      const slab = new THREE.BoxGeometry(2.0, 0.37, length);
      slab.rotateX(Math.atan2(y2 - y1, Math.abs(z2 - z1)));
      emit(slab, m.structure, [centerX, (y1 + y2) * 0.5, (z1 + z2) * 0.5]);
      member(emit, m.safety, [centerX - sx * 0.94, y1 + 1.15, z1], [centerX - sx * 0.94, y2 + 1.15, z2], 0.11);
      member(emit, m.enamel, [centerX - sx * 0.94, y1 + 0.55, z1], [centerX - sx * 0.94, y2 + 0.55, z2], 0.095);
      for (let z = z1; z > z2 - 0.01; z -= 5) {
        const y = THREE.MathUtils.lerp(y1, y2, (z1 - z) / (z1 - z2));
        member(emit, m.safety, [centerX - sx * 0.94, y, z], [centerX - sx * 0.94, y + 1.15, z], 0.085);
      }
    }
  }

  // The route rises into a bridge rather than a dead-end tower. The sign sits low
  // enough to be visible from the final uphill camera and leaves the crest clear.
  canopyBent(emit, m, -961, 40.1, 31.2);
  box(emit, m.structure, [15.2, 2.83, 0.66], [0, 39.35, -959.88], 0.16);
  sign(emit, [0, 39.35, -959.53], 14.65, 2.49, '+32', 'SOMMET', 'DESCENTE ÉCRASANTE  /  08');
  for (const sx of [-1, 1]) {
    box(emit, m.concrete, [5.4, 12.2, 7.3], [sx * 16.4, 27.5, -962.2], 0.16);
    box(emit, glass, [0.27, 2.5, 4.66], [sx * 13.62, 31.76, -961.95], 0.058);
    box(emit, m.enamel, [5.8, 0.68, 7.74], [sx * 16.4, 34.1, -962.2], 0.09);
  }
}
