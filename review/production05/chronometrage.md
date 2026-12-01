# Chronométrage : les mêmes six départs

Grilles 2026 à 2031. Même ordre de grille, mêmes profils et mêmes graines, physique ordinaire à 60 Hz et deux sous-pas. **66 non-joueurs par édition** ; le douzième est un joueur de contrôle conduit par logiciel. Il est exclu des temps et contacts « rivaux ». Les deux colonnes de dépassements distinguent le peloton complet des seuls duels entre rivaux. Les essais placés et le film n’entrent pas dans ces totaux.

| Mesure | 04 | 05 |
|---|---:|---:|
| Arrivées / checkpoints ordonnés | 72 / 504 | 72 / 504 |
| Temps des rivaux : médiane / p90 / maximum (s) | 82,15 / 89,3 / 91,458 | 79,671 / 85,242 / 90,283 |
| Contacts outils et obstacles | 176 | 262 |
| Réinitialisations après chute ou porte manquée | 9 | 1 |
| Reprises : médiane / p90 / maximum (s) | 0,566 / 1,583 / 5,183 | 0,483 / 1,116 / 3,484 |
| Reprises interrompues par un deuxième choc | 18 | 31 |
| Épisodes avec déplacement latéral ≥1,5 m | 100 | 138 |
| Épisodes suivis d’une perte de rang à la reprise | 84 | 96 |
| Dépassements confirmés, 12 concurrents | 1499 | 1523 |
| Dépassements confirmés entre les 11 rivaux | 1280 | 1285 |
| Paires inversées entre 1 287 m et la ligne | 12 | 11 |
| Paires inversées entre 1 320 m et la ligne | 5 | 0 |
| Plus grand gain / perte de rang dans les 48 derniers mètres | +2 / −3 | +2 / −3 |

Un **dépassement confirmé** part d’une avance ≥0,8 m et finit sur une avance ≥0,8 m dans l’autre sens, observée à chaque pas. Il peut y avoir une réplique. Départ avant 24 m, temps de respawn et concurrents déjà classés sont exclus. Cela mesure l’ordre longitudinal de course, y compris sur deux étages ; `sameLevel` restreint en plus la différence de hauteur à 1,5 m. Une **paire inversée** ne compare que les deux premiers franchissements de stations, sans compter les répliques intermédiaires. Les temps strictement égaux sont exclus. Ne pas additionner les deux mesures.

## Fenêtres de conduite

Les trois dernières fenêtres se recouvrent. Passes : peloton entier puis rivaux entre eux. Temps : médiane individuelle des rivaux, pas l’écart entre le premier et le dernier.

| Portion (m) | Passes, tous 04 → 05 | Passes, rivaux 04 → 05 | Contacts 04 → 05 | Temps (s) 04 → 05 | Sauts / dash 05 |
|---|---:|---:|---:|---:|---:|
| Convoyeurs · 162–296 | 224 → 247 | 188 → 195 | 3 → 19 | 7,784 → 7,858 | 233 / 251 |
| Galeries · 296–430 | 115 → 163 | 105 → 135 | 11 → 18 | 7,3 → 7,4 | 108 / 278 |
| Sortie des trois portiques · 551–604 | 23 → 59 | 22 → 53 | 1 → 24 | 3,084 → 2,841 | 42 / 118 |
| Batterie de presses · 604–669 | 154 → 126 | 130 → 109 | 41 → 51 | 5,05 → 4,834 | 99 / 125 |
| Balanciers et retour · 750–794 | 30 → 15 | 27 → 13 | 4 → 10 | 3,033 → 3,083 | 40 / 87 |
| Descente–ligne · 1105–1335 | 96 → 72 | 80 → 61 | 17 → 48 | 12,858 → 12,25 | 206 / 402 |
| Après le dernier tri · 1287–1335 | 16 → 14 | 13 → 11 | 9 → 36 | 2,016 → 2,149 | 49 / 69 |
| Photo-finish · 1320–1335 | 4 → 2 | 4 → 1 | 0 → 7 | 0,65 → 0,683 | 2 / 51 |

## Quels outils ont vraiment rencontré le peloton ?

