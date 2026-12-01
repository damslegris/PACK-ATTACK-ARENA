// QA bundle only, not imported into the game. Cast against INSTALLED meshes.
import {Box3,Raycaster,Vector3} from 'three';
import {coursePoint} from '../../src/config/courseSpace';
import {getMovingPlatformPose,getPusherPose,getRobotArmClawWorld} from '../../src/physics/ArenaPhysics';
export function auditMoving(m:any){const w=m.world,measured=[];let maxJawError=0,maxTransferError=0,maxTableError=0,maxRotorPhaseError=0;const p=new Vector3(),q=new Vector3(),dock=new Vector3();
  for(const rig of w.animatedRobots){let error=0;for(let i=0;i<72;i++){
    const t=i/(72*rig.spec.freq);rig.pose(t);rig.arm.updateWorldMatrix(true,true);const c=getRobotArmClawWorld(rig.spec,t);
    coursePoint(p,c.clawX,c.clawY,c.clawZ);rig.wrist.localToWorld(q.set(0,-1,0));error=Math.max(error,q.distanceTo(p));}
    measured.push({machine:rig.spec.id,samples:72,maxMetres:error});maxJawError=Math.max(maxJawError,error);}
  for(let i=0;i<36;i++){const t=i*.19;w.update(t,0,dock);for(const {mesh,spec} of w.animatedPushers){const pose=getPusherPose(spec,t);coursePoint(p,pose.x,spec.yBase+spec.height/2,spec.z);maxTransferError=Math.max(maxTransferError,p.distanceTo(mesh.position));}
    for(const {group,spec} of w.animatedPlatforms){const pose=getMovingPlatformPose(spec,t);coursePoint(p,pose.x,pose.y,(spec.zStart+spec.zEnd)/2);maxTableError=Math.max(maxTableError,p.distanceTo(group.position));}
    for(const {rotor,spec} of w.animatedSweepers)maxRotorPhaseError=Math.max(maxRotorPhaseError,Math.abs(rotor.rotation.y-t*spec.angularVel));}
  return {jaws:measured,maxJawError,maxTransferError,maxTableError,maxRotorPhaseError,moverSamples:36,counts:{transfers:w.animatedPushers.length,tables:w.animatedPlatforms.length,sweepers:w.animatedSweepers.length}};
}
export function traceChase(m:any,e:any){m.startRace(2026);m.autoPilotPlayer=true;const render=e.render,leaves:any[]=[],root=m.world.root;
  root.updateWorldMatrix(true,true);for(const o of root.children){if(!/^(Usine02|Campus02|Mobile02|Flux hors piste|Manipulateur cell|Lit |Table mobile)/.test(o.name))continue;
    const moving=/^(Mobile02|Flux hors piste|Manipulateur cell|Table mobile)/.test(o.name);o.traverse((n:any)=>{if(!n.isMesh)return;n.geometry.computeBoundingBox();leaves.push({n,moving,root:o,b:n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld)});});}
  const bounds=new Box3(),caster=new Raycaster(),aim=new Vector3(),delta=new Vector3(),hits:any[]=[],below:any[]=[];let samples=0;
  try{e.render=()=>{};for(let tick=0;tick<8000&&m.phase!=='RESULTS';tick++){
    m.updateFrame(1/60);if(tick%6!==0||m.phase!=='RACING')continue;samples++;const player=m.getPlayerState();coursePoint(aim,player.x,player.y+.75,player.z);
    delta.copy(e.camera.position).sub(aim);const len=delta.length();caster.near=.04;caster.far=len-.02;caster.set(aim,delta.normalize());bounds.min.copy(aim).min(e.camera.position);bounds.max.copy(aim).max(e.camera.position);
    for(const l of leaves){if(l.moving){if(l.root.position.distanceToSquared(aim)>70**2)continue;l.n.updateWorldMatrix(true,false);l.b.copy(l.n.geometry.boundingBox).applyMatrix4(l.n.matrixWorld);}
      if(!bounds.intersectsBox(l.b))continue;const hit=caster.intersectObject(l.n,false)[0];if(!hit)continue;const rec={z:+player.z.toFixed(2),time:+m.raceTime.toFixed(3),name:l.root.name,hitM:+hit.distance.toFixed(3)};
      if(l.root.name.startsWith('Lit ')&&!player.grounded)below.push(rec);else hits.push(rec);}
  }}finally{e.render=render;m.autoPilotPlayer=false;}
  return {seed:2026,samples,method:'10 Hz sightline, racer +0.75 m to actual chase lens. New installed floors, tables, subworks, working cells and campus, including culled meshes. Default orbit. Excludes intentional track obstacles and inherited race gates.',hits,airborneFloorIntersections:below,endPhase:m.phase};
}
export function crop(m:any,e:any,id:string){const w=m.world;let eye:[number,number,number],look:[number,number,number],t=27.8,station=-480,angle=45,world=false;
  switch(id){case '01-manipulateur':eye=[1.7,10.65,-472.5];look=[7.15,9.28,-479.8];angle=38;break;
    case '02-colis':{const {spec}=w.animatedPushers.find((p:any)=>p.spec.id==='pb_s7_3');t=58.21;const {x}=getPusherPose(spec,t);eye=[x+2.56,27.40,-918.15];look=[x,25.46,-922];angle=36;station=-922;break;}
    case '03-amortisseur':eye=[.2,2.07,-68.4];look=[4.65,.86,-71.9];angle=42;station=-72;break;
    case '04-sous-pont':eye=[5.85,1.23,-330];look=[-1.65,1.98,-343.4];angle=59;station=-338;break;
    case '05-double-lit':eye=[-5.10,13.48,-690.1];look=[-5.90,9.87,-702.5];angle=55;station=-699;break;
    case '06-quai':eye=[-5.91,5.07,-1208.6];look=[-12.62,3.67,-1214.1];angle=42;station=-1215;break;
    case '09-bac':{const {spec}=w.animatedPushers.find((p:any)=>p.spec.id==='pb_s5_1');t=28.22;const {x}=getPusherPose(spec,t);eye=[x+1.67,10.81,-461.67];look=[x,7.55,-464];angle=43;station=-464;break;}
    case '07-campus':eye=[484,75,-339];look=[340,6,-260];angle=62;world=true;station=-1010;break;
    case '08-panorama':eye=[446,45,-256];look=[372,11,-387];angle=68;world=true;station=-1002;break;
    default:throw Error('Unknown inspection view');}
  const ep=world?new Vector3(...eye):coursePoint(new Vector3(),...eye),target=world?new Vector3(...look):coursePoint(new Vector3(),...look);
  e.camera.position.copy(ep);e.camera.lookAt(target);e.camera.fov=angle;e.camera.updateProjectionMatrix();e.setDepthOfField('off');e.updateSunTarget(world?0:look[0],world?20:look[1],station);w.update(t,0,e.camera.position,undefined,station);e.render();return {id,t,eye:ep.toArray(),look:target.toArray(),station,fov:angle};
}
export function inventory(m:any,e:any){const buffers=new Set<ArrayBuffer>(),images=new Map<any,number>();e.scene.traverse((n:any)=>{if(!n.isMesh)return;
  for(const a of Object.values(n.geometry.attributes) as any[])if(a.array?.buffer)buffers.add(a.array.buffer);if(n.geometry.index)buffers.add(n.geometry.index.array.buffer);
  for(const mat of [n.material].flat())for(const tex of Object.values(mat) as any[]){if(!tex?.isTexture||tex.isRenderTargetTexture||!tex.image?.width||!tex.image?.height)continue;images.set(tex.source,tex.image.width*tex.image.height);}});
  return {currentUniqueGeometryArrayBufferBytes:[...buffers].reduce((a,b)=>a+b.byteLength,0),unique2DTextureSources:images.size,imageRGBA8BytesAtBaseLevel:[...images.values()].reduce((a,b)=>a+4*b,0),rendererCounters:{...e.renderer.info.memory},notes:'Lengths of unique CPU arrays referenced by scene meshes at one pose; approximate base-level RGBA8 for unique 2D image sources currently referenced, excludes mips, targets, cubemaps, unused LODs and driver allocations. NOT measured GPU memory.'};
}

