// Development only. Photograph the linear PMREM actually installed by the
// frozen 10, including the HDR sun, roof cutters, bounce and sky orientation.
const path = require("node:path"),
  fs = require("node:fs/promises"),
  assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 320, height: 180 },
  async ({ p, run, save, errors }) => {
    assert.equal(
      await run("build.sourceRevision"),
      "71b0f82a06524f058926e645d42b30f498d3b8e9",
    );
    const js = await require("esbuild").build({
      stdin: {
        contents: `export {WebGLRenderTarget,ShaderMaterial,OrthographicCamera,BufferGeometry,Float32BufferAttribute,Mesh,Scene} from 'three'`,
        resolveDir: process.cwd(),
      },
      format: "iife",
      globalName: "Tool",
      bundle: true,
      write: false,
      minify: true,
    });
    await p.addScriptTag({ content: js.outputFiles[0].text });
    for (const compact of [false, true]) {
      const raw = await p.evaluate((compact) => {
        const e = __PACK_ATTACK__.engine,
          r = e.renderer,
          source = e.scene.environment,
          { width: W, height: H } = source.image,
          n = 96,
          layers = 16,
          w = compact ? n : W,
          h = compact ? n * layers : H;
        const rt = new Tool.WebGLRenderTarget(w, h, { depthBuffer: false });
        const mat = new Tool.ShaderMaterial({
          toneMapped: false,
          depthWrite: false,
          depthTest: false,
          uniforms: { original: { value: source } },
          defines: {
            ENVMAP_TYPE_CUBE_UV: 1,
            CUBEUV_TEXEL_WIDTH: 1 / W,
            CUBEUV_TEXEL_HEIGHT: 1 / H,
            CUBEUV_MAX_MIP: Math.log2(H) - 2 + ".0",
          },
          vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
          fragmentShader: `uniform sampler2D original;\n#include <cube_uv_reflection_fragment>\nvoid main(){vec3 radiance;${compact ? `vec2 cell=floor(gl_FragCoord.xy);float slab=floor(cell.y/${n}.);vec2 p=2.*vec2(cell.x,mod(cell.y,${n}.))/${n - 1}.-1.;vec3 d=vec3(p,1.-abs(p.x)-abs(p.y));if(d.z<0.)d.xy=(1.-abs(d.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),d.xy));radiance=textureCubeUV(original,normalize(d),slab/${layers - 1}.).rgb;` : `radiance=texelFetch(original,ivec2(gl_FragCoord.xy),0).rgb;`} gl_FragColor=vec4(sqrt(clamp(radiance/6.,vec3(0.),vec3(1.))),1.);}`,
        });
        const geo = new Tool.BufferGeometry();
        geo.setAttribute(
          "position",
          new Tool.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
        );
        const obj = new Tool.Mesh(geo, mat);
        obj.frustumCulled = false;
        const scene = new Tool.Scene();
        scene.add(obj);
        const buf = new Uint8Array(w * h * 4);
        r.setRenderTarget(rt);
        r.render(scene, new Tool.OrthographicCamera());
        r.readRenderTargetPixels(rt, 0, 0, w, h, buf);
        r.setRenderTarget(null);
        rt.dispose();
        geo.dispose();
        mat.dispose();
        let text = "";
        for (let i = 0; i < buf.length; i += 16384)
          text += String.fromCharCode(...buf.subarray(i, i + 16384));
        return { w, h, data: btoa(text) };
      }, compact);
      const name = compact ? "octa" : "cube";
      await fs.writeFile(
        path.join(out, name + ".rgba"),
        Buffer.from(raw.data, "base64"),
      );
      await save(name, {
        width: raw.w,
        height: raw.h,
        build: await run("build"),
      });
      console.log(name, raw.w, raw.h);
    }
    assert.deepEqual(errors, []);
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
