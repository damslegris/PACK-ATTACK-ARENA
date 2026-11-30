import * as T from 'three';
import {Jig,C} from './Fabrication';
import {coursePoint,courseYaw} from '../../config/courseSpace';

/** A planted floodplain and spoil banks beyond the service roads. All ridges
 * are real site-space meshes: the skyline has parallax in inspection, not a
 * billboard that follows the racer. One crown/trunk batch for the tree belt. */
export function watershed(root:T.Group,coat:T.Material){
 let seed=113;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 const land=new Jig(),woods=new Map<string,Jig>();
 for(let bank=0;bank<3;bank++){
  const N=108,rings:number[][][]=[];for(let j=0;j<4;j++){const row:number[][]=[];for(let i=0;i<N;i++){
   const a=i/N*2*Math.PI,dx=Math.cos(a),dz=Math.sin(a),ripple=.055*Math.sin(5*a+.8*bank)+.035*Math.sin(12*a+bank*3);
   const rx=374+bank*115+[0,36,80,125][j],rz=331+bank*91+[0,29,64,99][j];
   const h=-12.42+(j===0||j===3?0:(17+bank*14)*(1+.47*Math.sin(3*a+bank)+.25*Math.sin(7*a-.7)+.13*Math.sin(17*a))*(j===1?.64:1));row.push([230+dx*rx*(1+ripple),h,-210+dz*rz*(1+ripple)]);
  }rings.push(row)}
  for(let j=0;j<3;j++)for(let i=0;i<N;i++){const n=(i+1)%N,p=rings[j][i],q=rings[j][n],v=rings[j+1][n],u=rings[j+1][i];const color=[0x739570,0x91aa88,0x96b5ac][bank];land.quad(p as P,q as P,v as P,u as P,color,6);
   if(bank||j!==1||i%7===0)continue;for(let k=0;k<9;k++){const t=rand(),s=rand()*.6,where=p.map((f,d)=>T.MathUtils.lerp(T.MathUtils.lerp(f,q[d],t),T.MathUtils.lerp(u[d],v[d],t),s)) as P;tree(...where,2.7+rand()*4.7)}}
 }
 function tree(x:number,y:number,z:number,h:number){const cell=`${Math.floor(x/128)},${Math.floor(z/128)}`;let wood=woods.get(cell);if(!wood){wood=new Jig();woods.set(cell,wood);}const b=h*.54;wood.rod([x,y-.22,z],[x,y+b,z],h*.055,0x716753,h*.036,5);const c=[0x396d56,0x46835c,0x648c5c,0x517e50][Math.floor(rand()*4)];wood.lathe(x,y+b*.67,z,[[.1,0],[h*.23,h*.08],[h*.34,h*.23],[h*.29,h*.41],[h*.18,h*.58],[.03,h*.65]],c,7,6);}
 for(const [x,z,n,dx,dz] of [[-49,-105,34,1.1,-4.7],[112,-322,19,4.2,-.8],[486,-117,30,.45,-4.35],[145,-450,27,5.1,.7],[69,10,18,4.5,-.8]]){
   // Raised bioswale, with sloping banks that actually meet yard or valley
   // grade. Tree roots go into the earth, not straight through shiny paving.
   const len=Math.hypot(dx,dz),cx=-dz/len,cz=dx/len;
   for(let i=0;i<n;i++){const a=i-.5,b=i+.5;const pt=(t:number,off:number,y:number):P=>[x+dx*t+cx*off,y,z+dz*t+cz*off];
     land.quad(pt(a,3.6,-10.15),pt(b,3.6,-10.15),pt(b,-3.6,-10.15),pt(a,-3.6,-10.15),0x718762,6);
     for(const k of [-1,1]){const pts=[pt(a,k*3.6,-10.15),pt(b,k*3.6,-10.15),pt(b,k*5.55,-12.56),pt(a,k*5.55,-12.56)] as [P,P,P,P];if(k<0)pts.reverse();land.quad(...pts,0x7f9071,6);}
     const v=(rand()-.5)*4.65;tree(x+dx*i+cx*v,-10.16,z+dz*i+cz*v,3.2+rand()*3.4);
   }
 }
 const belt=new T.Group();belt.name='Ripisylve et brise-vent';belt.userData.horizon=true;for(const [key,wood] of woods){const a=wood.finish(coat,'Boisement '+key);a.castShadow=false;a.matrixAutoUpdate=false;a.userData.horizon=true;belt.add(a);}const grade=land.finish(coat,'Talus et crêtes du bassin');grade.castShadow=false;grade.userData.horizon=true;grade.renderOrder=99;root.add(grade,belt);
}
type P=[number,number,number];
/** Drapeaux industriels. The hoist stays sewn to the mast; deflection grows
 * toward the fly. The factory clock also controls them in frozen inspection. */
