// Drive the actual dispatch/propulsion bus. No score laid under a stepped film.
const path = require("node:path"),
  assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 360 },
  async ({ click, p, run, save, errors }) => {
    await click("btn-options");
    await p.waitForFunction(
      () => __PACK_ATTACK__.manager.audio.buffers.size === 20,
      null,
      { polling: 50 },
    );
    const take = await p.evaluate(async () => {
      const a = __PACK_ATTACK__.manager.audio,
        c = a.ctx,
        capture = c.createScriptProcessor(1024, 2, 1),
        frames = [],
        marks = [];
      a.musicVol = 0;
      a.syncGains();
      await new Promise((r) => setTimeout(r, 250));
      a.masterGain.connect(capture);
      capture.connect(c.destination);
      capture.onaudioprocess = (ev) => {
        const l = ev.inputBuffer.getChannelData(0),
          r = ev.inputBuffer.getChannelData(1);
        frames.push(
          Int16Array.from(l, (v, i) =>
            Math.round(32767 * Math.max(-1, Math.min(1, (v + r[i]) * 0.5))),
          ),
        );
      };
      for (const id of ["MAJ", "TRI", "RÉCEPTION", "MUET"]) {
        await new Promise((r) => setTimeout(r, 260));
        marks.push({ id, sample: frames.length * 1024 });
        if (id === "MAJ" || id === "TRI") {
          a.playSfx(id === "MAJ" ? "dash" : "sort_success", 0.78);
          a.propulsion(id === "TRI");
        } else a.dispatchBell();
        await new Promise((r) => setTimeout(r, 850));
        if (id === "RÉCEPTION") {
          a.muted = true;
          a.syncGains();
        }
      }
      capture.onaudioprocess = null;
      a.masterGain.disconnect(capture);
      capture.disconnect();
      a.muted = false;
      a.syncGains();
      const samples = new Int16Array(frames.length * 1024);
      frames.forEach((f, i) => samples.set(f, i * 1024));
      const bytes = new Uint8Array(samples.buffer);
      let b = "";
      for (let i = 0; i < bytes.length; i += 4096)
        b += String.fromCharCode(...bytes.subarray(i, i + 4096));
      return {
        marks,
        samples: samples.length,
        rate: c.sampleRate,
        raw: btoa(b),
      };
    });
    const bytes = Buffer.from(take.raw, "base64");
    delete take.raw;
    for (const mark of take.marks) {
      const n = Math.round(take.rate * 0.56);
      let sum = 0;
      for (let i = mark.sample; i < mark.sample + n; i++)
        sum += (bytes.readInt16LE(i * 2) / 32768) ** 2;
      mark.rms = Math.sqrt(sum / n);
      assert(
        mark.id === "MUET" ? mark.rms < 0.00025 : mark.rms > 0.0008,
        JSON.stringify(mark),
      );
    }
    const ff = spawnSync(
      process.env.FFMPEG || "ffmpeg",
      [
        "-v",
        "error",
        "-y",
        "-f",
        "s16le",
        "-ar",
        String(take.rate),
        "-ac",
        "1",
        "-i",
        "pipe:0",
        "-c:a",
        "aac",
        "-b:a",
        "144k",
        path.join(out, "timbres.m4a"),
      ],
      { input: bytes },
    );
    assert.equal(ff.status, 0);
    assert.deepEqual(errors, []);
    await save("son", { build: await run("build"), ...take, errors });
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
