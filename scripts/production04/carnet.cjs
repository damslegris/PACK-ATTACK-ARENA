// Serve a clean checkout with the ordinary local server. Read the same UI
// and byte ranges a Mac reviewer gets; do not drive the game in this check.
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { chromium } = require("playwright-core");
(async () => {
  const [base, out, checkoutRoot] = process.argv.slice(2);
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1152, height: 768 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const url = new URL("review/production04/", base);
    await p.goto(url.href);
    await p.locator("#station option").first().waitFor({ state: "attached" });
    const rows = await p.evaluate(async () =>
      (await fetch("prises.json")).json(),
    );
    assert.equal(rows.length, 14);
    assert.equal(await p.locator("#station option").count(), rows.length);
    for (const [i, [id, sector, title, , detail]] of rows.entries()) {
      await p.selectOption("#station", String(i));
      assert.equal(await p.locator("#title").innerText(), title);
      assert.equal(await p.locator("#sector").innerText(), sector);
      assert.equal(await p.locator("details").evaluate((e) => e.open), false);
      await p.locator("summary").click();
      const images = await p.evaluate(
        async () =>
          await Promise.all(
            ["#avant", "#apres", "#organe"].map(async (s) => {
              const e = document.querySelector(s);
              await e.decode();
              return [e.currentSrc, e.naturalWidth];
            }),
          ),
      );
      assert.deepEqual(
        images.map((x) => x[1]),
        [1280, 1280, 1088],
      );
      assert.deepEqual(
        images.map((x) => x[0].replace(url.href, "")),
        [`avant/${id}.jpg`, `apres/${id}.jpg`, `atelier/${detail}.jpg`],
      );
      assert.deepEqual(
        await p
          .locator(".originals a")
          .evaluateAll((a) => a.map((el) => el.href)),
        images.slice(0, 2).map((x) => x[0]),
      );
    }
    await p.click("#next");
    assert.equal(await p.locator("#station").inputValue(), "0");
    await p.click("#prev");
    assert.equal(await p.locator("#station").inputValue(), "13");
    for (const [key, expected] of [
      ["Home", "0%"],
      ["End", "100%"],
      ["ArrowLeft", "99%"],
    ]) {
      await p.locator("#split").press(key);
      assert.equal(
        await p
          .locator("#pair")
          .evaluate((e) => e.style.getPropertyValue("--split")),
        expected,
      );
    }
    const media = [];
    const videos = p.locator("video");
    assert.equal(await videos.count(), 2);
    for (let i = 0; i < 2; i++) {
      const v = videos.nth(i),
        info = await v.evaluate(async (e) => {
          const resp = await fetch(e.src, {
              headers: { Range: "bytes=0-255" },
            }),
            buf = await resp.arrayBuffer();
          return {
            file: e.src.split("/").pop(),
            status: resp.status,
            range: resp.headers.get("Content-Range"),
            bytes: buf.byteLength,
            box: String.fromCharCode(...new Uint8Array(buf, 4, 4)),
            codec: e.canPlayType('video/mp4; codecs="avc1.42E01E"'),
          };
        });
      assert.equal(info.status, 206);
      assert.match(info.range, /^bytes 0-255\/[0-9]+$/);
      assert.equal(info.bytes, 256);
      assert.equal(info.box, "ftyp");
      const expected =
        i === 0
          ? await p.evaluate(async () => {
              const f = await (await fetch("qa/film.json")).json();
              return {
                seconds: f.seconds,
                at: f.rows.findIndex((r) => r[2] <= -1285) / 10,
              };
            })
          : { seconds: 160 / 12, at: 6 };
      if (info.codec) {
        await p.waitForFunction(
          (i) =>
            Number.isFinite(document.querySelectorAll("video")[i].duration),
          i,
        );
        if (!i) {
          const chapters = p.locator("#chapitres button");
          assert.equal(await chapters.count(), 6);
          await chapters.last().click();
        } else
          await v.evaluate(async (e) => {
            e.currentTime = 6;
            await e.play();
          });
        await p.waitForFunction(
          ([i, min]) => {
            const v = document.querySelectorAll("video")[i];
            return (
              !v.paused &&
              v.readyState >= 2 &&
              v.currentTime > min + 0.06 &&
              v.currentTime < min + 5
            );
          },
          [i, expected.at],
          { timeout: 25000 },
        );
        info.playback = await v.evaluate((v) => {
          v.pause();
          return {
            seconds: v.duration,
            time: v.currentTime,
            width: v.videoWidth,
            height: v.videoHeight,
          };
        });
        assert.equal(info.playback.width, 896);
        assert.equal(info.playback.height, 504);
        assert(Math.abs(info.playback.seconds - expected.seconds) < 0.1);
      }
      media.push(info);
    }
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const links = await p
      .locator("main a, nav a")
      .evaluateAll((a) => [...new Set(a.map((e) => e.href.split("#")[0]))]);
    for (const link of links) {
      const r = await p.request.head(link);
      assert(r.ok(), link);
    }
    // The error is intentional. Use an API request so it isn't misreported as
    // a console failure in the gallery.
    const bad = await p.request.head(new URL(media[0].file, url).href, {
      headers: { Range: "bytes=999999999999-" },
    });
    assert.equal(bad.status(), 416);
    assert.deepEqual(errors, []);
    const report = {
      selectedPairs: rows.length,
      originals: 28,
      details: 14,
      wrap: true,
      keyboardDivider: true,
      chapters: await p.locator("#chapitres button").allTextContents(),
      media,
      rangeOutside: bad.status(),
      linksChecked: links.length,
      portraitWidth: 390,
      errors,
    };
    if (checkoutRoot) {
      const { execFileSync } = require("node:child_process");
      const path = require("node:path");
      const git = (...args) =>
        execFileSync("git", ["-C", checkoutRoot, ...args], {
          encoding: "utf8",
        }).trim();
      assert.equal(git("status", "--porcelain", "--ignored"), "");
      const dir = path.join(checkoutRoot, "review/production04");
      for (const name of [
        "index.html",
        "registre.js",
        "registre.css",
        "prises.json",
        "qa/film.json",
      ]) {
        const served = await p.request.get(new URL(name, url).href);
        assert(served.ok(), name);
        assert.deepEqual(
          await served.body(),
          await fs.readFile(path.join(dir, name)),
          name,
        );
      }
      report.checkout = git("rev-parse", "HEAD");
    }
    await fs.writeFile(out, JSON.stringify(report, null, 2) + "\n");
    console.log(JSON.stringify(report));
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
