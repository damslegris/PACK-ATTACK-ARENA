import { localAsset } from './LocalAssets';
/**
 * Web Audio API Mixer & Dynamic Soundtrack Controller (Section 32)
 * Supports Master, Music, SFX volume sliders + Mute + Browser Autoplay Unlock
 * + Dynamic Crushing Descent Wind Layer!
 */
export class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private buffers = new Map<string, AudioBuffer>();
  private currentMusicSource: AudioBufferSourceNode | null = null;
  private currentMusicKey: string | null = null;

  private windSource: AudioBufferSourceNode | null = null;
  private windGain: GainNode | null = null;

  public masterVol = 0.85;
  public musicVol = 0.58;
  public sfxVol = 0.82;
  public muted = false;

  private readonly audioFiles: Record<string, string> = {
    music_menu: 'assets/audio/music_menu.mp3',
    music_race: 'assets/audio/music_race.mp3',
    impact_alu: 'assets/audio/impact_alu.mp3',
    impact_glass: 'assets/audio/impact_glass.mp3',
    impact_plastic: 'assets/audio/impact_plastic.mp3',
    impact_foil_bag: 'assets/audio/impact_foil_bag.mp3',
    jump: 'assets/audio/jump.mp3',
    land: 'assets/audio/land.mp3',
    dash: 'assets/audio/dash.mp3',
    boost_pad: 'assets/audio/boost_pad.mp3',
    sort_success: 'assets/audio/sort_success.mp3',
    sort_wrong: 'assets/audio/sort_wrong.mp3',
    countdown_beep: 'assets/audio/countdown_beep.mp3',
    countdown_go: 'assets/audio/countdown_go.mp3',
    checkpoint: 'assets/audio/checkpoint.mp3',
    respawn: 'assets/audio/respawn.mp3',
    finish_fanfare: 'assets/audio/finish_fanfare.mp3',
    ui_hover: 'assets/audio/ui_hover.mp3',
    ui_click: 'assets/audio/ui_click.mp3',
    wind_descent: 'assets/audio/wind_descent.mp3',
  };

  private rawArrayBuffers = new Map<string, ArrayBuffer>();

  public async preload(): Promise<void> {
    await Promise.all(
      Object.entries(this.audioFiles).map(async ([key, url]) => {
        try {
          const res = await fetch(localAsset(url));
          if (res.ok) {
            this.rawArrayBuffers.set(key, await res.arrayBuffer());
          }
        } catch {
          // Graceful degradation in restricted headless contexts
        }
      })
    );

    const unlock = () => {
      this.ensureContext();
    };
    window.addEventListener('pointerdown', unlock, { once: false });
    window.addEventListener('keydown', unlock, { once: false });
  }

  private ensureContext(): boolean {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.syncGains();
      void this.decodeAllLoaded();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return true;
  }

  private async decodeAllLoaded() {
    if (!this.ctx) return;
    for (const [key, ab] of this.rawArrayBuffers.entries()) {
      if (this.buffers.has(key)) continue;
      try {
        const decoded = await this.ctx.decodeAudioData(ab.slice(0));
        this.buffers.set(key, decoded);this.rawArrayBuffers.delete(key);
      } catch {
        // Ignore decode failure
      }
    }
    if (this.currentMusicKey && !this.currentMusicSource) {
      this.playMusic(this.currentMusicKey as 'music_menu' | 'music_race');
    }
  }

  public syncGains() {
    if (!this.masterGain || !this.musicGain || !this.sfxGain || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.masterVol, t, 0.02);
    this.musicGain.gain.setTargetAtTime(this.musicVol, t, 0.02);
    this.sfxGain.gain.setTargetAtTime(this.sfxVol, t, 0.02);
  }

  public playMusic(key: 'music_menu' | 'music_race') {
    this.currentMusicKey = key;
    if (!this.ensureContext() || !this.ctx || !this.musicGain) return;
    const buf = this.buffers.get(key);
    if (!buf) return;

    if (this.currentMusicSource) {
      try {
        this.currentMusicSource.stop();
      } catch { /* noop */ }
      this.currentMusicSource.disconnect();
      this.currentMusicSource = null;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.connect(this.musicGain);
    src.start(0);
    this.currentMusicSource = src;
  }

  public playSfx(key: string, volume = 1.0, playbackRate = 1.0) {
    if (!this.ensureContext() || !this.ctx || !this.sfxGain) return;
    const buf = this.buffers.get(key);
    if (!buf) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = playbackRate;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g);
    g.connect(this.sfxGain);
    src.start(0);
  }

  /** Dispatch acknowledgement: two struck metal partials, damped before results. */
  public dispatchBell(){const c=this.ctx,b=this.sfxGain;if(!c||!b||c.state!=='running')return;
    for(const [dt,hz] of [[0,492],[.22,656]])for(const ratio of [1,2.69]){const t=c.currentTime+dt,o=c.createOscillator(),g=c.createGain();o.frequency.value=hz*ratio;o.type='sine';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.083/ratio,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.63/Math.sqrt(ratio));o.connect(g);g.connect(b);o.onended=()=>{o.disconnect();g.disconnect();};o.start(t);o.stop(t+.65);}}
  /** Two quiet relay chirps, mixed through SFX (never a new transport or music bus). */
  public workSignal(double:boolean){const ctx=this.ctx,bus=this.sfxGain;if(!ctx||!bus||ctx.state!=='running')return;
    for(let i=0;i<(double?2:1);i++){const t=ctx.currentTime+.12*i,o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(double?480:365,t);o.frequency.exponentialRampToValueAtTime(double?380:510,t+.078);
      g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.086,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.095);o.connect(g);g.connect(bus);o.onended=()=>{o.disconnect();g.disconnect();};o.start(t);o.stop(t+.10);}}

  // Short pressure intake followed by a pitched turbine release. The glassy
  // upper fifth is reserved for a paid-out sort, never played by distant bots.
  public propulsion(sort:boolean){const ctx=this.ctx,bus=this.sfxGain;if(!ctx||!bus||ctx.state!=='running')return;const t=ctx.currentTime;
    for(const ratio of sort?[1,1.5]:[1]){const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(68*ratio,t);o.frequency.exponentialRampToValueAtTime((sort?287:185)*ratio,t+.14);o.frequency.exponentialRampToValueAtTime(107*ratio,t+.37);f.type='lowpass';f.Q.value=.72;f.frequency.setValueAtTime(470,t);f.frequency.exponentialRampToValueAtTime(2200,t+.09);f.frequency.exponentialRampToValueAtTime(360,t+.39);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.12/ratio,t+.026);g.gain.exponentialRampToValueAtTime(.001,t+.41);o.connect(f);f.connect(g);g.connect(bus);o.onended=()=>{o.disconnect();f.disconnect();g.disconnect()};o.start(t);o.stop(t+.42);}}
  /** Fluid relief / sprung anvil, reserved for the nearest working stroke. */
  public toolStroke(press:boolean,level:number){const c=this.ctx,b=this.sfxGain;if(!c||!b||c.state!=='running')return;const t=c.currentTime;
    for(const ratio of [1,press?2.15:3.73]){const o=c.createOscillator(),g=c.createGain();o.type=press?'triangle':'sine';o.frequency.setValueAtTime((press?118:207)*ratio,t);o.frequency.exponentialRampToValueAtTime((press?39:88)*ratio,t+.16);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.002,level*.18/ratio),t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+(press?.25:.37));o.connect(g);g.connect(b);o.onended=()=>{o.disconnect();g.disconnect()};o.start(t);o.stop(t+.39);}}
  public updateSpeedWind(speedMps: number, onDownhill: boolean) {
    if (!this.ctx || !this.sfxGain) return;
    const buf = this.buffers.get('wind_descent');
    if (!buf) return;

    if (!this.windSource || !this.windGain) {
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0;
      this.windGain.connect(this.sfxGain);
      this.windSource = this.ctx.createBufferSource();
      this.windSource.buffer = buf;
      this.windSource.loop = true;
      this.windSource.connect(this.windGain);
      this.windSource.start(0);
    }

    const norm = Math.max(0, Math.min(1, (speedMps - 14.5) / 11.0));
    const target = onDownhill ? Math.max(0.28, norm * 0.65) : norm * 0.35;
    this.windGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    this.windSource.playbackRate.setTargetAtTime(0.85 + norm * 0.55, this.ctx.currentTime, 0.08);
  }
}
