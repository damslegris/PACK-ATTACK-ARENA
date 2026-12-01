# Cadence observée, pas cadence promise

**Résultat principal :** sur le même Chromium 131 et le même rasteriseur logiciel, la durée murale médiane entre deux animations du départ en Fluide passe de **1 300 à 817 ms (−37,2 %)**. La proportion d’intervalles de plus de 50 ms ne s’améliore pas (40/60 → 41/60). Ces chiffres ne sont **ni jouables sur ce rasteriseur**, ni prédictifs des FPS Metal d’un Mac. Aucune machine physique, session Safari/Firefox ou validation humaine n’est revendiquée.

| Départ joué, Fluide manuel | Production 10 | Production 11 |
|---|---:|---:|
| Cadence rAF moyenne, 60 intervalles (nombre / durée réelle, pas moyenne des inverses) | 0,52 i/s | 0,83 i/s |
| Intervalle mural P50 / P95 / P99, ms | 1 300 / 9 150 / 14 099 | 817 / 3 833 / 9 783 |
| Intervalles > 50 ms | 40/60 | 41/60 |
| JS hors dessin P50 / P95 / P99, ms | 2,5 / 11,3 / 21,8 | 2,3 / 16,7 / 34,4 |
| Soumission du dessin P50 / P95 / P99, ms | 6,4 / 16,4 / 4 178 | 5,4 / 17,3 / 1 240 |
| Requête GPU valide P50 / P95 / P99, ms (très petit échantillon) | 1 382 / 1 427 / 1 427 (n=3) | 923 / 1 355 / 1 355 (n=4) |

[Trace native 10](qa/natif-10.json) · [trace native 11](qa/natif-11.json). Chromium headless, ANGLE Vulkan SwiftShader ; fenêtres **704 × 396**, DPR 1, tampon **704 × 396**, pas de frame meter ni d’enregistrement. Seed 2026, accélérateur, dash manuel après le même repère. Le navigateur garde son propre `requestAnimationFrame` et le jeu son animateur. Le protocole observe ses timestamps ; il ne prétend pas mesurer les présentations d’un écran physique. La fenêtre commence après le décompte : de z=9,39 à ≈−25 m dans les deux, pas deux trajectoires forcées à la même milliseconde murale. Cette courte fenêtre de départ n’est pas une course entière. P99 sur 60 valeurs = pire intervalle. Soumission peut inclure une attente du pilote ; GPU = temps écoulé de la requête différée, ici sur un GPU *logiciel*. Les mesures se chevauchent, ne pas les additionner. Les queues CPU P95/P99 ne s’améliorent pas uniformément. [Autre méthode : prises strictement appariées](postes.md), y compris le tri, la descente et l’arrivée.

## Première ouverture, comptée séparément

| Navigation → titre prêt, nouveau profil navigateur | 10 | 11 |
|---|---:|---:|
| Durée murale observée | 9,54 s | 6,19 s |
| Corps des ressources HTTP encodés observés | 53 596 018 octets | 35 171 794 octets |

Soit **−34,4 % de transfert** et −35,1 % de temps sur cette ouverture. Un essai par édition, serveur local et cache disque de l’OS non purgé ; pas un débit internet client ni le coût en mémoire. La taille des fichiers d’art sur disque n’a pas baissé d’autant. La préparation serveur peut réutiliser des représentations gzip en mémoire. Le [reçu des corps décodés et du programme effectivement exécuté](qa/recu-joueur.json) trouve 115 fichiers, **53 828 842 octets décodés** en 11. C’est compatible avec 35,17 Mo transmis ; le reçu inclut notamment la page et les ressources demandées après le titre. Pas de requêtes de films de revue, maîtres, ancienne bibliothèque ou CDN au démarrage. L’index n’est pas stocké, le JS est signé et adressé par son empreinte ; les actifs sont revalidés avec un ETag propre à la représentation. Une première compilation d’une variante ou un premier envoi de texture au GPU peut encore provoquer un à-coup.

## Refaire le test là où il compte

Sur le Mac cible, ouvrir les deux copies avec **le même navigateur**, un seul jeu actif, même alimentation, taille de fenêtre, DPR, écran et état thermique. D’abord à froid ; puis refaire un tour de chauffe. Fixer le profil et 100 % ; vérifier **la taille effective dans F8**, pas seulement la taille CSS. Noter le modèle et la version du navigateur, P95, longs intervalles, transitions de qualité, régularité des bras et des lignes en mouvement, transparence du bocal. Ne faire une capture vidéo que dans un deuxième temps. Les objectifs sont 60 i/s (≈16,7 ms) ou 30 i/s stables (≈33,3 ms) selon la machine. **Pas de recette client/hardware tant que ce tour n’a pas eu lieu.**

## Garage en rotation native — Équilibré

Même sélection et accessoire, tampon 704 × 396 ; la caméra et le plateau tournent librement, pas de recherche d’angle favorable. Cinq images de chauffe puis 24 intervalles par matériau et par version. Il s’agit de fenêtres temporelles, pas d’angles exactement superposés ; les plaques du [banc](postes.md) sont le test iso-angle.

| Emballage | P50 / P95 / P99 ms en 10 | En 11 | i/s moyennes 10 → 11 | Intervalles >50 ms 10 → 11 |
|---|---:|---:|---:|---:|
| 01 Canette | 100 / 333 / 600 | 250 / 267 / 267 | 5.76 → 6.13 | 13 → 16 |
| 02 Flacon pompe | 283 / 533 / 600 | 233 / 283 / 433 | 3.76 → 4.65 | 20 → 21 |
| 03 PET | 267 / 516 / 533 | 217 / 350 / 450 | 3.91 → 4.56 | 20 → 21 |
| 04 Bocal | 450 / 967 / 967 | 383 / 450 / 617 | 2.62 → 3.26 | 19 → 21 |
| 05 Pot | 333 / 517 / 950 | 283 / 567 / 767 | 2.72 → 3.22 | 21 → 20 |
| 06 Sachet XXL | 267 / 617 / 650 | 233 / 550 / 567 | 3.65 → 4.36 | 20 → 20 |

[Rotation 10](qa/tournette-10.json) · [rotation 11](qa/tournette-11.json). La canette illustre la limite de la moyenne : un peu plus d’images par seconde sur la fenêtre, mais un **P50 moins bon : 100 → 250 ms**. La rotation n’est pas encore fluide sur ce renderer logiciel.

## Contre-lecture réseau du lot final

Nouveau processus Chromium pour chaque version, visite froide puis rechargement dans le même profil. [10](qa/visite-10.json), [11 finale](qa/visite-11.json). Corps encodés à froid : **53 596 018 → 35 171 895 octets** ; titre prêt en **8,20 → 6,41 s** sur cette seconde paire. Le serveur et le cache OS ne sont pas redémarrés. Au rechargement, 10 : 114 réponses 200, taille de transfert rapportée 53,63 Mo ; 11 : 112 réponses 304 et deux 200, 0,37 Mo de transfert rapporté par Resource Timing. Le temps jusqu’au titre n’est **pas** proportionnel au transfert : 8,79 s en 10 et 8,56 s en 11 dans cette reprise. Décodage, construction du monde et allocations restent présents. Les tailles encodées d’entités conservées en cache ne sont pas des octets retransmis.
