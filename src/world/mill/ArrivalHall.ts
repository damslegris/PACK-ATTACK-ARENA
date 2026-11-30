import * as T from 'three';
import {C,Jig,chord,railing} from './Fabrication';
import type {Stockroom} from './Stock';
import {FINISH_Z} from '../../config/courseData';
import {coursePoint,courseYaw} from '../../config/courseSpace';
/** Photoelectric arch at station 1335. The receiving shed starts past the
 * deck end; its only moving loads ride the OUTBOARD returns. Time is the
 * factory clock (including the inspection desk's freeze), never a new timer. */
export function installArrival(root:T.Group,finish:T.Material,map:T.Texture,stock:Stockroom){
  const hall=new T.Group();hall.name='Manufacture 09 • gare d’expédition';coursePoint(hall.position,0,0,FINISH_Z);hall.rotation.y=courseYaw(FINISH_Z);root.add(hall);
  const j=new Jig(),p=new Jig(),lot:T.Mesh[]=[];
  const green=0x087359,lemon=0xe8ed32,cream=0xe3e2cb,iron=0x284844,shade=0x192e32;
  const print=new T.MeshStandardMaterial({name:'Émaux de la gare',map,roughness:.46,metalness:.10,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.095});
  // Two split piers on each bank carry the hollow lintel. No slab is hung
  // below the photo beam. The old gateway’s opening is left wholly clear.
  for(const s of [-1,1]){
    const x=s*13.45;
    for(const z of [-2.74,1.32]){
      j.box(x,-3.70,z,3.46,15.25,3.62,0xa6afa3,6);j.box(x,4.22,z,3.68,.48,3.25,iron);
      const pts:[[number,number],...[number,number][]]=[[s*11.68,4.35],[s*14.92,4.35],[s*15.86,14.48],[s*14.98,16.55],[s*10.35,17.57],[s*8.51,14.51],[s*11.51,12.66]];
      j.pressing(pts,[[[s*12.78,7.11],[s*13.74,7.39],[s*14.31,13.18],[s*13.49,14.25],[s*12.59,13.63]]],z,1.68,z>0?green:iron,.13);
      j.cast(x,4.78,z,3.43,.77,2.27,.095,cream);
    }
    for(const yy of [5.4,9.3,13.6,15.9])j.span([s*13.85,yy,-2.83],[s*13.85,yy,1.42],.43,.51,C.zinc,1);
    j.web([[s*11.27,13.62],[s*11.77,13.18],[s*14.27,15.82],[s*13.51,16.23]],2.28,.18,lemon,.035);
    p.front(s*13.46,9.19,2.26,1.55,1.89,5);
    // Staff gallery with folded fascia, glazed control box and trussed roof.
    const xx=s*21.7;j.box(xx,1.19,-6,12.2,5.72,45.1,0xa5b1a8,6);
    for(const z of [13,2,-9,-20,-28]){
      j.box(xx+s*4.8,9.08,z,.82,10.6,.89,iron);j.span([xx+s*4.8,9.83,z],[xx-s*5.72,13.84,z],.44,.44,cream);
      j.span([xx+s*4.8,13.5,z],[xx-s*5.72,13.84,z],.39,.45,green);
    }
    j.box(xx,14.07,-7.45,12.8,.47,43.7,green);j.box(xx-s*6.36,13.97,-7.45,.19,.52,43.81,lemon);
    j.box(xx,9.19,-13,9.65,4.4,15.71,cream);j.box(xx,9.97,-13,9.78,1.71,15.82,C.glass,3);for(let i=0;i<5;i++)j.box(xx-s*4.91,9.96,-6.24-i*3.28,.11,1.82,.092,C.zinc,1);
    railing(j,[xx-s*6.01,4.11,13.91],[xx-s*6.01,4.11,-26.61]);p.front(xx,9.19,-5.07,6.15,1.81,s<0?8:10);
    // Three bay connections from side platform to back hall. Real belts and
    // rolling stock in the same plane, well outside the 22 m racing bed.
    const bx=s*14.7;j.box(bx,5.08,-34.35,3.39,.67,59.7,C.leaf);j.box(bx,5.48,-34.35,2.96,.14,59.65,C.tyre,2);
    for(let i=0;i<9;i++){const z=-5.7-7.18*i;j.box(bx,.97,z,2.96,8.15,.45,C.iron);j.box(bx,4.18,z,3.92,.36,1.02,cream);for(const k of [-1,1])j.rod([bx+k*1.32,5.46,z],[bx+k*1.65,5.46,z],.19,C.zinc,.17,12,1);}
    for(const k of [-1,1])j.box(bx+k*1.57,5.68,-34.35,.093,.25,59.7,cream);
    chord(j,[xx,13.09,-25.9],[xx,15.19,-57.4],2.02,3.94,iron,C.zinc);j.box(xx,15.44,-42,4.64,.22,33.68,green);
    for(let i=0;i<3;i++){const box=stock(i,1.78,1.19,1.67);box.position.set(bx,6.12,0);hall.add(box);lot.push(box);}
  }
  // The enamel race face and photo rail are distinct from the deep triangulated spine.
  // Lower the camera-facing photo bridge, not the side gallery roofs. This
  // puts the type under the ranking tape on the approach at station 1309.
  const headerBegin=j.pos.length,inkBegin=p.pos.length;
  chord(j,[-14.2,14.51,-.74],[14.2,14.51,-.74],2.64,4.25,iron,cream);
  j.pressing([[-13.73,15.29],[-12.32,17.71],[-9.25,18.05],[10.92,18.05],[13.80,17.21],[12.21,14.65],[-10.88,14.65]],[],1.54,.91,green,.12);
  p.front(0,16.43,2.13,17.72,2.91,0);j.box(0,14.59,2.05,19.25,.17,.29,lemon);j.box(0,14.19,-1.01,21.22,.29,.84,shade);
  for(const k of [-1,1]){j.box(k*8.85,13.97,-.99,1.71,.26,.9,C.zinc,1);j.box(k*8.85,13.78,-.99,1.33,.16,.69,cream);}
  for(let i=headerBegin+1;i<j.pos.length;i+=3)j.pos[i]-=2.65;
  for(let i=inkBegin+1;i<p.pos.length;i+=3)p.pos[i]-=2.65;
  // Raised glass control bridge and wide saw profile frame a recessed, open
  // receiving dock BEYOND z=-1385; no extensions to any simulation deck.
  j.box(0,1.84,-66.07,58.2,4.28,33.2,0xa8b2aa,6);
  for(const x of [-25.6,-8.6,8.6,25.6]){j.box(x,12.9,-60.32,1.73,18.1,1.92,cream);j.box(x,6.64,-59.56,2.38,4.78,1.55,iron);j.box(x,22.3,-65.41,1.1,5.7,15.2,C.zinc);}
  j.box(0,12.14,-78.4,55.2,16.8,1.3,shade);j.box(0,15.2,-60.31,53.44,4.28,2.07,green);p.front(0,15.13,-59.22,21.45,4.20,1);
  j.box(0,19.19,-60.94,53.57,3.92,3.46,C.glass,3);for(let k=-7;k<=7;k++)j.box(k*3.72,19.19,-59.13,.18,4.1,.21,C.zinc);
  // Sawtooth northlights: a deep profile over each receiving bay. Their
  // glazing faces the landing camera, behind (not across) the photo eye.
  for(const x of [-17.1,0,17.1]){for(const zz of [-61,-69.8]){j.web([[x-8.1,22.1],[x+7.9,22.1],[x+6.3,26.15],[x+5.56,26.37]],zz,.44,cream,.10);
    j.quad([x-8.05,22.22,zz+.19],[x+5.63,26.44,zz+.19],[x+5.63,26.44,zz-7.9],[x-8.05,22.22,zz-7.9],green);j.quad([x+5.63,26.44,zz-7.9],[x+5.63,26.44,zz+.19],[x+7.88,22.19,zz+.19],[x+7.88,22.19,zz-7.9],C.glass,3);}}
  j.box(0,21.61,-68.82,56.6,1.08,20.7,green);j.box(0,21.61,-58.39,56.8,.29,.21,lemon);
  for(let i=0;i<3;i++){
    const x=(i-1)*17.1;j.box(x,10.34,-64.21,15.5,1.09,8.35,cream);j.box(x,12.02,-61.62,14.74,2.36,.75,iron);p.front(x,12.02,-61.21,6.04,2.09,i+2);
    j.box(x,6.32,-77.64,14.7,4.26,.092,0x486456);for(let k=0;k<7;k++)j.box(x,4.58+k*.54,-77.53,14.35,.053,.09,C.zinc);
    for(const s of [-1,1]){j.box(x+s*6.18,4.07,-65.97,.15,.046,19.2,lemon);j.box(x+s*7,8.01,-62,1.37,2.67,1.03,shade);}
  }
  // Datum printing is flush, out of the timing checker and away from boosts.
  for(const s of [-1,1]){for(let k=0;k<8;k++)j.box(s*9.71,4.025,-5.2-k*4.7,.36,.017,2.84,cream);j.box(s*8.65,4.024,-24.1,.115,.017,38.62,lemon);}
  hall.add(j.finish(finish,'Portique, ailes et quais'),p.finish(print,'Émaux de destination'));
  const lightMat=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});const rail=new T.InstancedMesh(new T.BoxGeometry(.63,.19,.28),lightMat,20);const matrix=new T.Matrix4(),colour=new T.Color();
  for(let i=0;i<20;i++){rail.setMatrixAt(i,matrix.makeTranslation((i-9.5)*.925,11.60,2.23));rail.setColorAt(i,colour.setHex(0xa7c9a9));}
  rail.name='Accusé de réception lumineux';hall.add(rail);let stamp=-100,lit=false;
  return {ack(t:number){stamp=t;},update(t:number,eye:T.Vector3,survey:boolean){
    hall.visible=survey||eye.distanceToSquared(hall.position)<410**2;if(!hall.visible)return;
    if(t<stamp)stamp=-100;const age=t-stamp,active=age>=0&&age<1.65;
    if(active||lit){for(let i=0;i<20;i++){const d=Math.abs(i-9.5)/9.5;rail.setColorAt(i,colour.setHex(active&&Math.abs(age*1.06-d)<.29?0xf4ff64:active?0x00bd79:0xa7c9a9));}rail.instanceColor!.needsUpdate=true;}lit=active;
    for(let i=0;i<lot.length;i++){const o=lot[i];o.position.z=-5.6-((t*2.68+(i%3)*19.78+(i>=3?7.45:0))%59.34);}
  }};
}
