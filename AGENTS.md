# Waimia Web · instructions communes

Site Astro/React/Tailwind `waimia.com`, Vercel `waimia-web`, GitHub `virtuoseweb`.
Distinct du produit Waimia OS. Ne pas modifier l'agrégateur `waimia-v2`.

## Sources et suivi

- Lire `docs/README.md`, puis les seules sources de la mission. Positionnement V8 :
  `docs/strategy/10-architecture-finale-v7.md`. Board/backlog V7 et `tasks/ORCH-STATE.md`
  sont historiques : ne pas reprendre automatiquement leurs priorités.
- Si une tâche de `docs/state/02-plan-execution-claude-code.md` est réactivée,
  conserver son ID. Cocher seulement avec preuve et tag `<!-- sb commit=<sha> gf1=<y|n> -->`
  pointant un commit existant, dans le même tour que le commit autorisé.
- `docs/state/00-BOARD.md` et `tasks/claude-board.json` sont générés. Régénérer avec
  `node scripts/sync-board.mjs --regen`, contrôler avec `npm run check:board`.
  Le hook traite les commits simples ; après commande shell composée, le faire explicitement.

## Design et contenu

- Tout le site est au nouveau design depuis le 25/12/2026. `packages/papier` dessine chaque page
  (lire son `README.md`) : la route garde sa tête et ses données structurées, puis demande
  `pagePapier(collection, slug)` ou `pageUnique(nom)` (`src/lib/papier.ts`), rendu par
  `src/layouts/Papier.astro`. Un contenu ajouté dans `src/content/` se monte seul, sans toucher au design.
- Vingt-six adresses servent leur propre maquette, texte compris (`DESSINEES`, `packages/papier/rend.mjs`) : leur texte
  se corrige dans `packages/papier/textes/<nom>.mjs`, plus dans `src/content/`, qui ne garde que leur titre, leur
  description, leurs dates et leur catégorie. Les autres pages passent par le modèle général de leur famille.
- Avant de pousser un contenu : `node packages/papier/essai.mjs <collection>/<slug>` (0 à revoir). Phrase perdue,
  image absente, ancre morte ou titre abîmé se corrige dans le contenu ; un défaut de dessin, dans la pièce.
- Corriger la pièce, jamais une page : scènes dans `gen/scenes/`, pièces communes dans `kit-v15/` ; une pièce
  commune changée se vérifie sur toutes les familles. Mots écrits par les modèles : `donnees/mots-du-site.json`.
- Mouvement : `transform` et `opacity`, au défilement, arrêté hors de l'écran, complet sans animation ni script.
  Au téléphone, ni un titre ni un dessin ne change de taille pendant le défilement : `svh` et `vh` sont lus une fois (`hauteur.mjs`), et pas de `scale` lié au défilement sous 900 px.
  La feuille de style de chaque page est réduite à ce qu'elle emploie (`allege.mjs`) : ne pas la passer dans un
  outil qui fusionne `animation` et `animation-timeline`, les dessins s'arrêteraient.
- Un nouveau modèle se conçoit d'abord dans un artefact Claude Design (décision de Simon du 12/12/2026,
  `docs/state/29-goal-excellence-pages.md` §13) ; une version publiée ne s'y remplace jamais. L'index des
  prototypes suit chaque envoi.
- Page de service, de métier ou de campagne ajoutée : sa ligne dans `src/data/page-services.ts` (nom, genre et prix donnés aux moteurs) ;
  la page montre ces mots et ce prix (`check-jsonld`).
- Contenu JSON sous `src/content/`, schémas des sections dans `packages/ds-kernel/src/sections/<type>/schema.ts`,
  prose `body_sections`/`editorial-prose` (`html_fr`, `html_en`). Pas de retour au MDX.
- Contenu réutilisé : source partagée par ID/slug, override d'instance possible ; aucune copie de valeur entre
  pages ; les prix viennent de `src/data/pricing.ts`.
- Maillage : `src/lib/internal-mesh.ts` calcule « Sur le même sujet » (`packages/papier/aussi.mjs`), le service et la
  ressource gratuite du thème ; toute page nouvelle entre dans son registre.
