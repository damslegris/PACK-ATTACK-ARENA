const $ = (id) => document.getElementById(id);
const [items, { rows }] = await Promise.all(
  ["manifest.json", "avant/prises.json"].map((url) =>
    fetch(url).then((r) => {
      if (!r.ok) throw Error(url);
      return r.json();
    }),
  ),
);
let id = Number(location.hash.slice(1)) || 20,
  mode = "apres";
function display() {
  const item = items.find((v) => v.id === id) ?? items[0],
    pose = rows.find((v) => v.ref === item.id);
  id = item.id;
  const src = `${mode}/${id}.jpg`,
    camera =
      mode === "reperes"
        ? "LECTURE MAC"
        : mode === "avant"
          ? "TÉMOIN 06"
          : "ÉDITION 07";
  $("title").textContent = item.name;
  $("co").textContent = `PLAN ${id} · ACTION ${item.span}`;
  $("anchor").textContent = item.anchor;
  $("change").textContent = item.change;
  $("note").textContent = item.note;
  $("photo").src = src;
  $("photo").alt = `${camera} — repère ${id} : ${item.name}`;
  $("full").href = $("src").href = src;
  $("lens").textContent = camera;
  $("caption").textContent =
    mode === "reperes"
      ? `MAC · HUD ${item.hud}`
      : `Caméra de course · station ${pose.s.toLocaleString("fr-CH")} m · x ${pose.x.toLocaleString("fr-CH")} m`;
  for (const el of $("stations").children)
    el.setAttribute("aria-pressed", String(+el.dataset.id === id));
  for (const el of document.querySelectorAll("[data-mode]"))
    el.setAttribute("aria-pressed", String(el.dataset.mode === mode));
}
for (const it of items) {
  const b = document.createElement("button");
  b.dataset.id = it.id;
  b.textContent = it.id;
  b.setAttribute("aria-label", `Prise ${it.id} — ${it.name}`);
  b.onclick = () => {
    id = it.id;
    history.replaceState(null, "", "#" + id);
    display();
  };
  $("stations").append(b);
}
for (const el of document.querySelectorAll("[data-mode]"))
  el.onclick = () => {
    mode = el.dataset.mode;
    display();
  };
display();
// Seek in each delivered clip's timeline, not race time or the source PNG.
const cuts = await fetch("qa/media.json").then((r) => r.json());
function project(v, t) {
  for (const other of document.querySelectorAll("video"))
    if (other !== v) other.pause();
  v.currentTime = t;
  v.scrollIntoView({ block: "center" });
  v.play().catch(() => v.focus());
}
$("cut").onclick = () => {
  const name = items.find((v) => v.id === id).film;
  project($(name), cuts[name].chapters.find((c) => c.refs.includes(id)).t);
};
$("cut").hidden = false;
for (const c of cuts["camera-dieu"].chapters) {
  const li = document.createElement("li"),
    b = document.createElement("button");
  b.textContent = c.name;
  b.onclick = () => project($("dieu"), c.t);
  li.append(b);
  $("chapters").append(li);
}

$("strike").onclick = () =>
  project($("impacteurs"), cuts.impacteurs.chapters[1].t);
