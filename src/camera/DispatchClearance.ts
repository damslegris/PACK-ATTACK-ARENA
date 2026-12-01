import {
  DECK_SEGMENTS,
  deckCenterAt,
  type DeckSegment,
} from "../config/courseData";
import type { RacerPhysicsState } from "../physics/ArenaPhysics";
import type { Vector3 } from "three";

// The two decks occupy the same x,z at CP7. A highest-floor camera probe
// cannot identify the correct chamber. Match the racer's current support,
// then slide the lens INSIDE that passage; the runner/input is never moved.
const mail = DECK_SEGMENTS.filter((d) => d.id.includes("_mail_"));
const bridge = DECK_SEGMENTS.filter(
  (d) => d.id === "s8_runoff" || d.id.includes("_dispatch_"),
);
const at = (line: DeckSegment[], z: number) =>
  line.find((d) => z <= d.zStart && z >= d.zEnd) ??
  (z > line[0].zStart ? line[0] : line[line.length - 1]);
const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const height = (d: DeckSegment, z: number) =>
  d.yStart +
  (d.yEnd - d.yStart) * clamp((d.zStart - z) / (d.zStart - d.zEnd), 0, 1);
export function clearDispatchLens(r: RacerPhysicsState, eye: Vector3): number {
  if (r.z > -1118 || r.z < -1181) return 0;
  const below = at(mail, r.z),
    belowY = height(below, r.z);
  const line =
    Math.abs(r.x - deckCenterAt(below, r.z)) < below.width * 0.5 + 0.3 &&
    r.y < belowY + 2.95
      ? mail
      : bridge;
  const support = at(line, r.z);
  if (
    r.y < height(support, r.z) - 0.6 ||
    Math.abs(r.x - deckCenterAt(support, r.z)) > support.width * 0.5 + 0.05
  )
    return 0;
  const d = at(line, eye.z),
    centre = deckCenterAt(d, eye.z),
    beforeX = eye.x,
    beforeY = eye.y;
  // Keep turning room behind the runner: sliding the shoulder on the wall is
  // preferable to zooming the lens through the can when looking sideways.
  eye.x = clamp(
    eye.x,
    centre - d.width * 0.5 + 0.55,
    centre + d.width * 0.5 - 0.55,
  );
  eye.y = Math.max(eye.y, height(d, eye.z) + 1.1);
  // At a full side-look there may be no horizontal boom left. Rise above
  // the shell rather than putting the near plane into its aluminium wrap.
  const tight = clamp(1 - Math.hypot(eye.x - r.x, eye.z - r.z) / 2.8, 0, 1);
  if (tight > 0)
    eye.y = Math.max(
      eye.y,
      r.y + 1.1 + tight * (r.faction.heightMeters + 0.65),
    );
  if (line === mail && eye.z <= -1138.6 && eye.z >= -1160.4)
    eye.y = Math.min(eye.y, 0.3);
  // At a skew-to-straight knuckle the straight sightline can clip the inside
  // corner even when BOTH endpoints are clear. Retract only that short arm.
  const y = r.y + 0.75,
    dx = eye.x - r.x,
    dy = eye.y - y,
    dz = eye.z - r.z;
  let arm = 1;
  for (let k = 1; k <= 8; k++) {
    const t = k / 8,
      z = r.z + t * dz,
      deck = at(line, z),
      x = r.x + t * dx;
    if (Math.abs(x - deckCenterAt(deck, z)) > deck.width * 0.5 - 0.09) {
      arm = (k - 1) / 8;
      break;
    }
  }
  if (!arm) eye.set(r.x, r.y + r.faction.heightMeters + 1.1, r.z);
  else if (arm < 1) {
    eye.set(r.x + dx * arm, y + dy * arm, r.z + dz * arm);
  }
  return clamp(
    Math.abs(eye.x - beforeX) * 0.26 +
      Math.abs(eye.y - beforeY) * 0.21 +
      (1 - arm),
    0,
    0.91,
  );
}
