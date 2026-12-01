import { clearToolBoom } from './ToolClearance';
import * as THREE from 'three';
import {clearDispatchLens} from './DispatchClearance';
import { RacerPhysicsState, sampleDeckHeightAt } from '../physics/ArenaPhysics';
import { coursePoint } from '../config/courseSpace';

/**
 * Co-Designed Third-Person Arcade Racing Camera (Pass 2 Intimacy & Architectural Framing)
 * - Closer, lower, tactile character connection matching Official References 06 & 07
 * - Frames player packaging silhouette, upcoming obstacles, AND multi-level skyline depth
 * - Dynamic FOV surge (55 -> 71 deg) on Dash, Boost & Crushing Descent
 */
export class ArcadeCamera {
  public currentYaw = 0;
  public reduced=false;
  private drawbar=0;private drawRate=0;
  private recoil=0;private lean=0;private priorSpeed=0;private grade=0;private landing=0;
  public ignite(k:number){this.recoil=Math.max(this.recoil,k);this.drawRate=Math.min(4.8,this.drawRate+4.3*k);}
  public touchDown(){this.landing=.15;}
  private toolBoom=1;
  private smoothFocus = new THREE.Vector3(0, 1.6, 8);
  private smoothPos = new THREE.Vector3(0, 3.2, 17);
  private smoothFov = 55;
  private shakeTimer = 0;
  private shakeIntensity = 0;
  private boostBlend = 0;
  private descentBlend = 0;
  private bank = 0;
  private desiredFocus = new THREE.Vector3();
  private desiredPos = new THREE.Vector3();
  private safeEye = new THREE.Vector3();
  private shoulder = new THREE.Vector3();
  private sight=new THREE.Vector3();private silhouette=new THREE.Vector3();
  private worldFocus = new THREE.Vector3();

