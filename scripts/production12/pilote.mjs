import assert from "node:assert/strict";
import { build } from "esbuild";
const src = (
  await build({
    stdin: {
      contents:
        "export * from './src/core/QualityPilot';export * from './src/core/RenderClock';export * from './src/core/RaceJournal'",
      resolveDir: process.cwd(),
    },
    define: { __PACK_BUILD__: '{"production":"12","sourceRevision":"test"}' },
    write: false,
    bundle: true,
    format: "esm",
  })
).outputFiles[0].text;
const { QualityPilot, RenderClock, RaceJournal, definition } = await import(
  "data:text/javascript;base64," + Buffer.from(src).toString("base64")
);
const bag = new Map();
globalThis.localStorage = {
  getItem: (k) => bag.get(k),
  setItem: (k, v) => bag.set(k, v),
};
const p = new QualityPilot(),
  feed = (n, ms = 1000 / 60, phase = "RACING", gpu = 5) => {
    for (let i = 0; i < n; i++)
      p.observe(ms, 2, i % 45 === 0 ? gpu : null, phase);
  };
assert.equal(p.tier, "MEDIUM");
feed(900, 8, "TITLE");
feed(900, 16.67, "GARAGE");
assert.equal(p.pending, null);
feed(100);
assert.equal(p.pending, null);
feed(620);
assert.equal(p.pending, "HIGH");
assert.equal(p.tier, "MEDIUM");
feed(130, 26);
assert.notEqual(p.pending, "HIGH");
feed(620);
assert.equal(p.pending, "HIGH");
assert(p.boundary());
assert.equal(new QualityPilot().tier, "HIGH");
feed(200, 65);
assert.equal(p.scale, 0.55);
assert(p.trim && p.emergency);
p.boundary();
assert.equal(p.tier, "MEDIUM");
feed(200, 65);
p.boundary();
assert.equal(p.tier, "PERFORMANCE");
feed(3800, 16.67, "RACING", null);
assert.equal(p.scale, 1);
assert(!p.trim && !p.emergency);
assert.equal(p.pending, "MEDIUM");
p.boundary();
feed(450, 16.67, "RACING", null);
assert.equal(p.pending, "HIGH");
p.select("HIGH");
p.setTarget(30);
p.definition(0.75);
feed(1500, 80);
assert.equal(p.scale, 1);
assert.equal(p.pending, null);
assert.deepEqual(
  [
    new QualityPilot().choice,
    new QualityPilot().manual,
    new QualityPilot().target,
  ],
  ["HIGH", 0.75, 30],
);
bag.clear();
bag.set("pack-attack/graphics/11", '{"choice":"AUTO","tier":"PERFORMANCE"}');
assert.equal(new QualityPilot().tier, "MEDIUM");
bag.set("pack-attack/graphics/11", '{"choice":"HIGH","manual":0.9}');
assert.equal(new QualityPilot().manual, 0.9);
bag.set("pack-attack/graphics/12", "non JSON");
assert.equal(new QualityPilot().choice, "AUTO");
const rates = [];
for (const hz of [60, 90, 120, 144, 165, 59.94])
  for (const goal of [30, 60, 0]) {
    const c = new RenderClock(),
      step = 1000 / hz;
    let draws = 0;
    for (let i = 0; i < hz * 10; i++) draws += +c.due(step * i, goal);
    assert(
      Math.abs(draws - (goal ? Math.min(goal, hz) : hz) * 10) < 1.1,
      JSON.stringify([hz, goal, draws]),
    );
    rates.push([hz, goal, draws]);
    assert(c.due(20000, goal));
    if (goal) assert(!c.due(20001, goal));
  }
const size = (q, k, em = false) =>
  Math.round(973 * definition(1683, 973, 2, q, k, true, em));
assert(size("PERFORMANCE", 1) >= 900);
assert(size("MEDIUM", 0.55) >= 973);
assert(size("MEDIUM", 0.55, true) < 900);
const j = new RaceJournal();
j.start(2026, true);
for (let i = 0; i < 120; i++)
  j.sample(
    1,
    1000 / 120,
    i % 2 === 0,
    i % 2 === 0 ? 1000 / 60 : null,
    2,
    i === 4 ? 4 : null,
    i / 120,
    1000 / 60,
  );
j.sample(2, 96, true, 96, 2, null, 1, 1000 / 60);
j.finish(1);
const r = j.report();
assert.equal(r.total.submissions, 61);
assert.equal(r.total.gpuMs.n, 1);
assert.equal(r.total.over50msBoundSec, 0.046);
assert.equal(r.sectors.length, 9);
assert.equal(r.spikes[0].ms, 96);
console.log(
  JSON.stringify({
    rates,
    desktopH: ["PERFORMANCE", "MEDIUM", "HIGH"].map((q) => size(q, 1)),
    emergencyH: size("PERFORMANCE", 0.55, true),
    manualPersistence: true,
    promotionToShowcase: true,
    journal: r.total,
  }),
);
const moderate=new QualityPilot();for(let i=0;i<1300;i++)moderate.observe(32,6,null,'RACING');assert(moderate.emergency && moderate.scale===.55 && moderate.pending==='PERFORMANCE');
