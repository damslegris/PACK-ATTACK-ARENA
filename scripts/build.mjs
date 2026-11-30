import * as esbuild from 'esbuild';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const production = '10';
const bundlePath = 'runtime/pack-attack.bundle.js';
const manifestPath = 'runtime/build.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

async function filesUnder(dir, include) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const file = `${dir}/${entry.name}`;
    if (entry.isDirectory()) result.push(...await filesUnder(file, include));
    else if (entry.isFile() && include.test(file)) result.push(file);
  }
  return result.sort();
}

// Identify executable *source*, not the later commit that publishes its own
// binary. Keep clean shallow clones and Git archives byte-reproducible. Never
// label modified or unversioned inputs with an unrelated clean Git revision.
const configs = ['scripts/build.mjs', 'package-lock.json', 'package.json', 'tsconfig.json'];
const inputs = [...configs, ...await filesUnder('src', /\.ts$/)].sort();
const inputHashes = await Promise.all(inputs.map(async f => `${f}\0${sha(await readFile(f))}\n`));
const sourceDigest = sha(inputHashes.join(''));
async function sourceRevision() {
  let previous;
  try { previous = JSON.parse(await readFile(manifestPath, 'utf8')); }
  catch (e) { if (e.code !== 'ENOENT') throw e; }
  if (previous?.sourceDigest === sourceDigest && /^[0-9a-f]{40}$/.test(previous.sourceRevision)) return previous.sourceRevision;
  const git = (...args) => execFileSync('git', args, { encoding:'utf8', stdio:['ignore','pipe','ignore'] }).trim();
  try {
    if (!git('status','--porcelain','--','src',...configs)) {
      const commit = git('log','-1','--format=%H','--','src',...configs);
      if (/^[0-9a-f]{40}$/.test(commit)) return commit;
    }
  } catch { /* Git isn't required in a source archive. */ }
  return `local-${sourceDigest.slice(0,12)}`;
}
const build = { production, sourceRevision: await sourceRevision() };
console.log('[PACK ATTACK BUILD] Type-checking TypeScript...');
execFileSync(process.execPath, [createRequire(import.meta.url).resolve('typescript/bin/tsc'), '--noEmit'], { stdio:'inherit' });
console.log(`[PACK ATTACK BUILD] Production ${production}, source ${build.sourceRevision}`);
await esbuild.build({
  entryPoints:['src/main.ts'], bundle:true, outfile:bundlePath, format:'iife', target:['es2022'],
  sourcemap:false, minify:true, legalComments:'inline', define:{ __PACK_BUILD__:JSON.stringify(build) },
});

const bundleHash = sha(await readFile(bundlePath));
const integrity = 'sha256-' + Buffer.from(bundleHash, 'hex').toString('base64');
const tag = /(<script id="pack-runtime" )src="[^"]*"(?: integrity="[^"]*")?/g;
const html = await readFile('index.html','utf8');
if ([...html.matchAll(tag)].length !== 1) throw Error('Expected one marked runtime in index.html');
await writeFile('index.html', html.replace(tag, `$1src="./${bundlePath}?v=${bundleHash.slice(0,16)}" integrity="${integrity}"`));

// Include even the retained legacy art: this is a delivery inventory, not a
// claim that every model is loaded in one race. Exclude OS files and reviews.
const paths = ['index.html', bundlePath, ...await filesUnder('styles', /\.css$/),
  ...await filesUnder('assets', /\.(glb|bin|webp|png|mp3|ttf)$/)].sort();
const files = Object.fromEntries(await Promise.all(paths.map(async f => [f, sha(await readFile(f))])));
await writeFile(manifestPath, JSON.stringify({ ...build, sourceDigest, bundlePath, files }, null, 2)+'\n');
console.log(`[PACK ATTACK BUILD] ${paths.length} files fingerprinted; bundle ${bundleHash}`);
