import type { DriveKey } from './shiftWorks';
export interface DeckSegment {
  id: string;
  section: number;
  xCenter: number;
  /** Optional downstream centre of a skew transfer. Width is measured across station. */
  xEnd?: number;
  width: number;
  zStart: number;   // More positive Z (upstream)
  zEnd: number;     // More negative Z (downstream toward finish)
  yStart: number;
  yEnd: number;
  surface: 'concrete' | 'start_ramp' | 'start_grid' | 'conveyor_fwd' | 'conveyor_rev' | 'downhill' | 'finish';
  driveKey?: DriveKey;
  crossDrive?: 'index' | 'weigh';
  /** Solid side cheeks between a raised transfer and its neighbouring floor. */
  cheekFoot?: [number,number];
  conveyorVelZ?: number;
  conveyorVelX?: number;
  hasLeftRail?: boolean;
  hasRightRail?: boolean;
  isDownhill?: boolean;
}

export function deckCenterAt(d: DeckSegment, z: number): number {
  if (d.xEnd === undefined) return d.xCenter;
  const u = Math.min(1, Math.max(0, (d.zStart-z)/(d.zStart-d.zEnd)));
  return d.xCenter + u*(d.xEnd-d.xCenter);
}

export interface MovingPlatformSpec {
  id: string;
  xBase: number;
  yBase: number;
  zStart: number;
  zEnd: number;
  width: number;
  moveAxis: 'x' | 'y';
  amplitude: number;
  freq: number;
  phase: number;
}

export interface StaticBarrierSpec {
  id: string;
  x: number;
  yBase: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  rotY?: number;
  style: 'hazard' | 'emerald' | 'concrete' | 'divider';
}

export interface SweeperSpec {
  id: string;
  x: number;
  yBase: number;
  z: number;
  armRadius: number;
  angularVel: number;
  scale?: number;
}

export interface PusherBlockSpec {
  cargo?: 'CARDBOARD';
  id: string;
  xBase: number;
  yBase: number;
  z: number;
  width: number;
  height: number;
  depth: number;
  amplitudeX: number;
  freq: number;
  phase: number;
}

export interface RollerObstacleSpec {
  id: string;
  x: number;
  yCenter: number;
  z: number;
  width: number;
  radius: number;
  spinSpeed: number;
}

export interface RobotArmObstacleSpec {
  id: string;
  xBase: number;
  yBase: number;
  zBase: number;
  facingYaw: number;
  sweepAmpYaw: number;
  freq: number;
  phase: number;
  reachRadius: number;
  cycle?: 'rake' | 'lift';
  decorativeOnly?: boolean;
}

export interface FanObstacleSpec {
  id: string;
  x: number;
  yBase: number;
  z: number;
  rotY: number;
  spinSpeed: number;
  windForceX: number;
  windForceZ: number;
  windRange: number;
}

export interface BoostPadSpec {
  id: string;
  x: number;
  y: number;
  z: number;
  width: number;
  length: number;
  slopePitchRad?: number;
  contactOnly?: boolean;
}

export interface SortingPortalSpec {
  id: string;
  x: number;
  yBase: number;
  z: number;
  width: number;
  height: number;
  kind: 'BAC_JAUNE' | 'REEMPLOI' | 'OPTIQUE';
  label: string;
}

export interface EcoTokenSpec {
  id: string;
  x: number;
  y: number;
  z: number;
}

export interface CheckpointSpec {
  index: number;
  name: string;
  zTrigger: number;
  respawnX: number;
  respawnY: number;
  respawnZ: number;
}

export interface SectionBannerInfo {
  id: number;
  name: string;
  subtitle: string;
  zStart: number;
  zEnd: number;
}

export const COURSE_SECTIONS: SectionBannerInfo[] = [
  { id: 1, name: 'GRILLE DE DÉPART', subtitle: 'TRI OR DIE · ARÈNE 01', zStart: 19, zEnd: -36 },
  { id: 2, name: 'CHICANES MÉCANIQUES', subtitle: 'CELLULES DE COMPRESSION', zStart: -36, zEnd: -158 },
  { id: 3, name: 'CONVOYEURS CROISÉS', subtitle: 'CONTREFLUX ET PASSERELLE EXPRESS', zStart: -158, zEnd: -296 },
  { id: 4, name: 'GALERIES DE LEVAGE', subtitle: 'PONTS MOBILES ET VOIES LATÉRALES', zStart: -296, zEnd: -434 },
  { id: 5, name: 'USINE DE TRI ROBOTISÉE', subtitle: 'PORTIQUES CITEO 3R', zStart: -434, zEnd: -604 },
  { id: 6, name: 'VIRAGES DU COMPACTEUR', subtitle: 'CROISEMENTS À ROULEAUX', zStart: -604, zEnd: -796 },
  { id: 7, name: 'ASCENSION MÉCANIQUE', subtitle: 'ESCALADE +32 MÈTRES', zStart: -796, zEnd: -964 },
  { id: 8, name: 'LA DESCENTE ÉCRASANTE', subtitle: 'PLONGÉE HAUTE VITESSE', zStart: -964, zEnd: -1156 },
  { id: 9, name: 'SPRINT FINAL & ARRIVÉE', subtitle: 'QUALIFICATION FINALE', zStart: -1156, zEnd: -1385 },
];

