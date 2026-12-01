import { WORKS, workPose, readBodies, inWorkFrame, crossRoll, drumDrive, type BodyReader } from '../config/shiftWorks';
import { sorterPose, readTool } from '../config/sorterCycle';
import {
  BOOST_PADS, CHECKPOINTS, DECK_SEGMENTS, deckCenterAt, FINISH_Z, MOVING_PLATFORMS, PUSHER_BLOCKS,
  ROBOT_ARMS, ROLLERS, SORTING_PORTALS, STATIC_BARRIERS, SWEEPERS,
} from '../config/courseData';
import { courseStationScale } from '../config/courseSpace';
import { PHYSICS_CONFIG as rules } from '../config/physicsConfig';
import { getMovingPlatformPose, getPusherPose, getRobotArmClawWorld } from '../physics/ArenaPhysics';
import { readJunction } from './JunctionReading';
import type { RacerPhysicsState } from '../physics/ArenaPhysics';

type Deck = typeof DECK_SEGMENTS[number];
type Platform = typeof MOVING_PLATFORMS[number];
type Pose = { x: number; y: number; z: number };
type StationObject<T> = { source: T; start: number; end: number };

interface Ground {
  y: number;
  left: number;
  right: number;
  conveyorX: number;
  conveyorZ: number;
  downhill: boolean;
  moving: boolean;
}

export interface RaceLineStyle {
  lookahead: number;
  risk: number;
  blocking: number;
  laneBias: number;
  recovery?: number;
}

interface Node extends Pose {
  time: number;
  cost: number;
  ground: Ground | undefined;
  xControl: number;
  parent: Node | null;
  jump: boolean;
}

export interface RaceLine {
  target: Pose;
  jump: boolean;
  safeDash: boolean;
  overtaking: boolean;
}

// A station neighborhood restricts floor/hazard queries to the current machine bay.
function indexed<T>(objects: readonly T[], span: (item: T) => [number, number]) {
  const bins = new Map<number, StationObject<T>[]>();
  for (const source of objects) {
    const [start, end] = span(source);
    const item = { source, start, end };
    for (let i = Math.floor(end / 8); i <= Math.floor(start / 8); i++) {
      let bin = bins.get(i);
      if (!bin) bins.set(i, bin = []);
      bin.push(item);
    }
  }
  const none:StationObject<T>[]=[];
  return Object.assign((z: number) => bins.get(Math.floor(z / 8)) ?? none, { bins });
}

const deckAt = indexed(DECK_SEGMENTS, s => [s.zStart + 0.18, s.zEnd - 0.18]);
const cheekAt=indexed(DECK_SEGMENTS.filter(d=>d.cheekFoot),d=>[d.zStart,d.zEnd]);
const platformAt = indexed(MOVING_PLATFORMS, p => [p.zStart + 0.18, p.zEnd - 0.18]);
const barrierAt = indexed(STATIC_BARRIERS, b => [b.z + b.depth / 2 + 0.9, b.z - b.depth / 2 - 0.9]);
const pusherAt = indexed(PUSHER_BLOCKS, b => [b.z + b.depth / 2 + 1.0, b.z - b.depth / 2 - 1.0]);
const sweeperAt = indexed(SWEEPERS, s => [s.z + s.armRadius + 0.9, s.z - s.armRadius - 0.9]);
const rollerAt = indexed(ROLLERS, r => [r.z + r.radius + 0.8, r.z - r.radius - 0.8]);
const robotAt = indexed(ROBOT_ARMS.filter(a => !a.decorativeOnly), a => [a.zBase + a.reachRadius + 3.1, a.zBase - a.reachRadius - 3.1]);
const worksAt=indexed(WORKS,m=>[m.z+m.d+.98,m.z-m.d-.98]);
const boostAt = indexed(BOOST_PADS, b => [b.z + b.length / 2, b.z - b.length / 2]);
const gateAt = indexed(SORTING_PORTALS, p => [p.z + 4, p.z - 4]);

const inSpan = (z: number, item: { start: number; end: number }) => z <= item.start && z >= item.end;
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

