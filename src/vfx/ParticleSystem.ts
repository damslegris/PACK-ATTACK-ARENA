import { MetallicSparks } from './MetallicSparks';
import * as THREE from 'three';
import type { RacerPhysicsState } from '../physics/ArenaPhysics';
import { coursePoint, courseYaw } from '../config/courseSpace';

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
  private boostTrail: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private boostGlow = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.sparks = new MetallicSparks(scene);
    this.ringGeo = new THREE.RingGeometry(0.96, 1.05, 48);
    this.ringGeo.rotateX(-Math.PI * 0.5);
    const geometry = new THREE.PlaneGeometry(1.72, 1);
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, 0, 0.5);
    this.boostTrail = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { strength: { value: 0 }, time: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec2 trailUv;
        void main() {
          trailUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform float strength;
        uniform float time;
        varying vec2 trailUv;
        void main() {
          float d = 1.0 - trailUv.y;
          float x = trailUv.x - 0.5;
          float lines = 0.0;
          for (int i = -2; i <= 2; i++) {
            float side = float(i);
            float center = side * mix(0.047, 0.13, d);
            float distanceToLine = abs(x - center);
            float width = mix(0.022, 0.009, d) / (1.0 + abs(side) * 0.36);
            float pulse = 0.74 + 0.26 * sin(d * 22.0 - time * 39.0 + side * 2.7);
            lines += (1.0 - smoothstep(width * 0.2, width, distanceToLine)) * pulse;
          }
          float envelope = smoothstep(0.0, 0.05, d) * (1.0 - smoothstep(0.36, 1.0, d));
          float glow = exp(-abs(x) * 10.0) * 0.29;
          vec3 color = mix(vec3(1.0, 0.39, 0.022), vec3(1.0, 0.9, 0.51), min(lines, 1.0));
          gl_FragColor = vec4(color, envelope * (glow + lines * 0.78) * strength);
          #include <colorspace_fragment>
        }`,
    }));
    this.boostTrail.visible = false;
    this.boostTrail.rotation.order = 'YXZ';
    scene.add(this.boostTrail);
  }

  public updateBoost(racer: RacerPhysicsState, raceTime: number, dt: number) {
    const speed = Math.hypot(racer.vx, racer.vz);
    const target = racer.finished || (racer.dashTimer <= 0 && racer.boostTimer <= 0)
      ? 0 : THREE.MathUtils.smoothstep(speed, 13, 23);
    this.boostGlow = THREE.MathUtils.damp(this.boostGlow, target, target > this.boostGlow ? 24 : 9, dt);
    const trail = this.boostTrail;
    trail.visible = this.boostGlow > 0.012;
    if (!trail.visible) return;
    trail.material.uniforms.strength.value = this.boostGlow;
    trail.material.uniforms.time.value = raceTime;
    coursePoint(trail.position, racer.x, racer.y + 0.23, racer.z);
    const localYaw = speed > 7 ? Math.atan2(-racer.vx, -racer.vz) : racer.facingYaw;
    trail.rotation.y = localYaw + courseYaw(racer.z);
    trail.rotation.x = racer.onDownhill ? -0.18 * Math.cos(localYaw) : 0;
    trail.scale.z = 2.8 + this.boostGlow * 4.2;
  }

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
    this.boostGlow = 0;
    this.boostTrail.visible = false;
    this.sparks.clear();
    for (const r of this.rings) {
      this.scene.remove(r.mesh);
      (r.mesh.material as THREE.Material).dispose();
    }
    this.rings.length = 0;
  }
}
