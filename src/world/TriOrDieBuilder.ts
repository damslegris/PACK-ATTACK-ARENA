import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { FACTIONS, PALETTE } from '../config/brand';
import {
  BOOST_PADS,
  CHECKPOINTS,
  DECK_SEGMENTS,
  ECO_TOKENS,
  FANS,
  FINISH_Z,
  MOVING_PLATFORMS,
  PUSHER_BLOCKS,
  ROBOT_ARMS,
  ROLLERS,
  SORTING_PORTALS,
  START_ARCH_Z,
  STATIC_BARRIERS,
  SWEEPERS,
} from '../config/courseData';
import { DeckFinish, paintRaceSurface } from './RaceSurfacing';
import { courseFrame, coursePoint, courseYaw } from '../config/courseSpace';
import { makeOpticalHeadPainter } from './OpticalGate';
import { buildFoundryDistrict } from './FoundryDistrict';
import { buildPass10Works } from './Pass10Works';
import { buildRaceGate, paintStartingGrid, paintStartRamp } from './StartingGrid';
import { LoadedAssets } from '../core/AssetLoader';
import { getMovingPlatformPose, getPusherPose, sampleDeckHeightAt } from '../physics/ArenaPhysics';

import {
  ArchitectureMesh,
  buildMechanicalAscent,
} from './ProcessingArchitecture';

import { assembleRobotArm } from './RobotArmRig';
import { buildSortingWorks } from './SortingWorks';
import { buildDescentWorks } from './DescentWorks';
import { createIndustrialMaterials, IndustrialMaterials } from './IndustrialMaterials';
import { buildExtractionTurbine } from './ExtractionTurbine';

interface AnimatedSweeper {
  spec: typeof SWEEPERS[number];
  rotor: THREE.Object3D;
}

interface AnimatedPusher {
  spec: typeof PUSHER_BLOCKS[number];
  mesh: THREE.Group;
}

interface AnimatedMovingPlatform {
  spec: typeof MOVING_PLATFORMS[number];
  group: THREE.Group;
}

interface AnimatedRoller {
  spec: typeof ROLLERS[number];
  mesh: THREE.Mesh;
}

interface AnimatedFan {
  spec: typeof FANS[number];
  rotor: THREE.Object3D;
}

/**
 * Normalizes geometry attributes (non-indexed, position + normal + uv only) and applies
 * consistent world-meter tri-planar UV projection so architectural textures never stretch
 * on tall buildings and all static geometries can merge cleanly into single draw calls.
 */
function prepareWorldGeo(
  srcGeo: THREE.BufferGeometry,
  matrix: THREE.Matrix4,
  metersPerTile = 10.0,
  preserveOriginalUVs = false
): THREE.BufferGeometry {
  const g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
  g.applyMatrix4(matrix);

  // Strip any extra attributes (tangent/color) so mergeGeometries succeeds across Box/Cylinder/RoundedBox
  for (const key of Object.keys(g.attributes)) {
    if (key !== 'position' && key !== 'normal' && key !== 'uv') {
      g.deleteAttribute(key);
    }
  }
  if (!g.attributes.normal) {
    g.computeVertexNormals();
  }

  const pos = g.attributes.position as THREE.BufferAttribute;
  const nrm = g.attributes.normal as THREE.BufferAttribute;

  if (!preserveOriginalUVs || !g.attributes.uv) {
    const uvs = new Float32Array(pos.count * 2);
    const inv = 1.0 / metersPerTile;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      const nx = Math.abs(nrm.getX(i));
      const ny = Math.abs(nrm.getY(i));
      const nz = Math.abs(nrm.getZ(i));
      if (ny >= nx && ny >= nz) {
        uvs[i * 2] = px * inv;
        uvs[i * 2 + 1] = pz * inv;
      } else if (nx >= nz) {
        uvs[i * 2] = pz * inv;
        uvs[i * 2 + 1] = py * inv;
      } else {
        uvs[i * 2] = px * inv;
        uvs[i * 2 + 1] = py * inv;
      }
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  }
  return g;
}

export class TriOrDieWorld {
  public readonly root = new THREE.Group();
  public readonly skyDome: THREE.Mesh;

  private readonly cullDistrict: (camera: THREE.Vector3) => void;
  private readonly distanceGroups: Array<{ object: THREE.Object3D; center: THREE.Vector3; reach: number }> = [];

  private animatedSweepers: AnimatedSweeper[] = [];
  private animatedPushers: AnimatedPusher[] = [];
  private animatedPlatforms: AnimatedMovingPlatform[] = [];
  private animatedRollers: AnimatedRoller[] = [];
  private animatedRobots: ReturnType<typeof assembleRobotArm>[] = [];
  private animatedFans: AnimatedFan[] = [];
  private conveyorTextures: Array<{ tex: THREE.Texture; speed: number }> = [];
  private tokenMeshes = new Map<string, THREE.Mesh>();

  // Shared PBR structural materials (1 tile = 10m world-space)
  private matConcrete!: THREE.MeshStandardMaterial;
  private matConcreteWarm!: THREE.MeshStandardMaterial;
  private matDarkSteel!: THREE.MeshStandardMaterial;
  private matEmeraldSteel!: THREE.MeshStandardMaterial;
  private matYellowSteel!: THREE.MeshStandardMaterial;
  private matBrushedAlu!: THREE.MeshStandardMaterial;
  private processingMaterials!: IndustrialMaterials;
  private matWindowGlow!: THREE.MeshStandardMaterial;

  // Batched static geometry collectors (collapses 900+ static architectural & kit meshes into ~12 draw calls!)
  private staticBuckets = new Map<number, Map<THREE.Material, { geos: THREE.BufferGeometry[]; castShadow: boolean }>>();
  private tmpMat4 = new THREE.Matrix4();
  private tmpQuat = new THREE.Quaternion();
  private tmpEuler = new THREE.Euler();
  private tmpPos = new THREE.Vector3();
  private tmpScale = new THREE.Vector3();

  constructor(assets: LoadedAssets, scene: THREE.Scene) {
    scene.add(this.root);
    this.initSharedMaterials(assets);

    this.skyDome = this.buildSkyDome(assets);
    scene.add(this.skyDome);

    this.buildIndustrialBasinAndGround(assets);
    this.buildDecksAndGuardrails(assets);
    this.buildStartingGridComplex(assets);
    this.buildSortingFactoryComplex(assets);
    this.buildFinishStadiumComplex(assets);
    this.buildStaticBarriers(assets);
    this.buildDynamicMachinery(assets);
    this.buildBoostPadsAndTokens(assets);
    this.buildCheckpointBanners();
    buildPass10Works(this.addProcessingMesh, this.processingMaterials, (x,y,z)=>{
      const unit=assets.baler.clone(true);unit.position.set(x,y,z);
      unit.traverse(node=>{if(node instanceof THREE.Mesh)node.castShadow=node.receiveShadow=true;});
      this.addCourseObject(unit);
    });

    this.flushStaticBatches();
    // Near-field steelwork, roller details and heavy assemblies need not be
    // submitted from three folds away. The district retains its long skyline.
    this.root.updateMatrixWorld(true);
    for (const object of this.root.children) {
      const sphere = new THREE.Box3().setFromObject(object).getBoundingSphere(new THREE.Sphere());
      if (!sphere.isEmpty() && sphere.radius < 125 && !Array.from(this.tokenMeshes.values()).includes(object as THREE.Mesh)) {
        this.distanceGroups.push({object,center:sphere.center,reach:sphere.radius+192});
      }
    }
    this.cullDistrict = buildFoundryDistrict(this.root,assets);
  }

