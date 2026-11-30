import * as THREE from 'three';
import { DECK_SEGMENTS, deckCenterAt } from '../config/courseData';
import { coursePoint, courseYaw } from '../config/courseSpace';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const search = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D cameraDepth;
  uniform mat4 inverseProjection;
  uniform vec2 depthPixel;
  uniform vec2 projectionScale;
  uniform float startContact;

  vec3 viewPosition(vec2 uv, float depth) {
    vec4 p = inverseProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }

  vec2 pixelCenter(vec2 uv) {
    vec2 cell = floor(uv / depthPixel + 0.0001);
    return clamp((cell + 0.5) * depthPixel, depthPixel * 0.5, 1.0 - depthPixel * 0.5);
  }

  vec3 depthOffset(vec2 uv, vec3 p, vec2 axis) {
    vec2 ab = pixelCenter(uv + axis);
    vec2 ba = pixelCenter(uv - axis);
    vec3 a = viewPosition(ab, texture2D(cameraDepth, ab).x) - p;
    vec3 b = p - viewPosition(ba, texture2D(cameraDepth, ba).x);
    return abs(a.z) < abs(b.z) ? a : b;
  }

  void main() {
    vec2 centerUv = pixelCenter(vUv);
    float centerDepth = texture2D(cameraDepth, centerUv).x;
    if (centerDepth >= 0.99995) {
      gl_FragColor = vec4(1.0);
      return;
    }
    vec3 p = viewPosition(centerUv, centerDepth);
    vec3 dx = depthOffset(centerUv, p, vec2(depthPixel.x, 0.0));
    vec3 dy = depthOffset(centerUv, p, vec2(0.0, depthPixel.y));
    vec3 normal = normalize(cross(dx, dy));
    const float rotation = 0.29;
    float occlusion = 0.0;
    float separation = mix(0.035, 0.022, startContact);
    float radius = mix(.98, 0.92, startContact);
    vec2 stride = projectionScale * radius / max(-p.z * 2.0, 0.05);
    for (int i = 0; i < 12; i++) {
      float angle = float(i) * 0.52359878 + rotation;
      float shell = mod(float(i), 2.0) == 0.0 ? 0.42 : 0.94;
      vec2 probe = centerUv + vec2(cos(angle), sin(angle)) * stride * shell;
      if (any(lessThan(probe, depthPixel)) || any(greaterThan(probe, 1.0 - depthPixel))) continue;
      vec2 uv = pixelCenter(probe);
      vec3 offset = viewPosition(uv, texture2D(cameraDepth, uv).x) - p;
      float range = length(offset);
      float above = max(dot(normal, offset) - separation, 0.0) / max(range, 0.04);
      occlusion += above * (1.0 - smoothstep(0.13, radius, range));
    }
    float contact = 1.0 - min(0.43, occlusion * mix(0.28, 0.28, startContact));
    contact = mix(contact, 1.0, smoothstep(65.0, 112.0, -p.z));
    contact = mix(1.0, contact, smoothstep(0.0, 0.028, vUv.y));
    gl_FragColor = vec4(contact, contact, contact, 1.0);
  }
