// Index-only visual LODs. No new glTF, skin, texture or duplicated vertex data.
// Build-time only; the player reads the tables with ordinary TypedArrays.
import {readFile,writeFile} from 'node:fs/promises';
import {MeshoptSimplifier as s} from 'meshoptimizer/simplifier';
await s.ready;
const entries={},parts=[];let bytes=0;
for(const name of ['toolroom_02','jour10/rives','start08_arch','jour10/porteurs','cyclone_cy03','baler_pc02','descent_granulator','descent_receiving_drum',...Array.from({length:6},(_,i)=>`${i===5?'jour10':'manufacture09'}/corps_0${i+1}`)]){
  const file=await readFile(new URL(`../assets/models/${name}.glb`,import.meta.url));
  const jsonEnd=20+file.readUInt32LE(12),doc=JSON.parse(file.toString('utf8',20,jsonEnd)),bin=file.subarray(jsonEnd+8);
  function attr(key,Type,components){const a=doc.accessors[key],b=doc.bufferViews[a.bufferView];if(b.byteStride&&b.byteStride!==Type.BYTES_PER_ELEMENT*components)throw Error('Unexpected interleave');return new Type(bin.buffer,bin.byteOffset+(b.byteOffset??0)+(a.byteOffset??0),a.count*components);}
  let total=0,saved=0;
  for(const [mesh,m] of doc.meshes.entries())for(const [prim,p] of m.primitives.entries()){
    const a=doc.accessors[p.indices],idx=attr(p.indices,a.componentType===5123?Uint16Array:Uint32Array,1),pos=attr(p.attributes.POSITION,Float32Array,3);
    total+=idx.length;if(idx.length<270)continue;
    const verts=pos.length/3,norm=attr(p.attributes.NORMAL,Float32Array,3),uv=p.attributes.TEXCOORD_0==null?null:attr(p.attributes.TEXCOORD_0,Float32Array,2);
    const appearance=new Float32Array(verts*5);for(let i=0;i<verts;i++){for(let k=0;k<3;k++)appearance[i*5+k]=norm[i*3+k];if(uv){appearance[i*5+3]=uv[i*2];appearance[i*5+4]=uv[i*2+1];}}
    const hero=name.includes('corps_');const [reduced]=s.simplifyWithAttributes(new Uint32Array(idx),pos,3,appearance,5,[.09,.09,.09,.075,.075],null,3*Math.floor(idx.length*(hero?.16:.095)/3),hero?.008:.018,['Permissive','Prune']);
    if(reduced.length>idx.length*.85)continue;
    const wide=pos.length/3>=65536;const arr=wide?reduced:new Uint16Array(reduced);
    entries[`${name.split('/').pop()}:${mesh}:${prim}`]=[bytes,arr.length,wide?4:2];const part=Buffer.from(arr.buffer,arr.byteOffset,arr.byteLength);parts.push(part);bytes+=part.byteLength;
    if(bytes%4){parts.push(Buffer.alloc(4-bytes%4));bytes+=4-bytes%4;}saved+=idx.length-reduced.length;
  }
  console.log(name,total/3,'→',(total-saved)/3,'triangles');
}
const json=Buffer.from(JSON.stringify(entries)),header=Buffer.alloc(8+Math.ceil(json.length/4)*4,32);header.write('PLOD');header.writeUInt32LE(header.length,4);json.copy(header,8);
await writeFile(new URL('../assets/art/plant/field-indices.bin',import.meta.url),Buffer.concat([header,...parts]));
