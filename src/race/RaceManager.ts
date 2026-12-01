import {WORKS,workPose} from '../config/shiftWorks';
import { coursePoint,courseYaw,nearestCoursePoint } from '../config/courseSpace';
import { InspectionDesk } from '../camera/InspectionDesk';
import { START_GRID_ORDER, START_SLOTS, CHECKPOINTS, SORTING_PORTALS, ECO_TOKENS } from '../config/courseData';
import * as THREE from 'three';
import { ArcadeCamera } from '../camera/ArcadeCamera';
import { BOT_TEMPLATES, FACTIONS } from '../config/brand';
import { PHYSICS_CONFIG } from '../config/physicsConfig';
import { LoadedAssets } from '../core/AssetLoader';
import { AudioManager } from '../core/AudioManager';
import { Engine } from '../core/Engine';
import { BotBrain } from '../entities/BotAI';
import { PlayerController } from '../entities/PlayerController';
import { buildCharacterVisual, RacerEntity } from '../entities/Racer';
import { ArenaPhysics, sampleDeckHeightAt, PhysicsEvent, RacerInput, RacerPhysicsState } from '../physics/ArenaPhysics';
import { UIManager } from '../ui/UIManager';
import { ParticleSystem } from '../vfx/ParticleSystem';
import { makeInspectionBay } from '../world/InspectionBay';
import { TriOrDieWorld } from '../world/TriOrDieBuilder';

export type GamePhase = 'TITLE' | 'GARAGE' | 'COUNTDOWN' | 'RACING' | 'PAUSED' | 'RESULTS' | 'SHOWCASE' | 'INSPECTION';

// Stable parked starts on actual decks, beyond the previous sector boundary.
// Not the eight photos and not the seven competitive checkpoints.
const INSPECTION_DOCKS = [[0,10.6],[1.6,-37],[-1.3,-159],[-4.2,-299.2],[0,-435.6],[0,-605.4],[-4.6,-797.3],[0,-965.3],[-1.64,-1157.9]] as const;

export class RaceManager {
  public phase: GamePhase = 'TITLE';
  public selectedFactionIdx = 0; // Default: 01 THE RECYCLERS (Aluminium Can)
  public selectedSkinIdx = 0;
  public selectedAccessoryIdx = 0;

  public readonly engine: Engine;
  public readonly assets: LoadedAssets;
  public readonly audio: AudioManager;
  public readonly world: TriOrDieWorld;
  public readonly physics = new ArenaPhysics();
  public readonly arcadeCam = new ArcadeCamera();
  public readonly particles: ParticleSystem;
  public readonly controller: PlayerController;
  public readonly ui: UIManager;

  public racers: RacerPhysicsState[] = [];
  public racerEntities: RacerEntity[] = [];
  public botBrains: Array<BotBrain | null> = [];
  public autoPilotPlayer = false; // Optional for automated full-race bot+player tests
  private nearSignal='';
  private playerTestBrain: BotBrain | null = null;

  public desk: InspectionDesk | null = null;
  public raceTime = 0;
  public countdownTimer = 0;
  private lastCountdownBeep = 4;
  private accumulator = 0;
  private raceSeed = 2026;

  // 3D Garage turntable group
  private garageGroup: THREE.Group | null = null;
  private readonly studio = makeInspectionBay();
  private garageOrbitYaw = 0.35;
  private garageDragging = false;
  private garageLastX = 0;

  // Showcase temporary group (6-character roster / 24-skin showcase in real engine)
  private showcaseGroup: THREE.Group | null = null;

  // Telemetry metrics for Performance Report
  public frameTimesMs: number[] = [];
  public cpuStepMs: number[] = [];