export const START_Z = 12.0;
export const START_ARCH_Z = -6.65;
export const START_HALF_WIDTH = 7.8;
export const START_GRID_ORDER = [4, 2, 6, 0, 7, 8, 10, 1, 3, 5, 9, 11] as const;
export const START_SLOTS = [
  ...[-3.99, -2.66, -1.33, 0, 1.33, 2.66, 3.99].map(x => ({ x, z: 10.6 })),
  ...[-5.68, -3.42, -1.14, 1.16, 3.35].map(x => ({ x, z: 6.5 })),
];
export const FINISH_Z = -1335.0;

function deck(id: string, section: number, zStart: number, zEnd: number, xCenter: number,
  width: number, yStart: number, yEnd: number, drive = 0, rails = 'LR',
  downhill = false, transverse = 0): DeckSegment {
  const surface = drive < 0 || transverse !== 0 ? 'conveyor_fwd' : drive > 0 ? 'conveyor_rev' :
    downhill ? 'downhill' : 'concrete';
  return {
    id, section, xCenter, width, zStart, zEnd, yStart, yEnd, surface,
    conveyorVelZ: drive, conveyorVelX: transverse,
    hasLeftRail: rails.includes('L'), hasRightRail: rails.includes('R'), isDownhill: downhill,
  };
}

