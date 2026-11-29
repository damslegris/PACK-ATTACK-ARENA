# PACK ATTACK® — RAPPORT DE PERFORMANCE, QA & VALIDATION 12 COMPÉTITEURS (PASS 2)

> Initial production archive. For V2 implementation and measurements, see [Production V2](PRODUCTION_V2.md).

## 1. Synthèse de Validation Technique & Gameplay

L’intégralité de la mise à niveau visuelle **Pass 2** a été testée directement dans le build jouable réel via Chromium headless + WebGL (`1920×1080`) servi sur `http://0.0.0.0:8080` :

- **Erreurs Console JavaScript / WebGL :** `0`
- **Erreurs Réseau / HTTP (`4xx` / `5xx`) :** `0` (100 % des `.glb`, `.png`, `.ttf`, `.mp3` et `.js` chargés localement en `200 OK`)
- **Intégrité Non-Humanoïde des 6 Factions :** `100 %` vérifiée visuellement sur `03_hero_roster.png` et `04_skin_system.png` (aucun œil, bouche, visage ni membre ajouté).

---

## 2. Télémétrie Rendu WebGL Temps Réel (`1920×1080`, Preset `HIGH`, Ombres `2048×2048`)

Grâce au **batching statique par matériau** (`prepareWorldGeo` + `mergeGeometries` dans `TriOrDieBuilder.ts`), plus de `900` volumes architecturaux chanfreinés et assemblages `industrial_kit.glb` sont fusionnés en quelques appels de dessin GPU :

| Vue / Section du Parcours | Appels de Dessin (`calls`) Pass 1 &rarr; Pass 2 | Triangles (`tris`) | Géométries GPU (`geos`) | Textures GPU (`tex`) |
|---|---:|---:|---:|---:|
| `06_gameplay_start_camera.png` (Vue globale 1,4 km `-Z`) | `1 593` &rarr; **`739`** (`-54 %`) | `341 588` | `272` | `55` |
| `12_conveyors_and_viaducts.png` (Sec 03 Convoyeurs) | — &rarr; **`540`** | `308 212` | `273` | `55` |
| `07_robotic_sorting_factory.png` (Sec 05 Usine CITEO) | `935` &rarr; **`440`** (`-53 %`) | `296 854` | `274` | `55` |
| `08_mechanical_ascent.png` (Sec 07 Ascension +32 m) | `631` &rarr; **`312`** (`-51 %`) | `277 492` | `276` | `55` |
| `09_crushing_descent.png` (Sec 08 Descente Écrasante) | `409` &rarr; **`222`** (`-46 %`) | `262 008` | `277` | `55` |
| `10_finish_line.png` (Sec 09 Stade d’Arrivée) | `133` &rarr; **`86`** (`-35 %`) | `227 744` | `277` | `55` |

Avec `86` à `540` draw calls en course active et `< 350k` triangles, le budget GPU maintient aisément la cible **~60 FPS constants** sur GPU matériel desktop tout en offrant un mode `MEDIUM` / `PERFORMANCE` dans le menu *Options*.

---

## 3. Audit de Course Complète à 12 Participants sur 5 Graines Déterministes (`120 Hz`)

Cinq courses complètes de bout en bout (`Z = +12 m` jusqu’à `Z = -1335 m`, `1` joueur + `11` bots répartis sur les 6 factions) ont été simulées à `120 Hz` après intégration complète de Pass 2 :

| Seed | Faction Joueur | Coût CPU Physique + IA (`120 Hz`) | Temps Vainqueur | Arrivants (`>= 11/12`) | Rang Joueur | Course Complétée |
|---:|---|---:|---:|---:|---:|---|
| `101` | `02` Flacon Pompe | **`0,0699 ms / pas`** (`0,84 %` d’une frame 60 Hz) | `96,00 s` | `11 / 12` | `2e` | Oui |
| `202` | `03` Bouteille Verre | **`0,0704 ms / pas`** (`0,84 %` d’une frame 60 Hz) | `93,40 s` | `11 / 12` | `1er` | Oui |
| `303` | `04` Bocal Vrac | **`0,0642 ms / pas`** (`0,77 %` d’une frame 60 Hz) | `93,83 s` | `11 / 12` | `1er` | Oui |
| `404` | `05` Pot Yaourt | **`0,0613 ms / pas`** (`0,74 %` d’une frame 60 Hz) | `91,55 s` | `11 / 12` | `1er` | Oui |
| `2026` | `01` Canette Alu | **`0,0670 ms / pas`** (`0,80 %` d’une frame 60 Hz) | `89,70 s` | `11 / 12` | `9e` | Oui |

**Conclusion :** La physique déterministe à `120 Hz` et l’IA des 11 bots consomment moins de **`0,071 ms`** par pas (`< 0,9 ms` par seconde de temps réel), garantissant zéro blocage, zéro chute hors-monde non récupérée, et une compétition serrée de la grille de départ à la ligne d’arrivée.