  constructor(
    engine: Engine,
    assets: LoadedAssets,
    audio: AudioManager,
    ui: UIManager,
    private readonly canvas: HTMLCanvasElement
  ) {
    this.engine = engine;
    this.assets = assets;
    this.audio = audio;
    this.ui = ui;
    this.world = new TriOrDieWorld(assets, engine.scene);
    engine.detail.plant(this.world.root);
    this.particles = new ParticleSystem(engine.scene);
    this.controller = new PlayerController(canvas);

    this.ui.onPlayClicked = team => {
      if (team !== undefined) this.selectedFactionIdx = team;
      this.enterGarage();
    };
    this.ui.onGarageChanged = (f, s, a) => {
      this.selectedFactionIdx = f;
      this.selectedSkinIdx = s;
      this.selectedAccessoryIdx = a;
      this.rebuildGarageAvatar();
    };
    this.ui.onInspectionClicked = () => this.startInspection();
    this.ui.onStartRaceClicked = () => this.startRace(Date.now() & 0xffff);
    this.ui.onBackToTitleClicked = () => this.enterTitle();
    this.ui.onReplayClicked = () => this.startRace((this.raceSeed + 137) & 0xffff);
    this.ui.onResumeClicked = () => {
      if (this.phase === 'PAUSED') {
        this.phase = 'RACING';
        this.controller.gameplayActive = true;
      }
    };

    this.controller.onRestartRequested = () => {
      if (this.phase === 'RACING' || this.phase === 'COUNTDOWN') {
        this.startRace((this.raceSeed + 31) & 0xffff);
      }
    };
    this.controller.onPauseRequested = () => {
      if (this.phase === 'RACING') {
        this.phase = 'PAUSED';this.engine.qualityBoundary();
        this.controller.gameplayActive = false;
        this.ui.showPauseModal();
      } else if (this.phase === 'PAUSED') {
        this.ui.hidePauseModal();
        this.phase = 'RACING';
        this.controller.gameplayActive = true;
      }
    };

    // Garage mouse drag turntable rotation
    canvas.addEventListener('pointerdown', (e) => {
      if (this.phase === 'GARAGE') {
        this.garageDragging = true;
        this.garageLastX = e.clientX;
      }
    });
    window.addEventListener('pointerup', () => {
      this.garageDragging = false;
    });
    window.addEventListener('pointermove', (e) => {
      if (this.phase === 'GARAGE' && this.garageDragging) {
        const dx = e.clientX - this.garageLastX;
        this.garageLastX = e.clientX;
        this.garageOrbitYaw += dx * 0.012;
      }
    });

    this.enterTitle();
  }

  private readonly flowAim=new THREE.Vector3();
  private clearActiveRacers() {
    this.world.approachSpeed=this.engine.approachSpeed=0;this.world.distantTrim=false;this.engine.slipstream.strength=0;
    if(this.desk){
      const d=this.desk,r=this.getPlayerState();d.dispose();this.engine.surveyPlan=null;this.engine.restoreSurveyLens();
      this.world.update(d.time,0,this.engine.camera.position,r.collectedTokens,r.z);this.desk=null;
    }
    this.controller.inspection=false;this.controller.clearInput();
    this.autoPilotPlayer=false;this.playerTestBrain=null;
    for (const ent of this.racerEntities) {
      ent.dispose(this.engine.scene);
    }
    this.racerEntities.length = 0;
    this.racers.length = 0;
    this.botBrains.length = 0;
    this.particles.clear();
    this.engine.detail.cast([]);
  }

  private clearGarageAndShowcase() {
    if (this.garageGroup) {
      this.engine.scene.remove(this.garageGroup);
      this.garageGroup = null;
    }
    this.studio.removeFromParent();
    this.world.root.visible = this.world.skyDome.visible = true;
    if (this.engine.camera.view?.enabled) this.engine.camera.clearViewOffset();
    if (this.showcaseGroup) {
      this.engine.scene.remove(this.showcaseGroup);
      this.showcaseGroup = null;
    }
  }

  public enterTitle() {this.engine.journal.cancel();this.engine.qualityBoundary();
    this.clearActiveRacers();
    this.clearGarageAndShowcase();
    this.phase = 'TITLE';
    this.engine.setDepthOfField('off');
    this.controller.gameplayActive = false;
    this.audio.updateSpeedWind(0, false);
    this.audio.playMusic('music_menu');
    this.ui.showTitleScreen();

    // Position background camera cleanly at starting arena
    this.engine.camera.fov = 55;
    this.engine.camera.updateProjectionMatrix();
    this.engine.camera.position.set(0, 6.5, 22);
    this.engine.camera.lookAt(0, 4.0, -18);
    this.engine.updateSunTarget(0, 2, -6);
  }

  public enterGarage() {this.engine.qualityBoundary();
    this.clearActiveRacers();
    this.clearGarageAndShowcase();
    this.phase = 'GARAGE';
    this.engine.setDepthOfField('garage');
    this.controller.gameplayActive = false;
    this.audio.playMusic('music_menu');

    this.world.root.visible = this.world.skyDome.visible = false;
    this.engine.scene.add(this.studio);

    this.garageOrbitYaw = 0.28;
    this.rebuildGarageAvatar();
    this.ui.showGarageScreen(this.selectedFactionIdx, this.selectedSkinIdx, this.selectedAccessoryIdx);

    this.engine.camera.fov = 33;
    this.engine.camera.updateProjectionMatrix();
    this.engine.camera.position.set(0, 1.45, 9.65);
    this.engine.camera.lookAt(0, 0.92, 6.0);
    this.engine.updateSunTarget(0, 1, 5);
  }

