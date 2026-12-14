# Audit chiffré du 10/12/2026 : pages, données GSC et actions

Source des chiffres : export Search Console du pack Drive (`gsc-w50`, généré le 9/12/2026, données finales).
Recherche web, France et monde confondus. Référence de comparaison pour la remesure : cette fenêtre W50.

## 1. Ce que disent les totaux

| Fenêtre | Clics | Impressions | CTR | Position moyenne |
| --- | ---: | ---: | ---: | ---: |
| 12/10 au 8/11 (28 j) | 55 | 11 899 | 0,46 % | 32,0 |
| 9/11 au 6/12 (28 j) | 70 | 16 293 | 0,43 % | 27,2 |
| 23/11 au 29/11 (7 j) | 23 | 3 600 | 0,64 % | 27,7 |
| 30/11 au 6/12 (7 j) | 21 | 4 853 | 0,43 % | 23,6 |

Les impressions montent de 37 % et la position gagne près de 5 places. Les clics ne suivent pas : la plupart des impressions viennent de pages en position 25 à 60, où personne ne clique.

## 2. Limite qui conditionne tout le reste

La fenêtre s'arrête au 6/12. Presque toutes les pages ci-dessous ont été modifiées entre le 6 et le 10/12 : titres du pack, puis réécriture de la voix (lots 49 à 51). Les chiffres décrivent donc les anciens titres et les anciens textes.

Conséquence :
- aucune page modifiée après le 6/12 n'est retouchée tant que W51 et W52 ne sont pas lues ;
- seules les pages restées intactes sont corrigées d'après ces données (§ 5).

## 3. Matrice des 40 premières pages (28 jours)

« Modif. » = dernier commit sur `main` qui touche le fichier de contenu. « Remesure » = attendre les données postérieures à cette date.

