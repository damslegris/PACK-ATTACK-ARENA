import * as THREE from 'three';
import { SORTING_PORTALS } from '../config/courseData';
import { PALETTE } from '../config/brand';
import type { ArchitectureMesh, PlantMaterials } from './ProcessingArchitecture';

type Point = readonly [number, number, number];

function makeWorkshop(emit: ArchitectureMesh, m: PlantMaterials) {
  const { cladding, glass, rubber: gasket } = m;
  const workLight = new THREE.MeshStandardMaterial({
    color: 0xffeacb, emissive: 0xffe7c7, emissiveIntensity: 2.1, roughness: 0.44,
  });
  const daylight = new THREE.MeshStandardMaterial({
    color: 0x9fbfce, emissive: 0x9fbfce, emissiveIntensity: 0.32, roughness: 0.35,
    side: THREE.DoubleSide,
  });
  const belt = gasket;

  function box(material: THREE.Material, size: Point, position: Point, shadow = true) {
    emit(new THREE.BoxGeometry(...size), material, position, shadow);
  }

  function member(material: THREE.Material, start: Point, end: Point, width: number, depth = width) {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);
    const delta = b.clone().sub(a);
    const geo = new THREE.BoxGeometry(width, delta.length(), depth);
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0), delta.normalize(),
    ));
    const position = a.lerp(b, 0.5);
    emit(geo, material, [position.x, position.y, position.z]);
  }

  function pipe(material: THREE.Material, a: Point, b: Point, radius: number, endRadius = radius) {
    const start = new THREE.Vector3(...a);
    const end = new THREE.Vector3(...b);
    const d = end.clone().sub(start);
    const geometry = new THREE.CylinderGeometry(endRadius, radius, d.length(), 16);
    geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
    const p = start.lerp(end, 0.5);
    emit(geometry, material, [p.x, p.y, p.z]);
  }

  function roofSlope(a: Point, b: Point, zMid: number, length: number) {
    const slant = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const width = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const panel = new THREE.BoxGeometry(width + 0.2, 0.21, length);
    panel.rotateZ(slant);
    emit(panel, cladding, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, zMid]);
  }

  function marker(position: Point, size: readonly [number, number], index: string, label: string, yaw = 0) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = PALETTE.industrialWhite;
    ctx.fillRect(0, 0, 1024, 192);
    ctx.fillStyle = PALETTE.electricYellow;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(223, 0);
    ctx.lineTo(171, 192);
    ctx.lineTo(0, 192);
    ctx.fill();
    ctx.fillStyle = PALETTE.carbonBlack;
    ctx.font = 'italic 900 136px PackDisplay, sans-serif';
    ctx.fillText(index, 21, 140, 147);
    ctx.font = 'italic 900 103px PackDisplay, sans-serif';
    ctx.fillText(label, 224, 131, 768);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    const material = new THREE.MeshStandardMaterial({
      map: texture, emissive: 0xdde8df, emissiveMap: texture,
      emissiveIntensity: 0.29, roughness: 0.58,
    });
    const plane = new THREE.PlaneGeometry(...size);
    plane.rotateY(yaw);
    emit(plane, material, position, false, true);
  }

  function intake() {
    // The receiver is open to the loading court on the west. Its east edge
    // rises into the observation hall, giving the arrival an offset silhouette.
    box(m.concrete, [5.2, 17.8, 5.3], [-16.4, 9.4, -441]);
    box(m.concrete, [6.0, 23, 6.2], [17.6, 11.8, -444]);
    box(m.structure, [5.7, 0.65, 5.7], [-16.4, 18.48, -441]);
    box(cladding, [8.8, 1.25, 14.5], [-18.4, 17.6, -445]);
    box(cladding, [13.6, 7.3, 18.5], [22, 20.82, -451]);
    box(m.enamel, [0.6, 8.6, 18.8], [15.19, 20.75, -451]);

    for (let index = 0; index < 4; index++) {
      const x = 16.75 + index * 2.8;
      box(gasket, [2.5, 4.0, 0.55], [x, 21.0, -441.5]);
      box(glass, [2.26, 3.67, 0.42], [x, 21.0, -441.17]);
    }
    member(m.structure, [-17, 17.8, -440], [17.1, 18.9, -440], 1.1, 2.05);
    member(cladding, [-17.0, 18.49, -440], [17.1, 19.59, -440], 0.65, 2.18);
    box(gasket, [12.3, 3.4, 0.78], [-5.8, 16.35, -438.76]);
    marker([-5.8, 16.35, -438.35], [11.95, 2.94], '05', 'USINE DE TRI');

    for (const x of [-12, -1.5, 9, 13.2]) {
      box(workLight, [2.7, 0.1, 0.42], [x, 17.17 + 0.032 * (x + 17), -439.3]);
    }

    // The lane-edge foundations remain behind the existing rail.
    box(m.concrete, [8.7, 0.75, 18.5], [-17.9, 6.9, -445.7]);
    box(m.concrete, [10.45, 0.75, 16], [19.05, 6.9, -448.1]);
  }

  function sortingHallShell() {
    // North-light shed. A vertical window lifts the roof above the feed cells.
    // Sunlight can still reach the deck through the two uncovered transverse bays.
    const left: Point = [-18.9, 17.1, 0];
    const lower: Point = [-7.6, 20.25, 0];
    const crown: Point = [-7.6, 25.95, 0];
    const right: Point = [18.7, 17.3, 0];
    const ribs = [-450, -461, -473, -486, -499, -511];
    for (const z of ribs) {
      for (const x of [-17.5, 17.4]) {
        const side = Math.sign(x);
        box(m.concrete, [2.4, 4.75, 2.35], [x, 8.6, z]);
        member(m.structure, [x, 10.95, z], [x + side * 0.75, 17.45, z], 0.8, 0.93);
        member(cladding, [x + side * 0.75, 17.45, z], [x - side * 3.0, 15.45, z], 0.49, 0.7);
      }
      member(m.structure, [left[0], left[1], z], [lower[0], lower[1], z], 0.71, 0.8);
      member(m.enamel, [lower[0], lower[1], z], [crown[0], crown[1], z], 0.71, 0.71);
      member(m.structure, [crown[0], crown[1], z], [right[0], right[1], z], 0.83, 0.85);
      member(m.alloy, [-6.9, 20.25, z], [17.4, 16.91, z], 0.37, 0.44);
      for (const [x1, y1, x2, y2] of [[-6.9, 20.25, 0, 23.45], [0, 19.3, 6, 21.45], [6, 18.45, 12, 19.49]]) {
        member(cladding, [x1, y1, z], [x2, y2, z], 0.18, 0.31);
      }
    }
    for (const [edgeX, edgeY] of [[-18.9, 17.2], [-7.6, 20.32], [-7.6, 25.97], [18.7, 17.33]]) {
      box(m.enamel, [0.58, 0.5, 62.3], [edgeX, edgeY, -480.5]);
    }

    for (let bay = 0; bay < ribs.length - 1; bay++) {
      const z0 = ribs[bay], z1 = ribs[bay + 1];
      const z = (z0 + z1) * 0.5;
      const length = z0 - z1;
      // The first and fourth bays are open. This creates a readable change in station scale and light.
      if (bay === 0 || bay === 3) continue;
      roofSlope(left, lower, z, length);
      roofSlope(crown, right, z, length);
      for (let i = 0; i < 4; i++) {
        const paneZ = z0 - (i + 0.5) * length / 4;
        const pane = new THREE.PlaneGeometry(length / 4 - 0.18, 5.26);
        pane.rotateY(-Math.PI / 2);
        emit(pane, daylight, [-7.55, 23.05, paneZ], false);
        box(m.alloy, [0.19, 5.52, 0.18], [-7.62, 23.08, paneZ - length / 8]);
      }

      for (const x of [-6.0, 7.8]) {
        const y = x < 0 ? 19.2 : 17.4;
        box(gasket, [0.54, 0.42, length - 0.6], [x, y, z]);
        box(workLight, [0.32, 0.12, length - 0.82], [x, y - 0.24, z]);
      }
    }
  }

  function controlGallery() {
    // A continuous raised inspection gallery overlooks the working arms.
    // Its chamfered windows and tapered supports stay outside the race rails.
    box(m.concrete, [7.3, 1.18, 45.2], [20.0, 10.95, -477]);
    box(m.structure, [7.58, 0.3, 45.5], [19.9, 11.64, -477]);
    box(cladding, [7.6, 0.62, 45.6], [19.91, 15.59, -477]);
    box(m.enamel, [0.38, 0.3, 45.8], [16.08, 15.92, -477]);
    box(gasket, [0.31, 3.75, 45.3], [16.32, 13.56, -477]);
    box(m.concrete, [0.64, 4.8, 45.2], [23.3, 13.42, -477]);
    for (let i = 0; i < 9; i++) {
      const z = -457 - i * 5;
      box(glass, [0.26, 3.16, 4.72], [16.13, 13.63, z]);
      box(m.alloy, [0.38, 0.12, 4.76], [15.97, 12.83, z]);
      box(cladding, [0.40, 3.88, 0.2], [15.97, 13.57, z + 2.45]);
    }
    for (const z of [-459, -475, -492]) {
      box(m.concrete, [2.65, 6.9, 2.45], [22.05, 7.18, z]);
      member(m.structure, [21.6, 8.3, z], [16.3, 10.81, z], 0.66, 0.97);
      box(workLight, [0.63, 0.12, 3.05], [17.2, 10.31, z]);
    }
    marker([15.98, 12.38, -472], [9.2, 1.32], '01', 'CONTRÔLE', -Math.PI / 2);

    // Run a concealed utility trunk from the gallery to the outfeed.
    pipe(m.enamel, [16.2, 8.3, -466], [16.2, 8.3, -523], 0.42);
    pipe(m.alloy, [17.48, 8.05, -467], [17.48, 8.05, -523], 0.20);
    for (const z of [-467, -474, -481, -488, -495, -502, -509, -516, -523]) {
      pipe(gasket, [16.2, 8.3, z - 0.18], [16.2, 8.3, z + 0.18], 0.48);
      member(m.structure, [18.5, 7.2, z], [15.78, 8.05, z], 0.27, 0.31);
    }
  }

  function feedCells() {
    const x = -21.0;
    box(m.concrete, [15.35, 1.27, 65], [-21.1, 6.4, -479]);
    for (const [index, z] of [-456.2, -470.8, -489.0].entries()) {
      // Concrete foot, steel process hopper, inspection strip and lower outlet.
      box(m.concrete, [5.15, 2.4, 6.15], [x - 2.8, 7.85, z]);
      pipe(cladding, [x, 9.5, z], [x, 15.45, z], 1.35, 3.72);
      pipe(m.structure, [x, 15.45, z], [x, 16.0, z], 3.93);
      pipe(m.enamel, [x, 8.75, z], [x, 10.45, z], 1.45);
      for (const offsetZ of [-3.15, 3.15]) {
        member(m.structure, [x - 3, 7.1, z + offsetZ], [x - 1.87, 15.72, z + offsetZ], 0.57, 0.72);
        member(m.structure, [x + 3, 7.1, z + offsetZ], [x + 1.87, 15.72, z + offsetZ], 0.57, 0.72);
      }
      box(m.enamel, [5.0, 0.69, 0.61], [x, 14.3, z + 3.3]);
      box(glass, [2.7, 0.99, 0.2], [x, 14.24, z + 3.625]);
      if (index === 1) marker([x + 3.19, 14.85, z], [4.4, 1.15], '02', 'RÉCEPTION', Math.PI / 2);
    }

    // Carry material out of the feed cells on a supported rising conveyor.
    const feedStart: Point = [-24.9, 8.9, -451.9];
    const feedEnd: Point = [-24.9, 17.55, -522.8];
    member(belt, feedStart, feedEnd, 3.4, 0.25);
    for (const offsetX of [-1.74, 1.74]) {
      member(cladding, [feedStart[0]+offsetX, feedStart[1]-0.36, feedStart[2]],
        [feedEnd[0]+offsetX, feedEnd[1]-0.36, feedEnd[2]], 0.36, 0.67);
    }
    for (let i = 0; i <= 30; i++) {
      const t = i / 30;
      const y = THREE.MathUtils.lerp(feedStart[1], feedEnd[1], t);
      const z = THREE.MathUtils.lerp(feedStart[2], feedEnd[2], t);
      pipe(m.alloy, [-26.42, y + 0.08, z], [-23.39, y + 0.08, z], 0.115);
      if (i % 6 === 0) {
        member(m.structure, [-27.0, 6.6, z + 1.3], [-25.5, y - 0.33, z], 0.41, 0.61);
        member(m.structure, [-22.45, 6.6, z + 1.3], [-24.2, y - 0.33, z], 0.41, 0.61);
      }
    }
  }

  function transferBridge() {
    // The transfer crosses overhead after the closed hall opens.
    // Off-track machinery receives the belt and descends into the output area.
    const z = -522.6;
    box(m.concrete, [5.55, 18.9, 8.6], [-20.1, 9.2, z]);
    box(m.concrete, [6.3, 20.8, 10.0], [19.55, 10.1, z - 0.8]);
    box(m.structure, [6.94, 4.15, 10.6], [19.4, 19.9, z-0.8]);
    box(m.enamel, [7.16, 0.44, 10.65], [19.4, 22.12, z-0.8]);
    box(glass, [0.27, 2.18, 5.85], [15.78, 20.02, z-0.8]);

    box(m.structure, [35.65, 0.65, 3.91], [-1.45, 15.1, z]);
    box(belt, [35.52, 0.24, 2.30], [-1.45, 15.64, z]);
    box(cladding, [35.65, 0.24, 4.0], [-1.45, 18.65, z]);
    for (const side of [-1, 1]) {
      const edge = z + side * 1.84;
      box(m.enamel, [35.8, 0.46, 0.3], [-1.45, 18.46, edge]);
      box(cladding, [35.8, 0.25, 0.3], [-1.45, 15.66, edge]);
      for (let i = 0; i < 8; i++) {
        const a = -18.98 + i * 4.36;
        const y1 = i % 2 === 0 ? 15.7 : 18.45;
        const y2 = i % 2 === 0 ? 18.45 : 15.7;
        member(m.alloy, [a, y1, edge], [a + 4.36, y2, edge], 0.29, 0.33);
      }
    }
    box(gasket, [8.9, 1.83, 0.32], [-8.5, 16.81, z+2.0]);
    marker([-8.5, 16.81, z+2.19], [8.52, 1.42], '03', 'TRANSFERT');
    for (const x of [-11.3, -3.5, 4.3, 12.1]) {
      box(workLight, [3.15, 0.09, 0.46], [x, 14.74, z]);
    }

    // Three descending ducts carry the chosen streams beyond the scanner fascia.
    for (const x of [-8.5, 0, 8.5]) {
      member(m.alloy, [x, 18.9, -548], [x, 14.7, -570.8], 2.9, 2.9);
      member(gasket, [x, 18.4, -548], [x, 14.2, -570.8], 2.5, 0.42);
    }
    for (const side of [-1, 1]) {
      box(m.concrete, [5.09, 16.7, 8.8], [side * 16.5, 7.2, -569.0]);
      box(m.enamel, [6.15, 0.48, 9.1], [side * 16.5, 15.8, -569.0]);
    }
    box(m.structure, [32.1, 0.63, 2.34], [0, 15.21, -570]);
  }

  function scanStation() {
    // One structure spans the original three calibrated gates. All added
    // piers stand outside the deck, and fixtures clear the race camera and obstacles.
    const gateZ = -550;
    for (const side of [-1, 1]) {
      box(m.concrete, [2.5, 8.5, 3.25], [side * 14.85, 10.05, gateZ]);
      member(m.enamel, [side * 15.0, 13.5, gateZ], [side * 12.3, 18.7, gateZ], 1.1, 1.08);
      box(m.structure, [3.6, 0.72, 3.7], [side * 14.85, 14.52, gateZ]);
    }
    box(m.structure, [28.15, 1.03, 2.83], [0, 15.3, gateZ]);
    box(cladding, [25.2, 0.75, 2.82], [0, 18.64, gateZ]);
    box(m.enamel, [25.35, 0.29, 0.42], [0, 18.76, gateZ+1.53]);
    box(gasket, [13.2, 2.82, 0.46], [0, 17.22, gateZ+0.93]);
    marker([0, 17.22, gateZ+1.19], [12.54, 2.53], '3R', 'STATION DE TRI');
    for (const x of [-9.78, 0, 9.78]) {
      box(workLight, [3.21, 0.10, 0.42], [x, 14.75, gateZ+1.14]);
    }

    const paints = {
      BAC_JAUNE: new THREE.MeshStandardMaterial({ color: 0xddea30, roughness: 0.74, emissive: 0x444a09, emissiveIntensity: 0.32 }),
      OPTIQUE: new THREE.MeshStandardMaterial({ color: 0x3e80c7, roughness: 0.74, emissive: 0x193d66, emissiveIntensity: 0.42 }),
      REEMPLOI: new THREE.MeshStandardMaterial({ color: 0x00a77e, roughness: 0.74, emissive: 0x0a553d, emissiveIntensity: 0.36 }),
    };
    for (const gate of SORTING_PORTALS.filter(portal => portal.z === gateZ)) {
      const x = gate.x;
      const paint = paints[gate.kind];
      for (const offset of [-1, 1]) {
        const edgeX = x + offset * (gate.width * 0.5 - 1.1);
        const line = new THREE.PlaneGeometry(0.28, 11.8).rotateX(-Math.PI / 2);
        emit(line, paint, [edgeX, gate.yBase+0.016, gate.z+6.25], false);
      }
      for (const z of [-537.7, -541.0, -544.3]) {
        const shape = new THREE.Shape();
        shape.moveTo(-1.15, -0.52);
        shape.lineTo(0, 0.12);
        shape.lineTo(1.15, -0.52);
        shape.lineTo(1.15, -0.14);
        shape.lineTo(0, 0.50);
        shape.lineTo(-1.15, -0.14);
        shape.closePath();
        const arrow = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
        emit(arrow, paint, [x, gate.yBase+0.017, z], false);
      }
    }
  }

  return { intake, sortingHallShell, controlGallery, feedCells, transferBridge, scanStation };
}

export function buildSortingWorks(emit: ArchitectureMesh, materials: PlantMaterials) {
  const work = makeWorkshop(emit, materials);
  work.intake();
  work.sortingHallShell();
  work.controlGallery();
  work.feedCells();
  work.transferBridge();
  work.scanStation();
}
