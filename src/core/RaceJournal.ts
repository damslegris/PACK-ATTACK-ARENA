import type { QualityPilot } from "./QualityPilot";
import { BUILD } from "./BuildIdentity";
// Bounded histograms, not per-frame traces. Half-ms bins through 128 ms;
// quantiles above that threshold use power-of-two buckets; max is exact.
class Distribution {
  private bins = new Uint32Array(275);
  n = 0;
  sum = 0;
  max = 0;
  add(ms: number) {
    if (!Number.isFinite(ms) || ms < 0) return;
    this.n++;
    this.sum += ms;
    this.max = Math.max(this.max, ms);
    this.bins[
      Math.min(
        274,
        ms <= 128 ? Math.ceil(ms * 2) : 256 + Math.ceil(Math.log2(ms / 128)),
      )
    ]++;
  }
  q(p: number) {
    if (!this.n) return null;
    let n = 0;
    for (let i = 0; i < this.bins.length; i++) {
      n += this.bins[i];
      if (n >= this.n * p)
        return Math.min(this.max, i <= 256 ? i / 2 : 128 * 2 ** (i - 256));
    }
    return this.max;
  }
  json() {
    return {
      n: this.n,
      mean: this.n ? +(this.sum / this.n).toFixed(2) : null,
      p50: this.q(0.5),
      p95: this.q(0.95),
      p99: this.q(0.99),
      max: this.n ? +this.max.toFixed(2) : null,
    };
  }
}
class Segment {
  cb = new Distribution();
  draw = new Distribution();
  cpu = new Distribution();
  gpu = new Distribution();
  submitted = 0;
  over50 = 0;
  late = 0;
  clipped = 0;
  json() {
    return {
      callbacks: this.cb.json(),
      submissions: this.submitted,
      intervalMs: this.draw.json(),
      cpuSubmitMs: this.cpu.json(),
      gpuMs: this.gpu.json(),
      over50: this.over50,
      over1_5Budget: this.late,
      visibleWallSec: +(this.cb.sum / 1000).toFixed(3),
      over50msBoundSec: +(this.clipped / 1000).toFixed(3),
    };
  }
}
export class RaceJournal {
  active = false;
  available = false;
  private seed = 0;
  private total = new Segment();
  private sectors: Segment[] = [];
  private spikes: { ms: number; sector: number; t: number }[] = [];
  private changes: object[] = [];
  private signature = "";
  private official = 0;
  private simulation = 0;
  start(seed: number, on: boolean) {
    this.active = on;
    this.available = false;
    this.official = this.simulation = 0;
    this.seed = seed;
    this.signature = "";
    if (!on) return;
    this.total = new Segment();
    this.sectors = Array.from({ length: 9 }, () => new Segment());
    this.spikes = [];
    this.changes = [];
  }
  cancel() {
    this.active = false;
  }
  note(p: QualityPilot, w: number, h: number, t: number) {
    if (!this.active) return;
    const sig = [p.choice, p.tier, p.target, p.revision, w, h].join("/");
    if (sig !== this.signature) {
      this.signature = sig;
      if (this.changes.length === 48) this.changes.splice(1, 1);
      this.changes.push({
        sec: +t.toFixed(2),
        profile: p.tier,
        choice: p.choice,
        hz: p.target || "écran",
        buffer: [w, h],
        reason: p.reason,
      });
    }
  }
  sample(
    sector: number,
    dt: number,
    submitted: boolean,
    interval: number | null,
    cpu: number,
    gpu: number | null,
    t: number,
    budget: number,
  ) {
    if (!this.active) return;
    const add = (s: Segment) => {
      s.cb.add(dt);
      s.clipped += Math.max(0, dt - 50);
      if (submitted) {
        s.submitted++;
        s.cpu.add(cpu);
      }
      if (interval !== null) {
        s.draw.add(interval);
        if (interval > 50) s.over50++;
        if (interval > 1.5 * budget) s.late++;
      }
      if (gpu !== null) s.gpu.add(gpu);
    };
    add(this.total);
    add(this.sectors[sector - 1]);
    this.simulation = t;
    if (
      interval !== null &&
      interval > 1.5 * budget &&
      (this.spikes.length < 8 ||
        interval > this.spikes[this.spikes.length - 1].ms)
    ) {
      this.spikes.push({ ms: +interval.toFixed(2), sector, t: +t.toFixed(2) });
      this.spikes.sort((a, b) => b.ms - a.ms);
      if (this.spikes.length > 8) this.spikes.pop();
    }
  }
  finish(official: number) {
    if (this.active) {
      this.official = official;
      this.available = true;
      this.active = false;
    }
  }
  report() {
    return {
      format: "pack-attack/cadence-12/v1",
      build: BUILD,
      seed: this.seed,
      officialFinishSec: this.official,
      lastSimSec: this.simulation,
      scope:
        "RACING visible, hors pauses/onglet caché. Soumission de scène ≠ présentation écran. GPU asynchrone si disponible. Quantiles histogrammes.",
      total: this.total.json(),
      sectors: this.sectors.map((s, i) => ({ sector: i + 1, ...s.json() })),
      spikes: this.spikes,
      quality: this.changes,
    };
  }
  download() {
    if (!this.available) return;
    const url = URL.createObjectURL(
        new Blob([JSON.stringify(this.report(), null, 2)], {
          type: "application/json",
        }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = `PACK-ATTACK-12-course-${this.seed}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
}
