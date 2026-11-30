import { build } from "esbuild";
import assert from "node:assert/strict";
const code = (
  await build({
    entryPoints: ["src/core/QualityPilot.ts"],
    bundle: true,
    write: false,
    format: "esm",
  })
).outputFiles[0].text;
const { QualityPilot } = await import(
  "data:text/javascript;base64," + Buffer.from(code).toString("base64")
);
let value;
globalThis.localStorage = {
  getItem: () => value,
  setItem: (k, v) => (value = v),
};
const p = new QualityPilot();
const frames = (n, ms, phase = "RACING") => {
  while (n--) p.observe(ms, phase);
};
assert.deepEqual([p.choice, p.tier, p.scale], ["AUTO", "PERFORMANCE", 1]);
frames(200, 150, "TITLE");
assert.equal(p.scale, 1);
frames(26, 50);
assert.equal(p.scale, 1);
frames(18, 50);
assert.equal(p.scale, 0.92);
frames(180, 60);
assert.equal(p.scale, 0.68);
frames(90, 16);
assert.equal(p.scale, 0.68);
frames(1000, 16);
assert.equal(p.scale, 1);
assert.equal(p.pending, "MEDIUM");
assert.equal(p.tier, "PERFORMANCE");
assert(p.boundary());
assert.equal(p.tier, "MEDIUM");
frames(290, 50);
assert.equal(p.pending, "PERFORMANCE");
p.select("HIGH");
p.definition(0.75);
frames(240, 70);
assert.equal(p.tier, "HIGH");
assert.equal(p.scale, 1);
assert.equal(p.pending, null);
const restored = new QualityPilot();
assert.equal(restored.choice, "HIGH");
assert.equal(restored.manual, 0.75);
value = "{broken";
assert.equal(new QualityPilot().choice, "AUTO");
console.log(
  "Auto: phase, hold, floors, recovery, boundary, manual override, persistence OK",
);
