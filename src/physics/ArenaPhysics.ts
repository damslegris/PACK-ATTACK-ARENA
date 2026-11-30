import { nearbyWorks, crossRoll, workPose, readBodies, inWorkFrame, drumDrive, type BodyReader } from '../config/shiftWorks';
import { sorterPose, readTool } from '../config/sorterCycle';
import { FACTIONS, FactionSpec } from '../config/brand';
import {
  BOOST_PADS,
  CHECKPOINTS,
  DECK_SEGMENTS, deckCenterAt,
  ECO_TOKENS,
  FANS,
  FINISH_Z,
  MOVING_PLATFORMS,
  PUSHER_BLOCKS,
  ROBOT_ARMS,
  ROLLERS,
  SORTING_PORTALS,
  STATIC_BARRIERS,
  SWEEPERS,
} from '../config/courseData';
import { PHYSICS_CONFIG } from '../config/physicsConfig';
import { courseStationScale } from '../config/courseSpace';

export interface RacerInput {
  moveX: number;        // -1 (left) .. +1 (right)
  moveZ: number;        // -1 (forward toward -Z) .. +1 (backward toward +Z)
  jumpPressed: boolean; // Rising edge or buffered press
  dashPressed: boolean; // Shift / boost dash trigger
  cameraYaw: number;    // World yaw (0 = looking straight down -Z)
}

export type PhysicsEventKind =
  | 'JUMP'
  | 'LAND'
  | 'DASH'
  | 'BOOST_PAD'
  | 'OPTIMAL_SORT'
  | 'OPTIQUE_SORT'
  | 'WRONG_SORT'
  | 'TOKEN'
  | 'CHECKPOINT'
  | 'RESPAWN'
  | 'OBSTACLE_HIT'
  | 'RACER_BUMP'
  | 'FINISH';

export interface PhysicsEvent {
  racerIndex: number;
  kind: PhysicsEventKind;
  x: number;
  y: number;
  z: number;
  message?: string;
  subMessage?: string;
  pointsDelta?: number;
  machine?: string;
}

export interface RacerPhysicsState {
  index: number;
  isPlayer: boolean;
  callsign: string;
  faction: FactionSpec;
  skinIndex: number;
  accessoryIndex: number;

  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  facingYaw: number;

  grounded: boolean;
  onDownhill: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;

  dashTimer: number;
  dashCooldownTimer: number;
  boostTimer: number;
  boostTargetSpeed: number;
  hitStunTimer: number;
  obstacleRecoveryTimer: number;
  respawnInvulnTimer: number;

  // 5-segment Boost Gauge (0 .. 5.0, Reference 06!)
  boostEnergy: number;
  draftStrength: number;

  // CITEO Eco-Sorting Score & Progression
  triScore: number;
  correctSorts: number;
  checkpointIndex: number;
  bestProgressZ: number;
  progressMetric: number; // Continuous monotonic course progression score

  finished: boolean;
  finishTime: number;
  finalRank: number;     // 1 .. 12 (locked on finish)
  liveRank: number;      // 1 .. 12

  // Per-run sets of already collected tokens / portals
  usedPortals: Set<string>;
  collectedTokens: Set<string>;

  // Visual procedural spring state
  impactWobble: number;
  squash: number;        // Positive = squashed wide, negative = stretched tall
  bumpCooldown: number;
}

export function getMovingPlatformPose(mp: typeof MOVING_PLATFORMS[number], raceTime: number) {
  const phaseVal = raceTime * mp.freq * Math.PI * 2 + mp.phase;
  const s = Math.sin(phaseVal);
  const ds = Math.cos(phaseVal) * mp.freq * Math.PI * 2;
  const x = mp.moveAxis === 'x' ? mp.xBase + s * mp.amplitude : mp.xBase;
  const y = mp.moveAxis === 'y' ? mp.yBase + s * mp.amplitude : mp.yBase;
  const vx = mp.moveAxis === 'x' ? ds * mp.amplitude : 0;
  const vy = mp.moveAxis === 'y' ? ds * mp.amplitude : 0;
  return { x, y, vx, vy };
}

export function getPusherPose(pb: typeof PUSHER_BLOCKS[number], raceTime: number) {
  const phaseVal = raceTime * pb.freq * Math.PI * 2 + pb.phase;
  const x = pb.xBase + Math.sin(phaseVal) * pb.amplitudeX;
  const vx = Math.cos(phaseVal) * pb.freq * Math.PI * 2 * pb.amplitudeX;
  return { x, vx };
}

export function getRobotArmClawWorld(rob: typeof ROBOT_ARMS[number], raceTime: number) {
  if(rob.cycle)return sorterPose(rob,raceTime);
  const phaseVal = raceTime * rob.freq * Math.PI * 2 + rob.phase;
  const yaw = rob.facingYaw + Math.sin(phaseVal) * rob.sweepAmpYaw;
  const dip = 0.5 + 0.5 * Math.sin(phaseVal * 2.0); // Dips down at extremes/center
  const reach = rob.reachRadius * (0.82 + 0.18 * Math.cos(phaseVal));
  // Forward of robot in Three.js after Blender export_yup (-Y in Blender -> +Z in Three.js, rotated by yaw)
  const dirX = Math.sin(yaw);
  const dirZ = Math.cos(yaw);
  const clawX = rob.xBase + dirX * reach;
  const clawZ = rob.zBase + dirZ * reach;
  const clawY = rob.yBase + 0.65 + (1.0 - dip) * 1.45;
  return { yaw, dip, clawX, clawY, clawZ, dirX, dirZ };
}

