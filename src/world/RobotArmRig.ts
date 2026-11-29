import * as T from 'three';
import type { RobotArmObstacleSpec } from '../config/courseData';
import { courseFrame } from '../config/courseSpace';
import { getRobotArmClawWorld } from '../physics/ArenaPhysics';
import { part } from './mill/Fabrication';
import type { Stockroom } from './mill/Stock';
const rod=new T.CylinderGeometry(.082,.082,1,14),sleeve=new T.CylinderGeometry(.149,.16,1,18);
const steel=new T.MeshStandardMaterial({color:0xc6d1cf,roughness:.24,metalness:.89});
const coat=new T.MeshStandardMaterial({color:0x26564c,roughness:.35,metalness:.31});

/** All rotations are solved from the physical jaw target (including the
 * course bend), never from an unrelated animation clip. Dry pickers have a
 * vacuum manifold and twin spars; clamp loaders have an open parallel jaw. */
export function assembleRobotArm(library:T.Object3D,spec:RobotArmObstacleSpec,stock:Stockroom,vacuum:boolean,size=1){
  const arm=new T.Group();arm.name='Manipulateur '+spec.id;arm.position.set(spec.xBase,spec.yBase,spec.zBase);arm.scale.setScalar(size);
  const attach=(parent:T.Object3D,key:string,x=0,y=0,z=0)=>{const o=part(library,key);o.position.set(x,y,z);parent.add(o);return o;};
  arm.add(part(library,'Base_TR'));const turret=attach(arm,'Turret_TR',0,.92);
  const shoulder=attach(turret,vacuum?'Lift_V':'Lift_G',0,1.22),l1=vacuum?2.94:3.18,l2=vacuum?2.64:2.48;
  const elbow=attach(shoulder,vacuum?'Reach_V':'Reach_G',0,l1),wrist=attach(elbow,'Coupler',0,0,l2);
  attach(wrist,vacuum?'Vacuum_tool':'Parallel_tool');const fingers=vacuum?[]:[attach(wrist,'Finger_L',-.33,-.58),attach(wrist,'Finger_R',.33,-.58)];
  const carrying=spec.id==='rob_s5_3';if(carrying){const parcel=stock(2,.82,.53,.71);parcel.position.y=-1.26;wrist.add(parcel);}
  const shell=new T.Mesh(sleeve,coat),piston=new T.Mesh(rod,steel);shell.castShadow=piston.castShadow=true;turret.add(shell,piston);
  const stud=new T.Vector3(.50,.32,.48),eye=new T.Vector3(),delta=new T.Vector3(),up=new T.Vector3(0,1,0);
  const f=courseFrame(spec.zBase),c=Math.cos(f.yaw),s=Math.sin(f.yaw);
  return {arm,wrist,spec,size,pose(time:number){const q=getRobotArmClawWorld(spec,time),p=courseFrame(q.clawZ);
    const dx=p.x+Math.cos(p.yaw)*q.clawX-(f.x+c*spec.xBase),dz=p.z-Math.sin(p.yaw)*q.clawX-(f.z-s*spec.xBase);
    turret.rotation.y=Math.atan2(dx*c-dz*s,dx*s+dz*c);
    const forward=Math.hypot(dx,dz)/size,rise=(q.clawY-spec.yBase)/size+1.0-2.14,len=Math.hypot(forward,rise);
    const a=Math.atan2(forward,rise)-Math.acos(T.MathUtils.clamp((l1*l1+len*len-l2*l2)/(2*l1*len),-1,1));
    shoulder.rotation.x=a;elbow.rotation.x=Math.atan2(forward-l1*Math.sin(a),rise-l1*Math.cos(a))-a-Math.PI/2;wrist.rotation.x=-a-elbow.rotation.x;
    eye.set(.50,1.62,.16).applyEuler(shoulder.rotation).add(shoulder.position);delta.subVectors(eye,stud);const extent=delta.length();delta.multiplyScalar(1/extent);
    shell.position.copy(stud).addScaledVector(delta,extent*.29);shell.scale.y=extent*.58;shell.quaternion.setFromUnitVectors(up,delta);
    piston.position.copy(stud).addScaledVector(delta,extent*.77);piston.scale.y=extent*.46;piston.quaternion.copy(shell.quaternion);
    fingers.forEach((finger,i)=>{finger.position.x=(i?1:-1)*(.22+.16*q.dip);});
  }};
}
