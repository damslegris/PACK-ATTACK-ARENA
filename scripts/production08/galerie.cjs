// Read the published salon from the clean checkout, using its normal HTTP
// server. Exercise the selectors, decode their actual images, seek the movies
// and compare served evidence bytes with the files in that checkout.
const fs = require("node:fs/promises");
const path = require("node:path");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const { chromium } = require("playwright-core");
const [root, base, out] = process.argv.slice(2);
const dir = path.join(root, "review/production08");
const url = new URL("review/production08/", base);
const git = (...args) =>
  execFileSync("git", ["-C", root, ...args], { encoding: "utf8" }).trim();
const sha = (b) => createHash("sha256").update(b).digest("hex");
(async () => {
  assert.equal(git("status", "--porcelain", "--ignored"), "");
  assert(!path.resolve(out).startsWith(path.resolve(root) + "/"));
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const errors = [],
      origins = new Set(),
      verified = new Set(),
      plays = [];
    const p = await b.newPage({
      viewport: { width: 1220, height: 820 },
      deviceScaleFactor: 1,
    });
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.url().startsWith("http")) origins.add(new URL(r.url()).origin);
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await p.goto(url.href);
    await p.evaluate(() => document.fonts.ready);
    const lib = JSON.parse(
      await fs.readFile(path.join(dir, "qa/media.json"), "utf8"),
    );
    const check = async (file) => {
      if (verified.has(file)) return;
      const r = await p.request.get(new URL(file, url).href);
      assert.equal(r.status(), 200, file);
      const body = await r.body(),
        local = await fs.readFile(path.resolve(dir, file));
      assert.equal(sha(body), sha(local), file);
      if (lib[file]) assert.equal(sha(body), lib[file].sha256, file);
      verified.add(file);
      await r.dispose();
    };
    const decode = async (id, exp) => {
      const src = await p.locator(id).evaluateAll(async (imgs) =>
        Promise.all(
          imgs.map(async (im) => {
            im.loading = "eager";
            await im.decode();
            if (!im.naturalWidth || !im.naturalHeight) throw Error(im.src);
            return im.src;
          }),
        ),
      );
      assert.deepEqual(
        src,
        exp.map((f) => new URL(f, url).href),
      );
      for (const f of exp) await check(f);
    };
    const choose = (id, k) => p.locator("#" + id).selectOption(String(k));
    for (let i = 1; i <= 6; i++) {
      await choose("team", i - 1);
      for (let j = 1; j <= 4; j++) {
        await choose("wrap", j - 1);
        for (let k = 0; k < 4; k++) {
          await choose("angle", k);
          await decode(
            "#pair-studio img",
            ["07", "08"].map((e) => `studio/${e}/${i}-${j}-${k}.jpg`),
          );
        }
      }
      for (const e of ["07", "08"]) {
        const f = `planches/${e}/equipe-0${i}.jpg`;
        assert.equal(await p.locator("#plate" + e).getAttribute("href"), f);
        await check(f);
      }
      const pose = await p.locator("#pose08").getAttribute("href");
      assert.equal(pose, `route/poses/depart-${i}.jpg`);
      await check(pose);
    }
    for (const k of [
      "sertir",
      "bielles",
      "robot",
      "convoyeur",
      "carton",
      "descente",
      "portique",
    ]) {
      await choose("machine", k);
      await decode(
        "#pair-atelier img",
        ["07", "08"].map((e) => `atelier/${e}/${k}.jpg`),
      );
    }
    for (let i = 0; i <= 9; i++) {
      await choose("sector", i);
      await decode(
        "#pair-route img",
        ["07", "08"].map(
          (e) => `route/${e}/${i ? "secteur-" + i : "grille"}.jpg`,
        ),
      );
    }
    for (const [i, f] of [
      "route/obturation-0.jpg",
      "route/obturation-0.55.jpg",
      "route/08/super.jpg",
      "route/obturation-1.45.jpg",
    ].entries()) {
      await p.locator("#gains button").nth(i).click();
      await decode("#gain", [f]);
      assert.equal(await p.locator("#gain-link").getAttribute("href"), f);
    }
    async function seek(sel, file) {
      const result = await p.locator(sel).evaluate(async (v, file) => {
        v.muted = true;
        v.preload = "auto";
        if (v.readyState < 1)
          await new Promise((res, rej) => {
            v.addEventListener("loadedmetadata", res, { once: true });
            v.addEventListener("error", () => rej(Error("metadata " + file)), {
              once: true,
            });
            v.load();
          });
        v.currentTime = v.duration * 0.62;
        await v.play();
        if (v.readyState < 2)
          await new Promise((res) =>
            v.addEventListener("loadeddata", res, { once: true }),
          );
        await new Promise((res) => setTimeout(res, 100));
        v.pause();
        return {
          src: v.currentSrc,
          seconds: v.duration,
          t: v.currentTime,
          decoded: v.readyState,
          dimensions:
            v instanceof HTMLVideoElement
              ? [v.videoWidth, v.videoHeight]
              : null,
        };
      }, file);
      assert.equal(result.src, new URL(file, url).href);
      assert(result.t >= result.seconds * 0.62 - 0.12);
      assert(Math.abs(result.seconds - lib[file].seconds) < 0.12);
      if (result.dimensions) assert(result.dimensions.every((n) => n > 0));
      await check(file);
      const h = await p.request.get(result.src, {
        headers: { Range: "bytes=10-74" },
      });
      const range = h.status();
      assert.equal(range, 206);
      assert.equal(
        h.headers()["content-type"],
        result.dimensions ? "video/mp4" : "audio/mp4",
      );
      assert(
        (await h.body()).equals(
          (await fs.readFile(path.join(dir, file))).subarray(10, 75),
        ),
      );
      await h.dispose();
      const bad = await p.request.get(result.src, {
        headers: { Range: "bytes=999999999-" },
      });
      const invalid = bad.status();
      await bad.dispose();
      assert.equal(invalid, 416);
      plays.push({
        file,
        seconds: result.seconds,
        time: result.t,
        dimensions: result.dimensions,
        range,
        invalid,
      });
    }
    for (const [i, k] of ["regime", "manuel", "tri", "course"].entries()) {
      await p.locator("#clip-list button").nth(i).click();
      assert.equal(
        await p.locator("#clip-list button[aria-pressed=true]").count(),
        1,
      );
      await seek("#cinema", `cinema/${k}.mp4`);
    }
    await seek("#regie video", "regie/navigation.mp4");
    await p.locator("#studio summary").click();
    await seek("#studio video", "cinema/tournette.mp4");
    await p.locator("#projection summary").click();
    await seek("#projection audio", "cinema/timbres.m4a");
    for (const f of [
      "index.html",
      "salon.js",
      "salon.css",
      "validation.md",
      "qa/recu-lecteur.json",
      "qa/course-08.jsonl",
      "qa/selections-course.json",
      "../../ART_HANDOFF.md",
      "../../scripts/production08/README.md",
      "../../references/09.png",
    ])
      await check(f);
    await p.locator("#clip-list button").nth(2).click();
    await p.evaluate(() => {
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
    });
    await p.screenshot({
      type: "jpeg",
      quality: 89,
      path: path.join(out, "salon.jpg"),
    });
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "portrait overflow",
    );
    assert.deepEqual([...origins], [url.origin]);
    assert.deepEqual(errors, []);
    assert.equal(git("status", "--porcelain", "--ignored"), "");
    const report = {
      checkout: git("rev-parse", "HEAD"),
      browser: b.version(),
      imagesStudio: 192,
      planches: 12,
      pairesAtelier: 7,
      pairesPiste: 10,
      posesEnCourse: 6,
      mobile: 390,
      verified: [...verified].sort(),
      plays,
      errors,
    };
    await fs.writeFile(
      path.join(out, "galerie.json"),
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(
      report.checkout,
      verified.size,
      "ressources reçues,",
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
