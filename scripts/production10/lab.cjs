// Compare the same lenses, exposure and field on two served players. Disable
// per-pass resets: counting the final full-screen triangle alone is not a cost.
const path = require("node:path"),
  assert = require("node:assert/strict");
const [url, out, mode = "plates"] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 896, height: 504 },
  async ({ p, run, save, errors, b }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const g = await require("esbuild").build({
      entryPoints: [path.resolve(__dirname, "../../src/config/courseSpace.ts")],
      bundle: true,
      write: false,
      format: "iife",
      globalName: "LabChart",
    });
    await p.addScriptTag({ content: g.outputFiles[0].text });
    await p.addScriptTag({
      path: path.resolve(__dirname, "../../review/production10/poses.js"),
    });
    const rows = [];
    for (const k of ["A", "B", "C", "D"])
      for (const quality of k === "A" || k === "B"
        ? mode === "cout"
          ? ["PERFORMANCE", "MEDIUM", "HIGH"]
          : ["PERFORMANCE", "MEDIUM"]
        : ["PERFORMANCE"])
        for (const look of mode === "etude" && quality === "MEDIUM"
          ? ["serie", "miel", "verriere"]
          : ["serie"]) {
          const row = await p.evaluate(
            (opts) =>
              exposePlate(__PACK_ATTACK__, LabChart.coursePoint, ...opts),
            [k, quality, look],
          );
          const stats = await run(
            `(()=>{const gl=e.renderer.getContext(),buf=new Uint8Array(4),info=e.renderer.info,reset=info.autoReset,ms=[];try{info.autoReset=false;for(let i=0;i<arg;i++){info.reset();const start=performance.now();draw();gl.readPixels(4,4,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buf);if(i)ms.push(+(performance.now()-start).toFixed(1));}return {ms,calls:info.render.calls,tris:info.render.triangles,programs:info.programs.length,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight]};}finally{info.autoReset=reset}})()`,
            mode === "cout" ? 4 : 1,
          );
          await p.screenshot({
            path: path.join(out, [k, quality, look].join("-") + ".jpg"),
            type: "jpeg",
            quality: 92,
            timeout: 180000,
          });
          rows.push({ ...row, stats });
          console.log(k, quality, look, stats.calls, stats.ms);
        }
    assert(
      rows.find((row) => row.k === "C").boost === 0 &&
        rows.find((row) => row.k === "D").boost > 0,
      "The C pair must bracket a real optimal crossing",
    );
    assert.deepEqual(errors, []);
    await save("poses", {
      rows,
      errors,
      browser: b.version(),
      device: await run(
        "(()=>{const gl=e.renderer.getContext();return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)})()",
      ),
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
