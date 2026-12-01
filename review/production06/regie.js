const $ = (id) => document.getElementById(id);
const [items, { rows }] = await Promise.all(
  ["manifest.json", "avant/prises.json"].map((url) =>
    fetch(url).then((r) => {
      if (!r.ok) throw Error(url);
      return r.json();
    }),
  ),
);
let id = Number(location.hash.slice(1)) || 12,
  mode = "apres";
function display() {
  const item = items.find((v) => v.id === id) ?? items[0],
    pose = rows.find((v) => v.ref === item.id);
  id = item.id;
  const src = `${mode}/${id}.jpg`,
    camera =
      mode === "references"
        ? "LECTURE MAC"
        : mode === "avant"
          ? "TÉMOIN 05"
          : "CANDIDAT 06";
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
    mode === "references"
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
// Seek in film time, not in the source race clock (there are eight cuts).
const [lap, desk] = await Promise.all(
  ["qa/montage.json", "qa/demonstration.json"].map((url) =>
    fetch(url).then((r) => r.json()),
  ),
);
function project(v, time) {
  for (const other of document.querySelectorAll("video"))
    if (other !== v) other.pause();
  v.currentTime = time;
  v.scrollIntoView({ block: "center" });
  v.play().catch(() => v.focus());
}
$("cut").onclick = () =>
  project($("course"), lap.frames.findIndex((f) => f.ref === id) / lap.fps);
$("cut").hidden = false;
for (const c of desk.chapters) {
  const li = document.createElement("li"),
    button = document.createElement("button");
  button.textContent = c.name;
  button.onclick = () => project($("solo"), c.s);
  li.append(button);
  $("chapters").append(li);
}