  private warpGeometry(geometry: THREE.BufferGeometry) {
    const position = geometry.getAttribute('position');
    const normal = geometry.getAttribute('normal');
    for (let i = 0; i < position.count; i++) {
      const z = position.getZ(i);
      if (z >= -42) continue;
      const frame = courseFrame(z);
      const c = Math.cos(frame.yaw);
      const s = Math.sin(frame.yaw);
      const x = position.getX(i);
      position.setXYZ(i, frame.x + c * x, position.getY(i), frame.z - s * x);
      if (normal) {
        const nx = normal.getX(i);
        const nz = normal.getZ(i);
        normal.setXYZ(i, c * nx + s * nz, normal.getY(i), -s * nx + c * nz);
      }
    }
    geometry.computeBoundingSphere();
  }

  private addCourseObject(object: THREE.Object3D) {
    const { x, y, z } = object.position;
    coursePoint(object.position, x, y, z);
    object.rotation.reorder('YXZ');
    object.rotation.y += courseYaw(z);
    this.root.add(object);
  }

  private addStaticPiece(geo: THREE.BufferGeometry, material: THREE.Material, z: number, castShadow: boolean) {
    this.warpGeometry(geo);
    const tile = Math.floor(z / 56);
    let materials = this.staticBuckets.get(tile);
    if (!materials) this.staticBuckets.set(tile, materials = new Map());
    let bucket = materials.get(material);
    if (!bucket) materials.set(material, bucket = { geos: [], castShadow });
    bucket.castShadow ||= castShadow;
    bucket.geos.push(geo);
  }