// Keep insertion order: the visible overlay wins a coplanar tie exactly as
// in DECK_SEGMENTS. Both broad phases include the larger 26 cm snap pad.
const deckBins = new Map<number,(typeof DECK_SEGMENTS)>(), noBeds:typeof DECK_SEGMENTS=[];
for (const d of DECK_SEGMENTS) for(let i=Math.floor((d.zEnd-.26)/12);i<=Math.floor((d.zStart+.26)/12);i++){
  let bin=deckBins.get(i);if(!bin)deckBins.set(i,bin=[]);bin.push(d);
}
const referenceBeds = new Map<number, typeof DECK_SEGMENTS>();
for (const seg of DECK_SEGMENTS) for(let i=Math.floor((seg.zEnd-12)/12);i<=Math.floor((seg.zStart+12)/12);i++){
  const bed=referenceBeds.get(i);if(bed)bed.push(seg);else referenceBeds.set(i,[seg]);
}
const localBeds=(z:number)=>deckBins.get(Math.floor(z/12))??noBeds;
export function sampleDeckHeightAt(x: number, z: number, raceTime: number, maxY = Infinity): {
  found: boolean;
  y: number;
  convVx: number;
  convVz: number;
  platVx: number;
  platVy: number;
  isDownhill: boolean;
  slopeDyDz: number;
} {
  let bestY = -9999;
  let found = false;
  let convVx = 0;
  let convVz = 0;
  let platVx = 0;
  let platVy = 0;
  let isDownhill = false;
  let slopeDyDz = 0;
  const rPad = 0.26;

  for (const seg of localBeds(z)) {
    if (z <= seg.zStart + rPad && z >= seg.zEnd - rPad) {
      const halfW = seg.width * 0.5 + rPad;
      if (Math.abs(x - deckCenterAt(seg,z)) <= halfW) {
        const spanZ = seg.zStart - seg.zEnd;
        const t = spanZ > 0.001 ? Math.min(1, Math.max(0, (seg.zStart - z) / spanZ)) : 0;
        const y = seg.yStart + t * (seg.yEnd - seg.yStart);
        if (y >= bestY && y <= maxY) {
          bestY = y;
          found = true;
          convVx = seg.crossDrive ? crossRoll(seg.crossDrive,raceTime).speed : seg.conveyorVelX ?? 0;
          convVz = seg.driveKey ? drumDrive(seg.driveKey,raceTime).speed : seg.conveyorVelZ ?? 0;
          platVx = 0;
          platVy = 0;
          isDownhill = !!seg.isDownhill;
          slopeDyDz = spanZ > 0.001 ? (seg.yEnd - seg.yStart) / (-spanZ) : 0;
        }
      }
    }
  }

  for (let i = 0; i < MOVING_PLATFORMS.length; i++) {
    const mp = MOVING_PLATFORMS[i];
    if (z <= mp.zStart + rPad && z >= mp.zEnd - rPad) {
      const pose = getMovingPlatformPose(mp, raceTime);
      if (Math.abs(x - pose.x) <= mp.width * 0.5 + rPad) {
        if (pose.y >= bestY && pose.y <= maxY) {
          bestY = pose.y;
          found = true;
          convVx = 0;
          convVz = 0;
          platVx = pose.vx;
          platVy = pose.vy;
          isDownhill = false;
          slopeDyDz = 0;
        }
      }
    }
  }

  return { found, y: bestY, convVx, convVz, platVx, platVy, isDownhill, slopeDyDz };
}

export class ArenaPhysics {
  public events: PhysicsEvent[] = [];

  public createRacerState(
    index: number,
    isPlayer: boolean,
    callsign: string,
    factionIndex: number,
    skinIndex: number,
    accessoryIndex: number,
    slotX: number,
    slotZ: number
  ): RacerPhysicsState {
    return {
      index,
      isPlayer,
      callsign,
      faction: FACTIONS[factionIndex],
      skinIndex,
      accessoryIndex,
      x: slotX,
      y: 0.0,
      z: slotZ,
      vx: 0,
      vy: 0,
      vz: 0,
      facingYaw: 0,
      grounded: true,
      onDownhill: false,
      coyoteTimer: PHYSICS_CONFIG.coyoteTime,
      jumpBufferTimer: 0,
      dashTimer: 0,
      dashCooldownTimer: 0,
      boostTimer: 0,
      boostTargetSpeed: 0,
      hitStunTimer: 0,
      obstacleRecoveryTimer: 0,
      respawnInvulnTimer: 0,
      boostEnergy: 2.0, // Start with 2 segments ready so players can feel Boost/Dash early!
      draftStrength: 0,
      triScore: 0,
      correctSorts: 0,
      checkpointIndex: 0,
      bestProgressZ: slotZ,
      progressMetric: 0,
      finished: false,
      finishTime: 0,
      finalRank: 0,
      liveRank: index + 1,
      usedPortals: new Set<string>(),
      collectedTokens: new Set<string>(),
      impactWobble: 0,
      squash: 0,
      bumpCooldown: 0,
    };
  }

  public step(
    racers: RacerPhysicsState[],
    inputs: RacerInput[],
    raceTime: number,
    dt: number,
    canMove: boolean
  ): PhysicsEvent[] {
    this.events.length = 0;
    const subDt = dt / PHYSICS_CONFIG.substeps;
    if (canMove) this.updateDraft(racers, dt);

    for (let sub = 0; sub < PHYSICS_CONFIG.substeps; sub++) {
      const subRaceTime = raceTime - dt + (sub + 1) * subDt;
      for (let i = 0; i < racers.length; i++) {
        this.stepSingleRacer(racers[i], inputs[i], subRaceTime, subDt, canMove && sub === 0, canMove);
      }
      this.resolveRacerToRacerCollisions(racers);
    }

    this.updateRankings(racers);
    return this.events;
  }

  /** Single driver, no ranker, draft, finish board or competitors. Same body
   * integration as a race. When the line is stopped both substeps sample one
   * pose, with zero material/actuator velocity; the racer clock still ticks. */
  public stepInspection(r: RacerPhysicsState, input: RacerInput, time: number, dt: number, stopped: boolean) {
    this.events.length = 0;
    const sub = dt / PHYSICS_CONFIG.substeps;
    const drive = input.dashPressed ? {...input, dashPressed:false} : input;
    for (let i=0;i<PHYSICS_CONFIG.substeps;i++) {
      this.stepSingleRacer(r,drive,stopped ? time : time-dt+(i+1)*sub,sub,i===0,true,stopped);
    }
    r.bestProgressZ = Math.min(r.bestProgressZ,r.z);
    r.progressMetric = r.checkpointIndex * 2000 + (18-r.z);
    return this.events;
  }

  private updateDraft(racers: RacerPhysicsState[], dt: number) {
    for (const racer of racers) {
      let wake = 0;
      if (!racer.finished && racer.grounded && racer.vz < -8 && racer.hitStunTimer <= 0) {
        for (const leader of racers) {
          const gap = racer.z - leader.z;
          const lateral = Math.abs(leader.x - racer.x);
          if (gap < 2 || gap > 8 || lateral >= 0.9 || Math.abs(leader.y - racer.y) >= 1.4 ||
              leader.finished || leader.vz > -9) continue;
          wake = Math.max(wake, (1 - lateral / 0.9) * Math.min(1, (8 - gap) / 2));
        }
      }
      racer.draftStrength += (wake - racer.draftStrength) * Math.min(1, 5 * dt);
    }
  }

