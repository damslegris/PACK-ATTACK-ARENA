// Fresh browser; actual controls, wall clock, requestAnimationFrame and default
// graphics. Read state for evidence only. This is not a gallery-pose replay.
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const [url, out] = process.argv.slice(2);
(async () => {
  await fs.mkdir(out, { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.PACK_CHROME_BIN,
    args: JSON.parse(process.env.PACK_CHROME_ARGS || '[]'),
  });
  const errors = [];
  try {
    const p = await b.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    p.on('requestfailed', (r) => errors.push(r.url() + ': ' + r.failure()?.errorText));
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url() + ' ' + r.status());
    });
    await p.goto(url);
    await p.waitForFunction(() => window.__PACK_ATTACK__?.ready, null, { timeout: 150000, polling: 150 });
    const title = await p.locator('#build-id').innerText();
    const snap = () =>
      p.evaluate(() => {
        const { manager: m, engine: e } = __PACK_ATTACK__,
          s = m.getPlayerState();
        return {
          phase: m.phase,
          quality: e.quality,
          seed: m.raceSeed,
          autopilot: m.autoPilotPlayer,
          x: s.x,
          y: s.y,
          z: s.z,
          time: m.raceTime,
          rank: s.liveRank,
          camera: e.camera.position.toArray(),
          fov: e.camera.fov,
        };
      });
    await p.locator('#btn-play').click();
    await p.locator('#btn-start-race').click();
    const grid = await snap();
    console.log('Start:', grid);
    await p.waitForFunction(() => __PACK_ATTACK__.manager.phase === 'RACING', null, {
      polling: 200,
      timeout: 180000,
    });
    await p.keyboard.down('ArrowUp');
    await p.waitForFunction(() => __PACK_ATTACK__.manager.getPlayerState().z < -63, null, {
      polling: 200,
      timeout: 240000,
    });
    await p.keyboard.up('ArrowUp');
    const enteringPress = await snap();
    await p.screenshot({ path: path.join(out, 'conduite.jpg'), type: 'jpeg', quality: 91, timeout: 60000 });
    const afterPhoto = await snap();
    assert.equal(grid.phase, 'COUNTDOWN');
    assert.equal(enteringPress.phase, 'RACING');
    assert(!enteringPress.autopilot);
    assert.deepEqual(errors, []);
    const report = {
      browser: b.version(),
      viewport: [960, 540],
      title,
      grid,
      enteringPress,
      afterPhoto,
      errors,
    };
    await fs.writeFile(path.join(out, 'native.json'), JSON.stringify(report, null, 2) + '\n');
    console.log('Native drive:', enteringPress);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
