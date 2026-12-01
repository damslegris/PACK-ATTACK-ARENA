// One start, real keyboard input every 0.1 s, fixed simulation ticks at 60 Hz.
// No reset, camera override or skip between the grid and the result.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { spawn } = require("node:child_process"),
  { once } = require("node:events");
const [url, out, mode = "integrale"] = process.argv.slice(2);
const excerpts = mode === "extraits";
const intervals = {
  depart: [4, 36],
  normal: [66, 74],
  propulsion: [75, 88],
  tri: [273, 295],
};
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 360 },
  async ({ p, run, save, errors, b }) => {
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await fs.mkdir(path.join(out, "cadres"), { recursive: true });
    const c = await p.context().newCDPSession(p);
    const book = require("../production05/keyboard.cjs")(p);
    await run(
      `e.setQuality('PERFORMANCE');m.startRace(2026);window.events08=[];const step=m.physics.step.bind(m.physics);m.physics.step=(...a)=>{const events=step(...a);for(const ev of events)if(m.racers[ev.racerIndex].isPlayer)events08.push({...ev,t:+m.raceTime.toFixed(3)});return events;}`,
    );
    const enc = excerpts
      ? null
      : spawn(
          process.env.FFMPEG || "ffmpeg",
          [
            "-loglevel",
            "error",
            "-y",
            "-f",
            "image2pipe",
            "-c:v",
            "mjpeg",
            "-framerate",
            "5",
            "-i",
            "pipe:0",
            "-an",
            "-c:v",
            "libx264",
            "-threads",
            "2",
            "-preset",
            "veryfast",
            "-crf",
            "24",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            path.join(out, "course.mp4"),
          ],
          { stdio: ["pipe", "ignore", "inherit"] },
        );
    const done = enc && once(enc, "close");
    let films = 0,
      finals = 0;
    const rows = [];
    try {
      for (
        let i = 0;
        i <
        (excerpts
          ? Math.max(...Object.values(intervals).map((v) => v[1])) + 1
          : 1600);
        i++
      ) {
        const r = await run(
          "({phase:m.phase,z:r.z,x:r.x,vx:r.vx,t:+m.raceTime.toFixed(3),ground:r.grounded,finished:r.finished,rank:r.liveRank,cp:r.checkpointIndex})",
        );
        rows.push([r.phase, r.t, +r.z.toFixed(2), r.rank, r.cp]);
        const paired = Object.values(intervals).some(
          ([l, h]) => i >= l && i <= h,
        );
        if ((!excerpts && !(i % 2)) || paired) {
          await run("draw()");
          const { data } = await c.send("Page.captureScreenshot", {
            format: "jpeg",
            quality: 87,
            fromSurface: true,
          });
          const buf = Buffer.from(data, "base64");
          if (paired)
            await fs.writeFile(
              path.join(out, "cadres", String(i).padStart(4, "0") + ".jpg"),
              buf,
            );
          if (enc && !(i % 2)) {
            if (!enc.stdin.write(buf)) await once(enc.stdin, "drain");
            films++;
          }
        }
        if (i % 100 === 0) console.log(i, r.phase, r.t, r.z.toFixed(1));
        if (r.phase === "RESULTS" && ++finals === 12) break;
        await book.drive(r);
        await run("for(let k=0;k<6;k++)m.updateFrame(1/60)");
      }
      if (enc) {
        enc.stdin.end();
        assert.equal((await done)[0], 0);
      }
      const events = await run("events08");
      await save("projection", {
        build: await run("build"),
        browser: b.version(),
        intervals,
        seed: 2026,
        viewport: [640, 360],
        quality: "PERFORMANCE",
        pictures: films,
        rows,
        changes: book.changes,
        events,
        errors,
        method: excerpts
          ? "Excerpt negative at identical 10 Hz shutter marks. No skips between input steps."
          : "One complete browser drive / 6 × 1/60 ticks per input / 5 fps uninterrupted. Matched intervals at 10 fps. No audio track. Not frame-time measurement.",
      });
      if (excerpts) {
        assert(events.some((e) => e.kind === "OPTIMAL_SORT"));
        assert.deepEqual(errors, []);
        return;
      }
      assert.equal(rows.at(-1)[0], "RESULTS");
      assert.equal(events.filter((e) => e.kind === "FINISH").length, 1);
      assert.equal(events.filter((e) => e.kind === "CHECKPOINT").length, 7);
      assert.deepEqual(errors, []);
    } finally {
      if (enc && enc.exitCode === null) {
        enc.stdin.destroy();
        enc.kill("SIGKILL");
      }
    }
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
