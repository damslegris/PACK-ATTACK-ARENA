import { Euler, Quaternion, Vector3, type PerspectiveCamera } from "three";

// Created only on entering inspection; abort removes every desk listener. No
// key trapping, global flight shortcuts or pointer lock on the competitive grid.
export class InspectionDesk {
  free = false;
  hidden = false;
  stopped = false;
  time = 0; // industrial clock, independent of both pilot and camera
  speed = 28;
  private readonly stop = new AbortController();
  private readonly held = new Set<string>();
  private angles = new Euler(0, 0, 0, "YXZ");
  private local = new Vector3();
  private right = new Vector3();
  private forward = new Vector3();
  private saved = new Vector3();
  private rotation = new Quaternion();
  private fov = 55;
  private drag = false;
  constructor(
    private eye: PerspectiveCamera,
    private canvas: HTMLCanvasElement,
    private switchDriver: (attached: boolean) => void,
    sector: (n: number) => void,
    exit: () => void,
    refresh: () => void,
  ) {
    const opts = { signal: this.stop.signal };
    const modified = (e: KeyboardEvent | MouseEvent) =>
      e.altKey || e.metaKey || e.ctrlKey || e.shiftKey;
    const move = /^(Arrow(Up|Down|Left|Right)|Key[WAZQSDC]|Space)$/;
    window.addEventListener(
      "keydown",
      (e) => {
        if (modified(e) || e.isComposing) return;
        const c = e.code;
        if (this.free && move.test(c)) {
          e.preventDefault();
          if (!e.repeat) this.held.add(c);
          return;
        }
        if (e.repeat) return;
        if (c === "KeyV") this.setFree(!this.free);
        else if (c === "KeyR") this.setFree(false);
        else if (c === "KeyH") this.hidden = !this.hidden;
        else if (c === "KeyP") this.stopped = !this.stopped;
        else if (/^(Digit|Numpad)[1-9]$/.test(c)) sector(Number(c.slice(-1)));
        else if (c === "Escape") {
          if (document.pointerLockElement === canvas) {
            document.exitPointerLock();
            return;
          }
          exit();
          return;
        } else if (this.free && ["KeyJ", "NumpadSubtract"].includes(c))
          this.gear(-1);
        else if (this.free && ["KeyK", "NumpadAdd"].includes(c)) this.gear(1);
        else return;
        refresh();
      },
      opts,
    );
    window.addEventListener("keyup", (e) => this.held.delete(e.code), opts);
    window.addEventListener("blur", () => this.clear(), opts);
    canvas.addEventListener(
      "mousedown",
      (e) => {
        if (this.free && !modified(e) && e.button === 0) this.drag = true;
      },
      opts,
    );
    window.addEventListener("mouseup", () => (this.drag = false), opts);
    window.addEventListener(
      "mousemove",
      (e) => {
        if (
          !this.free ||
          modified(e) ||
          (!this.drag && document.pointerLockElement !== canvas)
        )
          return;
        this.angles.y -= e.movementX * 0.0033;
        this.angles.x = Math.max(
          -Math.PI * 0.499,
          Math.min(Math.PI * 0.499, this.angles.x - e.movementY * 0.0033),
        );
        eye.quaternion.setFromEuler(this.angles);
      },
      opts,
    );
    canvas.addEventListener(
      "dblclick",
      (e) => {
        if (this.free && !modified(e)) {
          try {
            canvas.requestPointerLock?.()?.catch(() => {});
          } catch {
            /* Drag still works inside embedded viewers. */
          }
        }
      },
      opts,
    );
    canvas.addEventListener(
      "wheel",
      (e) => {
        if (!this.free || modified(e) || !e.deltaY) return;
        e.preventDefault();
        this.gear(-Math.sign(e.deltaY));
        refresh();
      },
      { ...opts, passive: false },
    );
  }
  private clear() {
    this.held.clear();
    this.drag = false;
  }
  private gear(step: number) {
    this.speed = Math.max(2, Math.min(240, this.speed * Math.pow(1.32, step)));
  }
  setFree(on: boolean) {
    if (this.free === on) return;
    this.clear();
    this.free = on;
    this.switchDriver(!on);
    if (on) {
      this.saved.copy(this.eye.position);
      this.rotation.copy(this.eye.quaternion);
      this.fov = this.eye.fov;
      this.angles.setFromQuaternion(this.eye.quaternion, "YXZ");
      this.angles.z = 0;
      this.eye.quaternion.setFromEuler(this.angles);
    } else {
      this.unlock();
      this.eye.position.copy(this.saved);
      this.eye.quaternion.copy(this.rotation);
      this.eye.fov = this.fov;
      this.eye.updateProjectionMatrix();
    }
  }
  fly(dt: number) {
    const down = (...codes: string[]) =>
      Number(codes.some((k) => this.held.has(k)));
    this.eye.getWorldDirection(this.forward);
    // Use the current quaternion, not the last rendered view matrix.
    this.right.set(1, 0, 0).applyQuaternion(this.eye.quaternion);
    this.local
      .copy(this.forward)
      .multiplyScalar(
        down("KeyZ", "KeyW", "ArrowUp") - down("KeyS", "ArrowDown"),
      )
      .addScaledVector(
        this.right,
        down("KeyD", "ArrowRight") - down("KeyA", "KeyQ", "ArrowLeft"),
      );
    this.local.y += down("Space") - down("KeyC");
    if (this.local.lengthSq() > 0)
      this.eye.position.addScaledVector(
        this.local.normalize(),
        dt * this.speed,
      );
  }
  private unlock() {
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
  }
  dispose() {
    this.clear();
    this.unlock();
    this.stop.abort();
  }
}
