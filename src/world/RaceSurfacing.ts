import * as THREE from 'three';

export type DeckFinish = 'concrete' | 'industrial' | 'descent';

export function paintRaceSurface(finish: DeckFinish) {
  const canvas = document.createElement('canvas');
  const width = canvas.width = 1024;
  const height = canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const color = {
    concrete: [83, 91, 93],
    industrial: [87, 98, 94],
    descent: [75, 88, 90],
  }[finish];

  // Fine mineral aggregate, mostly visible up close. Dark aggregate does not
  // repeat as a macro pattern when the surface is seen down the whole slope.
  let seed = 4939629;
  const noise = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const roughness = document.createElement('canvas');
  roughness.width = width;
  roughness.height = height;
  const finishCtx = roughness.getContext('2d')!;
  const colorPixels = ctx.createImageData(width, height);
  const roughPixels = finishCtx.createImageData(width, height);
  const isDescent = finish === 'descent';
  for (let y = 0; y < height; y++) {
    const slope = y / height;
    const flow = Math.sin(slope * Math.PI * 5) * 0.55 + Math.cos(slope * Math.PI * 16) * 0.45;
    for (let x = 0; x < width; x++) {
      const across = x / width;
      const i = (y * width + x) * 4;
      const grain = (noise() + noise() - 1) * 8;
      const patch = flow * Math.cos(across * Math.PI * 9) + Math.sin(slope * 11 + across * 24) * 0.48;
      const lane = Math.max(Math.cos(across * Math.PI * 6) - 0.15, 0);
      const hue = patch * (isDescent ? 7 : 4) - lane * 4;
      for (let channel = 0; channel < 3; channel++) colorPixels.data[i + channel] = color[channel] + grain + hue;
      const rough = (isDescent ? 154 : 165) - lane * 68 + patch * 22 + grain * 1.35;
      roughPixels.data[i] = rough;
      roughPixels.data[i + 1] = rough;
      roughPixels.data[i + 2] = rough;
      roughPixels.data[i + 3] = colorPixels.data[i + 3] = 255;
    }
  }
  ctx.putImageData(colorPixels, 0, 0);
  finishCtx.putImageData(roughPixels, 0, 0);

  if (finish !== 'descent') {
    ctx.fillStyle = '#00000026';
    for (const x of [208, 512, 814]) ctx.fillRect(x, 0, 2, height);
    for (const y of [0, 342, 684]) ctx.fillRect(0, y, width, 3);
    ctx.fillStyle = '#ffffff18';
    for (const y of [3, 345, 687]) ctx.fillRect(0, y, width, 1);
  }
  for (const x of [0, 947]) {
    ctx.fillStyle = finish === 'descent' ? '#263b3e' : '#a5a9a5';
    ctx.fillRect(x, 0, 77, height);
    ctx.fillStyle = finish === 'descent' ? '#e7f12d' : '#dfdfd4';
    ctx.fillRect(x === 0 ? 74 : 947, 0, finish === 'descent' ? 9 : 4, height);
    if (finish === 'descent') {
      ctx.fillStyle = '#e8e9de';
      for (let y = 0; y < height; y += 171) {
        ctx.fillRect(x + (x === 0 ? 21 : 42), y, 17, 20);
      }
    }
  }
  // Service verge: embedded drainage slots and paired survey marks, not a
  // bright centreline that might be mistaken for a shortcut or boost pad.
  for (const side of [0,1]) {
    const x=side?973:18;
    ctx.fillStyle='#566563'; ctx.fillRect(x-4,0,34,height);
    for (let y=4;y<height;y+=16) {
      ctx.fillStyle='#34423f';ctx.fillRect(x,y,26,7);
      ctx.fillStyle='#a5aba0';ctx.fillRect(x,y+7,26,1);
    }
    for (let y=56;y<height;y+=256) {
      ctx.fillStyle='#d6b553';ctx.fillRect(side?929:82,y,13,36);
      ctx.fillRect(side?929:82,y+43,13,8);
    }
  }
  if (finish === 'descent') {
    for (const y of [0, 342, 683]) {
      // Tapered expansion strips span the full lane. Satin stainless edges
      // read separately from the dark rubber joints and sealed deck panels.
      ctx.fillStyle = '#505857';
      ctx.fillRect(0, y, width, 4);
      ctx.fillStyle = '#a1a59f';
      ctx.fillRect(0, y + 4, width, 2);
      finishCtx.fillStyle = '#c0c0c0';
      finishCtx.fillRect(0, y, width, 4);
      finishCtx.fillStyle = '#6a6a6a';
      finishCtx.fillRect(0, y + 4, width, 2);
    }
    ctx.fillStyle = '#d8ddd5';
    for (const y of [64, 402, 744]) {
      ctx.fillRect(507, y, 10, 89);
      for (const x of [271, 740]) ctx.fillRect(x, y + 25, 13, 34);
    }
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(roughness);
  for (const tex of [map, roughnessMap]) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
  }
  return { map, roughnessMap };
}
