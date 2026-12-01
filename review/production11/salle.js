"use strict";
(async () => {
  const res = await fetch("qa/paires.json");
  if (!res.ok) throw Error("Les mesures ne sont pas disponibles.");
  const d = await res.json(),
    el = (id) => document.getElementById(id),
    nf = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
  let station = "A",
    quality = "HIGH";
  const ks = {
    A: "01 · Grille",
    B: "02 · Industrie",
    "C-tri": "03 · Super Boost",
    "D-quai": "04 · Arrivée",
    "E-bocal": "05 · Garage",
  };
  function buttons(id, options, click) {
    for (const [k, name] of Object.entries(options)) {
      const b = document.createElement("button");
      b.textContent = name;
      b.dataset.key = k;
      b.onclick = () => {
        click(k);
        view();
      };
      el(id).append(b);
    }
  }
  function view() {
    const r = d.pairs.find((r) => r.k === station && r.q === quality);
    el("station-title").textContent = d.labels[station];
    for (const [id, value] of [
      ["stations", station],
      ["qualities", quality],
    ])
      for (const b of el(id).children)
        b.setAttribute("aria-pressed", String(b.dataset.key === value));
    for (const [id, release, s] of [
      ["before", "10", r.old],
      ["after", "11", r.new],
    ]) {
      const url = `images/${release}/${station}-${quality}-reference.jpg`;
      el(id).src = el(id + "-link").href = url;
      el(id).alt =
        `${d.labels[station]} · ${d.qual[quality]} · Production ${release}`;
      el(id + "-ms").textContent = nf.format(s.p50) + " ms";
    }
    el("stats").replaceChildren(
      ...[r.old, r.new].map((s, i) => {
        const tr = document.createElement("tr");
        for (const t of [
          i ? "11" : "10",
          s.p50,
          s.p95,
          s.p99,
          s.calls,
          s.tris,
          s.targetPasses,
        ]) {
          const td = document.createElement("td");
          td.textContent = nf.format(t);
          tr.append(td);
        }
        return tr;
      }),
    );
    el("delta").textContent =
      (r.gain >= 0 ? "−" : "+") + nf.format(Math.abs(r.gain)) + " %";
    el("note").textContent =
      `de temps médian par image bloquée · ${d.qual[quality]} contre le profil correspondant en 10. Ce n’est pas une mesure de FPS.`;
  }
  buttons("stations", ks, (k) => (station = k));
  buttons("qualities", d.qual, (k) => (quality = k));
  view();
})().catch(
  (e) => (document.getElementById("station-title").textContent = e.message),
);
