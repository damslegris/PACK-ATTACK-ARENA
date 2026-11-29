import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { START_SLOTS } from '../config/courseData';
import { PALETTE } from '../config/brand';

const top = 8.1;
const openingTop = 5.65;

function bentFrame(width: number, height: number, innerWidth: number, innerHeight: number, depth: number) {
  const shape = new THREE.Shape();
  const radius = 2.25;
  const innerRadius = 1.3;
  shape.moveTo(-width, 0);
  shape.lineTo(-width, height - radius);
  shape.quadraticCurveTo(-width, height, -width + radius, height);
  shape.lineTo(width - radius, height);
  shape.quadraticCurveTo(width, height, width, height - radius);
  shape.lineTo(width, 0);
  shape.lineTo(innerWidth, 0);
  shape.lineTo(innerWidth, innerHeight - innerRadius);
  shape.quadraticCurveTo(innerWidth, innerHeight, innerWidth - innerRadius, innerHeight);
  shape.lineTo(-innerWidth + innerRadius, innerHeight);
  shape.quadraticCurveTo(-innerWidth, innerHeight, -innerWidth, innerHeight - innerRadius);
  shape.lineTo(-innerWidth, 0);
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.085,
    bevelSize: 0.085,
    bevelSegments: 2,
    curveSegments: 12,
  });
}

function paintedWordmark(title: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = PALETTE.electricYellow;
  for (const x of [135, 251, 1700, 1816]) {
    ctx.beginPath();
    ctx.moveTo(x, 77);
    ctx.lineTo(x + 64, 77);
    ctx.lineTo(x + 132, 160);
    ctx.lineTo(x + 64, 243);
    ctx.lineTo(x, 243);
    ctx.lineTo(x + 68, 160);
    ctx.fill();
  }
  ctx.fillRect(568, 265, 912, 9);
  ctx.fillStyle = PALETTE.industrialWhite;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 900 210px PackDisplay, sans-serif';
  ctx.fillText(title, 1024, 167, 1110);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function buildRaceGate(title: string, deckHalfWidth: number): THREE.Group {
  const halfSpan = deckHalfWidth + 2.14;
  const openingHalfSpan = deckHalfWidth + 0.29;
  const gate = new THREE.Group();
  const enamel = new THREE.MeshStandardMaterial({ color: 0x008e61, metalness: 0.22, roughness: 0.35 });
  const seam = new THREE.MeshStandardMaterial({ color: 0x113e35, metalness: 0.38, roughness: 0.47 });
  const hardware = new THREE.MeshStandardMaterial({ color: 0x73847d, metalness: 0.76, roughness: 0.28 });
  const footing = new THREE.MeshStandardMaterial({ color: 0x303930, metalness: 0.24, roughness: 0.55 });
  const marker = new THREE.MeshStandardMaterial({ color: 0xe9ff00, roughness: 0.39 });
  const lamp = new THREE.MeshStandardMaterial({ color: 0xffffe2, emissive: 0xffe5a0, emissiveIntensity: 1.3, roughness: 0.25 });

  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    gate.add(mesh);
    return mesh;
  };

  add(bentFrame(halfSpan, top, openingHalfSpan, openingTop, 1.98), enamel, 0, 0.14, -1.045);
  add(bentFrame(halfSpan - 0.20, top - 0.18, openingHalfSpan + 0.22, openingTop + 0.20, 0.14), seam, 0, 0.16, 0.99);
  add(bentFrame(halfSpan - 0.31, top - 0.29, openingHalfSpan + 0.34, openingTop + 0.31, 0.045), enamel, 0, 0.16, 1.17);

  const mark = add(new THREE.PlaneGeometry(17.6, 2.02), new THREE.MeshStandardMaterial({
    map: paintedWordmark(title), alphaTest: 0.48, roughness: 0.50, polygonOffset: true, polygonOffsetFactor: -1,
  }), 0, 6.97, 1.31);
  mark.castShadow = false;

  for (const side of [-1, 1]) {
    const x = side * (deckHalfWidth + 1.42);
    add(new RoundedBoxGeometry(2.65, 0.34, 3.1, 2, 0.10), hardware, x, 0.17, -0.03);
    add(new RoundedBoxGeometry(2.42, 0.46, 2.55, 2, 0.08), footing, x, 0.50, -0.05);
    add(new RoundedBoxGeometry(2.62, 0.13, 2.69, 1, 0.033), marker, x, 0.77, -0.05);
    for (const y of [1.12, 3.55, 5.15]) {
      add(new THREE.BoxGeometry(1.56, 0.026, 0.031), seam, x, y, 1.291);
      for (const dx of [-0.69, 0.69]) {
        const rivet = add(new THREE.CylinderGeometry(0.054, 0.054, 0.035, 6), hardware, x + dx, y + 0.12, 1.307);
        rivet.rotation.x = Math.PI * 0.5;
      }
    }
    add(new RoundedBoxGeometry(0.105, 2.25, 0.07, 1, 0.025), marker, x - side * 0.58, 2.16, 1.33);
    add(new RoundedBoxGeometry(1.0, 0.28, 0.18, 1, 0.05), footing, x, 4.09, 1.31);
    add(new THREE.BoxGeometry(0.75, 0.08, 0.05), lamp, x, 4.09, 1.42);
  }
  add(new RoundedBoxGeometry(4.1, 0.22, 0.45, 1, 0.06), footing, 0, 5.63, 0.59);
  add(new THREE.BoxGeometry(3.73, 0.075, 0.06), lamp, 0, 5.63, 0.83);
  return gate;
}

