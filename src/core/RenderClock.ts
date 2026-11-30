import type { RenderTargetHz } from "./QualityPilot";
/** Deadline accumulator: distribute 60 submissions across e.g. 144 callbacks.
 * No catch-up draws, no sleep/busy loop, and never a physics timestep here. */
export class RenderClock {
  private next = NaN;
  private target: RenderTargetHz = 0;
  reset() {
    this.next = NaN;
  }
  due(now: number, target: RenderTargetHz) {
    if (!target) {
      this.reset();
      this.target = 0;
      return true;
    }
    const step = 1000 / target;
    if (!Number.isFinite(this.next) || target !== this.target) {
      this.target = target;
      this.next = now;
    }
    if (now + 0.55 < this.next) return false;
    this.next +=
      step * Math.max(1, Math.floor((now + 0.55 - this.next) / step) + 1);
    return true;
  }
}
