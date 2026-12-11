# Recommandations Ahrefs et Semrush du pack SEO : état sur le dépôt

Date : 11 décembre 2026. Branche `docs/goal-excellence-pages`. Fichier produit en lecture seule sur le dépôt et sur le Drive, sans connexion à Ahrefs ni à Semrush.

## Lecture

- **Sources** : dossier Drive du pack SEO (A01, A03, A04, A06, A08, P04, P05, R1). Les exports bruts (A01, A03, A04) contiennent peu de recommandations explicites ; les recommandations viennent surtout de A06 (annexe I), A08 (annexe K), P04 et P05.
- **États** : « faite » (preuve : fichier, ligne ou comptage relu ce jour), « à faire » (page et changement), « caduque » (raison), « à vérifier » (doute), « hors goal (notoriété) » (backlinks, annuaires, avis, netlinking, listicles).
- **Preuve « R2 »** : `docs/state/24-tri-R2.tsv` donne l'état et les PR (#nnn). Une ligne « R2 » sans autre preuve n'a pas été rejouée sur le build ; les lignes où j'ai relu le JSON de la page citent le title, le H1 ou le comptage.
- **Méthode des comptages** : sur `src/content/<collection>/<page>.json`, texte normalisé (minuscules, sans accents ni balises) ; « 0 occurrence » vaut pour l'expression exacte, pas pour ses synonymes.
- **Tâches de Simon** (compte outil, e-mail, décision) : classées « à faire » quand elles portent sur une recommandation d'outil et que R2 les a écartées du goal de l'agent ; elles sont hors du top 10 d'impact.

## Synthèse

| État | Nombre |
|---|---|
| faite | 79 |
| à faire | 15 |
| caduque | 11 |
| à vérifier | 20 |
| hors goal (notoriété) | 8 |
| **Total** | **133** |

| Outil | faite | à faire | caduque | à vérifier | hors goal (notoriété) | Total |
|---|---|---|---|---|---|---|
| Ahrefs | 25 | 9 | 6 | 10 | 2 | 52 |
| Semrush | 51 | 6 | 5 | 10 | 4 | 76 |
| Les deux | 3 | 0 | 0 | 0 | 2 | 5 |

Remarque : le total compte des lignes, pas des recommandations atomiques ; une ligne regroupe parfois des requêtes sœurs (par exemple « claude pro » et « claude max »). Le classement « Les deux » vaut pour les recommandations issues d'un croisement des deux outils (annexe K surtout).

## Les 10 « à faire » au plus fort impact (volumes et positions cités)

Classement par volume mensuel cité par les annexes (Semrush FR ou Ahrefs), puis par difficulté (KD) et par proximité d'une page existante. Les volumes sont des estimations d'outils.

