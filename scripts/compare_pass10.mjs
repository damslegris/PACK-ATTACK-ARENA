import { readFile, writeFile } from 'node:fs/promises';

const [beforeFile, afterFile, output = 'presentation/pass10/AI_COMPARISON.md'] = process.argv.slice(2);
if (!beforeFile || !afterFile) {
  throw Error('Usage: node scripts/compare_pass10.mjs <baseline.json> <candidate.json> [comparison.md]');
}
const [before, after] = await Promise.all([beforeFile, afterFile].map(async file => JSON.parse(await readFile(file, 'utf8'))));
const identity = report => report.results.map(({ seed, skill, faction }) => [seed, skill, faction]);
if (JSON.stringify(identity(before)) !== JSON.stringify(identity(after))) throw Error('Scenario matrices must match for comparison.');
const labels = { novice: 'Prudent', club: 'Intermédiaire', expert: 'Expert' };
const fixed = (n, precision = 1) => n === null || n === undefined ? '—' : n.toFixed(precision).replace('.', ',');
const pair = (x, y, precision) => `${fixed(x, precision)} → ${fixed(y, precision)}`;
const count = (x, y) => pair(x, y, 0);
const fraction = (x, xn, y, yn) => `${x}/${xn} → ${y}/${yn}`;
const summaryRows = [];
const rawRows = [];
for (const [profile, label] of Object.entries(labels)) {
  const a = before.summary[profile], b = after.summary[profile];
  summaryRows.push(`| ${label} | ${fraction(a.playerWins, a.races, b.playerWins, b.races)} | ${pair(a.playerRank.median, b.playerRank.median)} | ${pair(a.nearSeconds.median, b.nearSeconds.median)} | ${pair(a.openLeadSeconds.median, b.openLeadSeconds.median)} | ${pair(a.botsOvertakePlayer.median, b.botsOvertakePlayer.median)} | ${pair(a.fastestBotLeadOverPlayerSeconds.median, b.fastestBotLeadOverPlayerSeconds.median)} |`);
  rawRows.push(`| ${label} | ${fraction(a.allFinishRaces, a.races, b.allFinishRaces, b.races)} | ${pair(a.playerFinish.median, b.playerFinish.median)} | ${pair(a.botFinish.q25, b.botFinish.q25)} | ${pair(a.botFinish.median, b.botFinish.median)} | ${pair(a.botFinish.q75, b.botFinish.q75)} | ${pair(a.fieldOvertakes.median, b.fieldOvertakes.median)} | ${count(a.botShortcutRaces, b.botShortcutRaces)} |`);
}

const expertRuns = after.results
  .map((run, index) => ({ run, base: before.results[index] }))
  .filter(({ run }) => run.skill === 'expert')
  .map(({ run, base }) => `| ${run.seed} | ${count(base.playerRank, run.playerRank)} | ${pair(base.playerFinishSeconds, run.playerFinishSeconds)} | ${pair(base.opponentFinishDistribution.min, run.opponentFinishDistribution.min)} | ${pair(base.playerNearSeconds, run.playerNearSeconds)} | ${pair(base.playerOpenLeadSeconds, run.playerOpenLeadSeconds)} | ${count(base.overtakesOnPlayer, run.overtakesOnPlayer)} | ${run.finishers}/${run.participants} |`);
const sections = [];
const a = before.summary.expert, b = after.summary.expert;
for (const [id, value] of Object.entries(b.sectionHesitation)) {
  sections.push(`| ${id}. ${value.name} | ${pair(a.sectionHesitation[id]?.traverse.median, value.traverse.median)} | ${pair(a.sectionHesitation[id]?.slow.median, value.slow.median)} | ${pair(a.sectionHesitation[id]?.slow.q75, value.slow.q75)} |`);
}
const expert = `| Expert | ${count(a.botOptimalGate,b.botOptimalGate)} | ${count(a.botOpticalGate,b.botOpticalGate)} | ${count(a.botWrongGate,b.botWrongGate)} | ${count(a.botDash,b.botDash)} | ${count(a.botBoostPad,b.botBoostPad)} | ${count(a.botObstacleHits,b.botObstacleHits)} | ${count(a.botRacerBumps,b.botRacerBumps)} | ${count(a.botRespawns,b.botRespawns)} | ${pair(a.botLostProgressRecovery.median,b.botLostProgressRecovery.median)} |`;

