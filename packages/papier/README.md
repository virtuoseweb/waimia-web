# `@waimia/papier` : le nouveau design

Ce paquet monte les pages du site en HTML complet, ordinateur et téléphone. Toutes les pages publiques passent par lui depuis le 25 décembre 2026. Il est la source du design : une maquette reprise dans un artefact part d'ici et y revient.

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
| `textes/` | le texte des 46 pages témoins ; une page du site lit le sien dans `src/content`. `outils-en-ligne.mjs` : ce que la charte, la checklist et la grille des tâches écrivent autour de leur contenu |
| `kit-v15/` | les pièces communes : couleurs, titres, en-tête, pied, trait, mouvement |
| `donnees/` | la liste des pages, leurs titres courts, le cadrage des affiches, les mots que les modèles écrivent (`mots-du-site.json`), les prix et adresses du site (`code.mjs`) |
| `bin/` | le convertisseur de contenu, la liste des pages, la lecture des affiches |
| `site.mjs` | la porte entre le site et le paquet : `ouvre()`, puis `page(collection, slug)` ou `unique(nom)` |
| `rend.mjs` | une page prête pour le site : images servies, liens relatifs, `<main>`, menu et pied communs |
| `aussi.mjs` | « Sur le même sujet » : les liens calculés par `src/lib/internal-mesh.ts`, et la date de mise à jour |
| `suites.mjs` | où mener ensuite : la fin d'un article selon son intention, les autres cas d'un cas client, la ressource gratuite d'un service |
| `allege.mjs` | la feuille de style de la page, réduite aux pièces qu'elle montre |
| `hauteur.mjs` | la hauteur d'écran lue une fois : au téléphone, `svh` et `vh` bougent avec la barre d'adresse dans tous les navigateurs sauf Safari. Écrire `svh` et `vh` dans les scènes comme avant |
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
| la demande de la page Contact, et celle au bas d'une page de campagne, avec ce qu'on y a choisi | `/api/contact` |
| le rapport d'un calculateur, du diagnostic ou d'une grille, sur la page de l'outil | `/api/lead-magnet` |
| une recherche ou un tri dans une liste | aucune : le script de la page répond (`data-form-local`) |

Un outil calcule son résultat sur la page et n'a pas toujours de fichier à joindre. À l'envoi, l'événement `cv:collect` demande au script de l'outil ses lignes (`summary`), son titre (`headline`) et ses réponses brutes (`result`), que le serveur recompte pour le rapport ; le script refuse l'envoi en posant `error`. Sans ce script et sans fichier, la page ne se monte pas.

- `src/scripts/papier-formulaires.ts` les envoie et affiche la réponse du serveur. Sans JavaScript, le navigateur les envoie lui-même.
- La phrase et la case sur la relance à trois jours ne paraissent que si `RELANCE_SECRET` est posé.
- `src/components/seo/Provenance.astro` dit d'où vient la demande. Chaque page se charge en entier : on connaît la page précédente et la campagne, plus la page d'arrivée ni le parcours.
- `scripts/tests/papier-formulaires.test.mjs` monte de vraies pages, remplit leurs formulaires et les envoie aux vraies routes.

## Où corriger

- Tout se modifie ici : ce paquet est la seule source du design. Une nouvelle maquette part de ces fichiers.
- Le texte d'une page unique est dans `textes/`, celui des autres dans `src/content/`.
- Vingt-six adresses ont été dessinées et écrites une par une : la première page de chaque famille, et quelques articles (`DESSINEES`, dans `rend.mjs`). Elles servent leur propre page, texte compris, à la place du modèle général. Leur texte se corrige dans `textes/<nom>.mjs` ; `src/content/` ne leur donne plus que leur titre, leur description, leurs dates et leur catégorie. `essai.mjs` le rappelle quand on les monte.
- Le mot qu'un modèle écrit autour d'un contenu est dans `donnees/mots-du-site.json`.
- Un défaut vu sur une page se corrige dans sa pièce : scène dans `gen/scenes/`, pièce commune dans `kit-v15/`. Une pièce commune changée se vérifie avec `node essai.mjs` sur tout le site.
- Sans modèle général, une page unique garde son propre module dans `gen/` : audit, conformité IA, page auteur, formations, campagnes.