function deckGround(deck: Deck, z: number): Ground {
  const t = clamp((deck.zStart - z) / (deck.zStart - deck.zEnd), 0, 1);
  return {
    y: deck.yStart + (deck.yEnd - deck.yStart) * t,
    left: deckCenterAt(deck,z) - deck.width / 2, right: deckCenterAt(deck,z) + deck.width / 2,
    conveyorX: deck.conveyorVelX ?? 0, conveyorZ: deck.conveyorVelZ ?? 0,
    downhill: !!deck.isDownhill, moving: false,
  };
}

function bridgeGround(bridge: Platform, time: number): Ground {
  const p = getMovingPlatformPose(bridge, time);
  return {
    y: p.y, left: p.x - bridge.width / 2, right: p.x + bridge.width / 2,
    conveyorX: p.vx, conveyorZ: 0, downhill: false, moving: true,
  };
}

// A beam revisits the same 1/4-station repeatedly. Cache its geometry, NOT
// the ETA/pose: a reversing lane may have changed direction for a later node.
const strips=new Map<number,Array<{d:Deck;g:Ground}>>();
function strip(z:number){let found=strips.get(z);if(found)return found;if(strips.size>=256)strips.clear();found=[];
  for(const e of deckAt(z))if(inSpan(z,e))found.push({d:e.source,g:deckGround(e.source,z)});strips.set(z,found);return found;}
function timed(d:Deck,g:Ground,time:number){return d.crossDrive?{...g,conveyorX:crossRoll(d.crossDrive,time).speed}:d.driveKey?{...g,conveyorZ:drumDrive(d.driveKey,time).speed}:g;}
function surfaces(z: number, time: number): Ground[] {
  const result=strip(z).map(({d,g})=>timed(d,g,time));
  for (const entry of platformAt(z)) if (inSpan(z, entry)) result.push(bridgeGround(entry.source, time));
  return result;
}
function floorAt(x: number, z: number, time: number, ceiling: number): Ground | undefined {
  let floor: Ground | undefined;
  for(const {d,g} of strip(z))if(x>=g.left+.04&&x<=g.right-.04&&g.y<=ceiling&&(!floor||g.y>=floor.y))floor=timed(d,g,time);
  for (const entry of platformAt(z)) {
    if (!inSpan(z, entry)) continue;
    const bridge = bridgeGround(entry.source, time);
    if (x >= bridge.left + 0.04 && x <= bridge.right - 0.04 &&
        bridge.y <= ceiling && (!floor || bridge.y >= floor.y)) floor = bridge;
  }
  return floor;
}

