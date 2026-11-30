import * as THREE from 'three';
import { coursePoint, courseYaw } from '../config/courseSpace';
import { ACCESSORIES, FactionSpec } from '../config/brand';
import { LoadedAssets } from '../core/AssetLoader';
import { RacerPhysicsState, sampleDeckHeightAt } from '../physics/ArenaPhysics';

// Garages and replays rebuild nodes, not print finishes or shader programs.
const MathUtilsClamped=(x:number,m:number)=>THREE.MathUtils.clamp(x,-m,m);
const printLibrary = new WeakMap<THREE.Material, Map<string,THREE.Material>>();
let sharedShadowTex: THREE.CanvasTexture | null = null;
let sharedPlayerRingTex: THREE.CanvasTexture | null = null;

function getContactShadowTexture(): THREE.CanvasTexture {
  if (sharedShadowTex) return sharedShadowTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  // Dual-falloff ambient occlusion contact disc: crisp dark core right under base + soft penumbra
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 61);
  grad.addColorStop(0.0, 'rgba(5, 8, 12, 0.78)');
  grad.addColorStop(0.38, 'rgba(8, 12, 16, 0.52)');
  grad.addColorStop(0.72, 'rgba(10, 14, 20, 0.18)');
  grad.addColorStop(1.0, 'rgba(10, 14, 20, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  sharedShadowTex = new THREE.CanvasTexture(c);
  return sharedShadowTex;
}

function getPlayerRingTexture(): THREE.CanvasTexture {
  if (sharedPlayerRingTex) return sharedPlayerRingTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.strokeStyle = '#F4FF00';
  ctx.lineWidth = 6;
  ctx.setLineDash([20, 11]);
  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.stroke();
  sharedPlayerRingTex = new THREE.CanvasTexture(c);
  return sharedPlayerRingTex;
}