export const DECK_SEGMENTS: DeckSegment[] = [
  { id: 's1_start', section: 1, xCenter: 0, width: 2 * START_HALF_WIDTH, zStart: 19, zEnd: -10, yStart: 0, yEnd: 0, surface: 'start_grid', hasLeftRail: true, hasRightRail: true },
  { id: 's1_ascent', section: 1, xCenter: 0, width: 2 * START_HALF_WIDTH, zStart: -10, zEnd: -23, yStart: 0, yEnd: 3.0, surface: 'start_ramp', hasLeftRail: true, hasRightRail: true },
  { id: 's1_land', section: 1, xCenter: 0, width: 22, zStart: -23, zEnd: -36, yStart: 3.0, yEnd: 3.0, surface: 'concrete', hasLeftRail: true, hasRightRail: true },
  // S-bend through two compact machinery cells and the first transverse transfer.
  deck('s2_drop', 2, -36, -56, 0, 15, 3, 0),
  deck('s2_machine_run', 2, -56, -102, -0.8, 13.8, 0, 0),
  deck('s2_cross_load', 2, -102, -122, 0, 14, 0, 0, 0, 'LR', false, 2.8),
  deck('s2_roller_rise', 2, -122, -144, 1.2, 13.8, 0, 2),
  deck('s2_split_apron', 2, -144, -162, 0, 17.4, 2, 2),

  // Opposing roller cassettes around a raised express bridge, joined at the blue transfer.
  deck('s3_conv_L', 3, -162, -250, -5.5, 5.9, 2, 2, -3.25, 'L'),
  deck('s3_conv_R', 3, -162, -203, 5.5, 6.2, 2, 2, -1.5, 'R'),
  deck('s3_conv_R_reverse', 3, -208, -250, 5.5, 6.2, 2, 2, 1.75, 'R'),
  {...deck('s3_transfer', 3, -202.9, -208.1, 2.4, 12.3, 2, 2, 0, 'R', false, -2.9),crossDrive:'index'},
  deck('s3_short_launch', 3, -162, -186, 0, 4.6, 2, 3.2, -3.6, ''),
  deck('s3_short_span', 3, -190, -224, 0, 4.6, 3.48, 3.65, -4.8, ''),
  deck('s3_short_return',3,-228,-240.2,0,4.6,3.4,3.04,-4.4,''),
  // Recessed return under the express. An indexer can throw a bad landing
  // into this slower trough. Its incline starts AFTER the upper belt ends.
  deck('s3_recette',3,-208.1,-240.2,0,5.78,-2.61,-2.16,-1.25,''),
  deck('s3_recette_sortie',3,-240.2,-251.8,0,5.82,-2.16,2.20,-1.98,''),
  deck('s3_lower_feed', 3, -250, -270, 0, 17.4, 2, 4),
  deck('s3_gate_deck', 3, -270, -298, 0, 19, 4, 4),

  // Two uninterrupted lower galleries and a faster lift/bridge connection above the void.
  ...[-4.9, 4.9].flatMap((x, index) => [
    deck(`s4_gallery_${index}`, 4, -298, -337, x, 5.8, 4, 4.6, index ? -1.5 : -2, index ? 'R' : 'L'),
    deck(`s4_gallery_rise_${index}`, 4, -337, -382, x, 5.8, 4.6, 6.5, index?0:-1.8, index ? 'R' : 'L'),
    deck(`s4_gallery_out_${index}`, 4, -382, -405, x, 6.1, 6.5, 6.6, -2.1, index ? 'R' : 'L'),
  ]),
  deck('s4_short_in', 4, -298, -321, 0, 4.5, 4, 5.1, -3.5, ''),
  deck('s4_short_bridge', 4, -354, -375, 0, 4.6, 5.8, 6.4, -4.4, ''),
  deck('s4_short_catch',4,-378.7,-385,0,4.65,5.87,6.48,-2.4,''),
  deck('s4_short_out', 4, -385, -407, 0, 4.6, 6.48, 6.6, -4.2, ''),
  {...deck('s4_belt_calage',4,-338,-370,4.9,4.1,4.696,6.047,-1.15,''),driveKey:'gallery'},
  deck('s4_factory_dock', 4, -405, -434, 0, 20.4, 6.6, 7),

  // Robotic sorting hall. Outer infeed belts rise to the two protected faction routes.
  deck('s5_hall_in', 5, -434, -516, 0, 20.8, 7, 7),
  deck('s5_belt_C', 5, -439, -522, 0, 4.8, 7.07, 7.07, -3.2, ''),
  deck('s5_hall_gates', 5, -516, -559.4, 0, 26, 7, 7),
  ...[-8.5, 8.5].map((x, index) => deck(`s5_belt_feed_${index}`, 5, -516, -545, x, 4.9, 7.05, 7.26, -2.25, '')),
  // The partitions release before the forks. Fast left stamping tables,
  // a lower recovery tray beneath the expansion joint, and a continuous
  // right infeed into the transverse weigh table. All meet BEFORE CP4.
  {...deck('s5_table_appel',5,-559.4,-571.3,-8.32,8.58,7,8.64,-4.8,'L'),xEnd:-6.52},
  {...deck('s5_recuperation',5,-571.3,-575.4,-6.52,8.1,7.13,7.06,1.55,'L'),xEnd:-6.35},
  {...deck('s5_rouleau_recue',5,-575.4,-579.3,-6.35,7.62,7.06,8.47,-2.55,'L'),xEnd:-6.12},
  {...deck('s5_table_recue',5,-579.3,-586.5,-6.12,7.1,8.47,8.4,-5.6,'L'),xEnd:-5.42},
  {...deck('s5_table_sortie',5,-586.5,-590.8,-5.42,6.6,8.4,8.12,-3.65,'L'),xEnd:-4.64},
  {...deck('s5_alimenteur',5,-559.4,-568.8,0,7.7,7,7.39,-2.9,''),xEnd:.24},
  {...deck('s5_degroupage',5,-559.4,-568.8,8.2,9.3,7,7.39,-1.85,'R'),xEnd:7.35},
  {...deck('s5_retour_pesee',5,-568.8,-578.6,4.29,15.7,7.39,7.39,0,'R',false,-3.45),crossDrive:'weigh'},
  {...deck('s5_aval_pesee',5,-578.6,-590.8,4.36,14.04,7.39,8.12,-2.8,'R'),xEnd:2.05},
  deck('s5_exit_ramp', 5, -590.8, -604, 0, 16, 8.12, 9),

  // Compactor across the core of the plant. The two counterflow intersections pull sideways.
  deck('s6_approach', 6, -604, -640, 0.9, 14.3, 9, 9.5),
  deck('s6_cross_A', 6, -640, -652, 0.9, 14.3, 9.5, 9.7, 0, 'LR', false, -3.6),
  deck('s6_collar', 6, -652, -674, 2.3, 13.5, 9.7, 10),
  // A receiving shoulder BEFORE the press, not a last-second turn at its lip.
  deck('s6_register', 6, -674, -689, .275, 17.55, 10, 10.2),
  // The press bolster splits at the inspection well. The broad right bed
  // retains the original tangent; the narrow left return dips 1.4 m and is
  // powered back onto the common apron. Navigation reads these same decks.
  deck('s6_pit_apron', 6, -689, -694, 0, 17, 10.2, 10.2 + 5/90),
  // The striped M6 feeder starts within reach on the collar, slews left
  // across the wider register, and carries stock all the way to the well.
  deck('s6_belt_pick', 6, -663, -674, -2.35, 3.4, 9.90, 10.055, -4.6, ''),
  {...deck('s6_belt_divert', 6, -674, -688, -2.35, 3.4, 10.055, 10.24, -4.6, '', false, -1.46), xEnd:-6.8},
  deck('s6_belt_nose', 6, -688, -694, -6.8, 3.4, 10.24, 10.31, -4.6, ''),
  deck('s6_transfer_pit', 6, -694, -710.8, 2.05, 12.9, 10.2 + 5/90, 10.2 + 21.8/90, 0, 'R'),
  deck('s6_return_in', 6, -694, -700, -6.8, 3.4, 10.2 + 5/90, 8.96, -4.0, 'L'),
  deck('s6_return_drum', 6, -700, -704.8, -6.8, 3.4, 8.96, 8.96, -5.4, 'L'),
  deck('s6_return_out', 6, -704.8, -710.8, -6.8, 3.4, 8.96, 10.2 + 21.8/90, -4.4, 'L'),
  deck('s6_pit_merge', 6, -710.8, -716, 0, 17, 10.2 + 21.8/90, 10.5),
  deck('s6_cross_B', 6, -716, -729, -1.3, 14.5, 10.5, 10.6, 0, 'LR', false, 4.0),
  deck('s6_outfeed_in',6,-729,-749.1,-1.3,13.5,10.6,10.82333),
  // A genuine discharge pocket: the right counterweight can knock a racer
  // off the upper tangent. The dipped salvage rail returns without a reset.
  deck('s6_outfeed',6,-749.1,-759.6,-1.3,13.5,10.82333,10.94,0,'L'),
  deck('s6_outfeed_out',6,-759.6,-765,-1.3,13.5,10.94,11),
  {...deck('s6_recette',6,-749.1,-766.6,7.12,3.53,9.37,11,-1.9,'R'),xEnd:6.77},
  deck('s6_service_dock', 6, -765, -796, 0, 15.8, 11, 11),

  // Wrapped ascent around the silos, then a terraced exchange and steep final hoist ramp.
  ...[-4.6, 4.6].map((x, index) => deck(`s7_hoist_lower_${index}`, 7, -796, -844, x, 6.3, 11, 18, index ? -3.3 : -3.8, index ? 'R' : 'L')),
  deck('s7_short_lift_in', 7, -796, -817, 0, 3.7, 11, 14.45, -4.5, ''),
  deck('s7_short_lift_out', 7, -821, -844, 0, 3.7, 14.65, 18, -4.5, ''),
  deck('s7_terrace', 7, -844, -859, 0, 16, 18, 18),
  ...[-1,1].map(s => deck(`s7_terrace_wing_${s}`, 7, -859, -867, s*4.92, 6.16, 18, 18, 0, s<0?'L':'R')),
  // Independent centre chain hung between the existing lower stair conveyors.
  // A free-flight expansion joint; misses may recover on a flanking line.
  deck('s7_crown_pickup', 7, -859, -879, 0, 3.6, 18, 24.4, -5.4, ''),
  deck('s7_crown_lip', 7, -879, -892, 0, 3.6, 24.4, 27.6, -5.6, ''),
  deck('s7_crown_catch', 7, -895.4, -916, 0, 4.05, 27.55, 25, -5.7, ''),
  deck('s7_stairs_left', 7, -867, -916, -4.8, 5.4, 18, 25, -3.9, 'L'),
  deck('s7_stairs_right', 7, -867, -916, 4.8, 5.4, 18, 25, -2.4, 'R'),
  deck('s7_upper_exchange', 7, -916, -931, 0, 15.9, 25, 25),
  deck('s7_hoist_ramp', 7, -931, -950, -0.8, 13.2, 25, 32, -3.5),
  deck('s7_summit', 7, -950, -964, 0, 16.4, 32, 32),

  // Technical downhill: two banks, an overhead transfer, and an alternating chute.
  deck('s8_crest', 8, -964, -983, 0, 16.4, 32, 29.8, 0, 'LR', true),
  deck('s8_bank_L', 8, -983, -1044, -4.5, 6.8, 29.8, 18.1, 0, 'L', true),
  deck('s8_bank_R', 8, -983, -1044, 4.5, 6.8, 29.8, 18.1, -2.2, 'R', true),
  deck('s8_short_drop', 8, -987, -1008, 0, 3.8, 29.12, 25.0, -4.0, '', true),
  deck('s8_short_land', 8, -1012, -1046, 0, 3.8, 23.85, 17.6, -4.0, '', true),
  deck('s8_exchange', 8, -1044, -1074, 0, 16.3, 18.1, 12.35, 0, 'LR', true),
  deck('s8_sluice', 8, -1074, -1118, 1.3, 14.1, 12.35, 3.85, 0, 'LR', true),
  // A grade-separated scissor. Wide marshalling deck above; powered parcel
  // feed below. Both are supported at CP7 and merge before the old Q9 express.
  deck('s8_runoff', 8, -1118, -1139, 2.62, 10.8, 3.85, 2.12, 0, 'R', true),
  deck('s8_mail_pickup', 8, -1118, -1126.4, -5.43, 4.75, 3.85, .41, -3.4, 'L', true),
  deck('s8_mail_in', 8, -1126.4, -1139, -5.43, 4.75, .41, -4.75, -3.4, 'LR', true),
  {...deck('s8_dispatch_bridge', 8, -1139, -1160, 2.62, 10.8, 2.12, 2, 0, 'LR'), xEnd:-2.62},
  // A narrow powered dispatch tongue runs diagonally across the TOP apron only.
  // Miss the tongue and keep the continuous slower deck, not an abyss.
  {...deck('s8_belt_aiguillage',8,-1142.2,-1159.2,-0.55,2.84,2.17,2.073,-4.35,''),xEnd:-4.62},
  {...deck('s8_mail_cross', 8, -1139, -1160, -5.43, 4.75, -4.75, -4.75, -3.4, 'LR'), xEnd:5.43},
  deck('s9_dispatch_out', 9, -1160, -1181, -2.62, 10.8, 2, 2, 0, 'L'),
  deck('s9_mail_out', 9, -1160, -1172.6, 5.43, 4.75, -4.75, -.7, -4.8, 'LR'),
  deck('s9_mail_release', 9, -1172.6, -1181, 5.43, 4.75, -.7, 2, -4.8, 'R'),

  // Sprint through alternative production lines and the original finish gates.
  deck('s9_entry', 9, -1181, -1188, 0, 17, 2, 2),
  deck('s9_side_L', 9, -1188, -1248, -5.35, 6.1, 2, 2, -1.1, 'L'),
  deck('s9_side_R', 9, -1188, -1248, 5.35, 6.1, 2, 2, -1.1, 'R'),
  deck('s9_short_C', 9, -1192.2, -1243.8, 0, 4.2, 2.55, 2.55, -4.6, ''),
  deck('s9_rise',9,-1248,-1290.2,0,20.6,2,2+42.2/36),
  ...([-1,1] as const).map(k=>deck(`s9_aile_${k}`,9,-1290.2,-1320,k*6.27,8.06,2+42.2/36,4,0,k<0?'L':'R')),
  ...([-1,1] as const).map(k=>({...deck(`s9_belt_courrier_${k}`,9,-1291,-1319,k*5.1,3.65,3.26,4.038,-3.7,''),driveKey:k<0?'port' as const:'starboard' as const})),
  // Raised acceleration bridge inside the two reversing mail belts. A short
  // or missed jump spills onto the common apron; no hole in the finish gate.
  {...deck('s9_belt_pointe',9,-1290.2,-1305.7,0,4.6,3.19,5.12,-6.4,''),cheekFoot:[3,3.40]},
  deck('s9_sous_ligne',9,-1305.7,-1310.1,0,4.64,3.41,3.46,1.6,''),
  {...deck('s9_nez_recue',9,-1310.1,-1313.8,0,4.64,3.46,5.16,-2.3,''),cheekFoot:[3.27,3.59]},
  {...deck('s9_belt_reception',9,-1313.8,-1320,0,4.62,5.16,4,-7.4,''),cheekFoot:[3.59,3.79]},
  ...([-1,1] as const).map(k=>({...deck(`s9_belt_photo_${k}`,9,-1320,-1332.2,k*5.1,3.76,4.06,4.06,-3.7,''),driveKey:k<0?'port' as const:'starboard' as const})),
  { ...deck('s9_finish', 9, -1320, -1385, 0, 22, 4, 4), surface: 'finish' },
];

