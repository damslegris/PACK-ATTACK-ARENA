import * as esbuild from 'esbuild';
import { execSync } from 'node:child_process';

console.log('[PACK ATTACK BUILD] Type-checking TypeScript...');
execSync('npx tsc --noEmit', { stdio: 'inherit' });

console.log('[PACK ATTACK BUILD] Bundling self-contained runtime to runtime/pack-attack.bundle.js...');
await esbuild.build({
  entryPoints: ['src/main.ts'],
  bundle: true,
  outfile: 'runtime/pack-attack.bundle.js',
  format: 'iife',
  target: ['es2022'],
  sourcemap: false,
  minify: true,
  legalComments: 'inline',
});
console.log('[PACK ATTACK BUILD] Build complete.');
