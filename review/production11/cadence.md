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
