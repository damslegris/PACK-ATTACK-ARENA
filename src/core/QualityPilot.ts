export type QualityPreset = "PERFORMANCE" | "MEDIUM" | "HIGH";
export type QualityChoice = QualityPreset | "AUTO";
export type RenderTargetHz = 0 | 30 | 60;
export const labels: Record<QualityChoice, string> = {
  AUTO: "Auto",
  PERFORMANCE: "Fluide",
  MEDIUM: "Équilibré",
  HIGH: "Showcase",
};
const tiers: QualityPreset[] = ["PERFORMANCE", "MEDIUM", "HIGH"];
const key = "pack-attack/graphics/12",
  legacy = "pack-attack/graphics/11";
const manualScales = [1, 0.9, 0.75, 0.6];
/** Physical pixel budget, independent of the DOM. On a desktop don't spend
 * the first megpixel on post effects while the track is a 730-line image. */
export function definition(
  w: number,
  h: number,
  dpr: number,
  q: QualityPreset,
  factor: number,
  automatic: boolean,
  emergency: boolean,
) {
  const i = tiers.indexOf(q),
    ceiling = Math.min(
      dpr,
      [1.35, 1.75, 2][i],
      Math.sqrt([2073600, 3686400, 5760000][i] / (w * h)),
    );
  const readable = Math.min(dpr, Math.max(Math.min(1, dpr), 900 / h));
  const floor =
    automatic && !emergency
      ? Math.min(ceiling, readable)
      : Math.min(ceiling, Math.min(1, 360 / Math.min(w, h)));
  return Math.min(ceiling, Math.max(floor, ceiling * factor));
}
/** No UA or GPU-name detection. Each entry is one submitted world image,
 * not one callback. Unknown GPU cost allows a slower reversible trial. */