Sur chaque poste, 66 premiers franchissements. **Dans la course de l’outil** = centre de l’emballage dans l’enveloppe latérale balayée à hauteur de course, au même étage (tolérance verticale explicitée dans `throats.ts`). Ce n’est pas une collision. Un saut dans les 0,78 s précédentes n’est pas une preuve d’intention. « Touchés » = couples concurrent/grille distincts ; « chocs » inclut les seconds coups. Un outil sans choc libre reste testé par contact posé et trajectoire dégagée au banc.

| Poste | Dans la course / 66 | Dont saut récent | Touchés | Chocs |
|---|---:|---:|---:|---:|
| `C3_carton` | 24 | 6 | 0 | 0 |
| `C3_cliquet` | 5 | 3 | 0 | 0 |
| `C3_piston_G` | 6 | 1 | 1 | 1 |
| `C3_piston_D` | 13 | 3 | 0 | 0 |
| `C3_allotir` | 66 | 15 | 7 | 13 |
| `G4_pied` | 7 | 1 | 1 | 2 |
| `G4_cloche` | 12 | 1 | 1 | 1 |
| `G4_verrou` | 20 | 16 | 3 | 3 |
| `G4_convoyage` | 66 | 12 | 0 | 0 |
| `T5_baluchon` | 28 | 1 | 7 | 10 |
| `T5_mandrins` | 36 | 25 | 11 | 13 |
| `P6_ebauche` | 29 | 0 | 1 | 1 |
| `P6_reprise` | 40 | 0 | 14 | 14 |
| `P6_detourage` | 4 | 0 | 1 | 1 |
| `B6_contrepoids` | 16 | 1 | 2 | 4 |
| `B6_volant` | 55 | 17 | 3 | 3 |
| `F8_languette` | 8 | 0 | 1 | 1 |
| `F8_oblitere` | 7 | 0 | 0 | 0 |
| `F8_depiler` | 1 | 0 | 0 | 0 |
| `F9_lest` | 15 | 3 | 6 | 6 |
| `F9_pli` | 32 | 14 | 0 | 0 |
| `F9_affranchir` | 24 | 0 | 3 | 3 |
| `F9_sacoche` | 28 | 14 | 8 | 18 |
| `F9_bascule` | 39 | 18 | 7 | 7 |

## Choix des voies et pertes de temps

- **04**, galeries gauche / centre / droite à 325 m : 30 / 4 / 32 ; quai à 1 167 m : 28 en haut et 38 en bas (cote au franchissement).
- **04**, retours (CP0 : 1, CP1 : 3, CP5 : 4, CP7 : 1). Médiane jusqu’à l’appui à 80 % de la course : 0,217 s ; jusqu’à la station du dernier appui perdu : 5,534 s (maximum 6,433 s).
- **05**, galeries gauche / centre / droite à 325 m : 17 / 3 / 46 ; quai à 1 167 m : 33 en haut et 33 en bas (cote au franchissement).
- **05**, retours (CP0 : 1). Médiane jusqu’à l’appui à 80 % de la course : 0,217 s ; jusqu’à la station du dernier appui perdu : 3,35 s (maximum 3,35 s).

Non-joueurs avec **au moins six pas appuyés** sur chaque lit 05 (un même concurrent peut en prendre plusieurs) :

| Lit | Concurrents / 66 |
|---|---:|
| `s3_recette` | 9 |
| `s3_recette_sortie` | 11 |
| `s5_alimenteur` | 54 |
| `s5_aval_pesee` | 31 |
| `s5_degroupage` | 8 |
| `s5_recuperation` | 2 |
| `s5_retour_pesee` | 59 |
| `s5_rouleau_recue` | 8 |
| `s5_table_appel` | 6 |
| `s5_table_recue` | 28 |
| `s5_table_sortie` | 35 |
| `s9_belt_photo_-1` | 16 |
| `s9_belt_photo_1` | 27 |
| `s9_belt_pointe` | 10 |
| `s9_belt_reception` | 1 |

**Reprise après choc** : première image au sol, sans stun, avançant à ≥10,08 m/s. Un second coup, une chute ou la ligne avant ce seuil ne sont pas assimilés à une reprise. La référence utilise le même observateur. [Détail par graine et par profil](qa/comparaison.json) · [brut 04](qa/temoin-04.jsonl) · [brut 05](qa/course-05.jsonl).