  public rebuildGarageAvatar() {
    if (this.garageGroup) {
      this.engine.scene.remove(this.garageGroup);
      this.garageGroup = null;
    }
    const fac = FACTIONS[this.selectedFactionIdx];
    const built = buildCharacterVisual(this.assets, fac, this.selectedSkinIdx, this.selectedAccessoryIdx);
    // Rotate by PI inside garage so Front (u=0.25) faces +Z garage camera initially!
    built.animPivot.rotation.y = Math.PI;
    built.root.position.set(0, 0.28, 6.0);
    this.garageGroup = built.root;
    this.engine.detail.cast([built.root], true);
    this.engine.scene.add(this.garageGroup);
  }

  // =====================================================================
  // START 12-PARTICIPANT COMPETITION (2 REPRESENTATIVES PER FACTION!)
  // =====================================================================
  public startRace(seed = 2026) {this.engine.qualityBoundary();
    this.nearSignal='';
    this.clearActiveRacers();
    this.clearGarageAndShowcase();
    this.raceSeed = seed;this.engine.journal.start(seed,this.engine.pilot.log);
    this.raceTime = 0;
    this.countdownTimer = 3.4; // 3.. 2.. 1.. GO!
    this.lastCountdownBeep = 4;
    this.accumulator = 0;
    this.controller.resetCameraOffsets();
    this.controller.gameplayActive = true;

    // Build exact 12-slot roster: 2 representatives per faction, distinct skins!
    const rosterSlots: Array<{ factionIdx: number; skinIdx: number; accIdx: number; isPlayer: boolean }> = [];
    rosterSlots.push({
      factionIdx: this.selectedFactionIdx,
      skinIdx: this.selectedSkinIdx,
      accIdx: this.selectedAccessoryIdx,
      isPlayer: true,
    });

    // Second representative of player's faction gets a distinct skin + accessory
    rosterSlots.push({
      factionIdx: this.selectedFactionIdx,
      skinIdx: (this.selectedSkinIdx + 1) % 4,
      accIdx: ((seed + 2) % 7) + 1,
      isPlayer: false,
    });

    // Remaining 5 factions: 2 representatives each with distinct skins!
    for (let f = 0; f < 6; f++) {
      if (f === this.selectedFactionIdx) continue;
      const sA = (seed + f) % 4;
      const sB = (sA + 1 + (f % 2)) % 4;
      rosterSlots.push({ factionIdx: f, skinIdx: sA, accIdx: (f % 7) + 1, isPlayer: false });
      rosterSlots.push({ factionIdx: f, skinIdx: sB, accIdx: 0, isPlayer: false });
    }

    const gridOrder = START_GRID_ORDER.map(index => rosterSlots[index]);
    let botTemplateCursor = 0;
    for (const [slotIdx, slot] of START_SLOTS.entries()) {
      const entry = gridOrder[slotIdx];
      const tpl = BOT_TEMPLATES[botTemplateCursor % BOT_TEMPLATES.length];
      const callsign = entry.isPlayer ? 'PLAYER_01' : tpl.callsign;
      if (!entry.isPlayer) botTemplateCursor += 1;

      const state = this.physics.createRacerState(
        slotIdx,
        entry.isPlayer,
        callsign,
        entry.factionIdx,
        entry.skinIdx,
        entry.accIdx,
        slot.x,
        slot.z
      );
      this.racers.push(state);
      this.racerEntities.push(new RacerEntity(this.assets, state, this.engine.scene,()=>!this.engine.renderer.shadowMap.enabled));
      this.botBrains.push(entry.isPlayer ? null : new BotBrain(slotIdx, tpl.profile, seed));
    }

    this.playerTestBrain = new BotBrain(this.getPlayerState().index, 'AGGRESSIVE', seed + 999);

    const player = this.getPlayerState();
    this.engine.detail.cast(this.racerEntities.map(ent=>ent.root),false,this.racerEntities.find(e=>e.state.isPlayer)?.root);
    this.arcadeCam.snapStartingGrid();
    this.phase = 'COUNTDOWN';
    this.audio.playMusic('music_race');
    this.ui.showGameplayHUD(player.faction);
  }

