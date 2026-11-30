export type QualityPreset = "HIGH" | "MEDIUM" | "PERFORMANCE";
export type QualityChoice = QualityPreset | "AUTO";
export const labels: Record<QualityChoice, string> = {
  AUTO: "Auto",
  PERFORMANCE: "Fluide",
  MEDIUM: "Équilibré",
  HIGH: "Showcase",
};
const key = "pack-attack/graphics/11";
/** Only presentation timestamps go in. No UA, GPU name, synthetic benchmark
 * or feedback from the fixed-step simulation. Manual modes bypass the pilot. */
export class QualityPilot {
  choice: QualityChoice = "AUTO";
  tier: QualityPreset = "PERFORMANCE";
  scale = 1;
  manual = 1;
  pending: QualityPreset | null = null;
  private slow = 0;
  private fast = 0;
  private window: number[] = [];
  private phase = "";
  private settle = 8;
  constructor() {
    try {
      const j = JSON.parse(localStorage.getItem(key) || "null");
      if (!j || !Object.hasOwn(labels, j.choice)) return;
      this.choice = j.choice;
      this.tier =
        this.choice === "AUTO"
          ? j.tier === "MEDIUM"
            ? "MEDIUM"
            : "PERFORMANCE"
          : this.choice;
      if (Number.isFinite(j.scale))
        this.scale = Math.min(1, Math.max(0.68, j.scale));
      if ([0.75, 0.9, 1].includes(j.manual)) this.manual = j.manual;
    } catch {
      /* a private browser may decline persistent storage */
    }
  }
  private save() {
    try {
      localStorage.setItem(
        key,
        JSON.stringify({
          choice: this.choice,
          tier: this.pending ?? this.tier,
          scale: this.scale,
          manual: this.manual,
        }),
      );
    } catch {}
  }
  reset() {
    this.slow = this.fast = 0;
    this.window.length = 0;
    this.settle = 8;
  }
  select(q: QualityChoice) {
    this.choice = q;
    this.pending = null;
    this.scale = 1;
    this.tier = q === "AUTO" ? "PERFORMANCE" : q;
    this.reset();
    this.save();
  }
  definition(n: number) {
    if ([0.75, 0.9, 1].includes(n)) {
      this.manual = n;
      this.save();
    }
  }
  observe(ms: number, phase: string) {
    if (this.choice !== "AUTO") return false;
    if (this.phase !== phase) {
      this.reset();
      this.phase = phase;
    }
    if (
      (phase !== "GARAGE" && phase !== "COUNTDOWN" && phase !== "RACING") ||
      !(ms > 0)
    )
      return false;
    if (this.settle > 0) {
      this.settle--;
      return false;
    }
    this.window.push(ms);
    if (this.window.length < 18) return false;
    this.window.sort((a, b) => a - b);
    const p75 = this.window[13];
    this.window.length = 0;
    this.slow = p75 > 25 ? this.slow + 1 : 0;
    this.fast = p75 < 18.4 ? this.fast + 1 : 0;
    if (this.slow >= 2) {
      this.fast = this.slow = 0;
      if (this.scale > 0.681) {
        this.scale = Math.max(
          0.68,
          Math.round((this.scale - 0.08) * 100) / 100,
        );
        this.save();
        return true;
      }
      if (this.tier === "MEDIUM") {
        this.pending = "PERFORMANCE";
        this.save();
      }
    }
    if (this.fast >= 6) {
      this.slow = this.fast = 0;
      if (this.scale < 1) {
        this.scale = Math.min(1, Math.round((this.scale + 0.04) * 100) / 100);
        this.save();
        return true;
      }
      if (phase === "RACING" && this.tier === "PERFORMANCE") {
        this.pending = "MEDIUM";
        this.save();
      }
    }
    return false;
  }
  // Change shader/shadow families at menu / next start, never mid-corner.
  boundary() {
    if (!this.pending || this.choice !== "AUTO") return false;
    this.tier = this.pending;
    this.pending = null;
    this.scale = 1;
    this.reset();
    this.save();
    return true;
  }
}
