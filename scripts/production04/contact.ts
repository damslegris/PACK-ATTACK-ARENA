import assert from "node:assert/strict";
import {
  WORKS,
  workPose,
  readBodies,
  drumDrive,
  type Work,
} from "../../src/config/shiftWorks";
import {
  ROBOT_ARMS,
  DECK_SEGMENTS,
  MOVING_PLATFORMS,
  CHECKPOINTS,
} from "../../src/config/courseData";
import { sorterPose } from "../../src/config/sorterCycle";
import { PHYSICS_CONFIG as rules } from "../../src/config/physicsConfig";
import {
  ArenaPhysics,
  sampleDeckHeightAt,
  getMovingPlatformPose,
} from "../../src/physics/ArenaPhysics";
const dt = rules.fixedDt,
  rulesInput = {
    moveX: 0,
    moveZ: -1,
    jumpPressed: false,
    dashPressed: false,
    cameraYaw: 0,
  };
const physics = new ArenaPhysics();
function racer(x: number, y: number, z: number, bot: boolean, air = false) {
  const r = physics.createRacerState(0, !bot, "BANC", 0, 0, 0, x, z);
  r.y = y;
  r.vz = -12.6;
  r.grounded = !air;
  r.checkpointIndex = CHECKPOINTS.filter((c) => c.zTrigger >= z).at(-1)!.index;
  return r;
}
function touch(
  id: string,
  x: number,
  y: number,
  z: number,
  t: number,
  bot = false,
  air = false,
) {
  const r = racer(x, y, z, bot, air),
    events = physics.step([r], [rulesInput], t, dt, true);
  const hit = events.some((e) => e.kind === "OBSTACLE_HIT" && e.machine === id);
  return { hit, response: [r.vx, r.vy, r.vz, r.hitStunTimer, r.squash] };
}
const yes = (b: any, id: string) =>
  assert(b.hit, `Need installed contact: ${id}, ${JSON.stringify(b)}`);