export const MOVING_PLATFORMS: MovingPlatformSpec[] = [
  { id: 'mp_short_shuttle', xBase: 0, yBase: 5.27, zStart: -324.3, zEnd: -337.5, width: 4.5, moveAxis: 'x', amplitude: 1.18, freq: 0.31, phase: 0.3 },
  { id:'mp_dock_drawer',xBase:0,yBase:5.76,zStart:-375.25,zEnd:-378.67,width:4.25,moveAxis:'y',amplitude:.58,freq:.33,phase:2.62 },
  { id: 'mp_short_lift', xBase: 0, yBase: 5.49, zStart: -340.7, zEnd: -351, width: 4.55, moveAxis: 'y', amplitude: 0.31, freq: 0.45, phase: 1.1 },
];

export const STATIC_BARRIERS: StaticBarrierSpec[] = [
  // Section 2 S-Chicane barriers
  { id: 'b_s2_1', x: -4.5, yBase: 1.65, z: -45, width: 4.6, height: 1.9, depth: 1.5, style: 'hazard' },
  // Fixed end-stop on the right discharge pocket: riding its rail is NOT a fourth lane.
  { id:'b_s2_2', x:5.77, yBase:0, z:-106.8, width:2.65, height:1.08, depth:1.38, style:'hazard' },
  { id: 'b_s2_3', x: -3.9, yBase: 0.0, z: -96, width: 3.7, height: 1.2, depth: 1.5, style: 'emerald' },

  // Section 3 Conveyor low jump hurdles
  { id: 'b_s3_h1', x: -5.5, yBase: 2.0, z: -186, width: 3.25, height: 0.82, depth: 0.8, style: 'hazard' },
  { id: 'b_s3_h2', x: -5.6, yBase: 2.0, z: -230, width: 3.75, height: 0.82, depth: 0.8, style: 'hazard' },
  { id: 'b_s3_h3', x: 0, yBase: 3.55, z: -212, width: 3.1, height: 0.65, depth: 0.8, style: 'emerald' },

  // Section 5 Sorting Factory 3-Portal Chute Dividers
  { id: 'b_s5_divL', x: -4.2, yBase: 7.0, z: -550, width: 1.1, height: 4.8, depth: 18.0, style: 'divider' },
  { id: 'b_s5_divR', x:  4.2, yBase: 7.0, z: -550, width: 1.1, height: 4.8, depth: 18.0, style: 'divider' },

  // Section 6 Lateral Dogleg Compactor Apex Walls
  { id: 'b_s6_1', x: 6.5, yBase: 9.9,  z: -668, width: 3.2, height: 2.0, depth: 1.6, style: 'hazard' },
  { id: 'b_s6_2', x: -5.8, yBase: 10.75, z: -746, width: 3.25, height: 2.0, depth: 1.6, style: 'hazard' },

  // Section 8 Crushing Descent High-Speed Slalom Shock Barriers!
  { id: 'b_s8_1',  x: -6.65, yBase: 26.9, z: -998,  width: 2.4, height: 2.2, depth: 1.6, style: 'hazard' },
  { id: 'b_s8_2',  x: 6.6, yBase: 21.96, z: -1024, width: 2.4, height: 2.2, depth: 1.6, style: 'hazard' },
  { id: 'b_s8_3',  x: 0, yBase: 16.56, z: -1052, width: 3.8, height: 2.2, depth: 1.6, style: 'emerald' },
  { id: 'b_s8_4L', x: -4.8, yBase: 10.8,  z: -1082, width: 2.7, height: 2.2, depth: 1.6, style: 'hazard' },
  { id: 'b_s8_4R', x: 6.7, yBase: 10.8,  z: -1082, width: 2.5, height: 2.2, depth: 1.6, style: 'hazard' },
];