  private stepSingleRacer(
    r: RacerPhysicsState,
    inp: RacerInput,
    raceTime: number,
    dt: number,
    firstSubstep: boolean,
    canMove: boolean,
    stopped = false
  ) {
    r.dashCooldownTimer = Math.max(0, r.dashCooldownTimer - dt);
    r.hitStunTimer = Math.max(0, r.hitStunTimer - dt);
    r.obstacleRecoveryTimer = Math.max(0, r.obstacleRecoveryTimer - dt);
    r.respawnInvulnTimer = Math.max(0, r.respawnInvulnTimer - dt);
    r.bumpCooldown = Math.max(0, r.bumpCooldown - dt);
    r.impactWobble = Math.max(0, r.impactWobble - dt * r.faction.animStyle.wobbleDecay);
    r.squash += (0 - r.squash) * Math.min(1, dt * 12.0);
    if(Math.abs(r.squash)<.0035)r.squash=0;

    // Passive trickle boost recharge (0.14 seg/sec)
    if (canMove && !r.finished) {
      r.boostEnergy = Math.min(5.0, r.boostEnergy + dt * 0.14);
    }

    if (!canMove) {
      // Pre-race starting grid idle ground lock
      const surf = sampleDeckHeightAt(r.x, r.z, raceTime);
      if (surf.found) r.y = surf.y;
      r.vx = 0;
      r.vy = 0;
      r.vz = 0;
      return;
    }

    // Post-finish celebratory cruise deceleration
    if (r.finished) {
      r.vx *= Math.max(0, 1 - dt * 2.8);
      r.vz *= Math.max(0, 1 - dt * 1.9);
      r.x += r.vx * dt;
      r.z = Math.max(-1380, r.z + r.vz * dt);
      const surf = sampleDeckHeightAt(r.x, r.z, raceTime);
      if (surf.found && r.y <= surf.y + 0.4) {
        r.y = surf.y;
        r.vy = 0;
        r.grounded = true;
      } else {
        r.vy -= PHYSICS_CONFIG.gravityDown * dt;
        r.y += r.vy * dt;
      }
      return;
    }

    if (firstSubstep) {
      if (inp.jumpPressed) {
        r.jumpBufferTimer = PHYSICS_CONFIG.jumpBufferTime;
      }
      if (inp.dashPressed && r.dashTimer <= 0 && r.hitStunTimer <= 0) {
        if (r.dashCooldownTimer <= 0 || r.boostEnergy >= 1.0) {
          if (r.dashCooldownTimer > 0 && r.boostEnergy >= 1.0) {
            r.boostEnergy -= 1.0;
          } else if (r.boostEnergy >= 0.65) {
            r.boostEnergy -= 0.65;
          }
          r.dashTimer = PHYSICS_CONFIG.dashDuration;
          r.dashCooldownTimer = PHYSICS_CONFIG.dashCooldown;
          r.squash = -0.22;
          this.events.push({ racerIndex: r.index, kind: 'DASH', x: r.x, y: r.y, z: r.z });
        }
      }
    }

    r.jumpBufferTimer = Math.max(0, r.jumpBufferTimer - dt);
    if (r.grounded) {
      r.coyoteTimer = PHYSICS_CONFIG.coyoteTime;
    } else {
      r.coyoteTimer = Math.max(0, r.coyoteTimer - dt);
    }

    // Compute desired world movement vector relative to cameraYaw
    let rawX = inp.moveX;
    let rawZ = inp.moveZ;
    const rawLen = Math.hypot(rawX, rawZ);
    if (rawLen > 1.0) {
      rawX /= rawLen;
      rawZ /= rawLen;
    }

    const cosY = Math.cos(inp.cameraYaw);
    const sinY = Math.sin(inp.cameraYaw);
    // cameraYaw=0 looks toward -Z: local (moveX=+1 -> +X, moveZ=-1 -> -Z)
    const wishDirX = rawX * cosY + rawZ * sinY;
    const wishDirZ = -rawX * sinY + rawZ * cosY;
    const hasInput = rawLen > 0.05;

    let topSpeed = PHYSICS_CONFIG.runSpeed;
    if (rawZ > 0.2 && Math.abs(rawX) < 0.5) {
      topSpeed = PHYSICS_CONFIG.backwardSpeed;
    }
    if (r.onDownhill) {
      topSpeed = Math.max(topSpeed, PHYSICS_CONFIG.downhillTargetSpeed);
    }
    if (r.grounded && !r.onDownhill && wishDirZ < -0.85) topSpeed += r.draftStrength * 1.6;
    if (r.boostTimer > 0) {
      r.boostTimer = Math.max(0, r.boostTimer - dt);
      topSpeed = Math.max(topSpeed, r.boostTargetSpeed);
    }

    if (r.dashTimer > 0) {
      r.dashTimer = Math.max(0, r.dashTimer - dt);
      const dashYaw = hasInput ? Math.atan2(-wishDirX, -wishDirZ) : r.facingYaw;
      r.vx = -Math.sin(dashYaw) * PHYSICS_CONFIG.dashSpeed;
      r.vz = -Math.cos(dashYaw) * PHYSICS_CONFIG.dashSpeed;
      if (r.vy < 0) r.vy *= 0.5;
    } else if (r.hitStunTimer <= 0) {
      const accel = r.grounded ? PHYSICS_CONFIG.groundAccel : PHYSICS_CONFIG.airAccel;
      if (hasInput) {
        let targetVx = wishDirX * topSpeed;
        let targetVz = wishDirZ * topSpeed;
        if (r.onDownhill && targetVz > -PHYSICS_CONFIG.downhillTargetSpeed * 0.78) {
          targetVz = Math.min(targetVz, -PHYSICS_CONFIG.downhillTargetSpeed * 0.85);
        }
        r.vx += Math.max(-accel * dt, Math.min(accel * dt, targetVx - r.vx));
        r.vz += Math.max(-accel * dt, Math.min(accel * dt, targetVz - r.vz));

        const targetYaw = Math.atan2(-wishDirX, -wishDirZ);
        let dYaw = targetYaw - r.facingYaw;
        while (dYaw > Math.PI) dYaw -= Math.PI * 2;
        while (dYaw < -Math.PI) dYaw += Math.PI * 2;
        r.facingYaw += dYaw * Math.min(1, dt * 14.0);
      } else if (r.grounded) {
        if (r.onDownhill) {
          // Natural downhill gravity acceleration even with brief coasting
          r.vz = Math.max(-PHYSICS_CONFIG.downhillTargetSpeed, r.vz - PHYSICS_CONFIG.downhillSlopeGravityPush * dt);
          r.vx *= Math.max(0, 1 - dt * 4.0);
        } else {
          const spd = Math.hypot(r.vx, r.vz);
          if (spd > 0.001) {
            const drop = Math.min(spd, PHYSICS_CONFIG.groundBrake * dt);
            const scale = (spd - drop) / spd;
            r.vx *= scale;
            r.vz *= scale;
          }
        }
      }
    }

    // Jump execution (with coyote time + jump buffer)
    if (r.jumpBufferTimer > 0 && r.coyoteTimer > 0 && r.hitStunTimer <= 0) {
      r.vy = PHYSICS_CONFIG.jumpVelocity;
      r.grounded = false;
      r.coyoteTimer = 0;
      r.jumpBufferTimer = 0;
      r.squash = -0.24;
      this.events.push({ racerIndex: r.index, kind: 'JUMP', x: r.x, y: r.y, z: r.z });
    }

    // Gravity
    if (!r.grounded) {
      const grav = r.vy > 0 ? PHYSICS_CONFIG.gravityUp : PHYSICS_CONFIG.gravityDown;
      r.vy -= grav * dt;
    }

    // Fan Wind Zones
    for (let fi = 0; fi < FANS.length; fi++) {
      const fan = FANS[fi];
      if (!stopped && fan.windRange > 0) {
        const dz = Math.abs(r.z - fan.z);
        const dx = Math.abs(r.x - fan.x);
        if (dz < 3.6 && dx < fan.windRange && Math.abs(r.y - fan.yBase) < 4.5) {
          const strength = 1.0 - dx / fan.windRange;
          r.vx += fan.windForceX * (0.5 + 0.5 * strength) * dt * 8.0;
        }
      }
    }

    // Integrate candidate position + conveyor / moving platform transport
    const prevGrounded = r.grounded;
    const preSurf = sampleDeckHeightAt(r.x, r.z, raceTime, r.y + 0.42);
    const transVx = !stopped && prevGrounded && preSurf.found ? preSurf.convVx + preSurf.platVx : 0;
    const transVz = !stopped && prevGrounded && preSurf.found ? preSurf.convVz : 0;

    const stationScale = courseStationScale(r.x, r.z);
    const preY = r.y;
    r.x += (r.vx + transVx) * dt;
    r.z += (r.vz + transVz) * dt / stationScale;
    r.y += r.vy * dt;

    // Clamp starting back wall
    if (r.z > 16.8) {
      r.z = 16.8;
      if (r.vz > 0) r.vz = 0;
    }

    // Resolve deck railings before final floor snap
    this.resolveDeckRailings(r);

    // Resolve floor / slope landing & smooth slope-to-flat snapping (Section 17!)
    const surf = sampleDeckHeightAt(r.x, r.z, raceTime,
      Math.max(preY, r.y) + (prevGrounded ? PHYSICS_CONFIG.groundSnapDistance : 0.08));
    if (surf.found) {
      const snapAllowance = prevGrounded && r.vy <= 0.6 ? PHYSICS_CONFIG.groundSnapDistance : 0.08;
      if (r.y <= surf.y + snapAllowance && r.y >= surf.y - 1.15 && r.vy <= 2.5) {
        if (!prevGrounded && r.vy < -3.5) {
          r.squash = Math.min(0.28, Math.abs(r.vy) * 0.022);
          this.events.push({ racerIndex: r.index, kind: 'LAND', x: r.x, y: surf.y, z: r.z });
        }
        r.y = surf.y;
        r.vy = stopped ? 0 : Math.max(0, surf.platVy);
        r.grounded = true;
        r.onDownhill = surf.isDownhill;
      } else if (r.y > surf.y + snapAllowance) {
        r.grounded = false;
        r.onDownhill = false;
      } else {
        r.grounded = false;
        r.onDownhill = false;
      }
    } else {
      r.grounded = false;
      r.onDownhill = false;
    }

    // Resolve Static & Dynamic Obstacles
    this.resolveStaticBarriers(r);
    if (r.respawnInvulnTimer <= 0) {
      this.resolveSweepers(r, raceTime, stopped);
      this.resolvePushers(r, raceTime, stopped);
      this.resolveRollers(r);
      this.resolveRobotArms(r, raceTime, stopped);
      this.resolveShiftWorks(r, raceTime, stopped);
    }

    // Triggers: Boost Pads, Eco Tokens, CITEO Sorting Portals, Checkpoints, Respawn, Finish
    this.checkTriggers(r, raceTime);
  }