const md = `# PACK ATTACK — Comparatif de compétition automatisée

Les valeurs suivent l’ordre \`${before.revision}\` → \`${after.revision}\`. Les mêmes scénarios et les mêmes trois politiques d’entrée sont joués dans les deux versions. Le contrôleur du joueur automatisé est indépendant de celui des bots. Il lit les surfaces, les portiques et les obstacles de chaque circuit et produit des commandes de déplacement, de saut et de boost dans la physique ordinaire.

Chaque profil court sur six graines et six factions, avec onze adversaires. Les résultats sont des tests de simulation déterministes, sans joueur humain. Ils comparent le circuit et les adversaires ensemble. Les effets propres à chaque changement demanderaient une comparaison séparée.

## Pression sur le joueur

Le temps « à portée » correspond à un rival actif dans les 8 m du joueur dans les coordonnées piste, voie et hauteur, après les deux premières secondes. Une avance est « ouverte » lorsque le joueur occupe la première place et que le premier poursuivant est à plus de 12 m sur la piste. Une avance positive du meilleur bot signifie que celui-ci a fini avant le joueur.

| Joueur automatisé | Victoires | Rang médian | À portée, s | Avance ouverte, s | Dépassements subis | Avance du meilleur bot, s |
|---|---:|---:|---:|---:|---:|---:|
${summaryRows.join('\n')}

## Arrivées et utilisation des itinéraires

Les temps sont des médianes sauf les quartiles indiqués. Chaque quartile porte sur les temps individuels des bots qui terminent. Un raccourci est compté après 0,3 s d’appui sur une surface ou plateforme dont l’identifiant contient \`short\`.

| Joueur automatisé | Pelotons complets | Joueur, s | Bots Q1, s | Bots médiane, s | Bots Q3, s | Dépassements du peloton | Bots ayant emprunté un raccourci |
|---|---:|---:|---:|---:|---:|---:|---:|
${rawRows.join('\n')}

## Les six courses du profil expert

| Graine | Rang joueur | Joueur, s | Meilleur bot, s | À portée, s | Avance ouverte, s | Dépassements subis | Arrivées passe 10 |
|---|---:|---:|---:|---:|---:|---:|---:|
${expertRuns.join('\n')}

## Où les bots perdent du temps

La lenteur mesure le temps cumulé en course sous 4 m/s vers l’avant, hors invulnérabilité de retour. Elle peut refléter une collision, une correction de trajectoire ou une manœuvre intentionnelle. Les zones numérotées correspondent aux sections respectives de chaque circuit. Les limites et géométries ont évolué.

| Section | Parcours médian du bot, s | Lenteur médiane, s | Lenteur Q3, s |
|---|---:|---:|---:|
${sections.join('\n')}

| Pelotons avec joueur expert | Tri optimal | Tri optique | Tri incorrect | Dashs | Plaques boost | Chocs obstacles | Chocs coureurs | Retours checkpoint | Temps médian pour retrouver la position perdue, s |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
${expert}

Les données incluent les temps d’arrivée individuels, les écarts aux checkpoints, les positions à chaque seconde, les dépassements qualifiés, les supports empruntés et les événements par concurrent.

- [Mesures structurées de la passe 09](competition-baseline.json)
- [Mesures structurées de la passe 10](competition-candidate.json)
- [Enregistrement des commandes du profil expert, passe 09](replay-baseline-2026-expert.json)
- [Enregistrement des commandes du profil expert, passe 10](replay-candidate-2026-expert.json)
`;
await writeFile(output, md);
console.log(output);
