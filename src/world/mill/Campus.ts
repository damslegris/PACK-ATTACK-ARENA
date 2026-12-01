import {extractor} from './PressShop';
import * as T from 'three';
import { C, chord, Jig, P, railing } from './Fabrication';
import type { LoadedAssets } from '../../core/AssetLoader';
const floor=-10.43;
/** Surveyed WORLD coordinates. The track folds back through this single site:
 * a building in the plunge is also visible from the lift, not a camera card.
 * One opaque draw per complex; high pipe racks have load paths to grade. */
export function buildCampus(root:T.Group,paint:T.Material,assets:LoadedAssets){
  const sites:Array<{m:T.Object3D;p:T.Vector3;far:number;low?:T.Object3D;near?:number}>=[];let reduced=false;
  function site(name:string,x:number,z:number,yaw:number,range:number,build:(j:Jig)=>void,lod=false){
    const make=(lo:boolean)=>{reduced=lo;const j=new Jig();build(j);const m=j.finish(paint,'Campus02 • '+name+(lo?' / silhouette':''));m.position.set(x,0,z);m.rotation.y=yaw;m.castShadow=!lo&&name!=='Vallons';m.visible=!lo;if(name==='Vallons')m.userData.horizon=true;root.add(m);return m;};
    const m=make(false),low=lod?make(true):undefined;reduced=false;sites.push({m,p:m.position,far:range,low,near:118});
  }
  function hall(j:Jig,x:number,z:number,w:number,d:number,eave:number,sheds:number,ink:number){
    // Pier and spandrel construction: the lower bays are OPEN, the roof
    // alternates north lights and standing seams, rather than a solid cube.
    const p=d/sheds,toe=floor+2.45,high=eave+3.4;
    if(reduced){
      j.box(x,(floor+eave)/2,z,w,eave-floor,d,ink);j.box(x,eave-.96,z,w+.32,1.34,d+.32,C.glass,3);
      for(let k=0;k<sheds;k++){const zz=z+d/2-k*p;j.quad([x-w/2,eave,zz],[x+w/2,eave,zz],[x+w/2,high,zz-p],[x-w/2,high,zz-p],0xa9bebb,1);j.box(x,(high+eave)/2,zz-p,w,high-eave,.27,C.glass,3);}return;
    }
    j.box(x,floor+.085,z,w+8,.23,d+12,0xabb7a8);j.box(x,toe-.39,z,w,.77,d,C.cream);j.box(x,toe+.06,z,w+.56,.18,d+.55,C.ink);
    for(let k=0;k<sheds;k++){
      const zz=z+d/2-k*p,far=zz-p;
      for(const s of [-1,1]){const xx=x+s*w/2;j.box(xx,(toe+eave)/2,zz-.35,.73,eave-toe,.80,C.ink);
        j.box(xx,eave-1.2,zz-p/2,.43,2.46,p,C.white);j.box(xx,(toe+eave)/2,zz-.49*p,.21,.38,p,C.gold);
        if((k+(s>0?1:0))%3!==0){j.box(xx,(toe+eave)*.5,zz-.49*p,.20,eave-toe-2.2,p-1.06,ink);j.box(xx+s*.12,eave-3.24,zz-.49*p,.21,1.7,p-1.89,C.glass,3);
          for(let v=1;v<5;v++)j.box(xx+s*.23,eave-3.24,zz-v*p/5,.12,1.72,.094,C.zinc);}
        j.span([xx,toe,zz-.41],[xx,eave-1.25,zz-p+.46],.23,.28,C.zinc);}
      j.box(x,eave-.2,zz,w+1,.68,.48,C.iron);
      j.quad([x-w/2-.62,eave,zz],[x+w/2+.62,eave,zz],[x+w/2+.62,high,far],[x-w/2-.62,high,far],k%2?0xa5b9b6:0xb6c9c6,1);
      j.box(x,high-.14,far,w+1.64,.34,.45,C.white);j.box(x,(high+eave)/2,far,w,high-eave,.19,C.glass,3);
      for(let u=1;u<12;u++){const xx=x-w/2+u*w/12;j.span([xx,eave+.028,zz],[xx,high+.028,far],.068,.085,C.zinc);j.box(xx,(eave+high)/2,far,.11,high-eave,.25,C.zinc);}
    }
    const face=z+d/2;const bays=Math.max(2,Math.floor(w/7.1));for(let k=0;k<bays;k++){
      const xx=x+(k+.5-bays/2)*w/bays;j.box(xx-w/bays/2,(eave+toe)/2,face,.82,eave-toe,1,C.cream);
      j.box(xx,eave-1.16,face,w/bays,2.34,.62,ink);j.box(xx,eave-3.22,face,w/bays-.78,1.66,.32,C.glass,3);
      if(k%3===0){j.box(xx,toe+2.1,face-.36,w/bays-.86,4.19,.26,0x697f7b);for(let r=1;r<8;r++)j.box(xx,toe+.52*r,face-.22,w/bays-1.06,.055,.075,C.zinc);}
    }j.front(x,eave-1.19,face+.33,Math.min(14.6,w*.6),1.89,6);
  }
  function vessel(j:Jig,x:number,z:number,r:number,h:number,col:number){
    const foot=floor+3.4,outlet=floor+1.8,top=h;
    if(reduced){j.lathe(x,0,z,[[r*.32,outlet],[r,foot+2.6],[r,top],[r*.24,top+1.78],[0,top+1.78]],col,14);j.rod([x,top-5.15,z],[x,top-2.65,z],r+.09,C.jade,r+.09,14);return;}
    for(const sx of [-1,1])for(const sz of [-1,1]){const xx=x+sx*r*.61,zz=z+sz*r*.61;j.box(xx,floor+.34,zz,1.94,.68,2.04,C.cream);j.span([xx,floor+.58,zz],[xx,foot+3.32,zz],.54,.59,C.iron);}
    j.lathe(x,0,z,[[r*.18,outlet],[r*.22,outlet+.3],[r,foot+2.6],[r+.09,foot+2.93],[r,foot+3.04],[r,top-.6],[r+.17,top-.54],[r+.17,top],[r*.35,top+1.88],[0,top+1.88]],col,24);
    for(let y=foot+4;y<top-.84;y+=4.6)j.rod([x,y,z],[x,y+.14,z],r+.11,C.zinc,r+.11,24,1);
    j.rod([x,top-5.15,z],[x,top-2.65,z],r+.055,C.jade,r+.055,26);j.box(x,top+2.62,z,r*.85,1.86,r*.84,C.iron);
  }
  function elevator(j:Jig,x:number,z:number,h:number,ink:number){const w=7.6,d=8.9;
    if(reduced){j.box(x,(h+floor)/2,z,w*.58,h-floor,d*.52,ink);j.box(x,h+2.17,z,w+3.27,5.31,d+2.3,ink);j.box(x,h+5.02,z,w+4.1,.57,d+3.04,C.cream);j.front(x,h+2.02,z+d*.5+1.17,w+2.13,4.64,12);
      for(const s of [-1,1]){j.span([x+s*w/2,floor,z+d/2],[x+s*w/2,h,z+d/2],.63,.68,C.iron);for(let y=floor;y<h-1;y+=7)j.span([x-w/2,y,z+s*d/2],[x+w/2,Math.min(h,y+7),z+s*d/2],.31,.31,C.zinc);}return;}
    j.box(x,floor+.49,z,w+3,1,d+3.4,C.cream);j.box(x,(h+floor)*.5,z,w*.58,h-floor,d*.45,ink);
    for(const k of [-1,1])for(const s of [-1,1])j.span([x+k*w/2,floor+.58,z+s*d/2],[x+k*w/2,h+2.76,z+s*d/2],.52,.64,C.iron);
    let n=0;for(let y=floor+1;y<h-1;y+=5.9,n++){
      j.box(x,y,z,w+.2,.38,d+.2,C.zinc);for(const side of [-1,1]){j.span([x+side*w/2,y,z-d/2],[x+side*w/2,Math.min(h,y+5.9),z+d/2],.26,.31,C.cream);j.span([x-w/2,y,z+side*d/2],[x+w/2,Math.min(h,y+5.9),z+side*d/2],.23,.31,C.zinc);}
      if(n%2===0)railing(j,[x-w/2,y+.2,z+d/2],[x+w/2,y+.2,z+d/2]);
    }j.box(x,h+2.17,z,w+3.27,5.31,d+2.3,ink);j.box(x,h+5.02,z,w+4.1,.57,d+3.04,C.cream);
    j.front(x,h+2.02,z+d*.5+1.17,w+2.13,4.64,12);j.box(x-w*.5-1.66,h+2.72,z,.15,2.36,d,C.glass,3);
    j.rod([x+2.6,h+5.19,z],[x+2.6,h+11.37,z],.115,C.iron,.10,10);j.box(x+2.6,h+10.49,z,1.86,.61,.45,C.cream);
  }
  function gallery(j:Jig,a:P,b:P,w:number,col:number,covered=true){chord(j,a,b,2.45,w,col);const d=new T.Vector3(...b).sub(new T.Vector3(...a)),u=new T.Vector3(-d.z,0,d.x).normalize();
    const corners=(h:number,k:number):P[]=>[a,b].map(p=>[p[0]+u.x*k*w/2,p[1]+h,p[2]+u.z*k*w/2]);
    const [p,q]=corners(.17,1),[v,r]=corners(.17,-1);j.quad(v,p,q,r,C.tyre,2);if(covered){const [p,q]=corners(2.65,1.12),[v,r]=corners(2.65,-1.12);j.quad(v,p,q,r,C.white);}
  }
  // The less spectacular sheds tie the visual landmarks to a working campus.
  // These sites lie outside the sweeps of ALL folds, not just the closest lane.
  const clusters:Array<[string,number,number,number,number,number,number,number,number]>=[
    ['Préparation des fibres',-7,-242,.12,33,54,6,33,C.blue],['Centrale hydraulique',111,-130,-.28,37,52,9,43,C.jade],
    ['Trémie ouest',58,-348,.16,43,45,8,48,C.iron],['Hall des presses',284,-257,-.22,49,61,10,39,C.blue],
    ['Réserve nord',238,-12,.16,46,48,7,47,C.jade],['Broyeurs est',524,-59,-.22,59,62,10,44,C.iron],
    ['Centrale des eaux',535,-203,.33,36,62,10,39,C.blue],['Centrale sud',398,-482,-.18,51,57,14,55,C.jade],
    ['Tour de granulation',306,-527,.26,69,62,9,52,C.blue],['Magasin de quai',124,-385,Math.PI/2,43,60,9,35,C.jade],
    ['Portique des fibres',185,-512,0,59,50,10,41,C.iron],['Batterie des matières',-111,-293,.3,48,66,9,36,C.blue]];
  clusters.forEach(([name,x,z,yaw,w,d,y,h,ink],i)=>site(name,x,z,yaw,680,j=>{hall(j,0,0,w,d,y,5,ink);if([0,1,3,5,8,11].includes(i))extractor(j,w,d,y,reduced);const side=i%2?1:-1,xx=side*(w/2+9.0),zz=-d*.23;
    elevator(j,xx,zz,h,ink);gallery(j,[xx,h-.78,zz],[side*w*.22,y+4.03,d*.31],3.8,C.iron);
    for(const v of [-1,0,1])vessel(j,xx-side*.5,-d*.5-9+v*9.6,4.33,h-10.8+v*1.44,v===1?0xbacec6:C.cream);
    if(i%2===1){const px=-side*(w/2+3.2);j.rod([px,floor,zz],[px,h+5.4,zz],1.45,C.cream,.95,20);for(const h1 of [h-2.3,h+.6])j.rod([px,h1,zz],[px,h1+1.77,zz],1.04,C.orange,1.02,20);}
  },true));
  // Linked south facades form the reveal under the 32 m crest. This is an
  // actual long-haul conveyor, with a midspan tower and road clearance.
  for(const [i,a,b] of [[0,[187,21,-505],[298,29,-520]],[1,[309,28,-519],[389,40,-476]],[2,[391,39,-471],[470,14,-476]]] as Array<[number,P,P]>){const cx=(a[0]+b[0])/2,cz=(a[2]+b[2])/2;
    site('Grande navette '+i,cx,cz,0,620,j=>{const u:P=[a[0]-cx,a[1],a[2]-cz],v:P=[b[0]-cx,b[1],b[2]-cz];gallery(j,u,v,4.43,C.jade);for(const [x,y,z] of [u,v,[(u[0]+v[0])/2,(u[1]+v[1])/2,(u[2]+v[2])/2]]){
      for(const s of [-1,1])j.span([x,floor,z+s*4.6],[x,y,z+s*1.63],.96,1.15,C.cream);}});
  }
  // Plateau immediately BELOW the descent: circular settlers with real water
  // wells, radial bridges, skimming arms, launders and a return manifold.
  site('Bassins de récupération',362,-310,-.19,490,j=>{
    j.box(0,floor+.11,0,61,.26,48,0xb1b8aa);
    for(const [i,x,z,r] of [[0,-13,-8,11],[1,12,6,10.2]]){j.lathe(x,floor+.19,z,[[r-.7,0],[r+.27,0],[r+.27,2.74],[r+.48,2.74],[r+.48,3.05],[r-.54,3.05],[r-.54,2.25]],C.cream,48);
      j.rod([x,floor+2.27,z],[x,floor+2.30,z],r-.54,0x539997,r-.54,48,3);j.rod([x,floor+2.28,z],[x,floor+4.08,z],.77,C.jade,.77,20);
      chord(j,[x-r,floor+3.51,z],[x+r,floor+3.51,z],1.01,1.47,C.iron);j.box(x,floor+4.92,z,1.87,1.51,1.72,C.blue);j.box(x,floor+5.77,z,2.16,.23,2.04,C.cream);
      for(let k=0;k<22;k++){const a=k*Math.PI/11,b=(k+1)*Math.PI/11,rad=r+.04;j.span([x+rad*Math.cos(a),floor+4.18,z+rad*Math.sin(a)],[x+rad*Math.cos(b),floor+4.18,z+rad*Math.sin(b)],.105,.105,C.gold);j.box(x+rad*Math.cos(a),floor+3.64,z+rad*Math.sin(a),.13,1.08,.13,C.gold);}void i;
    }
    j.hose([[-12,floor+1.82,4],[-12,floor+1.82,15],[-8,floor+1.82,19],[12,floor+1.82,19],[12,floor+1.82,16]],.70,C.jade);
  });
  // Recover two detailed DCC machines which were loaded but not installed
  // at d52ba78. Deliberately rigid world transforms (not legacy logical z).
  for(const [name,model,x,z,yaw,scale] of [['Tambour de préparation',assets.descentReceiver,402,-277,-.31,.74],['Granulateur',assets.descentGranulator,403,-366,.55,.71]] as const){
    const o=model.clone(true);const bb=new T.Box3().setFromObject(o);const centre=bb.getCenter(new T.Vector3());const group=new T.Group();group.name='Campus02 • '+name;group.position.set(x,floor,z);group.rotation.y=yaw;group.scale.setScalar(scale);o.position.set(-centre.x,-bb.min.y,-centre.z);group.add(o);group.traverse(m=>{if(m instanceof T.Mesh)m.receiveShadow=m.castShadow=true});root.add(group);sites.push({m:group,p:group.position,far:410});}
  // Lower marshalling aprons. Open carriers, stillages, wrapped pulp and a
  // shunting tractor give a scale cue far smaller than a process building.
  for(const [x,z,angle,rows] of [[381,-341,-.24,3],[477,-387,.1,4],[305,-342,.45,3],[168,-213,.06,3],[188,-62,.16,2],[68,-81,.12,2],[294,-126,.12,2]])site('Cour des balles',x,z,angle,390,j=>{
    j.box(0,floor+.09,0,rows*8+12,.21,35,0x98a49e);
    for(let k=0;k<rows;k++){const xx=(k-(rows-1)/2)*8;for(const side of [-1,1])j.box(xx+side*2.82,floor+.21,0,.12,.026,27,C.cream);
      for(let q=0;q<3;q++){const zz=q*8.1-7.1;j.box(xx,floor+.74,zz,4.83,.56,6.53,C.iron);for(const s of [-1,1]){j.box(xx+s*2.32,floor+2,zz,.18,2.4,6.49,C.blue);for(const dz of [-2.71,0,2.71])j.box(xx+s*2.44,floor+2,zz+dz,.15,2.48,.14,C.cream);}
        for(let l=0;l<(q+k)%3+1;l++){j.box(xx,floor+1.71+l*1.34,zz,4.37-l*.12,1.33,5.98,0xbeae88);for(const dz of [-1.92,1.92])j.box(xx,floor+2.39+l*1.34,zz+dz,4.4-l*.12,.068,.10,C.ink);}}}
  });
  // Planted swales mark the estate boundary and service roads. The low
  // ground now has intermediate scale between a shed and the Alpine skyline.
  for(const [x,z,len,angle] of [[357,7,188,1.53],[501,-161,154,0],[380,-433,112,1.51],[92,-315,56,1.3],[-35,-116,101,0],[154,-358,68,.5]])site('Noues paysagères',x,z,angle,500,j=>{
    j.box(0,floor+.14,0,7.8,.31,len,0x859979);const n=Math.round(len/7.8);for(let k=0;k<n;k++){
      const zz=(k+.5-n/2)*len/n,r=1.4+.22*(k%4),h=3.9+(k%3)*.49;j.rod([0,floor+.24,zz],[0,floor+h*.77,zz],.15,0x88745c,.10,8);
      j.lathe(0,floor+1.62,zz,[[.14,0],[r*.75,.44],[r,1.66],[r*.87,h*.74],[r*.47,h],[.06,h+.32]],k%3?0x688c79:0x77917d,9);}
  });
  // Outside the concrete estate the terrain rises and drops, in geometry.
  // Keep the valley dome for the far sky; no photograph is used as a building.
  site('Vallons',210,-220,0,1550,j=>{const n=76,step=23,h=(x:number,z:number)=>{const dx=Math.max(0,Math.abs(x)-385),dz=Math.max(0,Math.abs(z)-360),q=Math.min(1,Math.hypot(dx,dz)/235);return -14+q*(11+4*Math.sin(x*.015+z*.01)+5*Math.cos(z*.012)+3*Math.sin((x-z)*.025));};
    for(let i=0;i<n;i++)for(let k=0;k<n;k++){const x=(i-n/2)*step,z=(k-n/2)*step;if(Math.abs(x)<345&&Math.abs(z)<325)continue;const a=h(x,z),b=h(x+step,z),c=h(x+step,z-step),d=h(x,z-step);j.quad([x,a,z],[x+step,b,z],[x+step,c,z-step],[x,d,z-step],a>15?0x81967e:a>4?0x94a086:0xa4ac92);}
  });
  return (camera:T.Vector3, survey=false,trim=false)=>{
    for(const {m,p,far,low,near} of sites){
      const distance=camera.distanceToSquared(p);
      const threshold=(low ? near!*(trim?.72:1) : far*(trim&&!m.userData.horizon?.68:1))*(m.visible?1.07:.93);m.visible=survey || distance < threshold*threshold;
      if(low)low.visible=!m.visible && distance<far*far;
    }
  };
}
