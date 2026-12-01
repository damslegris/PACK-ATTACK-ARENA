import { RacerInput } from '../physics/ArenaPhysics';

/**
 * Responsive Arcade Player Controller (Section 18)
 * Supports:
 *   - Arrow keys (Up/Down/Left/Right)
 *   - WASD (QWERTY) & ZQSD (AZERTY French keyboards!)
 *   - Space: Jump
 *   - Shift / E: Dash
 *   - Mouse drag or pointer lock: Camera Orbit
 *   - R: Restart Race
 *   - Escape / P: Pause
 * Explicitly prevents browser scrolling when gameplay keys are active.
 */
export class PlayerController {
  private keys = new Set<string>();
  private jumpQueued = false;
  private dashQueued = false;
  public cameraYawOffset = 0;
  public cameraPitchOffset = 0;
  private isDraggingMouse = false;
  private lastMouseX = 0;
  private lastMouseY = 0;

  public onRestartRequested: (() => void) | null = null;
  public onPauseRequested: (() => void) | null = null;
  public gameplayActive = false;
  // In inspection the desk owns all commands. This controller only provides
  // ordinary feet/orbit input when the player's camera is attached.
  public inspection = false;
  public clearInput() {
    this.keys.clear();
    this.jumpQueued = this.dashQueued = this.isDraggingMouse = false;
  }

  constructor(canvasEl: HTMLElement) {
    const gameplayPreventCodes = new Set([
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'Space',
    ]);

    window.addEventListener(
      'keydown',
      (e) => {
        // Keep Space/arrow navigation native in the paddock and on sliders.
        // Menu key presses must not queue a jump/dash on the grid.
        if (this.inspection && (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey ||
            !this.gameplayActive || !/^(Arrow(Up|Down|Left|Right)|Key[WAZQSD]|Space)$/.test(e.code))) return;
        if (!this.gameplayActive) {
          if (!e.repeat && (e.code === 'Escape' || e.code === 'KeyP')) this.onPauseRequested?.();
          return;
        }
        if (this.inspection && e.repeat && !this.keys.has(e.code)) return;
        if (gameplayPreventCodes.has(e.code)) {
          e.preventDefault();
        }
        if (!this.keys.has(e.code) && !e.repeat) {
          if (e.code === 'Space') this.jumpQueued = true;
          if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE') {
            this.dashQueued = true;
          }
          if (e.code === 'KeyR' && this.gameplayActive) {
            this.onRestartRequested?.();
          }
          if (e.code === 'Escape' || e.code === 'KeyP') {
            this.onPauseRequested?.();
          }
        }
        this.keys.add(e.code);
      },
      { passive: false }
    );

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.clearInput();
    });

    canvasEl.addEventListener('mousedown', (e) => {
      if (!this.gameplayActive) return;
      this.isDraggingMouse = true;
      this.lastMouseX = e.clientX;
      this.lastMouseY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      this.isDraggingMouse = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.gameplayActive) return;
      if (document.pointerLockElement === canvasEl) {
        this.cameraYawOffset -= e.movementX * 0.0028;
        this.cameraPitchOffset = Math.max(-0.28, Math.min(0.38, this.cameraPitchOffset + e.movementY * 0.0022));
      } else if (this.isDraggingMouse) {
        const dx = e.clientX - this.lastMouseX;
        const dy = e.clientY - this.lastMouseY;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        this.cameraYawOffset -= dx * 0.0042;
        this.cameraPitchOffset = Math.max(-0.28, Math.min(0.38, this.cameraPitchOffset + dy * 0.0032));
      }
    });
  }

  public resetCameraOffsets() {
    this.cameraYawOffset = 0;
    this.cameraPitchOffset = 0;
  }

  public sampleInput(currentCameraYaw: number, dt: number): RacerInput {
    let moveX = 0;
    let moveZ = 0;

    // Forward: Up Arrow, W (QWERTY), Z (AZERTY)
    if (this.keys.has('ArrowUp') || this.keys.has('KeyW') || this.keys.has('KeyZ')) {
      moveZ -= 1;
    }
    // Backward: Down Arrow, S
    if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) {
      moveZ += 1;
    }
    // Left: Left Arrow, A (QWERTY), Q (AZERTY)
    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA') || this.keys.has('KeyQ')) {
      moveX -= 1;
    }
    // Right: Right Arrow, D
    if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) {
      moveX += 1;
    }

    // Gently auto-recenter manual camera yaw when driving forward without dragging mouse
    if (!this.isDraggingMouse && moveZ < -0.1) {
      this.cameraYawOffset *= Math.max(0, 1 - dt * 2.2);
    }

    const jumpPressed = this.jumpQueued || this.keys.has('Space');
    const dashPressed = this.dashQueued;
    this.jumpQueued = false;
    this.dashQueued = false;

    return {
      moveX,
      moveZ,
      jumpPressed,
      dashPressed,
      cameraYaw: currentCameraYaw,
    };
  }
}