export const SWEEPERS: SweeperSpec[] = [
  { id: 'sw_s2_1', x:  0, yBase: 3.0,  z: -30,   armRadius: 4.15, angularVel:  1.75 },
  { id: 'sw_s2_2', x: -2.9, yBase: 0.0,  z: -84,   armRadius: 2.35, angularVel: -1.85 },
  { id: 'sw_s3_R', x: 6.7, yBase: 2.0,  z: -216,  armRadius: 2.05, angularVel:  2.05, scale: 0.76 },
  { id: 'sw_s6_E', x: -2.4, yBase: 9.75, z: -656,  armRadius: 2.75, angularVel: -1.90 },
  { id: 'sw_s6_W', x: 2.9, yBase: 10.66, z: -735, armRadius: 2.55, angularVel:  1.90 },
  { id: 'sw_s7_1', x: -4.7, yBase: 18.0, z: -854,  armRadius: 2.8, angularVel:  1.95 },
  { id: 'sw_s8_1', x: -5.8, yBase: 24.43, z: -1011, armRadius: 2.25, angularVel:  2.15 },
  { id: 'sw_s8_2', x: 4.2, yBase: 13.51, z: -1068, armRadius: 3.2, angularVel: -2.20 },
  { id: 'sw_s9_L', x: -6.7, yBase: 2.0,  z: -1218, armRadius: 2, angularVel:  2.10, scale: 0.78 },
  { id: 'sw_s9_R', x: 6.7, yBase: 2.0,  z: -1218, armRadius: 2, angularVel: -2.10, scale: 0.78 },
];