// Values below 1.2 are jumpable once their prediction fits a jump arc. A hard
// hazard is treated as blocked for planning, but never changes actual physics.
const occupiedBays=new Set<number>([...cheekAt.bins.keys(),...barrierAt.bins.keys(),...pusherAt.bins.keys(),...rollerAt.bins.keys(),...worksAt.bins.keys(),...robotAt.bins.keys(),...sweeperAt.bins.keys()]);
function obstacleHeight(x: number, y: number, z: number, time: number): number {
  if(!occupiedBays.has(Math.floor(z/8)))return 0;
  let height = 0;
  for(const e of cheekAt(z))if(inSpan(z,e)){
    const d=e.source,u=clamp((d.zStart-z)/(d.zStart-d.zEnd),0,1),top=d.yStart+(d.yEnd-d.yStart)*u;
    if(y<top-.058&&Math.abs(Math.abs(x-deckCenterAt(d,z))-d.width*.5)<.53)height=Math.max(height,top-y);
  }
  for (const entry of barrierAt(z)) {
    const b = entry.source;
    if (inSpan(z, entry) && Math.abs(x - b.x) < b.width / 2 + 0.63 && y + 1.2 >= b.yBase) {
      height = Math.max(height, b.yBase + b.height - y);
    }
  }
  for (const entry of pusherAt(z)) {
    const p = entry.source;
    if (inSpan(z, entry) && Math.abs(x - getPusherPose(p, time).x) < p.width / 2 + 0.64 && y + 1.2 >= p.yBase) {
      height = Math.max(height, p.yBase + p.height - y);
    }
  }
  for (const entry of rollerAt(z)) {
    const r = entry.source;
    if (Math.abs(x - r.x) < r.width / 2 + 0.6 && Math.abs(z - r.z) < r.radius + 0.6 && y + 1.2 >= r.yCenter - r.radius) {
      height = Math.max(height, r.yCenter + r.radius - y);
    }
  }
  const occupied:BodyReader=(cx,cz,b,t,w,d)=>{if(Math.hypot(Math.max(0,Math.abs(x-cx)-w),Math.max(0,Math.abs(z-cz)-d))<.59)height=Math.max(height,t-y);};
  for(const e of worksAt(z))if(inSpan(z,e)&&y+rules.colliderHeight>e.source.y){const m=e.source,local=inWorkFrame(m,x,z);
    readBodies(m,workPose(m,time),y,rules.colliderHeight,(cx,cz,_b,t,w,d)=>{if(Math.hypot(Math.max(0,Math.abs(local.x-cx)-w),Math.max(0,Math.abs(local.z-cz)-d))<.59)height=Math.max(height,t-y);});}
  for (const entry of robotAt(z)) {
    const a = entry.source;
    if (!inSpan(z, entry) || Math.abs(a.xBase - x) > a.reachRadius + 3.1) continue;
    if (Math.hypot(a.xBase - x, a.zBase - z) < 1.76 && y < a.yBase + 2.5) return 4;
    if(a.cycle){readTool(a,sorterPose(a,time),x,y,z,rules.colliderHeight,occupied);continue;}
    const c = getRobotArmClawWorld(a, time);
    if (y + 1.2 >= c.clawY - 0.55 && Math.hypot(c.clawX - x, c.clawZ - z) < 1.42) {
      height = Math.max(height, c.clawY + 0.85 - y);
    }
  }
  for (const entry of sweeperAt(z)) {
    const s = entry.source;
    const scale = s.scale ?? 1;
    const dx = x - s.x;
    const dz = z - s.z;
    const distance = Math.hypot(dx, dz);
    if (distance > s.armRadius + 0.9 || y + 1.2 < s.yBase) continue;
    if (distance < 0.72 * scale + 0.65) height = Math.max(height, s.yBase + 1.37 * scale - y);
    for (let arm = 0; arm < 4; arm++) {
      const angle = time * s.angularVel + arm * Math.PI / 2;
      const ax = Math.cos(angle);
      const az = -Math.sin(angle);
      const proj = clamp(dx * ax + dz * az, 0.55 * scale, s.armRadius);
      if (Math.hypot(dx - ax * proj, dz - az * proj) < 0.32 * scale + 0.65) {
        height = Math.max(height, s.yBase + 1.14 * scale - y);
      }
    }
  }
  return height;
}

function rotorExposure(x: number, y: number, z: number): number {
  let exposure = 0;
  for (const entry of sweeperAt(z)) {
    const s = entry.source;
    if (Math.abs(y - s.yBase) > 1.05) continue;
    exposure = Math.max(exposure, s.armRadius + 0.9 - Math.hypot(x - s.x, z - s.z));
  }
  return exposure;
}

const STEP = 3.8;
const BEAM = 6;
const radius = rules.colliderRadius;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function jumpHeight(t: number) {
  const riseTime = rules.jumpVelocity / rules.gravityUp;
  if (t <= riseTime) return rules.jumpVelocity * t - 0.5 * rules.gravityUp * t * t;
  const falling = t - riseTime;
  return 0.5 * rules.jumpVelocity * riseTime - 0.5 * rules.gravityDown * falling * falling;
}

