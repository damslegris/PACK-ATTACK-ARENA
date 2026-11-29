# Guide des Contrôles, Caméra & Gameplay — PACK ATTACK®

## 1. Commandes Joueur (Compatibilité Universelle AZERTY / QWERTY / Flèches)

Le contrôleur capture proprement les touches de jeu (`preventDefault` sur `Space` et `Flèches` pour empêcher tout défilement accidentel de la page navigateur) :

| Commande | Touches | Comportement Physique |
|---|---|---|
| **Accélérer / Avancer** | `Flèche Haut` / `Z` / `W` | Accélération franche (`52 m/s²`) jusqu’à `12,6 m/s` sur plat (`~20–25,8 m/s` en descente). |
| **Freiner / Reculer** | `Flèche Bas` / `S` | Décélération rapide (`58 m/s²`) ou marche arrière de dégagement. |
| **Diriger Gauche / Droite** | `Flèches Gauche/Droite` / `Q,D` / `A,D` | Direction réactive au sol et **contrôle aérien (`68 %`)** pour ajuster ses réceptions sur plateformes mobiles. |
| **Sauter** | `Espace` | Saut calibré (`~1,50 m` de haut, portée max `~9,6 m`) avec **Coyote Time (`110 ms`)** et **Jump Buffer (`130 ms`)** pour une sensation d’arcade ultra-tolérante aux bords des plateformes. |
| **Dash / Turbo 3R** | `Maj (Shift)` ou `E` | Impulsion instantanée à **`25,8 m/s` pendant `0,22 s`** (consomme 1 segment de la jauge *Boost 3R*). Fonctionne au sol comme en l’air ! |
| **Caméra Libre** | `Souris` | Glisser-déposer (ou mouvement souris) pour orienter l’angle de vue ; retour élastique doux derrière le coureur dès que l’on relâche. |
| **Recommencer la Course** | `R` | Réinitialise instantanément une nouvelle grille à 12 participants. |
| **Menu Pause & Options** | `Échap` ou `P` | Ouvre les réglages audio (Principal, Musique, SFX, Mute) et graphiques (*Haute*, *Moyenne*, *Fluide*). |

---

## 2. Système de Caméra Arcade (`ArcadeCamera`)

La caméra troisième personne a été co-conçue avec les gabarits de l’arène **TRI OR DIE** :
- **Cadrage Grille de Départ** : légèrement abaissé et ouvert (`distance = 7,1 m`, `hauteur = 2,65 m`, `lookAhead = 9,5 m`) afin que l’arche monumentale **`>> TRI OR DIE >>`** et les halles `3R` soient intégralement visibles sans rognure dès la vue caméra joueur réelle.
- **Adaptation Automatique aux Pentes** : en montée (*Ascension Mécanique*), la caméra relève son point de visée pour dégager les rouleaux en amont ; dans *La Descente Écrasante*, elle plonge dans l’axe de la rampe et élargit progressivement le champ de vision (**FOV dynamique de `58°` à `72°`**) accompagnée de lignes de vitesse périphériques et d’un souffle aérodynamique Web Audio.
- **Anti-Occlusion & Stabilité** : suivi amorti indépendant du framerate (`1 - exp(-k * dt)`) sans tremblement haute fréquence lors des sauts rapides.

---

## 3. Jauge *Boost 3R*, Checkpoints & Respawn Rapide

- **5 Segments de Jauge *Boost 3R*** : le joueur débute avec **3 segments chargés** et régénère passivement `0,26 segment/s`, accéléré par la collecte des **jetons Éco-3R** (`+1,25 segment` + `+10 PTS`) et le franchissement des **portiques CITEO optimaux** (`+2,0 segments` + `+25 PTS`).
- **8 Checkpoints Ordonnés & Respawn Éclair** : toute chute hors des passerelles déclenche une réapparition propre sur le dernier checkpoint validé (centré, vitesse remise à zéro, orienté vers l’aval), garantissant qu’aucun joueur ni aucun bot ne puisse rester bloqué sous la piste.