function createSlateSurface(width: number, depth: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = Math.min(4096, Math.round(2048 * depth / width));
  const ctx = canvas.getContext('2d')!;
  const tileWidth = Math.round(2.75 / width * canvas.width);
  const tileLength = Math.round(2.9 / depth * canvas.height);

  for (let y = 0, row = 0; y < canvas.height; y += tileLength, row++) {
    for (let x = -tileWidth / 2, col = 0; x < canvas.width; x += tileWidth, col++) {
      const value = 79 + ((row * 7 + col * 11) % 13);
      const glaze = ctx.createLinearGradient(x, y, x + tileWidth, y + tileLength);
      glaze.addColorStop(0, `rgb(${value - 3},${value},${value + 8})`);
      glaze.addColorStop(1, `rgb(${value + 9},${value + 9},${value + 13})`);
      ctx.fillStyle = glaze;
      ctx.fillRect(x, y, tileWidth + 1, tileLength + 1);
      ctx.strokeStyle = '#4e5560';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, tileWidth, tileLength);
    }
  }

  // Seeded aggregate makes a repeatable surface at all launch and capture times.
  let noise = 1582;
  const random = () => {
    noise = (Math.imul(noise, 1664525) + 1013904223) >>> 0;
    return noise / 4294967296;
  };
  for (let i = 0; i < 23000; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(197,194,179,.12)' : 'rgba(26,34,46,.11)';
    ctx.fillRect(random() * canvas.width, random() * canvas.height, 1 + random() * 3.2, 1 + random() * 3.7);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { canvas, ctx, texture };
}

export function paintStartingGrid(width: number, nearZ: number, farZ: number): THREE.CanvasTexture {
  const {canvas, ctx, texture} = createSlateSurface(width, nearZ - farZ);
  const u = (x: number) => (x / width + 0.5) * canvas.width;
  const v = (z: number) => (z - farZ) / (nearZ - farZ) * canvas.height;
  const rect = (color: string, x: number, z: number, w: number, d: number) => {
    ctx.fillStyle = color;
    ctx.fillRect(u(x), v(z), w / width * canvas.width, d / (nearZ - farZ) * canvas.height);
  };

  for (const side of [-1, 1]) {
    rect('#cfcfca', side * (width * 0.5 - .29) - .055, farZ, .11, nearZ - farZ);
  }
  for (const [index,{x,z}] of START_SLOTS.entries()) {
    const player = index === 3;
    const paint = player ? '#fff4a3' : '#e6e9ea';
    const edge = .67;
    const length = .85;
    if (player) {
      ctx.shadowBlur = 30;
      ctx.shadowColor = '#ffc000';
      const amber = '#ffbf13';
      rect(amber, x-edge-.032, z-length, .15, 2*length);
      rect(amber, x+edge-.112, z-length, .15, 2*length);
      rect(amber, x-edge, z+length-.11, 2*edge, .15);
    }
    rect(paint, x-edge, z-length, .081, 2*length);
    rect(paint, x+edge-.077, z-length, .081, 2*length);
    rect(paint, x-edge, z+length-.08, 2*edge, .08);
    if (player) {
      rect(paint, x-edge, z-length, .34, .088);
      rect(paint, x+edge-.34, z-length, .34, .088);
    }
    ctx.shadowBlur = 0;
  }

  // Ref 09 is a rear forming datum, not the timing gantry. All 12 toes
  // stay in their original boxes. The 07 strip nicked the rear box line
  // (10.60+.85=11.45). Use square checks BEHIND every bracket, like 09.
  const tiles=38, check=width/tiles, rear=Math.max(...START_SLOTS.map(s=>s.z))+.85+.24;
  rect('#d9ddd2',-width/2,rear-.06,width,.045);
  const tick=-6.65;
  for(const k of [-1,1]){const at=k*(width*.5-1.45);
    rect('#ffd536',at-1.13,tick,2.26,.14);
    ctx.fillStyle='#fff7cf';ctx.font=`italic 900 ${Math.round(.38/(nearZ-farZ)*canvas.height)}px PackDisplay, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('DÉPART',u(at),v(tick+.46),2.09/width*canvas.width);
  }
  for (let col=0; col<tiles; col++) {
    const d=width/tiles;
    for (let row=0; row<2; row++) {
      rect((col+row)%2 === 0 ? '#eeede7' : '#313b45', (col-tiles/2)*d, rear+row*check, d, check);
    }
  }
  for (const z of [3.55, .18, -3.78, -7.8]) {
    ctx.fillStyle = '#f2c416';
    ctx.beginPath();
    for (const [x,d] of [[-1.33,.56],[0,-.50],[1.33,.56],[1.33,1.03],[0,-.02],[-1.33,1.03]]) ctx.lineTo(u(x),v(z+d));
    ctx.fill();
  }
  return texture;
}

export function paintStartRamp(): THREE.CanvasTexture {
  const {canvas, ctx, texture} = createSlateSurface(15.6,13);
  const w=canvas.width;
  const h=canvas.height;
  ctx.fillStyle = '#edbf16';
  ctx.fillRect(w*.005,0,w*.085,h);
  ctx.fillRect(w*.910,0,w*.085,h);
  for (const y of [.20,.40,.60,.80]) {
    ctx.beginPath();
    for (const [u,v] of [[.40,.046],[.50,-.048],[.60,.046],[.60,.092],[.50,0],[.40,.092]]) ctx.lineTo(w*u,h*(y+v));
    ctx.fill();
  }
  return texture;
}