export const PUSHER_BLOCKS: PusherBlockSpec[] = [
  { id: 'cargo_s3_merge', cargo: 'CARDBOARD', xBase: 0.2, yBase: 2, z: -206, width: 1.85, height: 0.80, depth: 1.4, amplitudeX: 4.8, freq: 0.31, phase: 0.8 },
  { id: 'cargo_s3_left', cargo: 'CARDBOARD', xBase: -5.7, yBase: 2, z: -177, width: 1.35, height: 0.82, depth: 1.35, amplitudeX: 1.4, freq: 0.34, phase: 1.4 },
  { id: 'pb_s2_1', cargo: 'CARDBOARD', xBase: -1.1, yBase: 0, z: -111, width: 2.25, height: 0.91, depth: 1.45, amplitudeX: 4.2, freq: 0.32, phase: 0.0 },
  { id: 'pb_s2_2', cargo: 'CARDBOARD', xBase: 1.4, yBase: 0, z: -120, width: 2.45, height: 0.92, depth: 1.5, amplitudeX: 3.9, freq: 0.37, phase: 3.14 },
  { id: 'pb_s5_1', cargo: 'CARDBOARD', xBase: -6.0, yBase: 7.0, z: -464, width: 2.6, height: 1.0, depth: 1.6, amplitudeX: 4.5, freq: 0.50, phase: 0.5 },
  { id: 'pb_s5_2', cargo: 'CARDBOARD', xBase:  6.0, yBase: 7.0, z: -498, width: 1.57, height: 1.55, depth: 1.26, amplitudeX: 4.5, freq: 0.50, phase: 3.6 },
  // Four gauge shoes on the existing inboard inspection plates of the pit.
  // Short strokes leave both the outboard lane and the lower return clear.
  ...[-698.25,-705.94].flatMap((z,row)=>[-2.25,2.96].map((xBase,col)=>({id:`jauge6_${row}_${col}`,xBase,yBase:10.2+(-689-z)/90+.028,z,width:col?.99:1.15,height:.73,depth:1.34,amplitudeX:col?.34:.54,freq:.37,phase:.35+Math.PI*((row+col)%2)}))),
  // Co-acting centring slides. At closest approach a 2.55 m throat stays
  // open at the lane datum x=-1.3, irrespective of the factory clock.
  {id:'pb_s6_C',xBase:2.42,yBase:10.55,z:-722,width:2.65,height:.88,depth:1.55,amplitudeX:1.12,freq:.3,phase:1.2},
  {id:'pb_s6_G',xBase:-5.02,yBase:10.55,z:-722,width:2.65,height:.88,depth:1.55,amplitudeX:1.12,freq:.3,phase:1.2+Math.PI},
  { id: 'pb_s7_1', cargo: 'CARDBOARD', xBase: -4.8, yBase: 19.86, z: -880, width: 1.8, height: 0.8, depth: 1.25, amplitudeX: 1.4, freq: 0.35, phase: 0.0 },
  { id: 'pb_s7_2', cargo: 'CARDBOARD', xBase: 4.8, yBase: 22.43, z: -898, width: 1.8, height: 0.8, depth: 1.25, amplitudeX: 1.4, freq: 0.35, phase: 3.14 },
  { id: 'pb_s7_3', cargo: 'CARDBOARD', xBase: 0, yBase: 25, z: -922, width: 2.45, height: 0.9, depth: 1.5, amplitudeX: 4.5, freq: 0.35, phase: 1.57 },
  { id: 'pb_s8_cargo', cargo: 'CARDBOARD', xBase: 2.5, yBase: 7.71, z: -1098, width: 2, height: 0.81, depth: 1.5, amplitudeX: 4.4, freq: 0.34, phase: 2.2 },
];

export const ROLLERS: RollerObstacleSpec[] = [
  { id: 'rol_s6_E', x: 5.5, yCenter: 10.29, z: -680, width: 5.8, radius: 0.52, spinSpeed:  5.5 },
  { id: 'rol_s6_W', x: -4.5, yCenter: 11.25, z: -758, width: 5.6, radius: 0.52, spinSpeed: -5.5 },
  { id: 'rol_s7_1', x: 4.6, yCenter: 14.05, z: -814, width: 4.2,  radius: 0.54, spinSpeed:  5.5 },
  { id: 'rol_s7_2', x: -4.6, yCenter: 16.65, z: -832, width: 4.2,  radius: 0.54, spinSpeed: -5.5 },
];

