// Fresh page, ordinary requestAnimationFrame and real keyboard. No stepping,
// recording loop, input substitution, state placement or quality override.
const { chromium } = require("playwright-core"),
  fs = require("node:fs/promises"),
  assert = require("node:assert/strict");
(async () => {
  const [url, file] = process.argv.slice(2),
    b = await chromium.launch({
      executablePath: process.env.PACK_CHROME_BIN,
      args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
    });
  try {
    const p = await b.newPage({ viewport: { width: 800, height: 460 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(url);
    const wait = (fn, arg) =>
      p.waitForFunction(fn, arg, { polling: 125, timeout: 150000 });
    await wait(() => window.__PACK_ATTACK__?.ready);
    for (const id of ["btn-options", "btn-inspect"])
      await p.locator("#" + id).click({ force: true });
    const read = () =>
      p.evaluate(() => {
        const { manager: m, engine: e, build } = __PACK_ATTACK__,
          r = m.getPlayerState();
        return {
          build,
          phase: m.phase,
          roster: m.racers.length,
          free: m.desk.free,
          clock: m.desk.time,
          stopped: m.desk.stopped,
          r: [r.x, r.y, r.z, r.facingYaw],
          eye: e.camera.position.toArray(),
          lens: (e.surveyPlan ?? e.camera).type,
          extent: m.desk.extent,
          rank: r.liveRank,
          storage: localStorage.getItem("pack_attack_citeo_records_v1"),
        };
      });
    const a = await read();
    await p.keyboard.down("KeyZ");
    await wait(() => __PACK_ATTACK__.manager.getPlayerState().z < 4);
    await p.keyboard.up("KeyZ");
    await p.keyboard.press(
      ["07", "08", "09", "10"].includes(a.build.production) ? "KeyG" : "KeyV",
    );
    const parked = await read();
    await p.keyboard.press("KeyP");
    await p.keyboard.down("Space");
    await wait(
      (y) => __PACK_ATTACK__.engine.camera.position.y > y + 3,
      parked.eye[1],
    );
    await p.keyboard.up("Space");
    const high = await read();
    assert.deepEqual(high.r, parked.r);
    await p.keyboard.press("KeyH");
    assert.equal(await p.locator(".inspection-desk").isVisible(), false);
    assert.equal((await read()).clock, high.clock);
    let survey;
    if (["07", "08", "09", "10"].includes(a.build.production)) {
      await p.keyboard.press("KeyT");
      await p.keyboard.press("KeyO");
      await wait(() => {
        const { manager: m, engine: e, build } = __PACK_ATTACK__;
        if (!m.desk.topDown) return false;
        // 07 framed its overview by raising the perspective lens. The 08+
        // plan is parallel: roof clearance, corner coverage and the actual
        // bound lens matter; an arbitrary 300 m altitude does not.
        if (build.production === "07") return e.camera.position.y > 300;
        const b = m.world.inspectionBounds(),
          p = e.surveyPlan;
        if (
          p !== m.desk.plan ||
          !p?.isOrthographicCamera ||
          p.position.y <= b.max.y
        )
          return false;
        p.updateMatrixWorld(true);
        return [b.min.x, b.max.x].every((x) =>
          [b.min.y, b.max.y].every((y) =>
            [b.min.z, b.max.z].every((z) => {
              const v = e.camera.position.clone().set(x, y, z).project(p);
              return Math.max(Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)) < 1;
            }),
          ),
        );
      });
      const vertical = await read();
      await p.keyboard.down("ArrowRight");
      await wait(
        (x) => __PACK_ATTACK__.engine.camera.position.x > x + 2,
        vertical.eye[0],
      );
      await p.keyboard.up("ArrowRight");
      const pan = await read();
      assert.equal(pan.eye[1], vertical.eye[1]);
      await p.keyboard.press("Digit9");
      const dock = await read();
      assert(dock.free);
      assert.deepEqual(dock.r, parked.r);
      assert.equal(dock.clock, high.clock);
      survey = { vertical, pan, dock };
    }
    await p.keyboard.press("KeyR");
    await p.keyboard.press("Digit8");
    const resumed = await read();
    assert(
      !resumed.free &&
        resumed.stopped &&
        resumed.r[2] < -964 &&
        resumed.roster === 1,
    );
    await p.keyboard.press("KeyP");
    await wait(
      (c) => __PACK_ATTACK__.manager.desk.time > c + 0.09,
      resumed.clock,
    );
    await p.keyboard.press("Escape");
    assert.equal(
      await p.evaluate(() => __PACK_ATTACK__.manager.phase),
      "TITLE",
    );
    assert.deepEqual(errors, []);
    await fs.writeFile(
      file,
      JSON.stringify(
        {
          a,
          parked,
          high,
          resumed,
          survey,
          errors,
          browser: b.version(),
          method:
            "Native browser timing; commands from menu, no patch to requestAnimationFrame or game.",
        },
        null,
        2,
      ) + "\n",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
