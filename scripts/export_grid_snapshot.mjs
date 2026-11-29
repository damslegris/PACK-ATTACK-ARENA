import assert from 'node:assert/strict';
import { open } from 'node:fs/promises';
import { join } from 'node:path';
import { build } from 'esbuild';

const browserSource = `
import { Box3, BufferAttribute, BufferGeometry, Scene } from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// Preserve the near industrial skyline and the first 220 m of circuit.
// Trim only distant triangles from the course-wide, single-material batches.
const south = -220;
function keepNearGeometry(mesh) {
  const geometry = mesh.geometry;
  const pos = geometry.getAttribute('position');
  const index = geometry.getIndex();
  const e = mesh.matrixWorld.elements;
  const worldZ = i => e[2]*pos.getX(i) + e[6]*pos.getY(i) + e[10]*pos.getZ(i) + e[14];
  const count = index?.count ?? pos.count;
  const rows = [];
  for (let i = 0; i < count; i += 3) {
    const a = index?.getX(i) ?? i;
    const b = index?.getX(i+1) ?? i+1;
    const c = index?.getX(i+2) ?? i+2;
    if (Math.max(worldZ(a), worldZ(b), worldZ(c)) >= south) rows.push(a,b,c);
  }
  if (rows.length === count) return geometry;
  if (!rows.length) return null;
  const subset = new BufferGeometry();
  for (const [name, attribute] of Object.entries(geometry.attributes)) {
    const itemSize = attribute.itemSize;
    const values = new attribute.array.constructor(rows.length * itemSize);
    for (let i = 0; i < rows.length; i++) {
      for (let k = 0; k < itemSize; k++) values[i * itemSize + k] = attribute.getComponent(rows[i], k);
    }
    subset.setAttribute(name,new BufferAttribute(values,itemSize,attribute.normalized));
  }
  return subset;
}

window.exportGridSnapshot = async () => {
  const {engine,manager} = window.__PACK_ATTACK__;
  const {scene,camera,sunLight,rimLight,hemiLight} = engine;
  scene.updateMatrixWorld(true);
  engine.camera.updateMatrixWorld();
  const snapshot = new Scene();
  const ignored = new Set([manager.world.skyDome,
    ...manager.racerEntities.flatMap(entity => [entity.shadowMesh,entity.playerRing])]);
  const boxes = new Box3();
  let tris = 0;
  let meshes = 0;
  scene.traverseVisible(mesh => {
    if (!mesh.isMesh || ignored.has(mesh)) return;
    mesh.geometry.computeBoundingBox();
    boxes.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
    if (boxes.max.z < south) return;
    const geometry = boxes.min.z < south && !Array.isArray(mesh.material) &&
      !mesh.isInstancedMesh && !mesh.geometry.getAttribute('color') ?
      keepNearGeometry(mesh) : mesh.geometry;
    if (!geometry) return;
    const copy = mesh.clone(false);
    copy.geometry = geometry;
    for (const racer of manager.racerEntities) {
      let ancestor = mesh;
      while (ancestor && ancestor !== racer.root) ancestor = ancestor.parent;
      if (ancestor) {
        copy.name = 'Racer ' + (racer.state.index+1) + ' ' +
          racer.state.faction.slug + ' · ' + (mesh.name || 'body');
        break;
      }
    }
    copy.matrix.copy(mesh.matrixWorld);
    copy.matrixAutoUpdate = false;
    snapshot.add(copy);
    meshes++;
    tris += (geometry.index?.count ?? geometry.attributes.position.count)/3;
  });
  const light = v => ({
    position:v.position.toArray(), color:v.color.toArray(), intensity:v.intensity,
    target:v.target?.position.toArray(), groundColor:v.groundColor?.toArray(),
  });
  const description = {
    commit: '002e5f9', frame: 'countdown / seed 2026 / step 1/60', time:manager.raceTime,
    dimensions:[1920,1080], fov:camera.fov, cameraWorld:camera.matrixWorld.toArray(),
    cameraProjection:camera.projectionMatrix.toArray(), clip:[camera.near,camera.far],
    racers: manager.racerEntities.map(({state})=>({
      index:state.index, player:state.isPlayer, faction:state.faction.slug,
      skin:state.skinIndex, accessory:state.accessoryIndex, position:[state.x,state.y,state.z],
      facingYaw:state.facingYaw,
    })),
    lights:{sun:light(sunLight), rim:light(rimLight), hemi:light(hemiLight), practical:light(engine.practical)},
    environmentIntensity:scene.environmentIntensity, exposure:engine.renderer.toneMappingExposure,
    fog: {color:scene.fog.color.toArray(),density:scene.fog.density}, clipSouth:south, meshes, tris,
  };
  window.gridSnapshotBinary = new Uint8Array(await new GLTFExporter().parseAsync(snapshot,{
    binary:true, onlyVisible:true, maxTextureSize:4096,
  }));
  return {description,byteLength:window.gridSnapshotBinary.length};
};
`;

export default async function capture({evaluate,errors,mkdir,shot,writeFile,outputDir}) {
  await mkdir(outputDir,{recursive:true});
  const {outputFiles} = await build({
    stdin:{contents:browserSource,resolveDir:process.cwd()}, bundle:true,write:false,
    platform:'browser',format:'iife',target:'es2022',
  });
  await evaluate(outputFiles[0].text);
  const pose = await evaluate(`(() => {
    const {engine,manager} = __PACK_ATTACK__;
    manager.startRace(2026);
    manager.updateFrame(1/60);
    manager.phase='PAUSED';
    document.querySelector('.hud-root').style.visibility='hidden';
    return {racers:manager.racers.length, aspect:engine.camera.aspect};
  })()`);
  assert.equal(pose.racers,12);
  assert.equal(pose.aspect,16/9);
  await shot(join(outputDir,'three-baseline.png'));
  const {description,byteLength} = await evaluate('window.exportGridSnapshot()');
  assert.equal(description.racers.length,12);
  assert(byteLength > 1024);
  const file = await open(join(outputDir,'baseline-scene.glb'),'w');
  try {
    const chunkSize = 1024*1024;
    for(let start=0;start<byteLength;start+=chunkSize) {
      const encoded = await evaluate(`(()=> {
        const bytes=gridSnapshotBinary.subarray(${start},${start+chunkSize});
        let text='';
        for(let i=0;i<bytes.length;i+=8192) text+=String.fromCharCode(...bytes.subarray(i,i+8192));
        return btoa(text);
      })()`);
      await file.writeFile(Buffer.from(encoded,'base64'));
    }
  } finally {
    await file.close();
  }
  await writeFile(join(outputDir,'baseline-scene.json'),JSON.stringify(description,null,2)+'\n');
  if(errors.length) throw new Error(errors.join('\n'));
  console.log(JSON.stringify({byteLength,meshes:description.meshes,triangles:description.tris}));
}