const no = (b: any, id: string) => assert(!b.hit, `Unexpected contact: ${id}`);
const alt: Record<string, number> = {
  D7_bielle: -3.2,
  D7_sertir: 0,
  D7_affranchir: 0,
  V6_separateur: -4,
  V6_estampe: -5.5,
  V6_chasse: -4.2,
  V6_balle: -1.5,
  V6_doigt: -4,
  V6_lot: -3.8,
  V6_bielle: 4.15,
  V6_boites: 3.6,
  V6_calibre: 4.16,
  V6_navette: 4.4,
  V6_casier: -4.22,
  V6_cran: -1.38,
  V6_cremaillere: 3.41,
  V6_peson: -4.14,
  V6_amorce: -3.4,
  V6_aiguilleur: -3.05,
  C3_carton: -5,
  C3_cliquet: 5,
  C3_piston_G: 4,
  C3_piston_D: -4,
  C3_allotir: -7,
  G4_pied: -4,
  G4_cloche: 4,
  G4_verrou: -4,
  G4_convoyage: -5.5,
  T5_baluchon: -2.6,
  T5_mandrins: -3.6,
  P6_ebauche: 4,
  P6_reprise: 5.2,
  P6_detourage: -3,
  B6_contrepoids: -5.4,
  B6_volant: 3.65,
  F8_languette: -3,
  F8_oblitere: -1.5,
  F8_depiler: 1.55,
  F9_lest: 4,
  F9_pli: -4,
  F9_affranchir: 5.5,
  F9_sacoche: 6.25,
  F9_bascule: -3,
  aiguille_03: -5,
  indexeur_G4: -2.79,
  battant_D4: 2.87,
  sertisseuse_04: 6.3,
  transbordeur_05: -6.4,
  emboutisseuse_06: -3.7,
  balancier_06: -6.3,
  taquet_Q9: 0.86,
  peigne_X9: -1.19,
  courrier_09: -6.85,
};
const report: any = {
  method:
    "Normal 60 Hz step / two substeps, same collider and input for either driver; fixtures are deliberately placed. Not race statistics.",
  works: [],
  arms: [],
  drives: [],
  tables: [],
};
for (const m of WORKS) {
  const camber = m.id === "courrier_09" ? 0.96 : 0;
  let component: { t: number; x: number; y: number; z: number } | null = null,
    minLane = Infinity;
  for (let k = 0; k < 240; k++) {
    const t = 4 * m.period + (k * m.period) / 240,
      q = workPose(m, t),
      floor = sampleDeckHeightAt(q.x, m.z, t, m.y + 0.5 + camber);
    if (
      !component &&
      floor.found &&
      Math.abs(floor.y - m.y) < 0.35 + camber &&
      (m.kind !== "feed" || Math.abs(q.x - m.x) < 0.55) &&
      (m.kind !== "carrier" || Math.abs(q.x) < 2) &&
      (m.kind !== "ram" || Math.abs(q.x - m.x) > m.travel * 0.75) &&
      (m.kind !== "hammer" || Math.abs(q.x - m.x) < 0.8) &&
      (m.kind !== "comb" || q.bottom + m.h > m.y + 0.5) &&
      q.bottom < floor.y + 0.3
    ) {
      component = {
        t,
        x: q.x + (m.gauge ? m.w * 0.36 : 0),
        y: floor.y,
        z: m.z + 0.1,
      };
    }
    // Probe actual continuous lane band on this gallery/deck at each pose.
    let run = 0,
      longest = 0;
    for (let x = -10; x <= 10; x += 0.16) {
      const f = sampleDeckHeightAt(x, m.z, t, m.y + 0.42 + camber);
      let blocked = !f.found || Math.abs(f.y - m.y) > 0.43 + camber;
      if (
        (m.id === "indexeur_G4" && x > -2.45) ||
        (m.id === "battant_D4" && x < 2.5) ||
        (m.id === "peigne_X9" && Math.abs(x) > 1.6)
      )
        blocked = true;
      readBodies(
        m,
        q,
        f.y,
        rules.colliderHeight,
        (cx, _cz, _b, _top, w, _d) => {
          if (Math.abs(x - cx) < w + rules.colliderRadius) blocked = true;
        },
      );
      run = blocked ? 0 : run + 0.16;
      longest = Math.max(run, longest);
    }
    minLane = Math.min(minLane, longest);
  }
  assert(component, m.id);
  const { x, y, z, t } = component,
    hit = touch(m.id, x, y, z, t),
    ai = touch(m.id, x, y, z, t, true);
  yes(hit, m.id);
  assert.deepEqual(hit, ai);
  assert(
    hit.response[3] <= rules.hitStunDuration &&
      hit.response[3] > 0 &&
      Math.abs(hit.response[0]) <= rules.maxKnockbackSpeed,
  );
  const ax = alt[m.id],
    ay = sampleDeckHeightAt(ax, m.z, t, m.y + 0.4);
  assert(ay.found);
  no(touch(m.id, ax, ay.y, z, t), m.id + " outside");
  assert(minLane > 0.53, m.id + ": no clear lane");
  if (m.kind === "press" || m.kind === "carrier" || m.kind === "comb") {
    let clear = false;
    for (let k = 0; k < 160; k++) {
      const at = m.period * (1 + k / 160),
        q = workPose(m, at);
      if (m.kind === "carrier" && Math.abs(q.x - x) > 0.65) continue;
      if (m.kind === "comb" ? q.bottom + m.h > m.y + 0.07 : q.bottom < y + 1.42)
        continue;
      no(touch(m.id, x, y, z, at), m.id + " open");
      clear = true;
      break;
    }
    assert(clear, m.id + " clear stroke");
  }
  if (m.kind === "ram" || m.kind === "comb")
    no(touch(m.id, x, y + 1.58, z, t, false, true), m.id + " jump");
  report.works.push({
    id: m.id,
    hit: component,
    response: hit.response,
    aiIdentical: true,
    clear: ax,
    minOpenCenterBandM: +minLane.toFixed(2),
    phases: 240,
  });
}
for (const a of ROBOT_ARMS.filter((a) => a.cycle)) {
  const t = (4 - a.phase / (2 * Math.PI)) / a.freq,
    q = sorterPose(a, t),
    toe = a.cycle === "rake" ? 1.5 : 0,
    x = q.clawX + q.dirX * toe,
    z = q.clawZ + q.dirZ * toe;
  const hit = touch(a.id, x, 7, z, t);
  yes(hit, a.id);
  assert.deepEqual(hit, touch(a.id, x, 7, z, t, true));
  if (a.cycle === "rake")
    no(touch(a.id, x, 8.48, z, t, false, true), a.id + " toe jump");
  else {
    const at = t + 0.5 / a.freq,
      raised = sorterPose(a, at);
    no(touch(a.id, raised.clawX, 7, raised.clawZ, at), a.id + " under parcel");
  }
  report.arms.push({
    id: a.id,
    sweepDeg: Math.round((2 * a.sweepAmpYaw * 180) / Math.PI),
    radius: a.reachRadius,
    response: hit.response,
    canJumpToe: a.cycle === "rake",
    canPassUnder: a.cycle === "lift",
  });
}
for (const d of DECK_SEGMENTS.filter((d) => d.driveKey)) {
  const z = (d.zStart + d.zEnd) * 0.5,
    v = [];
  for (let k = 0; k < 200; k++) {
    const t = k * 0.045,
      { speed } = drumDrive(d.driveKey!, t),
      diff =
        (drumDrive(d.driveKey!, t + 0.0001).distance -
          drumDrive(d.driveKey!, t - 0.0001).distance) /
        0.0002;
    assert(Math.abs(speed - diff) < 0.00001);
    const f = sampleDeckHeightAt(d.xCenter, z, t);
    assert(Math.abs(f.convVz - speed) < 1e-7);
    v.push(speed);
  }
  assert(Math.min(...v) < -3 && Math.max(...v) > 0);
  report.drives.push({ id: d.id, min: Math.min(...v), max: Math.max(...v) });
}
for (const m of MOVING_PLATFORMS) {
  const z = (m.zStart + m.zEnd) / 2;
  for (let k = 0; k < 120; k++) {
    const t = k / (120 * m.freq),
      p = getMovingPlatformPose(m, t);
    const f = sampleDeckHeightAt(p.x, z, t);
    assert(Math.abs(f.y - p.y) < 0.00001);
    assert.equal(f.platVx, p.vx);
    assert.equal(f.platVy, p.vy);
  }
  report.tables.push({ id: m.id, axis: m.moveAxis, stroke: m.amplitude * 2 });
}
console.log(JSON.stringify(report));
