// One unmodified keyboard trajectory, six 60 Hz ticks per input. Separate
// fixed-shutter cost from the game clock. readPixels exists only in this lab.
const assert = require("node:assert/strict"),
  fs = require("node:fs/promises"),
  path = require("node:path");
const [url, out, quality = "PERFORMANCE", mode = "route"] =
  process.argv.slice(2);
const marks = new Map([
  [8, "grille"],
  [121, "poussoir"],
  [278, "tri"],
  [323, "caillebotis"],
  [412, "halle"],
  [855, "descente"],
  [1094, "sprint"],
]);
require("../production07/atelier.cjs")(
  url,
  out,
  mode === "definition"
    ? { width: 1600, height: 925 }
    : { width: 704, height: 396 },
  async ({ p, b, run, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error" || /INVALID_(OPERATION|ENUM)/.test(m.text()))
        errors.push(m.text());
    });
    const book = require("../production05/keyboard.cjs")(p);
    const rows = [],
      motion = [];
    const cd = await p.context().newCDPSession(p);
    await run(
      "e.chooseQuality?.(arg);e.setQuality(arg);m.startRace(2026);document.querySelector('#ui-layer').style.visibility='hidden'",
      quality,
    );
    const photo = async (name) => {
      const { data } = await cd.send("Page.captureScreenshot", {
        format: "jpeg",
        quality: 92,
        fromSurface: true,
      });
      await fs.writeFile(
        path.join(out, name + ".jpg"),
        Buffer.from(data, "base64"),
      );
    };
    const measure = async (k, i) => {
      const data = await run(
        `(()=>{const rr=e.renderer,g=rr.getContext(),buf=new Uint8Array(4),ms=[],submit=[],prev=rr.info.autoReset;rr.info.autoReset=false;try{for(let j=0;j<${mode === "definition" ? 2 : mode === "isole" ? 6 : 4};j++){rr.info.reset();const t=performance.now();draw();const issued=performance.now();g.readPixels(1,1,1,1,g.RGBA,g.UNSIGNED_BYTE,buf);if(j){ms.push(performance.now()-t);submit.push(issued-t);}}const s=ms.slice().sort((a,b)=>a-b);return {buffer:[g.drawingBufferWidth,g.drawingBufferHeight],gl:g.getError(),aa:e.aaLabel??null,t:m.raceTime,eye:c.position.toArray(),rotation:c.quaternion.toArray(),fov:c.fov,actors:m.racers.map(v=>[v.x,v.y,v.z,v.checkpointIndex,v.liveRank]),lens:e.slipstream.strength,calls:rr.info.render.calls,triangles:rr.info.render.triangles,ms,submit,p50:s[Math.floor(s.length/2)]};}finally{rr.info.autoReset=prev}})()`,
      );
      assert.equal(data.gl, 0, JSON.stringify({ k, errors }));
      rows.push({ k, i, ...data });
      await photo(k);
      console.log(k, data.p50.toFixed(0), data.buffer);
      await save("lecture", {
        build: await run("build"),
        quality,
        browser: b.version(),
        rows,
        motion,
        errors,
      });
    };
    const matrix = mode === "matrix";
    const ref = require("../../review/production10/qa/projection.json"),
      trace = [],
      tiers = [];
    if (matrix)
      await run(
        `window.events12=[];const step=m.physics.step.bind(m.physics);m.physics.step=(...a)=>{const events=step(...a);for(const ev of events)if(m.racers[ev.racerIndex].isPlayer)events12.push({...ev,t:+m.raceTime.toFixed(3)});return events;}`,
      );
    const last = matrix ? ref.rows.length - 1 : mode === "route" ? 1094 : 329;
    for (let i = 0; i <= last; i++) {
      const r = await run(
        "({phase:m.phase,z:r.z,x:r.x,vx:r.vx,t:+m.raceTime.toFixed(3),ground:r.grounded,finished:r.finished,rank:r.liveRank,cp:r.checkpointIndex})",
      );
      if (matrix) trace.push([r.phase, r.t, +r.z.toFixed(2), r.rank, r.cp]);
      if (mode === "route" || matrix) {
        if (marks.has(i)) {
          await measure(marks.get(i), i);
          if (matrix) {
            // Same tick, same chase camera. Refresh only absolute display poses.
            for (const q of ["PERFORMANCE", "HIGH", "MEDIUM"]) {
              await run(
                `e.chooseQuality(arg);w.distantTrim=arg==='PERFORMANCE';e.updateSunTarget(r.x,r.y,r.z);w.update(m.raceTime,0,c.position,r.collectedTokens,r.z,false,m.phase==='COUNTDOWN'?3.4-m.countdownTimer:m.raceTime+3.4);draw()`,
                q,
              );
              if (i === 8)
                tiers.push(
                  await run(
                    `(()=>{const s=e.detail.surfaces;return {q:e.quality,aa:e.aaLabel,gl:e.renderer.getContext().getError(),map:e.sunLight.shadow.mapSize.x,casters:s.filter(v=>v.mesh.castShadow).length,movers:s.filter(v=>v.localCaster&&v.mesh.castShadow).length,protectedStock:s.filter(v=>v.keep&&v.mesh.material===v.hi).length}})()`,
                  ),
                );
              if (q !== "MEDIUM") await photo(q + "-" + marks.get(i));
            }
            if (i === 855) {
              const lens = await run(
                `(()=>{document.querySelector('#speed-lines-overlay').style.visibility='hidden';draw();return {gain:e.slipstream.strength,aim:e.slipstream.target.toArray(),t:m.raceTime}})()`,
              );
              assert(lens.gain > 0.5);
              for (const name of ["optique", "temoin"]) {
                if (name === "temoin")
                  await run("e.slipstream.strength=0;draw()");
                const frame = await cd.send("Page.captureScreenshot", {
                  format: "png",
                });
                await fs.writeFile(
                  path.join(out, name + ".png"),
                  Buffer.from(frame.data, "base64"),
                );
              }
              await run(
                "e.slipstream.strength=arg;document.querySelector('#speed-lines-overlay').style.visibility=''",
                lens.gain,
              );
              await save("lens", lens);
            }
          }
        }
        if ((i >= 276 && i <= 285) || (i >= 321 && i <= 330)) {
          await run("draw()");
          await photo("m" + i);
          motion.push([i, r.z]);
        }
      } else if (mode === "definition" && [278, 323].includes(i)) {
        // Fixed CSS viewport from browser creation: a late resize must not
        // silently replace the 730-line manual target with native CSS.
        for (const h of [730, 900, 1080]) {
          await run(
            `e.handleResize();e.renderer.setDrawingBufferSize(1600,925,(arg+.000001)/925);e.contactLighting.resize(e.renderer.domElement.width,e.renderer.domElement.height);c.updateMatrixWorld()`,
            h,
          );
          await measure((i === 278 ? "tri-" : "grille-") + h, i);
          assert.equal(rows.at(-1).buffer[1], h);
          assert.deepEqual(
            await run("[innerWidth,innerHeight,e.renderer.domElement.height]"),
            [1600, 925, h],
          );
        }
        await run("e.handleResize()");
      } else if (mode === "isole" && [8, 278, 323].includes(i)) {
        await measure(marks.get(i), i);
      } else if (mode === "aa" && i >= 321 && i <= 328) {
        for (const n of ["edge", "post", "2", "4"]) {
          const aa = await run(`e.contactLighting.setAA(arg,e.renderer)`, n);
          if (i === 321) motion.push(aa);
          if (["2", "4"].includes(n) && !aa.counts.includes(Number(n)))
            continue;
          if (i === 321) await measure("aa-" + n, i);
          else await run("draw()");
          await photo("aa-" + n + "-" + i);
        }
      }
      await book.drive(r);
      if (matrix && i >= 271 && i <= 294) {
        for (let j = 0; j < 3; j++) {
          await run("draw()");
          await photo("virage-" + ((i - 271) * 3 + j));
          await run("m.updateFrame(1/60);m.updateFrame(1/60)");
        }
      } else await run("for(let j=0;j<6;j++)m.updateFrame(1/60)");
    }
    if (matrix) {
      const events = await run("events12");
      assert.deepEqual(trace, ref.rows);
      assert.deepEqual(events, ref.events);
      assert.deepEqual(book.changes, ref.changes);
      assert(tiers.every((v) => v.gl === 0 && v.movers > 0));
      assert(tiers[0].casters < tiers[1].casters);
      await save("continu", {
        build: await run("build"),
        marks: trace.length,
        events: events.length,
        inputs: book.changes.length,
        finish: trace.at(-1),
        tiers,
      });
    }
    assert.deepEqual(errors, []);
    await save("lecture", {
      build: await run("build"),
      quality,
      browser: b.version(),
      rows,
      motion,
      errors,
    });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
