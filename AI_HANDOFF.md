# PACK ATTACK — External AI Art Direction Handoff

> **Historical import handoff.** For the active production, use [ART_HANDOFF.md](ART_HANDOFF.md) and [AGENTS.md](AGENTS.md). The original transfer limit and offline archive policy below no longer apply.

## Assignment and source

This is a development-ready, self-contained export of **PACK ATTACK® — ARENA 01: TRI OR DIE**, a French-language, third-person 3D arcade obstacle race created for CITEO. The receiving AI's primary assignment is **art direction and visual production**: improve the environment, architecture, modeling, materials, lighting, spatial composition and overall production quality. Do not rebuild the game from scratch or replace working gameplay systems without a demonstrated need.

- Source repository branch: `creative/starting-grid-trial`
- Exported commit: `40d325f6bb798a40f0c3007002cb345e0a020f85`
- Verified playable code checkpoint contained by that commit: `f162588`
- Export date: 2026-11-28 (Europe/Zurich)
- Runtime: TypeScript + Three.js/WebGL 2, playable in a browser from a local HTTP server

Commit `40d325f` changes only `PRODUCTION_STATUS.md` relative to `f162588`; the playable code is identical. The original repository had ongoing, untracked PASS 10 review evidence. It was not copied or modified.

## Concept

Twelve packaging characters race continuously through the monumental industrial arena **TRI OR DIE**. The course teaches reduce/reuse/recycle behavior through speed, route choice and seven sorting gates, never through a stationary sorting minigame. Packaging is the character: expression comes from authentic industrial silhouettes, materials, graphics and physics-driven motion rather than faces or humanoid anatomy.

The visual identity is **ELECTRIC EMERALD**: electric yellow `#F4FF00`, emerald green `#00B878`, carbon black `#101010`, industrial white `#EBECE6`, concrete grey `#D9D9D6`, vivid faction colors, bold French sports typography and clear CITEO/3R communication. The intended feeling is a compact, interconnected, credible industrial sports venue—not disconnected props placed beside a track.

## Six factions and 24 skins

Each faction has four selectable skins. Faction geometry, color, material behavior and correct sorting route are defined in `src/config/brand.ts`.

| ID | Faction | Hero package | Color | Correct route |
|---|---|---|---|---|
| 01 | THE RECYCLERS | Conventional 330 mL aluminium can | Electric yellow | BAC JAUNE |
| 02 | THE RELOADERS | Refillable pump bottle | Electric blue | RÉEMPLOI |
| 03 | THE COMEBACKS | Returnable glass bottle | Emerald | RÉEMPLOI |
| 04 | THE BULKERS | Reusable glass bulk jar | Orange | RÉEMPLOI |
| 05 | THE NAKED PACKS | Individual pot without over-packaging | Pink | BAC JAUNE |
| 06 | THE BIG ONES | Large flexible pouch | Violet | BAC JAUNE |

`assets/textures/skins/` contains the 24 active skin maps. The current can uses `char_01_can_hero08.glb` and `skin_01_hero08.png` for its first skin. `assets/models/accessories.glb` contains seven optional non-humanoid accessories plus the `none` selection, for eight choices in the UI.

## Creative bible and visual targets

The `references/` directory is the authoritative visual input:

- `01.png` through `07.png`: official PACK ATTACK creative bible.
- `09.png`: starting-grid hero reference and the most important production-quality target.
- `seedance-01.png` through `seedance-06.png`: gameplay/environment references emphasizing dense, playable industrial machinery and spatial depth.
- `boost.png`: boost/gameplay reference.
- `08.png`: **not supplied and therefore missing**. No substitute has been invented. See `references/README.md`.

Work reference-first. Compare proposed changes from the real gameplay camera and at gameplay scale. Beauty renders are useful only as secondary evidence; reference fidelity must survive the player view.

## Current production state

PASS 10 is a coherent playable course on `creative/starting-grid-trial`; it is intentionally not merged to `main`. The current arena is a folded, station-based course with alternative travel distances, moving platforms, transverse cargo, elevated routes, seven physical sorting gates, dynamic obstacles, topology-aware bots, checkpoints, results and replay.

Recorded verification for the selected checkpoint includes six deterministic physics seeds with all 12 racers finishing, 84 checkpoint crossings per seed, 42 faction/gate outcomes, obstacle jump/collision, drafting, checkpoint recovery and bypass rejection. A final rendered Chrome run reached results in 78.88 seconds and covered 24 skins, eight accessory choices, input, audio, results and replay. This export is independently rechecked; see `EXPORT_VERIFICATION.md` for what was and was not reproduced during packaging.

