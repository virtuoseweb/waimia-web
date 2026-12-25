# 35. Modèles de page à prototyper : inventaire exhaustif avant la refonte

**Au 25/12/2026, chaque modèle de cet inventaire est en ligne** (PR #397, `29-goal-excellence-pages.md` §20). Les 46 modèles et leur version sont dans `packages/papier/pages.json` ; les notes des jurés, dans l'index des prototypes. La liste des pages par modèle date d'avant les fusions du même soir : l'état de chaque page est au registre, `30-registre-excellence.md`.

Date : 12/12/2026. Branche `docs/strategie-goal`, worktree `goal-excellence`. Demande de Simon : « tous les modèles de chaque page (accueil, lp, hub, etc.) tout sans exceptions », avec le contenu amélioré, le nouveau design, les recommandations du Drive SEO et des dernières PR, et des modèles créés « si besoin ». Ce fichier est l'inventaire ; il ne modifie ni 29-, ni 32-, ni 33-.

Mis à jour le 24/12/2026 : l'ordre et les lots des quatre modèles dérivés, le secteur partenaire, les cas clients sans résultat mesuré et l'accent bleu suivent `32-strategie.md` (sections 3.3, 3.4, 3.5, 3.7, 3.9, 3.13, 3.15 et 7) ; les formulaires, la page de remerciement, la clôture de `/tarifs/marketing-digital` et les offres de Claude suivent la PR #390 (commit `b5536192`) ; le menu, la mise en ligne du nouveau design, la notation, les modèles dérivés, `/secteurs`, le bon de commande et les déplacements suivent les décisions de Simon du 24/12/2026 (`29-` §19). Un lot L ou V nommé ici est un cahier des charges : son travail part dans le lot n° de `32-` 6.1 qui met la page en ligne. Le reste garde sa date.

## 0. Sources, conventions, limites

### 0.1 Sources lues

| Source | Usage |
| --- | --- |
| `docs/state/30-registre-excellence.md` §4 (l.123 à 663) | les 400 routes, 28 types |
| `docs/state/32-strategie.md` §1.1 (l.43), §1.2 (l.87), §1.3 (l.112), §3 (l.1435 à 1822), §4.1 (l.1825), §6.2 (l.2094) | étape, CTA, ordre des sections, piliers, lots L et P |
| `docs/state/33-refonte-visuelle.md` §1.6 (l.162), §2.0 (l.256), fiches §2.1 à §2.28, §4 (l.625), §5 (l.651) | règles visuelles, maquette et lot V de chaque type |
| `docs/state/29-goal-excellence-pages.md` §13 (l.197 à 230) | décision du 12/12, liste des maquettes validées |
| `docs/state/31-recos-ahrefs-semrush.md` (l.32 à 47, l.124, l.201) | recommandations Ahrefs et Semrush à faire |
| `tasks/goal-seo-scratch-0712/pack-dl/rapport-complet.md` (cité `pack:N`) | gabarits G1 à G11 (l.2790 à 2849), landing (l.2306), annexe N conversion (l.8015 à 8153) |
| `src/pages/**`, `src/content/**`, `src/lib/templates/*.ts`, `src/data/pages/*.json` | structure réelle des pages |
| build de `main` servi sur `localhost:4399` | H1, H2, formulaires, mots, codes HTTP mesurés par `curl` le 12/12 |
| `git log origin/main` (60 derniers commits) | PR récentes qui touchent le contenu ou la structure |

### 0.2 Légende des citations

`32-§3.5 (l.1533)` = section et ligne de `docs/state/32-strategie.md` relevée le 12/12 à l'écriture. Un autre agent modifie 29-, 32- et 33- pendant ce travail : les numéros de ligne peuvent bouger, la section reste la clé. `33-§2.5` = fiche du type dans 33-. `pack:2843` = ligne de `rapport-complet.md`. `31-l.40` = ligne de 31-. `#377` = PR de `virtuoseweb/waimia-web`. Les cellules « Recommandations clés » de la section 2 résument ; la section 4 donne chaque recommandation avec sa source.

### 0.3 Écarts entre le brief de cette mission et 29-, 33-

Le brief donne l'état des canevas Claude Design au 12/12 ; il prime sur 29-§13 et 33-§2.0 quand ils divergent. 29- n'est pas modifié ici (autre agent).

| Sujet | 29-§13 / 33-§2.0 | Brief | Retenu |
| --- | --- | --- | --- |
| `/tarifs` | « aucune maquette validée » (29-l.230 ; 33-§2.17) | validée sur Services v4 | validée |
| `/services` (hub) | hub-v4, canevas Ressources (33-§2.24) | Services v4 | Services v4 |
| hub `/formations` | couvert par formation-v4 (33-§2.20) | index `/formations` en vague 2 | vague 2 |
| cas client, témoin | `/cas-clients/amploi` (33-§2.7) | Sprinkable et Airess | `/cas-clients/sprinkable-airess` |
| comparatif, témoin | `chatgpt-claude-gemini-perplexity-pme` (33-§2.11) | Claude vs ChatGPT | `claude-vs-chatgpt-pme` |
| outil, témoin | `calculateur-roi-ia` (33-§2.12) | charte IA | `charte-ia-entreprise` |
| formation, témoin | `/formations/agents-ia` (33-§2.20) | `/formations/claude` | `/formations/claude` |
| billet, guide, implantation | pages mesurées par 33- | aucune page nommée | je ne déduis rien : le témoin du lot V (33-§4) est donné et signalé comme tel |

### 0.4 Règle des routes non servies

Une route redirigée en 301 ou un fichier `src/pages/**/_*.astro` n'a pas de page à prototyper : elle va dans le pseudo-modèle `hors-refonte` (4.39). Trois exceptions, rattachées au modèle de la maquette qui les concerne et listées en section 6 : `/demonstrations/avant-apres` et `/demonstrations/integration-claude` (301 en vigueur, vague 2 en cours, aucune source ne tranche), `/secteurs/_index` (`/secteurs` redirige aujourd'hui vers `/services` ; la liste des métiers est à créer, décision du 24/12/2026).

### 0.5 Limites

- Les canevas Claude Design sont hors dépôt : je n'ai pas relu le contenu des maquettes validées. Quand un état est listé comme « à montrer », c'est un manque possible à vérifier sur la maquette, sinon à porter dans la version suivante.
- Les mesures `curl` portent sur le build de `main` servi le 12/12 sur `localhost:4399`.
- Les recommandations viennent des sources citées ; aucune n'est une décision de Simon sauf mention « décision ».

## 1. Résultat

