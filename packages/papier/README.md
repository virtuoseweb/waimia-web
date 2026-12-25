# `@waimia/papier` : le nouveau design

Ce paquet monte les pages du nouveau design en HTML complet, ordinateur et téléphone. Le site passe au nouveau design route par route : les quinze métiers, `/secteurs` et `/modeles-ia` d'abord (25 décembre 2026).

```bash
node essai.mjs blog/mon-article      # monte un contenu du site et dit ce qui ne va pas : phrase perdue, image absente, ancre morte, titre abîmé
node essai.mjs                       # la même chose pour tout le site, une minute environ (Node 22.15 ou plus récent)
node rendre.mjs                      # monte les maquettes dans .tmp/pages (une page : node rendre.mjs accueil-v17)
node rendre.mjs --verifier           # compare chaque fichier à empreintes.json, code 1 au premier écart
node rendre.mjs --ecrire             # refait empreintes.json, après un changement voulu
node bin/importe.mjs services site-web-ia    # écrit le texte converti d'un contenu dans .tmp/importe
```

| Dossier | Contenu |
| --- | --- |
| `pages.json` | les 46 modèles, leur version et leur module |
| `gen/` | un module par page, les scènes et les affiches (`gen/scenes/`) |
| `textes/` | le texte des 46 pages témoins ; une page du site lit le sien dans `src/content` |
| `kit-v15/` | les pièces communes : couleurs, titres, en-tête, pied, trait, mouvement |
| `donnees/` | la liste des pages, leurs titres courts, le cadrage des affiches |
| `bin/` | le convertisseur de contenu, la liste des pages, la lecture des affiches |
| `site.mjs` | la porte entre le site et le paquet : `ouvre()`, puis `page(collection, slug)` ou `unique(nom)` |
| `rend.mjs` | une page prête pour le site : images servies, liens relatifs, `<main>`, menu et pied communs |
| `formulaires.mjs` | où part chaque formulaire d'une page montée, et ses champs de garde |
| `hors-build.mjs` | le même générateur ouvert sans construire le site, pour `essai.mjs` et les tests |
| `images.json` | l'image du site derrière chaque adresse de maquette ; les captures ajoutées pour ce design sont dans `public/images/papier/` |

Les affiches viennent de `scripts/illustrations/svg/` : modifier un dessin change les empreintes.

## Mettre une page du site dans le nouveau design

L'interrupteur est le fichier de route. Il garde sa tête et ses données structurées, et remplace son gabarit :

```astro
---
import { pagePapier } from '../../lib/papier';
import Papier from '../../layouts/Papier.astro';
const { page, jsonLd } = await pagePapier('secteurs', slug);
---
<Papier title={titre} description={description} jsonLd={[article, ...jsonLd]} page={page} />
```

- `src/lib/papier.ts` donne au paquet les collections passées par leurs schémas et le code du site. `jsonLd` porte ce que la page montre : fil d'Ariane, questions, vidéos.
- `src/layouts/Papier.astro` pose la tête, la police, les cookies et les statistiques. Ni `global.css` ni `ClientRouter`.
- La police est `public/fonts/schibsted-grotesk.woff2` : Schibsted Grotesk variable, 400 à 900, jeu latin de Google Fonts (v7, licence SIL OFL 1.1). Les flèches « → » n'y sont pas et prennent la police du système.
- La liste des pages, les pages voisines et le cadrage d'un dessin récent se calculent à chaque construction. En `dev`, relancer le serveur après un changement de contenu.
- Revenir en arrière : remettre l'ancienne route.

Une page qui n'existe qu'une fois (la liste des métiers, les modèles d'IA) n'a pas de contenu dans `src/content`. Son texte est dans `textes/`, titre et description compris, et sa route demande `pageUnique('index-secteurs')`. Pour en ajouter une : sa ligne dans `UNIQUES` (`rend.mjs`), une `description` dans son texte, sa route.

Les pages voisines d'un métier se choisissent à la main, dans `SUITES_DU_METIER` (`src/lib/sector-cases.ts`). Les autres pages les prennent dans leur contenu, ou par ressemblance.

## Ce que la page change à son contenu

- Un article s'ouvre sur la première phrase de sa réponse. Sa description reste dans la tête de la page.
- Boutons de l'ouverture, ressource principale, pages voisines et clôture prennent les mots du modèle.
- Les anciens dessins placés dans le texte des guides et des comparatifs ne sont pas repris ; les captures et les vidéos le sont.
- Un troisième lien vers la même page redevient du texte, ou quitte la liste s'il y était seul.
- Le trait d'union insécable des maquettes devient un trait ordinaire ; le style garde le mot entier (`.uni`).

Tout le reste du texte doit se lire sur la page : `essai.mjs` le contrôle phrase par phrase. Il signale aussi une introduction sans intertitre, qui se rangerait sous le titre de la section d'avant.

## Les formulaires

Dans les maquettes, un envoi est joué. Sur le site, `formulaires.mjs` donne à chaque `<form>` sa route, le piège à robots, l'heure d'arrivée et ce que la route attend ; un formulaire qu'il ne connaît pas, une ressource sans fichier à joindre ou un envoi encore joué arrêtent la construction.

| Formulaire | Route |
| --- | --- |
| la lettre du pied, sur toutes les pages sauf les pages de campagne | `/api/newsletter` |
| la ressource au milieu d'un article, sur la page d'un outil ou d'un service | `/api/lead-magnet` |
| la demande au bas d'une page de campagne, avec ce qu'on y a choisi | `/api/contact` |

- `src/scripts/papier-formulaires.ts` les envoie et affiche la réponse du serveur. Sans JavaScript, le navigateur les envoie lui-même.
- La phrase et la case sur la relance à trois jours ne paraissent que si `RELANCE_SECRET` est posé.
- `src/components/seo/Provenance.astro` dit d'où vient la demande. Chaque page se charge en entier : on connaît la page précédente et la campagne, plus la page d'arrivée ni le parcours.
- `scripts/tests/papier-formulaires.test.mjs` monte de vraies pages, remplit leurs formulaires et les envoie aux vraies routes.

## Ce qui manque pour les pages suivantes

- Les formulaires des pages uniques (contact, diagnostic, lettre des articles, ressources) se branchent avec leur page.
- Six pages n'ont pas de modèle général : audit, conformité IA, diagnostic, page auteur, index des formations, index des landings. Trois outils (calculateur de rentabilité, prix des modèles, grille des tâches) attendent ce qu'on y remplit.
- Les modules viennent d'une copie sans commentaires. Tant que les pages évoluent dans les maquettes, une correction faite ici serait perdue à la copie suivante ; `site.mjs`, `rend.mjs`, `formulaires.mjs`, `hors-build.mjs`, `essai.mjs` et `rendre.mjs` se modifient ici.
