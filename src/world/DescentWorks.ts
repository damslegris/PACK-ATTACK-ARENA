import * as THREE from 'three';
import type { ArchitectureMesh, PlantMaterials } from './ProcessingArchitecture';
import { populateDescentTerraces } from './DescentTerraces';

type Point = readonly [number, number, number];

const GROUND = -10.5;

function block(emit: ArchitectureMesh, m: THREE.Material, size: Point, position: Point, shadow = true) {
  emit(new THREE.BoxGeometry(...size), m, position, shadow);
}

function section(
  emit: ArchitectureMesh, m: THREE.Material, a: Point, b: Point, width: number, depth = width, shadow = true
) {
  const start = new THREE.Vector3(...a);
  const delta = new THREE.Vector3(...b).sub(start);
  const geometry = new THREE.BoxGeometry(width, delta.length(), depth);
  geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize()));
  const center = start.lerp(new THREE.Vector3(...b), 0.5);
  emit(geometry, m, [center.x, center.y, center.z], shadow);
}

function slab(
  emit: ArchitectureMesh, material: THREE.Material, start: Point, end: Point, width: number, thickness: number
) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const axis = b.clone().sub(a);
  const length = axis.length();
  axis.normalize();
  const across = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), axis).normalize();
  const up = new THREE.Vector3().crossVectors(axis, across);
  const geometry = new THREE.BoxGeometry(width, thickness, length + 0.04);
  geometry.applyMatrix4(new THREE.Matrix4().makeBasis(across, up, axis));
  a.lerp(b, 0.5);
  emit(geometry, material, [a.x, a.y, a.z]);
}

function profile(
  emit: ArchitectureMesh, material: THREE.Material, position: Point, outline: readonly (readonly [number, number])[],
  segments = 32, shadow = true, arc = Math.PI * 2, rotation = 0
) {
  const shape = outline.map(([radius, height]) => new THREE.Vector2(radius, height));
  emit(new THREE.LatheGeometry(shape, segments, rotation, arc), material, position, shadow);
}

function tube(emit: ArchitectureMesh, m: THREE.Material, path: Point[], radius: number, shadow = true) {
  const center = new THREE.Vector3(...path[Math.floor(path.length / 2)]);
  const curve = new THREE.CatmullRomCurve3(path.map(point => new THREE.Vector3(...point).sub(center)));
  emit(new THREE.TubeGeometry(curve, (path.length - 1) * 6, radius, 9, false), m, [center.x, center.y, center.z], shadow);
}

function rail(emit: ArchitectureMesh, m: THREE.Material, a: Point, b: Point, divisions: number) {
  section(emit, m, a, b, 0.105, 0.10, false);
  const lower = ([x, y, z]: Point): Point => [x, y - 0.57, z];
  section(emit, m, lower(a), lower(b), 0.075, 0.07, false);
  for (let i = 0; i <= divisions; i++) {
    const t = i / divisions;
    const x = THREE.MathUtils.lerp(a[0], b[0], t);
    const y = THREE.MathUtils.lerp(a[1], b[1], t);
    const z = THREE.MathUtils.lerp(a[2], b[2], t);
    section(emit, m, [x, y - 1.1, z], [x, y, z], 0.12, 0.12, false);
  }
}

function nameplate(
  emit: ArchitectureMesh, position: Point, size: readonly [number, number], angle: number,
  code: string, title: string, caption: string
) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#112824';
  ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = '#F4FF00';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(230, 0);
  ctx.lineTo(176, 256);
  ctx.lineTo(0, 256);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#101010';
  ctx.font = 'italic 900 133px PackDisplay, Arial, sans-serif';
  ctx.fillText(code, 18, 166, 148);
  ctx.fillStyle = '#EBECE6';
  ctx.font = 'italic 900 90px PackDisplay, Arial, sans-serif';
  ctx.fillText(title, 236, 127, 720);
  ctx.font = '700 33px PackBold, Arial, sans-serif';
  ctx.fillText(caption, 243, 196, 700);
  ctx.fillStyle = '#00b878';
  ctx.fillRect(237, 225, 725, 4);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.22, roughness: 0.68 });
  const panel = new THREE.PlaneGeometry(...size);
  panel.rotateY(angle);
  emit(panel, mat, position, false, true);
}

