(async () => {
  const $ = (s) => document.querySelector(s),
    rows = await (await fetch("prises.json")).json(),
    sel = $("#station"),
    wrap = $("#pair"),
    slider = $("#split");
  for (const [i, r] of rows.entries())
    sel.add(
      new Option(`${String(i + 1).padStart(2, "0")} / ${r[1]} — ${r[2]}`, i),
    );
  function pick(n) {
    n = (n + rows.length) % rows.length;
    const [key, sector, title, description, detail] = rows[n];
    sel.value = String(n);
    $("#avant").src = $("#old").href = `avant/${key}.jpg`;
    $("#apres").src = $("#full").href = `apres/${key}.jpg`;
    $("#organe").src = `atelier/${detail}.jpg`;
    $("#sector").textContent = sector;
    $("#title").textContent = title;
    $("#comment").textContent = description;
    document.querySelector("details").open = false;
  }
  slider.oninput = () => wrap.style.setProperty("--split", slider.value + "%");
  $("#prev").onclick = () => pick(+sel.value - 1);
  $("#next").onclick = () => pick(+sel.value + 1);
  sel.onchange = () => pick(+sel.value);
  pick(0);
  const film = await (await fetch("qa/film.json")).json(),
    v = $("#rouler video");
  for (const [title, z] of [
    ["Galeries", -295],
    ["Robots", -440],
    ["Compacteur", -604],
    ["Palier 07", -844],
    ["Quai", -1154],
    ["Sprint", -1285],
  ]) {
    const at = film.rows.findIndex((r) => r[2] <= z) / 10;
    if (at < 0) continue;
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = title + " · " + Math.floor(at) + " s";
    b.onclick = () => {
      v.currentTime = at;
      v.play().catch(() => {});
    };
    $("#chapitres").append(b);
  }
})().catch((e) => {
  console.error("Registre non chargé", e);
  document.querySelector(".note").textContent =
    "Ouvrir ce registre via le serveur du jeu, ou consulter README.md sur GitHub.";
});