export class QualityPilot {
  choice: QualityChoice = "AUTO";
  tier: QualityPreset = "MEDIUM";
  scale = 1;
  manual = 1;
  target: RenderTargetHz = 60;
  log = false;
  trim = false;
  emergency = false;
  pending: QualityPreset | null = null;
  reason = "Départ en Équilibré";
  revision = 0;
  private learned: QualityPreset = "MEDIUM";
  private learnedScale = 1;
  private phase = "";
  private settle = 8;
  private slow = 0;
  private fast = 0;
  private count = 0;
  private elapsed = 0;
  private cpu = 0;
  private gpu = 0;
  private gpuN = 0;
  private severe = 0;
  private intervals = new Float64Array(120);
  constructor() {
    try {
      const raw = localStorage.getItem(key);
      const j = JSON.parse(raw ?? localStorage.getItem(legacy) ?? "null");
      if (!j || !Object.hasOwn(labels, j.choice)) return;
      this.choice = j.choice;
      this.learned = raw && tiers.includes(j.learned) ? j.learned : "MEDIUM";
      this.learnedScale =
        raw && Number.isFinite(j.learnedScale)
          ? Math.min(1, Math.max(0.55, j.learnedScale))
          : 1;
      this.tier = this.choice === "AUTO" ? this.learned : this.choice;
      this.scale = this.choice === "AUTO" ? this.learnedScale : 1;
      this.emergency = !!raw && j.emergency === true && this.choice === "AUTO";
      this.trim = this.emergency;
      this.target = raw && [0, 30, 60].includes(j.target) ? j.target : 60;
      this.manual = manualScales.includes(j.manual) ? j.manual : 1;
      this.log = !!raw && j.log === true;
      this.reason =
        this.choice === "AUTO"
          ? "Profil de départ · " + labels[this.tier]
          : "Choix manuel";
    } catch {}
  }
  private save() {
    try {
      localStorage.setItem(
        key,
        JSON.stringify({
          choice: this.choice,
          learned: this.learned,
          learnedScale: this.learnedScale,
          manual: this.manual,
          target: this.target,
          emergency: this.emergency,
          log: this.log,
        }),
      );
    } catch {}
  }
  private clearWindow() {
    this.count = this.elapsed = this.cpu = this.gpu = this.gpuN = 0;
  }
  reset() {
    this.fast = this.slow = this.severe = 0;
    this.settle = 8;
    this.clearWindow();
  }
  private change(text: string) {
    this.reason = text;
    this.revision++;
    this.learnedScale = this.scale;
    this.reset();
    this.save();
    return true;
  }
  select(choice: QualityChoice) {
    if (choice === this.choice) return;
    this.choice = choice;
    this.pending = null;
    this.tier = choice === "AUTO" ? this.learned : choice;
    this.scale = choice === "AUTO" ? this.learnedScale : 1;
    this.trim = this.emergency = false;
    this.reason =
      choice === "AUTO" ? "Auto repris : " + labels[this.tier] : "Choix manuel";
    this.revision++;
    this.reset();
    this.save();
  }
  definition(n: number) {
    if (manualScales.includes(n)) {
      this.manual = n;
      this.save();
    }
  }
  setTarget(n: RenderTargetHz) {
    if (![0, 30, 60].includes(n)) return;
    this.target = n;
    this.pending = null;
    this.reason = "Cible modifiée";
    this.revision++;
    this.reset();
    this.save();
  }
  setLog(on: boolean) {
    this.log = on;
    this.save();
  }
  private request(t: QualityPreset | null, reason: string) {
    if (this.pending !== t) {
      this.pending = t;
      this.reason = reason;
      this.revision++;
    }
  }
  boundary() {
    if (this.choice !== "AUTO" || !this.pending) return false;
    const up = tiers.indexOf(this.pending) > tiers.indexOf(this.tier);
    this.learned = this.tier = this.pending;
    this.pending = null;
    if (up) {
      this.scale = 1;
      this.trim = this.emergency = false;
    } else this.scale = Math.max(0.75, this.scale);
    return this.change("Palier appliqué : " + labels[this.tier]);
  }
  observe(ms: number, cpuMs: number, gpuMs: number | null, phase: string) {
    if (this.phase !== phase) {
      this.reset();
      this.phase = phase;
    }
    if (
      this.choice !== "AUTO" ||
      !["RACING", "COUNTDOWN", "GARAGE"].includes(phase) ||
      !(ms > 0)
    )
      return false;
    if (this.settle > 0) {
      this.settle--;
      return false;
    }
    const budget = 1000 / (this.target || 60),
      i = tiers.indexOf(this.tier);
    this.intervals[this.count++] = ms;
    this.elapsed += ms;
    this.cpu += cpuMs;
    if (gpuMs !== null) {
      this.gpu += gpuMs;
      this.gpuN++;
    }
    this.severe = ms > 2.5 * budget ? this.severe + 1 : 0;
    // Weak-device escape without waiting 120 seconds for 120 samples.
    if (
      this.severe >= 6 &&
      (!this.emergency || this.scale > 0.55 || !this.trim)
    ) {
      this.trim = this.emergency = true;
      this.scale = Math.max(0.55, Math.round((this.scale - 0.15) * 100) / 100);
      if (i > 0) this.pending = tiers[i - 1];
      else this.pending = null;
      return this.change("Secours : décor réduit, définition abaissée");
    }
    if (this.count < 120 && (this.count < 12 || this.elapsed < 1000))
      return false;
    const s = this.intervals.subarray(0, this.count).sort(),
      p95 = s[Math.ceil(s.length * 0.95) - 1],
      avg = this.elapsed / this.count,
      cost = this.cpu / this.count,
      gpu = this.gpuN ? this.gpu / this.gpuN : null;
    this.clearWindow();
    const late =
      avg > budget * 1.13 ||
      p95 > budget * 1.68 ||
      (gpu !== null && gpu > budget * 0.98);
    const room =
      avg <= budget * 1.055 &&
      p95 <= budget * 1.64 &&
      cost < budget * 0.66 &&
      (gpu === null || gpu < budget * 0.73);
    this.slow = late ? this.slow + 1 : 0;
    this.fast = room ? this.fast + 1 : 0;
    if (late && this.pending && tiers.indexOf(this.pending) > i)
      this.request(null, "Promotion annulée : intervalle long");
    if (this.slow >= 2) {
      this.slow = 0;
      if (!this.trim) {
        this.trim = true;
        return this.change("Décor lointain allégé en premier");
      }
      if (i > 0) this.request(tiers[i - 1], "Repli au prochain arrêt");
      if (this.scale > 0.55) {
        this.scale = Math.max(
          0.55,
          Math.round((this.scale - 0.09) * 100) / 100,
        );
        this.emergency ||= i === 0;
        return this.change("Définition ajustée · protection de la piste");
      }
      // Also escape *sustained* moderate overload at the CSS floor, even
      // before the next material boundary. A 32 ms device isn't a 60 Hz one.
      if (!this.emergency) {
        this.emergency = true;
        return this.change("Secours durable : passage sous le plancher net");
      }
    }
    if (this.fast >= (gpu === null ? 5 : 3)) {
      this.fast = 0;
      if (this.pending && tiers.indexOf(this.pending) < i)
        this.request(null, "Repli annulé : cadence rétablie");
      if (this.scale < 1) {
        this.scale = Math.min(1, Math.round((this.scale + 0.1) * 100) / 100);
        return this.change("Marge durable : définition restaurée");
      }
      if (this.trim || this.emergency) {
        this.trim = this.emergency = false;
        return this.change("Définition nette · décor rétabli");
      }
      if (phase === "RACING" && i < 2)
        this.request(
          tiers[i + 1],
          "Prêt pour " + labels[tiers[i + 1]] + " au prochain arrêt",
        );
    }
    return false;
  }
}
