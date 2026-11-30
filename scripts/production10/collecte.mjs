// Real fixed-step pickups, not circle-overlap assertions at item centres.
import { build } from "esbuild";
import assert from "node:assert/strict";
const b = await build({
  stdin: {
    contents: `export * from './src/physics/ArenaPhysics';export * from './src/config/courseData';export * from './src/config/physicsConfig';`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: "esm",
  write: false,
  platform: "node",
});
const {
  ArenaPhysics: Engine,
  ECO_TOKENS: T,
  CHECKPOINTS,
  PHYSICS_CONFIG: g,
  PUSHER_BLOCKS,
  getPusherPose: pose,
  sampleDeckHeightAt: floor,
} = await import(
  "data:text/javascript;base64," +
    Buffer.from(b.outputFiles[0].text).toString("base64")
);
const rows = [],
  phase = [];
assert.equal(T.length, 20);
for (const t of T)
  for (const human of [false, true]) {
    const p = new Engine(),
      z = t.z + 2.14,
      r = p.createRacerState(0, human, "MESURE", 1, 0, 0, t.x, z);
    Object.assign(r, {
      z,
      x: t.x,
      y: floor(t.x, z, 0).y,
      vz: -11,
      grounded: true,
      checkpointIndex:
        CHECKPOINTS.filter((c) => c.zTrigger > z).at(-1)?.index ?? 0,
    });
    const start = [r.x, r.y, r.z];
    let n = 0;
    for (let k = 1; k <= 55; k++) {
      const events = p.step(
        [r],
        [
          {
            moveX: 0,
            moveZ: -1,
            jumpPressed: false,
            dashPressed: false,
            cameraYaw: 0,
          },
        ],
        k / 60,
        1 / 60,
        true,
      );
      n += events.filter(
        (e) =>
          e.kind === "TOKEN" &&
          e.x === t.x &&
          e.z === t.z &&
          e.pointsDelta === 5,
      ).length;
    }
    assert.equal(n, 1, t.id);
    const h = t.y - floor(t.x, t.z, 0).y - 0.45 - 0.075;
    assert(h > 0.14, "bottom clearance " + t.id);
    rows.push({
      id: t.id,
      human,
      start,
      token: [t.x, t.y, t.z],
      minBottom: +h.toFixed(3),
      events: n,
    });
  }
for (let k = 0; k < 128; k++) {
  const time = (k / 128) * 12;
  for (const z of [-698.25, -705.94, -722]) {
    const x = z === -722 ? -1.3 : 5.7;
    const clear = Math.min(
      ...PUSHER_BLOCKS.filter((h) => h.z === z).map(
        (h) => Math.abs(x - pose(h, time).x) - h.width / 2 - g.colliderRadius,
      ),
    );
    assert(clear > 0.62);
    assert(floor(x, z, time).found);
    phase.push({ time, z, x, clear: +clear.toFixed(3) });
  }
}
console.log(
  JSON.stringify({
    rows,
    phases: 128,
    minClear: Math.min(...phase.map((p) => p.clear)),
    routes: [5.7, -1.3],
  }),
);
