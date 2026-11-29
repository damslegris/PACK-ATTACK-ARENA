// A fixed input policy used unchanged in both builds. It reads the course authoring data and
// issues the same axis, jump and dash inputs as a player. BotBrain is deliberately not used.
import { BOOST_PADS, DECK_SEGMENTS, MOVING_PLATFORMS, PUSHER_BLOCKS, ROBOT_ARMS, ROLLERS, SORTING_PORTALS, STATIC_BARRIERS, SWEEPERS } from 'course-source/config/courseData';
import { courseStationScale } from 'course-source/config/courseSpace';
import { getMovingPlatformPose, getPusherPose, getRobotArmClawWorld, sampleDeckHeightAt } from 'course-source/physics/ArenaPhysics';
import type { RacerInput, RacerPhysicsState } from 'course-source/physics/ArenaPhysics';

const SKILLS = {
  novice: { throttle: 0.87, reaction: 0.20, steering: 0.31, hazard: 1.30, gate: 0.42, belt: 0.55, boost: 1.9, jumpOffset: 0.04 },
  club: { throttle: 0.96, reaction: 0.13, steering: 0.40, hazard: 1.10, gate: 0.72, belt: 0.68, boost: 1.1, jumpOffset: 0.01 },
  expert: { throttle: 1, reaction: 0.085, steering: 0.46, hazard: 0.92, gate: 1.0, belt: 0.81, boost: 0.62, jumpOffset: 0 },
};
export type BenchmarkSkill = keyof typeof SKILLS;
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

export class BenchmarkPlayer {
  private readonly settings: typeof SKILLS[BenchmarkSkill];
  private planAt = 0;
  private targetX = 0;
  private nextDashAt = 0;
  private jumpAt = -10;
  private lastZ = 20;
  private progressTime = 0;
  private afterFall = false;
  private backUntil = 0;
  private failedCheckpoint = -1;
  private repeatedFalls = 0;

  constructor(skill: BenchmarkSkill) {
    this.settings = SKILLS[skill];
  }

  private obstacles(z: number, t: number, radius: number) {
    const near = (oz: number) => Math.abs(z - oz) <= radius;
    return [
      ...STATIC_BARRIERS.filter(o => near(o.z)).map(o => ({
        x: o.x, z: o.z, width: o.width, depth: o.depth, height: o.height, y: o.yBase,
      })),
      ...PUSHER_BLOCKS.filter(o => near(o.z)).map(o => ({
        x: getPusherPose(o, t + Math.max(0, z - o.z) / 14).x, z: o.z,
        width: o.width, depth: o.depth, height: o.height, y: o.yBase,
      })),
      ...ROLLERS.filter(o => near(o.z)).map(o => ({
        x: o.x, z: o.z, width: o.width, depth: o.radius * 2, height: o.radius * 2, y: o.yCenter - o.radius,
      })),
      ...SWEEPERS.filter(o => near(o.z)).map(o => ({
        x: o.x, z: o.z, width: o.armRadius * 2, depth: o.armRadius * 0.9, height: 0.72, y: o.yBase,
      })),
      ...ROBOT_ARMS.filter(o => !o.decorativeOnly && near(o.zBase)).flatMap(o => {
        const claw = getRobotArmClawWorld(o, t + Math.max(0, z - o.zBase) / 14);
        return [
          { x: o.xBase, z: o.zBase, width: 2.1, depth: 2.1, height: 2.6, y: o.yBase },
          { x: claw.clawX, z: claw.clawZ, width: 1.32, depth: 1.32, height: 0.8, y: claw.clawY - 0.42 },
        ];
      }),
    ];
  }

