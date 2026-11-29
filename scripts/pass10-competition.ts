import { BotBrain } from 'course-source/entities/BotAI';
import { ArenaPhysics, getMovingPlatformPose } from 'course-source/physics/ArenaPhysics';
import type { RacerInput, RacerPhysicsState } from 'course-source/physics/ArenaPhysics';
import { BOT_TEMPLATES, FACTIONS } from 'course-source/config/brand';
import { CHECKPOINTS, COURSE_SECTIONS, DECK_SEGMENTS, MOVING_PLATFORMS, SORTING_PORTALS, START_GRID_ORDER, START_SLOTS } from 'course-source/config/courseData';
import { PHYSICS_CONFIG } from 'course-source/config/physicsConfig';
import { BenchmarkPlayer, type BenchmarkSkill } from './pass10-benchmark-player';

type InputRun = [ticks: number, moveX: number, moveZ: number, jump: boolean, dash: boolean, yaw: number];
export type Scenario = { seed: number; skill: BenchmarkSkill; faction: number };
export type Replay = { scenario: Scenario; dt: number; inputs: InputRun[] };
const dt = PHYSICS_CONFIG.fixedDt;
const raceLimit = 220;
const sampleTicks = Math.max(1, Math.round(0.1 / dt));
const timelineTicks = Math.max(1, Math.round(1 / dt));
const round = (value: number) => Math.round(value * 1000) / 1000;
const avg = (values: number[]) => values.length ? round(values.reduce((sum, r) => sum + r, 0) / values.length) : null;
const quantile = (values: number[], q: number) => {
  const sorted = [...values].sort((a, b) => a - b);
  if (!sorted.length) return null;
  const index = (sorted.length - 1) * q;
  const left = Math.floor(index);
  return round(sorted[left] + (sorted[Math.ceil(index)] - sorted[left]) * (index - left));
};
const distribution = (values: number[]) => ({
  min: quantile(values, 0), q25: quantile(values, 0.25), median: quantile(values, 0.5),
  q75: quantile(values, 0.75), max: quantile(values, 1), mean: avg(values),
});

function surfaceId(r: RacerPhysicsState, t: number) {
  if (!r.grounded) return null;
  let selected: string | null = null;
  let y = -Infinity;
  for (const deck of DECK_SEGMENTS) {
    if (r.z > deck.zStart || r.z < deck.zEnd || Math.abs(r.x - deck.xCenter) > deck.width * 0.5) continue;
    const height = deck.yStart + (deck.yEnd - deck.yStart) * (deck.zStart - r.z) / (deck.zStart - deck.zEnd);
    if (height >= y && Math.abs(r.y - height) < 0.35) {
      selected = deck.id;
      y = height;
    }
  }
  for (const platform of MOVING_PLATFORMS) {
    if (r.z > platform.zStart || r.z < platform.zEnd) continue;
    const pose = getMovingPlatformPose(platform, t);
    if (pose.y >= y && Math.abs(r.y - pose.y) < 0.35 && Math.abs(r.x - pose.x) < platform.width * 0.5) {
      selected = platform.id;
      y = pose.y;
    }
  }
  return selected;
}

function roster(scenario: Scenario, physics: ArenaPhysics) {
  const { seed, faction } = scenario;
  const factions = [faction, faction];
  for (let index = 0; index < FACTIONS.length; index++) if (index !== faction) factions.push(index, index);
  const racers: RacerPhysicsState[] = [];
  const controllers: Array<BotBrain | null> = [];
  let next = 0;
  for (const [slot, entry] of START_GRID_ORDER.entries()) {
    const { x, z } = START_SLOTS[slot];
    const player = entry === 0;
    const template = BOT_TEMPLATES[next % BOT_TEMPLATES.length];
    if (!player) next++;
    racers.push(physics.createRacerState(slot, player, player ? 'AUTOMATED_PLAYER' : template.callsign, factions[entry], 0, 0, x, z));
    controllers.push(player ? null : new BotBrain(slot, template.profile, seed));
  }
  return { racers, controllers };
}

