import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('..', import.meta.url));
const cellAudit=process.env.PACK_THROATS==='1';
const test = `
${cellAudit?"import { Throats } from './scripts/production05/throats';":''}
import assert from 'node:assert/strict';
import { ArenaPhysics, getPusherPose, sampleDeckHeightAt } from './src/physics/ArenaPhysics';
import { testScissor } from './scripts/production03/overlap';
import { RaceWatch } from './scripts/production05/raceWatch';
import { FieldBook } from './scripts/production04/fieldBook';
import { Traffic } from './scripts/production03/traffic';
import { BotBrain } from './src/entities/BotAI';
import { BOT_TEMPLATES, FACTIONS } from './src/config/brand';
import { PHYSICS_CONFIG } from './src/config/physicsConfig';
import { CHECKPOINTS, DECK_SEGMENTS, FINISH_Z, MOVING_PLATFORMS, PUSHER_BLOCKS, SORTING_PORTALS, START_GRID_ORDER, START_HALF_WIDTH, START_SLOTS, SWEEPERS } from './src/config/courseData';
import { courseFrame, courseStationScale } from './src/config/courseSpace';

const dt = PHYSICS_CONFIG.fixedDt;
const verifiedLines=new Map();
console.log(JSON.stringify({scissor:testScissor()}));
const raceLimit = 200;
for (let playerFaction = 0; playerFaction < FACTIONS.length; playerFaction++) {
  const seed = 2026 + playerFaction;
  const physics = new ArenaPhysics();
  const roster = [playerFaction, playerFaction];
  for (let faction = 0; faction < FACTIONS.length; faction++) {
    if (faction !== playerFaction) roster.push(faction, faction);
  }
  // Match the lineup and controllers from RaceManager.startRace.
  const order = START_GRID_ORDER;
  const racers = [];
  const brains = [];
  let nextBot = 0;
  for (const [slot, entry] of order.entries()) {
    const {x, z} = START_SLOTS[slot];
    const player = entry === 0;
    const template = BOT_TEMPLATES[nextBot % BOT_TEMPLATES.length];
    brains.push(new BotBrain(slot, player ? 'AGGRESSIVE' : template.profile, player ? seed + 999 : seed));
    if (!player) nextBot++;
    racers.push(physics.createRacerState(
      slot, player, player ? 'PLAYER_01' : template.callsign, roster[entry], 0, 0,
      x, z
    ));
  }

  ${cellAudit?'const throats=new Throats();':''}
  const watch=new RaceWatch(),book=new FieldBook(),traffic=new Traffic(), profiles=brains.map(b=>b.profile);
  const events = {};
  const lowerReturn=new Set();
  for (let tick = 1; tick <= raceLimit / dt && racers.some(racer => !racer.finished); tick++) {
    const time = tick * dt;
    for(const r of racers)if(r.grounded&&r.z < -699.8&&r.z > -705&&Math.abs(r.x+6.8)<1.7&&r.y<9.35)lowerReturn.add(r.index);
    const inputs = racers.map((racer, i) => brains[i].computeInput(racer, racers, time, dt, physics));
    const contacts=physics.step(racers, inputs, time, dt, true);
    book.sample(racers,profiles,time,contacts);watch.sample(racers,time,contacts);${cellAudit?'throats.sample(racers,time,contacts);':''}
    traffic.sample(racers,profiles,time,contacts);
    for (const event of contacts) {
      events[event.kind] = (events[event.kind] ?? 0) + 1;
    }
  }

  for(const row of traffic.rows){const first=row.gates[0][0];if(!first || row.gates.some(b=>b.length!==1))continue;
    if(first==='s7_crown_lip'&&(!row.jump||!row.land||row.gates[1][0]!=='s7_crown_catch'))continue;
    if(first==='s8_mail_in'&&(row.gates[1][0]!=='s8_mail_cross'||row.gates[2][0]!=='s9_mail_out'))continue;
    const profiles=verifiedLines.get(first)??new Set();profiles.add(row.profile);verifiedLines.set(first,profiles);}
  const ranks = racers.filter(racer => racer.finished).map(racer => racer.finalRank);
  const uniqueRanks = new Set(ranks).size;
  const botTimes = racers.filter(racer => !racer.isPlayer && racer.finished).map(racer => racer.finishTime).sort((a, b) => a - b);
  console.log(JSON.stringify({
    seed, ${cellAudit?'throats:throats.rows,':''} watch:{passes:watch.passes,bands:watch.bands,checkpoints:watch.checkpoints,resets:watch.resets,supports:watch.supports}, drive:{tables:book.tables,impacts:book.impacts,resets:book.resets,passages:book.passages,jumps:book.jumps,launches:book.launches,finishers:book.finishers}, passages:traffic.rows, simultaneous:traffic.overlaps, playerFaction: playerFaction + 1, lowerReturnUsers:lowerReturn.size, finishes: ranks.length, uniqueRanks,
    botMedianSeconds: Number(botTimes[5].toFixed(2)),
    firstBotSeconds: Number(botTimes[0].toFixed(2)),
    lastFinishSeconds: Number(Math.max(...racers.map(racer => racer.finishTime)).toFixed(2)),
    events
  }));
  const unfinished = racers.filter(racer => !racer.finished).map(({ callsign, x, y, z, checkpointIndex }) =>
    ({ callsign, x, y, z, checkpointIndex }));
  assert.equal(ranks.length, 12, \`Seed \${seed} has unfinished competitors: \${JSON.stringify(unfinished)}\`);
  assert.equal(uniqueRanks, 12, \`Seed \${seed} has duplicate ranks\`);
  for(const sequence of watch.checkpoints)assert.deepEqual(sequence,[1,2,3,4,5,6,7]);
  assert.equal(events.CHECKPOINT, 84, \`Seed \${seed} has skipped checkpoints\`);
}
for(const lane of ['s6_return_drum','s6_transfer_pit','s7_crown_lip','s7_stairs_left','s8_mail_in','s8_runoff'])assert((verifiedLines.get(lane)?.size??0)>=2,'Need actual returns by different profiles: '+lane);
const neutral = { moveX: 0, moveZ: 0, jumpPressed: false, dashPressed: false, cameraYaw: 0 };
const physics = new ArenaPhysics();
// Cover the original gate outcomes at every station, on both human and AI states.
for (const portal of SORTING_PORTALS) {
  for (const faction of FACTIONS.map(f => f.index)) {
    const isPlayer = faction % 2 === 0;
    const r = physics.createRacerState(0, isPlayer, 'TEST', faction, 0, 0, portal.x, portal.z + 1);
    r.checkpointIndex = CHECKPOINTS.findLast(cp => cp.zTrigger >= r.z).index;
    r.y = sampleDeckHeightAt(r.x, r.z, 0).y;
    r.vz = -PHYSICS_CONFIG.runSpeed;
    r.boostEnergy = 0;
    const forward = { ...neutral, moveZ: -1 };
    const hit = physics.step([r], [forward], 1, dt, true).find(event => event.kind.endsWith('_SORT'));
    const correct = portal.kind === r.faction.optimalPortal;
    const optical = portal.kind === 'OPTIQUE';
    assert.equal(hit?.kind, correct ? 'OPTIMAL_SORT' : optical ? 'OPTIQUE_SORT' : 'WRONG_SORT');
    assert.equal(r.triScore, correct ? 25 : optical ? 15 : 0);
    assert.equal(r.correctSorts, correct || optical ? 1 : 0);
    assert(Math.abs(r.boostEnergy - (correct ? 2 : optical ? 1 : 0)) < 0.01);
    assert(r.vz < 0, 'Sorting must maintain forward movement');
    if (!correct && !optical) assert(Math.abs(r.vz / -PHYSICS_CONFIG.runSpeed - 0.68) < 0.05);
    else assert(r.vz < -20);
    assert(!physics.step([r], [forward], 1 + dt, dt, true).some(event => event.kind.endsWith('_SORT')));
  }
}

// The same cardboard convoy admits both a natural collision and a timed jump.
const carton = PUSHER_BLOCKS.find(obstacle => obstacle.id === 'pb_s5_1');
const cargoStart = 2;
const boxX = getPusherPose(carton, cargoStart + 0.3).x;
for (const jump of [false, true]) {
  const r = physics.createRacerState(0, true, 'TEST', 0, 0, 0, boxX, carton.z + 4.5);
  r.checkpointIndex = CHECKPOINTS.findLast(cp => cp.zTrigger >= r.z).index;
  r.y = carton.yBase;
  r.vz = -PHYSICS_CONFIG.runSpeed;
  let hit = false;
  for (let tick = 1; tick < 32; tick++) {
    const events = physics.step([r], [{ ...neutral, moveZ: -1, jumpPressed: jump && tick === 1 }],
      cargoStart + tick * dt, dt, true);
    hit ||= events.some(event => event.kind === 'OBSTACLE_HIT');
  }
  assert.equal(hit, !jump);
}

for (const isPlayer of [true, false]) {
  const trailing = physics.createRacerState(0, isPlayer, 'DRAFT', 0, 0, 0, 0, -42);
  const leader = physics.createRacerState(1, !isPlayer, 'LEAD', 0, 0, 0, 0, -47);
  trailing.y = sampleDeckHeightAt(trailing.x, trailing.z, 0).y;
  leader.y = sampleDeckHeightAt(leader.x, leader.z, 0).y;
  trailing.vz = leader.vz = -PHYSICS_CONFIG.runSpeed;
  const forward = { ...neutral, moveZ: -1 };
  physics.step([trailing, leader], [forward, forward], 1, dt, true);
  assert(trailing.draftStrength > 0 && leader.draftStrength === 0);
  assert(trailing.vz < leader.vz);
}

// Real inputs at the takeoff lip of each protected express connection. This
// tests physical landing, not just the existence of named deck records.
const crossings=[];
for(const [name,z,far,end] of [
  ['CV3 / première coupure',-184.8,-190,-208],['CV3 / retour',-222.8,-228,-245],
  ['PR4 / navette',-319.8,-324.3,-337.5],['PR4 / vérin',-336.1,-340.7,-351],
  ['PR4 / sortie vérin',-349.8,-354,-372],['PR4 / galerie',-373.8,-379,-400],
  ['EL7 / palier',-815.8,-821,-839],['CH8 / vol',-1006.8,-1012,-1044],
  ['Q9 / express',-1186.8,-1192.2,-1210],['Q9 / retour',-1242.5,-1248,-1263],
]){
  const r=physics.createRacerState(0,true,'ESSAI',0,0,0,0,z),start=3.4;
  r.y=sampleDeckHeightAt(0,z,start).y;r.grounded=true;r.vz=-PHYSICS_CONFIG.runSpeed;
  r.checkpointIndex=CHECKPOINTS.findLast(cp=>cp.zTrigger>=z).index;
  let jumped=false,landed=false;
  for(let tick=0;tick<106&&r.z>end;tick++){
    const ev=physics.step([r],[{...neutral,moveZ:-1,jumpPressed:tick===0}],start+(tick+1)*dt,dt,true);
    jumped ||= ev.some(e=>e.kind==='JUMP');if(r.z<=far&&ev.some(e=>e.kind==='LAND')){landed=true;break;}
    assert(!ev.some(e=>e.kind==='RESPAWN'));
  }
  assert(jumped&&landed,'Express landing failed: '+name+' at '+r.z);crossings.push({name,landingZ:+r.z.toFixed(2)});
}
const returns=[];for(const x of [-6.8,1.4]){
  const r=physics.createRacerState(0,true,'REPRISE',0,0,0,x,-690),entry=r.z;r.y=sampleDeckHeightAt(x,entry,0).y;r.grounded=true;r.vz=-PHYSICS_CONFIG.runSpeed;r.checkpointIndex=4;
  let min=Infinity,n=0;while(r.z>-715&&n++<200){const ev=physics.step([r],[{...neutral,moveZ:-1}],n*dt,dt,true);min=Math.min(min,r.y);assert(!ev.some(e=>e.kind==='RESPAWN'));}
  assert(r.z<=-715&&r.grounded);if(x<0)assert(min<9.01);else assert(min>10.19);returns.push({x,minHeight:+min.toFixed(3),seconds:+(n*dt).toFixed(2)});
}
console.log(JSON.stringify({expressLandings:crossings,compactorBranches:returns}));

const yellowGate = SORTING_PORTALS.find(portal => portal.kind === 'BAC_JAUNE');
assert(yellowGate);
const bottle = physics.createRacerState(2, true, 'TEST', 2, 0, 0, yellowGate.x, yellowGate.z + 1);
bottle.y = yellowGate.yBase;
bottle.vz = -12;
const sortEvents = physics.step([bottle], [neutral], 1, dt, true);
assert(sortEvents.some(event => event.kind === 'WRONG_SORT'));
assert.equal(bottle.triScore, 0);
assert(bottle.vz > -12);

bottle.checkpointIndex = 2;
bottle.y = -100;
const fallEvents = physics.step([bottle], [neutral], 1 + dt, dt, true);
const respawn = fallEvents.find(event => event.kind === 'RESPAWN');
assert(respawn);
assert.equal(respawn.z, CHECKPOINTS[2].respawnZ);
assert(Math.abs(bottle.z - respawn.z) < 0.1);

// Course frame is unchanged through the validated start, but significantly
// changes heading thereafter. The inside line covers more stations per metre.
assert.deepEqual(courseFrame(-36), { x: 0, z: -36, yaw: 0 });
assert(Math.abs(courseFrame(-490).yaw) > 2.8);
assert(Math.abs(courseFrame(-680).x) > 200);
assert(courseStationScale(7, -267) < courseStationScale(-7, -267));
assert(MOVING_PLATFORMS.some(platform => platform.moveAxis === 'y'));
const firstCheckpoint = CHECKPOINTS[1];
const offDeck = physics.createRacerState(0, true, 'MISS_CP', 0, 0, 0, 18, firstCheckpoint.zTrigger - 0.5);
offDeck.y = 2;
offDeck.vz = -8;
assert(!physics.step([offDeck], [{ ...neutral, moveZ: -1 }], 2, dt, true)
  .some(event => event.kind === 'CHECKPOINT'));
assert.equal(offDeck.checkpointIndex, 0);
const bypass = physics.createRacerState(0, true, 'MISS_FINISH', 0, 0, 0, 0, FINISH_Z - 0.5);
bypass.y = 4;
bypass.vz = -8;
assert(!physics.step([bypass], [{ ...neutral, moveZ: -1 }], 2, dt, true)
  .some(event => event.kind === 'FINISH'));
assert.equal(bypass.finished, false);

assert.equal(START_SLOTS.length, 12);
for (const [i, slot] of START_SLOTS.entries()) {
  assert(Math.abs(slot.x) + PHYSICS_CONFIG.colliderRadius < START_HALF_WIDTH);
  const deck = sampleDeckHeightAt(slot.x, slot.z, 0);
  assert(deck.found && deck.y === 0);
  for (const other of START_SLOTS.slice(i + 1)) {
    assert(Math.hypot(slot.x - other.x, slot.z - other.z) > PHYSICS_CONFIG.colliderRadius * 2);
  }
}
const sweeper = SWEEPERS.find(obstacle => obstacle.id === 'sw_s2_1');
assert(sweeper && sampleDeckHeightAt(sweeper.x,sweeper.z,0).y === sweeper.yBase);
for (const z of [-10,-23,-36,-52]) {
  const before = sampleDeckHeightAt(0,z+.01,0);
  const after = sampleDeckHeightAt(0,z-.01,0);
  assert(before.found && after.found && Math.abs(before.y-after.y)<.02, 'Discontinued start deck at ' + z);
}
const ramp = DECK_SEGMENTS.find(deck => deck.surface === 'start_ramp');
assert(ramp && ramp.yEnd-ramp.yStart === 3);

const {x:startX, z:startZ} = START_SLOTS[START_GRID_ORDER.indexOf(0)];
const straight = physics.createRacerState(2, true, 'TEST', 0, 0, 0, startX, startZ);
for (let tick = 1; tick <= raceLimit / dt; tick++) {
  physics.step([straight], [{ ...neutral, moveZ: -1 }], tick * dt, dt, true);
}
assert.equal(straight.finished, false);
assert(straight.checkpointIndex < CHECKPOINTS.length / 2);
console.log(JSON.stringify({ originalGateOutcomes: 42, cardboardJumpAndCollision: true, sharedDraft: true,
  checkpointRespawn: true, finiteCheckpoints: true, blockedFinishBypass: true,
  continuousStartDeck: true, forwardOnlyReachedZ: straight.z }));

`;
const tempDir = await mkdtemp(join(tmpdir(), 'pack-attack-race-'));
try {
  const outfile = join(tempDir, 'race-traversal.mjs');
  await build({
    stdin: { contents: test, resolveDir: root, sourcefile: 'race-traversal.ts' },
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile,
  });
  await import(pathToFileURL(outfile).href);
} finally {
  await rm(tempDir, { recursive: true });
}