function laneOptions(z: number, time: number, startX: number): number[] {
  const result = new Set<number>();
  for (const ground of surfaces(z, time)) {
    const left = ground.left + radius + 0.22;
    const right = ground.right - radius - 0.22;
    if (right < left) continue;
    const center = (left + right) * 0.5;
    result.add(Math.round(center * 10) / 10);
    result.add(Math.round(clamp(startX, left, right) * 10) / 10);
    for (let x = left; x <= right; x += 1.55) result.add(Math.round(x * 10) / 10);
    result.add(Math.round(right * 10) / 10);
  }
  for (const entry of gateAt(z)) result.add(entry.source.x);
  return [...result];
}

function featureCost(from: Node, x: number, y: number, z: number, racer: RacerPhysicsState) {
  let cost = 0;
  for (const entry of gateAt(z)) {
    const gate = entry.source;
    if (racer.usedPortals.has(gate.id) || gate.z >= from.z || gate.z < z) continue;
    const gateX = lerp(from.x, x, (from.z - gate.z) / (from.z - z));
    const gateY = lerp(from.y, y, (from.z - gate.z) / (from.z - z));
    if (Math.abs(gateX - gate.x) < gate.width / 2 - 0.22 && gateY > gate.yBase - 0.5 && gateY < gate.yBase + gate.height) {
      cost += gate.kind === racer.faction.optimalPortal ? -1.05 : gate.kind === 'OPTIQUE' ? -0.54 : 0.61;
    }
  }
  for (const entry of boostAt(z)) {
    const boost = entry.source;
    if (boost.z < from.z && boost.z >= z && Math.abs(x - boost.x) < boost.width / 2 &&
        Math.abs(y - boost.y) < 0.85 && racer.boostTimer < 0.2) cost -= 0.38;
  }
  return cost;
}

function edge(from: Node, x: number, z: number, baseSpeed: number, jump: boolean, racer: RacerPhysicsState,
  opponents: readonly RacerPhysicsState[], style: RaceLineStyle): Node | null {
  const distance = from.z - z;
  const dx = x - from.x;
  if (Math.abs(dx) > distance * (jump ? 0.62 : 0.92)) return null;
  const runSpeed = from.ground?.downhill ? rules.downhillTargetSpeed : baseSpeed;
  const speed = Math.max(5, runSpeed - (jump ? 0 : from.ground?.conveyorZ ?? 0));
  const worldDistance = distance * courseStationScale((from.x + x) * 0.5, (from.z + z) * 0.5);
  const duration = Math.hypot(worldDistance, dx - (from.ground?.conveyorX ?? 0) * worldDistance / speed) / speed;
  const time = from.time + duration;
  const maxUp = jump ? 1.43 : 0.61 + distance * 0.32;
  const landing = floorAt(x, z, time, from.y + maxUp);
  if (!landing || landing.y - from.y > maxUp || from.y - landing.y > (jump ? 3 : 0.7 + distance * 0.42)) return null;
  const margin = Math.min(x - landing.left, landing.right - x);
  if (margin < radius - 0.08) return null;

  let hazardPenalty = 0;
  let requiresJump = false;
  let lastY = from.y;
  let lastFloor = from.ground;
  const points = jump ? 8 : 4;
  const gapFlight = Math.min(0.72, Math.max(0.50, duration + 0.06));
  for (let i = 1; i <= points; i++) {
    const s = i / points;
    const px = lerp(from.x, x, s);
    const pz = lerp(from.z, z, s);
    const pt = lerp(from.time, time, s);
    const y = lerp(from.y, landing.y, s);
    const floor = floorAt(px, pz, pt, Math.max(lastY + 0.72, y + 0.34));
    const jumpUp = floor && floor.y - lastY > 0.43;
    const transferGap = floor && lastFloor &&
      Math.max(floor.left, lastFloor.left) - Math.min(floor.right, lastFloor.right) > 0.08;
    const absent = !floor || jumpUp || transferGap || (!jump && lastY - floor.y > 0.76);
    const floorY = floor?.y ?? y;
    const hazard = obstacleHeight(px, floorY, pz, pt);
    if (!jump && absent) return null;
    if (jump) {
      if (absent || hazard > 0.08) requiresJump = true;
      const t = gapFlight * s;
      const jumpY = from.y + jumpHeight(t);
      if (hazard > 0.15 && floorY + hazard > jumpY - 0.13) return null;
      if (i < points && floor && floor.y > jumpY + 0.23) return null;
      // A runner can fit BELOW a raised load when a jumper cannot.
      if ((worksAt(pz).length || robotAt(pz).length) && obstacleHeight(px,jumpY,pz,pt)>.08) return null;
    } else {
      // A temporary sweep is a delay/line risk. A body-sized hard blocker
      // needs a different route instead of repeatedly pushing through it.
      if (hazard >= 1.45) return null;
      if (hazard > 0.08) hazardPenalty += 0.22 + hazard * (0.95 - style.risk * 0.4);
      hazardPenalty += rotorExposure(px, floorY, pz) * (0.22 - style.risk * 0.065);
    }
    lastY = floorY;
    lastFloor = floor;
  }
  if (jump && !requiresJump && Math.abs(landing.y - from.y) < 0.58) return null;

  let traffic = 0;
  for (const other of opponents) {
    if (other === racer || other.finished || Math.abs(other.z - racer.z) > 16) continue;
    const dt = time - from.time;
    const nextZ = other.z + other.vz * dt;
    if (Math.abs(nextZ - z) < 1.65 && Math.abs(other.y - landing.y) < 1.25 &&
        Math.abs(other.x - x) < 1.2 && other.vz > racer.vz - 1.5) traffic += style.blocking * 0.11;
  }

  const sway = Math.abs(dx / distance - from.xControl) * 0.24 + Math.abs(dx) * 0.026;
  const clearance = Math.max(0, 1.05 - margin) * (0.25 - style.risk * 0.09);
  const recovery = style.recovery ?? 0;
  const hesitation = jump ? (0.20 - style.risk * 0.14 + recovery * 0.52) : 0;
  const bridgeRisk = landing.moving ? (0.12 - style.risk * 0.10 + recovery * 0.26) : 0;
  const sideBias = Math.abs(x - style.laneBias) * 0.003;
  return {
    x, y: landing.y, z, time, ground: landing, xControl: dx / distance, parent: from, jump,
    cost: from.cost + duration + hazardPenalty + sway + clearance + hesitation + bridgeRisk + traffic + sideBias +
      featureCost(from, x, landing.y, z, racer),
  };
}

