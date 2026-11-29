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
  private readonly sunOffset = new THREE.Vector3(-55, 35, 23);
  private readonly startSunOffset = new THREE.Vector3(-34, 32, 29);
  private readonly sunBaseColor = new THREE.Color(0xffe7c5);
  private readonly startSunColor = new THREE.Color(0xffebce);
  private readonly skyBaseColor = new THREE.Color(0xecf6ff);
  private readonly startSkyColor = new THREE.Color(0xd1e6ff);
  private readonly bounceBaseColor = new THREE.Color(0x94a99b);
  private readonly startBounceColor = new THREE.Color(0xbbac92);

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
    this.hemiLight = new THREE.HemisphereLight(0xecf6ff, 0xa0998c, 0.78);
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
    this.sunLight.shadow.normalBias = 0.018;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Secondary cool sky-rim & concrete bounce counter-light (zero shadow cost, sculpts shadowed forms!)
    this.rimLight = new THREE.DirectionalLight(0xdceaff, 0.57);
    this.rimLight.position.set(42, 23, -31);
    this.scene.add(this.rimLight, this.practical);

    this.buildProceduralEnvironmentMap();
    if (this.softwareGL) this.setQuality('PERFORMANCE');
    else this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
  }

  private buildProceduralEnvironmentMap() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    const skyGeo = new THREE.SphereGeometry(42, 32, 20);
    const pos = skyGeo.attributes.position;
    const cols: number[] = [];
    const cTop = new THREE.Color(0x3778bb);
    const cMid = new THREE.Color(0x88b5e3);
    const cHoriz = new THREE.Color(0xdcf0ff);
    const cGround = new THREE.Color(0x363d45);
    const cEmerald = new THREE.Color(0x00b878);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 42;
      const x = pos.getX(i) / 42;
      if (y >= 0) {
        if (y < 0.25) {
          tmp.copy(cHoriz).lerp(cMid, y / 0.25);
        } else {
          tmp.copy(cMid).lerp(cTop, Math.pow((y - 0.25) / 0.75, 0.75));
        }
      } else {
        tmp.copy(cHoriz).lerp(cGround, Math.min(1, Math.abs(y) * 3.2));
        if (Math.abs(x) > 0.52) tmp.lerp(cEmerald, 0.16);
      }
      cols.push(tmp.r, tmp.g, tmp.b);
    }
    skyGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const skyMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide });
    envScene.add(new THREE.Mesh(skyGeo, skyMat));

    // Specular sun disc + warm sunlit cloud reflector cards for realistic metallic/glass/satin-floor glints
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(4.4, 16, 12),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(7.2, 6.6, 5.2) })
    );
    sunDisc.position.set(19, 28, 20);
    envScene.add(sunDisc);

    const cloudCardMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.65, 1.72, 1.82), side: THREE.DoubleSide });
    for (const [cx, cy, cz, ry] of [
      [-24, 10, -18, 0.6],
      [26, 9, -20, -0.6],
      [0, 12, -32, 0.0],
    ]) {
      const card = new THREE.Mesh(new THREE.PlaneGeometry(18, 6), cloudCardMat);
      card.position.set(cx, cy, cz);
      card.rotation.y = ry;
      envScene.add(card);
    }

    const envRT = pmrem.fromScene(envScene, 0.02);
    this.scene.environment = envRT.texture;
    this.scene.environmentIntensity = 0.66;

    skyGeo.dispose();
    skyMat.dispose();
    cloudCardMat.dispose();
    pmrem.dispose();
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
    const sx = Math.round(focusX * 2) * 0.5;
    const sy = Math.round(focusY * 2) * 0.5;
    const sz = Math.round(focusZ * 2) * 0.5 - 9;
    coursePoint(this.sunLight.target.position, sx, sy, sz);
    this.sunLight.target.updateMatrixWorld();
    const startLight = THREE.MathUtils.smoothstep(focusZ, -44, -13);
    // Retain the validated grid atmosphere, but do not wash the working
    // district out behind the plunge. Parallax there comes from real meshes.
    (this.scene.fog as THREE.FogExp2).density=THREE.MathUtils.lerp(.00225,.0036,startLight);
    this.sunLight.position.copy(this.sunOffset).lerp(this.startSunOffset, startLight);
    this.sunLight.position.add(this.sunLight.target.position);
    this.sunLight.color.copy(this.sunBaseColor).lerp(this.startSunColor, startLight);
    this.sunLight.intensity = THREE.MathUtils.lerp(3.03, 3.05, startLight);
    this.hemiLight.color.copy(this.skyBaseColor).lerp(this.startSkyColor, startLight);
    // Roofed sorting hall versus sunlit approaches. Only photographic fill
    // changes; inside/outside blend is continuous and leaves the studio rig alone.
    const roof=(1-THREE.MathUtils.smoothstep(Math.abs(focusZ+505),52,89));
    this.hemiLight.intensity=THREE.MathUtils.lerp(.71+.18*roof,.78,startLight);
    this.rimLight.intensity=THREE.MathUtils.lerp(.65+.16*roof,.57,startLight);
    this.sunLight.intensity*=1-.14*roof;
    // Align the existing reflection probe's bright lobe with the key light.
    this.scene.environmentRotation.y = THREE.MathUtils.lerp(-.31,-1.34,startLight);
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
