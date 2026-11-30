# Production 10 · Lumière de halle

**Jouer d’abord.** Dans le [dépôt](../../README.md), lancer `python3 scripts/serve.py 8097` puis ouvrir `http://127.0.0.1:8097/`. Le titre doit porter **PRODUCTION 10 · 71b0f82a**. La [salle La Verrière](index.html) est à `/review/production10/` sur ce même serveur. Le [banc optique](laboratoire.html) démarre le vrai jeu dans une autre vue ; il n’intercepte pas la caméra d’une course ordinaire.

| À examiner | Où regarder |
|---|---|
| La grille des douze : lisibilité des bras, des sources, du ciel et des corps | [09](lab/09/A-HIGH-serie.jpg) / [10](lab/10/A-HIGH-serie.jpg) ; changer de preset ou déplacer la ligne de partage dans la salle. |
| Cellule S05 au jour de la verrière ; tôle, acier des rouleaux, transfert peint | [09](lab/09/B-MEDIUM-serie.jpg) / [10](lab/10/B-MEDIUM-serie.jpg). |
| Approche et sortie de la porte jaune | [Avant le franchissement](lab/10/C-PERFORMANCE-serie.jpg) et [Super Boost réellement acquis](lab/10/D-PERFORMANCE-serie.jpg). [Ticket en situation](interface/ticket-juste.jpg). |
| Bras, jetons, joues de portiques, M6, tendeur et faisceaux | [Carnet des annotations 31–43](annotations.md), poses [09](lab/postes09/regards.json) / [10](lab/postes10/regards.json). |
| Emballages, livrées et équipements | [Inventaire des images d’interface](interface.md) et [atelier des portraits](../../blender/production10/README.md). |
| Geste et temps de lecture | [Prise continue](films/course.mp4) ; [09/10 au tri](films/tri.mp4) ; [rotation du sachet](films/soufflets.mp4). Films muets de contrôle, sans interpolation. |
| Preuves et limites | [Validation](validation.md) · [coût comparé](cout.md) · [publication](publication.md) · [rejouer les essais](../../scripts/production10/README.md). |

## Choix du tirage

**A — Grille.** Dans `09.png`, les silhouettes s’inscrivent sur de grandes masses de ciel et non dans un plafond blanc. Le témoin de Production 09 accumulait les détails de nuages, mais distinguait mal ses corps du sol. Deux rigues ont été essayées dans le moteur : *miel* renvoyait un éclairage intéressant sur la caisse en surexposant les crêtes ; *verrière* seule bouchait la face du linteau. La série livrée emploie un jour latéral, un ciel original commun au décor et à la sonde PMREM, et un contact propre aux six formes. Le premier gros nuage a été redécoupé après épreuve. Aucun visuel de référence n’est projeté sur la piste.

**B — Cellule couverte.** Au témoin, bras, console et tôle avaient des valeurs proches même sous les consoles. Le champ de visibilité a été cuit dans l’espace monde sur les triangles de l’atelier : maille de 2 m, 288 × 32 × 240, 21 directions de ciel et sept solaires. La dernière cuisson couvre 356 015 triangles de structure. Ce n’est ni une illumination globale temps réel ni du ray tracing à chaque image. En **Fluide**, un lobe GGX, la sonde et les coefficients d’occultation évitent de rabattre tout le site sur du Lambert. Les ombres d’emballages au sol sont des silhouettes préprojetées ; elles reviennent à une pénombre courte dans l’air ou au bord d’une rupture de niveau. **Moyen** conserve les cartes de surface et les ombres dynamiques ; **Élevé** garde en plus la chaîne de contact et de réflexion écran. Les tabliers courants ont été satinés après un premier roulage trop spéculaire. Le [coût de ce choix](cout.md) est important sur logiciel.

**C — Propulsion.** Au banc seulement, on place le pilote à x −5,5 et z −282, checkpoint 2. C avance cinq ticks ; D en avance 24. Le régime ordinaire se rapproche du corps ; l’impulsion conserve sa marge et le mouvement réduit son propre suivi. Le ticket « BON GESTE ! / BOOST GAGNÉ » est réservé à la réussite du pilote ; pas de nouvelle récompense, pas de malus supprimé. Pour voir l’écart entre cette pose photographique et la caméra aux commandes, utiliser le film et les épreuves des neuf secteurs.

**Lecture des références en mouvement.** Les vues `seedance-01/05` organisent l’accès aux convoyeurs avec des bords jaunes et des lignes de fuite dégagées ; `seedance-03/06` séparent clairement les outils du fond. Le nouveau satin évite qu’un reflet blanc coupe la ligne de conduite. Le cliché `boost.png` sert à juger le jet et la lecture de l’embranchement, et non à appliquer du flou sur les lettres du HUD. Sur cette piste plus dense, un corps dans le peloton et une étiquette à 60 m n’ont pas la lisibilité d’un packshot. Les [neuf images aux commandes](planches/roulage.jpg) et le [tirage A–C apparié](planches/exposition.jpg) permettent de juger cette différence.

**Échelle de la passe.** Trois lignes de relief, des sous-ensembles repris sur leurs vrais appuis et une gare à sheds changent le paysage, mais le secteur 09 n’est pas remplacé par une nouvelle piste. Les deux interventions de difficulté sont au compacteur : les jauges et la paire de chariots. Le reste des règles, les sept portes de tri, les points de passage et le chronométrage restent ceux de l’arène. Les temps et rangs des bots ne sont toutefois **pas** identiques à 09.

**Limites d’art.** Le ciel est un panorama fixe, les arbres lointains ont des couronnes simplifiées, la cuisson est basse fréquence et les reflets écran ne récupèrent pas ce qui sort du champ. Les prises sont des sorties WebGL, pas une validation par l’auteur de la référence ni par un joueur sur Mac. Le grand poster n’est pas une nouvelle illustration. `references/08.png` n’a pas été fourni ; les autres références restent inventoriées [ici](../../references/README.md).

### Points de lecture sur la même branche

| Passage | Source → lecteur publié | Contrôle déterminant |
|---|---|---|
| A · négatifs | `87a6aa5` → `d88ac53` | Douze places à graine fixe. Placement C corrigé pour que le départ au portique ne provoque pas de retour checkpoint. |
| B · lumière | `0d3fe8b` → `5a8c278` | Ciel et sonde communs, première cuisson, comparaison miel/verrière. |
| C · bâti | `9a7c127` → `c033991` | Deux pivots avec socle fixe, rives du départ, paysage, accès et cellules. |
| D · piste | `4f0fbbd` → `3c7675e` | Collectes et jauges ; défaut de passage M6 découvert au test de parcours et repris en E. |
| E · film et tirages | `9251301` → `83091c1` | Nouveau corps 06, index terrain, 24 tirages et fiche du paddock. |
| F · régie | `8056ca0` → `660bea3` | Départ, ticket de réussite, suivi normal, affiche et mouvement réduit. |
| G · contre-épreuve | `71b0f82` → `a29c132` | Réglage du satin après roulage, empreintes d’ombres mobiles, inscription ASCENSION, réception GitHub et prises finales. |

Les commits suivants contiennent des preuves, des scripts ou de la documentation : ils ne doivent pas changer le badge du lecteur. L’édition 09, son code et ses négatifs restent récupérables par le tag `production-09-la-manufacture`.