function retain(nodes: Map<string, Node>, node: Node) {
  const key = `${Math.round(node.x / 0.95)}:${Math.round(node.y / 1.2)}`;
  const previous = nodes.get(key);
  if (!previous || node.cost < previous.cost) nodes.set(key, node);
}

function currentGateLane(racer: RacerPhysicsState): number | undefined {
  const gate = SORTING_PORTALS.find(p => p.kind === racer.faction.optimalPortal && p.z < racer.z &&
    racer.z - p.z <= 18 && !racer.usedPortals.has(p.id));
  return gate?.x;
}

function fallback(racer: RacerPhysicsState, time: number, ranged: number): Pose {
  const probes = [Math.min(ranged, 4), 2, 0.7, 0];
  for (const ahead of probes) {
    const z = racer.z - ahead;
    const floors = surfaces(z, time + ahead / 12)
      .filter(f => f.y < racer.y + 1.1 && f.y > racer.y - 3);
    if (!floors.length) continue;
    const direction = currentGateLane(racer) ?? racer.x;
    let best: Pose | undefined;
    let bestCost = Infinity;
    for (const floor of floors) {
      const x = clamp(direction, floor.left + 0.88, floor.right - 0.88);
      for (const probeX of [x, (floor.left + floor.right) / 2, floor.left + 0.94, floor.right - 0.94]) {
        let cost = Math.abs(probeX - racer.x) * 0.18;
        for (let t = 0.25; t <= 1; t += 0.25) {
          cost += obstacleHeight(lerp(racer.x, probeX, t), lerp(racer.y, floor.y, t),
            racer.z - ahead * t, time + ahead * t / 8) * 2;
        }
        if (cost < bestCost) {
          bestCost = cost;
          best = { x: probeX, y: floor.y, z };
        }
      }
    }
    if (best) return best;
  }
  return { x: racer.x, y: racer.y, z: racer.z - 0.3 };
}

