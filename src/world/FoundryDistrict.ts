import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DECK_SEGMENTS, deckCenterAt } from '../config/courseData';
import { courseFrame, coursePoint } from '../config/courseSpace';
import type { LoadedAssets } from '../core/AssetLoader';

type P = [number, number, number];
const GRADE = -10.47;
const enamel=0x066247, frame=0x2d4442, eave=0xebe6cf, zinc=0x9aaea9,
  safety=0xffbf1b, concrete=0xbab8a7, voidColor=0x20312e, roof=0x536b67;
const unit=new THREE.BoxGeometry(1,1,1), up=new THREE.Vector3(0,1,0);

/** Rigid buildings in a *folded* site. Swept sections, not a world-Z AABB,
 * reserve the race AND its camera setback. Long buildings are never bent around
 * a corner like the running surface. Survey includes the other folds too. */
function survey() {
  const lines: Array<[THREE.Vector3,THREE.Vector3]> = [];
  for(let z=19;z>=-1385;z-=1.5) {
    const here=DECK_SEGMENTS.filter(d=>d.zStart>=z&&d.zEnd<=z);
    if(!here.length) continue;
    const a=Math.min(...here.map(d=>deckCenterAt(d,z)-d.width/2))-2.1;
    const b=Math.max(...here.map(d=>deckCenterAt(d,z)+d.width/2))+2.1;
    lines.push([coursePoint(new THREE.Vector3(),a,0,z),coursePoint(new THREE.Vector3(),b,0,z)]);
  }
  return lines;
}
function touches(a:THREE.Vector3,b:THREE.Vector3,c:THREE.Vector3,yaw:number,w:number,d:number) {
  const co=Math.cos(yaw),si=Math.sin(yaw);
  const x=(a.x-c.x)*co-(a.z-c.z)*si, z=(a.x-c.x)*si+(a.z-c.z)*co;
  const dx=(b.x-a.x)*co-(b.z-a.z)*si,dz=(b.x-a.x)*si+(b.z-a.z)*co;
  let lo=0,hi=1;
  for(const [v,delta,r] of [[x,dx,w/2+.3],[z,dz,d/2+.3]]) {
    if(Math.abs(delta)<1e-7) { if(Math.abs(v)>r)return false; }
    else { const t=(-r-v)/delta,u=(r-v)/delta;lo=Math.max(lo,Math.min(t,u));hi=Math.min(hi,Math.max(t,u)); }
  }
  return lo<=hi;
}