export function buildCharacterVisual(
  assets: LoadedAssets,
  faction: FactionSpec,
  skinIndex: number,
  accessoryIndex: number
): { root: THREE.Group; animPivot: THREE.Group } {
  const root = new THREE.Group();
  const animPivot = new THREE.Group();
  root.add(animPivot);

  const template = assets.characterTemplates.get(faction.id);
  if (!template) return { root, animPivot };

  const model = template.clone(true);
  const skinKey = `${faction.id}_${skinIndex % 4}`;
  const skinTex = assets.skinTextures.get(skinKey) ?? null;
  const finishKey=['satin','moule','satin','papier','moule','satin'][faction.index];
  const micro=assets.envTextures.get('fini_'+finishKey)??null;
  const foilNorm = assets.envTextures.get('foil_crinkle_norm') ?? null;

  model.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const applyMat = (srcMat: THREE.Material): THREE.Material => {
        const src = srcMat as THREE.MeshStandardMaterial;
        if (src.name.startsWith('Mat_Body_Wrap')) {
          if (faction.slug === 'can') {
            const printedAluminum = src.clone();
            printedAluminum.map = skinTex;
            printedAluminum.envMapIntensity = 1.16;printedAluminum.roughness=.32;
            return printedAluminum;
          } else if (faction.slug === 'xxl') {
            // Flexible metallized snack pouch film with subtle crinkle normal shimmer
            return new THREE.MeshPhysicalMaterial({
              name: src.name,
              map: skinTex,
              color: 0xffffff,
              metalness: 0.17,
              roughness: 0.39,
              normalMap: foilNorm,
              normalScale: new THREE.Vector2(0.085, 0.085),
              anisotropy: 0.37,
              anisotropyRotation: Math.PI * 0.5,
              clearcoat: 0.32,
              clearcoatRoughness: 0.31,
              envMapIntensity: 1.32,
            });
          } else if (faction.slug === 'bottle') {
            return new THREE.MeshPhysicalMaterial({
              name: src.name,
              map: skinTex,
              color: 0xffffff,
              metalness: 0.035,
              roughness: 0.26,
              clearcoat: 0.64,
              clearcoatRoughness: 0.13,
              envMapIntensity: 1.40,
            });
          } else if (faction.slug === 'jar') {
            // Uncoated paper band against the glossy foot and shoulder of the jar.
            return new THREE.MeshStandardMaterial({
              name: src.name,
              map: skinTex,
              roughness: 0.73,
              envMapIntensity: 0.74,
            });
          } else {
            // Molded rigid and thermoformed packaging plastic
            return new THREE.MeshPhysicalMaterial({
              name: src.name,
              map: skinTex,
              color: 0xffffff,
              metalness: 0.02,
              roughness: faction.slug==='pump'?.38:.45,
              clearcoat: 0.25,
              clearcoatRoughness: 0.24,
              envMapIntensity: 1.15,
            });
          }
        } else if (src.name.startsWith('Mat_Glass_Clear') || src.name.startsWith('Mat_Glass_Rim')) {
          const thickRim = src.name.startsWith('Mat_Glass_Rim');
          const glass = new THREE.MeshPhysicalMaterial({
            name: src.name,
            color: thickRim ? 0xc5ded8 : 0xe1f1ed,
            transparent: true,
            opacity: thickRim ? 0.46 : 0.15,
            roughness: 0.115,
            clearcoat: 1.0,
            clearcoatRoughness: 0.10,
            ior: 1.5,
            depthWrite: false,
            envMapIntensity: 1.48,
          });
          // The surface is clearest straight on, leaving the legumes tinted only at
          // grazing angles. The clear edge stays readable against the arena.
          glass.onBeforeCompile = (shader) => {
            shader.fragmentShader = shader.fragmentShader.replace(
              '#include <normal_fragment_begin>',
              `#include <normal_fragment_begin>
              float grazing = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
              diffuseColor.a += (1.0 - diffuseColor.a) * 0.74 * grazing * grazing;`
            );
          };
          mesh.castShadow = false;
          mesh.receiveShadow = false;
          return glass;
        } else if (src.name.startsWith('Mat_Glass_Emerald')) {
          return new THREE.MeshPhysicalMaterial({
            name: src.name,
            color: 0x007431,
            roughness: 0.12,
            // Coloured container glass: a thin transparent shell over the
            // rolled lip, no full-scene transmission rerender per frame.
            transparent: true,opacity: .79,depthWrite: false,
            metalness: 0.02,
            clearcoat: 1.0,
            clearcoatRoughness: 0.08,
            ior: 1.51,
            envMapIntensity: 1.62,
          });
        } else if (src.name.startsWith('Mat_Foil_Silver')) {
          const std = src.clone();
          std.map=assets.envTextures.get('opercule_'+(skinIndex%4))??null;
          std.metalness = 0.74;
          std.roughness = 0.39;
          std.normalMap = foilNorm;
          std.normalScale = new THREE.Vector2(0.077, 0.077);
          std.envMapIntensity = 1.54;
          return std;
        } else if (src.name.startsWith('Mat_Raw_Alu')) {
          const std = src.clone();
          std.metalness = 0.82;
          std.roughness = 0.27;
          std.envMapIntensity = 1.44;
          return std;
        } else if (src.name.startsWith('Mat_Gold_Lid')) {
          const std = src.clone();
          std.color.setHex(0xffc522);
          std.metalness = 0.62;
          std.roughness = 0.32;
          std.envMapIntensity = 1.42;
          return std;
        } else if (src.name.startsWith('Mat_Bag_Seal')) {
          return new THREE.MeshPhysicalMaterial({
            name: src.name,
            color: src.color.clone(),
            metalness: 0.28,
            roughness: 0.34,
            normalMap: foilNorm,
            normalScale: new THREE.Vector2(.085,.085),
            clearcoat: 0.55,
            envMapIntensity: 1.32,
          });
        }
        const cloned = src.clone();
        cloned.envMapIntensity = 1.15;
        return cloned;
      };

      const finish = (source: THREE.Material) => {
        if (/^Mat_Glass_(Clear|Rim)/.test(source.name)) mesh.castShadow = mesh.receiveShadow = false;
        let variants = printLibrary.get(source);
        if (!variants) printLibrary.set(source, variants = new Map());
        const isWrap=source.name.startsWith('Mat_Body_Wrap');
        const key = isWrap || source.name.startsWith('Mat_Foil_Silver') ? skinKey : '';
        let material = variants.get(key);
        if (!material){material=applyMat(source);if(isWrap){const m=material as THREE.MeshStandardMaterial;
          if(faction.slug!=='xxl'){m.normalMap=micro;m.normalScale.setScalar(faction.slug==='jar'?.32:.19);}
          // Screen ink is microscopically rougher than exposed lacquer. Reuse the
          // sampled print colour; do not allocate 24 extra full-size masks.
          m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
          roughnessFactor=clamp(roughnessFactor+(0.46-dot(diffuseColor.rgb,vec3(.21,.72,.07)))*.21,.14,.84);`);};
        }variants.set(key,material);}
        return material;
      };
      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map(finish);
      } else if (mesh.material) {
        mesh.material = finish(mesh.material);
      }
    }
  });

  model.rotation.y = Math.PI;
  animPivot.add(model);

  // Attach modular cosmetic accessory if selected (zero humanoid faces!)
  const accSpec = ACCESSORIES[accessoryIndex] ?? ACCESSORIES[0];
  if (accSpec.nodeName) {
    const accTpl = assets.accessoryTemplates.get(accSpec.id);
    if (accTpl) {
      const accClone = accTpl.clone(true);
      accClone.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      accClone.position.set(0, faction.accessoryAttachY, 0);
      accClone.rotation.y = Math.PI;
      accClone.scale.setScalar(faction.accessoryScale);
      animPivot.add(accClone);
    }
  }

  return { root, animPivot };
}

export class RacerEntity {
  public readonly state: RacerPhysicsState;
  public readonly root: THREE.Group;
  public readonly animPivot: THREE.Group;
  public readonly shadowMesh: THREE.Mesh;
  private readonly solar:THREE.MeshBasicMaterial;
  private readonly contact:THREE.MeshBasicMaterial;
  private readonly shadowHeading={value:0};
  private playerRing: THREE.Mesh | null = null;
  private folds:number[][]=[];private filmWave=0;private filmVelocity=0;private lastPower=false;
  private runCycle = 0;
  private thrust=0;private landing=0;private wasGrounded=true;

  constructor(assets: LoadedAssets, state: RacerPhysicsState, scene: THREE.Scene,private readonly fluid=()=>false) {
    this.state = state;
    const built = buildCharacterVisual(assets, state.faction, state.skinIndex, state.accessoryIndex);
    this.root = built.root;
    this.animPivot = built.animPivot;
    scene.add(this.root);
    if(state.faction.slug==='xxl')this.animPivot.traverse(o=>{if(o instanceof THREE.Mesh && o.morphTargetInfluences?.length)this.folds.push(o.morphTargetInfluences);});

    // Ground Contact AO Shadow Disc
    const shGeo = new THREE.PlaneGeometry(state.faction.widthMeters * 1.55, state.faction.widthMeters * 1.55);
    shGeo.rotateX(-Math.PI * 0.5);
    const shMat = new THREE.MeshBasicMaterial({
      map: getContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    this.contact=shMat;
    this.solar=new THREE.MeshBasicMaterial({color:0x192b3c,map:assets.envTextures.get('pack-shadows'),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
    this.solar.onBeforeCompile=shader=>{shader.uniforms.toolAngle=this.shadowHeading;shader.uniforms.toolRow={value:5-state.faction.index};shader.uniforms.contactWidth={value:state.faction.widthMeters};
      shader.fragmentShader='uniform float toolRow,toolAngle,contactWidth;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
        vec2 v=vMapUv;float k=floor(toolAngle),w=fract(toolAngle);
        float shade=mix(texture2D(map,(v+vec2(k,toolRow))/vec2(16.,6.)).r,texture2D(map,(v+vec2(mod(k+1.,16.),toolRow))/vec2(16.,6.)).r,w);
        float ambient=1.-smoothstep(.12,.75,length(v-.5)*6.8/contactWidth);
        diffuseColor.a*=max(.54*shade,.67*ambient);`);};
    this.shadowMesh = new THREE.Mesh(shGeo, shMat);
    scene.add(this.shadowMesh);

    if (state.isPlayer) {
      const ringGeo = new THREE.PlaneGeometry(1.48, 1.48);
      ringGeo.rotateX(-Math.PI * 0.5);
      const ringMat = new THREE.MeshBasicMaterial({
        map: getPlayerRingTexture(),
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -3,
      });
      this.playerRing = new THREE.Mesh(ringGeo, ringMat);
      scene.add(this.playerRing);
    }

    this.syncVisuals(0, 0);
  }

  public setPilotMarker(show:boolean) { if(this.playerRing) this.playerRing.visible=show && this.shadowMesh.visible; }

  public syncVisuals(raceTime: number, dt: number, gridCue = 0, machineTime = raceTime) {
    const s = this.state;
    const style = s.faction.animStyle;
    const horizSpeed = Math.hypot(s.vx, s.vz);
    const speedNorm = Math.min(1.5, horizSpeed / 12.6);

    this.root.userData.raceStation=s.z;coursePoint(this.root.position, s.x, s.y, s.z);
    const raceYaw = courseYaw(s.z);
    this.root.rotation.y = s.facingYaw + raceYaw;
    const featuredCan = s.isPlayer && s.faction.slug === 'can';
    this.root.scale.setScalar(featuredCan ? 1 + 0.14 * gridCue : 1);

    if (s.finished) {
      this.runCycle += dt * 9.5;
      const hop = Math.abs(Math.sin(this.runCycle)) * 0.36;
      this.animPivot.position.y = hop;
      this.animPivot.rotation.set(
        Math.sin(this.runCycle * 2) * 0.12,
        this.runCycle * 0.9,
        Math.cos(this.runCycle) * 0.14
      );
      this.animPivot.scale.set(1, 1, 1);for(const f of this.folds)f[0]=0;
    } else {
      if (s.grounded && horizSpeed > 0.6) {
        this.runCycle += dt * style.bounceFreq * (0.58 + 0.56 * speedNorm);
      } else if (!s.grounded) {
        this.runCycle += dt * 4.2;
      }

      const hopY = s.grounded && horizSpeed > 0.6
        ? Math.abs(Math.sin(this.runCycle)) * style.bounceAmp * Math.min(1.22, speedNorm)
        : 0;

      const cosY = Math.cos(s.facingYaw);
      const sinY = Math.sin(s.facingYaw);
      const fwdVel = -s.vx * sinY - s.vz * cosY;
      const latVel = s.vx * cosY - s.vz * sinY;

      // Expressive packaging physics tilt: forward sprint lean, lateral cornering bank, dash lunge & impact wobble
      const powered=s.dashTimer>0||s.boostTimer>0;
      this.thrust=THREE.MathUtils.damp(this.thrust,powered?1:0,powered?19:6.4,dt);
      if(!this.wasGrounded&&s.grounded)this.landing=.95;else this.landing*=Math.exp(-dt*13);
      if(this.folds.length){
        if(powered!==this.lastPower)this.filmVelocity+=powered?8:-4;
        if(!this.wasGrounded&&s.grounded)this.filmVelocity+=6;
        const delta=Math.min(.035,dt);this.filmVelocity+=(-91*this.filmWave-7.9*this.filmVelocity)*delta;
        this.filmWave+=this.filmVelocity*delta;
        for(const f of this.folds)f[0]=THREE.MathUtils.clamp(this.filmWave+s.impactWobble*.4,-.85,1);
      }
      this.lastPower=powered;this.wasGrounded=s.grounded;
      const angle=[1.43,1.16,1.28,.96,1.16,1.30][s.faction.index],inv=1/Math.max(1,horizSpeed),rock=s.grounded?Math.sin(this.runCycle)*.057:0;
      const targetPitch=THREE.MathUtils.lerp(-MathUtilsClamped(fwdVel*.019,.33)+(s.onDownhill?-.1:0)+MathUtilsClamped(s.vy*.023,.14),-angle*fwdVel*inv,this.thrust);
      const targetRoll=THREE.MathUtils.lerp(-MathUtilsClamped(latVel*.037,.36)+rock, -angle*latVel*inv,this.thrust);
      // Rigid vessels ring on their weighted heel; flexible packs absorb
      // the hit as a twist and a short compressive fold. Visual pose only.
      const flex=[.36,.84,.23,.17,.88,1.2][s.faction.index];
      const wob=s.impactWobble*(.46-.12*flex);
      const wobPitch = Math.sin(raceTime * 28.0 + s.index) * wob;
      const wobRoll = Math.cos(raceTime * 25.0 + s.index) * wob;

      this.animPivot.position.y += (hopY*(1-this.thrust)+s.faction.widthMeters*.48*Math.sin(Math.min(Math.PI/2,Math.hypot(targetPitch,targetRoll)))+this.thrust*.08 - this.animPivot.position.y) * Math.min(1, dt * 18 + 0.25);
      this.animPivot.rotation.x += (targetPitch + wobPitch - this.animPivot.rotation.x) * Math.min(1, dt * style.tiltSharpness + 0.2);
      this.animPivot.rotation.z += (targetRoll + wobRoll - this.animPivot.rotation.z) * Math.min(1, dt * style.tiltSharpness + 0.2);
      this.animPivot.rotation.y = s.impactWobble*flex*.18*Math.sin(raceTime*23+s.index);

      const runSquash = s.grounded && horizSpeed > 1.0
        ? Math.cos(this.runCycle * 2.0) * style.squashAmount * 0.30 * Math.min(1, speedNorm)
        : 0;
      const totalSquash = Math.max(-0.32, Math.min(0.34, (s.squash+this.landing*.09)*flex * (style.squashAmount / 0.14) + runSquash));
      const scaleY = 1.0 - totalSquash;
      const scaleXZ = 1.0 / Math.sqrt(Math.max(0.55, scaleY));
      this.animPivot.scale.set(scaleXZ, scaleY, scaleXZ);
    }

    const surf = sampleDeckHeightAt(s.x, s.z, machineTime, s.y + 0.16);
    if (surf.found && s.y >= surf.y - 0.5) {
      const hAbove = Math.max(0, s.y - surf.y);
      const shrink = Math.max(0.35, 1.0 - hAbove * 0.14);
      this.shadowMesh.visible = true;
      coursePoint(this.shadowMesh.position, s.x, surf.y + 0.03, s.z);
      this.shadowMesh.rotation.order = 'YXZ';
      this.shadowMesh.rotation.y = raceYaw;
      this.shadowMesh.rotation.x = -Math.atan(surf.slopeDyDz);
      // No cast silhouette spans a pit or hangs above a different deck. At
      // height, or under dynamic PCF, revert to the original contact penumbra.
      let projected=false;
      if(this.fluid()&&hAbove<.18&&!s.finished){const h=s.faction.heightMeters,cs=Math.cos(raceYaw),sn=Math.sin(raceYaw),dx=(48*cs+31*sn)*h/34,dz=(48*sn-31*cs)*h/34;
        const end=sampleDeckHeightAt(s.x+dx,s.z+dz,machineTime,s.y+1.1);projected=end.found&&Math.abs(end.y-surf.y-dz*surf.slopeDyDz)<.20;}
      this.shadowMesh.material=projected?this.solar:this.contact;
      this.shadowHeading.value=THREE.MathUtils.euclideanModulo(raceYaw/(Math.PI*2),1)*16;
      this.shadowMesh.scale.setScalar(projected?6.8/(s.faction.widthMeters*1.55):shrink);
      (this.shadowMesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0.20, 0.92 - hAbove * 0.16);
    } else {
      this.shadowMesh.visible = false;
    }

    if (this.playerRing) {
      this.playerRing.visible = this.shadowMesh.visible && gridCue < 0.75;
      coursePoint(this.playerRing.position, s.x, (surf.found ? surf.y : s.y) + 0.045, s.z);
      this.playerRing.rotation.order = 'YXZ';
      this.playerRing.rotation.x = this.shadowMesh.rotation.x;
      this.playerRing.rotation.y = raceYaw + raceTime * 1.4;
    }
  }

  public dispose(scene: THREE.Scene) {
    scene.remove(this.root);this.solar.dispose();this.shadowMesh.material=this.contact;
    for (const mesh of [this.shadowMesh, this.playerRing]) {
      if (!mesh) continue;
      scene.remove(mesh);
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose(); // the printed texture itself is shared
    }
  }
}
