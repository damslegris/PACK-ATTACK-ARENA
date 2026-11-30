// Normal HTTP + clean GitHub checkout. Exercise the actual selectors and
// playback; a 200 on the index is neither an image nor a video receipt.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { execFileSync } = require("node:child_process"),
  { createHash } = require("node:crypto"),
  { chromium } = require("playwright-core");
const [root, base, out] = process.argv.slice(2),
  url = new URL("review/production09/", base),
  D = path.resolve(root, "review/production09"),
  git = (...a) =>
    execFileSync("git", ["-C", root, ...a], { encoding: "utf8" }).trim(),
  sha = (b) => createHash("sha256").update(b).digest("hex");
(async () => {
  assert.equal(git("status", "--porcelain", "--ignored"), "");
  assert(!path.resolve(out).startsWith(path.resolve(root) + "/"));
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1250, height: 805 } }),
      seen = new Set(),
      errors = [],
      plays = [],
      verified = new Set(),
      lib = JSON.parse(await fs.readFile(path.join(D, "qa/media.json")));
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      seen.add(new URL(r.url()).origin);
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await p.goto(url.href);
    await p.evaluate(() => document.fonts.ready);
    async function check(f) {
      if (verified.has(f)) return;
      const r = await p.request.get(new URL(f, url).href);
      assert.equal(r.status(), 200, f);
      const h = sha(await r.body());
      assert.equal(h, sha(await fs.readFile(path.resolve(D, f))), f);
      if (lib[f]) assert.equal(h, lib[f].sha256);
      verified.add(f);
      await r.dispose();
    }
    const choose = (id, v) => p.selectOption("#" + id, String(v));
    let pairs = 0;
    async function inspect(section, name) {
      for (const [ed, id] of [
        ["08", "old"],
        ["09", "new"],
      ]) {
        const f = `${section}/${ed}/${name}.jpg`;
        assert.equal(
          await p.locator("#" + id + "-link").getAttribute("href"),
          f,
        );
        const size = await p.locator("#" + id).evaluate(async (im) => {
          await im.decode();
          return [im.naturalWidth, im.naturalHeight];
        });
        assert(size.every((n) => n >= 500));
        await check(f);
      }
      pairs++;
    }
    for (let n = 1; n <= 6; n++) {
      await choose("body", n);
      for (let i = 0; i < 8; i++) {
        await choose("proof", i);
        await inspect(
          "studio",
          i < 4 ? `${n}-1-${i}` : i === 4 ? `detail-${n}` : `${n}-${i - 3}-1`,
        );
      }
    }
    for (const sec of ["piste", "atelier"]) {
      await choose("collection", sec);
      const values = await p
        .locator("#proof option")
        .evaluateAll((o) => o.map((n) => n.value));
      assert.equal(values.length, sec === "piste" ? 13 : 7);
      for (const v of values) {
        await choose("proof", v);
        await inspect(sec, v);
      }
    }
    await p.click("#next");
    assert.equal(await p.inputValue("#proof"), "portique");
    await p.click("#prev");
    assert.equal(await p.inputValue("#proof"), "descente");
    async function seek(sel, k) {
      const rec = await p.locator(sel).evaluate(async (v) => {
        v.muted = true;
        v.preload = "auto";
        if (!v.readyState) {
          const start = new Promise((a, b) => {
            v.addEventListener("loadedmetadata", a, { once: true });
            v.addEventListener("error", b, { once: true });
          });
          v.load();
          await start;
        }
        const sec = v.duration;
        v.currentTime = sec * 0.53;
        await v.play();
        await new Promise((res) => setTimeout(res, 100));
        v.pause();
        return {
          src: v.currentSrc,
          seconds: sec,
          t: v.currentTime,
          dimensions:
            v instanceof HTMLVideoElement
              ? [v.videoWidth, v.videoHeight]
              : null,
        };
      });
      assert.equal(rec.src, new URL(k, url).href);
      assert(
        Math.abs(rec.seconds - lib[k].seconds) < 0.13 &&
          rec.t >= 0.53 * rec.seconds - 0.12,
      );
      if (rec.dimensions) assert(rec.dimensions.every((b) => b > 0));
      await check(k);
      const r = await p.request.get(rec.src, {
        headers: { Range: "bytes=10-74" },
      });
      assert.equal(r.status(), 206);
      assert(
        (await r.body()).equals(
          (await fs.readFile(path.resolve(D, k))).subarray(10, 75),
        ),
      );
      await r.dispose();
      const bad = await p.request.get(rec.src, {
        headers: { Range: "bytes=999999999-" },
      });
      assert.equal(bad.status(), 416);
      await bad.dispose();
      plays.push({
        file: k,
        seconds: rec.seconds,
        t: rec.t,
        dimensions: rec.dimensions,
        range: 206,
        invalid: 416,
      });
    }
    for (const [i, k] of [
      "tri",
      "manuel",
      "regime",
      "rafale",
      "course",
    ].entries()) {
      await p.locator("#films button").nth(i).click();
      assert.equal(
        await p.locator("#films button[aria-pressed=true]").count(),
        1,
      );
      await seek("#movie", `cinema/${k}.mp4`);
    }
    await seek("audio", "cinema/timbres.m4a");
    for (const f of [
      "index.html",
      "salle.js",
      "salle.css",
      "README.md",
      "validation.md",
      "cout.md",
      "qa/recu-lecteur.json",
      "qa/course-09.jsonl",
      "qa/cotes.json",
      "planches/etude.jpg",
      "planches/fermetures.jpg",
      "planches/emballages.jpg",
      "paddock/1440x900.jpg",
      "paddock/390x844.jpg",
      "../../blender/production09/README.md",
    ])
      await check(f);
    // Also receive the full local dossier: on-set rejects, source readings,
    // paired plates, command logs and proof captions, not just their posters.
    async function inventory(rel) {
      const entries = await fs.readdir(path.join(D, rel), {
        withFileTypes: true,
      });
      for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
        const f = path.posix.join(rel, e.name);
        if (e.isDirectory()) await inventory(f);
        else {
          assert(e.isFile(), f);
          await check(f);
        }
      }
    }
    await inventory("");
    await choose("collection", "studio");
    await choose("body", 1);
    await choose("proof", 4);
    await p.evaluate(() => {
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
    });
    await p.screenshot({
      path: path.join(out, "salon.jpg"),
      quality: 89,
      type: "jpeg",
    });
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual([...seen], [url.origin]);
    assert.deepEqual(errors, []);
    assert.equal(git("status", "--porcelain", "--ignored"), "");
    const report = {
      checkout: git("rev-parse", "HEAD"),
      browser: b.version(),
      pairs,
      mobile: 390,
      plays,
      verified: [...verified].sort(),
      errors,
    };
    await fs.writeFile(
      path.join(out, "galerie.json"),
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(
      report.checkout,
      pairs,
      "paires",
      verified.size,
      "ressources",
      plays.length,
      "médias lus",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
