# Registre d'excellence : inventaire de départ (étape 1 du goal)

**La section 4 dit l'état du site au soir du 25/12/2026** : 431 routes connues, 281 pages servies, 269 indexables, 150 routes redirigées ou non servies. Elle suit `src/data/depublished.ts`, `docs/seo/keywords.json` et le contenu. Rien ne s'y juge avant le bilan, le 22/02/2027 au plus tôt (`32-strategie.md`, 6.1). Les sections 1 à 3 et 5 restent l'inventaire du 11/12/2026 ; toutes les pages servies sont au nouveau design depuis le 25/12 (PR #397).

Date : 11/12/2026. Source du goal : `docs/state/29-goal-excellence-pages.md`. Ce registre est l'inventaire de départ ; il ne porte aucun jugement de qualité (le juge de la section 3 du goal le fera). Toutes les valeurs sont mesurées par le script de l'annexe A, sauf quatre lignes de la section 4, écrites ou corrigées à la main le 11/12 après lecture du sitemap du build de `main`, et les comptes qu'elles changent (sections 2 et 3, en-tête de 4.10, introduction de la section 4, phrases de 5.2 et 5.8, commande B8 ; détail en section 6) ; une valeur introuvable est écrite « inconnu » avec sa raison.

## 1. Sources lues et méthode

| Source | Usage | Limite |
| --- | --- | --- |
| `src/lib/site-pages.generated.ts` | 377 routes au 11/12, fichier source, sections des pages composables | Ce n'est pas le sitemap servi. Quatre défauts mesurés, corrigés ici (section 1.1). |
| `src/lib/section-usage.generated.ts` | usage réel des types de section | Contient des chemins qui n'existent plus (section 5.5). |
| `src/content/**/*.json`, `src/pages/**` | titres, `seo.noindex`, ordre des `sections`, type du billet de blog | `body_sections` des billets : une seule section `editorial-prose`, sans ordre à mesurer. |
| `src/lib/templates/*.ts`, `packages/ds-kernel/src/templates/` | modèles templates-as-data (séquences de slots) | Les conditions `when` des slots ne sont pas évaluées : nombre de sections inconnu pour les pages rendues par modèle. |
| `src/data/page-recipes.json` et `scripts/check-page-gabarit.mjs` | gabarits G1 à G11, hors-gabarit (HG) | Le motif de route fait foi, pas le contenu. |
| `docs/seo/keywords.json` | requête cible par URL (champ `target`) | 437 lignes, une seule cible par requête ; volumes Semrush d'octobre 2026. |
| `docs/seo/data/2026-W50/gsc-index.json` | liste des URL du sitemap servi en production le 11/12/2026 à 06:53 UTC (335 URL) et état d'indexation Google | C'est la production, pas le HEAD du worktree : 4 URL apparues en première vue ce jour-là ne sont pas encore dans la liste (`changes.firstSeen`). |
| `docs/seo/data/2026-W50/gsc-performance.json` | positions GSC sur 28 jours (2026-11-11 au 2026-12-08), par page et par couple (page, requête) | Les requêtes anonymisées par Google manquent ; `byPageQuery` compte 1443 lignes, sous le plafond de 25 000 lignes du collecteur (`scripts/seo-routine/gsc-performance.mjs:13`), donc non tronqué. |
| `src/data/depublished.ts`, `astro.config.mjs` (`redirects`), `src/data/sitemap-noindex-exclude.ts` | redirections 301, pages exclues du sitemap | Seules les sources exactes sont lues, pas les motifs à joker. |

Le pack Drive du goal (P01 à P11, annexes, R1, R2) n'est pas relu ici : hors du brief de cette étape. Un `dist/` du dépôt principal existe mais date du 11/11/2026 (277 URL) : il n'est pas utilisé.

### 1.1 Corrections apportées à `site-pages.generated.ts`

La clé de chaque ligne est la route réellement servie. Le sitemap servi (GSC) a servi d'arbitre.