| Page | Impr. | Clics | Pos. | Modif. | Diagnostic | Action |
| --- | ---: | ---: | ---: | --- | --- | --- |
| /blog/application-metier-exemples-pme | 3 051 | 0 | 29,3 | 10/12 | Grosse demande, page 3 ; cannibalise /services/applications-internes (pos. 51) | Remesure W52 ; titre du pack appliqué |
| /blog/claude-extension-chrome → guide claude-in-chrome-entreprise | 985 | 2 | 8,4 | 301 le 7/12 | « claude extension » 159 impr. pos. 6,9 ; la 301 transfère vers un guide orienté usage | Fait le 10/12 : lede du guide orienté installation, titre « Extension Claude in Chrome » |
| /ressources/guides/automatisation-factures-fournisseurs-pme | 928 | 2 | 30,0 | 7/12 | Page 3 | Remesure W52 ; titre du pack appliqué |
| /services/seo-geo-contenu | 850 | 0 | 34,9 | 10/12 | Requête concurrentielle, autorité | Netlinking (`docs/seo/netlinking/`) |
| /blog/claude-pro-vs-team | 761 | 20 | 6,5 | 7/12 | Meilleure page du site (29 % des clics) | Ne pas toucher |
| /implantations/toulouse | 750 | 0 | 42,8 | 7/12 | Locale concurrentielle | Autorité, fiche Google, liens locaux |
| /implantations/lyon | 393 | 0 | 59,9 | 7/12 | Idem | Idem |
| /services/agent-support-client | 369 | 0 | 48,9 | 10/12 | Autorité | Netlinking |
| /services/agents-ia | 349 | 0 | 56,7 | 7/12 | Autorité | Netlinking |
| /services/automatisation-make | 337 | 0 | 36,3 | 10/12 | Autorité | Netlinking |
| /ressources/comparatifs/claude-duet-vs-chatgpt-dots | 332 | 5 | 7,1 | 7/12 | Page 1, CTR 1,5 % | Remesure W52 |
| /implantations/marseille | 320 | 0 | 36,4 | 7/12 | Autorité locale | Idem Toulouse |
| /services/automatisation-n8n | 304 | 0 | 35,4 | 10/12 | Autorité ; « agence n8n toulouse » partagée avec /implantations/toulouse | Netlinking |
| /ressources/comparatifs/claude-vs-chatgpt-pme | 271 | 1 | 14,2 | 7/12 | Page 2 | Remesure W52, puis ancres internes |
| /implantations/lille | 270 | 0 | 48,1 | 7/12 | Autorité locale | Idem Toulouse |
| /blog/ai-act-pme-utilisatrice-ia | 243 | 1 | 14,9 | 7/12 | « ai act pme » pos. 16 ; cannibalise /conformite-ia (pos. 50) | Remesure W52 |
| /implantations/montpellier | 225 | 2 | 26,1 | 10/12 | FAQ corrigée le 10/12 (VirtuoseWeb retiré) | Remesure W52 |
| /services/consultant-ia-claude | 202 | 0 | 40,4 | 7/12 | Grappe « claude pme » partagée avec 4 pages | Remesure W52 |
| /services/base-de-connaissance-ia | 193 | 0 | 32,7 | 6/12 | Page 4 ; pos. 17 sur une requête | Remesure W51 |
| /ressources/guides/claude-pme | 185 | 3 | 29,1 | 7/12 | Grappe « claude pme » | Remesure W52 |
| /blog/creer-agent-ia-claude | 184 | 2 | 6,5 | 7/12 | Page 1 | Remesure W52 |
| /formations/make | 184 | 0 | 44,5 | 6/12 | Autorité | Netlinking |
| /ressources/guides/devis-automatise | 176 | 0 | 26,1 | 7/12 | Page 3 | Remesure W52 |
| /blog/claude-max-pme | 166 | 1 | 12,7 | 7/12 | Page 2 ; reçoit aussi « charte claude pme » | Remesure W52 |
| /implantations/bordeaux | 165 | 2 | 26,5 | 10/12 | Siège | Remesure W52 |
| /blog/chatgpt-dots-europe-disponibilite → guide chatgpt-dots | 165 | 1 | 7,0 | 301 | Requêtes trop rares pour agir (6 impr. attribuées) | Rien |
| / (accueil) | 159 | 8 | 4,0 | 7/12 | Marque | Rien |
| /blog/claude-code-skills | 150 | 1 | 9,4 | 7/12 | Page 1 | Remesure W52 |
| /services/applications-internes | 150 | 0 | 52,9 | 10/12 | Cannibalisée par le blog (§ 4) | Ancres exactes posées (10 liens) ; remesure W52 |
| /ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme | 149 | 2 | 7,5 | 7/12 | Page 1 | Remesure W52 |
| /formations/claude | 140 | 0 | 37,4 | 10/12 | Autorité | Netlinking |
| /blog/questionnaire-securite-ia | 135 | 0 | 12,9 | 7/12 | Quick win (pos. 6 à 12 selon la requête) | Remesure W52 |
| /cas-clients/sprinkable-airess | 101 | 0 | 14,1 | 7/12 | Page 2 | Remesure W52 |
| /blog/ia-pme-guide-complet-2026 | 99 | 1 | 14,8 | 7/12 | Page 2 | Remesure W52 |
| /implantations/paris | 94 | 0 | 51,3 | 7/12 | Autorité locale | Idem Toulouse |
| /services/integration-claude | 91 | 2 | 21,0 | 7/12 | Grappe « claude pme » | Remesure W52 |
| /ressources/outils/charte-ia-entreprise | 91 | 1 | 26,4 | 6/12 | « charte claude/gemini pme » captée par ai-act et claude-max-pme | Remesure W51 |
| /ressources/guides/mistral-ai | 82 | 0 | 31,4 | 16/11 | « le chat mistral » 23 impr. pos. 11,2 ; titre commençait par « Mistral AI » | Fait le 10/12 : titre « Le Chat de Mistral AI (Vibe) » |
| /ressources/outils/grille-audit-site-internet | 76 | 1 | 13,0 | 6/12 | Quick win pos. 11 | Remesure W51 |
| /implantations/strasbourg | 62 | 0 | 3,4 | 7/12 | Une seule requête, « agence llm strasbourg » (61 impr., pos. 3,3), déjà dans le titre | Rien : requête déjà dans le titre, à relire en W52 |

## 4. Cannibalisations relevées