  private cloneTiledTexture(base: THREE.Texture, repX: number, repY: number, isLinear = false): THREE.Texture {
    const t = base.clone();
    t.colorSpace = isLinear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repX, repY);
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }

  private initSharedMaterials(assets: LoadedAssets) {
    this.processingMaterials = createIndustrialMaterials(assets.envTextures);
    const m = this.processingMaterials;
    this.matConcrete = m.concrete;
    this.matConcreteWarm = m.concreteWarm;
    this.matDarkSteel = m.structure;
    this.matEmeraldSteel = m.enamel;
    this.matYellowSteel = m.safety;
    this.matBrushedAlu = m.alloy;
    const winTex = this.cloneTiledTexture(assets.envTextures.get('window_industrial_glow')!, 2, 1);

    this.matWindowGlow = new THREE.MeshStandardMaterial({
      map: winTex,
      emissiveMap: winTex,
      emissive: new THREE.Color(0xffe7b8),
      emissiveIntensity: 0.62,
      roughness: 0.18,
      metalness: 0.35,
    });
  }

  private pushStaticGeo(
    rawGeo: THREE.BufferGeometry,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    rx = 0,
    ry = 0,
    rz = 0,
    sx = 1,
    sy = 1,
    sz = 1,
    castShadow = true,
    metersPerTile = 9.0,
    preserveUVs = false
  ) {
    this.tmpEuler.set(rx, ry, rz);
    this.tmpQuat.setFromEuler(this.tmpEuler);
    this.tmpPos.set(x, y, z);
    this.tmpScale.set(sx, sy, sz);
    this.tmpMat4.compose(this.tmpPos, this.tmpQuat, this.tmpScale);

    const baked = prepareWorldGeo(rawGeo, this.tmpMat4, metersPerTile, preserveUVs);
    rawGeo.dispose();

    this.addStaticPiece(baked, mat, z, castShadow);
  }

  private spawnKitBatched(
    assets: LoadedAssets,
    name: string,
    x: number,
    y: number,
    z: number,
    rotY = 0,
    scale: number | [number, number, number] = 1,
    pitchX = 0
  ) {
    const tpl = assets.industrialKit.get(name);
    if (!tpl) return;

    const sx = Array.isArray(scale) ? scale[0] : scale;
    const sy = Array.isArray(scale) ? scale[1] : scale;
    const sz = Array.isArray(scale) ? scale[2] : scale;

    const rootQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitchX, rotY, 0));
    const rootMat = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      rootQuat,
      new THREE.Vector3(sx, sy, sz)
    );

    tpl.updateWorldMatrix(true, true);
    const invTpl = tpl.matrixWorld.clone().invert();

    tpl.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const m = child as THREE.Mesh;
        const relMat = new THREE.Matrix4().multiplyMatrices(invTpl, m.matrixWorld);
        const finalMat = new THREE.Matrix4().multiplyMatrices(rootMat, relMat);
        const mat = Array.isArray(m.material) ? m.material[0] : m.material;
        const baked = prepareWorldGeo(m.geometry, finalMat, 4.0, true);

        this.addStaticPiece(baked, mat, z, true);
      }
    });
  }

  private flushStaticBatches() {
    for (const materials of this.staticBuckets.values()) {
      for (const [mat, bucket] of materials) {
        const merged = mergeGeometries(bucket.geos, false);
        for (const g of bucket.geos) g.dispose();
        const mesh = new THREE.Mesh(merged, mat);
        mesh.castShadow = bucket.castShadow;
        mesh.receiveShadow = true;
        this.root.add(mesh);
      }
    }
    this.staticBuckets.clear();
  }

  private buildSkyDome(assets: LoadedAssets): THREE.Mesh {
    const skyTex = assets.envTextures.get('sky_atmosphere')!;
    const geo = new THREE.SphereGeometry(1850, 40, 28);
    // Rotate sphere slightly so the richest sunlit cumulus formation sits directly ahead along -Z!
    geo.rotateY(-Math.PI * 0.35);
    const mat = new THREE.MeshBasicMaterial({
      map: skyTex,
      side: THREE.BackSide,
      fog: false,
      depthWrite: false,
      toneMapped: false,
    });
    const dome = new THREE.Mesh(geo, mat);
    dome.renderOrder = -10;
    return dome;
  }

  private buildIndustrialBasinAndGround(assets: LoadedAssets) {
    const outerGeo = new THREE.PlaneGeometry(3100, 3100);
    outerGeo.rotateX(-Math.PI * 0.5);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x81938a,
      roughness: 0.90,
      metalness: 0.04,
    });
    const outerGround = new THREE.Mesh(outerGeo, outerMat);
    outerGround.position.set(0, -10.65, -680);
    this.root.add(outerGround);

    const yardAlb = this.cloneTiledTexture(assets.envTextures.get('concrete_wall')!, 31, 108, false);
    const yardNrm = this.cloneTiledTexture(assets.envTextures.get('concrete_wall_norm')!, 31, 108, true);
    const yardMat = new THREE.MeshStandardMaterial({
      map: yardAlb,
      normalMap: yardNrm,
      normalScale: new THREE.Vector2(0.45, 0.45),
      color: 0x737e86,
      roughness: 0.94,
      metalness: 0.08,
    });
    const yardGeo = new THREE.PlaneGeometry(1400, 1100);
    yardGeo.rotateX(-Math.PI * 0.5);
    const yard = new THREE.Mesh(yardGeo, yardMat);
    yard.position.set(160, -10.5, -210);
    yard.receiveShadow = true;
    this.root.add(yard);
  }

  private buildDecksAndGuardrails(assets: LoadedAssets) {
    const surfaces = { concrete: paintRaceSurface('concrete'), industrial: paintRaceSurface('industrial'), descent: paintRaceSurface('descent') };
    const texTrackNorm = assets.envTextures.get('concrete_track_norm')!;
    const texTrackRough = assets.envTextures.get('concrete_track_rough')!;
    const start = DECK_SEGMENTS[0];
    const texStart = paintStartingGrid(start.width, start.zStart, start.zEnd);
    const texFinish = assets.envTextures.get('finish_checkered')!;
    const texConvFwd = assets.envTextures.get('conveyor_belt')!;
    const texConvRev = assets.envTextures.get('conveyor_reverse')!;
    const texConvNorm = assets.envTextures.get('conveyor_belt_norm')!;

    const deckMatCache = new Map<string, THREE.MeshStandardMaterial>();
    const getTrackMat = (slopeLen: number, finish: DeckFinish): THREE.MeshStandardMaterial => {
      const repY = Math.max(1, Math.round(slopeLen / (finish === 'descent' ? 25 : 17)));
      const key = `${repY}_${finish}`;
      let mat = deckMatCache.get(key);
      if (!mat) {
        const alb = this.cloneTiledTexture(surfaces[finish].map, 1, repY);
        const nrm = this.cloneTiledTexture(texTrackNorm, 1, repY, true);
        const rgh = this.cloneTiledTexture(surfaces[finish].roughnessMap, 1, repY, true);
        mat = new THREE.MeshPhysicalMaterial({
          map: alb,
          normalMap: nrm,
          normalScale: new THREE.Vector2(0.28, 0.28),
          roughnessMap: rgh,
          roughness: finish === 'descent' ? 0.92 : 1.0,
          clearcoat: finish === 'descent' ? 0.24 : 0.11,
          clearcoatRoughness: 0.34,
          metalness: 0.04,
          color: 0xffffff,
          envMapIntensity: finish === 'descent' ? 0.9 : 0.67,
        });
        deckMatCache.set(key, mat);
      }
      return mat;
    };

    const startNorm = this.cloneTiledTexture(texTrackNorm, 1, 2, true);
    const startRough = this.cloneTiledTexture(texTrackRough, 1, 2, true);
    const matStartDeck = new THREE.MeshPhysicalMaterial({
      map: texStart,
      normalMap: startNorm,
      normalScale: new THREE.Vector2(0.26, 0.26),
      roughnessMap: startRough,
      roughness: 0.72,
      metalness: 0.09,
      clearcoat: 0.27,
      clearcoatRoughness: 0.26,
      envMapIntensity: 0.77,
      lightMap: assets.envTextures.get('start07_bounce_grid'),
      lightMapIntensity: 2.4,
    });

    const matStartRamp = matStartDeck.clone();
    matStartRamp.map = paintStartRamp();
    matStartRamp.lightMap = assets.envTextures.get('start07_bounce_ramp') ?? null;

    // One roller cartridge every 3.2 m, irrespective of the length of the
    // conveyor segment. Transverse belts keep their actual cross-track axis.
    const belts = new Map<string, THREE.MeshStandardMaterial>();
    const getBelt = (length: number, width: number, vz: number, vx: number) => {
      const across = vx !== 0;
      const pitchCount = Math.max(1, Math.round((across ? width : length) / 3.2));
      const v = across ? vx : -vz;
      const key = `${pitchCount}:${across}:${v}`;
      let m = belts.get(key);
      if (!m) {
        const map = this.cloneTiledTexture(v >= 0 ? texConvFwd : texConvRev, 1, pitchCount);
        const normal = this.cloneTiledTexture(texConvNorm, 1, pitchCount, true);
        for (const tex of [map,normal]) {
          if (across) { tex.rotation = -Math.PI / 2; tex.center.set(.5,.5); }
          this.conveyorTextures.push({tex, speed: -v / 3.2});
        }
        m = new THREE.MeshStandardMaterial({map, normalMap:normal, normalScale:new THREE.Vector2(.37,.37),
          roughness:.40, metalness:.54, envMapIntensity:1.06});
        belts.set(key,m);
      }
      return m;
    };

    for (const seg of DECK_SEGMENTS) {
      const dz = seg.zStart - seg.zEnd;
      const dy = seg.yEnd - seg.yStart;
      const slopeLen = Math.hypot(dz, dy);
      const pitchRad = Math.atan2(dy, dz);
      const midZ = (seg.zStart + seg.zEnd) * 0.5;
      const midY = (seg.yStart + seg.yEnd) * 0.5;

      let topMat: THREE.MeshStandardMaterial;
      if (seg.surface === 'start_grid') {
        topMat = matStartDeck;
      } else if (seg.surface === 'start_ramp') {
        topMat = matStartRamp;
      } else if (seg.surface === 'finish') {
        const ft = this.cloneTiledTexture(texFinish, Math.max(1, Math.round(seg.width / 6)), Math.max(1, Math.round(slopeLen / 6)));
        topMat = new THREE.MeshStandardMaterial({
          map: ft,
          normalMap: startNorm,
          normalScale: new THREE.Vector2(0.35, 0.35),
          roughness: 0.52,
          metalness: 0.12,
        });
      } else if (seg.surface === 'conveyor_fwd' || seg.surface === 'conveyor_rev') {
        topMat = getBelt(slopeLen, seg.width, seg.conveyorVelZ ?? 0, seg.conveyorVelX ?? 0);
      } else if (seg.surface === 'downhill') {
        topMat = getTrackMat(slopeLen, 'descent');
      } else {
        topMat = getTrackMat(slopeLen, seg.section === 5 || seg.section === 6 ? 'industrial' : 'concrete');
      }

      const isOverlayBelt = seg.id.includes('_belt_') || seg.id.includes('_esc');
      const isConveyorBridge = (seg.surface === 'conveyor_fwd' || seg.surface === 'conveyor_rev') && !isOverlayBelt && seg.width <= 10;
      const slabThickness = isOverlayBelt ? 0.16 : 0.92;

      // 1-draw-call top running surface plane + batched structural slab body!
      const slices = Math.max(1, Math.ceil(slopeLen / 3));
      const top = new THREE.PlaneGeometry(seg.width, slopeLen + 0.08, 1, slices);
      top.rotateX(-Math.PI * 0.5 + pitchRad);
      top.translate(seg.xCenter, midY, midZ);
      this.warpGeometry(top);
      const topPlane = new THREE.Mesh(top, topMat);
      topPlane.name = seg.id;
      topPlane.receiveShadow = true;
      this.root.add(topPlane);

      const sideMat = isConveyorBridge ? this.matBrushedAlu : this.matConcreteWarm;
      const slabCenterY = midY - Math.cos(pitchRad) * (slabThickness * 0.5 + 0.005);
      const slabCenterZ = midZ - Math.sin(pitchRad) * (slabThickness * 0.5 + 0.005);
      this.pushStaticGeo(
        new THREE.BoxGeometry(seg.width, slabThickness, slopeLen + 0.06, 1, 1, slices),
        sideMat,
        seg.xCenter,
        slabCenterY,
        slabCenterZ,
        pitchRad,
        0,
        0,
        1,
        1,
        1,
        !isOverlayBelt
      );

      const deckQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitchRad, 0, 0));
      const localToWorld = (lx: number, ly: number, lz: number): THREE.Vector3 =>
        new THREE.Vector3(lx, ly, lz).applyQuaternion(deckQuat).add(new THREE.Vector3(seg.xCenter, midY, midZ));

      if (!isOverlayBelt) {
        for (const sx of [-1, 1]) {
          const wp = localToWorld(sx * (seg.width * 0.5 + 0.04), -0.18, 0);
          this.pushStaticGeo(new THREE.BoxGeometry(0.18, 0.26, slopeLen, 1, 1, slices), this.matDarkSteel, wp.x, wp.y, wp.z, pitchRad);
        }

        const gp = localToWorld(0, -slabThickness - 0.46, 0);
        this.pushStaticGeo(
          new THREE.BoxGeometry(seg.width * 0.80, 0.95, slopeLen, 1, 1, slices),
          seg.isDownhill ? this.matEmeraldSteel : this.matDarkSteel,
          gp.x,
          gp.y,
          gp.z,
          pitchRad
        );

        const pierSpacing = 24;
        const nPiers = Math.max(1, Math.floor(slopeLen / pierSpacing));
        for (let p = 0; p < nPiers; p++) {
          const frac = (p + 0.5) / nPiers;
          const pz = seg.zStart - frac * dz;
          const py = seg.yStart + frac * dy - 1.55;
          const pierH = py - (-10.5);
          if (pierH > 1.2) {
            if (seg.width > 14) {
              for (const sx of [-seg.width * 0.34, seg.width * 0.34]) {
                this.pushStaticGeo(
                  new THREE.BoxGeometry(2.3, pierH, 2.3),
                  this.matConcreteWarm,
                  seg.xCenter + sx,
                  -10.5 + pierH * 0.5,
                  pz
                );
              }
              this.pushStaticGeo(
                new THREE.BoxGeometry(seg.width * 0.82, 1.15, 2.6),
                this.matDarkSteel,
                seg.xCenter,
                py - 0.35,
                pz
              );
            } else {
              this.pushStaticGeo(
                new THREE.BoxGeometry(2.1, pierH, 2.1),
                this.matConcreteWarm,
                seg.xCenter,
                -10.5 + pierH * 0.5,
                pz
              );
            }
          }
        }
      }

      if (isConveyorBridge) {
        const rollerMat = this.processingMaterials.alloy;
        for (let distance = -slopeLen * 0.5 + 0.34; distance < slopeLen * 0.5 - 0.25; distance += 0.7) {
          const pos = localToWorld(0, -0.098, distance);
          const roller = new THREE.CylinderGeometry(0.137, 0.137, seg.width - 0.31, 8).rotateZ(Math.PI * 0.5);
          this.pushStaticGeo(roller, rollerMat, pos.x, pos.y, pos.z, pitchRad, 0, 0, 1, 1, 1, false);
        }
        // The old stretched end kit lost the imported drum's local basis:
        // its two white cheeks lay horizontally across the jumping line.
        // Fit an actual cross-shaft and pillow blocks at wheel centres.
        for (const end of [-1,1]) {
          const lz=end*(slopeLen*.5-.19),centre=localToWorld(0,-.292,lz);
          this.pushStaticGeo(new THREE.CylinderGeometry(.274,.274,seg.width-.32,24).rotateZ(Math.PI/2),
            rollerMat,centre.x,centre.y,centre.z,pitchRad);
          for(const side of [-1,1]) {
            const base=localToWorld(side*(seg.width/2-.11),-.295,lz);
            this.pushStaticGeo(new RoundedBoxGeometry(.23,.55,.87,1,.08),this.matEmeraldSteel,base.x,base.y,base.z,pitchRad);
            const axle=localToWorld(side*(seg.width/2+.03),-.295,lz);
            this.pushStaticGeo(new THREE.CylinderGeometry(.168,.168,.11,12).rotateZ(Math.PI/2),this.matYellowSteel,axle.x,axle.y,axle.z,pitchRad);
          }
        }
      } else if (seg.conveyorVelX) {
        for (let x = -seg.width * 0.5 + 0.42; x < seg.width * 0.5 - 0.3; x += 0.63) {
          const pos = localToWorld(x, -0.10, 0);
          const roller = new THREE.CylinderGeometry(0.117, 0.117, slopeLen - 0.32, 8, slices)
            .rotateX(Math.PI * 0.5);
          this.pushStaticGeo(roller, this.processingMaterials.alloy, pos.x, pos.y, pos.z, pitchRad, 0, 0, 1, 1, 1, false);
        }
      }

      if (seg.surface === 'start_grid' || seg.surface === 'start_ramp') continue;

      // Batched Tubular Yellow Safety Guardrails + Dark-Steel Footplates
      for (const side of [-1, 1]) {
        if ((side < 0 && !seg.hasLeftRail) || (side > 0 && !seg.hasRightRail)) continue;
        const rx = side * (seg.width * 0.5 - 0.16);

        const pTop = localToWorld(rx, 1.10, 0);
        const topG = new THREE.CylinderGeometry(0.072, 0.072, slopeLen, 8, slices);
        topG.rotateX(Math.PI * 0.5);
        this.pushStaticGeo(topG, this.matYellowSteel, pTop.x, pTop.y, pTop.z, pitchRad);

        const pMid = localToWorld(rx, 0.58, 0);
        const midG = new THREE.CylinderGeometry(0.052, 0.052, slopeLen, 8, slices);
        midG.rotateX(Math.PI * 0.5);
        this.pushStaticGeo(midG, this.matYellowSteel, pMid.x, pMid.y, pMid.z, pitchRad);

        const postStep = 4.8;
        const nPosts = Math.max(2, Math.floor(slopeLen / postStep) + 1);
        for (let k = 0; k < nPosts; k++) {
          const lz = -slopeLen * 0.5 + (k / (nPosts - 1)) * slopeLen;
          const pp = localToWorld(rx, 0.56, lz);
          this.pushStaticGeo(new THREE.CylinderGeometry(0.065, 0.075, 1.12, 10), this.matYellowSteel, pp.x, pp.y, pp.z, pitchRad);

          const fp = localToWorld(rx, 0.04, lz);
          this.pushStaticGeo(new THREE.CylinderGeometry(0.14, 0.16, 0.08, 10), this.matDarkSteel, fp.x, fp.y, fp.z, pitchRad, 0, 0, 1, 1, 1, false);
        }
      }
    }
  }

  private addIndustrialStaircase(x: number, yBottom: number, zStart: number, height: number, runZ: number, flipZ = false) {
    const nSteps = Math.max(6, Math.round(height / 0.36));
    const dir = flipZ ? -1 : 1;
    for (let i = 0; i < nSteps; i++) {
      const t = (i + 0.5) / nSteps;
      this.pushStaticGeo(
        new THREE.BoxGeometry(1.55, 0.14, Math.abs(runZ) / nSteps + 0.08),
        this.matDarkSteel,
        x,
        yBottom + t * height,
        zStart + dir * t * Math.abs(runZ)
      );
    }
    const diagLen = Math.hypot(height, runZ);
    const pitch = Math.atan2(height, Math.abs(runZ)) * (flipZ ? 1 : -1);
    for (const sx of [-0.78, 0.78]) {
      this.pushStaticGeo(
        new THREE.BoxGeometry(0.08, 0.08, diagLen),
        this.matYellowSteel,
        x + sx,
        yBottom + height * 0.5 + 0.92,
        zStart + dir * Math.abs(runZ) * 0.5,
        pitch
      );
    }
  }

  private addElevatedCatwalk(x: number, y: number, zCenter: number, widthX: number, lenZ: number, railInwardSide: -1 | 1 | 0 = 0) {
    this.pushStaticGeo(new THREE.BoxGeometry(widthX, 0.34, lenZ), this.matDarkSteel, x, y, zCenter);
    const sides = railInwardSide === 0 ? [-1, 1] : [railInwardSide];
    for (const s of sides) {
      this.pushStaticGeo(new THREE.BoxGeometry(0.09, 0.09, lenZ), this.matYellowSteel, x + s * (widthX * 0.5 - 0.08), y + 1.05, zCenter);
      this.pushStaticGeo(new THREE.BoxGeometry(0.07, 0.07, lenZ), this.matYellowSteel, x + s * (widthX * 0.5 - 0.08), y + 0.55, zCenter);
    }
  }

  // =====================================================================
  // SECTION 1: ASYMMETRICAL MULTI-LEVEL STARTING GRID COMPLEX
  // =====================================================================
  private buildStartingGridComplex(assets: LoadedAssets) {
    const banks = assets.startingGrid.banks.clone(true);
    const arch = assets.startingGrid.arch.clone(true);
    arch.position.z = START_ARCH_Z;
    const robots = assets.startingGrid.robots.clone(true);
    for (const assembly of [banks, arch, robots]) {
      assembly.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });
      this.root.add(assembly);
    }
  }

  private buildChicanesAndConveyorComplex(assets: LoadedAssets) {
    this.pushStaticGeo(new RoundedBoxGeometry(12.0, 18.0, 34.0, 2, 0.24), this.matConcrete, -22.5, -1.5, -78.0);
    this.pushStaticGeo(new RoundedBoxGeometry(9.0, 8.5, 18.0, 2, 0.2), this.matDarkSteel, -21.0, 11.5, -82.0);

    this.pushStaticGeo(new RoundedBoxGeometry(13.0, 21.0, 28.0, 2, 0.24), this.matEmeraldSteel, 23.5, 0.0, -118.0);
    this.addIndustrialStaircase(16.2, 0.0, -108.0, 7.2, 11.0, false);

    // Monumental Curved Midground Viaduct Arches flanking Sections 3 & 4
    this.spawnKitBatched(assets, 'Kit_Curved_Viaduct_Arch', -28.0, -10.5, -195.0, Math.PI * 0.5, 1.35);
    this.spawnKitBatched(assets, 'Kit_Curved_Viaduct_Arch', 28.0, -10.5, -235.0, -Math.PI * 0.5, 1.35);
    this.spawnKitBatched(assets, 'Kit_Curved_Viaduct_Arch', -30.0, -10.5, -340.0, Math.PI * 0.5, 1.45);
    this.spawnKitBatched(assets, 'Kit_Curved_Viaduct_Arch', 30.0, -10.5, -372.0, -Math.PI * 0.5, 1.45);

    for (const bz of [-172, -268]) {
      const pipeG = new THREE.CylinderGeometry(0.72, 0.72, 54.0, 18);
      pipeG.rotateZ(Math.PI * 0.5);
      this.pushStaticGeo(pipeG, this.matEmeraldSteel, 0, 15.8, bz);

      for (const sx of [-1, 1]) {
        this.pushStaticGeo(new RoundedBoxGeometry(1.8, 26.5, 1.8, 2, 0.1), this.matDarkSteel, sx * 24.5, 2.75, bz);
      }
    }

    for (const sx of [-1, 1]) {
      this.spawnKitBatched(assets, 'Kit_Floodlight_Mast', sx * 12.2, 2.0, -144.0, sx < 0 ? -0.5 : 0.5, 1.1);
      this.spawnKitBatched(assets, 'Kit_Speaker_Mast', sx * 11.8, 4.0, -284.0, sx < 0 ? 1.1 : -1.1, 1.0);
    }
    this.spawnKitBatched(assets, 'Kit_Crate_Yellow', -9.6, 2.0, -140.0, 0.25, 0.92);
    this.spawnKitBatched(assets, 'Kit_Crate_Emerald', 9.6, 4.0, -280.0, -0.20, 0.92);
  }

  private readonly addProcessingMesh: ArchitectureMesh = (geometry, material, position, shadow = true, uv = false) => {
    this.pushStaticGeo(geometry, material, ...position, 0, 0, 0, 1, 1, 1, shadow, 9, uv);
  };

  private buildSortingFactoryComplex(assets: LoadedAssets) {
    buildSortingWorks(this.addProcessingMesh, this.processingMaterials);

    const fitOpticalHead=makeOpticalHeadPainter(this.addProcessingMesh,this.processingMaterials);
    for (const sp of SORTING_PORTALS) {
      const frameColor =
        sp.kind === 'BAC_JAUNE' ? 0xf4ff00 : sp.kind === 'REEMPLOI' ? 0x00b878 : 0x1070ff;

      if (sp.z !== -550) {
        const paint = new THREE.MeshBasicMaterial({ color: frameColor });
        const shape = new THREE.Shape();
        shape.moveTo(-1.24, -0.46);
        shape.lineTo(0, 0.07);
        shape.lineTo(1.24, -0.46);
        shape.lineTo(1.24, -0.16);
        shape.lineTo(0, 0.39);
        shape.lineTo(-1.24, -0.16);
        shape.closePath();
        for (const d of [4, 8, 12, 16]) {
          const z = sp.z + d;
          const floor = sampleDeckHeightAt(sp.x, z, 0);
          const rise = sampleDeckHeightAt(sp.x, z + 0.5, 0).y - sampleDeckHeightAt(sp.x, z - 0.5, 0).y;
          this.pushStaticGeo(new THREE.ShapeGeometry(shape), paint, sp.x, floor.y + 0.028, z,
            -Math.PI / 2 + Math.atan(-rise), 0, 0, 1, 1, 1, false);
        }
      }

      const frameMat = new THREE.MeshStandardMaterial({
        color: frameColor,
        roughness: 0.26,
        metalness: 0.24,
        emissive: new THREE.Color(frameColor),
        emissiveIntensity: 0.14,
      });

      fitOpticalHead(sp,frameMat);

      const fieldMat = new THREE.MeshBasicMaterial({
        color: frameColor,
        transparent: true,
        opacity: 0.055,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const field = new THREE.Mesh(new THREE.PlaneGeometry(sp.width - 0.65, sp.height - 0.2), fieldMat);
      field.position.set(sp.x, sp.yBase + sp.height * 0.5, sp.z);
      this.addCourseObject(field);
    }
  }

  private buildCompactorAndAscentSuperstructure(assets: LoadedAssets) {
    const signTex = assets.envTextures.get('sign_chevrons')!;
    const matChevron = new THREE.MeshStandardMaterial({
      map: signTex,
      emissiveMap: signTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.2,
      roughness: 0.32,
    });

    this.pushStaticGeo(new RoundedBoxGeometry(11.0, 26.0, 56.0, 2, 0.24), this.matDarkSteel, 25.5, 3.0, -668.0);
    this.pushStaticGeo(new THREE.PlaneGeometry(18.0, 3.2), matChevron, 19.9, 13.0, -668.0, 0, -Math.PI * 0.5, 0, 1, 1, 1, false, 9, true);

    this.pushStaticGeo(new RoundedBoxGeometry(11.0, 28.0, 54.0, 2, 0.24), this.matConcrete, -25.5, 4.0, -746.0);
    this.pushStaticGeo(new THREE.PlaneGeometry(18.0, 3.2), matChevron, -19.9, 14.0, -746.0, 0, Math.PI * 0.5, 0, 1, 1, 1, false, 9, true);

    buildMechanicalAscent(this.addProcessingMesh, this.processingMaterials);
  }

  private buildCrushingDescentComplex(assets: LoadedAssets) {
    buildDescentWorks(this.addProcessingMesh, this.processingMaterials, assets.descentReceiver, assets.descentGranulator, this.root);
  }

  private buildFinishStadiumComplex(assets: LoadedAssets) {
    const finishDeck = DECK_SEGMENTS[DECK_SEGMENTS.length - 1];
    const finArch = buildRaceGate('ARRIVÉE', finishDeck.width * 0.5);
    finArch.position.set(0, 4.0, FINISH_Z);
    this.addCourseObject(finArch);

    const texBillboard = assets.envTextures.get('billboard_pack_attack')!;
    const matBillboard = new THREE.MeshStandardMaterial({
      map: texBillboard,
      roughness: 0.28,
      emissiveMap: texBillboard,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.20,
    });

    for (const sx of [-1, 1]) {
      this.pushStaticGeo(new RoundedBoxGeometry(10.5, 16.5, 42.0, 2, 0.24), this.matDarkSteel, sx * 18.8, -2.0, FINISH_Z - 4);
      this.pushStaticGeo(new RoundedBoxGeometry(9.6, 12.5, 34.0, 2, 0.24), this.matConcrete, sx * 19.6, 12.4, FINISH_Z - 4);
      this.pushStaticGeo(
        new THREE.PlaneGeometry(26.0, 3.0),
        this.matWindowGlow,
        sx * 14.75,
        12.2,
        FINISH_Z - 4,
        0,
        sx < 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
        0,
        1,
        1,
        1,
        false,
        9,
        true
      );
      this.pushStaticGeo(new RoundedBoxGeometry(12.2, 1.1, 35.5, 2, 0.14), this.matEmeraldSteel, sx * 18.2, 19.1, FINISH_Z - 4);
      this.pushStaticGeo(new RoundedBoxGeometry(12.6, 0.55, 36.0, 2, 0.08), this.matYellowSteel, sx * 18.2, 19.9, FINISH_Z - 4);

      const board = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 3.5), matBillboard);
      board.position.set(sx * 13.5, 8.2, FINISH_Z - 4);
      board.rotation.y = sx < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      this.addCourseObject(board);

      this.spawnKitBatched(assets, 'Kit_Floodlight_Mast', sx * 13.4, 4.0, FINISH_Z + 14, sx < 0 ? -0.45 : 0.45, 1.22);
      this.spawnKitBatched(assets, 'Kit_Floodlight_Mast', sx * 13.4, 4.0, FINISH_Z - 22, sx < 0 ? -0.45 : 0.45, 1.22);
      // Positioned cleanly upstream of the billboard so PACK ATTACK reads 100% unobstructed!
      this.spawnKitBatched(assets, 'Kit_Speaker_Mast', sx * 12.6, 4.0, FINISH_Z + 11.5, sx < 0 ? 1.2 : -1.2, 1.02);
      this.spawnKitBatched(assets, 'Kit_Crate_Yellow', sx * 12.8, 4.0, FINISH_Z - 14, sx * 0.2, 1.05);
      this.spawnKitBatched(assets, 'Kit_Crate_Emerald', sx * 12.6, 4.0, FINISH_Z - 17, -sx * 0.15, 1.0);
    }

    // Monumental CITEO Championship Pavilion & Curved Viaduct Backdrop behind Finish Line (Z = -1398)!
    this.pushStaticGeo(new RoundedBoxGeometry(28.0, 26.0, 14.0, 2, 0.26), this.matDarkSteel, 0, 6.0, FINISH_Z - 76);
    this.pushStaticGeo(new THREE.PlaneGeometry(22.0, 3.8), this.matWindowGlow, 0, 13.5, FINISH_Z - 68.9, 0, 0, 0, 1, 1, 1, false, 9, true);
    this.pushStaticGeo(new RoundedBoxGeometry(29.0, 1.4, 15.0, 2, 0.14), this.matEmeraldSteel, 0, 19.5, FINISH_Z - 76);
    for (const sx of [-1, 1]) {
      this.pushStaticGeo(new THREE.CylinderGeometry(5.0, 5.2, 36.0, 24), this.matConcreteWarm, sx * 21.0, 8.0, FINISH_Z - 72);
      this.pushStaticGeo(new THREE.CylinderGeometry(5.3, 5.3, 1.8, 24), this.matYellowSteel, sx * 21.0, 26.2, FINISH_Z - 72);
    }
  }

  private buildStaticBarriers(assets: LoadedAssets) {
    const texHazard = assets.envTextures.get('hazard_stripes')!;
    const texSign = assets.envTextures.get('sign_chevrons')!;
    const matHazard = new THREE.MeshStandardMaterial({ map: texHazard, roughness: 0.36, metalness: 0.18 });
    const matEmerald = new THREE.MeshStandardMaterial({ map: texSign, roughness: 0.32, metalness: 0.22 });

    for (const b of STATIC_BARRIERS) {
      const yaw = b.rotY ?? 0;
      const centerY = b.yBase + b.height * 0.5;
      const frame = b.style === 'emerald' ? this.matEmeraldSteel : this.matDarkSteel;
      const rubber = this.processingMaterials.rubber;
      const bevel = Math.min(0.14, Math.min(b.width, b.height, b.depth) * 0.14);
      this.pushStaticGeo(new RoundedBoxGeometry(b.width, b.height, b.depth - 0.05, 2, bevel),
        frame, b.x, centerY, b.z, 0, yaw);

      if (b.style !== 'divider') {
        const face = b.style === 'emerald' ? matEmerald : matHazard;
        const border = Math.min(0.27, b.height * 0.15);
        for (const side of [-1, 1]) {
          const depth = side * (b.depth * 0.5 - 0.009);
          this.pushStaticGeo(new THREE.PlaneGeometry(b.width - border * 2.9, b.height - border * 1.88),
            face, b.x + Math.sin(yaw) * depth, centerY, b.z + Math.cos(yaw) * depth,
            0, yaw + (side < 0 ? Math.PI : 0), 0, 1, 1, 1, false, 4, true);
        }
        for (const side of [-1, 1]) {
          const offset = side * (b.width / 2 - border * 0.46);
          this.pushStaticGeo(new RoundedBoxGeometry(border * 0.95, b.height * 0.91, b.depth, 2, 0.06),
            rubber, b.x + Math.cos(yaw) * offset, centerY, b.z - Math.sin(yaw) * offset, 0, yaw);
        }
      }

      if (b.style !== 'divider') {
        this.pushStaticGeo(
          new RoundedBoxGeometry(b.width + 0.24, 0.20, b.depth + 0.24, 2, 0.05),
          this.matDarkSteel,
          b.x,
          b.yBase + 0.10,
          b.z,
          0,
          b.rotY ?? 0,
          0,
          1,
          1,
          1,
          false
        );
      }
    }
  }

  private buildDynamicMachinery(assets: LoadedAssets) {
    const texHazard = assets.envTextures.get('hazard_stripes')!;
    const texSign = assets.envTextures.get('sign_chevrons')!;
    const texSweepDecal = assets.envTextures.get('sweeper_zone_decal')!;

    const matPusher = new THREE.MeshStandardMaterial({ map: texHazard, color: 0xecd77e, roughness: 0.52, metalness: 0.07 });
    const matPlatSide = new THREE.MeshStandardMaterial({ map: texSign, roughness: 0.34 });
    const matSweepDecal = new THREE.MeshBasicMaterial({
      map: texSweepDecal,
      transparent: true,
      opacity: 0.59,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    for (const sw of SWEEPERS) {
      const clone = assets.sweeperTemplate.clone(true);
      clone.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      clone.position.set(sw.x, sw.yBase, sw.z);
      if (sw.scale) clone.scale.setScalar(sw.scale);
      this.addCourseObject(clone);
      const rotor = clone.getObjectByName('Pivot_Rotor') ?? clone;
      this.animatedSweepers.push({ spec: sw, rotor });

      const diam = sw.armRadius * 2.08;
      const decalGeo = new THREE.PlaneGeometry(diam, diam);
      decalGeo.rotateX(-Math.PI * 0.5);
      const decal = new THREE.Mesh(decalGeo, matSweepDecal);
      decal.position.set(sw.x, sw.yBase + 0.02, sw.z);
      this.addCourseObject(decal);
    }

    const kraft = new THREE.MeshStandardMaterial({ color: 0xa46e38, roughness: 0.93 });
    const kraftSide = new THREE.MeshStandardMaterial({ map: assets.envTextures.get('parcel_stock'), roughness: .91 });
    const tapeMat = new THREE.MeshStandardMaterial({ color: 0xe7c78c, roughness: 0.75 });

    for (const pb of PUSHER_BLOCKS) {
      const mesh = new THREE.Group();
      const housing = pb.cargo
        ? new THREE.Mesh(new THREE.BoxGeometry(pb.width, pb.height, pb.depth),
          [kraftSide, kraftSide, kraft, kraft, kraftSide, kraftSide])
        : new THREE.Mesh(new RoundedBoxGeometry(pb.width, pb.height, pb.depth, 2, 0.12), this.matDarkSteel);
      housing.castShadow = true;
      housing.receiveShadow = true;
      mesh.add(housing);

      if (pb.cargo) {
        const tape = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.012, pb.depth + 0.014), tapeMat);
        tape.position.y = pb.height * 0.5;
        mesh.add(tape);
        for (const side of [-1, 1]) {
          const tapeEnd = new THREE.Mesh(new THREE.BoxGeometry(0.22, pb.height * 0.29, 0.012), tapeMat);
          tapeEnd.position.set(0, pb.height * 0.355, side * pb.depth * 0.5);
          mesh.add(tapeEnd);
        }
      } else {
        const fascia = new THREE.Mesh(new RoundedBoxGeometry(pb.width - 0.19, pb.height * 0.58, 0.09, 2, 0.035), matPusher);
        fascia.position.set(0, 0.03, pb.depth * 0.5 - 0.025);
        fascia.receiveShadow = true;
        mesh.add(fascia);
        const rubberLip = new THREE.Mesh(new THREE.BoxGeometry(pb.width - 0.21, 0.085, 0.035), this.matBrushedAlu);
        rubberLip.position.set(0, pb.height * 0.41, pb.depth * 0.5 + 0.005);
        rubberLip.receiveShadow = true;
        mesh.add(rubberLip);
      }
      mesh.position.set(pb.xBase, pb.yBase + pb.height * 0.5, pb.z);
      this.addCourseObject(mesh);
      this.animatedPushers.push({ spec: pb, mesh });

      this.pushStaticGeo(
        new THREE.BoxGeometry(pb.amplitudeX * 2 + pb.width * 0.8, 0.06, pb.cargo ? 1.3 : 0.42),
        this.matDarkSteel,
        pb.xBase,
        pb.yBase + 0.03,
        pb.z,
        0,
        0,
        0,
        1,
        1,
        1,
        false
      );
      if (pb.cargo) {
        for (let offset = -pb.amplitudeX; offset <= pb.amplitudeX; offset += 0.62) {
          this.pushStaticGeo(new THREE.CylinderGeometry(0.085, 0.085, 1.24, 8),
            this.matBrushedAlu, pb.xBase + offset, pb.yBase + 0.012, pb.z, Math.PI / 2, 0, 0, 1, 1, 1, false);
        }
      }
    }

    for (const mp of MOVING_PLATFORMS) {
      const grp = new THREE.Group();
      const dz = mp.zStart - mp.zEnd;
      const slab = new THREE.Mesh(
        new RoundedBoxGeometry(mp.width, 0.76, dz, 2, 0.08),
        [matPlatSide, matPlatSide, this.matYellowSteel, this.matDarkSteel, matPlatSide, matPlatSide]
      );
      slab.position.y = -0.38;
      slab.castShadow = true;
      slab.receiveShadow = true;
      grp.add(slab);

      const underFrame = new THREE.Mesh(new THREE.BoxGeometry(mp.width * 0.82, 0.45, dz * 0.88), this.matDarkSteel);
      underFrame.position.y = -0.92;
      grp.add(underFrame);

      grp.position.set(mp.xBase, mp.yBase, (mp.zStart + mp.zEnd) * 0.5);
      this.addCourseObject(grp);
      this.animatedPlatforms.push({ spec: mp, group: grp });
    }

    const rollerTex = this.cloneTiledTexture(texHazard, 4, 1);
    const rMat = new THREE.MeshStandardMaterial({ map: rollerTex, roughness: 0.28, metalness: 0.30 });
    for (const rol of ROLLERS) {
      const cylGeo = new THREE.CylinderGeometry(rol.radius, rol.radius, rol.width, 28);
      cylGeo.rotateZ(Math.PI * 0.5);
      const mesh = new THREE.Mesh(cylGeo, rMat);
      mesh.position.set(rol.x, rol.yCenter, rol.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.addCourseObject(mesh);
      this.animatedRollers.push({ spec: rol, mesh });

      for (const sx of [-1, 1]) {
        this.pushStaticGeo(
          new RoundedBoxGeometry(0.62, 1.55, 1.35, 2, 0.08),
          this.matDarkSteel,
          rol.x + sx * (rol.width * 0.5 + 0.28),
          rol.yCenter - 0.35,
          rol.z
        );
      }
    }

    for (const rob of ROBOT_ARMS) {
      if (rob.id === 'rob_start_L' || rob.id === 'rob_start_R') continue;
      const rig = assembleRobotArm(assets.robotArmTemplate, rob);
      this.addCourseObject(rig.arm);
      this.animatedRobots.push(rig);
    }

    for (const fan of FANS) {
      const isDescentTurbine = fan.z < -970 && fan.z > -1140 && fan.windRange === 0;
      const clone = isDescentTurbine ? buildExtractionTurbine() : assets.fanTemplate.clone(true);
      clone.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      const x = isDescentTurbine ? fan.x + (fan.x < 0 ? -2.3 : 0.9) : fan.x;
      clone.position.set(x, fan.yBase, fan.z);
      clone.rotation.y = fan.rotY;
      this.addCourseObject(clone);
      const rotor = clone.getObjectByName('Pivot_Rotor') ?? clone;
      this.animatedFans.push({ spec: fan, rotor });
    }
  }

  private buildBoostPadsAndTokens(assets: LoadedAssets) {
    const boostTex = assets.envTextures.get('boost_pad')!;
    const padMat = new THREE.MeshStandardMaterial({
      map: boostTex,
      roughness: 0.22,
      emissiveMap: boostTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.44,
    });

    for (const bp of BOOST_PADS) {
      this.pushStaticGeo(
        new RoundedBoxGeometry(bp.width + 0.32, 0.12, bp.length + 0.32, 2, 0.04),
        this.matDarkSteel,
        bp.x,
        bp.y + 0.02,
        bp.z,
        bp.slopePitchRad ?? 0,
        0,
        0,
        1,
        1,
        1,
        false
      );
      this.pushStaticGeo(
        new THREE.BoxGeometry(bp.width, 0.14, bp.length),
        padMat,
        bp.x,
        bp.y + 0.045,
        bp.z,
        bp.slopePitchRad ?? 0,
        0,
        0,
        1,
        1,
        1,
        false,
        4,
        true
      );
    }

    // Minted three-R deposit tokens: a metal rim and two legible faces, all
    // in one indexed primitive. Sidewall uses a reserved swatch on the map.
    const stamp=document.createElement('canvas');stamp.width=stamp.height=256;
    const c=stamp.getContext('2d')!;c.fillStyle='#e5a420';c.fillRect(0,0,256,256);
    c.fillStyle='#f5ce43';c.beginPath();c.arc(128,128,124,0,Math.PI*2);c.fill();
    c.strokeStyle='#31523a';c.lineWidth=5;c.beginPath();c.arc(128,128,102,0,Math.PI*2);c.stroke();
    c.fillStyle='#174b37';c.textAlign='center';c.textBaseline='middle';c.font='italic 900 103px PackDisplay';c.fillText('3R',126,130);
    for(let i=0;i<24;i++){c.save();c.translate(128,128);c.rotate(i*Math.PI/12);c.fillRect(-2,-117,4,8);c.restore();}
    const coinTex=new THREE.CanvasTexture(stamp);coinTex.colorSpace=THREE.SRGBColorSpace;
    const tokGeo=new THREE.CylinderGeometry(.45,.45,.12,24).rotateX(Math.PI/2);
    const uv=tokGeo.getAttribute('uv'),n=tokGeo.getAttribute('normal');
    for(let i=0;i<n.count;i++) if(Math.abs(n.getZ(i))<.8)uv.setXY(i,.01,.01);
    const tokMat=new THREE.MeshStandardMaterial({map:coinTex,roughness:.29,metalness:.45,
      emissiveMap:coinTex,emissive:0xffffff,emissiveIntensity:.19});

    for (const tok of ECO_TOKENS) {
      const m = new THREE.Mesh(tokGeo, tokMat);
      m.position.set(tok.x, tok.y, tok.z);
      m.castShadow = true;
      this.addCourseObject(m);
      m.userData.startY=tok.y; m.userData.heading=courseYaw(tok.z);
      this.tokenMeshes.set(tok.id, m);
    }
  }

  private buildCheckpointBanners() {
    const flagMat = new THREE.MeshStandardMaterial({
      color: PALETTE.emeraldGreenInt,
      emissive: new THREE.Color(PALETTE.emeraldGreenInt),
      emissiveIntensity: 0.22,
      roughness: 0.3,
    });

    for (const cp of CHECKPOINTS) {
      if (cp.index === 0) continue;
      for (const sx of [-1, 1]) {
        this.pushStaticGeo(new THREE.CylinderGeometry(0.14, 0.16, 5.2, 12), this.matDarkSteel, sx * 11.2, cp.respawnY + 2.0, cp.zTrigger);
        this.pushStaticGeo(new RoundedBoxGeometry(1.85, 0.92, 0.14, 2, 0.04), flagMat, sx * 10.2, cp.respawnY + 4.1, cp.zTrigger);
      }
    }
  }

  public update(raceTime: number, dt: number, cameraPos: THREE.Vector3, playerCollectedTokens?: Set<string>, station = cameraPos.z) {
    this.skyDome.position.set(cameraPos.x, cameraPos.y * 0.35, cameraPos.z);
    this.cullDistrict(cameraPos);
    for (const {object,center,reach} of this.distanceGroups) object.visible = cameraPos.distanceToSquared(center) < reach*reach;

    for (const ct of this.conveyorTextures) {
      ct.tex.offset.y = (ct.tex.offset.y + ct.speed * dt) % 1.0;
    }

    for (const sw of this.animatedSweepers) {
      sw.rotor.rotation.y = raceTime * sw.spec.angularVel;
    }

    for (const pb of this.animatedPushers) {
      const pose = getPusherPose(pb.spec, raceTime);
      coursePoint(pb.mesh.position, pose.x, pb.spec.yBase + pb.spec.height * 0.5, pb.spec.z);
    }

    for (const mp of this.animatedPlatforms) {
      const pose = getMovingPlatformPose(mp.spec, raceTime);
      coursePoint(mp.group.position, pose.x, pose.y, (mp.spec.zStart + mp.spec.zEnd) * 0.5);
    }

    for (const rol of this.animatedRollers) {
      rol.mesh.rotation.x = raceTime * rol.spec.spinSpeed;
    }

    for (const rob of this.animatedRobots) {
      rob.pose(raceTime);
    }

    for (const fan of this.animatedFans) {
      fan.rotor.rotation.z = raceTime * fan.spec.spinSpeed;
    }

    for (const [id, mesh] of this.tokenMeshes.entries()) {
      const collected = playerCollectedTokens ? playerCollectedTokens.has(id) : false;
      mesh.visible = !collected;
      if (!collected) {
        mesh.rotation.y = mesh.userData.heading + raceTime * 1.85;
        mesh.position.y = mesh.userData.startY + Math.sin(raceTime * 3.6 + mesh.position.z) * .075;
      }
    }
  }
}
