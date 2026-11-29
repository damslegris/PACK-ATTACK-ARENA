// Matched chase views localized against the eight Mac stills. The Mac clock is
// a machine-phase reference, NOT a way to infer a human player's progress.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright-core");
(async () => {
  const [url, out, witness] = process.argv.slice(2);
  await fs.mkdir(out, { recursive: true });
  const refs = JSON.parse(
      await fs.readFile(
        process.env.PACK_REPERES || path.join(__dirname, "repères.json"),
      ),
    ),
    old = witness ? JSON.parse(await fs.readFile(witness)) : null;
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1120, height: 648 } }),
      rows = [],
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 120000,
    });
    const build = await p.evaluate(() => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__;
      e.setQuality("HIGH");
      m.startRace(2026);
      m.phase = "RACING";
      document.querySelector("#ui-layer").style.display = "none";
      document.querySelector("#speed-lines-overlay").style.display = "none";
      m.racerEntities.forEach((v) => (v.root.visible = v.state.isPlayer));
      return build;
    });
    // Re-take a single localized plate without re-encoding the other originals.
    const selected = Number(process.env.PACK_PRISE);
    if (selected) {
      const prior = JSON.parse(
        await fs.readFile(path.join(out, "prises.json")),
      );
      assert.deepEqual(prior.build, build);
      rows.push(...prior.rows.filter((r) => r.ref !== selected));
    }
    for (const s of refs.filter((r) => !selected || r.ref === selected)) {
      if (s.viewport)
        await p.setViewportSize({
          width: s.viewport[0],
          height: s.viewport[1],
        });
      const row = await p.evaluate(
        ({ s, o }) => {
          const { manager: m, engine: e } = __PACK_ATTACK__,
            r = m.getPlayerState(),
            c = e.camera;
          if (s.viewport) e.handleResize();
          m.raceTime = s.t;
          if (s.tokens) r.collectedTokens = new Set(s.tokens);
          Object.assign(r, {
            x: s.x,
            y: s.y,
            z: -s.s,
            vx: s.vx,
            vy: 0,
            vz: -s.v,
            facingYaw: 0,
            grounded: true,
            dashTimer: s.v > 20 ? 0.08 : 0,
          });
          m.racerEntities.forEach((a) => a.syncVisuals(s.t, 1 / 60));
          m.arcadeCam.snapBehindRacer(r);
          for (let j = 0; j < 120; j++)
            m.arcadeCam.updateGameplay(
              c,
              r,
              s.yaw,
              s.pitch,
              s.t,
              false,
              1 / 60,
            );
          if (o) {
            c.position.fromArray(o.eye);
            c.quaternion.fromArray(o.rot);
            c.fov = o.fov;
            c.updateProjectionMatrix();
          }
          e.updateSunTarget(r.x, r.y, r.z);
          m.world.update(s.t, 0, c.position, r.collectedTokens, r.z);
          e.setDepthOfField("race", 0, s.v);
          e.render();
          return {
            ...s,
            eye: c.position.toArray(),
            rot: c.quaternion.toArray(),
            fov: c.fov,
            calls: e.renderer.info.render.calls,
            tri: e.renderer.info.render.triangles,
          };
        },
        { s, o: old?.rows.find((r) => r.ref === s.ref) },
      );
      if (old)
        for (const k of ["eye", "rot", "fov", "s", "x", "y", "t"])
          assert.deepEqual(row[k], old.rows.find((v) => v.ref === s.ref)[k]);
      // Chromium may commit a blank surface during a viewport resize. A
      // uniform 1120 px JPEG is only a few KB; redraw the same frozen pose.
      let bytes;
      for (let attempt = 0; attempt < 3; attempt++) {
        if (attempt)
          await p.evaluate(() => {
            const e = __PACK_ATTACK__.engine;
            e.render();
            e.renderer.getContext().finish();
          });
        bytes = await p.screenshot({
          quality: 91,
          timeout: 120000,
          type: "jpeg",
        });
        if (bytes.length > 30000) break;
      }
      assert(bytes.length > 30000, "Surface vide : " + s.ref);
      await fs.writeFile(path.join(out, s.ref + ".jpg"), bytes);
      rows.push(row);
      console.log(s.ref, s.s, row.calls);
    }
    rows.sort((a, b) => a.ref - b.ref);
    assert.deepEqual(
      rows.map((r) => r.ref),
      refs.map((r) => r.ref),
    );
    assert.deepEqual(errors, []);
    await fs.writeFile(
      path.join(out, "prises.json"),
      JSON.stringify(
        {
          build,
          rows,
          errors,
          method:
            "Reconstructed gameplay view. Same pose, subject, lens and clock in both editions; no claim of recording human telemetry.",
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
