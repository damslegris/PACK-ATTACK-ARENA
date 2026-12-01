// Route strip chart from live station data. Each sector has its OWN scale.
import { build } from "esbuild";
import { writeFile } from "node:fs/promises";
const js = (
    await build({
      stdin: {
        contents:
          "export * from './src/config/courseData';export * from './src/config/shiftWorks';",
        resolveDir: process.cwd(),
      },
      platform: "node",
      bundle: true,
      format: "esm",
      write: false,
    })
  ).outputFiles[0].text,
  d = await import(
    "data:text/javascript;base64," + Buffer.from(js).toString("base64")
  );
const ink = "#193d34",
  gold = "#db8b19",
  green = "#42926e",
  text = (x, y, v, size = 15, w = 600, c = ink) =>
    `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}">${v}</text>`,
  line = (x, y, a, b, c, weight) =>
    `<path d="M${x},${y} L${a},${b}" stroke="${c}" stroke-width="${weight}"/>`;
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 652" role="img" aria-labelledby="t desc"><title id="t">Partition de la course — neuf secteurs</title><desc id="desc">Chaque ligne possède sa propre échelle. Orange : poste 04 ; gris : équipement hérité ; vert : accélération ; porte noire : tri.</desc><rect width="1060" height="652" rx="13" fill="#f3efdf"/><g font-family="system-ui,sans-serif">`;
svg +=
  text(28, 39, "PARTITION DE LA COURSE", 26, 850) +
  text(425, 36, "Chaque ligne a sa propre échelle de station.", 15, 500);
svg +=
  text(28, 67, "● Action existante", 14, 650, "#526661") +
  text(200, 67, "◆ Organe 04", 14, 750, gold) +
  text(348, 67, "▰ Pad ou accélération", 14, 650, green) +
  text(592, 67, "Π  Tri de faction", 14, 750) +
  text(773, 67, "▬  Relance / placement", 14, 650, "#60927a");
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
const recovery = [
  [-9, -23],
  [-132, -142],
  [-258, -274],
  [-386, -403],
  [-556, -578],
  [-783, -795],
  [-944, -952],
  [-1101, -1117],
  [-1320, -1335],
];
for (const [i, sec] of d.COURSE_SECTIONS.entries()) {
  const start = sec.zStart,
    end = i === 8 ? d.FINISH_Z : sec.zEnd,
    x = (z) => 238 + ((1004 - 238) * (start - z)) / (start - end),
    y = 112 + i * 59,
    inside = (z) => z <= start && z >= end;
  svg +=
    text(28, y + 5, `0${sec.id}   ${names[i]}`, 19, 780) +
    line(238, y, 1005, y, "#cad2bf", 7) +
    line(x(recovery[i][0]), y, x(recovery[i][1]), y, "#9ac8aa", 11) +
    text(237, y + 19, i === 0 ? "grille" : -start + " m", 11, 550) +
    text(979, y + 19, -end + " m", 11, 550);
  for (const p of [
    ...d.STATIC_BARRIERS.map((o) => o.z),
    ...d.SWEEPERS.map((o) => o.z),
    ...d.PUSHER_BLOCKS.map((o) => o.z),
    ...d.ROLLERS.map((o) => o.z),
    ...d.MOVING_PLATFORMS.filter((o) => o.id !== "mp_dock_drawer").map(
      (o) => (o.zStart + o.zEnd) / 2,
    ),
  ].filter(inside))
    svg += `<circle cx="${x(p)}" cy="${y}" r="4.5" fill="#5e736b"/>`;
  for (const p of d.BOOST_PADS.filter((p) => inside(p.z)))
    svg += line(
      x(p.z + p.length / 2),
      y + 8,
      x(p.z - p.length / 2),
      y + 8,
      green,
      3.5,
    );
  const fresh = [
    ...d.WORKS.map((m) => [m.z, m.id]),
    ...d.ROBOT_ARMS.filter((a) => a.cycle).map((a) => [a.zBase, a.id]),
    [-377, "tiroir"],
  ];
  for (const [z, id] of fresh.filter((m) => inside(m[0]))) {
    const xx = x(z);
    svg += `<path d="M${xx},${y - 10}l8,10 -8,10 -8,-10Z" fill="${gold}" stroke="#794e1c" stroke-width="1"><title>${id} · ${-z} m</title></path>`;
  }
  for (const z of new Set(
    d.SORTING_PORTALS.filter((p) => inside(p.z)).map((p) => p.z),
  ))
    svg += `<path d="M${x(z) - 5},${y + 2}v-15h10v15" stroke="${ink}" stroke-width="3" fill="none"/>`;
}
svg +=
  text(
    28,
    636,
    "Le quai bas croise le tablier au CP7. Pour les cycles, lignes de fuite et alternatives : voir la feuille de marche.",
    15,
    500,
  ) + "</g></svg>\n";
await writeFile("review/production04/partition.svg", svg);