// Branch access trial with a full, uninterrupted grid-to-fork approach. The
// controller below can steer and run; it cannot edit position or choose a y.
export function forkTrial(m:any,e:any,left:boolean){m.startRace(2026);m.autoPilotPlayer=true;const p=m.getPlayerState(),dt=1/60,render=e.render,input=m.controller.sampleInput;let min=Infinity,respawns=0;const path:any[]=[];
  try{e.render=()=>{};for(let i=0;i<6000&&p.z>-662;i++)m.updateFrame(dt);if(p.z>-662)throw Error('Did not reach the approach');m.autoPilotPlayer=false;
    m.controller.sampleInput=()=>{const x=left?(p.z>-686?-3.65:p.z>-688.8?-3.91:-6.8):.90;return {moveZ:-1,moveX:Math.max(-1,Math.min(1,(x-p.x)*.56-p.vx*.073)),jumpPressed:false,dashPressed:false,cameraYaw:0}};
    for(let i=0;i<650&&p.z>-702.2;i++){m.updateFrame(dt);respawns+=m.physics.events.filter((v:any)=>v.racerIndex===p.index&&v.kind==='RESPAWN').length;if(p.z<=-694)min=Math.min(min,p.y);if(i%6===0)path.push([p.x,p.y,p.z]);}
    const lens={x:p.x,y:p.y,z:p.z,grounded:p.grounded,time:m.raceTime,rank:p.liveRank,camera:e.camera.position.toArray()};e.render=render;e.render();
    return {left,method:'from grid on autopilot, normal steer+forward inputs from station -662; never sets position or camera',min,respawns,lens,path};
  }finally{e.render=render;m.controller.sampleInput=input;m.autoPilotPlayer=false;}}
