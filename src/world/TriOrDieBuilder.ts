import { sortingHead } from './mill/SortingHead';
import { blower,installWorks } from './mill/WorkingCells';
import { WORKS,drumDrive,type DriveKey } from '../config/shiftWorks';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { FACTIONS, PALETTE } from '../config/brand';
import {
  BOOST_PADS,
  CHECKPOINTS,
  DECK_SEGMENTS, deckCenterAt,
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
import { paintRaceSurface } from './RaceSurfacing';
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

import { buildJunctions } from './mill/JunctionWorks';
import { Jig, C, part, millFinish, railing } from './mill/Fabrication';
import { registerBedDetail } from '../core/FieldDetail';
import { buildCampus } from './mill/Campus';
import { landscape } from './mill/Estate';
import { installDrives } from './mill/DriveChains';
import { installSubworks } from './mill/Subworks';
import { installLine } from './mill/ProductionLine';
import { buildLineBed, beltStock } from './mill/LineBeds';
import { stockroom, Stockroom } from './mill/Stock';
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

  private readonly cullJunctions:ReturnType<typeof buildJunctions>;
  private readonly works: ReturnType<typeof installWorks>;
  private reversing:{tex:THREE.Texture;k:DriveKey}[]=[];
  private readonly driveBeds:ReturnType<typeof installDrives>;
  private readonly driveReturn: ReturnType<typeof installSubworks>;
  private readonly drivePlant: ReturnType<typeof installLine>;
  private readonly cullCampus: ReturnType<typeof buildCampus>;
  private readonly cullDistrict: ReturnType<typeof buildFoundryDistrict>;
  private campusBounds?: THREE.Box3;
  // Lazily survey the installed world, including ordinarily culled branches.
  // The valley and horizon ground are scenery, not the extents of the factory.
  inspectionBounds() {
    if (!this.campusBounds) {
      this.root.updateWorldMatrix(true,true);
      const bounds = new THREE.Box3();
      for (const o of this.root.children) if (!o.userData.horizon) bounds.expandByObject(o);
      this.campusBounds = bounds;
    }
    return this.campusBounds;
  }
  private readonly distanceGroups: Array<{ object: THREE.Object3D; center: THREE.Vector3; reach: number }> = [];

  private readonly millPaint: THREE.MeshStandardMaterial;
  private readonly stock: Stockroom;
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
    this.millPaint=millFinish(assets);this.stock=stockroom(this.millPaint);

    this.skyDome = this.buildSkyDome(assets);
    scene.add(this.skyDome);

    this.buildIndustrialBasinAndGround();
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

    this.driveReturn=installSubworks(this.root,this.millPaint,this.stock);
    this.drivePlant=installLine(this.root,assets,this.millPaint,this.stock);
    this.flushStaticBatches();
    // Near-field steelwork, roller details and heavy assemblies need not be
    // submitted from three folds away. The district retains its long skyline.
    this.root.updateMatrixWorld(true);
    for (const object of this.root.children) {
      const sphere = new THREE.Box3().setFromObject(object).getBoundingSphere(new THREE.Sphere());
      if (!sphere.isEmpty() && sphere.radius < 125 && !Array.from(this.tokenMeshes.values()).includes(object as THREE.Mesh)) {
        this.distanceGroups.push({object,center:sphere.center,reach:sphere.radius+(sphere.radius<3?66:sphere.radius<9?108:185)});
      }
    }
    this.cullJunctions=buildJunctions(this.root,this.millPaint,assets);
    this.works=installWorks(this.root,this.millPaint,assets,this.stock);
    this.driveBeds=installDrives(this.root,this.millPaint);
    this.cullDistrict = buildFoundryDistrict(this.root,assets);
    this.cullCampus=buildCampus(this.root,this.millPaint,assets);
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

  private buildIndustrialBasinAndGround() {
    const outerGeo = new THREE.PlaneGeometry(3100, 3100);
    outerGeo.rotateX(-Math.PI * 0.5);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x899b7f,
      roughness: 0.90,
      metalness: 0.04,
    });
    const outerGround = new THREE.Mesh(outerGeo, outerMat);
    outerGround.position.set(160, -12.50, -210);
    outerGround.userData.horizon = true;
    this.root.add(outerGround);

    landscape(this.root,this.millPaint);
  }

  private buildDecksAndGuardrails(assets: LoadedAssets) {
    const concrete=paintRaceSurface('concrete');
    const texTrackNorm = assets.envTextures.get('concrete_track_norm')!;
    const texTrackRough = assets.envTextures.get('concrete_track_rough')!;
    const start = DECK_SEGMENTS[0];
    const texStart = paintStartingGrid(start.width, start.zStart, start.zEnd);
    const tread=beltStock();

    const deckMatCache = new Map<string, THREE.MeshStandardMaterial>();
    const getTrackMat = (slopeLen: number): THREE.MeshStandardMaterial => {
      const repY = Math.max(1, Math.round(slopeLen / 17));
      const key = `${repY}_concrete`;
      let mat = deckMatCache.get(key);
      if (!mat) {
        const alb = this.cloneTiledTexture(concrete.map, 1, repY);
        const nrm = this.cloneTiledTexture(texTrackNorm, 1, repY, true);
        const rgh = this.cloneTiledTexture(concrete.roughnessMap, 1, repY, true);
        mat = new THREE.MeshPhysicalMaterial({
          map: alb,
          normalMap: nrm,
          normalScale: new THREE.Vector2(0.28, 0.28),
          roughnessMap: rgh,
          roughness: 1.0,
          clearcoat: .11,
          clearcoatRoughness: 0.34,
          metalness: 0.04,
          color: 0xffffff,
          envMapIntensity: .67,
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

    const treadCache=new Map<string,THREE.MeshStandardMaterial>();
    const movingTread=(length:number,vz:number,k?:DriveKey)=>{const pitch=2.8,key=`${length.toFixed(2)}:${vz}:${k??0}`;let m=treadCache.get(key);if(!m){const map=this.cloneTiledTexture(tread,1,length/pitch);if(k)this.reversing.push({tex:map,k});else this.conveyorTextures.push({tex:map,speed:vz/pitch});m=new THREE.MeshStandardMaterial({map,roughness:.70,metalness:.08});treadCache.set(key,m);}return m;};

    for (const seg of DECK_SEGMENTS) {
      const dz = seg.zStart - seg.zEnd;
      const dy = seg.yEnd - seg.yStart;
      const slopeLen = Math.hypot(dz, dy);
      const pitchRad = Math.atan2(dy, dz);
      const midZ = (seg.zStart + seg.zEnd) * 0.5;
      const midY = (seg.yStart + seg.yEnd) * 0.5;

      const engineered=seg.section>=2;
      const bed=engineered?buildLineBed(seg,this.millPaint):null;
      if(bed){registerBedDetail(bed.mesh.geometry,buildLineBed(seg,this.millPaint,true).mesh.geometry);this.root.add(bed.mesh);}
      const slices = Math.max(1, Math.ceil(slopeLen / 2.8));
      const deckQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitchRad, 0, 0));
      const localToWorld = (lx: number, ly: number, lz: number): THREE.Vector3 =>
        new THREE.Vector3(lx, ly, lz).applyQuaternion(deckQuat).add(new THREE.Vector3(seg.xCenter, midY, midZ));
      if(!bed||bed.driven){
        let mat:THREE.MeshStandardMaterial;
        if(seg.surface==='start_grid')mat=matStartDeck;
        else if(seg.surface==='start_ramp')mat=matStartRamp;
        else mat=bed?movingTread(slopeLen,seg.conveyorVelZ??0,seg.driveKey):getTrackMat(slopeLen);
        const top=new THREE.PlaneGeometry(seg.width-(bed?.driven ? .29 : 0),slopeLen+(bed?0:.08),1,slices);
        top.rotateX(-Math.PI/2+pitchRad);top.translate(seg.xCenter,midY,midZ);
        if(seg.xEnd!==undefined){const p=top.getAttribute('position');for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+deckCenterAt(seg,p.getZ(i))-seg.xCenter);}
        this.warpGeometry(top);
        const m=new THREE.Mesh(top,mat);m.name=seg.id;m.receiveShadow=true;this.root.add(m);
      }
      if(seg.surface==='finish'){
        const f=new Jig(),w=seg.width,rows=4,cols=32,p=w/cols;
        for(let row=0;row<rows;row++)for(let k=0;k<cols;k++){
          const x=(k-cols/2)*p,z=FINISH_Z+p*(2-row),y=seg.yStart+.037;
          f.quad([x,y,z],[x+p,y,z],[x+p,y,z-p],[x,y,z-p],(k+row)%2?C.ink:C.white);
        }
        for(const side of [-1,1])f.box(0,seg.yStart+.025,FINISH_Z+side*(2*p+.14),w,.027,.20,C.gold);
        this.root.add(f.finish(this.millPaint,'Ligne de chronométrage',true));
      }
      if(!bed){this.pushStaticGeo(new THREE.BoxGeometry(seg.width,.92,slopeLen+.06,1,1,slices),this.matConcreteWarm,seg.xCenter,midY-.466*Math.cos(pitchRad),midZ-.466*Math.sin(pitchRad),pitchRad);}
      const overlay=seg.id.includes('_belt_');
      const overReturn=seg.id==='s3_short_span'||seg.id==='s3_short_return';
      if(overReturn){ // Suspended from the side cassette frames; no central
        // concrete pier through the running or camera envelope of the trough.
        const bracket=new Jig();for(let z=seg.zStart-2.2;z>seg.zEnd;z-=6.7){
          const y=seg.yStart+dy*(seg.zStart-z)/dz;
          for(const hand of [-1,1]){
            bracket.span([hand*3.55,.88,z],[hand*2.1,y-.49,z],.22,.34,C.jade);
            bracket.span([hand*3.55,.56,z-.56],[hand*2.11,y-.49,z],.16,.19,C.zinc);
          }bracket.span([-2.29,y-.54,z],[2.29,y-.54,z],.21,.35,C.iron);
        }this.root.add(bracket.finish(this.millPaint,'Consoles de la recette',true));}
      if(!overReturn&&!overlay&&seg.section!==4&&!seg.id.includes('_dispatch_')&&!seg.id.includes('_crown_')){
        const count=Math.max(1,Math.round(slopeLen/16));
        for(let i=0;i<count;i++){
          const t=(i+.5)/count,y=THREE.MathUtils.lerp(seg.yStart,seg.yEnd,t)-1.48,z=THREE.MathUtils.lerp(seg.zStart,seg.zEnd,t);
          const sides=seg.width>12?[-.33,.33]:[0];
          for(const k of sides){const x=deckCenterAt(seg,z)+k*seg.width,h=y+10.45;
            this.pushStaticGeo(new THREE.BoxGeometry(1.34,h,1.76),this.matConcreteWarm,x,y-h/2,z);
            this.pushStaticGeo(new THREE.BoxGeometry(2.0,.49,2.17),this.matEmeraldSteel,x,y-.16,z);}
          this.pushStaticGeo(new THREE.BoxGeometry(seg.width*.94,.50,1.22),this.matDarkSteel,deckCenterAt(seg,z),y+.25,z);
        }
      }
      if(seg.conveyorVelZ && !seg.id.includes('_crown_') && !seg.id.includes('_mail_') && !seg.id.includes('short')&&!overlay){
        const sign=seg.xCenter<0?-1:1,block=part(assets.toolroom,'Motor_M7');
        block.position.copy(localToWorld(sign*(seg.width*.5+.36),-.48,slopeLen*.5-1.35));block.rotation.y=sign>0?Math.PI:0;this.addCourseObject(block);
      }

      if (seg.surface === 'start_grid' || seg.surface === 'start_ramp') continue;

      if(seg.xEnd!==undefined){
        if(!seg.hasLeftRail&&!seg.hasRightRail)continue;
        // The guard follows the skew bed, not the upstream x coordinate.
        const j=new Jig();for(const side of [-1,1]){
          if(side<0?!seg.hasLeftRail:!seg.hasRightRail)continue;
          const p=(x:number,y:number,z:number):[number,number,number]=>[x+side*(seg.width*.5-.16),y,z];
          const inlet=WORKS.find(m=>m.kind==='feed'&&m.bed===seg.id&&m.side===side);
          const at=(z:number)=>p(deckCenterAt(seg,z),seg.yStart+dy*(seg.zStart-z)/dz,z);
          if(inlet){const a=inlet.z+inlet.d/2+.35,b=inlet.z-inlet.d/2-.35;railing(j,at(seg.zStart),at(a));railing(j,at(b),at(seg.zEnd));
            const p0=at(a),p1=at(b);p0[1]+=Math.max(inlet.h+.26,1.17);p1[1]+=Math.max(inlet.h+.26,1.17);j.span(p0,p1,.15,.13,C.gold);}
          else railing(j,at(seg.zStart),at(seg.zEnd));
        }this.root.add(j.finish(this.millPaint,'Lisses biaisées • '+seg.id,true));continue;
      }
      // Batched Tubular Yellow Safety Guardrails + Dark-Steel Footplates
      for (const side of [-1, 1]) {
        if ((side < 0 && !seg.hasLeftRail) || (side > 0 && !seg.hasRightRail)) continue;
        const rx = side * (seg.width * 0.5 - 0.16);

        // The shoes pass through two low bearing pockets, not through a rail.
        // A continuous high hoop still marks the same lateral track limit.
        const ports=WORKS.filter(m=>m.z<=seg.zStart&&m.z>=seg.zEnd&&Math.abs(m.y-midY)<4&&m.side===side&&
          (m.kind==='ram'||m.kind==='feed'&&Math.abs(seg.xCenter+rx-m.x)<m.travel+m.w/2+.14)).sort((a,b)=>b.z-a.z);
        if(ports.length){const rail=new Jig(),x=seg.xCenter+rx,at=(z:number,h=0):[number,number,number]=>[x,seg.yStart+dy*(seg.zStart-z)/dz+h,z];
          let from=seg.zStart;
          for(const port of ports){const a=Math.min(from,port.z+port.d*.5+.41),b=Math.max(seg.zEnd,port.z-port.d*.5-.41);
            if(from>a)railing(rail,at(from),at(a));from=b;
            const hoop=Math.max(1.17,port.h+.23);rail.span(at(a,hoop),at(b,hoop),.14,.12,C.gold);for(const z of [a,b])rail.span(at(z,.035),at(z,hoop),.13,.14,C.gold);}
          if(from>seg.zEnd)railing(rail,at(from),at(seg.zEnd));
          this.root.add(rail.finish(this.millPaint,'Passages de tiges • '+seg.id,true));continue;}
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
    for (const b of STATIC_BARRIERS) {
      if(b.style==='divider') {
        // Folded-steel splitter: sloping base and replaceable wear rail,
        // contained in the existing box envelope.
        const j=new Jig(),h=b.height,w=b.width,d=b.depth;
        j.web([[-w*.49,.02],[w*.49,.02],[w*.49,h*.18],[w*.34,h*.67],[w*.31,h*.94],[-w*.31,h*.94],[-w*.34,h*.67],[-w*.49,h*.18]],0,d-.025,C.iron,.015);
        j.box(0,h*.96,0,w*.64,h*.08,d-.039,C.gold);j.box(0,h*.39,d*.5,w*.68,h*.48,.03,C.cream);
        const m=j.finish(this.millPaint,'Séparateur • '+b.id);m.position.set(b.x,b.yBase,b.z);this.addCourseObject(m);
        continue;
      }
      const check=b.id.startsWith('b_s3_'),deflect=b.id.startsWith('b_s8_');
      const shoe=part(assets.toolroom,check?'Stop_CV':deflect?'Deflector_D8':'Buffer_H2');shoe.name='Butée • '+b.id;
      shoe.scale.set(b.width/3,b.height/(check ? .82 : 1.5),b.depth/(check ? .79 : 1.41));shoe.position.set(b.x,b.yBase,b.z);shoe.rotation.y=b.rotY??0;this.addCourseObject(shoe);
    }
  }

  private buildDynamicMachinery(assets: LoadedAssets) {
    const texSweepDecal = assets.envTextures.get('sweeper_zone_decal')!;

    const matSweepDecal = new THREE.MeshBasicMaterial({
      map: texSweepDecal,
      transparent: true,
      opacity: 0.59,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    for (const sw of SWEEPERS) {
      const scale=sw.scale??1,clone=new THREE.Group();clone.name='Répartiteur • '+sw.id;
      const foot=part(assets.toolroom,'Bearing_DR');foot.scale.setScalar(scale);clone.add(foot);
      const rotor=new THREE.Group();rotor.position.y=.78*scale;clone.add(rotor);
      const boss=part(assets.toolroom,'Rotor_DR');boss.scale.setScalar(scale);rotor.add(boss);
      for(let k=0;k<4;k++){const blade=part(assets.toolroom,'Wing_DR');blade.rotation.y=k*Math.PI/2;blade.scale.set(sw.armRadius/3,scale,scale);rotor.add(blade);}
      clone.position.set(sw.x,sw.yBase,sw.z);this.addCourseObject(clone);this.animatedSweepers.push({spec:sw,rotor});

      const diam = sw.armRadius * 2.08;
      const decalGeo = new THREE.PlaneGeometry(diam, diam);
      decalGeo.rotateX(-Math.PI * 0.5);
      const decal = new THREE.Mesh(decalGeo, matSweepDecal);
      decal.position.set(sw.x, sw.yBase + 0.02, sw.z);
      this.addCourseObject(decal);
    }

    for (const [index,pb] of PUSHER_BLOCKS.entries()) {
      const mesh=new THREE.Group();mesh.name=(pb.cargo?'Transfert colis • ':'Navette du compacteur • ')+pb.id;
      if(pb.cargo)mesh.add(this.stock(index,pb.width,pb.height,pb.depth));
      else {
        const shoe=part(assets.toolroom,'Buffer_H2');shoe.position.y=-pb.height/2;shoe.scale.set(pb.width/3,pb.height/1.5,pb.depth/1.41);mesh.add(shoe);
        for(const side of [-1,1])this.pushStaticGeo(new THREE.BoxGeometry(pb.amplitudeX*2+pb.width,.035,.095),this.matBrushedAlu,pb.xBase,pb.yBase+.018,pb.z+side*.48);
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
      const socket=new Jig(),mid=(mp.zStart+mp.zEnd)*.5,by=mp.yBase;
      for(const k of [-1,1]){const x=mp.xBase+k*mp.width*.37;socket.box(x,(by-3.15-10.61)/2,mid,.68,by-3.15+10.61,.92,C.iron);socket.box(x,by-3.04,mid,1.18,.28,1.38,C.jade);
        if(mp.moveAxis==='y')socket.rod([x,by-3,mid],[x,by-1.48,mid],.322,C.leaf,.322,20);
        else socket.span([x-mp.amplitude,by-2.18,mid],[x+mp.amplitude,by-2.18,mid],.32,.35,C.zinc,1);}
      this.root.add(socket.finish(this.millPaint,'Berceau du levage • '+mp.id,true));
      const j=new Jig(),half=mp.width/2,rows=Math.ceil(dz/1.18);
      for(let n=0;n<rows;n++){const z=-dz/2+(n+.5)*dz/rows;
        j.box(0,-.13,z,mp.width-.18,.25,dz/rows-.045,n%3===0?C.cream:C.zinc,1);
        for(const s of [-1,1]){j.box(s*(half-.22),.002,z,.18,.015,dz/rows*.64,C.gold);j.rod([s*(half-.54),-.02,z],[s*(half-.54),.012,z],.064,C.iron,.064,6);}}
      for(const s of [-1,1]){j.box(s*(half-.12),-.47,0,.23,.93,dz,C.blue);j.box(s*(half-.10),-.15,0,.25,.19,dz,C.gold);}
      for(const offset of [-.38,0,.38])j.box(0,-.75,dz*offset,mp.width-.1,.37,.49,C.ink);
      for(const x of [-half*.74,half*.74])j.rod([x,-2.14,0],[x,-.79,0],.23,C.zinc,.23,16,1);
      grp.name='Table mobile • '+mp.id;grp.add(j.finish(this.millPaint,'Plateau assemblé'));

      grp.position.set(mp.xBase, mp.yBase, (mp.zStart + mp.zEnd) * 0.5);
      this.addCourseObject(grp);
      this.animatedPlatforms.push({ spec: mp, group: grp });
    }

    for (const rol of ROLLERS) {
      const j=new Jig(),w=rol.width,r=rol.radius;
      j.rod([-w/2,0,0],[w/2,0,0],r*.81,C.zinc,r*.81,28,1);
      for(let k=0;k<7;k++){const x=-w/2+w*k/7;j.rod([x+.028,0,0],[x+w/7-.028,0,0],r,k%3===1?C.gold:C.tyre,r,28,k%3===1?0:2);}
      for(let k=0;k<4;k++){const a=k*Math.PI/2;j.span([-w*.48,r*.99*Math.cos(a),r*.99*Math.sin(a)],[w*.48,r*.99*Math.cos(a),r*.99*Math.sin(a)],.05,.055,C.cream);}
      const mesh=j.finish(this.millPaint,'Tambour de renvoi • '+rol.id);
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

    const enamel=new THREE.MeshStandardMaterial({map:assets.envTextures.get('work_enamels'),roughness:.51,metalness:.15});
    for (const rob of ROBOT_ARMS) {
      if (rob.id === 'rob_start_L' || rob.id === 'rob_start_R') continue;
      const rig = rob.cycle?sortingHead(assets.toolroom,rob,this.stock,this.millPaint,enamel):assembleRobotArm(assets.toolroom,rob,this.stock,rob.id.endsWith('_1')||rob.id.endsWith('_3'));
      this.addCourseObject(rig.arm);
      this.animatedRobots.push(rig);
    }

    for (const fan of FANS) {
      const isDescentTurbine = fan.z < -970 && fan.z > -1140 && fan.windRange === 0;
      const clone = isDescentTurbine ? buildExtractionTurbine() : blower(fan,this.millPaint,enamel);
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
      const rotor = clone.getObjectByName('Pivot_Rotor');
      if(rotor){this.animatedFans.push({spec:fan,rotor});
        const bed=new Jig(),base=-10.63-fan.yBase;bed.box(0,base*.5,-.38,4.41,-base,2.76,0x738381);bed.box(0,-.21,-.38,4.65,.42,2.98,C.iron);clone.add(bed.finish(this.millPaint,'Massif du ventilateur'));}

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

  public update(raceTime: number, dt: number, cameraPos: THREE.Vector3, playerCollectedTokens?: Set<string>, station = cameraPos.z, survey = false) {
    this.skyDome.position.set(cameraPos.x, survey ? cameraPos.y : cameraPos.y * 0.35, cameraPos.z);
    this.cullDistrict(cameraPos,survey);this.cullCampus(cameraPos,survey);this.cullJunctions(station,cameraPos,survey);
    this.works.update(raceTime,station,survey);
    for(const {tex,k} of this.reversing)tex.offset.y=(drumDrive(k,raceTime).distance/2.8)%1;
    this.driveBeds(raceTime,station,survey);this.drivePlant(raceTime,station,survey);this.driveReturn(raceTime,station,survey);
    for (const {object,center,reach} of this.distanceGroups) object.visible = survey || cameraPos.distanceToSquared(center) < reach*reach;

    for (const ct of this.conveyorTextures) {
      ct.tex.offset.y = (ct.speed * raceTime) % 1.0;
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
