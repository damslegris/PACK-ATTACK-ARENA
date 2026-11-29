import * as T from 'three';
import { DECK_SEGMENTS, deckCenterAt } from '../../config/courseData';
import { crossRoll } from '../../config/shiftWorks';
import { courseFrame } from '../../config/courseSpace';
import { C, Jig } from './Fabrication';

/** One instanced draw per engaged bed. Rotary witness marks turn WITH the
 * driven barrels; the ascent has real flights returning below the apron.
 * Signed m/s comes from physics. Load visible instances only near the camera. */
export function installDrives(root:T.Group,finish:T.Material){
  const drives:Array<{mid:number;range:number;mesh:T.InstancedMesh;pose:(t:number)=>void}>=[];
  const rot=new T.Quaternion(),yaw=new T.Quaternion(),tilt=new T.Quaternion(),spin=new T.Quaternion(),axisX=new T.Vector3(1,0,0),axisY=new T.Vector3(0,1,0),axisZ=new T.Vector3(0,0,1),one=new T.Vector3(1,1,1),pos=new T.Vector3(),mat=new T.Matrix4();
  for(const d of DECK_SEGMENTS){const vz=d.conveyorVelZ||0,vx=d.conveyorVelX||0;if(d.driveKey||!vz&&!vx||d.section===6&&d.id.includes('_belt_'))continue;
    const mail=d.id.includes('_mail_');
    const chain=d.section===7||d.section===8&&!mail,roller=mail||(d.section===3&&!d.id.includes('short'))||(d.id==='s5_belt_C'||(d.section===5&&!d.id.includes('_belt_')&&!d.id.startsWith('s5_table_')))||d.id.startsWith('s6_return')||d.id.includes('s9_side')||!!vx;
    if(!chain&&!roller)continue;const len=d.zStart-d.zEnd,w=d.width,pitch=Math.atan2(d.yEnd-d.yStart,len),mid=(d.zStart+d.zEnd)/2;
    const lateral=!!vx,n=chain?Math.max(1,Math.round(2*len/2.74)):lateral?Math.ceil(w/.48):Math.ceil(len/.42),rows=lateral?Math.ceil(len/3.2):1;
    const step=lateral?(w-.30)/n:len/n,r=step*.46,j=new Jig();
    if(chain){ // Tungsten-tipped flight, only 22 mm above the tangent.
      j.box(0,0,0,w*.79,.032,.071,C.iron);for(const side of [-1,1])j.box(side*w*.356,.009,0,.27,.025,.085,C.gold);
    }else{const span=lateral?len/rows:w;
      for(const k of [-.30,.32]){const x=k*span,r1=r+.004;
        // Two patches of different angular length make the reverse line legible.
        for(let l=0;l<2;l++){const a=l*.32,b=a+.32;const pt=(along:number,ang:number):[number,number,number]=>lateral?[r1*Math.sin(ang),r1*Math.cos(ang),along]:[along,r1*Math.cos(ang),r1*Math.sin(ang)];
          const corners=[pt(x,a),pt(x+.19,a),pt(x+.19,b),pt(x,b)] as const;if(lateral)j.quad(...corners,k<0?C.iron:C.gold);else j.quad(corners[3],corners[2],corners[1],corners[0],k<0?C.iron:C.gold);}
      }
    }
    const mesh=new T.InstancedMesh(j.finish(finish,'Empreintes').geometry,finish,n*rows);mesh.name='Entraînement • '+d.id;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.castShadow=false;mesh.receiveShadow=true;root.add(mesh);
    // Roller centres and course tangents do not move. Cache the installation
    // once; only shaft rotation changes per frame. Flights still circulate.
    const centres:T.Vector3[]=[],tangents:T.Quaternion[]=[];
    const pose=(t:number)=>{const travel=d.crossDrive?crossRoll(d.crossDrive,t).distance:t*vx;
      for(let row=0;row<rows;row++)for(let i=0;i<n;i++){
      let s:number,x:number,y:number;if(chain){let u=((i+.5)/n*2*len-t*vz)%(2*len);if(u<0)u+=2*len;s=u<len?u:2*len-u;x=d.xCenter;y=u<len?.012:-.54;}
      else{s=lateral?(row+.5)*len/rows:(i+.5)*len/n;x=d.xCenter+(lateral?-w/2+.15+(i+.5)*step:0);y=-r;}
      x+=deckCenterAt(d,d.zStart-s)-d.xCenter;
      const idx=i+row*n;if(!chain&&centres[idx]){pos.copy(centres[idx]);rot.copy(tangents[idx]);}else{const f=courseFrame(d.zStart-s),h=d.yStart+(d.yEnd-d.yStart)*s/len;pos.set(f.x+Math.cos(f.yaw)*x,h+y,f.z-Math.sin(f.yaw)*x);
      rot.copy(yaw.setFromAxisAngle(axisY,f.yaw)).multiply(tilt.setFromAxisAngle(axisX,pitch));if(!chain){centres[idx]=pos.clone();tangents[idx]=rot.clone();}}if(!chain)rot.multiply(spin.setFromAxisAngle(lateral?axisZ:axisX, (lateral?-travel:t*vz)/r+i*1.27));
      mesh.setMatrixAt(i+row*n,mat.compose(pos,rot,one));}mesh.instanceMatrix.needsUpdate=true;};
    pose(0);mesh.computeBoundingSphere();if(mesh.boundingSphere)mesh.boundingSphere.radius+=2.9;drives.push({mid,range:len/2+72,mesh,pose});
  }return (time:number,station:number,survey=false)=>{for(const d of drives){d.mesh.visible=survey||Math.abs(station-d.mid)<d.range;if(d.mesh.visible)d.pose(time);}};
}
