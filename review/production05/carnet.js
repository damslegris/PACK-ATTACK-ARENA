"use strict";
(async () => {
  const $ = (s) => document.querySelector(s);
  const get = async (path) => {
    const r = await fetch(path);
    if (!r.ok) throw Error(path);
    return r.json();
  };
  const [takes, book, chapters, stats] = await Promise.all([
    get("prises.json"),
    get("avant/observations.json"),
    get("chapitres.json"),
    get("qa/comparaison.json"),
  ]);
  let i = 0,
    edition = "apres";
  const select = $("#stations");
  for (const [k, [, sector, title]] of takes.entries()) {
    const opt = new Option(`${sector} · ${title}`, String(k));
    select.add(opt);
  }
  function show() {
    const [id, , title, note] = takes[i],
      witness = book.rows.find((r) => r.id === id),
      old = edition === "avant",
      pic = `${edition}/${id}.jpg`;
    select.value = String(i);
    $("#plate").src = pic;
    $("#plate").alt =
      `Production ${old ? "04" : "05"} : ${title}, même caméra de poursuite.`;
    $("#original").href = pic;
    $("#stitle").textContent = title;
    $("#snote").textContent = note;
    $("#badge").textContent = old ? "04" : "05";
    $("#meter").textContent = `${Math.round(-witness.z)} m`;
    $("#old").setAttribute("aria-pressed", String(old));
    $("#new").setAttribute("aria-pressed", String(!old));
  }
  select.onchange = () => {
    i = Number(select.value);
    show();
  };
  $("#prev").onclick = () => {
    i = (i + takes.length - 1) % takes.length;
    show();
  };
  $("#next").onclick = () => {
    i = (i + 1) % takes.length;
    show();
  };
  $("#old").onclick = () => {
    edition = "avant";
    show();
  };
  $("#new").onclick = () => {
    edition = "apres";
    show();
  };
  show();
  const film = $("#film");
  for (const ch of chapters) {
    const button = document.createElement("button");
    button.textContent = `${ch.at.toFixed(1).replace(".", ",")} s · ${ch.title}`;
    button.onclick = () => {
      film.currentTime = ch.at;
      film.play().catch(() => {});
    };
    $("#chapters").append(button);
  }
  const fmt = new Intl.NumberFormat("fr-CH", { maximumFractionDigits: 2 });
  for (const [label, value] of [
    ["Temps médian (s)", (s) => s.finishTimes.p50],
    ["Contacts avec les machines et obstacles", (s) => s.cpuImpacts],
    ["Retours au checkpoint", (s) => s.cpuResets],
    [
      "Dépassements entre rivaux, sortie du tri",
      (s) => s.windows["Sortie des trois portiques"].rivals,
    ],
    [
      "Paires inversées sur la ligne, depuis 1 287 m",
      (s) => s.pairReversalsToFinish[1287] ?? 0,
    ],
    [
      "Paires inversées sur la ligne, depuis 1 320 m",
      (s) => s.pairReversalsToFinish[1320] ?? 0,
    ],
  ]) {
    const tr = document.createElement("tr"),
      th = document.createElement("th");
    th.scope = "row";
    th.textContent = label;
    tr.append(th);
    for (const ed of ["04", "05"]) {
      const td = document.createElement("td");
      td.textContent = fmt.format(value(stats[ed]));
      tr.append(td);
    }
    $("#board tbody").append(tr);
  }
})().catch(() => {
  document.querySelector("#snote").textContent =
    "Pour comparer les prises, ouvrir ce carnet depuis le serveur du jeu. Les deux films restent accessibles ci-dessous.";
});