  private plan(r: RacerPhysicsState, racers: RacerPhysicsState[], t: number) {
    const settings = this.settings;
    const speed = Math.max(8, -r.vz / courseStationScale(r.x, r.z));
    const gate = SORTING_PORTALS.find(o => o.kind === r.faction.optimalPortal && r.z > o.z + 0.2 && r.z - o.z < 36);
    const horizons = [2, 5, 9, 14, 20, 27];
    const obstacles = this.obstacles(r.z - 8, t + 0.45, 16);
    const nearby = racers.filter(o => o !== r && !o.finished && Math.abs(o.y - r.y) < 1.6 && r.z - o.z > 0.5 && r.z - o.z < 8);
    const maxReach = 12;
    const relevantDecks = DECK_SEGMENTS.filter(d => d.zEnd < r.z && d.zStart > r.z - 31);
    const alternatives = relevantDecks.filter(d => /short/i.test(d.id));
    const preferMain = this.failedCheckpoint === r.checkpointIndex && this.repeatedFalls > 0;
    const relevantPlatforms = MOVING_PLATFORMS.filter(d => d.zEnd < r.z && d.zStart > r.z - 31);
    const candidates = [this.targetX, r.x, ...relevantDecks.map(d => d.xCenter),
      ...relevantPlatforms.map(d => getMovingPlatformPose(d, t + clamp((r.z - d.zStart) / speed, 0.25, 1.4)).x)];
    for (let i = -maxReach; i <= maxReach; i++) candidates.push(r.x + i * 0.65);
    if (gate) candidates.push(gate.x);
    let best = -Infinity;
    let chosen = r.x;
    for (const x of candidates) {
      if (Math.abs(x - r.x) > maxReach) continue;
      let score = -Math.abs(x - r.x) * 0.26 - Math.abs(x - this.targetX) * 0.15;
      let invalidSamples = 0;
      for (let i = 0; i < horizons.length; i++) {
        const dz = horizons[i];
        const z = r.z - dz;
        const travel = dz / speed;
        const lane = r.x + clamp(x - r.x, -travel * 10, travel * 10);
        const surf = sampleDeckHeightAt(lane, z, t + travel);
        const importance = 1 - i * 0.11;
        if (!surf.found) {
          invalidSamples++;
          score -= importance * (invalidSamples > 2 ? 5 : 2.3);
          continue;
        }
        invalidSamples = 0;
        const shoulder = [-0.78, 0.78].filter(offset => {
          const side = sampleDeckHeightAt(lane + offset, z, t + travel);
          return side.found && Math.abs(side.y - surf.y) < 0.28;
        }).length;
        score += importance * (shoulder * 1.40 - 1.6 - surf.convVz * settings.belt * 0.31);
        if (surf.y > r.y + 0.52 + dz * 0.12) score -= 2.3 * importance;
        if (preferMain && alternatives.some(d => z <= d.zStart && z >= d.zEnd &&
            Math.abs(lane - d.xCenter) < d.width * 0.5 + 0.3)) score -= 5 * importance;
      }
      for (const o of obstacles) {
        const dz = r.z - o.z;
        if (dz < -o.depth * 0.55 || dz > 24 || o.y > r.y + 2 || r.y > o.y + o.height + 1) continue;
        const lane = r.x + clamp(x - r.x, -Math.max(0, dz) / speed * 10, Math.max(0, dz) / speed * 10);
        const clearance = Math.abs(lane - o.x) - o.width * 0.5;
        if (clearance < 0.82) score -= settings.hazard * (o.height > 1.1 ? 6.0 : 2.0) * (1 - Math.max(0, dz) / 36);
      }
      if (gate) {
        const commitment = 1 - clamp((r.z - gate.z - 5) / 35, 0, 1);
        score += settings.gate * commitment * (Math.abs(x - gate.x) < gate.width * 0.4 ? 5.4 : -0.31 * Math.abs(x - gate.x));
      }
      for (const o of nearby) {
        const following = r.z - o.z;
        if (o.vz > r.vz - 0.3 && Math.abs(x - o.x) < 1.45) score -= settings.throttle * 2.0 / Math.sqrt(following);
      }
      for (const pad of BOOST_PADS) {
        const dz = r.z - pad.z;
        if (dz > 2 && dz < 20 && Math.abs(pad.y - r.y) < 4 && Math.abs(x - pad.x) < pad.width * 0.44) {
          score += (settings.throttle - 0.7) * 4.0;
        }
      }
      if (t - this.progressTime > 0.8 && Math.abs(x - r.x) < 0.7) score -= 10;
      if (score > best) {
        best = score;
        chosen = x;
      }
    }
    return chosen;
  }