`;

const reflectionSearch = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D sceneColor;
  uniform sampler2D sceneDepth;
  uniform mat4 inverseProjection;
  uniform mat4 projection;
  uniform mat4 cameraWorld;
  uniform vec2 depthPixel;

  vec2 centerOf(vec2 uv) {
    vec2 cell = floor(uv / depthPixel + 0.0001);
    return clamp((cell + 0.5) * depthPixel, depthPixel * 0.5, 1.0 - depthPixel * 0.5);
  }

  vec3 viewPosition(vec2 uv) {
    vec4 p = inverseProjection * vec4(uv * 2.0 - 1.0, texture2D(sceneDepth, uv).x * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }

  vec2 project(vec3 p) {
    vec4 q = projection * vec4(p, 1.0);
    return q.xy / q.w * 0.5 + 0.5;
  }

  // The coatings are applied to these racing slabs only. Their planes are
  // data-driven so a platform change cannot shade props above the course.
  uniform vec4 deckPlanes[20]; // centre XYZ and half length
  uniform vec4 deckFrames[20]; // cos yaw, sin yaw, half width and grade
  uniform int deckCount;

  void main() {
    vec2 uv = centerOf(vUv);
    vec3 p = viewPosition(uv);
    vec3 world = (cameraWorld * vec4(p, 1.0)).xyz;
    if (-p.z > 85.0) discard;
    vec3 floorNormal = vec3(0.0, 1.0, 0.0);
    float amount = 0.0;
    for (int i = 0; i < 20; i++) {
      if (i >= deckCount) break;
      vec4 d = deckPlanes[i];
      vec4 basis = deckFrames[i];
      vec2 delta = world.xz - d.xz;
      float localX = dot(delta, vec2(basis.x, -basis.y));
      float localZ = dot(delta, vec2(basis.y, basis.x));
      if (abs(localZ) >= d.w || abs(localX) > basis.z) continue;
      float deckY = d.y + basis.w * localZ;
      if (abs(world.y - deckY) > 0.035) continue;
      floorNormal = vec3(-basis.y * basis.w, 1.0, -basis.x * basis.w);
      amount = world.z > -24.0 ? 0.29 : 0.38;
      break;
    }
    if (amount < 0.01) discard;

    vec3 normal = normalize(transpose(mat3(cameraWorld)) * floorNormal);
    vec3 ray = reflect(normalize(p), normal);
    float travel = 0.40;
    float lastTravel = travel;
    for (int i = 0; i < 15; i++) {
      travel += 0.38 + float(i) * 0.26;
      vec3 samplePos = p + ray * travel;
      if (samplePos.z > -0.32) break;
      vec2 target = project(samplePos);
      if (any(lessThan(target, vec2(0.006))) || any(greaterThan(target, vec2(0.994)))) break;
      float depthDelta = viewPosition(centerOf(target)).z - samplePos.z;
      if (depthDelta >= 0.0 && depthDelta < 1.25 + travel * 0.037) {
        float lo = lastTravel;
        float hi = travel;
        for (int step = 0; step < 3; step++) {
          float t = (lo + hi) * 0.5;
          vec3 rayP = p + ray * t;
          if (viewPosition(centerOf(project(rayP))).z - rayP.z > 0.0) hi = t; else lo = t;
        }
        target = project(p + ray * hi);
        vec2 edge = min(target, 1.0 - target);
        float edgeFade = smoothstep(0.008, 0.14, min(edge.x, edge.y));
        float fresnel = 0.41 + 0.59 * pow(1.0 - clamp(dot(normal, normalize(-p)), 0.0, 1.0), 4.0);
        float mask = edgeFade * fresnel * amount * (1.0 - smoothstep(7.0, 24.0, travel));
        vec3 sampleColor = texture2D(sceneColor, target).rgb;
        gl_FragColor = vec4(sampleColor * mask, mask);
        return;
      }
      lastTravel = travel;
    }
    discard;
  }
`;

