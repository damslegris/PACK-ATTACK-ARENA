import { dayProbes } from './DayProbe';
import {SlipstreamLens} from '../vfx/SlipstreamLens';
import * as THREE from 'three';
import { coursePoint } from '../config/courseSpace';
import { FieldDetail } from './FieldDetail';
import { ContactLighting } from './ContactLighting';

import {RaceJournal} from './RaceJournal';
import {definition, QualityPilot, type QualityPreset,type QualityChoice} from './QualityPilot';
export type {QualityPreset} from './QualityPilot';

/**
 * Real-Time Sunny Athletic 3D PBR Rendering Pipeline (Pass 2 Art Direction Upgrade)
 * - Neutral tone mapping with controlled exposure (no blown highlights)
 * - Multi-card PMREM Sunny Industrial Stadium Environment Reflections (aluminium, glass, foil, satin concrete)
 * - Key Directional Sunlight (PCFSoftShadowMap) + Cool Sky Rim/Bounce Counter-Light + Grounded Hemisphere Fill
 * - Restrained Atmospheric Perspective separating Foreground, Midground & Distant Skyline
 */
export class Engine {
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly slipstream=new SlipstreamLens();
  private motionSystem=window.matchMedia('(prefers-reduced-motion: reduce)');
  public reducedMotion=this.motionSystem.matches;
  setMotion(reduced:boolean){this.reducedMotion=reduced;try{localStorage.setItem('pack-attack/still/11',String(reduced));}catch{}}

  public surveyPlan: THREE.OrthographicCamera | null = null;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly sunLight: THREE.DirectionalLight;
  public readonly rimLight: THREE.DirectionalLight;
  public readonly hemiLight: THREE.HemisphereLight;
  public quality: QualityPreset = 'HIGH';
  public readonly detail = new FieldDetail();
  readonly pilot=new QualityPilot();private applied=false;private inspection=false;private still='';
  readonly journal=new RaceJournal();
  // Installed by the frame loop, called exactly once around a world submission (not each GL pass).
  observer?:{begin():void; end():void};
  chooseQuality(q:QualityChoice){this.pilot.select(q);this.setQuality(this.pilot.tier);this.handleResize();}
  qualityBoundary(){if(this.pilot.boundary())this.setQuality(this.pilot.tier);}
  observeFrame(ms:number,phase:string,cpu:number,gpu:number|null){if(this.pilot.observe(ms,cpu,gpu,phase))this.handleResize();}

  public depthOfFieldEnabled = true;

  private hdr=false;
  get aaLabel(){return this.hdr?this.contactLighting.aaName:'direct';}
  private readonly contactLighting: ContactLighting;
  private readonly practical = new THREE.PointLight(0xffb35e, 0, 18, 2);
  private readonly locations = [
    { x: 0, y: 8.40, z: -5.28, power: 105 },
    { x: -3.5, y: 14.6, z: -513, power: 86 },
    { x: 0, y: 14.54, z: -548.86, power: 89 },
    { x: -3.0, y: 31.7, z: -1094, power: 120 },
    { x: 0, y: 13.36, z: -1123.2, power: 105 },
  ] as const;
  private readonly drawingBuffer = new THREE.Vector2();
  private readonly sunOffset = new THREE.Vector3(-48, 34, 31);
  private readonly startSunOffset = new THREE.Vector3(-48, 34, 31);
  private readonly sunBaseColor = new THREE.Color(0xffe7c5);
  private readonly startSunColor = new THREE.Color(0xffebce);
  private readonly skyBaseColor = new THREE.Color(0xc0dcff);
  private readonly startSkyColor = new THREE.Color(0xcfe5ff);
  private readonly bounceBaseColor = new THREE.Color(0xb4a48e);
  private readonly startBounceColor = new THREE.Color(0xbbac92);

