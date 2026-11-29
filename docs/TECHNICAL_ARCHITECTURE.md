# Technical Architecture — PACK ATTACK® (TRI OR DIE)

> Initial production archive. For V2 implementation and measurements, see [Production V2](PRODUCTION_V2.md).

## 1. High-Level Stack & Self-Contained Runtime Strategy

- **Language & Rendering**: Strict TypeScript (`ES2022`) + **Three.js (`v0.174`)** WebGL 2.0 PBR pipeline (`ACESFilmicToneMapping`, `SRGBColorSpace`, procedural `PMREMGenerator` sunny stadium reflections, dynamic follow-target `PCFSoftShadowMap`).
- **Build & Snapshot Persistence**: Bundled via `scripts/build.mjs` (`tsc --noEmit` + `esbuild`) into `runtime/pack-attack.bundle.js` (zero external CDN URLs). Placed in `runtime/` so the complete playable game runs immediately from a local static HTTP server without `node_modules`.
- **3D & Audio Content Authoring**:
  - `blender/generate_textures.py` — Deterministic Python/Pillow procedural vector/raster compositor generating all 24 `1024×1024` character skins and 14 industrial/CITEO signage & surface textures.
  - `blender/build_characters.py` & `blender/build_machinery.py` — Headless **Blender 4.3** geometry & UV authoring scripts exporting all 11 `.glb` assets into `assets/models/`.
  - `blender/generate_audio.py` — NumPy/SciPy physical-modeling audio synthesizer + `ffmpeg` MP3 encoder generating 20 cohesive music loops and material-specific sound effects in `assets/audio/`.

---

## 2. Module Breakdown (`src/`)

```text
src/
├── config/
│   ├── brand.ts            # 6 Factions, 24 skin labels, 8 accessories, CITEO rules & AI templates
│   ├── physicsConfig.ts    # Tuned arcade velocity, jump, dash, slope & substep constants
│   └── courseData.ts       # Single source of truth for all 9 sections (-1335m), portals & hazards
├── core/
│   ├── AssetLoader.ts      # GLTFLoader + TextureLoader with glTF UV convention (flipY = false)
│   ├── AudioManager.ts     # Web Audio API mixer (Master/Music/SFX/Mute + dynamic speed wind)
│   └── Engine.ts           # WebGLRenderer, ACESFilmic, PMREM env, quality presets & sun shadow snap
├── physics/
│   └── ArenaPhysics.ts     # 60Hz (2x 120Hz substeps) deterministic 3D course, hazard & portal solver
├── entities/
│   ├── Racer.ts            # GLB cloner, dynamic skin/accessory binder & non-humanoid spring animator
│   ├── PlayerController.ts # Arrows / ZQSD / WASD + Space + Shift + Mouse camera input handler
│   └── BotAI.ts            # 5-profile seeded AI brain with dynamic Sweeper/Pusher/Platform/Portal awareness
├── camera/
│   └── ArcadeCamera.ts     # Slope-adaptive 3rd-person camera, uncropped start framing & dynamic FOV
├── vfx/
│   └── ParticleSystem.ts   # Zero-GC pooled burst cubes & shockwave rings for boosts/impacts/finish
├── world/
│   └── TriOrDieBuilder.ts  # Merged-geometry track builder, animated machinery & CITEO sorting halls
├── ui/
│   └── UIManager.ts        # French Title, 3D Garage, Reference 06 HUD, Pause/Options & Official Results
├── race/
│   └── RaceManager.ts      # 15-stage race lifecycle, 12-racer grid & real-engine showcase hooks
└── main.ts                 # Bootstrapping & window.__PACK_ATTACK__ telemetry interface
```

---

## 3. Physics, Collision &Blender-to-WebGL Asset Contracts

1. **Deterministic 120 Hz Sub-Stepped Solver (`ArenaPhysics.ts`)**:
   - Runs at a fixed `60 Hz` outer tick split into **`2 × 120 Hz` sub-steps** (`dt = 1/120 s`), eliminating tunneling on high-speed `25.8 m/s` dashes and downhill chutes.
   - Smooth downhill ground-adhesion (`groundSnapDistance = 0.42 m`) across the 3-stage bottom flare (`15.6°` &rarr; `8.5°` &rarr; `2.9°` &rarr; `0°`) prevents high-speed ramp bounce.
   - Soft elastic racer-to-racer cylinder separation (`radius = 0.52 m`, `restitution = 1.45`) delivers lively arcade bumps without trapping or wedging bots against guardrails.
2. **Blender `.glb` UV & Hierarchy Contracts**:
   - Character wraps (`Mat_Body_Wrap`) use cylindrical UVs where `u = 0.25` is Front (`+Z` local) and `u = 0.75` is Rear (`-Z` local). `Racer.ts` rotates the model `Math.PI` inside `animPivot` so Front faces `-Z` down-course while Rear faces `+Z` gameplay camera, with `flipY = false` and `SRGBColorSpace` on all glTF textures.
   - Hierarchical machinery (`robot_arm_sorter.glb`, `fan_propeller.glb`, `spinner_sweeper.glb`) is exported with `export_apply = False` so `TriOrDieBuilder.ts` drives `Pivot_Turret`, `Pivot_Shoulder`, `Pivot_Elbow`, `Gripper_Left/Right`, and `Pivot_Rotor` in exact mathematical lockstep with `ArenaPhysics.ts`.
3. **Static Geometry Batching**:
   - All per-segment tubular safety guardrails and concrete support piers are merged at load time via `BufferGeometryUtils.mergeGeometries`, cutting static draw calls by `>650` while preserving per-segment frustum culling.
