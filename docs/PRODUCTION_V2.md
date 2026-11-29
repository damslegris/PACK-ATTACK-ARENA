# PACK ATTACK V2 · TRI OR DIE

## Launch

Run from the `pack-attack` directory.

```sh
python3 scripts/serve.py 8096
```

Open [the local game](http://127.0.0.1:8096/). The included browser bundle and game assets run offline. Chrome with WebGL 2 and hardware acceleration was used for verification. Arrow keys steer, Space jumps, Shift dashes, R restarts and Escape pauses. WASD and ZQSD remain available.

The baseline is Git commit `55af3783ffcb838939f950c492bc6a313cfffe15`, restored from the supplied archive. The V2 source and playable bundle are in the same repository. The bundled runtime SHA-256 is `7ae00a5c6c2fa038e827be26049ee1f7f97ee66f6fdc879ed3b56ae4494f4c18`. All seven official references are in [references](../references/).

## Production changes

- **Grille de départ.** A centered countdown view holds all 12 competitors. The curved steel gate has its wordmark printed on the face, clearance across the entire deck and an illuminated underside. A low transfer truss and raised dispatch pavilion frame the grid. The painted start boxes match the actual spawn positions.
- **Usine de tri.** Connected canopy structures, a feed conveyor, material hoppers and an inspection gallery give the sorting zone a production flow. The three sorting lanes retain their behavior and gain a shared station header. The animated jaw follows the physics target through reach, sweep and dip. A separate geometry probe measured less than 1.7 cm of jaw-midpoint error over 3,606 sampled poses.
- **Ascension, descente et arrivée.** Cable towers mark the lift, a summit gate marks the crest and a latticed transfer bridge frames the descent. Water-recovery tanks and a filter hall give the descent a recognizable midground. The finish gate is labeled ARRIVÉE from the race camera.
- **Emballages.** The six Blender models and 24 print wraps were rebuilt or refined. Changes include the aluminium rim and pull tab, pump profile, swing-top glass closure, glass jar and legumes, peeled foil and folds on the XXL pouch. All six faction identities, skins and cosmetic attachment points are preserved. Physics sizes are shared as before.
- **Rendu et interface.** Neutral tone mapping, a warmer daylight key, subtler pavement seams and distinct responses for painted metal, glass, paper and foil sharpen the separation between surfaces. The race HUD retains the existing layout and refreshes standings when the order changes. The old disk limit has been removed from the size audit.

The production sources are [the Blender scripts](../blender/), [the stage geometry](../src/world/) and [the runtime renderer](../src/core/Engine.ts). See [asset provenance](ASSET_MANIFEST_AND_LICENSES.md) for the original fonts, audio and graphics. The V2 meshes, signage and textures are generated locally using those sources.

## Gallery

Pairs use the same game, race seed and corresponding track sections. The chase framing and robot behavior change in V2, so exact racer positions and moments can differ. The roster and skin images use the game’s existing staging controls with the same assets that play in the race. Individual PNGs were captured directly from Chrome at 1920 × 1080. The paired JPGs only resize and label those frames.

| Scene | Paired comparison | V2 render |
|---|---|---|
| Six factions | [Before / after](../presentation/v2/comparisons/03-roster.jpg) | [Roster](../presentation/v2/after/03-roster.png) · [Three-quarter](../presentation/v2/after/12-roster-three-quarter.png) · [24 skins](../presentation/v2/after/04-skins.png) |
| Starting grid | [Before / after](../presentation/v2/comparisons/05-grid.jpg) | [Countdown hero](../presentation/v2/after/05-grid.png) |
| Chase view | [Before / after](../presentation/v2/comparisons/06-chase.jpg) | [Live race camera](../presentation/v2/after/06-chase.png) |
| Sorting factory | [Before / after](../presentation/v2/comparisons/07-sorting.jpg) | [Factory](../presentation/v2/after/07-sorting.png) · [Sorting choices](../presentation/v2/after/14-sorting-choices.png) |
| Ascent | [Before / after](../presentation/v2/comparisons/08-ascent.jpg) | [Ascent](../presentation/v2/after/08-ascent.png) · [Summit](../presentation/v2/after/15-summit.png) |
| Downhill | [Before / after](../presentation/v2/comparisons/09-downhill.jpg) | [Downhill sprint](../presentation/v2/after/16-downhill-sprint.png) |
| Finish | [Before / after](../presentation/v2/comparisons/10-finish.jpg) | [Finish](../presentation/v2/after/10-finish.png) · [Results](../presentation/v2/after/11-results.png) |

The original captures are in [before](../presentation/v2/before/) and [after](../presentation/v2/after/).

## Gameplay verification

- Browser input passed for title → garage → countdown, faction/skin/accessory selection, forward movement, jump, dash, pause and resume, restart, and replay. All 20 audio files decoded and a race music source was running. Listening quality was outside this test.
- Six 120 Hz accelerated races covered all six player factions. All 72 racers finished with unique ranks and seven checkpoints each. The last finisher took 119.58–163.92 seconds across the six races.
- Separate physics checks confirmed incorrect glass sorting feedback and checkpoint respawn. A forward-only input reached Z −185.14 and was unable to progress through the conveyor hurdle. Steering and obstacle timing remain necessary.
- Three accelerated browser runs reached the normal results screen with 12 ranks. The automated player finished in each run. Robot impacts, boosts, sorting and checkpoints occurred during traversal.
- Source verification used `npm run compile`, `npm run test:race` and `git diff --check`.

For development, restore the lockfile dependencies with `npm ci`. To reproduce the browser run, launch Chrome headless in a dedicated temporary profile with one tab and local remote debugging on port 9227. From the running game directory:

```sh
PACK_GAME_URL=http://127.0.0.1:8096/ PACK_FULL_RACE=1 \
  node scripts/browser_driver.mjs scripts/test_browser.mjs /tmp/pack-attack-qa
```

## Performance

Chrome 158 headless with hardware-accelerated ANGLE Metal on an Apple M4 Pro (24 GB). The full run used High at a 1920 × 1080 drawing buffer with device pixel ratio 1. This was a real-time, fully rendered race with an automated player, 11 opponents, HUD, particles, dynamic machinery and audio.

| Capture | Average FPS | P95 frame interval | Average draw calls | Mean CPU update + submission |
|---|---:|---:|---:|---:|
| Opening, High | 60.0 | 16.7 ms | 1,680 | 5.18 ms |
| Sorting factory, High | 60.0 | 16.7 ms | 525 | 2.35 ms |
| Descent, High | 60.0 | 16.8 ms | 239 | 2.40 ms |
| Sorting factory, Medium | 60.0 | 16.7 ms | 524 | 2.32 ms |

The continuous run recorded 7,832 frame intervals at 60.0 FPS mean, 16.7 ms P95 and 16.8 ms P99. It crossed all seven checkpoints and reached results, with 128.81 seconds on the race clock. The run peaked at 1,795 draw calls and 847,910 submitted triangles. The extra transmission pass for nearby glass is reflected in the opening counts and can be more expensive on other hardware. Local cache-disabled initialization was detected at 472 ms in this session. Frame intervals and JavaScript/submission timing are browser measurements. GPU execution time and memory consumption were outside the measurement. [Full browser QA JSON](../presentation/v2/after/browser-qa.json)

## Independent creative review

**Final 7/10, baseline 6/10.** An independent reviewer compared the seven reference boards with the paired browser captures and reviewed the last art pass. The reviewer cited the full 12-racer grid, the connected sorting line, more clearly manufactured character silhouettes, and the visible course through the descent as concrete improvements. Dark front-facing bottle glass, simplified distant architecture and less resolved environmental surface depth remain the main visual gaps. The production brief’s 8/10 professional-demo threshold remains unmet.

No human playtest or cross-browser performance study was conducted.
