import * as T from 'three';
import { C,chord,Jig,railing } from './Fabrication';

/** Serviced plots, canals and the pulp-reel depot. Coordinates are metres on
 * the common site plan. The undercrofts share grade with the historic yards. */
export function landscape(root:T.Group,coat:T.Material){const j=new Jig(),base=-10.5;
  const plots:Array<[number,number,number,number,number]>=[[-53,-170,205,425,0xa7ada3],[114,-166,129,360,0xaeb1a3],[231,-156,105,342,0x9ea8a0],[371,-167,175,392,0xb7b7a8],[510,-163,102,398,0xa7aea8],[258,-429,620,132,0xa5b1aa],[280,-525,325,68,0xb8b8aa]];
  const canals=[[34,-254,165],[544,-271,206],[148,-518,112]];
  for(const [x,z,w,d,c] of plots){let pads=[[x-w/2,z-d/2,x+w/2,z+d/2]];
    for(const [cx,cz,len] of canals)pads=pads.flatMap(([l,b,r,t])=>{const u=Math.max(l,cx-3.75),v=Math.min(r,cx+3.75),a=Math.max(b,cz-len/2),e=Math.min(t,cz+len/2);if(u>=v||a>=e)return [[l,b,r,t]];return [[l,b,u,t],[v,b,r,t],[u,b,v,a],[u,e,v,t]].filter(([l,b,r,t])=>r-l>.02&&t-b>.02);});
    for(const [l,b,r,t] of pads)j.box((l+r)/2,base-.81,(b+t)/2,r-l,1.60,t-b,c,6);for(const side of [-1,1])j.box(x+side*(w/2-.45),base-.022,z,.51,.12,d,C.cream);}
  // Two physically recessed canals lie BETWEEN the graded plots, with
  // service bridges, steps and sill markers. Not another race lane.
  for(const [x,z,len] of canals){
    j.box(x,base-.43,z,7.6,.13,len,0x648e88,3);for(const s of [-1,1])j.box(x+s*3.76,base+.02,z,.43,.68,len,0x939e8d);
    for(let k=0;k<3;k++){const zz=z+(k-1)*len*.33;j.box(x,base+.46,zz,9.54,.32,3.86,C.iron);railing(j,[x-4.5,base+.62,zz+1.8],[x+4.5,base+.62,zz+1.8]);}}
  // Service roads are below the whole racing envelope. Fix the optical scale
  // with marked stops, lay-bys and drainage lines, not random prop scatter.
  for(const [x,z,depth] of [[15,-269,136],[181,-165,261],[284,-195,227],[462,-329,106],[495,-149,197]]){
    j.box(x,base+.025,z,7.45,.066,depth,0x76827e,6);for(const s of [-1,1])j.box(x+s*3.51,base+.065,z,.12,.02,depth,C.cream);
    for(let d=-depth/2+3;d<depth/2-1;d+=8)j.box(x,base+.065,z+d,.12,.018,2.5,C.cream);
  }
  const paving=j.finish(coat,'Campus02 • Sols de service');paving.castShadow=false;root.add(paving);
  for(const [i,x,z,angle] of [[0,463,-335,-.12],[1,480,-407,.18],[2,371,-40,1.1]]){
    const g=new Jig(),H=i===1?23:18.8;
    g.box(0,base+.23,0,27,.53,37.6,0xaeb4a6);
    for(const s of [-1,1]){g.box(s*10.92,base+.73,0,.52,.25,32,C.iron);for(const dz of [-11.5,11.5]){
      g.box(s*10.92,base+1.31,dz,1.77,1.01,3.85,C.ink);g.span([s*10.92,base+1.69,dz],[s*8.42,H,dz],.88,1.07,C.orange);
      g.span([s*10.92,base+1.97,dz+1.25],[s*8.42,H-1.15,dz-1.25],.54,.62,C.cream);g.box(s*8.42,H,dz,2.15,2.16,2.44,C.iron);}
      chord(g,[s*8.42,H,-11.5],[s*8.42,H,11.5],1.68,1.39,C.orange);}
    const zz=i?6.2:-3.7;chord(g,[-11.2,H+1.73,zz],[11.2,H+1.73,zz],1.98,2.1,C.gold,C.ink);
    g.box(4,H+2.0,zz,2.38,1.33,2.46,C.ink);g.rod([4,H+1.33,zz],[4,H-5.4,zz],.060,C.iron);g.box(4,H-5.46,zz,2.43,.47,.55,C.gold);
    for(let k=0;k<6;k++){const xx=k%2?4.4:-4.4,zz=(Math.floor(k/2)-1)*9.5,r=2.67;
      for(const s of [-1,1])g.web([[xx+s*1.52-.70,base+.55],[xx+s*1.52+.7,base+.55],[xx+s*1.52+.38,base+1.34]],zz,6.85,C.iron,.03);
      g.rod([xx,base+3.36,zz-3.24],[xx,base+3.36,zz+3.24],r,k%3===1?0xb7a17e:C.cream,r,28);g.rod([xx,base+3.36,zz+3.25],[xx,base+3.36,zz+3.28],.68,C.iron,.68,24);
      for(const off of [-2.0,2.0])g.rod([xx,base+3.36,zz+off],[xx,base+3.36,zz+off+.087],r+.035,C.zinc,r+.035,28,1);}
    const depot=g.finish(coat,'Campus02 • Parc à bobines '+i);depot.position.set(x,0,z);depot.rotation.y=angle;root.add(depot);
  }
}
