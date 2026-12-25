# Demandes d'indexation dans Search Console : la liste du jour

Refaite le 25/12/2026, le soir où les pages réécrites sont en ligne. L'état de chaque page vient de l'inspection du 23/12 (`docs/seo/data/2026-W52/gsc-index.json`, commit `d0477ebd`) : sur les 264 pages à classer, 203 étaient dans l'index de Google, 54 n'y étaient pas, 7 n'avaient pas encore été inspectées. Aucun relevé ne dit encore que Google a lu un texte du 25/12. Lot L12 de `32-strategie.md`.

**Le geste** (Simon, compte Search Console) : coller l'adresse dans « Inspection de l'URL », puis cliquer sur « Demander une indexation ». Dix adresses par jour. Au premier refus de Google, s'arrêter et reprendre le lendemain à la même ligne.

**Pourquoi à la main.** C'est le seul geste dont un essai montre l'effet ici. Au 18/10, 60 pages étaient dans le même état, hors index et sans date de lecture : 6 des 8 demandées le lendemain étaient indexées le 25/10, et aucune des 52 autres. Limites : huit pages, en octobre ; une page indexée n'est pas encore une page classée ; et Google revient aussi sans qu'on le lui demande (105 pages lues les 21 et 22/12).

**L'ordre.** D'abord les pages qui vendent et dont le texte est neuf : celles que Google n'a pas, puis les plus cherchées. Trois exceptions passent devant.

- `/secteurs/agence` et `/secteurs/conseil` : tant que Google ne les a pas lues, deux articles ne peuvent pas les rejoindre (2.3 de `32-strategie.md`). Une fois demandées, regarder leur date de lecture dans l'inspection d'adresse.
- `/ressources/guides/claude-gratuit` : jamais lue, quand « claude gratuit » et ses variantes font 18 510 recherches par mois.

Viennent ensuite quatre pages qui font des clics et que Google n'a pas relues depuis novembre, ou depuis septembre pour le guide Claude des PME (sans lecture, le relevé du 22/01/2027 ne dirait rien d'elles), les pages qui vendent jamais lues, puis celles lues pour la dernière fois en octobre ou en novembre, et enfin les contenus. Les sept villes sans adresse ni client n'y sont pas : aucun travail avant le relevé du 15/04/2027.

### Jour 1

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 1 | https://waimia.com/secteurs/agence | servie en `noindex` jusqu'au 25/12 | « création site internet marque blanche » | 440 |
| 2 | https://waimia.com/secteurs/conseil | lue en `noindex`, le 23 septembre | « agent ia cabinet de conseil » | 97 |
| 3 | https://waimia.com/ressources/guides/claude-gratuit | jamais lue | « claude gratuit » | 18 510 |
| 4 | https://waimia.com/secteurs/esn | lue en `noindex`, le 23 septembre | « agent ia esn » | 485 |
| 5 | https://waimia.com/secteurs/comptabilite | jamais lue | « ia expert comptable » | 331 |
| 6 | https://waimia.com/services/integration-chatgpt-openai | jamais lue | « agence chatgpt » | 180 |
| 7 | https://waimia.com/services/agent-traitement-documents | jamais lue | « automatisation des documents » | 150 |
| 8 | https://waimia.com/secteurs/startup-logiciel | lue en `noindex`, le 23 septembre | « intégrer l'ia dans son saas » | non mesuré |
| 9 | https://waimia.com/services/sequences-de-suivi | lue le 22 décembre, non retenue | « relance automatique devis » | non mesuré |
| 10 | https://waimia.com/services/publicite-en-ligne | ancien texte, lu le 10 décembre | « agence google ads » | 25 340 |

### Jour 2

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 11 | https://waimia.com/services/landing-pages-tunnels | ancien texte, lu le 16 novembre | « création landing page » | 15 882 |
| 12 | https://waimia.com/services/wordpress | ancien texte, lu le 14 octobre | « freelance wordpress » | 13 476 |
| 13 | https://waimia.com/services/ia-marketing | ancien texte, lu le 22 décembre | « agence marketing ia » | 12 840 |
| 14 | https://waimia.com/services/applications-internes | ancien texte, lu le 21 décembre | « logiciel sur mesure » | 7 531 |
| 15 | https://waimia.com/services/consultant-ia-claude | ancien texte, lu le 18 décembre | « conseil ia » | 5 006 |
| 16 | https://waimia.com/services/maintenance-growth | ancien texte, lu le 23 novembre | « maintenance site internet » | 3 960 |
| 17 | https://waimia.com/services/systemes-operationnels-ia | ancien texte, lu le 21 décembre | « agence automatisation ia » | 3 916 |
| 18 | https://waimia.com/tarifs/marketing-digital | ancien texte, lu le 24 novembre | « prix site internet » | 3 855 |
| 19 | https://waimia.com/services/prospection-automatisee | ancien texte, lu le 22 décembre | « agence de prospection b2b » | 3 775 |
| 20 | https://waimia.com/services/agent-support-client | ancien texte, lu le 21 décembre | « chatbot service client » | 3 416 |

