import * as T from "three";
import { coursePoint, courseYaw } from "../config/courseSpace";
import type { RacerPhysicsState } from "../physics/ArenaPhysics";
/** Five silk-screen strokes carried by the actual path history, not a straight
 * glowing rectangle attached to the floor. A second shell catches the rim light. */
export class PressureWake {
  private static readonly N = 24;
  private readonly paths = 5;
  private history = Array.from({ length: 24 }, () => new T.Vector3());
  private p = new T.Vector3();
  private last = -1;
  private glow = 0;
  private data = new Float32Array(24 * 5 * 2 * 3);
  private pos = new T.BufferAttribute(this.data, 3).setUsage(
    T.DynamicDrawUsage,
  );
  private ribbon: T.Mesh<T.BufferGeometry, T.ShaderMaterial>;
  private jet: T.Mesh<T.LatheGeometry, T.ShaderMaterial>;
  private sleeve: T.Mesh<T.SphereGeometry, T.ShaderMaterial>;
  constructor(scene: T.Scene) {
    const g = new T.BufferGeometry(),
      uv = [],
      idx = [];
    g.setAttribute("position", this.pos);
    for (let s = 0; s < this.paths; s++)
      for (let i = 0; i < 24; i++) {
        uv.push(0, i / 23, 1, i / 23);
        const k = (24 * s + i) * 2;
        if (i < 23) idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    const mat = new T.ShaderMaterial({
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: { energy: { value: 0 }, time: { value: 0 } },
      vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 st;uniform float energy,time;void main(){float x=abs(st.x*2.-1.);float core=exp(-21.*x*x);float tail=1.-smoothstep(.28,1.,st.y);float wave=.85+.15*sin(st.y*37.-time*42.);vec3 col=mix(vec3(1.,.48,.015),vec3(1.,1.,.85),core);gl_FragColor=vec4(col,energy*tail*wave*(.53*exp(-3.*x*x)+.68*core));
 #include <colorspace_fragment>
 }`,
    });
    this.ribbon = new T.Mesh(g, mat);
    this.ribbon.frustumCulled = false;
    this.ribbon.name = "Sillage de propulsion";
    this.sleeve = new T.Mesh(
      new T.SphereGeometry(1, 32, 16),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.FrontSide,
        blending: T.AdditiveBlending,
        uniforms: { energy: mat.uniforms.energy, time: mat.uniforms.time },
        vertexShader: `varying vec3 n,v;varying vec2 st;void main(){st=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}`,
        fragmentShader: `varying vec3 n,v;varying vec2 st;uniform float energy,time;void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);float band=pow(.5+.5*cos(20.*st.y-time*21.),12.);gl_FragColor=vec4(1.,.71+.24*band,.08+.33*band,energy*rim*(.25+.36*band));}`,
      }),
    );
    this.sleeve.name = "Enveloppe de pression";
    // A hot local exhaust at the tail, rather than a screen wash. Profile
    // has a broad pressure throat, pinched flare and long tapered afterburn.
    const nozzle = new T.LatheGeometry(
      [
        [0.02, 0],
        [0.78, 0.012],
        [0.91, 0.07],
        [0.72, 0.16],
        [0.86, 0.25],
        [0.38, 0.46],
        [0.49, 0.57],
        [0.12, 0.86],
        [0.01, 1],
      ].map(([r, h]) => new T.Vector2(r, h)),
      32,
    ).rotateX(Math.PI / 2);
    this.jet = new T.Mesh(
      nozzle,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        uniforms: mat.uniforms,
        vertexShader:
          "varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `uniform float time,energy;varying vec2 st;void main(){float u=st.y;float flame=pow(.5+.5*cos(6.283*(3.*st.x+.34*sin(8.*u-time*18.))),3.);float hot=1.-smoothstep(.03,.84,u);vec3 col=mix(vec3(1.,.26,.006),vec3(1.,.80,.09),hot);col=mix(col,vec3(1.,.985,.75),hot*hot+flame*.20);gl_FragColor=vec4(col,energy*(1.-smoothstep(.44,1.,u))*(.69+.30*flame));
      #include <colorspace_fragment>
      }`,
      }),
    );
    this.jet.name = "Tuyère de photons";
    scene.add(this.ribbon, this.jet, this.sleeve);
    this.clear();
  }
  clear() {
    this.last = -1;
    this.glow = 0;
    this.jet.visible = this.ribbon.visible = this.sleeve.visible = false;
  }
  update(r: RacerPhysicsState, t: number, dt: number) {
    const on = !r.finished && (r.boostTimer > 0 || r.dashTimer > 0),
      speed = Math.hypot(r.vx, r.vz);
    this.glow = T.MathUtils.damp(
      this.glow,
      on ? 0.7 + 0.3 * T.MathUtils.smoothstep(speed, 12, 23) : 0,
      on ? 27 : 8,
      dt,
    );
    const yaw =
        courseYaw(r.z) + (speed > 1 ? Math.atan2(-r.vx, -r.vz) : r.facingYaw),
      sx = Math.cos(yaw),
      sz = -Math.sin(yaw);
    coursePoint(this.p, r.x, r.y + 0.29 + r.faction.widthMeters * 0.18, r.z);
    if (
      this.last < 0 ||
      this.p.distanceToSquared(this.history[0]) > 36 ||
      t < this.last
    ) {
      for (const a of this.history) a.copy(this.p);
      this.last = t;
    } else if (t - this.last >= 1 / 60 - 0.0001) {
      for (let i = 23; i > 0; i--) this.history[i].copy(this.history[i - 1]);
      this.last = t;
    }
    this.history[0].copy(this.p);
    this.jet.visible =
      this.ribbon.visible =
      this.sleeve.visible =
        this.glow > 0.016;
    if (!this.ribbon.visible) return;
    this.ribbon.material.uniforms.energy.value = this.glow;
    this.ribbon.material.uniforms.time.value = t;
    const radius = r.faction.widthMeters * 0.51;
    for (let s = 0; s < 5; s++)
      for (let i = 0; i < 24; i++) {
        const u = i / 23,
          h = this.history[i],
          lane = s - 2;
        const side =
          lane * radius * 0.46 * (1 - u * 0.35) +
          Math.sin(u * 9 + t * 20 + s) * (u * 0.11);
        const y =
          h.y +
          0.06 * Math.abs(lane) +
          u * 0.085 * Math.cos(t * 15 + s + i * 0.5);
        const half = (lane === 0 ? 0.19 : 0.060) * (1 - u * 0.74) * this.glow;
        for (let j = 0; j < 2; j++) {
          const off = side + (j ? half : -half);
          this.pos.setXYZ(
            (s * 24 + i) * 2 + j,
            h.x + sx * off,
            y + half * 0.35 * (j ? 1 : -1),
            h.z + sz * off,
          );
        }
      }
    this.pos.needsUpdate = true;
    this.sleeve.rotation.order = "YXZ";
    this.sleeve.rotation.set(r.onDownhill ? -0.16 : 0.1, yaw, 0, "YXZ");
    this.jet.rotation.set(r.onDownhill ? -0.08 : 0.075, yaw, 0, "YXZ");
    this.jet.position.copy(this.p);
    this.jet.position.y += 0.014;
    this.jet.scale.set(
      radius * 0.89,
      radius * 0.83,
      (1.32 + speed * 0.061) * (0.43 + 0.57 * this.glow),
    );
    this.sleeve.position.copy(this.p);
    this.sleeve.position.x -= Math.sin(yaw) * 0.28;
    this.sleeve.position.z -= Math.cos(yaw) * 0.28;
    this.sleeve.scale.set(
      radius * 1.2,
      radius * 0.94,
      0.48 + r.faction.heightMeters * 0.56,
    );
  }
}
