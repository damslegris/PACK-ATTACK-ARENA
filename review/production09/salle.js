"use strict";
const get = (id) => document.getElementById(id);
const objects = [
  "01 · Canette",
  "02 · Pompe",
  "03 · Consigne",
  "04 · Bocal",
  "05 · Pot nu",
  "06 · Sachet XXL",
];
const studio = [
  "Face",
  "Trois-quarts",
  "Profil",
  "Dos",
  "Fermeture en détail",
  "Livrée 02",
  "Livrée 03",
  "Livrée 04",
];
const track = [
  ["01", "01 · Grille lancée"],
  ["02", "02 · Presses"],
  ["03", "03 · Convoyeurs"],
  ["04", "04 · Forge"],
  ["05", "05 · Tri robotisé"],
  ["06", "06 · Transfert"],
  ["07", "07 · Ascension"],
  ["08", "08 · Descente"],
  ["09", "09 · Sprint"],
  ["approche", "Approche de la gare"],
  ["ligne", "Franchissement"],
  ["quai", "Dégagement"],
  ["resultats", "Résultats"],
];
const works = [
  ["portique", "Portique de départ"],
  ["sertir", "Sertisseuse"],
  ["convoyeur", "Table et rouleaux"],
  ["bielles", "Impacteur"],
  ["robot", "Poste de tri"],
  ["carton", "Carton de transport"],
  ["descente", "Vue de la descente"],
];
const select = (el, items) =>
  el.replaceChildren(
    ...items.map(([v, label]) => new Option(label, String(v))),
  );
select(
  get("body"),
  objects.map((label, i) => [i + 1, label]),
);
function change() {
  const type = get("collection").value;
  get("body-label").hidden = type !== "studio";
  select(
    get("proof"),
    type === "studio"
      ? studio.map((s, i) => [i, s])
      : type === "piste"
        ? track
        : works,
  );
  if (type === "piste") get("proof").value = "approche";
  render();
}
function render() {
  const type = get("collection").value,
    f = get("body").value,
    i = get("proof").value;
  let filename = i,
    note;
  if (type === "studio") {
    const q = Number(i);
    filename =
      q < 4 ? `${f}-1-${q}` : q === 4 ? `detail-${f}` : `${f}-${q - 3}-1`;
    note = `${objects[f - 1]} · ${studio[q]}. Même socle et lumière, 29° en Moyen. La fermeture utilise sa propre distance macro.`;
  } else if (type === "piste") {
    note =
      "Même graine, même pilote, même station et même visée photographique (sauf écran de résultats). Le film montre la poursuite réelle.";
  } else
    note =
      "Régie de piste, 48°, qualité Moyen. Caméra et horloge de l’outil fixées aux deux éditions ; ce n’est pas une vue au volant.";
  for (const [e, id] of [
    ["08", "old"],
    ["09", "new"],
  ]) {
    const path = `${type}/${e}/${filename}.jpg`;
    get(id).src = path;
    get(id).alt =
      `Production ${e} — ${get("proof").selectedOptions[0].text}${type === "studio" ? " — " + objects[f - 1] : ""}`;
    get(id + "-link").href = path;
  }
  get("count").textContent =
    `${String(get("proof").selectedIndex + 1).padStart(2, "0")} / ${String(get("proof").length).padStart(2, "0")}`;
  get("desc").textContent = note;
}
get("collection").addEventListener("change", change);
for (const id of ["body", "proof"]) get(id).addEventListener("change", render);
for (const [id, sign] of [
  ["prev", -1],
  ["next", 1],
])
  get(id).addEventListener("click", () => {
    const el = get("proof");
    el.selectedIndex = (el.selectedIndex + sign + el.length) % el.length;
    render();
  });
change();
const films = [
  [
    "tri",
    "Sortie de tri",
    "08 à gauche, 09 à droite. Du passage au jaune au retour du champ. 10 images/s.",
  ],
  [
    "manuel",
    "Impulsion Maj",
    "Même commande au clavier et même accélération. Comparer la bascule, les rives et le rappel.",
  ],
  [
    "regime",
    "Allure normale",
    "Sans impulsion : retour de la chaussée et du cadre à leur aspect de croisière.",
  ],
  [
    "rafale",
    "Quatre réglages",
    "Haut : option Mouvement réduit et gain 0,55. Bas : 1,15 livré et 1,45. Les quatre images suivent les mêmes commandes à 10 Hz.",
  ],
  [
    "course",
    "Course intégrale",
    "Un seul départ, douze partants, neuf secteurs et le tableau des résultats. Prise muette à 5 images/s, 60 pas de simulation/s.",
  ],
];
function project(i) {
  const [key, , note] = films[i];
  const video = get("movie");
  video.pause();
  video.src = `cinema/${key}.mp4`;
  video.poster =
    key === "course"
      ? "piste/09/ligne.jpg"
      : key === "rafale"
        ? "planches/rafale.jpg"
        : `mouvement/${{ tri: "super", manuel: "impulsion", regime: "regime" }[key]}.jpg`;
  get("filmnote").textContent = note;
  document
    .querySelectorAll("#films button")
    .forEach((b, n) => b.setAttribute("aria-pressed", String(i === n)));
}
films.forEach(([k, label], i) => {
  const b = document.createElement("button");
  const n = document.createElement("b");
  n.textContent = String(i + 1).padStart(2, "0");
  b.append(n, document.createTextNode(label));
  b.addEventListener("click", () => project(i));
  get("films").append(b);
});
project(0);
