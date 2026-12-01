import type { BotProfileKind } from '../config/brand';
import { FINISH_Z } from '../config/courseData';
import { PHYSICS_CONFIG as rules } from '../config/physicsConfig';
import type { ArenaPhysics, RacerInput, RacerPhysicsState } from '../physics/ArenaPhysics';
import { hasDashRunway, planRaceLine, readLaunch, recoveryLine, shouldHop } from './TrackNavigation';
import type { RaceLine, RaceLineStyle } from './TrackNavigation';

export class SeededRandom {
  private state: number;
  constructor(seed: number) {
    this.state = (seed >>> 0) || 1;
  }
  public next(): number {
    let x = this.state;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.state = x >>> 0;
    return this.state / 0xffffffff;
  }
  public range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }
}

interface DrivingStyle extends Omit<RaceLineStyle, 'laneBias'> {
  reactionSeconds: number;
  throttle: number;
  laneHold: number;
  boostReserve: number;
  boostRepeatAfter: number;
  jumpAccuracy: number;
}

const STYLES: Record<BotProfileKind, DrivingStyle> = {
  AGGRESSIVE:   { reactionSeconds: 0.15, throttle: 1.00, lookahead: 7, risk: 0.61, blocking: 1.15, laneHold: 0.92, boostReserve: 0.28, boostRepeatAfter: 0.43, jumpAccuracy: 0.99 },
  RISK_TAKER:   { reactionSeconds: 0.18, throttle: 1.00, lookahead: 7, risk: 0.95, blocking: 1.05, laneHold: 0.82, boostReserve: 0.12, boostRepeatAfter: 0.32, jumpAccuracy: 0.94 },
  BALANCED:     { reactionSeconds: 0.20, throttle: 0.99, lookahead: 7, risk: 0.53, blocking: 0.97, laneHold: 0.86, boostReserve: 0.96, boostRepeatAfter: 0.56, jumpAccuracy: 0.97 },
  CAUTIOUS:     { reactionSeconds: 0.25, throttle: 0.97, lookahead: 7, risk: 0.18, blocking: 1.05, laneHold: 0.85, boostReserve: 1.55, boostRepeatAfter: 0.82, jumpAccuracy: 0.98 },
  INCONSISTENT: { reactionSeconds: 0.27, throttle: 0.95, lookahead: 6, risk: 0.42, blocking: 0.66, laneHold: 0.79, boostReserve: 0.75, boostRepeatAfter: 0.62, jumpAccuracy: 0.88 },
};

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

export class BotBrain {
  public readonly racerIndex: number;
  public readonly profile: BotProfileKind;

  private readonly style: DrivingStyle;
  private readonly rng: SeededRandom;
  private readonly bias: number;
  private readonly tempoPhase: number;
  private line: RaceLine | null = null;
  private replanAt = 0;
  private nextDashDecision = 0;
  private nextJumpDecision = 0;
  private lastProgressZ = Infinity;
  private stalledTime = 0;
  private wasRespawning = false;
  private wasGrounded = true;
  private landingX: number | null = null;
  private lastHit = 0;
  private retreatUntil = 0;
  private retreatCooldownUntil = 0;
  private failedCheckpoint = -1;
  private repeatFalls = 0;

  constructor(racerIndex: number, profile: BotProfileKind, seed: number) {
    this.racerIndex = racerIndex;
    this.profile = profile;
    this.rng = new SeededRandom(seed + racerIndex * 7919);
    this.style = STYLES[profile];
    this.bias = this.rng.range(-6.5, 6.5);
    this.tempoPhase = this.rng.range(0, Math.PI * 2);
  }

