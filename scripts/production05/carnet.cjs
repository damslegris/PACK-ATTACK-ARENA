// Receipt for the delivered gallery, not the WebGL perf harness. Launch from
// the tool checkout; PLAYER stays untouched and need not have node_modules.
const assert = require("node:assert/strict"),
  fs = require("node:fs/promises"),
  path = require("node:path");
const { execFileSync } = require("node:child_process"),
  { chromium } = require("playwright-core");
(async () => {
  const [base, output, player] = process.argv.slice(2);
  const url = new URL("review/production05/", base),
    dir = path.resolve(player, "review/production05");
  const git = (...args) =>
    execFileSync("git", ["-C", player, ...args], { encoding: "utf8" }).trim();
  assert(!path.resolve(output).startsWith(path.resolve(player) + "/"));
  assert.equal(git("status", "--porcelain", "--ignored"), "");
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1152, height: 768 } }),
      errors = [],
      origins = new Set();
    p.on("request", (r) => {
      if (r.url().startsWith("http")) origins.add(new URL(r.url()).origin);
    });
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const checked = new Set();
    const bytes = async (file) => {
      const res = await p.request.get(new URL(file, url).href);
      assert(res.ok(), file);
      assert.deepEqual(
        await res.body(),
        await fs.readFile(path.join(dir, file)),
        file,
      );
      checked.add(file);
    };
    await p.goto(url.href);
    const select = p.locator("#stations");
    await p.locator("#stations option").last().waitFor({ state: "attached" });
    const takes = JSON.parse(await fs.readFile(path.join(dir, "prises.json")));
    assert.equal(takes.length, 15);
    assert.equal(await select.locator("option").count(), takes.length);
    for (const [i, [id, , title, note]] of takes.entries()) {
      await select.selectOption(String(i));
      assert.equal(await p.locator("#stitle").innerText(), title);
      assert.equal(await p.locator("#snote").innerText(), note);
      for (const [button, folder, badge] of [
        ["#old", "avant", "04"],
        ["#new", "apres", "05"],
      ]) {
        await p.locator(button).focus();
        await p.keyboard.press("Enter");
        assert.equal(
          await p.locator(button).getAttribute("aria-pressed"),
          "true",
        );
        assert.equal(await p.locator("#badge").innerText(), badge);
        const picture = await p.locator("#plate").evaluate(async (el) => {
          await el.decode();
          return [el.currentSrc, el.naturalWidth, el.naturalHeight];
        });
        const file = `${folder}/${id}.jpg`;
        assert.deepEqual(picture, [new URL(file, url).href, 1280, 720]);
        assert.equal(await p.locator("#original").getAttribute("href"), file);
        await bytes(file);
      }
    }
    await p.click("#next");
    assert.equal(await select.inputValue(), "0");
    await p.click("#prev");
    assert.equal(await select.inputValue(), String(takes.length - 1));
    const chapters = JSON.parse(
        await fs.readFile(path.join(dir, "chapitres.json")),
      ),
      film = JSON.parse(await fs.readFile(path.join(dir, "qa/film.json"))),
      media = [];
    assert.equal(await p.locator("#chapters button").count(), chapters.length);
    assert.equal(chapters.length, 7);
    for (const [i, [id, name, at, seconds]] of [
      ["#film", "course-integrale.mp4", chapters.at(-1).at, film.seconds],
      ["#reel", "peloton.mp4", 6, 160 / 12],
    ].entries()) {
      const video = p.locator(id),
        api = await p.request.get(new URL(name, url).href, {
          headers: { Range: "bytes=0-255" },
        }),
        range = api.headers()["content-range"],
        block = await api.body();
      assert.equal(await video.getAttribute("src"), name);
      assert.equal(api.status(), 206);
      assert.equal(block.length, 256);
      assert.equal(block.toString("ascii", 4, 8), "ftyp");
      assert.equal(
        range,
        `bytes 0-255/${(await fs.stat(path.join(dir, name))).size}`,
      );
      const codec = await video.evaluate((v) =>
        v.canPlayType('video/mp4; codecs="avc1.42E01E"'),
      );
      const info = { file: name, status: api.status(), range, codec };
      if (codec) {
        await p.waitForFunction(
          (id) => Number.isFinite(document.querySelector(id).duration),
          id,
        );
        if (i === 0) await p.locator("#chapters button").last().click();
        else
          await video.evaluate(async (v, t) => {
            v.currentTime = t;
            await v.play();
          }, at);
        await p.waitForFunction(
          ([id, t]) => {
            const v = document.querySelector(id);
            return (
              !v.paused &&
              v.readyState >= 2 &&
              v.currentTime > t + 0.06 &&
              v.currentTime < t + 5
            );
          },
          [id, at],
          { timeout: 25000 },
        );
        info.playback = await video.evaluate((v) => {
          v.pause();
          return {
            time: v.currentTime,
            seconds: v.duration,
            width: v.videoWidth,
            height: v.videoHeight,
          };
        });
        assert.deepEqual(
          [info.playback.width, info.playback.height],
          [896, 504],
        );
        assert(Math.abs(info.playback.seconds - seconds) < 0.1);
      }
      media.push(info);
    }
    const outside = await p.request.head(new URL(media[0].file, url).href, {
      headers: { Range: "bytes=999999999999-" },
    });
    assert.equal(outside.status(), 416);
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    for (const file of [
      "index.html",
      "carnet.css",
      "carnet.js",
      "prises.json",
      "chapitres.json",
      "qa/film.json",
      "qa/comparaison.json",
    ])
      await bytes(file);
    const links = await p
      .locator("a[href]")
      .evaluateAll((els) => [
        ...new Set(els.map((el) => el.href.split("#")[0])),
      ]);
    for (const href of links) assert((await p.request.head(href)).ok(), href);
    assert.deepEqual([...origins], [url.origin]);
    assert.deepEqual(errors, []);
    assert.equal(git("status", "--porcelain", "--ignored"), "");
    const scoreRows = await p.locator("#board tbody tr").count();
    assert.equal(scoreRows, 6);
    const report = {
      scoreRows,
      checkout: git("rev-parse", "HEAD"),
      browser: b.version(),
      pairs: takes.length,
      keyboardToggle: true,
      wrap: true,
      matchedFiles: checked.size,
      chapters,
      media,
      rangeOutside: outside.status(),
      portraitWidth: 390,
      linksChecked: links.length,
      errors,
    };
    await fs.writeFile(output, JSON.stringify(report, null, 2) + "\n");
    console.log(JSON.stringify(report));
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
