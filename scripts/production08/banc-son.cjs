// Capture the actual Web Audio master, music fader down, at device rate.
// An audition of the shipping patches, NOT a replacement audio track for a
// stepped gameplay movie. No oscillator/sample/HRTF is added by this harness.
const assert = require("node:assert/strict"),
  { spawnSync } = require("node:child_process"),
  path = require("node:path");
const [url, out] = process.argv.slice(2);
require("../production07/atelier.cjs")(
  url,
  out,
  { width: 640, height: 360 },
  async ({ click, run, p, save, errors }) => {
    await click("btn-options");
    await p.waitForFunction(
      () => __PACK_ATTACK__.manager.audio.buffers.size === 20,
      null,
      { polling: 50, timeout: 30000 },
    );
    const data = await p.evaluate(async () => {
      const a = window.__PACK_ATTACK__.manager.audio,
        c = a.ctx;
      a.musicVol = 0;
      a.syncGains();
      await new Promise((r) => setTimeout(r, 220));
      const capture = c.createScriptProcessor(1024, 2, 1),
        parts = [],
        triggers = [];
      a.masterGain.connect(capture);
      capture.connect(c.destination);
      capture.onaudioprocess = (ev) => {
        const l = ev.inputBuffer.getChannelData(0),
          r = ev.inputBuffer.getChannelData(1);
        parts.push(
          Int16Array.from(l, (v, i) =>
            Math.round(32767 * Math.max(-1, Math.min(1, (v + r[i]) * 0.5))),
          ),
        );
      };
      const t0 = c.currentTime;
      for (const [ms, name] of [
        [220, "MAJ"],
        [1030, "TRI"],
        [2060, "PRÉAVIS PRESSE"],
        [2540, "DÉCHARGE"],
        [3240, "PRÉAVIS BIELLE"],
        [3700, "FRAPPE"],
        [4310, "MUET"],
        [4600, "MAJ MUET"],
      ]) {
        await new Promise((r) =>
          setTimeout(r, Math.max(0, ms - (c.currentTime - t0) * 1000)),
        );
        triggers.push([name, c.currentTime - t0]);
        if (name.startsWith("MAJ")) {
          a.playSfx("dash", 0.82);
          a.propulsion(false);
        } else if (name === "TRI") {
          a.playSfx("sort_success", 0.78);
          a.propulsion(true);
        } else if (name.startsWith("PRÉAVIS"))
          a.workSignal(name.endsWith("PRESSE"));
        else if (name === "MUET") {
          a.muted = true;
          a.syncGains();
        } else a.toolStroke(name === "DÉCHARGE", 0.87);
      }
      await new Promise((r) => setTimeout(r, 630));
      capture.onaudioprocess = null;
      a.masterGain.disconnect(capture);
      capture.disconnect();
      const pcm = new Int16Array(parts.reduce((s, b) => s + b.length, 0));
      let n = 0;
      for (const f of parts) {
        pcm.set(f, n);
        n += f.length;
      }
      a.muted = false;
      a.syncGains();
      const bytes = new Uint8Array(pcm.buffer);
      let raw = "";
      for (let i = 0; i < bytes.length; i += 4096)
        raw += String.fromCharCode(...bytes.subarray(i, i + 4096));
      return { rate: c.sampleRate, pcm: btoa(raw), triggers, samples: n };
    });
    const buf = Buffer.from(data.pcm, "base64");
    delete data.pcm;
    const rms = (lo, hi) => {
      let ss = 0,
        k = 0;
      for (
        let i = Math.round(lo * data.rate);
        i < Math.min(data.samples, hi * data.rate);
        i++
      ) {
        ss += (buf.readInt16LE(i * 2) / 32768) ** 2;
        k++;
      }
      return Math.sqrt(ss / Math.max(1, k));
    };
    data.rms = {
      manual: rms(0.22, 0.69),
      tri: rms(1.05, 1.54),
      press: rms(2.55, 2.82),
      bielle: rms(3.71, 4.08),
      mute: rms(4.73, 5.08),
    };
    assert(
      data.rms.manual > 0.002 &&
        data.rms.tri > 0.002 &&
        data.rms.press > 0.002 &&
        data.rms.bielle > 0.002 &&
        data.rms.mute < 0.0002,
      JSON.stringify(data.rms),
    );
    const ff = spawnSync(
      process.env.FFMPEG || "ffmpeg",
      [
        "-loglevel",
        "error",
        "-y",
        "-f",
        "s16le",
        "-ar",
        String(data.rate),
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
      { input: buf },
    );
    assert.equal(ff.status, 0);
    await save("timbres", {
      build: await run("build"),
      ...data,
      method:
        "Bus master Web Audio du lecteur, musique à zéro, stéréo sommée en mono, prise à vitesse réelle. Dernier déclenchement avec MUET.",
    });
    assert.deepEqual(errors, []);
  },
).catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
