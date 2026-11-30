# Réception du lecteur · Production 10

Le dépôt de travail n’est pas la preuve du programme téléchargé. Le jeu a d’abord été reçu depuis GitHub dans un clone propre, sans `node_modules`, démarré uniquement par Python. Le navigateur n’a pas utilisé d’outil de fabrication dans ce clone.

| Identité | Valeur |
|---|---|
| Branche livrée | `arena/8ffc9ed8-pack-attack-arena` · [PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1), sans fusion |
| Retour publié | `production-09-la-manufacture` → `28bf5b98c23334b0ebf74900f47a67b1e57251e4` |
| Checkout de réception du programme | `a29c1321673eada2e8e5bdc34c10bf4f94b09579` |
| Source affichée au titre | **`PRODUCTION 10 · 71b0f82a`** |
| SHA-256 du script réellement exécuté | `5b8db3c49296b41194f17edcbf0d7406e7f557f5e9e4c7c8366bc3dbe88371f4` (966 732 octets) |

**Jeu.** 236 fichiers signés au disque. Dans le premier court roulage : 115 réponses locales, 53 773 688 octets, 16 GLB. Le texte du script parsé par Chromium a la même empreinte que le bundle du manifeste, l’attribut d’intégrité de l’entrée lui correspond. Une partie ordinaire est passée de COUNTDOWN à RACING jusqu’à z −62,01 m, 12 coureurs, pas d’autopilote ni d’erreur. [Reçu du programme](qa/recu-joueur.json). Les 236 entrées comprennent également des ressources conservées et non demandées dans cette partie.

**Reconstruction.** Depuis les GLB livrés, un atelier séparé a refait les index de champ, le contrôle TypeScript, le bundle, l’entrée et le manifeste. 236 empreintes sur 236 identiques. [Rejeu](qa/rejeu.txt) · [empreintes](qa/reconstruction.json). Ce contrôle ne prétend pas reconstruire à l’octet tous les rendus Blender.

## Ouvrir le bon lecteur sur Mac

1. Dans GitHub Desktop : **Current Branch → `arena/8ffc9ed8-pack-attack-arena`**, puis **Fetch origin / Pull origin**. Ne pas ouvrir une ancienne copie ou une archive.
2. **Repository → Open in Terminal**. Arrêter l’ancien serveur si besoin. `python3 scripts/serve.py 8097` lance le serveur local et vérifie le manifeste. Si 8097 est pris, employer le même autre port au terminal et au navigateur.
3. Dans Safari ou Chrome avec WebGL 2 et accélération matérielle, ouvrir `http://127.0.0.1:8097/`. Vérifier le badge **71b0f82a**, entrer au paddock, sélectionner 06, tourner le sachet puis prendre le départ normal. Observer les deux bras pendant le compte à rebours et le ticket à la première bonne filière. Laisser le terminal ouvert.
4. La salle est à `http://127.0.0.1:8097/review/production10/`. Une salle qui affiche les bonnes images ne suffit **pas** à identifier le jeu dans un autre onglet. Après un Pull, redémarrer le serveur et recharger le jeu. Pas d’installation npm, de ZIP ni de Blender pour jouer.

Le dernier commit de rapport peut être postérieur à la révision affichée dans le jeu. La réception artistique et la cadence GPU restent à vérifier sur le Mac de destination ; les [mesures logicielles](cout.md) et les films ne sont pas cette validation.