| Requête | Pages en concurrence | Lecture |
| --- | --- | --- |
| application métier sur mesure | blog exemples (pos. 27), service applications-internes (pos. 51) | Le blog porte l'intention informative ; liens exacts vers le service posés |
| claude pme | guide claude-pme, comparatif claude-vs-chatgpt, consultant-ia-claude, integration-claude, claude-max-pme | Cinq pages pour une grappe ; trancher après W52 |
| charte claude / gemini pme | ai-act-pme, claude-max-pme (au lieu de l'outil charte) | Lien depuis ces deux pages vers l'outil charte |
| conformité ai act pme | blog ai-act (pos. 21), /conformite-ia (pos. 54) | Le blog gagne ; /conformite-ia reste commerciale |
| agence n8n toulouse | automatisation-n8n, implantations/toulouse | Laisser : intentions voisines, aucune des deux en page 1 |

## 5. Recommandations de titres du pack : état

| Page | Titre recommandé | État au 10/12 |
| --- | --- | --- |
| /services/applications-internes | Application métier sur mesure : agence logiciel métier PME | Fait, identique |
| /blog/application-metier-exemples-pme | Application métier : définition et 12 exemples en PME | Équivalent (« Application ou logiciel métier : définition et exemples PME ») |
| /services/seo-geo-contenu | Agence SEO pour PME : référencement Google et IA, prix fixes | Équivalent (« référencement naturel à prix fixe ») |
| /services/automatisation-n8n | Agence n8n pour PME : workflows en production dès 2 000 € | Équivalent, sans prix dans le titre |
| /services/automatisation-make | Agence Make : automatisation de vos process en PME | Équivalent |
| /services/agents-ia | Agent IA pour entreprise : conception, mise en production | Fait, identique |
| /services/agent-support-client | IA service client : agent de support avec relais humain | Équivalent, orienté « chatbot service client et SAV » |
| /implantations/* (6 villes) | Agence IA à <ville> : … | Fait, avec la spécialité locale de chaque ville |
| /formations/claude | Formation Claude en entreprise : 10 h ou 20 h, en équipe | Fait (heures tirées de la source des prix) |
| /formations | Formation IA en entreprise : Claude, ChatGPT, n8n, Make | Variante avec prix d'entrée |
| /formations/make | Formation Make en entreprise : automatiser sans coder | Fait, identique |
| /ressources/guides/claude-fonctionnalites-pme | Prix de Claude 2026 : abonnement Pro, Max, Team, Enterprise | Fait, identique |
| /ressources/outils/charte-ia-entreprise | Charte IA entreprise : modèle gratuit pour PME (Word, PDF) | Équivalent |
| /ressources/guides/automatisation-factures-fournisseurs-pme | Automatisation des factures fournisseurs : méthode PME 2026 | Fait, identique |
| /ressources/guides/devis-automatise | Devis automatisé : la méthode en 6 étapes pour une PME | Équivalent |
| /services/site-web-ia | Création de site internet pour PME : relié au CRM, à vous | Fait, identique |
| /services/referencement-ia | Agence GEO : être cité par ChatGPT, Perplexity et Gemini | Équivalent |
| /services/mvp-saas | Développement SaaS sur mesure : MVP à prix fixe pour PME | Variante (« avec comptes et paiement ») |
| claude-pme, consultant-ia-claude, audit-ia-pme | (garder) | Gardés |

## 6. Ce que l'on-page ne réglera pas

Les pages commerciales et locales en position 35 à 60 (agents-ia, agent-support-client, n8n, make, formations, villes) ne passeront pas en page 1 par le titre ou le texte. Leur frein est l'autorité du domaine : liens entrants, citations, fiche Google. Le plan est dans `docs/seo/netlinking/`.

La SERP de « application métier » s'ouvre sur un aperçu IA, suivi de domaines établis : même diagnostic.

## 7. Prochaines mesures

- **W51 (données jusqu'au 13/12)** : relire les pages modifiées le 6/12 (base-de-connaissance-ia, charte, grille-audit, formations/make).
- **W52 (données jusqu'au 20/12)** : relire toutes les pages modifiées du 7 au 10/12, en comparant chaque ligne du § 3 à cette référence W50.
- **Citations IA** : premier relevé fait le 10/12 dans `docs/seo/geo-releve-2026-12-10.md` (Waimia cité dans 2 aperçus IA de Google sur 20, absent des listes d'agences).
