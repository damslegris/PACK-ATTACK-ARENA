import {labels} from "./QualityPilot";
import type { Engine } from "./Engine";

type Timer = { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number };
/** F8 is observational. No forced finish, framebuffer read, render or timer
 * query unless requested. An unavailable/disjoint GPU result is not zero. */
export class FrameMeter {
  private enabled = false;
  private readonly box = document.createElement("output");
  private readonly intervals = new Float32Array(120);
  private readonly cpu = new Float32Array(120);
  private cursor = 0;
  private count = 0;
  private phase = "";
  private refresh = 0;
  private sampled = 0;
  private gpu: number | null = null;
  private ext?: Timer | null;
  private query: WebGLQuery | null = null;
  private running = false;
  private reset = true;
  constructor(private e: Engine) {
    this.box.id = "frame-meter";
    this.box.hidden = true;
    this.box.setAttribute("aria-label", "Mesures de rendu");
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
      this.phase = "";
      this.count = this.cursor = 0;
      this.refresh = 0;
      if (!this.enabled) this.cancel();
    });
    document.addEventListener("visibilitychange", () => {
      this.count = this.cursor = 0;
      this.phase = "";
      this.cancel();
    });
  }
  private cancel() {
    const gl = this.e.renderer.getContext() as WebGL2RenderingContext;
    if (this.query) gl.deleteQuery(this.query);
    this.query = null;
    this.gpu = null;
  }
  frame(
    now: number,
    dt: number,
    phase: string,
    hidden: boolean,
    update: () => void,
  ) {
    if (!this.enabled || hidden || document.hidden) {
      if (this.enabled) this.box.hidden = true;
      update();
      return;
    }
    this.box.hidden = false;
    const rr = this.e.renderer,
      gl = rr.getContext() as WebGL2RenderingContext;
    if (this.phase !== phase) {
      this.phase = phase;
      this.count = this.cursor = 0;
      this.cancel();
    }
    if (this.ext === undefined)
      this.ext = gl.getExtension("EXT_disjoint_timer_query_webgl2");
    if (this.ext && this.query) {
      if (gl.getParameter(this.ext.GPU_DISJOINT_EXT)) this.cancel();
      else if (gl.getQueryParameter(this.query, gl.QUERY_RESULT_AVAILABLE)) {
        this.gpu = gl.getQueryParameter(this.query, gl.QUERY_RESULT) / 1e6;
        gl.deleteQuery(this.query);
        this.query = null;
      }
    }
    if (
      this.ext &&
      !this.query &&
      phase !== "TITLE" &&
      now - this.sampled >= 600
    ) {
      this.query = gl.createQuery();
      if (this.query) {
        gl.beginQuery(this.ext.TIME_ELAPSED_EXT, this.query);
        this.running = true;
        this.sampled = now;
      }
    }
    this.reset = rr.info.autoReset;
    rr.info.autoReset = false;
    rr.info.reset();
    const start = performance.now();
    try {
      update();
    } finally {
      if (this.running) {
        gl.endQuery(this.ext!.TIME_ELAPSED_EXT);
        this.running = false;
      }
      rr.info.autoReset = this.reset;
    }
    this.cpu[this.cursor] = performance.now() - start;
    this.intervals[this.cursor] = dt * 1000;
    this.cursor = (this.cursor + 1) % 120;
    this.count = Math.min(120, this.count + 1);
    if (now - this.refresh < 450) return;
    this.refresh = now;
    const rows = Array.from(this.intervals.subarray(0, this.count)).sort(
        (a, b) => a - b,
      ),
      mean = rows.reduce((a, b) => a + b, 0) / rows.length;
    const cpu =
      this.cpu.subarray(0, this.count).reduce((a, b) => a + b, 0) / this.count;
    this.box.textContent = `RÉGIE · ${this.e.pilot.choice==='AUTO'?'Auto / ':''}${labels[this.e.quality]}   [F8]\n${(1 / dt).toFixed(1)} i/s · moy ${(1000 / mean).toFixed(1)}\nrAF ${(dt * 1000).toFixed(1)} ms · P95 ${rows[Math.ceil(rows.length * 0.95) - 1].toFixed(1)}\nJS+soumission ${cpu.toFixed(1)} ms · GPU ${this.gpu === null ? "—" : this.gpu.toFixed(1) + " ms"}\n${gl.drawingBufferWidth} × ${gl.drawingBufferHeight} · ${rr.getPixelRatio().toFixed(2)}× CSS\n${rr.info.render.calls} appels · ${rr.info.render.triangles.toLocaleString("fr-FR")} triangles`;
  }
}
