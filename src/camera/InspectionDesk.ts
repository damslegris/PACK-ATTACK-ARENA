import {
  Box3,
  Euler,
  MathUtils,
  Mesh,
  Object3D,
  OrthographicCamera,
  PerspectiveCamera,
  Quaternion,
  Raycaster,
  Vector2,
  Vector3,
} from "three";

/** A viewport on the installed plant. The chase camera lends its transform to
 * the desk but never its controls. A vertical view has a real parallel lens;
 * its height clears roofs and is independent of the extent of the drawing. */
export class InspectionDesk {
  free = false;
  hidden = false;
  stopped = false;
  time = 0;
  speed = 32;
  topDown = false;
  readonly plan = new OrthographicCamera(-1, 1, 1, -1, 0.04, 8000);
  readonly pivot = new Vector3();
  extent = 40;
  private readonly speeds = [
    0.2, 0.5, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024,
  ];
  private gear = 7;
  private readonly stop = new AbortController();
  private held = new Set<string>();
  private angles = new Euler(0, 0, 0, "YXZ");
  private pitch = -0.55;
  private yaw = 0;
  private readonly saved = new Vector3();
  private readonly rotation = new Quaternion();
  private lens = [55, 0.25, 2800];
  private readonly ray = new Raycaster();
  private ndc = new Vector2();
  private readonly candidates: Mesh[] = [];
  private delta = new Vector3();
  private direction = new Vector3();
  private anchor = new Vector3();
  private cursor = new Vector2();
  private dirty = true;
  private scroll = 0;
  private scrollX = -1;
  private scrollY = -1;
  private drag = -1;
  constructor(
    private eye: PerspectiveCamera,
    private canvas: HTMLCanvasElement,
    private switchDriver: (a: boolean) => void,
    sector: (n: number) => void,
    exit: () => void,
    refresh: () => void,
    private bounds: () => Box3,
    private plant: Object3D,
  ) {
    const opts = { signal: this.stop.signal };
    const modified = (e: KeyboardEvent | MouseEvent) =>
      e.altKey || e.metaKey || e.ctrlKey || e.shiftKey;
    window.addEventListener(
      "keydown",
      (e) => {
        if (modified(e) || e.isComposing) return;
        const k = e.code;
        if (
          this.free &&
          /^(Arrow(Up|Down|Left|Right)|Key[WAZQSDC]|Space)$/.test(k)
        ) {
          e.preventDefault();
          this.held.add(k);
          return;
        }
        if (e.repeat) return;
        if (k === "KeyG" || k === "KeyV") {
          this.setFree(true);
          if (this.topDown) this.vertical(false);
        } else if (k === "KeyT") {
          this.setFree(true);
          this.vertical(!this.topDown);
        } else if (k === "KeyO") {
          this.setFree(true);
          this.frameCampus();
        } else if (k === "KeyR") this.setFree(false);
        else if (k === "KeyP") this.stopped = !this.stopped;
        else if (k === "KeyH") this.hidden = !this.hidden;
        else if (/^(Digit|Numpad)[1-9]$/.test(k)) sector(+k.slice(-1));
        else if (k === "Escape") {
          exit();
          return;
        } else if (
          this.free &&
          ["KeyJ", "NumpadSubtract", "KeyK", "NumpadAdd"].includes(k)
        ) {
          this.gear = MathUtils.clamp(
            this.gear + (["KeyJ", "NumpadSubtract"].includes(k) ? -1 : 1),
            0,
            this.speeds.length - 1,
          );
          this.speed = this.speeds[this.gear];
        } else return;
        refresh();
      },
      opts,
    );
    window.addEventListener("keyup", (e) => this.held.delete(e.code), opts);
    window.addEventListener("blur", () => this.clear(), opts);
    canvas.addEventListener(
      "contextmenu",
      (e) => {
        if (this.free && !modified(e)) e.preventDefault();
      },
      opts,
    );
    canvas.addEventListener(
      "mousedown",
      (e) => {
        if (!this.free || modified(e) || ![0, 2].includes(e.button)) return;
        this.flush();
        this.drag = e.button;
        if (!this.topDown && this.drag === 2) this.focus();
      },
      opts,
    );
    window.addEventListener("mouseup", () => (this.drag = -1), opts);
    window.addEventListener(
      "mousemove",
      (e) => {
        if (
          !this.free ||
          modified(e) ||
          (this.drag < 0 && document.pointerLockElement !== canvas)
        )
          return;
        if (this.topDown) {
          const scale = this.extent / Math.max(1, canvas.clientHeight);
          this.shift(-e.movementX * scale, 0, -e.movementY * scale);
          this.dirty = true;
          this.syncPlan();
        } else {
          const orbit = this.drag === 2,
            dist = this.eye.position.distanceTo(this.pivot);
          this.angles.y -= e.movementX * 0.0033;
          this.angles.x = MathUtils.clamp(
            this.angles.x - e.movementY * 0.0033,
            -Math.PI / 2,
            Math.PI / 2,
          );
          this.eye.quaternion.setFromEuler(this.angles);
          if (orbit) this.back(dist);
          this.dirty = !orbit;
        }
      },
      opts,
    );
    canvas.addEventListener(
      "dblclick",
      (e) => {
        if (this.free && !modified(e) && !this.topDown)
          try {
            canvas.requestPointerLock?.()?.catch(() => {});
          } catch {
            /* Drag has no permission requirement. */
          }
      },
      opts,
    );
    canvas.addEventListener(
      "wheel",
      (e) => {
        if (!this.free || modified(e) || !e.deltaY) return;
        e.preventDefault();
        const r = canvas.getBoundingClientRect();
        const x =
            document.pointerLockElement === canvas
              ? 0
              : ((e.clientX - r.left) * 2) / r.width - 1,
          y =
            document.pointerLockElement === canvas
              ? 0
              : 1 - ((e.clientY - r.top) * 2) / r.height;
        if (
          !this.scroll ||
          Math.abs(x - this.scrollX) + Math.abs(y - this.scrollY) > 0.025
        ) {
          this.cursor.set(x, y);
          if (!this.topDown) this.pick(x, y, this.anchor);
          this.scrollX = x;
          this.scrollY = y;
        }
        this.scroll = MathUtils.clamp(
          this.scroll +
            MathUtils.clamp(
              e.deltaY *
                (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 240 : 1) *
                0.00165,
              -0.68,
              0.68,
            ),
          -3.2,
          3.2,
        );
        refresh();
      },
      { ...opts, passive: false },
    );
  }
  private clear() {
    this.held.clear();
    this.drag = -1;
    this.scroll = 0;
  }
  private shift(x: number, y: number, z: number) {
    this.delta.set(x, y, z);
    this.eye.position.add(this.delta);
    this.pivot.add(this.delta);
  }
  private back(dist: number) {
    this.eye.getWorldDirection(this.direction);
    this.eye.position.copy(this.pivot).addScaledVector(this.direction, -dist);
  }
  private pick(x: number, y: number, out: Vector3) {
    const c = this.topDown ? this.plan : this.eye;
    c.updateMatrixWorld(true);
    this.ray.setFromCamera(this.ndc.set(x, y), c);
    this.ray.far = c.far;
    this.candidates.length = 0;
    // Only on a new gesture or focus change; never raycast on every RAF. Skip
    // the skydome, distant backdrop and hidden LOD proxies without disturbing culling.
    this.plant.updateWorldMatrix(true, true);
    for (const o of this.plant.children)
      if (!o.userData.horizon && o.visible)
        o.traverseVisible((n) => {
          if (n instanceof Mesh) this.candidates.push(n);
        });
    const hit = this.ray.intersectObjects(this.candidates, false)[0];
    if (hit) {
      out.copy(hit.point);
      return;
    }
    const ray = this.ray.ray,
      t = (this.pivot.y - ray.origin.y) / ray.direction.y;
    ray.at(
      t > 0.15 && t < 3000
        ? t
        : MathUtils.clamp(
            this.eye.position.distanceTo(this.pivot) || 18,
            3,
            600,
          ),
      out,
    );
  }
  private focus() {
    if (this.dirty) {
      this.pick(0, 0, this.pivot);
      this.dirty = false;
    }
  }
  private tan() {
    return Math.tan((this.eye.fov * Math.PI) / 360);
  }
  private syncPlan() {
    const c = this.plan,
      h = this.extent * 0.5;
    c.left = -h * this.eye.aspect;
    c.right = -c.left;
    c.top = h;
    c.bottom = -h;
    c.position.copy(this.eye.position);
    c.quaternion.copy(this.eye.quaternion);
    c.updateProjectionMatrix();
    c.updateMatrixWorld(true);
  }
  private vertical(on: boolean) {
    this.flush();
    this.focus();
    this.held.clear();
    if (on) {
      this.pitch = this.angles.x;
      this.yaw = this.angles.y;
      this.extent = MathUtils.clamp(
        2 * this.eye.position.distanceTo(this.pivot) * this.tan(),
        0.22,
        8000,
      );
      this.angles.set(-Math.PI / 2, 0, 0, "YXZ");
      this.eye.quaternion.setFromEuler(this.angles);
      this.eye.position.set(
        this.pivot.x,
        Math.max(this.bounds().max.y + 10, this.pivot.y + 100),
        this.pivot.z,
      );
      this.topDown = true;
      this.syncPlan();
    } else {
      this.topDown = false;
      this.angles.set(this.pitch, this.yaw, 0, "YXZ");
      this.eye.quaternion.setFromEuler(this.angles);
      this.back(this.extent / (2 * this.tan()));
    }
    this.clip();
  }
  private zoom(amount: number) {
    const f = Math.exp(amount);
    if (this.topDown) {
      const old = this.extent;
      this.extent = MathUtils.clamp(old * f, 0.22, 8000);
      const dx = (old - this.extent) * 0.5;
      this.shift(this.cursor.x * dx * this.eye.aspect, 0, -this.cursor.y * dx);
      this.dirty = true;
      this.syncPlan();
    } else {
      this.delta.copy(this.eye.position).sub(this.anchor);
      const d = this.delta.length();
      if (d < 0.0001) return;
      this.eye.position
        .copy(this.anchor)
        .addScaledVector(this.delta, MathUtils.clamp(d * f, 0.11, 24000) / d);
      this.dirty = true;
    }
  }
  private flush() {
    if (this.scroll) this.zoom(this.scroll);
    this.scroll = 0;
  }
  setFree(on: boolean) {
    if (on === this.free) return;
    this.clear();
    this.free = on;
    this.switchDriver(!on);
    const c = this.eye;
    if (on) {
      this.saved.copy(c.position);
      this.rotation.copy(c.quaternion);
      this.lens = [c.fov, c.near, c.far];
      c.fov = 55;
      this.angles.setFromQuaternion(c.quaternion, "YXZ");
      this.angles.z = 0;
      c.quaternion.setFromEuler(this.angles);
      this.pivot
        .copy(c.position)
        .addScaledVector(c.getWorldDirection(this.direction), 15);
      this.dirty = true;
      this.clip();
    } else {
      this.unlock();
      this.topDown = false;
      c.position.copy(this.saved);
      c.quaternion.copy(this.rotation);
      [c.fov, c.near, c.far] = this.lens;
    }
    c.updateProjectionMatrix();
  }
  private frameCampus() {
    this.clear();
    const box = this.bounds();
    box.getCenter(this.pivot);
    this.dirty = false;
    const size = box.getSize(this.delta);
    if (this.topDown) {
      this.extent = Math.max(size.z, size.x / this.eye.aspect) * 1.08;
      this.eye.position.set(this.pivot.x, box.max.y + 100, this.pivot.z);
      this.syncPlan();
    } else {
      this.angles.set(-0.64, 0.48, 0, "YXZ");
      this.eye.quaternion.setFromEuler(this.angles);
      const inv = this.eye.quaternion.clone().invert(),
        tan = this.tan();
      let d = 0;
      for (const x of [box.min.x, box.max.x])
        for (const y of [box.min.y, box.max.y])
          for (const z of [box.min.z, box.max.z]) {
            const p = this.delta
              .set(x, y, z)
              .sub(this.pivot)
              .applyQuaternion(inv);
            d = Math.max(
              d,
              p.z +
                1.08 *
                  Math.max(
                    Math.abs(p.x) / (tan * this.eye.aspect),
                    Math.abs(p.y) / tan,
                  ),
            );
          }
      this.back(d);
    }
    this.clip();
  }
  dock(position: Vector3, yaw: number) {
    this.clear();
    if (this.topDown) {
      this.eye.position.x = this.pivot.x = position.x;
      this.eye.position.z = this.pivot.z = position.z;
      this.pivot.y = position.y - 6;
      this.syncPlan();
    } else {
      this.eye.position.copy(position);
      this.angles.set(-0.24, yaw, 0, "YXZ");
      this.eye.quaternion.setFromEuler(this.angles);
    }
    this.dirty = true;
    this.clip();
  }
  private clip() {
    const box = this.bounds(),
      c = this.eye,
      n = MathUtils.clamp((c.position.y - box.max.y) * 0.012, 0.025, 128),
      f = Math.max(6000, box.distanceToPoint(c.position) + 3000);
    if (n !== c.near || f !== c.far) {
      c.near = n;
      c.far = f;
      c.updateProjectionMatrix();
    }
  }
  fly(dt: number) {
    if (this.scroll) {
      const step =
        Math.abs(this.scroll) < 0.001
          ? this.scroll
          : this.scroll * (1 - Math.exp(-22 * dt));
      this.zoom(step);
      this.scroll -= step;
    }
    const down = (...keys: string[]) =>
        Number(keys.some((k) => this.held.has(k))),
      f = down("KeyW", "KeyZ", "ArrowUp") - down("KeyS", "ArrowDown"),
      r = down("KeyD", "ArrowRight") - down("KeyA", "KeyQ", "ArrowLeft"),
      up = this.topDown ? 0 : down("Space") - down("KeyC");
    if (f || r || up) {
      const yaw = this.angles.y,
        step =
          dt *
          this.speed *
          (this.topDown ? MathUtils.clamp(this.extent / 60, 0.015, 16) : 1),
        len = Math.max(1, Math.hypot(f, r));
      this.shift(
        ((Math.cos(yaw) * r - Math.sin(yaw) * f) * step) / len,
        up * step,
        ((-Math.sin(yaw) * r - Math.cos(yaw) * f) * step) / len,
      );
      this.dirty = true;
    }
    if (this.topDown) this.syncPlan();
    else this.clip();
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