| Rang | Recommandation | Volume, KD, position | Page | Changement |
|---|---|---|---|---|
| 1 | « Claude gratuit en français » : title et H1 de la page gratuite | claude ai gratuit 14 000 à 18 100 (KD 5 à 12), claude ia français 4 400, claude gratuit 2 900 | `/ressources/guides/claude-gratuit` | Ajouter « en français » au title et au H1, section « Claude en français », tableau Free / Pro / Team (A06 I.5, S30) |
| 2 | Variantes exactes de prix Claude dans le hub, et requêtes dans `keywords.json` | claude pricing 5 400 (KD 5), pricing claude 4 400, claude prix 1 800, prix claude 1 100, claude tarif 900 | `/ressources/guides/claude-fonctionnalites-pme` | Placer « pricing claude », « prix claude », « claude tarif » en H2 ou FAQ ; ajouter « claude pricing » et « claude price » à `docs/seo/keywords.json` |
| 3 | Bloc « Anthropic Academy ou formation accompagnée ? » | anthropic academy 2 400 (KD 26) | `/formations/claude` | Ajouter le bloc (A08 K.2.3, S48) |
| 4 | H2 consultant GEO | consultant seo geo paris 1 900 (KD 24, noqode en position 8) | `/services/seo-geo-contenu/referencement-ia` | Ajouter un H2 « consultant SEO et GEO » et la requête à `keywords.json` |
| 5 | Section « agent ia gratuit » | agent ia gratuit 800 (KD 0) ; agent ia c'est quoi, potentiel 2 700 | `/ressources/guides/agent-ia-definition` | Section « outils gratuits pour essayer, et leurs limites » |
| 6 | Hébergeurs n8n (Hostinger) | hostinger n8n 600 (KD 15) | `/ressources/guides/installer-n8n`, `/ressources/guides/n8n-auto-heberge-rgpd` | Section hébergeurs, sans promesse non vérifiée |
| 7 | Page ou section « n8n templates » | n8n templates 450 (KD 1) | à décider (page dédiée ou section d'`installer-n8n`) | Modèles de workflows livrés, avec preuve |
| 8 | « chatbot interne entreprise » | 200 (KD 0, CPC 2 $) | `/services/base-de-connaissance-ia` | Placer l'expression dans le title, le H1 ou un H2 |
| 9 | « claude teams plan » | 70, position 38 (Semrush) | `/blog/claude-pro-vs-team` | Placer l'expression dans le title, le H1 ou le corps |
| 10 | Session d'exports Ahrefs manquants (ziema.fr, chatbot, chatgpt filtré, Questions) | données pour décider, pas un volume | Ahrefs (Simon) | R2 M9 bloquée : sans ces exports, les décisions chatbot et ChatGPT restent sur des données partielles |

Les rangs 1 à 9 sont des changements de contenu sans nouvelle section catalogue ; le rang 10 dépend d'un geste de Simon. Aucun de ces changements ne devrait toucher plus d'une page par ligne, hors `keywords.json`.

## A01, A03, A04 : exports Ahrefs bruts (23, 26 et 30/11)

| Identifiant | Outil | Recommandation | Page(s) | État | Preuve ou raison | ID R2 |
|---|---|---|---|---|---|---|
| A01 phase 2 | Ahrefs | Broken backlinks = 0 : les 497 URL en 404 ne reçoivent aucun lien, 404 ou 410 suffisent, pas de redirection de masse | 497 URL 404 | caduque | Donnée plus récente : les 1 077 lignes de l'export `backlinks_pages` du 30/11 n'ont aucun lien (R2, S83 et A8 écartées) | A8, S83 |
| A01 SERP « agence automatisation ia » | Ahrefs | Viser « agence automatisation ia » (700, KD 1, environ 2 domaines référents pour le top 10) avec une page service | /services/systemes-operationnels-ia | faite | `src/content/services/systemes-operationnels-ia.json` : title « Agence automatisation IA : workflows, agents, audit gratuit » ; cible dans `docs/seo/keywords.json` | S42, M8 |
| A01 « agence seo ia » | Ahrefs | « agence seo ia » (500, KD 0, CPC 4,5 $) : à orienter vers VirtuoseWeb | aucune page Waimia | caduque | D1 caduque (fusion du 23/11) ; A1 et A2 écartées dans `docs/state/24-tri-R2.tsv` | A1, A2 |
| A01 / P05 « agent ia c'est quoi » | Ahrefs | Cibler « agent ia c'est quoi » (600, KD 10 à 23) sur le guide de définition | /ressources/guides/agent-ia-definition | faite | title « Agent IA : c'est quoi ? Définition, coût et limites » (`src/content/guides/agent-ia-definition.json`) | S49, S85 |
| A01 / A08 K.3.2 « agent ia gratuit » | Ahrefs | Traiter « agent ia gratuit » (800, KD 0) en section du guide de définition (outils gratuits pour essayer, limites) | /ressources/guides/agent-ia-definition | à faire | 0 occurrence de « agent ia gratuit » dans le JSON du guide ; requête absente de `keywords.json` |  |
| A01 « chatbot interne entreprise » | Ahrefs | Cibler « chatbot interne entreprise » (200, KD 0) sur la page base de connaissance | /services/base-de-connaissance-ia | à faire | `keywords.json` désigne la page mais 0 occurrence dans son title, son H1 et son corps | M8 |
| A03 « n8n templates » | Ahrefs | Couvrir « n8n templates » (450, KD 1) par une page ou une section dédiée | aucune page cible | à faire | Aucune page dédiée ; `guides/installer-n8n.json` ne fait que citer les modèles ; requête absente de `keywords.json` |  |
| A01 « hostinger n8n » (K.3.2) | Ahrefs | Traiter les hébergeurs (Hostinger, 600, KD 15) dans les pages d'installation et d'auto-hébergement n8n | /ressources/guides/installer-n8n, /ressources/guides/n8n-auto-heberge-rgpd | à faire | `grep -il hostinger` sur `src/content/guides`, `blog` et `services` ne rend rien | S50 |
| P05 « formation ia dirigeant » | Ahrefs | Page « Formation IA pour dirigeants » (100, ticket élevé B2B) | /formations | à vérifier | `formations/ia-entreprise.json` vise « direction, équipes, référents » ; aucune page dédiée dirigeants, volume faible |  |
| A01 « meilleure agence ia » | Ahrefs | « meilleure agence ia » (400) et « comment choisir une agence ia » sur la page comparative | /ressources/guides/choisir-agence-ia-pme | à vérifier | title « Agence IA : 10 critères pour choisir, 8 agences comparées » ; l'expression exacte « meilleure agence ia » est absente du title, du H1 et du corps | S36 (#338) |
| A01 « automatisation des processus rh » | Ahrefs | Cibler « automatisation des processus rh » (500, CPC 3 $) en H2 de la page RH | /cas-usages/rh | à vérifier | R2 M1/K7 livrées, mais 0 occurrence de l'expression exacte dans `src/content/cas-usages/rh.json` (title « Automatisation RH par l'IA ») | M1, K7 (#289) |
| A01 / P05 « agent ia comptable » | Ahrefs | « agent ia comptable » (150, +278 %) vers la page finance et comptabilité | /cas-usages/finance-comptabilite | à vérifier | cible dans `keywords.json` ; 0 occurrence de l'expression exacte (title « IA pour expert-comptable ») | M4, M8 |
| A03 / A04 volumes agences, villes, formations | Ahrefs | Exports de volumes (agence ia ville, formation ia, consultant ia, chatbot, logiciel sur mesure) : données de cadrage, sans reco isolée, reprises par P05 et A08 | voir P05 et A08 | faite | Contenu repris dans les lignes P05 et A08 ci-dessous ; les tableaux seo, référencement, landing page et application de A04 n'ont pas été lus ligne à ligne |  |

## A06 (annexe I) : Semrush et Ahrefs du 30/11 au soir

| Identifiant | Outil | Recommandation | Page(s) | État | Preuve ou raison | ID R2 |
|---|---|---|---|---|---|---|
| I.1 « agence n8n » | Semrush | « agence n8n » en positions 29 à 32 (390, KD 13 à 17) : renforcer la page service | /services/automatisations/automatisation-n8n | à vérifier | title « Agence d'automatisation n8n pour PME : prix et délais », H1 « Agence d'automatisation n8n pour PME » : l'expression exacte « agence n8n » n'est ni dans le title ni dans le H1 (9 occurrences dans le corps) | S16, S85 |
| I.1 « wimea » | Semrush | Capter « wimea » (260 recherches, position 58) | / et /agence | faite | `src/lib/seo/schema-builder.ts:194` (`alternateName: 'Wimea'`) ; `src/pages/agence/index.astro:132` (« Waimia (parfois écrit Wimea) ») | S32 (#291) |
| I.1 « application métier » (positions 11 à 27) | Semrush | Pousser le billet application métier (1 300, positions 11, 14, 21, 23, 27) | /blog/application-metier-exemples-pme | faite | R2 : S17 (sommaire, résumé), S75 (title et corps resserrés), S101 ; billet présent dans `src/content/blog/` | S17, S75, S101 |
| I.1 « chatbot sav » (position 11) | Semrush | Viser la longue traîne « chatbot sav » (50, KD 9) plutôt que « chatbot service client » | /services/agents-ia/agent-support-client | faite | H1 « Chatbot SAV et agent IA pour votre service client », title « Chatbot service client et SAV : agent IA, relais humain » | S42 |
| I.1 « claude teams plan » (position 38) | Semrush | Placer « claude teams plan » (70) dans title, H1 ou corps du comparatif Pro vs Team | /blog/claude-pro-vs-team | à faire | 0 occurrence de « claude teams plan » dans `src/content/blog/claude-pro-vs-team.json` (R2 S30 livrée sans cette expression) ; absente de `keywords.json` | S30 |
| I.1 « skill claude » (position 84) | Semrush | « skill claude » (1 300, KD 26) : article skills Claude Code, ajouter LLM council et Cowork (K.4.2) | /blog/claude-code-skills | faite | R2 S47 livrée sur les 14 pages de K.4.2 (#294, #295, #296) ; non rejouée page par page | S47 |
| I.1 villes « agence automatisation lyon », « agence airtable lyon » | Semrush | Requêtes très locales (110, 260) captées par la page Lyon | /implantations/lyon | caduque | K.4.2 les juge secondaires ; pages ville tranchées depuis (S48 livrée, #333 ; M3 écartée, titles « Agence IA à [ville] » déjà en place) | M3, S48 |
| I.1 factures fournisseurs (positions 35 à 59) | Semrush | Remonter le guide factures fournisseurs (70 à 110) | /ressources/guides/automatisation-factures-fournisseurs-pme | faite | R2 S101 : page 2 livrée (#322) | S101 |
| I.2 « agence geo » (2 900, KD 27) | Semrush | « agence GEO » dans le title et le H1 de la page SEO/GEO | /services/seo-geo-contenu/referencement-ia | faite | title « Agence GEO et référencement IA : être cité par ChatGPT » et H1 identiques sur `src/content/services/seo-geo-contenu/referencement-ia.json` | S31 (écartée au tri, couverte par S38, S68) |
| I.2 formation claude (1 600) et claude code (1 300) | Semrush | Servir « formation claude » et « formation claude code » par les pages formation | /formations/claude, /formations/claude-code | faite | « formation claude » dans le title et le H1 de `formations/claude.json` ; idem « formation claude code » | S48 |
| I.2 « crm sur mesure » (1 000, KD 13) et « application métier sur mesure » (880) | Semrush | Deux meilleures cibles de l'axe application | /services/applications-internes, comparatif CRM | faite | title « Application métier sur mesure : agence logiciel métier PME » ; comparatif `crm-sur-mesure-vs-crm-du-marche` désigné dans `keywords.json`, lien depuis applications-internes | S26, M6 |
| I.2 « agence intelligence artificielle » (1 000, KD 52) | Semrush | Variante « intelligence artificielle » de l'accueil | / | à vérifier | Home : H1 « Agence IA pour PME et ETI » (`Hero.astro:78`), « intelligence artificielle » une fois dans `src/data/home-sections.ts` ; la forme exacte de la requête n'est pas dans le title | S63, S99 |
| I.2 « audit ia » (590, KD 16) | Semrush | Page d'audit sur « audit ia » | /audit-ia-pme | faite | R2 J2 : title déjà « Audit IA gratuit pour PME » | J2 |
| I.2 « agence chatbot » (260, KD 8) | Semrush | Capter « agence chatbot » | /services/agents-ia/agent-support-client | à vérifier | cible dans `keywords.json` ; l'expression exacte n'est pas dans le title (« Chatbot service client et SAV ») ni dans le H1 |  |
| I.2 « agence ia » + villes (Paris 260, Lyon 480, Toulouse 210, Bordeaux 90) | Semrush | Aligner les pages ville sur « agence IA [ville] » | /implantations/* | faite | R2 M3 : déjà en place ; titles « Agence IA à Lyon », « Agence IA à Toulouse », « Agence IA à Bordeaux » relus dans les JSON | M3 |
| I.3 visibilité IA (impli, mister-ia, koino, noqode) | Semrush | Les moteurs IA citent les sites à listes : demander l'inclusion (S23, S7, D7) | sites tiers | hors goal (notoriété) | Notoriété et listicles ; R2 S23 écartée (tâche de Simon) | S23 |
| I.3 test « Claude en panne » (S7) | Semrush | Page « Claude en panne » pour capter une requête d'actualité | /ressources/guides/claude-en-panne | faite | R2 S7 : #307 fusionnée | S7 |
| I.5 / S30 faire indexer claude-gratuit | Ahrefs | Liens contextuels depuis claude-ia, la page prix et l'accueil des ressources, puis demande d'indexation GSC (claude-gratuit, détectée non indexée) | /ressources/guides/claude-gratuit | à vérifier | Contenu et liens livrés (R2 S30, S66, #289) ; l'indexation réelle se lit dans GSC, non mesurable depuis le dépôt ; demande GSC = tâche de Simon (S88 écartée) | S30, S88 |
| I.5 / S30 title et H1 « Claude gratuit en français » | Ahrefs | Title et H1 orientés « Claude gratuit en français : ce que permet l'offre Free (2026) », section « Claude en français », tableau Free/Pro/Team (claude ia français 4 400, claude ai gratuit 14 000 à 18 100) | /ressources/guides/claude-gratuit | à faire | title « Claude gratuit : offre Free, limites et usage en PME », H1 « Claude gratuit : ce que permet l'offre Free » : « claude en français » absent (« en français » 4 fois dans le corps) | S30 |
| I.5 / S30 page prix « pricing claude » | Ahrefs | « pricing claude » (4 400), « claude pricing » (5 400), « prix claude », « claude tarif » dans H2 et FAQ du hub | /ressources/guides/claude-fonctionnalites-pme | à faire | « abonnement claude » dans le H1 (5 occurrences), « claude pricing » 5 fois, « claude price » 8 fois ; « pricing claude », « prix claude », « claude tarif » : 0 ; « claude pricing » et « claude price » absents de `keywords.json` | S41, M2 |
| I.6 S31 « agence GEO » | Semrush | « agence GEO » dans title et H1 de seo-geo-contenu | /services/seo-geo-contenu/referencement-ia | faite | Voir ligne I.2 « agence geo » | S31 |
| I.6 S32 wimea | Semrush | Mention « parfois écrit Wimea » et `alternateName` | /agence, schéma Organization | faite | Voir ligne I.1 « wimea » | S32 |
| I.6 S33 suivi mensuel visibilité IA Semrush | Semrush | Relevé mensuel AI Search de waimia.com et de cinq concurrents dans `docs/seo/geo-baseline/` | `docs/seo/` | à faire | Tâche de Simon (compte Semrush) ; R2 la classe écartée, hors goal de l'agent ; `docs/seo/geo-releve-2026-12-10.md` existe pour les relevés manuels | S33 |
| I.6 S34 rejeu trimestriel Ahrefs Batch Analysis (60 URL) | Ahrefs | Rejouer chaque trimestre la Batch Analysis des 60 URL | `docs/seo/` | faite | `docs/seo/batch-60-urls.txt` et `docs/seo/rejeu-trimestriel-ahrefs.md` présents | S34 (#359) |
| I.4 requêtes à portée (formation claude entreprise, formation make, devis automatisé, agence seo pme, base de connaissance ia entreprise) | Ahrefs | Les pages qui gagnent ont un DR de 5 à 25 : viser ces requêtes sans netlinking | formations, devis-automatise, seo-geo-contenu | faite | title + H1 « Devis automatisé » (`guides/devis-automatise.json`) ; « formation make » dans `keywords.json` ; title « Agence SEO pour PME » ; « formation claude entreprise » et « base de connaissance ia entreprise » non contrôlées individuellement | S16, S85 |

## A08 (annexe K) : exploitation complète Semrush et Ahrefs, tâches S41 à S64

| Identifiant | Outil | Recommandation | Page(s) | État | Preuve ou raison | ID R2 |
|---|---|---|---|---|---|---|
| K.0 point 1 / D24 / S41 | Les deux | Hub « Prix de Claude » (71 requêtes, 56 000 recherches/mois, KD Ahrefs 0 à 5) : tableau daté, HT/TTC, sièges, Claude Code, API, FAQ | /ressources/guides/claude-fonctionnalites-pme | faite | title « Prix de Claude 2026 : abonnement Pro, Max, Team, Enterprise », H1 « Prix de l'abonnement Claude en 2026 » ; D24 validé le 6/12 (R2 S41, M2, #253) | S41, M2, J3 |
| K.0 point 2 / K.4.1 longueur | Semrush | Pages 1,5 à 3 fois plus longues que le top 10 : resserrer (gabarit G1), ne pas allonger | pages services | faite | R2 S15 (recette `service-g1`, `check-page-rhythm` bloquant), S16 (6 pages au gabarit G1, #364, #368) | S15, S16 |
| K.0 point 3 / K.5.1 spam de liens | Semrush | Profil de liens à 99 % de spam ambiant : ne pas désavouer en masse, ne pas payer de nettoyage | profil de liens | faite | Respecté : R2 S51 cochée ; `docs/seo/disavow-waimia.txt` préparé mais non envoyé (voir S57) | S51 |
| K.0 point 4 / K.7 liens vers les pages | Ahrefs | 288 pages sur 294 sans domaine référent : maillage interne et 2 à 3 contenus à liens | maillage | faite | `scripts/check-entrants-contextuels.mjs` (garde bloquante, 3 liens contextuels minimum) ; R2 S66 et S67 livrées (#256, #257) | A6, S66, S67 |
| K.0 point 5 / K.5.3 prospects de liens | Les deux | Prospects : annuaire des partenaires claude.com, French Tech Bordeaux, médias tech, podcasts, annuaires B2B, newsletters | sites tiers | hors goal (notoriété) | Notoriété et netlinking ; R2 S52, S53, S55 écartées (tâches de Simon) | S52, S53, S55 |
| K.0 point 6 / K.4.4 H1, title, meta | Semrush | Mot-clé absent du H1 sur 138 pages, du title sur 83, de la meta sur 63 : passe title / H1 / meta | 298 pages | faite | R2 S60 : 110 idées reprises, #281, #282, #284, #315 à #318 ; règle des 3 semaines levée le 7/12 | S60, S85, S90 |
| K.0 point 7 / K.5.4 Backlink Audit | Semrush | Toxicité « High » (96,6 %) : préparer le fichier de désaveu domaine, sans l'envoyer | `docs/seo/disavow-waimia.txt` | à faire | Fichier présent ; R2 S57 bloquée : il manque l'export Semrush des 44 domaines non toxiques à retirer (Simon) | S57 |
| K.2.2 grappe Claude : gratuit, français, accès | Semrush | Servir la grappe (62 000 recherches) par `claude-gratuit` et `claude-ia` | /ressources/guides/claude-gratuit, /ressources/guides/claude-ia | faite | « claude ia » dans title et H1 de `guides/claude-ia.json` ; claude-gratuit voir S30 | S30, S76 |
| K.2.2 grappe Claude Code (115 000) | Semrush | `claude-code-entreprise` et `formations/claude-code` | /ressources/guides/claude-code-entreprise | faite | title « Claude Code en entreprise : prix et déploiement (2026) » ; R2 S43 | S43 |
| K.2.2 grappe produits (Cowork, Design, Chrome) | Semrush | Indexer et resserrer les guides produits existants | guides produits | faite | `claude-in-chrome-entreprise` : « claude in chrome » dans title et H1 (R2 J1) ; guides `claude-cowork`, `claude-design` présents | J1, S85 |
| K.2.2 grappe n8n | Semrush | `n8n-c-est-quoi`, `n8n-prix`, `automatisation-n8n` | /blog/n8n-c-est-quoi | faite | title « n8n c'est quoi ? Définition, usages et limites » ; `guides/n8n-prix.json` présent | S50 |
| K.2.2 grappe Make, Zapier, no-code | Semrush | `automatisation-make` et comparatifs n8n / Make / Zapier | /services/automatisation-make | à vérifier | title « Agence Make : automatisation de vos processus, audit gratuit » ; « agence automatisation make » (390 à 500) absent en forme exacte | C1 (écartée) |
| K.2.2 grappe OpenClaw, Hermes | Semrush | Régler la cannibalisation et servir les guides | /ressources/guides/openclaw, hermes-agent | faite | J9 livrée (« Hermes IA » dans title et H1) ; S46 livrée | J9, S46 |
| K.2.2 grappe GEO (172 000) | Semrush | `referencement-ia` au cœur : agence geo, geo seo, consultant seo geo paris | /services/seo-geo-contenu/referencement-ia | faite | Voir I.2 « agence geo » et ligne K.2.3 « consultant seo geo paris » pour le manque restant | S38, S58, S68 |
| K.2.2 grappes Agent IA, chatbot, agence IA + villes | Semrush | `agents-ia`, `agent-support-client`, accueil et implantations | /services/agents-ia | faite | Voir lignes I.1 et I.2 ci-dessus | S42, S99 |
| K.2.2 grappe consultant et formation IA (KD médian 11,5) | Semrush | `formations/*`, `consultant-ia-claude` ; « formation ia [ville] » KD 9 à 19 | /formations, /services/consultant-ia-claude | faite | « consultant ia » dans title et H1 de `consultant-ia-claude.json` ; S48 livrée (#333) | S48 |
| K.2.2 SEO générique, agence SEO, création de site | Semrush | Hors cœur : ne pas poursuivre ni investir en contenu (D9 inchangé) | pages héritées | faite | Aucune création de page ; seuls les titles R5 ont été retravaillés (R2 R5, #291, #321) | R5 |
| K.2.3 « claude desktop » (12 100, KD 19) | Semrush | Créer « Claude Desktop : installer et régler en entreprise » | /ressources/guides/claude-desktop | faite | title « Claude Desktop : télécharger, installer, bien l'utiliser » et H1 ; R2 S43 (#240) | S43 |
| K.2.3 « claude pro » (5 400), « claude max » (2 400) | Semrush | Comparatifs Pro vs Team et Max | /blog/claude-pro-vs-team, /blog/claude-max-pme | faite | « claude pro » dans le title de `claude-pro-vs-team` ; fusion `claude-max-ou-team-petite-equipe` dans `claude-max-pme` (R2 C6, #291) | C6, S41 |
| K.2.3 « claude code pricing » (3 600) | Semrush | Section prix dans le guide Claude Code | /ressources/guides/claude-code-entreprise | faite | title « Claude Code en entreprise : prix et déploiement (2026) » ; « prix » 64 fois dans le JSON | S43 |
| K.2.3 « claude fable » (2 400) | Semrush | Article Fable / Mythos | /blog/claude-fable-5-2-mythos-5-2 | faite | title « Claude Fable 5.2 et Mythos 5.2 : ce qui change en PME » |  |
| K.2.3 « anthropic academy » (2 400, KD 26) | Semrush | Bloc « Anthropic Academy ou formation accompagnée ? » dans la page formation Claude | /formations/claude | à faire | `grep -il "anthropic academy"` sur `src/content/formations`, `guides` et `blog` : aucun résultat | S48 |
| K.2.3 « formation ia cpf » (1 900) | Semrush | Billet CPF et Qualiopi | /blog/formation-ia-cpf-qualiopi | faite | `src/content/blog/formation-ia-cpf-qualiopi.json` présent, cible dans `keywords.json` | S48 |
| K.2.3 « formation ia entreprise » (1 000) | Semrush | Hub formations sur « formation ia entreprise » | /formations | à vérifier | cible dans `keywords.json` ; `formations/ia-entreprise.json` n'a pas l'expression exacte dans son title ni son H1 ; title du hub non relu | S48 |
| K.2.3 « formation ia bordeaux / marseille / nantes » | Semrush | Sections « formation IA à [ville] » (mister-ia seul en tête) | /implantations/* | faite | R2 S48 : section « Formation IA à <ville> » sur les 10 pages (#333) | S48 |
| K.2.3 « consultant seo geo paris » (1 900, KD 24) | Semrush | H2 consultant GEO sur la page référencement IA | /services/seo-geo-contenu/referencement-ia | à faire | 0 occurrence de « consultant seo geo » dans le JSON ; requête absente de `keywords.json` |  |
| K.2.3 « agence ia lyon » (590, KD 16) | Semrush | Page Lyon sur « agence ia lyon » | /implantations/lyon | faite | title « Agence IA à Lyon : automatisation, agents IA, formation » ; H1 « Agence IA à Lyon » | M3 |
| K.2.3 « agence automatisation (ia) » (720 + 720) | Semrush | Mot-clé absent du title, du H1, de la meta et du corps de `services/automatisations` | /services/systemes-operationnels-ia, /services/automatisations | faite | Requête portée par `systemes-operationnels-ia` (title « Agence automatisation IA : … ») ; `automatisations` porte « automatisation IA » dans title et H1 | S42 |
| K.2.3 Content Gap Ahrefs (claude prix 1 800, prix claude 1 100, claude tarif 900, claude team 500, claude max 600) | Ahrefs | Ajouter les variantes de prix au hub | /ressources/guides/claude-fonctionnalites-pme | à vérifier | « claude team » 6 fois dans le hub, « claude max » dans `keywords.json` ; « claude prix », « prix claude », « claude tarif » exacts absents (« Prix de Claude » dans le title) | S41, M8 |
| K.3.1 / K.3.2 agent ia : IA agentique | Les deux | Section « IA agentique » dans la définition d'agent IA, ancre depuis `agents-ia` | /ressources/guides/agent-ia-definition | faite | « ia agentique » : 4 occurrences dans le JSON ; R2 S49 (#237) | S49 |
| K.3.1 agent vocal / téléphonique (sous-grappe) | Semrush | Sous-grappe « agent vocal » à servir | /services/agent-vocal-ia | faite | `src/content/services/agent-vocal-ia.json` présent ; contenu non relu | S49 |
| K.3.1 / K.3.2 n8n : installation (S50) | Les deux | Page « Installer n8n (Docker, VPS) » reliée au guide RGPD et à la page service | /ressources/guides/installer-n8n | faite | title « Installer n8n avec Docker en une commande (2026) » et H1 ; R2 S50 (#245) | S50 |
| K.3.1 n8n : « cloud privé », « Make ou Zapier », « données sensibles » (OPSC) | Semrush | Mots du champ lexical à placer sur la page service n8n | /services/automatisations/automatisation-n8n | à vérifier | R2 S47 livrée ; mais 0 occurrence de « cloud privé » et de « Make ou Zapier » dans le JSON | S47 |
| K.3.2 « geo vs seo » (800, KD 2), « geo seo » (2 200), AEO | Ahrefs | Optimiser le comparatif existant, ≥ 12 liens internes, relier à la page service | /ressources/comparatifs/geo-vs-seo | faite | title « GEO vs SEO et AEO : où investir en PME, le verdict » ; « geo vs seo » 15 fois ; R2 S58 (#276) | S58 |
| K.3.2 « référencement ia » (800, KD 5) | Ahrefs | Page service sur « référencement ia » | /services/seo-geo-contenu/referencement-ia | faite | « référencement ia » dans le title et le H1 (15 occurrences) | S58, S68 |
| K.3.1 formation IA : Qualiopi via Akigora, « certifiante » | Semrush | Mettre en avant le portage Qualiopi avec preuve | /formations/claude | faite | « Qualiopi » dans `formations/claude.json` et `formations/index.json` | S48 |
| K.3.1 FAQ par grappe (ia entreprise, chatbot, chatgpt entreprise) | Semrush | Questions longue traîne en H2 ou FAQ des guides piliers | guides piliers | à vérifier | Non contrôlé grappe par grappe ; R2 S47 couvre 14 pages ; lien « pourquoi mon entreprise n'apparaît pas sur ChatGPT » vers `referencement-ia` non rejoué | S47, S71 |
| K.3.1 facture électronique : page « réception côté PME » | Semrush | Garder une page réception reliée à l'automatisation des factures | /blog/facture-electronique-reception-pme | faite | Billet présent ; dé-optimisation du H1 (« facture » répété) couverte par S61 | S61 |
| K.3.2 « formation n8n » (800, KD 2) et « formation agent ia » (400, KD 2) | Ahrefs | Viser « formation n8n » dans title et H1 ; créer ou cibler `formations/agents-ia` | /formations/n8n, /formations/agents-ia | à vérifier | « formation n8n » : title et H1 de `formations/n8n.json` ; `formations/agents-ia.json` existe mais `keywords.json` cible « formation agent ia » sur `/formations/claude`  | S48 |
| K.3.2 « meilleure agence ia » (400, KD 0) | Ahrefs | Page comparative D23 / S36 | /ressources/guides/choisir-agence-ia-pme | à vérifier | Voir ligne A01 « meilleure agence ia » | S36 |
| K.3.2 « landing page » (45 000, définitions) | Ahrefs | Grappe landing page : trafic de définition sans client | /services/landing-pages-tunnels | caduque | Hors cœur d'après K.3.2 (définitions) ; aucune action demandée |  |
| K.4.1 balisage « non » partout (S44) | Semrush | Vérifier le JSON-LD de 5 pages, ajouter ProfessionalService, LocalBusiness ou Article | 5 pages | caduque | Tranché le 2/12 : le Site Audit lit le JSON-LD sur 100 % des pages (1 481 éléments, 0 erreur) ; R2 S44 écartée | S44 |
| K.4.1 mot-clé absent du H1 (accueil) | Semrush | « agence ia » dans le H1 de l'accueil | / | faite | `src/components/ui/organisms/Hero.astro:78` « Agence IA pour PME et ETI » ; `src/pages/index.astro:68` title ; R2 S99 (#213) | S42, S99 |
| K.4.1 / S42 mot-clé cible sur 6 pages (title, H1, meta, premier paragraphe) | Semrush | Accueil, automatisations, integration-claude, agent-support-client, donnees-reporting, agents-ia-open-source | 6 pages | faite | « agence claude » dans le title d'integration-claude (H1 « Agence d'intégration de Claude ») ; « reporting pme » dans title et H1 ; « hermes » et « openclaw » dans le title ; R2 S42 (#205) | S42 |
| K.4.4 vidéo (17 requêtes où le top 10 en a) | Semrush | Vidéos sur claude cowork, claude skills, prix de Claude, ChatGPT Business | 4 pages | faite | R2 S59 : capsules sans son hébergées sur le site, VideoObject, transcription (#354, #356, #357) ; chaîne YouTube écartée (S22) | S59 |
| K.4.4 / I S22 quatre vidéos YouTube | Semrush | Intégrer 4 vidéos YouTube (YouTube présent sur 92 des 102 SERP) | 4 pages | caduque | Décision du 10/12 : capsules hébergées sur le site seulement, pas de chaîne YouTube | S22 |
| K.4.4 mapping page → mot-clé (S45) | Semrush | Une requête cible par page, table de référence dans `docs/seo/` | 298 pages | faite | `docs/seo/table-requetes-par-page.csv` présent ; R2 S45 (#205) | S45 |
| K.4.4 balisage « note agrégée » (148 idées) | Semrush | Ajouter une note agrégée | pages | caduque | L'annexe recommande elle-même de ne pas le faire sans avis clients réels (règle Google sur les avis auto-attribués) |  |
| K.4.4 vocabulaire « intelligence artificielle » (56 pages) (S63) | Semrush | Forme longue une fois par page, sans rien ajouter d'autre | 56 pages | faite | R2 S63 : 21 pages OK au GF-1 (#233, #236) | S63 |
| K.4.4 cannibalisations (S46, S61) | Semrush | Régler agents toujours actifs, ChatGPT dots, OpenClaw, claude-pme, risques-claude-pme, manifeste, page équipe ; dé-optimiser 7 pages | 8 paires | faite | R2 S46 (#238), S61 (#239, #300) ; C5 livrée ; S70 écartée (aucune requête partagée dans GSC du 5/12) | S46, S61, C5, S70 |
| K.4.2 17 pages : mots du champ lexical (S47) | Semrush | Intégrer les mots OPSC sans allonger | 14 à 17 pages | faite | R2 S47 : 14 pages (#294, #295, #296) ; la liste de 17 en compte 14 ; rejeu page par page non fait | S47 |
| K.4.4 requêtes de marque à ne pas suivre | Semrush | Ignorer grok, mistral, agence seo, lovable, llm | aucune page | faite | Aucune action requise ; non-action respectée |  |
| K.5.2 maillage vers les pages internes | Semrush | Redistribuer l'autorité de l'accueil par le maillage | tout le site | faite | Voir ligne K.0 point 4 | S66, S67 |
| K.5.3 claude.com : annuaire des partenaires (S52) | Semrush | Vérifier l'éligibilité de Waimia | claude.com | hors goal (notoriété) | Notoriété ; tâche de Simon, R2 S52 écartée | S52 |
| K.5.3 / S53 newsletter Substack | Semrush | Newsletter « Veille Claude pour PME » | Substack | hors goal (notoriété) | Notoriété ; R2 S53 écartée | S53 |
| K.5.3 / S55 campagne de 10 contacts éditoriaux | Les deux | French Tech Bordeaux, La Fabrique du Net, FrenchWeb, Brief IA, podcasts, Sortlist, Abondance | sites tiers | hors goal (notoriété) | Notoriété et netlinking ; R2 S55 écartée | S55 |
| K.5.4 / S62 classements koino.fr et La Fabrique du Net | Semrush | Demander l'ajout de Waimia aux classements d'agences IA | sites tiers | hors goal (notoriété) | Listicles ; R2 S62 écartée | S62 |
| K.6 contenu à liens (S54) | Ahrefs | Répliquer le format calendrier ou outil daté | /ressources/outils | faite | `src/content/outils/calendrier-sorties-claude.json` et `outils/prix-llm-pme.json` présents ; R2 S54 (#288) | S54 |
| K.6 pages secteur « agent IA pour [métier] » (M4) | Ahrefs | Format produit vertical : H2 « Agent IA pour [secteur] » | /secteurs/* | faite | R2 M4 (#335, 6c78eafe) | M4 |
| K.6 petites agences GEO : H1 « Agence GEO » | Ahrefs | Netteté de la page service | /services/seo-geo-contenu/referencement-ia | faite | Voir I.2 « agence geo » ; R2 S38 (#205, #332) | S38 |
| K.9 S35 règle « nouveauté Claude sous 48 h » | Semrush | Mise à jour de la page de fond sous 48 h | `docs/seo/ROUTINE.md` | faite | R2 S35 (#291) ; règle dans `docs/seo/ROUTINE.md` | S35 |
| K.9 S64 suivi de positions Semrush vivant | Semrush | Position Tracking recréé chaque semaine ou GSC comme source unique | Semrush, GSC | à faire | Tâche de Simon ; R2 S64 écartée ; GSC × Umami déjà en tableau mensuel (R2 S25, #349) | S64, S25 |
| K.10 exports Ahrefs manquants (Clusters, Traffic share, Search suggestions, Related terms, Overview) | Ahrefs | Relancer les exports après remise à zéro du quota | Ahrefs | à faire | Dépend d'une session Ahrefs de Simon ; R2 M9 bloquée (exports partiels du 30/11) | M9 |
| K.10 Semrush SEO Writing Assistant | Semrush | Utiliser pendant S41 et S47 | outil | à vérifier | Aucune trace d'usage dans le dépôt, non mesurable | S41, S47 |
| K.11.2 pilier « solutions d'ia générative » (KD 61) | Semrush | Laisser aux généralistes | aucune page | faite | Non-action respectée : aucune page dédiée |  |
| K.11.3 SERP « agence ia » : liste dans sortlist, cloudlist, koino, La Fabrique du Net, entité cohérente | Ahrefs | Figurer dans les comparatifs et annuaires, fiches cohérentes pour l'AI Overview | sites tiers | hors goal (notoriété) | Notoriété ; R2 S28, S62, S84, S102 écartées (tâches de Simon) | S28, S62 |
| K.11.3 accueil : une phrase qui dit ce qu'est Waimia, avec preuves | Ahrefs | Accueil centré sur « agence IA » et la preuve | / | faite | R2 S39 (#293), S99 (#213) ; H1 « Agence IA pour PME et ETI » | S39, S99 |

## P04 : diagnostic technique (Semrush Site Audit, crawl Ahrefs)

| Identifiant | Outil | Recommandation | Page(s) | État | Preuve ou raison | ID R2 |
|---|---|---|---|---|---|---|
| P04 §1.8 497 URL en 404 (Ahrefs) | Ahrefs | Exporter les 497 URL, 301 pour les familles équivalentes, 410 pour le reste | 497 URL | caduque | Aucun lien entrant (Ahrefs Broken backlinks = 0, A01 phase 2) ; R2 A8 écartée ; les 7 URL du chapitre 06.3 ont été traitées (A3, #326, #331) | A3, A8 |
| P04 §4.4 31 erreurs 5xx (Ahrefs) | Ahrefs | Brancher `/api/healthcheck` sur un moniteur de disponibilité externe (UptimeRobot, Better Stack) | `src/pages/api/healthcheck.ts` | à vérifier | `healthcheck.ts` existe et `.github/workflows/indexnow-deploy.yml` l'interroge au déploiement ; aucun moniteur externe trouvé dans le dépôt (peut exister hors dépôt) |  |
| P04 §26.2 108 variantes `/contact?offer=` (Semrush) | Semrush | Passer l'offre par fragment : `/contact#offre=` | /contact | caduque | Écartée par la décision du 15/10 (annexe M.5 : on garde les paramètres ; canonical déjà sur `/contact`) | S12, A7 |
| P04 §26.3 3 `href` mal formés de claude-ia | Semrush | Corriger et ajouter le contrôle dans `check:links` | /ressources/guides/claude-ia | faite | `grep -c href="" src/content/guides/claude-ia.json` : 0 ; R2 S73 (#207) | S11, S73 |
| P04 §26.3 H1 identique au title sur 6 pages (Semrush) | Semrush | Distinguer title et H1 | 6 pages | faite | R2 S21 (#231), S79 (#231, #316, #317) | S21, S79 |
| P04 §26.3 13 liens externes cassés et 8 en 403 (Semrush) | Semrush | Remplacer ou retirer | 13 articles | faite | R2 S20 (#291), S80 (#227) : zeliq.com absent de `src/` | S20, S80 |
| P04 §26.3 5 articles « contenu à optimiser » pour les IA (AI Search, Semrush) | Semrush | Réponse courte en tête de section et FAQ | 5 articles | à vérifier | Aucun suivi R2 dédié ; non rejoué |  |
| P04 §26.3 132 pages « rapport texte/HTML faible » et 298 liens par page (Semrush) | Semrush | Alléger le méga-menu et le pied de page | tout le site | à vérifier | Avertissements sans tâche R2 ; non mesurés sur le build actuel |  |
| P04 §26.2 hreflang autoréférent (113 conflits Semrush) | Semrush | Retirer les balises hreflang d'un site monolingue | `src/layouts/Base.astro` | faite | `src/layouts/Base.astro:217` : commentaire « Aucun hreflang … décision D27 », seule occurrence du mot ; R2 S78 (#287) | S78 |

## P05 : marché et mots-clés (Ahrefs, Semrush)

| Identifiant | Outil | Recommandation | Page(s) | État | Preuve ou raison | ID R2 |
|---|---|---|---|---|---|---|
| P05 M1 | Ahrefs | Retitrages prioritaires : K2 (ia service client, +1 100 %) puis K7 | /cas-usages/support-sav, /cas-usages/rh | faite | R2 M1, K2 (#291, #292), K7 (#289) ; H1 « IA et automatisation du service client et du SAV » | M1, K2, K7 |
| P05 M2 | Ahrefs | Optimiser la page prix de Claude au lieu de la créer | /ressources/guides/claude-fonctionnalites-pme | faite | Voir A08 S41 | M2 |
| P05 M3 | Ahrefs | Aligner les 10 pages `/implantations/*` sur « agence IA [ville] » | /implantations/* | faite | R2 M3 : déjà en place | M3 |
| P05 M4 | Ahrefs | H2 « Agent IA pour [secteur] » sur les pages secteur | /secteurs/* | faite | R2 M4 (#335) | M4 |
| P05 M5 | Ahrefs | Section « audit GEO » dans la page référencement IA | /services/seo-geo-contenu/referencement-ia | faite | « audit geo » : 5 occurrences dans le JSON ; R2 M5 (#289) | M5 |
| P05 M6 | Ahrefs | Page indexable sur « agence logiciel métier » | /services/applications-internes | faite | H1 « Agence de logiciel métier : application sur mesure » ; R2 M6 (#329) | M6 |
| P05 M7 | Ahrefs | Page L9 « équipe à la demande » en noindex | L9 | caduque | Décision de Simon du 7/12 (Q23) : pas d'abonnement équipe | M7 |
| P05 M8 | Ahrefs | Ajouter ~10 requêtes à `docs/seo/keywords.json` | `docs/seo/keywords.json` | faite | R2 M8 (#291) ; mais « claude pricing », « claude price », « consultant seo geo paris », « agent ia gratuit », « anthropic academy », « claude desktop » sont absentes (voir lignes concernées) | M8, K8 |
| P05 M9 | Ahrefs | Exports ziema.fr, chatbot, chatgpt filtré, vues Questions | Ahrefs | à faire | R2 M9 bloquée : exports partiels, nouvelle session Ahrefs demandée à Simon | M9 |
| P05 K1, K3, K4, K5, K6 | Ahrefs | Pilier IA marketing, « crm ia », charte IA, mode agent ChatGPT, ChatGPT Business | /services/ia-marketing et autres | faite | `services/ia-marketing.json` : « ia marketing » dans title et H1 ; R2 K1 (#329), K3 (#269), K4 (#273), K5 (#283), K6 (#277) | K1 à K8 |
| P05 J1, J4, J8, J9 | Ahrefs | Fusion Chrome, offre licences Claude, title formation ChatGPT, Hermes | pages concernées | faite | R2 J1 (#291), J4 (#329), J8 (#230), J9 (#270, #287) | J1, J4, J8, J9 |
| P05 J2, J3, J5 | Ahrefs | Retitrer audit-ia-pme, créer la page prix Claude, tester une page `/agence-ia` | /audit-ia-pme, /agence-ia | caduque | J2 : title déjà conforme ; J3 remplacée par M2 ; J5 : décision de Simon du 7/12 (pas de page `/agence-ia`) | J2, J3, J5 |
| P05 J6 | Ahrefs | Fiches outils (prix, avis, intégration en PME) | `/ressources/comparatifs/*` | à faire | R2 J6 bloquée : trois avis rédigés (#339), Simon doit confirmer ce qui a été branché chez un client | J6 |
| P05 J7 | Ahrefs | Mettre à jour `docs/seo/competitors.json` | `docs/seo/competitors.json` | faite | R2 J7 (#235) | J7 |
| P05 R4, R5, R6, R7 | Ahrefs | Section Bordeaux référencement + site web, titles refonte / seo local / audit SEO, H2 SEO WordPress et Shopify, comparatifs logiciel par métier | pages concernées | faite | R2 R4 (#274), R5 (#291, #321), R6 (#289, #275), R7 (#336) | R4 à R7 |
| P05 R8, R9 | Ahrefs | Gabarit G3 révisé, sections « catalogue » | `page-recipes.json` | faite | R2 R8 (#297) ; R9 écartée (déjà en place) | R8, R9 |
| P05 R1, R2, R3 | Ahrefs | Fiche France Num, lien client Carnets de Montpellier, profils annuaires (impli, Malt, Crunchbase…) | sites tiers | hors goal (notoriété) | Annuaires et profils ; R2 R1, R2, R3 écartées (tâches de Simon) | R1 à R3 |
| P05 D17 application mobile | Ahrefs | Vendre l'application mobile en page dédiée (agence application mobile, 1 000) | aucune page | à vérifier | Décision de Simon non retrouvée dans les sources lues ; aucune page `application-mobile` dans `src/content/services` | D17 |
| P05 « agent ia » par secteur (assurance, banque, recrutement, immobilier) | Ahrefs | Agents IA par secteur en forte hausse | /secteurs/* | faite | Couvert par M4 (H2 « Agent IA pour [secteur] » sur chaque page secteur) | M4 |

## Limites de lecture

- **A01** : lu en entier, mais c'est un export brut (phases 1 à 3 du 23/11) ; le seul texte de recommandation est la note sur les 404 (tâche A8).
- **A03** (11 exports du 26/11) : lu en entier ; ce sont des tableaux de volumes, repris par P05 et A08.
- **A04** (exports du 30/11) : les 400 premières lignes en entier, puis la prose hors tableaux. Les tableaux seo, référencement, landing page et application n'ont pas été relus ligne à ligne.
- **A06, A08, P04, P05, R1** : lus en entier. R1 sert à la caducité (décisions D1, D5, D9, D24 à D29 de Simon).
- **Hors périmètre lu** : l'annexe L (L.4, 27 tâches de création de pages, `docs/state/24-tri-R2.tsv`) et l'annexe M n'ont pas été relues ; elles ne sont citées que lorsque A06 ou A08 y renvoient.
- **États « faite » par R2** : repris du tri `docs/state/24-tri-R2.tsv` (PR citées) ; non rejoués sur le build de production servi. Seules les lignes citant un title, un H1, un comptage ou un fichier ont été relues dans `src/content/` et `src/`.
- **Comptages** : expression exacte après normalisation ; un synonyme (« Agence d'automatisation n8n » pour « agence n8n ») compte pour 0. D'où plusieurs lignes « à vérifier » : un synonyme proche peut suffire à Google.
- **Position, indexation, trafic** : non mesurables depuis le dépôt (GSC, Semrush et Ahrefs non consultés). Les positions citées sont celles des annexes du 30/11 et du 1/12.
- **Micro-volumes** (expert n8n 50, freelance n8n 110, intégrateur claude, requêtes de moins de 50 recherches) : non suivis ligne à ligne.
- **Cannibalisations et idées OPSC** (1 101 idées, 292 pages) : suivies par les tâches S45, S47, S60, S61, S63 de R2, pas page par page.
