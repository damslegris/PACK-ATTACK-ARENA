# Empreinte disque

Exécuter `npm run audit:size` depuis le dossier du jeu. Le rapport JSON indique les tailles non compressées par catégorie et les fichiers les plus volumineux. Il exclut les dépendances de développement, les caches et l’historique Git.

La taille totale du projet est informative. Le temps de chargement, la mémoire du navigateur et la cadence d’affichage se mesurent séparément dans le jeu.

Production 02 uses GitHub. There is no project-total cap; `delivery/` (a historical local export), dependency trees and caches are excluded. The audit counts local file bytes, **not** Git pack size, bytes requested to play, upload size, GPU residency or frame time. For those distinctions see [ART_HANDOFF.md](../ART_HANDOFF.md).
