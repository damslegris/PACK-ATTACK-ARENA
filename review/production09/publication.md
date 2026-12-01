# Procès-verbal de publication · La Manufacture

**Clone reçu : `921f78a35f8853311ac05e7bd1cb335f3c83e7f5`.** Jeu et dossier ont été ouverts par HTTP depuis la même copie GitHub propre, sans npm ni Blender dans le lecteur. Les outils de mesure et leurs sorties étaient en dehors du clone. Ces reçus ont été ajoutés *après* la lecture : ils ne sont pas censés se certifier eux-mêmes.

| Contrôle | Observation | Original |
|---|---|---|
| Quel programme a tourné ? | Chromium 131 a analysé le bundle de 955 203 octets, SHA-256 `73bfdd3a88f4496846ee7c6bd3efa78a93e55d0ae62440630947680cf35564dc`. Badge **PRODUCTION 09 · 33273953**. | [Reçu du jeu](qa/recu.json) · [titre](publication/titre.jpg) |
| Le jeu a-t-il effectivement roulé ? | Du décompte à z = −62,11 m, accélérateur au clavier, 12 concurrents, aucun pilotage automatique. 113 fichiers transférés concordent avec le manifeste, dont 16 GLB (52 958 640 octets au total). | [Image du roulage](publication/roulage.jpg) |
| Que lit la salle ? | 48 paires de studio, 13 de conduite et 7 d’atelier sélectionnées dans l’interface ; **254 ressources** comparées aux fichiers du clone. Lecture et déplacement dans cinq MP4 et un M4A ; plages valides 206, hors fichier 416. Aucun débordement horizontal à 390 px, aucune erreur de page. | [Reçu de la salle](qa/galerie.json) · [cabine après lecture](publication/cabine.jpg) |
| Le film est-il complet ? | Une seule prise, du décompte au classement : **114,6 s**, 573 images à 5 Hz, distinctes après décodage. Le film est muet ; l’audition Web Audio est séparée. | [Film](cinema/course.mp4) · [planche tirée du film](planches/course.jpg) · [décodage](qa/media.json) |

Pour **jouer sur Mac**, suivre le [README](../../README.md). Pour comparer les éditions, ouvrir [la salle](index.html) depuis le serveur. Voir aussi [les corrections et le protocole de playtest](validation.md), les [mesures de coût](cout.md) et les [maîtres éditables](../../blender/production09/README.md). La vérification automatisée porte sur le navigateur et le contenu servi ; le confort, la qualité perçue en conduite et la cadence sur le Mac cible restent à juger sur ce matériel. Le retour 08 est le tag `production-08-matiere-et-propulsion` ; aucune fusion dans `main`.
