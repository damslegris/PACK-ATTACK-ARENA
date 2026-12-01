// Pocket road book: course-space station and handedness from the game itself.
import { build } from "esbuild";
import { writeFile } from "node:fs/promises";
const js = (
  await build({
    stdin: {
      contents:
        "export * from './src/config/courseData';export * from './src/config/sequenceBook';export {WORKS} from './src/config/shiftWorks';",
      resolveDir: process.cwd(),
    },
    bundle: true,
    format: "esm",
    platform: "node",
    write: false,
  })
).outputFiles[0].text;
const d = await import(
  "data:text/javascript;base64," + Buffer.from(js).toString("base64")
);
const groups = [...new Set(d.SEQUENCE_CELLS.map((w) => w.group))];
if (groups.length !== 12) throw Error("Nombre de combinaisons");
const ink = "#1b3a35",
  green = "#086d57",
  yell = "#fdca4f",
  paper = "#f2f0e6",
  white = "#fffdf7",
  grey = "#99aa9e";
const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const text = (x, y, label, size = 13, color = ink, weight = 500) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}">${esc(label)}</text>`;
const line = (x, y, u, v, c, width = 2) =>
  `<path d="M${x},${y} L${u},${v}" stroke="${c}" stroke-width="${width}"/>`;
const names = [
  "Grille",
  "Chicanes",
  "Convoyeurs",
  "Galeries",
  "Tri robotisé",
  "Compacteur",
  "Ascension",
  "Descente",
  "Expédition",
];
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 935" role="img" aria-labelledby="t d"><title id="t">Cadences croisées : carte des douze combinaisons</title><desc id="d">Neuf bandes de parcours, chacune à son échelle. Dans chaque ligne la gauche de la piste est en haut, la droite en bas. Les numéros situent les groupes de machines sur leur rive.</desc><rect width="1060" height="935" fill="${paper}"/><g font-family="system-ui,sans-serif"><rect width="1060" height="82" fill="${ink}"/>`;
svg +=
  text(26, 32, "PACK ATTACK    /    TRI OR DIE", 14, yell, 740) +
  text(26, 65, "CADENCES CROISÉES", 31, white, 820) +
  text(600, 33, "FEUILLE DE MARCHE   /   PRODUCTION 05", 15, white, 700) +
  text(600, 60, "1 335 m   ·   9 secteurs   ·   12 concurrents", 16, white);
svg +=
  text(24, 110, "ÉCHELLE PAR SECTEUR", 12, green, 700) +
  text(238, 110, "① Poste 05", 13, green, 750) +
  text(392, 110, "● Outil / obstacle antérieur", 13, ink) +
  text(650, 110, "Π Tri de faction", 13, ink) +
  text(835, 110, "▬ Relance (pad)", 13, green);
for (const [i, sec] of d.COURSE_SECTIONS.entries()) {
  const z0 = sec.zStart,
    z1 = i === 8 ? d.FINISH_Z : sec.zEnd,
    y = 152 + 65 * i,
    x = (z) => Math.round(248 + (765 * (z0 - z)) / (z0 - z1)),
    inside = (z) => z <= z0 && (z > z1 || (i === 8 && z === z1));
  const band = (xr) => y + (xr < -2.1 ? -13 : xr > 2.1 ? 13 : 0);
  svg +=
    text(24, y + 1, `0${i + 1}   ${names[i]}`, 20, ink, 760) +
    text(
      24,
      y + 19,
      `${i === 0 ? "grille" : -z0 + " m"}  →  ${-z1} m`,
      12,
      green,
      600,
    ) +
    `<rect x="239" y="${y - 22}" width="785" height="44" rx="4" fill="${white}" stroke="#c8d2c7"/>`;
  for (const [label, dy] of [
    ["G", -13],
    ["C", 0],
    ["D", 13],
  ])
    svg +=
      text(220, y + dy + 4, label, 10, green, 700) +
      line(246, y + dy, 1015, y + dy, "#dae1d8", 1);
  for (const v of [
    ...d.WORKS.filter((w) => !w.group),
    ...d.STATIC_BARRIERS,
    ...d.PUSHER_BLOCKS,
    ...d.ROLLERS,
    ...d.SWEEPERS,
  ].filter((v) => inside(v.z)))
    svg += `<circle cx="${x(v.z)}" cy="${band(v.x ?? v.xCenter ?? 0)}" r="3" fill="${grey}"/>`;
  for (const p of d.BOOST_PADS.filter((v) => inside(v.z)))
    svg += line(
      x(Math.min(z0, p.z + p.length / 2)),
      band(p.x) + 4,
      x(Math.max(z1, p.z - p.length / 2)),
      band(p.x) + 4,
      "#72b590",
      3,
    );
  for (const p of d.SORTING_PORTALS.filter((v) => inside(v.z)))
    svg += `<path d="M${x(p.z) - 4},${band(p.x) + 3}v-9h8v9" stroke="${ink}" fill="none" stroke-width="2"/>`;
  for (const m of d.SEQUENCE_CELLS.filter((w) => inside(w.z))) {
    const xx = x(m.z),
      yy = band(m.x);
    svg += `<g><title>${esc(m.id)} : ${esc(m.group)}, ${-m.z} m</title><circle cx="${xx}" cy="${yy}" r="9" fill="${yell}" stroke="${green}"/><text x="${xx}" y="${yy + 4}" text-anchor="middle" fill="${ink}" font-size="10" font-weight="800">${groups.indexOf(m.group) + 1}</text></g>`;
  }
}
svg +=
  line(24, 713, 1034, 713, ink) +
  text(24, 742, "INDEX   /   LES DOUZE COMBINAISONS", 16, green, 800);
for (const [i, g] of groups.entries()) {
  const x0 = 24 + (i % 3) * 343,
    y = 776 + Math.floor(i / 3) * 32;
  svg +=
    text(x0, y, String(i + 1).padStart(2, "0"), 15, green, 760) +
    text(x0 + 34, y, g, 16, ink, 650);
}
svg +=
  text(
    24,
    913,
    "Les appuis mobiles, les différences de niveau et les issues après choc sont décrits dans la feuille de marche.",
    14,
    ink,
  ) + "</g></svg>\n";
await writeFile("review/production05/partition.svg", svg);