export function runScenario(scenario: Scenario, record = false, replay?: Replay) {
  const physics = new ArenaPhysics();
  const { racers, controllers } = roster(scenario, physics);
  const pilot = new BenchmarkPlayer(scenario.skill);
  const player = racers.find(r => r.isPlayer)!;
  const progress = racers.map(() => ({
    events: {} as Record<string, number>,
    checkpoints: {} as Record<string, number>,
    routes: {} as Record<string, number>,
    sections: {} as Record<string, { seconds: number; slowSeconds: number }>,
    respawnAt: null as number | null,
    recoveryZ: null as number | null,
    recoveryProgressAt: null as number | null,
    recovery: [] as number[],
    recoveryProgress: [] as number[],
    passes: 0,
    passedBy: 0,
    lastCheckpoint: 0,
    respawnActive: false,
  }));
  const history: Array<{ t: number; order: number[]; playerS: number; nearestM: number | null }> = [];
  const overtakes: Array<{ t: number; ahead: number; behind: number; section: number; station: number }> = [];
  const priorPair = new Int8Array(racers.length ** 2);
  let playerNearSeconds = 0;
  let playerLeadSeconds = 0;
  let playerOpenLeadSeconds = 0;
  let playerDraftSeconds = 0;
  let playerSamples = 0;
  let longestOpenLeadSeconds = 0;
  let currentOpenLeadSeconds = 0;
  const inputs: InputRun[] = [];
  let replayIndex = 0;
  let replayOffset = 0;
  const precedingZ = new Float64Array(racers.length);
  if (replay && replay.dt !== dt) throw Error('Input recording has a different fixed step');

  for (let tick = 1; tick <= raceLimit / dt && racers.some(r => !r.finished); tick++) {
    const time = tick * dt;
    for (const r of racers) precedingZ[r.index] = r.z;
    const nextInputs = racers.map((r, i) => {
      if (!r.isPlayer) return controllers[i]!.computeInput(r, racers, time, dt, physics);
      if (replay) {
        const run = replay.inputs[replayIndex];
        if (!run && !r.finished) throw Error('Recording ended before the player finished');
        if (!run) return { moveX: 0, moveZ: 0, jumpPressed: false, dashPressed: false, cameraYaw: 0 };
        if (++replayOffset >= run[0]) {
          replayIndex++;
          replayOffset = 0;
        }
        return { moveX: run[1], moveZ: run[2], jumpPressed: run[3], dashPressed: run[4], cameraYaw: run[5] };
      }
      const input: RacerInput = pilot.input(r, racers, time);
      if (record && !r.finished) {
        const last = inputs.at(-1);
        const run: InputRun = [1, input.moveX, input.moveZ, input.jumpPressed, input.dashPressed, input.cameraYaw];
        if (last && last.slice(1).every((value, index) => value === run[index + 1])) last[0]++;
        else inputs.push(run);
      }
      return input;
    });
    for (const event of physics.step(racers, nextInputs, time, dt, true)) {
      const p = progress[event.racerIndex];
      p.events[event.kind] = (p.events[event.kind] ?? 0) + 1;
    }
    for (const [i, r] of racers.entries()) {
      const p = progress[i];
      const respawning = r.respawnInvulnTimer > 0;
      if (respawning && !p.respawnActive) {
        p.events.DETECTED_RESPAWN = (p.events.DETECTED_RESPAWN ?? 0) + 1;
        p.respawnAt = time;
        p.recoveryZ = precedingZ[i];
        p.recoveryProgressAt = time;
      }
      if (p.recoveryProgressAt !== null && p.recoveryZ !== null && r.z <= p.recoveryZ && r.grounded && r.vz <= -9) {
        p.recoveryProgress.push(round(time - p.recoveryProgressAt));
        p.recoveryProgressAt = null;
        p.recoveryZ = null;
      }
      if (!respawning && p.respawnAt !== null && r.grounded && r.vz <= -9) {
        p.recovery.push(round(time - p.respawnAt));
        p.respawnAt = null;
      }
      p.respawnActive = respawning;
      if (r.checkpointIndex > p.lastCheckpoint) {
        p.checkpoints[r.checkpointIndex] = round(time);
        p.lastCheckpoint = r.checkpointIndex;
      }
    }
    if (tick % sampleTicks !== 0) continue;
    const step = sampleTicks * dt;
    const onCourse = racers.filter(r => !r.finished);
    for (const r of onCourse) {
      const p = progress[r.index];
      const section = COURSE_SECTIONS.find(s => r.z <= s.zStart && r.z >= s.zEnd);
      if (section) {
        const segment = p.sections[section.id] ??= { seconds: 0, slowSeconds: 0 };
        segment.seconds += step;
        if (!p.respawnActive && r.vz > -4) segment.slowSeconds += step;
      }
      const surface = surfaceId(r, time);
      if (surface) p.routes[surface] = (p.routes[surface] ?? 0) + step;
    }
    for (let i = 0; i < racers.length; i++) {
      for (let j = i + 1; j < racers.length; j++) {
        const a = racers[i], b = racers[j];
        const offset = i * racers.length + j;
        const gap = a.z - b.z;
        if (a.finished || b.finished || a.respawnInvulnTimer > 0 || b.respawnInvulnTimer > 0 ||
            Math.abs(gap) > 9 || Math.abs(a.x - b.x) > 12 || Math.abs(a.y - b.y) > 3) {
          priorPair[offset] = 0;
          continue;
        }
        if (Math.abs(gap) < 0.75) continue;
        const front = gap < 0 ? a : b;
        const back = front === a ? b : a;
        const sign = front === a ? -1 : 1;
        if (priorPair[offset] && sign !== priorPair[offset] && time > 2 && front.vz < -4 && back.vz < -4) {
          const section = COURSE_SECTIONS.find(s => front.z <= s.zStart && front.z >= s.zEnd)?.id ?? 0;
          overtakes.push({ t: round(time), ahead: front.index, behind: back.index, section, station: round(-front.z) });
          progress[front.index].passes++;
          progress[back.index].passedBy++;
        }
        priorPair[offset] = sign;
      }
    }
    if (!player.finished) {
      playerSamples++;
      const rivals = onCourse.filter(r => r !== player);
      const nearest = Math.min(...rivals.map(r => Math.hypot(r.x - player.x, r.y - player.y, r.z - player.z)), Infinity);
      if (nearest <= 8 && time > 2) playerNearSeconds += step;
      if (player.draftStrength >= 0.15) playerDraftSeconds += step;
      if (player.liveRank === 1) {
        playerLeadSeconds += step;
        const gap = Math.min(...rivals.map(r => r.z - player.z), Infinity);
        if (gap > 12) currentOpenLeadSeconds += step;
        else currentOpenLeadSeconds = 0;
        if (gap > 12) playerOpenLeadSeconds += step;
      } else currentOpenLeadSeconds = 0;
      longestOpenLeadSeconds = Math.max(longestOpenLeadSeconds, currentOpenLeadSeconds);
      if (tick % timelineTicks === 0) {
        history.push({
          t: round(time), order: [...racers].sort((a, b) => a.liveRank - b.liveRank).map(r => r.index),
          playerS: round(-player.z), nearestM: Number.isFinite(nearest) ? round(nearest) : null,
        });
      }
    }
  }

  const details = racers.map((r, i) => {
    const p = progress[i];
    const routes = Object.fromEntries(Object.entries(p.routes).map(([id, seconds]) => [id, round(seconds)]));
    return {
      index: r.index, callsign: r.callsign, faction: r.faction.id, profile: controllers[i]?.profile ?? scenario.skill,
      isPlayer: r.isPlayer, finishSeconds: r.finished ? round(r.finishTime) : null,
      finalRank: r.finished ? r.finalRank : null,
      finalStation: round(-r.z), checkpointIndex: r.checkpointIndex, checkpointSeconds: p.checkpoints,
      finalPose: { x: round(r.x), y: round(r.y), z: round(r.z), vx: round(r.vx), vz: round(r.vz), grounded: r.grounded },
      delayedBySection: Object.fromEntries(Object.entries(p.sections).map(([id, section]) =>
        [id, { seconds: round(section.seconds), slowSeconds: round(section.slowSeconds) }])),
      events: p.events, routes, passed: p.passes, passedBy: p.passedBy,
      usedShortcuts: Object.keys(routes).filter(id => /short/i.test(id) && routes[id] >= 0.3),
      recoverySeconds: p.recovery,
      lostProgressRecoverySeconds: p.recoveryProgress,
      sortingGates: [...r.usedPortals],
    };
  });
  const bots = details.filter(r => !r.isPlayer);
  const botFinishes = bots.flatMap(r => r.finishSeconds === null ? [] : [r.finishSeconds]);
  const playerResult = details.find(r => r.isPlayer)!;
  const result = {
    ...scenario, participants: racers.length, finishers: details.filter(r => r.finishSeconds !== null).length,
    playerSlot: player.index,
    playerFinishSeconds: playerResult.finishSeconds,
    playerRank: playerResult.finalRank,
    opponentFinishDistribution: distribution(botFinishes),
    opponentCheckpointGapsSeconds: Object.fromEntries(CHECKPOINTS.slice(1).map(cp => [
      cp.index, Object.hasOwn(playerResult.checkpointSeconds, cp.index) ? distribution(bots.flatMap(r => {
        if (!Object.hasOwn(r.checkpointSeconds, cp.index)) return [];
        return [r.checkpointSeconds[cp.index] - playerResult.checkpointSeconds[cp.index]];
      })) : null,
    ])),
    fieldOvertakes: overtakes.length,
    playerOvertakes: playerResult.passed,
    overtakesOnPlayer: playerResult.passedBy,
    playerNearSeconds: round(playerNearSeconds),
    playerSampledSeconds: round(playerSamples * sampleTicks * dt),
    playerLeadSeconds: round(playerLeadSeconds),
    playerOpenLeadSeconds: round(playerOpenLeadSeconds),
    longestOpenLeadSeconds: round(longestOpenLeadSeconds),
    playerDraftSeconds: round(playerDraftSeconds),
    details, overtakes, history,
  };
  return { result, recording: record ? { scenario, dt, inputs } : null };
}