  public startInspection() {
    this.clearActiveRacers();this.clearGarageAndShowcase();
    this.phase='INSPECTION';this.raceTime=this.accumulator=0;this.countdownTimer=0;
    this.controller.inspection=true;this.controller.gameplayActive=true;
    const r=this.physics.createRacerState(0,true,'INSPECTION',this.selectedFactionIdx,this.selectedSkinIdx,this.selectedAccessoryIdx,0,10.6);
    this.racers.push(r);this.racerEntities.push(new RacerEntity(this.assets,r,this.engine.scene,()=>!this.engine.renderer.shadowMap.enabled));
    this.engine.detail.cast([this.racerEntities[0].root]);this.ui.showInspection();
    this.desk=new InspectionDesk(this.engine.camera,this.canvas,attached=>{
      this.controller.clearInput();this.controller.gameplayActive=attached;this.accumulator=0;
    },n=>this.inspectSector(n),()=>this.enterTitle(),()=>this.refreshDesk(),()=>this.world.inspectionBounds(),this.world.root);
    this.inspectSector(1);this.audio.playMusic('music_race');
  }

  public inspectSector(id:number) {
    if(this.phase!=='INSPECTION'||!this.desk||!Number.isInteger(id)||id<1||id>9)return;
    const [x,z]=INSPECTION_DOCKS[id-1];const floor=sampleDeckHeightAt(x,z,this.desk.time);
    if(!floor.found)throw Error('Recette d’inspection sans plancher : '+id);
    if(this.desk.free){this.desk.dock(coursePoint(new THREE.Vector3(),x,floor.y+6,z),courseYaw(z));this.refreshDesk(z);return;}
    const r=this.getPlayerState();this.controller.clearInput();this.controller.resetCameraOffsets();this.accumulator=0;
    Object.assign(r,this.physics.createRacerState(0,true,'INSPECTION',this.selectedFactionIdx,this.selectedSkinIdx,this.selectedAccessoryIdx,x,z));
    r.y=floor.y;r.liveRank=0;r.checkpointIndex=CHECKPOINTS.filter(c=>c.zTrigger>=z).at(-1)?.index??0;
    r.progressMetric=r.checkpointIndex*2000+(18-z);
    for(const g of SORTING_PORTALS)if(g.z>z)r.usedPortals.add(g.id);
    for(const t of ECO_TOKENS)if(t.z>z)r.collectedTokens.add(t.id);
    this.particles.clear();this.racerEntities[0].syncVisuals(this.raceTime,1/60,0,this.desk.time);
    this.arcadeCam.snapBehindRacer(r);this.arcadeCam.updateGameplay(this.engine.camera,r,0,0,this.desk.time,false,1/60);
    this.refreshDesk();
  }

  private refreshDesk(focusZ?:number){
    const d=this.desk;if(!d)return;const r=this.getPlayerState(),c=this.engine.camera;
    this.ui.readInspection(d.hidden,d.free,d.stopped,d.speed,focusZ??(d.free?nearestCoursePoint(c.position.x,c.position.z).z:r.z),r.z,r.finished,d.topDown,c.position.y,d.extent);
    this.racerEntities[0].setPilotMarker(!d.hidden);
  }

  private updateInspection(dt:number,submit:boolean) {
    const d=this.desk!,r=this.getPlayerState(),c=this.engine.camera,step=PHYSICS_CONFIG.fixedDt;
    this.accumulator+=dt;
    while(this.accumulator>=step){
      this.accumulator-=step;if(!d.stopped)d.time+=step;
      if(!d.free && !r.finished){
        this.raceTime+=step;
        const input=this.controller.sampleInput(this.arcadeCam.currentYaw,step);
        const events=this.physics.stepInspection(r,input,d.time,step,d.stopped);
        this.handlePhysicsEvents(events,r);
      }
    }
    this.engine.surveyPlan=d.topDown?d.plan:null;
    if(d.free){d.fly(dt);this.particles.parkWake();}
    else{
      this.racerEntities[0].syncVisuals(this.raceTime,dt,0,d.time);
      this.arcadeCam.updateGameplay(c,r,this.controller.cameraYawOffset,this.controller.cameraPitchOffset,d.time,false,dt);
    }
    const p=d.free ? nearestCoursePoint(c.position.x,c.position.z):r;
    const speed=d.free||r.finished?0:Math.hypot(r.vx,r.vz);
    this.engine.updateSunTarget(p.x,d.free?Math.min(c.position.y,Math.max(r.y,7)):r.y,p.z);
    if(d.free)this.engine.surveyAtmosphere(this.world.inspectionBounds().distanceToPoint(c.position));
    else this.engine.restoreSurveyLens();
    this.world.update(d.time,d.stopped?0:dt,c.position,r.collectedTokens,p.z,d.free);
    this.particles.update(dt);if(!d.free&&!r.finished)this.particles.updateBoost(r,this.raceTime,dt);
    this.audio.updateSpeedWind(speed,!d.free&&r.onDownhill);
    this.engine.setDepthOfField(d.free?'off':'race',0,speed);this.refreshDesk(p.z);if(submit)this.engine.render();
  }

