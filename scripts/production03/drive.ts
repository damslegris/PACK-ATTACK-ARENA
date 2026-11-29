// Only linked into the review page by the external inspector. These drives
// start on the grid; input is the only intervention in the branch trials.
import { Box3, Raycaster, Vector3 } from "three";
import { coursePoint } from "../../src/config/courseSpace";
import { DECK_SEGMENTS, deckCenterAt } from "../../src/config/courseData";
export const spans = {
  compacteur: [659, 714],
  palonnier: [839, 924],
  ciseaux: [1106, 1184],
} as const;
type Site = keyof typeof spans;
export function observer(m: any, e: any) {
  const ray = new Raycaster(),
    box = new Box3(),
    p = new Vector3(),
    dir = new Vector3();
  const meshes: any[] = [];
  m.world.root.updateWorldMatrix(true, true);
  for (const g of m.world.root.children) {
    if (!/^(Raccord03|Usine02|Campus02|Lit |Lisses biaisées)/.test(g.name))
      continue;
    g.traverse((mesh: any) => {
      if (!mesh.isMesh) return;
      mesh.geometry.computeBoundingBox();
      meshes.push({
        mesh,
        group: g.name,
        b: mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld),
      });
    });
  }
  return () => {
    const r = m.getPlayerState(),
      eye = e.camera.position;
    coursePoint(p, r.x, r.y + 0.75, r.z);
    box.min.copy(eye).min(p);
    box.max.copy(eye).max(p);
    dir.copy(eye).sub(p);
    ray.near = 0.04;
    ray.far = dir.length() - 0.025;
    ray.set(p, dir.normalize());
    const hits = [];
    for (const s of meshes) {
      if (!box.intersectsBox(s.b)) continue;
      const hit = ray.intersectObject(s.mesh, false)[0];
      if (hit)
        hits.push({
          z: +r.z.toFixed(2),
          name: s.group,
          m: +hit.distance.toFixed(2),
        });
    }
    return hits;
  };
}
function targets(site: Site, alt: boolean, z: number) {
  const s = -z;
  if (site === "compacteur")
    return alt
      ? s < 674
        ? -2.35
        : s < 688
          ? -2.35 - ((s - 674) * 4.45) / 14
          : -6.8
      : 1.2;
  if (site === "palonnier") return alt ? 0 : 4.25;
  const d = DECK_SEGMENTS.find(
    (d) => d.id === (alt ? "s8_mail_cross" : "s8_dispatch_bridge"),
  )!;
  return deckCenterAt(d, z - 2.4);
}
export function trial(
  m: any,
  e: any,
  site: Site,
  alternate: boolean,
  seed: number,
) {
  const dt = 1 / 60,
    [from, to] = spans[site],
    original = m.controller.sampleInput;
  m.startRace(seed);
  m.autoPilotPlayer = true;
  const r = m.getPlayerState(),
    draw = e.render,
    check = observer(m, e);
  let samples = 0,
    respawns = 0,
    jump = false,
    land = false,
    gate = -1;
  const trace: any[] = [],
    hits: any[] = [];
  try {
    e.render = () => {};
    for (let k = 0; k < 10000 && r.z > -from; k++) m.updateFrame(dt);
  } finally {
    e.render = draw;
  }
  if (r.z > -from) throw Error("approach not reached");
  m.autoPilotPlayer = false;
  m.controller.sampleInput = () => {
    const target = targets(site, alternate, r.z),
      launch =
        site === "palonnier" &&
        alternate &&
        !jump &&
        r.z < -890.35 &&
        r.z > -892.35;
    return {
      moveX: Math.max(-1, Math.min(1, (target - r.x) * 0.66 - r.vx * 0.066)),
      moveZ: -1,
      jumpPressed: launch,
      dashPressed: false,
      cameraYaw: 0,
    };
  };
  function drive(station: number) {
    try {
      e.render = () => {};
      for (let k = 0; k < 1500 && r.z > -station; k++) {
        m.updateFrame(dt);
        const z = -r.z;
        for (const ev of m.physics.events) {
          if (ev.racerIndex !== r.index) continue;
          if (ev.kind === "RESPAWN") respawns++;
          if (ev.kind === "JUMP" && z > 887 && z < 896) jump = true;
          if (ev.kind === "LAND" && z > 895 && z < 909) land = true;
          if (ev.kind === "CHECKPOINT") gate = r.checkpointIndex;
        }
        if (k % 3 === 0) {
          samples++;
          hits.push(...check());
          trace.push([
            +z.toFixed(2),
            +r.x.toFixed(2),
            +r.y.toFixed(2),
            Number(r.grounded),
            r.liveRank,
          ]);
        }
        if (respawns) throw Error("branch respawn " + site + " " + r.z);
      }
    } finally {
      e.render = draw;
    }
    e.render();
    const eye = e.camera.position.toArray();
    return {
      z: r.z,
      x: r.x,
      y: r.y,
      time: m.raceTime,
      eye,
      rank: r.liveRank,
      checkpoint: r.checkpointIndex,
      grounded: r.grounded,
      field: m.racers
        .filter((o: any) => !o.isPlayer && Math.abs(o.z - r.z) < 24)
        .map((o: any) => [
          o.callsign,
          +o.x.toFixed(2),
          +o.y.toFixed(2),
          +o.z.toFixed(2),
        ]),
    };
  }
  return {
    drive,
    close() {
      const merge = drive(to);
      m.controller.sampleInput = original;
      return {
        site,
        alternate,
        seed,
        merge,
        samples,
        respawns,
        jump,
        land,
        gate,
        hits,
        trace,
      };
    },
  };
}
export function whole(m: any, e: any) {
  m.startRace(2026);
  m.autoPilotPlayer = true;
  const check = observer(m, e),
    draw = e.render;
  let samples = 0;
  const hits = [];
  try {
    e.render = () => {};
    for (let k = 0; k < 12000 && m.phase !== "RESULTS"; k++) {
      m.updateFrame(1 / 60);
      if (k % 6 === 0 && m.phase === "RACING") {
        samples++;
        hits.push(...check());
      }
    }
  } finally {
    e.render = draw;
  }
  return { phase: m.phase, samples, hits };
}
