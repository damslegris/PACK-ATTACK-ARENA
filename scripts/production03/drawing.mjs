// Measured sections (x = chainage, y = altitude except last panel, plan).
import { build } from "esbuild";
import { writeFile } from "node:fs/promises";
const mod = (
  await build({
    entryPoints: ["src/config/courseData.ts"],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
  })
).outputFiles[0].text;
const { DECK_SEGMENTS: decks } = await import(
  "data:text/javascript;base64," + Buffer.from(mod).toString("base64")
);
const main = "#365c57",
  alt = "#ebae21",
  ink = "#143b31";
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 478" role="img" aria-labelledby="title desc"><title id="title">Trois appareils de course</title><desc id="desc">Deux coupes longitudinales puis un plan du croisement étagé. L’or marque la voie alternative.</desc><rect width="960" height="478" rx="12" fill="#f7f4e9"/><g font-family="system-ui,sans-serif" fill="${ink}">`;
const text = (x, y, s, size = 15, bold = 500) =>
  (svg += `<text x="${x}" y="${y}" font-size="${size}" font-weight="${bold}">${s}</text>`);
const line = (a, b, c, d, col, w, dash = "") =>
  (svg += `<path d="M${a.toFixed(2)},${b.toFixed(2)} L${c.toFixed(2)},${d.toFixed(2)}" fill="none" stroke="${col}" stroke-width="${w}" ${dash ? 'stroke-dasharray="' + dash + '"' : ""}/>`);
text(25, 32, "BUREAU DES MÉTHODES    /    CIRCUIT 03", 16, 800);
line(580, 26, 612, 26, alt, 8);
text(623, 31, "Voie alternative", 14);
line(761, 26, 793, 26, main, 8);
text(803, 31, "Ligne continue", 14);
function chart(row, number, name, caption, start, end, zero, scale, ids) {
  const top = 56 + row * 136,
    x = (z) => 316 + (612 * (-z - start)) / (end - start),
    y = (h) => top + 90 - (h - zero) * scale;
  text(25, top + 28, number, 28, 800);
  text(86, top + 27, name, 21, 700);
  text(25, top + 58, caption, 13);
  line(25, top + 122, 934, top + 122, "#b4c5bb", 1);
  for (let i = 0; i <= 4; i++) {
    const xx = 316 + (612 * i) / 4;
    line(xx, top + 4, xx, top + 90, "#cad3c7", 1, "3 4");
    text(
      xx - 11,
      top + 111,
      Math.round(start + ((end - start) * i) / 4) + " m",
      11,
    );
  }
  for (const [list, col] of ids)
    for (const id of list) {
      const d = decks.find((d) => d.id === id);
      line(
        x(d.zStart),
        y(row === 2 ? d.xCenter : d.yStart),
        x(d.zEnd),
        y(row === 2 ? (d.xEnd ?? d.xCenter) : d.yEnd),
        col,
        row === 2 ? 8 : 5,
      );
    }
}
chart(
  0,
  "M6",
  "Table de reprise",
  "COUPE   /   fond à 8,96 m",
  694,
  710.8,
  8.5,
  38,
  [
    [["s6_transfer_pit"], main],
    [["s6_return_in", "s6_return_drum", "s6_return_out"], alt],
  ],
);
chart(
  1,
  "E7",
  "Palonnier",
  "COUPE   /   joint ouvert de 3,40 m",
  859,
  916,
  17,
  7.6,
  [
    [["s7_terrace_wing_-1", "s7_stairs_left"], main],
    [["s7_crown_pickup", "s7_crown_lip", "s7_crown_catch"], alt],
  ],
);
chart(
  2,
  "Q9",
  "Ciseaux du quai",
  "PLAN   /   dénivelé au centre : 6,81 m",
  1118,
  1181,
  -6,
  6.2,
  [
    [
      [
        "s8_mail_pickup",
        "s8_mail_in",
        "s8_mail_cross",
        "s9_mail_out",
        "s9_mail_release",
      ],
      alt,
    ],
    [["s8_runoff", "s8_dispatch_bridge", "s9_dispatch_out"], main],
  ],
);
svg += "</g></svg>\n";
await writeFile("review/production03/profils.svg", svg);
