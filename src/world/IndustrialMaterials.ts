import * as THREE from 'three';
import { PALETTE } from '../config/brand';

const MATERIAL_TEXTURES = [
  'precast_color', 'precast_normal', 'precast_orm',
  'powder_color', 'powder_normal', 'powder_orm',
  'alloy_color', 'alloy_normal', 'alloy_orm',
  'rubber_normal', 'rubber_orm',
] as const;

export const INDUSTRIAL_TEXTURE_FILES = MATERIAL_TEXTURES.map((name) => ({
  key: `industrial_${name}`,
  file: `assets/textures/env/pass04/${name}.png`,
  linear: !name.endsWith('_color'),
}));

export function createIndustrialMaterials(textures: ReadonlyMap<string, THREE.Texture>) {
  function texture(name: typeof MATERIAL_TEXTURES[number]): THREE.Texture {
    const key = `industrial_${name}`;
    const result = textures.get(key);
    if (!result) throw new Error(`Missing industrial surface texture ${key}`);
    return result;
  }

  const precastOrm = texture('precast_orm');
  const concrete = new THREE.MeshStandardMaterial({
    name: 'Precast concrete',
    map: texture('precast_color'),
    normalMap: texture('precast_normal'),
    normalScale: new THREE.Vector2(0.62, 0.62),
    roughness: 1,
    roughnessMap: precastOrm,
    aoMap: precastOrm,
    aoMapIntensity: 0.78,
    metalness: 0,
    envMapIntensity: 0.9,
  });
  const concreteWarm = concrete.clone();
  concreteWarm.name = 'Warm precast concrete';
  concreteWarm.color.setHex(0xeee4d5);

  const paintParameters = {
    map: texture('powder_color'),
    normalMap: texture('powder_normal'),
    roughnessMap: texture('powder_orm'),
    metalness: 0.06,
    envMapIntensity: 1.08,
  };
  const structure = new THREE.MeshStandardMaterial({
    ...paintParameters,
    name: 'Textured charcoal powder coat',
    color: 0x435151,
    normalScale: new THREE.Vector2(0.68, 0.68),
    roughness: 1,
  });
  const enamel = new THREE.MeshPhysicalMaterial({
    ...paintParameters,
    name: 'Emerald machine enamel',
    color: PALETTE.emeraldGreenInt,
    normalScale: new THREE.Vector2(0.39, 0.39),
    roughness: 0.78,
    clearcoat: 0.34,
    clearcoatRoughness: 0.28,
  });
  const safety = new THREE.MeshStandardMaterial({
    ...paintParameters,
    name: 'Safety yellow powder coat',
    color: PALETTE.electricYellowInt,
    normalScale: new THREE.Vector2(0.34, 0.34),
    roughness: 0.76,
  });
  const cladding = new THREE.MeshPhysicalMaterial({
    ...paintParameters,
    name: 'Industrial white folded cladding',
    color: 0xe1e4df,
    normalScale: new THREE.Vector2(0.38, 0.38),
    roughness: 0.88,
    clearcoat: 0.19,
    clearcoatRoughness: 0.39,
  });

  const alloy = new THREE.MeshPhysicalMaterial({
    name: 'Directional brushed alloy',
    color: 0xe1e4e6,
    map: texture('alloy_color'),
    normalMap: texture('alloy_normal'),
    normalScale: new THREE.Vector2(0.46, 0.68),
    roughness: 0.85,
    roughnessMap: texture('alloy_orm'),
    metalness: 0.92,
    anisotropy: 0.37,
    envMapIntensity: 1.42,
  });
  // Use a dark backing and a dielectric lobe. Opaque-backed maintenance
  // glazing does not require a second framebuffer pass for refraction.
  const glass = new THREE.MeshPhysicalMaterial({
    name: 'Solar-control industrial glazing',
    color: 0x36525a,
    roughness: 0.175,
    ior: 1.54,
    specularIntensity: 1,
    clearcoat: 0.47,
    clearcoatRoughness: 0.145,
    envMapIntensity: 1.56,
  });
  const rubber = new THREE.MeshStandardMaterial({
    name: 'Moulded industrial rubber',
    color: 0x252d2b,
    normalMap: texture('rubber_normal'),
    normalScale: new THREE.Vector2(0.68, 0.68),
    roughness: 1,
    roughnessMap: texture('rubber_orm'),
    metalness: 0,
    envMapIntensity: 0.58,
  });

  return { concrete, concreteWarm, structure, enamel, safety, alloy, cladding, glass, rubber };
}

export type IndustrialMaterials = ReturnType<typeof createIndustrialMaterials>;