  private resolveDeckRailings(r: RacerPhysicsState) {
    const rad = PHYSICS_CONFIG.colliderRadius;
    for (const seg of localBeds(r.z)) {
      if (r.z <= seg.zStart + 0.2 && r.z >= seg.zEnd - 0.2) {
        const spanZ = seg.zStart - seg.zEnd;
        const t = spanZ > 0.001 ? Math.min(1, Math.max(0, (seg.zStart - r.z) / spanZ)) : 0;
        const segY = seg.yStart + t * (seg.yEnd - seg.yStart);
        if(seg.cheekFoot){
          // A side impact may drive the capsule into the raised wedge BELOW
          // its top. Slide along its actual closed cheek instead of selecting
          // no floor with maxY. Approaches above the lip still land normally.
          const foot=seg.cheekFoot[0]+(seg.cheekFoot[1]-seg.cheekFoot[0])*t;
          const centre=deckCenterAt(seg,r.z),dx=r.x-centre,hw=seg.width/2;
          if(r.y<segY-(r.grounded?.40:.058)&&r.y+PHYSICS_CONFIG.colliderHeight>foot&&
             Math.abs(dx)<hw+rad&&Math.abs(dx)>hw-1.02){
            const side=Math.sign(dx);r.x=centre+side*(hw+rad+.005);
            if(r.vx*side<0)r.vx*=-.13;
          }
        }
        if (r.y >= segY - 0.5 && r.y <= segY + 2.2) {
          const center = deckCenterAt(seg,r.z);
          const leftLim = center - seg.width * 0.5 + rad;
          const rightLim = center + seg.width * 0.5 - rad;
          if (seg.hasLeftRail && r.x < leftLim && r.x > leftLim - 1.5) {
            r.x = leftLim;
            if (r.vx < 0) r.vx = -r.vx * 0.35;
          }
          if (seg.hasRightRail && r.x > rightLim && r.x < rightLim + 1.5) {
            r.x = rightLim;
            if (r.vx > 0) r.vx = -r.vx * 0.35;
          }
        }
      }
    }
  }

