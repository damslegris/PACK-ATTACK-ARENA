# Réception 09 · Ce qui a changé, ce qui a été vérifié

**Témoin 08 :** `6c980dbb`. **Programme exécuté :** `33273953`, bundle `73bfdd3a88f44968`. **Lot d’assets :** `7359edc`. Les essais ci-dessous différencient le rendu du garage, la caméra de conduite, les poses volontaires en régie, les simulations placées et le court départ à l’horloge du navigateur. Aucun résultat n’est présenté comme une validation par une équipe humaine ou par un GPU Mac.

## A–B · Emballages, imprimés et paddock

| Objet | Largeur × hauteur hors tout en mètres, 08 → 09 | Ce que le modèle ajoute | Triangles 09 proche → terrain |
|---|---|---|---:|
| 01 Alu | 0,683512 × 1,019945 → **0,547200 × 1,019945** | Flanc redessiné, sertis indépendants, score rentré et languette évidée rivetée | 15 024 → 2 431 |
| 02 Pompe | 0,634 × 1,186 → 0,630 × 1,189 | Tige visible entre racleur et poussoir, buse rentrante | 9 024 → 1 677 |
| 03 Consigne | 0,616 × 1,450 → 0,532 × 1,555 | Épaule effilée, bouchon en grès, joint, broches et œil du levier | 23 928 → 4 000 |
| 04 Vrac | 0,864 × 1,239 → 0,830 × 1,198 | Verre à coins arrondis, joint, couvercle transparent à charnière ; penne tricolores creuses | 46 672 → 11 713 |
| 05 Pot | 0,706 × 0,635 → 0,704 × 0,624 | Flanc thermoformé, portée de soudure, membrane imprimée avec onglet | 5 592 → 892 |
| 06 XXL | 1,093 × 1,657 → 1,061 × 1,648 | Soufflets rentrants, pied en W, recouvrement et mors ; le film se déforme sur impulsion | 12 336 → 1 972 |

[Cotes X/Y/Z et sommets des GLB, hiérarchie appliquée](qa/cotes.json). [Contours proche / terrain](qa/silhouettes.json) : 5 projections à échelle égale pour chaque GLB, recouvrement minimal 98,38 % (intersection / union des pixels). Le verre y est compté opaque ; ce contrôle géométrique ne remplace pas la vue éclairée en jeu. Sur 01, **−19,94 % de diamètre imprimé** et hauteur rigoureusement conservée, languette incluse ; il ne s’agit pas d’écraser le modèle. Sur 04, le contrôle importé a mesuré les **17 856 points distincts** du contenu. Marge radiale extérieure minimale 13,43 mm, marge verticale au fond 6,30 mm ; **aucun point dehors**. Ce n’est pas une simulation de tassement ni une mesure de l’épaisseur du verre. [Mesure](qa/contenu.json).

[96 prises de studio](studio/) : quatre poses de la livrée officielle, une macro et les trois autres tirages à trois-quarts, par corps et par édition. La typographie et les pictogrammes sont cotés sur le développé, pas étirés sur une face plane. [Calage 08](qa/studio-08.json) · [calage 09](qa/studio-09.json). [Essai dans le jeu](qa/choix.json) : 24 choix conservés dans les vrais matériaux de course, 12 acteurs, sept équipements et l’absence d’équipement. [Prises centrales et mouvement du soufflet](qa/montages.json). Les 42 couples ont chacun 796 ou 797 sondes communes ; pour la canette et les cornes, 248 sur 796 rencontrent la portée. Les rayons testent la portée du joint ; ils ne prouvent pas qu’un accessoire convient mécaniquement à un emballage dans la réalité.

Le [paddock](qa/paddock.json) teste quatre combinaisons à chacune de quatre tailles. Aucun débordement horizontal ; au bureau les sommets du pilote restent à gauche du panneau. Une première capture 1440 × 900 était noire **malgré un test DOM positif**. Le banc force le dessin après redimensionnement et contrôle désormais une région intérieure de la silhouette : [couleur et dispersion dans les quatre images livrées](qa/pixels.json).

## C–E · Appareils, matière, destination