- Les anciens composants (`src/sections/`, `src/components/sections/`, `Base.astro`, `global.css`) ne dessinent plus
  de page publique : ne rien y ajouter.

## Vérifier et livrer, y compris sans configuration globale

- `npx -y pnpm@9.15.0 build` ; `npx -y pnpm@9.15.0 exec astro check` ; dev :
  `npx -y pnpm@9.15.0 dev`. Build, Lighthouse et HTTP 200 ne prouvent pas un parcours.
- UI : parcours, capture au-dessus de la ligne de flottaison, styles calculés
  opacity/transform et revue du rendu. Backend : assertions réelles, écriture/lecture
  DB, cas limite, E2E si full-stack. Annoncer abstentions et limites des mesures locales.
- `main` sert la production. Vercel ne construit que `main` : aucune preview, ni par PR ni par
  branche (décision du 10 novembre 2026). Ce qui demande un environnement en ligne se prouve en local.
  Avant merge : CI verte (build complet, build de production, e2e et GF-1 sur build servi) et
  preuve locale sur le build de production servi. Après merge : contrôler waimia.com (marqueur
  du commit, parcours touché) ; régression = revert par PR, ou rollback Vercel décidé par Simon.
  Un changement limité à `docs/`, `tasks/`, outillage ou Markdown racine ne redéploie pas
  (`ignoreCommand`). Auto-merge désactivé, secrets de bypass masqués.
  La routine SEO déploie sans PR (décision de Simon du 11 novembre 2026) : push direct sur `main` après ses gates locaux, CI et production contrôlées ensuite, revert par `git` si régression (`docs/seo/ROUTINE.md`, section 8) ; les autres PR restent fusionnées par Simon ou l'orchestrateur après preuve.
- Une branche par scope, pas de `git add -A` global. Push autorisé :
  `git -c credential.helper= -c credential.helper='!gh auth git-credential' push origin <branche>`.
- Délégation si gain réel ; deux writers = worktrees/artefacts isolés, intégration
  et preuve critique par le parent. Utiliser les modèles réellement exposés par le client.
- Agir dans le périmètre autorisé ; demander seulement l'autorisation manquante pour
  paiement, destruction, installation, envoi externe ou sécurité. Après correction,
  mettre à jour la source canonique. Recherche/source avant affirmation négative,
  documentation officielle avant sur-mesure. Ces règles ne dépendent d'aucun plugin.

## Rôles des workers

Le rôle fixe modèle et effort (socle Claude ou Codex).
- `checker` : build, `astro check`, `check:*`, board ; `editor` : régénérations et patchs décidés.
- `coder` : route, convertisseur, scène ; `designer` : maquettes en artefact, scènes, rendu,
  preuve GF-1 visuelle ; `reviewer` avant merge vers `main`.
- `analyst` : contenu JSON, SEO/GEO, rédaction, audit écrit ; `explorer` : cartographie du code.
- Workflows `.claude/workflows/` : 3 workers lourds (build, navigateur) simultanés au plus.

## Pilotage et ressources

- L'orchestrateur coordonne et intègre ; chaque worker est lancé par rôle (tableau ci-dessus) avec un modèle explicite.
- 3 workers lourds au plus ; un build ou une suite lourde à la fois (`scripts/claude/crochet-ressources.mjs` refuse le second ; échappatoire `WAIMIA_LOURD_OK=1` sur demande de Simon).
- Un worker ne builde pas : il prouve sans build, rend la main, et le parent construit une fois.
- Un seul navigateur à la fois ; servir le build (`scripts/serve-dist.mjs`), jamais le dev.
- Procédures récurrentes en skills (`/nom` côté Claude, `$nom` côté Codex) : `ecrire-un-brief`, `integrer-un-lot`,
  `prouver-une-page`, `optimiser-une-page-seo`, `lire-un-gros-volume`. Épreuve des crochets : `npm run test:claude-hooks`.

## Leçons actives

Une leçon nouvelle remplace ou ajoute une ligne ici (20 maximum) ; une leçon devenue garde-fou outillé est retirée. Historique : `docs/archive/lessons-2026-06-09.md`.

Design

