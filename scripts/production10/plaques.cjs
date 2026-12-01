// Mounting audit: sample the face of every printed transfer and gate cassette,
// not just its centre. A 1.6 m normal sightline detects a brow piercing
// typography; it is NOT a claim that another racer never occludes a sign.
const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 360 },
  async ({ p, run, save, errors }) => {
    const g = await require("esbuild").build({
      stdin: {
        contents: `export {Raycaster,Vector3,Matrix3} from 'three';export {nearestCoursePoint} from './src/config/courseSpace';`,
        resolveDir: process.cwd(),
      },
      bundle: true,
      format: "iife",
      globalName: "Audit",
      write: false,
    });
    await p.addScriptTag({ content: g.outputFiles[0].text });
    await run(
      "e.setQuality('MEDIUM');m.startInspection();const subject=m.getPlayerState();w.update(1.27,0,c.position,subject.collectedTokens,subject.z,true)",
    );
    const rows =
      await run(`(()=>{w.root.updateWorldMatrix(true,true);const visible=[],skins=[],vec=()=>new Audit.Vector3();w.root.traverseVisible(o=>{if(o.isMesh){visible.push(o);const tx=o.material?.map,img=tx?.image;if(tx?.isCanvasTexture&&((img.width===768&&img.height===192)||(img.width===1024&&img.height===288)))skins.push(o)}});const result=[],ray=new Audit.Raycaster(),pt=vec(),pos=vec();
for(const o of skins){const a=o.geometry.attributes,verts=a.position,n=a.normal,uv=a.uv;if(!uv||verts.count%6)continue;
 for(let j=0;j<verts.count;j+=6){const h=vec().fromBufferAttribute(n,j).applyNormalMatrix(new Audit.Matrix3().getNormalMatrix(o.matrixWorld));if(Math.abs(h.y)>.8)continue;const corners={};for(let i=j;i<j+6;i++)corners[Math.round(uv.getX(i))+','+Math.round(uv.getY(i))]=vec().fromBufferAttribute(verts,i).applyMatrix4(o.matrixWorld);if(!corners['0,0']||!corners['1,0']||!corners['0,1'])continue;const orig=corners['0,0'],dx=corners['1,0'].sub(orig),dy=corners['0,1'].sub(orig);if(dx.length()<3||dy.length()<1)continue;const middle=orig.clone().addScaledVector(dx,.5).addScaledVector(dy,.5),s=Audit.nearestCoursePoint(middle.x,middle.z),hit=[];let checks=0;
 for(const u of [.12,.31,.51,.73,.89])for(const v of [.21,.50,.79]){pt.copy(orig).addScaledVector(dx,u).addScaledVector(dy,v);pos.copy(pt).addScaledVector(h,1.6);ray.set(pos,h.clone().negate());ray.near=.001;ray.far=1.5995;const x=ray.intersectObjects(visible,false).find(y=>y.object!==o);if(x)hit.push([u,v,x.object.name||x.object.material?.name,+x.distance.toFixed(3)]);checks++;}result.push({z:+s.z.toFixed(2),x:+s.x.toFixed(2),from:middle.toArray(),checks,hit});}}
return result})()`);
    await save("plaques", { build: await run("build"), rows, errors });
    assert.equal(
      rows.length,
      26,
      "12 transfer signs + both faces of 7 gate cassettes",
    );
    assert(
      rows.every((r) => r.hit.every((h) => 1.6 - h[3] > 0.25)),
      "A frame penetrates a cassette or its immediate 25 cm reading plane",
    );
    assert.deepEqual(errors, []);
    console.log(
      rows.length,
      "faces;",
      rows.reduce((n, v) => n + v.hit.length, 0),
      "interceptions",
    );
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
