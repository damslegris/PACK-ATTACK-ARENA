# Export verification

> Historical verification of the original transfer, not of the current branch. Current clean-checkout and browser evidence: [Production 02](ART_HANDOFF.md).

## Provenance

- Source branch: `creative/starting-grid-trial`
- Exact exported commit: `40d325f6bb798a40f0c3007002cb345e0a020f85`
- Playable code checkpoint: `f162588` (`40d325f` only updates `PRODUCTION_STATUS.md`)
- Verification date: 2026-11-28, Europe/Zurich
- Source repository was read only. The export was built from `git archive` in a separate temporary directory.

## Build and source checks

- `npm ci`: passed using `package-lock.json`; 11 packages installed temporarily, then `node_modules` removed from the deliverable.
- `npm run compile`: passed. TypeScript type-check and esbuild bundle completed.
- `npm run test:race`: passed for seeds 2026–2031. Every seed produced 12 unique finishers and 84 checkpoint crossings; sorting, obstacles, drafting, recovery and finish-bypass protection were exercised.
- Runtime source, models, textures, fonts and audio contain no absolute `/Users/...` or `/home/user/...` dependency.
- Browser console/runtime errors during the final run: none.

`npm ci` reported one moderate advisory in the complete dependency tree at packaging time. The dependencies are not included in the archive; review current advisories before adopting or upgrading build tooling.

## Clean extracted-project browser verification

The project was served from the exported directory using the included loopback-only server and tested in a dedicated Chrome 158 session at `1920×1080` on the Apple M4 Pro/Metal ANGLE renderer.

Verified:

- Successful initialization from the local extracted project (`loadToReadyMs`: 1217 in the final run).
- Six factions, all 24 faction/skin combinations and all eight accessory choices.
- Character selection and race start.
- Twelve-racer grid: one player and eleven bots.
- Arrow-key movement plus ZQSD/WASD alternatives, jump, dash/boost, pause, restart.
- All 20 audio files decoded; race music source active.
- Dynamic obstacle hits, boost pads, checkpoints and sorting-gate events.
- Three accelerated complete browser races with results tables and replay.
- One continuous fully rendered race: official race time 78.883 s, 84.040 s wall time, 4,837 rendered race frames, 60.002 mean FPS, no frame over 33 ms in this run, player rank 3, seven player checkpoints.
- Results and replay transition.
- Six representative rendered course performance samples completed without browser errors.

The raw final browser report is `verification/browser-qa.json`; `verification/results.png` is the captured results screen. Performance measurements describe only this machine/browser run and are not a cross-device guarantee.

## Transfer-safe launch

```bash
cd PACK-ATTACK-ARENA-HANDOFF-40d325f
npm start
```

Open `http://127.0.0.1:8080`. The export's `scripts/serve.py` binds only to loopback to avoid exposing creative references on the local network. If port 8080 is occupied, run `python3 scripts/serve.py 8197` and open the printed loopback URL.

## Export-specific exclusions and compromises

No active runtime quality was intentionally reduced. Reference images were retained at their supplied resolution, and active runtime GLBs/textures/audio were neither downscaled nor recompressed.

Excluded:

- `.git` history and repository metadata.
- All `presentation/` captures, comparisons, videos and review archives, including the untracked in-progress PASS 10 evidence in the source checkout.
- `node_modules` and development caches.
- macOS `.DS_Store` files.
- Superseded, unreferenced runtime models: `arch_tri_or_die.glb`, `char_01_can.glb`, `start05_dispatch.glb`, `start05_hero_arch.glb`, `start05_left.glb`, `start06_arch.glb`.
- Superseded editable Blender sources under `blender/start05/` and `blender/start06/start06_arch.blend`.

Retained editable sources include the current hero can, active start arch, start robots and sorting banks, plus all general character, machinery, material, texture and audio generation scripts.

Missing reference: official `references/08.png` (character roster) was not available in the source or adjacent supplied reference set. This is explicitly documented rather than substituted.

## External-transfer review inventory

- `references/01.png`–`07.png` and `09.png`: official CITEO/PACK ATTACK creative-bible material; confirm authorization and confidentiality terms.
- `references/seedance-01.png`–`seedance-06.png` and `boost.png`: supplied visual references with redistribution rights not recorded in the repository; review before transfer.
- PACK ATTACK/CITEO brand names, logos, French copy and competition materials: confirm permitted recipient and purpose.
- Fonts: Kanit, Chakra Petch and Space Mono include SIL OFL license files in `assets/fonts/`.
- Three.js and build packages: package manifests/lockfile retained; review their standard open-source notices as part of the receiving environment's dependency process.
