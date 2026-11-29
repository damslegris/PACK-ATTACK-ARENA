import * as THREE from 'three';
import { ArchitectureMesh, PlantMaterials, box, member, round } from './ProcessingArchitecture';

type Section = (z: number) => [inner: number, outer: number, bottom: number, top: number];

// Loft a closed cantilever section through horizontal station points. Sections
// share vertices along the sweep so daylight rolls across the curved fascia.
function sweptDeck(z0: number, z1: number, section: Section): THREE.BufferGeometry {
  const positions: number[] = [];
  const indices: number[] = [];
  const segments = 32;
  for (let i = 0; i <= segments; i++) {
    const z = THREE.MathUtils.lerp(z0, z1, i / segments);
    const [inner, outer, bottom, top] = section(z);
    positions.push(inner, bottom, z, outer, bottom, z, outer, top, z, inner, top, z);
  }
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < segments; i++) {
      const a = i * 4 + side;
      const b = i * 4 + (side + 1) % 4;
      indices.push(a, b + 4, b, a, a + 4, b + 4);
    }
  }
  const end = segments * 4;
  indices.push(0, 2, 3, 0, 1, 2, end, end + 2, end + 1, end, end + 3, end + 2);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function buildStartPavilion(emit: ArchitectureMesh, m: PlantMaterials, mural: THREE.Texture, branding: THREE.Texture) {
  const { glass, cladding, rubber } = m;
  const strip = new THREE.MeshStandardMaterial({ color: 0xffefd1, emissive: 0xffd498, emissiveIntensity: 1.1 });

  // Left bank. Set back the main volumes and put the track-edge wall below a
  // curved spectator/operations gallery. The roof peels away toward the gate.
  const fasciaX = (z: number) => -14.4 - 0.0075 * (z - 4) ** 2;
  emit(sweptDeck(-29, 24, z => [fasciaX(z), fasciaX(z) - 13.8, 5.85, 7.15]), m.concrete, [0, 0, 0]);
  emit(sweptDeck(-30, 25, z => {
    const h = 12.7 + 0.0027 * (z - 7) ** 2;
    return [fasciaX(z) - 0.65, fasciaX(z) - 15.2, h - 0.85, h];
  }), cladding, [0, 0, 0]);
  emit(sweptDeck(-30, 25, z => {
    const h = 12.7 + 0.0027 * (z - 7) ** 2;
    return [fasciaX(z) - 0.59, fasciaX(z) - 1.15, h - 0.71, h - 0.26];
  }), m.enamel, [0, 0, 0]);
  emit(sweptDeck(-25, 20, z => [fasciaX(z) - 0.14, fasciaX(z) - 0.25, 8.08, 8.16]), m.alloy, [0, 0, 0]);

  for (let z = -24; z <= 19; z += 5.5) {
    const x = fasciaX(z);
    const h = 12.7 + 0.0027 * (z - 7) ** 2;
    member(emit, m.structure, [x - 8.8, -0.6, z], [x - 6, h - 0.85, z], 0.67, 1.2);
    member(emit, m.alloy, [x - 7.5, 5.4, z], [x - 0.9, 7.18, z], 0.31, 0.52);
    member(emit, m.structure, [x - 7.5, h - 1.48, z], [x - 0.65, h - 0.86, z], 0.25, 0.46);
    box(emit, m.alloy, [0.12, 1.02, 0.12], [x - 0.22, 7.65, z]);
    box(emit, m.structure, [1.3, 5.8, 0.35], [x - 8.65, 9.85, z]);
    box(emit, rubber, [0.14, 3.61, 5.11], [x - 9.17, 9.73, z - 1.8]);
    box(emit, glass, [0.21, 3.45, 4.95], [x - 9.05, 9.73, z - 1.8]);
    box(emit, strip, [3.4, 0.08, 0.25], [x - 3.13, h - 0.92, z]);
  }
  box(emit, m.concrete, [4.5, 4.6, 25], [-16.25, 0.75, -4.5], 0.17);
  // Crop the original artwork to the height of the precast spandrel. The
  // 3R stencil sits past the staging bins and above the lower handrail.
  const stencil = mural.clone();
  stencil.repeat.set(1, 0.52);
  stencil.offset.y = 0.24;
  stencil.needsUpdate = true;
  const mark = new THREE.PlaneGeometry(13.6, 3.04).rotateY(Math.PI / 2);
  emit(mark, new THREE.MeshStandardMaterial({ map: stencil, roughness: 0.82 }), [-13.984, 1.35, -9.8], false, true);
  for (const z of [-22, 14]) {
    box(emit, m.concrete, [5.5, 17.3, 6.9], [fasciaX(z) - 11.0, 1.7, z], 0.23);
    box(emit, m.structure, [5.8, 0.6, 7.2], [fasciaX(z) - 11.0, 10.65, z], 0.08);
  }

  // Right bank. A diagonal transfer line leads into the race-control pavilion.
  // The glazing hangs from the roof and the service deck stays open underneath.
  const pivot = new THREE.Vector3(22.4, 0, -8.5);
  const yaw = -0.15;
  function point(x: number, y: number, z: number): [number, number, number] {
    return [pivot.x + x * Math.cos(yaw) + z * Math.sin(yaw), y,
      pivot.z - x * Math.sin(yaw) + z * Math.cos(yaw)];
  }
  const bay: ArchitectureMesh = (g, mat, [x, y, z], cast, uv) =>
    emit(g.rotateY(yaw), mat, point(x, y, z), cast, uv);
  box(bay, m.concrete, [14.5, 1.65, 30.5], [0, 5.8, 0], 0.16);
  box(bay, m.structure, [14.35, 0.63, 29.7], [0, 6.95, 0], 0.10);
  box(bay, cladding, [15.5, 1.26, 31.9], [-0.45, 12.76, 0], 0.20);
  box(bay, m.enamel, [10.9, 0.42, 25], [1.45, 13.5, -1.9], 0.08);
  box(bay, m.structure, [4.95, 6.25, 29.2], [3.65, 9.35, 0], 0.08);
  for (let z = -13.3; z <= 13.4; z += 3.8) {
    box(bay, rubber, [0.13, 4.66, 3.78], [-6.33, 9.62, z]);
    box(bay, glass, [0.21, 4.5, 3.66], [-6.42, 9.62, z]);
    box(bay, m.alloy, [0.33, 4.67, 0.16], [-6.56, 9.63, z - 1.9]);
    for (const y of [8.19, 9.22]) box(bay, m.structure, [0.56, 0.13, 3.66], [-6.62, y, z]);
  }
  for (const z of [-10.2, 0, 10.2]) {
    box(bay, m.concrete, [2.85, 0.9, 3.88], [-1.9, -0.36, z], 0.13);
    member(emit, m.concrete, point(-1.9, -0.1, z), point(-4.95, 5.41, z), 1.13, 1.72);
    member(emit, m.structure, point(-1.7, -0.1, z), point(3.55, 5.49, z), 0.61, 0.71);
    box(bay, strip, [4.8, 0.07, 0.17], [-3.88, 4.94, z - 0.4]);
  }

  const sign = new THREE.PlaneGeometry(13.4, 1.98).rotateY(-Math.PI / 2);
  const signMat = new THREE.MeshStandardMaterial({ map: branding, roughness: 0.54, emissiveMap: branding,
    emissive: 0xffffff, emissiveIntensity: 0.11 });
  box(bay, m.structure, [0.28, 2.02, 13.77], [-7.15, 5.93, 1.9], 0.07);
  bay(sign, signMat, [-7.30, 5.93, 1.9], false, true);

  // Packing is visibly transferred across the view to two tall feed towers.
  // The roof of the loading court continues through a raked truss behind
  // the gate, shifting the course from race control to material intake.
  const transferZ = -59.0;
  const transferY = 11.7;
  for (const side of [-1, 1]) {
    box(emit, m.concrete, [4.2, 20.9, 5.0], [side * 15.8, 0.03, transferZ], 0.19);
    member(emit, m.structure, [side * 15.8, 7.9, transferZ], [side * 13.7, transferY, transferZ], 0.58, 0.78);
  }
  for (const offset of [-1.4, 1.4]) {
    const z = transferZ + offset;
    member(emit, m.structure, [-16.9, transferY, z], [17, transferY + 1.75, z], 0.35, 0.44);
    member(emit, m.enamel, [-16.9, transferY + 2.5, z], [17, transferY + 4.25, z], 0.41, 0.52);
    for (let i = 0; i < 9; i++) {
      const x = -16.9 + i * 3.76;
      const y = transferY + i * 1.75 / 9;
      member(emit, m.alloy, [x, y + (i % 2 ? 2.5 : 0), z], [x + 3.76, y + (i % 2 ? 0 : 2.5), z], 0.16);
    }
  }
  box(emit, m.structure, [34.2, 0.3, 3.35], [0, transferY + 0.8, transferZ]);

  for (const [z, height, radius] of [[-32, 22.4, 3.9], [-44, 26.9, 4.65]]) {
    const x = 31.1;
    round(emit, m.concrete, [x, (height - 10.5) / 2, z], radius, height + 10.5, 'y');
    round(emit, m.alloy, [x, height + 0.7, z], radius + 0.18, 1.75, 'y', radius * 0.65);
    round(emit, m.enamel, [x, height - 2.1, z], radius + 0.24, 0.9, 'y');
    round(emit, m.structure, [x, height + 2.22, z], radius * 0.54, 0.7, 'y');
  }
  member(emit, m.enamel, [26.3, 13.95, -20.5], [29.5, 19.1, -42], 2.8, 3.4);
  member(emit, m.structure, [26.3, 13.42, -20.5], [29.5, 18.53, -42], 3.2, 0.48);
  member(emit, m.structure, [22, 11.6, -30], [29.1, 17.1, -36], 0.55);
}
