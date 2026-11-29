import { PressureWake } from './PressureWake';
import { MetallicSparks } from './MetallicSparks';
import * as THREE from 'three';
import type { RacerPhysicsState } from '../physics/ArenaPhysics';
import { coursePoint } from '../config/courseSpace';

interface ShockRing {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  maxScale: number;
}

/**
 * Lightweight Pooled In-Game Feedback VFX (Reference 06 "FEEDBACKS IN-GAME"!)
 * - Glowing Emerald / Electric Yellow Shockwave Rings on Sorting Portals & Boost Pads
 * - Crisp Sparkle Cubes on Jumps, Dashes, Eco-Tokens & Collisions
 */
export class ParticleSystem {
  private scene: THREE.Scene;
  private readonly sparks: MetallicSparks;
  private rings: ShockRing[] = [];

  private ringGeo: THREE.RingGeometry;
  private readonly wake: PressureWake;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.sparks = new MetallicSparks(scene);
    this.ringGeo = new THREE.RingGeometry(0.96, 1.05, 48);
    this.ringGeo.rotateX(-Math.PI * 0.5);
    this.wake=new PressureWake(scene);
  }
  public updateBoost(racer:RacerPhysicsState,raceTime:number,dt:number){this.wake.update(racer,raceTime,dt);}
  public parkWake(){this.wake.clear();}

  public spawnBurst(x: number, y: number, z: number, colorHex: number, count = 12, speed = 6.5) {
    this.sparks.burst(x,y,z,colorHex,count,speed);
  }

  public spawnShockRing(x: number, y: number, z: number, colorHex: number, maxScale = 3.8) {
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    coursePoint(mesh.position, x, y + 0.08, z);
    this.scene.add(mesh);
    this.rings.push({ mesh, life: 0.55, maxLife: 0.55, maxScale });
  }

  public update(dt: number) {
    this.sparks.update(dt);

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.scene.remove(r.mesh);
        (r.mesh.material as THREE.Material).dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const u = 1.0 - r.life / r.maxLife;
      const sc = 0.6 + u * r.maxScale;
      r.mesh.scale.setScalar(sc);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1.0 - u) * 0.9;
    }
  }

  public clear() {
    this.wake.clear();
    this.sparks.clear();
    for (const r of this.rings) {
      this.scene.remove(r.mesh);
      (r.mesh.material as THREE.Material).dispose();
    }
    this.rings.length = 0;
  }
}
