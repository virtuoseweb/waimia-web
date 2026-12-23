# 33. Refonte visuelle de waimia.com, type de page par type de page

Plan écrit le 11 décembre 2026 sur le build `origin/main` e806be08 (merge #381), servi en local sur `http://localhost:4399`. Il habille l'ordre canonique des sections de `32-strategie.md` (section 3) sans le contredire ; chaque écart est signalé avec la ligne citée (section 5). Il ne remplace aucun lot de `32-` : ses lots V s'y rattachent (section 4).

Ce plan ne modifie rien. Tout chiffre vient d'une mesure rejouable (annexes A à C) ; une affirmation sans mesure est marquée « non mesuré » avec le moyen de la mesurer.

## 0. Conventions, sources et instruments

### 0.1 Instruments

- **Mesure** : `mesure.mjs` (annexe B), Playwright sur Chrome, une page à la fois, deux tailles : `d` = 1440 × 900 et `m` = 390 × 844, locale fr-FR, animations actives (pas de `reducedMotion`). Avant toute mesure, défilement à la molette (300 px toutes les 120 ms) jusqu'au bas de page, puis passage `scrollIntoView` sur chaque `.reveal` resté masqué, retour en haut, attente de 1,5 s. Un défilement par `scrollTo` rapide saute des `IntersectionObserver` : rejoué sur `/services/automatisation-make` (390), `/secteurs/comptabilite` (1440) et `/ressources/diagnostics/maturite-ia` (390), il laissait jusqu'à 5 reveal masqués là où la molette en laisse 0. Les chiffres de ce plan viennent de `final/mesures.json` : la passe complète `run4`, plus les seuls champs de recouvrement du H1 repris de la passe `run5` faite avec l'instrument corrigé (piège 0.2, `fusion.mjs`, annexe B).
- **Contrôle** : `verifie.mjs` (annexe B) lit le `mesures.json` et sort 0 si tous les critères tiennent, 1 au premier écart (tous listés), 2 si le fichier est illisible.
- **Contrôles du dépôt rejoués** (worktree `audit-visuel`, même commit) : `node scripts/check-page-rhythm.mjs` (exit 0, 6 pages G1, 0 écart) ; `node scripts/check-page-rhythm.mjs --report` (exit 0) ; `node scripts/check-hero-illustrations.mjs` (exit 0, « 228 contenus, 0 sans hero, 0 dessins partagés (sans baseline) »).
- **Captures** : `run4/<clé>-<d|m>-fold.png` (premier écran) et `run4/<clé>-d-full-<i>.jpg` (tranches de 15 000 px), prises avant le test de tabulation : dans la passe `run3`, la tabulation passait avant la capture et laissait le méga-menu « Ressources » ouvert sur les premiers écrans à 1440 ; chaque diagnostic a été relu sur `run4`. Les dossiers de sortie sont éphémères ; l'annexe A donne la commande qui les reproduit. Chaque constat de ce plan porte son chiffre en ligne, pas seulement un nom de capture.
- **Sorties** : tous les chemins `run4/`, `run5/`, `final/`, `v2/` et `v3/` cités dans ce plan sont relatifs au dossier `/Users/simonberos/waimia-web/.worktrees/audit-visuel/captures-refonte/`, hors suivi git, jamais commité. Passe régénérée le 11/12/2026 de 19 h 53 à 20 h 22, contre le build e806be08 servi sur le port 4399, avec les scripts de l'annexe B extraits de ce fichier (`scripts/`) : `run4/` (passe complète avec captures, 133 images, `mesures.json`, `cibles.json`), `run5/` (recouvrement), `final/` (`mesures.json` fusionné, `cibles.json`, `verdict.txt` rejoué après la révision de R3, l'ancien en `verdict-167.txt`, `table.md`, `stats.txt`), `v2/` (essais de l'annexe A.1 : 10 captures et `essais.json`, script `scripts/essai-v2.mjs` réécrit d'après le protocole ; essai D28 rejoué le même soir à 21 h 25 sur la nouvelle page d'essai, `scripts/essai-d28.mjs`, 6 captures `billet-*` et `essai-d28-billet.json`), `v3/` (`motion.json` et quatre rejeux `cls-<clé>.json`). La première passe, du même jour, avait été perdue avec son dossier de travail ; les écarts entre les deux passes sont corrigés dans le texte, sauf les comptes de l'essai D28 et les pics de CLS, déclarés à leur place.

### 0.2 Pièges de mesure déclarés

- **Capture pleine page au-delà de 16 384 px** : Chromium recopie le haut de la page dans la suite de l'image. Les anciennes captures `*-d-full.jpg` du juge le montrent sur service pilier, secteur, guide, comparatif, hub ressources et utilitaire. Aucun diagnostic n'est tiré de la partie recopiée ; `mesure.mjs` découpe en tranches de 15 000 px.
- **Bandeau cookies** : `#cookies-banner` est fixe en bas (`src/components/ui/organisms/CookiesBanner.astro:40-44`, `z-index: 80`). Son haut est à 788 px à 390 et à 833 px à 1440 tant que le visiteur n'a pas choisi (clé `waimia_cookies_consent`, `CookiesBanner.astro:113`). Un CTA dont le bas dépasse ce haut est caché au premier écran du premier visiteur, même s'il passe le seuil de 844 px de la règle du hero.
- **Chevauchement voulu** : le titre qui passe sur l'illustration du hero est une signature (`src/components/sections/HeroSplitMedia.astro:289-316`, mode `multiply`). Le défaut mesuré n'est pas le chevauchement, c'est son ampleur : le nombre de lignes du H1 posées sur l'**encre** du média (`h1InkLines`).
- **Boîte de l'image contre encre** : la première version de `mesure.mjs` comptait les lignes dont la boîte recoupait la boîte de l'élément `<img>`. Deux biais : (1) `hero-essay` et `hero-case-study` posent l'image en `object-fit: contain` et `multiply` dans une boîte de 44 % de large sur toute la hauteur du hero (`HeroCentered.astro:982-994` et `:1112-1125`), si bien que le fond clair du dessin, invisible à l'écran, comptait comme recouvrement ; (2) `range.getClientRects()` rend un fragment par changement de style, si bien qu'une ligne coupée par un `<i>` comptait deux fois (`/ressources/templates-n8n` et `/services/applications-internes` : 4 lignes comptées, 2 réelles). L'instrument corrigé regroupe les fragments par ligne et lit les pixels de l'image sous chaque ligne : une ligne compte si plus de 5 % des points échantillonnés s'écartent du fond de la page de plus de 40 en distance RVB. Un média dont les pixels ne se lisent pas (`svg`, `canvas`, `video`, image non décodée ou canevas contaminé) compte d'après sa boîte, jamais pour 0 (`h1InkUnread` dit combien de médias sont dans ce cas) : la première version de la correction les sautait et rendait un faux vert, falsifié à l'annexe C. Recoupé sur les captures `run4` : billet mesuré, guide, outil et formation à 0 (le titre finit sur le crème), secteur à 1, actualité et billet témoin à 2, cas client et comparatif à 3. Les deux mesures restent dans la table 1.1 (encre / boîte).
- **Cibles tactiles** : `tinyTargets` compte les cibles de moins de 24 px de côté, hors liens en ligne d'un paragraphe. Il ne modélise pas l'exception d'espacement du critère 2.5.8 : ce sont des **candidats**, à confirmer par mesure d'espacement avant d'être déclarés en écart.
- **`ctas`** : liens et boutons stylés de 36 px de haut au moins dans le bloc du H1. Sur `/contact`, la conversion de tête est faite d'onglets hors de ce bloc (`data-switch="message"`, `src/components/ui/organisms/conversion/ContactConversion.astro:33`) : `mesure.mjs` les lit à part (`switchBottom`).
- **Focus** : `focusMissing` liste, parmi les 12 premiers arrêts de tabulation, ceux qui n'ont ni `outline` ni `box-shadow`. Il ne juge pas le contraste de l'anneau (1.4.11 de l'indicateur) : non mesuré, à relire sur capture clavier.

### 0.3 Références

- **Grille** : `29-goal-excellence-pages.md` section 2, axe Design, critères 10 (GF-1 à 1440 et 390), 11 (CTA au-dessus de la ligne de flottaison à 390), 12 (sections du catalogue, rythme, illustration) et 13 (contraste AA, cibles tactiles, clavier) ; critère 21 de la grille de `32-` section 5 (« La page atteint la cible de la fiche de son type »), qui se juge avec les lots V, sur leurs pages témoins. Ces critères binaires sont un plancher : la note de l'axe Design vient du juge de style (`29-` section 9 : « Ils ne suffisent plus pour 10/10 », règle J de la section 4) ; section 6 : débordement horizontal nul sur tout le build.
- **WCAG** : 1.4.3 (texte 4,5:1, grand texte 3:1), 1.4.11 (composants et graphismes 3:1), 2.4.7 (focus visible), 2.5.8 (cible de 24 px, niveau AA, WCAG 2.2). Le critère 2.5.5 de la mission (44 px) est de niveau AAA : il est visé pour les CTA et les boutons du hero (tous de 48 px de haut au moins dans la mesure), pas exigé des liens de navigation.
- **Décisions de Simon** (R1, `docs/state/R1-decisions.md`, déposé dans le dépôt par d1f67b3b) : D16 (bibliothèque gardée, `R1-decisions.md:26`, dépassée par `29-` §13 : les sections qu'aucune page n'emploie sont retirées, PR #385), D28 (test d'un accent bleu sur une page après S96 et S97, `R1-decisions.md:38`), D31 (photo et prénom de Simon près des boutons, `R1-decisions.md:41`), D32 (retrait de l'italique décoratif, des « § », du bandeau décoratif de l'accueil et des flèches de ligne, `R1-decisions.md:42`). S96 et S97 sont livrées (`21-goal-seo-geo-registre.md:20-21`, #211 et #212) : la condition de D28 est remplie. S95 (photo au-dessus des boutons d'audit) était bloquée faute de photo ; `/images/simon/simon-beros-avatar.webp` existe et sert déjà sur 7 contenus (section 1.4, G7).
- **Règles du dépôt** : tokens figés (valeurs, calculs et transparences sur variables existantes permis) ; un nouveau type ou une variante part d'une maquette en artefact (`29-` §13), portée par son lot V, preuve sur le build servi ; italique = surligneur rare, 4 à 6 `<i>` par page ; couleur complémentaire seulement par `var(--complementary)` ; hero à un seul lede, bas des CTA à 844 px au plus à 390 × 844 (`AGENTS.md`, leçons actives).

### 0.4 Tokens et contrastes utiles (calculés)

Formule WCAG sur les valeurs de `packages/ds-tokens/tokens.css`.

| Avant-plan | Fond | Rapport | Usage permis |
| --- | --- | --- | --- |
| `--muted` #67615D | `--paper` | 5,42 | texte courant |
| `--muted` | `--paper-3` | 4,63 | texte courant |
| `--muted` | `--ink` | 3,23 | grand texte seulement |
| `--accent` #C94F2E | `--paper` | 4,02 | grand texte, forme |
| `--paper` | `--accent` | 4,02 | grand texte seulement : bouton de 13 px en écart |
| `--paper` | `--accent-sur-clair` #A83D20 | 5,57 | bouton, texte |
| `--complementary` #2090A8 | `--paper` | 3,32 | forme, filet, ombre pleine (1.4.11) ; texte : non |
| `--complementary` | `--paper-2` | 3,09 | forme seulement |
| `--complementary` | `--paper-3` | 2,84 | aucun |
| `--complementary` | `--ink` | 5,26 | texte permis sur fond sombre |
| `--ink` | `--complementary` | 5,26 | texte sombre sur aplat bleu |
| bleu d'illustration #75B0D7 | `--paper` | 2,09 | illustration seulement (pas un token, `waimia-illustration/SKILL.md`) |
| ardoise de l'essai D28 : `color-mix(in srgb, var(--complementary) 60%, var(--ink))` = #185B68 | `--paper` / `--paper-2` / `--paper-3` | 6,82 / 6,35 / 5,83 | texte, lien, bouton (lot V3) |
| blanc | ardoise #185B68 | 7,68 | bouton plein (lot V3, mesuré au survol du CTA de tête) |
| ardoise #185B68 | `--ink` | 2,56 | aucun : d'où `--accent-sur-sombre` sur `--complementary` (5,26) dans l'essai |

## 1. Constat global chiffré

Mesure finale : `final/mesures.json`, 80 mesures (40 clés × 2 tailles) : les 28 types de la table 1.1 de `32-` qui se rendent (fichier non routé exclu, hub compté deux fois), 6 témoins de lots qui diffèrent de la page mesurée (clés `t-…`) et 6 étalons G1 (clés `g1-…`). Les clés `accueil`, `service-pilier`, `sous-service`, `service-autonome`, `audit`, `remerciement`, `utilitaire` et `g1-make` ont été remesurées après deux corrections de l'instrument (exclusion de l'aperçu au survol `.eep-reveal`, masqué par design, `src/sections/eeat-panel/Component.astro:1190-1215` ; exclusion des fonds décoratifs sans texte du calcul de recouvrement d'en-tête) ; sur ces clés, aucun autre champ n'a bougé. Entre la passe `run1` (même build, passe antérieure de la même session) et `run3`, 8 valeurs sur 884 comparées (13 champs sur les 68 mesures communes) diffèrent, toutes de 1 à 3 px sauf deux : hauteur du secteur à 390 (21 567 puis 21 363 px) et CTA de `g1-make` à 1440 (498 puis 644 px) ; `run4`, passe complète rejouée avec les captures avant la tabulation, ne diffère de `run3` que sur 27 champs sur 4 000, aucun chiffre cité (1 px sur des tailles de cibles du méga-menu, le libellé de la feuille la plus haute quand le recouvrement d'en-tête vaut 0, 3 iframes au lieu de 4 dans `focusMissing` du contact) ; `run5` (instrument corrigé, 20 clés) diffère de `run4` hors recouvrement sur 21 champs, dont le CTA du comparatif à 1440 (875 puis 864 px, toujours sous le bandeau) : la fusion ne reprend de `run5` que le recouvrement. Cibles WCAG 2.5.8 et gouttière : `final/cibles.json` (`cibles.mjs`, annexe B, passe sur le même build).

### 1.1 Table chiffrée par clé

Lecture : « Bas des CTA » = bas des boutons du bloc du H1 à 390 × 844 (bandeau cookies à partir de 788 px) ; « Lignes du H1 sur le média, encre / boîte » = lignes du H1 posées sur l'encre d'une image de plus de 20 000 px², puis lignes dont la boîte recoupe la boîte peinte de l'image, à 1440 (piège 0.2) ; « Plus long fond uni » = la plus longue suite de blocs consécutifs de même fond (`--paper`, `--paper-2`, `--paper-3`, `--ink`) à 1440. Séparateur de milliers : espace fine.

Les séquences de fonds citées dans les fiches (`nom:P`, `:P2`, `:P3`, `:I`) nomment les blocs par leur classe du DOM, pas par leur type : `hsm` = `hero-split-media`, `hmc` = `hero-masthead-card`, `hero-detail` = `hero-sector`, `dx` = `definition-extract`, `sec` = `case-card-grid`, `sol-case` = `case-split`, `eep` = `eeat-panel`, `psl` = `pain-severity-list`, `mkt` = `market-cases`, `sshow` = `site-showcase`, `lcb` = `lead-capture-band`, `ed-table-block` = `editorial-table-block`, `manifesto-stmt` = `manifesto-statement`, `footer-cta` = `footer-cta-band`, `trust-badges` = `trust-badges-band` ; `hero-a`, `he-sec`, `sss`, `book-session` et `marquee-footer` sont des organisms de l'accueil (`src/pages/index.astro`), `hub-nl` l'encart newsletter de `ResourcesHub.astro`.

| Clé | Page mesurée | Hauteur 1440 / 390 | Bas des CTA de tête à 390 | H1 1440 / 390 (lignes à 390) | Lignes du H1 sur le média, encre / boîte (1440) | Blocs ink | Plus long fond uni 1440 | Italique : éléments / titres | Textes sous AA (2 tailles) | Échecs 2.5.8 / candidats < 24 px (390) | Bord gauche du H1 (390) | Photo de Simon, écart au CTA (390) | En-tête sur le contenu (390) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| accueil | `/` | 11 428 / 14 859 | 543 / 612 | 79,2 / 34 px (3) | 0 / 0 | 4 | 1 975 | 4 / 4 | 0 | 0 / 31 | 16 px | 11980 px | 0 |
| service-pilier | `/services/agents-ia` | 24 232 / 30 202 | 501 / 566 | 79,2 / 48 px (2) | 1 / 1 | 3 | 2 771 | 0 / 0 | 0 | 0 / 30 | 16 px | absente | 0 |
| sous-service | `/services/agent-qualification-leads` | 15 002 / 16 662 | 490 / 556 | 79,2 / 34 px (2) | 0 / 0 | 3 | 2 563 | 0 / 0 | 0 | 0 / 30 | 16 px | absente | 0 |
| service-autonome | `/services/agent-vocal-ia` | 15 256 / 16 818 | 640 / 705 | 79,2 / 48 px (6) | 2 / 2 | 2 | 1 900 | 0 / 0 | 0 | 0 / 29 | 16 px | absente | 0 |
| secteur | `/secteurs/comptabilite` | 17 425 / 21 363 | 803 / 804 | 79,2 / 34 px (4) | 1 / 1 | 2 | 4 463 | 6 / 2 | 8 | 0 / 31 | 16 px | absente | 0 |
| implantation | `/implantations/bordeaux` | 10 370 / 10 972 | 456 / 521 | 79,2 / 48 px (3) | 1 / 1 | 1 | 2 606 | 0 / 0 | 0 | 0 / 30 | 16 px | 78 px | 0 |
| cas-client | `/cas-clients/amploi` | 13 527 / 16 017 | 586 | 115,2 / 48 px (5) | 3 / 3 | 1 | 8 349 | 6 / 2 | 0 | 0 / 35 | 48 px | absente | 0 |
| cas-usage | `/cas-usages/centraliser-donnees` | 7 884 / 8 782 | 657 / 723 | 79,2 / 48 px (4) | 0 / 0 | 2 | 1 601 | 0 / 0 | 0 | 0 / 31 | 16 px | absente | 0 |
| demonstration | `/demonstrations/site-web-intelligent` | 8 903 / 9 992 | 538 / 604 | 79,2 / 48 px (2) | 0 / 0 | 1 | 2 157 | 2 / 1 | 0 | 0 / 30 | 16 px | absente | 0 |
| guide | `/ressources/guides/gemini` | 16 737 / 19 957 | 613 / 679 | 79,2 / 48 px (4) | 0 / 2 | 2 | 1 658 | 0 / 0 | 0 | 0 / 33 | 16 px | absente | 0 |
| comparatif | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | 16 722 / 21 278 | 784 / 850 | 79,2 / 48 px (6) | 3 / 3 | 2 | 1 431 | 1 / 0 | 0 | 0 / 32 | 16 px | absente | 0 |
| outil | `/ressources/outils/calculateur-roi-ia` | 8 661 / 11 125 | 565 | 51,84 / 26 px (3) | 0 / 2 | 0 | 5 458 | 0 / 0 | 0 | 0 / 34 | 48 px | absente | 0 |
| diagnostic | `/ressources/diagnostics/maturite-ia` | 10 777 / 14 135 | aucun | 51,84 / 26 px (3) | 0 / 0 | 1 | 3 856 | 5 / 0 | 0 | 0 / 70 | 16 px | absente | 0 |
| blog | `/blog/acces-agent-ia-identifiants-pme` | 12 843 / 17 797 | 653 | 79,2 / 34 px (5) | 0 / 2 | 0 | 9 702 | 0 / 0 | 0 | 0 / 36 | 48 px | absente | 0 |
| actualite | `/blog/cepd-interet-legitime-ia-lignes-directrices` | 9 671 / 13 635 | 686 | 79,2 / 34 px (6) | 2 / 2 | 0 | 6 634 | 0 / 0 | 0 | 0 / 36 | 48 px | absente | 0 |
| landing | `/lp/implementation-ia` | 12 348 / 14 927 | 522 / 522 | 79,2 / 48 px (5) | 0 / 0 | 2 | 1 431 | 4 / 0 | 0 | 0 / 29 | 16 px | absente | 0 |
| tarifs | `/tarifs` | 7 759 / 10 213 | 631 / 1110 | 79,2 / 34 px (3) | 0 / 0 | 1 | 2 738 | 2 / 2 | 0 | 0 / 35 | 16 px | absente | 0 |
| contact | `/contact` | 3 737 / 5 385 | onglets 376 | 51,84 / 26 px (2) | 0 / 0 | 0 | 1 009 | 0 / 0 | 0 | 0 / 32 | 16 px | 30 px | 0 |
| audit | `/audit-ia-pme` | 13 001 / 16 737 | 525 / 594 | 79,2 / 34 px (4) | 0 / 0 | 2 | 1 900 | 0 / 0 | 0 | 0 / 30 | 16 px | absente | 0 |
| formation | `/formations/agents-ia` | 12 111 / 13 298 | 477 / 543 | 79,2 / 48 px (2) | 0 / 1 | 2 | 1 661 | 0 / 0 | 0 | 0 / 30 | 16 px | absente | 0 |
| agence | `/agence` | 9 583 / 8 848 | 655 | 79,2 / 34 px (3) | 0 / 0 | 1 | 3 434 | 8 / 4 | 0 | 0 / 29 | 48 px | absente | 0 |
| auteur | `/equipe/simon-beros` | 15 659 / 19 840 | aucun | 115,2 / 34 px (2) | 0 / 0 | 1 | 8 867 | 10 / 3 | 0 | 0 / 34 | 40 px | absente | 0 |
| legale | `/cgv` | 11 473 / 12 740 | aucun | 115,2 / 48 px (2) | 0 / 0 | 0 | 9 779 | 1 / 1 | 0 | 1 / 46 | 48 px | absente | 0 |
| hub | `/services` | 10 956 / 12 945 | 822 | 115,2 / 48 px (5) | 0 / 0 | 2 | 2 719 | 2 / 2 | 0 | 0 / 29 | 48 px | absente | 0 |
| hub-ressources | `/ressources` | 48 595 / 116 370 | 567 | 115,2 / 48 px (2) | 0 / 0 | 2 | 42 229 | 4 / 3 | 0 | 0 / 28 | 16 px | absente | 0 |
| remerciement | `/bienvenue/contact` | 2 867 / 3 277 | aucun | 79,2 / 34 px (1) | 0 / 0 | 0 | 1 290 | 4 / 1 | 0 | 0 / 29 | 48 px | absente | 15 |
| utilitaire | `/plan-du-site` | 16 662 / 20 016 | aucun | 79,2 / 34 px (1) | 0 / 0 | 0 | 14 925 | 0 / 0 | 0 | 0 / 28 | 16 px | absente | 10 |
| bespoke | `/ressources/templates-n8n` | 16 458 / 19 834 | 548 / 613 | 79,2 / 48 px (3) | 2 / 2 | 1 | 9 266 | 0 / 0 | 0 | 0 / 31 | 16 px | absente | 0 |
| t-blog | `/blog/agent-ia-gratuit` | 9 676 / 13 319 | 686 | 79,2 / 34 px (6) | 2 / 2 | 0 | 6 597 | 1 / 0 | 0 | 0 / 34 | 48 px | absente | 0 |
| t-guide | `/ressources/guides/agent-ia-definition` | 16 941 / 20 596 | 611 / 677 | 79,2 / 48 px (4) | 2 / 2 | 2 | 2 664 | 0 / 0 | 0 | 0 / 32 | 16 px | absente | 0 |
| t-comparatif | `/ressources/comparatifs/n8n-vs-make` | 10 797 / 12 308 | 520 / 586 | 79,2 / 48 px (3) | 2 / 2 | 2 | 2 020 | 0 / 0 | 0 | 0 / 31 | 16 px | absente | 0 |
| t-outil | `/ressources/outils/grille-taches-a-automatiser` | 7 850 / 11 007 | 424 / 486 | 51,84 / 26 px (2) | 0 / 0 | 2 | 1 858 | 0 / 0 | 0 | 0 / 32 | 16 px | absente | 0 |
| t-implantation | `/implantations/toulouse` | 9 871 / 10 510 | 592 / 657 | 79,2 / 48 px (4) | 2 / 2 | 2 | 2 194 | 0 / 0 | 0 | 0 / 30 | 16 px | absente | 0 |
| t-cas-usage | `/cas-usages/support-sav` | 13 892 / 15 864 | 655 / 721 | 79,2 / 48 px (4) | 2 / 2 | 2 | 1 992 | 1 / 0 | 0 | 0 / 31 | 16 px | absente | 0 |
| g1-make | `/services/automatisation-make` | 11 229 / 12 218 | 478 / 544 | 79,2 / 48 px (3) | 1 / 1 | 2 | 1 325 | 0 / 0 | 0 | 0 / 30 | 16 px | 86 px | 0 |
| g1-n8n | `/services/automatisation-n8n` | 10 935 / 12 287 | 481 / 546 | 79,2 / 34 px (3) | 0 / 0 | 1 | 1 821 | 1 / 1 | 4 | 0 / 29 | 16 px | 145 px | 0 |
| g1-applications | `/services/applications-internes` | 12 091 / 13 912 | 526 / 592 | 79,2 / 48 px (4) | 2 / 2 | 3 | 2 161 | 0 / 0 | 0 | 0 / 31 | 16 px | 86 px | 0 |
| g1-seo | `/services/seo-geo-contenu` | 12 507 / 15 286 | 515 / 580 | 79,2 / 34 px (4) | 0 / 0 | 2 | 2 126 | 0 / 0 | 0 | 0 / 30 | 16 px | 153 px | 0 |
| g1-support | `/services/agent-support-client` | 12 173 / 14 936 | 459 / 524 | 79,2 / 34 px (3) | 0 / 0 | 2 | 1 573 | 0 / 0 | 0 | 0 / 31 | 16 px | 153 px | 0 |
| g1-formation-claude | `/formations/claude` | 11 514 / 13 114 | 478 / 544 | 79,2 / 48 px (3) | 1 / 1 | 2 | 1 306 | 0 / 0 | 0 | 0 / 31 | 16 px | 78 px | 0 |

### 1.2 Les trois chiffres de la mission, vérifiés et interprétés

- **Service pilier, 24 232 px à 1440 et 30 202 px à 390** : confirmé (`/services/agents-ia`). Ce n'est pas un défaut de rendu mais de contenu : 21 sections et 4 761 mots (`check-page-rhythm.mjs --report`), contre 1 230 à 1 400 mots pour les étalons G1. Rapporté au plus haut étalon G1, la page fait 1,9 fois sa hauteur à 1440 (12 507 px, `g1-seo`) et 2,0 fois à 390 (15 286 px). Six blocs `editorial-prose`, dont quatre d'affilée juste après la définition, et la preuve n° 1 (`case-card-grid`) au 15e bloc sur 25. La correction relève du lot L2 de `32-` (recette G1 étendue), pas d'un réglage visuel.
- **Hub ressources, 116 370 px à 390** : confirmé (`/ressources`, 48 595 px à 1440). La grille des ressources est un seul fond uni de 108 610 px à 390 : 207 cartes illustrées en une colonne, soit 525 px par carte (108 610 ÷ 207) et environ 138 écrans de défilement. `ResourcesHub.astro` (1 414 lignes) n'a ni pagination ni mode liste. La correction (DS12) garde toutes les ressources dans le HTML, comme le veut `32-` 3.14 rang 5.
- **Secteur, CTA à 803 px sur 844 à 390** : confirmé (803 et 804 px, `/secteurs/comptabilite`). Le seuil de 844 px de la règle du hero passe, mais le bandeau cookies commence à 788 px : les deux boutons sont cachés au premier visiteur. À 1440 c'est pire : 865 et 866 px, sous le bandeau (833 px). La cause est l'ordre interne de `hero-sector` : surtitre, H1, lede, puces, puis seulement les boutons. La règle de 844 px ne suffit donc pas : ce plan mesure aussi le bas du CTA contre le haut du bandeau (critère `banniere`, R4).

### 1.3 Budget de hauteur

Hauteurs des 6 étalons G1 (`check-page-rhythm.mjs` exit 0, 0 écart), mesure finale :

| Étalon | 1440 | 390 |
| --- | --- | --- |
| `/services/automatisation-make` | 11 229 | 12 218 |
| `/services/automatisation-n8n` | 10 935 | 12 287 |
| `/services/applications-internes` | 12 091 | 13 912 |
| `/services/seo-geo-contenu` | 12 507 | 15 286 |
| `/services/agent-support-client` | 12 173 | 14 936 |
| `/formations/claude` | 11 514 | 13 114 |

Budget des pages du modèle 3.2 (services et formations) : le plus haut étalon à 390, 15 286 px, arrondi au millier supérieur : **16 000 px à 390**. Secteur : son ordre a 14 rangs contre 10 (11 avec le rang 4 bis) pour un service ; 15 286 × 14 ÷ 12 ≈ 17 800, arrondi à **18 000 px**, budget provisoire à recaler sur le témoin L5 une fois conforme. Hub ressources : 6 cartes × 525 px + 207 lignes × 72 px + le reste de la page (116 370 − 108 610 = 7 760 px) ≈ 25 800 px, arrondi à **26 000 px**, à remesurer après DS12. Aucun budget n'est posé pour les guides, comparatifs et billets : leur longueur suit le sujet, leur rythme est tenu par R2 (au moins un bloc ink) et par les recettes G7 et G8.

Hors budget aujourd'hui (critère `hauteur`) : service pilier 30 202, secteur 21 363, service autonome 16 818, sous-service 16 662, hub ressources 116 370.

### 1.4 Constats transverses

Comptes tirés de `final/verdict.txt` (`verifie.mjs` sur la mesure finale avec `--cibles`, exit 1, 161 écarts sur 80 mesures depuis la révision de R3 ; 167 avant, les six H1 de pages de lecture à 390 n'étant plus des écarts ; 165 avant l'entrée de l'accueil dans `PHOTO`, qui ajoute ses deux mesures ; ancien verdict gardé en `final/verdict-167.txt`) et de `stats.mjs` (annexe B).

- **G1. Trois tailles de H1 à chaque largeur.** 79,2, 115,2 et 51,84 px à 1440 ; 34, 48 et 26 px à 390 : `--text-h1`, `--text-display` et `--text-h2` servent tous trois de H1. 34 mesures sur 80 sont hors du token `--text-h1`. Sources : `HeroSplitMedia.astro:452` (passage à `--text-display` sous 768 px, d'où les H1 de 48 px), `hero-case-study`, `hero-hub-masthead`, `hero-author` et la page légale (`--text-display`), heroes de l'outil, du diagnostic et du contact (51,84 / 26 px).
- **G2. Titres trop longs, posés sur l'image.** 22 mesures ont un H1 de plus de 3 lignes (jusqu'à 6 à 390 : service autonome, comparatif, actualité, billet témoin) ; à 1440, 11 clés ont plus d'une ligne du H1 posée sur l'encre du média, jusqu'à 3 (`/cas-clients/amploi`, `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`). Le chevauchement est voulu (`HeroSplitMedia.astro:289-316`) ; c'est son ampleur qui casse la lecture. Compter la boîte de l'image au lieu de son encre en ajoutait 4 à tort (piège 0.2) : secteur, guide, outil et billet mesuré, dont le titre passe sur le fond clair ou teinté du dessin sans toucher le trait.
- **G3. Bouton caché ou absent au premier écran.** Sous le bandeau cookies : secteur (865 / 803 px), comparatif (875 / 850 px), tarifs (second bouton à 1 014 / 1 110 px), hub `/services` (1 051 / 822 px). Sans bouton de tête alors que `32-` 1.1 en pose un : diagnostic (`APPEL15`), auteur (`APPEL15`), remerciement (`APPEL15`). Légale et utilitaire sont sans CTA par décision (`AUCUN`).
- **G4. Fonds plats.** À 1440, 17 clés ont moins de deux blocs ink et 8 n'en ont aucun (calculateur ROI, deux billets, actualité, contact, légale, remerciement, utilitaire). 19 clés ont un fond uni de plus de 2 200 px, le pire sur des pages commerciales : cas client 8 349 px, secteur 4 463 px, agence 3 434 px. Deux blocs ink adjacents sur le hub ressources (`manifesto-stmt` puis `hub-nl`).
- **G5. Italique dans les titres.** 12 types (24 mesures) : accueil, secteur, cas client, démonstration, tarifs, agence, auteur, légale, hub, hub ressources, remerciement et l'étalon `g1-n8n`. Cause : S96 ne neutralise que `i.acc, em.acc` (`src/styles/global.css:120-127`) ; un `<i>` sans classe dans un titre reste en italique serif. Exemples relevés dans le HTML buildé : H1 de `/tarifs` « automatisation et intégration », de `/agence` « Solo », de `/cgv` « Conditions », de `/bienvenue/contact` « reçue », de `/services` « automatiser, développer, conseiller » ; h2 de l'accueil « réelles », « en production », « commencer », « automatiser ».
- **G6. Le visage de D31 n'est que sur 8 pages.** Photo à 160 px au plus du CTA : implantation Bordeaux (24 / 78 px), contact (32 / 30 px) et les 6 étalons G1 (24 à 153 px). Elle manque sur 11 types où R5 la place : service pilier, sous-service, service autonome, formation, secteur, page audit, LP, tarifs, agence, l'implantation témoin Toulouse et l'accueil (photo à 8 821 / 11 980 px du CTA, seulement dans `book-session` ; arbitrage Q1, section 5).
- **G7. Le champ existe déjà.** `founder` est rempli dans 7 contenus (`rg -l '"founder"' src/content` : les 6 étalons G1 et `implantations/bordeaux.json`) et rendu par `HeroSplitMedia.astro` (lignes 39-43) et `HeroMastheadCard.astro` (ligne 51). Les sections de tête des autres types (`hero-sector`, `engagement-ledger`, `hero-landing`, `hero-home`, `welcome-section`) et la clôture `footer-cta-band` ne l'ont pas : DS2 ; la page audit passe à `hero-split-media`, qui l'a (`32-` 3.3).
- **G8. Longueur.** 5 types au-delà du budget de 1.3.
- **G9. Deux gouttières mobiles.** Le H1 commence à 16 px du bord sur 30 clés et à 48 px sur 9 (cas client, outil calculateur, billets, actualité, agence, légale, hub `/services`, remerciement), 40 px sur l'auteur : la marge latérale change d'un type à l'autre à 390, et ces pages perdent 64 px de largeur de lecture (`cibles.mjs`, `h1Left`).
- **G10. Contraste.** 2 types sous AA : secteur (« Formulation de la source », 13 px, `--muted` sur #DDD7C8, 4,26) et l'étalon `g1-n8n` (« Étude publique · Insee », 11 px, `--muted` sur `--ink`, 3,23 ; bouton « Lire l'étude de l'Insee → », 13 px, `--paper` sur `--accent`, 4,02). Un étalon de rythme n'est donc pas un étalon de contraste.
- **G11. Clavier et cibles.** Focus sans indicateur à 390 sur les 5 champs du calculateur ROI et dans l'iframe du calendrier du contact (`focusMissing`). Cibles : entre 28 et 70 cibles de moins de 24 px par page (fil d'Ariane de 13 px de haut, liens de pied), toutes sauvées par l'espacement de 2.5.8 sauf une (lien d'article de `/cgv`, 294 × 20 px, collé au suivant).
- **G12. Chrome de gabarit.** La rangée « FR / Édition française / Disponible » (`MastheadRow.astro:38-45`) est présente à 1440 sur 34 clés sur 40 ; S97 ne l'a retirée que de l'accueil. Les sur-titres mono en capitales et les flèches « → » des boutons restent partout ; D32 ne vise que les « flèches de ligne », retirées par S97 du méga-menu et des lignes d'offre.
- **G13. En-tête fixe sur le contenu** : remerciement (15 px, l'icône est coupée) et plan du site (10 px, le surtitre « Navigation » passe sous l'en-tête) à 390.
- **Sans écart** : 0 débordement horizontal (80 mesures), 0 erreur de console, 0 reveal resté masqué après défilement à la molette, 0 « § », H1 jamais à opacité nulle ni transformé.

### 1.5 Ce qui marche, à garder

- **Alternance de l'accueil** : 9 blocs, 4 ink, aucun deux ink adjacents, plus long fond uni 1 975 px. C'est la grammaire de fonds à étendre (R2).
- **Hero de la page audit** : l'aperçu de la cartographie livrée montre ce que le visiteur obtient ; modèle pour tout hero qui vend un rendez-vous. La page audit est en considération, pas en décision (`32-` 1.1, choix « Page audit en considération » : « la page présente l'audit gratuit, l'action que la grille donne à cette étape »).
- **Photo et prénom sous les boutons** : implantation Bordeaux (24 px du CTA à 1440) et les 6 étalons G1 (24 à 153 px) ; c'est D31 déjà construite, dans `HeroSplitMedia.astro` et `HeroMastheadCard.astro` (champ `founder`).
- **Zigzag illustré de la démonstration** : 4 vignettes au moteur B qui alternent avec le texte ; modèle des sections « workflows » des secteurs et des cas d'usage.
- **Climax ink de la LP** : le coût déjà payé sur fond sombre est le seul passage du site où un chiffre fait événement.
- **Lecture en trois colonnes des billets** (sommaire, texte, aparté) à 1440.
- **Illustrations de hero uniques** : 228 contenus, 0 sans hero, 0 dessin partagé (`check-hero-illustrations.mjs`, exit 0).
- **Aucun débordement horizontal** sur les 40 clés aux deux tailles, aucune erreur de console.

### 1.6 Direction visuelle : neuf règles communes

La marque tient déjà sa matière (affiche sérigraphiée des années 60, papier crème, encre, terracotta, Instrument Serif en emphase, mono en repère). Ce qui manque n'est pas un style, c'est une grammaire appliquée pareil d'un type à l'autre : aujourd'hui chaque gabarit décide seul de sa taille de titre, de ses fonds et de sa place pour le bouton. Les neuf règles ci-dessous sont ce que les fiches appliquent ; chacune a son critère dans `verifie.mjs`.

| Règle | Énoncé | Instrument (`verifie.mjs`) |
| --- | --- | --- |
| R1 Premier écran | H1, lede unique, CTA de tête, puis preuves ; le bouton n'est jamais la dernière chose du hero | `cta`, `banniere` |
| R2 Fonds par rôle | hero et prose sur `--paper` ; réponse directe et preuve 2 sur `--paper-2` ; méthode et outils sur `--paper-3` ; un climax ink (la preuve chiffrée, le coût ou le lead magnet) et une clôture ink ; jamais deux ink adjacents ; aucun fond uni de plus de 2 200 px à 1440 sur une page commerciale (plus haut étalon G1 : 2 161 px) | `fonds` |
| R3 Titres | H1 de page à `--text-h1` (79,2 px à 1440, 34 px à 390), 3 lignes au plus (à 1440 seulement pour les pages de lecture, `LECTURE` : billet, actualité, guide, comparatif, outil, dont le H1 long porte la requête ; à 390, leur premier écran est tenu par `cta`) ; un H1 de page commerciale qui dépasse 3 lignes au token est réécrit à son lot L ou P, selon `29-` §15 s'il est protégé (section 4, règle H), une ligne au plus sur l'encre du média ; `--text-display` réservé aux chiffres d'un climax, jamais à un H1 | `hero` |
| R4 Bandeau cookies | le bas du CTA de tête reste au-dessus du haut du bandeau (833 px à 1440, 788 px à 390) | `banniere` |
| R5 Visage | photo et prénom de Simon à 160 px au plus du CTA de tête sur les pages dont le CTA de tête est `AUDIT` ou `CONTACT` et dont le hero vend (accueil, services, formation, secteur, implantation, audit, LP, tarifs, contact, agence) ; sur l'accueil, la note se pose sous les boutons de `hero-home` par son champ `founder` (arbitrage Q1, section 5). Pages à `APPEL15` en tête, tranché par type : pour les contenus (billet, actualité, guide, comparatif), la signature d'auteur suffit, selon `26-reponses-simon-2026-12-10.md:17` (« Photo : signature des articles et JSON-LD Person (#360) » ; l'appel direct « près des boutons de rendez-vous et du formulaire » est la note de S95, posée par #362 dans `BookSession` et `ContactForm`, `rg -l DirectCallNote src`) ; billets et actualités l'ont (`byline-photo`, mesurée à 1440 entre 259 et 293 px sous le bas du CTA), guides et comparatifs non : le champ `photo` de `author-byline` (`src/components/sections/AuthorByline.astro:25`, rendu par le module `src/sections/author-byline/`) y est vide et se remplit au lot P3 (fiches 2.10 et 2.11) ; auteur : la photo est le hero ; diagnostic et remerciement : ni article ni hero de vente, le remerciement reçoit la note par DS2. `PHOTO` n'est donc pas étendu et les comptes de la section 1 ne bougent pas. Limite de l'instrument : à 390, `mesure.mjs` lit `currentSrc`, qui vaut la variante `srcset` (`/_astro/i/…`) et non `/images/simon/` : la photo de signature y est comptée absente (billets, actualité, Amploi, auteur, aucun dans `PHOTO`) ; V0 lit l'attribut `src` | `photo` |
| R6 Italique | aucun titre en italique ; 6 éléments en italique au plus dans le corps ; aucun « § » | `italique` |
| R7 Contraste et focus | texte AA (1.4.3) sur son fond composé ; anneau de focus visible sur les 12 premiers arrêts de tabulation (2.4.7) | `contraste`, `focus` |
| R8 Cibles et gouttière | aucune cible sous 24 px sans l'espacement de 2.5.8 ; H1 à 16 px du bord à 390 sur toutes les pages | `cibles`, `gouttiere` (avec `--cibles`) |
| R9 Longueur | budget de hauteur à 390 (section 1.3) ; la prose en trop part dans les guides du silo | `hauteur` |

Ce que ce plan n'ajoute pas : aucun token, aucune police ; le mouvement passe par le système existant ou par une tâche DS nommée (section 1.7), jamais par du code dans une page. Les niveaux « sobre, expressive, signature » de `docs/directives/03-awwwards.md` se placent ainsi : sobre partout (R1 à R9), expressive au climax ink de chaque page commerciale, signature réservée au hero de l'accueil (typographie et H1 inchangés, seule la note de D31 s'y ajoute) et au titre qui passe sur l'illustration (gardé, borné à une ligne).

### 1.7 Style et motion : inventaire, grammaire et bornes

Décision de Simon du 11/12/2026 au soir (`29-` section 9, « Décision de Simon du 11/12/2026 (soir) : le design se juge au goût d'un expert ») : l'axe Design se note au goût par un juge de style, sur sept dimensions (singularité, hiérarchie, composition et rythme, finition typographique, motion et micro-interactions, fidélité à la DA, efficacité vers le CTA) ; la note est la plus basse des sept. Les règles R1 à R9 restent le plancher binaire. Cette section dit ce qui existe, comment ce plan s'en sert, et ce qui reste à construire par tâche DS (section 3, DS16 à DS21).

**Inventaire de l'existant** (relu dans le dépôt, build e806be08) :

| Brique | Source | Ce qu'elle fait | Garde `prefers-reduced-motion` |
| --- | --- | --- | --- |
| Durées et courbes | `packages/ds-tokens/tokens.css:248-254` (`--dur-fast` 200 ms à `--dur-slow` 1 400 ms), `:50-52` (`--ease`, `--ease-out`, `--ease-spring`) | seule échelle de temps du site | sans objet |
| Apparitions au défilement | `src/styles/scroll-reveal.css:7-24` (`.reveal` : opacité, 12 px, flou de 8 px, sur `--dur-slow`), `:26-55` (`.reveal-stagger`, 60 ms par enfant, 12 enfants), `:58-60` (`.reveal-fade`, `.reveal-slide`, `.reveal-snap`), `:68` (`.reveal-mask-up`), `:83` (`.reveal-zoom-in`), `:98` (`.reveal-blur-clip`), `:119` (`.reveal-curtain`), `:156` (`.reveal-split-letter`) ; `src/styles/global.css:1589-1707` (`.reveal-up`, `.scale-in`, `.blur-in`, `.clip-up`, `.hair-draw`) | classe posée dans le markup, `.is-visible` posée par `src/lib/animations/scroll-reveal.ts` (deux observateurs, seuils 0,08 et 0) | oui : `prefers-reduced-motion` dans `scroll-reveal.css:177`, observateur coupé par `prefers-reduced-motion` dans `scroll-reveal.ts:105` |
| Défilement lié | `scroll-reveal.ts` : `[data-par]` (parallaxe, une seule section l'emploie : `src/sections/eeat-panel/Component.astro:220`), `[data-rail]` (piste 0 à 1, `src/components/sections/DiagnosticStages.astro:70`) ; `scroll-reveal.css:324` (`.draw-on-scroll`, `animation-timeline: view()`, repli par observateur `:343`), `:248` (`.container-expand` et `[data-expand]`, `src/lib/animations/container-expand.ts`), `:285` (`.sticky-editorial`), `src/lib/animations/scroll-morph.ts` | tracés, rails et agrandissements pilotés par la position | oui, et coupé à 768 px et moins (`container-expand.ts`, `scroll-morph.ts:16`, rail) |
| Effets de texte et de chiffres | `src/lib/animations/motion-signature.ts` (manifeste mot à mot de `--muted` à l'encre ; décompte de 900 ms des `.proof-bar__value`, `.metric-callout__value`, `.stat-block__value`), `src/lib/animations/split-letter.ts` (lettres, GSAP chargé à la demande) | lecture guidée, chiffres qui se posent | oui (`prefers-reduced-motion` dans `split-letter.ts:18`, `motion-signature.ts`) |
| Micro-interactions | `.btn` (`src/styles/global.css:257-261`, fond, couleur, transform et ombre sur `--dur-hover`), liens de prose (`:377-402`, filet qui se remplit), `.lift` (`:1762-1767`), magnétisme `[data-mag]` (`src/layouts/Base.astro:400-418`, pointeur fin seulement, 9 composants dont `Button.astro`), état d'envoi (`btn-spinner-rotate`, `global.css:351`) | retour au geste | oui (magnétisme et spinner) |
| Repères de lecture | `ProgressBar` (`src/layouts/Base.astro:263`), `CursorDot` (`:264`), `ScrollProgress` de l'accueil (`src/pages/index.astro:31`) | progression de lecture | à vérifier par B1 |
| Navigation | `ClientRouter` (`src/layouts/Base.astro:23` et `:244`), `transition:name` sur le hero de l'accueil (`src/components/ui/organisms/Hero.astro:67` et `:75`), les cartes d'équipe (`src/components/sections/TeamCardGrid.astro:19`, par un champ `transition_id` qu'aucun contenu ne renseigne) et les cartes de `HeroCentered.astro:298` ; scripts relancés après échange (`astro:before-swap`, `Base.astro:286-294`, `astro:page-load` en `:418`) | continuité entre pages | à vérifier par B1 |

**Ce que montre la mesure** (`motion.mjs`, annexe A.2, 28 types à 1440, défilement à la molette, puis la même page en mouvement réduit) : 269 éléments d'apparition sur les 28 pages, dont 234 (87 %) portent l'une des deux entrées génériques, `.reveal` (opacité, 12 px et flou de 8 px sur `--dur-slow`, 1,4 s) ou `.reveal-stagger` (le même geste à 8 px et 4 px de flou, 60 ms d'écart par enfant) ; 121 sections sur 285 (42 %) en portent au moins une. Les effets qui racontent servent peu : parallaxe sur 5 pages (une seule section, `eeat-panel`), rail sur 1 (le diagnostic), `data-expand` sur 0, décomptes sur 4, lecture guidée du manifeste sur 2, transitions de vue nommées sur 8 ; le magnétisme est sur les 28 (bouton de l'en-tête compris). En mouvement réduit, 0 élément masqué et aucune animation en cours sur les 28 pages : B1 tient déjà partout, hors transitions de vue, non mesurées (aucune navigation dans `motion.mjs`). Le CLS de la passe de la table (`v3/motion.json`, 11/12 à 20 h 18, charge machine de 6 à 10) vaut 0,000 sur les 56 mesures. Une première passe, sous une charge de 15 à 27, l'avait fait dépasser 0,1 sur 4 pages en mode normal (blog, guide, service-pilier, sous-service) et sur 5 en mouvement réduit (accueil, actualite, comparatif, implantation, service-pilier) ; rejoué par `cls.mjs` (annexe A.2) sur l'accueil, le pilier, l'implantation et le comparatif, trois passes par mode, il vaut 0 dans les 24 passes, à la première passe comme à la régénérée (`v3/cls-<clé>.json`). Ces pics d'une passe ne sont donc pas une dette mesurée, mais ils montrent pourquoi B2 se prend par mode, en médiane de trois passes. Diagnostic : le système tient ses bornes ; ce qui manque est le dosage. Quatre éléments animés sur cinq entrent de la même façon, ce qui est le geste par défaut d'une page générée, et les effets qui racontent restent cantonnés à quelques pages.

| Clé | Éléments animés | Sections animées / total | `data-mag` | Décomptes | Défilement lié (`par`, `rail`, `expand`) | Transitions de vue nommées | CLS normal / réduit (une passe) | LCP normal / réduit (ms, une passe) | Masqués en mouvement réduit | Animations en cours en mouvement réduit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| accueil | 18 | 6 / 8 | 4 | 0 | 2 | 2 | 0,000 / 0,000 | 60 / 44 | 0 | 0 |
| service-pilier | 19 | 11 / 23 | 3 | 4 | 2 | 0 | 0,000 / 0,000 | 52 / 52 | 0 | 0 |
| sous-service | 16 | 8 / 14 | 3 | 4 | 2 | 0 | 0,000 / 0,000 | 56 / 48 | 0 | 0 |
| service-autonome | 12 | 7 / 16 | 2 | 4 | 2 | 0 | 0,000 / 0,000 | 44 / 44 | 0 | 0 |
| secteur | 7 | 4 / 17 | 2 | 0 | 0 | 3 | 0,000 / 0,000 | 56 / 56 | 0 | 0 |
| implantation | 4 | 3 / 10 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 44 / 40 | 0 | 0 |
| cas-client | 19 | 9 / 17 | 2 | 3 | 0 | 3 | 0,000 / 0,000 | 44 / 44 | 0 | 0 |
| cas-usage | 8 | 5 / 9 | 3 | 0 | 0 | 0 | 0,000 / 0,000 | 40 / 40 | 0 | 0 |
| demonstration | 8 | 4 / 8 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 40 / 40 | 0 | 0 |
| guide | 9 | 8 / 19 | 3 | 0 | 0 | 0 | 0,000 / 0,000 | 48 / 44 | 0 | 0 |
| comparatif | 9 | 8 / 18 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 48 / 44 | 0 | 0 |
| outil | 3 | 1 / 6 | 3 | 0 | 0 | 3 | 0,000 / 0,000 | 48 / 48 | 0 | 0 |
| diagnostic | 11 | 4 / 9 | 2 | 0 | 1 | 0 | 0,000 / 0,000 | 48 / 44 | 0 | 0 |
| blog | 3 | 1 / 4 | 3 | 0 | 0 | 3 | 0,000 / 0,000 | 48 / 40 | 0 | 0 |
| actualite | 3 | 1 / 4 | 3 | 0 | 0 | 3 | 0,000 / 0,000 | 48 / 40 | 0 | 0 |
| landing | 5 | 4 / 12 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 44 / 48 | 0 | 0 |
| tarifs | 2 | 1 / 5 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 40 / 40 | 0 | 0 |
| contact | 0 | 0 / 2 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 44 / 40 | 0 | 0 |
| audit | 3 | 2 / 12 | 2 | 0 | 2 | 0 | 0,000 / 0,000 | 48 / 44 | 0 | 0 |
| formation | 9 | 7 / 15 | 3 | 0 | 0 | 0 | 0,000 / 0,000 | 44 / 40 | 0 | 0 |
| agence | 10 | 5 / 8 | 4 | 0 | 0 | 0 | 0,000 / 0,000 | 40 / 40 | 0 | 0 |
| auteur | 54 | 8 / 10 | 3 | 0 | 0 | 3 | 0,000 / 0,000 | 48 / 44 | 0 | 0 |
| legale | 2 | 0 / 1 | 3 | 0 | 0 | 0 | 0,000 / 0,000 | 36 / 40 | 0 | 0 |
| hub | 25 | 7 / 9 | 3 | 0 | 0 | 1 | 0,000 / 0,000 | 36 / 40 | 0 | 0 |
| hub-ressources | 5 | 3 / 9 | 4 | 0 | 0 | 0 | 0,000 / 0,000 | 60 / 60 | 0 | 0 |
| remerciement | 0 | 0 / 1 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 32 / 36 | 0 | 0 |
| utilitaire | 0 | 0 / 9 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 44 / 36 | 0 | 0 |
| bespoke | 5 | 4 / 10 | 2 | 0 | 0 | 0 | 0,000 / 0,000 | 44 / 44 | 0 | 0 |

CLS et LCP de cette table : une passe, sur le build servi en local, sans bridage ; ni base ni preuve. Le LCP y va de 32 à 60 ms ; la première passe, sous charge, donnait jusqu'à 10 928 ms pour l'accueil en mouvement réduit. La base B2 se prend au lot V0 par `check-perf.mjs`, par mode, en médiane de trois passes.

**Grammaire du motion** (« à la Apple » traduit dans la DA papier, terracotta, riso : retenue et précision, pas de surcharge) :

| Règle | Énoncé |
| --- | --- |
| M1 Un moment signature par page | un seul moment signature, qui porte le sens du type (fiche, puce « Style et motion ») ; les autres sections entrent en apparition sobre (DS16) ; la barre de lecture, les réponses au geste (M6) et l'arrivée par transition de vue (M7) répondent au visiteur et ne comptent pas comme un moment |
| M2 Apparitions courtes | apparition sobre : opacité et 12 px sur `--dur-panel` (540 ms), sans flou sur le texte ; cascade réservée à une sélection de six au plus ; jamais sur la prose, les prix, les formulaires, le légal (DS16) ; seule exception, les `.reveal` du hero de l'accueil, gardés tels quels sous le veto (fiche 2.1) |
| M3 Défilement lié au service du récit | tracé d'un filet ou d'un flux (`draw-on-scroll`), rail de progression, lecture guidée d'un paragraphe : seulement quand le contenu est une suite (méthode, chronologie, flux, réponse directe) |
| M4 Parallaxe légère | une seule couche, l'illustration riso du hero (ou, sur `/agence`, le calque d'illustration de la maquette agence-v4, fiche 2.21), déplacement borné par `data-par` ; titre fixe ; coupée à 768 px et moins et en mouvement réduit (DS19) |
| M5 Effets de texte | le H1 garde son entrée `reveal-mask-up` existante ; la lecture guidée (manifeste) va à la réponse directe ; aucune lettre à lettre hors de l'accueil et des heroes qui l'ont déjà |
| M6 Micro-interactions | réponse au geste en `--dur-fast` ou `--dur-trim` : bouton pressé, carte levée, résultat d'outil qui change ; magnétisme sur le CTA de tête et la clôture seulement (DS21) |
| M7 Continuité | la carte d'un hub devient le hero de sa page par transition de vue (DS20) ; une page n'anime jamais son chrome (la barre de progression de lecture existante, `ProgressBar.astro`, n'en est pas : elle suit le défilement du lecteur et n'a pas d'entrée) |
| M8 Ce qu'on n'anime pas | au chargement et au défilement : prix, montants, notes, mentions légales, champs de formulaire, tableaux, paragraphes (sauf la réponse directe en lecture guidée, M5), FAQ (ouverture au geste seulement), en-tête et pied ; un montant n'a jamais de décompte ni de transition de valeur, même au geste : recalculé, il se remplace (le décompte de `motion-signature.ts` saute déjà toute valeur en euros, `return null`, `src/lib/animations/motion-signature.ts:173`) ; les réponses au geste de M6 restent permises ailleurs |

**Bornes binaires, par type** (`29-` section 9 : « `prefers-reduced-motion` respecté », « aucune régression de performance », « tokens figés ») :

| Borne | Énoncé | Instrument |
| --- | --- | --- |
| B1 Mouvement réduit | en `reducedMotion: 'reduce'`, aucun élément animé masqué sans défilement et aucune animation en cours, transitions de vue comprises | `motion.mjs` (annexe A.2), à versionner au lot V0 et à brancher sur `verifie.mjs` (critère `motion`) |
| B2 Performance | par mode (normal et réduit), en médiane de trois passes : CLS au chargement et après défilement au plus égal à celui d'avant le lot, et 0,1 au plus ; LCP local au plus 10 % au-dessus de celui d'avant, même élément LCP ; tout décalage relevé nomme son élément source (`cls.mjs`) | aucun instrument dans le dépôt : `check-perf`, que nomme `29-` section 9, n'existe pas (`grep -rl check-perf` hors `docs/` : 0 ; aucune étape de performance dans `.github/workflows/ci.yml`). Le lot V0 le crée (`scripts/check-perf.mjs`, observateurs `layout-shift` et `largest-contentful-paint` de `motion.mjs`) |
| B3 Tokens figés | aucune durée, courbe, couleur ou distance littérale nouvelle ; les effets n'emploient que les variables existantes | `scripts/check-token-purity.mjs` (CI, « Gate pureté DS ») et `rg` sur le diff des fichiers touchés |

Chaque fiche porte ces trois bornes ; une fiche ne les répète que quand le type a une exigence de plus (LP : LCP d'abord).

## 2. Fiches par type de page

### 2.0 Index

Une fiche par ligne de la table 1.1 de `32-` (28 lignes, fichier non routé compris) ; la colonne « Routes » est le compte du registre par type au 23/12/2026, commit `f242df84` (418 routes, table 1.3 de `32-`), à relire à chaque publication de la routine. « Maquette » rattache le type à sa dernière version publiée, dite VF quand le juge de l'index l'a notée 10 sur cette version, VF en cours sinon (`29-` §13 et §15, registre en 35- §7), et au lot V qui la porte ; « aucune » : le type n'est pas servi. « Page mesurée » est celle des chiffres de la fiche ; quand elle diffère du témoin de lot de `32-` section 6.2, la raison est donnée et le témoin est mesuré lui aussi (clé `t-…`, section 1.1).

| Fiche | Type (32- 1.1) | Routes | Ordre 32- | Page mesurée | Témoin 32- 6.2 | Lot V et page témoin (section 4) | Maquette : dernière version et état (29- §13, VF de 35- §7) | Raison de l'écart |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2.1 | accueil | 1 | 3.1 | `/` | P1 | V1, `/` | accueil-v5, canevas Conversion (https://claude.ai/artifact/SPENVUi2hP731vzUmRY3wR), VF en cours ; navigation-globale-v4, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF en cours | - |
| 2.2 | service pilier | 12 | 3.2 | `/services/agents-ia` | L2 `/services/automatisation-make` | V4, `/services/automatisation-make` | service-pilier-v10, canevas Services (https://claude.ai/artifact/5NRjJ8P4K9EQ3s7VM8mwKT), VF | `agents-ia` est le pire pilier mesuré (21 sections, 4 761 mots) ; le témoin L2 est un étalon G1 (clé `g1-make`) |
| 2.3 | sous-service | 33 | 3.2 | `/services/agent-qualification-leads` | L2 | V4, `/services/agent-qualification-leads` | sous-service-v6, canevas Services (https://claude.ai/artifact/5NRjJ8P4K9EQ3s7VM8mwKT), VF | sous-service hors G1 (8 écarts de rythme) |
| 2.4 | service autonome | 15 | 3.2 | `/services/agent-vocal-ia` | L2 | V4, `/services/agent-vocal-ia` | service-autonome-v6, canevas Services (https://claude.ai/artifact/5NRjJ8P4K9EQ3s7VM8mwKT), VF | service autonome hors G1 (9 écarts) |
| 2.5 | secteur | 15 | 3.5 | `/secteurs/comptabilite` | L5, même page | V6, `/secteurs/comptabilite` | secteur-v5, canevas Preuves (https://claude.ai/artifact/4uTFBaZRJ6j6ibUpdjtzkT), VF en cours (aucune note du juge sur cette version) | - |
| 2.6 | implantation | 10 | 3.6 | `/implantations/bordeaux` | L7d, `/implantations/toulouse` mesurée aussi | V10, `/implantations/toulouse` | implantation-v5, canevas Implantation (https://claude.ai/artifact/VXu1d3X4mz9NWzgjerqnPq), VF | Bordeaux porte déjà la photo (modèle D31) |
| 2.7 | cas client | 13 | 3.7 | `/cas-clients/amploi` | L6, même page | V7, `/cas-clients/amploi` | cas-client-v4, canevas Preuves (https://claude.ai/artifact/4uTFBaZRJ6j6ibUpdjtzkT), VF | - |
| 2.8 | cas d'usage | 8 | 3.8 | `/cas-usages/centraliser-donnees` | L7d `/cas-usages/support-sav`, mesurée aussi | V10, `/cas-usages/support-sav` | cas-usage-v5, canevas Preuves (https://claude.ai/artifact/4uTFBaZRJ6j6ibUpdjtzkT), VF | page déjà capturée par le juge |
| 2.9 | démonstration | 3 | 3.8 | `/demonstrations/site-web-intelligent` | L7d (contenu), aucun témoin nommé | V10, `/demonstrations/site-web-intelligent` | demonstration-v5, canevas Preuves (https://claude.ai/artifact/4uTFBaZRJ6j6ibUpdjtzkT), VF | - |
| 2.10 | guide | 69 | 3.10 | `/ressources/guides/gemini` | L4 `/ressources/guides/agent-ia-definition`, mesurée aussi | V5, `/ressources/guides/agent-ia-definition` | guide-v6, canevas Guide (https://claude.ai/artifact/KMVSKFRYBwaRe76hHzR5Yq), VF | page déjà capturée par le juge |
| 2.11 | comparatif | 17 | 3.11 | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | L4 `/ressources/comparatifs/n8n-vs-make`, mesurée aussi | V5, `/ressources/comparatifs/n8n-vs-make` | comparatif-v6, canevas Ressources (https://claude.ai/artifact/PYknVcVwfzCYL36f6W7KEm), VF | comparatif protégé, H1 le plus long |
| 2.12 | outil | 17 | 3.13 | `/ressources/outils/calculateur-roi-ia` | L7a `/ressources/outils/grille-taches-a-automatiser`, mesurée aussi | V8, `/ressources/outils/grille-taches-a-automatiser` | outil-v5, canevas Ressources (https://claude.ai/artifact/PYknVcVwfzCYL36f6W7KEm), VF | page déjà capturée par le juge |
| 2.13 | diagnostic | 4 | 3.13 | `/ressources/diagnostics/maturite-ia` | L7a, même page | V8, `/ressources/diagnostics/maturite-ia` | diagnostic-v7, canevas Ressources (https://claude.ai/artifact/PYknVcVwfzCYL36f6W7KEm), VF | - |
| 2.14 | billet de blog | 124 | 3.12 | `/blog/acces-agent-ia-identifiants-pme` | L3 `/blog/agent-ia-gratuit`, mesurée aussi | V5, `/blog/agent-ia-gratuit` | billet-v11, canevas Billet (https://claude.ai/artifact/FLCfAXSbafq3Sb6HJPzYsN), VF | page déjà capturée par le juge |
| 2.15 | actualité | 23 | 3.12 | `/blog/cepd-interet-legitime-ia-lignes-directrices` | L3 | V5, `/blog/cepd-interet-legitime-ia-lignes-directrices` | actualite-v5, canevas Ressources (https://claude.ai/artifact/PYknVcVwfzCYL36f6W7KEm), VF | - |
| 2.16 | landing page | 7 | 3.9 | `/lp/implementation-ia` | L7b, « une LP témoin » | V9, `/lp/implementation-ia` | landing-v5, canevas Conversion (https://claude.ai/artifact/SPENVUi2hP731vzUmRY3wR), VF | - |
| 2.17 | tarifs | 2 | 3.4, et son exception pour `/tarifs/marketing-digital` | `/tarifs` | L7c, même page et `/tarifs/marketing-digital` | V9, `/tarifs` | tarifs-v9, canevas Services (https://claude.ai/artifact/5NRjJ8P4K9EQ3s7VM8mwKT), VF ; `/tarifs/marketing-digital` : maquette à faire (35-, modèle `tarifs-onglets`), sur les cinq sections que lui donne `32-` 3.4 | `/tarifs/marketing-digital`, second témoin de L7c, reste à mesurer |
| 2.18 | contact | 1 | 3.4 | `/contact` | L7c, même page | V9, `/contact` | contact-v6, canevas Conversion (https://claude.ai/artifact/SPENVUi2hP731vzUmRY3wR), VF | - |
| 2.19 | page audit | 3 | 3.3 | `/audit-ia-pme` | L7c, même page | V9, `/audit-ia-pme` | audit-v7, canevas Conversion (https://claude.ai/artifact/SPENVUi2hP731vzUmRY3wR), VF | - |
| 2.20 | formation | 9 | 3.2 | `/formations/agents-ia` | L2 ; étalon G1 `/formations/claude` | V4, `/formations/agents-ia` et le hub `/formations` | formation-v5, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF ; hub `/formations` (rang 4 bis de `32-` 3.2) : index-formations-v3, même canevas, VF en cours | formation hors G1 |
| 2.21 | agence | 4 | 3.15 | `/agence` | L7e, même page | V11, `/agence` | agence-v4, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF en cours ; methode-v3, même canevas, VF (pour `/agence/methode`) ; manifeste-v3 et technologies-v3, même canevas, VF en cours | - |
| 2.22 | auteur | 1 | 3.15 | `/equipe/simon-beros` | L7e, même page | V11, `/equipe/simon-beros` | auteur-v5, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF | - |
| 2.23 | légale | 4 | 3.15 | `/cgv` | L7e (« légale »), P5 | V11, `/cgv` | legal-v3, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF en cours ; sources-methodologie-v3, même canevas, VF en cours | - |
| 2.24 | hub / index | 11 | 3.14 | `/services` et `/ressources` | L7e `/ressources` | V11, `/ressources` et `/services` | hub-ressources-v6, canevas Ressources (https://claude.ai/artifact/PYknVcVwfzCYL36f6W7KEm), VF ; hub-services-v8, canevas Services (https://claude.ai/artifact/5NRjJ8P4K9EQ3s7VM8mwKT), VF (pour `/services`) ; index-comparatifs-v2 et index-outils-v2, canevas Ressources, VF ; index-blog-v2, index-actualites-v2, index-guides-v2 et modeles-ia-v3, canevas Ressources, VF en cours ; index-cas-clients-v5, index-cas-usages-v4, index-implantations-v3 et index-secteurs-v4, canevas Preuves (https://claude.ai/artifact/4uTFBaZRJ6j6ibUpdjtzkT), VF ; hub `/formations` : index-formations-v3, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF en cours (fiche 2.20) | `/services` est le hub le plus visité des services ; les deux sont mesurés |
| 2.25 | remerciement | 3 | 3.15 | `/bienvenue/contact` | L7e | V11, `/bienvenue/contact` | remerciement-v7, canevas Conversion (https://claude.ai/artifact/SPENVUi2hP731vzUmRY3wR), VF | - |
| 2.26 | utilitaire | 1 | 3.15 | `/plan-du-site` | aucun | V11, `/plan-du-site` | plan-du-site-v3, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF en cours ; page 404 : `404-v3`, même canevas, VF en cours | - |
| 2.27 | autre (bespoke) | 2 | 3.14 | `/ressources/templates-n8n` | P3 | V11, `/ressources/templates-n8n` | templates-n8n-v2, canevas Ressources (https://claude.ai/artifact/PYknVcVwfzCYL36f6W7KEm), VF en cours ; exemples-landing-pages-v2, même canevas, VF | - |
| 2.28 | fichier non routé | 6 | 3.15 | aucune (non servi) | aucun | aucun : non servi, hors grille | aucune : non servi | rien à rendre |

Chaque fiche suit le même format : **Ordre** (rappel de `32-`, non modifié), **Mesures** (`final/mesures.json`, 1440 puis 390), **Diagnostic** (avec la capture), **Cible** (hiérarchie, fonds par rôle, densité, médias, CTA et preuve), **Catalogue** (section existante à améliorer, ou bloc de la maquette validée du type, colonne « Maquette » de l'index, à porter par le lot V), **Illustrations** (moteur B, `.claude/skills/waimia-illustration/SKILL.md` : SVG écrit puis rendu par `render-svg.mjs`, jamais l'API d'images), **Critères** (chacun avec son instrument). Les règles communes R1 à R9 de la section 1.6 s'appliquent à toutes les fiches ; une fiche ne les répète que quand le type les tient mal. Les critères nommés dans une fiche sont ceux que son lot V doit faire passer au vert en premier ; à la sortie du lot, la clé doit en plus tenir le contrôle complet, `verifie.mjs --types <clé> --cibles cibles.json` exit 0, qui couvre les quatre critères Design de `29-` section 2 pour ce type : 10 (`gf1`, `debord`), 11 (`cta`, `banniere`), 12 (`fonds`, `hero`, `hauteur`, avec `check-page-rhythm.mjs` et `check-hero-illustrations.mjs`) et 13 (`contraste`, `cibles`, `focus`), plus les règles propres à ce plan (`italique`, `photo`, `entete`, `gouttiere`). Le critère 21 (cible de la fiche entière, hiérarchie, fonds, photo, illustration, style et motion) se prononce à la sortie du lot V, jugé avec son lot L ; la note Design de la page est celle du juge de style (règle J). Les exclusions sont écrites dans le script, pas laissées au lot : `cta` ne s'applique ni à la légale ni à l'utilitaire (`SANS_CTA`), `photo` seulement aux types de `PHOTO` (R5, accueil compris depuis l'arbitrage Q1), et le budget de hauteur ne vise que les types de `BUDGET_M` (section 1.3).

### 2.1 Accueil

- **Ordre** : 3.1 de `32-`, 9 rangs : l'ordre actuel de `src/pages/index.astro:72-99` (hero, `case-card-grid`, `offer-rail`, `sticky-scroll-storytelling`, `related-links`, `eeat-panel`, `faq-accordion`, BookSession) plus `direct-answer` au rang 2, seul ajout ; rang 6 `related-links` : le bloc « À la une », 10 liens en 4 groupes (services et formations, cas clients, cas d'usage par métier, ressources ; `groups`, `src/data/a-la-une.ts:16`, groupes en `:18` (« Services et formations »), `:45` (« Cas clients »), `:65` (« Cas d'usage par métier ») et `:81` (« Ressources »)) ; les organisms des rangs 1 et 9 passent au catalogue (`32-` 3.1 : « les organisms des rangs 1 et 9 passent au catalogue, à rôle égal ») : rang 1 `hero-home` à la place de l'organism Hero, « bascule sans changement visible, preuve GF-1 avant et après » (le veto « le hero home reste intouché », `docs/directives/01-typo-contraste.md:21`, tient) ; rang 9 `footer-cta-band` à la place de BookSession, sous condition (« tant qu'il manque, BookSession reste en place ») ; page protégée (« agence ia », « claude ia » 7,3) ; P1 ne touche que ce que la grille mesure. Après la bascule, seule la note de D31 s'ajoute sous les boutons, par le champ `founder` que DS2 donne à `hero-home` (arbitrage Q1, section 5).
- **Mesures** : hauteur 11 428 / 14 859 px ; CTA du hero à 687 / 543 et 612 px (sous les 788 du bandeau) ; H1 79,2 / 34 px, 3 lignes ; 4 blocs ink en alternance (`hero-a` P, `sec` I, `he-sec` P, `sss` I, `related-links` P, `eep` I, `faq-accordion` P, `book-session` I, `marquee-footer` P) ; plus long fond uni 1 975 px à 1440 ; 4 titres en italique (h2 « réelles », « en production », « commencer », « automatiser », relevés dans `dist/client/index.html`) ; photo de Simon à 8 821 px du CTA à 1440 (bloc de réservation du bas), absente du premier écran.
- **Diagnostic** (`run4/accueil-d-fold.png`, `accueil-m-fold.png`) : c'est la page la plus juste du site, alternance P/I régulière, CTA visibles. Trois restes : les quatre h2 en italique serif, contre D32 (les `<i>` sans classe `.acc` échappent à S96, `src/styles/global.css:120-127`) ; l'absence de la photo de D31 près des boutons du hero (capture `run4/accueil-d-fold.png` : rien sous les boutons) ; et, hors D32, le défilant `FooterMarquee` (`src/pages/index.astro:36` et `:100`), qui tourne 40 s en boucle (`mf-scroll 40s` mesuré) sans bouton de pause (WCAG 2.2.2 ; `prefers-reduced-motion` est un réglage du système, pas un moyen de pause offert par la page), porte `aria-hidden="true"`, aucun lien (0 mesuré) et une liste de mots-clés répétés. D32 n'est pas sa raison de retrait : S97 l'a appliquée en retirant la rangée « Accueil · FR · Édition française · Disponible » (`23da7ce2`).
- **Cible** : hiérarchie et fonds gardés ; la réponse directe du rang 2 s'insère entre le hero (P) et les cas (I) sur `--paper-2`, en encadré, ce qui garde l'alternance sans deux ink adjacents (suite cible : P, P2, I, P, I, P, I, P, I). Italique des h2 retiré par la règle globale (section 3, DS1), couleur d'accent gardée. Rang 1, en deux temps. Au lot V1, bascule de l'organism `src/components/ui/organisms/Hero.astro` (rendu par `<Hero />`, `src/pages/index.astro:72`) vers la section cataloguée `hero-home` (module `src/sections/hero-home/`, markup dans `src/components/sections/HeroHome.astro`, « copie fidèle » de l'organism, `src/sections/hero-home/Component.astro:2-5` et `HeroHome.astro:3`), sans rien changer à l'écran. Au lot V2, DS2 ajoute à `hero-home` le champ `founder` (absent de `packages/ds-kernel/src/sections/hero-home/schema.ts` ; même forme que `hero-split-media`, `packages/ds-kernel/src/sections/hero-split-media/schema.ts:41`), rendu par `DirectCallNote` en taille `lg` sous la phrase de l'audit (`.hero-cta-sub`), et l'accueil le renseigne (Q1). Essai par injection sur le build servi (annexe A, essais v2) : note de 750 à 806 px à 1440 et de 695 à 751 px à 390, sous le haut du bandeau (833 et 788) ; photo à 63 et 83 px du bloc des boutons (la première passe, au script perdu, donnait 12 px de plus partout : clone sans marge haute dans `essai-v2.mjs`, conclusion inchangée) ; H1 (104 px) et premier bouton (630 / 487 px) immobiles (captures `v2/accueil-d-photo.png`, `v2/accueil-m-photo.png`). Rang 9 : `footer-cta-band` en `AUDIT`, fond `ink` (valeur par défaut de son schéma) pour garder la suite, avec la photo de D31 par un champ `founder` que DS2 lui ajoute (BookSession la porte aujourd'hui, `src/components/ui/organisms/BookSession.astro:47`) ; **condition** : tant que ce champ manque, BookSession reste en place, et la photo reste dans `book-session`. Défilant retiré (Q3) : la page finit sur la clôture ink (`book-session` mesuré ink, `footer-cta-band` ink par défaut) puis le pied (fond `--paper` de la page, `footer.ft` transparent), donc sans paire ink.
- **Catalogue** : aucune section nouvelle ; `hero-home` et `footer-cta-band` existants, chacun avec un champ `founder` ajouté par DS2 ; `DirectCallNote` existant (`src/components/ui/molecules/DirectCallNote.astro`, taille `lg`) ; `FooterMarquee` retiré de `src/pages/index.astro` (import :36, rendu :100) au lot V1.
- **Illustrations** : aucune.
- **Style et motion** : singularité : le seul hero de signature du site (grille `signature-grid` et H1 en `reveal-mask-up`, `src/components/ui/organisms/Hero.astro:67` et `:75`), gardé tel quel sous le veto ; le récit de la méthode en `sticky-scroll-storytelling` (rang 5, média collant à 860 px et plus) est le moment de la page. Animer : rien de neuf dans le hero, dont les `.reveal` (`Hero.astro:95`, `:104`, `:113`, `:133`) gardent leur réglage actuel sous le veto (DS16 les exclut) ; le storytelling tel qu'il est ; les cartes de cas vers leur page par DS20 ; le bouton d'audit garde son magnétisme (`data-mag`, `src/components/ui/atoms/Button.astro`). Ne pas animer : la réponse directe, le rail des offres (aucune cascade), la FAQ, la clôture. Pourquoi : un visiteur qui compare des agences juge la retenue ; un seul récit au défilement dit « méthode », dix apparitions disent « gabarit ». Bornes B1, B2, B3 (section 1.7).
- **Critères** : bascule du rang 1 (lot V1) : preuve GF-1 avant et après sur le build servi, aux deux tailles : captures du premier écran identiques (comparaison pixel des captures `d` et `m`), H1 à 104 px et premier bouton à 630 / 487 px, `getComputedStyle` du H1 et des boutons (opacité 1, transform neutre) inchangés, 0 erreur console ; les tâches globales de V1 laissent ce premier écran intact, vérifié dans la source : le H1 est déjà à `--text-h1` (`src/components/ui/organisms/Hero.astro:196`, DS3), son seul italique est `<i class="acc">`, déjà romain par S96 (DS1 vise les `<i>` sans classe), les deux boutons sont `primary` (fond `--ink`) et `ghost`, aucun n'est un bouton plein `--accent` (DS6), et DS16 du lot V12 exclut ce hero (section 3) ; puis, au lot V2, `verifie.mjs --types accueil --criteres gf1,debord,cta,banniere,contraste,italique,cibles,photo` exit 0 (l'accueil est dans `PHOTO` : rouge aujourd'hui à 8 821 / 11 980 px, vert sur les distances de l'essai, annexe C point 3 quater) ; capture relue : H1 et premier bouton aux mêmes positions qu'avant, note sous les boutons et au-dessus du bandeau ; rang 9 : `footer-cta-band` posé seulement si `founder` existe dans son schéma, sinon BookSession constaté en place ; `rg -c FooterMarquee src/pages/index.astro` sans résultat.

### 2.2 Service pilier

- **Ordre** : 3.2, 10 rangs (hero, `proof-bar`, réponse, `deliverables-grid`, 4 bis `related-cards-band`, preuve 1, méthode, `pricing-cards`, preuve 2, `faq-accordion`, clôture).
- **Mesures** (`/services/agents-ia`) : hauteur 24 232 / 30 202 px, soit 1,9 fois le plus haut étalon G1 à 1440 (12 507) et 2,0 fois à 390 (15 286) ; 25 blocs dont 6 `editorial-prose`, 4 d'affilée en tête (P2, P3, P, P2) ; 3 blocs ink, dont `sec` et `eep` séparés par une seule section ; plus long fond uni 2 771 px ; 21 sections et 4 761 mots, paragraphe le plus long 401 mots, 12 écarts de rythme (`check-page-rhythm.mjs --report`) ; CTA à 676 / 501 et 566 px ; 1 ligne du H1 sur l'illustration à 1440 ; photo absente.
- **Diagnostic** (`run4/service-pilier-d-fold.png`, tranches `service-pilier-d-full-0.jpg` et `-1.jpg`) : le premier écran tient (H1 de 2 lignes, CTA visibles). Tout le reste est un article : quatre blocs de prose d'affilée après la définition, deux `decision-list`, deux `related-cards-band`, deux clôtures (`cta-final` puis `footer-cta-band`). La page n'a pas de climax : la preuve (`case-card-grid`) arrive au 15e bloc sur 25, après le milieu.
- **Cible** : la recette G1 étendue (lot L2 de `32-` ; `32-` 3.2 : « 9 à 11 sections ») : 9 à 11 sections, 1 200 à 1 800 mots (budget de la recette `service-g1`, `src/data/page-recipes.json:150-151`). Hiérarchie : hero avec photo (R5), chiffres, réponse en encadré P2, livrables P, sous-services en cartes P2, preuve 1 en ink (climax unique, `metric-shift` ou `case-split`), méthode P3, prix P, preuve 2 P2, FAQ P, clôture ink. La prose excédentaire part dans les guides du silo (32- 3.2, une seule source).
- **Catalogue** : `editorial-prose` n'est plus un rang de la recette ; `related-cards-band` une seule fois (4 bis) ; `cta-final` retiré au profit de la seule clôture. Aucune variante nouvelle.
- **Illustrations** : hero existant gardé (228 heros uniques, `check-hero-illustrations.mjs`) ; aucune autre.
- **Style et motion** : singularité : le climax ink de la preuve chiffrée (`metric-shift` ou `case-split`), moment signature de la page, avec le décompte existant (`motion-signature.ts`, `.proof-bar__value` et suivants, hors montants, M8). Animer : le décompte du climax ; la réponse directe, la méthode et l'illustration du hero en apparition sobre (DS16). Ne pas animer : les prix (un prix qui bouge se lit comme une promotion), les livrables (apparition sobre DS16, sans cascade), la FAQ. Pourquoi : l'acheteur vient chercher une preuve ; le seul mouvement marqué la sert. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `check-page-rhythm.mjs` vert avec `agents-ia` dans la liste étendue (instrument du lot L2) ; `verifie.mjs --types service-pilier` exit 0, dont `hauteur` (390 ≤ 16 000), `photo` (≤ 160 px du CTA) et `fonds` (plus long fond uni ≤ 2 200 px à 1440, au moins 2 blocs ink non adjacents).

### 2.3 Sous-service

- **Ordre** : 3.2.
- **Mesures** (`/services/agent-qualification-leads`) : hauteur 15 002 / 16 662 px (au-dessus du budget de 16 000 à 390) ; 13 sections, 1 712 mots, 8 écarts de rythme ; hero `hero-masthead-card`, H1 34 px sur 2 lignes à 390 ; CTA à 685 / 490 et 556 px ; 3 blocs ink (`sec`, `eep`, `footer-cta`) dont deux clôtures (`cta-final` puis `footer-cta`) ; photo absente.
- **Diagnostic** (`run4/sous-service-m-fold.png`) : premier écran sain. Le gabarit diffère de son pilier (`hero-masthead-card` contre `hero-split-media`), ce qui est voulu (air de famille, pas copie). Défauts de rythme : `comparison-duo` et `decision-list` entre réponse et livrables, prix après `eep`, double clôture.
- **Cible** : recette G1. Photo sous les CTA par le champ `founder`, que `hero-masthead-card` porte déjà (`src/components/sections/HeroMastheadCard.astro`, comme `g1-n8n` dont la photo est à 145 px du CTA à 390).
- **Catalogue** : aucun changement de type ; contenu à recomposer (lot P1).
- **Illustrations** : aucune.
- **Style et motion** : singularité : la carte du masthead (`hero-masthead-card`), qui distingue le sous-service de son pilier sans le copier ; une seule entrée de la carte à l'arrivée (`reveal-zoom-in` existant, `src/styles/scroll-reveal.css:83`), moment signature de la page. Animer : cette entrée ; la preuve et la méthode en apparition sobre (DS16). Ne pas animer : `comparison-duo`, `decision-list`, la FAQ. Pourquoi : la page est courte et décisionnelle ; un moment suffit. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `check-page-rhythm.mjs` vert ; `verifie.mjs --types sous-service` exit 0.

### 2.4 Service autonome

- **Ordre** : 3.2.
- **Mesures** (`/services/agent-vocal-ia`) : H1 de 82 caractères sur 5 lignes à 1440 et 6 lignes à 48 px à 390 ; 2 lignes du H1 sur l'illustration à 1440 ; CTA à 811 px à 1440 (22 px au-dessus du bandeau) et 640 / 705 px à 390 ; hauteur 15 256 / 16 818 px ; 2 blocs ink seulement ; 14 sections, 2 020 mots, 9 écarts.
- **Diagnostic** (`run4/service-autonome-d-fold.png`) : le titre de cinq lignes traverse le motif de points de l'illustration ; la lecture se casse sur deux lignes, et le CTA tombe au ras du bandeau. Cause : le H1 porte la promesse entière (« un standard qui décroche, une personne qui garde la main »), qui est un lede. À 390, `HeroSplitMedia.astro:452` passe le titre à `--text-display` (48 px), d'où 6 lignes.
- **Cible** : H1 de 3 lignes au plus aux deux tailles : la requête dans le H1, la promesse dans le lede (un seul lede). H1 à `--text-h1` à 390 (34 px, section 3, DS3). Recouvrement d'une ligne au plus.
- **Catalogue** : `hero-split-media` (DS3) ; contenu du H1 au lot P1, requête gardée (table 2.2 de `32-`).
- **Illustrations** : aucune.
- **Style et motion** : singularité : la démonstration du service (média ou preuve) placée avant la méthode, seul moment ink et moment signature, par le décompte de sa preuve (hors montants, M8). Animer : ce décompte ; réponse, méthode et illustration en apparition sobre (DS16). Ne pas animer : prix, FAQ, cartes de services liés (survol seulement, DS21). Pourquoi : même famille que le pilier, même grammaire, pour que le visiteur reconnaisse la marque d'une page à l'autre. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types service-autonome --criteres gf1,cta,banniere,hero` exit 0 (`hero` : H1 ≤ 3 lignes, recouvrement ≤ 1 ligne) ; `check-page-rhythm.mjs` vert.

### 2.5 Secteur

- **Ordre** : 3.5, onze sections : réponse directe dans l'accroche (rang 1), maillage et clôture unique au rang 11 ; les badges qui suivaient la clôture sont retirés. Deux exceptions de 3.5 : `/secteurs/agence` (marque blanche, noindex), neuf sections, clôt par `footer-cta-band` en `CONTACT` ; `/secteurs/therapeutes`, sans requête cible, garde son H1 servi. Même traitement visuel de clôture.
- **Mesures** (`/secteurs/comptabilite`) : CTA du hero à 865 et 866 px à 1440, sous le bandeau (833) et hors du premier écran (900) ; à 390, CTA à 803 et 804 px, sous le bandeau (788) : le seuil de 844 passe, le bouton est pourtant caché au premier visiteur ; 1 ligne du H1 sur l'encre de l'image à 1440 (« d'expertise comptable », 2 dans sa boîte) ; hauteur 17 425 / 21 363 px ; 6 `editorial-prose` d'affilée sur le même fond, soit le plus long fond uni des pages commerciales (4 463 px à 1440, 6 012 à 390) ; 2 blocs ink ; `trust-badges` après `footer-cta` ; 6 éléments en italique dont 2 h2 (« cas », « quotidien ») ; 4 textes sous AA (« Formulation de la source », 13 px, #67615D sur #DDD7C8, 4,26) ; 31 cibles de moins de 24 px à 390 (dont le fil d'Ariane, 13 px de haut), toutes sauvées par l'espacement de 2.5.8 (0 échec).
- **Diagnostic** (`run4/secteur-d-fold.png`, `secteur-m-fold.png`, tranche `secteur-d-full-0.jpg`) : le hero empile surtitre, H1, lede, puces, puis CTA : le bouton est la dernière chose du hero, sous la ligne de flottaison à 1440. La seconde moitié est un mur de prose uniforme. Le fil d'Ariane passe par « Services » au lieu de « Secteurs » (à vérifier dans `src/lib/templates/sector.ts`, lot L5).
- **Cible** : CTA avant les puces dans `hero-sector` ; bas du CTA ≤ 760 px à 390 et ≤ 800 px à 1440 (R4). Fonds : hero P, réponse P2, douleurs P, workflows en zigzag P2, méthode P3, marché en ink (climax chiffré, `metric-callout-band`), cas P, offre P2, outils P3, réglementation en encadré P2 (variante L9e), FAQ P, maillage P2, confiance P3, clôture ink. Les 6 blocs de prose deviennent : réglementation (encadré), et le reste dans le guide du métier.
- **Catalogue** : `hero-sector` (ordre interne CTA puis puces, champ `founder`, DS4 et DS2) ; `editorial-prose` variante encadrée (L9e de `32-`) ; contraste de la légende de source (DS6).
- **Illustrations** : aucune nouvelle pour le hero ; une par workflow de `feature-zigzag` (3 à 4 vignettes 4:3, duotone, sur le modèle de la démonstration), dessinées au lot P2 pour les 15 secteurs, à raison d'une scène métier par vignette (pièce comptable qui passe d'une pile à un classeur, relance de client, rapprochement bancaire), relues à 300 px de large.
- **Style et motion** : singularité : les vignettes de workflows du métier au moteur B (lot V6) ; leurs traits se tracent une fois pendant la lecture (DS18, `draw-on-scroll`), ce qui montre le flux du métier au lieu de le décrire. Animer : les vignettes, moment signature ; la réponse directe en apparition sobre (DS16). Ne pas animer : la réglementation et ses sources, les badges de confiance, la FAQ. Pourquoi : un dirigeant de cabinet comptable veut voir son flux à lui ; le tracé est l'information, pas un décor. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types secteur` exit 0, dont `banniere`, `contraste`, `italique`, `fonds` (plus long fond uni ≤ 2 200 px à 1440) et `hauteur` (390 ≤ 18 000, budget provisoire : 14 rangs contre 10 pour un service, 15 286 × 14 ÷ 12 ≈ 17 800) ; ordre des sections relu dans le HTML buildé (`trust-badges-band` avant `footer-cta-band`).

### 2.6 Implantation

- **Ordre** : 3.6, 9 rangs.
- **Mesures** (`/implantations/bordeaux`) : CTA à 631 / 456 et 521 px ; photo de Simon à 24 px du CTA à 1440 et 78 px à 390 ; 1 seul bloc ink (`footer-cta`) ; plus long fond uni 2 606 px ; hauteur 10 370 / 10 972 px ; 1 ligne du H1 sur l'image à 1440.
- **Diagnostic** (`run4/implantation-d-fold.png`) : c'est le modèle de D31 sur le site (photo ronde, prénom, phrase, sous les boutons). La suite est plate : 3 `editorial-prose`, un seul ink, en clôture.
- **Cible** : un climax ink sur la preuve (rang 4, `case-card-grid` en ink) ; réponse directe en P2 ; « zone d'intervention » en `editorial-prose` (puis la section « Preuve locale » de L9d quand elle existe).
- **Catalogue** : aucune variante ; L9d de `32-`.
- **Illustrations** : aucune ; pas de monument de ville dessiné (rien de local inventé, `32-` 3.6).
- **Style et motion** : singularité : la preuve locale et la réponse « à distance » écrite, sans monument dessiné ; la page vaut par sa sobriété. Animer : la réponse directe (DS17) et rien d'autre au défilement ; survol des cartes de cas (DS21). Ne pas animer : la zone d'intervention, la carte ou la liste des villes, aucune parallaxe (aucune illustration de ville). Pourquoi : une page locale qui en fait trop sonne comme une page de référencement ; la retenue la rend crédible. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types implantation,t-implantation` exit 0 (Toulouse comprise), dont `fonds` (2 blocs ink au moins).

### 2.7 Cas client

- **Ordre** : 3.7, 17 rangs ; ajouts de `32-` : `direct-answer` et `used-service-callout`.
- **Mesures** (`/cas-clients/amploi`) : H1 à 115,2 px (`--text-display`) à 1440, 3 lignes, toutes trois sur l'encre de l'image (43 794 px² recouverts, le plus fort recouvrement mesuré avec le comparatif) ; à 390, 48 px sur 5 lignes ; 19 blocs : 15 sur `--paper`, 3 sur `--paper-2` ou `--paper-3`, 1 seul ink (`footer-cta`) : plus long fond uni 8 349 px à 1440 et 9 851 à 390 ; 6 italiques dont 2 h2 (« livré », « seules ») ; CTA à 699 / 586 px ; H1 à 48 px du bord à 390 (gouttière de 16 px ailleurs).
- **Diagnostic** (`run4/cas-client-d-fold.png`, tranche `cas-client-d-full-0.jpg`) : la preuve la plus forte du site (Astro, PageSpeed 100) se lit comme un long article beige. Le hero montre une image raster hors sujet (une foule) sous un titre de 115 px dont les trois lignes la traversent : « 100/100 » s'écrit sur les visages, et le seul bouton arrive à 699 px, sous le titre. Les chiffres du résultat (`stat-block`) sont noyés au 11e bloc, sur le même fond que le reste.
- **Cible** : H1 à `--text-h1` (79,2 / 34 px), recouvrement d'une ligne au plus. Climax : `metric-shift` (rang 12) en ink, chiffres en `--text-display` sur fond sombre (le seul endroit où la taille monumentale sert). Fonds : repère et hero P, réponse P2, provenance et auteur P, contexte et problèmes P2, méthode P3, livrables P, récit P, captures (`site-showcase`) P2, résultat ink, outils P3, service utilisé P2, FAQ P, cartes P2, clôture ink.
- **Catalogue** : `hero-case-study` (taille du titre au token `--text-h1`, DS3 ; marges mobiles, DS8) ; `used-service-callout` ajouté par le modèle `case-study.ts` (L6).
- **Illustrations** : nouveau hero au moteur B pour Amploi, panoramique 7:3, duotone : une fenêtre de navigateur ouverte sur un site, une jauge circulaire pleine à côté, une silhouette qui la regarde de dos (pas de col en V), sans lettre ni chiffre dessiné. Même règle pour les 13 cas clients au lot P2 : une scène tirée du `problem-statement` de chaque cas, jamais une photo de banque d'images.
- **Style et motion** : singularité : l'image de la carte du hub devient le hero du cas par une transition de vue (DS20), et les chiffres avant et après (`metric-shift`) se décomptent une fois. Animer : le décompte, moment signature (hors montants, M8) ; la transition d'arrivée répond au clic (M7) ; la chronologie du projet en apparition sobre (DS16). Ne pas animer : le récit (prose), les citations, le service utilisé (survol seulement). Pourquoi : la continuité visuelle de la carte au cas dit « c'est ce projet-là » ; le chiffre qui se pose est la preuve. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types cas-client --cibles cibles.json` exit 0, dont `hero`, `fonds`, `italique` et `gouttiere` ; `check-hero-illustrations.mjs` vert (dessin unique) ; relecture de l'illustration réduite à 300 px.

### 2.8 Cas d'usage

- **Ordre** : 3.8, 9 rangs (hors gabarit aujourd'hui).
- **Mesures** (`/cas-usages/centraliser-donnees`) : séquence `hsm` P, `editorial-prose` P2, `comparison-duo` P, `author-byline` P, `cta-final` I, `related-cards-band` P2, `faq-accordion` P, `related-links` P3, `footer-cta` I : deux CTA ink séparés par trois sections, dont le premier à mi-page avant toute preuve ; hauteur 7 884 / 8 782 px ; CTA à 762 / 657 et 723 px ; photo absente.
- **Diagnostic** (`run4/cas-usage-d-fold.png`) : page courte et propre, mais sans preuve ni solution montrée : le rang 4 (`feature-zigzag`) et le rang 5 (preuve) manquent ; `cta-final` arrive avant d'avoir donné une raison.
- **Cible** : ordre 3.8 tel quel ; deux blocs ink, comme le veut `fonds` pour une page de considération : la preuve (carte de cas, un chiffre) en climax ink, puis la clôture ink, séparés par au moins une section claire ; le `cta-final` de mi-page, placé avant toute preuve, disparaît ; `feature-zigzag` en P2 avec 3 vignettes.
- **Catalogue** : aucune variante.
- **Illustrations** : 3 vignettes 4:3 par cas d'usage (8 pages, 24 vignettes au lot P2), même grammaire que la démonstration.
- **Style et motion** : singularité : les workflows de la fonction en vignettes au moteur B (`feature-zigzag`), tracés pendant la lecture (DS18). Animer : les vignettes, moment signature ; réponse directe et preuve en apparition sobre (DS16). Ne pas animer : la liste des douleurs, la FAQ, le maillage. Pourquoi : la page explique un flux ; le tracé suit le flux. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types cas-usage,t-cas-usage` exit 0 ; `fonds` : aucun bloc ink avant la preuve.

### 2.9 Démonstration

- **Ordre** : 3.8 (4 rangs).
- **Mesures** (`/demonstrations/site-web-intelligent`) : hauteur 8 903 / 9 992 px ; 1 bloc ink ; 2 italiques dont 1 h2 (« site qui travaille ») ; CTA à 679 / 538 et 604 px.
- **Diagnostic** (`run4/demonstration-d-fold.png`) : le zigzag de 4 illustrations est le meilleur passage illustré du site. Le hero, en revanche, porte un dessin au trait générique qui ne montre pas ce que la démonstration montre.
- **Cible** : le hero montre l'objet démontré (rang 1 de `32-` 3.8 : « Ce que montre la démonstration »). Fonds : hero P, la démonstration (rang 2) en climax ink, `used-service-callout` P2, clôture ink : deux blocs ink non adjacents, sans changer l'ordre de 3.8. Les trois démonstrations restent hors index.
- **Catalogue** : `media-block` (rang 2) au lieu du seul zigzag si une vidéo ou des captures réelles existent ; sinon zigzag gardé.
- **Illustrations** : un hero au moteur B par démonstration (3), 7:3, tritone autorisé (le bleu #75B0D7 est une couleur d'illustration, pas l'accent de D28).
- **Style et motion** : singularité : la démonstration elle-même (`media-block`) ; elle démarre au geste du visiteur, jamais en lecture automatique. Animer : l'arrivée depuis la carte (DS20). Ne pas animer : tout le reste, aucune apparition au défilement (DS16, `calme`). Pourquoi : le contenu est déjà du mouvement ; en ajouter le concurrence. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types demonstration` exit 0 ; `check-hero-illustrations.mjs` vert.

### 2.10 Guide

- **Ordre** : 3.10, 12 rangs, hero `hero-essay` avec `APPEL15`, clôture `cta-band` en `LEAD` au rang 12 (`footer-cta-band` en `APPEL15` pour les trois guides en exception de la section 1.2, `32-` 3.10 ; D31 : appel de 15 minutes sur les contenus).
- **Mesures** (`/ressources/guides/gemini`) : H1 de 4 lignes à 48 px à 390 ; à 1440, 2 lignes du H1 dans la boîte de l'image, aucune sur son encre (« entreprise : » et « de l'IA de » finissent sur le fond teinté du dessin, un panneau beige au bord visible à 605 px, sans toucher le trait) ; CTA à 702 et 771 px à 1440, 613 / 679 à 390 ; hauteur 16 737 / 19 957 px ; 22 blocs, 2 ink (lead magnet et clôture). Libellé du CTA de 15 minutes : « …sur Claude en entreprise » sur un guide Gemini (`${topic}`, `src/lib/quick-call.ts:48`).
- **Diagnostic** (`run4/guide-d-fold.png`) : le hero est un hero de service (`hero-split-media`), pas le `hero-essay` de 3.10 ; le libellé de l'appel ne colle pas au sujet. Le corps alterne correctement prose et tableaux (P/P2) ; deux `related-cards-band` et un `cta-band` s'empilent avant la FAQ.
- **Cible** : hero essay (titre, lede, auteur, date, `APPEL15`), signature avec photo (champ `photo` de `author-byline`, vide aujourd'hui, rempli au lot P3, R5), sommaire cliquable (L9a), « En bref » (L9b), sources datées (L9c), lead magnet en ink à mi-page (rang 6, le seul ink avant la clôture).
- **Catalogue** : L9a, L9b, L9c de `32-` ; `src/lib/quick-call.ts:48` lit le sujet de la page (`topic`) et non un sujet fixe (DS10).
- **Illustrations** : hero existant gardé.
- **Style et motion** : singularité : un long texte tenu par sa typographie (Instrument Serif en emphase, mono en repère) et par la barre de progression de lecture existante (`src/components/ui/atoms/ProgressBar.astro`, rendue par `src/layouts/Base.astro:263`). Animer : la réponse directe en lecture guidée (DS17), moment signature ; le sommaire qui suit la section lue (L9a, `--dur-fast`), aide de lecture comme la barre ; l'illustration du hero en apparition sobre (DS16). Ne pas animer : les paragraphes, les tableaux, les sources, les encadrés (DS16 `calme` sur la prose). Pourquoi : on lit un guide ; tout ce qui bouge dans la colonne de lecture coûte de l'attention. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types guide,t-guide` exit 0 ; libellé du CTA de 15 minutes relu dans le HTML buildé de 3 guides de silos différents.

### 2.11 Comparatif

- **Ordre** : 3.11, 11 rangs, `hero-editorial-masthead` ou `hero-essay`, clôture `cta-band` en `LEAD` au rang 11 (`footer-cta-band` en `APPEL15` pour les trois comparatifs en exception, `32-` 3.11).
- **Mesures** (`/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`) : H1 de 80 caractères, 4 lignes à 1440 (3 sur l'encre de l'image) et 6 lignes à 48 px à 390 ; CTA à 806 et 875 px à 1440 (le second sous le bandeau et hors écran), 784 et 850 px à 390 (le second au-delà de 844) ; hauteur 16 722 / 21 278 px ; 5 `ed-table-block`.
- **Diagnostic** (`run4/comparatif-m-fold.png`) : premier écran occupé par le titre ; le second bouton n'est pas visible. Page du top 10 (« profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ? », 7,6 au relevé W50 ; sa requête principale est « quelle ia choisir en 2026 », 32- 2.6) : sa correction passe d'abord par la taille ; son H1 et son title changent au lot L4 (32- 2.6), mesure avant et J+28.
- **Cible** : H1 à 34 px à 390 (DS3), 6 lignes admises à 390 pour une page de lecture (R3) ; signature avec photo (champ `photo` de `author-byline`, rempli au lot P3, R5) ; à 1440, H1 de 4 lignes au token ramené à 3 par réécriture au lot L4 (règle H : page protégée, mesure GSC avant, retour arrière à J+28, `29-` §15) ; CTA de tête unique (`APPEL15`) ; verdict (`direct-answer`) en P2 juste sous le hero, en encadré ; tableaux en P/P2 alternés gardés.
- **Catalogue** : `hero-editorial-masthead` (jamais utilisé, 32- 3.17) à essayer sur le témoin L4 `n8n-vs-make` ; DS3.
- **Illustrations** : aucune nouvelle.
- **Style et motion** : singularité : le verdict en tête, posé en encadré, en lecture guidée (DS17). Animer : le verdict, la mise en avant de la colonne choisie au survol des lignes du tableau (DS21, sur action). Ne pas animer : le tableau au défilement, les scores (aucun décompte sur une note : elle doit se lire juste). Pourquoi : le comparatif sert à trancher ; le mouvement va au verdict. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types comparatif,t-comparatif` exit 0, dont `cta`, `banniere` et `hero`.

### 2.12 Outil

- **Ordre** : 3.13, 9 rangs, `hero-lead-magnet` à rebrancher (L7a), clôture `cta-band` en `LEAD` (renvoi au formulaire du rang 6).
- **Mesures** (`/ressources/outils/calculateur-roi-ia`) : hero `hero-essay`, H1 à 51,84 / 26 px (`--text-h2` employé en H1) ; aucun bloc ink ; plus long fond uni 5 458 / 7 326 px ; CTA à 554 / 565 px ; à 390, les 5 champs du calculateur reçoivent le focus clavier sans aucun indicateur (`focusMissing`, WCAG 2.4.7) ; H1 à 48 px du bord.
- **Diagnostic** (`run4/outil-d-fold.png`) : l'illustration est réduite à une vignette coincée entre H1 et CTA ; la ressource ne se voit pas (pas de couverture ni d'aperçu). Le calculateur vit dans le même bloc que le hero (`essay`, 5 458 px de `--paper` au sens de la mesure) : sa bande teintée intérieure est la seule variation de fond avant la FAQ, et la page n'a aucun bloc ink.
- **Cible** : `hero-lead-magnet` avec couverture de la ressource ou aperçu de pages (L9g), H1 au token `--text-h1`, formulaire (rang 6) en ink.
- **Catalogue** : `hero-lead-magnet` + champ d'aperçu (L9g) ; `fit-columns` et `inclusions-list` (jamais utilisées, 32- 3.17).
- **Illustrations** : une couverture par outil (17 au 22/12/2026, commit `7eace139` ; les 17 JSON de `src/content/outils/` portent leur `heroIllustration`, les 17 images existent), format portrait 3:4 posé de biais sur le fond, duotone, titre en vrai texte HTML par-dessus (jamais de lettres dessinées).
- **Style et motion** : singularité : l'outil lui-même (calculateur, grille) ; le mouvement répond aux saisies : un résultat qui n'est pas un montant change avec une transition de valeur courte (`--dur-fast`, DS21), un montant se remplace sans transition (M8), jamais au défilement. Animer : le résultat, l'aperçu du PDF (L9g) à son arrivée. Ne pas animer : les champs, les libellés, les sections d'explication (DS16 `calme`). Pourquoi : un outil se juge à sa réponse ; un retour immédiat et discret est le seul mouvement utile. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types outil,t-outil --cibles cibles.json` exit 0, dont `hero` (taille du H1 au token), `fonds`, `focus` (anneau sur les champs, DS11) et `gouttiere` ; e2e du formulaire (lot L7a).

### 2.13 Diagnostic

- **Ordre** : 3.13, 5 rangs (le hero d'appel est ajouté par la page, `withQuickCallHero`, `src/pages/ressources/diagnostics/[...slug].astro:63`) ; clôture `footer-cta-band` en `LEAD` (résultat détaillé par e-mail), `/audit-ia-pme` en lien secondaire.
- **Mesures** (`/ressources/diagnostics/maturite-ia`) : aucun CTA de tête détecté ; H1 à 51,84 / 26 px ; 70 cibles de moins de 24 px à 390 (les choix du questionnaire), toutes sauvées par l'espacement (0 échec 2.5.8) ; 5 italiques ; 1 bloc ink.
- **Diagnostic** (`run4/diagnostic-m-fold.png`) : le H1 est plus petit que les titres de section ; l'appel de 15 minutes posé par `withQuickCallHero` n'est pas un bouton stylé dans le bloc du titre. Les réponses du questionnaire passent le niveau AA (24 px ou espacement) mais restent loin des 44 px de 2.5.5 : sur l'outil lui-même, c'est la cible AAA qu'il faut viser.
- **Cible** : H1 au token ; bouton `APPEL15` visible au premier écran ; chaque réponse du questionnaire en cible de 44 px de haut (ligne entière cliquable).
- **Catalogue** : `diagnostic-stages` (cibles), hero du diagnostic (DS9).
- **Illustrations** : aucune.
- **Style et motion** : singularité : le parcours par étapes (`DiagnosticStages`, piste `[data-rail]` existante, `src/components/sections/DiagnosticStages.astro:70`) ; le passage d'une question à la suivante se fait sur action. Animer : la progression du rail, la transition entre questions (`--dur-panel`). Ne pas animer : le texte du résultat, le formulaire d'envoi. Pourquoi : le visiteur doit sentir qu'il avance ; le rail le montre. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types diagnostic` exit 0, dont `cta` et `cibles` ; e2e du parcours complet au clavier (2.4.7).

### 2.14 Billet de blog

- **Ordre** : 3.12, 7 rangs, modèle `essay` ; exception de 3.12 : les cinq billets en exception de la section 1.2 (dont `/blog/combien-coute-logiciel-metier-sur-mesure`) closent par `footer-cta-band` en `APPEL15` au rang 7 (`32-` 3.12), ce qui leur donne un climax ink de clôture que le `cta-band` ne pose pas.
- **Mesures** (`/blog/acces-agent-ia-identifiants-pme`) : H1 sur 3 lignes à 1440, 2 dans la boîte de l'image et aucune sur son encre ; billet témoin `/blog/agent-ia-gratuit` : 2 lignes sur l'encre (« essayer, leurs limites réelles et », « le moment de passer au payant ») ; 5 lignes à 34 px à 390 ; aucun bloc ink ; plus long fond uni 9 702 / 14 053 px ; photo de l'auteur à 269 px du CTA à 1440 ; H1 à 48 px du bord à 390.
- **Diagnostic** (`run4/blog-d-fold.png`, `run4/t-blog-d-fold.png`) : la lecture en trois colonnes (sommaire, texte, aparté) fonctionne. Le hero `hero-essay` pose l'illustration en `object-fit: contain` et `mix-blend-mode: multiply` dans une boîte de 44 % de large sur toute la hauteur du hero (`src/components/sections/HeroCentered.astro:982-994`) : le défaut dépend donc du dessin. Sur le billet mesuré, le dessin est une vignette à droite et le titre reste sur le crème ; sur le billet témoin, l'aplat terracotta remonte sous les deux dernières lignes du titre. Le gabarit ne garantit rien, chaque nouvelle illustration peut casser le titre.
- **Cible** : titre hors de l'encre de l'image (dessin sous le titre ou à droite, aplat arrêté sous la dernière ligne) ; lead magnet (rang 4) en ink, seul bloc sombre avant la clôture ; réponse directe en encadré P2.
- **Catalogue** : `hero-essay` (DS3, recouvrement) ; modèle `essay.ts` (L3).
- **Illustrations** : 123 billets au 22/12/2026, commit `7eace139` (115 au 12/12), tous avec leur héros (`heroIllustration`, 146 images distinctes pour les 123 billets et les 23 actualités du dossier `src/content/blog/`, aucune absente du disque) ; aucune nouvelle.
- **Style et motion** : singularité : le dessin riso choisi pour chaque billet sous son titre (`hero-essay`), en très léger décalage au défilement (DS19), titre fixe. Animer : ce décalage et la barre de lecture existante. Ne pas animer : le corps, les citations, l'encart de clôture. Pourquoi : un billet se lit ; le seul geste visuel est son image. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types blog,t-blog --cibles cibles.json` exit 0, dont `hero` (recouvrement ≤ 1 ligne), `fonds` (au moins 1 bloc ink) et `gouttiere`.

### 2.15 Actualité

- **Ordre** : 3.12 ; clôture `cta-band` en `LEAD`, sauf les actualités Claude, closes par l'offre en ligne `/services/licences-claude-team-enterprise` (`32-` 3.12, rang 7 : « Actualités Claude : clôture par l'offre « déploiement Claude Team » (D30 de R1) »).
- **Mesures** (`/blog/cepd-interet-legitime-ia-lignes-directrices`) : H1 sur 6 lignes à 390 ; 2 lignes sur l'encre de l'image à 1440 (« les lignes directrices finales du » et « CEPD changent pour une PME ») ; aucun bloc ink ; plus long fond uni 6 634 / 9 943 px.
- **Diagnostic** (`run4/actualite-d-fold.png`) : même gabarit que le billet, mêmes défauts ; une actualité n'est pas distinguée d'un billet (aucune date mise en avant au premier écran).
- **Cible** : celle du billet, plus la date de l'événement en surtitre mono (`masthead-bar`).
- **Catalogue** : comme 2.14.
- **Illustrations** : aucune nouvelle.
- **Style et motion** : singularité : la date et la source mises en avant typographiquement (mono, repère daté), pas d'effet. Animer : rien au défilement, sauf la barre de lecture existante. Ne pas animer : tout le reste (DS16 `calme`), ni transition de vue à l'arrivée (DS20 l'exclut) ; seules les réponses au geste de DS21 restent. Pourquoi : une actualité vaut par sa fraîcheur et sa source ; le mouvement la ferait passer pour une page de marque. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types actualite` exit 0.

### 2.16 Landing page

- **Ordre** : 3.9, 13 emplacements (`LANDING_SLOTS`, `src/lib/templates/landing.ts:62-76`).
- **Mesures** (`/lp/implementation-ia`) : hero `hero-split-media` sans illustration ni `media_src` : la colonne droite (`grid-template-columns: 1.05fr 0.95fr`, `HeroSplitMedia.astro:159`) reste vide ; H1 sur 4 lignes à 1440 et 5 à 390 ; CTA à 682 / 522 px ; 2 blocs ink ; 4 italiques ; pas de photo.
- **Diagnostic** (`run4/landing-d-fold.png`) : la moitié droite du premier écran est blanche. Le climax ink du coût déjà payé est réussi. La route retire seulement la rangée de masthead (`MastheadBar`, `src/pages/lp/[...slug].astro:6`) : le menu complet (6 entrées et leurs méga-menus), le bouton d'en-tête et le pied du site restent (1 `header.hdr`, 1 `footer.ft` dans le HTML servi), soit autant de sorties sur une page reçue par e-mail à froid.
- **Cible** : `hero-landing` de 3.9 avec CTA vers le formulaire et la photo de Simon (décision : CONTACT, page de décision) ; formulaire de clôture aux deux mêmes champs (`32-` 3.9, rang 13 : « appliquée aux landings comme à `/contact` ») ; illustration 7:3 de la LP dans le champ média que DS2 ajoute à `hero-landing`, ce qui ôte la colonne vide ; en-tête réduit au logo et à un bouton vers l'ancre `#formulaire` du formulaire de clôture, pied réduit aux liens légaux (arbitrage Q5, section 5 ; voie : DS15). Raison de conversion : la page est ouverte depuis un e-mail à froid et ne demande qu'une action, or son en-tête porte 6 menus déroulants (7 boutons et 2 liens) et son pied 29 liens, autant qu'une page de service (mesure de l'annexe A, essais v2 : 2 + 7 et 29 sur `/lp/implementation-ia` comme sur `/services/automatisation-make`).
- **Catalogue** : `hero-landing` n'a aucun champ média ni `founder` (`packages/ds-kernel/src/sections/hero-landing/schema.ts`) : DS2 lui ajoute les deux, ce qui garde la section de `32-` 3.9 (rang 1, `hero-landing`) ; DS5 est retiré.
- **Illustrations** : une par LP (7), 7:3, tirée du bénéfice du H1.
- **Style et motion** : singularité : le coût déjà payé en climax ink (`cost-already-paid`, interactif par L9f) ; le montant se recalcule à la saisie et se remplace sans décompte ni transition de valeur (M8, comme les prix de 2.17). Animer : l'apparition du bloc du climax (DS16 `sobre`, chiffre posé), le bouton de tête (magnétisme existant). Ne pas animer : le hero (le LCP d'une page ouverte depuis un e-mail passe avant tout), aucune parallaxe, aucune transition de vue (chrome réduit, DS15). Pourquoi : une seule action attendue ; tout mouvement hors du coût et du bouton est une distraction. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types landing --criteres gf1,cta,banniere,photo,hero,italique` exit 0 ; capture relue : aucune colonne vide ; sur la LP, `header a[href], header button` réduits au logo et à un seul bouton dont le `href` vaut `#formulaire`, l'élément `#formulaire` existant dans la page et portant le formulaire de clôture, aucun lien de l'en-tête vers `/audit-ia-pme` ni vers une autre page, et liens du pied réduits aux liens légaux ; sur `/tarifs` (page non LP du même lot), liens et boutons de l'en-tête et du pied comptés avant et après, inchangés, puisque `src/layouts/Base.astro` est commun à tout le site.

### 2.17 Tarifs

- **Ordre** : 3.4, 8 rangs (`masthead-bar`, `engagement-ledger` qui porte le H1 et le CTA d'en-tête `AUDIT`, `direct-answer` à ajouter « juste sous le H1 », `pricing-cards`, `cost-already-paid` sous condition, `case-card-grid`, `faq-accordion`, `footer-cta-band` en `CONTACT`) ; un seul code par lien : CTA de tête `AUDIT`, clôture `CONTACT` (`32-` 1.1 : « Le CTA de tête est `AUDIT` », « le CTA principal, en clôture, est `CONTACT` »).
- **Mesures** : H1 « Tarif agence IA : <i>automatisation et intégration</i> pour PME » en italique (`src/data/pages/tarifs.json`, section `engagement-ledger`) ; CTA à 753 et 1 014 px à 1440 ; 631 et 1 110 px à 390 : le second bouton hors écran ; 1 bloc ink ; plus long fond uni 2 738 / 4 369 px.
- **Diagnostic** (`run4/tarifs-d-fold.png`) : premier écran sur une seule colonne, moitié droite vide : H1 de 3 lignes dont deux en italique serif, puis un lede de 5 lignes qui donne les cinq prix en prose (audit gratuit, sprint à 999 € HT, pilote dès 2 000 € HT, maintenance dès 99 € HT par mois, régie à 99 € HT de l'heure). Les prix se lisent mais ne se comparent pas : aucune carte de prix au premier écran, et le second bouton tombe à 1 014 px, sous la ligne de flottaison.
- **Cible** : `engagement-ledger` en tête, porteur du H1 et du CTA d'en-tête `AUDIT` ; réponse directe avec la fourchette de prix juste sous le H1 (rang 3), au premier écran ; `pricing-cards` en P2 juste après la réponse ; coût déjà payé en ink seulement avec hypothèses sourcées ; photo près du CTA d'en-tête `AUDIT` (champ `founder` de `engagement-ledger`, DS2) ; clôture `CONTACT`.
- **Catalogue** : `engagement-ledger` (italique du H1 par DS1, champ `founder` par DS2) ; L9f pour le coût interactif.
- **Illustrations** : aucune (page de chiffres).
- **Style et motion** : singularité : le registre des engagements (`engagement-ledger`) composé comme un document, en mono pour les repères et en sans pour les montants ; finition typographique plutôt que mouvement. Animer : le survol des cartes de prix (DS21, ombre et levée existantes `.lift`, `src/styles/global.css:1762-1767`), la mise en avant de la carte recommandée sans pulsation. Ne pas animer : les montants (jamais de décompte sur un prix), le registre, la FAQ. Pourquoi : un prix qui bouge se lit comme une offre promotionnelle ; ici la confiance vient de la fixité. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types tarifs` exit 0 ; `check-pricing` vert (prix à source unique).

### 2.18 Contact

- **Ordre** : 3.4, organism ContactConversion (#rdv) puis ContactForm (#message), ordre réel gardé ; CTA de tête `AUDIT` porté par le bloc #rdv, clôture `CONTACT` portée par le bloc #message (`32-` 1.1 : « bloc #rdv de `/contact` », « le CTA principal, en clôture, est `CONTACT` »).
- **Mesures** : onglets « Réserver l'audit » et « Écrire un message » au premier écran à 390 (`switchBottom`), calendrier visible dès 400 px ; photo de Simon à 32 / 30 px ; H1 à 51,84 / 26 px ; à 390, les 4 premiers arrêts de tabulation après les onglets tombent dans l'iframe du calendrier sans indicateur visible.
- **Diagnostic** (`run4/contact-m-fold.png`) : page juste dans sa structure. L'embed de calendrier impose ses gris froids (cases de jours grises sur fond blanc) hors de la palette crème.
- **Cible** : H1 au token `--text-h1` ; embed Cal thémé aux couleurs du site si l'embed l'accepte (thème et couleur de marque de Cal, à vérifier dans la documentation de Cal avant toute configuration) ; sinon cadre `--paper` autour du calendrier. Bloc #message réduit aux deux champs de D31 (`32-` 3.4 : « e-mail professionnel obligatoire, entreprise facultative », sans message) : sur une rangée à 1440, empilés à 390, le bouton d'envoi dessous, aucun autre champ ni liste. L'onglet « Écrire un message » (`src/components/ui/organisms/conversion/ContactConversion.astro:33`) promet alors un champ qui n'existe plus : son libellé change avec le formulaire, dans le même lot que lui, pour dire ce qui suit l'envoi (être recontacté par Simon) ; ce plan n'en fixe pas le texte, et la ligne L7c de `32-` 6.2 le nomme dans sa colonne « Fichiers » avec le renommage de l'onglet (écart 11 de la section 5, refermé). **Dépendance** : la fiche dépend du lot L7c de `32-`, qui ramène aussi la validation serveur, laquelle exige aujourd'hui nom, message et téléphone (`src/pages/api/contact.ts:74-77`, ligne L7c de `32-` 6.2 : « elle est ramenée aux mêmes deux champs, sinon l'envoi échoue ») ; le formulaire à deux champs, sa validation et le libellé de l'onglet changent ensemble dans L7c, jamais un formulaire à deux champs devant une validation à quatre ; V9 en juge le rendu avec L7c (règle commune de la section 4).
- **Catalogue** : organism `src/components/ui/organisms/conversion/ContactConversion.astro` (pas une section cataloguée).
- **Illustrations** : aucune.
- **Style et motion** : singularité : deux portes claires (rendez-vous, puis e-mail pour être recontacté) ; le passage d'un onglet à l'autre est le seul mouvement, sur action (`--dur-panel`). Animer : l'onglet, l'état d'envoi du bouton (spinner existant `btn-spinner-rotate`, `src/styles/global.css:351`). Ne pas animer : les champs, la photo, les coordonnées. Pourquoi : un formulaire qui bouge inquiète ; le retour d'état rassure. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types contact` exit 0 (le critère `cta` lit `switchBottom` ≤ 788 ; `focus` : l'iframe reçoit un cadre de focus visible, DS11) ; capture relue du calendrier ; capture du bloc #message aux deux tailles : deux champs, aucun champ de message, libellé de l'onglet accordé au formulaire ; e2e de L7c : envoi accepté avec l'e-mail seul.

### 2.19 Page audit

- **Ordre** : 3.3, 9 rangs.
- **Mesures** (`/audit-ia-pme`) : CTA à 736 / 525 et 594 px ; 2 blocs ink ; photo absente ; hauteur 13 001 / 16 737 px.
- **Diagnostic** (`run4/audit-d-fold.png`) : le hero montre un aperçu de la cartographie livrée : c'est le meilleur hero de conversion du site. La photo de D31 manque sur la page qui vend un rendez-vous avec Simon (S95 l'attendait).
- **Cible** : `hero-split-media` à la place de l'organism AuditHero (`32-` 3.3, rang 1 : « Remplace l'organism AuditHero de `/audit-ia-pme` », qui « ne porte que des liens », donc sans exemption) ; promesse `AUDIT_PROMISE` mot pour mot ; photo et prénom par le champ `founder` (`packages/ds-kernel/src/sections/hero-split-media/schema.ts:41`, rendu sous les CTA) ; les quatre faits (durée, format, prix, public) en `badges` ; l'extrait de cartographie (TaskMap) qui fait la force du hero actuel, redessiné en SVG du moteur B dans `media_src` ; `fit-columns` (rang 5) en P2 ; déroulé des 45 minutes en P3.
- **Catalogue** : `hero-split-media` existant, sans variante (`founder`, `badges` et `media_src` sont déjà dans son schéma) ; l'organism AuditHero (`src/pages/audit-ia-pme.astro:81`) sort de la page ; `fit-columns` (jamais utilisée).
- **Illustrations** : une, au moteur B : l'extrait de cartographie (TaskMap) de l'audit, en SVG écrit puis rendu par `render-svg.mjs`, pour `media_src` ; relu contre le H1 (une ligne au plus sur son encre, critère `hero`) et à 390.
- **Style et motion** : singularité : l'extrait de cartographie (TaskMap) au moteur B dans `media_src` se dessine une fois à l'arrivée (DS18 en mode chargement, ou `hair-draw` existant, `src/styles/global.css:1690`) : le visiteur voit se former ce qu'il recevra. Animer : ce tracé, moment signature ; le déroulé des 45 minutes en apparition sobre (DS16). Ne pas animer : les quatre faits (`badges`), `fit-columns`, la FAQ. Pourquoi : la page vend un livrable ; le montrer se construire est le geste juste. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types audit` exit 0, dont `photo` et `hero` ; `rg -c AuditHero src/pages/audit-ia-pme.astro` sans résultat ; capture du premier écran relue aux deux tailles : promesse, quatre badges, boutons et photo visibles au-dessus du bandeau.

### 2.20 Formation

- **Ordre** : 3.2 (CTA `CONTACT`).
- **Mesures** (`/formations/agents-ia`) : H1 sur 1 ligne à 1440 ; CTA à 610 et 680 / 477 et 543 px ; 2 blocs ink ; photo absente ; étalon G1 `/formations/claude` : photo à 94 / 78 px.
- **Diagnostic** (`run4/formation-d-fold.png`) : premier écran sain ; écart à l'étalon : pas de `proof-bar` ni de photo, deux `ed-table-block` et deux `editorial-prose` au lieu de livrables et méthode.
- **Cible** : la maquette formation-v5 (index 2.0), portée au lot V4 ; l'étalon G1 `/formations/claude` reste la référence de mesure (photo à 94 / 78 px).
- **Catalogue** : aucune variante pour les pages de formation ; le hub `/formations` (rang 4 bis de `32-` 3.2) prend la maquette index-formations-v3 du canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq, VF en cours : sa PR attend la note 10), portée au lot V4, page témoin `/formations` ; `course-catalog-table`, prévue ici, est retirée du site par la PR #385.
- **Illustrations** : aucune.
- **Style et motion** : singularité : le programme en chronologie (`method-timeline`), filet tracé pendant la lecture (DS18). Animer : le programme, moment signature ; la preuve en apparition sobre (DS16). Ne pas animer : formats et prix sur devis, FAQ. Pourquoi : une formation se choisit sur son déroulé ; le tracé le rend lisible d'un coup d'œil. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `check-page-rhythm.mjs` vert avec la page dans la liste ; `verifie.mjs --types formation` exit 0.

### 2.21 Agence

- **Ordre** : 3.15 (`hero-split-media`, histoire et équipe de la maquette agence-v4, `method-timeline`, `case-card-grid`, `footer-cta-band`) ; page protégée : title et H1 gardés (`32-` 2.2, ligne `/agence`, « waimia » cible l'accueil), modifiables seulement avec la mesure du 14/12 (`29-` §15) ; la page relève du seul lot P5 (pages de confiance, `32-` 6.2), jamais de P1.
- **Mesures** : hero `hero-hub-stats` ; H1 « Un studio de développement IA. <i>Solo</i>, et assumé. » ; 8 italiques dont 4 titres ; 1 bloc ink ; hauteur 9 583 / 8 848 px.
- **Diagnostic** (`run4/agence-d-fold.png`) : page institutionnelle sans visage alors qu'elle dit « Solo » : la personne n'apparaît pas au premier écran.
- **Cible** : `hero-split-media` avec le portrait `simon-beros.webp` en média (le visage est le sujet) ; histoire et équipe portées depuis la maquette agence-v4 du canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), une seule personne réelle ; italique retiré (DS1). Fonds : hero P, histoire P2, équipe P, méthode (`method-timeline`) en climax ink, cas P2, clôture ink : deux blocs ink non adjacents, sans changer l'ordre de 3.15.
- **Catalogue** : aucune section du site pour l'histoire et l'équipe : `about-story-split` et `team-bio-grid`, jamais utilisées, sont retirées par la PR #385 ; le lot V11 porte la maquette agence-v4 en composant de page (`32-` 3.15, rangs 2 et 3), page témoin `/agence`.
- **Illustrations** : aucune ; la photo est le média.
- **Style et motion** : singularité : l'histoire et l'équipe de la maquette agence-v4 ; la carte d'équipe s'ouvre sur la page de l'auteur par une transition de vue : l'arrivée porte déjà trois noms (section, H1 et portrait de `hero-author`, mesurés sur `/equipe/simon-beros`), mais `/agence` n'en porte aucun (0 mesuré, `motion.mjs`) ; DS20 pose le nom sur la carte du composant d'équipe porté, comme `src/components/sections/TeamCardGrid.astro:19` le permet par `transition_id`, qu'aucun contenu ne renseigne. Animer : le calque d'illustration de l'histoire de la maquette agence-v4 en DS19, moment signature ; la transition vers l'auteur répond au clic (M7). Ne pas animer : la méthode (apparition sobre, DS16), les chiffres de l'agence (pas de décompte de vanité). Pourquoi : on vient voir des personnes ; la continuité de la carte au portrait le dit. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types agence --cibles cibles.json` exit 0, dont `italique`, `photo`, `fonds` (plus long fond uni 3 434 px aujourd'hui) et `gouttiere` (H1 à 48 px du bord à 390).

### 2.22 Auteur

- **Ordre** : 3.15 (`hero-author`, `signed-writing-list`, `publications-panel`, `footer-cta-band` en `APPEL15`).
- **Mesures** : aucun CTA de tête ; H1 à 115,2 px ; 10 italiques dont 3 titres ; 1 bloc ink ; hauteur 15 659 / 19 840 px ; plus long fond uni 8 867 / 12 491 px.
- **Diagnostic** (`run4/auteur-d-fold.png`) : la photo détourée est coupée net en bas, sans cadre ; aucun moyen de parler à l'auteur avant la fin.
- **Cible** : `APPEL15` au premier écran ; photo dans un cadre `--paper-2` à bord franc ; H1 au token ; italiques ramenés à 6 au plus (10 aujourd'hui : DS1 retire les 3 des titres, il en reste 7 dans le corps, dont un à retirer au lot L7e, choisi parmi les emphases décoratives, D32).
- **Catalogue** : `hero-author` (CTA, cadre de la photo, DS9).
- **Illustrations** : aucune.
- **Style et motion** : singularité : le portrait qui arrive de la carte d'équipe (noms déjà posés côté arrivée, source câblée par DS20, fiche 2.21) ; la liste des écrits signés en index typographique. Animer : l'arrivée du portrait. Ne pas animer : la liste, les publications (DS16 `calme`). Pourquoi : la page atteste une personne ; elle doit rester posée. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types auteur` exit 0, dont `cta` et `italique`.

### 2.23 Légale

- **Ordre** : 3.15 (`trust-legal-section`, deux rangs, sans clôture) ; hors grille marketing, CTA `AUCUN`.
- **Mesures** (`/cgv`) : H1 « <i>Conditions</i> de vente. » à 115,2 px ; 1 échec 2.5.8 à 390 (lien d'article de 20 px de haut, collé au suivant) ; H1 à 48 px du bord ; aucun bloc ink ; plus long fond uni 9 779 px à 1440.
- **Diagnostic** (`run4/legale-d-fold.png`) : titres d'article géants pour un texte de référence ; l'italique décorative contredit D32.
- **Cible** : H1 au token, titres d'article à `--text-h3`, colonne `--wrap-prose`, sommaire des articles.
- **Catalogue** : `trust-legal-section` (jamais utilisée, 32- 3.17).
- **Illustrations** : aucune.
- **Style et motion** : singularité : la lisibilité du texte légal (`trust-legal-section`), sommaire en mono. Animer : rien (DS16 `calme` sur toute la page). Ne pas animer : rien au chargement ni au défilement ; seules les réponses au geste de DS21 (bouton pressé, focus) restent. Pourquoi : un texte légal qui apparaît en fondu donne l'impression d'être caché. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types legale --cibles cibles.json --criteres gf1,debord,contraste,italique,cibles,gouttiere` exit 0.

### 2.24 Hub / index

- **Ordre** : 3.14 (`hero-hub-masthead`, `editorial-prose`, `article-grid` de six, `editorial-split-grid`, `list-index-section` « liste complète filtrable », `lead-capture-band`, `related-links`, clôture `cta-band` en `LEAD`) ; exception de 3.14 : `/services`, `/cas-clients`, `/cas-usages` et `/implantations` closent par `footer-cta-band` en `AUDIT` au rang 8 ; le hub `/formations` suit 3.2, pas 3.14.
- **Mesures** : `/services` : CTA à 1 051 px à 1440 (hors écran), 822 px à 390 (sous le bandeau) ; H1 à 115,2 / 48 px, 5 lignes à 390 ; titre en italique. `/ressources` : 116 370 px à 390 et 48 595 à 1440 ; le plus long fond uni fait 108 610 px à 390 (la grille des 207 ressources) ; 4 italiques dont 3 titres.
- **Diagnostic** (`run4/hub-d-fold.png`, `run4/hub-ressources-m-fold.png`) : `/services` présente un titre monumental sans bouton visible. `/ressources` affiche 207 cartes illustrées l'une sous l'autre à 390 (environ 525 px par carte : 108 610 ÷ 207) : 138 écrans de défilement.
- **Cible** : `/ressources` suit 3.14 à la lettre : six cartes illustrées (`article-grid`), puis la liste complète en lignes compactes (`list-index-section`, titre, type, date, environ 72 px par ligne), filtrable, tout le HTML servi (aucune pagination, aucune ressource cachée aux moteurs). Estimation : 6 cartes × 525 + 207 lignes × 72 + reste de la page (7 760 px) ≈ 25 800 px à 390, soit 4,5 fois moins. `/services` : H1 au token, CTA au premier écran.
- **Catalogue** : `src/components/` du hub (`ResourcesHub.astro`, 1 414 lignes, sans pagination ni mode liste) ; `list-index-section` existante ; DS3.
- **Illustrations** : aucune nouvelle (les cartes portent déjà les heros tritone).
- **Style et motion** : singularité : la sélection de six (`article-grid`) qui entre une fois en cascade courte (`reveal-stagger`, six enfants au plus, DS16), puis la liste complète en index typographique fixe (DS12). Animer : la sélection, les filtres sur action (`--dur-fast`), le passage de la carte à la page (DS20). Ne pas animer : la liste complète, les compteurs, l'introduction. Pourquoi : la cascade signale « voici la sélection », la liste fixe signale « voici tout ». Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types hub,hub-ressources` exit 0, dont `hauteur` (`hub-ressources` à 390 ≤ 26 000, dérivé ci-dessus) et `cta` ; nombre de liens vers les 207 ressources dans le HTML buildé inchangé (`grep -c` avant et après).

### 2.25 Remerciement

- **Ordre** : 3.15, 4 rangs : `welcome-section`, `case-card-grid`, `related-links`, clôture `cta-band` en `APPEL15` (jamais un second formulaire).
- **Mesures** (`/bienvenue/contact`) : aucun CTA ; H1 « Demande <i>reçue</i>. » en italique ; en-tête sur le contenu à 390 (15 px, icône coupée) ; H1 à 48 px du bord à 390 ; hauteur 2 867 / 3 277 px.
- **Diagnostic** (`run4/remerciement-m-fold.png`) : page de fin vide de suite, alors que 3.15 y place l'appel de 15 minutes.
- **Cible** : `welcome-section` qui dit ce qui arrive maintenant et porte le bouton `APPEL15` (CTA de tête et principal : `32-` 1.1, ligne « remerciement (post-conversion) », CTA `APPEL15` ; rôle de la section : `32-` 3.15, rang 1 « Confirmation », « Ce qui arrive maintenant (ressource envoyée, ou réponse sous 24 h ouvrées) », et 3.17, ligne « `welcome-section` | remerciement | confirmation » ; l'appel de 15 minutes est le CTA de la page, pas le rôle de la section), puis cas clients ; la même offre en `cta-band` de clôture ; photo près du bouton (R5 ne l'impose pas : CTA `APPEL15`) ; en-tête qui ne coupe plus l'icône (DS7).
- **Catalogue** : `welcome-section` (jamais utilisée, 32- 3.17), DS9 ; décalage sous l'en-tête fixe (DS7).
- **Illustrations** : aucune.
- **Style et motion** : singularité : la confirmation, un seul geste : un filet terracotta qui se trace sous le titre (`hair-draw` existant, `src/styles/global.css:1690`). Animer : ce filet, une fois. Ne pas animer : les cas clients, les liens, la clôture. Pourquoi : la conversion est faite ; un geste bref dit « c'est reçu » sans en faire une fête. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types remerciement --cibles cibles.json` exit 0, dont `cta`, `entete`, `italique` et `gouttiere`.

### 2.26 Utilitaire

- **Ordre** : 3.15, hors grille, `AUCUN`.
- **Mesures** (`/plan-du-site`) : hauteur 16 662 / 20 016 px ; un seul fond ; en-tête sur le contenu à 390 (10 px : le surtitre « Navigation » passe sous l'en-tête, capture `utilitaire-m-fold.png`).
- **Diagnostic** (`run4/utilitaire-d-fold.png`) : page utilitaire propre ; le compteur « 380 pages référencées » diffère des 418 routes du registre au 23/12/2026, commit `f242df84` (45 non servies, `32-strategie.md:39`) : rien de visuel, à vérifier par le lot P5.
- **Cible** : inchangée, hormis l'en-tête (DS7).
- **Catalogue** : aucun.
- **Illustrations** : aucune.
- **Style et motion** : singularité : un index clair (plan du site), sans effet. Animer : rien (DS16 `calme`). Ne pas animer : rien au chargement ni au défilement ; seules les réponses au geste de DS21 restent. Pourquoi : page de service, lue en cherchant. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types utilitaire --criteres gf1,debord,entete` exit 0.

### 2.27 Autre (page bespoke)

- **Ordre** : 3.14 (`hero-split-media`, `direct-answer`, ressource, `lead-capture-band`, `used-service-callout`, `faq-accordion`, clôture `cta-band` en `LEAD`).
- **Mesures** (`/ressources/templates-n8n`) : 2 lignes du H1 sur l'encre de l'image à 1440 (« dix » et « workflows à importer et à ») ; CTA à 729 / 548 et 613 px ; 1 bloc ink ; plus long fond uni 9 266 / 11 540 px.
- **Diagnostic** (`run4/bespoke-d-fold.png`) : « dix workflows à importer et à adapter » passe en serif sur l'illustration et se perd dans les arcs blancs ; les dix modèles (la ressource) forment un long bloc uniforme.
- **Cible** : recouvrement d'une ligne au plus (DS3) ; les dix modèles en cartes P2 alternées ; lead magnet en ink.
- **Catalogue** : DS3 ; contenu propre gardé (32- 3.14 rang 3).
- **Illustrations** : aucune.
- **Style et motion** : singularité : la galerie de modèles (templates n8n) ; chaque carte s'ouvre sur sa fiche par transition de vue (DS20), survol en levée (DS21). Animer : survol, transition. Ne pas animer : la liste au défilement, le contenu des fiches. Pourquoi : on parcourt une galerie ; le mouvement accompagne le geste de choisir. Bornes B1, B2, B3 (section 1.7).
- **Critères** : `verifie.mjs --types bespoke` exit 0, dont `hero` et `fonds`.

### 2.28 Fichier non routé

Préfixe `_`, ignoré par Astro, non servi (32- 1.1) : rien à rendre, aucun critère visuel. Contrôle : aucune route `_*` dans `dist/client` (`find dist/client -path '*/_*' -name index.html` vide). Style et motion : sans objet.

## 3. Ce qui manque aux composants : tâches DS et maquettes

Chaque tâche suit la règle du dépôt : tâche dédiée, `src/sections/<type>/` (ou l'organism nommé quand le rendu n'est pas une section cataloguée), `gen:section-aggregate`, `check:section-modules`, maquette en artefact (`29-` §13), preuve sur le build servi ; tokens figés, valeurs et transparences sur variables existantes seulement. Aucune tâche ne crée de token. Les tâches L9a à L9g de `32-` restent telles quelles (section 3.16 de `32-`) et ne sont pas répétées ici.

| Tâche | Composant source | Changement | Types de page servis | Preuve de sortie |
| --- | --- | --- | --- | --- |
| DS1 Italique des titres | `src/styles/global.css:120-127` | Étendre la règle S96 de `i.acc, em.acc` à tout `<i>` et `<em>` d'un `h1`, `h2` ou `h3` (romain, couleur d'accent gardée) ; l'italique reste permis dans le corps, 6 éléments au plus par page | tous ; 12 types ont un titre en italique (section 1.4, G5) | `verifie.mjs --criteres italique` exit 0 sur tout le jeu ; `rg -c` des `<i>` dans les JSON inchangé (aucun contenu touché) |
| DS2 Champ `founder` (et champ média de `hero-landing`) | `hero-sector`, `engagement-ledger`, `hero-landing`, `hero-home` (note de l'accueil, Q1), `footer-cta-band` (clôture de l'accueil à la place de BookSession, `32-` 3.1, rang 9 ; tant que ce champ manque, BookSession reste en place), `welcome-section` ; la page audit n'en a pas besoin : `hero-split-media` a déjà `founder` | Reprendre le champ de `HeroSplitMedia.astro` (lignes 39-43, rendu sous les CTA) : photo `/images/simon/simon-beros-avatar.webp`, prénom, une phrase ; schéma Zod, propagation aux pages ; `hero-landing` reçoit aussi le champ `illustration` de `hero-split-media` (schéma et rendu repris), pour l'illustration 7:3 des LP (fiche 2.16) | accueil, secteur, tarifs, LP, remerciement | photo à 160 px au plus du CTA (`verifie.mjs --criteres photo`) ; capture 390 relue |
| DS3 Titre du hero | `HeroSplitMedia.astro:452` (`--text-display` à 768 px et moins), `hero-case-study`, `hero-hub-masthead`, `hero-author`, `trust-legal-section` (`--text-display`), `hero-essay` des outils et organism du contact (`--text-h2` en H1) | H1 de page à `--text-h1` partout ; largeur du titre bornée, ou aplat de l'illustration arrêté sous le titre, pour qu'une ligne au plus passe sur l'encre du média ; `hero-essay` : le dessin choisi pour chaque billet est relu contre son titre | 34 mesures sur 80 hors token (G1), 11 clés à plus d'une ligne sur l'encre du média (G2) | `verifie.mjs --criteres hero` exit 0 |
| DS4 CTA avant les puces, zone sûre | `hero-sector` (ordre interne), heroes dont le CTA dépasse | CTA juste sous le lede ; puces et preuves après ; le bas du CTA reste au-dessus de `calc(100svh - var(--cookie-banner-height))` | secteur, comparatif, hub `/services`, tarifs (2e bouton) | `verifie.mjs --criteres cta,banniere` exit 0 |
| DS5 Repli sans média | retiré | La LP passe à `hero-landing`, dont DS2 ajoute le champ média (fiche 2.16) : plus de colonne vide à replier | aucune | aucune |
| DS6 Contrastes d'usage | `case-split` (`src/components/sections/CaseSplit.astro`, carte sombre de `g1-n8n`), légende de source du secteur, boutons pleins `--accent` | Texte atténué sur ink : `rgba(var(--paper-rgb), 0.7)` (8,6:1 calculé) au lieu de `--muted` (3,23) ; bouton plein en `--accent-sur-clair` (5,57) au lieu de `--accent` (4,02) ; légende sur `--paper-3` (4,63) | services, secteurs | `verifie.mjs --criteres contraste` exit 0 |
| DS7 En-tête fixe | organism de l'en-tête et `WelcomeSection.astro`, page `/plan-du-site` | Le premier contenu commence sous la hauteur de l'en-tête (marge haute par la variable de hauteur d'en-tête existante) | remerciement, utilitaire | `verifie.mjs --criteres entete` exit 0 |
| DS8 Marges latérales à 390 | `hero-case-study`, `EssayTemplate.astro`, `hero-hub-masthead`, `hero-hub-stats`, `WelcomeSection.astro`, `hero-author`, `trust-legal-section` | Gouttière mobile unique (`--gut` du conteneur commun) | cas client, billet, actualité, hubs, agence, remerciement (48 px du bord aujourd'hui), auteur (40 px), légale (48 px) | bord gauche du H1 identique sur toutes les clés à 390 (section 1.4, G9) |
| DS9 CTA de tête manquant | hero du diagnostic (`withQuickCallHero`, `src/lib/quick-call.ts`), `hero-author`, `welcome-section` | Bouton stylé `APPEL15` dans le bloc du H1 | diagnostic, auteur, remerciement | `verifie.mjs --criteres cta` exit 0 |
| DS10 Libellé de l'appel de 15 minutes | `src/lib/quick-call.ts:48` | Le sujet vient de la page (`topic` du silo ou de la page), jamais d'une valeur par défaut d'un autre silo | guides, comparatifs, billets | libellé relu dans le HTML de 3 guides de silos différents |
| DS11 Indicateur de focus | règle `:focus-visible` globale de `src/styles/global.css` | Anneau visible sur tout élément focusable : `outline` 2 px en `--ink` sur fond clair, `--paper` sous `[data-bg=ink]` (1.4.11 : 3:1 au moins) | tous | `verifie.mjs --criteres focus` exit 0 ; capture clavier de 3 pages |
| DS12 Liste compacte des ressources | `src/components/ui/organisms/ResourcesHub.astro` (1 414 lignes) avec `list-index-section` | Six cartes illustrées puis la liste complète en lignes (titre, type, date), filtres gardés, tout le HTML servi | hub `/ressources` et ses vues filtrées | `verifie.mjs --types hub-ressources --criteres hauteur` exit 0 ; nombre de liens `/ressources/` du HTML buildé inchangé |
| DS13 Essai D28 | aucune section : valeurs des variables existantes redéfinies sur la seule page d'essai | Voir section 4, lot V3 | une page, `/blog/claude-pro-vs-team` | captures avant et après remises à Simon |
| DS14 Chrome du masthead | `src/components/ui/molecules/MastheadRow.astro:38-45` et `:67-69` (« FR / Édition française / Disponible ») | Retrait des trois cellules sur tout le site, fil d'Ariane gardé (arbitrage Q2, section 5). Raison propre, pas D32 (appliquée à l'accueil par S97, `23da7ce2`) : le site est monolingue (D27, `src/layouts/Base.astro:42` et `:217`), « Édition française » annonce une autre édition qui n'existe pas, « Disponible » est une valeur par défaut reliée à aucun agenda (`MastheadRow.astro:40`). Gain de hauteur nul à 390 : l'édition et le statut y sont déjà masqués (`:127-133`), la rangée y mesure 34 px pour le fil d'Ariane et « FR » (mesure de l'annexe A, essais v2, sur 4 pages) | toutes les pages à `masthead-bar` | capture 1440 relue ; `grep -c "Édition française" dist/client/**/index.html` à 0 |
| DS15 Chrome réduit des LP | `src/layouts/Base.astro` (`<Header />` en :265, `<Footer />` en :271, aucune option de chrome dans `Props`), organisms de l'en-tête et du pied ; la route `src/pages/lp/[...slug].astro` | Nouvelle prop de `Base` (par exemple `chrome: 'complet' \| 'reduit'`, défaut `complet`) passée à l'en-tête (logo et un bouton vers l'ancre `#formulaire` du formulaire de clôture de la page (rang 13, emplacement `formulaire` de `src/lib/templates/landing.ts:75`) seulement) et au pied (liens légaux seulement) ; seule la route des LP la pose (arbitrage Q5, section 5) ; DS15 pose aussi `id="formulaire"` sur l'emplacement 13 (`src/lib/templates/landing.ts:75`), cible du bouton, que L7b de `32-` ne pose que si DS15 ne l'a pas fait | LP (`/lp/*`) | liens de l'en-tête et du pied de la LP comptés avant et après ; page non LP du même lot (`/tarifs`) inchangée ; bouton de l'en-tête pointant vers `#formulaire`, cible présente dans la page ; capture 390 et 1440 relue |
| DS16 Dosage des apparitions | `src/styles/scroll-reveal.css:7-24` et `:26-55`, `src/lib/animations/scroll-reveal.ts`, `src/components/sections/SectionsRenderer.astro:68-76` | La règle de base `.reveal` reste telle quelle. Le dosage passe par un champ de section facultatif `motion`, sur le modèle du champ `expand` déjà en place (même enveloppe posée par `SectionsRenderer`, « Absent/false -> rendu identique a aujourd'hui ») : `motion: "sobre"` pose `data-motion="sobre"`, sous lequel `.reveal` passe sur `--dur-panel` (540 ms) sans flou sur le texte (le flou reste aux médias, `.reveal-blur-clip`) et `.reveal-stagger` s'arrête à six enfants ; `motion: "calme"` pose l'état final sur tous les descendants. Les modèles renseignent le champ par rôle de section ; la prose, les prix, les formulaires et le légal perdent leurs classes d'apparition (M2, M8). Le hero de l'accueil ne reçoit jamais ce champ : ses `.reveal` (`src/components/ui/organisms/Hero.astro:95`, `:104`, `:113`, `:133`, puis leurs copies dans `hero-home`) gardent durée et flou actuels, sous le veto « le hero home reste intouché » (`docs/directives/01-typo-contraste.md:21`) | tous ; témoin V12 | B1, B2, B3 ; nombre d'éléments animés et de sections animées de `motion.mjs` en baisse sur le témoin ; `transition-duration` et `filter` calculés de `.hero-lede` et `.hero-ctas` de l'accueil identiques avant et après ; juge de style |
| DS17 Lecture guidée de la réponse | `direct-answer` (`src/sections/direct-answer/`), `src/lib/animations/motion-signature.ts` (sélecteur du manifeste) | Variante de `direct-answer` dont le texte passe de `--muted` à `--ink` mot à mot pendant la lecture, par le mécanisme du manifeste déjà écrit ; texte plein sans script et en mouvement réduit | implantation, guide, comparatif (moment signature de leurs fiches, M1) | B1 ; texte plein dans le HTML servi ; contraste du texte final relu ; maquette en artefact (`29-` §13), preuve sur le build servi |
| DS18 Tracé des suites | `method-timeline`, `editorial-timeline` (`src/sections/`), SVG des vignettes et de la cartographie au moteur B | `draw-on-scroll` (`scroll-reveal.css:324`, repli `:343`) posé sur le filet des étapes et sur les traits des SVG de flux ; un tracé par section, une fois | formation, secteur, cas d'usage, page audit (moment signature de leurs fiches, M1) | B1 (tracé complet d'emblée en mouvement réduit, `scroll-reveal.css:392`) ; B2 ; capture au défilement |
| DS19 Parallaxe d'illustration | `hero-essay` dans le modèle essay des billets (`EssayTemplate.astro` pose l'attribut, pas la section, qui sert aussi aux guides), calque d'illustration de la maquette agence-v4, porté sur `/agence` au lot V11 | `data-par` (mécanisme de `scroll-reveal.ts`, déjà sur `eeat-panel`) sur le seul calque de l'illustration, amplitude de l'attribut existant ; titre fixe ; coupé à 768 px et moins | billet, agence (moment signature de leurs fiches, M1) | B1, B2 ; critère `hero` tenu aux deux extrémités du déplacement (une ligne au plus sur l'encre) |
| DS20 Transition de vue carte vers page | `case-card-grid`, `article-grid`, `related-cards-band`, `EditorialCaseCard.astro`, heroes de destination (`hero-case-study`, `hero-essay`, `hero-split-media`) | `transition:name` sur l'image et le titre de la carte et sur le média et le H1 de la page cible, comme `TeamCardGrid.astro:19` ; `ClientRouter` existant (`Base.astro:244`) | hubs, cas clients, ressources, galerie de modèles ; jamais vers une actualité (fiche 2.15) | B1 (aucune animation de transition en mouvement réduit, mesuré pendant la navigation) ; B2 ; noms uniques par page (aucun doublon de `transition:name` dans le HTML servi) |
| DS21 Micro-interactions | `.btn` (`--dur-hover`, `global.css:257-261`), `.lift` (`:1762-1767`), cartes cliquables des sections, résultats des outils | État pressé des boutons (`:active`, translation d'un pixel sur `--dur-fast`), `.lift` étendu aux cartes cliquables avec un état de focus identique au survol, résultat d'outil qui change sur `--dur-fast`, sauf un montant, qui se remplace (M8) ; `data-mag` gardé sur le CTA de tête et la clôture seulement | tous | B1, B3 ; focus visible (`verifie.mjs --criteres focus`) ; capture du survol et du focus d'une carte |


Sections jamais utilisées que ce plan met en scène, toutes déjà posées par `32-` 3.17 (aucune création) : `fit-columns` (audit, outil), `inclusions-list` (outil), `hero-editorial-masthead` (comparatif), `welcome-section` (remerciement), `trust-legal-section` (légale). L'histoire et l'équipe de l'agence et le hub des formations passent aux maquettes agence-v4 (fiche 2.21) et index-formations-v3 (fiche 2.20, VF en cours) : les trois types que ce plan leur donnait sont retirés du site par la PR #385.

## 4. Lots

Chaque lot V est une branche et une PR, se rattache à un lot de `32-` section 6.2, et finit par la preuve du lot sur le build servi (`node scripts/serve-dist.mjs --root dist/client`), un navigateur à la fois. Les lots V1, V2 et V3 touchent le catalogue et passent avant les lots de pages ; ils ne changent ni title ni H1 : le titre et le H1 sont l'affaire du lot L ou P de la page, jamais d'un lot V (`32-` 2.6, règle de coordination, pas un gel). **Règle H, H1 trop longs** (R3) : aucun lot V ne réécrit un H1. DS3 met le H1 au token ; un H1 de page qui n'est pas de lecture et dépasse encore 3 lignes est réécrit par le lot L ou P de sa page, la requête en tête, la promesse dans le lede : `/secteurs/comptabilite` (66 caractères, 4 lignes à 390 au token, L5), `/audit-ia-pme` (70, 4 lignes à 390, L7c ; `AUDIT_PROMISE` reste mot pour mot dans le lede, le H1 est le titre de la page), `/services/agent-vocal-ia` (82, 5 lignes à 1440, P1), `/services/seo-geo-contenu` (71, 4 lignes aux deux tailles, P1), `/lp/implementation-ia` (76, 4 lignes à 1440, L7b) ; page de lecture protégée, `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` à 1440 (80, 4 lignes, L4). Une page protégée suit la même mesure que les autres depuis le 14/12 (`29-` §15 : relevé GSC avant, relevé à J+28, retour arrière si une requête baisse), sans gel. Les autres H1 de plus de 3 lignes (22 mesures, G2, recalculé sur `final/mesures.json`) sont en `--text-display` à 390 et se relisent après DS3. Dans un lot V, la règle des lignes de `hero` n'est jugée qu'après la fusion du lot L ou P qui réécrit le H1.

**Règle commune avec `32-` 6.2** : un lot de page est à 10/10 quand son lot L et son lot V sont fusionnés et jugés ensemble. V0 et V1 sont prérequis de L2 à L7e. Un lot V de page (V4 à V11) ne dépend d'aucun lot L : il dépend seulement des lots V de catalogue (V1, V2) et de V12, dont il reprend la grammaire du mouvement et il est **jugé avec** son lot L (colonne « Jugé avec »), quel que soit l'ordre de leurs fusions. L3, L5 et L6 peuvent donc sortir avant V5, V6 et V7 sur leurs critères hors design ; le 10/10 de leurs témoins n'est prononcé qu'après la fusion de V5, V6 et V7 et un jugement commun. Les arêtes vont de V0 et V1 vers les lots L, jamais d'un lot L vers un lot V de page : aucun cycle.

**Règle R, recette du lot** (`29-` section 11, points 2 et 3, décision de Simon du 11/12) : chaque lot qui choisit ou modifie des sections (V1, V2, V4 à V11) suit trois temps ; V3 (couleurs) et V12 (motion) n'appliquent que le troisième, V0 aucun (`29-` section 11). (1) Recherche : pour la requête de chaque page témoin (`keywords.json`) et son type de recherche (informationnelle, comparative, transactionnelle, locale), lire avec Exa cinq pages du top 10 et relever les sections qu'elles montrent. (2) Choix des composants : la VF du type (`29-` §13 et §15, index 2.0) fixe la composition ; améliorer une section existante qui tient le rôle passe avant d'en créer une, et un bloc sans section est porté depuis la maquette en composant de page (`src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`) ; un écart que la recherche justifie devient une nouvelle version du canevas, jamais une retouche de la version publiée. (3) Proposition faite avec les skills `frontend-design` et `design:design-critique`, testée avec Playwright sur le build servi (captures à 1440 et 390×844, défilement pour le motion), puis passe du juge de style (règle J). Livrable du lot, remis au juge : une fiche de recherche par page témoin (requête, type, URL des cinq pages lues, sections relevées, sections retenues avec leur raison, existante améliorée ou tâche DS) ; sans elle, le lot n'est pas soumis au juge. La fiche du type (section 2) reste la cible par défaut ; un écart que la recherche justifie y est reporté. **Règle J, passe du juge de style** (`29-` section 9) : V0 ne change aucun rendu (scripts et contrôles seulement), il n'a donc pas de passe du juge de style ; chaque lot V qui change un rendu, V1 à V12, finit par la passe d'un agent `designer` Opus en contexte neuf, distinct du juge `reviewer` et qui ne lit pas ce plan, sur le build servi de ses pages témoins : captures du premier écran à 1440 et 390×844, suite de captures au défilement aux deux tailles et vidéo du parcours (`mesure.mjs --defilement`, lot V0). Il note de 0 à 10 les sept dimensions ; la note Design est la plus basse ; chaque note sous 10 porte la correction concrète qui la ferait monter ; le lot n'est à 10 que quand le juge n'a plus rien à proposer. Les bornes B1 à B3 et les critères de `verifie.mjs` restent le plancher binaire, jugé avant lui.

| Lot | Dépend de | Jugé avec (32- 6.2) | Contenu | Page témoin | Preuve attendue |
| --- | --- | --- | --- | --- | --- |
| V0 | #344 (fusionnée avant de commencer : `.github/workflows/ci.yml`, que V0 modifie pour lancer ses contrôles en CI, figure aussi dans #344 ; `32-` section 7) | L0 (3) contrôle du CTA principal | Pas un portage : outillage de preuve commun à tous les portages de VF. `mesure.mjs` et `verifie.mjs` versionnés dans `scripts/` (annexes A et B), lancés sur le build servi en CI à côté de GF-1 ; `motion.mjs` (annexe A.2) versionné et branché en critère `motion` (B1) ; `scripts/check-perf.mjs` créé (B2, CLS et LCP avant et après) ; `mesure.mjs --defilement` : suite de captures à 1440 et 390×844 tous les 600 px et vidéo Playwright du parcours, matière du juge de style | les 40 clés de la section 1.1 | falsification de l'annexe C rejouée en CI : exit 1 sur la mutation, exit 0 sur la page saine ; `motion.mjs` rougit sur une page mutée (une apparition sans garde de mouvement réduit injectée), `check-perf.mjs` rougit sur un décalage de mise en page injecté |
| V1 | V0, #344 (fusionnée avant de commencer : `gen:section-aggregate` réécrit des fichiers que #344 modifie ; `32-` 6.1 : tout lot qui lance `gen:section-aggregate` dépend de la fusion de #344) | prérequis de L2 à L7e, L14 et L15 (`32-` 6.2) | Portage des fondations communes, VF servant de spécification : `navigation-globale-v4` et `accueil-v5` (VF en cours, canevas Marque et Conversion), règles globales et heroes relevés dans les VF jugées 10 (`service-pilier-v10`, `billet-v11`, `guide-v6`) ; seule la partie « règles globales » est prérequis de L2 à L7e, la partie accueil et navigation attend sa VF à 10. Contrôles conservés : DS1, DS3, DS4, DS6, DS7, DS8, DS11, DS14 (règles globales et heroes) ; accueil (fiche 2.1, maquette accueil-v5) : DS1, bascule de l'organism Hero vers `hero-home` sans changement visible (`32-` 3.1, rang 1) et retrait de `FooterMarquee` (Q3) | `/services/automatisation-make` (étalon G1), `/secteurs/comptabilite`, `/cas-clients/amploi`, `/` | `verifie.mjs --criteres gf1,debord,cta,banniere,hero,contraste,italique,entete,focus` exit 0 sur les quatre témoins, sauf deux écarts de `hero` nommés et jugés plus tard : les lignes du H1 de `/secteurs/comptabilite` (règle H : réécrit par L5, jugé en V6) et l'encre du H1 d'Amploi (nouvelle illustration, jugée en V7) ; taille du H1 au token sur les quatre ; accueil : preuve GF-1 avant et après la bascule (captures du premier écran identiques, H1 et boutons aux mêmes positions, styles calculés inchangés, 0 erreur console) ; balayage de débordement de tout le build aux deux tailles (`29-` section 6) ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V2 | V1, #344 (fusionnée avant de commencer : `gen:section-aggregate` réécrit des fichiers que #344 modifie ; `32-` 6.1 : tout lot qui lance `gen:section-aggregate` dépend de la fusion de #344) | L9a à L9g (même procédure : maquette nommée et lot de portage) | Portage de la conversion commune des VF `landing-v5`, `contact-v6`, `tarifs-v9` et `remerciement-v7` (photo et prénom de Simon près des boutons, D31), VF servant de spécification. Contrôles conservés : DS2, DS9, DS10, DS15 ; accueil : note de D31 par `founder` de `hero-home` (Q1) et, si `founder` de `footer-cta-band` est livré, clôture `footer-cta-band` à la place de BookSession | `/tarifs`, `/lp/implementation-ia`, `/bienvenue/contact`, `/` | `verifie.mjs --criteres photo,cta` exit 0 sur les quatre ; maquette en artefact (`29-` §13) de chaque section modifiée, preuve sur le build servi ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V3 | V1, V2, V5 avec L3 et V12, tous fusionnés : l'essai se pose sur le billet que V5 a porté depuis `billet-v11` (DS1, DS8, DS11, DS14 en V1 ; DS10 en V2, qui renomme son appel de 15 minutes ; hero essay en V5 et L3 ; DS16, DS19, DS21 en V12 ; D28 se teste après le retrait des italiques, `R1-decisions.md:38`). Plus d'attente de P4 ni de fenêtre figée : décision de Simon du 14/12, relayée par l'orchestrateur (`29-` §15) | aucun lot L (décision D28) | Pas un portage : essai de couleur sur une page déjà portée. Essai où le bleu prend le rôle d'accent (CTA, liens, emphase), sur la seule page d'essai. **Teinte** : ardoise calculée depuis les variables, `color-mix(in srgb, var(--complementary) 60%, var(--ink))` = #185B68 (D28 dit « marine ou ardoise » ; `--complementary` seul fait 3,32 sur `--paper` et ne peut pas porter de texte, section 0.4). **Voie conforme** : aucun token créé ni modifié ; la route pose un attribut `data-essai-d28` sur `<html>` de cette seule page, et un bloc de `global.css` redéfinit sous `[data-essai-d28]` les valeurs de variables existantes par calcul sur d'autres variables (permis par `AGENTS.md`, « valeurs/calculs/transparences sur les variables existantes ») : `--accent` et `--accent-sur-clair` sur l'ardoise, `--accent-text` redéclaré aussi (il vaut `var(--accent-sur-clair)` calculé à la racine, `tokens.css:32` : sans redéclaration il resterait terracotta), `--accent-sur-sombre: var(--complementary)` ; CTA de tête en variante `accent` existante (`.btn-accent`, `global.css:286-289`). **Tension déclarée avec les tokens figés** : `--accent-rgb` (`tokens.css:40`) est un triplet littéral qu'aucun calcul ne dérive d'un `color-mix` ; le redéfinir écrirait une valeur nouvelle, donc l'essai le laisse : sur le billet, aucun de ses consommateurs n'est visible (0 ombre ou dégradé terracotta après, mesuré). Si l'accent bleu est adopté (Q4), le triplet, les valeurs en dur (`Dingbat`, `Timeline`, `KeyMetric`, `LiquidHero`) et les illustrations deviennent une tâche DS dédiée, pas une surcharge. **Page d'essai** : `/blog/claude-pro-vs-team`, billet de découverte. Elle n'est témoin d'aucun lot L ni V (colonnes Pages de `32-` 6.2 et de cette section) et n'est pas une page de conversion. C'est la page la plus visitée du site hors accueil : 19 clics et 823 impressions GSC sur 28 jours pour l'URL canonique seule (11/11 au 08/12, `docs/seo/data/2026-W50/gsc-performance.json`, `byPage`), 898 impressions et toujours 19 clics en y ajoutant ses cinq URL à fragment (`#cout`, `#criteres`, `#donnees`, `#en-bref`, `#tableau`, 75 impressions, 0 clic), comme les regroupe le contrôle Z de `32-`, soit 19 des 73 clics du site et la première page devant l'accueil (8) ; 7 visiteurs sur 7 jours dans Umami au 06/12, deuxième après l'accueil (16, `docs/seo/data/umami/2026-12-06.json`). Ce trafic reste faible : le site entier a compté 3 clics de CTA en 7 jours (2 `cta_ressource`, 1 `cta_audit`, pour 163 vues), donc aucune page n'atteindra 30 clics par fenêtre de 28 jours, et l'écart Umami sera indicatif sur toute page. Page protégée (top 10 GSC) : l'essai ne touche ni son title, ni son H1, ni sa requête, seulement des couleurs. La première page d'essai, `/services/automatisation-make`, est abandonnée : elle est le témoin de L2, V4 et V12, et sa fenêtre gelait L2 et P1 ; ses mesures restent à l'annexe A.1. **Mesuré par injection sur le build servi** (`scripts/essai-d28.mjs`, `v2/essai-d28-billet.json`) : éléments à couleur, fond, bordure, contour ou soulignement terracotta calculés : 49 à 1440 et 26 à 390 avant, 0 après ; ombres et dégradés : 61 et 138 avant, 0 après ; textes en couleur d'accent : 47 et 24 avant, aucun sous 4,5, le plus bas à 5,18, les mêmes en ardoise après, le plus bas à 6,35 ; 33 liens de prose survolés (700 ms) : le plus bas à 5,57 avant et 6,82 après ; premier bouton de `main`, l'appel de 15 minutes (`cta_rdv`), passé en `.btn-accent` : blanc sur ardoise, 7,68 ; console sans erreur aux deux tailles. Reste : l'illustration raster du hero garde son champ terracotta (capture `v2/billet-d-apres-cta-accent.png`), second accent que la décision doit voir ; l'anneau de focus passe à 2,56 sur ink sans DS11, d'où la dépendance. **En ligne** : après la revue locale, la surcharge part en production sur cette seule page, pour une mesure Umami ; cette mise en ligne est couverte par D28 adoptée (« test d'un accent bleu sur une page », `R1-decisions.md:38`) ; Q4 ne tranche que la généralisation ; sans décision au relevé à J+28, la page revient au terracotta par revert. | `/blog/claude-pro-vs-team` | captures `d` et `m` avant et après ; contraste AA par la mesure de l'essai elle-même (annexe A.1), marqueurs `aria-hidden` compris : CTA pleins 4,5 au moins (7,68 mesuré), textes d'accent et liens de prose au survol 4,5 au moins (3 pour 24 px et plus) sur `--paper`, `--paper-2`, `--paper-3` et `--ink`, 0 écart ; anneau de focus relevé sur un lien d'une section ink et d'une section claire, 3:1 au moins (2,56 sous l'essai sans DS11 : critère rouge tant que DS11 n'est pas fusionné) ; Umami : clics `cta_audit`, `cta_rdv`, `cta_ressource`, `cta_contact` et `cta_intent` (classés par `ctaOf`, `src/layouts/Base.astro:343-352`, et par les blocs d'intention des billets) et `lecture_50`, rapportés aux vues de la page, sur les 28 jours qui précèdent la mise en ligne de V3 contre les 28 jours qui la suivent ; plus de page figée ni de fenêtre de 56 jours (décision du 14/12, `29-` §15) : relevé avant, relevé à J+28 et retour arrière si une requête du billet baisse restent ; le relevé à J+28 liste les commits qui ont touché le billet entre l'avant et J+28, mesure confondue possible déclarée ; aucune page de conversion n'est concernée ; dates exactes consignées dans R1 à la mise en ligne ; écart lu comme indicatif sous 30 clics par fenêtre (le cas attendu), la décision reposant alors sur les captures et les contrastes ; décision finale de Simon (Q4) consignée dans R1 avant toute propagation ; passe du juge de style (règle J) |
| V4 | V1, V2, V12 | L2, puis P1 | Portage de la VF, VF servant de spécification. Modèle service visuel (fiches 2.2, 2.3, 2.4, 2.20) : fonds par rôle, un climax ink, photo ; portage des VF `service-pilier-v10`, `sous-service-v6` et `service-autonome-v6` (canevas Services, https://claude.ai/artifact/5NRjJ8P4K9EQ3s7VM8mwKT) et `formation-v5` (canevas Marque, https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), une PR par famille ; le hub `/formations` suit `index-formations-v3` (VF en cours), sa PR attend la note 10 | `/services/automatisation-make` (témoin L2), puis `/services/agents-ia`, `/services/agent-qualification-leads` (sous-service), `/services/agent-vocal-ia` (service autonome), `/formations/agents-ia` (formation), `/formations` (hub, page protégée : title et H1 réécrits au lot P1 seulement, avec la mesure du 14/12) | `verifie.mjs --types g1-make,service-pilier,sous-service,service-autonome,formation` exit 0 (lignes du H1 de `agent-vocal-ia` après sa réécriture par P1, règle H), `check-page-rhythm.mjs` vert ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V5 | V1, V2, V12 | L3 et L4, puis P3, P4 | Portage des VF du modèle essay, VF servant de spécification : `billet-v11`, `guide-v6`, `comparatif-v6`, `actualite-v5`, une PR par modèle. Heroes essay, guide et comparatif (fiches 2.10, 2.11, 2.14, 2.15) ; maquettes portées : billet-v11, guide-v6, comparatif-v6 et actualite-v5 (index 2.0) | `/blog/agent-ia-gratuit`, `/ressources/guides/agent-ia-definition`, `/ressources/comparatifs/n8n-vs-make`, `/blog/cepd-interet-legitime-ia-lignes-directrices` | `verifie.mjs --types t-blog,t-guide,t-comparatif,actualite` exit 0 ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V6 | V1, V2, V12 | L5, puis P2 | Portage de la VF `secteur-v5` (VF en cours : cette version n'a pas de note du juge, la PR attend la note 10), VF servant de spécification. Secteur (fiche 2.5), vignettes de workflows au moteur B ; maquette portée : secteur-v5 (index 2.0) | `/secteurs/comptabilite` | `verifie.mjs --types secteur` exit 0 ; vignettes relues à 300 px ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V7 | V1, V12 | L6, puis P2 | Portage de la VF `cas-client-v4`, VF servant de spécification. Cas client (fiche 2.7), hero Amploi au moteur B ; maquette portée : cas-client-v4 (index 2.0) | `/cas-clients/amploi` | `verifie.mjs --types cas-client` exit 0 ; `check-hero-illustrations.mjs` vert ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V8 | V1, V2, V12 | L7a, puis P3 | Portage des VF `outil-v5` et `diagnostic-v7`, VF servant de spécification, une PR par modèle. Outil et diagnostic (fiches 2.12, 2.13), couvertures au moteur B ; maquettes portées : outil-v5 et diagnostic-v7 (index 2.0) | `/ressources/outils/grille-taches-a-automatiser`, `/ressources/diagnostics/maturite-ia` | `verifie.mjs --types t-outil,diagnostic` exit 0 ; e2e des formulaires ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V9 | V2, V12 | L7c, puis L7b (même API), puis P1 | Portage des VF `landing-v5`, `contact-v6`, `audit-v7` et `tarifs-v9`, VF servant de spécification, une PR par page type. LP, tarifs, contact, page audit (fiches 2.16 à 2.19) ; maquettes portées : landing-v5, contact-v6 et audit-v7 (index 2.0), et tarifs-v9 (canevas Services, https://claude.ai/artifact/5NRjJ8P4K9EQ3s7VM8mwKT) sur `/tarifs` ; `/tarifs/marketing-digital` attend sa maquette (35-, modèle `tarifs-onglets`), sur les cinq sections de `32-` 3.4 ; formulaires à deux champs, la case de la lettre décochée dessous : bloc #message et libellé de l'onglet du contact, livrés par L7c et jugés avec lui (écart 11), puis clôture des landings, livrée par L7b et jugée avec lui | `/lp/implementation-ia`, `/tarifs`, `/contact`, `/audit-ia-pme` | `verifie.mjs --types landing,tarifs,contact,audit` exit 0 ; sur la LP témoin, `#formulaire` présent et seul `href` du bouton de l'en-tête réduit (DS15, Q5) ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V10 | V1, V12 | L7d, puis P2 | Portage des VF `implantation-v5`, `cas-usage-v5` et `demonstration-v5`, VF servant de spécification, une PR par modèle. Implantation, cas d'usage, démonstration (fiches 2.6, 2.8, 2.9), vignettes au moteur B ; maquettes portées : implantation-v5, cas-usage-v5 et demonstration-v5 (index 2.0) | `/implantations/toulouse`, `/cas-usages/support-sav`, `/demonstrations/site-web-intelligent` | `verifie.mjs --types t-implantation,t-cas-usage,demonstration` exit 0 ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V11 | V1, V2, V12 | L7e et L15 (`/modeles-ia`), puis P1 pour `/services` (écrit par P1, `32-` 6.2) et P5 pour les autres | Portage des VF `hub-ressources-v6`, `hub-services-v8` (pour `/services`, avec P1), `auteur-v5`, `methode-v3`, `remerciement-v7` et des index jugés 10 ; VF en cours, PR en attente de leur note 10 : `agence-v4`, `manifeste-v3`, `technologies-v3`, `legal-v3`, `sources-methodologie-v3`, `plan-du-site-v3`, `404-v3`, `templates-n8n-v2`, `modeles-ia-v3`, `index-blog-v2`, `index-actualites-v2`, `index-guides-v2`. Hubs (DS12), agence, auteur, remerciement, légale, utilitaire (fiches 2.21 à 2.27) ; maquettes portées : agence-v4 (canevas Marque, https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq) sur `/agence`, auteur-v5, hub-ressources-v6 et remerciement-v7 (index 2.0) ; légale, utilitaire et page bespoke : VF en cours (legal-v3, plan-du-site-v3, templates-n8n-v2), PR après leur note 10 | `/ressources`, `/agence`, `/equipe/simon-beros` (témoins L7e), puis `/services`, `/bienvenue/contact`, `/cgv`, `/plan-du-site`, `/ressources/templates-n8n` | `verifie.mjs --types hub-ressources,hub,agence,auteur,remerciement,legale,utilitaire,bespoke` exit 0 ; fiche de recherche par page témoin (règle R) ; passe du juge de style (règle J) ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |
| V12 | V0, V1 | aucun lot L ; propagé par V4 à V11 | Portage de la grammaire de mouvement des VF (mouvement au défilement obligatoire, `29-` §14), VF servant de spécification. Motion (section 1.7) : DS16 à DS21 dans les sections, puis la grammaire M1 à M8 sur le témoin ; chaque lot de page reprend ensuite la puce « Style et motion » de ses fiches | `/services/automatisation-make` (étalon G1 : climax chiffré en moment signature, réponse directe, méthode et illustration en apparition sobre), puis `/cas-clients` vers `/cas-clients/amploi` (DS20) | B1, B2, B3 sur le témoin ; `motion.mjs` avant et après ; passe du juge de style (règle J) à 10 sur la dimension motion et sans baisse sur les six autres ; conformité à la VF : captures du témoin à 1440 et 390×844 jugées contre l'artboard de la VF (colonne Lecture de l'index des prototypes, `29-` §14) dans la passe du juge de style (règle J), l'écart relevé par le juge doit être nul ou noté dans la fiche de recherche |

Ordre conseillé : V0, puis V1, puis V2, tous deux après la fusion de #344 (en série et non en parallèle : `hero-sector` est touché par DS4 dans V1 et par DS2 dans V2, `WelcomeSection.astro` par DS7 et par DS9), puis V12 (motion, n'attend que V0 et V1), puis V4 à V11, chacun mené à côté de son lot L de `32-` et jugé avec lui, sans attendre que ce lot soit fusionné. V3 (essai D28) vient après V5 sur sa page ; la fenêtre de 56 jours est levée (décision du 14/12, `29-` §15) : l'essai ne fige plus `/blog/claude-pro-vs-team`, et ni L2, P1, V4 ni V9 n'attendent rien de lui. Un seul build à la fois ; le parent rejoue `verifie.mjs` sur le build servi avant chaque merge (règle `09-delegate-then-verify`).

## 5. Écarts avec `32-` et les décisions, arbitrages

Écarts constatés, chacun avec sa source :

1. **`FooterMarquee` sur l'accueil** : `src/pages/index.astro:36` (import) et `:100` (rendu). D32 retire « le bandeau décoratif de l'accueil » ; S97 l'a appliquée en retirant la rangée « Accueil · FR · Édition française · Disponible » (`23da7ce2`) et a gardé le défilant. Tranché en Q3 ci-dessous.
2. **Veto du hero de l'accueil et D31** : la photo « près des boutons » de D31 vise l'accueil (« audit de 45 min sur l'accueil et les services », `R1-decisions.md:41`), alors que `docs/directives/01-typo-contraste.md:21` (11/06/2026) garde le hero « intouché » et que `docs/directives/02-dark-variantes.md:35` exclut `hero-home` de la passe des héros sombres. Tranché en Q1 ci-dessous.
3. **Fil d'Ariane du secteur sous « Services »** (capture `secteur-d-fold.png`) : `32-` 3.5 n'en parle pas ; à corriger dans `src/lib/templates/sector.ts` au lot L5.
4. **Libellé du CTA de 15 minutes** : « …sur Claude en entreprise » sur le guide Gemini (`${topic}`, `src/lib/quick-call.ts:48`) ; `32-` 3.10 pose `APPEL15` sans parler du libellé : DS10.
5. **`trust-badges-band` après la clôture** sur le secteur mesuré (séquence `footer-cta` I puis `trust-badges` P3) : déjà corrigé par `32-` 3.5 rang 13 ; ce plan ne fait que le mesurer.
6. **S95 n'est plus bloquée** : la photo existe (`/images/simon/simon-beros-avatar.webp`, 7 contenus l'emploient) ; `21-goal-seo-geo-registre.md` la tient encore pour bloquée. Sur la page audit, L7c et V9 la posent par le champ `founder` de `hero-split-media`, qui existe déjà (écart 10).
7. **Hub ressources** : `32-` 3.14 rang 5 demande une « Liste complète filtrable ». Ce plan la garde complète et la rend compacte (DS12) ; il n'ajoute ni pagination ni « voir plus », qui cacheraient des liens.
8. **Agence** : `32-` 3.15 pose `hero-split-media` au rang 1 ; la page sert `hero-hub-stats`. Ce plan suit `32-` (fiche 2.21), H1 gardé.
9. **Chrome de la LP** : `/lp/implementation-ia` garde le menu complet et le pied du site (capture `landing-d-fold.png` ; la route ne retire que la rangée de masthead, `MastheadBar`, `src/pages/lp/[...slug].astro:6`). `32-` 3.9 ne dit rien du chrome d'une LP. Tranché en Q5 ci-dessous.
10. **Hero de la page audit** : `32-` 3.3, rang 1 « Accroche », pose `hero-split-media` à la place de l'organism AuditHero, « qui ne porte que des liens » : aucune exemption. Écart refermé : la fiche 2.19 suit `32-` (photo par `founder`, quatre faits en `badges`, extrait TaskMap en SVG du moteur B dans `media_src`) et DS2 ne vise plus AuditHero.
11. **Onglet « Écrire un message » du contact** : la ligne L7c de `32-` 6.2 ramène le formulaire de `/contact` « aux deux champs de D31, e-mail professionnel et entreprise » et la validation serveur avec lui (`name`, `brief` et `phone`, `src/pages/api/contact.ts:74-77`), et nomme depuis la v6.3 l'onglet qui l'annonce (`src/components/ui/organisms/conversion/ContactConversion.astro:33`) dans sa colonne « Fichiers », avec le renommage du libellé : sans message à écrire, l'ancien libellé promettait un champ absent. V9 le juge avec L7c (fiche 2.18). Écart refermé.

Arbitrages. Simon a délégué ces choix (« pour tout tu tranches et fais au mieux », `docs/state/26-reponses-simon-2026-12-10.md:10`) ; Q1, Q2, Q3 et Q5 ne dépendent d'aucun élément extérieur et sont tranchés ici. Seule Q4 reste à Simon, parce qu'elle demande de voir l'essai.

| N° | Question | Arbitrage | Raison | Preuve | Ce qui l'applique |
| --- | --- | --- | --- | --- | --- |
| Q1 | La photo et le prénom de D31 vont-ils dans le hero de l'accueil ? | Oui, par la section cataloguée `hero-home` qui remplace l'organism Hero au rang 1 (`32-` 3.1) : bascule sans changement visible au lot V1, puis champ `founder` ajouté par DS2 au lot V2 et rendu par `DirectCallNote` en taille `lg` sous `.hero-cta-sub` ; H1, lede et boutons inchangés ; la photo reste aussi dans la clôture (BookSession, puis `footer-cta-band` avec `founder`) | D31 (03/12/2026, `R1-decisions.md:41`) est postérieure au veto (11/06/2026, « le hero home reste intouché », `01-typo-contraste.md:21` ; `02-dark-variantes.md:35`), qui portait sur la typographie et les variantes sombres ; le hero a déjà été modifié depuis (H1 de S99, #213, `21-goal-seo-geo-registre.md:22`). Le veto reste tenu sur ce qu'il visait : aucune variante sombre, typographie et H1 inchangés | injection sur le build servi : note à 750-806 px (1440) et 695-751 px (390), sous le bandeau (833 et 788) ; photo à 63 et 83 px des boutons ; H1 à 104 px et premier bouton à 630 / 487 px avant comme après ; captures `v2/accueil-d-photo.png`, `v2/accueil-m-photo.png` ; console sans erreur | fiche 2.1, lots V1 (bascule) et V2 (note) ; `accueil` ajouté à `PHOTO` (annexe B) |
| Q2 | Le chrome « FR / Édition française / Disponible » de `MastheadRow.astro` est-il retiré ? | Oui, sur tout le site, fil d'Ariane gardé (DS14) | Pas au titre de D32, déjà appliquée par S97 sur l'accueil : le site est monolingue (D27, `Base.astro:42`), « Édition française » annonce une édition qui n'existe pas et « Disponible » est une valeur par défaut sans agenda (`MastheadRow.astro:40`) | rangée de 34 px à 390 sur 4 pages mesurées, édition et statut déjà masqués sous 768 px (`MastheadRow.astro:127-133`) : le retrait ne gagne aucune hauteur au téléphone, il retire trois affirmations sans contenu au bureau | DS14, lot V1 |
| Q3 | Le défilant `FooterMarquee` de l'accueil est-il retiré ? | Oui, au lot V1 (`src/pages/index.astro:36` et `:100`) | Pas au titre de D32 (voir écart 1) : animation de 40 s en boucle sans moyen de pause (WCAG 2.2.2), `aria-hidden`, aucun lien, liste de mots-clés répétés : rien pour le lecteur ni pour le parcours | mesuré : `mf-scroll 40s`, 0 lien, aucun bouton ; après retrait, `book-session` (ink) touche le pied (fond `--paper`), donc aucune paire ink | fiche 2.1, lot V1 |
| Q4 | Après l'essai V3 sur `/blog/claude-pro-vs-team`, l'accent bleu est-il adopté, refusé, ou limité à certains types de page ? | **Fermée le 23/12/2026** : la direction visuelle choisie les 22 et 23/12 remplace la question (`29-` §16, `32-` section 7) | D28 demandait de « tester sur une page… puis décider » (`R1-decisions.md:38`) ; la palette entière a été choisie depuis | aucune à prendre | aucun lot L ou P ne dépend de V3 (`32-` 6.1) ; ce plan, V3 compris, sera réécrit après le choix du prototype |
| Q5 | Les LP d'e-mail à froid gardent-elles le menu et le pied du site ? | Non : en-tête réduit au logo et à un bouton vers l'ancre `#formulaire` du formulaire de clôture de la page (rang 13, emplacement `formulaire` de `src/lib/templates/landing.ts:75`), pied réduit aux liens légaux (DS15) | Une LP reçue par e-mail à froid demande une seule action, remplir son formulaire ; chaque menu est une sortie avant lui. Un bouton d'audit en en-tête serait une seconde action (vers `/audit-ia-pme`) : le bouton de l'en-tête renvoie donc à l'ancre du formulaire, ce qui garde l'action unique et la met à portée depuis le haut d'une page de 13 emplacements dont le formulaire est le dernier, quand un en-tête au seul logo laisserait le lecteur sans raccourci. La route retire déjà la rangée de masthead pour cette raison (`MastheadBar`, `src/pages/lp/[...slug].astro:6`) ; la LP est `noindex`, le maillage n'y perd rien | mesuré à 1440 : 6 menus déroulants (7 boutons, 2 liens) dans l'en-tête et 29 liens dans le pied, identiques à ceux de `/services/automatisation-make` | DS15, lot V2, fiche 2.16, lot V9 |

## Annexe A. Rejouer les captures, les mesures et le contrôle

Prérequis : le build à juger servi en local (`node scripts/serve-dist.mjs --root dist/client`, sur le port 4399 ou avec `BASE=http://localhost:<port>`), un seul navigateur à la fois, commandes lancées depuis la racine d'un worktree où `@playwright/test` est installé (ou `PW_FROM=<worktree>/package.json`). Les neuf scripts sont donnés en entier à l'annexe B ; la commande ci-dessous les extrait de ce fichier dans un dossier temporaire, hors du dépôt.

~~~sh
T=$(mktemp -d)
for f in pages mesure cibles verifie table stats fusion motion cls; do
  awk -v h='```js fichier='"$f"'.mjs' -v c='```' '$0==h{p=1;next} p&&$0==c{p=0} p' docs/state/33-refonte-visuelle.md > "$T/$f.mjs"
done
node "$T/mesure.mjs" "$T/run"                 # captures et mesures, 40 clés x 2 tailles (environ 45 min avec captures)
node "$T/mesure.mjs" "$T/run" --no-shots      # mesures seules
node "$T/cibles.mjs" "$T/run/cibles.json"     # WCAG 2.5.8 et gouttière à 390
node "$T/verifie.mjs" "$T/run/mesures.json" --cibles "$T/run/cibles.json"; echo "exit $?"
node "$T/table.mjs" "$T/run/mesures.json" "$T/run/cibles.json"   # table de la section 1.1
node "$T/stats.mjs" "$T/run/mesures.json"                         # comptes de la section 1.4
~~~

Une passe complète de la version de l'annexe B donne directement `h1InkLines`. La mesure finale de ce plan a été assemblée autrement, pour ne pas refaire une passe de 45 minutes après la correction du recouvrement : `run4` (passe complète, `mesure.mjs` identique à l'annexe B sauf le bloc du recouvrement du H1, qui comptait la boîte de l'élément et chaque fragment de ligne), puis `run5` (version de l'annexe B sur les 20 clés dont la boîte recouverte n'était pas nulle), puis la fusion :

~~~sh
node "$T/mesure.mjs" "$T/run5" --no-shots --only service-pilier,service-autonome,secteur,implantation,cas-client,guide,comparatif,outil,blog,actualite,formation,bespoke,t-blog,t-guide,t-comparatif,t-implantation,t-cas-usage,g1-make,g1-applications,g1-formation-claude
node "$T/fusion.mjs" "$T/run/mesures.json" "$T/run5/mesures.json" "$T/final/mesures.json"; echo "exit $?"   # 2 si une clé à boîte recouverte manque à la seconde passe
~~~

Contrôle d'un critère sur une page : `node "$T/verifie.mjs" "$T/run/mesures.json" --cibles "$T/run/cibles.json" --types secteur --criteres banniere`. Codes : 0 tout tient, 1 au moins un écart (tous imprimés, « ÉCART clé [critère] message »), 2 mesures illisibles ou aucune page lue.

Correspondance avec la grille de `29-` section 2 : critère 10 (GF-1) = `gf1` et `debord` ; critère 11 (CTA à 390) = `cta` et `banniere` ; critère 12 (sections, rythme, illustration) = `fonds`, `hero`, `hauteur`, plus `check-page-rhythm.mjs` et `check-hero-illustrations.mjs` du dépôt ; critère 13 (contraste, cibles, clavier) = `contraste`, `cibles`, `focus` ; critère 21 de `32-` (cible de la fiche) = la fiche entière, jugée avec le lot V, puis la note Design par le juge de style (règle J) ; règles propres à ce plan : `italique` (D32), `photo` (D31), `entete`, `gouttiere`.

### A.1 Essais de la révision v2 (11/12/2026)

Les preuves des arbitrages Q1, Q2, Q3 et Q5 et de l'essai V3 viennent d'injections dans la page servie (build e806be08, port 4399, Playwright, `fr-FR`, 1440 × 900 et 390 × 844), sans fichier du dépôt modifié. Les scripts de la première passe (`essai-v2.mjs`, `essai-v2b.mjs`, `ombre.mjs`) ont été perdus avec leur dossier de travail ; `essai-v2.mjs`, réécrit d'après le protocole ci-dessous, est conservé dans le dossier des sorties (`scripts/essai-v2.mjs`, section 0.1), hors de l'annexe B.

- **Accueil** : le `DirectCallNote` de `book-session` est cloné, reçoit la classe `dcn--lg` et est inséré après `.hero-cta-sub` ; relevés du haut du H1 et du premier bouton avant et après, des bords de la note et de la distance note-boutons ; fonds calculés de `book-session`, de `.marquee-footer` et du pied ; nom et durée de l'animation du défilant, nombre de liens et de boutons qu'il contient. Captures `v2/accueil-<d|m>-avant.png` et `v2/accueil-<d|m>-photo.png`.
- **Essai D28** : sur `/blog/claude-pro-vs-team` (`scripts/essai-d28.mjs <sortie> <chemin> <préfixe>`, la partie D28 de `essai-v2.mjs` sur une page donnée, plus l'inventaire des boutons et liens), et d'abord sur `/services/automatisation-make` (`essai-v2.mjs`), la feuille ci-dessous est ajoutée puis `data-essai-d28` posé sur `<html>` ; avant et après, comptage des éléments visibles dont `color`, `background-color`, une bordure tracée, le contour ou le soulignement calculés valent le terracotta (`--accent`, `--accent-sur-clair`, `--accent-sur-sombre`), puis des `box-shadow`, `background-image`, `text-shadow` qui le contiennent ; contraste de chaque texte en couleur d'accent contre son fond calculé (seuil 4,5, ou 3 pour 24 px et plus) ; CTA de tête au survol, puis avec `btn-accent` à la place de `btn-primary` ; anneau `:focus-visible` du premier lien d'une section ink. Les couleurs en `color(srgb …)` rendues par `color-mix` sont ramenées en RVB par un canevas de 1 px avant comparaison. Captures `v2/billet-<d|m>-avant.png`, `-apres.png`, `-apres-cta-accent.png`, et de même `v2/make-*`. Mesure de la première page, abandonnée parce que témoin de L2, V4 et V12 (lot V3) : terracotta calculé sur 82 éléments à 1440 et 59 à 390 avant, 0 après ; ombres et dégradés 36 et 113 avant, 1 après (`PricingCards.astro:156`, `--accent-rgb` non redéfini) ; textes d'accent 72 et 49 avant, dont 5 sous 4,5 (les numéros « 01 » à « 05 » de la frise, 13 px, à 3,43 sur `--paper-3`, marqueurs `aria-hidden` que `mesure.mjs` écarte du critère `contraste`), aucun après, le plus bas à 5,26 ; 10 liens de prose, 1 sous 4,5 au survol avant (4,02), 0 après ; CTA en `.btn-accent` à 7,68 ; la première passe, au script perdu, comptait 168 et 122, 138, puis 41 et 33 avec des règles de sélection non conservées, et les zéros, l'ombre restante et les contrastes se reproduisent.

~~~css
[data-essai-d28] {
  --accent: color-mix(in srgb, var(--complementary) 60%, var(--ink));
  --accent-sur-clair: color-mix(in srgb, var(--complementary) 60%, var(--ink));
  --accent-text: color-mix(in srgb, var(--complementary) 60%, var(--ink));
  --accent-sur-sombre: var(--complementary);
}
~~~

- **Chrome** : nombre de `header a[href]`, `header button` et `footer a[href]` sur `/lp/implementation-ia` et `/services/automatisation-make` à 1440.
- **Masthead** : hauteur de la rangée qui contient « Édition française » et de `.masthead-bar` à 390 sur `/services/automatisation-make`, `/secteurs/comptabilite`, `/ressources/comparatifs/n8n-vs-make` et `/tarifs`.

- **Liens** : sur la page d'essai, les liens de prose, 33 sur le billet et 10 sur `/services/automatisation-make` (`a:not([class])`, `.prose a`, `.editorial-body a`, `.case-body a`) survolés un par un (`hover({ force: true })`, 700 ms pour laisser finir la transition de couleur), couleur et fond calculés relevés avant et après la surcharge. Une première passe à 260 ms sur `main a:visible` avait rendu 0 lien en couleur d'accent au survol : la transition n'était pas finie, faux zéro écarté.

Résultats : section 5 (table des arbitrages) et lot V3. Console relevée sur l'accueil et sur les deux pages d'essai D28 aux deux tailles : 0 erreur ; non relevée sur la LP et les pages de masthead, lues sans interaction.

### A.2 Mesure du mouvement (révision motion, 11/12/2026)

`motion.mjs` ouvre chacune des 28 clés de type à 1440 × 900, deux fois : en mouvement normal, avec défilement à la molette par pas de 600 px jusqu'au bas de la page puis 1,6 s d'attente ; en `reducedMotion: 'reduce'`, sans défilement. Il relève le CLS (`layout-shift` hors saisie, cumulé) et le LCP au chargement par `PerformanceObserver` posé avant tout script, le nombre d'éléments d'apparition (classes de `scroll-reveal.ts` et de `global.css`), les sections qui en portent, les attributs `data-mag`, `data-par`, `data-rail`, `data-expand`, les décomptes de `motion-signature.ts`, les éléments d'apparition encore masqués (opacité sous 0,99) et les animations en cours. Sortie : `v3/motion.json`. Lancement : `node "$T/motion.mjs"` depuis un worktree où `@playwright/test` est installé (`PW_FROM=<worktree>/package.json`), build servi sur le port 4399.

Le pas de 600 px toutes les 40 ms sert au comptage, pas au contrôle des apparitions : il saute des `IntersectionObserver` (section 0.1) et laisse des éléments masqués en mode normal ; seul le compte en mouvement réduit, sans défilement, entre dans la table. `cls.mjs` rejoue une clé, trois passes par mode, et nomme l'élément source de chaque décalage (`entry.sources`) : `node "$T/cls.mjs" accueil 3`.

```js fichier=motion.mjs
// Inventaire du mouvement par type : reveals, effets data-*, View Transitions nommées, CLS et LCP au chargement, garde reduced-motion.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const { chromium } = createRequire(process.env.PW_FROM)('@playwright/test');
import { PAGES } from './pages.mjs';
const only = ['accueil','service-pilier','sous-service','service-autonome','secteur','implantation','cas-client','cas-usage','demonstration','guide','comparatif','outil','diagnostic','blog','actualite','landing','tarifs','contact','audit','formation','agence','auteur','legale','hub','hub-ressources','remerciement','utilitaire','bespoke'];
const SEL = '.reveal,.reveal-stagger,.reveal-fade,.reveal-slide,.reveal-snap,.reveal-mask-up,.reveal-split-letter,.reveal-curtain,.reveal-zoom-in,.reveal-blur-clip,.reveal-up,.scale-in,.blur-in,.clip-up,.draw-on-scroll';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const out = fs.existsSync('v3/motion.json') ? JSON.parse(fs.readFileSync('v3/motion.json', 'utf8')) : {};
fs.mkdirSync('v3', { recursive: true });
for (const k of only) {
  if (out[k]) continue;
  const r = {};
  for (const reduce of [false, true]) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR', reducedMotion: reduce ? 'reduce' : 'no-preference' });
    const p = await ctx.newPage();
    await p.addInitScript(() => { window.__cls = 0; window.__lcp = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); new PerformanceObserver((l) => { const e = l.getEntries().pop(); if (e) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); });
    await p.goto('http://localhost:4399' + PAGES[k], { waitUntil: 'load', timeout: 45000 });
    await p.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(500);
    const atLoad = await p.evaluate((SEL) => ({ cls: +window.__cls.toFixed(4), lcp: Math.round(window.__lcp), anims: document.getAnimations().filter(a => a.playState === 'running').length }), SEL);
    // défilement à la molette, pas de 600 px
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    if (!reduce) for (let y = 0; y < H; y += 600) { await p.mouse.wheel(0, 600); await p.waitForTimeout(40); }
    await p.waitForTimeout(reduce ? 300 : 1600);
    const s = await p.evaluate((SEL) => {
      const els = [...document.querySelectorAll(SEL)].filter(e => !e.closest('footer'));
      const cls = {}; els.forEach(e => { const c = [...e.classList].find(x => /reveal|scale-in|blur-in|clip-up|draw-on/.test(x)); cls[c] = (cls[c] || 0) + 1; });
      const sections = [...document.querySelectorAll('main > section, main > div > section, main section[class]')].filter(s => s.parentElement.closest('section') === null);
      const secAnim = sections.filter(s => s.matches(SEL) || s.querySelector(SEL)).length;
      const vtn = [...document.querySelectorAll('[data-astro-transition-scope]')].length;
      const hidden = els.filter(e => +getComputedStyle(e).opacity < 0.99).length;
      return { reveals: els.length, byClass: cls, sections: sections.length, sectionsAnimees: secAnim, mag: document.querySelectorAll('[data-mag]').length, par: document.querySelectorAll('[data-par]').length, rail: document.querySelectorAll('[data-rail]').length, expand: document.querySelectorAll('[data-expand]').length, countUp: document.querySelectorAll('.metric-callout__value, .stat-block__value, .proof-bar__value, .manifesto-act__stat-k').length, manifesto: document.querySelectorAll('.manifesto-stmt__text, .manifesto-act__text').length, vtNames: vtn, hiddenApresDefilement: hidden, runningAnims: document.getAnimations().filter(a => a.playState === 'running').length };
    }, SEL);
    r[reduce ? 'reduce' : 'normal'] = { ...atLoad, ...s };
    await ctx.close();
  }
  out[k] = r;
  fs.writeFileSync('v3/motion.json', JSON.stringify(out, null, 1));
  console.log(k, Date.now());
}
await b.close();
console.log('\nok');
```

```js fichier=cls.mjs
// Décalages de mise en page au chargement, par mode, avec l'élément qui bouge (sources de layout-shift).
// Usage : node cls.mjs <clé> [passes]  ; sortie JSON sur stdout.
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.PW_FROM)('@playwright/test');
import { PAGES } from './pages.mjs';
const k = process.argv[2] || 'accueil';
const passes = +(process.argv[3] || 3);
const b = await chromium.launch({ channel: 'chrome', headless: true });
const res = [];
for (const reduce of [true, false]) {
  for (let i = 0; i < passes; i++) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR', reducedMotion: reduce ? 'reduce' : 'no-preference' });
    const p = await ctx.newPage();
    await p.addInitScript(() => {
      window.__shifts = [];
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) {
          if (e.hadRecentInput) continue;
          window.__shifts.push({ t: Math.round(e.startTime), v: +e.value.toFixed(4), src: (e.sources || []).map((s) => {
            const n = s.node; if (!n || !n.closest) return '?';
            const sec = n.closest('section,header,footer,[class*=hero]');
            return (n.tagName || '') + '.' + String(n.className || '').split(' ').slice(0, 2).join('.') + ' < ' + (sec ? sec.tagName + '.' + String(sec.className || '').split(' ')[0] : '-');
          }) });
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await p.goto('http://localhost:4399' + PAGES[k], { waitUntil: 'load', timeout: 45000 });
    await p.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await p.waitForTimeout(1000);
    const shifts = await p.evaluate(() => window.__shifts);
    res.push({ mode: reduce ? 'reduce' : 'normal', pass: i + 1, cls: +shifts.reduce((a, s) => a + s.v, 0).toFixed(4), shifts });
    await ctx.close();
  }
}
await b.close();
console.log(JSON.stringify(res, null, 1));
```

## Annexe B. Les instruments en entier

`pages.mjs` : Liste des pages mesurées.

```js fichier=pages.mjs
// Pages mesurées par le plan 33 : une par type (32- 1.1), témoins de lots (t-), étalons G1 (g1-).
export const PAGES = {
  accueil: '/', 'service-pilier': '/services/agents-ia', 'sous-service': '/services/agent-qualification-leads',
  'service-autonome': '/services/agent-vocal-ia', secteur: '/secteurs/comptabilite', implantation: '/implantations/bordeaux',
  'cas-client': '/cas-clients/amploi', 'cas-usage': '/cas-usages/centraliser-donnees', demonstration: '/demonstrations/site-web-intelligent',
  guide: '/ressources/guides/gemini', comparatif: '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme',
  outil: '/ressources/outils/calculateur-roi-ia', diagnostic: '/ressources/diagnostics/maturite-ia',
  blog: '/blog/acces-agent-ia-identifiants-pme', actualite: '/blog/cepd-interet-legitime-ia-lignes-directrices',
  landing: '/lp/implementation-ia', tarifs: '/tarifs', contact: '/contact', audit: '/audit-ia-pme',
  formation: '/formations/agents-ia', agence: '/agence', auteur: '/equipe/simon-beros', legale: '/cgv',
  hub: '/services', 'hub-ressources': '/ressources', remerciement: '/bienvenue/contact',
  utilitaire: '/plan-du-site', bespoke: '/ressources/templates-n8n',
  // Témoins des lots de 32- §6.2 (L3, L4, L7a, L7d), quand ils diffèrent de la page mesurée pour le type
  't-blog': '/blog/agent-ia-gratuit', 't-guide': '/ressources/guides/agent-ia-definition',
  't-comparatif': '/ressources/comparatifs/n8n-vs-make', 't-outil': '/ressources/outils/grille-taches-a-automatiser',
  't-implantation': '/implantations/toulouse', 't-cas-usage': '/cas-usages/support-sav',
  // Étalons G1 (check-page-rhythm vert) : budget de hauteur
  'g1-make': '/services/automatisation-make', 'g1-n8n': '/services/automatisation-n8n',
  'g1-applications': '/services/applications-internes', 'g1-seo': '/services/seo-geo-contenu',
  'g1-support': '/services/agent-support-client', 'g1-formation-claude': '/formations/claude',
};
```

`mesure.mjs` : Captures et mesures (Playwright, Chrome).

```js fichier=mesure.mjs
// Mesures du plan 33-refonte-visuelle.md sur le build servi (http://localhost:4399).
// Usage : node mesure.mjs <dossierSortie> [--only type1,type2] [--mutate] [--mutate-encre] [--mutate-svg] [--no-shots]
// Aucun fichier écrit dans le dépôt : tout sort dans <dossierSortie>.
import { createRequire } from 'node:module';
import fs from 'node:fs';
// Playwright du dépôt : lancer depuis la racine d'un worktree où `@playwright/test` est installé (ou PW_FROM=<chemin>/package.json)
const require = createRequire(process.env.PW_FROM ?? `${process.cwd()}/package.json`);
const { chromium } = require('@playwright/test');

const BASE = process.env.BASE ?? 'http://localhost:4399';
const args = process.argv.slice(2);
const out = args[0];
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const MUTATE = args.includes('--mutate');
const MUTATE_SVG = args.includes('--mutate-svg'); // falsification du repli : un svg plein de 600 x 300 px sous le H1, pixels non lus
const MUTATE_ENCRE = args.includes('--mutate-encre'); // falsification de h1InkLines : l'illustration de hero-essay agrandie sous tout le titre
const SHOTS = !args.includes('--no-shots');
fs.mkdirSync(out, { recursive: true });

import { PAGES } from './pages.mjs';
const SIZES = { d: { width: 1440, height: 900 }, m: { width: 390, height: 844 } };

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = {};
for (const [type, path] of Object.entries(PAGES)) {
  if (only && !only.includes(type)) continue;
  for (const [k, vp] of Object.entries(SIZES)) {
    const page = await browser.newPage({ viewport: vp, locale: 'fr-FR' });
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e).slice(0, 160)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 160)); });
    const res = await page.goto(BASE + path, { waitUntil: 'networkidle' }).catch(() => null);
    if (MUTATE) {
      await page.addStyleTag({ content: 'h1{opacity:0 !important}' });
      await page.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'width:2000px;height:2000px'; document.querySelector('main')?.appendChild(d); });
    }
    if (MUTATE_SVG) await page.evaluate(() => { const h1 = document.querySelector('h1'); const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 600 300'); s.style.cssText = 'display:block;width:600px;height:300px;margin-bottom:-300px;position:relative;z-index:0'; s.innerHTML = '<rect width="600" height="300" fill="#c94f2e"/>'; h1.style.position = 'relative'; h1.style.zIndex = '1'; h1.parentElement.insertBefore(s, h1); });
    if (MUTATE_ENCRE) await page.addStyleTag({ content: '.hero-essay__illus{left:0 !important;right:0 !important;width:100% !important;object-fit:cover !important}' });
    // Déclencher les .reveal puis attendre la fin (--dur-reveal 1100 ms)
    // Exclus du compte des reveal : .eep-reveal et .eep-reveal__img (aperçu qui suit le curseur, masqué par design, eeat-panel/Component.astro:1190-1215)
    // Défilement molette réel (300 px / 120 ms) : un scrollTo rapide saute des IntersectionObserver (mesuré : 0 masqué en molette, jusqu'à 5 en scrollTo)
    { const H = await page.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 300) { await page.mouse.wheel(0, 300); await page.waitForTimeout(120); } }
    await page.waitForTimeout(800);
    await page.evaluate(async () => { for (const e of document.querySelectorAll('[class*="reveal"]')) { if (+getComputedStyle(e).opacity < 0.99) { e.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 200)); } } window.scrollTo(0, 0); });
    await page.waitForTimeout(1500);
    const m = await page.evaluate(() => {
      const main = document.querySelector('main') ?? document.body;
      const vis = (el) => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.01 && r.width > 0 && r.height > 0; };
      const rgb = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
      const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
      const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
      const blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
      const bgOf = (el) => { // fond opaque le plus proche ; null si une image de fond s'interpose
        const stack = [];
        for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.backgroundImage && cs.backgroundImage !== 'none' && !cs.backgroundImage.startsWith('linear-gradient(rgba(0, 0, 0, 0)')) return null; const c = rgb(cs.backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 0.99) break; } }
        let base = { r: 255, g: 255, b: 255, a: 1 };
        for (let i = stack.length - 1; i >= 0; i--) base = blend(stack[i], base);
        return base;
      };
      const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
      const h1 = document.querySelector('h1');
      const h1cs = h1 ? getComputedStyle(h1) : null;
      const hero = h1 ? (h1.closest('[data-section-type], section, header.hero, main > *') ?? h1.parentElement) : null;
      const heroRect = hero?.getBoundingClientRect();
      // CTA du hero : liens et boutons visibles du bloc du H1, hauteur ≥ 36, stylés en bouton
      const ctas = hero ? [...hero.querySelectorAll('a, button')].filter((a) => { if (!vis(a)) return false; const r = a.getBoundingClientRect(); const cs = getComputedStyle(a); const styled = /btn|cta|button/i.test(a.className) || (rgb(cs.backgroundColor)?.a ?? 0) > 0 || parseFloat(cs.borderTopWidth) > 0; return r.height >= 36 && styled && !a.closest('nav, [aria-label*="Fil"], .breadcrumb, .bc'); }) : [];
      const ctaInfo = ctas.slice(0, 3).map((a) => { const r = a.getBoundingClientRect(); const cs = getComputedStyle(a); return { text: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 70), bottom: Math.round(r.bottom), top: Math.round(r.top), h: Math.round(r.height), w: Math.round(r.width), opacity: cs.opacity, transform: cs.transform }; });
      const banner = document.getElementById('cookies-banner');
      const bannerTop = banner && vis(banner) ? Math.round(banner.getBoundingClientRect().top) : null;
      // Recouvrement du H1 par le média du hero
      let h1Overlap = 0, h1OverlapLines = 0;
      if (h1 && hero) {
        const range = document.createRange(); range.selectNodeContents(h1);
        const lines = [...range.getClientRects()].filter((r) => r.width > 4);
        // Boîte peinte : pour une image en object-fit contain ou scale-down, la boîte de contenu, pas celle de l'élément
        const painted = (x) => { const r = x.getBoundingClientRect(); const cs = getComputedStyle(x); if (x.tagName !== 'IMG' || !/contain|scale-down/.test(cs.objectFit) || !x.naturalWidth) return r; const k = Math.min(r.width / x.naturalWidth, r.height / x.naturalHeight, cs.objectFit === 'scale-down' ? 1 : Infinity); const w = x.naturalWidth * k, h = x.naturalHeight * k; const [px, py] = cs.objectPosition.split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : null)); const left = r.left + (r.width - w) * (px ?? 0.5), top = r.top + (r.height - h) * (py ?? 0.5); return { left, top, right: left + w, bottom: top + h, width: w, height: h }; };
        const medias = [...hero.querySelectorAll('img, svg, picture, canvas, video')].filter((x) => vis(x) && !h1.contains(x)).map(painted).filter((r) => r.width * r.height > 20000);
        // Une ligne = les fragments de même sommet (un <i> coupe une ligne en plusieurs boîtes)
        const hitTops = [];
        for (const l of lines) { let hit = 0; for (const md of medias) { const w = Math.min(l.right, md.right) - Math.max(l.left, md.left); const h = Math.min(l.bottom, md.bottom) - Math.max(l.top, md.top); if (w > 0 && h > 0) hit += w * h; } if (hit > 0) hitTops.push(l.top); h1Overlap += hit; }
        const tol = parseFloat(getComputedStyle(h1).fontSize) / 2; h1OverlapLines = hitTops.sort((p, q) => p - q).filter((t, i, a) => i === 0 || t - a[i - 1] > tol).length;
      }
      // En-tête fixe qui recouvre le haut du contenu
      const header = document.querySelector('body > header, header.site-header, header');
      const hdrBottom = header ? header.getBoundingClientRect().bottom : 0;
      const leaves = hero ? [...hero.querySelectorAll('*')].filter((e) => vis(e) && ((e.children.length === 0 && e.textContent.trim()) || /^(svg|img)$/i.test(e.tagName)) && !e.closest('svg *')) : [];
      const firstTop = leaves.length ? Math.min(...leaves.map((e) => e.getBoundingClientRect().top)) : 9999;
      const headerOverlap = Math.max(0, Math.round(hdrBottom - firstTop - (hero && hero.contains(header) ? 9999 : 0)));
      const firstLeaf = leaves.find((e) => e.getBoundingClientRect().top === firstTop);
      const headerLeaf = firstLeaf ? `${firstLeaf.tagName.toLowerCase()}.${String(firstLeaf.className?.baseVal ?? firstLeaf.className).split(' ')[0]} « ${firstLeaf.textContent.trim().slice(0, 30)} »` : null;
      // Sections et fonds
      const kidsOf = (e) => [...e.children].filter((c) => c.getBoundingClientRect().height > 40 && getComputedStyle(c).position !== 'fixed');
      const expand = (list) => { const total = list.reduce((a, c) => a + c.getBoundingClientRect().height, 0); const outl = []; for (const c of list) { const k = kidsOf(c); if (!c.hasAttribute('data-section-type') && k.length >= 2 && c.getBoundingClientRect().height > 0.6 * total && list.length <= 3) outl.push(...expand(k)); else outl.push(c); } return outl; };
      let blocks = expand(kidsOf(main));
      const seq = blocks.filter((b) => b.getBoundingClientRect().height > 40).map((b) => {
        const c = bgOf(b) ?? { r: 0, g: 0, b: 0, a: 1 }; const L = lum(c);
        const name = L < 0.05 ? 'I' : hex(c) === '#f6f1e8' ? 'P' : hex(c) === '#efe9dd' ? 'P2' : hex(c) === '#e6e0d0' ? 'P3' : hex(c);
        return { type: b.getAttribute('data-section-type') ?? b.getAttribute('data-section') ?? (b.className || b.tagName).toString().split(' ')[0], bg: name, h: Math.round(b.getBoundingClientRect().height) };
      });
      let longestRun = 0, run = 0, prev = null, inkCount = 0;
      for (const s of seq) { if (s.bg === 'I') inkCount++; run = s.bg === prev ? run + s.h : s.h; prev = s.bg; longestRun = Math.max(longestRun, run); }
      // Italique, serif, « § », flèches
      const all = [...main.querySelectorAll('*')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && vis(e) && !e.closest('[aria-hidden="true"]'));
      const italicEls = all.filter((e) => getComputedStyle(e).fontStyle === 'italic');
      const italicHeadings = italicEls.filter((e) => e.closest('h1,h2,h3')).length;
      const iTags = main.querySelectorAll('i, em').length;
      const serifHeadings = [...main.querySelectorAll('h2, h3')].filter((h) => vis(h) && /Instrument Serif/.test(getComputedStyle(h).fontFamily)).length;
      const sansHeadings = [...main.querySelectorAll('h2, h3')].filter((h) => vis(h) && !/Instrument Serif/.test(getComputedStyle(h).fontFamily)).length;
      const txt = main.innerText;
      const sect = (txt.match(/§/g) || []).length;
      const arrowLinks = [...main.querySelectorAll('a, button')].filter((a) => vis(a) && /[→↗↘➝]/.test(a.textContent)).length;
      const marquee = document.querySelectorAll('.marquee-footer, [class*="marquee"]').length;
      const mastheadChrome = /ÉDITION FRANÇAISE|Édition française/i.test(document.body.innerText);
      // Contraste AA (texte direct, fond calculé ; fond sous image = indéterminé)
      const fails = []; let undetermined = 0, checked = 0;
      for (const e of all) {
        const cs = getComputedStyle(e); const fg = rgb(cs.color); if (!fg) continue; const bg = bgOf(e); if (!bg) { undetermined++; continue; }
        checked++; const c = fg.a < 1 ? blend(fg, bg) : fg; const r = ratio(c, bg); const size = parseFloat(cs.fontSize); const bold = +cs.fontWeight >= 700;
        const large = size >= 24 || (size >= 18.66 && bold); const need = large ? 3 : 4.5;
        if (r < need) fails.push({ t: e.textContent.trim().slice(0, 40), fg: hex(c), bg: hex(bg), r: +r.toFixed(2), size });
      }
      // Débordement dans les cadres (overflow auto/hidden/scroll)
      const frames = [...document.querySelectorAll('main *')].filter((e) => { const cs = getComputedStyle(e); return /auto|scroll|hidden/.test(cs.overflowX) && e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 0 && vis(e); });
      const frameInfo = frames.slice(0, 4).map((e) => ({ el: e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0], over: e.scrollWidth - e.clientWidth, ox: getComputedStyle(e).overflowX }));
      const scrollFrames = frames.filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowX)).length;
      // Cibles tactiles (hors liens en ligne dans un paragraphe)
      const smallTargets = [...document.querySelectorAll('main a, main button, main summary, main input, main select, header a, header button')].filter((a) => { if (!vis(a)) return false; const cs = getComputedStyle(a); if (cs.display === 'inline' && a.closest('p, li, td, figcaption')) return false; const r = a.getBoundingClientRect(); return r.height < 44 || r.width < 44; });
      const tiny = smallTargets.filter((a) => { const r = a.getBoundingClientRect(); return r.height < 24 || r.width < 24; }).length;
      const smallInfo = smallTargets.slice(0, 4).map((a) => { const r = a.getBoundingClientRect(); return `${a.tagName.toLowerCase()} « ${a.textContent.trim().slice(0, 24)} » ${Math.round(r.width)}x${Math.round(r.height)}`; });
      // Photo de Simon (D31)
      const photo = [...document.querySelectorAll('main img')].find((i) => /images\/simon\//.test(i.currentSrc || i.src) && vis(i));
      let photoToCta = null;
      if (photo && ctas[0]) { const p = photo.getBoundingClientRect(), c = ctas[0].getBoundingClientRect(); photoToCta = Math.round(Math.max(0, Math.max(p.top - c.bottom, c.top - p.bottom))); }
      const reveal = [...document.querySelectorAll('.reveal, [class*="reveal"]')].filter((e) => !e.closest('footer') && !e.classList.contains('is-visible') && !/\beep-reveal/.test(String(e.className)));
      const hidden = reveal.filter((e) => +getComputedStyle(e).opacity < 0.99).length;
      return {
        h1: h1?.textContent.trim().replace(/\s+/g, ' ').slice(0, 90), h1Size: h1cs?.fontSize, h1Family: h1cs?.fontFamily.split(',')[0], h1Opacity: h1cs?.opacity, h1Transform: h1cs?.transform,
        h1Lines: h1 ? Math.round(h1.getBoundingClientRect().height / parseFloat(h1cs.lineHeight || h1cs.fontSize)) : null,
        heroType: hero?.getAttribute('data-section-type') ?? (hero?.className || '').toString().split(' ')[0], heroBottom: heroRect ? Math.round(heroRect.bottom) : null,
        ctas: ctaInfo, bannerTop, h1Overlap: Math.round(h1Overlap), h1OverlapLines, headerOverlap, headerLeaf, switchBottom: (() => { const sw = [...document.querySelectorAll('main [data-switch]')].filter(vis); return sw.length ? Math.round(Math.max(...sw.map((e) => e.getBoundingClientRect().bottom))) : null; })(),
        height: document.documentElement.scrollHeight, scrollW: document.documentElement.scrollWidth, vw: window.innerWidth,
        sections: seq.length, seq: seq.map((s) => `${s.type}:${s.bg}`).join(' '), inkCount, longestRun,
        italicEls: italicEls.length, italicHeadings, iTags, serifHeadings, sansHeadings, sect, arrowLinks, marquee, mastheadChrome,
        contrastChecked: checked, contrastFails: fails.length, contrastWorst: fails.sort((a, b) => a.r - b.r).slice(0, 4), contrastUndetermined: undetermined,
        frames: frames.length, scrollFrames, frameInfo, smallTargets: smallTargets.length, tinyTargets: tiny, smallInfo,
        photo: !!photo, photoToCta, revealTotal: reveal.length, revealHidden: hidden, revealHiddenCls: reveal.filter((e) => +getComputedStyle(e).opacity < 0.99).slice(0, 3).map((e) => String(e.className).slice(0, 60)),
      };
    });
    report[`${type}-${k}`] = { path, status: res?.status(), errors, ...m };
    // Lignes du H1 posées sur l'encre du média : pixels de l'image sous chaque ligne qui s'écartent du fond de la page (distance RVB > 40) sur plus de 5 % de l'aire recouverte. Le fond crème d'un dessin en multiply ne compte pas.
    // Média dont les pixels ne se lisent pas (svg, canvas, video, image non décodée ou canevas contaminé) : ses lignes comptent d'après sa boîte, jamais 0 par défaut ; h1InkUnread dit combien.
    Object.assign(report[`${type}-${k}`], await page.evaluate(async () => {
      const h1 = document.querySelector('h1'); if (!h1) return { h1InkLines: null, h1InkUnread: 0 };
      const hero = h1.closest('[data-section-type], section, header.hero, main > *') ?? h1.parentElement;
      const range = document.createRange(); range.selectNodeContents(h1);
      const lines = [...range.getClientRects()].filter((r) => r.width > 4);
      const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor.match(/[\d.]+/g)?.map(Number); if (c && (c.length < 4 || c[3] > 0.5)) return c; } return [255, 255, 255]; };
      const bg = bgOf(h1);
      const tops = []; let unread = 0;
      const byBox = (r) => { let hit = false; for (const l of lines) { if (Math.min(l.right, r.right) - Math.max(l.left, r.left) > 0 && Math.min(l.bottom, r.bottom) - Math.max(l.top, r.top) > 0) { tops.push(l.top); hit = true; } } if (hit) unread++; };
      for (const img of hero.querySelectorAll('img, svg, canvas, video')) {
        if (img.parentElement?.closest('svg') || h1.contains(img)) continue;
        const cs = getComputedStyle(img); const r = img.getBoundingClientRect();
        if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.01 || r.width * r.height < 20000) continue;
        if (img.tagName !== 'IMG') { byBox(r); continue; }
        if (!img.complete) await img.decode().catch(() => {});
        const nw = img.naturalWidth, nh = img.naturalHeight; if (!nw) { byBox(r); continue; }
        const fit = cs.objectFit; let k, w, h;
        if (fit === 'cover') { k = Math.max(r.width / nw, r.height / nh); } else if (/contain|scale-down/.test(fit)) { k = Math.min(r.width / nw, r.height / nh, fit === 'scale-down' ? 1 : Infinity); } else { k = null; }
        w = k ? nw * k : r.width; h = k ? nh * k : r.height;
        const [px, py] = cs.objectPosition.split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));
        const ox = r.left + (r.width - w) * px, oy = r.top + (r.height - h) * py;
        const cv = document.createElement('canvas'); cv.width = nw; cv.height = nh; const cx = cv.getContext('2d');
        let px8; try { cx.drawImage(img, 0, 0); px8 = cx.getImageData(0, 0, nw, nh).data; } catch { byBox({ left: Math.max(ox, r.left), top: Math.max(oy, r.top), right: Math.min(ox + w, r.right), bottom: Math.min(oy + h, r.bottom) }); continue; }
        for (const l of lines) {
          const x0 = Math.max(l.left, r.left, ox), x1 = Math.min(l.right, r.right, ox + w), y0 = Math.max(l.top, r.top, oy), y1 = Math.min(l.bottom, r.bottom, oy + h);
          if (x1 - x0 < 2 || y1 - y0 < 2) continue;
          let n = 0, ink = 0;
          for (let y = y0; y < y1; y += 4) for (let x = x0; x < x1; x += 4) { const i = (Math.min(nh - 1, Math.floor((y - oy) / h * nh)) * nw + Math.min(nw - 1, Math.floor((x - ox) / w * nw))) * 4; n++; if (px8[i + 3] > 128 && Math.hypot(px8[i] - bg[0], px8[i + 1] - bg[1], px8[i + 2] - bg[2]) > 40) ink++; }
          if (n && ink / n > 0.05) tops.push(l.top);
        }
      }
      const tol = parseFloat(getComputedStyle(h1).fontSize) / 2;
      return { h1InkLines: tops.sort((p, q) => p - q).filter((t, i, a) => i === 0 || t - a[i - 1] > tol).length, h1InkUnread: unread };
    }));
    if (SHOTS) {
      await page.screenshot({ path: `${out}/${type}-${k}-fold.png` });
      if (k === 'd') {
        const H = m.height; const parts = Math.ceil(H / 15000);
        for (let i = 0; i < parts; i++) {
          await page.screenshot({ path: `${out}/${type}-d-full-${i}.jpg`, type: 'jpeg', quality: 45, fullPage: true, clip: { x: 0, y: i * 15000, width: 1440, height: Math.min(15000, H - i * 15000) } });
        }
      }
    }
    // WCAG 2.4.7, après les captures (la tabulation ouvre le méga-menu et laisserait un anneau sur la capture) : les 12 premiers arrêts de tabulation ont-ils un indicateur de focus visible (outline ou box-shadow) ?
    const focus = [];
    await page.evaluate(() => { window.scrollTo(0, 0); document.activeElement?.blur(); });
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      focus.push(await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const cs = getComputedStyle(e); const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none'); return ring ? null : `${e.tagName.toLowerCase()} « ${e.textContent.trim().slice(0, 24)} »`; }));
    }
    const focusMissing = focus.filter(Boolean);
    report[`${type}-${k}`].focusMissing = focusMissing;
    await page.close();
  }
}
fs.writeFileSync(`${out}/mesures.json`, JSON.stringify(report, null, 2));
await browser.close();
console.log('ok', Object.keys(report).length);
```

`cibles.mjs` : WCAG 2.5.8 avec exception d'espacement, gouttière à 390.

```js fichier=cibles.mjs
// WCAG 2.5.8 (AA, WCAG 2.2) à 390 × 844 : cible < 24 px qui échoue aussi l'exception d'espacement
// (cercle de 24 px centré sur la cible qui touche une autre cible ou le cercle d'une autre petite cible),
// hors liens en ligne d'un texte. Relève aussi le bord gauche du H1 (gouttière, DS8).
// Usage : node cibles.mjs <sortie.json> [--only t1,t2]
import { createRequire } from 'node:module';
import fs from 'node:fs';
// Playwright du dépôt : lancer depuis la racine d'un worktree où `@playwright/test` est installé (ou PW_FROM=<chemin>/package.json)
const require = createRequire(process.env.PW_FROM ?? `${process.cwd()}/package.json`);
const { chromium } = require('@playwright/test');
const { PAGES } = await import('./pages.mjs');
const a = process.argv.slice(2);
const only = a.includes('--only') ? a[a.indexOf('--only') + 1].split(',') : null;
const b = await chromium.launch({ channel: 'chrome', headless: true });
const page = await b.newPage({ viewport: { width: 390, height: 844 }, locale: 'fr-FR' });
const out = {};
for (const [t, p] of Object.entries(PAGES)) {
  if (only && !only.includes(t)) continue;
  await page.goto((process.env.BASE ?? 'http://localhost:4399') + p, { waitUntil: 'networkidle' });
  out[t + '-m'] = await page.evaluate(() => {
    const vis = (e) => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0 && !e.closest('[aria-hidden="true"], [hidden], [inert]'); };
    const all = [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary, [role="button"], [role="tab"]')].filter(vis)
      .filter((e) => !(getComputedStyle(e).display === 'inline' && e.closest('p, li, td, figcaption, blockquote')));
    const R = all.map((e) => { const r = e.getBoundingClientRect(); return { e, l: r.left, t: r.top + scrollY, r: r.right, b: r.bottom + scrollY, cx: (r.left + r.right) / 2, cy: (r.top + r.bottom) / 2 + scrollY, small: r.width < 24 || r.height < 24 }; });
    const hitRect = (c, o) => { const x = Math.max(o.l, Math.min(c.cx, o.r)), y = Math.max(o.t, Math.min(c.cy, o.b)); return (x - c.cx) ** 2 + (y - c.cy) ** 2 < 144; };
    const fails = R.filter((c) => c.small && R.some((o) => o !== c && !o.e.contains(c.e) && !c.e.contains(o.e) && (hitRect(c, o) || (o.small && (o.cx - c.cx) ** 2 + (o.cy - c.cy) ** 2 < 576))));
    const h1 = document.querySelector('h1');
    return { fail2588: fails.length, failInfo: fails.slice(0, 4).map((c) => `${c.e.tagName.toLowerCase()} « ${c.e.textContent.trim().slice(0, 24)} » ${Math.round(c.r - c.l)}x${Math.round(c.b - c.t)}`), candidats: R.filter((c) => c.small).length, h1Left: h1 ? Math.round(h1.getBoundingClientRect().left) : null };
  });
}
await b.close();
fs.writeFileSync(a[0], JSON.stringify(out, null, 1));
console.log('ok', Object.keys(out).length);
```

`verifie.mjs` : Contrôle des critères, codes 0, 1, 2.

```js fichier=verifie.mjs
// Contrôle des critères du plan 33 sur un mesures.json produit par mesure.mjs.
// Usage : node verifie.mjs <mesures.json> [--cibles cibles.json] [--types t1,t2] [--criteres gf1,debord,cta,banniere,hero,fonds,contraste,italique,entete,cibles,gouttiere,focus,photo,hauteur]
// Sans --cibles, le critère « cibles » lit les candidats < 24 px de mesure.mjs (sans exception d'espacement) ; avec, l'échec 2.5.8 de cibles.mjs.
// Sortie : 0 si tout passe, 1 au moindre écart (tous imprimés), 2 si fichier illisible ou vide.
import fs from 'node:fs';
const a = process.argv.slice(2);
let data;
try { data = JSON.parse(fs.readFileSync(a[0], 'utf8')); } catch { console.error('mesures illisibles'); process.exit(2); }
const pick = (f) => (a.includes(f) ? a[a.indexOf(f) + 1].split(',') : null);
const types = pick('--types');
const cib = a.includes('--cibles') ? JSON.parse(fs.readFileSync(a[a.indexOf('--cibles') + 1], 'utf8')) : null;
// DS8 : gouttière mobile commune (bord gauche du H1 à 390), celle des étalons G1
const GOUTTIERE = 16;
const crit = pick('--criteres') ?? ['gf1', 'debord', 'cta', 'banniere', 'hero', 'fonds', 'contraste', 'italique', 'entete', 'cibles', 'gouttiere', 'focus', 'photo', 'hauteur'];
// 32- 1.1 : CTA de tête AUCUN
const SANS_CTA = new Set(['legale', 'utilitaire']);
// Conversion de tête hors du bloc du H1 : onglets de ContactConversion.astro:33 (switchBottom)
const CTA_ONGLETS = new Set(['contact']);
// R5 (section 1.6) : photo et prénom de Simon près du CTA de tête AUDIT ou CONTACT d'un hero commercial (D31, S95).
// L'accueil y entre par l'arbitrage Q1 (section 5) : note de D31 sous les boutons du hero.
const PHOTO = new Set(['accueil', 'service-pilier', 'sous-service', 'service-autonome', 'formation', 'secteur', 'implantation', 't-implantation', 'audit', 'landing', 'tarifs', 'contact', 'agence']);
// R2 (section 1.6) : pages commerciales (considération et décision) et pages de lecture
const COMMERCIAL = new Set(['accueil', 'service-pilier', 'sous-service', 'service-autonome', 'formation', 'secteur', 'implantation', 't-implantation', 'cas-client', 'cas-usage', 't-cas-usage', 'demonstration', 'landing', 'audit', 'agence']);
const LECTURE = new Set(['guide', 't-guide', 'comparatif', 't-comparatif', 'blog', 't-blog', 'actualite', 'outil', 't-outil', 'bespoke', 'hub-ressources']);
// Budgets de hauteur à 390 (section 1.3) : max des 6 étalons G1 = 15 286 -> 16 000 ; secteur 15 286 x 14/12 -> 18 000 ; hub ressources dérivé en 2.24
const BUDGET_M = { 'service-pilier': 16000, 'sous-service': 16000, 'service-autonome': 16000, formation: 16000, secteur: 18000, 'hub-ressources': 26000 };
// R3 : H1 de page au token --text-h1 = clamp(34px, 5.5vw, 80px) -> 79.2 px à 1440, 34 px à 390
const H1 = { d: 79.2, m: 34 };
const neutral = (t) => !t || t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)';
const fails = [];
let n = 0;
for (const [key, m] of Object.entries(data)) {
  const [type, size] = [key.slice(0, key.lastIndexOf('-')), key.slice(key.lastIndexOf('-') + 1)];
  if (types && !types.includes(type)) continue;
  n++;
  const f = (c, msg) => { if (crit.includes(c)) fails.push(`${key} [${c}] ${msg}`); };
  if (m.status !== 200) f('gf1', `statut ${m.status}`);
  if (m.h1Opacity === '0' || !neutral(m.h1Transform)) f('gf1', `H1 opacity ${m.h1Opacity} transform ${m.h1Transform}`);
  for (const c of m.ctas ?? []) if (c.opacity === '0') f('gf1', `CTA invisible « ${c.text} »`);
  if (m.revealHidden > 0) f('gf1', `${m.revealHidden} .reveal restés masqués (${(m.revealHiddenCls ?? []).join(' ; ')})`);
  if ((m.errors ?? []).length) f('gf1', `${m.errors.length} erreur(s) console : ${m.errors[0]}`);
  if (m.scrollW > m.vw) f('debord', `débordement horizontal ${m.scrollW - m.vw} px`);
  // Bas du CTA de tête : seuil du viewport à 390 (844), haut du bandeau cookies aux deux tailles
  const bottoms = CTA_ONGLETS.has(type) ? (m.switchBottom ? [{ text: 'onglets', bottom: m.switchBottom }] : []) : (m.ctas ?? []);
  if (!SANS_CTA.has(type)) {
    if (size === 'm' && !bottoms.length) f('cta', 'aucun CTA de tête');
    if (size === 'm') for (const c of bottoms) if (c.bottom > 844) f('cta', `bas du CTA « ${c.text} » à ${c.bottom} > 844`);
    if (m.bannerTop) for (const c of bottoms) if (c.bottom > m.bannerTop) f('banniere', `CTA « ${c.text} » (bas ${c.bottom}) sous le bandeau cookies (haut ${m.bannerTop})`);
  }
  // R3 : taille du H1 au token, 3 lignes au plus (à 1440 seulement pour les pages de lecture, dont le H1 porte la requête), 1 ligne recouverte au plus
  if (m.h1Size && Math.abs(parseFloat(m.h1Size) - H1[size]) > 0.5) f('hero', `H1 à ${m.h1Size}, token --text-h1 = ${H1[size]} px`);
  if (m.h1Lines > 3 && !(size === 'm' && LECTURE.has(type))) f('hero', `H1 sur ${m.h1Lines} lignes`);
  // Lignes posées sur l'encre du média (h1InkLines, où un média aux pixels illisibles compte par sa boîte) ; repli sur h1OverlapLines pour une mesure antérieure sans ce champ
  { const n = m.h1InkLines ?? m.h1OverlapLines; if (n > 1) f('hero', `${n} lignes du H1 sur l'encre d'un média`); }
  // R2 : fonds par rôle (mesurés à 1440)
  if (size === 'd' && COMMERCIAL.has(type)) {
    if (m.longestRun > 2200) f('fonds', `plus long fond uni ${m.longestRun} px > 2 200`);
    if (m.inkCount < 2) f('fonds', `${m.inkCount} bloc(s) ink, 2 attendus (climax et clôture)`);
  }
  if (size === 'd' && LECTURE.has(type) && m.inkCount < 1) f('fonds', 'aucun bloc ink (lead magnet attendu en ink)');
  if (size === 'd' && /:I [^ ]+:I\b/.test(m.seq ?? '')) f('fonds', 'deux blocs ink adjacents');
  if (m.contrastFails > 0) f('contraste', `${m.contrastFails} texte(s) sous AA, pire ${JSON.stringify(m.contrastWorst?.[0])}`);
  if (m.italicHeadings > 0 || m.italicEls > 6) f('italique', `${m.italicEls} élément(s) en italique dont ${m.italicHeadings} dans un titre`);
  if (m.sect > 0) f('italique', `${m.sect} « § » visibles`);
  if (m.headerOverlap > 0) f('entete', `en-tête sur le contenu : ${m.headerOverlap} px (${m.headerLeaf})`);
  const c = cib?.[key];
  if (c) { if (c.fail2588 > 0) f('cibles', `${c.fail2588} cible(s) < 24 px sans l'espacement de 2.5.8 : ${c.failInfo.join(' ; ')}`); if (c.h1Left !== null && c.h1Left !== GOUTTIERE) f('gouttiere', `H1 à ${c.h1Left} px du bord, gouttière ${GOUTTIERE}`); }
  else if (size === 'm' && m.tinyTargets > 0) f('cibles', `${m.tinyTargets} candidat(s) < 24 px ; premières cibles < 44 px : ${(m.smallInfo ?? []).slice(0, 4).join(" ; ")}`);
  if ((m.focusMissing ?? []).length) f('focus', `${m.focusMissing.length} arrêt(s) de tabulation sans indicateur : ${m.focusMissing[0]}`);
  if (PHOTO.has(type) && (!m.photo || (m.photoToCta ?? 999) > 160)) f('photo', `photo de Simon ${m.photo ? `à ${m.photoToCta} px du CTA` : 'absente'}`);
  if (size === 'm' && BUDGET_M[type] && m.height > BUDGET_M[type]) f('hauteur', `hauteur ${m.height} > budget ${BUDGET_M[type]}`);
}
if (!n) { console.error('aucune page lue'); process.exit(2); }
for (const l of fails) console.log('ÉCART ' + l);
console.log(`${n} mesure(s), ${fails.length} écart(s)`);
process.exit(fails.length ? 1 : 0);
```

`table.mjs` : Table de la section 1.1.

```js fichier=table.mjs
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const cib = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const types = [...new Set(Object.keys(d).map((k) => k.slice(0, k.lastIndexOf('-'))))];
const nb = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
console.log('| Clé | Page mesurée | Hauteur 1440 / 390 | Bas des CTA de tête à 390 | H1 1440 / 390 (lignes à 390) | Lignes du H1 sur le média, encre / boîte (1440) | Blocs ink | Plus long fond uni 1440 | Italique : éléments / titres | Textes sous AA (2 tailles) | Échecs 2.5.8 / candidats < 24 px (390) | Bord gauche du H1 (390) | Photo de Simon, écart au CTA (390) | En-tête sur le contenu (390) |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const t of types) {
  const D = d[t + '-d'], M = d[t + '-m'], C = cib[t + '-m'] ?? {}; if (!D || !M) continue;
  const cta = t === 'contact' ? `onglets ${M.switchBottom}` : (M.ctas ?? []).map((c) => c.bottom).join(' / ') || 'aucun';
  console.log(`| ${t} | \`${D.path}\` | ${nb(D.height)} / ${nb(M.height)} | ${cta} | ${String(parseFloat(D.h1Size)).replace('.', ',')} / ${String(parseFloat(M.h1Size)).replace('.', ',')} px (${M.h1Lines}) | ${D.h1InkLines ?? 'nd'} / ${D.h1OverlapLines} | ${D.inkCount} | ${nb(D.longestRun)} | ${D.italicEls} / ${D.italicHeadings} | ${D.contrastFails + M.contrastFails} | ${C.fail2588} / ${C.candidats} | ${C.h1Left} px | ${M.photo ? M.photoToCta + ' px' : 'absente'} | ${M.headerOverlap} |`);
}
```

`stats.mjs` : Comptes de la section 1.4.

```js fichier=stats.mjs
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const E = Object.entries(d);
const keys = (f) => E.filter(([k, m]) => f(k, m)).map(([k]) => k);
const show = (lbl, arr) => console.log(lbl, arr.length, arr.join(' '));
show('H1 hors token', keys((k, m) => Math.abs(parseFloat(m.h1Size) - (k.endsWith('-d') ? 79.2 : 34)) > 0.5));
show('H1 tailles d', [...new Set(E.filter(([k]) => k.endsWith('-d')).map(([, m]) => m.h1Size))]);
show('H1 tailles m', [...new Set(E.filter(([k]) => k.endsWith('-m')).map(([, m]) => m.h1Size))]);
show('H1 > 3 lignes', keys((k, m) => m.h1Lines > 3));
show('recouvrement > 1 ligne (encre)', keys((k, m) => (m.h1InkLines ?? m.h1OverlapLines) > 1));
show('recouvrement > 1 ligne (boîte)', keys((k, m) => m.h1OverlapLines > 1));
show('titre italique', keys((k, m) => m.italicHeadings > 0));
show('CTA sous bandeau', keys((k, m) => (m.ctas ?? []).some((c) => m.bannerTop && c.bottom > m.bannerTop)));
show('aucun CTA', keys((k, m) => !(m.ctas ?? []).length));
show('contraste', keys((k, m) => m.contrastFails > 0));
show('tiny m', keys((k, m) => k.endsWith('-m') && m.tinyTargets > 0));
show('focus manquant', keys((k, m) => (m.focusMissing ?? []).length));
show('reveal masqués', keys((k, m) => m.revealHidden > 0));
show('entete', keys((k, m) => m.headerOverlap > 0));
show('debord', keys((k, m) => m.scrollW > m.vw));
show('erreurs', keys((k, m) => (m.errors ?? []).length));
show('ink<2 d', keys((k, m) => k.endsWith('-d') && m.inkCount < 2));
show('run>2200 d', keys((k, m) => k.endsWith('-d') && m.longestRun > 2200));
show('photo', keys((k, m) => m.photo));
show('mastheadChrome d', keys((k, m) => k.endsWith('-d') && m.mastheadChrome));
for (const k of ['accueil-d', 'g1-make-d', 'remerciement-m', 'utilitaire-m', 'contact-m']) console.log(k, 'headerLeaf', d[k]?.headerLeaf, d[k]?.headerOverlap, 'switch', d[k]?.switchBottom, 'focus', JSON.stringify(d[k]?.focusMissing));
```

`fusion.mjs` : Assemble la mesure finale (annexe A).

```js fichier=fusion.mjs
// Usage : node fusion.mjs <passe complète.json> <passe recouvrement.json> <sortie.json>
// Prend toute la passe complète, puis les seuls champs de recouvrement du H1 (h1Overlap, h1OverlapLines, h1InkLines, h1InkUnread)
// de la passe faite avec l'instrument corrigé. Une clé absente de la seconde passe avait une boîte recouverte nulle :
// l'encre est contenue dans la boîte peinte, elle-même contenue dans la boîte, donc h1InkLines = 0.
import fs from 'node:fs';
const [a, b, out] = process.argv.slice(2);
const A = JSON.parse(fs.readFileSync(a, 'utf8')), B = JSON.parse(fs.readFileSync(b, 'utf8'));
for (const [k, m] of Object.entries(A)) {
  if (B[k]) { for (const f of ['h1Overlap', 'h1OverlapLines', 'h1InkLines', 'h1InkUnread']) m[f] = B[k][f]; }
  else if (m.h1OverlapLines === 0) { m.h1InkLines = 0; m.h1InkUnread = 0; }
  else { console.error(`clé ${k} : boîte recouverte non nulle et absente de la passe corrigée`); process.exit(2); }
}
fs.writeFileSync(out, JSON.stringify(A, null, 1));
console.log(`${Object.keys(A).length} mesures fusionnées dans ${out}`);
```

## Annexe C. Falsifications jouées le 11 décembre 2026

Toutes jouées sur `final/mesures.json` et `final/cibles.json` avec les scripts extraits de ce fichier (commande de l'annexe A, `cmp` identique aux originaux pour les neuf, avec `captures-refonte/scripts/`), build e806be08 servi en local. Codes de sortie relevés un par un (pas à travers un tube). Les mêmes falsifications jouées plus tôt sur `run3` (instrument d'avant la correction du recouvrement) donnaient les mêmes codes, avec 169 écarts au lieu de 165.

**1. Le contrôle complet sur le build actuel** : `verifie.mjs final/mesures.json --cibles final/cibles.json` : exit 1, « 80 mesure(s), 161 écart(s) ». Répartition : `hero` 61, `italique` 24, `photo` 22 (dont `accueil-d` à 8 821 px et `accueil-m` à 11 980 px, entrés par l'arbitrage Q1), `fonds` 15, `banniere` 10, `gouttiere` 10, `cta` 5, `hauteur` 5, `contraste` 4, `entete` 2, `focus` 2, `cibles` 1, `gf1` 0, `debord` 0.

**2. Mutation sur une page saine (critères `gf1` et `debord`).**

| Étape | Commande | Exit | Sortie |
| --- | --- | --- | --- |
| page saine | `verifie.mjs final/mesures.json --types g1-make --criteres gf1,debord` | 0 | « 2 mesure(s), 0 écart(s) » |
| mesure mutée | `mesure.mjs mut --only g1-make --mutate --no-shots` (injecte `h1{opacity:0 !important}` et un bloc de 2 000 × 2 000 px dans `main`) | 0 | « ok 2 » |
| contrôle de la mutation | `verifie.mjs mut/mesures.json --types g1-make --criteres gf1,debord` | 1 | « g1-make-d [gf1] H1 opacity 0 », « g1-make-d [debord] débordement horizontal 560 px », « g1-make-m [gf1] H1 opacity 0 », « g1-make-m [debord] débordement horizontal 1610 px » : les écarts imprimés sont ceux injectés (2 000 − 1 440 = 560, 2 000 − 390 = 1 610) |
| fichier absent | `verifie.mjs /nonexistant.json` | 2 | « mesures illisibles » |

**3. Chaque autre critère, dans les deux sens** (`--types <page> --criteres <critère>`, avec `--cibles final/cibles.json`) : une page rouge du build actuel, une page verte.

| Critère | Page rouge | Exit | Écart imprimé | Page verte | Exit |
| --- | --- | --- | --- | --- | --- |
| `cta` | remerciement | 1 | « aucun CTA de tête » | g1-make | 0 |
| `banniere` | secteur | 1 | CTA « Réserver l'audit gratuit → » (bas 865) sous le bandeau (haut 833) | g1-make | 0 |
| `hero` | comparatif | 1 | « H1 sur 4 lignes », « 3 lignes du H1 sur l'encre d'un média » | sous-service | 0 |
| `fonds` | cas-client | 1 | « plus long fond uni 8349 px > 2 200 » | accueil | 0 |
| `contraste` | secteur | 1 | « Formulation de la source », #67615D sur #DDD7C8, 4,26 | g1-make | 0 |
| `italique` | tarifs | 1 | « 2 élément(s) en italique dont 2 dans un titre » | g1-make | 0 |
| `entete` | remerciement | 1 | « en-tête sur le contenu : 15 px (svg) » | g1-make | 0 |
| `cibles` | legale | 1 | « 1 cible(s) < 24 px sans l'espacement de 2.5.8 : a « 06 Article 6. Retard de » 294x20 » | g1-make | 0 |
| `gouttiere` | blog | 1 | « H1 à 48 px du bord, gouttière 16 » | g1-make | 0 |
| `focus` | outil | 1 | « 5 arrêt(s) de tabulation sans indicateur : input » | g1-make | 0 |
| `photo` | audit | 1 | « photo de Simon absente » | implantation | 0 |
| `hauteur` | service-pilier | 1 | « hauteur 30202 > budget 16000 » | formation | 0 |

**3 bis. La mesure d'encre, dans les deux sens, sur une même page.** `/blog/acces-agent-ia-identifiants-pme` à 1440 : 2 lignes dans la boîte de l'image, 0 sur l'encre ; `verifie.mjs final/mesures.json --types blog --criteres hero` n'imprime aucun écart d'encre (ses écarts viennent du H1 de 5 lignes à 390). Mutation : `mesure.mjs mut-encre --only blog --mutate-encre` (exit 0, « ok 2 ») agrandit l'illustration sous tout le titre (`.hero-essay__illus` en pleine largeur et `object-fit: cover`) ; `verifie.mjs mut-encre/mesures.json --types blog --criteres hero` : exit 1, « blog-d [hero] 2 lignes du H1 sur l'encre d'un média ». Capture `mut-encre/blog-d-fold.png` relue : les lignes « IA : identifiants, droits et ce » et « qu'il ne doit jamais toucher » passent sur le vase, la première ne fait qu'en effleurer le col (sous le seuil de 5 %).

**3 ter. Le repli des médias illisibles, avant et après sa correction.** Mutation `--mutate-svg` : un `<svg>` plein de 600 × 300 px glissé sous le H1 de `/services/agent-qualification-leads` (critère `hero` vert sur le build). Instrument d'avant la correction (svg sauté) : `mesure.mjs mut-svg-avant --only sous-service --mutate-svg` exit 0, encre 0 et boîte 2 aux deux tailles, `verifie.mjs mut-svg-avant/mesures.json --types sous-service --criteres hero` exit 0, « 0 écart(s) » : le faux vert. Instrument de l'annexe B : `mesure.mjs mut-svg-apres --only sous-service --mutate-svg` exit 0, encre 2 et `h1InkUnread` 1 aux deux tailles, `verifie.mjs` exit 1, « sous-service-d [hero] 2 lignes du H1 sur l'encre d'un média » et la même ligne à 390. Sur le build réel, `h1InkUnread` vaut 0 pour les 40 mesures de `run5` : aucun média de hero n'échappe à la lecture des pixels.

**3 quater. Le critère `photo` de l'accueil, après l'arbitrage Q1.** `verifie.mjs final/mesures.json --cibles final/cibles.json --types accueil --criteres photo` : exit 1, « accueil-d [photo] photo de Simon à 8821 px du CTA », « accueil-m [photo] photo de Simon à 11980 px du CTA ». Copie de `final/mesures.json` où `photoToCta` de l'accueil prend les distances mesurées dans l'essai de Q1 (63 et 83 px, `final/mesures-accueil-photo-essai.json`) : exit 0, « 2 mesure(s), 0 écart(s) ». Le contrôle complet passe de 165 à 167 écarts ; la différence entre les deux verdicts tient en ces deux lignes (`diff` des lignes `ÉCART`).

**4. Instrument contre lui-même.** Cinq défauts de l'instrument trouvés en jouant les rouges ou en relisant les captures, corrigés dans `mesure.mjs` avant la mesure finale et rejoués : (a) défilement par `scrollTo` rapide, jusqu'à 6 reveal « masqués » par page, 0 à la molette sur les trois pages rejouées ; (b) aperçu au survol `.eep-reveal` compté comme reveal ; (c) grille décorative du hero de l'accueil (`div.signature-grid`, sans texte) comptée sous l'en-tête (79 px, 0 après correction) ; (d) recouvrement du H1 compté sur la boîte de l'image et par fragment de ligne (piège 0.2) : 15 clés à plus d'une ligne, 11 sur l'encre ; la première version de la correction sautait les médias illisibles (3 ter) ; (e) captures `run3` prises après la tabulation, menu ouvert : test de focus déplacé après les captures (`run4`). Le critère `cibles` sans `--cibles` compte des candidats sans l'exception d'espacement : 38 mesures sur 40 à 390 en auraient été rouges, contre 1 avec `cibles.mjs`.

**Non joué** : contraste de l'anneau de focus (1.4.11 de l'indicateur) sur les témoins, sauf un relevé de l'essai D28 (anneau ardoise à 2,56 sur ink, sous 3, ce qui fait dépendre V3 de DS11), et ordre de tabulation (2.4.3) ; à jouer par une capture clavier de chaque témoin (`page.keyboard.press('Tab')` puis `page.screenshot`) et une relecture. Lecteur d'écran : non joué (VoiceOver sur un témoin par lot, à la main). Zoom à 200 % : non joué (`page.setViewportSize({ width: 720, height: 450 })` sur les témoins, critère `debord`). Seuils de la mesure d'encre (5 % des points, distance RVB de 40) : réglés sur les captures `run4` de 20 clés, pas sur un modèle perceptif ; un dessin très pâle sous un titre peut passer sous le seuil et rester gênant : la relecture de la capture reste dans les critères des fiches.