  public input(r: RacerPhysicsState, racers: RacerPhysicsState[], t: number): RacerInput {
    const settings = this.settings;
    if (r.finished) return { moveX: 0, moveZ: 0, jumpPressed: false, dashPressed: false, cameraYaw: 0 };
    const fell = r.respawnInvulnTimer > 0;
    if ((fell && !this.afterFall) || r.z < this.lastZ - 0.45) {
      this.lastZ = r.z;
      this.progressTime = t;
      if (fell && !this.afterFall) {
        this.planAt = t;
        this.backUntil = 0;
        this.repeatedFalls = this.failedCheckpoint === r.checkpointIndex ? this.repeatedFalls + 1 : 1;
        this.failedCheckpoint = r.checkpointIndex;
      }
    }
    this.afterFall = fell;
    if (t < this.backUntil) return { moveX: 0, moveZ: 1, jumpPressed: false, dashPressed: false, cameraYaw: 0 };
    if (r.grounded && !r.onDownhill && t - this.progressTime > 1.8) {
      // Reverse out of an actual obstruction with normal controls before checking for another line.
      this.backUntil = t + 0.44;
      this.planAt = this.backUntil;
      this.progressTime = this.backUntil;
      this.lastZ = r.z + 2.4;
      return { moveX: 0, moveZ: 1, jumpPressed: false, dashPressed: false, cameraYaw: 0 };
    }
    if (t >= this.planAt) {
      this.targetX = this.plan(r, racers, t);
      this.planAt = t + settings.reaction;
    }
    const error = this.targetX - r.x;
    const steer = clamp((error - r.vx * 0.07) * settings.steering, -1, 1);
    const speed = Math.max(6, -r.vz / courseStationScale(r.x, r.z));
    const timeTo = (d: number) => Math.max(0, d) / speed;
    const laneAt = (d: number) => r.x + clamp(error, -timeTo(d) * 9, timeTo(d) * 9);
    const upcoming = this.obstacles(r.z - 5, t + 0.30, 11);
    const launch = Math.max(0.98, speed * (0.105 + settings.jumpOffset));
    const standingDeck = sampleDeckHeightAt(r.x, r.z, t);
    const gap = [launch, launch + 0.65, launch + 1.3].some(d => {
      const floor = sampleDeckHeightAt(laneAt(d), r.z - d, t + timeTo(d));
      return !floor.found || floor.y > r.y + 0.43 + Math.abs(standingDeck.slopeDyDz) * d;
    });
    const obstacleJump = upcoming.some(o => {
      const dz = r.z - o.z - o.depth * 0.35;
      return dz > 0 && dz < 0.36 * speed && o.height < 1.2 && o.y < r.y + 0.4 &&
        o.y + o.height > r.y + 0.2 && Math.abs(laneAt(dz) - o.x) < o.width * 0.5 + 0.53;
    });
    const jump = r.grounded && t - this.jumpAt > 0.45 && (gap || obstacleJump || t - this.progressTime > 0.75);
    if (jump) this.jumpAt = t;
    const safeBoost = [3, 6, 10].every(d => {
      const floor = sampleDeckHeightAt(laneAt(d), r.z - d, t + timeTo(d));
      return floor.found && Math.abs(floor.y - r.y) < 0.85;
    }) && !upcoming.some(o => {
      const dz = r.z - o.z;
      return dz > -0.5 && dz < 11 && Math.abs(laneAt(dz) - o.x) < o.width * 0.5 + 0.90 &&
        o.y < r.y + 1.2 && o.y + o.height > r.y;
    });
    const dash = r.grounded && !jump && r.hitStunTimer <= 0 && t > this.nextDashAt && r.z < -17 &&
      r.boostEnergy >= settings.boost && r.boostTimer <= 0 && r.dashTimer <= 0 && Math.abs(error) < 1.28 &&
      (r.dashCooldownTimer <= 0 || (settings.throttle === 1 && r.boostEnergy > 3.1)) && safeBoost;
    if (dash) this.nextDashAt = t + settings.reaction + 0.12;
    return { moveX: steer, moveZ: -settings.throttle, jumpPressed: jump, dashPressed: dash, cameraYaw: 0 };
  }
}