  public getPlayerState(): RacerPhysicsState {
    return this.racers.find((r) => r.isPlayer) ?? this.racers[0];
  }

  // =====================================================================
  // MAIN FRAME UPDATE (CALLED AT DISPLAY REFRESH RATE)
  // =====================================================================
  public updateFrame(rawDt: number, submit = true) {
    const dt = Math.min(0.05, Math.max(0.001, rawDt));
    const t0 = performance.now();

    // The printed paddock is opaque; don't spend a full race frame beneath it.
    if (this.phase === 'TITLE') return;
    if (this.phase === 'INSPECTION'){this.updateInspection(dt,submit);return;}

    if (this.phase === 'GARAGE') {
      this.raceTime += dt;
      if (!this.garageDragging) this.garageOrbitYaw += dt * .29;
      if (this.garageGroup) this.garageGroup.rotation.y = this.garageOrbitYaw;
      const fac = FACTIONS[this.selectedFactionIdx];
      const portrait = innerWidth <= 630 && innerHeight >= 500;
      const lookY = .28 + fac.heightMeters * .50;
      const dist = (2.0 + fac.heightMeters * 1.65) * (portrait ? 2.12 : 1);
      const ct = this.engine.camera;
      if (portrait) ct.setViewOffset(innerWidth,innerHeight,0,innerHeight*.235,innerWidth,innerHeight);
      else if (ct.view?.enabled) ct.clearViewOffset();
      ct.position.set(0, lookY + dist * .19, 6 + dist);
      ct.lookAt(0, lookY, 6);
      if(submit)this.engine.render();
      return;
    }

    if (this.phase === 'SHOWCASE') {
      this.world.update(this.raceTime, 0, this.engine.camera.position);
      if(submit)this.engine.render();
      return;
    }

    if (this.phase === 'PAUSED' || this.phase === 'RESULTS') {
      if(submit)this.engine.renderStill(this.phase);
      return;
    }

    // COUNTDOWN or ACTIVE RACING
    const player = this.getPlayerState();
    let countdownLabel: string | null = null;

    if (this.phase === 'COUNTDOWN') {
      this.countdownTimer -= dt;
      const ceilSec = Math.ceil(this.countdownTimer);
      if (ceilSec >= 1 && ceilSec <= 3) {
        countdownLabel = String(ceilSec);
        if (ceilSec < this.lastCountdownBeep) {
          this.lastCountdownBeep = ceilSec;
          this.audio.playSfx('countdown_beep', 0.85);
        }
      } else if (this.countdownTimer <= 0.4) {
        countdownLabel = 'GO !';
        if (this.lastCountdownBeep > 0) {
          this.lastCountdownBeep = 0;
          this.audio.playSfx('countdown_go', 0.95);
        }
      }
      if (this.countdownTimer <= 0) {
        this.phase = 'RACING';
        countdownLabel = null;
        this.ui.showToast('TRI OR DIE — C’EST PARTI !', 'Franchissez les bons portiques CITEO pour activer le Super Boost !', false, 2.5);
      }
    }

    const canMove = this.phase === 'RACING';
    this.accumulator += dt;
    const fixedDt = PHYSICS_CONFIG.fixedDt;

    while (this.accumulator >= fixedDt) {
      this.accumulator -= fixedDt;
      if (canMove) {
        this.raceTime += fixedDt;
      }

      const inputs: RacerInput[] = this.racers.map((r, idx) => {
        if (r.isPlayer) {
          if (this.autoPilotPlayer && this.playerTestBrain) {
            return this.playerTestBrain.computeInput(r, this.racers, this.raceTime, fixedDt, this.physics);
          }
          return this.controller.sampleInput(this.arcadeCam.currentYaw, fixedDt);
        }
        return this.botBrains[idx]!.computeInput(r, this.racers, this.raceTime, fixedDt, this.physics);
      });

      const events = this.physics.step(this.racers, inputs, this.raceTime, fixedDt, canMove);
      this.handlePhysicsEvents(events, player);
    }

    // The starting-grid camera emphasizes the selected can cosmetically.
    const gridCue = this.phase === 'COUNTDOWN'
      ? THREE.MathUtils.smoothstep(this.countdownTimer, 0.8, 1.55)
      : 0;
    for (const ent of this.racerEntities) {
      ent.syncVisuals(this.raceTime, dt, gridCue);
    }

    const isPreStart = this.phase === 'COUNTDOWN' && this.countdownTimer > 1.3;
    this.arcadeCam.reduced=this.engine.reducedMotion;
    this.arcadeCam.updateGameplay(
      this.engine.camera,
      player,
      this.controller.cameraYawOffset,
      this.controller.cameraPitchOffset,
      this.phase === 'COUNTDOWN' ? 3.4 - this.countdownTimer : this.raceTime,
      isPreStart,
      dt
    );

    // Machine poses use absolute race time. Do not rebuild an unseen presentation;
    // input, fixed ticks, camera damping, particle state, audio and HUD still run.
    if(submit){this.engine.updateSunTarget(player.x, player.y, player.z);
    this.world.approachSpeed=this.engine.approachSpeed=Math.hypot(player.vx,player.vz);
    this.world.distantTrim=this.engine.quality==='PERFORMANCE'||this.engine.pilot.trim;
    this.world.update(this.raceTime, canMove ? dt : 0, this.engine.camera.position, player.collectedTokens, player.z,false,this.phase==='COUNTDOWN'?3.4-this.countdownTimer:this.raceTime+3.4);}
    this.particles.update(dt);
    this.particles.updateBoost(player, this.raceTime, dt);

    const playerSpd = Math.hypot(player.vx, player.vz);
    const lens=this.engine.slipstream;
    this.engine.camera.updateMatrixWorld(true);
    coursePoint(this.flowAim,player.x+player.vx*.47,player.y+1.15+(player.grounded?0:player.vy*.12),player.z+Math.min(-6,player.vz*.8)).project(this.engine.camera);
    lens.target.set(THREE.MathUtils.clamp(.5+.5*this.flowAim.x,.28,.72),THREE.MathUtils.clamp(.5+.5*this.flowAim.y,.38,.67));
    const power=canMove&&!player.finished?Math.max(player.dashTimer>0?.86:0,player.boostTimer>0?1:0,player.onDownhill?THREE.MathUtils.smoothstep(playerSpd,15,28)*.58:0):0;
    lens.strength=THREE.MathUtils.damp(lens.strength,power,power>lens.strength?32:7.3,dt);lens.time=this.raceTime;
    this.engine.setDepthOfField('race', gridCue, playerSpd);
    // Use the next working throat: the specification is grouped by family,
    // not sorted in race order. Don't let a distant press mask a near warning.
    let near:typeof WORKS[number]|undefined;
    if(canMove)for(const m of WORKS){const ahead=player.z-m.z;
      if(ahead<19&&ahead>-.8&&player.y+2>m.y&&player.y<m.y+3.4&&(!near||m.z>near.z))near=m;}
    const signal=near&&workPose(near,this.raceTime).warn?near.id:'';
    if(signal&&signal!==this.nearSignal)this.audio.workSignal(near!.kind==='press');
    if(this.nearSignal&&near?.id===this.nearSignal&&!signal&&canMove){const dist=Math.hypot(player.z-near.z,player.x-near.x);if(dist<15)this.audio.toolStroke(near.kind==='press',1-dist/17);}
    this.nearSignal=signal;
    this.audio.updateSpeedWind(canMove ? playerSpd : 0, player.onDownhill);
    this.ui.updateHUD(this.racers, player, this.raceTime, canMove && this.raceTime<.38?'GO !':countdownLabel);

    // Transition to Official Results 1.8s after Player finishes (unfinished bots never block ending! Section 22!)
    if (player.finished && this.raceTime - player.finishTime >= 1.75) {
      this.phase = 'RESULTS';
      this.controller.gameplayActive = false;
      this.audio.updateSpeedWind(0, false);
      this.ui.showResultsScreen(this.racers, player);
    }

    const cpuEnd = performance.now();
    if(submit)this.engine.render();
    const frameEnd = performance.now();

    if (this.cpuStepMs.length < 600) {
      this.cpuStepMs.push(cpuEnd - t0);
      this.frameTimesMs.push(frameEnd - t0);
    }
  }

