import * as T from 'three';
import { courseFrame, coursePoint } from '../../config/courseSpace';
import type { LoadedAssets } from '../../core/AssetLoader';
import { Jig, P, C, chord, mix, part, railing } from './Fabrication';
import type { Stockroom } from './Stock';
import { assembleRobotArm } from '../RobotArmRig';

import {cabinet} from './Toolmaker';
const ground=-10.42;
type Fit=(j:Jig)=>void;
const point=(x:number,y:number,z:number)=>coursePoint(new T.Vector3(),x,y,z);
export function installLine(root:T.Group,assets:LoadedAssets,paint:T.Material,stock:Stockroom){
  const motion:Array<{z:number;run:(t:number)=>void}>=[];
  function fit(label:string,f:Fit){const j=new Jig();f(j);const m=j.finish(paint,'Usine02 • '+label,true);root.add(m);}
  function mount(o:T.Object3D,x:number,y:number,z:number){o.position.copy(point(x,y,z));o.rotation.y+=courseFrame(z).yaw;root.add(o);}
  function carriage(label:string,x:number,y:number,z:number,f:Fit,animate:(o:T.Mesh,t:number)=>void){const j=new Jig();f(j);const o=j.finish(paint,'Mobile02 • '+label);mount(o,x,y,z);motion.push({z,run:t=>animate(o,t)});return o;}
  function returnStock(z:number,x:number,y:number,end:P,k:number,phase=0){const p=stock(k,1.74,1.01,1.23);p.name='Flux hors piste • '+z;mount(p,x,y+.505,z);motion.push({z,run:t=>{const a=(t*.115+phase)%1;const sz=mix(z,end[2],a);coursePoint(p.position,mix(x,end[0],a),mix(y,end[1],a)+.505,sz);p.rotation.y=courseFrame(sz).yaw;}});}
  function foot(j:Jig,x:number,z:number,top:number,w:number,d:number){j.box(x,(ground+top)/2,z,w,top-ground,d,C.cream);j.box(x,top-.29,z,w+.40,.58,d+.48,C.ink);}
  function way(j:Jig,a:P,b:P,w:number,h=.15){ // floor aligned with the feed direction
    const vx=b[0]-a[0],vz=b[2]-a[2],l=Math.hypot(vx,vz),ux=-vz/l,uz=vx/l;
    const p=(t:number,k:number,y:number):P=>[mix(a[0],b[0],t)+ux*k,mix(a[1],b[1],t)+y,mix(a[2],b[2],t)+uz*k];
    const n=Math.ceil(l/3.6);for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n;j.quad(p(t,-w/2,0),p(t,w/2,0),p(u,w/2,0),p(u,-w/2,0),C.tyre,2);j.quad(p(t,-w/2,-h),p(u,-w/2,-h),p(u,w/2,-h),p(t,w/2,-h),C.iron);j.rod(p(u,-w*.51,-.13),p(u,w*.51,-.13),.18,C.zinc,.18,12,1);}
    for(const s of [-1,1])j.span(p(0,s*w*.52,-.13),p(1,s*w*.52,-.13),.25,.34,C.jade);
  }
  function portalShell(j:Jig,x:number,y:number,z:number,w:number,h:number,d:number,tile:number,color:number){
    // Ring in the feed direction. The image is applied only to the metal,
    // the aperture itself has sidewalls, belt return and real depth.
    const t=Math.min(1.05,w*.18);for(const k of [-1,1]){j.box(x+k*(w-t)/2,y+h/2,z,t,h,d,color);j.box(x+k*(w-t)/2,y+.47,z,t+.16,.52,d+.17,C.ink);}
    j.box(x,y+h-.43,z,w,.86,d,color);j.box(x,y+.11,z,w,.31,d,C.iron);j.box(x,y+h+.12,z,w+.28,.23,d+.26,C.cream);
    for(const side of [-1,1]){const cx=x+side*(w-t)/2;
      j.web([[cx-t*.45,y+.64],[cx+t*.45,y+.64],[cx+t*.40,y+h-.52],[cx+t*.18,y+h-.31],[cx-t*.39,y+h-.31]],z+d/2,.091,C.jade,.029);
      for(const zz of [-1,1]){const k=z+zz*d*.31;j.box(cx,y+h+.25,k,t*1.10,.081,.12,C.zinc,1);}
    }
    cabinet(j,x+(w-t)*.5,y+h*.49,z+d*.5+.135,t*.73,h*.46,.22);
    j.box(x,y+h-.87,z+d/2-.36,w-2*t,.12,.36,C.cream);j.front(x,y+h-.39,z+d/2+.016,Math.min(w-1,3.7),.67,tile);
  }
  // 02. The chicane is the lower platen. Each complete pressure stand has
  // two cast uprights, four tension rods, oil accumulators and a return header.
  for(const [i,z] of [-76,-98,-130].entries()){
    const floor=i===2?.85:0,rad=i===1?10.6:11.65,H=floor+10.7;
    fit('Presse hydraulique '+i,j=>{
      j.box(0,H+.12,z,rad*2+4.2,1.53,4.3,C.jade);j.box(0,H+1.08,z,rad*2+4.58,.38,4.58,C.white);
      j.box(0,H-.83,z,rad*1.64,.56,3.62,C.iron);for(const s of [-1,1]){
        const x=s*rad;foot(j,x,z,floor-.55,3.2,5.2);j.box(x,floor+.06,z,3.45,1.18,5.12,C.ink);
        for(const dz of [-1.52,1.52]){j.rod([x,floor+.55,z+dz],[x,H-.39,z+dz],.45,C.zinc,.45,20,1);j.rod([x,floor+.58,z+dz],[x,floor+2.8,z+dz],.70,C.jade,.65,24);j.rod([x,H+.89,z+dz],[x,H+1.53,z+dz],.69,C.iron,.65,8);}
        const y=floor+1.4;j.web([[x-s*1.36,y],[x+s*1.24,y],[x+s*1.74,H+.07],[x-s*.28,H+.07],[x-s*.79,H-1.14],[x+s*.25,H-2.02],[x+s*.25,y+2.02],[x-s*1.36,y+1.72]],z,2.25,i===1?C.cream:C.gold,.11);
        j.lathe(x+s*2.24,floor+1.4,z,[[.36,0],[.65,.21],[.72,.47],[.72,3.69],[.60,4.12],[.27,4.36]],C.jade,24);
        j.hose([[x+s*2.24,y+4.29,z],[x+s*2.24,H-1.3,z],[x+s*1.50,H-.53,z],[x,H-.60,z]],.13,C.ink);
        j.box(x,H+.11,z+2.2,3.3,1.75,.14,C.ink);j.front(x,H+.11,z+2.28,3.12,1.57,0);
      }
      for(const x of [-4.7,4.7]){j.lathe(x,H+.89,z,[[1.08,0],[1.12,.28],[.83,.38],[.83,2.15],[.70,2.29]],C.iron);j.rod([x,H-.62,z],[x,H-1.46,z],.52,C.zinc,.52,24,1);}
      j.box(0,H-1.62,z,12.6,.51,2.62,C.gold);
    });
  }
  // 03. Three levels: cross-feed below the lanes, a merge at racer height,
  // then a climbing return chute into the high blue distributor.
  for(const [i,z] of [-180,-207,-232,-261].entries()){
    const s=i%2?1:-1;fit('Répartiteur à étages '+i,j=>{
      way(j,[-s*21,-3.2,z+4],[s*22,-2.7,z-2],3.7);chord(j,[-s*21,-5.01,z+4],[s*22,-4.51,z-2],1.55,3.8,C.blue);
      for(const k of [-1,1]){foot(j,k*13.6,z,-3.3,1.9,4.96);portalShell(j,k*14,-3.22,z,6.42,4.1,7.12,1,C.blue);}
      const x=s*13.7;foot(j,x,z-3,1.8,4.73,3.84);portalShell(j,x,2,z,6.5,5.56,6.78,1,i%2?C.gold:C.jade);
      way(j,[x,2.29,z+6.5],[x,2.29,z-8.4],3.12);j.front(x,5.9,z+3.42,4.66,1.48,1);
      if(i===2){const a:P=[-23,10.2,z+4],b:P=[21,17.8,z-6];chord(j,[a[0],a[1]-1.52,a[2]],[b[0],b[1]-1.52,b[2]],1.43,3.98,C.blue);way(j,a,b,3.8);
        for(const [x,y,zz] of [a,b]){foot(j,x,zz,y-1.57,4.54,4.88);portalShell(j,x,y-.12,zz,6.42,4.89,5.72,1,C.blue);}}
    });returnStock(z+6.4,s*13.7,2.29,[s*13.7,2.29,z-8.4],i,i*.19);
  }
  // 04. Bowstring crane runway. Real hangers pick up the transverse deck
  // beams; no row of concrete highway piers underneath these galleries.
  for(const [bay,front,back] of [[0,-305,-350],[1,-350,-397]]){
    const base=bay?6.05:4.70,H=base+13.1;
    fit('Pont roulant '+bay,j=>{for(const side of [-1,1]){
      const x=side*9.82;foot(j,x,front,base-1.32,2.44,3.4);foot(j,x,back,base-1.32,2.44,3.4);
      j.span([x,base-.73,front],[x,base-.73,back],.66,.91,C.blue);
      const n=10,p=(i:number,h:number):P=>[x,base+1.4+Math.sin(i*Math.PI/n)*10.6+h,mix(front,back,i/n)];
      for(let k=0;k<n;k++){j.span(p(k,0),p(k+1,0),.55,.55,C.white);j.span(p(k,1.1),p(k+1,1.1),.38,.49,C.jade);j.span(p(k,0),p(k+1,1.1),.16,.22,C.blue);}
      for(let k=1;k<n;k++){const a=p(k,0);j.rod([x,base-.63,a[2]],a,.084,C.zinc,.084,9,1);if(side<0)j.span([x,base-1.65,a[2]],[-x,base-1.65,a[2]],.38,.47,C.iron);}
      j.span([x,H,front],[x,H,back],.61,.56,C.gold);for(const zz of [front+1,back-1]){
        j.span([x,base-.74,zz],[x,H+.2,zz],.74,.76,C.blue);j.span([x,base+7.5,zz],[x-side*1.90,H-.20,zz],.34,.38,C.white);
        j.box(0,H+.28,zz,20.9,.86,1.05,C.blue);}
    }const x=bay?-12.6:13.2;way(j,[x,base-6.4,front+1],[x,base-6.4,back-2],3.86);portalShell(j,x,base-6.57,back+3,6.5,4.12,8,2,C.jade);
    way(j,[-18,base-7.3,front-7],[18,base-7.3,front-13],4.52);
    });
    carriage('Treuil du pont',0,H,(front+back)/2,j=>{j.box(0,.47,0,20.5,.92,1.56,C.gold);j.box(0,.83,0,20.8,.20,1.81,C.cream);j.box(-3.4,-.66,0,2.84,1.37,1.96,C.jade);j.rod([-4.38,-1.53,0],[-2.42,-1.53,0],.38,C.iron,.38,20);for(const x of [-4.08,-2.7])j.rod([x,-1.56,0],[x,-3.33,0],.054,C.iron);j.box(-3.39,-3.48,0,2.2,.32,1,C.gold);},(o,t)=>{const z=(front+back)/2+Math.sin(t*.43+bay)*12;coursePoint(o.position,0,H,z);o.rotation.y=courseFrame(z).yaw;});
  }
  // 05. Operators see two scales: the four physical fingers on the race
  // table and transfer manipulators two floors tall on the outboard skids.
  for(const [i,s,z] of [[0,-1,-469],[1,1,-492],[2,-1,-534],[3,1,-538]]){
    const x=s*(i<2?13.25:16.6),base=i<2?8.34:8.8,size=i%2?1.83:1.98;
    fit('Banc de palettisation '+i,j=>{
      foot(j,x,z,base-.51,3.34,4.83);j.box(x,base-.23,z,4.75,.49,5.66,C.jade);
      const receive=z-7.4;portalShell(j,x,base-.1,receive,4.8,3.42,4.65,3,i%2?C.jade:C.gold);way(j,[x,base+.10,z-3.28],[x,base+.1,z-14.12],2.96);
      j.box(x,base+3.98,receive,4.65,.92,2.76,C.ink);j.front(x,base+3.98,receive+1.392,4.48,.84,3);
      j.span([x+s*2.56,base+.25,z+3.1],[x+s*2.56,base+.25,z-14],.51,.73,C.iron);
      for(const zz of [z+2.46,z-7.54])j.hose([[x+s*2.55,base+.2,zz],[x+s*2.66,base-2.74,zz],[x+s*3.6,base-3.7,zz],[x+s*6.12,base-3.71,zz]],.34,C.jade);
    });
    const spec={id:'cell_'+i,xBase:x,yBase:base,zBase:z,facingYaw:Math.PI,sweepAmpYaw:.32,freq:.16+i*.014,phase:i*1.83,reachRadius:6.96,decorativeOnly:true};
    const rig=assembleRobotArm(assets.toolroom,spec,stock,i%2===1,size);mount(rig.arm,x,base,z);motion.push({z,run:t=>rig.pose(t)});
    returnStock(z-4.1,x,base+.10,[x,base+.10,z-13.91],i,i*.25);
  }
  // A sealed spindle and split fan wheel on the OUTBOARD return stations.
  // Same factory clock as the gripper: P freezes both at the same phase.
  for(const [index,x,z] of [[0,-15.4,-469],[1,15.6,-492]]){
    const y=12.01;fit('Volute et conduit '+index,j=>{j.rod([x,y,z-.32],[x,y,z+.24],.83,C.jade,.83,28);j.rod([x,y,z+.22],[x,y,z+.31],.75,C.iron,.75,28);});
    carriage('Roue de ventilation',x,y,z+.34,j=>{for(let n=0;n<5;n++){const a=n*Math.PI*2/5;const pt=(r:number,v:number):[number,number]=>[r*Math.cos(a+v),r*Math.sin(a+v)];j.web([pt(.19,-.25),pt(.55,-.37),pt(.68,-.21),pt(.68,.30),pt(.4,.19),pt(.19,.05)],0,.066,C.cream,.011);}j.rod([0,0,-.04],[0,0,.10],.18,C.gold,.14,18);},(o,t)=>o.rotation.z=t*2.3);
  }
  // 06. Two enormous four-post compactor dies. The running stock is the
  // anvil. Only the side rams cycle; the crown above the racer is fixed.
  for(const [i,z] of [-632,-683,-711,-752].entries()){
    const y=i===0?9.4:i===1?10.1:i===2?10.5:10.9,H=y+10.2,w=i%2?12.32:13.1;
    fit('Matrice portée '+i,j=>{for(const s of [-1,1]){const x=s*w;
      foot(j,x,z,y-.26,4.82,6.62);for(const zz of [z-2.02,z+2.02]){
        j.lathe(x,y-.25,zz,[[1.19,0],[1.23,.39],[.95,.59],[.95,2.8],[.77,2.98],[.77,8.68],[1.07,8.85],[1.07,9.35]],C.zinc,24,1);
        j.lathe(x,y+.43,zz,[[1.12,0],[1.12,1.46],[.98,1.61]],C.jade,24);j.rod([x,H+1.82,zz],[x,H+2.45,zz],1.01,C.iron,1.01,8);}
      j.box(x,H+.27,z,4.70,2.92,6.88,C.jade);j.box(x,H+1.89,z,4.95,.44,7.06,C.white);j.front(x,H+.21,z+3.45,3.87,2.04,4);
      const xo=x+s*2.02;j.hose([[xo,y-.15,z+1.75],[xo+s*1.4,y+1.05,z+1.75],[xo+s*1.68,H-.62,z+1.75],[xo,H+.63,z+1.75]],.34,C.ink);
    }j.web([[-w,H+1.42],[-w,H-.82],[-w+3.0,H-.77],[-w+5.2,H-1.99],[w-4.9,H-1.99],[w-3.0,H-.77],[w,H-.84],[w,H+1.43]],z,5.45,C.cream,.14);
    for(const zz of [z-2.86,z+2.86]){j.box(0,H+.98,zz,w*2,.44,.29,C.orange);for(let x=-w+2.5;x<w-2;x+=2.8)j.box(x,H-.24,zz,.36,1.96,.39,C.zinc);}
    j.box(0,H-2.21,z,14.2,.56,3.96,C.iron);railing(j,[-w,H+1.64,z+2.48],[w,H+1.64,z+2.48]);
    });for(const side of [-1,1]){const x=w*side;
      carriage('Coulisse latérale',x,y+4,z,j=>{j.box(0,0,0,3.45,1.87,6.01,C.orange);j.box(0,-1.12,0,3.02,.42,4.82,C.ink);for(const dz of [-2,2])j.rod([0,.92,dz],[0,1.06,dz],1.19,C.zinc,1.19,20,1);j.front(0,0,3.016,2.96,1.24,13);},(o,t)=>{o.position.y=y+4.46+Math.sin(t*1.72+i)*1.60;});}
  }
  // 07. Discharge cones hang into the lower floor. The paired risers culminate
  // in a windowed weighing house, not another copy of a strap across a road.
  for(const [i,x,z,r,H] of [[0,-17,-831,5.9,32],[1,16.6,-874,5.2,48],[2,-16.8,-904,6.25,53],[3,-16.8,-921,6.25,50],[4,17.0,-942,5.72,55]]){
    const y=H-26.8;fit('Silo élévateur '+i,j=>{
      for(const a of [.25,.75,1.25,1.75]){const xx=x+Math.cos(a*Math.PI)*r*.90,zz=z+Math.sin(a*Math.PI)*r*.90;foot(j,xx,zz,y+2.22,.86,.97);j.span([xx,ground+1.2,zz],[x+(xx-x)*.67,y-.46,zz],.43,.53,C.iron);}
      j.lathe(x,y-5,z,[[.66,0],[.75,.21],[.75,.98],[r,7.0],[r+.14,7.22],[r+.14,7.64],[r,7.67],[r,30.48],[r+.22,30.54],[r+.22,30.99],[r*.74,32.46],[r*.26,33.35],[0,33.36]],i===1||i===4?C.cream:0xd0d7d1,36);
      for(const h of [2.8,8.5,14.2,20.2,24.3])j.rod([x,y+h,z],[x,y+h+.16,z],r+.10,C.zinc,r+.10,36,1);
      j.rod([x,y+16,z],[x,y+19.9,z],r+.06,i%2?C.jade:C.blue,r+.06,36);
      j.box(x,y+19.8,z+r-.04,r*1.24,5.15,.78,C.white);j.front(x,y+19.8,z+r+.36,r*1.18,4.87,5);
      const k=Math.sign(x),px=x-k*(r+.56);j.rod([px,ground+.25,z],[px,H+.31,z],.42,C.jade,.42,20);for(let a=y;a<H;a+=3.6)j.rod([px,a,z],[px,a+.14,z],.50,C.zinc,.50,16,1);
      j.box(x,y+28.82,z,5.08,3.84,5.24,C.jade);j.box(x,y+28.98,z+2.65,4.08,1.45,.13,C.glass,3);j.box(x,y+30.84,z,5.90,.39,5.99,C.cream);
    });
  }
  fit('Pesage aérien',j=>{chord(j,[-17,45.85,-902],[17,48.15,-938],2.33,3.5,C.ink);way(j,[-17,48.26,-902],[17,50.54,-938],3.52);});

  // 09. A working open-front loading gallery on one side, return cages and
  // numbered loading throats on the other. Long segments stay open to sun.
  for(const [i,z] of [-1177,-1208,-1241,-1273,-1297,-1315].entries()){
    const s=i%3===0?-1:1,x=15.3*s,y=i<3?1.9:3.39;
    fit('Quai logistique '+i,j=>{foot(j,x+s*3.09,z,y-.4,9.35,13.93);j.box(x+s*3.04,y-.15,z,9.76,.58,14.21,C.iron);
      portalShell(j,x+s*3.15,y+.04,z,7.74,5.11,8.72,7,i%2?C.blue:C.cream);j.front(x+s*3.15,y+3.89,z+4.38,5.35,1.63,14);
      const xx=x-s*1.44;for(const zz of [z-6.1,z+6.1]){j.span([xx,y,zz],[xx,y+8.0,zz],.51,.61,C.ink);j.span([xx,y+5.7,zz],[xx-s*3.05,y+7.70,zz],.28,.33,C.zinc);}
      j.box(x,y+8.12,z,10.4,.47,14.53,C.white);j.box(x-s*5.19,y+8.09,z,.15,.59,14.55,C.blue);j.box(x,y+7.80,z,6.4,.12,1.12,C.gold);
      for(const zz of [z-4.1,z+.73]){j.box(xx,y+.28,zz,2.14,.16,2.02,C.cream);for(let k=0;k<4;k++)j.box(xx-.78+k*.51,y+.17,zz,.32,.20,1.95,C.orange);}
    });for(const [n,zz] of [z-4.1,z+.73].entries()){const p=stock((n+i)%3,1.95,1.27,1.84);mount(p,x-s*1.44,y+.999,zz);}
  }
  fit('Tribune des expéditions',j=>{const z=-1390;for(const k of [-1,1]){foot(j,k*15,z,12.8,4.42,6.2);j.front(k*15,8.2,z+3.12,4.04,5.47,12);}
    chord(j,[-15,11.5,z],[15,11.5,z],3.15,5.77,C.blue);j.box(0,15.46,z,31.6,1.20,6.55,C.white);j.box(0,16.56,z,27.08,1.07,5.16,C.glass,3);j.box(0,17.28,z,33.2,.47,6.96,C.gold);j.box(0,13.17,z+3.09,13.2,2.98,.20,C.jade);j.front(0,13.17,z+3.21,12.93,2.70,7);
  });
  return (t:number,station:number,survey=false)=>{for(const m of motion)if(survey||Math.abs(station-m.z)<185)m.run(t);};
}
