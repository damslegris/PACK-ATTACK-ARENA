import { BUILD } from '../core/BuildIdentity';
import { localAsset } from '../core/LocalAssets';
import { FACTIONS } from '../config/brand';

// Printed race-programme identity. All icons and typography are local vectors;
// the six transparent packshots are Cycles photographs of the actual race GLBs.
const glyphs = {
  flag: '<path d="M4 21V4m0 1c5-4 10 4 16 0v10c-6 4-11-4-16 0"/><path d="M9 4v10m6-8v10M4 10c5-4 10 4 16 0"/>',
  arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  go: '<path d="M6 18 18 6H7m11 0v11"/>',
  trophy: '<path d="M7 3h10v5c0 4-2 6-5 6s-5-2-5-6V3zm5 11v5m-5 2h10M7 5H3v2c0 3 1 4 5 4m9-6h4v2c0 3-1 4-5 4"/>',
  sliders: '<path d="M3 6h9m4 0h5M3 17h3m4 0h11"/><circle cx="14" cy="6" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',
  keys: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h2m2 0h2m2 0h2m2 0h2M5 12h2m2 0h2m2 0h2m2 0h2M7 15h10"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
  team: '<path d="m12 3 4 7-4 3-4-3zM5 11l4 3-1 6H2zm14 0 3 9h-6l-1-6z"/>',
  circuit: '<path d="m5 5 12-2 4 6-2 7-6 4-4-4H4l-2-6z"/><path d="m5 5 3 3"/>',
  cross: '<path d="M12 5v14M5 12h14"/>',
  rotate: '<path d="M3 13c0-3 4-5 9-5s9 2 9 5-4 5-9 5m-7-3-3-2 3-3"/><path d="m12 3 4 2v5l-4 2-4-2V5z"/>',
  bolt: '<path d="m14 2-9 12h6l-1 8 10-13h-6z"/>',
} as const;
export function icon(which: keyof typeof glyphs, size=18) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${glyphs[which]}</svg>`;
}
export const brandMark = `<svg class="pa-mark" viewBox="0 0 52 40" aria-hidden="true"><path fill="currentColor" d="M12 2h23l4 7-7 13H19l-8 15H0zm8 7-4 7h11l4-7z" fill-rule="evenodd"/><path fill="var(--emerald)" d="m32 16 10-2 9 22H39l-2-6H23l5-8h6z"/></svg>`;
export const brandLockup = `<span class="pa-lockup">${brandMark}<b>PACK ATTACK<sup>®</sup></b></span>`;
const disabled = (loading: boolean) => loading ? 'disabled' : '';

/** Shared with the boot state so first paint and the ready paddock have the same layout. */
export function homeMarkup(loading: boolean, muted: boolean) {
  return `<main class="race-home" aria-label="Menu principal">
    <header class="pa-mast"><div class="pa-signature">${brandLockup}<i></i><span>CITEO <em>ARCADE</em></span></div>
      <nav class="mast-nav" aria-label="Menu du jeu">
        <button id="btn-records" aria-label="Classement" ${disabled(loading)}>${icon('trophy')}<span>Classement</span></button>
        <button id="btn-options" aria-label="Options" ${disabled(loading)}>${icon('sliders')}<span>Options</span></button>
        <button class="mast-sound" id="btn-sound" aria-label="${muted?'Activer':'Couper'} le son" aria-pressed="${muted}" ${disabled(loading)}>${icon(muted?'mute':'sound')}</button>
      </nav>
    </header>
    <section class="race-poster" aria-labelledby="poster-title">
      <div class="poster-ink" aria-hidden="true"></div>
      <div class="poster-chips" aria-hidden="true">${[[8,27],[22,71],[40,12],[70,79],[83,37],[93,12]].map(([x,y],i)=>`<i style="--x:${x}%;--y:${y}%;--wait:${-i*1.63-.8}s;--cycle:${5.8+i*.37}s;--rot:${(i%3-1)*35}deg;--face:${(i%3)*50}%;--drift:${i%2?29:-24}px"></i>`).join('')}</div>
      <span class="print-register r-one" aria-hidden="true"></span><span class="print-register r-two" aria-hidden="true"></span>
      <div class="poster-copy">
        <div class="poster-kicker"><b><i class="racing-slashes"></i> ARÈNE 01</b><span></span> TRI OR DIE</div>
        <h1 id="poster-title"><span>PACK</span><span>ATTACK<sup>®</sup></span></h1>
        <p class="poster-desc">La course d’obstacles où l’emballage est le pilote.</p>
        <div class="race-facts"><span>${icon('flag',15)}12 COUREURS</span><i></i><span>${icon('circuit',15)}9 SECTEURS</span></div>
        <div class="poster-actions"><button class="launch-button" id="btn-play" ${disabled(loading)}>${loading?'CHARGEMENT':'JOUER'} ${icon('arrow',25)}</button>
          <button class="manual-button" id="btn-help" ${disabled(loading)}>${icon('keys',19)} Commandes</button></div>
        ${loading?'<div class="boot-status" aria-live="polite"><div id="boot-bar"></div><span id="boot-lbl">PRÉPARATION DE L’ARÈNE…</span></div>':''}
      </div>
      <div class="poster-spec"><span class="spec-num">01</span><div><small>FACTION À L’HONNEUR</small><b>THE RECYCLERS</b></div><span class="spec-bars" aria-hidden="true"></span></div>
      <span class="poster-print-id">PA—01 &nbsp; / &nbsp; SÉRIE ÉMERAUDE</span>
    </section>
    <section class="team-deck" aria-label="Sélection rapide d’une faction"><div class="deck-legend"><h2><i></i> LES FACTIONS</h2><span class="legend-rule"></span><small>GRILLE DE DÉPART <b>/ 06</b></small></div>
      <div class="team-row">${FACTIONS.map((f,i)=>`<button class="team-pass" data-team="${i}" style="--livery:${f.colorHex}" ${disabled(loading)} aria-label="Ouvrir le garage : ${f.name}">
        <span class="team-ghost" aria-hidden="true">${f.id}</span><span class="team-id">F—${f.id}</span>${icon('go',13)}
        <img src="${localAsset(`assets/art/day10/portraits/${f.id}-0.webp`)}" alt="" width="256" height="284" draggable="false"><strong>${f.name.replace('THE ','')}</strong>
      </button>`).join('')}</div>
    </section>
    <footer class="pa-colophon"><span id="build-id" title="Révision source : ${BUILD.sourceRevision}"><i></i>PRODUCTION ${BUILD.production} · ${BUILD.sourceRevision.slice(0, 8)}</span><span class="colophon-rule"></span><span>RÉDUIRE <em>/</em> RÉEMPLOYER <em>/</em> RECYCLER</span><i class="end-check" aria-hidden="true"></i></footer>
  </main>`;
}