  public computeInput(
    r: RacerPhysicsState,
    allRacers: RacerPhysicsState[],
    raceTime: number,
    dt: number,
    _physics: ArenaPhysics,
  ): RacerInput {
    if (r.finished) return { moveX: 0, moveZ: 0, jumpPressed: false, dashPressed: false, cameraYaw: 0 };

    const respawning = r.respawnInvulnTimer > 0;
    if (respawning && !this.wasRespawning) {
      this.line = null;
      this.landingX = null;
      this.lastProgressZ = r.z;
      this.stalledTime = 0;
      this.retreatUntil = 0;
      this.repeatFalls = r.checkpointIndex === this.failedCheckpoint ? this.repeatFalls + 1 : 1;
      this.failedCheckpoint = r.checkpointIndex;
    }
    this.wasRespawning = respawning;
    if (r.z < this.lastProgressZ - 0.54) {
      this.lastProgressZ = r.z;
      this.stalledTime = 0;
    } else {
      this.stalledTime += dt;
    }
    if (r.grounded && !this.wasGrounded) {
      this.landingX = null;
      this.replanAt = raceTime;
    }
    this.wasGrounded = r.grounded;
    if (r.hitStunTimer > this.lastHit + 0.1) {
      this.landingX = null;
      this.replanAt = raceTime;
    }
    this.lastHit = r.hitStunTimer;

    if (!this.line || raceTime >= this.replanAt) {
      const recoverySide = Math.sin(raceTime * 2.3 + this.tempoPhase) > 0 ? 1 : -1;
      if (this.stalledTime > 0.72 && this.landingX === null) {
        const target = recoveryLine(r, raceTime, recoverySide * 13);
        this.line = { target, jump: false, safeDash: false, overtaking: false };
      } else {
        // A second failed attempt favours the continuous lanes until the next checkpoint.
        const recovery = r.checkpointIndex === this.failedCheckpoint ? Math.min(3, this.repeatFalls) : 0;
        this.line = planRaceLine(r, allRacers, raceTime, { ...this.style, laneBias: this.bias, recovery });
      }
      this.replanAt = raceTime + this.style.reactionSeconds * this.rng.range(0.88, 1.12);
    }

    const line = this.line;
    // When a rotor or stopped pack pins a driver, create room with the normal
    // reverse input. This short retreat cannot move the racer between decks.
    if (!r.onDownhill && this.stalledTime > 1.55 && raceTime >= this.retreatCooldownUntil) {
      this.retreatUntil = raceTime + 0.54;
      this.retreatCooldownUntil = raceTime + 2.5;
      this.landingX = null;
    }
    if (raceTime < this.retreatUntil) {
      const moveX = clamp((line.target.x - r.x - r.vx * 0.075) * 0.4, -0.46, 0.46);
      return { moveX, moveZ: 0.94, jumpPressed: r.grounded, dashPressed: false, cameraYaw: 0 };
    }
    const targetX = this.landingX ?? line.target.x;
    const err = targetX - r.x;
    const remaining = Math.max(1.1, r.z - line.target.z);
    const trackGain = r.grounded ? this.style.laneHold : 0.71;
    let steer = clamp(err * trackGain / Math.max(2.2, remaining * 0.73) - r.vx * 0.032, -0.92, 0.92);
    if (r.onDownhill) steer = clamp(steer, -0.86, 0.86);

    let jumpPressed = false;
    if (raceTime >= this.nextJumpDecision && r.grounded && r.hitStunTimer <= 0 && r.dashTimer <= 0) {
      const lip=readLaunch(r);
      const jumpGap = ((line.jump&&!lip?.hold)||lip?.commit) && r.vz < -6;
      const hopObstacle = !jumpGap && !lip?.hold && shouldHop(r, raceTime, targetX);
      if (jumpGap || hopObstacle) {
        jumpPressed = jumpGap || this.rng.next() < this.style.jumpAccuracy;
        this.nextJumpDecision = raceTime + (jumpPressed ? 0.30 : 0.072);
        if (jumpGap && jumpPressed) this.landingX = targetX;
      }
      if (this.stalledTime > 0.95 && Math.abs(err) > 0.75) jumpPressed = true;
    }

    const nearFinish = r.z < FINISH_Z + 43;
    const interval = (rules.dashCooldown - r.dashCooldownTimer);
    const canDash = r.dashCooldownTimer <= 0 || (r.boostEnergy >= 1 && interval >= this.style.boostRepeatAfter);
    const reserve = nearFinish || line.overtaking ? 0 : this.style.boostReserve;
    const enoughEnergy = r.boostEnergy >= reserve + (r.dashCooldownTimer > 0 ? 1 : 0);
    const movingEfficiently = -r.vz > (r.onDownhill ? 16 : 8.5) && r.boostTimer <= 0.08;
    const canUseStraight = line.safeDash && Math.abs(steer) < (line.overtaking ? 0.38 : 0.18);
    const canUsePass = line.overtaking && Math.abs(steer) < 0.31 && Math.abs(err) < 1.5;

    let dashPressed = false;
    if (raceTime >= this.nextDashDecision && r.grounded && !jumpPressed && !line.jump && r.dashTimer <= 0 &&
        r.hitStunTimer <= 0 && r.z < -14 && movingEfficiently && (canUseStraight || canUsePass) && canDash && enoughEnergy) {
      const dashX = r.x + steer * rules.dashSpeed * rules.dashDuration;
      dashPressed = hasDashRunway(r, raceTime, dashX);
      this.nextDashDecision = raceTime + (dashPressed ? this.style.boostRepeatAfter : 0.12);
    }

    let throttle = this.style.throttle;
    if (this.profile === 'INCONSISTENT') throttle *= 0.97 + 0.03 * Math.sin(raceTime * 1.3 + this.tempoPhase);
    // Spend time turning only when it buys a viable line. A conveyor crossing
    // can be steered under constant throttle, without a bot-only speed limit.
    if (Math.abs(err) > remaining * 0.85 && !r.onDownhill) throttle *= 0.72;
    return { moveX: steer, moveZ: -throttle, jumpPressed, dashPressed, cameraYaw: 0 };
  }
}
