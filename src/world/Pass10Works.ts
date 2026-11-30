import * as THREE from 'three';
import { DECK_SEGMENTS, deckCenterAt, MOVING_PLATFORMS, PUSHER_BLOCKS, SORTING_PORTALS } from '../config/courseData';
import type { IndustrialMaterials } from './IndustrialMaterials';
import { box, member, round } from './ProcessingArchitecture';
import type { ArchitectureMesh } from './ProcessingArchitecture';

type Point = readonly [number, number, number];
type Side = -1 | 1;
const SIDES = [-1, 1] as const;

/**
 * Equipment uses the same station coordinates as the running surfaces and
 * transport mechanisms. The course builder maps the assembled modules to the
 * world. Walls and columns stay outside the running envelope; only apparatus
 * already modelled by the race physics enters it at racer height.
 */
export function buildPass10Works(emit: ArchitectureMesh, m: IndustrialMaterials, placeBaler: (x:number,y:number,z:number)=>void) {
  const carbon = new THREE.MeshStandardMaterial({ color: 0x122220, roughness: 0.82 });
  const rubber = m.rubber;
  const lamps = new THREE.MeshStandardMaterial({
    color: 0xf8edc3, emissive: 0xffe7a6, emissiveIntensity: 1.4, roughness: 0.4,
  });
  const signals = new THREE.MeshStandardMaterial({
    color: 0xffb433, emissive: 0xff6f16, emissiveIntensity: 0.76, roughness: 0.38,
  });
  const paint = new THREE.MeshStandardMaterial({ color: 0xe5ef29, roughness: 0.74 });

  function envelope(z: number, depth = 0) {
    const spans = DECK_SEGMENTS.filter(s => s.zStart >= z - depth && s.zEnd <= z + depth);
    if (!spans.length) return;
    let left = Infinity, right = -Infinity, low = Infinity, high = -Infinity;
    for (const s of spans) {

      for (const station of [z - depth, z + depth]) {
        left = Math.min(left, deckCenterAt(s,station) - s.width*.5);
        right = Math.max(right, deckCenterAt(s,station) + s.width*.5);
        const t = THREE.MathUtils.clamp((s.zStart - station) / (s.zStart - s.zEnd), 0, 1);
        const y = THREE.MathUtils.lerp(s.yStart, s.yEnd, t);
        low = Math.min(low, y);
        high = Math.max(high, y);
      }
    }
    return { left, right, low, high, x: (right + left) * 0.5 };
  }

  function plate(position: Point, width: number, number: string, name: string, detail: string) {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 192;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#132c27';
    ctx.fillRect(0, 0, 768, 192);
    ctx.strokeStyle = '#57a991';
    ctx.lineWidth = 5;
    ctx.strokeRect(7, 7, 754, 178);
    ctx.fillStyle = '#f4ff00';
    ctx.beginPath();
    ctx.moveTo(8, 8);
    ctx.lineTo(198, 8);
    ctx.lineTo(153, 184);
    ctx.lineTo(8, 184);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#101c18';
    ctx.font = 'italic 900 96px PackDisplay, sans-serif';
    ctx.fillText(number, 29, 125, 112);
    ctx.fillStyle = '#f1f7ed';
    ctx.font = 'italic 900 58px PackDisplay, sans-serif';
    ctx.fillText(name, 208, 90, 527);
    ctx.fillStyle = '#f4ff00';
    ctx.font = 'bold 28px monospace';
    ctx.fillText(detail, 214, 143, 501);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const material = new THREE.MeshStandardMaterial({
      map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.27, metalness: 0, roughness: 0.7,
    });
    const height = width * 0.25;
    box(emit, carbon, [width + 0.16, height + 0.17, 0.17], [position[0], position[1], position[2] - 0.09]);
    emit(new THREE.PlaneGeometry(width, height), material, position, false, true);
  }

  function strip(size: Point, position: Point) {
    emit(new THREE.BoxGeometry(...size), lamps, position, false);
  }

  function jumpMark(x: number, z: number, word: string, width: number) {
    const floor = DECK_SEGMENTS.find(d => d.zStart >= z && d.zEnd <= z && Math.abs(x - deckCenterAt(d,z)) <= d.width * 0.5);
    if (!floor) return;
    const length = floor.zStart - floor.zEnd;
    const grade = (floor.yEnd - floor.yStart) / length;
    const y = floor.yStart + grade * (floor.zStart - z) + 0.07;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#ffda42';
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#252520';
    for (let x = -60; x < 552; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 32, 0);
      ctx.lineTo(x + 70, 36);
      ctx.lineTo(x + 38, 36);
      ctx.closePath();
      ctx.fill();
    }
    // Read at a grazing angle. The outline describes a launch edge;
    // reverse teeth warn of counterflow, paired tongues indicate a transfer.
    const poly=(pts:number[][])=>{ctx.beginPath();for(const [i,[u,v]] of pts.entries())i?ctx.lineTo(u,v):ctx.moveTo(u,v);ctx.closePath();ctx.fill();};
    if(word==='SAUT'){for(const k of [0,1]){const y=183-k*67;poly([[76,y+31],[256,y-44],[436,y+31],[436,y+56],[256,y-15],[76,y+56]]);}}
    else if(word==='CONTREFLUX'){for(const x of [104,218,332])poly([[x,72],[x+45,114],[x+90,72],[x+90,147],[x+45,192],[x,147]]);}
    else if(word==='PONT MOBILE'){for(const x of [83,283])poly([[x,204],[x+53,126],[x+16,126],[x+78,64],[x+137,126],[x+103,126],[x+49,204]]);}
    else for(const y of [84,142,199])poly([[90,y+28],[256,y-21],[422,y+28],[422,y+46],[256,y],[90,y+46]]);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshStandardMaterial({ map, roughness: 0.78 });
    const mesh = new THREE.PlaneGeometry(width, 2.2).rotateX(-Math.PI * 0.5 + Math.atan(grade));
    emit(mesh, material, [x, y, z], false, true);
  }

  function beltHousing(z: number, side: Side) {
    const e = envelope(z, 4.6);
    if (!e) return;
    const inner = side < 0 ? e.left - 0.76 : e.right + 0.76;
    const x = inner + side * 1.36;
    const y = e.high;
    box(emit, m.structure, [2.6, 5.4, 7.6], [x, y + 2.0, z], 0.12);
    box(emit, m.enamel, [2.72, 0.68, 7.95], [x, y + 4.55, z], 0.12);
    const face = inner - side * 0.02;
    for (const dz of [-3.5, 0, 3.5]) {
      box(emit, m.alloy, [0.17, 3.3, 0.18], [face, y + 1.73, z + dz], 0.025);
    }
    box(emit, m.safety, [0.16, 0.22, 7.6], [face, y + 0.44, z], 0.024);
    box(emit, m.enamel, [0.15, 1.14, 7.5], [face, y + 3.75, z], 0.034);
    strip([0.12, 0.13, 6.03], [face - side * 0.10, y + 3.0, z]);
  }

  function serviceRail(a: Point, b: Point) {
    const span = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const count = Math.max(1, Math.ceil(span / 2.1));
    for (const h of [0.58, 1.10]) {
      member(emit, m.safety, [a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.11);
    }
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const x = THREE.MathUtils.lerp(a[0], b[0], t);
      const y = THREE.MathUtils.lerp(a[1], b[1], t);
      const z = THREE.MathUtils.lerp(a[2], b[2], t);
      box(emit, m.safety, [0.11, 1.16, 0.12], [x, y + 0.57, z]);
    }
  }

  function compressionCell(z: number, mirror: Side) {
    const e = envelope(z, 4.8);
    if (!e) return;
    const x = (mirror < 0 ? e.left : e.right) + mirror * 2.55;
    const y = e.low - 0.2;
    // The PC-02 baked assembly occupies the original cell's 4.1 × 8.1 m pad.
    placeBaler(x,y,z);
  }

  function transferPortal(z: number, index: string, title: string, detail: string, style: 'intake' | 'bridge' | 'drop') {
    const e = envelope(z, 3.65);
    if (!e) return;
    const left = e.left - 1.28, right = e.right + 1.28, span = right - left;
    const clear = e.high + (style === 'drop' ? 5.7 : style === 'bridge' ? 5.9 : 4.7);
    const foot = e.low - 1.8;
    const beamDepth = style === 'bridge' ? 4.4 : 2.8;
    const thickness = style === 'drop' ? 1.05 : 1.43;
    for (const side of SIDES) {
      const x = side < 0 ? left : right;
      box(emit, m.concrete, [2.15, 1.68, 3.48], [x, foot + 0.9, z], 0.14);
      // Cast fork and hollow shoulder, backed by the second load web.
      const H=clear-foot, sh=new THREE.Shape();const outline=[[-.82,1.44],[.84,1.44],[1.03,2.09],[.66,H-2.15],[1.92,H-.72],[1.87,H+.59],[.91,H+1.1],[-.91,H+.62],[-.84,H-.66],[-.48,2.4]];
      for(const [i,[u,v]] of outline.entries())i?sh.lineTo(x-side*u,foot+v):sh.moveTo(x-side*u,foot+v);sh.closePath();
      const hole=new THREE.Path();hole.absellipse(x-side*.14,clear-2.02,.19,.76,0,Math.PI*2,false,0);sh.holes.push(hole);
      for(const dz of [-.93,.91])emit(new THREE.ExtrudeGeometry(sh,{depth:.53,bevelEnabled:true,bevelSize:.07,bevelThickness:.055,bevelSegments:2,curveSegments:9}),m.enamel,[0,0,z+dz-.27]);
      box(emit,m.structure,[1.11,.65,2.42],[x,foot+1.83,z],.12);box(emit,m.enamel,[1.14,1.19,2.14],[x,clear-.53,z],.13);
      box(emit, m.structure, [1.17, 2.45, 0.18], [x, e.low + 1.8, z + 1.35], 0.04);
      box(emit, m.safety, [1.61, 0.26, 2.71], [x, e.low + 0.42, z], 0.05);
      for (const dy of [1.62, 2.21, 2.8]) {
        box(emit, m.alloy, [0.69, 0.092, 0.15], [x, e.low + dy, z + 1.47]);
      }
      member(emit, m.structure, [x, clear - 0.42, z + 0.88], [x - side * 1.78, clear + 0.78, z + 0.88], 0.32, 0.33);
      box(emit, signals, [0.34, 0.30, 0.08], [x - side * 0.75, clear - 0.58, z + 1.42], 0.032);
    }
    box(emit, m.structure, [span + 1.25, thickness, beamDepth], [e.x, clear + thickness * 0.5, z], 0.13);
    const face=Math.min(10.8,span*.7),axis=e.x+(title==='ASCENSION'?-2.15:0);
    const outer=span*.5+.825;
    // Rebate the fascia into two wings. The brow no longer passes through
    // the printed cassette (including on oblique approach at −801 / −960).
    for(const hand of SIDES){const inside=axis+hand*(face*.5+.18),outside=e.x+hand*outer;box(emit,m.enamel,[Math.abs(outside-inside),.52,beamDepth+.46],[(inside+outside)*.5,clear+thickness+.14,z],.115);}
    box(emit, m.safety, [span + 1.26, 0.17, 0.22], [e.x, clear + thickness - 0.01, z + beamDepth * 0.52], 0.024);
    strip([span * 0.78, 0.09, 0.28], [e.x, clear - 0.035, z + beamDepth * 0.28]);
    plate([axis, clear + 0.65, z + beamDepth * .5 + .46], Math.min(10.8, span * 0.7), index, title, detail);
    if (style === 'bridge') {
      const y = clear + thickness + 0.35;
      serviceRail([left, y, z - 1.58], [right, y, z - 1.58]);
      for (const side of SIDES) {
        box(emit, m.cladding, [1.0, 1.1, 2.0], [e.x + side * span * 0.42, y + 0.54, z]);
      }
    }
  }

  function motorWing(x: number, y: number, z: number, side: Side) {
    const frontZ = z + 1.95;
    box(emit, m.concrete, [3.42, 0.71, 4.04], [x, y + 0.31, z], 0.09);
    box(emit, m.enamel, [3.03, 2.59, 3.53], [x, y + 1.94, z], 0.15);
    box(emit, m.safety, [3.25, 0.25, 3.77], [x, y + 3.28, z], 0.04);
    box(emit, carbon, [2.31, 1.44, 0.33], [x, y + 1.76, frontZ - 0.17], 0.14);
    box(emit, rubber, [1.96, 0.18, 0.62], [x, y + 1.09, frontZ + 0.17], 0.026);
    box(emit, m.alloy, [2.16, 0.15, 0.17], [x, y + 2.45, frontZ + 0.02], 0.024);
    box(emit, signals, [0.40, 0.25, 0.17], [x - side * 1.05, y + 2.86, frontZ - 0.02], 0.03);
    round(emit, m.enamel, [x + side * 0.85, y + 3.73, z], 0.38, 0.73, 'y');
    round(emit, m.alloy, [x + side * 0.85, y + 4.18, z], 0.51, 0.18, 'y');
  }

  function transverseTransfer(z: number, y: number, xBase: number, amplitude: number, cargoWidth: number) {
    const e = envelope(z, 2.5);
    if (!e) return;
    const x0 = Math.min(e.left - 0.95, xBase - amplitude - cargoWidth * 0.5);
    const x1 = Math.max(e.right + 0.95, xBase + amplitude + cargoWidth * 0.5);
    for (const side of SIDES) {
      const x = (side < 0 ? x0 : x1) + side * 1.63;
      motorWing(x, y - 0.36, z, side);
      const inner = (side < 0 ? x0 : x1) + side * 0.54;
      box(emit, m.structure, [1.12, 0.26, 2.37], [inner, y + 0.05, z], 0.05);
      round(emit, m.alloy, [inner, y + 0.19, z], 0.18, 2.04, 'z');
      strip([0.12, 0.10, 1.34], [inner - side * 0.30, y + 0.24, z]);
    }
    // Yellow boundary hatching is flat and stays outside the running surface
    // on steep grades, where painted deck arrows remain the visual cue.
    if (e.high - e.low < 0.16) {
      for (const side of SIDES) {
        const edge = side < 0 ? e.left : e.right;
        for (const dz of [-1.65, 1.65]) {
          const slab = new THREE.BoxGeometry(1.13, 0.012, 0.20);
          slab.rotateY(side * -0.48);
          emit(slab, paint, [edge - side * 0.77, y + 0.026, z + dz], false);
        }
      }
    }
  }

  function trussDeck(z: number, x: number, y: number, width: number, span: number) {
    const left = x - width * 0.43, right = x + width * 0.43;
    for (const sx of [left, right]) {
      const far = z - span * 0.5, near = z + span * 0.5;
      member(emit, m.enamel, [sx, y - 2.18, far], [sx, y - 2.18, near], 0.25);
      const beams = Math.ceil(span / 2.1);
      for (let i = 0; i < beams; i++) {
        const fromZ = near - i * span / beams;
        const toZ = near - (i + 1) * span / beams;
        const h = i % 2 ? 0.86 : 2.17;
        member(emit, m.structure, [sx, y - h, fromZ], [sx, y - (3.03 - h), toZ], 0.15);
      }
    }
    box(emit, m.concrete, [Math.min(3.5, width * 0.63), 3.8, 2.6], [x, y - 3.49, z], 0.14);
    box(emit, m.safety, [Math.min(3.76, width * 0.66), 0.23, 2.73], [x, y - 1.56, z], 0.047);
    for (const side of SIDES) {
      const sx = side < 0 ? left : right;
      member(emit, m.structure, [x, y - 3.2, z], [sx, y - 1.45, z], 0.23);
    }
  }

  function climbWinch(z: number, side: Side) {
    const e = envelope(z, 4.0);
    if (!e) return;
    const x = (side < 0 ? e.left : e.right) + side * 2.42;
    const foot = e.low - 6.5, high = e.high + 4.1;
    box(emit, m.concrete, [3.33, 3.62, 3.8], [x, foot, z], 0.14);
    for (const dz of [-1.22, 1.22]) {
      box(emit, m.structure, [1.66, high - foot, 0.58], [x, (high + foot) / 2, z + dz], 0.07);
      box(emit, m.enamel, [1.83, 0.56, 0.64], [x, high - 2.4, z + dz], 0.08);
    }
    member(emit, m.enamel, [x, foot + 2.2, z - 1.2], [x, high - 1.1, z + 1.2], 0.28, 0.30);
    box(emit, m.enamel, [3.38, 1.45, 3.8], [x, high, z], 0.19);
    box(emit, m.cladding, [3.62, 0.27, 3.99], [x, high + 0.74, z], 0.08);
    round(emit, m.alloy, [x - side * 1.77, high, z], 0.63, 0.34, 'x');
    round(emit, m.safety, [x - side * 1.98, high, z], 0.36, 0.17, 'x');
    round(emit, carbon, [x - side * 1.27, high - 3.5, z], 0.07, 5.64, 'y');
    box(emit, m.safety, [0.48, 1.13, 1.28], [x - side * 1.32, high - 4.55, z], 0.06);
    strip([0.13, 0.11, 2.00], [x - side * 1.46, high + 0.57, z]);
  }

  function descentBeacon(z: number, side: Side) {
    const e = envelope(z, 1.9);
    if (!e) return;
    const x = (side < 0 ? e.left : e.right) + side * 1.18;
    const y = e.high;
    box(emit, m.structure, [0.84, 1.36, 1.73], [x, y + 0.61, z], 0.09);
    box(emit, m.safety, [0.92, 0.22, 1.82], [x, y + 1.25, z], 0.08);
    for (const dz of [-0.46, 0, 0.46]) {
      box(emit, signals, [0.13, 0.37, 0.24], [x - side * 0.46, y + 0.88, z + dz], 0.02);
    }
  }

  function liftCradles() {
    for (const platform of MOVING_PLATFORMS) {
      const half = platform.width * 0.5;
      for (const t of [0.23, 0.76]) {
        const z = THREE.MathUtils.lerp(platform.zStart, platform.zEnd, t);
        const y = platform.yBase - 1.12 - (platform.moveAxis === 'y' ? platform.amplitude : 0);
        const reach = platform.moveAxis === 'x' ? platform.amplitude : 0;
        box(emit, m.enamel, [platform.width + reach * 2, 0.38, 1.65], [platform.xBase, y, z], 0.08);
        box(emit, m.safety, [platform.width + reach * 2, 0.14, 0.17], [platform.xBase, y + 0.15, z + 0.76]);
        for (const side of SIDES) {
          const x = platform.xBase + side * (half - 0.42);
          box(emit, m.structure, [0.58, 4.1, 0.68], [x, y - 2.21, z], 0.06);
          round(emit, m.alloy, [x, y - 1.15, z], 0.19, 2.11, 'y');
          box(emit, m.concrete, [1.24, 0.55, 1.2], [x, y - 4.18, z], 0.08);
        }
      }
    }
  }

  function sortPlenum(z: number, y: number, x: number, width: number) {
    // The paired fascia sits behind the original gate. Its header clears the
    // visible portal signage and ties both mouths to one extraction assembly.
    const rimZ = z - 3.4;
    const top = y + 7.8;
    box(emit, m.enamel, [width, 0.46, 4.35], [x, top, rimZ], 0.16);
    box(emit, m.structure, [width - 0.48, 0.65, 3.97], [x, top - 0.53, rimZ], 0.10);
    box(emit, m.safety, [width - 0.20, 0.16, 0.21], [x, top + 0.072, rimZ + 2.18], 0.04);
    strip([width - 1.3, 0.06, 0.20], [x, top - 0.89, rimZ + 1.06]);
    for (const side of SIDES) {
      const cx = x + side * (width * 0.33);
      const exit = x + side * (width * 0.5 + 2.0);
      round(emit, m.alloy, [cx, top + 0.62, rimZ], 0.62, 1.26, 'y');
      round(emit, m.enamel, [cx, top + 1.19, rimZ], 0.72, 0.28, 'y');
      member(emit, m.enamel, [cx, top + 1.2, rimZ], [exit, top + 1.2, rimZ - 0.85], 1.01, 0.88);
      member(emit, m.structure, [exit, top + 1.25, rimZ - 0.85], [exit, y - 1.1, rimZ - 0.85], 1.27);
    }
  }

  function descentHead(z: number, side: Side) {
    const e = envelope(z, 4.4);
    if (!e) return;
    const edge = side < 0 ? e.left : e.right;
    const x = edge + side * 3.04;
    const y = e.high + 3.4;
    const zFace = z + 2.94;
    box(emit, m.structure, [3.25, 8.2, 6.26], [x, y - 4.96, z], 0.2);
    box(emit, m.enamel, [5.23, 5.54, 5.79], [x, y, z], 0.24);
    box(emit, m.cladding, [5.47, 0.43, 6.02], [x, y + 2.85, z], 0.105);
    box(emit, m.safety, [5.57, 0.26, 6.10], [x, y - 2.49, z], 0.07);
    round(emit, m.structure, [x, y + 0.23, zFace], 1.68, 0.22, 'z');
    round(emit, m.alloy, [x, y + 0.23, zFace + 0.13], 1.47, 0.24, 'z');
    round(emit, carbon, [x, y + 0.23, zFace + 0.26], 1.25, 0.12, 'z');
    // An off-axis spider is readable as a locked industrial grille.
    for (let i = 0; i < 5; i++) {
      const phase = i * Math.PI * 0.4;
      member(emit, m.alloy, [x, y + 0.21, zFace + 0.38],
        [x + Math.sin(phase) * 1.15, y + 0.21 + Math.cos(phase) * 1.15, zFace + 0.38], 0.12);
    }
    round(emit, m.safety, [x, y + 0.23, zFace + 0.41], 0.29, 0.15, 'z');
    strip([0.22, 0.15, 3.59], [x - side * 2.41, y - 2.13, z - 0.14]);
  }

  // Named transitions read as equipment, with each sequence exposing either
  // the planted machines or the structure that carries the racing surface.
  transferPortal(-67, '02', 'COMPRESSION', 'CHICANE', 'intake');
  for (const [z, side] of [[-82, -1], [-96, 1], [-119, -1], [-139, 1]] as const) compressionCell(z, side);
  transferPortal(-151, '03', 'CONVOYEURS', 'ROULEAUX  /  TRANSFERT', 'intake');
  compressionCell(-176, -1);
  compressionCell(-218, 1);
  for (const z of [-175, -182, -189, -196]) beltHousing(z, 1);
  for (const z of [-220, -227, -234]) beltHousing(z, -1);
  transferPortal(-239, '03', 'COLLECTE', 'REGROUPEMENT DES VOIES', 'bridge');
  transferPortal(-299, '04', 'LEVAGE', 'PASSERELLES  /  SAUTS', 'bridge');
  for (const z of [-332, -339, -346]) beltHousing(z, -1);
  liftCradles();
  transferPortal(-417, '04', 'DÉCHARGEMENT', 'VERS LE TRI', 'bridge');

  for (const deck of DECK_SEGMENTS) {
    if (deck.id.includes('_crown_') || deck.id.includes('_mail_') || deck.id.includes('_dispatch_')) continue; // Purpose-built carriers.
    if (deck.section !== 4 && deck.section !== 7 && deck.section !== 9) continue;
    const length = deck.zStart - deck.zEnd;
    const count = Math.max(1, Math.floor(length / 14));
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const span = Math.min(7.8, length * 0.78);
      const fallAcrossSpan = Math.abs(deck.yEnd - deck.yStart) * span / (2 * length);
      trussDeck(THREE.MathUtils.lerp(deck.zStart, deck.zEnd, t), deck.xCenter,
        THREE.MathUtils.lerp(deck.yStart, deck.yEnd, t) - fallAcrossSpan, deck.width, span);
    }
  }

  transferPortal(-612, '06', 'TRANSFERT', 'CONVOYEURS TRANSVERSAUX', 'intake');
  compressionCell(-679, 1);
  compressionCell(-702, -1);
  transferPortal(-745, '06', 'AIGUILLAGE', 'CONTOURNEMENT', 'bridge');
  transferPortal(-801, '07', 'ASCENSION', 'PLATEFORMES MÉCANIQUES', 'bridge');
  for (const [z, side] of [[-825, -1], [-847, 1], [-872, 1], [-905, -1], [-929, 1], [-951, -1]] as const) {
    climbWinch(z, side);
  }
  transferPortal(-960, '08', 'PLONGÉE', 'DESCENTE HAUTE VITESSE', 'drop');
  descentHead(-1008, -1);
  descentHead(-1055, 1);
  descentHead(-1102, -1);
  for (const [z, side] of [[-983, -1], [-1004, 1], [-1034, -1], [-1058, 1], [-1081, -1], [-1111, 1], [-1134, -1]] as const) {
    descentBeacon(z, side);
  }
  transferPortal(-1143, '09', 'EXPÉDITION', 'SÉPARATION DES VOIES', 'intake');
  transferPortal(-1190, '09', 'RACCOURCI', 'VOIE CENTRALE  /  SAUT', 'bridge');
  transferPortal(-1256, '09', 'SPRINT FINAL', 'DERNIER TRI', 'bridge');
  for (const [x, z, text, width] of [
    [0, -157, 'EXPRESS', 3.9], [0, -183.8, 'SAUT', 3.8], [0, -221.8, 'SAUT', 3.8],
    [5.5, -211, 'CONTREFLUX', 4.8], [0, -294.5, 'PONT MOBILE', 4.3],
    [0, -318.5, 'SAUT', 3.8], [0, -372.8, 'SAUT', 3.8],
    [0, -814.8, 'SAUT', 3.3], [0, -1005.8, 'SAUT', 3.4],
    [0, -1185.4, 'SAUT', 3.9], [0, -1241.4, 'SAUT', 3.7],
  ] as const) jumpMark(x, z, text, width);

  for (const block of PUSHER_BLOCKS) {
    if (block.cargo) transverseTransfer(block.z, block.yBase, block.xBase, block.amplitudeX, block.width);
  }
  const stations = new Set(SORTING_PORTALS.map(gate => gate.z));
  for (const z of stations) {
    const gates = SORTING_PORTALS.filter(gate => gate.z === z);
    if (gates.length !== 2) continue;
    const [left, right] = gates;
    sortPlenum(z, Math.max(left.yBase, right.yBase), (left.x + right.x) * 0.5,
      right.x - left.x + (left.width + right.width) * 0.5 + 1.4);
  }
}
