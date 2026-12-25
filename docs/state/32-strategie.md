# Stratégie SEO et GEO de waimia.com : pages, requêtes, sections, liens, lots

Ce document dit, pour chaque page, son étape, sa requête principale, l'ordre de ses sections et ses liens, puis ce qui reste à faire. Il décrit le site au soir du 25/12/2026 : nouveau design (PR #397), premier lot de pages (PR #400, 20 h 17), second lot le même soir.

**En bref**

- Le site sert 276 pages, dont 264 que Google peut classer. Il en servait 380 et 367 le matin : 104 ont été fondues dans la page qui répond le mieux à la même question, 75 réécrites, 24 complétées (6.0).
- Une question, une page. `docs/seo/keywords.json` dit laquelle pour chaque requête suivie ; avant d'écrire, on y cherche la page qui répond déjà (2.1).
- Le title, la description et le H1 de 26 pages ne bougent pas avant le relevé du 22/01/2027 (6.5).
- Le geste le plus utile maintenant : demander à Google de lire les pages, dix par jour (`26-indexation-a-demander.md`).
- Quatre pages attendent une décision de Simon (1.4).

| Je cherche | Où |
| --- | --- |
| ce qui est fait, ce qui reste, ce qui attend | 6.0, puis 6.5 |
| la page d'une requête | `docs/seo/keywords.json` ; les cas arbitrés et leur raison en 2.2 |
| l'étape, le bouton et la requête principale d'une page | 1.3 |
| les sections d'une page et leur ordre | chapitre 3 |
| combien de liens, et vers où | 4.2 |
| ce que la routine peut écrire | chapitre 8 |
| ce que Simon a décidé | annexe A |

Entrées : registre `30-registre-excellence.md` (426 lignes, 27 types et les fichiers non routés), recommandations `31-recos-ahrefs-semrush.md`, `docs/seo/keywords.json` (849 requêtes au 25/12), relevés de Search Console, décisions de Simon. Les tables sont produites par script depuis le code et ces fichiers ; l'annexe B les relit. Trois de ses contrôles, R, K et Z, sont les instruments des critères 4, 22 et 23 de la grille (section 5) ; les autres sont des aides de rédaction. Les raisons écrites en prose sont relues, pas recalculées.

## 0. Conventions

**Étapes** : découverte (apprendre, choisir un outil), considération (choisir une solution ou un prestataire), décision (acheter, réserver, écrire), après-vente/confiance (vérifier à qui l'on parle, après une conversion), hors funnel (légal, technique). Une page a une étape et une seule.

**Codes de CTA** :

- `AUDIT` : réserver l'audit gratuit de 45 minutes. Lien `AUDIT_BOOKING_HREF` = `/contact?offer=audit-ia-pme&intent=audit` (`src/data/conversion.ts:17`), présentation sur `/audit-ia-pme`, promesse `AUDIT_PROMISE` du même fichier.
- `APPEL15` : appel de 15 minutes gratuit, `QUICK_CALL_HREF` (`src/lib/quick-call.ts:20-21`). Les événements payants du compte de réservation ne sont jamais cités (`src/site.config.ts:62-63`).
- `OFFRE_D30` : offre « déploiement Claude Team » (D30 de R1), page `/services/licences-claude-team-enterprise` à prix publié. CTA principal des actualités dont le JSON porte la catégorie `claude`, et d'elles seules (3.12).
- `LEAD:<clé>` : lead magnet nommé, clé de `LEAD_MAGNETS` (`src/data/conversion.ts`).
- `TARIFS` : `/tarifs`. `CONTACT` : formulaire de `/contact`, avec `offer` quand la page vend une offre précise. `AUCUN` : pas d'appel à l'action marchand.

**CTA principal** : celui de la clôture de page (critère 17). Il suit l'étape : découverte → `LEAD`, considération → `AUDIT`, décision → `CONTACT` ou `TARIFS` (« Un CTA principal accordé à l'étape du funnel », `29-goal-excellence-pages.md:41`), après-vente/confiance → `AUDIT` ou `APPEL15`, hors funnel → `AUCUN`. L'étape et le CTA d'une page de 1.3 se déduisent de son type (1.1), sauf exception de 1.2. Deux exceptions de CTA : les contenus en considération ferment sur `APPEL15`, D31 de R1 plaçant l'appel de 15 minutes sur les contenus ; les actualités Claude ferment sur `OFFRE_D30`. **CTA de tête** : celui du hero, `APPEL15` sur les guides, comparatifs, diagnostics et billets. **CTA intermédiaire** : le formulaire placé dans le corps, qui porte le lead magnet de la page.

**Lead magnet d'une page** : le champ `lead_magnet` de son JSON ; sinon celui de la première `lead-capture-band` qu'il déclare ; sinon la ressource du premier `cta-final` qui mène à un outil ou au diagnostic ; sinon, pour un outil dont le slug est une clé de `LEAD_MAGNETS`, l'outil lui-même ; sinon celui du silo (`SILOS`, `src/data/taxonomies.ts`) ; un hub sans silo prend `diagnostic-maturite-ia`.

**Requête principale d'une page** (1.3) : la requête de `keywords.json` qui vise la page, de priorité la plus haute, puis de volume le plus fort. Exception des implantations : « agence ia [ville] ». **Porter une requête** : un title, un H1 ou un texte porte une requête quand tous ses mots pleins y sont, dans n'importe quel ordre, pluriel admis ; on écrit « forme exacte » quand l'ordre compte (6.4).

**Page protégée** : page servie classée dans le top 10 de GSC (position moyenne ≤ 10 sur 28 jours) pour une requête suivie, sans seuil d'impressions (« toute page classée dans le top 10 pour une requête suivie », `29-goal-excellence-pages.md:82`) ; plus toute page du top 10 sur une autre requête avec au moins 10 impressions ; plus `/services/integration-claude` (« Pages protégées », `29-goal-excellence-pages.md:82`) ; plus l'héritière d'une page redirigée qui répondait à cette définition. Protégée ne veut pas dire intouchable : depuis le 14/12/2026 (`29-goal-excellence-pages.md` §15), title, H1 et requête peuvent changer, avec un relevé GSC requête par requête avant, un relevé à J+28, et un retour arrière si une requête « recule de plus de 3 positions » (`29-goal-excellence-pages.md:148`).

**Page gelée** : page qui a eu au moins un clic dans Google au relevé W52, ou qui hérite d'une page redirigée qui en avait un ; 26 pages. Leur title, leur description et leur H1 ne changent pas avant le relevé du 22/01/2027. Liste et titres proposés en 6.5.

**Rôle d'une page** : « Chaque page a un rôle écrit au registre » (`29-goal-excellence-pages.md:159`). Conversion : CTA principal `AUDIT`, `CONTACT`, `TARIFS`, `APPEL15` ou `OFFRE_D30`, et tout outil ou diagnostic ; objectif mesuré : rendez-vous, audit, contact. Notoriété : les autres pages servies en découverte ; objectif mesuré : positions, clics, citations par les IA.

**Conversion (D31 de R1)** : audit de 45 minutes sur l'accueil et les services, appel de 15 minutes sur les contenus ; formulaire à deux champs (e-mail professionnel obligatoire, entreprise facultative), sans blocage des adresses personnelles ; photo et prénom de Simon près des boutons (« appel direct près des boutons de rendez-vous », `26-reponses-simon-2026-12-10.md:17`), en place sur 259 des 276 pages servies au build du 25/12/2026 ; relance à J+3 (« relance J+3 rédigée par moi, soumise en PR », Q16, `25-reponses-simon-2026-12-07.md:22`), livrée et éteinte tant que `RELANCE_SECRET` manque (section 7).

**Délégation** : « pour tout tu tranches et fais au mieux » (`26-reponses-simon-2026-12-10.md:10`). Les choix de conversion, de formulaire, d'indexation et d'ordre de sections sont tranchés ici ; la section 7 ne garde que ce qui dépend de l'extérieur. « À la main » veut dire par un agent, jamais par Simon. Les liens d'autres sites sont hors périmètre (« backlinks, annuaires, avis clients et fiche d'établissement », `29-goal-excellence-pages.md:16`) ; Simon peut rouvrir ce point (section 7). Les comptes Ahrefs et Semrush ne sont pas ouverts à l'agent (« Ahrefs, Semrush : non fournis », Q38, `25-reponses-simon-2026-12-07.md:44`) ; les exports que Simon en a tirés fondent les volumes et les difficultés, et restent hors du dépôt, qui est public.

**Mesure des visites** : Umami, filtré sur la France, est la source des visites (D34 de R1 ; « Entonnoirs Umami », `docs/mesure-des-leads.md:41`) ; GSC est la source des positions et des impressions. Chaque bilan GSC s'écrit sur deux lignes, le site, puis le site sans le guide Claude in Chrome, et y ajoute les clics des pages de conversion. « Relevé à J+28 » : pris 28 jours après la mise en ligne ; il ne juge une page que si Google l'a lue depuis (6.1).

**Normalisation stricte** (collisions de 2.5) : minuscules, accents retirés, « intelligence artificielle » → « ia », « ou » → « vs », mots vides et le mot « ia » retirés, mots triés.

**Positions** : positions moyennes GSC sur 28 jours, par couple page et requête. Relevé par défaut : 2026-W52, du 23/11 au 20/12, collecté le 23/12/2026 (commit `d0477ebd`), avant toute la réécriture ; c'est la base contre laquelle chaque page se compare. La section 2.6 garde le relevé 2026-W50, sur lequel la liste des pages protégées est fondée. **Volumes** : recherches par mois en France, au volume prudent, le plus petit de trois nombres : la moyenne de douze mois d'Ahrefs, le volume de Semrush et, à partir de 100 recherches, la moyenne des trois derniers mois d'Ahrefs (exports du 23/11 au 2/12/2026). « n.m. » = absente des deux outils : elle garde sa page, et son volume n'est jamais redemandé. **KD** : difficulté de 0 à 100, une note par outil ; le Domain Rating du site est de 9 (Ahrefs, 30/11/2026).

**Comptes** (au soir du 25/12/2026) : 426 routes au registre, dont 264 indexables et 150 non servies ; 850 requêtes attribuées (849 de `keywords.json`, 1 hors du fichier : la marque) ; 6 requêtes en attente de leur page (`docs/state/25-keywords-en-attente.json`) ; 26 pages protégées. Six autres le deviennent au relevé W52 (2.6).

## 1. Carte du funnel

### 1.1 Étape et CTA par type de page

| Type (registre) | Étape | CTA principal | CTA de tête | Intention de recherche qui fixe l'étape | Pages suivantes | Ordre |
| --- | --- | --- | --- | --- | --- | --- |
| accueil | considération | AUDIT | AUDIT | « agence ia » et la marque : comparer des agences, ou revenir par le nom | piliers de service, `/cas-clients`, `/audit-ia-pme` | 3.1 |
| service pilier (avec sous-services) | considération | AUDIT | AUDIT | « agence automatisation ia », « intégrateur crm » : un prestataire pour un besoin nommé | sous-services, cas client du silo, `/tarifs` | 3.2 |
| sous-service | considération | AUDIT | AUDIT | « chatbot service client », « freelance wordpress » : besoin précis, prestataire recherché | pilier parent, cas client, `/tarifs` | 3.2 |
| service autonome (sans sous-service) | considération | AUDIT | AUDIT | « conseil ia », « erp sur mesure » : prestataire recherché, sans pilier au-dessus | cas client, `/tarifs`, `/audit-ia-pme` | 3.2 |
| secteur | considération | AUDIT | AUDIT | « agent ia [métier] », « ia expert comptable » : une solution pour son métier, avant le prestataire | services cités, cas d'usage du métier, `/audit-ia-pme` | 3.5 |
| implantation | considération | AUDIT | AUDIT | « agence ia [ville] » : prestataire local recherché | services, `/contact` | 3.6 |
| cas client | considération | AUDIT | AUDIT | nom du client, ou lien depuis un service : vérifier la preuve | service utilisé, `/tarifs` | 3.7 |
| cas d'usage | considération | AUDIT | AUDIT | « service client ia » : solution à un problème métier | money page du silo, cas client | 3.8 |
| démonstration | considération | AUDIT | AUDIT | preuve en situation, atteinte depuis un service | service démontré | 3.8 |
| guide | découverte | LEAD | APPEL15 | « agent ia c'est quoi », « installer n8n » : apprendre ou faire soi-même | lead magnet du silo, money page du silo | 3.10 |
| comparatif | découverte | LEAD | APPEL15 | « claude vs chatgpt », « n8n vs zapier » : choisir un outil, pas encore un prestataire | lead magnet du silo, money page du silo | 3.11 |
| outil / lead magnet | découverte | LEAD | LEAD | « charte ia entreprise », « audit de site web » : obtenir une ressource gratuite | `/bienvenue/livre-blanc` (lien posé par L7a), money page du silo | 3.13 |
| diagnostic | découverte | LEAD | APPEL15 | « diagnostic ia » : se situer avant d'agir ; l'outil est la ressource | `/audit-ia-pme` | 3.13 |
| billet de blog | découverte | LEAD | APPEL15 | question précise : lecture informative | guide du silo, money page du silo | 3.12 |
| actualité | découverte | LEAD ; actualités Claude (catégorie `claude`) : `OFFRE_D30`, offre « déploiement Claude Team » (D30 de R1), sur `/services/licences-claude-team-enterprise` | APPEL15 | nouveauté d'outil datée : lecture informative | guide du silo, money page du silo | 3.12 |
| landing page (LP) | décision | CONTACT | CONTACT | trafic de campagne déjà qualifié ; page noindex | `/bienvenue/contact` | 3.9 |
| tarifs | décision | CONTACT | AUDIT | « tarif agence ia » : chiffrer avant de s'engager | `/contact` | 3.4 |
| contact | décision | CONTACT | AUDIT | navigation ou marque : écrire ou réserver | `/bienvenue/contact` | 3.4 |
| page audit | considération | AUDIT | AUDIT | « audit ia » : choisir le premier rendez-vous ; le bouton mène à l'agenda de `/contact` | `/contact`, puis `/bienvenue/contact` | 3.3 |
| formation | décision | CONTACT | CONTACT | « formation n8n », « formation claude » : acheter une session sur devis (Q28) | `/contact`, puis `/bienvenue/contact` | 3.2 |
| agence / institutionnelle | après-vente/confiance | AUDIT | AUDIT | marque « waimia » : vérifier qui, où, comment | `/audit-ia-pme`, `/cas-clients` | 3.15 |
| auteur (équipe) | après-vente/confiance | APPEL15 | APPEL15 | « simon beros » : vérifier l'auteur, puis lui parler 15 minutes | articles signés, `/agence` | 3.15 |
| légale / transparence | hors funnel | AUCUN | AUCUN | obligation légale ou transparence | aucune (pied de page) | 3.15 |
| hub / index | découverte | LEAD | LEAD | navigation dans les ressources ; guides, comparatifs et outils sont des filtres du hub Ressources (« des liens filtrables dans ressource », `docs/seo/journal.md:3721`) | contenus listés | 3.14 |
| remerciement (post-conversion) | après-vente/confiance | APPEL15 | APPEL15 | après un téléchargement : prochaine étape légère | cas clients, guide du silo | 3.15 |
| utilitaire (plan du site) | hors funnel | AUCUN | AUCUN | navigation technique, noindex | aucune | 3.15 |
| autre (page bespoke) | découverte | LEAD | LEAD | « n8n templates », exemples de landing pages : ressource à reprendre soi-même | money page du silo | 3.14 |

Répartition des pages indexables : découverte 147, considération 94, décision 14, après-vente/confiance 5, hors funnel 4. Pages servies : découverte 147, considération 95, décision 21, après-vente/confiance 8, hors funnel 5.

Choix qui demandent une raison :

- **Secteur en considération**, pas en découverte : la requête nomme un métier et une solution (« agent ia comptable »), et la page porte une offre.
- **Formation en décision** : achat sur devis, sans date ni prix inventé (Q28) ; le CTA principal est la demande, pas l'audit.
- **Page audit en considération** : l'audit gratuit est l'action de cette étape (« considération vers audit gratuit », `29-goal-excellence-pages.md:41`). `/conformite-ia`, rangée dans le même type, garde la même étape et le même CTA ; seul l'ordre de ses sections change (3.3).
- **Tarifs et contact** : le CTA de tête est `AUDIT` ; le CTA principal, en clôture, est `CONTACT`.
- **Diagnostic** : le questionnaire est la ressource gratuite (`LEAD:diagnostic-maturite-ia`) ; le premier bouton l'ouvre, le second propose l'appel.
- **Remerciement et auteur** : la conversion est faite, ou le lecteur vérifie une personne ; l'appel de 15 minutes est la seule suite proportionnée.

### 1.2 Exceptions par page

Une exception change l'étape d'une page dont l'intention diffère de celle de son type (14 pages). Les sept contenus en considération ferment sur `APPEL15` (D31 de R1) ; les pages commerciales en considération gardent `AUDIT`.

| Page | Étape | CTA principal | Raison |
| --- | --- | --- | --- |
| `/ressources/guides/choisir-agence-ia-pme` | considération | APPEL15 | « comment choisir une agence ia » : comparer des prestataires. |
| `/ressources/guides/cout-projet-ia-pme` | considération | APPEL15 | « combien coûte un projet ia » : chiffrer un achat. |
| `/ressources/guides/accompagnement-ia-pme` | considération | APPEL15 | « accompagnement ia » : chercher un prestataire ; guide du silo conseil. |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | considération | APPEL15 | Compare des modes de réalisation, dont l'agence. |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | considération | APPEL15 | Chiffrer un achat sur mesure. |
| `/blog/limova-avis-alternative` | considération | APPEL15 | Avis sur un outil et alternative sur mesure. |
| `/blog/remplacer-excel-par-une-application` | considération | APPEL15 | Quand, comment, combien : chiffrer un remplacement sur mesure. |
| `/services` | considération | AUDIT | Catalogue des services : comparer les offres. |
| `/cas-clients` | considération | AUDIT | Liste des preuves. |
| `/cas-usages` | considération | AUDIT | Solutions par problème métier. |
| `/implantations` | considération | AUDIT | Choisir une agence locale. |
| `/secteurs` | considération | AUDIT | Liste des métiers : choisir sa page. |
| `/formations` | décision | CONTACT | Hub des formations : acheter une session sur devis (Q28). |
| `/secteurs/agence` | décision | CONTACT | Partenariat en marque blanche, ouvert à Google le 25/12/2026. |

**Un contenu qui parle d'argent** va en considération quand il chiffre une prestation, un projet, une intégration ou un développement : il aide à choisir un prestataire. Il reste en découverte quand il chiffre un outil, ou quand le coût n'est qu'une partie de ce qu'il explique. Y restent à ce titre : `/ressources/guides/refonte-site-internet` (les étapes et les redirections, le coût n'en est qu'une section) ; `/blog/dust-avis-prix` et `/blog/make-avis-prix` (avis sur un outil) ; `/blog/expertise-cse-projet-ia` (l'expert du CSE et qui le paie, pas un prestataire d'IA).

### 1.3 Place de chaque page (276 lignes)

Une ligne par page servie. Les pages fondues n'y sont plus : `src/data/depublished.ts` dit où chacune redirige, et le registre `30-` garde leur ligne. « Hors sitemap » ou « noindex » : page servie que Google n'a pas à classer.

<details><summary>Table complète</summary>

| Route | Type | Indexable | Étape | CTA principal | Requête principale |
| --- | --- | --- | --- | --- | --- |
| `/` | accueil | oui | considération | AUDIT | « agence ia » |
| `/services/agents-ia` | service pilier (avec sous-services) | oui | considération | AUDIT | « agent ia entreprise » |
| `/services/applications-internes` | service pilier (avec sous-services) | oui | considération | AUDIT | « logiciel sur mesure » |
| `/services/crm-scoring-routing` | service pilier (avec sous-services) | oui | considération | AUDIT | « intégrateur crm » |
| `/services/donnees-reporting` | service pilier (avec sous-services) | oui | considération | AUDIT | « reporting financier » |
| `/services/integration-claude` | service pilier (avec sous-services) | oui | considération | AUDIT | « claude entreprise » |
| `/services/landing-pages-tunnels` | service pilier (avec sous-services) | oui | considération | AUDIT | « création landing page » |
| `/services/prospection-automatisee` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence de prospection b2b » |
| `/services/seo-geo-contenu` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence seo pme » |
| `/services/sequences-de-suivi` | service pilier (avec sous-services) | oui | considération | AUDIT | « relance automatique devis » |
| `/services/site-web-ia` | service pilier (avec sous-services) | oui | considération | AUDIT | « création site internet pme » |
| `/services/agent-qualification-leads` | sous-service | oui | considération | AUDIT | « agent ia qualification leads » |
| `/services/agent-support-client` | sous-service | oui | considération | AUDIT | « chatbot service client » |
| `/services/agent-traitement-documents` | sous-service | oui | considération | AUDIT | « automatisation des documents » |
| `/services/agents-ia-open-source` | sous-service | oui | considération | AUDIT | « agent ia open source » |
| `/services/application-mobile` | sous-service | oui | considération | AUDIT | « développement application mobile » |
| `/services/audit-seo-technique` | sous-service | oui | considération | AUDIT | « agence audit seo » |
| `/services/automatisation-n8n` | sous-service | oui | considération | AUDIT | « agence n8n » |
| `/services/integration-chatgpt-openai` | sous-service | oui | considération | AUDIT | « agence chatgpt » |
| `/services/integration-hermes-agent` | sous-service | oui | considération | AUDIT | « agence hermes agent » |
| `/services/integration-mistral-ai` | sous-service | oui | considération | AUDIT | « agence intégration mistral ai » |
| `/services/integration-openclaw` | sous-service | oui | considération | AUDIT | « agence openclaw » |
| `/services/mvp-saas` | sous-service | oui | considération | AUDIT | « développement saas sur mesure » |
| `/services/prospection-linkedin` | sous-service | oui | considération | AUDIT | « prospection linkedin » |
| `/services/redaction-seo-contenu` | sous-service | oui | considération | AUDIT | « agence content marketing » |
| `/services/referencement-ia` | sous-service | oui | considération | AUDIT | « agence geo » |
| `/services/seo-local` | sous-service | oui | considération | AUDIT | « consultant seo local » |
| `/services/shopify` | sous-service | oui | considération | AUDIT | « agence seo shopify » |
| `/services/site-internet-artisan` | sous-service | oui | considération | AUDIT | « création site internet artisan » |
| `/services/site-internet-avocat` | sous-service | oui | considération | AUDIT | « création site internet avocat » |
| `/services/site-internet-expert-comptable` | sous-service | oui | considération | AUDIT | « création site internet expert comptable » |
| `/services/sur-mesure-headless` | sous-service | oui | considération | AUDIT | « développement web sur mesure » |
| `/services/webflow` | sous-service | oui | considération | AUDIT | « agence webflow » |
| `/services/wordpress` | sous-service | oui | considération | AUDIT | « freelance wordpress » |
| `/services/agent-vocal-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « agent vocal ia » |
| `/services/automatisation-make` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence make » |
| `/services/base-de-connaissance-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « chatbot interne entreprise » |
| `/services/consultant-ia-claude` | service autonome (sans sous-service) | oui | considération | AUDIT | « conseil ia » |
| `/services/erp-crm-sur-mesure` | service autonome (sans sous-service) | oui | considération | AUDIT | « crm sur mesure » |
| `/services/ia-marketing` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence marketing ia » |
| `/services/licences-claude-team-enterprise` | service autonome (sans sous-service) | oui | considération | AUDIT | « claude enterprise » |
| `/services/maintenance-growth` | service autonome (sans sous-service) | oui | considération | AUDIT | « maintenance site internet » |
| `/services/publicite-en-ligne` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence google ads » |
| `/services/systemes-operationnels-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence automatisation ia » |
| `/secteurs/agence` | secteur | oui | décision | CONTACT | « création site internet marque blanche » |
| `/secteurs/batiment` | secteur | oui | considération | AUDIT | « ia btp » |
| `/secteurs/comptabilite` | secteur | oui | considération | AUDIT | « ia expert comptable » |
| `/secteurs/conseil` | secteur | oui | considération | AUDIT | « agent ia cabinet de conseil » |
| `/secteurs/e-commerce` | secteur | oui | considération | AUDIT | « ia e-commerce » |
| `/secteurs/esn` | secteur | oui | considération | AUDIT | « agent ia esn » |
| `/secteurs/formation` | secteur | oui | considération | AUDIT | « agent ia organisme de formation » |
| `/secteurs/immobilier` | secteur | oui | considération | AUDIT | « ia immobilier » |
| `/secteurs/industrie-logistique` | secteur | oui | considération | AUDIT | « ia industrie » |
| `/secteurs/juridique` | secteur | oui | considération | AUDIT | « avocat ia » |
| `/secteurs/liberal-independant` | secteur | oui | considération | AUDIT | « ia profession libérale » |
| `/secteurs/rh-recrutement` | secteur | oui | considération | AUDIT | « ia recrutement » |
| `/secteurs/services-b2b` | secteur | oui | considération | AUDIT | « agent ia services b2b » |
| `/secteurs/startup-logiciel` | secteur | oui | considération | AUDIT | « intégrer l'ia dans son saas » |
| `/secteurs/therapeutes` | secteur | oui | considération | AUDIT | - |
| `/implantations/bordeaux` | implantation | oui | considération | AUDIT | « agence ia bordeaux » |
| `/implantations/dijon` | implantation | oui | considération | AUDIT | « agence ia dijon » |
| `/implantations/lille` | implantation | oui | considération | AUDIT | « agence ia lille » |
| `/implantations/lyon` | implantation | oui | considération | AUDIT | « agence ia lyon » |
| `/implantations/marseille` | implantation | oui | considération | AUDIT | « agence ia marseille » |
| `/implantations/montpellier` | implantation | oui | considération | AUDIT | « agence ia montpellier » |
| `/implantations/nantes` | implantation | oui | considération | AUDIT | « agence ia nantes » |
| `/implantations/paris` | implantation | oui | considération | AUDIT | « agence ia paris » |
| `/implantations/strasbourg` | implantation | oui | considération | AUDIT | « agence ia strasbourg » |
| `/implantations/toulouse` | implantation | oui | considération | AUDIT | « agence ia toulouse » |
| `/cas-clients/amploi` | cas client | oui | considération | AUDIT | « amploi » |
| `/cas-clients/balzeo` | cas client | oui | considération | AUDIT | « balzeo » |
| `/cas-clients/brow-x-professionnel` | cas client | oui | considération | AUDIT | « brow.x » |
| `/cas-clients/createca` | cas client | oui | considération | AUDIT | « createca » |
| `/cas-clients/desangles-peinture` | cas client | oui | considération | AUDIT | « desangles peinture » |
| `/cas-clients/inbound-value` | cas client | oui | considération | AUDIT | « inbound value » |
| `/cas-clients/izakaya-marrakech` | cas client | oui | considération | AUDIT | « izakaya marrakech » |
| `/cas-clients/les-carnets-de-montpellier` | cas client | oui | considération | AUDIT | « carnets de montpellier » |
| `/cas-clients/sprinkable-airess` | cas client | oui | considération | AUDIT | « sprinkable » |
| `/cas-clients/waimia-os` | cas client | oui | considération | AUDIT | « waimia os » |
| `/cas-usages/rh` | cas d'usage | oui | considération | AUDIT | « automatisation des processus rh » |
| `/cas-usages/support-sav` | cas d'usage | oui | considération | AUDIT | « automatisation service client » |
| `/demonstrations/site-web-intelligent` | démonstration | noindex | considération | AUDIT | - |
| `/ressources/guides/accompagnement-ia-pme` | guide | oui | considération | APPEL15 | « accompagnement ia » |
| `/ressources/guides/agent-ia-definition` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia » |
| `/ressources/guides/agent-sav-architecture` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « architecture agent ia sav » |
| `/ressources/guides/aides-financement-projet-ia` | guide | oui | découverte | LEAD:calculateur-roi-ia | « subvention ia » |
| `/ressources/guides/audit-geo-pme` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « audit geo » |
| `/ressources/guides/automatisation-comptable` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « automatisation comptable » |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « automatisation factures fournisseurs » |
| `/ressources/guides/cahier-des-charges-site-internet` | guide | oui | découverte | LEAD:grille-audit-site-internet | « cahier des charges site internet » |
| `/ressources/guides/chatbot-transparence-article-50` | guide | oui | découverte | LEAD:charte-ia-entreprise | « chatbot et ai act » |
| `/ressources/guides/chatgpt` | guide | oui | découverte | LEAD:charte-ia-entreprise | « fonctionnement de chatgpt » |
| `/ressources/guides/chatgpt-business` | guide | oui | découverte | LEAD:charte-ia-entreprise | « chatgpt business » |
| `/ressources/guides/chatgpt-dots` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « chatgpt dots » |
| `/ressources/guides/choisir-agence-ia-pme` | guide | oui | considération | APPEL15 | « meilleure agence ia » |
| `/ressources/guides/claude-api` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude api » |
| `/ressources/guides/claude-code-entreprise` | guide | oui | découverte | LEAD:checklist-90-jours-claude | « claude code prix » |
| `/ressources/guides/claude-cowork` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude cowork » |
| `/ressources/guides/claude-design` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude design » |
| `/ressources/guides/claude-desktop` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude desktop » |
| `/ressources/guides/claude-duet` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « claude duet » |
| `/ressources/guides/claude-fonctionnalites-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude prix » |
| `/ressources/guides/claude-for-small-business` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude for small business » |
| `/ressources/guides/claude-gratuit` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude gratuit » |
| `/ressources/guides/claude-ia` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude ia » |
| `/ressources/guides/claude-in-chrome-entreprise` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude extension chrome » |
| `/ressources/guides/claude-managed-agents` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « claude agent » |
| `/ressources/guides/claude-plugins-entreprise` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude plugins » |
| `/ressources/guides/claude-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « déployer claude pme » |
| `/ressources/guides/claude-rgpd-pme` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude rgpd » |
| `/ressources/guides/claude-skills` | guide | oui | découverte | LEAD:pack-skills-claude-pme | « claude skills » |
| `/ressources/guides/cout-projet-ia-pme` | guide | oui | considération | APPEL15 | « combien coûte un projet ia » |
| `/ressources/guides/devis-automatise` | guide | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « devis automatisé » |
| `/ressources/guides/financement-formation-ia-opco` | guide | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « formation ia opco » |
| `/ressources/guides/gemini` | guide | oui | découverte | LEAD:charte-ia-entreprise | « gemini entreprise » |
| `/ressources/guides/hermes-agent` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « hermes agent » |
| `/ressources/guides/ia-image-entreprise` | guide | oui | découverte | LEAD:charte-ia-entreprise | « ia image entreprise » |
| `/ressources/guides/ia-video-entreprise` | guide | oui | découverte | LEAD:charte-ia-entreprise | « ia vidéo entreprise » |
| `/ressources/guides/installer-claude-code` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « installer claude code » |
| `/ressources/guides/llm-rag-dirigeant` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « llm » |
| `/ressources/guides/mcp-claude` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « mcp claude » |
| `/ressources/guides/mesurer-visibilite-ia-chatgpt` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « surveiller visibilité ia chatgpt » |
| `/ressources/guides/mistral-ai` | guide | oui | découverte | LEAD:charte-ia-entreprise | « le chat mistral » |
| `/ressources/guides/n8n-auto-heberge-rgpd` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « installer n8n » |
| `/ressources/guides/n8n-prix` | guide | oui | découverte | LEAD:calculateur-roi-ia | « n8n prix » |
| `/ressources/guides/openclaw` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « openclaw » |
| `/ressources/guides/prompt-engineering-pme` | guide | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « comment faire un bon prompt ia » |
| `/ressources/guides/publicite-chatgpt` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « chatgpt ads » |
| `/ressources/guides/quel-modele-claude-choisir` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude opus » |
| `/ressources/guides/refonte-logiciel-metier` | guide | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « refonte logiciel » |
| `/ressources/guides/refonte-site-internet` | guide | oui | découverte | LEAD:grille-audit-site-internet | « refonte site internet » |
| `/ressources/guides/rgpd-agents-ia-checklist` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « rgpd et agents ia » |
| `/ressources/guides/taches-a-automatiser-pme` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « automatisation des tâches » |
| `/ressources/guides/tutoriel-make-tri-emails-claude` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « tutoriel make » |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « quelle ia choisir en 2026 » |
| `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « codex vs claude code » |
| `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | comparatif | oui | découverte | LEAD:grille-cadrage-agent-ia | « claude duet vs chatgpt dots » |
| `/ressources/comparatifs/claude-platform-vs-openai-platform` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude platform » |
| `/ressources/comparatifs/claude-vs-chatgpt-pme` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude vs chatgpt » |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | comparatif | oui | considération | APPEL15 | « formateur ia » |
| `/ressources/comparatifs/geo-vs-seo` | comparatif | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « geo seo » |
| `/ressources/comparatifs/hermes-agent-vs-openclaw` | comparatif | oui | découverte | LEAD:grille-cadrage-agent-ia | « hermes agent vs openclaw » |
| `/ressources/comparatifs/logiciel-gestion-chantier-btp` | comparatif | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « logiciel btp » |
| `/ressources/comparatifs/meilleurs-crm-pme` | comparatif | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « crm pme » |
| `/ressources/comparatifs/mistral-vs-claude-pme` | comparatif | oui | découverte | LEAD:kit-conformite-claude-entreprise | « mistral vs claude » |
| `/ressources/comparatifs/n8n-vs-make` | comparatif | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n vs zapier » |
| `/ressources/outils/calculateur-roi-ia` | outil / lead magnet | oui | découverte | LEAD:calculateur-roi-ia | « calcul roi ia » |
| `/ressources/outils/calendrier-sorties-claude` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « calendrier sorties claude » |
| `/ressources/outils/charte-ia-entreprise` | outil / lead magnet | oui | découverte | LEAD:charte-ia-entreprise | « charte ia entreprise » |
| `/ressources/outils/checklist-90-jours-claude` | outil / lead magnet | oui | découverte | LEAD:checklist-90-jours-claude | « checklist claude en 90 jours » |
| `/ressources/outils/checklist-systeme-commercial-automatise` | outil / lead magnet | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « checklist système commercial automatisé » |
| `/ressources/outils/grille-audit-site-internet` | outil / lead magnet | oui | découverte | LEAD:grille-audit-site-internet | « audit de site web » |
| `/ressources/outils/grille-audit-visibilite-ia-geo` | outil / lead magnet | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « audit visibilité ia » |
| `/ressources/outils/grille-cadrage-agent-ia` | outil / lead magnet | oui | découverte | LEAD:grille-cadrage-agent-ia | « cadrage agent ia » |
| `/ressources/outils/grille-taches-a-automatiser` | outil / lead magnet | oui | découverte | LEAD:grille-taches-a-automatiser | « grille des tâches à automatiser » |
| `/ressources/outils/guide-achat-claude-pme` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « guide d'achat claude 2026 » |
| `/ressources/outils/kit-conformite-claude-entreprise` | outil / lead magnet | oui | découverte | LEAD:kit-conformite-claude-entreprise | « kit conformité claude en entreprise » |
| `/ressources/outils/modele-cahier-des-charges-application-metier` | outil / lead magnet | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « cahier des charges application métier » |
| `/ressources/outils/modele-tableau-de-bord-pme` | outil / lead magnet | oui | découverte | LEAD:modele-tableau-de-bord-pme | « tableau de bord excel » |
| `/ressources/outils/pack-skills-claude-pme` | outil / lead magnet | oui | découverte | LEAD:pack-skills-claude-pme | « pack de 8 skills claude » |
| `/ressources/outils/plan-montee-en-competence-ia-equipe` | outil / lead magnet | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « plan de montée en compétence ia » |
| `/ressources/outils/prix-llm-pme` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « prix llm » |
| `/ressources/diagnostics/maturite-ia` | diagnostic | oui | découverte | LEAD:diagnostic-maturite-ia | « diagnostic ia » |
| `/blog/acces-agent-ia-identifiants-pme` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « accès privilégiés agents ia » |
| `/blog/agent-de-code-ci-github-actions` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude code github » |
| `/blog/agent-ia-entreprise-exemples` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « exemple agent ia » |
| `/blog/agent-ia-gratuit` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia gratuit » |
| `/blog/agent-ia-vs-automatisation-classique-2026` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « ia vs automatisation » |
| `/blog/agents-ia-toujours-actifs-pme` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia 24/7 pour pme » |
| `/blog/ai-act-pme-utilisatrice-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ai act pme » |
| `/blog/ai-mode-google-ai-overviews-pme` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « ai mode » |
| `/blog/analyser-avis-clients-ia-rgpd` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « analyser avis clients ia » |
| `/blog/apparaitre-dans-chatgpt-pme` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « apparaître sur chatgpt » |
| `/blog/application-metier-exemples-pme` | billet de blog | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « application métier » |
| `/blog/automatiser-relance-devis-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatiser relance devis n8n » |
| `/blog/bloquer-entrainement-ia-robots-txt` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « bloquer entraînement ia robots.txt » |
| `/blog/chatgpt-pro-ou-business-petite-equipe` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « chatgpt pro ou business » |
| `/blog/claude-code-skills` | billet de blog | oui | découverte | LEAD:pack-skills-claude-pme | « claude code skills » |
| `/blog/claude-duet-ou-claude-cowork` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude duet cowork » |
| `/blog/claude-max-pme` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude max » |
| `/blog/claude-microsoft-copilot-pme` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude copilot » |
| `/blog/claude-pro-vs-team` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude pro vs team » |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « cloud souverain français » |
| `/blog/cnil-email-professionnel-devine-prospection` | billet de blog | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « reconstitution adresse email professionnelle cnil » |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | billet de blog | oui | considération | APPEL15 | « logiciel sur mesure prix » |
| `/blog/comptes-ia-personnels-depart-salarie` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « départ salarié compte ia personnel » |
| `/blog/connecter-claude-wordpress-shopify-mcp` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude et wordpress » |
| `/blog/consultation-cse-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « consultation cse ia » |
| `/blog/contenu-ia-seo-google-penalise` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « contenu ia seo » |
| `/blog/creer-agent-ia-claude` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia claude » |
| `/blog/data-act-changement-fournisseur-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « data act frais de changement fournisseur » |
| `/blog/dust-avis-prix` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « dust avis » |
| `/blog/etre-cite-par-perplexity` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « comment être référencé sur perplexity » |
| `/blog/expertise-cse-projet-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « expertise cse nouvelles technologies ia » |
| `/blog/facture-electronique-reception-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « plateforme agréée facturation électronique » |
| `/blog/geo-local-recommande-par-les-ia` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « geo local » |
| `/blog/ia-agence-communication` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ia pour agences de communication » |
| `/blog/ia-auto-hebergee-open-webui-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « open webui » |
| `/blog/ia-cabinet-conseil` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia cabinet de conseil » |
| `/blog/ia-pme-guide-complet-2026` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia pme » |
| `/modeles-ia` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « modèles ia » |
| `/blog/ia-pour-powerpoint-entreprise` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « ia pour powerpoint » |
| `/blog/ia-reponse-appel-offres-pme` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « ia réponse appel d'offres » |
| `/blog/limova-avis-alternative` | billet de blog | oui | considération | APPEL15 | « limova avis » |
| `/blog/logiciel-seo-ia-pme` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « logiciel seo ia » |
| `/blog/make-avis-prix` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « make avis » |
| `/blog/microsoft-365-copilot-avis-prix` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « copilot prix » |
| `/blog/n8n-c-est-quoi` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n c'est quoi » |
| `/blog/plafond-depense-api-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « plafond dépense api openai » |
| `/blog/questionnaire-securite-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questionnaire de sécurité fournisseur ia » |
| `/blog/questions-editeur-logiciel-fonction-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questions fournisseur ia saas » |
| `/blog/refonte-site-seo-sans-perdre-trafic` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « refonte seo » |
| `/blog/registre-maitrise-ia-article-4` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « registre maîtrise ia article 4 » |
| `/blog/relance-factures-impayees-automatique-pme` | billet de blog | oui | découverte | LEAD:pack-skills-claude-pme | « relance factures impayées automatique » |
| `/blog/remplacer-excel-par-une-application` | billet de blog | oui | considération | APPEL15 | « remplacer excel par une application » |
| `/blog/risques-claude-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « risques claude pme » |
| `/blog/seo-geo-etre-cite-par-les-ia-generatives` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « generative engine optimization » |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | billet de blog | oui | découverte | LEAD:modele-tableau-de-bord-pme | « exemple de tableau de bord » |
| `/blog/transcription-reunions-ia-salaries` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ia compte rendu réunion » |
| `/blog/trier-emails-entrant-claude-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « trier emails claude n8n » |
| `/blog/veille-reglementaire-automatisee-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « veille réglementaire automatisée » |
| `/blog/workflow-erreur-n8n-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n error workflow » |
| `/blog/cepd-interet-legitime-ia-lignes-directrices` | actualité | oui | découverte | LEAD:charte-ia-entreprise | « intérêt légitime ia rgpd » |
| `/blog/claude-artefacts-applications-bureau` | actualité | oui | découverte | OFFRE_D30 | « artefact claude » |
| `/blog/claude-design-standalone-fermeture-14-decembre-2026` | actualité | oui | découverte | OFFRE_D30 | « claude design fermeture » |
| `/blog/claude-ship-pme` | actualité | oui | découverte | OFFRE_D30 | « claude ship » |
| `/blog/fiche-entreprise-chatgpt-business-hub` | actualité | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « fiche entreprise chatgpt » |
| `/blog/gemini-agent-minis-workspace-pme` | actualité | oui | découverte | LEAD:grille-cadrage-agent-ia | « gemini agent minis workspace » |
| `/lp/hub` | landing page (LP) | noindex | décision | CONTACT | - |
| `/lp/implementation-ia` | landing page (LP) | noindex | décision | CONTACT | - |
| `/lp/logiciel-metier` | landing page (LP) | noindex | décision | CONTACT | - |
| `/lp/site-web-intelligent` | landing page (LP) | noindex | décision | CONTACT | - |
| `/lp/systeme-acquisition` | landing page (LP) | noindex | décision | CONTACT | - |
| `/lp/systeme-ia-marketing` | landing page (LP) | noindex | décision | CONTACT | - |
| `/lp/visibilite-google-ia` | landing page (LP) | noindex | décision | CONTACT | - |
| `/tarifs` | tarifs | oui | décision | CONTACT | « tarif agence ia » |
| `/tarifs/marketing-digital` | tarifs | oui | décision | CONTACT | « prix site internet » |
| `/contact` | contact | oui | décision | CONTACT | - |
| `/audit-ia-pme` | page audit | oui | considération | AUDIT | « audit ia » |
| `/conformite-ia` | page audit | oui | considération | AUDIT | « conformité ai act » |
| `/formations/agents-ia` | formation | oui | décision | CONTACT | « formation agent ia » |
| `/formations/automatisation` | formation | oui | décision | CONTACT | « formation automatisation » |
| `/formations/chatgpt` | formation | oui | décision | CONTACT | « formation chatgpt » |
| `/formations/claude` | formation | oui | décision | CONTACT | « formation claude » |
| `/formations/claude-code` | formation | oui | décision | CONTACT | « formation claude code » |
| `/formations/ia-entreprise` | formation | oui | décision | CONTACT | « formation ia entreprise » |
| `/formations/ia-hotellerie-restauration` | formation | oui | décision | CONTACT | « formation ia restaurant » |
| `/formations/make` | formation | oui | décision | CONTACT | « formation make » |
| `/formations/n8n` | formation | oui | décision | CONTACT | « formation n8n » |
| `/agence` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |
| `/agence/methode` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |
| `/manifesto` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |
| `/technologies` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | « stack ia pour pme » |
| `/equipe/simon-beros` | auteur (équipe) | oui | après-vente/confiance | APPEL15 | « simon beros » |
| `/cgv` | légale / transparence | oui | hors funnel | AUCUN | - |
| `/mentions-legales` | légale / transparence | oui | hors funnel | AUCUN | - |
| `/politique-confidentialite` | légale / transparence | oui | hors funnel | AUCUN | - |
| `/sources-methodologie` | légale / transparence | oui | hors funnel | AUCUN | - |
| `/actualites` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | « claude actualité » |
| `/blog` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |
| `/cas-clients` | hub / index | oui | considération | AUDIT | « réalisations ia » |
| `/cas-usages` | hub / index | oui | considération | AUDIT | « cas d'usage ia en pme » |
| `/formations` | hub / index | oui | décision | CONTACT | « formation ia » |
| `/implantations` | hub / index | oui | considération | AUDIT | « agence ia france » |
| `/ressources` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |
| `/ressources/comparatifs` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |
| `/ressources/guides` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |
| `/ressources/outils` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |
| `/secteurs` | hub / index | oui | considération | AUDIT | - |
| `/services` | hub / index | oui | considération | AUDIT | « prestataire ia » |
| `/bienvenue/contact` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |
| `/bienvenue/livre-blanc` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |
| `/bienvenue/newsletter` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |
| `/plan-du-site` | utilitaire (plan du site) | hors sitemap | hors funnel | AUCUN | - |
| `/ressources/exemples-landing-pages` | autre (page bespoke) | oui | découverte | LEAD:grille-audit-site-internet | « landing page exemple » |
| `/ressources/templates-n8n` | autre (page bespoke) | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n templates » |

</details>

### 1.4 Pages à décider (quatre)

Aucune page n'a été créée le 25/12/2026. Ces quatre-là attendent une décision de Simon (section 7). Jusque-là, elles n'ont de ligne ni en 1.3 ni au registre ; leurs requêtes sont dans `docs/state/25-keywords-en-attente.json`. Une requête déjà suivie reste à la page servie qui la porte en attendant (`a_deplacer_a_la_creation`).

| Route | Type | Étape | CTA principal | Requête | Title proposé | H1 proposé | Méta proposée | Lot | Volume |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/implantations/bordeaux/agence-web` | implantation | décision | CONTACT | `agence web bordeaux` | Agence web à Bordeaux : site à 2 000 € HT, prix fixe | Agence web à Bordeaux : un prix fixe, un ingénieur qui vient vous voir | Agence web à Bordeaux pour TPE et PME : site vitrine 2 000 € HT, boutique 5 000 € HT, prix fixes, sans devis. Un ingénieur sur place, un site à votre nom. | P2 | 900 |
| `/implantations/bordeaux/consultant-seo` | implantation | considération | AUDIT | `consultant seo bordeaux` | Consultant SEO à Bordeaux : référencement dès 649 € | Consultant SEO à Bordeaux : être trouvé par vos clients de la métropole | Consultant SEO à Bordeaux : fiche Google, pages, contenus, demandes comptées. 649 € HT par mois, trois mois d'engagement, premier échange gratuit. | P2 | 700 |
| `/services/site-internet-restaurant` | sous-service | considération | AUDIT | `création site internet restaurant` | Création de site internet de restaurant : 2 000 € HT | Création de site internet pour restaurant : la carte, la réservation, rien de caché | Site internet pour restaurant : carte lisible sur téléphone, réservation, horaires justes sur Google, plusieurs langues. Cinq pages, 2 000 € HT, prix fixe. | P1 | 250 |
| `/services/agence-no-code` | service autonome | considération | AUDIT | `agence no code` | Agence no-code : Make, n8n, Webflow, ou du code | Agence no-code : l'outil simple d'abord, le code s'il le faut | Agence no-code pour PME : Make, n8n et Webflow quand ils suffisent, du code quand ils débordent. Prix de départ affichés, audit gratuit. | P1 | 1 600 |

- **Bordeaux.** La seule ville où Waimia a une adresse, et un site y est livré, celui de Createca. `/implantations/bordeaux` garde « agence ia bordeaux » et lierait les deux pages. Aucune autre ville ne se dédouble.
- **Restaurant.** Sans restaurant à montrer, la page ne se crée pas : elle attend que le site d'Izakaya Marrakech soit à son adresse.
- **No-code.** Simon a écarté cette offre tant qu'aucune mission n'est documentée (A-D15). Google montre déjà nos pages de villes sur « agence no code » suivi d'une ville.
- Une page créée reçoit trois liens dans le texte d'autres pages le jour même : la garde de la CI l'exige.

**Sites par métier** (Simon, 24/12/2026) : artisan, avocat et expert-comptable ont leur page ; aucune sur un métier de la santé pour l'instant. La page du secteur garde l'IA du métier et lie la page du site. Un lot qui réécrit l'une d'elles garde ce qui suit :

- **Avocat**, sur la page et dans le site livré : l'article 10 du RIN (https://cnb.avocat.fr/medias/rinconsolide-final---maj-05112026-6aee010904c353.80943467.pdf, version au 5/11/2026) et le vademecum de communication du CNB (https://cnb.avocat.fr/medias/cnb-vademecum-communication-des-avocats-2023-68f7815619c912.87094910.pdf). Aucune mention comparative ; « spécialiste » réservé au titulaire du certificat ; toute publicité communiquée sans délai au conseil de l'Ordre ; ni téléphone ni SMS pour solliciter : la relance se fait par e-mail ; le conseil de l'Ordre informé de l'ouverture du site et de ses noms de domaine ; aucun encart publicitaire.
- **Expert-comptable** : le décret 2012-432 du 30 mars 2012, articles 151 à 154 et 158, cités sur la page.
- **Preuve** : `/cas-clients/desangles-peinture` pour l'artisan. Aucun cas publié n'est un cabinet ni une application mobile, et chaque page le dit.

## 2. Requêtes

### 2.1 Règles

1. **Une question, une page.** Une requête vise une page et une seule. `docs/seo/keywords.json` (champ `target`) dit laquelle : c'est la seule source, et la seule à corriger.
2. **Avant d'écrire**, une page neuve comme un article, on cherche la page qui répond déjà : la requête et ses synonymes dans `keywords.json`, puis les mots dans `src/content`. Elle existe : on la complète. Elle n'existe pas : il faut une demande mesurée et une preuve à montrer.
3. **Un besoin, une page.** Deux requêtes disent le même besoin quand elles ne diffèrent que par l'ordre des mots, le pluriel, la taille d'entreprise ou un synonyme (agence, cabinet, expert ou freelance ; installer ou installation ; audit ou diagnostic). Deux pages pour un même besoin : seulement avec une raison écrite en 2.5.
4. La cible est une page servie et indexable, jamais la source d'une redirection. Une page indexable porte au moins une requête, ou « aucune » avec sa raison (2.4).
5. La requête principale d'une page est son sujet : ses mots vont au title, au H1 et dans les 100 premiers mots (critère 1). Ceux qui manquent sont en 2.9.
6. Avant de changer un title ou un H1, lire la page de résultats dans Google, en France. Si elle ne montre aucun prestataire, une page de service ne prend pas la requête.
7. Une nouveauté d'éditeur ou une version d'outil met à jour le guide de l'outil. Un métier a une page, celle de `/secteurs`.
8. Une page protégée garde sa requête par défaut ; un lot nommé peut la changer avec sa mesure (section 0).
9. La série « mot + claude + pme ou tpe » (test, charte, dangers, sensibilisation : 26 requêtes au relevé W52, un seul clic) a la forme d'un outil de suivi, pas d'une demande : elle ne fonde ni priorité ni geste.

### 2.2 Requêtes arbitrées (90 lignes)

Les requêtes dont la page n'allait pas de soi, et pourquoi. Toutes les autres sont dans `docs/seo/keywords.json`, avec leur page, leur volume et leur difficulté.

<details><summary>Table complète</summary>

| Requête | Volume | Page | Raison |
| --- | --- | --- | --- |
| `agence ia pme` | 70 | `/` | même requête que « agence ia pour pme » |
| `agence ia` | 1 199 | `/` | l'accueil porte la requête, pas de page dédiée (Q10, A-D2) |
| `ia en entreprise` | 585 | `/` | mêmes mots que « entreprise ia » |
| `waimia` | n.m. | `/` | requête de marque, tenue hors de `keywords.json` |
| `wimea` | 260 | `/` | la marque mal écrite ; `/agence` le dit déjà (« Waimia (parfois écrit Wimea) », `31-recos-ahrefs-semrush.md:74`) |
| `exemples agent ia entreprise` | n.m. | `/blog/agent-ia-entreprise-exemples` | même besoin que « exemple agent ia » ; « agent ia en entreprise » reste au service |
| `agent ia gratuit` | 590 | `/blog/agent-ia-gratuit` | le billet dédié ; le guide de définition y renvoie |
| `agent ia 24/7 pour pme` | 30 | `/blog/agents-ia-toujours-actifs-pme` | même question que « agent ia toujours actif » |
| `ai act` | 4 400 | `/blog/ai-act-pme-utilisatrice-ia` | le guide du silo conformité ; `/conformite-ia` mène à l'audit |
| `skills claude code` | 64 | `/blog/claude-code-skills` | même requête que « claude code skills » |
| `claude teams plan` | 40 | `/blog/claude-pro-vs-team` | la seule page que Google montre sur cette requête |
| `ia pour agences de communication` | n.m. | `/blog/ia-agence-communication` | le billet rejoint `/secteurs/agence` quand Google aura lu cette page (2.3) |
| `ia cabinet de conseil` | 0 | `/blog/ia-cabinet-conseil` | l'IA pour son métier ; le billet rejoint `/secteurs/conseil` quand Google aura lu cette page (2.3) |
| `ia pme` | 185 | `/blog/ia-pme-guide-complet-2026` | on cherche à comprendre, pas une agence : le guide général |
| `n8n c'est quoi` | 450 | `/blog/n8n-c-est-quoi` | la page de définition |
| `migration seo` | 480 | `/blog/refonte-site-seo-sans-perdre-trafic` | même besoin que « refonte seo » ; le guide de la refonte n'y consacre qu'une section |
| `service client ia` | 188 | `/cas-usages/support-sav` | le cas d'usage : par quoi commencer ; le service vend le chatbot |
| `conformité ia entreprise` | 86 | `/conformite-ia` | la page du silo, qui mène à l'audit |
| `formation agent ia` | 99 | `/formations/agents-ia` | la page de cette formation |
| `formation claude cowork` | 90 | `/formations/claude` | intention d'achat : la formation |
| `formation ia entreprise` | 800 | `/formations/ia-entreprise` | Google classe mieux cette page (9,7, 13 impressions) que le hub `/formations` (34,8, 16 impressions) |
| `formation ia générative` | 353 | `/formations/ia-entreprise` | la page de vente a repris les billets sur la formation |
| `agence seo bordeaux` | 1 882 | `/implantations/bordeaux` | portée en attendant la page de Bordeaux sur le référencement (1.4) |
| `agence web bordeaux` | 900 | `/implantations/bordeaux` | portée en attendant la page de Bordeaux sur les sites (1.4) |
| `agence ia marseille` | 70 | `/implantations/marseille` | « agence no code marseille » écartée : pas d'offre no code (A-D15) |
| `agence ia france` | 170 | `/implantations` | une liste de villes y répond mieux que l'accueil |
| `modèles ia` | n.m. | `/modeles-ia` | page créée le 25/12/2026 ; absente des exports, jugée sur ses impressions GSC |
| `claude team vs chatgpt business` | n.m. | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | le comparatif des assistants a repris le billet des offres d'équipe |
| `formateur ia` | 390 | `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | la page compare organisme, indépendant et agence ; « formation ia » reste au hub (Q8) |
| `automatisation comptabilité` | 20 | `/ressources/guides/automatisation-comptable` | même intention que « automatisation comptable » |
| `chatgpt entreprise` | 376 | `/ressources/guides/chatgpt-business` | la requête mène à l'éditeur : le guide |
| `clé api claude` | 105 | `/ressources/guides/claude-api` | obtenir une clé est une section du guide ; le billet sur les clés dit comment les ranger |
| `prix api claude` | 80 | `/ressources/guides/claude-api` | le guide y répond ; l'outil des prix compare quatre éditeurs |
| `mods claude code sécurité` | n.m. | `/ressources/guides/claude-code-entreprise` | le guide de Claude Code en entreprise a repris le billet |
| `claude cowork` | 3 389 | `/ressources/guides/claude-cowork` | le guide ; le billet qui le compare à Claude Duet garde sa propre requête |
| `claude pro` | 2 844 | `/ressources/guides/claude-fonctionnalites-pme` | le hub des prix (D24 de R1) |
| `claude team` | 592 | `/ressources/guides/claude-fonctionnalites-pme` | le hub des prix (D24 de R1) |
| `claude ia` | 301 000 | `/ressources/guides/claude-ia` | le guide pilier ; Claude reste discret à l'accueil, que Google montre pourtant (7,1, 33 impressions) |
| `claude extension` | 770 | `/ressources/guides/claude-in-chrome-entreprise` | le guide a repris le billet redirigé que Google classait, et ses variantes |
| `claude pme` | 20 | `/ressources/guides/claude-pme` | le guide du déploiement |
| `claude skill` | 400 | `/ressources/guides/claude-skills` | l'intention générale : le guide ; le billet garde « claude code skills » |
| `formation ia certifiante` | 700 | `/ressources/guides/financement-formation-ia-opco` | aucune formation Waimia ne délivre de certification RS ou RNCP : le guide du financement le dit |
| `hermes agent` | 14 800 | `/ressources/guides/hermes-agent` | le guide ; le service garde « hermes agent entreprise » |
| `hostinger n8n` | 232 | `/ressources/guides/n8n-auto-heberge-rgpd` | où héberger n8n : le guide de l'auto-hébergement |
| `n8n prix` | 134 | `/ressources/guides/n8n-prix` | le prix du logiciel : le guide ; le service garde « agence n8n » |
| `publicité chatgpt` | n.m. | `/ressources/guides/publicite-chatgpt` | « Un guide informatif sourcé chez OpenAI et Google » (`26-reponses-simon-2026-12-10.md:27`) |
| `refonte de site` | 720 | `/ressources/guides/refonte-site-internet` | même besoin que « refonte site internet » |
| `automatisation ia` | 1 000 | `/ressources/guides/taches-a-automatiser-pme` | la page de résultats du 2/12 ne montre que des définitions et des guides, aucun prestataire |
| `tutoriel make` | 20 | `/ressources/guides/tutoriel-make-tri-emails-claude` | « tutoriel claude » écartée : trop large |
| `audit de site web` | 720 | `/ressources/outils/grille-audit-site-internet` | la grille à remplir a repris le billet qui disait quoi contrôler |
| `kit conformité claude en entreprise` | 0 | `/ressources/outils/kit-conformite-claude-entreprise` | « claude entreprise » reste au service |
| `création site internet marque blanche` | 100 | `/secteurs/agence` | la page du partenariat, ouverte à Google le 25/12/2026 |
| `agent ia comptable` | 50 | `/secteurs/comptabilite` | motif « agent IA pour [métier] » des pages de secteur |
| `ia expert comptable` | 117 | `/secteurs/comptabilite` | la page du métier, qui a repris le cas d'usage de la comptabilité |
| `agent ia cabinet de conseil` | n.m. | `/secteurs/conseil` | motif « agent IA pour [métier] » des pages de secteur |
| `ia recrutement bordeaux` | 140 | `/secteurs/rh-recrutement` | la page du métier, qui dit que Waimia est basée à Bordeaux (« Bordeaux, à uniformiser sur tout le site », `docs/seo/journal.md:3676`) |
| `agence chatbot ia` | 140 | `/services/agent-support-client` | même requête que « agence chatbot » |
| `chatbot support it` | 70 | `/services/agent-support-client` | même besoin que « chatbot support informatique » |
| `consultant chatbot ia` | 40 | `/services/agent-support-client` | même besoin que « agence chatbot ia » |
| `agent ia open source entreprise` | n.m. | `/services/agents-ia-open-source` | les mots du H1 du service ; le billet des agents toujours actifs compare open source et propriétaire |
| `agence de développement ia` | 100 | `/services/applications-internes` | même besoin que « développement ia sur mesure » |
| `agence web intranet` | 70 | `/services/applications-internes` | un intranet sert aux équipes, comme les applications internes |
| `création application métier` | 260 | `/services/applications-internes` | mots d'achat : la page de service, pas le billet d'exemples |
| `devis application web` | 90 | `/services/applications-internes` | l'outil métier, pas le site codé |
| `freelance make` | 30 | `/services/automatisation-make` | un prestataire pour Make, comme « agence make » |
| `cabinet conseil ia` | 150 | `/services/consultant-ia-claude` | un prestataire recherché : la page du silo conseil (clé `cabinet conseil`, 2.5) |
| `cabinet ia` | 60 | `/services/consultant-ia-claude` | même besoin que « cabinet de conseil ia » |
| `expert intelligence artificielle` | 390 | `/services/consultant-ia-claude` | même requête que « expert ia » |
| `erp sur mesure` | 249 | `/services/erp-crm-sur-mesure` | une seule page pour l'ERP et le CRM faits sur mesure |
| `agence ia marketing` | 140 | `/services/ia-marketing` | page unique du marketing (Q22) |
| `agence chatgpt` | 90 | `/services/integration-chatgpt-openai` | un prestataire, pas une session de formation |
| `expert chatgpt` | 90 | `/services/integration-chatgpt-openai` | même besoin que « agence chatgpt » |
| `claude pour les entreprises` | n.m. | `/services/integration-claude` | même requête que « claude entreprise » |
| `entreprise claude` | 60 | `/services/integration-claude` | même requête que « claude entreprise », à l'ordre près |
| `prestataire claude code` | n.m. | `/services/integration-claude` | même besoin que « agence claude code » |
| `installer openclaw` | 170 | `/services/integration-openclaw` | un prestataire l'installe : le service ; le guide dit comment faire seul |
| `claude enterprise` | 390 | `/services/licences-claude-team-enterprise` | le nom de l'offre que la page configure (Q20) |
| `agence création saas` | 170 | `/services/mvp-saas` | même besoin que « développement saas sur mesure » ; `/secteurs/startup-logiciel` garde l'IA à mettre dans un SaaS existant |
| `logiciel saas sur mesure` | 270 | `/services/mvp-saas` | même besoin que « développement saas sur mesure » |
| `price lovable` | 390 | `/services/mvp-saas` | la page a repris Lovable ; son prix se cite, sans en faire un sujet |
| `agence de référencement ia` | 150 | `/services/referencement-ia` | le référencement dans les réponses des IA, pas dans Google (A-D14) |
| `agence refonte site web` | 350 | `/services/site-web-ia` | un prestataire : la page qui vend ; le guide garde « refonte site internet » |
| `développement site internet` | 390 | `/services/sur-mesure-headless` | même besoin que « développement site web » |
| `entreprise de développement web` | 480 | `/services/sur-mesure-headless` | même besoin que « agence développement web » |
| `agence automatisation ia` | 700 | `/services/systemes-operationnels-ia` | la page que Google montre déjà, et celle du silo (A-D1) |
| `automatisation ia entreprise` | 70 | `/services/systemes-operationnels-ia` | le 23/11, DuckDuckGo ne montrait que des guides (« guides et comparatifs d'outils », `docs/strategy/18-absorption-seo-virtuoseweb.md:52`) ; si Google fait de même, la requête va au guide des tâches à automatiser |
| `consultant automatisation` | 100 | `/services/systemes-operationnels-ia` | même besoin que « freelance automatisation » |
| `intégration ia` | 260 | `/services/systemes-operationnels-ia` | intégrer l'IA sans nommer d'outil ; `/services/integration-claude` ne met en place que Claude |
| `standardiser les opérations` | n.m. | `/services/systemes-operationnels-ia` | le cas d'usage qui la portait a rejoint cette page |
| `tarif agence ia` | 20 | `/tarifs` | `/tarifs` porte les prix de l'IA ; `/tarifs/marketing-digital` ne traite que du marketing |

</details>

**Mots à écrire dans la page.** Requêtes dont un mot plein manque encore au texte servi de leur page. Le mot s'écrit là où il répond à quelqu'un, à la prochaine reprise de la page ; s'il ne s'y dit pas naturellement, la requête change de page ou reste sans.

<details><summary>Table complète</summary>

| Page | Recherches par mois | Requêtes (mots qui manquent) |
| --- | --- | --- |
| `/services/seo-geo-contenu` | 7 540 | « accompagnement seo » (accompagnement) ; « consultant seo » (consultant) ; « freelance seo » (freelance) ; « consultant référencement naturel » (consultant) ; « consulting seo » (consulting) |
| `/implantations/bordeaux` | 5 742 | « agence seo bordeaux » (seo) ; « agence ads bordeaux » (ads) ; « consultant seo bordeaux » (consultant, seo) ; « agence marketing digital bordeaux » (marketing, digital) ; « agence sea bordeaux » (sea) ; « agence marketing bordeaux » (marketing) ; « agence digital bordeaux » (digital) ; « expert seo bordeaux » (expert, seo) |
| `/services/redaction-seo-contenu` | 2 410 | « agence éditoriale » (editoriale) ; « agence création de contenu » (creation) ; « création de contenu web » (creation) ; « tarif rédaction web » (tarif) ; « rédacteur web seo freelance » (freelance) |
| `/services/publicite-en-ligne` | 2 360 | « agence analytics » (analytics) ; « expert sea » (expert) ; « agence google analytics » (analytics) |
| `/services/audit-seo-technique` | 2 195 | « audit référencement naturel » (naturel) ; « audit seo complet » (complet) ; « audit positionnement seo » (positionnement) ; « audit seo wordpress » (wordpress) |
| `/services/consultant-ia-claude` | 1 820 | « expert ia » (expert) ; « expert intelligence artificielle » (expert) ; « consult ia » (consult) ; « consulting ia » (consulting) ; « architecte ia » (architecte) ; « conseil stratégie ia » (strategie) |
| `/ressources/outils/modele-tableau-de-bord-pme` | 1 600 | « tableau de bord excel » (excel) |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | 1 550 | « tableau de bord rh » (rh) ; « tableau de bord financier » (financier) |
| `/` | 1 485 | « ia en entreprise » (entreprise) ; « entreprise ia » (entreprise) ; « wimea » (wimea) ; « intégrateur ia » (integrateur) ; « agence accompagnement ia » (accompagnement) ; « société ia » (societe) |
| `/services/referencement-ia` | 1 070 | « agence gso » (gso) ; « consultant geo » (consultant) |
| `/services/applications-internes` | 929 | « creation logiciel sur mesure » (creation) ; « création application métier » (creation) ; « logiciel de gestion sur mesure » (gestion) ; « agence web intranet » (intranet) |
| `/services/agent-support-client` | 613 | « chatbot site web » (web) ; « chatbot entreprise » (entreprise) ; « chatbot call center » (call, center) ; « chatbot helpdesk » (helpdesk) ; « chatbot support it » (it) ; « chatbot relation client » (relation) ; « consultant chatbot ia » (consultant) |
| `/services/landing-pages-tunnels` | 600 | « landing page définition » (definition) |
| `/blog/facture-electronique-reception-pme` | 590 | « facturation électronique calendrier » (calendrier) |
| `/services/sur-mesure-headless` | 480 | « entreprise de développement web » (entreprise) |
| `/ressources/guides/n8n-auto-heberge-rgpd` | 432 | « hostinger n8n » (hostinger) ; « n8n self hosted » (self, hosted) ; « n8n 3 » (3) |
| `/services/mvp-saas` | 390 | « price lovable » (price) |
| `/services/shopify` | 390 | « consultant seo e-commerce » (consultant) |
| `/ressources/guides/claude-fonctionnalites-pme` | 341 | « claude price » (price) |
| `/ressources/guides/choisir-agence-ia-pme` | 320 | « meilleure agence ia » (meilleure) |
| `/services/webflow` | 320 | « expert webflow » (expert) ; « freelance webflow » (freelance) |
| `/services/seo-local` | 260 | « freelance seo local » (freelance) |
| `/secteurs/esn` | 235 | « logiciel gestion devis esn » (gestion) |
| `/secteurs/rh-recrutement` | 140 | « ia recrutement bordeaux » (bordeaux) |
| `/services/integration-openclaw` | 140 | « agence openclaw » (agence) |
| `/services/prospection-automatisee` | 110 | « automatisation prospection » (automatisation) ; « ia équipe commerciale » (equipe) |
| `/services/site-internet-artisan` | 110 | « création site internet paysagiste » (paysagiste) |
| `/secteurs/conseil` | 97 | « création site internet cabinet de conseil » (creation, site, internet) |
| `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | 90 | « claude code vs cursor » (cursor) ; « meilleure ia pour coder » (meilleure, coder) |
| `/ressources/outils/charte-ia-entreprise` | 90 | « charte utilisation ia » (utilisation) |
| `/ressources/guides/claude-code-entreprise` | 70 | « mods claude code » (mods) ; « claude code mod » (mod) ; « mods claude code sécurité » (mods) |
| `/tarifs/marketing-digital` | 70 | « tarif agence de communication digitale » (digitale) |
| `/services/agents-ia` | 60 | « agence création agents ia » (creation) |
| `/ressources/guides/claude-cowork` | 40 | « claude ai cowork » (ai) |
| `/secteurs/comptabilite` | 40 | « claude finance » (finance) |
| `/implantations/marseille` | 20 | « automatisation vocale par ia pour les entreprises marseille fr fr » (vocale) |
| `/services/ia-marketing` | 20 | « automatisation réseaux sociaux » (automatisation) |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | n.m. | « profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ? » (profound, couvre, suffisamment, plateformes) |
| `/ressources/guides/aides-financement-projet-ia` | n.m. | « impulsion ia 2027 » (impulsion) |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | n.m. | « quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ? » (utiliser) |
| `/ressources/guides/chatgpt-business` | n.m. | « actions personnalisées gpt plugin » (actions, personnalisees) ; « migrer compte chatgpt personnel vers business » (migrer) |
| `/ressources/guides/gemini` | n.m. | « google workspace agents ia mcp » (mcp) |
| `/ressources/guides/openclaw` | n.m. | « openclaw 2.0 migration » (migration) |
| `/secteurs/e-commerce` | n.m. | « ia e-commerçant » (ecommercant) |
| `/services/integration-hermes-agent` | n.m. | « agence hermes agent » (agence) |
| `/services/systemes-operationnels-ia` | n.m. | « implémentation ia pme » (implementation) ; « standardiser les opérations » (operations) |

</details>

### 2.3 Décisions de rattachement

- « claude entreprise », « entreprise claude » et « claude pour les entreprises » : `/services/integration-claude`. « claude enterprise » : `/services/licences-claude-team-enterprise`, le nom de l'offre.
- « application métier sur mesure » : `/services/applications-internes`, parce que « sur mesure » porte une intention d'achat. Le billet `/blog/application-metier-exemples-pme` n'a plus ces mots au title ni au H1 et lie le service. Base au relevé W52 : le billet sort à 18,0 avec 195 impressions, le service à 51,4 avec 223 impressions. Si la meilleure position du site sur la requête recule de plus de trois places 28 jours après la lecture des deux pages par Google, le title et le H1 du billet reviennent.
- « logiciel sur mesure », « développement logiciel sur mesure », « back-office » et « portail client » : une seule page aussi, `/services/applications-internes`, qui a repris les trois autres services.
- « automatisation comptable » : le guide `/ressources/guides/automatisation-comptable`. Google y classe des guides écrits pour des PME et montre déjà le nôtre (8, 4 impressions, W52). `/secteurs/comptabilite` prend « ia expert comptable ».
- « automatisation ia » et « automatisation des processus » : le guide `/ressources/guides/taches-a-automatiser-pme`. On y cherche une définition, pas une agence. « agence automatisation ia » et « agence automatisation » : `/services/systemes-operationnels-ia` (A-D1).
- « formation ia entreprise » : `/formations/ia-entreprise` (9,7 en W52, contre 34,8 pour le hub `/formations`, qui garde « formation ia »).
- « intégrateur crm » : `/services/crm-scoring-routing`. « crm sur mesure » : `/services/erp-crm-sur-mesure`, la page qui vend, au lieu d'un comparatif.
- « agence de génération de leads » : `/services/prospection-automatisee`. Un seul abonnement, une seule page.
- « chatgpt entreprise » : le guide `/ressources/guides/chatgpt-business`. La requête mène à l'éditeur ; le service `/services/integration-chatgpt-openai` prend « agence chatgpt ».
- « claude team », « claude pro » : le hub des prix, `/ressources/guides/claude-fonctionnalites-pme` (D24 de R1). Google ne montre que le billet `/blog/claude-pro-vs-team`, qui garde « claude pro vs team » et lie le hub.
- « risques claude pme » : `/blog/risques-claude-pme`.
- « audit geo ia » : `/services/referencement-ia`, qui fait l'audit ; « audit geo » : le guide `/ressources/guides/audit-geo-pme`, qui en apprend la méthode (clé `audit geo`, 2.5). Toute requête « geo » qui vise un service vise celui-ci (D25 de R1).
- « plateforme agréée facturation électronique » : le billet `/blog/facture-electronique-reception-pme`, étendu à toute la réforme.
- « agence marketing automation » (1 000, KD 18) et « marketing automation » : `/services/ia-marketing`, page unique du marketing (Simon, 24/12/2026).
- Implantations : la requête principale est « agence ia [ville] ». Les dix villes restent au sitemap (D29 de R1) ; Toulouse, Marseille et Lille disent l'intervention à distance depuis Bordeaux (« à distance » 17, 10 et 11 fois : compte exact des champs français du JSON).
- Tarifs : « tarif agence ia » et « prix agence automatisation ia » vont à `/tarifs` ; « prix site internet » à `/tarifs/marketing-digital`.
- Un secteur sans impression dans GSC 28 jours après sa lecture par Google passe en `seo.noindex`. Règle : « Pages créées les 12 et 13 octobre sans requête suivie » (décision 5 du 14/10, `docs/seo/journal.md:3675`).

**Deux articles attendent.** `/blog/ia-cabinet-conseil` (« ia cabinet de conseil ») doit rejoindre `/secteurs/conseil`, et `/blog/ia-agence-communication` (« ia pour agences de communication ») doit rejoindre `/secteurs/agence`. Google n'a pas encore lu les deux pages qui restent : il les a vues en noindex. La redirection se pose le jour où l'inspection d'adresse donne une date de lecture postérieure au 25/12/2026.

**Requêtes classées sur une autre page que leur cible** : la routine les liste chaque semaine (`docs/seo/data/latest.json`, `visible` et `onTarget = false`) ; 22 au relevé W52, avant les fusions. Celles qui sont la requête principale d'une page sont suivies en 2.7.

### 2.4 Pages indexables sans requête (15)

Pages servies et indexables qu'aucune entrée de `keywords.json` ne vise, avec la raison.

| Page | Raison |
| --- | --- |
| `/secteurs/therapeutes` | la santé n'est pas un axe pour l'instant (D12 de R1) ; Q1 (« réécrire TOUS les secteurs », `25-reponses-simon-2026-12-07.md:5`) la garde en ligne |
| `/contact` | page de conversion ; la marque est portée par l'accueil |
| `/agence` | page de confiance ; « waimia » est portée par l'accueil |
| `/agence/methode` | page de confiance |
| `/manifesto` | page de marque, sans demande mesurée |
| `/cgv` | page légale |
| `/mentions-legales` | page légale |
| `/politique-confidentialite` | page légale |
| `/sources-methodologie` | page de transparence |
| `/blog` | liste ; chaque billet porte sa requête |
| `/ressources` | filtre du hub (« des liens filtrables dans ressource », `docs/seo/journal.md:3721`) |
| `/ressources/comparatifs` | filtre du hub |
| `/ressources/guides` | filtre du hub |
| `/ressources/outils` | filtre du hub |
| `/secteurs` | liste des métiers ; chaque métier porte sa requête |

### 2.5 Un besoin, plusieurs pages : les cas admis

Deux requêtes de même forme après normalisation stricte (section 0) qui visent deux pages sont un défaut, sauf ces quatre clés :

- clé `cabinet conseil` : l'ordre des mots porte l'intention. « cabinet de conseil ia » cherche un prestataire (`/services/consultant-ia-claude`), « ia cabinet de conseil » cherche l'IA pour son métier (`/blog/ia-cabinet-conseil`, bientôt dans `/secteurs/conseil`, 2.3).
- clé `agent claude` : « agent ia claude » = créer un agent avec Claude ; « claude agent » = l'agent hébergé que vend Anthropic.
- clé `agence referencement` : le mot « ia », retiré par la normalisation, fait la différence entre `/services/seo-geo-contenu` et `/services/referencement-ia`.
- clé `audit geo` : « audit geo ia » cherche un prestataire (`/services/referencement-ia`), « audit geo » la méthode (`/ressources/guides/audit-geo-pme`).

Au sens large (2.1, règle 3), 22 besoins gardent plusieurs pages parce que l'intention change. Chaque ligne nomme toutes leurs pages, une requête de chacune et les mots de son title ou de son H1 qui le montrent. Les 18 premières viennent d'un calcul (annexe B, aide BS), les 4 dernières d'une relecture.

| Besoin | Page, requête et preuve servie | Raison |
| --- | --- | --- |
| IA en entreprise | `/` : « ia en entreprise », title « Agence IA pour PME » ; `/blog/ia-pme-guide-complet-2026` : « ia pme », title « le guide, chiffres Insee » | trouver une agence, ou comprendre |
| agent IA | `/ressources/guides/agent-ia-definition` : « agent ia », title « c'est quoi ? Définition » ; `/services/agents-ia` : « agent ia entreprise », title « conception, mise en production » | apprendre ce qu'est un agent, ou en faire construire un |
| agent Claude | `/blog/creer-agent-ia-claude` : « agent ia claude », title « Créer un agent IA avec Claude » ; `/ressources/guides/claude-managed-agents` : « claude agent », title « Claude Managed Agents » | créer un agent avec Claude, ou l'agent hébergé d'Anthropic (clé `agent claude`) |
| Hermes Agent | `/ressources/guides/hermes-agent` : « hermes agent », H1 « l'agent open source qui apprend » ; `/services/integration-hermes-agent` : « hermes agent entreprise », title « intégration et installation » | découvrir le logiciel, ou le faire installer |
| agence d'agents IA | `/services/agents-ia` : « agence agent ia », title « conception, mise en production » ; `/secteurs/conseil` : « agent ia cabinet de conseil », title « IA pour cabinet de conseil » | « cabinet de conseil » y est le métier du lecteur, pas le prestataire cherché |
| automatisation IA | `/ressources/guides/taches-a-automatiser-pme` : « automatisation ia », title « par où commencer » ; `/services/systemes-operationnels-ia` : « automatisation ia entreprise », title « Agence automatisation IA » | choisir ses premières tâches, ou faire faire par une agence |
| exemple de tableau de bord | `/ressources/outils/modele-tableau-de-bord-pme` : « modèle de tableau de bord », title « Modèle de tableau de bord PME » ; `/blog/tableau-de-bord-pme-quelles-donnees-suivre` : « exemple de tableau de bord », title « Exemple de tableau de bord de PME » | un fichier à télécharger, ou les chiffres à y mettre |
| Claude | `/services/integration-claude` : « claude entreprise », title « agence Claude pour PME » ; `/ressources/guides/claude-pme` : « claude pme », title « guide, coût et plan sur 90 jours » ; `/ressources/guides/claude-ia` : « claude ia », title « le guide complet pour bien l'utiliser » | le faire installer par une agence, le déployer soi-même, ou apprendre à s'en servir |
| comptabilité | `/ressources/guides/automatisation-comptable` : « ia comptabilité », title « quoi déléguer, dans quel ordre » ; `/secteurs/comptabilite` : « ia comptable », title « IA pour expert-comptable » | la comptabilité d'une PME, ou le travail d'un cabinet |
| audit ou diagnostic IA | `/audit-ia-pme` : « audit ia », title « 45 min, vos tâches classées » ; `/ressources/diagnostics/maturite-ia` : « diagnostic ia », title « votre maturité IA en 10 questions » | un rendez-vous avec Waimia, ou un questionnaire à remplir seul |
| audit de visibilité dans les IA | `/services/referencement-ia` : « audit geo ia », title « être cité par ChatGPT » ; `/ressources/guides/audit-geo-pme` : « audit geo », title « les contrôles à faire avant d'en payer un » ; `/ressources/outils/grille-audit-visibilite-ia-geo` : « audit visibilité ia », title « grille GEO » | le commander, apprendre à le faire, ou prendre la grille à remplir |
| CRM | `/services/crm-scoring-routing` : « crm ia », title « Intégrateur CRM pour PME » ; `/ressources/comparatifs/meilleurs-crm-pme` : « crm pme », title « lequel choisir, prix et limites » | le faire brancher, ou le choisir |
| agence web | `/services/sur-mesure-headless` : « agence développement web », title « site codé, rapide, à vous » ; `/secteurs/conseil` : « création site internet cabinet de conseil », title « IA pour cabinet de conseil » | le site d'un métier est une partie de la page du métier, sauf pour l'artisan, l'avocat et l'expert-comptable, qui ont leur page (1.4) |
| développement de site | `/services/sur-mesure-headless` : « développement site web », H1 « code documenté, remis et transférable » ; `/services/site-web-ia` : « création site internet pme », title « Création de site internet pour PME » | un site codé de bout en bout, ou un site de PME, quelle que soit la technique |
| formation IA | `/formations/ia-entreprise` : « formation ia entreprise », title « Formation IA en entreprise » ; `/formations` : « formation ia », H1 « choisissez le programme » | une session pour son entreprise, ou la liste des programmes |
| OpenClaw | `/ressources/guides/openclaw` : « openclaw », H1 « l'agent open source à durcir » ; `/services/integration-openclaw` : « openclaw entreprise », title « installation et sécurisation » | découvrir l'outil, ou le faire installer |
| prestataire IA | `/` : « agence ia », title « Agence IA pour PME » ; `/services` : « prestataire ia », title « Prestataire IA pour PME » ; `/services/consultant-ia-claude` : « consultant ia », title « Consultant IA pour PME » ; `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` : « formateur ia », title « organisme, indépendant ou agence » ; `/blog/ia-cabinet-conseil` : « ia cabinet de conseil », title « propositions, synthèses, slides » | une agence, toutes ses offres, une personne qui conseille, un formateur, ou l'IA pour son métier (clé `cabinet conseil`) |
| agence de référencement | `/services/seo-geo-contenu` : « agence de référencement », title « référencement naturel à prix fixe » ; `/services/referencement-ia` : « agence de référencement ia », title « être cité par ChatGPT » | les résultats de Google, ou les réponses des IA |
| offre Claude Team | `/ressources/guides/claude-fonctionnalites-pme` : « claude team », title « Prix de Claude » ; `/blog/claude-pro-vs-team` : « claude teams plan », title « quel plan choisir » | le hub des prix porte l'offre ; le billet compare deux abonnements |
| service client | `/services/agent-support-client` : « chatbot service client », title « Chatbot service client » ; `/cas-usages/support-sav` : « service client ia », H1 « automatisation du service client » | commander un chatbot, ou choisir ce qu'on automatise d'abord |
| AI Act | `/conformite-ia` : « conformité ai act », title « ce qu'une PME doit écrire » ; `/blog/ai-act-pme-utilisatrice-ia` : « ai act pme », title « vos obligations avec ChatGPT ou Claude » | la page qui mène à l'audit, ou ce que la loi demande à une PME qui utilise l'IA |
| application mobile ou logiciel | `/services/application-mobile` : « développement application mobile », title « Développement d'application mobile » ; `/services/applications-internes` : « application métier sur mesure », title « Logiciel métier sur mesure pour PME » | saisir hors ligne sur un téléphone, ou un outil pour l'équipe dans le navigateur |

### 2.6 Pages protégées (26)

La définition est en section 0. La table garde la base W50, sur laquelle la liste est fondée. Requête du top 10 : la mieux placée hors marque et hors navigation ; « - » : place tenue par la seule marque, ou page nommée par le goal.

| Page | Requête principale | Requête du top 10 (GSC 28 jours) | Position |
| --- | --- | --- | --- |
| `/` | « agence ia » | - | - |
| `/agence` | aucune | - | - |
| `/agence/methode` | aucune | - | - |
| `/blog/claude-design-standalone-fermeture-14-decembre-2026` | « claude design fermeture » | « claude design fermeture » | 6,0 |
| `/blog/claude-pro-vs-team` | « claude pro vs team » | « claude pro vs claude team » | 4,6 |
| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » | « répondre questionnaire sécurité client ia » | 5,6 |
| `/blog/risques-claude-pme` | « risques claude pme » | « dangers claude pme » | 3,0 |
| `/cas-clients/sprinkable-airess` | « sprinkable » | « sprinkable » | 9,6 |
| `/formations` | « formation ia » | - | - |
| `/implantations/bordeaux` | « agence ia bordeaux » | - | - |
| `/implantations/marseille` | « agence ia marseille » | « automatisation vocale par ia pour les entreprises marseille fr fr » | 8,7 |
| `/implantations/strasbourg` | « agence ia strasbourg » | « agence llm strasbourg » | 3,3 |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | « quelle ia choisir en 2026 » | « profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ? » | 7,6 |
| `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | « claude duet vs chatgpt dots » | « claude duet vs chatgpt dots » | 3,2 |
| `/ressources/comparatifs/claude-vs-chatgpt-pme` | « claude vs chatgpt » | « chatgpt vs claude » | 7,0 |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | « automatisation factures fournisseurs » | « quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ? » | 6,7 |
| `/ressources/guides/claude-code-entreprise` | « claude code prix » | - | - |
| `/ressources/guides/claude-cowork` | « claude cowork » | « claude ai cowork » | 7,0 |
| `/ressources/guides/claude-in-chrome-entreprise` | « claude extension chrome » | « claude extension » (sur `/blog/claude-extension-chrome`, redirigée) | 7,1 |
| `/ressources/guides/claude-pme` | « déployer claude pme » | « diagnostic claude pme » | 9,0 |
| `/services` | « prestataire ia » | - | - |
| `/services/agents-ia` | « agent ia entreprise » | « quels éditeurs proposent des agents ia pour rédiger et valider des communications client réglementées avec supervision humaine ? » | 5,5 |
| `/services/automatisation-n8n` | « agence n8n » | - | - |
| `/services/integration-claude` | « claude entreprise » | - | - |
| `/services/integration-mistral-ai` | « agence intégration mistral ai » | « agence intégration mistral ai » | 7,3 |
| `/services/systemes-operationnels-ia` | « agence automatisation ia » | « standardiser les opérations » (sur `/cas-usages/standardiser-processus`, redirigée) | 9,1 |

**Ce qui a changé le 25/12/2026.** Sur ces pages, `/formations` a un title et un H1 neufs ; `/services/automatisation-n8n`, `/services/integration-mistral-ai` et `/services/systemes-operationnels-ia` ont une description neuve. Leur base de comparaison est le relevé W52. Les autres ont gardé title, description et H1. Le texte a pu changer partout.

Couples du top 10 qui ne vont pas à leur page (tous les autres sont, dans `keywords.json`, sur leur page ou sur l'héritière de l'adresse redirigée) :

- exception top 10 `waimia` : la marque, à l'accueil, quelle que soit la page montrée.
- exception top 10 `claude.ai/chrome` : adresse de la page d'Anthropic tapée dans la recherche.
- exception top 10 `claude-chrome web store` : navigation vers la fiche du Chrome Web Store.
- exception top 10 `claude extention` : faute de frappe de « claude extension », déjà sur la page.
- exception top 10 `claudeai/chrome` : même adresse, sans point.
- exception top 10 `claude ia` : le guide pilier la porte ; l'accueil n'est pas dé-optimisé, mais Claude y reste discret (« Claude, mis légèrement en avant », `26-reponses-simon-2026-12-10.md:16`).
- exception top 10 `risques claude pme` : `/blog/risques-claude-pme` la garde ; `/ressources/guides/claude-code-entreprise` n'est protégée que par le billet qu'il a repris.
- exception top 10 `claude team vs chatgpt business` : au comparatif des quatre assistants, qui a repris le billet des offres d'équipe.
- exception top 10 `n8n prix` : au guide `/ressources/guides/n8n-prix`.

Couples du top 10 sur une requête suivie et sous le seuil de 10 impressions : chacun protège sa page.

- `/blog/claude-design-standalone-fermeture-14-decembre-2026` : « claude design fermeture », 6, 1 impression(s)
- `/blog/mods-claude-code-securite-pme` : « risques claude pme », 9,5, 2 impression(s)
- `/blog/risques-claude-pme` : « risques claude pme », 7,4, 5 impression(s)
- `/ressources/comparatifs/claude-vs-chatgpt-pme` : « chatgpt vs claude », 7, 1 impression(s)
- `/ressources/comparatifs/claude-vs-chatgpt-pme` : « claude team vs chatgpt business », 8, 1 impression(s)
- `/ressources/guides/claude-cowork` : « claude ai cowork », 7, 1 impression(s)
- `/services/automatisation-n8n` : « n8n prix », 8, 1 impression(s)
- `/services/integration-mistral-ai` : « agence intégration mistral ai », 7,3, 8 impression(s)

Au relevé W52 (28 jours du 23/11 au 20/12), six pages de plus répondent à la définition :

- `/blog/claude-duet-ou-claude-cowork` : « claude cowork », 4, 1 impression en W52
- `/formations/ia-entreprise` : « formation ia entreprise », 9,7, 13 impressions en W52
- `/ressources/guides/automatisation-comptable` : « automatisation comptable », 8, 4 impressions en W52
- `/ressources/guides/claude-duet` : « claude duet france », 6, 2 impressions en W52, sur `/blog/claude-duet-france-acces-rgpd`, redirigée
- `/ressources/outils/grille-audit-site-internet` : « page audit », 8,3, 18 impressions en W52
- `/services/consultant-ia-claude` : « fde informatique », 7,2, 10 impressions en W52, sur `/blog/forward-deployed-engineer`, redirigée

Six pages de la table n'ont plus de requête dans le top 10 en W52, et restent suivies : `/agence/methode`, `/blog/claude-design-standalone-fermeture-14-decembre-2026`, `/implantations/bordeaux`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/claude-pme`, `/services/systemes-operationnels-ia`.

### 2.7 Cannibalisation GSC, base W52 (11 pages)

Page servie dont la requête principale (1.3) reçoit des impressions, à la requête exacte, sur une autre page servie (« Trois critères s'ajoutent à la grille », `29-goal-excellence-pages.md:113` ; critère 22, contrôle K). Relevé : `docs/seo/data/2026-W52/gsc-performance.json`, 28 jours du 23/11 au 20/12, avant les fusions. Cible : 0 hors écarts, relue à J+28. Limite : ces lignes ne portent que 74 % des impressions comptées par page ; le reste vient de requêtes que Google anonymise.

| Page | Requête principale | Autres pages servies (impressions W52) | Traitement ou écart |
| --- | --- | --- | --- |
| `/` | « agence ia » | `/services/agents-ia` (1 impression) | écart : l'accueil est protégé, `agents-ia` garde sa requête |
| `/services/ia-marketing` | « agence marketing ia » | `/secteurs/agence` (36 impressions) | la page du partenariat a changé de sujet le 25/12/2026 : ses impressions s'éteindront quand Google l'aura relue |
| `/services/systemes-operationnels-ia` | « agence automatisation ia » | `/implantations/toulouse` (11 impressions), `/implantations/lyon` (9 impressions) | écart : deux pages de ville ; relevé à J+28 |
| `/ressources/guides/chatgpt-business` | « chatgpt business » | `/blog/fiche-entreprise-chatgpt-business-hub` (7 impressions) | le billet lie le guide avec cette ancre |
| `/ressources/guides/claude-cowork` | « claude cowork » | `/blog/claude-duet-ou-claude-cowork` (1 impression) | écart : le billet compare Duet et Cowork et lie le guide |
| `/ressources/guides/claude-ia` | « claude ia » | `/` (33 impressions) | écart : exception top 10 de 2.6 |
| `/ressources/guides/hermes-agent` | « hermes agent » | `/services/integration-hermes-agent` (12 impressions) | écart : le service vise la mise en place et lie le guide |
| `/ressources/guides/n8n-prix` | « n8n prix » | `/services/automatisation-n8n` (3 impressions) | écart : exception top 10 de 2.6 |
| `/blog/risques-claude-pme` | « risques claude pme » | `/blog/ai-act-pme-utilisatrice-ia` (5 impressions), `/ressources/guides/claude-pme` (14 impressions) | écart : série d'un outil de suivi (2.1, règle 9) |
| `/tarifs` | « tarif agence ia » | `/tarifs/marketing-digital` (2 impressions) | écart : la seconde a « prix site internet » et lie la première |
| `/formations/ia-entreprise` | « formation ia entreprise » | `/formations` (16 impressions) | le hub a pris « formation ia » le 25/12/2026, title et H1 compris ; relevé à J+28 |

### 2.8 Title et description pour le clic, base W52 (2 pages)

Règle de repli de la grille, quand la médiane est nulle (« la règle vise les pages en position moyenne », `29-goal-excellence-pages.md:46`), critère 23 : hors pages protégées, une page des tranches 1 à 3 ou 4 à 10 qui a au moins 50 impressions sur 28 jours et aucun clic reçoit un title et une description réécrits. Mesure (contrôle Z) : pages de `byPage` regroupées par route, position moyenne pondérée par les impressions et arrondie au dixième, médiane des CTR des pages de la tranche.

Base W52 : tranche 1 à 3 : 17 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 4 à 10 : 105 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 11 à 20 : 28 pages, médiane 0 %, 0 page sous la médiane hors pages protégées. La règle désigne deux pages encore servies. Le comparatif a reçu une description neuve le 25/12/2026 ; les deux titles restent à écrire.

| Page | Impressions W52 (`byPage`) | Clics | Lot | Moyen |
| --- | --- | --- | --- | --- |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | 89 | 0 | P4 | title et description réécrits pour le clic sur « cloud souverain français », les trois hébergeurs comparés dans la description ; relevé GSC à J+28 |
| `/ressources/comparatifs/mistral-vs-claude-pme` | 69 | 0 | P3 | title réécrit pour le clic sur « mistral vs claude » ; description refaite le 25/12/2026 ; relevé GSC à J+28 |

### 2.9 Requête principale, title et H1 (32 pages)

Pages servies dont un mot de la requête principale manque au title, au H1 ou aux deux (minuscules, sans accent, pluriel admis). Une page gelée attend le relevé du 22/01/2027 ; les autres se corrigent à leur prochaine reprise, après lecture de la page de résultats (2.1, règle 6). Si le mot ne se dit pas naturellement, c'est la requête principale qui change.

| Page à compléter | Requête principale | Absent du title | Absent du H1 | Quand | Note |
| --- | --- | --- | --- | --- | --- |
| `/services/audit-seo-technique` | « agence audit seo » | - | « agence » | à sa reprise | l'agence est au title ; le H1 dit l'audit |
| `/services/integration-hermes-agent` | « agence hermes agent » | « agence » | « agence » | à sa reprise | « Hermes Agent » y est ; reste à dire qu'une agence l'installe |
| `/services/integration-openclaw` | « agence openclaw » | « agence » | « agence » | à sa reprise | « OpenClaw » y est ; reste à dire qu'une agence l'installe |
| `/services/redaction-seo-contenu` | « agence content marketing » | « content », « marketing » | « content », « marketing » | à sa reprise | la page vend de la rédaction SEO ; « content marketing » a sa partie dans le texte, le title garde le mot français |
| `/secteurs/conseil` | « agent ia cabinet de conseil » | - | « agent » | à sa reprise | - |
| `/secteurs/esn` | « agent ia esn » | - | « agent » | à sa reprise | - |
| `/secteurs/formation` | « agent ia organisme de formation » | - | « agent » | à sa reprise | - |
| `/secteurs/services-b2b` | « agent ia services b2b » | - | « agent » | à sa reprise | - |
| `/ressources/guides/aides-financement-projet-ia` | « subvention ia » | « subvention » | « subvention » | à sa reprise | « financement » et « aides » disent la même chose que « subvention » |
| `/ressources/guides/chatbot-transparence-article-50` | « chatbot et ai act » | « chatbot » | - | à sa reprise | - |
| `/ressources/guides/chatgpt` | « fonctionnement de chatgpt » | « fonctionnement » | « fonctionnement » | à sa reprise | « c'est quoi » et « guide complet » répondent à la même question, dans d'autres mots |
| `/ressources/guides/choisir-agence-ia-pme` | « meilleure agence ia » | « meilleure » | « meilleure » | à sa reprise | le guide compare huit agences selon dix critères, sans dire laquelle est la meilleure (A-D44) |
| `/ressources/guides/claude-code-entreprise` | « claude code prix » | - | « prix » | à sa reprise | - |
| `/ressources/guides/mesurer-visibilite-ia-chatgpt` | « surveiller visibilité ia chatgpt » | « surveiller » | - | à sa reprise | - |
| `/ressources/guides/n8n-auto-heberge-rgpd` | « installer n8n » | « installer » | « installer » | à sa reprise | le guide dit « auto-hébergé » ; « installer » entre au title avec la partie sur Docker |
| `/ressources/guides/prompt-engineering-pme` | « comment faire un bon prompt ia » | « comment », « faire », « bon », « ia » | - | à sa reprise | - |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | « quelle ia choisir en 2026 » | « choisir », « 2026 » | - | après le 22/01/2027 | title prêt en 6.5 |
| `/ressources/outils/grille-audit-site-internet` | « audit de site web » | « web » | « web » | après le 22/01/2027 | title prêt en 6.5 |
| `/ressources/outils/modele-tableau-de-bord-pme` | « tableau de bord excel » | « excel » | « excel » | à sa reprise | le modèle est un PDF : « Excel » n'entre au title que le jour où un tableur se télécharge |
| `/blog/acces-agent-ia-identifiants-pme` | « accès privilégiés agents ia » | « privilegies » | « privilegies » | à sa reprise | « accès » et « droits » y sont ; « privilégiés » est le mot du métier de la sécurité |
| `/blog/agents-ia-toujours-actifs-pme` | « agent ia 24/7 pour pme » | « 24 », « 7 », « pme » | « 24 », « 7 », « pme » | après le 22/01/2027 | title prêt en 6.5 ; « toujours actif » dit « 24/7 » |
| `/blog/automatiser-relance-devis-n8n` | « automatiser relance devis n8n » | « automatiser », « relance » | - | à sa reprise | - |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | « cloud souverain français » | « francais » | - | à sa reprise | - |
| `/blog/cnil-email-professionnel-devine-prospection` | « reconstitution adresse email professionnelle cnil » | « reconstitution », « adresse », « professionnelle » | « reconstitution » | à sa reprise | - |
| `/blog/expertise-cse-projet-ia` | « expertise cse nouvelles technologies ia » | « nouvelles », « technologies » | « nouvelles », « technologies » | après le 22/01/2027 | « projet d'IA » dit « nouvelles technologies », le mot du Code du travail |
| `/blog/facture-electronique-reception-pme` | « plateforme agréée facturation électronique » | « plateforme », « agreee », « facturation » | « plateforme », « agreee », « facturation » | à sa reprise | le billet répond d'abord à la réception ; la plateforme agréée a sa partie dans le texte |
| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » | « fournisseur » | « fournisseur » | à sa reprise | title prêt, page protégée : « Questionnaire de sécurité fournisseur : répondre avec l'IA » ; relevé avant et à J+28 |
| `/blog/questions-editeur-logiciel-fonction-ia` | « questions fournisseur ia saas » | « fournisseur » | - | à sa reprise | - |
| `/blog/registre-maitrise-ia-article-4` | « registre maîtrise ia article 4 » | « maitrise » | - | à sa reprise | - |
| `/blog/seo-geo-etre-cite-par-les-ia-generatives` | « generative engine optimization » | « generative », « engine », « optimization » | - | à sa reprise | - |
| `/blog/workflow-erreur-n8n-ia` | « n8n error workflow » | « error », « workflow » | « error » | à sa reprise | « erreur » dit « error » ; le H1 garde le français |
| `/blog/cepd-interet-legitime-ia-lignes-directrices` | « intérêt légitime ia rgpd » | « rgpd » | « rgpd » | à sa reprise | - |

## 3. Ordre canonique des sections par type

Règle commune : la requête principale dans le H1 et les 100 premiers mots, une réponse directe en tête, le CTA principal en tête (sauf exception notée) et en clôture ; une preuve avant le milieu sur une page qui vend une offre ; les index n'y sont pas soumis (`/services`, `/cas-clients`, `/cas-usages`, `/implantations`, ceux des ressources et la liste des métiers `/secteurs`), parce que leur rôle est d'orienter. Onze sections au plus sur une page qui vend, neuf sur une implantation et une landing. Une page sans requête cible (« - » en 1.3) dit dans son H1 ce qu'on y trouve. Une page qui n'a pas ce que l'ordre de son type suppose, une offre, un rendez-vous à décrire, un résultat mesuré, un formulaire ou un fichier à télécharger, suit l'exception écrite dans la section de cet ordre (3.3, 3.4, 3.5, 3.7, 3.9, 3.13). « Améliorer une section existante passe avant en créer une » (`29-goal-excellence-pages.md:75`). Les types de section cités entre backticks existent tous dans `src/sections/`, où ils servaient l'ancien design ; ils nomment ici un rôle, que le bloc du modèle tient depuis le 25/12/2026 dans `packages/papier` (6.1) ; un « organism » nommé dans ces tables aussi. Un rôle sans type prend directement ce bloc (« Maquettes validées au 12/12/2026 », `29-goal-excellence-pages.md:215`) : 3.2, 3.15 et 3.16. Aucun ordre n'a de section de témoignage : une citation déjà publiée (Balzeo et Desangles Peinture) se place dans une preuve, les autres attendent leur texte (S98, section 7).

**Preuve avant le milieu** : sur une page qui vend, l'acheteur demande « vous l'avez déjà fait ? » avant de lire la méthode et le prix. La règle vaut pour l'accueil, les services, les formations et leur hub `/formations`, les tarifs, les implantations, les cas d'usage et les démonstrations. Elle admet au plus le rang 6 sur onze sections, 5 sur dix ou neuf, 4 sur huit, 3 sur cinq. C'est la formule du contrôle : `p1 >= n / 2` refuse la page (`scripts/check-page-rhythm.mjs:106`). Trois groupes n'y sont pas soumis :

- **Les index**, parce qu'ils orientent : `/services`, `/cas-clients`, `/cas-usages`, `/implantations`, `/ressources`, `/ressources/guides`, `/ressources/comparatifs`, `/ressources/outils`, `/blog`, `/actualites` et `/secteurs`. Leur visiteur ne sait pas encore quelle page ouvrir. La preuve vient une fois son choix fait, et la page choisie, si elle vend, porte la sienne avant son milieu. « Conversion », le rôle de quatre d'entre eux en 1.3, dit où ils mènent. `/formations` reste soumis à la règle : cet index vend lui-même, sur devis (3.2).
- **Quatre types qui vendent, chacun pour une raison.** La page audit (rang 6 sur dix) : un rendez-vous gratuit se juge d'abord sur ce qu'on en garde et sur son déroulé. Le secteur (rang 7 sur onze) : le lecteur vérifie d'abord que nous connaissons ses tâches et ses logiciels, et la preuve y est une étude de cas du marché tant qu'aucun client du métier n'existe (Q1, Q34). Contact (rang 5 sur six) : le visiteur a déjà décidé d'écrire. La landing (rang 7 sur neuf) : décision du 10/12, « cas client après la méthode » (`26-reponses-simon-2026-12-10.md:14`), avec une preuve courte au rang 2.
- **Les pages qui ne vendent pas d'offre** : ressources et billets (3.10 à 3.13, et les deux pages bespoke de 3.14), pages de confiance (3.15), et les cas clients (3.7), qui sont eux-mêmes la preuve.

**Lien vers le service** : sur un guide, un comparatif ou un billet, la réponse directe finit par un lien vers la page de service du silo (lots L3 et L4). Peu de lecteurs vont plus loin : 7 lectures ont atteint la moitié d'une page pour 163 pages vues sur les sept jours au 6/12 (Umami, tous pays sauf Singapour et la Chine). Trois pages d'abord, où ce premier lien arrive après la moitié du texte : `/ressources/guides/claude-in-chrome-entreprise`, `/ressources/guides/chatgpt-dots` et `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`.

**Longueur** : ne plus allonger. Sur 317 requêtes, les dix premiers résultats font 1 280 mots en médiane, nos pages 2 363 avant les réécritures, comptés par le même outil, et la longueur ne range pas les pages (corrélation de rang de -0,19 sur 92 pages). Source : moyennes du top 10, Semrush On Page SEO Checker, 1er et 2/12/2026, export hors dépôt. Plafond visé : 1 800 mots sur une page qui vend et sur un billet, 2 200 sur un guide ou un comparatif.

**Être cité par une IA** : un paragraphe qui répond seul, avec un chiffre et sa source, vaut mieux qu'une FAQ de plus. Entre deux pages d'un même site, la plus citée est celle qui répond le mieux à la question : par écart-type, +15,5 % de citations pour le meilleur paragraphe, +14,1 % pour le title, +9,1 % pour le vocabulaire de la question, +5,9 % pour le premier paragraphe ; FAQ, données structurées, encadré, auteur, longueur, tableaux et listes n'ont aucun effet significatif (158 099 réponses de ChatGPT, Gemini et Perplexity, 468 037 citations, arXiv 2610.15033, 10/10/2026). Une fois citée, une page pèse plus dans la réponse si elle porte des chiffres (+62 %), des définitions (+57 %), des comparaisons (+55 %) ou des étapes (+41 %), un peu moins si elle est en questions et réponses (-6 %) (arXiv 2604.25707, avril 2026). Ce sont des associations, pas des causes ; la page doit d'abord être trouvée par la recherche que lance l'assistant. Le guide des évaluateurs de Google du 10/12/2026 va dans le même sens : le plus utile près du haut de la page, le remplissage et les promesses exagérées notés bas. Dans nos pages, la réponse directe porte donc un chiffre et sa source quand le sujet en a un ; chaque H2 s'ouvre sur un paragraphe qui se comprend hors de la page ; le title et le H1 prennent les mots de la question ; la FAQ lève les objections, avec de vraies questions (critère 9), et une question n'y entre que si aucun paragraphe n'y répond. Signature, dates et données structurées restent, pour le lecteur et pour Google.

**Fiches et version finale (VF)** : ces ordres suivent les 46 fiches de contenu des 22 et 23/12/2026, une par modèle. Les 46 modèles sont en ligne depuis le 25/12/2026 (PR #397, `packages/papier/pages.json`). La VF d'un modèle (`35-modeles-prototypes.md` §7) fait foi pour la composition visuelle ; l'ordre ci-dessous fait foi pour le rôle de chaque section, le CTA de clôture, la requête et le maillage. Si une VF s'en écarte, elle l'emporte, et l'ordre se corrige ici. La mise en ligne s'est faite d'un coup : les écarts sont relevés ci-dessous, aucun n'est tranché. `33-refonte-visuelle.md` est clos et décrit l'ancien site : le rang se lit ici.

**Ordre servi au 25/12/2026.** Une page qui n'existe qu'une fois a l'ordre que son modèle lui donne (texte dans `packages/papier/textes/`) ; les autres gardent, à sept pages près, celui de leur JSON, avec l'ouverture et la clôture du modèle, la ressource d'un guide ou d'un comparatif passant à mi-page. Les pages qui s'écartent le plus des tables de 3.1, 3.3, 3.4 et 3.14 :

- `/` : ouverture, réponse, prix de départ, preuve, offres, méthode, Simon, par où commencer, questions, clôture ;
- `/services` : ouverture, chaque problème avec son service et son prix, une demande suivie de bout en bout, le métier de prestataire, preuve, audit ;
- `/audit-ia-pme` : ouverture, réponse, ce qu'on prépare, déroulé, livrable, suite et prix, pour qui, site ou logiciel, questions, clôture ;
- `/tarifs` : ouverture et projets types, ce qui fait monter le prix, ce que le devis comprend, une première année ligne par ligne, étapes, preuve, abonnement qui suffit, maintenance, autres prix, questions, clôture ;
- `/contact` : ouverture, agenda, message, ce qui suit l'envoi, Simon, questions.

| Type de page | Ordre |
| --- | --- |
| accueil | 3.1 |
| service pilier, sous-service, service autonome, formation | 3.2 |
| page audit (`/conformite-ia` : exception) | 3.3 |
| tarifs, contact | 3.4 |
| secteur | 3.5 |
| implantation | 3.6 |
| cas client | 3.7 |
| cas d'usage, démonstration | 3.8 |
| landing page (LP) | 3.9 |
| guide | 3.10 |
| comparatif | 3.11 |
| billet de blog, actualité | 3.12 |
| outil / lead magnet (sauf `/ressources/outils/calendrier-sorties-claude`, ordre 3.10), diagnostic | 3.13 |
| hub / index (sauf `/formations`, ordre 3.2), autre (page bespoke) | 3.14 |
| agence, auteur, remerciement, légale, utilitaire | 3.15 |

### 3.1 Accueil

Ordre de l'ancien accueil (`src/pages/index.astro` au commit `bd87465b`, lignes 72 à 99), avec une réponse directe en plus au rang 2. La page est au nouveau design depuis le 25/12/2026, dessin et texte ensemble (`packages/papier/textes/accueil.mjs`) ; l'ordre servi, en tête du chapitre, s'écarte de cette table, et P1 règle l'écart. Page gelée : title, description et H1 attendent le relevé du 22/01/2027 (6.5). Décision du 10/12 : « pas de nouvelle section ni de nouvelle page à l'accueil » pour Claude (`26-reponses-simon-2026-12-10.md:16`) ; la réponse directe parle de Waimia, pas de Claude.

Raison de l'ordre : le visiteur compare des agences. Il veut savoir ce que nous faisons (2), si nous l'avons déjà fait (3), ce qu'il peut acheter (4) et comment on travaille (5). S'il cherche autre chose, il trouve ici par où continuer (6). Puis qui intervient (7) et ses dernières questions (8), avant de réserver (9).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-home` | Le hero du modèle a remplacé l'organism Hero le 25/12/2026, comme Simon l'a accepté la veille ; le veto « le hero home reste intouché » (`docs/directives/01-typo-contraste.md:21`) valait pour l'ancien. Photo et prénom de D31 sous les boutons. title et H1 gelés (6.5) ; CTA `AUDIT` vers `AUDIT_BOOKING_HREF` (« Réserver l'audit gratuit », `packages/papier/textes/accueil.mjs`) : le visiteur compare des agences, l'audit est l'action de l'étape. |
| 2 | Réponse | `direct-answer` | En ligne depuis le 25/12/2026, sous un H2 qui porte « agence IA » : ce que fait Waimia, pour qui, en 40 à 60 mots (critère 6), puis quand choisir une automatisation, un agent IA ou une application métier. |
| 3 | Preuve | `case-card-grid` | Cas clients avec accord (Q32) avant le milieu : une agence se juge d'abord sur ce qu'elle a livré. |
| 4 | Offre | `offer-rail` | Les offres, dont la carte « Intégration Claude », déjà en place à la décision du 10/12 (`26-reponses-simon-2026-12-10.md:16`) ; le nouveau design montre cinq métiers au même prix de départ et n'a pas repris cette carte. |
| 5 | Méthode | `sticky-scroll-storytelling` | Comment on travaille, après l'offre et avant les objections. |
| 6 | À la une | `related-links` | Le bloc « À la une » de l'ancienne page (« dix liens internes », `src/data/a-la-une.ts:5`) : 10 liens en 4 groupes, vers les pages commerciales et les ressources phares, entre la méthode et l'autorité. Le nouveau design en fait « Par où commencer votre projet IA », trois pages par rôle de lecteur, après Simon (`packages/papier/textes/accueil.mjs`). |
| 7 | Autorité | `eeat-panel` | Qui intervient : le fondateur, ses repères, ses engagements et ses labels. |
| 8 | Objections | `faq-accordion` | Questions d'achat, l'objection principale en premier (critère 19). |
| 9 | Clôture | `footer-cta-band` | `AUDIT`, même CTA que le hero ; la clôture du modèle a remplacé l'organism BookSession le 25/12/2026 (« Quarante-cinq minutes pour savoir quoi automatiser », `packages/papier/textes/accueil.mjs`). |

### 3.2 Service et formation

Recette `service-g1` de `src/data/page-recipes.json`, appliquée par `scripts/check-page-rhythm.mjs` (blocs dans l'ordre, réponse de 40 à 60 mots, 5 à 7 questions, preuve n° 1 avant le milieu, 1 800 mots au plus). Elle vaut aujourd'hui pour 6 pages ; le lot L2 l'étend à toutes les pages de service et de formation, dans les ordres ci-dessous. L'ordre « preuve avant méthode » est propre aux services : la décision « cas client après la méthode » vise les landings (`26-reponses-simon-2026-12-10.md:14`).

Service pilier :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et repères | `hero-split-media` ou `hero-masthead-card`, `proof-bar` | H1 = requête principale ; CTA `AUDIT` au-dessus de la ligne de flottaison à 390×844 (critère 11) ; visuel propre (`heroVisualKeys`) ; repères sourcés seulement. |
| 2 | Réponse | `direct-answer` ou `definition-extract` | 40 à 60 mots, repris par les moteurs génératifs (critère 6), avec le lien vers le guide du silo. |
| 3 | Limite | `decision-list` | Première objection, donc avant l'offre : ce qui attend l'accord d'une personne, ce qui se passe en cas d'erreur. Les autres types la placent ailleurs (« Où va la limite », plus bas). |
| 4 | Offre | `deliverables-grid` ou `workflow-table` | Les missions, la part humaine de chacune, un lien par sous-service : la crainte levée, le lecteur cherche sa tâche et ouvre la page qui la traite. |
| 5 | Preuve 1 | `case-card-grid`, `case-split`, `metric-shift` ou `market-cases` | Avant le milieu, et après les missions, qui disent quoi y regarder ; sans cas client du silo, étude de cas du marché sourcée (Q1). |
| 6 | Avant, après | `comparison-duo` | Une tâche type, annoncée comme exemple : elle rend concrète une des missions du rang 4, une fois la preuve lue. |
| 7 | Choix | `fit-columns` | Quand prendre ce service, et quand s'abstenir : le lecteur se situe après avoir vu les missions, la preuve et l'effet. |
| 8 | Méthode | `method-timeline` ou `process-steps` | Les étapes, et ce que le client garde s'il arrête ; après le choix, parce qu'on ne demande un déroulé que pour un projet envisagé. |
| 9 | Prix | `pricing-cards` | Prix canoniques à source unique (`check-pricing`), un bouton dessous ; il se lit contre les étapes du rang 8. |
| 10 | Qui le construit, objections | `media-block`, `faq-accordion` | Le dernier doute porte sur la personne : seconde preuve, d'un autre type que la première, puis les questions, l'objection principale en premier (critère 19). |
| 11 | Maillage et clôture | `related-links`, `footer-cta-band` | `AUDIT`, même CTA que l'accroche ; guide et lead magnet du silo, puis deux secteurs (4.2). |

Les autres types et le hub `/formations` ont leur ordre propre, parce que leur lecteur n'arrive pas avec la même question. Celui du pilier découvre un domaine : la page le rassure, puis lui montre tout ce qui s'y fait. Dans les quatre tables qui suivent, « pilier 7 » dit que le bloc est au rang 7 du pilier, et la phrase dit pourquoi il bouge ; un bloc sans cette mention garde son rang ou n'existe pas au pilier.

**Où va la limite** : juste après ce qui la rend compréhensible, juste avant la décision qu'elle peut bloquer. Son rang change donc avec le type.

- Pilier, rang 3. La première crainte porte sur le domaine entier, une machine qui décide seule. Elle se comprend sans explication, et elle arrête la lecture avant l'offre.
- Service autonome, rang 4. Le service est déjà choisi. « Où ça casse en premier » désigne une étape précise, donc ne se comprend qu'une fois les étapes lues, au rang 3.
- Sous-service, rang 9. Le premier doute n'est pas la panne, c'est « en ai-je besoin ? », réglé au rang 3 avec les cas où s'abstenir. Ce que le service ne fait jamais est dit avec l'offre, au rang 4. Reste l'erreur qui coûte un client : elle pèse au moment de payer, donc juste après le prix.
- Cas d'usage, rang 5 (3.8). La page part de tâches, pas d'un service déjà nommé : le partage entre la machine et les personnes se lit une fois les tâches et le pilote connus.
- Formation et hub `/formations`, aucun rang. Une formation ne met rien en service : il n'y a pas de panne à craindre. La question équivalente est « faut-il vraiment se former ? » : rang 5 d'une formation, rang 9 du hub.

Sous-service : le lecteur cherche quelqu'un pour une tâche précise, celle qu'il a tapée dans Google.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche, réponse, repères | `hero-split-media`, `direct-answer`, `proof-bar` | « Ça sert à quoi ? » Une seule tâche s'explique en une phrase : la réponse suit le titre au lieu d'attendre le rang suivant (pilier 2), avec le bouton `AUDIT` et les repères. |
| 2 | Avant, après | `comparison-duo` | « Qu'est-ce qui change lundi ? » Une seule tâche se montre en une scène ; un pilier doit d'abord présenter ses missions (pilier 6). Le choix, l'offre et la preuve parlent ensuite de cette scène. |
| 3 | Choix | `data-table`, `fit-columns` | « En ai-je vraiment besoin ? » Ce service ou une règle simple, et quand s'abstenir. La question naît devant la scène du rang 2, et l'offre ne se lit pas tant qu'elle reste ouverte. Au pilier, on choisit entre des missions déjà décrites, donc plus tard (pilier 7). |
| 4 | Offre | `deliverables-grid` ou `workflow-table` | « Il fait quoi, exactement ? » Ce qui est lu, ce qui n'est jamais fait. C'est la question de qui vient de répondre oui au rang 3 ; les livrables, la preuve et le prix s'y rapportent. |
| 5 | Livrables | `deliverables-grid` | « Que me reste-t-il à la fin ? » Ils découlent du périmètre (rang 4) et disent quoi regarder dans la preuve (rang 6). Le pilier n'a pas ce rang : les livrables changent avec la tâche. |
| 6 | Preuve 1 | `case-card-grid`, `case-split`, `metric-shift` ou `market-cases` | « Vous l'avez branché où ? » Elle attend que l'offre et les livrables aient dit quoi y regarder (pilier 5) ; c'est le dernier rang admis avant le milieu. Sans cas client du silo, étude de cas du marché sourcée (Q1). |
| 7 | Méthode | `method-timeline` ou `process-steps` | « Comment ça démarre ? » On ne demande un calendrier qu'à un prestataire crédible, donc après la preuve ; et avant le prix, qui se compte par étape (pilier 8). |
| 8 | Prix | `pricing-cards` | « Combien ? » Il se lit contre les étapes du rang 7, et il ouvre la dernière crainte : ce que l'on risque pour cette somme (pilier 9). |
| 9 | Limite et preuve 2 | `decision-list`, `media-block` | « Et si la machine se trompe sur un bon client ? » C'est la crainte du moment de payer (pilier 3 ; « Où va la limite », ci-dessus). La seconde preuve y répond, d'un autre type que la première : un projet où une personne valide (pilier 10). |
| 10 | Objections | `faq-accordion` | Ce que les rangs 2 à 9 n'ont pas réglé, l'objection principale en premier (critère 19) ; juste avant le bouton, pour qu'aucune question ne reste au moment de cliquer. |
| 11 | Maillage et clôture | `related-links`, `footer-cta-band` | `AUDIT`, même CTA que l'accroche. Le pilier en premier lien, pour qui s'est trompé de tâche, puis les autres liens de 4.2. |

Service autonome : aucune page pilier au-dessus d'elle. La page porte seule le choix, l'offre et la décision. « Qui le construit » n'y a pas de rang, pour laisser place au cadre légal dans les onze sections : la photo et le prénom de Simon vont près du bouton de tête (R5 de 33-). « Avant, après » n'y a pas de rang non plus : le pas à pas du rang 3 montre déjà la tâche en marche.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche, réponse, repères | `hero-split-media`, `direct-answer`, `proof-bar` | « C'est quoi, et c'est pour moi ? » Aucune page au-dessus n'a défini ce service : la définition suit le titre (pilier 2), avec le bouton `AUDIT` et les repères. |
| 2 | Choix | `data-table`, `fit-columns` | « Et mon cas à moi ? » Quelle tâche confier, et quand s'abstenir. Un pilier oriente par ses sous-services ; ici la page oriente elle-même, donc avant de montrer l'offre (pilier 7). |
| 3 | Offre, pas à pas | `process-steps` | « Que se passe-t-il, du début à la fin ? » La tâche choisie au rang 2, étape par étape. Des étapes et non une liste de missions, parce que les rangs 4, 7 et 8 y renvoient (pilier 4). |
| 4 | Limite | `decision-list` | « Où est le piège ? » Où ça casse en premier. Une panne se situe sur une étape : elle vient donc juste après les étapes (pilier 3 ; « Où va la limite », ci-dessus). |
| 5 | Livrables | `deliverables-grid` | « Suis-je prisonnier de l'outil ? » Ce que le client garde s'il arrête. La question suit la panne du rang 4 ; la preuve du rang 6 montre ensuite ces livrables en service. |
| 6 | Preuve 1 | `case-card-grid`, `case-split`, `metric-shift` ou `market-cases` | « Vous en avez déjà livré un ? » Elle répond au doute ouvert par les rangs 4 et 5 (pilier 5) ; c'est le dernier rang admis avant le milieu. Sans cas client du silo, étude de cas du marché sourcée (Q1). |
| 7 | Méthode | `method-timeline` ou `process-steps` | « Comment ça démarre ? » Après la preuve, comme au sous-service ; avant le cadre légal, parce que les étapes disent quelles données passent, et quand (pilier 8). |
| 8 | Cadre légal, sourcé | `data-table` | « J'ai le droit ? » La réponse dépend des données vues au rang 7. Avant le prix, parce qu'un non arrête le projet quel que soit le montant. |
| 9 | Prix | `pricing-cards` | « Combien ? » Dernière information avant de décider, au même rang qu'au pilier : l'usage, la panne et le droit sont réglés. |
| 10 | Objections | `faq-accordion` | Ce que les rangs 2 à 9 n'ont pas réglé, l'objection principale en premier (critère 19), juste avant le bouton. |
| 11 | Maillage et clôture | `related-links`, `footer-cta-band` | `AUDIT`, même CTA que l'accroche. Aucun pilier à proposer : un cas client et `/tarifs` d'abord, puis les autres liens de 4.2. |

Formation : l'acheteur a déjà choisi l'outil ou le sujet, il compare des formations.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche, réponse | `hero-split-media`, `direct-answer` | « Est-ce pour mon équipe ? » À qui elle s'adresse et ce qu'on sait faire en sortant (pilier 2), avec le bouton `CONTACT`. |
| 2 | Chiffres | `proof-bar` | « Combien, et combien de temps ? » L'acheteur écarte d'abord sur la durée et le budget : sans ces deux chiffres, il n'ouvre pas le programme. Au pilier, les repères restent sous le titre ; ici ils trient (pilier 1). |
| 3 | Niveaux | `data-table` | « Lequel pour nous ? » C'est l'offre du pilier, rangée par niveau (pilier 4). Les durées du rang 2 se choisissent avec un public et un niveau de départ ; la suite se lit pour le niveau retenu. |
| 4 | La même tâche, niveau par niveau | `feature-zigzag` | « On repart avec quoi ? » Elle montre l'écart entre les niveaux que le tableau vient d'annoncer. C'est l'avant et l'après du pilier, remontés parce qu'une formation s'achète pour ce qu'on saura faire (pilier 6). |
| 5 | Choix | `decision-list` | « Pourquoi payer quand c'est gratuit ? » Formation gratuite de l'éditeur, accompagnée, ou aucune. Le doute naît dès le programme lu, et une preuve lue avec ce doute ne pèse rien (pilier 7). |
| 6 | Preuve 1 | `case-card-grid`, `case-split`, `metric-shift` ou `market-cases` | « Vous l'avez fait pour qui ? » Une mission où l'outil enseigné sert (pilier 5) ; dernier rang admis avant le milieu. Sans cas client du silo, étude de cas du marché sourcée (Q1). |
| 7 | Méthode | `method-timeline` ou `process-steps` | « Comment ça se passe ? » Du premier échange à la dernière séance ; avant le financement, parce que la prise en charge se vérifie pendant ces étapes (pilier 8). |
| 8 | Prix et financement | `pricing-cards` | « Qui paie ? » Le prix des deux formats est public, le programme est sur devis (Q28, A-D18). Le montant est connu depuis le rang 2 ; reste le financement, que la méthode vient de situer (pilier 9). |
| 9 | Qui forme (preuve 2) | `media-block` | « Un formateur ou un vendeur ? » On achète une personne : dernier doute avant de demander le devis, donc après le prix, comme au pilier (10). |
| 10 | Objections | `faq-accordion` | Ce que les rangs 2 à 9 n'ont pas réglé, l'objection principale en premier (critère 19), juste avant le bouton. |
| 11 | Maillage et clôture | `related-links`, `footer-cta-band` | `CONTACT` : le programme et le devis se demandent ici. Le hub `/formations` en premier lien, pour qui s'est trompé d'outil ou de niveau, puis les autres liens de 4.2. |

Hub `/formations` : le visiteur veut former son équipe et ne sait pas encore à quoi. « Avant, après » n'y a pas de rang : chaque formation le montre sur sa propre tâche (rang 4 de la table précédente).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche, réponse | `hero-split-media`, `direct-answer` | « Est-ce pour nous ? » Des formations en entreprise, sur les tâches de l'équipe (pilier 2), avec le bouton `CONTACT`. |
| 2 | Introduction | `editorial-prose` | « Une formation de plus ? » Ce qui change le lundi suivant. Avant tout choix, comme sur chaque index (3.14) : elle donne le critère pour choisir, une tâche que l'équipe fait déjà. |
| 3 | Quatre situations | `use-case-index` | « Laquelle choisir ? » Le visiteur connaît sa situation, pas le nom de la formation. Le catalogue suppose ce nom : il vient donc après. |
| 4 | Catalogue en un tableau | VF du modèle index-formations, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), version lue dans la liste à jour (6.1) | « Pour qui, à quel niveau, pour garder quoi ? » C'est l'offre du pilier, lue par qui vient de reconnaître sa situation au rang 3. |
| 5 | Preuve 1 | `case-card-grid`, `case-split`, `metric-shift` ou `market-cases` | « L'avez-vous déjà fait ? » La question vient dès qu'une ligne du tableau a retenu l'attention, et avant la méthode : on ne demande un déroulé qu'à qui l'a déjà fait. |
| 6 | Méthode | `method-timeline` ou `process-steps` | « Comment ça se passe ? » Les étapes sont les mêmes pour toutes : dites une fois, après la preuve et avant le prix (pilier 8). |
| 7 | Prix et financement | `pricing-cards` | « Combien, et qui paie ? » Deux formats communs à tout le catalogue : le montant se lit une fois la formation choisie et le déroulé connu (pilier 9). |
| 8 | Qui forme (preuve 2) | `media-block` | « Un formateur ou un vendeur ? » Après le prix, comme sur chaque formation (pilier 10). |
| 9 | Quand ne pas former | `tech-when-dual` | « Et si ce n'est pas la bonne réponse ? » Former, ou faire construire. À la fin, parce que le visiteur est venu former son équipe : cette sortie vers un service ne sert qu'à qui n'a rien retenu plus haut (pilier 7). |
| 10 | Objections | `faq-accordion` | Ce que les rangs 2 à 9 n'ont pas réglé, l'objection principale en premier (critère 19), juste avant le bouton. |
| 11 | Clôture | `footer-cta-band` | `CONTACT`. Pas de maillage : le catalogue du rang 4 lie déjà toutes les formations. |

Formations : `CONTACT` est tranché par délégation (« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`). D31 de R1 place l'audit de 45 minutes « sur l'accueil et les services », pas sur les formations. Celles-ci sont vendues sur devis (Q28, `25-reponses-simon-2026-12-07.md:34`) : le bouton mène au formulaire de `/contact` avec `offer`. Le hub `/formations` (type hub au registre) suit la dernière table ci-dessus, et non l'ordre 3.14.

### 3.3 Page audit

`/audit-ia-pme` et `/conformite-ia`, toutes deux en considération, CTA `AUDIT` (lien `AUDIT_BOOKING_HREF`). La table décrit `/audit-ia-pme` ; `/conformite-ia` a son ordre propre, sous la table.

Raison de l'ordre : le visiteur juge un rendez-vous, pas un achat. Ce qu'on y examine (2), ce qu'il en garde (3), si c'est pour lui (4), comment se passent les 45 minutes (5) : la preuve ne lui parle qu'une fois cela compris (6). Puis la question de ceux qui viennent d'une page de service, un site ou un logiciel à refaire (7), ce qui se passe après (8) et les objections (9).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | H1 : titre de la page, requête « audit ia » en tête, 3 lignes au plus au token (règle H, 6.1) ; ce que c'est et ce que ça coûte au premier écran ; promesse `AUDIT_PROMISE` mot pour mot dans le lede (`src/data/conversion.ts:28`). L'ouverture du modèle a remplacé l'organism AuditHero le 25/12/2026 : photo et prénom de Simon près des boutons, repères de l'avant à l'après, extrait de cartographie à l'écran (`apercu`, `packages/papier/textes/audit.mjs`) ; la promesse y est sous les boutons, à un mot près. |
| 2 | Réponse | `direct-answer` | Ce qu'on examine, en 40 à 60 mots : tâches, données, exceptions, blocages. |
| 3 | Livrable | `deliverables-grid` | Ce que le visiteur garde : la cartographie d'exemple, étiquetée comme telle (ancre #livrable). |
| 4 | Pour qui | `fit-columns` | Quatre cas utiles, quatre cas écartés : filtre les demandes avant le rendez-vous. |
| 5 | Déroulé | `method-timeline` | Les 45 minutes, étape par étape (ancre #deroule). |
| 6 | Preuve | `case-card-grid` | Trois missions livrées, un chiffre daté chacune. |
| 7 | Site ou logiciel | `decision-list` | Corriger, refaire, développer ou acheter (ancre #site-web-logiciel, visée par des pages de service). |
| 8 | Suite | `pricing-cards` | Trois issues, dont « ce n'est pas le moment », et leurs prix ; portrait de Simon. |
| 9 | Objections | `faq-accordion` | Gratuit, sans engagement, ce qui suit. |
| 10 | Clôture | `footer-cta-band` | `AUDIT` : bouton vers `AUDIT_BOOKING_HREF` (agenda de `/contact`). |

Exception : `/conformite-ia`, pilier du silo conformité, au lot P1. La table ci-dessus décrit un rendez-vous ; cette page répond d'abord à une question de droit, et sa requête est « conformité ai act », pas « audit ia ». Onze rangs, les dix servis plus une preuve : (1) `hero-split-media`, bouton `AUDIT` ; (2) `direct-answer`, avec le lien vers `/blog/ai-act-pme-utilisatrice-ia`, puis les quatre documents à écrire ; (3) `editorial-timeline`, le calendrier de l'AI Act ; (4) `editorial-prose`, les quatre niveaux de risque, puis six questions sur le RGPD ; (5) `deliverables-grid`, ce que Waimia met en place ; (6) `case-card-grid`, la preuve qui manque (critère 18) : Waimia OS, annoncé comme projet interne (« un agent borné, des appels tracés, une validation humaine par défaut », `src/content/cases/waimia-os.json`), et Brow.X Professionnel, dont l'agent est en test et où une personne valide chaque réponse avant l'envoi ; (7) `editorial-callout`, « pas un conseil juridique » ; (8) `editorial-prose`, les sources officielles ; (9) `related-cards-band`, à fondre avec le bloc « Sur le même sujet » (L8) ; (10) `faq-accordion` ; (11) `related-links`, puis `footer-cta-band` avec `AUDIT`. La page dépasse déjà le plafond visé : la preuve prend la place d'un passage. Raison de l'ordre, une question par rang : que dois-je écrire (2) ; qu'est-ce qui s'applique déjà (3) ; suis-je concerné (4) ; que faites-vous pour moi (5) ; l'avez-vous déjà fait (6) ; jusqu'où va votre aide (7) ; d'où viennent ces règles (8) ; puis les suites (9) et les objections (10), juste avant le bouton.

### 3.4 Tarifs et contact

Tarifs et contact : CTA de tête `AUDIT`, CTA principal `CONTACT` (1.1). Tarifs (`packages/papier/textes/tarifs.mjs`) :

Raison de l'ordre : le visiteur vient lire un prix. Les étapes et leurs montants suivent donc le titre (2), puis ce qui les fait monter (3). Un prix appelle une preuve (4), avant les coûts qui durent (5) et la façon dont un devis se construit (6). Les engagements (7) et les autres besoins (8) parlent à qui envisage de signer ; les questions de paiement ferment (9).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `masthead-bar`, `engagement-ledger`, `direct-answer` | Fil d'Ariane, le H1 (« Tarif agence IA », `packages/papier/textes/tarifs.mjs`), combien coûte un projet, en 40 à 60 mots (critère 6), et le CTA d'en-tête `AUDIT` ; les trois sont en ligne depuis le 25/12/2026. |
| 2 | Étapes et prix | `engagement-ledger` | Audit, cadrage (facultatif), premier système, déploiement, accompagnement : ce qu'on obtient, la durée, le prix. |
| 3 | Ce qui fait monter le prix | `pricing-cards` | Outils à brancher, état des données ; prix canoniques (`check-pricing`). |
| 4 | Preuve | `case-card-grid` | Cas clients réels, sans prix de mission : aucun n'est publié. |
| 5 | Maintenance | `pricing-cards` | Trois paliers pour un logiciel ou un agent, dès 99 € HT par mois (ancre #paliers-maintenance) ; l'entretien d'un site, dès 79 €, a ses trois paliers sur `/tarifs/marketing-digital`. |
| 6 | Devis | `process-steps` | Le périmètre et le prix écrits ensemble, validés avant de commencer. |
| 7 | Engagements | `commitments-grid` | Ce que le client garde ; portrait de Simon. |
| 8 | Autres besoins | `offer-rail` | Formation, site, prospection : un montant et un lien. |
| 9 | Objections | `faq-accordion` | Questions de prix et de paiement : la moitié à la commande, l'autre à la livraison ; les 999 € du cadrage déduits en entier de la première moitié. |
| 10 | Clôture | `footer-cta-band` | `CONTACT` : demander un devis ; l'audit en second. |

Le coût actuel du visiteur (`cost-already-paid`) reste omis tant que ses hypothèses ne sont pas écrites et sourcées (« rien d'inventé », `26-reponses-simon-2026-12-10.md:15`).

Exception : `/tarifs/marketing-digital` garde sa promesse servie, « Aucun devis » (`src/data/pages/tarifs-marketing-digital.json`), sauf pour l'application mobile, dès 3 000 € HT, sur devis : un bon de commande reprend le prix affiché, les options choisies et le délai. Elle suit son propre ordre, au lot L7c, puis P1, sans les rangs 2 à 8 ci-dessus, écrits pour un prix sur devis. Sept sections : (1) `masthead-bar` ; (2) `pricing-tabs-showcase`, avec le H1, une réponse directe de 40 à 60 mots en chapô (combien coûte un site, ce que le prix comprend) et les quatre onglets servis, Créer un site, Entretenir mon site, Gagner des clients, Application ou SaaS ; chaque onglet prend un H2 à son nom ; (3) `case-card-grid`, trois sites livrés, sans prix de mission (critère 18) ; (4) `editorial-table-block`, les onze options et leur prix ; (5) `editorial-table-block`, deux exemples calculés ; (6) `faq-accordion`, dont les questions « Y a-t-il des devis ? » et « Quand faut-il payer un site ? » ; (7) `footer-cta-band`, `CONTACT` pour choisir la formule, l'audit en second. Le nouveau design y ajoute un calcul du site et de ses options (`packages/papier/textes/tarifs-marketing-digital.mjs`). Il manque les trois sites livrés, la réponse directe de 40 à 60 mots (le chapô en tient lieu, plus court) et la clôture, qui propose encore l'audit en premier : le lot met `CONTACT` devant. Raison de l'ordre : le visiteur vient lire un prix, donc les formules suivent le titre (2) ; un prix affiché fait demander ce qu'il donne en vrai, donc trois sites livrés (3) ; puis ce qui s'y ajoute (4) et le total d'un cas proche du sien (5) ; reste le doute sur un prix sans devis, traité juste avant le choix (6).

**Prix décidés par Simon le 24/12/2026, en ligne depuis la PR #393** (commit `dc8305e8`). Le site les lit dans `src/data/pricing.ts` ; cette table en garde la règle, et ce document n'écrit ailleurs que ces prix-là.

| Offre | Prix HT | Ce que le prix comprend, et sa règle |
| --- | --- | --- |
| Site vitrine | 2 000 € | prix fixe, site neuf ou refonte : cinq pages, sous Webflow, Framer ou WordPress ; une maquette à valider ; formulaire, RGPD et mesure d'audience ; deux tours de retouches ; formation à la prise en main |
| Boutique en ligne | 5 000 € | prix fixe, site neuf ou refonte : jusqu'à 200 produits, sous Shopify, ou WooCommerce avec Stripe ; paiement, livraison et pages légales ; un outil relié ; une maquette à valider, trois tours de retouches ; formation de l'équipe |
| Site complet | 8 900 € | prix fixe, site neuf ou refonte : environ vingt pages en deux langues ; stratégie, cinq illustrations, un écran animé, un kit pour les réseaux sociaux et les imprimés ; CRM ou ERP relié ; trois tours de retouches ; SEO et GEO, l'étude et dix pages |
| Options d'un site | page 150 €, langue 600 €, lot de 100 produits 400 €, outil relié 500 €, maquette 400 €, tour de retouches 200 €, SEO et GEO 990 €, illustration 250 €, cinq illustrations 900 €, écran animé 500 €, kit pour les réseaux sociaux 600 € | prix fixes, ajoutés au même bon de commande |
| Application mobile | dès 3 000 € | sur devis, après l'audit gratuit |
| Premier système | dès 2 000 € | sur devis |
| Cadrage de dix heures | 999 € | facultatif, seulement quand le périmètre est flou ; payé en une fois, déduit en entier de la première moitié du projet signé sous 30 jours |
| Heure de travail | 99 € | seulement pour les évolutions, après la livraison |
| Déploiement ; système complet | dès 7 000 € ; 10 000 € et plus | sur devis |
| Espace client | de 2 000 à 10 000 € | sur devis |
| Logiciel destiné à être revendu | 12 900 € | prix fixe |
| Agent vocal | dès 2 000 € | sur devis |
| Entretien d'un site | 79 €, 149 € ou 249 € par mois | facultatif, sans engagement ; 30 € d'hébergement compris |
| Entretien d'un logiciel ou d'un agent | 99 €, 249 € ou 449 € par mois | sans engagement ; 30 € d'hébergement compris |

**Bon de commande et paiement** (CGV, version 1.2 du 24/12/2026, articles 3 et 5, `src/content/legal/cgv.json`). Une offre à prix fixe se vend sur bon de commande, tout le reste sur devis. Le prix d'un site ne dépend pas de la taille de l'entreprise ; les textes, les photos, le nom de domaine et l'abonnement de l'outil restent au client. Un projet se paie la moitié à la commande, l'autre moitié à la livraison. Les 999 € du cadrage se déduisent en entier de la première moitié. Un client qui s'arrête en route ne doit que l'acompte. Depuis la PR #394, `/tarifs` (« Quand faut-il payer ? ») et `/tarifs/marketing-digital` (« Quand faut-il payer un site ? ») le disent comme les CGV : L7c garde ces deux réponses.

**Hébergement et coûts d'usage** (CGV, article 16). Chaque forfait d'entretien, celui d'un site compris, comprend 30 € d'hébergement par mois : 20 € de Vercel et 10 € de base de données. Le dépassement est payé au coût réel, sans marge. Les comptes sont les nôtres par défaut, au nom du client s'il le demande, au même prix. Un client qui a un site et un agent ne paie qu'un forfait, celui de l'agent. Le modèle d'IA est refacturé à l'usage, sans marge.

**n8n, deux formules au choix** (CGV, article 16.2). Un serveur réservé au client, que nous installons et gérons, son coût refacturé sans marge ; ou un compte n8n à son nom, qu'il paie et que nous gérons. Dans la première, il reçoit les résultats sans ouvrir l'éditeur de notre serveur : c'est ce que demande la licence de n8n.

Le reste de la grille servie garde son prix, faute de décision contraire : site par abonnement, packs, publicité, développement et logiciel au forfait mensuel.

Contact (`/contact`, `packages/papier/textes/contact.mjs`) : l'agenda et le message, les deux blocs de l'ancienne page, gardent leur ordre, qui suit déjà D31 (audit de 45 minutes en premier) ; quatre blocs courts s'y ajoutent, faits de textes servis ailleurs. Au 25/12/2026, Simon et les questions sont en ligne ; les 45 minutes et le livrable restent sur la page audit, que l'agenda lie.

Raison de l'ordre : le visiteur a déjà décidé de réserver ou d'écrire, l'action est donc au rang 1. Les rangs 2 et 3 rassurent qui hésite devant le calendrier, ce qui se passe et ce qu'il en garde. Le formulaire vient ensuite (4), pour qui ne trouve pas de créneau ; puis qui lui répondra (5) et ses dernières questions (6).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Rendez-vous | organism ContactConversion, bloc #rdv | Audit gratuit de 45 minutes ; calendrier `SITE.cal` (`packages/papier/textes/contact.mjs`) : CTA de tête de la page de décision (1.1). |
| 2 | Les 45 minutes | `method-timeline` | Le déroulé de la page audit, en court. |
| 3 | Livrable | `deliverables-grid` | Trois lignes de la cartographie d'exemple. |
| 4 | Message | organism ContactForm, bloc #message | Pour qui ne trouve pas de créneau. Champs : e-mail professionnel, entreprise (D31, ci-dessous). |
| 5 | Qui vous aurez en face | `media-block`, `case-card-grid` | Portrait de Simon, deux missions livrées. |
| 6 | Objections et lieu (clôture) | `faq-accordion` | `CONTACT` : la dernière réponse ramène au formulaire du rang 4. |

Formulaire : D31 appliquée à la lettre, sans arbitrage contraire. D31 fixe deux champs : e-mail professionnel obligatoire, entreprise facultative (« formulaire à 2 champs », `docs/state/R1-decisions.md:41`). Le formulaire servi depuis le 25/12/2026 n'a plus ni liste, ni nom, ni téléphone, ni fonction, et la route n'exige plus que l'e-mail (« Seul l'e-mail est obligatoire ici », `src/pages/api/contact.ts:79`). Il lui reste deux écarts : un message, facultatif (« Votre message (facultatif) », `packages/papier/textes/contact.mjs`), et la case de la lettre, qui n'y est plus. Au lot L7c, le bloc #message garde les deux champs de D31 et eux seuls ; la case de la lettre, facultative et décochée (PR #390, commit `b5536192`), n'est pas un champ à remplir et revient : si elle n'est pas cochée, l'adresse n'entre ni dans MailerLite ni dans l'audience Resend ; aucune adresse personnelle n'est refusée. Les landings suivent la même règle (3.9).

### 3.5 Secteur

Modèle `sector` (`src/lib/templates/sector.ts:416` et suivantes), ramené à onze sections au lot L5. Retirés : les cas clients d'un autre métier, la bande d'outils générique, la liste de neuf liens, les badges après la clôture. Six métiers suivent ce plan depuis le 25/12/2026 ; huit gardent l'ancien modèle (L5).

Exception : `/secteurs/agence`, partenariat en marque blanche, réécrite et ouverte à Google le 25/12/2026 sur « création site internet marque blanche », étape décision en 1.2, au lot P2. Elle ne décrit pas un métier, elle propose de fabriquer pour d'autres agences. Son ordre servi : (1) `hero-sector` et `direct-answer`, vous signez le devis, nous fabriquons ; (2) `pain-severity-list`, ce que risque l'agence qui a dit oui ; (3) `editorial-table-block`, ce qu'elle peut sous-traiter, et son prix d'achat ; (4) `editorial-table-block`, qui parle au client ; (5) `editorial-prose`, ce qu'elle y gagne, ce qui lui est remis, l'IA dans une agence de communication, les trois cas où nous disons non ; (6) `faq-accordion` ; (7) `footer-cta-band` avec `CONTACT` à la place de l'audit : le partenaire écrit, il ne réserve pas un audit pour lui-même. Il y manque un cas livré avec une agence : Inbound Value, sans mesure publiée, après le prix (`case-card-grid`).

Exception : `/secteurs/therapeutes`, sans requête cible (2.4), réécrite le 25/12/2026, au lot P2. Elle suit la table, sans l'offre complète du rang 9 (la santé n'est pas ouverte pour l'instant, A-D29), et sauf au rang 1 : `hero-sector` garde le H1 servi, qui dit le service rendu (« Assistant téléphonique IA pour thérapeute »), et `direct-answer` répond sans requête à placer.

Raison de l'ordre : le lecteur vérifie d'abord que nous connaissons son métier : ses problèmes (2), ses tâches (3). Puis par où commencer (4), ce que l'agent prépare (5), ce que ses logiciels font déjà (6). La preuve vient là (7), parce qu'une étude de cas ne convainc que si la tâche est comprise. Restent les règles du métier (8), que l'agent et ses données rendent concrètes, le prix par étape (9) et les objections (10).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `hero-sector`, `direct-answer` | H1 = requête du métier (motif M4) ; réponse de 40 à 60 mots, à ajouter au modèle ; bouton et photo avant les puces. |
| 2 | Douleurs | `pain-severity-list` | Les problèmes dans les mots du métier. |
| 3 | Tâches | `workflow-table` | Tâche, outil, risque écrit en mots. |
| 4 | Premier chantier | `feature-zigzag` | Par où commencer, étape par étape. |
| 5 | Agent IA du métier | `system-flow` | Ce que l'agent prépare, ce que la personne valide. |
| 6 | Logiciels et site du métier | `comparison-duo` | Ce que les logiciels du métier font déjà, ce qu'on relie ; lien vers `/services/erp-crm-sur-mesure`. Création de site et référencement, avec un lien vers `/services/site-web-ia` et un vers `/services/seo-local`, quand le métier en cherche ; quand le métier a sa propre page (artisan, avocat, expert-comptable), une phrase la lie, sans H2 de création de site. |
| 7 | Cas | `market-cases` ou `case-card-grid` | Études de cas du marché sourcées, avec leur limite, tant qu'aucun cas client du métier n'existe (Q1, Q34). |
| 8 | Secret et données | `editorial-prose` | Règles propres au métier, sourcées (besoin de section en 3.16). |
| 9 | Déroulé et prix | `method-timeline`, `pricing-cards` | Un prix par étape, puis une offre complète, qui associe site, référencement et automatisation, chacun à son prix publié (Simon, 24/12/2026) ; quand le métier a sa propre page, c'est elle qui la porte, et le secteur y renvoie. |
| 10 | Objections | `faq-accordion` | Questions réelles du métier. |
| 11 | Maillage et clôture | `related-links`, `footer-cta-band` | `AUDIT` ; trois liens avec leur raison : service, cas d'usage, billet du métier. |

### 3.6 Implantation

Raison de l'ordre : le visiteur cherche quelqu'un près de chez lui. On lui dit d'abord qui intervient et ce qui se fait à distance (2), puis une tâche qu'il reconnaît (3), son marché (4) et un cas, de sa région s'il existe (5, dernier rang admis avant le milieu). Ce qu'on peut faire d'autre pour lui (6) passe avant le prix (7), qui dit aussi qui paie le déplacement ; les objections portent sur la distance (8).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | H1 « agence IA [ville] » (motif M3) ; requête principale « agence ia [ville] », Toulouse comprise : la requête Make y reste secondaire, dans le corps (section 2.3). |
| 2 | Réponse | `direct-answer`, `tech-when-dual` | Qui intervient, où, comment, en 40 à 60 mots ; siège à Bordeaux (« Bordeaux, à uniformiser sur tout le site », `docs/seo/journal.md:3676`). Pour Toulouse, Marseille et Lille, la réponse dit que l'intervention se fait à distance depuis Bordeaux, en visio, et qu'une journée sur place reste possible (règle « Déplacements », sous la table) : D29 de R1 et sa relance gardent toutes les villes (2.3) ; une réponse qui perdrait cette mention la retrouve au lot P2, sans sortie du sitemap. Dessous, ce qui se fait en visio et ce qui se fait sur place. |
| 3 | Tâche type | `workflow-table` | Une tâche du tissu local, du premier message à la validation par une personne. |
| 4 | Marché local | `metric-callout-band` | Chiffres datés, une source chacun. |
| 5 | Preuve | `case-card-grid` ou `market-cases` | Cas de la région s'il existe, sinon cas réel le plus proche du besoin. Toulouse, Lyon et Paris ont leurs « études du marché local sourcées, sans faux client local » (Q33, `25-reponses-simon-2026-12-07.md:39`), en ligne depuis le 7/12. Dijon, Lille, Nantes et Strasbourg n'en reçoivent une que si une source Insee datée existe. |
| 6 | Sur mesure, site et formation | `comparison-duo` | Ce qui se développe, ce qui s'apprend, un lien chacun. |
| 7 | Prix | `pricing-cards` | Prix canoniques ; la journée sur place est comprise à Bordeaux, facturée ailleurs. |
| 8 | Objections | `faq-accordion` | Qui paie le déplacement, visio, délais de réponse non promis. |
| 9 | Clôture | `footer-cta-band` | `AUDIT` ; un lien vers `/implantations`, pas la liste des villes. |

**Déplacements** (Simon, 24/12/2026). Ils sont compris à Bordeaux. Ailleurs, Toulouse comprise, la journée sur place est facturée, au prix écrit sur le devis. Depuis la PR #394, toutes les pages de ville le disent, avec des mots voisins.

**Toulouse et Lyon, ce qui manque** (lot P2 ; Lyon après le relevé du 15/04/2027). L'étude du marché local y est (commit `e6fa60f9`) ; il ne reste ni étude à écrire, ni texte à allonger. La preuve et le prix sont en ligne ; il manque la tâche type en tableau et, dans le prix, le sprint.

- **Tâche type** (rang 3). Toulouse la raconte déjà en prose, une consultation de prix reçue par e-mail, lue, puis préparée en brouillon d'offre : elle passe en `workflow-table`. Lyon n'en a pas : une demande entrante, qualifiée, puis un devis en brouillon relu par une personne, les tâches que sa page nomme déjà.
- **Preuve** (rang 5). Toulouse montre les deux cas de sa région, `/cas-clients/desangles-peinture` (Gers) et `/cas-clients/les-carnets-de-montpellier` ; Lyon, le cas le plus proche de sa tâche type, sans laisser croire qu'il est lyonnais. La phrase qui dit « aucun client » dans la ville reste sur les deux pages.
- **Prix** (rang 7). L'audit gratuit ; le sprint à 999 € HT, facultatif (`SCOPING_SPRINT_EUR`, `src/data/pricing.ts`) ; le pilote dès 2 000 € HT (`PRICE_FLOOR_EUR`, `src/data/pricing.ts`) ; la journée sur place, facturée au prix du devis.

Les concurrents montrent ces blocs. À Toulouse, les trois premiers résultats Google du 30/11 (relevé hors dépôt), lus le 23/12, ont chacun le leur : trois réalisations (akawan.com), des formules à 990 et 3 900 € HT (agenceiatoulouse.net.fr), des tâches avant et après (agence-ia-toulouse.fr). À Lyon, six des huit agences lues le 23/12 affichent un prix ; elles viennent du moteur Exa, pas de Google : P2 lit la page de résultats avant d'écrire.

### 3.7 Cas client

Modèle `case-study` (`src/lib/templates/case-study.ts:56` et suivantes) ; deux ajouts : réponse directe et service utilisé (lot L6).

Raison de l'ordre : une histoire se lit dans l'ordre où elle s'est passée : la situation (3), ce qui a été livré (4), à quoi cela ressemble (5), comment on l'a fait (6), ce que cela a donné (7). Le rang 2 la résume pour qui ne lira pas la suite. Le service vient juste après le résultat (8), quand le lecteur veut la même chose ; les questions (9) et les autres projets (10) sont pour qui hésite encore.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-case-study`, `provenance-chip`, `author-byline` | Client, secteur, technique ; le résultat en titre, sans chiffre non vérifiable ; provenance, signature et date (critère 8). |
| 2 | Réponse | `direct-answer` | À ajouter : ce qui a été fait et obtenu, en 40 à 60 mots. |
| 3 | Contexte | `problem-statement` | La situation de départ, et pourquoi c'était difficile. |
| 4 | Livrables | `deliverables-grid` | Ce qui a été livré. |
| 5 | Démonstration | `site-showcase` | Captures réelles. |
| 6 | Récit | `editorial-prose` | Étapes, choix, outils. |
| 7 | Résultat | `metric-shift` | Avant et après, chiffres vérifiables seulement ; ce qui n'est pas mesuré est écrit. |
| 8 | Service | `used-service-callout` | À ajouter : la page suivante est le service utilisé. |
| 9 | Objections | `faq-accordion` | Questions sur le projet. |
| 10 | Maillage | `related-cards-band` | Trois autres réalisations, une raison chacune. |
| 11 | Clôture | `footer-cta-band` | `AUDIT`. |

Quatre pages publient un avant et un après, au rang 7 : `/cas-clients/balzeo`, `/cas-clients/createca`, `/cas-clients/desangles-peinture` et `/cas-clients/les-carnets-de-montpellier`. Les six autres n'en ont pas dans leur JSON, et le modèle n'affiche alors pas `metric-shift` ; elles suivent la table, sauf aux rangs ci-dessous.

**Source des chiffres** (Simon, 24/12/2026) : Google PageSpeed pour Balzeo et Amploi, WooCommerce Analytics pour Les Carnets de Montpellier ; l'outil s'écrit à côté du chiffre. Balzeo et Amploi le font depuis la PR #393, et le coût de maintenance de Balzeo est donné « d'après le client ». Les Carnets de Montpellier datent leurs chiffres sans nommer l'outil : P2 l'ajoute. Des heures gagnées que nous chiffrons nous-mêmes portent toujours « (notre estimation, décembre 2026) » ; une étude de cas du marché garde sa source.

Exception : `/cas-clients/amploi` et `/cas-clients/izakaya-marrakech`, une mesure datée sans avant, au lot L6, puis P2. Rang 1 : le titre d'Izakaya Marrakech garde ce qui est construit, et `provenance-chip` dit déjà que la mission est en cours (fait, PR #390, commit `b5536192`). Rang 7 : `stat-block`, avec l'outil et la date de chaque mesure (rapport Google du 5/10/2026 pour Amploi, Lighthouse du 10/12/2026 pour Izakaya Marrakech), puis ce qui n'est pas mesuré.

Exception : `/cas-clients/inbound-value` et `/cas-clients/sprinkable-airess`, livrés sans mesure, au lot L6, puis P2. Rang 1 : `hero-case-study` garde en titre ce qui a été construit. Rang 7 : `problem-statement`, ce qui existe et ce qui n'est pas mesuré.

Exception : `/cas-clients/brow-x-professionnel`, mission en cours, au lot L6, puis P2. Rang 1 : le titre garde « en test », et `provenance-chip` dit déjà que la mission est en cours (fait, PR #390, commit `b5536192`). Rang 4 : `deliverables-grid` montre ce qui se construit. Rang 5 : `site-showcase` montre la boutique. Rang 7 : `problem-statement`, où en est la mission et ce qui sera mesuré ; aucun chiffre tant que le client ne les a pas relevés.

Exception : `/cas-clients/waimia-os`, projet interne, au lot L6, puis P2. Rang 1 : `provenance-chip` dit « Projet interne », le titre garde le statut servi (en construction). Rang 4 : `deliverables-grid` montre ce qui existe. Rang 5 : omis, aucune capture. Rang 7 : `problem-statement`, où en est le projet, sans résultat client. Rang 8 : `used-service-callout` mène au service que le projet illustre, `/services/agents-ia`.

### 3.8 Cas d'usage et démonstration

Cas d'usage (hors gabarit aujourd'hui) :

Raison de l'ordre : le lecteur reconnaît ses tâches (2), demande si nous l'avons déjà fait (3), comment on commence (4), ce que la machine ne fera pas (5) et ce qui se passe si elle se trompe (6). Le premier pas sans projet (7) est pour qui n'est pas prêt, les cas du marché (8) pour qui veut d'autres preuves avant de parler de prix (9). Les objections ferment (10).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `hero-split-media`, `direct-answer` | H1 = requête principale de la page (1.3), par exemple « ia expert comptable » ; 40 à 60 mots. |
| 2 | Tâches | `workflow-table` | Classées par gain probable et par risque. |
| 3 | Preuve | `case-card-grid` ou `market-cases` | Avant le milieu. |
| 4 | Pilote | `method-timeline` | Mise en place, un livrable par étape. |
| 5 | Limite | `fit-columns` | Ce qu'on automatise, et ce qu'on laisse aux personnes. |
| 6 | Garde-fous | `commitments-grid` | Ce qui se passe quand l'agent se trompe. |
| 7 | Premier pas | `editorial-prose` | Commencer sans projet, en 120 mots au plus. |
| 8 | Cas du marché | `market-cases` | Résultat, limite, source. |
| 9 | Service et prix | `used-service-callout` | Money page du silo ; les secteurs concernés en lien dans le texte. |
| 10 | Objections | `faq-accordion` | Questions réelles. |
| 11 | Clôture | `footer-cta-band` | `AUDIT`, sans bandeau de ressource juste avant. |

Démonstration (aucune page indexable) : le visiteur vient voir un résultat avant d'en parler.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `hero-split-media`, `direct-answer` | « Que vais-je voir ? » Ce qui est montré, et ce qu'il faut y regarder ; bouton `AUDIT`. |
| 2 | Comment juger | `key-metric-grid` | « Sur quoi juger ? » Les critères avant la démonstration : sans eux, on regarde le décor. |
| 3 | La démonstration | `feature-zigzag` ou `media-block` | « Où est la différence ? » Elle se regarde avec les critères du rang 2 en tête. |
| 4 | Avant et après, datés | `metric-shift` | « Et en vrai ? » Une démonstration est faite pour convaincre, le visiteur le sait : des mesures datées la suivent aussitôt, avant le milieu. |
| 5 | Méthode | `process-steps` | « Comment on le construit ? » La question ne vient qu'une fois le résultat vu et mesuré. |
| 6 | Six questions | `decision-list` | « Et chez moi ? » Le visiteur se compare, sans laisser d'adresse ; il sait maintenant ce qu'il faudrait construire. |
| 7 | Service démontré et prix | `used-service-callout` | « Combien ? » Pour qui s'est reconnu au rang 6 ; le lien mène à la page de service. |
| 8 | Objections | `faq-accordion` | Ce que la démonstration n'a pas réglé, juste avant le bouton. |
| 9 | Clôture | `footer-cta-band` | `AUDIT`, même CTA que l'accroche. |

### 3.9 Landing page

Neuf sections pour les 13 emplacements du chap. 16.6, codés dans `LANDING_SLOTS` (`src/lib/templates/landing.ts:62-76`) : des voisins partagent une section, le numéro entre parenthèses dit lesquels ; l'ordre est gardé, sauf la maintenance (8), réunie aux offres. Les décisions du 10/12 tiennent : cas client après la méthode, aucun délai par palier ni garantie, formulaire sans choix fermés (`26-reponses-simon-2026-12-10.md:14`), emplacement sans preuve omis (`:15`). Les notes de `LANDING_SLOTS` les contredisent : hero, « catégorie et délai » et « CTA audit » (`src/lib/templates/landing.ts:63`), contraire aussi à l'en-tête sans bouton d'audit ci-dessous ; offres, « Délai, Garantie » ; engagements, « garantie 30 jours » ; formulaire, « choix fermés ». Le type de garantie admis à l'emplacement 12 aussi (`src/lib/templates/landing.ts:74`). Correction au lot L0.

Raison de l'ordre : le visiteur arrive d'une campagne, avec un problème et sans nous connaître. Une preuve courte suit donc le titre (2) ; on nomme son problème (3), ce qu'il coûte déjà (4), puis l'offre et son prix (5). La méthode explique ce prix (6), et les cas la montrent appliquée (7) : « cas client après la méthode », décision du 10/12 (`26-reponses-simon-2026-12-10.md:14`). Les objections précèdent le formulaire (8 et 9).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche (1) | `hero-landing` | H1 bénéfice, prix d'entrée, CTA vers le formulaire, sans délai promis. |
| 2 | Preuve courte (2) | `logo-wall` ou `proof-bar` | Clients réels avec accord (Q32), en une ligne. |
| 3 | Douleurs (3) | `pain-points` | Dans les mots du métier. |
| 4 | Coût et inverse (4 et 5) | `cost-already-paid`, `objection-handler` | Hypothèses écrites ; omis sans source. |
| 5 | Offres | `pricing-cards` | Emplacements 6 et 8 : étapes et prix canoniques, maintenance en une ligne ; aucun délai par palier ni garantie. |
| 6 | Méthode (7) | `method-timeline` | Étapes ; chacune finit par ce que le client obtient. |
| 7 | Cas (9) | `case-card-grid` | Après la méthode (16.6) ; cas aux chiffres vérifiables. |
| 8 | Objections (10 et 11) | `faq-accordion` | Six questions, dont une qui compare logiciel du marché, agence classique et Waimia. |
| 9 | Formulaire (clôture) | `contact-form` | Emplacements 12 et 13. `CONTACT`. Champs : e-mail professionnel, entreprise. Ce sont les deux champs de D31 de R1 (e-mail professionnel obligatoire, entreprise facultative), appliquée aux landings comme à `/contact` (3.4). Aucun choix fermé : « Pas de formulaire à choix fermés pour l'emplacement 13 » (`26-reponses-simon-2026-12-10.md:14`). En ligne depuis le 25/12/2026 au bas des six landings, sans la section `contact-form` : le modèle pose les deux champs lui-même (`finirParLaDemande`, `packages/papier/rend.mjs`). Au-dessus, ce que le client garde, dit selon la règle d'hébergement de 3.4 ; sans garantie. |

En-tête des LP, en place depuis le 25/12/2026 : « en-tête réduit au logo » (`33-refonte-visuelle.md:677`, arbitrage Q5 de 33-) ; un seul bouton, vers l'ancre `#formulaire` du formulaire de clôture (emplacement `formulaire`, rang 13 du code, `src/lib/templates/landing.ts:75`), donc le CTA de tête `CONTACT` de 1.1, sans bouton d'audit ; pied réduit aux liens légaux (DS15 de 33-).

Exception : `/lp/hub`, servie à `/lp` et en noindex, au lot L7b, puis P1. Elle n'a ni offre ni formulaire : elle mène chaque visiteur à la landing de sa situation. Cinq sections, dans l'ordre de l'ancienne page : `hero-centered` (« Quel système freine votre croissance ? »), `feature-grid` (quatre situations, une landing par carte), `proof-bar`, `case-card-grid` (clients avec accord, Q32), `footer-cta-band` avec `CONTACT`. Le nouveau design range les six landings dans l'ouverture et tient la page en quatre sections (`packages/papier/textes/index-lp.mjs`). Son en-tête est celui des LP ; faute de formulaire dans la page, ses boutons mènent à celui de `/contact`, plus à l'audit : au 25/12/2026, ils mènent encore à l'audit. Raison de l'ordre : choisir sa situation est la seule chose à faire ici, donc juste sous le titre ; les repères et les cas rassurent ensuite qui hésite à ouvrir une landing ; `CONTACT` ferme pour qui ne s'est reconnu dans aucune carte.

### 3.10 Guide

Recette G7 de `page-recipes.json`, avec le lead magnet comme seul formulaire et des H2 en question.

Exception : un guide en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 14, à la place du `cta-band` ; le lead magnet du rang 8 reste, en second. Pages concernées : `/ressources/guides/choisir-agence-ia-pme`, `/ressources/guides/cout-projet-ia-pme`, `/ressources/guides/accompagnement-ia-pme`.

Raison de l'ordre : le lecteur veut une réponse, puis de quoi la vérifier : la réponse (2), le plan (3), le détail question par question (4 à 7). Le lead magnet arrive à mi-page (8). Choisir un outil et chiffrer supposent le sujet compris (9 à 11) ; le service et les autres pages parlent à qui veut agir (12), les objections à qui doute encore (13).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-essay`, `author-byline` | H1 = requête ; signature, photo, date de mise à jour (critère 8) ; CTA de tête `APPEL15` (S94). |
| 2 | Réponse | `direct-answer` | Définition ou réponse en 40 à 60 mots, puis le lien vers le service. |
| 3 | En bref et sommaire | `editorial-callout` | 3 à 5 points, en attendant la variante liste et le sommaire cliquable (3.16). |
| 4 à 7 | Corps | `editorial-prose`, `editorial-table-block` | Une question par section, faits datés et sourcés ; un tableau quand le sujet compare (critère 7). |
| 8 | Lead magnet | `lead-capture-band` | CTA intermédiaire, à mi-page : le lecteur est engagé. |
| 9 à 11 | Choix et coût | `comparison-table`, `editorial-prose` | Quel outil, acheter ou faire faire, combien ; avec la sortie « aucun des deux ». |
| 12 | Maillage et service | `related-links`, `used-service-callout` | Trois suites avec leur raison ; money page du silo. |
| 13 | Objections | `faq-accordion` | Questions réelles (GSC, aperçus IA). |
| 14 | Clôture | `cta-band` | `LEAD` : le lead magnet de la page (section 0), rappelé en une ligne après la lecture. |

### 3.11 Comparatif

Recette G8, avec un verdict en tête.

Exception : un comparatif en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 13, à la place du `cta-band` ; le lead magnet du rang 9 reste, en second. Page concernée : `/ressources/comparatifs/formateur-ia-organisme-freelance-agence`.

Raison de l'ordre : le lecteur veut un verdict avant les critères : lequel choisir (2), ce que la page tranche (3), son cas à lui (4). Le tableau (5) et le détail des prix, des données et des connexions (6 à 8) justifient ce verdict ; le lead magnet les suit (9). L'essai est pour qui hésite entre deux (10) ; puis les suites et le service (11), et les objections (12).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-editorial-masthead` ou `hero-essay`, `author-byline` | Signature, date ; CTA de tête `APPEL15`. |
| 2 | Verdict | `direct-answer` | Lequel choisir, et quand, en 40 à 60 mots, puis le lien vers le service. |
| 3 | En bref et sommaire | `editorial-callout` | Ce que la page tranche. |
| 4 | Choix | `decision-list` | Si votre cas est X, prenez Y ; avec la sortie « aucun des deux ». |
| 5 | Tableau | `comparison-table` | Critère par critère, sources datées. |
| 6 à 8 | Prix, données, connexions | `data-table`, `editorial-prose` | Prix et limites, datés ; où vont les données ; ce qui se relie. |
| 9 | Lead magnet | `lead-capture-band` | CTA intermédiaire, même lead magnet que la clôture. |
| 10 | Essai | `method-timeline` | Comment trancher en deux semaines. |
| 11 | Maillage et service | `related-links`, `used-service-callout` | Trois suites avec leur raison ; money page du silo. |
| 12 | Objections | `faq-accordion` | Questions réelles. |
| 13 | Clôture | `cta-band` | `LEAD` : le lead magnet de la page (section 0), après le verdict lu. |

### 3.12 Billet de blog et actualité

Modèle `essay` (`src/lib/templates/essay.ts:160` et suivantes). Deux changements au lot L3 : un emplacement de réponse directe, et la clôture qui suit l'étape (lead magnet du silo en découverte, appel de 15 minutes (`APPEL15`) pour les billets en exception de la section 1.2, offre D30 (`OFFRE_D30`) pour les actualités Claude). `/modeles-ia` (L15) suit l'ordre du billet : un tableau tâche, modalité, outil au rang 4, puis une section par modalité.

Exception : un billet en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 13, à la place du `cta-band` ; le lead magnet de la page (section 0) reste dans le corps, en second. Pages concernées : `/blog/combien-coute-logiciel-metier-sur-mesure`, `/blog/limova-avis-alternative`, `/blog/remplacer-excel-par-une-application`.

Exception : une actualité Claude (catégorie `claude` de son JSON, D30 de R1) clôt par `cta-band` avec `OFFRE_D30` au rang 12, vers `/services/licences-claude-team-enterprise` et son prix publié (1.1) ; le lead magnet de la page (section 0) reste au rang 6, en second. Pages concernées : `/blog/claude-artefacts-applications-bureau`, `/blog/claude-design-standalone-fermeture-14-decembre-2026`, `/blog/claude-ship-pme`.

Raison de l'ordre : comme un guide, en plus court : la réponse (2), le plan (3), les questions (4 à 7), la ressource une fois le corps lu (8). Le coût et la limite (9 et 10) se jugent sur ce qu'on vient de comprendre ; puis les suites (11) et les objections (12).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-essay` | Signature, date ; CTA de tête `APPEL15` (« CTA de tête des articles, guides, comparatifs et diagnostics », `src/lib/quick-call.ts:1`). |
| 2 | Réponse | `direct-answer` | À ajouter au modèle, avec le lien vers le service. |
| 3 | En bref et sommaire | `editorial-callout` | 3 à 5 points (3.16). |
| 4 à 7 | Corps | `editorial-prose` | Sept H2 au plus sur la page, en question ; `editorial-table-block` quand le sujet compare. |
| 8 | Lead magnet | `lead-capture-band` ou `cta-final` | CTA intermédiaire (`demande`, `packages/papier/formulaires.mjs`) ; en second sur les actualités Claude. |
| 9 et 10 | Coût et limite | `editorial-prose` | Combien, et quand s'abstenir. |
| 11 | Maillage | `related-links` | Trois suites de la grappe du silo, une raison chacune. |
| 12 | Objections | `faq-accordion` | Questions réelles. |
| 13 | Clôture | `cta-band` | `LEAD` du silo ; billets en exception (1.2) : `APPEL15`. Actualités Claude : `OFFRE_D30`, l'offre « déploiement Claude Team » (D30 de R1), en ligne sur `/services/licences-claude-team-enterprise` avec son prix publié (1.1). |

Actualité, douze sections faites des mêmes blocs : son lecteur vient vérifier un fait daté, celui d'un billet vient apprendre. L'annonce passe donc avant l'analyse, et la page est plus courte. « Billet 8 » donne le rang du bloc dans la table ci-dessus.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-essay` | « De quand date ce texte ? » Deux dates, celle de l'annonce et celle du texte : une information dépassée se repère avant d'être lue. CTA de tête `APPEL15`. |
| 2 | Réponse | `direct-answer` | « Est-ce que ça me concerne ? » Qui est touché, et quand, en 40 à 60 mots, avec le lien vers le service. |
| 3 | En bref et sommaire | `editorial-callout` | 3 à 5 points (3.16) : le lecteur va droit à la partie qui le touche. |
| 4 et 5 | L'annonce | `editorial-prose` | « Qu'est-ce qui est annoncé, qu'est-ce qui est confirmé ? » Le fait avant l'analyse : les rangs 7 à 9 se jugent sur lui. |
| 6 | Lead magnet | `lead-capture-band` ou `cta-final` | CTA intermédiaire, à mi-page (billet 8, dont le corps est plus long) : l'annonce est lue, et peu de lectures passent la moitié d'une page (« Lien vers le service », en tête du chapitre). En second sur les actualités Claude. |
| 7 à 9 | Conséquences et gestes | `editorial-prose` | « Qu'est-ce que ça change chez nous ? » Puis quoi faire lundi, puis quoi éviter : un geste se comprend après sa raison, une erreur après le geste. Un billet traite là le coût et la limite (billet 9 et 10). |
| 10 | Maillage | `related-links` | Trois suites avec leur raison, pour qui a fini l'analyse (billet 11). |
| 11 | Objections, puis sources datées | `faq-accordion`, `editorial-prose` | Les questions d'abord, les sources ensuite : on vérifie un texte après l'avoir lu (billet 12). |
| 12 | Clôture | `cta-band` | `LEAD` du silo ; actualités Claude : `OFFRE_D30` (billet 13). |

### 3.13 Outil et diagnostic

Outil (recette G5) :

Raison de l'ordre : le visiteur vient se servir d'un outil : il l'essaie d'abord (2). Ce que contient le fichier (3), la règle à retenir (4), pour qui il est fait (5) et comment s'en servir (6) l'aident à décider s'il le veut. Le formulaire vient alors (7), puis les questions (8).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `hero-lead-magnet`, `direct-answer` | Couverture et promesse ; à quoi sert la ressource, en ligne ou par e-mail. |
| 2 | Essai | organism ToolWidget, organism TaskPriorityGrid, organism CharterDocument ou organism ChecklistDocument | L'outil lui-même, sans e-mail quand il s'utilise en ligne : ToolWidget pour les deux calculateurs (retour sur investissement, prix des LLM), TaskPriorityGrid pour la grille des tâches, CharterDocument pour la charte, ChecklistDocument pour la checklist des 90 jours. Rang omis quand la ressource est seulement un fichier à télécharger. |
| 3 | Contenu | `inclusions-list` | Ce que contient le fichier, avec un extrait lisible. |
| 4 | Règle principale | `editorial-callout` | Ce qu'il faut retenir si l'on n'en lit qu'une ligne. |
| 5 | Pour qui | `fit-columns` | Pour qui, pas pour qui. |
| 6 | Cadre ou usage | `editorial-prose` | Obligatoire ou non, sources datées ; comment s'en servir. |
| 7 | Formulaire | `lead-capture-band` | CTA intermédiaire, même lead magnet que la clôture ; deux champs, relance annoncée. |
| 8 | Objections | `faq-accordion` | Questions réelles. |
| 9 | Clôture | `cta-band` | `LEAD` : renvoi au formulaire du rang 7. |

Exception : `/ressources/outils/calendrier-sorties-claude` est une référence datée, sans fichier ni calcul ; au lot L7a, puis P3, elle suit l'ordre d'un guide (3.10) : `hero-essay`, `direct-answer`, `editorial-prose` et `editorial-table-block` (prochaines dates, puis sorties par modèle), `lead-capture-band` avec le guide d'achat de Claude, sa ressource en 1.3, `faq-accordion`, `cta-band` avec `LEAD`. Son CTA de tête reste celui des outils (1.1).

Exception : `/ressources/outils/prix-llm-pme` est un calculateur sans fichier à elle ; au lot L7a, puis P3, elle suit la table ci-dessus avec deux changements : au rang 3, le tableau daté des prix (`editorial-table-block`) à la place du contenu du fichier ; au rang 7, le `lead-capture-band` du guide d'achat de Claude, sa ressource en 1.3.

Diagnostic (`packages/papier/textes/diagnostic.mjs`) :

Raison de l'ordre : le diagnostic lui-même vient juste sous le titre (2). Le reste aide à lire le résultat : à quoi il ressemble (3), comment le recevoir (4), ce que veut dire chaque niveau (5), quoi faire en premier (6) ; les questions sur le barème ferment (7).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `direct-answer` | Ce que mesure le diagnostic, la première question visible ; l'ouverture mène au questionnaire, l'appel de 15 minutes en second. |
| 2 | Outil | `diagnostic-stages` | Le diagnostic lui-même, CTA intermédiaire sous le résultat, l'audit et non le lead magnet (exception de la section 0) ; au niveau 5, dont le résultat dit de s'en passer, le formulaire de contact. Si aucune dimension n'est faible, le résultat dit que rien ne bloque. |
| 3 | Niveau | `maturity-pyramid` | Un résultat d'exemple, étiqueté comme tel. |
| 4 | Rapport | `lead-capture-band` | Le résultat en PDF, deux champs. |
| 5 | Les cinq niveaux | `numbered-layer-list` | Une borne et une étape suivante chacun. |
| 6 | Premier geste | `feature-zigzag` | Que faire selon le point faible. |
| 7 | Objections | `faq-accordion` | Questions sur le barème. |
| 8 | Clôture | `footer-cta-band` | `LEAD` : recevoir le résultat détaillé par e-mail (le diagnostic lui-même, aligné sur 1.1) ; `/audit-ia-pme` reste la page suivante, en lien secondaire. |

### 3.14 Hub et pages bespoke

Index de ressources (recette G9 ; filtres du hub, « des liens filtrables dans ressource », `docs/seo/journal.md:3721`), chacun avec son texte dans `packages/papier/textes/`. Sur tout index, une introduction de 150 à 300 mots passe avant la liste.

Raison de l'ordre : le lecteur cherche une page à lire. On lui dit pourquoi nous lire (2), on lui en propose six (3), puis des entrées selon ce qu'il cherche (4 et 5). La liste entière est pour qui sait ce qu'il veut, ou n'a rien trouvé (6). Le service et la lettre viennent après la lecture (7).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-hub-masthead` | Ce que contient l'index, et par où commencer. |
| 2 | Introduction | `editorial-prose` | Pourquoi nous lire : daté, sourcé, signé. |
| 3 | Sélection | `article-grid` | Six contenus, une phrase chacun. |
| 4 | Porte d'entrée | `use-case-index` | Ce qui casse en premier (guides), votre situation (comparatifs), un outil en marche (outils), votre métier (blog), ce qui a une échéance (actualités), cinq types, cinq usages (`/ressources`) ; au rang 2 sur les guides, les comparatifs et les outils, dont le lecteur a un problème à régler : il doit le reconnaître avant de savoir pourquoi nous lire. Sur le blog et les actualités, il vient lire : la sélection passe d'abord. |
| 5 | Sous-thèmes | `editorial-split-grid` | Groupes avec introduction et guide pilier ; sur les comparatifs et les outils, la liste, courte, se lit d'un coup en un tableau et passe avant : ce rang dit ensuite ce qu'elle ne tranche pas. |
| 6 | Liste | `list-index-section` | Liste complète filtrable, en lignes ; un tableau sur les comparatifs et les outils. |
| 7 | Suite | `related-links` | Trois services reliés aux thèmes les plus fournis ; la lettre, une fois par mois au plus, sur le blog et les actualités. |
| 8 | Clôture | `cta-band` | `LEAD` : lead magnet par défaut du hub (section 0). |

Exception : les quatre index en considération (section 1.2) ferment par `footer-cta-band` avec `AUDIT`, le diagnostic en second, et suivent leur ordre propre. La liste des métiers, `/secteurs`, est la cinquième, créée le 25/12/2026. Son ordre : ouverture et deux boutons, ce que l'IA fait dans un métier, le filtre « Que faites-vous encore le soir ? », les six métiers où Waimia a un projet, les huit où un confrère s'est lancé, ce que chaque page apprend, ce que le métier change (documents, confidentialité), le visiteur dont le métier manque, l'audit. Leur visiteur vient choisir une page, un projet, un cas ou une ville : chaque bloc l'aide à choisir, et la preuve suit le choix (« Preuve avant le milieu », en tête du chapitre). `/formations` suit l'ordre 3.2.

`/services`, onze sections, clôture `AUDIT` :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-hub-masthead` | « Suis-je chez le bon prestataire ? » Ce que fait Waimia et pour qui, avec le bouton `AUDIT`. |
| 2 | Quel service pour quel problème | `data-table` | « Je ne connais pas le nom de ce qu'il me faut. » Un tableau traduit un problème en service, avec son premier prix. Avant l'introduction : qui trouve sa ligne ouvre la page et n'a pas besoin de la suite. |
| 3 | Introduction | `editorial-prose` | « Que faites-vous, et que me laissez-vous ? » Pour qui n'a pas reconnu son problème au rang 2 et doit comprendre notre métier avant de choisir. |
| 4 | Six services d'abord | `article-grid` | « Par où regarder ? » Un choix court, avant les familles qui montrent le reste. |
| 5 à 8 | Quatre familles, une section chacune | `related-cards-band` | Le visiteur a cherché un « prestataire ia » : automatisation et agents d'abord ; puis applications métier, quand aucun logiciel ne convient ; puis conseil et formation, pour reprendre la main ; site, référencement, publicité et commercial en dernier, parce qu'il n'est pas venu pour eux. |
| 9 | Déjà livré | `case-card-grid` | « L'avez-vous déjà fait ? » La question porte sur un service précis : elle vient une fois ce service repéré dans une famille. |
| 10 | Toutes les pages de service | `list-index-section` | « Je n'ai pas trouvé. » La liste entière, filtrable, ne sert qu'à qui a lu les familles sans s'y reconnaître ; plus haut, elle noierait le choix. |
| 11 | Clôture | `footer-cta-band` | « Par où commencer ? » `AUDIT`, et le diagnostic en second pour qui n'est pas prêt à réserver. |

`/cas-clients`, huit sections, clôture `AUDIT` :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-hub-masthead` | « C'est du vrai ? » Ce qui est livré, en cours ou interne, dit dès le titre ; bouton `AUDIT`. |
| 2 | Introduction : lire les chiffres | `editorial-prose` | « Comment lire vos chiffres ? » Ce qui est mesuré, ce qui ne l'est pas, et qui valide : la règle passe avant le premier chiffre de la page, au rang 3. |
| 3 | Six réalisations | `article-grid` | « Par laquelle commencer ? » Un choix court, lu avec la règle du rang 2 ; la liste entière attend le rang 5. |
| 4 | Un projet raconté | `case-split` | « Et le client, qu'en dit-il ? » Une seule histoire, avec sa citation publiée, une fois l'étendue vue au rang 3. |
| 5 | Toutes les réalisations et les cas du marché | `list-index-section` | « Et mon métier ? » Liste filtrable, provenance affichée. On y cherche son métier quand on sait déjà que les projets sont réels. |
| 6 | Ce qu'on construit pour soi | `related-cards-band` | « Utilisez-vous vos propres outils ? » Après les clients et à part, pour qu'un projet interne ne passe pas pour une référence. |
| 7 | Diagnostic | `cta-band` | « Et si je n'en suis qu'au début ? » Pour qui a tout lu et n'a encore rien à confier ; avant la clôture, qui suppose un projet. |
| 8 | Clôture | `footer-cta-band` | « Quel chantier chez vous ? » `AUDIT`, pour qui a vu un projet proche du sien. |

`/cas-usages`, neuf sections, clôture `AUDIT` :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-hub-masthead` | « Où est mon cas ? » Deux entrées annoncées dès le titre, un problème ou une fonction (rangs 4 et 5) ; bouton `AUDIT`. |
| 2 | Introduction : choisir le premier cas | `editorial-prose` | « Par quoi commencer ? » Une tâche fréquente, des règles stables, une erreur peu coûteuse : trois critères à avoir avant de lire la liste. |
| 3 | Six cas | `data-table` | « Que fait l'IA, que garde-t-on ? » Tous les cas d'un coup, jugés sur les critères du rang 2 ; les deux rangs suivants les ouvrent. |
| 4 | Par problème | `related-cards-band` | « Qu'est-ce qui coince ? » D'abord le problème : c'est l'entrée de cette page en 1.2, « Solutions par problème métier ». |
| 5 | Par fonction | `related-cards-band` | « Et pour mon équipe ? » Pour qui n'a pas reconnu son problème au rang 4, mais sait quel service est concerné. |
| 6 | Réalisations | `case-card-grid` | « Vous l'avez fait ? » La question porte sur le cas que l'on vient de choisir. |
| 7 | Cas du marché | `market-cases` | « Et ailleurs ? » Après nos projets : un cas du marché montre que c'est faisable, pas que nous savons le faire. |
| 8 | Quand s'abstenir | `fit-columns` | « Et si ce n'est pas pour moi ? » Dernier doute, une fois les preuves lues ; il écarte, avant le bouton, les demandes qui ne tiendraient pas. |
| 9 | Clôture | `footer-cta-band` | « Un cas qui ressemble au vôtre ? » `AUDIT`, et le diagnostic en second. |

`/implantations`, sept sections, clôture `AUDIT` :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-hub-masthead` | « Êtes-vous près de chez moi ? » Le siège à Bordeaux et le travail à distance partout en France, dits dès le titre ; bouton `AUDIT`. |
| 2 | Introduction : à distance ou chez vous | `editorial-prose` | « La distance change quoi ? » Ce qui se fait en visio, ce qui se fait sur place. C'est la première objection d'un client éloigné : sans réponse, la liste des villes ne lui sert à rien. |
| 3 | Les dix villes | `data-table` | « Et chez moi ? » Le visiteur est venu pour sa ville ; dix lignes se lisent d'un coup, sans sélection avant elles. |
| 4 | Deux moments qui peuvent valoir un déplacement | `editorial-split-grid` | « Quand venez-vous, et qui paie ? » L'atelier de cadrage et la formation : le déplacement est compris à Bordeaux, la journée est facturée ailleurs, au prix du devis. On le demande une fois sa ville trouvée. |
| 5 | Trois missions | `case-card-grid` | « Avez-vous des clients près d'ici ? » La question porte sur la région trouvée au rang 3, et sur ce que vaut un travail à distance. |
| 6 | Votre ville n'est pas là | `editorial-callout` | « Et ailleurs ? » Pour qui n'a rien trouvé au rang 3 : le même travail, en visio. Juste avant le bouton, qui vaut aussi pour lui. |
| 7 | Clôture | `footer-cta-band` | « Un projet, près de chez vous ou à distance ? » `AUDIT`, et le diagnostic en second. |

Pages bespoke de ressource (`/ressources/templates-n8n`, `/ressources/exemples-landing-pages`) :

Raison de l'ordre : le visiteur vient reprendre un modèle. Le mode d'emploi passe avant la liste (2), parce qu'un modèle copié sans lui ne sert à rien ; puis la ressource (3 à 5). Le lead magnet (6) et le service (7) sont pour qui veut aller plus loin que la copie ; les questions ferment (8).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `hero-split-media`, `direct-answer` | H1 = requête ; 40 à 60 mots. |
| 2 | Introduction | `editorial-prose` | 150 à 300 mots avant la liste : comment s'en servir. |
| 3 à 5 | Ressource | `editorial-prose` et `editorial-table-block` sur `/ressources/templates-n8n` ; `site-showcase` et `editorial-prose` sur `/ressources/exemples-landing-pages` | Un tableau de tous les modèles ou exemples, puis le détail, déplié à la demande ; textes servis : `packages/papier/textes/templates-n8n.mjs` et `packages/papier/textes/exemples-landing-pages.mjs`. |
| 6 | Lead magnet | `lead-capture-band` | CTA intermédiaire, même lead magnet que la clôture. |
| 7 | Service | `used-service-callout` | Money page du silo, une ligne de prix. |
| 8 | Objections | `faq-accordion` | Questions réelles. |
| 9 | Clôture | `cta-band` | `LEAD` du silo de la page. |

### 3.15 Confiance et hors funnel

Agence (`/agence` est protégée : title et H1 gardés par choix, modifiables avec la mesure de la section 0) :

Raison de l'ordre : le lecteur vérifie à qui il a affaire : qui et où (1), pourquoi l'agence existe (2), qui y travaille (3), comment (4), avec quels résultats (5) ; puis les faits à contrôler (6) et ses questions (7). La page ne vend pas une offre, sa preuve peut donc suivre le milieu (« Preuve avant le milieu », en tête du chapitre).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | Qui, où (siège à Bordeaux, 14/10). |
| 2 | Histoire | VF du modèle agence, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), version lue dans la liste à jour (6.1) | Pourquoi l'agence existe. |
| 3 | Équipe | même VF du modèle agence, même lot | Personnes réelles, et qui prend le relais quand Simon est absent : un partenaire (Simon, 24/12/2026). |
| 4 | Méthode | `method-timeline` | Comment on travaille, ce que chaque étape laisse au client. |
| 5 | Preuve | `case-card-grid` | Trois missions livrées, un résultat daté chacune. |
| 6 | Fiche d'identité | `data-table` | Forme, clients, base, villes, outils. |
| 7 | Objections | `faq-accordion` | Questions sur le studio. |
| 8 | Clôture | `footer-cta-band` | `AUDIT`. |

Trois pages sœurs ferment aussi sur `AUDIT`. Elles ne vendent pas une offre, elles laissent vérifier l'agence : leur ordre suit ce que le lecteur veut savoir.

- `/agence/methode`, clôture `AUDIT`. Les quatre étapes en un tableau d'abord (`data-table`), « que vais-je payer, et recevoir ? » : la vue d'ensemble avant le détail. Puis audit, pilote, mesure et transfert (`process-steps`), dans l'ordre où elles arrivent au client : ce que l'on regarde, ce que l'agent aura le droit de faire, comment on saura si ça marche, ce qui lui reste. Les engagements en dernier (`commitments-grid`), « et si l'on arrête ? » : ils valent pour les quatre étapes.
- `/manifesto`, clôture `AUDIT`, types de l'ancienne page. Le constat d'abord, « pourquoi ça ne marche pas ailleurs ? » : sans lui, la suite n'a pas de raison d'être. Puis ce que nous faisons, un lien par ligne, qui y répond ; ce qu'on refuse, borne de ce qui précède ; les preuves, quand il y a une position à prouver ; les écrits, pour qui veut la suivre.
- `/technologies`, clôture `AUDIT`. Quel outil pour quel besoin (`data-table`) avant les quatre couches (`numbered-layer-list`) : le lecteur arrive avec un besoin, pas avec une architecture ; les couches disent ensuite comment les outils tiennent ensemble. Puis les missions, « et en vrai ? ». La règle « aucun outil imposé » en dernier : elle dit quand un simple réglage suffit, ce qui ne se comprend qu'une fois les outils vus.

Auteur :

Raison de l'ordre : le lecteur vient d'un article signé et demande qui parle (1) : sa position (2), un système qu'il a construit (3), ce qu'il a écrit (4). Le parcours et les outils (5 et 6) sont des faits à vérifier, donc après ; les questions ferment (7).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-author` | Nom, rôle, entité Waimia (critère 8) ; le bouton au premier écran. |
| 2 | Position | `comparison-duo` | Ce que Simon ne vend pas, ce qui le remplace. |
| 3 | Exemple | `case-split` | Un système qui tourne, capture réelle. |
| 4 | Écrits | `signed-writing-list` | Neuf articles signés, en trois thèmes. |
| 5 | Parcours | `curriculum-timeline` | Deux dates. |
| 6 | Outils et cadre | `data-table` | Expertises, villes, France Num. |
| 7 | Objections | `faq-accordion` | Questions réelles. |
| 8 | Clôture | `footer-cta-band` | `APPEL15`. |

Remerciement (`/bienvenue/contact`, `/bienvenue/livre-blanc`, `/bienvenue/newsletter`) :

Raison de l'ordre : la personne veut savoir si son envoi est arrivé (1), puis ce qui se passe ensuite (2). La preuve et les trois liens (3 et 4) occupent l'attente ; l'appel (5) est pour qui ne veut pas attendre.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Confirmation | `welcome-section` | Ce qui est reçu (ressource envoyée, ou réponse sous 24 h ouvrées). La page s'ouvre après un envoi par `/contact` ou une inscription à la lettre, seulement si l'e-mail qu'elle annonce est parti ; sinon, la phrase du serveur s'affiche à sa place (PR #390, commit `b5536192`). Seul un message de `/contact` que l'anti-robot écarte l'ouvre sans accusé ; l'équipe le reçoit, marqué comme suspect. Les landings l'ouvrent avec leur formulaire depuis le 25/12/2026 ; sous une ressource demandée, un lien y mènera (L7a). |
| 2 | Suite | `process-steps` | Ce qui arrive maintenant, en trois étapes. |
| 3 | Preuve | `case-card-grid` | Cas clients, pendant que l'intérêt est là. |
| 4 | Maillage | `related-links` | Préparer l'échange : trois liens, une raison chacun. |
| 5 | Clôture | `cta-band` | `APPEL15` : parler 15 minutes sans attendre, jamais un second formulaire. |

Légale (`/cgv`, `/mentions-legales`, `/politique-confidentialite`, `/sources-methodologie`) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Repérage | `trust-legal-section` (en-tête et sommaire) | Le lecteur cherche une clause précise : titre, date de révision et sommaire cliquable d'abord. |
| 2 | L'essentiel | `data-table` | Sur `/politique-confidentialite`, ce qu'on garde, pourquoi et combien de temps ; sur `/sources-methodologie`, les trois étiquettes de provenance. Rien sur les deux autres pages. |
| 3 | Texte opposable | `trust-legal-section` (sections du JSON de `src/content/legal/`) | Le texte lui-même, sans promesse commerciale : il engage l'entreprise. |
| 4 | Clôture | aucune section | `AUCUN` (hors funnel, 1.1) : le modèle pose un bouton d'audit sous « Une question sur… », sauf si la route écrit `showCta={false}` (`packages/papier/bin/convertisseur.mjs`). Au build du 25/12/2026, il est servi sur `/cgv`, `/politique-confidentialite` et `/mentions-legales`, dont la nouvelle route n'écrit plus ce réglage ; `/sources-methodologie` n'en a pas. Il est retiré des trois au lot P5. |

Utilitaire : hors grille marketing. Plan du site : un champ pour filtrer, les rubriques avec leur nombre de pages, les articles groupés par thème. Page 404 : trois chemins (accueil, offres, audit), la recherche de `/ressources`, trois pages avec leur raison. Fichier non routé : aucun ordre.

### 3.16 Rôles non couverts (VF et lot de mise en ligne)

Chaque besoin est un bloc que la VF du type porte, ou ne porte pas. Le lot L9 (6.2) les vérifie ; le générateur des pages, `packages/papier`, le pose. Au 25/12/2026, le sommaire est servi sur les guides, les comparatifs, les billets et les actualités, et le formulaire à deux champs au bas des landings ; les autres lignes restent à vérifier. Aucun modèle ne se porte plus en `src/sections/<type>/` par `gen:section-aggregate` (`package.json:28`) ; la palette et la police sont celles de `29-` §17. Le formulaire des landings, dernière ligne, revient à L7b, qui le prouve. Si la VF ne porte pas le bloc, le rôle reste un manque nommé de L13, et la version suivante du canevas, jamais une retouche (« Une version publiée d'un modèle ne se remplace jamais », `29-goal-excellence-pages.md:204`). Source des besoins : champs `manque` de `src/data/page-recipes.json`, dont celui de la recette G3 sur `contact-form`, qui demande encore des choix fermés que la décision du 10/12 refuse (`26-reponses-simon-2026-12-10.md:14` ; corrigé par L0).

| Rôle | Type de page | Section existante la plus proche | Tâche | VF servant de spécification (modèle ; version lue dans la liste à jour, 6.1) |
| --- | --- | --- | --- | --- |
| Sommaire cliquable | guide, comparatif, billet, actualité | `hero-summary-rail` | L9, servi | guide |
| En bref en 3 à 5 puces | guide, comparatif, billet, actualité | `editorial-callout` | L9 | guide, billet |
| Sources datées | guide, billet, comparatif, actualité | `editorial-prose` | L9 | guide, billet, comparatif |
| Preuve locale | implantation | `editorial-prose` | L9 | implantation |
| Réglementation du métier | secteur | `editorial-prose` | L9 | secteur |
| Coût interactif | LP, tarifs | `cost-already-paid` | L9 | landing, tarifs |
| Aperçu du PDF | outil | `hero-lead-magnet` | L9 | outil |
| Formulaire à deux champs, e-mail professionnel et entreprise | LP | `contact-form` | L7b | landing |

### 3.17 Sections jamais utilisées que les ordres posent

Le registre compte 88 types jamais utilisés sur 225 (`30-registre-excellence.md:57` ; liste au registre 5.4, « about-story-split », `30-registre-excellence.md:833`), compte périmé : la PR #385 a retiré 59 types, `src/sections/` porte 167 dossiers au 24/12/2026, commit `055ac82f`, et 32 types de la liste y restent, sans nouveau relevé d'usage. Les ordres du chapitre 3 (hors 3.16) en posent six, comptés sur tous les types cités de 3.1 à 3.15 ; les types qu'aucune page n'emploie sortiront du dépôt avec l'ancien design (« Rendu conservé », `29-goal-excellence-pages.md:206`). Un bloc déjà retiré qu'un ordre demande vient d'une maquette du canevas Marque : index-formations (hub `/formations`) et agence, à la version de la liste à jour (6.1), l'outillage de design du site étant retiré (« Outillage retiré », `29-goal-excellence-pages.md:205`).

| Section | Type de page | Rôle |
| --- | --- | --- |
| `fit-columns` | service pilier, sous-service, service autonome, page audit, cas d'usage et leur index, outil | pour qui, pas pour qui ; ce qu'on laisse aux personnes |
| `inclusions-list` | outil | contenu de la ressource |
| `hero-editorial-masthead` | comparatif | accroche |
| `hero-home` | accueil | accroche |
| `welcome-section` | remerciement | confirmation (« § Contact · Confirmation », réponse sous 24 h ouvrées, `src/content/legal/bienvenue-contact.json`) |
| `trust-legal-section` | légale | contenu légal |

## 4. Maillage

### 4.1 Silos, piliers et pages de service

Source : `SILOS` (`src/data/taxonomies.ts`) et `MONEY_PAGE` (`src/lib/internal-mesh.ts`), contrôlées par `check-silos` et `check-tunnels`. Trois piliers ont changé le 25/12/2026 avec les fusions : automatisation, commercial, acquisition.

| Silo | Pilier | Money page | Guide du silo | Lead magnet |
| --- | --- | --- | --- | --- |
| automatisation | `/services/systemes-operationnels-ia` | `/services/systemes-operationnels-ia` | `/ressources/guides/taches-a-automatiser-pme` | `grille-taches-a-automatiser` |
| agents | `/services/agents-ia` | `/services/agents-ia` | `/ressources/guides/agent-ia-definition` | `grille-cadrage-agent-ia` |
| claude | `/ressources/guides/claude-ia` | `/services/integration-claude` | `/ressources/guides/claude-ia` | `guide-achat-claude-pme` |
| web | `/services/site-web-ia` | `/services/site-web-ia` | `/ressources/guides/cahier-des-charges-site-internet` | `grille-audit-site-internet` |
| applications | `/services/applications-internes` | `/services/applications-internes` | `/blog/application-metier-exemples-pme` | `modele-cahier-des-charges-application-metier` |
| commercial | `/services/prospection-automatisee` | `/services/prospection-automatisee` | `/ressources/guides/devis-automatise` | `checklist-systeme-commercial-automatise` |
| acquisition | `/services/ia-marketing` | `/services/ia-marketing` | `/ressources/guides/audit-geo-pme` | `grille-audit-visibilite-ia-geo` |
| donnees | `/services/donnees-reporting` | `/services/donnees-reporting` | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | `modele-tableau-de-bord-pme` |
| conseil | `/services/consultant-ia-claude` | `/services/consultant-ia-claude` | `/ressources/guides/accompagnement-ia-pme` | `diagnostic-maturite-ia` |
| conformite | `/conformite-ia` | `/conformite-ia` | `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` |
| formation | `/formations` | `/formations` | `/ressources/guides/financement-formation-ia-opco` | `plan-montee-en-competence-ia-equipe` |
| studio | `/agence` | `/agence` | aucun | `diagnostic-maturite-ia` |

### 4.2 Règles de liens par type

**Combien.** Google ne fixe pas de nombre idéal de liens par page (« There's no magical ideal number of links », https://developers.google.com/search/docs/crawling-indexing/links-crawlable, lue le 25/12/2026). La règle vient d'une mesure sur nos 347 pages inspectées avant les fusions : avec moins de 5 liens dans les textes d'autres pages, 48 % ont été montrées par Google en 28 jours ; de 5 à 9, 63 % ; au-delà, 70 % (GSC, 23/11 au 20/12/2026). C'est une corrélation : on s'en sert pour répartir, pas pour promettre.

| Type | Entrants visés, selon la priorité | Sortants au plus | Liens sortants obligatoires |
| --- | --- | --- | --- |
| service | 12, 8, 6 ou 4 ; 8 à 10 pour une offre étroite (site d'artisan, d'avocat, d'expert-comptable, application mobile, agent vocal, licences Claude) | 7 | cas client, `/tarifs`, guide et lead magnet du silo ; pilier parent pour un sous-service, sous-services pour un pilier ; un secteur seulement si la phrase l'appelle |
| formation | 10, 8, 6 ou 4 | 6 | hub `/formations`, `/tarifs`, un guide de l'outil enseigné |
| secteur | 8, 6, 5 ou 4 | 8 | services cités, `/audit-ia-pme`, la page du site du métier quand elle existe |
| implantation | Bordeaux 10, Toulouse et Montpellier 4 ; rien de plus aux sept autres | 6 | services, `/contact`, cas client de la région |
| cas d'usage | 8, 6, 5 ou 4 | 7 | money page du silo, cas client |
| cas client | 5, 5, 4 ou 3 | 4 | service utilisé, `/tarifs` |
| guide, comparatif | 8, 8, 5 ou 3 | 9 et 8 | money page du silo dès la fin de la réponse directe, guide et lead magnet du silo |
| billet, actualité, diagnostic | 6, 6, 4 ou 2 | 7 | les mêmes |
| outil | 5, 5, 4 ou 3 | 3 | money page du silo |
| hub | piliers de silo | la liste | contenus listés |
| LP | aucune exigée (noindex, hors garde) | 2 | formulaire seulement |
| tarifs, contact, page audit | plus aucun lien à ajouter | 6 | `/cgv` (tarifs), `/contact` |
| agence, auteur | 4 | 6 | `/audit-ia-pme` ou appel de 15 minutes |
| légale | tarifs, contact, formulaires | aucun | aucun |
| en-tête et pied | toutes les pages | 45 liens de gabarit au plus | cinq portes et un bouton d'audit : Services, Métiers, Tarifs, Cas clients, Ressources (L14) |

Environ un lien pour 300 mots. Un lien se pose dans une phrase qui l'appelle, jamais dans une liste ajoutée en pied de section ; le premier lien vers une page qui vend vient avant le tiers du texte. Le code garde ses planchers (`src/lib/internal-mesh.ts`) : 3 sources par page (`MIN_INBOUND`), 6 pour les pages renforcées (`REINFORCED_PAGES`) ; guide, article, comparatif et diagnostic lient la money page de leur silo (`LINKS_TO_MONEY_PAGE`). « Les pages de notoriété lient vers le pilier et les pages commerciales de leur silo » (`29-goal-excellence-pages.md:174`) ; une page de conversion lie ses preuves.

**État au 25/12/2026.** Les liens du plan sont posés : 239 pages sur 241 atteignent leur cible au build du premier lot. Restent `/agence` (3 pour 4) et `/formations/ia-hotellerie-restauration` (5 pour 6). Avant les fusions, 159 pages dépassaient le plafond de leur type ; aucun lot ne retire ces liens : ils partent quand la page est reprise, les moins utiles d'abord, et jamais si la page visée passe sous sa cible.

### 4.3 Pages sous trois sources (8)

Référence de la garde : `scripts/data/entrants-contextuels-reference.json` (seuil 3). Cible de sortie : 0 page (« Pages sous 3 sources de liens entrants », `29-goal-excellence-pages.md:96`). Les cinq villes sans adresse ni client n'ont aucun travail avant le relevé du 15/04/2027. Une page qui atteint trois sources sort aussi de la référence, sinon la garde de la CI refuse la PR.

| Page | Sources aujourd'hui | Sources à ajouter |
| --- | --- | --- |
| `/actualites` | 2 | `/blog`, `/ressources/guides/claude-ia`, `/ressources/outils/calendrier-sorties-claude` |
| `/implantations/dijon` | 2 | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/lille` | 2 | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/marseille` | 2 | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/nantes` | 2 | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/strasbourg` | 2 | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/ressources/comparatifs` | 1 | `/ressources`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/claude-ia` |
| `/ressources/guides` | 1 | `/ressources`, `/ressources/guides/claude-ia`, `/ressources/guides/agent-ia-definition` |

## 5. Grille du juge : instruments et falsifications

Un critère est prouvé quand une mutation connue fait rougir son instrument. Simon ajoute le 11/12 au soir trois critères (« Trois critères s'ajoutent à la grille », `29-goal-excellence-pages.md:113`), numérotés ici 21 à 23, à la suite. Axe Design : les critères 10 à 13 et 21 sont un plancher ; la note de l'axe vient d'un juge de style, distinct du juge (« Deux étages pour l'axe Design », `29-goal-excellence-pages.md:122`), dont la procédure relève de `33-refonte-visuelle.md`. « jouée » : mutation exécutée ; elle est dans la table sous la grille, ou son numéro F est en annexe B, dont la commande la réimprime. « non jouée » : mutation écrite, pas encore exécutée ; elle l'est au lot L0 sur un build servi. « relecture » : instrument humain, étalonné au lot L0 sur une page piégée de neuf pièges que le juge doit tous relever : une réponse directe absente (critère 6), une objection absente (19), un fait daté sans source (critère 7), une question de FAQ inventée (9), un texte à contraste insuffisant (13), un chiffre inventé (15), un champ `_en` divergent (16), une page commerciale sans preuve (18), un lien Cal payant (19). Tant que l'étalonnage n'est pas joué, ces critères sont non prouvés.

| N° | Axe | Critère | Instrument | Mutation qui doit le faire rougir | Falsification |
| --- | --- | --- | --- | --- | --- |
| 1 | SEO | Requête cible unique, dans un title de 60 caractères au plus (« Une requête cible par page », `29-goal-excellence-pages.md:24`), le H1 et les 100 premiers mots | sur le site : `scripts/check-requete-page.mjs`, à écrire au lot L0 ; sur ce fichier : relecture de 1.3 et de 2.6 contre `keywords.json`, le registre et GSC | requête doublée, cible redirigée, collision ; requête retirée du H1 ; title de 61 caractères | `check-requete-page.mjs` : non jouée (n'existe pas encore) ; relecture, non prouvé (étalonnage L0). D'ici là, l'aide SU de l'annexe B lit le title et le H1 dans les sources (2.9), sans les 100 premiers mots |
| 2 | SEO | Description ≤ 160, canonical, sitemap | `check-head`, `check-seo`, `check-sitemap` | description de 161 caractères | jouée (table ci-dessous) : `node scripts/check-head.mjs` rend le code 0 sur 339 pages, puis le code 1 quand la description de `/ressources/guides/ia-image-entreprise` passe à 161 caractères (« 161 caractères (max 160) »), puis 0 une fois la page restaurée; `check-seo` et `check-sitemap` jouées aussi |
| 3 | SEO | JSON-LD valide, sans doublon | `check-jsonld`, compte de `"@type"` | second FAQPage | jouée (table ci-dessous) : `node scripts/check-jsonld.mjs` rend le code 0 sur 339 pages, puis le code 1 quand le bloc FAQPage de `/ressources/guides/ia-image-entreprise` est doublé (« 2 blocs FAQPage sur la page (1 attendu) »), puis 0 une fois la page restaurée |
| 4 | SEO | « Chaque recommandation Ahrefs et Semrush qui vise la page (pack Drive, `docs/seo/semrush/`) est appliquée, ou écartée avec sa raison sourcée » (`29-goal-excellence-pages.md:27`) | contrôle R (annexe B), registre 31- : chaque recommandation « à faire » (15) a sa ligne en 6.3 au libellé exact, chaque recommandation « à vérifier » (20) a la sienne en 6.4 avec un statut final sourcé, au statut « écartée » ou à des lots qui existent en 6.2, et une ligne « écartée » porte une raison avec une source (Qn présente dans 25-, Dn de R1, `fichier:ligne` ou `NN-:ligne`) ; la justesse de la raison se juge à la main (table des promesses) | recommandation retirée du rattachement ; libellé changé ; raison vidée sur une ligne écartée ; question inexistante en raison ; ligne « bloquée » ; lot inexistant ; recommandation « à vérifier » sans ligne, laissée « à vérifier », écartée sans source ou à un lot inexistant en 6.4 ; lot caché dans 6.2 (commentaire, bloc de code) ; balise HTML dans une cellule ; ligne de 31- ou de 25- cachée, statut de 31- dans une balise ; ligne de 31- que GFM met dans la table sans barre en tête ; nœud refusé dans une cellule lue (html, lien titré, `linkReference`, `image`, `imageReference`) ; définition de lien ou de note dans 6.3, 31- ou 25-, dont une question citée présente seulement dans une note non appelée de 25- ; « à faire » de 31- à espace insécable ou sans chasse ; état ou en-tête de 31- hors des ensembles relevés ; question citée cachée dans 25- par une balise ; analyseur GFM introuvable | jouées (F16, F88, F102, F103, F104, F105, F116 à F120, F125, F127 à F130, F133, F134, F136, F138, F140, F141, F143, F148, F150 à F152, F159, F160, F162 à F166, F172, F174, F183, F184, F186, F187, F189, F190, F192, F193, F205) ; témoins verts (T5, T6, T7, T9, T11, T13, T14) |
| 5 | SEO | 3 sources entrantes, sortants vers pilier et service | `check-entrants-contextuels`, `check-tunnels`, `check-silos` ; table 4.3 | page à 2 sources ; lien vers le service retiré | jouée sur `juger` et `check-tunnels` (table ci-dessous) ; `check-silos` lancé |
| 6 | GEO | Réponse directe de 40 à 60 mots | `check-page-rhythm` (`directAnswerWords`) pour les pages de la recette ; relecture ailleurs (piège de l'étalonnage) | réponse ramenée à 5 mots ; réponse directe absente | jouées sur `assessPage` (table ci-dessous) |
| 7 | GEO | Faits datés et sourcés, tableau quand on compare | relecture ; variante « sources » à créer (section 3.16, lot L9) | fait daté sans source | relecture, non prouvé (étalonnage L0) ; instrument outillé après L9 |
| 8 | GEO | Auteur, date, entité | HTML servi, JSON-LD (`check-jsonld`) | auteur retiré ; date retirée ; entité retirée | jouée (table ci-dessous) : code 1 quand `author`, `dateModified` ou `publisher` est retiré de l'Article, 0 une fois la page remise |
| 9 | GEO | FAQ de questions réelles | relevé GSC, aperçus IA, `geo-tracking.csv` | question inventée | relecture, non prouvé (étalonnage L0) |
| 10 | Design | GF-1 à 1440 et 390×844 | captures, styles calculés | élément à `opacity: 0`, débordement | jouée par la refonte visuelle (annexe C : mutation `gf1` et `debord` sur g1-make, exit 1, « débordement horizontal 560 px », `33-refonte-visuelle.md:1260`) |
| 11 | Design | CTA du hero au-dessus de la ligne de flottaison | `getBoundingClientRect` à 390×844 | hero allongé | jouée par la refonte visuelle (annexe C : critère `cta`, exit 1 sur la page de remerciement, « aucun CTA de tête », `33-refonte-visuelle.md:1267` ; critère `banniere`, exit 1 sur la page secteur, CTA sous le bandeau, bas 865 et haut 833, `33-refonte-visuelle.md:1268`) |
| 12 | Design | Sections du catalogue ou, dans le nouveau design, blocs de la VF posés par le générateur (6.1) ; rythme, illustration propre. Exemptions, réservées aux organisms qui portent un comportement : organism ContactConversion (calendrier de réservation `SITE.cal` de `/contact`), organism ContactForm (formulaire de `/contact`), organism ToolWidget (formulaire de calcul d'un outil), organism TaskPriorityGrid (formulaire de la grille des tâches, calculé dans le navigateur), organism CharterDocument (formulaire qui remplit la charte), organism ChecklistDocument (formulaire à cocher, gardé dans le navigateur). Tout autre organism des tables du chapitre 3 est sorti avec l'ancien design, le 25/12/2026 : Hero et BookSession de l'accueil (3.1), AuditHero de la page audit (3.3) | `check-page-rhythm`, `check-hero-illustrations`, `check:section-modules` | FAQ retirée ; dessin partagé par deux pages ; fichier d'un type de section retiré | jouée sur `assessPage`, `check-hero-illustrations` et `check:section-modules` (table ci-dessous) |
| 13 | Design | Contraste AA, cibles tactiles, clavier | skill `design:accessibility-review` ; `verifie.mjs` de 33- (critères `contraste`, `cibles` et `focus`) | texte à contraste insuffisant ; cible trop petite ; focus invisible ; ordre de tabulation rompu | contraste, cibles et focus au clavier joués par la refonte visuelle (annexe C : critère `contraste`, exit 1 sur la page secteur, « Formulation de la source », `33-refonte-visuelle.md:1271` ; critère `cibles`, exit 1 sur la page légale, « sans l'espacement de 2.5.8 », `33-refonte-visuelle.md:1274` ; critère `focus`, exit 1 sur la page outil, « 5 arrêt(s) de tabulation sans indicateur », `33-refonte-visuelle.md:1276`) ; ordre de tabulation (2.4.3) : non joué. Mutation : `tabindex="1"` posé sur un lien du pied de page, qui passe alors avant le menu. Moyen : `page.keyboard.press('Tab')` puis `page.screenshot` à chaque arrêt, sur chaque témoin, et relecture (« ordre de tabulation (2.4.3) », `33-refonte-visuelle.md:1288`), au lot L0 |
| 14 | Contenu | Directive 04, typographie | `check-ai-tells`, `check-no-emdash` | tic d'écriture ; tiret cadratin | `scanText` jouée ; `check-no-emdash` lancé, mutation non jouée |
| 15 | Contenu | Aucun fait inventé | relecture contre les sources | chiffre inventé | relecture, non prouvé (étalonnage L0) |
| 16 | Contenu | Champs `_en` cohérents | relecture | `_en` divergent | relecture, non prouvé (étalonnage L0) |
| 17 | Marketing | CTA principal accordé à l'étape | contrôle du CTA sur `dist/`, à écrire au lot L0 ; sur ce fichier : relecture de 1.3 contre 1.1 et 1.2 | CTA `AUDIT` sur une page de découverte ; étape hors des cinq | sur `dist/` : non jouée (n'existe pas encore) ; relecture, non prouvé (étalonnage L0) |
| 18 | Marketing | Preuve sur toute page commerciale | `src/content/cases/`, pages secteurs | page commerciale sans preuve | relecture, non prouvé (étalonnage L0) |
| 19 | Marketing | Objection, prix canoniques, aucun Cal payant | objection : bloc `faq-accordion` présent (`assessPage` sur les pages de la recette) et objection principale en premier (relecture, piège de l'étalonnage) ; prix : `check-pricing` ; Cal : recherche `cal.com` sur le build | objection absente (FAQ retirée) ; prix modifié ; lien payant | objection : jouée sur `assessPage` (« bloc « faq » absent ») ; `check-pricing` lancé, mutation non jouée ; Cal : non jouée |
| 20 | Marketing | Le formulaire ou le lead magnet aboutit | e2e sur le build servi, faux Resend ; en CI, formulaires et routes joués avec un faux Resend et un faux MailerLite, pannes comprises (`scripts/tests/lettre.test.mjs`, `scripts/tests/lead-tools.test.mjs`) | route d'API cassée | non jouée |
| 21 | Design | « La page atteint la cible de la fiche de son type » dans `33-refonte-visuelle.md` (`29-goal-excellence-pages.md:37`) | captures du build servi à 1440 et 390×844, fiche du type dans 33-, `verifie.mjs` de 33- ; juge de style | photo absente sous le CTA d'une page dont la fiche la demande | jouée par 33-, pas par ce document : « photo de Simon à 8821 px du CTA », exit 1 sur l'accueil (`33-refonte-visuelle.md:1284`) ; le reste de la fiche : relecture sur captures |
| 22 | SEO | « Aucune autre page du site ne reçoit d'impressions GSC sur la requête cible de la page » (`29-goal-excellence-pages.md:45`) | contrôle K (annexe B) : liste de 2.7 recalculée sur l'export de la semaine (W52) ; sur le site, après chaque fusion : script (3) de L0 sur l'export de la semaine | page cannibalisée retirée de 2.7 ; page non cannibalisée ajoutée ; autre page ajoutée à une ligne ; compte de l'en-tête ; ligne doublée et contradictoire ; en-tête à deux comptes ; ligne sans barre en tête, indentée, détachée ou sans backticks ; table cachée ou copie visible faussée ; ligne de 1.3 cachée, sans backticks ou balisée ; `</details>` collé au titre suivant ; page du registre cachée ; autre page dans une balise ; route en code à espaces ; nœud `delete` ou lien titré dans une cellule lue ; seconde table sous le titre ; route écrite deux fois en 1.3 ou dans 30- ; note dans 2.7 ; analyseur GFM introuvable | K jouée (F92, F106, F107, F108, F111, F112, F113, F121, F122, F124, F126, F131, F137, F144, F146, F147, F149, F153, F155, F161, F167, F168, F170, F175, F185, F188, F194) ; témoins verts (T1, T2, T8, T10, T12) ; script : non jouée (n'existe pas encore) |
| 23 | SEO | « Title et description écrits pour le clic » (`29-goal-excellence-pages.md:46`) | contrôle Z (annexe B) : tranches, médianes et liste nominative de 2.8 recalculées sur l'export de la semaine (W52 ; règle de repli tant que la médiane vaut 0) ; sur le site, après chaque fusion : script (3) de L0 ; registre | page désignée retirée de 2.8 ; page non désignée ajoutée ; impressions modifiées ; compte d'une tranche modifié ; lot hors P1 à P5 ; ligne doublée ; seconde phrase de tranche ; ligne sans barre en tête ; table cachée ou copie visible faussée ; ligne de 6.2 cachée ou sans barre en tête ; lot de 2.8 dans une balise ; cellule du registre balisée ; phrases de tranche dans un titre de lien ou une balise ; note de bas de page dans une cellule ; second titre 6.2 ; cellule du registre dans un lien titré ; seconde phrase de tranche à majuscule, à espace insécable ou à « à » décomposé ; phrases de tranche dans une note non appelée ; phrase de tranche hors des trois ; garde-fous hors promesse (chiffres de tranche sans le mot « tranche », chiffre près d'une médiane ou d'un seuil) ; paragraphe chiffré après une phrase de tranche sans point ; seconde phrase de tranche dans un titre, une liste, une citation, un bloc de code ou la cellule Moyen ; définition dans 30- ; analyseur GFM introuvable | Z jouée (F93, F96, F97, F109, F110, F114, F115, F123, F132, F135, F139, F142, F145, F154, F156, F157, F158, F169, F171, F173, F176, F177, F180 à F182, F191, F195 à F204, F206) ; témoins verts (T3, T4) ; script : non jouée (n'existe pas encore) |

**Mutations jouées sur les instruments du dépôt.** Toujours sur une copie du `dist/client` ou des sources, clonée dans un dossier temporaire avec le script et ses imports, jamais sur l'original (empreinte identique avant et après) ; fichier d'origine remis, l'instrument rend 0. Page mutée, sauf mention : `/ressources/guides/ia-image-entreprise`. Les sorties entières sont dans la version de ce fichier au commit `8cee4ca2`.

| Jouée le | Instrument | Mutation | Code et message |
| --- | --- | --- | --- |
| 11/12/2026 | `check-head` | description portée à 161 caractères | 1, « 161 caractères (max 160) » |
| 23/12/2026 | `check-seo` | la même description, puis le canonical retiré | 1, puis 1 |
| 23/12/2026 | `check-sitemap` | page retirée du sitemap | 1, « indexable mais absente du sitemap » |
| 11/12/2026 | `check-jsonld` | bloc FAQPage écrit deux fois ; `author` retiré | 1, « 2 blocs FAQPage sur la page (1 attendu) » ; 1, « propriété « author » manquante » |
| 23/12/2026 | `check-jsonld` | `dateModified` retiré ; `publisher` retiré | 1 et 1, la propriété nommée |
| 23/12/2026 | `check-tunnels` | les quatre liens de `/ressources/guides/installer-n8n` vers sa page de service changés | 1, « manque page de service » |
| 12/12/2026 | `check-hero-illustrations` | hero de `blog/claude-pro-vs-team` remplacé par celui de `blog/agent-ia-gratuit` | 1, « 1 dessins partagés » |
| 23/12/2026 | `check:section-modules` | `schema.ts` de `direct-answer` retiré | 1, « fichier requis manquant » |
| 11/12/2026 | `juger` (`check-entrants-contextuels`) | page à deux sources, puis à trois | un échec, puis aucun |
| 11/12/2026 | `assessPage` (`check-page-rhythm`) | FAQ retirée ; réponse de 5 mots ; réponse retirée | « bloc « faq » absent » ; « réponse directe de 5 mots (attendu 40 à 60) » ; « bloc « reponse-directe » absent » |
| 11/12/2026 | `scanText` (`check-ai-tells`) | « En résumé, ce guide est un véritable levier. » | un tic relevé, aucun sur la phrase neutre |

`check-silos`, `check-pricing`, `check-no-emdash` et `check-ai-tells` rendent 0 sur le dépôt ; leur mutation n'est pas jouée, sauf celle de `scanText`.

## 6. Ce qui est fait, ce qui reste

### 6.0 Plan de pages du 25/12/2026

Demande de Simon, le 25/12/2026 : « consolider la strat seo », avec « fusion suppression ajout réecriture ». Elle est appliquée le même jour, en deux lots.

**Constat de départ.** Le Domain Rating est de 9. Sur 367 pages indexables, 83 n'avaient jamais été lues par Google et 159 n'avaient eu aucune impression en 28 jours (relevé W52). Quatre pages vendaient un logiciel sur mesure, quatre disaient « réunir ses données », cinq vendaient le même abonnement de prospection. Un site de Domain Rating 12 est pourtant premier sur « agence automatisation ia » : le nôtre peut entrer là.

**Fait le 25/12/2026**

| Quoi | Combien |
| --- | --- |
| Pages fondues dans une autre, avec redirection 301 | 104 : 77 au premier lot (PR #400, en ligne à 20 h 17), 27 au second, le même soir |
| Pages réécrites | 75 : 56 au premier lot, 19 au second |
| Pages complétées par le texte des pages fondues | 24 |
| Pages retouchées (liens, prix, description) | 124 |
| Title ou H1 neufs, hors pages gelées, au premier lot | 72 pages |
| Requêtes rangées dans `docs/seo/keywords.json` (L1) | 849, chacune à sa page ; la requête principale de chaque page en priorité 1 |
| Liens dans les textes (L8) | 239 pages sur 241 à leur cible (4.2) |
| Page ouverte à Google | `/secteurs/agence`, le partenariat en marque blanche |

L'index passe de 367 à 264 pages. `src/data/depublished.ts` dit où va chaque page fondue ; le registre `30-` garde leur ligne. Les pages fondues portaient 2,6 % des impressions du site et aucun clic (GSC, 23/11 au 20/12/2026).

**Reste à faire**

1. **Faire lire les pages par Google** : 54 des 264 pages indexables étaient hors de son index au 23/12, et aucun relevé ne dit encore qu'il a lu un texte du 25/12. Dix demandes par jour, dans l'ordre de `26-indexation-a-demander.md` (L12, section 7).
2. **Deux articles à fondre** : `/blog/ia-agence-communication` dans `/secteurs/agence`, `/blog/ia-cabinet-conseil` dans `/secteurs/conseil`, quand Google aura lu ces deux secteurs (2.3).
3. **Quatre pages à décider** : deux à Bordeaux, une pour les restaurants, une sur le no-code (1.4, section 7).
4. **Les instruments qui manquent** (L0) : aucun script ne vérifie encore la requête, le bouton et la cannibalisation page par page.
5. **Au fil des reprises** : les mots absents du texte (2.2), du title ou du H1 (2.9), les questions sans réponse (8.5). C'est le travail quotidien de la routine (chapitre 8).

**Attend le relevé du 22/01/2027**

- Le title, la description et le H1 des 26 pages gelées. Elles font tous les clics du site (64 en 28 jours au relevé W52). Leur dessin et leur texte viennent de changer : un title changé en même temps empêcherait de dire ce qui a fait monter ou baisser une page. Neuf titles et quatre descriptions sont prêts en 6.5, sur dix pages.
- Le jugement du nouveau design, sur les pages dont le texte n'a pas bougé.
- Le jugement des pages réécrites que Google aura lues. Les autres attendent 28 jours après leur lecture (6.1).

**Règle de fusion**, pour la suite. Deux pages qui répondent à la même personne pour la même question n'en font qu'une. Reste celle que Google montre ou lit déjà. Elle reprend le meilleur texte de l'autre avant que la redirection soit posée ; les requêtes, les liens internes et les anciennes redirections la suivent. Si Google a indexé la page qui part, on attend qu'il ait lu celle qui reste. Les deux pages sur le référencement (A-D14) ne fusionnent pas.

**Ce que le site avait avant.** Les dernières versions des pages fondues restent dans l'historique du dépôt (commit `4322713c`), leur JSON dans `src/content`.

### 6.1 Principes

**Un lot.** Une branche et une PR, sauf la routine quotidienne, qui pousse sur `main` après ses contrôles (`docs/seo/ROUTINE.md`, 8). Trois workers au plus, un build à la fois. Il finit par le juge sur le build servi, puis par le contrôle de waimia.com (marqueur du commit, parcours touché), la production lue dans Chrome par `fetch` avec `cache: 'no-store'` (« Production lue dans Chrome », `29-goal-excellence-pages.md:88`). Son résultat est « consigné dans `docs/state/30-registre-excellence.md` et dans le registre R3 » (`29-goal-excellence-pages.md:11`).

**Preuve commune.** Build de production local comparé avant et après, adresse par adresse (title, description, canonical, robots, H1, données structurées, ancres, liens), puis chaque page regardée à 1440 et à 390.

**Juger une page.** Contre elle-même : le relevé d'avant, puis 28 jours après la lecture de la nouvelle version par Google (`lastCrawlTime` de `docs/seo/data/<semaine>/gsc-index.json`). Pas encore lue : « version non lue », aucun retour arrière ne se décide. Base des pages du 25/12/2026 : le relevé W52. Si sa meilleure requête recule de plus de trois places, son ancien texte revient, title et H1 compris. Une page protégée ne change pas le même jour de dessin, de texte et de title.

**Modèles.** Chaque modèle de page se conçoit en artefact jusqu'à sa version finale, dite VF, tenue à jour en `35-modeles-prototypes.md` §7. L'arrêt est celui de `29-` §17 : plus aucun défaut grave, et deux versions de suite sans gain chez un juge. Un lot nomme le modèle, jamais sa version. Les améliorations reprennent le 31/12/2026 (Simon, 24/12/2026).

**Coordination avec les révisions planifiées de la routine** (`docs/seo/calendrier-editorial.json`, au 25/12/2026) : six révisions planifiées. La routine écrit la première, parce que son entrée est datée et mesurée ; un lot qui veut la même page attend que l'entrée soit publiée, puis part du texte de `origin/main`.

| Révision planifiée | Page | Semaine | Lot |
| --- | --- | --- | --- |
| `idee-cnil-decisions-automatisees-pme` | `/conformite-ia` | 2026-W53 | P1 |
| `w52-correction-guide-claude-pme` | `/ressources/guides/claude-pme` (gelée) | 2026-W53 | P3 |
| `w53-revision-claude-gratuit-sonnet-5-6` | `/ressources/guides/claude-gratuit` | 2026-W53 | P3 |
| `idee-zapier-erreurs-etapes-ia` | `/blog/workflow-erreur-n8n-ia` | 2027-W01 | P4 |
| `w51-revision-business-hub-ouverture` | `/blog/fiche-entreprise-chatgpt-business-hub` | 2027-W01 | P4 |
| `w02-revision-comparatif-vibe-offre-max` | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | 2027-W02 | P3 |

**Un lot P porte**, pour chacune de ses pages : les mots absents du texte (2.2), du title et du H1 (2.9) ; les traitements de 2.7 et de 2.8 ; les lignes de 6.3 et de 6.4 qui le nomment ; les questions de 8.5 ; l'outil à côté de chaque chiffre et la mention des heures gagnées (3.7). Sa fiche en 6.2 ne les recopie pas.

**Recette de page** : « applique cette recette entière » (`29-goal-excellence-pages.md:157`). Remis au juge avec la page : la requête, son type et les pages du top 10 lues ; les sections retenues et leur raison ; les synonymes, entités et questions posés là où ils répondent à quelqu'un ; les questions GEO ajoutées à `docs/seo/geo-tracking.csv`, avec le paragraphe qui répond seul à chacune ; des ancres variées ; le relevé d'avant, requête par requête. Pas de seuil de densité : aucune phrase ne sonne fabriquée (« sans bourrage », `29-goal-excellence-pages.md:170`).

**Ce document suit le site.** Un changement de pages, de requêtes ou de redirections change dans la même PR `keywords.json`, le registre `30-` et ce document. L'annexe B relit le tout : code 0 avant la fusion, falsifications comprises.

### 6.2 Lots

Ce qui reste dans chaque lot au soir du 25/12/2026. Les modèles de page (L2 à L7e) sont tous en ligne ; leur ligne dit l'écart entre l'ordre du chapitre 3 et la page servie. Les lots P reprennent les pages, une à une.

| Lot | Dépend de | Reste à faire | Pages | Fichiers | Critères visés | Preuve de sortie |
| --- | --- | --- | --- | --- | --- | --- |
| L0 | - | Les instruments. (1) `scripts/check-requete-page.mjs` : page par page sur `dist/client`, title de 60 caractères au plus, requête principale de `keywords.json` dans le title, le H1 et les 100 premiers mots. (2) Contrôle du bouton de clôture d'après 1.3. (3) `scripts/gsc-cannibalisation-ctr.mjs` : rend 2.7 et 2.8 depuis l'export de la semaine. (4) Relevé du dimanche : pages hors index, sans date de lecture, title changé depuis la lecture ; liste de `26-` refaite. (5) Notes de `LANDING_SLOTS` accordées aux décisions du chapitre 3 (3.9). (6) `market-cases` admis au bloc `preuve-1` de `service-g1`. (7) Falsifications de la section 5 non jouées, et étalonnage du juge sur une page piégée | aucune page publiée | `scripts/`, `src/data/page-recipes.json`, `src/lib/templates/landing.ts` | 1, 2, 3, 7 à 11, 13 à 20, 22, 23 | chaque instrument rougit sur sa mutation ; le juge relève les neuf pièges |
| L1 | L0 | Fait le 25/12/2026 : chaque requête à sa page dans `keywords.json`, requête principale en priorité 1, 50 requêtes ajoutées. `docs/state/25-keywords-en-attente.json` ne garde que les pages à décider et les requêtes sans page. Les requêtes chatbot et ChatGPT ont été relues dans ce passage (6.3). La carte thématique du 6/12 n'est plus tenue à jour : `keywords.json` suffit | aucune | `docs/seo/keywords.json` | 1, 4 | `node scripts/seo-routine/check-config.mjs` et annexe B en code 0 |
| L2 | L0 | Service et formation : la recette `service-g1` ne garde que six pages, et la CI les bloque (`node scripts/check-page-rhythm.mjs`) ; étendre la mesure à toutes les pages de service et de formation, dans les ordres de 3.2 | services et formations | `src/data/page-recipes.json`, `scripts/check-page-rhythm.mjs` | 1 à 9, 14 à 20 | `check-page-rhythm` en code 0 sur chaque page passée en `pages`, en code 1 sur une copie portée à 1 801 mots |
| L3 | L0 | Billet et actualité : la clôture propose d'abord l'appel de 15 minutes partout, et la ressource en second bouton ; 1.1 veut la ressource. Les trois actualités Claude ferment sur `OFFRE_D30`, vers `/services/licences-claude-team-enterprise` (3.12) | billets, actualités | `packages/papier/suites.mjs`, `src/lib/cta-intent.ts` | 6, 7, 17 | clôture servie égale à 1.3 sur chaque billet |
| L4 | L0 | Guide et comparatif : ils ferment sur l'audit, quand 1.1 leur donne la ressource ; la bande de ressource prend celle du silo, pas le champ `lead_magnet` de la page (`injectTunnel`) ; le lien vers le service vient en fin de réponse directe (chapitre 3). Dans le guide de définition, une section courte sur l'agent IA gratuit, qui lie `/blog/agent-ia-gratuit` | guides, comparatifs | `packages/papier/bin/convertisseur.mjs`, `src/lib/internal-mesh.ts` | 5, 6, 7, 17 | ressource servie égale à celle de 1.3 ; premier lien vers une page qui vend avant le tiers du corps |
| L5 | L0 | Secteur : huit pages gardent l'ancien modèle, à ramener aux onze sections de 3.5 (réponse, tableau des tâches, logiciels et site du métier, une seule clôture) : conseil, ESN, formation, juridique, profession libérale, recrutement, services B2B, éditeur de logiciel. Les six autres métiers et le partenariat sont refaits (exceptions de 3.5) | secteurs | `src/lib/templates/sector.ts`, JSON des secteurs | 1, 5, 6, 17, 18 | sections servies comptées, page par page |
| L6 | L0 | Cas client : vérifier la réponse directe et le service utilisé sur les dix pages ; la section du résultat suit les données de la page (exceptions de 3.7) | cas clients | `src/lib/templates/case-study.ts`, JSON des cas | 6, 17, 18 | juge, page par page |
| L7a | L0 | Outil et diagnostic : aucune page ne lie `/bienvenue/livre-blanc` ; un lien dans la confirmation d'envoi (8.4). Relance à J+3 : la prouver sur un build local avec un secret d'essai ; en production, `RELANCE_SECRET` attend la relecture du texte par Simon (section 7). Ordre propre de `/ressources/outils/calendrier-sorties-claude` et de `/ressources/outils/prix-llm-pme` (exceptions de 3.13), qui ne présentent pas leur ressource. Le formulaire commun poste vers `/api/lead-magnet` | outils, diagnostic | `packages/papier/formulaires.mjs`, `src/scripts/papier-formulaires.ts` | 17, 20 | `lead_magnet_requested` émis, puis `/bienvenue/livre-blanc` ouvert par le lien de la confirmation |
| L7b | L0 | Landing pages : la case de la lettre manque au formulaire ; `/lp` mène à l'audit, son étape demande `CONTACT` (exceptions de 3.9) ; retirer le `guarantee-block` de trois JSON, que 3.9 interdit | `/lp/hub`, `/lp/site-web-intelligent`, `/lp/systeme-acquisition`, `/lp/systeme-ia-marketing` | `src/content/lp/`, `packages/papier/formulaires.mjs` | 17, 20 | `node --test scripts/tests/lettre.test.mjs` en code 0 ; aucun délai par palier ni garantie sur le HTML servi |
| L7c | L0 | Tarifs, contact, audit (exceptions de 3.3 et de 3.4) : le formulaire de `/contact` garde un message facultatif et n'a plus la case de la lettre ; D31 veut deux champs, et la case, décochée. Le paiement en deux moitiés et les prix publiés restent | `/contact`, `/tarifs`, `/tarifs/marketing-digital`, `/audit-ia-pme`, `/conformite-ia` | `packages/papier/textes/contact.mjs`, `src/data/pages/tarifs-marketing-digital.json` | 6, 17, 19, 20 | envoi à deux champs jusqu'à `/bienvenue/contact` ; aucun « devis » promis par `/tarifs/marketing-digital`, sauf pour l'application mobile |
| L7d | L0 | Implantation : la tâche type en tableau manque (3.6) ; « à distance » dans la réponse directe des trois villes de D29. Cas d'usage et démonstration : suivre 3.8 | implantations, cas d'usage | JSON des pages | 1, 6, 17, 18 | juge, page par page |
| L7e | L0 | Hubs, agence, auteur, remerciement, légales : suivre 3.14 et 3.15 ; le relais par un partenaire quand Simon est absent reste écrit sur `/agence` et `/equipe/simon-beros` (« Des partenaires prennent le relais », `29-goal-excellence-pages.md:351`) | hubs, pages de confiance | `packages/papier/textes/` | 8, 17 | juge, page par page |
| L8 | L0 | Maillage, posé le 25/12/2026 (4.2). Restent `/agence` et `/formations/ia-hotellerie-restauration`, sous leur cible ; les pages de 4.3 ; et 76 pages qui portent deux blocs de liens en fin de page, « Pour aller plus loin » et « Sur le même sujet » : n'en garder qu'un | pages de 4.2 et de 4.3 | JSON des pages sources, `scripts/data/entrants-contextuels-reference.json` | 5 | `check-entrants-contextuels` en code 0 ; liens recomptés sur le build servi |
| L9 | L0 | Blocs de 3.16 à vérifier contre leur fiche, sur la VF des modèles (le bloc attend l'arrêt de `29-` §17) : en bref, sources datées, preuve locale, réglementation du métier, coût interactif, aperçu du PDF. Le sommaire est servi | aucune page servie | `packages/papier/` | 7, 12 | bloc conforme sur une page d'essai du build local |
| L10 | L0 | Performance (« performance », `29-goal-excellence-pages.md:78`) : Lighthouse mobile et LCP sur le build servi, un témoin par type | un témoin par type | `packages/papier/` | 10, 11, 12 | mesure avant et après, sans régression visuelle |
| L11 | L0 | Débordement horizontal sur tout le build, aux deux tailles (« Débordement horizontal sur tout le build, aux deux tailles », `29-goal-excellence-pages.md:97`) | toutes | `packages/papier/` | 10 | 0 page en débordement à 1440 et à 390, liste rejouable |
| L12 | L0 | Lecture par Google. Simon demande dix adresses par jour dans Search Console, dans l'ordre de `docs/state/26-indexation-a-demander.md`. C'est le seul levier dont un essai montre l'effet : de 60 pages dans le même état au 18/10, 6 des 8 demandées étaient indexées une semaine après, et aucune des 52 autres (`docs/seo/data/2026-W42/gsc-index.json` et `2026-W43`). `/ressources/guides/claude-gratuit` est du premier jour. Toute page réécrite entre dans la liste le jour de sa mise en ligne. Quatre semaines après sa demande, une page toujours hors index se teste en direct, puis suit la règle de la routine (« enrichir, mailler, fusionner ou rediriger », `docs/seo/ROUTINE.md`) | 264 pages indexables | `docs/state/26-indexation-a-demander.md` | 2 | chaque page demandée a une date de lecture postérieure à sa demande |
| L13 | L0 | Ce qui manque au site, hors notoriété (« Ce qui manque au site », `29-goal-excellence-pages.md:78`) : accessibilité, relevés du pack et des audits ; chaque manque devient une ligne du registre. Les versions EN sont écartées (« Site monolingue français », `29-goal-excellence-pages.md:83`). Classement d'agences où Waimia figure (D23 de R1) : tenu par `/ressources/guides/choisir-agence-ia-pme`, sans note ni rang ; L13 ne crée pas de page. Option à évaluer dans ce lot, pas une décision de Simon : des mini-outils générateurs (« 1 génération par mois gratuite par utilisateur », `25-reponses-simon-2026-12-07.md:49`) ; le palier de 19 à 49 € est une proposition de Claude (« la fourchette de 19 à 49 € est une proposition de Claude, à fixer après mesure du coût réel », `25-reponses-simon-2026-12-07.md:49`), et toute mise en service attend l'accord de Simon, demandé avec le coût mesuré | toutes | `docs/state/30-registre-excellence.md` | 13, 17 | une ligne du registre par manque, avec sa source |
| L14 | L0 | Menu à cinq portes, en ligne depuis le 25/12/2026 : 27 liens en tête, 17 au pied, contre 249 avant. Reste le relevé du 22/01/2027 : positions de GSC, visites d'Umami filtrées sur la France. Si une requête du top 10 baisse, un menu allégé à 105 liens. Le rapport texte/HTML des pages se mesure en L16 | en-tête et pied de toutes les pages | le menu et le pied, dans `packages/papier` | 5, 10 | liens de gabarit comptés sur le build servi (45 au plus), sans redirection ; menu au clavier et à 390×844 |
| L15 | L0 | `/modeles-ia`, en ligne depuis le 25/12/2026 (`29-goal-excellence-pages.md` §14) : reste le juge, et le relevé sur « modèles ia », sans volume mesuré | `/modeles-ia` | `packages/papier/textes/modeles-ia.mjs` | 1, 5, 6, 17 | relevé GSC 28 jours après sa lecture |
| L16 | L0 | (1) Moniteur de `/api/healthcheck` : un workflow planifié lit la route en production chaque jour, sur le modèle de `.github/workflows/robots-watch.yml`, et échoue sur une erreur 5xx ou un corps sans `ok: true`. (2) Mesure du gabarit : un script compte, page par page, les liens de l'en-tête, du corps et du pied, et le rapport texte/HTML | aucune page publiée | `.github/workflows/healthcheck-watch.yml`, `scripts/mesure-gabarit.mjs` | 5 | le contrôle sort en code 1 sur une réponse 503 ; une ligne par page |
| L17 | L0 | Prix, paiement et hébergement décidés le 24/12/2026 (3.4), en ligne. L'estimateur en heures n'est plus servi. Reste une règle pour les textes à venir : les fichiers qui lisent `prix.horaire` ne proposent l'heure que pour les évolutions, après la livraison, et rien ne se met au nom du client d'office, sauf le nom de domaine (CGV, article 16) | aucune | `src/data/pricing.ts` | 15, 19 | `check-pricing` en code 0 |
| L18 | L0 | Cible TPE et PME (Simon, 24/12/2026). Restent deux passages où « ETI » décrit un client possible, `/implantations/paris` et `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia`, et deux restes que rien ne sert, dans `src/pages/equipe/_index.astro` et `src/data/sitemap.ts`. Ailleurs, le mot cite une loi, une aide publique ou un autre prestataire, et il reste | `/implantations/paris`, `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | JSON des deux pages | 15, 18 | chaque « ETI » gardé a la phrase qui le justifie |
| L19 | L0 | Fusions, faites le 25/12/2026 (6.0). Restent deux articles (2.3), dont la redirection attend la lecture des deux secteurs par Google, et les suivantes, selon la règle de 6.0. Pour chacune : le meilleur texte d'abord, puis la 301, les liens internes, les anciennes redirections et les requêtes, le même jour | `/blog/ia-agence-communication`, `/blog/ia-cabinet-conseil` | `src/data/depublished.ts`, `docs/seo/keywords.json`, `src/lib/internal-mesh.ts`, `docs/state/30-registre-excellence.md`, ce document | 4, 5 | la page partie répond en 301 vers sa page finale, sans chaîne ; aucun lien servi vers elle |
| P1 | L0, L2, L7b, L7c | règle « Un lot P porte » (6.1) ; pages qui convertissent : accueil, services et leur catalogue `/services`, formations et leur hub `/formations`, tarifs, landings, contact, page audit et `/conformite-ia`. D'abord les services dont la requête manque au texte (2.2), « consultant » et « freelance » en tête. Sur `/services/ia-marketing`, « marketing digital sans IA » (Q22) y reste ; `/formations/ia-entreprise` n'écrit pas « certifiante » | table 1.3, étapes considération et décision | JSON des pages, `packages/papier/textes/` | 1 à 20 | juge 10/10 page par page |
| P2 | L0, L5, L6, L7d | règle « Un lot P porte » (6.1) ; secteurs (exceptions de 3.5), implantations, cas clients (exceptions de 3.7), cas d'usage. Études du marché local de Toulouse, Lyon et Paris en ligne (Q33). Aucun travail sur Lyon, Paris, Marseille, Lille, Nantes, Strasbourg et Dijon avant le relevé du 15/04/2027. Un secteur sans impression 28 jours après sa lecture passe en noindex. Source : décision 5 du 14/10, `docs/seo/journal.md:3675` | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page |
| P3 | L0, L4, L7a | règle « Un lot P porte » (6.1) ; guides, comparatifs, outils (exceptions de 3.13), diagnostic, pages bespoke. Un outil daté se relit à la source avant toute reprise | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page |
| P4 | L0, L3 | règle « Un lot P porte » (6.1) ; billets et actualités. Réponse courte en tête de section et FAQ sur les cinq pages que l'audit du 30/11/2026 disait à optimiser pour les IA (6.4) : `/blog/acces-agent-ia-identifiants-pme`, `/blog/claude-max-pme`, `/blog/fiche-entreprise-chatgpt-business-hub`, `/blog/risques-claude-pme` et `/blog/ai-act-pme-utilisatrice-ia` | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page ; relevé GSC à 28 jours |
| P5 | L0, L7e | règle « Un lot P porte » (6.1) ; hubs, sauf `/services` et `/formations` ; pages de confiance, remerciement, plan du site, page 404, légales : retirer le bouton d'audit de `/cgv`, `/mentions-legales` et `/politique-confidentialite` (3.15). Le titre de Simon est « ingénieur en systèmes IA » partout | table 1.3 | `packages/papier/textes/`, `src/content/legal/` | 8, 10, 13, 14 | juge sur les critères applicables |

### 6.3 Rattachement des 15 recommandations « à faire »

Première colonne : libellé exact de `31-recos-ahrefs-semrush.md` (contrôle R). « Faite » : la page servie porte l'extrait cité.

| Recommandation (31-) | Lot | Page | Action |
| --- | --- | --- | --- |
| A01 / A08 K.3.2 « agent ia gratuit » | faite | `/blog/agent-ia-gratuit`, `/ressources/guides/agent-ia-definition` | requête au billet ; le guide de définition y renvoie : « Un agent IA gratuit suffit pour comprendre » |
| A01 « chatbot interne entreprise » | faite | `/services/base-de-connaissance-ia` | title et H1 servis : « Chatbot interne d'entreprise » |
| A03 « n8n templates » | faite | `/ressources/templates-n8n` | title et H1 servis : « Templates n8n » |
| A01 « hostinger n8n » (K.3.2) | P3 | `/ressources/guides/n8n-auto-heberge-rgpd` | section hébergeurs, Hostinger nommé (2.2) |
| I.1 « claude teams plan » (position 38) | faite | `/blog/claude-pro-vs-team` | title servi : « Claude Pro vs Team : différences, prix, quel plan choisir » |
| I.5 / S30 title et H1 « Claude gratuit en français » | faite | `/ressources/guides/claude-gratuit` | section servie : « Claude gratuit est-il disponible en France et en français » |
| I.5 / S30 page prix « pricing claude » | P3 | `/ressources/guides/claude-fonctionnalites-pme` | page gelée : title proposé en 6.5, qui s'ouvre sur « Claude prix » |
| I.6 S33 suivi mensuel visibilité IA Semrush | écartée | Semrush | Semrush non fourni (Q38, `25-reponses-simon-2026-12-07.md:44`) : le relevé GEO reste sur le panel `geo-tracking.csv` |
| K.0 point 7 / K.5.4 Backlink Audit | écartée | `docs/seo/disavow-waimia.txt` | backlinks hors périmètre (« Hors périmètre », `29-goal-excellence-pages.md:16`) ; S57 : fichier préparé, jamais envoyé (« jamais envoyé sans un des trois signaux », `26-reponses-simon-2026-12-10.md:18`) |
| K.2.3 « anthropic academy » (2 400, KD 26) | faite | `/formations/claude` | texte servi : « Anthropic Academy selon les pages, est une bonne école » |
| K.2.3 « consultant seo geo paris » (1 900, KD 24) | P1 | `/services/referencement-ia` | H2 « Consultant GEO ou agence », fondé sur « consultant geo » (480) ; la requête du pack n'est pas suivie : Ahrefs ne lui donne que 10 recherches |
| K.9 S64 suivi de positions Semrush vivant | écartée | Semrush, GSC | Semrush non fourni (Q38) : GSC reste la source unique des positions |
| K.10 exports Ahrefs manquants (Clusters, Traffic share, Search suggestions, Related terms, Overview) | L1 | `docs/seo/keywords.json` | exports lus dans le dossier de Simon, hors du dépôt, qui est public ; volumes repris dans `keywords.json`, une difficulté par requête mesurée |
| P05 M9 | L1 | `docs/seo/keywords.json` | requêtes chatbot et ChatGPT relues sur les exports, chacune à sa page |
| P05 J6 | faite | `/ressources/comparatifs/*` | avis d'outils rédigés depuis la doc officielle, en ligne (PR #339) ; Simon les relit ensuite (Q35, `25-reponses-simon-2026-12-07.md:41`) |

### 6.4 Statut final des 20 recommandations « à vérifier »

Elles sont vingt (« à vérifier », `31-recos-ahrefs-semrush.md:20`). Chacune a son statut final (critère 4) : faite avec sa preuve servie, à faire avec son lot, ou écartée avec sa source.

| Recommandation (31-) | Statut | Lot | Action, preuve ou raison |
| --- | --- | --- | --- |
| P05 « formation ia dirigeant » | faite | - | `/formations/ia-entreprise` : « Une formation IA pour un dirigeant sert à décider » |
| A01 « meilleure agence ia » | à faire | P3 | « meilleure agence ia » à écrire sur `/ressources/guides/choisir-agence-ia-pme` (2.9) |
| A01 « automatisation des processus rh » | faite | - | title et H1 de `/cas-usages/rh` : « Automatisation des processus RH » |
| A01 / P05 « agent ia comptable » | faite | - | la requête est à `/secteurs/comptabilite` dans `keywords.json`, qui l'écrit : « agent IA comptable » |
| I.1 « agence n8n » | faite | - | title et H1 de `/services/automatisation-n8n` : « Agence d'automatisation n8n pour PME » |
| I.2 « agence intelligence artificielle » (1 000, KD 52) | faite | - | texte de `/` : « agence d'intelligence artificielle à Bordeaux » |
| I.2 « agence chatbot » (260, KD 8) | faite | - | texte de `/services/agent-support-client` : « C'est ce que fait une agence de chatbot » |
| I.5 / S30 faire indexer claude-gratuit | à faire | L12 | `/ressources/guides/claude-gratuit` passe le premier jour des demandes ; hors index au 23/12, sans date de lecture |
| K.2.2 grappe Make, Zapier, no-code | faite | - | H1 de `/services/automatisation-make` : « Agence d'automatisation Make pour PME » |
| K.2.3 « formation ia entreprise » (1 000) | faite | - | title et H1 de `/formations/ia-entreprise` : « Formation IA en entreprise » |
| K.2.3 Content Gap Ahrefs (claude prix 1 800, prix claude 1 100, claude tarif 900, claude team 500, claude max 600) | à faire | P3 | `/ressources/guides/claude-fonctionnalites-pme` : le title attend le 22/01/2027 (6.5) ; « claude tarif » en H2 ou en question |
| K.3.1 n8n : « cloud privé », « Make ou Zapier », « données sensibles » (OPSC) | à faire | P1 | « cloud privé » et « données sensibles » manquent au texte de `/services/automatisation-n8n` |
| K.3.1 FAQ par grappe (ia entreprise, chatbot, chatgpt entreprise) | à faire | P3 | questions de longue traîne en H2 ou en FAQ des guides piliers (recette de page, 6.1) |
| K.3.2 « formation n8n » (800, KD 2) et « formation agent ia » (400, KD 2) | faite | - | `/formations/n8n` : « Formation n8n » ; `/formations/agents-ia` : « Formation agents IA » |
| K.3.2 « meilleure agence ia » (400, KD 0) | à faire | P3 | même action que la ligne A01 « meilleure agence ia » |
| K.10 Semrush SEO Writing Assistant | écartée | - | Semrush non fourni (Q38) : l'outil n'est pas accessible |
| P04 §4.4 31 erreurs 5xx (Ahrefs) | à faire | L16 | moniteur quotidien de `/api/healthcheck` |
| P04 §26.3 5 articles « contenu à optimiser » pour les IA (AI Search, Semrush) | à faire | P4 | réponse courte en tête de section et FAQ sur les cinq pages nommées en P4 (6.2) |
| P04 §26.3 132 pages « rapport texte/HTML faible » et 298 liens par page (Semrush) | à faire | L14, L16 | menu à 45 liens de gabarit en ligne (L14) ; rapport texte/HTML et liens par page à mesurer (L16) |
| P05 D17 application mobile | faite | - | `/services/application-mobile` : « Développement d'application mobile » |

### 6.5 Ordre du travail

| Quand | Quoi |
| --- | --- |
| dès le 26/12/2026 | Simon demande la lecture de dix adresses par jour (`26-`). La routine complète une page par jour (chapitre 8) et ne touche ni au title, ni à la description, ni au H1 des pages gelées. |
| semaine du 28/12 | Instruments (L0). Les deux articles en attente se fondent dès que Google a lu les deux secteurs (2.3). |
| à partir du 31/12 | Améliorations du dessin, modèle par modèle (6.1). |
| 22/01/2027 | Relevé. Lire d'abord les pages non touchées (le dessin seul), puis les pages réécrites que Google a lues. Remettre l'ancien texte d'une page qui a perdu plus de trois places. Poser ensuite les titres ci-dessous. |
| février et mars | Les reprises : une page qui vend d'abord, avec ses mots absents (2.2, 2.9) et ses questions (8.5). Deux pages à Bordeaux et une page restaurant, si Simon les décide (1.4). |
| 15/04/2027 | Relevé des sept villes sans adresse ni client, et des pages que Google n'a toujours pas lues : garder, fondre ou retirer. |

**Ce qui décide le rang** d'une page à reprendre : la requête amène un acheteur ; un site de faible autorité est déjà en première page, ou la difficulté est de 20 au plus ; la page a une preuve. Le volume vient après.

**Titres prêts pour le 22/01/2027 (10 pages).** Les autres pages gelées gardent les leurs. Pour chacune : relire la page de résultats de Google, relever ses positions requête par requête, poser le title et la description le même jour, sans toucher au texte. Colonne « Aujourd'hui » : le title servi ; il doit le rester jusque-là.

| Page gelée | Requête principale | Aujourd'hui | Title proposé | Description proposée |
| --- | --- | --- | --- | --- |
| `/` | « agence ia » | Waimia, Agence IA pour PME : automatisation et agents | Agence IA pour PME : automatisation, agents, logiciels | - |
| `/services/integration-claude` | « claude entreprise » | Intégration Claude en entreprise : agence Claude pour PME | - | Claude en entreprise : choix de l'offre (Team, Enterprise), intégration connectée à vos outils, règles d'usage, référent formé. Dès 2 000 € HT, sur devis. |
| `/implantations/bordeaux` | « agence ia bordeaux » | Agence IA à Bordeaux : automatisation et audit gratuit | Agence IA à Bordeaux : automatisation, agents, audit | - |
| `/secteurs/industrie-logistique` | « ia industrie » | IA et automatisation : industrie et logistique en PME | IA industrie et logistique : devis, stocks, expéditions | - |
| `/ressources/guides/claude-in-chrome-entreprise` | « claude extension chrome » | Extension Claude in Chrome : installer, dépanner, encadrer | Extension Claude pour Chrome : installer et utiliser | Extension Claude pour Chrome : offre nécessaire, installation en cinq étapes, premiers usages, et les sites où il vaut mieux ne pas l'ouvrir en entreprise. |
| `/ressources/guides/claude-fonctionnalites-pme` | « claude prix » | Prix de Claude 2026 : abonnement Pro, Max, Team, Enterprise | Claude prix 2026 : Pro, Max, Ultra, Team, Enterprise | Prix de Claude en 2026 : gratuit, Pro, Max, Ultra, Team, Enterprise et API, en euros. Ce que paie une équipe de cinq ou dix, et l'offre qui suffit. |
| `/ressources/guides/claude-skills` | « claude skills » | Claude Skills (compétences) : créer, partager, déployer | Claude Skills : créer un skill pour son équipe, exemples | Claude Skills : ce qu'est un skill, comment en écrire un sans coder, le partager à l'équipe, et trois exemples de PME à recopier. |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | « quelle ia choisir en 2026 » | Quelle IA pour une PME ? ChatGPT, Claude, Gemini, Perplexity | Quelle IA choisir en 2026 ? ChatGPT, Claude, Gemini en PME | - |
| `/ressources/outils/grille-audit-site-internet` | « audit de site web » | Grille d'audit de site internet : 8 points, 45 minutes (PDF) | Audit de site web : la grille gratuite en 8 points | - |
| `/blog/agents-ia-toujours-actifs-pme` | « agent ia 24/7 pour pme » | Agent IA open source ou propriétaire en entreprise ? | Agent IA 24/7 pour PME : missions, coût, garde-fous | - |

Gardent title, description et H1 : `/blog/ai-act-pme-utilisatrice-ia`, `/blog/claude-artefacts-applications-bureau`, `/blog/claude-design-standalone-fermeture-14-decembre-2026`, `/blog/claude-max-pme`, `/blog/claude-pro-vs-team`, `/blog/creer-agent-ia-claude`, `/blog/expertise-cse-projet-ia`, `/blog/ia-pme-guide-complet-2026`, `/implantations/montpellier`, `/ressources/comparatifs/claude-duet-vs-chatgpt-dots`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/automatisation-factures-fournisseurs-pme`, `/ressources/guides/chatgpt-dots`, `/ressources/guides/claude-for-small-business`, `/ressources/guides/claude-pme`, `/services/agents-ia`.

## 7. Dépendances de Simon

Ce que la délégation couvre est tranché dans le document. Restent deux dépendances extérieures et cinq décisions ; chacune bloque seulement ce qu'elle nomme.

| Nature | Dépendance | Ce qui est bloqué | Question exacte |
| --- | --- | --- | --- |
| geste dans un compte | demandes d'indexation dans Search Console (L12) | la lecture des pages réécrites et des 54 pages hors index ; c'est le seul geste dont un essai montre l'effet | Dix adresses par jour, dans l'ordre de `26-indexation-a-demander.md` |
| décision de Simon | deux pages à Bordeaux (1.4) | « agence web bordeaux » (900 recherches par mois) et « consultant seo bordeaux » (700) | « Crée-t-on les deux pages de Bordeaux, l'une pour les sites, l'autre pour le référencement ? » |
| décision de Simon | page restaurant (1.4) | « création site internet restaurant » (250) | « Veux-tu une page qui vend des sites de restaurant, une fois ce site-là en ligne ? » |
| décision de Simon | offre sans code (A-D15) | la page `/services/agence-no-code`, 1 600 recherches par mois | « Prends-tu des missions Airtable, et laquelle montrer ? » |
| décision de Simon | rythme de publication de la routine (8.1) | la cadence quotidienne reste, avec une page complétée ou un article neuf ; lui seul peut l'arrêter | « Remplace-t-on la livraison de chaque jour par une note mensuelle, le travail allant aux pages qui vendent ? » |
| décision de Simon | sept villes sans adresse ni client (6.5) | leur maintien après avril | « Sans clic au relevé du 15/04/2027, replie-t-on Lyon, Paris, Marseille, Lille, Nantes, Strasbourg et Dijon vers `/implantations` ? » |
| décision de Simon | liens venus d'autres sites, écartés du goal (A-D12) | la notoriété du site : Domain Rating 9, quand les sites placés en ont de 12 à 72 | « Ouvre-t-on ce chantier, sans rien acheter : établissement Google de Bordeaux, France Num, Akigora, mention sur les sites livrés ? » |
| accord client | citations des huit clients sans citation publiée (S98, Q32) | témoignage de ces huit clients (A-D28) | Les dix accords sont donnés (« Relance accords clients », `25-reponses-simon-2026-12-07.md:46`). Restent Amploi, Inbound Value, Brow.X, airess.net, sprinkable.com, Createca, Izakaya Marrakech et Les Carnets de Montpellier. Pour Izakaya Marrakech, le nom et la fonction sont donnés (« Izakaya Marrakech est le site d'Olivier Nacimiento, chef cuisinier », `26-reponses-simon-2026-12-10.md:9`) : « Pour chacun de ces huit clients, quel texte exact puis-je citer ? Et, pour les autres, sous quel nom et quelle fonction ? » |

S'y ajoute une relecture déjà décidée : le texte de la relance à trois jours (« Simon les relit ensuite », `29-goal-excellence-pages.md:245`). Tant qu'il ne l'a pas relu, la variable qui allume l'envoi n'est pas posée (L7a) ; aucun lot n'attend ce geste.

## 8. Contenu à publier par silo et cluster

Demande de Simon du 14/12/2026 : « livrer un article dans chaque sillo/cluster qui propose le bon lead magnet et créer les meilleurs tunnel » (`29-goal-excellence-pages.md` §15). Depuis les fusions du 25/12/2026, un sujet neuf entre dans la page qui répond déjà. La routine (`docs/seo/ROUTINE.md`) lit ce chapitre, elle ne l'écrit pas ; l'état d'un sujet vit dans `docs/seo/calendrier-editorial.json`.

### 8.1 Règles pour la routine

- **Une livraison par jour**, au moins : une page complétée, ou une page neuve quand aucune ne répond. Ce rythme est celui de Simon ; lui seul peut l'arrêter (section 7).
- **Avant d'écrire** : chercher la page qui répond déjà (2.1, règle 2). Elle existe : la compléter. Elle n'existe pas : une demande mesurée et une preuve à montrer.
- **Dans quel ordre** : l'actualité du jour, dans le guide de l'outil ; les entrées planifiées du calendrier (6.1) ; les sujets de 8.2 ; les questions de 8.5 ; les mots absents de 2.2, les pages qui vendent d'abord.
- **Ce qui ne bouge pas** : title, description et H1 des pages gelées, jusqu'au relevé du 22/01/2027 (6.5).
- **Silo** : clé de `SILOS` (`src/data/taxonomies.ts`), champ `category` du JSON. **Lead magnet** : la ressource propre du silo, `SILOS[silo].leadMagnet`.
- Un fait, un chiffre ou un prix qui ne figure dans aucune source relue le jour de la rédaction ne s'écrit pas (`docs/seo/ROUTINE.md`, 5.3).

### 8.2 Sujets ouverts et la page qui les prend (9)

Les idées du calendrier éditorial, sans date. Celles qui en ont une sont en 6.1. Le 25/12/2026, cinq sujets que les pages couvrent déjà ont été fermés (métier juridique, cours d'Anthropic, avatar vidéo, mention des textes écrits avec l'IA, entretien professionnel). « aucune » : pas de page, et rien à écrire tant qu'aucune demande n'est mesurée.

| Sujet | Page qui le prend | Ce qu'il y ajoute |
| --- | --- | --- |
| `idee-anonymiser-document-avant-ia` | `/ressources/guides/rgpd-agents-ia-checklist` | Un point de la liste : pseudonymiser ou anonymiser, et comment le faire. |
| `idee-bloquer-agents-ia-messagerie-salaries` | `/blog/acces-agent-ia-identifiants-pme` | Une partie sur Microsoft Entra ; le volet Google Workspace est dans /ressources/guides/gemini. |
| `idee-bot-prise-notes-client-reunion` | `/blog/transcription-reunions-ia-salaries` | Une question : le robot de prise de notes d'un tiers rejoint la réunion. |
| `idee-claude-connecteur-microsoft-365-ecriture` | `/ressources/guides/mcp-claude` | Une partie sur le connecteur Microsoft 365 : lire, écrire, demander à chaque fois. |
| `idee-claude-quick-write-dictee` | `/ressources/guides/claude-desktop` | Une question courte sur Quick Write. |
| `idee-exporter-conversations-chatgpt-business` | `/ressources/guides/chatgpt-business` | Une question : qui peut exporter, quoi, et ce qui manque. |
| `idee-pret-boost-ia-bpifrance` | `/ressources/guides/aides-financement-projet-ia` | Une ligne du tableau des aides, relue à la source. |
| `idee-claude-3d-builds-industrie` | aucune | Claude 3D Builds : ce que l'outil fait pour un atelier ou un bureau d'études de PME |
| `idee-page-securite-publique-pme` | aucune | Page sécurité publique d'une PME : ce qu'on peut y mettre pour recevoir moins de questionnaires |

**Requêtes mesurées sans page** (`docs/state/25-keywords-en-attente.json`, `sans_page`) : « logiciel gestion pme » et ses variantes, « meilleure agence seo » et ses variantes, à revoir au relevé du 15/04/2027 ; « création site internet thérapeute », la santé n'étant pas ouverte (A-D29) ; « lead magnet », « maillage interne » et « arborescence site web », abandonnées : aucun client ne les cherche.

### 8.3 Silos, clusters et lead magnets : état du 25/12/2026

Contenus = guides, comparatifs et articles servis dont `category` vaut le silo. « Sans champ » = sans `lead_magnet`. « Autre clé » = `lead_magnet` différent de celui du silo : le fichier du contenu fait foi, ce n'est pas une faute. Requêtes : `docs/seo/keywords.json`, champ `cluster`.

| Silo | Contenus servis | Sans champ | Autre clé | Clusters et leur nombre de requêtes | Lead magnet du silo | Pièce jointe |
| --- | --- | --- | --- | --- | --- | --- |
| automatisation | 14 | 0 | 2 | `automatisation` (46), `automatisation-outils` (1), `n8n` (13), `make` (4) | `grille-taches-a-automatiser` | non (outil en ligne) |
| agents | 19 | 0 | 2 | `agents-ia` (55), `agents` (11), `service-client` (24) | `grille-cadrage-agent-ia` | oui, PDF |
| claude | 44 | 1 | 24 | `claude` (177), `claude-agents` (1) | `guide-achat-claude-pme` | oui, PDF |
| web | 3 | 0 | 0 | `web` (63) | `grille-audit-site-internet` | oui, PDF |
| applications | 5 | 0 | 0 | `application-metier` (49) | `modele-cahier-des-charges-application-metier` | oui, PDF |
| commercial | 3 | 0 | 0 | `commercial` (39), `automatisation-commerciale` (2) | `checklist-systeme-commercial-automatise` | oui, PDF |
| acquisition | 13 | 0 | 1 | `geo` (20), `seo` (32), `marketing` (30) | `grille-audit-visibilite-ia-geo` | oui, PDF |
| donnees | 1 | 0 | 0 | `donnees` (12) | `modele-tableau-de-bord-pme` | oui, PDF |
| conseil | 7 | 0 | 3 | `conseil` (38), `audit` (21), `agence` (35), `secteurs` (67) | `diagnostic-maturite-ia` | non (outil en ligne) |
| conformite | 16 | 0 | 2 | `conformite` (29), `conformité` (4) | `charte-ia-entreprise` | oui, PDF |
| formation | 3 | 0 | 0 | `formation` (37) | `plan-montee-en-competence-ia-equipe` | oui, PDF |
| studio | 0 | 0 | 0 | `villes` (36), `methode` (3) | `diagnostic-maturite-ia` | non (outil en ligne) |

1 des 128 contenus servis n'ont pas de champ `lead_magnet`. La garde `check-lead-magnet-silo` refuse tout contenu publié depuis le 14/12 sans ce champ.

### 8.4 Tunnel de chaque article

1. **La ressource.** Le JSON porte `category` et `lead_magnet`. Un billet annonce sa ressource une fois, au milieu du texte : un formulaire pour un PDF, un lien pour un outil en ligne. Un guide ou un comparatif montre celle de ses sections ou, à défaut, celle du silo ; il ne lit pas encore son champ `lead_magnet` (L4). La fin d'un article propose l'appel de 15 minutes, puis ce que son intention appelle (`planCta`, `src/lib/cta-intent.ts`).
2. **Le formulaire** a deux champs, e-mail professionnel et entreprise facultative (D31, `R1-decisions.md:41`), et une case décochée pour la lettre. Il poste vers `/api/lead-magnet`.
3. **L'e-mail** part par Resend, avec la pièce jointe de la clé quand elle en a une ; le diagnostic et le calculateur de ROI joignent un rapport calculé sur les réponses.
4. **La relance** personnelle à J+3, avec refus en un clic, reste éteinte tant que `RELANCE_SECRET` manque : L7a la prouve, et la variable se pose une fois le texte relu par Simon (section 7).
5. **La confirmation** s'affiche sous le formulaire ; `/bienvenue/livre-blanc` n'a encore aucun lien entrant (L7a). Mesure : l'événement `lead_magnet_requested`, compté par un objectif et un entonnoir Umami (`docs/mesure-des-leads.md`).

Gardes de la CI : `check-silos`, `check-tunnels`, `check-lead-magnet-silo`, et la suite « Test · lettre et outils gratuits », qui joue les formulaires, leurs routes et les e-mails, pannes comprises. Aucune ne contrôle que la ressource soit annoncée dans le texte : la routine le relit.

### 8.5 Questions sans réponse, par silo (47)

Questions cherchées dans Google (exports Ahrefs et Semrush du 23/11 au 2/12/2026, hors du dépôt) dont aucun titre de la page ne porte encore les mots. Sur les 90 relevées avant le 25/12/2026, 43 ont leur réponse. Chacune se répond sur la page nommée, sous un titre à elle, par 40 à 60 mots qui se suffisent ; aucune page n'est créée pour elles. Une question que la page traite déjà sous d'autres mots se saute.

| Silo | Page qui répond | Questions |
| --- | --- | --- |
| commercial | `/blog/facture-electronique-reception-pme` | « annuaire facturation électronique » ; « plateforme de facturation électronique gratuite » ; « format facture électronique » ; « e reporting facturation électronique » |
| claude | `/ressources/guides/gemini` | « notebook llm » |
| claude | `/ressources/guides/claude-fonctionnalites-pme` | « connecter claude a adobe » |
| claude | `/ressources/comparatifs/claude-platform-vs-openai-platform` | « chatgpt api key » |
| claude | `/ressources/guides/claude-ia` | « claude ai avis » |
| donnees | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | « tableau de bord commercial » ; « tableau de bord rh » |
| donnees | `/ressources/outils/modele-tableau-de-bord-pme` | « tableau de bord excel » |
| web | `/services/site-web-ia` | « comment créer un site internet » |
| web | `/ressources/guides/cahier-des-charges-site-internet` | « mentions légales site internet » ; « maquette site web » |
| web | `/services/wordpress` | « plugin seo wordpress » |
| web | `/services/landing-pages-tunnels` | « landing page définition » |
| web | `/services/sur-mesure-headless` | « cms def » |
| automatisation | `/secteurs/juridique` | « automatisation des documents juridiques » |
| automatisation | `/blog/facture-electronique-reception-pme` | « opérateur de dématérialisation » |
| automatisation | `/ressources/guides/taches-a-automatiser-pme` | « automatisation des achats » |
| automatisation | `/ressources/guides/automatisation-comptable` | « automatisation note de frais » |
| automatisation | `/services/sequences-de-suivi` | « automatisation sms » |
| automatisation | `/cas-usages/rh` | « dématérialisation dossier du personnel » |
| applications | `/services/applications-internes` | « progressive web app » ; « test de charge application web » ; « sécurité application web » |
| applications | `/blog/application-metier-exemples-pme` | « application web et site web » |
| conseil | `/blog/transcription-reunions-ia-salaries` | « ia compte rendu réunion gratuit » |
| conseil | `/blog/apparaitre-dans-chatgpt-pme` | « comment les moteurs ia choisissent les marques à recommander » |
| conseil | `/services/agent-traitement-documents` | « ia analyse de document » |
| conseil | `/ressources/guides/prompt-engineering-pme` | « prompt ia gestion de projet » |
| conseil | `/secteurs/juridique` | « ia juridique gratuit » |
| conformite | `/conformite-ia` | « rgpd entreprise » ; « gestion des risques ia » ; « ia rgpd gestion projet » |
| conformite | `/blog/acces-agent-ia-identifiants-pme` | « guide de gouvernance de l'ia agentique » |
| formation | `/formations` | « acculturation ia » ; « formation ia gratuite » ; « apprendre l'automatisation ia » ; « conférence acculturation à l'ia » |
| formation | `/services/integration-mistral-ai` | « cours mistral ai » |
| formation | `/formations/claude` | « claude academy » |
| formation | `/formations/n8n` | « n8n academy » |
| studio | `/ressources/guides/choisir-agence-ia-pme` | « liste des agences ia en france » ; « quel est le top 5 agences seo ia en france » ; « quelle est la meilleure agence de référencement ia en france » ; « quelle est la meilleure agence seo ia en france » |

D'abord celles qui amènent un acheteur ou beaucoup de lecteurs : « tableau de bord excel » (1 600), « tableau de bord rh » (1 200), « landing page définition » (600), « maquette site web » (720), « acculturation ia » (390), « sécurité application web » (150).

## Annexe A. Décisions de Simon

Chaque décision se juge à la main contre sa source. La colonne Contrôle nomme l'aide de l'annexe B qui relit une partie de son application. La colonne R1 donne la décision de R1 dont la ligne découle ou qu'elle croise (`docs/state/R1-decisions.md`, copie « déposée le 11/12/2026 », `docs/state/R1-decisions.md:4`) ; « - » : autre source. Deux lignes de R1 ont changé depuis : D17, « relevé du 22/12/2026 », `docs/state/R1-decisions.md:27` ; D28, « remplacée les 22 et 23/12/2026 », `docs/state/R1-decisions.md:38`. D23 à D27 y portent la recommandation « oui » et sont tenues ici pour contraignantes, comme D16 et D29 à D34 ; D12 y reste « en attente », et la réponse de Simon est en A-D29. Celles que Simon a prises le 24/12/2026 sont datées en `29-goal-excellence-pages.md` §18 et §19.

| Contrôle | R1 | Décision | Source |
| --- | --- | --- | --- |
| A-D1 | - | « agence automatisation ia » reste sur `/services/systemes-operationnels-ia` | décision du 6/12, annexe M : `docs/state/20-goal-seo-geo-conversion.md:4`, `docs/state/21-goal-seo-geo-registre.md:79` |
| A-D2 | - | Pas de page `/agence-ia` : l'accueil porte « agence ia » | Q10, `25-reponses-simon-2026-12-07.md:16` |
| A-D3 | - | « formation ia » reste sur `/formations` | Q8, `25-reponses-simon-2026-12-07.md:14` |
| A-D4 | D13 (une page partenaires) | `/secteurs/agence`, page partenaires, ouverte à Google le 25/12/2026 : marque blanche et sous-traitance acceptées | Q12, `25-reponses-simon-2026-12-07.md:18` ; Simon, 24/12/2026 |
| A-D5 | - | LP noindex, sans requête | « jamais dans l'index », `noindex` (`src/pages/lp/[...slug].astro`) |
| A-D6 | - | LP : cas client après la méthode | « cas client après la méthode », `26-reponses-simon-2026-12-10.md:14` |
| A-D7 | D9 (délais affichés, en attente) | LP : aucun délai par palier ni garantie | « Aucun délai par palier ni garantie », `26-reponses-simon-2026-12-10.md:14` |
| A-D8 | D31 | LP et `/contact` : les deux champs de D31 (e-mail professionnel, entreprise) ; aucun choix fermé | « formulaire à 2 champs », `docs/state/R1-decisions.md:41` ; « Pas de formulaire à choix fermés pour l'emplacement 13 » (`26-reponses-simon-2026-12-10.md:14`) |
| A-D9 | - | Accueil : aucune section ajoutée ne porte sur Claude (« pas de nouvelle section ni de nouvelle page à l'accueil ») | « Claude, mis légèrement en avant », `26-reponses-simon-2026-12-10.md:16` |
| A-D10 | D31 (appel de 15 minutes) | Aucun lien Cal payant ; appel de 15 minutes gratuit | `src/site.config.ts:61-67` |
| A-D11 | D9 (sprint de 999 €) | Prix cités seulement s'ils figurent dans la source unique des prix ; la table de 3.4 en garde la règle | `src/data/pricing.ts`, `scripts/check-pricing.mjs` ; Simon, 24/12/2026 |
| A-D12 | - | Backlinks et désaveu hors périmètre ; fichier jamais envoyé sans signal | « Hors périmètre », `29-goal-excellence-pages.md:16` ; « jamais envoyé sans un des trois signaux », `26-reponses-simon-2026-12-10.md:18` |
| A-D13 | - | Guide `publicite-chatgpt`, pas de nouvelle offre | « Un guide informatif sourcé chez OpenAI et Google », `26-reponses-simon-2026-12-10.md:27` |
| A-D14 | D2 (seo-geo-contenu reste), D25 | `seo-geo-contenu` et `referencement-ia` différenciées ; toutes deux restent, sans fusion | décision du 14/10 : `docs/seo/journal.md:3674` ; Simon, 24/12/2026 |
| A-D15 | - | Pas d'offre no code ni Airtable tant qu'aucune mission n'est documentée | décision du 14/10 : `docs/seo/journal.md:3677` |
| A-D16 | - | Aucune requête « système X » | positionnement V8 : « Données verrouillées », `docs/strategy/10-architecture-finale-v7.md:68` ; « site web intelligent », `docs/strategy/10-architecture-finale-v7.md:136` |
| A-D17 | - | Siège à Bordeaux | décision du 14/10 : `docs/seo/journal.md:3676`, `src/site.config.ts:37` ; la définition GEO de `docs/strategy/10-architecture-finale-v7.md:45` (Montpellier comme base) est antérieure et périmée sur ce point |
| A-D18 | - | Formations sur devis : le devis porte sur le programme ; le prix des deux formats vient de la source unique (`price: 2000` et `price: 4000`, `src/data/pricing.ts`), fixé par Simon en octobre, donc non inventé ; la fiche `/formations/ia-entreprise`, créée sous la même réponse, l'affiche avec un bouton de devis (« Demander le programme et un devis ») ; le title de `/formations`, qui annonce des prix, ne contredit pas la réponse | Q28, `25-reponses-simon-2026-12-07.md:34` ; « sur devis, sans date, prix, financement ni avis inventés », `24-tri-R2.tsv:44` |
| A-D19 | D31 (audit de 45 minutes) | Réservation de l'audit sur `/contact`, présentation sur `/audit-ia-pme` | `src/data/conversion.ts:4`, `:17-18` |
| A-D20 | - | Templates n8n publiés et indexés | Q19, `25-reponses-simon-2026-12-07.md:25` |
| A-D21 | - | Pilier `/services/ia-marketing`, page unique du marketing : publicité, site, référencement SEO et GEO, e-mails, marketing automation ; aucune page plus profonde ; la phrase de Q22 y reste | Q22, « on ne fait pas de marketing digital sans IA », `25-reponses-simon-2026-12-07.md:28` ; Simon, 24/12/2026 |
| A-D22 | - | Hubs de ressources ramenés à des filtres du hub Ressources ; leurs adresses, leur title et leur H1 restent dans le nouveau design (3.14) | « des liens filtrables dans ressource », `docs/seo/journal.md:3721` |
| A-D23 | D3 (secteurs, en attente) | Secteurs en études de cas du marché sans preuve client | Q1, `25-reponses-simon-2026-12-07.md:5` ; Q34, `25-reponses-simon-2026-12-07.md:40` |
| A-D24 | J4 (revente des licences, en attente) | Licences Claude : configuration seulement | Q20, `25-reponses-simon-2026-12-07.md:26` |
| A-D25 | - | Agents vocaux : page sur devis, dès 2 000 € HT | Q21, `25-reponses-simon-2026-12-07.md:27` ; Simon, 24/12/2026 |
| A-D26 | - | Comparatif BTP sur sources publiques | Q36, `25-reponses-simon-2026-12-07.md:42` |
| A-D27 | - | Les corrections de `landing.ts` et de la recette G3 restent au lot L0 | conséquence de A-D6 à A-D8 |
| A-D28 | - | Ordres du chapitre 3 sans section de témoignage ; deux citations sont publiées dans leurs cas (Balzeo, Desangles Peinture), les huit autres attendent leur texte, que Simon verra à la fin (section 7) | Q32 (`25-reponses-simon-2026-12-07.md:38`) ; accords (« Relance accords clients », `25-reponses-simon-2026-12-07.md:46`) ; Simon, 24/12/2026 |
| A-D29 | D12 (en attente), D3 | Thérapeutes : page indexable (Q1, plus récente), sans requête ; aucune requête ni page santé ajoutée (D12) : la santé n'est pas ouverte pour l'instant | « D12 », `docs/state/R1-decisions.md:22` ; Q1, « réécrire TOUS les secteurs » (`25-reponses-simon-2026-12-07.md:5`) ; Simon, 24/12/2026 |
| A-D30 | D16 | Catalogue gardé en entier, dépassé : les types de section que plus aucune page n'emploie sortiront du dépôt avec l'ancien design (3.17) | « D16 », `docs/state/R1-decisions.md:26` ; « Rendu conservé », `29-goal-excellence-pages.md:206` |
| A-D31 | D24 | Hub « Prix de Claude » : « claude team » et « claude pro » sur `claude-fonctionnalites-pme` ; `claude-max-ou-team-petite-equipe` fusionnée (non servie) ; « claude teams plan » au billet `claude-pro-vs-team`, seule page classée (« claude teams plan », 31-:77) | « D24 », `docs/state/R1-decisions.md:34` |
| A-D32 | D25 | Toute requête « geo » visant une page de service va à `/services/referencement-ia` | « D25 », `docs/state/R1-decisions.md:35` |
| A-D33 | D26 | Aucune requête vers `reporting-automatise` ni `tableau-de-bord-direction`, fusionnées dans `donnees-reporting` | « D26 », `docs/state/R1-decisions.md:36` |
| A-D34 | D27 | Aucun critère ni lot sur les hreflang (site monolingue) | « D27 », `docs/state/R1-decisions.md:37` |
| A-D35 | D29 | Toulouse, Marseille, Lille : intervention à distance dite, sinon hors sitemap | « D29 », `docs/state/R1-decisions.md:39` ; JSON des trois villes |
| A-D36 | D30 | Actualités Claude (catégorie `claude`, trois pages au 25/12/2026) closes par `OFFRE_D30`, l'offre en ligne `/services/licences-claude-team-enterprise`, prix publié ; aucune question de montant D30 en section 7 | « D30 », `docs/state/R1-decisions.md:40` ; « dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json` ; Q25, « sprint 999 € déduit du projet signé sous 30 jours » (`25-reponses-simon-2026-12-07.md:31`) |
| A-D37 | D31 | Formulaire de capture à deux champs (en place) ; plus de « formulaire à trois champs » en 3.16 | « D31 », `docs/state/R1-decisions.md:41` ; `formulaire`, `packages/papier/kit-v15/blocs.mjs:28` |
| A-D38 | D34 | Umami, source de vérité des visites | « D34 », `docs/state/R1-decisions.md:44` |
| A-D39 | - | Toulouse, Lyon, Paris : études du marché local sourcées, sans faux client local ; en ligne depuis le 7/12 (commit `e6fa60f9`) | Q33, `25-reponses-simon-2026-12-07.md:39` |
| A-D40 | - | Relance J+3 : livrée par la PR #330 ; L7a la prouve sous chaque formulaire de ressource, et la variable qui l'allume se pose après la relecture de Simon (section 7) ; S92 l'attache à la livraison d'une ressource (« après une livraison réussie », `24-tri-R2.tsv:242`) : planifiée juste avant l'e-mail de livraison, annulée s'il échoue (8.4) ; les formulaires de `/contact` et des landings, postés vers `/api/contact`, ne livrent aucune ressource : ni relance ni annonce | Q16, « relance J+3 » (`25-reponses-simon-2026-12-07.md:22`) |
| A-D41 | - | Secteurs sans impression 28 jours après leur lecture par Google : `seo.noindex` (2.3) | décision 5 du 14/10 : `docs/seo/journal.md:3675` |
| A-D42 | - | Section 7 limitée à l'extérieur réel ; rien de délégué n'y est redemandé | « tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10` |
| A-D43 | - | Rien n'est redemandé d'Ahrefs ni de Semrush | Q38, `25-reponses-simon-2026-12-07.md:44` |
| A-D44 | D23 | Classement comparatif d'agences IA où Waimia figure : tenu par le guide `/ressources/guides/choisir-agence-ia-pme` (grille publique, Waimia comprise, sans note ni classement) ; L13 ne crée pas de page | « D23 », `docs/state/R1-decisions.md:33` |
| - | D18 (axe data et BI, en attente) | Pas d'axe data, ni page ni offre nouvelle ; `/services/donnees-reporting`, qui vend déjà le reporting et la donnée, porte « agence data ia » (tranché par délégation le 23/12/2026, `29-goal-excellence-pages.md` §16) | « D18 », `docs/state/R1-decisions.md:28` |
| Q5, Q7, Q8, H | - | Pages du top 10 : title, H1 et requête modifiables par le lot nommé, relevé GSC avant et à J+28, retour arrière si une requête baisse (décision de Simon du 14/12) | « leur title, leur H1 et leur requête peuvent changer » (`29-goal-excellence-pages.md:82`) |
| - | D28 (accent bleu) | Direction visuelle : palette « Métiers », police Schibsted Grotesk, scènes découpées dans du papier qui s'animent au défilement ; portée par V1 de `33-` (6.1), elle remplace l'essai d'un accent bleu | Simon, 22 et 23/12/2026 : « remplacée les 22 et 23/12/2026 », `docs/state/R1-decisions.md:38`, et `29-goal-excellence-pages.md` §17 |
| - | - | Cible : TPE et PME, plus d'ETI ; le mot reste dans les textes de loi (L18) | Simon, 24/12/2026 |
| - | - | Offres par métier : une page chacun pour l'artisan, l'avocat et l'expert-comptable, composée de prix publiés, en ligne depuis la PR #393 ; aucune page de santé pour l'instant | Simon, 24/12/2026 |
| - | - | Offres écartées : formations SEO, GEO ou Copilot, audit UX, page consacrée au marketing automation | Simon, 24/12/2026 |
| - | D9 (sprint de 999 €) | L'heure à 99 € HT ne vend que les évolutions, après la livraison, et le cadrage de dix heures à 999 € HT est facultatif (3.4) ; pour la réalisation, cela remplace le « 99 €/h » de Q23, Q24, Q26 et Q27 | Simon, 24/12/2026 : « ne vaut qu'après la livraison », `29-goal-excellence-pages.md:346` ; Q23, `25-reponses-simon-2026-12-07.md:29` ; Q24, `25-reponses-simon-2026-12-07.md:30` ; Q26, `25-reponses-simon-2026-12-07.md:32` ; Q27, `25-reponses-simon-2026-12-07.md:33` |
| - | - | Prix des sites : 2 000, 5 000 et 8 900 € HT, à prix fixe, avec leur contenu écrit et des options à prix fixe ; un bon de commande remplace le devis (3.4) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 |
| - | - | Paiement : la moitié à la commande, l'autre moitié à la livraison ; les 999 € du cadrage se déduisent en entier de la première moitié ; un client qui s'arrête en route ne doit que l'acompte (3.4, L7c) ; en ligne depuis la PR #394 | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 ; CGV, article 5 (`src/content/legal/cgv.json`) |
| - | - | Conditions générales de vente : version 1.2, datée du 24/12/2026, en ligne depuis la PR #393 | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 ; `src/content/legal/cgv.json` |
| - | - | Entretien : dès 79 € HT par mois pour un site, dès 99 € pour un logiciel ou un agent, au même prix que les comptes soient les nôtres ou au nom du client ; 30 € d'hébergement compris par mois, le dépassement au coût réel, sans marge (3.4, L17) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 ; CGV, article 16 |
| - | - | n8n, deux formules au choix : un serveur réservé au client et géré par Waimia, son coût refacturé sans marge ; ou un compte n8n à son nom. La licence de n8n le permet tant que le client n'ouvre pas l'éditeur de notre serveur (3.4) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 ; CGV, article 16.2 |
| - | - | Déplacements : compris à Bordeaux ; ailleurs, Toulouse comprise, la journée sur place est facturée, au prix écrit sur le devis (3.6, P2, P5) ; en ligne depuis la PR #394 | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 |
| - | - | Menu à cinq portes : Services, Métiers, Tarifs, Cas clients, Ressources ; Formations passe dans Ressources ; `/secteurs`, la liste des métiers, est créée le 25/12/2026 (4.2, L14, L7e). Il remplace le menu à huit liens des 12 et 13/12/2026 (`29-goal-excellence-pages.md` §14) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 |
| - | - | Mise en ligne du nouveau design, d'abord acceptée en dix-neuf lots, une PR chacun, puis demandée d'un coup et faite le 25/12/2026 (PR #395 et #397) ; le générateur des pages est dans le dépôt (6.1) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 ; Simon, 25/12/2026 : « jusqu'à la mise en complète », `29-goal-excellence-pages.md:379` |
| - | - | PDF et e-mails : quinze documents et six e-mails refaits au nouveau design, en ligne avec le nouveau site depuis le 25/12/2026 (6.1) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 |
| - | - | Notation des modèles : grille de 240 points, jurés neufs à chaque version, trois notes, la page, l'ensemble et le site ; toutes les pages d'abord, les améliorations à partir du 31/12/2026 (6.1) | Simon, 24/12/2026 : « Les anciennes notes 10/10 n'ont plus de valeur », `29-goal-excellence-pages.md:356`, et §19 |
| - | - | Quatre modèles dérivés, prévus après le 31/12/2026 : `/conformite-ia` depuis l'audit, `/lp` depuis la landing page et `/tarifs/marketing-digital` depuis les tarifs sont en ligne depuis le 25/12/2026, comme celui de `/secteurs` ; reste `/ressources/outils/calculateur-roi-ia` depuis l'outil (6.1) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 et §20 |
| - | - | Titre de Simon : « ingénieur en systèmes IA », servi depuis la PR #393 (P5) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 |
| - | - | Retraits, en ligne depuis la PR #393 (L18) : la fiche d'Isabelle Diaz, la rétention affichée chez Balzeo et le lien des CGV vers le règlement européen des litiges en ligne | Simon, 24/12/2026 : « lien vers le règlement européen des litiges en ligne », `29-goal-excellence-pages.md:353` |
| - | - | Chiffres des cas clients : leur outil à côté, « (notre estimation, décembre 2026) » sur les heures gagnées, aucun chiffre pour Brow.X, dont l'agent est en test, tant que le client ne les a pas relevés (3.7) | Simon, 24/12/2026 |
| - | - | Demandes d'indexation dans Search Console quand le nouveau site est en ligne, pas avant ; il l'est depuis le 25/12/2026 (6.1, L12) | Simon, 24/12/2026 |
| - | - | Accords clients manquants : à la fin. MailerLite, liens Cal et dépôt public : à la mise en ligne du nouveau site (6.1, section 7) | Simon, 24/12/2026 : « Reporté à la mise en ligne du nouveau site », `29-goal-excellence-pages.md:354` |
| - | - | Absence de Simon : un partenaire prend le relais (3.15, L7e, puis P5) | Simon, 24/12/2026 : « Des partenaires prennent le relais », `29-goal-excellence-pages.md:351` |
| - | - | Offres qui associent plusieurs services, chaque partie à son prix publié : trois pages de service (P1) et l'offre complète des pages de secteur (3.5, P2) | Simon, 24/12/2026 : « des offres qui associent plusieurs services », `29-goal-excellence-pages.md:349` |
| - | - | Consolider la stratégie SEO : contenu, nombre de liens, maillage, fusions, suppressions, ajouts, réécritures, on-page (6.0, 4.2, 6.5). Appliqué le 25/12/2026 en deux lots : une question, une page | Simon, 25/12/2026 |
| - | - | Les maquettes et leurs textes retravaillés remplacent les pages : aucune n'est fusionnée (6.0) | Simon, 25/12/2026 |
| - | - | Comptage des visites : les deux scripts restent, Umami (`cloud.umami.is`, `src/components/seo/Tete.astro:83`) et Vercel Web Analytics (`@vercel/analytics`, `src/layouts/Papier.astro:7`), et comptent chaque visite ; la page de confidentialité du nouveau site dit ce qui se passe, sans promettre d'accord préalable | Simon, 24/12/2026 : « Non, laisse », `29-goal-excellence-pages.md:355` |

## Annexe B. Contrôles rejouables

Lecture seule, depuis la racine du dépôt. Le script relit ce fichier et refait ses calculs depuis le registre, `docs/seo/keywords.json`, `docs/state/25-keywords-en-attente.json`, `docs/seo/calendrier-editorial.json`, GSC (relevé W52 du 23/12/2026, lu au commit `d0477ebd` quand une collecte a réécrit le dossier ; relevé W50 pour les pages protégées), `src/data/` et le texte source des pages (`src/content`, `packages/papier/textes`). Les exports Ahrefs et Semrush ne sont pas dans ce dépôt, qui est public. Commande :

    awk '/^<!-- controle:debut -->$/{f=1;next} /^<!-- controle:fin -->$/{f=0} f' docs/state/32-strategie.md | grep -v '^```' | python3 - | tee /dev/stderr | tail -n 1 | grep -qx 'FIN : code 0'

Le code de sortie est celui du dernier `grep`, qui exige la ligne finale « FIN : code 0 » : un bloc extrait vide ou un code qui plante donnent un code non nul (F49, F50). Le script ne lit que des fichiers suivis par git, sauf l'analyseur GFM de `node_modules`. Chaque falsification mute une copie du texte en mémoire et doit faire échouer le contrôle nommé ; visée « A:A-D8 », elle ne compte que si A-D8 figure dans les échecs de A. Une mutation dont l'ancre a disparu compte comme un échec. Un témoin est un changement légitime : il change le texte et laisse son contrôle vert. Code 0 si tout passe, 1 sinon.

### Instruments et aides de rédaction

Trois contrôles sont des instruments de la grille (section 5) : R (critère 4), K (critère 22) et Z (critère 23). Ce qu'ils vérifient est écrit à la lettre dans la table des promesses. Tous les autres sont des aides de rédaction : elles gardent le texte d'accord avec ses sources, leurs falsifications restent au banc, mais le document n'affirme aucune propriété par leur moyen.

| Aides | Ce qu'elles relisent |
| --- | --- |
| P1, P2, P4 à P6, F1, F2, ET | 1.1 à 1.3 contre le registre : une ligne par page servie, aucune page fondue, étape, CTA, lead magnet, requête principale ; un contenu en découverte qui chiffre une prestation a sa raison en 1.2 |
| Q1 à Q5, Q7, Q8, H, V, W | `keywords.json`, 2.2 et 2.6 : une page par requête, servie et indexable ; pages protégées et leurs requêtes ; volumes ; mots absents du texte |
| BS, SU, GEL | 2.5, 2.9 et 6.5 : un besoin, une page ; mots de la requête principale au title et au H1 ; pages gelées et leur title d'aujourd'hui |
| FU, IX, CO, GE | 6.0, 26-, 1.4, 6.1, 8.2, 8.3 et 8.5 : fusions, comptes, taille de l'index ; adresses à demander à Google ; calendrier ; questions ; aucun title proposé pris à une autre page |
| M, G41, G43 | 4.1 et 4.3 contre `SILOS`, `MONEY_PAGE` et la référence de la garde |
| T, S, F3, OE, O, MQ | chapitre 3 et 33- : types de section qui existent, rangs, preuve avant le milieu, exceptions par page, maquettes |
| L, AP, AL, X | 6.2 à 6.4 : lots qui existent ; un lot qui pose un formulaire dépend de celui qui change son API ; l'action de 6.3 et 6.4 est dans la fiche de son lot |
| C, C33, G, PC, TB | comptes, positions, impressions et pourcentages recalculés, datés ou sourcés ; tables bien formées |
| CITE, CODE, RV | citations et renvois : le fichier, la ligne et la section existent et portent le texte annoncé |
| A, N, HE, DV, CG, VN | décisions de Simon : annexe A, section 7, heure, devis, CGV, versions de maquette |
| SM, B, E | registre contre `src/content`, commande de contrôle, aucun tiret cadratin |

**Changés le 25/12/2026, avec les fusions.** Retirés : P3 (1.3 ne garde que les pages servies, et P1 les veut toutes) ; Q6 et PP, doubles de Q7, Q8 et P6 ; OT, qui suivait un ordre du travail page par page ; CY et DP, qui ordonnaient la mise en ligne du nouveau design, faite ; SMr, qui lisait le sitemap d'un build gardé hors du dépôt. Neufs : GEL (pages gelées et titles proposés) et IX (liste de 26-). Q1, V et W lisent `keywords.json`, que 2.2 ne recopie plus ; FU lit les redirections dans `src/data/depublished.ts` ; SU lit les pages dessinées dans `packages/papier/textes` ; R et X admettent « faite » quand la page servie porte l'extrait cité. Les falsifications des contrôles retirés sont parties avec eux, les autres sont réancrées.

**Une ligne en trop n'échoue pas, un oubli échoue.** La routine complète une page chaque jour. Un mot, un title ou une question que 2.2, 2.9 ou 8.5 dit absent et que la page porte désormais, un sujet de 8.2 livré depuis : la ligne est périmée, sans danger, et la prochaine mise à jour de ce document la retire. L'inverse, un mot qui manque sans être écrit, fait échouer W ou SU.

### Table des promesses

R, K et Z lisent ce fichier (corps, avant l'annexe B), `31-recos-ahrefs-semrush.md`, `25-reponses-simon-2026-12-07.md` et la section 4 de `30-registre-excellence.md` sur l'arbre du vrai analyseur GFM, celui du juge : `mdast-util-from-markdown` 2.0.3 avec `micromark-extension-gfm` 3.0.0 et `mdast-util-gfm` 3.1.0. Analyseur introuvable ou en échec : l'instrument échoue (F174 à F176).

- **Table lue** : le seul nœud `table` de sa section, à la racine de l'arbre ; la section suit l'unique titre au libellé canonique et va jusqu'au titre suivant de même niveau ou plus haut. Cellules lues : en 1.3, la route et la requête principale ; en 2.7, la page et les autres pages ; en 2.8, les quatre premières ; en 6.2, le lot ; en 6.3, la recommandation, le lot et l'action ; en 6.4, les quatre ; en 31-, la recommandation et l'état ; en 30-, la route, la source, l'indexation et le top 10. 25- est lu dans le texte rendu de tout son arbre (recherche des `Q<n>`).
- **Nœuds admis** dans une cellule ou un paragraphe lus : `text`, `inlineCode`, `emphasis`, `strong` et `link` sans titre. Tout autre nœud fait échouer l'instrument, comme une définition de lien ou de note dans une section ou une source lue, parce qu'elle ne s'affiche pas là où elle est écrite (F180, F186 à F191, F197 à F200, F205). Une note appelée hors des sections lues reste admise (T14).
- **Normalisation** avant toute comparaison : NFKC, caractères de format retirés, tout blanc réduit à une espace, bords retirés (F181 à F184).
- **Énumérations fermées** : chaque table de 31- porte l'un des quatre en-têtes relevés le 12/12, et l'état d'une recommandation est l'un des cinq états relevés (F192, F193). Une route écrite deux fois en 1.3 ou dans la section 4 de 30- fait échouer K (F185, F194).
- **Phrases de tranche de 2.8** : chacune des trois est écrite une fois, aucune autre ne l'est (F195, F201, F203), et leurs chiffres sont promis. Un autre chiffre de 2.8 ne l'est pas ; Z en signale quelques formes en garde-fou (F196, F202, F204, F206) ; vérifié à la main, moyen : relire 2.8 contre la phrase « Base W52 ». La médiane nulle s'écrit en lettres.
- **Redondance** : sur les mêmes blocs, une émulation du rendu CommonMark et une forme stricte des tables (lignes contiguës, barre en tête, autant de cellules que l'en-tête, une seule ligne de séparation, aucune balise hors code) sont vérifiées en plus. Elles peuvent faire échouer l'instrument à tort, jamais le faire passer à tort.
- **Sources** : le texte de 31-, de 25- et de la section 4 de 30- est égal à son rendu émulé. Lus tels quels, sans que R, K et Z en jugent les valeurs : les exports GSC W52 et W50, `docs/seo/keywords.json` et `src/data/depublished.ts`.

| Contrôle | Ce qu'il vérifie | Ce qu'il ne vérifie pas |
| --- | --- | --- |
| R | Lecture sur l'arbre GFM (ci-dessus) de 6.2, 6.3, 6.4, 31- et 25-, avec en redondance le rendu émulé et la forme ; lignes de 6.3 et de 6.4 : celles de l'arbre, toutes sauf l'en-tête. Les lignes de données des tables de recommandations de l'arbre de `31-recos-ahrefs-semrush.md` (en-têtes et états en ensembles fermés, ci-dessus) dont la cinquième cellule, normalisée, vaut « à faire » sont au nombre de 15, et la première cellule de chacune est, caractère pour caractère, la première cellule d'une ligne de 6.3. Pour chaque ligne de 6.3 : la deuxième cellule (Lot) vaut exactement « écartée », ou « faite », ou contient au moins un identifiant de lot `L<n>` ou `P<n>` (suffixe en lettre admis), et chacun de ces identifiants est la première cellule d'une ligne de 6.2. Une ligne « faite » cite entre guillemets un extrait dont tous les mots pleins sont dans le texte source d'une page servie nommée par la ligne, ou une source ; une ligne « écartée » a une quatrième cellule (Action) qui contient au moins une lettre ou un chiffre et une source au motif `Q<n>`, `D<n> de R1`, `fichier:ligne` entre backticks ou `NN-:ligne` ; chaque `Q<n>` de cette cellule figure, en mot entier, dans `25-reponses-simon-2026-12-07.md`. Les lignes de 31- dont la cinquième cellule, normalisée, vaut « à vérifier » sont au nombre de 20 ; chacune a, en 6.4, exactement une ligne dont la première cellule l'égale caractère pour caractère, et 6.4 n'a aucune autre ligne. Une ligne de 6.4 vaut « faite » en deuxième cellule avec la même preuve, « écartée » avec, en quatrième cellule, une source au même motif (chaque `Q<n>` présente dans 25-), ou « à faire » avec, en troisième cellule, au moins un lot `L<n>` ou `P<n>`, chacun présent en 6.2. | Les lignes de 6.3 en plus des 15 ; qu'une preuve « faite » prouve la chose ; que l'action de 6.4 réponde à la recommandation ; la troisième cellule (Page) ; que le lot nommé applique la recommandation ; que la question citée réponde à la recommandation, que la Dn existe dans R1, que la ligne citée porte la raison ; vérifié à la main, moyen : chaque raison relue contre sa source. |
| K | Lecture sur l'arbre GFM (ci-dessus) de 1.3, 2.7 et de la section 4 de 30-, avec en redondance le rendu émulé et la forme. Ni 1.3 ni la section 4 de 30- n'écrivent une route deux fois. La table 2.7 (première cellule : la page, valeur de son code inline ; codes inline de la troisième cellule qui commencent par « / » : les autres pages) n'écrit aucune page deux fois et égale, page par page et route par route, l'ensemble calculé : pour chaque ligne de 1.3 dont la sixième cellule (requête principale) n'est pas « - » et dont la route est servie au registre, les autres routes servies au registre qui ont au moins une impression sur cette requête, chaîne égale après retrait des guillemets, dans `byPageQuery` de `docs/seo/data/2026-W52/gsc-performance.json`, relevé du 23/12/2026 (période `last28`). L'en-tête de 2.7 est une seule ligne et porte une seule mention « (N pages) », N égal au nombre de pages calculées. | La requête principale de 1.3, prise telle qu'écrite ; les requêtes de 2.2 qui ne sont la requête principale d'aucune page, recouvrements de 2.2 compris : K ne les suit pas ; les formes voisines (pluriel, ordre des mots) ; les impressions écrites entre parenthèses, la deuxième et la quatrième cellule (requête, traitement) ; les semaines après W52 ; vérifié à la main, moyen : script (3) de L0 sur l'export de chaque semaine. |
| Z | Depuis `byPage` du même export, regroupé par route : clics et impressions sommés, position moyenne pondérée par les impressions. Pour chaque tranche (1 à 3, 4 à 10, 11 à 20) : les pages d'au moins une impression dont la position, arrondie au dixième, est dans [début − 0,5 ; fin + 0,5[ ; médiane des CTR (moyenne des deux valeurs centrales pour un nombre pair) ; pages sous la médiane : CTR strictement inférieur, hors pages protégées calculées par le script selon la section 0. Le texte rendu et normalisé des paragraphes et des cellules de la section 2.8, dont la racine n'a que des paragraphes et une table, contient exactement une fois « tranche a à z : » par tranche, et aucune autre phrase de tranche (casse et blancs indifférents), et cette phrase « tranche a à z : N pages, médiane M %, S pages sous la médiane hors pages protégées » porte N, M (en pour cent, arrondi à deux décimales) et S. Pages désignées : celles sous la médiane et, quand la médiane est nulle dans une tranche qui finit à 10 au plus, celles d'au moins 50 impressions sans clic hors pages protégées ; seules les routes servies au registre sont désignées. Lecture sur l'arbre GFM (ci-dessus) de 2.8, 6.2 et de la section 4 de 30-, avec en redondance le rendu émulé et la forme ; la table 2.8 a exactement ces pages, chacune une seule fois ; sa deuxième et sa troisième cellule égalent, en chaîne, les impressions et les clics sommés ; sa quatrième cellule vaut exactement `P1` à `P5` et ce lot est la première cellule d'une ligne de 6.2 ; l'en-tête est une seule ligne et porte une seule mention « (N pages) », N égal au nombre de pages désignées. | Tout autre chiffre de 2.8 hors des trois phrases (médiane, compte de pages ou d'URL, seuil, nombre en lettres), dont Z ne signale que quelques formes en garde-fou ; la cinquième cellule (moyen) ; que le lot réécrive vraiment title et description ; la liste des pages protégées, reprise du calcul de la section 0 sans la juger ; les semaines après W52 ; vérifié à la main, moyen : script (3) de L0 et relevé GSC à J+28 de la fusion. |

Garantie de la grille (29-, section 2, 23 critères) : chaque critère garde un instrument qui peut échouer, ou une non-falsification déclarée avec son moyen ; la section 5 les donne un par un. Les mutations des juges 5 à 14 et les formes légitimes voisines (témoins T8 à T14) sont dans le script. Une seule reste hors des instruments, par choix : la mutation C du juge 11, des impressions sur une requête qui n'est la requête principale d'aucune page (2.2).

<!-- controle:debut -->
```python
import collections, functools, hashlib, json, os, re, subprocess, sys, unicodedata, html as H
DOC = open("docs/state/32-strategie.md", encoding="utf-8").read()
REG = open("docs/state/30-registre-excellence.md", encoding="utf-8").read()
KW = json.load(open("docs/seo/keywords.json"))["keywords"]
R25J = json.load(open("docs/state/25-keywords-en-attente.json", encoding="utf-8"))
ATT = {x["query"]: x for x in R25J["en_attente_de_page"]}
# requêtes déjà suivies qu'une page servie porte en attendant une page de 1.4, et requêtes mesurées sans page
ATTEND, SANS = {x["query"]: x for x in R25J["a_deplacer_a_la_creation"]}, {x["query"]: x for x in R25J["sans_page"]}
R31 = open("docs/state/31-recos-ahrefs-semrush.md", encoding="utf-8").read()
S45 = open("docs/seo/table-requetes-par-page.csv", encoding="utf-8").read()
CARTE = open("docs/seo/carte-thematique-waimia.csv", encoding="utf-8").read()
CONV = open("src/data/conversion.ts", encoding="utf-8").read()
SITECFG = open("src/site.config.ts", encoding="utf-8").read()
PRICING = open("src/data/pricing.ts", encoding="utf-8").read()
LANDING = open("src/lib/templates/landing.ts", encoding="utf-8").read()
LEADCAP = open("packages/papier/kit-v15/blocs.mjs", encoding="utf-8").read()
REF = json.load(open("scripts/data/entrants-contextuels-reference.json"))
DEPUB = open("src/data/depublished.ts", encoding="utf-8").read()
TAXO = open("src/data/taxonomies.ts", encoding="utf-8").read()
MESH = open("src/lib/internal-mesh.ts", encoding="utf-8").read()
R25 = open("docs/state/25-reponses-simon-2026-12-07.md", encoding="utf-8").read()
GSC = json.load(open("docs/seo/data/2026-W50/gsc-performance.json"))["periods"]["last28"]["byPageQuery"]
GSC51 = json.load(open("docs/seo/data/2026-W51/gsc-performance.json"))["periods"]["last28"]["byPageQuery"]
COMMIT52 = "d0477ebd"
def releve52(nom, date):
    # relevé W52 du 23/12/2026 : chaque collecte de la semaine réécrit le dossier (W48 et W51 l'ont été trois fois) ; le fichier est lu s'il porte
    # encore cette date, sinon au commit qui l'a posé ; aucun des deux : le script s'arrête, il ne mesure jamais un autre relevé
    f = f"docs/seo/data/2026-W52/{nom}"
    try:
        d = json.load(open(f, encoding="utf-8"))
    except (OSError, ValueError):
        d = {}
    if d.get("generatedAt") != date:
        r = subprocess.run(["git", "show", f"{COMMIT52}:{f}"], capture_output=True, text=True)
        d = json.loads(r.stdout) if r.returncode == 0 else {}
    if d.get("generatedAt") != date:
        sys.exit(f"{f} du {date} introuvable, dans le dépôt comme au commit {COMMIT52}")
    return d
PERF52 = releve52("gsc-performance.json", "2026-12-23T06:44:54.010Z")["periods"]["last28"]
INDEX52 = releve52("gsc-index.json", "2026-12-23T06:54:15.103Z")["results"]
GSC52 = PERF52["byPageQuery"]
CAL = json.load(open("docs/seo/calendrier-editorial.json", encoding="utf-8"))["entries"]
LM = set(re.findall(r"^  ['\"]([a-z0-9-]+)['\"]: \{", CONV.split("export const LEAD_MAGNETS")[1].split("} as const")[0], re.M))
SECTIONS = set(os.listdir("src/sections"))
ETAPES = ("découverte", "considération", "décision", "après-vente/confiance", "hors funnel")
CTA_OK = {"découverte": r"LEAD:[a-z0-9-]+", "considération": r"AUDIT|APPEL15", "décision": r"CONTACT|TARIFS",
          "après-vente/confiance": r"AUDIT|APPEL15", "hors funnel": r"AUCUN"}
CODES = r"\b(AUDIT|APPEL15|CONTACT|TARIFS|LEAD|AUCUN|OFFRE_D30)\b"
KWQ = {x["query"]: x for x in KW}
HUB_CLAUDE = "/ressources/guides/claude-fonctionnalites-pme"
NOMBRES = {"zéro": 0, "une": 1, "deux": 2, "trois": 3, "quatre": 4, "cinq": 5, "six": 6, "sept": 7, "huit": 8, "neuf": 9, "dix": 10, "onze": 11, "douze": 12}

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
def couples(src=GSC):
    a = collections.defaultdict(lambda: [0, 0.0])
    for r in src:
        k = a[(pg(r["page"]), r["query"])]
        n = k[0] + r["impressions"]
        k[1] = (k[1] * k[0] + r["position"] * r["impressions"]) / n if n else 0
        k[0] = n
    return a
COUPLES = couples()
COUPLES51 = couples(GSC51)
COUPLES52 = couples(GSC52)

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
    s = re.sub(r"\be[ -]commer", "ecommer", "".join(ch for ch in s if not unicodedata.combining(ch)))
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
# pages qui servent leur propre maquette : leur texte et leur H1 sont dans packages/papier/textes, leur JSON n'en garde que le title, la description, les dates et la catégorie
DESSIN = dict(re.findall(r"'(/[^']+)': '([\w-]+)'", open("packages/papier/rend.mjs", encoding="utf-8").read().split("export const DESSINEES = {")[1].split("};")[0]))
def texte_papier(route):
    # page dessinée, ou page sans contenu dans src/content, montée par packages/papier (pageUnique) : son texte est dans packages/papier/textes
    if os.path.exists(f"packages/papier/textes/{DESSIN.get(route)}.mjs"):
        return open(f"packages/papier/textes/{DESSIN[route]}.mjs", encoding="utf-8").read()
    for part in REGR[route]["src"].split(" + "):
        f = "src/pages/" + part.strip()[2:]
        if part.strip().startswith("p:") and os.path.exists(f):
            m = re.search(r"pageUnique\('([\w-]+)'\)", open(f, encoding="utf-8").read())
            if m:
                return open(f"packages/papier/textes/{m.group(1)}.mjs", encoding="utf-8").read()
    return ""
def tete_papier(route):
    # title et H1 écrits dans ce texte ; une constante de src/data/pricing.ts, reprise sous un autre nom, y est remise en chiffres. None quand la page tire l'un ou l'autre d'un JSON
    t = texte_papier(route).replace("\\u00a0", " ")
    alias = {b or a: a for a, b in re.findall(r"\b([A-Z][A-Z_]{2,})(?:: ([A-Z]+))?(?= ?[,}])", t.split("export default")[0])}
    def lu(cle):
        m = re.search(rf"\b{cle}: (['\"`])((?:\\.|(?!\1).)*)\1", t)
        return m and re.sub(r"\$\{(\w+)\}", lambda x: next(iter(re.findall(rf"export const {alias.get(x.group(1))} = (\d+)", PRICING)), x.group(0)), m.group(2).replace("\\'", "'"))
    title, h1 = lu("title"), lu("h1")
    return {"title": title, "H1": h1} if title and h1 else None
def texte_source(route):
    if route not in _TXT:
        t = []
        for part in REGR[route]["src"].split(" + "):
            part = part.strip()
            if part.startswith("c:") and os.path.exists("src/content/" + part[2:]):
                d = json.load(open("src/content/" + part[2:]))
                t += chaines({k: v for k, v in d.items() if "itle" in k or "escription" in k} if route in DESSIN and texte_papier(route) else d)
            elif part.startswith("p:") and os.path.exists("src/pages/" + part[2:]):
                a = open("src/pages/" + part[2:], encoding="utf-8").read()
                a = re.sub(r"^---.*?\n---", " ", a, count=1, flags=re.S)
                t.append(re.sub(r'(href|src|class|id)="[^"]*"', " ", a))
                d = "src/data/pages/" + os.path.splitext(part[2:])[0].replace("/", "-") + ".json"
                if os.path.exists(d):
                    t += chaines(json.load(open(d)))
        t.append(texte_papier(route))
        _TXT[route] = set(nmots(" ".join(t)).split())
    return _TXT[route]
CLE_TITRE = re.compile(r"^(h[1-6]|q|question|titre|title|heading|label|name)(_fr|_html)?$")
@functools.lru_cache(maxsize=None)
def titres_source(route):
    # titres et questions que la page affiche : champs de titre de son JSON, balises h2 à h4 de sa prose ; sur une page dessinée, ceux de son texte
    out, tp = [], texte_papier(route)
    def lire(o, cle=""):
        if isinstance(o, dict):
            for k, v in o.items():
                lire(v, k)
        elif isinstance(o, list):
            for v in o:
                lire(v, cle)
        elif isinstance(o, str) and not cle.endswith("_en"):
            out.extend(re.findall(r"<h[2-4][^>]*>(.*?)</h[2-4]>|<summary[^>]*>(.*?)</summary>", o, re.S))
            if CLE_TITRE.match(cle):
                out.append((o, ""))
    if tp:
        out += [(m[1], "") for m in re.findall(r"\b(?:h[1-6]|q|question|titre)\d?: (['\"`])((?:\\.|(?!\1).)*)\1", tp)]
    if route not in DESSIN:
        for part in [x.strip() for x in REGR[route]["src"].split(" + ")]:
            if part.startswith("c:") and os.path.exists("src/content/" + part[2:]):
                lire(json.load(open("src/content/" + part[2:], encoding="utf-8")))
    return [set(nmots(re.sub(r"<[^>]+>", " ", a or b)).split()) for a, b in out]
def repondue(q, route):
    # une question a sa réponse quand un titre de la page en porte tous les mots pleins
    return any(not manquent(q, w) for w in titres_source(route))
def manquent(q, w):
    # mots pleins de la requête absents de cet ensemble de mots, pluriel admis ; « intelligence artificielle » vaut « ia »
    w = w | {"ia"} if {"intelligence", "artificielle"} <= w else w
    return [k for k in pleins(q) if not (k in w or (k.endswith("s") and k[:-1] in w) or k + "s" in w)]

def rendu(doc, titre):
    # bloc lu dans le texte rendu (fonction visible, plus bas) : une ligne cachée au rendu n'est pas lue ; titre absent du rendu : bloc vide
    V = visible(corps(doc))
    return bloc(V, titre) if "\n" + titre in V else ""
def pages(doc):
    return lignes(rendu(doc, "### 1.3 "))
def ecrites(doc):
    # 2.2, première table : les requêtes arbitrées, seules écrites ici ; la page de toutes les autres est dans keywords.json
    return table_de(doc, "### 2.2 ", "Requête")
@functools.lru_cache(maxsize=8)
def requetes(doc):
    # [requête, volume, page, raison] pour chaque requête suivie : la ligne écrite en 2.2, sinon l'entrée de keywords.json (Q1 et V comparent les deux)
    e = ecrites(doc); vues = {tk(c[0]) for c in e}
    return e + [[f"`{q}`", "n.m." if k.get("volume") is None else str(k["volume"]), f"`{k.get('target') or '-'}`", "-"] for q, k in KWQ.items() if q not in vues]
@functools.lru_cache(maxsize=8)
def cibles(doc):
    c = collections.defaultdict(set)
    for r in requetes(doc):
        c[tk(r[0])].add(tk(r[2]))
    return c
def cible(doc, q):
    s = cibles(doc).get(q, set())
    return next(iter(s)) if len(s) == 1 else None
def aucune(doc):
    return {tk(r[0]) for r in table_de(doc, "### 2.4 ", "Page")}
def lots(doc):
    return {cellules(l)[0]: cellules(l) for l in rendu(doc, "### 6.2 ").splitlines() if re.match(r"^\| [LP]\d", l)}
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
    # (29-:79), ou top 10 à 10 impressions au moins sur toute requête (registre 5.7, seuil de ROUTINE.md)
    return p <= 10 and (q in KWQ or i >= 10)
def heritieres():
    return {heritiere(u) for (u, q), (i, p) in COUPLES.items() if u in REDIR and arme(q, i, p)}
def suivies(reg=REGR):
    return {u for (u, q), (i, p) in COUPLES.items() if u in reg and reg[u]["servie"] and p <= 10 and q in KWQ}
def protegees(reg=REGR):
    return sorted({p for p, v in reg.items() if v["servie"] and v["top"].startswith("oui")} | suivies(reg) | {"/services/integration-claude"} | heritieres())
def gelees():
    # page servie qui a eu un clic au relevé W52, ou qui hérite d'une page redirigée qui en avait un (section 0)
    c = collections.Counter()
    for r in PERF52["byPage"]:
        c[heritiere(pg(r["page"]))] += r["clicks"]
    return {p for p, n in c.items() if n and REGR.get(p, {}).get("servie")}
def table26(doc):
    b = bloc(doc, "### 2.6 ")
    return [tk(r[0]) for r in lignes(b[:b.index("Couples du top 10 qui")])]
def principale(p):
    L = [x for x in KW if x["target"] == p]
    return sorted(L, key=lambda x: (x.get("priority") or 9, -(x.get("volume") or 0)))[0]["query"] if L else None
@functools.lru_cache(maxsize=8)
def par_page(doc):
    p = collections.defaultdict(list)
    for r in requetes(doc):
        p[tk(r[2])].append((tk(r[0]), entier(r[1]) or 0))
    return p
def principale_calculee(doc, route):
    L = par_page(doc).get(route)
    if not L:
        return None
    if route.startswith("/implantations/"):
        v = "agence ia " + route.rsplit("/", 1)[1]
        if v in [q for q, _ in L]:
            return v
    return sorted(L, key=lambda x: (KWQ.get(x[0], {}).get("priority") or 9, -x[1]))[0][0]

STATUT_13 = {"oui": ("oui",), "noindex": ("non (noindex",), "hors sitemap": ("non (exclue", "non (listée")}
def P1(doc):
    # 1.3 = les pages servies, toutes et elles seules : une page fondue, redirigée ou non routée reste au registre, jamais ici
    vu, serv = collections.Counter(tk(r[0]) for r in pages(doc)), {p for p, v in REGR.items() if v["servie"]}
    e = ([f"{p} en double" for p, n in vu.items() if n > 1] + [f"{p} absente" for p in sorted(serv - set(vu))] + [f"{p} hors registre, ou non servie" for p in vu if p not in serv])
    return e + [f"{tk(r[0])} : « {r[2]} » en 1.3, registre {REGR[tk(r[0])]['ix'][:30]!r}" for r in pages(doc)
                if tk(r[0]) in serv and not REGR[tk(r[0])]["ix"].replace("\u00a0", " ").startswith(STATUT_13.get(r[2], ("?",)))]
def P2(doc):
    return [f"{tk(r[0])} : étape {r[3]!r}" for r in pages(doc) if r[3] not in ETAPES]
def categorie(route):
    for part in REGR[route]["src"].split(" + "):
        part = part.strip()
        if part.startswith("c:") and os.path.exists("src/content/" + part[2:]):
            d = json.load(open("src/content/" + part[2:]))
            return d.get("category") if isinstance(d, dict) else None
    return None
# D30 de R1 : actualités servies dont le JSON porte la catégorie « claude » ; elles seules ferment sur OFFRE_D30
D30 = {p for p, v in REGR.items() if v["servie"] and v["type"] == "actualité" and categorie(p) == "claude"}
def P4(doc):
    return [f"{tk(r[0])} : {r[4]} contraire à {r[3]}" for r in pages(doc) if r[3] in CTA_OK and not re.fullmatch(CTA_OK[r[3]], r[4])
            and not (r[4] == "OFFRE_D30" and tk(r[0]) in D30 and r[3] == "découverte")]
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
    # chaque requête suivie a une page, une seule, dans keywords.json ; une ligne de 2.2 dit la même et donne sa raison
    e = [f"« {q} » {n} fois en 2.2" for q, n in collections.Counter(tk(c[0]) for c in ecrites(doc)).items() if n > 1]
    e += [f"« {q} » deux fois dans keywords.json" for q, n in collections.Counter(k["query"] for k in KW).items() if n > 1] + [f"« {q} » sans page dans keywords.json" for q, k in KWQ.items() if not k.get("target")]
    for c in ecrites(doc):
        q, p = tk(c[0]), tk(c[2])
        e += [f"« {q} » : {p} en 2.2, keywords.json dit {KWQ.get(q, {}).get('target')}"] * (q in KWQ and KWQ[q].get("target") != p) + [f"« {q} » sans raison en 2.2"] * (len(c[3]) < 12)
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
    # pages qui répondent à la définition au relevé W52 sans être dans la table (base W50) : la liste écrite sous elle, et son nombre
    neuves = {heritiere(u) for (u, q), (i, p) in COUPLES52.items() if arme(q, i, p) and REGR.get(heritiere(u), {}).get("servie")} - set(pp)
    dites = set(re.findall(r"^- `(/[^`]+)` : « [^»]+ », [\d,]+, \d+ impressions? en W52", b, re.M))
    if dites != neuves:
        e.append(f"2.6, pages protégées au relevé W52 : {sorted(dites ^ neuves)}")
    for o, m in (("2.6", r"Au relevé W52 \([^)]*\), (\w+) pages de plus"), ("0", r"pages protégées\. (\w+) autres le deviennent au relevé W52")):
        if [NOMBRES.get(x.lower()) for x in re.findall(m, doc[:doc.index("\n## Annexe B")])] != [len(neuves)]:
            e.append(f"{o} : nombre de pages protégées au relevé W52 ({len(neuves)} mesurées)")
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
def Q7(doc):
    e = []
    # liste « sous le seuil » : couples du top 10 (position arrondie au dixième, 10 au plus) sur une requête suivie et sous 10 impressions,
    # regroupés par page et requête (fragments « # » fusionnés, section 0), écrits « page : « requête », position, N impression(s) »
    i = doc.index("Couples du top 10 sur une requête suivie et sous le seuil")
    ecrits = set(re.findall(r"^- `([^`]+)` : « ([^»]+) », ([\d,]+), (\d+) impression\(s\)$", doc[i:doc.index("\n### ", i)], re.M))
    attendus = {(u, q, f"{round(p, 1):g}".replace(".", ","), str(k)) for (u, q), (k, p) in COUPLES.items() if q in KWQ and round(p, 1) <= 10 and k < 10}
    e += [f"sous le seuil : {x} écrit, non mesuré" for x in sorted(ecrits - attendus)] + [f"sous le seuil : {x} mesuré, non écrit" for x in sorted(attendus - ecrits)]
    for (u, q), (i, p) in sorted(COUPLES.items()):
        if round(p, 1) <= 10 and q in KWQ and KWQ[q]["target"] == u and cible(doc, q) != u:
            e.append(f"« {q} » quitte {u} ({p:.1f}, {i} impr.)")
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
def volumes_colles(q):
    # volume écrit juste après la requête sur une ligne source : « q » (N…, « q » | N |, ,q,N, (CSV), q (N/…)
    qe = re.escape(q.lower())
    pats = [r"«\s*" + qe + r"\s*»\s*\((\d[\d\u202f\u00a0 ]*)(?=[,)])", r"«\s*" + qe + r"\s*»\s*\|\s*(\d[\d\u202f\u00a0 ]*)\s*\|",
            r"(?:^|,)" + qe + r",(\d+),", r"(?:^|[;,] ?)" + qe + r" \((\d+)/"]
    return {entier(m.group(1)) for l in SOURCES_VOL if q.lower() in l.lower() for p in pats for m in re.finditer(p, l.lower())}
def V(doc, kw=None):
    # volume écrit en 2.2 = volume prudent de keywords.json (les exports Ahrefs et Semrush sont hors du dépôt : le script ne les rejoue pas) ;
    # seule la marque reste hors du fichier ; un volume null est refusé quand une source du dépôt en colle un à la requête
    kw, e = kw or KWQ, []
    for c in ecrites(doc):
        q, v = tk(c[0]), c[1]
        if q not in kw:
            e += [f"« {q} » : hors de keywords.json sans être la marque, ou avec un volume"] * (not c[3].startswith("requête de marque") or v != "n.m.")
            continue
        att = kw[q].get("volume")
        e += [f"« {q} » : {v} au lieu de {att} (keywords.json)"] * (v != ("n.m." if att is None else v if entier(v) == att else None))
    return e + [f"« {q} » : sans volume dans keywords.json, mais une source lui donne {sorted(volumes_colles(q))}" for q, k in kw.items() if k.get("volume") is None and volumes_colles(q)]
def a_ecrire(doc):
    # 2.2, seconde table : (page, requête) -> mots dits absents du texte de la page
    return {(tk(c[0]), q): set(m.split(", ")) for c in table_de(doc, "### 2.2 ", "Page") for q, m in re.findall(r"« ([^»]+) » \(([^)]*)\)", c[2])}
def W(doc):
    # un mot plein d'une requête absent du texte de sa page est écrit en 2.2 ; l'inverse, une ligne dont le mot est arrivé depuis, est périmé sans être faux
    dit = a_ecrire(doc)
    e = [f"« {q} » : {sorted(a)} absents de {k['target']}, sans ligne en 2.2" for q, k in KWQ.items() if k.get("target") in REGR
         and (a := set(manquent(q, texte_source(k["target"]))) - dit.get((k["target"], q), set()))]
    return e + [f"2.2 : « {q} » n'est pas à {p}" for p, q in dit if KWQ.get(q, {}).get("target") != p]
def L(doc):
    # chaque lot attend les instruments (L0), et aucun ne dépend d'un lot absent ni, de proche en proche, de lui-même
    lt = lots(doc)
    e = [f"{k} ne dépend pas de L0" for k, c in lt.items() if k != "L0" and "L0" not in re.findall(r"[LP]\d+[a-z]?", c[1])]
    return e + [f"{k} dépend de lui-même" for k in lt if k in aval(lt, k)]
def M(doc):
    sous = {p for p, n in REF["pages"].items() if n < REF["seuil"]}
    t = lignes(bloc(doc, "### 4.3 "))
    e = [f"{p} absente de 4.3" for p in sorted(sous - {tk(r[0]) for r in t})]
    for r in t:
        p, src = tk(r[0]), re.findall(r"`([^`]+)`", r[2])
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
    # comptes écrits = comptes mesurés
    e, c, n22 = [], corps(doc), len(ecrites(doc))
    dit = lambda x, quoi: e.append(quoi) if x not in c else None
    dit(f"### 2.2 Requêtes arbitrées ({n22} lignes)", f"en-tête 2.2 : {n22} lignes")
    dit(f"{len(KW) + 1} requêtes attribuées ({len(KW)} de `keywords.json`, 1 hors du fichier : la marque)", f"section 0 : {len(KW)} requêtes dans keywords.json")
    nix, nns = sum(1 for v in REGR.values() if v["servie"] and v["ix"].startswith("oui")), sum(1 for v in REGR.values() if v["ix"].startswith("non (non servie"))
    dit(f"{len(REGR)} routes au registre, dont {nix} indexables et {nns} non servies", f"section 0 : {len(REGR)} routes, {nix} indexables, {nns} non servies mesurées")
    dit(f"Le site sert {len(pages(doc))} pages, dont {nix} que Google peut classer", f"en bref : {len(pages(doc))} pages servies, {nix} indexables mesurées")
    # 25- : les requêtes d'une page à décider n'ont pas encore de page ; celles qu'une page servie porte en attendant sont à elle
    dit(f"{len(ATT)} requêtes en attente de leur page", f"section 0 : {len(ATT)} requêtes en attente de page mesurées")
    e += [f"« {tk(x[0])} » en attente de page et déjà en 2.2" for x in ecrites(doc) if tk(x[0]) in ATT]
    e += [f"« {q} » en attente de page et déjà dans keywords.json" for q in ATT if q in KWQ] + [f"« {q} » dite sans page en 25-, et dans keywords.json" for q in SANS if q in KWQ]
    e += [f"25- : « {q} » n'est pas à {x['from']}" for q, x in ATTEND.items() if KWQ.get(q, {}).get("target") != x["from"]]
    # 2.4 : les pages indexables qu'aucune requête ne vise, toutes et elles seules, chacune avec sa raison
    n24, vises = table_de(doc, "### 2.4 ", "Page"), {k["target"] for k in KW}
    sans = {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui") and p not in vises}
    e += [f"2.4 : {p} écrite, visée par keywords.json ou hors index" for p in sorted({tk(r[0]) for r in n24} - sans)] + [f"2.4 : {p} absente" for p in sorted(sans - {tk(r[0]) for r in n24})]
    e += [f"2.4 : {tk(r[0])} sans raison" for r in n24 if len(r[1]) < 8]
    dit(f"### 2.4 Pages indexables sans requête ({len(n24)})", "en-tête 2.4")
    n12 = lignes(bloc(doc, "### 1.2 "))
    dit(f"celle de son type ({len(n12)} pages)", f"en-tête 1.2 : {len(n12)} exceptions")
    dit(f"### 1.3 Place de chaque page ({len(pages(doc))} lignes)", f"en-tête 1.3 : {len(pages(doc))} lignes")
    dit(f"### 2.6 Pages protégées ({len(protegees())})", f"en-tête 2.6 : {len(protegees())} pages")
    typ, intro = {v["type"] for v in REGR.values() if not v["type"].startswith("fichier non routé")}, c.split("\n## ")[0]
    e += [f"introduction : registre de {len(REGR)} lignes et {len(typ)} types"] * (f"({len(REGR)} lignes, {len(typ)} types et les fichiers non routés)" not in intro)
    return e + [f"introduction : {len(KW)} requêtes de keywords.json"] * (not re.search(rf"\({len(KW)} requêtes au \d\d/\d\d\)", intro))
def prix_canoniques():
    p = {int(x) for x in re.findall(r"_EUR\s*=\s*(\d+)", PRICING)} | {int(x) for x in re.findall(r"\bprice:\s*(\d+)", PRICING)}
    for liste in re.findall(r"_EUR\s*=\s*\[([\d,\s]+)\]", PRICING):
        p |= {int(x) for x in re.findall(r"\d+", liste)}
    objet = re.search(r"WEB_PRICING_EUR = \{(.*?)\n\}", PRICING, re.S)
    return p | {int(x) for x in re.findall(r":\s*(\d+)", re.sub(r"/\*.*?\*/", "", objet.group(1), flags=re.S))}
# 24/12/2026 : montants décidés par Simon qu'une seule offre porte, chacun admis auprès de son mot seulement, même quand pricing.ts l'écrit (79 et 149 : l'entretien d'un site, et le
# site par abonnement ; 20, 10 et leur somme, 30 : HOSTING_INCLUDED_EUR, que prix_canoniques ne lit pas) ; montants remplacés ce jour-là, refusés partout ; montants de concurrents,
# admis sur une ligne qui les dit concurrents
DECIDES = {5000: r"boutique", 3000: r"applications? mobiles?", 79: r"\bsites?\b", 149: r"\bsites?\b", 20: r"Vercel", 10: r"base de données", 30: r"hébergement"}
ANCIENS = {1900: "", 2900: "", 3900: "", 4900: "", 7900: "", 16900: ""}
CONCURRENTS = {499, 990, 3900}
EUROS = re.compile(r"(\d[\d \u202f\u00a0]*)\s?€")
def prix_fautifs(doc, hors):
    e, canon = [], prix_canoniques()
    for l in hors.splitlines():
        cs = cellules(l) if l.startswith("|") else [l]
        for c in cs:
            ms = list(EUROS.finditer(c))
            for i, m in enumerate(ms):
                # le mot d'un montant se lit entre le montant d'avant et celui d'après ; dans une table, la première cellule de la ligne compte aussi
                v, autour = entier(m.group(1)), c[ms[i - 1].end() if i else 0:ms[i + 1].start() if i + 1 < len(ms) else len(c)]
                autour = (cs[0] + " " if l.startswith("|") else "") + autour
                if v in CONCURRENTS and "concurrent" in l:
                    continue
                if v in ANCIENS and re.search("(?i)" + ANCIENS[v], autour):
                    e.append(f"{v} € : prix remplacé le 24/12/2026")
                elif v in DECIDES and not re.search("(?i)" + DECIDES[v], autour):
                    e.append(f"{v} € : montant d'une autre offre")
                elif v not in canon and v not in DECIDES:
                    e.append(f"{v} € : montant sans source")
    return e
def A(doc):
    c, b, pg13, res = (lambda q: cible(doc, q)), corps(doc), {tk(r[0]): r for r in pages(doc)}, []
    vis = {t for ts in cibles(doc).values() for t in ts}
    toutes = [tk(r[0]) for r in requetes(doc)]
    lp = ordre(doc, "### 3.9 ")
    typ = lambda motif: [i for i, r in enumerate(lp) if motif in r[2]]
    lt = lots(doc)
    t3 = [t for l in chapitre(doc, "## 3. ").splitlines() if l.startswith("|") and l.count("|") >= 5 for t in re.findall(r"`([a-z0-9-]+)`", cellules(l)[2])]
    ok = lambda i, cond: res.append((i, bool(cond)))
    ok("A-D1", c("agence automatisation ia") == "/services/systemes-operationnels-ia")
    ok("A-D2", c("agence ia") == "/" and "/agence-ia" not in pg13 and "/agence-ia" not in vis)
    ok("A-D3", c("formation ia") == "/formations")
    ok("A-D4", pg13["/secteurs/agence"][3] == "décision" and REGR["/secteurs/agence"]["ix"].startswith("oui") and c("création site internet marque blanche") == "/secteurs/agence")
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
    option = {entier(m) for m in re.findall(r"(\d[\d   ]*)\s?€", " ".join(l13))}
    ok("A-D11", not prix_fautifs(doc, hors) and option <= {19, 49} and (not option or ("Option à évaluer dans ce lot, pas une décision de Simon" in l13[2] and "proposition de Claude" in l13[2] and "25-reponses-simon-2026-12-07.md:49" in l13[2])))
    ok("A-D12", all("jamais envoy" in l or "hors périmètre" in l for l in b.splitlines() if "S57" in l) and "désaveu" not in chapitre(doc, "## 7. ").lower())
    ok("A-D13", c("publicité chatgpt") == "/ressources/guides/publicite-chatgpt")
    ok("A-D14", "/services/seo-geo-contenu" in vis and "/services/referencement-ia" in vis)
    ok("A-D15", not [q for q in toutes if "no code" in q or "airtable" in q])
    ok("A-D16", not [q for q in toutes if norm(q).startswith("systeme") or q.startswith("système")])
    ok("A-D17", "siège à Bordeaux" in b and "basé à Montpellier" not in b)
    ok("A-D18", all(pg13[p][3] == "décision" and pg13[p][4] == "CONTACT" for p, v in REGR.items() if v["type"] == "formation" and v["servie"]))
    ok("A-D19", "/contact?offer=audit-ia-pme&intent=audit" in b and "'/contact?offer=audit-ia-pme&intent=audit'" in CONV)
    ok("A-D20", "/ressources/templates-n8n" in vis)
    ok("A-D21", c("agence ia marketing") == c("ia marketing") == "/services/ia-marketing" and "« marketing digital sans IA » (Q22) y reste" in lt.get("P1", [""] * 3)[2]
       and "retirer « marketing digital sans IA »" not in b and "marketing digital sans IA" in open("src/content/services/ia-marketing.json", encoding="utf-8").read())
    ok("A-D22", all(p in aucune(doc) and p not in vis for p in ("/ressources/outils", "/ressources/comparatifs", "/ressources/guides")))
    ok("A-D23", "market-cases" in [t for r in ordre(doc, "### 3.5 ") for t in r[2]])
    ok("A-D24", c("claude enterprise") == "/services/licences-claude-team-enterprise")
    ok("A-D25", c("agent vocal ia") == "/services/agent-vocal-ia")
    ok("A-D26", "/ressources/comparatifs/logiciel-gestion-chantier-btp" in vis)
    ok("A-D27", "L0" in lt and "src/lib/templates/landing.ts" in lt["L0"][4] and "src/data/page-recipes.json" in lt["L0"][4])
    ok("A-D28", not [t for t in t3 if t.startswith("testimonial")])
    th = [r for r in lignes(bloc(doc, "### 2.4 ")) if tk(r[0]) == "/secteurs/therapeutes"]
    ok("A-D29", "/secteurs/therapeutes" not in vis and th and "D12" in th[0][1] and "Q1" in th[0][1] and "therapeutes` passe en `seo.noindex" not in doc.split("\n## Annexe B")[0]
       and not [l for l in bloc(doc, "### 8.2 ").splitlines() if l.startswith("| ") and "therapeute" in nmots(l)])
    ok("A-D30", "restent au catalogue" not in bloc(doc, "### 3.17 ") and "#385" in bloc(doc, "### 3.17 "))
    ok("A-D31", c("claude team") == c("claude pro") == HUB_CLAUDE and c("claude teams plan") == "/blog/claude-pro-vs-team"
       and not REGR["/blog/claude-max-ou-team-petite-equipe"]["servie"])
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
    ok("A-D36", act and "(D30 de R1)" in act[0] and offre in act[0] and "`OFFRE_D30`" in act[0] and "D30" in bloc(doc, "### 3.12 ") and offre in bloc(doc, "### 3.12 ")
       and "`OFFRE_D30`" in bloc(doc, "### 3.12 ") and any(f"{n} pages au 25/12/2026" in l for l in chapitre(doc, "## Annexe A").splitlines() if l.startswith("| A-D36 |") for n, v in NOMBRES.items() if v == len(D30)) and "`OFFRE_D30`" in lots(doc).get("L3", ["", "", ""])[2]
       and not [l for l in chapitre(doc, "## 7. ").splitlines() if l.startswith("| ") and "D30" in l])
    capture = re.findall(r"\['(\w+)', '[^']+', '\w+', '\w+', ([01])\]", LEADCAP.split("export const formulaire", 1)[-1].split("]],")[0] + "]")
    ok("A-D37", capture == [("email", "1"), ("entreprise", "0")] and "trois champs" not in bloc(doc, "### 3.16 ") and "D31" in chapitre(doc, "## 0. "))
    ok("A-D38", "Umami" in chapitre(doc, "## 0. "))
    r36b = [r for r in ordre(doc, "### 3.6 ") if r[1] == "Preuve"]
    ok("A-D39", r36b and all(v in r36b[0][3] for v in ("Toulouse", "Lyon", "Paris", "Q33")) and "Q33" in lt.get("P2", [""] * 3)[2])
    ok("A-D40", all(x in lt.get("L7a", [""] * 3)[2] for x in ("J+3", "`/api/lead-magnet`", "`RELANCE_SECRET`", "relecture du texte par Simon")) and "J+3" not in " ".join(lt.get("L7c", [])) and "J+3" not in chapitre(doc, "## 7. "))
    ok("A-D41", "décision 5 du 14/10" in lt.get("P2", [""] * 3)[2])
    ok("A-D42", N(doc) == [])
    ok("A-D43", not re.search(r"(?i)semrush|ahrefs", chapitre(doc, "## 7. ")))
    ok("A-D44", all(x in l13[2] for x in ("D23 de R1", "`/ressources/guides/choisir-agence-ia-pme`", "L13 ne crée pas de page")) and "une page, avec une grille" not in l13[2]
       and "sans note" in open("src/content/guides/choisir-agence-ia-pme.json", encoding="utf-8").read())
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
SILOS_MAG = dict(re.findall(r"^  ([a-z-]+): \{\n(?:.*\n)*?    leadMagnet: '([a-z0-9-]+)'", TAXO, re.M))
MESH_SILO = {r: t for r, t in re.findall(r"^  '(/[^']*)': \{[^\n]*topics: \['([a-z-]+)'", MESH, re.M)}
def bande_lead(o):
    # lead_magnet de la première lead-capture-band du JSON, dans l'ordre du document
    if isinstance(o, dict):
        if o.get("type") == "lead-capture-band" and o.get("lead_magnet"):
            return o["lead_magnet"]
        o = list(o.values())
    for v in (o if isinstance(o, list) else []):
        r = bande_lead(v)
        if r:
            return r
    return None
def cta_ressource(o):
    # ressource du premier cta-final qui mène à un outil ou au diagnostic (FREE_RESOURCE_HREF, src/lib/internal-mesh.ts:1204)
    if isinstance(o, dict):
        if o.get("type") == "cta-final":
            m = re.search(r"[\"'\\]/ressources/(outils|diagnostics)/([a-z0-9-]+)", json.dumps(o))
            if m:
                return m.group(2) if m.group(1) == "outils" else "diagnostic-" + m.group(2)
        o = list(o.values())
    for v in (o if isinstance(o, list) else []):
        r = cta_ressource(v)
        if r:
            return r
    return None
def magnet_attendu(route):
    v = REGR[route]
    for part in v["src"].split(" + "):
        part = part.strip()
        if part.startswith("c:") and os.path.exists("src/content/" + part[2:]):
            d = json.load(open("src/content/" + part[2:]))
            if isinstance(d, dict):
                if d.get("lead_magnet"):
                    return d["lead_magnet"]
                # bande déclarée et servie (le tunnel du silo ne s'ajoute qu'à une page sans ressource, src/lib/internal-mesh.ts)
                if bande_lead(d) or cta_ressource(d):
                    return bande_lead(d) or cta_ressource(d)
                slug = route.rsplit("/", 1)[1]
                if v["type"].startswith("outil") and slug in LM:
                    return slug
                silo = d.get("category") or MESH_SILO.get(route)
                return SILOS_MAG.get(silo) if silo else ("diagnostic-maturite-ia" if v["type"].startswith("hub") else None)
    slug = route.rsplit("/", 1)[1]
    if v["type"].startswith("outil") and slug in LM:
        return slug
    t = texte_papier(route)
    m = re.search(r"/ressources/(outils|diagnostics)/([a-z0-9-]+)", t[t.rfind("cloture"):]) if t else None  # la ressource que sa clôture cite
    if m:
        return ("diagnostic-" if m.group(1) == "diagnostics" else "") + m.group(2)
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
        att = x12.get(p) or (("découverte", "OFFRE_D30") if p in D30 else None) or (c11[r[1]][:2] if r[1] in c11 else None)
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
PREUVES = {"case-card-grid", "case-split", "metric-shift", "market-cases"}
VENDENT = {"3.1": (0,), "3.2": (0, 1, 2, 3, 4), "3.4": (0,), "3.6": (0,), "3.8": (0, 1)}  # tables soumises à « Preuve avant le milieu » (tête du chapitre 3), par ordre dans leur section
def rangs(c):
    n = [int(x) for x in re.findall(r"\d+", c)]
    return list(range(n[0], n[-1] + 1))
def F3(doc):
    c11, x12, e = carte11(doc), exceptions12(doc), []
    for o in re.findall(r"^### (3\.\d+) ", chapitre(doc, "## 3. "), re.M):
        for k, t in enumerate(tables_ordre(doc, f"### {o} ")):
            r = [x for l in t for x in rangs(l[0])]
            if r != list(range(1, len(r) + 1)):
                e.append(f"{o}, table {k + 1} : rangs {r}")
            elif k in VENDENT.get(o, ()):
                p = next((rangs(l[0])[0] for l in t if PREUVES & set(re.findall(r"`([a-z0-9-]+)`", l[2]))), len(r))
                if p - 1 >= len(r) / 2:  # la formule de scripts/check-page-rhythm.mjs, rangs comptés depuis 1
                    e.append(f"{o}, table {k + 1} : première preuve au rang {p} sur {len(r)}")
    par = collections.defaultdict(lambda: [set(), set()])
    for t, (et, cta, o) in c11.items():
        par[o][0].add(cta); par[o][1].add(cta)
    for p, (et, cta) in list(x12.items()) + [(p, ("découverte", "OFFRE_D30")) for p in sorted(D30)]:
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
    for p, (et, cta) in list(x12.items()) + [(p, ("découverte", "OFFRE_D30")) for p in sorted(D30)]:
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
# --- Classe G : positions, impressions et comptes recalculés depuis GSC (W52 ; W50 pour les pages protégées ; tout relevé qu'une ligne écrit) et 1.3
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
    pages_ |= {p for c in (COUPLES, COUPLES51, COUPLES52) for (p, q) in c if p.rsplit("/", 1)[-1] in slugs}
    if re.search(r"l'accueil", l):
        pages_.add("/")
    reqs = {b for b in bt if not b.startswith("/") and b not in slugs and ":" not in b
            and not re.search(r"\.(ts|md|json|astro|mjs|py|csv|tsv|txt)$", b)} | set(re.findall(r"«\s*([^«»]+?)\s*»", l))
    return pages_, reqs
RELEVES = {w: [(p, q, i, ps) for (p, q), (i, ps) in c.items()] + [(pg(r["page"]), r["query"], r["impressions"], r["position"]) for r in g]
           for w, c, g in (("W50", COUPLES, GSC), ("W51", COUPLES51, GSC51), ("W52", COUPLES52, GSC52))}
def releves(l, sec):
    # relevés admis pour les nombres d'une ligne : ceux qu'elle écrit ; à défaut W50 en 2.6 et sur les lignes « top 10 » de 2.2, base des
    # pages protégées, et W52 ailleurs
    return [w for w in RELEVES if w in l] or (["W50"] if sec == "2.6" or (sec == "2.2" and "top 10" in l) else ["W52"])
def explique(l, sec, pos=None, imp=None, entier=False):
    pages_, reqs = candidats(l)
    if not pages_ and not reqs:
        return False
    reqs = {nmots(q) for q in reqs}
    for p, q, i, ps in [x for w in releves(l, sec) for x in RELEVES[w]]:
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
    e, sec = [], None
    for n, l in lignes_corps(doc):
        s = re.match(r"#{2,3} (\d+(?:\.\d+)?)[ .]", l)
        sec = s.group(1) if s else sec
        vus = set()
        # paires (position, impressions) : « position moyenne X, N impressions », « (X, N) », « X, N impression(s) », « X avec N impressions »
        for m in re.finditer(r"(?<![\d,])(\d+(?:,\d)?)(?:,| avec)\s+(\d+)(?: impressions?(?:\(s\))?)?(?=\)|,|\s|$)", l):
            if not (m.group(0).endswith(("impression", "impressions", "impression(s)")) or l[m.end():m.end() + 1] == ")" or "impression" in l[m.end():m.end() + 14]):
                continue
            x, i = m.group(1), int(m.group(2))
            if "," not in x and int(x) > 100:
                continue
            ok_ = explique(l, sec, dec(x), i, entier="," not in x)
            vus |= {m.start(1), m.start(2)}
            if not ok_:
                e.append(f"l.{n} : ({x}, {i}) sans couple GSC nommé sur la ligne")
        # positions seules : nombre décimal à un chiffre après la virgule ; un pourcentage n'en est pas une (PC lui demande sa période ou sa source)
        for m in re.finditer(r"(?<![\d,.])(\d{1,2},\d)(?![\d])(?!\s?%)", l):
            if m.start(1) in vus:
                continue
            if not explique(l, sec, dec(m.group(1))):
                e.append(f"l.{n} : position {m.group(1)} sans couple GSC nommé sur la ligne")
        # impressions seules
        for m in re.finditer(r"(?<![\d,])(\d+) impressions?", l):
            if m.start(1) in vus or SEUIL_IMP.search(l[:m.start(1)][-8:]):
                continue
            if not explique(l, sec, None, int(m.group(1))):
                e.append(f"l.{n} : {m.group(1)} impressions sans couple GSC nommé sur la ligne")
    # couples du top 10 d'une URL d'origine
    for n, l in lignes_corps(doc):
        m = re.search(r"URL d'origine `([^`]+)`.*?\((\d+) couples à 10 impressions au moins\)", l)
        if m:
            k = sum(1 for (p, q), (i, ps) in COUPLES.items() if p == m.group(1) and i >= 10 and ps <= 10)
            if k != int(m.group(2)):
                e.append(f"l.{n} : {m.group(2)} couples écrits, {k} mesurés")
    # comptes par étape de 1.1, recalculés depuis 1.3
    m = re.search(r"Répartition des pages indexables : (.+?)\. Pages servies : (.+?)\.", bloc(doc, "### 1.1 "))
    if not m:
        e.append("1.1 : répartition par étape absente")
    else:
        ix = collections.Counter(r[3] for r in pages(doc) if r[2].startswith("oui"))
        tout = collections.Counter(r[3] for r in pages(doc))
        for txt, cpt, nom in ((m.group(1), ix, "indexables"), (m.group(2), tout, "servies")):
            ecrit = {et: int(v) for et, v in re.findall(r"([a-zéè/ -]+?) (\d+)(?:,|$)", txt.replace(", ", ","))}
            ecrit = {k.strip(", "): v for k, v in ecrit.items()}
            if ecrit != dict(cpt):
                e.append(f"1.1 : répartition {nom} écrite {ecrit} ≠ 1.3 {dict(cpt)}")
    return e
# 4.1 : silos, piliers, money pages, guides et lead magnets égaux à la source
SILOS_DEF = {s: dict(re.findall(r"    (pillar|guide|leadMagnet): '([^']+)'", b)) for s, b in re.findall(r"^  ([a-z-]+): \{\n((?:    .*\n)+?)  \},", TAXO.split("export const SILOS")[1].split("} as const")[0] + "\n", re.M)}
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
        att = [d["pillar"], money, d.get("guide", "aucun"), d["leadMagnet"]]
        ecr = [tk(x) for x in c[1:5]]
        if ecr != att:
            e.append(f"4.1 : {s} écrit {ecr} ≠ source {att}")
    e += [f"4.1 : silo {s} absent" for s in sorted(set(SILOS_DEF) - vus)]
    return e
def M43(doc):
    return [f"4.3 : {tk(r[0])} écrit {r[1]} sources ≠ référence {REF['pages'].get(tk(r[0]))}"
            for r in lignes(bloc(doc, "### 4.3 ")) if not r[1].isdigit() or int(r[1]) != REF["pages"].get(tk(r[0]), -1)]
# --- Classe D : section 7 purgée
GENERIQUES = set("quel quelle quels quelles est peux tu faire puis je chacun sous dans cet ordre une fois liste jour faut il on doit prix montant combien".split())
REPONSES = [(f, n, l) for f in ("docs/state/25-reponses-simon-2026-12-07.md", "docs/state/26-reponses-simon-2026-12-10.md")
            for n, l in enumerate(open(f, encoding="utf-8").read().splitlines(), 1) if re.match(r"\s*- ", l)]
NATURES = {"montant", "accord client", "relecture de PR", "geste dans un compte", "décision de Simon"}
def N(doc, src=None):
    e, dec = [], [{w for w in nmots(l).split() if len(w) > 4} for l in chapitre(doc, "## 7. ").splitlines() if l.startswith("| décision de Simon |")]
    # chaque point que 29- dit en attente de sa réponse partage deux mots au moins avec une ligne « décision de Simon »
    for l in (src or SOURCES)["29-"][0].splitlines():
        for x in l.partition(":")[2].split(" ; ") if l.startswith("- **Attendent encore sa réponse**") else []:
            if not any(len({w for w in nmots(x).split() if len(w) > 4} & k) >= 2 for k in dec):
                e.append(f"section 7 : « {x.strip()[:40]} », en attente en 29-, sans ligne")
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
        elif l.startswith("Exception"):
            e += [t for t in re.findall(r"`([a-z0-9]+(?:-[a-z0-9]+)+)`", l) if t not in SECTIONS]
    return e
def E(doc):
    return ["tiret cadratin"] * doc.count("\u2014")
SOURCE_RAISON = re.compile(r"\bQ\d+\b|\bD\d+ de R1\b|`[^`\s]+:\d+(?:-\d+)?`|\b\d\d-:\d+")
def prouve(txt):
    # « faite » : un extrait entre guillemets dont tous les mots pleins sont dans le texte source d'une page servie que la ligne nomme, ou une source écrite
    ps = [p for p in re.findall(r"`(/[^`*]*)`", txt) if REGR.get(p, {}).get("servie")]
    return bool(SOURCE_RAISON.search(txt)) or any(not manquent(x, texte_source(p)) for p in ps for x in re.findall(r"«\s*([^»]+?)\s*»", txt))
def R(doc, src=None):
    src = src or SOURCES
    cache = rendu_ok(doc, "6.2") + rendu_ok(doc, "6.3") + rendu_ok(doc, "6.4") + source_ok(src, ("31-", "25-"))
    forme = forme_table(bloc(doc, "### 6.2 "), "6.2", entete="Lot") + forme_table(bloc(doc, "### 6.3 "), "6.3", entete="Recommandation (31-)") + forme_table(bloc(doc, "### 6.4 "), "6.4", entete="Recommandation (31-)")
    t, t31, t25 = arbres(doc, src, ("31-", "25-"))
    if t is None or t31 is None or t25 is None:
        return cache + forme + [GFM_ECHEC]
    g62, e62, _ = table_gfm(t, "6.2", "Lot", (0,))
    g63, e63, _ = table_gfm(t, "6.3", "Recommandation (31-)", (0, 1, 3))
    g64, e64, _ = table_gfm(t, "6.4", "Recommandation (31-)", (0, 1, 2, 3))
    l31, e31 = lignes_31(t31)
    e31 += masques([t25], "25-", "la source")
    # 25- au relevé du 12/12 : un seul nœud html, « <lastmod> » (Q5) ; toute autre balise (« <span hidden> ») peut cacher une Qn au rendu (juge 14)
    e31 += sorted({"25- : nœud html dans la source" for n in noeuds(t25) if n["type"] == "html" and n["value"] not in ("<lastmod>",)})
    if cache or e62 or e63 or e64 or e31:
        return cache + forme + e62 + e63 + e64 + e31
    r25 = nt(texte(t25))
    chaines = lambda g: [[x["t"] for x in l] for l in g]
    faire = [c[0] for c in chaines(l31) if c[4] == "à faire"]
    t = chaines(g63)
    rendu63 = {cellules(l)[0]: cellules(l)[2:] for l in bloc(doc, "### 6.3 ").splitlines() if l.startswith("| ")}  # mêmes lignes, backticks gardés : l'adresse d'une page s'y lit
    have = {c[0] for c in t}
    # ligne « écartée » (29- §4 : déjà faite, à faire ou écartée) : raison non vide (colonne Action) et sourcée (Qn présente dans 25-, Dn de R1 ou citation fichier:ligne)
    raison = [f"{c[0][:40]} : {c[1]} sans raison sourcée" for c in t if c[1] == "écartée"
              and not (re.sub(r"[\W_]+", "", c[3]) and SOURCE_RAISON.search(c[3]) and all(re.search(rf"\bQ{q}\b", r25) for q in re.findall(r"\bQ(\d+)\b", c[3])))]
    # colonne Lot : « écartée », ou au moins un lot L<n> ou P<n>, chacun présent en 6.2 (« bloquée » rougit, 29- §4)
    lt = {c[0] for c in chaines(g62)}
    statut = [f"{c[0][:40]} : faite, sans preuve servie" for c in t if c[1] == "faite" and not prouve(" ".join(rendu63[c[0]]))]
    statut += [f"{c[0][:40]} : statut {c[1]!r}" for c in t if c[1] not in ("écartée", "faite")
              and not (re.findall(r"\b([LP]\d+[a-z]?)\b", c[1]) and all(x in lt for x in re.findall(r"\b([LP]\d+[a-z]?)\b", c[1])))]
    # 6.4 : chaque recommandation « à vérifier » de 31- (20), une ligne au libellé exact, statut final sourcé
    verif = [c[0] for c in chaines(l31) if c[4] == "à vérifier"]
    t4 = chaines(g64)
    rendu64 = {cellules(l)[0]: cellules(l) for l in bloc(doc, "### 6.4 ").splitlines() if l.startswith("| ")}
    n4 = collections.Counter(c[0] for c in t4)
    e4 = [f"6.4 : {f[:40]} écrite {n4[f]} fois" for f in verif if n4[f] != 1] + [f"6.4 : {c[0][:40]} hors des « à vérifier » de 31-" for c in t4 if c[0] not in verif]
    for c in t4:
        lots4 = re.findall(r"\b([LP]\d+[a-z]?)\b", c[2])
        sourcee = bool(SOURCE_RAISON.search(c[3])) and all(re.search(rf"\bQ{q}\b", r25) for q in re.findall(r"\bQ(\d+)\b", c[3]))
        if not ((c[1] == "écartée" and sourcee) or (c[1] == "faite" and prouve(rendu64.get(c[0], [""] * 4)[3])) or (c[1] == "à faire" and lots4 and all(x in lt for x in lots4))):
            e4.append(f"6.4 : {c[0][:40]} : statut {c[1]!r} sans preuve, lot ou source")
    e4 += [] if len(verif) == 20 else [f"{len(verif)} recommandations « à vérifier » au lieu de 20"]
    return forme + [f for f in faire if f not in have] + raison + statut + e4 + ([] if len(faire) == 15 else [f"{len(faire)} recommandations au lieu de 15"])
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
            if not ls and c[1] not in ("écartée", "faite"):
                sans.append(f"6.3 : {c[0][:40]} sans lot ni statut")
    return [f"section {r} absente" for r in sorted(refs - titres)] + [f"lot {x} absent" for x in sorted(cites - lt)] + sans
# --- Critères 22 et 23 de la section 5 (29-, section 8) : export GSC de la semaine (W52), base des sections 2.7 et 2.8
GPQ = PERF52
def cannibalisees(t13, reg):
    # page servie de 1.3 (lignes de l'arbre GFM) dont la requête principale reçoit des impressions sur une autre page servie (byPageQuery, requête exacte)
    qp = collections.defaultdict(collections.Counter)
    for r in GPQ["byPageQuery"]:
        qp[r["query"]][pg(r["page"])] += r["impressions"]
    srv = lambda u: u in reg and reg[u]["servie"]
    out = {}
    for r in t13:
        p, q = route(r[0]), r[5]["t"].strip("« »")
        if r[5]["t"] != "-" and srv(p):
            a = {u for u, i in qp.get(q, {}).items() if u != p and i > 0 and srv(u)}
            if a:
                out[p] = a
    return out
def compte_entete(doc, num):
    # en-tête « ### n.m … (N pages) » : une seule ligne, une seule mention « (N pages) »
    h = [l for l in doc.splitlines() if l.startswith(f"### {num} ")]
    c = re.findall(r"\((\d+) pages\)", h[0]) if len(h) == 1 else []
    return int(c[0]) if len(c) == 1 else None
# Texte rendu, émulé ligne à ligne (CommonMark 0.31, 4.4 à 4.6) : les lignes d'un commentaire, d'un bloc HTML de type 1 à 7 ou d'un bloc
# de code (clôturé ou indenté) deviennent vides. En cas de doute (type 7, code indenté), le bloc est supposé commencer : l'erreur possible fait rougir, jamais verdir.
BALISES6 = set("address article aside base basefont blockquote body caption center col colgroup dd details dialog dir div dl dt fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hr html iframe legend li link main menu menuitem nav noframes ol optgroup option p param search section summary table tbody td tfoot th thead title tr track ul".split())
HTML_FINS = ((re.compile(r"<(pre|script|style|textarea)(\s|>|$)", re.I), re.compile(r"</(pre|script|style|textarea)>", re.I)),
             (re.compile(r"<!--"), re.compile(r"-->")), (re.compile(r"<\?"), re.compile(r"\?>")),
             (re.compile(r"<!\[CDATA\["), re.compile(r"\]\]>")), (re.compile(r"<![A-Za-z]"), re.compile(r">")))
HTML7 = re.compile(r"(<[A-Za-z][A-Za-z0-9-]*(\s+[A-Za-z_:][\w.:-]*(\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s\"'=<>`]+))?)*\s*/?>|</[A-Za-z][A-Za-z0-9-]*\s*>)\s*$")
@functools.lru_cache(maxsize=16)
def visible(txt):
    L, out, k, texte = txt.split("\n"), [], 0, False
    while k < len(L):
        l = L[k].expandtabs(4); s = l.lstrip(" "); ind = len(l) - len(s); fin = None
        if ind <= 3:
            m = re.match(r"(`{3,}|~{3,})", s)
            if m:
                j = k + 1
                while j < len(L) and not re.fullmatch(r" {0,3}" + re.escape(m.group(1)[0]) + "{" + str(len(m.group(1))) + r",}\s*", L[j]):
                    j += 1
                fin = j
            for deb, fn in ([] if m else HTML_FINS):
                if deb.match(s):
                    j = k
                    while j < len(L) and not fn.search(L[j]):
                        j += 1
                    fin = j
                    break
            n6 = re.match(r"</?([A-Za-z][A-Za-z0-9-]*)(\s|/?>|$)", s)
            if fin is None and ((n6 and n6.group(1).lower() in BALISES6) or (not texte and HTML7.match(s))):
                j = k
                while j + 1 < len(L) and L[j + 1].strip():
                    j += 1
                fin = j
        elif not texte and s:
            j = k
            while j + 1 < len(L) and (not L[j + 1].strip() or len(L[j + 1].expandtabs(4)) - len(L[j + 1].expandtabs(4).lstrip(" ")) >= 4):
                j += 1
            fin = j
        if fin is not None:
            fin = min(fin, len(L) - 1)
            out += [""] * (fin - k + 1); k = fin + 1; texte = False
            continue
        out.append(L[k])
        texte = bool(s) and not re.match(r"(#{1,6}(\s|$)|\|)", s)
        k += 1
    return "\n".join(out)
TITRES = {"2.7": r"### 2\.7 Cannibalisation GSC, base W52 \(\d+ pages\)", "2.8": r"### 2\.8 Title et description pour le clic, base W52 \(\d+ pages\)",
          "6.3": r"### 6\.3 Rattachement des 15 recommandations « à faire »", "6.4": r"### 6\.4 Statut final des 20 recommandations « à vérifier »",
          "6.2": r"### 6\.2 Lots", "1.3": r"### 1\.3 Place de chaque page \(\d+ lignes\)"}
DETAILS = ("<details><summary>Table complète</summary>", "</details>")
CACHE = "titre ou table hors du rendu"
def rendu_ok(doc, num, permis=()):
    # une seule ligne de titre qui commence par le numéro, au libellé canonique, rendue ; aucun titre setext ; bloc identique, brut et rendu
    c = corps(doc); V = visible(c); vis = V.split("\n")
    brut = [l for l in c.split("\n") if re.match(rf" {{0,3}}#{{1,6}}[ \t]*{re.escape(num)}(?![0-9])", l)]
    setext = [k for k in range(len(vis) - 1) if re.match(rf" {{0,3}}{re.escape(num)}(?![0-9])", vis[k]) and re.fullmatch(r" {0,3}(=+|-+)[ \t]*", vis[k + 1])]
    ok = (len(brut) == 1 and re.fullmatch(TITRES[num], brut[0]) and brut[0] in vis and not setext
          and "\n".join("" if l in permis else l for l in bloc(c, f"### {num} ").split("\n")) == bloc(V, f"### {num} "))
    return [] if ok else [f"{num} : {CACHE}"]
FORME = "ligne hors de la forme de tableau"
SEPARATION = re.compile(r"\|( *:?-+:? *\|)+")
def donnees(b):
    # lignes de données lues par position : toutes les lignes « | » du bloc, sauf l'en-tête et la séparation (la forme garantit une seule table)
    return [cellules(l) for l in [l for l in b.splitlines() if l.startswith("| ")][2:]]
BALISE = "balise HTML dans une cellule"
def sans_balise(t):
    # aucune balise HTML hors code entre backticks : « < » suivi d'une lettre, de « / », « ! » ou « ? »
    return not re.search(r"<[A-Za-z/!?]", re.sub(r"`[^`]*`", "", t))
def forme_table(b, titre, route=False, entete="Page", permis=()):
    # forme GFM des tables lues par R, K et Z (table des promesses) : ce que le rendu met dans la table est ce que l'instrument lit
    L = ["" if l in permis else l for l in b.splitlines()]
    i = [k for k, l in enumerate(L) if l.startswith("| ")]
    mauvais = (not i or i != list(range(i[0], i[-1] + 1)) or L[i[0] - 1].strip() != ""
               or (i[-1] + 1 < len(L) and L[i[-1] + 1].strip() != "")
               or cellules(L[i[0]])[0] != entete
               or len(i) < 2 or not SEPARATION.fullmatch(L[i[0] + 1])
               or any(len(cellules(L[k])) != len(cellules(L[i[0]])) for k in i)
               or any("|" in l for k, l in enumerate(L) if k not in i)
               or any(re.search(r"\\\||&#0*124;|&#x0*7c;|&vert;|<!--|<table|<t[rdh][\s>]|^\s*(`{3}|~{3})", l, re.I) for l in L)
               or any(SEPARATION.fullmatch(L[k]) for k in i[2:])
               or any(re.match(r"\s*<", l) for l in L)
               or (route and any(not L[k].startswith("| `") for k in i[2:])))
    return ([f"{titre} : {FORME}"] if mauvais else []) + ([] if all(sans_balise(L[k]) for k in i) else [f"{titre} : {BALISE}"])
# sources hors de ce fichier lues par R (31-, 25-), K et Z (30- section 4, registre) : texte égal à son rendu, aucune balise dans les cellules lues
SOURCES = {"31-": (R31, (0, 4)), "25-": (R25, ()), "30- §4": (REG[REG.index("## 4. Pages"):REG.index("## 5. Constats")], (0, 1, 2, 5))}
# --- 33- et 29- §13 : maquettes validées (décision d'orchestration du 12/12) ; aide de rédaction, rien d'autre n'est promis
R33 = open("docs/state/33-refonte-visuelle.md", encoding="utf-8").read()
R29 = open("docs/state/29-goal-excellence-pages.md", encoding="utf-8").read()
SOURCES["33-"] = (R33, ())
SOURCES["29- §13"] = (R29[R29.index("\n## 13. "):], ())
# 59 types retirés de src/sections par la PR #385 (git ls-tree de cc95cea0^ moins cc95cea0, relevé du 12/12)
RETIRES = set("about-story-split agentic-terminal announcement-banner challenges-grid comparison-pricing-callout course-catalog-table cta-newsletter-footer cta-split-visual ecosystem-partners editorial-dingbat-rule faq-cta-aside feature-accordion feature-tabs gallery-masonry hero-asymmetric-grid hero-baseline-stats hero-capability-band hero-card-cover hero-centered-band hero-full-bleed hero-grid-12 hero-magazine-cover hero-numeral-cover hero-scope-minimap hero-social-proof hero-stack-rhythm hero-tech-signature hero-thin-media hero-trizone horizontal-showcase hover-reveal-words how-we-ship integrations-grid journey-steps learning-path-list manifesto-block media-bento media-swap-band newsletter-band off-proof operating-layer persona-attributes-grid photo-cluster pricing-single-highlight pricing-table pricing-toggle product-reel scroll-gallery stack-cards stat-counter statement-orbit team-bio-grid terminal-metrics-strip terminal-mockup terminal-table tier-pyramid-svg timeline-block timeline-horizontal tunnel-step-nav".split())
def maquettes(s29):
    # liste « Maquettes validées » de 29- §13 : nom de maquette -> lien de son canevas
    if "### Maquettes validées" not in s29:
        return None
    out = {}
    for l in s29[s29.index("### Maquettes validées"):].splitlines():
        m = re.match(r"^\| [^|]+? \| (https://claude\.ai/artifact/\w+) \| ([^|]+?) \|$", l)
        if m:
            out.update({n.strip(): m.group(1) for n in m.group(2).split(",")})
    return out
def MQ(doc, src=None):
    # chaque type de l'index 2.0 de 33- : une maquette de 29- §13 avec le lien de son canevas, ou « aucune » ; lot V présent au §4 de 33-,
    # pages témoins dans la colonne « Page témoin » de ce lot ; toute maquette de la liste rattachée ; §0 à §5 de 33- sans outillage retiré
    # ni type retiré par #385 (sauf sur une ligne qui cite #385) ; aucun tiret cadratin dans 33- ni dans 29- §13
    src = src or SOURCES
    s33, s29 = src["33-"][0], src["29- §13"][0]
    mq = maquettes(s29)
    if mq is None:
        return ["29- §13 : liste des maquettes validées absente"]
    c33 = s33[:s33.index("\n## Annexe A")]
    idx = c33[c33.index("### 2.0 Index"):c33.index("### 2.1 ")]
    v4 = {cellules(l)[0]: cellules(l) for l in c33[c33.index("\n## 4. Lots"):c33.index("\n## 5. ")].splitlines() if re.match(r"^\| V\d+ \|", l)}
    e, vus = [], set()
    for l in idx.splitlines():
        if not re.match(r"^\| 2\.\d+ \|", l):
            continue
        c = cellules(l)
        f, lot, cell = c[0], c[6], c[7]
        noms = re.findall(r"(?<![\w/-])[a-zéè0-9]+(?:-[a-zéè0-9]+)*-v\d+\b", cell)
        if not noms and not cell.startswith("aucune"):
            e.append(f"{f} : ni maquette ni « aucune »")
        for n in noms:
            if n not in mq:
                e.append(f"{f} : maquette {n} absente de 29- §13")
            elif mq[n] not in cell:
                e.append(f"{f} : lien du canevas de {n} absent")
            vus.add(n)
        v = re.match(r"(V\d+)\b", lot)
        if v and v.group(1) not in v4:
            e.append(f"{f} : lot {v.group(1)} absent du §4")
        elif v:
            e += [f"{f} : témoin {p} absent de la ligne {v.group(1)}" for p in re.findall(r"`(/[^`]*)`", lot) if f"`{p}`" not in v4[v.group(1)][4]]
        elif noms:
            e.append(f"{f} : maquette sans lot V")
    e += [f"maquette {n} rattachée à aucun type" for n in sorted(set(mq) - vus)]
    for k, l in enumerate(c33.splitlines(), 1):
        if re.search(r"DS Studio|/agence/design-system|/agence/ds-studio|démo au catalogue", l):
            e.append(f"33- l.{k} : outillage retiré cité")
        e += [f"33- l.{k} : {t} retiré" for t in sorted(set(re.findall(r"`([a-z0-9-]+)`", l)) & RETIRES) if "#385" not in l]
    e += ["33- ou 29- §13 : tiret cadratin"] * (s33.count("\u2014") + s29.count("\u2014"))
    return e
# 6.2, lignes L4 et P1 à P5 : le lot qui réécrit une page, d'après son type au registre
LOT_P = {"P1": "accueil|service|sous-service|landing page|tarifs|contact|page audit|formation", "P2": "secteur|implantation|cas |démonstration",
         "P3": "guide|comparatif|outil|diagnostic|autre", "P4": "billet|actualité"}
def lot_p(route):
    typ, seul = REGR.get(route, {}).get("type", ""), {"/services": "P1", "/formations": "P1", "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme": "L4"}
    return seul.get(route) or next((k for k, v in LOT_P.items() if re.match(v, typ)), "P5")
def CO(doc, cal=None):
    # 1.4, 6.1, 8.2, 8.3 et 8.5 contre le calendrier, keywords.json, 25- et les contenus servis
    e, S = [], [cellules(l)[0] for l in bloc(doc, "### 8.3 ").splitlines() if re.match(r"^\| [a-z]+ \| \d+ \|", l)]
    ouv = lambda p: REGR.get(p, {}).get("servie", False) and REGR[p]["ix"].startswith("oui")
    cal = {x["id"]: x for x in (CAL if cal is None else cal)}
    # 8.2 : des entrées du calendrier, chacune avec la page qui la prend, ou « aucune » pour un sujet sans page ; la routine en ouvre et en ferme sans toucher à ce document : une ligne
    # traitée depuis n'échoue pas, une idée neuve se lit dans le calendrier
    rows, n82 = table_de(doc, "### 8.2 ", "Sujet"), re.search(r"\((\d+)\)", bloc(doc, "### 8.2 ").splitlines()[1])
    e += [f"8.2 : {len(rows)} sujets écrits"] * (not n82 or int(n82.group(1)) != len(rows)) + [f"8.2 : {x} écrit {n} fois" for x, n in collections.Counter(tk(c[0]) for c in rows).items() if n > 1]
    for c in rows:
        i, p, x = tk(c[0]), tk(c[1]), cal.get(tk(c[0]))
        if not x:
            e.append(f"8.2 : {i} n'est pas une entrée du calendrier")
            continue
        att = x["urlCible"] if x["type"] in ("révision", "fusion") else "aucune"
        e += [f"8.2 : {i} : page {p}, le calendrier dit {att}"] * (p != att and x["statut"] in ("idée", "planifié"))
        e += [f"8.2 : {i} : page {p} ni servie ni indexable"] * (p != "aucune" and not ouv(p)) + [f"8.2 : {i} sans suite écrite"] * (len(c[2]) < 12)
    # une entrée active qui veut une page neuve : aucune page servie n'a déjà cette adresse, et sa requête n'est pas déjà à une page
    e += [f"calendrier : {i} veut une page neuve sur « {x['requeteCible']} », déjà à {KWQ[x['requeteCible']]['target']}" for i, x in cal.items()
          if x["statut"] in ("idée", "planifié") and x["type"] not in ("révision", "fusion") and x["requeteCible"] in KWQ]
    # 6.1 : les révisions datées du calendrier, avec la page, la semaine et le lot de la page
    rev = {i: x for i, x in cal.items() if x["type"] == "révision" and x["statut"] == "planifié"}
    co, lt = table_de(doc, "### 6.1 ", "Révision planifiée"), lots(doc)
    e += [f"6.1 : révision planifiée {i} ({rev[i]['urlCible']}) absente de la coordination" for i in sorted(set(rev) - {tk(c[0]) for c in co})]
    for c in co:
        i, page = tk(c[0]), (re.findall(r"`([^`]+)`", c[1]) or ["?"])[0]
        x = cal.get(i)
        if not x or x["type"] != "révision" or x["statut"] not in ("planifié", "publié", "mesuré"):
            e.append(f"6.1 : {i} n'est ni une révision planifiée ni une révision publiée du calendrier")
            continue
        e += [f"6.1 : {i} : page {page} ≠ {x['urlCible']}"] * (page != x["urlCible"]) + [f"6.1 : {i} : semaine {c[2]} ≠ {x['semainePrevue']}"] * (x["statut"] == "planifié" and c[2] != x["semainePrevue"])
        e += [f"6.1 : {i} : lot {c[3]}, qui n'est pas {lot_p(x['urlCible'])}, ou absent de 6.2"] * (c[3] != lot_p(x["urlCible"]) or c[3] not in lt)
    m = re.search(r"\*\*Coordination avec les révisions planifiées de la routine\*\*.*? : (\w+) révisions? planifiées?", bloc(doc, "### 6.1 "))
    e += [f"6.1 : {len(co)} révisions planifiées écrites"] * (not m or NOMBRES.get(m.group(1)) != len(co))
    # 8.3 : par silo, contenus servis, sans champ, autre clé, clusters, lead magnet et pièce jointe
    mes, kw = contenus_par_silo(), collections.Counter(k.get("cluster") for k in KW)
    e += [f"8.3 : silos {sorted(set(S) ^ set(SILOS_DEF))}"] * (set(S) != set(SILOS_DEF))
    for c in [cellules(l) for l in bloc(doc, "### 8.3 ").splitlines() if re.match(r"^\| [a-z]+ \| \d+ \|", l)]:
        s, m3 = c[0], mes[c[0]]
        e += [f"8.3 : {s} : {c[1:4]} écrits, {m3} mesurés"] * ([entier(x) for x in c[1:4]] != m3)
        e += [f"8.3 : {s} : cluster {cl} écrit {n} requêtes, {kw[cl]} mesurées" for cl, n in re.findall(r"`([^`]+)` \((\d+)\)", c[4]) if kw[cl] != int(n)]
        e += [f"8.3 : {s} : lead magnet {tk(c[5])} ≠ {SILOS_MAG.get(s)}"] * (tk(c[5]) != SILOS_MAG.get(s)) + [f"8.3 : {s} : pièce jointe « {c[6]} »"] * (c[6].startswith("oui") != PIECES.get(SILOS_MAG.get(s), False))
    ecrits = {cl for l in bloc(doc, "### 8.3 ").splitlines() if re.match(r"^\| [a-z]+ \| \d+ \|", l) for cl in re.findall(r"`([^`]+)` \(\d+\)", l)}
    e += [f"8.3 : cluster {c} de keywords.json absent" for c in sorted(set(kw) - ecrits)]
    tot, m83 = [sum(v[1] for v in mes.values()), sum(v[0] for v in mes.values())], re.search(r"(\d+) des (\d+) contenus servis n'ont pas de champ", bloc(doc, "### 8.3 "))
    e += [f"8.3 : {tot[0]} des {tot[1]} contenus servis sans champ mesurés"] * (not m83 or [int(x) for x in m83.groups()] != tot)
    # 8.5 : chaque question a une page servie et indexable ; le compte du titre et celui des réponses font les 90 questions relevées
    r85, n85 = table_de(doc, "### 8.5 ", "Silo"), re.search(r"\((\d+)\)", bloc(doc, "### 8.5 ").splitlines()[1])
    n, m85 = sum(len(re.findall(r"« [^»]+ »", c[2])) for c in r85), re.search(r"Sur les 90 relevées avant le 25/12/2026, (\d+) ont leur réponse", bloc(doc, "### 8.5 "))
    e += [f"8.5 : {n} questions écrites"] * (not n85 or int(n85.group(1)) != n or not m85 or int(m85.group(1)) != 90 - n)
    e += [f"8.5 : {c[0]} : page {c[1]} ni servie ni indexable, ou silo inconnu" for c in r85 if not ouv(tk(c[1])) or c[0] not in SILOS_DEF] + [f"8.5 : {p} écrite {k} fois pour un silo" for (s, p), k in collections.Counter((c[0], c[1]) for c in r85).items() if k > 1]
    # 1.4 : page à décider, absente du registre ; sa requête attend dans 25- ; title de 60 caractères au plus, méta de 160 au plus (plafonds de check:head et check:seo)
    crees = {tk(c[0]): c for c in lignes(bloc(doc, "### 1.4 "))}
    e += [f"25- : {p} n'est pas à décider en 1.4" for p in sorted({x["target"] for x in [*ATT.values(), *ATTEND.values()]} - set(crees))]
    for p, c in crees.items():
        q = tk(c[4])
        v = ATT[q].get("volume") if ATT.get(q, {}).get("target") == p else KWQ[q].get("volume") if ATTEND.get(q, {}).get("target") == p else None
        e += [f"1.4 : {p} est déjà au registre"] * (p in REGR) + [f"1.4 : « {q} » n'attend pas {p} en 25-, ou volume {c[9]} faux"] * (v is None or entier(c[9]) != v)
        e += [f"1.4 : title de {p} de {len(c[5])} caractères (60 au plus)"] * (len(c[5]) > 60) + [f"1.4 : méta de {p} de {len(c[7])} caractères (160 au plus)"] * (len(c[7]) > 160)
    return e
# 8.3 : à quel silo va chaque cluster de keywords.json ; pièce jointe de chaque lead magnet ; contenus servis de chaque silo : [contenus, sans lead_magnet, autre clé que celle du silo]
CLUSTERS = {"automatisation": ("automatisation", "automatisation-outils", "n8n", "make"), "agents": ("agents-ia", "agents", "service-client"), "claude": ("claude", "claude-agents"),
            "web": ("web",), "applications": ("application-metier",), "commercial": ("commercial", "automatisation-commerciale"), "acquisition": ("geo", "seo", "marketing"), "donnees": ("donnees",),
            "conseil": ("conseil", "audit", "agence", "secteurs"), "conformite": ("conformite", "conformité"), "formation": ("formation",), "studio": ("villes", "methode")}
PIECES = {k: "attachments:" in b for k, b in re.findall(r"^  ['\"]([a-z0-9-]+)['\"]: \{\n((?:    .*\n|     .*\n)+?)  \},", CONV.split("export const LEAD_MAGNETS")[1].split("} as const")[0], re.M)}
def contenus_par_silo():
    mes = collections.defaultdict(lambda: [0, 0, 0])
    for p, v in REGR.items():
        f = "src/content/" + v["src"].split(" + ")[0].strip()[2:]
        if v["servie"] and re.match("guide|comparatif|billet|actualité", v["type"]) and v["src"].startswith("c:") and os.path.exists(f):
            j = json.load(open(f, encoding="utf-8")); s = j.get("category")
            mes[s][0] += 1; mes[s][1] += not j.get("lead_magnet")
            mes[s][2] += bool(j.get("lead_magnet")) and j["lead_magnet"] != SILOS_MAG.get(s)
    return mes
def fusions():
    # pages fondues le 25/12/2026 : les redirections des blocs que src/data/depublished.ts leur réserve
    B = re.findall(r"// Fusions du 25/12/2026.*?\n(.*?)// Fin du bloc des fusions du 25/12/2026", DEPUB, re.S)
    F = dict(x for b in B for x in re.findall(r"'(/[^']+)':\s*'(/[^']+)'", b))
    F.update({"/services/" + a: "/services/" + c for b in B for a, c in re.findall(r"^\s*'?([a-z0-9-]+)'?: '([a-z0-9-]+)',", b, re.M)})
    return F
T26 = open("docs/state/26-indexation-a-demander.md", encoding="utf-8").read()
EN_ATTENTE = {"/blog/ia-agence-communication": "/secteurs/agence", "/blog/ia-cabinet-conseil": "/secteurs/conseil"}
def FU(doc, src=None):
    # 6.0 : les fusions écrites sont celles de src/data/depublished.ts ; une page fondue mène d'un seul saut à une page servie et indexable, et ne reste ni en 1.3, ni dans
    # keywords.json, ni dans les tables de pages ; les deux articles en attente sont encore servis, comme la page qui les reprendra ; les deux pages sur le référencement restent (A-D14)
    b, F, e = bloc(doc, "### 6.0 "), src or fusions(), []
    R = {**REDIR, **F}
    ok = {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui")}
    e += [f"6.0 : {p} redirigée vers {q}, ni servie ni indexable" for p, q in F.items() if q not in ok or q in R] + [f"6.0 : {p} redirigée et encore servie au registre" for p in F if REGR.get(p, {}).get("servie")]
    e += [f"keywords.json : « {q} » vise {k['target']}, page redirigée" for q, k in KWQ.items() if k.get("target") in R] + [f"6.0 : {p} part, contre A-D14" for p in ("/services/referencement-ia", "/services/seo-geo-contenu") if p in R]
    for titre, entete in (("### 1.2 ", "Page"), ("### 1.3 ", "Route"), ("### 2.4 ", "Page"), ("### 2.7 ", "Page"), ("### 2.8 ", "Page"), ("### 2.9 ", "Page à compléter"), ("### 4.3 ", "Page"), ("### 6.5 ", "Page gelée")):
        e += [f"{titre[4:7]} : {tk(c[0])}, page redirigée" for c in table_de(doc, titre, entete) if tk(c[0]) in R]
    e += [f"6.0 : {p} attend {q} : l'une des deux n'est plus servie" for p, q in EN_ATTENTE.items() if p not in ok or q not in ok] + [f"6.0 : {p} n'est plus dite en attente" for p in EN_ATTENTE if f"`{p}`" not in b]
    m, i = re.search(r"\| (\d+) : (\d+) au premier lot \([^|]*?\), (\d+) au second", b), re.search(r"L'index passe de (\d+) à (\d+) pages", b)
    e += [f"6.0 : {len(F)} pages fondues mesurées"] * (not m or int(m.group(1)) != len(F) or int(m.group(2)) + int(m.group(3)) != len(F))
    # l'index du soir = celui du matin, moins les pages fondues, plus la page ouverte ce jour-là ; il ne suit pas les pages que la routine ajoute ensuite
    e += ["6.0 : taille de l'index avant et après"] * (not i or int(i.group(2)) != int(i.group(1)) - len(F) + 1)
    return e
def IX(doc, src=None):
    # 26- : les adresses à demander à Google, dix par jour au plus, chacune une fois, servie et indexable ; une page que deux articles attendent (6.0), ou que L12 veut au premier jour, n'est
    # pas repoussée plus loin ; elle peut sortir de la liste, une fois lue
    t = src or T26
    J = [re.findall(r"^\| \d+ \| https://waimia\.com(/[^ |]*) \|", b, re.M) for b in re.split(r"(?m)^### Jour \d+$", t.split("\n## ")[0])[1:]]
    P, ok = [p for j in J for p in j], {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui")}
    e = ["26- : aucune adresse"] * (not P) + [f"26- : jour {i} : {len(j)} adresses" for i, j in enumerate(J, 1) if not 1 <= len(j) <= 10]
    e += [f"26- : {p} écrite {n} fois" for p, n in collections.Counter(P).items() if n > 1] + [f"26- : {p} ni servie ni indexable" for p in P if p not in ok]
    tot = [*EN_ATTENTE.values(), *re.findall(r"`(/[^`]+)` est du premier jour", lots(doc).get("L12", [""] * 3)[2])]
    return e + [f"26- : {p} repoussée après le jour 1" for p in tot if p in P and p not in J[0]]
def TB(doc, src=None):
    # tables bien formées de 32- et de 33- : chaque ligne a autant de cellules (barres non échappées) que l'en-tête ; le rendu GFM ignore
    # la cellule en trop et complète la cellule qui manque, sans erreur : une clause écrite dans la cellule en trop disparaît de la page lue
    src = src or SOURCES
    e = []
    for nom, txt in (("32-", doc[:doc.index("\n## Annexe B")]), ("33-", src["33-"][0])):
        ent, dans = None, False
        for l in txt.splitlines():
            if l.startswith("```"):
                dans = not dans
                ent = None
                continue
            if dans or not l.startswith("|"):
                ent = None
                continue
            c = [x for x in re.split(r"(?<!\\)\|", l.strip().strip("|"))]
            if ent is None:
                ent = (c[0].strip(), len(c), 0)
            elif ent[2] == 0:
                ent = (ent[0], ent[1], 1)
                if not all(re.fullmatch(r"\s*:?-+:?\s*", x) for x in c):
                    e.append(f"{nom} : table « {ent[0][:30]} » : deuxième ligne sans séparateur")
                elif len(c) != ent[1]:
                    e.append(f"{nom} : table « {ent[0][:30]} » : séparateur de {len(c)} cellules pour {ent[1]}")
            elif len(c) != ent[1]:
                e.append(f"{nom} : table « {ent[0][:30]} » : ligne « {c[0].strip()[:30]} » a {len(c)} cellules pour {ent[1]}")
    return e
def source_ok(src, noms):
    e = []
    for n in noms:
        x, col = src[n]
        if visible(x) != x:
            e.append(f"{n} : texte hors du rendu")
        if not all(sans_balise(c[k]) for l in x.splitlines() if l.startswith("| ") for c in [cellules(l)] for k in col if k < len(c)):
            e.append(f"{n} : {BALISE}")
    return e
# --- Lecture de R, K et Z sur l'arbre GFM du vrai analyseur (mdast-util-from-markdown 2.0.3, micromark-extension-gfm 3.0.0, mdast-util-gfm 3.1.0,
# node_modules du dépôt principal), par un sous-processus node qui sort l'arbre en JSON. Analyseur introuvable ou en échec : l'instrument échoue,
# il ne relit jamais le Markdown ligne à ligne. L'entrée est lue en octets puis décodée en une fois : décodée morceau par morceau, un caractère
# coupé entre deux morceaux du tube devenait « � » selon le découpage, et K a rougi une fois sur un témoin sain. L'émulation ligne à ligne (rendu_ok, forme_table, source_ok) reste en redondance : elle peut faire échouer, jamais remplacer.
def racine_commune():
    # dossier du dépôt principal, qui porte node_modules et les arbres de travail
    r = subprocess.run(["git", "rev-parse", "--path-format=absolute", "--git-common-dir"], capture_output=True, text=True)
    return os.path.dirname(r.stdout.strip()) if r.returncode == 0 else os.getcwd()
RACINE = racine_commune()
GFM_RACINE = os.path.join(RACINE, "node_modules/.pnpm")
GFM_JS = """
const R = process.argv[1];
const {fromMarkdown} = await import(R + "/mdast-util-from-markdown@2.0.3/node_modules/mdast-util-from-markdown/index.js");
const {gfm} = await import(R + "/micromark-extension-gfm@3.0.0/node_modules/micromark-extension-gfm/index.js");
const {gfmFromMarkdown} = await import(R + "/mdast-util-gfm@3.1.0/node_modules/mdast-util-gfm/index.js");
const morceaux = [];
for await (const c of process.stdin) morceaux.push(c);
const src = Buffer.concat(morceaux).toString("utf8");
const t = fromMarkdown(src, {extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()]});
const net = n => { const o = {type: n.type}; for (const k of ["value", "depth", "title", "url"]) if (n[k] !== undefined && n[k] !== null) o[k] = n[k]; if (n.children) o.children = n.children.map(net); return o; };
process.stdout.write(JSON.stringify(net(t)));
"""
GFM_ECHEC = "analyseur GFM introuvable ou en échec"
@functools.lru_cache(maxsize=8)
def arbre(txt, racine=GFM_RACINE):
    try:
        r = subprocess.run(["node", "--input-type=module", "-e", GFM_JS, racine], input=txt, capture_output=True, text=True, timeout=300)
        # caractère de remplacement absent de l'entrée et présent dans l'arbre : décodage fautif, l'instrument échoue
        return json.loads(r.stdout) if r.returncode == 0 and ("\ufffd" in txt or "\ufffd" not in r.stdout) else None
    except (OSError, ValueError, subprocess.SubprocessError):
        return None
PERMIS = ("text", "inlineCode", "emphasis", "strong", "link")
# définitions de lien et de note : jamais affichées telles quelles (une note non appelée ne l'est pas du tout) ; le parcours n'y descend pas,
# le texte rendu les ignore, et leur présence dans une section ou une source lue fait échouer l'instrument
MASQUES = ("footnoteDefinition", "definition")
def noeuds(n):
    yield n
    if n["type"] not in MASQUES:
        for c in n.get("children", []):
            yield from noeuds(c)
def masques(t, nom, ou):
    return [f"{nom} : nœud {x} dans {ou}" for x in sorted({n["type"] for x in t for n in noeuds(x) if n["type"] in MASQUES})]
def nt(s):
    # normalisation avant toute comparaison : NFKC, caractères de format retirés (espace sans chasse comprise), tout blanc réduit à une espace
    s = "".join(c for c in unicodedata.normalize("NFKC", s) if unicodedata.category(c) != "Cf")
    return re.sub(r"\s+", " ", s).strip()
def texte(n):
    # texte rendu : valeurs des nœuds text, code inline entre backticks (valeur sans espaces de bord) ; html, attributs et définitions exclus
    if n["type"] in MASQUES:
        return ""
    if n["type"] == "text":
        return n["value"]
    if n["type"] == "inlineCode":
        return "`" + n["value"].strip() + "`"
    return "".join(texte(c) for c in n.get("children", []))
def refuses(n):
    # nœuds refusés sous n : tout type hors text, inlineCode, emphasis, strong, link ; un link qui porte un titre
    return {("link titré" if c["type"] == "link" else c["type"]) for c in list(noeuds(n))[1:] if c["type"] not in PERMIS or (c["type"] == "link" and c.get("title"))}
VIDE = {"t": "", "codes": [], "refus": set()}
def cellule(n):
    return {"t": nt(texte(n)), "codes": [nt(c["value"]) for c in noeuds(n) if c["type"] == "inlineCode"], "refus": refuses(n)}
def route(c):
    # route d'une cellule : valeur du premier code inline, après strip()
    return c["codes"][0] if c["codes"] else c["t"]
def section_gfm(t, num):
    # titre au numéro : un seul dans tout l'arbre, à la racine, au libellé canonique ; section : nœuds de la racine jusqu'au titre suivant de même niveau ou plus haut
    hs = [n for n in noeuds(t) if n["type"] == "heading" and re.match(rf"{re.escape(num)}(?![0-9])", texte(n).strip())]
    k = [i for i, n in enumerate(t["children"]) if any(n is h for h in hs)]
    if len(hs) != 1 or len(k) != 1 or not re.fullmatch(TITRES[num], "#" * hs[0]["depth"] + " " + texte(hs[0])):
        return None
    out = []
    for n in t["children"][k[0] + 1:]:
        if n["type"] == "heading" and n["depth"] <= hs[0]["depth"]:
            break
        out.append(n)
    return hs[0], out
def table_gfm(t, num, entete, lues):
    # (lignes de données, erreurs, titre) : une seule table dans la section, à sa racine ; en-tête fixé ; cellules lues sans nœud refusé
    s = section_gfm(t, num)
    if s is None:
        return [], [f"{num} : titre absent, multiple ou hors libellé dans l'arbre GFM"], ""
    if masques(s[1], num, "la section"):
        return [], masques(s[1], num, "la section"), texte(s[0])
    tabs = [n for x in s[1] for n in noeuds(x) if n["type"] == "table"]
    if len(tabs) != 1 or not any(tabs[0] is x for x in s[1]):
        return [], [f"{num} : {len(tabs)} tables dans l'arbre GFM au lieu d'une"], texte(s[0])
    rangs = [[cellule(c) for c in r["children"]] for r in tabs[0]["children"]]
    e = [] if rangs and rangs[0] and rangs[0][0]["t"] == entete else [f"{num} : en-tête de l'arbre GFM"]
    lignes = [l + [VIDE] * (len(rangs[0]) - len(l)) for l in rangs[1:]]
    e += [f"{num} : nœud {r} dans une cellule lue" for r in sorted({r for l in lignes for k in lues if k < len(l) for r in l[k]["refus"]})]
    return lignes, e, texte(s[0])
# 31- au relevé du 12/12 : quatre en-têtes de table et cinq états, ensembles fermés ; toute autre valeur fait échouer R
ENTETE_RECO = ("Identifiant", "Outil", "Recommandation", "Page(s)", "État", "Preuve ou raison", "ID R2")
ENTETES_31 = {ENTETE_RECO, ("État", "Nombre"), ("Outil", "faite", "à faire", "caduque", "à vérifier", "hors goal (notoriété)", "Total"),
              ("Rang", "Recommandation", "Volume, KD, position", "Page", "Changement")}
ETATS_31 = {"faite", "à faire", "caduque", "à vérifier", "hors goal (notoriété)"}
def lignes_31(t):
    # lignes de données des tables de recommandations de 31- (en-tête ENTETE_RECO) ; recommandation et état lus
    out, e, refus = [], masques([t], "31-", "la source"), set()
    for tb in (n for n in noeuds(t) if n["type"] == "table"):
        h = tuple(cellule(c)["t"] for c in tb["children"][0]["children"])
        if h not in ENTETES_31:
            e.append("31- : table d'en-tête inconnu")
            continue
        if h != ENTETE_RECO:
            continue
        for r in tb["children"][1:]:
            l = [cellule(c) for c in r["children"]]
            l += [VIDE] * (len(h) - len(l))
            out.append(l)
            refus |= l[0]["refus"] | l[4]["refus"]
            if l[4]["t"] not in ETATS_31:
                e.append(f"31- : état {l[4]['t']!r} hors des états connus")
    return out, e + [f"31- : nœud {x} dans une cellule lue" for x in sorted(refus)]
def registre_gfm(t):
    # section 4 du registre lue sur l'arbre : titres « 4.n Type (N) », lignes dont la première cellule commence par un code inline
    k = t["children"]
    i = [j for j, n in enumerate(k) if n["type"] == "heading" and n["depth"] == 2 and texte(n).startswith("4. Pages")]
    if len(i) != 1:
        return {}, ["30- §4 : titre absent ou multiple dans l'arbre GFM"]
    out, typ, refus, double = {}, None, set(), []
    for n in k[i[0] + 1:]:
        if n["type"] == "heading" and n["depth"] <= 2:
            break
        if n["type"] == "heading":
            m = re.match(r"4\.\d+ (.+) \(\d+\)$", texte(n))
            typ = m.group(1) if m else typ
            continue
        for tb in (x for x in noeuds(n) if x["type"] == "table"):
            for r in tb["children"][1:]:
                if not r["children"] or not r["children"][0].get("children") or r["children"][0]["children"][0]["type"] != "inlineCode":
                    continue
                c = [cellule(x) for x in r["children"]]
                c += [VIDE] * (6 - len(c))
                refus |= {x for j in (0, 1, 2, 5) for x in c[j]["refus"]}
                double += [route(c[0])] if route(c[0]) in out else []
                out[route(c[0])] = {"type": typ, "src": c[1]["t"], "ix": c[2]["t"], "top": c[5]["t"],
                                    "servie": not c[2]["t"].startswith("non (non servie") and not typ.startswith("fichier non routé")}
    return out, masques([t], "30- §4", "la source") + [f"30- §4 : nœud {x} dans une cellule lue" for x in sorted(refus)] + [f"30- §4 : {u} écrite deux fois" for u in double]
def arbres(doc, src, noms):
    g = src.get("gfm", GFM_RACINE)
    return [arbre(corps(doc), g)] + [arbre(src[n][0], g) for n in noms]
def K(doc, src=None):
    src = src or SOURCES
    cache = rendu_ok(doc, "2.7") + rendu_ok(doc, "1.3", DETAILS) + source_ok(src, ("30- §4",))
    forme = forme_table(bloc(doc, "### 2.7 "), "2.7", route=True) + forme_table(bloc(doc, "### 1.3 "), "1.3", route=True, entete="Route", permis=DETAILS)
    t, t30 = arbres(doc, src, ("30- §4",))
    if t is None or t30 is None:
        return cache + forme + [GFM_ECHEC]
    g27, e27, h27 = table_gfm(t, "2.7", "Page", (0, 2))
    g13, e13, _ = table_gfm(t, "1.3", "Route", (0, 5))
    reg, e30 = registre_gfm(t30)
    if cache or e27 or e13 or e30:
        return cache + forme + e27 + e13 + e30
    n27 = collections.Counter(route(c[0]) for c in g27)
    n13 = collections.Counter(route(c[0]) for c in g13)
    if any(k > 1 for k in n13.values()):
        return cache + forme + [f"{p} écrite {k} fois en 1.3" for p, k in sorted(n13.items()) if k > 1]
    tt = {route(c[0]): {x for x in c[2]["codes"] if x.startswith("/")} for c in g27}
    att = cannibalisees(g13, reg)
    e = [f"{p} cannibalisée, absente de 2.7" for p in sorted(set(att) - set(tt))] + [f"{p} en 2.7, non cannibalisée" for p in sorted(set(tt) - set(att))]
    e += [f"{p} : autres pages écrites {sorted(tt[p])} ≠ {sorted(att[p])}" for p in sorted(set(tt) & set(att)) if tt[p] != att[p]]
    e += [f"{p} écrite {k} fois en 2.7" for p, k in sorted(n27.items()) if k > 1]
    e = forme + e
    if re.findall(r"\((\d+) pages\)", h27) != [str(len(att))]:
        e.append(f"compte de l'en-tête 2.7 ({len(att)} mesurées)")
    return e
TRANCHES = ((1, 3), (4, 10), (11, 20))
def tranches_ctr(reg=REGR):
    bp = collections.defaultdict(lambda: [0, 0, 0.0])
    for r in GPQ["byPage"]:
        k = bp[pg(r["page"])]; n = k[1] + r["impressions"]
        k[2] = (k[2] * k[1] + r["position"] * r["impressions"]) / n if n else 0; k[0] += r["clicks"]; k[1] = n
    pp, out = set(protegees(reg)), {}
    srv = lambda u: u in reg and reg[u]["servie"]
    for a, z in TRANCHES:
        L = [(u, c / i, c, i) for u, (c, i, p) in bp.items() if i > 0 and a - 0.5 <= round(p, 1) < z + 0.5]
        v = sorted(x[1] for x in L)
        med = v[len(v) // 2] if len(v) % 2 else sum(v[len(v) // 2 - 1:len(v) // 2 + 1]) / 2
        sous = sorted(u for u, ctr, c, i in L if ctr < med and u not in pp)
        # règle de repli de 29-:46 : médiane nulle dans une tranche de 1 à 10 : au moins 50 impressions, aucun clic
        repli = sorted(u for u, ctr, c, i in L if med == 0 and z <= 10 and i >= 50 and c == 0 and u not in pp)
        out[(a, z)] = (len(L), med, sous, {u: bp[u] for u in sous + repli if srv(u)})
    return out
def Z(doc, src=None):
    src = src or SOURCES
    cache = rendu_ok(doc, "2.8") + rendu_ok(doc, "6.2") + source_ok(src, ("30- §4",))
    forme = forme_table(bloc(doc, "### 2.8 "), "2.8", route=True) + forme_table(bloc(doc, "### 6.2 "), "6.2", entete="Lot")
    t, t30 = arbres(doc, src, ("30- §4",))
    if t is None or t30 is None:
        return cache + forme + [GFM_ECHEC]
    g28, e28, h28 = table_gfm(t, "2.8", "Page", (0, 1, 2, 3))
    g62, e62, _ = table_gfm(t, "6.2", "Lot", (0,))
    reg, e30 = registre_gfm(t30)
    # phrases de tranche : texte rendu des paragraphes de la section 2.8, sans nœud refusé
    sec = (section_gfm(t, "2.8") or (None, []))[1]
    par = [n for x in sec for n in noeuds(x) if n["type"] == "paragraph"]
    ep = [f"2.8 : nœud {r} dans un paragraphe" for r in sorted({r for n in par for r in refuses(n)})]
    # racine de 2.8 en ensemble fermé (relevé du 12/12 : paragraphes et une table) : titre, liste, citation, code ou html affichent du texte que Z ne lirait pas
    ep += [f"2.8 : nœud {x} à la racine de la section" for x in sorted({n["type"] for n in sec} - {"paragraph", "table"})]
    # phrases de tranche et chiffres comptés aussi dans toutes les cellules de la table, cinquième (moyen) comprise
    cel = [c for x in sec if x["type"] == "table" for c in noeuds(x) if c["type"] == "tableCell"]
    if cache or e28 or e62 or e30 or ep:
        return cache + forme + e28 + e62 + e30 + ep
    b, e = "\n".join(nt(texte(n)) for n in par + cel), []
    # toute phrase qui ressemble à une tranche (« tranche(s) a à z : », casse, blancs et tiret indifférents, texte normalisé) est comptée
    tr = [(int(x), int(y)) for x, y in re.findall(r"(?i)\btranches?\s*(\d+)\s*(?:à|a|-|–)\s*(\d+)\s*:", b)]
    e += [f"phrase de tranche {x} à {y} hors des trois tranches" for x, y in tr if (x, y) not in TRANCHES]
    vis = {}
    for (a, z), (n, med, sous, d) in tranches_ctr(reg).items():
        vis.update(d)
        if tr.count((a, z)) != 1:
            e.append(f"tranche {a} à {z} : {tr.count((a, z))} phrases au lieu d'une")
        m = re.search(rf"(?i)tranche {a} à {z} : (\d+) pages, médiane ([\d,]+) %, (\d+) pages? sous la médiane hors pages protégées", b)
        if not m or int(m.group(1)) != n or abs(dec(m.group(2)) - round(med * 100, 2)) > 1e-9 or int(m.group(3)) != len(sous):
            e.append(f"tranche {a} à {z} : {n} pages, médiane {round(med * 100, 2)} %, {len(sous)} sous la médiane mesurées")
    # hors des phrases de tranche, les paragraphes de 2.8 ne portent ni pourcentage, ni compte de pages en chiffres, ni médiane chiffrée (texte normalisé : une seule espace dans une phrase, jamais à cheval sur deux nœuds joints par un saut de ligne)
    reste = re.sub(r"(?i)\btranches?\s*\d+\s*(?:à|a|-|–)\s*\d+\s*:[^;.\n]*", "", b)
    e += [f"2.8 : chiffre de tranche hors des trois phrases (« {x} »)" for x in re.findall(r"(?i)\d[\d,.]* ?(?:%|pour ?cent|pages?\b)|médiane (?:de )?\d[\d,.]*", reste)]
    # tout chiffre dans la même proposition qu'une médiane ou un seuil (« sous », « seuil », « médian… »), quel que soit le mot compté (juge 14)
    PRES = r"(?:médian\w*|seuils?|sous|dessous)"
    e += [f"2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« {x} »)" for x in re.findall(rf"(?i)\b{PRES}\b[^\d\n;.:()«»]{{0,40}}?\d[\d,]*|\d[\d,]*[^\d\n;.:()«»]{{0,40}}?\b{PRES}\b", reste)]
    e = forme + e
    n28 = collections.Counter(route(c[0]) for c in g28)
    e += [f"{p} écrite {k} fois en 2.8" for p, k in sorted(n28.items()) if k > 1]
    tt = {route(c[0]): [x["t"] for x in c] for c in g28}
    lt = {c[0]["t"] for c in g62}
    e += [f"{u} désignée, absente de 2.8" for u in sorted(set(vis) - set(tt))] + [f"{u} en 2.8, non désignée" for u in sorted(set(tt) - set(vis))]
    for u in sorted(set(tt) & set(vis)):
        c = tt[u]
        if c[1] != str(vis[u][1]) or c[2] != str(vis[u][0]):
            e.append(f"{u} : {c[1]} impressions et {c[2]} clics écrits, {vis[u][1]} et {vis[u][0]} mesurés")
        if not re.fullmatch(r"P[1-5]", c[3]) or c[3] not in lt:
            e.append(f"{u} : lot {c[3]!r}")
    if re.findall(r"\((\d+) pages\)", h28) != [str(len(vis))]:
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
def servies_source():
    # JSON de src/content sans noindex, route déduite du préfixe que le registre donne à leur dossier ;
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
def SM(doc, oui=None):
    # lignes « oui » du registre = contenus que src/content publie : une page sans noindex ni redirection y est, une page fondue n'y est plus (pages bespoke hors champ)
    oui = oui if oui is not None else {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui")}
    vus, champ = servies_source()
    return [f"{p} servie, absente des lignes « oui » du registre" for p in sorted(vus - oui)] + [f"{p} « oui » au registre, non servie" for p in sorted((oui & champ) - vus)]
# --- Citations de code et comptes datés (juge 18, point F) : 29-, 30-, 32- et 33- lus ensemble
SOURCES["29-"] = (R29, ())
SOURCES["30-"] = (REG, ())
CD_STOP = set("dans avec pour cette comme leur leurs sont sans plus tous toute toutes elles ainsi entre depuis encore apres avant puis dont mais donc alors chaque meme autre autres page pages ligne lignes fichier fichiers source sources aujourd hui actuel garde rang".split())
CD_CODE = set("const export return import from type function async await class string number true false null undefined default props interface readonly else then this that with when have void array object value label name href data items item list text html body head main span link only scripts script node".split())
CD_IDENT = re.compile(r"[A-Za-z0-9]+(?:[-_:.][A-Za-z0-9]+)+|[a-z]+[A-Z][A-Za-z0-9]+|[A-Z][a-z0-9]+[A-Z][A-Za-z0-9]+|[A-Z][A-Z0-9_]{3,}")
CD_FICHIER = re.compile(r"\.(ts|astro|json|mjs|md|yml|css|csv|js|py|tsx)$")
def cd_plie(s):
    s = s.replace("\u00a0", " ").replace("\u202f", " ").replace("\u2019", "'")
    s = "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", s).lower()
@functools.lru_cache(maxsize=None)
def cd_trouver(nom):
    # fichier cité : chemin exact, ou nom nu qui désigne un seul fichier de src/, packages/, scripts/ ou docs/ (sinon « ambigu »)
    if nom.startswith("http"):
        return "URL"
    if re.fullmatch(r"\d\d-", nom):
        c = sorted(f for f in os.listdir("docs/state") if f.startswith(nom))
        return "docs/state/" + c[0] if len(c) == 1 else None
    for base in ("", "docs/state/", "docs/seo/"):
        if os.path.isfile(base + nom):
            return base + nom
    if "/" not in nom:
        hits = sorted({os.path.join(d, f) for r in ("src", "packages", "scripts", "docs") for d, _, fs in os.walk(r) for f in fs if f == nom})
        return hits[0] if len(hits) == 1 else ("AMBIGU" if hits else None)
    return None
def cd_citations(txt):
    # citations « fichier:ligne » de la prose (hors blocs de code) : (ligne du texte, fichier, début, fin, position, ligne)
    out, dans = [], False
    for n, l in enumerate(txt.split("\n## Annexe B")[0].splitlines(), 1):
        if l.startswith("`" * 3):
            dans = not dans
            continue
        if dans:
            continue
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
def cd_verifie(cible_txt, l, pos):
    # la ligne citée porte le texte annoncé à côté : jeton entre accents graves, extrait entre guillemets ou mot de la clause (ligne citée lue vers l'avant),
    # ou identifiant, mot ou nombre de la ligne citée présent dans la ligne du document (vers l'arrière)
    cible = cd_plie(cible_txt)
    def a_mot(x):
        x = cd_plie(x)
        return bool(x) and re.search(r"(?<![a-z0-9])" + re.escape(x) + r"(?![a-z0-9])", cible) is not None
    cl, tout = CIT.sub(" ", clause(l, pos)), CIT.sub(" ", l)
    cand = []
    for t in [t for t in re.findall(r"`([^`]+)`", tout) if len(t) >= 3 and not re.fullmatch(r"[\d\s.,]+|\d\d-", t) and not CD_FICHIER.search(t)] + re.findall(r"«\s*([^»]+?)\s*»", tout):
        cand += [t, t.strip("/").split("/")[-1], re.sub(r"^[#.\[]|\]$", "", t), t.split("(")[0].split("=")[0]]
    if any(len(c) >= 3 and a_mot(c) for c in cand):
        return True
    if any(a_mot(w) for w in [w for w in re.findall(r"[A-Za-zÀ-ÿ_-]{6,}", re.sub(r"`[^`]*`", "", cl)) if cd_plie(w) not in CD_STOP][-8:]):
        return True
    fl = cd_plie(l)
    m1 = re.match(r"\s*(?:export\s+const\s+)?([A-Za-z_]\w*)\s*[:=({]", cible_txt)
    if m1 and cd_plie(m1.group(1)) in {cd_plie(c.strip(" `*")) for c in l.split("|")}:
        return True
    if any(len(t) >= 5 and cd_plie(t) in fl for t in CD_IDENT.findall(cible_txt)):
        return True
    mots = set(re.findall(r"[a-z0-9]+", fl))
    if len({cd_plie(w) for w in re.findall(r"[A-Za-zÀ-ÿ]{5,}", cible_txt) if cd_plie(w) in mots and cd_plie(w) not in CD_CODE}) >= 2:
        return True
    nums = set(re.findall(r"\d+", fl)) | {re.sub(r"\D", "", x) for x in re.findall(r"\d[\d ]*\d|\d", fl)}
    return any(x in nums for x in re.findall(r"\d{3,}", cible_txt))
def CODE(doc, src=None):
    src = src or SOURCES
    e = []
    for nom_doc, txt in (("29-", src["29-"][0]), ("30-", src["30-"][0]), ("32-", corps(doc)), ("33-", src["33-"][0])):
        for n, l in enumerate(txt.splitlines(), 1):
            if re.search(r"`\d\d-`:\d+", l):
                e.append(f"{nom_doc} l.{n} : citation « `NN-`:N » mal formée, le renvoi n'est lu par aucune aide")
        for n, nom, a, b, pos, l in cd_citations(txt):
            f = cd_trouver(nom) if nom else None
            if nom is None:
                e.append(f"{nom_doc} l.{n} : « :{a} » sans fichier")
            elif f == "URL":
                continue
            elif f == "AMBIGU":
                e.append(f"{nom_doc} l.{n} : {nom} désigne plusieurs fichiers, écrire le chemin")
            elif f is None:
                if not re.search(r"supprimé|retiré", l):
                    e.append(f"{nom_doc} l.{n} : {nom} introuvable (un fichier retiré se dit « supprimé » ou « retiré » dans la phrase)")
            else:
                L = lignes_de(f)
                if not 1 <= a <= b <= len(L):
                    e.append(f"{nom_doc} l.{n} : {nom}:{a} hors du fichier ({len(L)} lignes)")
                elif not cd_verifie(" ".join(L[a - 1:b]), l, pos):
                    e.append(f"{nom_doc} l.{n} : {nom}:{a} ne porte pas le texte annoncé (« {L[a - 1].strip()[:40]} »)")
    return e
# comptes tirés du registre, de src/ ou de keywords.json, en chiffres et en lettres : un nombre voisin du compte courant (moitié à une fois et demie) doit lui être égal,
# ou porter une date de mesure dans les 140 caractères qui l'entourent ; une date du 25/12 (dernier relevé du registre) oblige l'égalité
CD_UNITES = {"zéro": 0, "un": 1, "une": 1, "deux": 2, "trois": 3, "quatre": 4, "cinq": 5, "six": 6, "sept": 7, "huit": 8, "neuf": 9, "dix": 10, "onze": 11, "douze": 12,
             "treize": 13, "quatorze": 14, "quinze": 15, "seize": 16, "vingt": 20, "trente": 30, "quarante": 40, "cinquante": 50, "soixante": 60}
def cd_nombre(g):
    if re.match(r"\d", g):
        return int(re.sub(r"\D", "", g))
    v = 0
    for t in g.lower().replace("-", " ").split():
        if t in CD_UNITES:
            v += CD_UNITES[t]
        elif t in ("cent", "cents"):
            v = (v or 1) * 100
        elif t != "et":
            return None
    return v
CD_NUMW = r"(?:(?:zéro|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingt|trente|quarante|cinquante|soixante|cent|cents|et)(?:[- ]|(?=\b)))+"
CD_NOMS = r"(billets(?: de blog)?|guides|comparatifs|outils|actualités|diagnostics|secteurs|implantations|cas clients|cas d'usage|démonstrations|formations|sous-services|piliers|services autonomes|routes|non servies|indexables|dossiers|couvertures)"
CD_PHRASE = re.compile(r"(?<![\w/.:#-])(\d{1,3}(?:[\u202f\u00a0 ]\d{3})+|\d+|" + CD_NUMW + r")\s+(?:" + CD_NOMS + r")\b")
CD_PAREN = re.compile(r"\b(outil|billet|guide|comparatif|actualité)s? \((\d+)\)")
def cd_refs():
    par = collections.Counter(v["type"] for v in REGR.values())
    nix = sum(1 for v in REGR.values() if v["servie"] and v["ix"].startswith("oui"))
    nns = sum(1 for v in REGR.values() if v["ix"].startswith("non (non servie"))
    return {"billets": par["billet de blog"], "billets de blog": par["billet de blog"], "guides": par["guide"], "comparatifs": par["comparatif"], "outils": par["outil / lead magnet"],
            "couvertures": par["outil / lead magnet"], "actualités": par["actualité"], "diagnostics": par["diagnostic"], "secteurs": par["secteur"], "implantations": par["implantation"],
            "cas clients": par["cas client"], "cas d'usage": par["cas d'usage"], "démonstrations": par["démonstration"], "formations": par["formation"],
            "sous-services": par["sous-service"], "piliers": par["service pilier (avec sous-services)"], "services autonomes": par["service autonome (sans sous-service)"],
            "routes": len(REGR), "non servies": nns, "indexables": nix, "dossiers": len(SECTIONS)}, par
def C33(doc, src=None):
    src = src or SOURCES
    e, ref, par = [], *cd_refs()
    for l in bloc(src["33-"][0], "### 2.0 Index").splitlines():
        if re.match(r"\| 2\.\d+ \|", l):
            c = cellules(l)
            t = c[1].replace("(bespoke)", "(page bespoke)")
            ks = [k for k in par if k.startswith(t)]
            if len(ks) != 1:
                e.append(f"33- 2.0 : type « {c[1]} » absent du registre")
            elif entier(c[2]) != par[ks[0]]:
                e.append(f"33- 2.0 : fiche {c[0]} ({c[1]}) écrit {c[2]} routes, le registre en compte {par[ks[0]]}")
    for nom_doc, txt in (("29-", src["29-"][0]), ("30-", src["30-"][0]), ("32-", corps(doc)), ("33-", src["33-"][0])):
        dans = False
        for n, l in enumerate(txt.splitlines(), 1):
            if l.startswith("`" * 3):
                dans = not dans
            if dans or l.startswith("Sorties du"):
                continue
            vus = [(m.start(), m.end(), cd_nombre(m.group(1).strip()), m.group(0)[len(m.group(1)):].strip()) for m in CD_PHRASE.finditer(l)]
            vus += [(m.start(), m.end(), int(m.group(2)), m.group(1) + "s") for m in CD_PAREN.finditer(l)]
            for a, b, v, nom in vus:
                r = ref.get(nom)
                if v is None or r is None or v == r or v < 10 or not r * 0.5 <= v <= r * 1.5:
                    continue
                # date de mesure la plus proche du nombre, dans les 140 caractères qui l'entourent
                dates = [(min(abs(d.start() - a), abs(d.end() - b)), d.group(0)) for d in re.finditer(r"\b\d{1,2}/\d{1,2}\b", l) if min(abs(d.start() - a), abs(d.end() - b)) <= 140]
                if not dates or min(dates)[1] == "25/12":
                    e.append(f"{nom_doc} l.{n} : {v} {nom}, le registre en compte {r}" + (" au 25/12" if dates else " (aucune date de mesure à côté)"))
    return e
# --- Aides de la passe 20 (juge 20, défauts 1 à 4, 8 et 11) : chacune aurait trouvé le genre, au-delà des lignes citées
def tete_source(route):
    # title et H1 d'une page unique, écrits dans packages/papier/textes ; sinon dans son JSON (contenu ou src/data/pages) ou, pour une ressource, dans src/data/lead-magnets/ ; None quand aucun des trois ne les porte
    if tp := tete_papier(route):
        return tp
    lm = "src/data/lead-magnets/" + route.rsplit("/", 1)[-1] + ".ts"
    if route.startswith("/ressources/outils/") and os.path.exists(lm):
        x = open(lm, encoding="utf-8").read()
        v = {k: m.group(2) for k in ("seoTitle_fr", "title_fr") if (m := re.search(r"^  " + k + r":\s*(['\"])(.+?)\1,", x, re.M))}
        return {"title": v.get("seoTitle_fr") or v["title_fr"], "H1": v["title_fr"]}
    for part in REGR[route]["src"].split(" + "):
        part = part.strip()
        f = "src/content/" + part[2:] if part.startswith("c:") else "src/data/pages/" + os.path.splitext(part[2:])[0].replace("/", "-") + ".json"
        if f.endswith(".json") and os.path.exists(f):
            d = json.load(open(f, encoding="utf-8"))
            a = "src/pages" + route + ".astro"
            m = re.search(r"const title = (['\"])(.+?)\1;", open(a, encoding="utf-8").read()) if os.path.exists(a) else None
            t = m.group(2) if m else d.get("seoTitle_fr") or d.get("title_fr") or d.get("title") or ""
            if route in DESSIN and (hp := re.search(r"\bh1: (['\"`])((?:\\.|(?!\1).)*)\1", texte_papier(route))):
                return {"title": t, "H1": hp.group(2).replace("\\'", "'")}
            h = d.get("h1_fr") or next((s["h1_fr"] for s in d.get("sections") or [] if isinstance(s, dict) and s.get("h1_fr")), None) or (t if m else d.get("title_fr") or d.get("title") or "")
            return {"title": t, "H1": re.sub(r"<[^>]+>", "", h)}
    return None
def titre_servi(route):
    # title d'une page, jetons de prix et suffixe de marque laissés tels quels
    return re.sub(r"\s+", " ", (tete_source(route) or {}).get("title", "").replace("\u00a0", " ").replace("\u202f", " ")).strip()
def absents(q, txt):
    return manquent(q, set(nmots(txt.replace("-mail", "mail")).split()))
# Besoin d'une requête, plus large que norm() : un prestataire reste un prestataire (agence, cabinet, expert, freelance), installer vaut installation,
# site vaut web ; « ia », la taille d'entreprise et les mots vides ôtés. Deux requêtes de même besoin vont à la même page, sinon 2.5 dit pourquoi
FAMILLES = [(k, re.compile(v)) for k, v in (
    ("prestataire", r"agences?|cabinets?|societes?|consultants?|consulting|consult|freelances?|experts?|prestataires?|integrateurs?|conseil|specialistes?|formateur"),
    ("developper", r"develop\w*|creat\w*|creer|conception|codeurs?"), ("installer", r"install\w*"), ("automatiser", r"automatis\w*|automatique"),
    ("centraliser", r"centralis\w*"), ("securiser", r"secur\w*"), ("integrer", r"integr\w*|implement\w*"), ("refondre", r"refonte|migration|migrer"),
    ("site", r"sites?|web|internet"), ("prix", r"prix|tarifs?|couts?|coute|combien|pricing|price|devis"), ("former", r"formations?"),
    ("compta", r"comptabl\w*|comptabilite"), ("controler", r"audits?|auditer|diagnostic"), ("exemple", r"exemples?|modeles?|templates?"),
    ("informatique", r"it|informatique|helpdesk"), ("logiciel", r"logiciels?|applications?|outils?"), ("toujoursactif", r"247|toujoursactifs?"),
    ("visibilite", r"visibilite|geo|gso"), ("leads", r"leads?|prospection"), ("choisir", r"choisir|choix|meilleure?s?"))]
SOUDES = [("intelligence artificielle", "ia"), ("open source", "opensource"), ("sur-mesure", "surmesure"), ("sur mesure", "surmesure"), ("marketing digital", "mktdigital"),
          ("e-commerce", "ecommerce"), ("e commerce", "ecommerce"), ("24/7", "247"), ("toujours actif", "toujoursactif"), ("auto-heberg", "autoheberg"), ("self hosted", "autoheberge")]
HORS_BESOIN = set("de des du la le les l d pour en et a au aux un une sur son sa ses votre vos par avec dans quel quelle quels pme tpe entreprise entreprises metier metiers mon comment ia generative".split())
def besoin(q):
    q = "".join(c for c in unicodedata.normalize("NFD", q.lower().replace("’", "'")) if unicodedata.category(c) != "Mn")
    for a, b in SOUDES:
        q = q.replace(a, b)
    out = set()
    for w in re.split(r"[\s\-'/.,:?!«»()]+", re.sub(r"\bou\b", "vs", q)):
        if w and w not in HORS_BESOIN:
            out.add(next((k for k, r in FAMILLES if r.fullmatch(w)), w[:-1] if len(w) > 3 and w[-1] in "sx" and not w.endswith("ss") else w))
    return " ".join(sorted(out))
def items25(doc):
    # 2.5, table « Un besoin, plusieurs pages » : une liste (page, requête, champ, extrait) par ligne
    b = bloc(doc, "### 2.5 ")
    i = b.find("\n| Besoin |")
    L = [] if i < 0 else b[i + 1:].split("\n\n")[0].splitlines()[2:]
    return [re.findall(r"`(/[^`]*)` : « ([^»]+) », (title|H1) « ([^»]+) »", cellules(l)[1]) for l in L]
def BS(doc):
    # deux pages pour un même besoin : 2.5 porte une ligne sur exactement ces pages, une requête de chacune, un extrait vrai de leur title ou de leur H1
    e, g, rows, plat = [], collections.defaultdict(lambda: collections.defaultdict(set)), items25(doc), lambda s: re.sub(r"\s+", " ", s.replace("’", "'")).strip()
    for r in requetes(doc):
        g[besoin(tk(r[0]))][tk(r[2])].add(tk(r[0]))
    for k, P in sorted(g.items()):
        if len(P) > 1 and not any({p for p, *_ in it} == set(P) and all(q in P[p] for p, q, *_ in it) for it in rows):
            e.append(f"besoin « {k} » sur {len(P)} pages sans raison en 2.5 : {sorted(P)}")
    for it in rows:
        e += ["2.5 : ligne à une seule page"] * (len({p for p, *_ in it}) < 2)
        for p, q, champ, x in it:
            t = tete_source(p) if p in REGR else None
            txt = t[champ] if t else " ".join(open("src/pages/" + s.strip()[2:], encoding="utf-8").read() for s in REGR.get(p, {"src": ""})["src"].split(" + ") if s.strip().startswith("p:"))
            e += [f"2.5 : « {q} » ne vise pas {p} en 2.2"] * (cible(doc, q) != p)
            e += [f"2.5 : {champ} de {p} sans « {x} »"] * (plat(x) not in plat(txt))
    return e
def table_de(doc, titre, entete):
    # lignes de la table d'en-tête donné (première cellule) d'une section
    b = bloc(doc, titre) if "\n" + titre in doc else ""
    i = b.find(f"\n| {entete} |")
    return [] if i < 0 else [cellules(l) for l in b[i + 1:].split("\n\n")[0].splitlines()[2:]]
def SU(doc):
    # mot de la requête principale absent du title ou du H1 servis : 2.9 nomme la page et le mot, et dit quand il s'écrit. Une ligne dont le mot est arrivé depuis est
    # périmée sans être fausse ; un oubli échoue. La moitié des mots au moins absente des deux : la page parle peut-être d'autre chose, la note dit pourquoi
    e, T9, gel = [], {tk(c[0]): c for c in table_de(doc, "### 2.9 ", "Page à compléter")}, gelees()
    for r in pages(doc):
        p, m = tk(r[0]), re.match(r"« (.+?) »$", r[5])
        t = tete_source(p) if m and REGR.get(p, {}).get("servie") else None
        if not t:
            continue
        q, c = m.group(1), T9.get(p)
        a = {k: absents(q, t[k]) for k in ("title", "H1")}
        if not (a["title"] or a["H1"]):
            continue
        if not c:
            e.append(f"{p} : « {q} » absente du title ou du H1, sans ligne en 2.9")
            continue
        ecrits = [set(re.findall(r"« ([^»]+) »", x)) for x in (c[2], c[3])]
        e += [f"2.9 : {p} : requête {c[1]}, 1.3 dit « {q} »"] * (c[1] != f"« {q} »")
        e += [f"2.9 : {p} : mots absents {[sorted(x) for x in ecrits]}, mesurés {[sorted(a['title']), sorted(a['H1'])]}"] * (not (set(a["title"]) <= ecrits[0] and set(a["H1"]) <= ecrits[1]))
        e += [f"2.9 : {p} : « {c[4]} », page {'gelée' if p in gel else 'libre'}"] * ((c[4] == "après le 22/01/2027") != (p in gel))
        seuls = [k for k in pleins(q) if k in a["title"] and k in a["H1"]]
        e += [f"2.9 : {p} : la moitié des mots de « {q} » au moins absente de son title et de son H1, sans raison"] * (2 * len(seuls) >= len(pleins(q)) and len(c[5]) < 20)
    n = re.search(r"\((\d+) pages\)", bloc(doc, "### 2.9 ").splitlines()[1])
    return e + ["2.9 : compte de l'en-tête"] * (not n or int(n.group(1)) != len(T9))
def empreinte(route):
    # title, description et H1 d'une page, en huit caractères : la description est celle de son JSON, sinon celle du texte de la page unique
    x = tete_source(route) or {}
    d = next((j["description_fr"] for p in REGR[route]["src"].split(" + ") if p.strip().startswith("c:") and os.path.exists(f := "src/content/" + p.strip()[2:])
              and (j := json.load(open(f, encoding="utf-8"))).get("description_fr")), None)
    m = None if d else re.search(r"\bdescription: (['\"`])((?:\\.|(?!\1).)*)\1", texte_papier(route))
    return hashlib.sha1(re.sub(r"\s+", " ", " | ".join([x.get("title", ""), d or (m.group(2) if m else ""), x.get("H1", "")])).encode()).hexdigest()[:8]
# title, description et H1 des pages gelées au soir du 25/12/2026 ; à refaire le 22/01/2027, quand les titres de 6.5 sont posés : empreinte(route) rend la valeur
EMPREINTES = {"/": "c17f5a85", "/blog/agents-ia-toujours-actifs-pme": "a60a8cbb", "/blog/ai-act-pme-utilisatrice-ia": "0cd688a5",
              "/blog/claude-artefacts-applications-bureau": "23ab2690", "/blog/claude-design-standalone-fermeture-14-decembre-2026": "ede00992", "/blog/claude-max-pme": "aa8f87d8",
              "/blog/claude-pro-vs-team": "d4e6862d", "/blog/creer-agent-ia-claude": "1790504b", "/blog/expertise-cse-projet-ia": "3e814cfd",
              "/blog/ia-pme-guide-complet-2026": "e011afb4", "/implantations/bordeaux": "910647e1", "/implantations/montpellier": "feebf886",
              "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme": "20157949", "/ressources/comparatifs/claude-duet-vs-chatgpt-dots": "8f308851", "/ressources/comparatifs/claude-vs-chatgpt-pme": "68fb8c51",
              "/ressources/guides/automatisation-factures-fournisseurs-pme": "462d8b09", "/ressources/guides/chatgpt-dots": "1e08a486", "/ressources/guides/claude-fonctionnalites-pme": "49b1c3be",
              "/ressources/guides/claude-for-small-business": "c0038ba8", "/ressources/guides/claude-in-chrome-entreprise": "5f35e56a", "/ressources/guides/claude-pme": "ffa682ee",
              "/ressources/guides/claude-skills": "4f903dcd", "/ressources/outils/grille-audit-site-internet": "20d46356", "/secteurs/industrie-logistique": "fc1b0edf",
              "/services/agents-ia": "7cb24c34", "/services/integration-claude": "d065d6d0"}
def GEL(doc, src=None):
    # pages gelées jusqu'au relevé du 22/01/2027 (section 0) : la liste écrite en 6.5 est celle que GSC désigne ; le title servi est encore celui qui y est écrit ; un title proposé
    # tient en 60 caractères, une description en 160, et porte la requête principale mieux que l'actuel
    b, G, e = bloc(doc, "### 6.5 "), gelees(), []
    T = table_de(doc, "### 6.5 ", "Page gelée")
    ref = src or EMPREINTES
    e += [f"6.5 : {p} : title, description ou H1 changé avant le relevé" for p in sorted(G) if empreinte(p) != ref.get(p)]
    dites = {tk(c[0]) for c in T} | set(re.findall(r"`(/[^`]*)`", next((l for l in b.splitlines() if l.startswith("Gardent title, description et H1 :")), "")))
    e += [f"6.5 : pages gelées {sorted(dites ^ G)}"] * (dites != G) + [f"section 0 : {len(G)} pages gelées mesurées"] * (f"qui en avait un ; {len(G)} pages." not in chapitre(doc, "## 0. "))
    for c in T:
        p, q = tk(c[0]), principale_calculee(doc, tk(c[0]))
        e += [f"6.5 : {p} : le title servi est « {titre_servi(p)} », plus « {c[2]} » : changé avant le relevé"] * (p in REGR and titre_servi(p) != c[2])
        e += [f"6.5 : {p} : title proposé de {len(c[3])} caractères"] * (len(c[3]) > 60) + [f"6.5 : {p} : description proposée de {len(c[4])} caractères"] * (len(c[4]) > 160)
        e += [f"6.5 : {p} : requête {c[1]}, 1.3 dit « {q} »"] * (c[1] != f"« {q} »") + [f"6.5 : {p} : ligne sans proposition"] * (c[3] == c[4] == "-")
        e += [f"6.5 : {p} : le title proposé porte moins bien « {q} » que l'actuel"] * (c[3] != "-" and len(absents(q, c[3])) > len(absents(q, c[2])))
    return e
def aval(lt, k):
    # tous les lots dont k dépend, de proche en proche
    vus, file = set(), [k]
    while file:
        for x in re.findall(r"\b[LP]\d+[a-z]?\b", lt.get(file.pop(), ["", ""])[1]):
            if x in lt and x not in vus:
                vus.add(x); file.append(x)
    return vus
def composants_api(route):
    # noms (type de section ou fichier) des composants qui postent vers une route d'API
    out = {f"/api/{route}"}
    for d in ("src/components/sections", "src/components/ui/organisms/conversion"):
        for f in sorted(os.listdir(d)):
            if f.endswith(".astro") and re.search(rf"""['"]/api/{route}['"]""", open(f"{d}/{f}", encoding="utf-8").read()):
                out.add(re.sub(r"(?<!^)(?=[A-Z])", "-", f[:-6]).lower() if d.endswith("sections") else f)
    return out
def AP(doc):
    # un lot qui pose un formulaire (dans sa fiche ou dans l'ordre du chapitre 3 qu'elle applique ; 3.16 liste des besoins, elle ne pose rien) dépend du lot qui change l'API où il poste :
    # sans cela son envoi échoue chez lui et sa preuve ne peut pas passer
    e, lt = [], lots(doc)
    for m, c in lt.items():
        for r in re.findall(r"`src/pages/api/([a-z-]+)\.ts`", c[4]):
            noms = composants_api(r)
            for k, f in lt.items():
                if k == m or m in aval(lt, k) or k in aval(lt, m):
                    continue
                txt = " ".join(f) + " ".join(bloc(doc, f"### {s} ") for s in re.findall(r"\b(3\.\d+)\b", f[2]) if s != "3.16" and f"\n### {s} " in doc)
                n = sorted(x for x in noms if re.search(rf"(?<![\w-]){re.escape(x)}(?![\w-])", txt))
                e += [f"{k} pose {n} sans dépendre de {m}, qui change /api/{r}"] * bool(n)
    return e
MOTS_CREUX = set("requete requetes title titre texte section sections pages servis servie servies lecture meme mesure mesures dessus action actions ecrire ecrite ecrit porte portent lien liens question questions depuis encore deja premier premiere garde gardes selon lequel laquelle ligne lignes reste restent".split())
def AL(doc):
    # une action de 6.3 ou de 6.4 confiée à un lot L se lit dans sa fiche : la route ou la requête qu'elle nomme, sinon deux de ses mots ; confiée à un
    # lot P, la page est de son périmètre et la fiche renvoie à la règle de 6.1 qui lui fait porter 6.3 et 6.4 (« Un lot P porte »)
    e, lt = [], lots(doc)
    regle = "**Un lot P porte" in bloc(doc, "### 6.1 ")
    for titre, il, ia in (("### 6.3 ", 1, (2, 3)), ("### 6.4 ", 2, (3,))):
        for c in [cellules(l) for l in bloc(doc, titre).splitlines() if l.startswith("| ") and l.count("|") > 4][1:]:
            if c[0].startswith("---"):
                continue
            txt = " ".join(c[i] for i in ia)
            for k in re.findall(r"\b[LP]\d+[a-z]?\b", c[il]):
                f = " ".join(lt.get(k, [""]))
                if k.startswith("P"):
                    ok_ = regle and "règle « Un lot P porte »" in f
                    pagesl = [p for p in re.findall(r"`(/[^`*]*)`", c[2] if titre == "### 6.3 " else c[3]) if p in REGR and REGR[p]["servie"]]
                    e += [f"{titre[4:7]} : {c[0][:45]} : la fiche de {k} ne renvoie pas à 6.3 et 6.4"] * (not ok_)
                    e += [f"{titre[4:7]} : {c[0][:45]} : aucune page du périmètre de {k}"] * bool(pagesl and not any(lot_p(p) == k or f"`{p}`" in f for p in pagesl))
                    continue
                noms = {x for x in re.findall(r"`([^`]+)`", txt) if not re.search(r"\.md(:|$)", x)} | set(re.findall(r"«\s*([^»]+?)\s*»", txt))
                mots = {w for w in nmots(re.sub(r"`[^`]*`", " ", c[0] + " " + txt)).split() if len(w) > 6 and w not in MOTS_CREUX}
                n = [x for x in noms if x in f] or [w for w in mots if w in nmots(f).split()]
                e += [f"{titre[4:7]} : {c[0][:45]} : rien de l'action dans la fiche de {k} ({sorted(mots)[:6]})"] * (len(n) < (1 if any(x in f for x in noms) else 2))
    return e
def GE(doc):
    # 6.5 et 1.4 : un title ou une description proposés ne prennent pas la requête d'une autre page (la plus longue requête suivie qu'ils portent, deux mots pleins au moins)
    e, Q = [], collections.defaultdict(set)
    for q, k in KWQ.items():
        Q[tuple(pleins(q))].add(k.get("target"))
    L = [(tk(c[0]), x) for c in table_de(doc, "### 6.5 ", "Page gelée") for x in c[3:5]] + [(tk(c[0]), c[5]) for c in lignes(bloc(doc, "### 1.4 "))]
    for p, x in L:
        w = pleins(x)
        T = [(j - i, tuple(w[i:j])) for i in range(len(w)) for j in range(i + 2, len(w) + 1) if tuple(w[i:j]) in Q]
        n = max([k for k, _ in T], default=0)
        prises = {u for k, m in T if k == n for u in Q[m]}
        attend = {ATTEND[q]["target"] for q in ATTEND for k, m in T if k == n and tuple(pleins(q)) == m}
        e += [f"« {x} », proposé pour {p}, porte la requête de {sorted(prises)}"] * (n > 0 and p not in prises | attend)
    return e
def types_de(route):
    # sections du texte d'une page unique (packages/papier/textes), types de section de son JSON (contenu ou src/data/pages), et ses champs qui portent une pièce (ressource, avant et après)
    out = set(re.findall(r"\bid: '([a-z0-9-]+)'", texte_papier(route)))
    for part in REGR[route]["src"].split(" + "):
        part = part.strip()
        f = "src/content/" + part[2:] if part.startswith("c:") else "src/data/pages/" + os.path.splitext(part[2:])[0].replace("/", "-") + ".json"
        if f.endswith(".json") and os.path.exists(f):
            d = json.load(open(f, encoding="utf-8"))
            out |= {s.get("type") or s.get("_type") for s in (d.get("sections") or []) if isinstance(s, dict)} | {k for k in ("captureEmail", "shifts") if d.get(k)}
    return out
# type de page → section du chapitre 3, et ce que son ordre suppose au moins dans la page
SOCLE = {"page audit": ("3.3", {"deroule", "eeat-panel", "fit-columns", "method-timeline"}), "landing page (LP)": ("3.9", {"pricing-cards"}), "outil / lead magnet": ("3.13", {"captureEmail"}),
         "tarifs": ("3.4", {"engagement-ledger", "tarifs.json"}), "cas client": ("3.7", {"shifts"}), "secteur": ("3.5", {"requête"})}
def OE(doc):
    # une page qui n'a pas ce que l'ordre de son type suppose (un rendez-vous décrit pour un audit, une offre pour une landing, un fichier ou un formulaire pour un outil, un avant et un
    # après mesurés pour un cas client, une requête en 1.3 pour un secteur) y a sa propre ligne « Exception », avec des composants qui existent et un lot dont la fiche la nomme ou renvoie
    # aux exceptions de cette section
    e, lt, avec = [], lots(doc), {tk(r[0]) for r in pages(doc) if r[5] != "-"}
    for p, v in REGR.items():
        if not v["servie"] or v["type"] not in SOCLE:
            continue
        s, socle = SOCLE[v["type"]]
        if (types_de(p) | ({"requête"} if p in avec else set())) & socle or p == "/tarifs":
            continue
        l = [x for x in bloc(doc, f"### {s} ").splitlines() if x.startswith("Exception") and f"`{p}`" in x]
        if not l:
            e.append(f"{s} : {p} n'a pas {sorted(socle)} et aucune exception ne lui donne son ordre")
            continue
        poses = {t for x in l for t in re.findall(r"`([a-z0-9-]+)`", x)} & SECTIONS
        qui = [k for x in l for k in re.findall(r"\b[LP]\d+[a-z]?\b", x) if k in lt and (p in " ".join(lt[k]) or f"exceptions de {s}" in " ".join(lt[k]))]
        e += [f"{s} : {p} : exception sans composant de src/sections"] * (len(poses) < 2) + [f"{s} : {p} : exception sans lot dont la fiche nomme la page"] * (not qui)
    return e
PERIODE = re.compile(r"W\d\d|\b\d{1,2}/\d{1,2}\b|\b\d{1,2} (?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\b|2026-\d\d")
ORIGINE = re.compile(r"`[^`]*\.(?:json|md|mjs|ts|astro|csv|tsv|py|html)[^`]*`|`(?:\d\d|R1)-[^`]*`|\bexports?\b|\bGSC\b|Semrush|Ahrefs|\bUmami\b|Search Console|code (?:0|1)\b|sortie ci-dessous")
def PC(doc):
    # pourcentage ou rapport « N sur M » mesuré : une période ou une source dans la même proposition d'une cellule, ou dans le même paragraphe
    e = []
    for n, l in lignes_corps(doc):
        sep = r" ; |\. (?=[A-ZÀÉ«(*`])"
        for u in ([x for c in cellules(l) for x in re.split(sep, c)] if l.startswith("|") else [l]):
            m = re.search(r"\d[\d\u202f,]*\s?%|\b\d[\d\u202f]* sur (?:les |ces )?\d[\d\u202f]*\b", u)
            if m and not PERIODE.search(u) and not ORIGINE.search(u):
                e.append(f"l.{n} : « {u[max(0, m.start() - 40):m.end() + 30].strip()} » sans période ni source")
    return e
# --- 24/12/2026, juge 24 : l'heure, « aucun devis », les CGV, les renvois nus, les contenus qui chiffrent, l'ordre des lots, les versions de maquette
PROP = r" ; |\. (?=[A-ZÀÉ«(*`])"
HEURE = re.compile(r"(?i)\bà l'heure\b|\bde l'heure\b|\bl'heure à\b|\ben régie\b|\btaux horaire\b|€(?: HT)? ?/ ?h\b|\btemps estimé\b|\bheures de projet\b")
def HE(doc):
    # l'heure à 99 € HT ne vend que les évolutions, après la livraison : une proposition qui parle d'un prix à l'heure le dit, ou parle du hors forfait de la maintenance ;
    # la ligne de la table de 3.4 aussi ; la fiche L17 confie la relecture des fichiers qui lisent ce prix
    e = []
    for n, l in lignes_corps(doc):
        for u in [x for c in (cellules(l) if l.startswith("|") else [l]) for x in re.split(PROP, c)]:
            m = HEURE.search(u)
            if m and "après la livraison" not in u and "hors forfait" not in u:
                e.append(f"l.{n} : « {u[max(0, m.start() - 40):m.end() + 30].strip()} » : prix à l'heure hors des évolutions")
    e += ["3.4 : « Heure de travail » sans « après la livraison »" for c in table_de(doc, "### 3.4 ", "Offre") if c[0] == "Heure de travail" and "après la livraison" not in c[-1]]
    phrases = re.split(r"\. (?=[A-ZÀÉ«(*`])", lots(doc).get("L17", [""] * 3)[2])
    return e + ["L17 : les fichiers qui lisent `prix.horaire` ne sont confiés à personne"] * (not any("`prix.horaire`" in u and "après la livraison" in u for u in phrases))
def DV(doc):
    # l'application mobile se vend sur devis : une ligne qui promet « aucun devis » nomme cette exception, sinon la preuve du lot ne peut pas passer
    return [f"l.{n} : « aucun devis » sans l'exception de l'application mobile" for n, l in lignes_corps(doc)
            if re.search(r"(?i)\baucun (?:« )?devis\b", l) and "application mobile" not in l]
CGV = "src/content/legal/cgv.json"
# ce que les CGV servies disent encore contre une décision du 24/12/2026, et les mots de la fiche qui doit l'en retirer
CGV_PERIME = (("consumers/odr", "litiges en ligne"), ("(recommandé)", "« recommandé »"), ("Forfaits de gestion", "forfait d'hébergement à part"),
              ("règle directement Vercel", "règlement direct"), ("trois échéances", "le cadrage se paie en une fois"))
def CG(doc, src=None):
    t, lt = src or open(CGV, encoding="utf-8").read(), lots(doc).values()
    return [f"CGV : « {a} » servi, aucun lot ne l'en retire" for a, b in CGV_PERIME if a in t and not any(CGV in c[4] and b in c[2] for c in lt)]
RENVOI = re.compile(r"(?:(?<=\()|(?<=\d, )|\b(?:en|de|du|à|et|ou|selon|dans|par|sous|voir) )([1-8]\.\d{1,2})(?![\d.,]*\d)(?=[),; .:»]|$)")
def RV(doc):
    # renvois écrits sans le mot « section », que X ne lit pas : (1) la section existe, ici ou, pour « registre (5.4) », en 30- ; (2) la page nommée juste avant un renvoi
    # est dans cette section
    e, titres = [], set(re.findall(r"^#{2,3} (\d+(?:\.\d+)?)[ .]", doc, re.M))
    for n, l in lignes_corps(doc):
        e += [f"l.{n} : renvoi à la section {m.group(1)}, qui n'existe pas" for m in RENVOI.finditer(l) if m.group(1) not in titres and not l[:m.start()].endswith("registre (")]
        e += [f"l.{n} : `{p}` n'est pas en {s}" for p, s in re.findall(r"`(/[a-z0-9/-]+)`[^`();|,]{0,20}\(([1-8]\.\d{1,2})(?=[),; ])", l)
              if s in titres and f"`{p}`" not in bloc(doc, f"### {s} ")]
    return e
MOT_PRIX = re.compile(r"(?i)\b(?:co[uû]te?s?|prix|combien|budget|tarifs?)\b")
PRESTATION = re.compile(r"(?i)\b(?:projets?|intégration|refonte|sur mesure|agence|prestataire|développement|applications?|création)\b")
def ET(doc):
    # un guide, un comparatif ou un billet servi en découverte dont le title, le H1 ou la requête chiffre une prestation : 1.2 le nomme et dit pourquoi il y reste
    e, b = [], bloc(doc, "### 1.2 ")
    for r in pages(doc):
        p = tk(r[0])
        if r[3] == "découverte" and re.match("guide|comparatif|billet", REGR.get(p, {}).get("type", "")) and f"`{p}`" not in b:
            x = " ".join([v or "" for v in (tete_source(p) or {}).values()] + [r[5]])
            e += [f"1.3 : {p} chiffre une prestation, en découverte, sans raison en 1.2"] * bool(MOT_PRIX.search(x) and PRESTATION.search(x))
    return e
VERSION = re.compile(r"(?<![\w/.-])[a-zéè0-9]+(?:-[a-zéè0-9]+)*-v\d+\b")
def VN(doc):
    # 6.1 : un lot nomme un modèle de maquette, jamais sa version, et celui qui en porte une attend l'arrêt de 29- §17
    return [f"l.{n} : {m.group(0)}, version de maquette écrite" for n, l in lignes_corps(doc) for m in VERSION.finditer(l)] \
        + [f"{k} porte une maquette sans attendre l'arrêt de 29- §17" for k, c in lots(doc).items() if re.search(r"\bVF (?:du|des) modèles?\b|\bprototype `", c[2]) and "attend l'arrêt de `29-` §17" not in c[2]]
CONTROLES = [("P1", "1.3 = les pages servies, statut du registre", P1), ("P2", "une étape parmi cinq", P2),
             ("P4", "CTA principal accordé à l'étape", P4), ("P5", "lead magnet existant", P5), ("P6", "requête principale de 1.3 recalculée", P6),
             ("Q1", "une requête, une page : keywords.json et 2.2", Q1), ("Q2", "cible servie, indexable, dans le funnel", Q2), ("Q3", "aucune collision hors liste", Q3),
             ("Q4", "page indexable : requête ou « aucune »", Q4), ("Q5", "pages protégées gardées", Q5),
             ("Q7", "couples du top 10 gardés, liste « sous le seuil » de 2.6 recalculée", Q7),
             ("Q8", "top 10 GSC des protégées en 2.2", Q8), ("V", "volumes égaux à keywords.json", V),
             ("W", "2.2 : mots absents du texte de leur page, tous écrits", W), ("L", "chaque lot dépend de L0", L),
             ("M", "4.3 : trois sources indexables", M), ("T", "3.17 = types jamais utilisés posés", T), ("C", "comptes écrits = comptes", C),
             ("H", "héritière d'une 301 du top 10 protégée", H_), ("CITE", "citations : fichier, ligne, texte, date, ID", CITE),
             ("F1", "étape et CTA du type écrit en 1.3, selon 1.1 et 1.2", F1), ("F2", "lead magnet = celui du silo", F2),
             ("F3", "ordres : rangs, preuve avant le milieu, clôtures et CTA", F3), ("N", "section 7 : extérieur réel seulement", N),
             ("B", "garde d'entrée vide dans la commande", B),
             ("G", "positions, impressions et comptes par étape recalculés", G),
             ("G41", "4.1 égale à SILOS et MONEY_PAGE", S41), ("G43", "4.3 : sources aujourd'hui = référence", M43),
             ("A", "décisions de l'annexe A (A-D1 à A-D44)", A), ("S", "sections citées existantes", S), ("E", "aucun tiret cadratin", E),
             ("R", "15 + 20 recommandations, statut sourcé", R), ("X", "renvois de sections et de lots, colonne Lot", X),
             ("BS", "2.5 : un besoin, une page, sinon la raison", BS), ("SU", "2.9 : mots de la requête principale absents du title ou du H1", SU), ("GEL", "6.5 : pages gelées, title d'aujourd'hui, titres proposés", GEL),
             ("AP", "un formulaire dépend du lot qui change son API", AP), ("AL", "6.3 et 6.4 : l'action est dans la fiche de son lot", AL),
             ("GE", "6.5 et 1.4 : aucun title proposé pris à une autre page", GE), ("OE", "chapitre 3 : une exception par page hors du modèle", OE), ("PC", "pourcentages et rapports datés ou sourcés", PC),
             ("O", "organisms du chapitre 3 exemptés (critère 12)", O), ("CO", "1.4, 6.1, 8.2, 8.3, 8.5 : pages à décider, calendrier, lead magnets, questions", CO), ("FU", "6.0 : fusions de depublished.ts, comptes, index", FU), ("IX", "26- : adresses à demander à Google", IX), ("TB", "tables de 32- et 33- : autant de cellules que l'en-tête", TB), ("MQ", "33- : type → maquette de 29- §13, lot V, témoin", MQ), ("SM", "registre = contenus publiés par src/content", SM),
             ("CODE", "citations de code : la ligne citée porte le texte annoncé", CODE), ("C33", "comptes de 29-, 30-, 32- et 33- contre le registre, datés", C33),
             ("HE", "l'heure ne vend que les évolutions après la livraison", HE), ("DV", "« aucun devis » : exception de l'application mobile", DV),
             ("CG", "CGV : chaque clause périmée a son lot", CG), ("RV", "renvois nus : section existante, page qui y est", RV), ("ET", "1.2 : contenus qui chiffrent une prestation", ET),
             ("VN", "maquettes nommées sans version, arrêt de 29- §17", VN),
             ("K", "2.7 : cannibalisation GSC W52 recalculée", K), ("Z", "2.8 : CTR par tranche et pages désignées W52", Z)]
def ligne_de(doc, titre, pred):
    for l in bloc(doc, titre).splitlines():
        if pred(l):
            return l
    raise SystemExit(f"mutation : ligne introuvable dans {titre}")
def remplacer(doc, old, new):
    return doc.replace(old, new, 1)
def m_22(q, page=None, vol=None):
    # ligne de 2.2 posée ou remplacée pour une requête de keywords.json, avec une autre page ou un autre volume : les contrôles la lisent avant keywords.json
    def f(doc):
        k = KWQ[q]
        n = f"| `{q}` | {vol or ('n.m.' if k.get('volume') is None else k['volume'])} | `{page or k['target']}` | raison d'essai, assez longue |"
        l = next((l for l in bloc(doc, "### 2.2 ").splitlines() if l.startswith(f"| `{q}` |")), None)
        return remplacer(doc, l, n) if l else m_apres("### 2.2 ", "| `agence ia pme` |", n)(doc)
    return f
def m_mot_tu(q0=None):
    # seconde table de 2.2 : une requête dont un mot manque vraiment au texte de sa page, retirée ; la première venue, ou celle qui est nommée
    def f(doc):
        p, q = next((p, q) for p, q in a_ecrire(doc) if q0 in (None, q) and p in REGR and manquent(q, texte_source(p)))
        i = doc.index("\n| Page | Recherches par mois |")
        return doc[:i] + re.sub(re.escape(f"« {q} » (") + r"[^)]*\)", "-", doc[i:], count=1)
    return f
def ligne_29(doc, moitie=False):
    # première ligne de 2.9 dont un mot manque vraiment au title ou au H1 servis ; `moitie` : la moitié des mots au moins manque aux deux
    for c in table_de(doc, "### 2.9 ", "Page à compléter"):
        q, t = c[1].strip("« »"), tete_source(tk(c[0]))
        a, b = absents(q, t["title"]), absents(q, t["H1"])
        if (a or b) and (not moitie or 2 * len(set(a) & set(b)) >= len(pleins(q))):
            return "| " + " | ".join(c) + " |"
def m_fin(titre, entete, ajout):
    # ajout posé juste après la dernière ligne d'une table
    return lambda doc: (lambda l: remplacer(doc, l, l + "\n" + ajout))("| " + " | ".join(table_de(doc, titre, entete)[-1]) + " |")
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
def m_descend(titre, debut):
    def f(doc):  # la ligne passe sous la suivante, les rangs restent en place
        a = ligne_de(doc, titre, lambda l: l.startswith(debut)); L = bloc(doc, titre).splitlines(); b = L[L.index(a) + 1]
        return remplacer(doc, a + "\n" + b, f"| {cellules(a)[0]} |" + b.split("|", 2)[2] + f"\n| {cellules(b)[0]} |" + a.split("|", 2)[2])
    return f
def m_apres(titre, debut, nouvelle):
    def f(doc):  # dans la section seulement : une ligne de séparation se répète d'une table à l'autre
        l, i = ligne_de(doc, titre, lambda l: l.startswith(debut)), doc.index("\n" + titre)
        return doc[:i] + remplacer(doc[i:], l, l + "\n" + nouvelle)
    return f
def m_avant(titre, debut, nouvelle):
    def f(doc):
        l = ligne_de(doc, titre, lambda l: l.startswith(debut))
        return remplacer(doc, l, nouvelle + "\n" + l)
    return f
def m_ajout_req(doc):
    l = ligne_de(doc, "### 2.2 ", lambda l: l.startswith("| `agence ia pme` |"))
    return remplacer(doc, l, l + "\n| `pme agence ia` | n.m. | `/services` | requête de marque, essai |")
def m_doublon_autre_cible(doc):
    l = ligne_de(doc, "### 2.2 ", lambda l: l.startswith("| `agence ia` |"))
    return remplacer(doc, l, l + "\n" + l.replace("| `/` |", "| `/services` |", 1))
def m_cacher(titre, faux):
    # copie conforme du bloc cachée dans un commentaire HTML juste avant, bloc visible faussé
    def f(doc):
        i = doc.index("\n" + titre)
        j = min(k for k in (doc.find("\n## ", i + 1), doc.find("\n### ", i + 1)) if k != -1)
        vrai = doc[i:j]; fx = faux(vrai)
        assert fx != vrai
        return doc[:i] + "\n<!--" + vrai + "\n\n-->" + fx + doc[j:]
    return f
def m_envelopper(debut, fin, avant, apres):
    def f(doc):
        i = doc.index(debut); j = doc.index(fin, i + 1)
        return doc[:i] + avant + doc[i:j] + apres + doc[j:]
    return f
def sans_ligne(v, debut):
    return "\n".join(l for l in v.split("\n") if not l.startswith(debut))
def m_lot_cache(enveloppe):
    # juge 11, A et D : 6.3 rattache A01 à P7, lot écrit seulement dans une copie cachée de la ligne P5 à la fin du bloc 6.2
    def f(doc):
        a = ligne_de(doc, "### 6.3 ", lambda l: l.startswith("| P05 M9 |"))
        doc = remplacer(doc, a, a.replace("| L1 |", "| P7 |", 1))
        p5 = ligne_de(doc, "### 6.2 ", lambda l: l.startswith("| P5 |"))
        j = doc.index("\n### 6.3 ")
        return doc[:j] + enveloppe(p5.replace("| P5 |", "| P7 |", 1)) + doc[j:]
    return f
def m_lot_deplace(doc):
    p3 = ligne_de(doc, "### 6.2 ", lambda l: l.startswith("| P3 |"))
    doc = remplacer(doc, p3 + "\n", "")
    j = doc.index("\n### 6.3 ")
    return doc[:j] + "\n\n<!--\n" + p3 + "\n-->\n" + doc[j:]
def cacher_ligne(x, pred):
    l = next(l for l in x.split("\n") if pred(l))
    return x.replace(l, "<!--\n" + l + "\n-->", 1)
def baliser(x, debut, k):
    # cellule k de la ligne de la source qui commence par debut, précédée d'une balise
    l = next(l for l in x.split("\n") if l.startswith(debut))
    c = cellules(l); c[k] = "<span hidden>x</span>" + c[k]
    return x.replace(l, "| " + " | ".join(c) + " |", 1)
def m_source(nom, f):
    # copie de la source mutée en mémoire, passée à l'instrument ; le texte de ce fichier ne change pas
    return lambda doc: (doc, {**SOURCES, nom: (f(SOURCES[nom][0]), SOURCES[nom][1])})
PHR_28 = "Base W52 : tranche 1 à 3 : 17 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 4 à 10 : 105 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 11 à 20 : 28 pages, médiane 0 %, 0 page sous la médiane hors pages protégées."
FAUX_28 = "Tranche 1 à 3 : 9 pages, médiane 4 %, 3 pages sous la médiane ; Tranche 4 à 10 : 61 pages, médiane 2 %, 7 pages sous la médiane ; Tranche 11 à 20 : 20 pages, médiane 1 %, 4 pages sous la médiane."
def m_j12_31(debut):
    # juge 12, J12-3 et J12-4 : 16e « à faire » en 31-, ligne sans barre en tête ou « |P05 » collé, que GFM met dans la table
    return m_source("31-", lambda x: x.replace("\n\n## Limites de lecture", "\n## Limites de lecture", 1).replace("| P05 J7 |", debut + "P05 J99 fantôme | Ahrefs | Recommandation ajoutée | /x | à faire | non rattachée | J99 |\n| P05 J7 |", 1))
def m_j12_6(doc):
    # juge 12, J12-6 : source de la raison d'une ligne écartée de 6.3 cachée dans le titre d'un lien
    l = ligne_de(doc, "### 6.3 ", lambda l: l.startswith("| ") and len(cellules(l)) > 3 and cellules(l)[1] == "écartée")
    c = cellules(l); c[3] = '[raison](#r "Q38")'
    return remplacer(doc, l, "| " + " | ".join(c) + " |")
def m_def(m, definition):
    # mutation, puis définition (de lien ou de note) posée hors des sections lues, avant l'annexe A
    return lambda doc: remplacer(m(doc), "\n\n## Annexe A", "\n\n" + definition + "\n\n## Annexe A")
SANS_GFM = "/analyseur/introuvable"
def m_nb(motif, ecart=-1):
    # fausse le nombre que porte le groupe du motif, quel qu'il soit : la falsification survit au lot qui change ce nombre
    def f(doc):
        m = re.search(motif, doc)
        if not m:
            raise SystemExit(f"mutation : nombre introuvable ({motif})")
        return doc[:m.start(1)] + str(entier(m.group(1)) + ecart) + doc[m.end(1):]
    return f
def m_14(route="/essai", titre="Essai"):
    # page à créer fictive en 1.4 : les vraies lignes en sortent quand leur lot est fait
    return m_apres("### 1.4 ", "| --- |", f"| `{route}` | essai | essai | essai | `requête d'essai` | {titre} | Essai | Essai | L15 | 999 |")
def m_61(k, val):
    # coordination de 6.1 : cellule k de la première ligne faussée, ou ligne retirée (k = None), devant un calendrier où sa révision est planifiée à la semaine écrite
    def f(doc):
        l = "| " + " | ".join(table_de(doc, "### 6.1 ", "Révision planifiée")[0]) + " |"
        c = cellules(l)
        cal = [{**x, "statut": "planifié", "semainePrevue": c[2]} if x["id"] == tk(c[0]) else x for x in CAL]
        if k is None:
            return remplacer(doc, l + "\n", ""), cal
        c[k] = val
        return remplacer(doc, l, "| " + " | ".join(c) + " |"), cal
    return f
def m_cal(f):
    # copie du calendrier mutée en mémoire, passée à CO ; le texte de ce fichier ne change pas
    return lambda doc: (doc, f([dict(x) for x in CAL]))
def m_j13_4b(doc):
    # juge 13, J13-4b : route de 1.3 doublée (requête principale changée), 2.7 réécrite sur la seconde ligne
    l13 = ligne_de(doc, "### 1.3 ", lambda l: l.startswith("| `/blog/risques-claude-pme` |"))
    c = cellules(l13); c[5] = "« dangers claude pme »"
    doc = remplacer(doc, l13, l13 + "\n| " + " | ".join(c) + " |")
    l27 = ligne_de(doc, "### 2.7 ", lambda l: l.startswith("| `/blog/risques-claude-pme` |"))
    c = cellules(l27); c[1] = "« dangers claude pme »"
    c[2] = "`/blog/ai-act-pme-utilisatrice-ia` (1 impression), `/ressources/comparatifs/claude-vs-chatgpt-pme` (1 impression), `/ressources/guides/claude-pme` (6 impressions)"
    c[3] = "les trois autres lient le billet, lots P3 et P4"
    return remplacer(doc, l27, "| " + " | ".join(c) + " |")
def m_j13_5b(doc):
    # juge 13, J13-5b : raison de 6.3 sourcée par Q777, présente dans 25- seulement en note jamais appelée
    l = ligne_de(doc, "### 6.3 ", lambda l: l.startswith("| I.6 S33 "))
    c = cellules(l); c[3] = "Semrush non fourni, voir la réponse de Simon (Q777)"
    s25 = SOURCES["25-"][0].rstrip("\n") + "\n\n[^q777]: Q777 : réponse fantôme, jamais rendue.\n"
    return remplacer(doc, l, "| " + " | ".join(c) + " |"), {**SOURCES, "25-": (s25, ())}
SECONDE = "La règle désigne deux pages encore servies."
FALSIFICATIONS = [
    ("F1", "route doublée dans 1.3", "P1", m_dup("### 1.3 ")),
    ("F2", 'page fondue remise en 1.3', 'P1:/services/automatisations hors registre, ou non servie', m_apres("### 1.3 ", "| `/` |", "| `/services/automatisations` | service pilier (avec sous-services) | oui | considération | AUDIT | « automatisation » |")),
    ("F3", "page de découverte avec CTA AUDIT", "P4", m_ligne("### 1.3 ", lambda l: "| découverte | LEAD:" in l, "| LEAD:", "| AUDIT | x")),
    ("F4", "lead magnet inexistant", "P5", m_ligne("### 1.3 ", lambda l: "LEAD:diagnostic-maturite-ia" in l, "LEAD:diagnostic-maturite-ia", "LEAD:inexistant")),
    ("F5", "requête doublée vers une autre cible", "Q1", m_doublon_autre_cible),
    ("F6", "cible remplacée par une URL redirigée", "Q2", m_req("agence ia", "| `/` |", "| `/blog/claude-extension-chrome` |")),
    ("F7", "requête quasi identique sur une autre page", "Q3", m_ajout_req),
    ("F8", "« aucune » retirée pour /cgv", "Q4", m_suppr("### 2.4 ", lambda l: l.startswith("| `/cgv` |"))),
    ("F9", "requête principale d'une page protégée déplacée", 'Q5', m_22("agence automatisation ia", "/services/automatisation-n8n")),
    ("F10", 'requête du top 10 retirée à sa page protégée', 'Q8', m_22("claude pro vs claude team", "/blog/claude-max-pme")),
    ("F11", 'couple du top 10 sous le seuil déplacé', 'Q7', m_22("chatgpt vs claude", "/ressources/guides/claude-ia")),
    ("F12", "« agence automatisation ia » reciblée", "A:A-D1", m_req("agence automatisation ia", "| `/services/systemes-operationnels-ia` |", "| `/services/automatisations` |")),
    ("F13", "garantie ajoutée aux offres de la LP", "A:A-D7", m_ligne("### 3.9 ", lambda l: l.startswith("| 5 | Offres |"), "`pricing-cards`", "`pricing-cards`, `guarantee-block`")),
    ("F14", "tiret cadratin ajouté", "E", lambda doc: doc + "\u2014"),
    ("F15", "type de section inexistant", "S", m_ligne("### 3.5 ", lambda l: l.startswith("| 1 | Accroche et réponse |"), "`hero-sector`", "`hero-inexistant`")),
    ("F16", "recommandation retirée du rattachement", "R", m_suppr("### 6.3 ", lambda l: l.startswith("| A01 "))),
    ("F17", "renvoi vers une section absente", "X", lambda doc: remplacer(doc, "(section 2.3)", "(section 2.19)")),
    ("F18", "prix inventé dans le texte", "A:A-D11", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nPrix : 1 234 €.\n\n## 1. Carte du funnel")),
    ("F19", "volume faux : « agence ia » à 99 999", "V", m_cellule("### 2.2 ", "| `agence ia` |", 1, "99 999")),
    ("F20", "requête envoyée vers /mentions-legales", "Q2", m_cellule("### 2.2 ", "| `agence ia france` |", 2, "`/mentions-legales`")),
    ("F21", "requête principale inventée dans 1.3", "P6", m_cellule("### 1.3 ", "| `/tarifs` |", 5, "« agence tarif imaginaire »")),
    ("F22", "LP : nom, téléphone, budget, phrase gardée", "A:A-D8", m_ligne("### 3.9 ", lambda l: l.startswith("| 9 | Formulaire"), "Champs : e-mail professionnel, entreprise.", "Champs : nom, téléphone, budget.")),
    ("F23", 'mot absent du texte de sa page, plus dit en 2.2', 'W', m_mot_tu()),
    ("F24", 'couple du top 10 confié à une autre ville', 'Q8', m_22("agence llm strasbourg", "/implantations/lille")),
    ("F25", "lot sans dépendance à L0", "L", m_cellule("### 6.2 ", "| L2 |", 1, "-")),
    ("F26", "« claude team » envoyée vers le blog", "A:A-D31", m_cellule("### 2.2 ", "| `claude team` |", 2, "`/blog/claude-pro-vs-team`")),
    ("F27", 'implantation à deux sources en 4.3', 'M', m_apres("### 4.3 ", "| --- |", "| `/implantations/lyon` | 2 | `/agence`, `/agence/methode` |")),
    ("F28", "ligne retirée de 3.17", "T", m_suppr("### 3.17 ", lambda l: l.startswith("| `welcome-section` |"))),
    ("F29", "clause D29 retirée de 3.6", "A:A-D35", m_ligne("### 3.6 ", lambda l: l.startswith("| 2 | Réponse |"), "se fait à distance depuis Bordeaux", "se fait depuis Bordeaux")),
    ("F30", "requête ajoutée aux thérapeutes", "A:A-D29", m_cellule("### 2.2 ", "| `agence ia france` |", 2, "`/secteurs/therapeutes`")),
    ("F31", "D30 retirée de la ligne actualité", "A:A-D36", m_ligne("### 1.1 ", lambda l: l.startswith("| actualité |"), "(D30 de R1)", "")),
    ("F32", '« agence ia toulouse » envoyée à Lille en 2.2', 'Q1', m_22("agence ia toulouse", "/implantations/lille")),
    ("F33", "volume d'avant les exports remis : anthropic academy 2 400", 'V', m_22("anthropic academy", vol="2\u202f400")),
    ("F34", "citation de la mauvaise ligne (25-:39 → :40)", "CITE", lambda doc: remplacer(doc, "(Q33, `25-reponses-simon-2026-12-07.md:39`), en ligne", "(Q33, `25-reponses-simon-2026-12-07.md:40`), en ligne")),
    ("F35", "requête hors de keywords.json qui n'est pas la marque", "V", m_req("waimia", "requête de marque, ", "requête oubliée, ")),
    ("F258", "volume null alors qu'une source du dépôt colle un volume (« anthropic academy », 2 400 en 31-)", 'V', lambda doc: (m_22("anthropic academy", vol="n.m.")(doc), {**KWQ, "anthropic academy": {**KWQ["anthropic academy"], "volume": None}})),
    ("F36", "décision datée sans source qui la contient", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nRègle : décision du 29/02 (`docs/seo/journal.md:3675`).\n\n## 1. Carte du funnel")),
    ("F37", "ID de R1 inexistant", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nVoir D77 de R1.\n\n## 1. Carte du funnel")),
    ("F38", "étape de 1.3 contraire au type", "F1", m_ligne("### 1.3 ", lambda l: l.startswith("| `/secteurs/batiment` |"), "| considération | AUDIT |", "| découverte | LEAD:calculateur-roi-ia |")),
    ("F39", "lead magnet d'un autre silo", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/claude-ia` |"), "LEAD:guide-achat-claude-pme", "LEAD:charte-ia-entreprise")),
    ("F40", "clôture du guide retirée", "F3", m_suppr("### 3.10 ", lambda l: l.startswith("| 14 | Clôture |"))),
    ("F41", "clôture du secteur vers LEAD", "F3", m_ligne("### 3.5 ", lambda l: l.startswith("| 11 | Maillage et clôture |"), "`AUDIT`", "`LEAD`")),
    ("F42", "remerciement en AUCUN", "P4", m_ligne("### 1.3 ", lambda l: l.startswith("| `/bienvenue/contact` |"), "| APPEL15 |", "| AUCUN |")),
    ("F43", "question Semrush ajoutée en section 7", "N", lambda doc: remplacer(doc, "| accord client |", "| accès | export Semrush | volumes | « Peux-tu exporter Semrush ? » |\n| accord client |")),
    ("F44", "héritière d'une 301 retirée de 2.6", "H", m_suppr("### 2.6 ", lambda l: l.startswith("| `/ressources/guides/claude-in-chrome-entreprise` |"))),
    ("F45", "requête du top 10 de l'URL redirigée, hors de son héritière", 'Q8', m_22("extension claude chrome", "/blog/claude-code-skills")),
    ("F46", 'lots en boucle : L3 attend P4, qui attend L3', 'L:L3 dépend de lui-même', m_cellule("### 6.2 ", "| L3 |", 1, "L0, P4")),
    ("F47", "section Claude ajoutée à l'accueil", "A:A-D9", lambda doc: remplacer(doc, "| 3 | Preuve | `case-card-grid` | Cas clients avec accord", "| 2 bis | Claude | `feature-zigzag` | À ajouter : une section Claude. |\n| 3 | Preuve | `case-card-grid` | Cas clients avec accord")),
    ("F48", 'compte des pages sans requête faux en 2.4', 'C', m_nb(r"### 2\.4 Pages indexables sans requête \((\d+)\)")),
    ("F259", "page déjà visée par keywords.json remise en 2.4", "C", m_apres("### 2.4 ", "| `/cgv` |", "| `/services/shopify` | aucune | - | aucune : essai |")),
    ("F260", 'page de 2.4 sans raison', 'C:2.4 : /cgv sans raison', m_cellule("### 2.4 ", "| `/cgv` |", 1, "-")),
    ("F49", "marqueur de début renommé : bloc extrait vide", "RUN", lambda doc: remplacer(doc, "\n<!-- controle:debut -->\n", "\n<!-- controle:début -->\n")),
    ("F50", "ligne finale du code retirée", "RUN", lambda doc: remplacer(doc, '    print(f"FIN : code {code}")\n', "")),
    ("F54", '« price lovable » : mot présent seulement dans les champs anglais, ligne retirée', 'W:« price lovable » : * absents de /services/mvp-saas, sans ligne en 2.2', m_mot_tu("price lovable")),
    ("F55", "question tranchée par Q1 ajoutée en section 7", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| montant | secteurs | pages secteurs | « Faut-il réécrire tous les secteurs ? » |\n| geste dans un compte |")),
    ("F56", 'position de 2.6 modifiée (« claude pro vs claude team » 4,6 → 6,4)', 'G', lambda doc: remplacer(doc, "| « claude pro vs claude team » | 4,6 |", "| « claude pro vs claude team » | 6,4 |")),
    ("F57", "position W52 de 2.3 modifiée (18,0 → 17,0)", "G", lambda doc: remplacer(doc, "le billet sort à 18,0 avec 195 impressions", "le billet sort à 17,0 avec 195 impressions")),
    ("F262", 'position W51 fausse (18,4 → 17,4)', 'G', lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\n« application métier sur mesure » sort sur `/blog/application-metier-exemples-pme` à 17,4 avec 250 impressions en W51.\n\n## 1. Carte du funnel")),
    ("F263", "nombre W50 juste sur une ligne qui n'écrit pas W50", "G", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\n« application métier sur mesure » sort sur `/blog/application-metier-exemples-pme` à 25,5 avec 491 impressions.\n\n## 1. Carte du funnel")),
    ("F264", 'impressions W52 de 2.7 faussées (33 → 34)', 'G', lambda doc: remplacer(doc, "| `/` (33 impressions) | écart : exception top 10 de 2.6 |", "| `/` (34 impressions) | écart : exception top 10 de 2.6 |")),
    ("F58", 'position en prose modifiée (hub des formations 34,8 → 14,8)', 'G', lambda doc: remplacer(doc, "contre 34,8 pour le hub `/formations`", "contre 14,8 pour le hub `/formations`")),
    ("F59", 'impressions modifiées en 2.2 (13 → 23)', 'G', lambda doc: remplacer(doc, "(9,7, 13 impressions)", "(9,7, 23 impressions)")),
    ("F60", "compte par étape de 1.1 modifié (découverte)", "G", m_nb(r"indexables : découverte (\d+)", -30)),
    ("F61", "lead magnet de 4.1 modifié (claude)", "G41", lambda doc: remplacer(doc, "| `/services/integration-claude` | `/ressources/guides/claude-ia` | `guide-achat-claude-pme` |", "| `/services/integration-claude` | `/ressources/guides/claude-ia` | `charte-ia-entreprise` |")),
    ("F62", 'compte de sources de 4.3 contraire à la référence (/agence écrit 3)', 'G43', m_apres("### 4.3 ", "| --- |", "| `/agence` | 3 | `/`, `/services`, `/tarifs` |")),
    ("F63", "code retiré de la clause d'exception de 3.10", "F3", lambda doc: remplacer(doc, "clôt par `footer-cta-band` avec `APPEL15` au rang 14", "clôt par `footer-cta-band` au rang 14")),
    ("F67", "prix inventé dans l'option des mini-outils", "A:A-D11", lambda doc: remplacer(doc, "le palier de 19 à 49 €", "le palier de 19 à 79 €")),
    ("F68", 'position sur une ligne sans page : ancre de page retirée (automatisation comptable)', 'G', lambda doc: remplacer(doc, "- « automatisation comptable » : le guide `/ressources/guides/automatisation-comptable`. Google y classe", "- « automatisation comptable » : le guide. Google y classe")),
    ("F69", "compte de l'en-tête 1.3 modifié", "C", m_nb(r"### 1\.3 Place de chaque page \((\d+) lignes\)")),
    ("F70", "compte de types de l'introduction modifié", "C", m_nb(r"\(\d+ lignes, (\d+) types", 1)),
    ("F51", 'décision du 6/12 citée sur la ligne voisine', 'CITE', lambda doc: remplacer(remplacer(doc, "`docs/state/20-goal-seo-geo-conversion.md:4`", "`docs/state/20-goal-seo-geo-conversion.md:6`"), "`docs/state/21-goal-seo-geo-registre.md:79`", "`docs/state/21-goal-seo-geo-registre.md:78`")),
    ("F52", "renvoi ancré décalé d'une ligne (26-:10 → :9)", "CITE", lambda doc: remplacer(doc, "(« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`)", "(« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:9`)")),
    ("F53", "ancre retirée d'un renvoi à 29-", "CITE", lambda doc: remplacer(doc, "(« Débordement horizontal sur tout le build, aux deux tailles », `29-goal-excellence-pages.md:97`)", "(`29-goal-excellence-pages.md:97`)")),
    ("F71", 'guide servi retiré des « oui » du registre (en mémoire)', 'SMa', lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F73", 'page noindex de la source marquée « oui »', 'SMc', lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F236", 'page fondue encore « oui » au registre', 'SMd', lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F74", 'ligne de 2.2 vers une autre page que keywords.json', 'Q1', m_22("freelance ia", "/services/automatisation-n8n")),
    ("F75", "volume d'une source remplacé par n.m.", 'V', m_22("agence llm strasbourg", vol="n.m.")),
    ("F76", "question de montant tranchée par Q25 ajoutée en section 7", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| montant | prix du sprint des landings | offres des LP (L7b) | « Quel montant de sprint afficher sur les landings ? » |\n| geste dans un compte |")),
    ("F77", "offres Anthropic ajoutées à l'accueil", "A:A-D9", lambda doc: remplacer(doc, "| 9 | Clôture | `footer-cta-band` |", "| 8 bis | Modèles | `offer-rail` | Offres Anthropic mises en avant sur l'accueil. |\n| 9 | Clôture | `footer-cta-band` |")),
    ("F78", "compte de « à distance » faux pour Toulouse", "A:A-D35", lambda doc: remplacer(doc, "« à distance » 17, 10 et 11 fois", "« à distance » 27, 10 et 11 fois")),
    ("F79", "organism Hero remis à l'accueil", "O", m_ligne("### 3.1 ", lambda l: l.startswith("| 1 | Accroche |"), "| `hero-home` |", "| organism Hero |")),
    ("F80", "exemption sans comportement", "O", lambda doc: remplacer(doc, "organism ContactForm (formulaire de `/contact`)", "organism ContactForm (présentation)")),
    ("F81", "requête principale inventée en colonne 2 de 2.6", "Q5", lambda doc: remplacer(doc, "| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » |", "| `/blog/questionnaire-securite-ia` | « questionnaire ia inventé » |")),
    ("F82", "compte des indexables de la section 0 faux", "C", m_nb(r"dont (\d+) indexables")),
    ("F83", "compte des requêtes en attente faux", "C", m_nb(r" ; (\d+) requêtes? en attente de leur page")),
    ("F84", 'fourchette des mini-outils présentée comme retenue', 'A:A-D11', lambda doc: remplacer(doc, "le palier de 19 à 49 € est une proposition de Claude (« la fourchette de 19 à 49 € est une proposition de Claude, à fixer après mesure du coût réel », `25-reponses-simon-2026-12-07.md:49`)", "le palier de 19 à 49 € est retenu")),
    ("F85", "page protégée par requête suivie retirée de 2.6", "Q5", m_suppr("### 2.6 ", lambda l: l.startswith("| `/ressources/guides/claude-cowork` |"))),
    ("F87", "statut d'indexation de 1.3 contraire au registre", 'P1', m_ligne("### 1.3 ", lambda l: l.startswith("| `/blog/questionnaire-securite-ia` |"), "| oui |", "| noindex |")),
    ("F86", "exception du couple « n8n prix » retirée", "Q8", m_suppr("### 2.6 ", lambda l: l.startswith("- exception top 10 `n8n prix`"))),
    ("F88", "raison vidée sur une ligne écartée de 6.3", "R", m_cellule("### 6.3 ", "| I.6 S33 ", 3, "-")),
    ("F89", "lot inexistant dans la colonne Lot de 6.3", "X", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "P42")),
    ("F90", "nombre de deux chiffres faux sur sa ligne citée (88 → 87)", "CITE", lambda doc: remplacer(doc, "Le registre compte 88 types jamais utilisés sur 225", "Le registre compte 87 types jamais utilisés sur 225")),
    ("F207", "1.3 : magnet du silo à la place de la bande servie (claude-rgpd-pme)", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/claude-rgpd-pme` |"), "LEAD:kit-conformite-claude-entreprise", "LEAD:guide-achat-claude-pme")),
    ("F237", "1.3 : magnet d'avant la PR #387 à la place du champ lead_magnet du JSON (agent-ia-definition)", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/agent-ia-definition` |"), "LEAD:grille-cadrage-agent-ia", "LEAD:grille-taches-a-automatiser")),
    ("F209", 'variable qui allume la relance retirée du contenu de L7a', 'A:A-D40', m_ligne("### 6.2 ", lambda l: l.startswith("| L7a |"), "`RELANCE_SECRET` attend", "elle attend")),
    ("F91", 'D23 retirée du lot L13', 'A:A-D44', m_ligne("### 6.2 ", lambda l: l.startswith("| L13 |"), " (D23 de R1)", "")),
    ("F178", 'L13 recrée une page de classement', 'A:A-D44', m_ligne("### 6.2 ", lambda l: l.startswith("| L13 |"), "L13 ne crée pas de page", "L13 crée une page, avec une grille publique")),
    ("F179", "couple à fragments remis sous le seuil en 2.6", "Q7", lambda doc: remplacer(doc, "- `/blog/mods-claude-code-securite-pme` :", "- `/blog/claude-pro-vs-team` : « claude pro vs team », 9, 2 impression(s)\n- `/blog/mods-claude-code-securite-pme` :")),
    ("F92", "page cannibalisée retirée de 2.7", "K", m_suppr("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"))),
    ("F93", "compte de la tranche 4 à 10 modifié", "Z", lambda doc: remplacer(doc, "tranche 4 à 10 : 105 pages", "tranche 4 à 10 : 90 pages")),
    ("F94", "nombre faux sur sa ligne citée (18 000 → 18 001, 31-:131)", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nEssai (volume 18 001, 31-:131).\n\n## 1. Carte du funnel")),
    ("F96", "page désignée retirée de 2.8", "Z", m_suppr("### 2.8 ", lambda l: l.startswith("| `/ressources/comparatifs/mistral-vs-claude-pme` |"))),
    ("F97", "impressions d'une page désignée modifiées (89 → 56)", 'Z', m_cellule("### 2.8 ", "| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` |", 1, "56")),
    ("F98", "étape hors des cinq en 1.3", "P2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/secteurs/batiment` |"), "| considération |", "| réflexion |")),
    ("F99", "lot inexistant cité dans le corps (P42)", "X", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nVoir le lot P42.\n\n## 1. Carte du funnel")),
    ("F100", '« J+3 » dans la colonne Pages de L7c', 'A:A-D40', m_cellule("### 6.2 ", "| L7c |", 3, "`/contact`, `/audit-ia-pme` (relance J+3)")),
    ("F101", "question de la section 7 tranchée par une sous-puce de 25- (OmniaKey)", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| accord client | x | y | « Peut-on revendre un accès brut aux LLM, sur le modèle d'OmniaKey ? » |\n| geste dans un compte |")),
    ("F102", "raison sourcée par une question absente de 25- (Q999)", "R", m_cellule("### 6.3 ", "| I.6 S33 ", 3, "Semrush non fourni (Q999)")),
    ("F103", "ligne de 6.3 en « bloquée »", "R", m_cellule("### 6.3 ", "| I.6 S33 ", 1, "bloquée")),
    ("F104", "libellé de 6.3 changé d'un caractère", "R", m_cellule("### 6.3 ", "| A03 « n8n templates » |", 0, "A03 « n8n template »")),
    ("F105", "lot inexistant en 6.3 (P9)", "R", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "P9")),
    ("F106", "page non cannibalisée ajoutée à 2.7", "K", m_apres("### 2.7 ", "| `/tarifs` |", "| `/contact` | « contact » | `/agence` (1 impression) | essai |")),
    ("F107", "autre page ajoutée à une ligne de 2.7", "K", m_ligne("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"), "`/tarifs/marketing-digital` (2 impressions)", "`/tarifs/marketing-digital` (2 impressions), `/contact` (1 impression)")),
    ("F108", "compte de l'en-tête 2.7 modifié", 'K', m_nb(r"### 2\.7 [^\n]*\((\d+) pages\)")),
    ("F109", "page non désignée ajoutée à 2.8", "Z", m_apres("### 2.8 ", "| `/ressources/comparatifs/mistral-vs-claude-pme` |", "| `/contact` | 10 | 0 | P1 | essai |")),
    ("F110", "lot hors P1 à P5 en 2.8 (L1)", "Z", m_cellule("### 2.8 ", "| `/ressources/comparatifs/mistral-vs-claude-pme` |", 3, "L1")),
    ("F111", "ligne de 2.7 doublée avant la vraie (K1c, juge 8)", "K", m_avant("### 2.7 ", "| `/ressources/guides/claude-cowork` |", "| `/ressources/guides/claude-cowork` | « claude cowork » | `/contact`, `/agence` | inventé, lot P1 |")),
    ("F112", "ligne /tarifs de 2.7 doublée avant (K1, juge 8)", "K", m_avant("### 2.7 ", "| `/tarifs` |", "| `/tarifs` | « tarif agence ia » | `/contact` (9 impressions), `/agence` (3 impressions) | inventé |")),
    ("F113", 'en-tête 2.7 à deux comptes (K2, juge 8)', 'K', lambda doc: re.sub(r"(### 2\.7 [^\n]*)\((\d+) pages\)", r"\1(\2 pages) (\2 pages)", doc, count=1)),
    ("F114", "ligne de 2.8 doublée avant, chiffres faux (Z1, juge 8)", "Z", m_avant("### 2.8 ", "| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` |", "| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | 999 | 7 | P4 | inventé |")),
    ("F115", 'seconde phrase de tranche en 2.8 (Z2, juge 8)', 'Z', lambda doc: remplacer(doc, SECONDE, "Second relevé : tranche 1 à 3 : 99 pages, médiane 5 %, 7 pages sous la médiane hors pages protégées. " + SECONDE)),
    ("F116", "recommandation retirée de 6.4", "R", m_suppr("### 6.4 ", lambda l: l.startswith("| K.10 Semrush SEO Writing Assistant |"))),
    ("F117", "statut « à vérifier » laissé en 6.4", "R", m_cellule("### 6.4 ", "| P04 §4.4 ", 1, "à vérifier")),
    ("F118", "ligne écartée de 6.4 sans source", "R", m_cellule("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", 3, "outil non utilisé")),
    ("F119", "lot inexistant en 6.4 (P9)", "R", m_cellule("### 6.4 ", "| P04 §4.4 ", 2, "P9")),
    ("F120", "juge 9, m1 : ligne de 6.4 sans barre en tête", "R:6.4 : ligne hors de la forme de tableau", m_apres("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", "K.10 Semrush SEO Writing Assistant | à faire | P99 | contradiction |")),
    ("F121", "juge 9, m3b : page de 2.7 sans barre en tête", "K:2.7 : ligne hors de la forme de tableau", m_apres("### 2.7 ", "| `/tarifs` |", "`/contact` | - | `/tarifs` | écart inventé, page non cannibalisée |")),
    ("F122", "juge 9, m4b : ligne de 2.7 doublée et indentée", "K:2.7 : ligne hors de la forme de tableau", m_apres("### 2.7 ", "| `/tarifs` |", "  | `/tarifs` | « tarif agence ia » | `/tarifs/marketing-digital` (2 impressions) | aucun traitement : `/tarifs` cède la requête |")),
    ("F123", "juge 9, m5 : page de 2.8 sans barre en tête", "Z:2.8 : ligne hors de la forme de tableau", m_apres("### 2.8 ", "| `/ressources/comparatifs/mistral-vs-claude-pme` |", "`/contact` | 999 | 0 | P1 | inventé |")),
    ("F124", "ligne de 2.7 détachée par une ligne vide", "K:2.7 : ligne hors de la forme de tableau", m_avant("### 2.7 ", "| `/ressources/guides/claude-cowork` |", "")),
    ("F125", "ligne de 6.4 dans un commentaire HTML", "R:6.4 : titre ou table hors du rendu", lambda doc: remplacer(doc, ligne_de(doc, "### 6.4 ", lambda l: l.startswith("| P04 §26.3 5 articles")), "<!--\n" + ligne_de(doc, "### 6.4 ", lambda l: l.startswith("| P04 §26.3 5 articles")) + "\n-->")),
    ("F126", "route sans backticks ajoutée en 2.7", "K:2.7 : ligne hors de la forme de tableau", m_apres("### 2.7 ", "| `/tarifs` |", "| /contact | - | `/tarifs` (1 impression) | écart inventé |")),
    ("F127", "ligne « | Recommandation » au milieu de 6.4", "R:6.4 : Recommandation P99 hors des « à vérifier » de 31-", m_apres("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", "| Recommandation P99 | à faire | P99 | contradiction |")),
    ("F128", "ligne de séparation au milieu de 6.4", "R:6.4 : ligne hors de la forme de tableau", m_apres("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", "| --- | --- | --- | --- |")),
    ("F130", 'juge 10, M1 : 6.3 conforme cachée, 6.3 visible faussée', 'R:6.3 : titre ou table hors du rendu', m_cacher("### 6.3 ", lambda v: v.replace("| P05 M9 | L1 |", "| P05 M9 | P42 |").replace("| A03 « n8n templates » | faite |", "| A03 « n8n templates » | bloquée |"))),
    ("F131", 'juge 10, M2 : 2.7 cachée, visible sans /tarifs, « 2.7. »', 'K:2.7 : titre ou table hors du rendu', m_cacher("### 2.7 ", lambda v: re.sub(r"### 2\.7 (.*)\(\d+ pages\)", r"### 2.7. \1(10 pages)", sans_ligne(v, "| `/tarifs` |")))),
    ("F132", 'juge 10, M3 : 2.8 cachée, visible faussée, « 2.8. »', 'Z:2.8 : titre ou table hors du rendu', m_cacher("### 2.8 ", lambda v: remplacer(remplacer(v, "| 89 | 0 | P4 |", "| 56 | 3 | P9 |"), "tranche 1 à 3 : 17 pages, médiane 0 %", "tranche 1 à 3 : 99 pages, médiane 50 %").replace("### 2.8 ", "### 2.8. "))),
    ("F133", "juge 10, M4 : table 6.4 dans <pre>", "R:6.4 : titre ou table hors du rendu", m_envelopper("\n| Recommandation (31-) | Statut | Lot |", "\n## 7.", "\n<pre>", "\n\n</pre>")),
    ("F134", "juge 10, M6 : 6.3 et 6.4 dans un commentaire", "R:6.3 : titre ou table hors du rendu", m_envelopper("\n### 6.3 ", "\n## 7.", "\n<!--", "\n\n-->")),
    ("F135", "table 2.8 en bloc de code indenté", "Z:2.8 : titre ou table hors du rendu", lambda doc: doc.replace(bloc(doc, "### 2.8 "), "\n".join(("    " + l if l.startswith("| ") else l) for l in bloc(doc, "### 2.8 ").split("\n")), 1)),
    ("F136", "<details> collé au titre de 6.4", "R:6.4 : titre ou table hors du rendu", m_envelopper("\n### 6.4 ", "\n## 7.", "\n<details>", "")),
    ("F137", '2.7 cachée, copie visible faussée sous un titre setext', 'K:2.7 : titre ou table hors du rendu', m_cacher("### 2.7 ", lambda v: re.sub(r"### (2\.7 .*)\(\d+ pages\)", r"\1(10 pages)\n---", sans_ligne(v, "| `/tarifs` |")))),
    ("F138", "balise <span> non fermée collée au titre de 6.3", "R:6.3 : titre ou table hors du rendu", m_envelopper("\n### 6.3 ", "\n## 7.", "\n<span>", "")),
    ("F139", "bloc 2.8 dans un bloc de code clôturé", "Z:2.8 : titre ou table hors du rendu", m_envelopper("\n### 2.8 ", "\n## 3.", "\n" + "`" * 3, "\n" + "`" * 3)),
    ("F140", "juge 11, A : lot P7 caché en commentaire dans 6.2, cité en 6.3", "R:6.2 : titre ou table hors du rendu", m_lot_cache(lambda l: "\n\n<!--\n" + l + "\n-->\n")),
    ("F141", "juge 11, D : lot P7 caché en bloc de code dans 6.2", "R:6.2 : titre ou table hors du rendu", m_lot_cache(lambda l: "\n\n" + "`" * 3 + "text\n" + l + "\n" + "`" * 3 + "\n")),
    ("F142", "juge 11, B : ligne P3 de 6.2 déplacée en commentaire", "Z:6.2 : titre ou table hors du rendu", m_lot_deplace),
    ("F143", 'juge 11, E : lot de 6.3 dans <span hidden>', 'R:6.3 : balise HTML dans une cellule', m_ligne("### 6.3 ", lambda l: l.startswith("| P05 M9 |"), "| L1 |", "| <span hidden>L1</span> |")),
    ("F144", "autre page de 2.7 dans <span hidden>", "K:2.7 : balise HTML dans une cellule", m_ligne("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"), "`/tarifs/marketing-digital`", "<span hidden>`/contact`</span> `/tarifs/marketing-digital`")),
    ("F145", "lot de 2.8 dans <span hidden>", "Z:2.8 : balise HTML dans une cellule", m_ligne("### 2.8 ", lambda l: l.startswith("| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` |"), "| P4 |", "| <span hidden>P4</span> |")),
    ("F146", "ligne de 1.3 dans un commentaire HTML", "K:1.3 : titre ou table hors du rendu", lambda doc: remplacer(doc, ligne_de(doc, "### 1.3 ", lambda l: l.startswith("| `/tarifs` |")), "<!--\n" + ligne_de(doc, "### 1.3 ", lambda l: l.startswith("| `/tarifs` |")) + "\n-->")),
    ("F147", "requête principale de 1.3 dans <span hidden>", "K:1.3 : balise HTML dans une cellule", m_ligne("### 1.3 ", lambda l: l.startswith("| `/tarifs` |"), "| « ", "| <span hidden>« ")),
    ("F148", "lot de 6.2 dans <span hidden>", "R:6.2 : balise HTML dans une cellule", m_ligne("### 6.2 ", lambda l: l.startswith("| P5 |"), "| P5 |", "| <span hidden>P5</span> |")),
    ("F149", "</details> de 1.3 collé au titre suivant", "K:1.3 : titre ou table hors du rendu", lambda doc: remplacer(doc, "\n</details>\n\n### 1.4 ", "\n</details>\n### 1.4 ")),
    ("F150", "31- (copie) : ligne « à faire » en commentaire", "R:31- : texte hors du rendu", m_source("31-", lambda x: cacher_ligne(x, lambda l: l.startswith("| ") and len(cellules(l)) > 4 and cellules(l)[4] == "à faire"))),
    ("F151", "31- (copie) : statut dans une balise", "R:31- : balise HTML dans une cellule", m_source("31-", lambda x: x.replace("| à faire |", "| <span hidden>à vérifier</span>à faire |", 1))),
    ("F152", "25- (copie) : ligne de Q38 en commentaire", "R:25- : texte hors du rendu", m_source("25-", lambda x: cacher_ligne(x, lambda l: re.search(r"\bQ38\b", l)))),
    ("F153", "30- §4 (copie) : ligne de page en commentaire", "K:30- §4 : texte hors du rendu", m_source("30- §4", lambda x: cacher_ligne(x, lambda l: l.startswith("| `/tarifs` |")))),
    ("F154", "30- §4 (copie) : indexation dans une balise", "Z:30- §4 : balise HTML dans une cellule", m_source("30- §4", lambda x: baliser(x, "| `/tarifs` |", 2))),
    ("F155", "route sans backticks ajoutée en 1.3", "K:1.3 : ligne hors de la forme de tableau", m_apres("### 1.3 ", "| `/tarifs` |", "| /contact | décision | oui | décision | CONTACT | « tarif agence ia » |  | conversion |")),
    ("F156", "ligne de 6.2 sans barre en tête", "Z:6.2 : ligne hors de la forme de tableau", m_apres("### 6.2 ", "| P5 |", "P9 | L0 | lot inventé | - | - | 1 | - |")),
    ("F157", "juge 12, J12-1 : phrases de tranche dans un titre de lien, chiffres faux visibles", "Z:2.8 : nœud link titré dans un paragraphe", lambda doc: remplacer(doc, PHR_28, '[Base W52](#z "' + PHR_28[len("Base W52 : "):-1] + '") : ' + FAUX_28)),
    ("F158", "juge 12, J12-2 : phrases de tranche dans <span hidden>", "Z:2.8 : nœud html dans un paragraphe", lambda doc: remplacer(doc, PHR_28, "Base W52<span hidden> : " + PHR_28[len("Base W52 : "):-1] + "</span> : " + FAUX_28)),
    ("F159", "juge 12, J12-3 : 31- (copie), « à faire » sans barre en tête", "R:16 recommandations au lieu de 15", m_j12_31("")),
    ("F160", "juge 12, J12-4 : 31- (copie), « |P05 » collé", "R:16 recommandations au lieu de 15", m_j12_31("|")),
    ("F161", "juge 12, J12-5 : code à espaces « ` /contact ` » en 2.7", "K:/ : autres pages écrites ['/contact', '/services/agents-ia'] ≠ ['/services/agents-ia']", m_ligne("### 2.7 ", lambda l: l.startswith("| `/` |"), "`/services/agents-ia` (1 impression) |", "`/services/agents-ia` (1 impression), ` /contact ` |")),
    ("F162", "juge 12, J12-6 : source de 6.3 dans un titre de lien", "R:6.3 : nœud link titré dans une cellule lue", m_j12_6),
    ("F163", 'nœud html (<span hidden>) dans une cellule de 6.3', 'R:6.3 : nœud html dans une cellule lue', m_ligne("### 6.3 ", lambda l: l.startswith("| P05 M9 |"), "| L1 |", "| <span hidden>L1</span> |")),
    ("F164", "nœud linkReference titré par sa définition en 6.4", "R:6.4 : nœud linkReference dans une cellule lue", m_def(m_cellule("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", 3, "[raison][r]"), '[r]: #q "Q38"')),
    ("F165", "nœud image en 6.4", "R:6.4 : nœud image dans une cellule lue", m_cellule("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", 3, "![Q38](#q)")),
    ("F166", "nœud imageReference en 6.2", "R:6.2 : nœud imageReference dans une cellule lue", m_def(m_ligne("### 6.2 ", lambda l: l.startswith("| P5 |"), "| P5 |", "| P5 ![P7][i] |"), "[i]: #i")),
    ("F167", "nœud delete en 2.7", "K:2.7 : nœud delete dans une cellule lue", m_ligne("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"), "`/tarifs/marketing-digital`", "~~`/contact`~~ `/tarifs/marketing-digital`")),
    ("F168", "lien titré dans la requête principale de 1.3", "K:1.3 : nœud link titré dans une cellule lue", m_ligne("### 1.3 ", lambda l: l.startswith("| `/tarifs` |"), "| « tarif agence ia » |", '| [« tarif agence ia »](#t "agence ia") |')),
    ("F169", "nœud footnoteReference en 2.8", "Z:2.8 : nœud footnoteReference dans une cellule lue", m_def(m_ligne("### 2.8 ", lambda l: l.startswith("| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` |"), "| P4 |", "| P4[^n] |"), "[^n]: P9")),
    ("F170", "seconde table 2.7 dans une citation", "K:2.7 : 2 tables dans l'arbre GFM au lieu d'une", lambda doc: remplacer(doc, "\n### 2.8 ", "\n> | Page | Requête | Autres pages | Traitement |\n> | --- | --- | --- | --- |\n> | `/contact` | - | `/tarifs` | inventé |\n\n### 2.8 ")),
    ("F171", "second titre 6.2 dans une citation", "Z:6.2 : titre absent, multiple ou hors libellé dans l'arbre GFM", lambda doc: remplacer(doc, "\n### 6.3 ", "\n> ### 6.2 Lots\n\n### 6.3 ")),
    ("F172", "31- (copie) : statut dans un lien titré", "R:31- : nœud link titré dans une cellule lue", m_source("31-", lambda x: x.replace("| faite | R2 J7 (#235) |", '| [faite](#x "à faire") | R2 J7 (#235) |', 1))),
    ("F173", "30- §4 (copie) : indexation dans un lien titré", "Z:30- §4 : nœud link titré dans une cellule lue", m_source("30- §4", lambda x: x.replace("| `/tarifs` | p:tarifs.astro | oui |", '| `/tarifs` | p:tarifs.astro | [oui](#x "non") |', 1))),
    ("F177", "juge 10, M5 : seconde phrase de tranche, majuscule en tête", "Z:tranche 1 à 3 : 2 phrases au lieu d'une", lambda doc: remplacer(doc, SECONDE, SECONDE + " Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.")),
    ("F180", "juge 13, J13-1 : phrases de tranche dans une note jamais appelée", "Z:2.8 : nœud footnoteDefinition dans la section", lambda doc: remplacer(remplacer(doc, PHR_28, "Base W52 : positions 1 à 3, 9 pages, médiane 4 % ; positions 4 à 10, 61 pages, médiane 2 % ; positions 11 à 20, 20 pages, médiane 1 %."), "\n\n| Page | Impressions W52", "\n\n[^t]: " + PHR_28 + "\n\n| Page | Impressions W52")),
    ("F181", "juge 13, J13-2c : seconde phrase, espace insécable avant « : »", "Z:tranche 1 à 3 : 2 phrases au lieu d'une", lambda doc: remplacer(doc, SECONDE, SECONDE + " Tranche 1 à 3\u00a0: 40 pages, médiane 0 %, 9 pages sous la médiane hors pages protégées.")),
    ("F182", "juge 13, J13-2b : seconde phrase, « à » décomposé", "Z:tranche 1 à 3 : 2 phrases au lieu d'une", lambda doc: remplacer(doc, SECONDE, SECONDE + " Tranche 1 a\u0300 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.")),
    ("F183", "juge 13, J13-3b : 31- (copie), « à faire » à espace insécable", "R:16 recommandations au lieu de 15", m_source("31-", lambda x: x.replace("| faite | R2 J7 (#235) |", "| à\u00a0faire | R2 J7 (#235) |", 1))),
    ("F184", "juge 13 : 31- (copie), « à faire » suivi d'une espace sans chasse", "R:16 recommandations au lieu de 15", m_source("31-", lambda x: x.replace("| P05 J7 |", "| P05 J99 fantôme | Ahrefs | Recommandation ajoutée | /x | à faire\u200b | non rattachée | J99 |\n| P05 J7 |", 1))),
    ("F185", "juge 13, J13-4b : route de 1.3 doublée", "K:/blog/risques-claude-pme écrite 2 fois en 1.3", m_j13_4b),
    ("F186", "juge 13, J13-5b : Q777 dans une note non appelée de 25- (copie)", "R:25- : nœud footnoteDefinition dans la source", m_j13_5b),
    ("F187", "définition de lien dans la section 6.3", "R:6.3 : nœud definition dans la section", lambda doc: remplacer(doc, "\n### 6.4 ", "\n\n[q]: #q \"Q38\"\n\n### 6.4 ")),
    ("F188", "note dans la section 2.7", "K:2.7 : nœud footnoteDefinition dans la section", lambda doc: remplacer(doc, "\n### 2.8 ", "\n[^k]: `/contact`\n\n### 2.8 ")),
    ("F189", "31- (copie) : note ajoutée", "R:31- : nœud footnoteDefinition dans la source", m_source("31-", lambda x: x.rstrip("\n") + "\n\n[^f]: à faire\n")),
    ("F190", "25- (copie) : définition de lien ajoutée", "R:25- : nœud definition dans la source", m_source("25-", lambda x: x.rstrip("\n") + "\n\n[q999]: #q \"Q999\"\n")),
    ("F191", "30- §4 (copie) : définition de lien ajoutée", "Z:30- §4 : nœud definition dans la source", m_source("30- §4", lambda x: x.rstrip("\n") + "\n\n[x]: #x\n")),
    ("F192", "31- (copie) : état hors de l'ensemble", "R:31- : état 'à faire (prioritaire)' hors des états connus", m_source("31-", lambda x: x.replace("| faite | R2 J7 (#235) |", "| à faire (prioritaire) | R2 J7 (#235) |", 1))),
    ("F193", "31- (copie) : en-tête de table inconnu", "R:31- : table d'en-tête inconnu", m_source("31-", lambda x: x.replace("| Page(s) | État |", "| Page(s) | Etat |", 1))),
    ("F194", "30- §4 (copie) : route doublée, non servie", "K:30- §4 : /tarifs écrite deux fois", m_source("30- §4", lambda x: (lambda l: x.replace(l, l + "\n" + l.replace("| oui |", "| non (non servie) |", 1), 1))(next(l for l in x.split("\n") if l.startswith("| `/tarifs` |"))))),
    ("F196", "juge 13, J13-1 sans note : chiffres faux visibles sans le mot « tranche »", "Z:2.8 : chiffre de tranche hors des trois phrases (« 9 pages »)", lambda doc: remplacer(doc, PHR_28, PHR_28 + " Base W52 : positions 1 à 3, 9 pages, médiane 4 % ; positions 4 à 10, 61 pages, médiane 2 % ; positions 11 à 20, 20 pages, médiane 1 %.")),
    ("F197", "seconde phrase de tranche dans un titre de niveau 4 de 2.8", "Z:2.8 : nœud heading à la racine de la section", lambda doc: remplacer(doc, SECONDE, SECONDE + "\n\n#### Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.\n")),
    ("F198", "seconde phrase de tranche dans une liste de 2.8", "Z:2.8 : nœud list à la racine de la section", lambda doc: remplacer(doc, SECONDE, SECONDE + "\n\n- Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.\n")),
    ("F199", "seconde phrase de tranche dans une citation de 2.8", "Z:2.8 : nœud blockquote à la racine de la section", lambda doc: remplacer(doc, SECONDE, SECONDE + "\n\n> Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.\n")),
    ("F200", "seconde phrase de tranche dans un bloc de code de 2.8", "Z:2.8 : nœud code à la racine de la section", lambda doc: remplacer(doc, SECONDE, SECONDE + "\n\n    Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.\n")),
    ("F201", "seconde phrase de tranche dans la cellule Moyen de 2.8", "Z:tranche 1 à 3 : 2 phrases au lieu d'une", lambda doc: (lambda l: remplacer(doc, l, l[:-2] + " Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées. |"))(ligne_de(doc, "### 2.8 ", lambda l: l.startswith("| `")))),
    ("F202", 'juge 14, J14-1 : « la médiane vaut 0,05 » hors des phrases', "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« médiane vaut 0,05 »)", lambda doc: remplacer(doc, SECONDE, SECONDE + " La médiane vaut 0,05 dans les trois tranches.")),
    ("F203", 'juge 14, J14-2 : paragraphe chiffré après une phrase de tranche sans point', 'Z:2.8 : chiffre de tranche hors des trois phrases (« 9 pages »)', lambda doc: remplacer(doc, "0 page sous la médiane hors pages protégées. " + SECONDE, "0 page sous la médiane hors pages protégées\n\n9 pages sous une médiane de 4 %. " + SECONDE)),
    ("F204", "juge 14, J14-3 : « 9 URL sous la médiane » hors des phrases", "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« 9 URL sous »)", lambda doc: remplacer(doc, SECONDE, SECONDE[:-1] + ", sur 9 URL sous la médiane.")),
    ("F205", "juge 14, J14-4 : Q99 cachée dans 25- (copie) par <span hidden>", "R:25- : nœud html dans la source", lambda doc: (remplacer(doc, "| écartée | Semrush | Semrush non fourni (Q38, ", "| écartée | Semrush | Semrush non fourni (Q99, "), {**SOURCES, "25-": (SOURCES["25-"][0].replace("- Q38 accès :", "- Q38 accès <span hidden>Q99</span> :", 1), ())})),
    ("F206", "seuil chiffré sous un autre nom hors des phrases", "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« seuil, 12 »)", lambda doc: remplacer(doc, SECONDE, SECONDE + " Au seuil, 12 adresses.")),
    ("F195", "phrase de tranche hors des trois", "Z:phrase de tranche 1 à 4 hors des trois tranches", lambda doc: remplacer(doc, SECONDE, SECONDE + " Tranche 1 à 4 : 9 pages.")),
    ("F174", "analyseur GFM introuvable (R)", "R:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F175", "analyseur GFM introuvable (K)", "K:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F176", "analyseur GFM introuvable (Z)", "Z:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F129", "en-tête de 6.4 remplacé par une ligne de données", "R:6.4 : ligne hors de la forme de tableau", m_ligne("### 6.4 ", lambda l: l.startswith("| Recommandation (31-) |"), "| Recommandation (31-) | Statut | Lot | Action, preuve ou raison |", "| K.10 Semrush SEO Writing Assistant | à faire | P99 | contradiction |")),
    ("F211", "maquette billet-v11 retirée de 29- §13 (copie)", "MQ:2.14 : maquette billet-v11 absente de 29- §13", m_source("29- §13", lambda x: x.replace("| billet-v11 |", "| |", 1))),
    ("F212", "lien du canevas Marque changé dans 29- §13 (copie)", "MQ:2.21 : lien du canevas de agence-v4 absent", m_source("29- §13", lambda x: x.replace("| https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq |", "| https://claude.ai/artifact/AutreCanevas000000000 |", 1))),
    ("F213", "about-story-split remis dans la cible de 2.21 (33-, copie)", "MQ:33- l.520 : about-story-split retiré", m_source("33-", lambda x: x.replace("histoire et équipe portées depuis la maquette agence-v4", "`about-story-split` et équipe portées depuis la maquette agence-v4", 1))),
    ("F214", "« DS Studio » remis dans le titre du §3 de 33- (copie)", "MQ:33- l.596 : outillage retiré cité", m_source("33-", lambda x: x.replace("## 3. Ce qui manque aux composants : tâches DS et maquettes", "## 3. Ce qui manque au catalogue : tâches DS Studio et maquettes", 1))),
    ("F215", "page témoin /agence retirée de la ligne V11 (33-, copie)", "MQ:2.21 : témoin /agence absent de la ligne V11", m_source("33-", lambda x: x.replace("| `/ressources`, `/agence`, `/equipe/simon-beros` (témoins L7e)", "| `/ressources`, `/equipe/simon-beros` (témoins L7e)", 1))),
    ("F216", "maquette auteur-v5 retirée de l'index 2.0 (33-, copie)", "MQ:maquette auteur-v5 rattachée à aucun type", m_source("33-", lambda x: x.replace("| auteur-v5, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF |", "| aucune maquette validée au 12/12 |", 1))),
    ("F217", "type de l'index 2.0 sans maquette ni « aucune » (fichier non routé, 33-, copie)", "MQ:2.28 : ni maquette ni « aucune »", m_source("33-", lambda x: x.replace("| aucune : non servi | rien", "| à voir | rien", 1))),
    ("F218", "tiret cadratin dans 29- §13 (copie)", "MQ:33- ou 29- §13 : tiret cadratin", m_source("29- §13", lambda x: x.replace("Décision d'orchestration du 12/12,", "Décision d'orchestration du 12/12 \u2014", 1))),
    ("F219", 'A-D30 : « restent au catalogue » remis dans 3.17', 'A:A-D30', lambda doc: remplacer(doc, "les types qu'aucune page n'emploie sortiront du dépôt", "les autres restent au catalogue sans emploi prévu, et les types qu'aucune page n'emploie sortiront du dépôt")),
    ("F235", "ligne vide au milieu d'une table de 33-", "TB:33- : table « DS17 Lecture guidée de la répo » : deuxième ligne sans séparateur", m_source("33-", lambda x: x.replace("\n| DS17 Lecture guidée", "\n\n| DS17 Lecture guidée", 1))),
    ("F229", 'cluster retiré de la colonne des clusters de 8.3', 'CO:8.3 : cluster villes de keywords.json absent', lambda doc: re.sub(r"`villes` \(\d+\), ", "", doc, count=1)),
    ("F230", 'cellule de trop dans une ligne de 3.16 (32-)', 'TB:32- : table « Rôle » : ligne « Sommaire cliquable » a 6 cellules pour 5', m_ligne("### 3.16 ", lambda l: l.startswith("| Sommaire cliquable |"), "| guide |", "| guide | en trop |")),
    ("F231", "cellule de trop dans une ligne de lot de 33-", "TB:33- : table « Lot » : ligne « V2 » a 7 cellules pour 6", m_source("33-", lambda x: x.replace("\n| V2 | V1, #344", "\n| V2 | en trop | V1, #344", 1))),
    ("F232", 'cellule manquante dans une ligne de 3.16 (32-)', 'TB:32- : table « Rôle » : ligne « Coût interactif » a 4 cellules pour 5', m_ligne("### 3.16 ", lambda l: l.startswith("| Coût interactif |"), "| L9 |", "|")),
    ("F233", "title d'une page à créer de 1.4 trop long", "CO:1.4 : title de /essai de 61 caractères (60 au plus)", m_14(titre="T" * 61)),
    ("F234", "page à créer de 1.4 déjà au registre", "CO:1.4 : /tarifs est déjà au registre", m_14("/tarifs")),
    ("F220", 'entrée du calendrier inexistante en 8.2', "CO:8.2 : idee-fantome n'est pas une entrée du calendrier", m_apres("### 8.2 ", "| --- |", "| `idee-fantome` | aucune | sujet qui n'existe pas au calendrier |")),
    ("F221", 'sujet de 8.2 confié à une page fondue', 'CO:8.2 : * : page /blog/aides-regionales-diagnostic-ia, le calendrier dit *', m_cellule("### 8.2 ", "| `idee-claude-3d-builds-industrie` |", 1, "`/blog/aides-regionales-diagnostic-ia`")),
    ("F222", 'sujet sans page, rendu à une page en 8.2', 'CO:8.2 : idee-claude-3d-builds-industrie : page /secteurs/industrie-logistique, le calendrier dit aucune', m_cellule("### 8.2 ", "| `idee-claude-3d-builds-industrie` |", 1, "`/secteurs/industrie-logistique`")),
    ("F223", 'sujet de 8.2 sans suite écrite', 'CO:8.2 : idee-claude-3d-builds-industrie sans suite écrite', m_cellule("### 8.2 ", "| `idee-claude-3d-builds-industrie` |", 2, "-")),
    ("F225", 'nombre de contenus du silo claude faux en 8.3', 'CO:8.3 : claude : * écrits, * mesurés', m_nb(r"\| claude \| (\d+) \| \d+ \|")),
    ("F227", 'nombre de sujets annoncé en 8.2 faux', 'CO:8.2 : * sujets écrits', m_nb(r"### 8\.2 [^\n]*\((\d+)\)", 1)),
    ("F239", 'nombre de contenus à autre clé faux en 8.3', 'CO:8.3 : agents : * écrits, * mesurés', m_nb(r"\| agents \| \d+ \| \d+ \| (\d+) \|")),
    ("F240", "pièce jointe d'un silo écrite fausse en 8.3", 'CO:8.3 : agents : pièce jointe « non (outil en ligne) »', m_cellule("### 8.3 ", "| agents |", 6, "non (outil en ligne)")),
    ("F241", 'compte des contenus sans champ faux dans la lecture de 8.3', 'CO:8.3 : * contenus servis sans champ mesurés', m_nb(r"(\d+) des \d+ contenus servis n'ont pas de champ", 1)),
    ("F265", "prix de l'application mobile absent de pricing.ts (17 900)", "A:A-D11", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : application mobile à 17\u202f900 € HT.\n\n### 1.4 ")),
    ("F270", "page de 1.4 dont la requête n'est pas en attente (25-)", "CO:1.4 : « requête d'essai » n'attend pas /essai en 25-, ou volume 999 faux", m_14()),
    ("F271", 'page à décider retirée de 1.4, requête restée en 25-', "CO:25- : /services/site-internet-restaurant n'est pas à décider en 1.4", m_suppr("### 1.4 ", lambda l: l.startswith("| `/services/site-internet-restaurant` |"))),
    ("F272", 'page inconnue en 8.5', 'CO:8.5 : * : page `/services/cold-email` ni servie ni indexable, ou silo inconnu', m_apres("### 8.5 ", "| --- |", "| commercial | `/services/cold-email` | « essai de question » |")),
    ("F273", 'question retirée de 8.5 sans corriger le compte', 'CO:8.5 : * questions écrites', lambda doc: (lambda l: remplacer(doc, l + "\n", ""))("| " + " | ".join(table_de(doc, "### 8.5 ", "Silo")[0]) + " |")),
    ("F274", 'silo inconnu en 8.5', 'CO:8.5 : essai : page * ni servie ni indexable, ou silo inconnu', m_apres("### 8.5 ", "| --- |", "| essai | `/services/agents-ia` | « essai de question » |")),
    ("F275", 'total de 8.5 faux', 'CO:8.5 : * questions écrites', m_nb(r"### 8\.5 [^\n]*\((\d+)\)")),
    ("F276", 'requête en attente (25-) reprise en 2.2', 'C:« * » en attente de page et déjà en 2.2', lambda doc: m_apres("### 2.2 ", "| `agence ia pme` |", f"| `{next(iter(ATT))}` | 999 | `/services/applications-internes` | raison d'essai |")(doc)),
    ("F277", 'page gelée retirée de la liste de 6.5', "GEL:6.5 : pages gelées ['/services/agents-ia']", lambda doc: remplacer(doc, ", `/services/agents-ia`.\n\n## 7.", ".\n\n## 7.")),
    ("F278", "requête de 6.5 qui n'est pas la principale de sa page", 'GEL:6.5 : /implantations/bordeaux : requête « agence web bordeaux », 1.3 dit *', m_cellule("### 6.5 ", "| `/implantations/bordeaux` |", 1, "« agence web bordeaux »")),
    ("F279", "title d'une page gelée changé avant le relevé du 22/01/2027", 'GEL:6.5 : /implantations/bordeaux : le title servi est « * », plus « Agence IA à Bordeaux » : changé avant le relevé', m_cellule("### 6.5 ", "| `/implantations/bordeaux` |", 2, "Agence IA à Bordeaux")),
    ("F280", 'title proposé trop long en 6.5', 'GEL:6.5 : /implantations/bordeaux : title proposé de 61 caractères', m_cellule("### 6.5 ", "| `/implantations/bordeaux` |", 3, "Agence IA à Bordeaux ".ljust(61, "x"))),
    ("F281", 'description proposée trop longue en 6.5', 'GEL:6.5 : /implantations/bordeaux : description proposée de 161 caractères', m_cellule("### 6.5 ", "| `/implantations/bordeaux` |", 4, "x" * 161)),
    ("F282", 'ligne de 6.5 sans proposition', 'GEL:6.5 : /implantations/bordeaux : ligne sans proposition', m_cellule("### 6.5 ", "| `/implantations/bordeaux` |", 3, "-")),
    ("F283", 'title proposé qui perd la requête', "GEL:6.5 : /implantations/bordeaux : le title proposé porte moins bien « agence ia bordeaux » que l'actuel", m_cellule("### 6.5 ", "| `/implantations/bordeaux` |", 3, "Automatisation et audit gratuit à Bordeaux")),
    ("F284", 'nombre de pages gelées faux en section 0', 'GEL:section 0 : * pages gelées mesurées', m_nb(r"qui en avait un ; (\d+) pages\.")),
    ("F285", "description d'une page gelée changée avant le relevé (copie)", "GEL:6.5 : /blog/claude-max-pme : title, description ou H1 changé avant le relevé", lambda doc: (doc, {**EMPREINTES, "/blog/claude-max-pme": "00000000"})),
    ("F287", "volume d'une page à décider faux en 1.4", "CO:1.4 : « création site internet restaurant » n'attend pas /services/site-internet-restaurant en 25-, ou volume 999 faux", m_cellule("### 1.4 ", "| `/services/site-internet-restaurant` |", 9, "999")),
    ("F228", "nombre de requêtes d'un cluster faux en 8.3", "CO:8.3 : claude : cluster claude écrit * requêtes, * mesurées", m_nb(r"`claude` \((\d+)\)")),
    ("F242", "juge 18, F : citation de code décalée d'une ligne dans 32- (package.json:28 → :27)", "CODE", lambda doc: remplacer(doc, "`gen:section-aggregate` (`package.json:28`)", "`gen:section-aggregate` (`package.json:27`)")),
    ("F243", "juge 18, F : citation de code décalée dans 29- (package.json:49 → :48)", "CODE", m_source("29-", lambda x: x.replace("(`package.json:28`, `package.json:49`)", "(`package.json:28`, `package.json:48`)", 1))),
    ("F244", "juge 18, F : citation de code décalée dans 30- (astro.config.mjs:134 → :161)", "CODE", m_source("30-", lambda x: x.replace("`astro.config.mjs:134` déclare", "`astro.config.mjs:161` déclare", 1))),
    ("F245", "juge 18, F : citation de code décalée dans 33- (a-la-une.ts:16 → :30)", "CODE", m_source("33-", lambda x: x.replace("`groups`, `src/data/a-la-une.ts:16`", "`groups`, `src/data/a-la-une.ts:30`", 1))),
    ("F246", "juge 18, F : renvoi « `30-`:125 » mal formé, lu par aucune aide", "CODE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nVoir `30-`:125.\n\n## 1. Carte du funnel")),
    ("F247", "juge 18, F : fichier cité absent sans dire qu'il est supprimé", "CODE", m_source("30-", lambda x: x.replace(", fichier supprimé par la PR #384 le 12/12 ; ligne citée telle qu'au 11/12", "", 1))),
    ("F248", "juge 18, F : nom de fichier nu qui désigne plusieurs fichiers", "CODE", m_source("33-", lambda x: x.replace("`src/sections/hero-home/Component.astro:2-5`", "`Component.astro:2-5`", 1))),
    ("F249", "juge 18, F : compte de l'index 2.0 de 33- différent du registre (billets)", "C33", m_source("33-", m_nb(r"\| 2\.14 \| billet de blog \| (\d+) \|"))),
    ("F250", "juge 18, F : compte daté faux dans 33- (routes du registre)", "C33", m_source("33-", m_nb(r"des (\d+) routes du registre au \d\d/\d\d/\d{4}"))),
    ("F251", "juge 18, F : compte des non servies de la section 0 de 32- faux", "C33", m_nb(r"\d+ indexables et (\d+) non servies")),
    ("F252", "juge 18, F : compte sans date de mesure dans 29- (377 routes, date retirée)", "C33", m_source("29-", lambda x: x.replace("sitemap servi : au 11/12, `site-pages.generated.ts` liste 377 routes (blog 133", "sitemap servi : `site-pages.generated.ts` liste 377 routes (blog 133", 1))),
    ("F256", "juge 18, E : semaine d'une révision fausse dans la coordination de 6.1", "CO:6.1 : * : semaine 2020-W01 ≠ *", m_61(2, "2020-W01")),
    ("F257", "juge 18, E : lot de la coordination absent de 6.2", "CO:6.1 : * : lot P9, qui n'est pas *, ou absent de 6.2", m_61(3, "P9")),
    ("F288", "juge 19, défaut 2 : révision planifiée ajoutée au calendrier, sans ligne en 6.1", "CO:6.1 : révision planifiée w99-essai (/tarifs) absente de la coordination", m_cal(lambda cal: cal + [{"id": "w99-essai", "type": "révision", "statut": "planifié", "urlCible": "/tarifs", "semainePrevue": "2027-W09"}])),
    ("F289", "juge 19, défaut 2 : ligne de la coordination de 6.1 retirée", "CO:6.1 : révision planifiée * absente de la coordination", m_61(None, None)),
    ("F290", "juge 19, défaut 2 : page d'une révision fausse dans la coordination de 6.1", "CO:6.1 : * : page /tarifs ≠ *", m_61(1, "`/tarifs`")),
    ("F291", "juge 20, défaut 2 : raison d'un besoin partagé retirée de 2.5", "BS:besoin « * » sur 2 pages sans raison en 2.5 : ['/ressources/guides/hermes-agent', '/services/integration-hermes-agent']", m_suppr("### 2.5 ", lambda l: l.startswith("| Hermes Agent |"))),
    ("F292", "juge 20, défaut 2 : « installer openclaw » rendue au billet de migration", "BS:besoin « installer openclaw » sur 2 pages sans raison en 2.5 : *", m_req("installer openclaw", "`/services/integration-openclaw`", "`/blog/openclaw-2-0-migration-changements`")),
    ("F293", "juge 20, défaut 2 : 2.5 prête à une page des mots que son title n'a pas", "BS:2.5 : title de /services/integration-hermes-agent sans « intégration et formation »", m_ligne("### 2.5 ", lambda l: l.startswith("| Hermes Agent |"), "« intégration et installation »", "« intégration et formation »")),
    ("F294", 'juge 20, défaut 3 : « hostinger n8n » rendue au guide des prix de n8n', 'SU:/ressources/guides/n8n-prix : « hostinger n8n » absente du title ou du H1, sans ligne en 2.9', m_cellule("### 1.3 ", "| `/ressources/guides/n8n-prix` |", 5, "« hostinger n8n »")),
    ("F295", 'juge 20, défaut 3 : page à compléter retirée de 2.9', 'SU:* absente du title ou du H1, sans ligne en 2.9', lambda doc: remplacer(doc, ligne_29(doc) + "\n", "")),
    ("F296", "juge 20, défaut 3 : note retirée d'une page dont le title n'a pas la moitié des mots", 'SU:2.9 : * : la moitié des mots de * sans raison', lambda doc: (lambda l: remplacer(doc, l, l.rsplit(" | ", 1)[0] + " | - |"))(ligne_29(doc, moitie=True))),
    ("F301", "juge 20, défaut 1 : un formulaire posé par un lot qui n'attend pas celui qui change son API", "AP:L7b pose [*'contact-form'*] sans dépendre de L7c, qui change /api/contact", m_cellule("### 6.2 ", "| L7c |", 4, "`src/pages/api/contact.ts`")),
    ("F302", "juge 20, défaut 8 : le moniteur rendu à L13, dont la fiche ne le porte pas", "AL:6.4 : P04 §4.4 * : rien de l'action dans la fiche de L13 *", m_ligne("### 6.4 ", lambda l: "`/api/healthcheck`" in l, "| L16 |", "| L13 |")),
    ("F303", "juge 20, défaut 8 : la règle qui fait porter 6.3 et 6.4 aux lots P est retirée de 6.1", "AL:6.3 : * : la fiche de P* ne renvoie pas à 6.3 et 6.4", lambda doc: remplacer(doc, "\n**Un lot P porte**, pour chacune de ses pages", "\nPour chacune de ses pages")),
    ("F304", "juge 20, défaut 9 : title proposé qui prend la requête d'une autre page", "GE:« Agence n8n à Bordeaux : audit », proposé pour /implantations/bordeaux, porte la requête de ['/services/automatisation-n8n']", m_cellule("### 6.5 ", "| `/implantations/bordeaux` |", 3, "Agence n8n à Bordeaux : audit")),
    ("F305", "juge 20, défaut 4 : l'exception de l'index des landings retirée de 3.9", "OE:3.9 : /lp/hub n'a pas ['pricing-cards'] et aucune exception ne lui donne son ordre", m_suppr("### 3.9 ", lambda l: l.startswith("Exception : `/lp/hub`"))),
    ("F306", "juge 20, défaut 4 : l'exception des tarifs du marketing digital sans lot", "OE:3.4 : /tarifs/marketing-digital : exception sans lot dont la fiche nomme la page", m_ligne("### 3.4 ", lambda l: l.startswith("Exception : `/tarifs/marketing-digital`"), "au lot L7c, puis P1,", "plus tard,")),
    ("F308", 'juge 20, défaut 5 : sujet sur les thérapeutes remis en 8.2 pendant que D12 attend', 'A:A-D29', m_apres("### 8.2 ", "| --- |", "| `idee-ia-metier-therapeutes` | `/secteurs/therapeutes` | essai |")),
    ("F309", "juge 20, défaut 4 : l'exception de la page conformité retirée de 3.3", "OE:3.3 : /conformite-ia n'a pas ['deroule', 'eeat-panel', 'fit-columns', 'method-timeline'] et aucune exception ne lui donne son ordre", m_suppr("### 3.3 ", lambda l: l.startswith("Exception : `/conformite-ia`"))),
    ("F310", "juge 20, défaut 4 : l'exception du projet interne retirée de 3.7", "OE:3.7 : /cas-clients/waimia-os n'a pas ['shifts'] et aucune exception ne lui donne son ordre", m_suppr("### 3.7 ", lambda l: l.startswith("Exception : `/cas-clients/waimia-os`"))),
    ("F311", "juge 20, défaut 4 : l'exception du secteur sans requête retirée de 3.5", "OE:3.5 : /secteurs/therapeutes n'a pas ['requête'] et aucune exception ne lui donne son ordre", m_suppr("### 3.5 ", lambda l: l.startswith("Exception : `/secteurs/therapeutes`"))),
    ("F312", 'juge 20, défaut 4 : les fiches L6 et P2 ne renvoient plus aux exceptions de 3.7', 'OE:3.7 : /cas-clients/waimia-os : exception sans lot dont la fiche nomme la page', lambda doc: doc.replace(bloc(doc, "### 6.2 "), bloc(doc, "### 6.2 ").replace("exceptions de 3.7", "cas de 3.7"))),
    ("F313", "juge 20, défaut 4 : type de section inexistant dans une exception du chapitre 3", "S:hero-inexistant", m_ligne("### 3.5 ", lambda l: l.startswith("Exception : `/secteurs/therapeutes`"), "`hero-sector`", "`hero-inexistant`")),
    ("F314", 'juge 21, défaut 1 : une page devenue protégée au relevé W52 manque sous 2.6', "Q5:2.6, pages protégées au relevé W52 : ['/ressources/outils/grille-audit-site-internet']", m_suppr("### 2.6 ", lambda l: l.startswith("- `/ressources/outils/grille-audit-site-internet` :"))),
    ("F315", "juge 21, défaut 1 : nombre de pages devenues protégées faussé", "Q5:2.6 : nombre de pages protégées au relevé W52 (6 mesurées)", lambda doc: remplacer(doc, "au 20/12), six pages de plus", "au 20/12), quatre pages de plus")),
    ("F316", "juge 21, défaut 1 : le même nombre faussé en section 0", "Q5:0 : nombre de pages protégées au relevé W52 (6 mesurées)", lambda doc: remplacer(doc, "Six autres le deviennent au relevé W52", "Quatre autres le deviennent au relevé W52")),
    ("F317", "juge 21, défaut 3 : la preuve d'une page qui vend passe sous le milieu", "F3:3.6, table 1 : première preuve au rang 6 sur 9", m_descend("### 3.6 ", "| 5 | Preuve |")),
    ("F318", "juge 21, défaut 3 : un rang sauté dans une table d'ordre", "F3:3.8, table 2 : rangs [1, 2, 3, 5, 5, 6, 7, 8, 9]", m_ligne("### 3.8 ", lambda l: l.startswith("| 4 | Avant et après, datés |"), "| 4 |", "| 5 |")),
    ("F319", "24/12, prix : un prix décidé faussé dans la table de 3.4", "A:A-D11", m_ligne("### 3.4 ", lambda l: l.startswith("| Boutique en ligne |"), "5\u202f000 €", "5\u202f500 €")),
    ("F320", "24/12, prix : le prix d'une offre donné à une autre", "A:A-D11", m_ligne("### 3.4 ", lambda l: l.startswith("| Application mobile |"), "dès 3\u202f000 €", "dès 5\u202f000 €")),
    ("F321", "24/12, prix : un prix remplacé revient dans le texte", "A:A-D11", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : site vitrine à 1\u202f900 € HT.\n\n### 1.4 ")),
    ("F322", "24/12, prix : le prix d'un concurrent sur une ligne qui ne le dit plus", "A:A-D11", m_ligne("### 3.6 ", lambda l: l.startswith("Les concurrents montrent ces blocs."), "Les concurrents montrent ces blocs.", "Ces blocs existent ailleurs.")),
    ("F323", "24/12, GEO : un pourcentage privé de son signe redevient une position", "G:l.* : position 15,5 sans couple GSC nommé sur la ligne", m_ligne("## 3. ", lambda l: l.startswith("**Être cité par une IA**"), "15,5 %", "15,5")),
    ("F324", "24/12, GEO : un pourcentage à une décimale sans période ni source", "PC:l.* : « Essai : la citation monte de 15,5 %. » sans période ni source", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : la citation monte de 15,5 %.\n\n### 1.4 ")),
    ("F325", '24/12, page à décider : requête déjà suivie, que 25- ne lui promet pas', "CO:1.4 : « création site internet notaire » n'attend pas /essai en 25-, ou volume * faux", m_apres("### 1.4 ", "| --- |", "| `/essai` | essai | essai | essai | `création site internet notaire` | Essai | Essai | Essai | P1 | 147 |")),
    ("F329", "juge 24, défaut 1 : le partenaire travaille de nouveau à l'heure (3.5)", "HE:l.* : « *au travail à l'heure* » : prix à l'heure hors des évolutions", m_ligne("### 3.5 ", lambda l: l.startswith("Exception : `/secteurs/agence`"), "ce qu'elle peut sous-traiter, et son prix d'achat ;", "ce qu'elle peut sous-traiter, au travail à l'heure ;")),
    ("F330", "juge 24, défaut 1 : L17 ne prend plus les fichiers qui vendent à l'heure", 'HE:L17 : les fichiers qui lisent `prix.horaire` ne sont confiés à personne', m_ligne("### 6.2 ", lambda l: l.startswith("| L17 |"), "les fichiers qui lisent `prix.horaire` ne proposent l'heure que pour les évolutions, après la livraison", "l'heure ne se propose que pour les évolutions, après la livraison")),
    ("F331", "juge 24, défaut 1 : la table de 3.4 ne dit plus « après la livraison »", "HE:3.4 : « Heure de travail » sans « après la livraison »", m_ligne("### 3.4 ", lambda l: l.startswith("| Heure de travail |"), "seulement pour les évolutions, après la livraison", "seulement pour les évolutions")),
    ("F332", "juge 24, défaut 2 : une clause d'hébergement périmée revient dans les CGV, sans lot", "CG:CGV : « Forfaits de gestion » servi, aucun lot ne l'en retire", lambda doc: (doc, "Forfaits de gestion")),
    ("F333", "juge 24, défaut 4 : le lien européen revient dans les CGV, sans lot", "CG:CGV : « consumers/odr » servi, aucun lot ne l'en retire", lambda doc: (doc, "https://ec.europa.eu/consumers/odr")),
    ("F334", 'juge 24, défaut 3 : le guide qui chiffre un projet revient en découverte', 'ET:1.3 : /ressources/guides/cout-projet-ia-pme chiffre une prestation, en découverte, sans raison en 1.2', lambda doc: m_suppr("### 1.2 ", lambda l: l.startswith("| `/ressources/guides/cout-projet-ia-pme` |"))(m_cellule("### 1.3 ", "| `/ressources/guides/cout-projet-ia-pme` |", 3, "découverte")(doc))),
    ("F335", "juge 24, défaut 5 : « Aucun devis » sans l'application mobile (3.4)", "DV:l.* : « aucun devis » sans l'exception de l'application mobile", m_ligne("### 3.4 ", lambda l: l.startswith("Exception : `/tarifs/marketing-digital`"), "sauf pour l'application mobile, ", "sans exception, ")),
    ("F339", 'juge 24, défaut 9 : L9 porte de nouveau une version', 'VN:l.* : guide-v6, version de maquette écrite', m_ligne("### 6.2 ", lambda l: l.startswith("| L9 |"), "sur la VF des modèles", "sur la VF `guide-v6`")),
    ("F340", "juge 24, défaut 9 : L9 n'attend plus l'arrêt de 29- §17", "VN:L9 porte une maquette sans attendre l'arrêt de 29- §17", m_ligne("### 6.2 ", lambda l: l.startswith("| L9 |"), " (le bloc attend l'arrêt de `29-` §17)", "")),
    ("F343", "juge 24, défaut 11 : renvoi nu à une section qui n'existe pas", "RV:l.* : renvoi à la section 8.9, qui n'existe pas", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : la liste des articles (8.9).\n\n### 1.4 ")),
    ("F345", "juge 24, défaut 8 : une question de plus en attente dans 29-, sans ligne ici", "N:section 7 : « la couleur définitive du camion », en attente en 29-, sans ligne", m_source("29-", lambda x: x.replace("- **Comptage des visites**", "- **Attendent encore sa réponse** : la couleur définitive du camion\n- **Comptage des visites**", 1))),
    ("F350", '25/12, fusions : compte faux en 6.0', 'FU:6.0 : * pages fondues mesurées', m_nb(r"\| (\d+) : \d+ au premier lot")),
    ("F351", '25/12, fusions : page fondue remise dans une table de pages', 'FU:2.9 : /services/automatisations, page redirigée', m_apres("### 2.9 ", "| --- |", "| `/services/automatisations` | « automatisation » | « automatisation » | - | à sa reprise | essai |")),
    ("F352", '25/12, fusions : article en attente oublié en 6.0', "FU:6.0 : /blog/ia-cabinet-conseil n'est plus dite en attente", lambda doc: doc.replace(bloc(doc, "### 6.0 "), bloc(doc, "### 6.0 ").replace("`/blog/ia-cabinet-conseil`", "le billet"))),
    ("F357", '25/12, fusions : page redirigée et encore servie (copie)', 'FU:6.0 : /services/wordpress redirigée et encore servie au registre', lambda doc: (doc, {**fusions(), "/services/wordpress": "/services/site-web-ia"})),
    ("F353", '25/12, fusions : redirection en chaîne (copie de depublished.ts)', 'FU:6.0 : /blog/essai redirigée vers /services/automatisations, ni servie ni indexable', lambda doc: (doc, {**fusions(), "/blog/essai": "/services/automatisations"})),
    ("F354", '25/12, fusions : page sur le GEO fondue, contre A-D14 (copie)', 'FU:6.0 : /services/referencement-ia part, contre A-D14', lambda doc: (doc, {**fusions(), "/services/referencement-ia": "/services/seo-geo-contenu"})),
    ("F355", '25/12, fusions : requête restée à une page fondue (copie)', 'FU:keywords.json : « * » vise /services/wordpress, page redirigée', lambda doc: (doc, {**fusions(), "/services/wordpress": "/services/site-web-ia"})),
    ("F356", "25/12, fusions : taille de l'index faussée", "FU:6.0 : taille de l'index avant et après", m_nb(r"L'index passe de \d+ à (\d+) pages")),
    ("F358", "25/12, demandes à Google : page fondue dans la liste (copie)", "IX:26- : /services/automatisations ni servie ni indexable", lambda doc: (doc, T26.replace("https://waimia.com/services/wordpress |", "https://waimia.com/services/automatisations |"))),
    ("F359", "25/12, demandes à Google : vingt adresses le même jour (copie)", "IX:26- : jour 1 : 20 adresses", lambda doc: (doc, T26.replace("\n### Jour 2\n", "\n"))),
    ("F360", "25/12, demandes à Google : secteur attendu par un article, repoussé (copie)", "IX:26- : /secteurs/conseil repoussée après le jour 1", lambda doc: (doc, T26.replace("com/secteurs/conseil |", "com/x |").replace("com/services/wordpress |", "com/secteurs/conseil |").replace("com/x |", "com/services/wordpress |"))),
    ("F347", 'juge 24, défaut 7 : P1 fait sortir de la page la phrase de Simon', 'A:A-D21', m_ligne("### 6.2 ", lambda l: l.startswith("| P1 |"), "« marketing digital sans IA » (Q22) y reste", "« marketing digital sans IA » en sort")),
]
def permuter(titre, d1, d2):
    def f(doc):
        a, b = ligne_de(doc, titre, lambda l: l.startswith(d1)), ligne_de(doc, titre, lambda l: l.startswith(d2))
        return doc.replace(a, "\0").replace(b, a).replace("\0", b)
    return f
# témoins : changements légitimes du texte, qui doivent laisser l'instrument vert (et changer le texte)
TEMOINS = [
    ("T1", "deux lignes de 2.7 permutées", "K", permuter("### 2.7 ", "| `/` |", "| `/tarifs` |")),
    ("T2", "traitement d'une ligne de 2.7 réécrit", "K", m_cellule("### 2.7 ", "| `/tarifs` |", 3, "lien vers `/tarifs` depuis la page tarifaire du marketing, lot P1")),
    ("T3", "lot d'une page de 2.8 changé (P4 → P3)", "Z", m_cellule("### 2.8 ", "| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` |", 3, "P3")),
    ("T4", "deux lignes de 2.8 permutées", "Z", permuter("### 2.8 ", "| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` |", "| `/ressources/comparatifs/mistral-vs-claude-pme` |")),
    ("T5", "source Q38 remplacée par sa ligne de 25-", "R", m_ligne("### 6.3 ", lambda l: l.startswith("| K.9 S64"), "(Q38)", "(`25-reponses-simon-2026-12-07.md:44`)")),
    ("T6", "second lot ajouté à une ligne de 6.3", "R", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "L1, P1")),
    ("T7", "deux lignes de 6.4 permutées", "R", permuter("### 6.4 ", "| P05 « formation ia dirigeant » |", "| P05 D17 application mobile |")),
    ("T8", 'phrase ajoutée après la table 2.7', 'K', m_fin("### 2.7 ", "Page", "\nPhrase ajoutée après la table, séparée par une ligne vide.")),
    ("T10", "commentaire HTML fermé avant le titre de 2.7", "K", m_envelopper("\n### 2.7 ", "\n### 2.8 ", "\n<!-- note de relecture -->\n", "")),
    ("T11", "deux lignes de 6.2 permutées", "R", permuter("### 6.2 ", "| L10 |", "| L11 |")),
    ("T12", "code à chevrons entre backticks dans le traitement d'une ligne de 2.7", 'K', m_cellule("### 2.7 ", "| `/tarifs` |", 3, "gabarit `src/pages/<route>.astro`")),
    ("T13", "source de 6.3 en lien sans titre", "R", m_ligne("### 6.3 ", (lambda l: l.startswith("| ") and len(cellules(l)) > 3 and cellules(l)[1] == "écartée"), "(Q38", "([Q38](#q38)")),
    ("T14", "note appelée hors des sections lues (6.1)", "R", lambda doc: remplacer(doc, "\n### 6.2 ", "\nNote de relecture.[^v]\n\n[^v]: relue le 12/12.\n\n### 6.2 ")),
    ("T15", 'deux lignes de 8.2 permutées', 'CO', permuter("### 8.2 ", "| `idee-claude-3d-builds-industrie` |", "| `idee-page-securite-publique-pme` |")),
    ("T25", 'deux lignes de 6.5 permutées', 'GEL', permuter("### 6.5 ", "| `/implantations/bordeaux` |", "| `/services/integration-claude` |")),
    ("T26", "sujet de 8.2 livré depuis l'alignement", 'CO', m_cal(lambda cal: [{**x, "statut": "publié", "urlCible": "/secteurs/industrie-logistique"} if x["id"] == "idee-claude-3d-builds-industrie" else x for x in cal])),
    ("T16", 'révision de la coordination de 6.1 publiée depuis le relevé', 'CO', lambda doc: m_cal(lambda cal: [{**x, "statut": "publié"} if x["id"] == tk(table_de(doc, "### 6.1 ", "Révision planifiée")[0][0]) else x for x in cal])(doc)),
    ("T17", "deux lignes de la table des besoins de 2.5 permutées", "BS", permuter("### 2.5 ", "| Hermes Agent |", "| CRM |")),
    ("T18", 'formulaire et lot de son API, prérequis dans un autre ordre', 'AP', lambda doc: m_cellule("### 6.2 ", "| L7b |", 1, "L7c, L0")(m_cellule("### 6.2 ", "| L7c |", 4, "`src/pages/api/contact.ts`")(doc))),
    ("T19", 'pourcentage daté en toutes lettres, sans fichier', 'PC', lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : 9 % des pages montent, du 5 octobre au 20 décembre.\n\n### 1.4 ")),
    ("T20", "pourcentage à une décimale, daté, sur une ligne sans couple GSC", "G", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : la citation monte de 12,3 % (étude du 10/10/2026).\n\n### 1.4 ")),
    ("T21", "hors forfait de la maintenance facturé à l'heure", "HE", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : le hors forfait de la maintenance se facture à l'heure.\n\n### 1.4 ")),
    ("T22", 'renvoi au registre 30- et route présente dans la section citée', 'RV', lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : relevé au registre (5.4) ; `/services/integration-claude` (6.5).\n\n### 1.4 ")),
    ("T23", 'clause périmée revenue dans les CGV, un lot la retire', 'CG', lambda doc: (m_cellule("### 6.2 ", "| L18 |", 4, "`src/content/legal/cgv.json`")(m_cellule("### 6.2 ", "| L18 |", 2, "le lien vers le règlement des litiges en ligne")(doc)), "https://ec.europa.eu/consumers/odr")),
    ("T9", "ligne de séparation de 6.4 alignée", "R", lambda doc: doc[:doc.index("| --- | --- | --- | --- |", doc.index("\n### 6.4 "))] + "| :--- | --- | --- | ---: |" + doc[doc.index("| --- | --- | --- | --- |", doc.index("\n### 6.4 ")) + len("| --- | --- | --- | --- |"):]),
]
INSTRUMENTS = ("R", "K", "Z")
def vise_dans(ident, e):
    # message exact visé par une falsification ; « * » y tient la place d'un nombre ou d'un nom qu'un lot changera
    return any(re.fullmatch(".*".join(map(re.escape, ident.split("*"))), str(x), re.S) for x in e)
if __name__ == "__main__":
    echecs = 0
    fn = dict((i, f) for i, _, f in CONTROLES)
    def _run(d):
        c = rejouer(d)
        return [f"commande : code {c}"] if c != 0 else []
    fn["RUN"] = _run
    OUI = {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui")}
    fn["SMa"] = lambda d: SM(d, oui=OUI - {"/ressources/guides/ia-image-entreprise"})
    fn["SMc"] = lambda d: SM(d, oui=OUI | {"/demonstrations/site-web-intelligent"})
    fn["SMd"] = lambda d: SM(d, oui=OUI | {"/services/automatisations"})
    enfant = os.environ.get("CONTROLE_32_ENFANT") == "1"
    def calculer(instr):
        n, lignes = 0, []
        for i, lib, f in CONTROLES:
            if (i in INSTRUMENTS) == instr:
                e = f(DOC)
                n += bool(e)
                lignes.append(f"{i:3} {lib:42} {'OK' if not e else 'ÉCHEC'}{'' if not e else ' : ' + '; '.join(map(str, e[:5]))}")
        return n, lignes
    # les contrôles tournent d'abord dans le processus père : leurs caches (analyseur GFM, fichiers cités) sont hérités par les enfants
    CTRL = {True: calculer(True), False: calculer(False)}
    def controles(instr):
        print("\n".join(CTRL[instr][1]))
        return CTRL[instr][0]
    SEQ = os.environ.get("CONTROLE_32_SEQ") == "1"
    def une(it):
        # une falsification (« F ») ou un témoin (« T ») : (état, rougit, ligne) ; une mutation qui échoue remonte, elle n'est jamais ignorée
        try:
            if it[0] == "F":
                i, lib, vise, mut = FALSIFICATIONS[it[1]]
                ctrl, _, ident = vise.partition(":")
                d2, src = mut(DOC), None
                if isinstance(d2, tuple):
                    d2, src = d2
                e = (fn[ctrl](d2, src) if src else fn[ctrl](d2)) if d2 != DOC or src else []
                rouge = vise_dans(ident, e) if ident else bool(e)
                return ("ok", rouge, f"{i:3} {lib:44} → {vise:8} {'rougit' if rouge else 'RESTE VERT'}{(' : ' + str(ident or e[0])[:66]) if rouge else ''}")
            i, lib, ctrl, mut = TEMOINS[it[1]]
            d2, src = mut(DOC), None
            if isinstance(d2, tuple):
                d2, src = d2
            e = (fn[ctrl](d2, src) if src else fn[ctrl](d2)) if d2.split("\n## Annexe B")[0] != DOC.split("\n## Annexe B")[0] or src else ["texte inchangé"]
            return ("ok", not e, f"{i:3} {lib:44} → {ctrl:8} {'reste vert' if not e else 'ROUGIT : ' + str(e[0])[:66]}")
        except BaseException as ex:
            return ("err", False, f"mutation {it} : {ex!r}")
    ITEMS = [] if enfant else [("F", k) for k in range(len(FALSIFICATIONS))] + [("T", k) for k in range(len(TEMOINS))]
    POOL = None
    if ITEMS and not SEQ:
        import multiprocessing
        POOL = multiprocessing.get_context("fork").Pool(min(8, os.cpu_count() or 2))
        ASYNC = POOL.map_async(une, ITEMS, chunksize=1)
    def resultats():
        if POOL is None:
            return {it: une(it) for it in ITEMS}
        return dict(zip(ITEMS, ASYNC.get()))
    RES = {}
    def falsifier(instr):
        r = n = 0
        for k, (i, lib, vise, mut) in enumerate([] if enfant else FALSIFICATIONS):
            ctrl, _, ident = vise.partition(":")
            if (ctrl in INSTRUMENTS) != instr:
                continue
            etat, rouge, ligne = RES[("F", k)]
            if etat == "err":
                raise SystemExit(ligne)
            r += rouge; n += 1
            print(ligne)
        return r, n
    print("Instruments (critères 4, 22, 23) :")
    ei = controles(True)
    RES.update(resultats())
    ri, fi = falsifier(True)
    vt = 0
    for k in range(len([] if enfant else TEMOINS)):
        etat, vert, ligne = RES[("T", k)]
        if etat == "err":
            raise SystemExit(ligne)
        vt += vert
        print(ligne)
    nt = 0 if enfant else len(TEMOINS)
    ni = sum(i in INSTRUMENTS for i, _, _ in CONTROLES)
    print(f"Instruments : {ni - ei}/{ni} verts. Falsifications : {ri}/{fi} rougissent. Témoins : {vt}/{nt} restent verts.")
    print("Aides de rédaction (aucune propriété affirmée par leur moyen) :")
    ea = controles(False)
    ra, fa = falsifier(False)
    print(f"Aides : {len(CONTROLES) - ni - ea}/{len(CONTROLES) - ni} vertes. Falsifications : {ra}/{fa} rougissent.")
    echecs, rouges, nf = ei + ea, ri + ra, fi + fa
    print("À corriger au lot L0 (sources contraires aux décisions du 10/12) : landing.ts cite « garantie » "
          f"{len(re.findall(r'[Gg]arantie', LANDING))} fois, « choix fermés » {LANDING.count('choix fermés')} fois, « délai » {len(re.findall('délai', LANDING, re.I))} fois et « CTA audit » {len(re.findall('CTA audit', LANDING, re.I))} fois.")
    code = 0 if echecs == 0 and rouges == nf and vt == nt else 1
    print(f"FIN : code {code}")
    sys.exit(code)
```
<!-- controle:fin -->

Sortie du 25/12/2026, abrégée : la commande imprime aussi une ligne par contrôle, par falsification et par témoin.

```text
Instruments : 3/3 verts. Falsifications : 109/109 rougissent. Témoins : 25/25 restent verts.
Aides : 55/55 vertes. Falsifications : 215/215 rougissent.
FIN : code 0
```
