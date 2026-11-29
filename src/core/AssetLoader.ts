import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ACCESSORIES, FACTIONS } from '../config/brand';
import { loadFieldIndices } from './FieldDetail';
import { INDUSTRIAL_TEXTURE_FILES } from '../world/IndustrialMaterials';

export interface LoadedAssets {
  characterTemplates: Map<string, THREE.Group>;
  accessoryTemplates: Map<string, THREE.Object3D>;
  robotArmTemplate: THREE.Group;
  fanTemplate: THREE.Group;
  startingGrid: { banks: THREE.Group; arch: THREE.Group; robots: THREE.Group };
  cyclone: THREE.Group;
  baler: THREE.Group;
  descentReceiver: THREE.Group;
  descentGranulator: THREE.Group;
  sweeperTemplate: THREE.Group;
  industrialKit: Map<string, THREE.Object3D>;
  skinTextures: Map<string, THREE.Texture>; // key: `${id}_${skinIdx}`
  envTextures: Map<string, THREE.Texture>;
}

const KIT_NODE_NAMES = [
  'Kit_Crate_Yellow',
  'Kit_Crate_Emerald',
  'Kit_Pipe_Cluster',
  'Kit_Floodlight_Mast',
  'Kit_Speaker_Mast',
  'Kit_Conveyor_End',
  'Kit_Curved_Viaduct_Arch',
] as const;

export class AssetLoader {
  private gltfLoader = new GLTFLoader();
  private texLoader = new THREE.TextureLoader();