- Changement de design d'une famille : comparer au site en ligne titres, métas, H1, types JSON-LD, ancres et liens entrants de chaque page ; le 25/12/2026, le nouveau design avait perdu 1 200 liens de maillage et la date de mise à jour de 90 pages, puis, vu seulement après la mise en ligne, la fin d'article selon l'intention, les autres cas clients et la mesure des clics. Compter les liens perdus par famille et par destination (service, formation, ressource, cas, contact), et les attributs `data-*` que lit un script.
- Décider alignement, densité et fond par rôle de section, pas par règle uniforme .
- Un type de page = un template canonique ; sous-page : air de famille, pas copie de la home.
- Effet livré seulement s'il est vu à l'écran, aux deux tailles, sur une vraie page.
- Avant d'écrire « la maquette est en ligne » : comparer la page servie à sa maquette, texte et dessins (part de mots communs, hauteur des parties). Le 25/12/2026, 17 familles servaient un modèle général rempli des anciens textes, et l'index disait l'inverse.
- Hero : un seul lede (subtitle seulement si distinct) ; preuve : bas des CTA ≤ hauteur du viewport à 390×844.
- Étalon désigné par Simon : le lire en entier et le mesurer avant de reproduire.

Preuve visuelle

- GF-1 visuel : ajouter un jugement (hiérarchie, équilibre, débordements) et une passe mobile 390×844 aux styles calculés.
- Animations au défilement : défiler jusqu'à la section et attendre la fin avant de mesurer ou de photographier.
- Balayage GF-1 : en plus des pages touchées, un passage débordement horizontal sur tout le build aux deux tailles ; le guide OPCO débordait de 872 px en production, hors de tout périmètre de vague.
- Servir le build, jamais le dev : `node scripts/serve-dist.mjs --root dist/client` ; e2e contre ce build.
- Bug visible seulement en prod : lire la donnée servie (HTML, env, `iframe.src` après hydratation) avant de toucher le code, puis reproduire avec les mêmes variables. Exemple du 11/12/2026 : seul le build Vercel (`VERCEL=1`) glissait Umami dans le `<noscript>`, que ClientRouter activait ensuite à la navigation. `curl` sur waimia.com reçoit la page « Vercel Security Checkpoint » (200, sans H1) : un `grep -c` à 0 n'y prouve rien ; lire la prod dans Chrome (`fetch` avec `cache: 'no-store'`).

SEO et redirections

- Avant d'ajouter un builder JSON-LD : compter `"@type"` dans le HTML rendu ; `FaqAccordion` et `Breadcrumb` émettent déjà le leur.
- Supprimer ou renommer des pages : `rg` des liens entrants dans tout le dépôt ; 301 seulement si la page était en prod ; les prouver dans `.vercel/output/config.json`.
- Adresse e-mail affichée : `SITE.email` (`contact@virtuoseweb.fr`), jamais une adresse en dur ; `waimia.com` n'a pas de MX (15/11/2026), toute adresse `@waimia.com` est morte ; preuve : `dig +short MX <domaine>` non vide.
- Brief de page : méta `description` ≤ 160 (plafond de `check:head` et `check:seo` ; le schéma de page `src/content.config.ts` tolère 180, il ne fait pas foi), `seoTitle` ≤ 60, et une green-list d'URLs vérifiées dans `dist/`.

Workers et git

- Workers écrivains en parallèle : worktrees distincts, chemins absolus préfixés `.worktrees/<slug>`, briefs sans git ni re-délégation, 3 au plus, un build à la fois ; au retour : `git status` du dépôt principal et `ps aux | grep 'claude -p'`.
- Git d'orchestration : `git -C <chemin absolu>`, jamais `cd &&` ; résultat git « impossible » : vérifier `pwd`. Après tout merge multi-branches : `astro check` complet avant push.
- Déployer par `git push` seulement, jamais `vercel deploy` ni l'API . Marqueur de poll absent de la prod courante, `exit 1` au timeout.
- Modifier un fichier : le lire sur `origin/main` (worktree frais), pas sur le checkout principal ; celui-ci avait 73 commits de retard le 6 novembre 2026 et la réécriture de l'`ignoreCommand` a failli effacer son repli par l'API GitHub.