  private resolveStaticBarriers(r: RacerPhysicsState) {
    const rad = PHYSICS_CONFIG.colliderRadius;
    for (let i = 0; i < STATIC_BARRIERS.length; i++) {
      const b = STATIC_BARRIERS[i];
      const topY = b.yBase + b.height;
      if (r.y + PHYSICS_CONFIG.colliderHeight < b.yBase || r.y >= topY - 0.08) {
        // Allow landing cleanly on top of low hurdles if descending onto them
        if (
          r.vy <= 0 &&
          r.y >= topY - 0.16 &&
          r.y <= topY + 0.16 &&
          Math.abs(r.x - b.x) < b.width * 0.5 + rad * 0.7 &&
          Math.abs(r.z - b.z) < b.depth * 0.5 + rad * 0.7
        ) {
          r.y = topY;
          r.vy = 0;
          r.grounded = true;
        }
        continue;
      }

      const halfW = b.width * 0.5;
      const halfD = b.depth * 0.5;
      const cx = Math.max(b.x - halfW, Math.min(b.x + halfW, r.x));
      const cz = Math.max(b.z - halfD, Math.min(b.z + halfD, r.z));
      let dx = r.x - cx;
      let dz = r.z - cz;
      const distSq = dx * dx + dz * dz;
      if (distSq < rad * rad) {
        const dist = Math.sqrt(distSq);
        if (dist > 1e-4) {
          const nx = dx / dist;
          const nz = dz / dist;
          const pen = rad - dist;
          r.x += nx * pen;
          r.z += nz * pen;
          const vn = r.vx * nx + r.vz * nz;
          if (vn < 0) {
            r.vx -= nx * vn * 1.25;
            r.vz -= nz * vn * 1.25;
          }
        } else {
          r.z += rad;
        }
      }
    }
  }

  private applyObstacleKnockback(r: RacerPhysicsState, impX: number, impZ: number, liftY = 3.6, machine?:string) {
    // The collider still separates on contact. Give every racer time to steer
    // out before a persistent rotor overlap can launch it again.
    if (r.obstacleRecoveryTimer > 0) return;
    r.vx = Math.max(-PHYSICS_CONFIG.maxKnockbackSpeed, Math.min(PHYSICS_CONFIG.maxKnockbackSpeed, impX));
    r.vz = Math.max(-PHYSICS_CONFIG.maxKnockbackSpeed, Math.min(PHYSICS_CONFIG.maxKnockbackSpeed, impZ));
    r.vy = Math.max(r.vy, liftY);
    r.grounded = false;
    r.hitStunTimer = PHYSICS_CONFIG.hitStunDuration;
    r.obstacleRecoveryTimer = PHYSICS_CONFIG.hitStunDuration + 0.24;
    r.impactWobble = 1.0;
    r.squash = 0.28;
    this.events.push({ racerIndex: r.index, kind: 'OBSTACLE_HIT', machine, x: r.x, y: r.y, z: r.z });
  }

  private resolveSweepers(r: RacerPhysicsState, raceTime: number, stopped: boolean) {
    const rad = PHYSICS_CONFIG.colliderRadius;
    for (let i = 0; i < SWEEPERS.length; i++) {
      const sw = SWEEPERS[i];
      const scale = sw.scale ?? 1.0;
      const armY = sw.yBase + 0.78 * scale;
      const armRad = 0.32 * scale;

      // Quick bounding reject; note jumping high clears the arm cleanly!
      if (Math.abs(r.z - sw.z) > sw.armRadius + 1.2 || Math.abs(r.x - sw.x) > sw.armRadius + 1.2) continue;

      // Central hub collision
      const hdx = r.x - sw.x;
      const hdz = r.z - sw.z;
      const hDist = Math.hypot(hdx, hdz);
      const hubR = 0.72 * scale + rad;
      if (hDist < hubR && r.y < sw.yBase + 1.35 * scale && hDist > 1e-4) {
        r.x = sw.x + (hdx / hDist) * hubR;
        r.z = sw.z + (hdz / hDist) * hubR;
      }

      // 4 rotating bumper arms: if racer jumped above armY + armRad, they clear it!
      if (r.y > armY + armRad - 0.04 || r.y + PHYSICS_CONFIG.colliderHeight < armY - armRad) continue;

      const baseAng = raceTime * sw.angularVel;
      for (let k = 0; k < 4; k++) {
        const ang = baseAng + k * (Math.PI * 0.5);
        const ax = Math.cos(ang);
        const az = -Math.sin(ang); // Matches Blender Z-rot -> Three.js Y-rot orientation
        const proj = Math.max(0.55 * scale, Math.min(sw.armRadius, hdx * ax + hdz * az));
        const px = sw.x + ax * proj;
        const pz = sw.z + az * proj;
        const cdx = r.x - px;
        const cdz = r.z - pz;
        const cDist = Math.hypot(cdx, cdz);
        const minSep = rad + armRad;
        if (cDist < minSep) {
          const nx = cDist > 1e-4 ? cdx / cDist : -az;
          const nz = cDist > 1e-4 ? cdz / cDist : ax;
          r.x = px + nx * (minSep + 0.06);
          r.z = pz + nz * (minSep + 0.06);
          // Tangential velocity of rotating bar at contact radius
          const tangSign = Math.sign(sw.angularVel);
          const tangX = az * tangSign;
          const tangZ = -ax * tangSign;
          const tangSpeed = stopped ? 0 : Math.min(13.5, Math.abs(sw.angularVel) * proj * 1.35 + 5.5);
          this.applyObstacleKnockback(r, tangX * tangSpeed + nx * 4.5, tangZ * tangSpeed + nz * 4.5, 3.8, sw.id);
          break;
        }
      }
    }
  }

