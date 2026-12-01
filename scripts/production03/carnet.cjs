// Smoke-test the review that ships beside (not inside) the player. No tool
// dependencies belong in that checkout; output may be a temporary directory.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright-core");
const [url, out] = process.argv.slice(2);
(async () => {
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await p.goto(url);
    await p.evaluate(() => document.fonts.ready);
    const nav = p.locator("nav button");
    assert.equal(await nav.count(), 8);
    for (let i = 0; i < 8; i++) {
      await nav.nth(i).click();
      const row = await p.evaluate(async () => {
        const images = [...document.querySelectorAll(".plate img")];
        await Promise.all(images.map((im) => im.decode()));
        return images.map((im) => [
          new URL(im.src).pathname.split("/").slice(-2).join("/"),
          im.naturalWidth,
          im.naturalHeight,
        ]);
      });
      const id = `0${i + 1}-0${i + 2}.jpg`;
      assert.deepEqual(row, [
        [`before/${id}`, 1440, 810],
        [`after/${id}`, 1440, 810],
      ]);
      assert.equal(await nav.nth(i).getAttribute("aria-pressed"), "true");
    }
    await nav.nth(4).click();
    const slide = p.locator("#cut");
    await slide.focus();
    await p.keyboard.press("Home");
    await p.keyboard.press("ArrowRight");
    assert.equal(
      await p
        .locator(".plate")
        .evaluate((el) => el.style.getPropertyValue("--cut")),
      "1%",
    );
    const thumbs = await p.locator(".shots img").evaluateAll(async (ims) => {
      for (const im of ims) im.loading = "eager";
      await Promise.all(ims.map((im) => im.decode()));
      return ims.length;
    });
    assert(thumbs >= 11);
    const stream = await p.locator("video").evaluate(async (v) => {
      const r = await fetch(v.currentSrc || v.src, {
        headers: { Range: "bytes=0-255" },
      });
      if (!r.ok) throw Error("media " + r.status);
      const reader = r.body.getReader(),
        first = await reader.read();
      await reader.cancel();
      return {
        mime: r.headers.get("Content-Type"),
        status: r.status,
        range: r.headers.get("Content-Range"),
        box: String.fromCharCode(...first.value.slice(4, 8)),
        codecSupport: v.canPlayType('video/mp4; codecs="avc1.42E01E"'),
        seconds: Number.isFinite(v.duration) ? v.duration : null,
      };
    });
    assert.equal(stream.box, "ftyp");
    assert.equal(stream.status, 206);
    assert.match(stream.range, /^bytes 0-255\/[0-9]+$/);
    assert.equal(stream.mime, "video/mp4");
    if (stream.codecSupport) {
      await p.waitForFunction(() =>
        Number.isFinite(document.querySelector("video").duration),
      );
      await p.locator('.chapters a[href$="#t=68"]').click();
      await p.waitForFunction(
        () => {
          const v = document.querySelector("video");
          return (
            v &&
            !v.paused &&
            v.readyState >= 2 &&
            v.currentTime > 68.12 &&
            v.currentTime < 75
          );
        },
        null,
        { timeout: 20000 },
      );
      stream.chapterPlayback = await p.locator("video").evaluate((v) => {
        v.pause();
        return {
          time: v.currentTime,
          width: v.videoWidth,
          height: v.videoHeight,
        };
      });
      assert.equal(stream.chapterPlayback.width, 896);
    }
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual(errors, []);
    await fs.writeFile(
      path.join(out, "carnet.json"),
      JSON.stringify(
        {
          selectedPairs: 8,
          slider: true,
          thumbs,
          stream,
          portraitWidth: 390,
          errors,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(thumbs, "route plates, eight pairs, film and mobile layout OK");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
