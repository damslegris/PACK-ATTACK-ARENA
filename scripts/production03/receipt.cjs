// The served checkout is never used as a tool installation or as output.
// Compare bytes the page actually received (and JS that V8 actually parsed)
// with tracked files. Also exercise hostile future mtimes through normal HTTP.
const assert = require("node:assert/strict"),
  fs = require("node:fs/promises"),
  path = require("node:path"),
  { execFileSync } = require("node:child_process"),
  { createHash } = require("node:crypto"),
  { chromium } = require("playwright-core");
const [root, url, out, edition = "03"] = process.argv.slice(2);
const git = (...x) =>
    execFileSync("git", ["-C", root, ...x], { encoding: "utf8" }).trim(),
  sha = (b) => createHash("sha256").update(b).digest("hex");
(async () => {
  assert.equal(git("status", "--porcelain", "--ignored"), "");
  assert(!path.resolve(out).startsWith(path.resolve(root) + "/"));
  await fs.mkdir(out, { recursive: true });
  const manifest = JSON.parse(
      await fs.readFile(path.join(root, "runtime/build.json")),
    ),
    files = new Map(),
    jobs = [],
    errors = [],
    revalidation = [];
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || "[]"),
  });
  try {
    const p = await b.newPage({
        viewport: { width: 1280, height: 720 },
        deviceScaleFactor: 1,
      }),
      c = await p.context().newCDPSession(p);
    let parsed;
    c.on("Debugger.scriptParsed", (s) => {
      if (s.url.startsWith(new URL(manifest.bundlePath, url).href)) parsed = s;
    });
    await c.send("Debugger.enable");
    p.on("requestfailed", (r) =>
      errors.push(r.url() + ": " + r.failure()?.errorText),
    );
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.on("response", (r) => {
      jobs.push(
        (async () => {
          const u = new URL(r.url()),
            key = u.pathname.slice(1) || "index.html";
          assert.equal(u.origin, new URL(url).origin);
          // GLTFLoader decodes embedded images via same-origin blob: URLs.
          // These are not transfers and their parent GLBs are hashed in full.
          if (u.protocol === "blob:") return;
          assert(key in manifest.files, key);
          assert.equal(r.status(), 200);
          assert(!r.fromServiceWorker());
          const body = await r.body(),
            digest = sha(body);
          assert.equal(digest, manifest.files[key], key);
          assert.equal(r.headers()["x-pack-source"], manifest.sourceRevision);
          files.set(key, { key, bytes: body.length, sha256: digest });
        })().catch((e) => errors.push(e.message)),
      );
    });
    await p.addInitScript(() => (requestAnimationFrame = () => 0));
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, {
      polling: 150,
      timeout: 180000,
    });
    await p.evaluate(() => document.fonts.ready);
    const badge = await p.locator("#build-id").innerText();
    assert.equal(
      badge.trim(),
      `PRODUCTION ${edition} · ${manifest.sourceRevision.slice(0, 8)}`,
    );
    assert(parsed);
    const digest = sha(
      (await c.send("Debugger.getScriptSource", { scriptId: parsed.scriptId }))
        .scriptSource,
    );
    assert.equal(digest, manifest.files[manifest.bundlePath]);
    await p.screenshot({
      path: path.join(out, "titre.jpg"),
      type: "jpeg",
      quality: 89,
      timeout: 120000,
    });
    const click = async (sel) => {
      const [x, y] = await p.locator(sel).evaluate((e) => {
        const r = e.getBoundingClientRect();
        return [r.x + r.width / 2, r.y + r.height / 2];
      });
      await p.mouse.click(x, y);
    };
    await click("#btn-play");
    await click("#btn-start-race");
    await p.keyboard.down("ArrowUp");
    const drive = await p.evaluate(() => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__,
        r = m.getPlayerState(),
        draw = e.render;
      const start = [m.phase, r.z];
      try {
        e.render = () => {};
        for (let k = 0; k < 1400 && r.z > -62; k++) m.updateFrame(1 / 60);
      } finally {
        e.render = draw;
      }
      e.render();
      return {
        build,
        start,
        end: [m.phase, r.z],
        autopilot: m.autoPilotPlayer,
        seed: m.raceSeed,
        rank: r.liveRank,
        field: m.racers.length,
        quality: e.quality,
        groups: m.world.root.children.filter((v) =>
          v.name.startsWith("Raccord03"),
        ).length,
      };
    });
    await p.keyboard.up("ArrowUp");
    assert(
      !drive.autopilot &&
        drive.end[1] < -62 &&
        drive.field === 12 &&
        drive.groups > 20,
    );
    await p.screenshot({
      path: path.join(out, "lancement.jpg"),
      type: "jpeg",
      quality: 89,
      timeout: 120000,
    });
    await Promise.all(jobs);
    assert.deepEqual(errors, []);
    if (edition === "08") {
      assert.equal(
        [...files.keys()].filter((k) =>
          /^assets\/textures\/atelier08\/film_\d\d_\d\.webp$/.test(k),
        ).length,
        24,
      );
      assert.equal(
        [...files.keys()].filter((k) =>
          k.startsWith("assets/models/atelier08/"),
        ).length,
        7,
      );
    }
    if (edition === "09") {
      const names = [...files.keys()];
      assert.equal(
        names.filter((k) =>
          /^assets\/textures\/manufacture09\/estampe_\d\d_\d\.webp$/.test(k),
        ).length,
        24,
      );
      assert.equal(
        names.filter((k) => k.startsWith("assets/models/manufacture09/"))
          .length,
        7,
      );
      assert(
        !names.some(
          (k) =>
            k.startsWith("assets/models/atelier08/") ||
            k.includes("atelier08/film_"),
        ),
      );
    }
    if (["10", "11", "12"].includes(edition)) {
      const ks = [...files.keys()];
      assert.equal(
        ks.filter((k) =>
          /^assets\/textures\/manufacture09\/estampe_\d\d_\d\.webp$/.test(k),
        ).length,
        24,
      );
      for (const k of ["jour10/porteurs", "jour10/rives", "jour10/corps_06"])
        assert(files.has("assets/models/" + k + ".glb"));
      assert(!files.has("assets/models/manufacture09/corps_06.glb"));
    }
    const glbs = [...files.keys()].filter((f) => f.endsWith(".glb"));
    if (["05", "06", "07", "08", "09", "10", "11", "12"].includes(edition))
      assert(files.has("assets/art/plant/cadences-05.webp"));
    assert.equal(
      glbs.length,
      ["04", "05", "06", "07", "08", "09", "10", "11", "12"].includes(edition) ? 16 : 17,
    );
    if (["04", "05", "06", "07", "08", "09", "10", "11", "12"].includes(edition)) {
      assert(files.has("assets/art/plant/organes-04.webp"));
      assert(!files.has("assets/models/fan_propeller.glb"));
    }
    assert(files.has("assets/art/plant/aiguillages-03.webp"));
    for (const name of [
      "index.html",
      manifest.bundlePath,
      "assets/art/plant/aiguillages-03.webp",
      "assets/models/toolroom_02.glb",
      ...(["05", "06", "07", "08", "09", "10", "11", "12"].includes(edition)
        ? ["assets/art/plant/cadences-05.webp"]
        : []),
      ...(["04", "05", "06", "07", "08", "09", "10", "11", "12"].includes(edition)
        ? ["assets/art/plant/organes-04.webp"]
        : []),
      ...(["10", "11", "12"].includes(edition)
        ? [
            "assets/art/day10/ciel.webp",
            "assets/art/day10/verriere.png",
            "assets/art/day10/penombres.png",
            "assets/models/jour10/corps_06.glb",
          ]
        : []),
      ...(edition === "09"
        ? [
            "assets/models/manufacture09/corps_01.glb",
            "assets/textures/manufacture09/estampe_02_2.webp",
            "assets/textures/manufacture09/huit-finissages.png",
            "assets/textures/manufacture09/reception.webp",
          ]
        : []),
      ...(edition === "08"
        ? [
            "assets/models/atelier08/tirage_01.glb",
            "assets/textures/atelier08/film_02_2.webp",
            "assets/textures/atelier08/empreintes.png",
          ]
        : []),
      "styles/paddock.css",
    ]) {
      const u =
        name === "index.html"
          ? url
          : name === manifest.bundlePath
            ? parsed.url
            : new URL(name, url);
      const res = await fetch(u, {
          headers: { "If-Modified-Since": "Wed, 01 Jan 2031 00:00:00 GMT" },
        }),
        s = sha(Buffer.from(await res.arrayBuffer()));
      assert.equal(res.status, 200);
      assert.equal(s, manifest.files[name]);
      revalidation.push({
        name,
        status: res.status,
        cache: res.headers.get("cache-control"),
        sha256: s,
      });
    }
    if(edition==='11'||edition==='12') {
      for(const path of ['assets/art/client11/octa.png','assets/art/client11/cube.png','assets/art/client11/chutes.png'])assert(files.has(path),path);
      for(const path of ['assets/textures/env/concrete_wall.png','assets/textures/env/concrete_wall_norm.png'])assert(!files.has(path),path);
      const u=new URL('assets/models/jour10/porteurs.glb',url);
      const get=async(encoding,etag='"retired-10"')=>fetch(u,{headers:{'Accept-Encoding':encoding,'If-None-Match':etag}});
      const identity=await get('identity');const a=identity.headers.get('etag');assert.equal(sha(Buffer.from(await identity.arrayBuffer())),manifest.files[u.pathname.slice(1)]);
      const packed=await get('gzip',a),b=packed.headers.get('etag');assert.equal(packed.status,200);assert.equal(packed.headers.get('content-encoding'),'gzip');assert.equal(sha(Buffer.from(await packed.arrayBuffer())),manifest.files[u.pathname.slice(1)]);assert(a&&b&&a!==b);assert.equal((await get('gzip',b)).status,304);
      revalidation.push({name:u.pathname,identity:a,gzip:b,match:304});
    }
    assert.equal(git("status", "--porcelain", "--ignored"), "");
    const report = {
      checkout: git("rev-parse", "HEAD"),
      browser: b.version(),
      badge,
      scriptURL: parsed.url,
      executedSHA256: digest,
      bundleBytes: files.get(manifest.bundlePath).bytes,
      drive,
      matched: files.size,
      bytes: [...files.values()].reduce((s, f) => s + f.bytes, 0),
      glbs: glbs.length,
      files: [...files.values()].sort((a, b) => a.key.localeCompare(b.key)),
      revalidation,
      errors,
    };
    await fs.writeFile(
      path.join(out, "recu.json"),
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(
      report.badge,
      report.checkout,
      report.matched,
      report.bytes,
      drive.end,
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