  private resolvePushers(r: RacerPhysicsState, raceTime: number, stopped: boolean) {
    const rad = PHYSICS_CONFIG.colliderRadius;
    for (let i = 0; i < PUSHER_BLOCKS.length; i++) {
      const pb = PUSHER_BLOCKS[i];
      if (Math.abs(r.z - pb.z) > pb.depth * 0.5 + rad + 0.5) continue;
      if (r.y > pb.yBase + pb.height || r.y + PHYSICS_CONFIG.colliderHeight < pb.yBase) continue;

      const pose = getPusherPose(pb, raceTime);
      const halfW = pb.width * 0.5;
      const halfD = pb.depth * 0.5;
      const cx = Math.max(pose.x - halfW, Math.min(pose.x + halfW, r.x));
      const cz = Math.max(pb.z - halfD, Math.min(pb.z + halfD, r.z));
      const dx = r.x - cx;
      const dz = r.z - cz;
      const dist = Math.hypot(dx, dz);
      if (dist < rad) {
        const nx = dist > 1e-4 ? dx / dist : Math.sign(pose.vx || 1);
        const nz = dist > 1e-4 ? dz / dist : 0;
        r.x = cx + nx * (rad + 0.05);
        r.z = cz + nz * (rad + 0.05);
        this.applyObstacleKnockback(r, nx * 8.5 + (stopped ? 0 : pose.vx * 0.85), nz * 6.5, 2.8, pb.id);
      }
    }
  }

  private resolveRollers(r: RacerPhysicsState) {
    const rad = PHYSICS_CONFIG.colliderRadius;
    for (let i = 0; i < ROLLERS.length; i++) {
      const rol = ROLLERS[i];
      if (Math.abs(r.x - rol.x) > rol.width * 0.5 + rad) continue;
      const dy = (r.y + 0.45) - rol.yCenter;
      const dz = r.z - rol.z;
      const dist = Math.hypot(dy, dz);
      const minSep = rol.radius + rad * 0.85;
      if (dist < minSep) {
        // Jumping above roller center lets you bounce forward over it!
        if (dy > rol.radius * 0.45) {
          r.y = rol.yCenter + rol.radius + 0.05;
          r.vy = Math.max(r.vy, 5.2);
        } else {
          r.z = rol.z + Math.max(0.4, dz / Math.max(0.01, dist)) * (minSep + 0.08);
          this.applyObstacleKnockback(r, r.vx * 0.5, 7.5, 3.2, rol.id);
        }
      }
    }
  }

  private resolveRobotArms(r: RacerPhysicsState, raceTime: number, stopped: boolean) {
    const rad = PHYSICS_CONFIG.colliderRadius;
    for (let i = 0; i < ROBOT_ARMS.length; i++) {
      const rob = ROBOT_ARMS[i];
      if (rob.decorativeOnly) continue;
      if (Math.abs(r.z - rob.zBase) > rob.reachRadius + 3.0) continue;

      // Pedestal collision
      const bdx = r.x - rob.xBase;
      const bdz = r.z - rob.zBase;
      const bDist = Math.hypot(bdx, bdz);
      if (bDist < 1.05 + rad && r.y < rob.yBase + (rob.cycle?5.4:2.5) && bDist > 1e-4) {
        r.x = rob.xBase + (bdx / bDist) * (1.05 + rad);
        r.z = rob.zBase + (bdz / bDist) * (1.05 + rad);
      }

      // Articulated sweeping claw collision
      if(rob.cycle){
        const q=sorterPose(rob,raceTime);
        readTool(rob,q,r.x,r.y,r.z,PHYSICS_CONFIG.colliderHeight,this.touchTool(r,rob.id,stopped?0:q.vx,stopped?0:q.vz,rob.cycle==='rake'?4.6:3.4));
        continue;
      }
      const claw = getRobotArmClawWorld(rob, raceTime);
      if (r.y + PHYSICS_CONFIG.colliderHeight < claw.clawY - 0.55 || r.y > claw.clawY + 0.85) continue;
      const cdx = r.x - claw.clawX;
      const cdz = r.z - claw.clawZ;
      const cDist = Math.hypot(cdx, cdz);
      if (cDist < rad + 0.68) {
        const nx = cDist > 1e-4 ? cdx / cDist : claw.dirX;
        const nz = cDist > 1e-4 ? cdz / cDist : claw.dirZ;
        r.x = claw.clawX + nx * (rad + 0.74);
        r.z = claw.clawZ + nz * (rad + 0.74);
        this.applyObstacleKnockback(r, nx * 10.5, nz * 8.5, 4.0);
      }
    }
  }

  // Closest point on an occupied section of the machine. A caught platen
  // expels towards the nearest lip; it cannot pin a capsule for its dwell.
  // Preserve forward momentum and give steering back after the normal 220 ms.
  private touchTool(r:RacerPhysicsState,id:string,vx:number,vz:number,lift:number,local?:ReturnType<typeof inWorkFrame>):BodyReader {
    const rad=PHYSICS_CONFIG.colliderRadius;
    return (cx,cz,_bottom,_top,w,d)=>{
      const dx=(local?.x??r.x)-cx,dz=(local?.z??r.z)-cz,ex=dx-Math.max(-w,Math.min(w,dx)),ez=dz-Math.max(-d,Math.min(d,dz));
      const sep=Math.hypot(ex,ez);if(sep>=rad)return;
      let nx=0,nz=0,depth=rad-sep;
      if(sep>.0001){nx=ex/sep;nz=ez/sep;}
      else if(w-Math.abs(dx)<d-Math.abs(dz)){nx=Math.sign(dx)||Math.sign(vx)||1;depth+=w-Math.abs(dx);}
      else{nz=Math.sign(dz)||-1;depth+=d-Math.abs(dz);}
      if(local){local.x+=nx*(depth+.012);local.z+=nz*(depth+.012);const c=Math.cos(local.turn),s=Math.sin(local.turn);r.x+=(c*nx-s*nz)*(depth+.012);r.z+=(s*nx+c*nz)*(depth+.012)/local.scale;}
      else{r.x+=nx*(depth+.012);r.z+=nz*(depth+.012);}
      if(r.obstacleRecoveryTimer>0)return;
      r.dashTimer=0;
      this.applyObstacleKnockback(r,Math.max(-14,Math.min(14,vx*.94+nx*6.2)),Math.min(3.7,r.vz*.42+vz*.56+nz*4.9),lift,id);
    };
  }

