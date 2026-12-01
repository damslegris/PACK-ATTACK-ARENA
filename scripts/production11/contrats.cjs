// Browser contracts on the delivered bundle, independent of the timings bench.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 704, height: 396 },
  async ({ p, run, dt, keys, click, press, save, errors }) => {
    p.on("console", (m) => {
      if (m.type() === "error" || /INVALID_OPERATION/.test(m.text()))
        errors.push(m.text());
    });
    const before = require("../../review/production10/qa/regie-affiche.json");
    const clock = await run(
      `(()=>{const sounds=[],changes=[],say=m.audio.playSfx.bind(m.audio);m.audio.playSfx=(key,...x)=>{if(key.startsWith('countdown'))sounds.push([key,m.countdownTimer]);return say(key,...x)};m.startRace(2026);for(let i=0;i<230;i++){m.updateFrame(1/60);const text=document.querySelector('#hud-countdown:not(.hidden)')?.textContent??'';if(changes.at(-1)?.text!==text)changes.push({i,text,phase:m.phase,t:m.raceTime});}m.audio.playSfx=say;return {sounds,changes}})()`,
    );
    assert.deepEqual(clock.sounds, before.sounds);
    assert.deepEqual(clock.changes.slice(0, 5), before.count);
    assert.equal(clock.changes.at(-1).text, "");
    const centers = [];
    for (const [width, height, dpr] of [
      [704, 396, 1],
      [390, 844, 2],
      [1366, 768, 1],
      [1728, 1117, 2],
    ]) {
      const cd = await p.context().newCDPSession(p);
      await cd.send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: dpr,
        mobile: false,
      });
      await run("m.startRace(2026);e.chooseQuality('HIGH');e.handleResize();");
      for (const [n, want] of [
        [41, "3"],
        [60, "2"],
        [60, "1"],
        [46, "GO !"],
      ]) {
        await run("for(let i=0;i<arg;i++)m.updateFrame(1/60)", n);
        const r = await run(
          `(()=>{const el=document.querySelector('#hud-countdown'),b=el.getBoundingClientRect(),s=el.querySelector('svg'),g=e.renderer.getContext();return {label:el.textContent,box:[b.x,b.y,b.width,b.height],cx:b.x+b.width/2,cy:b.y+b.height/2,ink:getComputedStyle(s.querySelector('text')).fill,buffer:[g.drawingBufferWidth,g.drawingBufferHeight],css:[innerWidth,innerHeight],dpr:devicePixelRatio}})()`,
        );
        assert.deepEqual(r.css, [width, height]);
        assert.equal(r.label, want);
        assert(
          Math.abs(r.cx - width / 2) < 0.06 &&
            Math.abs(r.cy - height / 2) < 0.06,
          JSON.stringify(r),
        );
        assert.equal(r.dpr, dpr);
        if (want !== "GO !") assert.equal(r.ink, "rgb(244, 255, 0)");
        centers.push(r);
        if (want === "2" && width === 390) {
          // Use the existing emulation session. Playwright's screenshot helper
          // restores its own 704x396 context viewport after the capture.
          const { data } = await cd.send("Page.captureScreenshot", {
            format: "png",
            clip: {
              x: r.box[0],
              y: r.box[1],
              width: r.box[2],
              height: r.box[3],
              scale: 1,
            },
          });
          fs.writeFileSync(
            path.join(out, "encre-2.png"),
            Buffer.from(data, "base64"),
          );
        }
      }
      await cd.detach();
    }
    await p.setViewportSize({ width: 704, height: 396 });
    const control = await run(
      `(()=>{const gl=e.renderer.getContext(),read=()=>({scale:e.pilot.scale,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],hud:document.querySelector('.hud-root').getBoundingClientRect().width});e.chooseQuality('AUTO');const initial=read();for(let i=0;i<240;i++)e.observeFrame(43,'RACING',2,null);const trough=read();for(let i=0;i<2800;i++)e.observeFrame(16.65,'RACING',2,null);const end=read();return {initial,trough,end}})()`,
    );
    assert(
      control.trough.scale < 1 &&
        control.trough.buffer[0] < control.initial.buffer[0],
    );
    assert.deepEqual(control.end, control.initial);
    assert.equal(control.trough.hud, control.initial.hud);
    const order = ["PERFORMANCE", "MEDIUM", "HIGH", "AUTO"],
      races = [];
    for (const q of order) {
      const s = await run(
        `(()=>{e.chooseQuality(arg);m.selectedFactionIdx=0;m.startRace(2026);m.autoPilotPlayer=true;const route=[];for(let i=0;i<1520;i++){m.updateFrame(1/60);if(i%120===0||i===1519)route.push(m.racers.map(r=>[r.x,r.y,r.z,r.vx,r.vz,r.checkpointIndex,r.liveRank,r.correctSorts,r.dashTimer,r.boostTimer]));}m.autoPilotPlayer=false;return {phase:m.phase,time:m.raceTime,brains:m.botBrains.filter(Boolean).length,route}})()`,
        q,
      );
      if (races.length) assert.deepEqual(s, races[0]);
      races.push(s);
    }
    await run(
      `m.startRace(2026);e.chooseQuality('PERFORMANCE');m.updateFrame(1/60);draw()`,
    );
    const lod = () =>
      run(
        `(()=>{const slots=e.detail.actorSlots;return {high:slots.filter(v=>v.mesh.geometry===v.hi).length,low:slots.filter(v=>v.mesh.geometry===v.lo).length,hero:slots.filter(v=>v.hero&&v.mesh.geometry===v.hi).length,joints:w.startAxes.map(v=>v.rotation.y),base:w.root.getObjectByName('Socle').matrixWorld.toArray(),flag:Array.from(w.root.getObjectByName('Pavillon du tri 0').geometry.attributes.position.array.slice(-15))}})()`,
      );
    const a = await lod();
    await dt(0.66);
    await run("draw()");
    const b = await lod();
    assert(b.hero > 0 && b.high > 0);
    assert.deepEqual(a.base, b.base);
    assert.deepEqual(a.joints.length, 2);
    assert.notDeepEqual(a.joints, b.joints);
    assert.notDeepEqual(a.flag, b.flag);
    await dt(8);
    await run("draw()");
    const spread = await lod();
    assert(spread.low > 0);
    const hysteresis = await run(
      `(()=>{const slot=e.detail.actorSlots.find(s=>!s.hero),cam=c.clone(),f=.5*innerHeight*cam.projectionMatrix.elements[5],row=[];for(const k of [.5,1.02,.98,1.02,1.4,.98,1.02,.98,.5]){cam.position.copy(slot.center);cam.position.z+=.85*slot.radius+k*slot.feature*f/1.65;e.detail.update(cam);row.push(slot.mesh.geometry===slot.hi)}return row})()`,
    );
    assert.deepEqual(hysteresis, [
      true,
      true,
      true,
      true,
      false,
      false,
      false,
      false,
      true,
    ]);

    await run("m.enterGarage();m.updateFrame(1/60);draw()");
    const studio = await lod();
    assert.equal(studio.low, 0);
    assert(studio.high > 0);
    const describe = await run(
      `(()=>{const tier=[];for(const q of ['HIGH','MEDIUM','PERFORMANCE','AUTO']){e.chooseQuality(q);tier.push([q,e.quality,e.renderer.getPixelRatio()])}return tier})()`,
    );
    assert.deepEqual(errors, []);
    await save("contrats", {
      build: await run("build"),
      clock,
      centers,
      order,
      identicalFrames: 1520,
      identicalActors: races[0].route.at(-1),
      ai: races[0].brains,
      lod: { a, b, spread, studio, hysteresis },
      control,
      describe,
      errors,
    });
    console.log(
      centers.length,
      "centres, 4 profils, 12 physiques identiques, bras/LOD/garage",
    );
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
