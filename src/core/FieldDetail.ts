import {nearestCoursePoint} from '../config/courseSpace';
import {HallLight} from './HallLight';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { localAsset } from './LocalAssets';
import * as THREE from 'three';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';

const fieldIndex = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>();

// Procedural running-stock silhouettes keep their near mesh even on Fluide.
export function registerBedDetail(full:THREE.BufferGeometry,distant:THREE.BufferGeometry){fieldIndex.set(full,distant);full.userData.bed=true;}

/** Build a second index stream, not a second model. Material slots, UVs,
 * normals and vertex paint are still the originals from the glTF. */
export async function loadFieldIndices() {
  const res = await fetch(localAsset('assets/art/plant/field-indices.bin'));
  if (!res.ok) throw Error('Index de détail indisponible');
  const data = await res.arrayBuffer();
  const offset = new DataView(data).getUint32(4, true);
  const entries: Record<string, [number, number, number]> = JSON.parse(
    new TextDecoder().decode(new Uint8Array(data, 8, offset - 8))
  );
  return (file: string, asset: GLTF) => asset.scene.traverse(obj => {
    if (!(obj instanceof THREE.Mesh) || fieldIndex.has(obj.geometry)) return;
    const ref = asset.parser.associations.get(obj) as {meshes?:number; primitives?:number} | undefined;
    const row = ref && entries[`${file}:${ref.meshes}:${ref.primitives ?? 0}`];
    if (!row) return;
    const hi = obj.geometry as THREE.BufferGeometry, lo = new THREE.BufferGeometry();
    for (const [k, v] of Object.entries(hi.attributes)) lo.setAttribute(k, v);
    lo.morphAttributes=hi.morphAttributes;lo.morphTargetsRelative=hi.morphTargetsRelative;
    const [at, n, size] = row;
    const indices = size === 2 ? new Uint16Array(data, offset + at, n) : new Uint32Array(data, offset + at, n);
    lo.setIndex(new THREE.BufferAttribute(indices, 1));
    if (!hi.boundingSphere) hi.computeBoundingSphere();
    lo.boundingSphere = hi.boundingSphere;
    lo.boundingBox = hi.boundingBox;
    fieldIndex.set(hi, lo);
  });
}

/** Only weld draw *submissions* inside a rigid GLB link. No vertex welding,
 * transform baking across a joint, material approximation or new bounds for
 * the whole machine. Keep the two original index streams in the same order. */
export function batchRigidLinks(root: THREE.Object3D) {
  const links: THREE.Object3D[] = [];root.traverse(o=>links.push(o));
  for(const link of links){const buckets = new Map<string, THREE.Mesh[]>();
    for(const obj of link.children){if(!(obj instanceof THREE.Mesh)||obj.children.length||Array.isArray(obj.material)||obj.material.transparent)continue;
      obj.updateMatrix(); if(!obj.matrix.equals(identity)||!obj.geometry.index||obj.geometry.morphAttributes.position)continue;
      const g=obj.geometry;const key=obj.material.uuid+Object.keys(g.attributes).sort().map(k=>k+g.attributes[k].itemSize).join(':');
      const list=buckets.get(key)??[];list.push(obj);buckets.set(key,list);}
    for(const parts of buckets.values()){if(parts.length<2)continue;
      const gs=parts.map(m=>m.geometry as THREE.BufferGeometry);const hi=mergeGeometries(gs);if(!hi)continue;
      let offset=0;const ix:number[]=[];for(const g of gs){const index=(fieldIndex.get(g)??g).index!;for(let i=0;i<index.count;i++)ix.push(offset+index.getX(i));offset+=g.attributes.position.count;}
      hi.computeBoundingSphere();const lo=new THREE.BufferGeometry();for(const [key,a] of Object.entries(hi.attributes))lo.setAttribute(key,a);lo.setIndex(ix);lo.boundingSphere=hi.boundingSphere;fieldIndex.set(hi,lo);
      const m=new THREE.Mesh(hi,parts[0].material);m.name='Garnitures solidaires · '+(parts[0].material as THREE.Material).name;link.remove(...parts);link.add(m);}
  }
}
const identity=new THREE.Matrix4();

type MaterialSet = THREE.Material | THREE.Material[];
interface DetailSlot {
  mesh: THREE.Mesh; hi: THREE.BufferGeometry; lo: THREE.BufferGeometry;
  center: THREE.Vector3; radius: number; feature:number; station?:number; reach?:number; actor?:THREE.Object3D; hero?:boolean;
}

