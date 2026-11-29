const { spawn } = require("node:child_process"),
  { once } = require("node:events"),
  assert = require("node:assert/strict");
module.exports = async function projection(page, file) {
  const c = await page.context().newCDPSession(page),
    enc = spawn(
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
        "10",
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
        "20",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        file,
      ],
      { stdio: ["pipe", "ignore", "inherit"] },
    ),
    done = once(enc, "close");
  return {
    async frame() {
      const { data } = await c.send("Page.captureScreenshot", {
        format: "jpeg",
        quality: 87,
        fromSurface: true,
      });
      if (!enc.stdin.write(Buffer.from(data, "base64")))
        await once(enc.stdin, "drain");
    },
    async finish() {
      enc.stdin.end();
      assert.equal((await done)[0], 0);
    },
    abort() {
      enc.kill();
    },
  };
};
