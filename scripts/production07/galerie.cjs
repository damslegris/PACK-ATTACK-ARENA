// Read the already published checkout. Nothing is written inside the player.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright-core"),
  { execFileSync } = require("node:child_process");
(async () => {
  const [player, base, out] = process.argv.slice(2);
  const git = (...x) =>
      execFileSync("git", ["-C", player, ...x], { encoding: "utf8" }).trim(),
    dir = path.join(player, "review/production07"),
    url = new URL("review/production07/", base);
  assert(!path.resolve(out).startsWith(path.resolve(player) + "/"));
  assert.equal(git("status", "--porcelain", "--ignored"), "");
  await fs.mkdir(path.dirname(out), { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1392, height: 856 } }),
      errors = [],
      checked = new Set(),
      loads = new Set();
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("request", (r) => loads.add(new URL(r.url()).origin));
    const bytes = async (f) => {
      const r = await p.request.get(new URL(f, url).href);
      assert.equal(r.status(), 200, f);
      assert((await r.body()).equals(await fs.readFile(path.join(dir, f))), f);
      checked.add(f);
    };
    await p.goto(url.href + "#23");
    await p.waitForSelector("#cut:visible");
    assert.equal(
      await p.locator('[data-id="23"]').getAttribute("aria-pressed"),
      "true",
    );
    const activate = async (k) => {
      await p.locator(k).focus();
      await p.keyboard.press("Enter");
    };
    for (const id of [20, 21, 22, 23]) {
      await activate(`[data-id="${id}"]`);
      for (const mode of ["reperes", "avant", "apres"]) {
        await activate(`[data-mode="${mode}"]`);
        assert.equal(
          await p.locator("#full").getAttribute("href"),
          `${mode}/${id}.jpg`,
        );
        await p.waitForFunction(
          () =>
            document.querySelector("#photo").complete &&
            document.querySelector("#photo").naturalWidth > 1000,
        );
        await bytes(`${mode}/${id}.jpg`);
      }
    }
    const art = await p
      .locator(".contact-sheet a")
      .evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    assert.equal(art.length, 6);
    for (const f of [
      ...art,
      "manifest.json",
      "avant/prises.json",
      "apres/prises.json",
      "qa/media.json",
      "README.md",
      "commandes.md",
      "validation.md",
      "atelier.js",
      "atelier.css",
      "index.html",
    ])
      await bytes(f);
    const clips = JSON.parse(
      await fs.readFile(path.join(dir, "qa/media.json")),
    );
    const plays = [];
    for (const [id, file] of [
      ["presses", "presses"],
      ["impacteurs", "impacteurs"],
      ["dieu", "camera-dieu"],
    ]) {
      const media = id === "dieu" ? "camera-dieu" : id,
        f = file + ".mp4",
        chap = clips[media].chapters.at(-1);
      if (id === "dieu") {
        await p.locator("summary").click();
        await activate("#chapters li:last-child button");
      } else {
        await activate(`[data-id="${id === "presses" ? 23 : 21}"]`);
        await activate("#cut");
        if (id === "impacteurs") await activate("#strike");
      }
      await p.waitForFunction(
        ({ id, t }) => {
          const v = document.getElementById(id);
          return !v.paused && v.readyState >= 2 && v.currentTime >= t;
        },
        { id, t: chap.t },
        { timeout: 25000 },
      );
      const v = await p.locator("#" + id).evaluate((v) => {
        const s = [v.currentTime, v.duration, v.videoWidth, v.videoHeight];
        v.pause();
        return s;
      });
      assert(Math.abs(v[1] - clips[media].seconds) < 0.13);
      await bytes(f);
      const r = await p.request.get(new URL(f, url).href, {
        headers: { Range: "bytes=10-74" },
      });
      assert.equal(r.status(), 206);
      assert(
        (await r.body()).equals(
          (await fs.readFile(path.join(dir, f))).subarray(10, 75),
        ),
      );
      const bad = await p.request.get(new URL(f, url).href, {
        headers: { Range: "bytes=999999999-" },
      });
      assert.equal(bad.status(), 416);
      plays.push({
        id,
        t: chap.t,
        v,
        range: r.status(),
        invalid: bad.status(),
      });
    }
    await activate('[data-id="22"]');
    await p.evaluate(() => scrollTo(0, 0));
    await p.screenshot({
      path: path.join(path.dirname(out), "comparateur.jpg"),
      quality: 89,
    });
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual([...loads], [url.origin]);
    assert.deepEqual(errors, []);
    assert.equal(git("status", "--porcelain", "--ignored"), "");
    await fs.writeFile(
      out,
      JSON.stringify(
        {
          checkout: git("rev-parse", "HEAD"),
          browser: b.version(),
          plates: 12,
          fullViews: 6,
          verified: [...checked],
          plays,
          mobile: 390,
          deepLink: 23,
          errors,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(
      "Dossier 07 : douze plaques, six tirages, trois films lisibles et adressables.",
      git("rev-parse", "--short", "HEAD"),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
