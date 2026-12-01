import * as THREE from 'three';
import { box } from './ProcessingArchitecture';
import type { ArchitectureMesh } from './ProcessingArchitecture';
import type { SortingPortalSpec } from '../config/courseData';
import type { IndustrialMaterials } from './IndustrialMaterials';

/** Optical sorting heads clad the existing posts; nothing below the header
 * narrows the old opening. One shared face per route, not per approach. */
export function makeOpticalHeadPainter(emit:ArchitectureMesh,m:IndustrialMaterials) {
  const prints=new Map<string,THREE.MeshStandardMaterial>();
  const lamp=new THREE.MeshStandardMaterial({color:0xffefd0,emissive:0xffdb94,emissiveIntensity:1.35});
  function print(sp:SortingPortalSpec){
    const saved=prints.get(sp.kind);if(saved)return saved;
    const yellow=sp.kind==='BAC_JAUNE',blue=sp.kind==='OPTIQUE';
    const c=document.createElement('canvas');c.width=1024;c.height=288;const g=c.getContext('2d')!;
    const paper=yellow?'#f5d02d':blue?'#154da7':'#007252',ink=yellow?'#14251d':'#fafbef';
    g.fillStyle=paper;g.fillRect(0,0,1024,288);g.fillStyle=ink;
    g.font='bold 24px monospace';g.fillText(blue?'LECTURE  /  3R':yellow?'LIGNE A  /  MATIÈRE':'LIGNE B  /  RETOUR',34,42);
    g.fillRect(34,58,957,3);g.font='italic 900 119px PackDisplay';g.fillText(yellow?'BAC JAUNE':blue?'TRI OPTIQUE':'RÉEMPLOI',28,187,910);
    g.fillStyle=yellow?'#243627':blue?'#11346c':'#09553c';g.fillRect(0,213,1024,75);g.fillStyle='#f2f2df';
    g.font='bold 28px monospace';g.fillText(yellow?'01  /  05  /  06':blue?'TOUTES FACTIONS':'02  /  03  /  04',34,259);
    for(let j=0;j<3;j++){const x=902+j*29;g.beginPath();g.moveTo(x,232);g.lineTo(x+15,232);g.lineTo(x+4,257);g.lineTo(x-11,257);g.fill();}
    const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
    const mat=new THREE.MeshStandardMaterial({map,roughness:.48,metalness:.07,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.13});prints.set(sp.kind,mat);return mat;
  }
  return (sp:SortingPortalSpec,paint:THREE.Material)=>{
    const {x,z,width:w,height:h,yBase:y}=sp,outer=w/2+.415,inner=w/2-.355,crown=h+2.38,clear=h-.145;
    const shape=new THREE.Shape().moveTo(-outer,0).lineTo(-outer,crown-.55).lineTo(-outer+.55,crown).lineTo(outer-.55,crown).lineTo(outer,crown-.55).lineTo(outer,0).lineTo(inner,0).lineTo(inner,clear-.21).lineTo(inner-.21,clear).lineTo(-inner+.21,clear).lineTo(-inner,clear-.21).lineTo(-inner,0).closePath();
    const shroud=new THREE.ExtrudeGeometry(shape,{depth:2.34,bevelEnabled:true,bevelThickness:.038,bevelSize:.035,bevelSegments:2,curveSegments:1});
    emit(shroud,paint,[x,y+.015,z-1.67]);
    for(const s of [-1,1]){const xx=x+s*w/2;
      box(emit,m.structure,[.70,h*.53,2.46],[xx,y+h*.265,z-.49],.07);
      box(emit,m.alloy,[.69,.16,2.48],[xx,y+h*.53,z-.49],.035);
      box(emit,m.rubber,[.55,1.36,.13],[xx,y+1.29,z+.79],.055);
      for(let j=0;j<4;j++)box(emit,m.alloy,[.37,.052,.08],[xx,y+1+j*.17,z+.886]);
      // Split sleeve at the post datum, weather lip and recessed reader.
      box(emit,m.cladding,[.61,.55,2.38],[xx,y+h*.66,z-.51],.055);
      box(emit,m.rubber,[.49,.27,.14],[xx,y+h*.66,z+.715],.041);
      box(emit,m.glass,[.34,.15,.071],[xx,y+h*.66,z+.798],.031);
      box(emit,m.structure,[.53,.63,.14],[xx,y+h-.76,z+.73],.052);
      box(emit,lamp,[.11,.43,.06],[xx,y+h-.76,z+.827],.024);
    }
    box(emit,m.structure,[w-.04,2.12,.23],[x,y+h+1.03,z+.73],.09);
    emit(new THREE.PlaneGeometry(w-.30,1.93),print(sp),[x,y+h+1.03,z+.853],false,true);
    emit(new THREE.PlaneGeometry(w-.30,1.93).rotateY(Math.PI),print(sp),[x,y+h+1.03,z-1.723],false,true);
    // Machined scan cassette and its optical diffuser remain overhead.
    box(emit,m.structure,[w*.59,.29,1.31],[x,y+clear-.085,z-.62],.09);
    box(emit,lamp,[w*.49,.07,.28],[x,y+clear-.24,z-.31],.025);
    if(z===-286){for(const s of [-1,1]){
      // Reflector trough seated in the lip, opal nose visible from approach.
      box(emit,m.structure,[w*.37,.205,.68],[x+s*w*.227,y+clear-.085,z+.25],.067);
      box(emit,m.alloy,[w*.352,.12,.59],[x+s*w*.227,y+clear-.191,z+.27],.038);
      box(emit,lamp,[w*.322,.077,.36],[x+s*w*.227,y+clear-.263,z+.35],.032);}}
    for(const s of [-1,1])box(emit,m.alloy,[.39,.23,2.16],[x+s*w*.40,y+crown+.10,z-.49],.04);
  };
}
