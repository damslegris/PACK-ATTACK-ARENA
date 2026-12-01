import * as T from 'three';
import { C, chord, Jig, P, railing } from './Fabrication';
import { courseFrame, coursePoint } from '../../config/courseSpace';
import type { Stockroom } from './Stock';

/** Secondary floor and service side of the production line. Machine beds
 * terminate in these floors; they are not another collision/racing route. */
export function installSubworks(root:T.Group,paint:T.Material,stock:Stockroom){
  const jobs:Array<{z:number;drive:(t:number)=>void}>=[];
  function shell(name:string,f:(j:Jig)=>void){const j=new Jig();f(j);root.add(j.finish(paint,'Usine02 • '+name,true));}
  function locate(o:T.Object3D,x:number,y:number,z:number,angle=0){coursePoint(o.position,x,y,z);o.rotation.y=courseFrame(z).yaw+angle;root.add(o);}
  function rack(j:Jig,x:number,y:number,z:number,w:number,d:number){for(const s of [-1,1]){
    const xx=x+s*w/2;j.box(xx,y-.14,z,.19,.50,d,C.blue);for(const dz of [-d*.41,d*.41])j.span([xx,-10.35,z+dz],[xx,y-.37,z+dz],.38,.45,C.iron);}
    j.box(x,y-.27,z,w-.10,.30,d,0x53625c);for(let dz=-d/2+.41;dz<d/2;dz+=1.41)j.rod([x-w*.48,y-.14,z+dz],[x+w*.48,y-.14,z+dz],.17,C.zinc,.17,12,1);
  }
  // A lower parallel paper return travels in the opposite direction to the
  // racers underneath the open span. Chain boxes cover both reversals.
  for(const [section,front,length,xx,y] of [[3,-179,22,0,-1.85],[4,-325,47,-1.65,.31],[4,-373,28,1.2,1.02],[6,-691,24,.46,5.87]]){
    shell('Reprise inférieure '+front,j=>{rack(j,xx,y,front-length/2,3.42,length);for(const s of [-1,1]){
      j.box(xx+s*1.81,y+.29,front-length/2,.17,.78,length,C.jade);j.box(xx+s*1.8,y+.72,front-length/2,.23,.13,length,C.gold);}
      for(const z of [front,front-length]){j.box(xx,y+.47,z,4.36,1.54,1.03,C.iron);j.front(xx,y+.48,z+.53,2.68,1.04,section===4?2:1);}
    });for(let k=0;k<5;k++){const p=stock(k,1.94,1.12,1.53);locate(p,xx,y+.57,front-2-k*length/5);jobs.push({z:front,drive:t=>{const z=front-length+1.5+(length-3)*((t*.093+k/5)%1);coursePoint(p.position,xx,y+.57,z);p.rotation.y=courseFrame(z).yaw;}});}
  }
  // S5, near-side galleries: a glazed pneumatic cabinet, cutaway receiving
  // throat, bolt rails and suction plenum. Do not put another wall over the
  // left views into the works; alternate open and closed sides instead.
  for(const [i,z] of [-449,-464,-482,-504,-516].entries()){
    const s=i%2?-1:1,x=s*(i===4?17.45:13.24);
    shell('Batterie optique '+i,j=>{const y=6.69;const zz=z-2.11;
      j.box(x,y-.52,z,5.37,.86,11.36,C.cream);j.box(x,y+.17,z,5.64,.34,11.64,C.ink);
      j.box(x+s*.88,y+2.49,zz,3.95,4.35,4.66,C.jade);j.box(x+s*.86,y+4.77,zz,4.25,.36,4.99,C.cream);
      for(const d of [-1,1]){const h=x-s*1.17;j.box(h,y+2.28,zz+d*1.07,.25,2.11,1.86,C.glass,3);j.box(h-s*.18,y+1.33,zz+d*1.07,.11,.14,1.91,C.gold);}
      j.front(x+s*.87,y+3.04,zz+2.346,2.99,1.23,12);j.hose([[x+s*1.63,y+4.88,zz],[x+s*1.63,y+6.37,zz],[x+s*.57,y+7.03,zz],[x-s*1.37,y+7.03,zz]],.38,C.zinc,12);
      j.box(x-s*1.43,y+6.89,zz,.82,.79,1.13,C.iron);j.box(x-s*1.43,y+6.46,zz,.53,.09,.80,C.cream);
      for(const d of [-2.81,2.81])j.box(x,(y-9.9)/2,z+d,1.29,y+9.9,1.22,C.cream);
    });
  }
  // S6: the oil house closes the previously empty outside of the dogleg.
  // Four receiver bottles share a pipe rack and the open-sided pump floor.
  for(const [i,z] of [-678,-694,-710,-726,-742].entries()){
    const x=19.6; shell('Centrale oléodynamique '+i,j=>{
      for(const xo of [x-2.64,x+3.02]){j.box(xo,2.75,z,1.04,25.76,1.41,C.iron);j.box(xo,13.44,z,1.69,.65,1.91,C.cream);}
      j.box(x+1.71,7.58,z,9.88,.84,14.44,C.cream);j.box(x+1.71,15.01,z,9.9,.66,14.62,C.iron);j.box(x+1.71,15.48,z,10.3,.29,14.94,C.cream);
      for(const zz of [-3.24,3.24]){
        j.lathe(x,7.99,z+zz,[[.68,0],[.68,.40],[1.29,.98],[1.39,1.44],[1.39,4.11],[1.24,4.52],[.49,4.99],[.42,5.43]],i%2?C.blue:C.jade,24);j.rod([x,11.61,z+zz],[x,12.15,z+zz],1.405,C.white,1.405,24);
        j.hose([[x,13.39,z+zz],[x,13.84,z+zz],[x-1.18,14.14,z+zz],[x-2.25,14.14,z+zz]],.22,C.zinc);
      }
      j.rod([x-2.20,14.14,z-8],[x-2.20,14.14,z+8],.36,C.jade,.36,16);railing(j,[x-3.07,8.02,z-7.03],[x-3.07,8.02,z+7.03]);
      if(i===1||i===4){j.box(x,17.52,z,4.99,3.94,5.15,C.blue);j.front(x,17.52,z+2.59,4.57,2.87,4);}
    });
  }
  // 08. The racer drops over the ROOF of a paper forming hall. Its cranked
  // exhausts, fluted receiver bowls and diagonally falling air trunks connect
  // this near field to the clarifiers and far southern gallery in world space.
  for(const [i,z,soffit] of [[0,-999,11.8],[1,-1023,9.5],[2,-1043,6.6],[3,-1065,2.8]]){
    const x=i%2?-18.8:18.8,y=soffit;
    shell('Atelier des pâtes '+i,j=>{const W=48,D=16;for(const side of [-1,1]){
      const xx=side*W/2;for(const dz of [-D*.43,D*.43])j.box(xx,(y-10.4)/2,z+dz,1.49,y+10.4,1.49,C.cream);j.box(xx,y-2.4,z,.72,4.6,D,C.blue);}
      for(let k=0;k<4;k++){const zz=z+D*.5-k*D/4;
        j.quad([-W/2,y,zz],[W/2,y,zz],[W/2,y+1.22,zz-D/4],[-W/2,y+1.22,zz-D/4],k%2?0xa3b7b4:0xb8c6c3,1);
        j.box(0,y+.61,zz-D/4,W,1.22,.16,C.glass,3);j.box(0,y+1.30,zz-D/4,W+.26,.16,.29,C.white);}
      j.box(0,y-1.34,z+D/2,W,2.68,.74,C.cream);j.front(x*.76,y-1.30,z+D/2+.38,7.64,2.01,6);
      j.lathe(x,y+1.21,z,[[1.23,0],[1.25,1.28],[3.18,3.01],[3.18,6.83],[3.37,6.99],[3.37,7.29],[1.85,8.1],[1.10,8.19]],i%2?C.cream:C.jade,32);
      for(const dz of [-2,2])for(const d of [-1,1])j.span([x+d*3.11,y+.17,z+dz],[x+d*2.79,y+4.72,z+dz],.38,.46,C.iron);
      j.rod([x,y+6.06,z],[x,y+6.56,z],3.21,C.gold,3.21,32);j.hose([[x,y+9.39,z],[x,y+11.04,z],[x+Math.sign(x)*2.31,y+12.45,z],[x+Math.sign(x)*5.38,y+12.45,z]],.83,C.zinc,14);
    });
  }
  // Low electric dock tractors: wheel wells, swept windscreen, real mast
  // carriage and pallet pockets. Their forks cycle only in the loading bay.
  for(const [i,x,z,y] of [[0,-12.5,-1215,2],[1,13.5,-1264,2.45],[2,-14.4,-1301,3.58]]){
    const j=new Jig(),body=i%2?C.blue:C.gold;
    j.web([[-1.08,.39],[1.08,.39],[1.10,1.03],[.89,1.42],[-.81,1.42],[-1.1,1.19]],0,2.86,body,.08);
    for(const sx of [-1,1])for(const zz of [-.94,.94]){j.rod([sx*.89,.48,zz],[sx*1.18,.48,zz],.45,C.tyre,.45,22,2);j.rod([sx*1.18,.48,zz],[sx*1.21,.48,zz],.26,C.zinc,.26,20,1);}
    j.box(0,1.44,-.35,1.88,.18,1.56,C.ink);for(const sx of [-1,1]){j.span([sx*.86,1.47,-1.05],[sx*.73,2.95,-.85],.12,.14,C.iron);j.span([sx*.86,1.47,.40],[sx*.73,2.95,.27],.12,.14,C.iron);}
    j.quad([-.79,1.57,.4],[.79,1.57,.4],[.69,2.85,.29],[-.69,2.85,.29],C.glass,3);j.box(0,3.01,-.29,1.89,.22,1.62,C.cream);j.rod([.52,3.14,-.5],[.52,3.4,-.5],.14,C.orange,.115,16);
    for(const sx of [-1,1]){j.box(sx*.68,1.68,1.42,.24,2.78,.29,C.iron);j.rod([sx*.52,.45,1.46],[sx*.52,2.92,1.46],.08,C.zinc,.08,16,1);j.box(sx*.81,1.22,1.49,.35,.14,.06,C.cream);}
    j.box(0,2.99,1.42,1.61,.29,.30,C.gold);j.front(0,.99,1.449,.89,.43,14);
    const m=j.finish(paint,'Usine02 • Tracteur de quai');locate(m,x,y,z);
    const k=new Jig();k.box(0,.39,0,1.80,.77,.17,C.blue);for(const sx of [-1,1])k.box(sx*.59,.07,.80,.25,.14,1.70,C.iron);
    const fork=k.finish(paint,'Mobile02 • Fourches de quai'),o=new T.Group();o.name='Mobile02 • Palette de quai';o.add(fork);const p=stock(i,1.80,1.1,1.51);p.position.set(0,.71,.85);o.add(p);locate(o,x,y+.58,z+1.56);jobs.push({z,drive:t=>{o.position.y=y+.78+.38*Math.sin(t*.74+i);}});
    shell('Rampe de quai '+i,g=>{g.box(x,y-.19,z+.92,3.91,.37,8.30,C.cream);for(const sx of [-1,1])g.box(x+sx*1.86,(y-10.34)/2,z+.92,.45,y+10.34,7.44,C.ink);});
  }
  return (t:number,z:number,survey=false)=>{for(const task of jobs)if(survey||Math.abs(z-task.z)<128)task.drive(t);};
}
