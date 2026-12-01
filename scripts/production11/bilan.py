"""Match release plates by identity and pose before calculating any gain."""

from pathlib import Path
import json, math

D = Path(__file__).resolve().parents[2] / "review/production11"
Q = D / "qa"


def load(k):
    return json.loads((Q / f"{k}.json").read_text())


def ident(r):
    return (r["k"], r["q"])


def emit(k, v):
    (Q / f"{k}.json").write_text(json.dumps(v, ensure_ascii=False, indent=2) + "\n")


def eq(a, b):
    if isinstance(a, list):
        return len(a) == len(b) and all(eq(x, y) for x, y in zip(a, b))
    return (
        math.isclose(a, b, abs_tol=1e-8, rel_tol=0) if isinstance(a, float) else a == b
    )


j = load("postes-11")
baseline = load("postes-10")
garage = load("garage-10")
old = {ident(r): r for r in baseline["rows"] if not r["k"].startswith("E-")}
old.update({ident(r): r for r in garage["rows"]})
assert len(old) == len(j["rows"]) == 23 and len(set(map(ident, j["rows"]))) == 23
for run in [j, baseline, garage]:
    assert (
        run["meta"]["device"] == j["meta"]["device"]
        and run["browser"] == j["browser"]
        and run["meta"]["dpr"] == 1
        and not run["errors"]
    )
keys = [
    "p50",
    "p95",
    "p99",
    "calls",
    "tris",
    "targetPasses",
    "visibleTextureBytes",
    "residentTextures",
    "heap",
]
pairs = []
for r in j["rows"]:
    before = old[ident(r)]
    assert r["glError"] == 0
    for key in ["eye", "rot", "fov", "time", "phase", "actors", "buffer", "lens"]:
        assert eq(before[key], r[key]), (r["k"], key, before[key], r[key])
    assert r["buffer"] == [704, 396] and len(r["ms"]) == len(before["ms"]) == 5
    pairs.append(
        dict(
            k=r["k"],
            q=r["q"],
            old={k: before[k] for k in keys},
            new={k: r[k] for k in keys},
            gain=round(100 * (1 - r["p50"] / before["p50"]), 1),
        )
    )
labels = {
    "A": "Grille et bras",
    "B": "Atelier de sertissage",
    "C-tri": "Sortie du tri / Super Boost",
    "D-quai": "Quai d’arrivée",
    "E-bocal": "Garage / bocal 04",
    "C-normal": "Allure normale",
    "C-maj": "Boost manuel",
    "C-pente": "Descente",
    "E-1": "Garage / canette 01",
    "E-2": "Garage / flacon 02",
    "E-3": "Garage / PET 03",
    "E-5": "Garage / pot 05",
    "E-6": "Garage / XXL 06",
}
qual = {"HIGH": "Showcase", "MEDIUM": "Équilibré", "PERFORMANCE": "Fluide"}
emit(
    "paires",
    {
        "source10": baseline["meta"]["build"]["sourceRevision"],
        "source11": j["meta"]["build"]["sourceRevision"],
        "labels": labels,
        "qual": qual,
        "pairs": pairs,
    },
)
fmt = lambda n: f"{n:,.0f}".replace(",", " ")
mib = lambda n: f"{n/1048576:.1f}"
text = [
    "# Comparaison par poste",
    "",
    "Chromium "
    + j["browser"]
    + ", ANGLE Vulkan SwiftShader, 704 × 396 pixels CSS **et** internes, DPR 1. Poses, corps, rangs, temps, optique, tampon et enveloppe de vitesse vérifiés dans `bilan.py`. Seed 2026. Conduite clavier pour C et D ; pas de plan de caméra de substitution. B est le poste industriel du laboratoire 10. Le bocal est bien la faction 04, pas le pot 05 du premier repérage.",
    "",
    "## Temps d’image bloqué (ms), pas des FPS",
    "",
    "Un dessin de chauffe puis cinq dessins terminés par lecture d’un pixel **dans le banc uniquement**. P95 et P99 désignent ici le maximum des cinq (pas une estimation fiable du centile de toute une course). Un gain positif est un temps plus court. Ne pas additionner les gains, ni confondre les qualités.",
    "",
    "| Poste | Profil | 10 : P50 / P95 / P99 | 11 : P50 / P95 / P99 | Gain P50 | Appels 10 → 11 | Triangles 10 → 11 | Cibles¹ 10 → 11 |",
    "|---|---|---:|---:|---:|---:|---:|---:|",
]
for p in sorted(
    pairs, key=lambda p: (list(labels).index(p["k"]), list(qual).index(p["q"]))
):
    a, b = p["old"], p["new"]
    time = lambda r: " / ".join(fmt(r[k]) for k in ["p50", "p95", "p99"])
    text.append(
        f"| {labels[p['k']]} | {qual[p['q']]} | {time(a)} | {time(b)} | {p['gain']:+.1f} % | {a['calls']} → {b['calls']} | {fmt(a['tris'])} → {fmt(b['tris'])} | {a['targetPasses']} → {b['targetPasses']} |"
    )
text += [
    "",
    "¹ Changements de cible successifs observés, écran inclus ; **pas** un compteur de toutes les passes internes du pilote. La lentille peut redessiner le même écran ; ses appels sont comptés. État fixe, shaders et résolutions effectifs : [10](qa/postes-10.json), [tournette 10 corrigée](qa/garage-10.json), [11](qa/postes-11.json). Chaque ligne brute conserve les cinq temps et les temps de soumission JS, les huit premiers postes géométriques, matrices de prise de vue, rangs et position des acteurs.",
    "",
    "## Mémoire : ne pas confondre trois compteurs",
    "",
    "À la grille : estimation en Mio des textures des matériaux visibles (dimensions × octets/texel × mipmaps, sources partagées dédoublonnées ; inclut l’environnement). Ce n’est **pas** la VRAM totale : hors textures ajoutées par uniformes, RT, géométrie et allocations du pilote. La 11 ajoute notamment le champ RGBA8 de 8,44 Mio et la sonde compacte de 0,56 Mio ; le grand CubeUV RGB9_E5 fait 3 Mio. Les PNG intermédiaires sont relâchés. `renderer.info.memory.textures` est un nombre de textures résidentes, pas une taille. Le heap JS est celui fourni par Chromium, arrondi par l’agent utilisateur ; ce n’est pas la mémoire de la carte graphique.",
    "",
    "| Profil | Textures visibles 10 → 11 (Mio) | Résidentes 10 → 11 (nombre) | Heap JS 10 → 11 (Mio) |",
    "|---|---:|---:|---:|",
]
for p in pairs:
    if p["k"] == "A":
        a, b = p["old"], p["new"]
        text.append(
            f"| {qual[p['q']]} | {mib(a['visibleTextureBytes'])} → {mib(b['visibleTextureBytes'])} | {a['residentTextures']} → {b['residentTextures']} | {mib(a['heap'])} → {mib(b['heap'])} |"
        )
(D / "postes.md").write_text("\n".join(text) + "\n")
