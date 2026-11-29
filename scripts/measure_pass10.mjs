import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('..', import.meta.url));
const { values } = parseArgs({ options: {
  source: { type: 'string', default: root },
  label: { type: 'string', default: 'working-tree' },
  out: { type: 'string', default: 'presentation/pass10/competition-candidate.json' },
  seeds: { type: 'string', default: '2026,2027,2028,2029,2030,2031' },
  skills: { type: 'string', default: 'novice,club,expert' },
  record: { type: 'string' },
  replay: { type: 'string' },
} });
const source = resolve(values.source);
const split = (list) => list.split(',').map(x => x.trim());
const seeds = split(values.seeds).map(Number);
const skills = split(values.skills);
if (seeds.some(seed => !Number.isSafeInteger(seed)) ||
    skills.some(skill => !['novice', 'club', 'expert'].includes(skill))) throw Error('Invalid seeds or skills');
if (values.record && values.replay) throw Error('Use either --record or --replay');

const { outputFiles } = await build({
  entryPoints: [join(root, 'scripts/pass10-competition.ts')],
  bundle: true, write: false, platform: 'node', format: 'esm',
  plugins: [{
    name: 'revision-under-test',
    setup(builder) {
      builder.onResolve({ filter: /^course-source\// }, args => {
        const path = join(source, 'src', args.path.slice('course-source/'.length) + '.ts');
        if (args.path.endsWith('/courseSpace') && !existsSync(path)) return { path, namespace: 'straight-course' };
        return { path };
      });
      builder.onLoad({ filter: /./, namespace: 'straight-course' }, () => ({
        contents: 'export const courseStationScale = () => 1;',
      }));
    },
  }],
});
const { runScenario, summarize, definitions } = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`
);
const scenarios = seeds.flatMap((seed, index) => skills.map(skill => ({ seed, skill, faction: index % 6 })));
const replay = values.replay ? JSON.parse(await readFile(values.replay, 'utf8')) : null;
const results = [];
let recording;
for (const scenario of replay ? [replay.scenario] : scenarios) {
  const shouldRecord = Boolean(values.record && scenario.seed === seeds[0] && scenario.skill === 'expert');
  const run = runScenario(scenario, shouldRecord, replay ?? undefined);
  if (run.recording) recording = run.recording;
  results.push(run.result);
  const { finishers, playerRank, playerFinishSeconds, playerNearSeconds, overtakesOnPlayer, details } = run.result;
  console.log(JSON.stringify({
    ...scenario, finishers, playerRank, playerFinishSeconds, playerNearSeconds, overtakesOnPlayer,
    unfinished: details.filter(r => r.finishSeconds === null).map(r => [
      r.callsign, r.finalStation, r.checkpointIndex, r.events.DETECTED_RESPAWN ?? 0,
    ]),
  }));
}
if (values.record && !recording) throw Error('Recording requires an expert scenario');
const output = {
  revision: values.label,
  controller: 'Three fixed terrain-aware automated player inputs. Shared course and physics, independent of BotBrain.',
  definitions, summary: summarize(results), results,
};
await mkdir(dirname(resolve(values.out)), { recursive: true });
await writeFile(values.out, JSON.stringify(output) + '\n');
if (values.record) {
  await mkdir(dirname(resolve(values.record)), { recursive: true });
  await writeFile(values.record, JSON.stringify(recording) + '\n');
}
