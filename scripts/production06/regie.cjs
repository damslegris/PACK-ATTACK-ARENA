// Exercise the compiled input handlers in Chromium. Frame stepping controls ONLY
// elapsed time; no state placement except the documented sector keys. Long flight
// uses measured camera angles and a mouse drag, not a write to the view matrix.
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("node:fs/promises"),
  path = require("node:path");
(async () => {
  const [url, out] = process.argv.slice(2);
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 960, height: 556 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 120,
      timeout: 180000,
    });
    const build = await p.evaluate(() => __PACK_ATTACK__.build);
    const run = (expr, arg) =>
        p.evaluate(
          ({ expr, arg }) => {
            const { manager: m, engine: e } = __PACK_ATTACK__,
              r = m.getPlayerState(),
              d = m.desk,
              c = e.camera;
            return eval(expr);
          },
          { expr, arg },
        ),
      press = (k) => p.keyboard.press(k),
      tick = (n) => run("for(let j=0;j<arg;j++)m.updateFrame(1/60)", n),
      shot = async (file) => {
        await run("draw()");
        await p.screenshot({
          path: path.join(out, file + ".jpg"),
          quality: 88,
          type: "jpeg",
        });
      };
    await p.locator("#btn-options").click({ force: true });
    await p.locator("#btn-inspect").click({ force: true });
    assert.deepEqual(
      await run(
        "[m.phase,m.racers.length,m.botBrains.length,m.playerTestBrain,m.racerEntities.length,d.free,r.liveRank]",
      ),
      ["INSPECTION", 1, 0, null, 1, false, 0],
    );
    await run(
      "window.beforeRecords=localStorage.getItem('pack_attack_citeo_records_v1');window.draw=e.render.bind(e);e.render=()=>{};window.events=[];const step=m.physics.stepInspection.bind(m.physics);m.physics.stepInspection=(...args)=>{const ev=step(...args);events.push(...ev.map(v=>({...v,t:m.raceTime})));return ev};window.shotKeys=[];window.addEventListener('keydown',ev=>shotKeys.push([ev.code,ev.defaultPrevented]));",
    );
    await tick(1);
    const pose = () =>
      run(
        "[r.x,r.y,r.z,r.vx,r.vy,r.vz,r.checkpointIndex,r.boostTimer,r.jumpBufferTimer]",
      );
    const eye = () => run("c.position.toArray()");
    const start = await pose();
    for (const k of ["ShiftLeft", "ShiftRight", "KeyE"]) {
      await press(k);
      await tick(3);
    }
    assert.equal(await run("events.filter(x=>x.kind==='DASH').length"), 0);
    const shortcuts = await run(
      `[['Digit3',true,true],['Digit4',true,true],['Digit5',true,true],['KeyP',true,false],['KeyV',false,true],['F5',false,false]].map(([code,metaKey,shiftKey])=>{const key=new KeyboardEvent('keydown',{bubbles:true,cancelable:true,code,metaKey,shiftKey});return {code,native:window.dispatchEvent(key),prevented:key.defaultPrevented}})`,
    );
    assert(shortcuts.every((v) => v.native && !v.prevented));
    assert.deepEqual(await pose(), start);
    assert.equal(await run("d.free||d.stopped"), false);
    await p.keyboard.down("KeyW");
    await tick(45);
    await p.keyboard.up("KeyW");
    assert((await pose())[2] < start[2] - 5);
    await press("Space");
    await tick(3);
    assert(await run("events.some(v=>v.kind==='JUMP')"));
    const parked = await pose(),
      chase = await eye(),
      clock = await run("m.raceTime");
    await press("KeyV");
    await p.keyboard.down("KeyC");
    await tick(90);
    await p.keyboard.up("KeyC");
    const below = await eye();
    assert(below[1] < -20);
    await p.keyboard.down("Space");
    await tick(190);
    await p.keyboard.up("Space");
    const above = await eye();
    assert(above[1] > 37);
    await p.mouse.move(420, 220);
    await p.mouse.down();
    await p.mouse.move(518, 193);
    await p.mouse.up();
    const direction = await run(
      "c.getWorldDirection(c.position.clone()).toArray()",
    );
    assert(Math.abs(direction[0]) > 0.15);
    const speed0 = await run("d.speed");
    await p.mouse.wheel(0, -100);
    await p.waitForTimeout(80);
    const speed1 = await run("d.speed");
    assert(speed1 > speed0);
    await press("KeyK");
    assert((await run("d.speed")) > speed1);
    const moving = async (key, n) => {
      const a = await eye();
      await p.keyboard.down(key);
      await tick(n);
      await p.keyboard.up(key);
      const v = await eye();
      return Math.hypot(...v.map((x, i) => x - a[i]));
    };
    for (const key of ["KeyW", "KeyZ", "KeyA", "KeyQ", "KeyD", "KeyS"])
      assert((await moving(key, 9)) > 3);
    await press("KeyH");
    await tick(1);
    assert.equal(
      await run(
        `document.querySelector('.inspection-desk').getClientRects().length+document.querySelector('#speed-lines-overlay').getClientRects().length+document.querySelectorAll('.hud-root').length`,
      ),
      0,
    );
    await press("KeyH");
    await press("KeyR");
    assert.equal(await run("d.free"), false);
    assert.deepEqual(await pose(), parked);
    assert.deepEqual(await eye(), chase);
    assert.equal(await run("m.raceTime"), clock);
    const docks = [];
    for (let n = 1; n <= 9; n++) {
      await press("KeyV");
      if (build.production === "07") {
        const parked = await pose();
        await press("Digit" + n);
        await tick(2);
        assert(await run("d.free"));
        assert.deepEqual(await pose(), parked);
        assert(
          (
            await run("document.querySelector('#desk-station').textContent")
          ).startsWith(String(n).padStart(2, "0")),
        );
        await press("KeyR");
      }
      await press("Digit" + n);
      const before = await pose();
      await tick(18);
      const after = await pose(),
        label = await run(
          "document.querySelector('#desk-station').textContent",
        );
      assert.equal(await run("d.free"), false);
      assert.equal(await run("r.grounded"), true);
      assert(label.startsWith(String(n).padStart(2, "0")));
      assert(Math.abs(after[2] - before[2]) < 2);
      docks.push({ n, before, after, label });
    }
    const timeRead = () =>
      run(
        "[d.time,m.world.animatedSweepers[0].rotor.rotation.y,m.world.animatedPlatforms[0].group.position.x]",
      );
    await press("Digit2");
    await press("KeyP");
    const freeze = await timeRead(),
      z0 = (await pose())[2];
    await p.keyboard.down("KeyZ");
    await tick(90);
    await p.keyboard.up("KeyZ");
    assert.deepEqual(await timeRead(), freeze);
    assert((await pose())[2] < z0 - 8);
    await press("KeyP");
    await tick(15);
    assert((await timeRead())[1] !== freeze[1]);
    await shot("regie");
    // Fly over the real bent centreline with successive mouse/key commands. Player
    // remains at the chicane the whole time. No digit or geometry helper in-game.
    const geo = await require("esbuild").build({
      entryPoints: [path.join(__dirname, "../../src/config/courseSpace.ts")],
      bundle: true,
      format: "iife",
      globalName: "Geo",
      write: false,
    });
    await p.addScriptTag({ content: geo.outputFiles[0].text });
    await press("KeyV");
    const planar = build.production === "07";
    for (let i = 0; i < (planar ? 1 : 4); i++) await press("KeyK");
    const speed = await run("d.speed"),
      flight = [];
    const fixed = await pose();
    for (const station of [80, 185, 320, 460, 620, 815, 980, 1162, 1335]) {
      const v = await run(
        `(()=>{const f=Geo.courseFrame(-arg),p=c.position.clone().set(f.x,32+Math.sin(arg*.1)*13,f.z).sub(c.position),a=c.rotation.clone().setFromQuaternion(c.quaternion,'YXZ'),yaw=Math.atan2(-p.x,-p.z);return {dx:Math.atan2(Math.sin(yaw-a.y),Math.cos(yaw-a.y))/-.0033,dy:(Math.asin(p.y/p.length())-a.x)/-.0033,len:p.length(),flat:Math.hypot(p.x,p.z),rise:p.y}})()`,
        station,
      );
      for (let x = Math.round(v.dx), y = Math.round(v.dy); x || y; ) {
        const a = Math.max(-380, Math.min(380, x)),
          b = Math.max(-180, Math.min(180, y));
        await p.mouse.move(470, 240);
        await p.mouse.down();
        await p.mouse.move(470 + a, 240 + b);
        await p.mouse.up();
        x -= a;
        y -= b;
      }
      await p.keyboard.down("KeyW");
      await tick(Math.round(((planar ? v.flat : v.len) / speed) * 60));
      await p.keyboard.up("KeyW");
      if (planar) {
        const key = v.rise > 0 ? "Space" : "KeyC";
        await p.keyboard.down(key);
        await tick(Math.round((Math.abs(v.rise) / speed) * 60));
        await p.keyboard.up(key);
      }
      const s = await run("Geo.nearestCoursePoint(c.position.x,c.position.z)");
      assert(Math.abs(-s.z - station) < 6, JSON.stringify({ s, station, v }));
      flight.push({ station, eye: await eye(), projected: -s.z });
    }
    await p.mouse.up();
    assert.deepEqual(await pose(), fixed);
    await shot("survol");
    await press("KeyV");
    assert.deepEqual(await pose(), fixed);
    await press("Escape");
    assert.equal(await run("m.phase"), "TITLE");
    assert.equal(
      await run(
        "beforeRecords===localStorage.getItem('pack_attack_citeo_records_v1')",
      ),
      true,
    );
    await p.locator("#btn-play").click({ force: true });
    await p.locator("#btn-start-race").click({ force: true });
    await tick(209);
    assert.deepEqual(
      await run(
        "[m.phase,m.racers.length,m.botBrains.filter(Boolean).length,m.desk]",
      ),
      ["RACING", 12, 11, null],
    );
    const normal = await pose();
    for (const k of ["KeyV", "KeyH", "Digit9"]) await press(k);
    assert.deepEqual(await pose(), normal);
    const dash = await run("r.dashTimer");
    await press("ShiftLeft");
    await tick(1);
    assert((await run("r.dashTimer")) > dash);
    await press("KeyP");
    assert.equal(await run("m.phase"), "PAUSED");
    await press("KeyP");
    assert.equal(await run("m.phase"), "RACING");
    assert.deepEqual(errors, []);
    await fs.writeFile(
      path.join(out, "regie.json"),
      JSON.stringify(
        {
          build,
          docks,
          parked,
          chase,
          below,
          above,
          direction,
          speed0,
          speed1,
          flight,
          shortcuts,
          freeze,
          normal: { racers: 12, bots: 11, boost: true, pause: true },
          errors,
          method:
            "Browser keys; UI commands; no position writes. Modifier cancellation checked in Chromium, not an OS screenshot on a Mac.",
        },
        null,
        2,
      ) + "\n",
    );
    console.log("REGIE OK", docks.length, flight.length);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
