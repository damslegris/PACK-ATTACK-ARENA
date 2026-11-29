export interface FactionSpec {
  index: number;
  id: string;              // '01' .. '06'
  slug: string;            // 'can', 'pump', ...
  name: string;            // 'THE RECYCLERS'
  frenchSubtitle: string;  // 'Canette Aluminium 330 mL'
  behaviorRule: string;    // Official CITEO responsible behavior
  citeoTip: string;        // Consumer sorting instruction (verified CITEO 2026)
  optimalPortal: 'BAC_JAUNE' | 'REEMPLOI';
  homeArena: string;
  colorHex: string;
  colorInt: number;
  modelFile: string;
  heightMeters: number;
  widthMeters: number;
  accessoryAttachY: number;
  accessoryScale: number;
  materialSfx: 'impact_alu' | 'impact_plastic' | 'impact_glass' | 'impact_foil_bag';
  animStyle: {
    bounceFreq: number;
    bounceAmp: number;
    tiltSharpness: number;
    squashAmount: number;
    wobbleDecay: number;
  };
  skinNames: [string, string, string, string];
}

export interface AccessorySpec {
  id: string;
  nodeName: string | null;
  label: string;
}

export const PALETTE = {
  electricYellow: '#F4FF00',
  electricYellowInt: 0xf4ff00,
  emeraldGreen: '#00B878',
  emeraldGreenInt: 0x00b878,
  carbonBlack: '#101010',
  carbonBlackInt: 0x101010,
  industrialWhite: '#EBECE6',
  industrialWhiteInt: 0xebece6,
  concreteGrey: '#D9D9D6',
  concreteGreyInt: 0xd9d9d6,
};

export const FACTIONS: FactionSpec[] = [
  {
    index: 0,
    id: '01',
    slug: 'can',
    name: 'THE RECYCLERS',
    frenchSubtitle: 'Canette Aluminium 330 mL',
    behaviorRule: 'Trier les emballages en métal, en plastique et en carton ainsi que les papiers dans le bac de tri.',
    citeoTip: 'L’aluminium se recycle à l’infini : déposez la canette vidée en vrac dans le BAC JAUNE !',
    optimalPortal: 'BAC_JAUNE',
    homeArena: 'TRI OR DIE',
    colorHex: '#F4FF00',
    colorInt: 0xf4ff00,
    modelFile: 'assets/models/manufacture09/corps_01.glb',
    heightMeters: 1.00,
    widthMeters: 0.547,
    accessoryAttachY: 1.00,
    accessoryScale: 0.68,
    materialSfx: 'impact_alu',
    animStyle: { bounceFreq: 11.5, bounceAmp: 0.085, tiltSharpness: 13.0, squashAmount: 0.14, wobbleDecay: 6.5 },
    skinNames: ['Officiel 330', 'Danger Stripes', 'Damier Racing', 'Split Athlétique'],
  },
  {
    index: 1,
    id: '02',
    slug: 'pump',
    name: 'THE RELOADERS',
    frenchSubtitle: 'Flacon Pompe Rechargeable',
    behaviorRule: 'Recharger dans le même emballage pour limiter le plastique.',
    citeoTip: 'Privilégiez l’éco-recharge dans le même flacon ! En fin de vie : direction le BAC JAUNE.',
    optimalPortal: 'REEMPLOI',
    homeArena: 'RECHARGE RUSH',
    colorHex: '#1062FF',
    colorInt: 0x1062ff,
    modelFile: 'assets/models/manufacture09/corps_02.glb',
    heightMeters: 1.18,
    widthMeters: 0.63,
    accessoryAttachY: 1.17,
    accessoryScale: 0.88,
    materialSfx: 'impact_plastic',
    animStyle: { bounceFreq: 10.2, bounceAmp: 0.105, tiltSharpness: 9.5, squashAmount: 0.18, wobbleDecay: 5.5 },
    skinNames: ['Officiel Infini', 'Damier Cobalt', 'Ondes Hydro', 'Split Blanc'],
  },
  {
    index: 2,
    id: '03',
    slug: 'bottle',
    name: 'THE COMEBACKS',
    frenchSubtitle: 'Bouteille Verre Consignée',
    behaviorRule: 'Préférer les emballages consignés pour le réemploi.',
    citeoTip: 'Rapportez chaque bouteille consignée dans un point de retour du dispositif. Déposez les emballages en verre non consignés dans le conteneur à verre.',
    optimalPortal: 'REEMPLOI',
    homeArena: 'CONSIGNE CIRCUIT',
    colorHex: '#00B878',
    colorInt: 0x00b878,
    modelFile: 'assets/models/manufacture09/corps_03.glb',
    heightMeters: 1.555,
    widthMeters: 0.532,
    accessoryAttachY: 1.549,
    accessoryScale: 0.70,
    materialSfx: 'impact_glass',
    animStyle: { bounceFreq: 9.2, bounceAmp: 0.065, tiltSharpness: 7.5, squashAmount: 0.07, wobbleDecay: 4.2 },
    skinNames: ['Officiel Consigne', 'Rayures Émeraude', 'Topo Verre', 'Split Pro'],
  },
  {
    index: 3,
    id: '04',
    slug: 'jar',
    name: 'THE BULKERS',
    frenchSubtitle: 'Bocal Verre pour le Vrac',
    behaviorRule: 'Réutiliser son propre bocal pour les achats en vrac.',
    citeoTip: 'Réemployez vos bocaux en verre pour le vrac : zéro emballage jetable ! (Verre = jamais au bac jaune).',
    optimalPortal: 'REEMPLOI',
    homeArena: 'VRAC ATTACK',
    colorHex: '#FF7E0C',
    colorInt: 0xff7e0c,
    modelFile: 'assets/models/manufacture09/corps_04.glb',
    heightMeters: 1.198,
    widthMeters: 0.86,
    accessoryAttachY: 1.197,
    accessoryScale: 1.07,
    materialSfx: 'impact_glass',
    animStyle: { bounceFreq: 8.8, bounceAmp: 0.060, tiltSharpness: 8.2, squashAmount: 0.08, wobbleDecay: 5.8 },
    skinNames: ['Officiel Vrac', 'Damier Silo', 'Sillons Grain', 'Split Ambre'],
  },
  {
    index: 4,
    id: '05',
    slug: 'yogurt',
    name: 'THE NAKED PACKS',
    frenchSubtitle: 'Pot Individuel Sans Suremballage',
    behaviorRule: 'Préférer un produit sans carton de suremballage inutile.',
    citeoTip: 'Évitez le suremballage carton ! Une fois vidé, pot de yaourt et opercule vont séparément au BAC JAUNE.',
    optimalPortal: 'BAC_JAUNE',
    homeArena: 'UNPACK ZONE',
    colorHex: '#FA58A8',
    colorInt: 0xfa58a8,
    modelFile: 'assets/models/manufacture09/corps_05.glb',
    heightMeters: 0.66,
    widthMeters: 0.69,
    accessoryAttachY: 0.618,
    accessoryScale: 1.02,
    materialSfx: 'impact_plastic',
    animStyle: { bounceFreq: 13.8, bounceAmp: 0.115, tiltSharpness: 14.5, squashAmount: 0.19, wobbleDecay: 7.2 },
    skinNames: ['Officiel Nu', 'Rubans Pop', 'Trame Halftone', 'Split Carbone'],
  },
  {
    index: 5,
    id: '06',
    slug: 'xxl',
    name: 'THE BIG ONES',
    frenchSubtitle: 'Sachet Souple Grand Format XXL',
    behaviorRule: 'Choisir les grands formats adaptés pour réduire la matière par portion.',
    citeoTip: 'Le grand format réduit le poids d’emballage ! Tous les sachets et films souples vont désormais au BAC JAUNE.',
    optimalPortal: 'BAC_JAUNE',
    homeArena: 'XXL RUN',
    colorHex: '#8838FF',
    colorInt: 0x8838ff,
    modelFile: 'assets/models/manufacture09/corps_06.glb',
    heightMeters: 1.65,
    widthMeters: 1.10,
    accessoryAttachY: 1.67,
    accessoryScale: 1.04,
    materialSfx: 'impact_foil_bag',
    animStyle: { bounceFreq: 9.6, bounceAmp: 0.095, tiltSharpness: 8.8, squashAmount: 0.26, wobbleDecay: 4.8 },
    skinNames: ['Officiel XXL', 'Éclairs Ultra', 'Ondes Souples', 'Split Titan'],
  },
];