export function summarize(results: ReturnType<typeof runScenario>['result'][]) {
  return Object.fromEntries((['novice', 'club', 'expert'] as const).map(skill => {
    const runs = results.filter(run => run.skill === skill);
    const bots = runs.flatMap(run => run.details.filter(r => !r.isPlayer));
    const eventCount = (kind: string) => bots.reduce((sum, r) => sum + (r.events[kind] ?? 0), 0);
    const routes = new Map<string, number>();
    for (const bot of bots) for (const [surface, seconds] of Object.entries(bot.routes)) {
      if (seconds >= 0.3) routes.set(surface, (routes.get(surface) ?? 0) + 1);
    }
    const sectionHesitation = Object.fromEntries(COURSE_SECTIONS.map(s => {
      const rows = bots.flatMap(r => r.delayedBySection[s.id] ? [r.delayedBySection[s.id]] : []);
      return [s.id, { name: s.name, traverse: distribution(rows.map(r => r.seconds)), slow: distribution(rows.map(r => r.slowSeconds)) }];
    }));
    return [skill, {
      races: runs.length, allFinishRaces: runs.filter(r => r.finishers === r.participants).length,
      playerWins: runs.filter(r => r.playerRank === 1).length,
      playerFinishes: runs.filter(r => r.playerFinishSeconds !== null).length,
      playerPodiums: runs.filter(r => r.playerRank && r.playerRank <= 3).length,
      playerFinish: distribution(runs.flatMap(r => r.playerFinishSeconds === null ? [] : [r.playerFinishSeconds])),
      playerRank: distribution(runs.flatMap(r => r.playerRank === null ? [] : [r.playerRank])),
      botFinish: distribution(bots.flatMap(r => r.finishSeconds === null ? [] : [r.finishSeconds])),
      fastestBot: distribution(runs.flatMap(r => r.opponentFinishDistribution.min === null ? [] : [r.opponentFinishDistribution.min])),
      fastestBotLeadOverPlayerSeconds: distribution(runs.flatMap(r =>
        r.playerFinishSeconds === null || r.opponentFinishDistribution.min === null ? [] :
        [r.playerFinishSeconds - r.opponentFinishDistribution.min])),
      botsOvertakePlayer: distribution(runs.map(r => r.overtakesOnPlayer)),
      playerOvertakes: distribution(runs.map(r => r.playerOvertakes)),
      fieldOvertakes: distribution(runs.map(r => r.fieldOvertakes)),
      nearSeconds: distribution(runs.map(r => r.playerNearSeconds)),
      nearShare: distribution(runs.filter(r => r.playerSampledSeconds > 0).map(r => r.playerNearSeconds / r.playerSampledSeconds)),
      leadSeconds: distribution(runs.map(r => r.playerLeadSeconds)),
      openLeadSeconds: distribution(runs.map(r => r.playerOpenLeadSeconds)),
      longestOpenLeadSeconds: distribution(runs.map(r => r.longestOpenLeadSeconds)),
      draftSeconds: distribution(runs.map(r => r.playerDraftSeconds)),
      sectionHesitation,
      routes: Object.fromEntries([...routes].sort(([a], [b]) => a.localeCompare(b))),
      botShortcutRaces: bots.filter(r => r.usedShortcuts.length).length,
      botOptimalGate: eventCount('OPTIMAL_SORT'), botOpticalGate: eventCount('OPTIQUE_SORT'), botWrongGate: eventCount('WRONG_SORT'),
      botDash: eventCount('DASH'), botBoostPad: eventCount('BOOST_PAD'),
      botObstacleHits: eventCount('OBSTACLE_HIT'), botRacerBumps: eventCount('RACER_BUMP'),
      botRespawns: eventCount('DETECTED_RESPAWN'), botRecovery: distribution(bots.flatMap(r => r.recoverySeconds)),
      botLostProgressRecovery: distribution(bots.flatMap(r => r.lostProgressRecoverySeconds)),
    }];
  }));
}