Known product questions remain: human race-duration tuning, AI default difficulty, side-gallery readability versus the shuttle/lift route, and readability of the central sprint jump.

## Architecture

The runtime is deliberately compact and local:

- `src/main.ts`: bootstrap and diagnostic telemetry (`window.__PACK_ATTACK__`).
- `src/config/`: factions, protected physics constants and the complete course/hazard data.
- `src/core/`: Three.js renderer, asset loading and Web Audio.
- `src/world/TriOrDieBuilder.ts`: environment geometry, materials, animated machinery and lighting-facing scene construction.
- `src/environment/`: starting-grid asset/material integration.
- `src/physics/ArenaPhysics.ts`: fixed-step movement, collisions, obstacles, gates, checkpoints and finish ordering.
- `src/entities/`: racer visuals, controls, competitive bots and topology-aware navigation.
- `src/camera/ArcadeCamera.ts`: third-person gameplay framing and dynamic FOV.
- `src/race/RaceManager.ts`: 12-racer lifecycle, event feedback, results and replay flow.
- `src/ui/UIManager.ts`: French menus, character selection, HUD, pause, results and replay.
- `src/vfx/ParticleSystem.ts`: pooled impact, boost and finish effects.
- `assets/`: all active runtime models, textures, fonts and audio.
- `runtime/pack-attack.bundle.js`: prebuilt offline bundle for dependency-free launch.
- `blender/`: reproducible asset-generation scripts plus the most relevant editable `.blend` sources retained within the transfer budget.
- `scripts/`: build, server, browser QA, race tests and useful capture/measurement tools.

## Rendering pipeline

The renderer uses Three.js WebGL 2 with sRGB output, ACES filmic tone mapping, PBR materials, PMREM environment reflections, PCF soft shadows and a gameplay-following directional shadow region. Static course geometry is batched where practical. Environment materials and texture registration live primarily in `src/world/IndustrialMaterials.ts`, `src/environment/startingGridMaterials.ts`, `src/core/Engine.ts`, `src/core/AssetLoader.ts` and `src/world/TriOrDieBuilder.ts`.

The current pipeline is real-time browser rendering, not a Cycles render. Preserve WebGL performance and validate changes in a normal gameplay run. Do not judge a replacement asset only from Blender or a still image.

## Asset-production pipeline

- `blender/generate_textures.py`: generates faction skins and environment graphics using Python/Pillow.
- `blender/build_characters.py`: generates the six packaging characters and accessories in Blender.
- `blender/build_machinery.py` and `blender/build_descent_receiving.py`: generate reusable machinery/environment models.
- `blender/start06/build_reference_banks.py`: source for the active sorting terraces.
- `blender/start08/build_start_arch.py` and `build_hero_robots.py`: sources for the active start arch and starting-grid robots.
- `blender/start08/build_hero_can.py`: source for the current conventional aluminium can.
- `blender/generate_industrial_materials.py` and `generate_daylight.py`: environment material/lighting helpers.
- `blender/generate_audio.py`: regenerates synthesized music and sound effects; requires NumPy/SciPy and FFmpeg.

GLB node names are runtime contracts. Preserve names used by `AssetLoader.ts`, `Racer.ts` and `TriOrDieBuilder.ts`, especially accessory nodes, `Mat_Body_Wrap`, robot arm pivots and rotor pivots. Preserve glTF texture orientation (`flipY = false`) and the established forward direction/UV contract described in `docs/TECHNICAL_ARCHITECTURE.md`.

## Launch and build

Immediate launch requires Python 3 but no package installation:

```bash
cd PACK-ATTACK-ARENA-HANDOFF-40d325f
npm start
# equivalent: python3 scripts/serve.py 8080
```

Open `http://127.0.0.1:8080` (or the address printed by the server) in a WebGL 2 browser. Do not open `index.html` with a `file://` URL because browsers restrict GLB, texture and audio loading.

To install locked build dependencies and rebuild the TypeScript bundle:

```bash
npm ci
npm run compile
```

Useful checks:

```bash
npm run test:race
npm run audit:size
```

The final archive intentionally excludes `node_modules`; it is reproducible from `package-lock.json`. Blender 4.3 is the documented DCC baseline for regeneration scripts.

## Existing gameplay systems

