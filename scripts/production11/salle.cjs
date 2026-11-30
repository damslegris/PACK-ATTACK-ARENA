const { chromium } = require("playwright-core"),
  fs = require("node:fs/promises"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { execFileSync } = require("node:child_process"),
  { createHash } = require("node:crypto");
const [root, base, out] = process.argv.slice(2),
  url = new URL("review/production11/", base),
  D = path.join(root, "review/production11"),
  git = (...args) =>
    execFileSync("git", ["-C", root, ...args], { encoding: "utf8" }).trim(),
  sha = (b) => createHash("sha256").update(b).digest("hex");
(async () => {
  assert.equal(git("status", "--porcelain", "--ignored"), "");
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({ viewport: { width: 1200, height: 840 } }),
      errors = [],
      verified = new Set(),
      pairs = [],
      media = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await p.goto(url.href);
    await p.locator("#stations button").first().waitFor();
    const check = async (file) => {
      if (verified.has(file)) return;
      const r = await p.request.get(new URL(file, url).href);
      assert.equal(r.status(), 200, file);
      assert.equal(
        sha(await r.body()),
        sha(await fs.readFile(path.resolve(D, file))),
      );
      await r.dispose();
      verified.add(file);
    };
    for (const k of ["A", "B", "C-tri", "D-quai", "E-bocal"]) {
      await p.locator(`[data-key="${k}"]`).click();
      for (const q of ["HIGH", "MEDIUM", "PERFORMANCE"]) {
        await p.locator(`[data-key="${q}"]`).click();
        for (const name of ["before", "after"]) {
          const img = p.locator("#" + name);
          assert.deepEqual(
            await img.evaluate(async (i) => {
              await i.decode();
              return [i.naturalWidth, i.naturalHeight];
            }),
            [704, 396],
          );
          const file = await img.getAttribute("src");
          assert.equal(
            file,
            await p.locator("#" + name + "-link").getAttribute("href"),
          );
          await check(file);
        }
        pairs.push([k, q]);
      }
    }
    const movies = await p.locator("video").all();
    assert.equal(movies.length, 4);
    for (const v of movies) {
      const file = await v.getAttribute("src");
      await check(file);
      await check(await v.getAttribute("poster"));
      const rec = await v.evaluate(async (v) => {
        v.preload = "auto";
        const wait = (k) =>
          new Promise((res, rej) => {
            const stop = setTimeout(() => rej(Error("Média : " + k)), 12000);
            v.addEventListener(
              k,
              () => {
                clearTimeout(stop);
                res();
              },
              { once: true },
            );
          });
        const load = wait("loadedmetadata");
        v.load();
        await load;
        const seek = wait("seeked");
        v.currentTime = Math.min(v.duration * 0.45, 1);
        await seek;
        return {
          size: [v.videoWidth, v.videoHeight],
          time: v.currentTime,
          duration: v.duration,
        };
      });
      const buf = await fs.readFile(path.join(D, file));
      for (const [range, code] of [
        ["10-74", 206],
        [buf.length + 5 + "-", 416],
      ]) {
        const r = await p.request.get(new URL(file, url).href, {
          headers: { Range: "bytes=" + range },
        });
        assert.equal(r.status(), code);
        if (code === 206)
          assert.deepEqual(await r.body(), buf.subarray(10, 75));
        await r.dispose();
      }
      media.push({ file, ...rec, range: 206, invalid: 416 });
    }
    for (const rel of [
      "index.html",
      "salle.js",
      "salle.css",
      "qa/paires.json",
      "cadence.md",
      "postes.md",
      "README.md",
      "validation.md",
    ])
      await check(rel);
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.locator('[data-key="A"]').click();
    await p.locator('[data-key="HIGH"]').click();
    await p.setViewportSize({ width: 1200, height: 840 });
    await p.evaluate(() => scrollTo(0, 0));
    await p.screenshot({ path: path.join(out, "salle.jpg"), quality: 90 });
    assert.deepEqual(errors, []);
    assert.equal(git("status", "--porcelain", "--ignored"), "");
    const report = {
      checkout: git("rev-parse", "HEAD"),
      browser: b.version(),
      pairs,
      media,
      verified: [...verified],
      errors,
    };
    await fs.writeFile(
      path.join(out, "salle.json"),
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(
      report.checkout,
      pairs.length,
      "paires,",
      verified.size,
      "ressources, quatre lectures",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
