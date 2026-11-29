import {
  Euler,
  Quaternion,
  Vector3,
  type Box3,
  type PerspectiveCamera,
} from "three";

// Created only on entering inspection; abort removes every desk listener. No
// key trapping, global flight shortcuts or pointer lock on the competitive grid.
export class InspectionDesk {
  free = false;
  hidden = false;
  stopped = false;
  time = 0; // industrial clock, independent of both pilot and camera
  // Physical metres / second, independent of focus distance and pitch.
  speed = 32;
  topDown = false;
  private speedIndex = 7;
  private readonly gears = [
    0.2, 0.5, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024,
  ];
  private wheelTravel = 0;
  private panPitch = 0;
  private panYaw = 0;
  private near = 0.25;
  private far = 2800;
  private readonly centre = new Vector3();
  private readonly inverse = new Quaternion();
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
    private bounds: () => Box3,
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
        if (c === "KeyG" || c === "KeyV") this.setFree(!this.free);
        else if (c === "KeyT") {
          this.setFree(true);
          this.vertical(!this.topDown);
        } else if (c === "KeyO") {
          this.setFree(true);
          this.frameCampus();
        } else if (c === "KeyR") this.setFree(false);
        else if (c === "KeyH") this.hidden = !this.hidden;
        else if (c === "KeyP") this.stopped = !this.stopped;
        else if (/^(Digit|Numpad)[1-9]$/.test(c)) sector(Number(c.slice(-1)));
        else if (c === "Escape") {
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
        if (this.topDown) {
          // Grab the plan under the cursor. The ray/grade scale follows the
          // current lens and CSS viewport, not a fixed number of pixels/metre.
          const m =
            (2 *
              Math.max(0.5, Math.abs(eye.position.y)) *
              Math.tan((eye.fov * Math.PI) / 360)) /
            Math.max(1, canvas.clientHeight);
          eye.position.x -= e.movementX * m;
          eye.position.z -= e.movementY * m;
          return;
        }
        this.angles.y -= e.movementX * 0.0033;
        this.angles.x = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, this.angles.x - e.movementY * 0.0033),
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
        // Accumulate trackpad pixels; line/page wheels still have usable stops.
        this.wheelTravel +=
          e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 80 : 1);
        if (Math.abs(this.wheelTravel) >= 32) {
          this.gear(-Math.sign(this.wheelTravel));
          this.wheelTravel = 0;
        }
        refresh();
      },
      { ...opts, passive: false },
    );
  }
  private clear() {
    this.held.clear();
    this.drag = false;
    this.wheelTravel = 0;
  }
  private gear(step: number) {
    this.speedIndex = Math.max(
      0,
      Math.min(this.gears.length - 1, this.speedIndex + step),
    );
    this.speed = this.gears[this.speedIndex];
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
      this.near = this.eye.near;
      this.far = this.eye.far;
      this.eye.fov = 55;
      this.eye.updateProjectionMatrix();
      this.angles.setFromQuaternion(this.eye.quaternion, "YXZ");
      this.angles.z = 0;
      this.eye.quaternion.setFromEuler(this.angles);
    } else {
      this.unlock();
      this.topDown = false;
      this.eye.near = this.near;
      this.eye.far = this.far;
      this.eye.position.copy(this.saved);
      this.eye.quaternion.copy(this.rotation);
      this.eye.fov = this.fov;
      this.eye.updateProjectionMatrix();
    }
  }
  private vertical(on: boolean) {
    if (on) {
      this.panPitch = this.angles.x;
      this.panYaw = this.angles.y;
      this.angles.set(-Math.PI / 2, 0, 0, "YXZ");
    } else this.angles.set(this.panPitch, this.panYaw, 0, "YXZ");
    this.topDown = on;
    this.eye.quaternion.setFromEuler(this.angles);
  }
  // Frame the eight measured site corners against BOTH axes of the lens.
  // No minimap or privileged spectator scene. T alone never changes position.
  private frameCampus() {
    const box = this.bounds();
    box.getCenter(this.centre);
    if (!this.topDown) {
      this.angles.set(-0.64, 0.48, 0, "YXZ");
      this.eye.quaternion.setFromEuler(this.angles);
    }
    this.inverse.copy(this.eye.quaternion).invert();
    const vtan = Math.tan((this.eye.fov * Math.PI) / 360) / 1.06,
      htan = vtan * this.eye.aspect;
    let left = Infinity,
      right = -Infinity,
      top = -Infinity,
      bottom = Infinity;
    for (const x of [box.min.x, box.max.x])
      for (const y of [box.min.y, box.max.y])
        for (const z of [box.min.z, box.max.z]) {
          const v = this.local
            .set(x, y, z)
            .sub(this.centre)
            .applyQuaternion(this.inverse);
          // Intersect the four inward frustum half-spaces; centre the projected
          // bounds too (an oblique perspective is not symmetric about box centre).
          left = Math.min(left, v.x - htan * v.z);
          right = Math.max(right, v.x + htan * v.z);
          bottom = Math.min(bottom, v.y - vtan * v.z);
          top = Math.max(top, v.y + vtan * v.z);
        }
    const back = Math.max(
      (right - left) / (2 * htan),
      (top - bottom) / (2 * vtan),
    );
    this.eye.position
      .set((right + left) / 2, (top + bottom) / 2, back)
      .applyQuaternion(this.eye.quaternion)
      .add(this.centre);
    this.clip();
  }
  // A flying bookmark moves only the lens. In plan keep the survey height;
  // in free perspective face downstream from a local receiving platform.
  dock(position: Vector3, yaw: number) {
    this.clear();
    const y = this.eye.position.y;
    this.eye.position.copy(position);
    if (this.topDown) this.eye.position.y = y;
    else {
      this.angles.set(-0.24, yaw, 0, "YXZ");
      this.eye.quaternion.setFromEuler(this.angles);
    }
    this.clip();
  }
  private clip() {
    const box = this.bounds(),
      p = this.eye.position;
    // Close to tooling keep a 4 cm near plane. Above the entire campus spend
    // depth precision on real roofs and deck markings, not the empty sky.
    const near = Math.max(0.04, Math.min(256, (p.y - box.max.y) * 0.022));
    const far = Math.max(6000, box.distanceToPoint(p) + 3000);
    if (this.eye.near !== near || this.eye.far !== far) {
      this.eye.near = near;
      this.eye.far = far;
      this.eye.updateProjectionMatrix();
    }
  }
  fly(dt: number) {
    const held = this.held,
      down = (a: string, b?: string, c?: string) =>
        Number(held.has(a) || (!!b && held.has(b)) || (!!c && held.has(c)));
    const f = down("KeyZ", "KeyW", "ArrowUp") - down("KeyS", "ArrowDown");
    const r = down("KeyD", "ArrowRight") - down("KeyA", "KeyQ", "ArrowLeft");
    const yaw = this.angles.y,
      scale = dt * this.speed;
    this.forward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    this.right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    this.local
      .copy(this.forward)
      .multiplyScalar(f)
      .addScaledVector(this.right, r)
      .normalize();
    this.local.y = down("Space") - down("KeyC");
    this.eye.position.addScaledVector(this.local, scale);
    this.clip();
  }
  private unlock() {
    if (document.pointerLockElement === this.canvas) document.exitPointerLock();
  }
  dispose() {
    this.setFree(false);
    this.clear();
    this.unlock();
    this.stop.abort();
  }
}
