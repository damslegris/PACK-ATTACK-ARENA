// External QA only. The served checkout must have no local files, npm install,
// build step, injected geometry or gallery requests. Capture the real entrypoint.
// Usage: node render-delivery.cjs <clean-checkout> <output-dir-outside-checkout> <URL>
const fs = require('node:fs/promises');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const { compare } = require('./pixels.cjs');
const [checkout, destination, url = 'http://127.0.0.1:8097/'] = process.argv.slice(2);
const sha = (b) => createHash('sha256').update(b).digest('hex');
const root = path.resolve(checkout),
  out = path.resolve(destination),
  origin = new URL(url).origin;
const git = (...args) => execFileSync('git', ['-C', root, ...args], { maxBuffer: 32 * 1024 * 1024 });
const observations = (dir) =>
  fs.readFile(path.join(root, 'review/production02', dir, 'observations.json'), 'utf8').then(JSON.parse);
const jpg = (dir, id) => path.join(root, 'review/production02', dir, id + '.jpg');
const stops = [
  ['01-grid', 12],
  ['02-press', -69],
  ['03-transfer', -188],
  ['04-hoist', -349],
  ['05-robot', -475],
  ['05-optics', -519],
  ['06-die', -669],
  ['06-buffer', -700],
  ['07-elevator', -866],
  ['08-cascade', -997],
  ['09-quay', -1200],
  ['09-arrival', -1330],
];
(async () => {
  const clean = () =>
    assert.equal(
      git('status', '--porcelain', '--ignored').toString(),
      '',
      'Serve a pristine clone with no dependencies',
    );
  clean();
  assert(!out.startsWith(root + path.sep) && out !== root);
  await fs.mkdir(out, { recursive: true });
  const head = git('rev-parse', 'HEAD').toString().trim(),
    tracked = new Set(git('ls-files', '-z').toString().split('\0'));
  const expected = (await observations('after')).spots;
  const report = { checkout: head, checks: [], files: [], errors: [] };
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || '[]'),
  });
  try {
    report.browser = b.version();
    const p = await b.newPage({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1 });
    const cdp = await p.context().newCDPSession(p);
    let script;
    cdp.on('Debugger.scriptParsed', (s) => {
      if (s.url && new URL(s.url, origin).pathname === '/runtime/pack-attack.bundle.js') script = s;
    });
    await cdp.send('Debugger.enable');
    const jobs = [];
    p.on('response', (r) => {
      if (!/^https?:/.test(r.url())) return;
      jobs.push(
        (async () => {
          const u = new URL(r.url());
          assert.equal(u.origin, origin);
          const rel = u.pathname.slice(1) || 'index.html';
          assert(!rel.startsWith('review/'), 'The game must not load the gallery');
          assert(tracked.has(rel), rel);
          assert.equal(r.status(), 200, rel);
          const bytes = await r.body(),
            hash = sha(bytes);
          assert.equal(hash, sha(git('show', 'HEAD:' + rel)), rel);
          report.files.push({
            path: rel,
            bytes: bytes.length,
            sha256: hash,
            fromServiceWorker: r.fromServiceWorker(),
          });
        })().catch((e) => report.errors.push(e.message)),
      );
    });
    p.on('pageerror', (e) => report.errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') report.errors.push(m.text());
    });
    p.on('requestfailed', (r) => report.errors.push(r.url() + ': ' + r.failure()?.errorText));
    // Only the presentation clock is stopped for fixed-time photography. Use
    // the ordinary title/garage/start handlers, the game's own inputs & camera.
    await p.addInitScript(() => {
      window.requestAnimationFrame = () => 0;
    });
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, { polling: 100, timeout: 180000 });
    await p.evaluate(() => document.fonts.ready);
    assert(script, 'No executed release script');
    report.scriptURL = script.url;
    report.v8SourceSHA256 = sha(
      (await cdp.send('Debugger.getScriptSource', { scriptId: script.scriptId })).scriptSource,
    );
    assert.equal(report.v8SourceSHA256, sha(git('show', 'HEAD:runtime/pack-attack.bundle.js')));
    report.launch = await p.evaluate(async () => {
      const { manager: m, engine: e, build } = __PACK_ATTACK__;
      const gl = e.renderer.getContext(),
        ext = gl.getExtension('WEBGL_debug_renderer_info');
      const names = m.world.root.children.map((o) => o.name);
      return {
        phase: m.phase,
        defaultQuality: e.quality,
        renderer: gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL || gl.RENDERER),
        build: build || null,
        badge: document.querySelector('#build-id')?.textContent || null,
        diskPlayer: !!window.__PACK_DISK_ASSETS__,
        serviceWorker: navigator.serviceWorker?.controller?.scriptURL || null,
        registrations: ((await navigator.serviceWorker?.getRegistrations()) || []).map((r) => r.scope),
        cacheStorage: 'caches' in window ? await caches.keys() : [],
        machines: Object.fromEntries(
          [
            'Usine02 • Presse hydraulique',
            'Usine02 • Pont roulant',
            'Usine02 • Matrice portée',
            'Usine02 • Quai logistique',
            'Lit roller • s6_return',
          ].map((k) => [k, names.filter((n) => n.startsWith(k)).length]),
        ),
      };
    });
    if (tracked.has('runtime/build.json')) {
      const release = JSON.parse(git('show', 'HEAD:runtime/build.json'));
      assert.deepEqual(report.launch.build, {
        production: release.production,
        sourceRevision: release.sourceRevision,
      });
      assert.equal(
        report.launch.badge,
        `PRODUCTION ${release.production} · ${release.sourceRevision.slice(0, 8)}`,
      );
      assert.equal(report.v8SourceSHA256, release.files[release.bundlePath]);
    }
    assert.equal(report.launch.phase, 'TITLE');
    assert(!report.launch.diskPlayer && !report.launch.serviceWorker && !report.launch.registrations.length);
    assert(Object.values(report.launch.machines).every((n) => n > 0));
    await p.screenshot({ path: path.join(out, 'title.jpg'), type: 'jpeg', quality: 91 });
    const click = async (sel) => {
      const [x, y] = await p.locator(sel).evaluate((o) => {
        o.scrollIntoView({ block: 'nearest' });
        const r = o.getBoundingClientRect();
        return [r.x + r.width / 2, r.y + r.height / 2];
      });
      await p.mouse.click(x, y);
    };
    await click('#btn-play');
    assert.equal(await p.evaluate(() => __PACK_ATTACK__.manager.phase), 'GARAGE');
    // Only the seed selected by the start button depends on wall-clock time.
    await p.evaluate(() => {
      const go = document.querySelector('#btn-start-race');
      const real = Date.now;
      try {
        Date.now = () => 2026;
        go.click();
      } finally {
        Date.now = real;
      }
    });
    assert.equal(await p.evaluate(() => __PACK_ATTACK__.manager.phase), 'COUNTDOWN');
    const render = async (mode) =>
      p.evaluate((mode) => {
        const { engine: e } = __PACK_ATTACK__;
        if (e.quality !== mode) e.setQuality(mode);
        e.render();
        return e.renderer.info.render.calls;
      }, mode);
    for (const [i, [name, z]] of stops.entries()) {
      const current = await p.evaluate(
        ({ i, z }) => {
          const { manager: m, engine: e } = __PACK_ATTACK__,
            s = m.getPlayerState(),
            draw = e.render;
          m.autoPilotPlayer = true;
          try {
            e.render = () => {};
            if (!i) m.updateFrame(1 / 60);
            else for (let n = 0; n < 12000 && s.z > z && m.phase !== 'RESULTS'; n++) m.updateFrame(1 / 60);
          } finally {
            e.render = draw;
          }
          return {
            z: s.z,
            x: s.x,
            y: s.y,
            time: m.raceTime,
            rank: s.liveRank,
            camera: e.camera.position.toArray(),
            quaternion: e.camera.quaternion.toArray(),
            fov: e.camera.fov,
          };
        },
        { i, z },
      );
      const target = expected[i];
      for (const k of ['z', 'x', 'y', 'time', 'fov', 'rank'])
        assert(Math.abs(current[k] - target[k]) < 1e-6, `${name}/${k}`);
      assert.deepEqual(current.camera, target.camera);
      assert.deepEqual(current.quaternion, target.quaternion);
      if (name === '02-press' || name === '06-buffer') {
        await render(report.launch.defaultQuality);
        await p.screenshot({
          path: path.join(out, 'default-' + name + '.jpg'),
          type: 'jpeg',
          quality: 91,
          timeout: 120000,
        });
      }
      const calls = await render('HIGH');
      const image = await p.screenshot({
        path: path.join(out, name + '.jpg'),
        type: 'jpeg',
        quality: 91,
        timeout: 120000,
      });
      const vsAfter = await compare(image, jpg('after', name)),
        vsBefore = await compare(image, jpg('before', name));
      report.checks.push({ name, ...current, calls, imageSHA256: sha(image), vsAfter, vsBefore });
      console.log(name, vsAfter, vsBefore);
    }
    await Promise.all(jobs);
    report.files.sort((a, b) => a.path.localeCompare(b.path));
    assert.deepEqual(report.errors, []);
    assert(!report.files.some((f) => f.fromServiceWorker));
    clean();
  } finally {
    await fs.writeFile(path.join(out, 'delivery.json'), JSON.stringify(report, null, 2) + '\n');
    await b.close();
  }
  assert(
    report.checks.length === 12 &&
      report.checks.every((r) => r.vsAfter.playfieldSSIM > 0.98 && r.vsAfter.fullMeanAbsRGB < 2),
    'Gallery pixels differ; inspect images',
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
