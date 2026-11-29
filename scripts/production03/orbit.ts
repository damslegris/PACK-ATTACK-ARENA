import assert from "node:assert/strict";
import * as T from "three";
import { buildJunctions } from "../../src/world/mill/JunctionWorks";
import { buildLineBed } from "../../src/world/mill/LineBeds";
import { ArenaPhysics } from "../../src/physics/ArenaPhysics";
import { ArcadeCamera } from "../../src/camera/ArcadeCamera";
import { coursePoint } from "../../src/config/courseSpace";
import {
  DECK_SEGMENTS as decks,
  deckCenterAt,
} from "../../src/config/courseData";
// No GPU: actual triangle intersection against the built crossing and both
// beds. Settled camera orbit; the browser test separately follows moving cars.
export function auditOrbit() {
  const root = new T.Group(),
    material = new T.MeshStandardMaterial(),
    tex = new T.Texture();
  buildJunctions(root, material, {
    envTextures: new Map([["junction_transfers", tex]]),
  } as any);
  const ds = decks.filter(
    (d) =>
      d.id.includes("_mail_") ||
      d.id === "s8_runoff" ||
      d.id.includes("_dispatch_"),
  );
  const meshes = root.children.filter((m) => m.name.includes("postal"));
  for (const d of ds) meshes.push(buildLineBed(d, material).mesh);
  const ray = new T.Raycaster(),
    aim = new T.Vector3(),
    dir = new T.Vector3(),
    physics = new ArenaPhysics();
  let samples = 0,
    minimumLensDistance = Infinity,
    maxProjectedX = 0,
    maxProjectedY = 0;
  const hits: any[] = [];
  for (let faction = 0; faction < 6; faction++)
    for (const d of ds)
      for (const u of [0.09, 0.5, 0.91])
        for (const edge of [-1, 0, 1])
          for (const yaw of [-1.57, -0.65, 0, 0.65, 1.57, 3.14])
            for (const pitch of [-0.28, 0, 0.38]) {
              const z = d.zStart + (d.zEnd - d.zStart) * u,
                x = deckCenterAt(d, z) + edge * (d.width * 0.5 - 0.6),
                y = d.yStart + u * (d.yEnd - d.yStart),
                r = physics.createRacerState(
                  0,
                  true,
                  "ORBITE",
                  faction,
                  0,
                  0,
                  x,
                  z,
                );
              r.y = y;
              r.grounded = true;
              r.vz = -12;
              const rig = new ArcadeCamera(),
                cam = new T.PerspectiveCamera(55, 16 / 9, 0.08, 1800);
              rig.snapBehindRacer(r);
              for (let i = 0; i < 48; i++)
                rig.updateGameplay(cam, r, yaw, pitch, 2, false, 1 / 60);
              coursePoint(aim, x, y + 0.75, z);
              dir.copy(cam.position).sub(aim);
              minimumLensDistance = Math.min(minimumLensDistance, dir.length());
              ray.near = 0.045;
              ray.far = dir.length() - 0.04;
              ray.set(aim, dir.normalize());
              const hit = ray.intersectObjects(meshes, false)[0];
              if (hit)
                hits.push({
                  deck: d.id,
                  z,
                  x,
                  yaw,
                  pitch,
                  name: hit.object.name,
                  dist: hit.distance,
                });
              cam.updateMatrixWorld();
              aim.project(cam);
              maxProjectedX = Math.max(maxProjectedX, Math.abs(aim.x));
              maxProjectedY = Math.max(maxProjectedY, Math.abs(aim.y));
              samples++;
            }
  const report = {
    method:
      "Settled lens on eight scissor beds: three stations × three lateral offsets × six yaws × three pitch stops, six packaging silhouettes. Rays from +0.75 m to the actual lens, against new junction and deck triangles.",
    samples,
    hits,
    minimumLensDistance,
    maxProjectedX,
    maxProjectedY,
  };
  console.log(JSON.stringify(report));
  assert.equal(hits.length, 0);
  assert(minimumLensDistance > 0.77);
  assert(maxProjectedX < 1 && maxProjectedY < 1);
  return report;
}
auditOrbit();
