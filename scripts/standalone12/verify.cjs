// Maintainer acceptance test. Open the EXTRACTED archive with ordinary file:
// rules. No server, CORS exemptions or access to sibling workspace assets.
// native: only drive the built-in test driver; never replace rAF, GL or dt.
const { chromium } = require("playwright-core");
const fs = require("node:fs/promises"),
  path = require("node:path");
const { pathToFileURL, fileURLToPath } = require("node:url");
const { createHash } = require("node:crypto"),
  assert = require("node:assert/strict");
const [input, output, mode = "content"] = process.argv.slice(2);
const manifest = require("../../runtime/build.json");
const supplied = require("../../review/production12/qa/lecteur.json");
const source = "7681c9bf051edfc6bf887f7830f7653a8c41c3b6";
async function verify() {
  const root = path.dirname(path.resolve(input)),
    url = pathToFileURL(path.resolve(input)).href;
  const args =
    process.env.PACK_SOFTWARE === "1"
      ? [
          "--use-gl=angle",
          "--use-angle=swiftshader",
          "--enable-unsafe-swiftshader",
        ]
      : [];
  if (mode === "no-gl") args.push("--disable-webgl");
  await fs.mkdir(output, { recursive: true });
  const br = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN || undefined,
    channel: process.env.PACK_CHANNEL || undefined,
    headless: process.env.PACK_HEADED !== "1",
    args,
  });
  try {
    const ctx = await br.newContext({
      offline: true,
      acceptDownloads: true,
      viewport: { width: 800, height: 520 },
      deviceScaleFactor: 1,
    });
    const p = await ctx.newPage(),
      requests = new Set(),
      net = [],
      errors = [],
      failures = [];
    p.on("request", (r) => {
      const u = new URL(r.url());
      if (u.protocol === "file:")
        requests.add(
          path.relative(root, fileURLToPath(u)).replaceAll("\\", "/"),
        );
      else if (!["blob:", "data:"].includes(u.protocol)) net.push(u.protocol);
    });
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("requestfailed", (r) => failures.push(r.failure()?.errorText));
    p.on("console", (m) => {
      if (m.type() === "error" || m.text().includes("INVALID_OPERATION"))
        errors.push(m.text().slice(0, 320));
    });
    const save = async (name, obj) =>
      fs.writeFile(
        path.join(output, name),
        JSON.stringify(obj, null, 2) + "\n",
      );
    const click = (s) => p.locator(s).evaluate((el) => el.click());
    const phase = () => p.evaluate(() => __PACK_ATTACK__.manager.phase);
    // Old Playwright polls waitForFunction via in-page eval; file player CSP
    // deliberately forbids that. Poll fixed predicates from the test driver.
    const wait = async (predicate, timeout, polling = 150) => {
      const deadline = Date.now() + timeout;
      do {
        if (await p.evaluate(predicate)) return;
        await new Promise((resolve) => setTimeout(resolve, polling));
      } while (Date.now() < deadline);
      throw Error("Timed out observing the file player: " + predicate.name);
    };
    await p.addInitScript(() => {
      // Seed a hostile previous installation, NOT the disk player's RAM store.
      try {
        window.localStorage.setItem(
          "pack-attack/graphics/12",
          '{"choice":"HIGH","target":30,"log":false}',
        );
      } catch {}
    });
    const cdp = await ctx.newCDPSession(p);
    let scriptId;
    cdp.on("Debugger.scriptParsed", (s) => {
      if (s.url.endsWith("/Jeu/pack-attack.bundle.js")) scriptId = s.scriptId;
    });
    await cdp.send("Debugger.enable");
    await p.goto(url);
    await wait(
      () =>
        !document.querySelector("#disk-continue").hidden ||
        document.querySelector("#disk").hidden ||
        !!document.querySelector("#disk[role=alert]"),
      150000,
      150,
    );
    if (mode === "no-gl") {
      const msg = await p.locator("#disk-text").innerText();
      assert.match(msg, /WebGL 2 est indisponible/);
      assert.equal(
        await p.evaluate(() => !!window.__PACK_ATTACK__?.ready),
        false,
      );
      await save("no-gl.json", { browser: br.version(), msg, external: net });
      return;
    }
    const warning = await p.locator("#disk-continue").isVisible();
    if (warning) await p.locator("#disk-continue").click();
    await wait(
      () =>
        document.querySelector("#disk").hidden ||
        !!document.querySelector("#disk[role=alert]"),
      180000,
      150,
    );
    assert(
      await p.locator("#disk").isHidden(),
      await p.locator("#disk-text").textContent(),
    );
    const defaults = await p.evaluate(() => {
      const { engine: e, build } = __PACK_ATTACK__;
      return {
        choice: e.pilot.choice,
        profile: e.quality,
        target: e.pilot.target,
        scale: e.pilot.scale,
        log: e.pilot.log,
        revision: build.sourceRevision,
      };
    });
    assert.deepEqual(defaults, {
      choice: "AUTO",
      profile: "MEDIUM",
      target: 60,
      scale: 1,
      log: true,
      revision: source,
    });
    assert.equal(
      (await p.locator("#build-id").innerText()).trim(),
      "PRODUCTION 12 · 7681c9bf",
    );
    const parsed = await cdp.send("Debugger.getScriptSource", { scriptId });
    const executed = createHash("sha256")
      .update(parsed.scriptSource)
      .digest("hex");
    assert.equal(executed, supplied.executedSHA256);
    await cdp.detach();
    const result = {
      mode,
      browser: br.version(),
      platform: process.platform,
      softwareWarning: warning,
      defaults,
      executed,
      offline: true,
    };
    console.log(
      "VERIFIED boot",
      br.version(),
      defaults,
      "software warning:",
      warning,
    );
    if (mode === "native") {
      // CI/sandbox smoke profile only. Leave all geometry, GPU submissions,
      // clocks and race journal intact. Physical display FPS are NOT measured.
      if (process.env.PACK_NATIVE_AUTO === "1") {
        await p.setViewportSize({ width: 960, height: 540 }); // regular Auto/60 playtest on accelerated CI
      } else {
        await click("#btn-options");
        await click('[data-qual="PERFORMANCE"]');
        await p.locator("#opt-scale").selectOption("0.6");
        await click("#btn-opt-close");
        await p.setViewportSize({ width: 320, height: 200 });
      }
      await p.evaluate(() => {
        const m = __PACK_ATTACK__.manager;
        m.startRace(2026);
        m.autoPilotPlayer = true;
      });
      await p.keyboard.press("F8");
      console.log("Native race started", br.version());
      const snapshot = async () =>
        p.evaluate(() => ({
          phase: __PACK_ATTACK__.manager.phase,
          sec: +__PACK_ATTACK__.manager.raceTime.toFixed(2),
          n: __PACK_ATTACK__.engine.journal.total.submitted,
        }));
      const progress = setInterval(() => {
        snapshot()
          .then((x) => console.log(x))
          .catch(() => {});
      }, 60000);
      try {
        await wait(
          () => __PACK_ATTACK__.manager.phase === "RESULTS",
          5400000,
          2000,
        );
      } finally {
        clearInterval(progress);
      }
      result.panel = await p.locator("#frame-meter").textContent();
    } else {
      assert.equal(mode, "content");
      const restored = await p.evaluate(async () => {
        const rows = [];
        for (const [key, url] of __PACK_DISK_ASSETS__) {
          const buf = await (await fetch(url)).arrayBuffer(),
            sum = new Uint8Array(await crypto.subtle.digest("SHA-256", buf));
          rows.push([
            key,
            buf.byteLength,
            Array.from(sum, (x) => x.toString(16).padStart(2, "0")).join(""),
          ]);
        }
        return rows;
      });
      const expect = new Set(
        supplied.files
          .filter((f) => f.key.startsWith("assets/"))
          .map((f) => f.key),
      );
      for (let f = 1; f <= 6; f++)
        for (let s = 0; s < 4; s++)
          expect.add(`assets/art/day10/portraits/0${f}-${s}.webp`);
      assert.equal(restored.length, expect.size);
      for (const [key, , hash] of restored) {
        assert(expect.delete(key), key);
        assert.equal(hash, manifest.files[key], key);
      }
      assert.equal(expect.size, 0);
      result.assets = restored.length;
      result.assetBytes = restored.reduce((n, r) => n + r[1], 0);
      result.glbs = restored.filter((r) => r[0].endsWith(".glb")).length;
      await p.evaluate(() => document.fonts.ready);
      result.fonts = await p.evaluate(() =>
        Array.from(document.fonts, (f) => [f.family, f.status]),
      );
      // On a first software draw the compositor may hold its pose for longer
      // than 250 ms. Observe six real CSS boxes; never advance a CSS clock.
      result.titleAnimated = await p
        .locator(".poster-chips i")
        .evaluateAll(async (chips) => {
          if (chips.length !== 6) return false;
          const positions = () =>
            chips.map((chip) => chip.getBoundingClientRect());
          const before = positions(),
            deadline = performance.now() + 8000;
          do {
            await new Promise((resolve) => setTimeout(resolve, 250));
            if (
              positions().some(
                (v, i) => Math.hypot(v.x - before[i].x, v.y - before[i].y) > 1,
              )
            )
              return true;
          } while (performance.now() < deadline);
          return false;
        });
      assert(result.titleAnimated);
      await click("#btn-options");
      result.profiles = [];
      for (const q of ["HIGH", "MEDIUM", "PERFORMANCE", "AUTO"]) {
        await click(`[data-qual="${q}"]`);
        result.profiles.push(
          await p.evaluate(() => __PACK_ATTACK__.engine.pilot.choice),
        );
      }
      assert.deepEqual(result.profiles, [
        "HIGH",
        "MEDIUM",
        "PERFORMANCE",
        "AUTO",
      ]);
      for (const cap of ["30", "0", "60"]) {
        await p.locator("#opt-hz").selectOption(cap);
        assert.equal(
          await p.evaluate(() => __PACK_ATTACK__.engine.pilot.target),
          +cap,
        );
      }
      assert(await p.locator("#opt-log").isChecked());
      await click("#btn-inspect");
      assert.equal(await phase(), "INSPECTION");
      await p.keyboard.press("KeyG");
      assert(await p.evaluate(() => __PACK_ATTACK__.manager.desk.free));
      await p.keyboard.press("Digit9");
      await p.keyboard.press("Escape");
      assert.equal(await phase(), "TITLE");
      result.debugGodCamera = true;
      await click("#btn-play");
      const selections = [];
      // Use real garage buttons and inspect the installed mesh/map (not labels).
      for (let f = 0; f < 6; f++)
        for (let s = 0; s < 4; s++) {
          const a = (f * 4 + s) % 8;
          const data = await p.evaluate(
            async ({ f, s, a }) => {
              const g = __PACK_ATTACK__.manager;
              const click = (sel) => document.querySelector(sel).click();
              click(`[data-fac="${f}"]`);
              click(`[data-skin="${s}"]`);
              click(`[data-acc="${a}"]`);
              await Promise.all(
                [...document.querySelectorAll("[data-fac] img")].map((im) =>
                  im.decode(),
                ),
              );
              const mats = [],
                acc = [];
              const wrap = g.assets.skinTextures.get("0" + (f + 1) + "_" + s);
              g.garageGroup.traverse((o) => {
                if (o.isMesh && [o.material].flat().some((m) => m.map === wrap))
                  mats.push(1);
                if (o.name.startsWith("acc_")) acc.push(o.name);
              });
              return {
                f: g.selectedFactionIdx,
                s: g.selectedSkinIdx,
                a: g.selectedAccessoryIdx,
                wrap: !!mats.length,
                acc: acc.length,
              };
            },
            { f, s, a },
          );
          assert.deepEqual([data.f, data.s, data.a], [f, s, a]);
          assert(data.wrap && (!a || data.acc > 0));
          selections.push(data);
        }
      console.log("VERIFIED garage", selections.length);
      result.skins = selections.length;
      result.accessoryChoices = new Set(selections.map((v) => v.a)).size;
      await wait(
        () => __PACK_ATTACK__.manager.audio.buffers.size === 20,
        20000,
        100,
      );
      result.decodedAudio = 20;
      await click("#btn-start-race");
      await p.keyboard.press("F8");
      await wait(
        () =>
          /Soumis/.test(
            document.querySelector("#frame-meter")?.textContent || "",
          ),
        30000,
        100,
      );
      result.panel = await p.locator("#frame-meter").innerText();
      result.field = await p.evaluate(
        () => __PACK_ATTACK__.manager.racers.length,
      );
      assert.equal(result.field, 12);
      // A complete *functional*, explicitly clocked race. Native frames above
      // tested actual passes. Avoid paying a wall-time GPU fence 5,000 times
      // in this contract; never publish its synthetic numbers as hardware FPS.
      await p.evaluate(() => {
        const { engine: e, manager: m } = __PACK_ATTACK__;
        m.startRace(2026);
        m.autoPilotPlayer = true;
        const draw = e.submitScene;
        e.submitScene = () => {};
        try {
          let now = performance.now();
          for (let i = 0; i < 12000 && m.phase !== "RESULTS"; i++) {
            now += 1000 / 60;
            e.observer.frame(now, 1 / 60, m);
          }
        } finally {
          e.submitScene = draw;
        }
      });
      result.raceClock =
        "controlled functional receipt, scene contents suppressed during fast-forward";
    }
    assert.equal(await phase(), "RESULTS");
    const before = await p.evaluate(() =>
      __PACK_ATTACK__.engine.journal.report(),
    );
    const [d] = await Promise.all([
      p.waitForEvent("download"),
      click("#btn-res-log"),
    ]);
    assert.equal(d.suggestedFilename(), "PACK-ATTACK-12-course-2026.json");
    await d.saveAs(path.join(output, d.suggestedFilename()));
    const exported = JSON.parse(
      await fs.readFile(path.join(output, d.suggestedFilename())),
    );
    assert.deepEqual(exported, before);
    assert.equal(
      exported.benchmarkFormat,
      "pack-attack/standalone-hardware/v1",
    );
    assert(
      exported.hardwareAtFinish.browser &&
        exported.hardwareAtFinish.webgl.version,
    );
    assert.equal(exported.build.sourceRevision, source);
    assert(
      exported.officialFinishSec > 50 &&
        exported.sectors.length === 9 &&
        exported.sectors.every(
          (s) => s.submissions > 0 && s.submissionsPerSecond > 0,
        ),
    );
    assert(
      exported.total.cpuSubmitMs.n > 0 &&
        exported.total.intervalMs.p99 !== null,
    );
    assert(exported.quality.length > 0);
    assert(!JSON.stringify(exported).includes("file:"));
    result.download = d.suggestedFilename();
    result.finishSec = exported.officialFinishSec;
    result.sectors = exported.sectors.map((s) => s.submissions);
    await click("#btn-res-replay");
    result.replay = await p.evaluate(
      () =>
        __PACK_ATTACK__.manager.raceSeed === 2163 &&
        __PACK_ATTACK__.manager.racers.length === 12,
    );
    assert(result.replay);
    assert.deepEqual([...requests].sort(), [
      "Jeu/matieres.js",
      "Jeu/pack-attack.bundle.js",
      "index.html",
    ]);
    assert.deepEqual(net, []);
    assert.deepEqual(errors, []);
    assert.deepEqual(failures, []);
    console.log(
      "::notice title=Playtest::" +
        JSON.stringify({
          mode,
          browser: br.version(),
          os: process.platform,
          hw: exported.hardwareAtFinish,
          finishSec: result.finishSec,
          sectors: result.sectors,
          p95: exported.total.intervalMs.p95,
          submissions: exported.total.submissions,
          wallSec: exported.total.visibleWallSec,
          download: result.download,
          replay: result.replay,
          assets: result.assets,
        }),
    );
    if (mode === "native" && process.env.GITHUB_ACTIONS === "true")
      console.log(
        "::notice title=Native timings::" +
          JSON.stringify({ total: exported.total, timing: exported.timing }),
      ); // full JSON is the saved download, not a size-limited CI annotation
    await save("verification.json", {
      ...result,
      localFiles: [...requests].sort(),
      networkRequests: net.length,
      errors,
      failures,
    });
    console.log("PASS", mode, br.version(), result.finishSec, result.sectors);
  } finally {
    await br.close();
  }
}
verify().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