  private handlePhysicsEvents(events: PhysicsEvent[], player: RacerPhysicsState) {
    for (const ev of events) {
      const r = this.racers[ev.racerIndex];
      const distToPlayer = Math.hypot(ev.x - player.x, ev.z - player.z);
      const audible = ev.racerIndex === player.index || distToPlayer < 16;

      switch (ev.kind) {
        case 'JUMP':
          if (ev.racerIndex === player.index) {
            this.audio.playSfx('jump', 0.68);
            this.particles.spawnBurst(ev.x, ev.y, ev.z, 0xebece6, 6, 3.8);
          }
          break;
        case 'LAND':
          if (ev.racerIndex === player.index) {
            this.audio.playSfx('land', 0.55);if(this.phase==='RACING')this.arcadeCam.touchDown();
          }
          break;
        case 'DASH':
          if(r.isPlayer&&this.phase==='RACING'){this.arcadeCam.ignite(.83);this.audio.propulsion(false);}
          if (audible) {
            this.audio.playSfx('dash', ev.racerIndex === player.index ? 0.82 : 0.28);
            this.particles.spawnBurst(ev.x, ev.y + 0.4, ev.z, 0xf4ff00, 10, 6.5);
          }
          break;
        case 'BOOST_PAD':
          if (audible) {
            if (ev.racerIndex === player.index) this.audio.playSfx('boost_pad', 0.80);
            this.particles.spawnShockRing(ev.x, ev.y, ev.z, 0xf4ff00, 3.4);
          }
          break;
        case 'TOKEN':
          if (ev.racerIndex === player.index) {
            this.audio.playSfx('ui_click', 0.65, 1.35);
            this.particles.spawnBurst(ev.x, ev.y, ev.z, 0x00b878, 10, 5.0);
          }
          break;
        case 'OPTIMAL_SORT':
        case 'OPTIQUE_SORT':
          this.particles.spawnShockRing(ev.x, ev.y, ev.z, 0x00b878, 4.5);
          this.particles.spawnBurst(ev.x, ev.y + 1.0, ev.z, 0xf4ff00, 16, 8.0);
          if (ev.racerIndex === player.index) {
            this.audio.playSfx('sort_success', 0.78);if(this.phase==='RACING'){this.arcadeCam.ignite(1.18);this.audio.propulsion(true);}
            if(this.phase==='RACING')this.ui.confirmSort(this.raceTime);
          }
          break;
        case 'WRONG_SORT':
          if (ev.racerIndex === player.index) {
            this.audio.playSfx('sort_wrong', 0.85);
            if (ev.message) this.ui.showToast(ev.message, ev.subMessage ?? '', true, 3.2);
          }
          break;
        case 'CHECKPOINT':
          if (ev.racerIndex === player.index) {
            this.audio.playSfx('checkpoint', 0.72);
            if (ev.message) this.ui.showToast(ev.message, '', false, 1.6);
          }
          break;
        case 'RESPAWN':
          if (ev.racerIndex === player.index) {
            this.engine.slipstream.strength=0;this.arcadeCam.snapBehindRacer(r);this.audio.playSfx('respawn', 0.8);
            this.ui.showToast('RETOUR AU CHECKPOINT', '', true, 1.6);
          }
          break;
        case 'OBSTACLE_HIT':
        case 'RACER_BUMP':
          if (audible) {
            const vol = ev.racerIndex === player.index ? 0.85 : Math.max(0.15, 0.5 * (1 - distToPlayer / 18));
            this.audio.playSfx(r.faction.materialSfx, vol, 0.92 + Math.random() * 0.16);
            this.particles.spawnBurst(ev.x, ev.y + 0.5, ev.z, r.faction.colorInt, 8, 5.5);
            if (ev.racerIndex === player.index) {
              if(ev.kind==='OBSTACLE_HIT'&&this.phase==='RACING')this.arcadeCam.triggerImpactShake(.13,.14);
            }
          }
          break;
        case 'FINISH':
          if (ev.racerIndex === player.index) {
            this.world.signalDispatch(this.raceTime);
            this.audio.dispatchBell();this.audio.playSfx('finish_fanfare', 0.64);
            this.ui.showToast('LIGNE D’ARRIVÉE FRANCHIE !', '', false, 2.0);
          }
          break;
      }
    }
  }

