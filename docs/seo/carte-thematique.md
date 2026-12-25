# Carte thématique de waimia.com

`carte-thematique-waimia.csv` est un relevé du 6/12/2026 : une ligne par page, son silo, son rôle, sa requête et ses mesures du jour. Il vient du pack SEO/GEO de cette date (tâche S65). Les pages fondues le 25/12/2026 en sont sorties ; le reste n'est plus tenu à jour.

Pour travailler aujourd'hui :

- la page d'une requête : `keywords.json`, champ `target` ;
- le silo d'une page : champ `category` de son JSON, clé de `SILOS` (`src/data/taxonomies.ts`) ;
- son étape, son bouton, ce qui lui manque : `../state/32-strategie.md`.

Avant de créer une page, on cherche celle qui répond déjà et on la complète (`ROUTINE.md`, section 4). Une page nouvelle s'inscrit dans `keywords.json` et dans `src/lib/internal-mesh.ts`, pas ici.

Seul `scripts/check-maillage.mjs` lit encore ce fichier, sur demande ; aucune étape de la CI ne l'appelle.