export const definitions = {
  timeoutSeconds: raceLimit,
  stepSeconds: dt,
  sampleSeconds: sampleTicks * dt,
  timelineSeconds: timelineTicks * dt,
  near: 'Closest unfinished opponent within 8 m in station/lane/elevation coordinates after the first 2 s.',
  uncontestedLead: 'Player is ranked first with greater than 12 m of station gap to every unfinished opponent.',
  pass: 'Same pair reverses order with a 0.75 m deadband, within 9 m station / 12 m lane / 3 m height. Both moving at least 4 m/s and outside respawn invulnerability. Excludes first 2 s.',
  hesitation: 'While unfinished and outside respawn invulnerability, forward station velocity below 4 m/s. Includes collisions, turns and intentional corrections.',
  route: 'Grounded on the named support, sampled at 10 Hz. A shortcut requires 0.3 s or more on a support ID containing short.',
  recovery: 'Detected invulnerability onset until shield expiry and grounded forward velocity of at least 9 m/s.',
  lostProgressRecovery: 'Detected respawn until the racer returns to their pre-respawn station at grounded forward velocity of at least 9 m/s.',
  bump: 'Count of emitted racer-bump events attributed by physics. It is not a count of all overlapping collider frames.',
  gates: SORTING_PORTALS.map(({ id, kind, x, z }) => ({ id, kind, x, z })),
};