### Jour 3

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 21 | https://waimia.com/services/erp-crm-sur-mesure | ancien texte, lu le 22 décembre | « crm sur mesure » | 2 204 |
| 22 | https://waimia.com/formations/ia-entreprise | ancien texte, lu le 15 décembre | « formation ia entreprise » | 2 037 |
| 23 | https://waimia.com/services/crm-scoring-routing | ancien texte, lu le 20 décembre | « intégrateur crm » | 1 843 |
| 24 | https://waimia.com/services/donnees-reporting | ancien texte, lu le 2 décembre | « reporting financier » | 1 680 |
| 25 | https://waimia.com/formations/chatgpt | ancien texte, lu le 21 décembre | « formation chatgpt » | 1 588 |
| 26 | https://waimia.com/secteurs/immobilier | ancien texte, lu le 20 décembre | « ia immobilier » | 1 417 |
| 27 | https://waimia.com/services/prospection-linkedin | ancien texte, lu le 22 décembre | « prospection linkedin » | 1 390 |
| 28 | https://waimia.com/services/site-web-ia | ancien texte, lu le 21 décembre | « création site internet pme » | 1 295 |
| 29 | https://waimia.com/services/mvp-saas | ancien texte, lu le 21 décembre | « développement saas sur mesure » | 1 230 |
| 30 | https://waimia.com/cas-usages/rh | ancien texte, lu le 21 décembre | « automatisation des processus rh » | 1 087 |

### Jour 4

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 31 | https://waimia.com/audit-ia-pme | ancien texte, lu le 16 décembre | « audit ia » | 960 |
| 32 | https://waimia.com/formations/n8n | ancien texte, lu le 21 décembre | « formation n8n » | 800 |
| 33 | https://waimia.com/secteurs/e-commerce | ancien texte, lu le 2 décembre | « ia e-commerce » | 760 |
| 34 | https://waimia.com/formations/make | ancien texte, lu le 18 décembre | « formation make » | 720 |
| 35 | https://waimia.com/services/automatisation-make | ancien texte, lu le 22 décembre | « agence make » | 607 |
| 36 | https://waimia.com/secteurs/batiment | ancien texte, lu le 22 décembre | « ia btp » | 417 |
| 37 | https://waimia.com/conformite-ia | ancien texte, lu le 2 décembre | « conformité ai act » | 406 |
| 38 | https://waimia.com/secteurs/formation | ancien texte, lu le 22 décembre | « agent ia organisme de formation » | 400 |
| 39 | https://waimia.com/services/base-de-connaissance-ia | ancien texte, lu le 16 novembre | « chatbot interne entreprise » | 310 |
| 40 | https://waimia.com/services/automatisation-n8n | ancien texte, lu le 21 décembre | « agence n8n » | 292 |

### Jour 5

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 41 | https://waimia.com/secteurs/services-b2b | ancien texte, lu le 21 décembre | « agent ia services b2b » | non mesuré |
| 42 | https://waimia.com/ressources/guides/claude-in-chrome-entreprise | ancien texte, lu le 16 novembre | « claude extension chrome » | 8 079 |
| 43 | https://waimia.com/ressources/guides/claude-pme | ancien texte, lu le 23 septembre | « déployer claude pme » | 60 |
| 44 | https://waimia.com/blog/claude-design-standalone-fermeture-14-decembre-2026 | ancien texte, lu le 19 novembre | « claude design fermeture » | non mesuré |
| 45 | https://waimia.com/ressources/comparatifs/claude-duet-vs-chatgpt-dots | ancien texte, lu le 15 novembre | « claude duet vs chatgpt dots » | non mesuré |
| 46 | https://waimia.com/services/application-mobile | neuve, pas encore inspectée | « développement application mobile » | 8 711 |
| 47 | https://waimia.com/services/site-internet-artisan | neuve, pas encore inspectée | « création site internet artisan » | 1 376 |
| 48 | https://waimia.com/services/site-internet-avocat | neuve, pas encore inspectée | « création site internet avocat » | 896 |
| 49 | https://waimia.com/formations/automatisation | jamais lue | « formation automatisation » | 610 |
| 50 | https://waimia.com/services/site-internet-expert-comptable | neuve, pas encore inspectée | « création site internet expert comptable » | 530 |

