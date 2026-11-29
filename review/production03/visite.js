const seams = [
  [
    "01-02",
    "Réception → presses",
    "Les joues d’amenée se resserrent après la réception. Le moteur reste sur le flanc ; la grille et la première balayeuse restent dégagées.",
  ],
  [
    "02-03",
    "Presse → répartiteur",
    "Deux bouches coniques et leur gaine habillent le changement de niveau. L’ouverture basse laisse voir les cassettes et le choix express.",
  ],
  [
    "03-04",
    "Répartiteur → levage",
    "Le câble relie le magasin à droite au tambour de retour à gauche. La perspective des ponts mobiles reste ouverte sous le portique.",
  ],
  [
    "04-05",
    "Levage → contrôle",
    "Le sas passe d’une galerie vitrée à trois traverses espacées. Les baies laissent entrer la lumière de la halle et n’empiètent pas sur les robots.",
  ],
  [
    "05-06",
    "Tri → dépoussiérage",
    "Le collecteur couvre l’ancienne étendue de dalles. Les trois cyclones à droite et le local filtrant à gauche encadrent la première matrice.",
  ],
  [
    "06-07",
    "Compacteur → ascension",
    "Le banc de tension ferme le côté nu du palier. Les câbles du tambour et la galerie vitrée conduisent au pied des chaînes.",
  ],
  [
    "07-08",
    "Sommet → descente",
    "Aucune traverse nouvelle devant la plongée : le socle d’évents cadre le bas du champ et la batterie de récupération termine l’horizon sur le côté.",
  ],
  [
    "08-09",
    "Descente → messagerie",
    "Le faisceau des colis passe en diagonale sous le tablier. Les piédroits sont aux culées, pas dans la voie ; en bas, les baies montrent les canalisations, pas la plaine.",
  ],
];
const $ = (s) => document.querySelector(s);
function select(i) {
  const [id, n, c] = seams[i];
  for (const [sel, dir, label] of [
    ["#old", "before", "02"],
    ["#now", "after", "03"],
  ]) {
    const im = $(sel);
    im.src = `${dir}/${id}.jpg`;
    im.alt = `${label} — ${n}`;
  }
  $("#fullOld").href = $("#old").src;
  $("#fullNew").href = $("#now").src;
  $("#name").textContent = n;
  $("#caption").textContent = c;
  document
    .querySelectorAll("nav button")
    .forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
}
seams.forEach(([id, n], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = id.replace("-", " → ");
  b.title = n;
  b.onclick = () => select(i);
  $("#seuils").append(b);
});
select(4);
function showCut() {
  const cut = $("#cut"),
    share = Number(cut.value);
  $(".plate").style.setProperty("--cut", share + "%");
  $(".tag.l").hidden = share < 8;
  $(".tag.r").hidden = share > 92;
  cut.setAttribute(
    "aria-valuetext",
    `${share} % du témoin 02 ; ${100 - share} % de la livraison 03`,
  );
}
$("#cut").oninput = showCut;
showCut();
const routes = [
  [
    "M6 / Reprise du compacteur",
    "21 / 66 bots sur le lit bas",
    "Le ruban prend à gauche avant la presse, décale le paquet puis descend sur les rouleaux. Le lit principal garde la place pour doubler.",
    [
      ["compacteur-bis-682", "Prélèvement"],
      ["compacteur-bis-701", "Au fond du lit"],
      ["compacteur-principal-701", "Lit principal"],
      ["compacteur-retour", "Réinsertion"],
    ],
  ],
  [
    "E7 / Chaîne du palonnier",
    "49 / 66 sur la chaîne haute",
    "La couronne accélère entre les convoyeurs latéraux. Un joint de 3,40 m exige un véritable envol ; les escaliers n’en exigent pas.",
    [
      ["palonnier-bis-873", "Montée centrale"],
      ["palonnier-bis-890", "À la lèvre"],
      ["palonnier-bis-896", "En vol"],
      ["palonnier-principal-875", "Depuis le flanc"],
      ["palonnier-retour", "Retour sur le palier"],
      ["palonnier-rival", "Rival sur l’autre voie"],
    ],
  ],
  [
    "Q9 / Ciseaux de messagerie",
    "33 / 66 passages bas de bout en bout",
    "À gauche, le lit plonge et passe à droite sous le quai. En surface on traverse sur le tablier large. Les deux niveaux valident le même checkpoint.",
    [
      ["ciseaux-bis-1127", "Entrée de la tranchée"],
      ["ciseaux-bis-1149", "Sous le tablier"],
      ["ciseaux-bis-1167", "Remontée"],
      ["ciseaux-principal-1146", "Voie supérieure"],
      ["ciseaux-retour", "Quai commun"],
      ["ciseaux-rival", "Rival sur le quai à la sortie"],
    ],
  ],
];
for (const [title, count, caption, shots] of routes) {
  const el = document.createElement("article");
  el.className = "route";
  const h = document.createElement("h3");
  h.textContent = title;
  el.append(h);
  const b = document.createElement("strong");
  b.className = "badge";
  b.textContent = count;
  el.append(b);
  const p = document.createElement("p");
  p.textContent = caption;
  el.append(p);
  const div = document.createElement("div");
  div.className = "shots";
  for (const [id, label] of shots) {
    const a = document.createElement("a"),
      im = document.createElement("img");
    a.href = `routes/${id}.jpg`;
    im.src = a.href;
    im.alt = label;
    im.loading = "lazy";
    a.append(im, label);
    div.append(a);
  }
  el.append(div);
  $("#routes").append(el);
}

// Real seek points in the one continuous media file; the links also work
// without JS or when the embedded reader has not loaded metadata yet.
for (const a of document.querySelectorAll('.chapters a[href*="#t="]'))
  a.addEventListener("click", (event) => {
    const v = document.querySelector("video");
    if (!Number.isFinite(v.duration)) return;
    event.preventDefault();
    v.currentTime = Number(a.hash.slice(3));
    v.play().catch(() => {});
  });
