import * as T from "three";
import { exposureVolume, probeGLSL } from "./DayProbe";
import { courseFrame } from "../config/courseSpace";

/** Low-frequency irradiance lives in the space occupied by the factory, not
 * in the floor's colour map. A single native trilinear sample interpolates the same eight neighbours.
 * R: open hemisphere. G: area-sun visibility (Fluid without dynamic PCF).
 * B: local accessibility. Sample along the normal, away from the sheet that
 * generated the voxel, and blend to open air outside the baked domain. */
export class HallLight {
  private map?: T.Data3DTexture | T.DataArrayTexture;
  private layers = false;
  private probe?: T.Data3DTexture;
  private compact = false;private bakedSun={value:0};
  private studio = false;
  private materials = new Set<T.Material>();
  setProbe(tex: T.Data3DTexture) {
    this.probe = tex;
  }
  quality(compact: boolean,localOnly=false) {
    this.bakedSun.value=+localOnly;
    if (this.compact === compact) return;
    this.compact = compact;
    for (const m of this.materials) m.needsUpdate = true;
  }

  private seen = new WeakSet<T.Material>();
  private local = { value: 1 };
  setMap(map: T.Texture, layers: boolean) {
    this.layers = layers;
    this.map = exposureVolume(map, layers);
  }
  enable(enabled: boolean) {
    this.local.value = +enabled;
    if (this.studio === !enabled) return;
    this.studio = !enabled;
    for (const m of this.materials) m.needsUpdate = true;
  }
  surface(m: T.Material, fluid = false) {
    if (!this.map || !(m instanceof T.MeshStandardMaterial) || this.seen.has(m))
      return;
    this.seen.add(m);
    this.materials.add(m);
    const old = m.onBeforeCompile.bind(m),
      key = m.customProgramCacheKey();
    m.customProgramCacheKey = () =>
      key + `/day11/${+fluid}/${+this.compact}/${+this.studio}`;
    const f = courseFrame(-286);
    m.onBeforeCompile = (s, r) => {
      old(s, r);
      // r170 caches programs per key, but keeps one latest uniforms object
      // per material. A reused Medium program must still bind its sampler3D
      // after a High/studio compile, or it aliases a sampler2D and loses draws.
      // Inactive uniforms are ignored by WebGLUniforms.seqWithValue.
      s.uniforms.dayBands = { value: this.probe };
      s.uniforms.hallField = { value: this.map };
      s.uniforms.hallLocal = this.local;s.uniforms.bakedSun=this.bakedSun;
      if (this.compact && !this.studio) {
        const env = T.ShaderChunk.envmap_physical_pars_fragment
          .replace(
            "textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )",
            "vec4(dayDiffuse(envMapRotation * worldNormal),1.)",
          )
          .replace(
            "textureCubeUV( envMap, envMapRotation * reflectVec, roughness )",
            "vec4(daySpec(envMapRotation * reflectVec, roughness),1.)",
          );
        s.fragmentShader =
          probeGLSL +
          s.fragmentShader.replace(
            "#include <envmap_physical_pars_fragment>",
            env,
          );
      }
      if (this.studio) return;
      s.vertexShader =
        "varying vec3 hallPoint;\n" +
        s.vertexShader.replace(
          "#include <project_vertex>",
          `#include <project_vertex>
        vec4 hp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          hp=instanceMatrix*hp;
        #endif
        hallPoint=(modelMatrix*hp).xyz;`,
        );
      s.fragmentShader =
        `varying vec3 hallPoint;uniform highp ${this.layers ? "sampler2DArray" : "sampler3D"} hallField;uniform float hallLocal,bakedSun;
        vec3 hallExposure(vec3 n){vec3 q=(hallPoint+1.70*n-vec3(-54.,-12.,-438.))*.5-.5;
          float edge=clamp(min(min(q.x,287.-q.x),min(q.z,239.-q.z)),0.,1.)*clamp(31.-q.y,0.,1.);
          if(edge<=0.)return vec3(1.);
          ${this.layers ? `vec2 uv=(q.xz+.5)/vec2(288.,240.);float y=clamp(q.y,0.,31.);vec3 light=mix(texture(hallField,vec3(uv,floor(y))).rgb,texture(hallField,vec3(uv,ceil(y))).rgb,fract(y));` : `vec3 light=texture(hallField,(q.xzy+.5)/vec3(288.,240.,32.)).rgb;`}return mix(vec3(1.),light,edge);}
        vec3 sortingLight(vec3 N){
          vec2 delta=hallPoint.xz-vec2(${f.x.toFixed(6)},${f.z.toFixed(6)});
          vec2 p=mat2(${Math.cos(f.yaw).toFixed(8)},${Math.sin(f.yaw).toFixed(8)},${(-Math.sin(f.yaw)).toFixed(8)},${Math.cos(f.yaw).toFixed(8)})*delta;
          float dy=8.24-hallPoint.y;
          if(abs(p.y) > 7. || abs(p.x)>11. || dy<0. || dy>7.)return vec3(0.);
          // Two asymmetric linear luminaires recessed in the under-header.
          float side=sign(p.x),lx=side*5.5;vec2 q=vec2(lx+clamp(p.x-lx,-2.35,2.35)-p.x,-.25-p.y);
          vec3 ray=vec3(q.x*${Math.cos(f.yaw).toFixed(8)}+q.y*${Math.sin(f.yaw).toFixed(8)},dy,-q.x*${Math.sin(f.yaw).toFixed(8)}+q.y*${Math.cos(f.yaw).toFixed(8)});
          return (side<0.?vec3(1.,.78,.41):vec3(.58,1.,.83))*hallLocal*9.2*max(0.,dot(N,normalize(ray)))*(1.-smoothstep(2.6,7.,abs(p.y)))/(2.9+dot(ray,ray));}
        ` +
        s.fragmentShader.replace(
          "#include <aomap_fragment>",
          `#include <aomap_fragment>
        vec3 aperture=hallExposure(inverseTransformDirection(normal,viewMatrix));
        reflectedLight.directDiffuse+=sortingLight(inverseTransformDirection(normal,viewMatrix))*material.diffuseColor;
        float sky=mix(.32,1.,aperture.r), cavity=mix(.77,1.,aperture.b);
        reflectedLight.indirectDiffuse*=mix(vec3(.81,.91,1.),vec3(1.),aperture.r)*sky*cavity;
        reflectedLight.indirectSpecular*=mix(.57,1.,aperture.r)*cavity;
        float sun=mix(1.,mix(.40,1.,aperture.g),bakedSun);reflectedLight.directDiffuse*=sun;reflectedLight.directSpecular*=sun;`,
        );
    };
    m.needsUpdate = true;
  }
}