export function recoveryLine(racer: RacerPhysicsState, time: number, bias: number): Pose {
  const floors = surfaces(racer.z, time).filter(f => Math.abs(f.y - racer.y) < 2.4 &&
    racer.x >= f.left - 0.8 && racer.x <= f.right + 0.8);
  let safest: Pose | undefined;
  let clearance = Infinity;
  for (const f of floors) {
    const z = racer.z - 2.8;
    for (const x of [f.left + 0.92, f.right - 0.92, (f.left + f.right) / 2]) {
      const next = floorAt(x, z, time + 0.4, racer.y + 1.05);
      if (!next) continue;
      let danger = obstacleHeight(x, next.y, z, time + 0.4) * 2.2;
      for (const entry of sweeperAt(z)) {
        const s = entry.source;
        if (Math.abs(next.y - s.yBase) < 0.85) danger += (Math.max(0, s.armRadius + 0.9 - Math.abs(x - s.x))) * 0.8;
      }
      danger += Math.abs(x - bias) * 0.025;
      danger -= Math.min(Math.abs(racer.x - x), 4) * 0.06;
      if (danger < clearance) {
        clearance = danger;
        safest = { x, y: next.y, z };
      }
    }
  }
  return safest ?? fallback(racer, time, STEP);
}

export function planRaceLine(racer: RacerPhysicsState, opponents: readonly RacerPhysicsState[], time: number,
  style: RaceLineStyle): RaceLine {
  strips.clear();
  const junction=readJunction(racer,opponents,style.risk,style.laneBias,style.recovery??0,time);
  const baseSpeed = rules.runSpeed;
  const floor = floorAt(racer.x, racer.z, time, racer.y + 0.68);
  const start: Node = {
    x: racer.x, y: floor ? floor.y : racer.y, z: racer.z, ground: floor,
    time, cost: 0, xControl: racer.vx / Math.max(8, -racer.vz), parent: null, jump: false,
  };

  const bins = Array.from({ length: style.lookahead + 1 }, () => new Map<string, Node>());
  retain(bins[0], start);
  let winner = start;
  for (let layer = 0; layer < style.lookahead; layer++) {
    const viable = [...bins[layer].values()].sort((a, b) => a.cost - b.cost).slice(0, BEAM);
    for (const node of viable) {
      for (let advance = 1; advance <= 2 && layer + advance <= style.lookahead; advance++) {
        const jump = advance === 2;
        if (jump && !node.ground) continue;
        const z = start.z - (layer + advance) * STEP;
        if (z < FINISH_Z - 5) continue;
        const eta = node.time + advance * STEP / baseSpeed;
        for (const x of laneOptions(z, eta, node.x)) {
          const next = edge(node, x, z, baseSpeed, jump, racer, opponents, style);
          if (next) {
            // Potential difference, not a waypoint command. This can never
            // add an edge through a hazard, a void or an unreachable floor.
            if(junction && node.z>junction.split-.8)next.cost+=.27*(Math.abs(x-junction.x)-Math.abs(node.x-junction.x));
            retain(bins[layer + advance], next);
          }
        }
      }
    }
  }
  for (let i = bins.length - 1; i > 0; i--) {
    const viable = [...bins[i].values()].sort((a, b) => a.cost - b.cost);
    if (viable.length) { winner = viable[0]; break; }
  }

  const line: Node[] = [];
  for (let node: Node | null = winner; node?.parent; node = node.parent) line.unshift(node);
  const first = line[0];
  const second = line[1];
  let target: Pose = first ? { x: first.x, y: first.y, z: first.z } : fallback(racer, time, STEP);
  if (first && second && !first.jump && !second.jump && Math.abs(first.xControl - second.xControl) < 0.5) {
    target = { x: lerp(first.x, second.x, 0.36), y: lerp(first.y, second.y, 0.36), z: lerp(first.z, second.z, 0.36) };
  }
  const leader = opponents.find(other => other !== racer && !other.finished && racer.z - other.z > 0.7 &&
    racer.z - other.z < 6 && Math.abs(other.x - racer.x) < 1.15 && Math.abs(other.y - racer.y) < 1.25);
  return {
    target,
    jump: !!first?.jump,
    safeDash: !!(second && !first.jump && !second.jump && Math.abs(first.x - racer.x) < 0.9 &&
      Math.abs(second.x - racer.x) < 1.1 && Math.abs(first.y - racer.y) < 0.8 &&
      hasDashRunway(racer, time, Math.abs(first.x - racer.x) * 0.3 + racer.x)),
    overtaking: !!leader && Math.abs(target.x - leader.x) > 1.0,
  };
}

