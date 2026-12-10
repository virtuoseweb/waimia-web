# Registre d'exécution du chantier SEO/GEO et conversion (décembre 2026)

Une ligne par tâche du backlog agent (`P03-backlog-agent.md`, pack du 6/12) et, pour S90, une ligne par page.
États : **livrée** (PR, CI verte, preuve), **bloquée** (dépendance nommée), **écartée** (raison sourcée), **à faire**.
Copie tenue à jour sur le Drive (dossier du pack), sous le nom `R3-registre-execution.md`.

**État courant par tâche : `docs/state/24-tri-R2.tsv`**, une ligne par tâche, synchronisé dans R3 (Google Sheet). Ce fichier-ci est le journal daté des lots ; une ligne ancienne d'ici peut être dépassée par le TSV, qui fait foi.

Question groupée à Simon (CTA de hero, 6/12) : trois gabarits de hero n'ont pas de CTA, ce qui bloque plusieurs tâches au critère « bas du CTA au-dessus de la ligne de flottaison » : articles et outils (`EssayTemplate`, prop `quickCall` de #236 : S66, S104, L.4 n° 13 et 14, S61), `hero-hub-stats` (`/agence` : S32) et `hero-case-study` (cas clients : F2). Fusionnes-tu #236, et ouvres-tu une tâche DS « CTA dans `hero-hub-stats` et `hero-case-study` » (nouveau champ, propagation au catalogue) ?

Règle d'état (6/12, appliquée à toutes les lignes) : **livrée** = PR vers main, CI verte sur le dernier head et preuve sur le build de production servi en local. La preuve porte sur les **pages cibles** de la tâche : la requête dans le title, le H1 et le premier paragraphe (sans objet pour une tâche sans requête : maillage, schéma, liens) ; le bas du CTA au-dessus de 844 px à 390×844 ; 0 débordement ; 0 erreur JS. Quand le gabarit d'une page cible n'a pas de CTA de hero, la tâche est **bloquée** et sa dépendance est nommée : #236 (`quickCall`) pour les articles de blog et les outils, une tâche DS pour `hero-hub-stats` (`/agence`).

Instrument S90 : `s90-measure.py` (requête « final » de la table S45 cherchée, sans accents ni mots vides, dans le `<title>`, le premier `<h1>` et les 100 premiers mots après le H1, sur `dist/client`). Base du 6/12 sur le build d'`origin/main` `ecb41eac` : 160 pages sur 306 où la requête manque à au moins un des trois.

## Lot A (brief du 6/12)

| Tâche | État | PR |
|---|---|---|
| S93 formulaire à deux champs | livrée | #210 |
| S96 `.acc` sans italique | livrée | #211 |
| S97 sur-titres sans « § », bandeau et flèches | livrée | #212 |
| S99 H1 de l'accueil « Agence IA pour PME et ETI » | livrée | #213 |

## Lot B

| Tâche | État | Dépendance |
|---|---|---|
| S94 CTA 15 min | PR #236, CI verte : lien donné par Simon le 6/12 (`cal.com/simon-beros-eg1hc4/15min`, gratuit) en tête des articles, guides, comparatifs et diagnostics ; 390×844 sur build servi : 16 pages sur 18 avec CTA entre 501 et 712 px, 0 débordement, 0 erreur JS ; `/contact` (embed Cal) et `diagnostics/maturite-ia` (CTA à 11 891 px) identiques en production, hors périmètre |
| S95 photo au-dessus des boutons d'audit | bloquée | aucune photo de Simon dans le dépôt (seul portrait : une illustration) : fichier photo à fournir. Question à Simon : peux-tu fournir une photo de toi (portrait, droits d'usage) pour le bloc d'audit ? |
| S92 e-mail J+3 | bloquée | accord de Simon sur le texte. Question à Simon : valides-tu le texte de la relance J+3 (mention D31) ? |
| D30 prix Claude Team publié | bloquée | décision de Simon. Question à Simon : publie-t-on le prix de Claude Team sur le site ? |
| S78 hreflang | bloquée | décision D27 non tranchée. Question à Simon : tranches-tu D27 (hreflang) telle que posée dans le pack du 6/12 ? |

## S90, silo S4 Claude et LLM (PR silo S4)

Pages retouchées (title, H1 ou intro ; aucun fait ajouté) :

| Page | Requête | Changement |
|---|---|---|
| `services/integration-chatgpt-openai` | chatgpt entreprise | H1 « … en entreprise, dans vos outils métier » |
| `guides/cout-integration-claude-pme` | prix intégration claude | title « Prix d'une intégration… », intro ouvre sur « Le prix d'une intégration Claude » |
| `guides/gemini` | gemini entreprise | title et H1 « Gemini en entreprise » |
| `guides/mcp-claude` | mcp claude | H1 « MCP et Claude : le Model Context Protocol… » |
| `blog/claude-cowork-windows` | claude cowork windows | chapeau ouvre sur « Claude Cowork » |
| `services/consultant-ia-claude` | consultant ia pme | intro ouvre sur « Consultant IA » |
| `comparatifs/chatgpt-claude-gemini-perplexity-pme` | quelle ia pour une pme | title « Quelle IA pour une PME ? … », intro « Pour une PME, … » |
| `blog/chatgpt-dots-regles-personnalisees-approbations` | chatgpt dots règles | title « règles personnalisées » au lieu de « Custom Rules » |
| `outils/checklist-90-jours-claude` | checklist claude en 90 jours | intro « Cette checklist … en 90 jours » |
| `outils/pack-skills-claude-pme` | pack de 8 skills claude | intro « Un pack de 8 skills Claude » |
| `blog/chatgpt-pro-ou-business-petite-equipe` | chatgpt pro ou business | chapeau ouvre sur « ChatGPT Pro » |
| `blog/claude-meetings-pme` | claude meetings en pme | chapeau « réglages en PME » |

Pages écartées (raison) :

| Page | Requête S45 | Raison |
|---|---|---|
| `services/integration-claude`, `services/integration-mistral-ai` | intégration claude ; agence intégration mistral ai | déjà traitées par la PR #205 (S85, vague 1) |
| `guides/claude-pme` | déployer claude pme | la cible de la carte L, « claude pme », est déjà dans title, H1 et intro |
| `blog/chatgpt-dots-europe-disponibilite` | chatgpt dots europe | la cible de la carte L, « chatgpt dots en France », est déjà en place |
| `blog/chatgpt-dots-depuis-le-lancement` | chatgpt dots nouveautés | actualité à fusionner dans `chatgpt-dots` (L.2) ; « chatgpt dots » est en place |
| `blog/claude-max-ou-team-petite-equipe` | claude max ou team | à fusionner dans le hub prix (D24) |
| `blog/claude-duet-lancement-21-octobre-2026` | claude duet sortie | actualité à fusionner dans `claude-duet` (L.2) |
| `blog/claude-design-standalone-fermeture-14-decembre-2026` | claude design fermeture | actualité à fusionner après le 14/12 (L.2) ; « ferme » est dans le title |
| `blog/claude-chatgpt-mistral-offres-equipe` | claude team premium | 40 recherches par mois ; l'intention prix ira au hub prix (D24) |
| `blog/claude-code-skills` | skill le conseil | pas une requête : reste de l'import OPSC |
| `guides/claude-tpe` | sensibilisation claude tpe | idem |
| `guides/claude-in-chrome-entreprise` | connecteur google chrome claude | idem ; la page vise l'extension, déjà nommée |
| `guides/deepseek` | deepseek platform | 1 impression, déjà position 4 |
| `guides/chatgpt` | fonctionnement de chatgpt | 3 impressions, position 87 ; le guide vise « chatgpt c'est quoi », en place |
| `blog/claude-artefacts-applications-bureau` | artefact claude en application mac | H1 « Installer un artefact Claude comme application » couvre l'intention ; seul « Mac » manque |
| `outils/guide-achat-claude-pme` | guide d'achat claude 2026 | seule l'année manque au H1 ; pas d'année ajoutée au H1 d'un PDF |

## Suite

