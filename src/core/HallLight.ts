import * as T from 'three';
import {courseFrame} from '../config/courseSpace';

/** Low-frequency irradiance lives in the space occupied by the factory, not
 * in the floor's colour map. Two bilinear samples interpolate 8 neighbours.
 * R: open hemisphere. G: area-sun visibility (Fluid without dynamic PCF).
 * B: local accessibility. Sample along the normal, away from the sheet that
 * generated the voxel, and blend to open air outside the baked domain. */
export class HallLight {
  private map?:T.Texture;
  private seen=new WeakSet<T.Material>();
  private local={value:1};
  setMap(map:T.Texture){this.map=map;map.flipY=false;map.colorSpace=T.NoColorSpace;map.minFilter=map.magFilter=T.LinearFilter;map.generateMipmaps=false;map.anisotropy=1;map.needsUpdate=true;}
  enable(enabled:boolean){this.local.value=+enabled;}
  surface(m:T.Material,fluid=false){
    if(!this.map||!(m instanceof T.MeshStandardMaterial)||this.seen.has(m))return;
    this.seen.add(m);const old=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey();
    m.customProgramCacheKey=()=>key+`/hall10/${+fluid}`;
    const f=courseFrame(-286);
    m.onBeforeCompile=(s,r)=>{old(s,r);s.uniforms.hallField={value:this.map};s.uniforms.hallLocal=this.local;
      s.vertexShader='varying vec3 hallPoint;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
        vec4 hp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          hp=instanceMatrix*hp;
        #endif
        hallPoint=(modelMatrix*hp).xyz;`);
      s.fragmentShader=`varying vec3 hallPoint;uniform sampler2D hallField;uniform float hallLocal;
        vec3 hallSlice(float y, vec2 xz){return texture2D(hallField,(vec2(mod(y,8.),floor(y*.125))+xz)/vec2(8.,4.)).rgb;}
        vec3 hallExposure(vec3 n){vec3 q=(hallPoint+1.70*n-vec3(-54.,-12.,-438.))*.5-.5;
          vec2 dim=vec2(288.,240.);vec2 uv=(clamp(q.xz,vec2(0.),dim-1.)+.5)/dim;float y=clamp(q.y,0.,31.);
          float edge=clamp(min(min(q.x,287.-q.x),min(q.z,239.-q.z)),0.,1.)*clamp(31.-q.y,0.,1.);
          return mix(vec3(1.),mix(hallSlice(floor(y),uv),hallSlice(min(31.,floor(y)+1.),uv),fract(y)),hallLocal*edge);}
        vec3 sortingLight(vec3 N){
          vec2 delta=hallPoint.xz-vec2(${f.x.toFixed(6)},${f.z.toFixed(6)});
          vec2 p=mat2(${Math.cos(f.yaw).toFixed(8)},${Math.sin(f.yaw).toFixed(8)},${(-Math.sin(f.yaw)).toFixed(8)},${Math.cos(f.yaw).toFixed(8)})*delta;
          float dy=8.24-hallPoint.y;
          if(abs(p.y) > 7. || abs(p.x)>11. || dy<0. || dy>7.)return vec3(0.);
          // Two asymmetric linear luminaires recessed in the under-header.
          float side=sign(p.x),lx=side*5.5;vec2 q=vec2(lx+clamp(p.x-lx,-2.35,2.35)-p.x,-.25-p.y);
          vec3 ray=vec3(q.x*${Math.cos(f.yaw).toFixed(8)}+q.y*${Math.sin(f.yaw).toFixed(8)},dy,-q.x*${Math.sin(f.yaw).toFixed(8)}+q.y*${Math.cos(f.yaw).toFixed(8)});
          return (side<0.?vec3(1.,.78,.41):vec3(.58,1.,.83))*hallLocal*9.2*max(0.,dot(N,normalize(ray)))*(1.-smoothstep(2.6,7.,abs(p.y)))/(2.9+dot(ray,ray));}
        `+s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
        vec3 aperture=hallExposure(inverseTransformDirection(normal,viewMatrix));
        reflectedLight.directDiffuse+=sortingLight(inverseTransformDirection(normal,viewMatrix))*material.diffuseColor;
        float sky=mix(.32,1.,aperture.r), cavity=mix(.77,1.,aperture.b);
        reflectedLight.indirectDiffuse*=mix(vec3(.81,.91,1.),vec3(1.),aperture.r)*sky*cavity;
        reflectedLight.indirectSpecular*=mix(.57,1.,aperture.r)*cavity;
        ${fluid?'float sun=mix(.40,1.,aperture.g);reflectedLight.directDiffuse*=sun;reflectedLight.directSpecular*=sun;':''}`);};m.needsUpdate=true;
  }
}
