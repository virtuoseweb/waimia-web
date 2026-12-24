# `@waimia/papier` : le nouveau design

Ce paquet monte les pages du nouveau design en HTML complet, ordinateur et téléphone. Le site ne l'utilise pas encore : aucune route Astro ne l'appelle, waimia.com ne change pas.

```bash
node rendre.mjs                      # monte les pages dans .tmp/pages (une page : node rendre.mjs accueil-v17)
node rendre.mjs --verifier           # compare chaque fichier à empreintes.json, code 1 au premier écart
node rendre.mjs --ecrire             # refait empreintes.json, après un changement voulu
node bin/importe.mjs --tout          # relit tout src/content et signale chaque contenu qui ne se pose pas dans un modèle
node bin/importe.mjs services site-web-ia    # écrit le texte d'un contenu dans .tmp/importe
```

| Dossier | Contenu |
| --- | --- |
| `pages.json` | les 46 modèles, leur version et leur module |
| `gen/` | un module par page, les scènes et les affiches (`gen/scenes/`) |
| `textes/` | le texte de chaque page |
| `kit-v15/` | les pièces communes : couleurs, titres, en-tête, pied, trait, mouvement |
| `donnees/` | le catalogue des pages, leurs titres courts, le cadrage des affiches |
| `bin/` | le convertisseur de contenu et la lecture des affiches |
| `rend.mjs` | `rend(modele, contenu)` : une page prête pour le site, avec ses images, ses liens relatifs et son `<main>` |
| `images.json` | l'image du site derrière chaque adresse `/_blob/…` ; les captures ajoutées pour ce design sont dans `public/images/papier/` |

Les affiches viennent de `scripts/illustrations/svg/` : modifier un dessin change les empreintes.

## Ce qui manque avant la mise en ligne

- `rendre.mjs` sort les pages dans l'enveloppe des maquettes ; `rend.mjs` les prépare pour le site, mais aucun gabarit Astro ne les reçoit : ni balises de référencement, ni données structurées, ni police hébergée, ni formulaire branché.
- `rend.mjs` ne monte pas encore les articles.
- `donnees/catalogue.json` est un relevé du 24 décembre 2026, pas une lecture du site.
- Les modules viennent d'une copie sans commentaires. Tant que les pages évoluent dans les maquettes, une correction faite ici serait perdue à la copie suivante.
