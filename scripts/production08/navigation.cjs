// One continuous trip: browser inputs move the viewport; scene reads locate the press,
// just as a director clicks its image. No write to camera, pilot, machine or pivot.
const assert = require("node:assert/strict"),
  path = require("node:path");
const [url, out, mode = "essai"] = process.argv.slice(2);
const film = mode === "film",
  W = film ? 896 : 1110,
  H = film ? 504 : 775;
require("../production07/atelier.cjs")(
  url,
  out,
  { width: W, height: H },
  async ({ p, b, run, click, press, keys, dt, shot, save, errors }) => {
    let frames = 0,
      trace = [];
    const enc = film
      ? await require("../production06/projection.cjs")(
          p,
          path.join(out, "navigation.mp4"),
        )
      : null;
    const frame = async (n = 1) => {
      for (let i = 0; i < n; i++) {
        await dt(0.1);
        if (enc) {
          await run("draw()");
          await enc.frame();
        }
        frames++;
      }
    };
    const pose = () => run("[r.x,r.y,r.z,r.facingYaw]");
    const lens = () => run("d.topDown?d.plan.type:c.type");
    const take = async (name) => {
      await shot(name);
      trace.push({
        name,
        frame: frames,
        lens: await lens(),
        ...(await run(
          "({center:d.pivot.toArray(),eye:c.position.toArray(),extent:d.extent,speed:d.speed,fov:c.fov})",
        )),
      });
    };
    const uv = () =>
      run(
        `(()=>{const pt=w.works.rigs.find(o=>o.id==='sertisseuse_04').head.localToWorld(c.position.clone().set(0,.58,0));return pt.project(d.topDown?d.plan:c).toArray()})()`,
      );
    const point = async () => {
      const v = await uv();
      return [((v[0] + 1) * W) / 2, ((1 - v[1]) * H) / 2];
    };
    const wheel = async (delta, n, at = true) => {
      for (let i = 0; i < n; i++) {
        if (at) await p.mouse.move(...(await point()));
        await p.mouse.wheel(0, delta);
        await p.evaluate(() => new Promise((r) => setTimeout(r, 20)));
        await frame();
      }
      await frame(3);
    };
    const fits = () =>
      run(
        `(()=>{const a=w.inspectionBounds(),l=d.topDown?d.plan:c;l.updateMatrixWorld(true);return [a.min.x,a.max.x].every(x=>[a.min.z,a.max.z].every(z=>[a.min.y,a.max.y].every(y=>{const v=c.position.clone().set(x,y,z).project(l);return Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(v.z))<1})))})()`,
      );
    try {
      if (film) await run("e.setQuality('MEDIUM')");
      await click("btn-options");
      await click("btn-inspect");
      await frame(3);
      const parked = await pose();
      await press("KeyG");
      await frame(2);
      await press("KeyO");
      await frame(5);
      assert(await fits());
      await take("campus");
      await press("KeyT");
      await frame(4);
      assert.equal(await lens(), "OrthographicCamera");
      assert(await fits());
      await take("plan");
      const alt = await run("c.position.y");
      await wheel(-118, 13);
      await take("secteur");
      // Drag the actual target to viewport centre before the close-up, then zoom under it.
      const [x, y] = await point();
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(W / 2, H / 2, { steps: 6 });
      await p.mouse.up();
      await frame(3);
      await wheel(-118, 11);
      await take("outil-plan");
      assert.equal(await run("c.position.y"), alt);
      const visiblePoint = await run(
        "(()=>{const v=c.position.clone();d.pick(0,0,v);return v.toArray()})()",
      );
      let a = await uv(),
        extent = await run("d.extent");
      await press("KeyT");
      await frame(3);
      await take("outil-perspective");
      let v = await uv();
      const projected = await run(
        "c.position.clone().fromArray(arg).project(c).toArray()",
        visiblePoint,
      );
      assert(
        Math.hypot(projected[0], projected[1]) < 0.035,
        JSON.stringify({ projected, a, v }),
      ); // the visible cylinder crown, not the obscured platen below it
      assert(Math.max(Math.abs(v[0]), Math.abs(v[1])) < 1.12);
      const d0 = await run("c.position.distanceTo(d.pivot)");
      assert(
        Math.abs(d0 * 2 * Math.tan((55 * Math.PI) / 360) - extent) < 0.001,
      );
      await p.mouse.move(W / 2, H / 2);
      await p.mouse.down({ button: "right" });
      for (let i = 0; i < 14; i++) {
        await p.mouse.move(W / 2 + i * 10, H / 2 + i * 2);
        await frame();
      }
      await p.mouse.up({ button: "right" });
      await take("orbite");
      await p.mouse.move(W / 2, H / 2);
      const xy = await run("c.position.toArray()");
      await wheel(105, 4, false);
      const end = await run("c.position.toArray()");
      assert(Math.hypot(...end.map((v, i) => v - xy[i])) > 1);
      assert.equal(await run("c.fov"), 55);
      await press("KeyT");
      await frame(4);
      // Zoom away around the site rather than arbitrary resets or a sector bookmark.
      const centre = await run(
        "w.inspectionBounds().getCenter(c.position.clone()).toArray()",
      );
      await p.mouse.move(W / 2, H / 2);
      await wheel(
        126,
        Math.ceil(Math.log(720 / (await run("d.extent"))) / (0.00165 * 126)),
        false,
      );
      const pix = await run(
        "c.position.clone().fromArray(arg).project(d.plan).toArray()",
        centre,
      );
      await p.mouse.move(W / 2 + (pix[0] * W) / 2, H / 2 - (pix[1] * H) / 2);
      await p.mouse.down();
      await p.mouse.move(W / 2, H / 2, { steps: 6 });
      await p.mouse.up();
      await frame(4);
      if (!(await fits())) await wheel(150, 4, false);
      assert(await fits());
      await press("KeyH");
      await frame(5);
      await take("plan-propre");
      assert(await p.locator(".inspection-desk").isHidden());
      assert.deepEqual(await pose(), parked);
      await press("KeyR");
      await frame(4);
      assert(!(await run("d.free||e.surveyPlan")));
      await press("KeyH");
      await frame(4);
      await take("pilote");
      assert.equal(await run("d.speed"), 32);
      assert.deepEqual(errors, []);
      if (enc) await enc.finish();
      await save("navigation", {
        build: await run("build"),
        browser: b.version(),
        viewport: [W, H],
        frames,
        trace,
        errors,
        method:
          "All six fixed physics ticks per film frame; uninterrupted input, one scene, no pose writes, no cuts.",
      });
    } catch (e) {
      enc?.abort();
      throw e;
    }
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