  public async loadAll(onProgress?: (pct: number, label: string) => void): Promise<LoadedAssets> {
    const characterTemplates = new Map<string, THREE.Group>();
    const accessoryTemplates = new Map<string, THREE.Object3D>();
    const industrialKit = new Map<string, THREE.Object3D>();
    const skinTextures = new Map<string, THREE.Texture>();
    const envTextures = new Map<string, THREE.Texture>();

    const envFiles: Array<{ key: string; file: string; linear?: boolean; clampV?: boolean }> = [
      ...INDUSTRIAL_TEXTURE_FILES,
      { key: 'start07_bounce_grid', file: 'assets/textures/env/start07-bounce-grid.png', clampV: true },
      { key: 'start07_bounce_ramp', file: 'assets/textures/env/start07-bounce-ramp.png', clampV: true },
      { key: 'concrete_track_norm', file: 'assets/textures/env/concrete_track_norm.png', linear: true },
      { key: 'concrete_track_rough', file: 'assets/textures/env/concrete_track_rough.png', linear: true },
      { key: 'concrete_wall', file: 'assets/textures/env/concrete_wall.png' },
      { key: 'concrete_wall_norm', file: 'assets/textures/env/concrete_wall_norm.png', linear: true },
      { key: 'window_industrial_glow', file: 'assets/textures/env/window_industrial_glow.png' },
      { key: 'foil_crinkle_norm', file: 'assets/textures/env/foil_crinkle_norm.png', linear: true },
      { key: 'sweeper_zone_decal', file: 'assets/textures/env/sweeper_zone_decal.png' },
      { key: 'sky_atmosphere', file: 'assets/art/plant/valley-dome.webp', clampV: true },
      { key: 'plant_atlas', file: 'assets/art/plant/enamel-atlas.webp', clampV: true },
      { key: 'parcel_stock', file: 'assets/art/plant/parcel-stock.webp' },
      { key: 'finish_checkered', file: 'assets/textures/env/finish_checkered.png' },
      { key: 'conveyor_belt', file: 'assets/art/plant/rollers-drive.webp' },
      { key: 'conveyor_belt_norm', file: 'assets/art/plant/rollers-normal.png', linear: true },
      { key: 'conveyor_reverse', file: 'assets/art/plant/rollers-return.webp' },
      { key: 'boost_pad', file: 'assets/textures/env/boost_pad.png' },
      { key: 'hazard_stripes', file: 'assets/textures/env/hazard_stripes.png' },
      { key: 'sign_chevrons', file: 'assets/textures/env/sign_chevrons.png' },
      { key: 'billboard_pack_attack', file: 'assets/textures/env/billboard_pack_attack.png' },
    ];

    const totalTasks = FACTIONS.length + 12 + FACTIONS.length * 4 + envFiles.length;
    let done = 0;
    const tick = (label: string) => {
      done += 1;
      onProgress?.(Math.min(100, Math.round((done / totalTasks) * 100)), label);
    };

    const bindDetail = await loadFieldIndices();
    // 1. Load 6 Hero Character GLBs
    await Promise.all(
      FACTIONS.map(async (f) => {
        const gltf = await this.gltfLoader.loadAsync(f.modelFile);
        bindDetail(f.modelFile.split('/').pop()!.replace('.glb',''),gltf);
        characterTemplates.set(f.id, gltf.scene);
        tick(`Modèle ${f.name}`);
      })
    );

    // 2. Load Accessories, Hero Machinery & Modular Industrial Kit GLBs
    const [accGltf, robGltf, fanGltf, swpGltf, kitGltf, receiverGltf, granulatorGltf, banksGltf, archGltf, robotsGltf, cycloneGltf, balerGltf] = await Promise.all([
      this.gltfLoader.loadAsync('assets/models/accessories.glb').then((g) => (tick('Accessoires'), g)),
      this.gltfLoader.loadAsync('assets/models/robot_arm_sorter.glb').then((g) => (tick('Bras Robotisé'), g)),
      this.gltfLoader.loadAsync('assets/models/fan_propeller.glb').then((g) => (tick('Ventilateur Géant'), g)),
      this.gltfLoader.loadAsync('assets/models/spinner_sweeper.glb').then((g) => (tick('Obstacle Rotatif'), g)),
      this.gltfLoader.loadAsync('assets/models/industrial_kit.glb').then((g) => (tick('Architecture Industrielle'), g)),
      this.gltfLoader.loadAsync('assets/models/descent_receiving_drum.glb').then((g) => (tick('Tambour de réception'), g)),
      this.gltfLoader.loadAsync('assets/models/descent_granulator.glb').then((g) => (tick('Granulateur'), g)),
      this.gltfLoader.loadAsync('assets/models/start06_banks.glb').then((g) => (tick('Terrasses de tri'), g)),
      this.gltfLoader.loadAsync('assets/models/start08_arch.glb').then((g) => (tick('Portique TRI OR DIE'), g)),
      this.gltfLoader.loadAsync('assets/models/start08_robots.glb').then((g) => (tick('Bras de tri de la grille'), g)),
      this.gltfLoader.loadAsync('assets/models/cyclone_cy03.glb').then((g) => (tick('Séparateurs cycloniques'), g)),
      this.gltfLoader.loadAsync('assets/models/baler_pc02.glb').then((g) => (tick('Presses à balles'), g)),
    ]);

    for (const [name,asset] of [['start06_banks',banksGltf],['start08_arch',archGltf],['start08_robots',robotsGltf],['cyclone_cy03',cycloneGltf],['baler_pc02',balerGltf],['descent_granulator',granulatorGltf],['descent_receiving_drum',receiverGltf]] as const) bindDetail(name,asset);

    for (const acc of ACCESSORIES) {
      if (!acc.nodeName) continue;
      const found = accGltf.scene.getObjectByName(acc.nodeName);
      if (found) {
        accessoryTemplates.set(acc.id, found);
      }
    }

    for (const kitName of KIT_NODE_NAMES) {
      const found = kitGltf.scene.getObjectByName(kitName);
      if (found) {
        found.position.set(0, 0, 0);
        industrialKit.set(kitName, found);
      }
    }

    // 3. Load all 24 Character Skin Textures (glTF UV convention: flipY = false!)
    const skinJobs: Promise<void>[] = [];
    for (const f of FACTIONS) {
      for (let s = 0; s < 4; s++) {
        const key = `${f.id}_${s}`;
        const filename = f.slug === 'can' && s === 0 ? 'skin_01_hero08.png' : `skin_${key}.png`;
        skinJobs.push(
          this.texLoader.loadAsync(`assets/textures/skins/${filename}`).then((tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.flipY = false;
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
            tex.anisotropy = 8;
            skinTextures.set(key, tex);
            tick(`Skin ${key}`);
          })
        );
      }
    }
    await Promise.all(skinJobs);

    // 4. Load Industrial Environment & PBR Maps
    await Promise.all(
      envFiles.map(async (ef) => {
        const tex = await this.texLoader.loadAsync(ef.file);
        tex.colorSpace = ef.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = ef.clampV ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
        tex.anisotropy = 8;
        envTextures.set(ef.key, tex);
        tick(ef.key);
      })
    );

    return {
      characterTemplates,
      accessoryTemplates,
      robotArmTemplate: robGltf.scene,
      fanTemplate: fanGltf.scene,
      startingGrid: { banks: banksGltf.scene, arch: archGltf.scene, robots: robotsGltf.scene },
      cyclone: cycloneGltf.scene,
      baler: balerGltf.scene,
      descentReceiver: receiverGltf.scene,
      descentGranulator: granulatorGltf.scene,
      sweeperTemplate: swpGltf.scene,
      industrialKit,
      skinTextures,
      envTextures,
    };
  }
}