### Jour 6

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 51 | https://waimia.com/formations/claude-code | jamais lue | « formation claude code » | 500 |
| 52 | https://waimia.com/services/seo-geo-contenu | ancien texte, lu le 10 novembre | « agence seo pme » | 43 938 |
| 53 | https://waimia.com/services/audit-seo-technique | ancien texte, lu le 14 octobre | « agence audit seo » | 9 082 |
| 54 | https://waimia.com/services/redaction-seo-contenu | ancien texte, lu le 14 octobre | « agence content marketing » | 6 184 |
| 55 | https://waimia.com/services/referencement-ia | ancien texte, lu le 24 octobre | « agence geo » | 4 983 |
| 56 | https://waimia.com/services/sur-mesure-headless | ancien texte, lu le 19 octobre | « développement web sur mesure » | 3 458 |
| 57 | https://waimia.com/services/shopify | ancien texte, lu le 26 octobre | « agence seo shopify » | 2 068 |
| 58 | https://waimia.com/services/webflow | ancien texte, lu le 26 octobre | « agence webflow » | 1 820 |
| 59 | https://waimia.com/services/seo-local | ancien texte, lu le 13 octobre | « consultant seo local » | 1 510 |
| 60 | https://waimia.com/secteurs/liberal-independant | ancien texte, lu le 23 septembre | « ia profession libérale » | non mesuré |

### Jour 7

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 61 | https://waimia.com/services/integration-hermes-agent | ancien texte, lu le 15 novembre | « agence hermes agent » | non mesuré |
| 62 | https://waimia.com/ressources/guides/llm-rag-dirigeant | jamais lue | « llm » | 27 100 |
| 63 | https://waimia.com/ressources/guides/claude-skills | lue le 21 décembre, non retenue | « claude skills » | 5 558 |
| 64 | https://waimia.com/ressources/guides/claude-desktop | jamais lue | « claude desktop » | 4 943 |
| 65 | https://waimia.com/ressources/comparatifs/geo-vs-seo | jamais lue | « geo seo » | 2 620 |
| 66 | https://waimia.com/ressources/guides/cahier-des-charges-site-internet | jamais lue | « cahier des charges site internet » | 1 876 |
| 67 | https://waimia.com/ressources/outils/modele-tableau-de-bord-pme | jamais lue | « tableau de bord excel » | 1 600 |
| 68 | https://waimia.com/ressources/guides/quel-modele-claude-choisir | jamais lue | « claude opus » | 1 399 |
| 69 | https://waimia.com/blog/refonte-site-seo-sans-perdre-trafic | jamais lue | « refonte seo » | 1 360 |
| 70 | https://waimia.com/ressources/guides/chatgpt-business | jamais lue | « chatgpt business » | 1 312 |

### Jour 8

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 71 | https://waimia.com/ressources/comparatifs/claude-code-vs-codex-vs-vibe | jamais lue | « codex vs claude code » | 927 |
| 72 | https://waimia.com/ressources/guides/publicite-chatgpt | jamais lue | « chatgpt ads » | 880 |
| 73 | https://waimia.com/blog/agent-ia-gratuit | jamais lue | « agent ia gratuit » | 590 |
| 74 | https://waimia.com/blog/combien-coute-logiciel-metier-sur-mesure | jamais lue | « logiciel sur mesure prix » | 379 |
| 75 | https://waimia.com/ressources/guides/prompt-engineering-pme | jamais lue | « comment faire un bon prompt ia » | 330 |
| 76 | https://waimia.com/blog/microsoft-365-copilot-avis-prix | jamais lue | « copilot prix » | 260 |
| 77 | https://waimia.com/cas-clients/amploi | jamais lue | « amploi » | 260 |
| 78 | https://waimia.com/blog/transcription-reunions-ia-salaries | jamais lue | « ia compte rendu réunion » | 200 |
| 79 | https://waimia.com/ressources/guides/installer-claude-code | jamais lue | « installer claude code » | 195 |
| 80 | https://waimia.com/ressources/comparatifs/n8n-vs-make | jamais lue | « n8n vs zapier » | 184 |