  private resolveShiftWorks(r:RacerPhysicsState,t:number,stopped:boolean){
    for(const m of nearbyWorks(r.z)){if(Math.abs(m.z-r.z)>m.d+.96||r.y+1.2<m.y-.05||r.y>m.y+7.5)continue;
      const q=workPose(m,t);readBodies(m,q,r.y,PHYSICS_CONFIG.colliderHeight,this.touchTool(r,m.id,stopped?0:q.vx,0,m.kind==='hammer'?5.65:m.kind==='press'?2.35:3.55,inWorkFrame(m,r.x,r.z)));}
  }

  private checkTriggers(r: RacerPhysicsState, raceTime: number) {
    // 1. Boost Pads
    for (let i = 0; i < BOOST_PADS.length; i++) {
      const bp = BOOST_PADS[i];
      if (
        Math.abs(r.x - bp.x) <= bp.width * 0.5 + 0.35 &&
        Math.abs(r.z - bp.z) <= bp.length * 0.5 + 0.35 &&
        (bp.contactOnly ? r.grounded && Math.abs(r.y-bp.y)<=.42 : Math.abs(r.y - bp.y) <= 1.5)
      ) {
        if (r.boostTimer < PHYSICS_CONFIG.padBoostDuration * 0.65) {
          const targetSpd = r.onDownhill ? PHYSICS_CONFIG.downhillMaxBoostSpeed : PHYSICS_CONFIG.padBoostSpeed;
          r.boostTimer = PHYSICS_CONFIG.padBoostDuration;
          r.boostTargetSpeed = targetSpd;
          r.vz = Math.min(r.vz, -targetSpd);
          r.boostEnergy = Math.min(5.0, r.boostEnergy + 1.0);
          r.squash = -0.18;
          this.events.push({ racerIndex: r.index, kind: 'BOOST_PAD', x: r.x, y: r.y, z: r.z });
        }
      }
    }

    // 2. Collectible 3R Eco-Tokens
    for (let i = 0; i < ECO_TOKENS.length; i++) {
      const tok = ECO_TOKENS[i];
      if (r.collectedTokens.has(tok.id)) continue;
      if (
        Math.abs(r.x - tok.x) < 1.15 &&
        Math.abs(r.z - tok.z) < 1.15 &&
        Math.abs((r.y + 0.6) - tok.y) < 1.35
      ) {
        r.collectedTokens.add(tok.id);
        r.boostEnergy = Math.min(5.0, r.boostEnergy + 1.25);
        r.triScore += 5;
        this.events.push({
          racerIndex: r.index,
          kind: 'TOKEN',
          x: tok.x,
          y: tok.y,
          z: tok.z,
          pointsDelta: 5,
        });
      }
    }

    // 3. CITEO Sorting Portals (Section 23!)
    for (let i = 0; i < SORTING_PORTALS.length; i++) {
      const sp = SORTING_PORTALS[i];
      if (r.usedPortals.has(sp.id)) continue;
      if (
        Math.abs(r.z - sp.z) < 1.8 &&
        Math.abs(r.x - sp.x) < sp.width * 0.5 &&
        r.y >= sp.yBase - 0.6 &&
        r.y <= sp.yBase + sp.height
      ) {
        r.usedPortals.add(sp.id);
        if (sp.kind === r.faction.optimalPortal) {
          r.triScore += 25;
          r.correctSorts += 1;
          r.boostEnergy = Math.min(5.0, r.boostEnergy + 2.0);
          r.boostTimer = PHYSICS_CONFIG.portalSuperBoostDuration;
          r.boostTargetSpeed = PHYSICS_CONFIG.portalSuperBoostSpeed;
          r.vz = Math.min(r.vz, -PHYSICS_CONFIG.portalSuperBoostSpeed);
          const msg = sp.kind === 'BAC_JAUNE' ? 'TRI BAC JAUNE PARFAIT !' : 'FILIÈRE RÉEMPLOI VALIDÉE !';
          this.events.push({
            racerIndex: r.index,
            kind: 'OPTIMAL_SORT',
            x: r.x,
            y: r.y,
            z: r.z,
            message: `${msg} +25 PTS`,
            subMessage: r.faction.citeoTip,
            pointsDelta: 25,
          });
        } else if (sp.kind === 'OPTIQUE') {
          r.triScore += 15;
          r.correctSorts += 1;
          r.boostEnergy = Math.min(5.0, r.boostEnergy + 1.0);
          r.boostTimer = 0.85;
          r.boostTargetSpeed = 21.0;
          r.vz = Math.min(r.vz, -21.0);
          this.events.push({
            racerIndex: r.index,
            kind: 'OPTIQUE_SORT',
            x: r.x,
            y: r.y,
            z: r.z,
            message: 'TRI OPTIQUE CITEO ! +15 PTS',
            subMessage: 'Capteurs optiques haute précision : flux orienté !',
            pointsDelta: 15,
          });
        } else {
          // Mismatch! Authentic CITEO consumer rule feedback without halting the race
          r.vz *= 0.68;
          const glassInYellow =
            sp.kind === 'BAC_JAUNE' && (r.faction.slug === 'bottle' || r.faction.slug === 'jar');
          const warnMsg = glassInYellow
            ? 'ERREUR : LE VERRE NE VA PAS AU BAC JAUNE !'
            : sp.kind === 'BAC_JAUNE'
            ? 'PRIVILÉGIEZ LA STATION RECHARGE !'
            : 'EMBALLAGE À TRIER AU BAC JAUNE !';
          this.events.push({
            racerIndex: r.index,
            kind: 'WRONG_SORT',
            x: r.x,
            y: r.y,
            z: r.z,
            message: warnMsg,
            subMessage: r.faction.citeoTip,
            pointsDelta: 0,
          });
        }
      }
    }

    // A checkpoint is a finite opening on its traversable deck. Falling under a
    // gallery or projecting past it while off the lane does not register.
    const checkpoint = CHECKPOINTS[r.checkpointIndex + 1];
    if (checkpoint && this.crossedSupportedGate(r, checkpoint.zTrigger, raceTime)) {
      r.checkpointIndex = checkpoint.index;
      this.events.push({
        racerIndex: r.index,
        kind: 'CHECKPOINT',
        x: r.x,
        y: r.y,
        z: r.z,
        message: `CHECKPOINT · ${checkpoint.name.toUpperCase()}`,
      });
    }

    if (r.checkpointIndex === CHECKPOINTS.length - 1 && this.crossedSupportedGate(r, FINISH_Z, raceTime)) {
      r.finished = true;
      r.finishTime = raceTime;
      this.events.push({ racerIndex: r.index, kind: 'FINISH', x: r.x, y: r.y, z: r.z });
      return;
    }

    // 6. Abyss Fall & Checkpoint Respawn
    const expectedFloor = this.estimateReferenceFloorY(r.z);
    if (r.y < expectedFloor - PHYSICS_CONFIG.fallAbyssMargin) {
      this.respawnAtCheckpoint(r);
    } else if (checkpoint && r.checkpointIndex < checkpoint.index && r.z < checkpoint.zTrigger - 12) {
      this.respawnAtCheckpoint(r);
    }
  }