function buildReceiverAccess(emit: ArchitectureMesh, m: PlantMaterials) {
  // External maintenance ramp drops to the under-deck distribution line.
  const levels: readonly Point[] = [[-24.0, 12.7, -1075], [-26.6, 10.2, -1063], [-26.7, 7.5, -1052], [-31.1, 6.65, -1046]];
  for (let i = 0; i < levels.length - 1; i++) {
    const a = levels[i];
    const b = levels[i + 1];
    const strip = (p: Point, ox: number, oy: number): Point => [p[0] + ox, p[1] + oy, p[2]];
    slab(emit, m.structure, a, b, 3.4, 0.42);
    rail(emit, m.alloy, strip(a, 1.55, 1.3), strip(b, 1.55, 1.3), 4);
    rail(emit, m.alloy, strip(a, -1.55, 1.3), strip(b, -1.55, 1.3), 4);
  }
  block(emit, m.structure, [14.45, 3.4, 1.15], [-36.3, 16.9, -1065.1]);
  nameplate(emit, [-36.3, 16.9, -1064.51], [13.6, 2.85], 0, '08', 'LA PLONGÉE', 'TRANSFERT DES MATIÈRES');
}

function tower(
  emit: ArchitectureMesh, m: PlantMaterials, cladding: THREE.Material, glass: THREE.Material,
  location: Point, radius: number, height: number
) {
  const [x, y, z] = location;
  profile(emit, m.concrete, location, [[0, 0], [radius * 1.22, 0], [radius * 1.22, 4], [radius, 6.2], [radius, height * 0.43], [0, height * 0.43]], 24);
  profile(emit, cladding, location, [[radius * 0.48, 7.1], [radius, height * 0.44], [radius, height * 0.78], [radius * 0.85, height * 0.91], [radius * 0.72, height * 0.91], [radius * 0.88, height * 0.77]], 28);
  profile(emit, m.enamel, location, [[radius, height * 0.78], [radius * 1.04, height * 0.806], [radius * 0.99, height * 0.842], [radius * 0.936, height * 0.85]], 28);
  profile(emit, glass, location, [[radius * 0.83, height * 0.90], [radius * 0.83, height * 0.99], [radius * 0.75, height]], 28);
  profile(emit, m.concrete, location, [[0, height + 0.1], [radius * 0.87, height + 0.1], [radius * 0.84, height + 1.2], [radius * 0.74, height + 1.5], [0, height + 1.5]], 28);
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    const edge = (r: number, h: number): Point => [x + r * Math.sin(angle), y + h, z + r * Math.cos(angle)];
    section(emit, m.alloy, edge(radius * 0.85, height * 0.9), edge(radius * 0.85, height + 0.25), 0.24, 0.20, false);
    section(emit, m.structure, edge(radius * 1.025, height * 0.49), edge(radius * 1.025, height * 0.78), 0.39, 0.38, false);
  }
}

function granulationDistrict(emit: ArchitectureMesh, m: PlantMaterials, cladding: THREE.Material, glass: THREE.Material) {
  for (const [x, z, r, h] of [[35, -1117, 8.6, 43], [52.5, -1143, 9.2, 50], [70, -1173, 7.1, 39]]) {
    tower(emit, m, cladding, glass, [x, GROUND, z], r, h);
  }

  // A continuous glazed control gallery cuts across the foot of the vessels.
  const first: Point = [20.4, 12.5, -1100];
  const last: Point = [66.6, 17.1, -1172];
  slab(emit, m.concrete, first, last, 7.8, 3.9);
  slab(emit, glass, [19.8, 15.0, -1100], [67, 19.6, -1172], 7.66, 2.55);
  slab(emit, m.structure, [20.4, 16.7, -1100], [66.6, 21.3, -1172], 8.4, 0.85);
  for (let i = 0; i < 10; i++) {
    const t = i / 10;
    const x = THREE.MathUtils.lerp(first[0], last[0], t);
    const z = THREE.MathUtils.lerp(first[2], last[2], t);
    const y = THREE.MathUtils.lerp(first[1], last[1], t);
    section(emit, m.concrete, [x + 5.1, GROUND, z], [x - 1.5, y - 1.0, z - 1.8], 1.7, 2.1);
    section(emit, m.alloy, [x - 3.1, y + 1.22, z + 1.1], [x - 3.1, y + 4.21, z + 1.1], 0.22, 0.26, false);
  }

  // The gravity feed conveyor ends at the first tower and continues parallel to the
  // gallery in two large distribution ducts.
  const ductOne: Point[] = [[29, 28.0, -1111], [38, 23.7, -1119], [49, 22.5, -1139], [62, 27.9, -1162], [68.7, 29.0, -1177]];
  const ductTwo: Point[] = [[31, 23.0, -1111], [39, 20.6, -1118], [50, 20.2, -1137], [62, 24.7, -1158], [69, 26.0, -1177]];
  tube(emit, m.alloy, ductOne, 1.15);
  tube(emit, m.enamel, ductTwo, 0.92);
  block(emit, m.structure, [5.6, 2.15, 0.6], [32.6, 16, -1099.9]);
  nameplate(emit, [32.6, 16, -1099.57], [5.25, 1.88], 0, 'R', 'GRANULATION', 'MATIÈRE SECONDAIRE');
}