export const ROBOT_ARMS: RobotArmObstacleSpec[] = [
  { id: 'rob_start_L', xBase: -13.2, yBase: 2.2, zBase: -9.5,  facingYaw: -1.15, sweepAmpYaw: 0.45, freq: 0.35, phase: 0.0, reachRadius: 3.6, decorativeOnly: true },
  { id: 'rob_start_R', xBase:  13.2, yBase: 2.2, zBase: -9.5,  facingYaw:  1.15, sweepAmpYaw: 0.45, freq: 0.35, phase: 2.1, reachRadius: 3.6, decorativeOnly: true },
  { id:'rob_s5_1', cycle:'rake', xBase:-8.85,yBase:7,zBase:-454, facingYaw:1.57, sweepAmpYaw:1.32,freq:.31,phase:.38,reachRadius:6.65 },
  { id:'rob_s5_2', cycle:'lift', xBase:8.85,yBase:7,zBase:-482, facingYaw:-1.57,sweepAmpYaw:1.23,freq:.24,phase:2.38,reachRadius:8.5 },
  { id:'rob_s5_3', cycle:'rake', xBase:-8.8,yBase:7,zBase:-509, facingYaw:1.6,sweepAmpYaw:1.39,freq:.36,phase:3.55,reachRadius:7.27 },
  { id:'rob_s5_4', cycle:'lift', xBase:3.65,yBase:7,zBase:-530, facingYaw:-1.53,sweepAmpYaw:1.19,freq:.285,phase:.68,reachRadius:7.4 },
];

export const FANS: FanObstacleSpec[] = [
  { id: 'fan_s2_scenic', x: -14.2, yBase: 1.0,  z: -68,   rotY:  1.35, spinSpeed: 4.2, windForceX: 0,    windForceZ: 0, windRange: 0 },
  { id: 'fan_s4_L',      x: -13.5, yBase: 4.2,  z: -338,  rotY:  1.57, spinSpeed: 4.8, windForceX: 2.4,  windForceZ: 0, windRange: 14 },
  { id: 'fan_s4_R',      x:  13.5, yBase: 5.4,  z: -366,  rotY: -1.57, spinSpeed: 4.8, windForceX: -2.4, windForceZ: 0, windRange: 14 },
  { id: 'fan_s6_E',      x:  20.5, yBase: 9.8,  z: -668,  rotY: -1.57, spinSpeed: 5.2, windForceX: -3.2, windForceZ: 0, windRange: 15 },
  { id: 'fan_s7_wind',   x: -12.8, yBase: 18.0, z: -854,  rotY:  1.57, spinSpeed: 5.4, windForceX: 3.4,  windForceZ: 0, windRange: 16 },
  { id: 'fan_s8_L',      x: -14.5, yBase: 20.0, z: -1036, rotY:  0.85, spinSpeed: 6.2, windForceX: 0,    windForceZ: 0, windRange: 0 },
  { id: 'fan_s8_R',      x:  14.5, yBase: 10.0, z: -1090, rotY: -0.85, spinSpeed: 6.2, windForceX: 0,    windForceZ: 0, windRange: 0 },
];

export const BOOST_PADS: BoostPadSpec[] = [
  { id: 'bp_s2_apex',  x: -3.2, y: 0.04,  z: -70,   width: 3.4, length: 4.8 },
  { id: 'bp_s3_mid',   x:  0.0, y: 3.02,  z: -236,  width: 3.6, length: 4.8 },
  { id: 'bp_s4_risk',  x:  0.0, y: 6.13,  z: -364,  width: 3.4, length: 4.6 },
  { id:'bp_s4_cadence',x:-2.35,y:6.88,z:-423.3,width:3.6,length:4.1,slopePitchRad:.014 },
  { id:'bp_q9_calage',x:-4.95,y:2.04,z:-1175.2,width:3.15,length:3.65 },
  { id: 'bp_s6_apex',  x: 4.1, y: 9.96,  z: -668,  width: 3.4, length: 4.8 },
  { id: 'bp_s7_top',   x:  0.0, y: 32.04, z: -958,  width: 4.4, length: 4.8 },
  { id: 'bp_s8_1',     x: 5.6, y: 28.1,  z: -992,  width: 3.6, length: 5.4, slopePitchRad: -0.19 },
  { id: 'bp_s8_2',     x: -5.6, y: 19.67,  z: -1036, width: 3.6, length: 5.4, slopePitchRad: -0.19 },
  { id: 'bp_s8_3',     x: 1.3, y: 10.28,  z: -1085, width: 4.0, length: 5.6, slopePitchRad: -0.19 },
  { id: 'bp_s9_short', x:  0.0, y: 2.65,  z: -1218, width: 3.6, length: 5.0 },
  {id:'bp_Q9_sortie',x:5.65,y:-.2,z:-1174.05,width:2.48,length:2.35,slopePitchRad:.311,contactOnly:true},
  {id:'bp_X9_relance',x:6.06,y:2.04,z:-1238.8,width:2.78,length:2.75,contactOnly:true},
  {id:'bp_T5_recue',x:-5.85,y:8.47,z:-583.15,width:3.15,length:2.93,contactOnly:true},
  {id:'bp_timbre',x:-4.65,y:4.06,z:-1322.9,width:2.6,length:2.92,contactOnly:true},
  {id:'bp_photo',x:4.95,y:4.095,z:-1329.42,width:2.83,length:2.88,contactOnly:true},
  { id:'bp_x9_tir',x:0,y:4.82,z:-1302.9,width:2.86,length:3.1,slopePitchRad:.124,contactOnly:true },
  { id: 'bp_s9_finL',  x: -5.4, y: 3.72,  z: -1308, width: 3.6, length: 5.0, slopePitchRad: 0.028 },
  { id: 'bp_s9_finR',  x:  5.4, y: 3.72,  z: -1308, width: 3.6, length: 5.0, slopePitchRad: 0.028 },
];