| Tâche | État |
|---|---|
| S90 silo S4 | PR #214 ; pages complètes 35 → 44 sur 63 |
| S90 silo S2 | PR #215 ; 19 → 25 sur 31 |
| S90 silo S3 | PR #216 ; 17 → 22 sur 32 ; Simon a tranché le 6/12 : « agence automatisation ia » reste sur `systemes-operationnels-ia` (annexe M, M.10) |
| S90 silo S1 | PR #222 ; 6 → 11 sur 28 ; title et méta de l'accueil après la fusion de #213 |
| S90 silo S7 | PR #223 ; 8 → 10 sur 13 |
| S90 silo S5 | PR #217 ; 7 → 10 sur 13 |
| S90 silo S9 | PR #220 ; 9 → 12 sur 16 |
| S90 silo S10 | PR #221 ; 11 → 12 sur 28 |
| S90 silo S6 | PR #218 ; 7 → 8 sur 9 |
| S90 silo S8 | PR #219 ; 9 → 12 sur 30 ; fusion pas avant le 14/12 (title de `site-web-ia`, `updatedAt` 23/11, règle des 3 semaines) |
| S90 silo T | écarté : cibles S45 surtout des restes d'import OPSC ; à reprendre avec S70 et les pages secteurs |
| S90 `docs/seo/keywords.json` d'accord avec la table | PR #224 (6 cibles, 36 requêtes) ; Simon a tranché le 6/12 : PR dédiée selon `22-keywords-alignement-s45.md` |
| S11, S73 | déjà en PR #207 |
| S12, A7 (paramètres de suivi du formulaire) | écartées : annexe M, M.5 lecture 3 « On garde les paramètres » ; décision du 15/10/2026 rappelée dans `ContactConversion.astro`, qui lit déjà le fragment |
| S13 surveillance de robots.txt | PR #225 : contrôle quotidien (navigateur et Googlebot), l'échec du workflow `robots-watch` est l'alerte ; production conforme le 6/12 |
| D15 / Q1 (étape 3 de la fusion) | confiée par Simon le 6/12 : #200 corrigée (Outscale, qualification échue le 30/11) puis fusion après CI ; redirections 301 en un saut dans sitewebastro#8 (282 règles + repli), à fusionner après #200 ; sitewebastro#8 fusionnée, 10 URL en 301 vers waimia.com en production le 6/12 ; changement d'adresse Search Console validé et confirmé le 6/12 (migration en cours, début 6 décembre 2026). Livrée |
| S15 gabarit G1 révisé | PR #226 : recette `service-g1` et `check-page-rhythm` (bloquant sur `pages`, vide ; rapport sur toutes les pages services) |
| S16 refonte G1 (6 pages, une par semaine) | dépend de la photo de Simon (S95, lot B) pour le hero et de cas avant/après chiffrés et sourcés pour la preuve n° 1 ; chaque PR déplace sa page de `targets` vers `pages` |
| S6 pages formation au gabarit produit | schéma `Course` et 2 `CourseInstance` déjà émis en production (claude, make, claude-code, n8n, relevé du 6/12) ; restent les dates de session et les avis, données de Simon |
| P1 titles et métas, vague 1 | PR #228 : 10 pages (8 éligibles au 6/12, application-metier et claude-fonctionnalites au 7/12 : fusion pas avant le 7/12) ; date du 6/12 à reporter dans le journal SEO par la routine ; vagues 2 et 3 après #205, #216, #219, #222 et les 3 semaines |
| S80 liens externes (et S20) | PR #227 : 1 276 liens testés le 6/12 ; La Lettre du conseil vers sa copie archivée, phrase Zeliq retirée ; brochure Euromed (marseille, dans #222) après #222 ; 69 liens en 403 à ouvrir à la main |
| S82 liens clients suivis | PR #229 : `site-showcase` sans `nofollow` (Amploi, Balzeo, Carnets de Montpellier) |
| D6, J8 titles des formations sans jeton de prix | PR #230 : n8n et chatgpt ; claude-code après #220 et pas avant le 7/12 ; claude et make dans #228 |
| S79 title distinct du H1 | PR #231 : 4 pages ; claude-code-mods à partir du 10/12, tarifs/marketing-digital à partir du 14/12 |
| S81 paragraphes trop longs (5 pages) | PR #232 : texte conservé, `<p>` rendus = production + coupes |
| S63 « intelligence artificielle » en toutes lettres | PR #233 : 21 pages sur 46 examinées ; 3 déjà conformes, 22 sans « IA » nominal dans le premier paragraphe ou un H2 (liste dans la PR) ; 16 pages des PR ouvertes après leur fusion |
| S76 `guides/claude-ia` | **livrée** : PR [#254](https://github.com/virtuoseweb/waimia-web/pull/254), CI verte sur c1eb46f4 ; build servi : 20 portes 0 rouge, « claude ia » dans title, H1 et 1er paragraphe, CTA bas 563 px à 390×844, 0 débordement, 0 erreur JS (fusion de #207 et #228 validée par Simon le 6/12, faite via #252 (production contrôlée : 57 pages sur 57 conformes au build prouvé)) |
| S104 `formations/claude` | **livrée** : PR [#255](https://github.com/virtuoseweb/waimia-web/pull/255), CI verte sur 0f2f21ca ; « Finançable selon votre OPCO » (la page ne promet pas la prise en charge) ; build servi : « formation claude » dans title, H1 et 1er paragraphe, 20 portes 0 rouge, CTA 523 px, 0 débordement, 0 erreur JS |
| S104 CTA OPCO des actualités Claude | **bloquée** : les CTA des actualités passent par `EssayTemplate.astro` et `blog/[...slug].astro`, fichiers de #236 (S94). Question à Simon : fusionnes-tu #236 (CI verte) ? |
| S75 title du pilier `guides/claude-ia` | **bloquée** : title modifié le 6/12 par #228, règle des 3 semaines (pas avant le 27/12), et maillage du pilier dans #256. Question à Simon : fusionnes-tu #256 ? S75 part le 27/12 ensuite |
| S90 preuve consolidée (6/12) | build des 10 PR réunies : 122 pages incomplètes sur 306 (base 160) ; 49 pages touchées, 38 complètes ; 390×844 sans débordement ni erreur JS ; CTA du hero absent des articles de blog (gabarit, S94). 11 pages partielles écartées : `etre-cite-par-perplexity` (seul « comment » manque au title), `ia-pme-guide-complet-2026` (title et H1 en « IA », S63 dans le chapeau), `saisie-automatique-factures-pme` (title et H1 sur « saisie automatique des factures », requête S45 dans le chapeau), `bordeaux` et `marseille` (cible S45 incohérente, carte L suivie), `cout-integration-claude-pme` (H1 « Combien coûte », synonyme de prix), comparatif quelle IA (« PME » absent du H1), `kit-conformite-claude-entreprise`, `base-de-connaissance-ia` et `integration-chatgpt-openai` (« entreprise » absent des 100 premiers mots), `site-web-ia` (H1 « Agence site web ») ; reprise possible après fusion |
| S65 carte thématique | PR #234 : `docs/seo/carte-thematique-waimia.csv` (332 URL) et sa règle |
| J1 fusion extension Chrome (F17) | bloquée, question à Simon : GSC 28 j (5/11 au 2/12) donne 35 impressions à `blog/claude-extension-chrome` et 1 au guide cible ; la 301 enverrait la page qui se positionne vers celle qui ne se positionne pas. Fusionner quand même ? |
| C1 à C4, S70 (n8n-vs-make) | écartées pour l'instant : aucune requête partagée entre les pages de chaque groupe dans l'export GSC du 5/12 (`docs/seo/data/2026-W49/gsc-performance.json`, périodes 5/11 au 2/12 et 8/10 au 4/11) ; condition « si GSC confirme » non remplie |
| C5, S46 ChatGPT Dots | PR #238, CI verte sur a1ec3a06 (rouge corrigé : billets retirés de la collection, liens repointés) : GSC 8/10 au 4/11 confirme 6 requêtes partagées entre le guide et deux actualités (« chatgpt dots », « chatgpt dots europe », « chatgpt dots france »…) ; fusion dans le guide et 301 ; guide à 590 px de CTA, `check-redirects` 0 ; après fusion : regles-personnalisees, chatgpt-pro-ou-business (#214) et cible keywords.json |
| S66 maillage vers les piliers | **bloquée** (#236) : PR [#256](https://github.com/virtuoseweb/waimia-web/pull/256), CI verte sur 45aae570 ; 46 contenus ; liens contextuels entrants sur build servi : claude-ia 35 (objectif 30), application-metier 13 (12), n8n 18 (15), choisir-agence 17 (15) ; 20 portes 0 rouge ; GF-1 390 sur 7 sources : 0 débordement, 0 erreur JS ; cibles à 390×844 : claude-ia CTA 539 px et choisir-agence 525 px OK ; `application-metier-exemples-pme` (2601 px) et `n8n-c-est-quoi` (2255 px) sont des articles sans CTA de hero. Question à Simon : fusionnes-tu #236 ? |
| S67 pages sans lien contextuel entrant | **livrée** : PR [#257](https://github.com/virtuoseweb/waimia-web/pull/257) : `landing-page-google-ads` et `maintenance-growth` passent de 0 à 1 lien contextuel (elles n'avaient que le menu) ; 20 portes 0 rouge, GF-1 390 OK sur 4 pages (CTA 448 à 635 px) ; CI verte sur 49ab13a0. Partie « doublons » **écartée** le 6/12 (`/audits/audit-ia-pme`, `/audits/conformite`…) |
| S71 dossier des guides piliers (silos de 15 pages ou moins) | PR [#261](https://github.com/virtuoseweb/waimia-web/pull/261) : `DOSSIER_MAX` 12 → 15 dans `internal-mesh.ts` (groupe « Tout le dossier » de `related-links`, aucun JSON touché) ; formation 12 → 14 (silo complet), applications 11 et donnees 7 déjà complets ; 20 portes 0 rouge ; contre `origin/main` : 21 pages gagnent des liens contextuels, aucune n'en perd, `check-internal-mesh` identique ; GF-1 390 sur les 11 guides piliers : CTA de 562 à 686 px, 0 débordement, 0 erreur JS ; CI verte sur 1b069a93 (Build, E2E, SEO) : **livrée** |
| S71 piliers de la carte et sous-piliers | **livrée** : #302 (375ff9b2), en production le 7/12 (`PILLAR_GROUPS`, bloc « Pour aller plus loin » par sous-thème). |
| S61 cannibalisations (risques, simon beros) | **livrée** : partie 1 par #239 (via #287), partie 2 par #300 (4b138a5d), en production le 7/12. |
| S61 (7 pages suroptimisées) | **livrée** avec S61 : voir la ligne S61 du TSV `24-tri-R2.tsv` (mesure avant/après sur le build). |
| S41 hub prix | **en PR, preuve à compléter** (build seul de #253 en attente) : D24 validé par Simon le 6/12. PR [#253](https://github.com/virtuoseweb/waimia-web/pull/253), CI verte : le hub est porté par `guides/claude-fonctionnalites-pme` (title de #228 conservé) ; CI verte sur 7ee7f64b ; build servi : « prix de claude » OUI ×3, CTA 616 px à 390×844, 0 débordement, 0 erreur JS. Reste : 301 de `claude-max-ou-team-petite-equipe` vers le hub après #205, #206, #232 et #238 ; changement de cible dans `keywords.json` à faire dans #224 |
| S32 graphie « wimea » | **bloquée** (tâche DS) : PR [#262](https://github.com/virtuoseweb/waimia-web/pull/262) : `alternateName: 'Wimea'` dans le schéma Organization (lu dans le JSON-LD de `/` et `/agence`), mention « Waimia (parfois écrit Wimea) » sur `/agence` ; 20 portes 0 rouge ; CI verte sur 1770a139 ; `/agence` a son CTA à 1773 px : `hero-hub-stats` n'a pas de champ CTA. Question à Simon : ouvres-tu la tâche DS « CTA dans `hero-hub-stats` » (nouvelle variante, propagation au catalogue) pour `/agence` ? |
| F2 liens cas clients ↔ services | **bloquée** (tâche DS) : PR [#264](https://github.com/virtuoseweb/waimia-web/pull/264), table `CASE_SERVICES` dans `internal-mesh.ts` ; les 5 paires du pack sont liées dans les deux sens dans le contenu du build (mesure dans `<main>` hors nav, header, footer et aside ; Amploi ↔ formations/claude-code, Inbound Value ↔ services/agents-ia et Brow.X ↔ agent-support-client ajoutées, Desangles et les Carnets l'étaient déjà) ; `/services/developpement-sur-mesure` n'existe pas (L.4 n° 4) ; 20 portes 0 rouge, aucune page ne perd de lien ; GF-1 390 : claude-code CTA 547 px, agents-ia 501 px, agent-support-client 511 px, 0 débordement, 0 erreur JS ; les cas n'ont pas de CTA dans le hero (`hero-case-study` sans champ CTA). Question à Simon : ouvres-tu la tâche DS « CTA dans `hero-case-study` » (nouveau champ, propagation au catalogue) ? |
| L12 bandeau cookies, `/cas-usages/rh` | **livrée** : CI verte sur 5da279de. PR [#263](https://github.com/virtuoseweb/waimia-web/pull/263), head 5da279de : mesure 390×844 sur les 312 pages du build servi (bandeau à 788 px), 3 CTA masqués ; rh : chapô raccourci, CTA 819 → 771 px, non masqué ; requête « automatisation rh par l'ia » (S45) ajoutée au H1 et au chapô, OUI ×3 (« automatisation rh » OUI ×3) ; 0 débordement, 0 erreur JS ; 20 portes 0 rouge ; `/tarifs/marketing-digital` est un faux positif (bouton d'une carte de prix) ; **livrée** dès la CI verte sur 5da279de (en cours) |
| L12 bandeau cookies, `/cas-usages/startup-logiciel` | **bloquée** par #233, qui possède `cas-usages/startup-logiciel.json` (troisième badge du hero sur deux lignes, CTA masqué par le bandeau). Question à Simon : fusionnes-tu #233 (S63) ? La correction suit alors dans une PR dédiée. |
| L11 champs « besoin » et « budget » du formulaire de contact | **bloquée** par #209 et #210 (CI verte), qui possèdent `src/pages/api/contact.ts` : son schéma zod (`ContactSchema`, non strict) retire en silence tout champ non déclaré, donc les deux choix fermés (tranches du rapport §16.6 n° 13 : moins de 2 000 €, 2 000 à 5 000 €, 5 000 à 10 000 €, 10 000 à 30 000 €, plus de 30 000 €, à définir) demandent de modifier ce fichier et l'e-mail de notification. Question à Simon : fusionnes-tu #209 puis #210 ? L11 suit alors dans une PR dédiée, avec FormGuard et `_t` gardés et un e2e d'envoi réel. |
| L14 directive « copy de conversion » (04c) | **livrée** : CI verte sur 782ff32e. PR [#265](https://github.com/virtuoseweb/waimia-web/pull/265) : section 4 bis de `docs/directives/04-voix-redactionnelle.md` (zones vente et expertise, 7 mécaniques, interdits, exemple du rapport §16.11) ; `check-no-emdash` et `check-ai-tells` code 0 ; changement limité à `docs/`, sans page cible (critère de requête et de CTA sans objet) ; **livrée** dès la CI verte (en cours). L'application aux heros des pages de service suivra page par page. |
| D1 contenu `/services/agents-ia` (sans title) | PR [#268](https://github.com/virtuoseweb/waimia-web/pull/268), head 523982e7 : tableau des 12 agents par service (12 liens internes vérifiés dans `dist/`), H2 « sur mesure ou étagère (Dust, Copilot, Limova) », H2 « Combien coûte un agent IA en entreprise ? » (Sonnet 5.5 à 2 $ / 10 $, calcul d'école 9 $), 4 FAQ ; faits rejoués sur dust.tt, microsoft.com (US), limova.ai, platform.claude.com et claude.com le 6/12 ; 20 portes 0 rouge ; instrument S90 « agent ia entreprise » title, H1 et intro OUI ; GF-1 390×844 : CTA 501 px non masqué, 0 déborde, 1 H1, 0 erreur JS. **Livrée dès la CI verte.** |
| D2 contenu `/services/base-de-connaissance-ia` | PR [#266](https://github.com/virtuoseweb/waimia-web/pull/266), head 4aec8df6 : H2 « Chatbot interne d'entreprise », tableau « Claude Projects, Copilot ou sur mesure », FAQ mises à jour ; prix Copilot Business 18,20 € HT (15,60 € en offre) et limites de Claude Projects relus le 6/12 ; 20 portes 0 rouge ; instrument S90 « base de connaissance ia entreprise » title, H1 et intro OUI ; CTA 684 px. **Livrée dès la CI verte.** |
| D3 contenu `/services/agent-support-client` | **bloquée** (title) : PR [#267](https://github.com/virtuoseweb/waimia-web/pull/267), head a91816a0 : sections site, WhatsApp, e-mail, e-commerce (Brow.X), HubSpot ou sur mesure, FAQ indicateurs ; HubSpot (0,50 $ par résolution) et Meta (facturation par message, 1 000 messages de service gratuits, fenêtre de 24 h) relus le 6/12 ; 20 portes 0 rouge ; CTA 511 px, 0 déborde. Instrument S90 « chatbot service client » : H1 et intro OUI, **title NON** ; le seoTitle a changé le 6/12 (2f653b26), règle des 3 semaines jusqu'au 27/12. Question à Simon : reprends-on le title le 27/12 (« Chatbot IA service client pour PME : agent SAV + humain »), ou l'autorises-tu avant ? |
| H3 encadrés commerciaux sur les 4 pages qui cliquent (12.4) | **bloquée** : blog/claude-pro-vs-team (#206), blog/chatgpt-dots-europe-disponibilite et comparatifs/claude-duet-vs-chatgpt-dots (#238), blog/claude-code-skills (#256) sont possédés par des PR ouvertes, et le gabarit des articles n'a pas de CTA de hero avant #236. Question à Simon : fusionnes-tu #206, #238, #256 et #236 ? Les encadrés suivent alors dans une PR dédiée. |
| M5 section « audit GEO » de `services/referencement-ia` | **bloquée** par #205, qui possède `services/seo-geo-contenu/referencement-ia.json`, et par D25 (quelle page porte « agence GEO »). Question à Simon : tranches-tu D25 et fusionnes-tu #205 ? |
| S39 accueil court centré sur la preuve | **bloquée** : #212 et #213 possèdent les fichiers de l'accueil. Question à Simon : Fusionnes-tu #212 et #213 ? S39 suit alors dans une PR dédiée. |
| C14 fusion F14 vers `services/automatisations` (matrice) | **bloquée** : #256 possède `src/content/services/automatisations.json` (liens S66). Question à Simon : Fusionnes-tu #256 ? C14 suit alors (301 des deux articles, matrice « quoi automatiser »). |
| O4 études de cas au gabarit G4 | **bloquée** : le hero `hero-case-study` n'a pas de CTA (critère de livraison non atteignable sans tâche DS, voir F2), et O4 suit O1 (gabarits de `page-recipes.json`). Question à Simon : Ouvres-tu la tâche DS « CTA dans hero-case-study » (question groupée sur les CTA de hero) ? |
| S68 | bloquée par D25. Question à Simon : quelle page porte « agence GEO », `services/referencement-ia` ou `services/seo-geo-contenu` ? |
| S69 | bloquée par D26 non tranchée. Question à Simon : tranches-tu D26 telle que posée dans le pack du 6/12 ? |
| S72 et créations L.4 | dans ce goal depuis le 6/12 (arbitrage de Simon), après S49 ; une ligne par création dans `24-tri-R2.tsv` (L4-01 à L4-27) et dans R3 |
| Preuves du 6/12, nuit | Build de production servi au head de chaque PR, GF-1 à 390×844 sur les pages touchées, mesure S90 (requête S45 dans title, H1 et 100 premiers mots après le H1). Détail dans `24-tri-R2.tsv`. |
| J8 `/formations/chatgpt` | **livrée** : CI verte sur 4a3055ca ([#230](https://github.com/virtuoseweb/waimia-web/pull/230)) ; « formation chatgpt entreprise » dans title, H1 et premier paragraphe ; CTA 523 px, 0 débordement, 0 erreur JS. |
| D6 titles des formations | **bloquée** : n8n et chatgpt dans [#230](https://github.com/virtuoseweb/waimia-web/pull/230) (CTA 409 et 523 px), claude dans #228 (fusionnée) ; claude-code pas avant le 7/12 (3 semaines). Question à Simon : fusionnes-tu #230 ? |
| J7, L10, O2, S13, S15, S65 | **livrées** : tâches sans page cible, CI verte sur le dernier head ([#235](https://github.com/virtuoseweb/waimia-web/pull/235), [#226](https://github.com/virtuoseweb/waimia-web/pull/226), [#225](https://github.com/virtuoseweb/waimia-web/pull/225), [#234](https://github.com/virtuoseweb/waimia-web/pull/234)). |
| S20, S80 liens externes | **bloquées** (requête S90 corrigée dans 85d16d65, preuve en cours) puis par [#236](https://github.com/virtuoseweb/waimia-web/pull/236) : [#227](https://github.com/virtuoseweb/waimia-web/pull/227) CI verte ; l'article cnil-email-professionnel a son CTA à 2 569 px (les articles n'ont pas de CTA de hero). Question à Simon : fusionnes-tu #236 ? |
| S81 paragraphes longs | **bloquée** (requête de risques-claude-pme corrigée dans 1e7b0315, preuve en cours) puis par [#236](https://github.com/virtuoseweb/waimia-web/pull/236) : [#232](https://github.com/virtuoseweb/waimia-web/pull/232) CI verte, 0 débordement, 0 erreur JS ; 4 articles sur 5 avec CTA entre 2 419 et 3 439 px. |
| S63 « intelligence artificielle » | **bloquée** (requête corrigée sur 6 pages dans ec8719e4 ; conseil et startup-logiciel en noindex ; question à Simon sur « automatisation factures » pour agent-traitement-documents) puis par [#236](https://github.com/virtuoseweb/waimia-web/pull/236) : [#233](https://github.com/virtuoseweb/waimia-web/pull/233) CI verte, 21 pages, 0 débordement, 0 erreur JS ; 12 articles avec CTA entre 2 196 et 2 720 px. |
| S42, S45, S85 (#205) | Mesure S90 sur d4a8c41a : premier paragraphe faux sur 11 pages sur 13. Corrigé dans [#205](https://github.com/virtuoseweb/waimia-web/pull/205) (a95c170f, ledes de 11 pages, H1 de reporting et de Mistral AI, seoTitle de social selling) ; preuve en cours. |
| S21, S79 (#231) | 3 guides : requête dans title, H1 et intro, CTA 569 à 638 px. Grille d'audit : requête S45 « grille audit site web » sans volume (S45.csv l.221) ; la page garde « site internet » (audit site internet, 1 300/mois) et la porte désormais dans sa promesse ([#231](https://github.com/virtuoseweb/waimia-web/pull/231), d7ca74ee) ; preuve en cours. |
| I1, K8, M8 keywords.json | I1 **livrée** [#224](https://github.com/virtuoseweb/waimia-web/pull/224), CI verte sur d1892385 : 38 requêtes sourcées, dont 14 sans KD (difficulty à null, comme 167 entrées existantes) ; 25 attendent la création de leur page (`25-keywords-en-attente.json`). K8 et M8 **bloquées** : cible de « chatgpt entreprise » ; page de « claude team » et de « agence logiciel métier ». |
| C9, C16 fusions | **bloquées** par #238 (possède `src/data/depublished.ts`, où vont les 301) : faites sur la branche `feat/fusions-lotc` (6cef132a), sans PR ni build. Question à Simon : fusionnes-tu #238 ? |
| C15 diagnostic Claude PME | [#271](https://github.com/virtuoseweb/waimia-web/pull/271) : six questions dans `guides/claude-pme`, 301 existante ; preuve en cours. |
| C7, C8, C10, P3 | **bloquées** : fichiers possédés par #256 (C7, C10, P3), #263 (C8), #233 (C10), #232 (P3). Question à Simon : fusionnes-tu #256, #263, #233 et #232 ? |
| D5 titles du lot services | **bloquée** : #205 et #256 possèdent n8n, make, integration-claude, consultant-ia-claude et automatisations ; agents-ia et agent-support-client le 27/12 (3 semaines) ; systemes-operationnels-ia porte déjà « agence automatisation IA ». Question à Simon : fusionnes-tu #205 et #256 ? |
| D9 comparatif formateur-ia | **bloquée** : le title prescrit mettrait « formation ia » (9 900, cible /formations) sur le comparatif. Question à Simon : le comparatif doit-il porter « formation ia » malgré la cible /formations ? |
| J9, K3 | [#270](https://github.com/virtuoseweb/waimia-web/pull/270) (hermes-agent, « hermes ia ») et [#269](https://github.com/virtuoseweb/waimia-web/pull/269) (crm-scoring-routing, « CRM IA ») ; preuve en cours. |
| S93 formulaires à deux champs | **livrée** : [#210](https://github.com/virtuoseweb/waimia-web/pull/210) CI verte sur 2011e249, e2e sur build servi (deux champs, aucune identité dans le POST, `_t` conservé) ; 5 pages à formulaire, CTA 424 à 447 px ; 0 débordement et 0 erreur JS sur les 322 pages du build. |
| G1 à G5 netlinking et GEO | [#272](https://github.com/virtuoseweb/waimia-web/pull/272) : brouillons sous `docs/seo/netlinking/` et `docs/seo/geo-tracking.csv` ; rien d'envoyé ; **livrées** : CI verte sur 3b952198 (tâches sans page cible). |
| Reclassement du 6/12 au soir | 29 lignes « tâche de Simon » vérifiées contre la colonne Qui de R2 (toutes « Simon ») et 2 lignes « routine » (S100, S103) : **écartées**, source R2-backlog.md ligne par ligne. M9 (Qui vide) : **bloquée**, compte Ahrefs. L12 : **bloquée** (rh livrée, startup-logiciel attend #233). O1, O5, O6, R8 (#226), S35 (#198, #208), K7, N3 (#263), S3, S26 (#256), S30 (#233) : **bloquées**, fichier possédé par la PR nommée. Mention « livrée, en attente de fusion » retirée des lignes bloquées. |
| R4, R6 (vague 2) | R4 **en PR** [#274](https://github.com/virtuoseweb/waimia-web/pull/274) (section Bordeaux, référencement et site web) ; R6 partie Shopify **en PR** [#275](https://github.com/virtuoseweb/waimia-web/pull/275), partie WordPress **bloquée** par #257. Preuves sur build servi en attente. |
| K6, S17, S58 (vague 2) | **en PR** : K6 [#277](https://github.com/virtuoseweb/waimia-web/pull/277), S17 [#278](https://github.com/virtuoseweb/waimia-web/pull/278), S58 [#276](https://github.com/virtuoseweb/waimia-web/pull/276). Preuves sur build servi en attente (boucle 6). |
| P6, F3, P7 | P6 et F3 **en PR** [#279](https://github.com/virtuoseweb/waimia-web/pull/279) (check-internal-mesh : règles 21.6 et 7.5 en avertissements, 16 tests) ; P7 dans ce registre : `26-indexation-a-demander.md` (16 pages pour Simon, S88). Sans page cible : livrées dès la CI verte. |
| A8, P2, R5, R7, S1, S5, S10, S101 | A8 **écartée** (R2 : 0 lien entrant cassé). **Bloquées** : R7, S5 (gabarit G8 dans page-recipes, #226) ; P2 (#232, #238, #256, #278) ; R5 (3 semaines, le 14/12) ; S10 (fin de phase 1, date à fixer par Simon) ; S101 (#273, #278, title figé au 27/12) ; S1 (export Ahrefs des concurrents à fournir). |
| B2, R9 | B2 **en PR** [#280](https://github.com/virtuoseweb/waimia-web/pull/280) (bloc « À la une », 10 liens, accueil et /ressources). R9 **écartée** : l'étiquette « Bibliothèque » / « Sur waimia · N » existe déjà dans la fiche du catalogue. |
| S2, S47, S77 | **Bloquées** (lignes mixtes) : pages libres en PR, les autres attendent les fusions. S2 : [#281](https://github.com/virtuoseweb/waimia-web/pull/281) (modèle Claude, refonte, tarifs). S47 : [#282](https://github.com/virtuoseweb/waimia-web/pull/282) (accueil, agents open source, facture électronique). S77 : aucune page libre, l'accueil est dans #282. |
| P4 | **Bloquée** : la condition « sans lien externe » n'a aucune donnée dans le dépôt ; la plus ancienne des 17 actualités date du 24/10/2026, la règle serait sans effet avant le 22/01/2027. Question posée : impressions GSC seules avec exceptions à la main, ou export Ahrefs ? |
| K5 | **En PR** [#283](https://github.com/virtuoseweb/waimia-web/pull/283) : guide « Mode agent ChatGPT et agents Claude ». Le mode agent a disparu au profit de ChatGPT Work (aide OpenAI relue le 7/12) ; la requête reste portée par le title, le H1 et le premier paragraphe. |
| S60 | **Bloquée** (ligne mixte) : 27 idées OPSC appliquées sur 20 pages, [#284](https://github.com/virtuoseweb/waimia-web/pull/284) (18 pages) plus #281 et #282 ; 213 idées attendent les fusions ou la fin du délai de 3 semaines. Passée à **livrée** le 7/12 au soir, après le lot E (#315 à #318). |
| B3, D7, K4, D8 outils et guide factures | [#273](https://github.com/virtuoseweb/waimia-web/pull/273) : pages outils épaissies, charte (règlement (UE) 2026/1744 relu sur EUR-Lex), comparatif d'outils de factures ; preuve en cours. |

## Inventaire R2

Une ligne par tâche dans l'un des états du goal : `24-tri-R2.tsv` (281 lignes). Décompte du 7/12 au soir (après #293 à #296) : 118 livrées, 93 bloquées avec leur dépendance ou leur question, 55 écartées avec leur source, 14 à faire, 1 en PR (P7, via #260). Le décompte du tri initial du 6/12 au soir (8 livrées, 75 à faire) est périmé. Ce fichier fait foi pour l'état ; ce registre garde les décisions et les preuves.

Les 227 tâches de R2 sont classées une par une dans `23-inventaire-R2.md` (254 lignes, C et E éclatées) : état, preuve lue, ordre §6. C'est la liste de travail du goal ; ce registre-ci garde les décisions et les PR.

## Ajouts du 6/12 au soir

| Tâche | État |
|---|---|
| J7, L10 concurrents | PR #235 (accord de Simon) : wearetandem.ai, claudeagency.fr, ziema.fr ; GENIAL, IA4OPS, Do Ingenia après lecture de l'annexe J |
| S49 IA agentique | PR #237, CI verte : section sourcée (Anthropic, « Building effective agents ») ; ancre depuis `services/agents-ia` après #228 |
| A4, A6 | questions reposées à Simon avec leur source (P04 l. 257 et l. 310) |
| S6 dates et avis | bloquée : dates de session et avis réels à fournir, rien d'inventé. Question à Simon : quelles dates de session et quels avis clients réels (avec accord) publier ? |

## Créations L.4 (S72), classement du 6/12

Source : annexe L, L.4 (A09). Contrôle d'existence sur `origin/main` (chemin complet de collection et de page) : aucune des 27 n'existe. Aucune n'est planifiée au calendrier de la routine (`urlCible` et `requeteCible` croisées). Chaque création ajoute sa ligne à `docs/seo/carte-thematique-waimia.csv`, qui est dans #234 : la ligne est portée dans la PR de la page et ajoutée à la carte après fusion de #234.

| # | Page | État |
|---|---|---|
| 1 | `guides/prix-claude` | en PR (CI verte sur 7ee7f64b, preuve du build seul de #253 en cours) : D24 validé le 6/12 ; le hub est porté par `guides/claude-fonctionnalites-pme`, sans nouvelle URL : PR [#253](https://github.com/virtuoseweb/waimia-web/pull/253) (voir S41) |
| 2 | `guides/claude-desktop` | PR [#240](https://github.com/virtuoseweb/waimia-web/pull/240) ; CTA bas 567 px ; preuve sur build servi (`proof/l4-guides`, avec #236) : requête dans title, H1 et 1er paragraphe OUI ; GF-1 390×844 OK, débordement 0, 0 erreur JS ; portes head, seo, static-quality, silos, emdash, ai-tells, news à 0 ; hero SVG dédié (moteur B) ajouté après un rouge CI `check-hero-illustrations` ; CI verte sur le dernier head `38ae3f48` (Build, SEO, E2E) ; livrée, en attente de fusion : ordre #236, puis #240, #241, #242, #243, #244, #245 |
| 3 | `guides/claude-api` | PR [#241](https://github.com/virtuoseweb/waimia-web/pull/241) ; CTA bas 545 px ; preuve sur build servi (`proof/l4-guides`, avec #236) : requête dans title, H1 et 1er paragraphe OUI ; GF-1 390×844 OK, débordement 0, 0 erreur JS ; portes head, seo, static-quality, silos, emdash, ai-tells, news à 0 ; hero SVG dédié (moteur B) ajouté après un rouge CI `check-hero-illustrations` ; CI verte sur le dernier head `4946ca83` (Build, SEO, E2E) ; livrée, en attente de fusion : ordre #236, puis #240, #241, #242, #243, #244, #245 |
| 4 | `services/developpement-sur-mesure` | bloquée, question à Simon : quelle offre la page vend-elle (périmètre, délais, fourchette de prix à inscrire dans `src/data/pricing.ts`), et quels projets livrés peut-elle citer ? |
| 5 | `formations/ia-entreprise` | bloquée, question à Simon : programme, durée, format, prix et financement (OPCO, Qualiopi ?) de cette formation |
| 6 | `services/agent-vocal-ia` | bloquée, question à Simon : Waimia vend-il des agents vocaux, avec quel outil, quel prix et quelle preuve ? |
| 7 | `guides/installer-claude-code` | PR [#242](https://github.com/virtuoseweb/waimia-web/pull/242) ; commandes recoupées avec code.claude.com/docs/en/setup.md ; débordement de 383 px trouvé puis corrigé (règle `pre` étendue à `editorial-prose`) ; lien depuis `claude-code-entreprise` ; CTA bas 591 px ; preuve sur build servi (`proof/l4-guides`, avec #236) : requête dans title, H1 et 1er paragraphe OUI ; GF-1 390×844 OK, débordement 0, 0 erreur JS ; portes head, seo, static-quality, silos, emdash, ai-tells, news à 0 ; hero SVG dédié (moteur B) ajouté après un rouge CI `check-hero-illustrations` ; CI verte sur le dernier head `ed0c7800` (Build, SEO, E2E) ; livrée, en attente de fusion : ordre #236, puis #240, #241, #242, #243, #244, #245 |
| 8 | `services/erp-crm-sur-mesure` | bloquée : dépend de 4, même question à Simon que n° 4 ; à distinguer de `comparatifs/crm-sur-mesure-vs-crm-du-marche` (requête « crm sur mesure » au calendrier, W42) |
| 9 | `formations/agents-ia` | bloquée : dépend de 5, même question à Simon que n° 5 |
| 10 | `blog/agent-ia-gratuit` | PR [#243](https://github.com/virtuoseweb/waimia-web/pull/243) ; faits recoupés (claude.com/pricing, conditions grand public Anthropic Europe, n8n.io/pricing) ; CTA bas 686 px ; preuve sur build servi (`proof/l4-guides`, avec #236) : requête dans title, H1 et 1er paragraphe OUI ; GF-1 390×844 OK, débordement 0, 0 erreur JS ; portes head, seo, static-quality, silos, emdash, ai-tells, news à 0 ; hero SVG dédié (moteur B) ajouté après un rouge CI `check-hero-illustrations` ; CI verte sur le dernier head `e15eabc8` (Build, SEO, E2E) ; livrée, en attente de fusion : ordre #236, puis #240, #241, #242, #243, #244, #245 |
| 11 | `guides/installer-n8n` | PR [#245](https://github.com/virtuoseweb/waimia-web/pull/245) ; faits recoupés sur docs.n8n.io (installation en une ligne, 3.0 hors npm) ; preuve sur build servi `WAIMIA_INTERNAL_TOOLS=0` : requête OUI dans title, H1, 1er paragraphe ; GF-1 OK, CTA bas 592 px ; 21 étapes du CI à 0 ; CI verte sur le dernier head `000f2928` (Build, SEO, E2E) ; livrée, en attente de fusion : ordre #236, puis #240, #241, #242, #243, #244, #245 |
| 12 | `ressources/templates-n8n` + 10 modèles | bloquée : dépend de 11 (#245) et demande un nouveau gabarit programmatique (tâche dédiée DS, AGENTS.md). Question à Simon : ouvres-tu la tâche DS du gabarit « modèle n8n » et quels 10 modèles publier ? |
| 13 | `outils/calendrier-sorties-claude` | **bloquée** (critère CTA) : PR [#259](https://github.com/virtuoseweb/waimia-web/pull/259) ; 100 lignes datées et sourcées (relevé du 6/12, lignes appuyées sur un index tiers seul exclues) ; hero SVG dédié (lunes) ; preuve sur build servi : 20 portes 0 rouge, « sorties de claude » OUI ×3, GF-1 390 débordement 0, 0 erreur JS ; CTA du hero : gabarit outil sans CTA (premier CTA en bas de page, comme `calculateur-roi-ia` à 965 px en production), `quickCall` de #236 à activer sur la route outils après #236 et #259 ; question à Simon : fusionnes-tu #236 ? La PR de suivi `quickCall` sur la route outils part ensuite |
| 14 | `outils/prix-llm-pme` | **bloquée** (critère CTA) : PR [#258](https://github.com/virtuoseweb/waimia-web/pull/258) ; prix API de 8 modèles relevés le 6/12 sur les pages des éditeurs (Anthropic, OpenAI, Google, Mistral), contradictions de sources dites dans la page ; simulateur de coût mensuel ; hero SVG dédié (robinets) ; preuve sur build servi : 20 portes 0 rouge, « prix des llm » OUI ×3, GF-1 390 débordement 0, 0 erreur JS ; CTA à 1242 px pour la même raison que n° 13, même suite ; question à Simon : fusionnes-tu #236 ? La PR de suivi `quickCall` sur la route outils part ensuite |
| 15 | `guides/automatisation-comptable` | PR [#244](https://github.com/virtuoseweb/waimia-web/pull/244) ; calendrier et « aucune sanction en 2026 » recoupés (communiqué n° 980, Service-Public A18953) ; preuve sur build servi : requête OUI ×3 ; GF-1 OK, CTA bas 613 px ; 21 étapes du CI à 0 ; CI verte sur le dernier head `2817d484` (Build, SEO, E2E) ; livrée, en attente de fusion : ordre #236, puis #240, #241, #242, #243, #244, #245 |
| 16 | `blog/remplacer-excel-par-une-application` | bloquée : dépend de 4, même question à Simon que n° 4 |
| 17 | `ressources/exemples-landing-pages` | bloquée, question à Simon : quelles landing pages réelles (clients ou Waimia) peut-on montrer, avec leur accord ? |
| 18 | `secteurs/juridique` | **livrée** : #303 (3fa3f076), en production le 7/12. |
| 19 | `secteurs/rh-recrutement` | **livrée** : #303 (3fa3f076), en production le 7/12. |
| 20 | `secteurs/immobilier` | **livrée** : #309 (f8b8c74c), en production le 7/12 (CTA à 823 px). |
| 21 | `blog/meilleure-ia-pour-coder` | PR [#246](https://github.com/virtuoseweb/waimia-web/pull/246) ; Cursor devenu Grok Build (annonce du 30/11/2026) et fin de Gemini CLI pour les comptes personnels (18/06/2026) recoupés ; hero SVG dédié (curling) ; preuve sur build servi `WAIMIA_INTERNAL_TOOLS=0` : requête OUI dans title, H1, 1er paragraphe ; GF-1 390×844 OK, CTA bas 588 px, débordement 0, 0 erreur JS ; 20 étapes du CI à 0 ; CI verte sur le dernier head `2aff44a1` (Build, SEO, E2E) ; livrée, en attente de fusion ; fusion après #245 |
| 22 | `blog/ia-pour-powerpoint-entreprise` | PR [#247](https://github.com/virtuoseweb/waimia-web/pull/247) ; add-in Claude pour PowerPoint et bascule Microsoft du 9/12/2026 recoupés ; Gamma écarté (403) ; hero SVG dédié (papier peint) ; preuve sur build servi : requête « ia pour powerpoint » OUI ×3 ; GF-1 OK, CTA bas 653 px ; 20 étapes du CI à 0 ; CI verte sur le dernier head `45350bf1` (Build, SEO, E2E) ; livrée, en attente de fusion ; fusion après #246 |
| 23 | `blog/claude-cowork-vs-claude-code` | PR [#248](https://github.com/virtuoseweb/waimia-web/pull/248) ; fusion de Cowork et du chat en un seul Claude (16/09/2026) recoupée ; hero SVG dédié (piano) ; preuve sur build servi : requête OUI ×3 ; GF-1 OK, CTA bas 621 px ; 20 étapes du CI à 0 ; CI verte sur le dernier head `29b018ac` (Build, SEO, E2E) ; livrée, en attente de fusion ; fusion après #247 |
| 24 | `blog/dust-vs-agent-sur-mesure` | PR [#249](https://github.com/virtuoseweb/waimia-web/pull/249) ; prix et plafonds recoupés sur dust.tt/home/pricing et claude.com/pricing ; hero SVG dédié (taxi et capot) ; preuve sur build servi : requête OUI dans title, H1, 1er paragraphe (H1 et chapeau corrigés pour la forme exacte) ; GF-1 OK, CTA bas 621 px ; 20 étapes du CI à 0 ; CI verte sur le dernier head `44e0759a` (Build, SEO, E2E) ; livrée, en attente de fusion ; fusion après #248 |
| 25 | `blog/limova-avis-alternative` | PR [#251](https://github.com/virtuoseweb/waimia-web/pull/251) ; chaque affirmation renvoie à une page publique de Limova (CGV du 2/12/2026, tarifs, offres, FAQ, confidentialité), faits clés recoupés ; rien testé, dit dans le texte ; hero SVG dédié (cabine d'essayage) ; preuve sur build servi : requête OUI ×3 ; GF-1 OK, CTA bas 621 px ; 20 étapes du CI à 0 ; CI verte sur le dernier head `35363676` (Build, SEO, E2E) ; livrée, en attente de fusion ; relecture de Simon recommandée (concurrent nommé) ; fusion après #250 |
| 26 | `blog/automatiser-veille-claude-n8n` | PR [#250](https://github.com/virtuoseweb/waimia-web/pull/250) ; nœuds lus sur docs.n8n.io, prix Haiku et Sonnet 5.5 recoupés ; pas de cannibalisation avec `veille-reglementaire-automatisee-pme` ; hero SVG dédié (lentille) ; preuve sur build servi : requête « automatiser veille » au mot près (« automatiser sa veille ») dans title, H1, 1er paragraphe ; GF-1 OK, CTA bas 627 px ; 20 étapes du CI à 0 ; CI verte sur le dernier head `d8e92ba5` (Build, SEO, E2E) ; livrée, en attente de fusion ; fusion après #249 |
| 27 | Claude en panne (test de 3 mois, chap. 25.4) | **livrée** : #307 (bf5de679), en production le 7/12 (CTA à 589 px) ; mesure GSC du test le 7/03/2027 (`docs/state/28-test-claude-en-panne.md`). |

Cadence de L.4 : 3 publications par semaine. Les PR de création s'ouvrent dans l'ordre, la fusion suit le registre.

### Pages en production à corriger, trouvées pendant les créations L.4 (6/12)

| Page | Constat sourcé | Échéance |
|---|---|---|
| `comparatifs/claude-code-vs-cursor` | Cursor est devenu Grok Build le 30/11/2026 ; `cursor.com/pricing` redirige (308) vers `grok.com/pricing` ; les offres Cursor citées sont fermées aux nouveaux clients | déjà fausse |
| `blog/claude-microsoft-copilot-pme` | écrit « coupé par défaut » ; learn.microsoft.com (copilot-anthropic-apps) : au 9/12/2026, Claude activé pour tous les utilisateurs des tenants sans choix, déjà actif par défaut pour les tenants UE créés après le 25/03/2026 | 9/12/2026 |
| `blog/relance-factures-impayees-automatique-pme` | cite l'article L441-10 « en vigueur jusqu'au 1er janvier 2027 » : texte à relire sur Légifrance (403 en curl) | 1/1/2027 |

## Mesures de clôture à porter (avis du 6/12)

- Requête cible dans title, H1 et premier paragraphe, mesurée le 6/12 sur le build réuni `proof/s94-s61` : « chatgpt dots » (S46) et « agent ia » (S49) présentes dans les trois ; « risques claude pme » sous la forme « Risques de Claude en PME » ; « mods claude code » dans le title et le H1, « Un mod Claude Code » dans le premier paragraphe. GF-1 390×844 : 6 pages sur 6 avec CTA entre 590 et 653 px, 0 débordement, 0 erreur JS (commentaires de #237, #238, #239).
- S61 : le CTA des deux articles touchés passe avec #236 (S94) ; fusion de #239 après #236. `/mentions-legales` n'a pas de CTA, par choix : page légale.

## Lots du 7/12 (autorisation totale de Simon)

| PR | Contenu | Production |
|---|---|---|
| #288 (75dd5b94) | outils : bouton d'appel de 15 min dans le héros (L.4 n° 13 et 14) | contrôlée le 7/12 |
| #289 (f657fb44) | lot D : grappe RH, fusions avec 301, contenus commerciaux | contrôlée le 7/12 |
| #290 (b4f1e405) | lot E : prix non animés (L7), texte visible sans JS (S18), lien Gemini (D11) | contrôlée le 7/12 : « 999 € HT » fixe |
| #291 (6fbbc037) | vague F : L11, L12, F2, S32, H1, O7, S104, C6, J1, K2, K8, M8, S35, S20 ; R5 en partie, Q6 en partie, F1 avancée | contrôlée le 7/12 dans Chrome : 301 servies, CTA de `/agence` et des cas clients, `data-cta-intent`, champs `besoin` et `budget`, ancre `#max-ou-team` |

Preuves de #291 sur le build de production servi (4cff09a1) : GF-1 390×844 sur 321 pages, 27 KO contre 40 sur la base, 0 nouveau ; 30 portes du job CI à 0 ; débordement nul à 1440 et 390 sur 321 pages ; e2e 86 passés ; envoi du formulaire intercepté ; revue indépendante sans défaut bloquant (retouches : liste d'intentions unique, mesure Umami documentée dans `docs/mesure-des-leads.md`, rupture de série `cta_audit` au 7/12).

Décisions prises dans la vague F :
- `cta_intent` par défaut : comparatif = outil ; actualité du silo Claude = formation ; silo formation = formation ; slug n8n = n8n ; silo web ou applications = projet-dev ; silo Claude = outil ; silos automatisation, agents, commercial, acquisition = prestataire ; sinon comprendre.
- Guides et comparatifs : champ présent, rendu par intention non branché (passent par `SectionsRenderer`). Suivi à ouvrir si la mesure Umami des billets le justifie.
- Hub Claude : la phrase « Anthropic ne publie pas de grille en euros » contredisait le tableau en euros affiché en France ; réécrite (page tarifs en dollars HT, prix affiché en euros TTC en France, crédits en dollars).
- F1 : pas de lien « Managed Agents » vers une base documentaire (le texte parle de fichiers de bac à sable et de mémoire d'agent).

## Lots du 7/12, suite (#292 à #308)

| PR | Contenu | Production |
|---|---|---|
| #292 (6d50345a) | Q6, K2 : historique des prix de Claude en 2026 dans le hub ; « ia service client » dans le H1 de support-sav | fusionnée le 7/12 |
| #293 (5f236253) | S39 : accueil centré sur la preuve | fusionnée le 7/12 |
| #294 (d90b3638) | S2 : questions de recherche en H2 et FAQ | fusionnée le 7/12 |
| #295 (56131016) | S47, S77 : champ lexical K.4.2 et mots M.2 sur 10 pages | fusionnée le 7/12 |
| #296 (89a41f90) | S75, S101 : application métier resserrée, comparatif Power Apps / ERP-CRM / sur mesure | fusionnée le 7/12 |
| #297 (5f519c06) | O1, R8 : gabarits G1 à G11, contrôles de gabarit et de similarité | fusionnée le 7/12 |
| #298 (78a6dc85), #299 (d9e4f718) | S90, S60 lots B et A : requête S45 dans title, H1 et intro de 45 pages | fusionnées le 7/12 |
| #300 (4b138a5d) | S61 partie 2 | contrôlée le 7/12 |
| #301 (5ab721b2) | F1 | contrôlée le 7/12 |
| #302 (375ff9b2) | S71 : piliers et sous-piliers (`PILLAR_GROUPS`) | contrôlée le 7/12 |
| #303 (3fa3f076) | L.4 n° 18 et 19 : secteurs juridique et RH-recrutement | contrôlée le 7/12 |
| #304 (9db1c048) | S90 lot C : méthode, manifeste, cas clients, cas d'usage, hubs ressources | contrôlée le 7/12 (8 pages) |
| #305 (25e9e7cd) | S5 / R7 n° 1 : meilleur CRM pour PME, gabarit G8, illustration de hero | contrôlée le 7/12 : CTA à 612 px |
| #306 (dd38c304) | O5 : six lead magnets au gabarit G5 | contrôlée le 7/12 : 6 pages, CTA entre 424 et 565 px |
| #307 (bf5de679) | S7 / L.4 n° 27 : Claude en panne et test de 3 mois | contrôlée le 7/12 : CTA à 589 px |
| #308 (4d9be331) | DS : CTA dans les heros de hub, utilitaires et listes ; ledes resserrées (S90) | contrôlée le 7/12 : 14 pages, CTA entre 545 et 822 px |
| #309 (f8b8c74c) | L.4 n° 20 : secteur immobilier | contrôlée le 7/12 : CTA à 823 px |
| #310 (aee370d1) | O6 : hubs au gabarit G9 ; title et H1 de /services sur « prestataire ia » | contrôlée le 7/12 : 5 hubs, CTA entre 567 et 822 px, un `CollectionPage` et un `ItemList` chacun |
| #311 (8f85dd28) | S27 : RGAA, contrastes paper-3, eeat-panel et comparison-duo, étiquette de la newsletter | contrôlée le 7/12 : 0 contraste en échec sur 3 gabarits, aux deux tailles |
| #312 (7a6385e7) | S90 lot D : /tarifs, /technologies, /services/sur-mesure-headless | contrôlée le 7/12 : 3 pages complètes, CTA à 605, 703 et 523 px |
| #315 (7e83952d) | S90, S60 lot E1 : 11 articles du blog (règle des 3 semaines levée par Simon le 7/12) | contrôlée le 7/12 : 28 requêtes présentes sur 34, 6 écartées avec raison ; GF-1 0 KO sur 11 |
| #316 (ac941912) | S90, S60, S79 lot E3 : 13 pages services, /implantations, /tarifs/marketing-digital | contrôlée le 7/12 : 26 requêtes sur 26 ; GF-1 0 KO sur 15 |
| #317 (387c4cb1) | S90, S60, S79 lot E2 : 12 pages ressources | contrôlée le 7/12 : 15 requêtes présentes, 9 écartées avec raison ; GF-1 0 KO sur 12 |
| #318 | S90 : title de ai-act-article-50, retour de la requête S45 sortie avec #315 | voir la ligne S90 du TSV |
| #320 (1e3a883b) | D6 : title de /formations/claude-code sans jeton de prix | contrôlée le 7/12 : title servi, CTA à 547 px |
| #321 (1e1e3ee4) | R5 : « prix site internet » dans le title de /tarifs/marketing-digital, avec le bénéfice S79 | contrôlée le 7/12 : title servi, CTA à 806 px |
| #322 | S101, 2e page : guide factures fournisseurs (conservation, valeur probante, formats, fraude), sources officielles | voir la ligne S101 du TSV |

Instrument GF-1 élargi le 7/12 : le premier CTA est cherché parmi `a.btn` et `a.u-pill-cta`. Avant, les boutons pilule du héros du manifeste étaient ignorés, et la page était comptée KO à tort.

État au soir du 7/12 : les 281 lignes du TSV sont dans l'un des trois états (133 livrées, 93 bloquées, 55 écartées). S90 est bloquée par la fenêtre de 3 semaines pour 18 pages, avec la même question que S60. 13 pages sont écartées, chacune avec sa raison (voir la ligne S90 du TSV).

Lot E (7/12, après la réponse de Simon « Non, passe maintenant » sur la règle des 3 semaines) : #315 à #318. S90, S60 et S79 passent à « livrée ». Les 281 lignes : 136 livrées, 90 bloquées, 55 écartées. Puis, Simon ayant étendu la levée à D3, D5, D6, R5 et S101 (« Oui, passe maintenant ») : D3 et D5 déjà couvertes par #316, D6 (#320), R5 (#321), S101 (#322). Les 281 lignes : 141 livrées, 85 bloquées, 55 écartées. Le 7/12 au soir, Simon a répondu aux 38 questions (`docs/state/25-reponses-simon-2026-12-07.md`) : 9 tâches passent à « écartée » sur sa décision (A5, P5, S72, E12, J5, L9, M7, Q7, S10), 66 sont débloquées et à exécuter (question soldée, réponse en colonne raison), 10 restent bloquées sur une dépendance nommée (photo de Simon : O3, S16, S37, S95 ; YouTube : S22 ; exports Ahrefs : S1, M9, S34, S83 ; export Semrush : S57). Les 281 lignes : 141 livrées, 76 bloquées, 64 écartées. Trois PR seront fusionnées par Simon lui-même, à sa demande : H2 (`pricing.ts`), S92 (relance J+3), J6 et S4 (avis d'outils). Mesure de production après fusion : 306 requêtes S45, 270 complètes, 21 pages non servies (301 ou pages légales), 15 écartées avec raison ; S60 : 86 idées présentes, 22 écartées avec raison ; GF-1 de production à 390×844 sur 325 pages : 0 débordement, 0 erreur JS.

## Ordre 1 à 8 du goal : état de chaque étape (7/12 au soir)

| Étape | État | Preuve |
|---|---|---|
| 1. Finir S90 (#214 à #223) | **livrée** : #214 à #223, lots A à E (#304, #312, #315 à #318) et O6 (#310) en production. 270 requêtes S45 complètes sur 306, 21 pages non servies, 15 écartées avec leur raison. | ligne S90 du TSV |
| 2. PR keywords.json (`22-keywords-alignement-s45.md`) | **livrée** : #224 (38 requêtes), puis #291 (K8, M8). En production, `keywords.json` donne « agence automatisation ia » à `/services/systemes-operationnels-ia`. | lignes I1, K8, M8 |
| 3. « agence automatisation ia » | Arbitré par Simon le 6/12 (`20-goal-seo-geo-conversion.md`, ligne 4) : la requête **reste** sur `systemes-operationnels-ia` (annexe M, M.10), et `automatisations` garde « automatisation des processus ». En production le 7/12 : le title de `systemes-operationnels-ia` est « Agence automatisation IA : workflows, agents, audit gratuit ». Le title et le H1 de `automatisations` ne la portent pas : elle n'y apparaît que dans la FAQ qui distingue les deux pages. Pas de cannibalisation. | D5, S90 silo S3 |
| 4. S76, S79, S80, S81, S82, S104, S75, S63 | livrées : S76 (#254), S80 (#227), S81 (#232), S82 (#229), S104 (#291), S75 (#228, #296), S63 (#233). S79 livrée (#231, puis #316 et #317 pour les 2 dernières pages, règle des 3 semaines levée le 7/12). | TSV |
| 5. S65, S66, S67, S71 | livrées : #234, #256, #257, #302 | TSV |
| 6. S46, S61, S70 | S46 livrée (#238), S61 livrée (#239, #300). S70 **écartée** : aucune requête partagée dans l'export GSC du 5/12, donc la condition « si GSC confirme » n'est pas remplie et rien n'est redirigé. | TSV |
| 7. S49 | livrée (#237) | TSV |
| 8. 27 créations L.4 | 19 livrées et en production (CTA entre 545 et 823 px) ; 8 **bloquées** (faits ou accès à fournir par Simon, question posée sur chaque ligne). S41 livrée (#253) après la validation de D24 par Simon le 6/12. | lignes L4-01 à L4-27 |

## Vérification des livrées (7/12 au soir)

Contrôle refait dans la session, sur toutes les lignes « livrée » du TSV :

- **PR.** Les 80 PR citées par les 133 livrées sont fusionnées. Leur CI est verte sur le dernier head : 73 avec Build, SEO et E2E en succès, 7 avec 4 succès et 1 job sauté. Aucun échec.
- **GF-1 en production (waimia.com, 390×844).** Sur 325 pages : 314 OK, 0 débordement, 0 erreur JS, un H1 visible par page. Les 11 KO sont sans CTA au-dessus de la ligne de flottaison :
  - pages légales : CGV, mentions légales, confidentialité ;
  - /contact, /plan-du-site, /sources-methodologie ;
  - les 3 pages /bienvenue (après inscription) ;
  - /equipe/simon-beros ;
  - le questionnaire /ressources/diagnostics/maturite-ia.

  Aucune n'est la cible d'une ligne livrée.
- **L.4.** Les 19 créations livrées répondent en production :
  - 18 dans ce relevé : CTA entre 545 et 803 px, 0 débordement, 0 erreur JS ;
  - /secteurs/immobilier, contrôlée après #309 : CTA à 823 px.
- **S90 en production** (requête S45 dans le title, le H1 et le premier paragraphe, HTML servi, 0 page « Vercel Security Checkpoint »). Sur 306 requêtes, 31 pages présentes sont incomplètes. Toutes sont couvertes par la ligne S90 : 18 bloquées par la fenêtre de 3 semaines, 13 écartées avec leur raison. Ces 18 pages ont été reprises ensuite par le lot E (#315 à #318), voir « Lots du 7/12, suite ». Les livrées qui citent ces pages ont une autre cible, vérifiée dans le HTML de production :
  - R4 : section « Agence de référencement et site web à Bordeaux » ;
  - K2 : title et H1 de /cas-usages/support-sav ;
  - S32 : « Wimea » sur /agence ;
  - B2 : bloc « À la une » sur l'accueil et /ressources ;
  - J1 : dépannage dans le guide Claude in Chrome.

## Lots du 7/12 après les réponses de Simon (#325 à #333)

| PR | Tâches | État | Preuve |
|---|---|---|---|
| #325 | D12 | en production | énoncé d'entité, sameAs LinkedIn et France Num, knowsAbout ; JSON-LD et /llms.txt lus sur waimia.com |
| #326 | A3 (brain-circuit) | en production | 410 et `X-Robots-Tag: noindex` servis, e-mail de bienvenue repointé |
| #327 | B1 | en production | menu à 6 entrées ; GF-1 390 sur la production : 12 KO sur 325 (11 connus et brain-circuit en 410, voulu) |
| #328 | O4 (7 cas) | en production | 0 KO sur 7 ; restent Createca, Izakaya (lot en cours) |
| #329 | E2, E4, E5, J4, K1, L4-04, L4-06, L4-08, L4-16, L5, L6, L8, M6 | en production | build servi fc6f7a62 : 334 pages, aucun KO nouveau, 0 rouge ; production : 11 requêtes sur 11, 0 KO sur 9. L5 reste bloquée (capture et chiffres réels) |
| #330 | S92 | PR ouverte, CI verte, fusion par Simon | 32 tests node, build servi e16c752e sans KO nouveau ; `RELANCE_SECRET` à créer |
| #331 | A3 (doublons) | en production | 3 routes 301 servies vers /formations, /audit-ia-pme, /conformite-ia |
| #332 | S38, S68 | en production | « agence geo » au title, H1 et premier paragraphe de referencement-ia |
| #333 | D10, S48 | en production | 6 requêtes villes sur 6, 0 KO sur 4 ; 10 pages villes avec la section formation (Qualiopi d'Akigora) |

Ordre de fusion tenu : #325, #326, #327, #328, #329, #331, #332, #333 ; #330 attend Simon.

## État par tâche, une ligne par tâche (tiré de `24-tri-R2.tsv`, régénéré à chaque mise à jour)

Ce tableau est généré depuis le TSV : la raison et la question de chaque ligne sont dans le TSV et dans R3. 281 tâches : 205 livrées, 6 bloquées, 70 écartées.

| Tâche | État | PR |
|---|---|---|
| A1 | écartée | – |
| A2 | écartée | – |
| A3 | livrée | #326, #331 |
| A4 | livrée | #341 |
| A5 | écartée | – |
| A6 | livrée | #355 |
| A7 | écartée | – |
| A8 | écartée | – |
| B1 | livrée | #327 |
| B2 | livrée | #280 |
| B3 | livrée | #273 |
| B4 | livrée | #343 |
| C1 | écartée | – |
| C2 | écartée | – |
| C3 | écartée | – |
| C4 | écartée | – |
| C5 | livrée | #238 |
| C6 | livrée | #291 |
| C7 | livrée | #289 (f657fb44, en production le 7/12) |
| C8 | livrée | #289 (f657fb44, en production le 7/12) |
| C9 | livrée | #289 (f657fb44, en production le 7/12) |
| C10 | livrée | #289 (f657fb44, en production le 7/12) |
| C11 | livrée | #342 |
| C12 | livrée | #342 |
| C13 | livrée | #351 |
| C14 | livrée | #289 (f657fb44, en production le 7/12) |
| C15 | livrée | #271 |
| C16 | livrée | #289 (f657fb44, en production le 7/12) |
| D1 | livrée | #268 |
| D2 | livrée | #266 |
| D3 | livrée | #267 ; #316 |
| D4 | livrée | #228 |
| D5 | livrée | #316 |
| D6 | livrée | #230 ; #228 ; #320 |
| D7 | livrée | #273 |
| D8 | livrée | #273 |
| D9 | livrée | #177 |
| D10 | livrée | #333 |
| D11 | livrée | #290 (b4f1e405, en production le 7/12) |
| D12 | livrée | #325 |
| D17 | écartée | – |
| D21 | écartée | – |
| E1 | livrée | #340 |
| E2 | livrée | #329 |
| E3 | livrée | #340 |
| E4 | livrée | #329 |
| E5 | livrée | #329 |
| E6 | écartée | #240 |
| E7 | livrée | #241 |
| E8 | écartée | #253 |
| E9 | livrée | #242 |
| E10 | livrée | #335 |
| E11 | livrée | #335 |
| E12 | écartée | – |
| E13-E24 | écartée | – |
| F1 | livrée | #291, #301 |
| F2 | livrée | #291 |
| F3 | livrée | #279 |
| G1 | livrée | #272 |
| G2 | livrée | #272 |
| G3 | livrée | #272 |
| G4 | livrée | #272 |
| G5 | livrée | #272 |
| H1 | livrée | #291 |
| H2 | livrée | #344 |
| H3 | livrée | #289 (f657fb44, en production le 7/12) |
| I1 | livrée | #224 |
| I2 | livrée | #349 |
| I3 | bloquée | #349 |
| J1 | livrée | #291 |
| J2 | écartée | – |
| J3 | écartée | – |
| J4 | livrée | #329 |
| J5 | écartée | – |
| J6 | bloquée | #339 |
| J7 | livrée | #235 |
| J8 | livrée | #230 |
| J9 | livrée | #270, #287 |
| K1 | livrée | #329 |
| K2 | livrée | #291, #292 |
| K3 | livrée | #269 |
| K4 | livrée | #273 |
| K5 | livrée | #283 |
| K6 | livrée | #277 |
| K7 | livrée | #289 (f657fb44, en production le 7/12) |
| K8 | livrée | #291 |
| L1 | livrée | #348 |
| L2 | livrée | #350 |
| L3 | livrée | #350 |
| L4 | écartée | – |
| L5 | écartée | #329 |
| L6 | livrée | #329 |
| L7 | livrée | #290 (b4f1e405, en production le 7/12) |
| L8 | livrée | #329 |
| L9 | écartée | – |
| L10 | livrée | #235 |
| L11 | livrée | #291 |
| L12 | livrée | #291 |
| L13 | livrée | #348 |
| L14 | livrée | #265 |
| M1 | livrée | #289, #291, #292 |
| M2 | livrée | #253 |
| M3 | écartée | – |
| M4 | livrée | #335 |
| M5 | livrée | #289 (f657fb44, en production le 7/12) |
| M6 | livrée | #329 |
| M7 | écartée | – |
| M8 | livrée | #291 |
| M9 | bloquée | – |
| N1 | livrée | #335 |
| N2 | livrée | #335 |
| N3 | livrée | #289 (f657fb44, en production le 7/12) |
| N4 | livrée | #335 |
| N5 | livrée | faf0f55e (C13) |
| N6 | livrée | #335 |
| N7 | livrée | #335 |
| N8 | livrée | #340 |
| N9 | livrée | #343 |
| O1 | livrée | #297 |
| O2 | livrée | #226 |
| O3 | écartée | – |
| O4 | livrée | #347, #363 |
| O5 | livrée | #306 |
| O6 | livrée | #310 |
| O7 | livrée | #291 |
| P1 | livrée | #228 |
| P2 | livrée | #289 (f657fb44, en production le 7/12) |
| P3 | livrée | #289 (f657fb44, en production le 7/12) |
| P4 | livrée | #341 |
| P5 | écartée | – |
| P6 | livrée | #279 |
| P7 | livrée | #260 |
| Q1 | livrée | #200 |
| Q2 | écartée | – |
| Q3 | écartée | – |
| Q4 | écartée | – |
| Q5 | écartée | – |
| Q6 | livrée | #291, #292 |
| Q7 | écartée | – |
| Q8 | livrée | – |
| R1 | écartée | – |
| R2 | écartée | – |
| R3 | écartée | – |
| R4 | livrée | #274 |
| R5 | livrée | #291 ; #321 |
| R6 | livrée | #289 (f657fb44, en production le 7/12) |
| R7 | livrée | #336 |
| R8 | livrée | #297 |
| R9 | écartée | – |
| S1 | livrée | #359 |
| S2 | livrée | #281, #294 |
| S3 | livrée | #289 (f657fb44, en production le 7/12) |
| S4 | bloquée | #339 |
| S5 | livrée | #305 |
| S6 | livrée | #340 |
| S7 | livrée | #307 |
| S8 | écartée | – |
| S9 | écartée | – |
| S10 | écartée | – |
| S11 | écartée | #207 |
| S12 | écartée | – |
| S13 | livrée | #225 |
| S14 | écartée | – |
| S15 | livrée | #226 |
| S16 | livrée | #364, #368 |
| S17 | livrée | #278 |
| S18 | livrée | #290 (b4f1e405, en production le 7/12) |
| S19 | livrée | #345 |
| S20 | livrée | #291 |
| S21 | livrée | #231 |
| S22 | écartée | – |
| S23 | écartée | – |
| S24 | écartée | – |
| S25 | livrée | #349 |
| S26 | livrée | #289 (f657fb44, en production le 7/12) |
| S27 | livrée | #311 |
| S28 | écartée | – |
| S29 | écartée | – |
| S30 | livrée | #289 (f657fb44, en production le 7/12) |
| S31 | écartée | – |
| S32 | livrée | #291 |
| S33 | écartée | – |
| S34 | livrée | #359 |
| S35 | livrée | #291 |
| S36 | livrée | #338 |
| S37 | livrée | #367 |
| S38 | livrée | #205, #332 |
| S39 | livrée | #293 |
| S40 | écartée | – |
| S41 | livrée | #253 |
| S42 | livrée | #205 |
| S43 | livrée | #240 |
| S44 | écartée | – |
| S45 | livrée | #205 |
| S46 | livrée | #238 |
| S47 | livrée | #294, #295, #296 |
| S48 | livrée | #333 |
| S49 | livrée | #237 |
| S50 | livrée | #245 |
| S51 | écartée | – |
| S52 | écartée | – |
| S53 | écartée | – |
| S54 | livrée | #288 (75dd5b94, en production le 7/12) |
| S55 | écartée | – |
| S56 | écartée | – |
| S57 | bloquée | #359 |
| S58 | livrée | #276 |
| S59 | livrée | #354, #356, #357 |
| S60 | livrée | #284 ; #281 ; #282 ; #315 ; #316 ; #317 ; #318 |
| S61 | livrée | #239, #300 |
| S62 | écartée | – |
| S63 | livrée | #233 |
| S64 | écartée | – |
| S65 | livrée | #234 |
| S66 | livrée | #256 |
| S67 | livrée | #257 |
| S68 | livrée | #205, #332 |
| S69 | livrée | #287 |
| S70 | écartée | – |
| S71 | livrée | #302 |
| S72 | écartée | #240-#251, #253, #258, #259 |
| S73 | livrée | #207 |
| S74 | écartée | – |
| S75 | livrée | #228, #296 |
| S76 | livrée | #254 |
| S77 | livrée | #282, #294, #295, #296 |
| S78 | livrée | #287 |
| S79 | livrée | #231 ; #316 ; #317 |
| S80 | livrée | #227 |
| S81 | livrée | #232 |
| S82 | livrée | #229 |
| S83 | écartée | – |
| S84 | écartée | – |
| S85 | livrée | #205 |
| S86 | écartée | – |
| S87 | écartée | – |
| S88 | écartée | – |
| S89 | écartée | – |
| S90 | livrée | #312 ; #310 ; #315 ; #316 ; #317 ; #318 |
| S91 | écartée | – |
| S92 | livrée | #330 |
| S93 | livrée | #210 |
| S94 | livrée | #236 |
| S95 | bloquée | #362 |
| S96 | livrée | #211 |
| S97 | livrée | #212 |
| S98 | livrée | #353 |
| S99 | livrée | #213 |
| S100 | écartée | – |
| S101 | livrée | #296 ; #322 |
| S102 | écartée | – |
| S103 | écartée | – |
| S104 | livrée | #291 |
| S105 | écartée | – |
| L4-01 | livrée | #253 |
| L4-02 | livrée | #240 |
| L4-03 | livrée | #241 |
| L4-04 | livrée | #329 |
| L4-05 | livrée | #340 |
| L4-06 | livrée | #329 |
| L4-07 | livrée | #242 |
| L4-08 | livrée | #329 |
| L4-09 | livrée | #340 |
| L4-10 | livrée | #243 |
| L4-11 | livrée | #245 |
| L4-12 | livrée | #346 |
| L4-13 | livrée | #259, #288 |
| L4-14 | livrée | #258, #288 |
| L4-15 | livrée | #244 |
| L4-16 | livrée | #329 |
| L4-17 | livrée | #352 |
| L4-18 | livrée | #303 |
| L4-19 | livrée | #303 |
| L4-20 | livrée | #309 |
| L4-21 | livrée | #246 |
| L4-22 | livrée | #247 |
| L4-23 | livrée | #248 |
| L4-24 | livrée | #249 |
| L4-25 | livrée | #251 |
| L4-26 | livrée | #250 |
| L4-27 | livrée | #307 |