export function buildFoundryDistrict(root:THREE.Group, assets:LoadedAssets) {
  const atlas=new THREE.MeshStandardMaterial({name:'Printed vitreous enamel',map:assets.envTextures.get('plant_atlas'),roughness:.54,metalness:.07});
  const coat=new THREE.MeshStandardMaterial({name:'Satin structural paint',vertexColors:true,roughness:.64,metalness:.10});
  const alloy=new THREE.MeshStandardMaterial({name:'Spun zinc',vertexColors:true,roughness:.35,metalness:.71});
  const glow=new THREE.MeshStandardMaterial({name:'Warm worklights',vertexColors:true,emissive:0xffdea2,emissiveIntensity:.98});
  const reserved=survey(); const plants:Array<{g:THREE.Group;distance:number}>=[];
  let pieces=new Map<THREE.Material,THREE.BufferGeometry[]>(), fittings:THREE.Object3D[]=[];
  const tray=(g:THREE.BufferGeometry,m:THREE.Material)=>{let list=pieces.get(m);if(!list)pieces.set(m,list=[]);list.push(g);};
  function body(g:THREE.BufferGeometry,c:number,m:THREE.Material=coat) {
    const geo=g.index?g.toNonIndexed():g; if(geo!==g)g.dispose();
    const pos=geo.getAttribute('position'),norm=geo.getAttribute('normal'),cc=new THREE.Color(c),v=new Float32Array(pos.count*3);
    for(let i=0;i<pos.count;i++){const fade=.92+.08*norm.getY(i);v[i*3]=cc.r*fade;v[i*3+1]=cc.g*fade;v[i*3+2]=cc.b*fade;}
    geo.setAttribute('color',new THREE.BufferAttribute(v,3));geo.deleteAttribute('uv');tray(geo,m);
  }
  const block=(x:number,y:number,z:number,w:number,h:number,d:number,c:number,m=coat)=>body(unit.clone().scale(w,h,d).translate(x,y,z),c,m);
  function beam(a:P,b:P,w:number,d:number,c:number){const v=new THREE.Vector3(...a),q=new THREE.Vector3(...b).sub(v);const g=unit.clone().scale(w,q.length(),d);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up,q.normalize()));body(g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),c);}
  function pipe(a:P,b:P,r:number,c:number,metal=false,rt=r,n=18){const v=new THREE.Vector3(...a),q=new THREE.Vector3(...b).sub(v),g=new THREE.CylinderGeometry(rt,r,q.length(),n);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up,q.normalize()));body(g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),c,metal?alloy:coat);}
  function plaque(x:number,y:number,z:number,w:number,h:number,tile:number,yaw=0){const geo=new THREE.PlaneGeometry(w,h),uv=geo.getAttribute('uv');for(let i=0;i<uv.count;i++){uv.setXY(i,(tile%4+.007+.986*uv.getX(i))/4,(3-Math.floor(tile/4)+.014+.972*uv.getY(i))/4);}tray(geo.rotateY(yaw).translate(x,y,z),atlas);}
  function railing(x:number,y:number,z:number,d:number){for(const h of [.49,1.02])pipe([x,y+h,z-d/2],[x,y+h,z+d/2],.067,safety,false,.067,8);
    for(let k=0,n=Math.ceil(d/2.8);k<=n;k++)block(x,y+.49,z+d*(k/n-.5),.105,1.06,.11,safety);}
  function pack(name:string,where:THREE.Vector3,yaw:number,reach=345){const g=new THREE.Group();g.name=name;g.position.copy(where);g.rotation.y=yaw;
    for(const [mat,list] of pieces){const geometry=mergeGeometries(list);list.forEach(x=>x.dispose());const mesh=new THREE.Mesh(geometry,mat);mesh.castShadow=mat!==atlas&&mat!==glow;mesh.receiveShadow=true;g.add(mesh);}if(fittings.length)g.add(...fittings);pieces=new Map();fittings=[];root.add(g);plants.push({g,distance:reach});}
  function safeSite(st:number,side:number,inner:number,w:number,d:number){const yaw=courseFrame(st).yaw;for(let j=0;j<20;j++){const p=coursePoint(new THREE.Vector3(),side*(inner+w/2+2*j),0,st);if(!reserved.some(([a,b])=>touches(a,b,p,yaw,w,d)))return p;}return null;}
  function cyclone(x:number,y:number,z:number,scale:number,yaw:number){const cy=assets.cyclone.clone(true);cy.position.set(x,y,z);cy.rotation.y=yaw;cy.scale.setScalar(scale);cy.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=true;o.receiveShadow=true;}});fittings.push(cy);}

  /** Low loading floor, modular shutter bays, balcony, clerestory and a north-
   * light roof or a separator skid. Facades face the belt rather than the sky. */
  function hall(st:number,side:number,inner:number,w:number,d:number,loading:number,storey:number,tile:number,type:'filter'|'shed'|'dispatch') {
    const pos=safeSite(st,side,inner,w+3.3,d+1.4);if(!pos)return;
    const e=-side*w/2,face=d/2,top=loading+storey,foot=loading-GRADE,front=face+.07;
    block(0,GRADE+foot/2,0,w,foot,d,concrete);block(0,loading+.25,0,w+.42,.52,d+.39,eave);
    block(0,(loading+top)/2,0,w,storey,d,type==='shed'?0x93a39a:enamel);
    const bays=Math.max(2,Math.round(d/8)); const pitch=d/bays; const yaw=-side*Math.PI/2;
    for(let i=0;i<bays;i++){const z=d/2-(i+.5)*pitch;block(e,loading-1.8,z+pitch*.5,.62,3.6,.62,0x879389);
      plaque(e-side*.06,loading+storey*.38,z,pitch*.82,storey*.48,i===1?tile:i%3===2?12:10,yaw);
      plaque(e-side*.06,top-.86,z,pitch-.34,1.24,11,yaw);
      block(e-side*.13,loading+storey*.44,z+pitch*.5,.36,storey*.83,.23,frame);}
    block(e-side*.63,loading+.66,0,1.54,.28,d+.35,frame);railing(e-side*1.31,loading+.80,0,d-.3);
    block(0,top,0,w+.53,.43,d+.65,frame);block(0,top+.29,0,w+.70,.18,d+.84,eave);
    const signW=Math.min(w*.81,12), signH=Math.min(storey*.48,4.8);
    plaque(0,loading+storey*.54,front,signW,signH,tile);block(0,top-.81,face+.09,w*.9,.31,.4,safety);
    for(const x of [-w*.44,w*.44])block(x,loading+storey*.44,face+.06,.43,storey*.82,.38,frame);
    if(type==='filter'){
      const size=Math.min(1.12,w/10.0);cyclone(0,top+.39,face*.15,size,-side*.25);
      // Feed manifold terminates in the facade, and the discharge drops into the hall.
      const px=side*w*.39;pipe([px,loading+.89,front+.47],[px,top+.2,front+.47],.40,enamel);
      for(let y=loading+1.5;y<top;y+=2.35)pipe([px,y,front+.47],[px,y+.16,front+.47],.50,zinc,true);
    } else if(type==='shed') {
      for(let i=0;i<bays;i++){const z=face-i*pitch;
        const tri=new THREE.Shape().moveTo(-pitch/2,0).lineTo(pitch/2,0).lineTo(pitch/2,2.45).closePath();
        const wedge=new THREE.ExtrudeGeometry(tri,{depth:w+.22,bevelEnabled:false});wedge.translate(0,0,-(w+.22)/2).rotateY(-Math.PI/2);body(wedge.translate(0,top+.36,z-pitch*.5),roof);
        plaque(0,top+1.42,z+.04,w*.9,1.79,11);block(0,top+2.83,z,w+.48,.21,.28,eave);
      }
    } else {
      block(0,top+1.86,0,w*.77,3.02,d*.58,eave);plaque(0,top+1.85,d*.29+.015,w*.67,1.9,11);
      block(0,top+3.42,0,w*.84,.36,d*.63,enamel);pipe([side*w*.27,top+3.5,0],[side*w*.27,top+6.7,0],.11,frame);
      block(side*w*.27,top+6.64,0,2.15,.39,.36,frame);block(side*w*.27,top+6.62,.19,1.89,.22,.04,0xffedb2,glow);
    }
    pack(`Halle ${tile} • ${st}`,pos,courseFrame(st).yaw);
  }
  // Asymmetric roofline and process sequence; make openings between heavy volumes.
  hall(-39,-1,11.2,10,17,2.4,3.8,0,'filter'); hall(-53,1,12.5,13,25,.9,5.1,1,'dispatch');
  hall(-104,-1,13.2,14,36,-.9,6.7,2,'shed'); hall(-127,1,13.4,11.5,22,-.6,4.4,2,'filter');
  hall(-178,-1,11.2,14,36,.6,7.1,3,'dispatch'); hall(-222,1,12.5,14,47,.4,8.9,13,'shed');
  hall(-259,-1,12.8,15,28,2,4.8,3,'filter');hall(-339,1,16,12,44,3.3,7.7,4,'shed');
  hall(-388.3,-1,11.7,14,37,4.4,5.7,4,'dispatch');hall(-551,-1,17.7,12,34,5.1,7.9,5,'filter');
  hall(-564,1,17.4,13,45,5.8,7.9,1,'shed');hall(-651,1,14.5,13,47,6.3,7.6,6,'shed');
  hall(-726,-1,13.8,14,34,7.4,7,6,'filter');hall(-815,1,15,12,40,7.8,7.6,7,'dispatch');
  hall(-890,-1,14.4,15,36,9.7,8.4,7,'filter');hall(-936,1,16,18,32,17,10,7,'shed');
  hall(-1016,1,16.3,20,32,9,11,8,'filter');hall(-1080,-1,16,17,32,1.4,8,8,'shed');
  hall(-1169,1,15,18,30,.5,6.3,9,'dispatch');hall(-1218,-1,14,14,56,-1.2,7.4,9,'shed');
  hall(-1288,1,14,12,26,1.2,4.8,14,'filter');

  /** Overhead return: a real carrier and its diagonal Warren web. The lowest
   * steel is at least eight metres over the running deck at these stations. */
  function conveyor(st:number,y:number,span:number,slope:number,tile:number){
    const l=-span/2,r=span/2,z=0;
    for(const x of [l,r]){const endY=y+(x-l)*slope;block(x,(endY+GRADE)/2,z,2.4,endY-GRADE,4.6,concrete);
      for(const zz of [-1.84,1.84]){beam([x, endY-4.1,zz],[x*.79,endY+(x<0?1:-1)*span*.105*slope,zz],.56,.52,frame);}
      block(x,endY-1.6,z,2.6,.68,4.82,enamel);block(x,endY+1.8,z,3.15,3.6,4.3,roof);plaque(x,endY+1.84,2.18,2.63,1.78,12);}
    for(const zz of [-1.63,1.63]){
      for(const yy of [0,2.75])beam([l,y+yy,zz],[r,y+yy+span*slope,zz],.32,.34,frame);
      const steps=Math.ceil(span/3.5);for(let i=0;i<steps;i++){const xx=l+span*i/steps,nn=xx+span/steps,h=y+(xx-l)*slope;
        beam([xx,h+(i%2?2.74:0),zz],[nn,h+span/steps*slope+(i%2?0:2.74),zz],.17,.24,eave);}
    }
    beam([l,y+.32,0],[r,y+.32+span*slope,0],.48,3.44,enamel);
    beam([l,y+2.92,0],[r,y+2.92+span*slope,0],.25,3.92,roof);
    for(const zz of [-.89,.89])pipe([l,y+.83,zz],[r,y+.83+span*slope,zz],.24,zinc,true);
    for(let i=2;i<span;i+=6.6){const h=y+i*slope;block(l+i,h-.19,0,1.32,.13,.53,0xffedbd,glow);}
    block(l+5,y+5*slope+1.4,1.85,6,2.36,.16,enamel);plaque(l+5,y+5*slope+1.4,1.96,5.76,2.18,tile);
    pack('Transport aérien • '+st,coursePoint(new THREE.Vector3(),0,0,st),courseFrame(st).yaw);
  }
  conveyor(-108,9.1,37,.064,2);conveyor(-204,11.7,34,.095,13);conveyor(-383,15.5,31,-.043,4);
  conveyor(-572,17.7,43,.071,5);conveyor(-718,21.5,36,-.066,6);conveyor(-886,31.4,35,.022,7);conveyor(-1230,13.4,36,.07,9);

  // A sectioned suction hood over the plunge, not an extra gameplay gate.
  // Its lowest overhead envelope is 12m above grade; both vertical return
  // boxes are outside the split chutes. Open between ribs to admit sunlight.
  function hood(st:number,floor:number){
    const n=14,centerY=floor+1.4,rx=13.2,ry=11.0;
    const arch=(a:number,d:number,z:number):P=>[Math.cos(a)*(rx+d),centerY+Math.sin(a)*(ry+d),z];
    for(const z of [-4.7,0,4.7]){for(let i=0;i<n;i++){
      const a=i*Math.PI/n,b=(i+1)*Math.PI/n;beam(arch(a,0,z),arch(b,0,z),.57,.76,frame);beam(arch(a,1.06,z),arch(b,1.06,z),.63,.82,enamel);
      beam(arch(a,0,z),arch(a,1.06,z),.28,.62,zinc);
    }}
    for(let i=0;i<=n;i++){
      const a=i*Math.PI/n;beam(arch(a,1.02,-4.9),arch(a,1.02,4.9),.38,.37,eave);
      if(i===n)continue;
      const b=(i+1)*Math.PI/n;for(const zz of [-2.4,2.4]){
        if(i>2&&i<n-3&&(i%3===1||zz<0))continue;
        const p=[arch(a,.79,zz-2.15),arch(b,.79,zz-2.15),arch(b,.79,zz+2.15),arch(a,.79,zz+2.15)];
        const geo=new THREE.BufferGeometry().setFromPoints([p[0],p[1],p[2],p[0],p[2],p[3],p[0],p[2],p[1],p[0],p[3],p[2]].map(v=>new THREE.Vector3(...v)));geo.computeVertexNormals();body(geo,i<3||i>n-4?enamel:roof);
      }
      if(i%4===2){const [x,y]=arch(a,-.22,0);block(x,y,0,.36,.14,3.3,0xffdaa0,glow);}
    }
    for(const side of [-1,1]){const x=side*13.54;block(x,(GRADE+centerY)/2,0,3.06,centerY-GRADE,10.4,concrete);
      block(x,centerY-.54,0,3.32,1.05,10.8,safety);block(x,centerY+.38,0,3.18,.78,10.6,frame);
      plaque(x,centerY-2.39,5.24,2.72,1.5,12);}
    pack('Collecteur segmenté • plongée',coursePoint(new THREE.Vector3(),0,0,st),courseFrame(st).yaw);
  }
  hood(-979,29.8);hood(-1047,18.0);

  // Water-recovery batteries: recognisable stepped crowns and return lines
  // read through the start aperture and over the retaining walls at speed.
  function washBattery(st:number,side:number,inner:number,h:number,second:boolean) {
    const pos=safeSite(st,side,inner,second?18:10,12);if(!pos)return;
    for(const k of (second?[-1,1]:[0])){
      const x=k*4.3,r=k>0?3.25:3.8,top=h+(k>0?-2.7:0);
      pipe([x,GRADE,0],[x,-1.5,0],r+.38,concrete,false,r+.38,32);
      pipe([x,-1.51,0],[x,top,0],r,enamel,false,r,40);
      for(const y of [1.5,4.4,top-3.55,top-.75])pipe([x,y,0],[x,y+.15,0],r+.15,zinc,true,r+.15,32);
      pipe([x,top-4.02,0],[x,top-2.85,0],r+.075,eave,false,r+.075,40);
      pipe([x,top-.05,0],[x,top+.60,0],r+.32,safety,false,r+.32,40);
      pipe([x,top+.6,0],[x,top+1.85,0],r+.09,0x52746b,true,r*.53,40);
      pipe([x,top+1.84,0],[x,top+2.84,0],r*.34,enamel,false,r*.34,26);
      // Guarded circular maintenance rim with actual rail posts.
      for(let i=0;i<18;i++){const a=i*Math.PI/9,b=(i+1)*Math.PI/9,rr=r+.16;
        const xx=x+rr*Math.cos(a),zz=rr*Math.sin(a);block(xx,top+1.08,zz,.10,.98,.10,safety);
        for(const add of [.5,.99])pipe([xx,top+.6+add,zz],[x+rr*Math.cos(b),top+.6+add,rr*Math.sin(b)],.065,safety,false,.065,8);
      }
      block(x,top-2.19,r-.08,3.18,2.83,.49,eave);plaque(x,top-2.19,r+.18,3.07,2.65,0);
      for(const xx of [x-r*.62,x-r*.62+.62])pipe([xx,.15,r-.49],[xx,top+.96,r-.49],.063,zinc,true,.063,8);
      for(let y=.42;y<top+.86;y+=.43)pipe([x-r*.62,y,r-.49],[x-r*.62+.62,y,r-.49],.041,zinc,true,.041,8);
      if(k<=0){pipe([x,top+2.83,0],[x,top+6.8,0],.13,frame);block(x,top+6.68,0,2.5,.67,.48,frame);block(x,top+6.7,.26,2.17,.48,.06,0xffe9be,glow);}
    }
    pack('Batterie de lavage • '+st,pos,courseFrame(st).yaw);
  }
  washBattery(-81,-1,16.5,12,true);washBattery(-145,1,17.3,16,false);
  washBattery(-359,-1,16.5,14,true);washBattery(-600,1,25.2,20,false);
  washBattery(-864,1,17.8,24,true);washBattery(-1109,1,20.5,17,true);washBattery(-1302,-1,21,16,false);

  // Storage perimeter in world coordinates (NOT stretched around the logical
  // course). Low silhouettes and a few tall exhausts separate the folds.
  const yards:P[]=[[-61,0,-50],[-40,0,-171],[33,0,-309],[109,0,-327],[157,0,-89],[243,0,-296],[291,0,-87],[351,0,-205],[493,0,-120],[501,0,-300],[449,0,-441],[309,0,-459],[210,0,-449],[96,0,-439],[-40,0,-385]];
  yards.forEach(([x,,z],i)=>{const p=new THREE.Vector3(x,0,z),yaw=(i%3)*.26;if(reserved.some(([a,b])=>touches(a,b,p,yaw,52,40)))return;
    const h=9+i%4*2;block(0,GRADE+h/2,0,49,h,34,0x8e9c97);block(0,GRADE+h+.32,0,50,.74,35,roof);
    for(let k=0;k<5;k++){plaque(-19+k*9.5,GRADE+3.2,17.07,7.1,5.4,10);block(-23+k*10,GRADE+h+1.48,-1,5.8,2.2,26,0xa2aea7);}
    for(let k=0;k<2+i%2;k++){const xx=-14+k*7.4,r=3.32,h1=GRADE+h+3.4,h2=h1+5+(i+k)%4*2;
      pipe([xx,GRADE+h,0],[xx,h2,0],r,0xa8b4ac,true,r,20);pipe([xx,h2,0],[xx,h2+1.52,0],r,0x647971,true,r*.45);
      pipe([xx,h2-1.64,0],[xx,h2-1.39,0],r+.1,frame);}
    if(i%3===0){pipe([17,GRADE,3],[17,GRADE+34+i%4*2,3],1.28,0xcec9ad,false,.88);pipe([17,GRADE+30+i%4*2,3],[17,GRADE+32+i%4*2,3],1,0xbc8e4e);}
    pack('Réserve matières • '+i,p,yaw,670);
  });
  // Ground transport lies below every racing slab. Three marshalling sidings,
  // with common-gauge rails, sleepers and open return skips, make the drop
  // read as a view DOWN into a working plant rather than out over a void.
  function siding(x:number,z:number,length:number,yaw:number,skips:number){
    const y=GRADE+.19;
    block(0,y-.09,0,14.5,.20,length+5,0x78857d);
    for(const axis of [-3.4,3.4]){
      block(axis,y+.04,0,3.7,.13,length,0x56605c);
      for(let t=-length/2+1;t<length/2;t+=1.25)block(axis,y+.13,t,2.77,.12,.32,0x4c4941);
      for(const s of [-1,1])block(axis+s*.76,y+.255,0,.10,.16,length,0x98a3a0,alloy);
    }
    for(let i=0;i<skips;i++){
      const sx=i%2===0?-3.4:3.4,sz=-length*.37+i*10.1,paint=i%3?0x497962:0xc6954d;
      block(sx,y+1.0,sz,2.78,.49,8.75,frame);block(sx,y+1.38,sz,2.72,.27,8.68,voidColor);
      for(const s of [-1,1]){
        block(sx+s*1.40,y+2.02,sz,.15,1.77,8.88,paint);block(sx+s*1.4,y+2.95,sz,.21,.13,8.98,eave);
        block(sx,y+2.06,sz+s*4.37,2.81,1.85,.17,paint);
        for(const dz of [-3.62,-1.81,0,1.81,3.62])block(sx+s*1.52,y+1.98,sz+dz,.14,1.79,.14,frame);
        for(const dz of [-2.8,-2,2,2.8])pipe([sx+s*.7,y+.62,sz+dz],[sx+s*1.04,y+.62,sz+dz],.36,voidColor,false,.36,12);
      }
      if(i%3!==1)for(let j=0;j<3;j++){
        block(sx+.08*(j%2),y+2.03,sz-2.76+j*2.63,2.38,1.18+j*.09,2.42,0xbdac85);
        block(sx,y+2.65+j*.045,sz-2.76+j*2.63,.13,.07,2.46,frame);
      }
    }
    pack('Voie de retour • parc matières',new THREE.Vector3(x,0,z),yaw,430);
  }
  siding(418,-317,169,-.22,10);siding(79,-197,147,.10,8);// Keep the parallel siding below the last gates outside the two hydraulic footings.
  siding(305.57,-362.21,138,1.28,6);
  // Below-grade service road joining the loading aprons across the folds.
  const access=[[11,17],[-22,-132],[22,-270],[196,-293],[268,-167],[393,-119],[482,-195],[484,-349],[380,-418],[151,-415]];
  for(let i=1;i<access.length;i++){
    const [x,z]=access[i-1],[u,v]=access[i],d=Math.hypot(u-x,v-z);
    block(0,GRADE+.03,0,8,.12,d+.5,0x636e69);
    for(const side of [-1,1])block(side*3.62,GRADE+.098,0,.14,.01,d,0xc2c3ae);
    for(let t=-d/2+2;t<d/2;t+=7)block(0,GRADE+.103,t,.13,.012,2.7,0xcac6ac);
    pack('Accès service',new THREE.Vector3((x+u)/2,0,(z+v)/2),Math.atan2(u-x,v-z),430);
  }
  return (camera:THREE.Vector3,survey=false)=>{for(const {g,distance} of plants)g.visible=survey || g.position.distanceToSquared(camera)<distance*distance;};
}
