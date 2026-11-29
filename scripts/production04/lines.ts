import assert from "node:assert/strict";
import {
  ArenaPhysics,
  getMovingPlatformPose,
  sampleDeckHeightAt,
} from "../../src/physics/ArenaPhysics";
import {
  CHECKPOINTS,
  MOVING_PLATFORMS,
  DECK_SEGMENTS,
  deckCenterAt,
} from "../../src/config/courseData";
import { PHYSICS_CONFIG as cfg } from "../../src/config/physicsConfig";
const dt = cfg.fixedDt;
const routes = [
  ["G4", -294, -433, -4.45],
  ["D4", -294, -433, 4.83],
  ["P4", -294, -433, 0],
  ["P4 tiroir", -294, -433, 0],
  ["Q9 bas", -1114, -1186, -4.75],
  ["Q9 haut", -1114, -1186, 2.65],
  ["X9 express", -1184, -1254, 0],
  ["X9 bande G", -1289, -1336, -5.25],
  ["X9 bande D", -1289, -1336, 5.25],
] as const;
const report = [];
for (const [name, start, end, x] of routes)
  for (const clock of [0, 1.25, 2.42]) {
    const ph = new ArenaPhysics(),
      r = ph.createRacerState(0, true, "LIGNE", 0, 0, 0, x, start),
      mp = new Set<string>();
    r.y = sampleDeckHeightAt(x, start, clock).y;
    r.vz = -cfg.runSpeed;
    r.checkpointIndex = CHECKPOINTS.filter((c) => c.zTrigger >= start).at(
      -1,
    )!.index;
    let time = clock,
      previous = start,
      air = 0;
    const ev = [];
    for (let k = 0; k < 1500 && r.z > end && !r.finished; k++) {
      let aim = x;
      const s = -r.z,
        look = r.z - 3;
      if (name === "G4")
        aim = s < 337 ? -3.35 : s < 354 ? -2.83 : s < 402 ? -5.33 : -5.9;
      if (name === "D4") aim = s > 345 && s < 360 ? 2.84 : 4.91;
      if (name.startsWith("P4"))
        aim =
          s < 326
            ? getMovingPlatformPose(MOVING_PLATFORMS[0], time + 0.16).x * 0.5
            : s > 399
              ? 4.05
              : 0;
      if (name.startsWith("Q9")) {
        const d = DECK_SEGMENTS.find(
          (d) =>
            d.id ===
            (name.endsWith("bas") ? "s8_mail_cross" : "s8_dispatch_bridge"),
        )!;
        aim =
          deckCenterAt(d, look) +
          (name.endsWith("haut") && s > 1159 ? 1.24 : 0);
      }
      if (name === "X9 express") aim = s > 1221 && s < 1235 ? -1.08 : 0;
      const jump = [
        ...(name === "P4"
          ? [320, 337, 350.3, 374.7]
          : name === "P4 tiroir"
            ? [320, 337, 350.3]
            : []),
        ...(name === "X9 express" ? [1187.6, 1243.3] : []),
      ].some((m) => s >= m && -previous < m);
      previous = r.z;
      time += dt;
      ev.push(
        ...ph
          .step(
            [r],
            [
              {
                moveX: Math.max(
                  -0.93,
                  Math.min(0.93, (aim - r.x) * 0.55 - r.vx * 0.057),
                ),
                moveZ: -1,
                jumpPressed: jump,
                dashPressed: false,
                cameraYaw: 0,
              },
            ],
            time,
            dt,
            true,
          )
          .map((e) => [
            e.kind,
            e.machine ?? "",
            +time.toFixed(3),
            +e.z.toFixed(2),
          ]),
      );
      if (!r.grounded) air++;
      for (const p of MOVING_PLATFORMS) {
        if (!r.grounded || r.z > p.zStart || r.z < p.zEnd) continue;
        const q = getMovingPlatformPose(p, time);
        if (Math.abs(q.y - r.y) < 0.08 && Math.abs(q.x - r.x) < p.width * 0.5)
          mp.add(p.id);
      }
    }
    assert(r.z <= end || r.finished, `${name}/${clock}: ${r.z}`);
    assert(!ev.some((v) => v[0] === "RESPAWN"), name + ": reset");
    report.push({
      name,
      clock,
      seconds: +(time - clock).toFixed(3),
      z: r.z,
      cp: r.checkpointIndex,
      tables: [...mp],
      airS: +(air * dt).toFixed(3),
      events: ev,
    });
  }
assert(
  report.some(
    (s) => s.name === "P4 tiroir" && s.tables.includes("mp_dock_drawer"),
  ),
  "the catch must actually carry a runner",
);
console.log(JSON.stringify(report));