Les joues percées ont des chants ; les tirants, accumulateurs, cache-excentriques et galeries de service reprennent les axes des outils existants. Les caisses ont flancs, rabats et coins pliés ; six bâtiments raccordent leurs extracteurs au toit. [Presse](atelier/09/sertir.jpg) · [tri et pince](atelier/09/robot.jpg) · [carton](atelier/09/carton.jpg). Les sept négatifs témoins viennent de l’atelier 08 (`6b3b7202`, géométrie d’atelier et lumière inchangées au lecteur 08 livré). Les deux séries ont les mêmes coordonnées et 48° de champ. [Plans](qa/atelier.json).

Les huit finissages distinguent peinture poudre, usinage, bande, kraft, galvanisation, fonte, béton et vitrage. RG code la pente tangente, B la rugosité et A le métal dans la moitié haute de l’alpha ; une consultation d’atlas partage ces paramètres. Le shader PBR sert aux vues **Moyen/Élevé** ; le substitut Fluide garde couleur et transfert, il ne calcule pas ces huit BRDF séparément. [Étude de développement au jalon G](qa/lumiere-G.json) : sources diffuse/rasante/jour sur deux postes, plus la gare. Les [huit prises refaites sur le lot livré](qa/lumiere-09.json) retrouvent les mêmes positions, cibles, sources et intensités ; les huit JPEG de cette étude d’outillage sont identiques à G. [Planche du lot](planches/etude-09.jpg). Ce ne sont pas trois filtres JPEG.

[Portique au volant](piste/09/approche.jpg) : le message du bac jaune reste au-dessus de la carte pilote, l’inscription ARRIVÉE se lit sous le bandeau des rangs. Au [passage du damier](piste/09/ligne.jpg), on voit les quais A–C par l’ouverture. La ligne photo, la barre à vingt cellules et la cloche répondent au **FINISH du joueur**, pas à une caméra approchant du décor. Les six colis roulent sur les retours extérieurs ; en inspection, l’arrêt et la reprise de l’horloge s’appliquent aussi à ces colis. Sur la [prise sans visée substituée](mouvement/approche-live.jpg) à 1 310,18 m, le mot projeté occupe y=123,5–149,9 px ; le bandeau finit à 86,2 px, le toast commence à 383,0 px (896 × 504). Les onze rivaux étaient arrivés sans allumer la barre. **Une seule cloche**, à 108,083 s, puis les cellules reviennent à leur état de repos. [Trace du franchissement](qa/franchissement.json) · [damier au volant](mouvement/ligne-live.jpg). Pas de dixième secteur, ni de convoyeur ajouté au solveur.

## F · Régime, Maj et tri

[L’extrait de tri](cinema/tri.mp4) confronte la poursuite réelle des deux lecteurs. La projection rééchantillonne la couleur résolue autour de la direction de déplacement ; l’aile se déforme, puis la traîne et les traits se développent vers le bord. Le centre et le DOM restent nets. Quatre échantillons de traîne en Fluide, huit sinon ; pas de deuxième dessin de scène pour l’obturateur. Les rubans suivent l’historique de la trajectoire. La détente de la caméra et le ressort de l’emballage ne changent ni le boost physique, ni la reprise au checkpoint.

[Essais .55 / 1.15 / 1.45 et Mouvement réduit](cinema/rafale.mp4). Les trois gains photographient **le même instant** avant le pas suivant. La quatrième vue rejoue les mêmes commandes avec l’option active dès le départ : l’obturation est coupée et l’amplitude du champ est atténuée, pas seulement l’opacité d’une image superposée. [Trajectoires et champs](qa/rafale.json) · [écarts d’image par région](qa/obturation.json). 0,55 atténue trop le départ de Maj ; 1,45 étire davantage les montants près des bords. **1,15** est le compromis conservé ; l’option réduite ne retire pas le gain de vitesse. Les trois gains de travail ne sont pas des options de menu. Au premier tri, les écarts RGB moyens contre le gain nul sont **0 / 0 / 0 au centre** et **28,79 / 63,82 / 69,48** sur le bord gauche (échelle 0–255). Dans la trace de poursuite, le champ atteint 72,38° à 24,6 s et revient à 54,90° à 26,6 s.