const combine = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D sceneColor;
  uniform sampler2D sceneDepth;
  uniform sampler2D contactLight;
  uniform sampler2D floorReflection;
  uniform vec2 reflectionPixel;
  uniform bool reflectDeck;
  uniform vec2 contactPixel;
  uniform float nearClip;
  uniform float farClip;
  uniform vec2 depthPixel;
  uniform vec3 focusBand;

  float viewDistance(vec2 uv) {
    float z = texture2D(sceneDepth, uv).x;
    return nearClip * farClip / (farClip - (farClip - nearClip) * z);
  }

  vec3 colorWithDepthOfField(float distance) {
    vec3 sharp = texture2D(sceneColor, vUv).rgb;
    if (focusBand.z <= 0.0 || distance <= focusBand.x) return sharp;

    float defocus = smoothstep(focusBand.x, focusBand.y, distance);
    vec2 spread = depthPixel * (focusBand.z * defocus);
    float tolerance = max(0.70, distance * 0.027);
    vec3 total = sharp * 2.0;
    float weight = 2.0;
    // Depth-gate the gathers to prevent the foreground bleeding into the halo.
    const vec2 diagonal = vec2(0.70710678);
    const vec2 directions[8] = vec2[8](
      vec2(1.0,0.0), vec2(-1.0,0.0), vec2(0.0,1.0), vec2(0.0,-1.0),
      diagonal, -diagonal, vec2(diagonal.x,-diagonal.y), vec2(-diagonal.x,diagonal.y)
    );
    for (int i = 0; i < 8; i++) {
      vec2 uv = clamp(vUv + directions[i] * spread, depthPixel * 0.5, 1.0 - depthPixel * 0.5);
      float delta = abs(distance - viewDistance(uv));
      float sameLayer = 1.0 - smoothstep(tolerance, tolerance * 2.6, delta);
      total += texture2D(sceneColor, uv).rgb * sameLayer;
      weight += sameLayer;
    }
    return mix(sharp, total / weight, defocus);
  }

  uniform int edgeMode;
  uniform bool simpleOutput;
  float luminance(vec3 c){return sqrt(max(0.,dot(c,vec3(.2126,.7152,.0722))));}
  vec3 antialias(vec3 color,float distance){
    if(edgeMode==2)return color; // coverage already resolved by hardware
    if(edgeMode==0){
    // Restrained single-resolve AA. Only mix adjacent samples at depth
    // discontinuities. Screen printing and signage within a face stay sharp.
    vec3 edgeSum=vec3(0.);float edgeWeight=0.;
    for(int i=0;i<4;i++){vec2 off=i==0?vec2(depthPixel.x,0.):i==1?vec2(-depthPixel.x,0.):i==2?vec2(0.,depthPixel.y):vec2(0.,-depthPixel.y);
      float diff=abs(viewDistance(vUv+off)-distance);if(diff>max(.18,.035*distance)){edgeSum+=texture2D(sceneColor,vUv+off).rgb;edgeWeight+=1.;}}
    return (color+edgeSum*.095)/(1.+edgeWeight*.095);
    }
    // Directional subpixel resolve. In linear HDR, measure contrast in a
    // perceptual domain. Never average an entire 3x3 or sharpen the image.
    vec2 d=depthPixel;
    float a=luminance(texture2D(sceneColor,vUv-d).rgb), b=luminance(texture2D(sceneColor,vUv+vec2(d.x,-d.y)).rgb);
    float c=luminance(texture2D(sceneColor,vUv+vec2(-d.x,d.y)).rgb), e=luminance(texture2D(sceneColor,vUv+d).rgb);
    float l=luminance(color),lo=min(l,min(min(a,b),min(c,e))),hi=max(l,max(max(a,b),max(c,e)));
    if(hi-lo<max(.042,hi*.12))return color;
    vec2 axis=vec2((c+e)-(a+b),(a+c)-(b+e));
    vec2 span=clamp(axis/(min(abs(axis.x),abs(axis.y))+max(.032,(a+b+c+e)*.026)),vec2(-3.),vec2(3.))*d;
    vec3 along=.5*(texture2D(sceneColor,vUv+span*.24).rgb+texture2D(sceneColor,vUv-span*.24).rgb);
    return mix(color,along,.68);
  }
  void main() {
    if(simpleOutput){gl_FragColor=vec4(antialias(texture2D(sceneColor,vUv).rgb,0.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return;
    }
    vec2 grid = vUv / contactPixel - 0.5;
    vec2 cell = (floor(grid) + 0.5) * contactPixel;
    vec2 fraction = fract(grid);
    float distance = viewDistance(vUv);
    float value = 0.0;
    float weight = 0.0;
    for (int x = 0; x <= 1; x++) {
      for (int y = 0; y <= 1; y++) {
        vec2 offset = vec2(float(x),float(y));
        vec2 uv = cell + offset * contactPixel;
        vec2 weights = mix(1.0 - fraction, fraction, offset);
        float w = weights.x * weights.y;
        w *= exp(-abs(distance - viewDistance(uv)) * (9.0 / max(1.0, distance * 0.025)));
        value += texture2D(contactLight, uv).r * w;
        weight += w;
      }
    }
    float ao = weight > 0.0001 ? value / weight : 1.0;
    // The seal coat is satin. Broaden the low-resolution reflection lobe
    // instead of exposing isolated ray hits as sharp mirrored markings.
    vec2 spread = reflectionPixel * vec2(2.25, 1.55);
    vec4 reflected = vec4(0.);
    if(reflectDeck){reflected = texture2D(floorReflection, vUv) * 0.28;
    reflected += texture2D(floorReflection, vUv + vec2(spread.x, 0.0)) * 0.12;
    reflected += texture2D(floorReflection, vUv - vec2(spread.x, 0.0)) * 0.12;
    reflected += texture2D(floorReflection, vUv + vec2(0.0, spread.y)) * 0.12;
    reflected += texture2D(floorReflection, vUv - vec2(0.0, spread.y)) * 0.12;
    reflected += texture2D(floorReflection, vUv + spread) * 0.06;
    reflected += texture2D(floorReflection, vUv - spread) * 0.06;
    reflected += texture2D(floorReflection, vUv + vec2(spread.x, -spread.y)) * 0.06;
    reflected += texture2D(floorReflection, vUv + vec2(-spread.x, spread.y)) * 0.06;
    }
    vec3 color = colorWithDepthOfField(distance);
    color=antialias(color,distance);
    color = color * (1.0 - reflected.a * 0.23) + reflected.rgb * 0.51;
    vec3 shaded = color * mix(vec3(0.96,0.97,1.0), vec3(1.0), ao) * ao;
    gl_FragColor = vec4(shaded, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/** Depth-only contact shading, evaluated at half resolution and upsampled across surfaces. */
export class ContactLighting {
  private readonly color = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    samples: 0,
    depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType),
  });
  private readonly contact = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    depthBuffer: false,
  });
  private readonly reflection = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType, depthBuffer: false,
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
  });
  private readonly reflectionMaterial: THREE.ShaderMaterial;
  private readonly gloss: FullScreenQuad;
  private readonly clearColor = new THREE.Color();
  private readonly depthPixel = new THREE.Vector2();
  private readonly contactPixel = new THREE.Vector2();
  private readonly reflectionPixel = new THREE.Vector2();
  private readonly focusBand = new THREE.Vector3();
  private readonly blurBand = new THREE.Vector3();
  private blurPixelDensity = 1;
  private readonly projectionScale = new THREE.Vector2();
  private readonly ambient: FullScreenQuad;
  private readonly output: FullScreenQuad;
  private readonly deckProbes = DECK_SEGMENTS
    .filter(deck => deck.surface === 'start_grid' || deck.surface === 'start_ramp' || deck.isDownhill)
    .flatMap(deck => {
      const size = deck.zStart - deck.zEnd;
      const count = deck.isDownhill ? Math.ceil(size / 4) : 1;
      const grade = (deck.yEnd - deck.yStart) / -size;
      return Array.from({ length: count }, (_, i) => {
        const station = deck.zStart - size * (i + 0.5) / count;
        const ground = coursePoint(new THREE.Vector3(), deckCenterAt(deck,station), deck.yStart + grade * (station - deck.zStart), station);
        const yaw = courseYaw(station);
        return { station, center: new THREE.Vector4(ground.x, ground.y, ground.z, size * 0.5 / count + 0.16),
          frame: new THREE.Vector4(Math.cos(yaw), Math.sin(yaw), deck.width * 0.5, grade) };
      });
    });
  private station = 0;
  private probeBand = Infinity;

  constructor(camera: THREE.PerspectiveCamera) {
    this.ambient = new FullScreenQuad(new THREE.ShaderMaterial({
      vertexShader: vertex, fragmentShader: search, depthTest: false, depthWrite: false, toneMapped: false,
      uniforms: {
        cameraDepth: { value: this.color.depthTexture },
        inverseProjection: { value: camera.projectionMatrixInverse },
        depthPixel: { value: this.depthPixel },
        projectionScale: { value: this.projectionScale },
        startContact: { value: 0 },
      },
    }));
    this.reflectionMaterial = new THREE.ShaderMaterial({
      vertexShader: vertex, fragmentShader: reflectionSearch, depthTest: false, depthWrite: false, toneMapped: false,
      uniforms: {
        sceneColor: { value: this.color.texture }, sceneDepth: { value: this.color.depthTexture },
        inverseProjection: { value: camera.projectionMatrixInverse }, projection: { value: camera.projectionMatrix },
        cameraWorld: { value: camera.matrixWorld }, depthPixel: { value: this.depthPixel },
        deckPlanes: { value: Array.from({ length: 20 }, () => new THREE.Vector4()) },
        deckFrames: { value: Array.from({ length: 20 }, () => new THREE.Vector4()) }, deckCount: { value: 0 },
      },
    });
    this.gloss = new FullScreenQuad(this.reflectionMaterial);
    this.output = new FullScreenQuad(new THREE.ShaderMaterial({
      vertexShader: vertex, fragmentShader: combine, depthTest: false, depthWrite: false,
      uniforms: {
        sceneColor: { value: this.color.texture }, sceneDepth: { value: this.color.depthTexture },
        contactLight: { value: this.contact.texture }, contactPixel: { value: this.contactPixel },
        floorReflection: { value: this.reflection.texture },
        reflectionPixel: { value: this.reflectionPixel }, reflectDeck:{value:true},
        edgeMode:{value:1},simpleOutput:{value:false},nearClip: { value: camera.near }, farClip: { value: camera.far },
        depthPixel: { value: this.depthPixel }, focusBand: { value: this.blurBand },
      },
    }));
  }

  private supported:number[]|undefined;
  aaName='post';
  setAA(request:'edge'|'post'|'best'|'2'|'4',renderer:THREE.WebGLRenderer){
    if(!this.supported){const gl=renderer.getContext() as WebGL2RenderingContext;
      const counts=(fmt:number)=>Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,fmt,gl.SAMPLES) as Int32Array);
      const depth=counts(gl.DEPTH_COMPONENT24);this.supported=counts(gl.RGBA16F).filter(n=>depth.includes(n));}
    const samples=request==='best'?([2,4].find(n=>this.supported!.includes(n))??0):this.supported.includes(Number(request))?Number(request):0;
    if(this.color.samples!==samples){this.color.dispose();this.color.samples=samples;}
    this.aaName=samples?'MSAA '+samples+'×':request==='edge'?'bord 11':'post directionnel';
    (this.output.material as THREE.ShaderMaterial).uniforms.edgeMode.value=samples?2:request==='edge'?0:1;
    return {requested:request,effective:this.aaName,counts:this.supported.slice()};
  }

  setCourseStation(station: number) {
    this.station = station;
    const band = Math.floor(station / 7);
    if (band === this.probeBand) return;
    this.probeBand = band;
    const stationAhead = station - 13;
    const visible = this.deckProbes.filter(p => Math.abs(p.station - stationAhead) < 38)
      .sort((a, b) => Math.abs(a.station - stationAhead) - Math.abs(b.station - stationAhead)).slice(0, 20);
    const u = this.reflectionMaterial.uniforms;
    u.deckCount.value = visible.length;
    visible.forEach((probe, i) => {
      u.deckPlanes.value[i].copy(probe.center);
      u.deckFrames.value[i].copy(probe.frame);
    });
  }

  setClip(near:number,far:number){
    const u=(this.output.material as THREE.ShaderMaterial).uniforms;
    u.nearClip.value=near;u.farClip.value=far;
  }

  setFocusBand(near: number, far: number, radiusAt1080p: number) {
    this.focusBand.set(near, far, radiusAt1080p);
  }

  resize(width: number, height: number) {
    this.blurPixelDensity = height / 1080;
    const halfWidth = Math.ceil(width / 2);
    const halfHeight = Math.ceil(height / 2);
    this.color.setSize(width, height);
    this.contact.setSize(halfWidth, halfHeight);
    this.reflection.setSize(Math.ceil(width / 3), Math.ceil(height / 3));
    this.reflectionPixel.set(1 / this.reflection.width, 1 / this.reflection.height);
    this.depthPixel.set(1 / width, 1 / height);
    this.contactPixel.set(1 / halfWidth, 1 / halfHeight);
  }

  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, depthOfField: boolean,profile="HIGH",trim=false) {
    const oldAutoReset = renderer.info.autoReset;
    renderer.info.autoReset = false;
    if(oldAutoReset)renderer.info.reset();
    try {
      renderer.setRenderTarget(this.color);
      renderer.render(scene, camera);
      const u=(this.output.material as THREE.ShaderMaterial).uniforms;u.simpleOutput.value=profile==='PERFORMANCE';
      if(u.simpleOutput.value){renderer.setRenderTarget(null);this.output.render(renderer);return;}
      const p = camera.projectionMatrix.elements;
      this.projectionScale.set(p[0], p[5]);
      (this.ambient.material as THREE.ShaderMaterial).uniforms.startContact.value =
        THREE.MathUtils.smoothstep(this.station, -48, -20);
      renderer.setRenderTarget(this.contact);
      this.ambient.render(renderer);
      const reflective = profile==='HIGH'&&!trim&&(this.station > -38 || (this.station < -938 && this.station > -1140));
      (this.output.material as THREE.ShaderMaterial).uniforms.reflectDeck.value=reflective;
      if(reflective){renderer.setRenderTarget(this.reflection);
      renderer.getClearColor(this.clearColor);
      const alpha = renderer.getClearAlpha();
      renderer.setClearColor(0, 0);
      renderer.clear();
      renderer.setClearColor(this.clearColor, alpha);

        const autoClear = renderer.autoClear;
        renderer.autoClear = false;
        try {
          this.gloss.render(renderer);
        } finally {
          renderer.autoClear = autoClear;
        }
      }
      renderer.setRenderTarget(null);
      this.blurBand.copy(this.focusBand);
      this.blurBand.z *= depthOfField ? this.blurPixelDensity : 0;
      this.output.render(renderer);
    } finally {
      renderer.setRenderTarget(null);
      renderer.info.autoReset = oldAutoReset;
    }
  }
}
