# Stratégie du goal 10/10 : funnel, requêtes, sections, maillage, lots (11/12/2026)

Section 3 bis du goal (« La stratégie, jugée comme une page », `docs/state/29-goal-excellence-pages.md:56`). Source unique, pour le goal, de l'étape de chaque page, de sa requête cible, de l'ordre des sections par type, du maillage et de l'ordre des lots. Entrées : registre `30-registre-excellence.md` (396 lignes, 27 types et les fichiers non routés), recommandations `31-recos-ahrefs-semrush.md`, `docs/seo/keywords.json` (437 requêtes au 11/12), GSC sur 28 jours (`docs/seo/data/2026-W50/gsc-performance.json`), décisions de Simon (annexe A). Les tables des sections 1 et 2 sont produites depuis ces fichiers ; le contrôle de l'annexe B relit le texte de ce fichier et refait une partie des calculs. Ce que chaque contrôle vérifie, et ce qui reste vérifié à la main avec son moyen, est écrit dans la table des promesses de l'annexe B ; une phrase qui nomme un contrôle ne lui prête rien de plus. Les raisons écrites en prose sont relues, pas recalculées.

Statut : proposée au juge le 11/12/2026. Rien n'est encore appliqué au site : chaque changement passe par un lot de la section 6.

## 0. Conventions

**Étapes** : découverte (apprendre, choisir un outil), considération (choisir une solution ou un prestataire), décision (acheter, réserver, écrire), après-vente/confiance (vérifier à qui l'on parle, après une conversion), hors funnel (légal, technique, non servi). Une page a une étape et une seule.

**Codes de CTA** :

- `AUDIT` : réserver l'audit gratuit de 45 minutes. Lien `AUDIT_BOOKING_HREF` = `/contact?offer=audit-ia-pme&intent=audit` (`src/data/conversion.ts:13`), présentation sur `/audit-ia-pme` (`src/data/conversion.ts:14`), promesse `AUDIT_PROMISE` (`src/data/conversion.ts:22` et suivantes), décisions du 4/10 et du 15/10 (`src/data/conversion.ts:4`, `src/data/conversion.ts:15`).
- `APPEL15` : appel de 15 minutes gratuit, `QUICK_CALL_HREF` (`src/lib/quick-call.ts:20-21`), compte et événement de `src/site.config.ts:65-67`. Les événements payants du compte principal ne sont jamais cités (`src/site.config.ts:62-63`).
- `LEAD:<clé>` : lead magnet nommé, clé de `LEAD_MAGNETS` (`src/data/conversion.ts:100`). Par défaut, celui du silo de la page (`magnet` de `SILOS`, `src/data/taxonomies.ts`) ; le champ `lead_magnet` du JSON prime quand il existe.
- `TARIFS` : `/tarifs`. `CONTACT` : formulaire de `/contact` (avec `offer` quand la page vend une offre précise). `AUCUN` : pas d'appel à l'action marchand.

**CTA principal** : celui de la clôture de page, jugé par le critère 17 de la grille. Il suit l'étape : découverte → `LEAD`, considération → `AUDIT`, décision → `CONTACT` ou `TARIFS` (« Un CTA principal accordé à l'étape du funnel », `29-goal-excellence-pages.md:41`). Pour les deux étapes que la grille ne nomme pas : après-vente/confiance → `AUDIT` (page qui rassure avant l'achat) ou `APPEL15` (après une conversion, ou page d'une personne), jamais un second formulaire ni `AUCUN` ; hors funnel → `AUCUN`. L'étape et le CTA de chaque page de 1.3 se déduisent de 1.1 par son type, sauf exception de 1.2 (contrôle F1, sur le type écrit en 1.3) ; la clôture de chaque ordre du chapitre 3 porte le CTA principal du type (contrôle F3, sur l'ensemble des clôtures de l'ordre). **CTA de tête** : celui du hero. Sur les guides, comparatifs, diagnostics et billets, le hero porte `APPEL15` (tâche S94, `src/lib/quick-call.ts:6`, `src/components/templates/EssayTemplate.astro:117`) ; le CTA principal reste le lead magnet.

**Page protégée** : page servie classée dans le top 10 de GSC (position moyenne ≤ 10 sur 28 jours, couple page et requête par couple) pour une requête suivie, c'est-à-dire présente dans `keywords.json`, quelle que soit sa cible et sans seuil d'impressions (« toute page classée dans le top 10 pour une requête suivie », `29-goal-excellence-pages.md:82`) ; plus, par prudence, toute page du top 10 sur une requête non suivie avec au moins 10 impressions (registre 5.7 ; ce seuil vient de l'indicateur « Requêtes en top 10 (au moins 10 impressions) » de `docs/seo/ROUTINE.md:588`, pas de la règle du goal, et ne sert qu'à protéger plus) ; plus `/services/integration-claude` (1re sur P04, « Pages protégées », `29-goal-excellence-pages.md:82`) ; plus l'héritière de toute 301 de `src/data/depublished.ts` dont l'URL d'origine a encore un couple qui protégerait une page selon ces deux règles (contrôle H : aujourd'hui `/ressources/guides/claude-in-chrome-entreprise`, héritière de `/blog/claude-extension-chrome`). La même définition sert à la section 0, à la table 2.6 et aux contrôles Q5 à Q8 et H. Sa requête principale dans `keywords.json` (priorité la plus haute, puis volume) et sa requête du top 10, si `keywords.json` la lui donne, ne changent pas de page ; ses title et H1 restent, sauf preuve mesurée (« Title, H1 et requête y sont conservés sauf preuve », `29-goal-excellence-pages.md:82`). Une requête secondaire peut partir vers une page plus juste si la page protégée n'y est pas dans le top 10 (liste en 2.6). Une requête suivie que GSC classe dans le top 10 sur sa cible de `keywords.json` y reste (contrôle Q7) ; si elle protège une autre page, celle-ci garde title et H1 sans prendre la requête (exceptions de 2.6, contrôle Q8).

**Requête principale d'une page** (colonne de 1.3, contrôle P6) : la requête que `keywords.json` donne à la page, de priorité la plus haute puis de volume le plus fort ; à défaut, la proposition de la section 2.4. Exception des implantations : « agence ia [ville] », même quand `keywords.json` donne une priorité plus haute à une autre requête (cas de Toulouse, section 2.3), parce que le H1 et le motif des treize villes sont communs.

**Conversion (D31 de R1, adoptée le 3/12)** : audit de 45 minutes sur l'accueil et les services, appel de 15 minutes sur les contenus ; formulaire à deux champs (e-mail professionnel obligatoire, entreprise facultative), sans blocage des adresses personnelles, déjà en place pour la capture (`src/components/ui/organisms/conversion/LeadCapture.astro:8-10`) ; photo et prénom de Simon près des boutons, en place sur 8 pages et étendue par DS2 et V2 (`33-refonte-visuelle.md`, constat G6 ; S95, #362, « appel direct près des boutons de rendez-vous », `26-reponses-simon-2026-12-10.md:17`) ; relance à J+3 rédigée et soumise en PR (« relance J+3 rédigée par moi, soumise en PR », Q16, `25-reponses-simon-2026-12-07.md:22`) : c'est la PR #330, ouverte, à relire par Simon ; sa fusion est un prérequis du lot L7a, rien n'est reconstruit ici. Les formulaires de `/contact` et des landings sont tranchés en 3.4 et 3.9.

**Délégation** : « pour tout tu tranches et fais au mieux » (`26-reponses-simon-2026-12-10.md:10`). Les choix de conversion, de formulaire, d'indexation et d'ordre de sections sont tranchés dans ce document ; la section 7 ne garde que ce qui dépend de l'extérieur (montant d'un prix, accord ou texte d'un client, relecture d'une PR, geste dans un compte). Les backlinks, annuaires et avis sont hors périmètre (« backlinks, annuaires, avis clients et fiche d'établissement », `29-goal-excellence-pages.md:16`). Ahrefs et Semrush ne sont pas fournis (« Ahrefs, Semrush : non fournis », Q38, `25-reponses-simon-2026-12-07.md:44`) : ce qui en dépend est écarté ou marqué bloqué, jamais redemandé.

**Lead magnet d'une page** (contrôle F2) : le champ `lead_magnet` du JSON s'il existe ; sinon, pour un outil dont le slug est une clé de `LEAD_MAGNETS`, l'outil lui-même ; sinon le `magnet` du silo (`SILOS`, `src/data/taxonomies.ts:27`), le silo étant le champ `category` du JSON ou, à défaut, le premier thème de la page dans `src/lib/internal-mesh.ts` ; un hub sans silo prend `diagnostic-maturite-ia`, la ressource transversale.

**Mesure des visites** : Umami est la source de vérité des visites (D34 de R1) ; GSC reste la source des positions et des impressions.

**Normalisation stricte** (contrôle de cannibalisation) : minuscules, accents retirés, « intelligence artificielle » → « ia », « ou » → « vs », mots vides et le mot « ia » retirés, mots triés. Deux requêtes de même forme qui visent deux pages différentes sont une collision ; seules celles de la section 2.5 sont admises, chacune avec sa raison.

**Positions** : positions moyennes GSC sur 28 jours, par couple page et requête ; « 8 » se lit « position moyenne 8 », jamais « 8e ». **Volumes** : `keywords.json` ou `31-` (Semrush ou Ahrefs, France). « n.m. » = non mesuré : Ahrefs et Semrush ne sont pas fournis à l'agent (Q38) ; un volume manquant ne bloque pas l'attribution ; il reste « n.m. » et n'est jamais redemandé (section 0, Délégation).

**Comptes** : 396 routes au registre, dont 339 indexables et 44 non servies ; 586 requêtes attribuées (437 de `keywords.json`, 149 ajoutées, dont 12 en attente de page dans `docs/state/25-keywords-en-attente.json`) ; 25 pages protégées.

## 1. Carte du funnel

### 1.1 Étape et CTA par type de page

| Type (registre) | Étape | CTA principal | CTA de tête | Intention de recherche qui fixe l'étape | Pages suivantes | Ordre |
| --- | --- | --- | --- | --- | --- | --- |
| accueil | considération | AUDIT | AUDIT | « agence ia » et la marque : le visiteur compare des agences ou revient par le nom. | piliers de service, `/cas-clients`, `/audit-ia-pme` | 3.1 |
| service pilier (avec sous-services) | considération | AUDIT | AUDIT | « agence n8n », « automatisation crm » : un prestataire pour un besoin nommé. | sous-services, cas client du silo, `/tarifs` | 3.2 |
| sous-service | considération | AUDIT | AUDIT | « chatbot sav », « agence webflow » : besoin précis, prestataire recherché. | pilier parent, cas client, `/tarifs` | 3.2 |
| service autonome (sans sous-service) | considération | AUDIT | AUDIT | « consultant ia », « automatisation make » : prestataire recherché, sans hub au-dessus. | cas client, `/tarifs`, `/audit-ia-pme` | 3.2 |
| secteur | considération | AUDIT | AUDIT | « agent ia [métier] », « ia expert comptable » : une solution pour son métier, avant de choisir le prestataire. | services cités, cas d'usage du métier, `/audit-ia-pme` | 3.5 |
| implantation | considération | AUDIT | AUDIT | « agence ia [ville] » : prestataire local recherché. | services, `/contact` | 3.6 |
| cas client | considération | AUDIT | AUDIT | Nom du client, ou lien depuis un service : le visiteur vérifie la preuve. | service utilisé, `/tarifs` | 3.7 |
| cas d'usage | considération | AUDIT | AUDIT | « automatisation comptable », « service client ia » : solution à un problème métier. | money page du silo, cas client | 3.8 |
| démonstration | considération | AUDIT | AUDIT | Preuve en situation, atteinte depuis un service. | service démontré | 3.8 |
| guide | découverte | LEAD | APPEL15 | « agent ia c'est quoi », « installer n8n » : apprendre ou faire soi-même. | lead magnet du silo, money page du silo | 3.10 |
| comparatif | découverte | LEAD | APPEL15 | « claude vs chatgpt », « n8n vs make » : choisir un outil, pas encore un prestataire. | lead magnet du silo, money page du silo | 3.11 |
| outil / lead magnet | découverte | LEAD | LEAD | « charte ia entreprise », « grille audit site web » : obtenir une ressource gratuite. | `/bienvenue/<slug>`, money page du silo | 3.13 |
| diagnostic | découverte | LEAD | APPEL15 | « diagnostic ia » : se situer avant d'agir ; l'outil est la ressource. | `/audit-ia-pme` | 3.13 |
| billet de blog | découverte | LEAD | APPEL15 | Question précise ou nouveauté d'outil : lecture informative. | guide du silo, money page du silo | 3.12 |
| actualité | découverte | LEAD ; actualités Claude : offre « déploiement Claude Team » (D30 de R1), en ligne sur `/services/licences-claude-team-enterprise` à prix publié, 999 € (« dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json:36-37`) | APPEL15 | Nouveauté d'outil datée : lecture informative. | guide du silo, money page du silo | 3.12 |
| landing page (LP) | décision | CONTACT | CONTACT | Trafic de campagne déjà qualifié ; page noindex (`src/pages/lp/[...slug].astro:64`). | `/bienvenue/contact` | 3.9 |
| tarifs | décision | CONTACT | AUDIT | « tarif agence ia » : le visiteur chiffre avant de s'engager. | `/contact` | 3.4 |
| contact | décision | CONTACT | AUDIT | Navigation ou marque : le visiteur veut écrire ou réserver. | `/bienvenue/contact` | 3.4 |
| page audit | considération | AUDIT | AUDIT | « audit ia » : choisir le premier rendez-vous avec un prestataire ; le bouton mène au formulaire de `/contact` (`src/data/conversion.ts:4`, `:13`). | `/contact`, puis `/bienvenue/contact` | 3.3 |
| formation | décision | CONTACT | CONTACT | « formation n8n », « formation claude » : acheter une formation sur devis (Q28). | `/contact`, puis `/bienvenue/contact` | 3.2 |
| agence / institutionnelle | après-vente/confiance | AUDIT | AUDIT | Marque « waimia » : vérifier qui, où, comment. | `/audit-ia-pme`, `/cas-clients` | 3.15 |
| auteur (équipe) | après-vente/confiance | APPEL15 | APPEL15 | « simon beros » : le lecteur vérifie l'auteur, puis peut lui parler 15 minutes. | articles signés, `/agence` | 3.15 |
| légale / transparence | hors funnel | AUCUN | AUCUN | Obligation légale ou transparence. | aucune (pied de page) | 3.15 |
| hub / index | découverte | LEAD | LEAD | Navigation dans les ressources ; vues filtrées du hub Ressources (`src/pages/ressources/index.astro:2`). | contenus listés | 3.14 |
| remerciement (post-conversion) | après-vente/confiance | APPEL15 | APPEL15 | Après un téléchargement : prochaine étape légère. | cas clients, guide du silo | 3.15 |
| utilitaire (plan du site) | hors funnel | AUCUN | AUCUN | Navigation technique, noindex. | aucune | 3.15 |
| autre (page bespoke) | découverte | LEAD | LEAD | « n8n templates », exemples de landing pages : ressource à reprendre soi-même. | money page du silo | 3.14 |
| fichier non routé (préfixe _) | hors funnel | AUCUN | AUCUN | Fichier ignoré par Astro, non servi. | aucune | 3.15 |

Répartition des pages indexables : découverte 203, considération 113, décision 13, hors funnel 5, après-vente/confiance 5. Toutes les routes : découverte 203, considération 114, hors funnel 50, décision 21, après-vente/confiance 8.

Choix qui demandent une raison :

- **Secteur en considération**, pas en découverte : la requête nomme un métier et une solution (« agent ia comptable »), et le modèle `sector` porte une offre (`src/lib/templates/sector.ts:466`). Le visiteur choisit une solution ; l'audit est la suite.
- **Formation en décision** : achat sur devis, sans date ni prix inventé (Q28) ; le CTA principal est la demande, pas l'audit.
- **Page audit en considération** : la page présente l'audit gratuit, l'action que la grille donne à cette étape (« considération vers audit gratuit », `29-goal-excellence-pages.md:41`) ; son bouton est `AUDIT_BOOKING_HREF`, codé `AUDIT` comme partout ailleurs (`src/data/conversion.ts:13`). `/conformite-ia`, rangée par le registre dans le même type, suit la même règle sans exception.
- **Tarifs et contact** : un seul code par lien. Le CTA de tête est `AUDIT` (bouton d'en-tête de `engagement-ledger` sur `/tarifs`, bloc #rdv de `/contact`, section 3.4) ; le CTA principal, en clôture, est `CONTACT`.
- **Diagnostic** : l'outil interactif est la ressource gratuite (`LEAD:diagnostic-maturite-ia`) ; le hero garde l'appel `APPEL15` posé par `withQuickCallHero` (`src/pages/ressources/diagnostics/[...slug].astro:63`).
- **Remerciement et auteur** : la conversion est faite, ou le lecteur vérifie une personne ; l'appel de 15 minutes est la seule suite proportionnée.

### 1.2 Exceptions par page

Une exception change l'étape d'une page dont l'intention diffère de celle de son type (18 pages). Les contenus en considération ferment sur l'audit selon la grille fixée par Simon (« considération vers audit gratuit », `29-goal-excellence-pages.md:41`), plus récente que D31 de R1 (« appel de 15 min sur les contenus », adoptée le 3/12) ; l'appel de 15 minutes reste dans leur hero (`APPEL15`, section 0), seule la clôture change.

| Page | Étape | CTA principal | Raison |
| --- | --- | --- | --- |
| `/ressources/guides/choisir-agence-ia-pme` | considération | AUDIT | « comment choisir une agence ia » : comparer des prestataires. |
| `/ressources/guides/cout-projet-ia-pme` | considération | AUDIT | « combien coûte un projet ia » : chiffrer un achat. |
| `/ressources/guides/accompagnement-ia-pme` | considération | AUDIT | « accompagnement ia » : chercher un prestataire ; guide du silo conseil. |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | considération | AUDIT | Compare des modes de réalisation, dont l'agence. |
| `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | considération | AUDIT | Sur mesure contre marché : choix d'un mode de réalisation. |
| `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | considération | AUDIT | Outil contre développement sur mesure. |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | considération | AUDIT | Chiffrer un achat sur mesure. |
| `/blog/dust-vs-agent-sur-mesure` | considération | AUDIT | Outil du marché contre agent sur mesure. |
| `/blog/limova-avis-alternative` | considération | AUDIT | Avis sur un outil et alternative sur mesure. |
| `/blog/applications-internes-build-vs-buy-pme` | considération | AUDIT | Développer ou acheter. |
| `/blog/remplacer-excel-par-une-application` | considération | AUDIT | Quand, comment, combien : chiffrer un remplacement sur mesure. |
| `/services` | considération | AUDIT | Catalogue des services : comparer les offres. |
| `/cas-clients` | considération | AUDIT | Liste des preuves. |
| `/cas-usages` | considération | AUDIT | Solutions par problème métier. |
| `/implantations` | considération | AUDIT | Choisir une agence locale. |
| `/formations` | décision | CONTACT | Hub des formations : acheter une formation sur devis (Q28). |
| `/secteurs/agence` | décision | CONTACT | Partenariat marque blanche, noindex voulu (Q12). |
| `/ressources/guides/automatisation-comptable` | hors funnel | AUCUN | Fusion en 301 dans `/cas-usages/finance-comptabilite` (section 2.3). |

### 1.3 Place de chaque page (396 lignes)

Une ligne par route du registre. « Requête principale » : celle de la section 2.2 (requête d'origine d'abord, puis priorité et volume). Les routes non servies sont hors funnel, avec leur redirection.

<details><summary>Table complète</summary>

| Route | Type | Indexable | Étape | CTA principal | Requête principale | Note |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | accueil | oui | considération | AUDIT | « agence ia » |  |
| `/services/agents-ia` | service pilier (avec sous-services) | oui | considération | AUDIT | « agent ia entreprise » |  |
| `/services/applications-internes` | service pilier (avec sous-services) | oui | considération | AUDIT | « application métier sur mesure » |  |
| `/services/automatisations` | service pilier (avec sous-services) | oui | considération | AUDIT | « automatisation des processus » |  |
| `/services/branding` | service pilier (avec sous-services) | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:330) |
| `/services/crm-scoring-routing` | service pilier (avec sous-services) | oui | considération | AUDIT | « automatisation crm » |  |
| `/services/donnees-reporting` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence data ia » |  |
| `/services/integration-claude` | service pilier (avec sous-services) | oui | considération | AUDIT | « claude entreprise » |  |
| `/services/landing-pages-tunnels` | service pilier (avec sous-services) | oui | considération | AUDIT | « création landing page » |  |
| `/services/prospection-automatisee` | service pilier (avec sous-services) | oui | considération | AUDIT | « prospection automatisée » |  |
| `/services/seo-geo-contenu` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence seo pme » |  |
| `/services/sequences-de-suivi` | service pilier (avec sous-services) | oui | considération | AUDIT | « relance automatique devis » |  |
| `/services/site-web-ia` | service pilier (avec sous-services) | oui | considération | AUDIT | « création site internet pme » |  |
| `/services/agent-qualification-leads` | sous-service | oui | considération | AUDIT | « agent ia qualification leads » |  |
| `/services/agent-support-client` | sous-service | oui | considération | AUDIT | « agence chatbot » |  |
| `/services/agent-traitement-documents` | sous-service | oui | considération | AUDIT | « agent ia de traitement de documents » |  |
| `/services/agents-ia-open-source` | sous-service | oui | considération | AUDIT | « agence agent ia open source » |  |
| `/services/audit-seo-technique` | sous-service | oui | considération | AUDIT | « agence audit seo » |  |
| `/services/automatisation-n8n` | sous-service | oui | considération | AUDIT | « agence n8n » |  |
| `/services/automatisation-reseaux-sociaux` | sous-service | oui | considération | AUDIT | « automatisation réseaux sociaux » |  |
| `/services/back-office-sur-mesure` | sous-service | oui | considération | AUDIT | « back office sur mesure » |  |
| `/services/centralisation-donnees` | sous-service | oui | considération | AUDIT | « centralisation des données » |  |
| `/services/charte-graphique-brand-book` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:334) |
| `/services/cold-email-b2b` | sous-service | oui | considération | AUDIT | « cold email b2b » |  |
| `/services/identite-de-marque` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:331) |
| `/services/integration-chatgpt-openai` | sous-service | oui | considération | AUDIT | « chatgpt entreprise » |  |
| `/services/integration-crm` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/crm-scoring-routing (astro.config.mjs:329) |
| `/services/integration-hermes-agent` | sous-service | oui | considération | AUDIT | « hermes agent entreprise » |  |
| `/services/integration-mistral-ai` | sous-service | oui | considération | AUDIT | « agence intégration mistral ai » |  |
| `/services/integration-openclaw` | sous-service | oui | considération | AUDIT | « openclaw entreprise » |  |
| `/services/landing-page-google-ads` | sous-service | oui | considération | AUDIT | « landing page google ads » |  |
| `/services/lovable` | sous-service | oui | considération | AUDIT | « agence lovable » |  |
| `/services/mvp-saas` | sous-service | oui | considération | AUDIT | « développement saas sur mesure » |  |
| `/services/naming-et-positionnement` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:333) |
| `/services/portail-client` | sous-service | oui | considération | AUDIT | « portail client sur mesure » |  |
| `/services/prospection-linkedin` | sous-service | oui | considération | AUDIT | « prospection linkedin » |  |
| `/services/redaction-seo-contenu` | sous-service | oui | considération | AUDIT | « agence rédaction seo » |  |
| `/services/referencement-ia` | sous-service | oui | considération | AUDIT | « agence geo » |  |
| `/services/refonte-de-marque` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:332) |
| `/services/relance-devis` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/sequences-de-suivi (astro.config.mjs:335) |
| `/services/seo-local` | sous-service | oui | considération | AUDIT | « agence seo local » |  |
| `/services/shopify` | sous-service | oui | considération | AUDIT | « agence shopify » |  |
| `/services/social-selling-ia` | sous-service | oui | considération | AUDIT | « social selling ia » |  |
| `/services/sur-mesure-headless` | sous-service | oui | considération | AUDIT | « développement web sur mesure » |  |
| `/services/webflow` | sous-service | oui | considération | AUDIT | « agence webflow » |  |
| `/services/wordpress` | sous-service | oui | considération | AUDIT | « agence wordpress » |  |
| `/services/agent-vocal-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « agent vocal ia » |  |
| `/services/automatisation-make` | service autonome (sans sous-service) | oui | considération | AUDIT | « automatisation make » |  |
| `/services/base-de-connaissance-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « chatbot interne entreprise » |  |
| `/services/consultant-ia-claude` | service autonome (sans sous-service) | oui | considération | AUDIT | « consultant ia » |  |
| `/services/developpement-sur-mesure` | service autonome (sans sous-service) | oui | considération | AUDIT | « développement logiciel sur mesure » |  |
| `/services/erp-crm-sur-mesure` | service autonome (sans sous-service) | oui | considération | AUDIT | « erp sur mesure » |  |
| `/services/ia-marketing` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence ia marketing » |  |
| `/services/implementation-ia-pme` | service autonome (sans sous-service) | oui | considération | AUDIT | « implémentation ia pme » |  |
| `/services/licences-claude-team-enterprise` | service autonome (sans sous-service) | oui | considération | AUDIT | « claude enterprise » |  |
| `/services/maintenance-growth` | service autonome (sans sous-service) | oui | considération | AUDIT | « maintenance site internet » |  |
| `/services/publicite-en-ligne` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence meta ads » |  |
| `/services/systeme-acquisition` | service autonome (sans sous-service) | oui | considération | AUDIT | « acquisition client b2b » |  |
| `/services/systeme-commercial` | service autonome (sans sous-service) | oui | considération | AUDIT | « développement commercial b2b » |  |
| `/services/systemes-operationnels-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence automatisation » |  |
| `/services/template-service-ref` | service autonome (sans sous-service) | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services (astro.config.mjs:262) |
| `/secteurs/agence` | secteur | noindex | décision | CONTACT | - | exception : Partenariat marque blanche, noindex voulu (Q12). |
| `/secteurs/batiment` | secteur | oui | considération | AUDIT | « ia btp » |  |
| `/secteurs/comptabilite` | secteur | oui | considération | AUDIT | « ia expert comptable » |  |
| `/secteurs/conseil` | secteur | oui | considération | AUDIT | « agent ia cabinet de conseil » |  |
| `/secteurs/e-commerce` | secteur | oui | considération | AUDIT | « ia e-commerce » |  |
| `/secteurs/esn` | secteur | oui | considération | AUDIT | « agent ia esn » |  |
| `/secteurs/formation` | secteur | oui | considération | AUDIT | « agent ia organisme de formation » |  |
| `/secteurs/immobilier` | secteur | oui | considération | AUDIT | « ia immobilier » |  |
| `/secteurs/industrie-logistique` | secteur | oui | considération | AUDIT | « ia industrie » |  |
| `/secteurs/juridique` | secteur | oui | considération | AUDIT | « avocat ia » |  |
| `/secteurs/liberal-independant` | secteur | oui | considération | AUDIT | « ia profession libérale » |  |
| `/secteurs/rh-recrutement` | secteur | oui | considération | AUDIT | « ia recrutement » |  |
| `/secteurs/services-b2b` | secteur | oui | considération | AUDIT | « agent ia services b2b » |  |
| `/secteurs/startup-logiciel` | secteur | oui | considération | AUDIT | « intégrer l'ia dans son saas » |  |
| `/secteurs/therapeutes` | secteur | oui | considération | AUDIT | - |  |
| `/implantations/bordeaux` | implantation | oui | considération | AUDIT | « agence ia bordeaux » |  |
| `/implantations/dijon` | implantation | oui | considération | AUDIT | « agence ia dijon » |  |
| `/implantations/lille` | implantation | oui | considération | AUDIT | « agence ia lille » |  |
| `/implantations/lyon` | implantation | oui | considération | AUDIT | « agence ia lyon » |  |
| `/implantations/marseille` | implantation | oui | considération | AUDIT | « agence ia marseille » |  |
| `/implantations/montpellier` | implantation | oui | considération | AUDIT | « agence ia montpellier » |  |
| `/implantations/nantes` | implantation | oui | considération | AUDIT | « agence ia nantes » |  |
| `/implantations/paris` | implantation | oui | considération | AUDIT | « agence ia paris » |  |
| `/implantations/strasbourg` | implantation | oui | considération | AUDIT | « agence ia strasbourg » |  |
| `/implantations/toulouse` | implantation | oui | considération | AUDIT | « agence ia toulouse » |  |
| `/cas-clients/amploi` | cas client | oui | considération | AUDIT | « amploi » |  |
| `/cas-clients/balzeo` | cas client | oui | considération | AUDIT | « balzeo » |  |
| `/cas-clients/brow-x-professionnel` | cas client | oui | considération | AUDIT | « brow.x » |  |
| `/cas-clients/createca` | cas client | oui | considération | AUDIT | « createca » |  |
| `/cas-clients/desangles-peinture` | cas client | oui | considération | AUDIT | « desangles peinture » |  |
| `/cas-clients/inbound-value` | cas client | oui | considération | AUDIT | « inbound value » |  |
| `/cas-clients/isabelle-diaz-naturopathe` | cas client | oui | considération | AUDIT | « isabelle diaz » |  |
| `/cas-clients/izakaya-marrakech` | cas client | oui | considération | AUDIT | « izakaya marrakech » |  |
| `/cas-clients/les-carnets-de-montpellier` | cas client | oui | considération | AUDIT | « carnets de montpellier » |  |
| `/cas-clients/prototypes-internes` | cas client | oui | considération | AUDIT | - |  |
| `/cas-clients/sprinkable-airess` | cas client | oui | considération | AUDIT | « sprinkable » |  |
| `/cas-clients/virtuoseos` | cas client | oui | considération | AUDIT | « virtuoseos » |  |
| `/cas-clients/waimia-os` | cas client | oui | considération | AUDIT | « waimia os » |  |
| `/cas-usages/centraliser-donnees` | cas d'usage | oui | considération | AUDIT | « centraliser ses données » |  |
| `/cas-usages/finance-comptabilite` | cas d'usage | oui | considération | AUDIT | « automatisation comptable » |  |
| `/cas-usages/generer-plus-de-leads` | cas d'usage | oui | considération | AUDIT | « suivi des leads » |  |
| `/cas-usages/reduire-reporting` | cas d'usage | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/centraliser-donnees (src/data/depublished.ts:61) |
| `/cas-usages/reduire-temps-cms` | cas d'usage | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:59) |
| `/cas-usages/rh` | cas d'usage | oui | considération | AUDIT | « chatbot rh » |  |
| `/cas-usages/standardiser-processus` | cas d'usage | oui | considération | AUDIT | « standardiser les opérations » |  |
| `/cas-usages/support-sav` | cas d'usage | oui | considération | AUDIT | « automatisation service client » |  |
| `/demonstrations/avant-apres` | démonstration | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:57) |
| `/demonstrations/integration-claude` | démonstration | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/integration-claude (astro.config.mjs:341) |
| `/demonstrations/site-web-intelligent` | démonstration | noindex | considération | AUDIT | - |  |
| `/ressources/guides/accompagnement-ia-pme` | guide | oui | considération | AUDIT | « accompagnement ia » | exception : « accompagnement ia » : chercher un prestataire ; guide du silo conseil. |
| `/ressources/guides/agent-ia-definition` | guide | oui | découverte | LEAD:calculateur-roi-ia | « agent ia » |  |
| `/ressources/guides/agent-sav-architecture` | guide | oui | découverte | LEAD:calculateur-roi-ia | « architecture agent ia sav » |  |
| `/ressources/guides/ai-act-pme-calendrier` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /blog/ai-act-pme-utilisatrice-ia (src/data/depublished.ts:101) |
| `/ressources/guides/aides-financement-projet-ia` | guide | oui | découverte | LEAD:diagnostic-maturite-ia | « financement ia pme » |  |
| `/ressources/guides/audit-geo-pme` | guide | oui | découverte | LEAD:grille-audit-site-internet | « audit geo » |  |
| `/ressources/guides/automatisation-comptable` | guide | oui | hors funnel | AUCUN | - | exception : Fusion en 301 dans `/cas-usages/finance-comptabilite` (section 2.3). |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | guide | oui | découverte | LEAD:calculateur-roi-ia | « automatisation factures fournisseurs » |  |
| `/ressources/guides/cahier-des-charges-site-internet` | guide | oui | découverte | LEAD:grille-audit-site-internet | « cahier des charges site internet » |  |
| `/ressources/guides/chatbot-transparence-article-50` | guide | oui | découverte | LEAD:charte-ia-entreprise | « chatbot et ai act » |  |
| `/ressources/guides/chatgpt` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « fonctionnement de chatgpt » |  |
| `/ressources/guides/chatgpt-business` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « chatgpt business » |  |
| `/ressources/guides/chatgpt-dots` | guide | oui | découverte | LEAD:calculateur-roi-ia | « chatgpt dots » |  |
| `/ressources/guides/choisir-agence-ia-pme` | guide | oui | considération | AUDIT | « choisir agence ia pme » | exception : « comment choisir une agence ia » : comparer des prestataires. |
| `/ressources/guides/claude-api` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude api » |  |
| `/ressources/guides/claude-code-entreprise` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude code entreprise » |  |
| `/ressources/guides/claude-code-mods` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « mods claude code » |  |
| `/ressources/guides/claude-cowork` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude cowork » |  |
| `/ressources/guides/claude-design` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude design » |  |
| `/ressources/guides/claude-desktop` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude desktop » |  |
| `/ressources/guides/claude-duet` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude duet » |  |
| `/ressources/guides/claude-en-panne` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude en panne » |  |
| `/ressources/guides/claude-finance-pme` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/finance-comptabilite (src/data/depublished.ts:96) |
| `/ressources/guides/claude-fonctionnalites-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude prix » |  |
| `/ressources/guides/claude-for-small-business` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude for small business » |  |
| `/ressources/guides/claude-gratuit` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude gratuit » |  |
| `/ressources/guides/claude-ia` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude ia » |  |
| `/ressources/guides/claude-in-chrome-entreprise` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude extension » |  |
| `/ressources/guides/claude-managed-agents` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude agent » |  |
| `/ressources/guides/claude-plugins-entreprise` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude plugins » |  |
| `/ressources/guides/claude-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « déployer claude pme » |  |
| `/ressources/guides/claude-rgpd-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude rgpd » |  |
| `/ressources/guides/claude-skills` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude skills » |  |
| `/ressources/guides/claude-tpe` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-pme (src/data/depublished.ts:100) |
| `/ressources/guides/combien-coute-un-agent-ia-pme` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/cout-projet-ia-pme (src/data/depublished.ts:99) |
| `/ressources/guides/cout-integration-claude-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « prix intégration claude » |  |
| `/ressources/guides/cout-projet-ia-pme` | guide | oui | considération | AUDIT | « combien coûte un agent ia » | exception : « combien coûte un projet ia » : chiffrer un achat. |
| `/ressources/guides/deepseek` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme (src/data/depublished.ts:94) |
| `/ressources/guides/devis-automatise` | guide | oui | découverte | LEAD:calculateur-roi-ia | « devis automatisé » |  |
| `/ressources/guides/exports-erp-assistant-ia` | guide | oui | découverte | LEAD:calculateur-roi-ia | « export erp ia » |  |
| `/ressources/guides/financement-formation-ia-opco` | guide | oui | découverte | LEAD:diagnostic-maturite-ia | « financement formation ia opco » |  |
| `/ressources/guides/gemini` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « gemini entreprise » |  |
| `/ressources/guides/grok` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme (src/data/depublished.ts:93) |
| `/ressources/guides/hermes-agent` | guide | oui | découverte | LEAD:calculateur-roi-ia | « hermes agent » |  |
| `/ressources/guides/ia-image-entreprise` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « ia image entreprise » | publiée le 11/12 (PR #382), au sitemap du build de `main` e806be08 ; ligne du registre écrite à la main (registre, section 6) |
| `/ressources/guides/ia-video-entreprise` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « ia vidéo entreprise » | publiée le 11/12 (PR #382), au sitemap du build de `main` e806be08 ; ligne du registre écrite à la main (registre, section 6) |
| `/ressources/guides/installer-claude-code` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « installer claude code » |  |
| `/ressources/guides/installer-n8n` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « hostinger n8n » |  |
| `/ressources/guides/llm-rag-dirigeant` | guide | oui | découverte | LEAD:calculateur-roi-ia | « llm » |  |
| `/ressources/guides/mcp-claude` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « mcp claude » |  |
| `/ressources/guides/mesurer-visibilite-ia-chatgpt` | guide | oui | découverte | LEAD:grille-audit-site-internet | « surveiller visibilité ia chatgpt » |  |
| `/ressources/guides/mistral-ai` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « le chat mistral » |  |
| `/ressources/guides/mode-agent-chatgpt-agents-claude` | guide | oui | découverte | LEAD:calculateur-roi-ia | « mode agent chatgpt » |  |
| `/ressources/guides/n8n-auto-heberge-rgpd` | guide | oui | découverte | LEAD:charte-ia-entreprise | « n8n self hosted » |  |
| `/ressources/guides/n8n-prix` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n prix » |  |
| `/ressources/guides/nod-n8n` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « nod n8n » |  |
| `/ressources/guides/openclaw` | guide | oui | découverte | LEAD:calculateur-roi-ia | « openclaw » |  |
| `/ressources/guides/prompt-engineering-pme` | guide | oui | découverte | LEAD:diagnostic-maturite-ia | « prompt optimizer » |  |
| `/ressources/guides/publicite-chatgpt` | guide | oui | découverte | LEAD:grille-audit-site-internet | « publicité chatgpt » |  |
| `/ressources/guides/quel-modele-claude-choisir` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude opus » |  |
| `/ressources/guides/refonte-logiciel-metier` | guide | oui | découverte | LEAD:calculateur-roi-ia | « refonte logiciel » |  |
| `/ressources/guides/refonte-site-internet` | guide | oui | découverte | LEAD:grille-audit-site-internet | « refonte site internet » |  |
| `/ressources/guides/rgpd-agents-ia-checklist` | guide | oui | découverte | LEAD:charte-ia-entreprise | « rgpd et agents ia » |  |
| `/ressources/guides/roi-automatisation` | guide | oui | découverte | LEAD:diagnostic-maturite-ia | « calcul du roi d'une automatisation » |  |
| `/ressources/guides/rpa-ou-agent-ia` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « rpa ou agent ia » |  |
| `/ressources/guides/second-cerveau-entreprise` | guide | oui | découverte | LEAD:calculateur-roi-ia | « second cerveau en entreprise » |  |
| `/ressources/guides/taches-a-automatiser-pme` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « automatisation des tâches » |  |
| `/ressources/guides/tutoriel-make-tri-emails-claude` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « tutoriel make » |  |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « quelle ia choisir en 2026 » |  |
| `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude code vs codex » |  |
| `/ressources/comparatifs/claude-code-vs-cursor` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude code vs cursor » |  |
| `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | comparatif | oui | découverte | LEAD:calculateur-roi-ia | « claude duet vs chatgpt dots » |  |
| `/ressources/comparatifs/claude-platform-vs-openai-platform` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude platform » |  |
| `/ressources/comparatifs/claude-vs-chatgpt-pme` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude vs chatgpt » |  |
| `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | comparatif | oui | considération | AUDIT | « crm sur mesure » | exception : Sur mesure contre marché : choix d'un mode de réalisation. |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | comparatif | oui | considération | AUDIT | « formateur ia » | exception : Compare des modes de réalisation, dont l'agence. |
| `/ressources/comparatifs/geo-vs-seo` | comparatif | oui | découverte | LEAD:grille-audit-site-internet | « geo vs seo » |  |
| `/ressources/comparatifs/hermes-agent-vs-openclaw` | comparatif | oui | découverte | LEAD:calculateur-roi-ia | « hermes agent vs openclaw » |  |
| `/ressources/comparatifs/logiciel-gestion-chantier-btp` | comparatif | oui | découverte | LEAD:calculateur-roi-ia | « logiciel btp » |  |
| `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | comparatif | oui | considération | AUDIT | « price lovable » | exception : Outil contre développement sur mesure. |
| `/ressources/comparatifs/meilleurs-crm-pme` | comparatif | oui | découverte | LEAD:calculateur-roi-ia | « meilleur crm pme » |  |
| `/ressources/comparatifs/mistral-vs-claude-pme` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « mistral vs claude » |  |
| `/ressources/comparatifs/n8n-vs-make` | comparatif | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n vs make » |  |
| `/ressources/comparatifs/n8n-vs-make-vs-zapier` | comparatif | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n vs make vs zapier » |  |
| `/ressources/comparatifs/site-web-intelligent-vs-wordpress` | comparatif | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:58) |
| `/ressources/outils/calculateur-roi-ia` | outil / lead magnet | oui | découverte | LEAD:calculateur-roi-ia | « roi ia » |  |
| `/ressources/outils/calendrier-sorties-claude` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « calendrier sorties claude » |  |
| `/ressources/outils/charte-ia-entreprise` | outil / lead magnet | oui | découverte | LEAD:charte-ia-entreprise | « charte ia entreprise » |  |
| `/ressources/outils/checklist-90-jours-claude` | outil / lead magnet | oui | découverte | LEAD:checklist-90-jours-claude | « checklist claude en 90 jours » |  |
| `/ressources/outils/grille-audit-site-internet` | outil / lead magnet | oui | découverte | LEAD:grille-audit-site-internet | « grille audit site web » |  |
| `/ressources/outils/grille-taches-a-automatiser` | outil / lead magnet | oui | découverte | LEAD:grille-taches-a-automatiser | « grille des tâches à automatiser » |  |
| `/ressources/outils/guide-achat-claude-pme` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « guide d'achat claude 2026 » |  |
| `/ressources/outils/kit-conformite-claude-entreprise` | outil / lead magnet | oui | découverte | LEAD:kit-conformite-claude-entreprise | « kit conformité claude en entreprise » |  |
| `/ressources/outils/pack-skills-claude-pme` | outil / lead magnet | oui | découverte | LEAD:pack-skills-claude-pme | « pack de 8 skills claude » |  |
| `/ressources/outils/prix-llm-pme` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « prix llm » |  |
| `/ressources/outils/score-maturite-ia` | outil / lead magnet | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (astro.config.mjs:344) |
| `/ressources/diagnostics/claude-pme` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-pme (src/data/depublished.ts:52) |
| `/ressources/diagnostics/maturite-ia` | diagnostic | oui | découverte | LEAD:diagnostic-maturite-ia | « diagnostic ia » |  |
| `/ressources/diagnostics/referent-ia` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (src/data/depublished.ts:53) |
| `/ressources/diagnostics/site-web-intelligent` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (src/data/depublished.ts:54) |
| `/blog/acces-agent-ia-identifiants-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « agent ia accès identifiants entreprise » |  |
| `/blog/agent-de-code-ci-github-actions` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude code github » |  |
| `/blog/agent-ia-24-7-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « agent ia 24/7 pour pme » |  |
| `/blog/agent-ia-entreprise-exemples` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « exemples agent ia entreprise » |  |
| `/blog/agent-ia-gratuit` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « agent ia gratuit » |  |
| `/blog/agent-ia-toujours-actif-missions-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « agent ia toujours actif exemples » |  |
| `/blog/agent-ia-vs-automatisation-classique-2026` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « ia vs automatisation » |  |
| `/blog/agents-ia-toujours-actifs-pme` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « agent ia open source entreprise » |  |
| `/blog/ai-act-article-50-images-publicitaires` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « image publicitaire ia obligation de signaler » |  |
| `/blog/ai-act-pme-utilisatrice-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ai act obligations entreprise » |  |
| `/blog/ai-caiq-questionnaire-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ai-caiq » |  |
| `/blog/ai-mode-google-ai-overviews-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « ai mode » |  |
| `/blog/analyser-avis-clients-ia-rgpd` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « analyser avis clients ia » |  |
| `/blog/apparaitre-dans-chatgpt-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « apparaître sur chatgpt » |  |
| `/blog/application-metier-exemples-pme` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « application métier » |  |
| `/blog/applications-internes-build-vs-buy-pme` | billet de blog | oui | considération | AUDIT | « développer ou acheter un outil métier » | exception : Développer ou acheter. |
| `/blog/architecte-ia-role-pme` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « architecte ia » |  |
| `/blog/audit-site-internet-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « audit site internet » |  |
| `/blog/automatisation-processus-metiers-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/automatisations (src/data/depublished.ts:98) |
| `/blog/automatiser-relance-devis-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatiser relance devis n8n » |  |
| `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « automatiser les relances b2b sans commercial » |  |
| `/blog/automatiser-veille-claude-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatiser sa veille avec n8n » |  |
| `/blog/avis-n8n-vs-zapier-2026` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n vs zapier » |  |
| `/blog/bloquer-entrainement-ia-robots-txt` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « bloquer entraînement ia robots.txt » |  |
| `/blog/cabler-son-crm-en-10-jours` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « configurer son crm en 10 jours » |  |
| `/blog/cahier-des-charges-refonte-site` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « cahier des charges refonte site internet » |  |
| `/blog/chatbot-rh-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/rh (src/data/depublished.ts:103) |
| `/blog/chatgpt-dots-regles-personnalisees-approbations` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « chatgpt dots règles » |  |
| `/blog/chatgpt-pro-ou-business-petite-equipe` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « chatgpt pro ou business » |  |
| `/blog/chatgpt-shopping-e-commerce` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/e-commerce (src/data/depublished.ts:114) |
| `/blog/claude-chatgpt-mistral-offres-equipe` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude team vs chatgpt business » |  |
| `/blog/claude-code-skills` | billet de blog | oui | découverte | LEAD:pack-skills-claude-pme | « claude code skills » |  |
| `/blog/claude-cowork-vs-claude-code` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude cowork vs claude code » |  |
| `/blog/claude-cowork-windows` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude cowork windows » |  |
| `/blog/claude-duet-france-acces-rgpd` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude duet france » |  |
| `/blog/claude-duet-ou-claude-cowork` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude duet cowork » |  |
| `/blog/claude-extension-chrome` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-in-chrome-entreprise (src/data/depublished.ts:108) |
| `/blog/claude-for-manufacturing-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/industrie-logistique (src/data/depublished.ts:120) |
| `/blog/claude-max-ou-team-petite-equipe` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-fonctionnalites-pme (src/data/depublished.ts:107) |
| `/blog/claude-max-pme` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude max » |  |
| `/blog/claude-microsoft-copilot-pme` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude copilot » |  |
| `/blog/claude-pro-vs-team` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude pro vs team » |  |
| `/blog/cles-api-automatisation-securite-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « clé api claude » |  |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « cloud souverain français » |  |
| `/blog/cnil-email-professionnel-devine-prospection` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « reconstitution adresse email professionnelle cnil » |  |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | billet de blog | oui | considération | AUDIT | « combien coûte un logiciel métier sur mesure » | exception : Chiffrer un achat sur mesure. |
| `/blog/comptes-ia-personnels-depart-salarie` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « départ salarié compte ia personnel » |  |
| `/blog/connecter-claude-wordpress-shopify-mcp` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude et wordpress » |  |
| `/blog/consultation-cse-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « consultation cse ia » |  |
| `/blog/contenu-ia-seo-google-penalise` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « google contenu ia » |  |
| `/blog/cout-agent-ia-toujours-actif` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « coût agent ia toujours actif » |  |
| `/blog/creer-agent-ia-claude` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « agent ia claude » |  |
| `/blog/dossier-competences-ia-esn` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « dossier de compétences ia » |  |
| `/blog/dust-vs-agent-sur-mesure` | billet de blog | oui | considération | AUDIT | « dust vs agent sur mesure » | exception : Outil du marché contre agent sur mesure. |
| `/blog/etre-cite-par-perplexity` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « comment être référencé sur perplexity » |  |
| `/blog/expertise-cse-projet-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « expertise cse nouvelles technologies ia » |  |
| `/blog/facture-electronique-reception-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « facture électronique réception PME » |  |
| `/blog/faux-avis-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « faux avis ia » |  |
| `/blog/formation-ia-cpf-qualiopi` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « formation ia cpf » |  |
| `/blog/formation-ia-finance-pme` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « formation ia finance » |  |
| `/blog/formation-ia-generative-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « formation ia générative pme » |  |
| `/blog/formation-ia-marketing-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « formation ia marketing » |  |
| `/blog/formation-ia-rh-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « formation ia rh » |  |
| `/blog/forward-deployed-engineer` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « forward deployed engineer » |  |
| `/blog/fusionner-chatgpt-personnel-business` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « migrer compte chatgpt personnel vers business » |  |
| `/blog/gems-gemini-competences-workspace` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « gems gemini compétences » |  |
| `/blog/geo-local-recommande-par-les-ia` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « geo local » |  |
| `/blog/gpt-actions-personnalisees-mcp` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « actions personnalisées gpt plugin » |  |
| `/blog/ia-agence-communication` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ia pour agences de communication » |  |
| `/blog/ia-artisan-batiment` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/batiment (src/data/depublished.ts:112) |
| `/blog/ia-auto-hebergee-open-webui-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « open webui » |  |
| `/blog/ia-cabinet-comptable` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia cabinet comptable » |  |
| `/blog/ia-cabinet-conseil` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia cabinet de conseil » |  |
| `/blog/ia-e-commercant` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/e-commerce (src/data/depublished.ts:113) |
| `/blog/ia-editeur-saas` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « ia éditeur saas » |  |
| `/blog/ia-entretiens-annuels-cse-rgpd` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ia entretien annuel » |  |
| `/blog/ia-equipe-commerciale` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « ia équipe commerciale » |  |
| `/blog/ia-esn` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia pour esn » |  |
| `/blog/ia-organisme-de-formation` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia organisme de formation » |  |
| `/blog/ia-pme-guide-complet-2026` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « guide intelligence artificielle pme » |  |
| `/blog/ia-pme-industrielle` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/industrie-logistique (src/data/depublished.ts:119) |
| `/blog/ia-pour-powerpoint-entreprise` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « ia pour powerpoint » |  |
| `/blog/ia-reponse-appel-offres-pme` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « ia réponse appel d'offres » |  |
| `/blog/ia-rh-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/rh (src/data/depublished.ts:102) |
| `/blog/ia-sav-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/support-sav (src/data/depublished.ts:95) |
| `/blog/ia-zendesk-intercom-vs-assistant` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « ia zendesk ou chatgpt service client » |  |
| `/blog/installer-hermes-agent-premier-agent` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « installer hermes agent » |  |
| `/blog/landing-page-qui-convertit-methode-2026` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/landing-pages-tunnels (src/data/depublished.ts:67) |
| `/blog/limova-avis-alternative` | billet de blog | oui | considération | AUDIT | « limova avis » | exception : Avis sur un outil et alternative sur mesure. |
| `/blog/logiciel-seo-ia-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « logiciel seo ia pour pme » |  |
| `/blog/make-gestion-erreurs-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « make gestion des erreurs » |  |
| `/blog/meilleure-ia-pour-coder` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « meilleure ia pour coder » |  |
| `/blog/mods-claude-code-securite-pme` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « mods claude code sécurité » |  |
| `/blog/n8n-c-est-quoi` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n c'est quoi » |  |
| `/blog/openclaw-2-0-migration-changements` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « openclaw 2.0 » |  |
| `/blog/plafond-depense-api-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « plafond dépense api openai » |  |
| `/blog/poc-ou-mvp-differences-pme` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « poc mvp » |  |
| `/blog/questionnaire-securite-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questionnaire de sécurité fournisseur ia » |  |
| `/blog/questionnaire-securite-portail-achat` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questionnaire sécurité portail fournisseur » |  |
| `/blog/questions-editeur-logiciel-fonction-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questions fournisseur ia saas » |  |
| `/blog/refonte-site-seo-sans-perdre-trafic` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « refonte seo » |  |
| `/blog/registre-maitrise-ia-article-4` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « registre maîtrise ia article 4 » |  |
| `/blog/relance-factures-impayees-automatique-pme` | billet de blog | oui | découverte | LEAD:pack-skills-claude-pme | « relance factures impayées automatique » |  |
| `/blog/remplacer-excel-par-une-application` | billet de blog | oui | considération | AUDIT | « remplacer excel par une application » | exception : Quand, comment, combien : chiffrer un remplacement sur mesure. |
| `/blog/risques-claude-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « risques claude pme » |  |
| `/blog/saisie-automatique-factures-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatisation de la saisie comptable » |  |
| `/blog/securiser-openclaw-checklist` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « sécuriser openclaw » |  |
| `/blog/seo-geo-etre-cite-par-les-ia-generatives` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « generative engine optimization » |  |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « tableau de bord pme » |  |
| `/blog/transcription-reunions-ia-salaries` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « transcription réunion ia salariés » |  |
| `/blog/trier-emails-entrant-claude-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « trier emails claude n8n » |  |
| `/blog/veille-reglementaire-automatisee-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « veille réglementaire automatisée » |  |
| `/blog/webflow-vs-wordpress-vs-site-code-ia-2026` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:68) |
| `/blog/workflow-erreur-n8n-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n error workflow » |  |
| `/blog/workflow-ia-exemples-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/automatisations (src/data/depublished.ts:97) |
| `/blog/cepd-interet-legitime-ia-lignes-directrices` | actualité | oui | découverte | LEAD:charte-ia-entreprise | « intérêt légitime ia rgpd » |  |
| `/blog/claude-artefacts-applications-bureau` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « claude artefact application mac windows » |  |
| `/blog/claude-design-standalone-fermeture-14-decembre-2026` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « claude design fermeture » |  |
| `/blog/claude-duet-lancement-21-octobre-2026` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « anthropic duet » |  |
| `/blog/claude-fable-5-2-mythos-5-2` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « claude mythos » |  |
| `/blog/claude-managed-agents-amazon-bedrock` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « claude managed agents bedrock » |  |
| `/blog/claude-meetings-pme` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « claude meetings » |  |
| `/blog/claude-projets-coordinateur-team` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « nouveaux projets claude team » |  |
| `/blog/claude-sheets-whiteboards-data` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « claude sheets » |  |
| `/blog/claude-ship-pme` | actualité | oui | découverte | LEAD:guide-achat-claude-pme | « claude ship » |  |
| `/blog/fiche-entreprise-chatgpt-business-hub` | actualité | oui | découverte | LEAD:grille-audit-site-internet | « fiche entreprise chatgpt » |  |
| `/blog/gemini-agent-minis-workspace-pme` | actualité | oui | découverte | LEAD:calculateur-roi-ia | « gemini agent minis workspace » |  |
| `/blog/gpt-6-2-astra-sol-pme` | actualité | oui | découverte | LEAD:diagnostic-maturite-ia | « gpt-6.2 » |  |
| `/blog/hermes-agent-v0-22-modeles-locaux-connecteurs` | actualité | oui | découverte | LEAD:calculateur-roi-ia | « hermes agent v0.22 » |  |
| `/blog/n8n-3-stable-migration` | actualité | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n 3 » |  |
| `/blog/n8n-self-healing-workflows` | actualité | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n self-healing » |  |
| `/blog/plugin-make-claude` | actualité | oui | découverte | LEAD:grille-taches-a-automatiser | « plugin make claude » |  |
| `/lp/hub` | landing page (LP) | noindex | décision | CONTACT | - |  |
| `/lp/implementation-ia` | landing page (LP) | noindex | décision | CONTACT | - |  |
| `/lp/logiciel-metier` | landing page (LP) | noindex | décision | CONTACT | - |  |
| `/lp/site-web-intelligent` | landing page (LP) | noindex | décision | CONTACT | - |  |
| `/lp/systeme-acquisition` | landing page (LP) | noindex | décision | CONTACT | - |  |
| `/lp/systeme-ia-marketing` | landing page (LP) | noindex | décision | CONTACT | - |  |
| `/lp/visibilite-google-ia` | landing page (LP) | noindex | décision | CONTACT | - |  |
| `/tarifs` | tarifs | oui | décision | CONTACT | « tarif agence ia » |  |
| `/tarifs/marketing-digital` | tarifs | oui | décision | CONTACT | « tarif agence de communication digitale » |  |
| `/contact` | contact | oui | décision | CONTACT | - |  |
| `/audit-ia-pme` | page audit | oui | considération | AUDIT | « audit ia » |  |
| `/audit-site-web-intelligent` | page audit | non servie | hors funnel | AUCUN | - | non servie : 301 vers /audit-ia-pme (src/data/depublished.ts:50) |
| `/conformite-ia` | page audit | oui | considération | AUDIT | « conformité ia » |  |
| `/formations/agents-ia` | formation | oui | décision | CONTACT | « formation agent ia » |  |
| `/formations/automatisation` | formation | oui | décision | CONTACT | « formation automatisation » |  |
| `/formations/chatgpt` | formation | oui | décision | CONTACT | « formation chatgpt » |  |
| `/formations/claude` | formation | oui | décision | CONTACT | « formation claude » |  |
| `/formations/claude-code` | formation | oui | décision | CONTACT | « formation claude code » |  |
| `/formations/ia-entreprise` | formation | oui | décision | CONTACT | « formation ia dirigeant » |  |
| `/formations/ia-hotellerie-restauration` | formation | oui | décision | CONTACT | « formation ia hôtellerie restauration » |  |
| `/formations/make` | formation | oui | décision | CONTACT | « formation make » |  |
| `/formations/n8n` | formation | oui | décision | CONTACT | « formation n8n » |  |
| `/agence` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |  |
| `/agence/methode` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |  |
| `/manifesto` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |  |
| `/technologies` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | « stack ia pour pme » |  |
| `/equipe/simon-beros` | auteur (équipe) | oui | après-vente/confiance | APPEL15 | « simon beros » |  |
| `/cgv` | légale / transparence | oui | hors funnel | AUCUN | - |  |
| `/mentions-legales` | légale / transparence | oui | hors funnel | AUCUN | - |  |
| `/politique-confidentialite` | légale / transparence | oui | hors funnel | AUCUN | - |  |
| `/sources-methodologie` | légale / transparence | oui | hors funnel | AUCUN | - |  |
| `/actualites` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | « claude actualité » |  |
| `/blog` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  |
| `/cas-clients` | hub / index | oui | considération | AUDIT | « réalisations ia » | exception : Liste des preuves. |
| `/cas-usages` | hub / index | oui | considération | AUDIT | « cas d'usage ia en pme » | exception : Solutions par problème métier. |
| `/formations` | hub / index | oui | décision | CONTACT | « formation ia » | exception : Hub des formations : acheter une formation sur devis (Q28). |
| `/implantations` | hub / index | oui | considération | AUDIT | - | exception : Choisir une agence locale. |
| `/ressources` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  |
| `/ressources/comparatifs` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  |
| `/ressources/guides` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  |
| `/ressources/outils` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  |
| `/services` | hub / index | oui | considération | AUDIT | « prestataire ia » | exception : Catalogue des services : comparer les offres. |
| `/bienvenue/contact` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  |
| `/bienvenue/livre-blanc` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  |
| `/bienvenue/newsletter` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  |
| `/plan-du-site` | utilitaire (plan du site) | hors sitemap | hors funnel | AUCUN | - |  |
| `/ressources/exemples-landing-pages` | autre (page bespoke) | oui | découverte | LEAD:grille-audit-site-internet | « exemples landing pages » |  |
| `/ressources/templates-n8n` | autre (page bespoke) | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n templates » |  |
| `/_audit-site-web-intelligent` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro |
| `/_expertise-claude` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro |
| `/demonstrations/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro |
| `/equipe/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro |
| `/ressources/diagnostics/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro |
| `/secteurs/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro |

</details>
## 2. Requêtes

### 2.1 Règles

1. Une requête vise une page et une seule ; une page indexable porte au moins une requête, ou « aucune » avec sa raison (section 2.4).
2. La cible est une page servie et indexable (registre : « oui » ou « inconnu »), jamais la source d'une redirection.
3. Les recommandations Ahrefs et Semrush priment sur l'intuition du juge pour le choix de la cible (« Elle prime sur l'intuition du juge », `29-goal-excellence-pages.md:73`) ; quand une tâche R2 livrée plus tard a créé une page dédiée, la page dédiée l'emporte et la recommandation devient une section qui la lie (« agent ia gratuit »).
4. Les pages protégées gardent leur requête (section 0, section 2.6).
5. `keywords.json` est réaligné sur cette table dans une PR dédiée (lot L1, décision du 6/12, `21-goal-seo-geo-registre.md:88`), avec la carte `docs/seo/carte-thematique-waimia.csv`, périmée par endroits (pilier `automatisations` pour « agence automatisation ia », secteurs notés noindex).

### 2.2 Table requête → page cible (586 lignes)

Actions : « garder » (cible inchangée), « garder (arbitré) » (cible inchangée malgré un signal contraire, raison donnée), « recibler », « ajouter ». Volume : `keywords.json` ou `31-` ; « n.m. » = non mesuré.

<details><summary>Table complète</summary>

| Requête | Volume | Cible | Action | Ancienne cible | Raison et source |
| --- | --- | --- | --- | --- | --- |
| `agence automatisation` | 720 | `/services/systemes-operationnels-ia` | garder | - | - |
| `agence automatisation ia` | 480 | `/services/systemes-operationnels-ia` | garder (arbitré) | - | décision du 6/12 (annexe M, `21-goal-seo-geo-registre.md:79`) : reste sur `systemes-operationnels-ia` ; seule `/implantations/toulouse` apparaît (64, 4 impressions) |
| `automatisation ia` | 1 000 | `/services/automatisations` | garder | - | - |
| `automatisation des processus` | 1 300 | `/services/automatisations` | garder | - | - |
| `automatisation des processus métiers` | 590 | `/services/automatisations` | recibler | `/blog/automatisation-processus-metiers-pme` | ancienne cible redirigée en 301 (`src/data/depublished.ts:98`) : la destination porte la requête |
| `workflow ia` | 210 | `/services/automatisations` | recibler | `/blog/workflow-ia-exemples-pme` | cible redirigée en 301 (`src/data/depublished.ts:97`) |
| `application métier` | 1 300 | `/blog/application-metier-exemples-pme` | garder | - | - |
| `application métier sur mesure` | 880 | `/services/applications-internes` | garder (arbitré) | - | intention d'achat : page de service ; le billet `/blog/application-metier-exemples-pme`, classé avant (25,5 contre 51,1) retire « sur mesure » de son title et de son H1 et lie le service avec cette ancre |
| `logiciel sur mesure` | 1 000 | `/services/developpement-sur-mesure` | recibler | `/services/applications-internes` | même famille que « développement logiciel sur mesure » |
| `développement logiciel sur mesure` | 1 300 | `/services/developpement-sur-mesure` | recibler | `/services/applications-internes` | page créée pour cette famille (R2 E2, `24-tri-R2.tsv`) |
| `agence n8n` | 320 | `/services/automatisation-n8n` | garder | - | - |
| `automatisation n8n` | 210 | `/services/automatisation-n8n` | garder | - | - |
| `n8n prix` | 170 | `/ressources/guides/n8n-prix` | garder (arbitré) | - | prix du logiciel : intention d'information, le guide reste la cible ; seule `/services/automatisation-n8n` apparaît (8, 1 impression) : ce couple la rend protégée (requête suivie, section 0), elle garde title et H1 sans prendre la requête et lie le guide (exception de 2.6) |
| `n8n vs make` | 590 | `/ressources/comparatifs/n8n-vs-make` | garder | - | - |
| `n8n vs zapier` | 390 | `/blog/avis-n8n-vs-zapier-2026` | garder | - | - |
| `automatisation make` | 480 | `/services/automatisation-make` | garder | - | - |
| `agence make` | 320 | `/services/automatisation-make` | garder | - | - |
| `agence chatbot` | 320 | `/services/agent-support-client` | garder | - | - |
| `chatbot service client` | 320 | `/services/agent-support-client` | garder | - | - |
| `automatisation service client` | 260 | `/cas-usages/support-sav` | garder | - | - |
| `automatisation crm` | 390 | `/services/crm-scoring-routing` | garder | - | - |
| `crm sur mesure` | 1 000 | `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | garder | - | - |
| `prospection automatisée` | 260 | `/services/prospection-automatisee` | garder | - | - |
| `prospection ia` | 210 | `/services/prospection-automatisee` | garder | - | - |
| `devis automatisé` | 320 | `/ressources/guides/devis-automatise` | garder | - | - |
| `consultant ia` | 720 | `/services/consultant-ia-claude` | garder | - | - |
| `freelance ia` | 260 | `/services/consultant-ia-claude` | garder | - | - |
| `conseil intelligence artificielle` | 210 | `/services/consultant-ia-claude` | garder | - | - |
| `cabinet conseil ia` | 210 | `/services/consultant-ia-claude` | garder (arbitré) | - | prestataire recherché : money page du silo conseil ; seul le billet `ia-cabinet-conseil` apparaît (32) ; collision admise « cabinet conseil » (2.5) |
| `intégration ia` | 260 | `/services/integration-claude` | garder | - | - |
| `claude entreprise` | 590 | `/services/integration-claude` | garder | - | - |
| `claude vs chatgpt` | 1 600 | `/ressources/comparatifs/claude-vs-chatgpt-pme` | garder | - | - |
| `claude ou chatgpt` | 880 | `/ressources/comparatifs/claude-vs-chatgpt-pme` | garder | - | - |
| `chatgpt vs claude` | 390 | `/ressources/comparatifs/claude-vs-chatgpt-pme` | garder | - | - |
| `claude cowork` | 18 100 | `/ressources/guides/claude-cowork` | garder | - | - |
| `claude cowork prix` | 140 | `/ressources/guides/claude-cowork` | garder | - | - |
| `claude prix` | 1 300 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude max` | 1 600 | `/blog/claude-max-pme` | garder | - | - |
| `claude pro` | 3 600 | `/ressources/guides/claude-fonctionnalites-pme` | garder (arbitré) | - | D24 de R1 : hub « Prix de Claude ». GSC : aucune impression sur 28 jours, ni sur le hub ni sur le billet. Le title du billet contient « claude pro » parce qu'il vise « claude pro vs team » (31-:121), sans viser « claude pro » |
| `claude pro vs team` | n.m. | `/blog/claude-pro-vs-team` | garder | - | - |
| `claude max ou team` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude max vs team` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude team premium vs max` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude ultra vs team` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `chatgpt pro ou business` | n.m. | `/blog/chatgpt-pro-ou-business-petite-equipe` | garder | - | - |
| `chatgpt pro vs business` | n.m. | `/blog/chatgpt-pro-ou-business-petite-equipe` | garder | - | - |
| `chatgpt business premium` | n.m. | `/blog/chatgpt-pro-ou-business-petite-equipe` | garder | - | - |
| `chatgpt pro 100 vs business` | n.m. | `/blog/chatgpt-pro-ou-business-petite-equipe` | garder | - | - |
| `claude entreprise tarif` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `quel abonnement claude` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude pour les entreprises` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `skills claude` | n.m. | `/ressources/guides/claude-skills` | garder | - | - |
| `agent skills` | n.m. | `/ressources/guides/claude-skills` | garder | - | - |
| `créer un skill claude` | n.m. | `/ressources/guides/claude-skills` | garder | - | - |
| `claude skills entreprise` | n.m. | `/ressources/guides/claude-skills` | garder | - | - |
| `skills claude code` | n.m. | `/blog/claude-code-skills` | recibler | `/ressources/guides/claude-skills` | même requête que « claude code skills » à l'ordre près (registre 5.1) ; GSC classe déjà le billet (position moyenne 61) |
| `claude skills` | 3 600 | `/ressources/guides/claude-skills` | garder | - | - |
| `claude skill` | 1 600 | `/ressources/guides/claude-skills` | garder (arbitré) | - | intention générale (les Skills de Claude) : guide ; seul le billet `/blog/claude-code-skills` apparaît (22, 1 impression) et garde « claude code skills » |
| `claude code skill` | 480 | `/blog/claude-code-skills` | garder | - | - |
| `claude plugins` | n.m. | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `plugins claude entreprise` | n.m. | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `connecteurs claude` | n.m. | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `marketplace claude` | n.m. | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `mcp entreprise` | n.m. | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `claude code entreprise` | n.m. | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude code prix` | n.m. | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude code` | n.m. | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude code pour non-développeurs` | n.m. | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `prestataire claude code` | n.m. | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude design` | n.m. | `/ressources/guides/claude-design` | garder | - | - |
| `claude design prix` | n.m. | `/ressources/guides/claude-design` | garder | - | - |
| `claude design avis` | n.m. | `/ressources/guides/claude-design` | garder | - | - |
| `claude design vs figma` | n.m. | `/ressources/guides/claude-design` | garder | - | - |
| `claude design vs canva` | n.m. | `/ressources/guides/claude-design` | garder | - | - |
| `claude cowork fusion` | n.m. | `/ressources/guides/claude-cowork` | garder | - | - |
| `déployer claude pme` | n.m. | `/ressources/guides/claude-pme` | garder | - | - |
| `claude pme` | n.m. | `/ressources/guides/claude-pme` | garder | - | - |
| `agent ia` | 6 600 | `/ressources/guides/agent-ia-definition` | garder | - | - |
| `agents ia` | 2 400 | `/ressources/guides/agent-ia-definition` | garder | - | - |
| `agents ia c'est quoi` | 260 | `/ressources/guides/agent-ia-definition` | garder | - | - |
| `agent ia entreprise` | 110 | `/services/agents-ia` | garder | - | - |
| `agent ia 24/7 pour pme` | 260 | `/blog/agent-ia-24-7-pme` | recibler | `/services/agents-ia` | page dédiée de même intitulé ; GSC la classe à la place de la cible (position moyenne 44,5) |
| `audit ia` | 480 | `/audit-ia-pme` | garder | - | - |
| `diagnostic ia` | 210 | `/ressources/diagnostics/maturite-ia` | garder | - | - |
| `roi ia` | 30 | `/ressources/outils/calculateur-roi-ia` | garder | - | - |
| `ia expert comptable` | 210 | `/secteurs/comptabilite` | recibler | `/cas-usages/finance-comptabilite` | intention métier : page secteur ; le cas d'usage garde les requêtes de fonction (« automatisation comptable ») |
| `automatisation rh` | 210 | `/cas-usages/rh` | garder | - | - |
| `chatbot rh` | 320 | `/cas-usages/rh` | garder | - | - |
| `automatisation comptabilité` | 170 | `/cas-usages/finance-comptabilite` | garder | - | - |
| `charte ia entreprise` | 90 | `/ressources/outils/charte-ia-entreprise` | garder | - | - |
| `ia rgpd` | 140 | `/conformite-ia` | garder | - | - |
| `conformité ia` | 90 | `/conformite-ia` | garder | - | - |
| `forward deployed engineer` | 390 | `/blog/forward-deployed-engineer` | garder | - | - |
| `architecte ia` | 110 | `/blog/architecte-ia-role-pme` | garder | - | - |
| `formation n8n` | 1 000 | `/formations/n8n` | garder | - | - |
| `formation make` | 720 | `/formations/make` | garder | - | - |
| `formation automatisation` | 480 | `/formations/automatisation` | garder | - | - |
| `formation automatisation ia` | 260 | `/formations/automatisation` | garder | - | - |
| `formateur ia` | 390 | `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | recibler | `/formations` | H1 « Formateur IA » ; « formation ia » reste sur `/formations` (Q8) |
| `formation chatgpt` | 2 400 | `/formations/chatgpt` | garder | - | - |
| `formation chatgpt entreprise` | 140 | `/formations/chatgpt` | garder | - | - |
| `formation claude` | 210 | `/formations/claude` | garder | - | - |
| `formation claude code` | 260 | `/formations/claude-code` | garder | - | - |
| `formation agent ia` | 390 | `/formations/agents-ia` | recibler | `/formations/claude` | page dédiée existante (31-, K.3.2) |
| `formation ia entreprise` | 880 | `/formations` | garder | - | - |
| `formation ia qualiopi` | 170 | `/blog/formation-ia-cpf-qualiopi` | garder | - | - |
| `formation ia lyon` | 390 | `/implantations/lyon` | garder | - | - |
| `formation ia bordeaux` | 210 | `/implantations/bordeaux` | garder | - | - |
| `agence ia lyon` | 480 | `/implantations/lyon` | garder | - | - |
| `agence ia paris` | 210 | `/implantations/paris` | garder | - | - |
| `agence ia toulouse` | 210 | `/implantations/toulouse` | garder | - | - |
| `agence ia bordeaux` | 70 | `/implantations/bordeaux` | garder | - | - |
| `agence ia montpellier` | 30 | `/implantations/montpellier` | garder | - | - |
| `choisir agence ia pme` | n.m. | `/ressources/guides/choisir-agence-ia-pme` | garder | - | - |
| `agence ia ou freelance` | n.m. | `/ressources/guides/choisir-agence-ia-pme` | garder | - | - |
| `prix intégration claude` | n.m. | `/ressources/guides/cout-integration-claude-pme` | garder | - | - |
| `combien coûte une intégration claude` | n.m. | `/ressources/guides/cout-integration-claude-pme` | garder | - | - |
| `financement formation ia opco` | n.m. | `/ressources/guides/financement-formation-ia-opco` | garder | - | - |
| `claude rgpd` | n.m. | `/ressources/guides/claude-rgpd-pme` | garder | - | - |
| `combien coûte un agent ia` | n.m. | `/ressources/guides/cout-projet-ia-pme` | recibler | `/ressources/guides/combien-coute-un-agent-ia-pme` | cible redirigée en 301 (`src/data/depublished.ts:99`) |
| `claude for small business` | 170 | `/ressources/guides/claude-for-small-business` | garder | - | - |
| `claude pennylane` | n.m. | `/ressources/guides/claude-for-small-business` | garder | - | - |
| `n8n vs make vs zapier` | n.m. | `/ressources/comparatifs/n8n-vs-make-vs-zapier` | garder | - | - |
| `automatiser relance devis n8n` | n.m. | `/blog/automatiser-relance-devis-n8n` | garder | - | - |
| `trier emails claude n8n` | n.m. | `/blog/trier-emails-entrant-claude-n8n` | garder | - | - |
| `agence ia` | 2 400 | `/` | garder (arbitré) | - | Q10 : l'accueil porte la requête, pas de page dédiée ; seule `/services/agents-ia` apparaît (32, 1 impression) |
| `agence ia pme` | n.m. | `/` | recibler | `/services/systemes-operationnels-ia` | même requête que « agence ia pour pme » après normalisation stricte ; l'accueil porte « agence ia » (Q10) |
| `agence d'automatisation ia` | 170 | `/services/systemes-operationnels-ia` | garder | - | - |
| `agence de développement ia` | 140 | `/services/agents-ia` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `agence chatbot ia` | 110 | `/services/agent-support-client` | recibler | `/services/agents-ia` | même requête que « agence chatbot » après normalisation stricte ; GSC classe déjà cette page (60,1) |
| `agence ia marketing` | 110 | `/services/ia-marketing` | recibler | `/services/seo-geo-contenu` | pilier IA marketing (Q22) ; GSC la classe sur `/secteurs/agence`, noindex (64,6) |
| `agence data ia` | 90 | `/services/donnees-reporting` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `intégration des agents ia` | 90 | `/services/agents-ia` | garder | - | - |
| `agence accompagnement ia` | 70 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `consult ia` | 260 | `/services/consultant-ia-claude` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `cabinet de conseil ia` | 210 | `/services/consultant-ia-claude` | garder (arbitré) | - | comme « cabinet conseil ia » (billet `/blog/ia-cabinet-conseil` à 30,9) |
| `consulting ia` | 170 | `/services/consultant-ia-claude` | garder | - | mots présents seulement dans les champs anglais (`*_en`), hors de la page française ; à écrire au lot P1 (mots absents de la page) |
| `consultant intelligence artificielle` | 170 | `/services/consultant-ia-claude` | garder | - | - |
| `cabinet de conseil intelligence artificielle` | 140 | `/services/consultant-ia-claude` | garder (arbitré) | - | comme « cabinet conseil ia » (billet à 45) |
| `conseil stratégie ia` | 110 | `/services/consultant-ia-claude` | garder | - | - |
| `conseil automatisation ia` | 90 | `/services/systemes-operationnels-ia` | garder | - | - |
| `conseil transformation ia` | 70 | `/services/consultant-ia-claude` | garder | - | mots présents seulement dans les champs anglais (`*_en`), hors de la page française ; à écrire au lot P1 (mots absents de la page) |
| `audit ia entreprise` | 90 | `/audit-ia-pme` | garder | - | - |
| `audit ia pour entreprises` | 70 | `/audit-ia-pme` | garder | - | - |
| `agence automatisation n8n` | 320 | `/services/automatisation-n8n` | garder | - | - |
| `n8n c'est quoi` | 590 | `/blog/n8n-c-est-quoi` | garder (arbitré) | - | page de définition dédiée ; seule `/services/automatisation-n8n` apparaît (44, 1 impression) |
| `c'est quoi n8n` | 70 | `/blog/n8n-c-est-quoi` | garder | - | - |
| `ia recrutement bordeaux` | 140 | `/secteurs/rh-recrutement` | recibler | - | requête sans cible (registre 5.2) : page du métier ; la page doit dire, en une phrase vraie, que Waimia est basée à Bordeaux (« Bordeaux, à uniformiser sur tout le site », `docs/seo/journal.md:2984`) ; à écrire au lot P2 (mots absents de la page) |
| `audit geo ia` | 90 | `/services/referencement-ia` | garder | - | cible de `keywords.json` ; la page porte la section « audit GEO » (P05 M5, faite) ; collision admise avec « audit geo » (2.5) |
| `agence geo` | 2 900 | `/services/referencement-ia` | garder | - | - |
| `geo seo` | 1 900 | `/ressources/comparatifs/geo-vs-seo` | garder | - | - |
| `generative engine optimization` | 1 300 | `/blog/seo-geo-etre-cite-par-les-ia-generatives` | garder | - | - |
| `formation ia` | 9 900 | `/formations` | garder | - | - |
| `formation intelligence artificielle` | 3 600 | `/formations` | garder | - | à écrire au lot P5 (mots absents de la page) |
| `formation ia cpf` | 1 600 | `/blog/formation-ia-cpf-qualiopi` | garder | - | - |
| `formation ia générative` | 880 | `/formations` | garder | - | à écrire au lot P5 (mots absents de la page) |
| `formation ia générative pme` | n.m. | `/blog/formation-ia-generative-pme` | garder | - | - |
| `formation ia obligatoire` | n.m. | `/blog/formation-ia-generative-pme` | garder | - | - |
| `formation ia marketing` | 480 | `/blog/formation-ia-marketing-pme` | garder | - | - |
| `formation ia rh` | 390 | `/blog/formation-ia-rh-pme` | garder | - | - |
| `formation ia finance` | 320 | `/blog/formation-ia-finance-pme` | garder | - | - |
| `formation prompt chatgpt` | 110 | `/formations/chatgpt` | garder | - | - |
| `claude enterprise` | 210 | `/services/licences-claude-team-enterprise` | recibler | `/ressources/guides/claude-pme` | configuration des licences Team et Enterprise (Q20) |
| `agent ia claude` | 210 | `/blog/creer-agent-ia-claude` | garder | - | - |
| `claude code ia` | 140 | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude ai cowork` | 110 | `/ressources/guides/claude-cowork` | garder | - | à écrire au lot P3 (mots absents de la page) |
| `claude copilot` | 140 | `/blog/claude-microsoft-copilot-pme` | garder | - | - |
| `conformité ia entreprise` | 110 | `/conformite-ia` | recibler | `/ressources/guides/ai-act-pme-calendrier` | cible redirigée (registre 5.2) ; GSC classe déjà `/conformite-ia` (position moyenne 81,4, 5 impressions), pilier du silo |
| `conformité ai act` | 70 | `/conformite-ia` | garder | - | - |
| `charte utilisation ia` | 90 | `/ressources/outils/charte-ia-entreprise` | garder | - | à écrire au lot P3 (mots absents de la page) |
| `ai act` | 3 600 | `/blog/ai-act-pme-utilisatrice-ia` | recibler | `/ressources/guides/ai-act-pme-calendrier` | cible redirigée en 301 (`src/data/depublished.ts:101`) ; guide du silo conformité (`src/data/taxonomies.ts:101`) |
| `agence intelligence artificielle` | 1 000 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `expert ia` | 590 | `/services/consultant-ia-claude` | garder | - | - |
| `entreprise ia` | 480 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `expert intelligence artificielle` | 390 | `/services/consultant-ia-claude` | recibler | `/` | même requête que « expert ia » après normalisation stricte |
| `agence agent ia` | 140 | `/services/agents-ia` | garder | - | - |
| `freelance n8n` | 140 | `/services/automatisation-n8n` | garder | - | - |
| `expert automatisation` | 110 | `/services/systemes-operationnels-ia` | garder | - | - |
| `agence chatgpt` | 90 | `/formations/chatgpt` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `entreprise claude` | 90 | `/services/integration-claude` | recibler | `/ressources/guides/claude-pme` | même requête que « claude entreprise » à l'ordre près (registre 5.1) : une seule page, la page protégée |
| `expert chatgpt` | 90 | `/formations/chatgpt` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `prestataire ia` | 90 | `/services` | garder | - | - |
| `consultant chatbot ia` | 70 | `/services/agents-ia` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `intégrateur ia` | 70 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `consultant automatisation` | 50 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `expert n8n` | 50 | `/services/automatisation-n8n` | garder | - | - |
| `freelance automatisation` | 50 | `/services/systemes-operationnels-ia` | garder | - | - |
| `cabinet ia` | 30 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `freelance make` | 30 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `société ia` | 30 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `claude cowork windows` | 590 | `/blog/claude-cowork-windows` | garder | - | - |
| `agence automatisation make` | 390 | `/services/automatisation-make` | garder | - | - |
| `accompagnement ia` | 170 | `/ressources/guides/accompagnement-ia-pme` | garder | - | - |
| `agence création agents ia` | 90 | `/services/agents-ia` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `claude finance` | 210 | `/cas-usages/finance-comptabilite` | recibler | `/ressources/guides/claude-finance-pme` | cible redirigée en 301 (`src/data/depublished.ts:96`) |
| `formation claude cowork` | 50 | `/formations/claude` | garder (arbitré) | - | intention d'achat : la formation reste la cible ; seul le guide `claude-cowork` apparaît (15, 1 impression) et lie la formation ; à écrire au lot P1 (mots absents de la page) |
| `agence de référencement ia` | 170 | `/services/referencement-ia` | garder | - | - |
| `référencement geo` | 390 | `/services/referencement-ia` | garder | - | - |
| `agence seo ia` | 480 | `/services/seo-geo-contenu` | garder | - | - |
| `agence de référencement` | 6 600 | `/services/seo-geo-contenu` | garder | - | - |
| `agence seo` | 60 500 | `/services/seo-geo-contenu` | garder | - | - |
| `rédaction seo` | 480 | `/services/redaction-seo-contenu` | garder | - | - |
| `agence rédaction seo` | 720 | `/services/redaction-seo-contenu` | garder | - | - |
| `refonte site internet` | 3 600 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `refonte site web` | 1 900 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `refonte de site internet` | 1 300 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `refonte de site web` | 1 000 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `refonte seo` | 880 | `/blog/refonte-site-seo-sans-perdre-trafic` | garder | - | - |
| `plugin make claude` | n.m. | `/blog/plugin-make-claude` | garder | - | - |
| `claude artefact application mac windows` | n.m. | `/blog/claude-artefacts-applications-bureau` | garder | - | - |
| `claude ship` | n.m. | `/blog/claude-ship-pme` | garder | - | - |
| `claude code vs codex` | n.m. | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | garder | - | - |
| `agence refonte site web` | 590 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `migration seo` | 590 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `développement web sur mesure` | 1 600 | `/services/sur-mesure-headless` | garder | - | - |
| `agence de développement web sur mesure` | 590 | `/services/sur-mesure-headless` | garder | - | - |
| `devis application web` | 90 | `/services/sur-mesure-headless` | garder | - | - |
| `agence développement web` | 880 | `/services/sur-mesure-headless` | garder | - | - |
| `développement site web` | 720 | `/services/sur-mesure-headless` | garder | - | - |
| `agence audit seo` | 1 600 | `/services/audit-seo-technique` | garder | - | - |
| `audit seo technique` | 590 | `/services/audit-seo-technique` | garder | - | - |
| `audit site internet` | 1 300 | `/blog/audit-site-internet-pme` | garder | - | - |
| `agence seo technique` | 480 | `/services/audit-seo-technique` | garder | - | - |
| `audit technique seo` | 1 600 | `/services/audit-seo-technique` | garder | - | - |
| `audit seo` | 6 600 | `/services/audit-seo-technique` | garder | - | - |
| `cahier des charges site internet` | 1 000 | `/ressources/guides/cahier-des-charges-site-internet` | garder | - | - |
| `cahier des charges site web` | 480 | `/ressources/guides/cahier-des-charges-site-internet` | garder | - | - |
| `cahier des charges pour site internet` | 260 | `/ressources/guides/cahier-des-charges-site-internet` | garder | - | - |
| `cahier des charges refonte site internet` | 320 | `/blog/cahier-des-charges-refonte-site` | garder | - | - |
| `chatbot helpdesk` | 70 | `/services/agent-support-client` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `chatbot sav` | 50 | `/services/agent-support-client` | garder | - | - |
| `chatbot support it` | 70 | `/services/agents-ia` | recibler | `/services/agent-support-client` | « support it » se lit support informatique (tickets des salariés), pas le SAV client de l'ancienne cible ; source « Semrush France, Positions de ia4ops.com » (`docs/seo/keywords.json`) ; à écrire au lot P1 (mots absents de la page) : un cas d'agent de support interne ; une page dédiée relève de l'inventaire L13 |
| `chatbot support client` | 70 | `/services/agent-support-client` | garder | - | - |
| `chatbot support informatique` | 140 | `/services/agent-support-client` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `chatbot call center` | 90 | `/services/agent-support-client` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `chatbot relation client` | 50 | `/services/agent-support-client` | garder | - | - |
| `service client ia` | 260 | `/cas-usages/support-sav` | garder (arbitré) | - | cas d'usage SAV (31-, P05 M1) ; `/services/agent-support-client` apparaît (72) et lie le cas d'usage |
| `formation chatgpt bordeaux` | 70 | `/implantations/bordeaux` | garder | - | - |
| `société de développement ia lyon` | 90 | `/implantations/lyon` | garder | - | - |
| `agence spécialisée en automatisation make à toulouse` | 90 | `/implantations/toulouse` | garder | - | - |
| `claude extension` | 1 000 | `/ressources/guides/claude-in-chrome-entreprise` | garder (arbitré) | - | GSC classe l'ancienne URL, redirigée en 301 vers la cible (`src/data/depublished.ts:108`) |
| `claude extension chrome` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | garder (arbitré) | - | comme « claude extension » |
| `extension claude chrome` | 1 500 | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 9,2, 162 impressions (`gsc-performance.json` 2026-W50) ; volume de S45 (`docs/seo/table-requetes-par-page.csv:166`) |
| `claude chrome extension` | 1 000 | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 7,2, 148 impressions (`gsc-performance.json` 2026-W50) ; volume de S45 (`docs/seo/table-requetes-par-page.csv:166`) |
| `extension chrome claude` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,9, 103 impressions (`gsc-performance.json` 2026-W50) |
| `extension claude` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,4, 94 impressions (`gsc-performance.json` 2026-W50) |
| `claude chrome` | 2 400 | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,5, 35 impressions (`gsc-performance.json` 2026-W50) ; volume de S45 (`docs/seo/table-requetes-par-page.csv:155`) |
| `claude in chrome extension` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,5, 32 impressions (`gsc-performance.json` 2026-W50) |
| `chrome extension claude` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,0, 22 impressions (`gsc-performance.json` 2026-W50) |
| `extensions claude` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,5, 22 impressions (`gsc-performance.json` 2026-W50) |
| `claude for chrome` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 9,1, 20 impressions (`gsc-performance.json` 2026-W50) |
| `claude extension for chrome` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,0, 18 impressions (`gsc-performance.json` 2026-W50) |
| `claude ai extension` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 9,0, 17 impressions (`gsc-performance.json` 2026-W50) |
| `claude in chrome` | 3 600 | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 9,3, 16 impressions (`gsc-performance.json` 2026-W50) ; volume de S45 (`docs/seo/table-requetes-par-page.csv:155`) |
| `chrome claude` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 7,4, 15 impressions (`gsc-performance.json` 2026-W50) |
| `chrome claude extension` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,1, 13 impressions (`gsc-performance.json` 2026-W50) |
| `extension claude in chrome` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 8,9, 11 impressions (`gsc-performance.json` 2026-W50) |
| `claude google extension` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | ajouter | - | top 10 GSC de l'URL d'origine `/blog/claude-extension-chrome`, redirigée en 301 vers cette page (`src/data/depublished.ts:108`) ; position moyenne 7,5, 10 impressions (`gsc-performance.json` 2026-W50) |
| `ia pme industrielle` | n.m. | `/secteurs/industrie-logistique` | recibler | `/blog/ia-pme-industrielle` | cible redirigée en 301 (`src/data/depublished.ts:119`) |
| `ia cabinet de conseil` | n.m. | `/blog/ia-cabinet-conseil` | garder | - | - |
| `ia cabinet comptable` | n.m. | `/blog/ia-cabinet-comptable` | garder | - | - |
| `ia artisan bâtiment` | n.m. | `/secteurs/batiment` | recibler | `/blog/ia-artisan-batiment` | cible redirigée en 301 (`src/data/depublished.ts:112`) |
| `ia e-commerçant` | n.m. | `/secteurs/e-commerce` | recibler | `/blog/ia-e-commercant` | cible redirigée en 301 (`src/data/depublished.ts:113`) |
| `ia organisme de formation` | n.m. | `/blog/ia-organisme-de-formation` | garder | - | - |
| `ia rh pme` | n.m. | `/cas-usages/rh` | garder | - | - |
| `ia sav pme` | n.m. | `/cas-usages/support-sav` | recibler | `/blog/ia-sav-pme` | cible redirigée en 301 (`src/data/depublished.ts:95`) |
| `ia équipe commerciale` | n.m. | `/blog/ia-equipe-commerciale` | garder | - | - |
| `ia pour agences de communication` | n.m. | `/blog/ia-agence-communication` | garder | - | - |
| `ia éditeur saas` | n.m. | `/blog/ia-editeur-saas` | garder | - | - |
| `ia pour esn` | n.m. | `/blog/ia-esn` | garder | - | - |
| `fiche entreprise chatgpt` | n.m. | `/blog/fiche-entreprise-chatgpt-business-hub` | garder | - | - |
| `claude sheets` | n.m. | `/blog/claude-sheets-whiteboards-data` | garder | - | - |
| `plafond dépense api openai` | n.m. | `/blog/plafond-depense-api-ia` | garder | - | - |
| `n8n error workflow` | n.m. | `/blog/workflow-erreur-n8n-ia` | garder | - | - |
| `claude for manufacturing` | n.m. | `/secteurs/industrie-logistique` | recibler | `/blog/claude-for-manufacturing-pme` | cible redirigée en 301 (`src/data/depublished.ts:120`) |
| `claude meetings` | n.m. | `/blog/claude-meetings-pme` | garder | - | - |
| `dossier de compétences ia` | n.m. | `/blog/dossier-competences-ia-esn` | garder | - | - |
| `claude team vs chatgpt business` | n.m. | `/blog/claude-chatgpt-mistral-offres-equipe` | garder (arbitré) | - | billet dédié à cette comparaison ; seul le comparatif `/ressources/comparatifs/claude-vs-chatgpt-pme` apparaît (8, 1 impression) : protégé par ailleurs (section 2.6), il garde title et H1 sans prendre la requête et lie le billet (exception de 2.6) |
| `ai mode` | 6 600 | `/blog/ai-mode-google-ai-overviews-pme` | garder | - | - |
| `price lovable` | 390 | `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | garder | - | mots présents seulement dans les champs anglais (`*_en`), hors de la page française ; à écrire au lot P3 (mots absents de la page) : prix de Lovable, nom anglais du tarif cité tel quel |
| `prompt optimizer` | 320 | `/ressources/guides/prompt-engineering-pme` | garder | - | - |
| `surveiller visibilité ia chatgpt` | 480 | `/ressources/guides/mesurer-visibilite-ia-chatgpt` | garder | - | - |
| `apparaître dans chatgpt` | n.m. | `/blog/apparaitre-dans-chatgpt-pme` | garder | - | - |
| `quelle ia choisir en 2026` | 110 | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | garder | - | - |
| `geo local` | 210 | `/blog/geo-local-recommande-par-les-ia` | garder | - | - |
| `google contenu ia` | 90 | `/blog/contenu-ia-seo-google-penalise` | garder | - | - |
| `poc mvp` | 70 | `/blog/poc-ou-mvp-differences-pme` | garder | - | - |
| `claude et wordpress` | 170 | `/blog/connecter-claude-wordpress-shopify-mcp` | garder | - | - |
| `chatgpt shopping` | 260 | `/secteurs/e-commerce` | recibler | `/blog/chatgpt-shopping-e-commerce` | cible redirigée en 301 (`src/data/depublished.ts:114`) |
| `audit geo` | 320 | `/ressources/guides/audit-geo-pme` | garder | - | - |
| `refonte logiciel` | 480 | `/ressources/guides/refonte-logiciel-metier` | garder | - | - |
| `application métier exemple` | n.m. | `/blog/application-metier-exemples-pme` | garder | - | - |
| `comment être référencé sur perplexity` | 170 | `/blog/etre-cite-par-perplexity` | garder | - | - |
| `automatisation factures fournisseurs` | n.m. | `/ressources/guides/automatisation-factures-fournisseurs-pme` | garder | - | - |
| `ia réponse appel d'offres` | n.m. | `/blog/ia-reponse-appel-offres-pme` | garder | - | - |
| `relance factures impayées automatique` | n.m. | `/blog/relance-factures-impayees-automatique-pme` | garder | - | - |
| `ai act obligations entreprise` | n.m. | `/blog/ai-act-pme-utilisatrice-ia` | garder | - | - |
| `facture électronique réception PME` | n.m. | `/blog/facture-electronique-reception-pme` | garder | - | - |
| `saisie automatique factures` | n.m. | `/blog/saisie-automatique-factures-pme` | garder | - | - |
| `claude duet` | n.m. | `/ressources/guides/claude-duet` | garder | - | - |
| `claude duet prix` | n.m. | `/ressources/guides/claude-duet` | garder | - | - |
| `claude duet france` | n.m. | `/blog/claude-duet-france-acces-rgpd` | garder | - | - |
| `chatgpt dots` | n.m. | `/ressources/guides/chatgpt-dots` | garder | - | - |
| `openai dots` | n.m. | `/ressources/guides/chatgpt-dots` | garder | - | - |
| `chatgpt dots prix` | n.m. | `/ressources/guides/chatgpt-dots` | garder | - | - |
| `claude duet vs chatgpt dots` | n.m. | `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | garder | - | - |
| `hermes agent` | n.m. | `/ressources/guides/hermes-agent` | garder (arbitré) | - | guide (31-, J9) ; le service `integration-hermes-agent` (29,9) garde « hermes agent entreprise » |
| `hermes agent installation` | n.m. | `/ressources/guides/hermes-agent` | garder | - | - |
| `hermes agent entreprise` | n.m. | `/services/integration-hermes-agent` | garder | - | - |
| `openclaw` | n.m. | `/ressources/guides/openclaw` | garder | - | - |
| `openclaw 2.0` | n.m. | `/blog/openclaw-2-0-migration-changements` | garder | - | - |
| `openclaw sécurité` | n.m. | `/ressources/guides/openclaw` | garder | - | - |
| `agent ia accès identifiants entreprise` | n.m. | `/blog/acces-agent-ia-identifiants-pme` | garder | - | - |
| `veille réglementaire automatisée` | n.m. | `/blog/veille-reglementaire-automatisee-pme` | garder | - | - |
| `hermes agent vs openclaw` | n.m. | `/ressources/comparatifs/hermes-agent-vs-openclaw` | garder | - | - |
| `agent ia open source entreprise` | n.m. | `/blog/agents-ia-toujours-actifs-pme` | garder | - | - |
| `agent ia toujours actif` | n.m. | `/blog/agents-ia-toujours-actifs-pme` | garder | - | - |
| `agent ia open source` | n.m. | `/services/agents-ia-open-source` | garder | - | - |
| `agence agent ia open source` | n.m. | `/services/agents-ia-open-source` | garder | - | - |
| `agent ia auto-hébergé` | n.m. | `/services/agents-ia-open-source` | garder | - | - |
| `openclaw entreprise` | n.m. | `/services/integration-openclaw` | garder | - | - |
| `agence openclaw` | n.m. | `/services/integration-openclaw` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `installer openclaw` | n.m. | `/blog/openclaw-2-0-migration-changements` | garder | - | - |
| `agence hermes agent` | n.m. | `/services/integration-hermes-agent` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `claude duet cowork` | n.m. | `/blog/claude-duet-ou-claude-cowork` | garder | - | - |
| `claude duet rgpd` | n.m. | `/blog/claude-duet-france-acces-rgpd` | garder | - | - |
| `anthropic duet` | n.m. | `/blog/claude-duet-lancement-21-octobre-2026` | garder | - | - |
| `chatgpt dots europe` | n.m. | `/ressources/guides/chatgpt-dots` | recibler | `/blog/chatgpt-dots-europe-disponibilite` | cible redirigée en 301 (`src/data/depublished.ts:90`) |
| `chatgpt dots règles` | n.m. | `/blog/chatgpt-dots-regles-personnalisees-approbations` | garder | - | - |
| `installer hermes agent` | n.m. | `/blog/installer-hermes-agent-premier-agent` | garder | - | - |
| `hermes agent v0.22` | n.m. | `/blog/hermes-agent-v0-22-modeles-locaux-connecteurs` | garder | - | - |
| `openclaw 2.0 migration` | n.m. | `/blog/openclaw-2-0-migration-changements` | garder | - | - |
| `sécuriser openclaw` | n.m. | `/blog/securiser-openclaw-checklist` | garder | - | - |
| `agent ia toujours actif exemples` | n.m. | `/blog/agent-ia-toujours-actif-missions-pme` | garder | - | - |
| `coût agent ia toujours actif` | n.m. | `/blog/cout-agent-ia-toujours-actif` | garder | - | - |
| `reconstitution adresse email professionnelle cnil` | n.m. | `/blog/cnil-email-professionnel-devine-prospection` | garder | - | - |
| `connecter claude à shopify` | 20 | `/blog/connecter-claude-wordpress-shopify-mcp` | garder | - | - |
| `consultation cse ia` | n.m. | `/blog/consultation-cse-ia` | garder | - | - |
| `expertise cse nouvelles technologies ia` | n.m. | `/blog/expertise-cse-projet-ia` | garder | - | - |
| `faux avis ia` | n.m. | `/blog/faux-avis-ia` | garder | - | - |
| `risques claude pme` | n.m. | `/blog/risques-claude-pme` | garder (arbitré) | - | page protégée (« dangers claude pme », position moyenne 3,0) ; la cible est à 7,4 sur cette requête |
| `questionnaire de sécurité fournisseur ia` | n.m. | `/blog/questionnaire-securite-ia` | garder | - | - |
| `ai-caiq` | n.m. | `/blog/ai-caiq-questionnaire-ia` | garder | - | - |
| `clé api sécurité automatisation` | n.m. | `/blog/cles-api-automatisation-securite-pme` | garder | - | - |
| `registre maîtrise ia article 4` | n.m. | `/blog/registre-maitrise-ia-article-4` | garder | - | - |
| `image publicitaire ia obligation de signaler` | n.m. | `/blog/ai-act-article-50-images-publicitaires` | garder | - | - |
| `bloquer entraînement ia robots.txt` | n.m. | `/blog/bloquer-entrainement-ia-robots-txt` | garder | - | - |
| `départ salarié compte ia personnel` | n.m. | `/blog/comptes-ia-personnels-depart-salarie` | garder | - | - |
| `intérêt légitime ia rgpd` | n.m. | `/blog/cepd-interet-legitime-ia-lignes-directrices` | garder | - | - |
| `gpt-6.2` | n.m. | `/blog/gpt-6-2-astra-sol-pme` | garder | - | - |
| `gpt-6.2 astra` | n.m. | `/blog/gpt-6-2-astra-sol-pme` | garder | - | - |
| `mods claude code` | n.m. | `/ressources/guides/claude-code-mods` | garder | - | - |
| `claude code mod` | n.m. | `/ressources/guides/claude-code-mods` | garder | - | - |
| `mods claude code sécurité` | n.m. | `/blog/mods-claude-code-securite-pme` | garder | - | - |
| `chatgpt business` | n.m. | `/ressources/guides/chatgpt-business` | garder (arbitré) | - | guide dédié (31-, K6) ; la fiche du blog `/blog/fiche-entreprise-chatgpt-business-hub` (26,6) lie le guide |
| `migrer compte chatgpt personnel vers business` | n.m. | `/blog/fusionner-chatgpt-personnel-business` | garder | - | - |
| `actions personnalisées gpt plugin` | n.m. | `/blog/gpt-actions-personnalisees-mcp` | garder | - | - |
| `analyser avis clients ia` | n.m. | `/blog/analyser-avis-clients-ia-rgpd` | garder | - | - |
| `ia zendesk ou chatgpt service client` | n.m. | `/blog/ia-zendesk-intercom-vs-assistant` | garder | - | - |
| `export erp ia` | n.m. | `/ressources/guides/exports-erp-assistant-ia` | garder | - | - |
| `claude code github actions` | n.m. | `/blog/agent-de-code-ci-github-actions` | garder | - | - |
| `nouveaux projets claude team` | n.m. | `/blog/claude-projets-coordinateur-team` | garder | - | - |
| `n8n self-healing` | n.m. | `/blog/n8n-self-healing-workflows` | garder | - | - |
| `n8n 3` | n.m. | `/blog/n8n-3-stable-migration` | garder | - | - |
| `claude managed agents bedrock` | n.m. | `/blog/claude-managed-agents-amazon-bedrock` | garder | - | - |
| `claude managed agents` | n.m. | `/ressources/guides/claude-managed-agents` | garder | - | - |
| `gems gemini compétences` | n.m. | `/blog/gems-gemini-competences-workspace` | garder | - | - |
| `make gestion des erreurs` | n.m. | `/blog/make-gestion-erreurs-ia` | garder | - | - |
| `claude ia` | 344 000 | `/ressources/guides/claude-ia` | garder (arbitré) | - | guide pilier du silo Claude ; l'accueil, à 7,3 sur cette requête, n'est pas dé-optimisé (Claude discret à l'accueil, 10/12) |
| `llm` | 27 100 | `/ressources/guides/llm-rag-dirigeant` | garder | - | - |
| `agence wordpress` | 5 400 | `/services/wordpress` | garder | - | - |
| `claude gratuit` | 2 900 | `/ressources/guides/claude-gratuit` | garder | - | - |
| `agence webflow` | 1 900 | `/services/webflow` | garder | - | - |
| `agence seo local` | 1 900 | `/services/seo-local` | garder | - | - |
| `claude opus` | 1 800 | `/ressources/guides/quel-modele-claude-choisir` | garder | - | - |
| `maintenance site internet` | 1 300 | `/services/maintenance-growth` | garder | - | - |
| `claude agent` | 1 100 | `/ressources/guides/claude-managed-agents` | garder | - | - |
| `claude code github` | 880 | `/blog/agent-de-code-ci-github-actions` | garder | - | - |
| `référencement ia` | 800 | `/services/referencement-ia` | garder | - | - |
| `geo vs seo` | 800 | `/ressources/comparatifs/geo-vs-seo` | garder | - | - |
| `agence meta ads` | 720 | `/services/publicite-en-ligne` | garder | - | - |
| `développement sur-mesure` | 700 | `/services/developpement-sur-mesure` | recibler | - | requête sans cible (registre 5.2) : page de même intitulé |
| `claude platform` | 600 | `/ressources/comparatifs/claude-platform-vs-openai-platform` | garder | - | - |
| `mcp claude` | 600 | `/ressources/guides/mcp-claude` | garder | - | - |
| `développement saas sur mesure` | 600 | `/services/mvp-saas` | garder | - | - |
| `claude code vs cursor` | 590 | `/ressources/comparatifs/claude-code-vs-cursor` | garder | - | - |
| `gemini entreprise` | 500 | `/ressources/guides/gemini` | garder | - | - |
| `chatgpt entreprise` | 480 | `/services/integration-chatgpt-openai` | garder (arbitré) | - | intention d'achat : page de service ; la fiche du blog `/blog/fiche-entreprise-chatgpt-business-hub` (42,6) lie le service |
| `mistral vs claude` | 350 | `/ressources/comparatifs/mistral-vs-claude-pme` | garder | - | - |
| `agence ia nantes` | 300 | `/implantations/nantes` | garder | - | - |
| `création site internet pme` | 300 | `/services/site-web-ia` | garder | - | - |
| `ia e-commerce` | 260 | `/secteurs/e-commerce` | garder | - | - |
| `ia industrie` | 260 | `/secteurs/industrie-logistique` | garder | - | - |
| `agence ia lille` | 250 | `/implantations/lille` | garder | - | - |
| `clé api claude` | 250 | `/blog/cles-api-automatisation-securite-pme` | garder | - | - |
| `microsoft claude` | 210 | `/blog/claude-microsoft-copilot-pme` | garder | - | - |
| `apparaître sur chatgpt` | 210 | `/blog/apparaitre-dans-chatgpt-pme` | garder | - | - |
| `agence ia dijon` | 150 | `/implantations/dijon` | garder | - | - |
| `automatisation de la saisie comptable` | 150 | `/blog/saisie-automatique-factures-pme` | garder | - | - |
| `centralisation des données` | 150 | `/services/centralisation-donnees` | garder | - | - |
| `contenu ia seo` | 150 | `/blog/contenu-ia-seo-google-penalise` | garder | - | - |
| `agence seo pme` | 150 | `/services/seo-geo-contenu` | garder | - | - |
| `création landing page` | 150 | `/services/landing-pages-tunnels` | garder | - | - |
| `landing page google ads` | 150 | `/services/landing-page-google-ads` | garder | - | - |
| `meilleure agence ia` | 400 | `/ressources/guides/choisir-agence-ia-pme` | garder | - | à écrire au lot P3 (mots absents de la page) |
| `agent ia pour entreprise` | 150 | `/services/agents-ia` | garder | - | - |
| `agent ia sur mesure` | 150 | `/services/agents-ia` | garder | - | - |
| `agent ia rh` | 200 | `/cas-usages/rh` | garder | - | - |
| `agent ia comptable` | 150 | `/secteurs/comptabilite` | recibler | `/cas-usages/finance-comptabilite` | motif « agent IA pour [métier] » des pages secteur (31-, P05 M4) |
| `claude code skills` | 1 000 | `/blog/claude-code-skills` | garder | - | - |
| `claude mythos` | 6 700 | `/blog/claude-fable-5-2-mythos-5-2` | garder | - | - |
| `claude ai gratuit` | 14 000 | `/ressources/guides/claude-gratuit` | garder | - | - |
| `n8n` | 65 000 | `/blog/n8n-c-est-quoi` | garder | - | - |
| `n8n pricing` | 800 | `/ressources/guides/n8n-prix` | garder | - | - |
| `chatbot ia` | 1 700 | `/services/agent-support-client` | recibler | `/services/agents-ia/agent-support-client` | route imbriquée non servie, page servie à plat (registre 5.2) |
| `chatbot entreprise` | 100 | `/services/agent-support-client` | recibler | `/services/agents-ia/agent-support-client` | route imbriquée non servie, page servie à plat (registre 5.2) ; à écrire au lot P1 (mots absents de la page) |
| `chatbot site web` | 200 | `/services/agent-support-client` | recibler | `/services/agents-ia/agent-support-client` | route imbriquée non servie, page servie à plat (registre 5.2) ; à écrire au lot P1 (mots absents de la page) |
| `chatbot ecommerce` | 200 | `/services/agent-support-client` | recibler | `/services/agents-ia/agent-support-client` | route imbriquée non servie, page servie à plat (registre 5.2) ; à écrire au lot P1 (mots absents de la page) |
| `chatbot interne entreprise` | 200 | `/services/base-de-connaissance-ia` | garder | - | - |
| `ia en entreprise` | 600 | `/` | recibler | `/services/systemes-operationnels-ia` | mêmes mots que « entreprise ia » (cible de l'accueil) après normalisation stricte ; à écrire au lot P1 (mots absents de la page) |
| `automatisation ia entreprise` | 200 | `/services/systemes-operationnels-ia` | garder | - | - |
| `automatisation comptable` | 300 | `/cas-usages/finance-comptabilite` | garder | - | - |
| `automatisation des tâches` | 250 | `/ressources/guides/taches-a-automatiser-pme` | garder | - | - |
| `ia btp` | 200 | `/secteurs/batiment` | garder | - | - |
| `ia service client` | 500 | `/cas-usages/support-sav` | garder (arbitré) | - | cas d'usage SAV (31-, P05 M1) |
| `crm ia` | 300 | `/services/crm-scoring-routing` | garder | - | - |
| `ia rh` | 300 | `/cas-usages/rh` | garder | - | - |
| `abonnement claude` | 3 300 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `agence ia strasbourg` | 300 | `/implantations/strasbourg` | garder | - | - |
| `agence ia france` | 350 | `/` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `agence conseil ia` | 250 | `/services/consultant-ia-claude` | garder | - | - |
| `agence ia pour pme` | 150 | `/` | garder | - | - |
| `agent ia prospection` | 150 | `/services/prospection-automatisee` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `formation claude ia` | 250 | `/formations/claude` | garder | - | - |
| `n8n self hosted` | 250 | `/ressources/guides/n8n-auto-heberge-rgpd` | garder | - | mots présents seulement dans les champs anglais (`*_en`), hors de la page française ; à écrire au lot P3 (mots absents de la page) : nom de l'édition « self-hosted » de n8n |
| `n8n mcp` | 450 | `/ressources/guides/mcp-claude` | garder | - | - |
| `consultant ia freelance` | 90 | `/services/consultant-ia-claude` | garder | - | - |
| `logiciel métier sur mesure` | 450 | `/services/applications-internes` | garder | - | - |
| `intégration ia entreprise` | 300 | `/services/systemes-operationnels-ia` | garder | - | - |
| `solution ia pour entreprise` | 250 | `/services/systemes-operationnels-ia` | garder | - | à écrire au lot P1 (mots absents de la page) |
| `ia pme` | 200 | `/` | garder | - | - |
| `automatisation des processus rh` | 500 | `/cas-usages/rh` | garder | - | - |
| `mode agent chatgpt` | 300 | `/ressources/guides/mode-agent-chatgpt-agents-claude` | garder | - | - |
| `agent ia chatgpt` | 300 | `/ressources/guides/mode-agent-chatgpt-agents-claude` | garder | - | - |
| `chatgpt agent` | 250 | `/ressources/guides/mode-agent-chatgpt-agents-claude` | garder | - | - |
| `claude team` | 700 | `/ressources/guides/claude-fonctionnalites-pme` | garder (arbitré) | - | D24 de R1 (hub « Prix de Claude », contraignante pour ce goal) : le hub porte les offres. GSC montre le billet `/blog/claude-pro-vs-team` (12, 10 impressions), le hub absent : mesure avant et après au lot P3 ; le billet lie le hub avec cette ancre |
| `agence logiciel métier` | n.m. | `/services/applications-internes` | garder | - | - |
| `nod n8n` | n.m. | `/ressources/guides/nod-n8n` | garder | - | - |
| `questions fournisseur ia saas` | n.m. | `/blog/questions-editeur-logiciel-fonction-ia` | garder | - | - |
| `transcription réunion ia salariés` | n.m. | `/blog/transcription-reunions-ia-salaries` | garder | - | - |
| `ia entretien annuel` | n.m. | `/blog/ia-entretiens-annuels-cse-rgpd` | garder | - | - |
| `questionnaire sécurité portail fournisseur` | n.m. | `/blog/questionnaire-securite-portail-achat` | garder | - | - |
| `gemini agent minis workspace` | n.m. | `/blog/gemini-agent-minis-workspace-pme` | garder | - | - |
| `agent ia gratuit` | 800 | `/blog/agent-ia-gratuit` | ajouter | - | « agent ia gratuit », 31-:59 proposait une section du guide de définition ; R2 L4-10 a créé depuis le billet dédié, requête en title, H1 et 1er paragraphe (« blog/agent-ia-gratuit », `24-tri-R2.tsv:265`). Le guide garde une section courte qui lie le billet |
| `n8n templates` | 450 | `/ressources/templates-n8n` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` ; « n8n templates », 31-:61 ; page publiée et indexée (Q19) |
| `hostinger n8n` | 600 | `/ressources/guides/installer-n8n` | ajouter | - | « hostinger n8n », 31-:62 ; `n8n-auto-heberge-rgpd` cite l'hébergeur et lie le guide ; à écrire au lot P3 (mots absents de la page) |
| `installer n8n` | n.m. | `/ressources/guides/installer-n8n` | ajouter | - | H1 du guide (31-, K.3.1) |
| `claude teams plan` | 70 | `/blog/claude-pro-vs-team` | ajouter | - | « claude teams plan » et son volume 70, 31-:77 ; seule page classée dans GSC (position moyenne 39, 1 impression) ; à écrire au lot P4 (aucune occurrence dans le billet) ; le billet lie le hub « Prix de Claude » |
| `claude ia français` | 4 400 | `/ressources/guides/claude-gratuit` | ajouter | - | « Claude gratuit en français », 31-:91 (S30) |
| `pricing claude` | 4 400 | `/ressources/guides/claude-fonctionnalites-pme` | ajouter | - | « pricing claude », 31-:92 (S30) |
| `claude pricing` | 5 400 | `/ressources/guides/claude-fonctionnalites-pme` | ajouter | - | « claude pricing », 31-:92 (S30) |
| `prix claude` | 1 100 | `/ressources/guides/claude-fonctionnalites-pme` | ajouter | - | « prix claude 1 100 », 31-:39, 31-:131 |
| `claude tarif` | 900 | `/ressources/guides/claude-fonctionnalites-pme` | ajouter | - | « claude tarif 900 », 31-:39, 31-:131 |
| `claude price` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | ajouter | - | « claude price », 31-:92 ; mot « price » présent seulement dans `faq_en` ; à écrire au lot P3 (mots absents de la page) |
| `anthropic academy` | 2 400 | `/formations/claude` | ajouter | - | « anthropic academy », 31-:124 ; à écrire au lot P1 (mots absents de la page) |
| `consultant seo geo paris` | 1 900 | `/services/referencement-ia` | ajouter | - | « consultant seo geo paris », 31-:128 (route servie de `services/seo-geo-contenu/referencement-ia.json`) ; à écrire au lot P1 (mots absents de la page) |
| `claude desktop` | 12 100 | `/ressources/guides/claude-desktop` | ajouter | - | 9 400 dans le pack du 6/12, `docs/state/25-keywords-en-attente.json` ; 31-, K.2.3 |
| `claude en panne` | n.m. | `/ressources/guides/claude-en-panne` | ajouter | - | 31-, I.3 (S7) |
| `formation ia dirigeant` | 100 | `/formations/ia-entreprise` | ajouter | - | 31-, P05 ; requête principale de la page (2.4) |
| `ia marketing` | 450 | `/services/ia-marketing` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (K8) ; 31-, P05 K1 ; Q22 |
| `agent vocal ia` | n.m. | `/services/agent-vocal-ia` | ajouter | - | 31-, K.3.1 ; Q21 |
| `combien coûte un projet ia` | n.m. | `/ressources/guides/cout-projet-ia-pme` | ajouter | - | S45 (`docs/seo/table-requetes-par-page.csv`) |
| `waimia` | n.m. | `/` | ajouter | - | requête de marque : GSC la montre sur 12 pages en 28 jours (registre 5.1) |
| `wimea` | 260 | `/` | ajouter | - | 31-, I.1 (S32) ; à écrire au lot P1 (mots absents de la page) |
| `claude pro vs claude team` | n.m. | `/blog/claude-pro-vs-team` | ajouter | - | top 10 GSC de la page protégée (position moyenne 4,6, 14 impressions, `gsc-performance.json` 2026-W50) |
| `claude team vs claude pro` | n.m. | `/blog/claude-pro-vs-team` | ajouter | - | top 10 GSC de la page protégée (position moyenne 7,7, 23 impressions, `gsc-performance.json` 2026-W50) |
| `claude team vs pro` | 10 | `/blog/claude-pro-vs-team` | ajouter | - | top 10 GSC de la page protégée (position moyenne 9,3, 24 impressions, `gsc-performance.json` 2026-W50) ; volume de S45 (`docs/seo/table-requetes-par-page.csv:121`) |
| `questionnaire sécurité ia` | n.m. | `/blog/questionnaire-securite-ia` | ajouter | - | top 10 GSC de la page protégée (position moyenne 8,3, 15 impressions, `gsc-performance.json` 2026-W50) |
| `répondre questionnaire sécurité client ia` | n.m. | `/blog/questionnaire-securite-ia` | ajouter | - | top 10 GSC de la page protégée (position moyenne 5,6, 16 impressions, `gsc-performance.json` 2026-W50) |
| `dangers claude pme` | n.m. | `/blog/risques-claude-pme` | ajouter | - | top 10 GSC de la page protégée (position moyenne 3,0, 10 impressions, `gsc-performance.json` 2026-W50) |
| `automatisation vocale par ia pour les entreprises marseille fr fr` | n.m. | `/implantations/marseille` | ajouter | - | top 10 GSC de la page protégée (position moyenne 8,7, 19 impressions, `gsc-performance.json` 2026-W50) ; à écrire au lot P2 (mots absents de la page) |
| `agence llm strasbourg` | 140 | `/implantations/strasbourg` | ajouter | - | top 10 GSC de la page protégée (position moyenne 3,3, 68 impressions, `gsc-performance.json` 2026-W50) ; volume de S45 (`docs/seo/table-requetes-par-page.csv:11`) |
| `profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ?` | n.m. | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | ajouter | - | top 10 GSC de la page protégée (position moyenne 7,6, 13 impressions, `gsc-performance.json` 2026-W50) ; à écrire au lot P3 (mots absents de la page) |
| `claude duet vs dots` | n.m. | `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | ajouter | - | top 10 GSC de la page protégée (position moyenne 8,1, 19 impressions, `gsc-performance.json` 2026-W50) |
| `quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ?` | n.m. | `/ressources/guides/automatisation-factures-fournisseurs-pme` | ajouter | - | top 10 GSC de la page protégée (position moyenne 6,7, 16 impressions, `gsc-performance.json` 2026-W50) ; à écrire au lot P3 (mots absents de la page) |
| `diagnostic claude pme` | n.m. | `/ressources/guides/claude-pme` | ajouter | - | top 10 GSC de la page protégée (position moyenne 9,0, 18 impressions, `gsc-performance.json` 2026-W50) |
| `quels éditeurs proposent des agents ia pour rédiger et valider des communications client réglementées avec supervision humaine ?` | n.m. | `/services/agents-ia` | ajouter | - | top 10 GSC de la page protégée (position moyenne 5,5, 11 impressions, `gsc-performance.json` 2026-W50) ; à écrire au lot P1 (mots absents de la page) |
| `formation ia certifiante` | 700 | `/blog/formation-ia-cpf-qualiopi` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1), qui visait `/formations/ia-entreprise` ; rien ne fonde « certifiante » pour cette page : les formations Waimia passent par Akigora, organisme certifié Qualiopi, et ne mènent à aucune certification RS ou RNCP ; le billet explique la différence et oriente vers une formation certifiante ailleurs quand c'est le besoin |
| `claude code pricing` | 3 500 | `/ressources/guides/claude-code-entreprise` | ajouter | - | « claude code pricing », 31-:122 (section prix faite sur ce guide) ; la cible du pack, `/blog/claude-code-prix`, n'existe pas (« Aucun article claude-code-prix », `23-inventaire-R2.md:72`) |
| `codex vs claude code` | 1 100 | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1), qui visait `claude-code-vs-cursor` ; même requête que « claude code vs codex » après normalisation stricte, déjà portée par le comparatif dédié (contrôle Q3) |
| `ia recrutement` | 350 | `/secteurs/rh-recrutement` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) |
| `ia logistique` | 200 | `/secteurs/industrie-logistique` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) |
| `relance automatique devis` | n.m. | `/services/sequences-de-suivi` | ajouter | - | page sans requête : S45 |
| `agent ia qualification leads` | 50 | `/services/agent-qualification-leads` | ajouter | - | page sans requête : S45 |
| `agent ia de traitement de documents` | n.m. | `/services/agent-traitement-documents` | ajouter | - | page sans requête : carte S65 ; « automatisation factures » (S45) écartée : chevauche le guide des factures fournisseurs, protégé |
| `automatisation réseaux sociaux` | 20 | `/services/automatisation-reseaux-sociaux` | ajouter | - | page sans requête : S45 |
| `back office sur mesure` | n.m. | `/services/back-office-sur-mesure` | ajouter | - | page sans requête : S45 |
| `cold email b2b` | 50 | `/services/cold-email-b2b` | ajouter | - | page sans requête : S45 |
| `agence intégration mistral ai` | n.m. | `/services/integration-mistral-ai` | ajouter | - | page sans requête : S45 |
| `agence lovable` | n.m. | `/services/lovable` | ajouter | - | page sans requête : S45 |
| `portail client sur mesure` | n.m. | `/services/portail-client` | ajouter | - | page sans requête : S45 |
| `prospection linkedin` | n.m. | `/services/prospection-linkedin` | ajouter | - | page sans requête : S45 |
| `agence shopify` | n.m. | `/services/shopify` | ajouter | - | page sans requête : S45 |
| `social selling ia` | n.m. | `/services/social-selling-ia` | ajouter | - | page sans requête : carte S65 |
| `erp sur mesure` | 350 | `/services/erp-crm-sur-mesure` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) ; page sans requête : R2 E5 ; « crm sur mesure » reste au comparatif (31-, I.2) |
| `implémentation ia pme` | n.m. | `/services/implementation-ia-pme` | ajouter | - | page sans requête : R2 L6, H1 |
| `acquisition client b2b` | n.m. | `/services/systeme-acquisition` | ajouter | - | page sans requête : S45 |
| `développement commercial b2b` | n.m. | `/services/systeme-commercial` | ajouter | - | page sans requête : carte S65 ; « système commercial b2b » (S45) écartée : aucune requête « système X » (positionnement V8) |
| `agent ia cabinet de conseil` | n.m. | `/secteurs/conseil` | ajouter | - | page sans requête : motif M4 (31-, P05 M4) ; « ia cabinet de conseil » reste au billet |
| `agent ia esn` | n.m. | `/secteurs/esn` | ajouter | - | page sans requête : motif M4 ; « ia pour esn » reste au billet |
| `agent ia organisme de formation` | n.m. | `/secteurs/formation` | ajouter | - | page sans requête : motif M4 ; « ia organisme de formation » reste au billet |
| `ia immobilier` | 450 | `/secteurs/immobilier` | ajouter | - | page sans requête : pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) |
| `avocat ia` | 450 | `/secteurs/juridique` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) ; page sans requête : H1 ; études de cas du marché (Q34) |
| `ia profession libérale` | n.m. | `/secteurs/liberal-independant` | ajouter | - | page sans requête : H1 |
| `agent ia services b2b` | n.m. | `/secteurs/services-b2b` | ajouter | - | page sans requête : motif M4 ; H1 |
| `intégrer l'ia dans son saas` | n.m. | `/secteurs/startup-logiciel` | ajouter | - | page sans requête : S45 ; « ia éditeur saas » reste au billet |
| `agence ia marseille` | 80 | `/implantations/marseille` | ajouter | - | page sans requête : carte S65, motif M3 ; « agence no code marseille » (S45) écartée : pas d'offre no code (14/10) |
| `amploi` | n.m. | `/cas-clients/amploi` | ajouter | - | page sans requête : S45 (nom du client) |
| `balzeo` | n.m. | `/cas-clients/balzeo` | ajouter | - | page sans requête : S45 (nom du client) |
| `brow.x` | n.m. | `/cas-clients/brow-x-professionnel` | ajouter | - | page sans requête : S45 (nom du client) |
| `createca` | n.m. | `/cas-clients/createca` | ajouter | - | page sans requête : H1 (nom du client, accord Q32) |
| `desangles peinture` | n.m. | `/cas-clients/desangles-peinture` | ajouter | - | page sans requête : S45 |
| `inbound value` | n.m. | `/cas-clients/inbound-value` | ajouter | - | page sans requête : S45 (nom du client) |
| `isabelle diaz` | n.m. | `/cas-clients/isabelle-diaz-naturopathe` | ajouter | - | page sans requête : S45 (nom du client) |
| `izakaya marrakech` | n.m. | `/cas-clients/izakaya-marrakech` | ajouter | - | page sans requête : H1 (nom du client, accord Q32) |
| `carnets de montpellier` | n.m. | `/cas-clients/les-carnets-de-montpellier` | ajouter | - | page sans requête : S45 (nom du client) |
| `sprinkable` | n.m. | `/cas-clients/sprinkable-airess` | ajouter | - | page sans requête : page protégée : 9,6 sur cette requête (registre 5.7) |
| `virtuoseos` | n.m. | `/cas-clients/virtuoseos` | ajouter | - | page sans requête : S45 (nom du produit) |
| `waimia os` | n.m. | `/cas-clients/waimia-os` | ajouter | - | page sans requête : S45 (nom du produit) |
| `centraliser ses données` | n.m. | `/cas-usages/centraliser-donnees` | ajouter | - | page sans requête : S45 |
| `suivi des leads` | 50 | `/cas-usages/generer-plus-de-leads` | ajouter | - | page sans requête : S45 |
| `standardiser les opérations` | n.m. | `/cas-usages/standardiser-processus` | ajouter | - | page sans requête : page protégée : 9,1 sur cette requête (registre 5.7) ; à écrire au lot P2 (mots absents de la page) |
| `architecture agent ia sav` | n.m. | `/ressources/guides/agent-sav-architecture` | ajouter | - | page sans requête : S45 |
| `financement ia pme` | 20 | `/ressources/guides/aides-financement-projet-ia` | ajouter | - | page sans requête : S45 |
| `chatbot et ai act` | n.m. | `/ressources/guides/chatbot-transparence-article-50` | ajouter | - | page sans requête : S45 |
| `fonctionnement de chatgpt` | n.m. | `/ressources/guides/chatgpt` | ajouter | - | page sans requête : S45 ; à écrire au lot P3 (mots absents de la page) |
| `claude api` | 6 600 | `/ressources/guides/claude-api` | ajouter | - | page sans requête : pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) |
| `installer claude code` | n.m. | `/ressources/guides/installer-claude-code` | ajouter | - | page sans requête : H1 |
| `ia image entreprise` | n.m. | `/ressources/guides/ia-image-entreprise` | ajouter | - | page sans requête : H1 (guide publié le 11/12, PR #382) |
| `ia vidéo entreprise` | n.m. | `/ressources/guides/ia-video-entreprise` | ajouter | - | page sans requête : H1 (guide publié le 11/12, PR #382) |
| `le chat mistral` | n.m. | `/ressources/guides/mistral-ai` | ajouter | - | page sans requête : S45 |
| `publicité chatgpt` | n.m. | `/ressources/guides/publicite-chatgpt` | ajouter | - | page sans requête : H1 ; guide décidé le 10/12 (« Un guide informatif sourcé chez OpenAI et Google », `26-reponses-simon-2026-12-10.md:27`) |
| `rgpd et agents ia` | n.m. | `/ressources/guides/rgpd-agents-ia-checklist` | ajouter | - | page sans requête : S45 |
| `calcul du roi d'une automatisation` | n.m. | `/ressources/guides/roi-automatisation` | ajouter | - | page sans requête : S45 |
| `rpa ou agent ia` | n.m. | `/ressources/guides/rpa-ou-agent-ia` | ajouter | - | page sans requête : S45 |
| `second cerveau en entreprise` | n.m. | `/ressources/guides/second-cerveau-entreprise` | ajouter | - | page sans requête : S45 |
| `tutoriel make` | n.m. | `/ressources/guides/tutoriel-make-tri-emails-claude` | ajouter | - | page sans requête : carte S65 ; « tutoriel claude » (S45) écartée : trop large, silo Claude |
| `logiciel btp` | n.m. | `/ressources/comparatifs/logiciel-gestion-chantier-btp` | ajouter | - | page sans requête : H1 ; Q36 |
| `meilleur crm pme` | n.m. | `/ressources/comparatifs/meilleurs-crm-pme` | ajouter | - | page sans requête : H1 |
| `calendrier sorties claude` | n.m. | `/ressources/outils/calendrier-sorties-claude` | ajouter | - | page sans requête : H1 |
| `checklist claude en 90 jours` | n.m. | `/ressources/outils/checklist-90-jours-claude` | ajouter | - | page sans requête : S45 |
| `grille audit site web` | n.m. | `/ressources/outils/grille-audit-site-internet` | ajouter | - | page sans requête : S45 |
| `grille des tâches à automatiser` | n.m. | `/ressources/outils/grille-taches-a-automatiser` | ajouter | - | page sans requête : carte S65 |
| `guide d'achat claude 2026` | n.m. | `/ressources/outils/guide-achat-claude-pme` | ajouter | - | page sans requête : S45 |
| `kit conformité claude en entreprise` | n.m. | `/ressources/outils/kit-conformite-claude-entreprise` | ajouter | - | page sans requête : carte S65 ; « claude entreprise » (S45) écartée : cible de `integration-claude` |
| `pack de 8 skills claude` | n.m. | `/ressources/outils/pack-skills-claude-pme` | ajouter | - | page sans requête : S45 |
| `prix llm` | n.m. | `/ressources/outils/prix-llm-pme` | ajouter | - | page sans requête : H1 |
| `exemples agent ia entreprise` | n.m. | `/blog/agent-ia-entreprise-exemples` | ajouter | - | page sans requête : H1 ; « agent ia en entreprise » (S45) écartée : même requête que « agent ia entreprise » |
| `ia vs automatisation` | 30 | `/blog/agent-ia-vs-automatisation-classique-2026` | ajouter | - | page sans requête : S45 |
| `développer ou acheter un outil métier` | n.m. | `/blog/applications-internes-build-vs-buy-pme` | ajouter | - | page sans requête : S45 |
| `automatiser les relances b2b sans commercial` | n.m. | `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil` | ajouter | - | page sans requête : S45 |
| `automatiser sa veille avec n8n` | n.m. | `/blog/automatiser-veille-claude-n8n` | ajouter | - | page sans requête : H1 |
| `configurer son crm en 10 jours` | n.m. | `/blog/cabler-son-crm-en-10-jours` | ajouter | - | page sans requête : S45 |
| `claude cowork vs claude code` | n.m. | `/blog/claude-cowork-vs-claude-code` | ajouter | - | page sans requête : H1 |
| `cloud souverain français` | n.m. | `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | ajouter | - | page sans requête : H1 |
| `combien coûte un logiciel métier sur mesure` | n.m. | `/blog/combien-coute-logiciel-metier-sur-mesure` | ajouter | - | page sans requête : H1 |
| `dust vs agent sur mesure` | n.m. | `/blog/dust-vs-agent-sur-mesure` | ajouter | - | page sans requête : H1 |
| `open webui` | n.m. | `/blog/ia-auto-hebergee-open-webui-pme` | ajouter | - | page sans requête : S45 |
| `guide intelligence artificielle pme` | n.m. | `/blog/ia-pme-guide-complet-2026` | ajouter | - | page sans requête : S45 ; pilier transversal (carte S65) |
| `ia pour powerpoint` | n.m. | `/blog/ia-pour-powerpoint-entreprise` | ajouter | - | page sans requête : H1 |
| `limova avis` | n.m. | `/blog/limova-avis-alternative` | ajouter | - | page sans requête : H1 |
| `logiciel seo ia pour pme` | 30 | `/blog/logiciel-seo-ia-pme` | ajouter | - | page sans requête : S45 |
| `meilleure ia pour coder` | n.m. | `/blog/meilleure-ia-pour-coder` | ajouter | - | page sans requête : H1 |
| `remplacer excel par une application` | n.m. | `/blog/remplacer-excel-par-une-application` | ajouter | - | page sans requête : H1 |
| `tableau de bord pme` | 50 | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | ajouter | - | page sans requête : S45 ; guide du silo données |
| `claude design fermeture` | n.m. | `/blog/claude-design-standalone-fermeture-14-decembre-2026` | ajouter | - | page sans requête : S45 |
| `tarif agence ia` | 20 | `/tarifs` | ajouter | - | page sans requête : S45 |
| `prix agence automatisation ia` | 30 | `/tarifs` | ajouter | - | S45 la donnait à `/tarifs/marketing-digital`, qui ne traite que du marketing digital ; `/tarifs` porte les prix de l'automatisation |
| `tarif agence de communication digitale` | n.m. | `/tarifs/marketing-digital` | ajouter | - | page sans requête : requête secondaire de S45 pour cette page (`docs/seo/table-requetes-par-page.csv:224`) ; à écrire au lot P1 (mots absents de la page) |
| `formation ia hôtellerie restauration` | n.m. | `/formations/ia-hotellerie-restauration` | ajouter | - | page sans requête : H1 |
| `stack ia pour pme` | n.m. | `/technologies` | ajouter | - | page sans requête : S45 |
| `simon beros` | n.m. | `/equipe/simon-beros` | ajouter | - | page sans requête : S45 ; entité auteur |
| `claude actualité` | 90 | `/actualites` | ajouter | - | page sans requête : S45 ; à écrire au lot P5 (mots absents de la page) |
| `réalisations ia` | n.m. | `/cas-clients` | ajouter | - | page sans requête : S45 |
| `cas d'usage ia en pme` | n.m. | `/cas-usages` | ajouter | - | page sans requête : carte S65 |
| `exemples landing pages` | n.m. | `/ressources/exemples-landing-pages` | ajouter | - | page sans requête : H1 |

</details>
### 2.3 Cas du registre résolus

**Trois groupes quasi identiques** (registre 5.1) :

- « claude entreprise » et « entreprise claude » : les deux sur `/services/integration-claude` (page protégée).
- « skills claude code » et « claude code skills » : les deux sur `/blog/claude-code-skills` ; le guide `claude-skills` garde « claude skill » (intention générale).
- « cabinet de conseil ia » et « ia cabinet de conseil » : deux pages, collision admise (section 2.5) parce que l'ordre des mots change l'intention.

**Quatre cannibalisations GSC** (registre 5.1) :

- « application métier sur mesure » : reste sur `/services/applications-internes` ; le billet `application-metier-exemples-pme` (position moyenne 25,5, 491 impressions ; service à 51,1) retire « sur mesure » de son title et de son H1 et lie le service avec cette ancre (lot P4). Mesure GSC avant le lot (W50 : billet 25,5, service 51,1) puis 28 jours après : si le service n'a pas gagné de position sur la requête et que le billet a perdu ses impressions, le title du billet est rétabli (revert du lot).
- « claude pme » : reste sur le guide `claude-pme` (page protégée) ; les autres pages vues la lient avec cette ancre, sans la placer en title ni en H1.
- « risques claude pme » : reste sur `/blog/risques-claude-pme` (page protégée, 7,4 sur cette requête) ; `/blog/mods-claude-code-securite-pme` y est à 9,5 avec 2 impressions : ce couple le rend protégé (requête suivie, section 0) ; il garde title et H1, lie la cible et ne prend pas la requête (contrôles Q7 et Q8, exception de 2.6).
- « claude team » : reste sur le hub `/ressources/guides/claude-fonctionnalites-pme` (D24 de R1, hub « Prix de Claude »). GSC la montre sur le billet `/blog/claude-pro-vs-team` (12, 10 impressions) et sur `claude-max-ou-team-petite-equipe` (10,3, 3 impressions), aucune des deux dans le top 10 ; cette dernière n'est plus servie (301 vers le hub, `src/data/depublished.ts:107`). Le billet garde « claude pro vs team » et ses trois variantes du top 10 (page protégée) et lie le hub avec l'ancre « claude team ». Mesure avant et après au lot P3.
- « claude pro » (3 600) : reste sur le hub (D24). GSC : aucune impression sur 28 jours, sur aucune page. Pour « claude pro », `31-:121` note que la requête figure dans le title du billet : ce title vise « claude pro vs team », requête du top 10 de la page, et ne prend pas « claude pro » seule.
- Toulouse (`/implantations/toulouse`) : « agence spécialisée en automatisation make à toulouse » (90, priorité 2 dans `keywords.json`) devient secondaire ; la requête principale est « agence ia toulouse » (210, position moyenne 59,2, 223 impressions, contre 24,4 et 59 impressions pour la requête make, GSC W50), conforme au H1 commun des implantations. La page parle déjà de Make : la requête reste dans le corps. D29 de R1 (adoptée) : Toulouse, Marseille et Lille restent au sitemap parce que l'intervention à distance depuis Bordeaux est réelle et dite dans leur JSON (« à distance » 16, 10 et 11 fois : compte exact, sensible à la casse, dans les champs français du JSON ; contrôle A-D35) ; sans cette phrase, la page sort du sitemap.
- « audit geo ia » (90) reste sur `/services/referencement-ia`, sa cible dans `keywords.json`, qui porte déjà une section « audit GEO ». Recommandation P05 M5, faite (« Section « audit GEO » dans la page référencement IA », `31-recos-ahrefs-semrush.md:193`). « audit geo » (320) reste sur le guide `/ressources/guides/audit-geo-pme`, sa cible dans `keywords.json`. Les deux requêtes ont la même forme après normalisation stricte, mais pas la même intention : collision admise en 2.5 (clé `audit geo`). GSC W50 n'a aucune impression sur l'une ni sur l'autre : aucune donnée ne fonde un reciblage. D25 de R1 (« referencement-ia porte le GEO ») est tenue : toute requête « geo » qui vise un service vise celui-ci (contrôle A-D32).
- Secteurs et décision 5 du 14/10 (« Pages créées les 12 et 13 octobre sans requête suivie », `docs/seo/journal.md:2983`) : la règle visait des pages sans requête ; chaque secteur indexable en a une désormais (2.2), sauf thérapeutes, réécrite au lot P2 sans requête cible (2.4). La règle reste, reportée : un secteur sans impression dans GSC 28 jours après son passage à 10/10 au lot P2 passe en `seo.noindex` ; le contrôle A-D41 vérifie seulement que le lot P2 porte cette règle.
- Tarifs : « prix agence automatisation ia » (30) va à `/tarifs`, qui porte les prix de l'automatisation ; `/tarifs/marketing-digital` prend « tarif agence de communication digitale », sa requête secondaire dans S45 (`docs/seo/table-requetes-par-page.csv:224`).

**27 requêtes classées sur une autre page que leur cible** (`docs/seo/data/latest.json`, `visible` et `onTarget = false`). La page classée est lue dans `gsc-performance.json` (`last28.byPageQuery`, page la plus vue pour la requête) :

| Requête | Cible de keywords.json | Page classée (position moyenne, impressions) | Décision | Cible retenue |
| --- | --- | --- | --- | --- |
| `agence automatisation ia` | `/services/systemes-operationnels-ia` | `/implantations/toulouse` (64, 4) | garder : décision du 6/12 (annexe M, `21-goal-seo-geo-registre.md:79`) : reste sur `systemes-operationnels-ia` ; seule `/implantations/toulouse` apparaît (64, 4 impressions) | `/services/systemes-operationnels-ia` |
| `application métier sur mesure` | `/services/applications-internes` | `/blog/application-metier-exemples-pme` (25,5, 491) | garder : intention d'achat : page de service ; le billet `/blog/application-metier-exemples-pme`, classé avant (25,5 contre 51,1) retire « sur mesure » de son title et de son H1 et lie le service avec cette ancre | `/services/applications-internes` |
| `n8n prix` | `/ressources/guides/n8n-prix` | `/services/automatisation-n8n` (8, 1) | garder : prix du logiciel : intention d'information, le guide reste la cible ; seule `/services/automatisation-n8n` apparaît (8, 1 impression) : ce couple la rend protégée (requête suivie, section 0), elle garde title et H1 sans prendre la requête et lie le guide (exception de 2.6) | `/ressources/guides/n8n-prix` |
| `cabinet conseil ia` | `/services/consultant-ia-claude` | `/blog/ia-cabinet-conseil` (32, 22) | garder : prestataire recherché : money page du silo conseil ; seul le billet `ia-cabinet-conseil` apparaît (32) ; collision admise « cabinet conseil » (2.5) | `/services/consultant-ia-claude` |
| `skills claude code` | `/ressources/guides/claude-skills` | `/blog/claude-code-skills` (61, 1) | recibler : même requête que « claude code skills » à l'ordre près (registre 5.1) ; GSC classe déjà le billet (position moyenne 61) | `/blog/claude-code-skills` |
| `claude skill` | `/ressources/guides/claude-skills` | `/blog/claude-code-skills` (22, 1) | garder : intention générale (les Skills de Claude) : guide ; seul le billet `/blog/claude-code-skills` apparaît (22, 1 impression) et garde « claude code skills » | `/ressources/guides/claude-skills` |
| `agent ia 24/7 pour pme` | `/services/agents-ia` | `/blog/agent-ia-24-7-pme` (44,5, 4) | recibler : page dédiée de même intitulé ; GSC la classe à la place de la cible (position moyenne 44,5) | `/blog/agent-ia-24-7-pme` |
| `agence ia` | `/` | `/services/agents-ia` (32, 1) | garder : Q10 : l'accueil porte la requête, pas de page dédiée ; seule `/services/agents-ia` apparaît (32, 1 impression) | `/` |
| `agence ia pme` | `/services/systemes-operationnels-ia` | `/services/consultant-ia-claude` (58,3, 10) | recibler : même requête que « agence ia pour pme » après normalisation stricte ; l'accueil porte « agence ia » (Q10) | `/` |
| `agence chatbot ia` | `/services/agents-ia` | `/services/agent-support-client` (60,1, 8) | recibler : même requête que « agence chatbot » après normalisation stricte ; GSC classe déjà cette page (60,1) | `/services/agent-support-client` |
| `agence ia marketing` | `/services/seo-geo-contenu` | `/secteurs/agence` (64,6, 5) | recibler : pilier IA marketing (Q22) ; GSC la classe sur `/secteurs/agence`, noindex (64,6) | `/services/ia-marketing` |
| `cabinet de conseil ia` | `/services/consultant-ia-claude` | `/blog/ia-cabinet-conseil` (30,9, 17) | garder : comme « cabinet conseil ia » (billet `/blog/ia-cabinet-conseil` à 30,9) | `/services/consultant-ia-claude` |
| `cabinet de conseil intelligence artificielle` | `/services/consultant-ia-claude` | `/blog/ia-cabinet-conseil` (45, 2) | garder : comme « cabinet conseil ia » (billet à 45) | `/services/consultant-ia-claude` |
| `n8n c'est quoi` | `/blog/n8n-c-est-quoi` | `/services/automatisation-n8n` (44, 1) | garder : page de définition dédiée ; seule `/services/automatisation-n8n` apparaît (44, 1 impression) | `/blog/n8n-c-est-quoi` |
| `conformité ia entreprise` | `/ressources/guides/ai-act-pme-calendrier` | `/conformite-ia` (81,4, 5) | recibler : cible redirigée (registre 5.2) ; GSC classe déjà `/conformite-ia` (position moyenne 81,4, 5 impressions), pilier du silo | `/conformite-ia` |
| `formation claude cowork` | `/formations/claude` | `/ressources/guides/claude-cowork` (15, 1) | garder : intention d'achat : la formation reste la cible ; seul le guide `claude-cowork` apparaît (15, 1 impression) et lie la formation | `/formations/claude` |
| `service client ia` | `/cas-usages/support-sav` | `/services/agent-support-client` (72, 5) | garder : cas d'usage SAV (31-, P05 M1) ; `/services/agent-support-client` apparaît (72) et lie le cas d'usage | `/cas-usages/support-sav` |
| `claude extension` | `/ressources/guides/claude-in-chrome-entreprise` | `/blog/claude-extension-chrome` (7,1, 316) | garder : GSC classe l'ancienne URL, redirigée en 301 vers la cible (`src/data/depublished.ts:108`) | `/ressources/guides/claude-in-chrome-entreprise` |
| `claude extension chrome` | `/ressources/guides/claude-in-chrome-entreprise` | `/blog/claude-extension-chrome` (8,8, 171) | garder : comme « claude extension » | `/ressources/guides/claude-in-chrome-entreprise` |
| `claude team vs chatgpt business` | `/blog/claude-chatgpt-mistral-offres-equipe` | `/ressources/comparatifs/claude-vs-chatgpt-pme` (8, 1) | garder : billet dédié à cette comparaison ; seul le comparatif `/ressources/comparatifs/claude-vs-chatgpt-pme` apparaît (8, 1 impression) : protégé par ailleurs (section 2.6), il garde title et H1 sans prendre la requête et lie le billet (exception de 2.6) | `/blog/claude-chatgpt-mistral-offres-equipe` |
| `hermes agent` | `/ressources/guides/hermes-agent` | `/services/integration-hermes-agent` (29,9, 23) | garder : guide (31-, J9) ; le service `integration-hermes-agent` (29,9) garde « hermes agent entreprise » | `/ressources/guides/hermes-agent` |
| `risques claude pme` | `/blog/risques-claude-pme` | `/ressources/guides/claude-pme` (63,7, 6) | garder : page protégée (« dangers claude pme », position moyenne 3,0) ; la cible est à 7,4 sur cette requête | `/blog/risques-claude-pme` |
| `chatgpt business` | `/ressources/guides/chatgpt-business` | `/blog/fiche-entreprise-chatgpt-business-hub` (26,6, 5) | garder : guide dédié (31-, K6) ; la fiche du blog `/blog/fiche-entreprise-chatgpt-business-hub` (26,6) lie le guide | `/ressources/guides/chatgpt-business` |
| `claude ia` | `/ressources/guides/claude-ia` | `/` (7,3, 36) | garder : guide pilier du silo Claude ; l'accueil, à 7,3 sur cette requête, n'est pas dé-optimisé (Claude discret à l'accueil, 10/12) | `/ressources/guides/claude-ia` |
| `chatgpt entreprise` | `/services/integration-chatgpt-openai` | `/blog/fiche-entreprise-chatgpt-business-hub` (42,6, 17) | garder : intention d'achat : page de service ; la fiche du blog `/blog/fiche-entreprise-chatgpt-business-hub` (42,6) lie le service | `/services/integration-chatgpt-openai` |
| `ia service client` | `/cas-usages/support-sav` | `/services/agent-support-client` (65,9, 9) | garder : cas d'usage SAV (31-, P05 M1) | `/cas-usages/support-sav` |
| `claude team` | `/ressources/guides/claude-fonctionnalites-pme` | `/blog/claude-pro-vs-team` (12, 10) | garder : D24 de R1 (hub « Prix de Claude ») ; le billet, hors du top 10 sur cette requête, la cite et lie le hub ; « claude teams plan » va au billet, seule page classée sur cette requête (2.2) | `/ressources/guides/claude-fonctionnalites-pme` |

**Fusion** : `/ressources/guides/automatisation-comptable` (H1 « Automatisation comptable : quoi déléguer, dans quel ordre », mis à jour le 6/12) fusionne dans `/cas-usages/finance-comptabilite`, cible de « automatisation comptable » (300) et « automatisation comptabilité » (170) dans `keywords.json`. Les deux pages sont « détectées, non indexées » et sans impression sur 28 jours (registre, lignes de ces routes) : la fusion ne coûte aucun trafic. Le contenu « quoi déléguer, dans quel ordre » devient une section du cas d'usage ; la 301 est ajoutée dans `src/data/depublished.ts` et prouvée dans `.vercel/output/config.json` (lot L5). Le cas d'usage retire « IA expert-comptable » de son H1, requête partie vers `/secteurs/comptabilite`.

### 2.4 Pages indexables sans requête (126)

Proposition pour chaque page de la liste du registre 5.2, plus les deux guides publiés le 11/12 (`ia-image-entreprise`, `ia-video-entreprise`, registre section 6), sans requête dans `keywords.json`. Sources : S45 (`docs/seo/table-requetes-par-page.csv`), carte S65 (`docs/seo/carte-thematique-waimia.csv`), motifs M3 « agence ia [ville] » et M4 « agent ia [métier] » (31-, P05), ou, à défaut, le H1 de la page. Les propositions tirées du H1 (28 lignes, contrôle C) sont hors des sources du pack : elles sont adoptées par délégation (« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`), sans volume (Ahrefs et Semrush non fournis, Q38) ; leur maintien se juge sur GSC 28 jours après le lot de la page. Le pack en attente (`docs/state/25-keywords-en-attente.json`) a été relu : ses 12 requêtes ont une page servie et entrent dans la table 2.2 ; deux changent de cible : « claude code pricing » (la page prévue n'existe pas) et « codex vs claude code » (comparatif dédié existant). « aucune » : page sans requête, raison donnée.

| Page | Proposition | Volume | Source ou raison |
| --- | --- | --- | --- |
| `/services/sequences-de-suivi` | `relance automatique devis` | n.m. | S45 |
| `/services/agent-qualification-leads` | `agent ia qualification leads` | 50 | S45 |
| `/services/agent-traitement-documents` | `agent ia de traitement de documents` | n.m. | carte S65 ; « automatisation factures » (S45) écartée : chevauche le guide des factures fournisseurs, protégé |
| `/services/automatisation-reseaux-sociaux` | `automatisation réseaux sociaux` | 20 | S45 |
| `/services/back-office-sur-mesure` | `back office sur mesure` | n.m. | S45 |
| `/services/cold-email-b2b` | `cold email b2b` | 50 | S45 |
| `/services/integration-mistral-ai` | `agence intégration mistral ai` | n.m. | S45 |
| `/services/lovable` | `agence lovable` | n.m. | S45 |
| `/services/portail-client` | `portail client sur mesure` | n.m. | S45 |
| `/services/prospection-linkedin` | `prospection linkedin` | n.m. | S45 |
| `/services/shopify` | `agence shopify` | n.m. | S45 |
| `/services/social-selling-ia` | `social selling ia` | n.m. | carte S65 |
| `/services/agent-vocal-ia` | `agent vocal ia` | n.m. | ajouter (section 2.2) : 31-, K.3.1 ; Q21 |
| `/services/developpement-sur-mesure` | `développement logiciel sur mesure` | 1 300 | recibler (section 2.2) : page créée pour cette famille (R2 E2, `24-tri-R2.tsv`) ; « logiciel sur mesure » (1 000) et « développement sur-mesure » (700) en secondaires |
| `/services/erp-crm-sur-mesure` | `erp sur mesure` | 350 | R2 E5 ; « crm sur mesure » reste au comparatif (31-, I.2) |
| `/services/ia-marketing` | `agence ia marketing` | 110 | recibler (section 2.2) : pilier IA marketing (Q22) ; GSC la classe sur `/secteurs/agence`, noindex (64,6) |
| `/services/implementation-ia-pme` | `implémentation ia pme` | n.m. | R2 L6, H1 |
| `/services/licences-claude-team-enterprise` | `claude enterprise` | 210 | recibler (section 2.2) : configuration des licences Team et Enterprise (Q20) |
| `/services/systeme-acquisition` | `acquisition client b2b` | n.m. | S45 |
| `/services/systeme-commercial` | `développement commercial b2b` | n.m. | carte S65 ; « système commercial b2b » (S45) écartée : aucune requête « système X » (positionnement V8) |
| `/secteurs/comptabilite` | `ia expert comptable` | 210 | recibler (section 2.2) : intention métier : page secteur ; le cas d'usage garde les requêtes de fonction (« automatisation comptable ») |
| `/secteurs/conseil` | `agent ia cabinet de conseil` | n.m. | motif M4 (31-, P05 M4) ; « ia cabinet de conseil » reste au billet |
| `/secteurs/esn` | `agent ia esn` | n.m. | motif M4 ; « ia pour esn » reste au billet |
| `/secteurs/formation` | `agent ia organisme de formation` | n.m. | motif M4 ; « ia organisme de formation » reste au billet |
| `/secteurs/immobilier` | `ia immobilier` | 450 | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) |
| `/secteurs/juridique` | `avocat ia` | 450 | H1 ; études de cas du marché (Q34) |
| `/secteurs/liberal-independant` | `ia profession libérale` | n.m. | H1 |
| `/secteurs/rh-recrutement` | `ia recrutement` | 350 | pack du 6/12 (`docs/state/25-keywords-en-attente.json`, I1) ; « ia recrutement bordeaux » (140, sans cible au registre 5.2) reste secondaire |
| `/secteurs/services-b2b` | `agent ia services b2b` | n.m. | motif M4 ; H1 |
| `/secteurs/startup-logiciel` | `intégrer l'ia dans son saas` | n.m. | S45 ; « ia éditeur saas » reste au billet |
| `/secteurs/therapeutes` | aucune | - | réécrite au lot P2 comme tous les secteurs et laissée indexable : Q1 (`25-reponses-simon-2026-12-07.md:5`, 7/12) est plus récente que D3 et D12 de R1 (état au 30/11), qui prévoyaient le noindex des secteurs non réécrits ; sans requête cible, car D12 recommande de ne pas faire de la santé un axe SEO, ce que Q1 ne contredit pas ; Google la voit en redirection (registre 5.6) : re-inspection au lot L12 ; la règle de la décision 5 du 14/10 (`docs/seo/journal.md:2983`, section 2.3) s'applique après son 10/10 |
| `/implantations/marseille` | `agence ia marseille` | 80 | carte S65, motif M3 ; « agence no code marseille » (S45) écartée : pas d'offre no code (14/10) |
| `/cas-clients/amploi` | `amploi` | n.m. | S45 (nom du client) |
| `/cas-clients/balzeo` | `balzeo` | n.m. | S45 (nom du client) |
| `/cas-clients/brow-x-professionnel` | `brow.x` | n.m. | S45 (nom du client) |
| `/cas-clients/createca` | `createca` | n.m. | H1 (nom du client, accord Q32) |
| `/cas-clients/desangles-peinture` | `desangles peinture` | n.m. | S45 |
| `/cas-clients/inbound-value` | `inbound value` | n.m. | S45 (nom du client) |
| `/cas-clients/isabelle-diaz-naturopathe` | `isabelle diaz` | n.m. | S45 (nom du client) |
| `/cas-clients/izakaya-marrakech` | `izakaya marrakech` | n.m. | H1 (nom du client, accord Q32) |
| `/cas-clients/les-carnets-de-montpellier` | `carnets de montpellier` | n.m. | S45 (nom du client) |
| `/cas-clients/prototypes-internes` | aucune | - | aucune : preuve interne sans marque recherchée, atteinte par le maillage des services |
| `/cas-clients/sprinkable-airess` | `sprinkable` | n.m. | page protégée : 9,6 sur cette requête (registre 5.7) |
| `/cas-clients/virtuoseos` | `virtuoseos` | n.m. | S45 (nom du produit) |
| `/cas-clients/waimia-os` | `waimia os` | n.m. | S45 (nom du produit) |
| `/cas-usages/centraliser-donnees` | `centraliser ses données` | n.m. | S45 |
| `/cas-usages/generer-plus-de-leads` | `suivi des leads` | 50 | S45 |
| `/cas-usages/standardiser-processus` | `standardiser les opérations` | n.m. | page protégée : 9,1 sur cette requête (registre 5.7) |
| `/ressources/guides/agent-sav-architecture` | `architecture agent ia sav` | n.m. | S45 |
| `/ressources/guides/aides-financement-projet-ia` | `financement ia pme` | 20 | S45 |
| `/ressources/guides/automatisation-comptable` | aucune | - | aucune : page fusionnée en 301 (section 2.3) |
| `/ressources/guides/chatbot-transparence-article-50` | `chatbot et ai act` | n.m. | S45 |
| `/ressources/guides/chatgpt` | `fonctionnement de chatgpt` | n.m. | S45 |
| `/ressources/guides/claude-api` | `claude api` | 6 600 | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) |
| `/ressources/guides/claude-desktop` | `claude desktop` | 12 100 | ajouter (section 2.2) : 31-, K.2.3 |
| `/ressources/guides/claude-en-panne` | `claude en panne` | n.m. | ajouter (section 2.2) : 31-, I.3 (S7) |
| `/ressources/guides/cout-projet-ia-pme` | `combien coûte un agent ia` | n.m. | recibler (section 2.2) : cible redirigée en 301 (`src/data/depublished.ts:99`) |
| `/ressources/guides/installer-claude-code` | `installer claude code` | n.m. | H1 |
| `/ressources/guides/ia-image-entreprise` | `ia image entreprise` | n.m. | H1 |
| `/ressources/guides/ia-video-entreprise` | `ia vidéo entreprise` | n.m. | H1 |
| `/ressources/guides/installer-n8n` | `hostinger n8n` | 600 | ajouter (section 2.2) : « hostinger n8n », 31-:62 ; `n8n-auto-heberge-rgpd` cite l'hébergeur et lie le guide |
| `/ressources/guides/mistral-ai` | `le chat mistral` | n.m. | S45 |
| `/ressources/guides/publicite-chatgpt` | `publicité chatgpt` | n.m. | H1 ; guide décidé le 10/12 (« Un guide informatif sourcé chez OpenAI et Google », `26-reponses-simon-2026-12-10.md:27`) |
| `/ressources/guides/rgpd-agents-ia-checklist` | `rgpd et agents ia` | n.m. | S45 |
| `/ressources/guides/roi-automatisation` | `calcul du roi d'une automatisation` | n.m. | S45 |
| `/ressources/guides/rpa-ou-agent-ia` | `rpa ou agent ia` | n.m. | S45 |
| `/ressources/guides/second-cerveau-entreprise` | `second cerveau en entreprise` | n.m. | S45 |
| `/ressources/guides/tutoriel-make-tri-emails-claude` | `tutoriel make` | n.m. | carte S65 ; « tutoriel claude » (S45) écartée : trop large, silo Claude |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | `formateur ia` | 390 | recibler (section 2.2) : H1 « Formateur IA » ; « formation ia » reste sur `/formations` (Q8) |
| `/ressources/comparatifs/logiciel-gestion-chantier-btp` | `logiciel btp` | n.m. | H1 ; Q36 |
| `/ressources/comparatifs/meilleurs-crm-pme` | `meilleur crm pme` | n.m. | H1 |
| `/ressources/outils/calendrier-sorties-claude` | `calendrier sorties claude` | n.m. | H1 |
| `/ressources/outils/checklist-90-jours-claude` | `checklist claude en 90 jours` | n.m. | S45 |
| `/ressources/outils/grille-audit-site-internet` | `grille audit site web` | n.m. | S45 |
| `/ressources/outils/grille-taches-a-automatiser` | `grille des tâches à automatiser` | n.m. | carte S65 |
| `/ressources/outils/guide-achat-claude-pme` | `guide d'achat claude 2026` | n.m. | S45 |
| `/ressources/outils/kit-conformite-claude-entreprise` | `kit conformité claude en entreprise` | n.m. | carte S65 ; « claude entreprise » (S45) écartée : cible de `integration-claude` |
| `/ressources/outils/pack-skills-claude-pme` | `pack de 8 skills claude` | n.m. | S45 |
| `/ressources/outils/prix-llm-pme` | `prix llm` | n.m. | H1 |
| `/blog/agent-ia-24-7-pme` | `agent ia 24/7 pour pme` | 260 | recibler (section 2.2) : page dédiée de même intitulé ; GSC la classe à la place de la cible (position moyenne 44,5) |
| `/blog/agent-ia-entreprise-exemples` | `exemples agent ia entreprise` | n.m. | H1 ; « agent ia en entreprise » (S45) écartée : même requête que « agent ia entreprise » |
| `/blog/agent-ia-gratuit` | `agent ia gratuit` | 800 | ajouter (section 2.2) : « agent ia gratuit », 31-:59 proposait une section du guide de définition ; R2 L4-10 a créé depuis le billet dédié, requête en title, H1 et 1er paragraphe (« blog/agent-ia-gratuit », `24-tri-R2.tsv:265`). Le guide garde une section courte qui lie le billet |
| `/blog/agent-ia-vs-automatisation-classique-2026` | `ia vs automatisation` | 30 | S45 |
| `/blog/applications-internes-build-vs-buy-pme` | `développer ou acheter un outil métier` | n.m. | S45 |
| `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil` | `automatiser les relances b2b sans commercial` | n.m. | S45 |
| `/blog/automatiser-veille-claude-n8n` | `automatiser sa veille avec n8n` | n.m. | H1 |
| `/blog/cabler-son-crm-en-10-jours` | `configurer son crm en 10 jours` | n.m. | S45 |
| `/blog/claude-cowork-vs-claude-code` | `claude cowork vs claude code` | n.m. | H1 |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | `cloud souverain français` | n.m. | H1 |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | `combien coûte un logiciel métier sur mesure` | n.m. | H1 |
| `/blog/dust-vs-agent-sur-mesure` | `dust vs agent sur mesure` | n.m. | H1 |
| `/blog/ia-auto-hebergee-open-webui-pme` | `open webui` | n.m. | S45 |
| `/blog/ia-pme-guide-complet-2026` | `guide intelligence artificielle pme` | n.m. | S45 ; pilier transversal (carte S65) |
| `/blog/ia-pour-powerpoint-entreprise` | `ia pour powerpoint` | n.m. | H1 |
| `/blog/limova-avis-alternative` | `limova avis` | n.m. | H1 |
| `/blog/logiciel-seo-ia-pme` | `logiciel seo ia pour pme` | 30 | S45 |
| `/blog/meilleure-ia-pour-coder` | `meilleure ia pour coder` | n.m. | H1 |
| `/blog/remplacer-excel-par-une-application` | `remplacer excel par une application` | n.m. | H1 |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | `tableau de bord pme` | 50 | S45 ; guide du silo données |
| `/blog/claude-design-standalone-fermeture-14-decembre-2026` | `claude design fermeture` | n.m. | S45 |
| `/tarifs` | `tarif agence ia` | 20 | S45 |
| `/tarifs/marketing-digital` | `tarif agence de communication digitale` | n.m. | S45, requête secondaire (`docs/seo/table-requetes-par-page.csv:224`) ; « prix agence automatisation ia » va à `/tarifs` (section 2.3) |
| `/contact` | aucune | - | aucune : page de conversion ; la marque est portée par l'accueil |
| `/formations/agents-ia` | `formation agent ia` | 390 | recibler (section 2.2) : page dédiée existante (31-, K.3.2) |
| `/formations/ia-entreprise` | `formation ia dirigeant` | 100 | « Formation IA pour dirigeants » (`31-recos-ahrefs-semrush.md:63`, P05 de 31-) ; « formation ia certifiante » (I1 du pack) va au billet `/blog/formation-ia-cpf-qualiopi` (2.2), faute de certification RS ou RNCP |
| `/formations/ia-hotellerie-restauration` | `formation ia hôtellerie restauration` | n.m. | H1 |
| `/agence` | aucune | - | aucune : page de confiance ; « waimia » est portée par l'accueil, title et H1 conservés (page protégée) |
| `/agence/methode` | aucune | - | aucune : page de confiance ; title et H1 conservés (page protégée) |
| `/manifesto` | aucune | - | aucune : page de marque, sans demande mesurée |
| `/technologies` | `stack ia pour pme` | n.m. | S45 |
| `/equipe/simon-beros` | `simon beros` | n.m. | S45 ; entité auteur |
| `/cgv` | aucune | - | aucune : page légale |
| `/mentions-legales` | aucune | - | aucune : page légale |
| `/politique-confidentialite` | aucune | - | aucune : page légale |
| `/sources-methodologie` | aucune | - | aucune : page de transparence |
| `/actualites` | `claude actualité` | 90 | S45 |
| `/blog` | aucune | - | aucune : hub de navigation ; chaque billet porte sa requête |
| `/cas-clients` | `réalisations ia` | n.m. | S45 |
| `/cas-usages` | `cas d'usage ia en pme` | n.m. | carte S65 |
| `/implantations` | aucune | - | aucune : hub local ; chaque ville porte sa requête (motif M3) |
| `/ressources` | aucune | - | aucune : vue filtrée (`src/pages/ressources/index.astro:2`) ; « diagnostic ia pme » (S45) écartée : chevauche « diagnostic ia » |
| `/ressources/comparatifs` | aucune | - | aucune : vue filtrée (`src/pages/ressources/index.astro:2`) ; « comparatif claude chatgpt » (S45) écartée : comparatif dédié |
| `/ressources/guides` | aucune | - | aucune : vue filtrée (`src/pages/ressources/index.astro:2`) |
| `/ressources/outils` | aucune | - | aucune : vue filtrée (`src/pages/ressources/index.astro:2`) |
| `/ressources/exemples-landing-pages` | `exemples landing pages` | n.m. | H1 |
| `/ressources/templates-n8n` | `n8n templates` | 450 | ajouter (section 2.2) : « n8n templates », 31-:61 ; page publiée et indexée (Q19) |

### 2.5 Collisions admises après normalisation stricte

Toute autre collision fait échouer le contrôle Q3.

- clé `cabinet conseil` : L'ordre des mots porte l'intention : « cabinet (de) conseil ia » cherche un prestataire (money page du silo conseil), « ia cabinet de conseil » cherche l'IA pour son cabinet (billet indexé, satellite de `/secteurs/conseil`). Mesure au lot P2 : si GSC montre encore le billet sur les requêtes prestataire, il fusionne dans `/secteurs/conseil`.
- clé `agent claude` : « agent ia claude » = créer un agent avec Claude (tutoriel) ; « claude agent » = l'offre d'Anthropic. Deux objets différents.
- clé `agence referencement` : Le mot « ia », retiré par la normalisation, est le discriminant voulu : `seo-geo-contenu` et `referencement-ia` sont deux pages différenciées (14/10).
- clé `audit geo` : « audit geo ia » cherche un prestataire qui fait l'audit (service `/services/referencement-ia`, section « audit GEO » déjà en place) ; « audit geo » cherche la méthode (guide `/ressources/guides/audit-geo-pme`). Méthode contre prestataire, comme `agence referencement` ; le guide lie le service avec l'ancre « audit GEO ».

### 2.6 Pages protégées

| Page | Requête principale (gardée) | Requête du top 10 (GSC 28 jours) | Position | Règle appliquée |
| --- | --- | --- | --- | --- |
| `/` | « agence ia » | « claude ia » | 7,3 | « claude ia » reste au guide pilier ; l'accueil n'est pas dé-optimisé |
| `/agence` | aucune | « waimia » | 2,3 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/agence/methode` | aucune | « waimia » | 1,7 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/blog/claude-pro-vs-team` | « claude pro vs team » | « claude pro vs team » | 8,8 | requête du top 10 gardée sur la page |
| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » | « répondre questionnaire sécurité client ia » | 5,6 | requête du top 10 gardée sur la page |
| `/blog/risques-claude-pme` | « risques claude pme » | « dangers claude pme » | 3,0 | requête du top 10 gardée sur la page |
| `/cas-clients/sprinkable-airess` | « sprinkable » | « sprinkable » | 9,6 | requête du top 10 gardée sur la page |
| `/cas-usages/standardiser-processus` | « standardiser les opérations » | « standardiser les opérations » | 9,1 | requête du top 10 gardée sur la page |
| `/formations` | « formation ia » | « waimia » | 1,6 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/implantations/bordeaux` | « agence ia bordeaux » | « waimia » | 2,5 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/implantations/marseille` | « agence ia marseille » | « automatisation vocale par ia pour les entreprises marseille fr fr » | 8,7 | requête du top 10 gardée sur la page |
| `/implantations/strasbourg` | « agence ia strasbourg » | « agence llm strasbourg » | 3,3 | requête du top 10 gardée sur la page |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | « quelle ia choisir en 2026 » | « profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ? » | 7,6 | requête du top 10 gardée sur la page |
| `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | « claude duet vs chatgpt dots » | « claude duet vs dots » | 8,1 | requête du top 10 gardée sur la page |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | « automatisation factures fournisseurs » | « quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ? » | 6,7 | requête du top 10 gardée sur la page |
| `/ressources/guides/claude-pme` | « déployer claude pme » | « diagnostic claude pme » | 9,0 | requête du top 10 gardée sur la page |
| `/services` | « prestataire ia » | « waimia » | 1,7 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/services/agents-ia` | « agent ia entreprise » | « quels éditeurs proposent des agents ia pour rédiger et valider des communications client réglementées avec supervision humaine ? » | 5,5 | requête du top 10 gardée sur la page |
| `/services/integration-claude` | « claude entreprise » | - | - | 1re sur P04 le 10/12 ; title, H1 et requête gardés |
| `/ressources/guides/claude-in-chrome-entreprise` | « claude extension » | « claude extension » (URL d'origine `/blog/claude-extension-chrome`, en 301 vers cette page, `src/data/depublished.ts:108`) | 7,1 | héritière d'une 301 : les couples du top 10 de l'URL d'origine (22 couples à 10 impressions au moins) passent à cette page ; title et H1 gardés ; le contrôle H vérifie que cette héritière est en 2.6 |
| `/services/systemes-operationnels-ia` | « agence automatisation » | « waimia » | 1,8 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/blog/mods-claude-code-securite-pme` | « mods claude code sécurité » | « risques claude pme » | 9,5 | requête suivie, ciblée sur `/blog/risques-claude-pme` : elle y reste ; la page garde title et H1 |
| `/ressources/comparatifs/claude-vs-chatgpt-pme` | « claude vs chatgpt » | « chatgpt vs claude » | 7,0 | requête du top 10 gardée sur la page ; « claude team vs chatgpt business » (8,0) reste à `/blog/claude-chatgpt-mistral-offres-equipe` |
| `/ressources/guides/claude-cowork` | « claude cowork » | « claude ai cowork » | 7,0 | requête du top 10 gardée sur la page |
| `/services/automatisation-n8n` | « agence n8n » | « n8n prix » | 8,0 | requête suivie, ciblée sur le guide `/ressources/guides/n8n-prix` (prix du logiciel, section 2.3) : elle y reste ; la page garde title et H1 |

Couples du top 10 qui ne vont pas à leur page (contrôle Q8 ; tous les autres couples qui protègent une page, requête suivie ou au moins 10 impressions, sont en 2.2 sur leur page, ou sur l'héritière quand l'URL classée est redirigée en 301) :

- exception top 10 `waimia` : requête de marque, cible l'accueil ; une exception vaut pour la requête sur toutes ses pages : elle couvre sept couples du top 10 à au moins 10 impressions, l'accueil et six pages protégées qui gardent title et H1.
- exception top 10 `claude.ai/chrome` : adresse de la page d'Anthropic tapée dans la recherche : requête de navigation vers claude.ai (URL d'origine `/blog/claude-extension-chrome`, position moyenne 9,5, 34 impressions).
- exception top 10 `claude-chrome web store` : navigation vers la fiche du Chrome Web Store (URL d'origine `/blog/claude-extension-chrome`, position moyenne 7,8, 16 impressions).
- exception top 10 `claude extention` : faute de frappe de « claude extension », déjà sur la page ; on ne l'écrit pas (URL d'origine `/blog/claude-extension-chrome`, position moyenne 6,5, 14 impressions).
- exception top 10 `claudeai/chrome` : même adresse sans point : navigation vers claude.ai (URL d'origine `/blog/claude-extension-chrome`, position moyenne 8,1, 14 impressions).
- exception top 10 `claude ia` : guide pilier du silo Claude ; l'accueil (7,3) n'est pas dé-optimisé, mais Claude reste discret à l'accueil (décision du 10/12, `26-reponses-simon-2026-12-10.md:16`).
- exception top 10 `risques claude pme` : requête suivie de `/blog/risques-claude-pme` (position moyenne 7,4, 5 impressions), qui la garde ; `/blog/mods-claude-code-securite-pme` (position moyenne 9,5, 2 impressions) est protégée sans la prendre.
- exception top 10 `claude team vs chatgpt business` : requête suivie, ciblée sur `/blog/claude-chatgpt-mistral-offres-equipe` ; `/ressources/comparatifs/claude-vs-chatgpt-pme` (position moyenne 8, 1 impression) est protégée par « chatgpt vs claude » et ne la prend pas.
- exception top 10 `n8n prix` : requête suivie du guide `/ressources/guides/n8n-prix` (prix du logiciel, section 2.3) ; `/services/automatisation-n8n` (position moyenne 8, 1 impression) est protégée sans la prendre.

Requêtes secondaires qui quittent une page protégée (la page protégée n'est dans le top 10 sur aucune d'elles ; contrôle Q6) :

| Requête | Page protégée d'origine | Nouvelle cible | Position de la page d'origine |
| --- | --- | --- | --- |
| `agent ia 24/7 pour pme` | `/services/agents-ia` | `/blog/agent-ia-24-7-pme` | absente de GSC |
| `formateur ia` | `/formations` | `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | absente de GSC |
| `agence ia pme` | `/services/systemes-operationnels-ia` | `/` | absente de GSC |
| `agence chatbot ia` | `/services/agents-ia` | `/services/agent-support-client` | absente de GSC |
| `claude enterprise` | `/ressources/guides/claude-pme` | `/services/licences-claude-team-enterprise` | absente de GSC |
| `expert intelligence artificielle` | `/` | `/services/consultant-ia-claude` | absente de GSC |
| `entreprise claude` | `/ressources/guides/claude-pme` | `/services/integration-claude` | absente de GSC |
| `ia en entreprise` | `/services/systemes-operationnels-ia` | `/` | absente de GSC |

Couples du top 10 sur une requête suivie et sous le seuil de 10 impressions : chacun protège sa page (« toute page classée dans le top 10 pour une requête suivie », `29-goal-excellence-pages.md:82`) ; la requête reste à sa cible de `keywords.json` (contrôles Q7 et Q8) :

- `/blog/claude-pro-vs-team` : « claude pro vs team », 7, 1 impression(s)
- `/blog/claude-pro-vs-team` : « claude pro vs team », 9, 2 impression(s)
- `/blog/mods-claude-code-securite-pme` : « risques claude pme », 9,5, 2 impression(s)
- `/blog/risques-claude-pme` : « risques claude pme », 7,4, 5 impression(s)
- `/ressources/comparatifs/claude-vs-chatgpt-pme` : « chatgpt vs claude », 7, 1 impression(s)
- `/ressources/comparatifs/claude-vs-chatgpt-pme` : « claude team vs chatgpt business », 8, 1 impression(s)
- `/ressources/guides/claude-cowork` : « claude ai cowork », 7, 1 impression(s)
- `/services/automatisation-n8n` : « n8n prix », 8, 1 impression(s)

### 2.7 Cannibalisation GSC, base W50 (12 pages)

Base de deux des critères ajoutés le 11/12 au soir (« Trois critères s'ajoutent à la grille », `29-goal-excellence-pages.md:113`), numérotés 22 et 23 en section 5, mesurée sur l'export `docs/seo/data/2026-W50/gsc-performance.json`, 28 jours du 11/11 au 8/12, qui a la dimension requête × page (`byPageQuery` : page, requête, clics, impressions, CTR, position). Limite : les lignes requête × page ne portent que 74 % des impressions de la période (13 216 sur 17 748, requêtes anonymisées par Google) ; une cannibalisation sur une requête anonymisée n'est pas visible.

Cannibalisation : page servie dont la requête principale (1.3) reçoit des impressions, à la requête exacte, sur une autre page servie (contrôle K). Les URL redirigées sont hors champ (`/blog/claude-extension-chrome` reçoit encore 316 impressions sur « claude extension », héritées par sa cible). Chaque ligne a son traitement ou son écart, écrit au registre à la consignation du lot (« sauf écart écrit au registre avec sa raison », `29-goal-excellence-pages.md:45`). Cible : 0 hors écarts, relevée à J+28 de chaque fusion.

| Page | Requête principale | Autres pages servies (impressions W50) | Traitement ou écart |
| --- | --- | --- | --- |
| `/` | « agence ia » | `/services/agents-ia` (1 impression) | écart : accueil protégé (2.6) ; `agents-ia` garde sa requête et lie l'accueil ; relevé à J+28 |
| `/services/applications-internes` | « application métier sur mesure » | `/blog/application-metier-exemples-pme` (491 impressions) | dé-optimisation du billet au lot P4 (2.3), revert si le service ne monte pas |
| `/services/integration-chatgpt-openai` | « chatgpt entreprise » | `/blog/fiche-entreprise-chatgpt-business-hub` (17 impressions) | le billet retire la requête de son title et lie le service avec cette ancre, lot P4 |
| `/services/ia-marketing` | « agence ia marketing » | `/secteurs/agence` (5 impressions) | écart : `/secteurs/agence` est noindex (A-D4) ; ses impressions s'éteignent avec la désindexation, relevé à J+28 |
| `/ressources/guides/chatgpt-business` | « chatgpt business » | `/blog/fiche-entreprise-chatgpt-business-hub` (5 impressions) | le billet lie le guide avec cette ancre, lot P4 |
| `/ressources/guides/claude-ia` | « claude ia » | `/` (36 impressions) | écart : exception top 10 de 2.6, l'accueil est protégé sur cette requête |
| `/ressources/guides/hermes-agent` | « hermes agent » | `/services/integration-hermes-agent` (23 impressions) | le service vise la mise en place, pas la définition : il lie le guide avec cette ancre, lot P1 |
| `/ressources/guides/n8n-prix` | « n8n prix » | `/services/automatisation-n8n` (1 impression) | écart : exception top 10 de 2.6 |
| `/blog/claude-chatgpt-mistral-offres-equipe` | « claude team vs chatgpt business » | `/ressources/comparatifs/claude-vs-chatgpt-pme` (1 impression) | écart : exception top 10 de 2.6 |
| `/blog/n8n-c-est-quoi` | « n8n c'est quoi » | `/services/automatisation-n8n` (1 impression) | le service lie le billet pour la définition, lot P1 ; relevé à J+28 |
| `/blog/risques-claude-pme` | « risques claude pme » | `/blog/ai-act-pme-utilisatrice-ia` (2 impressions), `/blog/mods-claude-code-securite-pme` (2 impressions), `/ressources/comparatifs/claude-vs-chatgpt-pme` (1 impression), `/ressources/guides/claude-pme` (6 impressions) | `mods-claude-code-securite-pme` : exception top 10 de 2.6 ; les trois autres lient le billet avec cette ancre sans la placer en title ni en H1, lots P3 et P4 |
| `/tarifs` | « tarif agence ia » | `/tarifs/marketing-digital` (2 impressions) | `/tarifs/marketing-digital` prend « tarif agence de communication digitale » (2.3) et lie `/tarifs`, lot P1 |

### 2.8 Title et description pour le clic, base W50 (2 pages)

Règle de repli de la grille (« tant que cette médiane vaut 0 », `29-goal-excellence-pages.md:46`), critère 23 de la section 5 : une page servie, hors pages protégées, dont le CTR est sous la médiane de sa tranche de position reçoit un title et une description réécrits ; tant que la médiane d'une tranche vaut 0, la règle vise, dans les tranches 1 à 3 et 4 à 10, les pages qui ont au moins 50 impressions sur 28 jours et aucun clic. Mesure (contrôle Z) : pages de `byPage` regroupées par route, position moyenne pondérée par les impressions et arrondie au dixième, médiane des CTR des pages de la tranche. Bornes : la position arrondie se range à l'entier le plus proche, la demie vers le haut ; une page à 3 et 4 dixièmes reste dans la première tranche, une page à 3 et 5 dixièmes passe dans la deuxième, et une page au-delà de 20 et 4 dixièmes sort des trois tranches.

Base W50 : tranche 1 à 3 : 14 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 4 à 10 : 100 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 11 à 20 : 32 pages, médiane 0 %, 0 page sous la médiane hors pages protégées. Avec 73 clics sur 28 jours (total de la période), la médiane vaut 0 dans les trois tranches : la règle de repli s'applique aux tranches 1 à 3 et 4 à 10. Elle retient cinq pages ; trois sont protégées et gardent title et description (`/agence`, `/services`, `/implantations/strasbourg`, section 2.6). Restent deux pages, chacune rattachée à son lot. Aucune n'a de ligne dans `byPageQuery` : leurs impressions viennent de requêtes anonymisées, la réécriture vise donc leur requête principale de 1.3.

| Page | Impressions W50 (`byPage`) | Clics | Lot | Moyen |
| --- | --- | --- | --- | --- |
| `/blog/connecter-claude-wordpress-shopify-mcp` | 65 | 0 | P4 | title et description réécrits pour le clic sur « claude et wordpress » (requête principale, 1.3), promesse concrète du billet en tête de la description ; relevé GSC à J+28 de la fusion |
| `/ressources/comparatifs/mistral-vs-claude-pme` | 61 | 0 | P3 | title et description réécrits pour le clic sur « mistral vs claude » (requête principale, 1.3), verdict du comparatif dans la description ; relevé GSC à J+28 de la fusion |

## 3. Ordre canonique des sections par type

Règle commune : la requête principale dans le H1 et les 100 premiers mots, une réponse directe en tête, une preuve avant le milieu des pages commerciales, le CTA principal en tête (sauf exception notée) et en clôture. « Améliorer une section existante passe avant en créer une » (`29-goal-excellence-pages.md:75`). Les types de la colonne « Type de section » existent tous dans `src/sections/` (contrôle S) ; un besoin sans type est une tâche DS Studio (section 3.16). Les témoignages restent hors des ordres tant qu'aucune citation exacte n'est fournie (S98, section 7).

| Type de page | Ordre |
| --- | --- |
| accueil | 3.1 |
| service pilier, sous-service, service autonome, formation | 3.2 |
| page audit (dont `/conformite-ia`) | 3.3 |
| tarifs, contact | 3.4 |
| secteur | 3.5 |
| implantation | 3.6 |
| cas client | 3.7 |
| cas d'usage, démonstration | 3.8 |
| landing page (LP) | 3.9 |
| guide | 3.10 |
| comparatif | 3.11 |
| billet de blog, actualité | 3.12 |
| outil / lead magnet, diagnostic | 3.13 |
| hub / index (sauf `/formations`, ordre 3.2), autre (page bespoke) | 3.14 |
| agence, auteur, remerciement, légale, utilitaire, fichier non routé | 3.15 |

### 3.1 Accueil

Ordre actuel de `src/pages/index.astro:72-99` conservé, un emplacement ajouté (rang 2) ; les organisms des rangs 1 et 9 passent au catalogue, à rôle égal (critère 12, section 5). Page protégée (« claude ia », 7,3) : title et H1 restent. Décision du 10/12 : « pas de nouvelle section ni de nouvelle page à l'accueil » pour Claude (`26-reponses-simon-2026-12-10.md:16`) ; la réponse directe du rang 2 parle de Waimia, pas de Claude, vérifié en relecture (A-D9 limite seulement à une ligne de 3.1, marquée « déjà en place », celles qui nomment Claude).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-home` | Section du catalogue (`src/sections/hero-home/`) à la place de l'organism Hero, qui ne porte aucun comportement (critère 12, section 5) ; c'en est la « copie fidèle du hero home » (`src/components/sections/HeroHome.astro:3`). En deux temps, comme l'arbitrage Q1 de `33-refonte-visuelle.md`. Au lot V1, bascule sans changement visible, preuve GF-1 avant et après, identique au pixel : le veto « le hero home reste intouché » (`docs/directives/01-typo-contraste.md:21`) vaut pour cette bascule. Au lot V2, photo et prénom de D31 sous les boutons, par un champ `founder` ajouté à `hero-home` (tâche DS2 de 33-). H1 « agence ia » et title gardés (page protégée) ; CTA `AUDIT` vers `AUDIT_BOOKING_HREF` (aujourd'hui `src/components/ui/organisms/Hero.astro:25`) : le visiteur compare des agences, l'audit est l'action de l'étape. |
| 2 | Réponse | `direct-answer` | À ajouter au lot P1 : ce que fait Waimia, pour qui, en 40 à 60 mots (critère 6) ; le seul ajout de l'ordre. |
| 3 | Preuve | `case-card-grid` | Cas clients avec accord (Q32) avant le milieu : une agence se juge d'abord sur ce qu'elle a livré. |
| 4 | Offre | `offer-rail` | Les offres, dont la carte « Intégration Claude » déjà en place. |
| 5 | Méthode | `sticky-scroll-storytelling` | Comment on travaille, après l'offre et avant les objections. |
| 6 | À la une | `related-links` | Le bloc « À la une » existant (« dix liens internes », `src/data/a-la-une.ts:5`) : 10 liens en 4 groupes (services et formations, cas clients, cas d'usage par métier, ressources), vers les pages commerciales et les ressources phares. |
| 7 | Autorité | `eeat-panel` | Tableau de bord média : qui parle de Waimia et où. |
| 8 | Objections | `faq-accordion` | Questions d'achat, l'objection principale en premier (critère 19). |
| 9 | Clôture | `footer-cta-band` | `AUDIT`, même CTA que le hero ; section du catalogue à la place de l'organism BookSession, qui ne porte que des liens (`src/components/ui/organisms/BookSession.astro:18`, critère 12, section 5). La photo de D31 qu'il porte (`src/components/ui/organisms/BookSession.astro:47`) passe par un champ `founder` de `footer-cta-band`, à ajouter avec la tâche DS2 de `33-refonte-visuelle.md` ; tant qu'il manque, BookSession reste en place. |

### 3.2 Service et formation

Recette `service-g1` de `src/data/page-recipes.json`, appliquée par `scripts/check-page-rhythm.mjs` (blocs dans l'ordre, 9 à 11 sections, réponse de 40 à 60 mots, 5 à 7 questions, preuve n° 1 avant le milieu). Elle vaut aujourd'hui pour 6 pages ; le lot L2 l'étend à toutes les pages de service et de formation. L'ordre « preuve avant méthode » est propre aux services : la décision « cas client après la méthode » vise les landings (`26-reponses-simon-2026-12-10.md:14`).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` ou `hero-masthead-card` | H1 = requête principale ; CTA du type (section 1.1), `AUDIT` pour les services et `CONTACT` pour les formations, au-dessus de la ligne de flottaison à 390×844 (critère 11) ; visuel propre (`heroVisualKeys`). |
| 2 | Chiffres | `proof-bar` | Crédibilité en une ligne avant la lecture ; chiffres sourcés seulement. |
| 3 | Réponse | `direct-answer` ou `definition-extract` | Réponse de 40 à 60 mots, reprise par les moteurs génératifs (critère 6). |
| 4 | Offre | `deliverables-grid` | Ce que le client reçoit, avant le prix. |
| 4 bis | Sous-services (pilier) ou catalogue (hub `/formations`) | `related-cards-band` ou `course-catalog-table` | Le pilier distribue vers ses sous-services ; hors des blocs comptés par la recette. |
| 5 | Preuve 1 | `case-card-grid`, `case-split` ou `metric-shift` ; `market-cases` à ajouter au bloc | Preuve avant le milieu ; sans cas client du silo, étude de cas du marché sourcée (Q1). |
| 6 | Méthode | `method-timeline` ou `process-steps` | Répond à « comment ça se passe » avant le prix. |
| 7 | Prix | `pricing-cards` | Prix canoniques à source unique (`check-pricing`) ; formation : formats de la source, sur devis (Q28). |
| 8 | Preuve 2 | `logo-wall` ou `media-block` | Seconde preuve d'un autre type que la première (règle de la recette). |
| 9 | Objections | `faq-accordion` | 5 à 7 questions, l'objection principale en premier (critère 19). |
| 10 | Clôture | `footer-cta-band` ou `cta-final` | Même CTA que le hero : `AUDIT` pour les services, `CONTACT` pour les formations et le hub `/formations`. |

Formations : `CONTACT` est tranché par délégation (« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`). D31 de R1 place l'audit de 45 minutes « sur l'accueil et les services », pas sur les formations. Celles-ci sont vendues sur devis (Q28, `25-reponses-simon-2026-12-07.md:34`) : le bouton mène au formulaire de `/contact` avec `offer`. Le hub `/formations` (type hub au registre) suit cet ordre avec le catalogue du rang 4 bis, et non l'ordre 3.14.

### 3.3 Page audit

`/audit-ia-pme` et `/conformite-ia`, toutes deux en considération, CTA `AUDIT` (lien `AUDIT_BOOKING_HREF`).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | Promesse `AUDIT_PROMISE` mot pour mot (`src/data/conversion.ts:22`). Remplace l'organism AuditHero de `/audit-ia-pme` (`src/pages/audit-ia-pme.astro:81`), qui ne porte que des liens : photo et prénom par le champ `founder` (`packages/ds-kernel/src/sections/hero-split-media/schema.ts:41`), les quatre faits (durée, format, prix, public) en `badges`, l'extrait de cartographie (TaskMap) en SVG du moteur B dans `media_src` (critère 12, section 5). |
| 2 | Réponse | `direct-answer` | Ce qu'est l'audit, en 40 à 60 mots. |
| 3 | Cadre (conformité seulement) | `editorial-prose` | Textes applicables, datés et sourcés. |
| 4 | Contenu | `deliverables-grid` | Ce que le visiteur repart avec. |
| 5 | Pour qui | `fit-columns` | Pour qui, pas pour qui : filtre les demandes avant le rendez-vous. |
| 6 | Déroulé | `method-timeline` | Les 45 minutes, étape par étape. |
| 7 | Preuve | `case-card-grid` | Cas clients réels. |
| 8 | Objections | `faq-accordion` | Gratuit, sans engagement, ce qui suit. |
| 9 | Clôture | `footer-cta-band` | `AUDIT` : bouton vers `AUDIT_BOOKING_HREF` (formulaire de `/contact`), sur les deux pages. |

### 3.4 Tarifs et contact

Tarifs et contact : CTA de tête `AUDIT`, CTA principal `CONTACT` (1.1). Tarifs (`src/data/pages/tarifs.json`, aujourd'hui `masthead-bar`, `engagement-ledger`, `pricing-cards`, `case-card-grid`, `faq-accordion`, `footer-cta-band`) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Repère | `masthead-bar` | Fil d'Ariane (Accueil, Tarifs), sans titre : première section de `src/data/pages/tarifs.json`. |
| 2 | Accroche et engagements | `engagement-ledger` | Porte le H1 de la page (`h1_fr` de `src/data/pages/tarifs.json`) et, parce qu'elle a un H1, le CTA d'en-tête `AUDIT` (`src/sections/engagement-ledger/Component.astro:18-37`) ; ce qui est inclus et ce qui ne l'est pas, avant les prix. |
| 3 | Réponse | `direct-answer` | À ajouter juste sous le H1 : combien coûte un projet, en 40 à 60 mots (critère 6). |
| 4 | Prix | `pricing-cards` | Prix canoniques (`check-pricing`). |
| 5 | Coût actuel | `cost-already-paid` | Seulement avec des hypothèses écrites et sourcées ; sinon omis (« rien d'inventé », `26-reponses-simon-2026-12-10.md:15`). |
| 6 | Preuve | `case-card-grid` | Cas clients réels. |
| 7 | Objections | `faq-accordion` | Questions de prix et de paiement. |
| 8 | Clôture | `footer-cta-band` | `CONTACT`. |

Contact (`src/pages/contact.astro:31`, page bespoke rendue par l'organism ContactConversion, `src/components/ui/organisms/conversion/ContactConversion.astro`) : l'ordre réel est gardé, il suit déjà D31 (audit de 45 minutes en premier).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Rendez-vous | organism ContactConversion, bloc #rdv | Audit gratuit de 45 minutes, calendrier `SITE.cal` (`src/components/ui/organisms/conversion/ContactConversion.astro:5`, `:39-58`) : CTA de tête de la page de décision (1.1). |
| 2 | Message (clôture) | organism ContactForm, bloc #message | `CONTACT`. Champs : e-mail professionnel, entreprise (D31, ci-dessous). |

Formulaire : D31 appliquée à la lettre, sans arbitrage contraire. Le formulaire servi (`src/components/ui/organisms/conversion/ContactForm.astro:41`) a trois listes à choix fermés (`subject`, `besoin`, `budget`, `src/components/ui/organisms/conversion/ContactForm.astro:50`, `src/components/ui/organisms/conversion/ContactForm.astro:60`) et rend obligatoires le nom, l'e-mail et le téléphone (`src/components/ui/organisms/conversion/ContactForm.astro:70`, `src/components/ui/organisms/conversion/ContactForm.astro:76`, `src/components/ui/organisms/conversion/ContactForm.astro:82`). D31 fixe deux champs : e-mail professionnel obligatoire, entreprise facultative (« formulaire à 2 champs », `docs/state/R1-decisions.md:41`). Au lot L7c, le bloc #message garde ces deux champs et eux seuls : listes, nom, téléphone, fonction et message sont retirés ; aucune adresse personnelle n'est refusée. Les landings suivent la même règle (3.9).

### 3.5 Secteur

Modèle `sector` (`src/lib/templates/sector.ts:347` et suivantes). Le modèle place déjà le marché et les cas après la méthode ; deux changements : un emplacement de réponse directe, et la bande de confiance avant la clôture (lot L5).

Exception : `/secteurs/agence` (partenariat en marque blanche, noindex voulu, étape décision en 1.2) clôt par `footer-cta-band` avec `CONTACT` au rang 14, à la place de l'audit : le partenaire écrit, il ne réserve pas un audit pour lui-même.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-sector` | H1 = requête du métier (motif M4). |
| 2 | Réponse | `direct-answer` | À ajouter au modèle : la réponse en 40 à 60 mots. |
| 3 | Douleurs | `pain-severity-list` | Les problèmes dans les mots du métier. |
| 4 | Workflows | `feature-zigzag` | Ce que l'IA fait dans ce métier. |
| 5 | Méthode | `method-timeline` | Comment on le met en place. |
| 6 | Marché | `metric-callout-band` | Chiffres de marché datés et sourcés. |
| 7 | Cas | `market-cases` ou `case-card-grid` | Études de cas du marché sourcées tant qu'aucun cas client du métier n'existe (Q1, Q34). |
| 8 | Offre | `pricing-cards` ou `diagnostic-stages` | Une offre, ou le diagnostic du métier. |
| 9 | Outils | `tech-stack-band` | Outils déjà en place chez ces métiers. |
| 10 | Réglementation | `editorial-prose` | Règles propres au métier, sourcées (besoin de section en 3.16). |
| 11 | Objections | `faq-accordion` | Questions réelles du métier. |
| 12 | Maillage | `related-links` | Services cités, cas d'usage, billets du métier. |
| 13 | Confiance | `trust-badges-band` | Déplacée avant la clôture (aujourd'hui après). |
| 14 | Clôture | `footer-cta-band` | `AUDIT`. |

### 3.6 Implantation

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | H1 « agence IA [ville] » (motif M3) ; requête principale « agence ia [ville] », Toulouse comprise : la requête Make y reste secondaire, dans le corps (section 2.3). |
| 2 | Réponse | `direct-answer` | Qui intervient, où, comment, en 40 à 60 mots ; siège à Bordeaux (« Bordeaux, à uniformiser sur tout le site », `docs/seo/journal.md:2984`). Pour Toulouse, Marseille et Lille, la réponse dit que l'intervention se fait à distance depuis Bordeaux, en visio ; un déplacement pour un atelier ou une formation est chiffré dans le devis (déjà écrit dans `src/content/implantations/toulouse.json`, possible selon `lille.json` et `marseille.json`) : D29 de R1 garde ces pages à cette condition, sinon elles sortent du sitemap ; le contrôle A-D35 lit dans cette ligne D29 et la clause de la réponse, et recompte les occurrences des trois JSON. |
| 3 | Offre | `deliverables-grid` | Services disponibles sur place ou à distance. |
| 4 | Preuve | `case-card-grid` ou `market-cases` | Cas de la région s'il existe, sinon cas réel le plus proche du besoin. Toulouse, Lyon et Paris : « études du marché local sourcées, sans faux client local » (Q33, `25-reponses-simon-2026-12-07.md:39`), au lot P2 (contrôle A-D39). |
| 5 | Zone | `editorial-prose` | Zone d'intervention, sans preuve locale inventée (besoin de section en 3.16). |
| 6 | Prix | `pricing-cards` | Prix canoniques. |
| 7 | Objections | `faq-accordion` | Déplacements, visio, délais de réponse non promis. |
| 8 | Maillage | `related-cards-band` | Services. |
| 9 | Clôture | `footer-cta-band` | `AUDIT`. |

### 3.7 Cas client

Modèle `case-study` (`src/lib/templates/case-study.ts:56` et suivantes) ; deux ajouts : réponse directe et service utilisé (lot L6).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Repère | `masthead-bar` | Client, secteur, date. |
| 2 | Accroche | `hero-case-study` | Résultat en titre, sans chiffre non vérifiable. |
| 3 | Réponse | `direct-answer` | À ajouter : ce qui a été fait et obtenu, en 40 à 60 mots. |
| 4 | Provenance | `provenance-chip` | D'où viennent les chiffres. |
| 5 | Auteur | `author-byline` | Signature et date (critère 8). |
| 6 | Contexte | `problem-statement` | La situation de départ. |
| 7 | Problèmes | `problems-grid` | Ce qui bloquait. |
| 8 | Méthode | `method-timeline` | Étapes réelles. |
| 9 | Livrables | `deliverables-grid` | Ce qui a été livré. |
| 10 | Récit | `editorial-prose` | Détails et choix. |
| 11 | Démonstration | `site-showcase` | Captures réelles. |
| 12 | Résultat | `metric-shift` | Avant et après, chiffres vérifiables seulement. |
| 13 | Outils | `tech-stack-band` | Outils utilisés. |
| 14 | Service | `used-service-callout` | À ajouter : la page suivante est le service utilisé. |
| 15 | Objections | `faq-accordion` | Questions sur le projet. |
| 16 | Maillage | `related-cards-band` | Autres cas du même silo. |
| 17 | Clôture | `footer-cta-band` | `AUDIT`. |

### 3.8 Cas d'usage et démonstration

Cas d'usage (hors gabarit aujourd'hui) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | H1 = requête de fonction (« automatisation comptable »). |
| 2 | Réponse | `direct-answer` | 40 à 60 mots. |
| 3 | Problème | `pain-severity-list` | Les douleurs de la fonction. |
| 4 | Solution | `feature-zigzag` | Workflows concrets. |
| 5 | Preuve | `case-card-grid` ou `market-cases` | Avant le milieu. |
| 6 | Méthode | `method-timeline` | Mise en place. |
| 7 | Objections | `faq-accordion` | Questions réelles. |
| 8 | Maillage | `related-links` | Money page du silo, secteurs concernés. |
| 9 | Clôture | `footer-cta-band` | `AUDIT`. |

Démonstration (aucune page indexable) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | Ce que montre la démonstration. |
| 2 | Démonstration | `media-block` | La démonstration elle-même. |
| 3 | Service | `used-service-callout` | Service démontré. |
| 4 | Clôture | `footer-cta-band` | `AUDIT`. |

### 3.9 Landing page

Ordre des 13 emplacements du chap. 16.6, déjà codé dans `LANDING_SLOTS` (`src/lib/templates/landing.ts:62-76`), avec les décisions du 10/12 : cas client après la méthode, aucun délai par palier ni garantie, formulaire sans choix fermés (`26-reponses-simon-2026-12-10.md:14`), emplacement sans preuve omis (`:15`). Les notes de `LANDING_SLOTS` (« Délai, Garantie », « garantie 30 jours », « choix fermés ») et le type de garantie admis à l'emplacement 12 contredisent ces décisions : correction au lot L0.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-landing` | H1 bénéfice, CTA vers le formulaire, sans délai promis. |
| 2 | Logos | `logo-wall` ou `proof-bar` | Clients réels avec accord (Q32). |
| 3 | Douleurs | `pain-points` | Dans les mots du métier. |
| 4 | Coût | `cost-already-paid` | Hypothèses écrites ; omis sans source. |
| 5 | Inverse | `objection-handler` | L'objection n° 1. |
| 6 | Offres | `pricing-cards` | Prix canoniques ; aucun délai par palier ni garantie. |
| 7 | Méthode | `method-timeline` | Étapes ; chacune finit par ce que le client obtient. |
| 8 | Maintenance | `pricing-cards` | Paliers de la source unique des prix. |
| 9 | Cas | `case-card-grid` | Après la méthode (16.6) ; cas aux chiffres vérifiables. |
| 10 | Comparatif | `comparison-table` | Logiciel du marché, agence classique, Waimia. |
| 11 | Objections | `faq-accordion` | Six questions d'objection. |
| 12 | Engagements | `commitments-grid` | Code au client, hébergement sur ses comptes ; sans garantie. |
| 13 | Formulaire (clôture) | `contact-form` | `CONTACT`. Champs : e-mail professionnel, entreprise. Ce sont les deux champs de D31 de R1 (e-mail professionnel obligatoire, entreprise facultative), appliquée aux landings comme à `/contact` (3.4). Aucun choix fermé : « Pas de formulaire à choix fermés pour l'emplacement 13 » (`26-reponses-simon-2026-12-10.md:14`). Le contrôle A-D8 lit la liste des champs. |

En-tête des LP : « en-tête réduit au logo » (`33-refonte-visuelle.md:675`, arbitrage Q5 de 33-) ; un seul bouton, vers l'ancre `#formulaire` du formulaire de clôture (emplacement `formulaire`, rang 13, `src/lib/templates/landing.ts:75`), donc le CTA de tête `CONTACT` de 1.1, sans bouton d'audit ; pied réduit aux liens légaux (DS15 de 33-).

### 3.10 Guide

Recette G7 de `page-recipes.json`, avec le lead magnet comme seul formulaire.

Exception : un guide en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `AUDIT` au rang 12, à la place du `cta-band` ; le lead magnet du rang 6 reste, en second. Pages concernées : `/ressources/guides/choisir-agence-ia-pme`, `/ressources/guides/cout-projet-ia-pme`, `/ressources/guides/accompagnement-ia-pme`.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-essay` | H1 = requête ; CTA de tête `APPEL15` (S94). |
| 2 | Réponse | `direct-answer` | Définition ou réponse en 40 à 60 mots. |
| 3 | En bref | `editorial-callout` | 3 à 5 points, en attendant la variante liste (3.16). |
| 4 | Corps | `editorial-prose` | Paragraphes courts, faits datés et sourcés. |
| 5 | Comparaison | `editorial-table-block` | Seulement quand le sujet compare (critère 7). |
| 6 | Lead magnet | `lead-capture-band` | CTA principal, à mi-page : le lecteur est engagé. |
| 7 | Suite | `editorial-prose` | Mise en œuvre. |
| 8 | Service | `used-service-callout` | Money page du silo. |
| 9 | Objections | `faq-accordion` | Questions réelles (GSC, aperçus IA). |
| 10 | Auteur | `author-byline` | Signature, date de mise à jour (critère 8). |
| 11 | Maillage | `related-links` | Guide pilier et pages sœurs du silo. |
| 12 | Clôture | `cta-band` | `LEAD` : le lead magnet du silo, rappelé en une ligne après la lecture. |

### 3.11 Comparatif

Recette G8, avec un verdict en tête.

Exception : un comparatif en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `AUDIT` au rang 11, à la place du `cta-band` ; le lead magnet du rang 7 reste, en second. Pages concernées : `/ressources/comparatifs/formateur-ia-organisme-freelance-agence`, `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche`, `/ressources/comparatifs/lovable-vs-developpement-sur-mesure`.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-editorial-masthead` ou `hero-essay` | CTA de tête `APPEL15`. |
| 2 | Verdict | `direct-answer` | Lequel choisir, et quand, en 40 à 60 mots. |
| 3 | Choix | `decision-list` | Si votre cas est X, prenez Y. |
| 4 | Tableau | `comparison-table` | Critère par critère, sources datées. |
| 5 | Analyse | `editorial-prose` | Nuances. |
| 6 | Données | `data-table` | Prix et limites, datés. |
| 7 | Lead magnet | `lead-capture-band` | CTA principal. |
| 8 | Service | `used-service-callout` | Money page du silo. |
| 9 | Objections | `faq-accordion` | Questions réelles. |
| 10 | Auteur | `author-byline` | Signature, date. |
| 11 | Clôture | `cta-band` | `LEAD` : le lead magnet du silo, après le verdict lu. |

### 3.12 Billet de blog et actualité

Modèle `essay` (`src/lib/templates/essay.ts:160` et suivantes). Deux changements au lot L3 : un emplacement de réponse directe, et la clôture qui suit l'étape (lead magnet du silo en découverte, audit pour les billets en exception de la section 1.2).

Exception : un billet en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `AUDIT` au rang 7, à la place du `cta-band` ; le lead magnet du silo reste dans le corps, en second. Pages concernées : `/blog/combien-coute-logiciel-metier-sur-mesure`, `/blog/dust-vs-agent-sur-mesure`, `/blog/limova-avis-alternative`, `/blog/applications-internes-build-vs-buy-pme`, `/blog/remplacer-excel-par-une-application`.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-essay` | CTA de tête `APPEL15` (`src/components/templates/EssayTemplate.astro:117`). |
| 2 | Réponse | `direct-answer` | À ajouter au modèle. |
| 3 | Corps | `editorial-prose` | Avec `editorial-table-block` quand le sujet compare. |
| 4 | Lead magnet | `lead-capture-band` ou `cta-final` | CTA principal (`resolveEssayLead`, `src/lib/templates/essay.ts:110`). |
| 5 | Maillage | `related-links` | Grappe du silo. |
| 6 | Objections | `faq-accordion` | Questions réelles. |
| 7 | Clôture | `cta-band` | `LEAD` du silo ; billets en exception (1.2) : `AUDIT`. Actualités Claude : clôture par l'offre « déploiement Claude Team » (D30 de R1), en ligne sur `/services/licences-claude-team-enterprise` avec son prix publié (1.1). |

### 3.13 Outil et diagnostic

Outil (recette G5) ; la section de hero dédiée est un usage fantôme du registre (5.4) : à rebrancher au lot L7a.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-lead-magnet` | Couverture et promesse de la ressource. |
| 2 | Réponse | `direct-answer` | À quoi sert la ressource. |
| 3 | Contenu | `inclusions-list` | Ce que contient le fichier. |
| 4 | Pour qui | `fit-columns` | Pour qui, pas pour qui. |
| 5 | Usage | `editorial-prose` | Comment s'en servir. |
| 6 | Formulaire | `lead-capture-band` | CTA principal. |
| 7 | Suite | `editorial-callout` | La séquence qui suit, annoncée honnêtement. |
| 8 | Objections | `faq-accordion` | Questions réelles. |
| 9 | Clôture | `cta-band` | `LEAD` : renvoi au formulaire du rang 6. |

Diagnostic (`src/content/diagnostics/maturite-ia.json`, ordre actuel gardé) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Réponse | `direct-answer` | Ce que mesure le diagnostic ; le hero d'appel est ajouté par la page. |
| 2 | Outil | `diagnostic-stages` | Le diagnostic lui-même, CTA principal. |
| 3 | Lecture | `feature-zigzag` | Que faire selon le résultat. |
| 4 | Objections | `faq-accordion` | Questions réelles. |
| 5 | Clôture | `footer-cta-band` | `LEAD` : recevoir le résultat détaillé par e-mail (le diagnostic lui-même, aligné sur 1.1) ; `/audit-ia-pme` reste la page suivante, en lien secondaire. |

### 3.14 Hub et pages bespoke

Hub (recette G9 ; les hubs de ressources sont des vues filtrées, `src/pages/ressources/index.astro:2`) :

Exception : un hub en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `AUDIT` au rang 8, à la place du `cta-band` ; le lead magnet du rang 6 reste, en second. Pages concernées : `/services`, `/cas-clients`, `/cas-usages`, `/implantations`. `/formations` suit l'ordre 3.2 (table de correspondance du chapitre 3).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-hub-masthead` | Ce que contient le hub. |
| 2 | Introduction | `editorial-prose` | Un paragraphe. |
| 3 | Sélection | `article-grid` | Six contenus, une phrase chacun. |
| 4 | Sous-thèmes | `editorial-split-grid` | Groupes avec introduction. |
| 5 | Liste | `list-index-section` | Liste complète filtrable. |
| 6 | Lead magnet | `lead-capture-band` | CTA principal. |
| 7 | Maillage | `related-links` | Piliers. |
| 8 | Clôture | `cta-band` | `LEAD` : lead magnet par défaut du hub (section 0). |

Pages bespoke de ressource (`/ressources/templates-n8n`, `/ressources/exemples-landing-pages`) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | H1 = requête. |
| 2 | Réponse | `direct-answer` | 40 à 60 mots. |
| 3 | Ressource | contenu propre de la page | Galerie ou modèles, inchangés. |
| 4 | Lead magnet | `lead-capture-band` | CTA principal. |
| 5 | Service | `used-service-callout` | Money page du silo. |
| 6 | Objections | `faq-accordion` | Questions réelles. |
| 7 | Clôture | `cta-band` | `LEAD` du silo de la page. |

### 3.15 Confiance et hors funnel

Agence (`/agence` est protégée : title et H1 restent) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | Qui, où (siège à Bordeaux, 14/10). |
| 2 | Histoire | `about-story-split` | Pourquoi l'agence existe. |
| 3 | Équipe | `team-bio-grid` | Personnes réelles. |
| 4 | Méthode | `method-timeline` | Comment on travaille. |
| 5 | Preuve | `case-card-grid` | Cas clients. |
| 6 | Clôture | `footer-cta-band` | `AUDIT`. |

Auteur :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-author` | Nom, rôle, entité Waimia (critère 8). |
| 2 | Écrits | `signed-writing-list` | Articles signés. |
| 3 | Publications | `publications-panel` | Interventions. |
| 4 | Clôture | `footer-cta-band` | `APPEL15`. |

Remerciement (`/bienvenue/<slug>`, `/bienvenue/contact`) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Confirmation | `welcome-section` | Ce qui arrive maintenant (ressource envoyée, ou réponse sous 24 h ouvrées). |
| 2 | Preuve | `case-card-grid` | Cas clients, pendant que l'intérêt est là. |
| 3 | Maillage | `related-links` | Guide du silo. |
| 4 | Clôture | `cta-band` | `APPEL15` : parler 15 minutes sans attendre, jamais un second formulaire. |

Légale : `trust-legal-section`, puis `editorial-prose`. Utilitaire et fichier non routé : aucun ordre (hors grille marketing).

### 3.16 Rôles non couverts (tâches DS Studio)

Chaque besoin devient une tâche dédiée : DS Studio, `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue ; tokens figés. Source des besoins : champs `manque` de `src/data/page-recipes.json`.

| Rôle | Type de page | Section existante la plus proche | Tâche |
| --- | --- | --- | --- |
| Sommaire cliquable | guide | `hero-summary-rail` | Nouveau type (le hero à trois entrées n'est pas une table des matières). |
| En bref en 3 à 5 puces | guide, billet | `editorial-callout` | Variante liste de la section existante. |
| Sources datées | guide, billet, comparatif | `editorial-prose` | Variante « sources » (critère 7). |
| Preuve locale | implantation | `editorial-prose` | Nouveau type, rempli seulement avec des preuves réelles. |
| Réglementation du métier | secteur | `editorial-prose` | Variante encadrée. |
| Coût interactif | LP, tarifs | `cost-already-paid` | Variante interactive (chap. 16.10). |
| Aperçu du PDF | outil | `hero-lead-magnet` | Champ d'aperçu de pages. |

### 3.17 Sections jamais utilisées que les ordres posent

Sur les 88 types jamais utilisés sur 225 (`30-registre-excellence.md:55` ; liste au registre 5.4, « about-story-split », `30-registre-excellence.md:801`), les ordres du chapitre 3 (hors 3.16) en posent neuf, comptés par le contrôle T sur tous les types cités de 3.1 à 3.15 ; les autres restent au catalogue sans emploi prévu. `booking-embed` n'y est plus : la page contact garde son organism (section 3.4).

| Section | Type de page | Rôle |
| --- | --- | --- |
| `fit-columns` | page audit, outil | pour qui, pas pour qui |
| `inclusions-list` | outil | contenu de la ressource |
| `about-story-split` | agence | histoire |
| `team-bio-grid` | agence | équipe |
| `course-catalog-table` | hub des formations | catalogue |
| `hero-editorial-masthead` | comparatif | accroche |
| `hero-home` | accueil | accroche |
| `welcome-section` | remerciement | confirmation (« § Contact · Confirmation », réponse sous 24 h ouvrées, `src/content/legal/bienvenue-contact.json`) |
| `trust-legal-section` | légale | contenu légal |

## 4. Maillage

### 4.1 Silos, piliers et pages de service

Source : `SILOS` (`src/data/taxonomies.ts`) et `MONEY_PAGE` (`src/lib/internal-mesh.ts:76`). Contrôlé par `check-silos` (12 silos) et `check-tunnels`.

| Silo | Pilier | Money page | Guide du silo | Lead magnet | Source |
| --- | --- | --- | --- | --- | --- |
| automatisation | `/services/automatisations` | `/services/automatisations` | `/ressources/guides/taches-a-automatiser-pme` | `grille-taches-a-automatiser` | `src/data/taxonomies.ts:28` |
| agents | `/services/agents-ia` | `/services/agents-ia` | `/ressources/guides/agent-ia-definition` | `calculateur-roi-ia` | `src/data/taxonomies.ts:36` |
| claude | `/ressources/guides/claude-ia` | `/services/integration-claude` | `/ressources/guides/claude-ia` | `guide-achat-claude-pme` | `src/data/taxonomies.ts:44` |
| web | `/services/site-web-ia` | `/services/site-web-ia` | `/ressources/guides/cahier-des-charges-site-internet` | `grille-audit-site-internet` | `src/data/taxonomies.ts:53` |
| applications | `/services/applications-internes` | `/services/applications-internes` | `/blog/application-metier-exemples-pme` | `calculateur-roi-ia` | `src/data/taxonomies.ts:61` |
| commercial | `/services/systeme-commercial` | `/services/systeme-commercial` | `/ressources/guides/devis-automatise` | `calculateur-roi-ia` | `src/data/taxonomies.ts:69` |
| acquisition | `/services/systeme-acquisition` | `/services/systeme-acquisition` | `/ressources/guides/audit-geo-pme` | `grille-audit-site-internet` | `src/data/taxonomies.ts:77` |
| donnees | `/services/donnees-reporting` | `/services/donnees-reporting` | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | `calculateur-roi-ia` | `src/data/taxonomies.ts:85` |
| conseil | `/services/consultant-ia-claude` | `/services/consultant-ia-claude` | `/ressources/guides/accompagnement-ia-pme` | `diagnostic-maturite-ia` | `src/data/taxonomies.ts:93` |
| conformite | `/conformite-ia` | `/conformite-ia` | `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | `src/data/taxonomies.ts:101` |
| formation | `/formations` | `/formations` | `/ressources/guides/financement-formation-ia-opco` | `diagnostic-maturite-ia` | `src/data/taxonomies.ts:109` |
| studio | `/agence` | `/agence` | aucun | `diagnostic-maturite-ia` | `src/data/taxonomies.ts:117` |

### 4.2 Règles de liens par type

Entrants : sources contextuelles (liens dans le texte, hors menu et pied de page), 3 au moins (`MIN_INBOUND`, `src/lib/internal-mesh.ts:43`), 6 pour les pages renforcées (`REINFORCED_INBOUND`, `:50`) ; liste `REINFORCED_PAGES` (`:51`), 13 pages. Sortants : le guide, l'article, le comparatif et le diagnostic lient la money page de leur silo (`LINKS_TO_MONEY_PAGE`, `:80`).

| Type | Sources entrantes attendues | Liens sortants obligatoires |
| --- | --- | --- |
| service pilier | guides et billets du silo, cas clients, accueil | sous-services, cas client, `/tarifs`, guide du silo |
| sous-service, service autonome, formation | pilier parent, guide du silo, cas client | pilier parent ou guide du silo, cas client, `/tarifs` |
| secteur | cas d'usage de la fonction, billets du métier, services cités | services cités, cas d'usage, `/audit-ia-pme` |
| implantation | `/agence`, `/implantations/bordeaux` (siège), cas client de la région | services, `/contact` |
| cas client | service utilisé, secteur, cas d'usage | service utilisé, `/tarifs` |
| cas d'usage | services du silo, secteurs | money page du silo, cas client |
| guide, comparatif, billet, actualité, diagnostic | pages du même silo, guide pilier | money page du silo, guide du silo, lead magnet du silo |
| outil | guides et billets du silo (bande de lead magnet) | money page du silo |
| hub | piliers de silo | contenus listés |
| LP | aucune exigée (noindex, hors garde) | formulaire seulement |
| tarifs, contact, page audit | CTA de tout le site | `/cgv` (tarifs), `/contact` |
| agence, auteur | articles signés, pages de confiance | `/audit-ia-pme` ou appel de 15 minutes |
| légale | tarifs, contact, formulaires | aucun |

### 4.3 Pages sous le seuil (47)

Référence de la garde : `scripts/data/entrants-contextuels-reference.json` (seuil 3). Cible de sortie : 0 page (« Pages sous 3 sources de liens entrants », `29-goal-excellence-pages.md:96`). Chaque page reçoit trois sources nommées, toutes indexables au registre (contrôle M), ce qui la porte à trois sources au moins même si aucune des sources d'aujourd'hui ne restait : pilier et page de service du silo, puis une page sœur du même sujet ; hubs, pages légales et institutionnelles reçoivent des pages qui les citent déjà dans leur texte. Les implantations reçoivent `/agence`, `/agence/methode` et `/implantations/bordeaux` (siège). Chaque lien est contextuel (une phrase qui le justifie), jamais une liste ajoutée en pied de section. Lot L8.

| Page | Sources aujourd'hui | Silo | Sources à ajouter |
| --- | --- | --- | --- |
| `/` | 1 | - | `/agence`, `/audit-ia-pme`, `/cas-clients` |
| `/actualites` | 1 | - | `/blog`, `/ressources/guides/claude-ia`, `/ressources/outils/calendrier-sorties-claude` |
| `/agence` | 0 | - | `/equipe/simon-beros`, `/agence/methode`, `/manifesto` |
| `/blog` | 1 | - | `/ressources`, `/agence`, `/equipe/simon-beros` |
| `/blog/agent-de-code-ci-github-actions` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/guides/claude-code-entreprise` |
| `/blog/agent-ia-gratuit` | 2 | agents | `/services/agents-ia`, `/ressources/guides/agent-ia-definition`, `/blog/agent-ia-entreprise-exemples` |
| `/blog/analyser-avis-clients-ia-rgpd` | 2 | conformite | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia`, `/ressources/guides/rgpd-agents-ia-checklist` |
| `/blog/automatiser-veille-claude-n8n` | 2 | automatisation | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme`, `/blog/veille-reglementaire-automatisee-pme` |
| `/blog/cepd-interet-legitime-ia-lignes-directrices` | 2 | conformite | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia`, `/ressources/guides/rgpd-agents-ia-checklist` |
| `/blog/claude-artefacts-applications-bureau` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/guides/claude-desktop` |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | 2 | conformite | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia`, `/ressources/guides/claude-rgpd-pme` |
| `/blog/dust-vs-agent-sur-mesure` | 2 | agents | `/services/agents-ia`, `/ressources/guides/agent-ia-definition`, `/blog/agent-ia-vs-automatisation-classique-2026` |
| `/blog/expertise-cse-projet-ia` | 2 | conformite | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia`, `/blog/ia-entretiens-annuels-cse-rgpd` |
| `/blog/ia-pour-powerpoint-entreprise` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/guides/claude-fonctionnalites-pme` |
| `/blog/ia-zendesk-intercom-vs-assistant` | 2 | agents | `/services/agents-ia`, `/ressources/guides/agent-ia-definition`, `/ressources/guides/agent-sav-architecture` |
| `/blog/limova-avis-alternative` | 2 | agents | `/services/agents-ia`, `/ressources/guides/agent-ia-definition`, `/blog/dust-vs-agent-sur-mesure` |
| `/blog/make-gestion-erreurs-ia` | 2 | automatisation | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme`, `/blog/workflow-erreur-n8n-ia` |
| `/blog/meilleure-ia-pour-coder` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/comparatifs/claude-code-vs-cursor` |
| `/blog/plugin-make-claude` | 2 | automatisation | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme`, `/ressources/guides/tutoriel-make-tri-emails-claude` |
| `/cas-clients/sprinkable-airess` | 2 | web | `/services/site-web-ia`, `/ressources/guides/cahier-des-charges-site-internet`, `/blog/refonte-site-seo-sans-perdre-trafic` |
| `/cas-usages` | 1 | - | `/services`, `/cas-clients`, `/services/automatisations` |
| `/cas-usages/standardiser-processus` | 2 | automatisation | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme`, `/ressources/guides/roi-automatisation` |
| `/cgv` | 0 | - | `/tarifs`, `/contact`, `/mentions-legales` |
| `/implantations/dijon` | 0 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/lille` | 0 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/marseille` | 0 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/nantes` | 0 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/paris` | 1 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/strasbourg` | 0 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/toulouse` | 0 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/manifesto` | 1 | - | `/agence`, `/agence/methode`, `/equipe/simon-beros` |
| `/mentions-legales` | 1 | - | `/politique-confidentialite`, `/contact`, `/sources-methodologie` |
| `/ressources` | 2 | - | `/`, `/agence`, `/manifesto` |
| `/ressources/comparatifs` | 0 | - | `/ressources`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/claude-ia` |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | 2 | formation | `/formations`, `/ressources/guides/financement-formation-ia-opco`, `/blog/formation-ia-cpf-qualiopi` |
| `/ressources/comparatifs/meilleurs-crm-pme` | 2 | commercial | `/services/systeme-commercial`, `/ressources/guides/devis-automatise`, `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` |
| `/ressources/guides` | 0 | - | `/ressources`, `/ressources/guides/claude-ia`, `/ressources/guides/agent-ia-definition` |
| `/ressources/guides/claude-desktop` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/blog/claude-cowork-windows` |
| `/ressources/guides/claude-en-panne` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/guides/claude-pme` |
| `/ressources/guides/nod-n8n` | 2 | automatisation | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme`, `/ressources/guides/installer-n8n` |
| `/ressources/outils` | 1 | - | `/ressources`, `/audit-ia-pme`, `/ressources/outils/charte-ia-entreprise` |
| `/ressources/outils/calendrier-sorties-claude` | 2 | - | `/ressources/guides/claude-ia`, `/actualites`, `/ressources/guides/claude-fonctionnalites-pme` |
| `/ressources/outils/prix-llm-pme` | 2 | - | `/ressources/guides/claude-fonctionnalites-pme`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/chatgpt-business` |
| `/services` | 2 | - | `/`, `/tarifs`, `/audit-ia-pme` |
| `/services/landing-page-google-ads` | 2 | acquisition | `/services/systeme-acquisition`, `/services/site-web-ia`, `/blog/audit-site-internet-pme` |
| `/services/maintenance-growth` | 1 | acquisition | `/tarifs`, `/services/site-web-ia`, `/services/systeme-acquisition` |
| `/technologies` | 1 | - | `/services/automatisations`, `/services/agents-ia`, `/services/integration-claude` |
## 5. Grille du juge : instruments et falsifications

Un critère est prouvé quand une mutation connue fait rougir son instrument. Simon ajoute le 11/12 au soir trois critères (« Trois critères s'ajoutent à la grille », `29-goal-excellence-pages.md:113`), numérotés ici 21 à 23, à la suite. Axe Design : les critères 10 à 13 et 21 sont un plancher ; la note de l'axe vient d'un juge de style, agent `designer` distinct du juge (« Deux étages pour l'axe Design », `29-goal-excellence-pages.md:122`), dont la procédure relève de `33-refonte-visuelle.md`. « jouée » : mutation exécutée, sortie ci-dessous ou en annexe B. « non jouée » : mutation écrite, pas encore exécutée ; elle l'est au lot L0 sur un build servi. « relecture » : instrument humain, étalonné au lot L0 sur une page piégée de neuf pièges que le juge doit tous relever : une réponse directe absente (critère 6), une objection absente (19), un fait daté sans source (critère 7), une question de FAQ inventée (9), un texte à contraste insuffisant (13), un chiffre inventé (15), un champ `_en` divergent (16), une page commerciale sans preuve (18), un lien Cal payant (19). Tant que l'étalonnage n'est pas joué, ces critères sont non prouvés.

| N° | Axe | Critère | Instrument | Mutation qui doit le faire rougir | Falsification |
| --- | --- | --- | --- | --- | --- |
| 1 | SEO | Requête cible unique, dans un title de 60 caractères au plus (« Une requête cible par page », `29-goal-excellence-pages.md:24`), le H1 et les 100 premiers mots | contrôles Q1 à Q8, P6, V et W (annexe B) sur ce fichier ; sur le site : `scripts/check-requete-page.mjs`, à écrire au lot L0 | requête doublée, cible redirigée, collision ; requête retirée du H1 ; title de 61 caractères | Q, P6, V, W : jouées (F5 à F11, F19 à F24) ; `check-requete-page.mjs` : non jouée (n'existe pas encore). Écart déclaré : `s90-measure.py` lit la colonne `final` de S45 (`tasks/goal-seo-scratch-0712/s90-measure.py`, hors suivi git, dans le dossier principal du dépôt), pas la table 2.2 ; sur 302 lignes de S45 avec une requête finale, 135 diffèrent de la requête principale de 1.3, dont 2 interdites par A-D15 (« agence no code marseille », « agence airtable bordeaux ») : mesure dans le bloc ci-dessous. Son verdict ne vaut donc pas pour le critère 1 tant que L0 n'a pas livré l'instrument qui lit 2.2 |
| 2 | SEO | Description ≤ 160, canonical, sitemap | `check-head`, `check-seo`, `check-sitemap` | description de 161 caractères | jouée sur une copie du `dist/client` du build de `main` e806be08 (worktree `audit-visuel` ; ce n'est pas un build de la branche), clonée par `cp -c -R` dans un dossier temporaire avec les scripts et leurs imports ; l'original n'est pas touché (empreinte du fichier muté identique avant et après) ; recette, commandes et sorties dans le bloc des instruments ci-dessous : `node scripts/check-head.mjs` rend le code 0 sur 339 pages, puis le code 1 quand la description de `/ressources/guides/ia-image-entreprise` passe à 161 caractères (« 161 caractères (max 160) »), puis 0 une fois la page restaurée |
| 3 | SEO | JSON-LD valide, sans doublon | `check-jsonld`, compte de `"@type"` | second FAQPage | jouée sur une copie du `dist/client` du build de `main` e806be08 (worktree `audit-visuel` ; ce n'est pas un build de la branche), clonée par `cp -c -R` dans un dossier temporaire avec les scripts et leurs imports ; l'original n'est pas touché (empreinte du fichier muté identique avant et après) ; recette, commandes et sorties dans le bloc des instruments ci-dessous : `node scripts/check-jsonld.mjs` rend le code 0 sur 339 pages, puis le code 1 quand le bloc FAQPage de `/ressources/guides/ia-image-entreprise` est doublé (« 2 blocs FAQPage sur la page (1 attendu) »), puis 0 une fois la page restaurée |
| 4 | SEO | « Chaque recommandation Ahrefs et Semrush qui vise la page (pack Drive, `docs/seo/semrush/`) est appliquée, ou écartée avec sa raison sourcée » (`29-goal-excellence-pages.md:27`) | contrôles R et X (annexe B), registre 31- : chaque recommandation « à faire » a sa ligne en 6.3, au statut lot ou « écartée », et une ligne « écartée » porte une raison non vide avec une source (Qn présente dans 25-, Dn de R1, `fichier:ligne` ou `NN-:ligne`) ; la justesse de la raison est vérifiée à la main (table des promesses) | recommandation retirée du rattachement ; raison vidée sur une ligne écartée ; question inexistante en raison ; ligne « bloquée » | jouées (F16, F88, F102, F103) |
| 5 | SEO | 3 sources entrantes, sortants vers pilier et service | `check-entrants-contextuels`, `check-tunnels`, `check-silos` ; contrôle M (annexe B) sur la table 4.3 | page à 2 sources ; source retirée de 4.3 | jouée sur `juger` (sortie ci-dessous) et M (F27) ; `check-silos` lancé ; `check-tunnels` non jouée |
| 6 | GEO | Réponse directe de 40 à 60 mots | `check-page-rhythm` (`directAnswerWords`) pour les pages de la recette ; relecture ailleurs (piège de l'étalonnage) | réponse ramenée à 5 mots ; réponse directe absente | jouées sur `assessPage` (sortie ci-dessous : « réponse directe de 5 mots » et « bloc « reponse-directe » absent ») |
| 7 | GEO | Faits datés et sourcés, tableau quand on compare | relecture ; variante « sources » à créer (section 3.16, lot L9c) | fait daté sans source | relecture, non prouvé (étalonnage L0) ; instrument outillé après L9c |
| 8 | GEO | Auteur, date, entité | HTML servi, JSON-LD (`check-jsonld`) | auteur retiré | jouée sur la même copie du `dist/client` de `main` e806be08 que les lignes 2 et 3 (recette et sorties dans le bloc des instruments ci-dessous) : `node scripts/check-jsonld.mjs` rend le code 1 quand `author` est retiré de l'Article de `/ressources/guides/ia-image-entreprise` (« propriété « author » manquante »), puis 0 une fois la page restaurée ; la date et l'entité restent en relecture |
| 9 | GEO | FAQ de questions réelles | relevé GSC, aperçus IA, `geo-tracking.csv` | question inventée | relecture, non prouvé (étalonnage L0) |
| 10 | Design | GF-1 à 1440 et 390×844 | captures, styles calculés | élément à `opacity: 0`, débordement | non jouée (pas de navigateur dans ce lot) |
| 11 | Design | CTA du hero au-dessus de la ligne de flottaison | `getBoundingClientRect` à 390×844 | hero allongé | non jouée |
| 12 | Design | Sections du catalogue, rythme, illustration propre. Exemptions, réservées aux organisms qui portent un comportement : organism ContactConversion (calendrier de réservation `SITE.cal` de `/contact`), organism ContactForm (formulaire de `/contact`). Tout autre organism des tables du chapitre 3 passe au catalogue : Hero et BookSession de l'accueil (3.1), AuditHero de la page audit (3.3) ; contrôle O | `check-page-rhythm`, `check-hero-illustrations`, `check:section-modules` | FAQ retirée | jouée sur `assessPage` (sortie ci-dessous) ; autres non jouées |
| 13 | Design | Contraste AA, cibles tactiles, clavier | skill `design:accessibility-review` | texte à contraste insuffisant | relecture, non prouvé (étalonnage L0) |
| 14 | Contenu | Directive 04, typographie | `check-ai-tells`, `check-no-emdash` ; contrôle E (annexe B) | tic d'écriture ; tiret cadratin | `scanText` jouée ; E jouée (F14) ; `check-no-emdash` lancé |
| 15 | Contenu | Aucun fait inventé | relecture contre les sources | chiffre inventé | relecture, non prouvé (étalonnage L0) |
| 16 | Contenu | Champs `_en` cohérents | relecture | `_en` divergent | relecture, non prouvé (étalonnage L0) |
| 17 | Marketing | CTA principal accordé à l'étape | carte (section 1), contrôles P1 à P5 ; contrôle du CTA sur `dist/` au lot L0 | CTA `AUDIT` sur une page de découverte ; étape hors des cinq | P : jouée (F1 à F4, F98) ; sur `dist/` : non jouée |
| 18 | Marketing | Preuve sur toute page commerciale | `src/content/cases/`, pages secteurs | page commerciale sans preuve | relecture, non prouvé (étalonnage L0) |
| 19 | Marketing | Objection, prix canoniques, aucun Cal payant | objection : bloc `faq-accordion` présent (`assessPage` sur les pages de la recette) et objection principale en premier (relecture, piège de l'étalonnage) ; prix : `check-pricing`, contrôle A-D11 (montants écrits `N €`, liste dérivée de `src/data/pricing.ts`) ; Cal : recherche `cal.com`, contrôle A-D10 | objection absente (FAQ retirée) ; prix modifié ; lien payant | objection : jouée sur `assessPage` (« bloc « faq » absent ») ; A-D11 jouée (F18) ; `check-pricing` lancé, mutation non jouée |
| 20 | Marketing | Le formulaire ou le lead magnet aboutit | e2e sur le build servi, faux Resend | route d'API cassée | non jouée |
| 21 | Design | « La page atteint la cible de la fiche de son type » dans `33-refonte-visuelle.md` (`29-goal-excellence-pages.md:37`) | captures du build servi à 1440 et 390×844, fiche du type dans 33-, `verifie.mjs` de 33- ; juge de style | photo absente sous le CTA d'une page dont la fiche la demande | jouée par 33-, pas par ce document : « photo de Simon à 8821 px du CTA », exit 1 sur l'accueil (`33-refonte-visuelle.md:1282`) ; le reste de la fiche : relecture sur captures |
| 22 | SEO | « Aucune autre page du site ne reçoit d'impressions GSC sur la requête cible de la page » (`29-goal-excellence-pages.md:45`) | contrôle K (annexe B) : liste de 2.7 recalculée sur la base W50 ; sur le site, après chaque fusion : script (7) de L0 sur l'export de la semaine | page cannibalisée retirée de 2.7 | K jouée (F92) ; script : non jouée (n'existe pas encore) |
| 23 | SEO | « Title et description écrits pour le clic » (`29-goal-excellence-pages.md:46`) | contrôle Z (annexe B) : tranches, médianes et liste nominative de 2.8 recalculées sur la base W50 (règle de repli tant que la médiane vaut 0) ; sur le site, après chaque fusion : script (7) de L0 ; registre | page désignée retirée de 2.8 ; impressions modifiées ; compte d'une tranche modifié | Z jouée (F93, F96, F97) ; script : non jouée (n'existe pas encore) |

Sorties des instruments du dépôt (lecture seule, 11/12/2026), commandes imprimées en entier. Ces sorties sont figées : la commande `has()` lit `s90-measure.py`, hors suivi git, dans le dossier principal du dépôt ; elle ne se rejoue pas sur un clone, et l'annexe B n'en dépend pas.

<!-- instruments:debut -->
```text
$ node scripts/check-silos.mjs
check-silos · OK · 12 silos = 12 thèmes du maillage · 325 contenus vérifiés.
(code de sortie 0)
$ node scripts/check-pricing.mjs
✓ check-pricing : taux horaire 99 € HT, 2 formats de formation (10 h / 2000 €, 20 h / 4000 €) et prix d'entrée commercial 790 € HT à source unique (src/ , dist/ absent).
(code de sortie 0)
$ node scripts/check-no-emdash.mjs
✅ PASS : 0 em-dash (U+2014) dans le contenu user-facing
(code de sortie 0)
$ node scripts/check-ai-tells.mjs
check-ai-tells : OK, 3 occurrences connues (référence 3).
(code de sortie 0)
$ node --input-type=module -e "
import { readFileSync } from 'node:fs';
const { juger } = await import('./scripts/check-entrants-contextuels.mjs');
const deux = new Map([['/a', new Set(['/x', '/y'])]]), trois = new Map([['/a', new Set(['/x', '/y', '/z'])]]);
console.log('juger, 2 sources :', JSON.stringify(juger(deux, {}).map(e => [e.page, e.n])), '| 3 sources :', juger(trois, {}).length, 'échec');
const { assessPage } = await import('./scripts/check-page-rhythm.mjs');
const recipe = JSON.parse(readFileSync('src/data/page-recipes.json', 'utf8')).recipes.find(r => r.archetype === 'service-g1');
const page = JSON.parse(readFileSync('src/content/services/automatisation-make.json', 'utf8'));
console.log('assessPage, automatisation-make telle quelle :', assessPage(page, recipe).problems.length, 'problème');
const sansFaq = { ...page, sections: page.sections.filter(s => s.type !== 'faq-accordion') };
console.log('assessPage, FAQ retirée :', JSON.stringify(assessPage(sansFaq, recipe).problems));
const courte = { ...page, sections: page.sections.map(s => ['direct-answer','definition-extract'].includes(s.type) ? { ...s, answer_fr: 'Make relie vos outils simplement.', statement_fr: 'Make relie vos outils simplement.' } : s) };
console.log('assessPage, réponse directe de 5 mots :', JSON.stringify(assessPage(courte, recipe).problems));
const sansReponse = { ...page, sections: page.sections.filter(s => !['direct-answer','definition-extract'].includes(s.type)) };
console.log('assessPage, réponse directe retirée :', JSON.stringify(assessPage(sansReponse, recipe).problems));
const { scanText } = await import('./scripts/check-ai-tells.mjs');
console.log('scanText, phrase piégée :', JSON.stringify(scanText('En résumé, ce guide est un véritable levier.')), '| phrase neutre :', JSON.stringify(scanText('Le guide liste les étapes.')));
"
juger, 2 sources : [["/a",2]] | 3 sources : 0 échec
assessPage, automatisation-make telle quelle : 0 problème
assessPage, FAQ retirée : ["812 mots (attendu 1200 à 1800)","bloc « faq » absent (faq-accordion)"]
assessPage, réponse directe de 5 mots : ["1183 mots (attendu 1200 à 1800)","réponse directe de 5 mots (attendu 40 à 60)"]
assessPage, réponse directe retirée : ["1165 mots (attendu 1200 à 1800)","bloc « reponse-directe » absent (direct-answer, definition-extract)"]
check-ai-tells : OK, 3 occurrences connues (référence 3).
scanText, phrase piégée : {"tic-ia":1} | phrase neutre : {}
(code de sortie 0)
$ python3 -c "
src = open('/Users/simonberos/waimia-web/tasks/goal-seo-scratch-0712/s90-measure.py').read()
head = src.split('out = []')[0].replace('S45, DIST = sys.argv[1], sys.argv[2]', '')
ns = {}; exec(head, ns)
print('has(agence n8n, H1 avec) :', ns['has']('agence n8n', '<h1>Agence n8n pour PME</h1>'))
print('has(agence n8n, H1 sans)  :', ns['has']('agence n8n', '<h1>Automatisation pour PME</h1>'))
"
has(agence n8n, H1 avec) : True
has(agence n8n, H1 sans)  : False
(code de sortie 0)
$ python3 -c "
import csv, re
D = open('docs/state/32-strategie.md', encoding='utf-8').read()
P = {}
for l in D[D.index('\n### 1.3 '):D.index('\n## 2. ')].splitlines():
    if l.startswith('| \x60'):
        c = [x.strip() for x in l.strip().strip('|').split('|')]
        P[c[0].strip('\x60')] = c[5].strip('« »')
rows = list(csv.DictReader(open('docs/seo/table-requetes-par-page.csv', encoding='utf-8')))
u = lambda x: ('/' + x.strip('/')) if x.strip('/') else '/'
f = [r for r in rows if r['final']]
ecart = [r for r in f if P.get(u(r['url'])) != r['final']]
nc = [(r['url'], r['final']) for r in f if re.search(r'no.?code|airtable', r['final'], re.I)]
print(len(f), 'lignes S45 avec final ;', len(ecart), 'dont final différent de la requête principale de 1.3 ;', len(nc), 'finales no code ou Airtable :', nc)
"
302 lignes S45 avec final ; 135 dont final différent de la requête principale de 1.3 ; 2 finales no code ou Airtable : [('/implantations/marseille', 'agence no code marseille'), ('/implantations/bordeaux', 'agence airtable bordeaux')]
(code de sortie 0)
$ # Lignes 2, 3 et 8 de la section 5 : copie du dist/client du build de main e806be08 (worktree audit-visuel), jamais l'original
$ AV=/Users/simonberos/waimia-web/.worktrees/audit-visuel; R=<dossier temporaire>; F=ressources/guides/ia-image-entreprise/index.html
$ mkdir -p $R/scripts/lib $R/src/lib/seo $R/src/data $R/dist
$ cp $AV/scripts/check-head.mjs $AV/scripts/check-jsonld.mjs $R/scripts/; cp $AV/scripts/lib/dist-scan.mjs $R/scripts/lib/; cp $AV/src/lib/seo/internal-tools.mjs $R/src/lib/seo/; cp -R $AV/src/data/lead-magnets $R/src/data/; cp -c -R $AV/dist/client $R/dist/client
$ shasum $AV/dist/client/$F
28a531aaac9f35090b8c96044ad4dacfd71f04d6  (avant)
$ cd $R && node scripts/check-head.mjs
✓  339 pages : title, description, h1 et canonical présents et cohérents : exit 0
(code de sortie 0)
$ node scripts/check-jsonld.mjs
✓  JSON-LD valide sur 339 pages : exit 0
(code de sortie 0)
$ # mutation 2 : contenu de <meta name="description"> de $F complété à 161 caractères (copie seulement)
$ node scripts/check-head.mjs
  ✗ /ressources/guides/ia-image-entreprise : 161 caractères (max 160)
✗  1 erreur(s) : exit 1
(code de sortie 1)
$ # mutation 3 : le bloc <script type="application/ld+json"> FAQPage de $F écrit deux fois (page d'origine remise avant)
$ node scripts/check-jsonld.mjs
  ✗ /ressources/guides/ia-image-entreprise : 2 blocs FAQPage sur la page (1 attendu)
✗  1 erreur(s) JSON-LD sur 1 page(s) : exit 1
(code de sortie 1)
$ # mutation 8 : clé author retirée de l'Article JSON-LD de $F (page d'origine remise avant)
$ node scripts/check-jsonld.mjs
  ✗ /ressources/guides/ia-image-entreprise : Article (Article) : propriété « author » manquante
  ✗ /ressources/guides/ia-image-entreprise : Article : auteur Person relié (name + url + @id) manquant
✗  2 erreur(s) JSON-LD sur 1 page(s) : exit 1
(code de sortie 1)
$ # page d'origine remise : node scripts/check-head.mjs puis node scripts/check-jsonld.mjs
(code de sortie 0, puis 0)
$ shasum $AV/dist/client/$F
28a531aaac9f35090b8c96044ad4dacfd71f04d6  (après, identique)
```
<!-- instruments:fin -->

## 6. Plan de lots

### 6.1 Principes

Modèles d'abord, puis pages par valeur (« Modèles canoniques », « Pages une à une, par valeur », `29-goal-excellence-pages.md:76-77`). Une branche et une PR par lot, trois workers au plus, un build à la fois. Chaque lot finit par le juge sur le build servi ; un lot ne commence que si ses entrées existent. Les lots de pages appliquent la table 2.2 page par page ; une page protégée garde title, H1 et requête. Chaque lot finit par sa consignation : une ligne par élément (10/10, bloqué ou écarté) dans `docs/state/30-registre-excellence.md` et dans le registre R3 du Drive (« consigné dans `docs/state/30-registre-excellence.md` et dans le registre R3 », `29-goal-excellence-pages.md:11`). Trois PR ouvertes attendent la relecture de Simon et ne sont pas fusionnées par nous : #330 (relance J+3), #339 (avis d'outils J6, `entrants-contextuels-reference.json`, `src/lib/internal-mesh.ts`, `agent-ia-gratuit`, `n8n-vs-make`, et trois billets nouveaux : `dust-avis-prix`, `make-avis-prix`, `microsoft-365-copilot-avis-prix`), #344 (estimateur, `pricing.ts`, `developpement-sur-mesure.json`, et des fichiers que réécrit `gen:section-aggregate` : `section-*.generated.ts`, `sections.generated.ts`, `section-order.json`). Tout lot qui lance `gen:section-aggregate` dépend donc de #344 : L9a à L9g ici, V1 et V2 de `33-refonte-visuelle.md` (report dans 33-). Un lot qui touche leurs fichiers attend leur fusion, ou se rebase dessus avant de commencer (colonne « Dépend de »).

Règle des lots de page : « un lot de page est à 10/10 quand son lot L et son lot V sont fusionnés et jugés ensemble ». V0 (instruments) et V1 (règles globales et heroes) de `docs/state/33-refonte-visuelle.md` sont prérequis de L2 à L7e. Chaque lot L de page sort sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; les critères 10 à 13 et 21 se jugent avec son lot V, qui ne dépend d'aucun lot L : aucun cycle (dépendances des lots V lues à la main dans la section 4 de 33- ; le contrôle CY ne cherche pas de cycle). Chaque fusion d'un lot de pages ouvre un relevé GSC à J+28 contre la base W50 : impressions, clics et position de chaque page touchée, cannibalisation (2.7) et CTR par tranche (2.8) ; une page qui recule sur sa requête cible repart dans la boucle (« Les résultats sont notés aussi », `29-goal-excellence-pages.md:114`). Les lots P dépendent des lots V de leurs modèles. Paires (colonne « Jugé avec » de la section 4 de 33-, en révision ; cette table fait foi pour 32-) :

| Lot L | Lot V jugé avec |
| --- | --- |
| L2 | V4 |
| L3 | V5 |
| L4 | V5 |
| L5 | V6 |
| L6 | V7 |
| L7a | V8 |
| L7b | V9 |
| L7c | V9 |
| L7d | V10 |
| L7e | V11 |

Gel de l'essai D28 de V3 : aucun lot qui touche `/services/automatisation-make` ne fusionne « pendant ces 56 jours » (`33-refonte-visuelle.md:638`). Il vise L2, dont c'est le témoin, P1, qui réécrit les pages de service, et tout lot commun (L8, L9a à L9g, L10) dont le diff change le rendu de cette page, vérifié à la main sur le diff avant fusion. P1 dépend de L2 : il attend donc lui aussi la fin de la fenêtre, ce qui retarde les pages qui convertissent d'au moins la durée de l'essai.

Revue à J+30 de R2 (tâche I3) : non reprise ici. Elle est inscrite au bilan mensuel de la routine, où elle « se fera au bilan qui suit chaque palier » (`24-tri-R2.tsv:70`) ; les relevés J+28 ci-dessus l'alimentent sans la doubler.

### 6.2 Lots

| Lot | Dépend de | Contenu | Pages | Fichiers | Critères visés | Preuve de sortie |
| --- | --- | --- | --- | --- | --- | --- |
| L0 | - | Instruments et recettes. (1) `scripts/check-requete-page.mjs` : lit la table 2.2 de ce fichier (puis `keywords.json` après L1) et vérifie, page par page sur `dist/client`, title de 60 caractères au plus, requête dans le title, le H1 et les 100 premiers mots (normalisation et pluriels de `has()` de s90) ; falsification sur une copie de `dist/` : H1 privé de la requête, title de 61 caractères. (2) `s90-measure.py` versionné dans `scripts/` (aujourd'hui sous `tasks/`, ignoré par git, `.gitignore:67`), relu sur 2.2 au lieu de la colonne `final` de S45 ; d'ici là, l'écart de la section 5 est déclaré. (3) Contrôle du CTA principal sur `dist/` d'après 1.3. (4) Notes de `LANDING_SLOTS` et G3 conformes aux décisions. (5) `market-cases` au bloc preuve n° 1 de `service-g1`. (6) Falsifications non jouées ; étalonnage du juge sur une page piégée. (7) `scripts/gsc-cannibalisation-ctr.mjs` : relit l'export GSC de la semaine (`byPageQuery`, `byPage`) et rend la liste de 2.7 (cannibalisation) et celle de 2.8 (CTR sous la médiane par tranche ou, tant qu'une médiane vaut 0, pages des tranches 1 à 10 avec au moins 50 impressions et aucun clic, hors pages protégées), pour les relevés à J+28 ; falsification sur une copie de l'export | aucune page publiée | `scripts/`, `src/data/page-recipes.json` (G3), `src/lib/templates/landing.ts` (`LANDING_SLOTS`) | 1, 2, 3, 7, 8, 9, 10, 11, 13, 15, 16, 17, 18, 20 | chaque instrument rougit sur sa mutation ; le juge relève les neuf pièges |
| L1 | L0 | Requêtes : `keywords.json` et la carte thématique alignés sur la table 2.2, en PR dédiée (6/12) | toutes (données) | `docs/seo/keywords.json`, `docs/seo/carte-thematique-waimia.csv` | 1, 4 | annexe B rejouée sur le fichier mis à jour ; `check-requete-page.mjs` lit `keywords.json` |
| L2 | L0, V0, V1, #344 (fusion ou rebase avant de commencer) ; fin de la fenêtre de l'essai D28 de V3 sur le témoin `/services/automatisation-make`, 28 jours avant sa mise en ligne et 28 après, « aucun autre lot qui touche la page » ne fusionne « pendant ces 56 jours » (`33-refonte-visuelle.md:638`) ; L2 fusionne donc après la clôture de cette fenêtre | Modèle service (G1 étendu à toutes les pages de service et de formation) | témoin `/services/automatisation-make` | `src/data/page-recipes.json`, `src/content/services/`, `src/content/formations/` | 1 à 9, 14 à 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V4 sur le témoin ; `check-page-rhythm` vert sur la liste étendue |
| L3 | L0, V0, V1, L9b, L9c, #339 (fusion ou rebase avant de commencer) | Modèle essay : emplacement de réponse directe, clôture selon l'étape ; actualités Claude : clôture par l'offre en ligne `/services/licences-claude-team-enterprise` (D30) | témoin `/blog/agent-ia-gratuit` | `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V5 sur le témoin |
| L4 | L0, V0, V1, L9a, L9b, L9c, #339 (fusion ou rebase avant de commencer) | Modèles guide et comparatif, avec la clôture des exceptions (3.10, 3.11) ; section « agent ia gratuit » du guide de définition, avec lien vers le billet | témoins `/ressources/guides/agent-ia-definition`, `/ressources/comparatifs/n8n-vs-make` | `src/pages/ressources/guides/[...slug].astro`, `src/pages/ressources/comparatifs/[...slug].astro`, JSON des témoins | 1, 5, 6, 7, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V5 sur les témoins |
| L5 | L0, V0, V1, L9e, #339 (fusion ou rebase avant de commencer : `src/lib/internal-mesh.ts`) | Modèle secteur (réponse directe, confiance avant la clôture) ; fusion du guide comptable en 301 ; repointage de ses liens entrants avant le merge : `src/content/secteurs/comptabilite.json` (deux liens, `html_fr` et `html_en`, lignes 146 et 147), `src/lib/internal-mesh.ts` (clé `'/ressources/guides/automatisation-comptable'`), puis `rg -n 'guides/automatisation-comptable' .` sur tout le dépôt hors fichiers générés ; H1 du cas d'usage | témoin `/secteurs/comptabilite`, `/cas-usages/finance-comptabilite` | `src/lib/templates/sector.ts`, `src/data/depublished.ts`, `src/lib/internal-mesh.ts`, JSON des pages | 1, 5, 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V6 ; 301 dans `.vercel/output/config.json` ; `rg` sans lien vers l'ancienne URL hors `depublished.ts` et fichiers générés |
| L6 | L0, V0, V1 | Modèle cas client (réponse directe, service utilisé) | témoin `/cas-clients/amploi` | `src/lib/templates/case-study.ts` | 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V7 sur le témoin |
| L7a | L0, V0, V1, L9g, #330 (fusionnée avant de commencer) | Outil et diagnostic ; rebrancher la section de hero dédiée ; la relance J+3 vient de la PR #330, pas de ce lot | témoins `/ressources/outils/grille-taches-a-automatiser`, `/ressources/diagnostics/maturite-ia` | pages et JSON des outils | 17, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V8 ; e2e du formulaire |
| L7b | L0, V0, V1, L9f | Landing pages (ordre 16.6, décisions du 10/12, `26-reponses-simon-2026-12-10.md:14`) ; ancre `#formulaire` posée sur l'emplacement 13, si DS15 de 33- ne l'a pas posée (en-tête réduit, 3.9) | une LP témoin | `src/content/lp/` | 17, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V9 ; ni délai ni garantie dans le HTML |
| L7c | L0, V0, V1, L9f | Tarifs, contact, page audit ; formulaire de `/contact` ramené aux deux champs de D31, e-mail professionnel et entreprise (section 3.4) ; la validation serveur exige aujourd'hui nom, message et téléphone (`src/pages/api/contact.ts:68-71`) : elle est ramenée aux mêmes deux champs, sinon l'envoi échoue (critère 20) ; onglet « Écrire un message » renommé pour annoncer les deux champs, sans message à écrire (écart 11, `33-refonte-visuelle.md:665`) | `/tarifs`, `/contact`, `/audit-ia-pme` | `src/data/pages/tarifs.json`, `src/components/ui/organisms/conversion/ContactForm.astro`, `src/components/ui/organisms/conversion/ContactConversion.astro` (libellé de l'onglet), `src/pages/api/contact.ts`, `src/pages/audit-ia-pme.astro`, `src/components/ui/organisms/audit/AuditHero.astro` (remplacé par `hero-split-media`, section 3.3), `src/components/ui/organisms/audit/AuditBody.astro`, `src/components/ui/organisms/audit/TaskMap.astro`, `src/data/audit-ia-pme.ts`, `src/content/audits/audit-ia-pme.json` | 6, 17, 19, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V9 ; e2e du formulaire à deux champs : l'envoi ne porte que `email` et `company`, et aboutit |
| L7d | L0, V0, V1, L9d | Implantation (clause D29 en réponse directe), cas d'usage, démonstration | témoins `/implantations/bordeaux`, `/implantations/toulouse`, `/cas-usages/support-sav` | JSON et pages | 1, 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V10 ; « à distance » dans la réponse directe des trois villes de D29 |
| L7e | L0, V0, V1 | Hub, agence, auteur, remerciement, légale | témoins `/ressources`, `/agence`, `/equipe/simon-beros` | pages bespoke et données | 8, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V11 |
| L8 | L0, #339 (fusion ou rebase avant de commencer) | Maillage : les 47 pages de la table 4.3 portées à trois sources au moins, avec les sources nommées (implantations : `/agence`, `/agence/methode`, `/implantations/bordeaux`) ; liens contextuels dans le texte des pages sources ; référence `scripts/data/entrants-contextuels-reference.json` mise à jour | 47 pages de 4.3 et leurs sources | JSON des pages sources, `scripts/data/entrants-contextuels-reference.json` | 5 | `check-entrants-contextuels` : 0 page sous le seuil |
| L9a | L0, #344 (fusion ou rebase avant de commencer : `gen:section-aggregate`) | Tâche DS Studio de la ligne « Sommaire cliquable » de 3.16 : nouveau type (le hero à trois entrées n'est pas une table des matières) (`hero-summary-rail`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue | catalogue, puis les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; démo au catalogue ; DS Studio |
| L9b | L0, #344 (fusion ou rebase avant de commencer : `gen:section-aggregate`) | Tâche DS Studio de la ligne « En bref en 3 à 5 puces » de 3.16 : variante liste de la section existante (`editorial-callout`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue | catalogue, puis les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; démo au catalogue ; DS Studio |
| L9c | L0, #344 (fusion ou rebase avant de commencer : `gen:section-aggregate`) | Tâche DS Studio de la ligne « Sources datées » de 3.16 : variante « sources » (critère 7) (`editorial-prose`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue ; dont dépend l'instrument du critère 7 | catalogue, puis les témoins qui l'emploient | `src/sections/` | 12, 7 | `check:section-modules` vert ; démo au catalogue ; DS Studio |
| L9d | L0, #344 (fusion ou rebase avant de commencer : `gen:section-aggregate`) | Tâche DS Studio de la ligne « Preuve locale » de 3.16 : nouveau type, rempli seulement avec des preuves réelles (`editorial-prose`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue | catalogue, puis les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; démo au catalogue ; DS Studio |
| L9e | L0, #344 (fusion ou rebase avant de commencer : `gen:section-aggregate`) | Tâche DS Studio de la ligne « Réglementation du métier » de 3.16 : variante encadrée (`editorial-prose`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue | catalogue, puis les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; démo au catalogue ; DS Studio |
| L9f | L0, #344 (fusion ou rebase avant de commencer : `gen:section-aggregate`) | Tâche DS Studio de la ligne « Coût interactif » de 3.16 : variante interactive (chap. 16.10) (`cost-already-paid`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue | catalogue, puis les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; démo au catalogue ; DS Studio |
| L9g | L0, #344 (fusion ou rebase avant de commencer : `gen:section-aggregate`) | Tâche DS Studio de la ligne « Aperçu du PDF » de 3.16 : champ d'aperçu de pages (`hero-lead-magnet`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue | catalogue, puis les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; démo au catalogue ; DS Studio |
| L10 | L0 | Performance (« performance », `29-goal-excellence-pages.md:78`) : Lighthouse mobile et LCP sur le build servi pour un témoin par type, correctifs dans les modèles | témoins des lots L2 à L7e | composants et modèles concernés | 10, 11, 12 | rapport par témoin, mesure avant et après, sans régression GF-1 |
| L11 | L0 | Balayage de débordement horizontal sur tout le build aux deux tailles (« Débordement horizontal sur tout le build, aux deux tailles », `29-goal-excellence-pages.md:97`) : 1440 et 390×844, chaque page du sitemap servi | toutes | correctifs dans les composants sources | 10 | 0 page en débordement, liste rejouable jointe |
| L12 | L0, L8 | Indexation : les 96 URL du sitemap non indexées (registre 5.6 : 71 détectées non indexées, 25 inconnues de Google), plus les quatre pages publiées le 11/12, absentes de la liste inspectée (registre, section 6), dans l'ordre de `docs/state/26-indexation-a-demander.md` ; une demande seulement quand la page a trois sources entrantes (L8) ; re-inspection des quatre secteurs vus en noindex ou en redirection par Google alors que la source dit `noindex` false ; `/secteurs/therapeutes` reste indexable, réécrite au lot P2 (Q1, section 2.4) | 96 URL | `src/content/secteurs/therapeutes.json`, `docs/state/26-indexation-a-demander.md` | 2 | relevé GSC après demande ; demandes faites par Simon (section 7) |
| L13 | L0 | Ce qui manque au site, hors notoriété (étape 6 du goal, « Ce qui manque au site », `29-goal-excellence-pages.md:78`) : pages, outils, lead magnets, accessibilité, relevés du pack et des audits ; chaque manque devient une ligne du registre ; les versions EN sont écartées avec raison (site monolingue, « Site monolingue français », `29-goal-excellence-pages.md:83`) ; la performance relève de L10. Option à évaluer dans ce lot, pas une décision de Simon : des mini-outils générateurs (SKILL.md, configuration MCP, prompt système métier, cahier des charges, schéma SVG), proposés par Simon le 11/12 (« 1 génération par mois gratuite par utilisateur », `25-reponses-simon-2026-12-07.md:49`) : une génération gratuite par mois et par utilisateur, puis des générations supplémentaires achetées, le livrable obtenu sur le site. Hypothèses à vérifier dans le lot : génération sur les crédits API de l'abonnement Claude (à confirmer sur la source officielle d'Anthropic), avec une clé de la console dans un workspace dédié, un plafond de dépense et la clé côté serveur. Garde-fous : (1) ces crédits couvrent le texte et le code, SVG compris ; image, vidéo et son exigent d'autres fournisseurs payants, en phase 2 après mesure du coût, avec le marquage de l'article 50 de l'AI Act, et l'API Images d'OpenAI ne s'utilise jamais sans accord exprès de Simon ; (2) quota par utilisateur identifié par un e-mail vérifié (lien magique), jamais par l'IP seule ; (3) packs de générations par Stripe Checkout, construits contre `sk_test_` seulement, le compte Stripe et le prix final revenant à Simon ; le palier de 19 à 49 € est une proposition de Claude, pas un prix de Simon (« la fourchette de 19 à 49 € est une proposition de Claude, à fixer après mesure du coût réel », `25-reponses-simon-2026-12-07.md:49`), à fixer après la mesure du coût réel en tokens ; (4) livraison par affichage, téléchargement et envoi par e-mail, cet envoi étant la capture du lead (formulaire D31 au deuxième livrable). Toute mise en service (clé, plafond, paiement) attend l'accord de Simon, demandé avec le coût mesuré. Classement comparatif d'agences IA où Waimia figure (D23 de R1, tenue) : une page, avec une grille publique, sans que Waimia se classe premier d'office (« avec une grille publique et sans se classer premier d'office », `docs/state/R1-decisions.md:33`) ; sa requête, sa ligne de registre et son 10/10 dans ce lot | toutes | `docs/state/30-registre-excellence.md` | 13, 17 | une ligne du registre par manque, avec sa source ; pour l'option des mini-outils : coût en tokens mesuré sur un prototype local, sans clé de production ni paiement réel |
| P1 | L0, L1, L2, L7b, L7c, L8, #344 (fusion ou rebase avant de commencer), V4, V9 (jugés avec leurs lots L) | Pages qui convertissent : accueil (protégé ; `hero-home` et `footer-cta-band` à la place des organisms Hero et BookSession, section 3.1), piliers et sous-services, services autonomes, formations, page audit, tarifs, LP, contact ; requêtes marquées « à écrire au lot P1 » en 2.2 ; `/formations/ia-entreprise` prend « formation ia dirigeant » (2.4) et n'écrit pas « certifiante » (Qualiopi qualifie l'organisme, pas la formation) | table 1.3, étapes considération et décision | JSON des pages | 1 à 20 | juge 10/10 page par page |
| P2 | L0, L1, L5, L6, L7d, L8, V6, V7, V10 (jugés avec leurs lots L) | Secteurs, implantations, cas clients, cas d'usage ; mesure GSC de la collision « cabinet conseil » ; requêtes « à écrire au lot P2 » ; études du marché local sourcées pour Toulouse, Lyon et Paris (Q33) ; noindex reporté des secteurs sans impression (décision 5 du 14/10, `docs/seo/journal.md:2983`), au plus tôt 28 jours après leur 10/10 (section 2.3) | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page |
| P3 | L0, L1, L4, L7a, L7e, L8, V5, V8, V11 (jugés avec leurs lots L) | Guides, comparatifs, outils, diagnostics, pages bespoke, dont les deux guides publiés le 11/12 (`ia-image-entreprise`, `ia-video-entreprise`, PR #382) ; mesure GSC de « claude team » sur le hub et le billet, avant et après ; requêtes « à écrire au lot P3 » | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page |
| P4 | L0, L1, L3, L8, V5 (jugés avec leurs lots L), #339 (pour ses trois billets) | Billets et actualités, dont `questionnaire-securite-portail-achat` et `gemini-agent-minis-workspace-pme`, servis depuis le 11/12 ; dé-optimisation du billet `application-metier-exemples-pme`, avec mesure GSC avant (W50 : 25,5, 491 impressions sur « application métier sur mesure ») et 28 jours après, revert si le service ne monte pas (section 2.3) ; requêtes « à écrire au lot P4 », dont « claude teams plan » ; après la fusion de #339, ses trois billets avis-prix (`dust-avis-prix`, `make-avis-prix`, `microsoft-365-copilot-avis-prix`) : ligne de registre, ligne de 1.3, requête en 2.2 et 10/10 | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page ; relevé GSC à 28 jours |
| P5 | L0, L1, L7e, L8, V11 (jugés avec leurs lots L) | Hubs, pages de confiance, légales (écartées de la grille marketing avec raison) ; requêtes « à écrire au lot P5 » | table 1.3 | pages | 8, 10, 13, 14 | juge sur les critères applicables |
### 6.3 Rattachement des 15 recommandations « à faire »

Première colonne : libellé exact de `31-recos-ahrefs-semrush.md` (contrôle R).

| Recommandation (31-) | Lot | Page | Action |
| --- | --- | --- | --- |
| A01 / A08 K.3.2 « agent ia gratuit » | L1, L4 | `/blog/agent-ia-gratuit`, `/ressources/guides/agent-ia-definition` | requête au billet (R2 L4-10) ; section courte dans le guide, avec lien |
| A01 « chatbot interne entreprise » | P1 | `/services/base-de-connaissance-ia` | requête en title, H1 et premier paragraphe (déjà sa cible dans `keywords.json`) |
| A03 « n8n templates » | L1, P3 | `/ressources/templates-n8n` | requête ajoutée, title et H1 |
| A01 « hostinger n8n » (K.3.2) | L1, P3 | `/ressources/guides/installer-n8n`, `/ressources/guides/n8n-auto-heberge-rgpd` | section hébergeurs, lien entre les deux |
| I.1 « claude teams plan » (position 38) | L1, P4 | `/blog/claude-pro-vs-team` | requête au billet (« claude teams plan », 31-:77), seule page classée dans GSC ; mots écrits au lot P4 ; title et H1 du billet gardés (page protégée) ; le billet lie le hub « Prix de Claude » |
| I.5 / S30 title et H1 « Claude gratuit en français » | L1, P3 | `/ressources/guides/claude-gratuit` | title, H1, section « Claude en français », tableau des offres |
| I.5 / S30 page prix « pricing claude » | L1, P3 | `/ressources/guides/claude-fonctionnalites-pme` | H2 et FAQ du hub des prix |
| I.6 S33 suivi mensuel visibilité IA Semrush | écartée | Semrush | Semrush non fourni (Q38, `25-reponses-simon-2026-12-07.md:44`) : le relevé GEO reste sur le panel `geo-tracking.csv` |
| K.0 point 7 / K.5.4 Backlink Audit | écartée | `docs/seo/disavow-waimia.txt` | backlinks hors périmètre (« Hors périmètre », `29-goal-excellence-pages.md:16`) ; S57 : fichier préparé, jamais envoyé (« jamais envoyé sans un des trois signaux », `26-reponses-simon-2026-12-10.md:18`) |
| K.2.3 « anthropic academy » (2 400, KD 26) | L1, P1 | `/formations/claude` | bloc « Anthropic Academy ou formation accompagnée ? » |
| K.2.3 « consultant seo geo paris » (1 900, KD 24) | L1, P1 | `/services/referencement-ia` | H2 consultant GEO |
| K.9 S64 suivi de positions Semrush vivant | écartée | Semrush, GSC | Semrush non fourni (Q38) : GSC reste la source unique des positions |
| K.10 exports Ahrefs manquants (Clusters, Traffic share, Search suggestions, Related terms, Overview) | écartée | Ahrefs | Ahrefs non fourni (Q38) : volumes « n.m. » gardés, priorité par les impressions GSC |
| P05 M9 | écartée | Ahrefs | Ahrefs non fourni (Q38) : volume gardé à « n.m. » |
| P05 J6 | #339, puis P3 | `/ressources/comparatifs/*` | avis d'outils rédigés depuis la doc officielle, relus par Simon en PR (Q35, `25-reponses-simon-2026-12-07.md:41`) : PR #339 |
## 7. Dépendances de Simon

Section purgée le 11/12 contre 25-, 26-, R1 et les pages servies (build de `main` e806be08, worktree `audit-visuel`) : tout ce que la délégation couvre est tranché dans le document ; ce qui dépend d'outils non fournis ou des liens externes est écarté ou bloqué (section 0, section 6.3). Il reste trois dépendances extérieures ; chacune bloque seulement ce qu'elle nomme. Retirée en v6 : le montant de l'offre D30, déjà publié (1.1). Revérifiées : aucune des trois n'a sa réponse dans 25-, 26-, R1 ni sur une page servie, sauf la part des citations déjà publiées, retirée de la question.

| Nature | Dépendance | Ce qui est bloqué | Question exacte |
| --- | --- | --- | --- |
| accord client | citations des sept clients sans citation publiée (S98, Q32) | témoignage de ces sept clients (A-D28) | Les dix accords sont donnés (« Relance accords clients », `25-reponses-simon-2026-12-07.md:46`). Trois citations sont déjà en ligne (`pullQuote_fr` de `src/content/cases/balzeo.json:235`, `src/content/cases/desangles-peinture.json:225`, `src/content/cases/les-carnets-de-montpellier.json:260`) : elles ne sont pas redemandées. Restent Amploi, Inbound Value, Brow.X, airess.net, sprinkable.com, Createca et Izakaya Marrakech. « Pour chacun de ces sept clients, quel texte exact puis-je citer, et sous quel nom et quelle fonction ? » |
| relecture de PR | file de relecture de Simon, à ne pas fusionner nous-mêmes | #330 → L7a ; #339 → L3, L4, L5, L8, P4 (trois billets avis-prix) ; #344 → L2, L9a à L9g, P1, A-D11, et V1, V2 de 33- | « Peux-tu relire et fusionner, dans cet ordre, #330 (relance personnelle après téléchargement), #339 (avis d'outils J6) et #344 (estimateur sur mesure) ? » |
| geste dans un compte | demandes d'indexation Search Console (lot L12) | indexation des 96 URL, plus les quatre pages publiées le 11/12 (registre, section 6), dix par jour au plus | « Peux-tu faire les demandes d'indexation de la liste du jour dans `docs/state/26-indexation-a-demander.md`, une fois le lot L8 en production ? » |

## Annexe A. Décisions vérifiées

Chaque décision a un contrôle de l'annexe B (contrôle A, identifiant A-D<n>). Ce contrôle est souvent plus étroit que la décision : ce qu'il vérifie est écrit mot pour mot dans la table des promesses de l'annexe B, et le reste y est donné comme vérifié à la main, avec son moyen. La colonne R1 donne l'identifiant de la décision de R1 dont la ligne découle ou qu'elle croise ; « - » : décision d'une autre source. R1 est lu dans `docs/state/R1-decisions.md` (copie du Drive déposée dans le dépôt le 11/12, « déposée le 11/12/2026 », `docs/state/R1-decisions.md:4`). D23 à D27 y sont « nouvelles » avec la recommandation « oui » : elles sont tenues ici pour contraignantes, comme D16 et D29 à D34 (consigne de la passe 2 du juge) ; D12 reste « en attente ».

| Contrôle | R1 | Décision | Source |
| --- | --- | --- | --- |
| A-D1 | - | « agence automatisation ia » reste sur `/services/systemes-operationnels-ia` | décision du 6/12, annexe M : `docs/state/20-goal-seo-geo-conversion.md:4`, `docs/state/21-goal-seo-geo-registre.md:79` |
| A-D2 | - | Pas de page `/agence-ia` : l'accueil porte « agence ia » | Q10, `25-reponses-simon-2026-12-07.md:16` |
| A-D3 | - | « formation ia » reste sur `/formations` | Q8, `25-reponses-simon-2026-12-07.md:14` |
| A-D4 | D13 (une page partenaires) | `/secteurs/agence` noindex, page partenaires | Q12, `25-reponses-simon-2026-12-07.md:18` |
| A-D5 | - | LP noindex, sans requête | `src/pages/lp/[...slug].astro:7`, `:64` |
| A-D6 | - | LP : cas client après la méthode | « cas client après la méthode », `26-reponses-simon-2026-12-10.md:14` |
| A-D7 | D9 (délais affichés, en attente) | LP : aucun délai par palier ni garantie | « Aucun délai par palier ni garantie », `26-reponses-simon-2026-12-10.md:14` |
| A-D8 | D31 | LP et `/contact` : les deux champs de D31 (e-mail professionnel, entreprise) ; aucun choix fermé | « formulaire à 2 champs », `docs/state/R1-decisions.md:41` ; « Pas de formulaire à choix fermés pour l'emplacement 13 » (`26-reponses-simon-2026-12-10.md:14`) |
| A-D9 | - | Accueil : aucune section ajoutée ne porte sur Claude (« pas de nouvelle section ni de nouvelle page à l'accueil ») | « Claude, mis légèrement en avant », `26-reponses-simon-2026-12-10.md:16` |
| A-D10 | D31 (appel de 15 minutes) | Aucun lien Cal payant ; appel de 15 minutes gratuit | `src/site.config.ts:62-67` |
| A-D11 | D9 (sprint de 999 €) | Prix cités seulement s'ils figurent dans la source unique des prix ; rejoué après fusion ou rebase de #344, qui modifie `pricing.ts` | `src/data/pricing.ts:28`, `src/data/pricing.ts:109`, `src/data/pricing.ts:112`, `src/data/pricing.ts:235`, `src/data/pricing.ts:288`, `scripts/check-pricing.mjs` |
| A-D12 | - | Backlinks et désaveu hors périmètre ; fichier jamais envoyé sans signal | « Hors périmètre », `29-goal-excellence-pages.md:16` ; « jamais envoyé sans un des trois signaux », `26-reponses-simon-2026-12-10.md:18` |
| A-D13 | - | Guide `publicite-chatgpt`, pas de nouvelle offre | « Un guide informatif sourcé chez OpenAI et Google », `26-reponses-simon-2026-12-10.md:27` |
| A-D14 | D2 (seo-geo-contenu reste), D25 | `seo-geo-contenu` et `referencement-ia` différenciées | décision du 14/10 : `docs/seo/journal.md:2982` |
| A-D15 | - | Pas d'offre no code ni Airtable tant qu'aucune mission n'est documentée | décision du 14/10 : `docs/seo/journal.md:2985` |
| A-D16 | - | Aucune requête « système X » | positionnement V8 : « Données verrouillées », `docs/strategy/10-architecture-finale-v7.md:68` ; « site web intelligent », `docs/strategy/10-architecture-finale-v7.md:136` |
| A-D17 | - | Siège à Bordeaux | décision du 14/10 : `docs/seo/journal.md:2984`, `src/site.config.ts:37` ; la définition GEO de `docs/strategy/10-architecture-finale-v7.md:45` (Montpellier comme base) est antérieure et périmée sur ce point |
| A-D18 | - | Formations sur devis | Q28, `25-reponses-simon-2026-12-07.md:34` |
| A-D19 | D31 (audit de 45 minutes) | Réservation de l'audit sur `/contact`, présentation sur `/audit-ia-pme` | `src/data/conversion.ts:4`, `:13-14` |
| A-D20 | - | Templates n8n publiés et indexés | Q19, `25-reponses-simon-2026-12-07.md:25` |
| A-D21 | - | Pilier `/services/ia-marketing` | Q22, `25-reponses-simon-2026-12-07.md:28` |
| A-D22 | - | Hubs de ressources ramenés à des vues filtrées | `src/pages/ressources/index.astro:2`, `src/pages/ressources/comparatifs/index.astro:2` |
| A-D23 | D3 (secteurs, en attente) | Secteurs en études de cas du marché sans preuve client | Q1, `25-reponses-simon-2026-12-07.md:5` ; Q34, `25-reponses-simon-2026-12-07.md:40` |
| A-D24 | J4 (revente des licences, en attente) | Licences Claude : configuration seulement | Q20, `25-reponses-simon-2026-12-07.md:26` |
| A-D25 | - | Agents vocaux : page sur devis | Q21, `25-reponses-simon-2026-12-07.md:27` |
| A-D26 | - | Comparatif BTP sur sources publiques | Q36, `25-reponses-simon-2026-12-07.md:42` |
| A-D27 | - | Les corrections de `landing.ts` et de G3 sont planifiées au lot L0 | conséquence de A-D6 à A-D8 |
| A-D28 | - | Ordres du chapitre 3 sans section de témoignage ; trois citations sont déjà publiées dans leurs cas (Balzeo, Desangles Peinture, Les Carnets de Montpellier), les sept autres attendent leur texte (section 7) | Q32 (`25-reponses-simon-2026-12-07.md:38`) ; accords (« Relance accords clients », `25-reponses-simon-2026-12-07.md:46`) |
| A-D29 | D12 (en attente), D3 | Thérapeutes : réécrite au lot P2 et indexable (Q1, plus récente) ; aucune requête ni page santé ajoutée (D12) | « D12 », `docs/state/R1-decisions.md:22` ; Q1, `25-reponses-simon-2026-12-07.md:5` |
| A-D30 | D16 | Catalogue gardé en entier : les types non posés restent au catalogue (3.17) | « D16 », `docs/state/R1-decisions.md:26` |
| A-D31 | D24 | Hub « Prix de Claude » : « claude team » et « claude pro » sur `claude-fonctionnalites-pme` ; `claude-max-ou-team-petite-equipe` fusionnée (non servie) ; « claude teams plan » au billet `claude-pro-vs-team`, seule page classée (« claude teams plan », 31-:77) | « D24 », `docs/state/R1-decisions.md:34` ; `src/data/depublished.ts:107` |
| A-D32 | D25 | Toute requête « geo » visant une page de service va à `/services/referencement-ia` | « D25 », `docs/state/R1-decisions.md:35` |
| A-D33 | D26 | Aucune requête vers `reporting-automatise` ni `tableau-de-bord-direction`, fusionnées dans `donnees-reporting` | « D26 », `docs/state/R1-decisions.md:36` |
| A-D34 | D27 | Aucun critère ni lot sur les hreflang (site monolingue) | « D27 », `docs/state/R1-decisions.md:37` |
| A-D35 | D29 | Toulouse, Marseille, Lille : intervention à distance dite, sinon hors sitemap | « D29 », `docs/state/R1-decisions.md:39` ; JSON des trois villes |
| A-D36 | D30 | Actualités Claude closes par l'offre en ligne `/services/licences-claude-team-enterprise`, prix publié ; aucune question de montant D30 en section 7 | « D30 », `docs/state/R1-decisions.md:40` ; « dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json:36` ; Q25, `25-reponses-simon-2026-12-07.md:31` |
| A-D37 | D31 | Formulaire de capture à deux champs (en place) ; plus de « formulaire à trois champs » en 3.16 | « D31 », `docs/state/R1-decisions.md:41` ; `src/components/ui/organisms/conversion/LeadCapture.astro:8-10` |
| A-D38 | D34 | Umami, source de vérité des visites | « D34 », `docs/state/R1-decisions.md:44` |
| A-D39 | - | Toulouse, Lyon, Paris : études du marché local sourcées, sans faux client local | Q33, `25-reponses-simon-2026-12-07.md:39` |
| A-D40 | - | Relance J+3 : PR #330, prérequis de L7a, non reconstruite | Q16, `25-reponses-simon-2026-12-07.md:22` |
| A-D41 | - | Secteurs sans impression 28 jours après leur 10/10 : `seo.noindex` | décision 5 du 14/10 : `docs/seo/journal.md:2983` |
| A-D42 | - | Section 7 limitée à l'extérieur réel ; rien de délégué n'y est redemandé | « tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10` |
| A-D43 | - | Rien n'est redemandé d'Ahrefs ni de Semrush | Q38, `25-reponses-simon-2026-12-07.md:44` |
| A-D44 | D23 | Classement comparatif d'agences IA où Waimia figure : tenu au lot L13, avec une grille publique, sans se classer premier d'office | « D23 », `docs/state/R1-decisions.md:33` |
| Q5, Q7, Q8, H | - | Pages du top 10 : title, H1 et requêtes du top 10 gardés | « Title, H1 et requête y sont conservés sauf preuve » (`29-goal-excellence-pages.md:82`) |

## Annexe B. Contrôles rejouables

Lecture seule, depuis la racine du dépôt. Le script relit le texte de ce fichier (tables 1.1, 1.3, 2.2, 2.4, 2.5, 2.6, 4.3, chapitre 3, sections 6.2, 6.3 et 7) et refait les calculs depuis le registre, `keywords.json`, `docs/state/25-keywords-en-attente.json`, GSC, `src/data/pricing.ts`, `scripts/data/entrants-contextuels-reference.json` et les JSON sources des pages. Il ne réutilise aucune donnée du générateur. Commande :

    awk '/^<!-- controle:debut -->$/{f=1;next} /^<!-- controle:fin -->$/{f=0} f' docs/state/32-strategie.md | grep -v '^```' | python3 - | tee /dev/stderr | tail -n 1 | grep -qx 'FIN : code 0'

Garde d'entrée vide (contrôle B) : la sortie s'affiche sur l'erreur standard et le code de sortie est celui du dernier `grep`, qui exige la ligne finale « FIN : code 0 » ; un bloc extrait vide, un code qui plante ou une ligne finale retirée donnent un code non nul (F49, F50). Le script ne lit que des fichiers suivis par git, sauf le sitemap du worktree `audit-visuel` (contrôle SM ; build de `main` e806be08, fichier du 11/12 à 10:58, au relevé de la relecture 6 ; le script ne vérifie ni que ce fichier est encore ce build ni que e806be08 est la tête de `main`), lu à un chemin absolu voulu (`/Users/simonberos/waimia-web/.worktrees/audit-visuel/dist/client/sitemap-0.xml`, aucun `dist/` dans ce worktree) ; sans ce fichier, ou avec `CONTROLE_32_REPLI=1`, SM se replie sur `src/content`. Les deux branches impriment la même ligne quand elles sont vertes : un clone neuf rejoue l'annexe B à l'identique. Chaque falsification mute une copie du texte en mémoire ; une falsification visée « A:A-D8 » ne compte comme rouge que si A-D8 figure dans les échecs du contrôle A, les autres doivent faire échouer le contrôle nommé ; une mutation dont l'ancre a disparu laisse le texte inchangé et compte comme verte, donc comme échec. Code de sortie 0 si tous les contrôles passent et si chaque falsification fait rougir sa cible, 1 sinon.

### Table des promesses

Une ligne par contrôle. Deuxième colonne : ce que le code vérifie, écrit d'après le code ci-dessous. Troisième colonne : ce qu'il ne vérifie pas, et le moyen de le vérifier à la main ; « rien de plus » quand la condition est la décision entière. Une phrase du corps qui nomme un contrôle ne lui prête rien au-delà de sa deuxième colonne.

Garantie de la grille (29-, section 2, 23 critères depuis le 11/12 au soir) : aucun critère ne perd son instrument. En v6.2 (relecture 6), les promesses réduites de F1, F3, S, W, V, N, B, Q6, Q8, H, CY, SM, A-D11, A-D15, A-D16 et A-D29 laissent chaque critère à un instrument qui peut échouer : F1 et F3 gardent F38 et F41 au critère 17, où P2 est désormais visée (F98) ; R reste l'instrument du critère 4 et vérifie en plus que la question citée existe dans 25- (F102) ; A-D11 garde F18 au critère 19 ; S, W, V, N, B, Q6, Q8, H, CY, SM, A-D15, A-D16 et A-D29 ne sont l'instrument unique d'aucun critère. Les promesses réduites en v6 (V, N, G, A-D7, A-D28) ne sont l'instrument unique d'aucun critère : V partage le critère 1 avec Q1 à Q8, P6 et W (F5 à F11, F20 à F24) ; A-D7 et A-D28 touchent les critères 15 et 18, jugés en relecture avec l'étalonnage du lot L0 ; G et N ne sont attachés à aucun critère. Instrument qui peut échouer, par critère (section 5) : 1 Q1 à Q8, P6, W ; 2 `check-head` (mutation à 161 caractères jouée) ; 3 `check-jsonld` (FAQPage doublé, joué) ; 4 R (F16, F88, F102), X (F103) ; 5 M (F27), `juger` ; 6 `assessPage` (joué) ; 7 relecture piégée ; 8 `check-jsonld` (`author` retiré, joué) ; 9 relecture piégée ; 10 captures et styles calculés (non joué) ; 11 `getBoundingClientRect` (non joué) ; 12 O (F79, F80), `assessPage` ; 13 relecture piégée ; 14 E (F14), `scanText` ; 15 relecture piégée ; 16 relecture piégée ; 17 P1 à P5, F1, F3 (F1 à F4, F38, F41, F98) ; 18 relecture piégée ; 19 A-D11 (F18), A-D10, `assessPage` ; 20 e2e sur le build servi (non joué) ; 21 `verifie.mjs` de 33- (critère photo, exit 1 joué par 33-) et juge de style ; 22 K (F92), script (7) de L0 (non joué) ; 23 Z (F93, F96, F97), script (7) de L0 (non joué).

| Contrôle | Ce qu'il vérifie | Ce qu'il ne vérifie pas |
| --- | --- | --- |
| P1 | Chaque route de la section 4 du registre a une ligne en 1.3, une seule ; 1.3 n'a aucune route hors registre ; la colonne « Indexable » de 1.3 a le statut du registre (oui, non servie, noindex, hors sitemap, inconnu). | Vérifié à la main, moyen : la colonne Note relue contre le registre. |
| P2 | L'étape de chaque ligne de 1.3 est l'une des cinq étapes. | Que l'étape soit juste : F1 la compare au type écrit en 1.3 ; vérifié à la main, moyen : l'intention écrite en 1.1. |
| P3 | Une route que le registre dit non servie est « hors funnel » en 1.3. | Vérifié à la main, moyen : la redirection de la Note contre `astro.config.mjs` et `src/data/depublished.ts`. |
| P4 | Le code CTA de chaque ligne de 1.3 suit le motif de son étape : découverte `LEAD:<clé>`, considération `AUDIT`, décision `CONTACT` ou `TARIFS`, après-vente/confiance `AUDIT` ou `APPEL15`, hors funnel `AUCUN`. | Le CTA servi ; vérifié à la main, moyen : le contrôle du CTA sur `dist/`, à écrire au lot L0. |
| P5 | Toute clé `LEAD:` de 1.3 est une clé de `LEAD_MAGNETS`. | Que la ressource aboutisse ; vérifié à la main, moyen : e2e du critère 20. |
| P6 | La requête principale de 1.3 est celle recalculée depuis 2.2 : « agence ia [ville] » pour une implantation qui l'a, sinon priorité puis volume de `keywords.json`, sinon la proposition de 2.4, sinon le plus fort volume. | Sa présence dans le title et le H1 servis ; vérifié à la main, moyen : `check-requete-page.mjs`, lot L0. |
| Q1 | Chaque requête une seule fois en 2.2 ; toutes les requêtes de `keywords.json` présentes ; « garder » vise la cible de `keywords.json`, « recibler » part de cette cible vers une autre, « ajouter » porte une requête absente du fichier ; aucune autre action. | La raison d'un reciblage ; vérifié à la main, moyen : relecture de la note. |
| Q2 | Chaque cible de 2.2 est servie, « oui » ou « inconnu » au registre, ni légale ni utilitaire, et n'est pas « hors funnel » en 1.3. | Que la page réponde à l'intention ; vérifié à la main, moyen : relecture de la page. |
| Q3 | Deux requêtes de même forme normalisée ne visent pas deux pages, sauf clé listée en 2.5. | La raison d'une clé admise et la cannibalisation réelle ; vérifié à la main, moyen : la raison de 2.5, puis GSC au lot qui touche les pages. |
| Q4 | Toute route servie « oui » au registre est cible en 2.2 ou ligne « aucune » de 2.4. | La raison d'un « aucune » ; vérifié à la main, moyen : relecture de 2.4. |
| Q5 | La liste de 2.6 égale les pages protégées calculées (section 0), et son compte écrit ; la colonne 2 de 2.6 est la requête principale recalculée ; la requête principale de `keywords.json` d'une page protégée, et sa requête du top 10 au registre quand `keywords.json` la lui donne, la visent en 2.2. | Title et H1 servis inchangés ; vérifié à la main, moyen : comparaison au build de `main` à chaque lot. |
| Q6 | Toute ligne de 2.2 dont l'ancienne cible (colonne 5) est une page protégée garde cette cible quand GSC y classe la requête en position moyenne 10 ou mieux. | Une requête sans ancienne cible (« ajouter ») que GSC classe dans le top 10 d'une page protégée et que 2.2 envoie ailleurs : Q8 la voit à au moins 10 impressions, rien en dessous ; le classement après le lot ; vérifié à la main, moyen : relevé GSC à 28 jours. |
| Q7 | Tout couple GSC en position moyenne 10 ou mieux dont la requête vise cette page dans `keywords.json` garde cette cible en 2.2. | Vérifié à la main, moyen : relevé GSC à 28 jours. |
| Q8 | Tout couple qui protège une page (top 10 sur une requête suivie, ou top 10 avec au moins 10 impressions) a sa requête en 2.2 sur la page ou sur son héritière, sauf si cette requête est une exception de 2.6 ; une exception est une requête, sans page : elle couvre tous les couples de la requête. | La raison d'une exception et les couples qu'elle couvre ; vérifié à la main, moyen : relecture de 2.6 contre `byPageQuery`. |
| H | L'héritière de toute 301 lue dans `src/data/depublished.ts` (paires de chemins entre apostrophes et `DEPUBLISHED_SERVICES`) dont l'URL d'origine a un couple protecteur figure en 2.6. | Les démonstrations de `DEPUBLISHED_DEMONSTRATION_IDS` (`/demonstrations/integration-claude`), non lues : défaut latent, aucune occurrence de `/demonstrations/` dans `gsc-performance.json` W50 ; la 301 servie ; vérifié à la main, moyen : `.vercel/output/config.json` après build. |
| V | Volume de 2.2 : celui de `keywords.json` (« n.m. » si le fichier n'en a pas) ; pour une requête en attente, celui de `25-keywords-en-attente.json`, ou un écart déclaré (volume du fichier dans la note et nombre écrit sur une ligne source qui nomme la requête) ; pour une requête ajoutée, le nombre figure sur les lignes citées dans la note, ou, sans citation, sur une ligne de 31-, de S45 ou de la carte qui nomme la requête ; un « n.m. » rougit si l'une de ces lignes écrit un nombre juste après la requête sous l'une de quatre formes : `« q » (N`, `« q » | N |`, `,q,N,` (CSV) et `q (N/`. | Que le nombre trouvé soit le volume : un KD ou une position de la même ligne passe (mutation M4 du juge 5) ; un volume écrit sous une autre forme (« prix claude 1 100 » en 31-) laisse passer un « n.m. » (mutation m11 de la relecture 6) ; vérifié à la main, moyen : relire la colonne volume de la ligne source. |
| W | Les mots pleins de la requête figurent parmi les mots du fichier source de la cible (chaînes du JSON ; pour une page Astro, tout le fichier hors en-tête et attributs `href`, `src`, `class` et `id`, balises et mots de configuration compris), ou la note porte « à écrire au lot X » avec X dans 6.2. | Que le mot soit lu par le visiteur : un nom de balise ou de configuration passe (mutation m14 de la relecture 6) ; title, H1 et 100 premiers mots servis ; vérifié à la main, moyen : `check-requete-page.mjs`, lot L0. |
| L | Chaque lot de 6.2 dépend de L0 ; L7a de #330 ; L3, L4, L5, L8 et P4 de #339 ; L2, P1 et L9a à L9g de #344 ; les trois PR sont nommées en 6.1 ; A-D11 nomme #344. | Qu'aucun autre lot ne touche les fichiers d'une PR ouverte ; vérifié à la main, moyen : `gh pr diff <n> --name-only` contre la colonne « Fichiers » de 6.2. |
| M | 4.3 liste toute page sous le seuil de `entrants-contextuels-reference.json` ; chaque ligne a au moins trois sources distinctes, hors elle-même, toutes servies et « oui » au registre ; l'en-tête porte le compte. | Que les liens soient posés ; vérifié à la main, moyen : `check-entrants-contextuels` après L8. |
| T | Les types jamais utilisés (registre 5.4) posés au chapitre 3 hors 3.16 sont exactement les lignes de 3.17 ; le compte écrit en lettres est juste. | Que l'emploi convienne ; vérifié à la main, moyen : relecture de 3.17. |
| C | En-têtes de 1.2, 1.3, 2.2 et 2.4 ; comptes de la section 0 (routes, indexables, non servies, requêtes, ajoutées, en attente) ; nombre de propositions tirées du H1 en 2.4 ; lignes et types du registre et requêtes de `keywords.json` dans l'introduction. | Tout autre compte du corps (« 13 pages », « 10 liens en 4 groupes ») ; vérifié à la main, moyen : recompte sur la source citée. |
| CITE | Chaque `fichier:ligne` du corps existe. Dans la clause qui précède la citation : chaque texte entre guillemets figure sur la ligne citée (mots normalisés) ; chaque nombre aussi, d'un chiffre ou plus, hors années 2000 à 2030, 301, 404, 410, le terme « top 10 », les numéros d'énumération « (1) », les autres citations de la clause, un nombre collé à une lettre, à « / », « , », « . », « : », « # » ou « - » qui le précède, une décimale (« 7,3 ») et un nombre suivi d'une lettre ou de « / » ; chaque Qn pour 25-. Une citation de 2x-, 3x-, du journal, de `ROUTINE.md` ou de l'architecture porte une ancre (guillemets, nombre de trois chiffres, Qn ou date). Chaque « décision du J/M » est datée par une ligne citée ou le titre de sa section ; chaque Dn de R1 cité existe dans R1. | Un nombre ou un texte placé après la citation ou hors de sa clause, et un comptage qui n'est écrit sur aucune ligne ; vérifié à la main, moyen : recompte sur la source. |
| F1 | L'étape et le CTA de chaque ligne servie de 1.3 sont ceux que 1.1 donne au type écrit dans la colonne Type de 1.3, ou ceux de 1.2 pour une exception ; une route non servie a `AUCUN`. | Que le type écrit en 1.3 soit celui du registre : un type changé pour un autre de même étape et même CTA passe (mutation m01b de la relecture 6) ; la raison d'une exception ; vérifié à la main, moyen : colonne Type relue contre le registre, relecture de 1.2. |
| F2 | Le lead magnet de chaque ligne `LEAD` de 1.3 suit la règle de la section 0 (champ `lead_magnet`, outil, silo, hub). | Que le JSON soit à jour au lot ; vérifié à la main, moyen : rejouer l'annexe B après le lot. |
| F3 | Le dernier rang de chaque table d'ordre du chapitre 3 est une clôture dont les codes sont admis pour les types de l'ordre ; l'ensemble des clôtures d'un ordre couvre les CTA principaux de ses types ; chaque exception de 1.2 dont le CTA n'est pas `AUCUN` a, dans le bloc de son ordre, une ligne quelconque qui nomme sa route et son CTA entre backticks. | Que chaque table porte le CTA de son propre type : deux clôtures échangées dans un même ordre passent (mutation m02 de la relecture 6) ; les exceptions `AUCUN` (`/ressources/guides/automatisation-comptable`) ; que la ligne qui nomme une exception soit sa clôture ; le CTA rendu ; vérifié à la main, moyen : clôtures du chapitre 3 relues contre 1.1 et 1.2, HTML servi au lot. |
| N | Section 7 : nature parmi montant, accord client, relecture de PR, geste dans un compte ; aucune ligne ne contient semrush, ahrefs, désaveu, backlink, noindex, formulaire, J+3 ou thérapeute ; aucune question dont la moitié au moins des mots retenus (mots pleins de quatre lettres ou plus, hors mots génériques, dont prix, montant et combien) figure sur une même ligne de réponse de 25- ou 26-, puce ou sous-puce ; une question qui contient prix, montant, tarif ou combien rougit dès qu'un de ses mots retenus figure sur une ligne de réponse portant « € ». | Une question déjà tranchée en d'autres mots, ou dont aucun mot retenu ne figure dans les réponses (« Quel prix pour la zorglub ? », mutation m13 de la relecture 6) ; une question tranchée par R1 ou une page servie ; vérifié à la main, moyen : relecture de chaque question contre 25-, 26-, R1 et le build servi, faite le 11/12 (section 7). |
| B | La commande imprimée finit par `grep -qx 'FIN : code 0'` et lit `python3 -`. | La ligne finale du code : garantie par le `grep` final de la commande, qui rend un code non nul sans elle (F50, mutation m09 de la relecture 6), pas par B ; le shell de l'appelant ; vérifié à la main, moyen : la commande lancée par `bash`, comme ici. |
| G | Sur chaque ligne du corps avant l'annexe A, hors blocs de code : chaque paire (position, impressions), chaque position décimale seule et chaque nombre d'impressions seul correspond à au moins un couple GSC W50 nommé sur la ligne (sa page, si la ligne nomme des pages, et sa requête, si elle nomme des requêtes) ; les seuils (« au moins 10 », « sous le seuil de 10 ») sont exclus ; « URL d'origine … (N couples à 10 impressions au moins) » est recompté ; la répartition par étape de 1.1 est recomptée depuis 1.3. | Qu'un nombre soit attribué à la bonne page quand la ligne en nomme deux (mutation M1 du juge 5) ; une position entière seule ; vérifié à la main, moyen : relecture contre `gsc-performance.json`. |
| CY | 6.1 porte la règle des lots de page ; L2 à L7e dépendent de V0 et V1, d'aucun lot V de page, ne visent aucun critère de design (10 à 13, 21), ont leur lot V en 6.1 et sortent « jugé avec » lui ; un lot P qui dépend d'un lot L dépend aussi de son lot V. | L'absence de cycle : aucun contrôle ne la cherche ; les dépendances internes de 33- ; vérifié à la main, moyen : la section 4 de 33-. |
| G41 | Chaque silo de `SILOS` a sa ligne en 4.1, égale à son pilier, sa money page (règle lue dans `MONEY_PAGE`, `src/lib/internal-mesh.ts` : le pilier, sauf le silo que son ternaire nomme, aujourd'hui claude vers `/services/integration-claude`), son guide et son lead magnet. | Rien de plus ; si `MONEY_PAGE` change de forme, la règle ne se lit plus et G41 rougit sur claude (mesuré le 11/12 sur une copie de `internal-mesh.ts`, `===` changé en `==`). |
| G43 | La colonne « Sources aujourd'hui » de 4.3 égale `entrants-contextuels-reference.json`. | Rien de plus. |
| A | Les conditions A-D1 à A-D44 ci-dessous. | Voir chaque ligne. |
| S | Chaque type entre backticks de la colonne « Type de section » du chapitre 3 est un dossier de `src/sections`. | Que le type convienne au rôle ; vérifié à la main, moyen : relecture. |
| E | Aucun tiret cadratin (U+2014) dans le fichier. | Le reste de la typographie ; vérifié à la main, moyen : relecture. |
| R | Chaque recommandation « à faire » de 31- (15) a sa ligne en 6.3, au libellé exact ; une ligne « écartée » a, en colonne Action, une raison non vide qui porte une source : `Qn` présente dans 25-, `Dn de R1`, `fichier:ligne` ou `NN-:ligne`. | Que la source citée justifie l'écart (l'existence d'une citation ou d'un Dn de R1 relève de CITE), et l'action d'une ligne appliquée ; vérifié à la main, moyen : relecture de 6.3 contre 31-. |
| X | Chaque « section n.m » citée existe ; chaque lot cité existe en 6.2 : le premier lot après « lot » ou « lots » dans le corps, tout lot L ou P de la colonne « Dépend de », tout lot de la colonne « Lot » de 6.3 ; chaque ligne de 6.3 porte un lot ou « écartée », seuls états que 29- §4 admet avec « déjà faite » et « à faire » (« bloquée » rougit, F103). | Que le lot couvre la page ; vérifié à la main, moyen : relecture de 6.2. |
| O | Tout organism nommé dans la colonne « Type de section » d'un ordre du chapitre 3 a son exemption à la ligne 12 de la section 5, qui nomme formulaire, réservation ou calendrier. | Que l'organism porte ce comportement ; vérifié à la main, moyen : lecture du composant. |
| SM | Le sitemap du worktree `audit-visuel` (HEAD e806be08, fichier du 11/12 à 10:58, au relevé de la relecture 6) égale les lignes servies « oui » du registre. | Que ce fichier soit encore le build de e806be08, et que e806be08 soit la tête de `main` ; un build de la branche ; vérifié à la main, moyen : `check-sitemap` au lot, sur un build de `main`. |
| SMr | Repli : les JSON de `src/content` sans noindex ni brouillon, à la route déduite du préfixe du registre, égalent les lignes « oui ». | Les pages bespoke, hors champ ; vérifié à la main, moyen : SM. |
| K | Les pages de 2.7 sont exactement les pages servies de 1.3 dont la requête principale, à la requête exacte, a des impressions dans `byPageQuery` de GSC W50 sur une autre page servie ; pour chacune, les routes écrites en colonne 3 sont exactement ces autres pages ; l'en-tête porte le compte. | Les variantes de la requête (pluriel, ordre des mots), les requêtes anonymisées, les nombres d'impressions écrits (lus par G) et la justesse du traitement ; vérifié à la main, moyen : relecture de 2.7, puis le script (7) de L0 à chaque relevé. |
| Z | Pour chaque tranche (1 à 3, 4 à 10, 11 à 20) : nombre de pages de `byPage` W50 dont la position moyenne pondérée, arrondie au dixième, tombe dans la tranche (de sa borne basse moins une demie, incluse, à sa borne haute plus une demie, exclue) ; médiane de leurs CTR ; nombre de pages sous cette médiane hors pages protégées ; les trois valeurs écrites en 2.8 sont égales. Liste nominative de 2.8 : exactement les pages servies, hors pages protégées, sous la médiane de leur tranche, plus, dans chaque tranche 1 à 3 ou 4 à 10 dont la médiane vaut 0, celles qui ont au moins 50 impressions et aucun clic ; pour chacune, impressions et clics écrits égaux à `byPage`, et un lot P1 à P5 présent en 6.2 ; l'en-tête porte le compte. | Que le lot convienne et que la réécriture soit faite ; vérifié à la main, moyen : le script (7) de L0 et le registre au relevé J+28. |
| A-D1 | « agence automatisation ia » vise `/services/systemes-operationnels-ia`. | Rien de plus. |
| A-D2 | « agence ia » vise `/` ; `/agence-ia` n'est ni en 1.3 ni cible. | Rien de plus. |
| A-D3 | « formation ia » vise `/formations`. | Rien de plus. |
| A-D4 | `/secteurs/agence` est en décision en 1.3, noindex au registre, cible d'aucune requête. | La page partenaires ; vérifié à la main, moyen : la page servie. |
| A-D5 | Chaque LP du registre est en décision ou hors funnel ; aucune cible sous `/lp`. | Rien de plus. |
| A-D6 | En 3.9, `method-timeline` vient avant `case-card-grid`. | Rien de plus. |
| A-D7 | 3.9 ne pose pas `guarantee-block` ; chaque ligne « Offres » de 3.9 porte « aucun délai par palier ni garantie ». | Un délai ou une garantie écrit sur une autre ligne de 3.9 (mutation M6 du juge 5), ou dans le HTML d'une LP ; vérifié à la main, moyen : `rg -n -i 'délai\|garanti'` sur la section 3.9, puis sur la LP témoin au lot L7b. |
| A-D8 | En 3.9, une seule ligne « Formulaire », de type `contact-form`, dont les champs sont inclus dans e-mail professionnel et entreprise et comprennent l'e-mail, avec « Aucun choix fermé ». | Les champs de `/contact` (3.4) et du HTML servi ; vérifié à la main, moyen : e2e du lot L7c. |
| A-D9 | En 3.1, au plus une ligne nomme Anthropic, Claude, Opus, Sonnet, Haiku, Cowork, Team, Max ou Enterprise, avec « déjà en place » et sans ces noms dans ses trois premières colonnes. | L'accueil servi ; vérifié à la main, moyen : lecture de la page. |
| A-D10 | `cal.com/simonberos` n'est pas dans le corps ; le compte gratuit est dans `src/site.config.ts`. | Les liens servis ; vérifié à la main, moyen : recherche `cal.com` dans `dist/`. |
| A-D11 | Tout montant écrit `N €` (chiffres puis « € ») dans le corps hors L13 est un prix de `src/data/pricing.ts` ; dans L13, seuls 19 et 49, avec « Option à évaluer dans ce lot, pas une décision de Simon », « proposition de Claude » et la citation de 25-:49. | Un montant écrit autrement (« 1 234 euros », EUR, k€, « € 1234 » : mutation m05 de la relecture 6) ; les prix servis ; vérifié à la main, moyen : `rg -n -i 'euro\|EUR\|k€'` sur le corps, puis `check-pricing`. |
| A-D12 | Chaque ligne qui nomme S57 dit « jamais envoy » ou « hors périmètre » ; la section 7 ne nomme pas le désaveu. | Rien de plus. |
| A-D13 | « publicité chatgpt » vise le guide `publicite-chatgpt`. | L'absence de nouvelle offre ; vérifié à la main, moyen : relecture. |
| A-D14 | `/services/seo-geo-contenu` et `/services/referencement-ia` sont cibles. | Leur différenciation ; vérifié à la main, moyen : relecture des deux pages. |
| A-D15 | Aucune requête ajoutée ne contient la chaîne « no code » ni « airtable ». | Les graphies « no-code » et « nocode » ; les offres ; vérifié à la main, moyen : `rg -n -i 'no.?code'` sur 2.2, relecture. |
| A-D16 | Aucune requête ajoutée dont la forme normalisée (sans accents, mots triés) commence par « systeme », ni dont le texte commence par « système ». | Le pluriel sans accent et une requête où « système » n'est pas le premier mot trié (« systeme crm pme », « systemes de gestion pme ») ; vérifié à la main, moyen : `rg -n -i 'syst[eè]me'` sur 2.2. |
| A-D17 | Le corps écrit « siège à Bordeaux » et pas « basé à Montpellier ». | Le site servi ; vérifié à la main, moyen : recherche dans `dist/`. |
| A-D18 | Toute formation servie est en décision avec `CONTACT`. | L'absence de prix ou de date inventés ; vérifié à la main, moyen : relecture. |
| A-D19 | `/contact?offer=audit-ia-pme&intent=audit` est dans le corps et dans `src/data/conversion.ts`. | Rien de plus. |
| A-D20 | `/ressources/templates-n8n` est cible. | Rien de plus. |
| A-D21 | « agence ia marketing » et « ia marketing » visent `/services/ia-marketing`. | Rien de plus. |
| A-D22 | Les hubs `/ressources/outils`, `/ressources/comparatifs` et `/ressources/guides` sont « aucune » en 2.4 et cibles d'aucune requête. | Rien de plus. |
| A-D23 | `market-cases` est dans l'ordre 3.5. | « Sans preuve client » ; vérifié à la main, moyen : relecture des secteurs. |
| A-D24 | « claude enterprise » vise `/services/licences-claude-team-enterprise`. | Configuration seulement ; vérifié à la main, moyen : relecture de la page. |
| A-D25 | « agent vocal ia » vise `/services/agent-vocal-ia`. | Le devis ; vérifié à la main, moyen : relecture. |
| A-D26 | Le comparatif BTP est cible. | Les sources publiques ; vérifié à la main, moyen : relecture. |
| A-D27 | L0 nomme `src/lib/templates/landing.ts` et `src/data/page-recipes.json`. | Rien de plus. |
| A-D28 | Aucun type commençant par `testimonial` dans les tables du chapitre 3. | Un témoignage porté par un autre type (`pull-quote-block`, `quote-spotlight`, `bordered-pullquote` : mutation M5 du juge 5) ; vérifié à la main, moyen : `rg -n -i 'quote\|témoign'` sur le chapitre 3. |
| A-D29 | `/secteurs/therapeutes` n'est cible d'aucune requête ; sa ligne de 2.4 est « aucune » et nomme D12, Q1 et « réécrite au lot P2 » ; le corps n'écrit pas la chaîne exacte « `therapeutes` passe en `seo.noindex` ». | Une autre formulation du passage en noindex (mutation m12 de la relecture 6) ; vérifié à la main, moyen : `rg -n 'therapeutes.*noindex'` sur le corps. |
| A-D30 | 3.17 écrit « restent au catalogue ». | Rien de plus. |
| A-D31 | « claude team » et « claude pro » visent le hub `claude-fonctionnalites-pme` ; « claude teams plan » vise `/blog/claude-pro-vs-team` ; `claude-max-ou-team-petite-equipe` n'est pas servie. | Rien de plus. |
| A-D32 | Toute requête qui contient le mot « geo » et vise un service vise `/services/referencement-ia`. | Rien de plus. |
| A-D33 | Aucune cible vers `reporting-automatise` ni `tableau-de-bord-direction`. | Rien de plus. |
| A-D34 | « hreflang » n'est ni en section 5 ni en section 6. | Rien de plus. |
| A-D35 | La ligne Réponse de 3.6 nomme D29 et « à distance » ; les comptes de « à distance » écrits égalent ceux des JSON de Toulouse, Marseille et Lille. | La réponse directe servie ; vérifié à la main, moyen : lecture au lot L7d. |
| A-D36 | La ligne actualité de 1.1 nomme « (D30 de R1) » et `/services/licences-claude-team-enterprise` ; 3.12 nomme D30 et cette route ; aucune ligne de table de la section 7 ne nomme D30. | La clôture servie ; vérifié à la main, moyen : HTML d'une actualité Claude au lot L3. |
| A-D37 | `LeadCapture.astro` nomme D31 ; 3.16 n'écrit pas « trois champs » ; la section 0 nomme D31. | Les champs servis ; vérifié à la main, moyen : e2e. |
| A-D38 | La section 0 nomme Umami. | Rien de plus. |
| A-D39 | La ligne Preuve de 3.6 nomme Toulouse, Lyon, Paris et Q33 ; P2 nomme Q33. | L'absence de faux client local ; vérifié à la main, moyen : relecture. |
| A-D40 | L7a dépend de #330 ; aucune colonne de la ligne L7c de 6.2 ni la section 7 n'écrit « J+3 ». | Rien de plus. |
| A-D41 | P2 nomme « décision 5 du 14/10 ». | L'application à 28 jours ; vérifié à la main, moyen : relevé GSC. |
| A-D42 | N est vert. | Voir N. |
| A-D43 | La section 7 ne nomme ni Semrush ni Ahrefs. | Rien de plus. |
| A-D44 | L13 nomme « D23 de R1 », « grille publique » et « premier d'office ». | La page livrée ; vérifié à la main, moyen : juge du lot L13. |

Mutations M1 à M8 du juge 5, rejouées le 11/12 sur ce texte (une copie par mutation, commande ci-dessus) : M3 (raison « - » sur une ligne écartée), M7 (88 devenu 87) et M8 (lot `P42` en 6.3) rougissent, par R, CITE et X ; F88, F90 et F89 les rejouent ici. M2 (question du tarif de la formation Make) rougit depuis la v6.2 par N, qui lit les sous-puces : la réponse est à 25-:8. M1, M4, M5 et M6 restent vertes : la promesse qu'elles visaient est réduite dans cette table (G, V, A-D28, A-D7), et la propriété est vérifiée à la main avec le moyen nommé. M0 (texte inchangé) rend le code 0.

Mutations m01 à m14 de la relecture 6, rejouées le 11/12 sur ce texte, une copie par mutation dans un clone du dépôt (commande ci-dessus) :
- rougissent : m04b (« J+3 » dans la colonne Pages de L7c, par A-D40 ; la m04 de la relecture ne mutait rien, son ancre tombant sur la ligne L7c de la table des paires de 6.1), m07 (lot P42 dans le corps, par X), m08 (raison « Q999 », par R) et m10 (question OmniaKey, tranchée par la sous-puce 25-:49, par N et A-D42) ; F100, F99, F102 et F101 les rejouent ici. Sur le texte d'avant la v6.2, ces quatre copies rendent le code 0 : la correction du code fait le rouge ;
- m09 (ligne finale retirée) rend le code 1 par le `grep` final, B restant vert : la promesse de B est réduite ;
- m14 rend le code 1 par l'ancre de F83, que la ligne ajoutée déplace, W restant vert : la promesse de W est réduite ;
- m01 rend le code 1 par G (répartition par étape), F1 restant vert ; m01b, m02, m03, m05, m06, m11, m12 et m13 restent vertes : les promesses de F1, F3, A-D9 (phrase du corps), A-D11, S (phrase du corps), V, A-D29 et N sont réduites dans cette table et le corps, et la propriété est vérifiée à la main avec le moyen nommé.
m00 (texte inchangé) rend le code 0.

Mutations m1 à m20 du juge 6, rejouées le 11/12 sur ce texte (v6.3, même banc) : les vingt rendent le code 1 ; dix-neuf par le contrôle visé (C, F1, CY, K, M, CITE, Z, T, G, Q4, V, A-D2, A-D12, A-D17, A-D34), et m12, qui fausse le compte des pages protégées de la section 0, par Q5, qui lit ce compte (C ne le lit pas, table des promesses).

<!-- controle:debut -->
```python
import collections, json, os, re, subprocess, sys, unicodedata, html as H
DOC = open("docs/state/32-strategie.md", encoding="utf-8").read()
REG = open("docs/state/30-registre-excellence.md", encoding="utf-8").read()
KW = json.load(open("docs/seo/keywords.json"))["keywords"]
ATT = {x["query"]: x for x in json.load(open("docs/state/25-keywords-en-attente.json"))["en_attente_de_page"]}
R31 = open("docs/state/31-recos-ahrefs-semrush.md", encoding="utf-8").read()
S45 = open("docs/seo/table-requetes-par-page.csv", encoding="utf-8").read()
CARTE = open("docs/seo/carte-thematique-waimia.csv", encoding="utf-8").read()
CONV = open("src/data/conversion.ts", encoding="utf-8").read()
SITECFG = open("src/site.config.ts", encoding="utf-8").read()
PRICING = open("src/data/pricing.ts", encoding="utf-8").read()
LANDING = open("src/lib/templates/landing.ts", encoding="utf-8").read()
LEADCAP = open("src/components/ui/organisms/conversion/LeadCapture.astro", encoding="utf-8").read()
REF = json.load(open("scripts/data/entrants-contextuels-reference.json"))
DEPUB = open("src/data/depublished.ts", encoding="utf-8").read()
TAXO = open("src/data/taxonomies.ts", encoding="utf-8").read()
MESH = open("src/lib/internal-mesh.ts", encoding="utf-8").read()
R25 = open("docs/state/25-reponses-simon-2026-12-07.md", encoding="utf-8").read()
GSC = json.load(open("docs/seo/data/2026-W50/gsc-performance.json"))["periods"]["last28"]["byPageQuery"]
LM = set(re.findall(r"^  '([a-z0-9-]+)': \{", CONV.split("export const LEAD_MAGNETS")[1].split("} as const")[0], re.M))
SECTIONS = set(os.listdir("src/sections"))
ETAPES = ("découverte", "considération", "décision", "après-vente/confiance", "hors funnel")
CTA_OK = {"découverte": r"LEAD:[a-z0-9-]+", "considération": r"AUDIT", "décision": r"CONTACT|TARIFS",
          "après-vente/confiance": r"AUDIT|APPEL15", "hors funnel": r"AUCUN"}
CODES = r"\b(AUDIT|APPEL15|CONTACT|TARIFS|LEAD|AUCUN)\b"
KWQ = {x["query"]: x for x in KW}
HUB_CLAUDE = "/ressources/guides/claude-fonctionnalites-pme"
NOMBRES = {"six": 6, "sept": 7, "huit": 8, "neuf": 9, "dix": 10}

def registre():
    sec = REG[REG.index("## 4. Pages"):REG.index("## 5. Constats")]
    out, typ = {}, None
    for l in sec.splitlines():
        m = re.match(r"### 4\.\d+ (.+) \(\d+\)$", l)
        if m:
            typ = m.group(1)
            continue
        if l.startswith("| `"):
            c = [x.strip() for x in l.strip().strip("|").split("|")]
            out[c[0].strip("`")] = {"type": typ, "src": c[1], "ix": c[2], "top": c[5],
                                    "servie": not c[2].startswith("non (non servie") and not typ.startswith("fichier non routé")}
    return out
REGR = registre()
JAMAIS = set(re.findall(r"`([a-z0-9-]+)`", next(l for l in REG.splitlines() if l.startswith("`about-story-split`"))))

def pg(u):
    return u.replace("https://waimia.com", "").split("#")[0].rstrip("/") or "/"
GQ = collections.defaultdict(list)
for r in GSC:
    GQ[r["query"]].append((pg(r["page"]), r["position"], r["impressions"]))
def couples():
    a = collections.defaultdict(lambda: [0, 0.0])
    for r in GSC:
        k = a[(pg(r["page"]), r["query"])]
        n = k[0] + r["impressions"]
        k[1] = (k[1] * k[0] + r["position"] * r["impressions"]) / n if n else 0
        k[0] = n
    return a
COUPLES = couples()

def bloc(doc, titre):
    i = doc.index("\n" + titre)
    fins = [k for k in (doc.find("\n## ", i + 1), doc.find("\n### ", i + 1)) if k != -1]
    return doc[i:min(fins) if fins else len(doc)]
def chapitre(doc, titre):
    i = doc.index("\n" + titre)
    j = doc.find("\n## ", i + 1)
    return doc[i:j if j != -1 else len(doc)]
def cellules(l):
    return [x.strip() for x in l.strip().strip("|").split("|")]
def lignes(txt, debut="| `"):
    return [cellules(l) for l in txt.splitlines() if l.startswith(debut)]
def tk(s):
    return s.strip().strip("`")
def corps(doc):
    return doc.split("\n## Annexe B")[0]
def entier(s):
    d = re.sub(r"\D", "", s)
    return int(d) if d else None
def norm(q):
    q = q.lower().replace("intelligence artificielle", "ia")
    q = "".join(c for c in unicodedata.normalize("NFD", q) if unicodedata.category(c) != "Mn")
    q = re.sub(r"\bou\b", "vs", q)
    vides = set("de des du la le les l d pour en et a au aux un une sur son sa ses votre vos par avec dans quel quelle ia".split())
    return " ".join(sorted({w for w in re.split(r"[\s\-'’/.]+", q) if w and w not in vides}))
# Mots pleins : tokenisation et pluriels de has() de tasks/goal-seo-scratch-0712/s90-measure.py
STOP = set("à a au aux de des du la le les l d un une et en pour par sur avec ou c est qu que quoi ce vs versus il t comme dans".split())
def nmots(s):
    s = unicodedata.normalize("NFKD", H.unescape(s or "").lower())
    s = "".join(ch for ch in s if not unicodedata.combining(ch))
    return re.sub(r"[^a-z0-9]+", " ", s).strip()
def pleins(q):
    return [t for t in nmots(q).split() if t not in STOP]
CLES_TECHNIQUES = {"href", "url", "slug", "id", "type", "src", "image", "icon", "variant", "route", "file", "anchor"}
def chaines(o, cle=""):
    if cle.endswith("_en") or cle == "en":
        return []
    if isinstance(o, str):
        return [] if cle in CLES_TECHNIQUES or o.startswith(("/", "http")) else [o]
    if isinstance(o, dict):
        return [y for k, v in o.items() for y in chaines(v, k)]
    if isinstance(o, list):
        return [y for v in o for y in chaines(v, cle)]
    return []
_TXT = {}
def texte_source(route):
    if route not in _TXT:
        t = []
        for part in REGR[route]["src"].split(" + "):
            part = part.strip()
            if part.startswith("c:") and os.path.exists("src/content/" + part[2:]):
                t += chaines(json.load(open("src/content/" + part[2:])))
            elif part.startswith("p:") and os.path.exists("src/pages/" + part[2:]):
                a = open("src/pages/" + part[2:], encoding="utf-8").read()
                a = re.sub(r"^---.*?\n---", " ", a, count=1, flags=re.S)
                t.append(re.sub(r'(href|src|class|id)="[^"]*"', " ", a))
                d = "src/data/pages/" + os.path.splitext(os.path.basename(part[2:]))[0] + ".json"
                if os.path.exists(d):
                    t += chaines(json.load(open(d)))
        _TXT[route] = set(nmots(" ".join(t)).split())
    return _TXT[route]
def mots_presents(q, route):
    w = texte_source(route)
    return all(k in w or (k.endswith("s") and k[:-1] in w) or (k + "s") in w for k in pleins(q))

def pages(doc):
    return lignes(bloc(doc, "### 1.3 "))
def requetes(doc):
    return lignes(bloc(doc, "### 2.2 "))
def cibles(doc):
    c = collections.defaultdict(set)
    for r in requetes(doc):
        c[tk(r[0])].add(tk(r[2]))
    return c
def cible(doc, q):
    s = cibles(doc).get(q, set())
    return next(iter(s)) if len(s) == 1 else None
def aucune(doc):
    return {tk(r[0]) for r in lignes(bloc(doc, "### 2.4 ")) if r[1].startswith("aucune")}
def lots(doc):
    return {cellules(l)[0]: cellules(l) for l in bloc(doc, "### 6.2 ").splitlines() if re.match(r"^\| [LP]\d", l)}
def ordre(doc, titre, debut=None):
    txt = bloc(doc, titre)
    if debut:
        txt = txt[txt.index(debut):]
    out = []
    for l in txt.splitlines():
        if re.match(r"^\| \d", l):
            c = cellules(l)
            out.append((c[0], c[1], re.findall(r"`([a-z0-9-]+)`", c[2]), c[3]))
        elif out and not l.startswith("|"):
            if l.strip():
                break
    return out
REDIR = dict(re.findall(r"'(/[^']+)':\s*'(/[^']+)'", DEPUB))
for _a, _b in re.findall(r"^  '?([a-z0-9-]+)'?: '([a-z0-9-]+)',", DEPUB.split("DEPUBLISHED_SERVICES")[1].split("};")[0], re.M):
    REDIR["/services/" + _a] = "/services/" + _b
def heritiere(u):
    vus = set()
    while u in REDIR and u not in vus:
        vus.add(u); u = REDIR[u]
    return u
def arme(q, i, p):
    # couple qui protège sa page (section 0) : top 10 sur une requête suivie de keywords.json, sans seuil
    # (29-:79), ou top 10 à 10 impressions au moins sur toute requête (registre 5.7, seuil de ROUTINE.md:588)
    return p <= 10 and (q in KWQ or i >= 10)
def heritieres():
    return {heritiere(u) for (u, q), (i, p) in COUPLES.items() if u in REDIR and arme(q, i, p)}
def suivies():
    return {u for (u, q), (i, p) in COUPLES.items() if u in REGR and REGR[u]["servie"] and p <= 10 and q in KWQ}
def protegees():
    return sorted({p for p, v in REGR.items() if v["servie"] and v["top"].startswith("oui")} | suivies() | {"/services/integration-claude"} | heritieres())
def table26(doc):
    b = bloc(doc, "### 2.6 ")
    return [tk(r[0]) for r in lignes(b[:b.index("Couples du top 10 qui")])]
def principale(p):
    L = [x for x in KW if x["target"] == p]
    return sorted(L, key=lambda x: (x.get("priority") or 9, -(x.get("volume") or 0)))[0]["query"] if L else None
def principale_calculee(doc, route):
    L = [(tk(r[0]), entier(r[1]) or 0) for r in requetes(doc) if tk(r[2]) == route]
    if not L:
        return None
    if route.startswith("/implantations/"):
        v = "agence ia " + route.rsplit("/", 1)[1]
        if v in [q for q, _ in L]:
            return v
    k = [(q, v) for q, v in L if KWQ.get(q, {}).get("target") == route]
    if k:
        return sorted(k, key=lambda x: (KWQ[x[0]].get("priority") or 9, -x[1]))[0][0]
    prop = {tk(r[0]): tk(r[1]) for r in lignes(bloc(doc, "### 2.4 "))}
    if prop.get(route) in [q for q, _ in L]:
        return prop[route]
    return sorted(L, key=lambda x: -x[1])[0][0]

STATUT_13 = {"oui": ("oui",), "non servie": ("non (non servie",), "noindex": ("non (noindex",),
             "hors sitemap": ("non (exclue", "non (listée"), "inconnu": ("inconnu",)}
def P1(doc):
    vu = collections.Counter(tk(r[0]) for r in pages(doc))
    e = ([f"{p} en double" for p, n in vu.items() if n > 1] + [f"{p} absente" for p in REGR if p not in vu]
         + [f"{p} hors registre" for p in vu if p not in REGR])
    # colonne « Indexable » de 1.3 = statut du registre
    return e + [f"{tk(r[0])} : « {r[2]} » en 1.3, registre {REGR[tk(r[0])]['ix'][:30]!r}" for r in pages(doc)
                if tk(r[0]) in REGR and not REGR[tk(r[0])]["ix"].replace("\u00a0", " ").startswith(STATUT_13.get(r[2], ("?",)))]
def P2(doc):
    return [f"{tk(r[0])} : étape {r[3]!r}" for r in pages(doc) if r[3] not in ETAPES]
def P3(doc):
    return [f"{tk(r[0])} non servie hors du « hors funnel »" for r in pages(doc)
            if tk(r[0]) in REGR and not REGR[tk(r[0])]["servie"] and r[3] != "hors funnel"]
def P4(doc):
    return [f"{tk(r[0])} : {r[4]} contraire à {r[3]}" for r in pages(doc) if r[3] in CTA_OK and not re.fullmatch(CTA_OK[r[3]], r[4])]
def P5(doc):
    return [f"{tk(r[0])} : lead magnet inconnu {r[4]}" for r in pages(doc) if r[4].startswith("LEAD:") and r[4][5:] not in LM]
def P6(doc):
    e = []
    for r in pages(doc):
        q = principale_calculee(doc, tk(r[0]))
        attendu = f"« {q} »" if q else "-"
        if r[5] != attendu:
            e.append(f"{tk(r[0])} : {r[5]} au lieu de {attendu}")
    return e
def Q1(doc):
    vu = collections.Counter(tk(r[0]) for r in requetes(doc))
    e = [f"« {q} » {n} fois" for q, n in vu.items() if n > 1] + [f"« {q} » absente" for q in KWQ if q not in vu]
    for r in requetes(doc):
        q, a, t, old = tk(r[0]), r[3], tk(r[2]), tk(r[4])
        kt = (KWQ[q].get("target") or "-") if q in KWQ else None
        if a in ("garder", "garder (arbitré)") and kt != t:
            e.append(f"« {q} » : {a} vers {t}, keywords.json dit {kt}")
        elif a == "recibler" and (kt is None or old != kt or t == old):
            e.append(f"« {q} » : recibler depuis {old}, keywords.json dit {kt}")
        elif a == "ajouter" and kt is not None:
            e.append(f"« {q} » : ajouter une requête déjà dans keywords.json")
        elif a not in ("garder", "garder (arbitré)", "recibler", "ajouter"):
            e.append(f"« {q} » : action {a!r}")
    return e
def Q2(doc):
    et = {tk(r[0]): r[3] for r in pages(doc)}
    ok = {p for p, v in REGR.items() if v["servie"] and (v["ix"].startswith("oui") or v["ix"].startswith("inconnu"))
          and not v["type"].startswith(("légale", "utilitaire")) and et.get(p) != "hors funnel"}
    return [f"« {q} » vise {t}" for q, ts in cibles(doc).items() for t in ts if t not in ok]
def Q3(doc):
    adm = set(re.findall(r"^- clé `([^`]+)`", bloc(doc, "### 2.5 "), re.M))
    g = collections.defaultdict(set)
    for q, ts in cibles(doc).items():
        g[norm(q)] |= ts
    return [f"collision « {k} » : {sorted(v)}" for k, v in g.items() if len(v) > 1 and k not in adm]
def Q4(doc):
    vis = {t for ts in cibles(doc).values() for t in ts}
    a = aucune(doc)
    return [f"{p} sans requête ni « aucune »" for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui") and p not in vis and p not in a]
def Q5(doc):
    e, pp = [], protegees()
    b = bloc(doc, "### 2.6 ")
    for r in lignes(b[:b.index("Couples du top 10 qui")]):
        q = principale_calculee(doc, tk(r[0]))
        if r[1] != (f"« {q} »" if q else "aucune"):
            e.append(f"{tk(r[0])} : colonne 2 de 2.6 {r[1]} au lieu de {q or 'aucune'}")
    if sorted(table26(doc)) != pp:
        e.append(f"table 2.6 : {sorted(set(pp) ^ set(table26(doc)))}")
    m = re.search(r"; (\d+) pages protégées\.", doc)
    if not m or int(m.group(1)) != len(pp):
        e.append(f"compte écrit des pages protégées ({len(pp)} mesurées)")
    for p in pp:
        q = principale(p)
        if q and cible(doc, q) != p:
            e.append(f"{p} : sa requête principale « {q} » vise {cible(doc, q)}")
        m = re.match(r"oui \(«\s*(.+?)\s*»", REGR[p]["top"])
        if not m and p != "/services/integration-claude" and p not in heritieres() and p not in suivies():
            e.append(f"{p} : requête du top 10 illisible")
        if m and m.group(1) in KWQ and KWQ[m.group(1)]["target"] == p and cible(doc, m.group(1)) != p:
            e.append(f"{p} : requête du top 10 « {m.group(1)} » déplacée")
    return e
def Q6(doc):
    pp, e = set(protegees()), []
    for r in requetes(doc):
        old = tk(r[4])
        if old in pp and tk(r[2]) != old:
            ps = [p for (u, p, i) in GQ.get(tk(r[0]), []) if u == old]
            if ps and min(ps) <= 10:
                e.append(f"« {tk(r[0])} » quitte {old}, dans le top 10 ({min(ps)})")
    return e
def Q7(doc):
    e = []
    for q, L in GQ.items():
        for (u, p, i) in L:
            if p <= 10 and q in KWQ and KWQ[q]["target"] == u and cible(doc, q) != u:
                e.append(f"« {q} » quitte {u} ({p}, {i} impr.)")
    return e
def Q8(doc):
    exc = set(re.findall(r"^- exception top 10 `([^`]+)`", bloc(doc, "### 2.6 "), re.M))
    pp, e = set(protegees()), []
    for (u, q), (i, p) in sorted(COUPLES.items()):
        h = heritiere(u)
        if h in pp and arme(q, i, p) and q not in exc and cible(doc, q) != h:
            e.append(f"« {q} » ({u}, {p:.1f}, {i} impr.) absente de 2.2 sur {h}")
    return e
def H_(doc):
    # toute 301 dont l'URL d'origine garde des couples du top 10 : l'héritière est protégée (2.6)
    t = table26(doc)
    return [f"{h} héritière d'une 301 du top 10, absente de 2.6" for h in sorted(heritieres()) if h not in t]
SOURCES_VOL = R31.splitlines() + S45.splitlines() + CARTE.splitlines()
def nombres(t):
    vus = set()
    for m in re.findall(r"\d[\d\u202f\u00a0 ]*\d|\d", t):
        vus.add(entier(m))
        vus.update(entier(x) for x in re.split(r"[\u202f\u00a0 ]", m) if x)
    return vus
def volume_source(q, v):
    # volume d'une requête ajoutée : sur une ligne de 31-, de S45 ou de la carte qui nomme la requête
    qn = nmots(q)
    return any(entier(v) in nombres(l) for l in SOURCES_VOL if re.search(r"(^|[^a-z0-9])" + re.escape(qn) + r"($|[^a-z0-9])", nmots(l)))
def volumes_colles(q):
    # volume écrit juste après la requête sur une ligne source : « q » (N…, « q » | N |, ,q,N, (CSV), q (N/…)
    qe = re.escape(q.lower())
    pats = [r"«\s*" + qe + r"\s*»\s*\((\d[\d\u202f\u00a0 ]*)(?=[,)])", r"«\s*" + qe + r"\s*»\s*\|\s*(\d[\d\u202f\u00a0 ]*)\s*\|",
            r"(?:^|,)" + qe + r",(\d+),", r"(?:^|[;,] ?)" + qe + r" \((\d+)/"]
    return {entier(m.group(1)) for l in SOURCES_VOL if q.lower() in l.lower() for p in pats for m in re.finditer(p, l.lower())}
def V(doc):
    e = []
    for r in requetes(doc):
        q, v = tk(r[0]), r[1]
        if q in KWQ:
            att = KWQ[q].get("volume")
            if (att is None and v != "n.m.") or (att is not None and entier(v) != att):
                e.append(f"« {q} » : {v} au lieu de {att} (keywords.json)")
        elif q in ATT:
            a = ATT[q].get("volume")
            if entier(v) != a and not (a in nombres(r[5]) and volume_source(q, v)):
                e.append(f"« {q} » : {v} au lieu de {a} (en attente, écart non déclaré)")
        elif v != "n.m.":
            cites = [(f, a, b) for (_, f, a, b, _, _) in citations("| " + r[5] + " |") if f]
            if cites:
                ok = any(entier(v) in nombres(" ".join(lignes_de(trouver(f))[a - 1:b])) for f, a, b in cites if trouver(f))
                if not ok:
                    e.append(f"« {q} » : volume {v} absent des lignes citées {[f'{f}:{a}' for f, a, _ in cites]}")
            elif not volume_source(q, v):
                e.append(f"« {q} » : volume {v} sur aucune ligne source qui nomme la requête")
        elif volumes_colles(q):
            e.append(f"« {q} » : n.m., mais une source lui donne {sorted(volumes_colles(q))}")
    return e
def W(doc):
    lt, e = set(lots(doc)), []
    for r in requetes(doc):
        q, t = tk(r[0]), tk(r[2])
        if t not in REGR or mots_presents(q, t):
            continue
        m = re.search(r"à écrire au lot (L\d+[a-z]?|P\d)\b", r[5])
        if not m or m.group(1) not in lt:
            e.append(f"« {q} » : mots absents de {t}, sans « à écrire au lot X »")
    return e
PR_OUVERTES = {"#330": ["L7a"], "#339": ["L3", "L4", "L5", "L8", "P4"], "#344": ["L2", "P1"] + [f"L9{x}" for x in "abcdefg"]}  # fichiers touchés : section 6.1
def L(doc):
    lt = lots(doc)
    e = [f"{k} ne dépend pas de L0" for k, c in lt.items() if k != "L0" and "L0" not in re.findall(r"[LP]\d+[a-z]?", c[1])]
    e += [f"{k} ne dépend pas de {pr}" for pr, ks in PR_OUVERTES.items() for k in ks if k in lt and pr not in lt[k][1]]
    e += [f"{pr} absente de 6.1" for pr in PR_OUVERTES if pr not in bloc(doc, "### 6.1 ")]
    a11 = [l for l in chapitre(doc, "## Annexe A").splitlines() if l.startswith("| A-D11 |")]
    if not a11 or "#344" not in a11[0]:
        e.append("A-D11 sans dépendance à #344")
    return e
def M(doc):
    sous = {p for p, n in REF["pages"].items() if n < REF["seuil"]}
    t = lignes(bloc(doc, "### 4.3 "))
    e = [f"{p} absente de 4.3" for p in sorted(sous - {tk(r[0]) for r in t})]
    for r in t:
        p, src = tk(r[0]), re.findall(r"`([^`]+)`", r[3])
        if len(set(src)) < 3 or p in src:
            e.append(f"{p} : {len(set(src))} sources distinctes")
        e += [f"{p} : source {s} non indexable" for s in src if s not in REGR or not (REGR[s]["servie"] and REGR[s]["ix"].startswith("oui"))]
    m = re.search(r"### 4\.3 .*\((\d+)\)", doc)
    if not m or int(m.group(1)) != len(t):
        e.append("compte de l'en-tête 4.3")
    return e
def T(doc):
    ch = doc[doc.index("\n## 3. "):doc.index("\n### 3.16 ")]
    poses = set(re.findall(r"`([a-z0-9-]+)`", ch)) & JAMAIS
    b = bloc(doc, "### 3.17 ")
    liste = {tk(r[0]) for r in lignes(b)}
    m = re.search(r"en posent (\w+)", b)
    e = [f"{x} posé, absent de 3.17" for x in sorted(poses - liste)] + [f"{x} listé, non posé" for x in sorted(liste - poses)]
    if not m or NOMBRES.get(m.group(1)) != len(liste):
        e.append(f"compte écrit {m.group(1) if m else '?'} pour {len(liste)} lignes")
    return e
def C(doc):
    e, n22 = [], len(requetes(doc))
    if f"### 2.2 Table requête → page cible ({n22} lignes)" not in corps(doc):
        e.append("en-tête 2.2")
    if f"{n22} requêtes attribuées (437 de `keywords.json`, {n22 - 437} ajoutées" not in corps(doc) or len(KW) != 437:
        e.append("comptes de la section 0")
    nix = sum(1 for v in REGR.values() if v["servie"] and v["ix"].startswith("oui"))
    nns = sum(1 for v in REGR.values() if v["ix"].startswith("non (non servie"))
    if f"{len(REGR)} routes au registre, dont {nix} indexables et {nns} non servies" not in corps(doc):
        e.append(f"section 0 : {len(REGR)} routes, {nix} indexables, {nns} non servies mesurées")
    natt = sum(1 for r in requetes(doc) if tk(r[0]) in ATT)
    m = re.search(r"\d+ ajoutées, dont (\d+) en attente de page", corps(doc))
    if not m or int(m.group(1)) != natt:
        e.append(f"section 0 : {natt} requêtes de 2.2 en attente de page mesurées")
    n24 = lignes(bloc(doc, "### 2.4 "))
    if f"### 2.4 Pages indexables sans requête ({len(n24)})" not in corps(doc):
        e.append("en-tête 2.4")
    h1 = [r for r in n24 if not r[1].startswith("aucune") and re.search(r"(?<![\w«])H1(?![\w])", r[3])]
    for m in re.finditer(r"(\d+) (?:lignes|propositions)[^.\n]{0,40}?H1|H1 \((\d+) lignes", corps(doc)):
        if int(m.group(1) or m.group(2)) != len(h1):
            e.append(f"« {m.group(0)} » : {len(h1)} propositions tirées du H1 mesurées")
    if not re.search(r"\((\d+) lignes, contrôle C\)", bloc(doc, "### 2.4 ")):
        e.append("compte des propositions H1 absent de 2.4")
    n12 = lignes(bloc(doc, "### 1.2 "))
    if f"({len(n12)} pages)" not in bloc(doc, "### 1.2 "):
        e.append(f"en-tête 1.2 : {len(n12)} exceptions")
    if f"### 1.3 Place de chaque page ({len(pages(doc))} lignes)" not in corps(doc):
        e.append(f"en-tête 1.3 : {len(pages(doc))} lignes")
    typ = {v["type"] for v in REGR.values() if not v["type"].startswith("fichier non routé")}
    if f"({len(REGR)} lignes, {len(typ)} types et les fichiers non routés)" not in corps(doc).split("\n## ")[0]:
        e.append(f"introduction : registre de {len(REGR)} lignes et {len(typ)} types")
    if f"({len(KW)} requêtes au 11/12)" not in corps(doc).split("\n## ")[0]:
        e.append(f"introduction : {len(KW)} requêtes de keywords.json")
    return e
def prix_canoniques():
    p = {int(x) for x in re.findall(r"_EUR\s*=\s*(\d+)", PRICING)} | {int(x) for x in re.findall(r"\bprice:\s*(\d+)", PRICING)}
    for liste in re.findall(r"_EUR\s*=\s*\[([\d,\s]+)\]", PRICING):
        p |= {int(x) for x in re.findall(r"\d+", liste)}
    return p
def A(doc):
    c, b, pg13, res = (lambda q: cible(doc, q)), corps(doc), {tk(r[0]): r for r in pages(doc)}, []
    vis = {t for ts in cibles(doc).values() for t in ts}
    ajout = [tk(r[0]) for r in requetes(doc) if r[3] == "ajouter"]
    lp = ordre(doc, "### 3.9 ")
    typ = lambda motif: [i for i, r in enumerate(lp) if motif in r[2]]
    lt = lots(doc)
    t3 = [t for l in chapitre(doc, "## 3. ").splitlines() if l.startswith("|") and l.count("|") >= 5 for t in re.findall(r"`([a-z0-9-]+)`", cellules(l)[2])]
    ok = lambda i, cond: res.append((i, bool(cond)))
    ok("A-D1", c("agence automatisation ia") == "/services/systemes-operationnels-ia")
    ok("A-D2", c("agence ia") == "/" and "/agence-ia" not in pg13 and "/agence-ia" not in vis)
    ok("A-D3", c("formation ia") == "/formations")
    ok("A-D4", pg13["/secteurs/agence"][3] == "décision" and "noindex" in REGR["/secteurs/agence"]["ix"] and "/secteurs/agence" not in vis)
    lps = [p for p, v in REGR.items() if v["type"] == "landing page (LP)"]
    ok("A-D5", lps and all(pg13[p][3] in ("décision", "hors funnel") for p in lps) and not any(t.startswith("/lp") for t in vis))
    ok("A-D6", typ("method-timeline") and typ("case-card-grid") and typ("method-timeline")[0] < typ("case-card-grid")[0])
    off = [r for r in lp if r[1] == "Offres"]
    ok("A-D7", not typ("guarantee-block") and off and all("aucun délai par palier ni garantie" in r[3] for r in off))
    form = [r for r in lp if r[1].startswith("Formulaire")]
    champs = re.search(r"Champs : ([^.]+)\.", form[0][3]) if len(form) == 1 else None
    liste = {x.strip() for x in re.split(r",| et ", champs.group(1))} if champs else {"?"}
    ok("A-D8", len(form) == 1 and form[0][2] == ["contact-form"] and liste <= {"e-mail professionnel", "entreprise"} and "e-mail professionnel" in liste and "Aucun choix fermé" in form[0][3])
    t31 = ordre(doc, "### 3.1 ")
    noms = re.compile(r"(?i)\b(anthropic|claude|opus|sonnet|haiku|cowork|team|max|enterprise)\b")
    avec = [l for l in bloc(doc, "### 3.1 ").splitlines() if re.match(r"^\| \d", l) and noms.search(l)]
    ok("A-D9", t31 and len(avec) <= 1 and all("déjà en place" in l and not noms.search(" ".join(cellules(l)[:3])) for l in avec))
    ok("A-D10", "cal.com/simonberos" not in b and "simon-beros-eg1hc4" in SITECFG)
    l13 = lots(doc).get("L13", [""] * 7)
    hors = b.replace("| " + " | ".join(l13) + " |", "")
    montants = {entier(m) for m in re.findall(r"(\d[\d   ]*)\s?€", hors)}
    option = {entier(m) for m in re.findall(r"(\d[\d   ]*)\s?€", " ".join(l13))}
    ok("A-D11", montants <= prix_canoniques() and option <= {19, 49} and (not option or ("Option à évaluer dans ce lot, pas une décision de Simon" in l13[2] and "proposition de Claude" in l13[2] and "25-reponses-simon-2026-12-07.md:49" in l13[2])))
    ok("A-D12", all("jamais envoy" in l or "hors périmètre" in l for l in b.splitlines() if "S57" in l) and "désaveu" not in chapitre(doc, "## 7. ").lower())
    ok("A-D13", c("publicité chatgpt") == "/ressources/guides/publicite-chatgpt")
    ok("A-D14", "/services/seo-geo-contenu" in vis and "/services/referencement-ia" in vis)
    ok("A-D15", not [q for q in ajout if "no code" in q or "airtable" in q])
    ok("A-D16", not [q for q in ajout if norm(q).startswith("systeme") or q.startswith("système")])
    ok("A-D17", "siège à Bordeaux" in b and "basé à Montpellier" not in b)
    ok("A-D18", all(pg13[p][3] == "décision" and pg13[p][4] == "CONTACT" for p, v in REGR.items() if v["type"] == "formation" and v["servie"]))
    ok("A-D19", "/contact?offer=audit-ia-pme&intent=audit" in b and "'/contact?offer=audit-ia-pme&intent=audit'" in CONV)
    ok("A-D20", "/ressources/templates-n8n" in vis)
    ok("A-D21", c("agence ia marketing") == c("ia marketing") == "/services/ia-marketing")
    ok("A-D22", all(p in aucune(doc) and p not in vis for p in ("/ressources/outils", "/ressources/comparatifs", "/ressources/guides")))
    ok("A-D23", "market-cases" in [t for r in ordre(doc, "### 3.5 ") for t in r[2]])
    ok("A-D24", c("claude enterprise") == "/services/licences-claude-team-enterprise")
    ok("A-D25", c("agent vocal ia") == "/services/agent-vocal-ia")
    ok("A-D26", "/ressources/comparatifs/logiciel-gestion-chantier-btp" in vis)
    ok("A-D27", "L0" in lt and "src/lib/templates/landing.ts" in lt["L0"][4] and "src/data/page-recipes.json" in lt["L0"][4])
    ok("A-D28", not [t for t in t3 if t.startswith("testimonial")])
    th = [r for r in lignes(bloc(doc, "### 2.4 ")) if tk(r[0]) == "/secteurs/therapeutes"]
    ok("A-D29", "/secteurs/therapeutes" not in vis and th and th[0][1].startswith("aucune") and "D12" in th[0][3] and "Q1" in th[0][3]
       and "réécrite au lot P2" in th[0][3] and "therapeutes` passe en `seo.noindex" not in doc.split("\n## Annexe B")[0])
    ok("A-D30", "restent au catalogue" in bloc(doc, "### 3.17 "))
    ok("A-D31", c("claude team") == c("claude pro") == HUB_CLAUDE and c("claude teams plan") == "/blog/claude-pro-vs-team"
       and not REGR.get("/ressources/guides/claude-max-ou-team-petite-equipe", {"servie": False})["servie"])
    ok("A-D32", all(t == "/services/referencement-ia" for q, ts in cibles(doc).items() if "geo" in nmots(q).split() for t in ts if t.startswith("/services/")))
    ok("A-D33", not vis & {"/services/reporting-automatise", "/services/tableau-de-bord-direction"})
    ok("A-D34", "hreflang" not in chapitre(doc, "## 5. ") and "hreflang" not in chapitre(doc, "## 6. "))
    r36 = [r for r in ordre(doc, "### 3.6 ") if r[1] == "Réponse"]
    compte = [" ".join(chaines(json.load(open(f"src/content/implantations/{v}.json")))).count("à distance") for v in ("toulouse", "marseille", "lille")]
    m35 = re.search(r"« à distance » (\d+), (\d+) et (\d+) fois", b)
    villes = all(compte) and bool(m35) and [int(x) for x in m35.groups()] == compte
    ok("A-D35", r36 and "D29" in r36[0][3] and "à distance" in r36[0][3] and villes)
    act = [l for l in bloc(doc, "### 1.1 ").splitlines() if l.startswith("| actualité |")]
    offre = "/services/licences-claude-team-enterprise"
    ok("A-D36", act and "(D30 de R1)" in act[0] and offre in act[0] and "D30" in bloc(doc, "### 3.12 ") and offre in bloc(doc, "### 3.12 ")
       and not [l for l in chapitre(doc, "## 7. ").splitlines() if l.startswith("| ") and "D30" in l])
    ok("A-D37", "D31" in LEADCAP and "trois champs" not in bloc(doc, "### 3.16 ") and "D31" in chapitre(doc, "## 0. "))
    ok("A-D38", "Umami" in chapitre(doc, "## 0. "))
    r36b = [r for r in ordre(doc, "### 3.6 ") if r[1] == "Preuve"]
    ok("A-D39", r36b and all(v in r36b[0][3] for v in ("Toulouse", "Lyon", "Paris", "Q33")) and "Q33" in lt.get("P2", [""] * 3)[2])
    ok("A-D40", "#330" in lt.get("L7a", [""] * 2)[1] and "J+3" not in " ".join(lt.get("L7c", [])) and "J+3" not in chapitre(doc, "## 7. "))
    ok("A-D41", "décision 5 du 14/10" in lt.get("P2", [""] * 3)[2])
    ok("A-D42", N(doc) == [])
    ok("A-D43", not re.search(r"(?i)semrush|ahrefs", chapitre(doc, "## 7. ")))
    ok("A-D44", all(x in l13[2] for x in ("D23 de R1", "grille publique", "premier d'office")))
    return [i for i, v in res if not v]
# --- Classe A : vérificateur de citations
RACINES = [os.getcwd()]
R1_CHEMINS = ["docs/state/R1-decisions.md"]
R1 = next((open(p, encoding="utf-8").read() for p in R1_CHEMINS if os.path.exists(p)), "")
MOIS = {1: "janvier", 2: "février", 3: "mars", 4: "avril", 5: "mai", 6: "juin", 7: "juillet", 8: "août",
        9: "septembre", 10: "octobre", 11: "novembre", 12: "décembre"}
def trouver(nom):
    if re.fullmatch(r"\d\d-", nom):
        c = sorted(f for f in os.listdir("docs/state") if f.startswith(nom))
        return "docs/state/" + c[0] if len(c) == 1 else None
    for r in RACINES:
        for base in ("", "docs/state/", "docs/seo/"):
            if os.path.isfile(os.path.join(r, base + nom)):
                return os.path.join(r, base + nom)
    if "/" not in nom:
        hits = [os.path.join(d, f) for d, _, fs in os.walk("src") for f in fs if f == nom]
        return hits[0] if len(hits) == 1 else None
    return None
_LIG = {}
def lignes_de(f):
    if f not in _LIG:
        _LIG[f] = open(f, encoding="utf-8", errors="replace").read().splitlines()
    return _LIG[f]
CIT = re.compile(r"`([^`\s]*?):(\d+)(?:-(\d+))?`|(?<![`\w/])(\d\d-):(\d+)(?:-(\d+))?")
def citations(doc):
    """(ligne du document, fichier, début, fin, position, texte de la ligne) ; « :N » seul reprend le fichier précédent de la ligne"""
    out = []
    for n, l in enumerate(doc.split("\n## Annexe B")[0].splitlines(), 1):
        dernier = None
        for m in CIT.finditer(l):
            nom = m.group(1) if m.group(1) is not None else m.group(4)
            a = int(m.group(2) or m.group(5)); b = int(m.group(3) or m.group(6) or a)
            if nom == "":
                nom = dernier
            else:
                dernier = nom
            out.append((n, nom, a, b, m.start(), l))
    return out
def clause(l, pos):
    debut = max([l.rfind(s, 0, pos) for s in (" ; ", "| ", ". ", " : ", "), ")] + [0])
    return l[debut:pos]
# hors lecture des nombres : le terme « top 10 », les numéros d'énumération « (1) » et les autres citations de la clause
NON_NOMBRE = re.compile(r"\btop 10\b|\(\d\) |" + CIT.pattern)
PORTEE = re.compile(r"(^|/)(2\d|3\d)-|journal\.md$|ROUTINE\.md$|10-architecture")
def CITE(doc):
    e = []
    for n, nom, a, b, pos, l in citations(doc):
        if nom is None:
            e.append(f"l.{n} : « :{a} » sans fichier"); continue
        f = trouver(nom)
        if not f:
            e.append(f"l.{n} : {nom} introuvable"); continue
        L = lignes_de(f)
        if not (1 <= a <= b <= len(L)):
            e.append(f"l.{n} : {nom}:{a} hors du fichier ({len(L)} lignes)"); continue
        cible_ = " ".join(L[a - 1:b])
        cn, cnum, cl = nmots(cible_), nombres(cible_), clause(l, pos)
        if PORTEE.search(nom) and not (re.search(r"«\s*[^»]+?\s*»", cl) or re.search(r"\d{3,}|\d{1,3}[\u202f\u00a0 ]\d{3}", cl)
                                       or re.search(r"\bQ\d+\b", cl) or re.search(r"décisions? (?:\d+ )?du \d{1,2}/\d{1,2}", l)):
            e.append(f"l.{n} : {nom}:{a} sans ancre (extrait entre guillemets, nombre, question ou date)")
        for q in re.findall(r"«\s*([^»]+?)\s*»", cl):
            if nmots(q) and nmots(q) not in cn:
                e.append(f"l.{n} : « {q[:40]} » absent de {nom}:{a}")
        for x in re.findall(r"(?<![\w/,.:#-])\d{1,3}(?:[   ]\d{3})+(?![\w/])|(?<![\w/,.:#-])\d+(?![\w/]|[.,]\d)", NON_NOMBRE.sub(" ", cl)):
            v = entier(x)
            if v not in cnum and not 2000 <= v <= 2030 and v not in (301, 404, 410):
                e.append(f"l.{n} : {x} absent de {nom}:{a}")
        if "25-reponses" in f:
            for qid in re.findall(r"\bQ(\d+)\b", cl):
                if not re.search(rf"\bQ{qid}\b", cible_):
                    e.append(f"l.{n} : Q{qid} absent de {nom}:{a}")
    corps_ = doc.split("\n## Annexe B")[0]
    for n, l in enumerate(corps_.splitlines(), 1):
        for m in re.finditer(r"décisions? (?:\d+ )?du (\d{1,2})/(\d{1,2})", l):
            j, mo = int(m.group(1)), int(m.group(2))
            formes = (f"{j}/{mo}", f"{j:02d}/{mo:02d}", f"{j} {MOIS[mo]}", f"{j:02d} {MOIS[mo]}", f"2026-{mo:02d}-{j:02d}")
            zones = []
            for (k, nom, a, b, *_r) in citations(corps_):
                f = trouver(nom) if k == n and nom else None
                if f and 1 <= a <= b <= len(lignes_de(f)):
                    L = lignes_de(f)
                    titre = next((L[i] for i in range(a - 1, -1, -1) if L[i].startswith("#")), "")
                    zones.append(" ".join(L[a - 1:b]) + " " + titre + " " + os.path.basename(f))
            if not any(re.search(rf"(?<![\d/]){re.escape(x)}(?![\d/])", z) for z in zones for x in formes):
                e.append(f"l.{n} : « {m.group(0)} » sans ligne citée (ou titre de sa section) qui la date")
    if not R1:
        e.append("R1 introuvable : déposer docs/state/R1-decisions.md")
    ids = set(re.findall(r"\bD(\d+) de R1", corps_))
    for l in chapitre(doc, "## Annexe A").splitlines():
        if l.startswith("| A-D"):
            ids |= set(re.findall(r"\bD(\d+)\b", cellules(l)[1]))
    e += [f"D{i} de R1 absente de R1" for i in sorted(ids, key=int) if R1 and f"| D{i} |" not in R1]
    return e
# --- Classe C : cohérence du funnel
def carte11(doc):
    out = {}
    for c in lignes(bloc(doc, "### 1.1 "), "| "):
        if len(c) >= 7 and c[1] in ETAPES:
            out[c[0]] = (c[1], re.match(r"[A-Z0-9]+", c[2]).group(0), c[6])
    return out
def exceptions12(doc):
    return {tk(c[0]): (c[1], c[2]) for c in lignes(bloc(doc, "### 1.2 "))}
SILOS_MAG = dict(re.findall(r"^  ([a-z-]+): \{\n(?:.*\n)*?    magnet: '([a-z0-9-]+)'", TAXO, re.M))
MESH_SILO = {r: t for r, t in re.findall(r"^  '(/[^']*)': \{[^\n]*topics: \['([a-z-]+)'", MESH, re.M)}
def magnet_attendu(route):
    v = REGR[route]
    for part in v["src"].split(" + "):
        part = part.strip()
        if part.startswith("c:") and os.path.exists("src/content/" + part[2:]):
            d = json.load(open("src/content/" + part[2:]))
            if isinstance(d, dict):
                if d.get("lead_magnet"):
                    return d["lead_magnet"]
                slug = route.rsplit("/", 1)[1]
                if v["type"].startswith("outil") and slug in LM:
                    return slug
                silo = d.get("category") or MESH_SILO.get(route)
                return SILOS_MAG.get(silo) if silo else ("diagnostic-maturite-ia" if v["type"].startswith("hub") else None)
    slug = route.rsplit("/", 1)[1]
    if v["type"].startswith("outil") and slug in LM:
        return slug
    silo = MESH_SILO.get(route)
    return SILOS_MAG.get(silo) if silo else ("diagnostic-maturite-ia" if v["type"].startswith("hub") else None)
def F1(doc):
    c11, x12, e = carte11(doc), exceptions12(doc), []
    for r in pages(doc):
        p = tk(r[0])
        if p not in REGR or not REGR[p]["servie"]:
            if r[4] != "AUCUN":
                e.append(f"{p} non servie : {r[4]} au lieu de AUCUN")
            continue
        att = x12.get(p) or (c11[r[1]][:2] if r[1] in c11 else None)
        if not att:
            e.append(f"{p} : type {r[1]} absent de 1.1"); continue
        if (r[3], r[4].split(":")[0]) != att:
            e.append(f"{p} : {r[3]}, {r[4]} au lieu de {att[0]}, {att[1]}")
    return e
def F2(doc):
    e = []
    for r in pages(doc):
        if r[4].startswith("LEAD"):
            att = magnet_attendu(tk(r[0]))
            if r[4] != f"LEAD:{att}":
                e.append(f"{tk(r[0])} : {r[4]} au lieu de LEAD:{att}")
    return e
def tables_ordre(doc, titre):
    out, cur = [], None
    for l in bloc(doc, titre).splitlines():
        if l.startswith("| Rang |"):
            cur = []; out.append(cur)
        elif cur is not None and re.match(r"^\| \d", l):
            cur.append(cellules(l))
        elif cur is not None and not l.startswith("|"):
            cur = None
    return out
def F3(doc):
    c11, x12, e = carte11(doc), exceptions12(doc), []
    par = collections.defaultdict(lambda: [set(), set()])
    for t, (et, cta, o) in c11.items():
        par[o][0].add(cta); par[o][1].add(cta)
    for p, (et, cta) in x12.items():
        if p in REGR and REGR[p]["type"] in c11:
            par[c11[REGR[p]["type"]][2]][1].add(cta)
    for o, (requis, admis) in sorted(par.items()):
        tabs = tables_ordre(doc, f"### {o} ")
        if not tabs:
            e.append(f"{o} : aucun ordre"); continue
        vus = set()
        for t in tabs:
            der = t[-1]
            codes = set(re.findall(CODES, der[3]))
            if "clôture" not in der[1].lower():
                e.append(f"{o} : dernier rang « {der[1]} » n'est pas une clôture")
            if not codes or not codes <= admis:
                e.append(f"{o} : clôture {sorted(codes)} hors de {sorted(admis)}")
            vus |= codes
        if not (requis - {"AUCUN"}) <= vus:
            e.append(f"{o} : clôtures {sorted(vus)} sans {sorted(requis - vus - {'AUCUN'})}")
    # Exceptions de 1.2 : l'ordre de la page porte une clause qui nomme sa route et son CTA
    for p, (et, cta) in x12.items():
        if cta == "AUCUN" or p not in REGR or not REGR[p]["servie"] or REGR[p]["type"] not in c11:
            continue
        o = ordre_de(doc, p, c11)
        clause_ = [l for l in bloc(doc, f"### {o} ").splitlines() if f"`{p}`" in l and f"`{cta}`" in l]
        if not clause_:
            e.append(f"{p} : exception {cta} sans clause dans l'ordre {o}")
    return e
def ordre_de(doc, p, c11):
    """ordre du type de la page, sauf mention « `p`, ordre N » dans la table de correspondance du chapitre 3"""
    ch = doc[doc.index("\n## 3. "):doc.index("\n### 3.1 ")]
    m = re.search(rf"`{re.escape(p)}`, ordre (\d+\.\d+)", ch)
    return m.group(1) if m else c11[REGR[p]["type"]][2]
# --- Classe G : positions, impressions et comptes recalculés depuis GSC W50 et 1.3
def lignes_corps(doc):
    """lignes du corps jusqu'à l'annexe A, hors blocs de code"""
    out, code = [], False
    for n, l in enumerate(doc[:doc.index("\n## Annexe A")].split("\n"), 1):
        if l.startswith("`" * 3):
            code = not code
        elif not code:
            out.append((n, l))
    return out
def dec(x):
    return float(x.replace(",", "."))
def candidats(l):
    """pages et requêtes nommées sur la ligne : routes et slugs entre backticks, requêtes entre backticks ou guillemets"""
    bt = re.findall(r"`([^`]+)`", l)
    pages_ = {b.rstrip("/") or "/" for b in bt if b.startswith("/")}
    slugs = {b for b in bt if re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)+", b)}
    pages_ |= {p for (p, q) in COUPLES if p.rsplit("/", 1)[-1] in slugs}
    if re.search(r"l'accueil", l):
        pages_.add("/")
    reqs = {b for b in bt if not b.startswith("/") and b not in slugs and ":" not in b
            and not re.search(r"\.(ts|md|json|astro|mjs|py|csv|tsv|txt)$", b)} | set(re.findall(r"«\s*([^«»]+?)\s*»", l))
    return pages_, reqs
RAW = [(pg(r["page"]), r["query"], r["impressions"], r["position"]) for r in GSC]
def explique(l, pos=None, imp=None, entier=False):
    pages_, reqs = candidats(l)
    if not pages_ and not reqs:
        return False
    reqs = {nmots(q) for q in reqs}
    for p, q, i, ps in [(p, q, i, ps) for (p, q), (i, ps) in COUPLES.items()] + RAW:
        if pages_ and p not in pages_:
            continue
        if reqs and nmots(q) not in reqs:
            continue
        if pos is not None and (round(ps) != pos if entier else round(ps + 1e-9, 1) != pos):
            continue
        if imp is not None and i != imp:
            continue
        return True
    return False
SEUIL_IMP = re.compile(r"(moins|seuil|à|de)\s+$")
def G(doc):
    e = []
    for n, l in lignes_corps(doc):
        vus = set()
        # paires (position, impressions) : « position moyenne X, N impressions », « (X, N) », « X, N impression(s) », « X avec N impressions »
        for m in re.finditer(r"(?<![\d,])(\d+(?:,\d)?)(?:,| avec)\s+(\d+)(?: impressions?(?:\(s\))?)?(?=\)|,|\s|$)", l):
            if not (m.group(0).endswith(("impression", "impressions", "impression(s)")) or l[m.end():m.end() + 1] == ")" or "impression" in l[m.end():m.end() + 14]):
                continue
            x, i = m.group(1), int(m.group(2))
            if "," not in x and int(x) > 100:
                continue
            ok_ = explique(l, dec(x), i, entier="," not in x)
            vus |= {m.start(1), m.start(2)}
            if not ok_:
                e.append(f"l.{n} : ({x}, {i}) sans couple GSC nommé sur la ligne")
        # positions seules : nombre décimal à un chiffre après la virgule
        for m in re.finditer(r"(?<![\d,.])(\d{1,2},\d)(?![\d])", l):
            if m.start(1) in vus:
                continue
            if not explique(l, dec(m.group(1))):
                e.append(f"l.{n} : position {m.group(1)} sans couple GSC nommé sur la ligne")
        # impressions seules
        for m in re.finditer(r"(?<![\d,])(\d+) impressions?", l):
            if m.start(1) in vus or SEUIL_IMP.search(l[:m.start(1)][-8:]):
                continue
            if not explique(l, None, int(m.group(1))):
                e.append(f"l.{n} : {m.group(1)} impressions sans couple GSC nommé sur la ligne")
    # couples du top 10 d'une URL d'origine
    for n, l in lignes_corps(doc):
        m = re.search(r"URL d'origine `([^`]+)`.*?\((\d+) couples à 10 impressions au moins\)", l)
        if m:
            k = sum(1 for (p, q), (i, ps) in COUPLES.items() if p == m.group(1) and i >= 10 and ps <= 10)
            if k != int(m.group(2)):
                e.append(f"l.{n} : {m.group(2)} couples écrits, {k} mesurés")
    # comptes par étape de 1.1, recalculés depuis 1.3
    m = re.search(r"Répartition des pages indexables : (.+?)\. Toutes les routes : (.+?)\.", bloc(doc, "### 1.1 "))
    if not m:
        e.append("1.1 : répartition par étape absente")
    else:
        ix = collections.Counter(r[3] for r in pages(doc) if r[2].startswith("oui"))
        tout = collections.Counter(r[3] for r in pages(doc))
        for txt, cpt, nom in ((m.group(1), ix, "indexables"), (m.group(2), tout, "toutes")):
            ecrit = {et: int(v) for et, v in re.findall(r"([a-zéè/ -]+?) (\d+)(?:,|$)", txt.replace(", ", ","))}
            ecrit = {k.strip(", "): v for k, v in ecrit.items()}
            if ecrit != dict(cpt):
                e.append(f"1.1 : répartition {nom} écrite {ecrit} ≠ 1.3 {dict(cpt)}")
    return e
# 4.1 : silos, piliers, money pages, guides et lead magnets égaux à la source
SILOS_DEF = {s: dict(re.findall(r"    (pillar|guide|magnet): '([^']+)'", b)) for s, b in re.findall(r"^  ([a-z-]+): \{\n((?:    .*\n)+?)  \},", TAXO.split("export const SILOS")[1].split("} as const")[0] + "\n", re.M)}
MONEY_EXC = dict(re.findall(r"silo === '([a-z-]+)' \? '(/[^']+)' : def\.pillar", MESH))
def S41(doc):
    e, vus = [], set()
    for c in lignes(bloc(doc, "### 4.1 "), "| "):
        if c[0] in ("Silo", "---") or c[0].startswith("-"):
            continue
        s = c[0]; vus.add(s); d = SILOS_DEF.get(s)
        if not d:
            e.append(f"4.1 : silo {s} absent de SILOS"); continue
        money = MONEY_EXC.get(s, d["pillar"])
        att = [d["pillar"], money, d.get("guide", "aucun"), d["magnet"]]
        ecr = [tk(x) for x in c[1:5]]
        if ecr != att:
            e.append(f"4.1 : {s} écrit {ecr} ≠ source {att}")
    e += [f"4.1 : silo {s} absent" for s in sorted(set(SILOS_DEF) - vus)]
    return e
def M43(doc):
    return [f"4.3 : {tk(r[0])} écrit {r[1]} sources ≠ référence {REF['pages'].get(tk(r[0]))}"
            for r in lignes(bloc(doc, "### 4.3 ")) if not r[1].isdigit() or int(r[1]) != REF["pages"].get(tk(r[0]), -1)]
# --- Lots L et V : prérequis, critères hors design, paires
REGLE_LV = "« un lot de page est à 10/10 quand son lot L et son lot V sont fusionnés et jugés ensemble »"
def CY(doc):
    e, b61, lt = [], bloc(doc, "### 6.1 "), lots(doc)
    if REGLE_LV not in b61:
        e.append("6.1 : règle des lots de page absente")
    paires = {c[0]: c[1] for c in lignes(b61, "| ") if re.fullmatch(r"L\d+[a-z]?", c[0])}
    def crit(s):
        n = set()
        for a, z in re.findall(r"(\d+) à (\d+)", s):
            n |= set(range(int(a), int(z) + 1))
        return n | {int(x) for x in re.findall(r"\d+", re.sub(r"\d+ à \d+", "", s))}
    for k in ("L2", "L3", "L4", "L5", "L6", "L7a", "L7b", "L7c", "L7d", "L7e"):
        if k not in lt:
            e.append(f"{k} absent de 6.2"); continue
        dep = re.findall(r"\b[LPV]\d+[a-z]?\b", lt[k][1])
        e += [f"{k} ne dépend pas de {v}" for v in ("V0", "V1") if v not in dep]
        e += [f"{k} dépend d'un lot V de page ({v})" for v in dep if re.fullmatch(r"V([4-9]|1\d)", v)]
        if crit(lt[k][5]) & {10, 11, 12, 13, 21}:
            e.append(f"{k} vise un critère de design ({lt[k][5]})")
        if k not in paires:
            e.append(f"{k} sans lot V dans la table de 6.1")
        elif f"jugé avec {paires[k]}" not in lt[k][6]:
            e.append(f"{k} : sortie sans « jugé avec {paires[k]} »")
    for p, ls in lt.items():
        if p.startswith("P"):
            for l in re.findall(r"\bL\d+[a-z]?\b", ls[1]):
                if l in paires and paires[l] not in ls[1]:
                    e.append(f"{p} dépend de {l} sans {paires[l]}")
    return e
# --- Classe D : section 7 purgée
GENERIQUES = set("quel quelle quels quelles est peux tu faire puis je chacun sous dans cet ordre une fois liste jour faut il on doit prix montant combien".split())
REPONSES = [(f, n, l) for f in ("docs/state/25-reponses-simon-2026-12-07.md", "docs/state/26-reponses-simon-2026-12-10.md")
            for n, l in enumerate(open(f, encoding="utf-8").read().splitlines(), 1) if re.match(r"\s*- ", l)]
NATURES = {"montant", "accord client", "relecture de PR", "geste dans un compte"}
def N(doc):
    e = []
    for l in chapitre(doc, "## 7. ").splitlines():
        if l.startswith("| ") and not l.startswith("| Nature") and not l.startswith("| ---"):
            c = cellules(l)
            if c[0] not in NATURES:
                e.append(f"section 7 : nature « {c[0]} »")
            if re.search(r"(?i)semrush|ahrefs|désaveu|backlink|noindex|formulaire|J\+3|thérapeute", l):
                e.append(f"section 7 : « {c[1][:40]} » relève de la délégation ou du hors périmètre")
            for qq in re.findall(r"«\s*((?:[^«»]|«[^«»]*»)*?\?)\s*»", c[-1]) or [c[-1]]:
                o = [w for w in pleins(re.sub(r"`[^`]*`", " ", qq)) if w not in GENERIQUES and len(w) >= 4]
                # question de montant : tranchée dès qu'une réponse qui porte un montant en euros partage un mot distinctif
                argent = bool(set(nmots(qq).split()) & {"prix", "montant", "tarif", "tarifs", "combien"})
                for f, n, r in REPONSES:
                    w = set(nmots(r).split())
                    k = [x for x in o if x in w or x.rstrip("s") in w or x + "s" in w]
                    if o and (2 * len(k) >= len(o) or (argent and k and "€" in r)):
                        e.append(f"section 7 : « {qq[:50]} » déjà tranchée ({len(k)}/{len(o)} mots{', montant' if argent else ''}) par {f}:{n} « {r[:70]} »")
                        break
    return e
# --- Classe B : garde d'entrée vide (falsifiée en rejouant la commande sur un texte muté)
def commande(doc):
    m = re.search(r"^    (awk .+)$", bloc(doc, "## Annexe B"), re.M)
    return m.group(1) if m else None
def B(doc):
    c = commande(doc)
    e = [] if c and c.rstrip().endswith("grep -qx 'FIN : code 0'") and "python3 -" in c else ["commande sans garde de ligne finale"]
    return e
def rejouer(doc):
    c = commande(DOC).replace("docs/state/32-strategie.md", "-")
    r = subprocess.run(["bash", "-c", c], input=doc, capture_output=True, text=True, env={**os.environ, "CONTROLE_32_ENFANT": "1"})
    return r.returncode
def S(doc):
    e = []
    for l in chapitre(doc, "## 3. ").splitlines():
        if l.startswith("|") and l.count("|") >= 5:
            e += [t for t in re.findall(r"`([a-z0-9-]+)`", cellules(l)[2]) if t not in SECTIONS]
    return e
def E(doc):
    return ["tiret cadratin"] * doc.count("\u2014")
SOURCE_RAISON = re.compile(r"\bQ\d+\b|\bD\d+ de R1\b|`[^`\s]+:\d+(?:-\d+)?`|\b\d\d-:\d+")
def R(doc):
    faire = [cellules(l)[0] for l in R31.splitlines() if l.startswith("| ") and len(cellules(l)) > 4 and cellules(l)[4] == "à faire"]
    t = [cellules(l) for l in bloc(doc, "### 6.3 ").splitlines() if l.startswith("| ") and not l.startswith(("| Recommandation", "| ---"))]
    have = {c[0] for c in t}
    # ligne « écartée » (29- §4 : déjà faite, à faire ou écartée) : raison non vide (colonne Action) et sourcée (Qn présente dans 25-, Dn de R1 ou citation fichier:ligne)
    raison = [f"{c[0][:40]} : {c[1]} sans raison sourcée" for c in t if c[1] == "écartée"
              and not (re.sub(r"[\W_]+", "", c[3]) and SOURCE_RAISON.search(c[3]) and all(re.search(rf"\bQ{q}\b", R25) for q in re.findall(r"\bQ(\d+)\b", c[3])))]
    return [f for f in faire if f not in have] + raison + ([] if len(faire) == 15 else [f"{len(faire)} recommandations au lieu de 15"])
def X(doc):
    b = corps(doc)
    titres = set(re.findall(r"^#{2,3} (\d+(?:\.\d+)?)[ .]", doc, re.M))
    refs = set(re.findall(r"\bsections? (\d+(?:\.\d+)?)\b", b)) | {r[-1] for r in lignes(bloc(doc, "### 1.1 "), "| ") if re.fullmatch(r"\d+\.\d+", r[-1])}
    refs |= {r[1] for r in lignes(chapitre(doc, "## 3. "), "| ") if re.fullmatch(r"3\.\d+", r[1])}
    lt = set(lots(doc))
    cites = set(re.findall(r"\blots? ((?:L\d+[a-z]?)|(?:P\d+))\b", b))
    for c in lots(doc).values():
        cites |= set(re.findall(r"\b([LP]\d+[a-z]?)\b", c[1]))
    # colonne « Lot » de 6.3 : « écartée », ou au moins un lot, chacun présent en 6.2 (« bloquée » rougit, 29- §4)
    sans = []
    for l in bloc(doc, "### 6.3 ").splitlines():
        if l.startswith("| ") and not l.startswith(("| Recommandation", "| ---")):
            c = cellules(l)
            ls = re.findall(r"\b([LPV]\d+[a-z]?)\b", c[1])
            cites |= set(ls)
            if not ls and c[1] != "écartée":
                sans.append(f"6.3 : {c[0][:40]} sans lot ni statut")
    return [f"section {r} absente" for r in sorted(refs - titres)] + [f"lot {x} absent" for x in sorted(cites - lt)] + sans
# --- Critères 22 et 23 de la section 5 (29-, section 8) : base GSC W50 de la section 2.7
GPQ = json.load(open("docs/seo/data/2026-W50/gsc-performance.json"))["periods"]["last28"]
def cannibalisees(doc):
    # page servie de 1.3 dont la requête principale reçoit des impressions sur une autre page servie (byPageQuery, requête exacte)
    qp = collections.defaultdict(collections.Counter)
    for r in GPQ["byPageQuery"]:
        qp[r["query"]][pg(r["page"])] += r["impressions"]
    srv = lambda u: u in REGR and REGR[u]["servie"]
    out = {}
    for r in pages(doc):
        p, q = tk(r[0]), r[5].strip("« »")
        if r[5] != "-" and srv(p):
            a = {u for u, i in qp.get(q, {}).items() if u != p and i > 0 and srv(u)}
            if a:
                out[p] = a
    return out
def K(doc):
    b = bloc(doc, "### 2.7 ")
    t = {tk(c[0]): {x for x in re.findall(r"`(/[^`]*)`", c[2])} for c in lignes(b)}
    att = cannibalisees(doc)
    e = [f"{p} cannibalisée, absente de 2.7" for p in sorted(set(att) - set(t))] + [f"{p} en 2.7, non cannibalisée" for p in sorted(set(t) - set(att))]
    e += [f"{p} : autres pages écrites {sorted(t[p])} ≠ {sorted(att[p])}" for p in sorted(set(t) & set(att)) if t[p] != att[p]]
    m = re.search(r"### 2\.7 .*\((\d+) pages\)", doc)
    if not m or int(m.group(1)) != len(att):
        e.append(f"compte de l'en-tête 2.7 ({len(att)} mesurées)")
    return e
TRANCHES = ((1, 3), (4, 10), (11, 20))
def tranches_ctr():
    bp = collections.defaultdict(lambda: [0, 0, 0.0])
    for r in GPQ["byPage"]:
        k = bp[pg(r["page"])]; n = k[1] + r["impressions"]
        k[2] = (k[2] * k[1] + r["position"] * r["impressions"]) / n if n else 0; k[0] += r["clicks"]; k[1] = n
    pp, out = set(protegees()), {}
    srv = lambda u: u in REGR and REGR[u]["servie"]
    for a, z in TRANCHES:
        L = [(u, c / i, c, i) for u, (c, i, p) in bp.items() if i > 0 and a - 0.5 <= round(p, 1) < z + 0.5]
        v = sorted(x[1] for x in L)
        med = v[len(v) // 2] if len(v) % 2 else sum(v[len(v) // 2 - 1:len(v) // 2 + 1]) / 2
        sous = sorted(u for u, ctr, c, i in L if ctr < med and u not in pp)
        # règle de repli de 29-:46 : médiane nulle dans une tranche de 1 à 10 : au moins 50 impressions, aucun clic
        repli = sorted(u for u, ctr, c, i in L if med == 0 and z <= 10 and i >= 50 and c == 0 and u not in pp)
        out[(a, z)] = (len(L), med, sous, {u: bp[u] for u in sous + repli if srv(u)})
    return out
def Z(doc):
    b, e = bloc(doc, "### 2.8 "), []
    vis = {}
    for (a, z), (n, med, sous, d) in tranches_ctr().items():
        vis.update(d)
        m = re.search(rf"tranche {a} à {z} : (\d+) pages, médiane ([\d,]+) %, (\d+) pages? sous la médiane hors pages protégées", b)
        if not m or int(m.group(1)) != n or abs(dec(m.group(2)) - round(med * 100, 2)) > 1e-9 or int(m.group(3)) != len(sous):
            e.append(f"tranche {a} à {z} : {n} pages, médiane {round(med * 100, 2)} %, {len(sous)} sous la médiane mesurées")
    t = {tk(c[0]): c for c in lignes(b)}
    lt = lots(doc)
    e += [f"{u} désignée, absente de 2.8" for u in sorted(set(vis) - set(t))] + [f"{u} en 2.8, non désignée" for u in sorted(set(t) - set(vis))]
    for u in sorted(set(t) & set(vis)):
        c = t[u]
        if c[1] != str(vis[u][1]) or c[2] != str(vis[u][0]):
            e.append(f"{u} : {c[1]} impressions et {c[2]} clics écrits, {vis[u][1]} et {vis[u][0]} mesurés")
        if not re.fullmatch(r"P[1-5]", c[3]) or c[3] not in lt:
            e.append(f"{u} : lot {c[3]!r}")
    m = re.search(r"### 2\.8 .*\((\d+) pages\)", doc)
    if not m or int(m.group(1)) != len(vis):
        e.append(f"compte de l'en-tête 2.8 ({len(vis)} mesurées)")
    return e
def O(doc):
    # critère 12 : tout organism de la colonne « Type de section » du chapitre 3 a son exemption (ligne 12 de la section 5)
    ch = doc[doc.index("\n## 3. "):doc.index("\n### 3.16 ")]
    cites = {m for l in ch.splitlines() if re.match(r"^\| \d", l) for m in re.findall(r"organism ([A-Z][A-Za-z]+)", cellules(l)[2])}
    l12 = [l for l in chapitre(doc, "## 5. ").splitlines() if l.startswith("| 12 |")]
    ex = dict(re.findall(r"organism ([A-Z][A-Za-z]+) \(([^)]*)\)", l12[0])) if l12 else {}
    return ([f"organism {o} au chapitre 3 sans exemption au critère 12" for o in sorted(set(cites) - set(ex))]
            + [f"exemption de {o} sans comportement (formulaire, réservation, calendrier)" for o, r in ex.items() if not re.search(r"formulaire|réservation|calendrier", r)])
SITEMAP = "/Users/simonberos/waimia-web/.worktrees/audit-visuel/dist/client/sitemap-0.xml"
def servies_source():
    # repli sans build : JSON de src/content sans noindex, route déduite du préfixe que le registre donne à leur dossier ;
    # une route que le registre dit non servie, filtrée ou listée (raisons que les JSON ne portent pas) garde ce statut ;
    # un « noindex dans la source » est vérifié sur le JSON
    pref = collections.defaultdict(set)
    for p, v in REGR.items():
        srcs = [x.strip()[2:] for x in v["src"].split(" + ") if x.strip().startswith("c:")]
        if len(srcs) == 1 and p.endswith("/" + os.path.splitext(os.path.basename(srcs[0]))[0]):
            pref[os.path.dirname(srcs[0])].add(p[:p.rindex("/") + 1])
    for p, v in REGR.items():
        for x in v["src"].split(" + "):
            x = x.strip()
            if x.startswith("c:") and len(pref[os.path.dirname(x[2:])]) == 1:
                if next(iter(pref[os.path.dirname(x[2:])])) + os.path.splitext(os.path.basename(x[2:]))[0] != p:
                    pref[os.path.dirname(x[2:])].add("irrégulier")
    vus, champ = set(), set()
    for d, ps in pref.items():
        if len(ps) != 1 or ps == {"/"}:
            continue
        for f in sorted(os.listdir("src/content/" + d)):
            if f.endswith(".json") and not f.startswith("_") and f != "index.json":
                j = json.load(open(f"src/content/{d}/{f}", encoding="utf-8"))
                r = next(iter(ps)) + f[:-5]
                champ.add(r)
                connue = r in REGR and REGR[r]["ix"].startswith(("non (non servie", "non (exclue du sitemap", "non (listée dans NOINDEX_SITEMAP_PATHS"))
                if not (j.get("seo") or {}).get("noindex") and not j.get("noindex") and not j.get("draft") and r not in REDIR and not connue:
                    vus.add(r)
    return vus, champ
def SM(doc, oui=None, repli=False):
    # sitemap servi = lignes « oui » du registre ; sans sitemap, repli sur src/content (pages bespoke hors champ)
    oui = oui if oui is not None else {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui")}
    if os.path.exists(SITEMAP) and not repli and os.environ.get("CONTROLE_32_REPLI") != "1":
        vus = {pg(u) for u in re.findall(r"<loc>([^<]+)</loc>", open(SITEMAP, encoding="utf-8").read())}
        champ = vus | oui
    else:
        vus, champ = servies_source()
    return [f"{p} servie, absente des lignes « oui » du registre" for p in sorted(vus - oui)] + [f"{p} « oui » au registre, non servie" for p in sorted((oui & champ) - vus)]
CONTROLES = [("P1", "une ligne par route, statut du registre", P1), ("P2", "une étape parmi cinq", P2), ("P3", "non servie = hors funnel", P3),
             ("P4", "CTA principal accordé à l'étape", P4), ("P5", "lead magnet existant", P5), ("P6", "requête principale de 1.3 recalculée", P6),
             ("Q1", "chaque requête une fois, action selon keywords.json", Q1), ("Q2", "cible servie, indexable, dans le funnel", Q2), ("Q3", "aucune collision hors liste", Q3),
             ("Q4", "page indexable : requête ou « aucune »", Q4), ("Q5", "pages protégées gardées", Q5),
             ("Q6", "aucun départ depuis un top 10 protégé", Q6), ("Q7", "couples du top 10 gardés", Q7),
             ("Q8", "top 10 GSC des protégées en 2.2", Q8), ("V", "volumes égaux à leur source", V),
             ("W", "mots pleins sur la cible, ou lot nommé", W), ("L", "chaque lot dépend de L0", L),
             ("M", "4.3 : trois sources indexables", M), ("T", "3.17 = types jamais utilisés posés", T), ("C", "comptes écrits = comptes", C),
             ("H", "héritière d'une 301 du top 10 protégée", H_), ("CITE", "citations : fichier, ligne, texte, date, ID", CITE),
             ("F1", "étape et CTA du type écrit en 1.3, selon 1.1 et 1.2", F1), ("F2", "lead magnet = celui du silo", F2),
             ("F3", "clôtures d'un ordre couvrent les CTA de ses types", F3), ("N", "section 7 : extérieur réel seulement", N),
             ("B", "garde d'entrée vide dans la commande", B),
             ("G", "positions, impressions et comptes par étape recalculés", G),
             ("CY", "lots L et V : prérequis et paires", CY),
             ("G41", "4.1 égale à SILOS et MONEY_PAGE", S41), ("G43", "4.3 : sources aujourd'hui = référence", M43),
             ("A", "décisions de l'annexe A (A-D1 à A-D44)", A), ("S", "sections citées existantes", S), ("E", "aucun tiret cadratin", E),
             ("R", "15 recommandations, raison sourcée", R), ("X", "renvois de sections et de lots, colonne Lot", X),
             ("O", "organisms du chapitre 3 exemptés (critère 12)", O), ("SM", "sitemap d'audit-visuel = registre", SM),
             ("SMr", "repli src/content = registre", lambda d: SM(d, repli=True)),
             ("K", "2.7 : cannibalisation GSC W50 recalculée", K), ("Z", "2.8 : CTR par tranche et pages désignées W50", Z)]
def ligne_de(doc, titre, pred):
    for l in bloc(doc, titre).splitlines():
        if pred(l):
            return l
    raise SystemExit(f"mutation : ligne introuvable dans {titre}")
def remplacer(doc, old, new):
    return doc.replace(old, new, 1)
def m_dup(titre):
    def f(doc):
        l = ligne_de(doc, titre, lambda l: l.startswith("| `"))
        return remplacer(doc, l, l + "\n" + l)
    return f
def m_ligne(titre, pred, old, new):
    def f(doc):
        l = ligne_de(doc, titre, pred)
        assert old in l, (titre, old)
        return remplacer(doc, l, l.replace(old, new, 1))
    return f
def m_req(q, old, new):
    return m_ligne("### 2.2 ", lambda l: l.startswith(f"| `{q}` |"), old, new)
def m_cellule(titre, debut, i, val):
    def f(doc):
        l = ligne_de(doc, titre, lambda l: l.startswith(debut))
        c = cellules(l)
        c[i] = val
        return remplacer(doc, l, "| " + " | ".join(c) + " |")
    return f
def m_suppr(titre, pred):
    def f(doc):
        l = ligne_de(doc, titre, pred)
        return remplacer(doc, l + "\n", "")
    return f
def m_ajout_req(doc):
    l = ligne_de(doc, "### 2.2 ", lambda l: l.startswith("| `agence ia pme` |"))
    return remplacer(doc, l, l + "\n| `pme agence ia` | n.m. | `/services` | ajouter | - | essai |")
def m_doublon_autre_cible(doc):
    l = ligne_de(doc, "### 2.2 ", lambda l: l.startswith("| `agence ia` |"))
    return remplacer(doc, l, l + "\n" + l.replace("| `/` |", "| `/services` |", 1))
FALSIFICATIONS = [
    ("F1", "route doublée dans 1.3", "P1", m_dup("### 1.3 ")),
    ("F2", "route non servie mise en découverte", "P3", m_ligne("### 1.3 ", lambda l: "| non servie | hors funnel |" in l, "| hors funnel |", "| découverte |")),
    ("F3", "page de découverte avec CTA AUDIT", "P4", m_ligne("### 1.3 ", lambda l: "| découverte | LEAD:" in l, "| LEAD:", "| AUDIT | x")),
    ("F4", "lead magnet inexistant", "P5", m_ligne("### 1.3 ", lambda l: "LEAD:diagnostic-maturite-ia" in l, "LEAD:diagnostic-maturite-ia", "LEAD:inexistant")),
    ("F5", "requête doublée vers une autre cible", "Q1", m_doublon_autre_cible),
    ("F6", "cible remplacée par une URL redirigée", "Q2", m_req("agence ia", "| `/` |", "| `/blog/claude-extension-chrome` |")),
    ("F7", "requête quasi identique sur une autre page", "Q3", m_ajout_req),
    ("F8", "« aucune » retirée pour /cgv", "Q4", m_suppr("### 2.4 ", lambda l: l.startswith("| `/cgv` |"))),
    ("F9", "requête principale d'une page protégée déplacée", "Q5", m_req("agence automatisation", "| `/services/systemes-operationnels-ia` |", "| `/services/automatisations` |")),
    ("F10", "requête retirée à une page protégée du top 10", "Q6", m_req("claude pro vs team", "| `/blog/claude-pro-vs-team` | garder | - |", "| `/blog/claude-max-pme` | recibler | `/blog/claude-pro-vs-team` |")),
    ("F11", "couple du top 10 sous le seuil déplacé", "Q7", m_req("chatgpt vs claude", "| `/ressources/comparatifs/claude-vs-chatgpt-pme` |", "| `/ressources/guides/claude-ia` |")),
    ("F12", "« agence automatisation ia » reciblée", "A:A-D1", m_req("agence automatisation ia", "| `/services/systemes-operationnels-ia` |", "| `/services/automatisations` |")),
    ("F13", "garantie ajoutée aux offres de la LP", "A:A-D7", m_ligne("### 3.9 ", lambda l: l.startswith("| 6 | Offres |"), "`pricing-cards`", "`pricing-cards`, `guarantee-block`")),
    ("F14", "tiret cadratin ajouté", "E", lambda doc: doc + "\u2014"),
    ("F15", "type de section inexistant", "S", m_ligne("### 3.5 ", lambda l: "`hero-sector`" in l, "`hero-sector`", "`hero-inexistant`")),
    ("F16", "recommandation retirée du rattachement", "R", m_suppr("### 6.3 ", lambda l: l.startswith("| A01 "))),
    ("F17", "renvoi vers une section absente", "X", lambda doc: remplacer(doc, "(section 2.3)", "(section 2.9)")),
    ("F18", "prix inventé dans le texte", "A:A-D11", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nPrix : 1 234 €.\n\n## 1. Carte du funnel")),
    ("F19", "volume faux : « agence ia » à 99 999", "V", m_cellule("### 2.2 ", "| `agence ia` |", 1, "99 999")),
    ("F20", "requête envoyée vers /mentions-legales", "Q2", m_cellule("### 2.2 ", "| `agence ia france` |", 2, "`/mentions-legales`")),
    ("F21", "requête principale inventée dans 1.3", "P6", m_cellule("### 1.3 ", "| `/tarifs` |", 5, "« agence tarif imaginaire »")),
    ("F22", "LP : nom, téléphone, budget, phrase gardée", "A:A-D8", m_ligne("### 3.9 ", lambda l: l.startswith("| 13 | Formulaire"), "Champs : e-mail professionnel, entreprise.", "Champs : nom, téléphone, budget.")),
    ("F23", "marque « à écrire » retirée", "W", m_ligne("### 2.2 ", lambda l: l.startswith("| `automatisation vocale par ia"), " ; à écrire au lot P2 (mots absents de la page)", "")),
    ("F24", "couple du top 10 retiré de 2.2", "Q8", m_suppr("### 2.2 ", lambda l: l.startswith("| `agence llm strasbourg` |"))),
    ("F25", "lot sans dépendance à L0", "L", m_cellule("### 6.2 ", "| L2 |", 1, "-")),
    ("F26", "« claude team » envoyée vers le blog", "A:A-D31", m_cellule("### 2.2 ", "| `claude team` |", 2, "`/blog/claude-pro-vs-team`")),
    ("F27", "implantation à deux sources en 4.3", "M", m_ligne("### 4.3 ", lambda l: l.startswith("| `/implantations/lille` |"), ", `/implantations/bordeaux`", "")),
    ("F28", "ligne retirée de 3.17", "T", m_suppr("### 3.17 ", lambda l: l.startswith("| `welcome-section` |"))),
    ("F29", "clause D29 retirée de 3.6", "A:A-D35", m_ligne("### 3.6 ", lambda l: l.startswith("| 2 | Réponse |"), "se fait à distance depuis Bordeaux", "se fait depuis Bordeaux")),
    ("F30", "requête ajoutée aux thérapeutes", "A:A-D29", m_cellule("### 2.2 ", "| `agence ia france` |", 2, "`/secteurs/therapeutes`")),
    ("F31", "D30 retirée de la ligne actualité", "A:A-D36", m_ligne("### 1.1 ", lambda l: l.startswith("| actualité |"), "(D30 de R1)", "")),
    ("F32", "« agence ia toulouse » envoyée à Lille", "W", m_req("agence ia toulouse", "| `/implantations/toulouse` |", "| `/implantations/lille` |")),
    ("F33", "volume ajouté faux : anthropic academy 2 500", "V", m_cellule("### 2.2 ", "| `anthropic academy` |", 1, "2\u202f500")),
    ("F34", "citation de la mauvaise ligne (25-:39 → :40)", "CITE", lambda doc: remplacer(doc, "(Q33, `25-reponses-simon-2026-12-07.md:39`), au lot P2", "(Q33, `25-reponses-simon-2026-12-07.md:40`), au lot P2")),
    ("F35", "volume attribué à une ligne qui ne le porte pas", "V", m_req("prix claude", "31-:39, 31-:131", "31-:92")),
    ("F36", "décision datée sans source qui la contient", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nRègle : décision du 29/02 (`docs/seo/journal.md:2983`).\n\n## 1. Carte du funnel")),
    ("F37", "ID de R1 inexistant", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nVoir D77 de R1.\n\n## 1. Carte du funnel")),
    ("F38", "étape de 1.3 contraire au type", "F1", m_ligne("### 1.3 ", lambda l: l.startswith("| `/secteurs/batiment` |"), "| considération | AUDIT |", "| découverte | LEAD:calculateur-roi-ia |")),
    ("F39", "lead magnet d'un autre silo", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/claude-ia` |"), "LEAD:guide-achat-claude-pme", "LEAD:charte-ia-entreprise")),
    ("F40", "clôture du guide retirée", "F3", m_suppr("### 3.10 ", lambda l: l.startswith("| 12 | Clôture |"))),
    ("F41", "clôture du secteur vers LEAD", "F3", m_ligne("### 3.5 ", lambda l: l.startswith("| 14 | Clôture |"), "`AUDIT`", "`LEAD`")),
    ("F42", "remerciement en AUCUN", "P4", m_ligne("### 1.3 ", lambda l: l.startswith("| `/bienvenue/contact` |"), "| APPEL15 |", "| AUCUN |")),
    ("F43", "question Semrush ajoutée en section 7", "N", lambda doc: remplacer(doc, "| accord client |", "| accès | export Semrush | volumes | « Peux-tu exporter Semrush ? » |\n| accord client |")),
    ("F44", "héritière d'une 301 retirée de 2.6", "H", m_suppr("### 2.6 ", lambda l: l.startswith("| `/ressources/guides/claude-in-chrome-entreprise` |"))),
    ("F45", "requête du top 10 de l'URL redirigée retirée", "Q8", m_suppr("### 2.2 ", lambda l: l.startswith("| `extension claude chrome` |"))),
    ("F46", "lot L4 sans la PR #339", "L", m_cellule("### 6.2 ", "| L4 |", 1, "L0, L9a, L9b, L9c")),
    ("F47", "section Claude ajoutée à l'accueil", "A:A-D9", lambda doc: remplacer(doc, "| 3 | Preuve | `case-card-grid` | Cas clients avec accord", "| 2 bis | Claude | `feature-zigzag` | À ajouter : une section Claude. |\n| 3 | Preuve | `case-card-grid` | Cas clients avec accord")),
    ("F48", "compte H1 faux dans 2.4", "C", lambda doc: remplacer(doc, "(28 lignes, contrôle C)", "(23 lignes, contrôle C)")),
    ("F49", "marqueur de début renommé : bloc extrait vide", "RUN", lambda doc: remplacer(doc, "\n<!-- controle:debut -->\n", "\n<!-- controle:début -->\n")),
    ("F50", "ligne finale du code retirée", "RUN", lambda doc: remplacer(doc, '    print(f"FIN : code {code}")\n', "")),
    ("F54", "« price lovable » sans lot : mots seulement dans faq_en", "W", lambda doc: remplacer(doc, " ; à écrire au lot P3 (mots absents de la page) : prix de Lovable", " : prix de Lovable")),
    ("F55", "question tranchée par Q1 ajoutée en section 7", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| montant | secteurs | pages secteurs | « Faut-il réécrire tous les secteurs ? » |\n| geste dans un compte |")),
    ("F56", "position de 2.6 modifiée (« claude ia » 7,3 → 4,3)", "G", lambda doc: remplacer(doc, "| « claude ia » | 7,3 |", "| « claude ia » | 4,3 |")),
    ("F57", "position de 2.3 modifiée (25,5 → 15,5)", "G", lambda doc: remplacer(doc, "`/blog/application-metier-exemples-pme` (25,5, 491)", "`/blog/application-metier-exemples-pme` (15,5, 491)")),
    ("F58", "position en prose modifiée (Toulouse 59,2 → 19,2)", "G", lambda doc: remplacer(doc, "position moyenne 59,2, 223 impressions", "position moyenne 19,2, 223 impressions")),
    ("F59", "impressions modifiées en 2.2 (20 → 21)", "G", lambda doc: remplacer(doc, "position moyenne 9,1, 20 impressions", "position moyenne 9,1, 21 impressions")),
    ("F60", "compte par étape de 1.1 modifié (203 → 193)", "G", lambda doc: remplacer(doc, "indexables : découverte 203", "indexables : découverte 193")),
    ("F61", "lead magnet de 4.1 modifié (claude)", "G41", lambda doc: remplacer(doc, "| `/services/integration-claude` | `/ressources/guides/claude-ia` | `guide-achat-claude-pme` |", "| `/services/integration-claude` | `/ressources/guides/claude-ia` | `charte-ia-entreprise` |")),
    ("F62", "compte de sources de 4.3 modifié (/agence 0 → 3)", "G43", lambda doc: remplacer(doc, "| `/agence` | 0 | - |", "| `/agence` | 3 | - |")),
    ("F63", "code retiré de la clause d'exception de 3.10", "F3", lambda doc: remplacer(doc, "clôt par `footer-cta-band` avec `AUDIT` au rang 12", "clôt par `footer-cta-band` au rang 12")),
    ("F64", "L5 sans V1", "CY", lambda doc: remplacer(doc, "| L5 | L0, V0, V1, L9e, #339", "| L5 | L0, V0, L9e, #339")),
    ("F65", "L3 jugé sur le design (critère 12) avant V5", "CY", lambda doc: remplacer(doc, "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 |", "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 12, 17 |")),
    ("F66", "P2 sans le lot V de L6", "CY", lambda doc: remplacer(doc, "V6, V7, V10 (jugés avec leurs lots L)", "V6, V10 (jugés avec leurs lots L)")),
    ("F67", "prix inventé dans l'option des mini-outils", "A:A-D11", lambda doc: remplacer(doc, "le palier de 19 à 49 €", "le palier de 19 à 79 €")),
    ("F68", "position sur une ligne sans page : ancre de page retirée (Toulouse)", "G", lambda doc: remplacer(doc, "- Toulouse (`/implantations/toulouse`) : « agence spécialisée en automatisation make à toulouse » (90, priorité 2 dans `keywords.json`) devient secondaire ; la requête principale est « agence ia toulouse » (210, position moyenne 59,2", "- Toulouse : la requête principale est « agence ia toulouse » (210, position moyenne 58,2")),
    ("F69", "compte de l'en-tête 1.3 modifié", "C", lambda doc: remplacer(doc, "### 1.3 Place de chaque page (396 lignes)", "### 1.3 Place de chaque page (395 lignes)")),
    ("F70", "compte de types de l'introduction modifié", "C", lambda doc: remplacer(doc, "(396 lignes, 27 types", "(396 lignes, 28 types")),
    ("F51", "décision du 6/12 citée sur la ligne voisine", "CITE", lambda doc: remplacer(doc, "(annexe M, `21-goal-seo-geo-registre.md:79`) :", "(annexe M, `21-goal-seo-geo-registre.md:78`) :")),
    ("F52", "renvoi ancré décalé d'une ligne (26-:10 → :9)", "CITE", lambda doc: remplacer(doc, "(« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`)", "(« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:9`)")),
    ("F53", "ancre retirée d'un renvoi à 29-", "CITE", lambda doc: remplacer(doc, "(« Débordement horizontal sur tout le build, aux deux tailles », `29-goal-excellence-pages.md:97`)", "(`29-goal-excellence-pages.md:97`)")),
    ("F71", "guide servi retiré des « oui » du registre (en mémoire)", "SMa", lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F72", "même retrait, repli src/content forcé", "SMb", lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F73", "page noindex de la source marquée « oui » (repli)", "SMc", lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F74", "ligne « garder » vers une autre cible que keywords.json", "Q1", m_req("freelance ia", "| `/services/consultant-ia-claude` |", "| `/services/automatisations` |")),
    ("F75", "volume d'une source remplacé par n.m.", "V", m_req("agence llm strasbourg", "| 140 |", "| n.m. |")),
    ("F76", "question de montant tranchée par Q25 ajoutée en section 7", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| montant | prix du sprint des landings | offres des LP (L7b) | « Quel montant de sprint afficher sur les landings ? » |\n| geste dans un compte |")),
    ("F77", "offres Anthropic ajoutées à l'accueil", "A:A-D9", lambda doc: remplacer(doc, "| 9 | Clôture | `footer-cta-band` |", "| 8 bis | Modèles | `offer-rail` | Offres Anthropic mises en avant sur l'accueil. |\n| 9 | Clôture | `footer-cta-band` |")),
    ("F78", "compte de « à distance » faux pour Toulouse", "A:A-D35", lambda doc: remplacer(doc, "« à distance » 16, 10 et 11 fois", "« à distance » 26, 10 et 11 fois")),
    ("F79", "organism Hero remis à l'accueil", "O", m_ligne("### 3.1 ", lambda l: l.startswith("| 1 | Accroche |"), "| `hero-home` |", "| organism Hero |")),
    ("F80", "exemption sans comportement", "O", lambda doc: remplacer(doc, "organism ContactForm (formulaire de `/contact`)", "organism ContactForm (présentation)")),
    ("F81", "requête principale inventée en colonne 2 de 2.6", "Q5", lambda doc: remplacer(doc, "| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » |", "| `/blog/questionnaire-securite-ia` | « questionnaire ia inventé » |")),
    ("F82", "compte des indexables de la section 0 faux", "C", lambda doc: remplacer(doc, "dont 339 indexables", "dont 340 indexables")),
    ("F83", "compte des requêtes en attente faux", "C", lambda doc: remplacer(doc, "149 ajoutées, dont 12 en attente", "149 ajoutées, dont 13 en attente")),
    ("F84", "fourchette des mini-outils présentée comme retenue", "A:A-D11", lambda doc: remplacer(doc, "le palier de 19 à 49 € est une proposition de Claude, pas un prix de Simon (« la fourchette de 19 à 49 € est une proposition de Claude, à fixer après mesure du coût réel », `25-reponses-simon-2026-12-07.md:49`)", "le palier de 19 à 49 € est retenu")),
    ("F85", "page protégée par requête suivie retirée de 2.6", "Q5", m_suppr("### 2.6 ", lambda l: l.startswith("| `/ressources/guides/claude-cowork` |"))),
    ("F87", "statut d'indexation de 1.3 contraire au registre", "P1", m_ligne("### 1.3 ", lambda l: l.startswith("| `/blog/questionnaire-securite-portail-achat` |"), "| oui |", "| inconnu |")),
    ("F86", "exception du couple « n8n prix » retirée", "Q8", m_suppr("### 2.6 ", lambda l: l.startswith("- exception top 10 `n8n prix`"))),
    ("F88", "raison vidée sur une ligne écartée de 6.3", "R", m_cellule("### 6.3 ", "| P05 M9 |", 3, "-")),
    ("F89", "lot inexistant dans la colonne Lot de 6.3", "X", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "P42")),
    ("F90", "nombre de deux chiffres faux sur sa ligne citée (88 → 87)", "CITE", lambda doc: remplacer(doc, "Sur les 88 types jamais utilisés sur 225", "Sur les 87 types jamais utilisés sur 225")),
    ("F91", "D23 retirée du lot L13", "A:A-D44", lambda doc: remplacer(doc, "(D23 de R1, tenue)", "(tenue)")),
    ("F92", "page cannibalisée retirée de 2.7", "K", m_suppr("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"))),
    ("F93", "compte de la tranche 4 à 10 modifié", "Z", lambda doc: remplacer(doc, "tranche 4 à 10 : 100 pages", "tranche 4 à 10 : 90 pages")),
    ("F94", "nombre suivi d'une virgule faux sur sa ligne citée (70 → 71)", "CITE", m_req("claude teams plan", "son volume 70, 31-:77", "son volume 71, 31-:77")),
    ("F96", "page désignée retirée de 2.8", "Z", m_suppr("### 2.8 ", lambda l: l.startswith("| `/ressources/comparatifs/mistral-vs-claude-pme` |"))),
    ("F97", "impressions d'une page désignée modifiées (65 → 56)", "Z", m_cellule("### 2.8 ", "| `/blog/connecter-claude-wordpress-shopify-mcp` |", 1, "56")),
    ("F98", "étape hors des cinq en 1.3", "P2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/secteurs/batiment` |"), "| considération |", "| réflexion |")),
    ("F99", "lot inexistant cité dans le corps (P42)", "X", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nVoir le lot P42.\n\n## 1. Carte du funnel")),
    ("F100", "« J+3 » dans la colonne Pages de L7c", "A:A-D40", m_ligne("### 6.2 ", lambda l: l.startswith("| L7c |"), "`/audit-ia-pme` |", "`/audit-ia-pme` (relance J+3) |")),
    ("F101", "question de la section 7 tranchée par une sous-puce de 25- (OmniaKey)", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| accord client | x | y | « Peut-on revendre un accès brut aux LLM, sur le modèle d'OmniaKey ? » |\n| geste dans un compte |")),
    ("F102", "raison sourcée par une question absente de 25- (Q999)", "R", m_cellule("### 6.3 ", "| P05 M9 |", 3, "Ahrefs non fourni (Q999)")),
    ("F103", "ligne de 6.3 en « bloquée »", "X", m_cellule("### 6.3 ", "| P05 M9 |", 1, "bloquée")),
    ("F95", "critère de design (21) visé par un lot L", "CY", lambda doc: remplacer(doc, "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 |", "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17, 21 |")),
]
if __name__ == "__main__":
    echecs = 0
    fn = dict((i, f) for i, _, f in CONTROLES)
    fn["RUN"] = lambda d: [f"commande : code {rejouer(d)}"] if rejouer(d) != 0 else []
    OUI = {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui")}
    fn["SMa"] = lambda d: SM(d, oui=OUI - {"/ressources/guides/ia-image-entreprise"})
    fn["SMb"] = lambda d: SM(d, oui=OUI - {"/ressources/guides/ia-image-entreprise"}, repli=True)
    fn["SMc"] = lambda d: SM(d, oui=OUI | {"/demonstrations/site-web-intelligent"}, repli=True)
    enfant = os.environ.get("CONTROLE_32_ENFANT") == "1"
    for i, lib, f in CONTROLES:
        e = f(DOC)
        echecs += bool(e)
        print(f"{i:3} {lib:42} {'OK' if not e else 'ÉCHEC'}{'' if not e else ' : ' + '; '.join(map(str, e[:5]))}")
    rouges = 0
    for i, lib, vise, mut in ([] if enfant else FALSIFICATIONS):
        ctrl, _, ident = vise.partition(":")
        d2 = mut(DOC)
        e = fn[ctrl](d2) if d2 != DOC else []
        rouge = (ident in e) if ident else bool(e)
        rouges += rouge
        print(f"{i:3} {lib:44} → {vise:8} {'rougit' if rouge else 'RESTE VERT'}{(' : ' + str(ident or e[0])[:66]) if rouge else ''}")
    nf = 0 if enfant else len(FALSIFICATIONS)
    print(f"Contrôles : {len(CONTROLES) - echecs}/{len(CONTROLES)} verts. Falsifications : {rouges}/{nf} rougissent.")
    print("À corriger au lot L0 (sources contraires aux décisions du 10/12) : landing.ts cite « garantie » "
          f"{len(re.findall(r'[Gg]arantie', LANDING))} fois et « choix fermés » {LANDING.count('choix fermés')} fois.")
    code = 0 if echecs == 0 and rouges == nf else 1
    print(f"FIN : code {code}")
    sys.exit(code)
```
<!-- controle:fin -->

Sorties du 11/12/2026 :

<!-- sorties:debut -->
```text
P1  une ligne par route, statut du registre    OK
P2  une étape parmi cinq                       OK
P3  non servie = hors funnel                   OK
P4  CTA principal accordé à l'étape            OK
P5  lead magnet existant                       OK
P6  requête principale de 1.3 recalculée       OK
Q1  chaque requête une fois, action selon keywords.json OK
Q2  cible servie, indexable, dans le funnel    OK
Q3  aucune collision hors liste                OK
Q4  page indexable : requête ou « aucune »     OK
Q5  pages protégées gardées                    OK
Q6  aucun départ depuis un top 10 protégé      OK
Q7  couples du top 10 gardés                   OK
Q8  top 10 GSC des protégées en 2.2            OK
V   volumes égaux à leur source                OK
W   mots pleins sur la cible, ou lot nommé     OK
L   chaque lot dépend de L0                    OK
M   4.3 : trois sources indexables             OK
T   3.17 = types jamais utilisés posés         OK
C   comptes écrits = comptes                   OK
H   héritière d'une 301 du top 10 protégée     OK
CITE citations : fichier, ligne, texte, date, ID OK
F1  étape et CTA du type écrit en 1.3, selon 1.1 et 1.2 OK
F2  lead magnet = celui du silo                OK
F3  clôtures d'un ordre couvrent les CTA de ses types OK
N   section 7 : extérieur réel seulement       OK
B   garde d'entrée vide dans la commande       OK
G   positions, impressions et comptes par étape recalculés OK
CY  lots L et V : prérequis et paires          OK
G41 4.1 égale à SILOS et MONEY_PAGE            OK
G43 4.3 : sources aujourd'hui = référence      OK
A   décisions de l'annexe A (A-D1 à A-D44)     OK
S   sections citées existantes                 OK
E   aucun tiret cadratin                       OK
R   15 recommandations, raison sourcée         OK
X   renvois de sections et de lots, colonne Lot OK
O   organisms du chapitre 3 exemptés (critère 12) OK
SM  sitemap d'audit-visuel = registre          OK
SMr repli src/content = registre               OK
K   2.7 : cannibalisation GSC W50 recalculée   OK
Z   2.8 : CTR par tranche et pages désignées W50 OK
F1  route doublée dans 1.3                       → P1       rougit : / en double
F2  route non servie mise en découverte          → P3       rougit : /services/branding non servie hors du « hors funnel »
F3  page de découverte avec CTA AUDIT            → P4       rougit : /ressources/guides/agent-ia-definition : AUDIT contraire à découve
F4  lead magnet inexistant                       → P5       rougit : /ressources/guides/aides-financement-projet-ia : lead magnet incon
F5  requête doublée vers une autre cible         → Q1       rougit : « agence ia » 2 fois
F6  cible remplacée par une URL redirigée        → Q2       rougit : « agence ia » vise /blog/claude-extension-chrome
F7  requête quasi identique sur une autre page   → Q3       rougit : collision « agence pme » : ['/', '/services']
F8  « aucune » retirée pour /cgv                 → Q4       rougit : /cgv sans requête ni « aucune »
F9  requête principale d'une page protégée déplacée → Q5       rougit : /services/systemes-operationnels-ia : colonne 2 de 2.6 « agence au
F10 requête retirée à une page protégée du top 10 → Q6       rougit : « claude pro vs team » quitte /blog/claude-pro-vs-team, dans le to
F11 couple du top 10 sous le seuil déplacé       → Q7       rougit : « chatgpt vs claude » quitte /ressources/comparatifs/claude-vs-cha
F12 « agence automatisation ia » reciblée        → A:A-D1   rougit : A-D1
F13 garantie ajoutée aux offres de la LP         → A:A-D7   rougit : A-D7
F14 tiret cadratin ajouté                        → E        rougit : tiret cadratin
F15 type de section inexistant                   → S        rougit : hero-inexistant
F16 recommandation retirée du rattachement       → R        rougit : A01 / A08 K.3.2 « agent ia gratuit »
F17 renvoi vers une section absente              → X        rougit : section 2.9 absente
F18 prix inventé dans le texte                   → A:A-D11  rougit : A-D11
F19 volume faux : « agence ia » à 99 999         → V        rougit : « agence ia » : 99 999 au lieu de 2400 (keywords.json)
F20 requête envoyée vers /mentions-legales       → Q2       rougit : « agence ia france » vise /mentions-legales
F21 requête principale inventée dans 1.3         → P6       rougit : /tarifs : « agence tarif imaginaire » au lieu de « tarif agence ia
F22 LP : nom, téléphone, budget, phrase gardée   → A:A-D8   rougit : A-D8
F23 marque « à écrire » retirée                  → W        rougit : « automatisation vocale par ia pour les entreprises marseille fr f
F24 couple du top 10 retiré de 2.2               → Q8       rougit : « agence llm strasbourg » (/implantations/strasbourg, 3.3, 68 impr
F25 lot sans dépendance à L0                     → L        rougit : L2 ne dépend pas de L0
F26 « claude team » envoyée vers le blog         → A:A-D31  rougit : A-D31
F27 implantation à deux sources en 4.3           → M        rougit : /implantations/lille : 2 sources distinctes
F28 ligne retirée de 3.17                        → T        rougit : welcome-section posé, absent de 3.17
F29 clause D29 retirée de 3.6                    → A:A-D35  rougit : A-D35
F30 requête ajoutée aux thérapeutes              → A:A-D29  rougit : A-D29
F31 D30 retirée de la ligne actualité            → A:A-D36  rougit : A-D36
F32 « agence ia toulouse » envoyée à Lille       → W        rougit : « agence ia toulouse » : mots absents de /implantations/lille, san
F33 volume ajouté faux : anthropic academy 2 500 → V        rougit : « anthropic academy » : volume 2 500 absent des lignes citées ['31
F34 citation de la mauvaise ligne (25-:39 → :40) → CITE     rougit : l.1543 : « études du marché local sourcées, sans fa » absent de 25
F35 volume attribué à une ligne qui ne le porte pas → V        rougit : « prix claude » : volume 1 100 absent des lignes citées ['31-:92']
F36 décision datée sans source qui la contient   → CITE     rougit : l.38 : « décision du 29/02 » sans ligne citée (ou titre de sa sect
F37 ID de R1 inexistant                          → CITE     rougit : D77 de R1 absente de R1
F38 étape de 1.3 contraire au type               → F1       rougit : /secteurs/batiment : découverte, LEAD:calculateur-roi-ia au lieu d
F39 lead magnet d'un autre silo                  → F2       rougit : /ressources/guides/claude-ia : LEAD:charte-ia-entreprise au lieu d
F40 clôture du guide retirée                     → F3       rougit : 3.10 : dernier rang « Maillage » n'est pas une clôture
F41 clôture du secteur vers LEAD                 → F3       rougit : 3.5 : clôture ['LEAD'] hors de ['AUDIT', 'CONTACT']
F42 remerciement en AUCUN                        → P4       rougit : /bienvenue/contact : AUCUN contraire à après-vente/confiance
F43 question Semrush ajoutée en section 7        → N        rougit : section 7 : nature « accès »
F44 héritière d'une 301 retirée de 2.6           → H        rougit : /ressources/guides/claude-in-chrome-entreprise héritière d'une 301
F45 requête du top 10 de l'URL redirigée retirée → Q8       rougit : « extension claude chrome » (/blog/claude-extension-chrome, 9.2, 1
F46 lot L4 sans la PR #339                       → L        rougit : L4 ne dépend pas de #339
F47 section Claude ajoutée à l'accueil           → A:A-D9   rougit : A-D9
F48 compte H1 faux dans 2.4                      → C        rougit : « H1 (23 lignes » : 28 propositions tirées du H1 mesurées
F49 marqueur de début renommé : bloc extrait vide → RUN      rougit : commande : code 1
F50 ligne finale du code retirée                 → RUN      rougit : commande : code 1
F54 « price lovable » sans lot : mots seulement dans faq_en → W        rougit : « price lovable » : mots absents de /ressources/comparatifs/lovabl
F55 question tranchée par Q1 ajoutée en section 7 → N        rougit : section 7 : « Faut-il réécrire tous les secteurs ? » déjà tranchée
F56 position de 2.6 modifiée (« claude ia » 7,3 → 4,3) → G        rougit : l.1321 : position 4,3 sans couple GSC nommé sur la ligne
F57 position de 2.3 modifiée (25,5 → 15,5)       → G        rougit : l.1146 : (15,5, 491) sans couple GSC nommé sur la ligne
F58 position en prose modifiée (Toulouse 59,2 → 19,2) → G        rougit : l.1136 : (19,2, 223) sans couple GSC nommé sur la ligne
F59 impressions modifiées en 2.2 (20 → 21)       → G        rougit : l.783 : (9,1, 21) sans couple GSC nommé sur la ligne
F60 compte par étape de 1.1 modifié (203 → 193)  → G        rougit : 1.1 : répartition indexables écrite {'découverte': 193, 'considéra
F61 lead magnet de 4.1 modifié (claude)          → G41      rougit : 4.1 : claude écrit ['/ressources/guides/claude-ia', '/services/int
F62 compte de sources de 4.3 modifié (/agence 0 → 3) → G43      rougit : 4.3 : /agence écrit 3 sources ≠ référence 0
F63 code retiré de la clause d'exception de 3.10 → F3       rougit : /ressources/guides/choisir-agence-ia-pme : exception AUDIT sans cl
F64 L5 sans V1                                   → CY       rougit : L5 ne dépend pas de V1
F65 L3 jugé sur le design (critère 12) avant V5  → CY       rougit : L3 vise un critère de design (1, 6, 7, 12, 17)
F66 P2 sans le lot V de L6                       → CY       rougit : P2 dépend de L6 sans V7
F67 prix inventé dans l'option des mini-outils   → A:A-D11  rougit : A-D11
F68 position sur une ligne sans page : ancre de page retirée (Toulouse) → G        rougit : l.1136 : (58,2, 223) sans couple GSC nommé sur la ligne
F69 compte de l'en-tête 1.3 modifié              → C        rougit : en-tête 1.3 : 396 lignes
F70 compte de types de l'introduction modifié    → C        rougit : introduction : registre de 396 lignes et 27 types
F51 décision du 6/12 citée sur la ligne voisine  → CITE     rougit : l.534 : « décision du 6/12 » sans ligne citée (ou titre de sa sect
F52 renvoi ancré décalé d'une ligne (26-:10 → :9) → CITE     rougit : l.1177 : « tu tranches et fais au mieux » absent de 26-reponses-si
F53 ancre retirée d'un renvoi à 29-              → CITE     rougit : l.2074 : 29-goal-excellence-pages.md:97 sans ancre (extrait entre 
F71 guide servi retiré des « oui » du registre (en mémoire) → SMa      rougit : /ressources/guides/ia-image-entreprise servie, absente des lignes 
F72 même retrait, repli src/content forcé        → SMb      rougit : /ressources/guides/ia-image-entreprise servie, absente des lignes 
F73 page noindex de la source marquée « oui » (repli) → SMc      rougit : /demonstrations/site-web-intelligent « oui » au registre, non serv
F74 ligne « garder » vers une autre cible que keywords.json → Q1       rougit : « freelance ia » : garder vers /services/automatisations, keywords
F75 volume d'une source remplacé par n.m.        → V        rougit : « agence llm strasbourg » : n.m., mais une source lui donne [140]
F76 question de montant tranchée par Q25 ajoutée en section 7 → N        rougit : section 7 : « Quel montant de sprint afficher sur les landings ? »
F77 offres Anthropic ajoutées à l'accueil        → A:A-D9   rougit : A-D9
F78 compte de « à distance » faux pour Toulouse  → A:A-D35  rougit : A-D35
F79 organism Hero remis à l'accueil              → O        rougit : organism Hero au chapitre 3 sans exemption au critère 12
F80 exemption sans comportement                  → O        rougit : exemption de ContactForm sans comportement (formulaire, réservatio
F81 requête principale inventée en colonne 2 de 2.6 → Q5       rougit : /blog/questionnaire-securite-ia : colonne 2 de 2.6 « questionnaire
F82 compte des indexables de la section 0 faux   → C        rougit : section 0 : 396 routes, 339 indexables, 44 non servies mesurées
F83 compte des requêtes en attente faux          → C        rougit : section 0 : 12 requêtes de 2.2 en attente de page mesurées
F84 fourchette des mini-outils présentée comme retenue → A:A-D11  rougit : A-D11
F85 page protégée par requête suivie retirée de 2.6 → Q5       rougit : table 2.6 : ['/ressources/guides/claude-cowork']
F87 statut d'indexation de 1.3 contraire au registre → P1       rougit : /blog/questionnaire-securite-portail-achat : « inconnu » en 1.3, r
F86 exception du couple « n8n prix » retirée     → Q8       rougit : « n8n prix » (/services/automatisation-n8n, 8.0, 1 impr.) absente 
F88 raison vidée sur une ligne écartée de 6.3    → R        rougit : P05 M9 : écartée sans raison sourcée
F89 lot inexistant dans la colonne Lot de 6.3    → X        rougit : lot P42 absent
F90 nombre de deux chiffres faux sur sa ligne citée (88 → 87) → CITE     rougit : l.1782 : 87 absent de 30-registre-excellence.md:55
F91 D23 retirée du lot L13                       → A:A-D44  rougit : A-D44
F92 page cannibalisée retirée de 2.7             → K        rougit : /tarifs cannibalisée, absente de 2.7
F93 compte de la tranche 4 à 10 modifié          → Z        rougit : tranche 4 à 10 : 100 pages, médiane 0.0 %, 0 sous la médiane mesur
F94 nombre suivi d'une virgule faux sur sa ligne citée (70 → 71) → CITE     rougit : l.990 : 71 absent de 31-:77
F96 page désignée retirée de 2.8                 → Z        rougit : /ressources/comparatifs/mistral-vs-claude-pme désignée, absente de
F97 impressions d'une page désignée modifiées (65 → 56) → Z        rougit : /blog/connecter-claude-wordpress-shopify-mcp : 56 impressions et 0
F98 étape hors des cinq en 1.3                   → P2       rougit : /secteurs/batiment : étape 'réflexion'
F99 lot inexistant cité dans le corps (P42)      → X        rougit : lot P42 absent
F100 « J+3 » dans la colonne Pages de L7c         → A:A-D40  rougit : A-D40
F101 question de la section 7 tranchée par une sous-puce de 25- (OmniaKey) → N        rougit : section 7 : « Peut-on revendre un accès brut aux LLM, sur le mod »
F102 raison sourcée par une question absente de 25- (Q999) → R        rougit : P05 M9 : écartée sans raison sourcée
F103 ligne de 6.3 en « bloquée »                  → X        rougit : 6.3 : P05 M9 sans lot ni statut
F95 critère de design (21) visé par un lot L     → CY       rougit : L3 vise un critère de design (1, 6, 7, 17, 21)
Contrôles : 41/41 verts. Falsifications : 103/103 rougissent.
À corriger au lot L0 (sources contraires aux décisions du 10/12) : landing.ts cite « garantie » 2 fois et « choix fermés » 1 fois.
FIN : code 0
```
<!-- sorties:fin -->
