import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { courseFrame } from '../../config/courseSpace';
import type { LoadedAssets } from '../../core/AssetLoader';

export type P = [number,number,number];
export const C={ink:0x233c3c,iron:0x486269,jade:0x08785b,leaf:0x00aa78,white:0xe6e7dc,cream:0xe0d6bf,zinc:0xb3c1c2,gold:0xf3ba25,orange:0xe7863c,blue:0x54869a,glass:0x406877,tyre:0x293431,red:0xb54737};
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const v=(p:P)=>new T.Vector3(...p);
const swatches=new Map<number,T.Color>();
export function millFinish(a:LoadedAssets, running=false){
  const grain=a.envTextures.get('huit-finissages')!;grain.channel=1;grain.needsUpdate=true;
  const m=new T.MeshStandardMaterial({name:'Manufacture 09 • huit finissages',vertexColors:true,map:a.envTextures.get('mill_transfers'),normalMap:grain,normalScale:new T.Vector2().setScalar(running?.115:.24),metalness:1,roughness:1,envMapIntensity:1.0});
  m.userData.stockAtlas=true;m.userData.running=running;m.customProgramCacheKey=()=>running?'pressings/track10':'pressings/cell10';
  m.onBeforeCompile=sh=>{
    sh.vertexShader='attribute float millStock; varying vec2 toolTile;\n'+sh.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
      toolTile=vec2(mod(millStock,4.),floor(millStock*.25));`);
    sh.fragmentShader='varying vec2 toolTile;\n'+sh.fragmentShader.replace('#include <roughnessmap_fragment>',`
      vec2 stepUV=vec2(.25,.50)*188./192.;vec2 sheet=toolTile*vec2(.25,.5)+vec2(2./768.,2./384.)+fract(vNormalMapUv)*stepUV;
      vec4 finishStock=textureGrad(normalMap,sheet,dFdx(vNormalMapUv)*stepUV,dFdy(vNormalMapUv)*stepUV);
      float roughnessFactor=${running?'max(.49,finishStock.b*.87+.12)':'finishStock.b'};
    `).replace('#include <metalnessmap_fragment>','float metalnessFactor=clamp(2.*finishStock.a-1.,0.,1.);').replace('#include <normal_fragment_maps>',`
      vec2 slope=(finishStock.xy*2.-1.)*normalScale;
      normal=normalize(tbn*vec3(slope,sqrt(max(.02,1.-dot(slope,slope)))));`);
  };return m;
}

/** Indexed pressings. Plain surfaces and printed transfers share the same
 * colour + finish atlas, even on moving components. One submission per jig.
 * Patches are independently culled. Nothing here creates physics surfaces. */
export class Jig {
  pos:number[]=[];private stock:number[]=[]; private nor:number[]=[];private col:number[]=[];private uv:number[]=[];private idx:number[]=[];
  private vertex(p:P,n:P,c:number,finish:number,s:number,t:number,tile:number){
    const j=this.pos.length/3;this.pos.push(...p);this.nor.push(...n);let color=swatches.get(c);if(!color){color=new T.Color(c);swatches.set(c,color);}
    this.col.push(color.r,color.g,color.b);
    const copper=color.r>1.42*color.b && color.r>color.g;
    this.stock.push(tile>=8&&tile<=11?3:tile>=0?0:finish>=4?finish:finish===3?7:finish===2?(copper?3:2):finish===1?(c===C.zinc?4:1):c===C.iron||c===C.ink?5:c===C.tyre?2:0);
    if(tile<0)this.uv.push(.75+(Math.min(3,finish>=4?0:finish)+.5)/16,.125);else this.uv.push((tile%4+.006+.988*s)/4,(3-Math.floor(tile/4)+.008+.984*t)/4);
    return j;
  }
  quad(a:P,b:P,c:P,d:P,color:number,f=0,tile=-1){const n=v(b).sub(v(a)).cross(v(d).sub(v(a))).normalize().toArray() as P;
    const i=this.vertex(a,n,color,f,0,0,tile);this.vertex(b,n,color,f,1,0,tile);this.vertex(c,n,color,f,1,1,tile);this.vertex(d,n,color,f,0,1,tile);this.idx.push(i,i+1,i+2,i,i+2,i+3);}
  box(x:number,y:number,z:number,w:number,h:number,d:number,c:number,f=0){this.solid(new T.BoxGeometry(w,h,d).translate(x,y,z),c,f);}
  // Broad planar faces retain their own normals; only radiused lips carry
  // the highlight. Use on castings, not on every distant structural member.
  cast(x:number,y:number,z:number,w:number,h:number,d:number,r:number,c:number,f=0){this.solid(new RoundedBoxGeometry(w,h,d,1,Math.min(r,w*.44,h*.44,d*.44)).translate(x,y,z),c,f);}
  /** Only the long coordinate is subdivided. Useful on bent longitudinal rails. */
  span(a:P,b:P,w:number,d:number,c:number,f=0){const start=v(a),dir=v(b).sub(start);this.solid(new T.BoxGeometry(w,dir.length(),d,1,Math.max(1,Math.ceil(Math.abs(b[2]-a[2])/5)),1).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())).translate(...start.lerp(v(b),.5).toArray()),c,f);}
  rod(a:P,b:P,r:number,c:number,r2=r,n=16,f=0){const start=v(a),dir=v(b).sub(start);this.solid(new T.CylinderGeometry(r2,r,dir.length(),n).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())).translate(...start.lerp(v(b),.5).toArray()),c,f);}
  lathe(x:number,y:number,z:number,profile:Array<[number,number]>,c:number,n=28,f=0){this.solid(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),n).translate(x,y,z),c,f);}
  hose(points:P[],r:number,c:number,n=8){this.solid(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v)),(points.length-1)*5,r,n,false),c,2);}
  web(points:Array<[number,number]>,z:number,depth:number,c:number,bevel=.03){const sh=new T.Shape();points.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();this.solid(new T.ExtrudeGeometry(sh,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,curveSegments:4}).translate(0,0,z-depth/2),c);}
  /** Thick cut plate with actual through-holes. Use local X/Y for the
   * drawing; a ZY plate is bent ninety degrees onto a longitudinal spar. */
  pressing(outline:[number,number][], holes:[number,number][][], offset:number,depth:number,color:number,r=.025,zy=false){
    const trace=(p:T.Path,vs:[number,number][])=>{vs.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();};
    const shape=new T.Shape();trace(shape,outline);for(const vs of holes){const p=new T.Path();trace(p,vs);shape.holes.push(p);}
    const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1,curveSegments:4}).translate(0,0,offset-depth/2);
    if(zy)g.rotateY(-Math.PI/2);this.solid(g,color,0);
  }
  front(x:number,y:number,z:number,w:number,h:number,tile:number,angle=0){const xx=Math.cos(angle)*w/2,zz=-Math.sin(angle)*w/2;this.quad([x-xx,y-h/2,z-zz],[x+xx,y-h/2,z+zz],[x+xx,y+h/2,z+zz],[x-xx,y+h/2,z-zz],0xffffff,0,tile);}
  private solid(g:T.BufferGeometry,c:number,f=0){const pos=g.getAttribute('position'),n=g.getAttribute('normal'),start=this.pos.length/3;for(let i=0;i<pos.count;i++)this.vertex([pos.getX(i),pos.getY(i),pos.getZ(i)],[n.getX(i),n.getY(i),n.getZ(i)],c,f,0,0,-1);if(g.index){for(let i=0;i<g.index.count;i++)this.idx.push(start+g.index.getX(i));}else for(let i=0;i<pos.count;i++)this.idx.push(start+i);g.dispose();}
  finish(material:T.Material,name:string,bend=false){const grain=new Float32Array(this.pos.length/3*2);for(let i=0,v=0;i<this.pos.length;i+=3,v+=2){const x=this.pos[i],y=this.pos[i+1],z=this.pos[i+2],nx=Math.abs(this.nor[i]),ny=Math.abs(this.nor[i+1]),nz=Math.abs(this.nor[i+2]);grain[v]=(nx>ny&&nx>nz?z:x)*.68;grain[v+1]=(ny>nx&&ny>nz?z:y)*.68;}
    if(bend)for(let i=0;i<this.pos.length;i+=3){const x=this.pos[i],fr=courseFrame(this.pos[i+2]),c=Math.cos(fr.yaw),s=Math.sin(fr.yaw),nx=this.nor[i],nz=this.nor[i+2];this.pos[i]=fr.x+c*x;this.pos[i+2]=fr.z-s*x;this.nor[i]=c*nx+s*nz;this.nor[i+2]=-s*nx+c*nz;}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.nor,3));g.setAttribute('color',new T.Uint8BufferAttribute(this.col.map(n=>Math.round(255*n)),3,true));g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));g.setAttribute('uv1',new T.BufferAttribute(grain,2));g.setAttribute('millStock',new T.Uint8BufferAttribute(this.stock,1));g.setIndex(this.idx);g.computeBoundingSphere();const mesh=new T.Mesh(g,material);mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;return mesh;}
}

export function railing(j:Jig,a:P,b:P,paint=C.gold){const pitch=Math.ceil(v(b).distanceTo(v(a))/3.3);for(const h of [.48,1.04])j.span([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.075,.085,paint);for(let i=0;i<=pitch;i++)j.box(mix(a[0],b[0],i/pitch),mix(a[1],b[1],i/pitch)+.5,mix(a[2],b[2],i/pitch),.105,1.08,.105,paint);}
export function chord(j:Jig,a:P,b:P,depth:number,w:number,c:number,web=C.zinc){const axis=v(b).sub(v(a));const count=Math.ceil(axis.length()/4.3),cross=new T.Vector3(-axis.z,0,axis.x).normalize();const point=(t:number,k:number,h:number):P=>[mix(a[0],b[0],t)+cross.x*k*w/2,mix(a[1],b[1],t)+h,mix(a[2],b[2],t)+cross.z*k*w/2];
  for(const k of [-1,1]){for(const h of [0,depth])j.span(point(0,k,h),point(1,k,h),.27,.28,c);for(let i=0;i<count;i++){j.span(point(i/count,k,i%2?depth:0),point((i+1)/count,k,i%2?0:depth),.17,.19,web);}}for(let i=0;i<=count;i+=2)j.span(point(i/count,-1,0),point(i/count,1,0),.24,.26,c);}
export function part(library:T.Object3D,name:string){const t=library.getObjectByName(name);if(!t)throw Error('Outillage absent : '+name);const o=t.clone();o.castShadow=o.receiveShadow=true;return o;}
