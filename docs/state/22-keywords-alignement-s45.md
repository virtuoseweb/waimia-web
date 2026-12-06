# Proposition : aligner `docs/seo/keywords.json` sur la table S45 (S90)

Ce fichier est une proposition. `keywords.json` est la configuration que la routine SEO quotidienne lit et modifie (`docs/seo/ROUTINE.md`, sections 4 et 5). Le brief du 6/12 interdit de toucher aux fichiers de la routine : rien n'est modifié tant que Simon n'a pas tranché.

Comparaison du 6/12 (table S45 du 2/12 ; `keywords.json` d'`origin/main` `ecb41eac`, 352 lignes) :

- 302 requêtes S45 ;
- 99 présentes avec la même page cible ;
- 13 présentes avec une page cible différente (tableau 1) ;
- 189 absentes, dont 87 avec un volume connu (tableau 2).

## 1. Cibles en désaccord : laquelle garder

| Requête | `keywords.json` | S45 | Garder | Pourquoi |
|---|---|---|---|---|
| prestataire ia | `/` | `/services` | S45 | `/services` décrit l'offre de prestataire ; l'accueil porte « agence ia » |
| accompagnement ia | `/services/consultant-ia-claude` | `/ressources/guides/accompagnement-ia-pme` | S45 | un guide dédié existe |
| conformité ai act | `/ressources/guides/ai-act-pme-calendrier` | `/conformite-ia` | S45 | `/conformite-ia` est le pilier commercial du silo S10 (carte L) |
| risques claude pme | `/blog/risques-claude-pme` | `/blog/mods-claude-code-securite-pme` | keywords.json | S45 pointe vers la page des mods Claude Code : cannibalisation (K.4.4) |
| claude entreprise | `/services/integration-claude` | `/ressources/outils/kit-conformite-claude-entreprise` | keywords.json | pilier commercial du silo S4 selon la carte L ; S45 pointe vers un PDF |
| openclaw 2.0 | `/ressources/guides/openclaw` | `/blog/openclaw-2-0-migration-changements` | S45 | un article dédié existe |
| agent ia toujours actif | `/blog/agents-ia-toujours-actifs-pme` | `/blog/agent-ia-toujours-actif-missions-pme` | attendre S70 | fusion des 4 pages en 2 prévue |
| claude code | `/ressources/guides/claude-code-entreprise` | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | keywords.json | `claude-code-entreprise` est la page de fond ; S45 pointe vers un comparatif |
| claude finance | `/ressources/guides/claude-pme` | `/ressources/guides/claude-finance-pme` | S45 | une page dédiée existe |
| agence seo | `/services/seo-geo-contenu` | `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | keywords.json | S45 pointe vers le comparatif des formateurs IA : erreur d'import |
| formation ia marketing | `/formations` | `/blog/formation-ia-marketing-pme` | S45 | un article dédié existe |
| cabinet conseil ia | `/services/consultant-ia-claude` | `/blog/ia-cabinet-conseil` | keywords.json | requête ambiguë ; « cabinet de conseil en IA » = page consultant |
| agence ia bordeaux | `/implantations/bordeaux` | `/agence` | keywords.json | la page ville est la cible naturelle ; S45 pointe vers `/agence` |

Conclusion : la table S45 n'est pas plus sûre que `keywords.json`. Sur 13 désaccords, elle a raison 6 fois et tort 6 fois (erreurs d'import OPSC) ; un cas attend S70. Un alignement en bloc dégraderait la routine.

## 2. Requêtes S45 absentes de `keywords.json`, avec volume

Proposition : ajouter en priorité 3 celles qui ont un volume d'au moins 150 et une page cible réelle. La routine les promeut ensuite si elles prennent des impressions.

| Requête | Page | Volume |
|---|---|---|
| claude ia | `/ressources/guides/claude-ia` | 344000 |
| llm | `/ressources/guides/llm-rag-dirigeant` | 27100 |
| agence wordpress | `/services/wordpress` | 5400 |
| claude gratuit | `/ressources/guides/claude-gratuit` | 2900 |
| agence webflow | `/services/webflow` | 1900 |
| agence seo local | `/services/seo-local` | 1900 |
| claude opus | `/ressources/guides/quel-modele-claude-choisir` | 1800 |
| maintenance site internet | `/services/maintenance-growth` | 1300 |
| claude agent | `/ressources/guides/claude-managed-agents` | 1100 |
| claude code github | `/blog/agent-de-code-ci-github-actions` | 880 |
| référencement ia | `/services/referencement-ia` | 800 |
| geo vs seo | `/ressources/comparatifs/geo-vs-seo` | 800 |
| claude mcp | `/blog/connecter-claude-wordpress-shopify-mcp` | 800 |
| agence meta ads | `/services/publicite-en-ligne` | 720 |
| développement sur-mesure | `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | 700 |
| claude team | `/blog/claude-projets-coordinateur-team` | 700 |
| claude platform | `/ressources/comparatifs/claude-platform-vs-openai-platform` | 600 |
| mcp claude | `/ressources/guides/mcp-claude` | 600 |
| développement saas sur mesure | `/services/mvp-saas` | 600 |
| claude code vs cursor | `/ressources/comparatifs/claude-code-vs-cursor` | 590 |
| gemini entreprise | `/ressources/guides/gemini` | 500 |
| chatgpt entreprise | `/services/integration-chatgpt-openai` | 480 |
| mistral vs claude | `/ressources/comparatifs/mistral-vs-claude-pme` | 350 |
| agence ia nantes | `/implantations/nantes` | 300 |
| création site internet pme | `/services/site-web-ia` | 300 |
| agence no code marseille | `/implantations/marseille` | 260 |
| ia e-commerce | `/secteurs/e-commerce` | 260 |
| ia industrie | `/secteurs/industrie` | 260 |
| agence ia lille | `/implantations/lille` | 250 |
| clé api claude | `/blog/cles-api-automatisation-securite-pme` | 250 |
| extension claude pour chrome | `/blog/claude-extension-chrome` | 250 |
| microsoft claude | `/blog/claude-microsoft-copilot-pme` | 210 |
| apparaître sur chatgpt | `/blog/apparaitre-dans-chatgpt-pme` | 210 |
| ia et rh | `/blog/ia-rh-pme` | 200 |
| agence airtable bordeaux | `/implantations/bordeaux` | 170 |
| ai acts | `/blog/ai-act-pme-utilisatrice-ia` | 170 |
| agence ia dijon | `/implantations/dijon` | 150 |
| automatisation de la saisie comptable | `/blog/saisie-automatique-factures-pme` | 150 |
| centralisation des données | `/services/centralisation-donnees` | 150 |
| contenu ia seo | `/blog/contenu-ia-seo-google-penalise` | 150 |
| agence seo pme | `/services/seo-geo-contenu` | 150 |
| création landing page | `/services/landing-pages-tunnels` | 150 |
| landing page google ads | `/services/landing-page-google-ads` | 150 |
| agence llm strasbourg | `/implantations/strasbourg` | 140 |
| créer un agent ia avec claude | `/blog/creer-agent-ia-claude` | 140 |
| reporting pme | `/services/donnees-reporting` | 140 |
| visibilité ia | `/ressources/guides/mesurer-visibilite-ia-chatgpt` | 140 |
| calcul roi ia | `/ressources/outils/calculateur-roi-ia` | 110 |
| facture électronique pme | `/blog/facture-electronique-reception-pme` | 110 |
| claude n8n | `/blog/trier-emails-entrant-claude-n8n` | 110 |
| automatisation factures | `/services/agent-traitement-documents` | 100 |
| automatisation pme | `/ressources/guides/taches-a-automatiser-pme` | 100 |
| formation ia pme | `/blog/formation-ia-generative-pme` | 100 |
| ia et tpe pme cas d'usage | `/cas-usages` | 100 |
| ia comptable | `/blog/ia-cabinet-comptable` | 100 |
| faux avis clients | `/blog/faux-avis-ia` | 90 |
| email de prospection | `/blog/cnil-email-professionnel-devine-prospection` | 90 |
| claude actualité | `/actualites` | 90 |
| facture automatique | `/blog/relance-factures-impayees-automatique-pme` | 80 |
| comparatif claude chatgpt | `/ressources/comparatifs` | 80 |
| comment choisir une agence ia | `/ressources/guides/choisir-agence-ia-pme` | 70 |
| article 50 ai act | `/blog/ai-act-article-50-images-publicitaires` | 70 |
| consultation ia | `/blog/consultation-cse-ia` | 70 |
| automatisation du service client | `/cas-usages/support-sav` | 70 |
| ia prospection commerciale | `/blog/ia-equipe-commerciale` | 60 |
| agent ia qualification leads | `/services/agent-qualification-leads` | 50 |
| assistant ia claude | `/blog/ia-zendesk-intercom-vs-assistant` | 50 |
| tableau de bord pme | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | 50 |
| suivi des leads | `/cas-usages/generer-plus-de-leads` | 50 |
| cold email b2b | `/services/cold-email-b2b` | 50 |
| n8n auto hébergé | `/ressources/guides/n8n-auto-heberge-rgpd` | 40 |
| consultant ia pme | `/services/consultant-ia-claude` | 40 |
| claude team premium | `/blog/claude-chatgpt-mistral-offres-equipe` | 40 |
| base de connaissance ia entreprise | `/services/base-de-connaissance-ia` | 30 |
| ia vs automatisation | `/blog/agent-ia-vs-automatisation-classique-2026` | 30 |
| tutoriel claude | `/ressources/guides/tutoriel-make-tri-emails-claude` | 30 |
| prix agence automatisation ia | `/tarifs/marketing-digital` | 30 |
| logiciel seo ia pour pme | `/blog/logiciel-seo-ia-pme` | 30 |
| ia pour organisme de formation | `/blog/ia-organisme-de-formation` | 30 |
| artisan ia | `/blog/ia-artisan-batiment` | 30 |
| tarif agence ia | `/tarifs` | 20 |
| financement ia pme | `/ressources/guides/aides-financement-projet-ia` | 20 |
| ai act pme | `/ressources/guides/ai-act-pme-calendrier` | 20 |
| automatisation réseaux sociaux | `/services/automatisation-reseaux-sociaux` | 20 |
| diagnostic ia pme | `/ressources` | 20 |
| agent ia en entreprise | `/blog/agent-ia-entreprise-exemples` | 10 |
| claude team vs pro | `/blog/claude-pro-vs-team` | 10 |

Les requêtes sans volume (reste d'import OPSC, titres de pages) ne sont pas proposées.
