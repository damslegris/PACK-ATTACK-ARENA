# Mesurer la dépense sans la confondre avec la cadence

**Poste : Chromium 131, WebGL 2, ANGLE SwiftShader logiciel ; aucun GPU Mac.** Le retour Mac de la 11 est [consigné séparément](diagnostic.md).

### Même caméra, même définition, un lecteur à la fois

Profil manuel **Équilibré**, 704 × 396 CSS et GL, DPR 1, graine 2026, douze concurrents. Une chauffe puis **cinq** dessins du même état, barrière de lecture **dans le banc seulement**. Médianes en millisecondes par dessin *bloqué*. Les trois parcours ont les mêmes positions, orientations, FOV, rangs et horloges à ces marques. Ni temps JS seul, ni FPS natif. [Échantillons, coût de soumission et compteurs](qa/isole.json).

| Station | 10 | 11 | 12 |
|---|---:|---:|---:|
| grille | 2 479,1 | 1 599,9 | 1 820,2 |
| tri | 2 079,9 | 1 364,8 | 1 665,6 |
| caillebotis | 2 241,8 | 1 482,0 | 1 822,3 |

La 12 réinvestit une partie de l’économie de la 11 dans les contacts, le tampon d’image et l’anticipation. La 10 n’est pas une borne supérieure de coût et la 12 ne gagne pas partout. Les [sept stations photographiées](index.html) sont le meilleur test de *lecture*. Leurs [temps de prise](qa/prises.json), en partie contemporains d’autres essais, ne servent pas à calculer un pourcentage de gain.

### Vraie boucle native, sans capture

Court passage de course actif, manuel Fluide 704 × 396, cible 60, journal local et F8 ; **60 callbacks et 60 soumissions sur 113,2 s murales**. Environ **0,53 callbacks/s, 0,53 soumissions/s**. Intervalle médian/P95 : 2 048,0/8 192,0 ms. 49 intervalles de soumission >50 ms. CPU de soumission moyen 45,3 ms ; GPU 1 698,2 ms sur **5** résultats asynchrones. Au-delà de 128 ms, quantiles du journal arrondis à la borne supérieure d’un bac logarithmique, limitée au maximum observé. La lecture glissante F8 sur ce passage indique 1 799,9 / 5 516,5 ms (P50/P95 sans ces bacs). **Pas 60 i/s ici.** [Relevé natif avec extraits F8 et pics](qa/natif.json). Ce n’est pas un log de course entière.

En 10 et 11, le [roulage natif antérieur](../production11/cadence.md) donnait respectivement 0,52 et 0,83 **callbacks/s**, P95 9 150 et 3 833 ms sur 60 intervalles de course en Fluide. Ni soumissions distinctes ni présentations de l’écran ne peuvent en être déduites rétrospectivement. Le lecteur 12 compte ses propres émissions ; les fenêtres et instruments diffèrent, et l’ancienne conduite déclenchait Maj, pas ce court prélèvement.

### Le limiteur évite-t-il du travail réel ?

Douze callbacks à 120 Hz **injectés**, mais avec la scène et les passes WebGL **réelles**, hors coût de création/compilation, Fluide 480 × 270. Même entrée avant, même chrono et même position finale. Comptes cumulés, pas des temps de référence. [Preuve GL et protection à vitesse élevée](qa/soumissions.json).

| Cible | Scènes émises | Poses du monde préparées | Appels GL (passes comprises) | Triangles |
|---|---:|---:|---:|---:|
| Libre | 12 | 12 | 5542 | 12 091 142 |
| 60 | 6 | 6 | 2773 | 6 050 598 |
| 30 | 3 | 3 | 1387 | 3 027 967 |

Essai de durée indépendant : sur 1 440 callbacks injectés à 120 Hz, 721 soumissions possibles à 60, 1440 libres, 361 à 30 (une échéance réarmée à la transition). **Trois fois les mêmes douze états et 8,600 s de course** après le même décompte. En pause une seule image ; au titre aucune scène 3D. Dix callbacks de 120 ms : **1,20 s murale pour 0,50 s simulée** — le plafond de rattrapage n’a pas été déplacé sur le dessin. Le [test de la course et du téléchargement](qa/horloges.json) conserve les vraies IA/physique mais neutralise le coût de la scène ; ne pas l’utiliser comme mesure GPU.

### Lisibilité : ce que montrent les prises