export function pennants(root:T.Group,coat:T.Material){const poles=new Jig();const flags:{m:T.Mesh;rest:Float32Array;i:number}[]=[];
 const c=document.createElement('canvas');c.width=512;c.height=640;const g=c.getContext('2d')!;g.fillStyle='#f6ce26';g.fillRect(0,0,512,640);g.fillStyle='#ffda39';g.fillRect(15,15,482,610);g.fillStyle='#1c3027';g.textAlign='center';g.textBaseline='middle';g.font='354px DejaVu Sans, sans-serif';g.fillText('♻',256,298,395);for(let i=0;i<3;i++){g.beginPath();g.moveTo(52+i*40,542);g.lineTo(70+i*40,542);g.lineTo(49+i*40,581);g.lineTo(31+i*40,581);g.fill();}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;const fabric=new T.MeshStandardMaterial({map:tex,roughness:.91,metalness:0,side:T.DoubleSide});
 for(const [i,[x,z,base,h]] of [[-15,1.5,5.2,9.7],[16,-19,3.2,10.2],[19,-153,-1,15],[-17,-291,-1,16],[21,-464,0,17],[-19,-683,2,18],[19,-926,17,19],[-19,-1092,3,15],[-24,-1324,4,17],[24,-1348,4,17]].entries()){
 const d=x<0?-1:1;const y=base+h; poles.rod([x,-10.48,z],[x,base+.24,z],.59,C.iron,.47,12);poles.lathe(x,base,z,[[.53,0],[.53,.31],[.30,.44],[.25,1.13]],C.jade,16);poles.rod([x,base+.86,z],[x,y+.19,z],.104,C.zinc,.068,10,1);
 const geo=new T.PlaneGeometry(1,1,12,6);const pos=geo.attributes.position;
 for(let k=0;k<pos.count;k++)pos.setXYZ(k,d*(pos.getX(k)+.5)*2.34,(pos.getY(k)-.5)*3.02,0);
 if(d<0){const uv=geo.attributes.uv;for(let k=0;k<uv.count;k++)uv.setX(k,1-uv.getX(k));}
 const m=new T.Mesh(geo,fabric);m.name='Pavillon du tri '+i;coursePoint(m.position,x,y,z);m.rotation.y=courseYaw(z)+.16*d;geo.computeBoundingSphere();geo.boundingSphere!.radius+=.6;root.add(m);flags.push({m,rest:(pos.array as Float32Array).slice(),i});}
 const bases=poles.finish(coat,'Mâts de bassin',true);root.add(bases);return (time:number,eye:T.Vector3,survey:boolean)=>{for(const {m,rest,i} of flags){m.visible=survey||eye.distanceToSquared(m.position)<270**2;if(!m.visible)continue;const p=m.geometry.attributes.position;for(let k=0;k<p.count;k++){const x=rest[k*3],y=rest[k*3+1],t=Math.abs(x)/2.34;p.setY(k,y+t*(.08*Math.sin(4*t-time*2+i)-.09*t));p.setZ(k,t*(.34*Math.sin(6*t-time*2.7+y*.28+i)+.12*Math.sin(12*t-time*3.12+i)));}p.needsUpdate=true;m.geometry.computeVertexNormals();}};
}
