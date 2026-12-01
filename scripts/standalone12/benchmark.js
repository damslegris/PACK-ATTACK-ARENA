// File-player adapter for the published RaceJournal. No second frame loop,
// timer queries or record stream. Read a small allowlist once at the finish;
// a later resize/replay must not mislabel the race the user is downloading.
const diskBenchmark = (() => {
  const read = fn => { try { return fn() ?? null; } catch { return null; } };
  const round = v => Math.round(v * 1000) / 1000;
  function renderer(gl) {
    const ext = read(() => gl.getExtension('WEBGL_debug_renderer_info'));
    const name = ext && read(() => gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
    // Keep the adapter family, not PCI IDs, UUIDs, driver build or a raw UA.
    const clean = name?.replace(/\(0x[\da-f]+\)|0x[\da-f]+|\b[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}\b/gi, '').replace(/\s+/g, ' ').trim();
    return { model: clean || null, generic: read(() => gl.getParameter(gl.RENDERER)) };
  }
  function platform() {
    const ua = read(() => navigator.userAgent) || '';
    const os = /Windows NT/.test(ua) ? 'Windows' : /Macintosh|Mac OS X/.test(ua) ? 'macOS' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : null;
    for (const [name, pattern] of [['Edge', /Edg\/(\d+(?:\.\d+)*)/], ['Firefox', /Firefox\/(\d+(?:\.\d+)*)/], ['Chromium (headless)', /HeadlessChrome\/(\d+(?:\.\d+)*)/], ['Chrome/Chromium', /Chrome\/(\d+(?:\.\d+)*)/], ['Safari', /Version\/(\d+(?:\.\d+)*).*Safari\//]]) {
      const match = ua.match(pattern);
      if (match) return { os, browser: name, browserVersionReported: match[1] };
    }
    return { os, browser: null, browserVersionReported: null };
  }
  function snapshot(e) {
    const gl = e.renderer.getContext();
    const caps = {};
    for (const key of ['MAX_TEXTURE_SIZE','MAX_3D_TEXTURE_SIZE','MAX_RENDERBUFFER_SIZE','MAX_SAMPLES','MAX_TEXTURE_IMAGE_UNITS','MAX_VERTEX_TEXTURE_IMAGE_UNITS']) caps[key] = read(() => gl.getParameter(gl[key]));
    for (const key of ['EXT_color_buffer_float','EXT_disjoint_timer_query_webgl2','KHR_parallel_shader_compile']) caps[key] = read(() => !!gl.getExtension(key));
    return {
      ...platform(), gpu: renderer(gl), webgl: { version: read(() => gl.getParameter(gl.VERSION)), capabilities: caps },
      logicalProcessorsReported: read(() => navigator.hardwareConcurrency), approximateMemoryGiB: read(() => navigator.deviceMemory),
      displayCssPx: [screen.width, screen.height], viewportCssPx: [innerWidth, innerHeight], devicePixelRatio,
      internalRenderPx: [gl.drawingBufferWidth, gl.drawingBufferHeight],
      choice: e.pilot.choice, profile: e.quality, aa: e.aaLabel, target: e.pilot.target || 'uncapped',
    };
  }
  const withRate = s => ({ ...s, submissionsPerSecond: s.visibleWallSec > 0 ? round(s.submissions / s.visibleWallSec) : null });
  function attach(engine) {
    const journal = engine.journal, finish = journal.finish.bind(journal), report = journal.report.bind(journal);
    let hardware = null;
    journal.finish = official => {
      finish(official);
      if (journal.available) hardware = read(() => snapshot(engine));
    };
    journal.report = () => {
      const r = report();
      if (!journal.available) return r;
      return { ...r, benchmarkFormat: 'pack-attack/standalone-hardware/v1', hardwareAtFinish: hardware,
        total: withRate(r.total), sectors: r.sectors.map(withRate),
        timing: { activeWallSecMinusSimulationSec: round(r.total.visibleWallSec - r.lastSimSec),
          lostTo50msCapSec: r.total.over50msBoundSec },
        interpretation: 'Résolution écran en pixels CSS. Fréquence = soumissions / secondes murales actives, pas présentations écran. Les quantiles >128 ms utilisent des bacs logarithmiques. Historique qualité borné à 48 états. null = inconnu ; n = 0 : aucun échantillon.',
      };
    };
  }
  return { attach, renderer };
})();