- **Grille et peloton** : en Showcase, on retrouve l’ombre traversant la rampe, les pieds des bouteilles et le bord sombre des dossards, proches de la 10. En Fluide, le pied et la silhouette mobile sont projetés ; l’ombre de toute l’arche n’est *pas* rétablie. 452 casters de monde autorisés au lieu de 1261 en Équilibré (avant frustum, hors coureurs), et non une carte figée. [État réel des trois profils](qa/continu.json).
- **Outils, sol et halle** : au passage du poussoir, inspecter la découpe sous le patin jaune devant les rouleaux ; au caillebotis, la séparation entre piste grise, rive jaune et gril ajouré. La bande d’acier garde son grain et son reflet, les volumes sous auvent restent distincts du tablier éclairé. Les microbarres et mâts distants restent imparfaits à 396 lignes, y compris en Équilibré. La 12 ne remplace pas une bonne définition par du contraste ajouté.
- **Définition réelle** : même fenêtre CSS 1600 × 925, mêmes poses au tri et au pendule, tampons 1262 × 730, 1556 × 900 et 1868 × 1080. [Inscriptions du tri](medias/definition-tri.webp) · [outil et gril](medias/definition-grille.webp) · [GL, caméra et échantillons](qa/definitions.json). Le gros « 01 / 05 / 06 » se lit déjà à 730. Sur la prise du pendule, la petite inscription DÉCHARGEMENT et les déliés entre ses lettres se séparent mieux à 900/1080 ; le jeton reste identifiable dès 730. Les tiges obliques et les séparations du gril justifient de réserver ces pixels. Le redimensionnement vers la fenêtre peut aussi adoucir une prise. 900 est un point de départ vérifié, pas un seuil perceptuel universel. L’ancienne tentative marquée « 730 » avait en fait **925** lignes à cause d’un événement resize tardif : elle a été **rejetée**, le banc démarre désormais à la bonne taille et vérifie chaque tampon après la photo.
- **Bords en mouvement** : [huit prises au caillebotis](medias/bords.mp4), même scène HDR en Showcase (lecteur D `d8d564cc` ; shaders identiques à la finale E). À gauche, traitement des discontinuités de profondeur de la 11 ; au centre, résolution le long du contraste local ; à droite, couverture MSAA 4×. Sur les prises 322–328 le pendule balaye la rive droite pendant que le voisin saute. Le 4× lisse mieux les poutrelles/contours fins sans avoir à brouiller les impressions. Sur le crop de 368 × 236, écart absolu moyen de luminance au 4× : 4,84 → 4,77 niveaux / 255 ; variation de ce résidu d’une prise à la suivante : 7,46 → 7,35. À cette marque, trois coûts bloqués par mode : médianes 6 473,4 / 6 173,5 / 8 156,5 ms (atelier actif, pas le chronométrage isolé). Petite différence de résidu, JPEG et caméra mobile : **pas de preuve d’élimination du scintillement**. Le post ne reconstruit pas les barreaux sous-pixel. Le couple RGBA16F + profondeur de ce pilote n’annonce que **4×**, donc **aucune mesure de 2×**. La 12 préfère le premier mode commun 2× puis 4× en Showcase, sinon le post directionnel ; les deux autres profils utilisent le post sans MSAA. À défaut de cible HDR rendable : sortie directe. [Modes et coût exploratoire](qa/bords.json).
- **Boost et sprint** : la fenêtre centrale suit la direction réelle dans le virage ; l’avatar et la prochaine consigne ne traînent pas avec la bordure. À pose identique en descente, activer uniquement la lentille produit un écart absolu RVB moyen de **0,0 / 255 au centre visé**, **44,9 / 255 en périphérie** ([mesure sur deux PNG sans perte](qa/propulsion.json)). Les traits et l’étirement latéral sont toujours visibles. Comparer le [passage du bon tri](medias/virage.mp4) à la conduite normale ; ceci ne mesure ni la sensation sur dalle 120 Hz ni l’acceptation artistique.

### Contrôles du lecteur livré

- Six graines, **72 arrivées, 504 checkpoints**, trace complète identique octet pour octet à la 10, y compris événements de bon/mauvais tri. [Graines](qa/graines.json). La conduite clavier continue retrouve **1145 marques, 498 transitions de touches, 147 événements joueur**, sans déplacement de tick, jusqu’aux résultats. [Trajet](qa/continu.json).
- **16 centres** de décompte à moins de 0.001 px CSS du centre sur quatre formats/DPR, sons et effacement inchangés. Les 24 skins, les onze IA, le solo, le plan orthographique, l’affiche animée, le masquage F8/H et le repli sans WebGL passent. Quatre choix : mêmes douze états après 1 520 ticks. Le banc d’Auto passe de [1728, 1117] à [950, 614] puis revient à l’initial ; HUD toujours large de 1728 px. [Contrats](qa/contrats.json) · [hystérésis et persistance](qa/pilote.json).
- Clone GitHub propre `cf17adfc`, sans npm : badge **PRODUCTION 12 · 7681c9bf**, JS réellement exécuté `23285f52862427e6` ; 115 réponses hachées, 16 GLB, zéro erreur de recette, clavier normal de z=10.6 à -62.23. [Reçu](qa/lecteur.json) · [reconstruction au même octet des 239 fichiers](qa/reconstruction.json). Les **5.34 Mo** de médias de revue restent hors du chemin de chargement du jeu ; pas de nouveau ZIP.
