import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const [output] = process.argv.slice(2);
assert(output, 'Usage: node scripts/test_presentation.mjs <report.json>');
const debugUrl = process.env.PACK_CHROME_DEBUG || 'http://127.0.0.1:9227';
const gameUrl = process.env.PACK_GAME_URL || 'http://127.0.0.1:8080/';
const focusOverride = process.env.PACK_DOF === 'off' ? false : process.env.PACK_DOF === 'on' ? true : null;
const pages = (await (await fetch(new URL('/json/list', debugUrl))).json()).filter(target => target.type === 'page');
assert.equal(pages.length, 1, 'Use an isolated Chrome session with exactly one tab');

const names = {
  start: 'pack-attack-trace-start',
  racing: 'pack-attack-trace-racing',
  end: 'pack-attack-trace-end',
  scheduler: 'DisplayScheduler::BeginFrame',
  rendererScheduler: 'Scheduler::BeginFrame',
  swap: 'Display::DrawAndSwap',
  presentation: 'Display::FrameDisplayed',
  rendererPresentation: 'AnimationFrame::Presentation',
  macCommit: 'CommitPresentedFrameToCA',
  macFallback: 'ExternalBeginFrameSourceMac::CreateDelayBasedTimeSource',
};
const tracked = new Set(Object.values(names));
const events = [];
const errors = [];
const pending = new Map();
const socket = new WebSocket(pages[0].webSocketDebuggerUrl);
let nextId = 0;
let resolveTrace;
const traceComplete = new Promise(resolve => { resolveTrace = resolve; });

await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.id) {
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(JSON.stringify(message.error)));
    else request.resolve(message.result);
  }
  if (message.method === 'Tracing.dataCollected') {
    for (const event of message.params.value) {
      if (tracked.has(event.name)) events.push(event);
    }
  }
  if (message.method === 'Tracing.tracingComplete') resolveTrace(message.params);
  if (message.method === 'Runtime.exceptionThrown') {
    const exception = message.params.exceptionDetails;
    errors.push(exception.exception?.description ?? exception.text);
  }
  if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
    errors.push(message.params.args.map(argument => argument.value ?? argument.description).join(' '));
  }
});
socket.addEventListener('close', () => {
  for (const request of pending.values()) request.reject(new Error('Chrome disconnected'));
});

function call(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const { result, exceptionDetails } = await call('Runtime.evaluate', {
    expression, returnByValue: true, awaitPromise: true, userGesture: true,
  });
  assert(!exceptionDetails, exceptionDetails?.exception?.description ?? exceptionDetails?.text);
  return result.value;
}

function cadence(timestamps, durationMs) {
  const times = timestamps.slice().sort((a, b) => a - b);
  const gaps = times.slice(1).map((value, index) => value - times[index]).sort((a, b) => a - b);
  const percentile = fraction => gaps[Math.ceil(gaps.length * fraction) - 1] ?? null;
  return {
    count: times.length,
    eventsPerSecond: times.length * 1000 / durationMs,
    medianIntervalMs: percentile(0.5),
    p95IntervalMs: percentile(0.95),
    maxIntervalMs: gaps.at(-1) ?? null,
  };
}

function summarize(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  return {
    count: sorted.length,
    mean: sorted.length ? sorted.reduce((sum, value) => sum + value, 0) / sorted.length : null,
    p95: sorted[Math.ceil(sorted.length * 0.95) - 1] ?? null,
    max: sorted.at(-1) ?? null,
  };
}

