/** Castings are defined by the two bearings they carry. All the fittings live
 * on the old head or foundation batch: nothing here enters the race solver. */
import {C,Jig,railing} from './Fabrication';
import type {Work} from '../../config/shiftWorks';
export type Profile=[number,number][];
const loop=(x:number,y:number,rx:number,ry:number,n=16):Profile=>Array.from({length:n},(_,i)=>[x+rx*Math.cos(i*2*Math.PI/n),y+ry*Math.sin(i*2*Math.PI/n)]);

/** Box-section gooseneck with two radiused web openings. Unlike a decorated
 * solid slab, you can see the second cheek and shafts THROUGH the casting. */
export function throat(j:Jig,m:Work,z:number){
  const a=m.anchor,s=m.side,end=m.x-2.16*s,h=7.52,span=Math.abs(end-a);
  const at=(u:number,y:number):[number,number]=>[a-s*u,y];
  const shell:Profile=[at(-.63,3.72),at(.12,3.84),at(1.35,5.28),at(2.30,6.18),at(span-.12,6.63),at(span+.43,6.93),at(span+.44,7.63),at(span-.12,8.34),at(1.15,8.56),at(-.31,8.44),at(-.8,7.96),at(-.8,4.18)];
  const holes=[loop(a-s*1.28,7.11,.65,.54),[at(2.6,7.33),at(2.9,7.79),at(span-1.02,7.77),at(span-.72,7.53),at(span-1.12,7.19),at(3.1,7.02)]];
  j.pressing(shell,holes,z,.47,z>0?0xdad7bd:C.iron,.078);
  j.span([a+.12*s,h+.90,z],[end+s*.34,h+.66,z],.165,.55,C.jade);
  j.rod([a-.30*s,6.13,z-.38],[a-.30*s,6.13,z+.38],.30,C.iron,.30,20,1);
}
export function transmission(m:Work,j:Jig,die:Jig){
  const a=m.anchor,s=m.side,teal=0x117d65,iron=0x30494d;
  if(m.kind==='press'){
    // Outboard air/oil accumulator and valve bridge. The two cylinders feed
    // the existing hydraulic heads, not a flywheel hung in the racing throat.
    for(const k of [-1,1]){const x=a+s*1.05,z=k*.49;
      j.lathe(x,4.13,z,[[.22,0],[.31,.12],[.38,.34],[.38,1.83],[.34,1.99],[.21,2.13],[.13,2.19],[.13,2.33]],teal,20);
      for(const y of [4.7,5.68]){j.rod([x,y,z],[x,y+.085,z],.392,C.zinc,.392,18,1);j.box(a+s*.55,y+.04,z,1.04,.11,.135,iron);}
      j.hose([[x,6.43,z],[x,6.71,z],[a+s*.81,6.96,z],[a-s*.49,6.96,k*.77]],.068,C.zinc,8);
      if(m.gauge){const x=k*m.w*.36;die.cast(x,m.h*.69,m.d/2+.074,m.w*.207,.43,.109,.038,teal);die.box(x,m.h*.69,m.d/2+.133,m.w*.13,.083,.018,C.white);}
    }
  }else if(m.kind==='hammer'){
    const h=.12+m.h*.5+m.travel,z=m.d*.45+.26;const xx=(m.x+a)*.5;
    const panel:Profile=[[a,h+.54],[m.x-.45*s,h+.54],[m.x-.29*s,h-.23],[m.x+.77*s,h-.37],[a,h-2.16]];
    j.pressing(panel,[loop(xx,h-.23,Math.abs(m.x-a)*.18,.32)],z,.20,teal,.042);
    // Dust boot for the eccentric on the rear bearing, and bolted drive cover.
    j.rod([m.x,h,-z-.24],[m.x,h,-z-.81],.63,iron,.57,24);j.rod([m.x,h,-z-.83],[m.x,h,-z-.95],.48,C.zinc,.43,24,1);
    for(const k of [-1,1])die.rod([0,-m.travel+.11,k*m.d*.44],[0,-m.travel+.11,k*m.d*.50],m.h*.325,C.iron,m.h*.287,22,1);
  }else if(m.kind==='ram'){
    const z=m.d/2+.095;j.cast(a,1.59,z,1.56,1.91,.12,.049,teal);
    for(const k of [-1,1]){j.box(a+k*.61,1.59,z+.068,.048,1.66,.021,C.zinc);j.cast(a+k*.39,1.76,z+.08,.56,.88,.050,.018,C.ink);}
    for(let i=0;i<6;i++)j.span([a-.64,.87+i*.077,z+.10],[a-.16,.91+i*.077,z+.10],.029,.045,C.zinc,1);
    j.rod([a+.46,1.76,z+.11],[a+.46,1.76,z+.19],.13,C.gold,.1,18);
  }
}
/** Low-pressure extraction trunk, canopy and service gallery on the existing
 * hall envelope. Long silhouette at distance; no floating spectator scenery. */
export function extractor(j:Jig,w:number,d:number,eave:number,low:boolean){
  const x=-w*.31,y=eave+4.18; j.rod([x,y,-d*.38],[x,y,d*.32],1.06,0xb5c5be,1.06,low?10:20,1);
  for(const k of [-1,0,1]){const z=k*d*.29;j.rod([x,eave+.14,z],[x,y,z],.67,C.iron,.67,low?10:16);if(!low){j.rod([x,y,z-.12],[x,y,z+.12],1.13,C.zinc,1.13,20,1);j.box(x,eave+1.13,z,2.24,.35,1.92,C.jade);}}
  j.box(x,y-.19,d*.35,3.42,2.58,3.11,C.jade);j.box(x,y+1.18,d*.35,3.79,.32,3.49,C.white);
  if(!low){for(let i=0;i<5;i++)j.span([x-1.32,y+i*.20-.68,d*.35+1.58],[x+1.32,y+i*.20-.68,d*.35+1.58],.087,.14,C.ink);j.box(x-2.06,eave+1.79,d*.02,1.37,.26,d*.69,C.iron);railing(j,[x-2.69,eave+1.92,-d*.32],[x-2.69,eave+1.92,d*.36]);}
}
