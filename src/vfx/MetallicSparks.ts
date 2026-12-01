import * as THREE from 'three';
import { coursePoint } from '../config/courseSpace';

/** Hot pinpricks of light and tapered foil shavings. One material, one draw,
 * fixed storage across races. The velocity is projected into the view plane
 * rather than drawing square particles across the player's printed label. */
export class MetallicSparks {
  private readonly count=384;
  private cursor=0;
  private readonly positions=new Float32Array(this.count*3);
  private readonly velocities=new Float32Array(this.count*3);
  private readonly colors=new Float32Array(this.count*3);
  private readonly ages=new Float32Array(this.count);
  private readonly pos=new THREE.InstancedBufferAttribute(this.positions,3).setUsage(THREE.DynamicDrawUsage);
  private readonly vel=new THREE.InstancedBufferAttribute(this.velocities,3).setUsage(THREE.DynamicDrawUsage);
  private readonly rgb=new THREE.InstancedBufferAttribute(this.colors,3).setUsage(THREE.DynamicDrawUsage);
  private readonly age=new THREE.InstancedBufferAttribute(this.ages,1).setUsage(THREE.DynamicDrawUsage);
  private readonly p=new THREE.Vector3();
  private readonly tint=new THREE.Color();
  private readonly mesh:THREE.Mesh;
  constructor(scene:THREE.Scene) {
    const geo=new THREE.InstancedBufferGeometry(),quad=new THREE.PlaneGeometry(1,1);
    geo.setAttribute('position',quad.attributes.position);geo.setAttribute('uv',quad.attributes.uv);geo.setIndex(quad.index);
    geo.setAttribute('origin',this.pos);geo.setAttribute('velocity',this.vel);geo.setAttribute('tint',this.rgb);geo.setAttribute('remaining',this.age);geo.instanceCount=this.count;
    const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
      vertexShader:`attribute vec3 origin,velocity,tint;attribute float remaining;varying vec2 coord;varying vec3 hue;varying float gain;
      void main(){coord=uv;hue=tint;gain=smoothstep(0.,.24,remaining);if(remaining<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}
      vec4 v=viewMatrix*vec4(origin,1.);vec2 travel=(viewMatrix*vec4(velocity,0.)).xy*.032;
      vec2 ortho=normalize(vec2(-travel.y+.00001,travel.x));v.xy+=travel*(uv.y-1.)+ortho*(uv.x-.5)*.065*(.4+.6*gain);gl_Position=projectionMatrix*v;}`,
      fragmentShader:`varying vec2 coord;varying vec3 hue;varying float gain;void main(){float d=abs(coord.x-.5)*2.;float core=exp(-8.*d*d);float tip=smoothstep(0.,.7,coord.y)*(1.-smoothstep(.91,1.,coord.y));gl_FragColor=vec4(mix(hue,vec3(1.,.94,.68),core*.58),gain*tip*(.75*core+.25*exp(-3.*d)));
      #include <colorspace_fragment>
      }`});
    this.mesh=new THREE.Mesh(geo,material);this.mesh.frustumCulled=false;this.mesh.visible=false;scene.add(this.mesh);
  }
  burst(x:number,y:number,z:number,color:number,n:number,speed:number){
    coursePoint(this.p,x,y+.18,z);this.tint.setHex(color);this.mesh.visible=true;
    for(let j=0;j<n;j++){const i=this.cursor,k=i*3;this.cursor=(i+1)%this.count;
      const angle=(j+Math.random()*.55)/n*Math.PI*2,force=speed*(.55+Math.random()*.65);
      this.positions[k]=this.p.x+.11*Math.cos(angle);this.positions[k+1]=this.p.y;this.positions[k+2]=this.p.z+.11*Math.sin(angle);
      this.velocities[k]=Math.cos(angle)*force;this.velocities[k+1]=1.4+Math.random()*3.6;this.velocities[k+2]=Math.sin(angle)*force;
      this.tint.toArray(this.colors,k);this.ages[i]=.28+Math.random()*.23;}
    this.pos.needsUpdate=this.vel.needsUpdate=this.rgb.needsUpdate=this.age.needsUpdate=true;
  }
  update(dt:number){if(!this.mesh.visible)return;let any=false;for(let i=0;i<this.count;i++){
    if(this.ages[i]<=0)continue;this.ages[i]-=dt;any ||= this.ages[i]>0;
    const k=i*3;this.velocities[k+1]-=dt*12;for(let j=0;j<3;j++)this.positions[k+j]+=dt*this.velocities[k+j];}
    this.mesh.visible=any;this.pos.needsUpdate=this.vel.needsUpdate=this.age.needsUpdate=true;
  }
  clear(){this.ages.fill(0);this.age.needsUpdate=true;this.mesh.visible=false;}
}
