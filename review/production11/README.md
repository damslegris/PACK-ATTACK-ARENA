# Production 11 · Budget de trame

**En production.** L’édition artistique approuvée est le tag immuable [`production-10-showcase`](https://github.com/damslegris/PACK-ATTACK-ARENA/tree/production-10-showcase) → `f61147a3ec585c096c0f9e47ca0259064356ae8f`. 236 fichiers vérifiés, programme `71b0f82a`, SHA-256 `5b8db3c49296b41194f17edcbf0d7406e7f557f5e9e4c7c8366bc3dbe88371f4`. Le [dossier 10](../production10/README.md), les sources, maîtres et actifs sont dans ce tag ; aucun second projet embarqué.

**Deux éditions sur Mac.** Conserver le dépôt habituel sur la branche `arena/8ffc9ed8-pack-attack-arena` dans GitHub Desktop. Après Pull, `python3 scripts/serve.py 8097` depuis ce dépôt → `http://127.0.0.1:8097/` (client 11). Dans un autre dossier :

```sh
git clone --depth 1 --branch production-10-showcase https://github.com/damslegris/PACK-ATTACK-ARENA.git PACK-ATTACK-SHOWCASE
cd PACK-ATTACK-SHOWCASE
python3 scripts/serve.py 8098
```

`http://127.0.0.1:8098/` doit afficher **PRODUCTION 10 · 71b0f82a**. Ne pas faire de Pull dans cette copie figée. Sur les deux : WebGL 2, pas de compilation ni de compte de jeu.

**Régie 11 : F8** (Fn–F8 si les touches multimédia sont prioritaires) affiche/masque les intervalles rAF, cadence moyenne, P95, temps JS avec soumission au pilote, GPU si requête valide, résolution, appels et triangles. Pas de lecture synchrone de pixels dans ce moniteur. Les raccourcis de capture macOS restent disponibles.