function transferBridge(emit: ArchitectureMesh, m: PlantMaterials, cladding: THREE.Material, lamps: THREE.Material) {
  // Every cross-track segment is well above the course; the viewed form curves
  // asymmetrically across the descent without closing the route sightline.
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-42, 20.7, -1083),
    new THREE.Vector3(-27, 30, -1081),
    new THREE.Vector3(-11, 35, -1086),
    new THREE.Vector3(8, 34, -1099),
    new THREE.Vector3(27, 28, -1110),
    new THREE.Vector3(35, 25.7, -1117),
  ]);
  const frame = (t: number) => {
    const center = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    return { center, side };
  };
  const offset = (t: number, w: number, h: number): Point => {
    const {center, side} = frame(t);
    return [center.x + side.x * w, center.y + h, center.z + side.z * w];
  };
  const span = 13;
  for (let i = 0; i < span; i++) {
    const next = (i + 1) / span;
    const t = i / span;
    slab(emit, m.concrete, offset(t, 0, -1.7), offset(next, 0, -1.7), 6.9, 0.85);
    slab(emit, cladding, offset(t, 0, 1.55), offset(next, 0, 1.55), 6.7, 0.58);
    section(emit, lamps, offset(t, 0, -2.16), offset(t + .042, 0, -2.16), 0.13, 0.32, false);
    for (const side of [-1, 1]) {
      section(emit, m.enamel, offset(t, side * 3.35, -1.3), offset(next, side * 3.35, -1.3), 0.5, 0.49);
      section(emit, m.alloy, offset(t, side * 3.25, 1.31), offset(next, side * 3.25, 1.31), 0.33, 0.34);
      section(emit, m.structure, offset(t, side * 3.34, -1.12), offset(t, side * 3.18, 1.29), 0.31, 0.37);
      const diagonalUp = i % 2 === 0;
      section(emit, m.alloy, offset(t, side * 3.25, diagonalUp ? -1.12 : 1.29),
        offset(next, side * 3.25, diagonalUp ? 1.29 : -1.12), 0.23, 0.23);
    }
  }
  for (const t of [0.25, 0.77]) {
    const p = curve.getPointAt(t);
    // Cantilever legs anchor both crowns to the process yard outside the racing deck.
    for (const dz of [-4.5, 4.5]) {
      section(emit, m.concrete, [p.x + Math.sign(p.x) * 6.2, GROUND, p.z + dz], [p.x, p.y - 2, p.z], 2.45, 2.6);
    }
  }
  const label = offset(0.465, 4.17, -0.4);
  block(emit, m.structure, [12.2, 2.8, 0.45], label);
  nameplate(emit, [label[0], label[1], label[2] + 0.235], [11.9, 2.52], 0, '3R', 'TRANSFERT', 'CENTRALE DE VALORISATION');
}

function lowerExchange(emit: ArchitectureMesh, m: PlantMaterials, lamp: THREE.Material) {
  for (const [x, y, z] of [[-16.8, 19.6, -1036], [15.4, 9.7, -1090]]) {
    const sx = Math.sign(x);
    block(emit, m.structure, [5.7, 0.89, 6.5], [x + sx * 1.1, y - 0.4, z]);
    for (const dz of [-2.05, 2.05]) {
      section(emit, m.concrete, [x + sx * 8.0, GROUND, z + dz * 1.6], [x + sx * 0.8, y - .84, z + dz], 1.8, 1.8);
    }
  }

  // Low service exchange frames the flattening of the track. The first overhead
  // transfer is open and high; the return portal is lower and visually faster.
  const z = -1122.5;
  const y = 14.35;
  for (const side of [-1, 1]) {
    block(emit, m.concrete, [5.8, 4.3, 6.9], [side * 16.15, 3.5, z]);
    section(emit, m.structure, [side * 16.0, 5.2, z], [side * 13.8, y, z], 1.5, 2.9);
    section(emit, m.concrete, [side * 15.4, 7.4, z], [side * 12.85, y, z], 1.12, 1.5);
  }
  block(emit, m.concrete, [30.5, 1.65, 4.2], [0, y, z]);
  block(emit, m.structure, [31.35, 0.38, 4.45], [0, y + 0.96, z]);
  block(emit, lamp, [21.6, 0.096, 0.28], [0, y - 0.86, z - 0.7], false);
  rail(emit, m.alloy, [-14.8, y + 2.3, z + 1.87], [14.8, y + 2.3, z + 1.87], 11);
  nameplate(emit, [0, y + 0.28, z + 2.12], [10.8, 1.89], 0, '09', 'SPRINT FINAL', 'VERS LA LIGNE D’ARRIVÉE');
}

