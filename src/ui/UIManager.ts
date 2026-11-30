import { BUILD } from '../core/BuildIdentity';
import { localAsset } from '../core/LocalAssets';
import { brandLockup, homeMarkup, icon } from './Paddock';
import { ACCESSORIES, FACTIONS, FactionSpec } from '../config/brand';
import { COURSE_SECTIONS, FINISH_Z, SORTING_PORTALS, START_Z } from '../config/courseData';
import { AudioManager } from '../core/AudioManager';
import {labels,type QualityChoice} from '../core/QualityPilot';
import { Engine } from '../core/Engine';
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

// Don't replace identical DOM text nodes on every physics/display tick.
function writeLabel(el: HTMLElement | null, text: string){if(el && el.textContent!==text)el.textContent=text;}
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
  private sortTicket:HTMLElement|null=null;
  private sortUntil=-1;
  private toastExpireAt = 0;
  private hudSpeedEl: HTMLElement | null = null;
  private hudDistanceEl: HTMLElement | null = null;

  public onPlayClicked: ((team?: number) => void) | null = null;
  public onGarageChanged: ((factionIdx: number, skinIdx: number, accIdx: number) => void) | null = null;
  public onInspectionClicked: (() => void) | null = null;
  public onStartRaceClicked: (() => void) | null = null;
  public onBackToTitleClicked: (() => void) | null = null;
  public onReplayClicked: (() => void) | null = null;
  public onResumeClicked: (() => void) | null = null;

  constructor(root: HTMLElement, speedOverlay: HTMLElement, audio: AudioManager, engine: Engine) {
    this.root = root;
    this.speedOverlay = speedOverlay;
    this.audio = audio;
    this.engine = engine;
    const reflect=()=>{document.documentElement.dataset.still=String(document.hidden||this.engine.reducedMotion)};
    document.addEventListener('visibilitychange',reflect);reflect();
  }

  private inks=new Map<string,string>();
  // Ink bounds, not line-box centre: Kanit's italic digits have different
  // side bearings. Use a fixed 100-unit em; SVG stays sharp at any DPR.
  private printCount(el:HTMLElement,label:string){
    if(el.dataset.print===label)return;let box=this.inks.get(label);
    if(!box){const ctx=document.createElement('canvas').getContext('2d')!;ctx.font='italic 900 100px PackDisplay';
      const m=ctx.measureText(label),w=m.actualBoundingBoxRight+m.actualBoundingBoxLeft,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
      box=`${-m.actualBoundingBoxLeft-10} ${-m.actualBoundingBoxAscent-13} ${w+20} ${h+26}`;this.inks.set(label,box);}
    const svg=el.querySelector('svg')!;svg.setAttribute('viewBox',box);const dim=box.split(' ').map(Number);
    el.style.width=dim[2]/100+'em';el.style.height=dim[3]/100+'em';svg.querySelector('text')!.textContent=label;
    el.setAttribute('aria-label',label);el.dataset.print=label;el.dataset.go=String(label==='GO !');
  }

  private standingsSignature = '';

  private clearRoot() {
    this.sortTicket=null;this.sortUntil=-1;this.hudCountdownEl=null;
    this.hudToastEl = this.inspectionPanel = null;
    this.standingsSignature = '';
    this.root.innerHTML = '';
    this.hudTimerEl = this.hudSpeedEl = this.hudDistanceEl = null;
    this.hudBoostFills = [];
    this.hudRouteEl = null;
    this.routeCue = '';
    this.speedOverlay.classList.add('hidden');
  }

  private inspectionPanel: HTMLElement | null = null;
  private lastReadout='';
  public showInspection() {
    this.clearRoot();this.lastReadout='';
    this.root.innerHTML=`<aside class="inspection-desk" aria-label="Console d’inspection">
      <header><i></i> RÉGIE PISTE <b>${BUILD.production} / SOLO</b></header>
      <strong id="desk-station"></strong><small id="desk-state"></small>
      <p><kbd>G/V</kbd> Caméra Dieu &nbsp; <kbd>R</kbd> Pilote &nbsp; <kbd>P</kbd> Machines &nbsp; <kbd>H</kbd> Masquer</p>
      <p><kbd>T</kbd> Verticale &nbsp; <kbd>O</kbd> Cadrer le site &nbsp; <kbd>1–9</kbd> Secteurs &nbsp; <kbd>Échap</kbd> Accueil</p>
      <p id="desk-help"></p></aside>`;
    this.inspectionPanel=this.root.querySelector('.inspection-desk');
  }
  public readInspection(hidden:boolean,free:boolean,stopped:boolean,speed:number,z:number,playerZ:number,finished:boolean,top:boolean,altitude:number,extent:number) {
    const panel=this.inspectionPanel;if(!panel)return;panel.hidden=hidden;if(hidden)return;
    const sector=COURSE_SECTIONS.find(s=>z<=s.zStart&&z>s.zEnd)??COURSE_SECTIONS[z<0?8:0];
    const distance=(p:number)=>Math.max(0,Math.min(-FINISH_Z,Math.round(-p)));
    const signature=[sector.id,distance(z),distance(playerZ),free,stopped,speed,finished,top,free?Math.round(altitude):0,top?extent.toFixed(1):0].join('/');
    if(signature===this.lastReadout)return;this.lastReadout=signature;
    panel.querySelector('#desk-station')!.textContent=`${String(sector.id).padStart(2,'0')} / 09 · ${sector.name} · ${distance(z)} m`;
    panel.querySelector('#desk-state')!.textContent=`${free?(top?'PLAN ORTHO · CHAMP '+extent.toFixed(1)+' m':'CAMÉRA DIEU')+' · '+speed.toLocaleString('fr-FR')+' m/s · ALT. '+Math.round(altitude)+' m · PILOTE À '+distance(playerZ)+' m':finished?'ARRIVÉE · SANS CLASSEMENT':'CONDUITE SOLO'} / ${stopped?'MACHINES FIGÉES':'LIGNE EN MARCHE'}`;
    panel.querySelector('#desk-help')!.textContent=free?'Molette : zoom au pointeur · J/K : vitesse · ZQSD / WASD / flèches · '+(top?'glisser : déplacer le plan':'Espace ↑ / C ↓ · glisser : viser · bouton droit : orbiter'):'ZQSD / WASD / flèches · Espace : saut · glisser : regarder · boost manuel coupé';
  }

  public showTitleScreen() {
    this.clearRoot();
    this.root.innerHTML = homeMarkup(false, this.audio.muted);
    this.bindButton('#btn-play', () => this.onPlayClicked?.());
    this.root.querySelectorAll<HTMLElement>('[data-team]').forEach(el =>
      this.bindButton(`[data-team="${el.dataset.team}"]`, () => this.onPlayClicked?.(Number(el.dataset.team))));
    this.bindButton('#btn-options', () => this.showOptionsModal(() => this.showTitleScreen()));
    this.bindButton('#btn-records', () => this.showRecordsModal(() => this.showTitleScreen()));
    this.bindButton('#btn-help', () => this.showHelpModal(() => this.showTitleScreen()));
    this.bindButton('#btn-sound', () => {
      this.audio.muted = !this.audio.muted;
      this.audio.syncGains();
      const btn = this.root.querySelector<HTMLButtonElement>('#btn-sound')!;
      btn.innerHTML = icon(this.audio.muted ? 'mute' : 'sound');
      btn.setAttribute('aria-pressed', String(this.audio.muted));
      btn.setAttribute('aria-label', this.audio.muted ? 'Activer le son' : 'Couper le son');
    });
  }

  // =====================================================================
  // 2. REAL-TIME 3D GARAGE: FACTION, SKIN & ACCESSORY SELECTION
  // =====================================================================
  public showGarageScreen(factionIdx: number, skinIdx: number, accIdx: number) {
    this.clearRoot();
    const curFac: FactionSpec = FACTIONS[factionIdx];

    const wrap = document.createElement('div');
    wrap.className = 'garage-overlay';
    wrap.style.setProperty('--livery', curFac.colorHex);
    wrap.innerHTML = `
      <div class="garage-header"><div>${brandLockup}<span class="mast-divider">/</span><strong>PADDOCK</strong></div>
        <span class="garage-event">CHAMPIONNAT 3R <i></i> ARÈNE 01</span></div>
      <section class="garage-panel garage-roster"><div class="garage-eyebrow">01 &nbsp;/&nbsp; ÉCURIE</div>
        <h2>LES FACTIONS</h2><div class="faction-grid">${FACTIONS.map((f,idx)=>`
          <button class="faction-card ${idx===factionIdx?'active':''}" style="--team:${f.colorHex}" data-fac="${idx}" aria-pressed="${idx===factionIdx}">
            <img src="${localAsset(`assets/art/day10/portraits/${f.id}-${skinIdx}.webp`)}" width="48" height="52" alt=""><div class="fac-meta"><small>FACTION ${f.id}</small><strong>${f.name}</strong></div></button>`).join('')}
        </div></section>
      <div class="inspection"><div class="inspect-base">${icon('rotate')} <span>INSPECTION 360°</span></div></div>
      <section class="garage-panel garage-tune">
        <header class="dossier-pilote"><div><span>FICHE TECHNIQUE</span><b>F—${curFac.id}</b></div>
          <h1>${curFac.name}</h1><p>${curFac.frenchSubtitle}</p><small>LIVRÉE &nbsp; / &nbsp; <strong>${curFac.skinNames[skinIdx]}</strong></small></header>
        <div class="garage-eyebrow">02 &nbsp;/&nbsp; PRÉPARATION</div><h2>ÉQUIPEMENT</h2>
        <h3>Livrée <span>04</span></h3><div class="skin-btn-grid">${curFac.skinNames.map((name,i)=>`<button class="option-chip skin-choice ${i===skinIdx?'active':''}" aria-pressed="${i===skinIdx}" data-skin="${i}"><i class="swatch swatch-${i}"></i>${name}</button>`).join('')}</div>
        <h3>Accessoire <span>08</span></h3><div class="skin-btn-grid">${ACCESSORIES.map((acc,i)=>`<button class="option-chip ${i===accIdx?'active':''}" data-acc="${i}" aria-pressed="${i===accIdx}">${acc.label}</button>`).join('')}</div>
        <div class="citeo-box"><strong>CONSIGNE CITEO</strong><div>${curFac.behaviorRule}</div>
        <b class="gate-recommendation">${icon('go',14)} ${curFac.optimalPortal==='BAC_JAUNE'?'BAC JAUNE':'RÉEMPLOI & CONSIGNE'}</b></div></section>
      <div class="garage-footer"><button class="manual-button" id="btn-garage-back">← &nbsp; Accueil</button><span class="garage-circuit">${icon('circuit')} TRI OR DIE <b>/ 09 SECTEURS</b></span>
        <button class="launch-button" id="btn-start-race">EN PISTE ${icon('arrow',22)}</button></div>`;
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
    wrap.className = 'hud-root on-grid';
    wrap.innerHTML = `
      <div>
        <div class="hud-top-row">
          <div class="hud-mode-box">
            <div class="arena-lbl"><i class="racing-slashes"></i> TRI OR DIE</div>
            <div class="round-lbl" id="hud-section-lbl">01 / 09 · GRILLE DE DÉPART</div>
          </div>

          <div class="hud-clock"><small>CHRONO</small><div id="hud-timer">00:00.0</div></div>

          <div class="hud-right-group">
            <div class="hud-home-badge">AVANTAGE TERRAIN <b>THE RECYCLERS</b></div>
            <div class="hud-pos-badge"><small>POSITION</small><strong id="hud-pos">01 / 12</strong></div>
          </div>
        </div>

        <div class="hud-standings-strip" id="hud-standings"></div>
        <div class="hud-route hidden" id="hud-route"></div>
      </div>

      <div class="hud-center-stage">
        <div class="countdown-banner hidden" id="hud-countdown" role="timer"><svg aria-hidden="true"><text x="0" y="0"></text></svg></div>
        <div id="hud-sort-ticket" class="sort-ticket hidden" role="status"><b>BON GESTE !</b><span>BOOST GAGNÉ <i>↗</i></span></div>
        <div class="feedback-toast hidden" id="hud-toast">
          <div class="ft-main" id="hud-toast-main"></div>
          <div class="ft-sub" id="hud-toast-sub"></div>
        </div>
      </div>

      <div class="hud-bottom-row">
        <div class="hud-player-card" style="--livery:${playerFaction.colorHex}">
          <b class="hud-squad-no">${playerFaction.id}</b><div><div class="pc-top">PILOTE 01 <em>/</em> <span id="hud-tri-score">TRI : 0 PTS</span></div>
          <div class="pc-fac">${playerFaction.name}</div></div>
        </div>
        <div class="hud-course-meter"><span>PARCOURS</span><div><i id="hud-course-fill"></i></div><span>ARR.</span></div>
        <div class="hud-boost-cluster">
          <div class="boost-header"><span class="pace-readout"><b id="hud-speed">0</b> KM/H</span><span class="boost-key">${icon('bolt',14)} BOOST <kbd>MAJ</kbd></span></div>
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
    this.hudSpeedEl = wrap.querySelector('#hud-speed');
    this.hudDistanceEl = wrap.querySelector('#hud-course-fill');
    this.hudSectionEl = wrap.querySelector('#hud-section-lbl');
    this.hudPosEl = wrap.querySelector('#hud-pos');
    this.hudStandingsEl = wrap.querySelector('#hud-standings');
    this.hudCountdownEl = wrap.querySelector('#hud-countdown');
    this.hudToastEl = wrap.querySelector('#hud-toast');this.sortTicket=wrap.querySelector('#hud-sort-ticket');
    this.hudTriScoreEl = wrap.querySelector('#hud-tri-score');
    this.hudBoostFills = Array.from(wrap.querySelectorAll('.boost-seg-fill'));
    this.hudRouteEl = wrap.querySelector('#hud-route');
  }

  public confirmSort(time:number){
    if(!this.sortTicket)return;this.sortUntil=time+1.08;
    this.hudToastEl?.classList.add('hidden');this.sortTicket.classList.remove('hidden');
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
      writeLabel(this.hudTimerEl, formatRaceTime(raceTime));
    }
    if (this.hudPosEl) {
      writeLabel(this.hudPosEl, `${String(player.liveRank).padStart(2, '0')} / ${racers.length}`);
    }
    if (this.hudTriScoreEl) {
      writeLabel(this.hudTriScoreEl, `TRI : ${player.triScore} PTS`);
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
      writeLabel(this.hudSectionEl, `0${curSec.id} / 09 · ${curSec.name}`);
    }

    this.hudTimerEl?.closest('.hud-root')?.classList.toggle('on-grid', raceTime <= 0);
    if (this.hudDistanceEl) this.hudDistanceEl.style.transform = `scaleX(${Math.max(0,Math.min(1,(START_Z-player.z)/(START_Z-FINISH_Z)))})`;

    if(this.sortTicket && raceTime>=this.sortUntil)this.sortTicket.classList.add('hidden');
    // Countdown banner
    if (this.hudCountdownEl) {
      if (countdownText) {
        this.printCount(this.hudCountdownEl,countdownText);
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
    // Keep the race enamel and the receiving bays visible with the HUD on.
    // The final sort still earns its full, readable explanation.
    this.hudToastEl?.classList.toggle('at-dispatch', player.z <= FINISH_Z + 47);

    const gate = SORTING_PORTALS.find(portal => portal.kind === player.faction.optimalPortal &&
      player.z > portal.z + 1.8 && player.z <= portal.z + 58);
    // Use the existing advisory slot. In particular, do not ask for a jump
    // into the bridge soffit: the old Q9 express begins AFTER the trench.
    const st=-player.z;
    const note=st>652&&st<691?'← REPRISE · LIT BAS':
      st>843&&st<859?'↑ CHAÎNE HAUTE · SAUT':
      st>881&&st<892&&Math.abs(player.x)<2&&player.y>23?'↑ SAUT · JOINT DE CHAÎNE':
      st>1098&&st<1119?'← SOUS QUAI  /  TABLIER →':
      st>1142&&st<1173&&player.y<.9?'SOUS QUAI · REMONTÉE →':
      st>1175&&st<1190?'↑ RACCOURCI CENTRAL · SAUTER':'';
    const cue = gate?.id ?? note;
    if (this.hudRouteEl && this.routeCue !== cue) {
      this.routeCue = cue;
      this.hudRouteEl.classList.toggle('hidden', cue === '');
      this.hudRouteEl.classList.toggle('reuse', gate?.kind === 'REEMPLOI');
      this.hudRouteEl.textContent = gate
        ? (gate.x < 0 ? `← ${gate.label} · SUPER BOOST` : `SUPER BOOST · ${gate.label} →`)
        : note;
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
    if (this.hudSpeedEl) writeLabel(this.hudSpeedEl, String(Math.round(speed*3.6)));
    const boosting = player.dashTimer > 0 || player.boostTimer > 0;
    const motion = Math.max(0, Math.min(1, (speed - 15) / 11));
    const intensity = player.finished ? 0 : Math.max(boosting ? 0.47 : 0, motion * 0.64, player.draftStrength * 0.22);
    this.speedOverlay.classList.remove('hidden');
    this.speedOverlay.classList.toggle('boosting', boosting);
    this.speedOverlay.classList.toggle('active', intensity > 0);
    this.speedOverlay.style.opacity = String(this.engine.reducedMotion?0:intensity*.22);
  }

  // =====================================================================
  // 4. RESULTS SCREEN (SECTION 22 & 31, SEPARATE RACE RANK & CITEO SCORE!)
  // =====================================================================
  public showResultsScreen(racers: RacerPhysicsState[], player: RacerPhysicsState) {
    this.savePlayerRecord(player);
    this.clearRoot();

    const ordered = [...racers].sort((a, b) => a.liveRank - b.liveRank);
    const f = player.faction;
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop finish-backdrop';
    modal.innerHTML = `
      <section class="finish-board" aria-labelledby="finish-title" style="--livery:${f.colorHex}">
        <header class="finish-mast"><span>${brandLockup}</span><span>CHAMPIONNAT 3R <i></i> ARÈNE 01</span></header>
        <div class="finish-data"><div class="finish-ticket">
          <div class="finish-overline"><i class="racing-slashes"></i> BULLETIN DE COURSE</div>
          <h1 id="finish-title">ARRIVÉE</h1><div class="finish-place"><strong>${player.liveRank}<sup>${player.liveRank===1?'er':'e'}</sup></strong><span>SUR ${racers.length}</span></div>
          <div class="finish-team"><img src="${localAsset(`assets/art/day10/portraits/${f.id}-${player.skinIndex}.webp`)}" width="65" height="70" alt=""><div><small>FACTION &nbsp; ${f.id}</small><b>${f.name}</b></div></div>
          <dl class="finish-splits"><div><dt>CHRONO OFFICIEL</dt><dd>${formatRaceTime(player.finishTime)}</dd></div>
            <div><dt>SCORE TRI CITEO</dt><dd>${player.triScore} <small>PTS</small></dd></div></dl>
          <p class="finish-tip"><b>CONSIGNE CITEO &nbsp; / &nbsp; ${player.correctSorts} TRIS</b>${f.citeoTip}</p>
        </div><div class="finish-tower"><div class="finish-caption"><h2>CLASSEMENT</h2><small>TRI OR DIE</small></div>
          <table class="results-table"><thead><tr><th>RG</th><th>PILOTE</th><th>FACTION</th><th>TEMPS</th><th>PTS TRI</th></tr></thead><tbody>
            ${ordered.map(r=>`<tr class="${r.isPlayer?'is-player-row':''}"><td>${String(r.liveRank).padStart(2,'0')}</td>
              <td>${r.isPlayer?'VOUS':r.callsign}</td><td><i style="background:${r.faction.colorHex}"></i><span>${r.faction.id}</span> <b>${r.faction.name.replace('THE ','')}</b></td>
              <td>${r.finished?formatRaceTime(r.finishTime):'<em>EN COURSE</em>'}</td><td>${r.triScore}</td></tr>`).join('')}
          </tbody></table></div></div>
        <footer class="finish-foot"><button class="manual-button" id="btn-res-menu">← &nbsp; Accueil</button>
          ${this.engine.journal.active ? '<button class="manual-button" id="btn-res-log">↓ Bilan cadence</button>' : '<b><i></i> DRAPEAU À DAMIER</b>'}<button class="launch-button" id="btn-res-replay">REJOUER ${icon('arrow',21)}</button></footer>
      </section>`;
    this.root.appendChild(modal);

    modal.querySelector('#btn-res-log')?.addEventListener('click',()=>this.engine.journal.download());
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
      <div class="slider-row"><span>Effets de caméra et de vitesse</span><button class="option-chip" id="opt-motion" aria-pressed="${this.engine.reducedMotion}">${this.engine.reducedMotion?'MOUVEMENT RÉDUIT':'DYNAMIQUES'}</button></div>
      <div class="slider-row">
        <span>Rendu 3D</span><div class="quality-picks" role="group" aria-label="Profil graphique">
          ${(['AUTO','PERFORMANCE','MEDIUM','HIGH'] as QualityChoice[]).map(q=>`<button class="option-chip ${this.engine.pilot.choice===q?'active':''}" aria-pressed="${this.engine.pilot.choice===q}" data-qual="${q}">${labels[q]}</button>`).join('')}
        </div>
      </div>
      <div class="slider-row definition"><label for="opt-scale">Définition 3D</label><select id="opt-scale" ${this.engine.pilot.choice==='AUTO'?'disabled':''}>${[1,.9,.75,.6].map(n=>`<option value="${n}" ${this.engine.pilot.manual===n?'selected':''}>${Math.round(100*n)} %</option>`).join('')}</select></div>
      <div class="slider-row definition"><label for="opt-hz">Cadence 3D</label><select id="opt-hz">${([60,0,30] as const).map(n=>`<option value="${n}" ${this.engine.pilot.target===n?'selected':''}>${n?n+' i/s':'Écran · libre'}</option>`).join('')}</select></div>
      <div class="slider-row"><label for="opt-log">Bilan local à la prochaine arrivée</label><input id="opt-log" type="checkbox" ${this.engine.pilot.log?'checked':''}></div>
      <p class="quality-hint" id="quality-hint">${this.qualityHint()}</p>
    `;
  }

  private qualityHint(){return this.engine.pilot.choice==='AUTO'?`Auto · ${labels[this.engine.quality]}. La définition s’adapte à la cadence mesurée. Le texte reste net.`:'Définition fixe. Équilibré est conseillé sur un ordinateur de présentation.';}
  private wireAudioAndQualityControls(container: HTMLElement) {
    const scale=container.querySelector<HTMLSelectElement>('#opt-scale')!;
    scale.addEventListener('change',()=>{this.engine.pilot.definition(Number(scale.value));this.engine.handleResize();});
    container.querySelector<HTMLSelectElement>('#opt-hz')!.onchange=ev=>this.engine.pilot.setTarget(Number((ev.target as HTMLSelectElement).value) as 0|30|60);
    container.querySelector<HTMLInputElement>('#opt-log')!.onchange=ev=>this.engine.pilot.setLog((ev.target as HTMLInputElement).checked);
    const motion=container.querySelector<HTMLButtonElement>('#opt-motion');motion?.addEventListener('click',()=>{this.engine.setMotion(!this.engine.reducedMotion);document.documentElement.dataset.still=String(document.hidden||this.engine.reducedMotion);motion.textContent=this.engine.reducedMotion?'MOUVEMENT RÉDUIT':'DYNAMIQUES';motion.setAttribute('aria-pressed',String(this.engine.reducedMotion));});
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
        const q = (btn as HTMLElement).dataset.qual as QualityChoice;
        this.engine.chooseQuality(q);scale.disabled=q==='AUTO';container.querySelector('#quality-hint')!.textContent=this.qualityHint();
        container.querySelectorAll('[data-qual]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
      });
    });
  }

  private showOptionsModal(onClose: () => void) {
    this.root.querySelector('.race-home')?.setAttribute('inert', '');
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-card" style="max-width:620px;">
        <span class="panel-tag">PARAMÈTRES SYSTÈME</span>
        <h2>OPTIONS AUDIO & GRAPHIQUES</h2>
        ${this.getAudioAndQualityControlsHtml()}
        <div class="btn-row">
          <button class="option-chip inspect-entry" id="btn-inspect">MODE DEBUG / INSPECTION</button>
          <button class="cta-primary" id="btn-opt-close" style="font-size:20px;padding:10px 34px;">VALIDER</button>
        </div>
      </div>
    `;
    this.root.appendChild(modal);
    this.wireAudioAndQualityControls(modal);
    this.bindButton('#btn-inspect', () => this.onInspectionClicked?.());
    this.titleDialog(modal, '#btn-opt-close', onClose);
  }

  private showRecordsModal(onClose: () => void) {
    this.root.querySelector('.race-home')?.setAttribute('inert', '');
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
    this.titleDialog(modal, '#btn-rec-close', onClose);
  }

  private showHelpModal(onClose: () => void) {
    this.root.querySelector('.race-home')?.setAttribute('inert', '');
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
    this.titleDialog(modal, '#btn-help-close', onClose);
  }

  private titleDialog(modal: HTMLElement, close: string, onClose: () => void) {
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', modal.querySelector('h2')?.textContent ?? 'Menu');
    this.bindButton(close, onClose);
    modal.querySelector<HTMLElement>('button, input')?.focus({preventScroll:true});
    modal.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      if (e.key !== 'Tab') return;
      const all = modal.querySelectorAll<HTMLElement>('button, input');
      const first = all[0], last = all[all.length - 1];
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    });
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
