const assert = require("node:assert/strict");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 1366, height: 768 },
  async ({ p, run, click, shot, save, dt, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await click("btn-play");
    let rows = [];
    for (const [w, h] of [
      [1440, 900],
      [1280, 720],
      [1000, 600],
      [390, 844],
    ]) {
      await p.setViewportSize({ width: w, height: h });
      for (const [f, s, a] of [
        [0, 0, 0],
        [2, 1, 1],
        [4, 3, 3],
        [5, 3, 7],
      ]) {
        for (const [k, v] of [
          ["fac", f],
          ["skin", s],
          ["acc", a],
        ])
          await p.locator(`[data-${k}="${v}"]`).click({ force: true });
        await dt(0.12);
        const measured = await run(
          `(()=>{const g=document.querySelector('.garage-tune'),q=g.querySelector('.dossier-pilote'),text=q.textContent,box=o=>Array.from(['x','y','width','height'],k=>Math.round(o.getBoundingClientRect()[k])),hero=m.garageGroup;let v=c.position.clone(),xs=[],ys=[];hero.updateWorldMatrix(true,true);c.updateMatrixWorld();hero.traverse(o=>{if(o.isMesh){const a=o.geometry.attributes.position;for(let i=0;i<a.count;i+=11){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld).project(c);xs.push((v.x+1)*innerWidth/2);ys.push((1-v.y)*innerHeight/2)}}});return {f:m.selectedFactionIdx,s:m.selectedSkinIdx,a:m.selectedAccessoryIdx,identity:text.trim().replace(/\\s+/g,' '),inside:q.parentElement===g,immediate:q.nextElementSibling.className,b:box(q),g:box(g),hero:[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)],overflow:document.body.scrollWidth-innerWidth}})()`,
        );
        assert.deepEqual([measured.f, measured.s, measured.a], [f, s, a]);
        assert(measured.inside && measured.immediate === "garage-eyebrow");
        assert.equal(measured.overflow, 0);
        if (w > 630) assert(measured.hero[1] < measured.g[0] + 1);
        rows.push({ w, h, ...measured });
        if (f === (w === 1280 ? 4 : 5)) {
          await run("document.querySelector('.garage-tune').scrollTop=0");
          await run("draw();e.renderer.getContext().finish()");
          await p.waitForTimeout(120);
          await shot(`${w}x${h}`);
        }
      }
    }
    assert.deepEqual(errors, []);
    await save("paddock", { build: await run("build"), rows, errors });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