## G · Régression et livraison

- [Six grilles libres, graines 2026–2031](qa/course-09.jsonl) : 72 arrivées, 504 checkpoints, 42 issues de la table de tri. **Le fichier entier** (1 096 760 octets) est identique à 08, pas seulement les moyennes. [Trajectoires placées](qa/traversees.json) et [paires à 32 déphasages par voie](qa/paires.json) sont des bancs distincts. [Contacts](qa/contact.json) · [lignes](qa/lines.json) · [reprises](qa/recovery.json) · [pilotes](qa/pilotes.json) · [essais de voie](qa/trials.json).
- [Course de référence au clavier](qa/conduite.json), graine 2026 : **498 changements de touches, 146 événements, 1 134 observations** identiques à 08. 7 checkpoints, 3 tris optimaux, 8 plaques, 54 dashs, 22 sauts, 16 impacts d’obstacle, 1 réapparition ; P12. FINISH à **108,083 s**, RESULTS à **109,850 s**. [13 marques à visée photographique appariée](qa/positions-09.json) ; [témoin 08](qa/positions-08.json). Dans la [prise intégrale](cinema/course.mp4), aucune substitution de visée. Le [décodage](qa/media.json) retrouve les 573 photogrammes de 896 × 504, de la grille aux résultats ; les 1 145 observations de la projection, y compris la tenue du tableau final, correspondent au film 08.
- [7 776 visées d’orbite aux jonctions](qa/orbit.json) : aucun contact, coordonnées projetées maximales 0,403 / 0,814. [Alignements et lignes de poursuite](qa/organes.json) · [gabarits](qa/gabarits.json) · [relevé du site](qa/site.json). Ces échantillons ne couvrent pas toutes les positions possibles.
- [Interface](qa/interface.json), [régie perspective / plan](qa/navigation.json), [solo sans boost manuel ni palmarès](qa/solo.json), [régie à l’horloge native](qa/natif.json). [Coûts et limites](cout.md). Ni le pas fixe, ni le compteur de triangles ne donnent un FPS affiché sur GPU physique.
- [Contre-épreuve indépendante](qa/reconstruction.json) : **203 / 206 fichiers** bit à bit, dont le bundle. `corps_03.glb` et `equipements.glb` divergent en octets, pas en matériaux/nœuds/attributs des triangles orientés. Leur ordre affecte `field-indices.bin` ; ne pas prétendre que ce premier LOD est identique. Après consignation de ce résultat, réemploi des GLB signés **dans la copie isolée** : LOD recalculé, manifeste et lecteur identiques. [Sept maîtres ouverts](qa/maitres.json).
- [Clone du lecteur](qa/recu-lecteur.json) : titre, conduite effective, 16 GLB et 113 réponses concordantes ; le programme analysé par le navigateur a le SHA du bundle livré. [Décodage de chaque photogramme et de l’audio](qa/media.json).

Au [premier lot de 20 contrôles](qa/bancs.tsv), 18 sont sortis sans erreur. Le test des attaches et le court roulage à l’horloge native ont chacun une [reprise séparée](qa/reprises.tsv) sur le même lecteur. Le premier sondage manquait le bord du patin ; le premier roulage a expiré au délai du banc. Ni les statuts d’origine ni la trace témoin 08 n’ont été remplacés.

## Jalons reproductibles sur la branche

| Jalon | Source → lecteur | Objet de la prise |
|---|---|---|
| A | `d2c165ed` → `ba9a158` | Six matrices ; course de référence à repères appariés avant la gravure définitive. |
| B | `13ad35d9` → `451ed37` | Estampes, tige raccourcie, fixations et panneau de garage. La fiche a passé le DOM mais pas encore le contrôle des pixels à 1440. |
| C–D | `e609226f` → `9caf35c` | Bâtis perforés, assemblage, raccords de halls, épreuve du grain et des surfaces. |
| E | `34784765` → `ed1ac8d` | Gare, retours et réception au vrai franchissement. Le premier cadrage conserve une tribune gênante. |
| F | `7e2b2b96` → `3cea790` | Projection périphérique, rappel de poursuite et film souple ; mêmes commandes, événements et trajectoires que 08. |
| G | `d52513ec` → `211018c` | Tribune déposée, pancarte descendue, sol et semelle repris. La photo de course révèle encore le chevauchement du toast. |
| Réception | `33273953` → `0b721a6` → **`7359edc`** | HUD, sertissage et charnière repris. `7359edc` ne change pas le programme : dernières pièces du vrac relevées au-dessus de la piqûre, index recalculés et inventaire resigné. |

