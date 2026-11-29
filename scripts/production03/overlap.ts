import assert from "node:assert/strict";
import {
  ArenaPhysics,
  sampleDeckHeightAt,
} from "../../src/physics/ArenaPhysics";
import {
  CHECKPOINTS,
  DECK_SEGMENTS,
  deckCenterAt,
} from "../../src/config/courseData";
import { PHYSICS_CONFIG as rules } from "../../src/config/physicsConfig";
export function testScissor() {
  const physics = new ArenaPhysics(),
    dt = rules.fixedDt,
    input = {
      moveX: 0,
      moveZ: -1,
      jumpPressed: false,
      dashPressed: false,
      cameraYaw: 0,
    };
  const z = -1149.8,
    lower = sampleDeckHeightAt(0, z, 0, 0),
    upper = sampleDeckHeightAt(0, z, 0, 3),
    rows = [];
  assert(lower.found && upper.found && upper.y - lower.y > 6.7);
  const racers = [lower, upper].map((floor, i) => {
    const r = physics.createRacerState(i, !!i, "PAIRE", i, 0, 0, 0, z);
    r.y = floor.y;
    r.vz = -rules.runSpeed;
    r.grounded = true;
    r.checkpointIndex = 6;
    return r;
  });
  const samePlane = physics.createRacerState(
    2,
    true,
    "TÉMOIN",
    2,
    0,
    0,
    0.27,
    z,
  );
  samePlane.checkpointIndex = 7;
  samePlane.y = upper.y;
  samePlane.grounded = true;
  // Same x,z, different floors must not separate laterally, push, or share a
  // wake. Seven checkpoints includes the real opening on either deck at CP7.
  let checkpoints = 0;
  for (let k = 0; k < 4; k++) {
    const events = physics.step(racers, [input, input], (k + 1) * dt, dt, true);
    assert(
      !events.some((e) => e.kind === "RESPAWN" || e.kind === "RACER_BUMP"),
    );
    checkpoints += events.filter((e) => e.kind === "CHECKPOINT").length;
  }
  assert.equal(checkpoints, 2);
  for (const r of racers) {
    assert.equal(r.checkpointIndex, 7);
    assert(Math.abs(r.x) < 0.01);
    assert.equal(r.draftStrength, 0);
    rows.push([r.x, r.y, r.z, r.liveRank]);
  }
  assert.equal(new Set(racers.map((r) => r.liveRank)).size, 2);
  const above = racers[1];
  samePlane.z = above.z;
  samePlane.vz = above.vz;
  physics.step([above, samePlane], [input, input], 1, dt, true);
  assert(Math.abs(above.x - samePlane.x) >= 0.9);
  const gapPair = [lower, upper].map((f, i) => {
    const r = physics.createRacerState(
      i,
      !!i,
      "SILLAGE",
      i,
      0,
      0,
      0,
      z - i * 3,
    );
    r.y = f.y;
    r.vz = -rules.runSpeed;
    r.grounded = true;
    r.checkpointIndex = 6;
    return r;
  });
  physics.step(gapPair, [input, input], 1, dt, true);
  assert.equal(gapPair[0].draftStrength, 0);
  const respawns = [];
  for (let i = 0; i < 12; i++) {
    const r = physics.createRacerState(i, false, "CHUTE", 0, 0, 0, 0, -1164);
    r.checkpointIndex = 7;
    r.y = -30;
    const events = physics.step([r], [input], 1, dt, true);
    assert(events.some((e) => e.kind === "RESPAWN"));
    const surface = sampleDeckHeightAt(r.x, r.z, 1, r.y + 0.4);
    assert(surface.found && surface.y > 1.98);
    respawns.push(r.x);
  }
  for (const id of ["s8_mail_cross", "s8_dispatch_bridge"]) {
    const d = DECK_SEGMENTS.find((d) => d.id === id)!;
    assert.equal(deckCenterAt(d, d.zStart), d.xCenter);
    assert.equal(deckCenterAt(d, d.zEnd), d.xEnd);
  }
  return {
    opening: CHECKPOINTS[7].zTrigger,
    verticalClearance: upper.y - lower.y,
    overlaidRacers: rows,
    checkpoints,
    sameLevelSeparates: true,
    crossLevelWake: 0,
    respawns,
  };
}
