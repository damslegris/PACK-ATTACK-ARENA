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

type MaterialSet = THREE.Material | THREE.Material[];
interface DetailSlot {
  mesh: THREE.Mesh; hi: THREE.BufferGeometry; lo: THREE.BufferGeometry;
  center: THREE.Vector3; distance: number;
}

export class FieldDetail {
  private surfaces: Array<{mesh:THREE.Mesh; hi:MaterialSet; lo?:MaterialSet}> = [];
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
    const result = new THREE.MeshLambertMaterial({
      color: m.color, map: m.map, vertexColors: m.vertexColors, emissive: m.emissive,
      emissiveMap: m.emissiveMap, emissiveIntensity: m.emissiveIntensity,
      lightMap: m.lightMap, lightMapIntensity: m.lightMapIntensity,
      transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite, side: m.side,
      alphaMap: m.alphaMap, alphaTest: m.alphaTest, polygonOffset: m.polygonOffset,
      polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits,
    });
    result.name = m.name + ' / fluide';
    this.proxies.set(m, result);
    return result;
  };

  private slot(mesh: THREE.Mesh): DetailSlot | null {
    const hi = mesh.geometry as THREE.BufferGeometry, lo = fieldIndex.get(hi);
    if (!lo) return null;
    const sphere = hi.boundingSphere!;
    return {mesh, hi, lo, center: sphere.center.clone().applyMatrix4(mesh.matrixWorld), distance: hi.userData.bed ? 34+sphere.radius : 35+sphere.radius*1.4};
  }

  plant(group: THREE.Object3D) {
    group.updateWorldMatrix(true, true);
    group.traverse(m => {
      if (!(m instanceof THREE.Mesh)) return;
      this.surfaces.push({mesh:m, hi:m.material});
      const slot = this.slot(m);
      if (slot) this.staticSlots.push(slot);
    });
    this.setFluid(this.fluid);
  }

  cast(roots: THREE.Object3D[], portrait = false) {
    this.actorSlots = [];
    this.glass.clear();
    this.portrait = portrait;
    for (const root of roots) root.traverse(m => {
      if (!(m instanceof THREE.Mesh)) return;
      const slot = this.slot(m);
      if (slot) {
        slot.center = root.position; // local racer root is in world coordinates
        slot.distance = 16;
        this.actorSlots.push(slot);
      }
      for (const mat of (Array.isArray(m.material) ? m.material : [m.material])) {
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
      if (fluid && !s.lo) s.lo = Array.isArray(s.hi) ? s.hi.map(this.proxy) : this.proxy(s.hi);
      s.mesh.material = fluid ? s.lo! : s.hi;
    }
  }

  update(camera: THREE.Camera, plan=false) {
    for (const s of this.staticSlots) s.mesh.geometry =
      !plan && ((this.fluid && !s.hi.userData.bed) || camera.position.distanceToSquared(s.center) > s.distance ** 2) ? s.lo : s.hi;
    for (const s of this.actorSlots) s.mesh.geometry = !this.portrait &&
      (this.fluid || camera.position.distanceToSquared(s.center) > s.distance ** 2) ? s.lo : s.hi;
  }
}
