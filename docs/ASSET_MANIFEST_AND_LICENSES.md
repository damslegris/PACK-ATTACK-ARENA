# Asset Manifest & Licensing Audit — PACK ATTACK®

> Historical inventory. For Production 02 see the [current handoff](../ART_HANDOFF.md). The new `toolroom_02.glb`, mill transfers, lookup maps, indexed LODs and assembled factory are authored in this project. Their generators are in `blender/production02`, `scripts/build_field_lods.mjs` and `src/world/mill`. No new third-party artwork or reference plate is used as an in-game machine. For the earlier additions see [Pass 11](ART_PASS_11.md); the package lock records the actual current library versions.

Every runtime asset shipped in this project is documented as original or permissively open-source licensed, locally bundled, and free of external runtime requests. Creative reference images are transfer-controlled separately; see `AI_HANDOFF.md` and `references/README.md`.

---

## 1. Custom 3D Models (`assets/models/` · `1.9 MB` total · 11 `.glb` files)
**Origin**: 100 % original geometry authored from scratch via headless Blender 4.3 Python scripts (`blender/build_characters.py` & `blender/build_machinery.py`).  
**License**: Original First-Party Project Assets (CITEO / PACK ATTACK Competition Deliverable).

| File | Description | Key Materials / Rig Nodes |
|---|---|---|
| `char_01_can.glb` | `01 THE RECYCLERS` 330 mL crinkled/faceted aluminium can + pull-tab | `Mat_Body_Wrap`, `Mat_Alu_Top` |
| `char_02_pump.glb` | `02 THE RELOADERS` rounded-square refill dispenser + pump nozzle | `Mat_Body_Wrap`, `Mat_Pump_Collar`, `Mat_Pump_Head` |
| `char_03_bottle.glb` | `03 THE COMEBACKS` emerald returnable glass bottle + ceramic/wire swing-top | `Mat_Glass_Emerald`, `Mat_Body_Wrap`, `Mat_Ceramic`, `Mat_Rubber_Seal`, `Mat_Chrome_Wire` |
| `char_04_jar.glb` | `04 THE BULKERS` clear glass bulk jar + gold lid + **95 internal 3D legumes** | `Mat_Glass_Clear`, `Mat_Body_Wrap`, `Mat_Gold_Lid`, `Mat_Legume_A/B` |
| `char_05_yogurt.glb` | `05 THE NAKED PACKS` tapered individual pot + crinkled foil lid | `Mat_Body_Wrap`, `Mat_Plastic_Rim`, `Mat_Foil_Lid` |
| `char_06_xxl_bag.glb` | `06 THE BIG ONES` inflated flexible XXL pouch + serrated crimped seals | `Mat_Body_Wrap` |
| `accessories.glb` | 7 modular non-humanoid cosmetic accessories | `acc_horns`, `acc_cap`, `acc_headphones`, `acc_crown`, `acc_tophat`, `acc_ribbon`, `acc_wings` |
| `arch_tri_or_die.glb` | Monumental emerald stadium arch (`14 m × 7.8 m` clear opening) | `Mat_Arch_Emerald`, `Mat_Arch_Banner` |
| `robot_arm_sorter.glb` | Articulated yellow industrial sorting robot arm | `Pivot_Turret` &rarr; `Pivot_Shoulder` &rarr; `Pivot_Elbow` &rarr; `Gripper_Left/Right` |
| `fan_propeller.glb` | Giant 3-blade yellow industrial wind fan | `Pivot_Rotor` |
| `spinner_sweeper.glb` | 4-arm hazard-striped rotating sweeper | `Pivot_Rotor` |

---

## 2. Custom 2D Skins & Environment Textures (`assets/textures/` · `2.3 MB` total · 38 `.png` files)
**Origin**: 100 % original procedural artwork generated via `blender/generate_textures.py` (Python + Pillow).  
**License**: Original First-Party Project Assets.

- `assets/textures/skins/skin_01_0.png` .. `skin_06_3.png` (**24 files**, `1024×1024` sRGB PNG): 4 distinct skins per faction preserving official colors, numbers `01`–`06`, and CITEO emblems on both front and rear wraps.
- `assets/textures/env/*.png` (**14 files**): `arch_tri_or_die_banner.png`, `arch_finish_banner.png`, `wall_3r_mural.png`, `billboard_pack_attack.png`, `portal_bac_jaune.png`, `portal_reemploi.png`, `portal_optique.png`, `start_grid_deck.png`, `finish_checkered.png`, `concrete_track.png`, `concrete_wall.png`, `conveyor_belt.png`, `conveyor_reverse.png`, `boost_pad.png`, `hazard_stripes.png`, `sign_chevrons.png`.

---

## 3. Original Music & Material Sound Effects (`assets/audio/` · `1.4 MB` total · 20 `.mp3` files)
**Origin**: 100 % original synthesized audio generated via `blender/generate_audio.py` (NumPy/SciPy physical-modeling synthesis + `ffmpeg` encoding).  
**License**: Original First-Party Project Assets.

- **Music Loops (2)**: `music_menu.mp3` (124 BPM French-touch electro groove), `music_race.mp3` (134 BPM high-energy competition synth-breakbeat).
- **Material & Gameplay SFX (18)**: `impact_alu.mp3`, `impact_plastic.mp3`, `impact_glass.mp3`, `impact_foil_bag.mp3`, `jump.mp3`, `land.mp3`, `dash.mp3`, `boost_pad.mp3`, `sort_success.mp3`, `sort_wrong.mp3`, `checkpoint.mp3`, `respawn.mp3`, `countdown_beep.mp3`, `countdown_go.mp3`, `finish_fanfare.mp3`, `wind_descent.mp3`, `ui_hover.mp3`, `ui_click.mp3`.

---

## 4. Typography & Runtime Libraries

| Asset / Package | Path | License | License File Included |
|---|---|---|---|
| **Kanit** (`BlackItalic`, `ExtraBoldItalic`, `Bold`) | `assets/fonts/Kanit-*.ttf` | **SIL Open Font License 1.1** | `assets/fonts/Kanit-OFL.txt` |
| **Chakra Petch** (`Bold`, `BoldItalic`) | `assets/fonts/ChakraPetch-*.ttf` | **SIL Open Font License 1.1** | `assets/fonts/ChakraPetch-OFL.txt` |
| **Space Mono** (`Bold`) | `assets/fonts/SpaceMono-Bold.ttf` | **SIL Open Font License 1.1** | `assets/fonts/SpaceMono-OFL.txt` |
| **Three.js (`v0.174.0`)** | Bundled inside `runtime/pack-attack.bundle.js` | **MIT License** | Standard MIT notice in `package.json` |
| **CITEO Official Creative Bible** | `references/01.png` .. `07.png` | Official Competition Brief Material | Retained per brief rules |

## Production 03 addition

`assets/art/plant/aiguillages-03.webp` is an original screen-print atlas, **16 tiles, 2048 × 768**, drawn by [`blender/production03/wayfinding.py`](../blender/production03/wayfinding.py) with Pillow and the repository’s OFL fonts. The junctions, drums, inclined chain and dispatch vault are built from original parametric meshes in [`JunctionWorks.ts`](../src/world/mill/JunctionWorks.ts); no purchased or downloaded model, image or font was added. The official references and the Mac witness are design references, not game textures. The review JPEGs and film are captures of the local game, not new dependencies of the player.
