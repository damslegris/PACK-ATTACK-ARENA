import { ACCESSORIES, FACTIONS, FactionSpec } from '../config/brand';
import { COURSE_SECTIONS, SORTING_PORTALS } from '../config/courseData';
import { AudioManager } from '../core/AudioManager';
import { Engine, QualityPreset } from '../core/Engine';
import { RacerPhysicsState } from '../physics/ArenaPhysics';

export interface SavedRecord {
  date: string;
  factionName: string;
  rank: number;
  timeSec: number;
  triScore: number;
}

const STORAGE_RECORDS_KEY = 'pack_attack_citeo_records_v1';

export function formatRaceTime(sec: number): string {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const rem = Math.floor(s % 60);
  const tenths = Math.floor((s * 10) % 10);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}.${tenths}`;
}

export class UIManager {
  private root: HTMLElement;
  private speedOverlay: HTMLElement;
  private audio: AudioManager;
  private engine: Engine;

  // Live HUD element refs for zero-alloc 60fps updates
  private hudTimerEl: HTMLElement | null = null;
  private hudSectionEl: HTMLElement | null = null;
  private hudPosEl: HTMLElement | null = null;
  private hudStandingsEl: HTMLElement | null = null;
  private hudCountdownEl: HTMLElement | null = null;
  private hudToastEl: HTMLElement | null = null;
  private hudTriScoreEl: HTMLElement | null = null;
  private hudBoostFills: HTMLElement[] = [];
  private hudRouteEl: HTMLElement | null = null;
  private routeCue = '';
  private toastExpireAt = 0;
  private particleRaf = 0;

  public onPlayClicked: (() => void) | null = null;
  public onGarageChanged: ((factionIdx: number, skinIdx: number, accIdx: number) => void) | null = null;
  public onStartRaceClicked: (() => void) | null = null;
  public onBackToTitleClicked: (() => void) | null = null;
  public onReplayClicked: (() => void) | null = null;
  public onResumeClicked: (() => void) | null = null;

  constructor(root: HTMLElement, speedOverlay: HTMLElement, audio: AudioManager, engine: Engine) {
    this.root = root;
    this.speedOverlay = speedOverlay;
    this.audio = audio;
    this.engine = engine;
  }

  private standingsSignature = '';

  private clearRoot() {
    this.standingsSignature = '';
    if (this.particleRaf) {
      cancelAnimationFrame(this.particleRaf);
      this.particleRaf = 0;
    }
    this.root.innerHTML = '';
    this.hudTimerEl = null;
    this.hudBoostFills = [];
    this.hudRouteEl = null;
    this.routeCue = '';
    this.speedOverlay.classList.add('hidden');
  }

  private getPackAttackLogoSvg(): string {
    // Official Reference 01 Angular Electric Yellow & Emerald Green PACK ATTACK® Logotype
    return `
      <svg class="logo-hero-svg" viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PACK ATTACK">
        <!-- Emerald Bottom Accents & Diagonal Slashes -->
        <polygon points="285,228 655,228 625,286 255,286" fill="#00B878" />
        <polygon points="88,228 124,228 96,286 60,286" fill="#F4FF00" />
        <polygon points="140,228 176,228 148,286 112,286" fill="#F4FF00" />
        <polygon points="192,228 228,228 200,286 164,286" fill="#F4FF00" />
        <!-- Dominant Angular Electric Yellow Lightning Block -->
        <polygon points="68,18 762,18 726,112 798,112 742,232 22,232" fill="#F4FF00" />
        <!-- Corner Technical Framing Ticks -->
        <polyline points="8,42 8,8 42,8" fill="none" stroke="#F4FF00" stroke-width="4" />
        <polyline points="818,8 852,8 852,42" fill="none" stroke="#F4FF00" stroke-width="4" />
        <polyline points="8,258 8,292 42,292" fill="none" stroke="#00B878" stroke-width="4" />
        <polyline points="818,292 852,292 852,258" fill="none" stroke="#00B878" stroke-width="4" />
        <!-- Heavy Italic Impact Typography -->
        <text x="96" y="118" fill="#101010" font-family="PackDisplay, sans-serif" font-size="108" font-style="italic" font-weight="900" letter-spacing="2">PACK</text>
        <text x="64" y="214" fill="#101010" font-family="PackDisplay, sans-serif" font-size="108" font-style="italic" font-weight="900" letter-spacing="1">ATTACK</text>
        <text x="706" y="168" fill="#101010" font-family="PackBold, sans-serif" font-size="32" font-weight="700">®</text>
      </svg>
    `;
  }

  // =====================================================================
  // 1. TITLE SCREEN (SECTION 31 & REFERENCE 01)
  // =====================================================================
  public showTitleScreen() {
    this.clearRoot();
    const wrap = document.createElement('div');
    wrap.className = 'title-screen';
    wrap.innerHTML = `
      <canvas class="title-particles" id="title-particles"></canvas>
      <div class="title-topbar">
        <div class="brand-kicker">
          <div class="emerald-slashes"><span></span><span></span><span></span></div>
          <span>PACK ATTACK® // CITEO GAME UNIVERSE</span>
        </div>
        <div class="brand-kicker">
          <span style="color:#F4FF00;">ARÈNE 01 : TRI OR DIE</span>
          <span>+</span>
        </div>
      </div>

      <div class="title-center">
        ${this.getPackAttackLogoSvg()}
        <div class="title-tagline">COMPÉTITION D’OBSTACLES INDUSTRIELLE · 6 FACTIONS · 12 PARTICIPANTS</div>
        <button class="cta-primary" id="btn-play">JOUER <span>&rsaquo;</span></button>
        <div class="title-secondary-nav">
          <button class="nav-link-btn" id="btn-options">OPTIONS</button>
          <button class="nav-link-btn" id="btn-records">CLASSEMENT</button>
          <button class="nav-link-btn" id="btn-help">AIDE</button>
        </div>
      </div>

      <div class="title-footer">
        <span>CITEO · LES 3R : RÉDUIRE · RÉEMPLOYER · RECYCLER</span>
        <span>CONTRÔLES : FLÈCHES / ZQSD / WASD · ESPACE SAUT · SHIFT DASH</span>
      </div>
    `;
    this.root.appendChild(wrap);

    this.bindButton('#btn-play', () => this.onPlayClicked?.());
    this.bindButton('#btn-options', () => this.showOptionsModal(() => this.showTitleScreen()));
    this.bindButton('#btn-records', () => this.showRecordsModal(() => this.showTitleScreen()));
    this.bindButton('#btn-help', () => this.showHelpModal(() => this.showTitleScreen()));

    this.startTitleParticles(wrap.querySelector('#title-particles') as HTMLCanvasElement);
  }

  private startTitleParticles(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth || 1920;
    canvas.height = window.innerHeight || 1080;
    const motes = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 197) % 100) * 0.01 * canvas.width,
      y: ((i * 311) % 100) * 0.01 * canvas.height,
      vx: (i % 2 === 0 ? 1 : -1) * (0.2 + (i % 5) * 0.08),
      vy: -0.35 - (i % 4) * 0.12,
      sz: 2 + (i % 3) * 1.5,
      col: i % 3 === 0 ? '#F4FF00' : '#00B878',
    }));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        m.x = (m.x + m.vx + canvas.width) % canvas.width;
        m.y = (m.y + m.vy + canvas.height) % canvas.height;
        ctx.fillStyle = m.col;
        ctx.globalAlpha = 0.42;
        ctx.fillRect(m.x, m.y, m.sz * 2.2, m.sz);
      }
      this.particleRaf = requestAnimationFrame(loop);
    };
    this.particleRaf = requestAnimationFrame(loop);
  }

  // =====================================================================
  // 2. REAL-TIME 3D GARAGE: FACTION, SKIN & ACCESSORY SELECTION
  // =====================================================================
  public showGarageScreen(factionIdx: number, skinIdx: number, accIdx: number) {
    this.clearRoot();
    const curFac: FactionSpec = FACTIONS[factionIdx];

    const wrap = document.createElement('div');
    wrap.className = 'garage-overlay';
    wrap.innerHTML = `
      <div class="garage-header">
        <div>
          <span class="panel-tag">SÉLECTION D’AVATAR · 24 SKINS OFFICIELS</span>
          <h1 style="margin-top:4px;">CHOISISSEZ VOTRE EMBALLAGE HÉROS</h1>
        </div>
        <div style="font-family:PackMono,monospace;font-size:13px;color:#00B878;">
          ARÈNE : TRI OR DIE (12 COMPÉTITEURS)
        </div>
      </div>

      <!-- Left Panel: 6 Official Factions -->
      <div class="garage-panel">
        <span class="panel-tag">01 — LES SIX ÉQUIPES</span>
        <div class="faction-grid">
          ${FACTIONS.map(
            (f, idx) => `
              <button class="faction-card ${idx === factionIdx ? 'active' : ''}" data-fac="${idx}">
                <span class="fac-num" style="background:${f.colorHex};color:${
                  idx === 0 || idx === 3 || idx === 4 ? '#101010' : '#FFFFFF'
                };">${f.id}</span>
                <div class="fac-meta">
                  <strong>${f.name}</strong>
                  <small>${f.frenchSubtitle}</small>
                </div>
              </button>
            `
          ).join('')}
        </div>
      </div>

      <!-- Center 3D Viewport Hint -->
      <div class="garage-center-hint">
        GLISSEZ LA SOURIS POUR INSPECTER LE MODÈLE 3D À 360° · GABARIT ${Math.round(curFac.heightMeters * 100)}%
      </div>

      <!-- Right Panel: 4 Skins + 8 Modular Accessories + CITEO Rule -->
      <div class="garage-panel">
        <span class="panel-tag">02 — VARIANTES DE SKIN (4/ÉQUIPE)</span>
        <div class="skin-btn-grid">
          ${curFac.skinNames
            .map(
              (sname, sIdx) => `
                <button class="option-chip ${sIdx === skinIdx ? 'active' : ''}" data-skin="${sIdx}">
                  0${sIdx + 1} · ${sname}
                </button>
              `
            )
            .join('')}
        </div>

        <span class="panel-tag" style="margin-top:6px;">03 — ACCESSOIRES COSMÉTIQUES</span>
        <div class="skin-btn-grid">
          ${ACCESSORIES.map(
            (acc, aIdx) => `
              <button class="option-chip ${aIdx === accIdx ? 'active' : ''}" data-acc="${aIdx}">
                ${acc.label}
              </button>
            `
          ).join('')}
        </div>

        <div class="citeo-box">
          <strong>GESTE RESPONSABLE CITEO — ${curFac.name}</strong>
          <div>${curFac.behaviorRule}</div>
          <div style="margin-top:5px;color:#EBECE6;opacity:0.9;">
            Portique optimal en course :
            <b style="color:#F4FF00;">${
              curFac.optimalPortal === 'BAC_JAUNE' ? 'PORTIQUE BAC JAUNE' : 'PORTIQUE RÉEMPLOI & CONSIGNE'
            }</b>
          </div>
        </div>
      </div>

      <div class="garage-footer">
        <button class="nav-link-btn" id="btn-garage-back">&lsaquo; RETOUR ACCUEIL</button>
        <button class="cta-primary" id="btn-start-race">LANCER TRI OR DIE &rsaquo;</button>
      </div>
    `;
    this.root.appendChild(wrap);

    wrap.querySelectorAll('[data-fac]').forEach((el) => {
      el.addEventListener('click', () => {
        const nextF = Number((el as HTMLElement).dataset.fac);
        this.audio.playSfx('ui_click', 0.75);
        this.onGarageChanged?.(nextF, skinIdx, accIdx);
        this.showGarageScreen(nextF, skinIdx, accIdx);
      });
    });

    wrap.querySelectorAll('[data-skin]').forEach((el) => {
      el.addEventListener('click', () => {
        const nextS = Number((el as HTMLElement).dataset.skin);
        this.audio.playSfx('ui_click', 0.75);
        this.onGarageChanged?.(factionIdx, nextS, accIdx);
        this.showGarageScreen(factionIdx, nextS, accIdx);
      });
    });

    wrap.querySelectorAll('[data-acc]').forEach((el) => {
      el.addEventListener('click', () => {
        const nextA = Number((el as HTMLElement).dataset.acc);
        this.audio.playSfx('ui_click', 0.75);
        this.onGarageChanged?.(factionIdx, skinIdx, nextA);
        this.showGarageScreen(factionIdx, skinIdx, nextA);
      });
    });

    this.bindButton('#btn-garage-back', () => this.onBackToTitleClicked?.());
    this.bindButton('#btn-start-race', () => this.onStartRaceClicked?.());
  }

  // =====================================================================
  // 3. GAMEPLAY HUD (REFERENCE 06 EXACT STRUCTURE!)
  // =====================================================================
  public showGameplayHUD(playerFaction: FactionSpec) {
    this.clearRoot();
    const wrap = document.createElement('div');
    wrap.className = 'hud-root';
    wrap.innerHTML = `
      <div>
        <div class="hud-top-row">
          <div class="hud-mode-box">
            <div class="round-lbl" id="hud-section-lbl">+ SEC 01 / 09 · GRILLE DE DÉPART</div>
            <div class="arena-lbl">TRI OR DIE</div>
          </div>

          <div class="hud-timer-box" id="hud-timer">00:00.0</div>

          <div class="hud-right-group">
            <div class="hud-pos-badge" id="hud-pos">01 / 12</div>
            <div class="hud-home-badge">
              <div style="font-size:10px;opacity:0.78;">AVANTAGE TERRAIN</div>
              <div style="display:flex;align-items:center;gap:5px;">
                <span>THE RECYCLERS</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#101010" stroke-width="2.6"><polygon points="12,3 21,19 3,19"/></svg>
              </div>
            </div>
          </div>
        </div>

        <div class="hud-standings-strip" id="hud-standings"></div>
        <div class="hud-route hidden" id="hud-route"></div>
      </div>

      <div class="hud-center-stage">
        <div class="countdown-banner hidden" id="hud-countdown">3</div>
        <div class="feedback-toast hidden" id="hud-toast">
          <div class="ft-main" id="hud-toast-main"></div>
          <div class="ft-sub" id="hud-toast-sub"></div>
        </div>
      </div>

      <div class="hud-bottom-row">
        <div class="hud-player-card" style="background:${playerFaction.colorHex};color:${
          playerFaction.index === 0 || playerFaction.index === 3 || playerFaction.index === 4 ? '#101010' : '#FFFFFF'
        };">
          <div class="pc-top">PLAYER_01 · <span id="hud-tri-score">TRI : 0 PTS</span></div>
          <div class="pc-fac">${playerFaction.id} · ${playerFaction.name}</div>
        </div>

        <div class="hud-boost-cluster">
          <div class="boost-header">
            <span>BOOST 3R</span>
            <span style="color:#F4FF00;display:inline-flex;align-items:center;gap:4px;">[MAJ] DASH <svg width="11" height="13" viewBox="0 0 16 20" fill="#F4FF00"><polygon points="10,0 1,11 8,11 5,20 15,8 8,8"/></svg></span>
          </div>
          <div class="boost-segments">
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
            <div class="boost-seg"><div class="boost-seg-fill"></div></div>
          </div>
        </div>
      </div>
    `;
    this.root.appendChild(wrap);

    this.hudTimerEl = wrap.querySelector('#hud-timer');
    this.hudSectionEl = wrap.querySelector('#hud-section-lbl');
    this.hudPosEl = wrap.querySelector('#hud-pos');
    this.hudStandingsEl = wrap.querySelector('#hud-standings');
    this.hudCountdownEl = wrap.querySelector('#hud-countdown');
    this.hudToastEl = wrap.querySelector('#hud-toast');
    this.hudTriScoreEl = wrap.querySelector('#hud-tri-score');
    this.hudBoostFills = Array.from(wrap.querySelectorAll('.boost-seg-fill'));
    this.hudRouteEl = wrap.querySelector('#hud-route');
  }

  public showToast(mainText: string, subText = '', isWarning = false, durationSec = 2.4) {
    if (!this.hudToastEl) return;
    const m = this.hudToastEl.querySelector('#hud-toast-main');
    const s = this.hudToastEl.querySelector('#hud-toast-sub');
    if (m) m.textContent = mainText;
    if (s) s.textContent = subText;
    this.hudToastEl.classList.toggle('warn', isWarning);
    this.hudToastEl.classList.remove('hidden');
    this.toastExpireAt = performance.now() + durationSec * 1000;
  }

  public updateHUD(
    racers: RacerPhysicsState[],
    player: RacerPhysicsState,
    raceTime: number,
    countdownText: string | null
  ) {
    if (this.hudTimerEl) {
      this.hudTimerEl.textContent = formatRaceTime(raceTime);
    }
    if (this.hudPosEl) {
      this.hudPosEl.textContent = `${String(player.liveRank).padStart(2, '0')} / ${racers.length}`;
    }
    if (this.hudTriScoreEl) {
      this.hudTriScoreEl.textContent = `TRI : ${player.triScore} PTS`;
    }

    // Active section indicator
    if (this.hudSectionEl) {
      let curSec = COURSE_SECTIONS[0];
      for (const sec of COURSE_SECTIONS) {
        if (player.z <= sec.zStart && player.z >= sec.zEnd) {
          curSec = sec;
          break;
        }
      }
      this.hudSectionEl.textContent = `+ SEC 0${curSec.id} / 09 · ${curSec.name}`;
    }

    // Countdown banner
    if (this.hudCountdownEl) {
      if (countdownText) {
        this.hudCountdownEl.textContent = countdownText;
        this.hudCountdownEl.classList.remove('hidden');
      } else {
        this.hudCountdownEl.classList.add('hidden');
      }
    }

    // Toast expiry
    if (this.hudToastEl && !this.hudToastEl.classList.contains('hidden') && performance.now() > this.toastExpireAt) {
      this.hudToastEl.classList.add('hidden');
    }
    const onTechnicalApproach = (player.z < -130 && player.z > -232) ||
      (player.z < -270 && player.z > -407) || (player.z < -947 && player.z > -1050) ||
      (player.z < -1146 && player.z > -1248);
    this.hudToastEl?.classList.toggle('is-route-toast', onTechnicalApproach);

    const gate = SORTING_PORTALS.find(portal => portal.kind === player.faction.optimalPortal &&
      player.z > portal.z + 1.8 && player.z <= portal.z + 58);
    const shortcutAhead = player.z < -1146 && player.z > -1190;
    const cue = gate?.id ?? (shortcutAhead ? 'shortcut' : '');
    if (this.hudRouteEl && this.routeCue !== cue) {
      this.routeCue = cue;
      this.hudRouteEl.classList.toggle('hidden', cue === '');
      this.hudRouteEl.classList.toggle('reuse', gate?.kind === 'REEMPLOI');
      this.hudRouteEl.textContent = gate
        ? (gate.x < 0 ? `← ${gate.label} · SUPER BOOST` : `SUPER BOOST · ${gate.label} →`)
        : '↑ RACCOURCI CENTRAL · SAUTER';
    }

    // 5-Segment Boost Gauge
    for (let i = 0; i < this.hudBoostFills.length; i++) {
      const segAmt = Math.max(0, Math.min(1, player.boostEnergy - i));
      this.hudBoostFills[i].style.width = `${Math.round(segAmt * 100)}%`;
    }

    // Top-6 Live Standings Strip (Reference 06!)
    if (this.hudStandingsEl) {
      const top6 = [...racers].sort((a, b) => a.liveRank - b.liveRank).slice(0, 6);
      const signature = top6.map((r) => r.index).join(',');
      if (signature !== this.standingsSignature) {
        this.standingsSignature = signature;
        this.hudStandingsEl.innerHTML = top6
          .map((r) => {
            const darkInk = r.faction.index === 0 || r.faction.index === 3 || r.faction.index === 4;
            return `
              <div class="standing-pill ${r.isPlayer ? 'is-player' : ''}">
                <span class="sp-fac" style="background:${r.faction.colorHex};color:${darkInk ? '#101010' : '#FFF'};">
                  #${r.liveRank} · ${r.faction.id}
                </span>
                <span class="sp-name">${r.isPlayer ? 'VOUS' : r.callsign}</span>
              </div>
            `;
          })
          .join('');
      }
    }

    const speed = Math.hypot(player.vx, player.vz);
    const boosting = player.dashTimer > 0 || player.boostTimer > 0;
    const motion = Math.max(0, Math.min(1, (speed - 15) / 11));
    const intensity = player.finished ? 0 : Math.max(boosting ? 0.47 : 0, motion * 0.64, player.draftStrength * 0.22);
    this.speedOverlay.classList.remove('hidden');
    this.speedOverlay.classList.toggle('boosting', boosting);
    this.speedOverlay.classList.toggle('active', intensity > 0);
    this.speedOverlay.style.opacity = String(intensity);
  }

  // =====================================================================
  // 4. RESULTS SCREEN (SECTION 22 & 31, SEPARATE RACE RANK & CITEO SCORE!)
  // =====================================================================
  public showResultsScreen(racers: RacerPhysicsState[], player: RacerPhysicsState) {
    this.savePlayerRecord(player);
    this.clearRoot();

    const ordered = [...racers].sort((a, b) => a.liveRank - b.liveRank);
    const rankSuffix = player.liveRank === 1 ? 'er' : 'e';

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <span class="panel-tag">RÉSULTATS OFFICIELS · TRI OR DIE</span>
            <h2 style="margin-top:6px;">ARRIVÉE : ${player.liveRank}${rankSuffix} SUR ${racers.length}</h2>
          </div>
          <svg width="54" height="54" viewBox="0 0 64 64" fill="none" aria-label="Trophée">
            <path d="M18 10H46V26C46 34.5 39.8 41 32 41C24.2 41 18 34.5 18 26V10Z" fill="#F4FF00"/>
            <path d="M18 14H10V23C10 28 13.5 31 18 31" stroke="#F4FF00" stroke-width="4"/>
            <path d="M46 14H54V23C54 28 50.5 31 46 31" stroke="#F4FF00" stroke-width="4"/>
            <rect x="28" y="41" width="8" height="10" fill="#00B878"/>
            <polygon points="18,51 46,51 49,58 15,58" fill="#F4FF00"/>
          </svg>
        </div>

        <div class="results-summary-grid">
          <div class="stat-tile">
            <span>CLASSEMENT COURSE</span>
            <strong style="color:#F4FF00;">#${player.liveRank} / ${racers.length}</strong>
          </div>
          <div class="stat-tile">
            <span>CHRONO OFFICIEL</span>
            <strong>${formatRaceTime(player.finishTime)}</strong>
          </div>
          <div class="stat-tile">
            <span>SCORE ÉCO-TRI CITEO</span>
            <strong style="color:#00B878;">${player.triScore} PTS (${player.correctSorts} TRI)</strong>
          </div>
        </div>

        <div class="citeo-box">
          <strong>BILAN CITEO — ${player.faction.name} (${player.faction.frenchSubtitle})</strong>
          <div>${player.faction.citeoTip}</div>
        </div>

        <table class="results-table">
          <thead>
            <tr>
              <th>RANG</th>
              <th>PARTICIPANT</th>
              <th>ÉQUIPE / EMBALLAGE</th>
              <th>TEMPS</th>
              <th>POINTS TRI CITEO</th>
            </tr>
          </thead>
          <tbody>
            ${ordered
              .map(
                (r) => `
                  <tr class="${r.isPlayer ? 'is-player-row' : ''}">
                    <td>#${r.liveRank}</td>
                    <td>${r.isPlayer ? 'PLAYER_01 (VOUS)' : r.callsign}</td>
                    <td><span style="color:${r.faction.colorHex};">&#9632;</span> ${r.faction.id} · ${r.faction.name}</td>
                    <td style="font-family:PackMono,monospace;">${
                      r.finished ? formatRaceTime(r.finishTime) : 'EN COURSE'
                    }</td>
                    <td style="font-family:PackMono,monospace;">${r.triScore} pts</td>
                  </tr>
                `
              )
              .join('')}
          </tbody>
        </table>

        <div class="btn-row">
          <button class="nav-link-btn" id="btn-res-menu">MENU PRINCIPAL</button>
          <button class="cta-primary" id="btn-res-replay" style="font-size:22px;padding:10px 38px;">REJOUER &rsaquo;</button>
        </div>
      </div>
    `;
    this.root.appendChild(modal);

    this.bindButton('#btn-res-menu', () => this.onBackToTitleClicked?.());
    this.bindButton('#btn-res-replay', () => this.onReplayClicked?.());
  }

  // =====================================================================
  // 5. PAUSE, OPTIONS, RECORDS & HELP MODALS
  // =====================================================================
  public showPauseModal() {
    const existing = this.root.querySelector('#pause-modal');
    if (existing) return;

    const modal = document.createElement('div');
    modal.id = 'pause-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card" style="max-width:580px;">
        <span class="panel-tag">COURSE EN PAUSE</span>
        <h2>PACK ATTACK — PAUSE</h2>
        ${this.getAudioAndQualityControlsHtml()}
        <div class="btn-row">
          <button class="nav-link-btn" id="btn-pause-menu">QUITTER VERS MENU</button>
          <button class="nav-link-btn" id="btn-pause-restart">RECOMMENCER (R)</button>
          <button class="cta-primary" id="btn-pause-resume" style="font-size:20px;padding:10px 32px;">REPRENDRE</button>
        </div>
      </div>
    `;
    this.root.appendChild(modal);
    this.wireAudioAndQualityControls(modal);

    this.bindButton('#btn-pause-resume', () => {
      modal.remove();
      this.onResumeClicked?.();
    });
    this.bindButton('#btn-pause-restart', () => {
      modal.remove();
      this.onReplayClicked?.();
    });
    this.bindButton('#btn-pause-menu', () => {
      modal.remove();
      this.onBackToTitleClicked?.();
    });
  }

  public hidePauseModal() {
    this.root.querySelector('#pause-modal')?.remove();
  }

  private getAudioAndQualityControlsHtml(): string {
    return `
      <div class="slider-row">
        <span>Volume Principal</span>
        <input type="range" id="opt-master" min="0" max="100" value="${Math.round(this.audio.masterVol * 100)}" />
      </div>
      <div class="slider-row">
        <span>Volume Musique</span>
        <input type="range" id="opt-music" min="0" max="100" value="${Math.round(this.audio.musicVol * 100)}" />
      </div>
      <div class="slider-row">
        <span>Effets Sonores (Matériaux & Mécaniques)</span>
        <input type="range" id="opt-sfx" min="0" max="100" value="${Math.round(this.audio.sfxVol * 100)}" />
      </div>
      <div class="slider-row">
        <span>Couper le Son (Mute)</span>
        <button class="option-chip ${this.audio.muted ? 'active' : ''}" id="opt-mute">
          ${this.audio.muted ? 'SON COUPÉ' : 'SON ACTIF'}
        </button>
      </div>
      <div class="slider-row">
        <span>Qualité Graphique Temps Réel</span>
        <div style="display:flex;gap:8px;">
          ${(['HIGH', 'MEDIUM', 'PERFORMANCE'] as QualityPreset[])
            .map(
              (q) => `
                <button class="option-chip ${this.engine.quality === q ? 'active' : ''}" data-qual="${q}">
                  ${q === 'HIGH' ? 'HAUTE' : q === 'MEDIUM' ? 'MOYENNE' : 'FLUIDE'}
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  private wireAudioAndQualityControls(container: HTMLElement) {
    const mIn = container.querySelector('#opt-master') as HTMLInputElement | null;
    const muIn = container.querySelector('#opt-music') as HTMLInputElement | null;
    const sfIn = container.querySelector('#opt-sfx') as HTMLInputElement | null;
    const muteBtn = container.querySelector('#opt-mute') as HTMLButtonElement | null;

    mIn?.addEventListener('input', () => {
      this.audio.masterVol = Number(mIn.value) / 100;
      this.audio.syncGains();
    });
    muIn?.addEventListener('input', () => {
      this.audio.musicVol = Number(muIn.value) / 100;
      this.audio.syncGains();
    });
    sfIn?.addEventListener('input', () => {
      this.audio.sfxVol = Number(sfIn.value) / 100;
      this.audio.syncGains();
    });
    muteBtn?.addEventListener('click', () => {
      this.audio.muted = !this.audio.muted;
      this.audio.syncGains();
      muteBtn.classList.toggle('active', this.audio.muted);
      muteBtn.textContent = this.audio.muted ? 'SON COUPÉ' : 'SON ACTIF';
    });

    container.querySelectorAll('[data-qual]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = (btn as HTMLElement).dataset.qual as QualityPreset;
        this.engine.setQuality(q);
        container.querySelectorAll('[data-qual]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  private showOptionsModal(onClose: () => void) {
    this.clearRoot();
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card" style="max-width:620px;">
        <span class="panel-tag">PARAMÈTRES SYSTÈME</span>
        <h2>OPTIONS AUDIO & GRAPHIQUES</h2>
        ${this.getAudioAndQualityControlsHtml()}
        <div class="btn-row">
          <button class="cta-primary" id="btn-opt-close" style="font-size:20px;padding:10px 34px;">VALIDER</button>
        </div>
      </div>
    `;
    this.root.appendChild(modal);
    this.wireAudioAndQualityControls(modal);
    this.bindButton('#btn-opt-close', onClose);
  }

  private showRecordsModal(onClose: () => void) {
    this.clearRoot();
    const recs = this.loadRecords();
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card" style="max-width:760px;">
        <span class="panel-tag">PALMARÈS LOCAL · TRI OR DIE</span>
        <h2>MEILLEURS CHRONOS & SCORES TRI</h2>
        ${
          recs.length === 0
            ? `<p style="color:#D9D9D6;">Aucune course enregistrée pour le moment. Lancez TRI OR DIE pour établir le premier record !</p>`
            : `<table class="results-table">
                <thead>
                  <tr><th>#</th><th>ÉQUIPE</th><th>RANG</th><th>CHRONO</th><th>SCORE TRI CITEO</th></tr>
                </thead>
                <tbody>
                  ${recs
                    .map(
                      (r, idx) => `
                        <tr>
                          <td>${idx + 1}</td>
                          <td>${r.factionName}</td>
                          <td>#${r.rank} / 12</td>
                          <td style="font-family:PackMono,monospace;">${formatRaceTime(r.timeSec)}</td>
                          <td style="color:#00B878;font-family:PackMono,monospace;">${r.triScore} pts</td>
                        </tr>
                      `
                    )
                    .join('')}
                </tbody>
              </table>`
        }
        <div class="btn-row">
          <button class="cta-primary" id="btn-rec-close" style="font-size:20px;padding:10px 34px;">RETOUR</button>
        </div>
      </div>
    `;
    this.root.appendChild(modal);
    this.bindButton('#btn-rec-close', onClose);
  }

  private showHelpModal(onClose: () => void) {
    this.clearRoot();
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card">
        <span class="panel-tag">GUIDE DE COMPÉTITION & CONSIGNES CITEO</span>
        <h2>COMMENT JOUER À PACK ATTACK®</h2>
        <div class="results-summary-grid">
          <div class="stat-tile">
            <span>DÉPLACEMENT</span>
            <strong style="font-size:18px;">FLÈCHES / ZQSD / WASD</strong>
          </div>
          <div class="stat-tile">
            <span>SAUT & DASH</span>
            <strong style="font-size:18px;">ESPACE (SAUT) · SHIFT (DASH)</strong>
          </div>
          <div class="stat-tile">
            <span>CAMÉRA & COURSE</span>
            <strong style="font-size:18px;">SOURIS · R (RESTART) · ÉCHAP</strong>
          </div>
        </div>
        <div class="citeo-box">
          <strong>MÉCANIQUE DES PORTIQUES DE TRI CITEO (LES 3R)</strong>
          <div>
            &bull; <b>PORTIQUE BAC JAUNE</b> (Emballages métal, plastique, pots et sachets souples : 01 Canette, 05 Yaourt, 06 Sachet XXL) &rarr; <b>+25 PTS & SUPER BOOST</b>.<br/>
            &bull; <b>PORTIQUE RÉEMPLOI & CONSIGNE</b> (Contenants réemployables : 02 Flacon Recharge, 03 Bouteille Consignée, 04 Bocal Vrac — rappel CITEO : <i>le verre ne va jamais au bac jaune !</i>) &rarr; <b>+25 PTS & SUPER BOOST</b>.<br/>
            &bull; <b>PORTIQUE TRI OPTIQUE</b> &rarr; Bonus universel <b>+15 PTS</b> au cœur de l’usine robotisée !<br/>
            &bull; Profitez de l’aspiration derrière un rival pour préparer un dépassement.
          </div>
        </div>
        <div class="btn-row">
          <button class="cta-primary" id="btn-help-close" style="font-size:20px;padding:10px 34px;">COMPRIS !</button>
        </div>
      </div>
    `;
    this.root.appendChild(modal);
    this.bindButton('#btn-help-close', onClose);
  }

  private savePlayerRecord(player: RacerPhysicsState) {
    try {
      const list = this.loadRecords();
      list.push({
        date: new Date().toISOString(),
        factionName: `${player.faction.id} · ${player.faction.name}`,
        rank: player.liveRank,
        timeSec: player.finishTime,
        triScore: player.triScore,
      });
      list.sort((a, b) => a.timeSec - b.timeSec);
      localStorage.setItem(STORAGE_RECORDS_KEY, JSON.stringify(list.slice(0, 8)));
    } catch {
      // Ignore storage quota errors
    }
  }

  private loadRecords(): SavedRecord[] {
    try {
      const raw = localStorage.getItem(STORAGE_RECORDS_KEY);
      return raw ? (JSON.parse(raw) as SavedRecord[]) : [];
    } catch {
      return [];
    }
  }

  private bindButton(selector: string, handler: () => void) {
    const el = this.root.querySelector(selector);
    if (!el) return;
    el.addEventListener('mouseenter', () => this.audio.playSfx('ui_hover', 0.45));
    el.addEventListener('click', () => {
      this.audio.playSfx('ui_click', 0.8);
      handler();
    });
  }
}