export class FieldDetail {
  readonly hall=new HallLight();
  private surfaces: Array<{mesh:THREE.Mesh; hi:MaterialSet; lo?:MaterialSet; keep:boolean; cast:boolean; localCaster:boolean}> = [];
  private proxies = new WeakMap<THREE.Material, THREE.Material>();
  private staticSlots: DetailSlot[] = [];
  private actorSlots: DetailSlot[] = [];
  private glass = new Set<THREE.MeshPhysicalMaterial>();
  private portrait = false;
  private fluid = false;

  private proxy = (m: THREE.Material): THREE.Material => {
    if (!(m instanceof THREE.MeshStandardMaterial)) return m;
    const found = this.proxies.get(m);
    if (found) return found;
    // Single-lobe GGX + the same filtered sky as the hero material. Fluid
    // omits secondary lobes, per-pixel grain and the full shadow/SSR passes;
    // printing, F0 and the distinction between metal and dielectric survive.
    const result = new THREE.MeshStandardMaterial({
      roughness: THREE.MathUtils.clamp(m.roughness*(m.roughnessMap?.73:1),.23,.97),
      metalness:m.metalness, envMapIntensity:m.envMapIntensity,
      aoMap:m.aoMap,aoMapIntensity:m.aoMapIntensity,
      color: m.color, map: m.map, vertexColors: m.vertexColors, emissive: m.emissive,
      emissiveMap: m.emissiveMap, emissiveIntensity: m.emissiveIntensity,
      lightMap: m.lightMap, lightMapIntensity: m.lightMapIntensity,
      transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite, side: m.side,
      alphaMap: m.alphaMap, alphaTest: m.alphaTest, polygonOffset: m.polygonOffset,
      polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits,
    });
    if(m.userData.stockAtlas){
      result.customProgramCacheKey=()=>m.userData.running?'fluid/track10':'fluid/cell10';
      result.onBeforeCompile=s=>{
        s.vertexShader='attribute float millStock;varying vec2 stockRM;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
          vec2 spec[8]=vec2[8](vec2(.41,.12),vec2(.32,.84),vec2(.83,.012),vec2(.87,0.),vec2(.54,.72),vec2(.47,.48),vec2(.81,.01),vec2(.22,.055));stockRM=spec[int(millStock+.5)];${m.userData.running?'stockRM.x=max(.49,stockRM.x*.87+.12);':''}`);
        s.fragmentShader='varying vec2 stockRM;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=stockRM.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=stockRM.y;');};}
    this.hall.surface(result,true);
    result.name = m.name + ' / fluide GGX';
    this.proxies.set(m, result);
    return result;
  };

  private slot(mesh: THREE.Mesh): DetailSlot | null {
    const hi = mesh.geometry as THREE.BufferGeometry, lo = fieldIndex.get(hi);
    if (!lo) return null;
    if(!hi.boundingSphere)hi.computeBoundingSphere();const sphere=hi.boundingSphere!;
    const radius=sphere.radius*mesh.matrixWorld.getMaxScaleOnAxis();
    return {mesh,hi,lo,center:sphere.center.clone().applyMatrix4(mesh.matrixWorld),radius,
      feature: hi.userData.bed ? .115 : THREE.MathUtils.clamp(radius*.014,.018,.21)};
  }

  plant(group: THREE.Object3D) {
    group.updateWorldMatrix(true, true);
    group.traverse(m => {
      if (!(m instanceof THREE.Mesh)) return;
      for(const mat of (Array.isArray(m.material)?m.material:[m.material]))this.hall.surface(mat);
      const g=m.geometry, working=!!m.userData.working;
      const materials=Array.isArray(m.material)?m.material:[m.material];
      const keep=working || !!g.userData.bed || materials.some(v=>v.isMeshStandardMaterial && !!v.emissiveMap);
      this.surfaces.push({mesh:m,hi:m.material,keep,cast:m.castShadow,localCaster:working});
      const slot = this.slot(m);
      if(slot){const q=nearestCoursePoint(slot.center.x,slot.center.z);
        if(keep||Math.abs(q.x)<14+Math.min(slot.radius,15)){slot.station=m.userData.routeZ??q.z;slot.reach=m.userData.routeReach??Math.min(slot.radius,26);}
        this.staticSlots.push(slot);}
    });
    this.setFluid(this.fluid);
  }

  previews(){
    // Only leaf meshes: compileAsync traverses descendants. One representative
    // of the most frequently shared materials first, in their actual scene.
    const counts=new Map<THREE.Material,{mesh:THREE.Mesh,n:number}>();
    for(const {mesh} of this.surfaces){const mat=mesh.material;if(mesh.children.length||Array.isArray(mat))continue;
      const row=counts.get(mat);if(row)row.n++;else counts.set(mat,{mesh,n:1});}
    return [...counts.values()].sort((a,b)=>b.n-a.n).slice(0,12).reverse().map(x=>x.mesh);
  }

  cast(roots: THREE.Object3D[], portrait = false, hero?:THREE.Object3D) {
    this.actorSlots = [];
    this.glass.clear();
    this.portrait = portrait;this.hall.enable(!portrait);
    for (const root of roots) root.traverse(m => {
      if (!(m instanceof THREE.Mesh)) return;
      const slot = this.slot(m);
      if (slot) {
        slot.actor=root;slot.center = root.position; // local racer root is in world coordinates
        slot.radius=.65;slot.feature=.058;slot.hero=root===hero;
        this.actorSlots.push(slot);
      }
      for (const mat of (Array.isArray(m.material) ? m.material : [m.material])) {
        this.hall.surface(mat);
        if (mat instanceof THREE.MeshPhysicalMaterial && (mat.transmission > 0 || mat.userData.clearGlass)) {
          mat.userData.clearGlass ??= mat.transmission;
          this.glass.add(mat);
        }
      }
    });
    this.glassQuality();
  }

  private glassQuality() {
    // At racing distance the coloured heel/neck subtend just a few pixels.
    // Thin tinted glass + the PMREM highlight does not require rendering the
    // ENTIRE field a second time. Restore volume refraction on the turntable.
    const refract = this.portrait && !this.fluid;
    for (const mat of this.glass) {
      mat.transmission = refract ? mat.userData.clearGlass : 0;
      mat.opacity = refract ? 1 : .85;
      mat.transparent = !refract;
      mat.depthWrite = refract;
      mat.needsUpdate = true;
    }
  }

  setFluid(fluid: boolean) {
    this.fluid = fluid;
    this.glassQuality();
    for (const s of this.surfaces) {
      // Only live, nearby working volumes feed Fluid's compact PCF. Static
      // hall shielding remains in the directional field; never freeze a jaw.
      s.mesh.castShadow=fluid?s.localCaster&&s.cast:s.cast;
      if (fluid && !s.keep && !s.lo) s.lo = Array.isArray(s.hi) ? s.hi.map(this.proxy) : this.proxy(s.hi);
      s.mesh.material = fluid && !s.keep ? s.lo! : s.hi;
    }
  }

  update(camera: THREE.Camera, survey=false,station?:number,speed=0) {
    // Project the smallest distinctive feature (metres) into CSS pixels.
    // CSS rather than internal pixels prevents a resolution change causing a
    // second, simultaneous cut. Keep both index streams on the same vertices.
    const focal=.5*window.innerHeight*camera.projectionMatrix.elements[5];
    const perspective=!(camera as THREE.OrthographicCamera).isOrthographicCamera;
    const threshold=survey?.67:this.fluid?1.65:1.0;
    const choose=(s:DetailSlot,protect=false)=>{
      const z=perspective?Math.max(.25,camera.position.distanceTo(s.center)-s.radius*.85):1;
      const px=s.feature*focal/z,gate=threshold*(s.mesh.geometry===s.hi?.84:1.16);
      // Include the bed's length, and hysteresis in time-to-contact. The
      // hero and rivals within a few seconds don't dissolve during a boost.
      const target=s.actor?.userData.raceStation??s.station, ahead=(station??Infinity)-(target??-Infinity);
      const reach=s.reach??s.radius,window=20+2.45*speed+(s.mesh.geometry===s.hi?7:0);
      const tactical=!survey&&ahead>=-reach-9&&ahead<=reach+window;
      s.mesh.geometry=protect||tactical||px>=gate?s.hi:s.lo;
    };
    if(!this.portrait)for (const s of this.staticSlots)choose(s);
    for (const s of this.actorSlots)choose(s,this.portrait||!!s.hero);
  }
}
