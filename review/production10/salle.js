"use strict";
const $ = (id) => document.getElementById(id),
  sets = {
    "Banc de rendu": [],
    "Deux rigues, à pose fixe": [],
    "Ordres de poste": [],
    "Roulage aux mêmes repères": [],
    "Atelier et affiche": [],
    "Carrosseries du paddock": [],
  };
for (const [k, title, note] of [
  [
    "A",
    "A · Grille des douze",
    "Mêmes 12 acteurs, mêmes cases. Comparer la direction de la pénombre et les contours de la grue sur le ciel.",
  ],
  [
    "B",
    "B · Cellule de transfert",
    "Le cylindre poli, les selles peintes et le tapis ne doivent pas réagir de la même façon au jour de la verrière.",
  ],
  [
    "C",
    "C · Approche",
    "Tirage normal avant le portique ; comparer les hautes lumières en incidence rasante.",
  ],
  [
    "D",
    "C · Super Boost",
    "Même prise 19 ticks plus tard. La vitesse et la prime viennent de la porte jaune, pas du laboratoire.",
  ],
])
  for (const [qual, q] of k < "C"
    ? [
        ["PERFORMANCE", "Fluide"],
        ["MEDIUM", "Moyen"],
        ["HIGH", "Élevé"],
      ]
    : [["PERFORMANCE", "Fluide"]])
    sets["Banc de rendu"].push([
      `${title} / ${q}`,
      `lab/09/${k}-${qual}-serie.jpg`,
      `lab/10/${k}-${qual}-serie.jpg`,
      note,
    ]);
for (const k of ["A", "B"])
  for (const rig of ["miel", "verriere"])
    sets["Deux rigues, à pose fixe"].push([
      `${k} · ${rig === "miel" ? "Miel" : "Verrière"} / Moyen`,
      `lab/09/${k}-MEDIUM-${rig}.jpg`,
      `lab/10/${k}-MEDIUM-${rig}.jpg`,
      "Comparaison expérimentale : la même source alternative a été appliquée aux deux lecteurs. Ce n’est pas l’éclairage par défaut de la course.",
    ]);
for (const [k, name, note] of [
  ["31", "Bassin", "La caméra observe le site depuis une position monde fixe."],
  ["32", "Porteurs", "Les deux plateaux pivotent autour de leurs embases."],
  [
    "32G",
    "Boîtier ouest",
    "La plaque rapportée 3R affleurait le carter noir. Le carter ET l’opale ont été repositionnés.",
  ],
  ["32D", "Rive opposée", "Contrôle du module droit, laissé en place."],
  [
    "33",
    "Convoyeurs",
    "Jeton 05 : de la rive droite à la travée centrale, −192 m.",
  ],
  [
    "34",
    "Double lecteur",
    "Deux rangées de diffuseurs logées dans les sous-faces, avec retour sur les jambages et le sol.",
  ],
  [
    "35",
    "Galerie de levage",
    "Jeton 09 au-dessus de l’insert de relance, à −364 m.",
  ],
  [
    "36",
    "Vire du compacteur",
    "Jeton 13 rentré à x 3,62 m, en amont de la relance.",
  ],
  [
    "37",
    "Jauges",
    "Quatre chaussures sur les deux bandes intérieures ; la voie extérieure et le retour bas sont libres.",
  ],
  [
    "38",
    "Centrage",
    "Deux navettes opposées sur le même lit à −722 m, gorge centrale fixe.",
  ],
  [
    "39",
    "Chaîne haute",
    "La chaîne et son renvoi identifient le jeton 15, et non le jeton 14 du compacteur.",
  ],
  [
    "40",
    "Tendeur",
    "Les deux fondations avaient des faces supérieures coplanaires à 10,83 m. Nouveau lit de pose mat.",
  ],
  [
    "41",
    "Plongée",
    "La traverse verte est fendue de chaque côté de la cassette de lecture.",
  ],
  [
    "atelier",
    "Manipulateur",
    "La traverse et ses paliers portent sur une selle ouverte.",
  ],
  [
    "arrivee",
    "Gare de réception",
    "Les nouveaux sheds éclairent le quai, en aval de la ligne de chronométrage.",
  ],
  [
    "hauteur",
    "Descente",
    "Contrôle des étagements et des trajectoires depuis la crête.",
  ],
  [
    "presse",
    "Presse",
    "Lecture de la transmission et des contacts sous éclairage oblique.",
  ],
])
  sets["Ordres de poste"].push([
    k + " · " + name,
    "lab/postes09/" + k + ".jpg",
    "lab/postes10/" + k + ".jpg",
    note,
  ]);