try {
  const browser = await call('Browser.getVersion');
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: gameUrl });
  for (let attempt = 0; !(await evaluate('!!window.__PACK_ATTACK__?.ready')); attempt++) {
    assert(attempt < 100, `Game did not boot at ${gameUrl}\n${errors.join('\n')}`);
    await delay(200);
  }
  const hardware = await evaluate(`(() => {
    const { engine, manager } = __PACK_ATTACK__;
    engine.setQuality('HIGH');
    if (${focusOverride !== null}) engine.depthOfFieldEnabled=${focusOverride};
    manager.startRace(2026);
    const gl = engine.renderer.getContext();
    const debug = gl.getExtension('WEBGL_debug_renderer_info');
    return { renderer: gl.getParameter(debug?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER),
      viewport: [gl.drawingBufferWidth, gl.drawingBufferHeight], dpr: devicePixelRatio,
      depthOfField:engine.depthOfFieldEnabled };
  })()`);
  assert.deepEqual(hardware.viewport, [1920, 1080]);
  assert.equal(hardware.dpr, 1);
  await delay(1000);
  await call('Tracing.start', {
    categories: 'cc,benchmark,viz,devtools.timeline,blink.user_timing,gpu,disabled-by-default-display.framedisplayed',
    options: 'record-as-much-as-possible',
  });
  const sample = await evaluate(`new Promise((resolve, reject) => {
    const {manager, engine} = __PACK_ATTACK__;
    manager.startRace(2026);
    manager.autoPilotPlayer = true;
    manager.cpuStepMs.length = 0;
    manager.frameTimesMs.length = 0;
    const started = performance.now();
    const callbacks = [];
    const drawCalls = [];
    const triangles = [];
    let racingAt = null;
    let racingSampleIndex = 0;
    performance.mark(${JSON.stringify(names.start)});
    const timeout = setTimeout(() => reject(new Error('Timed out waiting for rendered race launch')), 20000);
    function frame(timestamp) {
      callbacks.push(timestamp);
      drawCalls.push(engine.renderer.info.render.calls);
      triangles.push(engine.renderer.info.render.triangles);
      if (manager.phase === 'RACING' && racingAt === null) {
        performance.mark(${JSON.stringify(names.racing)});
        racingAt = performance.now();
        racingSampleIndex = manager.cpuStepMs.length - 1;
      }
      if (racingAt === null || performance.now() - racingAt < 3000) {
        requestAnimationFrame(frame);
        return;
      }
      clearTimeout(timeout);
      performance.mark(${JSON.stringify(names.end)});
      manager.autoPilotPlayer = false;
      resolve({ started, racingAt, racingSampleIndex, ended: performance.now(), callbacks, racers: manager.racers.length,
        cpuUpdateMs: [...manager.cpuStepMs], cpuUpdateAndSubmissionMs: [...manager.frameTimesMs],
        drawCalls, triangles });
    }
    requestAnimationFrame(frame);
  })`);
  await call('Tracing.end');
  const trace = await Promise.race([
    traceComplete,
    delay(15000, null, { ref: false }).then(() => { throw new Error('Chrome did not finish exporting trace'); }),
  ]);
  assert(!trace.dataLossOccurred, 'Chrome dropped trace events');
  assert.equal(sample.racers, 12);

  const mark = name => {
    const matches = events.filter(event => event.name === name);
    assert.equal(matches.length, 1, `Missing or ambiguous trace marker ${name}`);
    return matches[0];
  };
  const rendererPid = mark(names.start).pid;
  const traceInterval = (start, end, callbackStart, callbackEnd) => {
    const first = mark(start).ts;
    const last = mark(end).ts;
    const durationMs = (last - first) / 1000;
    const active = events.filter(event => first <= event.ts && event.ts < last);
    const timestamps = (name, pid) => [...new Set(active.filter(event => event.name === name &&
      (pid === undefined || event.pid === pid)).map(event => event.ts))];
    const rate = times => cadence(times.map(timestamp => timestamp / 1000), durationMs);
    const vizPresentation = timestamps(names.presentation);
    const rendererPresentation = timestamps(names.rendererPresentation, rendererPid);
    const vizTimes = new Set(vizPresentation);
    assert(vizPresentation.length, 'Chrome trace did not report compositor presentation feedback');
    const rendererBeginFrames = active.filter(event => event.name === names.rendererScheduler && event.pid === rendererPid);
    return {
      durationMs,
      requestAnimationFrame: cadence(sample.callbacks.filter(time => callbackStart <= time && time < callbackEnd), durationMs),
      vizDisplayBeginFrames: rate(timestamps(names.scheduler)),
      vizDrawAndSwap: rate(timestamps(names.swap)),
      vizPresentationFeedback: rate(vizPresentation),
      rendererPresentationFeedback: rate(rendererPresentation),
      exactPresentationTimestampMatches: rendererPresentation.filter(timestamp => vizTimes.has(timestamp)).length,
      macCoreAnimationCommits: rate(timestamps(names.macCommit)),
      rendererBeginFrameIntervalsUs: [...new Set(rendererBeginFrames.map(event => event.args.args.interval_us))],
      rendererUnthrottledIntervalsUs: [...new Set(rendererBeginFrames.map(event => event.args.args.unthrottled_interval_us))],
      rendererBeginFramesThrottled: rendererBeginFrames.filter(event => event.args.args.frames_throttled_since_last > 0).length,
    };
  };
  const workload = (start, end) => ({
    cpuUpdateMs: summarize(sample.cpuUpdateMs.slice(start, end)),
    cpuUpdateAndSubmissionMs: summarize(sample.cpuUpdateAndSubmissionMs.slice(start, end)),
    drawCalls: summarize(sample.drawCalls.slice(start, end)),
    triangles: summarize(sample.triangles.slice(start, end)),
  });
  const report = {
    browser, gameUrl, hardware, seed: 2026, quality: 'HIGH', racers: sample.racers,
    countdown: {
      ...traceInterval(names.start, names.racing, sample.started, sample.racingAt),
      workload: workload(0, sample.racingSampleIndex),
    },
    firstThreeRaceSeconds: {
      ...traceInterval(names.racing, names.end, sample.racingAt, sample.ended),
      workload: workload(sample.racingSampleIndex),
    },
    macDisplayLinkFallbackCreations: events.filter(event => event.name === names.macFallback).length,
    interpretation: 'Chromium compositor feedback. A physical display requires independent scan-out verification.',
    errors,
  };
  await writeFile(output, JSON.stringify(report, null, 2) + '\n');
  assert.deepEqual(errors, []);
} finally {
  socket.close();
}
