"use strict";
const $ = (id) => document.getElementById(id);
const fmt = (n) => String(n).padStart(2, "0");
function list(el, rows) {
  el.replaceChildren(...rows.map(([value, text]) => new Option(text, value)));
}
function choices(id, items, selected, change) {
  const box = $(id);
  for (const [key, label] of items) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.setAttribute("aria-pressed", String(key === selected));
    btn.onclick = () => {
      for (const b of box.children)
        b.setAttribute("aria-pressed", String(b === btn));
      change(key);
    };
    box.append(btn);
  }
  change(selected);
}
function pair(id, relative, description) {
  const box = $(id);
  box.replaceChildren();
  for (const e of ["07", "08"]) {
    const f = document.createElement("figure"),
      tag = document.createElement("figcaption"),
      a = document.createElement("a"),
      im = document.createElement("img");
    tag.textContent = e === "07" ? "07    /    TÉMOIN" : "08    /    TIRAGE";
    a.href = relative.replace("{e}", e);
    im.src = a.href;
    im.loading = "lazy";
    im.alt = description + ", Production " + e;
    a.append(im);
    f.append(tag, a);
    box.append(f);
  }
}
const captions = {
  regime: "Allure normale · t = 4,6 à 5,8 s, hors impulsion.",
  manuel:
    "Maj · même activation à 4,217 s ; impulsion, tenue et reprise du champ.",
  tri: "Tri optimal · BAC JAUNE à 24,533 s, puis reprise. 10 images par seconde de jeu, sans interpolation.",
  course:
    "Archive au volant · une course de la grille aux résultats, 5 images par seconde de jeu. Sans coupe ni téléportation. Films muets ; cadence de capture ≠ FPS en jeu.",
};
choices(
  "clip-list",
  [
    ["regime", "01 / Régime"],
    ["manuel", "02 / Maj"],
    ["tri", "03 / Tri optimal"],
    ["course", "04 / Course intégrale"],
  ],
  "tri",
  (k) => {
    const v = $("cinema");
    v.pause();
    v.loop = k !== "course";
    v.src = "cinema/" + k + ".mp4";
    v.poster = k === "course" ? "route/08/grille.jpg" : "cinema/" + k + ".jpg";
    v.classList.toggle("full", k === "course");
    $("cinema-note").textContent = captions[k];
  },
);
choices(
  "gains",
  [
    ["0", "Témoin / 0"],
    ["0.55", "Faible / 0,55"],
    ["1.15", "Retenu / 1,15"],
    ["1.45", "Fort / 1,45"],
  ],
  "1.15",
  (k) => {
    const src =
      k === "1.15" ? "route/08/super.jpg" : "route/obturation-" + k + ".jpg";
    $("gain").src = src;
    $("gain-link").href = src;
  },
);
const teams = [
  "Canette aluminium",
  "Flacon pompe",
  "Bouteille consignée",
  "Bocal à vrac",
  "Pot thermoformé",
  "Sachet XXL",
];
const wraps = [
  ["Officiel 330", "Danger Stripes", "Damier Racing", "Split Athlétique"],
  ["Officiel Infini", "Damier Cobalt", "Ondes Hydro", "Split Blanc"],
  ["Officiel Consigne", "Rayures Émeraude", "Topo Verre", "Split Pro"],
  ["Officiel Vrac", "Damier Silo", "Sillons Grain", "Split Ambre"],
  ["Officiel Nu", "Rubans Pop", "Trame Halftone", "Split Carbone"],
  ["Officiel XXL", "Éclairs Ultra", "Ondes Souples", "Split Titan"],
];
const art = [
  "Aluminium embouti : talon, fond, double serti et languette percée.",
  "PEHD : épaule moulée, col de dosage cannelé, piston et bec creux.",
  "Verre vert : piqûre, épaule, porcelaine, joint et fil inox articulé.",
  "Verre clair, capsule moletée, bande en papier et mélange sec à plusieurs profondeurs.",
  "Pied thermoformé et jonc de lèvre ; l’opercule métallique présente son pli de pelage.",
  "Film trilaminé, soufflets latéraux, plis de tension, ourlet dorsal et soudures transversales.",
];
list(
  $("team"),
  teams.map((n, i) => [i, fmt(i + 1) + " / " + n]),
);
list(
  $("angle"),
  ["Face · 0°", "Trois-quarts · 37°", "Profil · 90°", "Dos · 180°"].map(
    (n, i) => [i, n],
  ),
);
function studio(rebuild) {
  const i = +$("team").value;
  if (rebuild)
    list(
      $("wrap"),
      wraps[i].map((n, j) => [j, n]),
    );
  const j = +$("wrap").value,
    k = +$("angle").value;
  pair(
    "pair-studio",
    `studio/{e}/${i + 1}-${j + 1}-${k}.jpg`,
    teams[i] + ", " + wraps[i][j],
  );
  $("studio-note").textContent = art[i];
  for (const e of ["07", "08"])
    $("plate" + e).href = "planches/" + e + "/equipe-" + fmt(i + 1) + ".jpg";
  $("pose08").href = "route/poses/depart-" + (i + 1) + ".jpg";
}
$("team").onchange = () => studio(true);
$("wrap").onchange = $("angle").onchange = () => studio(false);
studio(true);
const machines = [
  [
    "sertir",
    "Sertissage au quai",
    "Tiges chromées, presse-étoupes, semelle et inserts de maintien.",
  ],
  [
    "bielles",
    "Double impacteur",
    "Fourche découpée, axes clavetés, flasques du tambour.",
  ],
  [
    "robot",
    "Manipulateur de tri",
    "Couronne, chaîne de liaison, ferrures de tête et fourreau.",
  ],
  [
    "convoyeur",
    "Ligne de rouleaux",
    "Bandages, paliers, épaulements et reflets directionnels du zinc.",
  ],
  [
    "carton",
    "Colis sur table",
    "Face imprimée, plis, cannelures de coupe, adhésif et recouvrement des rabats.",
  ],
  [
    "descente",
    "Descente et voies",
    "La pente et les choix restent ceux de 07 ; vérifier la profondeur et l’accroche de la lumière.",
  ],
  [
    "portique",
    "Aplomb du départ",
    "Cadrage à l’arrêt : portique et cases inchangés. Voir aussi la grille de douze au chapitre piste.",
  ],
];
list(
  $("machine"),
  machines.map(([k, l]) => [k, l]),
);
function machine() {
  const m = machines.find(([k]) => k === $("machine").value);
  pair("pair-atelier", "atelier/{e}/" + m[0] + ".jpg", m[1]);
  $("machine-note").textContent = m[2];
}
$("machine").onchange = machine;
machine();
const sectors = [
  "Grille / les douze",
  "Lancement",
  "Compression",
  "Convoyeurs",
  "Passerelles",
  "Bras de tri",
  "Compacteur",
  "Ascension",
  "Descente",
  "Dernier tri",
];
list(
  $("sector"),
  sectors.map((n, i) => [i, i ? fmt(i) + " / " + n : n]),
);
function road() {
  const i = +$("sector").value;
  pair(
    "pair-route",
    "route/{e}/" + (i ? "secteur-" + i : "grille") + ".jpg",
    sectors[i],
  );
  $("route-note").textContent = i
    ? "Instant tiré du tour continu · joueur 01, graine 2026, préréglage Fluide."
    : "Même grille, même compte à rebours · le damier ne définit pas l’instant de départ.";
}
$("sector").onchange = road;
road();
