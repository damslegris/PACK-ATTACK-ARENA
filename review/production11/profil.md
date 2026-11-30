# Priorités après démontage du témoin

À la grille A, douze acteurs, Fluide 704 × 396 DPR 1, Chromium 131 SwiftShader : médiane bloquée **1 542 ms** au départ de la série, **1 366 ms** à la répétition. Sans la sonde d’environnement : **703 ms** ; sans le seul champ diffus de halle : **1 462 ms** ; version non éclairée (borne, pas solution) : **532 ms**. Les impressions et l’acier perdent leur réponse sans la sonde. Premier chantier : garder la même lumière filtrée avec une lecture matérielle plus courte ; ne pas supprimer l’éclairage spatial. Les petites différences sont du même ordre que la dérive du témoin ; ces coûts ne s’additionnent pas.

Autre constat : le lot unique de végétation envoie **86 040 triangles** à chaque grille même si seule une fraction des arbres entre dans l’image. Partitionner le lot sans enlever un seul arbre. Dans B Moyen, geler une carte d’ombres déjà rendue fait passer **602 050 → 422 073 triangles**. Éviter les mises à jour redondantes ; garder mobiles les contacts et les obstacles.

En A Élevé, retirer uniquement le multisampling 4× du tampon HDR (garder contact, réflexion, défocalisation et composition) : **7 199 → 2 701 ms** sur ce rasteriseur. Ce n’est pas la preuve que l’AO ou les reflets coûtent chacun la différence mesurée. Conserver le multisampling pour Showcase, ne pas en hériter en Équilibré. En D Fluide l’obturation et les traits ne sont pas le premier poste : les garder.

**B seul ne suffit pas.** À la grille Fluide, les cellules boisées et les regroupements à l’intérieur des articulations ont réduit les triangles (379 105 → 342 115), mais le nombre d’appels net a augmenté (370 → 376) et la médiane ponctuelle n’a pas baissé. Les arbres sortant du champ ne sont plus envoyés ; cette étape seule n’est pas une percée de cadence.