  // =====================================================================
  // REAL-ENGINE PRESENTATION STAGE HELPERS (SECTION 45 DELIVERABLES!)
  // =====================================================================
  public stageHeroRoster6() {
    this.clearActiveRacers();
    this.clearGarageAndShowcase();
    this.phase = 'SHOWCASE';
    this.engine.setDepthOfField('off');
    document.getElementById('ui-layer')!.innerHTML = '';

    const grp = new THREE.Group();
    const xs = [-2.95, -1.85, -0.78, 0.35, 1.48, 2.75];
    FACTIONS.forEach((f, idx) => {
      const built = buildCharacterVisual(this.assets, f, 0, 0);
      built.animPivot.rotation.y = Math.PI + (idx - 2.5) * -0.08;
      built.root.position.set(xs[idx], 0, 4.0);
      grp.add(built.root);
    });
    this.showcaseGroup = grp;
    this.engine.scene.add(grp);

    this.engine.camera.fov = 42;
    this.engine.camera.updateProjectionMatrix();
    this.engine.camera.position.set(0, 1.38, 10.6);
    this.engine.camera.lookAt(0, 1.46, 3.5);
    this.engine.updateSunTarget(0, 1, 2);
    this.world.update(2.4, 0, this.engine.camera.position);
    this.engine.render();
  }

