import {SlipstreamLens} from '../vfx/SlipstreamLens';
import * as THREE from 'three';
import { coursePoint } from '../config/courseSpace';
import { FieldDetail } from './FieldDetail';
import { ContactLighting } from './ContactLighting';

export type QualityPreset = 'HIGH' | 'MEDIUM' | 'PERFORMANCE';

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
  public reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  public surveyPlan: THREE.OrthographicCamera | null = null;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly sunLight: THREE.DirectionalLight;
  public readonly rimLight: THREE.DirectionalLight;
  public readonly hemiLight: THREE.HemisphereLight;
  public quality: QualityPreset = 'HIGH';
  public readonly detail = new FieldDetail();
  private readonly softwareGL: boolean;
  public depthOfFieldEnabled = true;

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
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      // HIGH resolves its own 4-sample HDR target. No second multisampled
      // backbuffer, particularly on the low-cost software path.
      antialias: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    const gl=this.renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info');
    const device=info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'';
    this.softwareGL=/swiftshader|llvmpipe|softpipe|software rasterizer/i.test(device);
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


    if (this.softwareGL) this.setQuality('PERFORMANCE');
    else this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
  }

  // The visible sky and the reflection probe share orientation and colour.
  // Only the over-range key and two occluding shed faces are probe-only.
  public installDaylight(sky:THREE.Texture, field:THREE.Texture){
    this.detail.hall.setMap(field);
    const pmrem=new THREE.PMREMGenerator(this.renderer),scene=new THREE.Scene();
    const g=new THREE.SphereGeometry(40,40,24);g.rotateY(-Math.PI*.35);
    const dome=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:sky,side:THREE.BackSide}));scene.add(dome);
    const sun=new THREE.Mesh(new THREE.SphereGeometry(2.2,20,12),new THREE.MeshBasicMaterial({color:new THREE.Color(5.6,4.55,3.55)}));
    sun.position.copy(this.sunOffset).setLength(33);scene.add(sun);
    for(const [x,z,yaw] of [[-26,-10,.38],[24,15,-.66]]){
      const wall=new THREE.Mesh(new THREE.BoxGeometry(2.8,8.1,27),new THREE.MeshBasicMaterial({color:0x415a58}));wall.position.set(x,-2.8,z);wall.rotation.y=yaw;scene.add(wall);}
    const grade=new THREE.Mesh(new THREE.PlaneGeometry(96,96),new THREE.MeshBasicMaterial({color:0x817e70}));grade.position.y=-8;grade.rotation.x=-Math.PI/2;scene.add(grade);
    this.scene.environment=pmrem.fromScene(scene,.012).texture;this.scene.environmentIntensity=.92;
    scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();o.material.dispose();}});pmrem.dispose();
  }

  public setQuality(preset: QualityPreset) {
    this.quality = preset;
    this.detail.setFluid(preset==='PERFORMANCE');
    if (preset === 'HIGH') {
      this.renderer.shadowMap.enabled = true;
      this.sunLight.shadow.mapSize.set(2048, 2048);
    } else if (preset === 'MEDIUM') {
      this.renderer.shadowMap.enabled = true;
      this.sunLight.shadow.mapSize.set(1024, 1024);
    } else {
      this.renderer.shadowMap.enabled = false;
    }
    this.sunLight.shadow.map?.dispose();
    this.sunLight.shadow.map = null;
    this.handleResize();
  }

  public updateSunTarget(focusX: number, focusY: number, focusZ: number) {
    this.contactLighting.setCourseStation(focusZ);
    const at=coursePoint(this.sunLight.target.position,focusX,focusY,focusZ-9);
    // Quantise on the light's texel grid, not on a 50 cm course-space grid
    // (that grid rotated at every bend). Preserves smooth camera tracking.
    const texel=62/this.sunLight.shadow.mapSize.x;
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
  public surveyAtmosphere(distance:number) {
    (this.scene.fog as THREE.FogExp2).density=.18/(760+distance);
    this.contactLighting.setClip(this.camera.near,this.camera.far);
  }
  public restoreSurveyLens(){this.contactLighting.setClip(this.camera.near,this.camera.far);}

  public handleResize() {
    const w = window.innerWidth || 1920;
    const h = window.innerHeight || 1080;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    const maxPR = this.quality === 'HIGH' ? 2 : this.quality === 'MEDIUM' ? 1.5 : 1;
    const pixelBudget = this.quality === 'HIGH' ? 3_686_400 : this.quality === 'MEDIUM' ? 2_304_000 : (this.softwareGL ? 320_000 : 1_048_576);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPR, Math.sqrt(pixelBudget / (w * h))));
    this.renderer.setSize(w, h, false);
    if (this.quality === 'HIGH') {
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
      THREE.MathUtils.lerp(1.55, 4.6, gridBlend),
    );
  }

  public render() {
    if(this.surveyPlan){this.detail.update(this.surveyPlan,true);this.renderer.render(this.scene,this.surveyPlan);return;}
    this.detail.update(this.camera);
    if (this.quality === 'HIGH') {
      this.contactLighting.render(this.renderer, this.scene, this.camera, this.depthOfFieldEnabled);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
    if(!this.reducedMotion)this.slipstream.render(this.renderer,this.quality==='PERFORMANCE');
  }
}