Les versions ci-dessus sont identifiables par leur commit, pas par une image publicitaire. Les légendes « 09 » du catalogue et des films désignent le lot `7359edc`. L’étude lumière originale de G reste distincte de sa reprise sur le lot livré.

## Carnet des refus et corrections

| Rejet ou limite | Décision | Contre-épreuve |
|---|---|---|
| [Premier piston](essais/piston-long.jpg), [feuille brute](essais/feuille-brute.jpg) | Raccourcir la tige sans perdre sa lecture ; imprimer la membrane dans le sens du pot. | [Détail 02](studio/09/detail-2.jpg), [05](studio/09/detail-5.jpg) |
| [Grain de fonderie C–D](essais/grain-CD.jpg) | Baisser le relief et séparer métal/valeur dans l’atlas ; ne pas noircir le tablier pour donner du contraste. | [Éclairage de jour](lumiere/tri-jour.jpg) |
| [Quai E](essais/quai-E.jpg), [panneau G](essais/panneau-G.jpg) | Retirer l’ancienne tribune qui masquait les portes, descendre la traverse photo, dégager l’enseigne du message HUD. | [Approche](piste/09/approche.jpg), [franchissement](piste/09/ligne.jpg) |
| [Première cuvette](essais/cuvette-G.jpg), [anse](essais/anse-B.jpg) | Emboutir le nez sous l’œil relevé, river la languette à la hauteur témoin ; poser la broche et l’œil de l’étrier. | [Alu](studio/09/detail-1.jpg), [consigne](studio/09/detail-3.jpg) |
| [32 points dans le fond rentré du bocal H](essais/pied-H.json) | Remonter **la pièce rigide entière** dans le premier lit, sans déformer les lèvres, puis réexporter le GLB et ses index. | [0 point extérieur](qa/contenu.json) |
| [Sept rayons insuffisants sur le patin](essais/patin-sept-rayons.json) | Échantillonner aussi la couronne porteuse, sans desserrer le seuil de jeu. | [Prises mesurées](qa/montages.json) |

### À essayer sur le Mac cible

1. **Garage, puis départ.** Noter le badge du titre, le navigateur, le modèle de Mac, la résolution et la qualité. Comparer 01 sans équipement puis avec une fixation ; faire le tour du serti. Pour 04 et 05, regarder le fond du bocal et le sens de l’opercule. Le choix doit suivre le pilote au départ, pas seulement sur la tournette.
2. **Même secteur, deux réglages.** Faire un passage à allure normale, un départ Maj et un tri optimal. Rejouer en Mouvement réduit. Observer en conduisant si le prochain obstacle et le texte restent lisibles ; un photogramme net au centre ne garantit pas le confort en mouvement.
3. **Dernier tri et arrivée.** Lire la destination avant de passer sous le portique, puis écouter le signal au franchissement. Vérifier que le message de tri et le classement ne se superposent pas au mot ARRIVÉE sur l’écran utilisé.
4. **Arrêt sur une machine.** En inspection : G, O, T, zoomer au pavé sur la presse, puis P pour figer. Revenir à la perspective et au pilote avec R. Relever la station et le réglage si un panneau disparaît ou si le plan change de cible.

**Reste au playtest** : juger la lecture de la matière en mouvement, le confort de l’impulsion au pavé, l’arrivée et la cadence en qualité cible sur le Mac prévu. Aucun aval d’un spécialiste humain, score esthétique absolu ou objectif de FPS Mac n’est déduit de ces contrôles.
