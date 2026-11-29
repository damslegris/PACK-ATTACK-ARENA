import * as THREE from 'three';

/** Dedicated, cheap portrait stage; never added to the racing world. The
 * dome is deliberately independent of sun/fog so a blue race horizon cannot
 * leak into the studio. All fittings belong to this one reusable object. */
export function makeInspectionBay() {
  const group=new THREE.Group();group.name='Parc fermé / plateau photo';group.position.set(0,0,6);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(26,32,16),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,uniforms:{base:{value:new THREE.Color(0x111c17)},wash:{value:new THREE.Color(0x475f4c)}},
    vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 v;uniform vec3 base;uniform vec3 wash;void main(){vec3 n=normalize(v);float pool=exp(-4.*abs(n.y+.04)-1.2*abs(n.x));gl_FragColor=vec4(mix(base,wash,pool),1.);
    #include <colorspace_fragment>
    }`,
  }));sky.renderOrder=-2;group.add(sky);
  const floorCanvas=document.createElement('canvas');floorCanvas.width=floorCanvas.height=256;const grid=floorCanvas.getContext('2d')!;
  grid.fillStyle='#29382d';grid.fillRect(0,0,256,256);grid.strokeStyle='#334538';grid.lineWidth=1;
  for(let k=0;k<256;k+=32){grid.beginPath();grid.moveTo(k,0);grid.lineTo(k,256);grid.moveTo(0,k);grid.lineTo(256,k);grid.stroke();}
  grid.fillStyle='#657262';grid.fillRect(123,127,11,1);grid.fillRect(128,122,1,11);
  const floorTex=new THREE.CanvasTexture(floorCanvas);floorTex.colorSpace=THREE.SRGBColorSpace;floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping;floorTex.repeat.set(42,42);floorTex.anisotropy=8;
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(55,55).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:floorTex,roughness:.82,metalness:.08}));floor.position.y=-.06;floor.receiveShadow=true;group.add(floor);
  const metal=new THREE.MeshStandardMaterial({color:0x88928b,roughness:.28,metalness:.83}),rubber=new THREE.MeshStandardMaterial({color:0x232b27,roughness:.75});
  const marker=new THREE.MeshStandardMaterial({color:0xffce32,roughness:.46,metalness:.12});
  function drum(y:number,r:number,lower:number,h:number,m:THREE.Material){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,lower,h,80),m);o.position.y=y;o.receiveShadow=true;o.castShadow=true;group.add(o);}
  drum(.027,.94,.99,.15,rubber);drum(.109,.92,.94,.032,metal);drum(.154,.899,.923,.062,marker);drum(.220,.868,.9,.102,rubber);drum(.276,.857,.867,.012,metal);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=768;const d=canvas.getContext('2d')!;d.translate(384,384);d.fillStyle='#45564a';d.fillRect(-384,-384,768,768);
  for(const [r,col] of [[356,'#c2cabc'],[310,'#7c8d7b'],[265,'#677a69']] as const){d.beginPath();d.arc(0,0,r,0,Math.PI*2);d.lineWidth=2;d.strokeStyle=col;d.stroke();}
  for(let i=0;i<120;i++){d.save();d.rotate(i/120*Math.PI*2);d.fillStyle=i%10?'#9da99a':'#ffcf33';d.fillRect(-1,-356,i%10?2:5,i%10?9:21);d.restore();}
  const shade=d.createRadialGradient(0,0,75,0,0,240);shade.addColorStop(0,'#15261c');shade.addColorStop(1,'#45564a00');d.fillStyle=shade;d.fillRect(-245,-245,490,490);
  const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const face=new THREE.Mesh(new THREE.CircleGeometry(.856,80).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:tex,roughness:.58,metalness:.27}));face.position.y=.283;face.receiveShadow=true;group.add(face);
  return group;
}