- One human and eleven seeded competitive bots with five driving profiles.
- Continuous nine-section race, fixed-step physics, alternative routes and checkpoint/bypass validation.
- Moving platforms, conveyor flow, transverse cargo, rotating sweepers, rollers, robot arms, fans, barriers and boost pads.
- Seven sorting gates distributed across the course, with faction-specific correct-route logic.
- Jump, dash/boost energy, portal Super Boost, drafting, collisions, recovery and live rankings.
- Character/skin/accessory selection, French menus and HUD, audio mixer, pause, results and replay.
- Arrow-key-first movement with AZERTY/QWERTY alternatives; Space jumps; Shift/E boosts.

## Protected creative and gameplay rules — non-negotiable

1. Keep exactly twelve competitors: one human and eleven bots.
2. Keep six packaging factions and exactly twenty-four skins.
3. Never add eyes, mouths, faces, arms, legs or humanoid limbs. Packaging itself is the character.
4. THE RECYCLERS hero remains a conventional cylindrical aluminium can without permanent deformation.
5. Keep the seven faction-specific sorting gates and their current positions/continuous racing role unless a separately approved gameplay change explicitly says otherwise.
6. Preserve correct-route rewards and the existing incorrect-route velocity multiplier of `0.68` (a 32% speed penalty) in `ArenaPhysics.ts`.
7. Preserve continuous obstacle racing. Do not introduce manual object manipulation, stationary sorting tasks or additional interaction controls.
8. Arrow keys remain the primary movement controls. Preserve existing jump and boost mechanics.
9. Preserve the French-language player experience.
10. Preserve the ELECTRIC EMERALD graphic identity and CITEO/3R meaning.

Visual work may improve readability and integrate machinery into playable architecture, but collider, route, checkpoint, gate and bot contracts must remain stable unless a gameplay change is explicitly commissioned and regression-tested.

## Artistic diagnosis and lessons learned

Previous passes established the following:

- Increasing polygon counts does not automatically improve artistic quality.
- The Cycles-versus-Three.js comparison showed that asset quality and spatial design—not merely the real-time renderer—remain major bottlenecks.
- Reference-first reconstruction produced better results than generic artistic polish.
- Industrial machinery must form the actual playable environment, not decorate empty track edges.
- Architecture must feel compact, interconnected and deliberately designed.
- Materials need stronger physical differentiation: aluminium, painted steel, rubber, glass, concrete, emissive signage and moving belts should not read as one generic surface family.
- Camera framing and environmental scale strongly influence perceived quality.
- Repeated incremental polish passes produced insufficient artistic progression. Prefer coherent structural redesigns tied to references and gameplay-camera comparisons.

## Major artistic priorities

In order of importance:

1. **Environment design:** turn every race situation into a legible industrial process and memorable place.
2. **Architectural sophistication:** create layered, load-bearing, connected structures with convincing circulation, service access and enclosure.
3. **Modeling quality:** improve silhouette, joints, supports, fasteners, thickness, edge treatment and believable construction scale.
4. **Material quality:** create clearly differentiated physical responses with disciplined texel density, roughness, normals and controlled wear.
5. **Lighting:** shape depth and hierarchy while preserving race readability, faction color and French signage.
6. **Environmental depth:** strengthen foreground/midground/background relationships from the gameplay camera.
7. **Industrial credibility:** machinery must appear functional, safely integrated and structurally plausible.
8. **Reference fidelity:** target `references/09.png` and the Seedance gameplay images, not a generic sci-fi factory aesthetic.

For every major visual change, capture the same gameplay-camera viewpoint before and after, compare it with the relevant reference, run a complete race, and verify sorting gates, obstacle collisions, bots, audio, results and replay.

## Licensing and external-transfer review

The runtime asset manifest identifies project-authored models, textures and synthesized audio; bundled fonts are under the SIL Open Font License, and Three.js/build dependencies are covered by their package licenses. Before external transfer, a human should still review:

- Official CITEO/PACK ATTACK creative-bible images `01.png`–`07.png` and `09.png`.
- The six Seedance reference captures and `boost.png`, whose redistribution rights are not established in this repository.
- PACK ATTACK and CITEO names, logos, copy and competition materials.

Treat the entire `references/` directory as confidential creative-reference material until that review is complete. No external upload is required by this handoff.

## Export-specific omissions

To meet the strict transfer limit without reducing active runtime quality, the export removes Git history, all presentation/capture/video archives, development caches, reinstallable dependencies and clearly superseded start-grid assets. Removed editable/legacy items are listed in `EXPORT_VERIFICATION.md`. No active runtime model, texture, font, audio file, source module, gameplay system or prebuilt bundle was intentionally removed.