export const ACCESSORIES: AccessorySpec[] = [
  { id: 'none', nodeName: null, label: 'Aucun' },
  { id: 'horns', nodeName: 'acc_horns', label: 'Cornes Électriques' },
  { id: 'cap', nodeName: 'acc_cap', label: 'Casquette 3R' },
  { id: 'headphones', nodeName: 'acc_headphones', label: 'Casque Pro' },
  { id: 'crown', nodeName: 'acc_crown', label: 'Couronne Or' },
  { id: 'tophat', nodeName: 'acc_tophat', label: 'Haut-de-Forme' },
  { id: 'ribbon', nodeName: 'acc_ribbon', label: 'Bandeau Sport' },
  { id: 'wings', nodeName: 'acc_wings', label: 'Ailes Aéro' },
];

export type BotProfileKind = 'CAUTIOUS' | 'BALANCED' | 'AGGRESSIVE' | 'RISK_TAKER' | 'INCONSISTENT';

export interface BotTemplate {
  callsign: string;
  profile: BotProfileKind;
}

export const BOT_TEMPLATES: BotTemplate[] = [
  { callsign: 'ALU_TURBO', profile: 'AGGRESSIVE' },
  { callsign: 'HYDRO_FLOW', profile: 'BALANCED' },
  { callsign: 'PUMP_PULSE', profile: 'CAUTIOUS' },
  { callsign: 'VERRE_VITESSE', profile: 'RISK_TAKER' },
  { callsign: 'RETOUR_PRO', profile: 'BALANCED' },
  { callsign: 'SILO_SPRINT', profile: 'AGGRESSIVE' },
  { callsign: 'GRAIN_FORCE', profile: 'INCONSISTENT' },
  { callsign: 'ZERO_CARTON', profile: 'RISK_TAKER' },
  { callsign: 'MINI_POT', profile: 'BALANCED' },
  { callsign: 'MAXI_PACK', profile: 'CAUTIOUS' },
  { callsign: 'ULTRA_SACHET', profile: 'AGGRESSIVE' },
  { callsign: 'TRI_CHAMP', profile: 'BALANCED' },
];
