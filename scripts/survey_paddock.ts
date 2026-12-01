// Browser QA only. Inspect actual installed meshes, including culled scenery.
// This is a finite visual clearance sample, not a replacement collision model.
import { Box3, Matrix4, Raycaster, Vector3 } from 'three';
import { CHECKPOINTS, COURSE_SECTIONS, DECK_SEGMENTS, deckCenterAt, MOVING_PLATFORMS, SORTING_PORTALS } from '../src/config/courseData';
import { courseFrame, coursePoint } from '../src/config/courseSpace';

export function surveyPaddock(manager:any) {
  const root=manager.world.root;root.updateWorldMatrix(true,true);
  const works:any[]=[], leaves:any[]=[];
  for(const g of root.children){
    const isBaler=g.children.some((o:any)=>o.name.includes('PC02'));
    if(!isBaler&&!/^(Raccord03|Usine02|Campus02|Mobile02|Flux hors piste|Manipulateur cell|Halle |Transport aérien|Collecteur segmenté|Batterie de lavage|Réserve matières|Voie de retour|Accès service)/.test(g.name))continue;
    const label=isBaler?'Presse PC02':g.name, inverse=new Matrix4().copy(g.matrixWorld).invert(),local=new Box3();
    g.traverse((m:any)=>{if(!m.isMesh)return;
      m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;
      leaves.push({m,label,b:b.clone().applyMatrix4(m.matrixWorld)});
      local.union(b.clone().applyMatrix4(new Matrix4().multiplyMatrices(inverse,m.matrixWorld)));});
    const outline=[[local.min.x,local.min.z],[local.max.x,local.min.z],[local.max.x,local.max.z],[local.min.x,local.max.z]].map(([x,z])=>{
      const p=new Vector3(x,0,z).applyMatrix4(g.matrixWorld);return [Math.round(p.x*10)/10,Math.round(p.z*10)/10]});
    works.push({name:label,outline});
  }
  const samples=[...DECK_SEGMENTS];
  for(const p of MOVING_PLATFORMS){for(const direction of [-1,0,1]){
    const x=p.xBase+(p.moveAxis==='x'?direction*p.amplitude:0),y=p.yBase+(p.moveAxis==='y'?direction*p.amplitude:0);
    samples.push({id:p.id,section:0,xCenter:x,width:p.width,zStart:p.zStart,zEnd:p.zEnd,yStart:y,yEnd:y,surface:'industrial'} as any);}}
  const caster=new Raycaster(),a=new Vector3(),b=new Vector3(),delta=new Vector3(),bounds=new Box3();let crossSections=0,lines=0,hits=0;
  const spotHits:any[]=[];
  for(const deck of samples){const steps=Math.max(1,Math.ceil((deck.zStart-deck.zEnd)/1.5));
    for(let j=0;j<=steps;j++){const s=j/steps,z=deck.zStart+s*(deck.zEnd-deck.zStart),floor=deck.yStart+s*(deck.yEnd-deck.yStart);crossSections++;
      for(const h of [.35,1.4,2.6,4]){lines++;const half=deck.width*.5-.35;coursePoint(a,deckCenterAt(deck,z)-half,floor+h,z);coursePoint(b,deckCenterAt(deck,z)+half,floor+h,z);
        bounds.min.copy(a).min(b);bounds.max.copy(a).max(b);delta.copy(b).sub(a);caster.far=delta.length();delta.normalize();caster.set(a,delta);
        for(const l of leaves){if(!bounds.intersectsBox(l.b))continue;if(!caster.intersectObject(l.m,false).length)continue;hits++;
          if(spotHits.length<20)spotHits.push({deck:deck.id,station:z,height:h,works:l.label});}
      }}
  }
  const trace=[];for(let z=13;z>=-1383;z-=3){const f=courseFrame(z);trace.push([+f.x.toFixed(1),+f.z.toFixed(1)]);}
  const pin=(x:number,z:number)=>{const p=coursePoint(new Vector3(),x,0,z);return [+p.x.toFixed(1),+p.z.toFixed(1)]};
  return {method:'Cross-track rays every ≤1.5 m, deck trimmed by 0.35 m per edge. At +0.35, 1.4, 2.6, 4 m. Includes moving platform min/centre/max poses. New off-course scenery only, excluding intended gates and obstacles.',crossSections,lines,hits,spotHits,
    footprints:works,trace,sections:COURSE_SECTIONS.map(s=>({name:s.name,id:s.id,at:pin(0,s.zStart)})),checkpoints:CHECKPOINTS.map(c=>pin(0,c.zTrigger)),gates:SORTING_PORTALS.map(g=>({type:g.kind,at:pin(g.x,g.z)}))};
}