- **400 routes** du registre (30-§4), dont 2 ajoutées le 14/12 (section 7), **28 types**, affectées à **39 modèles de page** plus un pseudo-modèle `hors-refonte` : 356 routes servies (dont celles en noindex), 38 en 301, 6 fichiers non routés. `hors-refonte` en reçoit 41.
- Statuts des 39 modèles : **25 maquettes validées**, **10 en vague 2**, **4 à faire**, à dessiner après le 31/12/2026. Aucune version n'est remplacée : une version suivante est une nouvelle page du canevas (29-§13, l.204).
- **Quatre modèles créés** (« à faire »), dérivés d'un modèle existant (`29-` §19) : `audit-conformite` de l'audit, `lp-orientation` de la landing page, `tarifs-onglets` des tarifs, `outil-calculateur` de l'outil. Raisons en section 3. S'ils ne sont pas prêts le jour de leur lot, leurs pages passent après lui (`32-` 6.1).
- **Huit modèles issus du découpage des types « hub / index » et « autre »** du registre, déjà annoncés par le brief : `hub-services`, `hub-ressources`, `hub-formations`, `index-cas-clients`, `index-preuves`, `index-editorial`, `ressource-templates-n8n`, `ressource-galerie-lp` ; `agence` et `plan-du-site` sont séparés de `agence-fond` et de `legal` par le même brief.
- Le modèle `erreur-404` a 0 route du registre (la 404 n'en fait pas partie) ; le contrôle de l'annexe B l'exclut.

## 2. Table des modèles

Statut : « maquette validée » = dernière version du canevas indiquée ; la famille est le canevas Claude Design. Lots : L et P de 32-§6.2 (l.2094), V de 33-§4 (l.625). Pour les quatre modèles « à faire », 32-§3 donne depuis le 23/12/2026 l'ordre et le lot de chaque page (3.3, 3.4, 3.9, 3.13).

| Identifiant | Type du registre | Routes (servies, non servies) | Page témoin du prototype | Statut | Recommandations clés | Lots (fiches de 32- et de 33-) |
| --- | --- | --- | --- | --- | --- | --- |
| `accueil` | accueil (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/`) | `/` (accueil-v4, canevas Conversion) | maquette validée (Conversion) | 9 rangs de 32-§3.1 avec réponse directe de 40 à 60 mots ajoutée au rang 2 ; photo et prénom sous les boutons ; sans défilant ni rangée « Édition française » ; H1 et title modifiables avec la mesure du 14/12 (page protégée, `29-` §15). Détail en 4.1. | P1, V1, V2 (lot n° 14 de `32-` 6.1) |
| `audit` | page audit (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/audit-ia-pme`) | `/audit-ia-pme` (audit-v4, canevas Conversion) | maquette validée (Conversion) | Hero avec photo, quatre faits et extrait de cartographie ; H1 « audit ia » en 3 lignes au plus, promesse d'audit mot pour mot dans le lede ; « pour qui, pas pour qui » ; déroulé des 45 minutes. Détail en 4.2. | L7c, V9, P1 |
| `audit-conformite` | page audit (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/conformite-ia`) | proposé : `/conformite-ia` (aucune maquette) | à faire (Conversion) | Page pilier et money page du silo conformité (32-§4.1) : calendrier AI Act, catégories d'usage, sources officielles datées, CTA `AUDIT`. Détail en 4.3. | V9, P1 (ordre propre : exception de 32-§3.3) |
| `landing` | landing page (LP) (6) | 6 dont 6 servie(s) et 0 non servie(s) (annexe A) | `/lp/implementation-ia` (landing-v4, canevas Conversion) | maquette validée (Conversion) | 13 emplacements de `LANDING_SLOTS`, cas après la méthode, ni délai par palier ni garantie, formulaire à deux champs, en-tête réduit au logo. Détail en 4.4. | L7b, V9, P1 ; DS2, DS15 (V2) |
| `lp-orientation` | landing page (LP) (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/lp/hub`) | proposé : `/lp` (clé de registre `/lp/hub`) | à faire (Conversion) | Aiguillage de campagne en 5 sections, quatre situations vers quatre LP filles, un seul CTA ; ordre propre (exception de 32-§3.9). Détail en 4.5. | L7b, V9, P1 |
| `contact` | contact (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/contact`) | `/contact` (contact-v4, canevas Conversion) | maquette validée (Conversion) | Rendez-vous d'abord, puis bloc de message à deux champs (e-mail professionnel, entreprise) ; libellé d'onglet à réécrire avec la validation serveur. Détail en 4.6. | L7c, V9, P1 |
| `remerciement` | remerciement (post-conversion) (3) | 3 dont 3 servie(s) et 0 non servie(s) (`/bienvenue/contact`, `/bienvenue/livre-blanc`, `/bienvenue/newsletter`) | remerciement-v4 (canevas Conversion) ; page non nommée dans le brief, témoin du lot V : `/bienvenue/contact` (33-§4, V11) | maquette validée (Conversion) | Trois états (contact, livre blanc, newsletter) ; CTA `APPEL15`, jamais un second formulaire ; la page livre blanc ne promet plus « un seul e-mail » (relu le 23/12). Détail en 4.7. | L7e, V11, P5 |
| `service-pilier` | service pilier (avec sous-services) (11) | 11 dont 11 servie(s) et 0 non servie(s) (annexe A) | `/services/agents-ia` (services-v4, canevas Services) | maquette validée (Services) | Recette G1 étendue : 9 à 11 sections, preuve avant la méthode, sous-services en cartes, prose en trop renvoyée aux guides. Détail en 4.8. | L2, V4, P1 |
| `sous-service` | sous-service (27) | 27 dont 27 servie(s) et 0 non servie(s) (annexe A) | `/services/agent-qualification-leads` (services-v4) | maquette validée (Services) | G1 avec `hero-masthead-card` et photo ; accepte un H2 de requête secondaire. Détail en 4.9. | L2, V4, P1 |
| `service-autonome` | service autonome (sans sous-service) (14) | 14 dont 14 servie(s) et 0 non servie(s) (annexe A) | `/services/agent-vocal-ia` (services-v4) | maquette validée (Services) | G1 ; H1 de 82 caractères à ramener à 3 lignes ; état « offre à prix affiché » (licences Claude Team, maintenance). Détail en 4.10. | L2, V4, P1 |
| `hub-services` | hub / index (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/services`) | `/services` (services-v4, canevas Services) | maquette validée (Services) | Hub catalogue : CTA au premier écran, introduction avec la requête du hub, sélection de six, clôture `AUDIT`. Détail en 4.11. | P1, V11 (modèle hub de 32-§3.14) |
| `tarifs` | tarifs (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/tarifs`) | `/tarifs` (services-v4 ; écart avec 29-§13 et 33-§2.17, section 0.3) | maquette validée (Services) | Fourchette de prix en réponse directe sous le H1, cartes de prix, coût déjà payé seulement avec hypothèses sourcées, clôture `CONTACT`. Détail en 4.12. | L7c, V9, P1 |
| `tarifs-onglets` | tarifs (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/tarifs/marketing-digital`) | proposé : `/tarifs/marketing-digital` | à faire (Services) | Grille de prix à onglets (`pricing-tabs-showcase`) : quatre blocs H2 identiques « Nos formules » à différencier, prix à source unique. Détail en 4.13. | L7c, V9, P1 (ordre propre : exception de 32-§3.4) |
| `formation` | formation (9) | 9 dont 9 servie(s) et 0 non servie(s) (annexe A) | `/formations/claude` (formation-v4, canevas Marque) | maquette validée (Marque) | G1 avec CTA `CONTACT` (vente sur devis), bloc « Anthropic Academy ou formation accompagnée ? », « finançable par votre OPCO ». Détail en 4.14. | L2, V4, P1 |
| `hub-formations` | hub / index (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/formations`) | `/formations` (index /formations, vague 2 ; page protégée) | vague 2 en cours (Marque) | Catalogue de formations au rang 4 bis de 32-§3.2, CTA `CONTACT`, pilier du silo formation. Détail en 4.15. | V4 (33-§4), P1 |
| `secteur` | secteur (15) | 15 dont 15 servie(s) et 0 non servie(s) (annexe A) | `/secteurs/comptabilite` (secteur-v5, canevas Preuves) | maquette validée (Preuves) | 11 rangs de 32-§3.5 ; deux états (8 secteurs avec offre, 7 sans) ; réglementation du métier en encadré ; études de cas du marché sourcées. Détail en 4.16. | L5, V6, P2 ; L9e |
| `implantation` | implantation (10) | 10 dont 10 servie(s) et 0 non servie(s) (annexe A) | implantation-v4 (canevas Implantation) ; page non nommée dans le brief, témoin du lot V : `/implantations/toulouse` (33-§4, V10) | maquette validée (Preuves) | Trois états (siège, à distance, marché local sourcé) ; preuve locale réelle seulement. Détail en 4.17. | L7d, V10, P2 ; L9d |
| `cas-client` | cas client (13) | 13 dont 13 servie(s) et 0 non servie(s) (annexe A) | `/cas-clients/sprinkable-airess` (cas-client-v3, canevas Preuves) | maquette validée (Preuves) | 17 rangs de 32-§3.7 avec réponse directe et service utilisé ; résultat chiffré en climax ink ; états client et interne. Détail en 4.18. | L6, V7, P2 |
| `cas-usage` | cas d'usage (6) | 6 dont 6 servie(s) et 0 non servie(s) (annexe A) | `/cas-usages/support-sav` (cas-usage-v3, canevas Preuves) | maquette validée (Preuves) | 9 rangs de 32-§3.8 ; preuve avant le milieu ; plus de CTA de mi-page. Détail en 4.19. | L7d, V10, P2 |
| `demonstration` | démonstration (3) | 3 dont 1 servie(s) et 2 non servie(s) (`/demonstrations/avant-apres`, `/demonstrations/integration-claude`, `/demonstrations/site-web-intelligent`) | `/demonstrations/site-web-intelligent` (démonstration-v3, canevas Preuves) ; vague 2 en cours pour avant/après et intégration Claude | maquette validée (Preuves) | 4 rangs de 32-§3.8 ; la démonstration en climax ink ; hors index. Détail en 4.20. | L7d, V10 |
| `index-cas-clients` | hub / index (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/cas-clients`) | index-cas-clients-v2 (canevas Preuves, vague 2 ; page confiée au designer de la famille Preuves) | vague 2 en cours (Preuves) | Index mixte : cas Waimia et études de cas du marché au même niveau, provenance visible sur chaque carte, filtre « réalisés par Waimia » / « cas du marché » (décision de Simon du 12/12). Détail en 4.21. | L7e, V11, P5 (hubs) ; aucun lot nommé pour l'ajout des cas du marché |
| `index-preuves` | hub / index (2) ; fichier non routé (préfixe _) (1) | 3 dont 2 servie(s) et 1 non servie(s) (`/cas-usages`, `/implantations`, `/secteurs/_index`) | index cas d'usage, implantations et secteurs (vague 2) ; aucune page de canevas nommée dans le brief | vague 2 en cours (Preuves) | Hubs de preuves sans cas du marché mêlés : clôture `AUDIT`, liste complète filtrable ; `/secteurs`, la liste des métiers, est à créer. Détail en 4.21 bis. | L7e, V11, P5 (hubs) ; `/secteurs` : L7e, lot n° 6 |
| `guide` | guide (63) ; outil / lead magnet (1) | 64 dont 64 servie(s) et 0 non servie(s) (annexe A) | guide-v3 (canevas Guide) ; page non nommée dans le brief, témoin du lot V : `/ressources/guides/agent-ia-definition` (33-§4, V5) | maquette validée (Ressources) | 12 rangs de 32-§3.10 ; sommaire cliquable, « en bref », sources datées ; états pilier de silo, satellite, référence datée. Détail en 4.22. | L4, V5, P3 ; L9a, L9b, L9c |
| `comparatif` | comparatif (16) ; billet de blog (1) | 17 dont 17 servie(s) et 0 non servie(s) (annexe A) | `/ressources/comparatifs/claude-vs-chatgpt-pme` (comparatif-v4, canevas Ressources) | maquette validée (Ressources) | Verdict par profil au premier écran, tableau, prix datés ; état « avis d'outil » (`type: avis`). Détail en 4.23. | L4, V5, P3 ; L9c |
| `billet` | billet de blog (102) | 102 dont 102 servie(s) et 0 non servie(s) (annexe A) | billet-v3 (canevas Billet) ; page non nommée dans le brief, témoin du lot V : `/blog/agent-ia-gratuit` (33-§4, V5) | maquette validée (Billet) | 7 rangs de 32-§3.12 avec réponse directe ; plusieurs blocs de prose admis ; états essai, tutoriel, note. Détail en 4.24. | L3, V5, P4 ; L9b, L9c |
| `actualite` | actualité (18) | 18 dont 18 servie(s) et 0 non servie(s) (annexe A) | `/blog/cepd-interet-legitime-ia-lignes-directrices` (actualité-v3, canevas Ressources) | maquette validée (Ressources) | Modèle du billet plus date de l'événement en surtitre ; 9 actualités Claude closes par l'offre à prix publié (`OFFRE_D30`). Détail en 4.25. | L3, V5, P4 |
| `outil-document` | outil / lead magnet (7) | 7 dont 7 servie(s) et 0 non servie(s) (annexe A) | `/ressources/outils/charte-ia-entreprise` (outil-v4, canevas Ressources) | maquette validée (Ressources) | Couverture ou aperçu de pages, contenu du fichier, formulaire à deux champs, séquence qui suit annoncée (relance J+3). Détail en 4.26. | L7a, V8, P3 ; L9g |
| `outil-calculateur` | outil / lead magnet (2) | 2 dont 2 servie(s) et 0 non servie(s) (`/ressources/outils/calculateur-roi-ia`, `/ressources/outils/prix-llm-pme`) | proposé : `/ressources/outils/calculateur-roi-ia` | à faire (Ressources) | Widget entrées vers sorties, résultat visible sans e-mail puis rapport par e-mail ; focus et cibles de 44 px. Détail en 4.27. | L7a, V8, P3 (32-§3.13, avec une exception pour `/ressources/outils/prix-llm-pme`) |
| `diagnostic` | diagnostic (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/ressources/diagnostics/maturite-ia`) | `/ressources/diagnostics/maturite-ia` (diagnostic-v4, canevas Ressources) | maquette validée (Ressources) | Questionnaire en cibles de 44 px, appel de 15 minutes visible au premier écran, résultat par e-mail. Détail en 4.28. | L7a, V8, P3 |
| `hub-ressources` | hub / index (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/ressources`) | `/ressources` (hub-v4, canevas Ressources) | maquette validée (Ressources) | Six cartes illustrées, puis liste complète compacte et filtrable, tout le HTML servi, 26 000 px au plus à 390. Détail en 4.29. | L7e, V11, P5 |
| `index-editorial` | hub / index (5) | 5 dont 5 servie(s) et 0 non servie(s) (annexe A) | index /blog, /actualites, /ressources/guides, /ressources/comparatifs, /ressources/outils (vague 2) | vague 2 en cours (Ressources) | Recette G9 : introduction avec la requête du hub, sélection de six, sous-thèmes, liste filtrable, lead magnet, clôture `LEAD`. Détail en 4.30. | L7e, V11, P5 |
| `ressource-templates-n8n` | autre (page bespoke) (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/ressources/templates-n8n`) | `/ressources/templates-n8n` (vague 2) | vague 2 en cours (Ressources) | Dix modèles de workflows en cartes alternées, H1 hors de l'encre de l'image, requête « n8n templates ». Détail en 4.31. | L7e, V11, P3 (32-§6.2 : pages bespoke) |
| `ressource-galerie-lp` | autre (page bespoke) (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/ressources/exemples-landing-pages`) | `/ressources/exemples-landing-pages` (vague 2) | vague 2 en cours (Ressources) | Galerie `site-showcase` plus prose, requête « exemples landing pages ». Détail en 4.32. | L7e, V11, P3 |
| `agence` | agence / institutionnelle (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/agence`) | `/agence` (agence-v3, canevas Marque) | maquette validée (Marque) | Qui, où (siège à Bordeaux), histoire, équipe réelle, méthode en climax ink ; title et H1 modifiables avec la mesure du 14/12 (`29-` §15). Détail en 4.33. | L7e, V11, P5 |
| `agence-fond` | agence / institutionnelle (3) ; légale / transparence (1) | 4 dont 4 servie(s) et 0 non servie(s) (`/agence/methode`, `/manifesto`, `/technologies`, `/sources-methodologie`) | `/agence/methode`, `/manifesto`, `/technologies`, `/sources-methodologie` (vague 2) | vague 2 en cours (Marque) | Pages de fond de la marque ; `/sources-methodologie` sans clôture `AUDIT` ; « § » retirés des `aria-label`. Détail en 4.34. | L7e, V11, P5 |
| `auteur` | auteur (équipe) (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/equipe/simon-beros`) | `/equipe/simon-beros` (auteur-v4, canevas Marque) | maquette validée (Marque) | `APPEL15` au premier écran, portrait en cadre `--paper-2`, six italiques au plus. Détail en 4.35. | L7e, V11, P5 |
| `legal` | légale / transparence (3) | 3 dont 3 servie(s) et 0 non servie(s) (`/cgv`, `/mentions-legales`, `/politique-confidentialite`) | modèle légal commun (vague 2) : `/cgv`, `/mentions-legales`, `/politique-confidentialite` | vague 2 en cours (Marque) | Sommaire cliquable, texte opposable, aucune clôture commerciale, titres de lecture. Détail en 4.36. | L7e, V11, P5 |
| `plan-du-site` | utilitaire (plan du site) (1) | 1 dont 1 servie(s) et 0 non servie(s) (`/plan-du-site`) | `/plan-du-site` (vague 2) | vague 2 en cours (Marque) | Page utilitaire noindex, en-tête qui ne coupe plus le surtitre, compteur à rapprocher du registre. Détail en 4.37. | L7e, V11, P5 |
| `erreur-404` | hors registre | 0 (hors registre : `/404`) | `/404` (vague 2) ; hors registre, aucune des 400 routes | vague 2 en cours (Marque) | Page d'erreur existante (`src/pages/404.astro`) ; aucune source de recommandation dans 32- ni 33-. Détail en 4.38. | aucun lot nommé |
| `hors-refonte` | billet de blog (14) ; sous-service (6) ; guide (6) ; fichier non routé (préfixe _) (5) ; diagnostic (3) ; cas d'usage (2) ; service pilier (avec sous-services) (1) ; service autonome (sans sous-service) (1) ; comparatif (1) ; outil / lead magnet (1) ; page audit (1) | 41 dont 0 servie(s) et 41 non servie(s) (annexe A) | aucun prototype | hors refonte (Hors canevas) | 301 en vigueur et fichiers `_` écartés ; trois exceptions rattachées à un modèle (section 6). Détail en 4.39. | aucun |

## 3. Décisions de découpage

Chaque ligne : le cas, la décision, la justification sourcée. Le test de scission est le CTA et l'étape de 32-§1.3 (relevé sur les routes servies de chaque modèle) : un modèle qui mélange plusieurs CTA s'appuie sur une exception de 32-§1.2.

### 3.1 Sous-modèles créés

| Cas | Décision | Justification |
| --- | --- | --- |
| `/conformite-ia` contre `/audit-ia-pme` | sous-modèle `audit-conformite`, à faire | Le registre les range ensemble (30-§4.19), mais `/conformite-ia` est le pilier et la money page du silo conformité (32-§4.1, l.1827), son ordre est propre (exception de 32-§3.3), elle émet `Article` et non `Service` ni `Offer` (JSON-LD relevé par `curl`), et audit-v4 a été dessiné sur `/audit-ia-pme`. Le classer en guide changerait son CTA `AUDIT` (32-§1.1) : écarté. |
| `/audit-site-web-intelligent` | pas de modèle, 301 vers `/audit-ia-pme` | `src/data/depublished.ts` ; sa source `_audit-site-web-intelligent.astro` est non routée : `hors-refonte`. |
| `/tarifs/marketing-digital` contre `/tarifs` | sous-modèle `tarifs-onglets`, à faire | Structure différente (`src/data/pages/tarifs-marketing-digital.json` : `masthead-bar`, `pricing-tabs-showcase`, deux `editorial-table-block` depuis la PR #393, `faq-accordion`, `footer-cta-band`, contre `engagement-ledger`, `pricing-cards`, `case-card-grid` pour `/tarifs`) ; la fiche 33-§2.17 ne décrit que `/tarifs` ; 32-§3.4 donne à cette page son ordre propre. Même étape et même CTA (`décision`, `CONTACT`, 32-§1.3), donc même famille Services. |
| `/lp/hub` (servi à `/lp`) contre les LP | sous-modèle `lp-orientation`, à faire | 5 sections (`hero-centered`, `feature-grid`, `proof-bar`, `case-card-grid`, `footer-cta-band`), sans offre ni formulaire : il ne peut pas suivre `LANDING_SLOTS` (emplacement `offres` obligatoire, `src/lib/templates/landing.ts:62`) ; 32-§3.9 lui donne son ordre propre. Rôle : aiguiller « quel système freine votre croissance ? » (`src/content/lp/hub.json`). |
| calculateurs contre documents téléchargeables | sous-modèle `outil-calculateur`, à faire | Type `calculator` avec `inputs` et `outputs` rendus par `ToolWidget` dans `EssayTemplate` (`src/pages/ressources/outils/[...slug].astro`), contre 7 pages `.astro` dédiées de type `template` ou `checklist` ; outil-v4 est dessiné sur un document (charte IA). Option L13 de 32-§6.2 (mini-outils générateurs) : le modèle servirait aussi, sans décision de Simon. |

### 3.2 Pages qui rejoignent un modèle existant

| Page | Modèle | Critère et source |
| --- | --- | --- |
| `/blog/avis-n8n-vs-zapier-2026` | `comparatif` | seul billet avec `type: "avis"` (1 sur 134 JSON) ; 31-l.201 (P05 J6) place les fiches d'outils sous `/ressources/comparatifs/*` ; étape `découverte`, CTA `LEAD` comme les comparatifs (32-§1.3). Les 23 autres billets de `editorialType: Review` restent des billets : ce sont des essais (cas par métier), sans le champ `type: avis`. Les trois billets `*-avis-prix` de #339 (non fusionnée) ne sont pas dans les 398 : à rattacher ici seulement si leur JSON porte `type: avis`. |
| `/ressources/outils/calendrier-sorties-claude` | `guide` | type `template` sans formulaire ni widget (`inputs` absents), 4 548 mots mesurés, sept H2 (prochaines dates, modèles sortis, offres et prix, retraits, fonctions) : référence datée, étape `découverte`, CTA `LEAD` (32-§1.3). |
| `/sources-methodologie` | `agence-fond` | Conflit de sources : 32-§3.15 (l.1755) la range en légale (`TrustLegalTemplate`) et 32-§1.3 la tient « hors funnel, AUCUN » ; le brief la groupe avec `/agence/methode`, `/manifesto`, `/technologies` en vague 2. Tranché : page de fond de la marque (preuves et sources, pas un texte opposable), donc `agence-fond`, mais **sans clôture `AUDIT`**. |
| `/secteurs/agence` | `secteur` | Même modèle, ordre propre de neuf sections (exception de 32-§3.5) et clôture `CONTACT` au lieu de `AUDIT` (32-§1.2) : partenariat marque blanche, noindex voulu. Variante, pas sous-modèle. |
| 4 LP en `hero-centered` contre 2 LP en `hero-split-media` | `landing` | Deux familles de sections dans les JSON (`hero-centered` : `site-web-intelligent`, `systeme-acquisition`, `systeme-ia-marketing`, `visibilite-google-ia` ; `hero-split-media` : `implementation-ia`, `logiciel-metier` ; les champs `category` ne suivent pas cette partition), mais toutes passent par `LANDING_SLOTS` et 32-§3.9. Trois LP portent `guarantee-block` (`site-web-intelligent`, `systeme-acquisition`, `systeme-ia-marketing`) : contraire à « aucune garantie » (décision du 10/12, 32-§3.9, l.1619). |
| guide pilier contre guide satellite | `guide`, deux états | L'ordre de 32-§3.10 est unique. Le pilier de silo (`claude-ia`) et les 7 autres guides du silo (32-§4.1, l.1827) ajoutent sommaire cliquable (L9a), « quand faire appel à un prestataire » vers G1 et lead magnet au milieu et en fin (pack:2833). Mesuré : 1 902 à 8 169 mots sur 62 guides servis, donc la longueur seule ne scinde pas. |
| secteurs avec ou sans offre | `secteur`, deux états | 8 secteurs portent `offer_sections`, dont 7 avec `methodSteps` (`industrie-logistique` n'a pas `methodSteps`) : bâtiment, comptabilité, e-commerce, immobilier, industrie-logistique, juridique, RH-recrutement, startup-logiciel ; 7 n'ont ni l'un ni l'autre (agence, conseil, ESN, formation, libéral-indépendant, services B2B, thérapeutes) ; l'emplacement `offer` est conditionnel (`src/lib/templates/sector.ts`) et le rang 8 de 32-§3.5 admet `pricing-cards` ou `diagnostic-stages`. |
| billets : essai, tutoriel, avis, note | `billet`, états | `editorialType` mesuré sur 134 JSON : Essay 45, Tutorial 33, Review 24, Note 32 (dont 18 actualités). Un seul modèle `essay` (`src/lib/templates/essay.ts`), un seul CTA par étape (32-§1.3). |
| actualités Claude (9 au 12/12, 11 au 22/12) contre les autres (9 au 12/12, 12 au 22/12) | `actualite`, clôture variable | 9 `OFFRE_D30` et 9 `LEAD` au 12/12 ; 11 et 12 au 22/12 (32-§1.3, d'après le champ `claude` du JSON) ; exception de 32-§3.12 (l.1682). |
| cas clients (5), internes (3), sans genre (5) | `cas-client`, deux états | champ `kind` : 5 `client`, 3 `interne` (`prototypes-internes`, `virtuoseos`, `waimia-os`), 5 sans valeur ; même modèle `case-study`, même CTA `AUDIT`. |
| implantations : siège, à distance, marché local | `implantation`, trois états | Trois séquences de sections, 8 pages sur 10 identiques (30-§3.1) ; la réponse directe change (32-§3.6, l.1556). |
| trois démonstrations | `demonstration` | JSON identiques en séquence (8 sections), CTA `AUDIT`. |
| trois remerciements | `remerciement` | `/bienvenue/contact`, `livre-blanc`, `newsletter` : même `welcome-section`, `APPEL15` (32-§1.1). |

### 3.3 Découpage des hubs et pages bespoke

| Cas | Décision | Justification |
| --- | --- | --- |
| `/services` | `hub-services` (validé) | Services v4 (brief) ; exception `AUDIT` de 32-§1.2. |
| `/ressources` | `hub-ressources` (validé) | hub-v4 ; 207 ressources, liste compacte (33-§2.24). |
| `/formations` | `hub-formations` (vague 2) | étape `décision`, CTA `CONTACT` (32-§1.2) : intention distincte des hubs `AUDIT` et `LEAD`. |
| `/cas-clients` | `index-cas-clients` (vague 2) | Structure propre depuis la décision du 12/12 : liste mixte (cas Waimia et études de cas du marché), provenance par carte, filtre ; maquette index-cas-clients-v2 (message de l'orchestrateur). Clôture `AUDIT` (32-§1.2). |
| `/cas-usages`, `/implantations`, `/secteurs` | `index-preuves` (vague 2) | Hubs de preuves, clôture `AUDIT` (32-§1.2) ; le brief liste ces index en vague 2 sans nommer leur page de canevas. |
| `/blog`, `/actualites`, `/ressources/guides`, `/ressources/comparatifs`, `/ressources/outils` | `index-editorial` (vague 2) | Hubs de contenu, clôture `LEAD` (32-§3.14, l.1726). |
| `/ressources/templates-n8n`, `/ressources/exemples-landing-pages` | deux modèles (vague 2) | 32-§3.14 les traite par un seul ordre ; le brief prévoit deux maquettes, et leur ressource centrale diffère (dix modèles de workflows contre une galerie `site-showcase`). |
| `/agence` contre `/agence/methode`, `/manifesto`, `/technologies` | `agence` et `agence-fond` | `/agence` est du top 10 GSC (non gelée, `29-` §15) et a sa maquette (agence-v3) ; les trois autres suivent la vague 2. |
| `/cgv`, `/mentions-legales`, `/politique-confidentialite` | `legal` (vague 2) | texte opposable, CTA `AUCUN` ; `/plan-du-site` reste à part (utilitaire noindex). |
| `/equipe/_index`, `/demonstrations/_index`, `/ressources/diagnostics/_index`, `/_expertise-claude`, `/_audit-site-web-intelligent` | `hors-refonte` | Hubs minces ou pages repliées : un seul auteur, une seule démonstration servie, un seul diagnostic servi ; `/expertise-claude` est redirigée vers `/services/integration-claude` (`astro.config.mjs:298`) ; écartés : aucune source n'en prévoit la republication. |
| `/secteurs/_index` | `index-preuves`, page à créer | La liste des métiers est une porte du nouveau menu (`29-` §19) ; le fichier existe (`sector-card-grid`), la vague 2 prévoit son index, l'adresse redirige aujourd'hui vers `/services`. |

## 4. Recommandations par modèle

Format : chaque ligne porte sa source. « États » = variantes que le prototype doit montrer. « Lots » = lots nommés par 32- et 33-.

### 4.0 Transverses, à reprendre dans tous les prototypes

- **Règle commune d'ordre** : requête principale dans le H1 et les 100 premiers mots, réponse directe en tête (40 à 60 mots), preuve avant le milieu sur une page qui vend une offre (les index, qui orientent, en sont exemptés), CTA principal en tête et en clôture (32-§3).
- **Neuf règles visuelles** R1 à R9 (33-§1.6, l.162) : premier écran (H1, lede unique, CTA, puis preuves) ; fonds par rôle, un climax ink et une clôture ink, jamais deux ink adjacents ; H1 au token en 3 lignes au plus ; CTA au-dessus du bandeau cookies ; **visage** (photo et prénom de Simon à 160 px au plus du CTA de tête sur les pages `AUDIT` ou `CONTACT` qui vendent) ; aucun titre en italique, six italiques au plus dans le corps, aucun « § » ; contraste AA et focus ; cibles de 24 px au moins ; budget de hauteur à 390.
- **Décisions de Simon du 3/12 (D28 à D34)** (pack:8138) : audit de 45 min sur l'accueil et les services, appel de 15 min sur les contenus ; formulaire à deux champs (e-mail professionnel obligatoire, entreprise facultative), aucun blocage des adresses personnelles ; photo et prénom près des boutons ; relance J+3 annoncée dans la mention du formulaire ; D32 : retrait de l'italique décoratif, des « § », du bandeau décoratif de l'accueil et des flèches de ligne ; D30 : offre Claude Team à prix publié en bout des actualités Claude. D28 (accent bleu) : la direction visuelle des 22 et 23/12/2026 remplace la question (33-§5, Q4).
- **Direction de création du 12/12** (29-§13, l.197 et suivantes) : calques et plans superposés, images de `public/images/illustrations/ds/` ou SVG nouveaux du moteur B (jamais l'API d'images), récit qui guide la lecture, DA éditoriale-tech suisse non appliquée en gabarit ; cible de rebond sous 20 % après mise en production.
- **Contenu réel seulement** : aucun témoignage tant qu'aucune citation exacte n'est fournie (32-§3, S98) ; aucun chiffre sans source ; aucune preuve locale inventée ; ni délai par palier ni garantie sur les LP (32-§3.9).
- **En-tête commun** : en production, menu à six entrées avec les panneaux « Modèles IA » (LLM, IA image, IA vidéo, IA audio) et « Ressources » (cas clients, tarifs, bande des études de cas du marché) ; les formations passent sous Claude, Automatisation et Agents IA (#377, commit `71b9de71` ; `44244ca2` ; `84ab920f`). Les prototypes portent le menu décidé le 24/12/2026, à cinq portes : Services, Métiers, Tarifs, Cas clients, Ressources ; Formations y passe dans Ressources (`29-` §19 ; 32-§6.2, L14).
- **Photo** : S95 a posé la photo et la phrase d'appel direct près des CTA de rendez-vous et du formulaire (#362, `fe8ce6c2`) ; la fiche auteur a un portrait qui remplit la carte (#372 `effc2e00`, #379 `c3fc7ecf`) ; le champ `founder` des héros existe (#368 `a020ed5b`).
- **Billets et guides** : toutes les `body_sections` d'un billet sont rendues (#383, `0d68b492`) : le prototype admet plusieurs blocs de prose avec leurs ancres.
- **Gabarit G1 appliqué** à `seo-geo-contenu`, `agent-support-client`, `formations/claude` et `n8n` (#364, #368) : ce sont les étalons de mesure de service-pilier, service-autonome et formation.
- **Outillage de design retiré** (#384 `5736109b`, #385 `cc95cea0`) : le générateur des pages met en ligne une maquette arrêtée, et les sections inutilisées sortent avec l'ancien design, au lot n° 19 (`29-` §19 ; 32-§6.1).
- **Hors des 400** : la PR #339 (ouverte au 14/12, fusionnée par l'orchestrateur après preuve) apporte des billets `*-avis-prix` et la PR #330 la relance J+3 (32-§7 ; 32-§6.2, L7a) ; ni l'une ni l'autre n'est affectée ici. L'annexe A reste celle du 12/12 : le registre de 30- compte 423 routes au 24/12 (les trois billets `*-avis-prix` de la PR #339, six pages d'outil de la PR #387, quatre pages de service de la PR #393, quatre billets et six actualités publiés par la routine du 15 au 24/12), et le contrôle 1 de l'annexe B donne « ENSEMBLES DIFFERENTS » depuis le 14/12 ; deux routes changent d'état : `/ressources/comparatifs/n8n-vs-make-vs-zapier`, redirigée en 301 vers `/ressources/comparatifs/n8n-vs-make` le 21/12 (`src/data/depublished.ts:122`), et la fiche `/cas-clients/isabelle-diaz-naturopathe`, retirée et redirigée vers `/cas-clients` le 24/12 (`src/data/depublished.ts:124`). Les six pages d'outil prennent le modèle `outil-document` ; les quatre pages de service, `sous-service` ; les billets, `billet` ; les actualités, `actualite`.

### 4.1 `accueil`

- Ordre en 9 rangs : `hero-home`, `direct-answer` (ajout), `case-card-grid`, `offer-rail`, `sticky-scroll-storytelling`, `related-links` (À la une, 10 liens en 4 groupes), `eeat-panel`, `faq-accordion`, `footer-cta-band` `AUDIT` (32-§3.1, l.1457).
- Réponse directe de 40 à 60 mots sur ce que fait Waimia, sans parler de Claude : décision du 10/12 « pas de nouvelle section ni de nouvelle page à l'accueil » pour Claude (32-§3.1 ; 26-reponses du 10/12, l.16).
- Page protégée : H1 « agence ia » et title modifiables avec la mesure du 14/12 (`29-` §15) (requête « claude ia » en position 7,3) (32-§3.1 ; 33-§2.1, l.293).
- Photo et prénom sous les boutons par `founder` (Q1), et dans la clôture ; défilant `FooterMarquee` et rangée « Édition française » retirés (Q2, Q3) (33-§5, l.651).
- Suite de fonds cible P, P2, I, P, I, P, I, P, I (33-§2.1, l.298). Effet « fait par une IA » (italique, « § », bandeau, flèches) : pack:8063 (N.3).
- Lots : P1, V1, V2 (32-§6.2 ; 33-§4), au lot n° 14 de 32-§6.1, dessin et texte ensemble.

### 4.2 `audit`

- Ordre de 32-§3.3 (l.1493) : `hero-split-media` (photo par `founder`, quatre faits en `badges`, extrait TaskMap en SVG du moteur B), `direct-answer`, `deliverables-grid`, `fit-columns` (pour qui, pas pour qui), `method-timeline` (45 minutes), `case-card-grid`, `faq-accordion`, `footer-cta-band` `AUDIT`.
- H1 réécrit en titre de page, « audit ia » en tête, 3 lignes au plus ; promesse d'audit mot pour mot dans le lede (32-§3.3 ; 33-§4, règle H, l.625).
- Réassurance au contact du CTA (« 45 minutes, gratuit, sans engagement ») (pack:1736, 12.3).
- Texte actuel de la page : 11 H2, 2 932 mots, schémas `Service` et `Offer` (curl) ; à tenir dans le budget de hauteur (33-§1.6, R9).
- Lots : L7c, V9, P1.

### 4.3 `audit-conformite` (dérivé de `audit`, à dessiner après le 31/12/2026)

- Page pilier et money page du silo conformité, lead magnet `charte-ia-entreprise` (32-§4.1, l.1827) ; CTA `AUDIT`, étape considération (32-§1.1).
- Ordre propre, en exception de 32-§3.3 : les dix rangs servis plus une preuve ; textes applicables datés et sourcés (`editorial-prose`, variante « sources datées », L9c).
- Contenu actuel à montrer : calendrier AI Act, catégories d'usage, six questions RGPD, sources officielles, « ce que Waimia fait concrètement » (H2 mesurés, 1 937 mots au build du 23/12, schéma `Article`).
- Requête « conformité ia » (32-§1.3). Schéma `Article` et `FAQPage`, pas de `Service` (pack:2850, 20.4, par analogie : à confirmer à la mise en ligne).
- Lots : V9, P1.

### 4.4 `landing`

- 13 emplacements dans l'ordre : `hero-landing`, logos, douleurs, coût, inverse, offres, méthode, maintenance, cas, comparatif, FAQ, engagements, formulaire (32-§3.9, l.1619 ; `src/lib/templates/landing.ts:62`).
- Décisions du 10/12 : cas client après la méthode, aucun délai par palier ni garantie, formulaire sans choix fermés, emplacement sans preuve omis (26-reponses, l.14 et 15). Trois LP portent `guarantee-block` : à réécrire sans garantie. Aucune ne promet plus de délai de réalisation depuis les PR #390 et #393.
- Formulaire de clôture à deux champs, la case de la lettre dessous, facultative et décochée (déjà dans la section `contact-form`, PR #390, commit `b5536192`, qu'aucune page n'affiche encore) ; en-tête réduit au logo et à un seul bouton vers `#formulaire`, pied réduit aux liens légaux (33-§5, Q5 ; 33-§2.16, l.463 ; DS2, DS15).
- Message en miroir de l'annonce ou de l'e-mail, même promesse dans le H1 (pack:2812, G3) ; micro-interactions sobres, barres de coût qui se remplissent, pas d'animation de chiffres sur les prix (pack:2306, 16.6).
- Coût interactif : variante de `cost-already-paid` (L9f) avec hypothèses écrites sinon omis (32-§3.16).
- noindex ; H1 de `/lp/implementation-ia` à réécrire en 3 lignes au plus (L7b).
- Lots : L7b, V9, P1.

### 4.5 `lp-orientation` (dérivé de `landing`, à dessiner après le 31/12/2026)

- État : `/lp` sert la page ; la clé de registre est `/lp/hub` (`src/pages/lp/[...slug].astro` au commit `bd87465b`, lignes 18 à 25 ; `curl` : `/lp` 200, `/lp/hub` 404).
- Contenu actuel : H1 « Quel système freine votre croissance ? », une grille de situations, une barre de preuves, trois cas, clôture « on vous oriente en 45 minutes » ; quatre problèmes, quatre systèmes (description du JSON).
- À prototyper : chaque situation mène à une LP fille ; même en-tête réduit et même pied que `landing` (Q5) ; un seul CTA ; cas avec accord seulement (Q32).
- Étape décision, CTA `CONTACT` (32-§1.3). Ordre propre, en exception de 32-§3.9 : cinq sections, dans l'ordre servi. Lots : L7b, V9, P1.

### 4.6 `contact`

- Ordre réel gardé (32-§3.4, l.1509) : bloc #rdv (audit de 45 minutes, calendrier), puis bloc #message ; CTA de tête `AUDIT`, principal `CONTACT`.
- Bloc #message à deux champs (e-mail professionnel, entreprise) : sur une rangée à 1440, empilés à 390 ; la case de la lettre dessous, facultative et décochée (en place, PR #390, commit `b5536192`) ; l'onglet « Écrire un message » change de libellé avec le formulaire et la validation serveur, qui n'exige plus que l'e-mail depuis la PR #395 (`src/pages/api/contact.ts:77`) (33-§2.18, l.485 ; écart 11, 33-§5).
- Embed du calendrier thémé si l'embed l'accepte, sinon cadre `--paper` (33-§2.18).
- Photo et phrase d'appel déjà près du formulaire (#362).
- Lots : L7c, V9, P1.

### 4.7 `remerciement`

- Ordre de 32-§3.15 : `welcome-section` (ce qui est reçu), `process-steps` (ce qui arrive maintenant), `case-card-grid`, `related-links` (trois liens pour préparer l'échange), `cta-band` `APPEL15` ; jamais un second formulaire.
- Trois états : demande reçue, livre blanc envoyé, inscription newsletter (H2 mesurés). La page s'ouvre après un envoi par `/contact` ou une inscription à la lettre, seulement si l'e-mail qu'elle annonce est parti ; sinon, la phrase du serveur s'affiche à sa place (PR #390, commit `b5536192`). Seul un message de `/contact` que l'anti-robot écarte l'ouvre sans accusé ; l'équipe le reçoit, marqué comme suspect. Les landings l'ouvriront avec leur formulaire (L7b) ; sous une ressource demandée, un lien y mènera (L7a).
- Relu le 23/12 : la page livre blanc ne promet plus « un seul e-mail ». La phrase reste sous les formulaires de ressource tant que la relance J+3 (D31 ; pack:8049, N.2) est éteinte (`src/lib/relance.ts:109-110` ; 32-§6.2, L7a).
- En-tête qui ne coupe plus l'icône (DS7) ; photo non imposée (33-§2.25, l.562).
- Lots : L7e, V11, P5. Pages noindex.

### 4.8 `service-pilier`

- Recette G1 étendue : 9 à 11 sections, 1 200 à 1 800 mots (32-§3.2, l.1473 ; 33-§2.2, l.309). Ordre : `hero-split-media` (photo), `proof-bar`, `direct-answer` ou `definition-extract` (40 à 60 mots), `deliverables-grid`, sous-services en `related-cards-band`, preuve 1 (`case-card-grid`, `case-split` ou `metric-shift`, avec `market-cases` à défaut de cas client), méthode, `pricing-cards` (prix canoniques), preuve 2 d'un autre type, FAQ de 5 à 7 questions, `footer-cta-band` `AUDIT`.
- Le pilier le plus lourd, `agents-ia`, compte 21 sections et 4 761 mots : la prose en trop part dans les guides du silo (33-§2.0 ; 33-§2.2).
- Section coût « ce que vous payez déjà », hypothèses écrites (pack:2345, 16.10 ; pack:2792, G1).
- Lots : L2, V4, P1.

### 4.9 `sous-service`

- G1 avec `hero-masthead-card` ; photo sous les CTA par `founder` (déjà porté par ce hero) (33-§2.3, l.320).
- Une recommandation Semrush à faire est un H2 de requête secondaire sur `/services/seo-geo-contenu/referencement-ia` (« consultant seo geo paris », 1 900, KD 24) : le prototype admet ce H2 (31-l.41 ; 31-l.128).
- Lots : L2, V4, P1.

### 4.10 `service-autonome`

- G1 (32-§3.2) avec `hero-split-media` ; H1 de `/services/agent-vocal-ia` (82 caractères) et de `seo-geo-contenu` réécrits en 3 lignes au plus par P1 (33-§2.4, l.331 ; 33-§4, règle H).
- État « offre à prix affiché » : `/services/licences-claude-team-enterprise` est la page de l'offre D30 vers laquelle clôturent 9 actualités Claude, avec son prix publié (32-§1.1 ; pack:8138) ; les prix des services passent par `pricing-cards` au rang 7 de 32-§3.2, sans délai ni garantie par palier (décision du 10/12 pour les LP, à étendre : à confirmer). Page produit ou offre : pack:2808 (G2).
- « chatbot interne entreprise » (200, KD 0) à placer dans le title, le H1 ou un H2 de `/services/base-de-connaissance-ia` (31-l.45).
- Lots : L2, V4, P1.

### 4.11 `hub-services`

- Ordre de 32-§3.14 (l.1726) avec clôture `footer-cta-band` `AUDIT` au rang 8 (exception de 32-§1.2).
- Aujourd'hui : CTA à 1 051 px à 1440 (hors écran), H1 de 5 lignes à 390 (33-§2.24, l.546). Cible : H1 au token, CTA au premier écran.
- Introduction de 150 à 300 mots avec la requête du hub (« prestataire ia »), sélection de six services, groupes avec introduction, lien vers le guide pilier de chaque groupe, liste filtrable (pack:2839, G9). Un hub est indexé seulement s'il liste au moins 3 pages indexables.
- Lots : P1 (écrit par P1), V11.

### 4.12 `tarifs`

- Ordre de 32-§3.4 (l.1509) : `masthead-bar`, `engagement-ledger` (porte le H1 et le CTA d'en-tête `AUDIT`), `direct-answer` (fourchette de prix sous le H1), `pricing-cards`, `cost-already-paid` (seulement avec hypothèses sourcées), `case-card-grid`, `faq-accordion`, `footer-cta-band` `CONTACT`.
- Aujourd'hui : second bouton à 1 014 px (hors écran), moitié droite du premier écran vide, prix en prose (33-§2.17, l.469).
- Prix à source unique (`check-pricing`) : sprint de cadrage, pilote, maintenance en trois paliers côte à côte (H2 mesurés).
- Photo près du CTA d'en-tête (champ `founder` d'`engagement-ledger`, DS2).
- Lots : L7c, V9, P1.

### 4.13 `tarifs-onglets` (dérivé de `tarifs`, à dessiner après le 31/12/2026)

- Structure servie depuis la PR #393 (commit `dc8305e8`) : `masthead-bar`, `pricing-tabs-showcase`, deux `editorial-table-block` (les onze options, deux exemples calculés), `faq-accordion`, `footer-cta-band` ; quatre H2 identiques « Nos formules » (un par onglet) à distinguer.
- Requête « prix site internet » (32-§1.3), étape décision, CTA `CONTACT`.
- Prix par jetons `{{prix.*}}` de la source unique (`src/data/pricing.ts`, `applyPricingTokens`) ; réponse directe de fourchette sous le H1. Sept sections (exception de 32-§3.4) : trois sites 2 000, 5 000 et 8 900 € HT à prix fixe, contenu écrit ; un bon de commande à la place du devis, sauf pour l'application mobile ; options à prix fixe ; paiement en deux moitiés (`29-` §19).
- Clôture servie depuis la PR #390 (commit `b5536192`) : l'audit gratuit de 45 minutes, bouton « Réserver l'audit gratuit », à la place d'un appel de 30 minutes ; le lot L7c met `CONTACT` en premier et garde l'audit en second (exception de 32-§3.4).
- Lots : L7c, V9, P1 ; 33-§2.17 ne mesure que `/tarifs`.

### 4.14 `formation`

- Ordre de 32-§3.2 avec CTA `CONTACT` : vente sur devis (Q28, 25-reponses l.34) ; pas de prix ni de date inventés ; ne pas écrire « certifiante » (Qualiopi qualifie l'organisme) (32-§6.2, P1).
- Bloc « Anthropic Academy ou formation accompagnée ? » sur `/formations/claude` (« anthropic academy » 2 400, KD 26) (31-l.40 ; 31-l.124).
- « Finançable par votre OPCO » dans les CTA des actualités Claude et sur `/formations/claude` (pack:8100, N.5 C2 ; S104).
- Schéma `Course` et `Offer` (pack:2850). `/formations/ia-entreprise` ajoute « formation ia dirigeant » à son title et à son H1, sans en retirer « Formation IA en entreprise » (32-§6.2, P1).
- Étalon G1 : `/formations/claude` (photo à 94 px du CTA) (33-§2.20, l.507).
- Lots : L2, V4, P1.

### 4.15 `hub-formations`

- Page protégée (title et H1 modifiables avec la mesure du 14/12, `29-` §15) ; pilier et money page du silo formation, guide du silo `financement-formation-ia-opco`, lead magnet `diagnostic-maturite-ia` (32-§4.1) ; CTA `CONTACT`, étape décision (32-§1.2).
- Catalogue au rang 4 bis de l'ordre 3.2 (32-§3.2, l.1473), non l'ordre 3.14 ; formations passées sous Claude, Automatisation et Agents IA dans le menu servi, pages en ligne et au pied de page (#377) ; dans le menu décidé le 24/12/2026, elles sont dans Ressources (`29-` §19).
- Requête « formation ia » (32-§1.3). Schéma `Course` par entrée (pack:2850).
- Lots : V4 (33-§4), P1. Écart : 33-§2.20 le couvre par formation-v4 ; le brief le met en vague 2.

### 4.16 `secteur`

- 11 rangs de 32-§3.5 : `hero-sector` et `direct-answer` (ajout), `pain-severity-list`, `workflow-table`, `feature-zigzag`, `system-flow`, `comparison-duo`, cas (`market-cases` ou `case-card-grid`), réglementation (`editorial-prose` encadré, L9e), `method-timeline` et `pricing-cards`, `faq-accordion`, `related-links` puis `footer-cta-band` `AUDIT`. Plus de marché chiffré, de bande d'outils ni de badges de confiance.
- Cas : études de cas du marché sourcées (`market-cases`) tant qu'aucun cas client du métier n'existe (25-reponses Q1, Q34).
- États : avec offre (8 secteurs) et sans offre (7) ; variante `/secteurs/agence` (ordre propre et clôture `CONTACT`).
- Ouvrir sur le process douloureux du métier, H2 « Agent IA pour [métier] », réglementation propre au métier (secret professionnel, HDS), cas réel ou de marché clairement distingués (pack:2843, G10 ; pack:2540, 18.4).
- H1 de `/secteurs/comptabilite` réécrit en 3 lignes au plus ; fusion du guide comptable en 301 suspendue tant que Google n'a pas lu le secteur (32-§2.3, seconde PR de L5). Fil d'Ariane du secteur à corriger (33-§5, écart 3).
- Lots : L5, V6, P2 ; L9e.

### 4.17 `implantation`

- Ordre de 32-§3.6 (l.1556) : `hero-split-media` (H1 « agence ia [ville] »), `direct-answer` (qui, où, comment), `deliverables-grid`, preuve, zone d'intervention, `pricing-cards`, FAQ, `related-cards-band`, `footer-cta-band` `AUDIT`.
- États : siège (Bordeaux : version locale courte, photo de Simon, étude du marché local sourcée, #367 `9ae4b751`) ; à distance (Toulouse, Marseille, Lille : intervention depuis Bordeaux, décision D29 ; la journée sur place est facturée, au prix écrit sur le devis, `29-` §19) ; marché local sourcé (Toulouse, Lyon, Paris : « sans faux client local », 25-reponses Q33).
- Preuve locale réelle seulement (variante L9d) ; `LocalBusiness` uniquement avec une adresse réelle, sinon `Service` et `areaServed` ; pas de page ville supplémentaire (pack:2846, G11).
- Lots : L7d, V10, P2 ; L9d.

### 4.18 `cas-client`

- 17 rangs de 32-§3.7 (l.1570) avec deux ajouts : `direct-answer` et `used-service-callout` (L6). Résultat en `metric-shift` en climax ink, chiffres vérifiables seulement (33-§2.7, l.364) ; neuf pages n'ont ni avant ni après mesuré et suivent une exception de 32-§3.7 (`stat-block` ou `problem-statement`).
- Pack G4 : résultat chiffré dans le H1, fiche résumée, avant et après, citation du client seulement avec accord (S98), « ce qu'on referait différemment » ; distinguer cas Waimia et cas de marché (pack:2815).
- États : client (5 pages `kind: client`) et interne, sans client ni citation (3 : `prototypes-internes`, `virtuoseos`, `waimia-os`).
- Hero sans image raster hors sujet sous un titre à 115 px (33-§2.7, mesuré sur Amploi).
- Lots : L6, V7, P2.

### 4.19 `cas-usage`

- 9 rangs de 32-§3.8 (l.1594) : `hero-split-media` (H1 requête), `direct-answer`, `pain-severity-list`, `feature-zigzag`, preuve (`case-card-grid` ou `market-cases`), `method-timeline`, FAQ, `related-links` (money page du silo), `footer-cta-band` `AUDIT`.
- Le `cta-final` de mi-page, avant toute preuve, disparaît ; deux blocs ink séparés (preuve, clôture) (33-§2.8, l.375).
- Cas de marché : trois fonctions (support et SAV, finance et comptabilité, RH), 12 cas, libellé « Cas documenté, non réalisé par Waimia » obligatoire (`src/data/market-cases.ts`).
- Lots : L7d, V10, P2. Deux cas d'usage sont en 301.

### 4.20 `demonstration`

- 4 rangs de 32-§3.8 : `hero-split-media`, `media-block`, `used-service-callout`, `footer-cta-band` `AUDIT` ; hero qui montre l'objet démontré ; démonstration en climax ink ; hors index (33-§2.9, l.386).
- Le zigzag de quatre illustrations est le meilleur passage illustré du site : à garder (33-§2.9).
- Écart à lever : les JSON des trois démonstrations ont 8 sections (`direct-answer`, `feature-zigzag`, `process-steps`, `decision-list`, `related-cards-band`, FAQ), l'ordre de 32-§3.8 en pose 4.
- Vague 2 : avant/après et intégration Claude, aujourd'hui en 301 (section 6).
- Lots : L7d, V10.

### 4.21 `index-cas-clients`

- **Décision de Simon du 12/12 (message de l'orchestrateur)** : l'index des cas clients (`/cas-clients`) affiche aussi les études de cas du marché de `src/data/market-cases.ts` (12 cas), au même niveau que les cas Waimia ; **la provenance est visible sur chaque carte** ; un **filtre « réalisés par Waimia » / « cas du marché »**. Prototype confié au designer de la famille Preuves : page index-cas-clients-v2.
- Contraintes du fichier source : le libellé « Cas documenté, non réalisé par Waimia » est obligatoire sur chaque cas ; aucun chiffre d'un cas du marché n'est recopié dans un bloc de preuve Waimia ; chaque cas porte sa source et sa date de lecture ; un cas sans source lisible n'entre pas (`src/data/market-cases.ts`, en-tête). Proposition de ma part, non sourcée : distinguer aussi les cas internes (`kind: interne`) par leur provenance.
- À rapprocher de 32- : 32-§3.5 et 32-§3.8 n'emploient les études du marché qu'en section de page, et `src/pages/cas-clients/index.astro` n'appelle pas `market-cases` aujourd'hui (`rg` sans résultat) ; le menu « Ressources » porte déjà une bande des études de cas du marché des 14 pages secteurs (#377).
- Clôture `AUDIT` (32-§1.2) ; requête de `/cas-clients` : « réalisations ia » (32-§1.3). Liste complète filtrable, tout le HTML servi, sans pagination (33-§2.24 ; pack:2839, G9).
- Lots : L7e, V11, P5 (hubs) ; aucun lot nommé pour l'ajout des cas du marché.

### 4.21 bis `index-preuves`

- Couvre `/cas-usages`, `/implantations` et `/secteurs/_index` ; clôture `AUDIT` (32-§1.2 : « solutions par problème métier », « choisir une agence locale »). Liste complète filtrable, tout le HTML servi, sans pagination (33-§2.24 ; pack:2839, G9).
- `/secteurs`, la liste des métiers, une des cinq portes du menu (`29-` §19) : créée au lot n° 6 le 25/12/2026 (`src/pages/secteurs/index.astro`, texte dans `packages/papier/textes/index-secteurs.mjs`).
- Les études de cas du marché de la décision du 12/12 concernent l'index des cas clients (4.21), pas ces trois index ; aucune source ne dit qu'elles y figurent aussi.
- Lots : L7e (`/secteurs` au lot n° 6), V11, P5 (hubs).

### 4.22 `guide`

- 12 rangs de 32-§3.10 (l.1641) : `hero-essay` (`APPEL15`), `direct-answer`, « en bref » (variante liste de `editorial-callout`, L9b), corps, tableaux, `lead-capture-band` à mi-page, suite, `used-service-callout`, FAQ, `author-byline` (photo), `related-links`, clôture `cta-band` `LEAD`. Exception : quatre guides closent par `footer-cta-band` `APPEL15` (`choisir-agence-ia-pme`, `cout-projet-ia-pme`, `cout-integration-claude-pme`, `accompagnement-ia-pme`).
- Sommaire cliquable (`hero-summary-rail`, L9a) et sources datées (L9c) (32-§3.16, l.1796).
- États : pilier de silo (`claude-ia` et 7 guides du silo, 32-§4.1) avec « quand faire appel à un prestataire » et lead magnet milieu et fin (pack:2833) ; satellite ; référence datée (`calendrier-sorties-claude`).
- Recommandations de contenu à faire : « claude gratuit en français », tableau Free, Pro, Team, où Free, Pro et Max restent exclus de l'usage professionnel en Europe (31-l.38) ; variantes de prix Claude en H2 et FAQ du hub (31-l.39) ; section « agent ia gratuit » (31-l.42) ; hébergeurs n8n (31-l.43).
- Libellé du CTA de 15 minutes à adapter au sujet (33-§5, écart 4, DS10) ; signature avec photo (R5, P3).
- Guides IA image et IA vidéo (#382 `432e5f62`) et publicité dans ChatGPT (#369) : deux piliers et un guide sourcés, illustrations du moteur B.
- Lots : L4, V5, P3 ; L9a, L9b, L9c.

### 4.23 `comparatif`

- 11 rangs de 32-§3.11 (l.1662) : `hero-editorial-masthead` ou `hero-essay` (`APPEL15`), verdict (`direct-answer`), `decision-list`, `comparison-table`, `editorial-prose`, `data-table`, `lead-capture-band`, `used-service-callout`, FAQ, `author-byline`, `cta-band` `LEAD` ; trois comparatifs closent par `footer-cta-band` `APPEL15`.
- Pack G8 (pack:2836) : verdict par profil dans le premier écran, tableau complet, prix datés et sourcés, cas où aucun des deux ne convient.
- Page protégée : `chatgpt-claude-gemini-perplexity-pme` (title et H1 modifiables avec la mesure du 14/12, `29-` §15 ; H1 de 80 caractères réduit par la taille) (33-§2.11, l.408).
- État « avis d'outil » (`avis-n8n-vs-zapier-2026`, `type: avis`) : verdict, tableau de prix daté, alternatives ; aucun cas client inventé (31-l.201 ; description de #339 : « rien dans le dépôt n'atteste un déploiement »).
- Lots : L4, V5, P3 ; L9c.

### 4.24 `billet`

- 7 rangs de 32-§3.12 (l.1682) : `hero-essay` (`APPEL15`), `direct-answer` (ajout), corps avec tableau, lead magnet du silo, `related-links`, FAQ, `cta-band` `LEAD` ; cinq billets closent par `footer-cta-band` `APPEL15`.
- Pack G6 (pack:2830) : réponse, « en bref » de 3 à 5 points, H2 en questions, tableau ou schéma, sources datées, encadré de conversion contextuel au milieu (service lié), FAQ, auteur.
- États : essai, tutoriel (33 billets, étapes), note ; plusieurs blocs de prose (#383). Lecture en trois colonnes (sommaire, texte, aparté) à garder (33-§2.14, l.436).
- Titre hors de l'encre de l'illustration (33-§2.14, l.441). Lead magnet en ink, seul bloc sombre avant la clôture.
- Recommandations de contenu à faire : « claude teams plan » dans `claude-pro-vs-team` (31-l.46).
- Lots : L3, V5, P4 ; L9b, L9c.

### 4.25 `actualite`

- Modèle du billet plus la date de l'événement en surtitre mono (`masthead-bar`) (33-§2.15, l.452).
- Actualités Claude (9 au 12/12, 11 au 22/12) : clôture `cta-band` `OFFRE_D30` vers `/services/licences-claude-team-enterprise` avec son prix publié ; le lead magnet reste dans le corps, en second (32-§3.12). Autres (9) : `LEAD`.
- Offre de l'annexe N : appel de 15 min, puis demi-journée de mise en place et de formation (pack:8138, D30) ; « finançable par votre OPCO » (S104).
- Série assumée : publication sous 24 à 48 h, déclinaison en comparatif et en coût par taille d'équipe (pack:8084, N.4 A1).
- Lots : L3, V5, P4.

### 4.26 `outil-document`

- 9 rangs de 32-§3.13 (l.1700) : `hero-lead-magnet` (couverture ou aperçu de pages, L9g), `direct-answer`, `inclusions-list`, `fit-columns`, usage, `lead-capture-band` (formulaire, en ink), suite annoncée honnêtement, FAQ, `cta-band` `LEAD`.
- Page indexable avec 300 à 800 mots utiles en clair (pack:2827, G5).
- Formulaire à deux champs (S93) ; relance J+3 annoncée sous chaque formulaire de ressource (32-§6.2, L7a ; #330).
- Sept pages : charte IA, checklist 90 jours Claude, grille d'audit de site, grille des tâches à automatiser, guide d'achat Claude, kit de conformité, pack de skills.
- Lots : L7a, V8, P3 ; L9g.

### 4.27 `outil-calculateur` (dérivé de `outil-document`, à dessiner après le 31/12/2026)

- Structure actuelle : `EssayTemplate` avec `ToolWidget` ; `calculateur-roi-ia` a 10 H2, un formulaire, 1 671 mots ; `prix-llm-pme` est un tableau de prix daté (6 décembre 2026), sans formulaire.
- Résultat affiché sans e-mail, puis rapport PDF par e-mail (`lead-capture-band` en mode ouvert, `src/pages/ressources/outils/[...slug].astro`) ; hypothèses et formule écrites (H2 mesurés).
- Défauts mesurés : H1 à `--text-h2`, aucun bloc ink, cinq champs sans indicateur de focus (WCAG 2.4.7) (33-§2.12, l.414) ; cibles de 44 px sur les entrées.
- Option, non décidée : mini-outils générateurs (32-§6.2, L13).
- Lots : L7a, V8, P3 (32-§3.13, avec une exception pour `/ressources/outils/prix-llm-pme`). `score-maturite-ia` est en 301 vers le diagnostic.

### 4.28 `diagnostic`

- 5 rangs de 32-§3.13 : `direct-answer`, `diagnostic-stages` (CTA intermédiaire), `feature-zigzag` (que faire selon le résultat), FAQ, `footer-cta-band` `LEAD` (résultat détaillé par e-mail), `/audit-ia-pme` en lien secondaire.
- Appel de 15 minutes visible au premier écran ; H1 à `--text-h1` ; chaque réponse en cible de 44 px (33-§2.13, l.425).
- Un seul diagnostic servi ; trois en 301.
- Lots : L7a, V8, P3.

### 4.29 `hub-ressources`

- 32-§3.14 : `hero-hub-masthead`, introduction, six cartes (`article-grid`), sous-thèmes, liste complète filtrable (`list-index-section`), lead magnet, `related-links`, `cta-band` `LEAD`.
- 207 ressources, 116 370 px à 390 aujourd'hui ; cible 25 800 px (lignes compactes d'environ 72 px), tout le HTML servi, sans pagination (33-§2.24, l.546).
- Le panneau « Ressources » du menu et la bande des études de cas du marché existent déjà (#377).
- Lots : L7e, V11, P5.

### 4.30 `index-editorial`

- Recette G9 (pack:2839) : introduction de 150 à 300 mots avec la requête du hub, sélection éditoriale de six, regroupement par sous-thème avec lien vers le guide pilier, liste complète filtrable, CTA ; hub indexé seulement s'il liste au moins 3 pages indexables.
- Clôture `cta-band` `LEAD` (32-§3.14) ; étape découverte (32-§1.1). Les flux RSS (`blog/rss.xml.ts`, `actualites/rss.xml.ts`) ne sont pas des pages.
- Lots : L7e, V11, P5.

### 4.31 `ressource-templates-n8n`

- 32-§3.14 (pages bespoke) : `hero-split-media`, `direct-answer`, `editorial-prose` et `editorial-table-block`, `lead-capture-band`, `used-service-callout`, FAQ, `cta-band` `LEAD`.
- H1 hors de l'encre de l'image, dix modèles en cartes `--paper-2` alternées, lead magnet en ink (33-§2.27, l.579).
- « n8n templates » (450, KD 1) : modèles livrés avec preuve, sans promesse non vérifiée (31-l.44).
- Lots : L7e, V11, P3.

### 4.32 `ressource-galerie-lp`

- Ordre de 32-§3.14 : `hero-split-media`, `direct-answer`, `site-showcase` et `editorial-prose` (`src/data/exemples-landing-pages.ts` au commit `bd87465b`, lignes 424 à 449), `lead-capture-band`, `used-service-callout`, FAQ, `cta-band` `LEAD`.
- Requête « exemples landing pages », lead magnet `grille-audit-site-internet` (32-§1.3).
- Lots : L7e, V11, P3.

### 4.33 `agence`

- Ordre de 32-§3.15 : `hero-split-media` (qui, où, siège à Bordeaux), histoire et équipe (maquette agence-v3), `method-timeline`, `case-card-grid`, `footer-cta-band` `AUDIT`. Page protégée : title et H1 modifiables avec la mesure du 14/12 (`29-` §15).
- Portrait `simon-beros.webp` en média ; une seule personne réelle ; `method-timeline` en climax ink (33-§2.21, l.518). La page sert `hero-hub-stats` aujourd'hui (33-§5, écart 8).
- Lots : L7e, V11, P5.

### 4.34 `agence-fond`

- Pages : `/agence/methode` (schéma `HowTo`), `/manifesto` (`Article`), `/technologies` (`TechArticle`, requête « stack ia pour pme »), `/sources-methodologie` (E-E-A-T).
- « § » retirés des `aria-label` de `/technologies` et `/agence/methode` (D32 ; 32-§6.2, L7e).
- `/sources-methodologie` : pas de clôture `AUDIT` (32-§1.3 : hors funnel, `AUCUN`) ; les trois autres closent par `AUDIT` (étape confiance, 32-§1.1).
- Aucun ordre dans 32-§3.15 pour ces quatre pages : la maquette de la vague 2 le fixe. Un manque de rôle : « sources datées » (L9c).
- Lots : L7e, V11, P5.

### 4.35 `auteur`

- Ordre de 32-§3.15 : `hero-author`, `signed-writing-list`, `publications-panel`, `footer-cta-band` `APPEL15`. `APPEL15` au premier écran, photo dans un cadre `--paper-2` à bord franc, italiques ramenés à six au plus (33-§2.22, l.529).
- Schéma `ProfilePage` et `Person` ; signature des articles avec photo (26-reponses, l.17).
- `/equipe/_index` n'est pas routé et n'a qu'un auteur : pas de hub.
- Lots : L7e, V11, P5.

### 4.36 `legal`

- Ordre de 32-§3.15 : `trust-legal-section` (en-tête, date de révision, sommaire cliquable), texte opposable, aucune clôture ; `cta-band` par défaut de `TrustLegalTemplate` retiré sur trois pages (P5).
- H1 et titres d'article à la taille de lecture ; échec 2.5.8 à 390 (lien d'article de 20 px) ; italique décorative à retirer (33-§2.23, l.535).
- Lots : L7e, V11, P5.

### 4.37 `plan-du-site`

- Page utilitaire noindex, `AUCUN` ; huit groupes (H2 mesurés) ; en-tête qui ne coupe plus le surtitre à 390 ; compteur « 380 pages référencées » à rapprocher des routes du registre (33-§2.26, l.568).
- Lots : L7e, V11, P5.

### 4.38 `erreur-404`

- Page `src/pages/404.astro`, noindex, H1 « Cette page n'existe pas (encore). » (curl).
- 32- et 33- ne contiennent aucune recommandation pour elle. Proposition de ma part, non sourcée : orienter vers `/services`, `/ressources` et `/plan-du-site`. Les quatre adresses d'anciens hubs n'y mènent pas : `/secteurs`, `/demonstrations`, `/equipe` et `/ressources/diagnostics` sont redirigées (`src/data/depublished.ts`).
- Aucun lot nommé.

### 4.39 `hors-refonte`

- 41 routes sans prototype : 301 en vigueur (destination en annexe A) et fichiers `_` écartés. Aucune recommandation de design.
- Rappel : les liens entrants de toute page supprimée ou renommée se contrôlent par `rg` (AGENTS.md, leçons SEO).

## 5. Lots de maquettes, par famille de canevas

Sortie attendue de chaque lot : une nouvelle page du canevas (`<modèle>-vN`), sans remplacer la version publiée (29-§13, l.204). Le designer lit d'abord 4.0, puis la fiche du modèle. Dans le tableau, « à faire » = modèle dérivé, à dessiner après le 31/12/2026 ; « vague 2 » = maquette déjà confiée ; « états » = compléments à vérifier sur la maquette validée.

| Famille | À faire (modèle dérivé) | Vague 2 en cours | États à vérifier ou ajouter dans la version suivante |
| --- | --- | --- | --- |
| Billet | aucun | aucun | billet-v3 : état tutoriel (33 billets), plusieurs blocs de prose (#383), clôtures `APPEL15` et `LEAD`, date et surtitre d'actualité (actualité-v3 est sur Ressources) |
| Guide | aucun | aucun | guide-v3 : pilier de silo (sommaire, « quand faire appel à un prestataire », lead magnet milieu et fin), satellite, référence datée (tableaux de dates), clôture `APPEL15` |
| Implantation | aucun | index des implantations (famille Preuves) | implantation-v4 : trois états (siège, à distance, marché local sourcé) |
| Services | `tarifs-onglets` : grille à onglets, réponse directe de fourchette, prix par jetons | aucun | service-autonome : état « offre à prix affiché » ; sous-service : H2 de requête secondaire |
| Conversion | `audit-conformite` (4.3) ; `lp-orientation` (4.5) | aucun | landing-v4 : emplacement sans `guarantee-block`, formulaire à deux champs ; remerciement-v4 : trois états et texte de relance J+3 |
| Preuves | aucun | index cas clients (index-cas-clients-v2, décision du 12/12, 4.21) ; index cas d'usage, secteurs, implantations (4.21 bis) ; démonstrations avant/après et intégration Claude | secteur-v5 : avec offre, sans offre, partenaire ; cas-client-v3 : client et interne ; démonstration : 3 instances |
| Ressources | `outil-calculateur` (4.27) | index blog, actualités, guides, comparatifs, outils ; `/ressources/templates-n8n` ; `/ressources/exemples-landing-pages` | comparatif-v4 : état « avis » ; actualité-v3 : clôture `OFFRE_D30` ; outil-v4 : 7 pages |
| Marque | aucun | `/agence/methode`, `/manifesto`, `/technologies`, `/sources-methodologie` ; modèle légal commun ; `/plan-du-site` ; 404 ; index `/formations` | formation-v4 : devis, OPCO, bloc Academy |

Briefs de lot à confier à un designer, dans l'ordre de valeur ; les quatre premiers attendent le 31/12/2026 :

1. **Conversion, `audit-conformite`** : page `/conformite-ia`, ordre propre de 32-§3.3 (exception), variante de sources datées, CTA `AUDIT`. Entrées : 4.3, 4.0. Preuve : maquette publiée en `audit-conformite-v1` sur le canevas Conversion.
2. **Conversion, `lp-orientation`** : page `/lp`, cinq sections, en-tête réduit de la LP. Entrées : 4.5, 4.4.
3. **Services, `tarifs-onglets`** : page `/tarifs/marketing-digital`, onglets, tarifs par jetons, clôture `CONTACT`. Entrées : 4.13, 4.12.
4. **Ressources, `outil-calculateur`** : page `/ressources/outils/calculateur-roi-ia`, entrées, résultat visible sans e-mail, rapport par e-mail. Entrées : 4.27, 4.26.
5. **Vague 2 à suivre** (déjà confiée) : index-cas-clients avec les cas du marché (4.21), index-preuves (4.21 bis), index-editorial (4.30), hub-formations (4.15), agence-fond (4.34), legal (4.36), plan-du-site (4.37), erreur-404 (4.38), `ressource-templates-n8n` (4.31), `ressource-galerie-lp` (4.32).

## 6. Décisions ouvertes (aucune source ne les tranche)

| Sujet | Fait | Décision attendue |
| --- | --- | --- |
| `/demonstrations/avant-apres` et `/demonstrations/integration-claude` | 301 en vigueur (`src/data/depublished.ts:57` ; `astro.config.mjs:299`) ; maquettes de la vague 2 en cours | republier (lever la 301, 32-§1.3 les tient hors funnel) ou abandonner les maquettes |
| `/secteurs` | créée le 25/12/2026 (PR #395) | `src/pages/secteurs/index.astro` ; décision du 24/12/2026 (`29-` §19 ; L7e, lot n° 6) |
| `/demonstrations`, `/equipe`, `/ressources/diagnostics` | fichiers `_index.astro` non routés, hubs minces | confirmer `hors-refonte` |
| `/sources-methodologie` | 32-§3.15 la dit légale, le brief la groupe avec l'agence | conflit tranché ici en `agence-fond` sans clôture `AUDIT` : à confirmer |
| `/conformite-ia` | 32-§3.3 lui donne son ordre propre | aucune : modèle dérivé de l'audit, à dessiner après le 31/12/2026 (`29-` §19 ; 33-§2.19) |
| `/blog/avis-n8n-vs-zapier-2026` | billet à rattacher au comparatif | critère `type: avis` ; les fiches d'avis de #339 restent à décider |
| accent bleu (D28) | question remplacée par la direction visuelle des 22 et 23/12/2026 | aucune (33-§5, Q4) |

## 7. Versions finales (VF) au 14/12/2026

Demande de Simon du 14/12/2026 (`29-goal-excellence-pages.md` §15). Le design se fait en artefact (`29-` §13) ; chaque modèle de l'index des prototypes (https://claude.ai/artifact/CYEMwjyocHRcLoXMSzkGX8, `29-` §14) a une dernière version, notée par le juge adversarial de l'index sur 10 critères binaires. **VF** : la dernière version a la note 10. **VF en cours** : la dernière version a moins de 10, ou aucune note du juge (accueil, secteur et navigation globale n'en ont pas dans le fichier de notes de l'index, `notes.json`, tenu hors dépôt dans le dossier de travail de l'index et relevé le 14/12/2026 avec ses fichiers `sources/*.json`). Le compte au 14/12/2026 : 46 modèles, 30 VF, 16 VF en cours. **Ces notes ne valident plus une maquette** (`29-` §17). Un modèle se note désormais sur une grille de 240 points, par des jurés neufs à chaque version, et sa note se lit en trois : la page, l'ensemble, le site (Simon, 24/12/2026, `29-` §19). Toutes les pages sont notées d'abord ; les améliorations reprennent le 31/12/2026. L'arrêt est celui de `29-` §17 : plus aucun défaut grave, et deux versions de suite sans gain chez un juge. Les versions du tableau passent aux nouvelles dans la même PR que `29-` §13 et `33-`, une fois les autres modèles montés. Les noms de modèle des sections 2 à 5 et de l'annexe A sont ceux du 12/12/2026 ; ce registre les remplace pour les versions, les notes et les lots. L'ordre des sections est celui du chapitre 3 de `32-`, réécrit le 23/12/2026 : il l'emporte sur les rangs des sections 3 et 4, relevés le 12/12/2026 ; la fiche secteur (4.16) le suit depuis le 24/12/2026. La VF sert de spécification à la mise en ligne : les lots V de `33-` §4 et L9a à L9g de `32-` 6.2 disent ce qu'elle doit tenir, et le travail part dans les dix-neuf lots de `32-` 6.1, une PR chacun ; un modèle n'entre dans son lot qu'à cet arrêt. Limite : la note est celle du juge de l'index, pas une mesure sur le site ; la page du canevas n'a pas été relue section par section pour ce registre.

| Modèle | Canevas | Dernière version | Note du juge | État | Page témoin | Lot |
| --- | --- | --- | --- | --- | --- | --- |
| Billet de blog (`billet`) | Billet | `billet-v11` | 10 | VF | `/blog/agent-ia-gratuit` | V5 |
| Guide (`guide`) | Guide | `guide-v6` | 10 | VF | `/ressources/guides/agent-ia-definition` | V5 |
| Implantation (`implantation`) | Implantation | `implantation-v5` | 10 | VF | `/implantations/toulouse` | V10 |
| Hub services (`hub-services`) | Services | `hub-services-v8` | 10 | VF | `/services` | V11, avec P1 |
| Service pilier (`service-pilier`) | Services | `service-pilier-v10` | 10 | VF | `/services/agents-ia` | V4 |
| Sous-service (`sous-service`) | Services | `sous-service-v6` | 10 | VF | `/services/agent-qualification-leads` | V4 |
| Service autonome (`service-autonome`) | Services | `service-autonome-v6` | 10 | VF | `/services/agent-vocal-ia` | V4 |
| Tarifs (`tarifs`) | Services | `tarifs-v9` | 10 | VF | `/tarifs` | V9 |
| Accueil (`accueil`) | Conversion | `accueil-v5` | aucune | VF en cours | `/` | V1 |
| Audit IA (`audit`) | Conversion | `audit-v7` | 10 | VF | `/audit-ia-pme` | V9 |
| Landing (`landing`) | Conversion | `landing-v5` | 10 | VF | `/lp/implementation-ia` | V9 |
| Contact (`contact`) | Conversion | `contact-v6` | 10 | VF | `/contact` | V9 |
| Remerciement (`remerciement`) | Conversion | `remerciement-v7` | 10 | VF | `/bienvenue/contact` | V11 |
| Secteur comptabilité (`secteur`) | Preuves | `secteur-v5` | aucune | VF en cours | `/secteurs/comptabilite` | V6 |
| Cas client (`cas-client`) | Preuves | `cas-client-v4` | 10 | VF | `/cas-clients/amploi` | V7 |
| Cas d'usage support et SAV (`cas-usage`) | Preuves | `cas-usage-v5` | 10 | VF | `/cas-usages/support-sav` | V10 |
| Démonstration Site Web Intelligent (`demonstration`) | Preuves | `demonstration-v5` | 10 | VF | `/demonstrations/site-web-intelligent` | V10 |
| Index cas clients (`index-cas-clients`) | Preuves | `index-cas-clients-v5` | 10 | VF | `/cas-clients` | V11 |
| Index cas d'usage (`index-cas-usages`) | Preuves | `index-cas-usages-v4` | 10 | VF | `/cas-usages` | V11 |
| Index implantations (`index-implantations`) | Preuves | `index-implantations-v3` | 10 | VF | `/implantations` | V11 |
| Index secteurs (`index-secteurs`) | Preuves | `index-secteurs-v4` | 10 | VF | `/secteurs` (à créer au lot n° 6 ; modèle en cours de dessin, `29-` §19) | V11 |
| Hub ressources (`hub-ressources`) | Ressources | `hub-ressources-v6` | 10 | VF | `/ressources` | V11 |
| Comparatif (`comparatif`) | Ressources | `comparatif-v6` | 10 | VF | `/ressources/comparatifs/n8n-vs-make` | V5 |
| Outil (document) (`outil`) | Ressources | `outil-v5` | 10 | VF | `/ressources/outils/grille-taches-a-automatiser` | V8 |
| Diagnostic (`diagnostic`) | Ressources | `diagnostic-v7` | 10 | VF | `/ressources/diagnostics/maturite-ia` | V8 |
| Actualité (`actualite`) | Ressources | `actualite-v5` | 10 | VF | `/blog/cepd-interet-legitime-ia-lignes-directrices` | V5 |
| Index blog (`index-blog`) | Ressources | `index-blog-v2` | 9 | VF en cours | `/blog` | V11 |
| Index actualités (`index-actualites`) | Ressources | `index-actualites-v2` | 9 | VF en cours | `/actualites` | V11 |
| Index guides (`index-guides`) | Ressources | `index-guides-v2` | 9 | VF en cours | `/ressources/guides` | V11 |
| Index comparatifs (`index-comparatifs`) | Ressources | `index-comparatifs-v2` | 10 | VF | `/ressources/comparatifs` | V11 |
| Index outils (`index-outils`) | Ressources | `index-outils-v2` | 10 | VF | `/ressources/outils` | V11 |
| Templates n8n (`templates-n8n`) | Ressources | `templates-n8n-v2` | 9 | VF en cours | `/ressources/templates-n8n` | V11 |
| Exemples de landing pages (`exemples-landing-pages`) | Ressources | `exemples-landing-pages-v2` | 10 | VF | `/ressources/exemples-landing-pages` | V11 |
| Modèles IA (`modeles-ia`) | Ressources | `modeles-ia-v3` | 9 | VF en cours | `/modeles-ia` | V11 |
| Agence (`agence`) | Marque | `agence-v4` | 9 | VF en cours | `/agence` | V11 |
| Auteur (`auteur`) | Marque | `auteur-v5` | 10 | VF | `/equipe/simon-beros` | V11 |
| Formation (`formation`) | Marque | `formation-v5` | 10 | VF | `/formations/agents-ia` | V4 |
| Index formations (`index-formations`) | Marque | `index-formations-v3` | 9 | VF en cours | `/formations` | V4 |
| Méthode (`methode`) | Marque | `methode-v3` | 10 | VF | `/agence/methode` | V11 |
| Manifeste (`manifeste`) | Marque | `manifeste-v3` | 8 | VF en cours | `/manifesto` | V11 |
| Technologies (`technologies`) | Marque | `technologies-v3` | 8 | VF en cours | `/technologies` | V11 |
| Sources et méthodologie (`sources-methodologie`) | Marque | `sources-methodologie-v3` | 9 | VF en cours | `/sources-methodologie` | V11 |
| Plan du site (`plan-du-site`) | Marque | `plan-du-site-v3` | 7 | VF en cours | `/plan-du-site` | V11 |
| Légal (modèle commun) (`legal`) | Marque | `legal-v3` | 9 | VF en cours | `/cgv` | V11 |
| Page 404 (`404`) | Marque | `404-v3` | 7 | VF en cours | `/404` | V11 |
| Navigation globale (en-tête, menu, pied) (`navigation-globale`) | Marque | `navigation-globale-v4` | aucune | VF en cours | `/` (en-tête et pied de toutes les pages) | V1 |

Les pages du site n'ont pas de VF : seul le modèle en a une. Un modèle sans ligne ici n'a pas de page dans les canevas : `audit-conformite`, `lp-orientation`, `tarifs-onglets` et `outil-calculateur`, les quatre modèles dérivés, à dessiner après le 31/12/2026 (section 1).

## Annexe A. Affectation des 400 routes à un modèle

Une ligne par route du registre 30-§4, triée par modèle puis par route. « Type du registre » est celui de 30-. « État de la route » : servie, servie en noindex, 301 (avec destination), non routé.

<!-- annexe-a:debut -->

| N° | Route | Type du registre | Modèle | État de la route |
| --- | --- | --- | --- | --- |
| 1 | `/` | accueil | `accueil` | servie |
| 2 | `/audit-ia-pme` | page audit | `audit` | servie |
| 3 | `/conformite-ia` | page audit | `audit-conformite` | servie |
| 4 | `/lp/implementation-ia` | landing page (LP) | `landing` | servie, noindex |
| 5 | `/lp/logiciel-metier` | landing page (LP) | `landing` | servie, noindex |
| 6 | `/lp/site-web-intelligent` | landing page (LP) | `landing` | servie, noindex |
| 7 | `/lp/systeme-acquisition` | landing page (LP) | `landing` | servie, noindex |
| 8 | `/lp/systeme-ia-marketing` | landing page (LP) | `landing` | servie, noindex |
| 9 | `/lp/visibilite-google-ia` | landing page (LP) | `landing` | servie, noindex |
| 10 | `/lp/hub` | landing page (LP) | `lp-orientation` | servie, noindex |
| 11 | `/contact` | contact | `contact` | servie |
| 12 | `/bienvenue/contact` | remerciement (post-conversion) | `remerciement` | servie, noindex |
| 13 | `/bienvenue/livre-blanc` | remerciement (post-conversion) | `remerciement` | servie, noindex |
| 14 | `/bienvenue/newsletter` | remerciement (post-conversion) | `remerciement` | servie, noindex |
| 15 | `/services/agents-ia` | service pilier (avec sous-services) | `service-pilier` | servie |
| 16 | `/services/applications-internes` | service pilier (avec sous-services) | `service-pilier` | servie |
| 17 | `/services/automatisations` | service pilier (avec sous-services) | `service-pilier` | servie |
| 18 | `/services/crm-scoring-routing` | service pilier (avec sous-services) | `service-pilier` | servie |
| 19 | `/services/donnees-reporting` | service pilier (avec sous-services) | `service-pilier` | servie |
| 20 | `/services/integration-claude` | service pilier (avec sous-services) | `service-pilier` | servie |
| 21 | `/services/landing-pages-tunnels` | service pilier (avec sous-services) | `service-pilier` | servie |
| 22 | `/services/prospection-automatisee` | service pilier (avec sous-services) | `service-pilier` | servie |
| 23 | `/services/seo-geo-contenu` | service pilier (avec sous-services) | `service-pilier` | servie |
| 24 | `/services/sequences-de-suivi` | service pilier (avec sous-services) | `service-pilier` | servie |
| 25 | `/services/site-web-ia` | service pilier (avec sous-services) | `service-pilier` | servie |
| 26 | `/services/agent-qualification-leads` | sous-service | `sous-service` | servie |
| 27 | `/services/agent-support-client` | sous-service | `sous-service` | servie |
| 28 | `/services/agent-traitement-documents` | sous-service | `sous-service` | servie |
| 29 | `/services/agents-ia-open-source` | sous-service | `sous-service` | servie |
| 30 | `/services/audit-seo-technique` | sous-service | `sous-service` | servie |
| 31 | `/services/automatisation-n8n` | sous-service | `sous-service` | servie |
| 32 | `/services/automatisation-reseaux-sociaux` | sous-service | `sous-service` | servie |
| 33 | `/services/back-office-sur-mesure` | sous-service | `sous-service` | servie |
| 34 | `/services/centralisation-donnees` | sous-service | `sous-service` | servie |
| 35 | `/services/cold-email-b2b` | sous-service | `sous-service` | servie |
| 36 | `/services/integration-chatgpt-openai` | sous-service | `sous-service` | servie |
| 37 | `/services/integration-hermes-agent` | sous-service | `sous-service` | servie |
| 38 | `/services/integration-mistral-ai` | sous-service | `sous-service` | servie |
| 39 | `/services/integration-openclaw` | sous-service | `sous-service` | servie |
| 40 | `/services/landing-page-google-ads` | sous-service | `sous-service` | servie |
| 41 | `/services/lovable` | sous-service | `sous-service` | servie |
| 42 | `/services/mvp-saas` | sous-service | `sous-service` | servie |
| 43 | `/services/portail-client` | sous-service | `sous-service` | servie |
| 44 | `/services/prospection-linkedin` | sous-service | `sous-service` | servie |
| 45 | `/services/redaction-seo-contenu` | sous-service | `sous-service` | servie |
| 46 | `/services/referencement-ia` | sous-service | `sous-service` | servie |
| 47 | `/services/seo-local` | sous-service | `sous-service` | servie |
| 48 | `/services/shopify` | sous-service | `sous-service` | servie |
| 49 | `/services/social-selling-ia` | sous-service | `sous-service` | servie |
| 50 | `/services/sur-mesure-headless` | sous-service | `sous-service` | servie |
| 51 | `/services/webflow` | sous-service | `sous-service` | servie |
| 52 | `/services/wordpress` | sous-service | `sous-service` | servie |
| 53 | `/services/agent-vocal-ia` | service autonome (sans sous-service) | `service-autonome` | servie |
| 54 | `/services/automatisation-make` | service autonome (sans sous-service) | `service-autonome` | servie |
| 55 | `/services/base-de-connaissance-ia` | service autonome (sans sous-service) | `service-autonome` | servie |
| 56 | `/services/consultant-ia-claude` | service autonome (sans sous-service) | `service-autonome` | servie |
| 57 | `/services/developpement-sur-mesure` | service autonome (sans sous-service) | `service-autonome` | servie |
| 58 | `/services/erp-crm-sur-mesure` | service autonome (sans sous-service) | `service-autonome` | servie |
| 59 | `/services/ia-marketing` | service autonome (sans sous-service) | `service-autonome` | servie |
| 60 | `/services/implementation-ia-pme` | service autonome (sans sous-service) | `service-autonome` | servie |
| 61 | `/services/licences-claude-team-enterprise` | service autonome (sans sous-service) | `service-autonome` | servie |
| 62 | `/services/maintenance-growth` | service autonome (sans sous-service) | `service-autonome` | servie |
| 63 | `/services/publicite-en-ligne` | service autonome (sans sous-service) | `service-autonome` | servie |
| 64 | `/services/systeme-acquisition` | service autonome (sans sous-service) | `service-autonome` | servie |
| 65 | `/services/systeme-commercial` | service autonome (sans sous-service) | `service-autonome` | servie |
| 66 | `/services/systemes-operationnels-ia` | service autonome (sans sous-service) | `service-autonome` | servie |
| 67 | `/services` | hub / index | `hub-services` | servie |
| 68 | `/tarifs` | tarifs | `tarifs` | servie |
| 69 | `/tarifs/marketing-digital` | tarifs | `tarifs-onglets` | servie |
| 70 | `/formations/agents-ia` | formation | `formation` | servie |
| 71 | `/formations/automatisation` | formation | `formation` | servie |
| 72 | `/formations/chatgpt` | formation | `formation` | servie |
| 73 | `/formations/claude` | formation | `formation` | servie |
| 74 | `/formations/claude-code` | formation | `formation` | servie |
| 75 | `/formations/ia-entreprise` | formation | `formation` | servie |
| 76 | `/formations/ia-hotellerie-restauration` | formation | `formation` | servie |
| 77 | `/formations/make` | formation | `formation` | servie |
| 78 | `/formations/n8n` | formation | `formation` | servie |
| 79 | `/formations` | hub / index | `hub-formations` | servie |
| 80 | `/secteurs/agence` | secteur | `secteur` | servie, noindex |
| 81 | `/secteurs/batiment` | secteur | `secteur` | servie |
| 82 | `/secteurs/comptabilite` | secteur | `secteur` | servie |
| 83 | `/secteurs/conseil` | secteur | `secteur` | servie |
| 84 | `/secteurs/e-commerce` | secteur | `secteur` | servie |
| 85 | `/secteurs/esn` | secteur | `secteur` | servie |
| 86 | `/secteurs/formation` | secteur | `secteur` | servie |
| 87 | `/secteurs/immobilier` | secteur | `secteur` | servie |
| 88 | `/secteurs/industrie-logistique` | secteur | `secteur` | servie |
| 89 | `/secteurs/juridique` | secteur | `secteur` | servie |
| 90 | `/secteurs/liberal-independant` | secteur | `secteur` | servie |
| 91 | `/secteurs/rh-recrutement` | secteur | `secteur` | servie |
| 92 | `/secteurs/services-b2b` | secteur | `secteur` | servie |
| 93 | `/secteurs/startup-logiciel` | secteur | `secteur` | servie |
| 94 | `/secteurs/therapeutes` | secteur | `secteur` | servie |
| 95 | `/implantations/bordeaux` | implantation | `implantation` | servie |
| 96 | `/implantations/dijon` | implantation | `implantation` | servie |
| 97 | `/implantations/lille` | implantation | `implantation` | servie |
| 98 | `/implantations/lyon` | implantation | `implantation` | servie |
| 99 | `/implantations/marseille` | implantation | `implantation` | servie |
| 100 | `/implantations/montpellier` | implantation | `implantation` | servie |
| 101 | `/implantations/nantes` | implantation | `implantation` | servie |
| 102 | `/implantations/paris` | implantation | `implantation` | servie |
| 103 | `/implantations/strasbourg` | implantation | `implantation` | servie |
| 104 | `/implantations/toulouse` | implantation | `implantation` | servie |
| 105 | `/cas-clients/amploi` | cas client | `cas-client` | servie |
| 106 | `/cas-clients/balzeo` | cas client | `cas-client` | servie |
| 107 | `/cas-clients/brow-x-professionnel` | cas client | `cas-client` | servie |
| 108 | `/cas-clients/createca` | cas client | `cas-client` | servie |
| 109 | `/cas-clients/desangles-peinture` | cas client | `cas-client` | servie |
| 110 | `/cas-clients/inbound-value` | cas client | `cas-client` | servie |
| 111 | `/cas-clients/isabelle-diaz-naturopathe` | cas client | `cas-client` | servie |
| 112 | `/cas-clients/izakaya-marrakech` | cas client | `cas-client` | servie |
| 113 | `/cas-clients/les-carnets-de-montpellier` | cas client | `cas-client` | servie |
| 114 | `/cas-clients/prototypes-internes` | cas client | `cas-client` | servie |
| 115 | `/cas-clients/sprinkable-airess` | cas client | `cas-client` | servie |
| 116 | `/cas-clients/virtuoseos` | cas client | `cas-client` | servie |
| 117 | `/cas-clients/waimia-os` | cas client | `cas-client` | servie |
| 118 | `/cas-usages/centraliser-donnees` | cas d'usage | `cas-usage` | servie |
| 119 | `/cas-usages/finance-comptabilite` | cas d'usage | `cas-usage` | servie |
| 120 | `/cas-usages/generer-plus-de-leads` | cas d'usage | `cas-usage` | servie |
| 121 | `/cas-usages/rh` | cas d'usage | `cas-usage` | servie |
| 122 | `/cas-usages/standardiser-processus` | cas d'usage | `cas-usage` | servie |
| 123 | `/cas-usages/support-sav` | cas d'usage | `cas-usage` | servie |
| 124 | `/demonstrations/avant-apres` | démonstration | `demonstration` | 301 vers `/services/site-web-ia` (décision ouverte, section 6) |
| 125 | `/demonstrations/integration-claude` | démonstration | `demonstration` | 301 vers `/services/integration-claude` (décision ouverte, section 6) |
| 126 | `/demonstrations/site-web-intelligent` | démonstration | `demonstration` | servie, noindex |
| 127 | `/cas-clients` | hub / index | `index-cas-clients` | servie |
| 128 | `/cas-usages` | hub / index | `index-preuves` | servie |
| 129 | `/implantations` | hub / index | `index-preuves` | servie |
| 130 | `/secteurs/_index` | fichier non routé (préfixe _) | `index-preuves` | non routé (décision ouverte, section 6) |
| 131 | `/ressources/guides/accompagnement-ia-pme` | guide | `guide` | servie |
| 132 | `/ressources/guides/agent-ia-definition` | guide | `guide` | servie |
| 133 | `/ressources/guides/agent-sav-architecture` | guide | `guide` | servie |
| 134 | `/ressources/guides/aides-financement-projet-ia` | guide | `guide` | servie |
| 135 | `/ressources/guides/audit-geo-pme` | guide | `guide` | servie |
| 136 | `/ressources/guides/automatisation-comptable` | guide | `guide` | servie |
| 137 | `/ressources/guides/automatisation-factures-fournisseurs-pme` | guide | `guide` | servie |
| 138 | `/ressources/guides/cahier-des-charges-site-internet` | guide | `guide` | servie |
| 139 | `/ressources/guides/chatbot-transparence-article-50` | guide | `guide` | servie |
| 140 | `/ressources/guides/chatgpt` | guide | `guide` | servie |
| 141 | `/ressources/guides/chatgpt-business` | guide | `guide` | servie |
| 142 | `/ressources/guides/chatgpt-dots` | guide | `guide` | servie |
| 143 | `/ressources/guides/chatgpt-navigateur-cloud-entreprise` | guide | `guide` | servie |
| 144 | `/ressources/guides/choisir-agence-ia-pme` | guide | `guide` | servie |
| 145 | `/ressources/guides/claude-api` | guide | `guide` | servie |
| 146 | `/ressources/guides/claude-code-entreprise` | guide | `guide` | servie |
| 147 | `/ressources/guides/claude-code-mods` | guide | `guide` | servie |
| 148 | `/ressources/guides/claude-cowork` | guide | `guide` | servie |
| 149 | `/ressources/guides/claude-design` | guide | `guide` | servie |
| 150 | `/ressources/guides/claude-desktop` | guide | `guide` | servie |
| 151 | `/ressources/guides/claude-duet` | guide | `guide` | servie |
| 152 | `/ressources/guides/claude-en-panne` | guide | `guide` | servie |
| 153 | `/ressources/guides/claude-fonctionnalites-pme` | guide | `guide` | servie |
| 154 | `/ressources/guides/claude-for-small-business` | guide | `guide` | servie |
| 155 | `/ressources/guides/claude-gratuit` | guide | `guide` | servie |
| 156 | `/ressources/guides/claude-ia` | guide | `guide` | servie |
| 157 | `/ressources/guides/claude-in-chrome-entreprise` | guide | `guide` | servie |
| 158 | `/ressources/guides/claude-managed-agents` | guide | `guide` | servie |
| 159 | `/ressources/guides/claude-plugins-entreprise` | guide | `guide` | servie |
| 160 | `/ressources/guides/claude-pme` | guide | `guide` | servie |
| 161 | `/ressources/guides/claude-rgpd-pme` | guide | `guide` | servie |
| 162 | `/ressources/guides/claude-skills` | guide | `guide` | servie |
| 163 | `/ressources/guides/cout-integration-claude-pme` | guide | `guide` | servie |
| 164 | `/ressources/guides/cout-projet-ia-pme` | guide | `guide` | servie |
| 165 | `/ressources/guides/devis-automatise` | guide | `guide` | servie |
| 166 | `/ressources/guides/exports-erp-assistant-ia` | guide | `guide` | servie |
| 167 | `/ressources/guides/financement-formation-ia-opco` | guide | `guide` | servie |
| 168 | `/ressources/guides/gemini` | guide | `guide` | servie |
| 169 | `/ressources/guides/hermes-agent` | guide | `guide` | servie |
| 170 | `/ressources/guides/ia-image-entreprise` | guide | `guide` | servie |
| 171 | `/ressources/guides/ia-video-entreprise` | guide | `guide` | servie |
| 172 | `/ressources/guides/installer-claude-code` | guide | `guide` | servie |
| 173 | `/ressources/guides/installer-n8n` | guide | `guide` | servie |
| 174 | `/ressources/guides/llm-rag-dirigeant` | guide | `guide` | servie |
| 175 | `/ressources/guides/mcp-claude` | guide | `guide` | servie |
| 176 | `/ressources/guides/mesurer-visibilite-ia-chatgpt` | guide | `guide` | servie |
| 177 | `/ressources/guides/mistral-ai` | guide | `guide` | servie |
| 178 | `/ressources/guides/mode-agent-chatgpt-agents-claude` | guide | `guide` | servie |
| 179 | `/ressources/guides/n8n-auto-heberge-rgpd` | guide | `guide` | servie |
| 180 | `/ressources/guides/n8n-prix` | guide | `guide` | servie |
| 181 | `/ressources/guides/nod-n8n` | guide | `guide` | servie |
| 182 | `/ressources/guides/openclaw` | guide | `guide` | servie |
| 183 | `/ressources/guides/prompt-engineering-pme` | guide | `guide` | servie |
| 184 | `/ressources/guides/publicite-chatgpt` | guide | `guide` | servie |
| 185 | `/ressources/guides/quel-modele-claude-choisir` | guide | `guide` | servie |
| 186 | `/ressources/guides/refonte-logiciel-metier` | guide | `guide` | servie |
| 187 | `/ressources/guides/refonte-site-internet` | guide | `guide` | servie |
| 188 | `/ressources/guides/rgpd-agents-ia-checklist` | guide | `guide` | servie |
| 189 | `/ressources/guides/roi-automatisation` | guide | `guide` | servie |
| 190 | `/ressources/guides/rpa-ou-agent-ia` | guide | `guide` | servie |
| 191 | `/ressources/guides/second-cerveau-entreprise` | guide | `guide` | servie |
| 192 | `/ressources/guides/taches-a-automatiser-pme` | guide | `guide` | servie |
| 193 | `/ressources/guides/tutoriel-make-tri-emails-claude` | guide | `guide` | servie |
| 194 | `/ressources/outils/calendrier-sorties-claude` | outil / lead magnet | `guide` | servie |
| 195 | `/blog/avis-n8n-vs-zapier-2026` | billet de blog | `comparatif` | servie |
| 196 | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | comparatif | `comparatif` | servie |
| 197 | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | comparatif | `comparatif` | servie |
| 198 | `/ressources/comparatifs/claude-code-vs-cursor` | comparatif | `comparatif` | servie |
| 199 | `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | comparatif | `comparatif` | servie |
| 200 | `/ressources/comparatifs/claude-platform-vs-openai-platform` | comparatif | `comparatif` | servie |
| 201 | `/ressources/comparatifs/claude-vs-chatgpt-pme` | comparatif | `comparatif` | servie |
| 202 | `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | comparatif | `comparatif` | servie |
| 203 | `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | comparatif | `comparatif` | servie |
| 204 | `/ressources/comparatifs/geo-vs-seo` | comparatif | `comparatif` | servie |
| 205 | `/ressources/comparatifs/hermes-agent-vs-openclaw` | comparatif | `comparatif` | servie |
| 206 | `/ressources/comparatifs/logiciel-gestion-chantier-btp` | comparatif | `comparatif` | servie |
| 207 | `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | comparatif | `comparatif` | servie |
| 208 | `/ressources/comparatifs/meilleurs-crm-pme` | comparatif | `comparatif` | servie |
| 209 | `/ressources/comparatifs/mistral-vs-claude-pme` | comparatif | `comparatif` | servie |
| 210 | `/ressources/comparatifs/n8n-vs-make` | comparatif | `comparatif` | servie |
| 211 | `/ressources/comparatifs/n8n-vs-make-vs-zapier` | comparatif | `comparatif` | servie au 12/12 ; 301 vers `/ressources/comparatifs/n8n-vs-make` depuis le 21/12 |
| 212 | `/blog/acces-agent-ia-identifiants-pme` | billet de blog | `billet` | servie |
| 213 | `/blog/agent-de-code-ci-github-actions` | billet de blog | `billet` | servie |
| 214 | `/blog/agent-ia-24-7-pme` | billet de blog | `billet` | servie |
| 215 | `/blog/agent-ia-entreprise-exemples` | billet de blog | `billet` | servie |
| 216 | `/blog/agent-ia-gratuit` | billet de blog | `billet` | servie |
| 217 | `/blog/agent-ia-toujours-actif-missions-pme` | billet de blog | `billet` | servie |
| 218 | `/blog/agent-ia-vs-automatisation-classique-2026` | billet de blog | `billet` | servie |
| 219 | `/blog/agents-ia-toujours-actifs-pme` | billet de blog | `billet` | servie |
| 220 | `/blog/ai-act-article-50-images-publicitaires` | billet de blog | `billet` | servie |
| 221 | `/blog/ai-act-pme-utilisatrice-ia` | billet de blog | `billet` | servie |
| 222 | `/blog/ai-caiq-questionnaire-ia` | billet de blog | `billet` | servie |
| 223 | `/blog/ai-mode-google-ai-overviews-pme` | billet de blog | `billet` | servie |
| 224 | `/blog/analyser-avis-clients-ia-rgpd` | billet de blog | `billet` | servie |
| 225 | `/blog/apparaitre-dans-chatgpt-pme` | billet de blog | `billet` | servie |
| 226 | `/blog/application-metier-exemples-pme` | billet de blog | `billet` | servie |
| 227 | `/blog/applications-internes-build-vs-buy-pme` | billet de blog | `billet` | servie |
| 228 | `/blog/architecte-ia-role-pme` | billet de blog | `billet` | servie |
| 229 | `/blog/audit-site-internet-pme` | billet de blog | `billet` | servie |
| 230 | `/blog/automatiser-relance-devis-n8n` | billet de blog | `billet` | servie |
| 231 | `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil` | billet de blog | `billet` | servie |
| 232 | `/blog/automatiser-veille-claude-n8n` | billet de blog | `billet` | servie |
| 233 | `/blog/bloquer-entrainement-ia-robots-txt` | billet de blog | `billet` | servie |
| 234 | `/blog/cabler-son-crm-en-10-jours` | billet de blog | `billet` | servie |
| 235 | `/blog/cahier-des-charges-refonte-site` | billet de blog | `billet` | servie |
| 236 | `/blog/chatgpt-dots-regles-personnalisees-approbations` | billet de blog | `billet` | servie |
| 237 | `/blog/chatgpt-pro-ou-business-petite-equipe` | billet de blog | `billet` | servie |
| 238 | `/blog/claude-chatgpt-mistral-offres-equipe` | billet de blog | `billet` | servie |
| 239 | `/blog/claude-code-gitlab-ci` | billet de blog | `billet` | servie |
| 240 | `/blog/claude-code-skills` | billet de blog | `billet` | servie |
| 241 | `/blog/claude-cowork-vs-claude-code` | billet de blog | `billet` | servie |
| 242 | `/blog/claude-cowork-windows` | billet de blog | `billet` | servie |
| 243 | `/blog/claude-duet-france-acces-rgpd` | billet de blog | `billet` | servie |
| 244 | `/blog/claude-duet-ou-claude-cowork` | billet de blog | `billet` | servie |
| 245 | `/blog/claude-max-pme` | billet de blog | `billet` | servie |
| 246 | `/blog/claude-microsoft-copilot-pme` | billet de blog | `billet` | servie |
| 247 | `/blog/claude-pro-vs-team` | billet de blog | `billet` | servie |
| 248 | `/blog/cles-api-automatisation-securite-pme` | billet de blog | `billet` | servie |
| 249 | `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | billet de blog | `billet` | servie |
| 250 | `/blog/cnil-email-professionnel-devine-prospection` | billet de blog | `billet` | servie |
| 251 | `/blog/combien-coute-logiciel-metier-sur-mesure` | billet de blog | `billet` | servie |
| 252 | `/blog/comptes-ia-personnels-depart-salarie` | billet de blog | `billet` | servie |
| 253 | `/blog/connecter-claude-wordpress-shopify-mcp` | billet de blog | `billet` | servie |
| 254 | `/blog/consultation-cse-ia` | billet de blog | `billet` | servie |
| 255 | `/blog/contenu-ia-seo-google-penalise` | billet de blog | `billet` | servie |
| 256 | `/blog/cout-agent-ia-toujours-actif` | billet de blog | `billet` | servie |
| 257 | `/blog/creer-agent-ia-claude` | billet de blog | `billet` | servie |
| 258 | `/blog/dossier-competences-ia-esn` | billet de blog | `billet` | servie |
| 259 | `/blog/dust-vs-agent-sur-mesure` | billet de blog | `billet` | servie |
| 260 | `/blog/etre-cite-par-perplexity` | billet de blog | `billet` | servie |
| 261 | `/blog/expertise-cse-projet-ia` | billet de blog | `billet` | servie |
| 262 | `/blog/facture-electronique-reception-pme` | billet de blog | `billet` | servie |
| 263 | `/blog/faux-avis-ia` | billet de blog | `billet` | servie |
| 264 | `/blog/formation-ia-cpf-qualiopi` | billet de blog | `billet` | servie |
| 265 | `/blog/formation-ia-finance-pme` | billet de blog | `billet` | servie |
| 266 | `/blog/formation-ia-generative-pme` | billet de blog | `billet` | servie |
| 267 | `/blog/formation-ia-marketing-pme` | billet de blog | `billet` | servie |
| 268 | `/blog/formation-ia-rh-pme` | billet de blog | `billet` | servie |
| 269 | `/blog/forward-deployed-engineer` | billet de blog | `billet` | servie |
| 270 | `/blog/fusionner-chatgpt-personnel-business` | billet de blog | `billet` | servie |
| 271 | `/blog/gems-gemini-competences-workspace` | billet de blog | `billet` | servie |
| 272 | `/blog/geo-local-recommande-par-les-ia` | billet de blog | `billet` | servie |
| 273 | `/blog/gpt-actions-personnalisees-mcp` | billet de blog | `billet` | servie |
| 274 | `/blog/ia-agence-communication` | billet de blog | `billet` | servie |
| 275 | `/blog/ia-auto-hebergee-open-webui-pme` | billet de blog | `billet` | servie |
| 276 | `/blog/ia-cabinet-comptable` | billet de blog | `billet` | servie |
| 277 | `/blog/ia-cabinet-conseil` | billet de blog | `billet` | servie |
| 278 | `/blog/ia-editeur-saas` | billet de blog | `billet` | servie |
| 279 | `/blog/ia-entreprise-de-proprete` | billet de blog | `billet` | servie |
| 280 | `/blog/ia-entretiens-annuels-cse-rgpd` | billet de blog | `billet` | servie |
| 281 | `/blog/ia-equipe-commerciale` | billet de blog | `billet` | servie |
| 282 | `/blog/ia-esn` | billet de blog | `billet` | servie |
| 283 | `/blog/ia-organisme-de-formation` | billet de blog | `billet` | servie |
| 284 | `/blog/ia-pme-guide-complet-2026` | billet de blog | `billet` | servie |
| 285 | `/blog/ia-pour-powerpoint-entreprise` | billet de blog | `billet` | servie |
| 286 | `/blog/ia-reponse-appel-offres-pme` | billet de blog | `billet` | servie |
| 287 | `/blog/ia-zendesk-intercom-vs-assistant` | billet de blog | `billet` | servie |
| 288 | `/blog/installer-hermes-agent-premier-agent` | billet de blog | `billet` | servie |
| 289 | `/blog/limova-avis-alternative` | billet de blog | `billet` | servie |
| 290 | `/blog/logiciel-seo-ia-pme` | billet de blog | `billet` | servie |
| 291 | `/blog/make-gestion-erreurs-ia` | billet de blog | `billet` | servie |
| 292 | `/blog/meilleure-ia-pour-coder` | billet de blog | `billet` | servie |
| 293 | `/blog/mods-claude-code-securite-pme` | billet de blog | `billet` | servie |
| 294 | `/blog/n8n-c-est-quoi` | billet de blog | `billet` | servie |
| 295 | `/blog/openclaw-2-0-migration-changements` | billet de blog | `billet` | servie |
| 296 | `/blog/plafond-depense-api-ia` | billet de blog | `billet` | servie |
| 297 | `/blog/poc-ou-mvp-differences-pme` | billet de blog | `billet` | servie |
| 298 | `/blog/questionnaire-securite-ia` | billet de blog | `billet` | servie |
| 299 | `/blog/questionnaire-securite-portail-achat` | billet de blog | `billet` | servie |
| 300 | `/blog/questions-editeur-logiciel-fonction-ia` | billet de blog | `billet` | servie |
| 301 | `/blog/refonte-site-seo-sans-perdre-trafic` | billet de blog | `billet` | servie |
| 302 | `/blog/registre-maitrise-ia-article-4` | billet de blog | `billet` | servie |
| 303 | `/blog/relance-factures-impayees-automatique-pme` | billet de blog | `billet` | servie |
| 304 | `/blog/remplacer-excel-par-une-application` | billet de blog | `billet` | servie |
| 305 | `/blog/risques-claude-pme` | billet de blog | `billet` | servie |
| 306 | `/blog/saisie-automatique-factures-pme` | billet de blog | `billet` | servie |
| 307 | `/blog/securiser-openclaw-checklist` | billet de blog | `billet` | servie |
| 308 | `/blog/seo-geo-etre-cite-par-les-ia-generatives` | billet de blog | `billet` | servie |
| 309 | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | billet de blog | `billet` | servie |
| 310 | `/blog/transcription-reunions-ia-salaries` | billet de blog | `billet` | servie |
| 311 | `/blog/trier-emails-entrant-claude-n8n` | billet de blog | `billet` | servie |
| 312 | `/blog/veille-reglementaire-automatisee-pme` | billet de blog | `billet` | servie |
| 313 | `/blog/workflow-erreur-n8n-ia` | billet de blog | `billet` | servie |
| 314 | `/blog/cepd-interet-legitime-ia-lignes-directrices` | actualité | `actualite` | servie |
| 315 | `/blog/claude-artefacts-applications-bureau` | actualité | `actualite` | servie |
| 316 | `/blog/claude-design-standalone-fermeture-14-decembre-2026` | actualité | `actualite` | servie |
| 317 | `/blog/claude-duet-lancement-21-octobre-2026` | actualité | `actualite` | servie |
| 318 | `/blog/claude-fable-5-2-mythos-5-2` | actualité | `actualite` | servie |
| 319 | `/blog/claude-managed-agents-amazon-bedrock` | actualité | `actualite` | servie |
| 320 | `/blog/claude-meetings-pme` | actualité | `actualite` | servie |
| 321 | `/blog/claude-projets-coordinateur-team` | actualité | `actualite` | servie |
| 322 | `/blog/claude-sheets-whiteboards-data` | actualité | `actualite` | servie |
| 323 | `/blog/claude-ship-pme` | actualité | `actualite` | servie |
| 324 | `/blog/fiche-entreprise-chatgpt-business-hub` | actualité | `actualite` | servie |
| 325 | `/blog/gemini-agent-minis-workspace-pme` | actualité | `actualite` | servie |
| 326 | `/blog/gpt-6-2-astra-sol-pme` | actualité | `actualite` | servie |
| 327 | `/blog/gpt-6-3-astra-pme` | actualité | `actualite` | servie |
| 328 | `/blog/hermes-agent-v0-22-modeles-locaux-connecteurs` | actualité | `actualite` | servie |
| 329 | `/blog/n8n-3-stable-migration` | actualité | `actualite` | servie |
| 330 | `/blog/n8n-self-healing-workflows` | actualité | `actualite` | servie |
| 331 | `/blog/plugin-make-claude` | actualité | `actualite` | servie |
| 332 | `/ressources/outils/charte-ia-entreprise` | outil / lead magnet | `outil-document` | servie |
| 333 | `/ressources/outils/checklist-90-jours-claude` | outil / lead magnet | `outil-document` | servie |
| 334 | `/ressources/outils/grille-audit-site-internet` | outil / lead magnet | `outil-document` | servie |
| 335 | `/ressources/outils/grille-taches-a-automatiser` | outil / lead magnet | `outil-document` | servie |
| 336 | `/ressources/outils/guide-achat-claude-pme` | outil / lead magnet | `outil-document` | servie |
| 337 | `/ressources/outils/kit-conformite-claude-entreprise` | outil / lead magnet | `outil-document` | servie |
| 338 | `/ressources/outils/pack-skills-claude-pme` | outil / lead magnet | `outil-document` | servie |
| 339 | `/ressources/outils/calculateur-roi-ia` | outil / lead magnet | `outil-calculateur` | servie |
| 340 | `/ressources/outils/prix-llm-pme` | outil / lead magnet | `outil-calculateur` | servie |
| 341 | `/ressources/diagnostics/maturite-ia` | diagnostic | `diagnostic` | servie |
| 342 | `/ressources` | hub / index | `hub-ressources` | servie |
| 343 | `/actualites` | hub / index | `index-editorial` | servie |
| 344 | `/blog` | hub / index | `index-editorial` | servie |
| 345 | `/ressources/comparatifs` | hub / index | `index-editorial` | servie |
| 346 | `/ressources/guides` | hub / index | `index-editorial` | servie |
| 347 | `/ressources/outils` | hub / index | `index-editorial` | servie |
| 348 | `/ressources/templates-n8n` | autre (page bespoke) | `ressource-templates-n8n` | servie |
| 349 | `/ressources/exemples-landing-pages` | autre (page bespoke) | `ressource-galerie-lp` | servie |
| 350 | `/agence` | agence / institutionnelle | `agence` | servie |
| 351 | `/agence/methode` | agence / institutionnelle | `agence-fond` | servie |
| 352 | `/manifesto` | agence / institutionnelle | `agence-fond` | servie |
| 353 | `/sources-methodologie` | légale / transparence | `agence-fond` | servie |
| 354 | `/technologies` | agence / institutionnelle | `agence-fond` | servie |
| 355 | `/equipe/simon-beros` | auteur (équipe) | `auteur` | servie |
| 356 | `/cgv` | légale / transparence | `legal` | servie |
| 357 | `/mentions-legales` | légale / transparence | `legal` | servie |
| 358 | `/politique-confidentialite` | légale / transparence | `legal` | servie |
| 359 | `/plan-du-site` | utilitaire (plan du site) | `plan-du-site` | servie, noindex |
| 360 | `/_audit-site-web-intelligent` | fichier non routé (préfixe _) | `hors-refonte` | non routé |
| 361 | `/_expertise-claude` | fichier non routé (préfixe _) | `hors-refonte` | non routé |
| 362 | `/audit-site-web-intelligent` | page audit | `hors-refonte` | 301 vers `/audit-ia-pme` |
| 363 | `/blog/automatisation-processus-metiers-pme` | billet de blog | `hors-refonte` | 301 vers `/services/automatisations` |
| 364 | `/blog/chatbot-rh-pme` | billet de blog | `hors-refonte` | 301 vers `/cas-usages/rh` |
| 365 | `/blog/chatgpt-shopping-e-commerce` | billet de blog | `hors-refonte` | 301 vers `/secteurs/e-commerce` |
| 366 | `/blog/claude-extension-chrome` | billet de blog | `hors-refonte` | 301 vers `/ressources/guides/claude-in-chrome-entreprise` |
| 367 | `/blog/claude-for-manufacturing-pme` | billet de blog | `hors-refonte` | 301 vers `/secteurs/industrie-logistique` |
| 368 | `/blog/claude-max-ou-team-petite-equipe` | billet de blog | `hors-refonte` | 301 vers `/ressources/guides/claude-fonctionnalites-pme` |
| 369 | `/blog/ia-artisan-batiment` | billet de blog | `hors-refonte` | 301 vers `/secteurs/batiment` |
| 370 | `/blog/ia-e-commercant` | billet de blog | `hors-refonte` | 301 vers `/secteurs/e-commerce` |
| 371 | `/blog/ia-pme-industrielle` | billet de blog | `hors-refonte` | 301 vers `/secteurs/industrie-logistique` |
| 372 | `/blog/ia-rh-pme` | billet de blog | `hors-refonte` | 301 vers `/cas-usages/rh` |
| 373 | `/blog/ia-sav-pme` | billet de blog | `hors-refonte` | 301 vers `/cas-usages/support-sav` |
| 374 | `/blog/landing-page-qui-convertit-methode-2026` | billet de blog | `hors-refonte` | 301 vers `/services/landing-pages-tunnels` |
| 375 | `/blog/webflow-vs-wordpress-vs-site-code-ia-2026` | billet de blog | `hors-refonte` | 301 vers `/services/site-web-ia` |
| 376 | `/blog/workflow-ia-exemples-pme` | billet de blog | `hors-refonte` | 301 vers `/services/automatisations` |
| 377 | `/cas-usages/reduire-reporting` | cas d'usage | `hors-refonte` | 301 vers `/cas-usages/centraliser-donnees` |
| 378 | `/cas-usages/reduire-temps-cms` | cas d'usage | `hors-refonte` | 301 vers `/services/site-web-ia` |
| 379 | `/demonstrations/_index` | fichier non routé (préfixe _) | `hors-refonte` | non routé |
| 380 | `/equipe/_index` | fichier non routé (préfixe _) | `hors-refonte` | non routé |
| 381 | `/ressources/comparatifs/site-web-intelligent-vs-wordpress` | comparatif | `hors-refonte` | 301 vers `/services/site-web-ia` |
| 382 | `/ressources/diagnostics/_index` | fichier non routé (préfixe _) | `hors-refonte` | non routé |
| 383 | `/ressources/diagnostics/claude-pme` | diagnostic | `hors-refonte` | 301 vers `/ressources/guides/claude-pme` |
| 384 | `/ressources/diagnostics/referent-ia` | diagnostic | `hors-refonte` | 301 vers `/ressources/diagnostics/maturite-ia` |
| 385 | `/ressources/diagnostics/site-web-intelligent` | diagnostic | `hors-refonte` | 301 vers `/ressources/diagnostics/maturite-ia` |
| 386 | `/ressources/guides/ai-act-pme-calendrier` | guide | `hors-refonte` | 301 vers `/blog/ai-act-pme-utilisatrice-ia` |
| 387 | `/ressources/guides/claude-finance-pme` | guide | `hors-refonte` | 301 vers `/cas-usages/finance-comptabilite` |
| 388 | `/ressources/guides/claude-tpe` | guide | `hors-refonte` | 301 vers `/ressources/guides/claude-pme` |
| 389 | `/ressources/guides/combien-coute-un-agent-ia-pme` | guide | `hors-refonte` | 301 vers `/ressources/guides/cout-projet-ia-pme` |
| 390 | `/ressources/guides/deepseek` | guide | `hors-refonte` | 301 vers `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` |
| 391 | `/ressources/guides/grok` | guide | `hors-refonte` | 301 vers `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` |
| 392 | `/ressources/outils/score-maturite-ia` | outil / lead magnet | `hors-refonte` | 301 vers `/ressources/diagnostics/maturite-ia` |
| 393 | `/services/branding` | service pilier (avec sous-services) | `hors-refonte` | 301 vers `/services/site-web-ia` |
| 394 | `/services/charte-graphique-brand-book` | sous-service | `hors-refonte` | 301 vers `/services/site-web-ia` |
| 395 | `/services/identite-de-marque` | sous-service | `hors-refonte` | 301 vers `/services/site-web-ia` |
| 396 | `/services/integration-crm` | sous-service | `hors-refonte` | 301 vers `/services/crm-scoring-routing` |
| 397 | `/services/naming-et-positionnement` | sous-service | `hors-refonte` | 301 vers `/services/site-web-ia` |
| 398 | `/services/refonte-de-marque` | sous-service | `hors-refonte` | 301 vers `/services/site-web-ia` |
| 399 | `/services/relance-devis` | sous-service | `hors-refonte` | 301 vers `/services/sequences-de-suivi` |
| 400 | `/services/template-service-ref` | service autonome (sans sous-service) | `hors-refonte` | 301 vers `/services` |

<!-- annexe-a:fin -->

## Annexe B. Contrôles

Contrôle 1 : l'annexe A de ce fichier, lue telle quelle, contient 400 routes distinctes et son ensemble est égal à celui de 30-§4. Contrôle 2 : aucun tiret cadratin (U+2014) dans le fichier. Contrôle 3 : les comptes de la section 1 se réconcilient avec 30-§2 (l.51 : « dont `non` parce que non servies (fantômes + 301) : 44 »), soit 38 routes en 301 et 6 fichiers non routés dans l'annexe A. Commandes, à lancer depuis la racine du worktree :

```
F=docs/state/35-modeles-prototypes.md
A=$(sed -n '/annexe-a:debut/,/annexe-a:fin/p' $F | grep -oE '^\| [0-9]+ \| `/[^`]*`' | sed -E 's/^\| [0-9]+ \| `(.*)`$/\1/' | sort)
R=$(sed -n '/^## 4\. Pages/,/^## 5\. Constats/p' docs/state/30-registre-excellence.md | grep -oE '^\| `/[^`]*`' | sed -E 's/^\| `(.*)`$/\1/' | sort)
echo "annexe : $(printf '%s\n' "$A" | wc -l | tr -d ' ') lignes, $(printf '%s\n' "$A" | sort -u | wc -l | tr -d ' ') routes distinctes"
echo "registre : $(printf '%s\n' "$R" | wc -l | tr -d ' ') routes"
diff <(printf '%s\n' "$A") <(printf '%s\n' "$R") > /dev/null && echo "ensembles égaux" || echo "ENSEMBLES DIFFERENTS"
echo "tirets cadratins : $(grep -c $'\xe2\x80\x94' $F)"
S=$(sed -n '/annexe-a:debut/,/annexe-a:fin/p' $F)
N1=$(printf '%s\n' "$S" | grep -c '| 301 vers'); N2=$(printf '%s\n' "$S" | grep -c '| non routé')
echo "301 : $N1, non routés : $N2, somme : $((N1+N2)) (registre 30-§2 : 44)"
```

Sortie :

```
annexe : 400 lignes, 400 routes distinctes
registre : 400 routes
ensembles égaux
tirets cadratins : 0
301 : 38, non routés : 6, somme : 44 (registre 30-§2 : 44)
```

Sortie relevée le 12/12/2026 en lançant la commande extraite de ce fichier (`ctl.sh`, code de sortie 0). L'annexe A est lue dans ce fichier, pas régénérée.
