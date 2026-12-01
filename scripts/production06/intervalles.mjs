// A conservative road ruler, not a proxy for fun. A station in the adjacent
// lane is not necessarily a decision on this player's line. No cosmetic props,
// token, checkpoint, background rotor or road-section boundary is counted.
import { build } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
const [old, now, out] = process.argv.slice(2);
if (!out) throw Error("intervalles.mjs PLAYER05 PLAYER06 OUTPUT.json");
async function measure(root, expected) {
  root = resolve(root);
  const manifest = JSON.parse(await readFile(join(root, "runtime/build.json")));
  if (manifest.production !== expected)
    throw Error("Édition inattendue : " + root);
  const res = await build({
    stdin: {
      contents: `export * from './src/config/courseData';export {WORKS} from './src/config/shiftWorks';`,
      resolveDir: root,
    },
    bundle: true,
    platform: "node",
    format: "esm",
    write: false,
  });
  const d = await import(
    "data:text/javascript;base64," +
      Buffer.from(res.outputFiles[0].contents).toString("base64")
  );
  const at = new Map();
  function mark(m, id) {
    if (m < 0 || m > -d.FINISH_Z) return;
    if (!at.has(m)) at.set(m, []);
    at.get(m).push(id);
  }
  mark(0, "station zéro");
  mark(-d.FINISH_Z, "arrivée");
  for (const a of [
    ...d.WORKS,
    ...d.STATIC_BARRIERS,
    ...d.SWEEPERS,
    ...d.ROLLERS,
    ...d.PUSHER_BLOCKS,
    ...d.SORTING_PORTALS,
    ...d.BOOST_PADS,
    ...d.FANS.filter((f) => f.windRange > 0),
  ])
    mark(-a.z, a.id);
  for (const a of d.ROBOT_ARMS.filter((a) => !a.decorativeOnly))
    mark(-a.zBase, a.id);
  for (const a of d.MOVING_PLATFORMS) mark(-a.zStart, a.id);
  const stations = [...at.keys()].sort((a, b) => a - b),
    gaps = stations.slice(1).map((to, i) => ({
      from: stations[i],
      to,
      length: +(to - stations[i]).toFixed(2),
      start: at.get(stations[i]),
      end: at.get(to),
    }));
  const longest = (v) => v.reduce((a, b) => (a.length >= b.length ? a : b));
  const sorted = gaps.map((g) => g.length).sort((a, b) => a - b);
  return {
    source: manifest.sourceRevision,
    distinctStations: stations.length,
    longerThan25m: gaps.filter((g) => g.length > 25).length,
    p90m: sorted[Math.ceil(0.9 * sorted.length) - 1],
    longest: longest(gaps),
    sectors: d.COURSE_SECTIONS.map((s) => ({
      sector: s.id,
      longest: longest(
        gaps.filter((g) => {
          const mid = (g.from + g.to) / 2;
          return mid >= -s.zStart && mid < -s.zEnd;
        }),
      ),
    })),
    gaps,
  };
}
const target = JSON.parse(
  await readFile(join(resolve(now), "runtime/build.json")),
).production;
const source = target === "07" ? "06" : "05";
const stats = {
  method:
    "Spacing in course metres, station 0 to actual finish. Centre of physical works/obstacles/pads/sorts/active fans, moving table entries. Same station counted once. No deck forks, fixed conveyor transitions, tokens, traffic or visual structures; sector of the midpoint. All lanes combined, not player actions.",
  [source]: await measure(old, source),
  [target]: await measure(now, target),
};
await writeFile(out, JSON.stringify(stats) + "\n");
