# Production 12 · Visual Clarity & Adaptive Performance

**Jouer : `python3 scripts/serve.py 8097` → http://127.0.0.1:8097/**. Badge **`PRODUCTION 12 · 7681c9bf`**, bundle `23285f52862427e6`. [Comparer les trois jeux à sept stations](index.html) · [mesures et limites](mesures.md) · [essai Mac en cinq étapes](mac.md).

**Décision : démarrer net en Équilibré et viser 60 soumissions 3D/s.** La 11 avait un Auto qui partait en Fluide et ne pouvait jamais demander Showcase. Son chiffre d’environ 120 sur le Mac correspondait à des callbacks rAF, pas nécessairement à 120 images distinctes. Le jugement du directeur artistique sur la perte de lisibilité compte indépendamment de ce chiffre. [Diagnostic 11 et statut des captures](diagnostic.md).

| Compromis repris | Ce que fait la 12 |
|---|---|
| Image Fluide plafonnée à 0,92 mégapixel, même avec de la marge | Réserver d’abord la définition de la piste. Mesurer la marge en course ; restaurer les pixels, puis le décor, puis demander le profil supérieur jusqu’à Showcase. Appliquer le changement de famille à un arrêt, pas pendant le saut. Le mode de secours et le choix manuel persistent. |
| Sol, obstacle et peloton trop peu différenciés | Ombres mobiles locales et vrais finis de piste même en Fluide ; contacts supplémentaires en Équilibré. Protéger le prochain plateau et le rival dans la trajectoire selon leur taille et le temps d’approche ; réduire d’abord le lointain. Pas d’éclaircissement global. |
| Simple échantillon et définition réduite pendant le boost | Filtre de bord directionnel en Fluide/Équilibré ; couverture MSAA en Showcase si le pilote la permet. Le centre visé reste net, la traînée et la distorsion périphériques restent fortes. Les grilles distantes ne deviennent pas parfaites sur un petit tampon. |
| Un dessin possible à chaque callback | **60 / écran libre / 30**, indépendamment du pas fixe. F8 indique rAF, soumissions, P50/P95, CPU/GPU si disponible, définition, AA et adaptation. Bilan JSON local facultatif à l’arrivée, sans télémétrie externe. |

**Preuve de travail évité :** pour douze callbacks à 120 Hz injectés, le vrai rendu WebGL a émis **12 / 6 / 3 scènes** en libre / 60 / 30, soit **5 542 / 2 773 / 1 387 appels**. Même position du joueur et même temps simulé. Le limiteur ne répare pas un blocage de 120 ms : le jeu n’en rattrape toujours que 50. Les temps du rasteriseur logiciel et les observations ponctuelles du Mac ne constituent **pas** une certification matérielle de 60 FPS.

**Coût du choix visuel :** à la grille, au tri et au caillebotis, en Équilibré à définition identique sur SwiftShader, la médiane bloquée de la 12 est **14 à 23 % plus longue qu’en 11**, mais **19 à 27 % plus courte qu’en 10**. Le roulage natif court en Fluide reste très lent sur ce rasteriseur : **60 soumissions en 113,2 s**. C’est une dépense de rendu assumée, pas une prévision de FPS Mac. [Les neuf séries de cinq mesures](qa/isole.json).

**Ce qui n’a pas été défait :** environnement précuit sans perte, sonde et champ spatial, regroupements/index partagés et visibilité, travail CPU économisé sur IA/collisions/HUD, compression et cache de la 11. Aucun nouveau modèle, secteur, collider ni réglage de récompense. Six graines : **72 arrivées, 504 checkpoints** et mêmes résultats que la 10. Le trajet clavier intégral retrouve les **1 145 marques et 147 événements** du joueur. [Politique détaillée](politique.md) · [reçu du lecteur distant](qa/lecteur.json) · [reconstruction](qa/reconstruction.json) · [contre-lecture publique des 49 images et cinq extraits](qa/salle.json).

**Prochaine décision :** sur le Mac, comparer deux courses Auto à 60, puis Équilibré et Showcase manuels à fenêtre égale. Juger le pendule sur le caillebotis, le prochain portique en boost et les contacts sous la halle **avant** les moyennes. Les témoins `production-10-showcase` (`f61147a3`) et `production-11-performance` (`14b5a95f`) restent indépendants ; `main` n’est pas la branche de livraison.