  private crossedSupportedGate(r: RacerPhysicsState, z: number, raceTime: number): boolean {
    if (r.z > z || r.z < z - 2 || r.vz >= 0) return false;
    const opening = sampleDeckHeightAt(r.x, z, raceTime, r.y + 0.35);
    return opening.found && r.y >= opening.y - 0.30 && r.y <= opening.y + 2.35;
  }

  public respawnAtCheckpoint(r: RacerPhysicsState) {
    const cp = CHECKPOINTS[r.checkpointIndex] ?? CHECKPOINTS[0];
    // Spread respawn X slightly by racer index so multiple simultaneous falls never stack!
    const spreadX = ((r.index % 5) - 2) * 1.45;
    r.x = cp.respawnX + spreadX;
    r.y = cp.respawnY;
    r.z = cp.respawnZ;
    r.vx = 0;
    r.vy = 0;
    r.vz = -4.0;
    r.facingYaw = 0;
    r.grounded = false;
    r.hitStunTimer = 0;
    r.obstacleRecoveryTimer = 0;
    r.dashTimer = 0;
    r.draftStrength = 0;
    r.respawnInvulnTimer = 1.15;
    this.events.push({
      racerIndex: r.index,
      kind: 'RESPAWN',
      x: r.x,
      y: r.y,
      z: r.z,
      message: 'RETOUR CHECKPOINT',
    });
  }

  private estimateReferenceFloorY(z: number): number {
    let minY = 9999;
    for (const seg of referenceBeds.get(Math.floor(z/12))??noBeds) {
      if (z <= seg.zStart + 12 && z >= seg.zEnd - 12) {
        const y = Math.min(seg.yStart, seg.yEnd);
        if (y < minY) minY = y;
      }
    }
    return minY < 9000 ? minY : 0;
  }

  private resolveRacerToRacerCollisions(racers: RacerPhysicsState[]) {
    const minDist = PHYSICS_CONFIG.colliderRadius * 2.0;
    const minDistSq = minDist * minDist;

    for (let i = 0; i < racers.length; i++) {
      const a = racers[i];
      if (a.finished) continue;
      for (let j = i + 1; j < racers.length; j++) {
        const b = racers[j];
        if (b.finished) continue;
        if (Math.abs(a.y - b.y) > 1.15) continue;

        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < minDistSq) {
          const dist = Math.sqrt(dSq);
          const nx = dist > 1e-4 ? dx / dist : 1.0;
          const nz = dist > 1e-4 ? dz / dist : 0.0;
          const overlap = (minDist - dist) * 0.5;

          a.x -= nx * overlap;
          a.z -= nz * overlap;
          b.x += nx * overlap;
          b.z += nz * overlap;

          const relVx = b.vx - a.vx;
          const relVz = b.vz - a.vz;
          const vn = relVx * nx + relVz * nz;
          if (vn < 0) {
            const jImp = -(1 + PHYSICS_CONFIG.racerBounceRestitution) * vn * 0.5;
            const push = Math.min(PHYSICS_CONFIG.racerPushImpulse, jImp + 1.35);
            a.vx -= nx * push;
            a.vz -= nz * push * 0.65;
            b.vx += nx * push;
            b.vz += nz * push * 0.65;
            a.impactWobble = Math.max(a.impactWobble, 0.55);
            b.impactWobble = Math.max(b.impactWobble, 0.55);

            if (a.bumpCooldown <= 0 && b.bumpCooldown <= 0 && Math.abs(vn) > 3.2) {
              a.bumpCooldown = 0.28;
              b.bumpCooldown = 0.28;
              this.events.push({
                racerIndex: a.isPlayer ? a.index : b.index,
                kind: 'RACER_BUMP',
                x: (a.x + b.x) * 0.5,
                y: (a.y + b.y) * 0.5,
                z: (a.z + b.z) * 0.5,
              });
            }
          }
        }
      }
    }
  }

  private updateRankings(racers: RacerPhysicsState[]) {
    // Lock finalRank strictly in order of finishTime for finished racers (Section 22!)
    let maxLockedRank = 0;
    for (let i = 0; i < racers.length; i++) {
      if (racers[i].finalRank > maxLockedRank) maxLockedRank = racers[i].finalRank;
    }

    const newlyFinished = racers.filter((r) => r.finished && r.finalRank === 0);
    if (newlyFinished.length > 0) {
      newlyFinished.sort((a, b) => a.finishTime - b.finishTime);
      for (const nf of newlyFinished) {
        maxLockedRank += 1;
        nf.finalRank = maxLockedRank;
      }
    }

    // Continuous course progression metric accounting for ordered checkpoints + section Z progression (Section 22)
    for (let i = 0; i < racers.length; i++) {
      const r = racers[i];
      r.bestProgressZ = Math.min(r.bestProgressZ, r.z);
      r.progressMetric = r.checkpointIndex * 2000 + (18.0 - r.z);
    }

    const sorted = [...racers].sort((a, b) => {
      if (a.finished && b.finished) return a.finalRank - b.finalRank;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.progressMetric - a.progressMetric;
    });

    for (let rankIdx = 0; rankIdx < sorted.length; rankIdx++) {
      sorted[rankIdx].liveRank = sorted[rankIdx].finished ? sorted[rankIdx].finalRank : rankIdx + 1;
    }
  }
}