  public triggerImpactShake(intensity = 0.22, duration = 0.18) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeTimer = Math.max(this.shakeTimer, duration);
  }

  public snapStartingGrid() {
    this.drawbar=this.drawRate=this.recoil=this.lean=this.grade=this.priorSpeed=this.landing=0;this.toolBoom=1;
    this.smoothPos.set(0, 3.48, 18.43);
    this.smoothFocus.set(0, 2.62, -6);
    this.smoothFov = 53;
  }

  public snapBehindRacer(r: RacerPhysicsState) {
    this.drawbar=this.drawRate=this.recoil=this.lean=this.grade=this.priorSpeed=this.landing=0;this.toolBoom=1;
    this.currentYaw = 0;
    const sizeExtra = Math.max(0, r.faction.heightMeters - 1.1) * 0.65;
    this.smoothFocus.set(r.x, r.y + 1.52 + sizeExtra * 0.35, r.z - 6.4);
    this.smoothPos.set(r.x, r.y + 2.52 + sizeExtra * 0.55, r.z + 5.45 + sizeExtra);
    this.smoothFov = 55;
    this.boostBlend = 0;
    this.descentBlend = 0;
    this.bank = 0;
    this.shakeTimer = 0;
    this.shakeIntensity = 0;
  }

  public updateGameplay(
    camera: THREE.PerspectiveCamera,
    r: RacerPhysicsState,
    yawOffset: number,
    pitchOffset: number,
    raceTime: number,
    isPreStart: boolean,
    dt: number
  ) {
    if (isPreStart) {
      this.snapStartingGrid();
      camera.fov = this.smoothFov;
      camera.updateProjectionMatrix();
      camera.position.copy(this.smoothPos);
      camera.lookAt(this.smoothFocus);
      return;
    }

    this.currentYaw = yawOffset;
    const speed = Math.hypot(r.vx, r.vz);
    const sizeExtra = Math.max(0, r.faction.heightMeters - 1.1) * 0.65;
    const boosting = r.dashTimer > 0 || r.boostTimer > 0;
    this.boostBlend = THREE.MathUtils.damp(this.boostBlend, boosting ? 1 : 0, boosting ? 24 : 5.6, dt);
    const enteringDescent = r.z < -954 && r.z > -964 && r.vz < -4;
    this.descentBlend = THREE.MathUtils.damp(this.descentBlend, r.onDownhill || enteringDescent ? 1 : 0, 5, dt);

    const launch = THREE.MathUtils.smoothstep(r.z, -44, -10);
    const expressive=this.reduced?0:1, acceleration=THREE.MathUtils.clamp((speed-this.priorSpeed)/Math.max(dt,.001),-20,22);
    this.priorSpeed=speed;this.recoil*=Math.exp(-dt*6.8);this.landing*=Math.exp(-dt*13);
    const ahead=sampleDeckHeightAt(r.x,r.z-8,raceTime,r.y+3.3);
    this.grade=THREE.MathUtils.damp(this.grade,ahead.found?THREE.MathUtils.clamp(ahead.y-r.y,-2.5,2.4):0,4.8,dt);
    // A short mechanical recoil followed by a damped pull-in. Integrate the
    // optical drawbar only; the boom still goes through both clearance solvers.
    const want=boosting?-.58:0,step=Math.min(.04,dt);
    this.drawRate+=(85*(want-this.drawbar)-13.8*this.drawRate)*step;
    this.drawbar=THREE.MathUtils.clamp(this.drawbar+this.drawRate*step,-.69,.38);
    const swing=this.boostBlend*11.8+this.recoil*8.1+this.descentBlend*5.4;
    const targetFov=THREE.MathUtils.clamp(THREE.MathUtils.lerp(53.5,51,launch)+Math.max(0,speed-11)*.48+swing*(this.reduced?.12:1),50,76.0);
    this.smoothFov=THREE.MathUtils.damp(this.smoothFov,targetFov,this.recoil>.22?24:boosting?12.2:5.7,dt);
    if(Math.abs(camera.fov-this.smoothFov)>.025){camera.fov=this.smoothFov;camera.updateProjectionMatrix();}
    // Close only the ordinary shoulder. Give the old boom back to a boost,
    // a landing, a steep grade or the reduced-motion option. Same look-ahead.
    const intimate=(this.reduced?0:1)*(1-this.boostBlend)*(1-this.descentBlend)*(r.grounded?1:0)*(1-.76*THREE.MathUtils.smoothstep(Math.abs(this.grade),.6,1.9));
    const dist=-.48*intimate+THREE.MathUtils.lerp(4.38,4.05,launch)+sizeExtra+.48*this.descentBlend+expressive*(.53*this.recoil+this.drawbar-.27*this.boostBlend+acceleration*.006);
    const height=-.22*intimate+THREE.MathUtils.lerp(1.98,1.78,launch)+this.descentBlend*.94+sizeExtra*.53+pitchOffset*3.4+expressive*(.17*this.recoil-this.landing-.22*this.boostBlend);
    const lookAheadZ=-7.1-this.descentBlend*4.7-this.boostBlend*2.65;
    const reception=r.finished?THREE.MathUtils.smoothstep(raceTime-r.finishTime,0,1.3):0;
    const lookAheadY=1.35+reception*.72+sizeExtra*.32+this.grade*.6-this.descentBlend*.36;
    this.lean=THREE.MathUtils.damp(this.lean,THREE.MathUtils.clamp(r.vx*.17,-1.28,1.28),5.8,dt);
    const latLead=this.lean*(this.reduced?.45:1);
    const desiredFocus = this.desiredFocus.set(
      r.x + latLead - Math.sin(this.currentYaw) * (-lookAheadZ * 0.35),
      r.y + lookAheadY,
      r.z + Math.cos(this.currentYaw) * lookAheadZ
    );

    const desiredPos = this.desiredPos.set(
      r.x + latLead * -0.29 + Math.sin(this.currentYaw) * dist,
      r.y + height,
      r.z + Math.cos(this.currentYaw) * dist
    );

    const narrow = THREE.MathUtils.smoothstep(desiredPos.z, -31, -23);
    const cameraLimit = THREE.MathUtils.lerp(18.5, 7.39, narrow);
    desiredPos.x = THREE.MathUtils.clamp(desiredPos.x, -cameraLimit, cameraLimit);

    const followRate = 1-Math.exp(-dt*(12.8+3.3*this.boostBlend));
    const vertRate = r.grounded ? 1-Math.exp(-dt*(10.8+this.landing*9)) : 1-Math.exp(-dt*6.4);
    this.smoothPos.x += (desiredPos.x - this.smoothPos.x) * followRate;
    this.smoothPos.z += (desiredPos.z - this.smoothPos.z) * followRate;
    this.smoothPos.y += (desiredPos.y - this.smoothPos.y) * vertRate;

    this.smoothFocus.lerp(desiredFocus, Math.min(1, dt * 13.5));

    const floorBehind = sampleDeckHeightAt(this.smoothPos.x, this.smoothPos.z, raceTime, r.y + 4.1);
    const viewY = floorBehind.found ? Math.max(this.smoothPos.y, floorBehind.y + 1.0) : this.smoothPos.y;
    const eye=this.safeEye.set(this.smoothPos.x,viewY,this.smoothPos.z);
    let reframing=clearDispatchLens(r,eye);
    // A missed transfer lands in the lower CV3 trough. Keep the shoulder
    // below the express return's underside (do not move the racer).
    if(r.z < -208 && r.z > -243 && r.y < .62 && Math.abs(r.x)<3.35){
      eye.x=THREE.MathUtils.clamp(eye.x,-2.38,2.38);
      eye.y=Math.min(eye.y,.88);reframing=Math.max(.55,reframing);
    }
    this.toolBoom=Math.min(clearToolBoom(r,eye,raceTime),this.toolBoom+dt*2.25);
    if(this.toolBoom<1){eye.set(r.x+(eye.x-r.x)*this.toolBoom,r.y+.82+(eye.y-r.y-.82)*this.toolBoom,r.z+(eye.z-r.z)*this.toolBoom);reframing=Math.max(reframing,(1-this.toolBoom)*.82);}
    coursePoint(camera.position,eye.x,eye.y,eye.z);

    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const s = this.reduced?0:this.shakeIntensity * (this.shakeTimer / 0.18)**2;
      camera.position.x += Math.sin(raceTime * 57.0) * s;
      camera.position.y += Math.cos(raceTime * 63.0) * s * 0.7;
      if (this.shakeTimer === 0) this.shakeIntensity = 0;
    }

    coursePoint(this.worldFocus, this.smoothFocus.x, this.smoothFocus.y, this.smoothFocus.z);
    if(reframing>0)this.worldFocus.lerp(coursePoint(this.shoulder,r.x,r.y+.91,r.z),reframing);
    // The shorter speed boom can put the runner below frame at full orbital
    // lock, even with no triangle in the line of sight. Limit the angular
    // separation, not the physical position, yaw input, or allowed speed.
    const sight=this.sight.subVectors(this.worldFocus,camera.position).normalize();
    const hero=coursePoint(this.silhouette,r.x,r.y+.75,r.z).sub(camera.position).normalize();
    const limit=Math.atan(Math.tan(camera.fov*Math.PI/360)*.81*Math.min(1,camera.aspect));
    const dot=THREE.MathUtils.clamp(sight.dot(hero),-1,1);
    if(dot<Math.cos(limit))this.worldFocus.copy(camera.position).add(sight.lerp(hero,1-limit/Math.acos(dot)).normalize());
    camera.lookAt(this.worldFocus);
    const bank = THREE.MathUtils.clamp(this.reduced?0:this.lean * -.041, -.043, .043);
    this.bank = THREE.MathUtils.damp(this.bank, bank, 5, dt);
    camera.rotateZ(this.bank);
  }
}