  private readonly shadowX=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),this.sunOffset).normalize();
  private readonly shadowY=new THREE.Vector3().crossVectors(this.sunOffset,this.shadowX).normalize();
  constructor(canvas: HTMLCanvasElement) {
    try{const stored=localStorage.getItem('pack-attack/still/11');if(stored==='true'||stored==='false')this.reducedMotion=stored==='true';}catch{}
    this.motionSystem.addEventListener('change',ev=>{this.reducedMotion=ev.matches;document.documentElement.dataset.still=String(document.hidden||this.reducedMotion);});
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      // Showcase resolves edges during the HDR composite. No multisampled
      // race backbuffer underneath the full-resolution DOM.
      antialias: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x2888ec);
    // Restrained aerial perspective: keeps foreground crisp while hazing distant 300-750m industrial skyline
    this.scene.fog = new THREE.FogExp2(0xbbd6dc, 0.0036);

    this.camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.25, 2800);
    this.hdr=this.renderer.extensions.has('EXT_color_buffer_float');
    this.contactLighting = new ContactLighting(this.camera);

    // Grounded sky-to-slate fill preserving rich shadow depth in recessed architectural bays
    this.hemiLight = new THREE.HemisphereLight(0xc0dcff, 0xa0998c, 0.78);
    this.scene.add(this.hemiLight);

    // Primary crisp sunny stadium key light
    this.sunLight = new THREE.DirectionalLight(0xfff1dc, 2.76);
    this.sunLight.position.copy(this.sunOffset);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 4;
    this.sunLight.shadow.camera.far = 165;
    const d = 31;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0003;
    this.sunLight.shadow.normalBias = 0.027;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Secondary cool sky-rim & concrete bounce counter-light (zero shadow cost, sculpts shadowed forms!)
    this.rimLight = new THREE.DirectionalLight(0xdceaff, 0.57);
    this.rimLight.position.set(42, 23, -31);
    this.scene.add(this.rimLight, this.practical);


    this.setQuality(this.pilot.tier);
    document.addEventListener('visibilitychange',()=>this.pilot.reset());
    window.addEventListener('resize', () => this.handleResize());
  }

  // The visible sky and the reflection probe share orientation and colour.
  // Only the over-range key and two occluding shed faces are probe-only.
  public installDaylight(field:THREE.Texture, cube:THREE.Texture, bands:THREE.Texture){
    const gl=this.renderer.getContext() as WebGL2RenderingContext;this.detail.hall.setMap(field,gl.getParameter(gl.MAX_3D_TEXTURE_SIZE)<288);const probe=dayProbes(cube,bands);this.scene.environment=probe.full;
    this.scene.environmentIntensity=.92;this.detail.hall.setProbe(probe.fast);
  }

  public setQuality(preset: QualityPreset) {
    if(this.applied&&preset===this.quality)return;this.applied=true;
    this.quality = preset;this.detail.hall.quality(preset!=='HIGH',preset==='PERFORMANCE');
    this.detail.setFluid(preset==='PERFORMANCE');
    const shadow=this.sunLight.shadow, range=preset==='PERFORMANCE'?24:31, size=preset==='HIGH'?2048:preset==='MEDIUM'?1536:1024;
    this.renderer.shadowMap.enabled=true;shadow.mapSize.set(size,size);
    Object.assign(shadow.camera,{left:-range,right:range,top:range,bottom:-range});shadow.camera.updateProjectionMatrix();
    if(this.hdr)this.contactLighting.setAA(preset==='HIGH'?'best':'post',this.renderer);
    this.sunLight.shadow.map?.dispose();
    this.sunLight.shadow.map = null;
    this.handleResize();
  }

  public approachSpeed=0;private station=0;
  public updateSunTarget(focusX: number, focusY: number, focusZ: number) {
    this.station=focusZ;this.contactLighting.setCourseStation(focusZ);
    const at=coursePoint(this.sunLight.target.position,focusX,focusY,focusZ-9);
    // Quantise on the light's texel grid, not on a 50 cm course-space grid
    // (that grid rotated at every bend). Preserves smooth camera tracking.
    const texel=(2*this.sunLight.shadow.camera.right)/this.sunLight.shadow.mapSize.x;
    for(const axis of [this.shadowX,this.shadowY]){const u=at.dot(axis);at.addScaledVector(axis,Math.round(u/texel)*texel-u);}
    this.sunLight.target.updateMatrixWorld();
    const startLight = THREE.MathUtils.smoothstep(focusZ, -44, -13);
    // Retain the validated grid atmosphere, but do not wash the working
    // district out behind the plunge. Parallax there comes from real meshes.
    (this.scene.fog as THREE.FogExp2).density=THREE.MathUtils.lerp(.00225,.0036,startLight);
    this.sunLight.position.copy(this.sunOffset).lerp(this.startSunOffset, startLight);
    this.sunLight.position.add(this.sunLight.target.position);
    this.sunLight.color.copy(this.sunBaseColor).lerp(this.startSunColor, startLight);
    this.sunLight.intensity = THREE.MathUtils.lerp(3.52, 3.42, startLight);
    this.hemiLight.color.copy(this.skyBaseColor).lerp(this.startSkyColor, startLight);
    // Roofed sorting hall versus sunlit approaches. Only photographic fill
    // changes; inside/outside blend is continuous and leaves the studio rig alone.
    const roof=(1-THREE.MathUtils.smoothstep(Math.abs(focusZ+505),52,89));
    this.hemiLight.intensity=THREE.MathUtils.lerp(.68+.14*roof,.7,startLight);
    this.rimLight.intensity=THREE.MathUtils.lerp(.35+.11*roof,.39,startLight);
    this.sunLight.intensity*=1-.14*roof;
    // Align the existing reflection probe's bright lobe with the key light.
    this.scene.environmentRotation.y = 0;
    this.hemiLight.groundColor.copy(this.bounceBaseColor).lerp(this.startBounceColor, startLight);
    let closest = this.locations[0] as (typeof this.locations)[number];
    for (const fixture of this.locations) {
      if (Math.abs(focusZ - fixture.z) < Math.abs(focusZ - closest.z)) closest = fixture;
    }
    coursePoint(this.practical.position, closest.x, closest.y, closest.z);
    this.practical.intensity = closest.power * (1 - THREE.MathUtils.smoothstep(Math.abs(focusZ - closest.z), 21, 43));
  }

  // Inspection only: distance haze intended for a chase lens would erase the
  // plant at 500 m. Keep a trace of aerial perspective without losing the site.
  public surveyAtmosphere(distance:number) {this.inspection=true;
    (this.scene.fog as THREE.FogExp2).density=.18/(760+distance);
    this.contactLighting.setClip(this.camera.near,this.camera.far);
  }
  public restoreSurveyLens(){this.inspection=false;this.contactLighting.setClip(this.camera.near,this.camera.far);}

  private cssWidth=0;private cssHeight=0;
  public handleResize() {
    const w = window.innerWidth || 1920;
    const h = window.innerHeight || 1080;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    const auto=this.pilot.choice==='AUTO';
    const ratio=definition(w,h,window.devicePixelRatio||1,this.quality,auto?this.pilot.scale:this.pilot.manual,auto,this.pilot.emergency);
    this.still='';
    if(this.cssWidth!==w||this.cssHeight!==h||this.renderer.getPixelRatio()!==ratio){
      this.renderer.setDrawingBufferSize(w,h,ratio);this.cssWidth=w;this.cssHeight=h;
    }
    if (this.hdr) {
      const size = this.renderer.getDrawingBufferSize(this.drawingBuffer);
      this.contactLighting.resize(size.x, size.y);
    }
  }

  public setDepthOfField(mode: 'off' | 'garage' | 'race', gridBlend = 0, speed = 0) {
    if (mode === 'off') {
      this.contactLighting.setFocusBand(0, 0, 0);
      return;
    }
    if (mode === 'garage') {
      this.contactLighting.setFocusBand(8, 36, 5.2);
      return;
    }

    const pace = Math.min(speed, 35);
    this.contactLighting.setFocusBand(
      THREE.MathUtils.lerp(65 + 0.65 * pace, 38, gridBlend),
      THREE.MathUtils.lerp(145 + 1.4 * pace, 87, gridBlend),
      THREE.MathUtils.lerp(1.24, 3.35, gridBlend),
    );
  }

  public renderStill(phase:string){if(this.still===phase)return;this.render();this.still=phase;}
  public render() {this.still='';this.observer?.begin();try{this.submitScene();}finally{this.observer?.end();}}
  private submitScene(){
    if(this.surveyPlan){this.detail.update(this.surveyPlan,true);this.renderer.render(this.scene,this.surveyPlan);return;}
    this.detail.update(this.camera,this.inspection,this.station,this.approachSpeed);
    if (this.hdr) {
      this.contactLighting.render(this.renderer, this.scene, this.camera, this.quality==='HIGH'&&this.depthOfFieldEnabled&&!this.pilot.trim,this.quality,this.pilot.trim);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
    if(!this.reducedMotion)this.slipstream.render(this.renderer,this.quality==='PERFORMANCE');
  }
}