1. **30 sous-services imbriqués au 11/12** : le générateur compose la route avec le chemin du fichier (`/services/agents-ia/agent-support-client`), alors que Astro utilise le champ `slug` comme identifiant et sert `/services/agent-support-client` (les 26 routes plates concernées présentes dans le sitemap GSC). Le commentaire du générateur (`scripts/gen-site-pages.mjs:20-27`, fichier supprimé par la PR #384 le 12/12 ; ligne citée telle qu'au 11/12) décrit l'inverse.
2. **6 routes fantômes** : fichiers `src/pages/**/_*.astro` (préfixe `_` ignoré par Astro), absents du sitemap : `/_audit-site-web-intelligent`, `/_expertise-claude`, `/demonstrations/_index`, `/equipe/_index`, `/ressources/diagnostics/_index`, `/secteurs/_index`.
3. **17 routes absentes de site-pages** ajoutées depuis `src/content/` (dont 4 non servies, 301) : `/formations`, `/formations/agents-ia`, `/formations/automatisation`, `/formations/chatgpt`, `/formations/claude`, `/formations/claude-code`, `/formations/ia-entreprise`, `/formations/ia-hotellerie-restauration`, `/formations/make`, `/formations/n8n`, `/ressources/outils/score-maturite-ia`, `/services/integration-crm`, `/services/landing-page-google-ads`, `/services/maintenance-growth`, `/services/publicite-en-ligne`, `/services/relance-devis`, `/services/template-service-ref`.
4. **Routes redirigées en 301** listées comme des pages : 38 lignes (sources : `src/data/depublished.ts` et `astro.config.mjs`, ligne citée dans chaque cellule). Elles gardent leur ligne avec la raison.

### 1.2 Méthode de comptage

- **Type de page** : règle de `classify()` dans l'annexe A, à partir de la collection et de l'imbrication du fichier (pilier = fichier de premier niveau qui a un dossier d'enfants ; sous-service = fichier imbriqué ; billet ou actualité selon le champ `type` du JSON). Gabarit : `matchGabarits` de `scripts/check-page-gabarit.mjs`.
- **Indexable** : `oui` = l'URL est dans le sitemap servi (l'intégration `sitemapHygiene` retire noindex, redirections et canonical divergents). `non` = raison trouvée hors sitemap (noindex de la source, redirection, filtre `/lp/` ou `/bienvenue/`, fichier non routé), raison citée. `inconnu` = hors sitemap sans raison trouvée ; ne pas lire « hors sitemap » comme « noindex » (la règle P4 de `sitemap-hygiene.mjs` sort du sitemap des actualités qui restent indexables).
- **Top 10 GSC** : au moins un couple (page, requête) de `last28.byPageQuery` avec position ≤ 10 et au moins 10 impressions (seuil de `docs/seo/ROUTINE.md`). La position moyenne de la page est donnée à part : elle mélange toutes ses requêtes.
- **Requête cible** : `target` de `keywords.json`, joint sur la route servie ; la requête affichée est la plus prioritaire (priorité 1 d'abord, puis volume), `+N` = autres requêtes de la page, `n.m.` = volume non mesuré.
- **Nombre de sections** : pages composables = longueur du tableau `sections` du JSON (la route y ajoute sources, tunnel et appel rapide : JSON différent du HTML) ; pages rendues par modèle ou bespoke = `inconnu` avec la raison.
- **Ordre atypique** : pour chaque type de page de 5 pages composables servies ou plus, suite de référence = types de section présents dans au moins 50 % des pages du type, triés par position relative moyenne. Score d'une page = LCS(types de la page dans l'ordre de première occurrence, suite de référence) / longueur de la suite de référence. Atypique si score < 0,5. Un seuil et une formule, aucun jugement : le juge décide de ce que l'écart signifie.
- **Colonne « Google »** : `coverageState` de la dernière inspection (11/12) ; un état « noindex » ou « redirection » est celui du dernier crawl de Google, pas l'état courant du build.
- **Source** : `c:` = `src/content/`, `p:` = `src/pages/`.

## 2. Chiffres clés

| Mesure | Valeur |
| --- | --- |
| Routes dans `site-pages.generated.ts` | 377 |
| Lignes du registre (routes corrigées, fantômes et redirigées comprises) | 396 au 11/12 (394 produites par l'annexe A, 2 ajoutées à la main, section 6) ; 431 au 25/12/2026 (37 lignes ajoutées à la main, section 6) |
| Types de page (lignes du tableau 3, fantômes exclus) | 27 |
| URL du sitemap servi (production, 11/12, 06:53 UTC) | 335 (0 absentes du registre) |
| URL du sitemap du build de `main` e806be08 (11/12, commande B8) | 339 (0 absentes des lignes `oui` du registre ; les 335 de la production, plus 4 pages publiées le 11/12) |
| Pages indexables : `oui` / `non` / `inconnu` | 339 / 57 / 0 (annexe A : 335 / 57 / 2 ; les 2 `inconnu` et les 2 guides ajoutés sont dans le sitemap du build, section 6) |
| Dont `non` parce que non servies (fantômes + 301) | 44 au 11/12 ; 150 au 25/12/2026 au soir, après les deux lots de fusions (`32-strategie.md`, 6.0) |
| Pages en top 10 GSC (définition ci-dessus) | 20 (19 indexables) ; 108 pages ont une position moyenne ≤ 10 |
| Pages indexables sans requête cible | 124 sur 335 (liste de production, B4) ; 126 sur 339 (sitemap du build, B8) |
| Requêtes de `keywords.json` ciblant plusieurs pages | 0 (exact) ; 3 groupes après normalisation ; 4 requêtes à cannibalisation observée dans GSC |
| Types de section du catalogue / jamais utilisés (deux instruments) | 225 / 88 |
| Pages à ordre de sections atypique | 6 |

## 3. Types de page (modèles)

Colonnes : **Modèle t-a-d** = modèle templates-as-data (`defineTemplate`) réellement appelé par la route ; **Gabarit** = recette `src/data/page-recipes.json` rattachée par `matchGabarits` ; **Funnel** et **CTA** : l'étape est une proposition à valider à l'étape 2 du goal, le CTA est celui observé dans les sources.

| Type | Pages (dont indexables) | Source | Modèle t-a-d | Gabarit | Ordre de sections le plus fréquent (début) | Funnel (proposé) | CTA principal observé | État |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| accueil | 1 (1) | p:index.astro (bespoke) | non | HG | inconnu (page bespoke, sections non introspectées) | découverte | inconnu (page bespoke, boutons non extraits) | à juger |
| service pilier (avec sous-services) | 12 (11) | c:services (fichier de 1er niveau avec dossier) | non | G1 | hero-split-media > proof-bar > definition-extract > editorial-prose > comparison-duo > deliverables-grid > decision-list … | considération | JSON de 12 pages sur 12 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (12) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (12) | à juger |
| sous-service | 33 (27) | c:services (fichier imbriqué) | non | G1 | hero-masthead-card > proof-bar > definition-extract > editorial-prose > comparison-duo > deliverables-grid > decision-list … | considération | JSON de 33 pages sur 33 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (33) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (33) | à juger |
| service autonome (sans sous-service) | 15 (14) | c:services (fichier de 1er niveau) | non | G1 | hero-split-media > proof-bar > definition-extract > direct-answer > editorial-prose > deliverables-grid > process-steps … | considération | JSON de 15 pages sur 15 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (15) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (15) | à juger |
| secteur | 15 (14) | c:secteurs | oui : sectorTemplate (src/lib/templates/sector.ts, resolveTemplate dans secteurs/[...slug].astro) | G10 | modèle : hero > pains > workflows > method > market > cases > offer … | considération | modèle : footer-cta-band, bouton « ctaPrimary_fr » vers /contact?offer=audit-ia-pme&intent=audit (sector.ts, section `cta`) | à juger |
| implantation | 10 (10) | c:implantations | non | G11 | hero-split-media > direct-answer > tech-when-dual > editorial-prose > cta-final > related-cards-band > faq-accordion … | considération | JSON de 10 pages sur 10 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (10) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (10) | à juger |
| cas client | 13 (13) | c:cases via p:cas-clients/[...slug].astro | oui : caseStudyTemplate (src/lib/templates/case-study.ts, resolveTemplate dans cas-clients/[...slug].astro) | G4 | modèle : masthead > hero > provenance > author-byline > context > problems-grid > method-timeline … | considération (preuve) | modèle : footer-cta-band, « Réserver mon audit gratuit » vers /contact?offer=audit-ia-pme&intent=audit + bouton vers /audit-ia-pme (case-study.ts, section `footer-cta`) | à juger |
| cas d'usage | 8 (6) | c:cas-usages | non | HG | hero-split-media > direct-answer > editorial-table-block > editorial-prose > process-steps > comparison-duo > tech-when-dual … | considération | JSON de 8 pages sur 8 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (8) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (8) | à juger |
| démonstration | 3 (0) | c:demonstrations | non | HG | n < 5 pages composables (3), pas de suite de référence | considération | JSON de 3 pages sur 3 : 1er cta_primary du hero vers /contact?offer=avant-apres&intent=demonstration (1); /contact?offer=integration-claude&intent=demonstration (1) · dernier bloc CTA vers /contact?offer=avant-apres&intent=demonstration (1); /contact?offer=integration-claude&intent=demonstration (1) | à juger |
| guide | 68 (62) | c:guides via p:ressources/guides/[...slug].astro | non | G7 | hero-split-media > author-byline > direct-answer > editorial-prose > editorial-table-block > tech-when-dual > process-steps … | découverte puis considération | JSON de 66 pages sur 66 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (60); /audit-ia-pme (3) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (62); /audit-ia-pme (3) | à juger |
| comparatif | 17 (16) | c:comparatifs | non | G8 | hero-split-media > direct-answer > editorial-table-block > editorial-prose > editorial-callout > decision-list > related-cards-band … | considération | JSON de 17 pages sur 17 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (17) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (16); /contact?offer=formation-formations&intent=formation (1) | à juger |
| outil / lead magnet | 11 (10) | c:outils + 9 p:ressources/outils/*.astro | partiel : EssayTemplate (composant) pour [...slug].astro, 9 pages .astro dédiées ; pas de defineTemplate | G5 | inconnu (page bespoke, sections non introspectées) | découverte (lead magnet) | inconnu (page bespoke, boutons non extraits) | à juger |
| diagnostic | 4 (1) | c:diagnostics | non | HG | n < 5 pages composables (4), pas de suite de référence | considération | JSON de 4 pages sur 4 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (3) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (4) | à juger |
| billet de blog | 115 (101) | c:blog (132 JSON) via p:blog/[...slug].astro | oui : essayTemplate (src/lib/templates/essay.ts, via buildEssayProps dans blog/[...slug].astro) | G6 | modèle : hero > body > lead > related-cluster > footer > faq > cta … | découverte | modèle : cta-band final vers /contact?offer=audit-ia-pme&intent=audit (essay.ts, section `cta`) ; lead magnet en milieu selon `lead_magnet` et `cta_intent` | à juger |
| actualité | 17 (17) | c:blog (champ type = actualite) | oui : essayTemplate (idem billet) | G6 | modèle : hero > body > lead > related-cluster > footer > faq > cta … | découverte | idem billet de blog | à juger |
| landing page (LP) | 7 (0) | c:lp via p:lp/[...slug].astro | oui : landingTemplate (src/lib/templates/landing.ts, resolveTemplate dans lp/[...slug].astro) | G3 | modèle : hero > logos > douleurs > cout > inverse > offres > methode … | décision | emplacement `formulaire` obligatoire (contact-form, cta-form-inline, cta-final ou footer-cta-band) selon le JSON | à juger |
| tarifs | 2 (2) | p:tarifs.astro, p:tarifs/marketing-digital.astro | non | HG | inconnu (page bespoke, sections non introspectées) | décision | inconnu (page bespoke, boutons non extraits) | à juger |
| contact | 1 (1) | p:contact.astro | non | HG | inconnu (page bespoke, sections non introspectées) | décision | inconnu (page bespoke, boutons non extraits) | à juger |
| page audit | 3 (2) | c:audits (routes à la racine) | non | HG (2), aucun (1) | n < 5 pages composables (3), pas de suite de référence | décision | JSON de 3 pages sur 3 : 1er cta_primary du hero vers /contact?offer=audit-ia-pme&intent=audit (2) · dernier bloc CTA vers /contact?offer=audit-ia-pme&intent=audit (3) | à juger |
| formation | 9 (9) | c:formations | non | HG | hero-split-media > direct-answer > decision-list > editorial-table-block > editorial-timeline > editorial-prose > editorial-callout … | considération | JSON de 9 pages sur 9 : 1er cta_primary du hero vers /contact?offer=formation-agents-ia&intent=formation (1); /contact?offer=formation-automatisation&intent=formation (1) · dernier bloc CTA vers /contact?offer=formation-agents-ia&intent=formation (1); /contact?offer=formation-automatisation&intent=formation (1) | à juger |
| agence / institutionnelle | 4 (4) | p:agence/*.astro, manifesto, technologies | non | HG | inconnu (page bespoke, sections non introspectées) | considération | inconnu (page bespoke, boutons non extraits) | à juger |
| auteur (équipe) | 1 (1) | c:authors via p:equipe/[...slug].astro | non | HG | inconnu (page bespoke, sections non introspectées) | considération (confiance) | inconnu (page bespoke, boutons non extraits) | à juger |
| légale / transparence | 4 (4) | p:*.astro + c:legal | non | HG | inconnu (page bespoke, sections non introspectées) | hors funnel | inconnu (page bespoke, boutons non extraits) | à juger |
| hub / index | 11 (11) | p: hubs `index.astro` et `_index.astro` (bespoke) | non | HG (6), G9 (5) | n < 5 pages composables (1), pas de suite de référence | découverte | JSON de 1 pages sur 11 : 1er cta_primary du hero vers /contact?offer=formation-formations&intent=formation (1) · dernier bloc CTA vers /contact?offer=formation-formations&intent=formation (1) | à juger |
| remerciement (post-conversion) | 3 (0) | p:bienvenue/*.astro + c:legal | non | HG | inconnu (page bespoke, sections non introspectées) | service après | inconnu (page bespoke, boutons non extraits) | à juger |
| utilitaire (plan du site) | 1 (0) | p:plan-du-site.astro | non | HG | inconnu (page bespoke, sections non introspectées) | hors funnel | inconnu (page bespoke, boutons non extraits) | à juger |
| autre (page bespoke) | 2 (2) | p:ressources/*.astro | non | aucun | inconnu (page bespoke, sections non introspectées) | à décider | inconnu (page bespoke, boutons non extraits) | à juger |
| fichier non routé (préfixe _) | 6 (0) | p:**/_*.astro | non | HG (3), aucun (2), G10 (1) | inconnu (page bespoke, sections non introspectées) | sans objet (non servie) | inconnu (page bespoke, boutons non extraits) | à juger |

### 3.1 Ordres de section par type (détail)

**Types rendus par un modèle** (séquence fixe lue dans `src/lib/templates/`, `~` = slot conditionnel) :

- **secteur** (14 slots) : hero [hero-sector] > pains [pain-severity-list] > ~workflows [feature-zigzag] > ~method [method-timeline] > ~market [metric-callout-band] > cases > ~offer > ~diagnostic [diagnostic-stages] > stack [tech-stack-band] > prose [editorial-prose] > ~faq [faq-accordion] > mesh > cta [footer-cta-band] > trust [trust-badges-band]
- **cas client** (20 slots) : masthead [masthead-bar] > hero [hero-case-study] > provenance [provenance-chip] > ~author-byline [slot:author-byline] > context [problem-statement, editorial-prose] > ~problems-grid [problems-grid] > ~method-timeline [method-timeline] > ~deliverables-grid [deliverables-grid] > ~body-prose [editorial-prose] > ~site-showcase [site-showcase] > ~metric-shift [metric-shift] > ~metric-shift-cta > ~stat-block [stat-block] > proof [problem-statement, pull-quote-block] > tech-stack-band [tech-stack-band] > ~faq [faq-accordion] > ~author-card [slot:author-card] > ~related-cards-band [related-cards-band] > footer-cta [footer-cta-band] > related-links
- **billet de blog** (7 slots) : hero [hero-essay] > body [slot:essay-body] > ~lead > ~related-cluster [slot:essay-cluster] > footer [slot:essay-footer] > ~faq [faq-accordion] > cta [cta-band]
- **landing page (LP)** (13 slots) : hero [hero-landing, hero-conversion-funnel, hero-form-inline, hero-split-media, hero-centered] > logos [logo-wall, logo-marquee, proof-bar, trust-badges-band] > douleurs [pain-points, pain-severity-list, problems-grid] > cout [cost-already-paid, roi-band] > inverse [icon-trio, feature-grid, comparison-duo, objection-handler] > offres [pricing-cards] > methode [method-timeline, method-stepline, process-steps] > maintenance [pricing-cards] > cas [case-split, case-card-grid, case-spotlight] > comparatif [comparison-table, versus-competitors, feature-comparison-grid] > faq [faq-accordion] > engagements [commitments-grid, guarantee-block] > formulaire [contact-form, cta-form-inline, cta-final, footer-cta-band]
- **actualité** : même modèle que le billet de blog.

**Types composables** (pages servies seulement ; suite de référence = types présents dans au moins 50 % des pages ; « séquences » = nombre de suites distinctes ; « exacte » = pages partageant la suite la plus fréquente ; « LCS recette » = score moyen face à la recette de `page-recipes.json`) :

- **service pilier (avec sous-services)** (11 pages, 11 séquences, exacte la plus fréquente : 1 page(s) ; LCS recette `service-g1` : 0,49 en moyenne) : hero-split-media > proof-bar > definition-extract > editorial-prose > comparison-duo > deliverables-grid > decision-list > case-card-grid > pricing-cards > eeat-panel > cta-final > faq-accordion > footer-cta-band
- **sous-service** (27 pages, 23 séquences, exacte la plus fréquente : 2 page(s) ; LCS recette `service-g1` : 0,45 en moyenne) : hero-masthead-card > proof-bar > definition-extract > editorial-prose > comparison-duo > deliverables-grid > decision-list > case-card-grid > pricing-cards > eeat-panel > faq-accordion > footer-cta-band
- **service autonome (sans sous-service)** (14 pages, 13 séquences, exacte la plus fréquente : 2 page(s) ; LCS recette `service-g1` : 0,50 en moyenne) : hero-split-media > proof-bar > definition-extract > direct-answer > editorial-prose > deliverables-grid > process-steps > case-card-grid > pricing-cards > eeat-panel > related-cards-band > faq-accordion > footer-cta-band
- **implantation** (10 pages, 3 séquences, exacte la plus fréquente : 8 page(s) ; LCS recette `g11-implantation` : 0,38 en moyenne) : hero-split-media > direct-answer > tech-when-dual > editorial-prose > cta-final > related-cards-band > faq-accordion > footer-cta-band
- **cas d'usage** (6 pages, 4 séquences, exacte la plus fréquente : 3 page(s)) : hero-split-media > direct-answer > editorial-table-block > editorial-prose > process-steps > comparison-duo > tech-when-dual > branded-callout > author-byline > market-cases > cta-final > related-cards-band > faq-accordion > footer-cta-band
- **guide** (60 pages, 60 séquences, exacte la plus fréquente : 1 page(s) ; LCS recette `g7-guide-pilier` : 0,31 en moyenne) : hero-split-media > author-byline > direct-answer > editorial-prose > editorial-table-block > tech-when-dual > process-steps > lead-capture-band > related-cards-band > faq-accordion > footer-cta-band
- **comparatif** (16 pages, 16 séquences, exacte la plus fréquente : 1 page(s) ; LCS recette `g8-comparatif` : 0,38 en moyenne) : hero-split-media > direct-answer > editorial-table-block > editorial-prose > editorial-callout > decision-list > related-cards-band > faq-accordion > footer-cta-band
- **landing page (LP)** (7 pages, 7 séquences, exacte la plus fréquente : 1 page(s) ; LCS recette `g3-landing` : 0,33 en moyenne) : hero-centered > proof-bar > comparison-duo > feature-grid > system-flow > method-stepline > deliverables-grid > case-card-grid > pricing-cards > faq-accordion > footer-cta-band
- **formation** (9 pages, 7 séquences, exacte la plus fréquente : 2 page(s)) : hero-split-media > direct-answer > decision-list > editorial-table-block > editorial-timeline > editorial-prose > editorial-callout > cta-final > related-cards-band > faq-accordion > footer-cta-band

Types composables de moins de 5 pages (pas de suite de référence ; suites distinctes, avec le nombre de pages) :

- **démonstration** (1 page(s)) : hero-split-media > direct-answer > feature-zigzag > process-steps > decision-list > related-cards-band > faq-accordion > footer-cta-band
- **diagnostic** (1 page(s)) : direct-answer > diagnostic-stages > feature-zigzag > faq-accordion > footer-cta-band
- **page audit** (1 page(s)) : editorial-prose > case-card-grid > eeat-panel > faq-accordion > footer-cta-band
- **page audit** (1 page(s)) : hero-split-media > direct-answer > editorial-timeline > editorial-prose > deliverables-grid > editorial-callout > related-cards-band > faq-accordion > footer-cta-band
- **hub / index** (1 page(s)) : hero-split-media > related-links > service-catalog-list > editorial-prose > process-steps > faq-accordion > footer-cta-band

## 4. Pages

431 lignes, une par route, triées par type puis par route. Colonnes : **Indexable** = `oui`, ou la raison du non (une page fondue nomme celle qui la reprend) ; **Google** = état d'indexation du 23/12/2026, avant les fusions et les textes neufs (`docs/seo/data/2026-W52/gsc-index.json` ; « hors liste » = URL absente du sitemap inspecté) ; **Requête cible** = la requête principale de la page dans `docs/seo/keywords.json`, son volume, puis le nombre des autres ; **Top 10 GSC** = relevé du 11/12 ; **Sections** = longueur du tableau JSON ; **État** : `à juger` pour toutes ; les mentions ajoutées sont des faits (non servie, ordre atypique, top 10, texte réécrit ou complété le 25/12/2026, title et H1 qui attendent). Le rôle (conversion, notoriété, ou « - » hors funnel) suit la règle de `32-strategie.md`, section 0 ; c'est une décision, pas une mesure.

### 4.1 accueil (1)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | p:index.astro | oui | indexée | « agence ia » (1199) +9 | oui (« claude ia » p. 7,3, 36 impr.) · moy. 4,7 | inconnu (bespoke) | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |

### 4.2 service pilier (avec sous-services) (12)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/services/agents-ia` | c:services/agents-ia.json | oui | indexée | « agent ia entreprise » (110) +6 | oui (« quels éditeurs proposent des agents ia pour rédiger et valider des communications client réglementées avec supervision humaine ? » p. 5,5, 11 impr.) · moy. 53,6 | 21 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |
| `/services/applications-internes` | c:services/applications-internes.json | oui | indexée | « logiciel sur mesure » (845) +19 | non · moy. 53,1 (174 impr.) | 11 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/automatisations` | c:services/automatisations.json | non (non servie : 301 vers /services/systemes-operationnels-ia) | détectée non indexée | aucune | non · aucune impression (28 j) | 17 | à juger · écartable (non servie) · rôle : - |
| `/services/branding` | c:services/branding.json | non (non servie : 301 vers /services/site-web-ia) | hors liste | aucune | non · aucune impression (28 j) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/crm-scoring-routing` | c:services/crm-scoring-routing.json | oui | indexée | « intégrateur crm » (400) +7 | non · moy. 17,5 (4 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/donnees-reporting` | c:services/donnees-reporting.json | oui | indexée | « reporting financier » (700) +5 | non · moy. 47,8 (8 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/integration-claude` | c:services/integration-claude.json | oui | indexée | « claude entreprise » (424) +4 | non · moy. 21,9 (95 impr.) | 19 | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |
| `/services/landing-pages-tunnels` | c:services/landing-pages-tunnels.json | oui | indexée | « création landing page » (150) +5 | non · moy. 6,6 (5 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/prospection-automatisee` | c:services/prospection-automatisee.json | oui | indexée | « agence de prospection b2b » (1000) +12 | non · moy. 20,3 (12 impr.) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/seo-geo-contenu` | c:services/seo-geo-contenu.json | oui | indexée | « agence seo pme » (90) +12 | non · moy. 34,9 (840 impr.) | 11 | à juger · ordre atypique · rôle : conversion |
| `/services/sequences-de-suivi` | c:services/sequences-de-suivi.json | oui | explorée non indexée | « relance automatique devis » (n.m.) +1 | non · aucune impression (28 j) | 12 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/site-web-ia` | c:services/site-web-ia.json | oui | indexée | « création site internet pme » (140) +5 | non · moy. 19,4 (16 impr.) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |

### 4.3 sous-service (38)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/services/agent-qualification-leads` | c:services/agents-ia/agent-qualification-leads.json | oui | indexée | « agent ia qualification leads » (30) | non · moy. 9,0 (1 impr.) | 13 | à juger · rôle : conversion |
| `/services/agent-support-client` | c:services/agents-ia/agent-support-client.json | oui | indexée | « chatbot service client » (150) +18 | non · moy. 50,0 (322 impr.) | 11 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/agent-traitement-documents` | c:services/agents-ia/agent-traitement-documents.json | oui | détectée non indexée | « automatisation des documents » (150) +1 | non · aucune impression (28 j) | 12 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/agents-ia-open-source` | c:services/agents-ia/agents-ia-open-source.json | oui | indexée | « agent ia open source » (90) +3 | non · moy. 35,2 (19 impr.) | 16 | à juger · rôle : conversion |
| `/services/application-mobile` | c:services/applications-internes/application-mobile.json | oui | hors liste | « développement application mobile » (996) +8 | non · aucune impression (28 j) | 11 | à juger · rôle : conversion |
| `/services/audit-seo-technique` | c:services/seo-geo-contenu/audit-seo-technique.json | oui | indexée | « agence audit seo » (1000) +11 | non · aucune impression (28 j) | 14 | à juger · rôle : conversion |
| `/services/automatisation-n8n` | c:services/automatisations/automatisation-n8n.json | oui | indexée | « agence n8n » (98) +4 | non · moy. 34,7 (292 impr.) | 11 | à juger · ordre atypique · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/automatisation-reseaux-sociaux` | c:services/prospection-automatisee/automatisation-reseaux-sociaux.json | non (non servie : 301 vers /services/ia-marketing) | indexée | aucune | non · moy. 10,0 (1 impr.) | 15 | à juger · écartable (non servie) · rôle : - |
| `/services/back-office-sur-mesure` | c:services/applications-internes/back-office-sur-mesure.json | non (non servie : 301 vers /services/applications-internes) | indexée | aucune | non · moy. 21,0 (1 impr.) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/centralisation-donnees` | c:services/donnees-reporting/centralisation-donnees.json | non (non servie : 301 vers /services/donnees-reporting) | détectée non indexée | aucune | non · aucune impression (28 j) | 15 | à juger · écartable (non servie) · rôle : - |
| `/services/charte-graphique-brand-book` | c:services/branding/charte-graphique-brand-book.json | non (non servie : 301 vers /services/site-web-ia) | hors liste | aucune | non · aucune impression (28 j) | 12 | à juger · écartable (non servie) · rôle : - |
| `/services/cold-email-b2b` | c:services/prospection-automatisee/cold-email-b2b.json | non (non servie : 301 vers /services/prospection-automatisee) | indexée | aucune | non · moy. 7,5 (6 impr.) | 15 | à juger · écartable (non servie) · rôle : - |
| `/services/identite-de-marque` | c:services/branding/identite-de-marque.json | non (non servie : 301 vers /services/site-web-ia) | hors liste | aucune | non · aucune impression (28 j) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/integration-chatgpt-openai` | c:services/integration-claude/integration-chatgpt-openai.json | oui | détectée non indexée | « agence chatgpt » (90) +1 | non · aucune impression (28 j) | 13 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/integration-crm` | c:services/crm-scoring-routing/integration-crm.json | non (non servie : 301 vers /services/crm-scoring-routing) | hors liste | aucune | non · aucune impression (28 j) | 16 | à juger · écartable (non servie) · rôle : - |
| `/services/integration-hermes-agent` | c:services/agents-ia/agents-ia-open-source/integration-hermes-agent.json | oui | indexée | « agence hermes agent » (n.m.) +1 | non · moy. 21,7 (88 impr.) | 15 | à juger · rôle : conversion |
| `/services/integration-mistral-ai` | c:services/integration-claude/integration-mistral-ai.json | oui | indexée | « agence intégration mistral ai » (10) | non · moy. 6,2 (13 impr.) | 14 | à juger · rôle : conversion |
| `/services/integration-openclaw` | c:services/agents-ia/agents-ia-open-source/integration-openclaw.json | oui | indexée | « agence openclaw » (140) +3 | non · moy. 13,9 (36 impr.) | 15 | à juger · rôle : conversion |
| `/services/landing-page-google-ads` | c:services/landing-pages-tunnels/landing-page-google-ads.json | non (non servie : 301 vers /services/landing-pages-tunnels) | indexée | aucune | non · moy. 9,3 (3 impr.) | 14 | à juger · écartable (non servie) · rôle : - |
| `/services/lovable` | c:services/site-web-ia/lovable.json | non (non servie : 301 vers /services/mvp-saas) | indexée | aucune | non · moy. 1,0 (1 impr.) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/mvp-saas` | c:services/applications-internes/mvp-saas.json | oui | indexée | « développement saas sur mesure » (320) +5 | non · moy. 13,1 (22 impr.) | 13 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/naming-et-positionnement` | c:services/branding/naming-et-positionnement.json | non (non servie : 301 vers /services/site-web-ia) | hors liste | aucune | non · moy. 5,0 (1 impr.) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/portail-client` | c:services/applications-internes/portail-client.json | non (non servie : 301 vers /services/applications-internes) | indexée | aucune | non · moy. 5,0 (2 impr.) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/prospection-linkedin` | c:services/prospection-automatisee/prospection-linkedin.json | oui | indexée | « prospection linkedin » (1000) +2 | non · moy. 2,5 (2 impr.) | 11 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/redaction-seo-contenu` | c:services/seo-geo-contenu/redaction-seo-contenu.json | oui | indexée | « agence content marketing » (1000) +8 | non · aucune impression (28 j) | 13 | à juger · rôle : conversion |
| `/services/referencement-ia` | c:services/seo-geo-contenu/referencement-ia.json | oui | indexée | « agence geo » (2900) +6 | non · moy. 44,5 (12 impr.) | 15 | à juger · rôle : conversion |
| `/services/refonte-de-marque` | c:services/branding/refonte-de-marque.json | non (non servie : 301 vers /services/site-web-ia) | hors liste | aucune | non · aucune impression (28 j) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/relance-devis` | c:services/sequences-de-suivi/relance-devis.json | non (non servie : 301 vers /services/sequences-de-suivi) | hors liste | aucune | non · aucune impression (28 j) | 16 | à juger · écartable (non servie) · rôle : - |
| `/services/seo-local` | c:services/seo-geo-contenu/seo-local.json | oui | indexée | « consultant seo local » (402) +3 | non · moy. 3,5 (2 impr.) | 14 | à juger · rôle : conversion |
| `/services/shopify` | c:services/site-web-ia/shopify.json | oui | indexée | « agence seo shopify » (958) +3 | non · moy. 18,6 (24 impr.) | 14 | à juger · rôle : conversion |
| `/services/site-internet-artisan` | c:services/site-web-ia/site-internet-artisan.json | oui | hors liste | « création site internet artisan » (590) +5 | non · aucune impression (28 j) | 11 | à juger · rôle : conversion |
| `/services/site-internet-avocat` | c:services/site-web-ia/site-internet-avocat.json | oui | hors liste | « création site internet avocat » (385) +2 | non · aucune impression (28 j) | 11 | à juger · rôle : conversion |
| `/services/site-internet-expert-comptable` | c:services/site-web-ia/site-internet-expert-comptable.json | oui | hors liste | « création site internet expert comptable » (210) +1 | non · aucune impression (28 j) | 11 | à juger · rôle : conversion |
| `/services/site-internet-restaurant` | c:services/site-web-ia/site-internet-restaurant.json | oui | hors liste | « création site internet restaurant » (250) +5 | non · aucune impression (28 j) | 12 | à juger · rôle : conversion |
| `/services/social-selling-ia` | c:services/prospection-automatisee/social-selling-ia.json | non (non servie : 301 vers /services/prospection-linkedin) | indexée | aucune | non · aucune impression (28 j) | 15 | à juger · écartable (non servie) · rôle : - |
| `/services/sur-mesure-headless` | c:services/site-web-ia/sur-mesure.json | oui | indexée | « développement web sur mesure » (506) +8 | non · aucune impression (28 j) | 13 | à juger · rôle : conversion |
| `/services/webflow` | c:services/site-web-ia/webflow.json | oui | indexée | « webflow ou wordpress » (260) +6 | non · moy. 48,5 (10 impr.) | 12 | à juger · rôle : conversion |
| `/services/wordpress` | c:services/site-web-ia/wordpress.json | oui | indexée | « freelance wordpress » (1300) +12 | non · aucune impression (28 j) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |

### 4.4 service autonome (sans sous-service) (16)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/services/agence-no-code` | c:services/agence-no-code.json | oui | hors liste | « agence no code » (1600) +5 | non · aucune impression (28 j) | 12 | à juger · rôle : conversion |
| `/services/agent-vocal-ia` | c:services/agent-vocal-ia.json | oui | indexée | « agent vocal ia » (500) | non · aucune impression (28 j) | 14 | à juger · rôle : conversion |
| `/services/automatisation-make` | c:services/automatisation-make.json | oui | indexée | « agence make » (320) +3 | non · moy. 36,5 (366 impr.) | 11 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/base-de-connaissance-ia` | c:services/base-de-connaissance-ia.json | oui | indexée | « chatbot interne entreprise » (200) +2 | non · moy. 32,9 (188 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/consultant-ia-claude` | c:services/consultant-ia-claude.json | oui | indexée | « conseil ia » (450) +18 | non · moy. 41,5 (219 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/developpement-sur-mesure` | c:services/developpement-sur-mesure.json | non (non servie : 301 vers /services/applications-internes) | détectée non indexée | aucune | non · aucune impression (28 j) | 12 | à juger · écartable (non servie) · rôle : - |
| `/services/erp-crm-sur-mesure` | c:services/erp-crm-sur-mesure.json | oui | indexée | « crm sur mesure » (216) +5 | non · aucune impression (28 j) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/ia-marketing` | c:services/ia-marketing.json | oui | indexée | « agence marketing ia » (150) +14 | non · aucune impression (28 j) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/implementation-ia-pme` | c:services/implementation-ia-pme.json | non (non servie : 301 vers /services/systemes-operationnels-ia) | URL inconnue de Google | aucune | non · aucune impression (28 j) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/licences-claude-team-enterprise` | c:services/licences-claude-team-enterprise.json | oui | indexée | « claude enterprise » (390) | non · aucune impression (28 j) | 13 | à juger · rôle : conversion |
| `/services/maintenance-growth` | c:services/maintenance-growth.json | oui | indexée | « maintenance site internet » (1300) +4 | non · moy. 20,8 (5 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/publicite-en-ligne` | c:services/publicite-en-ligne.json | oui | indexée | « agence google ads » (5400) +15 | non · aucune impression (28 j) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/systeme-acquisition` | c:services/systeme-acquisition.json | non (non servie : 301 vers /services/ia-marketing) | indexée | aucune | non · aucune impression (28 j) | 10 | à juger · écartable (non servie) · rôle : - |
| `/services/systeme-commercial` | c:services/systeme-commercial.json | non (non servie : 301 vers /services/prospection-automatisee) | indexée | aucune | non · moy. 3,5 (2 impr.) | 13 | à juger · écartable (non servie) · rôle : - |
| `/services/systemes-operationnels-ia` | c:services/systemes-operationnels-ia.json | oui | indexée | « agence automatisation ia » (700) +15 | oui (« waimia » p. 1,8, 17 impr. ; requête de marque) · moy. 22,3 | 13 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · texte réécrit le 25/12/2026 · rôle : conversion |
| `/services/template-service-ref` | c:services/template-service-ref.json | non (non servie : 301 vers /services (astro.config.mjs:225)) | hors liste | aucune | non · aucune impression (28 j) | 14 | à juger · écartable (non servie) · rôle : - |

### 4.5 secteur (15)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/secteurs/agence` | c:secteurs/agence.json | oui | hors liste | « création site internet marque blanche » (100) +2 | non · moy. 58,6 (14 impr.) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/secteurs/batiment` | c:secteurs/batiment.json | oui | indexée | « ia btp » (167) +3 | non · moy. 41,6 (23 impr.) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/secteurs/comptabilite` | c:secteurs/comptabilite.json | oui | détectée non indexée | « ia expert comptable » (117) +4 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/secteurs/conseil` | c:secteurs/conseil.json | oui | exclue (noindex) | « agent ia cabinet de conseil » (n.m.) +1 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/secteurs/e-commerce` | c:secteurs/e-commerce.json | oui | indexée | « ia e-commerce » (150) +4 | non · moy. 62,4 (7 impr.) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/secteurs/esn` | c:secteurs/esn.json | oui | exclue (noindex) | « agent ia esn » (n.m.) +4 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : conversion |
| `/secteurs/formation` | c:secteurs/formation.json | oui | indexée | « agent ia organisme de formation » (n.m.) +3 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : conversion |
| `/secteurs/immobilier` | c:secteurs/immobilier.json | oui | indexée | « ia immobilier » (422) +3 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/secteurs/industrie-logistique` | c:secteurs/industrie-logistique.json | oui | indexée | « ia industrie » (122) +6 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |
| `/secteurs/juridique` | c:secteurs/juridique.json | oui | indexée | « avocat ia » (326) +1 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/secteurs/liberal-independant` | c:secteurs/liberal-independant.json | oui | indexée | « ia profession libérale » (n.m.) | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/secteurs/rh-recrutement` | c:secteurs/rh-recrutement.json | oui | indexée | « ia recrutement » (246) +1 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/secteurs/services-b2b` | c:secteurs/services-b2b.json | oui | indexée | « agent ia services b2b » (n.m.) +1 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : conversion |
| `/secteurs/startup-logiciel` | c:secteurs/startup-logiciel.json | oui | exclue (noindex) | « intégrer l'ia dans son saas » (0) +1 | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : conversion |
| `/secteurs/therapeutes` | c:secteurs/therapeutes.json | oui | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle sector, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |

### 4.6 implantation (12)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/implantations/bordeaux` | c:implantations/bordeaux.json | oui | indexée | « agence ia bordeaux » (51) +4 | oui (« waimia » p. 2,5, 24 impr. ; requête de marque) · moy. 23,5 | 13 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |
| `/implantations/bordeaux/agence-web` | c:implantations/bordeaux/agence-web.json | oui | hors liste | « agence web bordeaux » (900) +6 | non · aucune impression (28 j) | 11 | à juger · rôle : conversion |
| `/implantations/bordeaux/consultant-seo` | c:implantations/bordeaux/consultant-seo.json | oui | hors liste | « consultant seo bordeaux » (700) +7 | non · aucune impression (28 j) | 10 | à juger · rôle : conversion |
| `/implantations/dijon` | c:implantations/dijon.json | oui | indexée | « agence ia dijon » (110) +1 | non · moy. 33,8 (14 impr.) | 8 | à juger · rôle : conversion |
| `/implantations/lille` | c:implantations/lille.json | oui | indexée | « agence ia lille » (90) +1 | non · moy. 49,1 (266 impr.) | 8 | à juger · rôle : conversion |
| `/implantations/lyon` | c:implantations/lyon.json | oui | indexée | « agence ia lyon » (350) +2 | non · moy. 60,8 (400 impr.) | 8 | à juger · rôle : conversion |
| `/implantations/marseille` | c:implantations/marseille.json | oui | indexée | « agence ia marseille » (70) +2 | oui (« automatisation vocale par ia pour les entreprises marseille fr fr » p. 8,7, 19 impr.) · moy. 36,5 | 8 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · rôle : conversion |
| `/implantations/montpellier` | c:implantations/montpellier.json | oui | indexée | « agence ia montpellier » (50) +1 | non · moy. 27,4 (217 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |
| `/implantations/nantes` | c:implantations/nantes.json | oui | indexée | « agence ia nantes » (110) +1 | non · moy. 74,5 (22 impr.) | 8 | à juger · rôle : conversion |
| `/implantations/paris` | c:implantations/paris.json | oui | indexée | « agence ia paris » (260) +1 | non · moy. 52,7 (99 impr.) | 8 | à juger · rôle : conversion |
| `/implantations/strasbourg` | c:implantations/strasbourg.json | oui | indexée | « agence ia strasbourg » (110) +2 | oui (« agence llm strasbourg » p. 3,3, 68 impr.) · moy. 3,3 | 8 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · rôle : conversion |
| `/implantations/toulouse` | c:implantations/toulouse.json | oui | indexée | « agence ia toulouse » (210) +2 | non · moy. 43,8 (783 impr.) | 8 | à juger · rôle : conversion |

### 4.7 cas client (13)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/cas-clients/amploi` | c:cases/amploi.json | oui | détectée non indexée | « amploi » (260) | non · aucune impression (28 j) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/cas-clients/balzeo` | c:cases/balzeo.json | oui | indexée | « balzeo » (20) | non · moy. 7,8 (4 impr.) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/cas-clients/brow-x-professionnel` | c:cases/brow-x-professionnel.json | oui | indexée | « brow.x » (90) | non · moy. 8,0 (3 impr.) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/cas-clients/createca` | c:cases/createca.json | oui | indexée | « createca » (n.m.) | non · aucune impression (28 j) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/cas-clients/desangles-peinture` | c:cases/desangles-peinture.json | oui | indexée | « desangles peinture » (10) | non · moy. 12,2 (13 impr.) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/cas-clients/inbound-value` | c:cases/inbound-value.json | oui | détectée non indexée | « inbound value » (140) | non · aucune impression (28 j) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/cas-clients/isabelle-diaz-naturopathe` | c:cases/isabelle-diaz-naturopathe.json | non (non servie : 301 vers /cas-clients) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/cas-clients/izakaya-marrakech` | c:cases/izakaya-marrakech.json | oui | indexée | « izakaya marrakech » (n.m.) | non · aucune impression (28 j) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/cas-clients/les-carnets-de-montpellier` | c:cases/les-carnets-de-montpellier.json | oui | détectée non indexée | « carnets de montpellier » (0) | non · aucune impression (28 j) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/cas-clients/prototypes-internes` | c:cases/prototypes-internes.json | non (non servie : 301 vers /cas-clients/waimia-os) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/cas-clients/sprinkable-airess` | c:cases/sprinkable-airess.json | oui | indexée | « sprinkable » (10) | oui (« sprinkable » p. 9,6, 28 impr.) · moy. 14,3 | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · rôle : conversion |
| `/cas-clients/virtuoseos` | c:cases/virtuoseos.json | non (non servie : 301 vers /cas-clients/waimia-os) | indexée | aucune | non · moy. 6,0 (1 impr.) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/cas-clients/waimia-os` | c:cases/waimia-os.json | oui | indexée | « waimia os » (0) +1 | non · moy. 3,0 (2 impr.) | inconnu (modèle case-study, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : conversion |

### 4.8 cas d'usage (8)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/cas-usages/centraliser-donnees` | c:cas-usages/centraliser-donnees.json | non (non servie : 301 vers /services/donnees-reporting) | détectée non indexée | aucune | non · aucune impression (28 j) | 8 | à juger · écartable (non servie) · rôle : - |
| `/cas-usages/finance-comptabilite` | c:cas-usages/finance-comptabilite.json | non (non servie : 301 vers /secteurs/comptabilite) | détectée non indexée | aucune | non · aucune impression (28 j) | 15 | à juger · écartable (non servie) · rôle : - |
| `/cas-usages/generer-plus-de-leads` | c:cas-usages/generer-plus-de-leads.json | non (non servie : 301 vers /services/crm-scoring-routing) | indexée | aucune | non · moy. 49,2 (39 impr.) | 8 | à juger · écartable (non servie) · rôle : - |
| `/cas-usages/reduire-reporting` | c:cas-usages/reduire-reporting.json | non (non servie : 301 vers /services/donnees-reporting) | hors liste | aucune | non · aucune impression (28 j) | 9 | à juger · écartable (non servie) · rôle : - |
| `/cas-usages/reduire-temps-cms` | c:cas-usages/reduire-temps-cms.json | non (non servie : 301 vers /services/site-web-ia) | hors liste | aucune | non · aucune impression (28 j) | 9 | à juger · écartable (non servie) · rôle : - |
| `/cas-usages/rh` | c:cas-usages/rh.json | oui | indexée | « automatisation des processus rh » (500) +6 | non · moy. 69,5 (48 impr.) | 19 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/cas-usages/standardiser-processus` | c:cas-usages/standardiser-processus.json | non (non servie : 301 vers /services/systemes-operationnels-ia) | indexée | aucune | oui (« standardiser les opérations » p. 9,1, 14 impr.) · moy. 34,8 | 8 | à juger · écartable (non servie) · rôle : - |
| `/cas-usages/support-sav` | c:cas-usages/support-sav.json | oui | indexée | « automatisation service client » (260) +3 | non · moy. 38,1 (40 impr.) | 14 | à juger · rôle : conversion |

### 4.9 démonstration (3)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/demonstrations/avant-apres` | c:demonstrations/avant-apres.json | non (non servie : 301 vers /services/site-web-ia) | hors liste | aucune | non · aucune impression (28 j) | 8 | à juger · écartable (non servie) · rôle : - |
| `/demonstrations/integration-claude` | c:demonstrations/integration-claude.json | non (non servie : 301 vers /services/integration-claude (astro.config.mjs:299)) | hors liste | aucune | non · aucune impression (28 j) | 8 | à juger · écartable (non servie) · rôle : - |
| `/demonstrations/site-web-intelligent` | c:demonstrations/site-web-intelligent.json | non (noindex dans la source (seo.noindex = true)) | hors liste | aucune | non · aucune impression (28 j) | 8 | à juger · rôle : conversion |

### 4.10 guide (70)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/ressources/guides/accompagnement-ia-pme` | c:guides/accompagnement-ia-pme.json | oui | indexée | « accompagnement ia » (170) | non · moy. 32,4 (15 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/ressources/guides/agent-ia-definition` | c:guides/agent-ia-definition.json | oui | indexée | « agent ia » (6600) +2 | non · aucune impression (28 j) | 18 | à juger · rôle : notoriété |
| `/ressources/guides/agent-sav-architecture` | c:guides/agent-sav-architecture.json | oui | indexée | « architecture agent ia sav » (n.m.) | non · aucune impression (28 j) | 21 | à juger · rôle : notoriété |
| `/ressources/guides/ai-act-pme-calendrier` | c:guides/ai-act-pme-calendrier.json | non (non servie : 301 vers /blog/ai-act-pme-utilisatrice-ia) | hors liste | aucune | non · moy. 8,0 (1 impr.) | 16 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/aides-financement-projet-ia` | c:guides/aides-financement-projet-ia.json | oui | indexée | « subvention ia » (70) +3 | non · moy. 21,7 (3 impr.) | 13 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/audit-geo-pme` | c:guides/audit-geo-pme.json | oui | indexée | « audit geo » (480) | non · aucune impression (28 j) | 20 | à juger · rôle : notoriété |
| `/ressources/guides/automatisation-comptable` | c:guides/automatisation-comptable.json | oui | indexée | « automatisation comptable » (218) +4 | non · aucune impression (28 j) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | c:guides/automatisation-factures-fournisseurs-pme.json | oui | indexée | « automatisation factures fournisseurs » (110) +1 | oui (« quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ? » p. 6,7, 16 impr.) · moy. 30,3 | 24 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/guides/cahier-des-charges-site-internet` | c:guides/cahier-des-charges-site-internet.json | oui | détectée non indexée | « cahier des charges site internet » (1000) +3 | non · aucune impression (28 j) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/chatbot-transparence-article-50` | c:guides/chatbot-transparence-article-50.json | oui | indexée | « chatbot et ai act » (0) +1 | non · aucune impression (28 j) | 18 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/chatgpt` | c:guides/chatgpt.json | oui | indexée | « fonctionnement de chatgpt » (50) +4 | non · moy. 37,8 (8 impr.) | 16 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/chatgpt-business` | c:guides/chatgpt-business.json | oui | URL inconnue de Google | « chatgpt business » (936) +4 | non · aucune impression (28 j) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/chatgpt-dots` | c:guides/chatgpt-dots.json | oui | indexée | « chatgpt dots » (0) +4 | non · moy. 10,1 (31 impr.) | 19 | à juger · texte complété le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/guides/chatgpt-navigateur-cloud-entreprise` | c:guides/chatgpt-navigateur-cloud-entreprise.json | non (non servie : 301 vers /ressources/guides/chatgpt-business) | détectée non indexée | aucune | non · aucune impression (28 j) | 18 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/choisir-agence-ia-pme` | c:guides/choisir-agence-ia-pme.json | oui | indexée | « meilleure agence ia » (320) +2 | non · aucune impression (28 j) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/ressources/guides/claude-api` | c:guides/claude-api.json | oui | indexée | « claude api » (5147) +3 | non · aucune impression (28 j) | 16 | à juger · rôle : notoriété |
| `/ressources/guides/claude-code-entreprise` | c:guides/claude-code-entreprise.json | oui | indexée | « claude code prix » (161) +8 | non · moy. 8,9 (16 impr.) | 16 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/claude-code-mods` | c:guides/claude-code-mods.json | non (non servie : 301 vers /ressources/guides/claude-code-entreprise) | détectée non indexée | aucune | non · aucune impression (28 j) | 15 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/claude-cowork` | c:guides/claude-cowork.json | oui | indexée | « claude cowork » (3389) +5 | non · moy. 22,2 (90 impr.) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/claude-design` | c:guides/claude-design.json | oui | indexée | « claude design » (27100) +4 | non · moy. 8,4 (5 impr.) | 18 | à juger · rôle : notoriété |
| `/ressources/guides/claude-desktop` | c:guides/claude-desktop.json | oui | URL inconnue de Google | « claude desktop » (4943) | non · aucune impression (28 j) | 13 | à juger · rôle : notoriété |
| `/ressources/guides/claude-duet` | c:guides/claude-duet.json | oui | indexée | « claude duet » (1800) +4 | non · aucune impression (28 j) | 20 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/claude-en-panne` | c:guides/claude-en-panne.json | non (non servie : 301 vers /ressources/guides/claude-ia) | détectée non indexée | aucune | non · aucune impression (28 j) | 12 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/claude-finance-pme` | c:guides/claude-finance-pme.json | non (non servie : 301 vers /secteurs/comptabilite) | hors liste | aucune | non · aucune impression (28 j) | 16 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/claude-fonctionnalites-pme` | c:guides/claude-fonctionnalites-pme.json | oui | indexée | « claude prix » (1300) +14 | non · moy. 44,0 (19 impr.) | 15 | à juger · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/guides/claude-for-small-business` | c:guides/claude-for-small-business.json | oui | indexée | « claude for small business » (79) +1 | non · moy. 4,3 (4 impr.) | 19 | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/guides/claude-gratuit` | c:guides/claude-gratuit.json | oui | détectée non indexée | « claude gratuit » (1010) +2 | non · aucune impression (28 j) | 14 | à juger · rôle : notoriété |
| `/ressources/guides/claude-ia` | c:guides/claude-ia.json | oui | indexée | « claude ia » (301000) +6 | non · moy. 11,5 (15 impr.) | 21 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/claude-in-chrome-entreprise` | c:guides/claude-in-chrome-entreprise.json | oui | indexée | « claude extension chrome » (500) +17 | non · moy. 5,9 (14 impr.) | 13 | à juger · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/guides/claude-managed-agents` | c:guides/claude-managed-agents.json | oui | indexée | « claude agent » (642) +2 | non · moy. 18,8 (26 impr.) | 17 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/claude-plugins-entreprise` | c:guides/claude-plugins-entreprise.json | oui | indexée | « claude plugins » (124) +4 | non · moy. 4,3 (20 impr.) | 18 | à juger · rôle : notoriété |
| `/ressources/guides/claude-pme` | c:guides/claude-pme.json | oui | indexée | « déployer claude pme » (n.m.) +2 | oui (« diagnostic claude pme » p. 9,0, 18 impr.) · moy. 31,8 | 31 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/guides/claude-rgpd-pme` | c:guides/claude-rgpd-pme.json | oui | indexée | « claude rgpd » (70) | non · moy. 6,8 (5 impr.) | 19 | à juger · rôle : notoriété |
| `/ressources/guides/claude-skills` | c:guides/claude-skills.json | oui | explorée non indexée | « claude skills » (3600) +5 | non · moy. 8,0 (58 impr.) | 13 | à juger · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/guides/claude-tpe` | c:guides/claude-tpe.json | non (non servie : 301 vers /ressources/guides/claude-pme) | hors liste | aucune | non · moy. 66,0 (1 impr.) | 16 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/combien-coute-un-agent-ia-pme` | c:guides/combien-coute-un-agent-ia-pme.json | non (non servie : 301 vers /ressources/guides/cout-projet-ia-pme) | hors liste | aucune | non · aucune impression (28 j) | 16 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/cout-integration-claude-pme` | c:guides/cout-integration-claude-pme.json | non (non servie : 301 vers /ressources/guides/cout-projet-ia-pme) | indexée | aucune | non · moy. 15,9 (8 impr.) | 18 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/cout-projet-ia-pme` | c:guides/cout-projet-ia-pme.json | oui | détectée non indexée | « combien coûte un projet ia » (0) +3 | non · aucune impression (28 j) | 13 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/ressources/guides/deepseek` | c:guides/deepseek.json | non (non servie : 301 vers /ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme) | hors liste | aucune | non · moy. 4,0 (1 impr.) | 15 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/devis-automatise` | c:guides/devis-automatise.json | oui | indexée | « devis automatisé » (320) +1 | non · moy. 26,7 (172 impr.) | 13 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/exports-erp-assistant-ia` | c:guides/exports-erp-assistant-ia.json | non (non servie : 301 vers /services/donnees-reporting) | détectée non indexée | aucune | non · aucune impression (28 j) | 11 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/financement-formation-ia-opco` | c:guides/financement-formation-ia-opco.json | oui | indexée | « formation ia opco » (50) +4 | non · aucune impression (28 j) | 16 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/gemini` | c:guides/gemini.json | oui | indexée | « gemini entreprise » (483) +5 | non · moy. 22,5 (27 impr.) | 16 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/grok` | c:guides/grok.json | non (non servie : 301 vers /ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme) | hors liste | aucune | non · moy. 6,7 (3 impr.) | 19 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/hermes-agent` | c:guides/hermes-agent.json | oui | indexée | « hermes agent » (14800) +3 | non · moy. 8,0 (1 impr.) | 16 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/ia-image-entreprise` | c:guides/ia-image-entreprise.json | oui | détectée non indexée | « ia image entreprise » (n.m.) | non · aucune impression (28 j) | 16 | à juger · rôle : notoriété |
| `/ressources/guides/ia-video-entreprise` | c:guides/ia-video-entreprise.json | oui | détectée non indexée | « ia vidéo entreprise » (n.m.) | non · aucune impression (28 j) | 15 | à juger · rôle : notoriété |
| `/ressources/guides/installer-claude-code` | c:guides/installer-claude-code.json | oui | détectée non indexée | « installer claude code » (195) | non · aucune impression (28 j) | 14 | à juger · rôle : notoriété |
| `/ressources/guides/installer-n8n` | c:guides/installer-n8n.json | non (non servie : 301 vers /ressources/guides/n8n-auto-heberge-rgpd) | détectée non indexée | aucune | non · aucune impression (28 j) | 18 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/llm-rag-dirigeant` | c:guides/llm-rag-dirigeant.json | oui | URL inconnue de Google | « llm » (27100) | non · aucune impression (28 j) | 16 | à juger · rôle : notoriété |
| `/ressources/guides/mcp-claude` | c:guides/mcp-claude.json | oui | indexée | « mcp claude » (480) +2 | non · aucune impression (28 j) | 17 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/mesurer-visibilite-ia-chatgpt` | c:guides/mesurer-visibilite-ia-chatgpt.json | oui | indexée | « surveiller visibilité ia chatgpt » (90) | non · moy. 36,0 (9 impr.) | 15 | à juger · rôle : notoriété |
| `/ressources/guides/mistral-ai` | c:guides/mistral-ai.json | oui | indexée | « le chat mistral » (74000) +1 | non · moy. 31,0 (83 impr.) | 17 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/mode-agent-chatgpt-agents-claude` | c:guides/mode-agent-chatgpt-agents-claude.json | non (non servie : 301 vers /ressources/guides/chatgpt) | indexée | aucune | non · aucune impression (28 j) | 17 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/n8n-auto-heberge-rgpd` | c:guides/n8n-auto-heberge-rgpd.json | oui | indexée | « installer n8n » (140) +3 | non · moy. 4,0 (1 impr.) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/n8n-prix` | c:guides/n8n-prix.json | oui | indexée | « n8n prix » (134) +1 | non · moy. 5,0 (2 impr.) | 19 | à juger · rôle : notoriété |
| `/ressources/guides/nod-n8n` | c:guides/nod-n8n.json | non (non servie : 301 vers /blog/n8n-c-est-quoi) | détectée non indexée | aucune | non · aucune impression (28 j) | 15 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/openclaw` | c:guides/openclaw.json | oui | indexée | « openclaw » (74000) +5 | non · aucune impression (28 j) | 17 | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/prompt-engineering-pme` | c:guides/prompt-engineering-pme.json | oui | détectée non indexée | « comment faire un bon prompt ia » (70) +1 | non · aucune impression (28 j) | 14 | à juger · rôle : notoriété |
| `/ressources/guides/publicite-chatgpt` | c:guides/publicite-chatgpt.json | oui | détectée non indexée | « chatgpt ads » (880) +1 | non · aucune impression (28 j) | 12 | à juger · rôle : notoriété |
| `/ressources/guides/quel-modele-claude-choisir` | c:guides/quel-modele-claude-choisir.json | oui | détectée non indexée | « claude opus » (1029) +3 | non · aucune impression (28 j) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/refonte-logiciel-metier` | c:guides/refonte-logiciel-metier.json | oui | indexée | « refonte logiciel » (480) | non · aucune impression (28 j) | 15 | à juger · rôle : notoriété |
| `/ressources/guides/refonte-site-internet` | c:guides/refonte-site-internet.json | oui | indexée | « refonte site internet » (1400) +4 | non · moy. 5,0 (1 impr.) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/rgpd-agents-ia-checklist` | c:guides/rgpd-agents-ia-checklist.json | oui | détectée non indexée | « rgpd et agents ia » (0) | non · aucune impression (28 j) | 15 | à juger · rôle : notoriété |
| `/ressources/guides/roi-automatisation` | c:guides/roi-automatisation.json | non (non servie : 301 vers /ressources/outils/calculateur-roi-ia) | indexée | aucune | non · moy. 3,0 (1 impr.) | 14 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/rpa-ou-agent-ia` | c:guides/rpa-ou-agent-ia.json | non (non servie : 301 vers /blog/agent-ia-vs-automatisation-classique-2026) | indexée | aucune | non · aucune impression (28 j) | 14 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/second-cerveau-entreprise` | c:guides/second-cerveau-entreprise.json | non (non servie : 301 vers /services/base-de-connaissance-ia) | indexée | aucune | non · moy. 5,6 (17 impr.) | 16 | à juger · écartable (non servie) · rôle : - |
| `/ressources/guides/site-statique-ou-dynamique` | c:guides/site-statique-ou-dynamique.json | oui | hors liste | « site statique ou dynamique » (n.m.) +6 | non · aucune impression (28 j) | 17 | à juger · rôle : notoriété |
| `/ressources/guides/taches-a-automatiser-pme` | c:guides/taches-a-automatiser-pme.json | oui | indexée | « automatisation des tâches » (205) +3 | non · aucune impression (28 j) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/guides/tutoriel-make-tri-emails-claude` | c:guides/tutoriel-make-tri-emails-claude.json | oui | indexée | « tutoriel make » (20) | non · moy. 3,0 (2 impr.) | 18 | à juger · rôle : notoriété |

### 4.11 comparatif (17)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | c:comparatifs/chatgpt-claude-gemini-perplexity-pme.json | oui | indexée | « quelle ia choisir en 2026 » (110) +3 | oui (« profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ? » p. 7,6, 13 impr.) · moy. 7,6 | 17 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · texte complété le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | c:comparatifs/claude-code-vs-codex-vs-vibe.json | oui | détectée non indexée | « codex vs claude code » (720) +3 | non · aucune impression (28 j) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/comparatifs/claude-code-vs-cursor` | c:comparatifs/claude-code-vs-cursor.json | non (non servie : 301 vers /ressources/comparatifs/claude-code-vs-codex-vs-vibe) | indexée | aucune | non · aucune impression (28 j) | 8 | à juger · écartable (non servie) · rôle : - |
| `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | c:comparatifs/claude-duet-vs-chatgpt-dots.json | oui | indexée | « claude duet vs chatgpt dots » (0) +1 | oui (« claude duet vs dots » p. 8,1, 19 impr.) · moy. 7,2 | 21 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/comparatifs/claude-platform-vs-openai-platform` | c:comparatifs/claude-platform-vs-openai-platform.json | oui | indexée | « claude platform » (428) | non · moy. 4,8 (12 impr.) | 14 | à juger · rôle : notoriété |
| `/ressources/comparatifs/claude-vs-chatgpt-pme` | c:comparatifs/claude-vs-chatgpt-pme.json | oui | indexée | « claude vs chatgpt » (1600) +2 | non · moy. 15,0 (285 impr.) | 19 | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | c:comparatifs/crm-sur-mesure-vs-crm-du-marche.json | non (non servie : 301 vers /services/erp-crm-sur-mesure) | indexée | aucune | non · aucune impression (28 j) | 13 | à juger · écartable (non servie) · rôle : - |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | c:comparatifs/formateur-ia-organisme-freelance-agence.json | oui | indexée | « formateur ia » (390) | non · aucune impression (28 j) | 12 | à juger · rôle : conversion |
| `/ressources/comparatifs/geo-vs-seo` | c:comparatifs/geo-vs-seo.json | oui | détectée non indexée | « geo seo » (1900) +1 | non · aucune impression (28 j) | 9 | à juger · rôle : notoriété |
| `/ressources/comparatifs/hermes-agent-vs-openclaw` | c:comparatifs/hermes-agent-vs-openclaw.json | oui | indexée | « hermes agent vs openclaw » (110) | non · moy. 10,3 (4 impr.) | 18 | à juger · rôle : notoriété |
| `/ressources/comparatifs/logiciel-gestion-chantier-btp` | c:comparatifs/logiciel-gestion-chantier-btp.json | oui | indexée | « logiciel btp » (1168) +3 | non · aucune impression (28 j) | 12 | à juger · rôle : notoriété |
| `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | c:comparatifs/lovable-vs-developpement-sur-mesure.json | non (non servie : 301 vers /services/mvp-saas) | indexée | aucune | non · moy. 7,0 (4 impr.) | 12 | à juger · écartable (non servie) · rôle : - |
| `/ressources/comparatifs/meilleurs-crm-pme` | c:comparatifs/meilleurs-crm-pme.json | oui | indexée | « crm pme » (700) +6 | non · aucune impression (28 j) | 14 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/comparatifs/mistral-vs-claude-pme` | c:comparatifs/mistral-vs-claude-pme.json | oui | indexée | « mistral vs claude » (335) | non · moy. 7,8 (61 impr.) | 16 | à juger · rôle : notoriété |
| `/ressources/comparatifs/n8n-vs-make` | c:comparatifs/n8n-vs-make.json | oui | URL inconnue de Google | « n8n vs zapier » (91) +2 | non · aucune impression (28 j) | 12 | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/comparatifs/n8n-vs-make-vs-zapier` | c:comparatifs/n8n-vs-make-vs-zapier.json | non (non servie : 301 vers /ressources/comparatifs/n8n-vs-make) | hors liste | aucune | non · aucune impression (28 j) | 12 | à juger · écartable (non servie) · rôle : - |
| `/ressources/comparatifs/site-web-intelligent-vs-wordpress` | c:comparatifs/site-web-intelligent-vs-wordpress.json | non (non servie : 301 vers /services/site-web-ia) | hors liste | aucune | non · aucune impression (28 j) | 9 | à juger · écartable (non servie) · rôle : - |

### 4.12 outil / lead magnet (17)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/ressources/outils/calculateur-roi-ia` | c:outils/calculateur-roi-ia.json | oui | indexée | « calcul roi ia » (110) +2 | non · moy. 19,5 (59 impr.) | inconnu (modèle) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/ressources/outils/calendrier-sorties-claude` | c:outils/calendrier-sorties-claude.json | oui | URL inconnue de Google | « calendrier sorties claude » (n.m.) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/charte-ia-entreprise` | c:outils/charte-ia-entreprise.json | oui | indexée | « charte ia entreprise » (90) +1 | non · moy. 26,9 (116 impr.) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/checklist-90-jours-claude` | c:outils/checklist-90-jours-claude.json | oui | indexée | « checklist claude en 90 jours » (0) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/checklist-systeme-commercial-automatise` | c:outils/checklist-systeme-commercial-automatise.json | oui | URL inconnue de Google | « checklist système commercial automatisé » (n.m.) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/grille-audit-site-internet` | c:outils/grille-audit-site-internet.json | oui | indexée | « audit de site web » (720) +2 | non · moy. 13,0 (79 impr.) | inconnu (modèle) | à juger · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |
| `/ressources/outils/grille-audit-visibilite-ia-geo` | c:outils/grille-audit-visibilite-ia-geo.json | oui | URL inconnue de Google | « audit visibilité ia » (100) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/grille-cadrage-agent-ia` | c:outils/grille-cadrage-agent-ia.json | oui | URL inconnue de Google | « cadrage agent ia » (n.m.) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/grille-taches-a-automatiser` | c:outils/grille-taches-a-automatiser.json | oui | détectée non indexée | « grille des tâches à automatiser » (0) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/guide-achat-claude-pme` | c:outils/guide-achat-claude-pme.json | oui | indexée | « guide d'achat claude 2026 » (0) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/kit-conformite-claude-entreprise` | c:outils/kit-conformite-claude-entreprise.json | oui | indexée | « kit conformité claude en entreprise » (0) | non · moy. 6,0 (2 impr.) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/modele-cahier-des-charges-application-metier` | c:outils/modele-cahier-des-charges-application-metier.json | oui | URL inconnue de Google | « cahier des charges application métier » (20) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/modele-tableau-de-bord-pme` | c:outils/modele-tableau-de-bord-pme.json | oui | URL inconnue de Google | « tableau de bord excel » (1600) +1 | non · aucune impression (28 j) | inconnu (modèle) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/ressources/outils/pack-skills-claude-pme` | c:outils/pack-skills-claude-pme.json | oui | URL inconnue de Google | « pack de 8 skills claude » (0) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/plan-montee-en-competence-ia-equipe` | c:outils/plan-montee-en-competence-ia-equipe.json | oui | URL inconnue de Google | « plan de montée en compétence ia » (n.m.) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/prix-llm-pme` | c:outils/prix-llm-pme.json | oui | indexée | « prix llm » (n.m.) | non · aucune impression (28 j) | inconnu (modèle) | à juger · rôle : conversion |
| `/ressources/outils/score-maturite-ia` | c:outils/score-maturite-ia.json | non (non servie : 301 vers /ressources/diagnostics/maturite-ia (astro.config.mjs:302)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (modèle) | à juger · écartable (non servie) · rôle : - |

### 4.13 diagnostic (4)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/ressources/diagnostics/claude-pme` | c:diagnostics/claude-pme.json | non (non servie : 301 vers /ressources/guides/claude-pme) | hors liste | aucune | non · aucune impression (28 j) | 11 | à juger · écartable (non servie) · rôle : - |
| `/ressources/diagnostics/maturite-ia` | p:ressources/diagnostics/maturite-ia.astro + c:diagnostics/maturite-ia.json | oui | indexée | « diagnostic ia » (210) +1 | non · aucune impression (28 j) | 5 | à juger · rôle : conversion |
| `/ressources/diagnostics/referent-ia` | c:diagnostics/referent-ia.json | non (non servie : 301 vers /ressources/diagnostics/maturite-ia) | hors liste | aucune | non · aucune impression (28 j) | 11 | à juger · écartable (non servie) · rôle : - |
| `/ressources/diagnostics/site-web-intelligent` | c:diagnostics/site-web-intelligent.json | non (non servie : 301 vers /ressources/diagnostics/maturite-ia) | hors liste | aucune | non · aucune impression (28 j) | 10 | à juger · écartable (non servie) · rôle : - |

### 4.14 billet de blog (127)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/blog/acces-agent-ia-identifiants-pme` | c:blog/acces-agent-ia-identifiants-pme.json | oui | indexée | « accès privilégiés agents ia » (n.m.) +2 | non · moy. 9,6 (9 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/blog/agent-de-code-ci-github-actions` | c:blog/agent-de-code-ci-github-actions.json | oui | indexée | « claude code github » (92) +2 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/blog/agent-ia-24-7-pme` | c:blog/agent-ia-24-7-pme.json | non (non servie : 301 vers /blog/agents-ia-toujours-actifs-pme) | indexée | aucune | non · moy. 27,2 (9 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/agent-ia-entreprise-exemples` | c:blog/agent-ia-entreprise-exemples.json | oui | indexée | « exemple agent ia » (50) +1 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/agent-ia-gratuit` | c:blog/agent-ia-gratuit.json | oui | détectée non indexée | « agent ia gratuit » (590) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/agent-ia-toujours-actif-missions-pme` | c:blog/agent-ia-toujours-actif-missions-pme.json | non (non servie : 301 vers /blog/agents-ia-toujours-actifs-pme) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/agent-ia-vs-automatisation-classique-2026` | c:blog/agent-ia-vs-automatisation-classique-2026.json | oui | indexée | « ia vs automatisation » (20) +1 | non · moy. 15,2 (49 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/blog/agents-ia-toujours-actifs-pme` | c:blog/agents-ia-toujours-actifs-pme.json | oui | indexée | « agent ia 24/7 pour pme » (30) +3 | non · moy. 6,1 (7 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/blog/ai-act-article-50-images-publicitaires` | c:blog/ai-act-article-50-images-publicitaires.json | non (non servie : 301 vers /ressources/guides/chatbot-transparence-article-50) | indexée | aucune | non · moy. 6,4 (30 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ai-act-pme-utilisatrice-ia` | c:blog/ai-act-pme-utilisatrice-ia.json | oui | indexée | « ai act pme » (20) +2 | non · moy. 15,9 (231 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/blog/aides-regionales-diagnostic-ia` | c:blog/aides-regionales-diagnostic-ia.json | non (non servie : 301 vers /ressources/guides/aides-financement-projet-ia) | hors liste | aucune | non · aucune impression (28 j) | nouveau design (texte dans le JSON) | à juger · écartable (non servie) · rôle : - |
| `/blog/ai-caiq-questionnaire-ia` | c:blog/ai-caiq-questionnaire-ia.json | non (non servie : 301 vers /blog/questionnaire-securite-ia) | indexée | aucune | non · moy. 8,5 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ai-mode-google-ai-overviews-pme` | c:blog/ai-mode-google-ai-overviews-pme.json | oui | indexée | « ai mode » (8100) | non · moy. 8,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/analyser-avis-clients-ia-rgpd` | c:blog/analyser-avis-clients-ia-rgpd.json | oui | indexée | « analyser avis clients ia » (n.m.) +1 | non · moy. 8,6 (5 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/blog/apparaitre-dans-chatgpt-pme` | c:blog/apparaitre-dans-chatgpt-pme.json | oui | indexée | « apparaître sur chatgpt » (210) +1 | non · moy. 10,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/application-metier-exemples-pme` | c:blog/application-metier-exemples-pme.json | oui | indexée | « application métier » (500) +4 | non · moy. 29,1 (2884 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/blog/applications-internes-build-vs-buy-pme` | c:blog/applications-internes-build-vs-buy-pme.json | non (non servie : 301 vers /blog/application-metier-exemples-pme) | indexée | aucune | non · moy. 15,6 (17 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/architecte-ia-role-pme` | c:blog/architecte-ia-role-pme.json | non (non servie : 301 vers /services/consultant-ia-claude) | indexée | aucune | non · moy. 2,5 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/audit-site-internet-pme` | c:blog/audit-site-internet-pme.json | non (non servie : 301 vers /ressources/outils/grille-audit-site-internet) | indexée | aucune | non · moy. 2,0 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/automatisation-processus-metiers-pme` | c:blog/automatisation-processus-metiers-pme.json | non (non servie : 301 vers /services/systemes-operationnels-ia) | hors liste | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/automatiser-relance-devis-n8n` | c:blog/automatiser-relance-devis-n8n.json | oui | indexée | « automatiser relance devis n8n » (n.m.) | non · moy. 3,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil` | c:blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil.json | non (non servie : 301 vers /services/sequences-de-suivi) | indexée | aucune | non · moy. 4,0 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/automatiser-veille-claude-n8n` | c:blog/automatiser-veille-claude-n8n.json | non (non servie : 301 vers /blog/veille-reglementaire-automatisee-pme) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/avis-n8n-vs-zapier-2026` | c:blog/avis-n8n-vs-zapier-2026.json | non (non servie : 301 vers /ressources/comparatifs/n8n-vs-make) | indexée | aucune | non · moy. 8,9 (21 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/bloquer-entrainement-ia-robots-txt` | c:blog/bloquer-entrainement-ia-robots-txt.json | oui | indexée | « bloquer entraînement ia robots.txt » (n.m.) | non · moy. 4,3 (4 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/cabler-son-crm-en-10-jours` | c:blog/cabler-son-crm-en-10-jours.json | non (non servie : 301 vers /services/crm-scoring-routing) | indexée | aucune | non · moy. 10,4 (10 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/cahier-des-charges-refonte-site` | c:blog/cahier-des-charges-refonte-site.json | non (non servie : 301 vers /ressources/guides/cahier-des-charges-site-internet) | indexée | aucune | non · moy. 3,7 (3 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/chatbot-rh-pme` | c:blog/chatbot-rh-pme.json | non (non servie : 301 vers /cas-usages/rh) | hors liste | aucune | non · moy. 8,5 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/chatgpt-dots-regles-personnalisees-approbations` | c:blog/chatgpt-dots-regles-personnalisees-approbations.json | non (non servie : 301 vers /ressources/guides/chatgpt-dots) | indexée | aucune | non · moy. 6,9 (48 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/chatgpt-pro-ou-business-petite-equipe` | c:blog/chatgpt-pro-ou-business-petite-equipe.json | oui | indexée | « chatgpt pro ou business » (n.m.) +3 | non · moy. 6,6 (48 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/chatgpt-shopping-e-commerce` | c:blog/chatgpt-shopping-e-commerce.json | non (non servie : 301 vers /secteurs/e-commerce) | hors liste | aucune | non · moy. 22,9 (37 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-chatgpt-mistral-offres-equipe` | c:blog/claude-chatgpt-mistral-offres-equipe.json | non (non servie : 301 vers /ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme) | indexée | aucune | non · moy. 6,1 (9 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-code-gitlab-ci` | c:blog/claude-code-gitlab-ci.json | non (non servie : 301 vers /blog/agent-de-code-ci-github-actions) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-code-skills` | c:blog/claude-code-skills.json | oui | indexée | « claude code skills » (489) +2 | non · moy. 10,5 (132 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/claude-cowork-vs-claude-code` | c:blog/claude-cowork-vs-claude-code.json | non (non servie : 301 vers /ressources/guides/claude-cowork) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-cowork-windows` | c:blog/claude-cowork-windows.json | non (non servie : 301 vers /ressources/guides/claude-cowork) | indexée | aucune | non · moy. 8,5 (13 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-duet-france-acces-rgpd` | c:blog/claude-duet-france-acces-rgpd.json | non (non servie : 301 vers /ressources/guides/claude-duet) | indexée | aucune | non · moy. 8,4 (31 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-duet-ou-claude-cowork` | c:blog/claude-duet-ou-claude-cowork.json | oui | indexée | « claude duet cowork » (n.m.) | non · moy. 8,1 (27 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/claude-extension-chrome` | c:blog/claude-extension-chrome.json | non (non servie : 301 vers /ressources/guides/claude-in-chrome-entreprise) | hors liste | aucune | oui (« claude extension » p. 7,1, 316 impr.) · moy. 8,6 | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-for-manufacturing-pme` | c:blog/claude-for-manufacturing-pme.json | non (non servie : 301 vers /secteurs/industrie-logistique) | hors liste | aucune | non · moy. 7,5 (21 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-max-ou-team-petite-equipe` | c:blog/claude-max-ou-team-petite-equipe.json | non (non servie : 301 vers /ressources/guides/claude-fonctionnalites-pme) | hors liste | aucune | non · moy. 6,9 (57 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-max-pme` | c:blog/claude-max-pme.json | oui | indexée | « claude max » (605) | non · moy. 12,3 (160 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/blog/claude-microsoft-copilot-pme` | c:blog/claude-microsoft-copilot-pme.json | oui | indexée | « claude copilot » (125) +1 | non · moy. 9,4 (5 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/claude-pro-vs-team` | c:blog/claude-pro-vs-team.json | oui | indexée | « claude pro vs team » (10) +4 | oui (« claude pro vs team » p. 8,8, 27 impr.) · moy. 7,0 | inconnu (modèle essay, slots conditionnels non évalués) | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/blog/cles-api-automatisation-securite-pme` | c:blog/cles-api-automatisation-securite-pme.json | non (non servie : 301 vers /blog/acces-agent-ia-identifiants-pme) | indexée | aucune | non · moy. 4,3 (3 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | c:blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia.json | oui | indexée | « cloud souverain français » (n.m.) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/cnil-email-professionnel-devine-prospection` | c:blog/cnil-email-professionnel-devine-prospection.json | oui | indexée | « reconstitution adresse email professionnelle cnil » (n.m.) | non · moy. 17,4 (7 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | c:blog/combien-coute-logiciel-metier-sur-mesure.json | oui | détectée non indexée | « logiciel sur mesure prix » (185) +2 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/blog/comptes-ia-personnels-depart-salarie` | c:blog/comptes-ia-personnels-depart-salarie.json | oui | indexée | « départ salarié compte ia personnel » (n.m.) | non · moy. 7,2 (5 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/connecter-claude-wordpress-shopify-mcp` | c:blog/connecter-claude-wordpress-shopify-mcp.json | oui | indexée | « claude et wordpress » (30) +1 | non · moy. 8,1 (65 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/consultation-cse-ia` | c:blog/consultation-cse-ia.json | oui | indexée | « consultation cse ia » (20) | non · moy. 8,5 (13 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/contenu-ia-seo-google-penalise` | c:blog/contenu-ia-seo-google-penalise.json | oui | indexée | « contenu ia seo » (137) +1 | non · moy. 17,4 (39 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/cout-agent-ia-toujours-actif` | c:blog/cout-agent-ia-toujours-actif.json | non (non servie : 301 vers /blog/agents-ia-toujours-actifs-pme) | indexée | aucune | non · moy. 7,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/creer-agent-ia-claude` | c:blog/creer-agent-ia-claude.json | oui | indexée | « agent ia claude » (390) +2 | non · moy. 6,7 (188 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/blog/data-act-changement-fournisseur-ia` | c:blog/data-act-changement-fournisseur-ia.json | oui | URL inconnue de Google | « data act frais de changement fournisseur » (n.m.) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/dossier-competences-ia-esn` | c:blog/dossier-competences-ia-esn.json | non (non servie : 301 vers /secteurs/esn) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/dust-avis-prix` | c:blog/dust-avis-prix.json | oui | URL inconnue de Google | « dust avis » (n.m.) +1 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/blog/dust-vs-agent-sur-mesure` | c:blog/dust-vs-agent-sur-mesure.json | non (non servie : 301 vers /blog/dust-avis-prix) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/etre-cite-par-perplexity` | c:blog/etre-cite-par-perplexity.json | oui | indexée | « comment être référencé sur perplexity » (170) | non · moy. 75,6 (19 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/expertise-cse-projet-ia` | c:blog/expertise-cse-projet-ia.json | oui | indexée | « expertise cse nouvelles technologies ia » (n.m.) | non · moy. 6,6 (17 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/blog/facture-electronique-reception-pme` | c:blog/facture-electronique-reception-pme.json | oui | indexée | « plateforme agréée facturation électronique » (6600) +7 | non · moy. 10,0 (6 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/blog/faux-avis-ia` | c:blog/faux-avis-ia.json | non (non servie : 301 vers /blog/analyser-avis-clients-ia-rgpd) | indexée | aucune | non · moy. 11,0 (11 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/formation-ia-cpf-qualiopi` | c:blog/formation-ia-cpf-qualiopi.json | non (non servie : 301 vers /ressources/guides/financement-formation-ia-opco) | indexée | aucune | non · moy. 83,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/formation-ia-finance-pme` | c:blog/formation-ia-finance-pme.json | non (non servie : 301 vers /formations/ia-entreprise) | indexée | aucune | non · moy. 57,3 (10 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/formation-ia-generative-pme` | c:blog/formation-ia-generative-pme.json | non (non servie : 301 vers /formations/ia-entreprise) | indexée | aucune | non · moy. 23,4 (19 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/formation-ia-marketing-pme` | c:blog/formation-ia-marketing-pme.json | non (non servie : 301 vers /formations/ia-entreprise) | indexée | aucune | non · moy. 7,0 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/formation-ia-rh-pme` | c:blog/formation-ia-rh-pme.json | non (non servie : 301 vers /formations/ia-entreprise) | indexée | aucune | non · moy. 7,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/forward-deployed-engineer` | c:blog/forward-deployed-engineer.json | non (non servie : 301 vers /services/consultant-ia-claude) | indexée | aucune | non · moy. 28,2 (11 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/fusionner-chatgpt-personnel-business` | c:blog/fusionner-chatgpt-personnel-business.json | non (non servie : 301 vers /ressources/guides/chatgpt-business) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/gemini-decision-2-automatisation` | c:blog/gemini-decision-2-automatisation.json | non (non servie : 301 vers /ressources/guides/gemini) | hors liste | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/gems-gemini-competences-workspace` | c:blog/gems-gemini-competences-workspace.json | non (non servie : 301 vers /ressources/guides/gemini) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/geo-local-recommande-par-les-ia` | c:blog/geo-local-recommande-par-les-ia.json | oui | indexée | « geo local » (170) | non · moy. 6,6 (5 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/google-workspace-agents-ia-mcp` | c:blog/google-workspace-agents-ia-mcp.json | non (non servie : 301 vers /ressources/guides/gemini) | URL inconnue de Google | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/gpt-actions-personnalisees-mcp` | c:blog/gpt-actions-personnalisees-mcp.json | non (non servie : 301 vers /ressources/guides/chatgpt-business) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-agence-communication` | c:blog/ia-agence-communication.json | oui | indexée | « ia pour agences de communication » (n.m.) | non · moy. 10,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/ia-agence-immobiliere` | c:blog/ia-agence-immobiliere.json | non (non servie : 301 vers /secteurs/immobilier) | URL inconnue de Google | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-artisan-batiment` | c:blog/ia-artisan-batiment.json | non (non servie : 301 vers /secteurs/batiment) | hors liste | aucune | non · moy. 2,0 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-auto-hebergee-open-webui-pme` | c:blog/ia-auto-hebergee-open-webui-pme.json | oui | indexée | « open webui » (2900) | non · moy. 8,2 (5 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/ia-cabinet-comptable` | c:blog/ia-cabinet-comptable.json | non (non servie : 301 vers /secteurs/comptabilite) | indexée | aucune | non · moy. 8,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-cabinet-conseil` | c:blog/ia-cabinet-conseil.json | oui | indexée | « ia cabinet de conseil » (0) | non · moy. 26,4 (65 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/ia-e-commercant` | c:blog/ia-e-commercant.json | non (non servie : 301 vers /secteurs/e-commerce) | hors liste | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-editeur-saas` | c:blog/ia-editeur-saas.json | non (non servie : 301 vers /secteurs/startup-logiciel) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-entreprise-de-proprete` | c:blog/ia-entreprise-de-proprete.json | non (non servie : 301 vers /secteurs/services-b2b) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-entretiens-annuels-cse-rgpd` | c:blog/ia-entretiens-annuels-cse-rgpd.json | non (non servie : 301 vers /cas-usages/rh) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-equipe-commerciale` | c:blog/ia-equipe-commerciale.json | non (non servie : 301 vers /services/prospection-automatisee) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-esn` | c:blog/ia-esn.json | non (non servie : 301 vers /secteurs/esn) | indexée | aucune | non · moy. 7,6 (8 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-organisme-de-formation` | c:blog/ia-organisme-de-formation.json | non (non servie : 301 vers /secteurs/formation) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-pme-guide-complet-2026` | c:blog/ia-pme-guide-complet-2026.json | oui | indexée | « ia pme » (185) +1 | non · moy. 14,6 (95 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : notoriété |
| `/modeles-ia` | p:modeles-ia.astro | oui | hors liste | « modèles ia » (n.m.) +3 | non · aucune impression (28 j) | nouveau design (`packages/papier/textes/modeles-ia.mjs`) | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/blog/ia-pme-industrielle` | c:blog/ia-pme-industrielle.json | non (non servie : 301 vers /secteurs/industrie-logistique) | hors liste | aucune | non · moy. 17,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-pour-powerpoint-entreprise` | c:blog/ia-pour-powerpoint-entreprise.json | oui | URL inconnue de Google | « ia pour powerpoint » (n.m.) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/ia-reponse-appel-offres-pme` | c:blog/ia-reponse-appel-offres-pme.json | oui | indexée | « ia réponse appel d'offres » (n.m.) | non · moy. 5,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/ia-rh-pme` | c:blog/ia-rh-pme.json | non (non servie : 301 vers /cas-usages/rh) | hors liste | aucune | non · moy. 9,0 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-sav-pme` | c:blog/ia-sav-pme.json | non (non servie : 301 vers /cas-usages/support-sav) | hors liste | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/ia-zendesk-intercom-vs-assistant` | c:blog/ia-zendesk-intercom-vs-assistant.json | non (non servie : 301 vers /services/agent-support-client) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/impulsion-ia-2027-dialogue-social` | c:blog/impulsion-ia-2027-dialogue-social.json | non (non servie : 301 vers /ressources/guides/aides-financement-projet-ia) | hors liste | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/installer-hermes-agent-premier-agent` | c:blog/installer-hermes-agent-premier-agent.json | non (non servie : 301 vers /ressources/guides/hermes-agent) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/landing-page-qui-convertit-methode-2026` | c:blog/landing-page-qui-convertit-methode-2026.json | non (non servie : 301 vers /services/landing-pages-tunnels) | hors liste | aucune | non · moy. 11,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/limova-avis-alternative` | c:blog/limova-avis-alternative.json | oui | détectée non indexée | « limova avis » (n.m.) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/blog/logiciel-seo-ia-pme` | c:blog/logiciel-seo-ia-pme.json | oui | détectée non indexée | « logiciel seo ia » (70) +1 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/make-avis-prix` | c:blog/make-avis-prix.json | oui | détectée non indexée | « make avis » (n.m.) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/make-gestion-erreurs-ia` | c:blog/make-gestion-erreurs-ia.json | non (non servie : 301 vers /blog/workflow-erreur-n8n-ia) | URL inconnue de Google | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/meilleure-ia-pour-coder` | c:blog/meilleure-ia-pour-coder.json | non (non servie : 301 vers /ressources/comparatifs/claude-code-vs-codex-vs-vibe) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/microsoft-365-copilot-avis-prix` | c:blog/microsoft-365-copilot-avis-prix.json | oui | détectée non indexée | « copilot prix » (260) +1 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/mods-claude-code-securite-pme` | c:blog/mods-claude-code-securite-pme.json | non (non servie : 301 vers /ressources/guides/claude-code-entreprise) | indexée | aucune | non · moy. 9,3 (4 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/n8n-c-est-quoi` | c:blog/n8n-c-est-quoi.json | oui | indexée | « n8n c'est quoi » (450) +3 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/blog/openclaw-2-0-migration-changements` | c:blog/openclaw-2-0-migration-changements.json | non (non servie : 301 vers /ressources/guides/openclaw) | indexée | aucune | non · moy. 3,5 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/plafond-depense-api-ia` | c:blog/plafond-depense-api-ia.json | oui | indexée | « plafond dépense api openai » (n.m.) | non · moy. 7,9 (11 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/poc-ou-mvp-differences-pme` | c:blog/poc-ou-mvp-differences-pme.json | non (non servie : 301 vers /services/mvp-saas) | indexée | aucune | non · moy. 8,3 (3 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/questionnaire-securite-ia` | c:blog/questionnaire-securite-ia.json | oui | indexée | « questionnaire de sécurité fournisseur ia » (n.m.) +4 | oui (« répondre questionnaire sécurité client ia » p. 5,6, 16 impr.) · moy. 12,7 | inconnu (modèle essay, slots conditionnels non évalués) | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/blog/questionnaire-securite-portail-achat` | c:blog/questionnaire-securite-portail-achat.json | non (non servie : 301 vers /blog/questionnaire-securite-ia) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/questions-editeur-logiciel-fonction-ia` | c:blog/questions-editeur-logiciel-fonction-ia.json | oui | détectée non indexée | « questions fournisseur ia saas » (n.m.) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/refonte-site-seo-sans-perdre-trafic` | c:blog/refonte-site-seo-sans-perdre-trafic.json | oui | détectée non indexée | « refonte seo » (880) +1 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/registre-maitrise-ia-article-4` | c:blog/registre-maitrise-ia-article-4.json | oui | indexée | « registre maîtrise ia article 4 » (n.m.) | non · moy. 24,4 (5 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/relance-factures-impayees-automatique-pme` | c:blog/relance-factures-impayees-automatique-pme.json | oui | indexée | « relance factures impayées automatique » (n.m.) | non · moy. 8,8 (4 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/remplacer-excel-par-une-application` | c:blog/remplacer-excel-par-une-application.json | oui | détectée non indexée | « remplacer excel par une application » (n.m.) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/blog/risques-claude-pme` | c:blog/risques-claude-pme.json | oui | indexée | « risques claude pme » (30) +1 | oui (« dangers claude pme » p. 3,0, 10 impr.) · moy. 20,4 | inconnu (modèle essay, slots conditionnels non évalués) | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · rôle : notoriété |
| `/blog/saisie-automatique-factures-pme` | c:blog/saisie-automatique-factures-pme.json | non (non servie : 301 vers /ressources/guides/automatisation-comptable) | indexée | aucune | non · moy. 29,4 (58 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/securiser-openclaw-checklist` | c:blog/securiser-openclaw-checklist.json | non (non servie : 301 vers /ressources/guides/openclaw) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/seo-geo-etre-cite-par-les-ia-generatives` | c:blog/seo-geo-etre-cite-par-les-ia-generatives.json | oui | indexée | « generative engine optimization » (1600) | non · moy. 26,1 (60 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | c:blog/tableau-de-bord-pme-quelles-donnees-suivre.json | oui | indexée | « exemple de tableau de bord » (880) +6 | non · moy. 26,1 (67 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/transcription-reunions-ia-salaries` | c:blog/transcription-reunions-ia-salaries.json | oui | détectée non indexée | « ia compte rendu réunion » (200) +2 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/blog/trier-emails-entrant-claude-n8n` | c:blog/trier-emails-entrant-claude-n8n.json | oui | indexée | « trier emails claude n8n » (n.m.) | non · moy. 10,0 (1 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/veille-reglementaire-automatisee-pme` | c:blog/veille-reglementaire-automatisee-pme.json | oui | indexée | « veille réglementaire automatisée » (0) +1 | non · moy. 7,0 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/blog/webflow-vs-wordpress-vs-site-code-ia-2026` | c:blog/webflow-vs-wordpress-vs-site-code-ia-2026.json | non (non servie : 301 vers /services/webflow) | hors liste | aucune | non · moy. 7,0 (2 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/workflow-erreur-n8n-ia` | c:blog/workflow-erreur-n8n-ia.json | oui | détectée non indexée | « n8n error workflow » (10) +2 | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · texte complété le 25/12/2026 · rôle : notoriété |
| `/blog/workflow-ia-exemples-pme` | c:blog/workflow-ia-exemples-pme.json | non (non servie : 301 vers /services/systemes-operationnels-ia) | hors liste | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |

### 4.15 actualité (23)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/blog/cepd-interet-legitime-ia-lignes-directrices` | c:blog/cepd-interet-legitime-ia-lignes-directrices.json | oui | indexée | « intérêt légitime ia rgpd » (n.m.) | non · moy. 6,1 (12 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/chatgpt-skydive-mac-entreprise` | c:blog/chatgpt-skydive-mac-entreprise.json | non (non servie : 301 vers /ressources/guides/chatgpt) | URL inconnue de Google | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-artefacts-applications-bureau` | c:blog/claude-artefacts-applications-bureau.json | oui | indexée | « artefact claude » (600) +1 | non · moy. 17,4 (17 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |
| `/blog/claude-design-standalone-fermeture-14-decembre-2026` | c:blog/claude-design-standalone-fermeture-14-decembre-2026.json | oui | indexée | « claude design fermeture » (0) | non · moy. 4,6 (28 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · title, description et H1 figés jusqu'au bilan (`32-` 6.1) · rôle : conversion |
| `/blog/claude-duet-lancement-21-octobre-2026` | c:blog/claude-duet-lancement-21-octobre-2026.json | non (non servie : 301 vers /ressources/guides/claude-duet) | indexée | aucune | non · moy. 5,8 (13 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-enterprise-auto-routeur-modeles` | c:blog/claude-enterprise-auto-routeur-modeles.json | non (non servie : 301 vers /ressources/guides/quel-modele-claude-choisir) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-fable-5-2-mythos-5-2` | c:blog/claude-fable-5-2-mythos-5-2.json | non (non servie : 301 vers /ressources/guides/quel-modele-claude-choisir) | indexée | aucune | non · moy. 11,4 (34 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-managed-agents-amazon-bedrock` | c:blog/claude-managed-agents-amazon-bedrock.json | non (non servie : 301 vers /ressources/guides/claude-managed-agents) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-meetings-pme` | c:blog/claude-meetings-pme.json | non (non servie : 301 vers /blog/transcription-reunions-ia-salaries) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-opus-5-6-sonnet-5-6` | c:blog/claude-opus-5-6-sonnet-5-6.json | non (non servie : 301 vers /ressources/guides/quel-modele-claude-choisir) | URL inconnue de Google | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-projets-coordinateur-team` | c:blog/claude-projets-coordinateur-team.json | non (non servie : 301 vers /ressources/guides/claude-ia) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-sheets-whiteboards-data` | c:blog/claude-sheets-whiteboards-data.json | non (non servie : 301 vers /ressources/guides/claude-ia) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/claude-ship-pme` | c:blog/claude-ship-pme.json | oui | indexée | « claude ship » (10) | non · moy. 7,4 (7 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : conversion |
| `/blog/fiche-entreprise-chatgpt-business-hub` | c:blog/fiche-entreprise-chatgpt-business-hub.json | oui | indexée | « fiche entreprise chatgpt » (n.m.) | non · moy. 34,9 (98 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/gemini-agent-minis-workspace-pme` | c:blog/gemini-agent-minis-workspace-pme.json | oui | URL inconnue de Google | « gemini agent minis workspace » (n.m.) | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · rôle : notoriété |
| `/blog/gemini-helium-pme` | c:blog/gemini-helium-pme.json | non (non servie : 301 vers /ressources/guides/gemini) | URL inconnue de Google | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/gpt-6-2-astra-sol-pme` | c:blog/gpt-6-2-astra-sol-pme.json | non (non servie : 301 vers /modeles-ia) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/gpt-6-3-astra-pme` | c:blog/gpt-6-3-astra-pme.json | non (non servie : 301 vers /modeles-ia) | détectée non indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/hermes-agent-v0-22-modeles-locaux-connecteurs` | c:blog/hermes-agent-v0-22-modeles-locaux-connecteurs.json | non (non servie : 301 vers /ressources/guides/hermes-agent) | indexée | aucune | non · moy. 4,0 (6 impr.) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/mistral-5-nano-flash-pme` | c:blog/mistral-5-nano-flash-pme.json | non (non servie : 301 vers /ressources/guides/mistral-ai) | URL inconnue de Google | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/n8n-3-stable-migration` | c:blog/n8n-3-stable-migration.json | non (non servie : 301 vers /ressources/guides/n8n-auto-heberge-rgpd) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/n8n-self-healing-workflows` | c:blog/n8n-self-healing-workflows.json | non (non servie : 301 vers /blog/workflow-erreur-n8n-ia) | URL inconnue de Google | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |
| `/blog/plugin-make-claude` | c:blog/plugin-make-claude.json | non (non servie : 301 vers /ressources/guides/mcp-claude) | indexée | aucune | non · aucune impression (28 j) | inconnu (modèle essay, slots conditionnels non évalués) | à juger · écartable (non servie) · rôle : - |

### 4.16 landing page (LP) (7)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/lp/hub` | p:lp/index.astro + c:lp/hub.json | non (noindex dans la source (seo.noindex = true) ; robots.txt et filtre sitemap /lp/) | hors liste | aucune | non · aucune impression (28 j) | 5 | à juger · ordre atypique · rôle : conversion |
| `/lp/implementation-ia` | c:lp/implementation-ia.json | non (noindex dans la source (seo.noindex = true) ; robots.txt et filtre sitemap /lp/) | hors liste | aucune | non · aucune impression (28 j) | 11 | à juger · ordre atypique · rôle : conversion |
| `/lp/logiciel-metier` | c:lp/logiciel-metier.json | non (noindex dans la source (seo.noindex = true) ; robots.txt et filtre sitemap /lp/) | hors liste | aucune | non · aucune impression (28 j) | 11 | à juger · ordre atypique · rôle : conversion |
| `/lp/site-web-intelligent` | c:lp/site-web-intelligent.json | non (noindex dans la source (seo.noindex = true) ; robots.txt et filtre sitemap /lp/) | hors liste | aucune | non · aucune impression (28 j) | 12 | à juger · rôle : conversion |
| `/lp/systeme-acquisition` | c:lp/systeme-acquisition.json | non (noindex dans la source (seo.noindex = true) ; robots.txt et filtre sitemap /lp/) | hors liste | aucune | non · aucune impression (28 j) | 13 | à juger · rôle : conversion |
| `/lp/systeme-ia-marketing` | c:lp/systeme-ia-marketing.json | non (noindex dans la source (seo.noindex = true) ; robots.txt et filtre sitemap /lp/) | hors liste | aucune | non · aucune impression (28 j) | 13 | à juger · rôle : conversion |
| `/lp/visibilite-google-ia` | c:lp/visibilite-google-ia.json | non (noindex dans la source (seo.noindex = true) ; robots.txt et filtre sitemap /lp/) | hors liste | aucune | non · aucune impression (28 j) | 12 | à juger · rôle : conversion |

### 4.17 tarifs (2)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/tarifs` | p:tarifs.astro | oui | indexée | « tarif agence ia » (20) +1 | non · moy. 11,3 (26 impr.) | inconnu (bespoke) | à juger · rôle : conversion |
| `/tarifs/marketing-digital` | p:tarifs/marketing-digital.astro | oui | indexée | « prix site internet » (1200) +6 | non · moy. 20,7 (21 impr.) | inconnu (bespoke) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |

### 4.18 contact (1)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/contact` | p:contact.astro | oui | indexée | aucune | non · moy. 4,4 (24 impr.) | inconnu (bespoke) | à juger · rôle : conversion |

### 4.19 page audit (3)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/audit-ia-pme` | p:audit-ia-pme.astro | oui | indexée | « audit ia » (800) +2 | non · moy. 32,3 (51 impr.) | 5 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/audit-site-web-intelligent` | c:audits/audit-site-web-intelligent.json | non (non servie : 301 vers /audit-ia-pme) | hors liste | aucune | non · aucune impression (28 j) | 9 | à juger · écartable (non servie) · rôle : - |
| `/conformite-ia` | p:conformite-ia.astro + c:audits/conformite-ia.json | oui | indexée | « conformité ai act » (90) +3 | non · moy. 50,6 (61 impr.) | 11 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |

### 4.20 formation (9)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/formations/agents-ia` | c:formations/agents-ia.json | oui | indexée | « formation agent ia » (99) | non · aucune impression (28 j) | 14 | à juger · rôle : conversion |
| `/formations/automatisation` | c:formations/automatisation.json | oui | détectée non indexée | « formation automatisation » (290) +1 | non · aucune impression (28 j) | 14 | à juger · rôle : conversion |
| `/formations/chatgpt` | c:formations/chatgpt.json | oui | indexée | « formation chatgpt » (1400) +2 | non · moy. 26,0 (1 impr.) | 17 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/formations/claude` | c:formations/claude.json | oui | indexée | « formation claude » (742) +3 | non · moy. 41,2 (151 impr.) | 11 | à juger · ordre atypique · rôle : conversion |
| `/formations/claude-code` | c:formations/claude-code.json | oui | détectée non indexée | « formation claude code » (500) | non · aucune impression (28 j) | 13 | à juger · rôle : conversion |
| `/formations/ia-entreprise` | c:formations/ia-entreprise.json | oui | indexée | « formation ia entreprise » (800) +7 | non · aucune impression (28 j) | 18 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/formations/ia-hotellerie-restauration` | c:formations/ia-hotellerie-restauration.json | oui | indexée | « formation ia restaurant » (77) +1 | non · aucune impression (28 j) | 13 | à juger · rôle : conversion |
| `/formations/make` | c:formations/make.json | oui | indexée | « formation make » (720) | non · moy. 43,9 (206 impr.) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/formations/n8n` | c:formations/n8n.json | oui | indexée | « formation n8n » (800) | non · moy. 30,9 (17 impr.) | 15 | à juger · texte réécrit le 25/12/2026 · rôle : conversion |

### 4.21 agence / institutionnelle (4)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/agence` | p:agence/index.astro | oui | indexée | aucune | oui (« waimia » p. 2,3, 29 impr. ; requête de marque) · moy. 3,0 | inconnu (bespoke) | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · rôle : conversion |
| `/agence/methode` | p:agence/methode.astro | oui | indexée | aucune | oui (« waimia » p. 1,7, 19 impr. ; requête de marque) · moy. 2,4 | inconnu (bespoke) | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · rôle : conversion |
| `/manifesto` | p:manifesto.astro | oui | indexée | aucune | non · moy. 1,0 (2 impr.) | inconnu (bespoke) | à juger · rôle : conversion |
| `/technologies` | p:technologies.astro | oui | indexée | « stack ia pour pme » (0) | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : conversion |

### 4.22 auteur (équipe) (1)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/equipe/simon-beros` | p:equipe/[...slug].astro + c:authors/simon-beros.json | oui | indexée | « simon beros » (0) | non · moy. 3,0 (1 impr.) | inconnu (modèle) | à juger · rôle : conversion |

### 4.23 légale / transparence (4)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/cgv` | p:cgv.astro + c:legal/cgv.json | oui | indexée | aucune | non · moy. 3,8 (5 impr.) | inconnu (bespoke) | à juger · rôle : - |
| `/mentions-legales` | p:mentions-legales.astro + c:legal/mentions-legales.json | oui | indexée | aucune | non · moy. 6,4 (9 impr.) | inconnu (bespoke) | à juger · rôle : - |
| `/politique-confidentialite` | p:politique-confidentialite.astro + c:legal/politique-confidentialite.json | oui | indexée | aucune | non · moy. 6,0 (2 impr.) | inconnu (bespoke) | à juger · rôle : - |
| `/sources-methodologie` | p:sources-methodologie.astro | oui | indexée | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : - |

### 4.24 hub / index (12)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/actualites` | p:actualites/index.astro | oui | indexée | « claude actualité » (90) | non · moy. 8,8 (12 impr.) | inconnu (bespoke) | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/blog` | p:blog/index.astro | oui | indexée | aucune | non · moy. 24,2 (37 impr.) | inconnu (bespoke) | à juger · rôle : notoriété |
| `/cas-clients` | p:cas-clients/index.astro | oui | indexée | « réalisations ia » (0) | non · moy. 23,4 (5 impr.) | inconnu (bespoke) | à juger · rôle : conversion |
| `/cas-usages` | p:cas-usages/index.astro | oui | indexée | « cas d'usage ia en pme » (0) | non · moy. 12,5 (16 impr.) | inconnu (bespoke) | à juger · rôle : conversion |
| `/formations` | p:formations/index.astro | oui | indexée | « formation ia » (6398) +1 | oui (« waimia » p. 1,6, 12 impr. ; requête de marque) · moy. 30,1 | 7 | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · texte réécrit le 25/12/2026 · rôle : conversion |
| `/implantations` | p:implantations/index.astro | oui | détectée non indexée | « agence ia france » (170) | non · aucune impression (28 j) | inconnu (bespoke) | à juger · texte réécrit le 25/12/2026 · rôle : conversion |
| `/ressources` | p:ressources/index.astro | oui | indexée | aucune | non · moy. 17,8 (147 impr.) | inconnu (bespoke) | à juger · texte réécrit le 25/12/2026 · rôle : notoriété |
| `/ressources/comparatifs` | p:ressources/comparatifs/index.astro | oui | indexée | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : notoriété |
| `/ressources/guides` | p:ressources/guides/index.astro | oui | indexée | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : notoriété |
| `/ressources/outils` | p:ressources/outils/index.astro | oui | indexée | aucune | non · moy. 23,6 (10 impr.) | inconnu (bespoke) | à juger · rôle : notoriété |
| `/secteurs` | p:secteurs/index.astro | oui | hors liste | aucune | non · aucune impression (28 j) | nouveau design (`packages/papier/textes/index-secteurs.mjs`) | à juger · rôle : conversion |
| `/services` | p:services/index.astro | oui | indexée | « prestataire ia » (110) | oui (« waimia » p. 1,7, 25 impr. ; requête de marque) · moy. 5,4 | inconnu (bespoke) | à juger · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15) · rôle : conversion |

### 4.25 remerciement (post-conversion) (3)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/bienvenue/contact` | p:bienvenue/contact.astro | non (exclue du sitemap par le filtre d'astro.config.mjs (/lp/, /bienvenue/)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : conversion |
| `/bienvenue/livre-blanc` | p:bienvenue/livre-blanc.astro | non (exclue du sitemap par le filtre d'astro.config.mjs (/lp/, /bienvenue/)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : conversion |
| `/bienvenue/newsletter` | p:bienvenue/newsletter.astro | non (exclue du sitemap par le filtre d'astro.config.mjs (/lp/, /bienvenue/)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : conversion |

### 4.26 utilitaire (plan du site) (1)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/plan-du-site` | p:plan-du-site.astro | non (listée dans NOINDEX_SITEMAP_PATHS) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : - |

### 4.27 autre (page bespoke) (2)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/ressources/exemples-landing-pages` | p:ressources/exemples-landing-pages.astro | oui | indexée | « landing page exemple » (2200) | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : notoriété |
| `/ressources/templates-n8n` | p:ressources/templates-n8n.astro | oui | indexée | « n8n templates » (154) | non · aucune impression (28 j) | inconnu (bespoke) | à juger · rôle : notoriété |

### 4.28 fichier non routé (préfixe _) (6)

| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/_audit-site-web-intelligent` | p:_audit-site-web-intelligent.astro | non (non servie : fichier préfixé _ ignoré par Astro (p:_audit-site-web-intelligent.astro)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · écartable (non servie) · rôle : - |
| `/_expertise-claude` | p:_expertise-claude.astro | non (non servie : fichier préfixé _ ignoré par Astro (p:_expertise-claude.astro)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · écartable (non servie) · rôle : - |
| `/demonstrations/_index` | p:demonstrations/_index.astro | non (non servie : fichier préfixé _ ignoré par Astro (p:demonstrations/_index.astro)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · écartable (non servie) · rôle : - |
| `/equipe/_index` | p:equipe/_index.astro | non (non servie : fichier préfixé _ ignoré par Astro (p:equipe/_index.astro)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · écartable (non servie) · rôle : - |
| `/ressources/diagnostics/_index` | p:ressources/diagnostics/_index.astro | non (non servie : fichier préfixé _ ignoré par Astro (p:ressources/diagnostics/_index.astro)) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · écartable (non servie) · rôle : - |
| `/secteurs/_index` | p:secteurs/_index.astro | non (non servie : fichier p:secteurs/_index.astro supprimé le 25/12, commit 54d9f854) | hors liste | aucune | non · aucune impression (28 j) | inconnu (bespoke) | à juger · écartable (non servie) · rôle : - |

## 5. Constats chiffrés (section 3 bis du goal)

Chaque constat donne le chiffre, puis le calcul. Les variables citées sont celles du script de l'annexe A ; les commandes autonomes sont en annexe B.

### 5.1 Requêtes qui visent plusieurs pages (cannibalisation)

Trois chiffres distincts, car « une requête, une page » se mesure à trois endroits.

| Mesure | Valeur | Calcul |
| --- | --- | --- |
| Requêtes de `keywords.json` à deux cibles ou plus (texte identique) | 0 sur 437 | `exact_dups` : une requête a un seul champ `target`, le résultat est nul par construction (commande B1) |
| Groupes de requêtes quasi identiques (casse, accents, ordre des mots) visant des pages différentes | 3 | `norm_dups` (commande B2) |
| Requêtes suivies où GSC montre au moins 2 pages de waimia.com sur 28 jours | 4 sur 435 suivies | `cannib_gsc` : champ `cannibalisation` de `docs/seo/data/latest.json` (`keywords.rows`) |
| Requêtes suivies visibles dont la page classée n'est pas la page cible | 27 | `off_target` : `visible` et `onTarget = false` |
| Requêtes (toutes, pas seulement suivies) servies par 2 pages ou plus avec au moins 20 impressions cumulées sur 28 jours | 15 | `multi_imp` : `last28.byPageQuery` (commande B3) |

Groupes quasi identiques (requête : cible) :

- « claude entreprise » : `/services/integration-claude` ; « entreprise claude » : `/ressources/guides/claude-pme`
- « skills claude code » : `/ressources/guides/claude-skills` ; « claude code skills » : `/blog/claude-code-skills`
- « cabinet de conseil ia » : `/services/consultant-ia-claude` ; « ia cabinet de conseil » : `/blog/ia-cabinet-conseil`

Cannibalisation observée dans GSC (requêtes suivies) :

- « application métier sur mesure » (volume 880) : cible `/services/applications-internes`, pages vues par GSC `/blog/application-metier-exemples-pme`, `/services/applications-internes`
- « claude pme » (volume n.m.) : cible `/ressources/guides/claude-pme`, pages vues par GSC `/blog`, `/blog/claude-max-pme`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/claude-pme`, `/services/consultant-ia-claude`
- « risques claude pme » (volume n.m.) : cible `/blog/risques-claude-pme`, pages vues par GSC `/blog/ai-act-pme-utilisatrice-ia`, `/blog/mods-claude-code-securite-pme`, `/blog/risques-claude-pme`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/claude-pme`
- « claude team » (volume 700) : cible `/ressources/guides/claude-fonctionnalites-pme`, pages vues par GSC `/blog/claude-max-ou-team-petite-equipe`, `/blog/claude-pro-vs-team`

Requêtes les plus servies par plusieurs pages (impressions cumulées sur 28 jours) :

| Requête | Impressions | Pages (position) |
| --- | --- | --- |
| application métier sur mesure | 552 | `/blog/application-metier-exemples-pme` (25,5) ; `/services/applications-internes` (51,1) |
| waimia | 169 | `/contact` (1,5) ; `/implantations/paris` (1,5) ; `/tarifs` (1,5) ; `/formations` (1,6) ; `/agence/methode` (1,7) ; `/services` (1,7) ; `/services/systemes-operationnels-ia` (1,8) ; `/implantations/toulouse` (2,0) ; `/ressources/outils` (2,0) ; `/` (2,1) ; `/agence` (2,3) ; `/implantations/bordeaux` (2,5) |
| agence n8n toulouse | 71 | `/implantations/toulouse` (27,0) ; `/services/automatisation-n8n` (34,8) |
| application métier sur-mesure | 68 | `/blog/application-metier-exemples-pme` (23,8) ; `/services/applications-internes` (46,6) |
| application métier pme | 58 | `/blog/application-metier-exemples-pme` (24,7) ; `/services/applications-internes` (80,2) |
| conformité ai act pme | 56 | `/blog/ai-act-pme-utilisatrice-ia` (20,0) ; `/conformite-ia` (54,8) |
| diagnostic claude pme | 47 | `/ressources/guides/claude-pme` (9,0) ; `/ressources/comparatifs/claude-vs-chatgpt-pme` (29,3) ; `/services/integration-claude` (62,0) ; `/services/consultant-ia-claude` (71,4) |
| charte claude pme | 36 | `/ressources/comparatifs/claude-vs-chatgpt-pme` (14,9) ; `/blog/claude-max-pme` (16,2) ; `/blog/ai-act-pme-utilisatrice-ia` (47,0) ; `/ressources/guides/claude-pme` (47,0) ; `/blog/risques-claude-pme` (71,6) ; `/ressources/outils/charte-ia-entreprise` (95,0) |
| claude pme | 34 | `/ressources/guides/claude-pme` (16,4) ; `/blog/claude-max-pme` (17,0) ; `/ressources/comparatifs/claude-vs-chatgpt-pme` (39,3) ; `/services/consultant-ia-claude` (71,6) ; `/blog` (78,0) |
| agence automatisation workflow | 25 | `/services/systemes-operationnels-ia` (31,3) ; `/services` (40,0) |
| guide claude pme | 23 | `/ressources/guides/claude-pme` (10,9) ; `/ressources/guides/claude-fonctionnalites-pme` (62,1) ; `/ressources/guides/claude-cowork` (74,0) |
| charte claude tpe | 23 | `/blog/claude-max-pme` (13,8) ; `/blog/ai-act-pme-utilisatrice-ia` (14,1) ; `/ressources/outils/charte-ia-entreprise` (24,4) |

### 5.2 Pages indexables sans requête cible, et requêtes sans page

**124 pages indexables sur 335** (liste de production ; 126 sur 339 sur le sitemap du build, les 2 guides ajoutés n'ayant pas de requête, B8) n'ont aucune requête cible dans `keywords.json` (`indexables_sans_kw` : indexable = `oui`, jointure sur la route servie ; commande B4). Répartition :

| Type | Indexables | Sans requête cible |
| --- | --- | --- |
| accueil | 1 | 0 |
| service pilier (avec sous-services) | 11 | 1 |
| sous-service | 27 | 11 |
| service autonome (sans sous-service) | 14 | 8 |
| secteur | 14 | 11 |
| implantation | 10 | 1 |
| cas client | 13 | 13 |
| cas d'usage | 6 | 3 |
| guide | 60 | 18 |
| comparatif | 16 | 3 |
| outil / lead magnet | 10 | 8 |
| diagnostic | 1 | 0 |
| billet de blog | 100 | 20 |
| actualité | 16 | 1 |
| tarifs | 2 | 2 |
| contact | 1 | 1 |
| page audit | 2 | 0 |
| formation | 9 | 3 |
| agence / institutionnelle | 4 | 4 |
| auteur (équipe) | 1 | 1 |
| légale / transparence | 4 | 4 |
| hub / index | 11 | 9 |
| autre (page bespoke) | 2 | 2 |

- **service pilier (avec sous-services)** (1) : `/services/sequences-de-suivi`
- **sous-service** (11) : `/services/agent-qualification-leads`, `/services/agent-traitement-documents`, `/services/automatisation-reseaux-sociaux`, `/services/back-office-sur-mesure`, `/services/cold-email-b2b`, `/services/integration-mistral-ai`, `/services/lovable`, `/services/portail-client`, `/services/prospection-linkedin`, `/services/shopify`, `/services/social-selling-ia`
- **service autonome (sans sous-service)** (8) : `/services/agent-vocal-ia`, `/services/developpement-sur-mesure`, `/services/erp-crm-sur-mesure`, `/services/ia-marketing`, `/services/implementation-ia-pme`, `/services/licences-claude-team-enterprise`, `/services/systeme-acquisition`, `/services/systeme-commercial`
- **secteur** (11) : `/secteurs/comptabilite`, `/secteurs/conseil`, `/secteurs/esn`, `/secteurs/formation`, `/secteurs/immobilier`, `/secteurs/juridique`, `/secteurs/liberal-independant`, `/secteurs/rh-recrutement`, `/secteurs/services-b2b`, `/secteurs/startup-logiciel`, `/secteurs/therapeutes`
- **implantation** (1) : `/implantations/marseille`
- **cas client** (13) : `/cas-clients/amploi`, `/cas-clients/balzeo`, `/cas-clients/brow-x-professionnel`, `/cas-clients/createca`, `/cas-clients/desangles-peinture`, `/cas-clients/inbound-value`, `/cas-clients/isabelle-diaz-naturopathe`, `/cas-clients/izakaya-marrakech`, `/cas-clients/les-carnets-de-montpellier`, `/cas-clients/prototypes-internes`, `/cas-clients/sprinkable-airess`, `/cas-clients/virtuoseos`, `/cas-clients/waimia-os`
- **cas d'usage** (3) : `/cas-usages/centraliser-donnees`, `/cas-usages/generer-plus-de-leads`, `/cas-usages/standardiser-processus`
- **guide** (18) : `/ressources/guides/agent-sav-architecture`, `/ressources/guides/aides-financement-projet-ia`, `/ressources/guides/automatisation-comptable`, `/ressources/guides/chatbot-transparence-article-50`, `/ressources/guides/chatgpt`, `/ressources/guides/claude-api`, `/ressources/guides/claude-desktop`, `/ressources/guides/claude-en-panne`, `/ressources/guides/cout-projet-ia-pme`, `/ressources/guides/installer-claude-code`, `/ressources/guides/installer-n8n`, `/ressources/guides/mistral-ai`, `/ressources/guides/publicite-chatgpt`, `/ressources/guides/rgpd-agents-ia-checklist`, `/ressources/guides/roi-automatisation`, `/ressources/guides/rpa-ou-agent-ia`, `/ressources/guides/second-cerveau-entreprise`, `/ressources/guides/tutoriel-make-tri-emails-claude`
- **comparatif** (3) : `/ressources/comparatifs/formateur-ia-organisme-freelance-agence`, `/ressources/comparatifs/logiciel-gestion-chantier-btp`, `/ressources/comparatifs/meilleurs-crm-pme`
- **outil / lead magnet** (8) : `/ressources/outils/calendrier-sorties-claude`, `/ressources/outils/checklist-90-jours-claude`, `/ressources/outils/grille-audit-site-internet`, `/ressources/outils/grille-taches-a-automatiser`, `/ressources/outils/guide-achat-claude-pme`, `/ressources/outils/kit-conformite-claude-entreprise`, `/ressources/outils/pack-skills-claude-pme`, `/ressources/outils/prix-llm-pme`
- **billet de blog** (20) : `/blog/agent-ia-24-7-pme`, `/blog/agent-ia-entreprise-exemples`, `/blog/agent-ia-gratuit`, `/blog/agent-ia-vs-automatisation-classique-2026`, `/blog/applications-internes-build-vs-buy-pme`, `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil`, `/blog/automatiser-veille-claude-n8n`, `/blog/cabler-son-crm-en-10-jours`, `/blog/claude-cowork-vs-claude-code`, `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia`, `/blog/combien-coute-logiciel-metier-sur-mesure`, `/blog/dust-vs-agent-sur-mesure`, `/blog/ia-auto-hebergee-open-webui-pme`, `/blog/ia-pme-guide-complet-2026`, `/blog/ia-pour-powerpoint-entreprise`, `/blog/limova-avis-alternative`, `/blog/logiciel-seo-ia-pme`, `/blog/meilleure-ia-pour-coder`, `/blog/remplacer-excel-par-une-application`, `/blog/tableau-de-bord-pme-quelles-donnees-suivre`
- **actualité** (1) : `/blog/claude-design-standalone-fermeture-14-decembre-2026`
- **tarifs** (2) : `/tarifs`, `/tarifs/marketing-digital`
- **contact** (1) : `/contact`
- **formation** (3) : `/formations/agents-ia`, `/formations/ia-entreprise`, `/formations/ia-hotellerie-restauration`
- **agence / institutionnelle** (4) : `/agence`, `/agence/methode`, `/manifesto`, `/technologies`
- **auteur (équipe)** (1) : `/equipe/simon-beros`
- **légale / transparence** (4) : `/cgv`, `/mentions-legales`, `/politique-confidentialite`, `/sources-methodologie`
- **hub / index** (9) : `/actualites`, `/blog`, `/cas-clients`, `/cas-usages`, `/implantations`, `/ressources`, `/ressources/comparatifs`, `/ressources/guides`, `/ressources/outils`
- **autre (page bespoke)** (2) : `/ressources/exemples-landing-pages`, `/ressources/templates-n8n`

**Requêtes sans page cible** : 2 (`target = null`) : « ia recrutement bordeaux », « développement sur-mesure ».

**Cibles de `keywords.json` qui ne sont pas dans le sitemap servi** : 15 routes (le collecteur en compte 13 : `keywords.targetsMissingFromSitemap` de `latest.json`). État de chacune dans ce registre :

| Cible | État | Requêtes qui la visent |
| --- | --- | --- |
| `/blog/automatisation-processus-metiers-pme` | non (non servie : 301 vers /services/automatisations (src/data/depublished.ts)) | 1 : « automatisation des processus métiers » |
| `/blog/chatgpt-dots-europe-disponibilite` | non (non servie : 301 vers /ressources/guides/chatgpt-dots (src/data/depublished.ts) ; page absente de site-pages) | 1 : « chatgpt dots europe » |
| `/blog/chatgpt-shopping-e-commerce` | non (non servie : 301 vers /secteurs/e-commerce (src/data/depublished.ts)) | 1 : « chatgpt shopping » |
| `/blog/claude-for-manufacturing-pme` | non (non servie : 301 vers /secteurs/industrie-logistique (src/data/depublished.ts)) | 1 : « claude for manufacturing » |
| `/blog/gemini-agent-minis-workspace-pme` | inconnu (absente du sitemap GSC du 11/12, aucun noindex ni redirection trouvé à la source) ; servie dans le sitemap du build de `main` e806be08 (B8) | 1 : « gemini agent minis workspace » |
| `/blog/ia-artisan-batiment` | non (non servie : 301 vers /secteurs/batiment (src/data/depublished.ts)) | 1 : « ia artisan bâtiment » |
| `/blog/ia-e-commercant` | non (non servie : 301 vers /secteurs/e-commerce (src/data/depublished.ts)) | 1 : « ia e-commerçant » |
| `/blog/ia-pme-industrielle` | non (non servie : 301 vers /secteurs/industrie-logistique (src/data/depublished.ts)) | 1 : « ia pme industrielle » |
| `/blog/ia-sav-pme` | non (non servie : 301 vers /cas-usages/support-sav (src/data/depublished.ts)) | 1 : « ia sav pme » |
| `/blog/questionnaire-securite-portail-achat` | inconnu (absente du sitemap GSC du 11/12, aucun noindex ni redirection trouvé à la source) ; servie dans le sitemap du build de `main` e806be08 (B8) | 1 : « questionnaire sécurité portail fournisseur » |
| `/blog/workflow-ia-exemples-pme` | non (non servie : 301 vers /services/automatisations (src/data/depublished.ts)) | 1 : « workflow ia » |
| `/ressources/guides/ai-act-pme-calendrier` | non (non servie : 301 vers /blog/ai-act-pme-utilisatrice-ia (src/data/depublished.ts)) | 2 : « ai act » |
| `/ressources/guides/claude-finance-pme` | non (non servie : 301 vers /cas-usages/finance-comptabilite (src/data/depublished.ts)) | 1 : « claude finance » |
| `/ressources/guides/combien-coute-un-agent-ia-pme` | non (non servie : 301 vers /ressources/guides/cout-projet-ia-pme (src/data/depublished.ts)) | 1 : « combien coûte un agent ia » |
| `/services/agents-ia/agent-support-client` | non (route imbriquée non servie ; la page est servie à plat : `/services/agent-support-client`, oui) | 4 : « chatbot ia » |

### 5.3 Types de page sans modèle canonique

- **Modèle templates-as-data (`defineTemplate`) appelé par la route** : 5 types, 167 pages : secteur, cas client, billet de blog, actualité, landing page (LP). Quatre définitions : `sector.ts`, `case-study.ts`, `essay.ts`, `landing.ts` ; trois routes appellent `resolveTemplate` (`cas-clients`, `secteurs`, `lp`), le blog passe par `buildEssayProps` (même définition, adaptateur de rendu).
- **Modèle partiel** : outil / lead magnet (composant `EssayTemplate` pour la route dynamique, 9 pages `.astro` dédiées).
- **Aucun modèle templates-as-data** : 21 types, 210 pages : accueil, service pilier (avec sous-services), sous-service, service autonome (sans sous-service), implantation, cas d'usage, démonstration, guide, comparatif, diagnostic, tarifs, contact, page audit, formation, agence / institutionnelle, auteur (équipe), légale / transparence, hub / index, remerciement (post-conversion), utilitaire (plan du site), autre (page bespoke). Les pages composables de ces types portent leur ordre dans le champ `sections` du JSON, sans définition commune ; la recette `page-recipes.json` est un document, pas un modèle exécuté.
- **Dont types sans gabarit de `page-recipes.json`** (hors-gabarit HG ou aucun) : 15 types, 57 pages : accueil, cas d'usage, démonstration, diagnostic, tarifs, contact, page audit, formation, agence / institutionnelle, auteur (équipe), légale / transparence, hub / index, remerciement (post-conversion), utilitaire (plan du site), autre (page bespoke).
- Le gabarit interne `src/content/services/template-service-ref.json` (séquence canonique de service, ADR-003) est redirigé en 301 vers `/services` et ne sert pas de modèle exécuté.

### 5.4 Sections du catalogue jamais utilisées

Catalogue au 11/12 : 225 dossiers dans `src/sections/` (167 au 22/12/2026, commit `7eace139` : 59 types retirés par la PR #385, `project-estimator` ajouté). Deux instruments de genres différents :

1. `REAL_SECTION_USAGE` (usage dérivé des JSON de contenu et des consommateurs déclarés) : **109 types ont `count > 0`**, 116 sont à zéro ou absents (`usage_pos`).
2. Recherche du motif strict `type: 'x'` / `"type": "x"` dans le code consommateur (contenu, modèles, données de pages, routes, gabarits ; hors définitions du catalogue, manifestes, registres, recettes et fichiers générés) : 28 types absents du premier instrument y apparaissent (modèles `sector.ts`, `case-study.ts`, `landing.ts`, pages bespoke et données `*-sections.ts`).

**Jamais utilisées selon les deux instruments : 88 types sur 225** (`never`, commande B5).

<details><summary>Liste des types jamais utilisés</summary>

`about-story-split`, `agentic-terminal`, `announcement-banner`, `booking-embed`, `breadcrumb-bar`, `challenges-grid`, `comparison-pricing-callout`, `course-catalog-table`, `cta-newsletter-footer`, `cta-split-visual`, `ecosystem-partners`, `editorial-dingbat-rule`, `editorial-dropcap-prose`, `faq-cta-aside`, `faq-two-column`, `feature-accordion`, `feature-tabs`, `fit-columns`, `gallery-masonry`, `hero-academy-hub`, `hero-asymmetric-grid`, `hero-baseline-stats`, `hero-capability-band`, `hero-card-cover`, `hero-centered-band`, `hero-detail-menu`, `hero-editorial-kpi`, `hero-editorial-masthead`, `hero-full-bleed`, `hero-grid-12`, `hero-home`, `hero-liquid`, `hero-magazine-cover`, `hero-media-medallion`, `hero-numeral-cover`, `hero-offer-detail`, `hero-pillar-hub`, `hero-problem-index`, `hero-scope-minimap`, `hero-service-detail`, `hero-service-masthead`, `hero-social-proof`, `hero-split`, `hero-stack-rhythm`, `hero-summary-rail`, `hero-tech-signature`, `hero-thin-media`, `hero-trizone`, `hero-tunnel-step`, `horizontal-showcase`, `how-we-ship`, `inclusions-list`, `integrations-grid`, `journey-steps`, `learning-path-list`, `manifesto-block`, `media-bento`, `media-swap-band`, `newsletter-band`, `off-proof`, `operating-layer`, `photo-cluster`, `pricing-comparison-matrix`, `pricing-single-highlight`, `pricing-table`, `pricing-toggle`, `product-reel`, `quote-spotlight`, `scroll-gallery`, `social-proof`, `stack-cards`, `stat-counter`, `team-bio-grid`, `terminal-metrics-strip`, `terminal-mockup`, `terminal-table`, `testimonial-logo-metric`, `testimonial-metrics`, `testimonial-single-spotlight`, `testimonial-wall`, `tier-pyramid-svg`, `timeline-block`, `timeline-horizontal`, `trust-legal-section`, `tunnel-step-hero`, `tunnel-step-nav`, `welcome-section`, `why-stalls`

</details>

Par préfixe : hero 30, pricing 4, testimonial 4, terminal 3, cta 2, editorial 2, faq 2, feature 2.

Précisions mesurées : 43 types ne sont posés que sur une seule page (`used_by_one`) ; 16 chemins cités par `section-usage.generated.ts` n'existent plus sur disque (`stale_paths`, dont des `src/content/solutions/*.mdx` et des `src/components/templates/*Template.astro` introuvables) : l'usage de leurs types peut être surévalué.

Types absents du premier instrument mais émis par du code (liste) : `article-grid`, `asymmetric-services`, `case-featured-grid`, `case-spotlight`, `contact-form`, `editorial-write-feed`, `feature-comparison-grid`, `hero-form-inline`, `hero-hub-masthead`, `hero-landing`, `hero-sector`, `hover-reveal-words`, `list-index-section`, `logo-wall`, `manifesto-act`, `manifesto-statement`, `marquee-band`, `masthead-bar`, `metric-callout-band`, `metric-shift`, `provenance-chip`, `rich-text`, `spec-bar`, `stat-block`, `statement-orbit`, `tech-stack-band`, `trust-badges-band`, `used-service-callout`.

Types dont le premier instrument ne cite que des chemins disparus (usage fantôme) : 13 : `architecture-diagram`, `department-cta`, `department-stack`, `editorial-preview`, `hero-atlas`, `hero-course`, `hero-lead-magnet`, `maturity-pyramid`, `persona-attributes-grid`, `roi-band`, `services-grid`, `team-card-grid`, `use-case-index`.

### 5.5 Pages à ordre de sections atypique

**6 pages** ont un score LCS inférieur à 0,5 face à la suite de référence de leur type (formule en 1.2 ; `atyp`). Types évalués : service pilier (avec sous-services) (11 pages), sous-service (27 pages), service autonome (sans sous-service) (14 pages), implantation (10 pages), cas d'usage (6 pages), guide (60 pages), comparatif (16 pages), landing page (LP) (7 pages), formation (9 pages).

| Route | Type | Score | Types de la suite de référence absents de la page |
| --- | --- | --- | --- |
| `/formations/claude` | formation | 0,36 | decision-list, editorial-table-block, editorial-callout, related-cards-band, footer-cta-band |
| `/lp/logiciel-metier` | landing page (LP) | 0,27 | hero-centered, proof-bar, comparison-duo, feature-grid, system-flow, method-stepline, deliverables-grid, case-card-grid |
| `/lp/hub` | landing page (LP) | 0,36 | comparison-duo, system-flow, method-stepline, deliverables-grid, pricing-cards, faq-accordion |
| `/lp/implementation-ia` | landing page (LP) | 0,36 | hero-centered, proof-bar, comparison-duo, system-flow, method-stepline, deliverables-grid, case-card-grid |
| `/services/seo-geo-contenu` | service pilier (avec sous-services) | 0,46 | hero-split-media, editorial-prose, comparison-duo, decision-list, eeat-panel, footer-cta-band |
| `/services/automatisation-n8n` | sous-service | 0,42 | definition-extract, editorial-prose, comparison-duo, decision-list, case-card-grid, eeat-panel, footer-cta-band |

Score moyen par type :

| Type | Pages | Score moyen | Min | Pages sous le seuil |
| --- | --- | --- | --- | --- |
| service pilier (avec sous-services) | 11 | 0,83 | 0,46 | 1 |
| sous-service | 27 | 0,86 | 0,42 | 1 |
| service autonome (sans sous-service) | 14 | 0,65 | 0,54 | 0 |
| implantation | 10 | 0,96 | 0,75 | 0 |
| cas d'usage | 6 | 0,68 | 0,57 | 0 |
| guide | 60 | 0,83 | 0,64 | 0 |
| comparatif | 16 | 0,84 | 0,67 | 0 |
| landing page (LP) | 7 | 0,64 | 0,27 | 3 |
| formation | 9 | 0,84 | 0,36 | 1 |

### 5.6 Indexation Google des pages du sitemap

Sur 335 URL du sitemap servi (inspection du 11/12) : indexée 235, détectée non indexée 71, URL inconnue de Google 25, exclue (noindex) 3, redirection 1. Répartition des non indexées par type (`cov_by_type`) :

| Type | Dans le sitemap | Indexées | Non indexées (toutes causes) |
| --- | --- | --- | --- |
| accueil | 1 | 1 | 0 |
| service pilier (avec sous-services) | 11 | 10 | 1 |
| sous-service | 27 | 24 | 3 |
| service autonome (sans sous-service) | 14 | 8 | 6 |
| secteur | 14 | 3 | 11 |
| implantation | 10 | 10 | 0 |
| cas client | 13 | 6 | 7 |
| cas d'usage | 6 | 4 | 2 |
| guide | 60 | 38 | 22 |
| comparatif | 16 | 10 | 6 |
| outil / lead magnet | 10 | 6 | 4 |
| diagnostic | 1 | 0 | 1 |
| billet de blog | 100 | 78 | 22 |
| actualité | 16 | 10 | 6 |
| tarifs | 2 | 2 | 0 |
| contact | 1 | 1 | 0 |
| page audit | 2 | 2 | 0 |
| formation | 9 | 4 | 5 |
| agence / institutionnelle | 4 | 4 | 0 |
| auteur (équipe) | 1 | 1 | 0 |
| légale / transparence | 4 | 4 | 0 |
| hub / index | 11 | 9 | 2 |
| autre (page bespoke) | 2 | 0 | 2 |

Écart entre l'état Google et la source (ne pas l'attribuer au build courant) : `/secteurs/conseil` vu « exclue (noindex) » par Google, `seo.noindex` = false dans la source; `/secteurs/esn` vu « exclue (noindex) » par Google, `seo.noindex` = false dans la source; `/secteurs/startup-logiciel` vu « exclue (noindex) » par Google, `seo.noindex` = false dans la source; `/secteurs/therapeutes` vu « redirection » par Google, `seo.noindex` = false dans la source.

### 5.7 Pages en top 10 GSC

20 pages (définition en 1.2, `is_top10`). Elles gardent title, H1 et requête (règle 5 du goal). Détail :

| Page | Indexable | Top 10 GSC |
| --- | --- | --- |
| `/` | oui | oui (« claude ia » p. 7,3, 36 impr.) · moy. 4,7 |
| `/agence` | oui | oui (« waimia » p. 2,3, 29 impr. ; requête de marque) · moy. 3,0 |
| `/agence/methode` | oui | oui (« waimia » p. 1,7, 19 impr. ; requête de marque) · moy. 2,4 |
| `/blog/claude-extension-chrome` | non (non servie : 301 vers /ressources/guides/claude-in-chrome-entreprise (src/data/depublished.ts)) | oui (« claude extension » p. 7,1, 316 impr.) · moy. 8,6 |
| `/blog/claude-pro-vs-team` | oui | oui (« claude pro vs team » p. 8,8, 27 impr.) · moy. 7,0 |
| `/blog/questionnaire-securite-ia` | oui | oui (« répondre questionnaire sécurité client ia » p. 5,6, 16 impr.) · moy. 12,7 |
| `/blog/risques-claude-pme` | oui | oui (« dangers claude pme » p. 3,0, 10 impr.) · moy. 20,4 |
| `/cas-clients/sprinkable-airess` | oui | oui (« sprinkable » p. 9,6, 28 impr.) · moy. 14,3 |
| `/cas-usages/standardiser-processus` | oui | oui (« standardiser les opérations » p. 9,1, 14 impr.) · moy. 34,8 |
| `/formations` | oui | oui (« waimia » p. 1,6, 12 impr. ; requête de marque) · moy. 30,1 |
| `/implantations/bordeaux` | oui | oui (« waimia » p. 2,5, 24 impr. ; requête de marque) · moy. 23,5 |
| `/implantations/marseille` | oui | oui (« automatisation vocale par ia pour les entreprises marseille fr fr » p. 8,7, 19 impr.) · moy. 36,5 |
| `/implantations/strasbourg` | oui | oui (« agence llm strasbourg » p. 3,3, 68 impr.) · moy. 3,3 |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | oui | oui (« profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ? » p. 7,6, 13 impr.) · moy. 7,6 |
| `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | oui | oui (« claude duet vs dots » p. 8,1, 19 impr.) · moy. 7,2 |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | oui | oui (« quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ? » p. 6,7, 16 impr.) · moy. 30,3 |
| `/ressources/guides/claude-pme` | oui | oui (« diagnostic claude pme » p. 9,0, 18 impr.) · moy. 31,8 |
| `/services` | oui | oui (« waimia » p. 1,7, 25 impr. ; requête de marque) · moy. 5,4 |
| `/services/agents-ia` | oui | oui (« quels éditeurs proposent des agents ia pour rédiger et valider des communications client réglementées avec supervision humaine ? » p. 5,5, 11 impr.) · moy. 53,6 |
| `/services/systemes-operationnels-ia` | oui | oui (« waimia » p. 1,8, 17 impr. ; requête de marque) · moy. 22,3 |

Limite : `/services/integration-claude`, cité par le goal comme « 1re sur P04 », **ne sort pas** de cette définition (GSC 28 jours : non · moy. 21,9 (95 impr.)). Sa meilleure requête à 10 impressions ou plus est « agence intégration claude », position 19,0 (17 impr.). « 1re sur P04 » n'est donc pas reproduit par GSC sur 28 jours et vient d'une autre mesure (non relue ici). La règle des 3 semaines est levée pour tout le goal, top 10 compris (`29-goal-excellence-pages.md` §15, décision de Simon du 14/12) : la liste ci-dessus et cette page se mesurent avant et à J+28, sans gel.

6 de ces pages ne tiennent leur place que par la requête de marque « waimia » (`/agence`, `/agence/methode`, `/formations`, `/implantations/bordeaux`, `/services`, `/services/systemes-operationnels-ia`) ; 4 par une requête de 8 mots ou plus (`/implantations/marseille`, `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, `/ressources/guides/automatisation-factures-fournisseurs-pme`, `/services/agents-ia`) ; 1 page(s) ne sont plus servies (301) mais gardent leurs impressions sur l'ancienne URL.

Pages non servies (301) qui ont encore des impressions GSC sur 28 jours : 15 (`nonserved_imp`) : `/blog/claude-extension-chrome` (2178 impr., position 8,6), `/blog/claude-max-ou-team-petite-equipe` (57 impr., position 6,9), `/blog/chatgpt-shopping-e-commerce` (37 impr., position 22,9), `/blog/claude-for-manufacturing-pme` (21 impr., position 7,5), `/ressources/guides/grok` (3 impr., position 6,7), `/blog/chatbot-rh-pme` (2 impr., position 8,5), `/blog/ia-artisan-batiment` (2 impr., position 2,0), `/blog/ia-rh-pme` (2 impr., position 9,0), `/blog/webflow-vs-wordpress-vs-site-code-ia-2026` (2 impr., position 7,0), `/services/naming-et-positionnement` (1 impr., position 5,0), `/ressources/guides/ai-act-pme-calendrier` (1 impr., position 8,0), `/ressources/guides/claude-tpe` (1 impr., position 66,0).

Pages vues par GSC sur 28 jours et absentes du registre : 3 (`gsc_pages_unmatched`) : `/blog/chatgpt-dots-depuis-le-lancement`, `/blog/chatgpt-dots-europe-disponibilite`, `/services/tableau-de-bord-direction`.

### 5.8 Autres faits utiles à la stratégie

- **Pas de version EN servie** : `astro.config.mjs:134` déclare un site monolingue FR (« le miroir /en n'existe pas : /en répond 404 ») et `src/pages/` n'a aucun dossier `en/`. Les JSON portent pourtant des champs `*_en`. Les critères « hreflang FR/EN » et « FR et EN complets » de la grille (section 2 du goal) n'ont donc pas de page EN à juger tant que cette décision n'est pas levée (commande B6).
- **Pages noindex dans la source** : 31 (`seo.noindex = true`) : `/blog/automatisation-processus-metiers-pme`, `/blog/chatbot-rh-pme`, `/blog/chatgpt-shopping-e-commerce`, `/blog/claude-extension-chrome`, `/blog/claude-for-manufacturing-pme`, `/blog/claude-max-ou-team-petite-equipe`, `/blog/ia-artisan-batiment`, `/blog/ia-e-commercant`, `/blog/ia-pme-industrielle`, `/blog/ia-rh-pme`, `/blog/ia-sav-pme`, `/blog/landing-page-qui-convertit-methode-2026`, `/blog/webflow-vs-wordpress-vs-site-code-ia-2026`, `/blog/workflow-ia-exemples-pme`, `/demonstrations/site-web-intelligent`, `/lp/hub`, `/lp/implementation-ia`, `/lp/logiciel-metier`, `/lp/site-web-intelligent`, `/lp/systeme-acquisition`, `/lp/systeme-ia-marketing`, `/lp/visibilite-google-ia`, `/ressources/guides/ai-act-pme-calendrier`, `/ressources/guides/claude-finance-pme`, `/ressources/guides/claude-tpe`, `/ressources/guides/combien-coute-un-agent-ia-pme`, `/ressources/guides/deepseek`, `/ressources/guides/grok`, `/ressources/outils/score-maturite-ia`, `/secteurs/agence`, `/services/template-service-ref`.
- **Pages hors sitemap sans raison trouvée** (`inconnu`) : 2 selon l'annexe A : `/blog/gemini-agent-minis-workspace-pme`, `/blog/questionnaire-securite-portail-achat` ; absentes de la liste de production de 06:53. Raison trouvée ensuite : publication plus récente que la liste ; les deux sont dans le sitemap du build de `main` e806be08 (B8) et leur ligne de la section 4 est passée à `oui` à la main (section 6).
- **Concentration des requêtes** : pages visées par le plus de requêtes : `/services/consultant-ia-claude` (14), `/` (13), `/services/systemes-operationnels-ia` (11), `/ressources/guides/claude-fonctionnalites-pme` (11), `/services/agents-ia` (10), `/services/agent-support-client` (9).
- **Pages composables mesurées** : 188 lignes ont un tableau `sections` JSON (sections moyennes : 14,1) ; 200 pages sont rendues par modèle ou bespoke (nombre de sections inconnu).

## 6. Limites

- **Lignes écrites à la main le 11/12** (le script de l'annexe A ne les produit pas encore : il lit la liste de production de 06:53) : ajout de `/ressources/guides/ia-image-entreprise` et `/ressources/guides/ia-video-entreprise` (PR #382, JSON sans `noindex`, 16 et 15 sections) ; passage de `inconnu` à `oui` de `/blog/gemini-agent-minis-workspace-pme` et `/blog/questionnaire-securite-portail-achat`. Source : sitemap du build de `main` e806be08 (`.worktrees/audit-visuel/dist/client/sitemap-0.xml`, 339 URL, commande B8). Comptes changés à la main en conséquence : section 2 (lignes, sitemap du build, indexables, sans requête), section 3 (guide, billet de blog, actualité), en-tête de 4.10, introduction de la section 4, phrases de 5.2 et de 5.8, commande B8. Les tableaux dérivés de la section 5 (5.2 par type, 5.6, 5.7) restent ceux de l'annexe A, sur la liste de production.
- **Lignes écrites à la main le 14/12** (publications de la routine SEO des 13 et 14/12 : `git log 024e01c0..HEAD --name-status -- src/content`) : `/blog/ia-entreprise-de-proprete` (commit 6d4bcf50, 13/12) et `/ressources/guides/chatgpt-navigateur-cloud-entreprise` (commit 0b7f6d90, 14/12, 18 sections), JSON sans `noindex`, sans build : leur ligne `oui` repose sur le JSON, comme celles du 12/12 (`/blog/claude-code-gitlab-ci`, `/blog/gpt-6-3-astra-pme`). Les deux requêtes qu'elles portent, « ia entreprise de nettoyage » et « chatgpt navigateur cloud », sont dans `docs/seo/keywords.json` (441 requêtes). Les en-têtes de 4.10 et de 4.14 comptent ces deux lignes ; les sections 2 et 3 restent celles de l'annexe A et du 11/12.
- **Lignes écrites à la main le 14/12 (suite, fusion de #339)** : `/blog/dust-avis-prix`, `/blog/make-avis-prix` et `/blog/microsoft-365-copilot-avis-prix` (commit c1ca6192, JSON sans `noindex`, `publishedAt` 2026-12-07), servies depuis la fusion de la PR #339 et absentes du registre de départ ; lignes `oui` sur le JSON, sans build, comme les précédentes. Aucune des trois n'a de requête dans `docs/seo/keywords.json` : leur requête vient du H1 (32-, 2.4). L'en-tête de 4.14 compte ces trois lignes ; les sections 2 et 3 restent celles de l'annexe A et du 11/12.
- **Lignes écrites à la main le 22/12** (fusion de la PR #387 le 22/12 à 11:02:41Z, commit `7eace139`, et publications de la routine SEO du 15 au 22/12 : `git diff --name-status e8dcde4b HEAD -- src/content src/pages`) : quatorze routes ajoutées, sans build, sur le JSON sans `noindex` comme les précédentes. Six pages d'outil de la PR #387 (`/ressources/outils/grille-cadrage-agent-ia`, `/ressources/outils/modele-cahier-des-charges-application-metier`, `/ressources/outils/checklist-systeme-commercial-automatise`, `/ressources/outils/modele-tableau-de-bord-pme`, `/ressources/outils/plan-montee-en-competence-ia-equipe`, `/ressources/outils/grille-audit-visibilite-ia-geo`), une par silo qui n'avait pas de ressource propre, avec un PDF livré par e-mail ; trois billets (`/blog/data-act-changement-fournisseur-ia`, `/blog/google-workspace-agents-ia-mcp`, `/blog/ia-agence-immobiliere`) et cinq actualités (`/blog/chatgpt-skydive-mac-entreprise`, `/blog/claude-enterprise-auto-routeur-modeles`, `/blog/claude-opus-5-6-sonnet-5-6`, `/blog/gemini-helium-pme`, `/blog/mistral-5-nano-flash-pme`) publiés par la routine. Une route passe à « non servie » : `/ressources/comparatifs/n8n-vs-make-vs-zapier`, redirigée en 301 vers `/ressources/comparatifs/n8n-vs-make` le 21/12 (`src/data/depublished.ts`). Les requêtes des huit billets sont dans `docs/seo/keywords.json` (449 requêtes) ; les six outils n'en ont aucune. Le registre comptait alors, au 22/12/2026, 417 lignes, dont 359 indexables et 45 non servies ; les en-têtes de 4.11, 4.12, 4.14 et 4.15 comptent ces lignes, les sections 2 et 3 restent celles de l'annexe A et du 11/12, et « Top 10 GSC » et « Google » ne portent que la base W50 : aucune impression, page absente de la liste du 11/12.
- **Ligne écrite à la main le 23/12** (publication de la routine SEO du 23/12, commit `4f3c7019`) : `/blog/gemini-decision-2-automatisation`, billet ajouté sans build, sur le JSON sans `noindex` comme les précédents ; sa requête, « gemini decision 2 », est dans `docs/seo/keywords.json` (785 requêtes). La PR #390 (commit `b5536192`) n'ajoute ni ne retire aucune route. Le registre comptait alors, au 23/12/2026, 418 lignes, dont 360 indexables et 45 non servies ; l'en-tête de 4.14 compte celle-ci.
- **Lignes écrites à la main le 24/12** (fusion du contenu décidé le 24/12, commit `055ac82f`, et publication de la routine SEO du 24/12, commit `243f5393`) : cinq routes ajoutées, sans build, sur le JSON sans `noindex` comme les précédentes. Quatre sous-services créés au commit `68360054` (`/services/application-mobile`, `/services/site-internet-artisan`, `/services/site-internet-avocat`, `/services/site-internet-expert-comptable`, 11 sections chacun) et un billet de la routine (`/blog/impulsion-ia-2027-dialogue-social`, sans champ `type`, donc rangé en 4.14 comme `/blog/data-act-changement-fournisseur-ia`). Une route passe à « non servie » : `/cas-clients/isabelle-diaz-naturopathe`, redirigée en 301 vers `/cas-clients` (`src/data/depublished.ts`), fichier de contenu supprimé (commit `d359299e`). Les requêtes des cinq pages ajoutées sont dans `docs/seo/keywords.json` (797 requêtes). Au 24/12/2026, le registre compte 423 lignes, dont 364 indexables et 46 non servies ; les en-têtes de 4.3 et de 4.14 comptent ces lignes, celui de 4.7 compte toujours la fiche retirée.
- **Lignes écrites à la main le 25/12** (premières pages du nouveau design, PR #395) : `/secteurs`, la liste des métiers, qui redirigeait vers `/services`, et `/modeles-ia` (commit `54d9f854`). Leur texte est dans `packages/papier/textes/`, pas dans `src/content`. Les quinze pages `/secteurs/<métier>` gardent leur ligne : mêmes adresses et mêmes textes, dans le nouveau dessin (commit `c6d920c7`).
- **Ligne écrite à la main le 25/12 (suite, publication de la routine SEO du matin, commit `758ac2e2`)** : `/blog/aides-regionales-diagnostic-ia`, sans champ `type`, donc rangé en 4.14 ; sa requête, « diagnostic ia région financé », est dans `docs/seo/keywords.json` (799 requêtes). Ce matin-là, les pages indexables du registre étaient, une à une, celles du sitemap construit au commit `2bb232fe`. Même jour, tout le site passe au nouveau design (PR #397) : la colonne « Fichier source » suit. Les treize pages d'outil qui avaient leur propre fichier `.astro` passent par `src/pages/ressources/outils/[...slug].astro` ; `/formations`, `/audit-ia-pme` et `/sources-methodologie` ont leur texte dans `packages/papier/textes/`, plus dans `src/content` ; `src/pages/secteurs/_index.astro` est supprimé.
- **Fusions du 25/12 au soir** (PR #400, puis un second lot le même soir) : 104 pages passent à « non servie », chacune redirigée vers la page qui reprend son texte (`src/data/depublished.ts`). `/secteurs/agence` s'ouvre à Google. Colonnes « Indexable », « Requête cible », « Sections » et « État » refaites par script depuis le code ; « Google » depuis l'inspection du 23/12. Preuve : le sitemap construit au commit `1c317020` porte 291 adresses, les 264 indexables d'alors et les 27 pages fondues ensuite par le second lot.
- **Pages neuves du 25/12 au soir** : `/services/agence-no-code`, `/services/site-internet-restaurant`, `/implantations/bordeaux/agence-web`, `/implantations/bordeaux/consultant-seo` et `/ressources/guides/site-statique-ou-dynamique`, décidées par Simon le soir même (`29-goal-excellence-pages.md` §22), lignes `oui` sur le JSON sans `noindex`, comme les précédentes. Cinq pages de plus : 281 servies, 269 indexables. Leurs requêtes sont dans `docs/seo/keywords.json`.
- `site-pages.generated.ts` n'est pas le sitemap servi : il a été corrigé en 1.1 par recoupement avec le sitemap de production. Recompté sur le sitemap du build de `main` e806be08 (B8) : 339 URL, les 335 de la liste GSC plus 4 pages publiées le 11/12, toutes au registre (première puce).
- La liste GSC est la production à 06:53 UTC le 11/12/2026, pas le HEAD du worktree `goal-excellence` (à jour de `origin/main`) : une page fusionnée après la dernière mise en production peut manquer.
- Indexable = présence dans le sitemap (le garde `sitemapHygiene` filtre noindex, redirection et canonical) ; aucun HTML bâti n'a été relu ; seul le sitemap d'un build existant l'a été (B8). Les 2 pages « inconnu » de l'annexe A sont tranchées par lui (première puce) : il n'en reste aucune.
- GSC : 28 jours, requêtes anonymisées absentes, positions moyennes sur impressions faibles. Une page « non » top 10 peut l'être sur une fenêtre plus longue. La fenêtre n'est pas celle du « 1re sur P04 » du goal.
- Nombre de sections : compte du JSON ; la route injecte des sections (sources, tunnel, appel rapide), donc JSON différent du HTML. Pages par modèle (secteur, cas client, blog, LP) : conditions `when` des slots non évaluées, donc inconnu.
- CTA : mesuré sur le JSON (premier `cta_primary`, dernier bloc CTA) ; pages bespoke non extraites. Étape de funnel : proposition de départ, validée à l'étape 2.
- Type de page : règle mécanique (collection, imbrication, champ `type`) ; `page audit` regroupe 3 pages de la collection `audits`, dont `/conformite-ia`.
- Pack Drive du goal (P01 à P11, A01 à A11, R1, R2) et registre R3 non relus : hors du brief de l'étape 1. Les tâches ouvertes de R2 restent à reprendre à l'étape 2.
- Aucun jugement de qualité dans ce registre : « à juger » est l'état initial de chaque ligne.

## Annexe A. Scripts de production du registre

Trois fichiers, lecture seule sur le dépôt, aucune dépendance hors bibliothèque standard Python 3 et Node. Commande : `python3 build_registre.py <worktree> docs/state/30-registre-excellence.md` (les trois fichiers dans le même dossier, plus `b5.py`, dont le texte est reproduit à la commande B5 de l'annexe B).

### A.1 `build_registre.py`

```python
#!/usr/bin/env python3
"""Inventaire de départ du goal excellence : écrit docs/state/30-registre-excellence.md.
Lecture seule sur le dépôt (hors le fichier de sortie). Usage : python3 build_registre.py <worktree> <sortie.md>
Reproduit chaque chiffre du registre ; ce fichier est collé tel quel en annexe du registre."""
import json, re, os, sys, glob, subprocess, unicodedata, collections, itertools, statistics
from collections import Counter, defaultdict

ROOT = os.path.abspath(sys.argv[1])
OUT = sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)
read = lambda p: open(p, encoding='utf-8').read()
jload = lambda p: json.load(open(p, encoding='utf-8'))

def norm_path(p):
    p = re.sub(r'^https?://[^/]+', '', p).split('?')[0].split('#')[0]
    return (p.rstrip('/') or '/')

def strip_acc(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')

# ───────────────────────── 1. Sources ─────────────────────────
t = read('src/lib/site-pages.generated.ts')
j0 = t.index('= [', t.index('export const SITE_PAGES')) + 2
SITE_PAGES = json.loads(t[j0:t.index('\n];', j0) + 2])
tu = read('src/lib/section-usage.generated.ts')
j1 = tu.index('= {', tu.index('REAL_SECTION_USAGE')) + 2
USAGE = json.loads(tu[j1:tu.index('\n};', j1) + 2])
KW = jload('docs/seo/keywords.json')['keywords']
SUMMARY = jload('docs/seo/data/latest.json')
WEEK = SUMMARY['week']
GSC_PERF = jload(f'docs/seo/data/{WEEK}/gsc-performance.json')
GSC_IDX = jload(f'docs/seo/data/{WEEK}/gsc-index.json')
RECIPES = jload('src/data/page-recipes.json')['recipes']
CATALOG_DIRS = sorted(d for d in os.listdir('src/sections') if os.path.isdir(f'src/sections/{d}'))

# redirections (source → (destination, fichier:ligne))
REDIR = {}
def parse_redirs(path, label, start_pat=None):
    lines = read(path).split('\n')
    on = start_pat is None
    for n, ln in enumerate(lines, 1):
        if start_pat and re.search(start_pat, ln): on = True
        if not on: continue
        m = re.match(r"^\s+'(/[^']*)'\s*:\s*'([^']+)'", ln) or re.match(r"^\s+'(/[^']*)'\s*:\s*\{[^}]*destination:\s*'([^']+)'", ln)
        if m and '*' not in m.group(1) and m.group(1) not in REDIR:
            REDIR[m.group(1)] = (m.group(2), f'{label}:{n}')
parse_redirs('src/data/depublished.ts', 'src/data/depublished.ts', r'export const REDIRECTED_PATHS')
parse_redirs('astro.config.mjs', 'astro.config.mjs', r'^\s+redirects:\s*\{')
DEPUB_SERV = {}
for n, ln in enumerate(read('src/data/depublished.ts').split('\n'), 1):
    m = re.match(r"^\s+'?([a-z0-9-]+)'?:\s*'([a-z0-9-]+)',", ln)
    if m and n < 32: DEPUB_SERV[m.group(1)] = (m.group(2), n)
for sid, (tgt, n) in DEPUB_SERV.items():
    REDIR.setdefault(f'/services/{sid}', (f'/services/{tgt}', f'src/data/depublished.ts:{n}'))
REDIR.setdefault('/demonstrations/integration-claude', ('/services/integration-claude', 'src/data/depublished.ts'))
REDIR.setdefault('/services/template-service-ref', ('/services', 'astro.config.mjs (redirect du gabarit interne)'))
NOINDEX_SITEMAP = set(re.findall(r'"(/[^"]*)"', read('src/data/sitemap-noindex-exclude.ts').split('new Set([', 1)[1]))

# GSC
GSC_SITEMAP = {}
for r in GSC_IDX['results']:
    GSC_SITEMAP[norm_path(r['url'])] = r['coverageState']
P28 = GSC_PERF['periods']['last28']
def merge(rows_, keyf):
    """Fusionne les lignes GSC qui désignent la même page après normalisation (fragments, barre finale) : impressions et clics sommés, position moyenne pondérée."""
    acc = {}
    for r in rows_:
        k = keyf(r)
        a = acc.setdefault(k, dict(r, page=norm_path(r['page']), impressions=0, clicks=0, _pw=0.0))
        a['impressions'] += r['impressions']; a['clicks'] += r['clicks']; a['_pw'] += r['position'] * r['impressions']
    for a in acc.values():
        a['position'] = a['_pw'] / a['impressions'] if a['impressions'] else 0
    return list(acc.values())
P28_BYPAGE = merge(P28['byPage'], lambda r: norm_path(r['page']))
P28_BYPQ = merge(P28['byPageQuery'], lambda r: (norm_path(r['page']), r['query']))
BYPAGE = {r['page']: r for r in P28_BYPAGE}
BYPQ = defaultdict(list)
for r in P28_BYPQ:
    BYPQ[r['page']].append(r)

# ───────────────────────── 2. Univers de pages ─────────────────────────
def content_json(rel):
    return jload('src/content/' + rel)

rows = {}   # route servie → dict
def add(route, **kw):
    r = rows.setdefault(route, {'route': route})
    r.update(kw)
    return r

children_dirs = {os.path.splitext(os.path.basename(f))[0] for f in glob.glob('src/content/services/*') if os.path.isdir(f)}
site_files = set()
for p in SITE_PAGES:
    rt = p['route']; f = p.get('file')
    if f: site_files.add(f)
    served = rt
    note = None
    if f and p['collection'] == 'services':
        served = '/services/' + content_json(f)['slug']
        if served != rt: note = f'site-pages donne {rt}'
    add(served, collection=p['collection'], file=f, group=p['group'], editable=p['editable'],
        sp_sections=p['sections'], sp_route=rt, in_site_pages=True, sp_note=note)

# routes absentes de site-pages (fichiers de contenu sans entrée)
extras = []
for c, base in [('services', '/services/'), ('outils', '/ressources/outils/'), ('formations', '/formations/')]:
    for f in sorted(glob.glob(f'src/content/{c}/**/*.json', recursive=True)):
        rel = f[len('src/content/'):]
        if rel in site_files: continue
        d = jload(f)
        slug = os.path.splitext(os.path.basename(f))[0] if c == 'formations' else d.get('slug', os.path.splitext(os.path.basename(f))[0])
        route = '/formations' if (c == 'formations' and slug == 'index') else base + slug
        add(route, collection=c, file=rel, group='(absente de site-pages)', editable=isinstance(d.get('sections'), list),
            sp_sections=[{'type': s['type']} for s in d.get('sections', [])] if isinstance(d.get('sections'), list) else [], sp_route=None,
            in_site_pages=False, sp_note=None)
        extras.append(route)

# routes servies (sitemap GSC) absentes du registre
missing_from_registry = sorted(set(GSC_SITEMAP) - set(rows))

# ───────────────────────── 3. Type, source, sections ─────────────────────────
HUBS = {'/services', '/cas-clients', '/cas-usages', '/ressources', '/ressources/guides', '/ressources/comparatifs', '/ressources/outils',
        '/blog', '/actualites', '/implantations', '/formations'}
LEGAL = {'/cgv', '/mentions-legales', '/politique-confidentialite', '/sources-methodologie'}
INSTIT = {'/agence', '/agence/methode', '/manifesto', '/technologies'}
LEAD_PAGES_ASTRO = {r for r in glob.glob('src/pages/ressources/outils/*.astro') if '[' not in r and '/index' not in r}
LEAD_ASTRO_SLUGS = {os.path.basename(f)[:-6] for f in LEAD_PAGES_ASTRO}

def blog_type(file):
    return content_json(file).get('type')

def classify(r):
    rt, c, f = r['route'], r['collection'], r.get('file')
    base = os.path.basename(rt)
    if rt in REDIR and False: pass
    if base.startswith('_') or '/_' in rt: return 'fichier non routé (préfixe _)'
    if rt == '/': return 'accueil'
    if rt in HUBS: return 'hub / index'
    if c == 'services':
        stem = os.path.splitext(os.path.basename(f))[0]
        depth = f.count('/') - 1
        if depth >= 1: return 'sous-service'
        return 'service pilier (avec sous-services)' if stem in children_dirs else 'service autonome (sans sous-service)'
    if c == 'blog': return 'actualité' if blog_type(f) == 'actualite' else 'billet de blog'
    m = {'guides': 'guide', 'comparatifs': 'comparatif', 'outils': 'outil / lead magnet', 'diagnostics': 'diagnostic', 'audits': 'page audit',
         'demonstrations': 'démonstration', 'lp': 'landing page (LP)', 'implantations': 'implantation', 'cas-usages': "cas d'usage",
         'cases': 'cas client', 'secteurs': 'secteur', 'authors': 'auteur (équipe)', 'formations': 'formation'}
    if c in m: return m[c]
    if rt in LEGAL: return 'légale / transparence'
    if rt in INSTIT: return 'agence / institutionnelle'
    if rt == '/contact': return 'contact'
    if rt.startswith('/tarifs'): return 'tarifs'
    if rt.startswith('/bienvenue/'): return 'remerciement (post-conversion)'
    if rt == '/plan-du-site': return 'utilitaire (plan du site)'
    return 'autre (page bespoke)'

def src_file(r):
    rt, f = r['route'], r.get('file')
    if r['collection'] != 'bespoke':
        stem = rt.rsplit('/', 1)[-1]
        if r['collection'] == 'outils' and stem in LEAD_ASTRO_SLUGS:
            return f'p:ressources/outils/{stem}.astro + c:{f}'
        return 'c:' + f if f else '?'
    rel = rt.lstrip('/')
    for cand in (f'src/pages/{rel}.astro', f'src/pages/{rel}/index.astro', 'src/pages/index.astro' if rt == '/' else None):
        if cand and rel != '' and os.path.exists(cand) or (cand and rt == '/' and os.path.exists(cand)): return 'p:' + os.path.normpath(cand)[len('src/pages/'):]
    for cand in (f'src/pages/{os.path.dirname(rel)}/_{os.path.basename(rel)}.astro',):
        if os.path.exists(cand): return 'p:' + cand[len('src/pages/'):]
    if rt.startswith('/bienvenue/'):
        return f'p:bienvenue/{rel.split("/")[1]}.astro (+ c:legal/bienvenue-{rel.split("/")[1]}.json)'
    return '?'

for r in rows.values():
    r['type'] = classify(r)
    r['source'] = src_file(r)
# les pages mono-fichier legal/outils bespoke
for rt in ('/cgv', '/mentions-legales', '/politique-confidentialite', '/sources-methodologie'):
    if rt in rows: rows[rt]['source'] += f' + c:legal/{rt.lstrip("/")}.json'

# gabarits page-recipes via check-page-gabarit.mjs
res = subprocess.run(['node', os.path.join(HERE, 'gabarit.mjs'), ROOT], input=json.dumps(list(rows)), capture_output=True, text=True)
GAB = json.loads(res.stdout)
for rt, r in rows.items():
    r['gabarit'] = ','.join(GAB[rt]) if GAB[rt] else 'aucun'

# modèle templates-as-data réellement appelé (lu dans les routes)
TEMPLATE_BY_TYPE = {
    'secteur': 'oui : sectorTemplate (src/lib/templates/sector.ts, resolveTemplate dans secteurs/[...slug].astro)',
    'cas client': 'oui : caseStudyTemplate (src/lib/templates/case-study.ts, resolveTemplate dans cas-clients/[...slug].astro)',
    'landing page (LP)': 'oui : landingTemplate (src/lib/templates/landing.ts, resolveTemplate dans lp/[...slug].astro)',
    'billet de blog': 'oui : essayTemplate (src/lib/templates/essay.ts, via buildEssayProps dans blog/[...slug].astro)',
    'actualité': 'oui : essayTemplate (idem billet)',
    'outil / lead magnet': 'partiel : EssayTemplate (composant) pour [...slug].astro, 9 pages .astro dédiées ; pas de defineTemplate',
}
# sections par page
def sections_of(r):
    if r['editable']:
        seq = [s['type'] for s in r['sp_sections']]
        return seq
    return None

# ───────────────────────── 4. Mots-clés, GSC ─────────────────────────
kw_by_target = defaultdict(list)
for k in KW:
    if k['target']: kw_by_target[norm_path(k['target'])].append(k)
for lst in kw_by_target.values():
    lst.sort(key=lambda k: (k.get('priority') or 9, -(k.get('volume') or 0)))

def fr_num(x, nd=1):
    return f'{x:.{nd}f}'.replace('.', ',')

COVER_SHORT = {'Envoyée et indexée': 'indexée', 'Détectée, actuellement non indexée': 'détectée non indexée',
               'Google ne reconnaît pas cette URL': 'URL inconnue de Google', 'Exclue par la balise "noindex"': 'exclue (noindex)',
               'Page avec redirection': 'redirection'}
TOP10_MIN_IMP = 10
def top10(rt):
    qs = [q for q in BYPQ.get(rt, []) if q['position'] <= 10 and q['impressions'] >= TOP10_MIN_IMP]
    pg = BYPAGE.get(rt)
    if qs:
        q = max(qs, key=lambda q: q['impressions'])
        s = f"oui (« {q['query']} » p. {fr_num(q['position'])}, {q['impressions']} impr.{' ; requête de marque' if 'waimia' in q['query'] else ''})"
        return s + (f" · moy. {fr_num(pg['position'])}" if pg else ''), True, pg
    if pg: return f"non · moy. {fr_num(pg['position'])} ({pg['impressions']} impr.)", False, pg
    return 'non · aucune impression (28 j)', False, None

for rt, r in rows.items():
    r['kw'] = kw_by_target.get(rt, [])
    r['top10'], r['is_top10'], r['pg'] = top10(rt)
    r['cover'] = GSC_SITEMAP.get(rt)
    # indexabilité
    f = r.get('file')
    d = jload('src/content/' + f) if f and f.endswith('.json') else {}
    seo = d.get('seo') if isinstance(d.get('seo'), dict) else {}
    r['src_noindex'] = bool(seo.get('noindex'))
    if r['type'] == 'fichier non routé (préfixe _)':
        r['index'] = 'non'; r['index_why'] = f"non servie : fichier préfixé _ ignoré par Astro ({r['source']})"
    elif rt in REDIR:
        dest, where = REDIR[rt]
        r['index'] = 'non'; r['index_why'] = f'non servie : 301 vers {dest} ({where})'
    elif r['src_noindex']:
        r['index'] = 'non'; r['index_why'] = 'noindex dans la source (seo.noindex = true)' + (' ; robots.txt et filtre sitemap /lp/' if rt.startswith('/lp/') else '')
    elif rt.startswith('/lp/') or rt.startswith('/bienvenue/'):
        r['index'] = 'non'; r['index_why'] = "exclue du sitemap par le filtre d'astro.config.mjs (/lp/, /bienvenue/)"
    elif rt in NOINDEX_SITEMAP:
        r['index'] = 'non'; r['index_why'] = 'listée dans NOINDEX_SITEMAP_PATHS'
    elif rt in GSC_SITEMAP:
        r['index'] = 'oui'; r['index_why'] = 'dans le sitemap GSC du 11/12'
    else:
        r['index'] = 'inconnu'; r['index_why'] = 'absente du sitemap GSC du 11/12, aucun noindex ni redirection trouvé à la source'
    r['in_sitemap'] = rt in GSC_SITEMAP
    r['ecart'] = r['in_sitemap'] and r['index'] == 'non'

# ───────────────────────── 5. Ordres de sections ─────────────────────────
def lcs(a, b):
    m, n = len(a), len(b)
    L = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for jx in range(n):
            L[i + 1][jx + 1] = L[i][jx] + 1 if a[i] == b[jx] else max(L[i][jx + 1], L[i + 1][jx])
    return L[m][n]

def first_occ(seq):
    seen, out = set(), []
    for s in seq:
        if s not in seen: seen.add(s); out.append(s)
    return out

def consensus(seqs):
    """Types présents dans au moins 50 % des pages, triés par position relative moyenne (première occurrence)."""
    n = len(seqs); cnt = Counter(); pos = defaultdict(list)
    for seq in seqs:
        u = first_occ(seq)
        for i, ty in enumerate(u):
            cnt[ty] += 1; pos[ty].append(i / max(len(u) - 1, 1))
    keep = [ty for ty, c in cnt.items() if c / n >= 0.5]
    return sorted(keep, key=lambda ty: statistics.mean(pos[ty]))

def recipe_for(ty):
    ra = {x.get('archetype'): x for x in RECIPES}
    m = {'service pilier (avec sous-services)': 'service-g1', 'sous-service': 'service-g1', 'service autonome (sans sous-service)': 'service-g1',
         'guide': 'g7-guide-pilier', 'comparatif': 'g8-comparatif', 'implantation': 'g11-implantation', 'landing page (LP)': 'g3-landing',
         'cas client': 'g4-cas-client', 'secteur': 'g10-secteur', 'outil / lead magnet': 'g5-lead-magnet', 'billet de blog': 'g6-article',
         'actualité': 'g6-article'}
    k = m.get(ty)
    return (ra[k].get('sections') if k else None), k

ATYP_SEUIL = 0.5
served = lambda r: not r['index_why'].startswith('non servie')  # pages réellement servies (hors 301 et fichiers non routés)
by_type = defaultdict(list)
for r in rows.values(): by_type[r['type']].append(r)
CONS = {}
for ty, lst in by_type.items():
    seqs = [sections_of(r) for r in lst if served(r)]
    seqs = [s for s in seqs if s]
    if len(seqs) >= 5:
        CONS[ty] = consensus(seqs)
for r in rows.values():
    seq = sections_of(r)
    r['seq'] = seq
    r['n_sections'] = None
    if seq is not None:
        r['n_sections'] = len(seq)
        c = CONS.get(r['type'])
        if c and seq and served(r):
            r['lcs_score'] = lcs(first_occ(seq), c) / len(c)
            r['atypique'] = r['lcs_score'] < ATYP_SEUIL
        else:
            r['lcs_score'] = None; r['atypique'] = None
    else:
        r['lcs_score'] = None; r['atypique'] = None

# modèles : séquences de slots lues dans le code
def parse_template(path, var):
    s = read(path)
    s = s[s.index(f'export const {var}'):]
    segs = re.split(r"\n\s{4,6}id: '([^']+)',", '\n' + s)
    out = []
    for i in range(1, len(segs) - 1, 2):
        sid, body = segs[i], segs[i + 1]
        types = []
        for m in re.finditer(r"type: '([a-z0-9-]+)'|slot: '([a-z0-9-]+)'", body):
            ty = m.group(1) or ('slot:' + m.group(2))
            if ty not in types: types.append(ty)
        out.append((sid, types, 'when:' in body))
    return out
TPL = {
    'secteur': parse_template('src/lib/templates/sector.ts', 'sectorTemplate'),
    'cas client': parse_template('src/lib/templates/case-study.ts', 'caseStudyTemplate'),
    'billet de blog': parse_template('src/lib/templates/essay.ts', 'essayTemplate'),
}
lp_src = read('src/lib/templates/landing.ts')
TPL['landing page (LP)'] = [(m.group(1), re.findall(r"'([a-z0-9-]+)'", m.group(2)), False) for m in
                            re.finditer(r"\{ id: '([a-z]+)', rang: \d+,[^\n]*?types: \[([^\]]*)\]", lp_src)]
TPL['actualité'] = TPL['billet de blog']

# ───────────────────────── 6. CTA observé ─────────────────────────
def cta_of(r):
    f = r.get('file')
    if not f or not f.endswith('.json') or not r['editable']: return None
    d = jload('src/content/' + f)
    first = last = None
    for s in d['sections']:
        cp = s.get('cta_primary')
        if cp and not first: first = (cp.get('label_fr'), cp.get('href'))
    for s in reversed(d['sections']):
        if s['type'] in ('footer-cta-band', 'cta-final', 'cta-band', 'cta-form-inline', 'contact-form', 'lead-capture-band'):
            if s.get('buttons'): last = (s['buttons'][0].get('label_fr'), s['buttons'][0].get('href'))
            elif s.get('cta_primary'): last = (s['cta_primary'].get('label_fr'), s['cta_primary'].get('href'))
            elif s.get('cta'): last = (s['cta'].get('label_fr'), s['cta'].get('href'))
            else: last = ('(formulaire : ' + s['type'] + ')', None)
            break
    return first, last
for r in rows.values(): r['cta'] = cta_of(r)

# ───────────────────────── 7. Catalogue : usage des sections ─────────────────────────
usage_pos = {ty for ty, s in USAGE.items() if s['count'] > 0}
usage_paths = {p for s in USAGE.values() for p in s['pages']}
stale_paths = sorted(p for p in usage_paths if p.startswith('src/') and not os.path.exists(p))
# instrument de second genre : motif strict `type: 'x'` ou `"type": "x"` dans le code CONSOMMATEUR (contenu, modèles, données de pages,
# routes, gabarits). Exclus : définitions du catalogue (src/sections, src/components/sections, manifestes DS, registres, recettes, démos).
EXCL = ('section-quickref', 'ds-section-manifest', 'ds-registry', 'page-recipes', 'library-manifest', 'mcp-manifest', 'section-demos', 'catalog.generated')
corpus_files = []
for pat in ['src/content/**/*.json', 'src/data/**/*.ts', 'src/data/**/*.json', 'src/lib/**/*.ts', 'src/pages/**/*.astro', 'src/pages/**/*.ts',
            'src/components/templates/*.astro', 'src/components/ui/organisms/**/*.astro', 'src/layouts/*.astro']:
    for f in glob.glob(pat, recursive=True):
        if '.generated.' in f or any(x in f for x in EXCL) or f.startswith('src/lib/section-'): continue
        corpus_files.append(f)
corpus = {f: read(f) for f in corpus_files}
def strict_hits(ty):
    pats = [f'"type": "{ty}"', f'"type":"{ty}"', f"type: '{ty}'", f'type: "{ty}"', f'type="{ty}"', f"type='{ty}'"]
    return [f for f, txt in corpus.items() if any(p in txt for p in pats)]
def admitted_hits(ty):
    return [f for f, txt in corpus.items() if f == 'src/lib/templates/landing.ts' and f"'{ty}'" in txt]
never = []
only_unserved = []
cat_rows = []
for ty in CATALOG_DIRS:
    h = strict_hits(ty)
    adm = admitted_hits(ty)
    in_usage = ty in usage_pos
    cat_rows.append((ty, in_usage, h, adm))
    if not in_usage and not h and not adm: never.append(ty)
    elif not in_usage and (h or adm): only_unserved.append((ty, h, adm))
usage_only_unserved = [ty for ty in usage_pos if not [p for p in USAGE[ty]['pages'] if p.startswith('/') or (p.startswith('src/') and os.path.exists(p) and not p.startswith('src/content/solutions'))]]
used_by_one = [ty for ty in usage_pos if len(USAGE[ty]['pages']) == 1]
catalog_not_dir = sorted(set(USAGE) - set(CATALOG_DIRS))

# ───────────────────────── 8. Constats mots-clés ─────────────────────────
kw_q = Counter(k['query'].strip().lower() for k in KW)
exact_dups = [q for q, c in kw_q.items() if c > 1]
norm_groups = defaultdict(list)
for k in KW:
    key = ' '.join(sorted(strip_acc(k['query'].lower()).replace('-', ' ').replace("'", ' ').split()))
    norm_groups[key].append(k)
norm_dups = {key: g for key, g in norm_groups.items() if len(g) > 1 and len({k['target'] for k in g}) > 1}
kw_rows = SUMMARY['keywords']['rows']
cannib_gsc = [r for r in kw_rows if isinstance(r.get('cannibalisation'), list) and len(r['cannibalisation']) >= 2]
off_target = [r for r in kw_rows if r.get('visible') and r.get('onTarget') is False]
# requêtes servies par ≥ 2 pages (byPageQuery, 28 j)
q_pages = defaultdict(list)
for r in P28_BYPQ: q_pages[r['query']].append(r)
multi = {q: v for q, v in q_pages.items() if len(v) >= 2}
multi_imp = sorted(((q, v) for q, v in multi.items() if sum(x['impressions'] for x in v) >= 20), key=lambda kv: -sum(x['impressions'] for x in kv[1]))
targets_not_served = sorted({norm_path(k['target']) for k in KW if k['target']} - set(rows) )
targets_not_in_sitemap = sorted({norm_path(k['target']) for k in KW if k['target']} - set(GSC_SITEMAP))
targets_nonservie = [t_ for t_ in targets_not_in_sitemap if t_ in rows and rows[t_]['index'] == 'non']
kw_no_target = [k['query'] for k in KW if not k['target']]
per_page_kw = Counter({rt: len(v) for rt, v in kw_by_target.items()})

# ───────────────────────── 9. Rendu ─────────────────────────
def esc(s):
    return str(s).replace('|', '\\|').replace('\n', ' ')
FUNNEL = {
    'accueil': 'découverte', 'hub / index': 'découverte', 'billet de blog': 'découverte', 'actualité': 'découverte',
    'guide': 'découverte puis considération', 'comparatif': 'considération', 'outil / lead magnet': 'découverte (lead magnet)',
    'diagnostic': 'considération', 'service pilier (avec sous-services)': 'considération', 'sous-service': 'considération',
    'service autonome (sans sous-service)': 'considération', 'secteur': 'considération', 'implantation': 'considération',
    'cas client': 'considération (preuve)', "cas d'usage": 'considération', 'démonstration': 'considération',
    'formation': 'considération', 'page audit': 'décision', 'tarifs': 'décision', 'contact': 'décision', 'landing page (LP)': 'décision',
    'agence / institutionnelle': 'considération', 'auteur (équipe)': 'considération (confiance)',
    'légale / transparence': 'hors funnel', 'remerciement (post-conversion)': 'service après', 'utilitaire (plan du site)': 'hors funnel',
    'autre (page bespoke)': 'à décider', 'fichier non routé (préfixe _)': 'sans objet (non servie)',
}
TYPE_ORDER = ['accueil', 'service pilier (avec sous-services)', 'sous-service', 'service autonome (sans sous-service)', 'secteur', 'implantation',
              'cas client', "cas d'usage", 'démonstration', 'guide', 'comparatif', 'outil / lead magnet', 'diagnostic', 'billet de blog', 'actualité',
              'landing page (LP)', 'tarifs', 'contact', 'page audit', 'formation', 'agence / institutionnelle', 'auteur (équipe)',
              'légale / transparence', 'hub / index', 'remerciement (post-conversion)', 'utilitaire (plan du site)', 'autre (page bespoke)',
              'fichier non routé (préfixe _)']
for ty in by_type: assert ty in TYPE_ORDER, ty

def cta_summary(lst):
    firsts = Counter(); lasts = Counter()
    for r in lst:
        if r['cta']:
            fi, la = r['cta']
            if fi: firsts[(fi[0], fi[1])] += 1
            if la: lasts[(la[0], la[1])] += 1
    n = sum(1 for r in lst if r['cta'])
    if not n: return None
    def top(c):
        by_href = Counter(); label = {}
        for (a, b), k in c.items():
            by_href[b] += k; label.setdefault(b, Counter())[a] += k
        return '; '.join(f'{b or "formulaire sans lien"} ({k})' for b, k in by_href.most_common(2)) or 'aucun'
    return f'JSON de {n} pages sur {len(lst)} : 1er cta_primary du hero vers {top(firsts)} · dernier bloc CTA vers {top(lasts)}'
TPL_CTA = {
    'secteur': 'modèle : footer-cta-band, bouton « ctaPrimary_fr » vers /contact?offer=audit-ia-pme&intent=audit (sector.ts, section `cta`)',
    'cas client': 'modèle : footer-cta-band, « Réserver mon audit gratuit » vers /contact?offer=audit-ia-pme&intent=audit + bouton vers /audit-ia-pme (case-study.ts, section `footer-cta`)',
    'billet de blog': 'modèle : cta-band final vers /contact?offer=audit-ia-pme&intent=audit (essay.ts, section `cta`) ; lead magnet en milieu selon `lead_magnet` et `cta_intent`',
    'actualité': 'idem billet de blog',
    'landing page (LP)': "emplacement `formulaire` obligatoire (contact-form, cta-form-inline, cta-final ou footer-cta-band) selon le JSON",
}

def route_cell(rt):
    return f'`{rt}`'

PAGES_ORDER = sorted(rows.values(), key=lambda r: (TYPE_ORDER.index(r['type']), r['route']))

def sections_cell(r):
    if r['n_sections'] is not None: return str(r['n_sections'])
    ty = r['type']
    if ty in TPL: return 'inconnu (modèle ' + {'secteur': 'sector', 'cas client': 'case-study', 'billet de blog': 'essay', 'actualité': 'essay', 'landing page (LP)': 'landing'}[ty] + ', slots conditionnels non évalués)'
    if r['collection'] == 'outils' or ty == 'auteur (équipe)': return 'inconnu (modèle)'
    return 'inconnu (bespoke)'

def kw_cell(r):
    if not r['kw']: return 'aucune'
    k = r['kw'][0]
    return f"« {k['query']} » ({k.get('volume') if k.get('volume') is not None else 'n.m.'})" + (f" +{len(r['kw']) - 1}" if len(r['kw']) > 1 else '')

def index_cell(r):
    if r['index'] == 'oui':
        e = ''
        return 'oui'
    return f"{r['index']} ({r['index_why']})"

def google_cell(r):
    c = r['cover']
    return COVER_SHORT.get(c, c) if c else 'hors liste'

def etat_cell(r):
    s = 'à juger'
    if r['index'] == 'non' and r['index_why'].startswith('non servie'): s += ' · écartable (non servie)'
    if r['atypique']: s += ' · ordre atypique'
    if r['is_top10']: s += ' · top 10 : mesure GSC avant et à J+28, non gelée (`29-` §15)'
    return s

# ── statistiques clés
N_ROWS = len(rows)
N_SP = len(SITE_PAGES)
n_ghost = sum(1 for r in rows.values() if r['type'] == 'fichier non routé (préfixe _)')
n_redir = sum(1 for r in rows.values() if r['index'] == 'non' and r['index_why'].startswith('non servie : 301'))
n_oui = sum(1 for r in rows.values() if r['index'] == 'oui')
n_non = sum(1 for r in rows.values() if r['index'] == 'non')
n_inc = sum(1 for r in rows.values() if r['index'] == 'inconnu')
n_top10 = sum(1 for r in rows.values() if r['is_top10'])
n_top10_idx = sum(1 for r in rows.values() if r['is_top10'] and r['index'] == 'oui')
n_top10_moy = sum(1 for r in rows.values() if r['pg'] and r['pg']['position'] <= 10)
ecarts = [r for r in rows.values() if r['ecart']]
indexables_sans_kw = [r for r in rows.values() if r['index'] == 'oui' and not r['kw']]
idx_by_type = Counter(r['type'] for r in rows.values() if r['index'] == 'oui')
nokw_by_type = Counter(r['type'] for r in indexables_sans_kw)
atyp = [r for r in rows.values() if r['atypique']]
gsc_pages_unmatched = sorted(p for p in BYPAGE if p not in rows)
divergent = [r for r in rows.values() if r.get('sp_note')]

L = []
w = L.append
w('# Registre d\'excellence : inventaire de départ (étape 1 du goal)')
w('')
w('Date : 11/12/2026. Source du goal : `docs/state/29-goal-excellence-pages.md`. Ce registre est l\'inventaire de départ ; il ne porte aucun jugement de qualité (le juge de la section 3 du goal le fera). Toutes les valeurs sont mesurées par le script de l\'annexe A ; une valeur introuvable est écrite « inconnu » avec sa raison.')
w('')
w('## 1. Sources lues et méthode')
w('')
w('| Source | Usage | Limite |')
w('| --- | --- | --- |')
w(f'| `src/lib/site-pages.generated.ts` | {N_SP} routes, fichier source, sections des pages composables | Ce n\'est pas le sitemap servi. Quatre défauts mesurés, corrigés ici (section 1.1). |')
w('| `src/lib/section-usage.generated.ts` | usage réel des types de section | Contient des chemins qui n\'existent plus (section 5.5). |')
w('| `src/content/**/*.json`, `src/pages/**` | titres, `seo.noindex`, ordre des `sections`, type du billet de blog | `body_sections` des billets : une seule section `editorial-prose`, sans ordre à mesurer. |')
w('| `src/lib/templates/*.ts`, `packages/ds-kernel/src/templates/` | modèles templates-as-data (séquences de slots) | Les conditions `when` des slots ne sont pas évaluées : nombre de sections inconnu pour les pages rendues par modèle. |')
w('| `src/data/page-recipes.json` et `scripts/check-page-gabarit.mjs` | gabarits G1 à G11, hors-gabarit (HG) | Le motif de route fait foi, pas le contenu. |')
w('| `docs/seo/keywords.json` | requête cible par URL (champ `target`) | 437 lignes, une seule cible par requête ; volumes Semrush d\'octobre 2026. |')
w(f'| `docs/seo/data/{WEEK}/gsc-index.json` | liste des URL du sitemap servi en production le 11/12/2026 à 06:53 UTC (335 URL) et état d\'indexation Google | C\'est la production, pas le HEAD du worktree : 4 URL apparues en première vue ce jour-là ne sont pas encore dans la liste (`changes.firstSeen`). |')
w(f'| `docs/seo/data/{WEEK}/gsc-performance.json` | positions GSC sur 28 jours (2026-11-11 au 2026-12-08), par page et par couple (page, requête) | Les requêtes anonymisées par Google manquent ; `byPageQuery` compte {len(P28["byPageQuery"])} lignes, sous le plafond de 25 000 lignes du collecteur (`scripts/seo-routine/gsc-performance.mjs:13`), donc non tronqué. |')
w('| `src/data/depublished.ts`, `astro.config.mjs` (`redirects`), `src/data/sitemap-noindex-exclude.ts` | redirections 301, pages exclues du sitemap | Seules les sources exactes sont lues, pas les motifs à joker. |')
w('')
w('Le pack Drive du goal (P01 à P11, annexes, R1, R2) n\'est pas relu ici : hors du brief de cette étape. Un `dist/` du dépôt principal existe mais date du 11/11/2026 (277 URL) : il n\'est pas utilisé.')
w('')
w('### 1.1 Corrections apportées à `site-pages.generated.ts`')
w('')
w('La clé de chaque ligne est la route réellement servie. Le sitemap servi (GSC) a servi d\'arbitre.')
w('')
w(f'1. **{len(divergent)} sous-services imbriqués** : le générateur compose la route avec le chemin du fichier (`/services/agents-ia/agent-support-client`), alors que Astro utilise le champ `slug` comme identifiant et sert `/services/agent-support-client` (les {sum(1 for r in divergent if r["route"] in GSC_SITEMAP)} routes plates concernées présentes dans le sitemap GSC). Le commentaire du générateur (`scripts/gen-site-pages.mjs:20-27`) décrit l\'inverse.')
w(f'2. **{n_ghost} routes fantômes** : fichiers `src/pages/**/_*.astro` (préfixe `_` ignoré par Astro), absents du sitemap : {", ".join("`" + r["route"] + "`" for r in sorted(rows.values(), key=lambda r: r["route"]) if r["type"] == "fichier non routé (préfixe _)")}.')
w(f'3. **{len(extras)} routes absentes de site-pages** ajoutées depuis `src/content/` (dont {sum(1 for e in extras if e in REDIR)} non servies, 301) : {", ".join("`" + e + "`" for e in sorted(extras))}.')
w(f'4. **Routes redirigées en 301** listées comme des pages : {n_redir} lignes (sources : `src/data/depublished.ts` et `astro.config.mjs`, ligne citée dans chaque cellule). Elles gardent leur ligne avec la raison.')
w('')
w('### 1.2 Méthode de comptage')
w('')
w('- **Type de page** : règle de `classify()` dans l\'annexe A, à partir de la collection et de l\'imbrication du fichier (pilier = fichier de premier niveau qui a un dossier d\'enfants ; sous-service = fichier imbriqué ; billet ou actualité selon le champ `type` du JSON). Gabarit : `matchGabarits` de `scripts/check-page-gabarit.mjs`.')
w('- **Indexable** : `oui` = l\'URL est dans le sitemap servi (l\'intégration `sitemapHygiene` retire noindex, redirections et canonical divergents). `non` = raison trouvée hors sitemap (noindex de la source, redirection, filtre `/lp/` ou `/bienvenue/`, fichier non routé), raison citée. `inconnu` = hors sitemap sans raison trouvée ; ne pas lire « hors sitemap » comme « noindex » (la règle P4 de `sitemap-hygiene.mjs` sort du sitemap des actualités qui restent indexables).')
w(f'- **Top 10 GSC** : au moins un couple (page, requête) de `last28.byPageQuery` avec position ≤ 10 et au moins {TOP10_MIN_IMP} impressions (seuil de `docs/seo/ROUTINE.md`). La position moyenne de la page est donnée à part : elle mélange toutes ses requêtes.')
w('- **Requête cible** : `target` de `keywords.json`, joint sur la route servie ; la requête affichée est la plus prioritaire (priorité 1 d\'abord, puis volume), `+N` = autres requêtes de la page, `n.m.` = volume non mesuré.')
w('- **Nombre de sections** : pages composables = longueur du tableau `sections` du JSON (la route y ajoute sources, tunnel et appel rapide : JSON différent du HTML) ; pages rendues par modèle ou bespoke = `inconnu` avec la raison.')
w(f'- **Ordre atypique** : pour chaque type de page de 5 pages composables servies ou plus, suite de référence = types de section présents dans au moins 50 % des pages du type, triés par position relative moyenne. Score d\'une page = LCS(types de la page dans l\'ordre de première occurrence, suite de référence) / longueur de la suite de référence. Atypique si score < {str(ATYP_SEUIL).replace('.', ',')}. Un seuil et une formule, aucun jugement : le juge décide de ce que l\'écart signifie.')
w('- **Colonne « Google »** : `coverageState` de l'inspection du 23/12/2026 (celle du 11/12 dans les constats de la section 5) ; un état « noindex » ou « redirection » est celui du dernier crawl de Google, pas l\'état courant du build.')
w('- **Source** : `c:` = `src/content/`, `p:` = `src/pages/`.')
w('')
w('## 2. Chiffres clés')
w('')
w('| Mesure | Valeur |')
w('| --- | --- |')
w(f'| Routes dans `site-pages.generated.ts` | {N_SP} |')
w(f'| Lignes du registre (routes corrigées, fantômes et redirigées comprises) | {N_ROWS} |')
w(f'| Types de page (lignes du tableau 3, fantômes exclus) | {len(by_type) - (1 if "fichier non routé (préfixe _)" in by_type else 0)} |')
w(f'| URL du sitemap servi (production, 11/12) | {len(GSC_SITEMAP)} ({len(GSC_SITEMAP) - len([p for p in GSC_SITEMAP if p in rows])} absentes du registre) |')
w(f'| Pages indexables : `oui` / `non` / `inconnu` | {n_oui} / {n_non} / {n_inc} |')
w(f'| Dont `non` parce que non servies (fantômes + 301) | {n_ghost + n_redir} |')
w(f'| Pages en top 10 GSC (définition ci-dessus) | {n_top10} ({n_top10_idx} indexables) ; {n_top10_moy} pages ont une position moyenne ≤ 10 |')
w(f'| Pages indexables sans requête cible | {len(indexables_sans_kw)} sur {n_oui} |')
w(f'| Requêtes de `keywords.json` ciblant plusieurs pages | 0 (exact) ; {len(norm_dups)} groupes après normalisation ; {len(cannib_gsc)} requêtes à cannibalisation observée dans GSC |')
w(f'| Types de section du catalogue / jamais utilisés (deux instruments) | {len(CATALOG_DIRS)} / {len(never)} |')
w(f'| Pages à ordre de sections atypique | {len(atyp)} |')
w('')

# ── Tableau types
w('## 3. Types de page (modèles)')
w('')
w('Colonnes : **Modèle t-a-d** = modèle templates-as-data (`defineTemplate`) réellement appelé par la route ; **Gabarit** = recette `src/data/page-recipes.json` rattachée par `matchGabarits` ; **Funnel** et **CTA** : l\'étape est une proposition à valider à l\'étape 2 du goal, le CTA est celui observé dans les sources.')
w('')
w('| Type | Pages (dont indexables) | Source | Modèle t-a-d | Gabarit | Ordre de sections le plus fréquent (début) | Funnel (proposé) | CTA principal observé | État |')
w('| --- | --- | --- | --- | --- | --- | --- | --- | --- |')
SRC_BY_TYPE = {
    'accueil': 'p:index.astro (bespoke)', 'hub / index': 'p: hubs `index.astro` et `_index.astro` (bespoke)',
    'billet de blog': 'c:blog (132 JSON) via p:blog/[...slug].astro', 'actualité': 'c:blog (champ type = actualite)',
    'guide': 'c:guides via p:ressources/guides/[...slug].astro', 'comparatif': 'c:comparatifs', 'outil / lead magnet': 'c:outils + 9 p:ressources/outils/*.astro',
    'diagnostic': 'c:diagnostics', 'service pilier (avec sous-services)': 'c:services (fichier de 1er niveau avec dossier)', 'sous-service': 'c:services (fichier imbriqué)',
    'service autonome (sans sous-service)': 'c:services (fichier de 1er niveau)', 'secteur': 'c:secteurs', 'implantation': 'c:implantations',
    'cas client': 'c:cases via p:cas-clients/[...slug].astro', "cas d'usage": 'c:cas-usages', 'démonstration': 'c:demonstrations', 'formation': 'c:formations',
    'page audit': 'c:audits (routes à la racine)', 'landing page (LP)': 'c:lp via p:lp/[...slug].astro', 'tarifs': 'p:tarifs.astro, p:tarifs/marketing-digital.astro',
    'contact': 'p:contact.astro', 'agence / institutionnelle': 'p:agence/*.astro, manifesto, technologies', 'auteur (équipe)': 'c:authors via p:equipe/[...slug].astro',
    'légale / transparence': 'p:*.astro + c:legal', 'remerciement (post-conversion)': 'p:bienvenue/*.astro + c:legal', 'utilitaire (plan du site)': 'p:plan-du-site.astro',
    'autre (page bespoke)': 'p:ressources/*.astro', 'fichier non routé (préfixe _)': 'p:**/_*.astro',
}
def seq_head(ty, lst):
    if ty in TPL:
        return 'modèle : ' + ' > '.join(sid for sid, _, _ in TPL[ty][:7]) + ' …'
    if ty in CONS: return ' > '.join(CONS[ty][:7]) + (' …' if len(CONS[ty]) > 7 else '')
    seqs = [r['seq'] for r in by_type[ty] if r['seq']]
    if seqs: return f'n < 5 pages composables ({len(seqs)}), pas de suite de référence'
    return 'inconnu (page bespoke, sections non introspectées)'
TYPE_STATS = {}
for ty in TYPE_ORDER:
    lst = by_type.get(ty)
    if not lst: continue
    nidx = sum(1 for r in lst if r['index'] == 'oui')
    gabs = Counter(r['gabarit'] for r in lst)
    gcell = ', '.join(f'{g} ({c})' if len(gabs) > 1 else g for g, c in gabs.most_common())
    tpl = TEMPLATE_BY_TYPE.get(ty, 'non')
    cta = TPL_CTA.get(ty) or cta_summary(lst) or 'inconnu (page bespoke, boutons non extraits)'
    TYPE_STATS[ty] = dict(n=len(lst), nidx=nidx, tpl=tpl, gab=gcell)
    w(f'| {esc(ty)} | {len(lst)} ({nidx}) | {esc(SRC_BY_TYPE[ty])} | {esc(tpl)} | {esc(gcell)} | {esc(seq_head(ty, lst))} | {FUNNEL[ty]} | {esc(cta)} | à juger |')
w('')
w('### 3.1 Ordres de section par type (détail)')
w('')
w('**Types rendus par un modèle** (séquence fixe lue dans `src/lib/templates/`, `~` = slot conditionnel) :')
w('')
for ty in ['secteur', 'cas client', 'billet de blog', 'landing page (LP)']:
    parts = []
    for sid, types, cond in TPL[ty]:
        parts.append(('~' if cond else '') + sid + (f' [{", ".join(types[:3])}]' if types and ty != 'landing page (LP)' else (f' [{", ".join(types)}]' if types else '')))
    w(f'- **{ty}** ({len(TPL[ty])} slots) : ' + ' > '.join(parts))
w('- **actualité** : même modèle que le billet de blog.')
w('')
w('**Types composables** (pages servies seulement ; suite de référence = types présents dans au moins 50 % des pages ; « séquences » = nombre de suites distinctes ; « exacte » = pages partageant la suite la plus fréquente ; « LCS recette » = score moyen face à la recette de `page-recipes.json`) :')
w('')
for ty in TYPE_ORDER:
    if ty not in CONS: continue
    lst = [r for r in by_type[ty] if r['seq'] and served(r)]
    sc = Counter(tuple(r['seq']) for r in lst)
    top_seq, top_n = sc.most_common(1)[0]
    rec, rid = recipe_for(ty)
    rtxt = ''
    if rec:
        scores = [lcs(first_occ(r['seq']), first_occ(rec)) / len(first_occ(rec)) for r in lst]
        rtxt = f' ; LCS recette `{rid}` : {fr_num(statistics.mean(scores), 2)} en moyenne'
    w(f'- **{ty}** ({len(lst)} pages, {len(sc)} séquences, exacte la plus fréquente : {top_n} page(s){rtxt}) : ' + ' > '.join(CONS[ty]))
w('')
w('Types composables de moins de 5 pages (pas de suite de référence ; suites distinctes, avec le nombre de pages) :')
w('')
for ty in TYPE_ORDER:
    if ty in by_type and ty not in CONS and ty not in TPL and any(r['seq'] for r in by_type[ty]):
        sc = Counter(tuple(first_occ(r['seq'])) for r in by_type[ty] if r['seq'] and served(r))
        for sq, k in sc.most_common():
            w(f'- **{ty}** ({k} page(s)) : ' + ' > '.join(sq))
w('')

# ── Pages
w('## 4. Pages')
w('')
w(f'{N_ROWS} lignes, une par route, triées par type puis par route. Colonnes : **Indexable** (voir 1.2) ; **Google** = état d\'indexation du 11/12 (« hors liste » = URL absente du sitemap inspecté) ; **Sections** = longueur du tableau JSON ; **État** : `à juger` pour toutes ; les mentions ajoutées sont des faits mesurés (non servie, ordre atypique, top 10).')
w('')
cur = None
for r in PAGES_ORDER:
    if r['type'] != cur:
        if cur is not None: w('')
        cur = r['type']
        w(f'### 4.{TYPE_ORDER.index(cur) + 1} {cur} ({len(by_type[cur])})')
        w('')
        w('| Route | Fichier source | Indexable | Google | Requête cible | Top 10 GSC | Sections | État |')
        w('| --- | --- | --- | --- | --- | --- | --- | --- |')
    w(f"| {route_cell(r['route'])} | {esc(r['source'])} | {esc(index_cell(r))} | {esc(google_cell(r))} | {esc(kw_cell(r))} | {esc(r['top10'])} | {esc(sections_cell(r))} | {esc(etat_cell(r))} |")
w('')

PAGES_MD = '\n'.join(L)
exec(open(os.path.join(HERE, 'constats.py')).read())
```

### A.2 `constats.py`

```python
# Suite de build_registre.py (exécutée dans son espace de noms) : constats chiffrés, limites, annexes, écriture du fichier.
L = []
w = L.append
rc = lambda rt: f'`{rt}`'

w('## 5. Constats chiffrés (section 3 bis du goal)')
w('')
w('Chaque constat donne le chiffre, puis le calcul. Les variables citées sont celles du script de l\'annexe A ; les commandes autonomes sont en annexe B.')
w('')

# 5.1 cannibalisation
w('### 5.1 Requêtes qui visent plusieurs pages (cannibalisation)')
w('')
w('Trois chiffres distincts, car « une requête, une page » se mesure à trois endroits.')
w('')
w('| Mesure | Valeur | Calcul |')
w('| --- | --- | --- |')
w(f'| Requêtes de `keywords.json` à deux cibles ou plus (texte identique) | {len(exact_dups)} sur {len(KW)} | `exact_dups` : une requête a un seul champ `target`, le résultat est nul par construction (commande B1) |')
w(f'| Groupes de requêtes quasi identiques (casse, accents, ordre des mots) visant des pages différentes | {len(norm_dups)} | `norm_dups` (commande B2) |')
w(f'| Requêtes suivies où GSC montre au moins 2 pages de waimia.com sur 28 jours | {len(cannib_gsc)} sur {len(kw_rows)} suivies | `cannib_gsc` : champ `cannibalisation` de `docs/seo/data/latest.json` (`keywords.rows`) |')
w(f'| Requêtes suivies visibles dont la page classée n\'est pas la page cible | {len(off_target)} | `off_target` : `visible` et `onTarget = false` |')
w(f'| Requêtes (toutes, pas seulement suivies) servies par 2 pages ou plus avec au moins 20 impressions cumulées sur 28 jours | {len(multi_imp)} | `multi_imp` : `last28.byPageQuery` (commande B3) |')
w('')
if norm_dups:
    w('Groupes quasi identiques (requête : cible) :')
    w('')
    for key, g in norm_dups.items():
        w('- ' + ' ; '.join(f"« {k['query']} » : `{k['target']}`" for k in g))
    w('')
w('Cannibalisation observée dans GSC (requêtes suivies) :')
w('')
for r in cannib_gsc:
    w(f"- « {r['query']} » (volume {r.get('volume') if r.get('volume') is not None else 'n.m.'}) : cible `{r['target']}`, pages vues par GSC {', '.join('`' + x + '`' for x in r['cannibalisation'])}")
w('')
w('Requêtes les plus servies par plusieurs pages (impressions cumulées sur 28 jours) :')
w('')
w('| Requête | Impressions | Pages (position) |')
w('| --- | --- | --- |')
for q, v in multi_imp[:12]:
    w(f"| {esc(q)} | {sum(x['impressions'] for x in v)} | " + esc(' ; '.join(f"`{norm_path(x['page'])}` ({fr_num(x['position'])})" for x in sorted(v, key=lambda x: x['position']))) + ' |')
w('')

# 5.2 sans cible
w('### 5.2 Pages indexables sans requête cible, et requêtes sans page')
w('')
w(f'**{len(indexables_sans_kw)} pages indexables sur {n_oui}** n\'ont aucune requête cible dans `keywords.json` (`indexables_sans_kw` : indexable = `oui`, jointure sur la route servie ; commande B4). Répartition :')
w('')
w('| Type | Indexables | Sans requête cible |')
w('| --- | --- | --- |')
for ty in TYPE_ORDER:
    if idx_by_type.get(ty): w(f'| {ty} | {idx_by_type[ty]} | {nokw_by_type.get(ty, 0)} |')
w('')
for ty in TYPE_ORDER:
    lst = sorted(r['route'] for r in indexables_sans_kw if r['type'] == ty)
    if lst: w(f'- **{ty}** ({len(lst)}) : ' + ', '.join(f'`{x}`' for x in lst))
w('')
w(f'**Requêtes sans page cible** : {len(kw_no_target)} (`target = null`) : ' + ', '.join(f'« {q} »' for q in kw_no_target) + '.')
w('')
w(f'**Cibles de `keywords.json` qui ne sont pas dans le sitemap servi** : {len(targets_not_in_sitemap)} routes (le collecteur en compte {len(SUMMARY["keywords"]["targetsMissingFromSitemap"])} : `keywords.targetsMissingFromSitemap` de `latest.json`). État de chacune dans ce registre :')
w('')
w('| Cible | État | Requêtes qui la visent |')
w('| --- | --- | --- |')
for t_ in targets_not_in_sitemap:
    r = rows.get(t_)
    flat = '/services/' + t_.rsplit('/', 1)[-1]
    if r: etat = f"{r['index']} ({r['index_why']})"
    elif t_ in REDIR: etat = f"non (non servie : 301 vers {REDIR[t_][0]} ({REDIR[t_][1]}) ; page absente de site-pages)"
    elif t_.startswith('/services/') and flat in rows: etat = f"non (route imbriquée non servie ; la page est servie à plat : `{flat}`, {rows[flat]['index']})"
    else: etat = 'absente du registre (ni servie, ni dans site-pages, ni redirigée)'
    w(f"| {rc(t_)} | {esc(etat)} | {len(kw_by_target.get(t_, []))} : « {esc(kw_by_target[t_][0]['query']) if kw_by_target.get(t_) else ''} » |")
w('')

# 5.3 modèles
w('### 5.3 Types de page sans modèle canonique')
w('')
tad = [ty for ty in TYPE_ORDER if ty in TYPE_STATS and TYPE_STATS[ty]['tpl'].startswith('oui')]
part = [ty for ty in TYPE_ORDER if ty in TYPE_STATS and TYPE_STATS[ty]['tpl'].startswith('partiel')]
notad = [ty for ty in TYPE_ORDER if ty in TYPE_STATS and not TYPE_STATS[ty]['tpl'].startswith(('oui', 'partiel')) and ty != 'fichier non routé (préfixe _)']
hg_types = [ty for ty in notad if TYPE_STATS[ty]['gab'].startswith(('HG', 'aucun'))]
n_pages = lambda tys: sum(TYPE_STATS[t_]['n'] for t_ in tys)
w(f'- **Modèle templates-as-data (`defineTemplate`) appelé par la route** : {len(tad)} types, {n_pages(tad)} pages : {", ".join(tad)}. Quatre définitions : `sector.ts`, `case-study.ts`, `essay.ts`, `landing.ts` ; trois routes appellent `resolveTemplate` (`cas-clients`, `secteurs`, `lp`), le blog passe par `buildEssayProps` (même définition, adaptateur de rendu).')
w(f'- **Modèle partiel** : {", ".join(part)} (composant `EssayTemplate` pour la route dynamique, 9 pages `.astro` dédiées).')
w(f'- **Aucun modèle templates-as-data** : {len(notad)} types, {n_pages(notad)} pages : {", ".join(notad)}. Les pages composables de ces types portent leur ordre dans le champ `sections` du JSON, sans définition commune ; la recette `page-recipes.json` est un document, pas un modèle exécuté.')
w(f'- **Dont types sans gabarit de `page-recipes.json`** (hors-gabarit HG ou aucun) : {len(hg_types)} types, {n_pages(hg_types)} pages : {", ".join(hg_types)}.')
w('- Le gabarit interne `src/content/services/template-service-ref.json` (séquence canonique de service, ADR-003) est redirigé en 301 vers `/services` et ne sert pas de modèle exécuté.')
w('')

# 5.4 catalogue
w('### 5.4 Sections du catalogue jamais utilisées')
w('')
w(f'Catalogue : {len(CATALOG_DIRS)} dossiers dans `src/sections/`. Deux instruments de genres différents :')
w('')
w(f'1. `REAL_SECTION_USAGE` (usage dérivé des JSON de contenu et des consommateurs déclarés) : **{len(usage_pos)} types ont `count > 0`**, {len(CATALOG_DIRS) - len(usage_pos)} sont à zéro ou absents (`usage_pos`).')
w(f'2. Recherche du motif strict `type: \'x\'` / `"type": "x"` dans le code consommateur (contenu, modèles, données de pages, routes, gabarits ; hors définitions du catalogue, manifestes, registres, recettes et fichiers générés) : {len(only_unserved)} types absents du premier instrument y apparaissent (modèles `sector.ts`, `case-study.ts`, `landing.ts`, pages bespoke et données `*-sections.ts`).')
w('')
w(f'**Jamais utilisées selon les deux instruments : {len(never)} types sur {len(CATALOG_DIRS)}** (`never`, commande B5).')
w('')
w('<details><summary>Liste des types jamais utilisés</summary>')
w('')
w(', '.join(f'`{x}`' for x in never))
w('')
w('</details>')
w('')
pref = Counter(x.split('-')[0] for x in never)
w('Par préfixe : ' + ', '.join(f'{p} {n}' for p, n in pref.most_common(8)) + '.')
w('')
w(f'Précisions mesurées : {len(used_by_one)} types ne sont posés que sur une seule page (`used_by_one`) ; {len(stale_paths)} chemins cités par `section-usage.generated.ts` n\'existent plus sur disque (`stale_paths`, dont des `src/content/solutions/*.mdx` et des `src/components/templates/*Template.astro` introuvables) : l\'usage de leurs types peut être surévalué.')
w('')
only_unserved_names = [ty for ty, h, adm in only_unserved]
w(f'Types absents du premier instrument mais émis par du code (liste) : ' + ', '.join(f'`{x}`' for x in sorted(only_unserved_names)) + '.')
w('')
ghost_only = []
for ty in usage_pos:
    pgs = USAGE[ty]['pages']
    if all(p.startswith('src/') and not os.path.exists(p) for p in pgs): ghost_only.append(ty)
w(f'Types dont le premier instrument ne cite que des chemins disparus (usage fantôme) : {len(ghost_only)}' + (' : ' + ', '.join(f'`{x}`' for x in sorted(ghost_only))) + '.')
w('')

# 5.5 ordre atypique
w('### 5.5 Pages à ordre de sections atypique')
w('')
w(f'**{len(atyp)} pages** ont un score LCS inférieur à {str(ATYP_SEUIL).replace(".", ",")} face à la suite de référence de leur type (formule en 1.2 ; `atyp`). Types évalués : ' + ', '.join(f'{ty} ({len([r for r in by_type[ty] if r["seq"] and served(r)])} pages)' for ty in TYPE_ORDER if ty in CONS) + '.')
w('')
w('| Route | Type | Score | Types de la suite de référence absents de la page |')
w('| --- | --- | --- | --- |')
for r in sorted(atyp, key=lambda r: (r['type'], r['lcs_score'])):
    miss = [x for x in CONS[r['type']] if x not in set(r['seq'])]
    w(f"| {rc(r['route'])} | {r['type']} | {fr_num(r['lcs_score'], 2)} | {esc(', '.join(miss) or 'aucun (ordre seul)')} |")
w('')
w('Score moyen par type :')
w('')
w('| Type | Pages | Score moyen | Min | Pages sous le seuil |')
w('| --- | --- | --- | --- | --- |')
for ty in TYPE_ORDER:
    if ty in CONS:
        sc = [r['lcs_score'] for r in by_type[ty] if r['lcs_score'] is not None]
        w(f'| {ty} | {len(sc)} | {fr_num(statistics.mean(sc), 2)} | {fr_num(min(sc), 2)} | {sum(1 for x in sc if x < ATYP_SEUIL)} |')
w('')

# 5.6 indexation
w('### 5.6 Indexation Google des pages du sitemap')
w('')
cov = Counter(COVER_SHORT.get(c, c) for c in GSC_SITEMAP.values())
w(f"Sur {len(GSC_SITEMAP)} URL du sitemap servi (inspection du 11/12) : " + ', '.join(f'{k} {v}' for k, v in cov.most_common()) + '. Répartition des non indexées par type (`cov_by_type`) :')
w('')
cov_by_type = defaultdict(Counter)
for r in rows.values():
    if r['in_sitemap']: cov_by_type[r['type']][COVER_SHORT.get(r['cover'], r['cover'])] += 1
w('| Type | Dans le sitemap | Indexées | Non indexées (toutes causes) |')
w('| --- | --- | --- | --- |')
for ty in TYPE_ORDER:
    c = cov_by_type.get(ty)
    if c:
        tot = sum(c.values()); idx = c.get('indexée', 0)
        w(f'| {ty} | {tot} | {idx} | {tot - idx} |')
w('')
gap = [r for r in rows.values() if r['in_sitemap'] and r['cover'] in ('Exclue par la balise "noindex"', 'Page avec redirection')]
w('Écart entre l\'état Google et la source (ne pas l\'attribuer au build courant) : ' + '; '.join(f"{rc(r['route'])} vu « {COVER_SHORT.get(r['cover'])} » par Google, `seo.noindex` = {str(r['src_noindex']).lower()} dans la source" for r in gap) + '.')
w('')

# 5.7 top 10
w('### 5.7 Pages en top 10 GSC')
w('')
t10 = sorted((r for r in rows.values() if r['is_top10']), key=lambda r: r['route'])
w(f'{len(t10)} pages (définition en 1.2, `is_top10`). Elles gardent title, H1 et requête (règle 5 du goal). Détail :')
w('')
w('| Page | Indexable | Top 10 GSC |')
w('| --- | --- | --- |')
for r in t10:
    w(f"| {rc(r['route'])} | {esc(index_cell(r))} | {esc(r['top10'])} |")
w('')
ic = rows.get('/services/integration-claude')
icq = sorted((q for q in BYPQ['/services/integration-claude'] if q['impressions'] >= TOP10_MIN_IMP), key=lambda q: q['position'])
w(f"Limite : `/services/integration-claude`, cité par le goal comme « 1re sur P04 », **ne sort pas** de cette définition (GSC 28 jours : {esc(ic['top10'])}). Sa meilleure requête à {TOP10_MIN_IMP} impressions ou plus est « {icq[0]['query']} », position {fr_num(icq[0]['position'])} ({icq[0]['impressions']} impr.). « 1re sur P04 » n'est donc pas reproduit par GSC sur 28 jours et vient d'une autre mesure (non relue ici). La règle des 3 semaines est levée pour tout le goal, top 10 compris (`29-goal-excellence-pages.md` §15, décision de Simon du 14/12) : la liste ci-dessus et cette page se mesurent avant et à J+28, sans gel.")
w('')
brand = [r for r in t10 if 'requête de marque' in r['top10']]
long_q = [r for r in t10 if len(re.search(r'« (.*?) »', r['top10']).group(1).split()) >= 8]
w(f'{len(brand)} de ces pages ne tiennent leur place que par la requête de marque « waimia » ({", ".join("`" + r["route"] + "`" for r in brand)}) ; {len(long_q)} par une requête de 8 mots ou plus ({", ".join("`" + r["route"] + "`" for r in long_q)}) ; {len([r for r in t10 if r["index"] != "oui"])} page(s) ne sont plus servies (301) mais gardent leurs impressions sur l\'ancienne URL.')
w('')
nonserved_imp = sorted(((r['route'], r['pg']['impressions'], r['pg']['position']) for r in rows.values() if r['pg'] and r['index'] == 'non' and r['index_why'].startswith('non servie')), key=lambda x: -x[1])
w(f'Pages non servies (301) qui ont encore des impressions GSC sur 28 jours : {len(nonserved_imp)} (`nonserved_imp`) : ' + ', '.join(f'`{a}` ({b} impr., position {fr_num(c)})' for a, b, c in nonserved_imp[:12]) + '.')
w('')
w(f'Pages vues par GSC sur 28 jours et absentes du registre : {len(gsc_pages_unmatched)} (`gsc_pages_unmatched`)' + (' : ' + ', '.join(f'`{x}`' for x in gsc_pages_unmatched[:15]) if gsc_pages_unmatched else '') + '.')
w('')

# 5.8 divers
w('### 5.8 Autres faits utiles à la stratégie')
w('')
cfg = read('astro.config.mjs').split('\n')
ln_i18n = next(i for i, l in enumerate(cfg, 1) if 'Site monolingue FR' in l)
n_en_fields = len(glob.glob('src/content/**/*.json', recursive=True))
w(f'- **Pas de version EN servie** : `astro.config.mjs:{ln_i18n}` déclare un site monolingue FR (« le miroir /en n\'existe pas : /en répond 404 ») et `src/pages/` n\'a aucun dossier `en/`. Les JSON portent pourtant des champs `*_en`. Les critères « hreflang FR/EN » et « FR et EN complets » de la grille (section 2 du goal) n\'ont donc pas de page EN à juger tant que cette décision n\'est pas levée (commande B6).')
noidx = [r for r in rows.values() if r['src_noindex']]
w(f'- **Pages noindex dans la source** : {len(noidx)} (`seo.noindex = true`) : ' + ', '.join(f'`{r["route"]}`' for r in sorted(noidx, key=lambda r: r['route'])) + '.')
w(f'- **Pages hors sitemap sans raison trouvée** (`inconnu`) : {n_inc} : ' + ', '.join(f'`{r["route"]}`' for r in rows.values() if r['index'] == 'inconnu') + ' ; absentes de la liste de production du 11/12, raison non trouvée (règle P4 des actualités ou publication plus récente que la liste).')
conc = per_page_kw.most_common(6)
w('- **Concentration des requêtes** : pages visées par le plus de requêtes : ' + ', '.join(f'`{a}` ({b})' for a, b in conc) + '.')
n_comp = sum(1 for r in rows.values() if r['editable'] and r['n_sections'] is not None)
w(f'- **Pages composables mesurées** : {n_comp} lignes ont un tableau `sections` JSON (sections moyennes : {fr_num(statistics.mean(r["n_sections"] for r in rows.values() if r["n_sections"] is not None), 1)}) ; {sum(1 for r in rows.values() if r["n_sections"] is None and r["type"] != "fichier non routé (préfixe _)")} pages sont rendues par modèle ou bespoke (nombre de sections inconnu).')
w('')

w('## 6. Limites')
w('')
w('- `site-pages.generated.ts` n\'est pas le sitemap servi : il a été corrigé en 1.1 par recoupement avec le sitemap de production. Le recompte sur le sitemap du build se fera au premier build du goal ; tout écart avec la liste GSC (335 URL, dont 4 apparues en première vue le 11/12) y sera relevé.')
w('- La liste GSC est la production à 06:53 UTC le 11/12/2026, pas le HEAD du worktree `goal-excellence` (à jour de `origin/main`) : une page fusionnée après la dernière mise en production peut manquer.')
w('- Indexable = présence dans le sitemap (le garde `sitemapHygiene` filtre noindex, redirection et canonical) ; aucun HTML bâti n\'a été relu (pas de build autorisé ici). Les 2 pages « inconnu » restent à trancher au premier build.')
w('- GSC : 28 jours, requêtes anonymisées absentes, positions moyennes sur impressions faibles. Une page « non » top 10 peut l\'être sur une fenêtre plus longue. La fenêtre n\'est pas celle du « 1re sur P04 » du goal.')
w('- Nombre de sections : compte du JSON ; la route injecte des sections (sources, tunnel, appel rapide), donc JSON différent du HTML. Pages par modèle (secteur, cas client, blog, LP) : conditions `when` des slots non évaluées, donc inconnu.')
w('- CTA : mesuré sur le JSON (premier `cta_primary`, dernier bloc CTA) ; pages bespoke non extraites. Étape de funnel : proposition de départ, validée à l\'étape 2.')
w('- Type de page : règle mécanique (collection, imbrication, champ `type`) ; `page audit` regroupe 3 pages de la collection `audits`, dont `/conformite-ia`.')
w('- Pack Drive du goal (P01 à P11, A01 à A11, R1, R2) et registre R3 non relus : hors du brief de l\'étape 1. Les tâches ouvertes de R2 restent à reprendre à l\'étape 2.')
w('- Aucun jugement de qualité dans ce registre : « à juger » est l\'état initial de chaque ligne.')
w('')

# annexes
w('## Annexe A. Scripts de production du registre')
w('')
w('Trois fichiers, lecture seule sur le dépôt, aucune dépendance hors bibliothèque standard Python 3 et Node. Commande : `python3 build_registre.py <worktree> docs/state/30-registre-excellence.md` (les trois fichiers dans le même dossier, plus `b5.py`, dont le texte est reproduit à la commande B5 de l\'annexe B).')
w('')
for name in ('build_registre.py', 'constats.py', 'gabarit.mjs'):
    src = open(os.path.join(HERE, name), encoding='utf-8').read().rstrip('\n')
    w(f'### A.{["build_registre.py", "constats.py", "gabarit.mjs"].index(name) + 1} `{name}`')
    w('')
    w('```' + ('js' if name.endswith('.mjs') else 'python'))
    w(src)
    w('```')
    w('')
B5_SRC = open(os.path.join(HERE, 'b5.py'), encoding='utf-8').read()
w('## Annexe B. Commandes de contrôle autonomes')
w('')
w('À lancer depuis la racine du dépôt (worktree `goal-excellence`).')
w('')
w('```bash')
w('# B1. requêtes à plusieurs cibles (texte identique) : attendu []')
w("python3 -c \"import json,collections;k=json.load(open('docs/seo/keywords.json'))['keywords'];c=collections.Counter(x['query'].lower().strip() for x in k);print([q for q,n in c.items() if n>1])\"")
w('# B2. requêtes quasi identiques (casse, accents, ordre) visant des pages différentes')
w("python3 -c \"import json,unicodedata,collections;k=json.load(open('docs/seo/keywords.json'))['keywords'];f=lambda s:' '.join(sorted(''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn').replace('-',' ').split()));g=collections.defaultdict(list)\nfor x in k: g[f(x['query'])].append((x['query'],x['target']))\nprint([v for v in g.values() if len(v)>1 and len({t for _,t in v})>1])\"")
w('# B3. requêtes servies par 2 pages ou plus (28 jours)')
w("python3 -c \"import json,collections;p=json.load(open('docs/seo/data/2026-W50/gsc-performance.json'))['periods']['last28']['byPageQuery'];d=collections.defaultdict(lambda:collections.defaultdict(int))\nfor r in p: d[r['query']][r['page'].split('#')[0].rstrip('/')]+=r['impressions']\nm=[q for q,v in d.items() if len(v)>=2 and sum(v.values())>=20];print(len(m))\"")
w('# B4. URL du sitemap servi (liste GSC) sans requête cible')
w("python3 -c \"import json;g={r['url'].replace('https://waimia.com','').rstrip('/') or '/' for r in json.load(open('docs/seo/data/2026-W50/gsc-index.json'))['results']};t={(x['target'].rstrip('/') or '/') for x in json.load(open('docs/seo/keywords.json'))['keywords'] if x['target']};print(len(g),len(g-t))\"")
w('# B5. types de section sans usage réel ni occurrence dans le code consommateur : attendu 88')
w("python3 - <<'PY'")
for ln in B5_SRC.strip().split('\n'): w(ln)
w('PY')
w('# B6. aucune route EN')
w("ls src/pages | grep -c '^en$'; grep -n \"monolingue\" astro.config.mjs")
w('# B7. contrôle du fichier : tiret cadratin (attendu 0)')
w("python3 -c \"print(open('docs/state/30-registre-excellence.md',encoding='utf-8').read().count(chr(0x2014)))\"")
w('```')
w('')
w('B5 applique le second instrument avec une liste de fichiers consommateurs plus courte que celle du script de l\'annexe A ; les deux rendent 88 types aujourd\'hui.')
w('')

FULL = PAGES_MD.rstrip('\n') + '\n\n' + '\n'.join(L)

# typographie française : espace insécable avant : ; ? ! et dans les guillemets, hors blocs de code
out, fence = [], False
for ln in FULL.split('\n'):
    if ln.startswith('```'): fence = not fence; out.append(ln); continue
    if not fence and not ln.startswith('|---') and not ln.startswith('| ---'):
        ln = re.sub(r'(?<=[^\s`\d\n]) ([:;?!»])', ' \\1', ln)
        ln = ln.replace('« ', '« ')
        ln = re.sub(r'(?<=\d) (%|€)', ' \\1', ln)
    out.append(ln)
FULL = '\n'.join(out)
open(OUT, 'w', encoding='utf-8').write(FULL)
print('écrit', OUT, len(FULL), 'caractères')
print(dict(rows=N_ROWS, site_pages=N_SP, types=len(TYPE_STATS), oui=n_oui, non=n_non, inconnu=n_inc, top10=n_top10, norm_dups=len(norm_dups), cannib_gsc=len(cannib_gsc),
           off_target=len(off_target), multi=len(multi_imp), sans_kw=len(indexables_sans_kw), never=len(never), atyp=len(atyp), extras=len(extras), fantomes=n_ghost, redir=n_redir))
```

### A.3 `gabarit.mjs`

```js
// Lit une liste de routes (JSON sur stdin) et rend le gabarit page-recipes de chacune.
// Réutilise matchGabarits de scripts/check-page-gabarit.mjs (lecture seule, sans build).
import { readFileSync } from 'node:fs';
const ROOT = process.argv[2];
const mod = await import(`${ROOT}/scripts/check-page-gabarit.mjs`);
const recipes = JSON.parse(readFileSync(`${ROOT}/src/data/page-recipes.json`, 'utf8')).recipes;
const gabarits = mod.loadGabarits(recipes);
const routes = JSON.parse(readFileSync(0, 'utf8'));
const out = {};
for (const r of routes) out[r] = mod.matchGabarits(r, gabarits);
process.stdout.write(JSON.stringify(out));
```

## Annexe B. Commandes de contrôle autonomes

À lancer depuis la racine du dépôt (worktree `goal-excellence`).

```bash
# B1. requêtes à plusieurs cibles (texte identique) : attendu []
python3 -c "import json,collections;k=json.load(open('docs/seo/keywords.json'))['keywords'];c=collections.Counter(x['query'].lower().strip() for x in k);print([q for q,n in c.items() if n>1])"
# B2. requêtes quasi identiques (casse, accents, ordre) visant des pages différentes
python3 -c "import json,unicodedata,collections;k=json.load(open('docs/seo/keywords.json'))['keywords'];f=lambda s:' '.join(sorted(''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn').replace('-',' ').split()));g=collections.defaultdict(list)
for x in k: g[f(x['query'])].append((x['query'],x['target']))
print([v for v in g.values() if len(v)>1 and len({t for _,t in v})>1])"
# B3. requêtes servies par 2 pages ou plus (28 jours)
python3 -c "import json,collections;p=json.load(open('docs/seo/data/2026-W50/gsc-performance.json'))['periods']['last28']['byPageQuery'];d=collections.defaultdict(lambda:collections.defaultdict(int))
for r in p: d[r['query']][r['page'].split('#')[0].rstrip('/')]+=r['impressions']
m=[q for q,v in d.items() if len(v)>=2 and sum(v.values())>=20];print(len(m))"
# B4. URL du sitemap servi (liste GSC) sans requête cible
python3 -c "import json;g={r['url'].replace('https://waimia.com','').rstrip('/') or '/' for r in json.load(open('docs/seo/data/2026-W50/gsc-index.json'))['results']};t={(x['target'].rstrip('/') or '/') for x in json.load(open('docs/seo/keywords.json'))['keywords'] if x['target']};print(len(g),len(g-t))"
# B5. types de section sans usage réel ni occurrence dans le code consommateur : attendu 88
python3 - <<'PY'
import json,glob,os
t=open('src/lib/section-usage.generated.ts').read();j=t.index('= {',t.index('REAL_SECTION_USAGE'))+2
u={k for k,v in json.loads(t[j:t.index('\n};',j)+2]).items() if v['count']>0}
files=[f for p in ['src/content/**/*.json','src/lib/templates/*.ts','src/data/pages/**/*','src/data/*-sections.ts','src/data/swi-variants/**/*','src/data/page-variants/**/*','src/pages/**/*.astro','src/pages/**/*.ts','src/lib/internal-mesh.ts'] for f in glob.glob(p,recursive=True) if os.path.isfile(f)]
txt=' '.join(open(f,encoding='utf-8').read() for f in files)
n=[d for d in sorted(os.listdir('src/sections')) if d not in u and not any(x in txt for x in (f'"type": "{d}"',f"type: '{d}'",f'type="{d}"',f"'{d}'"))]
print(len(n))
PY
# B6. aucune route EN
ls src/pages | grep -c '^en$'; grep -n "monolingue" astro.config.mjs
# B8. sitemap du build de main e806be08 (worktree audit-visuel) : URL, URL hors lignes « oui » de la section 4, sans requête cible ; attendu 339 0 126
python3 -c "import json,re;S={u.replace('https://waimia.com','').rstrip('/') or '/' for u in re.findall(r'<loc>([^<]+)</loc>',open('/Users/simonberos/waimia-web/.worktrees/audit-visuel/dist/client/sitemap-0.xml').read())};R=set(re.findall(r'^\| \x60([^\x60]+)\x60 \| [cp]:[^|]+ \| oui',open('docs/state/30-registre-excellence.md',encoding='utf-8').read(),re.M));t={(x['target'].rstrip('/') or '/') for x in json.load(open('docs/seo/keywords.json'))['keywords'] if x['target']};print(len(S),len(S-R),len(S-t))"
# B7. contrôle du fichier : tiret cadratin (attendu 0)
python3 -c "print(open('docs/state/30-registre-excellence.md',encoding='utf-8').read().count(chr(0x2014)))"
```

B5 applique le second instrument avec une liste de fichiers consommateurs plus courte que celle du script de l'annexe A ; les deux rendent 88 types aujourd'hui.