export function hasDashRunway(racer: RacerPhysicsState, time: number, targetX: number) {
  for (const d of [1.8, 3.6, 5.4, 7.2, 9.4]) {
    const z = racer.z - d;
    const x = lerp(racer.x, targetX, Math.min(1, d / 5));
    const at = time + d * courseStationScale(x, z) / rules.dashSpeed;
    const floor = floorAt(x, z, at, racer.y + d * 0.35 + 0.3);
    if (!floor || floor.y < racer.y - d * 0.35 - 0.38 ||
        Math.min(x - floor.left, floor.right - x) < 0.68 ||
        (rotorExposure(x, floor.y, z) > 0.12 || obstacleHeight(x, floor.y, z, at) > 0.12)) return false;
  }
  const nextCheck = CHECKPOINTS[racer.checkpointIndex + 1];
  return !nextCheck || racer.z - nextCheck.zTrigger > 0.1;
}

export function shouldHop(racer: RacerPhysicsState, time: number, targetX: number) {
  if (!racer.grounded || racer.hitStunTimer > 0 || racer.dashTimer > 0) return false;
  const speed = Math.max(7, -racer.vz) / courseStationScale(racer.x, racer.z);
  for (const seconds of [0.18, 0.26, 0.34]) {
    const z = racer.z - speed * seconds;
    const x = lerp(racer.x, targetX, seconds * 1.2);
    const floor = floorAt(x, z, time + seconds, racer.y + 1.1);
    if (!floor) {
      // A real gap, not an invitation to leap out of the plant. Confirm a
      // reachable receiving bed while the last metre of the lip is under us.
      if(seconds===.18&&racer.vz< -7){const landZ=racer.z-speed*.56,land=floorAt(x,landZ,time+.56,racer.y+1.10);
        if(land&&land.y>=racer.y-1.8&&x>land.left+.48&&x<land.right-.48)return true;}
      continue;
    }
    const h = obstacleHeight(x, floor.y, z, time + seconds);
    if (h > 0.12 && h < 1.33) return true;
  }
  return false;
}

// A beam can request a jump early on the powered uphill approach. Airborne
// cartons lose the belt's transport: use actual take-off speed and height,
// not ground speed + conveyor, to see whether the receiving nose is in reach.
const lips=[['s7_crown_lip','s7_crown_catch'],['s5_table_appel','s5_table_recue'],
  ['s9_belt_pointe','s9_belt_reception']].map(pair=>pair.map(id=>DECK_SEGMENTS.find(d=>d.id===id)!));
export function readLaunch(r:RacerPhysicsState){
  for(const [lip,catcher] of lips){const toLip=r.z-lip.zEnd;
    if(toLip<-.18 || toLip>6.8 || Math.abs(r.x-deckCenterAt(lip,r.z))>lip.width/2-.16 ||
      Math.abs(r.y-deckGround(lip,r.z).y)>.24)continue;
    const up=rules.jumpVelocity/rules.gravityUp,top=r.y+rules.jumpVelocity*up*.5;
    const flight=up+Math.sqrt(2*Math.max(0,top-catcher.yStart)/rules.gravityDown);
    const inReach=(r.z-catcher.zStart+.18)*courseStationScale(r.x,r.z)<Math.max(7,-r.vz)*(flight-.024);
    return {hold:!inReach&&toLip>1.2,commit:toLip<1.7&&inReach};
  }
}
