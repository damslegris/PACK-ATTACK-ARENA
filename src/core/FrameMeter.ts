import { labels } from "./QualityPilot";
import type { Engine } from "./Engine";
import type { RaceManager } from "../race/RaceManager";
import { RenderClock } from "./RenderClock";
import { COURSE_SECTIONS } from "../config/courseData";

type Timer = { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number };
class Ring {
  buf = new Float32Array(120);
  n = 0;
  i = 0;
  reset() {
    this.i = this.n = 0;
  }
  put(v: number) {
    this.buf[this.i] = v;
    this.i = (this.i + 1) % this.buf.length;
    this.n = Math.min(this.buf.length, this.n + 1);
  }
  stats() {
    if (!this.n) return null;
    const s = this.buf.slice(0, this.n).sort();
    return {
      mean: s.reduce((a, b) => a + b, 0) / s.length,
      p50: s[Math.ceil(s.length * 0.5) - 1],
      p95: s[Math.ceil(s.length * 0.95) - 1],
    };
  }
}
/** Statistics start at actual Engine.render. The 3D counter excludes UI,
 * still frames and separate shadow / HDR passes. Never waits on the GPU. */
export class FrameMeter {
  private enabled = false;
  private box = document.createElement("output");
  private clock = new RenderClock();
  private cb = new Ring();
  private draws = new Ring();
  private cpu = new Ring();
  private phase = "";
  private refresh = -Infinity;
  private now = 0;
  private last = NaN;
  private submitted = false;
  private drawing = false;
  private start = 0;
  private cost = 0;
  private timer: Timer | null | undefined;
  private query: WebGLQuery | null = null;
  private timing = false;
  private sampled = -Infinity;
  private polled = 0;
  private gpu: number | null = null;
  private fresh: number | null = null;
  private autoReset = true;
  private calls = 0;
  private tris = 0;
  private inFrame = false;
  private interested = false;
  constructor(private e: Engine) {
    e.observer = this;
    this.box.id = "frame-meter";
    this.box.hidden = true;
    this.box.setAttribute("aria-label", "Cadence mesurée");
    document.body.append(this.box);
    window.addEventListener("keydown", (ev) => {
      if (
        ev.code !== "F8" ||
        ev.repeat ||
        ev.metaKey ||
        ev.altKey ||
        ev.ctrlKey ||
        ev.shiftKey
      )
        return;
      ev.preventDefault();
      this.enabled = !this.enabled;
      this.box.hidden = !this.enabled;
      this.refresh = -Infinity;
    });
    document.addEventListener("visibilitychange", () => {
      this.phase = "";
      this.clear();
    });
  }
  private get gl() {
    return this.e.renderer.getContext() as WebGL2RenderingContext;
  }
  private clear() {
    this.cb.reset();
    this.draws.reset();
    this.cpu.reset();
    this.last = NaN;
    this.clock.reset();
    this.gpu = this.fresh = null;
    this.calls = this.tris = 0;
    this.refresh = -Infinity;
    if (this.query) this.gl.deleteQuery(this.query);
    this.query = null;
    this.e.pilot.reset();
  }
  private poll() {
    if (!this.query || this.now - this.polled < 120) return;
    this.polled = this.now;
    const gl = this.gl;
    if (gl.getParameter(this.timer!.GPU_DISJOINT_EXT)) {
      gl.deleteQuery(this.query);
      this.query = null;
      this.gpu = this.fresh = null;
    } else if (gl.getQueryParameter(this.query, gl.QUERY_RESULT_AVAILABLE)) {
      const v = gl.getQueryParameter(this.query, gl.QUERY_RESULT) / 1e6;
      this.gpu = this.fresh = Number.isFinite(v) && v > 0 ? v : null;
      gl.deleteQuery(this.query);
      this.query = null;
    }
  }
  begin() {
    if (!this.inFrame) return;
    this.drawing = true;
    const rr = this.e.renderer,
      gl = this.gl;
    if (this.interested) {
      if (this.timer === undefined)
        this.timer = gl.getExtension("EXT_disjoint_timer_query_webgl2");
      this.poll();
      if (this.timer && !this.query && this.now - this.sampled >= 750) {
        this.sampled = this.now;
        this.query = gl.createQuery();
        if (this.query) {
          gl.beginQuery(this.timer.TIME_ELAPSED_EXT, this.query);
          this.timing = true;
        }
      }
    }
    if (this.enabled) {
      this.autoReset = rr.info.autoReset;
      rr.info.autoReset = false;
      rr.info.reset();
    }
    this.start = performance.now();
  }
  end() {
    if (!this.drawing) return;
    this.cost = performance.now() - this.start;
    this.submitted = true;
    this.drawing = false;
    if (this.timing) {
      this.gl.endQuery(this.timer!.TIME_ELAPSED_EXT);
      this.timing = false;
    }
    if (this.enabled) {
      const info = this.e.renderer.info;
      this.calls = info.render.calls;
      this.tris = info.render.triangles;
      info.autoReset = this.autoReset;
    }
  }
  frame(now: number, dt: number, m: RaceManager) {
    const phase = m.phase,
      p = this.e.pilot,
      j = this.e.journal,
      rr = this.e.renderer;
    const sig =
      phase +
      "/" +
      p.choice +
      "/" +
      this.e.quality +
      "/" +
      p.target +
      "/" +
      rr.domElement.width +
      "x" +
      rr.domElement.height;
    if (sig !== this.phase) {
      this.clear();
      this.phase = sig;
    }
    this.interested =
      this.enabled ||
      ((phase === "RACING" || phase === "GARAGE" || phase === "COUNTDOWN") &&
        (p.choice === "AUTO" || j.active));
    this.submitted = false;
    this.now = now;
    this.fresh = null;
    const due = this.clock.due(now, p.target),
      start = performance.now();
    this.inFrame = true;
    try {
      m.updateFrame(dt, due);
    } finally {
      this.inFrame = false;
    }
    const work = performance.now() - start,
      interval =
        this.submitted && Number.isFinite(this.last) ? now - this.last : null;
    if (this.submitted) this.last = now;
    if (this.enabled) {
      this.cb.put(dt * 1000);
      if (interval !== null) this.draws.put(interval);
      if (this.submitted) this.cpu.put(this.cost);
    }
    if (j.active && phase === "RACING") {
      const r = m.getPlayerState();
      const id =
        COURSE_SECTIONS.find((s) => r.z <= s.zStart && r.z > s.zEnd)?.id ??
        (r.z < 0 ? 9 : 1);
      j.note(p, rr.domElement.width, rr.domElement.height, m.raceTime);
      j.sample(
        id,
        dt * 1000,
        this.submitted,
        interval,
        this.cost,
        this.fresh,
        m.raceTime,
        1000 / (p.target || 60),
      );
      if (m.phase === "RESULTS") j.finish(r.finishTime);
    }
    if (interval !== null)
      this.e.observeFrame(interval, phase, work, this.fresh);
    this.box.hidden = !this.enabled || !!m.desk?.hidden;
    if (this.box.hidden || now - this.refresh < 480) return;
    this.refresh = now;
    const cb = this.cb.stats(),
      d = this.draws.stats(),
      cpu = this.cpu.stats(),
      hz = (v: number) => (1000 / v).toFixed(1),
      ms = (v: number) => v.toFixed(1);
    this.box.textContent = `RÉGIE · ${p.choice === "AUTO" ? "Auto / " : ""}${labels[this.e.quality]}   [F8]\nCible ${p.target || "écran"} · rAF ${cb ? hz(cb.mean) : "—"}/s\nSoumis ${d && now - this.last < 1500 ? hz(d.mean) : "0"}/s · pas de mesure écran\nIntervalle P50 / P95 ${d ? ms(d.p50) + " / " + ms(d.p95) : "—"} ms\nCPU soum. ${cpu ? ms(cpu.mean) : "—"} · GPU ${this.gpu === null ? "n/d" : ms(this.gpu)} ms\n${rr.domElement.width} × ${rr.domElement.height} · ${rr.getPixelRatio().toFixed(2)}× CSS · ${this.e.aaLabel}\n${this.calls} appels · ${this.tris.toLocaleString("fr-FR")} triangles\n${p.pending ? "→ " + labels[p.pending] + " au prochain arrêt" : p.reason}`;
  }
}