  public stageSkinShowcase24() {
    this.clearActiveRacers();
    this.clearGarageAndShowcase();
    this.phase = 'SHOWCASE';
    this.engine.setDepthOfField('off');
    document.getElementById('ui-layer')!.innerHTML = '';

    const grp = new THREE.Group();
    // 6 columns (factions) x 4 tiered rows (all 24 official skins + signature accessories on front row!)
    const colXs = [-4.2, -2.55, -0.92, 0.72, 2.35, 4.15];
    for (let s = 0; s < 4; s++) {
      const z = 5.6 - s * 1.95;
      const yStep = s * 0.58;
      // Tiered concrete riser beam
      const riser = new THREE.Mesh(
        new THREE.BoxGeometry(10.8, 0.58, 1.85),
        new THREE.MeshStandardMaterial({ color: s % 2 === 0 ? 0x1a1e24 : 0x262b33, roughness: 0.45 })
      );
      riser.position.set(0, yStep - 0.29, z);
      riser.receiveShadow = true;
      if (s > 0) grp.add(riser);

      FACTIONS.forEach((f, fIdx) => {
        const accIdx = s === 0 ? ((fIdx % 7) + 1) : 0;
        const built = buildCharacterVisual(this.assets, f, s, accIdx);
        built.animPivot.rotation.y = Math.PI;
        built.root.position.set(colXs[fIdx], yStep, z);
        grp.add(built.root);
      });
    }
    this.showcaseGroup = grp;
    this.engine.scene.add(grp);

    this.engine.camera.fov = 42;
    this.engine.camera.updateProjectionMatrix();
    this.engine.camera.position.set(0, 3.85, 13.8);
    this.engine.camera.lookAt(0, 1.55, 2.6);
    this.engine.updateSunTarget(0, 2, 2);
    this.world.update(1.2, 0, this.engine.camera.position);
    this.engine.render();
  }

  public fastForwardSimulation(targetSeconds: number) {
    if(this.phase!=='RACING'&&this.phase!=='COUNTDOWN')return;
    const step = PHYSICS_CONFIG.fixedDt;
    this.phase = 'RACING';
    this.countdownTimer = 0;
    this.autoPilotPlayer = true;
    const player = this.getPlayerState();

    while (this.raceTime < targetSeconds && !player.finished) {
      this.raceTime += step;
      const inputs = this.racers.map((r, idx) => {
        if (r.isPlayer) return this.playerTestBrain!.computeInput(r, this.racers, this.raceTime, step, this.physics);
        return this.botBrains[idx]!.computeInput(r, this.racers, this.raceTime, step, this.physics);
      });
      this.physics.step(this.racers, inputs, this.raceTime, step, true);
    }

    this.autoPilotPlayer = false;
    for (const ent of this.racerEntities) {
      ent.syncVisuals(this.raceTime, step);
    }
    this.arcadeCam.snapBehindRacer(player);
    this.arcadeCam.updateGameplay(this.engine.camera, player, 0, 0, this.raceTime, false, 0.1);
    this.engine.updateSunTarget(player.x, player.y, player.z);
    this.world.update(this.raceTime, 0.016, this.engine.camera.position, player.collectedTokens, player.z);
    this.ui.updateHUD(this.racers, player, this.raceTime, null);
    this.engine.setDepthOfField('race', 0, Math.hypot(player.vx, player.vz));
    this.engine.render();
  }
}
