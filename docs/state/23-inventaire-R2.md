# Inventaire d'état des 227 tâches du registre R2 (état au 6 décembre 2026)

Source de l'état : `origin/main` au commit `ecb41eac` (SEO 2026-12-06) et PR ouvertes lues par `gh pr diff`. Une ligne par ID ; C1 à C16 et E1 à E12 sont éclatées d'après `P03-backlog-agent.md` du pack (lignes 66 et 86), car R2 tronque ces deux lignes. Le tableau compte donc 254 lignes pour 227 entrées de R2.

> Mis à jour par l'orchestrateur le 6/12 au soir pour O2, S12, A7, S13, S15 et S80 (PR #225 et #226). Les comptes du résumé datent de la génération et ne tiennent pas compte de ces six lignes.

## Conventions

- `fait-main` : preuve lue sur origin/main. Rare : il n'y a que 3 commits hors routine depuis le 20/11 (#199, #201, #202). Un seul cas retenu, et il décrit un état antérieur au backlog, pas un travail fait pour R2. Deux autres états « atteints » (C15, J2) sont passés `à-vérifier` parce qu'ils précèdent la rédaction de la tâche ; J8 a été corrigé en `à-faire` (jeton de prix encore dans le seoTitle_fr).
- `en-PR #n` : une PR ouverte la couvre, CI SUCCESS à la lecture (#200, #205, #207, #210 à #213, #221 ; #214 : un contrôle sans conclusion). Aucune n'est fusionnée : ces tâches ne sont pas encore en production.
- `bloquée Dxx` : décision R1 en attente. `bloquée (…, hors R1)` : tâche agent qui attend une pièce de Simon (photo, lien, accord, clé), forme reprise de `docs/state/21-goal-seo-geo-registre.md`.
- Qui mixte (« agent + Simon ») : classé `à-faire`, la part de Simon est nommée dans la preuve. Tâches de Simon seul : `Simon`. D17 et D21 sont des décisions : `Simon`.
- `caduque` : statut R2 « à revoir », décision R1 caduque, ou tâche remplacée (la remplaçante est nommée). `routine` : Qui = routine.
- `à-vérifier` : preuve insuffisante dans un sens ou l'autre (couverture partielle, texte du chapitre absent du pack, ou coché « oui » dans R2 sans trace dans le dépôt). Aucune couverture partielle n'est classée `fait-main`.
- Colonne « Ordre §6 » : seulement les IDs écrits dans P01 §6. Le point 4 des 2 premières semaines (« demander l'indexation des 10 pages clés parmi les 56 ») ne cite aucun ID : S88 le recoupe, la case reste vide. P1 est rattachée aux « 3 vagues » par inférence (signalée).
- Justification du `à-faire` par défaut : depuis le 23/11, seuls 3 commits hors routine sont fusionnés (#199, #201, #202), et la routine n'a écrit que des articles et des révisions listés dans `git log --grep '^SEO 2026' --name-only`. Les pages de cette liste qui recoupent une ligne `à-faire` sont passées `à-vérifier` (S46, S61, D1, D2). Pour 131 `à-faire`, la preuve est une absence (fichier, 301 ou champ introuvable sur origin/main) ou un état de PR, pas une mesure de page rendue. Le title réel d'une page est `seoTitle_fr` quand il existe, sinon `title_fr`.
- Limite : l'état est lu sur les sources (contenu JSON, scripts, PR). Aucun build n'a été lancé : ce qui dépend du HTML rendu (nombre de mots, liens entrants, sitemap) est `à-vérifier`. `R2-backlog.md` du pack comparé à la copie de la copie locale du pack : la seule différence est S73, marquée « fait, PR #207 » dans la copie, ce qui est cohérent avec `en-PR #207`.

## Tableau

| ID | Qui | État | Preuve ou raison | Ordre §6 |
|---|---|---|---|---|
| A1 | (vide) | caduque | Statut R2 « à revoir : fusion du 23/11 » ; D1 et D8 caduques (R1). |  |
| A2 | (vide) | caduque | Statut R2 « à revoir : fusion du 23/11 » ; D1 caduque (R1). |  |
| A3 | (vide) | à-vérifier | 3 des 7 faits : reduire-reporting (src/data/depublished.ts:58), integration-crm et relance-devis (astro.config.mjs:329 et :335). Restent brain-circuit (page vivante, lien WelcomeNewsletter.ts:29) ; audits/audit-ia-pme et conformite-ia sont des entrées de collection rendues par src/pages/audit-ia-pme.astro (getEntry), formations/formations n'a pas de fichier : rôle de ces « doublons » non établi. |  |
| A4 | (vide) | à-faire | docs/seo/data/2026-W49/indexing-api.json (05/12) liste encore 3 URL « added » ; run.mjs appelle indexing-api.mjs. Son en-tête dit que Simon l'utilise volontairement : confirmer avant retrait. |  |
| A5 | (vide) | bloquée D4 | scripts/seo-routine/check-calendar.mjs : MAX_CREATIONS_PER_WEEK = Infinity (décision du 11/11, ROUTINE section 4). D4 « à confirmer » (R1). |  |
| A6 | (vide) | à-faire | scripts/check-internal-mesh.mjs a un seuil de 3 liens contextuels mais en mode avertissement, hors garde de publication ; aucun test dans scripts/seo-routine/tests. |  |
| A7 | (vide) | caduque | Écartée avec S12 (même décision). |  |
| A8 | (vide) | à-faire | Priorité basse (R2). Aucune règle 301/410 par famille d'URL dans astro.config.mjs ; Broken backlinks = 0 selon R2. |  |
| B1 | (vide) | bloquée D14 | src/data/mega-menu.ts garde le méga-menu « Solutions », pas les 6 entrées. Validation de Simon sur la navigation, D14 (menu « Offres ») en attente ; rattachement à D14 par recoupement. |  |
| B2 | (vide) | à-faire | `git grep` « à la une » sur origin/main : aucun bloc sur la home ni /ressources (seulement la démo quote-spotlight). |  |
| B3 | (vide) | à-vérifier | Les 7 pages outils ont une page .astro (src/pages/ressources/outils/) ; le JSON ne compte que ~60 mots (charte-ia-entreprise.json : 59), mais le texte rendu n'a pas été mesuré. |  |
| B4 | (vide) | bloquée D14 | Liste à produire après B1 à B3 ; B1 est bloquée (D14) et B2 à faire. |  |
| C1 | (vide) | à-faire | F1 n8n-vs-make (+ zapier) : comparatifs/n8n-vs-make.json et n8n-vs-make-vs-zapier.json existent tous deux, aucune 301. Chevauche S70 (redirection « si GSC confirme »). |  |
| C2 | (vide) | à-faire | F2 claude-code-vs-cursor (+ codex, vibe) : comparatifs/claude-code-vs-cursor.json et claude-code-vs-codex-vs-vibe.json existent tous deux, aucune 301. |  |
| C3 | (vide) | à-faire | F3 agent IA 24/7 : blog/agent-ia-24-7-pme, agent-ia-toujours-actif-missions-pme, agents-ia-toujours-actifs-pme existent, aucune 301. Chevauche S70. |  |
| C4 | (vide) | à-faire | F4 claude-duet : guides/claude-duet + 3 articles blog/claude-duet-* existent, aucune 301 ; docs/state/21-goal-seo-geo-registre.md:56 les dit « à fusionner dans claude-duet (L.2) ». Chevauche S46. |  |
| C5 | (vide) | à-faire | F5 chatgpt-dots : guides/chatgpt-dots + 3 articles blog/chatgpt-dots-* existent, aucune 301 ; goal-registre :54 « à fusionner dans chatgpt-dots (L.2) ». Chevauche S46. |  |
| C6 | (vide) | à-vérifier | F6 claude-max : blog/claude-max-pme et claude-max-ou-team-petite-equipe existent, aucune 301 ; la seconde est à fusionner dans le hub prix (D24, goal-registre :55), mais la composition de F6 (chap. 06.1) n'est pas dans le pack. |  |
| C7 | (vide) | à-faire | F7 grok/deepseek → comparatif : guides/grok.json et guides/deepseek.json existent, aucun comparatif grok-deepseek dans src/content/comparatifs/. |  |
| C8 | (vide) | à-faire | F8 rh : Aucune 301 du thème dans depublished.ts ni astro.config.mjs ; pages cas-usages/rh, blog/ia-rh-pme, chatbot-rh-pme, formation-ia-rh-pme coexistent. Pages absorbées à identifier (chap. 06.1 absent du pack). |  |
| C9 | (vide) | à-faire | F9 sav : Aucune 301 du thème ; cas-usages/support-sav, blog/ia-sav-pme, guides/agent-sav-architecture coexistent. Pages absorbées à identifier (chap. 06.1 absent du pack). |  |
| C10 | (vide) | à-vérifier | F10 finance-comptabilite : Seule trace : `/secteurs/comptabilite` → `/services` (depublished.ts:70), qui n'est pas une fusion vers cas-usages/finance-comptabilite. Chap. 06.1 absent du pack. |  |
| C11 | (vide) | à-faire | F11 batiment : Aucune 301 du thème ; secteurs/batiment et blog/ia-artisan-batiment coexistent. Pages absorbées à identifier (chap. 06.1 absent du pack). |  |
| C12 | (vide) | à-faire | F12 e-commerce : Aucune 301 du thème ; secteurs/e-commerce et blog/chatgpt-shopping-e-commerce coexistent. Pages absorbées à identifier (chap. 06.1 absent du pack). |  |
| C13 | (vide) | à-faire | F13 industrie-logistique : Aucune 301 du thème ; secteurs/industrie et blog/ia-pme-industrielle coexistent. Pages absorbées à identifier (chap. 06.1 absent du pack). |  |
| C14 | (vide) | à-faire | F14 automatisations (matrice) : Aucune 301 du thème dans depublished.ts ni astro.config.mjs ; services/automatisations.json toujours en place. Contenu de la matrice à lire au chap. 06.1 (absent du pack). |  |
| C15 | (vide) | à-vérifier | F15 claude-pme + diagnostic : depublished.ts : `/ressources/diagnostics/claude-pme` → `/ressources/guides/claude-pme` existe, mais date de 936e04f0 (2026-10-04), avant le chap. 06.1 (23/11) : F15 vise sans doute d'autres pages encore vivantes ; le chap. 06.1 n'est pas dans le pack. |  |
| C16 | (vide) | à-faire | F16 coût projet / logiciel : Aucune 301 du thème ; guides/cout-projet-ia-pme, combien-coute-un-agent-ia-pme, cout-integration-claude-pme, refonte-logiciel-metier coexistent. Chap. 06.1 absent du pack. |  |
| D1 | (vide) | à-vérifier | services/agents-ia.json existe (updatedAt 11/11) ; seule 1 ligne contient « 12 agents/douze/tableau » : tableau des 12 agents, H2 sur mesure contre étagère, prix et FAQ non confirmés. |  |
| D2 | (vide) | à-vérifier | services/base-de-connaissance-ia.json existe (17 lignes citent RAG ou chatbot interne) ; H2 et FAQ demandés non confirmés. |  |
| D3 | (vide) | à-vérifier | services/agents-ia/agent-support-client.json : aucune occurrence de WhatsApp, HubSpot ni e-commerce ; services/agent-support-client.json absent. Préciser l'emplacement avant de conclure. |  |
| D4 | (vide) | à-vérifier | blog/application-metier-exemples-pme.json : title « Application métier : définition et exemples par service en PME » ne contient plus « sur mesure » ; lien d'ancre exacte vers le service non vérifié. S75 reprend ce billet. |  |
| D5 | (vide) | à-vérifier | seoTitle_fr actuels (le <title> réel) : agents-ia « Agents IA pour entreprise : un agent par mission, supervisé », systemes-operationnels-ia « Agence automatisation IA : workflows, agents, audit gratuit », automatisation-n8n « Agence n8n pour PME : prix, délais, exemples de flux », integration-claude « Agence Claude, intégrateur Claude pour PME : audit gratuit » ; la cible du chap. 05 n'est pas dans le pack. PR #205 retouche integration-claude et automatisation-n8n. |  |
| D6 | (vide) | à-faire | formations/claude-code, n8n, claude : seoTitle_fr porte encore le jeton « dès {{prix.formation.f1}} € HT par session » (ex. formations/n8n.json). Claude-code modifiée le 16/11 : pas avant le 07/12. |  |
| D7 | (vide) | à-vérifier | outils/charte-ia-entreprise.json : 59 mots (R2 : 61), mais la page rendue est src/pages/ressources/outils/charte-ia-entreprise.astro, non mesurée. PR #221 ne touche que title, H1 et intro. |  |
| D8 | (vide) | à-vérifier | guides/automatisation-factures-fournisseurs-pme.json : 3 343 mots, cite déjà la facturation électronique (lignes 39 et 224) ; comparatif d'outils et ROI non confirmés. S101 reprend ce guide. |  |
| D9 | (vide) | à-vérifier | comparatifs/formateur-ia-organisme-freelance-agence.json existe ; title et H2 non lus. |  |
| D10 | (vide) | à-vérifier | PR #222 ne touche que l'intro de 8 pages villes (implantations/*.json) ; blocs formation, dev sur mesure et preuves locales non vérifiés. D29 (03/12) encadre les villes sans présence réelle. |  |
| D11 | (vide) | à-vérifier | Nombre de liens entrants contextuels de guides/mistral-ai et guides/gemini : mesure possible seulement sur un build (check-internal-mesh.mjs), non faite. Se recoupe avec S66/S67. |  |
| D12 | (vide) | à-vérifier | src/lib/seo/schema-builder.ts:213 émet déjà `sameAs` (SITE.sameAs) et `knowsAbout` pour Organization ; `founder` et l'énoncé d'entité de l'accueil non lus ; liste des profils sameAs à fournir par Simon. |  |
| D17 | Simon | Simon | Décision (page application mobile, R1 D17 en attente). |  |
| D21 | Simon | Simon | Décision (drain de logs Vercel, R1 D21 nouvelle). |  |
| E1 | (vide) | à-faire | /formations/ia-entreprise : src/content/formations/ : seules automatisation, chatgpt, claude-code, claude, make, n8n ; ia-entreprise absente. Pilier manquant (P01 §13). |  |
| E2 | (vide) | à-faire | /services/developpement-sur-mesure : Aucune page services/developpement-sur-mesure sur origin/main. Pilier manquant (P01 §13). |  |
| E3 | (vide) | à-faire | /formations/agents-ia : Absente de src/content/formations/. |  |
| E4 | (vide) | à-faire | /services/agent-vocal-ia : Aucune page agent-vocal-ia dans src/content/. |  |
| E5 | (vide) | à-faire | /services/erp-crm-sur-mesure : Aucune page erp-crm-sur-mesure ; seul comparatifs/crm-sur-mesure-vs-crm-du-marche existe. |  |
| E6 | (vide) | caduque | guides/claude-desktop : Remplacée par S43 (« Claude Desktop : installer et régler en entreprise »). Page absente. |  |
| E7 | (vide) | à-faire | guides/claude-api : Aucune page claude-api dans src/content/guides/. |  |
| E8 | (vide) | à-faire | blog/claude-code-prix : Aucun article claude-code-prix ; S41 (hub prix) en traitera le sujet. |  |
| E9 | (vide) | à-faire | guides/installer-claude-code : Aucun guide installer-claude-code (seul blog/installer-hermes-agent-premier-agent). |  |
| E10 | (vide) | bloquée D3 | secteurs/juridique : secteurs/juridique absent ; pages secteurs en attente (D3). Recoupe N2 (avocats-juridique). |  |
| E11 | (vide) | bloquée D3 | secteurs/rh-recrutement : secteurs/rh-recrutement absent ; pages secteurs en attente (D3). Recoupe N3/N9. |  |
| E12 | (vide) | à-faire | ressources/templates-n8n + 10 templates testés : Aucune page templates-n8n ni dossier de templates sur origin/main. Q8 publie 3 templates sur GitHub. |  |
| E13-E24 | (vide) | caduque | Liste du chap. 06.5, remplacée par L.4 (annexe L) : l'index du pack dit « A09 remplace 3.4, 6.5 et 25.4 pour l'ordre de création » (00-INDEX.md, ligne A09) ; l'ordre est piloté par S72. |  |
| F1 | (vide) | à-faire | Aucun plan de liens par silo versé (docs/strategy/ ne contient ni 07.3 ni script de contrôle dédié) ; recoupe S66, S67, S71. |  |
| F2 | (vide) | à-faire | Liens cas clients ↔ services (chap. 07.4) : aucun commit ni fichier identifié ; chap. 07 absent du pack. |  |
| F3 | (vide) | fait-main | Fonction lue, antérieure à R2 : scripts/check-internal-mesh.mjs (commit 936e04f0, 2026-10-04) rapporte sur dist/client les liens entrants contextuels et orphelines ; exécuté à chaque CI (.github/workflows/ci.yml:196). Pas de lancement hebdomadaire distinct. |  |
| G1 | (vide) | à-faire | docs/seo/outreach/ absent de origin/main. |  |
| G2 | (vide) | à-faire | docs/seo/outreach/fiches.md absent ; docs/seo/backlinks-annuaires.md (21/10) ne contient pas les textes de fiches alignés sur l'énoncé d'entité. |  |
| G3 | (vide) | à-faire | docs/seo/geo-tracking.csv absent de origin/main. |  |
| G4 | (vide) | à-faire | Aucune liste de partenaires et clients à solliciter dans docs/seo/ (hors backlinks-annuaires.md, annuaires seulement). |  |
| G5 | (vide) | à-faire | Aucun plan de contenus invités dans docs/seo/. |  |
| H1 | (vide) | à-faire | `git grep cta_intent` sur origin/main : 0 occurrence (content.config.ts et src). |  |
| H2 | (vide) | bloquée (fourchettes de Simon, hors R1) | Dépend des fourchettes validées par Simon dans pricing.ts ; aucun ID R1. |  |
| H3 | (vide) | à-vérifier | 4 pages « qui cliquent » listées au chap. 12.4, absent du pack ; encadrés non identifiables. |  |
| I1 | (vide) | à-vérifier | docs/seo/keywords.json : 352 entrées ; la liste des 66 requêtes du chap. 02.12 n'est pas dans le pack. PR #224 en ajoute 36. |  |
| I2 | (vide) | à-vérifier | docs/seo/ROUTINE.md:459 couvre clics, impressions, CTR, position, indexation ; le tableau du chap. 13.2 (domaines référents, citations GEO, leads) n'est pas dans le pack. |  |
| I3 | (vide) | à-faire | Échéance fin décembre 2026 ; rien d'écrit à ce jour. Dépend des relevés S24/S91. |  |
| J1 | (vide) | à-faire | src/content/blog/claude-extension-chrome.json existe, aucune 301 (astro.config.mjs, depublished.ts) vers guides/claude-in-chrome-entreprise. |  |
| J2 | (vide) | à-vérifier | audits/audit-ia-pme.json (rendu par src/pages/audit-ia-pme.astro) : pas de seoTitle_fr, title « Audit IA gratuit pour PME : 45 min, vos tâches classées » contient « audit ia ». État atteint mais antérieur à la rédaction de la tâche (updatedAt 2026-11-11) : on ne sait pas si J2 visait autre chose. |  |
| J3 | (vide) | caduque | Remplacée par M2 (« l'optimiser au lieu de la créer », page guides/claude-fonctionnalites-pme) ; le hub final est S41 (D24). |  |
| J4 | (vide) | bloquée J4 | R1 J4 « en attente » : Simon doit confirmer qu'il peut revendre ou configurer des licences Claude. |  |
| J5 | (vide) | bloquée (accord de Simon, hors R1) | Page /agence-ia : accord de Simon requis (R2). Aucune page agence-ia sur origin/main. |  |
| J6 | (vide) | caduque | Remplacée par S4 (6 avis d'outils, 1 par semaine, gabarit G8), elle-même bloquée par D19 et D20. |  |
| J7 | (vide) | à-faire | docs/seo/competitors.json : 6 concurrents (dernier ajout tensoria.fr, 2026-11-02) ; ni ClaudIn-GENIAL-IA4OPS ni les concurrents du chap. 15 ajoutés. |  |
| J8 | (vide) | à-faire | formations/chatgpt.json : seoTitle_fr « Formation ChatGPT en entreprise : dès {{prix.formation.f1}} € HT par session » : « formation chatgpt » présent mais jeton de prix encore dans le title. |  |
| J9 | (vide) | à-faire | guides/hermes-agent.json : seoTitle_fr « Hermes Agent : installation, sécurité, prix (2026) », sans « hermes ia » ; page révisée par la routine depuis le 30/11 sans changer le title. |  |
| K1 | (vide) | à-faire | Aucune page /services/ia-marketing ; seule lp/systeme-ia-marketing.json (noindex). |  |
| K2 | (vide) | à-faire | cas-usages/support-sav.json : pas de seoTitle_fr, title « Automatisation du service client : par où commencer · Waimia », pas « IA service client en PME ». Règle des 3 semaines levée (updatedAt 11/11). |  |
| K3 | (vide) | à-faire | services/crm-scoring-routing.json : seoTitle_fr « Automatisation CRM : notation, affectation en 2 à 4 semaines », sans « CRM IA ». |  |
| K4 | (vide) | en-PR #221 | PR #221 : title « Charte IA d'entreprise : modèle gratuit pour PME (PDF, Word) » et H1 « Charte IA d'entreprise : un modèle à adapter pour PME » (charte-ia-entreprise.astro). Partiel : H2 « conformité IA en entreprise » et lien audit non vus. |  |
| K5 | (vide) | à-faire | Aucun guide « mode agent ChatGPT » dans src/content (seule une FAQ de claude-code-vs-cursor mentionne le mode agent). |  |
| K6 | (vide) | à-faire | guides/chatgpt-business.json : les H2 « ChatGPT Entreprise ou Business », « ancien ChatGPT Team » et « RGPD » ne figurent pas dans les H2 trouvés. |  |
| K7 | (vide) | à-vérifier | blog/ia-rh-pme.json renvoie déjà à /cas-usages/rh mais avec l'ancre « l'automatisation RH par l'IA », pas l'ancre exacte « ia rh » ; désignation de la page cible non confirmée. |  |
| K8 | (vide) | à-faire | docs/seo/keywords.json : « ia service client », « crm ia » et « mode agent chatgpt » absents (3 des 7) ; PR #224 ne les ajoute pas. |  |
| L1 | (vide) | à-faire | Aucun gabarit landing 13 sections ; src/content/lp/ ne compte que hub, site-web-intelligent, systeme-acquisition, systeme-ia-marketing, visibilite-google-ia. |  |
| L2 | (vide) | bloquée D9, D11 | /lp/logiciel-metier absent ; R2 : dépend de D9 (sprint 999 € et délais) et D11 (captures), tous deux « en attente ». |  |
| L3 | (vide) | à-faire | /lp/implementation-ia absent de src/content/lp/. |  |
| L4 | (vide) | caduque | Statut R2 « à revoir : fusion du 23/11 (D1, D8 caduques) ». |  |
| L5 | (vide) | bloquée D11 | services/applications-internes.json (2 791 mots) sans les cartes de prix demandées lues ; exige une capture de réalisation réelle, donc l'accord client de D11 (en attente). |  |
| L6 | (vide) | à-faire | Aucune page « Implémentation IA en PME : parcours, modules, prix » ; seul produits/intervention-implementation-ia (sans prix, selon R2). |  |
| L7 | (vide) | à-vérifier | StatCounter est utilisé par src/components/sections/StatCounter.astro (+ StatCounterValue.tsx) ; son emploi sur des montants en euros n'a pas été énuméré. |  |
| L8 | (vide) | bloquée D9, D11 | Doit lier L2 et L5, toutes deux bloquées (D9, D11) ; aucun article sur origin/main. |  |
| L9 | (vide) | bloquée D10 | /services/equipe-a-la-demande absent ; D10 « en attente » (R1 recommande : produit, pas page SEO). |  |
| L10 | (vide) | à-faire | docs/seo/competitors.json : aucune entrée ziema.fr. |  |
| L11 | (vide) | à-faire | Aucun champ « besoin » ni « budget » dans src/pages/contact.astro ni les formulaires (git grep name=budget/besoin : 0). |  |
| L12 | (vide) | à-vérifier | docs/seo/journal.md (vague 1 du 14/10) : CTA du hero au-dessus de la bannière sur 10 pages sur 11, exception /tarifs mobile (CTA à 907 px pour 844). Pas de re-mesure sur le build actuel. |  |
| L13 | (vide) | à-faire | Aucune section « Coût de ce que vous payez déjà » dans src/content ni src/sections. |  |
| L14 | (vide) | à-faire | docs/directives/04c absent (`git grep 04c docs/directives` : 0). |  |
| M1 | (vide) | à-faire | Ordre de priorité de K2 puis K7 ; K2 non fait, K7 incertain. |  |
| M2 | (vide) | à-faire | guides/claude-fonctionnalites-pme.json : seoTitle_fr « Prix de Claude en 2026 : Pro, Max, Team pour une PME » (comme dans R2), updatedAt 2026-11-16 ; optimisation non faite. Recoupe S41 (D24). |  |
| M3 | (vide) | à-faire | PR #222 ne touche que l'intro de 8 pages villes ; title et H1 « agence IA [ville] » des 10 pages implantations non alignés. Règle des 3 semaines et indexation à vérifier d'abord. |  |
| M4 | (vide) | bloquée D3 | Pages secteurs : D3 « en attente ». |  |
| M5 | (vide) | à-faire | services/seo-geo-contenu/referencement-ia.json : aucune section « audit GEO / audit de visibilité IA » identifiée ; PR #205 touche la page (title et H1) sans cette section. |  |
| M6 | (vide) | bloquée D11 | Page « agence logiciel métier » : arbitrage avec L5 (bloquée D11) à rendre d'abord. |  |
| M7 | (vide) | bloquée D10 | Dépend de L9, elle-même bloquée par D10. |  |
| M8 | (vide) | à-faire | docs/seo/keywords.json : « ia service client », « automatisation des processus rh », « agence logiciel métier » absents. |  |
| M9 | (vide) | Simon | Session Ahrefs sur le compte partagé (exports, Site Explorer ziema.fr). |  |
| N1 | (vide) | bloquée D3 | /secteurs/comptabilite est redirigée vers /services (src/data/depublished.ts:70) ; D3 « en attente ». |  |
| N2 | (vide) | bloquée D3 | /secteurs/avocats-juridique absent ; D3 « en attente » ; passage en index après relecture de Simon. |  |
| N3 | (vide) | à-faire | cas-usages/rh.json existe ; H2 « cabinets de recrutement » non confirmé. N9 (cabinets-recrutement) reste lié à D3. |  |
| N4 | (vide) | bloquée D3 | secteurs/e-commerce.json et batiment.json existent ; réécriture des secteurs dépend de D3. |  |
| N5 | (vide) | bloquée D3 | secteurs/industrie.json existe ; D3 « en attente ». |  |
| N6 | (vide) | bloquée D3 | secteurs/agence.json existe ; page partenaires marque blanche : D3 et D13 « en attente ». |  |
| N7 | (vide) | bloquée D3 | Applique le gabarit à toutes les pages secteurs ; D3 « en attente ». |  |
| N8 | (vide) | à-faire | Aucune fiche formation hôtellerie-restauration dans src/content/formations/. |  |
| N9 | (vide) | bloquée D3 | Décision sur agences-immobilieres et cabinets-recrutement après la session 18.6 ; D3 « en attente ». |  |
| O1 | (vide) | à-faire | src/data/page-recipes.json contient 5 recettes anciennes (dernier commit c8433a5b, 2026-07-16), pas 11 gabarits G1 à G11. |  |
| O2 | (vide) | en-PR #226 | Règles ajoutées à check-page-rhythm (hero sans visuel, 3 sections texte d'affilée, 5 mêmes sections d'ouverture), PR #226. |  |
| O3 | (vide) | caduque | Remplacée par S15 et S16 (gabarit G1 révisé, une page tête par semaine). |  |
| O4 | (vide) | à-faire | Aucune trace de réécriture des 12 études de cas au gabarit G4 (src/content/cases/ : 11 fichiers). |  |
| O5 | (vide) | à-faire | Les lead magnets existent (src/content/outils/) mais le gabarit G5 n'existe pas (O1 à faire). |  |
| O6 | (vide) | à-faire | Gabarit G9 inexistant (O1 à faire). |  |
| O7 | (vide) | à-faire | Aucune table article → service lié → lead magnet générée depuis `cluster`. |  |
| P1 | (vide) | à-faire | data/titles-metas-reco-2026-11-30.csv absent d'origin/main ; PR #205 retouche 14 pages mais sur la table S45, pas sur ce CSV. | 3-12 (inféré : « titles et metas en 3 vagues ») |
| P2 | (vide) | à-faire | Aucun arbitrage des 5 grappes de 21.3 versé ; recoupe S46, S61, S70. |  |
| P3 | (vide) | à-faire | Fusions de 21.4 : aucune 301 ajoutée depuis le 23/11 (derniers commits de depublished.ts : 266d84d5). |  |
| P4 | (vide) | à-faire | src/integrations/sitemap-hygiene.mjs ne retire que noindex, redirigées, canoniques ; aucune règle « actualité > 90 jours sans impression ». |  |
| P5 | (vide) | bloquée D4 | check-calendar.mjs : plafond supprimé le 11/11 (Infinity) ; D4 « à confirmer » (R1). |  |
| P6 | (vide) | à-faire | Règles 1 à 4 du maillage (21.6) : aucune extension de check-internal-mesh.mjs (dernier commit 79ff8d21, 2026-10-08). |  |
| P7 | (vide) | à-faire | Séquentielle : après P6. Liste à produire pour Simon (10 par jour au plus). |  |
| Q1 | Simon + agent | en-PR #200 | PR #200 ouverte (docs/strategy/17-redirections-virtuoseweb.json, étape 2). Étape 3 : fusion, 301 actives sur virtuoseweb.fr, changement d'adresse GSC par Simon (D15). | 5 |
| Q2 | Simon | Simon | R2 : fait le 30/11 (lien de la fiche Activateur France Num vers waimia.com, constaté par Simon). Hors dépôt ; reste le texte (R1). |  |
| Q3 | Simon | Simon | Fiche Google Business Profile et demandes d'avis : compte Google de Simon. | 6 |
| Q4 | Simon | Simon | 6 annuaires P1 (docs/seo/backlinks-annuaires.md) : comptes et envois externes de Simon. | 6 |
| Q5 | Simon | Simon | Liens et témoignages croisés chez 5 clients : prises de contact de Simon. |  |
| Q6 | agent | bloquée D24 | Page prix de Claude de référence = hub S41, bloqué par D24 ; la mise à jour mensuelle relèvera ensuite de la routine. |  |
| Q7 | agent + Simon | à-faire | Baromètre IA PME : agent (questionnaire, page de résultats) ; collecte et diffusion par Simon. Lancement visé : janvier. |  |
| Q8 | agent | à-faire | Aucun template n8n ni dépôt GitHub dédié sur origin/main ; outils/pack-skills-claude-pme existe (source). |  |
| R1 | Simon | Simon | Texte de la fiche France Num à remplacer (compte de Simon). | 6 |
| R2 | Simon | Simon | Lien du client Les Carnets de Montpellier : à modifier sur son site (hors dépôt). |  |
| R3 | Simon, 3 h | Simon | Profils impli.fr, mon-expert-digital.com, digitiz.fr, gowork.fr, Malt, verif.com, Crunchbase : comptes de Simon (3 h). |  |
| R4 | agent | à-faire | implantations/bordeaux.json (title « Agence IA à Bordeaux, siège de Waimia ») sans la section « agence de référencement et site web à Bordeaux » ; chevauche S37 (version locale courte). |  |
| R5 | agent | à-vérifier | guides/refonte-site-internet.json : title « Refonte de site internet : étapes, coût et SEO à garder » (cible « étapes, coût, 301 ») ; seo-local.json : « SEO local : fiche Google, pages par ville et avis » ; PR #200 touche guides/refonte-site-internet.json (étape 2) ; page tarifs web non lue. |  |
| R6 | agent | à-faire | Aucun H2 « SEO WordPress » ni « SEO Shopify » dans src/content/services/ ; pages services/wordpress et shopify absentes. |  |
| R7 | agent | à-faire | Aucun comparatif « logiciel par métier » au gabarit G8 ; un par mois. |  |
| R8 | agent | à-faire | Gabarit G3 révisé absent de page-recipes.json ; aucun contrôle de similarité de texte (O1 à faire). |  |
| R9 | agent | à-faire | Aucun marquage « catalogue » vérifié ; D16 tranchée (tout garder). À vérifier dans src/data/ avant exécution. |  |
| S1 | agent | à-faire | Aucun scripts/content_gap.py sur origin/main. |  |
| S2 | agent | à-faire | Questions de 25.4 non intégrées (chap. 25.4 absent du pack). |  |
| S3 | agent | à-faire | blog/creer-agent-ia-claude.json existe ; élargissement à 3 méthodes non confirmé, title à revoir après 3 semaines. |  |
| S4 | agent, après D19 et D20 | bloquée D19, D20 | D19 « en attente » et D20 « à fournir » (liste des outils réellement branchés). |  |
| S5 | agent | à-faire | Seul comparatifs/crm-sur-mesure-vs-crm-du-marche existe ; « meilleurs CRM pour PME » (G8) absent. |  |
| S6 | agent + Simon | à-faire | Agent : gabarit produit, programme, financement, schéma Course. Simon : dates, avis, Qualiopi via Akigora. Dans les semaines 3 à 12. | 3-12 |
| S7 | agent | à-faire | Aucun test « Claude en panne » dans docs/ ni src/content. |  |
| S8 | Simon | Simon | Bing Webmaster Tools : importer la propriété GSC (compte de Simon). |  |
| S9 | Simon | Simon | Session Ahrefs mensuelle (compte partagé). |  |
| S10 | agent | à-faire | Bilan de fin de phase au journal ; échéance fin de phase 1, indicateurs 25.7 absents du pack. |  |
| S11 | agent | caduque | Remplacée par S73 (corriger les `href` doublement échappés de guides/claude-ia.json et garde au build ; PR #207). | 1 |
| S12 | agent | caduque | Écartée : annexe M, M.5 lecture 3 « On garde les paramètres » ; décision du 15/10/2026. | 3 |
| S13 | agent | en-PR #225 | Contrôle quotidien de robots.txt, PR #225. | 2 |
| S14 | Simon | Simon | Vercel → Firewall : règles et mode challenge vis-à-vis de Googlebot (compte Vercel). | 2 |
| S15 | agent | en-PR #226 | Recette service-g1 et check-page-rhythm, PR #226. | 3-12 |
| S16 | agent | à-faire | Refontes G1 révisé non faites (S15 d'abord) ; cible pour les 6 pages : une par semaine. | 3-12 |
| S17 | agent | caduque | Remplacée par S75 (blog/application-metier-exemples-pme : title, schéma, section comparative). |  |
| S18 | agent | à-vérifier | src/integrations/above-fold.mjs rend la première section visible sans JS ; le texte visible par défaut pour toutes les animations d'apparition n'est pas mesuré. |  |
| S19 | agent | à-faire | Aucun relevé Lighthouse 100 sur les 12 gabarits ni relèvement des tokens secondaires versé. |  |
| S20 | agent | caduque | Remplacée par S80 (2 liens en 404 : zeliq.com, lalettreduconseil.com, plus vérification des 403 et 503). |  |
| S21 | agent | caduque | Remplacée par S79 (distinguer title et H1 sur les 6 pages de M.5). |  |
| S22 | Simon + agent | à-faire | Agent : intégration YouTube. Simon : tourner les 4 vidéos (hors dépôt). | 3-12 |
| S23 | Simon | Simon | Demandes d'inclusion koino, impli, lafabriquedunet ; fiche cofounderbase (comptes et e-mails de Simon). | 7 |
| S24 | Simon | Simon | Mesure GEO mensuelle (11 + 20 prompts) ; docs/seo/geo-baseline/ absent d'origin/main. | 3-12 |
| S25 | agent | à-faire | Aucun tableau de bord mensuel GSC, Umami, leads dans docs/seo/ ; PR #208 ajoute seulement la lecture Umami. | 3-12 |
| S26 | agent | à-faire | comparatifs/crm-sur-mesure-vs-crm-du-marche existe ; diagnostic de sortie d'index et lien depuis applications-internes non faits. |  |
| S27 | agent | à-faire | Aucun audit RGAA manuel versé (D22 « après l'audit manuel »). |  |
| S28 | Simon | Simon | Fiche d'identité unique à copier sur aiautomationdb, cofounderbase, Malt, Crunchbase, Sortlist (comptes de Simon). |  |
| S29 | Simon | Simon | Présence hebdomadaire sur Reddit et forums (compte de Simon). |  |
| S30 | agent + Simon | à-faire | guides/claude-gratuit.json existe ; PR #224 ajoute la requête « claude gratuit » à keywords.json. Agent : ciblage ; Simon : demande d'indexation GSC. |  |
| S31 | agent | bloquée D25 | services/seo-geo-contenu.json : seoTitle_fr « Agence SEO pour PME : visites suivies jusqu'à la demande » ; referencement-ia porte déjà « Agence GEO : être cité par ChatGPT et Perplexity, mesuré ». D25 doit trancher qui porte « agence GEO ». |  |
| S32 | agent | à-faire | Aucune occurrence de « wimea » dans src/ ni docs/seo/ROUTINE.md ; `alternateName` à ajouter au schéma Organization (schema-builder.ts). |  |
| S33 | Simon | Simon | Suivi mensuel Semrush AI Search (compte partagé) dans docs/seo/geo-baseline/ (absent). |  |
| S34 | agent | à-faire | Rejeu trimestriel Ahrefs Batch Analysis des 60 URL ; liste exports3/33 absente du dépôt. Accès Ahrefs requis ; première échéance à fixer. |  |
| S35 | agent | à-faire | docs/seo/ROUTINE.md ne contient aucune règle « nouveauté Claude sous 48 h dans la page de fond » (les 48 h citées concernent le sitemap news et la fraîcheur). |  |
| S36 | agent, après D23 | bloquée D23 | D23 (classement comparatif d'agences avec Waimia) « nouvelle », non tranchée. |  |
| S37 | agent | à-faire | implantations/bordeaux.json (updatedAt 11/11) non réduit à 7 à 8 sections ; chevauche R4. |  |
| S38 | agent | bloquée D25 | Page « Agence GEO » sur seo-geo-contenu : dépend de D25 (qui porte « agence GEO »). |  |
| S39 | agent | à-faire | Accueil version courte centrée sur la preuve : non fait ; PR #213 ne change que le H1. |  |
| S40 | Simon | Simon | Suivi trimestriel du panel Semrush (compte partagé). |  |
| S41 | agent, après D24 | bloquée D24 | Hub « Prix de Claude » absent ; D24 « nouvelle », non tranchée. Goal-registre :86 la confirme bloquée. |  |
| S42 | agent | en-PR #205 | PR #205 : integration-claude.json et donnees-reporting.json ; accueil via #213 (H1) ; automatisations laissée à systemes-operationnels-ia (goal-registre :73, M.10) ; agent-support-client et agents-ia-open-source relèvent des silos S90 (#215). Partiel. |  |
| S43 | agent | à-faire | Aucun guide claude-desktop ; guides/claude-code-entreprise.json existe, section installation et prix non confirmée. |  |
| S44 | agent | caduque | Tranchée par l'audit Semrush du 02/12 : JSON-LD lu sur 100 % des pages sans erreur (P01 §14 point 1, ligne 259). |  |
| S45 | agent | en-PR #205 | PR #205 ajoute docs/seo/table-requetes-par-page.csv (table versée au dépôt). |  |
| S46 | agent | à-vérifier | Pages dots et agent-ia-toujours-actif révisées par la routine depuis le 23/11 (commits 93727dc7, f69591a2, 4712e8a1) ; goal-registre :85 « à faire », mais l'état des 4 cannibalisations n'est pas relu. |  |
| S47 | agent | à-faire | 17 pages listées au K.3/K.4.2 (hors pack) ; goal-registre ne les mentionne pas comme faites. |  |
| S48 | agent + Simon | à-faire | Agent : hub formations, sections ville, mention Qualiopi. Simon : accord Akigora. D29 (03/12) tranche les villes gardées. |  |
| S49 | agent | à-faire | guides/agent-ia-definition.json existe ; section « IA agentique » non confirmée ; goal-registre :89 la place avant S72. |  |
| S50 | agent | à-faire | Aucune page « Installer n8n » ; guides/n8n-auto-heberge-rgpd.json existe. |  |
| S51 | agent | à-vérifier | Coché « oui » dans R2 (relevé Ahrefs du 01/12) ; aucune trace sur origin/main. |  |
| S52 | Simon | Simon | Éligibilité à l'annuaire partenaires de claude.com (compte de Simon). |  |
| S53 | Simon | Simon | Ouvrir la newsletter Substack (compte de Simon). |  |
| S54 | agent | à-faire | guides/ai-act-pme-calendrier.json existe ; « Calendrier des sorties Claude 2026 » et « Prix des LLM pour PME » absents. |  |
| S55 | Simon | Simon | Campagne de 10 contacts éditoriaux sur 6 mois (e-mails de Simon). |  |
| S56 | agent | à-vérifier | Coché « oui » dans R2 (reprise du 01/12, annexe) ; aucune trace sur origin/main. |  |
| S57 | agent, puis Simon pour l'envoi | à-faire | docs/seo/disavow-waimia.txt absent (seul disavow-candidats-2026-10-13.txt) ; nécessite l'export Ahrefs ; l'envoi reste à Simon. |  |
| S58 | agent | à-faire | comparatifs/geo-vs-seo.json existe (title « GEO vs SEO · où mettre le budget… ») ; optimisation et 12 liens entrants non confirmés. |  |
| S59 | Simon + agent | à-faire | Agent : VideoObject, transcription. Simon : enregistrer les vidéos de 2 à 4 min (hors dépôt). |  |
| S60 | agent | à-vérifier | Même mécanique que S85/S90 (table S45, PR #205 et #214 à #223) ; recouvrement exact avec les listes OPSC (138 H1, 83 titles) non établi. |  |
| S61 | agent | à-vérifier | Page claude-pme retouchée par la routine le 30/11 (7c6c3f02) et le 01/12 (59bfe4c9), risques-claude-pme touchée depuis le 23/11 ; les 4 cannibalisations de K.4.4 non relues. |  |
| S62 | Simon | Simon | Demandes d'ajout koino et La Fabrique du Net (e-mails de Simon). |  |
| S63 | agent | à-faire | goal-registre :83 « à faire ». |  |
| S64 | Simon | Simon | Position Tracking Semrush (compte partagé qui efface les projets). |  |
| S65 | agent | à-faire | docs/seo/carte-thematique* absent d'origin/main ; data/carte-thematique-waimia.csv à verser. |  |
| S66 | agent | à-faire | goal-registre :84 « à faire » ; guides/claude-ia à 30 liens entrants visés. |  |
| S67 | agent | à-faire | goal-registre :84 « à faire ». |  |
| S68 | agent, après D25 | bloquée D25 | D25 « nouvelle », non tranchée (goal-registre :87). |  |
| S69 | agent, après D26 | bloquée D26 | D26 « nouvelle », non tranchée (goal-registre :88). |  |
| S70 | agent | à-faire | goal-registre :85 « à faire, redirection seulement si GSC confirme » ; les 4 pages « toujours actif » existent. |  |
| S71 | agent | à-faire | goal-registre :84 « à faire » ; aucun bloc « Pour aller plus loin » par sous-thème. |  |
| S72 | agent | à-faire | goal-registre :89 : dans le goal depuis le 6/12, après S49 ; S65 (carte) d'abord. |  |
| S73 | agent, PR | en-PR #207 | PR #207 : src/content/guides/claude-ia.json, scripts/check-escaped-hrefs.mjs et package.json (garde au prebuild) ; CI SUCCESS. | 1 (via S11) |
| S74 | agent | caduque | Reprise par S99 (H1 « Agence IA pour PME », R2 : « reprend S74 ») ; PR #213. La section de 250 mots « Comment se passe une mission » n'est pas dans S99 : à rattacher à S39 si voulue. |  |
| S75 | agent | à-faire | goal-registre :83 « à faire » ; le seoTitle_fr a déjà 57 caractères avec « Application métier » (« Application métier : définition simple et exemples en PME ») : restent schéma ou image, section comparative, réduction du texte. |  |
| S76 | agent | à-faire | goal-registre :83 « à faire ». |  |
| S77 | agent | à-faire | Tableaux M.2 hors pack ; aucun commit. |  |
| S78 | agent, PR, après D27 | bloquée D27 | D27 « nouvelle », non tranchée (goal-registre :26). |  |
| S79 | agent | à-faire | goal-registre :83 « à faire ». |  |
| S80 | agent | à-faire | En cours : balayage de 1 276 liens externes le 6/12, 3 vrais 404 (zeliq, La Lettre du conseil, brochure Euromed). |  |
| S81 | agent | à-faire | goal-registre :83 « à faire ». |  |
| S82 | agent, PR | à-faire | goal-registre :83 « à faire » ; cas sous src/content/cases/ (amploi, balzeo, les-carnets-de-montpellier) sans attribut de lien suivi relevé. |  |
| S83 | agent | à-faire | Aucune 301 d'URL cassée avec backlinks ajoutée (derniers commits de redirections : 266d84d5). Export Ahrefs requis. |  |
| S84 | Simon | Simon | Demandes d'ajout codeur.com, index-ia.fr, etc. (e-mails de Simon). |  |
| S85 | agent, PR avec S42 | en-PR #205 | Vague 1 : PR #205 (14 pages commerciales). Vagues suivantes : S90. |  |
| S86 | Simon | Simon | Proposition à la rédaction de France Num (compte et e-mail de Simon). |  |
| S87 | Simon | Simon | Valider la PR #204 (guide Nod n8n, docs/seo/calendrier-editorial.json, 2026-W50) : fusion par Simon. |  |
| S88 | Simon, 10 par jour | Simon | Demandes d'indexation dans Search Console (10 par jour). |  |
| S89 | agent, PR | à-vérifier | src/integrations/sitemap-hygiene.mjs retire déjà les pages noindex depuis 936e04f0 (2026-10-04) ; l'audit du 02/12 en voyait 4 : cause à mesurer sur un build (/implantations). |  |
| S90 | agent, PR par silo | en-PR #214 à #224 | Une PR par silo : #214 (S4), #215 (S2), #216 (S3), #217 (S5), #218 (S6), #219 (S8), #220 (S9), #221 (S10), #222 (S1), #223 (S7), #224 (keywords.json) ; docs/state/21-goal-seo-geo-registre.md:71-82. |  |
| S91 | Simon, 10 min, puis chaque semaine | Simon | Lecture Umami sur 30 jours, segment « Visiteurs réels », puis chaque semaine (compte Umami). |  |
| S92 | agent, PR, après accord de Simon sur le texte | bloquée (accord de Simon sur le texte, hors R1) | Relance J+3 : accord de Simon sur la mention requis (D31 adoptée le 03/12, texte à valider) ; goal-registre :24. |  |
| S93 | agent, PR | en-PR #210 | PR #210 : LeadCapture.astro, CtaFormInline.astro, lead-magnet-delivery.ts ; CI SUCCESS. |  |
| S94 | agent, PR, après le lien de Simon | bloquée (lien Cal 15 min de Simon, hors R1) | goal-registre :22 : bloquée par le lien du créneau de 15 minutes. |  |
| S95 | agent, PR, après la photo de Simon | bloquée (photo de Simon, hors R1) | goal-registre :23 : bloquée par la photo de Simon. |  |
| S96 | agent, PR | en-PR #211 | PR #211 : src/styles/global.css (`.acc` sans italique) ; CI SUCCESS. |  |
| S97 | agent, PR | en-PR #212 | PR #212 : sur-titres sans « § », accueil sans bandeau ni flèches de ligne (Kicker, ChapterLabel, Hero) ; fichiers communs avec #213. |  |
| S98 | Simon puis agent | à-faire | Agent : insertion des captures et citations. Simon : fournir une capture par cas client et l'accord de citation (D11). |  |
| S99 | agent, PR dédiée | en-PR #213 | PR #213 : H1 de l'accueil « Agence IA pour PME et ETI » (HeroHome.astro) ; CI SUCCESS. |  |
| S100 | routine | routine | Qui = routine ; en cours : commits « SEO 2026-12-03 » (n8n 3 stable), « 2026-12-04 » (Claude Managed Agents sur Amazon Bedrock), « 2026-12-05 » (Gems Gemini). |  |
| S101 | agent, une page par semaine | à-faire | Remonter application-metier-exemples-pme puis automatisation-factures-fournisseurs-pme, une page par semaine ; aucune mesure à 4 semaines. |  |
| S102 | Simon | Simon | Fiches Sortlist, La Fabrique du Net, Cloudlist ; demandes aux clients (compte de Simon). |  |
| S103 | routine, mensuel | routine | Qui = routine, mensuel ; revue du CTR des positions 1 à 10 (ROUTINE.md, collecte GSC). |  |
| S104 | agent, PR | à-faire | goal-registre :83 « à faire » ; mention OPCO dans les CTA des actualités Claude et formations/claude. |  |
| S105 | agent, PR, après une clé d'API Umami fournie par Simon | bloquée (clé API Umami de Simon, hors R1) | R2 : après une clé d'API Umami fournie par Simon. PR #208 couvre une lecture Umami hebdomadaire par navigateur, pas l'API. |  |

## Résumé

Lignes du tableau : 254 (227 entrées de R2, C1 à C16 et E1 à E12 éclatées, E13 à E24 en une ligne).

| État | Nombre |
|---|---|
| fait-main | 1 |
| en-PR | 11 |
| caduque | 15 |
| Simon | 30 |
| routine | 2 |
| bloquée | 36 |
| à-faire | 128 |
| à-vérifier | 31 |
| Total | 254 |

Détail des `bloquée` : bloquée (accord de Simon sur le texte, hors R1) : 1 ; bloquée (accord de Simon, hors R1) : 1 ; bloquée (clé API Umami de Simon, hors R1) : 1 ; bloquée (fourchettes de Simon, hors R1) : 1 ; bloquée (lien Cal 15 min de Simon, hors R1) : 1 ; bloquée (photo de Simon, hors R1) : 1 ; bloquée D10 : 2 ; bloquée D11 : 2 ; bloquée D14 : 2 ; bloquée D19, D20 : 1 ; bloquée D23 : 1 ; bloquée D24 : 2 ; bloquée D25 : 3 ; bloquée D26 : 1 ; bloquée D27 : 1 ; bloquée D3 : 10 ; bloquée D4 : 2 ; bloquée D9, D11 : 2 ; bloquée J4 : 1.

Détail des `en-PR` : en-PR #200 : 1 ; en-PR #205 : 3 ; en-PR #207 : 1 ; en-PR #210 : 1 ; en-PR #211 : 1 ; en-PR #212 : 1 ; en-PR #213 : 1 ; en-PR #214 à #224 : 1 ; en-PR #221 : 1.

`fait-main` : F3.

## Liste ordonnée des `à-faire` (128)

D'abord les tâches citées en §6 (ordre 1 à 7, puis 3-12), ensuite l'ordre des lignes de R2. Les `à-faire` séquentielles sont marquées (séq.), les mixtes (agent + Simon) portent la part de Simon dans la preuve du tableau. Les `à-vérifier` ne figurent pas ici : ils demandent une lecture avant d'être planifiés.

1. S13 (§6 : 2) : Routine : contrôle quotidien de robots.txt (200 + contenu) ; alerte dans le journal en cas…
2. S12 (§6 : 3) : Remplacer /contact?offer=…&intent=… par /contact#offre=… ; adapter la lecture côté formulaire…
3. P1 (§6 : 3-12 (inféré : « titles et metas en 3 vagues »)) : Appliquer data/titles-metas-reco-2026-11-30.csv, vague 1 : les 10 pages éligibles à la règle…
4. S6 (§6 : 3-12) : Pages formation au gabarit produit : programme, dates, financement, avis ; schéma Course.
5. S15 (§6 : 3-12) : Gabarit G1 révisé (26.5) dans page-recipes.json ; contrôle check-page-rhythm : 9 à 11…
6. S16 (§6 : 3-12) (séq. : après S15) : Refonte G1 révisée : automatisation-n8n, automatisation-make, applications-internes,…
7. S22 (§6 : 3-12) : 4 vidéos YouTube intégrées (26.9).
8. S25 (§6 : 3-12) : Tableau de bord mensuel croisant GSC, Umami et leads par canal, en annexe du journal SEO.
9. A4 : Désactiver la soumission Indexing API pour les pages ordinaires…
10. A6 : Garde « ≥ 3 liens contextuels entrants avant publication » ajoutée à check:silos ou à un…
11. A8 : (priorité basse : Ahrefs « Broken backlinks » = 0, aucune 404 ne reçoit de lien) Règles…
12. B2 : Bloc « À la une » sur la home et sur /ressources vers : services/automatisations,…
13. C1 : F1 n8n-vs-make (+ zapier)
14. C2 : F2 claude-code-vs-cursor (+ codex, vibe)
15. C3 : F3 agent IA 24/7
16. C4 : F4 claude-duet
17. C5 : F5 chatgpt-dots
18. C7 : F7 grok/deepseek → comparatif
19. C8 : F8 rh
20. C9 : F9 sav
21. C11 : F11 batiment
22. C12 : F12 e-commerce
23. C13 : F13 industrie-logistique
24. C14 : F14 automatisations (matrice)
25. C16 : F16 coût projet / logiciel
26. D6 (séq. : claude-code pas avant le 07/12) : Titles des formations (claude-code, n8n, claude) sans jeton de prix. Pas avant : 02/12…
27. E1 : /formations/ia-entreprise
28. E2 : /services/developpement-sur-mesure
29. E3 : /formations/agents-ia
30. E4 : /services/agent-vocal-ia
31. E5 : /services/erp-crm-sur-mesure
32. E7 : guides/claude-api
33. E8 : blog/claude-code-prix
34. E9 : guides/installer-claude-code
35. E12 : ressources/templates-n8n + 10 templates testés
36. F1 : Plan de liens par silo (tableau du chap. 07.3), silo par silo. Preuve : script de contrôle…
37. F2 : Liens cas clients ↔ services (chap. 07.4).
38. G1 : Rédiger les 6 e-mails de prise de contact aux éditeurs de listicles (chap. 10, G1) + un…
39. G2 : Textes des fiches annuaires (France Num, Sortlist, La Fabrique du Net, Clutch, Malt, LinkedIn)…
40. G3 : docs/seo/geo-tracking.csv avec les 20 prompts (chap. 10.4) et un gabarit de relevé.
41. G4 : Liste des partenaires et clients à solliciter pour un lien (chap. 11.2 rang 3) + e-mail type.
42. G5 : Plan de 3 contenus invités (sujets, médias cibles, angle chiffré).
43. H1 : Champ cta_intent dans content.config.ts + 6 blocs de CTA. Preuve : build OK, chaque collection…
44. I3 (séq. : échéance fin décembre) : Revue à J+30 (fin décembre) : comparer avec 13.2, ajuster.
45. J1 : Fusion F17 : /blog/claude-extension-chrome → /ressources/guides/claude-in-chrome-entreprise,…
46. J7 : Mettre à jour docs/seo/competitors.json avec les concurrents observés (chap. 15, N10).
47. J8 : /formations/chatgpt : title sans jeton de prix, cible « formation chatgpt » (2,1 K, KD 6).
48. J9 : Guide hermes-agent : intégrer « hermes ia » (1,0 K, KD 1) au H1 et au title.
49. K1 : Créer le pilier « IA marketing pour PME : agents, contenus, leads » (URL proposée…
50. K2 : /cas-usages/support-sav : title « IA service client en PME : par où commencer » (moins de 60…
51. K3 : /services/crm-scoring-routing : intégrer « CRM IA » au title et au H1 (300, KD 2, CPC 5 $).…
52. K5 : Guide « Mode agent de ChatGPT et agents Claude : ce qu'ils font vraiment en PME ». Cibles :…
53. K6 : /ressources/guides/chatgpt-business : ajouter les H2 « ChatGPT Entreprise ou Business », «…
54. K8 : Ajouter à docs/seo/keywords.json : ia marketing, ia service client, crm ia, ia rh, charte ia…
55. L1 : Créer le composant de gabarit landing page (13 sections du chap. 16.6), réutilisable, avec les…
56. L3 : Créer /lp/implementation-ia : parcours en 4 étapes (audit gratuit, sprint de cadrage,…
57. L6 : Créer la page produit « Implémentation IA en PME : parcours, modules, prix » qui assemble…
58. L10 : Ajouter ziema.fr à docs/seo/competitors.json (type : concurrent d'offre développement + modèle…
59. L11 : Formulaire de contact : ajouter les choix fermés « besoin » et « budget » (tranches alignées…
60. L13 : Créer la section « Coût de ce que vous payez déjà » (chap. 16.10) : exemple étiqueté avec ses…
61. L14 : Ajouter à docs/directives/04-voix-redactionnelle.md une section « 04c · Copy de conversion »…
62. M1 : Priorité n° 1 des retitrages : K2 (ia service client, +1 100 %), puis K7 avec « automatisation…
63. M2 : Correction du 30/11 : la page existe déjà (/ressources/guides/claude-fonctionnalites-pme,…
64. M3 : Aligner les 10 pages /implantations/ sur « agence IA [ville] » (title, H1). Commencer par…
65. M5 : /services/referencement-ia : section « audit GEO / audit de visibilité IA » (250 cumulés, en…
66. M8 : Ajouter à docs/seo/keywords.json : ia service client, automatisation des processus rh,…
67. N3 : /cas-usages/rh : H2 « cabinets de recrutement », plus les requêtes recrutement (fiche n° 3).
68. N8 : Fiche formation « IA pour l'hôtellerie et la restauration » (fiche n° 11), maillée depuis…
69. O1 : Écrire les 11 gabarits dans src/data/page-recipes.json (sections, ordre, variantes…
70. O2 : Contrôle de build check-page-rhythm : refus de deux pages du même type avec les 5 mêmes…
71. O4 : Réécrire les 12 études de cas au gabarit G4 en commençant par Amploi, Inbound Value et Brow.X…
72. O5 : Lead magnets au gabarit G5 : charte IA, calculateur ROI, grille des tâches, guide d'achat…
73. O6 : Hubs au gabarit G9 : /ressources, /ressources/guides, /blog, /cas-clients, /services.
74. O7 : Encadré de conversion contextuel sur les 112 articles : table article → service lié → lead…
75. P2 : Trancher les 5 grappes de 21.3 (liens d'ancre, H2 retirés, 301).
76. P3 : Fusions de 21.4 (301 à un seul saut, contenu utile repris, sitemap mis à jour).
77. P4 : Règle « actualité > 90 jours sans impression → hors sitemap » dans sitemapHygiene.
78. P6 : Maillage 21.6, règles 1 à 4 ; check-internal-mesh étendu.
79. P7 (séq. : après P6) : Après P6 : liste des URL non indexées importantes envoyée à Simon pour inspection manuelle…
80. Q7 : Baromètre IA PME : questionnaire, collecte, page de résultats avec graphiques intégrables…
81. Q8 : Publier 3 templates n8n et le pack de skills sur GitHub, avec lien vers la page source.
82. R4 : /implantations/bordeaux : section « Agence de référencement et site web à Bordeaux » (1 200,…
83. R6 : H2 « SEO WordPress » et « SEO Shopify » dans /services/wordpress et /services/shopify.
84. R7 : Comparatifs « logiciel par métier » au gabarit G8, un par mois : gestion de chantier BTP, CRM…
85. R8 : Gabarit G3 révisé (24.4) dans page-recipes.json, plus le contrôle de similarité de texte entre…
86. R9 : Marquer « catalogue » les sections non utilisées par waimia.com (24.5) ; aucune suppression.
87. S1 : Script scripts/content_gap.py ajouté au dossier de données ; rejouer à chaque export…
88. S2 : Intégrer les questions de 25.4 dans les 7 pages listées (H2 + réponse courte + FAQ structurée).
89. S3 : Élargir /blog/creer-agent-ia-claude à 3 méthodes, même URL, title revu après 3 semaines de…
90. S5 : Comparatif « meilleurs CRM pour PME » (G8).
91. S7 : Test « Claude en panne » (3 mois), avec critère de repli.
92. S10 (séq. : fin de phase) : Bilan de fin de phase dans le journal : indicateurs de 25.7, décision de passage ou de…
93. S19 : Contraste : relever les tokens de texte secondaire ; Lighthouse accessibilité à 100 sur les 12…
94. S26 : Comparatif crm-sur-mesure : diagnostic de sortie de l'index, lien depuis applications-internes.
95. S27 : Audit RGAA manuel sur 5 gabarits ; corrections.
96. S30 : Indexation et ciblage de claude-gratuit, puis de la page prix et de claude-pro-vs-team sur «…
97. S32 : Capter « wimea » (260 recherches) : mention « Waimia (parfois écrit Wimea) » dans la page…
98. S34 (séq. : trimestriel) : Rejouer chaque trimestre l'Ahrefs Batch Analysis des 60 URL (liste dans exports3/33) pour…
99. S35 : Règle « nouveauté Claude sous 48 h dans la page de fond » dans docs/seo/ROUTINE.md ; pages…
100. S37 : implantations/bordeaux en version locale courte (modèle GENIAL et IA4OPS) : 7 à 8 sections,…
101. S39 : Accueil : version courte centrée sur la preuve (modèle ClaudIn), avec les chiffres réels des…
102. S43 : Créer « Claude Desktop : installer et régler en entreprise » (12,1 k, KD 19) ; ajouter une…
103. S47 : Intégrer le champ lexical K.3 et les mots OPSC K.4.2 dans les 17 pages listées, sans allonger…
104. S48 : Grappe formation : formations (hub) + sections « formation IA à [ville] » sur les pages ville…
105. S49 : Section « IA agentique » (définition, différence avec agent IA) dans…
106. S50 : Page « Installer n8n (Docker, VPS, auto-hébergé) » reliée à guides/n8n-auto-heberge-rgpd et…
107. S54 : Répliquer le format « calendrier / outil daté » (seul contenu à liens naturel) : « Calendrier…
108. S57 : Préparer docs/seo/disavow-waimia.txt au niveau domaine à partir du Backlink Audit (1,6 k…
109. S58 : Corrigé par l'annexe L (L.5) : le guide existe déjà (ressources/comparatifs/geo-vs-seo, 0…
110. S59 : Vidéos courtes (2 à 4 min, écran + voix) sur les 4 pages où le top 10 en a et nous non :…
111. S63 : Ajouter « intelligence artificielle » en toutes lettres une fois par page (premier paragraphe…
112. S65 : Verser data/carte-thematique-waimia.csv dans docs/seo/ du repo comme table de référence silo /…
113. S66 : Maillage des piliers sous-reliés : guides/claude-ia (1 → au moins 30 liens entrants depuis les…
114. S67 : Relier les 31 pages sans lien contextuel entrant (liste dans le CSV, colonne…
115. S70 : Fusionner les 4 pages « agent toujours actif » en 2 (missions et coût) ; rediriger…
116. S71 : Ajouter à chaque pilier le bloc « Pour aller plus loin » par sous-thème (L.3, règle 2) ;…
117. S72 (séq. : après S49 et S65) : Exécuter la liste L.4 dans l'ordre, à raison de 3 publications par semaine dont une mise à…
118. S75 : blog/application-metier-exemples-pme : title < 60 caractères avec « application métier », un…
119. S76 : guides/claude-ia : remplacer la moitié des « Claude AI » par « Claude d'Anthropic » ou « l'IA…
120. S77 : Intégrer les mots des tableaux M.2 dans les pages concernées, en remplaçant du texte existant…
121. S79 : Distinguer title et H1 sur les 6 pages de M.5 : le title ajoute un bénéfice ou l'année, le H1…
122. S80 : Remplacer les 2 liens externes en 404 (zeliq.com, lalettreduconseil.com) par une source…
123. S81 : Couper les paragraphes de plus de 4 phrases sur les 5 pages signalées « paragraphes trop longs…
124. S82 : Passer en lien suivi les 3 liens vers les sites clients (Amploi, Balzeo, Carnets de…
125. S83 : Exporter d'Ahrefs (Site Explorer, « Best by links » filtré sur 404) les URL cassées qui…
126. S98 : Une capture réelle par cas client et une citation nommée quand le client l'accepte.
127. S101 : Remonter blog/application-metier-exemples-pme puis…
128. S104 : « Finançable par votre OPCO » dans les CTA des actualités Claude et sur formations/claude,…
