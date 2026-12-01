# Production 12 — réception du playtest autonome

**[ZIP privé : PACK-ATTACK-P12-STANDALONE.zip](https://github.com/damslegris/PACK-ATTACK-ARENA/releases/download/production-12-standalone-playtest/PACK-ATTACK-P12-STANDALONE.zip)** · [Release](https://github.com/damslegris/PACK-ATTACK-ARENA/releases/tag/production-12-standalone-playtest) · [notice du ZIP](../../scripts/standalone12/LISEZ-MOI.txt). Le ZIP « Source code » de GitHub n’est **pas** le jeu autonome.

| Contenu vérifié | Valeur |
|---|---|
| Archive DEFLATE / fichiers extraits | **31 631 548 octets / 42 742 930 octets** (30,17 / 40,76 Mio), sept fichiers |
| SHA-256 du ZIP téléchargé | `8bb58180c93d318a3605092c0f40ad38690c111df807d33f69e80fd19a829f5f` |
| Révision du jeu exécuté | **`PRODUCTION 12 · 7681c9bf`**, bundle `23285f52862427e6dff16f240dde5f6f7982271e40f574960730c64500011f53` |
| Distribution | Tag `production-12-standalone-playtest` → `b80eedfe`, dérivé de la publication `6d173ef4`. Aucun changement dans `src/`, `runtime/`, `styles/` ni `assets/`. Les tags 10 et 11 et `main` sont inchangés. |

**Lancer :** Windows → **Extraire tout** ; Mac → double-cliquer sur le ZIP dans le Finder. Puis double-cliquer sur **`index.html`** dans le dossier extrait. Au besoin, **Ouvrir avec → Chrome ou Edge** déjà présent. Pas de serveur, installateur, terminal, droits admin, extension, outil de développement ou connexion en jeu. L’accès au téléchargement nécessite un compte déjà autorisé au dépôt privé. Pour transférer le test sur un autre poste, copier le ZIP entier.


## Ce qui a réellement été reçu

L’ouverture directe du `index.html` *de développement* a été essayée : SRI et CORS bloquent script et police en `file:`. Le `index.html` *du ZIP* utilise le chargeur disque, pas un contournement de sécurité : deux scripts classiques voisins, des URL `blob:` locales, aucun fetch de fichier local. Les 129 ressources actives occupent **53 018 643 octets** après décompression interne ; ce n’est pas la taille du dossier extrait. Elles ont toutes été comparées par SHA-256 **après** restauration dans le navigateur. Seuls le lecteur, ses matières, la notice et les licences MIT/OFL voyagent ; pas de Node, d’Electron, de Python, de galeries ni d’anciens modèles inutilisés.

L’envoi direct depuis le bac vers `uploads.github.com` a renvoyé `EOF`. C’est la [CI privée](https://github.com/damslegris/PACK-ATTACK-ARENA/actions/runs/46675269859) qui a reconstruit le ZIP au même SHA, l’a **attaché** et l’a retéléchargé. La Release publiée signale `uploaded` (asset `817933048`). Les runners de réception ont ensuite téléchargé **cet asset publié**, vérifié le SHA et les sept CRC, extrait dans un dossier neuf hors dépôt, et lancé le fichier. La redirection du CDN de téléchargement n’est pas accessible directement au bac local ; son ZIP Linux a la même empreinte. [Empreinte et tailles](qa/archive.json).


## Lecture, contenu et non-régression

- En contexte navigateur **hors ligne avant la navigation**, avec règles ordinaires de `file:`, seuls `index.html`, `Jeu/matieres.js` et `Jeu/pack-attack.bundle.js` ont été lus sur disque. **Zéro requête réseau**, aucune ressource du dépôt, zéro erreur de chargement ; la source JS réellement analysée correspond au bundle publié.
- Affiche animée, six factions, **24 livrées et huit choix d’accessoire** contrôlés sur les maillages du garage, 16 GLB, trois polices chargées et **20 sons décodés**. Grille à douze ; God Camera en inspection et retour au titre. Les quatre profils, les trois cibles, F8, les neuf secteurs, résultats, téléchargement JSON et rejeu avec une nouvelle graine ont été exercés. `test:race` à six graines : **72 arrivées, 504 checkpoints** ; sortie identique à la référence (`e33d35bb…`). Le pilote adaptatif et le contrôle de publication P12 passent également.
- **Deux essais distincts :** le parcours *fonctionnel* `content` avance le chrono sous contrôle et supprime le contenu des dessins pendant l’avance rapide ; il teste le jeu et l’export, **pas** les performances. L’essai *natif* `native` utilise les vrais callbacks, World/GL, chronos et pilote de la course ; seul le coureur est conduit par le pilote de test. Les JSON exportés avec le bouton des résultats ont été relus et comparés au journal complet, puis le rejeu a été lancé. [Protocole exécutable](../../scripts/standalone12/verify.cjs).

## Machines et navigateurs

**macOS, Google Chrome 158.0.8127.37 — confirmé.** Sur le runner macOS à GPU Apple Metal paravirtualisé, le ZIP retéléchargé passe le garage, la course fonctionnelle, l’export et le rejeu. Une **autre course en temps réel**, sans remplacer les callbacks ni les dessins, en **Auto / 60, 960×540, DPR 1**, a donné **4 726 soumissions en 81,716 s actives (57,834/s)** ; intervalles P50 **17**, P95 **18**, P99 **32,5 ms**, 20 intervalles >50 ms. CPU moyen de soumission **3,42 ms**, 107 résultats GPU (moyenne **5,28 ms**). Arrivée officielle à 78,442 s simulées ; le journal couvre aussi le délai d’affichage des résultats. Les neuf secteurs ont reçu des soumissions. Le JSON natif a été téléchargé et comparé au journal avant le rejeu. [Reçu](qa/mac.json) · [test et export complet `native/…json` dans l’artifact de CI](https://github.com/damslegris/PACK-ATTACK-ARENA/actions/runs/46676611236). Ce n’est **pas** un résultat de la machine du directeur artistique, ni un relevé de présentations à l’écran.

**Windows, Microsoft Edge 158.0.4370.33 — démarrage et contrat de jeu confirmés.** Le ZIP reçu sur la VM Windows (deux processeurs logiques déclarés, SwiftShader et non un GPU matériel) a passé les 129 empreintes, les sélections, le parcours fonctionnel complet, les neuf secteurs, F8, le JSON et le rejeu. `EXT_disjoint_timer_query_webgl2` n’y est pas disponible. **Le premier essai *natif* n’a pas fini dans les 11 minutes murales du job** : ne pas utiliser ses chiffres ni ceux de l’avance rapide comme benchmark Windows. [Étapes distinctes et artefacts](https://github.com/damslegris/PACK-ATTACK-ARENA/actions/runs/46676105753/job/142744266751) · [reçu Windows](qa/windows.json).


**Windows, Firefox 160.0.1 — pas de partie jouable sur ce runner.** Le HTML a ouvert son message « WebGL 2 est indisponible ». Ce n’est pas la preuve d’une incompatibilité de tous les Firefox ; aucune exception de sécurité ni dérogation de pilote n’a été demandée.

**macOS, Safari 27.2 — non validé.** SafariDriver a renvoyé sa propre page « Failed to open page » (`safari-resource:`), avant de charger le document. [Second essai via Launch Services](https://github.com/damslegris/PACK-ATTACK-ARENA/actions/runs/46677587630) : le système a accepté `open -a Safari`, mais la lecture de l’écran n’a pas confirmé le menu jouable. Nous ne déclarons donc ni un démarrage réussi ni une panne certaine du moteur sur tous les Safari. **Utiliser « Ouvrir avec → Google Chrome » sur Mac** si Safari est le navigateur par défaut.

**Linux, Chromium 158.0.8127.0** — mêmes SHA restaurés, vrai WebGL logiciel SwiftShader pour le lancement et les passes de contrôle, parcours fonctionnel complet, zéro réseau ; [reçu](qa/content-linux.json). Le banc logiciel n’est pas une qualification de GPU intégré. **WebGL 2 désactivé** : erreur française lisible avant le jeu, pas d’attente indéfinie ([reçu](qa/webgl-absent.json)). Si WebGL fonctionne mais signale un rasteriseur logiciel ou une limitation majeure, l’utilisateur est prévenu et peut abandonner ou continuer volontairement. Si l’entreprise interdit les scripts locaux, WebGL ou le téléchargement JSON, **ne pas modifier les protections** : utiliser un autre poste autorisé.

En outre, une course **native entière** sur le banc Linux logiciel, volontairement en Fluide à 320×200, a produit **1 658 soumissions sur 984,777 s actives (1,684/s)**. Le JSON indique 904,628 s perdues par le plafonnement historique à 50 ms/callback. Les écarts sont attendus sur un rasteriseur aussi lent ; ce test valide l’export des pires cas et **pas** la jouabilité de ce poste. Début du passage partagé avec d’autres contrôles de CI locale ; ce n’est pas un comparatif isolé. [Exemple exact du téléchargement utilisateur — course native, pas l’avance rapide](qa/exemple-linux-natif.json) · [contrôle de lecture](qa/natif-linux.json).

**Autres pannes reproduites sur le chargeur du ZIP :** dossier `Jeu/` absent → invitation à extraire le dossier complet ; `DecompressionStream` absent → choix d’un navigateur récent ; accès à `window.localStorage` refusé → démarrage normal en Auto/60 avec bilan, sans aucune lecture. [Relevé](qa/extraction.json).

## Obtenir un relevé utile sur votre propre machine

1. Ouvrez le fichier extrait : **Auto, cible 60, bilan activé**. Aucun accès aux préférences, aux records ou à l’apprentissage d’une autre installation. Le profil apprend **dans cet onglet** ; recharger recommence le test. Pour comparer deux ordinateurs, gardez une fenêtre de taille comparable et faites deux courses avant de fermer.
2. Terminez une course. **Avant « Rejouer », cliquez sur « ↓ Bilan cadence »**. Renvoyez manuellement le `PACK-ATTACK-12-course-….json` téléchargé. F8 est facultatif. On peut désactiver l’enregistrement dans Options avant la course.
3. Comparez `total.submissionsPerSecond`, `total.intervalMs.{p50,p95,p99}`, les neuf `sectors`, les pires `spikes`, `quality` (profil, cible, changements et tampons) et `timing` (écart simulation / temps actif et perte au plafond de 50 ms). Les pauses et les onglets cachés ne font pas partie de la fenêtre mesurée.
4. `hardwareAtFinish` décrit le système et le navigateur déclarés, le GPU si exposé, les capacités WebGL utiles, le nombre de processeurs logiques et la mémoire si exposés, l’écran/la fenêtre **en pixels CSS**, le DPR et la définition 3D réelle. Le navigateur peut arrondir la mémoire ou masquer la version mineure et le GPU. `cpuSubmitMs` mesure le travail de soumission, pas tout le CPU. `gpuMs.n = 0` et quantiles `null` signifient **non mesuré**, pas « GPU en 0 ms ». Les temps GPU arrivent de façon asynchrone. Ni les soumissions ni les callbacks ne prouvent la présentation physique à l’écran.

La capture des capacités est faite une fois à l’arrivée, pas à chaque frame. Aucun envoi, nom de poste, chemin local, numéro de série ou identifiant persistant. Les reçus de CI documentent uniquement nos propres machines de test. Les JSON du joueur restent sur son poste.
