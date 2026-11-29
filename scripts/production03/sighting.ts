// Observer only: the player and all eleven rivals come from a normal grid.
// Find a shot on two *different* decks where opaque world geometry does NOT
// hide a rival. No camera or racer is moved to manufacture the picture.
import { Raycaster, Vector3 } from "three";
import { coursePoint } from "../../src/config/courseSpace";
import { DECK_SEGMENTS, deckCenterAt } from "../../src/config/courseData";
const sites = {
  palonnier: DECK_SEGMENTS.filter((d) => /s7_(crown|stairs)/.test(d.id)),
  ciseaux: DECK_SEGMENTS.filter((d) =>
    /^(s8_(mail|dispatch|runoff)|s9_(mail|dispatch))/.test(d.id),
  ),
};
export function find(m: any, e: any, site: keyof typeof sites, seed: number) {
  m.startRace(seed);
  m.autoPilotPlayer = true;
  const r = m.getPlayerState(),
    end = site === "palonnier" ? -916 : -1181,
    start = site === "palonnier" ? -867 : -1122;
  const ray = new Raycaster(),
    point = new Vector3(),
    direction = new Vector3(),
    ndc = new Vector3(),
    ego = new Vector3();
  const support = (r: any) =>
    r.grounded &&
    sites[site].find(
      (d) =>
        r.z <= d.zStart &&
        r.z >= d.zEnd &&
        Math.abs(r.x - deckCenterAt(d, r.z)) < d.width * 0.5 + 0.12 &&
        Math.abs(
          r.y -
            (d.yStart +
              ((d.yEnd - d.yStart) * (d.zStart - r.z)) / (d.zStart - d.zEnd)),
        ) < 0.16,
    );
  const alternate = (id: string) =>
    id.includes("_crown_") || id.includes("_mail_");
  let best: any = null;
  const draw = e.render;
  try {
    e.render = () => {};
    for (let frame = 0; frame < 9000 && r.z > end; frame++) {
      m.updateFrame(1 / 60);
      if (frame % 4 || r.z > start) continue;
      const deck = support(r);
      if (!deck) continue;
      e.camera.updateMatrixWorld();
      coursePoint(ego, r.x, r.y + r.faction.heightMeters * 0.53, r.z).project(
        e.camera,
      );
      for (const other of m.racers) {
        if (
          other.isPlayer ||
          Math.abs(other.z - r.z) > 21 ||
          Math.abs(other.y - r.y) < (site === "ciseaux" ? 1.55 : 1.9)
        )
          continue;
        const otherDeck = support(other);
        if (!otherDeck || alternate(deck.id) === alternate(otherDeck.id))
          continue;
        coursePoint(
          point,
          other.x,
          other.y + other.faction.heightMeters * 0.69,
          other.z,
        );
        ndc.copy(point).project(e.camera);
        const distance = point.distanceTo(e.camera.position);
        if (
          ndc.z < 0 ||
          ndc.z >= 1 ||
          Math.abs(ndc.x) > 0.8 ||
          Math.abs(ndc.y) > 0.64 ||
          distance > 28 ||
          Math.hypot(ego.x - ndc.x, ego.y - ndc.y) < 0.13
        )
          continue;
        // A visible lid is not a readable silhouette. Prefer a close view,
        // clear across the body as well as at the head and feet.
        const score = distance + 0.8 * Math.abs(ndc.x) + 0.4 * Math.abs(ndc.y);
        if (best && score >= best.score) continue;
        ray.near = 0.06;
        ray.far = distance - 0.2;
        ray.set(
          e.camera.position,
          direction.copy(point).sub(e.camera.position).normalize(),
        );
        const opaque: any[] = [];
        m.world.root.updateWorldMatrix(true, true);
        m.world.root.traverseVisible((o: any) => {
          if (
            o.isMesh &&
            [o.material]
              .flat()
              .some((v: any) => v && (!v.transparent || v.opacity > 0.65))
          )
            opaque.push(o);
        });
        if (ray.intersectObjects(opaque, false).length) continue;
        const rays = [
          [-0.18, 0.24],
          [0.18, 0.24],
          [0, 0.52],
          [-0.18, 0.83],
          [0.18, 0.83],
        ];
        if (
          rays.some(([dx, h]) => {
            coursePoint(
              point,
              other.x + dx,
              other.y + other.faction.heightMeters * h,
              other.z,
            );
            ray.far = point.distanceTo(e.camera.position) - 0.17;
            ray.set(
              e.camera.position,
              direction.copy(point).sub(e.camera.position).normalize(),
            );
            return ray.intersectObjects(opaque, false).length > 0;
          })
        )
          continue;
        const pose = (s: any, d: string) => ({
          callsign: s.callsign,
          deck: d,
          x: s.x,
          y: s.y,
          z: s.z,
          rank: s.liveRank,
        });
        best = {
          score,
          clearRays: 1 + rays.length,
          seed,
          site,
          frame,
          time: m.raceTime,
          player: pose(r, deck.id),
          rival: pose(other, otherDeck.id),
          eye: e.camera.position.toArray(),
          ndc: ndc.toArray(),
          distance,
          testedMeshes: opaque.length,
        };
      }
    }
  } finally {
    e.render = draw;
  }
  return best;
}