### Jour 9

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 81 | https://waimia.com/implantations | jamais lue | « agence ia france » | 170 |
| 82 | https://waimia.com/cas-clients/inbound-value | jamais lue | « inbound value » | 140 |
| 83 | https://waimia.com/blog/logiciel-seo-ia-pme | jamais lue | « logiciel seo ia » | 100 |
| 84 | https://waimia.com/ressources/outils/grille-audit-visibilite-ia-geo | jamais lue | « audit visibilité ia » | 100 |
| 85 | https://waimia.com/ressources/outils/modele-cahier-des-charges-application-metier | jamais lue | « cahier des charges application métier » | 20 |
| 86 | https://waimia.com/blog/workflow-erreur-n8n-ia | jamais lue | « n8n error workflow » | 10 |
| 87 | https://waimia.com/ressources/guides/cout-projet-ia-pme | jamais lue | « combien coûte un projet ia » | 10 |
| 88 | https://waimia.com/ressources/guides/claude-ia | ancien texte, lu le 12 novembre | « claude ia » | 302 112 |
| 89 | https://waimia.com/ressources/guides/openclaw | ancien texte, lu le 18 novembre | « openclaw » | 74 970 |
| 90 | https://waimia.com/ressources/guides/mistral-ai | ancien texte, lu le 12 novembre | « le chat mistral » | 74 000 |

### Jour 10

| # | Adresse | Ce que Google a | Requête principale | Recherches par mois, toutes ses requêtes |
| --- | --- | --- | --- | --- |
| 91 | https://waimia.com/ressources/guides/refonte-site-internet | ancien texte, lu le 17 octobre | « refonte site internet » | 5 350 |
| 92 | https://waimia.com/ressources/guides/gemini | ancien texte, lu le 13 novembre | « gemini entreprise » | 1 183 |
| 93 | https://waimia.com/ressources/guides/claude-managed-agents | ancien texte, lu le 10 novembre | « claude agent » | 733 |
| 94 | https://waimia.com/ressources/guides/chatgpt | ancien texte, lu le 13 novembre | « fonctionnement de chatgpt » | 370 |
| 95 | https://waimia.com/ressources/guides/choisir-agence-ia-pme | ancien texte, lu le 8 octobre | « meilleure agence ia » | 320 |
| 96 | https://waimia.com/ressources/guides/accompagnement-ia-pme | ancien texte, lu le 18 octobre | « accompagnement ia » | 170 |
| 97 | https://waimia.com/ressources/guides/aides-financement-projet-ia | ancien texte, lu le 16 octobre | « subvention ia » | 90 |
| 98 | https://waimia.com/blog/agent-ia-vs-automatisation-classique-2026 | ancien texte, lu le 10 novembre | « ia vs automatisation » | 20 |

## La suite

Restent ensuite 20 pages jamais lues, sans demande mesurée : `/blog/data-act-changement-fournisseur-ia`, `/blog/dust-avis-prix`, `/blog/gemini-agent-minis-workspace-pme`, `/blog/ia-pour-powerpoint-entreprise`, `/blog/limova-avis-alternative`, `/blog/make-avis-prix`, `/blog/questions-editeur-logiciel-fonction-ia`, `/blog/remplacer-excel-par-une-application`, `/cas-clients/les-carnets-de-montpellier`, `/modeles-ia`, `/ressources/guides/ia-image-entreprise`, `/ressources/guides/ia-video-entreprise`, `/ressources/guides/rgpd-agents-ia-checklist`, `/ressources/outils/calendrier-sorties-claude`, `/ressources/outils/checklist-systeme-commercial-automatise`, `/ressources/outils/grille-cadrage-agent-ia`, `/ressources/outils/grille-taches-a-automatiser`, `/ressources/outils/pack-skills-claude-pme`, `/ressources/outils/plan-montee-en-competence-ia-equipe`, `/secteurs`.

1. **Qui entre dans la liste** : une page que Google n'a jamais lue, ou dont le texte, le title ou la description a changé depuis sa dernière lecture. Jamais une page qui va rediriger.
2. **Page nouvelle ou réécrite** : elle entre le jour de sa mise en ligne, à sa place dans l'ordre. Les 28 jours de son relevé partent de la lecture obtenue (6.1 de `32-strategie.md`).
3. **Chaque dimanche**, une page que Google a relue depuis le 25/12 sort de la liste sans attendre sa demande, et deux comptes sont écrits : pages hors index (54 au 23/12) et pages sans date de lecture (49). Ils doivent baisser.
4. **Page demandée et toujours hors index quatre semaines après, ou lue et non retenue** (« Explorée, actuellement non indexée ») : test de l'URL en direct, puis enrichir, mailler, fusionner ou rediriger. Deux pages étaient dans le second cas au 23/12 : `/ressources/guides/claude-skills` et `/services/sequences-de-suivi`, dont les textes sont neufs.

Une fois par mois, exporter aussi de Search Console le rapport « Découverte » des statistiques d'exploration : lui seul distingue une page que Google n'a jamais reçue d'une page reçue et non retenue.
