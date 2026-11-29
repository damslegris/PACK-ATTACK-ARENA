// Reproduce a cache surviving a checkout + Python server restart on ONE
// origin. Arguments are disposable git-archive fixtures; never touch a clone.
// See review/production02/livraison/README.md for the fixture commits.
const fs = require('node:fs/promises');
const path = require('node:path');
const { once } = require('node:events');
const { spawn } = require('node:child_process');
const { createInterface } = require('node:readline');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const [result, port, ...editions] = process.argv.slice(2);
const origin = `http://127.0.0.1:${port}`;
const bundlePath = 'runtime/pack-attack.bundle.js';
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');

async function check() {
  assert.equal(editions.length, 3, 'Supply the Pass 11, f7b6c85 and corrected fixture directories');
  // Equal mtimes are intentional preconditions, not a measurement of a Mac.
  for (const file of ['index.html', bundlePath]) {
    const times = await Promise.all(
      editions.map(async (d) => Math.floor((await fs.stat(path.join(d, file))).mtimeMs / 1000)),
    );
    assert.equal(new Set(times).size, 1, `Set equal Last-Modified seconds for ${file} in the fixtures`);
  }
  const browser = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || '[]'),
  });
  const rows = [];
  try {
    const p = await browser.newPage({ viewport: { width: 848, height: 480 } });
    const cdp = await p.context().newCDPSession(p);
    await cdp.send('Network.enable');
    await cdp.send('Debugger.enable');
    let script;
    cdp.on('Debugger.scriptParsed', (e) => {
      if (e.url.startsWith(origin + '/' + bundlePath)) script = e.scriptId;
    });
    await p.addInitScript(() => {
      requestAnimationFrame = () => 0;
    });
    for (const [i, dir] of editions.entries()) {
      const server = spawn('python3', ['scripts/serve.py', port], {
        cwd: dir,
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      const exit = once(server, 'exit');
      const sent = {},
        received = {},
        requests = {};
      const extraReq = (e) => {
        sent[e.requestId] = e.headers;
      };
      const extraResp = (e) => {
        received[e.requestId] = e.statusCode;
      };
      const network = (e) => {
        const u = new URL(e.response.url);
        if (u.origin === origin && ['/', '/' + bundlePath].includes(u.pathname)) {
          requests[u.pathname] = {
            id: e.requestId,
            url: e.response.url,
            cacheControl: e.response.headers['Cache-Control'],
          };
        }
      };
      const describe = (key) => {
        const { id, ...fields } = requests[key];
        return {
          ...fields,
          ifModifiedSince: sent[id]?.['If-Modified-Since'] || null,
          wireStatus: received[id],
        };
      };
      cdp.on('Network.requestWillBeSentExtraInfo', extraReq);
      cdp.on('Network.responseReceivedExtraInfo', extraResp);
      cdp.on('Network.responseReceived', network);
      try {
        await Promise.race([
          once(createInterface({ input: server.stdout }), 'line'),
          exit.then(() => {
            throw Error('Server exited before listening');
          }),
        ]);
        script = null;
        // Identical navigation every time; do not clear cache or hard-reload.
        await p.goto(origin + '/');
        await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, { polling: 150, timeout: 150000 });
        assert(script);
        const executed = sha((await cdp.send('Debugger.getScriptSource', { scriptId: script })).scriptSource);
        const machine = await p.evaluate(() => ({
          presses: __PACK_ATTACK__.manager.world.root.children.filter((o) =>
            o.name.startsWith('Usine02 • Presse hydraulique'),
          ).length,
          badge: document.querySelector('#build-id')?.textContent || null,
          controller: navigator.serviceWorker?.controller?.scriptURL || null,
        }));
        const row = {
          fixture: path.basename(dir),
          bundleOnDisk: sha(await fs.readFile(path.join(dir, bundlePath))),
          executed,
          ...machine,
          entry: describe('/'),
          bundle: describe('/' + bundlePath),
        };
        if (i > 0) {
          const pic = 'review/production02/after/06-buffer.jpg';
          const gallery = await p.request.get(origin + '/' + pic);
          assert.equal(gallery.status(), 200);
          row.correctGallery = sha(await gallery.body()) === sha(await fs.readFile(path.join(dir, pic)));
          assert(row.correctGallery);
        }
        if (i === 2) {
          // Separate negative control: a broken intermediary supplies real
          // Pass 11 bytes under the corrected URL. SRI must prevent execution.
          await p.route('**/' + bundlePath + '*', (route) =>
            route.fulfill({
              contentType: 'application/javascript',
              path: path.resolve(editions[0], bundlePath),
            }),
          );
          await p.goto(origin + '/');
          await p.locator('#bundle-error').waitFor({ state: 'visible' });
          row.wrongBundleRejected = await p.evaluate(() => !window.__PACK_ATTACK__);
          assert(row.wrongBundleRejected);
        }
        rows.push(row);
        console.log(row.fixture, row.bundle.wireStatus, row.executed, row.presses, row.badge);
        await p.goto('about:blank');
      } finally {
        server.kill('SIGTERM');
        await exit;
        cdp.off('Network.requestWillBeSentExtraInfo', extraReq);
        cdp.off('Network.responseReceivedExtraInfo', extraResp);
        cdp.off('Network.responseReceived', network);
      }
    }
  } finally {
    await fs.writeFile(result, JSON.stringify(rows, null, 2) + '\n');
    await browser.close();
  }
  const [old, stale, fixed] = rows;
  assert(old.executed === old.bundleOnDisk && old.presses === 0);
  assert(stale.bundleOnDisk !== old.bundleOnDisk && stale.executed === old.executed && stale.presses === 0);
  assert.equal(stale.bundle.wireStatus, 304);
  assert(stale.bundle.ifModifiedSince && stale.correctGallery);
  assert(fixed.executed === fixed.bundleOnDisk && fixed.presses === 3 && fixed.badge);
  assert.equal(fixed.entry.wireStatus, 200);
  assert.equal(fixed.bundle.wireStatus, 200);
  assert.equal(fixed.bundle.cacheControl, 'no-store');
  assert(!rows.some((row) => row.controller));
}
check().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