sets["Atelier et affiche"] = [
  [
    "42 · Panneau XXL",
    "studio/sachet09.jpg",
    "studio/6-1-0.jpg",
    "Même lentille de garage et vue frontale ; aucune soudure cylindrique au milieu du numéro.",
  ],
  [
    "43 · Affiche",
    "interface/titre09.jpg",
    "interface/titre.jpg",
    "Les tirages dans les onglets ont changé. Le mouvement discret sur la composition originale est visible en cabine.",
  ],
];
for (const [i, name] of [
  "Grille",
  "Chicanes",
  "Convoyeurs",
  "Levage",
  "Tri",
  "Compacteur",
  "Ascension",
  "Plongée",
  "Expédition",
  "Approche",
  "Ligne",
  "Quai",
  "Résultats",
].entries()) {
  const k =
    i < 9
      ? String(i + 1).padStart(2, "0")
      : ["approche", "ligne", "quai", "resultats"][i - 9];
  sets["Roulage aux mêmes repères"].push([
    k + " · " + name,
    `conduite09/${k}.jpg`,
    `conduite/${k}.jpg`,
    "Même marque de conduite au clavier. 09 est le négatif publié (sa lentille de tirage était calée sur le témoin 08) ; 10 utilise son cadrage de course ordinaire. Pour comparer des lentilles strictement identiques, choisir le banc ou les ordres de poste.",
  ]);
}
for (const [i, body] of [
  "Aluminium",
  "Pompe",
  "Consigne",
  "Vrac",
  "Opercule",
  "Film XXL",
].entries()) {
  const n = i + 1;
  for (const [label, k] of [
    ["Face", `${n}-1-0`],
    ["Trois quarts", `${n}-1-1`],
    ["Profil", `${n}-1-2`],
    ["Dos", `${n}-1-3`],
    ["Fermeture", `detail-${n}`],
    ["Livrée 02", `${n}-2-1`],
    ["Livrée 03", `${n}-3-1`],
    ["Livrée 04", `${n}-4-1`],
  ]) {
    sets["Carrosseries du paddock"].push([
      `0${n} / ${body} · ${label}`,
      `studio09/${k}.jpg`,
      `studio/${k}.jpg`,
      "Photographies dans le garage WebGL : même échelle, azimut et optique entre éditions. Le détail de fermeture est un grossissement à part. Ne pas confondre avec les portraits détourés du sélecteur.",
    ]);
  }
}
const option = (name, value) => new Option(name, value);
for (const g of Object.keys(sets)) $("group").add(option(g, g));
function load() {
  const [name, a, b, note] = sets[$("group").value][+$("pick").value];
  $("old").src = $("orig").href = a;
  $("new").src = $("final").href = b;
  $("label").textContent = name;
  $("explain").textContent = note;
}
function options() {
  const items = sets[$("group").value];
  $("pick").replaceChildren(...items.map(([name], i) => option(name, i)));
  if ($("group").value === "Banc de rendu") $("pick").value = "1";
  load();
}
$("group").onchange = options;
$("pick").onchange = load;
$("cut").oninput = () => {
  const n = $("cut").value;
  $("old").style.clipPath = `inset(0 ${100 - n}% 0 0)`;
  $("blade").style.left = n + "%";
};
options();
const roll = [
  ["course", "Course intégrale"],
  ["depart", "Départ · 09/10"],
  ["normal", "Régime · 09/10"],
  ["propulsion", "Propulsion"],
  ["tri", "Bon geste"],
  ["soufflets", "XXL · 360°"],
  ["affiche", "Affiche"],
];
for (const [k, title] of roll) {
  const btn = document.createElement("button");
  btn.textContent = title;
  btn.setAttribute("aria-pressed", String(k === "course"));
  btn.onclick = () => {
    for (const b of $("films").children)
      b.setAttribute("aria-pressed", String(b === btn));
    $("chapMenu").hidden = k !== "course";
    $("projector").src = `films/${k}.mp4`;
    $("projector").removeAttribute("poster");
    $("projector").load();
  };
  $("films").append(btn);
}
function route() {
  const q = $("routeQual").value;
  $("route").replaceChildren();
  for (const [i, n] of [
    "Grille",
    "Chicanes",
    "Convoyeurs",
    "Levage",
    "Tri",
    "Compacteur",
    "Ascension",
    "Plongée",
    "Expédition",
    "Approche",
    "Ligne",
    "Quai",
    "Résultats",
  ].entries()) {
    if (q !== "PERFORMANCE" && i >= 9) break;
    const k =
      i < 9
        ? String(i + 1).padStart(2, "0")
        : ["approche", "ligne", "quai", "resultats"][i - 9];
    const a = document.createElement("a");
    a.href = "conduite/" + k + (q === "PERFORMANCE" ? "" : "-" + q) + ".jpg";
    a.innerHTML = `<img loading="lazy" src="${a.href}" alt="${n}"><span>${String(i + 1).padStart(2, "0")} / ${n}</span>`;
    $("route").append(a);
  }
}
$("routeQual").onchange = route;
route();
for (let s = 0; s < 4; s++)
  for (let f = 1; f <= 6; f++) {
    const a = document.createElement("a");
    a.href = `../../assets/art/day10/portraits/${String(f).padStart(2, "0")}-${s}.webp`;
    a.innerHTML = `<img loading="lazy" src="${a.href}" alt="Faction ${f}, livrée ${s + 1}">`;
    $("press").append(a);
  }

// Chapter offsets refer to frames in the continuous take, not raceTime (the
// visible countdown and result hold are part of the movie).
fetch("qa/chapitres.json")
  .then((r) => {
    if (!r.ok) throw Error(r.status);
    return r.json();
  })
  .then((rows) => {
    for (const { title, at } of rows) {
      const b = document.createElement("button");
      b.textContent = `${Math.floor(at / 60)}:${String(Math.floor(at) % 60).padStart(2, "0")} · ${title}`;
      b.dataset.time = at;
      b.onclick = () => {
        const v = $("projector"),
          jump = () => (v.currentTime = at);
        if (v.readyState) jump();
        else v.addEventListener("loadedmetadata", jump, { once: true });
      };
      $("chapters").append(b);
    }
  })
  .catch(() => {
    $("chapMenu").hidden = true;
  });