export const SORTING_PORTALS: SortingPortalSpec[] = [
  // Pre-Sort Dual Express Gate at end of Conveyors (Z = -286)
  { id: 'sp_s3_jaune',    x: -5.5, yBase: 4.0, z: -286, width: 7.4, height: 4.6, kind: 'BAC_JAUNE', label: 'BAC JAUNE' },
  { id: 'sp_s3_reemploi', x:  5.5, yBase: 4.0, z: -286, width: 7.4, height: 4.6, kind: 'REEMPLOI',  label: 'RÉEMPLOI' },

  // Grand 3-Portal CITEO Sorting Station in Robotic Sorting Factory (Z = -550, Reference 07!)
  { id: 'sp_s5_jaune',    x: -8.5, yBase: 7.0, z: -550, width: 7.4, height: 5.2, kind: 'BAC_JAUNE', label: 'BAC JAUNE' },
  { id: 'sp_s5_optique',  x:  0.0, yBase: 7.0, z: -550, width: 7.2, height: 5.2, kind: 'OPTIQUE',   label: 'TRI OPTIQUE' },
  { id: 'sp_s5_reemploi', x:  8.5, yBase: 7.0, z: -550, width: 7.4, height: 5.2, kind: 'REEMPLOI',  label: 'RÉEMPLOI' },

  // Final Rush Overtake Sorting Portals (Z = -1282)
  { id: 'sp_s9_jaune',    x: -5.8, yBase: 3.0, z: -1282, width: 7.8, height: 4.8, kind: 'BAC_JAUNE', label: 'BAC JAUNE' },
  { id: 'sp_s9_reemploi', x:  5.8, yBase: 3.0, z: -1282, width: 7.8, height: 4.8, kind: 'REEMPLOI',  label: 'RÉEMPLOI' },
];

export const ECO_TOKENS: EcoTokenSpec[] = [
  { id: 'tok_01', x: 4.2, y: 2.99,  z: -42 },
  { id: 'tok_02', x: -4.2, y: 0.8,  z: -70 },
  { id: 'tok_03', x:  0.0, y: 2.8,  z: -140 },
  { id: 'tok_04', x: -6.58, y: 2.9,  z: -172 },
  { id: 'tok_05', x: -0.62, y: 4.4,  z: -192 },
  { id: 'tok_06', x: 0.5, y: 4.55,  z: -220 },
  { id: 'tok_07', x: -6.4, y: 5.2,  z: -312 },
  { id: 'tok_08', x:  6.4, y: 5.2,  z: -312 },
  { id: 'tok_09', x: 0, y: 7.06,  z: -364 },
  { id: 'tok_10', x: -5.2, y: 7.9,  z: -468 },
  { id: 'tok_11', x:  5.2, y: 7.9,  z: -498 },
  { id: 'tok_12', x:  0.0, y: 7.9,  z: -518 },
  { id: 'tok_13', x: 3.62, y: 10.8, z: -662 },
  { id: 'tok_14', x: -3.31, y: 11.64, z: -742 },
  { id: 'tok_15', x: -5.24, y: 15.48, z: -820 },
  { id: 'tok_16', x: 5.24, y: 15.48, z: -820 },
  { id: 'tok_17', x:  0.0, y: 27.42, z: -888 },
  { id: 'tok_18', x: -4.5, y: 26.37, z: -1006 },
  { id: 'tok_19', x: 4.5, y: 16.41, z: -1058 },
  { id: 'tok_20', x:  0.0, y:  3.5, z: -1218 },
];

export const CHECKPOINTS: CheckpointSpec[] = [
  { index: 0, name: 'Grille de Départ',        zTrigger:   16,  respawnX:  0, respawnY:  0.6, respawnZ:    10 },
  { index: 1, name: 'Sortie des Chicanes',     zTrigger: -142,  respawnX:  0, respawnY:  2.6, respawnZ:  -140 },
  { index: 2, name: 'Ponts Convoyeurs',        zTrigger: -278,  respawnX:  0, respawnY:  4.6, respawnZ:  -276 },
  { index: 3, name: 'Usine de Tri CITEO',      zTrigger: -422,  respawnX:  0, respawnY:  7.6, respawnZ:  -420 },
  { index: 4, name: 'Virages du Compacteur',   zTrigger: -594,  respawnX:  0, respawnY:  9.6, respawnZ:  -592 },
  { index: 5, name: 'Pied de l’Ascension',     zTrigger: -788,  respawnX:  0, respawnY: 11.6, respawnZ:  -786 },
  { index: 6, name: 'Sommet +32m (Descente)',  zTrigger: -954,  respawnX:  0, respawnY: 32.6, respawnZ:  -954 },
  { index: 7, name: 'Sprint Final',            zTrigger: -1150, respawnX:  0, respawnY:  2.6, respawnZ: -1150 },
];
