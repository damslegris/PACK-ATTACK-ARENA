import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('..', import.meta.url));
const { values } = parseArgs({ options: {
  baseline: { type: 'string' },
  candidate: { type: 'string', default: root },
  out: { type: 'string', default: 'presentation/pass10' },
} });
if (!values.baseline) throw Error('Pass a fea9242 source export with --baseline <directory>');

async function loadCourse(directory) {
  const source = resolve(directory);
  const hasCurve = existsSync(join(source, 'src/config/courseSpace.ts'));
  const { outputFiles } = await build({
    stdin: {
      contents: 'export * from "./src/config/courseData.ts";' +
        (hasCurve ? 'export { courseFrame } from "./src/config/courseSpace.ts";' : ''),
      resolveDir: source,
    },
    bundle: true, write: false, platform: 'node', format: 'esm',
  });
  const data = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`);
  const frame = data.courseFrame ?? (z => ({ x: 0, z, yaw: 0 }));
  const point = (x, z) => {
    const f = frame(z);
    return [f.x + Math.cos(f.yaw) * x, -(f.z - Math.sin(f.yaw) * x)];
  };
  return { ...data, point, frame };
}

const [before, after] = await Promise.all([loadCourse(values.baseline), loadCourse(values.candidate)]);
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const n = x => Number(x.toFixed(2));
const pathPoints = points => points.map(([x, y]) => `${n(x)},${n(y)}`).join(' ');
const drawText = (x, y, value, cls = 'label', extra = '') =>
  `<text x="${n(x)}" y="${n(y)}" class="${cls}" ${extra}>${esc(value)}</text>`;
const line = ([x1, y1], [x2, y2], cls = '', extra = '') =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" class="${cls}" ${extra}/>`;
const circle = ([x, y], r, cls, extra = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" class="${cls}" ${extra}/>`;
const boxes = (zStart, zEnd, increment = 2.2) => {
  const steps = Math.max(1, Math.ceil((zStart - zEnd) / increment));
  return Array.from({ length: steps + 1 }, (_, i) => zStart + (zEnd - zStart) * i / steps);
};
const makeRail = (x, zList, project) => zList.map(z => project(x, z));
const tube = (x, width, start, end, project) => {
  const z = boxes(start, end);
  return [...makeRail(x - width / 2, z, project), ...makeRail(x + width / 2, [...z].reverse(), project)];
};
const bounds = points => ({
  left: Math.min(...points.map(p => p[0])), right: Math.max(...points.map(p => p[0])),
  top: Math.min(...points.map(p => p[1])), bottom: Math.max(...points.map(p => p[1])),
});
const containsStation = (item, start, end, key = 'z') => item[key] <= start && item[key] >= end;
const sectionLabels = [
  'Grille de départ', 'Cellules mécaniques', 'Convoyeurs opposés', 'Galeries et passerelles',
  'Usine de tri robotisée', 'Intersections perpendiculaires', 'Ascension des silos', 'Descente écrasante', 'Sprint et arrivée',
];
const detailSections = {
  2: 'Les cellules resserrées et la première bande traversante alternent les trajectoires.',
  3: 'Deux lits opposés encadrent le pont central surélevé et ses sauts.',
  4: 'Les galeries continues longent le raccourci à pont mobile et monte-charge.',
  5: 'Les convoyeurs alimentent les portiques protégés à travers la cellule des bras.',
  6: 'Deux transferts latéraux décalent les concurrents sous le compacteur.',
  7: 'Les alternatives montent jusqu’à la terrasse puis au sommet à +32 m.',
  8: 'Les pentes se séparent autour d’une chute rapide centrale, puis rejoignent une goulotte.',
  9: 'Deux lignes latérales et un transfert sauté se rejoignent avant les derniers portiques.',
};

const css = `
svg { background:#101413 } text { fill:#e9ede4; font-family:"Helvetica Neue",Arial,sans-serif }
.bg { fill:#101413 } .panel { fill:#151e1b; stroke:#35433b; stroke-width:1 }
.title { font-size:32px; font-weight:900; letter-spacing:-0.8px }
.kicker { fill:#f4ff00; font-size:12px; font-family:monospace; letter-spacing:2px; font-weight:700 }
.subtitle { fill:#abb8ae; font-size:14px }
.h2 { fill:#e9ede4; font-size:20px; font-weight:750 }
.label { fill:#e9ede4; font-size:12px; font-weight:600 }
.dim { fill:#a4b3a9; font-size:11px }
.micro { fill:#bfcac1; font:10px monospace }
.grid { stroke:#27362e; stroke-width:1 }
.scale { stroke:#e7ede5; stroke-width:2 }
.leader { stroke:#788b81; stroke-width:1 }
.section { fill:#f4ff00; stroke:#101413; stroke-width:2 }
.sectionText { fill:#101413; font-size:11px; font-weight:900; text-anchor:middle; dominant-baseline:central }
.deck { fill:#63756a; stroke:#bdcabc; stroke-width:0.46 }
.forward { fill:#008764; stroke:#61caa2; stroke-width:0.62 }
.reverse { fill:#3e639b; stroke:#93b5ed; stroke-width:0.62 }
.transverse { fill:#08767d; stroke:#7cd0d6; stroke-width:0.64 }
.downhill { fill:#835b2f; stroke:#e0b270; stroke-width:0.66 }
.short { fill:#bcbd30; stroke:#f4ff00; stroke-width:1 }
.shortLine { stroke:#fff483; stroke-width:1.3; stroke-dasharray:5 3; fill:none }
.rail { stroke:#e3d55c; stroke-width:0.94; fill:none }
.crossbar { stroke:#d6e5df; stroke-width:1; opacity:.6 }
.slope { fill:#b6d9bf; stroke:#d5eedb; stroke-width:.7 }
.finish { stroke:#f3f9e7; stroke-width:3; stroke-dasharray:3 2 }
.start { stroke:#f4ff00; stroke-width:2 }
.check { stroke:#f7f8ed; stroke-width:1.2; stroke-dasharray:2 2 }
.gate { stroke-width:3 }
.arm { fill:#241e15; stroke:#ffb463; stroke-width:1.2 }
.barrier { stroke:#17110b; stroke-width:.8; fill:#cd8645 }
.sweep { fill:#e5805c26; stroke:#e4997d; stroke-width:1.05 }
.pusher { stroke:#ff9f6a; stroke-width:1; stroke-dasharray:2 2 }
.pad { fill:#f3ff94; stroke:#162518; stroke-width:1 }
.arrow { fill:#defff1; opacity:.84 }
.elevationGrid { stroke:#33423a; stroke-width:1 }
.elevationBefore { stroke:#83a298; stroke-width:2; fill:none; stroke-dasharray:5 4 }
.elevationAfter { stroke:#f4ff00; stroke-width:2; fill:none }
`;
const shell = (width, height, title, subtitle, content) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title><desc id="d">${esc(subtitle)}</desc><style>${css}</style>
<rect class="bg" width="${width}" height="${height}"/>
${drawText(40, 35, 'PACK ATTACK  /  TRI OR DIE  /  PASSE 10', 'kicker')}
${drawText(40, 72, title, 'title')}
${drawText(40, 99, subtitle, 'subtitle')}
${content}
</svg>
`;
const routeClass = s => /short/i.test(s.id) ? 'short' : s.conveyorVelX ? 'transverse' : s.conveyorVelZ > 0 ? 'reverse' :
  s.conveyorVelZ < 0 ? 'forward' : s.isDownhill ? 'downhill' : 'deck';

function supportBounds(course, start = 19, end = course.FINISH_Z) {
  return bounds(course.DECK_SEGMENTS.filter(d => d.zEnd < start && d.zStart > end)
    .flatMap(d => tube(d.xCenter, d.width, Math.min(start, d.zStart), Math.max(end, d.zEnd), course.point)));
}

function laneWidth(course, z) {
  const supported = course.DECK_SEGMENTS.filter(d => z <= d.zStart && z >= d.zEnd);
  if (!supported.length) return [-3, 3];
  return [Math.min(...supported.map(d => d.xCenter - d.width / 2)), Math.max(...supported.map(d => d.xCenter + d.width / 2))];
}

function track(course, project, start, end, details) {
  const layers = [];
  const sectionRange = d => d.zEnd < start && d.zStart > end;
  const deck = course.DECK_SEGMENTS.filter(sectionRange).sort((a, b) => (a.yStart + a.yEnd) - (b.yStart + b.yEnd));
  for (const d of deck) {
    const a = Math.min(d.zStart, start), b = Math.max(d.zEnd, end);
    const outline = tube(d.xCenter, d.width, a, b, project);
    layers.push(`<polygon points="${pathPoints(outline)}" class="${routeClass(d)}"><title>${esc(d.id)} · ${d.yStart} à ${d.yEnd} m</title></polygon>`);
    if (details) {
      if (d.hasLeftRail) layers.push(`<polyline points="${pathPoints(makeRail(d.xCenter - d.width / 2, boxes(a, b), project))}" class="rail"/>`);
      if (d.hasRightRail) layers.push(`<polyline points="${pathPoints(makeRail(d.xCenter + d.width / 2, boxes(a, b), project))}" class="rail"/>`);
    }
    if (d.conveyorVelZ || d.conveyorVelX) {
      for (let z = a - 4; z > b + 3; z -= details ? 11 : 29) {
        const dx = d.conveyorVelX ? Math.sign(d.conveyorVelX) * 1.6 : 0;
        const dz = d.conveyorVelX ? 0 : Math.sign(d.conveyorVelZ) * 1.9;
        const p = project(d.xCenter + dx, z + dz);
        const u = project(d.xCenter - dx * 0.6 + (dz ? 1.1 : 0), z - dz * 0.6 + (dx ? 1.1 : 0));
        const v = project(d.xCenter - dx * 0.6 - (dz ? 1.1 : 0), z - dz * 0.6 - (dx ? 1.1 : 0));
        layers.push(`<polygon points="${pathPoints([p, u, v])}" class="arrow"/>`);
      }
    }
  }
  for (const p of course.MOVING_PLATFORMS.filter(sectionRange)) {
    const a = Math.min(p.zStart, start), b = Math.max(p.zEnd, end);
    layers.push(`<polygon points="${pathPoints(tube(p.xBase, p.width, a, b, project))}" class="short">
      <title>${esc(p.id)} · déplacement ${p.moveAxis} ±${p.amplitude} m</title></polygon>`);
    layers.push(`<polyline points="${pathPoints(makeRail(p.xBase, boxes(a, b), project))}" class="shortLine"/>`);
  }
  if (details) {
    for (const o of course.STATIC_BARRIERS.filter(o => containsStation(o, start, end))) {
      layers.push(`<polygon points="${pathPoints(tube(o.x, o.width, o.z + o.depth / 2, o.z - o.depth / 2, project))}" class="barrier"><title>${esc(o.id)}</title></polygon>`);
    }
    for (const o of course.ROLLERS.filter(o => containsStation(o, start, end))) {
      layers.push(line(project(o.x - o.width / 2, o.z), project(o.x + o.width / 2, o.z), 'barrier', 'stroke-width="3" stroke="#fbb67d"'));
    }
    for (const o of course.ROBOT_ARMS.filter(o => !o.decorativeOnly && containsStation(o, start, end, 'zBase'))) {
      layers.push(circle(project(o.xBase, o.zBase), 3.2, 'arm', `aria-label="${esc(o.id)}"`));
    }
    for (const o of course.SWEEPERS.filter(o => containsStation(o, start, end))) {
      const center = project(o.x, o.z), edge = project(o.x + o.armRadius, o.z);
      layers.push(circle(center, n(Math.hypot(edge[0] - center[0], edge[1] - center[1])), 'sweep'));
    }
    for (const o of course.PUSHER_BLOCKS.filter(o => containsStation(o, start, end))) {
      layers.push(line(project(o.xBase - o.amplitudeX, o.z), project(o.xBase + o.amplitudeX, o.z), 'pusher'));
      layers.push(`<polygon points="${pathPoints(tube(o.xBase, o.width, o.z + o.depth / 2, o.z - o.depth / 2, project))}" class="barrier"><title>${esc(o.cargo ? 'Carton mobile' : o.id)}</title></polygon>`);
    }
    for (const o of course.BOOST_PADS.filter(o => containsStation(o, start, end))) layers.push(circle(project(o.x, o.z), 2.2, 'pad'));
  }
  for (const o of course.CHECKPOINTS.filter(o => o.index && containsStation(o, start, end, 'zTrigger'))) {
    const [lo, hi] = laneWidth(course, o.zTrigger);
    layers.push(line(project(lo, o.zTrigger), project(hi, o.zTrigger), 'check'));
  }
  const gateColors = { BAC_JAUNE: '#f4ff00', REEMPLOI: '#52e6a8', OPTIQUE: '#71b5ff' };
  for (const o of course.SORTING_PORTALS.filter(o => containsStation(o, start, end))) {
    layers.push(line(project(o.x - o.width / 2, o.z), project(o.x + o.width / 2, o.z), 'gate', `stroke="${gateColors[o.kind]}"`));
  }
  if (start > 0 && end < 0) layers.push(line(project(-7.8, 0), project(7.8, 0), 'start'));
  if (end <= course.FINISH_Z) {
    const [lo, hi] = laneWidth(course, course.FINISH_Z);
    layers.push(line(project(lo, course.FINISH_Z), project(hi, course.FINISH_Z), 'finish'));
  }
  return layers.join('\n');
}

function mapPanel(course, viewport, scale, detail = null) {
  const { x, y, width, height } = viewport;
  const start = detail?.zStart ?? 19, end = Math.max(detail?.zEnd ?? course.FINISH_Z, course.FINISH_Z);
  const b = supportBounds(course, start, end);
  const originX = x + (width - scale * (b.right - b.left)) / 2 - b.left * scale;
  const originY = y + (height - scale * (b.bottom - b.top)) / 2 - b.top * scale;
  const project = (wx, wz) => {
    const p = course.point(wx, wz);
    return [originX + p[0] * scale, originY + p[1] * scale];
  };
  const nodes = [`<rect x="${x}" y="${y}" width="${width}" height="${height}" class="panel"/>`];
  const step = detail ? 25 : 100;
  const gridLeft = Math.ceil((x - originX) / scale / step) * step;
  const gridTop = Math.ceil((y - originY) / scale / step) * step;
  for (let u = gridLeft; originX + u * scale < x + width; u += step) {
    nodes.push(line([originX + u * scale, y], [originX + u * scale, y + height], 'grid'));
  }
  for (let v = gridTop; originY + v * scale < y + height; v += step) {
    nodes.push(line([x, originY + v * scale], [x + width, originY + v * scale], 'grid'));
  }
  nodes.push(track(course, project, start, end, detail !== null));
  if (!detail) {
    for (const s of course.COURSE_SECTIONS) {
      const mid = (s.zStart + Math.max(s.zEnd, end)) / 2;
      const p = project(0, mid);
      const [lo, hi] = laneWidth(course, mid);
      const loc = project(s.id % 2 ? hi + 12 : lo - 12, mid);
      nodes.push(line(p, loc, 'leader'), circle(loc, 9, 'section'), drawText(loc[0], loc[1], s.id, 'sectionText'));
    }
  } else {
    const zStart = Math.min(start - 3, -1);
    const zEnd = zStart - Math.min(12, 0.14 * (start - end));
    const p = project(0, zEnd), q = project(0, zStart);
    const angle = Math.atan2(p[1] - q[1], p[0] - q[0]);
    const arrow = ([ax, ay], r, a) => [ax + Math.cos(a) * r, ay + Math.sin(a) * r];
    nodes.push(line(q, p, 'scale'), `<polygon points="${pathPoints([p, arrow(p, 7, angle + 2.55), arrow(p, 7, angle - 2.55)])}" class="arrow"/>`);
  }
  nodes.push(line([x + 16, y + height - 18], [x + 16 + scale * step, y + height - 18], 'scale'));
  nodes.push(drawText(x + 20, y + height - 25, `${step} m`, 'micro'));
  return nodes.join('\n');
}

function elevationProfile(width, left, top) {
  const right = left + width;
  const base = top + 125;
  const scaleX = width / 1340;
  const scaleY = 2.65;
  const pos = (s, height) => [left + s * scaleX, base - scaleY * height];
  const nodes = [drawText(left, top, 'PROFIL LONGITUDINAL · altitude maximale des surfaces fixes', 'label')];
  for (const h of [0, 10, 20, 30]) {
    nodes.push(line(pos(0, h), pos(1340, h), 'elevationGrid'), drawText(right + 8, base - scaleY * h + 4, `+${h} m`, 'micro'));
  }
  for (const s of [0, 200, 400, 600, 800, 1000, 1200]) {
    nodes.push(line(pos(s, 0), pos(s, 34), 'elevationGrid'), drawText(left + scaleX * s, base + 17, `${s} m`, 'micro'));
  }
  for (const [course, cls] of [[before, 'elevationBefore'], [after, 'elevationAfter']]) {
    let strokes = [];
    let current = [];
    for (let station = 0; station < 1340; station += 1) {
      const z = -station;
      const found = course.DECK_SEGMENTS.filter(s => z <= s.zStart && z >= s.zEnd);
      if (!found.length) {
        if (current.length) strokes.push(current);
        current = [];
        continue;
      }
      const upper = Math.max(...found.map(s => s.yStart + (s.yEnd - s.yStart) * (s.zStart - z) / (s.zStart - s.zEnd)));
      current.push(pos(station, upper));
    }
    if (current.length) strokes.push(current);
    for (const stroke of strokes) nodes.push(`<polyline points="${pathPoints(stroke)}" class="${cls}"/>`);
  }
  return nodes.join('\n');
}

const overviewLayers = [];
const scale = 0.55;
overviewLayers.push(drawText(40, 143, 'Avant · passe 09', 'h2'), drawText(457, 143, 'Après · passe 10', 'h2'));
overviewLayers.push(mapPanel(before, { x: 40, y: 158, width: 380, height: 770 }, scale));
overviewLayers.push(mapPanel(after, { x: 457, y: 158, width: 790, height: 770 }, scale));
overviewLayers.push(drawText(1280, 182, 'SÉQUENCES', 'kicker'));
for (const [i, label] of sectionLabels.entries()) {
  const y = 218 + i * 38;
  overviewLayers.push(circle([1290, y - 4], 10, 'section'), drawText(1290, y - 4, i + 1, 'sectionText'), drawText(1311, y, label, 'label'));
}
overviewLayers.push(drawText(1280, 590, 'LECTURE DU PLAN', 'kicker'));
const legend = [
  ['deck', 'Route principale'], ['forward', 'Convoyeur vers l’avant'], ['reverse', 'Contre-courant'],
  ['transverse', 'Transfert latéral'], ['short', 'Raccourci ou plateforme mobile'], ['downhill', 'Descente'],
];
for (const [i, [cls, label]] of legend.entries()) {
  const y = 614 + i * 29;
  overviewLayers.push(`<rect x="1280" y="${y}" width="18" height="10" class="${cls}"/>`, drawText(1310, y + 10, label, 'label'));
}
for (const [i, [color, label]] of [['#f4ff00', 'Portique bac jaune'], ['#52e6a8', 'Portique réemploi'], ['#71b5ff', 'Portique optique']].entries()) {
  const y = 788 + i * 29;
  overviewLayers.push(line([1280, y], [1298, y], 'gate', `stroke="${color}"`), drawText(1310, y + 4, label, 'label'));
}
overviewLayers.push(line([1280, 875], [1298, 875], 'check'), drawText(1310, 879, 'Checkpoint', 'label'));
overviewLayers.push(line([1280, 904], [1298, 904], 'finish'), drawText(1310, 908, 'Arrivée', 'label'));
overviewLayers.push(elevationProfile(1060, 40, 971), drawText(1180, 1020, '—  PASSE 10', 'kicker'),
  drawText(1180, 1046, '– –  PASSE 09', 'label'));

const zoomLayers = [];
const selected = after.COURSE_SECTIONS.filter(s => s.id > 1);
const sharedZoom = Math.min(1.65, ...selected.map(s => {
  const b = supportBounds(after, s.zStart, Math.max(s.zEnd, after.FINISH_Z));
  return Math.min(666 / (b.right - b.left), 218 / (b.bottom - b.top));
}));
for (const [i, s] of selected.entries()) {
  const x = 40 + (i % 2) * 750, y = 137 + Math.floor(i / 2) * 310;
  zoomLayers.push(drawText(x, y, `${s.id.toString().padStart(2, '0')}  ${sectionLabels[s.id - 1]}`, 'h2'));
  zoomLayers.push(drawText(x, y + 20, detailSections[s.id], 'dim'));
  zoomLayers.push(mapPanel(after, { x, y: y + 34, width: 710, height: 252 }, sharedZoom, s));
}
zoomLayers.push(drawText(40, 1400, 'Orange · obstacles mécaniques     Trait orange pointillé · course du carton ou du poussoir     Cercle · zone du balayeur ou du bras', 'label'));
zoomLayers.push(drawText(40, 1424, 'Pointe blanche · sens de course ou du convoyeur     Point jaune pâle · plaque boost     Pointillé blanc · checkpoint     Trait plein saturé · portique', 'dim'));
await mkdir(values.out, { recursive: true });
await Promise.all([
  writeFile(join(values.out, 'course-comparison.svg'), shell(1580, 1145,
    'Un circuit qui se replie dans l’usine', 'Vues aériennes des surfaces jouables à la même échelle. Le départ est en haut sur chaque plan.', overviewLayers.join('\n'))),
  writeFile(join(values.out, 'course-sequences.svg'), shell(1540, 1456,
    'Séquences et trajectoires', 'Détails à échelle constante. Les couleurs et les flèches distinguent les branches et les sens mécaniques.', zoomLayers.join('\n'))),
]);
console.log(`Maps written to ${values.out}`);
