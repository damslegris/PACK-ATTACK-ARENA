import { FrameMeter } from './core/FrameMeter';
import {coursePoint} from './config/courseSpace';
import { DefaultLoadingManager } from 'three';
import { BUILD, type BuildIdentity } from './core/BuildIdentity';
import { localAsset } from './core/LocalAssets';
import { homeMarkup } from './ui/Paddock';
import { AssetLoader } from './core/AssetLoader';
import { AudioManager } from './core/AudioManager';
import { Engine } from './core/Engine';
import { RaceManager } from './race/RaceManager';
import { UIManager } from './ui/UIManager';

declare global {
  interface Window {
    __PACK_ATTACK__?: {
      ready: boolean;
      build: BuildIdentity;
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

  if (window.__PACK_DISK_ASSETS__) DefaultLoadingManager.setURLModifier(localAsset);
  uiLayer.innerHTML = homeMarkup(true, false);
  // Let the loading poster paint before constructing the reflection probe.
  await new Promise(resolve => setTimeout(resolve, 0));
  const bootLbl = document.getElementById('boot-lbl');
  const bootBar = document.getElementById('boot-bar');

  const engine = new Engine(canvas);
  const audio = new AudioManager();
  const loader = new AssetLoader();

  const [assets] = await Promise.all([
    loader.loadAll((pct, label) => {
      if (bootBar) bootBar.style.width = `${pct}%`;
      if (bootLbl) bootLbl.textContent = `CHARGEMENT ${pct} % · ${label.toUpperCase()}`;
    }),
    audio.preload(),
    document.fonts.load('italic 900 32px PackDisplay'),
  ]);

  if(bootLbl)bootLbl.textContent='PRÉPARATION DES MATIÈRES ET DES LIGNES…';
  engine.installDaylight(assets.envTextures.get('hall-field')!,assets.envTextures.get('hdr-cube')!,assets.envTextures.get('hdr-bands')!);
  // The uploaded volumes own independent arrays. The source Images need not
  // remain in the asset bank throughout a race.
  for(const key of ['hall-field','hdr-cube','hdr-bands']){assets.envTextures.get(key)?.dispose();assets.envTextures.delete(key);}
  const ui = new UIManager(uiLayer, speedOverlay, audio, engine);
  const manager = new RaceManager(engine, assets, audio, ui, canvas);

  // Prepare common factory shader families while the illustrated menu is
  // idle. Never hold Play, pre-render a hidden track or link an entire world
  // on one frame. Without parallel compilation, just use normal first draw.
  if(engine.renderer.extensions.has('KHR_parallel_shader_compile')){
    const tier=engine.quality;
    const primes=engine.detail.previews();
    const warm=()=>{if(manager.phase!=='TITLE'||document.hidden||tier!==engine.quality)return;
      const mesh=primes.pop();if(mesh)void engine.renderer.compileAsync(mesh,engine.camera,engine.scene).then(()=>setTimeout(warm,120)).catch(()=>{});};
    setTimeout(warm,500);
  }
  window.__PACK_ATTACK__ = {
    ready: true,
    build: BUILD,
    manager,
    engine,
    getRendererStats: () => ({
      calls: engine.renderer.info.render.calls,
      triangles: engine.renderer.info.render.triangles,
      geometries: engine.renderer.info.memory.geometries,
      textures: engine.renderer.info.memory.textures,
    }),
  };

  if (new URLSearchParams(location.search).get('laboratoire')==='10' && parent!==window) {
    Object.assign(window,{pointDuBanc:coursePoint});parent.postMessage('banc-pret',location.origin);return;
  }
  const meter=new FrameMeter(engine);
  let lastTime = performance.now();
  const loop = (now: number) => {
    const dt = (now - lastTime) * 0.001;
    lastTime = now;
    engine.observeFrame(dt*1000,manager.phase);
    meter.frame(now, dt, manager.phase, !!manager.desk?.hidden, ()=>manager.updateFrame(dt));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

void bootstrap().catch((error: unknown) => {
  console.error('PACK ATTACK: échec de l’initialisation', error);
  const label = document.getElementById('boot-lbl');
  const bar = document.getElementById('boot-bar');
  if (label) label.textContent = 'JEU INDISPONIBLE · Activez l’accélération graphique dans votre navigateur, vérifiez WebGL 2 et rechargez. Lancez le jeu via le serveur local, pas depuis le fichier HTML.';
  if (bar) bar.remove();
});
