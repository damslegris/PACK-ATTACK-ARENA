import { AssetLoader } from './core/AssetLoader';
import { AudioManager } from './core/AudioManager';
import { Engine } from './core/Engine';
import { RaceManager } from './race/RaceManager';
import { UIManager } from './ui/UIManager';

declare global {
  interface Window {
    __PACK_ATTACK__?: {
      ready: boolean;
      manager: RaceManager;
      engine: Engine;
      getRendererStats: () => {
        calls: number;
        triangles: number;
        geometries: number;
        textures: number;
      };
    };
  }
}

async function bootstrap() {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const uiLayer = document.getElementById('ui-layer') as HTMLElement;
  const speedOverlay = document.getElementById('speed-lines-overlay') as HTMLElement;

  // Branded Electric Emerald Loading Screen
  uiLayer.innerHTML = `
    <div class="title-screen" style="justify-content:center;align-items:center;gap:20px;">
      <div style="font-family:PackDisplay,sans-serif;font-size:52px;color:#F4FF00;letter-spacing:0.05em;">
        PACK ATTACK®
      </div>
      <div id="boot-lbl" style="font-family:PackMono,monospace;font-size:14px;color:#EBECE6;">
        INITIALISATION DE L’ARÈNE TRI OR DIE...
      </div>
      <div style="width:360px;height:12px;background:rgba(255,255,255,0.12);transform:skewX(-20deg);overflow:hidden;">
        <div id="boot-bar" style="width:5%;height:100%;background:#00B878;transition:width 0.12s;"></div>
      </div>
    </div>
  `;

  const bootLbl = document.getElementById('boot-lbl');
  const bootBar = document.getElementById('boot-bar');

  const engine = new Engine(canvas);
  const audio = new AudioManager();
  const loader = new AssetLoader();

  const [assets] = await Promise.all([
    loader.loadAll((pct, label) => {
      if (bootBar) bootBar.style.width = `${pct}%`;
      if (bootLbl) bootLbl.textContent = `CHARGEMENT (${pct}%) · ${label.toUpperCase()}`;
    }),
    audio.preload(),
    document.fonts.load('italic 900 32px PackDisplay'),
  ]);

  const ui = new UIManager(uiLayer, speedOverlay, audio, engine);
  const manager = new RaceManager(engine, assets, audio, ui, canvas);

  window.__PACK_ATTACK__ = {
    ready: true,
    manager,
    engine,
    getRendererStats: () => ({
      calls: engine.renderer.info.render.calls,
      triangles: engine.renderer.info.render.triangles,
      geometries: engine.renderer.info.memory.geometries,
      textures: engine.renderer.info.memory.textures,
    }),
  };

  let lastTime = performance.now();
  const loop = (now: number) => {
    const dt = (now - lastTime) * 0.001;
    lastTime = now;
    manager.updateFrame(dt);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

void bootstrap().catch((error: unknown) => {
  console.error('PACK ATTACK: échec de l’initialisation', error);
  const label = document.getElementById('boot-lbl');
  const bar = document.getElementById('boot-bar');
  if (label) label.textContent = 'INITIALISATION IMPOSSIBLE · VÉRIFIEZ WEBGL 2 ET RECHARGEZ LA PAGE.';
  if (bar) bar.remove();
});
