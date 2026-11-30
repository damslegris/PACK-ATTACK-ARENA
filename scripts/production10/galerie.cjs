// Outside a clean installed player: exercise the real UI and read the media
// byte ranges. Files on disk are the reference, not an earlier working copy.
const fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { execFileSync } = require("node:child_process"),
  { createHash } = require("node:crypto"),
  { chromium } = require("playwright-core");
const [root, base, out] = process.argv.slice(2),
  D = path.resolve(root, "review/production10"),
  url = new URL("review/production10/", base),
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
      errors = [],
      verified = new Set(),
      pairs = [],
      media = [],
      origins = new Set();
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.on("response", (r) => {
      const u = new URL(r.url());
      if (["http:", "https:"].includes(u.protocol)) origins.add(u.origin);
      if (r.status() >= 400) errors.push(r.status() + " " + u.href);
    });
    await p.goto(url.href);
    await p.evaluate(() => document.fonts.ready);
    const check = async (f) => {
      if (verified.has(f)) return;
      const r = await p.request.get(new URL(f, url).href);
      try {
        assert.equal(r.status(), 200, f);
        assert.equal(
          sha(await r.body()),
          sha(await fs.readFile(path.resolve(D, f))),
          f,
        );
        verified.add(f);
      } finally {
        await r.dispose();
      }
    };
    const values = (id) =>
      p.locator(`#${id} option`).evaluateAll((o) => o.map((v) => v.value));
    const dims = (sel) =>
      p.locator(sel).evaluate(async (im) => {
        await im.decode();
        return [im.naturalWidth, im.naturalHeight];
      });
    for (const group of await values("group")) {
      await p.selectOption("#group", group);
      for (const v of await values("pick")) {
        await p.selectOption("#pick", v);
        const size = await dims("#old");
        assert.deepEqual(await dims("#new"), size);
        for (const [im, link] of [
          ["old", "orig"],
          ["new", "final"],
        ]) {
          const f = await p.locator("#" + im).getAttribute("src");
          assert.equal(await p.locator("#" + link).getAttribute("href"), f);
          await check(f);
        }
        pairs.push([group, await p.locator("#label").innerText(), size]);
      }
    }
    await p.locator("#cut").focus();
    await p.keyboard.press("End");
    assert.equal(await p.inputValue("#cut"), "100");
    assert.equal(
      await p.locator("#blade").evaluate((v) => v.style.left),
      "100%",
    );
    await p.keyboard.press("Home");
    assert.equal(await p.inputValue("#cut"), "0");
    const routes = {};
    for (const q of await values("routeQual")) {
      await p.selectOption("#routeQual", q);
      const images = p.locator("#route img");
      routes[q] = await images.count();
      assert.equal(routes[q], q === "PERFORMANCE" ? 13 : 9);
      for (const im of await images.all()) {
        await im.scrollIntoViewIfNeeded();
        const f = await im.evaluate(
          (v) => new URL(v.src).pathname.split("/production10/")[1],
        );
        await check(f);
        assert(
          (await im.evaluate(async (v) => {
            await v.decode();
            return v.naturalWidth;
          })) === 896,
        );
      }
    }
    const tiles = p.locator("#press img");
    assert.equal(await tiles.count(), 24);
    for (const im of await tiles.all()) {
      await im.scrollIntoViewIfNeeded();
      const s = await im.evaluate(async (v) => {
        await v.decode();
        return [v.naturalWidth, v.naturalHeight, v.src];
      });
      assert.deepEqual(s.slice(0, 2), [256, 284]);
      await check("../../" + new URL(s[2]).pathname.slice(1));
    }
    const lib = JSON.parse(await fs.readFile(path.join(D, "qa/media.json")));
    for (const button of await p.locator("#films button").all()) {
      await button.click();
      assert.equal(
        await p.locator("#films button[aria-pressed=true]").count(),
        1,
      );
      const v = p.locator("#projector");
      const rec = await v.evaluate(async (v) => {
        v.muted = true;
        v.preload = "auto";
        const wait = (ev) =>
          new Promise((yes, no) => {
            v.addEventListener(ev, yes, { once: true });
            v.addEventListener("error", () => no(Error(v.currentSrc)), {
              once: true,
            });
          });
        if (!v.readyState) {
          const a = wait("loadedmetadata");
          v.load();
          await a;
        }
        const at = v.duration * 0.51,
          sk = wait("seeked");
        v.currentTime = at;
        await sk;
        await v.play();
        await new Promise((r) => setTimeout(r, 80));
        v.pause();
        return {
          url: v.currentSrc,
          t: v.currentTime,
          sec: v.duration,
          size: [v.videoWidth, v.videoHeight],
        };
      });
      const f = "films/" + path.basename(new URL(rec.url).pathname);
      assert(
        Math.abs(lib[f].seconds - rec.sec) < 0.13 && rec.t >= rec.sec * 0.49,
      );
      assert.deepEqual(rec.size, lib[f].dimensions);
      await check(f);
      for (const [spec, status] of [
        ["10-74", 206],
        ["9999999999-", 416],
      ]) {
        const r = await p.request.get(rec.url, {
          headers: { Range: "bytes=" + spec },
        });
        assert.equal(r.status(), status);
        if (status === 206)
          assert(
            (await r.body()).equals(
              (await fs.readFile(path.resolve(D, f))).subarray(10, 75),
            ),
          );
        await r.dispose();
      }
      media.push({ f, ...rec, range: 206, invalid: 416 });
    }
    async function walk(rel) {
      const rows = await fs.readdir(path.join(D, rel), { withFileTypes: true });
      for (const v of rows) {
        const f = path.posix.join(rel, v.name);
        if (v.isDirectory()) await walk(f);
        else {
          assert(v.isFile());
          await check(f);
        }
      }
    }
    await walk("");
    await p.locator("#films button").first().click();
    const chapter = p.locator("#chapters button").nth(2);
    await chapter.click();
    const at = Number(await chapter.getAttribute("data-time"));
    await p.waitForFunction(
      (t) =>
        Math.abs(document.querySelector("#projector").currentTime - t) < 0.05,
      at,
      { polling: 50, timeout: 15000 },
    );
    await p.selectOption("#group", "Banc de rendu");
    await p.locator("#cut").evaluate((v) => {
      v.value = "45";
      v.dispatchEvent(new Event("input"));
    });
    await p.evaluate(() => scrollTo(0, 0));
    await p.screenshot({
      path: path.join(out, "salle.jpg"),
      type: "jpeg",
      quality: 89,
    });
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.selectOption("#group", "Ordres de poste");
    await p.selectOption("#pick", "11");
    await dims("#new");
    await p.setViewportSize({ width: 896, height: 670 });
    await p.goto(new URL("laboratoire.html", url).href);
    await p.waitForFunction(
      () => document.querySelector("#shoot")?.disabled === false,
      null,
      { polling: 100, timeout: 180000 },
    );
    await p.selectOption("#plan", "D");
    await p.selectOption("#qual", "PERFORMANCE");
    await p.click("#shoot");
    assert(
      (await p.locator("#result").innerText()).includes(
        "10 · 71b0f82a / PERFORMANCE / 12",
      ),
    );
    const lab = await p.frames()[1].evaluate(() => {
      const a = __PACK_ATTACK__;
      return {
        build: a.build,
        field: a.manager.racers.length,
        boost: a.manager.getPlayerState().boostTimer,
      };
    });
    assert(lab.boost > 0);
    assert.deepEqual([...origins], [url.origin]);
    assert.deepEqual(errors, []);
    assert.equal(git("status", "--porcelain", "--ignored"), "");
    const report = {
      checkout: git("rev-parse", "HEAD"),
      browser: b.version(),
      pairs,
      routes,
      portraits: 24,
      media,
      lab,
      chapterTime: at,
      mobile: 390,
      verified: [...verified].sort(),
      errors,
    };
    await fs.writeFile(
      path.join(out, "salle.json"),
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(
      report.checkout,
      pairs.length,
      verified.size,
      media.length,
      "validés",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
