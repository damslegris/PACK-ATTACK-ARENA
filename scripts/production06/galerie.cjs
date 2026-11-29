// Verify the served review from outside its checkout; an index alone is not
// proof of either image identity or playable/seekable local films.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  { execFileSync } = require("node:child_process"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright-core");
(async () => {
  const [player, base, out] = process.argv.slice(2),
    dir = path.resolve(player, "review/production06"),
    url = new URL("review/production06/", base),
    git = (...args) =>
      execFileSync("git", ["-C", player, ...args], { encoding: "utf8" }).trim();
  assert(!path.resolve(out).startsWith(path.resolve(player) + "/"));
  assert.equal(git("status", "--porcelain", "--ignored"), "");
  await fs.mkdir(path.dirname(out), { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1344, height: 860 } }),
      errors = [],
      origins = new Set(),
      checked = new Set();
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("request", (r) => origins.add(new URL(r.url()).origin));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const file = (n) => new URL(n, url).href,
      bytes = async (n) => {
        const r = await p.request.get(file(n));
        assert.equal(r.status(), 200, n);
        assert(
          (await r.body()).equals(await fs.readFile(path.join(dir, n))),
          n,
        );
        checked.add(n);
      };
    await p.goto(file("#17"));
    await p.waitForSelector("#cut:visible");
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.locator("#stations button").count(), 8);
    assert.equal(
      await p.locator('[data-id="17"]').getAttribute("aria-pressed"),
      "true",
    );
    const press = async (selector) => {
      const el = p.locator(selector);
      await el.focus();
      await p.keyboard.press("Enter");
    };
    let plateCount = 0;
    for (let id = 12; id <= 19; id++) {
      await press(`[data-id="${id}"]`);
      assert.equal(new URL(p.url()).hash, "#" + id);
      for (const mode of ["references", "avant", "apres"]) {
        await press(`[data-mode="${mode}"]`);
        assert.equal(
          await p.locator(`[data-mode="${mode}"]`).getAttribute("aria-pressed"),
          "true",
        );
        const n = `${mode}/${id}.jpg`,
          photo = await p.locator("#photo").evaluate(async (el) => {
            await el.decode();
            return [el.currentSrc, el.naturalWidth, el.naturalHeight];
          });
        assert.deepEqual(photo, [
          file(n),
          ...(mode === "references" ? [960, 556] : [1120, 648]),
        ]);
        assert.equal(await p.locator("#full").getAttribute("href"), n);
        await bytes(n);
        plateCount++;
      }
    }
    await press('[data-id="17"]');
    await p.locator("#photo").evaluate((el) => el.decode());
    await p.screenshot({
      type: "jpeg",
      quality: 87,
      path: path.resolve(path.dirname(out), "comparateur.jpg"),
    });
    const expected = JSON.parse(
        await fs.readFile(path.join(dir, "qa/media.json")),
      ),
      lap = JSON.parse(await fs.readFile(path.join(dir, "qa/montage.json"))),
      desk = JSON.parse(
        await fs.readFile(path.join(dir, "qa/demonstration.json")),
      );
    assert.equal(await p.locator("#chapters button").count(), 7);
    const media = [];
    for (const [k, id, t] of [
      [
        "passages",
        "course",
        lap.frames.findIndex((f) => f.ref === 17) / lap.fps,
      ],
      ["inspection", "solo", desk.chapters.at(-1).s],
    ]) {
      const n = k + ".mp4",
        r = await p.request.get(file(n), { headers: { Range: "bytes=0-255" } });
      assert.equal(r.status(), 206);
      assert.equal(r.headers()["content-type"], "video/mp4");
      assert.equal(
        r.headers()["content-range"],
        `bytes 0-255/${expected[k].bytes}`,
      );
      const block = await r.body();
      assert.equal(block.length, 256);
      assert.equal(block.toString("ascii", 4, 8), "ftyp");
      await bytes(n);
      const v = p.locator("#" + id),
        codec = await v.evaluate((el) =>
          el.canPlayType('video/mp4; codecs="avc1.42E01E"'),
        );
      let playback = null;
      if (codec) {
        await p.waitForFunction(
          (id) => Number.isFinite(document.getElementById(id).duration),
          id,
        );
        if (id === "course") await press("#cut");
        else {
          await p.locator("details summary").click();
          await press("#chapters li:last-child button");
        }
        await p.waitForFunction(
          ([id, t]) => {
            const v = document.getElementById(id);
            return (
              !v.paused &&
              v.readyState >= 2 &&
              v.currentTime > t + 0.08 &&
              v.currentTime < t + 4
            );
          },
          [id, t],
          { timeout: 25000 },
        );
        playback = await v.evaluate((el) => {
          el.pause();
          return {
            time: el.currentTime,
            duration: el.duration,
            size: [el.videoWidth, el.videoHeight],
          };
        });
        assert.deepEqual(playback.size, expected[k].size);
        assert(Math.abs(playback.duration - expected[k].seconds) < 0.05);
      }
      media.push({
        file: n,
        range: r.headers()["content-range"],
        codec,
        seek: t,
        playback,
      });
    }
    const bad = await p.request.head(file("passages.mp4"), {
      headers: { Range: "bytes=999999999999-" },
    });
    assert.equal(bad.status(), 416);
    const links = await p
      .locator("a[href]")
      .evaluateAll((list) => [...new Set(list.map((el) => el.href))]);
    for (const u of links) {
      assert.equal(new URL(u).origin, url.origin);
      assert((await p.request.head(u)).ok(), u);
    }
    for (const n of [
      "index.html",
      "regie.css",
      "regie.js",
      "manifest.json",
      "avant/prises.json",
      "apres/prises.json",
      "references/origine.json",
      "regie.jpg",
      "au-volant.jpg",
      "qa/montage.json",
      "qa/demonstration.json",
      "README.md",
      "conduite.md",
      "commandes.md",
      "performances.md",
    ])
      await bytes(n);
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual([...origins], [url.origin]);
    assert.deepEqual(errors, []);
    assert.equal(git("status", "--porcelain", "--ignored"), "");
    const report = {
      checkout: git("rev-parse", "HEAD"),
      browser: b.version(),
      sites: 8,
      plates: plateCount,
      matched: checked.size,
      keyboard: true,
      directLink: 17,
      chapters: desk.chapters.length,
      linksChecked: links.length,
      portraitWidth: 390,
      media,
      rangeOutside: bad.status(),
      errors,
    };
    await fs.writeFile(out, JSON.stringify(report, null, 2) + "\n");
    console.log(report);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