function dispatchYard(emit: ArchitectureMesh, m: PlantMaterials, cladding: THREE.Material, glass: THREE.Material) {
  const pipe: Point[] = [[-67, 15, -1103], [-65, 11, -1136], [-58, 10, -1193], [-76, 18, -1240]];
  const returnPipe: Point[] = [[-69, 13, -1103], [-67, 8.7, -1136], [-60, 8.7, -1193], [-78, 16.5, -1240]];
  tube(emit, m.alloy, pipe, 0.9, false);
  tube(emit, m.enamel, returnPipe, 0.68, false);
  for (let i = 0; i < pipe.length; i++) {
    const [x, y, z] = pipe[i];
    section(emit, m.concrete, [x - 2, GROUND, z], [x - 2, y - 2, z], 1.85, 1.8, false);
    section(emit, m.structure, [x - 3.7, y - 2, z], [x + 1.3, y - 2, z], 0.74, 0.8, false);
  }

  // Loading halls and exhaust stacks at successive distances replace the faceless block wall.
  for (const [x, z, width, bays, roof] of [[-81, -1183, 31, 3, 10], [82, -1211, 40, 4, 13], [-66, -1251, 37, 4, 14]]) {
    const bayDepth = 13.0;
    const depth = bayDepth * bays;
    block(emit, m.concrete, [width, roof - GROUND, depth], [x, (GROUND + roof) / 2, z], false);
    for (let i = 0; i < bays; i++) {
      const edge = z + depth * 0.5 - i * bayDepth;
      const wallHeight = roof + 4.7;
      const pitch = Math.atan2(4.0, bayDepth - 0.6);
      const saw = new THREE.BoxGeometry(width + 1.2, 0.78, Math.hypot(bayDepth, 4.0));
      saw.rotateX(-pitch);
      emit(saw, cladding, [x, roof + 2.3, edge - bayDepth * 0.5], false);
      block(emit, glass, [width * 0.86, 3.8, 0.19], [x, wallHeight - 2.3, edge], false);
      block(emit, m.structure, [width + 1.4, 0.26, 0.25], [x, wallHeight - .2, edge], false);
      for (const fraction of [-0.34, -0.17, 0, 0.17, 0.34]) {
        block(emit, m.alloy, [0.2, 3.6, 0.21], [x + width * fraction, wallHeight - 2.3, edge + 0.11], false);
      }
    }
  }

  for (const [x, z, radius, h] of [
    [-89, -1166, 3.2, 48], [-98, -1174, 2.7, 57], [-106, -1210, 5.7, 34],
    [88, -1197, 2.5, 54], [97, -1204, 2.9, 63], [114, -1220, 4.0, 46],
  ]) {
    profile(emit, m.concrete, [x, GROUND, z], [[0, 0], [radius * 1.4, 0], [radius * 1.4, 5], [radius, 8], [radius * .72, h], [radius * .53, h], [radius * .58, h - 2]], 18, false);
    profile(emit, m.alloy, [x, GROUND, z], [[radius * .75, h - 2], [radius * .77, h - 1.85], [radius * .77, h + .2]], 18, false);
  }

  const distantSteel = new THREE.MeshStandardMaterial({color: 0x68878b, metalness: 0.28, roughness: 0.76});
  for (const [x, z, spread, height] of [[-115, -1241, 38, 37], [111, -1276, 43, 40]]) {
    for (const sx of [-1, 1]) {
      section(emit, distantSteel, [x + sx * spread * 0.5, GROUND, z], [x + sx * 11, height, z], 5.1, 5.4, false);
    }
    block(emit, distantSteel, [spread + 25, 3.4, 4.1], [x + 7, height, z], false);
    section(emit, distantSteel, [x + 14, height, z], [x + 14, height - 11.5, z], 0.54, 0.54, false);
  }
}

export function buildDescentWorks(
  emit: ArchitectureMesh, m: PlantMaterials, receiver: THREE.Group, granulator: THREE.Group, root: THREE.Group,
) {
  for (const [template, x, z] of [[receiver, -42.5, -1084], [granulator, 35, -1117]] as const) {
    const model = template.clone(true);
    model.position.set(x, GROUND, z);
    model.traverse(obj => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    root.add(model);
  }

  const { glass, cladding } = m;
  const lamp = new THREE.MeshStandardMaterial({
    color: 0xfff5de, emissive: 0xffdca1, emissiveIntensity: 1.1, roughness: 0.62,
  });
  buildReceiverAccess(emit, m);
  granulationDistrict(emit, m, cladding, glass);
  transferBridge(emit, m, cladding, lamp);
  lowerExchange(emit, m, lamp);
  dispatchYard(emit, m, cladding, glass);
  populateDescentTerraces(emit, m);
}
