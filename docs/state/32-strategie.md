# Stratégie du goal 10/10 : funnel, requêtes, sections, maillage, lots (11/12/2026)

Section 3 bis du goal (« La stratégie, jugée comme une page », `docs/state/29-goal-excellence-pages.md:56`). Source unique, pour le goal, de l'étape de chaque page, de sa requête cible, de l'ordre des sections par type, du maillage et de l'ordre des lots. Entrées : registre `30-registre-excellence.md` (417 lignes, 27 types et les fichiers non routés), recommandations `31-recos-ahrefs-semrush.md`, `docs/seo/keywords.json` (449 requêtes au 22/12), GSC sur 28 jours (`docs/seo/data/2026-W50/gsc-performance.json`), décisions de Simon (annexe A). Les tables des sections 1 et 2 sont produites depuis ces fichiers ; le script de l'annexe B relit le texte de ce fichier et refait une partie des calculs. Trois de ses contrôles, R, K et Z, sont les instruments des critères 4, 22 et 23 de la grille (section 5) ; ce qu'ils vérifient est écrit d'après le code dans la table des promesses de l'annexe B. Les autres sont des aides de rédaction : le document n'affirme vérifier aucune propriété par leur moyen. Les raisons écrites en prose sont relues, pas recalculées.

Statut : proposée au juge le 11/12/2026. Rien n'est encore appliqué au site : chaque changement passe par un lot de la section 6.

## 0. Conventions

**Étapes** : découverte (apprendre, choisir un outil), considération (choisir une solution ou un prestataire), décision (acheter, réserver, écrire), après-vente/confiance (vérifier à qui l'on parle, après une conversion), hors funnel (légal, technique, non servi). Une page a une étape et une seule.

**Codes de CTA** :

- `AUDIT` : réserver l'audit gratuit de 45 minutes. Lien `AUDIT_BOOKING_HREF` = `/contact?offer=audit-ia-pme&intent=audit` (`src/data/conversion.ts:13`), présentation sur `/audit-ia-pme` (`src/data/conversion.ts:14`), promesse `AUDIT_PROMISE` (`src/data/conversion.ts:22` et suivantes), décision du 4/10 (« le rendez-vous se prend sur la page contact », `src/data/conversion.ts:4`) ; décision du 15/10 (« Libellé de référence du bouton de prise de rendez-vous », `src/data/conversion.ts:15`).
- `APPEL15` : appel de 15 minutes gratuit, `QUICK_CALL_HREF` (`src/lib/quick-call.ts:20-21`), compte et événement (`quick`, `src/site.config.ts:65-67`). Les événements payants du compte principal ne sont jamais cités (`src/site.config.ts:62-63`).
- `OFFRE_D30` : offre « déploiement Claude Team » (D30 de R1), page `/services/licences-claude-team-enterprise` à prix publié (« dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json:36`). CTA principal des actualités dont le JSON porte la catégorie `claude` (champ `category`), et d'elles seules : onze pages (3.12, relevé au 22/12/2026, commit `7eace139`).
- `LEAD:<clé>` : lead magnet nommé, clé de `LEAD_MAGNETS` (`src/data/conversion.ts:106`). Par défaut, celui du silo de la page (`magnet` de `SILOS`, `src/data/taxonomies.ts`) ; le champ `lead_magnet` du JSON prime quand il existe.
- `TARIFS` : `/tarifs`. `CONTACT` : formulaire de `/contact` (avec `offer` quand la page vend une offre précise). `AUCUN` : pas d'appel à l'action marchand.

**CTA principal** : celui de la clôture de page, jugé par le critère 17 de la grille. Il suit l'étape : découverte → `LEAD`, considération → `AUDIT`, décision → `CONTACT` ou `TARIFS` (« Un CTA principal accordé à l'étape du funnel », `29-goal-excellence-pages.md:41`). Pour les deux étapes que la grille ne nomme pas : après-vente/confiance → `AUDIT` (page qui rassure avant l'achat) ou `APPEL15` (après une conversion, ou page d'une personne), jamais un second formulaire ni `AUCUN` ; hors funnel → `AUCUN`. L'étape et le CTA de chaque page de 1.3 se déduisent de 1.1 par son type, sauf exception de 1.2 ; la clôture de chaque ordre du chapitre 3 porte le CTA principal du type. Exception propre aux contenus : les guides, comparatifs et billets en considération (exceptions de 1.2) ferment sur `APPEL15`, D31 de R1 plaçant l'appel de 15 minutes sur les contenus ; les pages commerciales en considération gardent `AUDIT`. Exception propre aux actualités Claude (D30 de R1) : elles ferment sur `OFFRE_D30`, à la place du lead magnet du silo, qui reste dans le corps en second ; leur étape reste la découverte. **CTA de tête** : celui du hero. Sur les guides, comparatifs, diagnostics et billets, le hero porte `APPEL15` (« tâche S94 », `src/lib/quick-call.ts:6` ; `CTA d'appel de 15 minutes`, `src/components/templates/EssayTemplate.astro:117`) ; le CTA principal reste le lead magnet (`OFFRE_D30` sur les actualités Claude). **CTA intermédiaire** : le formulaire placé dans le corps d'un ordre du chapitre 3 (rang « Lead magnet », « Formulaire » ou « Outil ») ; il porte le même lead magnet que la clôture, et seul le CTA de la clôture est le CTA principal.

**Page protégée** : page servie classée dans le top 10 de GSC (position moyenne ≤ 10 sur 28 jours, couple page et requête par couple) pour une requête suivie, c'est-à-dire présente dans `keywords.json`, quelle que soit sa cible et sans seuil d'impressions (« toute page classée dans le top 10 pour une requête suivie », `29-goal-excellence-pages.md:82`) ; plus, par prudence, toute page du top 10 sur une requête non suivie avec au moins 10 impressions (registre 5.7 ; ce seuil vient de l'indicateur « Requêtes en top 10 (au moins 10 impressions) » de `docs/seo/ROUTINE.md:589`, pas de la règle du goal, et ne sert qu'à protéger plus) ; plus `/services/integration-claude` (1re sur P04, « Pages protégées », `29-goal-excellence-pages.md:82`) ; plus l'héritière de toute 301 de `src/data/depublished.ts` dont l'URL d'origine a encore un couple qui protégerait une page selon ces deux règles (aujourd'hui `/ressources/guides/claude-in-chrome-entreprise`, héritière de `/blog/claude-extension-chrome`). La même définition sert à la section 0 et à la table 2.6. **Décision de Simon du 14/12/2026, relayée par l'orchestrateur (`29-goal-excellence-pages.md` §15) : ces pages ne sont plus gelées.** Leur title, leur H1 et leur requête peuvent changer, par le lot nommé qui écrit la page, avec un relevé GSC requête par requête avant le changement, un relevé à J+28 et un retour arrière si une requête baisse. « Protégée » reste le nom de l'ensemble que cette mesure suit (colonne de 1.3, table 2.6, contrôles K, Z, Q5 à Q8) ; le mot ne veut plus dire « intouchable ». Les décisions de Simon du 11/12 (« Oui, lève-la » ; « améliore si tu penses que c'est utile, sans risque », `29-goal-excellence-pages.md:141`) sont étendues : la condition « chaque requête du top 10 présente dans le title et le H1 y reste mot pour mot, on ajoute sans retirer » est levée, la mesure (relevé avant, relevé J+28, retour arrière) demeure. Lecture opératoire du retour arrière, interprétation de l'orchestration, que Simon n'a pas tranchée (`29-goal-excellence-pages.md` §15) : une requête baisse quand sa position moyenne sur 28 jours à J+28 est de plus de 3 positions sous celle du relevé avant, seuil posé le 11/12 (« recule de plus de 3 positions », `29-goal-excellence-pages.md:148`) ; en deçà, le lot rediagnostique sans revert automatique. Par défaut, 2.2 laisse chaque requête du top 10 sur la page où GSC la classe : c'est le choix des données, pas une contrainte, et un lot peut en décider autrement avec sa mesure. Un seul lot écrit les requêtes, le title, le H1 et la description d'une page protégée, pour une seule mesure avant et un seul relevé J+28 : son lot de page en 6.2 (P1 à P5), sauf `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, écrite par L4, qui en change le title et le H1 (2.6) ; `/services` et `/formations`, hubs de considération et de décision, relèvent de P1 et non de P5. Les lots de modèle (L7d, L7e, avec leurs pages témoins) et de maillage (L8) laissent ces champs au lot de page, pour que sa mesure reste lisible : règle de coordination, pas un gel.

**Requête principale d'une page** (colonne de 1.3) : la requête que `keywords.json` donne à la page, de priorité la plus haute puis de volume le plus fort ; à défaut, la proposition de la section 2.4. Exception des implantations : « agence ia [ville] », même quand `keywords.json` donne une priorité plus haute à une autre requête (cas de Toulouse, section 2.3), parce que le H1 et le motif des dix villes sont communs. Page protégée dont cette requête manque au title ou au H1 servis : la requête y est ajoutée dans un lot nommé, selon la règle des pages protégées ci-dessus ; title et H1 proposés sous la table 2.6.

**Conversion (D31 de R1, adoptée le 3/12)** : audit de 45 minutes sur l'accueil et les services, appel de 15 minutes sur les contenus ; formulaire à deux champs (e-mail professionnel obligatoire, entreprise facultative), sans blocage des adresses personnelles, déjà en place pour la capture (`src/components/ui/organisms/conversion/LeadCapture.astro:8-10`) ; photo et prénom de Simon près des boutons, en place sur 8 pages et étendue par DS2 et V2 (`33-refonte-visuelle.md`, constat G6 ; S95, #362, « appel direct près des boutons de rendez-vous », `26-reponses-simon-2026-12-10.md:17`) ; relance à J+3 rédigée et soumise en PR (« relance J+3 rédigée par moi, soumise en PR », Q16, `25-reponses-simon-2026-12-07.md:22`) : c'est la PR #330, fusionnée le 14/12 par l'orchestrateur après preuve et relue ensuite par Simon (décision du 14/12, `29-goal-excellence-pages.md:245`) ; elle est un prérequis du lot L7a, rien n'est reconstruit ici. Les formulaires de `/contact` et des landings sont tranchés en 3.4 et 3.9.

**Délégation** : « pour tout tu tranches et fais au mieux » (`26-reponses-simon-2026-12-10.md:10`). Les choix de conversion, de formulaire, d'indexation et d'ordre de sections sont tranchés dans ce document ; la section 7 ne garde que ce qui dépend de l'extérieur (montant d'un prix, accord ou texte d'un client, relecture d'une PR, geste dans un compte, décision sur l'accent bleu après l'essai D28). « À la main », dans ce document, veut dire par un agent (juge, relecteur, worker), jamais par Simon : « je veux tout te déléguer » (`29-goal-excellence-pages.md:141`) ; la relecture des PR #330, #339 et #344 se fait après coup par Simon, l'orchestrateur les fusionne après preuve (décision du 14/12, relayée par l'orchestrateur, `29-goal-excellence-pages.md:245`). Les backlinks, annuaires et avis sont hors périmètre (« backlinks, annuaires, avis clients et fiche d'établissement », `29-goal-excellence-pages.md:16`). Ahrefs et Semrush ne sont pas fournis (« Ahrefs, Semrush : non fournis », Q38, `25-reponses-simon-2026-12-07.md:44`) : ce qui en dépend est écarté avec cette raison, jamais redemandé.

**Rôle d'une page** (colonne de 1.3) : « Chaque page a un rôle écrit au registre » (`29-goal-excellence-pages.md:159`) ; il fixe l'objectif mesuré, le CTA et le sens du maillage. Règle, appliquée ligne par ligne à 1.3 : **conversion** quand le CTA principal est `AUDIT`, `CONTACT`, `TARIFS`, `APPEL15` ou `OFFRE_D30` (objectif mesuré : rendez-vous, audit, contact, visite de l'offre), et pour un outil ou un diagnostic servi en découverte, parce que la page est elle-même la capture (le contact laissé pour le lead magnet) ; **notoriété** pour les autres pages servies en découverte, guides, comparatifs, billets, actualités hors Claude, hubs et pages bespoke (objectif mesuré : positions, impressions, clics, liens et citations par les IA) ; « - » pour une page hors funnel, sans objectif mesuré. Une page de découverte n'est donc pas d'office de notoriété, et les onze contenus en considération de 1.2, qui ferment sur l'appel de 15 minutes, sont de conversion, comme les onze actualités Claude, qui ferment sur l'offre D30. Le registre porte le même rôle (colonne État). Aucun contrôle de l'annexe B ne le recalcule : jugé par le juge.

**Lead magnet d'une page** : le champ `lead_magnet` du JSON s'il existe ; sinon celui de la première `lead-capture-band` que le JSON déclare, que la page sert ; sinon la ressource du premier `cta-final` qui mène à un outil ou au diagnostic (`/ressources/outils/<slug>` donne `<slug>`, `/ressources/diagnostics/<slug>` donne `diagnostic-<slug>`) ; dans ces deux cas, le tunnel n'ajoute pas la bande du silo (« if (!hasResource) », `src/lib/internal-mesh.ts:1244`) ; sinon, pour un outil dont le slug est une clé de `LEAD_MAGNETS`, l'outil lui-même ; sinon le `magnet` du silo (`SILOS`, `src/data/taxonomies.ts:28`), le silo étant le champ `category` du JSON ou, à défaut, le premier thème de la page dans `src/lib/internal-mesh.ts` ; un hub sans silo prend `diagnostic-maturite-ia`, la ressource transversale.

**Mesure des visites** : Umami est la source de vérité des visites (D34 de R1) ; GSC reste la source des positions et des impressions.

**Normalisation stricte** (collisions de 2.5) : minuscules, accents retirés, « intelligence artificielle » → « ia », « ou » → « vs », mots vides et le mot « ia » retirés, mots triés. Deux requêtes de même forme qui visent deux pages différentes sont une collision ; seules celles de la section 2.5 sont admises, chacune avec sa raison.

**Positions** : positions moyennes GSC sur 28 jours, par couple page et requête ; « 8 » se lit « position moyenne 8 », jamais « 8e ». **Volumes** : `keywords.json` ou `31-` (Semrush ou Ahrefs, France). « n.m. » = non mesuré : Ahrefs et Semrush ne sont pas fournis à l'agent (Q38) ; un volume manquant ne bloque pas l'attribution ; il reste « n.m. » et n'est jamais redemandé (section 0, Délégation).

**Comptes** (au 22/12/2026, commit `7eace139`) : 417 routes au registre, dont 359 indexables et 45 non servies ; 607 requêtes attribuées (449 de `keywords.json`, 158 ajoutées, dont 12 en attente de page dans `docs/state/25-keywords-en-attente.json`) ; 25 pages protégées.

## 1. Carte du funnel

### 1.1 Étape et CTA par type de page

| Type (registre) | Étape | CTA principal | CTA de tête | Intention de recherche qui fixe l'étape | Pages suivantes | Ordre |
| --- | --- | --- | --- | --- | --- | --- |
| accueil | considération | AUDIT | AUDIT | « agence ia » et la marque : le visiteur compare des agences ou revient par le nom. | piliers de service, `/cas-clients`, `/audit-ia-pme` | 3.1 |
| service pilier (avec sous-services) | considération | AUDIT | AUDIT | « agence n8n », « automatisation crm » : un prestataire pour un besoin nommé. | sous-services, cas client du silo, `/tarifs` | 3.2 |
| sous-service | considération | AUDIT | AUDIT | « chatbot sav », « agence webflow » : besoin précis, prestataire recherché. | pilier parent, cas client, `/tarifs` | 3.2 |
| service autonome (sans sous-service) | considération | AUDIT | AUDIT | « consultant ia », « automatisation make » : prestataire recherché, sans hub au-dessus. | cas client, `/tarifs`, `/audit-ia-pme` | 3.2 |
| secteur | considération | AUDIT | AUDIT | « agent ia [métier] », « automatisation comptable » : une solution pour son métier, avant de choisir le prestataire. | services cités, cas d'usage du métier, `/audit-ia-pme` | 3.5 |
| implantation | considération | AUDIT | AUDIT | « agence ia [ville] » : prestataire local recherché. | services, `/contact` | 3.6 |
| cas client | considération | AUDIT | AUDIT | Nom du client, ou lien depuis un service : le visiteur vérifie la preuve. | service utilisé, `/tarifs` | 3.7 |
| cas d'usage | considération | AUDIT | AUDIT | « ia expert comptable », « service client ia » : solution à un problème métier. | money page du silo, cas client | 3.8 |
| démonstration | considération | AUDIT | AUDIT | Preuve en situation, atteinte depuis un service. | service démontré | 3.8 |
| guide | découverte | LEAD | APPEL15 | « agent ia c'est quoi », « installer n8n » : apprendre ou faire soi-même. | lead magnet du silo, money page du silo | 3.10 |
| comparatif | découverte | LEAD | APPEL15 | « claude vs chatgpt », « n8n vs make » : choisir un outil, pas encore un prestataire. | lead magnet du silo, money page du silo | 3.11 |
| outil / lead magnet | découverte | LEAD | LEAD | « charte ia entreprise », « grille audit site web » : obtenir une ressource gratuite. | `/bienvenue/<slug>`, money page du silo | 3.13 |
| diagnostic | découverte | LEAD | APPEL15 | « diagnostic ia » : se situer avant d'agir ; l'outil est la ressource. | `/audit-ia-pme` | 3.13 |
| billet de blog | découverte | LEAD | APPEL15 | Question précise ou nouveauté d'outil : lecture informative. | guide du silo, money page du silo | 3.12 |
| actualité | découverte | LEAD ; actualités Claude (catégorie `claude`) : `OFFRE_D30`, offre « déploiement Claude Team » (D30 de R1), en ligne sur `/services/licences-claude-team-enterprise` à prix publié, 999 € (« dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json:36-37`) | APPEL15 | Nouveauté d'outil datée : lecture informative. | guide du silo, money page du silo | 3.12 |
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

Répartition des pages indexables : découverte 223, considération 113, décision 13, hors funnel 5, après-vente/confiance 5. Toutes les routes : découverte 223, considération 114, hors funnel 51, décision 21, après-vente/confiance 8.

Choix qui demandent une raison :

- **Secteur en considération**, pas en découverte : la requête nomme un métier et une solution (« agent ia comptable »), et le modèle `sector` porte une offre (section `id: 'offer'`, `src/lib/templates/sector.ts:466`). Le visiteur choisit une solution ; l'audit est la suite.
- **Formation en décision** : achat sur devis, sans date ni prix inventé (Q28) ; le CTA principal est la demande, pas l'audit.
- **Page audit en considération** : la page présente l'audit gratuit, l'action que la grille donne à cette étape (« considération vers audit gratuit », `29-goal-excellence-pages.md:41`) ; son bouton est `AUDIT_BOOKING_HREF`, codé `AUDIT` comme partout ailleurs (`src/data/conversion.ts:13`). `/conformite-ia`, rangée par le registre dans le même type, suit la même règle sans exception.
- **Tarifs et contact** : un seul code par lien. Le CTA de tête est `AUDIT` (bouton d'en-tête de `engagement-ledger` sur `/tarifs`, bloc #rdv de `/contact`, section 3.4) ; le CTA principal, en clôture, est `CONTACT`.
- **Diagnostic** : l'outil interactif est la ressource gratuite (`LEAD:diagnostic-maturite-ia`) ; le hero garde l'appel `APPEL15` posé par `withQuickCallHero` (`src/pages/ressources/diagnostics/[...slug].astro:63`).
- **Remerciement et auteur** : la conversion est faite, ou le lecteur vérifie une personne ; l'appel de 15 minutes est la seule suite proportionnée.

### 1.2 Exceptions par page

Une exception change l'étape d'une page dont l'intention diffère de celle de son type (18 pages). Les onze contenus en considération (guides, comparatifs, billets) ferment sur `APPEL15` : D31 de R1 place l'« appel de 15 min sur les contenus », règle propre aux contenus qui prime sur la règle par étape (section 0) ; les pages commerciales en considération gardent `AUDIT`.

| Page | Étape | CTA principal | Raison |
| --- | --- | --- | --- |
| `/ressources/guides/choisir-agence-ia-pme` | considération | APPEL15 | « comment choisir une agence ia » : comparer des prestataires. |
| `/ressources/guides/cout-projet-ia-pme` | considération | APPEL15 | « combien coûte un projet ia » : chiffrer un achat. |
| `/ressources/guides/accompagnement-ia-pme` | considération | APPEL15 | « accompagnement ia » : chercher un prestataire ; guide du silo conseil. |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | considération | APPEL15 | Compare des modes de réalisation, dont l'agence. |
| `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | considération | APPEL15 | Sur mesure contre marché : choix d'un mode de réalisation. |
| `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | considération | APPEL15 | Outil contre développement sur mesure. |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | considération | APPEL15 | Chiffrer un achat sur mesure. |
| `/blog/dust-vs-agent-sur-mesure` | considération | APPEL15 | Outil du marché contre agent sur mesure. |
| `/blog/limova-avis-alternative` | considération | APPEL15 | Avis sur un outil et alternative sur mesure. |
| `/blog/applications-internes-build-vs-buy-pme` | considération | APPEL15 | Développer ou acheter. |
| `/blog/remplacer-excel-par-une-application` | considération | APPEL15 | Quand, comment, combien : chiffrer un remplacement sur mesure. |
| `/services` | considération | AUDIT | Catalogue des services : comparer les offres. |
| `/cas-clients` | considération | AUDIT | Liste des preuves. |
| `/cas-usages` | considération | AUDIT | Solutions par problème métier. |
| `/implantations` | considération | AUDIT | Choisir une agence locale. |
| `/formations` | décision | CONTACT | Hub des formations : acheter une formation sur devis (Q28). |
| `/secteurs/agence` | décision | CONTACT | Partenariat marque blanche, noindex voulu (Q12). |
| `/ressources/guides/automatisation-comptable` | hors funnel | AUCUN | Fusion en 301 dans `/secteurs/comptabilite` (section 2.3). |

### 1.3 Place de chaque page (417 lignes)

Une ligne par route du registre. « Rôle » : règle de la section 0. « Requête principale » : celle de la section 2.2 (requête d'origine d'abord, puis priorité et volume). Les routes non servies sont hors funnel, avec leur redirection.

<details><summary>Table complète</summary>

| Route | Type | Indexable | Étape | CTA principal | Requête principale | Note | Rôle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | accueil | oui | considération | AUDIT | « agence ia » |  | conversion |
| `/services/agents-ia` | service pilier (avec sous-services) | oui | considération | AUDIT | « agent ia entreprise » |  | conversion |
| `/services/applications-internes` | service pilier (avec sous-services) | oui | considération | AUDIT | « application métier sur mesure » |  | conversion |
| `/services/automatisations` | service pilier (avec sous-services) | oui | considération | AUDIT | « automatisation des processus » |  | conversion |
| `/services/branding` | service pilier (avec sous-services) | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:286) | - |
| `/services/crm-scoring-routing` | service pilier (avec sous-services) | oui | considération | AUDIT | « automatisation crm » |  | conversion |
| `/services/donnees-reporting` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence data ia » |  | conversion |
| `/services/integration-claude` | service pilier (avec sous-services) | oui | considération | AUDIT | « claude entreprise » |  | conversion |
| `/services/landing-pages-tunnels` | service pilier (avec sous-services) | oui | considération | AUDIT | « création landing page » |  | conversion |
| `/services/prospection-automatisee` | service pilier (avec sous-services) | oui | considération | AUDIT | « prospection automatisée » |  | conversion |
| `/services/seo-geo-contenu` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence seo pme » |  | conversion |
| `/services/sequences-de-suivi` | service pilier (avec sous-services) | oui | considération | AUDIT | « relance automatique devis » |  | conversion |
| `/services/site-web-ia` | service pilier (avec sous-services) | oui | considération | AUDIT | « création site internet pme » |  | conversion |
| `/services/agent-qualification-leads` | sous-service | oui | considération | AUDIT | « agent ia qualification leads » |  | conversion |
| `/services/agent-support-client` | sous-service | oui | considération | AUDIT | « agence chatbot » |  | conversion |
| `/services/agent-traitement-documents` | sous-service | oui | considération | AUDIT | « agent ia de traitement de documents » |  | conversion |
| `/services/agents-ia-open-source` | sous-service | oui | considération | AUDIT | « agence agent ia open source » |  | conversion |
| `/services/audit-seo-technique` | sous-service | oui | considération | AUDIT | « agence audit seo » |  | conversion |
| `/services/automatisation-n8n` | sous-service | oui | considération | AUDIT | « agence n8n » |  | conversion |
| `/services/automatisation-reseaux-sociaux` | sous-service | oui | considération | AUDIT | « automatisation réseaux sociaux » |  | conversion |
| `/services/back-office-sur-mesure` | sous-service | oui | considération | AUDIT | « back office sur mesure » |  | conversion |
| `/services/centralisation-donnees` | sous-service | oui | considération | AUDIT | « centralisation des données » |  | conversion |
| `/services/charte-graphique-brand-book` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:290) | - |
| `/services/cold-email-b2b` | sous-service | oui | considération | AUDIT | « cold email b2b » |  | conversion |
| `/services/identite-de-marque` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:287) | - |
| `/services/integration-chatgpt-openai` | sous-service | oui | considération | AUDIT | « chatgpt entreprise » |  | conversion |
| `/services/integration-crm` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/crm-scoring-routing (astro.config.mjs:285) | - |
| `/services/integration-hermes-agent` | sous-service | oui | considération | AUDIT | « hermes agent entreprise » |  | conversion |
| `/services/integration-mistral-ai` | sous-service | oui | considération | AUDIT | « agence intégration mistral ai » |  | conversion |
| `/services/integration-openclaw` | sous-service | oui | considération | AUDIT | « openclaw entreprise » |  | conversion |
| `/services/landing-page-google-ads` | sous-service | oui | considération | AUDIT | « landing page google ads » |  | conversion |
| `/services/lovable` | sous-service | oui | considération | AUDIT | « agence lovable » |  | conversion |
| `/services/mvp-saas` | sous-service | oui | considération | AUDIT | « développement saas sur mesure » |  | conversion |
| `/services/naming-et-positionnement` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:289) | - |
| `/services/portail-client` | sous-service | oui | considération | AUDIT | « portail client sur mesure » |  | conversion |
| `/services/prospection-linkedin` | sous-service | oui | considération | AUDIT | « prospection linkedin » |  | conversion |
| `/services/redaction-seo-contenu` | sous-service | oui | considération | AUDIT | « agence rédaction seo » |  | conversion |
| `/services/referencement-ia` | sous-service | oui | considération | AUDIT | « agence geo » |  | conversion |
| `/services/refonte-de-marque` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:288) | - |
| `/services/relance-devis` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/sequences-de-suivi (astro.config.mjs:291) | - |
| `/services/seo-local` | sous-service | oui | considération | AUDIT | « agence seo local » |  | conversion |
| `/services/shopify` | sous-service | oui | considération | AUDIT | « agence shopify » |  | conversion |
| `/services/social-selling-ia` | sous-service | oui | considération | AUDIT | « social selling ia » |  | conversion |
| `/services/sur-mesure-headless` | sous-service | oui | considération | AUDIT | « développement web sur mesure » |  | conversion |
| `/services/webflow` | sous-service | oui | considération | AUDIT | « agence webflow » |  | conversion |
| `/services/wordpress` | sous-service | oui | considération | AUDIT | « agence wordpress » |  | conversion |
| `/services/agent-vocal-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « agent vocal ia » |  | conversion |
| `/services/automatisation-make` | service autonome (sans sous-service) | oui | considération | AUDIT | « automatisation make » |  | conversion |
| `/services/base-de-connaissance-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « chatbot interne entreprise » |  | conversion |
| `/services/consultant-ia-claude` | service autonome (sans sous-service) | oui | considération | AUDIT | « consultant ia » |  | conversion |
| `/services/developpement-sur-mesure` | service autonome (sans sous-service) | oui | considération | AUDIT | « développement logiciel sur mesure » |  | conversion |
| `/services/erp-crm-sur-mesure` | service autonome (sans sous-service) | oui | considération | AUDIT | « erp sur mesure » |  | conversion |
| `/services/ia-marketing` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence ia marketing » |  | conversion |
| `/services/implementation-ia-pme` | service autonome (sans sous-service) | oui | considération | AUDIT | « implémentation ia pme » |  | conversion |
| `/services/licences-claude-team-enterprise` | service autonome (sans sous-service) | oui | considération | AUDIT | « claude enterprise » |  | conversion |
| `/services/maintenance-growth` | service autonome (sans sous-service) | oui | considération | AUDIT | « maintenance site internet » |  | conversion |
| `/services/publicite-en-ligne` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence meta ads » |  | conversion |
| `/services/systeme-acquisition` | service autonome (sans sous-service) | oui | considération | AUDIT | « acquisition client b2b » |  | conversion |
| `/services/systeme-commercial` | service autonome (sans sous-service) | oui | considération | AUDIT | « développement commercial b2b » |  | conversion |
| `/services/systemes-operationnels-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence automatisation » |  | conversion |
| `/services/template-service-ref` | service autonome (sans sous-service) | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services (astro.config.mjs:223) | - |
| `/secteurs/agence` | secteur | noindex | décision | CONTACT | - | exception : Partenariat marque blanche, noindex voulu (Q12). | conversion |
| `/secteurs/batiment` | secteur | oui | considération | AUDIT | « ia btp » |  | conversion |
| `/secteurs/comptabilite` | secteur | oui | considération | AUDIT | « automatisation comptable » |  | conversion |
| `/secteurs/conseil` | secteur | oui | considération | AUDIT | « agent ia cabinet de conseil » |  | conversion |
| `/secteurs/e-commerce` | secteur | oui | considération | AUDIT | « ia e-commerce » |  | conversion |
| `/secteurs/esn` | secteur | oui | considération | AUDIT | « agent ia esn » |  | conversion |
| `/secteurs/formation` | secteur | oui | considération | AUDIT | « agent ia organisme de formation » |  | conversion |
| `/secteurs/immobilier` | secteur | oui | considération | AUDIT | « ia immobilier » |  | conversion |
| `/secteurs/industrie-logistique` | secteur | oui | considération | AUDIT | « ia industrie » |  | conversion |
| `/secteurs/juridique` | secteur | oui | considération | AUDIT | « avocat ia » |  | conversion |
| `/secteurs/liberal-independant` | secteur | oui | considération | AUDIT | « ia profession libérale » |  | conversion |
| `/secteurs/rh-recrutement` | secteur | oui | considération | AUDIT | « ia recrutement » |  | conversion |
| `/secteurs/services-b2b` | secteur | oui | considération | AUDIT | « agent ia services b2b » |  | conversion |
| `/secteurs/startup-logiciel` | secteur | oui | considération | AUDIT | « intégrer l'ia dans son saas » |  | conversion |
| `/secteurs/therapeutes` | secteur | oui | considération | AUDIT | - |  | conversion |
| `/implantations/bordeaux` | implantation | oui | considération | AUDIT | « agence ia bordeaux » |  | conversion |
| `/implantations/dijon` | implantation | oui | considération | AUDIT | « agence ia dijon » |  | conversion |
| `/implantations/lille` | implantation | oui | considération | AUDIT | « agence ia lille » |  | conversion |
| `/implantations/lyon` | implantation | oui | considération | AUDIT | « agence ia lyon » |  | conversion |
| `/implantations/marseille` | implantation | oui | considération | AUDIT | « agence ia marseille » |  | conversion |
| `/implantations/montpellier` | implantation | oui | considération | AUDIT | « agence ia montpellier » |  | conversion |
| `/implantations/nantes` | implantation | oui | considération | AUDIT | « agence ia nantes » |  | conversion |
| `/implantations/paris` | implantation | oui | considération | AUDIT | « agence ia paris » |  | conversion |
| `/implantations/strasbourg` | implantation | oui | considération | AUDIT | « agence ia strasbourg » |  | conversion |
| `/implantations/toulouse` | implantation | oui | considération | AUDIT | « agence ia toulouse » |  | conversion |
| `/cas-clients/amploi` | cas client | oui | considération | AUDIT | « amploi » |  | conversion |
| `/cas-clients/balzeo` | cas client | oui | considération | AUDIT | « balzeo » |  | conversion |
| `/cas-clients/brow-x-professionnel` | cas client | oui | considération | AUDIT | « brow.x » |  | conversion |
| `/cas-clients/createca` | cas client | oui | considération | AUDIT | « createca » |  | conversion |
| `/cas-clients/desangles-peinture` | cas client | oui | considération | AUDIT | « desangles peinture » |  | conversion |
| `/cas-clients/inbound-value` | cas client | oui | considération | AUDIT | « inbound value » |  | conversion |
| `/cas-clients/isabelle-diaz-naturopathe` | cas client | oui | considération | AUDIT | « isabelle diaz » |  | conversion |
| `/cas-clients/izakaya-marrakech` | cas client | oui | considération | AUDIT | « izakaya marrakech » |  | conversion |
| `/cas-clients/les-carnets-de-montpellier` | cas client | oui | considération | AUDIT | « carnets de montpellier » |  | conversion |
| `/cas-clients/prototypes-internes` | cas client | oui | considération | AUDIT | - |  | conversion |
| `/cas-clients/sprinkable-airess` | cas client | oui | considération | AUDIT | « sprinkable » |  | conversion |
| `/cas-clients/virtuoseos` | cas client | oui | considération | AUDIT | « virtuoseos » |  | conversion |
| `/cas-clients/waimia-os` | cas client | oui | considération | AUDIT | « waimia os » |  | conversion |
| `/cas-usages/centraliser-donnees` | cas d'usage | oui | considération | AUDIT | « centraliser ses données » |  | conversion |
| `/cas-usages/finance-comptabilite` | cas d'usage | oui | considération | AUDIT | « ia expert comptable » |  | conversion |
| `/cas-usages/generer-plus-de-leads` | cas d'usage | oui | considération | AUDIT | « suivi des leads » |  | conversion |
| `/cas-usages/reduire-reporting` | cas d'usage | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/centraliser-donnees (src/data/depublished.ts:61) | - |
| `/cas-usages/reduire-temps-cms` | cas d'usage | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:59) | - |
| `/cas-usages/rh` | cas d'usage | oui | considération | AUDIT | « chatbot rh » |  | conversion |
| `/cas-usages/standardiser-processus` | cas d'usage | oui | considération | AUDIT | « standardiser les opérations » |  | conversion |
| `/cas-usages/support-sav` | cas d'usage | oui | considération | AUDIT | « automatisation service client » |  | conversion |
| `/demonstrations/avant-apres` | démonstration | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:57) | - |
| `/demonstrations/integration-claude` | démonstration | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/integration-claude (astro.config.mjs:297) | - |
| `/demonstrations/site-web-intelligent` | démonstration | noindex | considération | AUDIT | - |  | conversion |
| `/ressources/guides/accompagnement-ia-pme` | guide | oui | considération | APPEL15 | « accompagnement ia » | exception : « accompagnement ia » : chercher un prestataire ; guide du silo conseil. | conversion |
| `/ressources/guides/agent-ia-definition` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia » |  | notoriété |
| `/ressources/guides/agent-sav-architecture` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « architecture agent ia sav » |  | notoriété |
| `/ressources/guides/ai-act-pme-calendrier` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /blog/ai-act-pme-utilisatrice-ia (src/data/depublished.ts:101) | - |
| `/ressources/guides/aides-financement-projet-ia` | guide | oui | découverte | LEAD:diagnostic-maturite-ia | « financement ia pme » |  | notoriété |
| `/ressources/guides/audit-geo-pme` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « audit geo » |  | notoriété |
| `/ressources/guides/automatisation-comptable` | guide | oui | hors funnel | AUCUN | - | exception : Fusion en 301 dans `/secteurs/comptabilite` (section 2.3). | - |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « automatisation factures fournisseurs » |  | notoriété |
| `/ressources/guides/cahier-des-charges-site-internet` | guide | oui | découverte | LEAD:grille-audit-site-internet | « cahier des charges site internet » |  | notoriété |
| `/ressources/guides/chatbot-transparence-article-50` | guide | oui | découverte | LEAD:charte-ia-entreprise | « chatbot et ai act » |  | notoriété |
| `/ressources/guides/chatgpt` | guide | oui | découverte | LEAD:charte-ia-entreprise | « fonctionnement de chatgpt » |  | notoriété |
| `/ressources/guides/chatgpt-business` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « chatgpt business » |  | notoriété |
| `/ressources/guides/chatgpt-dots` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « chatgpt dots » |  | notoriété |
| `/ressources/guides/chatgpt-navigateur-cloud-entreprise` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « chatgpt navigateur cloud » |  | notoriété |
| `/ressources/guides/choisir-agence-ia-pme` | guide | oui | considération | APPEL15 | « choisir agence ia pme » | exception : « comment choisir une agence ia » : comparer des prestataires. | conversion |
| `/ressources/guides/claude-api` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude api » |  | notoriété |
| `/ressources/guides/claude-code-entreprise` | guide | oui | découverte | LEAD:checklist-90-jours-claude | « claude code entreprise » |  | notoriété |
| `/ressources/guides/claude-code-mods` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « mods claude code » |  | notoriété |
| `/ressources/guides/claude-cowork` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude cowork » |  | notoriété |
| `/ressources/guides/claude-design` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude design » |  | notoriété |
| `/ressources/guides/claude-desktop` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude desktop » |  | notoriété |
| `/ressources/guides/claude-duet` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude duet » |  | notoriété |
| `/ressources/guides/claude-en-panne` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude en panne » |  | notoriété |
| `/ressources/guides/claude-finance-pme` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/finance-comptabilite (src/data/depublished.ts:96) | - |
| `/ressources/guides/claude-fonctionnalites-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude prix » |  | notoriété |
| `/ressources/guides/claude-for-small-business` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude for small business » |  | notoriété |
| `/ressources/guides/claude-gratuit` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude gratuit » |  | notoriété |
| `/ressources/guides/claude-ia` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude ia » |  | notoriété |
| `/ressources/guides/claude-in-chrome-entreprise` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude extension » |  | notoriété |
| `/ressources/guides/claude-managed-agents` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude agent » |  | notoriété |
| `/ressources/guides/claude-plugins-entreprise` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude plugins » |  | notoriété |
| `/ressources/guides/claude-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « déployer claude pme » |  | notoriété |
| `/ressources/guides/claude-rgpd-pme` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude rgpd » |  | notoriété |
| `/ressources/guides/claude-skills` | guide | oui | découverte | LEAD:pack-skills-claude-pme | « claude skills » |  | notoriété |
| `/ressources/guides/claude-tpe` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-pme (src/data/depublished.ts:100) | - |
| `/ressources/guides/combien-coute-un-agent-ia-pme` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/cout-projet-ia-pme (src/data/depublished.ts:99) | - |
| `/ressources/guides/cout-integration-claude-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « prix intégration claude » |  | notoriété |
| `/ressources/guides/cout-projet-ia-pme` | guide | oui | considération | APPEL15 | « combien coûte un agent ia » | exception : « combien coûte un projet ia » : chiffrer un achat. | conversion |
| `/ressources/guides/deepseek` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme (src/data/depublished.ts:94) | - |
| `/ressources/guides/devis-automatise` | guide | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « devis automatisé » |  | notoriété |
| `/ressources/guides/exports-erp-assistant-ia` | guide | oui | découverte | LEAD:modele-tableau-de-bord-pme | « export erp ia » |  | notoriété |
| `/ressources/guides/financement-formation-ia-opco` | guide | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « financement formation ia opco » |  | notoriété |
| `/ressources/guides/gemini` | guide | oui | découverte | LEAD:charte-ia-entreprise | « gemini entreprise » |  | notoriété |
| `/ressources/guides/grok` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme (src/data/depublished.ts:93) | - |
| `/ressources/guides/hermes-agent` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « hermes agent » |  | notoriété |
| `/ressources/guides/ia-image-entreprise` | guide | oui | découverte | LEAD:charte-ia-entreprise | « ia image entreprise » | publiée le 11/12 (PR #382), au sitemap du build de `main` e806be08 ; ligne du registre écrite à la main (registre, section 6) | notoriété |
| `/ressources/guides/ia-video-entreprise` | guide | oui | découverte | LEAD:charte-ia-entreprise | « ia vidéo entreprise » | publiée le 11/12 (PR #382), au sitemap du build de `main` e806be08 ; ligne du registre écrite à la main (registre, section 6) | notoriété |
| `/ressources/guides/installer-claude-code` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « installer claude code » |  | notoriété |
| `/ressources/guides/installer-n8n` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « hostinger n8n » |  | notoriété |
| `/ressources/guides/llm-rag-dirigeant` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « llm » |  | notoriété |
| `/ressources/guides/mcp-claude` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « mcp claude » |  | notoriété |
| `/ressources/guides/mesurer-visibilite-ia-chatgpt` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « surveiller visibilité ia chatgpt » |  | notoriété |
| `/ressources/guides/mistral-ai` | guide | oui | découverte | LEAD:charte-ia-entreprise | « le chat mistral » |  | notoriété |
| `/ressources/guides/mode-agent-chatgpt-agents-claude` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « mode agent chatgpt » |  | notoriété |
| `/ressources/guides/n8n-auto-heberge-rgpd` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n self hosted » |  | notoriété |
| `/ressources/guides/n8n-prix` | guide | oui | découverte | LEAD:calculateur-roi-ia | « n8n prix » |  | notoriété |
| `/ressources/guides/nod-n8n` | guide | oui | découverte | LEAD:charte-ia-entreprise | « nod n8n » |  | notoriété |
| `/ressources/guides/openclaw` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « openclaw » |  | notoriété |
| `/ressources/guides/prompt-engineering-pme` | guide | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « prompt optimizer » |  | notoriété |
| `/ressources/guides/publicite-chatgpt` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « publicité chatgpt » |  | notoriété |
| `/ressources/guides/quel-modele-claude-choisir` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude opus » |  | notoriété |
| `/ressources/guides/refonte-logiciel-metier` | guide | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « refonte logiciel » |  | notoriété |
| `/ressources/guides/refonte-site-internet` | guide | oui | découverte | LEAD:grille-audit-site-internet | « refonte site internet » |  | notoriété |
| `/ressources/guides/rgpd-agents-ia-checklist` | guide | oui | découverte | LEAD:charte-ia-entreprise | « rgpd et agents ia » |  | notoriété |
| `/ressources/guides/roi-automatisation` | guide | oui | découverte | LEAD:calculateur-roi-ia | « calcul du roi d'une automatisation » |  | notoriété |
| `/ressources/guides/rpa-ou-agent-ia` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « rpa ou agent ia » |  | notoriété |
| `/ressources/guides/second-cerveau-entreprise` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « second cerveau en entreprise » |  | notoriété |
| `/ressources/guides/taches-a-automatiser-pme` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « automatisation des tâches » |  | notoriété |
| `/ressources/guides/tutoriel-make-tri-emails-claude` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « tutoriel make » |  | notoriété |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « quelle ia choisir en 2026 » |  | notoriété |
| `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude code vs codex » |  | notoriété |
| `/ressources/comparatifs/claude-code-vs-cursor` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude code vs cursor » |  | notoriété |
| `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | comparatif | oui | découverte | LEAD:grille-cadrage-agent-ia | « claude duet vs chatgpt dots » |  | notoriété |
| `/ressources/comparatifs/claude-platform-vs-openai-platform` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude platform » |  | notoriété |
| `/ressources/comparatifs/claude-vs-chatgpt-pme` | comparatif | oui | découverte | LEAD:guide-achat-claude-pme | « claude vs chatgpt » |  | notoriété |
| `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | comparatif | oui | considération | APPEL15 | « crm sur mesure » | exception : Sur mesure contre marché : choix d'un mode de réalisation. | conversion |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | comparatif | oui | considération | APPEL15 | « formateur ia » | exception : Compare des modes de réalisation, dont l'agence. | conversion |
| `/ressources/comparatifs/geo-vs-seo` | comparatif | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « geo vs seo » |  | notoriété |
| `/ressources/comparatifs/hermes-agent-vs-openclaw` | comparatif | oui | découverte | LEAD:grille-cadrage-agent-ia | « hermes agent vs openclaw » |  | notoriété |
| `/ressources/comparatifs/logiciel-gestion-chantier-btp` | comparatif | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « logiciel btp » |  | notoriété |
| `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | comparatif | oui | considération | APPEL15 | « price lovable » | exception : Outil contre développement sur mesure. | conversion |
| `/ressources/comparatifs/meilleurs-crm-pme` | comparatif | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « meilleur crm pme » |  | notoriété |
| `/ressources/comparatifs/mistral-vs-claude-pme` | comparatif | oui | découverte | LEAD:kit-conformite-claude-entreprise | « mistral vs claude » |  | notoriété |
| `/ressources/comparatifs/n8n-vs-make` | comparatif | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n vs make » |  | notoriété |
| `/ressources/comparatifs/n8n-vs-make-vs-zapier` | comparatif | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/comparatifs/n8n-vs-make (src/data/depublished.ts:124) | - |
| `/ressources/comparatifs/site-web-intelligent-vs-wordpress` | comparatif | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:58) | - |
| `/ressources/outils/calculateur-roi-ia` | outil / lead magnet | oui | découverte | LEAD:calculateur-roi-ia | « roi ia » |  | conversion |
| `/ressources/outils/calendrier-sorties-claude` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « calendrier sorties claude » |  | conversion |
| `/ressources/outils/charte-ia-entreprise` | outil / lead magnet | oui | découverte | LEAD:charte-ia-entreprise | « charte ia entreprise » |  | conversion |
| `/ressources/outils/checklist-90-jours-claude` | outil / lead magnet | oui | découverte | LEAD:checklist-90-jours-claude | « checklist claude en 90 jours » |  | conversion |
| `/ressources/outils/checklist-systeme-commercial-automatise` | outil / lead magnet | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « checklist système commercial automatisé » |  | conversion |
| `/ressources/outils/grille-audit-site-internet` | outil / lead magnet | oui | découverte | LEAD:grille-audit-site-internet | « grille audit site web » |  | conversion |
| `/ressources/outils/grille-audit-visibilite-ia-geo` | outil / lead magnet | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « audit visibilité ia » |  | conversion |
| `/ressources/outils/grille-cadrage-agent-ia` | outil / lead magnet | oui | découverte | LEAD:grille-cadrage-agent-ia | « cadrage agent ia » |  | conversion |
| `/ressources/outils/grille-taches-a-automatiser` | outil / lead magnet | oui | découverte | LEAD:grille-taches-a-automatiser | « grille des tâches à automatiser » |  | conversion |
| `/ressources/outils/guide-achat-claude-pme` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « guide d'achat claude 2026 » |  | conversion |
| `/ressources/outils/kit-conformite-claude-entreprise` | outil / lead magnet | oui | découverte | LEAD:kit-conformite-claude-entreprise | « kit conformité claude en entreprise » |  | conversion |
| `/ressources/outils/modele-cahier-des-charges-application-metier` | outil / lead magnet | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « cahier des charges application métier » |  | conversion |
| `/ressources/outils/modele-tableau-de-bord-pme` | outil / lead magnet | oui | découverte | LEAD:modele-tableau-de-bord-pme | « modèle de tableau de bord » |  | conversion |
| `/ressources/outils/pack-skills-claude-pme` | outil / lead magnet | oui | découverte | LEAD:pack-skills-claude-pme | « pack de 8 skills claude » |  | conversion |
| `/ressources/outils/plan-montee-en-competence-ia-equipe` | outil / lead magnet | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « plan de montée en compétence ia » |  | conversion |
| `/ressources/outils/prix-llm-pme` | outil / lead magnet | oui | découverte | LEAD:guide-achat-claude-pme | « prix llm » |  | conversion |
| `/ressources/outils/score-maturite-ia` | outil / lead magnet | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (astro.config.mjs:300) | - |
| `/ressources/diagnostics/claude-pme` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-pme (src/data/depublished.ts:52) | - |
| `/ressources/diagnostics/maturite-ia` | diagnostic | oui | découverte | LEAD:diagnostic-maturite-ia | « diagnostic ia » |  | conversion |
| `/ressources/diagnostics/referent-ia` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (src/data/depublished.ts:53) | - |
| `/ressources/diagnostics/site-web-intelligent` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (src/data/depublished.ts:54) | - |
| `/blog/acces-agent-ia-identifiants-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « agent ia accès identifiants entreprise » |  | notoriété |
| `/blog/agent-de-code-ci-github-actions` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude code github » |  | notoriété |
| `/blog/claude-code-gitlab-ci` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude code gitlab » |  | notoriété |
| `/blog/agent-ia-24-7-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « agent ia 24/7 pour pme » |  | notoriété |
| `/blog/agent-ia-entreprise-exemples` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « exemples agent ia entreprise » |  | notoriété |
| `/blog/agent-ia-gratuit` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia gratuit » |  | notoriété |
| `/blog/agent-ia-toujours-actif-missions-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « agent ia toujours actif exemples » |  | notoriété |
| `/blog/agent-ia-vs-automatisation-classique-2026` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « ia vs automatisation » |  | notoriété |
| `/blog/agents-ia-toujours-actifs-pme` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « agent ia open source entreprise » |  | notoriété |
| `/blog/ai-act-article-50-images-publicitaires` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « image publicitaire ia obligation de signaler » |  | notoriété |
| `/blog/ai-act-pme-utilisatrice-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ai act obligations entreprise » |  | notoriété |
| `/blog/ai-caiq-questionnaire-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ai-caiq » |  | notoriété |
| `/blog/ai-mode-google-ai-overviews-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « ai mode » |  | notoriété |
| `/blog/analyser-avis-clients-ia-rgpd` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « analyser avis clients ia » |  | notoriété |
| `/blog/apparaitre-dans-chatgpt-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « apparaître sur chatgpt » |  | notoriété |
| `/blog/application-metier-exemples-pme` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « application métier » |  | notoriété |
| `/blog/applications-internes-build-vs-buy-pme` | billet de blog | oui | considération | APPEL15 | « développer ou acheter un outil métier » | exception : Développer ou acheter. | conversion |
| `/blog/architecte-ia-role-pme` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « architecte ia » |  | notoriété |
| `/blog/audit-site-internet-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « audit site internet » |  | notoriété |
| `/blog/automatisation-processus-metiers-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/automatisations (src/data/depublished.ts:98) | - |
| `/blog/automatiser-relance-devis-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatiser relance devis n8n » |  | notoriété |
| `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « automatiser les relances b2b sans commercial » |  | notoriété |
| `/blog/automatiser-veille-claude-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatiser sa veille avec n8n » |  | notoriété |
| `/blog/avis-n8n-vs-zapier-2026` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n vs zapier » |  | notoriété |
| `/blog/bloquer-entrainement-ia-robots-txt` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « bloquer entraînement ia robots.txt » |  | notoriété |
| `/blog/cabler-son-crm-en-10-jours` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « configurer son crm en 10 jours » |  | notoriété |
| `/blog/cahier-des-charges-refonte-site` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « cahier des charges refonte site internet » |  | notoriété |
| `/blog/chatbot-rh-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/rh (src/data/depublished.ts:103) | - |
| `/blog/chatgpt-dots-regles-personnalisees-approbations` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « chatgpt dots règles » |  | notoriété |
| `/blog/chatgpt-pro-ou-business-petite-equipe` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « chatgpt pro ou business » |  | notoriété |
| `/blog/chatgpt-shopping-e-commerce` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/e-commerce (src/data/depublished.ts:114) | - |
| `/blog/claude-chatgpt-mistral-offres-equipe` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude team vs chatgpt business » |  | notoriété |
| `/blog/claude-code-skills` | billet de blog | oui | découverte | LEAD:pack-skills-claude-pme | « claude code skills » |  | notoriété |
| `/blog/claude-cowork-vs-claude-code` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude cowork vs claude code » |  | notoriété |
| `/blog/claude-cowork-windows` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude cowork windows » |  | notoriété |
| `/blog/claude-duet-france-acces-rgpd` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude duet france » |  | notoriété |
| `/blog/claude-duet-ou-claude-cowork` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude duet cowork » |  | notoriété |
| `/blog/claude-extension-chrome` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-in-chrome-entreprise (src/data/depublished.ts:108) | - |
| `/blog/claude-for-manufacturing-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/industrie-logistique (src/data/depublished.ts:120) | - |
| `/blog/claude-max-ou-team-petite-equipe` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-fonctionnalites-pme (src/data/depublished.ts:107) | - |
| `/blog/claude-max-pme` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude max » |  | notoriété |
| `/blog/claude-microsoft-copilot-pme` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude copilot » |  | notoriété |
| `/blog/claude-pro-vs-team` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude pro vs team » |  | notoriété |
| `/blog/cles-api-automatisation-securite-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « clé api claude » |  | notoriété |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « cloud souverain français » |  | notoriété |
| `/blog/cnil-email-professionnel-devine-prospection` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « reconstitution adresse email professionnelle cnil » |  | notoriété |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | billet de blog | oui | considération | APPEL15 | « combien coûte un logiciel métier sur mesure » | exception : Chiffrer un achat sur mesure. | conversion |
| `/blog/comptes-ia-personnels-depart-salarie` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « départ salarié compte ia personnel » |  | notoriété |
| `/blog/connecter-claude-wordpress-shopify-mcp` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude et wordpress » |  | notoriété |
| `/blog/consultation-cse-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « consultation cse ia » |  | notoriété |
| `/blog/contenu-ia-seo-google-penalise` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « google contenu ia » |  | notoriété |
| `/blog/cout-agent-ia-toujours-actif` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « coût agent ia toujours actif » |  | notoriété |
| `/blog/creer-agent-ia-claude` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « agent ia claude » |  | notoriété |
| `/blog/data-act-changement-fournisseur-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « data act frais de changement fournisseur » |  | notoriété |
| `/blog/dossier-competences-ia-esn` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « dossier de compétences ia » |  | notoriété |
| `/blog/dust-avis-prix` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « dust avis » |  | notoriété |
| `/blog/dust-vs-agent-sur-mesure` | billet de blog | oui | considération | APPEL15 | « dust vs agent sur mesure » | exception : Outil du marché contre agent sur mesure. | conversion |
| `/blog/etre-cite-par-perplexity` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « comment être référencé sur perplexity » |  | notoriété |
| `/blog/expertise-cse-projet-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « expertise cse nouvelles technologies ia » |  | notoriété |
| `/blog/facture-electronique-reception-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « facture électronique réception PME » |  | notoriété |
| `/blog/faux-avis-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « faux avis ia » |  | notoriété |
| `/blog/formation-ia-cpf-qualiopi` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « formation ia cpf » |  | notoriété |
| `/blog/formation-ia-finance-pme` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « formation ia finance » |  | notoriété |
| `/blog/formation-ia-generative-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « formation ia générative pme » |  | notoriété |
| `/blog/formation-ia-marketing-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « formation ia marketing » |  | notoriété |
| `/blog/formation-ia-rh-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « formation ia rh » |  | notoriété |
| `/blog/forward-deployed-engineer` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « forward deployed engineer » |  | notoriété |
| `/blog/fusionner-chatgpt-personnel-business` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « migrer compte chatgpt personnel vers business » |  | notoriété |
| `/blog/gems-gemini-competences-workspace` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « gems gemini compétences » |  | notoriété |
| `/blog/geo-local-recommande-par-les-ia` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « geo local » |  | notoriété |
| `/blog/google-workspace-agents-ia-mcp` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « google workspace agents ia mcp » |  | notoriété |
| `/blog/gpt-actions-personnalisees-mcp` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « actions personnalisées gpt plugin » |  | notoriété |
| `/blog/ia-agence-communication` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ia pour agences de communication » |  | notoriété |
| `/blog/ia-agence-immobiliere` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia agence immobilière » |  | notoriété |
| `/blog/ia-artisan-batiment` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/batiment (src/data/depublished.ts:112) | - |
| `/blog/ia-auto-hebergee-open-webui-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « open webui » |  | notoriété |
| `/blog/ia-cabinet-comptable` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia cabinet comptable » |  | notoriété |
| `/blog/ia-cabinet-conseil` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia cabinet de conseil » |  | notoriété |
| `/blog/ia-e-commercant` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/e-commerce (src/data/depublished.ts:113) | - |
| `/blog/ia-editeur-saas` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « ia éditeur saas » |  | notoriété |
| `/blog/ia-entreprise-de-proprete` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia entreprise de nettoyage » |  | notoriété |
| `/blog/ia-entretiens-annuels-cse-rgpd` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ia entretien annuel » |  | notoriété |
| `/blog/ia-equipe-commerciale` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « ia équipe commerciale » |  | notoriété |
| `/blog/ia-esn` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia pour esn » |  | notoriété |
| `/blog/ia-organisme-de-formation` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia organisme de formation » |  | notoriété |
| `/blog/ia-pme-guide-complet-2026` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « guide intelligence artificielle pme » |  | notoriété |
| `/blog/ia-pme-industrielle` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/industrie-logistique (src/data/depublished.ts:119) | - |
| `/blog/ia-pour-powerpoint-entreprise` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « ia pour powerpoint » |  | notoriété |
| `/blog/ia-reponse-appel-offres-pme` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « ia réponse appel d'offres » |  | notoriété |
| `/blog/ia-rh-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/rh (src/data/depublished.ts:102) | - |
| `/blog/ia-sav-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/support-sav (src/data/depublished.ts:95) | - |
| `/blog/ia-zendesk-intercom-vs-assistant` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « ia zendesk ou chatgpt service client » |  | notoriété |
| `/blog/installer-hermes-agent-premier-agent` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « installer hermes agent » |  | notoriété |
| `/blog/landing-page-qui-convertit-methode-2026` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/landing-pages-tunnels (src/data/depublished.ts:67) | - |
| `/blog/limova-avis-alternative` | billet de blog | oui | considération | APPEL15 | « limova avis » | exception : Avis sur un outil et alternative sur mesure. | conversion |
| `/blog/logiciel-seo-ia-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « logiciel seo ia pour pme » |  | notoriété |
| `/blog/make-avis-prix` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « make avis » |  | notoriété |
| `/blog/make-gestion-erreurs-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « make gestion des erreurs » |  | notoriété |
| `/blog/meilleure-ia-pour-coder` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « meilleure ia pour coder » |  | notoriété |
| `/blog/microsoft-365-copilot-avis-prix` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « microsoft 365 copilot prix » |  | notoriété |
| `/blog/mods-claude-code-securite-pme` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « mods claude code sécurité » |  | notoriété |
| `/blog/n8n-c-est-quoi` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n c'est quoi » |  | notoriété |
| `/blog/openclaw-2-0-migration-changements` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « openclaw 2.0 » |  | notoriété |
| `/blog/plafond-depense-api-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « plafond dépense api openai » |  | notoriété |
| `/blog/poc-ou-mvp-differences-pme` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « poc mvp » |  | notoriété |
| `/blog/questionnaire-securite-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questionnaire de sécurité fournisseur ia » |  | notoriété |
| `/blog/questionnaire-securite-portail-achat` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questionnaire sécurité portail fournisseur » |  | notoriété |
| `/blog/questions-editeur-logiciel-fonction-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questions fournisseur ia saas » |  | notoriété |
| `/blog/refonte-site-seo-sans-perdre-trafic` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « refonte seo » |  | notoriété |
| `/blog/registre-maitrise-ia-article-4` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « registre maîtrise ia article 4 » |  | notoriété |
| `/blog/relance-factures-impayees-automatique-pme` | billet de blog | oui | découverte | LEAD:pack-skills-claude-pme | « relance factures impayées automatique » |  | notoriété |
| `/blog/remplacer-excel-par-une-application` | billet de blog | oui | considération | APPEL15 | « remplacer excel par une application » | exception : Quand, comment, combien : chiffrer un remplacement sur mesure. | conversion |
| `/blog/risques-claude-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « risques claude pme » |  | notoriété |
| `/blog/saisie-automatique-factures-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatisation de la saisie comptable » |  | notoriété |
| `/blog/securiser-openclaw-checklist` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « sécuriser openclaw » |  | notoriété |
| `/blog/seo-geo-etre-cite-par-les-ia-generatives` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « generative engine optimization » |  | notoriété |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « tableau de bord pme » |  | notoriété |
| `/blog/transcription-reunions-ia-salaries` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « transcription réunion ia salariés » |  | notoriété |
| `/blog/trier-emails-entrant-claude-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « trier emails claude n8n » |  | notoriété |
| `/blog/veille-reglementaire-automatisee-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « veille réglementaire automatisée » |  | notoriété |
| `/blog/webflow-vs-wordpress-vs-site-code-ia-2026` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:68) | - |
| `/blog/workflow-erreur-n8n-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n error workflow » |  | notoriété |
| `/blog/workflow-ia-exemples-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/automatisations (src/data/depublished.ts:97) | - |
| `/blog/cepd-interet-legitime-ia-lignes-directrices` | actualité | oui | découverte | LEAD:charte-ia-entreprise | « intérêt légitime ia rgpd » |  | notoriété |
| `/blog/chatgpt-skydive-mac-entreprise` | actualité | oui | découverte | LEAD:grille-cadrage-agent-ia | « chatgpt skydive » |  | notoriété |
| `/blog/claude-artefacts-applications-bureau` | actualité | oui | découverte | OFFRE_D30 | « claude artefact application mac windows » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-design-standalone-fermeture-14-decembre-2026` | actualité | oui | découverte | OFFRE_D30 | « claude design fermeture » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-duet-lancement-21-octobre-2026` | actualité | oui | découverte | OFFRE_D30 | « anthropic duet » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-enterprise-auto-routeur-modeles` | actualité | oui | découverte | OFFRE_D30 | « claude enterprise auto » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-fable-5-2-mythos-5-2` | actualité | oui | découverte | OFFRE_D30 | « claude mythos » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-managed-agents-amazon-bedrock` | actualité | oui | découverte | OFFRE_D30 | « claude managed agents bedrock » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-meetings-pme` | actualité | oui | découverte | OFFRE_D30 | « claude meetings » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-opus-5-6-sonnet-5-6` | actualité | oui | découverte | OFFRE_D30 | « claude opus 5.6 » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-projets-coordinateur-team` | actualité | oui | découverte | OFFRE_D30 | « nouveaux projets claude team » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-sheets-whiteboards-data` | actualité | oui | découverte | OFFRE_D30 | « claude sheets » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/claude-ship-pme` | actualité | oui | découverte | OFFRE_D30 | « claude ship » | offre D30 : actualité de catégorie `claude` | conversion |
| `/blog/fiche-entreprise-chatgpt-business-hub` | actualité | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « fiche entreprise chatgpt » |  | notoriété |
| `/blog/gemini-agent-minis-workspace-pme` | actualité | oui | découverte | LEAD:grille-cadrage-agent-ia | « gemini agent minis workspace » |  | notoriété |
| `/blog/gemini-helium-pme` | actualité | oui | découverte | LEAD:grille-taches-a-automatiser | « gemini helium » |  | notoriété |
| `/blog/gpt-6-2-astra-sol-pme` | actualité | oui | découverte | LEAD:diagnostic-maturite-ia | « gpt-6.2 » |  | notoriété |
| `/blog/gpt-6-3-astra-pme` | actualité | oui | découverte | LEAD:diagnostic-maturite-ia | « gpt-6.3 astra » |  | notoriété |
| `/blog/hermes-agent-v0-22-modeles-locaux-connecteurs` | actualité | oui | découverte | LEAD:calculateur-roi-ia | « hermes agent v0.22 » |  | notoriété |
| `/blog/mistral-5-nano-flash-pme` | actualité | oui | découverte | LEAD:charte-ia-entreprise | « mistral 5 » |  | notoriété |
| `/blog/n8n-3-stable-migration` | actualité | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n 3 » |  | notoriété |
| `/blog/n8n-self-healing-workflows` | actualité | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n self-healing » |  | notoriété |
| `/blog/plugin-make-claude` | actualité | oui | découverte | LEAD:grille-taches-a-automatiser | « plugin make claude » |  | notoriété |
| `/lp/hub` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/implementation-ia` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/logiciel-metier` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/site-web-intelligent` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/systeme-acquisition` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/systeme-ia-marketing` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/visibilite-google-ia` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/tarifs` | tarifs | oui | décision | CONTACT | « tarif agence ia » |  | conversion |
| `/tarifs/marketing-digital` | tarifs | oui | décision | CONTACT | « tarif agence de communication digitale » |  | conversion |
| `/contact` | contact | oui | décision | CONTACT | - |  | conversion |
| `/audit-ia-pme` | page audit | oui | considération | AUDIT | « audit ia » |  | conversion |
| `/audit-site-web-intelligent` | page audit | non servie | hors funnel | AUCUN | - | non servie : 301 vers /audit-ia-pme (src/data/depublished.ts:50) | - |
| `/conformite-ia` | page audit | oui | considération | AUDIT | « conformité ia » |  | conversion |
| `/formations/agents-ia` | formation | oui | décision | CONTACT | « formation agent ia » |  | conversion |
| `/formations/automatisation` | formation | oui | décision | CONTACT | « formation automatisation » |  | conversion |
| `/formations/chatgpt` | formation | oui | décision | CONTACT | « formation chatgpt » |  | conversion |
| `/formations/claude` | formation | oui | décision | CONTACT | « formation claude » |  | conversion |
| `/formations/claude-code` | formation | oui | décision | CONTACT | « formation claude code » |  | conversion |
| `/formations/ia-entreprise` | formation | oui | décision | CONTACT | « formation ia dirigeant » |  | conversion |
| `/formations/ia-hotellerie-restauration` | formation | oui | décision | CONTACT | « formation ia hôtellerie restauration » |  | conversion |
| `/formations/make` | formation | oui | décision | CONTACT | « formation make » |  | conversion |
| `/formations/n8n` | formation | oui | décision | CONTACT | « formation n8n » |  | conversion |
| `/agence` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |  | conversion |
| `/agence/methode` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |  | conversion |
| `/manifesto` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | - |  | conversion |
| `/technologies` | agence / institutionnelle | oui | après-vente/confiance | AUDIT | « stack ia pour pme » |  | conversion |
| `/equipe/simon-beros` | auteur (équipe) | oui | après-vente/confiance | APPEL15 | « simon beros » |  | conversion |
| `/cgv` | légale / transparence | oui | hors funnel | AUCUN | - |  | - |
| `/mentions-legales` | légale / transparence | oui | hors funnel | AUCUN | - |  | - |
| `/politique-confidentialite` | légale / transparence | oui | hors funnel | AUCUN | - |  | - |
| `/sources-methodologie` | légale / transparence | oui | hors funnel | AUCUN | - |  | - |
| `/actualites` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | « claude actualité » |  | notoriété |
| `/blog` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/cas-clients` | hub / index | oui | considération | AUDIT | « réalisations ia » | exception : Liste des preuves. | conversion |
| `/cas-usages` | hub / index | oui | considération | AUDIT | « cas d'usage ia en pme » | exception : Solutions par problème métier. | conversion |
| `/formations` | hub / index | oui | décision | CONTACT | « formation ia » | exception : Hub des formations : acheter une formation sur devis (Q28). | conversion |
| `/implantations` | hub / index | oui | considération | AUDIT | - | exception : Choisir une agence locale. | conversion |
| `/ressources` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/ressources/comparatifs` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/ressources/guides` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/ressources/outils` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/services` | hub / index | oui | considération | AUDIT | « prestataire ia » | exception : Catalogue des services : comparer les offres. | conversion |
| `/bienvenue/contact` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  | conversion |
| `/bienvenue/livre-blanc` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  | conversion |
| `/bienvenue/newsletter` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  | conversion |
| `/plan-du-site` | utilitaire (plan du site) | hors sitemap | hors funnel | AUCUN | - |  | - |
| `/ressources/exemples-landing-pages` | autre (page bespoke) | oui | découverte | LEAD:grille-audit-site-internet | « exemples landing pages » |  | notoriété |
| `/ressources/templates-n8n` | autre (page bespoke) | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n templates » |  | notoriété |
| `/_audit-site-web-intelligent` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/_expertise-claude` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/demonstrations/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/equipe/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/ressources/diagnostics/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/secteurs/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |

</details>

### 1.4 Pages à créer (1)

Une page qui n'est pas servie n'a pas sa place en 1.3 (une ligne par route du registre, contrôle P1) ni en 2.2 (cible servie et indexable, contrôle Q2) : la ligne et la requête y entrent au lot qui crée la page (registre 30-, 1.3, 2.2, `docs/seo/keywords.json`). Ce tableau porte, d'ici là, ce que 1.3 et 2.2 porteraient, pour que le lot le lise.

| Route | Type | Étape | CTA principal | Requête | Title proposé | H1 proposé | Méta proposée | Lot | Volume |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/modeles-ia` | billet de blog (modèle essay, texte suivi, une section par modalité) | découverte | `LEAD:diagnostic-maturite-ia` | `modèles ia` | Modèles d'IA en entreprise : texte, image, vidéo, voix | Les modèles d'IA en entreprise, par modalité | Les modèles d'IA en entreprise, par modalité : texte, image, vidéo et voix. Ce que chacun sert à faire et ce qu'il faut vérifier avant de l'employer. | L15 | à relever (Semrush, `29-goal-excellence-pages.md` §14) ; Semrush n'étant pas fourni (Q38), à défaut les impressions GSC de la requête, dites comme telles |

Source : la décision de Simon des 12 et 13/12/2026 (`29-goal-excellence-pages.md` §14) : « il peut y avoir une page dédié oui », page `/modeles-ia` (Article, texte suivi, une section par modalité), prototype `modeles-ia-v2` du canevas Ressources, VF en cours en `modeles-ia-v3` (`35-modeles-prototypes.md` §7). Title, H1 et méta sont des propositions de ce document : le lot les relit contre la requête que ses relevés confirment.

## 2. Requêtes

### 2.1 Règles

1. Une requête vise une page et une seule ; une page indexable porte au moins une requête, ou « aucune » avec sa raison (section 2.4).
2. La cible est une page servie et indexable (registre : « oui » ou « inconnu »), jamais la source d'une redirection.
3. Les recommandations Ahrefs et Semrush priment sur l'intuition du juge pour le choix de la cible (« Elle prime sur l'intuition du juge », `29-goal-excellence-pages.md:73`) ; quand une tâche R2 livrée plus tard a créé une page dédiée, la page dédiée l'emporte et la recommandation devient une section qui la lie (« agent ia gratuit »).
4. Les pages protégées gardent leur requête par défaut, choix des données (section 0, section 2.6) ; un lot nommé peut la changer avec sa mesure.
5. `keywords.json` est réaligné sur cette table dans une PR dédiée (lot L1, décision du 6/12, `21-goal-seo-geo-registre.md:88`), avec la carte `docs/seo/carte-thematique-waimia.csv`, périmée par endroits (pilier `automatisations` pour « agence automatisation ia », secteurs notés noindex).

### 2.2 Table requête → page cible (607 lignes)

Actions : « garder » (cible inchangée), « garder (arbitré) » (cible inchangée malgré un signal contraire, raison donnée), « recibler » (ancienne cible de `keywords.json` nommée), « ajouter » (requête absente de `keywords.json`, ou présente sans cible). Volume : `keywords.json` ou `31-` ; « n.m. » = non mesuré.

Recouvrement de title ou de H1 sans impression : quand le title ou le H1 servi d'une page contient une requête que cette table donne à une autre page, et que GSC W50 ne montre aucune impression de la première sur cette requête, ce n'est pas une cannibalisation (2.7 la mesure par les impressions, critère 22). La cible de cette table porte la requête ; l'autre page garde son title et son H1 quand ils portent sa propre requête principale (1.3) ou le nom de l'offre qu'elle vend ; une page de contenu y ajoute un lien vers la cible, ancre = la requête, au lot qui l'écrit, et une page de conversion n'en ajoute pas (elle lie ses preuves, 4.2). K, et le script (7) de L0 qui le reprend, ne suivent que la requête principale de chaque page (1.3) : aucune des quatre requêtes ci-dessous n'est la requête principale de sa cible (`/formations` : « formation ia » ; le hub : « claude prix » ; `/services/applications-internes` : « application métier sur mesure » ; `/cas-usages/rh` : « chatbot rh »), donc une impression de l'autre page sur l'une d'elles n'entre pas en 2.7 ; aucun instrument ne la suit, le juge la relève à la main sur l'export de la semaine (requête de 2.2 contre `byPageQuery`). Cas relevés le 11/12 sur le HTML servi : « formation ia générative » est portée par `/formations` (lot P1), le billet `/blog/formation-ia-generative-pme` l'a dans sa requête principale « formation ia générative pme » (lot P4) ; « claude team » est portée par le hub `/ressources/guides/claude-fonctionnalites-pme` (2.3), `/blog/claude-chatgpt-mistral-offres-equipe` l'a dans « claude team vs chatgpt business » (lot P4) et `/services/licences-claude-team-enterprise` dans le nom de son offre, sans lien ajouté (page de conversion) ; « logiciel métier sur mesure » est portée par `/services/applications-internes`, `/blog/combien-coute-logiciel-metier-sur-mesure` l'a dans « combien coûte un logiciel métier sur mesure » (lot P4) ; « ia rh » est portée par `/cas-usages/rh`, `/blog/formation-ia-rh-pme` l'a dans « formation ia rh » (lot P4).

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
| `ia expert comptable` | 210 | `/cas-usages/finance-comptabilite` | garder (arbitré) | - | title servi du cas d'usage (« IA expert-comptable et automatisation de la comptabilité », `src/content/cas-usages/finance-comptabilite.json:3`) ; GSC W50 ne départage pas : aucune impression des deux pages sur les requêtes comptables ; l'audit du pack du 6/12 (rapport-complet.md, 18.4, fiche « Expert-comptable ») laisse cette requête au cas d'usage |
| `automatisation rh` | 210 | `/cas-usages/rh` | garder | - | - |
| `chatbot rh` | 320 | `/cas-usages/rh` | garder | - | - |
| `automatisation comptabilité` | 170 | `/secteurs/comptabilite` | recibler | `/cas-usages/finance-comptabilite` | même intention que « automatisation comptable » : une seule page ; le title du cas d'usage la recouvre sans impression (règle de recouvrement ci-dessus) |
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
| `n8n vs make vs zapier` | n.m. | `/ressources/comparatifs/n8n-vs-make` | garder | - | - |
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
| `ia recrutement bordeaux` | 140 | `/secteurs/rh-recrutement` | ajouter | - | requête sans cible (registre 5.2) : page du métier ; la page doit dire, en une phrase vraie, que Waimia est basée à Bordeaux (« Bordeaux, à uniformiser sur tout le site », `docs/seo/journal.md:3557`) ; à écrire au lot P2 (mots absents de la page) |
| `audit geo ia` | 90 | `/services/referencement-ia` | garder | - | cible de `keywords.json` ; la page porte la section « audit GEO » (P05 M5, faite) ; collision admise avec « audit geo » (2.5) |
| `agence geo` | 2 900 | `/services/referencement-ia` | garder | - | - |
| `geo seo` | 1 900 | `/ressources/comparatifs/geo-vs-seo` | garder | - | - |
| `generative engine optimization` | 1 300 | `/blog/seo-geo-etre-cite-par-les-ia-generatives` | garder | - | - |
| `formation ia` | 9 900 | `/formations` | garder | - | - |
| `formation intelligence artificielle` | 3 600 | `/formations` | garder | - | à écrire au lot P1 (mots absents de la page), seul lot de `/formations` |
| `formation ia cpf` | 1 600 | `/blog/formation-ia-cpf-qualiopi` | garder | - | - |
| `formation ia générative` | 880 | `/formations` | garder | - | à écrire au lot P1 (mots absents de la page), seul lot de `/formations` |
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
| `ai act` | 3 600 | `/blog/ai-act-pme-utilisatrice-ia` | recibler | `/ressources/guides/ai-act-pme-calendrier` | cible redirigée en 301 (`src/data/depublished.ts:101`) ; guide du silo conformité (`src/data/taxonomies.ts:105`) |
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
| `gpt-6.3 astra` | n.m. | `/blog/gpt-6-3-astra-pme` | garder | - | - |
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
| `claude code gitlab` | n.m. | `/blog/claude-code-gitlab-ci` | garder | - | - |
| `chatgpt navigateur cloud` | n.m. | `/ressources/guides/chatgpt-navigateur-cloud-entreprise` | garder | - | - |
| `ia entreprise de nettoyage` | n.m. | `/blog/ia-entreprise-de-proprete` | garder | - | - |
| `claude enterprise auto` | n.m. | `/blog/claude-enterprise-auto-routeur-modeles` | garder | - | - |
| `chatgpt skydive` | n.m. | `/blog/chatgpt-skydive-mac-entreprise` | garder | - | - |
| `google workspace agents ia mcp` | n.m. | `/blog/google-workspace-agents-ia-mcp` | garder | - | - |
| `mistral 5` | n.m. | `/blog/mistral-5-nano-flash-pme` | garder | - | - |
| `gemini helium` | n.m. | `/blog/gemini-helium-pme` | garder | - | - |
| `data act frais de changement fournisseur` | n.m. | `/blog/data-act-changement-fournisseur-ia` | garder | - | - |
| `ia agence immobilière` | n.m. | `/blog/ia-agence-immobiliere` | garder | - | - |
| `claude opus 5.6` | n.m. | `/blog/claude-opus-5-6-sonnet-5-6` | garder | - | - |
| `référencement ia` | 800 | `/services/referencement-ia` | garder | - | - |
| `geo vs seo` | 800 | `/ressources/comparatifs/geo-vs-seo` | garder | - | - |
| `agence meta ads` | 720 | `/services/publicite-en-ligne` | garder | - | - |
| `développement sur-mesure` | 700 | `/services/developpement-sur-mesure` | ajouter | - | requête sans cible (registre 5.2) : page de même intitulé |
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
| `automatisation comptable` | 300 | `/secteurs/comptabilite` | recibler | `/cas-usages/finance-comptabilite` | title servi du secteur (« Automatisation comptable et IA pour cabinets d'expertise comptable », `src/content/secteurs/comptabilite.json:2`) ; GSC W50 ne départage pas : aucune impression des deux pages ; l'audit du pack du 6/12 (rapport-complet.md, 18.4) donne cette requête au secteur ; correction de `keywords.json` au lot L1 |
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
| `agent vocal ia` | n.m. | `/services/agent-vocal-ia` | ajouter | - | sous-grappe « agent vocal » de K.3.1 (`31-recos-ahrefs-semrush.md:133`), requête exacte prise de la route `/services/agent-vocal-ia` ; Q21 |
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
| `profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ?` | n.m. | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | ajouter | - | top 10 GSC de la page protégée (position moyenne 7,6, 13 impressions, `gsc-performance.json` 2026-W50) ; à écrire au lot L4 (mots absents de la page), qui change aussi le title et le H1 de cette page protégée (2.6) : une seule mesure avant, un seul relevé J+28 |
| `claude duet vs dots` | n.m. | `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | ajouter | - | top 10 GSC de la page protégée (position moyenne 8,1, 19 impressions, `gsc-performance.json` 2026-W50) |
| `quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ?` | n.m. | `/ressources/guides/automatisation-factures-fournisseurs-pme` | ajouter | - | top 10 GSC de la page protégée (position moyenne 6,7, 16 impressions, `gsc-performance.json` 2026-W50) ; à écrire au lot P3 (mots absents de la page) |
| `diagnostic claude pme` | n.m. | `/ressources/guides/claude-pme` | ajouter | - | top 10 GSC de la page protégée (position moyenne 9,0, 18 impressions, `gsc-performance.json` 2026-W50) |
| `quels éditeurs proposent des agents ia pour rédiger et valider des communications client réglementées avec supervision humaine ?` | n.m. | `/services/agents-ia` | ajouter | - | top 10 GSC de la page protégée (position moyenne 5,5, 11 impressions, `gsc-performance.json` 2026-W50) ; à écrire au lot P1 (mots absents de la page) |
| `formation ia certifiante` | 700 | `/blog/formation-ia-cpf-qualiopi` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1), qui visait `/formations/ia-entreprise` ; rien ne fonde « certifiante » pour cette page : les formations Waimia passent par Akigora, organisme certifié Qualiopi, et aucune page de formation n'annonce de certification RS ou RNCP (`grep -rliE -e rncp -e 'répertoire spécifique' -e certifiante src/content/formations` ne rend aucun des 10 fichiers, 11/12) ; le billet CPF ne les présente pas comme éligibles (« Nous ne les présentons pas comme telles », `src/content/blog/formation-ia-cpf-qualiopi.json:90`) ; le billet explique la différence et oriente vers une formation certifiante ailleurs quand c'est le besoin |
| `claude code pricing` | 3 500 | `/ressources/guides/claude-code-entreprise` | ajouter | - | « claude code pricing », 31-:122 (section prix faite sur ce guide) ; la cible du pack, `/blog/claude-code-prix`, n'existe pas (« Aucun article claude-code-prix », `23-inventaire-R2.md:72`) |
| `codex vs claude code` | 1 100 | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | ajouter | - | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1), qui visait `claude-code-vs-cursor` ; même requête que « claude code vs codex » après normalisation stricte, déjà portée par le comparatif dédié |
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
| `checklist système commercial automatisé` | n.m. | `/ressources/outils/checklist-systeme-commercial-automatise` | ajouter | - | page sans requête : H1 (PDF livré par la PR #387) |
| `audit visibilité ia` | n.m. | `/ressources/outils/grille-audit-visibilite-ia-geo` | ajouter | - | page sans requête : H1 (PDF livré par la PR #387) |
| `cadrage agent ia` | n.m. | `/ressources/outils/grille-cadrage-agent-ia` | ajouter | - | page sans requête : H1 (PDF livré par la PR #387) |
| `cahier des charges application métier` | n.m. | `/ressources/outils/modele-cahier-des-charges-application-metier` | ajouter | - | page sans requête : H1 (PDF livré par la PR #387) |
| `modèle de tableau de bord` | n.m. | `/ressources/outils/modele-tableau-de-bord-pme` | ajouter | - | page sans requête : H1 (PDF livré par la PR #387) |
| `plan de montée en compétence ia` | n.m. | `/ressources/outils/plan-montee-en-competence-ia-equipe` | ajouter | - | page sans requête : H1 (PDF livré par la PR #387) |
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
| `dust avis` | n.m. | `/blog/dust-avis-prix` | ajouter | - | page sans requête : H1 (billet fusionné avec la PR #339) |
| `make avis` | n.m. | `/blog/make-avis-prix` | ajouter | - | page sans requête : H1 (billet fusionné avec la PR #339) |
| `microsoft 365 copilot prix` | n.m. | `/blog/microsoft-365-copilot-avis-prix` | ajouter | - | page sans requête : H1 (billet fusionné avec la PR #339) |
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

**Cannibalisations GSC et décisions voisines** : les quatre cannibalisations observées du registre 5.1 (puces 1 à 4), puis cinq décisions de rattachement (puces 5 à 9) :

- « application métier sur mesure » : reste sur `/services/applications-internes` ; le billet `application-metier-exemples-pme` (position moyenne 25,5, 491 impressions ; service à 51,1) retire « sur mesure » de son title et de son H1 et lie le service avec cette ancre (lot P4). Mesure GSC avant le lot (W50 : billet 25,5, service 51,1) puis 28 jours après : si la meilleure position du site sur la requête, billet ou service, recule de plus de 3 positions, ou si le service n'a gagné aucune position, title et H1 du billet sont rétablis (revert du lot). Fondement : « sur mesure » porte une intention d'achat, qui vise la page de service ; le billet est hors du top 10 sur cette requête et n'en tire aucun clic (0 sur 28 jours, W50) ; le retour arrière borne le risque, sur le modèle de la règle des pages protégées (section 0).
- « claude pme » : reste sur le guide `claude-pme` (page protégée) ; les autres pages vues la lient avec cette ancre, sans la placer en title ni en H1.
- « risques claude pme » : reste sur `/blog/risques-claude-pme` (page protégée, 7,4 sur cette requête) ; `/blog/mods-claude-code-securite-pme` y est à 9,5 avec 2 impressions : ce couple le rend protégé (requête suivie, section 0) ; il garde title et H1, lie la cible et ne prend pas la requête (exception de 2.6).
- « claude team » : reste sur le hub `/ressources/guides/claude-fonctionnalites-pme` (D24 de R1, hub « Prix de Claude »). GSC la montre sur le billet `/blog/claude-pro-vs-team` (12, 10 impressions) et sur `claude-max-ou-team-petite-equipe` (10,3, 3 impressions), aucune des deux dans le top 10 ; cette dernière n'est plus servie (301 vers le hub, `src/data/depublished.ts:107`). Le billet garde « claude pro vs team » et ses trois variantes du top 10 (page protégée) et lie le hub avec l'ancre « claude team », au lot P4, seul lot qui écrit le billet. Mesure avant et après au lot P3, qui ne touche pas le billet.
- « claude pro » (3 600) : reste sur le hub (D24). GSC : aucune impression sur 28 jours, sur aucune page. Pour « claude pro », `31-:121` note que la requête figure dans le title du billet : ce title vise « claude pro vs team », requête du top 10 de la page, et ne prend pas « claude pro » seule.
- Toulouse (`/implantations/toulouse`) : « agence spécialisée en automatisation make à toulouse » (90, priorité 2 dans `keywords.json`) devient secondaire ; la requête principale est « agence ia toulouse » (210, position moyenne 59,2, 223 impressions, contre 24,4 et 59 impressions pour la requête make, GSC W50), conforme au H1 commun des implantations. La page parle déjà de Make : la requête reste dans le corps. Relance de D29 : « garder toutes les villes actuelles » (`25-reponses-simon-2026-12-07.md:45`) ; les dix implantations restent au sitemap. Toulouse, Marseille et Lille disent déjà l'intervention à distance depuis Bordeaux dans leur JSON (« à distance » 16, 10 et 11 fois : compte exact, sensible à la casse, dans les champs français du JSON) ; une page qui perdrait cette phrase la retrouve au lot P2, sans sortir du sitemap.
- « audit geo ia » (90) reste sur `/services/referencement-ia`, sa cible dans `keywords.json`, qui porte déjà une section « audit GEO ». Recommandation P05 M5, faite (« Section « audit GEO » dans la page référencement IA », `31-recos-ahrefs-semrush.md:193`). « audit geo » (320) reste sur le guide `/ressources/guides/audit-geo-pme`, sa cible dans `keywords.json`. Les deux requêtes ont la même forme après normalisation stricte, mais pas la même intention : collision admise en 2.5 (clé `audit geo`). GSC W50 n'a aucune impression sur l'une ni sur l'autre : aucune donnée ne fonde un reciblage. D25 de R1 (« referencement-ia porte le GEO ») est tenue : toute requête « geo » qui vise un service vise celui-ci.
- Secteurs et décision 5 du 14/10 (« Pages créées les 12 et 13 octobre sans requête suivie », `docs/seo/journal.md:3556`) : la règle visait des pages sans requête ; chaque secteur indexable en a une désormais (2.2), sauf thérapeutes, réécrite au lot P2 sans requête cible (2.4). La règle reste, reportée : un secteur sans impression dans GSC 28 jours après son passage à 10/10 au lot P2 passe en `seo.noindex`.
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

**Fusion** : `/ressources/guides/automatisation-comptable` (H1 « Automatisation comptable : quoi déléguer, dans quel ordre », mis à jour le 6/12) fusionne dans `/secteurs/comptabilite`, cible de « automatisation comptable » (300) et « automatisation comptabilité » (170) en 2.2, reciblées depuis le cas d'usage que vise encore `keywords.json` (correction au lot L1). Les deux pages sont « détectées, non indexées » et sans impression sur 28 jours (registre, lignes de ces routes) : la fusion ne coûte aucun trafic. Le contenu « quoi déléguer, dans quel ordre » devient une section du secteur ; la 301 est ajoutée dans `src/data/depublished.ts` et prouvée dans `.vercel/output/config.json` (lot L5). Le cas d'usage garde « IA expert-comptable » dans son title et son H1 : c'est sa requête principale (2.2).

**Pages protégées sans leur requête principale au title ou au H1** : quatre pages, title et H1 proposés sous la table 2.6, lots L4, P2 et P4 ; chaque lot mesure GSC requête par requête avant le changement et revient en arrière au relevé J+28 si une requête du top 10 recule de plus de 3 positions (règle des pages protégées, section 0).

### 2.4 Pages indexables sans requête (135)

Proposition pour chaque page de la liste du registre 5.2, plus les deux guides publiés le 11/12 (`ia-image-entreprise`, `ia-video-entreprise`, registre section 6), sans requête dans `keywords.json`. Sources : S45 (`docs/seo/table-requetes-par-page.csv`), carte S65 (`docs/seo/carte-thematique-waimia.csv`), motifs M3 « agence ia [ville] » et M4 « agent ia [métier] » (31-, P05), ou, à défaut, le H1 de la page. Les propositions tirées du H1 (37 lignes) sont hors des sources du pack : elles sont adoptées par délégation (« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`), sans volume (Ahrefs et Semrush non fournis, Q38) ; leur maintien se juge sur GSC 28 jours après le lot de la page. Le pack en attente (`docs/state/25-keywords-en-attente.json`) a été relu : ses 12 requêtes ont une page servie et entrent dans la table 2.2 ; deux changent de cible : « claude code pricing » (la page prévue n'existe pas) et « codex vs claude code » (comparatif dédié existant). « aucune » : page sans requête, raison donnée.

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
| `/services/agent-vocal-ia` | `agent vocal ia` | n.m. | ajouter (section 2.2) : sous-grappe « agent vocal » de K.3.1 (`31-recos-ahrefs-semrush.md:133`), requête exacte prise de la route ; Q21 |
| `/services/developpement-sur-mesure` | `développement logiciel sur mesure` | 1 300 | recibler (section 2.2) : page créée pour cette famille (R2 E2, `24-tri-R2.tsv`) ; « logiciel sur mesure » (1 000) et « développement sur-mesure » (700) en secondaires |
| `/services/erp-crm-sur-mesure` | `erp sur mesure` | 350 | R2 E5 ; « crm sur mesure » reste au comparatif (31-, I.2) |
| `/services/ia-marketing` | `agence ia marketing` | 110 | recibler (section 2.2) : pilier IA marketing (Q22) ; GSC la classe sur `/secteurs/agence`, noindex (64,6) |
| `/services/implementation-ia-pme` | `implémentation ia pme` | n.m. | R2 L6, H1 |
| `/services/licences-claude-team-enterprise` | `claude enterprise` | 210 | recibler (section 2.2) : configuration des licences Team et Enterprise (Q20) |
| `/services/systeme-acquisition` | `acquisition client b2b` | n.m. | S45 |
| `/services/systeme-commercial` | `développement commercial b2b` | n.m. | carte S65 ; « système commercial b2b » (S45) écartée : aucune requête « système X » (positionnement V8) |
| `/secteurs/comptabilite` | `automatisation comptable` | 300 | recibler (section 2.2) : title servi de la page ; le cas d'usage garde « ia expert comptable » |
| `/secteurs/conseil` | `agent ia cabinet de conseil` | n.m. | motif M4 (31-, P05 M4) ; « ia cabinet de conseil » reste au billet |
| `/secteurs/esn` | `agent ia esn` | n.m. | motif M4 ; « ia pour esn » reste au billet |
| `/secteurs/formation` | `agent ia organisme de formation` | n.m. | motif M4 ; « ia organisme de formation » reste au billet |
| `/secteurs/immobilier` | `ia immobilier` | 450 | pack du 6/12, `docs/state/25-keywords-en-attente.json` (I1) |
| `/secteurs/juridique` | `avocat ia` | 450 | H1 ; études de cas du marché (Q34) |
| `/secteurs/liberal-independant` | `ia profession libérale` | n.m. | H1 |
| `/secteurs/rh-recrutement` | `ia recrutement` | 350 | pack du 6/12 (`docs/state/25-keywords-en-attente.json`, I1) ; « ia recrutement bordeaux » (140, sans cible au registre 5.2) reste secondaire |
| `/secteurs/services-b2b` | `agent ia services b2b` | n.m. | motif M4 ; H1 |
| `/secteurs/startup-logiciel` | `intégrer l'ia dans son saas` | n.m. | S45 ; « ia éditeur saas » reste au billet |
| `/secteurs/therapeutes` | aucune | - | réécrite au lot P2 comme tous les secteurs et laissée indexable : Q1 (« réécrire TOUS les secteurs », `25-reponses-simon-2026-12-07.md:5`, 7/12) est plus récente que D3 et D12 de R1 (état au 30/11), qui prévoyaient le noindex des secteurs non réécrits ; sans requête cible, car D12 recommande de ne pas faire de la santé un axe SEO, ce que Q1 ne contredit pas ; Google la voit en redirection (registre 5.6) : re-inspection au lot L12 ; la règle de la décision 5 du 14/10 (`docs/seo/journal.md:3556`, section 2.3) s'applique après son 10/10 |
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
| `/ressources/outils/checklist-systeme-commercial-automatise` | `checklist système commercial automatisé` | n.m. | H1 |
| `/ressources/outils/grille-audit-visibilite-ia-geo` | `audit visibilité ia` | n.m. | H1 |
| `/ressources/outils/grille-cadrage-agent-ia` | `cadrage agent ia` | n.m. | H1 |
| `/ressources/outils/modele-cahier-des-charges-application-metier` | `cahier des charges application métier` | n.m. | H1 |
| `/ressources/outils/modele-tableau-de-bord-pme` | `modèle de tableau de bord` | n.m. | H1 |
| `/ressources/outils/plan-montee-en-competence-ia-equipe` | `plan de montée en compétence ia` | n.m. | H1 |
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
| `/blog/dust-avis-prix` | `dust avis` | n.m. | H1 |
| `/blog/dust-vs-agent-sur-mesure` | `dust vs agent sur mesure` | n.m. | H1 |
| `/blog/ia-auto-hebergee-open-webui-pme` | `open webui` | n.m. | S45 |
| `/blog/ia-pme-guide-complet-2026` | `guide intelligence artificielle pme` | n.m. | S45 ; pilier transversal (carte S65) |
| `/blog/ia-pour-powerpoint-entreprise` | `ia pour powerpoint` | n.m. | H1 |
| `/blog/limova-avis-alternative` | `limova avis` | n.m. | H1 |
| `/blog/logiciel-seo-ia-pme` | `logiciel seo ia pour pme` | 30 | S45 |
| `/blog/make-avis-prix` | `make avis` | n.m. | H1 |
| `/blog/meilleure-ia-pour-coder` | `meilleure ia pour coder` | n.m. | H1 |
| `/blog/microsoft-365-copilot-avis-prix` | `microsoft 365 copilot prix` | n.m. | H1 |
| `/blog/remplacer-excel-par-une-application` | `remplacer excel par une application` | n.m. | H1 |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | `tableau de bord pme` | 50 | S45 ; guide du silo données |
| `/blog/claude-design-standalone-fermeture-14-decembre-2026` | `claude design fermeture` | n.m. | S45 |
| `/tarifs` | `tarif agence ia` | 20 | S45 |
| `/tarifs/marketing-digital` | `tarif agence de communication digitale` | n.m. | S45, requête secondaire (`docs/seo/table-requetes-par-page.csv:224`) ; « prix agence automatisation ia » va à `/tarifs` (section 2.3) |
| `/contact` | aucune | - | aucune : page de conversion ; la marque est portée par l'accueil |
| `/formations/agents-ia` | `formation agent ia` | 390 | recibler (section 2.2) : page dédiée existante (31-, K.3.2) |
| `/formations/ia-entreprise` | `formation ia dirigeant` | 100 | « Formation IA pour dirigeants » (`31-recos-ahrefs-semrush.md:63`, P05 de 31-) ; « formation ia certifiante » (I1 du pack) va au billet `/blog/formation-ia-cpf-qualiopi` (2.2) : aucune page de formation n'annonce de certification RS ou RNCP (2.2) |
| `/formations/ia-hotellerie-restauration` | `formation ia hôtellerie restauration` | n.m. | H1 |
| `/agence` | aucune | - | aucune : page de confiance ; « waimia » est portée par l'accueil, title et H1 gardés par choix (page protégée : modifiables avec la mesure de la section 0) |
| `/agence/methode` | aucune | - | aucune : page de confiance ; title et H1 gardés par choix (page protégée : modifiables avec la mesure de la section 0) |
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

Toute autre collision est un défaut à corriger dans un lot.

- clé `cabinet conseil` : L'ordre des mots porte l'intention : « cabinet (de) conseil ia » cherche un prestataire (money page du silo conseil), « ia cabinet de conseil » cherche l'IA pour son cabinet (billet indexé `/blog/ia-cabinet-conseil`, satellite de `/secteurs/conseil`). Mesure W50 : le billet sort sur les requêtes prestataire (« cabinet conseil ia », position moyenne 32, 22 impressions ; « cabinet de conseil ia », 30,9, 17 impressions), sans clic. Décision : le billet reste, sans 301 : il a du trafic d'impressions sur 28 jours, et sa fusion dans `/secteurs/conseil` ne servirait pas ces requêtes, qui visent la money page `/services/consultant-ia-claude` ; il garde « ia cabinet de conseil » et lie la money page de son silo (critère 5). Le relevé J+28 de chaque fusion du lot P2 suit le couple (6.1) ; une fusion ne se rouvre que sur une mesure nouvelle.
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
| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » | « répondre questionnaire sécurité client ia » | 5,6 | requête du top 10 gardée sur la page ; requête principale ajoutée au title et au H1 au lot P4 (ci-dessous) |
| `/blog/risques-claude-pme` | « risques claude pme » | « dangers claude pme » | 3,0 | requête du top 10 gardée sur la page |
| `/cas-clients/sprinkable-airess` | « sprinkable » | « sprinkable » | 9,6 | requête du top 10 gardée sur la page |
| `/cas-usages/standardiser-processus` | « standardiser les opérations » | « standardiser les opérations » | 9,1 | requête du top 10 gardée sur la page ; requête principale ajoutée au title et au H1 au lot P2 (ci-dessous) |
| `/formations` | « formation ia » | « waimia » | 1,6 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/implantations/bordeaux` | « agence ia bordeaux » | « waimia » | 2,5 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/implantations/marseille` | « agence ia marseille » | « automatisation vocale par ia pour les entreprises marseille fr fr » | 8,7 | requête du top 10 gardée sur la page |
| `/implantations/strasbourg` | « agence ia strasbourg » | « agence llm strasbourg » | 3,3 | requête du top 10 gardée sur la page |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | « quelle ia choisir en 2026 » | « profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ? » | 7,6 | requête du top 10 gardée sur la page ; requête principale ajoutée au title, H1 raccourci, au lot L4 (ci-dessous) |
| `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | « claude duet vs chatgpt dots » | « claude duet vs dots » | 8,1 | requête du top 10 gardée sur la page |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | « automatisation factures fournisseurs » | « quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ? » | 6,7 | requête du top 10 gardée sur la page |
| `/ressources/guides/claude-pme` | « déployer claude pme » | « diagnostic claude pme » | 9,0 | requête du top 10 gardée sur la page |
| `/services` | « prestataire ia » | « waimia » | 1,7 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/services/agents-ia` | « agent ia entreprise » | « quels éditeurs proposent des agents ia pour rédiger et valider des communications client réglementées avec supervision humaine ? » | 5,5 | requête du top 10 gardée sur la page |
| `/services/integration-claude` | « claude entreprise » | - | - | 1re sur P04 le 10/12 ; title, H1 et requête gardés |
| `/ressources/guides/claude-in-chrome-entreprise` | « claude extension » | « claude extension » (URL d'origine `/blog/claude-extension-chrome`, en 301 vers cette page, `src/data/depublished.ts:108`) | 7,1 | héritière d'une 301 : les couples du top 10 de l'URL d'origine (22 couples à 10 impressions au moins) passent à cette page ; title et H1 gardés |
| `/services/systemes-operationnels-ia` | « agence automatisation » | « waimia » | 1,8 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/blog/mods-claude-code-securite-pme` | « mods claude code sécurité » | « risques claude pme » | 9,5 | requête suivie, ciblée sur `/blog/risques-claude-pme` : elle y reste ; la page garde title et H1 ; requête principale ajoutée au title et au H1 au lot P4, « risques claude pme » y restant (ci-dessous) |
| `/ressources/comparatifs/claude-vs-chatgpt-pme` | « claude vs chatgpt » | « chatgpt vs claude » | 7,0 | requête du top 10 gardée sur la page ; « claude team vs chatgpt business » (8,0) reste à `/blog/claude-chatgpt-mistral-offres-equipe` |
| `/ressources/guides/claude-cowork` | « claude cowork » | « claude ai cowork » | 7,0 | requête du top 10 gardée sur la page |
| `/services/automatisation-n8n` | « agence n8n » | « n8n prix » | 8,0 | requête suivie, ciblée sur le guide `/ressources/guides/n8n-prix` (prix du logiciel, section 2.3) : elle y reste ; la page garde title et H1 |

Pages protégées dont la requête principale manque au title ou au H1 servis (build de `main` e806be08 ; présence : chaque mot plein de la requête, pluriel admis, « ou » lu « vs » selon la normalisation de la section 0) : quatre. `/blog/claude-pro-vs-team` et `/ressources/comparatifs/claude-vs-chatgpt-pme` écrivent « ou » dans leur H1 et gardent leur requête par cette lecture ; leur H1 reste : sur le billet, « claude pro ou team » est elle-même une requête du top 10 (8,1, 7 impressions), qu'un « vs » retirerait. Chacune reçoit sa requête selon la règle des pages protégées (section 0) : les propositions ci-dessous gardent par choix les requêtes du top 10 déjà présentes au title et au H1, sans rien retirer (la condition est levée depuis le 14/12, `29-goal-excellence-pages.md` §15 ; un lot peut faire autrement avec sa mesure), le lot nommé fait la mesure GSC requête par requête avant le changement et revient en arrière au relevé J+28 si une requête du top 10 recule de plus de 3 positions. Title de 60 caractères au plus, sans suffixe de marque. Aucune des quatre n'est en écart.

| Lot | Page | Title proposé (caractères) | H1 proposé | Requêtes du top 10 gardées |
| --- | --- | --- | --- | --- |
| P2 | `/cas-usages/standardiser-processus` | « Standardiser les opérations : procédés administratifs en PME » (60) | « Standardiser les opérations : écrire les procédés administratifs, puis automatiser » | aucune n'est au title ni au H1 servis |
| L4 | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | « Quelle IA choisir en 2026 ? ChatGPT, Claude, Gemini en PME » (58) | « Quelle IA choisir en 2026 pour une PME ? » (40 caractères au lieu de 80 : 4 lignes à 1440 pour 80 caractères selon la mesure de 33-, donc environ 2 à 1440, à mesurer au lot) ; les quatre noms passent dans le lede | aucune n'est au title ni au H1 servis ; « Perplexity » quitte le title faute de place (63 caractères avec les quatre noms) et reste dans le lede |
| P4 | `/blog/questionnaire-securite-ia` | « Questionnaire de sécurité fournisseur : répondre avec l'IA » (58) | « Questionnaire de sécurité client ou fournisseur : y répondre avec l'IA sans rien inventer » | « questionnaire sécurité ia » au title et au H1 ; « répondre questionnaire sécurité client ia » au H1 |
| P4 | `/blog/mods-claude-code-securite-pme` | « Mods Claude Code : sécurité, risques et politique en PME » (56) | « Mods Claude Code en entreprise : sécurité, risques pour une PME et la politique à poser » | « risques claude pme » au title et au H1 |

Couples du top 10 qui ne vont pas à leur page (tous les autres couples qui protègent une page, requête suivie ou au moins 10 impressions, sont en 2.2 sur leur page, ou sur l'héritière quand l'URL classée est redirigée en 301) :

- exception top 10 `waimia` : requête de marque, cible l'accueil ; une exception vaut pour la requête sur toutes ses pages : elle couvre sept couples du top 10 à au moins 10 impressions, l'accueil et six pages protégées qui gardent title et H1.
- exception top 10 `claude.ai/chrome` : adresse de la page d'Anthropic tapée dans la recherche : requête de navigation vers claude.ai (URL d'origine `/blog/claude-extension-chrome`, position moyenne 9,5, 34 impressions).
- exception top 10 `claude-chrome web store` : navigation vers la fiche du Chrome Web Store (URL d'origine `/blog/claude-extension-chrome`, position moyenne 7,8, 16 impressions).
- exception top 10 `claude extention` : faute de frappe de « claude extension », déjà sur la page ; on ne l'écrit pas (URL d'origine `/blog/claude-extension-chrome`, position moyenne 6,5, 14 impressions).
- exception top 10 `claudeai/chrome` : même adresse sans point : navigation vers claude.ai (URL d'origine `/blog/claude-extension-chrome`, position moyenne 8,1, 14 impressions).
- exception top 10 `claude ia` : guide pilier du silo Claude ; l'accueil (7,3) n'est pas dé-optimisé, mais Claude reste discret à l'accueil (décision du 10/12, `26-reponses-simon-2026-12-10.md:16`).
- exception top 10 `risques claude pme` : requête suivie de `/blog/risques-claude-pme` (position moyenne 7,4, 5 impressions), qui la garde ; `/blog/mods-claude-code-securite-pme` (position moyenne 9,5, 2 impressions) est protégée sans la prendre.
- exception top 10 `claude team vs chatgpt business` : requête suivie, ciblée sur `/blog/claude-chatgpt-mistral-offres-equipe` ; `/ressources/comparatifs/claude-vs-chatgpt-pme` (position moyenne 8, 1 impression) est protégée par « chatgpt vs claude » et ne la prend pas.
- exception top 10 `n8n prix` : requête suivie du guide `/ressources/guides/n8n-prix` (prix du logiciel, section 2.3) ; `/services/automatisation-n8n` (position moyenne 8, 1 impression) est protégée sans la prendre.

Requêtes secondaires qui quittent une page protégée (la page protégée n'est dans le top 10 sur aucune d'elles ) :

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

Couples du top 10 sur une requête suivie et sous le seuil de 10 impressions : chacun protège sa page (« toute page classée dans le top 10 pour une requête suivie », `29-goal-excellence-pages.md:82`) ; la requête reste à sa cible de `keywords.json` :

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
| `/services/applications-internes` | « application métier sur mesure » | `/blog/application-metier-exemples-pme` (491 impressions) | dé-optimisation du billet au lot P4, revert à J+28 selon 2.3 |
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

Règle de repli de la grille, quand la médiane est nulle (« la règle vise les pages en position moyenne », `29-goal-excellence-pages.md:46`), critère 23 de la section 5 : une page servie, hors pages protégées, dont le CTR est sous la médiane de sa tranche de position reçoit un title et une description réécrits ; tant que la médiane d'une tranche est nulle, la règle vise, dans les tranches 1 à 3 et 4 à 10, les pages qui ont au moins 50 impressions sur 28 jours et aucun clic. Mesure (contrôle Z) : pages de `byPage` regroupées par route, position moyenne pondérée par les impressions et arrondie au dixième, médiane des CTR des pages de la tranche. Bornes : la position arrondie se range à l'entier le plus proche, la demie vers le haut ; une page à 3 et 4 dixièmes reste dans la première tranche, une page à 3 et 5 dixièmes passe dans la deuxième, et une page au-delà de 20 et 4 dixièmes sort des trois tranches.

Base W50 : tranche 1 à 3 : 14 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 4 à 10 : 100 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 11 à 20 : 32 pages, médiane 0 %, 0 page sous la médiane hors pages protégées. Avec 73 clics sur 28 jours (total de la période), la médiane est nulle dans les trois tranches : la règle de repli s'applique aux tranches 1 à 3 et 4 à 10. Elle retient cinq pages ; trois sont protégées et gardent title et description (`/agence`, `/services`, `/implantations/strasbourg`, section 2.6). Restent deux pages, chacune rattachée à son lot. Aucune n'a de ligne dans `byPageQuery` : leurs impressions viennent de requêtes anonymisées, la réécriture vise donc leur requête principale de 1.3.

| Page | Impressions W50 (`byPage`) | Clics | Lot | Moyen |
| --- | --- | --- | --- | --- |
| `/blog/connecter-claude-wordpress-shopify-mcp` | 65 | 0 | P4 | title et description réécrits pour le clic sur « claude et wordpress » (requête principale, 1.3), promesse concrète du billet en tête de la description ; relevé GSC à J+28 de la fusion |
| `/ressources/comparatifs/mistral-vs-claude-pme` | 61 | 0 | P3 | title et description réécrits pour le clic sur « mistral vs claude » (requête principale, 1.3), verdict du comparatif dans la description ; relevé GSC à J+28 de la fusion |

## 3. Ordre canonique des sections par type

Règle commune : la requête principale dans le H1 et les 100 premiers mots, une réponse directe en tête, une preuve avant le milieu des pages commerciales, le CTA principal en tête (sauf exception notée) et en clôture. « Améliorer une section existante passe avant en créer une » (`29-goal-excellence-pages.md:75`). Les types de section cités entre backticks existent tous dans `src/sections/` ; un rôle sans type prend le bloc d'une VF (« Maquettes validées au 12/12/2026 », `29-goal-excellence-pages.md:215`), porté par un lot : 3.2, 3.15 et 3.16. Les témoignages restent hors des ordres tant qu'aucune citation exacte n'est fournie (S98, section 7).

**Version finale (VF) de chaque modèle** (demande de Simon du 14/12/2026, `29-goal-excellence-pages.md` §15 ; registre des 46 modèles de l'index des prototypes en `35-modeles-prototypes.md` §7) : la VF fait foi pour la composition visuelle (ordre des blocs, calques, mouvement) ; cet ordre fait foi pour le rôle de chaque section, le CTA de clôture, la requête et le maillage. Aucune VF n'a été relue section par section pour cette révision (les canevas sont hors dépôt et ne se lisent pas depuis l'agent) : l'écart entre un ordre ci-dessous et une VF n'est pas mesuré ici. Le lot de portage le relève à son ouverture, en lisant la page de la VF (lien en `29-` §13) : quand la VF s'écarte de l'ordre, la VF l'emporte, l'écart est noté dans la fiche de recherche du lot puis reporté ici ; quand elle le confirme, l'ordre reste. Un modèle « VF en cours » n'est pas jugé : son lot de portage attend la note 10.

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

Ordre actuel de `src/pages/index.astro:72-99` conservé, un emplacement ajouté (rang 2) ; les organisms des rangs 1 et 9 passent au catalogue, à rôle égal (critère 12, section 5). Page protégée (« claude ia », 7,3) : title et H1 gardés par choix, modifiables avec la mesure de la section 0. Décision du 10/12 : « pas de nouvelle section ni de nouvelle page à l'accueil » pour Claude (`26-reponses-simon-2026-12-10.md:16`) ; la réponse directe du rang 2 parle de Waimia, pas de Claude, vérifié en relecture (A-D9 limite seulement à une ligne de 3.1, marquée « déjà en place », celles qui nomment Claude).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-home` | Section du catalogue (`src/sections/hero-home/`) à la place de l'organism Hero, qui ne porte aucun comportement (critère 12, section 5) ; c'en est la « copie fidèle du hero home » (`src/components/sections/HeroHome.astro:3`). En deux temps, comme l'arbitrage Q1 de `33-refonte-visuelle.md`. Au lot V1, bascule sans changement visible, preuve GF-1 avant et après, identique au pixel : le veto « le hero home reste intouché » (`docs/directives/01-typo-contraste.md:21`) vaut pour cette bascule. Au lot V2, photo et prénom de D31 sous les boutons, par un champ `founder` ajouté à `hero-home` (tâche DS2 de 33-). H1 « agence ia » et title gardés (page protégée) ; CTA `AUDIT` vers `AUDIT_BOOKING_HREF` (aujourd'hui `src/components/ui/organisms/Hero.astro:25`) : le visiteur compare des agences, l'audit est l'action de l'étape. |
| 2 | Réponse | `direct-answer` | À ajouter au lot P1 : ce que fait Waimia, pour qui, en 40 à 60 mots (critère 6) ; le seul ajout de l'ordre. |
| 3 | Preuve | `case-card-grid` | Cas clients avec accord (Q32) avant le milieu : une agence se juge d'abord sur ce qu'elle a livré. |
| 4 | Offre | `offer-rail` | Les offres, dont la carte « Intégration Claude » déjà en place. |
| 5 | Méthode | `sticky-scroll-storytelling` | Comment on travaille, après l'offre et avant les objections. |
| 6 | À la une | `related-links` | Le bloc « À la une » existant (« dix liens internes », `src/data/a-la-une.ts:5`) : 10 liens en 4 groupes (services et formations, cas clients, cas d'usage par métier, ressources), vers les pages commerciales et les ressources phares. |
| 7 | Autorité | `eeat-panel` | Qui intervient : le fondateur, ses repères, ses engagements et ses labels. |
| 8 | Objections | `faq-accordion` | Questions d'achat, l'objection principale en premier (critère 19). |
| 9 | Clôture | `footer-cta-band` | `AUDIT`, même CTA que le hero ; section du catalogue à la place de l'organism BookSession, qui ne porte que des liens (`src/components/ui/organisms/BookSession.astro:18`, critère 12, section 5). La photo de D31 qu'il porte (`<DirectCallNote />`, `src/components/ui/organisms/BookSession.astro:47`) passe par un champ `founder` de `footer-cta-band`, à ajouter avec la tâche DS2 de `33-refonte-visuelle.md` ; tant qu'il manque, BookSession reste en place. |

### 3.2 Service et formation

Recette `service-g1` de `src/data/page-recipes.json`, appliquée par `scripts/check-page-rhythm.mjs` (blocs dans l'ordre, 9 à 11 sections, réponse de 40 à 60 mots, 5 à 7 questions, preuve n° 1 avant le milieu). Elle vaut aujourd'hui pour 6 pages ; le lot L2 l'étend à toutes les pages de service et de formation. L'ordre « preuve avant méthode » est propre aux services : la décision « cas client après la méthode » vise les landings (`26-reponses-simon-2026-12-10.md:14`).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` ou `hero-masthead-card` | H1 = requête principale ; CTA du type (section 1.1), `AUDIT` pour les services et `CONTACT` pour les formations, au-dessus de la ligne de flottaison à 390×844 (critère 11) ; visuel propre (`heroVisualKeys`). |
| 2 | Chiffres | `proof-bar` | Crédibilité en une ligne avant la lecture ; chiffres sourcés seulement. |
| 3 | Réponse | `direct-answer` ou `definition-extract` | Réponse de 40 à 60 mots, reprise par les moteurs génératifs (critère 6). |
| 4 | Offre | `deliverables-grid` | Ce que le client reçoit, avant le prix. |
| 4 bis | Sous-services (pilier) ou catalogue (hub `/formations`) | `related-cards-band` pour le pilier ; hub `/formations` : VF en cours index-formations-v3 du canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), portée au lot V4 | Le pilier distribue vers ses sous-services ; hors des blocs comptés par la recette. |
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
| 1 | Accroche | `hero-split-media` | H1 : titre de la page, requête « audit ia » en tête, 3 lignes au plus au token (règle H, 6.1) ; promesse `AUDIT_PROMISE` mot pour mot dans le lede (`src/data/conversion.ts:22`). Remplace l'organism AuditHero de `/audit-ia-pme` (`src/pages/audit-ia-pme.astro:81`), qui ne porte que des liens : photo et prénom par le champ `founder` (`packages/ds-kernel/src/sections/hero-split-media/schema.ts:41`), les quatre faits (durée, format, prix, public) en `badges`, l'extrait de cartographie (TaskMap) en SVG du moteur B dans `media_src` (critère 12, section 5). |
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

Formulaire : D31 appliquée à la lettre, sans arbitrage contraire. Le formulaire servi (`src/components/ui/organisms/conversion/ContactForm.astro:41`) a trois listes à choix fermés (`subject`, `besoin`, `budget`, `src/components/ui/organisms/conversion/ContactForm.astro:50`, `src/components/ui/organisms/conversion/ContactForm.astro:60`) et rend obligatoires le nom (`name`, `src/components/ui/organisms/conversion/ContactForm.astro:70`), l'e-mail (`email`, `src/components/ui/organisms/conversion/ContactForm.astro:76`) et le téléphone (`phone`, `src/components/ui/organisms/conversion/ContactForm.astro:82`). D31 fixe deux champs : e-mail professionnel obligatoire, entreprise facultative (« formulaire à 2 champs », `docs/state/R1-decisions.md:41`). Au lot L7c, le bloc #message garde ces deux champs et eux seuls : listes, nom, téléphone, fonction et message sont retirés ; aucune adresse personnelle n'est refusée. Les landings suivent la même règle (3.9).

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
| 2 | Réponse | `direct-answer` | Qui intervient, où, comment, en 40 à 60 mots ; siège à Bordeaux (« Bordeaux, à uniformiser sur tout le site », `docs/seo/journal.md:3557`). Pour Toulouse, Marseille et Lille, la réponse dit que l'intervention se fait à distance depuis Bordeaux, en visio ; un déplacement pour un atelier ou une formation est chiffré dans le devis (déjà écrit dans `src/content/implantations/toulouse.json`, possible selon `lille.json` et `marseille.json`) : D29 de R1 et sa relance gardent toutes les villes (2.3) ; une réponse qui perdrait cette mention la retrouve au lot P2, sans sortie du sitemap. |
| 3 | Offre | `deliverables-grid` | Services disponibles sur place ou à distance. |
| 4 | Preuve | `case-card-grid` ou `market-cases` | Cas de la région s'il existe, sinon cas réel le plus proche du besoin. Toulouse, Lyon et Paris : « études du marché local sourcées, sans faux client local » (Q33, `25-reponses-simon-2026-12-07.md:39`), au lot P2. |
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
| 1 | Accroche | `hero-split-media` | H1 = requête principale de la page (1.3), par exemple « ia expert comptable ». |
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

Ordre des 13 emplacements du chap. 16.6, déjà codé dans `LANDING_SLOTS` (`src/lib/templates/landing.ts:62-76`), avec les décisions du 10/12 : cas client après la méthode, aucun délai par palier ni garantie, formulaire sans choix fermés (`26-reponses-simon-2026-12-10.md:14`), emplacement sans preuve omis (`:15`). Les notes de `LANDING_SLOTS` contredisent ces décisions : hero, « catégorie et délai » et « CTA audit » (`src/lib/templates/landing.ts:63`), contraire aussi à l'en-tête sans bouton d'audit ci-dessous ; offres, « Délai, Garantie » ; engagements, « garantie 30 jours » ; formulaire, « choix fermés ». Le type de garantie admis à l'emplacement 12 aussi (`src/lib/templates/landing.ts:74`). Correction au lot L0.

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
| 13 | Formulaire (clôture) | `contact-form` | `CONTACT`. Champs : e-mail professionnel, entreprise. Ce sont les deux champs de D31 de R1 (e-mail professionnel obligatoire, entreprise facultative), appliquée aux landings comme à `/contact` (3.4). Aucun choix fermé : « Pas de formulaire à choix fermés pour l'emplacement 13 » (`26-reponses-simon-2026-12-10.md:14`). |

En-tête des LP : « en-tête réduit au logo » (`33-refonte-visuelle.md:675`, arbitrage Q5 de 33-) ; un seul bouton, vers l'ancre `#formulaire` du formulaire de clôture (emplacement `formulaire`, rang 13, `src/lib/templates/landing.ts:75`), donc le CTA de tête `CONTACT` de 1.1, sans bouton d'audit ; pied réduit aux liens légaux (DS15 de 33-).

### 3.10 Guide

Recette G7 de `page-recipes.json`, avec le lead magnet comme seul formulaire.

Exception : un guide en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 12, à la place du `cta-band` ; le lead magnet du rang 6 reste, en second. Pages concernées : `/ressources/guides/choisir-agence-ia-pme`, `/ressources/guides/cout-projet-ia-pme`, `/ressources/guides/accompagnement-ia-pme`.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-essay` | H1 = requête ; CTA de tête `APPEL15` (S94). |
| 2 | Réponse | `direct-answer` | Définition ou réponse en 40 à 60 mots. |
| 3 | En bref | `editorial-callout` | 3 à 5 points, en attendant la variante liste (3.16). |
| 4 | Corps | `editorial-prose` | Paragraphes courts, faits datés et sourcés. |
| 5 | Comparaison | `editorial-table-block` | Seulement quand le sujet compare (critère 7). |
| 6 | Lead magnet | `lead-capture-band` | CTA intermédiaire, à mi-page : le lecteur est engagé. |
| 7 | Suite | `editorial-prose` | Mise en œuvre. |
| 8 | Service | `used-service-callout` | Money page du silo. |
| 9 | Objections | `faq-accordion` | Questions réelles (GSC, aperçus IA). |
| 10 | Auteur | `author-byline` | Signature, date de mise à jour (critère 8). |
| 11 | Maillage | `related-links` | Guide pilier et pages sœurs du silo. |
| 12 | Clôture | `cta-band` | `LEAD` : le lead magnet de la page (section 0), rappelé en une ligne après la lecture. |

### 3.11 Comparatif

Recette G8, avec un verdict en tête.

Exception : un comparatif en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 11, à la place du `cta-band` ; le lead magnet du rang 7 reste, en second. Pages concernées : `/ressources/comparatifs/formateur-ia-organisme-freelance-agence`, `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche`, `/ressources/comparatifs/lovable-vs-developpement-sur-mesure`.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-editorial-masthead` ou `hero-essay` | CTA de tête `APPEL15`. |
| 2 | Verdict | `direct-answer` | Lequel choisir, et quand, en 40 à 60 mots. |
| 3 | Choix | `decision-list` | Si votre cas est X, prenez Y. |
| 4 | Tableau | `comparison-table` | Critère par critère, sources datées. |
| 5 | Analyse | `editorial-prose` | Nuances. |
| 6 | Données | `data-table` | Prix et limites, datés. |
| 7 | Lead magnet | `lead-capture-band` | CTA intermédiaire, même lead magnet que la clôture. |
| 8 | Service | `used-service-callout` | Money page du silo. |
| 9 | Objections | `faq-accordion` | Questions réelles. |
| 10 | Auteur | `author-byline` | Signature, date. |
| 11 | Clôture | `cta-band` | `LEAD` : le lead magnet de la page (section 0), après le verdict lu. |

### 3.12 Billet de blog et actualité

Modèle `essay` (`src/lib/templates/essay.ts:160` et suivantes). Deux changements au lot L3 : un emplacement de réponse directe, et la clôture qui suit l'étape (lead magnet du silo en découverte, appel de 15 minutes (`APPEL15`) pour les billets en exception de la section 1.2, offre D30 (`OFFRE_D30`) pour les actualités Claude).

Exception : un billet en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 7, à la place du `cta-band` ; le lead magnet de la page (section 0) reste dans le corps, en second. Pages concernées : `/blog/combien-coute-logiciel-metier-sur-mesure`, `/blog/dust-vs-agent-sur-mesure`, `/blog/limova-avis-alternative`, `/blog/applications-internes-build-vs-buy-pme`, `/blog/remplacer-excel-par-une-application`.

Exception : une actualité Claude (catégorie `claude` de son JSON, D30 de R1) clôt par `cta-band` avec `OFFRE_D30` au rang 7, vers `/services/licences-claude-team-enterprise` et son prix publié (1.1) ; le lead magnet de la page (section 0) reste au rang 4, en second. Pages concernées : `/blog/claude-artefacts-applications-bureau`, `/blog/claude-design-standalone-fermeture-14-decembre-2026`, `/blog/claude-duet-lancement-21-octobre-2026`, `/blog/claude-fable-5-2-mythos-5-2`, `/blog/claude-managed-agents-amazon-bedrock`, `/blog/claude-meetings-pme`, `/blog/claude-projets-coordinateur-team`, `/blog/claude-sheets-whiteboards-data`, `/blog/claude-ship-pme`, `/blog/claude-enterprise-auto-routeur-modeles`, `/blog/claude-opus-5-6-sonnet-5-6`.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-essay` | CTA de tête `APPEL15` (`CTA d'appel de 15 minutes`, `src/components/templates/EssayTemplate.astro:117`). |
| 2 | Réponse | `direct-answer` | À ajouter au modèle. |
| 3 | Corps | `editorial-prose` | Avec `editorial-table-block` quand le sujet compare. |
| 4 | Lead magnet | `lead-capture-band` ou `cta-final` | CTA intermédiaire (`resolveEssayLead`, `src/lib/templates/essay.ts:110`) ; en second sur les actualités Claude. |
| 5 | Maillage | `related-links` | Grappe du silo. |
| 6 | Objections | `faq-accordion` | Questions réelles. |
| 7 | Clôture | `cta-band` | `LEAD` du silo ; billets en exception (1.2) : `APPEL15`. Actualités Claude : `OFFRE_D30`, l'offre « déploiement Claude Team » (D30 de R1), en ligne sur `/services/licences-claude-team-enterprise` avec son prix publié (1.1). |

### 3.13 Outil et diagnostic

Outil (recette G5) ; la section de hero dédiée est un usage fantôme du registre (5.4) : à rebrancher au lot L7a.

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-lead-magnet` | Couverture et promesse de la ressource. |
| 2 | Réponse | `direct-answer` | À quoi sert la ressource. |
| 3 | Contenu | `inclusions-list` | Ce que contient le fichier. |
| 4 | Pour qui | `fit-columns` | Pour qui, pas pour qui. |
| 5 | Usage | `editorial-prose` | Comment s'en servir. |
| 6 | Formulaire | `lead-capture-band` | CTA intermédiaire, même lead magnet que la clôture. |
| 7 | Suite | `editorial-callout` | La séquence qui suit, annoncée honnêtement. |
| 8 | Objections | `faq-accordion` | Questions réelles. |
| 9 | Clôture | `cta-band` | `LEAD` : renvoi au formulaire du rang 6. |

Diagnostic (`src/content/diagnostics/maturite-ia.json`, ordre actuel gardé) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Réponse | `direct-answer` | Ce que mesure le diagnostic ; le hero d'appel est ajouté par la page. |
| 2 | Outil | `diagnostic-stages` | Le diagnostic lui-même, CTA intermédiaire. |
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
| 6 | Lead magnet | `lead-capture-band` | CTA intermédiaire, même lead magnet que la clôture. |
| 7 | Maillage | `related-links` | Piliers. |
| 8 | Clôture | `cta-band` | `LEAD` : lead magnet par défaut du hub (section 0). |

Pages bespoke de ressource (`/ressources/templates-n8n`, `/ressources/exemples-landing-pages`) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | H1 = requête. |
| 2 | Réponse | `direct-answer` | 40 à 60 mots. |
| 3 | Ressource | `editorial-prose` et `editorial-table-block` sur `/ressources/templates-n8n` ; `site-showcase` et `editorial-prose` sur `/ressources/exemples-landing-pages` | Modèles ou galerie, inchangés : types rendus aujourd'hui (`src/pages/ressources/templates-n8n.astro:71-87`, `src/data/exemples-landing-pages.ts:424-449`). |
| 4 | Lead magnet | `lead-capture-band` | CTA intermédiaire, même lead magnet que la clôture. |
| 5 | Service | `used-service-callout` | Money page du silo. |
| 6 | Objections | `faq-accordion` | Questions réelles. |
| 7 | Clôture | `cta-band` | `LEAD` du silo de la page. |

### 3.15 Confiance et hors funnel

Agence (`/agence` est protégée : title et H1 gardés par choix, modifiables avec la mesure de la section 0) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-split-media` | Qui, où (siège à Bordeaux, 14/10). |
| 2 | Histoire | VF en cours agence-v4 du canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), portée au lot V11 | Pourquoi l'agence existe. |
| 3 | Équipe | même VF en cours agence-v4, portée au lot V11 | Personnes réelles. |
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

Légale (`/cgv`, `/mentions-legales`, `/politique-confidentialite`, `/sources-methodologie`, modèle `TrustLegalTemplate`) :

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Repérage | `trust-legal-section` (en-tête et sommaire) | Le lecteur cherche une clause précise : titre, date de révision et sommaire cliquable d'abord. |
| 2 | Texte opposable | `trust-legal-section` (sections du JSON de `src/content/legal/`) | Le texte lui-même, sans promesse commerciale : il engage l'entreprise. |
| 3 | Clôture | aucune section | `AUCUN` (hors funnel, 1.1) : le modèle ajoute par défaut un `cta-band` vers l'audit (`showCta`, `src/components/templates/TrustLegalTemplate.astro:110`), déjà retiré sur `/mentions-legales` (`showCta={false}`, `src/pages/mentions-legales.astro:28`) ; servi sur les trois autres (build de `main` e806be08 : un lien `offer=audit-ia-pme` dans `main` de chacune, aucun sur `/mentions-legales`), il en est retiré au lot P5. |

Utilitaire et fichier non routé : aucun ordre (hors grille marketing).

### 3.16 Rôles non couverts (VF et lot de portage)

Chaque besoin est un bloc que la VF du type porte, ou ne porte pas : le lot de la ligne (L9a à L9g, 6.2) est un lot de portage de VF. Il relève le bloc dans la page de la VF (lien en `29-` §13), puis le porte en `src/sections/<type>/` avec `gen:section-aggregate` et `check:section-modules`, deux commandes qui existent encore après les PR #384 et #385 (`package.json:28` et `package.json:48`, `scripts/gen-section-aggregate.mjs`, `scripts/check-section-modules.mjs`) ; tokens figés. Si la VF ne porte pas le bloc, le rôle reste un manque nommé de L13, et la version suivante du canevas, jamais une retouche (« Une version publiée d'un modèle ne se remplace jamais », `29-goal-excellence-pages.md:204`). Source des besoins : champs `manque` de `src/data/page-recipes.json`.

| Rôle | Type de page | Section existante la plus proche | Tâche | VF servant de spécification |
| --- | --- | --- | --- | --- |
| Sommaire cliquable | guide | `hero-summary-rail` | L9a | guide-v6 |
| En bref en 3 à 5 puces | guide, billet | `editorial-callout` | L9b | guide-v6, billet-v11 |
| Sources datées | guide, billet, comparatif | `editorial-prose` | L9c | guide-v6, billet-v11, comparatif-v6 |
| Preuve locale | implantation | `editorial-prose` | L9d | implantation-v5 |
| Réglementation du métier | secteur | `editorial-prose` | L9e | secteur-v5 (VF en cours) |
| Coût interactif | LP, tarifs | `cost-already-paid` | L9f | landing-v5, tarifs-v9 |
| Aperçu du PDF | outil | `hero-lead-magnet` | L9g | outil-v5 |

### 3.17 Sections jamais utilisées que les ordres posent

Le registre compte 88 types jamais utilisés sur 225 (`30-registre-excellence.md:55` ; liste au registre 5.4, « about-story-split », `30-registre-excellence.md:822`). Ce compte est périmé : la PR #385 a retiré 59 types, `ls -d src/sections/*/ | wc -l` rend 167 dossiers au 22/12/2026, commit `7eace139` (166 au 12/12, plus `project-estimator`, section de l'estimateur sur mesure), et 32 des types de la liste 5.4 y restent (intersection de la liste et des dossiers), sans nouveau relevé d'usage. Les ordres du chapitre 3 (hors 3.16) en posent six, comptés sur tous les types cités de 3.1 à 3.15 ; les types qu'aucune page n'emploie sont retirés au fil des portages (« Rendu conservé », `29-goal-excellence-pages.md:206`). `booking-embed` n'y est plus : la page contact garde son organism (section 3.4). `about-story-split`, `team-bio-grid` et `course-catalog-table` n'y sont plus non plus : retirés du site par la PR #385 (lot 2 du retrait de l'outillage de design), ils sont remplacés dans 3.2 et 3.15 par les maquettes index-formations-v3 (hub `/formations`, VF en cours) et agence-v4 (VF en cours) du canevas Marque, portées aux lots V4 et V11, l'outillage de design du site étant retiré (« Outillage retiré », `29-goal-excellence-pages.md:205`).

| Section | Type de page | Rôle |
| --- | --- | --- |
| `fit-columns` | page audit, outil | pour qui, pas pour qui |
| `inclusions-list` | outil | contenu de la ressource |
| `hero-editorial-masthead` | comparatif | accroche |
| `hero-home` | accueil | accroche |
| `welcome-section` | remerciement | confirmation (« § Contact · Confirmation », réponse sous 24 h ouvrées, `src/content/legal/bienvenue-contact.json`) |
| `trust-legal-section` | légale | contenu légal |

## 4. Maillage

### 4.1 Silos, piliers et pages de service

Source : `SILOS` (`src/data/taxonomies.ts`) et `MONEY_PAGE` (`src/lib/internal-mesh.ts:76`). Contrôlé par `check-silos` (12 silos) et `check-tunnels`.

| Silo | Pilier | Money page | Guide du silo | Lead magnet | Source |
| --- | --- | --- | --- | --- | --- |
| automatisation | `/services/automatisations` | `/services/automatisations` | `/ressources/guides/taches-a-automatiser-pme` | `grille-taches-a-automatiser` | `src/data/taxonomies.ts:29` |
| agents | `/services/agents-ia` | `/services/agents-ia` | `/ressources/guides/agent-ia-definition` | `grille-cadrage-agent-ia` | `src/data/taxonomies.ts:37` |
| claude | `/ressources/guides/claude-ia` | `/services/integration-claude` | `/ressources/guides/claude-ia` | `guide-achat-claude-pme` | `src/data/taxonomies.ts:45` |
| web | `/services/site-web-ia` | `/services/site-web-ia` | `/ressources/guides/cahier-des-charges-site-internet` | `grille-audit-site-internet` | `src/data/taxonomies.ts:54` |
| applications | `/services/applications-internes` | `/services/applications-internes` | `/blog/application-metier-exemples-pme` | `modele-cahier-des-charges-application-metier` | `src/data/taxonomies.ts:62` |
| commercial | `/services/systeme-commercial` | `/services/systeme-commercial` | `/ressources/guides/devis-automatise` | `checklist-systeme-commercial-automatise` | `src/data/taxonomies.ts:70` |
| acquisition | `/services/systeme-acquisition` | `/services/systeme-acquisition` | `/ressources/guides/audit-geo-pme` | `grille-audit-visibilite-ia-geo` | `src/data/taxonomies.ts:78` |
| donnees | `/services/donnees-reporting` | `/services/donnees-reporting` | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | `modele-tableau-de-bord-pme` | `src/data/taxonomies.ts:86` |
| conseil | `/services/consultant-ia-claude` | `/services/consultant-ia-claude` | `/ressources/guides/accompagnement-ia-pme` | `diagnostic-maturite-ia` | `src/data/taxonomies.ts:94` |
| conformite | `/conformite-ia` | `/conformite-ia` | `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | `src/data/taxonomies.ts:102` |
| formation | `/formations` | `/formations` | `/ressources/guides/financement-formation-ia-opco` | `plan-montee-en-competence-ia-equipe` | `src/data/taxonomies.ts:110` |
| studio | `/agence` | `/agence` | aucun | `diagnostic-maturite-ia` | `src/data/taxonomies.ts:118` |

### 4.2 Règles de liens par type

Entrants : sources contextuelles (liens dans le texte, hors menu et pied de page), 3 au moins (`MIN_INBOUND`, `src/lib/internal-mesh.ts:43`), 6 pour les pages renforcées (`REINFORCED_INBOUND`, `:50`) ; liste `REINFORCED_PAGES` (`:51`), 13 pages. Sortants : le guide, l'article, le comparatif et le diagnostic lient la money page de leur silo (`LINKS_TO_MONEY_PAGE`, `:80`). Sens du maillage, par rôle (section 0) : « Les pages de notoriété lient vers le pilier et les pages commerciales de leur silo » (`29-goal-excellence-pages.md:174`) ; une page de conversion lie ses preuves (cas clients, études). La garde du code ne couvre que le lien vers la money page ; le lien vers le pilier et les autres pages commerciales du silo n'a pas d'instrument : jugé par le juge.

| Type | Sources entrantes attendues | Liens sortants obligatoires |
| --- | --- | --- |
| service pilier | guides et billets du silo, cas clients, accueil | sous-services, cas client, `/tarifs`, guide du silo |
| sous-service, service autonome, formation | pilier parent, guide du silo, cas client | pilier parent ou guide du silo, cas client, `/tarifs` |
| secteur | cas d'usage de la fonction, billets du métier, services cités | services cités, cas d'usage, `/audit-ia-pme` |
| implantation | `/agence`, `/implantations/bordeaux` (siège), cas client de la région | services, `/contact` |
| cas client | service utilisé, secteur, cas d'usage | service utilisé, `/tarifs` |
| cas d'usage | services du silo, secteurs | money page du silo, cas client |
| guide, comparatif, billet, actualité, diagnostic | pages du même silo, guide pilier | pilier du silo, money page du silo et ses autres pages commerciales citées, guide du silo, lead magnet du silo |
| outil | guides et billets du silo (bande de lead magnet) | money page du silo |
| hub | piliers de silo | contenus listés |
| LP | aucune exigée (noindex, hors garde) | formulaire seulement |
| tarifs, contact, page audit | CTA de tout le site | `/cgv` (tarifs), `/contact` |
| agence, auteur | articles signés, pages de confiance | `/audit-ia-pme` ou appel de 15 minutes |
| légale | tarifs, contact, formulaires | aucun |

### 4.3 Pages sous le seuil (42)

Référence de la garde : `scripts/data/entrants-contextuels-reference.json` (seuil 3). Cible de sortie : 0 page (« Pages sous 3 sources de liens entrants », `29-goal-excellence-pages.md:96`). Chaque page reçoit trois sources nommées, toutes indexables au registre, ce qui la porte à trois sources au moins même si aucune des sources d'aujourd'hui ne restait : pilier et page de service du silo, puis une page sœur du même sujet ; hubs, pages légales et institutionnelles reçoivent des pages qui les citent déjà dans leur texte. Les implantations reçoivent `/agence`, `/agence/methode` et `/implantations/bordeaux` (siège). Chaque lien est contextuel (une phrase qui le justifie), jamais une liste ajoutée en pied de section. Lot L8.

| Page | Sources aujourd'hui | Silo | Sources à ajouter |
| --- | --- | --- | --- |
| `/` | 1 | - | `/agence`, `/audit-ia-pme`, `/cas-clients` |
| `/actualites` | 1 | - | `/blog`, `/ressources/guides/claude-ia`, `/ressources/outils/calendrier-sorties-claude` |
| `/agence` | 0 | - | `/equipe/simon-beros`, `/agence/methode`, `/manifesto` |
| `/blog` | 1 | - | `/ressources`, `/agence`, `/equipe/simon-beros` |
| `/blog/agent-ia-gratuit` | 2 | agents | `/services/agents-ia`, `/ressources/guides/agent-ia-definition`, `/blog/agent-ia-entreprise-exemples` |
| `/blog/analyser-avis-clients-ia-rgpd` | 2 | conformite | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia`, `/ressources/guides/rgpd-agents-ia-checklist` |
| `/blog/automatiser-veille-claude-n8n` | 2 | automatisation | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme`, `/blog/veille-reglementaire-automatisee-pme` |
| `/blog/cepd-interet-legitime-ia-lignes-directrices` | 2 | conformite | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia`, `/ressources/guides/rgpd-agents-ia-checklist` |
| `/blog/claude-artefacts-applications-bureau` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/guides/claude-desktop` |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | 2 | conformite | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia`, `/ressources/guides/claude-rgpd-pme` |
| `/blog/expertise-cse-projet-ia` | 2 | conformite | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia`, `/blog/ia-entretiens-annuels-cse-rgpd` |
| `/blog/ia-pour-powerpoint-entreprise` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/guides/claude-fonctionnalites-pme` |
| `/blog/ia-zendesk-intercom-vs-assistant` | 2 | agents | `/services/agents-ia`, `/ressources/guides/agent-ia-definition`, `/ressources/guides/agent-sav-architecture` |
| `/blog/limova-avis-alternative` | 2 | agents | `/services/agents-ia`, `/ressources/guides/agent-ia-definition`, `/blog/dust-vs-agent-sur-mesure` |
| `/blog/meilleure-ia-pour-coder` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/comparatifs/claude-code-vs-cursor` |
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
| `/services` | 2 | - | `/`, `/tarifs`, `/audit-ia-pme` |
| `/services/landing-page-google-ads` | 2 | acquisition | `/services/systeme-acquisition`, `/services/site-web-ia`, `/blog/audit-site-internet-pme` |
| `/services/maintenance-growth` | 1 | acquisition | `/tarifs`, `/services/site-web-ia`, `/services/systeme-acquisition` |
| `/technologies` | 1 | - | `/services/automatisations`, `/services/agents-ia`, `/services/integration-claude` |
## 5. Grille du juge : instruments et falsifications

Un critère est prouvé quand une mutation connue fait rougir son instrument. Simon ajoute le 11/12 au soir trois critères (« Trois critères s'ajoutent à la grille », `29-goal-excellence-pages.md:113`), numérotés ici 21 à 23, à la suite. Axe Design : les critères 10 à 13 et 21 sont un plancher ; la note de l'axe vient d'un juge de style, agent `designer` distinct du juge (« Deux étages pour l'axe Design », `29-goal-excellence-pages.md:122`), dont la procédure relève de `33-refonte-visuelle.md`. « jouée » : mutation exécutée, sortie ci-dessous ou en annexe B. « non jouée » : mutation écrite, pas encore exécutée ; elle l'est au lot L0 sur un build servi. « relecture » : instrument humain, étalonné au lot L0 sur une page piégée de neuf pièges que le juge doit tous relever : une réponse directe absente (critère 6), une objection absente (19), un fait daté sans source (critère 7), une question de FAQ inventée (9), un texte à contraste insuffisant (13), un chiffre inventé (15), un champ `_en` divergent (16), une page commerciale sans preuve (18), un lien Cal payant (19). Tant que l'étalonnage n'est pas joué, ces critères sont non prouvés.

| N° | Axe | Critère | Instrument | Mutation qui doit le faire rougir | Falsification |
| --- | --- | --- | --- | --- | --- |
| 1 | SEO | Requête cible unique, dans un title de 60 caractères au plus (« Une requête cible par page », `29-goal-excellence-pages.md:24`), le H1 et les 100 premiers mots | sur le site : `scripts/check-requete-page.mjs`, à écrire au lot L0 ; sur ce fichier : relecture de 1.3, 2.2 et 2.6 contre `keywords.json`, le registre et GSC | requête doublée, cible redirigée, collision ; requête retirée du H1 ; title de 61 caractères | `check-requete-page.mjs` : non jouée (n'existe pas encore) ; relecture, non prouvé (étalonnage L0). Écart déclaré : `s90-measure.py` lit la colonne `final` de S45 (`tasks/goal-seo-scratch-0712/s90-measure.py`, hors suivi git, dans le dossier principal du dépôt), pas la table 2.2 ; sur 302 lignes de S45 avec une requête finale, 135 diffèrent de la requête principale de 1.3, dont 2 interdites par A-D15 (« agence no code marseille », « agence airtable bordeaux ») : mesure dans le bloc ci-dessous. Son verdict ne vaut donc pas pour le critère 1 tant que L0 n'a pas livré l'instrument qui lit 2.2 |
| 2 | SEO | Description ≤ 160, canonical, sitemap | `check-head`, `check-seo`, `check-sitemap` | description de 161 caractères | jouée sur une copie du `dist/client` du build de `main` e806be08 (worktree `audit-visuel` ; ce n'est pas un build de la branche), clonée par `cp -c -R` dans un dossier temporaire avec les scripts et leurs imports ; l'original n'est pas touché (empreinte du fichier muté identique avant et après) ; recette, commandes et sorties dans le bloc des instruments ci-dessous : `node scripts/check-head.mjs` rend le code 0 sur 339 pages, puis le code 1 quand la description de `/ressources/guides/ia-image-entreprise` passe à 161 caractères (« 161 caractères (max 160) »), puis 0 une fois la page restaurée |
| 3 | SEO | JSON-LD valide, sans doublon | `check-jsonld`, compte de `"@type"` | second FAQPage | jouée sur une copie du `dist/client` du build de `main` e806be08 (worktree `audit-visuel` ; ce n'est pas un build de la branche), clonée par `cp -c -R` dans un dossier temporaire avec les scripts et leurs imports ; l'original n'est pas touché (empreinte du fichier muté identique avant et après) ; recette, commandes et sorties dans le bloc des instruments ci-dessous : `node scripts/check-jsonld.mjs` rend le code 0 sur 339 pages, puis le code 1 quand le bloc FAQPage de `/ressources/guides/ia-image-entreprise` est doublé (« 2 blocs FAQPage sur la page (1 attendu) »), puis 0 une fois la page restaurée |
| 4 | SEO | « Chaque recommandation Ahrefs et Semrush qui vise la page (pack Drive, `docs/seo/semrush/`) est appliquée, ou écartée avec sa raison sourcée » (`29-goal-excellence-pages.md:27`) | contrôle R (annexe B), registre 31- : chaque recommandation « à faire » (15) a sa ligne en 6.3 au libellé exact, chaque recommandation « à vérifier » (20) a la sienne en 6.4 avec un statut final sourcé, au statut « écartée » ou à des lots qui existent en 6.2, et une ligne « écartée » porte une raison avec une source (Qn présente dans 25-, Dn de R1, `fichier:ligne` ou `NN-:ligne`) ; la justesse de la raison se juge à la main (table des promesses) | recommandation retirée du rattachement ; libellé changé ; raison vidée sur une ligne écartée ; question inexistante en raison ; ligne « bloquée » ; lot inexistant ; recommandation « à vérifier » sans ligne, laissée « à vérifier », écartée sans source ou à un lot inexistant en 6.4 ; lot caché dans 6.2 (commentaire, bloc de code) ; balise HTML dans une cellule ; ligne de 31- ou de 25- cachée, statut de 31- dans une balise ; ligne de 31- que GFM met dans la table sans barre en tête ; nœud refusé dans une cellule lue (html, lien titré, `linkReference`, `image`, `imageReference`) ; définition de lien ou de note dans 6.3, 31- ou 25-, dont une question citée présente seulement dans une note non appelée de 25- ; « à faire » de 31- à espace insécable ou sans chasse ; état ou en-tête de 31- hors des ensembles relevés ; question citée cachée dans 25- par une balise ; analyseur GFM introuvable | jouées (F16, F88, F102, F103, F104, F105, F116 à F120, F125, F127 à F130, F133, F134, F136, F138, F140, F141, F143, F148, F150 à F152, F159, F160, F162 à F166, F172, F174, F183, F184, F186, F187, F189, F190, F192, F193, F205) ; témoins verts (T5, T6, T7, T9, T11, T13, T14) |
| 5 | SEO | 3 sources entrantes, sortants vers pilier et service | `check-entrants-contextuels`, `check-tunnels`, `check-silos` ; table 4.3 | page à 2 sources | jouée sur `juger` (sortie ci-dessous) ; `check-silos` lancé ; `check-tunnels` non jouée |
| 6 | GEO | Réponse directe de 40 à 60 mots | `check-page-rhythm` (`directAnswerWords`) pour les pages de la recette ; relecture ailleurs (piège de l'étalonnage) | réponse ramenée à 5 mots ; réponse directe absente | jouées sur `assessPage` (sortie ci-dessous : « réponse directe de 5 mots » et « bloc « reponse-directe » absent ») |
| 7 | GEO | Faits datés et sourcés, tableau quand on compare | relecture ; variante « sources » à créer (section 3.16, lot L9c) | fait daté sans source | relecture, non prouvé (étalonnage L0) ; instrument outillé après L9c |
| 8 | GEO | Auteur, date, entité | HTML servi, JSON-LD (`check-jsonld`) | auteur retiré | jouée sur la même copie du `dist/client` de `main` e806be08 que les lignes 2 et 3 (recette et sorties dans le bloc des instruments ci-dessous) : `node scripts/check-jsonld.mjs` rend le code 1 quand `author` est retiré de l'Article de `/ressources/guides/ia-image-entreprise` (« propriété « author » manquante »), puis 0 une fois la page restaurée ; la date et l'entité restent en relecture |
| 9 | GEO | FAQ de questions réelles | relevé GSC, aperçus IA, `geo-tracking.csv` | question inventée | relecture, non prouvé (étalonnage L0) |
| 10 | Design | GF-1 à 1440 et 390×844 | captures, styles calculés | élément à `opacity: 0`, débordement | jouée par la refonte visuelle (annexe C : mutation `gf1` et `debord` sur g1-make, exit 1, « débordement horizontal 560 px », `33-refonte-visuelle.md:1258`) |
| 11 | Design | CTA du hero au-dessus de la ligne de flottaison | `getBoundingClientRect` à 390×844 | hero allongé | jouée par la refonte visuelle (annexe C : critère `cta`, exit 1 sur la page de remerciement, « aucun CTA de tête », `33-refonte-visuelle.md:1265` ; critère `banniere`, exit 1 sur la page secteur, CTA sous le bandeau, bas 865 et haut 833, `33-refonte-visuelle.md:1266`) |
| 12 | Design | Sections du catalogue, rythme, illustration propre. Exemptions, réservées aux organisms qui portent un comportement : organism ContactConversion (calendrier de réservation `SITE.cal` de `/contact`), organism ContactForm (formulaire de `/contact`). Tout autre organism des tables du chapitre 3 passe au catalogue : Hero et BookSession de l'accueil (3.1), AuditHero de la page audit (3.3) | `check-page-rhythm`, `check-hero-illustrations`, `check:section-modules` | FAQ retirée | jouée sur `assessPage` (sortie ci-dessous) ; `check-hero-illustrations` jouée le 12/12 avec `--root` sur une copie du dépôt : hero de `blog/claude-pro-vs-team` remplacé par celui de `blog/agent-ia-gratuit`, exit 1 (« 1 dessins partagés »), copie restaurée, exit 0 ; `check:section-modules` non jouée |
| 13 | Design | Contraste AA, cibles tactiles, clavier | skill `design:accessibility-review` | texte à contraste insuffisant | contraste et cibles joués par la refonte visuelle (annexe C : critère `contraste`, exit 1 sur la page secteur, « Formulation de la source », `33-refonte-visuelle.md:1269` ; critère `cibles`, exit 1 sur la page légale, « sans l'espacement de 2.5.8 », `33-refonte-visuelle.md:1272`) ; clavier : relecture, non prouvé (étalonnage L0) |
| 14 | Contenu | Directive 04, typographie | `check-ai-tells`, `check-no-emdash` | tic d'écriture ; tiret cadratin | `scanText` jouée ; `check-no-emdash` lancé, mutation non jouée |
| 15 | Contenu | Aucun fait inventé | relecture contre les sources | chiffre inventé | relecture, non prouvé (étalonnage L0) |
| 16 | Contenu | Champs `_en` cohérents | relecture | `_en` divergent | relecture, non prouvé (étalonnage L0) |
| 17 | Marketing | CTA principal accordé à l'étape | contrôle du CTA sur `dist/`, à écrire au lot L0 ; sur ce fichier : relecture de 1.3 contre 1.1 et 1.2 | CTA `AUDIT` sur une page de découverte ; étape hors des cinq | sur `dist/` : non jouée (n'existe pas encore) ; relecture, non prouvé (étalonnage L0) |
| 18 | Marketing | Preuve sur toute page commerciale | `src/content/cases/`, pages secteurs | page commerciale sans preuve | relecture, non prouvé (étalonnage L0) |
| 19 | Marketing | Objection, prix canoniques, aucun Cal payant | objection : bloc `faq-accordion` présent (`assessPage` sur les pages de la recette) et objection principale en premier (relecture, piège de l'étalonnage) ; prix : `check-pricing` ; Cal : recherche `cal.com` sur le build | objection absente (FAQ retirée) ; prix modifié ; lien payant | objection : jouée sur `assessPage` (« bloc « faq » absent ») ; `check-pricing` lancé, mutation non jouée ; Cal : non jouée |
| 20 | Marketing | Le formulaire ou le lead magnet aboutit | e2e sur le build servi, faux Resend | route d'API cassée | non jouée |
| 21 | Design | « La page atteint la cible de la fiche de son type » dans `33-refonte-visuelle.md` (`29-goal-excellence-pages.md:37`) | captures du build servi à 1440 et 390×844, fiche du type dans 33-, `verifie.mjs` de 33- ; juge de style | photo absente sous le CTA d'une page dont la fiche la demande | jouée par 33-, pas par ce document : « photo de Simon à 8821 px du CTA », exit 1 sur l'accueil (`33-refonte-visuelle.md:1282`) ; le reste de la fiche : relecture sur captures |
| 22 | SEO | « Aucune autre page du site ne reçoit d'impressions GSC sur la requête cible de la page » (`29-goal-excellence-pages.md:45`) | contrôle K (annexe B) : liste de 2.7 recalculée sur la base W50 ; sur le site, après chaque fusion : script (7) de L0 sur l'export de la semaine | page cannibalisée retirée de 2.7 ; page non cannibalisée ajoutée ; autre page ajoutée à une ligne ; compte de l'en-tête ; ligne doublée et contradictoire ; en-tête à deux comptes ; ligne sans barre en tête, indentée, détachée ou sans backticks ; table cachée ou copie visible faussée ; ligne de 1.3 cachée, sans backticks ou balisée ; `</details>` collé au titre suivant ; page du registre cachée ; autre page dans une balise ; route en code à espaces ; nœud `delete` ou lien titré dans une cellule lue ; seconde table sous le titre ; route écrite deux fois en 1.3 ou dans 30- ; note dans 2.7 ; analyseur GFM introuvable | K jouée (F92, F106, F107, F108, F111, F112, F113, F121, F122, F124, F126, F131, F137, F144, F146, F147, F149, F153, F155, F161, F167, F168, F170, F175, F185, F188, F194) ; témoins verts (T1, T2, T8, T10, T12) ; script : non jouée (n'existe pas encore) |
| 23 | SEO | « Title et description écrits pour le clic » (`29-goal-excellence-pages.md:46`) | contrôle Z (annexe B) : tranches, médianes et liste nominative de 2.8 recalculées sur la base W50 (règle de repli tant que la médiane vaut 0) ; sur le site, après chaque fusion : script (7) de L0 ; registre | page désignée retirée de 2.8 ; page non désignée ajoutée ; impressions modifiées ; compte d'une tranche modifié ; lot hors P1 à P5 ; ligne doublée ; seconde phrase de tranche ; ligne sans barre en tête ; table cachée ou copie visible faussée ; ligne de 6.2 cachée ou sans barre en tête ; lot de 2.8 dans une balise ; cellule du registre balisée ; phrases de tranche dans un titre de lien ou une balise ; note de bas de page dans une cellule ; second titre 6.2 ; cellule du registre dans un lien titré ; seconde phrase de tranche à majuscule, à espace insécable ou à « à » décomposé ; phrases de tranche dans une note non appelée ; phrase de tranche hors des trois ; garde-fous hors promesse (chiffres de tranche sans le mot « tranche », chiffre près d'une médiane ou d'un seuil) ; paragraphe chiffré après une phrase de tranche sans point ; seconde phrase de tranche dans un titre, une liste, une citation, un bloc de code ou la cellule Moyen ; définition dans 30- ; analyseur GFM introuvable | Z jouée (F93, F96, F97, F109, F110, F114, F115, F123, F132, F135, F139, F142, F145, F154, F156, F157, F158, F169, F171, F173, F176, F177, F180 à F182, F191, F195 à F204, F206) ; témoins verts (T3, T4) ; script : non jouée (n'existe pas encore) |

Sorties des instruments du dépôt (lecture seule, 11/12/2026), commandes imprimées en entier. Ces sorties sont figées : la commande `has()` lit `s90-measure.py`, hors suivi git, dans le dossier principal du dépôt ; elle ne se rejoue pas sur un clone, et l'annexe B n'en dépend pas. Une seule retouche : dans la sortie de `check-no-emdash`, le tiret cadratin réel qui suit « PASS » est noté « [U+2014] », pour que ce fichier n'en contienne aucun.

<!-- instruments:debut -->
```text
$ node scripts/check-silos.mjs
check-silos · OK · 12 silos = 12 thèmes du maillage · 325 contenus vérifiés.
(code de sortie 0)
$ node scripts/check-pricing.mjs
✓ check-pricing : taux horaire 99 € HT, 2 formats de formation (10 h / 2000 €, 20 h / 4000 €) et prix d'entrée commercial 790 € HT à source unique (src/ , dist/ absent).
(code de sortie 0)
$ node scripts/check-no-emdash.mjs
✅ PASS [U+2014] 0 em-dash (U+2014) dans le contenu user-facing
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

Modèles d'abord, puis pages par valeur (« Modèles canoniques », « Pages une à une, par valeur », `29-goal-excellence-pages.md:76-77`). Une branche et une PR par lot, trois workers au plus, un build à la fois. Chaque lot finit par le juge sur le build servi ; un lot ne commence que si ses entrées existent. Les lots de pages appliquent la table 2.2 page par page ; une page protégée n'est pas gelée : mesure avant, relevé J+28, retour arrière si une requête baisse (section 0). Chaque lot finit par sa consignation : une ligne par élément (10/10, bloqué ou écarté) dans `docs/state/30-registre-excellence.md` et dans le registre R3 du Drive (« consigné dans `docs/state/30-registre-excellence.md` et dans le registre R3 », `29-goal-excellence-pages.md:11`). Les trois PR sont fusionnées le 14/12/2026 (`gh pr view 330 339 344 --json state,mergedAt` : état MERGED, #339 à 11:29:49Z, #344 à 11:31:43Z, #330 à 11:31:50Z). Décision de Simon du 14/12, relayée par l'orchestrateur : l'orchestrateur les a fusionnées après preuve, Simon relit après coup. La colonne « Dépend de » garde leur identifiant : la dépendance est satisfaite sur `main` et vaut pour tout lot qui repart d'une branche plus ancienne (il fusionne `main` d'abord). Ce que chaque PR apporte : #330 (relance J+3), #339 (avis d'outils J6 ; ses 19 fichiers, relevés le 11/12 par `gh pr view 339 --json files` : `scripts/data/entrants-contextuels-reference.json`, `src/lib/internal-mesh.ts`, deux fichiers générés, `src/data/lastmod.generated.json` et `src/lib/site-pages.generated.ts`, le guide `n8n-prix`, les comparatifs `claude-vs-chatgpt-pme` et `n8n-vs-make`, les billets `agent-ia-gratuit`, `claude-microsoft-copilot-pme`, `claude-pro-vs-team`, `creer-agent-ia-claude`, `dust-vs-agent-sur-mesure`, `ia-pour-powerpoint-entreprise`, `limova-avis-alternative`, `make-gestion-erreurs-ia`, `plugin-make-claude`, et trois billets nouveaux : `dust-avis-prix`, `make-avis-prix`, `microsoft-365-copilot-avis-prix` ; P3 en dépend pour `n8n-prix` et les deux comparatifs, P4 pour les douze billets, V3 de 33- par P4 pour `claude-pro-vs-team`), #344 (estimateur, `pricing.ts`, `developpement-sur-mesure.json`, `.github/workflows/ci.yml` au relevé du 12/12 par `gh pr view 344 --json files`, et des fichiers que réécrit `gen:section-aggregate` : `section-*.generated.ts`, `sections.generated.ts`, `section-order.json`). Tout lot qui lance `gen:section-aggregate` dépend donc de la fusion de #344 : L9a à L9g ici, V1 et V2 de `33-refonte-visuelle.md` (report dans 33-). V0 de 33- branche ses scripts dans `.github/workflows/ci.yml`, que #344 modifie aussi : il commence après la fusion de #344 (report dans 33-, ligne V0). Un lot qui touche leurs fichiers commence quand leur PR est fusionnée (colonne « Dépend de »).

Pages publiées après le build de `main` e806be08 (worktree `audit-visuel`) : la routine du 12/12 en a servi deux, `/blog/claude-code-gitlab-ci` et `/blog/gpt-6-3-astra-pme` ; le registre les porte « sans build », le contrôle SM ne les cherche pas dans ce sitemap, et seul le repli sur `src/content` (SMr) les vérifie, jusqu'au prochain build de `main`.

Conception des modèles (« Exploration libre, en artefact », `29-goal-excellence-pages.md:192`) : chaque modèle de page se conçoit et s'itère en artefact jusqu'à sa version finale (VF), jugée 10/10 par le juge de l'index (« Maquettes validées au 12/12/2026 », `29-goal-excellence-pages.md:215`, liste tenue à jour à chaque publication, VF et VF en cours en `35-modeles-prototypes.md` §7). Les lots V de `33-` sont des lots de portage : « portage de la VF <modèle> vN », la VF servant de spécification, une PR par modèle ou par famille, une page témoin ; un modèle « VF en cours » n'a pas son portage tant que sa note n'est pas 10. L'exploration ne change aucun modèle livré avant ce portage (« Les propositions ne changent aucun modèle livré », `29-goal-excellence-pages.md:195`), et le plan de lots ci-dessous reste celui-ci.

Règle des lots de page : « un lot de page est à 10/10 quand son lot L et son lot V sont fusionnés et jugés ensemble ». V0 (instruments) et V1 (règles globales et heroes) de `docs/state/33-refonte-visuelle.md` sont prérequis de L2 à L7e. Chaque lot L de page sort sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; les critères 10 à 13 et 21 se jugent avec son lot V, qui ne dépend d'aucun lot L : aucun cycle (dépendances des lots V lues à la main dans la section 4 de 33-). Chaque fusion d'un lot de pages ouvre un relevé GSC à J+28 contre la base W50 : impressions, clics et position de chaque page touchée, cannibalisation (2.7) et CTR par tranche (2.8) ; une page qui recule sur sa requête cible repart dans la boucle (« Les résultats sont notés aussi », `29-goal-excellence-pages.md:114`). Les lots P dépendent des lots V de leurs modèles. Paires (colonne « Jugé avec » de la section 4 de 33-, en révision ; cette table fait foi pour 32-) :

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
| L14 | V1 |
| L15 | V11 |

**Coordination avec les révisions planifiées de la routine** (`docs/seo/calendrier-editorial.json`, relevé au 22/12/2026, commit `7eace139`) : deux entrées de type révision, au statut `planifié`, touchent des pages qu'un lot P réécrit. `w52-correction-guide-claude-pme` : `/ressources/guides/claude-pme` (page protégée), semaine 2026-W53, croise P3. `w53-revision-application-metier-cannibalisation` : `/services/applications-internes`, semaine 2027-W01, croise P1 (la page de service) et P4 (le billet `/blog/application-metier-exemples-pme`, dont title et H1 perdent « sur mesure », section 2.5). Règle : la routine écrit la première, parce que son entrée est datée et mesurée (champ `mesureAttendue`) ; le lot P attend que l'entrée passe à `publié` (push direct de la routine), relit le JSON sur `origin/main`, puis applique sa part sans défaire la révision. Si le lot démarre avant, il retire ces pages de son périmètre, le consigne au registre R3 et les reprend à la fin de la semaine de l'entrée. Les statuts sont ceux du calendrier ; ce document ne le modifie pas.

Sortie de chaque lot de 6.2, en plus de sa colonne « Preuve de sortie » : CI verte sur la PR, fusion, puis contrôle de waimia.com (marqueur du commit, parcours touché), la production lue dans Chrome par `fetch` avec `cache: 'no-store'` (« Production lue dans Chrome », `29-goal-excellence-pages.md:88`) ; un lot n'est consigné à 10/10 qu'après ce contrôle (« la CI est verte et waimia.com est contrôlé après la fusion », `29-goal-excellence-pages.md:12`).

Règle H de 33- : « aucun lot V ne réécrit un H1 » (`33-refonte-visuelle.md:627`) ; un H1 qui dépasse encore 3 lignes au token après DS3 est réécrit par le lot L ou P de sa page, la requête principale de 1.3 en tête, la promesse dans le lede. Six pages : `/secteurs/comptabilite` (L5), `/audit-ia-pme` (L7c, 3.3), `/services/agent-vocal-ia` et `/services/seo-geo-contenu` (P1), `/lp/implementation-ia` (L7b), `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` (L4). Seule la dernière est protégée (2.6) : elle suit la règle de la section 0 (mesure GSC avant, retour arrière à J+28) ; son title et son H1 sont proposés en 2.6. Les cinq autres ne sont pas dans le top 10 GSC (2.6). Le compte de lignes se mesure au lot, sur le build servi.

**Recette de page** : « applique cette recette entière » (`29-goal-excellence-pages.md:157`) ; chaque lot P1 à P5 l'applique à chacune de ses pages, avec les lots V qui changent la structure des pages ; V3 et V12, qui ne changent que couleurs ou motion, n'en appliquent que l'étape du design, et V0 aucune. Pour les lots V, la forme est celle de 33- : « Règle R, recette du lot » (`33-refonte-visuelle.md:631`). Livrables par page, remis au juge avec le lot :

- le rôle de la page (1.3), qui fixe l'objectif mesuré, le CTA et le sens du maillage ;
- une fiche de recherche des sections : requête et type de recherche (informationnelle, comparative, transactionnelle, locale), pages du top 10 lues avec Exa (URL), sections relevées, sections retenues avec leur raison, section existante améliorée ou tâche DS ;
- le champ lexical et les variantes de traîne : synonymes, entités, questions, courte et moyenne-longue traîne, requêtes secondaires et réécritures Ahrefs et Semrush du pack posées là où elles répondent à une intention ;
- les questions GEO de la page (ChatGPT, Claude, Gemini, Perplexity), ajoutées au panel `docs/seo/geo-tracking.csv`, avec la réponse directe et la FAQ qui y répondent ;
- un plan d'ancres variées (requête exacte, variante, longue traîne, marque ; jamais deux fois la même ancre vers une même cible depuis une même page), dans le sens de 4.2 ;
- le relevé avant : GSC requête par requête et GEO sur le panel, pris avant la fusion, puis repris à J+28 ; une page protégée suit la même mesure, sans gel (section 0).

Densité : pas de seuil chiffré ; la requête et ses variantes sont présentes sans qu'aucune phrase ne sonne fabriquée, ce que jugent `check-ai-tells` (directive 04) et le juge (« sans bourrage », `29-goal-excellence-pages.md:170`). Aucun contrôle de l'annexe B ne vérifie la recette : jugé par le juge, sur les livrables (« trace à l'appui », `29-goal-excellence-pages.md:157`).

Essai D28 de V3, page d'essai `/blog/claude-pro-vs-team` : la fenêtre de 56 jours et l'attente des autres lots sont levées (décision de Simon du 14/12, relayée par l'orchestrateur, `29-goal-excellence-pages.md` §15). Restent les trois gestes de mesure : le relevé avant (captures pleine page, GSC requête par requête, Umami), le relevé à J+28, et le retour arrière si une requête du billet baisse (section 0, même seuil de lecture). Un lot qui touche le billet n'attend plus : le relevé J+28 liste les commits qui l'ont modifié entre l'avant et J+28, parce qu'une mesure d'un essai de couleur peut être confondue avec un changement de texte, limite déclarée de cette mesure. Le billet reste une page protégée (2.6) : l'essai ne change que des couleurs ; les mots de P4 sur ce billet (« claude teams plan ») ne conditionnent plus son ouverture. Aucune page de conversion n'est concernée : L2 et P1 ne dépendent pas de V3.

Revue à J+30 de R2 (tâche I3) : non reprise ici. Elle est inscrite au bilan mensuel de la routine, où elle « se fera au bilan qui suit chaque palier » (`24-tri-R2.tsv:70`) ; les relevés J+28 ci-dessus l'alimentent sans la doubler.

### 6.2 Lots

| Lot | Dépend de | Contenu | Pages | Fichiers | Critères visés | Preuve de sortie |
| --- | --- | --- | --- | --- | --- | --- |
| L0 | - | Instruments et recettes. (1) `scripts/check-requete-page.mjs` : lit la table 2.2 de ce fichier (puis `keywords.json` après L1) et vérifie, page par page sur `dist/client`, title de 60 caractères au plus, requête dans le title, le H1 et les 100 premiers mots (normalisation et pluriels de `has()` de s90) ; falsification sur une copie de `dist/` : H1 privé de la requête, title de 61 caractères. (2) `s90-measure.py` versionné dans `scripts/` (aujourd'hui sous `tasks/`, ignoré par git, `.gitignore:67`), relu sur 2.2 au lieu de la colonne `final` de S45 ; d'ici là, l'écart de la section 5 est déclaré. (3) Contrôle du CTA principal sur `dist/` d'après 1.3. (4) Notes de `LANDING_SLOTS` et G3 conformes aux décisions. (5) `market-cases` au bloc preuve n° 1 de `service-g1`. (6) Falsifications non jouées ; étalonnage du juge sur une page piégée. (7) `scripts/gsc-cannibalisation-ctr.mjs` : relit l'export GSC de la semaine (`byPageQuery`, `byPage`) et rend la liste de 2.7 (cannibalisation) et celle de 2.8 (CTR sous la médiane par tranche ou, tant qu'une médiane vaut 0, pages des tranches 1 à 10 avec au moins 50 impressions et aucun clic, hors pages protégées), pour les relevés à J+28 ; falsification sur une copie de l'export | aucune page publiée | `scripts/`, `src/data/page-recipes.json` (G3), `src/lib/templates/landing.ts` (`LANDING_SLOTS`) | 1, 2, 3, 7, 8, 9, 10, 11, 13, 15, 16, 17, 18, 20 | chaque instrument rougit sur sa mutation ; le juge relève les neuf pièges ; (4) : `rg -n -i -e délai -e garantie -e "choix fermés" -e "CTA audit" -e guarantee-block src/lib/templates/landing.ts` ne rend rien ; (5) : dans `src/data/page-recipes.json`, la recette d'`archetype` `service-g1` porte `market-cases` parmi les `types` de son bloc `preuve-1` (assertion lue par `python3` sur le JSON), et `node scripts/check-page-rhythm.mjs` sort en code 0 |
| L1 | L0 | Requêtes : `keywords.json` et la carte thématique alignés sur la table 2.2, en PR dédiée (6/12) ; secteur comptable (arbitrage du 12/12, 2.2), correction exacte : `"target": "/secteurs/comptabilite"` au lieu de `"/cas-usages/finance-comptabilite"` pour « automatisation comptable » (`docs/seo/keywords.json:3542-3545`) ; même correction pour « automatisation comptabilité » (`docs/seo/keywords.json:730-733`) ; même correction que pour « agent ia comptable » (6.4) ; « ia expert comptable » garde sa cible (`docs/seo/keywords.json:706-709`) | toutes (données) | `docs/seo/keywords.json`, `docs/seo/carte-thematique-waimia.csv` | 1, 4 | annexe B rejouée sur le fichier mis à jour ; `check-requete-page.mjs` lit `keywords.json` |
| L2 | L0, V0, V1, #344 (fusionnée avant de commencer) | Modèle service (G1 étendu à toutes les pages de service et de formation) | témoin `/services/automatisation-make` | `src/data/page-recipes.json`, `src/content/services/`, `src/content/formations/` | 1 à 9, 14 à 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V4 sur le témoin ; `check-page-rhythm` vert sur la liste étendue |
| L3 | L0, V0, V1, L9b, L9c, #339 (fusionnée avant de commencer) | Modèle essay : emplacement de réponse directe, clôture selon l'étape ; actualités Claude : clôture `OFFRE_D30` vers l'offre en ligne `/services/licences-claude-team-enterprise` (D30), sur les onze pages listées en 3.12 | témoin `/blog/agent-ia-gratuit` | `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V5 sur le témoin |
| L4 | L0, V0, V1, L9a, L9b, L9c, #339 (fusionnée avant de commencer) | Modèles guide et comparatif, avec la clôture des exceptions (3.10, 3.11) ; section « agent ia gratuit » du guide de définition, avec lien vers le billet ; title et H1 de `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, page protégée, proposés en 2.6 (règle H, 6.1 ; mesure GSC requête par requête avant le changement, revert au relevé J+28 si une requête du top 10 recule de plus de 3 positions, section 0) ; sur la même page et dans le même lot, la requête du top 10 « profound couvre-t-il suffisamment de plateformes d'ia » (2.2), pour une seule fenêtre de mesure | témoins `/ressources/guides/agent-ia-definition`, `/ressources/comparatifs/n8n-vs-make` | `src/pages/ressources/guides/[...slug].astro`, `src/pages/ressources/comparatifs/[...slug].astro`, JSON des témoins | 1, 5, 6, 7, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V5 sur les témoins |
| L5 | L0, V0, V1, L9e, #339 (fusionnée avant de commencer : `src/lib/internal-mesh.ts`) | Modèle secteur (réponse directe, confiance avant la clôture) ; fusion du guide comptable en 301 ; repointage de ses liens entrants avant le merge : `src/content/secteurs/comptabilite.json` (deux liens, `html_fr` et `html_en`, lignes 146 et 147), `src/lib/internal-mesh.ts` (clé `'/ressources/guides/automatisation-comptable'`), puis `rg -n 'guides/automatisation-comptable' .` sur tout le dépôt hors fichiers générés ; lien du cas d'usage vers le secteur, ancre « automatisation comptable » (2.2) ; H1 de `/secteurs/comptabilite` réécrit en 3 lignes au plus au token, requête principale de 1.3 en tête, promesse dans le lede (règle H, 6.1) | témoin `/secteurs/comptabilite`, `/cas-usages/finance-comptabilite` | `src/lib/templates/sector.ts`, `src/data/depublished.ts`, `src/lib/internal-mesh.ts`, JSON des pages | 1, 5, 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V6 ; 301 dans `.vercel/output/config.json` ; `rg` sans lien vers l'ancienne URL hors `depublished.ts` et fichiers générés |
| L6 | L0, V0, V1 | Modèle cas client (réponse directe, service utilisé) | témoin `/cas-clients/amploi` | `src/lib/templates/case-study.ts` | 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V7 sur le témoin |
| L7a | L0, V0, V1, L9g, #330 (fusionnée avant de commencer) | Outil et diagnostic ; rebrancher la section de hero dédiée ; la relance J+3 vient de la PR #330, pas de ce lot ; son annonce est un critère du lot : D31 la veut « annoncée dans le formulaire puis automatisée » (`R1-decisions.md:41`), donc une phrase visible sous chaque formulaire de ressource dit qu'une relance suit à J+3 : `LeadMagnetLanding` (témoins, apportée par #330) et, par ce lot, `lead-capture-band`, `LeadCapture.astro` et `CtaFormInline.astro`, tous postés vers `/api/lead-magnet`, qui planifie la relance | témoins `/ressources/outils/grille-taches-a-automatiser`, `/ressources/diagnostics/maturite-ia` | pages et JSON des outils ; mention de la relance dans `src/sections/lead-capture-band/Component.astro`, `src/components/ui/organisms/conversion/LeadCapture.astro`, `src/components/sections/CtaFormInline.astro` | 17, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V8 ; e2e du formulaire ; annonce de la relance J+3 lue sous le formulaire, sur le build servi |
| L7b | L0, V0, V1, L9f | Landing pages (ordre 16.6, décisions du 10/12, `26-reponses-simon-2026-12-10.md:14`) ; ancre `#formulaire` posée sur l'emplacement 13, si DS15 de 33- ne l'a pas posée (en-tête réduit, 3.9) ; H1 de `/lp/implementation-ia` réécrit en 3 lignes au plus au token, requête principale de 1.3 en tête, promesse dans le lede (règle H, 6.1) | une LP témoin | `src/content/lp/` | 17, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V9 ; ni délai ni garantie dans le HTML |
| L7c | L0, V0, V1, L9f | Tarifs, contact, page audit ; formulaire de `/contact` ramené aux deux champs de D31, e-mail professionnel et entreprise (section 3.4) ; la validation serveur exige aujourd'hui nom, message et téléphone (`src/pages/api/contact.ts:68-71`) : elle est ramenée aux mêmes deux champs, sinon l'envoi échoue (critère 20) ; onglet « Écrire un message » renommé pour annoncer les deux champs, sans message à écrire (écart 11, `33-refonte-visuelle.md:665`) ; H1 de `/audit-ia-pme` réécrit en titre de la page, 3 lignes au plus au token, requête « audit ia » en tête, `AUDIT_PROMISE` gardée mot pour mot dans le lede (3.3, règle H de 6.1) | `/tarifs`, `/contact`, `/audit-ia-pme` | `src/data/pages/tarifs.json`, `src/components/ui/organisms/conversion/ContactForm.astro`, `src/components/ui/organisms/conversion/ContactConversion.astro` (libellé de l'onglet), `src/pages/api/contact.ts`, `src/pages/audit-ia-pme.astro`, `src/components/ui/organisms/audit/AuditHero.astro` (remplacé par `hero-split-media`, section 3.3), `src/components/ui/organisms/audit/AuditBody.astro`, `src/components/ui/organisms/audit/TaskMap.astro`, `src/data/audit-ia-pme.ts`, `src/content/audits/audit-ia-pme.json` | 6, 17, 19, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V9 ; e2e du formulaire à deux champs : l'envoi ne porte que `email` et `company`, et aboutit |
| L7d | L0, V0, V1, L9d | Implantation (clause D29 en réponse directe), cas d'usage, démonstration | témoins `/implantations/bordeaux`, `/implantations/toulouse`, `/cas-usages/support-sav` | JSON et pages | 1, 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V10 ; « à distance » dans la réponse directe des trois villes de D29 |
| L7e | L0, V0, V1 | Hub, agence, auteur, remerciement, légale ; D32 de R1 sur les pages agence : « § » retiré des deux `aria-label` qui le portent encore dans le build de `main` (`/technologies`, `/agence/methode`, worktree `audit-visuel`), lus par `src/components/sections/SpecBar.astro:19` dans `kicker_fr`, qui vaut « § En bref » (`src/data/technologies-sections.ts:106`), puis « § Repères » (`src/data/methode-sections.ts:41`) ; le critère `italique` de la refonte visuelle ne compte que les « § » visibles (`33-refonte-visuelle.md:1164`) | témoins `/ressources`, `/agence`, `/equipe/simon-beros` | pages bespoke et données, dont `src/data/technologies-sections.ts` et `src/data/methode-sections.ts` | 8, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V11 ; `grep -rl 'aria-label="§' dist/client` ne rend rien |
| L8 | L0, #339 (fusionnée avant de commencer) | Maillage : les 42 pages de la table 4.3 portées à trois sources au moins, avec les sources nommées (implantations : `/agence`, `/agence/methode`, `/implantations/bordeaux`) ; liens contextuels dans le texte des pages sources ; sens de 4.2 : une source de notoriété que le lot modifie lie aussi le pilier de son silo s'il manque ; référence `scripts/data/entrants-contextuels-reference.json` mise à jour | 42 pages de 4.3 et leurs sources | JSON des pages sources, `scripts/data/entrants-contextuels-reference.json` | 5 | `check-entrants-contextuels` : 0 page sous le seuil |
| L9a | L0, #344 (fusionnée avant de commencer : `gen:section-aggregate`) | Portage de la VF `guide-v6` : bloc « Sommaire cliquable » de 3.16, si la VF le porte (sinon manque de L13) : nouveau type (le hero à trois entrées n'est pas une table des matières) (`hero-summary-rail`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, VF de 3.16 | les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; bloc conforme à la VF, lien de la page du canevas cité dans la PR ; preuve sur le build servi d'un témoin qui l'emploie |
| L9b | L0, #344 (fusionnée avant de commencer : `gen:section-aggregate`) | Portage de la VF `guide-v6` et `billet-v11` : bloc « En bref en 3 à 5 puces » de 3.16, si la VF le porte (sinon manque de L13) : variante liste de la section existante (`editorial-callout`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, VF de 3.16 | les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; bloc conforme à la VF, lien de la page du canevas cité dans la PR ; preuve sur le build servi d'un témoin qui l'emploie |
| L9c | L0, #344 (fusionnée avant de commencer : `gen:section-aggregate`) | Portage de la VF `guide-v6`, `billet-v11` et `comparatif-v6` : bloc « Sources datées » de 3.16, si la VF le porte (sinon manque de L13) : variante « sources » (critère 7) (`editorial-prose`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, VF de 3.16 ; dont dépend l'instrument du critère 7 | les témoins qui l'emploient | `src/sections/` | 12, 7 | `check:section-modules` vert ; bloc conforme à la VF, lien de la page du canevas cité dans la PR ; preuve sur le build servi d'un témoin qui l'emploie |
| L9d | L0, #344 (fusionnée avant de commencer : `gen:section-aggregate`) | Portage de la VF `implantation-v5` : bloc « Preuve locale » de 3.16, si la VF le porte (sinon manque de L13) : nouveau type, rempli seulement avec des preuves réelles (`editorial-prose`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, VF de 3.16 | les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; bloc conforme à la VF, lien de la page du canevas cité dans la PR ; preuve sur le build servi d'un témoin qui l'emploie |
| L9e | L0, #344 (fusionnée avant de commencer : `gen:section-aggregate`) | Portage de la VF `secteur-v5` (VF en cours : la PR attend la note 10) : bloc « Réglementation du métier » de 3.16, si la VF le porte (sinon manque de L13) : variante encadrée (`editorial-prose`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, VF de 3.16 | les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; bloc conforme à la VF, lien de la page du canevas cité dans la PR ; preuve sur le build servi d'un témoin qui l'emploie |
| L9f | L0, #344 (fusionnée avant de commencer : `gen:section-aggregate`) | Portage de la VF `landing-v5` et `tarifs-v9` : bloc « Coût interactif » de 3.16, si la VF le porte (sinon manque de L13) : variante interactive (chap. 16.10) (`cost-already-paid`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, VF de 3.16 | les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; bloc conforme à la VF, lien de la page du canevas cité dans la PR ; preuve sur le build servi d'un témoin qui l'emploie |
| L9g | L0, #344 (fusionnée avant de commencer : `gen:section-aggregate`) | Portage de la VF `outil-v5` : bloc « Aperçu du PDF » de 3.16, si la VF le porte (sinon manque de L13) : champ d'aperçu de pages (`hero-lead-magnet`), `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, VF de 3.16 | les témoins qui l'emploient | `src/sections/` | 12 | `check:section-modules` vert ; bloc conforme à la VF, lien de la page du canevas cité dans la PR ; preuve sur le build servi d'un témoin qui l'emploie |
| L10 | L0, V0 (`check-perf`, CLS et LCP avant et après : « l'instrument est créé au lot V0 de 33- », `29-goal-excellence-pages.md:134`) | Performance (« performance », `29-goal-excellence-pages.md:78`) : Lighthouse mobile et LCP sur le build servi pour un témoin par type, correctifs dans les modèles | témoins des lots L2 à L7e | composants et modèles concernés | 10, 11, 12 | rapport par témoin, mesure avant et après, sans régression GF-1 |
| L11 | L0, V0 (`check-perf` : un correctif de composant ne dégrade ni CLS ni LCP, même instrument que L10) | Balayage de débordement horizontal sur tout le build aux deux tailles (« Débordement horizontal sur tout le build, aux deux tailles », `29-goal-excellence-pages.md:97`) : 1440 et 390×844, chaque page du sitemap servi | toutes | correctifs dans les composants sources | 10 | 0 page en débordement, liste rejouable jointe |
| L12 | L0, L8 | Indexation : les 96 URL du sitemap non indexées à l'inspection du 11/12 (registre 5.6 : 71 détectées non indexées, 25 inconnues de Google ; recomptées au 22/12/2026, commit `7eace139` dans la colonne Google de `30-` section 4 : 71 et 25, les 82 lignes « hors liste » n'ont pas été inspectées) ne sont pas resoumises. Règle de la routine : « pas par une nouvelle soumission » (`docs/seo/ROUTINE.md:78`) ; elles s'enrichissent, se maillent (L8), fusionnent ou redirigent ; la collecte notifie toute URL nouvelle ou dont le `lastmod` change (IndexNow, Indexing API), dont les quatre pages publiées le 11/12 et chaque page que réécrit un lot. Demande manuelle dans Search Console pour les seules pages importantes de `docs/state/26-indexation-a-demander.md` (relevé W49), dans son ordre, quand la page a trois sources entrantes (L8). Pourquoi elle reste : l'Indexing API est réservée par Google aux offres d'emploi et aux diffusions en direct, et ses notifications peuvent être ignorées (« may try to recrawl this URL soon », `docs/seo/ROUTINE.md:71`), alors que le bouton de Search Console reste ouvert pour la page qui le mérite (« reste un geste manuel de Simon », `docs/seo/ROUTINE.md:79`). Re-inspection des quatre secteurs vus en noindex ou en redirection par Google alors que la source dit `noindex` false ; `/secteurs/therapeutes` reste indexable, réécrite au lot P2 (Q1, section 2.4) | 96 URL, dont les pages de `26-indexation-a-demander.md` en demande manuelle | `src/content/secteurs/therapeutes.json`, `docs/state/26-indexation-a-demander.md` | 2 | relevé GSC après demande ; demandes faites par Simon (section 7) |
| L13 | L0 | Ce qui manque au site, hors notoriété (étape 6 du goal, « Ce qui manque au site », `29-goal-excellence-pages.md:78`) : pages, outils, lead magnets (livrés en partie par la PR #387 : une ressource propre avec PDF pour chacun des six silos qui n'en avaient pas, 8.3 ; ce lot ne les recrée pas et garde les décisions de contenu qui restent, les 58 contenus à autre clé et les 67 contenus sans champ de 8.3), accessibilité, relevés du pack et des audits ; chaque manque devient une ligne du registre ; les versions EN sont écartées avec raison (site monolingue, « Site monolingue français », `29-goal-excellence-pages.md:83`) ; la performance relève de L10. Option à évaluer dans ce lot, pas une décision de Simon : des mini-outils générateurs (SKILL.md, configuration MCP, prompt système métier, cahier des charges, schéma SVG), proposés par Simon le 11/12 (« 1 génération par mois gratuite par utilisateur », `25-reponses-simon-2026-12-07.md:49`) : une génération gratuite par mois et par utilisateur, puis des générations supplémentaires achetées, le livrable obtenu sur le site. Hypothèses à vérifier dans le lot : génération sur les crédits API de l'abonnement Claude (à confirmer sur la source officielle d'Anthropic), avec une clé de la console dans un workspace dédié, un plafond de dépense et la clé côté serveur. Garde-fous : (1) ces crédits couvrent le texte et le code, SVG compris ; image, vidéo et son exigent d'autres fournisseurs payants, en phase 2 après mesure du coût, avec le marquage de l'article 50 de l'AI Act, et l'API Images d'OpenAI ne s'utilise jamais sans accord exprès de Simon ; (2) quota par utilisateur identifié par un e-mail vérifié (lien magique), jamais par l'IP seule ; (3) packs de générations par Stripe Checkout, construits contre `sk_test_` seulement, le compte Stripe et le prix final revenant à Simon ; le palier de 19 à 49 € est une proposition de Claude, pas un prix de Simon (« la fourchette de 19 à 49 € est une proposition de Claude, à fixer après mesure du coût réel », `25-reponses-simon-2026-12-07.md:49`), à fixer après la mesure du coût réel en tokens ; (4) livraison par affichage, téléchargement et envoi par e-mail, cet envoi étant la capture du lead (formulaire D31 au deuxième livrable). Toute mise en service (clé, plafond, paiement) attend l'accord de Simon, demandé avec le coût mesuré. Classement comparatif d'agences IA où Waimia figure (D23 de R1, tenue) : déjà tenu par le guide `/ressources/guides/choisir-agence-ia-pme`, grille publique de critères appliquée à des agences françaises et à Waimia (« sans note ni classement », `src/content/guides/choisir-agence-ia-pme.json:249`), S36 le livre (« grille publique », `24-tri-R2.tsv:186`) ; K.3.2 le rattache à D23 (« Page comparative D23 / S36 », `31-recos-ahrefs-semrush.md:142`) ; L13 ne crée pas de page, et « meilleure agence ia » s'écrit sur ce guide au lot P3 (2.2) | toutes | `docs/state/30-registre-excellence.md` | 13, 17 | une ligne du registre par manque, avec sa source ; pour l'option des mini-outils : coût en tokens mesuré sur un prototype local, sans clé de production ni paiement réel |
| L14 | L0, V1, L7e, L8, L15 | Bascule du menu global à 8 liens (décisions des 12 et 13/12, `29-goal-excellence-pages.md` §14) : méga-menu supprimé, menu simple de 8 liens (Agents IA, Automatisation, Claude, Sur mesure, Site internet, Formations, Ressources, Modèles IA) et bouton Audit, une seule liste pour ordinateur et téléphone, 45 liens de gabarit par page contre 249. Le menu est la VF `navigation-globale-v4`, portée par V1 de `33-` (VF en cours : la bascule attend la note 10). Prérequis, posés avant la mise en ligne : (1) bande des secteurs dans le corps de `/ressources` ; (2) 3 liens contextuels vers `/cas-usages/standardiser-processus` ; (3) 7 liens contextuels vers les pages en position 8 à 20 qui perdent leur lien de menu, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/services/mvp-saas`, `/services/integration-openclaw` et `/ressources/outils/calculateur-roi-ia` ; (4) relevé GSC avant la bascule, contrôle à J+28 de ces pages et des pages du menu actuel ; (5) la page `/modeles-ia`, créée et servie par L15 (L14 dépend de L15, jamais l'inverse) : le huitième lien du menu ne mène jamais à une 404. Repli si une requête du top 10 baisse (section 0) : méga-menu allégé à 105 liens, non supprimé | `/ressources`, `/cas-usages/standardiser-processus`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/services/mvp-saas`, `/services/integration-openclaw`, `/ressources/outils/calculateur-roi-ia`, en-tête de toutes les pages | composant d'en-tête global (source nommée par V1), JSON des pages sources des liens contextuels | 5, 10 | liens de gabarit comptés sur le build servi (45 contre 249) ; la bande, les 3 et les 7 liens présents dans le HTML servi ; menu au clavier et à 390×844 (`verifie.mjs --criteres focus`) ; relevé GSC avant et à J+28, retour arrière vers le méga-menu allégé si une requête du top 10 baisse ; lien du menu vers `/modeles-ia` présent dans le HTML servi, page servie (preuve passée de L15 à L14) ; 10/10 complet jugé avec V1 |
| L15 | L0, V0, V1, L3 | Page `/modeles-ia` (décision de Simon du 13/12 : le refus du hub du 10/12 est levé, `29-goal-excellence-pages.md` §14) : modèle essay (L3), texte suivi, une section par modalité (texte, image, vidéo, voix), prototype `modeles-ia-v3` du canevas Ressources (VF en cours : le portage de V11 attend la note 10). Title, H1 et méta de 1.4. La page n'est pas servie : le lot ajoute sa ligne au registre 30-, à 1.3 et à 2.2, sa requête à `docs/seo/keywords.json` ; la page au maillage (`src/lib/internal-mesh.ts`, « ajoute la page au registre », `docs/seo/ROUTINE.md:216`) ; volume de la requête à relever avant rédaction (1.4) | `/modeles-ia` (nouvelle) | JSON de la page, `src/lib/internal-mesh.ts`, `docs/seo/keywords.json` | 1, 5, 6, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; page au sitemap servi, requête dans le title, le H1 et les 100 premiers mots (`check-requete-page.mjs`) ; le lien du menu est posé par L14, qui dépend de ce lot (la preuve « lien depuis le menu » est celle de L14) ; 10/10 complet jugé avec V11 |
| P1 | L0, L1, L2, L7b, L7c, L8, #344 (fusionnée avant de commencer), V4, V9 (jugés avec leurs lots L), L7e et V11 (pour `/services`, modèle hub de 3.14) | Pages qui convertissent : accueil (protégé ; `hero-home` et `footer-cta-band` à la place des organisms Hero et BookSession, section 3.1), piliers et sous-services, services autonomes, catalogue `/services`, formations et leur hub `/formations` (tous deux protégés : toutes leurs requêtes dans ce seul lot, une mesure GSC avant, un relevé J+28), page audit, tarifs, LP, contact ; requêtes marquées « à écrire au lot P1 » en 2.2 ; `/formations/ia-entreprise` prend « formation ia dirigeant » (2.4) et n'écrit pas « certifiante » (Qualiopi qualifie l'organisme, pas la formation) ; H1 de `/services/agent-vocal-ia` et de `/services/seo-geo-contenu` réécrits en 3 lignes au plus au token, requête principale de 1.3 en tête, promesse dans le lede (règle H, 6.1) | table 1.3, étapes considération et décision | JSON des pages | 1 à 20 | juge 10/10 page par page |
| P2 | L0, L1, L5, L6, L7d, L8, V6, V7, V10 (jugés avec leurs lots L) | Secteurs, implantations, cas clients, cas d'usage ; relevé J+28 de la collision « cabinet conseil », billet gardé (2.5) ; requêtes « à écrire au lot P2 » ; title et H1 de `/cas-usages/standardiser-processus` proposés en 2.6 (mesure GSC requête par requête avant le changement, revert au relevé J+28 si une requête du top 10 recule de plus de 3 positions (section 0)) ; études du marché local sourcées pour Toulouse, Lyon et Paris (Q33) ; noindex reporté des secteurs sans impression (décision 5 du 14/10, `docs/seo/journal.md:3556`), au plus tôt 28 jours après leur 10/10 (section 2.3) | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page |
| P3 | L0, L1, L4, L7a, L7e, L8, V5, V8, V11 (jugés avec leurs lots L), #339 (pour `n8n-prix`, `claude-vs-chatgpt-pme` et `n8n-vs-make`) | Guides, comparatifs (sauf `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, écrite par L4), outils, diagnostics, pages bespoke, dont les deux guides publiés le 11/12 (`ia-image-entreprise`, `ia-video-entreprise`, PR #382) ; signature avec photo sur les guides et les comparatifs : le champ `photo` de `author-byline` y est vide (`src/components/sections/AuthorByline.astro:25`, rendu par le module `src/sections/author-byline/`), le lot le remplit (R5 de la refonte visuelle ; D31 de R1, « signature des articles et JSON-LD Person », `26-reponses-simon-2026-12-10.md:17`) ; mesure GSC de « claude team » sur le hub et le billet, avant et après ; requêtes « à écrire au lot P3 » | table 1.3 | JSON des pages | 1 à 20 ; photo de D31 : attribut `src` de `.author-byline__photo` présent sur chaque guide et comparatif du build servi (l'attribut que lit V0 de 33- ; `PHOTO` n'est pas étendu aux contenus) | juge 10/10 page par page ; photo de signature présente sur chaque guide et comparatif servi |
| P4 | L0, L1, L3, L8, V5 (jugés avec leurs lots L), #339 (pour ses douze billets, dont trois nouveaux) | Billets et actualités, dont `questionnaire-securite-portail-achat` et `gemini-agent-minis-workspace-pme`, servis depuis le 11/12 ; dé-optimisation du billet `application-metier-exemples-pme`, avec mesure GSC avant (W50 : 25,5, 491 impressions sur « application métier sur mesure ») et 28 jours après, revert selon la section 2.3 ; requêtes « à écrire au lot P4 », dont « claude teams plan » ; lien de `/blog/claude-pro-vs-team` vers le hub des prix, ancre « claude team » (2.3) : P4 est le seul lot qui écrit ce billet, P3 ne fait qu'y mesurer « claude team » ; title et H1 de `/blog/mods-claude-code-securite-pme` et de `/blog/questionnaire-securite-ia` proposés en 2.6 (mesure GSC requête par requête avant le changement, revert au relevé J+28 si une requête du top 10 recule de plus de 3 positions (section 0)) ; les trois billets avis-prix de #339 (`dust-avis-prix`, `make-avis-prix`, `microsoft-365-copilot-avis-prix`) ont déjà leur ligne de registre, de 1.3 et de 2.2 (14/12) : le lot ne leur doit plus que le 10/10 | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page ; relevé GSC à 28 jours |
| P5 | L0, L1, L7e, L8, V11 (jugés avec leurs lots L) | Hubs (sauf `/services` et `/formations`, au lot P1), pages de confiance, légales (écartées de la grille marketing avec raison ; bandeau `cta-band` retiré, ordre de 3.15) ; requêtes « à écrire au lot P5 » | table 1.3 | pages | 8, 10, 13, 14 | juge sur les critères applicables |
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
| P05 M9 | écartée | Ahrefs | Ahrefs non fourni (Q38) : les attributions chatbot et ChatGPT de 2.2 et 2.3 reposent sur GSC seul |
| P05 J6 | #339, puis P3 | `/ressources/comparatifs/*` | avis d'outils rédigés depuis la doc officielle ; la PR #339 est fusionnée par l'orchestrateur après preuve, Simon la relit ensuite (Q35, `25-reponses-simon-2026-12-07.md:41` ; décision de Simon du 14/12) |
### 6.4 Statut final des 20 recommandations « à vérifier »

Recommandations « à vérifier » (`31-recos-ahrefs-semrush.md:20`) : vingt dans 31-. Chacune reçoit ici son statut final, déjà faite, à faire ou écartée (critère 4 de la grille) : faite avec sa preuve, à faire avec son lot, ou écartée avec sa source. Première colonne : libellé exact de 31- (contrôle R). Chaque ligne qui vise une page ou une requête a été relue le 11/12 sur le HTML servi du build de `main` e806be08 (worktree `audit-visuel`), title, H1 et texte, et sur `keywords.json` ; les lignes d'outil, d'indexation, de moniteur, de rapport Semrush et de FAQ par grappe gardent la mesure de 31-. Règle de comptage, la même pour les vingt lignes : la requête est présente quand ses mots pleins y sont dans leur ordre, mots vides et pluriel admis, sans mot plein intercalé ni « intelligence artificielle » pour « ia » ; c'est le comptage de la revue Ahrefs et Semrush (« expression exacte après normalisation », `31-recos-ahrefs-semrush.md:217`), mots vides en plus. Deux lignes sont faites, K.2.2 et K.2.3 « formation ia entreprise », avec leur preuve servie ; seize restent à faire, chacune avec l'écart encore mesuré sur la page servie ou dans `keywords.json` ; deux sont écartées.

| Recommandation (31-) | Statut | Lot | Action, preuve ou raison |
| --- | --- | --- | --- |
| P05 « formation ia dirigeant » | à faire | P1 | « formation ia dirigeant » devient la requête principale de `/formations/ia-entreprise` (2.4), title et H1 au lot |
| A01 « meilleure agence ia » | à faire | P3 | « meilleure agence ia » à écrire sur `/ressources/guides/choisir-agence-ia-pme` (2.2) |
| A01 « automatisation des processus rh » | à faire | P2 | « automatisation des processus rh » en H2 de `/cas-usages/rh` (2.2) |
| A01 / P05 « agent ia comptable » | à faire | L1 | la page cible `/secteurs/comptabilite` (2.2) l'écrit déjà, en H2 et en FAQ (`src/content/secteurs/comptabilite.json:132`, `:78`) ; reste le reciblage de `keywords.json`, qui la vise encore sur `/cas-usages/finance-comptabilite`, au lot L1 |
| I.1 « agence n8n » | à faire | P1 | forme exacte « agence n8n » au title ou au H1 de `/services/automatisation-n8n` ; page protégée : règle de la section 0 (mesure avant, retour arrière à J+28) |
| I.2 « agence intelligence artificielle » (1 000, KD 52) | à faire | P1 | « agence intelligence artificielle » à écrire sur l'accueil (2.2) ; page protégée : règle de la section 0 |
| I.2 « agence chatbot » (260, KD 8) | à faire | P1 | « agence chatbot » au title ou au H1 de `/services/agent-support-client` (2.2) |
| I.5 / S30 faire indexer claude-gratuit | à faire | L12 | `/ressources/guides/claude-gratuit` est détectée non indexée au registre : règle de la routine, enrichir et mailler, sans resoumission (L12) |
| K.2.2 grappe Make, Zapier, no-code | faite | - | H1 servi « Agence d'automatisation Make pour PME » (`src/content/services/automatisation-make.json:133`, build de `main` e806be08) : « agence automatisation make » avec le seul mot vide « d' » ; comparatif servi `/ressources/comparatifs/n8n-vs-make` (la page `/ressources/comparatifs/n8n-vs-make-vs-zapier`, servie au 11/12, y renvoie en 301 depuis le 21/12, `src/data/depublished.ts:124`) |
| K.2.3 « formation ia entreprise » (1 000) | faite | - | title et H1 servis du hub `/formations` : « Formation IA en entreprise » (`src/content/formations/index.json:4`, `:94`, build de `main` e806be08), avec le seul mot vide « en » ; reste le rang, mesuré dans GSC (« formation ia entreprise » × `/formations` : position moyenne 40,9, 47 impressions, `gsc-performance.json` 2026-W50) et relevé à J+28 du lot P1, qui écrit le hub (page protégée, section 0) |
| K.2.3 Content Gap Ahrefs (claude prix 1 800, prix claude 1 100, claude tarif 900, claude team 500, claude max 600) | à faire | P3 | le title servi du hub des prix porte « Prix de Claude 2026 » (`src/content/guides/claude-fonctionnalites-pme.json:5`), donc déjà « prix claude » avec un mot vide ; restent « claude prix » et « claude tarif » sur ce hub (2.2), en H2 et FAQ (6.3) |
| K.3.1 n8n : « cloud privé », « Make ou Zapier », « données sensibles » (OPSC) | à faire | P1 | « données sensibles » est déjà dans le JSON (`src/content/services/automatisations/automatisation-n8n.json:191`) ; restent « cloud privé » et « Make ou Zapier », absents du HTML servi, dans le champ lexical de `/services/automatisation-n8n`, livrable de la recette de page (6.1) |
| K.3.1 FAQ par grappe (ia entreprise, chatbot, chatgpt entreprise) | à faire | P3 | questions de longue traîne en H2 ou en FAQ des guides piliers : questions GEO et FAQ de la recette de page (6.1) |
| K.3.2 « formation n8n » (800, KD 2) et « formation agent ia » (400, KD 2) | à faire | L1 | « formation n8n » est faite : title et H1 servis de `/formations/n8n` (`src/content/formations/n8n.json:3`, `:99`) ; « formation agent ia » : le H1 servi de `/formations/agents-ia` la porte au pluriel (« Formation agents IA », `src/content/formations/agents-ia.json:101`) ; reste le reciblage de `keywords.json`, qui la vise encore sur `/formations/claude` (2.2), au lot L1 |
| K.3.2 « meilleure agence ia » (400, KD 0) | à faire | P3 | même action que la ligne A01 « meilleure agence ia » |
| K.10 Semrush SEO Writing Assistant | écartée | - | Semrush non fourni (Q38) : l'outil n'est pas accessible |
| P04 §4.4 31 erreurs 5xx (Ahrefs) | à faire | L13 | moniteur de disponibilité sur `/api/healthcheck`, par un workflow planifié du dépôt, sans compte externe |
| P04 §26.3 5 articles « contenu à optimiser » pour les IA (AI Search, Semrush) | à faire | P4 | réponse courte en tête de section et FAQ sur les cinq articles du rapport AI Search, identifiés au lot dans le pack ; questions GEO de la recette de page (6.1) |
| P04 §26.3 132 pages « rapport texte/HTML faible » et 298 liens par page (Semrush) | à faire | L13, L14 | liens par page et rapport texte/HTML mesurés sur le build servi (L13) ; méga-menu supprimé au profit du menu de 8 liens (45 liens de gabarit par page contre 249, `29-goal-excellence-pages.md` §14), bascule au lot L14 avec ses prérequis et son repli sur le méga-menu allégé ; pied de page allégé si la mesure le confirme (L13) |
| P05 D17 application mobile | écartée | - | « si le service est vendu » (`R1-decisions.md:27`), condition de D17 de R1 ; aucune page d'application mobile dans `src/content/services` |

## 7. Dépendances de Simon

Section purgée le 11/12 contre 25-, 26-, R1 et les pages servies (build de `main` e806be08, worktree `audit-visuel`) : tout ce que la délégation couvre est tranché dans le document ; ce qui dépend d'outils non fournis ou des liens externes est écarté ou bloqué (section 0, section 6.3). Il reste deux dépendances extérieures et une décision de Simon ; la relecture des PR n'en est plus une (décision du 14/12, `29-goal-excellence-pages.md:245`, relayée par l'orchestrateur : fusion par l'orchestrateur après preuve, relecture de Simon après coup) ; chacune bloque seulement ce qu'elle nomme. Retirée en v6 : le montant de l'offre D30, déjà publié (1.1). Revérifiées : aucune des trois n'a sa réponse entière dans 25-, 26-, R1 ni sur une page servie ; ce qui y est déjà répondu est retiré de la question (les trois citations publiées ; pour Izakaya Marrakech, le nom et la fonction, « Olivier Nacimiento, chef cuisinier », `26-reponses-simon-2026-12-10.md:9`).

| Nature | Dépendance | Ce qui est bloqué | Question exacte |
| --- | --- | --- | --- |
| accord client | citations des sept clients sans citation publiée (S98, Q32) | témoignage de ces sept clients (A-D28) | Les dix accords sont donnés (« Relance accords clients », `25-reponses-simon-2026-12-07.md:46`). Trois citations sont déjà en ligne (`pullQuote_fr` de `src/content/cases/balzeo.json:235`, `src/content/cases/desangles-peinture.json:225`, `src/content/cases/les-carnets-de-montpellier.json:260`) : elles ne sont pas redemandées. Restent Amploi, Inbound Value, Brow.X, airess.net, sprinkable.com, Createca et Izakaya Marrakech. Pour Izakaya Marrakech, le nom et la fonction sont donnés (« Izakaya Marrakech est le site d'Olivier Nacimiento, chef cuisinier », `26-reponses-simon-2026-12-10.md:9`) : seul le texte est demandé. « Pour chacun de ces sept clients, quel texte exact puis-je citer ? Et, pour les six premiers, sous quel nom et quelle fonction ? » |
| geste dans un compte | demandes d'indexation Search Console (lot L12) | demande d'indexation des pages importantes de `docs/state/26-indexation-a-demander.md`, dix par jour au plus ; les autres URL non indexées suivent la routine (lot L12) et n'attendent rien | « Peux-tu faire les demandes d'indexation de la liste du jour dans `docs/state/26-indexation-a-demander.md`, une fois le lot L8 en production ? » |
| décision de Simon | généralisation de l'accent bleu après l'essai D28 (question Q4 de 33-) | propagation de D28 au-delà de `/blog/claude-pro-vs-team`, par un lot dédié, depuis une VF ; l'essai de la page est couvert par D28 et n'attend rien | Question de 33- : « Après l'essai V3 sur `/blog/claude-pro-vs-team`, l'accent bleu est-il adopté, refusé, ou limité à certains types de page ? » (`33-refonte-visuelle.md:674`), posée avec les captures, les contrastes et la mesure Umami de V3 |

## 8. Contenu à publier par silo et cluster

Section écrite le 14/12/2026 et remesurée le 22/12/2026, après la fusion de la PR #387 (ressource propre à chaque silo, garde `check-lead-magnet-silo`, skill `livrer-article-silo`) et les publications de la routine du 14 au 22/12, pour la demande de Simon « livrer un article dans chaque sillo/cluster qui propose le bon lead magnet et créer les meilleurs tunnel » (`29-goal-excellence-pages.md` §15). Les skills d'article par silo sont appelés par la routine SEO existante (`docs/seo/ROUTINE.md`) : aucune seconde tâche planifiée (décision du 14/12, `29-goal-excellence-pages.md:247`, relayée par l'orchestrateur). La routine lit cette section en lecture seule ; elle ne l'écrit pas. Le tableau 8.2 ne porte aucun statut : l'état d'un article vit dans `docs/seo/calendrier-editorial.json` (`statut`), seule source de l'avancement.

### 8.1 Règles de lecture pour la routine

- Une ligne = un article à publier. Colonne « Entrée » : un identifiant du calendrier (la routine suit alors 4.2 de `docs/seo/ROUTINE.md`, l'angle du calendrier restant une hypothèse que sa recherche en ligne confirme ou corrige) ou `à créer` (la routine crée l'entrée, fixe la requête par sa recherche en ligne, ajoute la page au maillage et la requête à `docs/seo/keywords.json` (« ajoute la page au registre », `docs/seo/ROUTINE.md:216`)). Si la recherche ne trouve aucun angle propre, l'entrée passe à « abandonné » et la création du jour se prend à la ligne suivante : c'est la règle de la routine, pas une décision à renvoyer à Simon.
- Ordre de prise : colonne « Rang ». Rang 1 : entrées « planifié » du calendrier, par `semainePrevue`. Rang 2 : un silo sous 10 contenus publiés (mesure du 22/12 en 8.3) sans entrée ouverte. Rang 3 : entrées « idée » du calendrier. Rang 4 : silo de plus de 10 contenus sans entrée ouverte. Le rang ne remplace pas les règles 4.0 et 4.1 de la routine (actualité du jour, page qui perd) : elles passent avant.
- Une requête, une page : la requête d'une ligne n'est pas dans la table 2.2 (aucune requête de la table 2.2 n'est reprise ici). Exception signalée en gras, ligne `idee-anthropic-academy-cours-gratuits` : la requête du calendrier appartient déjà à `/formations/claude`.
- Silo : clé de `SILOS` (`src/data/taxonomies.ts:28`), c'est le champ `category` du JSON ; `node scripts/check-silos.mjs` le contrôle. Le calendrier ne porte pas de silo : la colonne « Silo » rattache la ligne par son sujet (jugement de rédaction, relu par la routine). Lead magnet : la ressource propre du silo, `SILOS[silo].leadMagnet` (`src/data/taxonomies.ts`), clé de `LEAD_MAGNETS` (`src/data/conversion.ts:106`) ; c'est le champ `lead_magnet` du JSON (`src/lib/cta-intent.ts:41`). Le contrôle CO de l'annexe B vérifie que chaque ligne de 8.2 porte la clé de son silo. Page cible sous `/blog/`, `/ressources/guides/` ou `/ressources/comparatifs/` selon le type ; un article neuf s'écrit avec l'illustration obligatoire de la routine (moteur B de `waimia-illustration`).
- Cluster : champ `cluster` de `docs/seo/keywords.json` du silo (liste en 8.3) ; « série IA par métier » pour les satellites de secteur (`docs/seo/ROUTINE.md:174`).
- Tout fait d'une ligne vient du calendrier ou d'une source citée ; une règle, un chiffre ou un prix qui ne figure dans aucune source relue le jour de la rédaction ne s'écrit pas (`docs/seo/ROUTINE.md`, 5.3).

### 8.2 Articles à publier (25 lignes)

| Rang | Silo | Cluster | Entrée | Requête cible | Type | Page cible | Pilier et guide à mailler | Lead magnet | Source de la priorité |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | formation | formation | `idee-impulsion-ia-2027-dialogue-social` | `impulsion ia 2027` | article | `/blog/impulsion-ia-2027-dialogue-social` | `/formations`, `/ressources/guides/financement-formation-ia-opco` | `plan-montee-en-competence-ia-equipe` | calendrier, planifié W52 ; volume non mesuré |
| 1 | conseil | conseil | `idee-aides-regionales-diagnostic-ia` | `diagnostic ia région financé` | article | `/blog/aides-regionales-diagnostic-ia` | `/services/consultant-ia-claude`, `/ressources/guides/accompagnement-ia-pme` | `diagnostic-maturite-ia` | calendrier, planifié W52 ; volume non mesuré |
| 1 | automatisation | automatisation | `idee-gemini-decision-2-classification` | `gemini decision 2` | article | `/blog/gemini-decision-2-automatisation` | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme` | `grille-taches-a-automatiser` | calendrier, planifié W52 ; veille du 16/12 (annonce de Google du 15/12), « Gemini Decision » absent de `src/content` (`rg -il "Gemini Decision" src/content` : 0 fichier) ; volume non mesuré |
| 1 | conformite | conformite | `idee-cnil-decisions-automatisees-pme` | `décision automatisée rgpd ia` | article | `/blog/decision-automatisee-rgpd-ia-pme` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, planifié W53 ; flux CNIL du 11/12 ; volume non mesuré |
| 1 | conseil | secteurs (série IA par métier) | `idee-ia-metier-juridique` | `ia cabinet d'avocats` | article | `/blog/ia-cabinet-avocats` | `/secteurs/juridique`, `/services/consultant-ia-claude` | `diagnostic-maturite-ia` | calendrier, planifié W53 ; `/secteurs/juridique` republié le 7/12, aucun billet de la série ; volume non mesuré |
| 1 | automatisation | automatisation | `idee-zapier-erreurs-etapes-ia` | `zapier gestion des erreurs` | article | `/blog/zapier-erreurs-etapes-ia` | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme` | `grille-taches-a-automatiser` | calendrier, planifié 2027-W01 ; aucun billet sur la gestion d'erreurs de Zapier : `make-gestion-erreurs-ia` et `workflow-erreur-n8n-ia` couvrent Make et n8n, `rg -il autoreplay src/content` : 0 fichier ; volume non mesuré |
| 1 | formation | formation | **`idee-anthropic-academy-cours-gratuits`** | **`anthropic academy`, déjà portée par `/formations/claude`** | article | `/blog/anthropic-academy-cours-claude` | `/formations/claude`, `/ressources/guides/financement-formation-ia-opco` | `plan-montee-en-competence-ia-equipe` | calendrier, planifié 2027-W01 ; requête de 2 400 en 2.2 (« anthropic academy », 31-:124), bloc K.2.3 au lot P1 : l'article ne s'écrit que sous une autre requête que la recherche trouve (SERP : tensoria.fr publie deux pages sur le sujet) ; sinon « abandonné » |
| 2 | donnees | aucun (0 requête suivie dans `keywords.json`) | à créer | à fixer par la recherche (5.1) | article | `/blog/<slug>` | `/services/donnees-reporting`, `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | `modele-tableau-de-bord-pme` | 2 contenus publiés, le silo le moins fourni (8.3) |
| 2 | web | web | à créer | à fixer par la recherche (5.1) | article | `/blog/<slug>` | `/services/site-web-ia`, `/ressources/guides/cahier-des-charges-site-internet` | `grille-audit-site-internet` | 5 contenus publiés ; 23 requêtes suivies (8.3) |
| 2 | commercial | commercial | à créer | à fixer par la recherche (5.1) | article | `/blog/<slug>` | `/services/systeme-commercial`, `/ressources/guides/devis-automatise` | `checklist-systeme-commercial-automatise` | 7 contenus publiés ; 8 requêtes suivies (8.3) |
| 2 | applications | application-metier | à créer | à fixer par la recherche (5.1) | article | `/blog/<slug>` | `/services/applications-internes`, `/blog/application-metier-exemples-pme` | `modele-cahier-des-charges-application-metier` | 8 contenus publiés ; 12 requêtes suivies (8.3) |
| 3 | claude | claude | `idee-claude-connecteur-microsoft-365-ecriture` | `claude connecteur microsoft 365` | article | `/blog/claude-connecteur-microsoft-365` | `/ressources/guides/claude-ia`, `/services/integration-claude` | `guide-achat-claude-pme` | calendrier, idée ; changelog Claude du 9/12, sujet absent de `src/content` ; volume non mesuré |
| 3 | conformite | conformite | `idee-avatar-video-ia-entreprise` | `avatar ia entreprise loi` | article | `/blog/avatar-video-ia-entreprise` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conformite | conformite | `idee-blog-entreprise-ecrit-ia-mention` | `article de blog écrit par ia mention obligatoire` | article | `/blog/blog-entreprise-ecrit-ia-mention` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conformite | conformite | `idee-bloquer-agents-ia-messagerie-salaries` | `bloquer application tierce google workspace ia` | article | `/blog/agents-ia-messagerie-salaries-controle` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; l'entrée demande la règle « à écrire dans la charte » ; volume non mesuré |
| 3 | conformite | conformite | `idee-bot-prise-notes-client-reunion` | `bot prise de notes réunion client rgpd` | article | `/blog/bot-prise-notes-client-reunion` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conformite | conformite | `idee-page-securite-publique-pme` | `trust center pme` | article | `/blog/page-securite-publique-pme` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conformite | conformite | `idee-ia-entretien-professionnel` | `ia entretien professionnel` | article | `/blog/ia-entretien-professionnel` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conseil | conseil | `idee-pret-boost-ia-bpifrance` | `pret boost ia bpifrance` | article | `/blog/pret-boost-ia-bpifrance` | `/services/consultant-ia-claude`, `/ressources/guides/accompagnement-ia-pme` | `diagnostic-maturite-ia` | calendrier, idée ; chiffres de plateya.fr à ne pas reprendre sans source primaire ; volume non mesuré |
| 3 | conformite | conformite | `idee-exporter-conversations-chatgpt-business` | `exporter conversations chatgpt business` | article | `/blog/exporter-conversations-chatgpt-business` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; recherche du 20/12 (fils du forum OpenAI sur l'export d'un espace d'équipe) ; l'entrée demande de trancher à la source la contradiction d'OpenAI entre sa page sur les données et son aide ; volume non mesuré |
| 3 | conformite | conformite | `idee-anonymiser-document-avant-ia` | `anonymiser document avant chatgpt` | article | `/blog/anonymiser-document-avant-ia` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; collecte du 20/12 (page d'un concurrent) ; l'entrée demande la différence entre pseudonymisation et anonymisation selon la CNIL, à confirmer par la recherche ; volume non mesuré |
| 3 | conseil | secteurs (série IA par métier) | `idee-ia-metier-therapeutes` | `ia thérapeute` | article | `/blog/ia-therapeute-cabinet` | `/secteurs/therapeutes`, `/services/consultant-ia-claude` | `diagnostic-maturite-ia` | calendrier, idée ; `/secteurs/therapeutes` publiée, aucun billet de la série ; l'entrée écarte toute recommandation médicale ; volume non mesuré |
| 3 | claude | claude | `idee-claude-quick-write-dictee` | `claude dictée vocale` | article | `/blog/claude-quick-write-dictee` | `/ressources/guides/claude-ia`, `/services/integration-claude` | `guide-achat-claude-pme` | calendrier, idée ; veille du 22/12 (dictée de Claude dans les applications), « Quick Write » absent de `src/content` (`rg -il "Quick Write" src/content` : 0 fichier) ; volume non mesuré |
| 4 | agents | agents-ia | à créer | à fixer par la recherche (5.1) | article | `/blog/<slug>` | `/services/agents-ia`, `/ressources/guides/agent-ia-definition` | `grille-cadrage-agent-ia` | 36 contenus publiés, aucune entrée ouverte au calendrier |
| 4 | acquisition | geo | à créer | à fixer par la recherche (5.1) | article | `/blog/<slug>` | `/services/systeme-acquisition`, `/ressources/guides/audit-geo-pme` | `grille-audit-visibilite-ia-geo` | 17 contenus publiés, aucune entrée ouverte ; clusters `geo` et `seo` suivis |

Lignes livrées depuis le 14/12 et retirées de la table, par le statut « publié » du calendrier : `idee-data-act-changement-fournisseur-ia` (commit `d93079f6`, 20/12, `/blog/data-act-changement-fournisseur-ia`) et `idee-ia-metier-immobilier` (commit `78a7e5b5`, 21/12, `/blog/ia-agence-immobiliere`). Le commit `78a7e5b5` fusionne aussi les comparatifs n8n, Make et Zapier : `/ressources/comparatifs/n8n-vs-make-vs-zapier` est redirigée en 301 vers `/ressources/comparatifs/n8n-vs-make` (`src/data/depublished.ts:124`), et la ligne `idee-zapier-erreurs-etapes-ia` reste ouverte (aucun billet sur la gestion d'erreurs de Zapier). Cinq entrées du calendrier sont ajoutées à la table : `idee-gemini-decision-2-classification`, `idee-exporter-conversations-chatgpt-business`, `idee-anonymiser-document-avant-ia`, `idee-ia-metier-therapeutes` et `idee-claude-quick-write-dictee`. Les entrées de type « révision » du calendrier n'ont pas de ligne en 8.2 : la table ne porte que des articles.

Le silo `studio` n'a pas d'article : son pilier est `/agence`, il n'a pas de guide (`guide: undefined`, `src/data/taxonomies.ts:121`) et aucun contenu éditorial n'y est rattaché ; le garder sans ligne est un choix, pas un oubli.

### 8.3 Silos, clusters et lead magnets : état mesuré le 22/12/2026

Contenus = fichiers de `src/content/blog`, `guides` et `comparatifs` dont `category` vaut le silo, y compris `n8n-vs-make-vs-zapier`, redirigé en 301 le 21/12 et conservé en noindex. « Sans champ » = contenus sans `lead_magnet`. « Autre clé » = contenus dont le `lead_magnet` n'est pas celui du silo (`SILOS[silo].leadMagnet`, `src/data/taxonomies.ts`). Pièce jointe : le magnet du silo porte un `attachments` dans `LEAD_MAGNETS` (`src/data/conversion.ts:106`). Clusters : `docs/seo/keywords.json`, champ `cluster`, nombre de requêtes de la clé entre parenthèses.

| Silo | Contenus | Sans champ `lead_magnet` | Clusters de `keywords.json` | Lead magnet du silo | Pièce jointe | Autre clé | Écart |
| --- | --- | --- | --- | --- | --- | --- | --- |
| automatisation | 29 | 11 | `automatisation` (27 requêtes), `automatisation-outils` (1), `n8n` (13), `make` (4) | `grille-taches-a-automatiser` | non (outil en ligne) | 1 | aucun : l'outil porte sur le sujet |
| agents | 36 | 0 | `agents-ia` (37), `agents` (10), `service-client` (19) | `grille-cadrage-agent-ia` | oui, PDF | 19 | aucun : ressource propre au silo depuis la PR #387 |
| claude | 74 | 44 | `claude` (114), `claude-agents` (1) | `guide-achat-claude-pme` | oui, PDF | 10 | aucun : `kit-conformite-claude-entreprise`, `checklist-90-jours-claude` et `pack-skills-claude-pme` existent aussi, avec pièces jointes |
| web | 5 | 2 | `web` (23) | `grille-audit-site-internet` | oui, PDF | 0 | aucun |
| applications | 8 | 0 | `application-metier` (12) | `modele-cahier-des-charges-application-metier` | oui, PDF | 5 | aucun : ressource propre au silo depuis la PR #387 |
| commercial | 7 | 0 | `commercial` (8), `automatisation-commerciale` (2) | `checklist-systeme-commercial-automatise` | oui, PDF | 4 | aucun : ressource propre au silo depuis la PR #387 |
| acquisition | 17 | 0 | `geo` (18), `seo` (8) | `grille-audit-visibilite-ia-geo` | oui, PDF | 9 | aucun : ressource propre au silo depuis la PR #387 |
| donnees | 2 | 0 | aucun (0 requête suivie) | `modele-tableau-de-bord-pme` | oui, PDF | 1 | aucune requête suivie |
| conseil | 22 | 6 | `conseil` (25), `audit` (12), `agence` (18), `secteurs` (25) | `diagnostic-maturite-ia` | non (outil en ligne) | 4 | aucun : l'outil porte sur le sujet |
| conformite | 24 | 4 | `conformite` (22), `conformité` (4) | `charte-ia-entreprise` | oui, PDF | 0 | aucun |
| formation | 8 | 0 | `formation` (28) | `plan-montee-en-competence-ia-equipe` | oui, PDF | 5 | aucun : ressource propre au silo depuis la PR #387 |
| studio | 0 | 0 | `villes` (15), `methode` (3) | `diagnostic-maturite-ia` | non (outil en ligne) | 0 | sans objet : pas de contenu éditorial |

Lecture. (1) Chacun des six silos qui n'avaient pas de ressource propre (agents, applications, commercial, donnees, formation, acquisition) en a une depuis la PR #387 (fusionnée le 22/12/2026, commit `7eace139`) : `grille-cadrage-agent-ia`, `modele-cahier-des-charges-application-metier`, `checklist-systeme-commercial-automatise`, `modele-tableau-de-bord-pme`, `plan-montee-en-competence-ia-equipe` et `grille-audit-visibilite-ia-geo`, avec une page sous `/ressources/outils/` et un PDF livré par e-mail. La clé de chaque silo se lit dans `SILOS[silo].leadMagnet` ; le lot L13 (6.2) n'a plus à créer ces ressources. (2) Un silo, `donnees`, n'a aucune requête suivie : première ligne du rang 2, avec une recherche en ligne qui fixe la requête, ajoutée ensuite à `keywords.json`. (3) 58 contenus portent un `lead_magnet` autre que celui de leur silo (colonne « Autre clé ») : le fichier du contenu fait foi pour la page (1.3), et la garde `check-lead-magnet-silo` ne compare pas cette clé à celle du silo (8.4). Les huit billets publiés du 15 au 22/12 portent la clé de leur silo. Ces 58 ne sont pas tenus pour des fautes, certains choix pouvant être délibérés (le kit de conformité Claude pour des guides Claude) : aligner un contenu sur son silo est une décision de contenu, hors de ce document. (4) Chaque cluster de `keywords.json` figure dans la colonne « Clusters » ci-dessus, et le contrôle CO le vérifie. `secteurs` (25 requêtes) est rattaché à `conseil` : ses articles sont les lignes « série IA par métier » de 8.2 (juridique, thérapeutes), satellites des pages de `src/content/secteurs/`. `automatisation-outils` (1 requête, le comparatif `n8n-vs-make-vs-zapier`, dont la cible est devenue `/ressources/comparatifs/n8n-vs-make`) et `claude-agents` (1 requête, le billet `trier-emails-entrant-claude-n8n`) sont rattachés à `automatisation` et à `claude` : chacun a déjà sa page cible en 2.2 et la ligne de son silo (Zapier, connecteur Microsoft 365) les prolonge sans nouvelle page. `villes` (15 requêtes, 14 servies par les pages d'implantation, 1 par une page de secteur en 2.2) est rattaché à `studio` et n'a pas de ligne en 8.2, par raison : ses pages sont les implantations, pas des articles, et la routine ne crée pas de page locale qui suppose une présence que le site n'affiche pas (« Ce qui ne se crée pas », `docs/seo/ROUTINE.md:212`). (5) 67 des 232 contenus n'ont pas de champ `lead_magnet` : c'est la liste déclarée de `scripts/data/lead-magnet-silo-sans-champ.json`, qui ne fait que diminuer ; la garde refuse tout contenu publié depuis le 14/12 sans champ (8.4). La routine renseigne le champ sur chaque contenu qu'elle crée ou révise, sans campagne de rattrapage ; c'est un écart déclaré, pas une dette cachée.

### 8.4 Tunnel de chaque article

Chaîne identique pour toutes les lignes de 8.2 (aucun tunnel par silo à reconstruire) :

1. L'article porte `category` (silo) et `lead_magnet` (clé de 8.2). Le bandeau d'appel à l'action pose la question du silo (`siloCtaText`, `src/data/taxonomies.ts`) ; la ressource est annoncée dans le texte et en fin d'article (`src/lib/cta-intent.ts:208`).
2. Le formulaire de la ressource est à deux champs, e-mail professionnel et entreprise facultative (D31, `R1-decisions.md:41`) et poste vers `POST /api/lead-magnet` avec la clé du magnet (`src/pages/api/lead-magnet.ts`).
3. E-mail de livraison par Resend, avec la pièce jointe de la clé quand elle en a (champ `attachments` des entrées de `LEAD_MAGNETS`, objet ouvert à `src/data/conversion.ts:106`) ; pour un outil en ligne sans pièce jointe (`diagnostic-maturite-ia`, `calculateur-roi-ia`, `grille-taches-a-automatiser`), le lien de l'outil.
4. Relance personnelle à J+3 : l'e-mail de Simon, planifié chez Resend après une livraison réussie, une seule question, refus en un clic (confirmation en GET, annulation en POST). C'est la PR #330, fusionnée par l'orchestrateur après preuve avant le lot L7a ; son annonce sous chaque formulaire est un critère de L7a (6.2).
5. CTA d'étape : l'appel de 15 minutes sur un contenu éditorial, l'audit de 45 minutes sur l'accueil et les services (D31, `R1-decisions.md:41`). Page de remerciement : `/bienvenue/livre-blanc` (1.3, appel de 15 minutes) ; mesure : événement `lead_magnet_downloaded` (`src/lib/lead-magnet-delivery.ts:348`, `:397`, `:410`).

Gardes qui contrôlent la chaîne : `node scripts/check-silos.mjs` (silo), `node scripts/check-tunnels.mjs` (lien guide, lien service, ressource gratuite, lien audit), `node scripts/check-ai-tells.mjs` et `node scripts/check-no-emdash.mjs` (voix), `node scripts/seo-routine/check-calendar.mjs` (calendrier), et `node scripts/check-lead-magnet-silo.mjs` (CI, étape « Gate lead magnet de silo », `.github/workflows/ci.yml:222`). Cette dernière garde contrôle cinq choses (`scripts/check-lead-magnet-silo.mjs:7-14`) : chaque silo a un `leadMagnet` qui est une clé de `LEAD_MAGNETS` ; le `lead_magnet` d'un contenu est une clé de `LEAD_MAGNETS` ; un contenu publié depuis le 14/12/2026 a son champ ; un contenu sans champ figure dans la liste déclarée de 67 contenus ; la liste ne cite aucun contenu qui a gagné son champ. Ce que ces gardes ne contrôlent pas : que le `lead_magnet` d'un contenu soit celui de son silo ou celui de 8.2 (58 contenus portent une autre clé, 8.3), que la ressource soit annoncée dans le corps de l'article et que les liens vers le pilier et le guide soient posés ; la routine le relit dans le journal. L'égalité avec la clé du silo se compare à la main avant le push, comme l'écrivent le skill (« se compare à la main », `.claude/skills/livrer-article-silo/SKILL.md:29`) et la routine (« se compare à la main », `docs/seo/ROUTINE.md:202`) ; le contrôle CO de l'annexe B de ce document relit l'égalité sur la table 8.2 seulement.

Skill de livraison : `.claude/skills/livrer-article-silo/SKILL.md`, appelé par la routine (« Article de silo » en 4.2, `docs/seo/ROUTINE.md:202`). Il choisit la ligne de 8.2 (écarte les lignes dont le JSON de la page existe ou dont l'entrée du calendrier est « publié » ou « abandonné », prend le rang le plus bas, puis tourne sur les silos à rang égal), pose `category`, `lead_magnet` et le maillage de la ligne, puis rejoue `check-silos`, `check-lead-magnet-silo`, `check-tunnels`, `check-entrants-contextuels`, `check-hero-illustrations`, `check-ai-tells` et `check-no-emdash` avant le push (`.claude/skills/livrer-article-silo/SKILL.md:39-45`).

## Annexe A. Décisions de Simon

Chaque décision se juge à la main contre sa source (colonne Source). La colonne Contrôle nomme l'aide de rédaction A-D<n> de l'annexe B qui relit une partie de son application dans ce texte ; le document n'affirme rien par son moyen. La colonne R1 donne l'identifiant de la décision de R1 dont la ligne découle ou qu'elle croise ; « - » : décision d'une autre source. R1 est lu dans `docs/state/R1-decisions.md` (copie du Drive déposée dans le dépôt le 11/12, « déposée le 11/12/2026 », `docs/state/R1-decisions.md:4`). D23 à D27 y sont « nouvelles » avec la recommandation « oui » : elles sont tenues ici pour contraignantes, comme D16 et D29 à D34 (consigne de la passe 2 du juge) ; D12 reste « en attente ».

| Contrôle | R1 | Décision | Source |
| --- | --- | --- | --- |
| A-D1 | - | « agence automatisation ia » reste sur `/services/systemes-operationnels-ia` | décision du 6/12, annexe M : `docs/state/20-goal-seo-geo-conversion.md:4`, `docs/state/21-goal-seo-geo-registre.md:79` |
| A-D2 | - | Pas de page `/agence-ia` : l'accueil porte « agence ia » | Q10, `25-reponses-simon-2026-12-07.md:16` |
| A-D3 | - | « formation ia » reste sur `/formations` | Q8, `25-reponses-simon-2026-12-07.md:14` |
| A-D4 | D13 (une page partenaires) | `/secteurs/agence` noindex, page partenaires | Q12, `25-reponses-simon-2026-12-07.md:18` |
| A-D5 | - | LP noindex, sans requête | `noindex assumé` (`src/pages/lp/[...slug].astro:7`), `noindex={true}` (`:64`) |
| A-D6 | - | LP : cas client après la méthode | « cas client après la méthode », `26-reponses-simon-2026-12-10.md:14` |
| A-D7 | D9 (délais affichés, en attente) | LP : aucun délai par palier ni garantie | « Aucun délai par palier ni garantie », `26-reponses-simon-2026-12-10.md:14` |
| A-D8 | D31 | LP et `/contact` : les deux champs de D31 (e-mail professionnel, entreprise) ; aucun choix fermé | « formulaire à 2 champs », `docs/state/R1-decisions.md:41` ; « Pas de formulaire à choix fermés pour l'emplacement 13 » (`26-reponses-simon-2026-12-10.md:14`) |
| A-D9 | - | Accueil : aucune section ajoutée ne porte sur Claude (« pas de nouvelle section ni de nouvelle page à l'accueil ») | « Claude, mis légèrement en avant », `26-reponses-simon-2026-12-10.md:16` |
| A-D10 | D31 (appel de 15 minutes) | Aucun lien Cal payant ; appel de 15 minutes gratuit | `src/site.config.ts:62-67` |
| A-D11 | D9 (sprint de 999 €) | Prix cités seulement s'ils figurent dans la source unique des prix ; rejoué après fusion ou rebase de #344, qui modifie `pricing.ts` | `PRICE_FLOOR_EUR` (`src/data/pricing.ts:28`), `HOURLY_RATE_EUR` (`src/data/pricing.ts:109`), `MAINTENANCE_TIERS_EUR` (`src/data/pricing.ts:112`), `SALES_SYSTEM_FLOOR_EUR` (`src/data/pricing.ts:235`), `SCOPING_SPRINT_EUR` (`src/data/pricing.ts:288`), `scripts/check-pricing.mjs` |
| A-D12 | - | Backlinks et désaveu hors périmètre ; fichier jamais envoyé sans signal | « Hors périmètre », `29-goal-excellence-pages.md:16` ; « jamais envoyé sans un des trois signaux », `26-reponses-simon-2026-12-10.md:18` |
| A-D13 | - | Guide `publicite-chatgpt`, pas de nouvelle offre | « Un guide informatif sourcé chez OpenAI et Google », `26-reponses-simon-2026-12-10.md:27` |
| A-D14 | D2 (seo-geo-contenu reste), D25 | `seo-geo-contenu` et `referencement-ia` différenciées | décision du 14/10 : `docs/seo/journal.md:3555` |
| A-D15 | - | Pas d'offre no code ni Airtable tant qu'aucune mission n'est documentée | décision du 14/10 : `docs/seo/journal.md:3558` |
| A-D16 | - | Aucune requête « système X » | positionnement V8 : « Données verrouillées », `docs/strategy/10-architecture-finale-v7.md:68` ; « site web intelligent », `docs/strategy/10-architecture-finale-v7.md:136` |
| A-D17 | - | Siège à Bordeaux | décision du 14/10 : `docs/seo/journal.md:3557`, `src/site.config.ts:37` ; la définition GEO de `docs/strategy/10-architecture-finale-v7.md:45` (Montpellier comme base) est antérieure et périmée sur ce point |
| A-D18 | - | Formations sur devis : le devis porte sur le programme ; le prix des deux formats vient de la source unique (`price: 2000` et `price: 4000`, `src/data/pricing.ts:218-219`), fixé par Simon en octobre, donc non inventé ; la fiche `/formations/ia-entreprise`, créée sous la même réponse, l'affiche avec un bouton de devis (« Demander le programme et un devis », `src/content/formations/ia-entreprise.json:120`) ; le title « dès … € HT par session » de `/formations` ne contredit pas la réponse | Q28, `25-reponses-simon-2026-12-07.md:34` ; « sur devis, sans date, prix, financement ni avis inventés », `24-tri-R2.tsv:44` |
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
| A-D29 | D12 (en attente), D3 | Thérapeutes : réécrite au lot P2 et indexable (Q1, plus récente) ; aucune requête ni page santé ajoutée (D12) | « D12 », `docs/state/R1-decisions.md:22` ; Q1, « réécrire TOUS les secteurs » (`25-reponses-simon-2026-12-07.md:5`) |
| A-D30 | D16 | Catalogue gardé en entier, dépassé : les types qu'aucune page n'emploie sont retirés au fil des portages, et 3.17 ne les garde plus | « D16 », `docs/state/R1-decisions.md:26` ; « Rendu conservé », `29-goal-excellence-pages.md:206` |
| A-D31 | D24 | Hub « Prix de Claude » : « claude team » et « claude pro » sur `claude-fonctionnalites-pme` ; `claude-max-ou-team-petite-equipe` fusionnée (non servie) ; « claude teams plan » au billet `claude-pro-vs-team`, seule page classée (« claude teams plan », 31-:77) | « D24 », `docs/state/R1-decisions.md:34` ; `src/data/depublished.ts:107` |
| A-D32 | D25 | Toute requête « geo » visant une page de service va à `/services/referencement-ia` | « D25 », `docs/state/R1-decisions.md:35` |
| A-D33 | D26 | Aucune requête vers `reporting-automatise` ni `tableau-de-bord-direction`, fusionnées dans `donnees-reporting` | « D26 », `docs/state/R1-decisions.md:36` |
| A-D34 | D27 | Aucun critère ni lot sur les hreflang (site monolingue) | « D27 », `docs/state/R1-decisions.md:37` |
| A-D35 | D29 | Toulouse, Marseille, Lille : intervention à distance dite, sinon hors sitemap | « D29 », `docs/state/R1-decisions.md:39` ; JSON des trois villes |
| A-D36 | D30 | Actualités Claude (catégorie `claude`, onze pages, relevé au 22/12/2026, commit `7eace139`) closes par `OFFRE_D30`, l'offre en ligne `/services/licences-claude-team-enterprise`, prix publié ; aucune question de montant D30 en section 7 | « D30 », `docs/state/R1-decisions.md:40` ; « dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json:36` ; Q25, « sprint 999 € déduit du projet signé » (`25-reponses-simon-2026-12-07.md:31`) |
| A-D37 | D31 | Formulaire de capture à deux champs (en place) ; plus de « formulaire à trois champs » en 3.16 | « D31 », `docs/state/R1-decisions.md:41` ; `src/components/ui/organisms/conversion/LeadCapture.astro:8-10` |
| A-D38 | D34 | Umami, source de vérité des visites | « D34 », `docs/state/R1-decisions.md:44` |
| A-D39 | - | Toulouse, Lyon, Paris : études du marché local sourcées, sans faux client local | Q33, `25-reponses-simon-2026-12-07.md:39` |
| A-D40 | - | Relance J+3 : PR #330, prérequis de L7a, non reconstruite ; annoncée sous chaque formulaire de ressource, au lot L7a ; S92 la déclenche à la livraison d'une ressource (« après une livraison réussie », `24-tri-R2.tsv:242`) ; les formulaires de `/contact` et des landings, postés vers `/api/contact`, ne livrent aucune ressource : ni relance ni annonce | Q16, « relance J+3 » (`25-reponses-simon-2026-12-07.md:22`) |
| A-D41 | - | Secteurs sans impression 28 jours après leur 10/10 : `seo.noindex` | décision 5 du 14/10 : `docs/seo/journal.md:3556` |
| A-D42 | - | Section 7 limitée à l'extérieur réel ; rien de délégué n'y est redemandé | « tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10` |
| A-D43 | - | Rien n'est redemandé d'Ahrefs ni de Semrush | Q38, `25-reponses-simon-2026-12-07.md:44` |
| A-D44 | D23 | Classement comparatif d'agences IA où Waimia figure : tenu par le guide `/ressources/guides/choisir-agence-ia-pme` (grille publique, Waimia comprise, sans note ni classement) ; L13 ne crée pas de page | « D23 », `docs/state/R1-decisions.md:33` |
| Q5, Q7, Q8, H | - | Pages du top 10 : title, H1 et requête modifiables par le lot nommé, relevé GSC avant et à J+28, retour arrière si une requête baisse (décision de Simon du 14/12) | « leur title, leur H1 et leur requête peuvent changer » (`29-goal-excellence-pages.md:82`) |

## Annexe B. Contrôles rejouables

Lecture seule, depuis la racine du dépôt. Le script relit le texte de ce fichier (tables 1.1, 1.3, 2.2, 2.4, 2.5, 2.6, 4.3, chapitre 3, sections 6.2, 6.3 et 7) et refait les calculs depuis le registre, `keywords.json`, `docs/state/25-keywords-en-attente.json`, GSC, `src/data/pricing.ts`, `scripts/data/entrants-contextuels-reference.json` et les JSON sources des pages. Il ne réutilise aucune donnée du générateur. Commande :

    awk '/^<!-- controle:debut -->$/{f=1;next} /^<!-- controle:fin -->$/{f=0} f' docs/state/32-strategie.md | grep -v '^```' | python3 - | tee /dev/stderr | tail -n 1 | grep -qx 'FIN : code 0'

Garde d'entrée vide : la sortie s'affiche sur l'erreur standard et le code de sortie est celui du dernier `grep`, qui exige la ligne finale « FIN : code 0 » ; un bloc extrait vide, un code qui plante ou une ligne finale retirée donnent un code non nul (F49, F50). Le script ne lit que des fichiers suivis par git, sauf le sitemap du worktree `audit-visuel` (contrôle SM ; build de `main` e806be08, fichier du 11/12 à 10:58, au relevé de la relecture 6 ; le script ne vérifie ni que ce fichier est encore ce build ni que e806be08 est la tête de `main`), lu à un chemin absolu voulu (`/Users/simonberos/waimia-web/.worktrees/audit-visuel/dist/client/sitemap-0.xml`, aucun `dist/` dans ce worktree) ; sans ce fichier, ou avec `CONTROLE_32_REPLI=1`, SM se replie sur `src/content`. Les deux branches impriment la même ligne quand elles sont vertes : un clone neuf rejoue l'annexe B à l'identique. Chaque falsification mute une copie du texte en mémoire ; une falsification visée « A:A-D8 » ne compte comme rouge que si A-D8 figure dans les échecs du contrôle A, les autres doivent faire échouer le contrôle nommé ; une mutation dont l'ancre a disparu laisse le texte inchangé et compte comme verte, donc comme échec. Code de sortie 0 si tous les contrôles passent, si chaque falsification fait rougir sa cible et si chaque témoin change le texte et laisse son instrument vert (un témoin qui ne change pas le texte compte comme un échec), 1 sinon.

### Instruments et aides de rédaction

Trois contrôles sont des instruments de la grille (section 5) : R (critère 4), K (critère 22) et Z (critère 23). Ce qu'ils vérifient est écrit ci-dessous d'après leur code, à la lettre ; chacun est falsifié dans les deux sens : des mutations qui doivent le faire rougir (F), et des témoins, changements légitimes du texte, qui doivent le laisser vert (T). Un témoin ne compte que s'il change le texte.

Tous les autres contrôles du script (P1 à P6, Q1 à Q8, V, W, L, M, T, C, H, CITE, F1 à F3, N, B, G, CY, G41, G43, A et ses conditions A-D1 à A-D44, S, E, X, O, CO, TB, MQ, SM, SMr, CODE, C33) sont des aides de rédaction : ils tournent, aident l'auteur à garder le texte d'accord avec ses sources, et leurs falsifications restent au banc, mais le document n'affirme vérifier aucune propriété par leur moyen. Ce qu'ils relisent se juge à la main contre les sources, comme tout le reste du texte (critères C1, C2, C3, C5 et C6 du juge). « À la main » : par un agent (juge, relecteur, worker), jamais par Simon (section 0, Délégation).

**Deux aides ajoutées à la passe 18** (juge 18, point F), qui lisent 29-, 30-, 32- et 33- ensemble. `CODE` : chaque renvoi « fichier:ligne » de la prose (hors blocs de code) doit porter à côté le texte qu'il annonce, et la ligne citée doit le contenir ; l'aide lit dans les deux sens, du texte annoncé vers la ligne (jeton entre accents graves, extrait entre guillemets, mot de la clause) et de la ligne citée vers le document (identifiant composé, deux mots ou nombre de trois chiffres de la ligne citée présents dans la ligne du document). Elle refuse aussi un renvoi « `NN-`:N » mal formé (que ni CITE ni elle ne lisaient : le renvoi `30-`:125 de la fiche 2.26 de 33- citait une ligne qui ne porte pas le compte annoncé), un nom de fichier nu qui en désigne plusieurs, et un fichier introuvable que la phrase ne dit pas supprimé. Son pouvoir, mesuré le 22/12/2026 sur les 487 renvois à une seule ligne : elle repère 72 % des décalages d'une ligne, 76 % de ceux de 5 et de 10 lignes et 55 % de ceux de 40 lignes ; un décalage vers une ligne qui porte le même mot passe, et un renvoi à plusieurs lignes est lu sur toute la plage. `C33` : la colonne « Routes » de l'index 2.0 de 33- égale le compte du registre par type, et tout nombre voisin d'un compte du registre (de la moitié à une fois et demie), suivi d'un nom de type, de `routes`, de `non servies`, d'`indexables` ou de `dossiers`, en chiffres ou en lettres, doit lui être égal ou porter à côté une date de mesure ; une date du 22/12 oblige l'égalité. La routine SEO publie chaque jour : un compte qui bouge s'écrit donc « au 22/12/2026, commit `7eace139` », et l'écart futur d'un compte ainsi daté n'est pas une erreur du document. Falsifications : F242 à F252 pour ces deux aides, F253 à F255 pour l'ordre L15, L14 de CY, F256 et F257 pour la coordination avec le calendrier de la routine (6.1, contrôlée par CO).

### Table des promesses

Lecture de R, K et Z sur l'arbre GFM. Chaque instrument lit ce fichier (corps, avant l'annexe B), `31-recos-ahrefs-semrush.md`, `25-reponses-simon-2026-12-07.md` et la section 4 de `30-registre-excellence.md` sur l'arbre que produit le vrai analyseur GFM, celui du juge : `mdast-util-from-markdown` 2.0.3 avec `micromark-extension-gfm` 3.0.0 et `mdast-util-gfm` 3.1.0, sous `/Users/simonberos/waimia-web/node_modules/.pnpm/`, appelés par un sous-processus `node` qui sort l'arbre en JSON. Si l'analyseur est introuvable ou que le sous-processus échoue, l'instrument échoue (« analyseur GFM introuvable ou en échec », F174 à F176 ; la commande entière, lancée avec un `PATH` sans `node`, rend le code 1) ; il ne relit jamais le Markdown ligne à ligne. Une table lue est le seul nœud `table` de sa section, à la racine de l'arbre ; la section suit l'unique nœud `heading` dont le texte commence par son numéro, au libellé canonique ci-dessous, et va jusqu'au titre suivant de même niveau ou plus haut ; la première cellule de l'en-tête est fixée, et les lignes lues sont celles de l'arbre. Une cellule lue ne contient que des nœuds `text`, `inlineCode`, `emphasis`, `strong` et `link` sans titre ; tout autre nœud (`html`, lien titré, `linkReference`, `image`, `imageReference`, `delete`, `footnoteReference` et les autres) fait échouer l'instrument (« nœud … dans une cellule lue »). Le texte d'une cellule est son texte rendu, normalisé (ci-dessous) : valeurs des nœuds `text`, et des `inlineCode` remis entre backticks ; une route est la valeur normalisée d'un `inlineCode`. Cellules lues : en 1.3, la route et la requête principale ; en 2.7, la page et les autres pages ; en 2.8, les quatre premières ; en 6.2, le lot ; en 6.3, la recommandation, le lot et l'action ; en 6.4, les quatre ; en 31-, la recommandation et l'état, sur toutes les lignes de données des tables de recommandations (première cellule d'en-tête « Identifiant ») ; en 30-, la route, la source, l'indexation et le top 10. 25- est lu dans le texte rendu de tout son arbre (recherche des `Q<n>`) ; son seul nœud `html` au relevé du 12/12 est `<lastmod>` (Q5), et tout autre nœud `html` fait échouer R (« 25- : nœud html dans la source », F205), car une balise comme `<span hidden>` cache au rendu le texte qu'elle entoure. Les phrases de tranche de 2.8 sont lues dans le texte rendu des nœuds `paragraph` de sa section, qui refusent les mêmes nœuds (« nœud … dans un paragraphe »), et de toutes les cellules de sa table ; la racine de la section n'a que des paragraphes et une table, tout autre nœud (titre, liste, citation, code, html) fait échouer Z (« nœud … à la racine de la section », F197 à F200). L'émulation ligne à ligne des deux paragraphes suivants reste en redondance : elle peut faire échouer l'instrument, jamais le remplacer. Texte jamais affiché (v7.7) : une définition de lien (`definition`) ou de note (`footnoteDefinition`) ne s'affiche pas là où elle est écrite, et une note jamais appelée ne s'affiche pas du tout ; le parcours et le texte rendu n'y descendent jamais, et leur présence dans une section lue de ce fichier, dans 31-, dans 25- ou dans la section 4 de 30- fait échouer l'instrument (« nœud … dans la section », « nœud … dans la source » ; F180, F186 à F191) ; au relevé du 12/12, aucune n'existe dans ces sources ni dans ces sections. Choix de l'arbre mdast plutôt que du rendu hast (`mdast-util-to-hast` 13.2.1 puis `hast-util-to-text` 4.0.2, présents dans le même dossier, essayés le 12/12) : le rendu hast retire en silence une note non appelée et une définition de lien (`x` suivi de l'une ou de l'autre rend « x »), et déplace le texte d'une note appelée en fin de document, hors de sa section ; lire le rendu hast laisserait passer la tentative sans la nommer, le refus explicite la nomme. Une note appelée hors des sections lues reste admise (témoin T14). Normalisation avant toute comparaison de R, K et Z : NFKC, caractères de format retirés (espace sans chasse comprise), tout blanc (espace insécable comprise) réduit à une espace, bords retirés (F181 à F184). Énumérations fermées : chaque table de 31- porte l'un des quatre en-têtes relevés le 12/12, et l'état d'une recommandation est l'un des cinq états relevés (« faite », « à faire », « caduque », « à vérifier », « hors goal (notoriété) ») ; toute autre valeur fait échouer R (F192, F193). Les étapes et CTA de 1.3 ne sont lus par aucun instrument (K lit la route et la requête principale) : aucune énumération à y fermer. Une route écrite deux fois en 1.3 ou dans la section 4 de 30- fait échouer K (F185, F194). Phrases de tranche : toute phrase du texte normalisé des paragraphes et des cellules de 2.8 (cinquième cellule comprise, F201) de la forme « tranche(s) a à z : » (casse et blancs indifférents, « à », « a » ou trait d'union entre les bornes) est comptée ; une tranche hors des trois fait échouer Z (F195), et chacune des trois est écrite exactement une fois ; une phrase de tranche s'arrête au premier point, point-virgule ou saut de paragraphe (F203). La promesse de Z sur ce texte s'arrête là : les trois phrases canoniques, chacune une fois, et leurs chiffres. Limite déclarée : un autre chiffre écrit dans 2.8 (médiane, compte de pages ou d'URL, seuil, nombre en lettres) n'est pas promis ; Z en signale quelques formes en garde-fou, sans les promettre (pourcentage, « N pages », chiffre dans la même proposition qu'une médiane, un seuil ou le mot « sous » : F196, F202, F204, F206) ; vérifié à la main, moyen : relire les paragraphes et les cellules de 2.8 contre la phrase « Base W50 ». La médiane nulle s'écrit en lettres.

Redondance, émulation du rendu des blocs lus par R (6.2, 6.3, 6.4), K (1.3, 2.7) et Z (2.8, 6.2), vérifiée par chacun avant la forme : le corps du document compte une seule ligne de titre qui commence par le numéro du bloc, au libellé canonique (« ### 1.3 Place de chaque page (N lignes) », « ### 2.7 Cannibalisation GSC, base W50 (N pages) », « ### 2.8 Title et description pour le clic, base W50 (N pages) », « ### 6.2 Lots », « ### 6.3 Rattachement des 15 recommandations « à faire » », « ### 6.4 Statut final des 20 recommandations « à vérifier » ») ; ce titre est rendu, et le bloc qu'il ouvre est le même dans le texte brut et dans le texte rendu (en 1.3, les deux lignes `<details><summary>Table complète</summary>` et `</details>`, et elles seules, sont lues comme des lignes vides, ici comme dans la forme), émulé en Python au sens de CommonMark (lignes de commentaire HTML, de bloc HTML de type 1 à 7, de bloc de code clôturé ou indenté retirées) ; aucun titre setext ne porte le numéro. Limite de l'émulation : un bloc HTML de type 7 ou un code indenté est supposé commencer dès que la ligne précédente n'est pas du texte de paragraphe, ce qui peut faire rougir à tort, jamais verdir à tort ; listes et citations ne sont pas émulées, et la forme ci-dessous y suffit dans les blocs (une ligne de liste ou de citation qui porte une barre verticale échoue). `lots()` (6.2) et `pages()` (1.3), lues par des aides seulement, prennent leur bloc dans le texte rendu émulé ; R, K et Z ne les appellent plus. Redondance aussi, forme des tables lues par R (6.2, 6.3, 6.4), K (1.3, 2.7) et Z (2.8, 6.2), vérifiée par chacun sur ses blocs : la table est une seule suite de lignes contiguës qui commencent toutes par une barre verticale en première colonne suivie d'une espace, précédée d'une ligne vide et suivie d'une ligne vide ou de la fin du bloc ; sa première ligne est l'en-tête, dont la première cellule vaut « Route » (1.3), « Page » (2.7, 2.8), « Lot » (6.2) ou « Recommandation (31-) » (6.3, 6.4) ; sa deuxième ligne est une ligne de séparation, et elle seule ; chaque ligne a autant de cellules que l'en-tête ; aucune autre ligne du bloc ne contient de barre verticale ; aucune ligne du bloc ne porte de barre échappée par une contre-oblique, d'entité HTML de barre, de commentaire HTML, de balise de table HTML ni de clôture de bloc de code, et aucune ne commence par une balise ; en 1.3, 2.7 et 2.8, chaque ligne de données commence par une route entre backticks ; aucune ligne de la table ne porte de balise HTML hors du code entre backticks (« < » suivi d'une lettre, de « / », « ! » ou « ? ») : une balise inline, `<span hidden>` par exemple, cache au rendu ce que l'instrument lit (« balise HTML dans une cellule »). Conséquence, en GFM : toute ligne que le rendu met dans la table d'un de ces blocs est une ligne que l'instrument lit, et toute ligne qu'il lit est rendue dans cette table ; une ligne indentée, une ligne de continuation sans barre en tête, une ligne détachée par une ligne vide, une ligne cachée dans un commentaire ou une route sans backticks fait échouer l'instrument (« ligne hors de la forme de tableau »).

Sources hors de ce fichier, lues sur leur arbre GFM (ci-dessus) et vérifiées en redondance par l'instrument qui les lit : `31-recos-ahrefs-semrush.md` et `25-reponses-simon-2026-12-07.md` (R), la section 4 de `30-registre-excellence.md`, registre des pages servies (K et Z), reconstruit depuis l'arbre et égal, au relevé du 12/12, au registre que lisent les aides. Le texte de chacune est égal à son rendu émulé (« texte hors du rendu »), et les cellules lues n'ont aucune balise HTML hors code (« balise HTML dans une cellule ») : en 31-, la première et la cinquième ; en 30-, la première, la deuxième, la troisième et la sixième. La sixième cellule de la ligne K.2.3 de 31- porte `<ville>`, balise au sens de GFM, que R ne lit pas. Données lues telles quelles, sans rendu : l'export GSC W50 (`docs/seo/data/2026-W50/gsc-performance.json`, K et Z), `docs/seo/keywords.json` et `src/data/depublished.ts` (pages protégées et héritières de Z) ; R, K et Z n'en jugent pas les valeurs.

| Contrôle | Ce qu'il vérifie | Ce qu'il ne vérifie pas |
| --- | --- | --- |
| R | Lecture sur l'arbre GFM (ci-dessus) de 6.2, 6.3, 6.4, 31- et 25-, avec en redondance le rendu émulé et la forme ; lignes de 6.3 et de 6.4 : celles de l'arbre, toutes sauf l'en-tête. Les lignes de données des tables de recommandations de l'arbre de `31-recos-ahrefs-semrush.md` (en-têtes et états en ensembles fermés, ci-dessus) dont la cinquième cellule, normalisée, vaut « à faire » sont au nombre de 15, et la première cellule de chacune est, caractère pour caractère, la première cellule d'une ligne de 6.3. Pour chaque ligne de 6.3 : la deuxième cellule (Lot) vaut exactement « écartée », ou contient au moins un identifiant de lot `L<n>` ou `P<n>` (suffixe en lettre admis), et chacun de ces identifiants est la première cellule d'une ligne de 6.2. Une ligne « écartée » a une quatrième cellule (Action) qui contient au moins une lettre ou un chiffre et une source au motif `Q<n>`, `D<n> de R1`, `fichier:ligne` entre backticks ou `NN-:ligne` ; chaque `Q<n>` de cette cellule figure, en mot entier, dans `25-reponses-simon-2026-12-07.md`. Les lignes de 31- dont la cinquième cellule, normalisée, vaut « à vérifier » sont au nombre de 20 ; chacune a, en 6.4, exactement une ligne dont la première cellule l'égale caractère pour caractère, et 6.4 n'a aucune autre ligne. Une ligne de 6.4 vaut « faite » ou « écartée » en deuxième cellule avec, en quatrième cellule, une source au même motif (chaque `Q<n>` présente dans 25-), ou « à faire » avec, en troisième cellule, au moins un lot `L<n>` ou `P<n>`, chacun présent en 6.2. | Les lignes de 6.3 en plus des 15 ; qu'une preuve « faite » prouve la chose ; que l'action de 6.4 réponde à la recommandation ; la troisième cellule (Page) ; que le lot nommé applique la recommandation ; que la question citée réponde à la recommandation, que la Dn existe dans R1, que la ligne citée porte la raison ; vérifié à la main, moyen : chaque raison relue contre sa source. |
| K | Lecture sur l'arbre GFM (ci-dessus) de 1.3, 2.7 et de la section 4 de 30-, avec en redondance le rendu émulé et la forme. Ni 1.3 ni la section 4 de 30- n'écrivent une route deux fois. La table 2.7 (première cellule : la page, valeur de son code inline ; codes inline de la troisième cellule qui commencent par « / » : les autres pages) n'écrit aucune page deux fois et égale, page par page et route par route, l'ensemble calculé : pour chaque ligne de 1.3 dont la sixième cellule (requête principale) n'est pas « - » et dont la route est servie au registre, les autres routes servies au registre qui ont au moins une impression sur cette requête, chaîne égale après retrait des guillemets, dans `byPageQuery` de `docs/seo/data/2026-W50/gsc-performance.json` (période `last28`). L'en-tête de 2.7 est une seule ligne et porte une seule mention « (N pages) », N égal au nombre de pages calculées. | La requête principale de 1.3, prise telle qu'écrite ; les requêtes de 2.2 qui ne sont la requête principale d'aucune page, recouvrements de 2.2 compris : K ne les suit pas ; les formes voisines (pluriel, ordre des mots) ; les impressions écrites entre parenthèses, la deuxième et la quatrième cellule (requête, traitement) ; les semaines après W50 ; vérifié à la main, moyen : script (7) de L0 sur l'export de chaque semaine. |
| Z | Depuis `byPage` du même export, regroupé par route : clics et impressions sommés, position moyenne pondérée par les impressions. Pour chaque tranche (1 à 3, 4 à 10, 11 à 20) : les pages d'au moins une impression dont la position, arrondie au dixième, est dans [début − 0,5 ; fin + 0,5[ ; médiane des CTR (moyenne des deux valeurs centrales pour un nombre pair) ; pages sous la médiane : CTR strictement inférieur, hors pages protégées calculées par le script selon la section 0. Le texte rendu et normalisé des paragraphes et des cellules de la section 2.8, dont la racine n'a que des paragraphes et une table, contient exactement une fois « tranche a à z : » par tranche, et aucune autre phrase de tranche (casse et blancs indifférents), et cette phrase « tranche a à z : N pages, médiane M %, S pages sous la médiane hors pages protégées » porte N, M (en pour cent, arrondi à deux décimales) et S. Pages désignées : celles sous la médiane et, quand la médiane est nulle dans une tranche qui finit à 10 au plus, celles d'au moins 50 impressions sans clic hors pages protégées ; seules les routes servies au registre sont désignées. Lecture sur l'arbre GFM (ci-dessus) de 2.8, 6.2 et de la section 4 de 30-, avec en redondance le rendu émulé et la forme ; la table 2.8 a exactement ces pages, chacune une seule fois ; sa deuxième et sa troisième cellule égalent, en chaîne, les impressions et les clics sommés ; sa quatrième cellule vaut exactement `P1` à `P5` et ce lot est la première cellule d'une ligne de 6.2 ; l'en-tête est une seule ligne et porte une seule mention « (N pages) », N égal au nombre de pages désignées. | Tout autre chiffre de 2.8 hors des trois phrases (médiane, compte de pages ou d'URL, seuil, nombre en lettres), dont Z ne signale que quelques formes en garde-fou ; la cinquième cellule (moyen) ; que le lot réécrive vraiment title et description ; la liste des pages protégées, reprise du calcul de la section 0 sans la juger ; les semaines après W50 ; vérifié à la main, moyen : script (7) de L0 et relevé GSC à J+28 de la fusion. |

Garantie de la grille (29-, section 2, 23 critères) : chaque critère garde un instrument qui peut échouer, ou une non-falsification déclarée avec son moyen. Par critère (section 5) : 1 `check-requete-page.mjs` (non jouée, lot L0) ; 2 `check-head` (mutation à 161 caractères jouée) ; 3 `check-jsonld` (FAQPage doublé, joué) ; 4 R ; 5 `juger` (joué) ; 6 `assessPage` (joué) ; 7 relecture piégée ; 8 `check-jsonld` (`author` retiré, joué) ; 9 relecture piégée ; 10 `verifie.mjs` de 33- (`gf1` et `debord`, exit 1 joué par 33-, annexe C) ; 11 `verifie.mjs` de 33- (`cta` et `banniere`, joués par 33-, annexe C) ; 12 `assessPage` et `check-hero-illustrations` (joués) ; 13 `verifie.mjs` de 33- (`contraste` et `cibles`, joués par 33-, annexe C), relecture piégée pour le clavier ; 14 `scanText` (joué) ; 15 et 16 relecture piégée ; 17 contrôle du CTA sur `dist/` (non jouée, lot L0) ; 18 relecture piégée ; 19 `assessPage` (joué), `check-pricing` et recherche `cal.com` (non joués) ; 20 e2e sur le build servi (non joué) ; 21 `verifie.mjs` de 33- (critère photo, exit 1 joué par 33-) et juge de style ; 22 K, script (7) de L0 (non joué) ; 23 Z, script (7) de L0 (non joué). En v7, les critères 1 et 17 ne citent plus les aides de l'annexe B qui les servaient (Q1 à Q8, P6, V, W ; P1 à P5) : leur instrument est celui du site, non joué jusqu'au lot L0, et la relecture de ce fichier en attendant.

Mutations des juges 5, 6 et 7 et de la relecture 6 : jouées sur les versions précédentes de ce texte (une copie par mutation, commande ci-dessus). Celles qui visaient une aide ne mettent plus en cause une promesse du document. Celles qui visent R, K ou Z sont rejouées sur ce texte (v7, une copie par mutation dans un clone, contrôles seuls) : M3 (raison vidée) et M8 (lot `P42` en 6.3) du juge 5, m08 (question Q999) de la relecture 6, m5 (route ajoutée en 2.7), m8 (lot `P9` en 2.8) et m14 (en-tête de 2.7) du juge 6 rendent le code 1, chacune par R, K ou Z ; le texte inchangé rend le code 0. Les falsifications F88, F102, F105, F107, F108 et F110 les reprennent dans le script. Les mutations K1, K1c, K2, Z1 et Z2 du juge 8 sont reprises en F112, F111, F113, F114 et F115 : chacune rougit par K ou Z lui-même, et non par le déplacement d'une ancre. Les mutations m1, m3b, m4b et m5 du juge 9 (lignes sans barre en tête ou indentées, valides en GFM, que R, K et Z ne lisaient pas) sont reprises en F120 à F123, et trois autres formes en F124 à F126 (ligne détachée par une ligne vide, ligne dans un commentaire HTML, route sans backticks) : chacune rougit par la règle de forme de son instrument, message nommé (F125 par la règle de rendu, vérifiée avant la forme depuis la v7.4) ; les témoins T8 (phrase ajoutée après la table) et T9 (ligne de séparation alignée) restent verts. Rejouées aussi par la commande entière, une copie de ce texte (v7.3) par mutation dans un clone, m1, m3b, m4b et m5 rendent le code 1, chacune par son seul instrument (R, K, K, Z). Contre-épreuve par un autre instrument, l'analyseur GFM installé dans `node_modules` du dépôt principal (`mdast-util-gfm-table` 2.0.0, même bibliothèque que le juge 9) : sur ce texte, les tables 2.7, 2.8, 6.3 et 6.4 rendent 12, 2, 15 et 20 lignes, autant que R, K et Z en lisent ; sur chaque mutant, une ligne de plus est rendue que lue, et c'est elle que la règle de forme refuse. Deux autres formes, valides en GFM et que R sautait (une ligne « | Recommandation » ou une ligne de séparation au milieu de 6.4), sont reprises en F127 et F128 : R lit désormais 6.3 et 6.4 par position, toutes les lignes sauf l'en-tête et la séparation, et la règle de forme refuse une seconde ligne de séparation ; elle fixe aussi la première cellule de l'en-tête, pour qu'une ligne de données ne passe pas en tête sans être lue (F129). Le juge 10 a caché des tables entières hors du bloc lu (copie conforme dans un commentaire avant la vraie, table dans `<pre>`, sections entières dans un commentaire) : ses mutations M1, M2, M3, M4 et M6 sont reprises en F130 à F134, et cinq autres façons de cacher un titre ou une table en F135 à F139 (bloc de code indenté, `<details>` collé au titre, titre setext sur une copie visible, balise ouverte non fermée, bloc de code clôturé) ; chacune rougit par la règle de rendu de son instrument (« titre ou table hors du rendu »), et le témoin T10 (commentaire fermé avant le titre de 2.7) reste vert. Le script `muter.py` du juge 10, appliqué à ce texte (v7.4), puis la commande entière dans un clone par mutation : M1, M2, M3, M4 et M6 rendent le code 1, chacune par son seul instrument (R, K, Z, R, R). Contre-épreuve par l'analyseur GFM (`mdast-util-from-markdown` 2.0.3, `micromark-extension-gfm` 3.0.0, comme le juge) : sur ce texte, un seul titre rendu par numéro et des tables de 12, 2, 15 et 20 lignes ; chacune de F130 à F139 change ce qui est rendu (titre « 2.7. », table faussée, absente ou passée sous un autre titre), et T10 ne change rien au rendu. Le juge 11 a caché un lot dans 6.2, que R et Z lisaient en texte brut : A, ligne P7 dans un commentaire à la fin de 6.2, citée en 6.3 ; D, la même dans un bloc de code clôturé ; B, ligne P3 déplacée de la table dans un commentaire ; puis E, lot de 6.3 dans une balise `<span hidden>`. Elles sont reprises en F140, F141, F142 et F143. Depuis la v7.5, 6.2 (R, Z) et 1.3 (K) suivent la règle de rendu et la règle de forme, aucune cellule des tables lues ne porte de balise HTML (F144 à F148, F155, F156), et les sources 31-, 25- et 30- §4 sont vérifiées par l'instrument qui les lit (F150 à F154, chacune sur une copie de la source en mémoire). Le `</details>` de 1.3 avalait le titre « ## 2. Requêtes », et celui de 2.2 le titre « ### 2.3 » : chacun est désormais suivi d'une ligne vide (F149 recolle le premier). Les témoins T11 (deux lignes de 6.2 permutées) et T12 (code à chevrons entre backticks dans une note de 1.3) restent verts. Le script `muter.py` du juge 11, appliqué à ce texte (v7.5), puis la commande entière dans le clone, une mutation à la fois : A, B et D rendent le code 1 par R et Z (« 6.2 : titre ou table hors du rendu »), E par R seul (« 6.3 : balise HTML dans une cellule »). Sa mutation C (impressions de `/blog/formation-ia-generative-pme` sur « formation ia générative ») visait une promesse de 2.2, réécrite : K ne suit que la requête principale de 1.3. Contre-épreuve par l'analyseur GFM : sur ce texte, les 44 titres de niveau 2 et 3 sont rendus, et les tables 1.3, 6.2, 2.7, 2.8, 6.3 et 6.4 rendent 396, 29, 12, 2, 15 et 20 lignes, autant que les instruments en lisent. Le juge 12 a contourné l'émulation ligne à ligne, que R, K et Z lisaient encore : J12-1 et J12-2, phrases de tranche de 2.8 cachées dans le titre d'un lien ou dans un `<span hidden>`, chiffres faux visibles ; J12-3 et J12-4, seizième « à faire » ajouté à 31- sur une ligne sans barre en tête ou en « |P05 », que GFM met dans la table ; J12-5, page ajoutée en 2.7 par un code à espaces ; J12-6, source d'une raison de 6.3 cachée dans le titre d'un lien. Depuis la v7.6, R, K et Z lisent l'arbre GFM du vrai analyseur (table des promesses, premier paragraphe) : les six mutations sont reprises en F157 à F162, une falsification par nœud refusé en F163 à F169, F172 et F173, une seconde table et un second titre en F170 et F171, l'analyseur introuvable en F174 à F176 (et la commande entière, lancée avec un `PATH` sans `node`, rend le code 1) ; le témoin T13 (source en lien sans titre) reste vert. La mutation M5 du juge 10 (seconde phrase « Tranche 1 à 3 » à majuscule, contradictoire) ne rougissait que par une aide : Z compte désormais les phrases de tranche sans égard à la casse (F177). Contre-épreuve sur ce texte (v7.6), la commande entière dans le clone, une mutation à la fois : M1 à M6 du juge 10, A, B, D et E du juge 11 et J12-1 à J12-6 du juge 12 rendent le code 1, chacune par un instrument (M1 et M6 par R et Z, M2 par K, M3 et M5 par Z, M4 par R ; A, B et D par R et Z, E par R ; J12-1 et J12-2 par Z, J12-3, J12-4 et J12-6 par R, J12-5 par K) ; le texte inchangé rend le code 0. La mutation C du juge 11 (impressions sur une requête qui n'est la requête principale d'aucune page) reste hors des instruments, comme le dit 2.2. En branchant l'arbre, un témoin sain a rougi une fois : `node` décodait l'entrée morceau par morceau, et un caractère coupé entre deux morceaux du tube devenait « � » selon le découpage (rejoué sur le même texte : 4, 2 puis 0 caractères de remplacement). L'entrée est désormais décodée en une fois (0, 0, 0), et un caractère de remplacement absent de l'entrée fait échouer l'instrument. Le juge 13 a montré du texte présent dans l'arbre mais jamais affiché, et des chaînes égales seulement à l'œil : J13-1, phrases de tranche vraies dans une note jamais appelée, chiffres faux visibles ; J13-5b, question Q777 présente dans 25- seulement en note non appelée ; J13-2c, seconde phrase « Tranche 1 à 3 » à espace insécable ; J13-3b, « faite » de 31- devenu « à faire » à espace insécable ; J13-4b, route de 1.3 écrite deux fois avec 2.7 réécrite en conséquence. Depuis la v7.7 (table des promesses, premier paragraphe), elles sont reprises en F180, F186, F181, F183 et F185, les autres nœuds, valeurs et formes en F182, F184 et F187 à F201 (dont F196 : les chiffres faux de J13-1 visibles sans note ni mot « tranche » ; F197 à F201 : seconde phrase de tranche dans un titre, une liste, une citation, un bloc de code ou la cellule Moyen), et le témoin T14 (note appelée hors des sections lues) reste vert. Contre-épreuve sur ce texte (v7.7), la commande entière dans le clone, une mutation à la fois, sources 31- et 25- mutées comprises : M1 à M6 du juge 10, A, B, D et E du juge 11, J12-1 à J12-6 du juge 12 et J13-1 à J13-5b du juge 13 (neuf mutants) rendent le code 1, chacune par un instrument (M1 et M6 par R et Z, M2 par K, M3 et M5 par Z, M4 par R ; A, B et D par R et Z, E par R ; J12-1 et J12-2 par Z, J12-3, J12-4 et J12-6 par R, J12-5 par K ; J13-1, J13-2 et J13-2c par Z, J13-3, J13-3b, J13-5 et J13-5b par R, J13-4 et J13-4b par K) ; le texte inchangé rend le code 0. La mutation C du juge 11 reste hors des instruments, comme le dit 2.2 : K ne suit que la requête principale de 1.3. Le juge 14 a montré des chiffres hors des phrases de tranche que Z ne lisait pas, et une question cachée dans 25- : J14-1, « la médiane vaut 0,05 » ; J14-2, paragraphe chiffré après une phrase de tranche sans point, que la phrase avalait ; J14-3, « 9 URL sous la médiane » ; J14-4, Q99 citée en 6.3 et présente dans 25- seulement sous `<span hidden>`. Depuis la v7.8 (table des promesses, premier paragraphe), elles sont reprises en F202 à F205, un seuil chiffré sous un autre nom en F206, et la médiane nulle s'écrit en lettres. F203 (la phrase de tranche s'arrête au saut de paragraphe) et F205 (25- sans balise hors du relevé) tiennent une promesse ; F202, F204 et F206 sont des garde-fous : la promesse de Z se limite aux trois phrases canoniques et à leurs chiffres, et le reste de 2.8 est une limite déclarée, relue à la main (table des promesses). Contre-épreuve sur ce texte (v7.8), la commande entière dans le clone, une mutation à la fois : les mutants des juges 10 à 13 rendent le code 1 par les mêmes instruments qu'en v7.7, et J14-1 à J14-3 par Z, J14-4 par R ; le texte inchangé rend le code 0 ; la mutation C du juge 11 reste hors des instruments, pour la raison écrite ci-dessus.

<!-- controle:debut -->
```python
import collections, functools, json, os, re, subprocess, sys, unicodedata, html as H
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
LM = set(re.findall(r"^  ['\"]([a-z0-9-]+)['\"]: \{", CONV.split("export const LEAD_MAGNETS")[1].split("} as const")[0], re.M))
SECTIONS = set(os.listdir("src/sections"))
ETAPES = ("découverte", "considération", "décision", "après-vente/confiance", "hors funnel")
CTA_OK = {"découverte": r"LEAD:[a-z0-9-]+", "considération": r"AUDIT|APPEL15", "décision": r"CONTACT|TARIFS",
          "après-vente/confiance": r"AUDIT|APPEL15", "hors funnel": r"AUCUN"}
CODES = r"\b(AUDIT|APPEL15|CONTACT|TARIFS|LEAD|AUCUN|OFFRE_D30)\b"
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

def rendu(doc, titre):
    # bloc lu dans le texte rendu (fonction visible, plus bas) : une ligne cachée au rendu n'est pas lue ; titre absent du rendu : bloc vide
    V = visible(corps(doc))
    return bloc(V, titre) if "\n" + titre in V else ""
def pages(doc):
    return lignes(rendu(doc, "### 1.3 "))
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
    # (29-:79), ou top 10 à 10 impressions au moins sur toute requête (registre 5.7, seuil de ROUTINE.md:589)
    return p <= 10 and (q in KWQ or i >= 10)
def heritieres():
    return {heritiere(u) for (u, q), (i, p) in COUPLES.items() if u in REDIR and arme(q, i, p)}
def suivies(reg=REGR):
    return {u for (u, q), (i, p) in COUPLES.items() if u in reg and reg[u]["servie"] and p <= 10 and q in KWQ}
def protegees(reg=REGR):
    return sorted({p for p, v in reg.items() if v["servie"] and v["top"].startswith("oui")} | suivies(reg) | {"/services/integration-claude"} | heritieres())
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
    vu = collections.Counter(tk(r[0]) for r in requetes(doc))
    e = [f"« {q} » {n} fois" for q, n in vu.items() if n > 1] + [f"« {q} » absente" for q in KWQ if q not in vu]
    for r in requetes(doc):
        q, a, t, old = tk(r[0]), r[3], tk(r[2]), tk(r[4])
        kt = (KWQ[q].get("target") or "-") if q in KWQ else None
        if a in ("garder", "garder (arbitré)") and kt != t:
            e.append(f"« {q} » : {a} vers {t}, keywords.json dit {kt}")
        elif a == "recibler" and (kt in (None, "-") or old != kt or t == old):
            e.append(f"« {q} » : recibler depuis {old}, keywords.json dit {kt}")
        elif a == "ajouter" and kt not in (None, "-"):
            e.append(f"« {q} » : ajouter une requête déjà ciblée dans keywords.json")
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
PR_OUVERTES = {"#330": ["L7a"], "#339": ["L3", "L4", "L5", "L8", "P3", "P4"], "#344": ["L2", "P1"] + [f"L9{x}" for x in "abcdefg"]}  # fichiers touchés : section 6.1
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
    if f"{n22} requêtes attribuées ({len(KW)} de `keywords.json`, {n22 - len(KW)} ajoutées" not in corps(doc):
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
    if not re.search(r"\((\d+) lignes\)", bloc(doc, "### 2.4 ")):
        e.append("compte des propositions H1 absent de 2.4")
    n12 = lignes(bloc(doc, "### 1.2 "))
    if f"({len(n12)} pages)" not in bloc(doc, "### 1.2 "):
        e.append(f"en-tête 1.2 : {len(n12)} exceptions")
    if f"### 1.3 Place de chaque page ({len(pages(doc))} lignes)" not in corps(doc):
        e.append(f"en-tête 1.3 : {len(pages(doc))} lignes")
    typ = {v["type"] for v in REGR.values() if not v["type"].startswith("fichier non routé")}
    if f"({len(REGR)} lignes, {len(typ)} types et les fichiers non routés)" not in corps(doc).split("\n## ")[0]:
        e.append(f"introduction : registre de {len(REGR)} lignes et {len(typ)} types")
    if f"({len(KW)} requêtes au 22/12)" not in corps(doc).split("\n## ")[0]:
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
       and "`OFFRE_D30`" in bloc(doc, "### 3.12 ") and len(D30) == 11 and "`OFFRE_D30`" in lots(doc).get("L3", ["", "", ""])[2]
       and not [l for l in chapitre(doc, "## 7. ").splitlines() if l.startswith("| ") and "D30" in l])
    ok("A-D37", "D31" in LEADCAP and "trois champs" not in bloc(doc, "### 3.16 ") and "D31" in chapitre(doc, "## 0. "))
    ok("A-D38", "Umami" in chapitre(doc, "## 0. "))
    r36b = [r for r in ordre(doc, "### 3.6 ") if r[1] == "Preuve"]
    ok("A-D39", r36b and all(v in r36b[0][3] for v in ("Toulouse", "Lyon", "Paris", "Q33")) and "Q33" in lt.get("P2", [""] * 3)[2])
    ok("A-D40", "#330" in lt.get("L7a", [""] * 2)[1] and all(x in lt.get("L7a", [""] * 3)[2] for x in ("`lead-capture-band`", "`LeadCapture.astro`", "`CtaFormInline.astro`", "`/api/lead-magnet`")) and "J+3" not in " ".join(lt.get("L7c", [])) and "J+3" not in chapitre(doc, "## 7. "))
    ok("A-D41", "décision 5 du 14/10" in lt.get("P2", [""] * 3)[2])
    ok("A-D42", N(doc) == [])
    ok("A-D43", not re.search(r"(?i)semrush|ahrefs", chapitre(doc, "## 7. ")))
    ok("A-D44", all(x in l13[2] for x in ("D23 de R1", "`/ressources/guides/choisir-agence-ia-pme`", "L13 ne crée pas de page")) and "une page, avec une grille" not in l13[2]
       and "sans note ni classement" in open("src/content/guides/choisir-agence-ia-pme.json", encoding="utf-8").read())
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
    # ressource du premier cta-final qui mène à un outil ou au diagnostic (FREE_RESOURCE_HREF, src/lib/internal-mesh.ts:1203)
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
                # bande déclarée et servie (le tunnel du silo ne s'ajoute qu'à une page sans ressource, src/lib/internal-mesh.ts:1244)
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
def F3(doc):
    c11, x12, e = carte11(doc), exceptions12(doc), []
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
    # L14 (menu à 8 liens) pointe `/modeles-ia`, créée par L15 : L14 dépend de L15, jamais l'inverse ; paires de 6.1 et sorties accordées
    for k, v in (("L14", "V1"), ("L15", "V11")):
        if paires.get(k) != v:
            e.append(f"{k} : paire de 6.1 {paires.get(k)} ≠ {v}")
        elif k not in lt or f"jugé avec {v}" not in lt[k][6]:
            e.append(f"{k} : sortie sans « jugé avec {v} »")
    if "L14" in lt and "L15" in lt:
        if "L15" not in re.findall(r"\bL\d+[a-z]?\b", lt["L14"][1]):
            e.append("L14 ne dépend pas de L15 : le menu pointerait une page non servie")
        if "L14" in re.findall(r"\bL\d+[a-z]?\b", lt["L15"][1]):
            e.append("L15 dépend de L14 : cycle entre le menu et la page")
    # L10 et L11 corrigent des composants : CLS et LCP mesurés avant et après par check-perf, créé au lot V0 (29- section 9)
    e += [f"{k} ne dépend pas de V0 (check-perf)" for k in ("L10", "L11") if "V0" not in re.findall(r"\b[LPV]\d+[a-z]?\b", lt.get(k, ["", ""])[1])]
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
NATURES = {"montant", "accord client", "relecture de PR", "geste dans un compte", "décision de Simon"}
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
    have = {c[0] for c in t}
    # ligne « écartée » (29- §4 : déjà faite, à faire ou écartée) : raison non vide (colonne Action) et sourcée (Qn présente dans 25-, Dn de R1 ou citation fichier:ligne)
    raison = [f"{c[0][:40]} : {c[1]} sans raison sourcée" for c in t if c[1] == "écartée"
              and not (re.sub(r"[\W_]+", "", c[3]) and SOURCE_RAISON.search(c[3]) and all(re.search(rf"\bQ{q}\b", r25) for q in re.findall(r"\bQ(\d+)\b", c[3])))]
    # colonne Lot : « écartée », ou au moins un lot L<n> ou P<n>, chacun présent en 6.2 (« bloquée » rougit, 29- §4)
    lt = {c[0] for c in chaines(g62)}
    statut = [f"{c[0][:40]} : statut {c[1]!r}" for c in t if c[1] != "écartée"
              and not (re.findall(r"\b([LP]\d+[a-z]?)\b", c[1]) and all(x in lt for x in re.findall(r"\b([LP]\d+[a-z]?)\b", c[1])))]
    # 6.4 : chaque recommandation « à vérifier » de 31- (20), une ligne au libellé exact, statut final sourcé
    verif = [c[0] for c in chaines(l31) if c[4] == "à vérifier"]
    t4 = chaines(g64)
    n4 = collections.Counter(c[0] for c in t4)
    e4 = [f"6.4 : {f[:40]} écrite {n4[f]} fois" for f in verif if n4[f] != 1] + [f"6.4 : {c[0][:40]} hors des « à vérifier » de 31-" for c in t4 if c[0] not in verif]
    for c in t4:
        lots4 = re.findall(r"\b([LP]\d+[a-z]?)\b", c[2])
        sourcee = bool(SOURCE_RAISON.search(c[3])) and all(re.search(rf"\bQ{q}\b", r25) for q in re.findall(r"\bQ(\d+)\b", c[3]))
        if not ((c[1] in ("faite", "écartée") and sourcee) or (c[1] == "à faire" and lots4 and all(x in lt for x in lots4))):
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
            if not ls and c[1] != "écartée":
                sans.append(f"6.3 : {c[0][:40]} sans lot ni statut")
    return [f"section {r} absente" for r in sorted(refs - titres)] + [f"lot {x} absent" for x in sorted(cites - lt)] + sans
# --- Critères 22 et 23 de la section 5 (29-, section 8) : base GSC W50 de la section 2.7
GPQ = json.load(open("docs/seo/data/2026-W50/gsc-performance.json"))["periods"]["last28"]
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
TITRES = {"2.7": r"### 2\.7 Cannibalisation GSC, base W50 \(\d+ pages\)", "2.8": r"### 2\.8 Title et description pour le clic, base W50 \(\d+ pages\)",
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
def CO(doc):
    # 8. Contenu à publier : chaque ligne de 8.2 = une entrée ouverte du calendrier (id, requête, URL, rang) ou « à créer » ; silo de SILOS ;
    # lead magnet de LEAD_MAGNETS ; requête absente de la table 2.2 (sauf la ligne en gras) ; chaque silo sauf studio a un article ;
    # contenus, contenus sans lead_magnet et requêtes par cluster de 8.3 = mesure des sources
    e = []
    silos = set(re.findall(r"^  ([a-z]+): \{\n    label", TAXO[TAXO.index("export const SILOS"):TAXO.index("export type Silo")], re.M))
    mags = set(re.findall(r"^  ['\"]([a-z0-9-]+)['\"]: \{\n    title", CONV, re.M))
    pj = {k: "attachments:" in b for k, b in re.findall(r"^  ['\"]([a-z0-9-]+)['\"]: \{\n((?:    .*\n|     .*\n)+?)  \},", CONV.split("export const LEAD_MAGNETS")[1].split("} as const")[0], re.M)}
    cal = {x["id"]: x for x in json.load(open("docs/seo/calendrier-editorial.json", encoding="utf-8"))["entries"]}
    q22 = {norm(r[0].strip("`")) for r in requetes(doc)}
    b82 = bloc(doc, "### 8.2 ")
    annonce = re.search(r"\((\d+) lignes\)", b82.splitlines()[1])
    rows = [cellules(l) for l in b82.splitlines() if re.match(r"^\| \d \|", l)]
    if not annonce or int(annonce.group(1)) != len(rows):
        e.append(f"8.2 : {annonce.group(1) if annonce else '?'} lignes annoncées, {len(rows)} écrites")
    nu = lambda s: s.strip("*` ")
    vus = collections.Counter()
    for c in rows:
        rang, silo, ent, req, urlc, mag, src_ = c[0], c[1], nu(c[3]), nu(c[4]).split(", déjà")[0].strip("` "), nu(c[6]), nu(c[8]), c[9]
        vus[silo] += 1
        if silo not in silos:
            e.append(f"8.2 : silo {silo} absent de SILOS")
        if mag not in mags:
            e.append(f"8.2 : lead magnet {mag} absent de LEAD_MAGNETS")
        elif silo in SILOS_MAG and mag != SILOS_MAG[silo]:
            e.append(f"8.2 : {nu(c[3])} : lead magnet {mag} ≠ celui du silo {silo} ({SILOS_MAG[silo]})")
        if ent == "à créer":
            if rang not in ("2", "4") or not req.startswith("à fixer") or urlc != "/blog/<slug>":
                e.append(f"8.2 : ligne à créer incohérente ({silo})")
            continue
        x = cal.get(ent)
        if not x or x["statut"] not in ("planifié", "idée"):
            e.append(f"8.2 : entrée {ent} absente du calendrier ou déjà traitée")
            continue
        if rang != ("1" if x["statut"] == "planifié" else "3"):
            e.append(f"8.2 : rang {rang} pour une entrée {x['statut']} ({ent})")
        if urlc != x["urlCible"]:
            e.append(f"8.2 : {ent} : page cible {urlc} ≠ {x['urlCible']}")
        if x["statut"] == "planifié" and x["semainePrevue"][-3:] not in src_:
            e.append(f"8.2 : {ent} : semaine {x['semainePrevue']} absente de la source")
        if "**" in c[3]:
            if norm(req) not in q22:
                e.append(f"8.2 : {ent} : requête « {req} » censée appartenir à la table 2.2")
        else:
            if req != x["requeteCible"]:
                e.append(f"8.2 : {ent} : requête {req} ≠ {x['requeteCible']}")
            if norm(req) in q22:
                e.append(f"8.2 : {ent} : requête « {req} » déjà dans la table 2.2")
    e += [f"8.2 : silo {s} sans article" for s in sorted(silos - {"studio"}) if not vus[s]]
    e += ["8.2 : studio a une ligne"] * vus["studio"]
    mes = collections.defaultdict(lambda: [0, 0, 0])
    for dd in ("blog", "guides", "comparatifs"):
        for f in os.listdir(f"src/content/{dd}"):
            if f.endswith(".json"):
                j = json.load(open(f"src/content/{dd}/{f}", encoding="utf-8"))
                mes[j.get("category")][0] += 1
                mes[j.get("category")][1] += not j.get("lead_magnet")
                mes[j.get("category")][2] += bool(j.get("lead_magnet")) and j.get("category") in SILOS_MAG and j["lead_magnet"] != SILOS_MAG[j["category"]]
    kw = collections.Counter(k.get("cluster") for k in json.load(open("docs/seo/keywords.json", encoding="utf-8"))["keywords"])
    for c in [cellules(l) for l in bloc(doc, "### 8.3 ").splitlines() if re.match(r"^\| [a-z]+ \| \d+ \|", l)]:
        s = c[0]
        if (int(c[1]), int(c[2])) != tuple(mes[s][:2]):
            e.append(f"8.3 : {s} : {c[1]} contenus et {c[2]} sans champ écrits, {mes[s][0]} et {mes[s][1]} mesurés")
        if not c[6].isdigit() or int(c[6]) != mes[s][2]:
            e.append(f"8.3 : {s} : {c[6]} contenus avec une autre clé écrits, {mes[s][2]} mesurés")
        if s in SILOS_MAG and c[5].startswith("oui") != pj.get(SILOS_MAG[s], False):
            e.append(f"8.3 : {s} : pièce jointe « {c[5]} » ≠ attachments de {SILOS_MAG[s]} ({'oui' if pj.get(SILOS_MAG[s]) else 'non'})")
        if s in SILOS_MAG and nu(c[4]) != SILOS_MAG[s]:
            e.append(f"8.3 : {s} : lead magnet {nu(c[4])} ≠ {SILOS_MAG[s]}")
        for cl, n in re.findall(r"`([^`]+)` \((\d+)", c[3]):
            if kw[cl] != int(n):
                e.append(f"8.3 : {s} : cluster {cl} écrit {n} requêtes, {kw[cl]} mesurées")
    tot = [sum(v[0] for v in mes.values()), sum(v[1] for v in mes.values())]
    m83 = re.search(r"(\d+) des (\d+) contenus n'ont pas de champ", bloc(doc, "### 8.3 "))
    if not m83 or [int(m83.group(2)), int(m83.group(1))] != tot:
        e.append(f"8.3 : « {m83.group(0) if m83 else 'compte des contenus sans champ absent'} » ≠ {tot[1]} des {tot[0]} mesurés")
    ecrits = set(re.findall(r"`([^`]+)` \(\d+", "\n".join(l for l in bloc(doc, "### 8.3 ").splitlines() if re.match(r"^\| [a-z]+ \| \d+ \|", l))))
    e += [f"8.3 : cluster {c} de keywords.json absent de la colonne des clusters" for c in sorted(set(kw) - ecrits)]
    # 1.4 : page à créer, absente du registre ; title de 60 caractères au plus, méta de 160 au plus (plafonds de check:head et check:seo)
    for c in [cellules(l) for l in bloc(doc, "### 1.4 ").splitlines() if l.startswith("| `/")]:
        r = c[0].strip("`")
        e += [f"1.4 : {r} est déjà au registre"] * (r in REGR)
        e += [f"1.4 : title de {r} de {len(c[5])} caractères (60 au plus)"] * (len(c[5]) > 60)
        e += [f"1.4 : méta de {r} de {len(c[7])} caractères (160 au plus)"] * (len(c[7]) > 160)
    # 6.1 : révisions planifiées de la routine qui touchent une page d'un lot P : id, page, semaine et statut du calendrier, lots P existants
    m61 = re.search(r"\*\*Coordination avec les révisions planifiées de la routine\*\*.*", bloc(doc, "### 6.1 "))
    if not m61:
        e.append("6.1 : coordination avec les révisions planifiées de la routine absente")
    else:
        para, lt61 = m61.group(0), lots(doc)
        for ident in ("w52-correction-guide-claude-pme", "w53-revision-application-metier-cannibalisation"):
            x = cal.get(ident)
            if f"`{ident}`" not in para:
                e.append(f"6.1 : entrée {ident} absente de la coordination"); continue
            seg = para[para.index(f"`{ident}`") + len(ident) + 2:].split("`w5", 1)[0].split(" Règle :")[0]
            if not x or x["statut"] != "planifié":
                e.append(f"6.1 : {ident} n'est plus planifiée au calendrier : relire la coordination")
                continue
            for k in ("urlCible", "semainePrevue"):
                if x[k] not in seg:
                    e.append(f"6.1 : {ident} : {k} {x[k]} absent de la coordination")
            lp = re.findall(r"\bP\d\b", seg)
            if not lp or any(p not in lt61 for p in lp):
                e.append(f"6.1 : {ident} : lot P absent de 6.2 ({lp})")
    return e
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
GFM_RACINE = "/Users/simonberos/waimia-web/node_modules/.pnpm"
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
# Routes redirigées en 301 après le build du sitemap (11/12) : fusion W52 du 21/12, `src/data/depublished.ts:121-124`. Chacune doit être
# dans REDIR et non servie au registre, sinon l'exemption est ignorée.
REDIRIGEES_APRES_BUILD = {"/ressources/comparatifs/n8n-vs-make-vs-zapier"}
def SM(doc, oui=None, repli=False, apres_build=None):
    # sitemap servi = lignes « oui » du registre ; sans sitemap, repli sur src/content (pages bespoke hors champ)
    apres_build = REDIRIGEES_APRES_BUILD if apres_build is None else apres_build
    apres_build = {p for p in apres_build if p in REDIR and REGR.get(p, {}).get("ix", "").startswith("non (non servie")}
    oui = oui if oui is not None else {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui")}
    # pages publiées après le build de main e806be08 (worktree audit-visuel) : « sans build » au registre ; absentes de ce sitemap,
    # elles ne sont vérifiées que par le repli src/content (SMr), limite déclarée en 6.1
    tard = {p for p in oui if "sans build" in REGR[p]["ix"]}
    if os.path.exists(SITEMAP) and not repli and os.environ.get("CONTROLE_32_REPLI") != "1":
        vus = {pg(u) for u in re.findall(r"<loc>([^<]+)</loc>", open(SITEMAP, encoding="utf-8").read())} - apres_build
        champ = vus | oui
    else:
        vus, champ = servies_source()
    return [f"{p} servie, absente des lignes « oui » du registre" for p in sorted(vus - oui)] + [f"{p} « oui » au registre, non servie" for p in sorted((oui & champ) - vus - (tard if not repli else set()))]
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
# ou porter une date de mesure dans les 140 caractères qui l'entourent ; une date du 22/12 oblige l'égalité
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
                if not dates or min(dates)[1] == "22/12":
                    e.append(f"{nom_doc} l.{n} : {v} {nom}, le registre en compte {r}" + (" au 22/12" if dates else " (aucune date de mesure à côté)"))
    return e
CONTROLES = [("P1", "une ligne par route, statut du registre", P1), ("P2", "une étape parmi cinq", P2), ("P3", "non servie = hors funnel", P3),
             ("P4", "CTA principal accordé à l'étape", P4), ("P5", "lead magnet existant", P5), ("P6", "requête principale de 1.3 recalculée", P6),
             ("Q1", "chaque requête une fois, action selon keywords.json", Q1), ("Q2", "cible servie, indexable, dans le funnel", Q2), ("Q3", "aucune collision hors liste", Q3),
             ("Q4", "page indexable : requête ou « aucune »", Q4), ("Q5", "pages protégées gardées", Q5),
             ("Q6", "aucun départ depuis un top 10 protégé", Q6), ("Q7", "couples du top 10 gardés, liste « sous le seuil » de 2.6 recalculée", Q7),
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
             ("R", "15 + 20 recommandations, statut sourcé", R), ("X", "renvois de sections et de lots, colonne Lot", X),
             ("O", "organisms du chapitre 3 exemptés (critère 12)", O), ("CO", "8 : articles par silo, entrées du calendrier, lead magnets", CO), ("TB", "tables de 32- et 33- : autant de cellules que l'en-tête", TB), ("MQ", "33- : type → maquette de 29- §13, lot V, témoin", MQ), ("SM", "sitemap d'audit-visuel = registre", SM),
             ("SMr", "repli src/content = registre", lambda d: SM(d, repli=True)),
             ("CODE", "citations de code : la ligne citée porte le texte annoncé", CODE), ("C33", "comptes de 29-, 30-, 32- et 33- contre le registre, datés", C33),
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
def m_apres(titre, debut, nouvelle):
    def f(doc):
        l = ligne_de(doc, titre, lambda l: l.startswith(debut))
        return remplacer(doc, l, l + "\n" + nouvelle)
    return f
def m_avant(titre, debut, nouvelle):
    def f(doc):
        l = ligne_de(doc, titre, lambda l: l.startswith(debut))
        return remplacer(doc, l, nouvelle + "\n" + l)
    return f
def m_ajout_req(doc):
    l = ligne_de(doc, "### 2.2 ", lambda l: l.startswith("| `agence ia pme` |"))
    return remplacer(doc, l, l + "\n| `pme agence ia` | n.m. | `/services` | ajouter | - | essai |")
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
        a = ligne_de(doc, "### 6.3 ", lambda l: l.startswith("| A01 « chatbot interne entreprise » |"))
        doc = remplacer(doc, a, a.replace("| P1 |", "| P7 |", 1))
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
PHR_28 = "Base W50 : tranche 1 à 3 : 14 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 4 à 10 : 100 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 11 à 20 : 32 pages, médiane 0 %, 0 page sous la médiane hors pages protégées."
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
    l = ligne_de(doc, "### 6.3 ", lambda l: l.startswith("| K.10 exports Ahrefs"))
    c = cellules(l); c[3] = "Ahrefs non fourni, voir la réponse de Simon (Q777)"
    s25 = SOURCES["25-"][0].rstrip("\n") + "\n\n[^q777]: Q777 : réponse fantôme, jamais rendue.\n"
    return remplacer(doc, l, "| " + " | ".join(c) + " |"), {**SOURCES, "25-": (s25, ())}
SECONDE = "Restent deux pages, chacune rattachée à son lot."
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
    ("F36", "décision datée sans source qui la contient", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nRègle : décision du 29/02 (`docs/seo/journal.md:3556`).\n\n## 1. Carte du funnel")),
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
    ("F48", "compte H1 faux dans 2.4", "C", lambda doc: remplacer(doc, "(37 lignes)", "(23 lignes)")),
    ("F49", "marqueur de début renommé : bloc extrait vide", "RUN", lambda doc: remplacer(doc, "\n<!-- controle:debut -->\n", "\n<!-- controle:début -->\n")),
    ("F50", "ligne finale du code retirée", "RUN", lambda doc: remplacer(doc, '    print(f"FIN : code {code}")\n', "")),
    ("F54", "« price lovable » sans lot : mots seulement dans faq_en", "W", lambda doc: remplacer(doc, " ; à écrire au lot P3 (mots absents de la page) : prix de Lovable", " : prix de Lovable")),
    ("F55", "question tranchée par Q1 ajoutée en section 7", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| montant | secteurs | pages secteurs | « Faut-il réécrire tous les secteurs ? » |\n| geste dans un compte |")),
    ("F56", "position de 2.6 modifiée (« claude ia » 7,3 → 4,3)", "G", lambda doc: remplacer(doc, "| « claude ia » | 7,3 |", "| « claude ia » | 4,3 |")),
    ("F57", "position de 2.3 modifiée (25,5 → 15,5)", "G", lambda doc: remplacer(doc, "`/blog/application-metier-exemples-pme` (25,5, 491)", "`/blog/application-metier-exemples-pme` (15,5, 491)")),
    ("F58", "position en prose modifiée (Toulouse 59,2 → 19,2)", "G", lambda doc: remplacer(doc, "position moyenne 59,2, 223 impressions", "position moyenne 19,2, 223 impressions")),
    ("F59", "impressions modifiées en 2.2 (20 → 21)", "G", lambda doc: remplacer(doc, "position moyenne 9,1, 20 impressions", "position moyenne 9,1, 21 impressions")),
    ("F60", "compte par étape de 1.1 modifié (223 → 193)", "G", lambda doc: remplacer(doc, "indexables : découverte 223", "indexables : découverte 193")),
    ("F61", "lead magnet de 4.1 modifié (claude)", "G41", lambda doc: remplacer(doc, "| `/services/integration-claude` | `/ressources/guides/claude-ia` | `guide-achat-claude-pme` |", "| `/services/integration-claude` | `/ressources/guides/claude-ia` | `charte-ia-entreprise` |")),
    ("F62", "compte de sources de 4.3 modifié (/agence 0 → 3)", "G43", lambda doc: remplacer(doc, "| `/agence` | 0 | - |", "| `/agence` | 3 | - |")),
    ("F63", "code retiré de la clause d'exception de 3.10", "F3", lambda doc: remplacer(doc, "clôt par `footer-cta-band` avec `APPEL15` au rang 12", "clôt par `footer-cta-band` au rang 12")),
    ("F64", "L5 sans V1", "CY", lambda doc: remplacer(doc, "| L5 | L0, V0, V1, L9e, #339", "| L5 | L0, V0, L9e, #339")),
    ("F65", "L3 jugé sur le design (critère 12) avant V5", "CY", lambda doc: remplacer(doc, "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 |", "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 12, 17 |")),
    ("F66", "P2 sans le lot V de L6", "CY", lambda doc: remplacer(doc, "V6, V7, V10 (jugés avec leurs lots L)", "V6, V10 (jugés avec leurs lots L)")),
    ("F67", "prix inventé dans l'option des mini-outils", "A:A-D11", lambda doc: remplacer(doc, "le palier de 19 à 49 €", "le palier de 19 à 79 €")),
    ("F68", "position sur une ligne sans page : ancre de page retirée (Toulouse)", "G", lambda doc: remplacer(doc, "- Toulouse (`/implantations/toulouse`) : « agence spécialisée en automatisation make à toulouse » (90, priorité 2 dans `keywords.json`) devient secondaire ; la requête principale est « agence ia toulouse » (210, position moyenne 59,2", "- Toulouse : la requête principale est « agence ia toulouse » (210, position moyenne 58,2")),
    ("F69", "compte de l'en-tête 1.3 modifié", "C", lambda doc: remplacer(doc, "### 1.3 Place de chaque page (417 lignes)", "### 1.3 Place de chaque page (399 lignes)")),
    ("F70", "compte de types de l'introduction modifié", "C", lambda doc: remplacer(doc, "(417 lignes, 27 types", "(417 lignes, 28 types")),
    ("F51", "décision du 6/12 citée sur la ligne voisine", "CITE", lambda doc: remplacer(doc, "(annexe M, `21-goal-seo-geo-registre.md:79`) :", "(annexe M, `21-goal-seo-geo-registre.md:78`) :")),
    ("F52", "renvoi ancré décalé d'une ligne (26-:10 → :9)", "CITE", lambda doc: remplacer(doc, "(« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`)", "(« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:9`)")),
    ("F53", "ancre retirée d'un renvoi à 29-", "CITE", lambda doc: remplacer(doc, "(« Débordement horizontal sur tout le build, aux deux tailles », `29-goal-excellence-pages.md:97`)", "(`29-goal-excellence-pages.md:97`)")),
    ("F71", "guide servi retiré des « oui » du registre (en mémoire)", "SMa", lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F72", "même retrait, repli src/content forcé", "SMb", lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F73", "page noindex de la source marquée « oui » (repli)", "SMc", lambda doc: doc + "\n<!-- registre muté en mémoire -->"),
    ("F236", "exemption des redirigées après le build retirée (sitemap du 11/12 liste la page fusionnée le 21/12)", "SMd", lambda doc: doc + "\n<!-- exemption retirée en mémoire -->"),
    ("F74", "ligne « garder » vers une autre cible que keywords.json", "Q1", m_req("freelance ia", "| `/services/consultant-ia-claude` |", "| `/services/automatisations` |")),
    ("F75", "volume d'une source remplacé par n.m.", "V", m_req("agence llm strasbourg", "| 140 |", "| n.m. |")),
    ("F76", "question de montant tranchée par Q25 ajoutée en section 7", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| montant | prix du sprint des landings | offres des LP (L7b) | « Quel montant de sprint afficher sur les landings ? » |\n| geste dans un compte |")),
    ("F77", "offres Anthropic ajoutées à l'accueil", "A:A-D9", lambda doc: remplacer(doc, "| 9 | Clôture | `footer-cta-band` |", "| 8 bis | Modèles | `offer-rail` | Offres Anthropic mises en avant sur l'accueil. |\n| 9 | Clôture | `footer-cta-band` |")),
    ("F78", "compte de « à distance » faux pour Toulouse", "A:A-D35", lambda doc: remplacer(doc, "« à distance » 16, 10 et 11 fois", "« à distance » 26, 10 et 11 fois")),
    ("F79", "organism Hero remis à l'accueil", "O", m_ligne("### 3.1 ", lambda l: l.startswith("| 1 | Accroche |"), "| `hero-home` |", "| organism Hero |")),
    ("F80", "exemption sans comportement", "O", lambda doc: remplacer(doc, "organism ContactForm (formulaire de `/contact`)", "organism ContactForm (présentation)")),
    ("F81", "requête principale inventée en colonne 2 de 2.6", "Q5", lambda doc: remplacer(doc, "| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » |", "| `/blog/questionnaire-securite-ia` | « questionnaire ia inventé » |")),
    ("F82", "compte des indexables de la section 0 faux", "C", lambda doc: remplacer(doc, "dont 359 indexables", "dont 358 indexables")),
    ("F83", "compte des requêtes en attente faux", "C", lambda doc: remplacer(doc, "158 ajoutées, dont 12 en attente", "158 ajoutées, dont 13 en attente")),
    ("F84", "fourchette des mini-outils présentée comme retenue", "A:A-D11", lambda doc: remplacer(doc, "le palier de 19 à 49 € est une proposition de Claude, pas un prix de Simon (« la fourchette de 19 à 49 € est une proposition de Claude, à fixer après mesure du coût réel », `25-reponses-simon-2026-12-07.md:49`)", "le palier de 19 à 49 € est retenu")),
    ("F85", "page protégée par requête suivie retirée de 2.6", "Q5", m_suppr("### 2.6 ", lambda l: l.startswith("| `/ressources/guides/claude-cowork` |"))),
    ("F87", "statut d'indexation de 1.3 contraire au registre", "P1", m_ligne("### 1.3 ", lambda l: l.startswith("| `/blog/questionnaire-securite-portail-achat` |"), "| oui |", "| inconnu |")),
    ("F86", "exception du couple « n8n prix » retirée", "Q8", m_suppr("### 2.6 ", lambda l: l.startswith("- exception top 10 `n8n prix`"))),
    ("F88", "raison vidée sur une ligne écartée de 6.3", "R", m_cellule("### 6.3 ", "| P05 M9 |", 3, "-")),
    ("F89", "lot inexistant dans la colonne Lot de 6.3", "X", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "P42")),
    ("F90", "nombre de deux chiffres faux sur sa ligne citée (88 → 87)", "CITE", lambda doc: remplacer(doc, "Le registre compte 88 types jamais utilisés sur 225", "Le registre compte 87 types jamais utilisés sur 225")),
    ("F207", "1.3 : magnet du silo à la place de la bande servie (claude-rgpd-pme)", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/claude-rgpd-pme` |"), "LEAD:kit-conformite-claude-entreprise", "LEAD:guide-achat-claude-pme")),
    ("F210", "1.3 : magnet du silo à la place du cta-final de ressource (roi-automatisation)", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/roi-automatisation` |"), "LEAD:calculateur-roi-ia", "LEAD:grille-taches-a-automatiser")),
    ("F237", "1.3 : magnet d'avant la PR #387 à la place du champ lead_magnet du JSON (agent-ia-definition)", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/agent-ia-definition` |"), "LEAD:grille-cadrage-agent-ia", "LEAD:grille-taches-a-automatiser")),
    ("F208", "L10 sans V0", "CY", lambda doc: re.sub(r"(?m)^\| L10 \| [^|]* \|", "| L10 | L0 |", doc, count=1)),
    ("F209", "annonce de la relance retirée de la bande de ressource (L7a)", "A:A-D40", lambda doc: remplacer(doc, "par ce lot, `lead-capture-band`, ", "par ce lot, ")),
    ("F91", "D23 retirée du lot L13", "A:A-D44", lambda doc: remplacer(doc, "(D23 de R1, tenue)", "(tenue)")),
    ("F178", "L13 recrée une page de classement", "A:A-D44", lambda doc: remplacer(doc, "L13 ne crée pas de page, et", "L13 crée une page, avec une grille publique, et")),
    ("F179", "couple à fragments remis sous le seuil en 2.6", "Q7", lambda doc: remplacer(doc, "- `/blog/mods-claude-code-securite-pme` :", "- `/blog/claude-pro-vs-team` : « claude pro vs team », 9, 2 impression(s)\n- `/blog/mods-claude-code-securite-pme` :")),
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
    ("F103", "ligne de 6.3 en « bloquée »", "R", m_cellule("### 6.3 ", "| P05 M9 |", 1, "bloquée")),
    ("F104", "libellé de 6.3 changé d'un caractère", "R", m_cellule("### 6.3 ", "| A03 « n8n templates » |", 0, "A03 « n8n template »")),
    ("F105", "lot inexistant en 6.3 (P9)", "R", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "P9")),
    ("F106", "page non cannibalisée ajoutée à 2.7", "K", m_apres("### 2.7 ", "| `/tarifs` |", "| `/contact` | « contact » | `/agence` (1 impression) | essai |")),
    ("F107", "autre page ajoutée à une ligne de 2.7", "K", m_ligne("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"), "`/tarifs/marketing-digital` (2 impressions)", "`/tarifs/marketing-digital` (2 impressions), `/contact` (1 impression)")),
    ("F108", "compte de l'en-tête 2.7 modifié (12 → 11)", "K", lambda doc: remplacer(doc, "### 2.7 Cannibalisation GSC, base W50 (12 pages)", "### 2.7 Cannibalisation GSC, base W50 (11 pages)")),
    ("F109", "page non désignée ajoutée à 2.8", "Z", m_apres("### 2.8 ", "| `/ressources/comparatifs/mistral-vs-claude-pme` |", "| `/contact` | 10 | 0 | P1 | essai |")),
    ("F110", "lot hors P1 à P5 en 2.8 (L1)", "Z", m_cellule("### 2.8 ", "| `/ressources/comparatifs/mistral-vs-claude-pme` |", 3, "L1")),
    ("F111", "ligne de 2.7 doublée avant la vraie (K1c, juge 8)", "K", m_avant("### 2.7 ", "| `/blog/n8n-c-est-quoi` |", "| `/blog/n8n-c-est-quoi` | « n8n c'est quoi » | `/contact`, `/agence` | inventé, lot P1 |")),
    ("F112", "ligne /tarifs de 2.7 doublée avant (K1, juge 8)", "K", m_avant("### 2.7 ", "| `/tarifs` |", "| `/tarifs` | « tarif agence ia » | `/contact` (9 impressions), `/agence` (3 impressions) | inventé |")),
    ("F113", "en-tête 2.7 à deux comptes (K2, juge 8)", "K", lambda doc: remplacer(doc, "### 2.7 Cannibalisation GSC, base W50 (12 pages)", "### 2.7 Cannibalisation GSC, base W50 (11 pages) (12 pages)")),
    ("F114", "ligne de 2.8 doublée avant, chiffres faux (Z1, juge 8)", "Z", m_avant("### 2.8 ", "| `/blog/connecter-claude-wordpress-shopify-mcp` |", "| `/blog/connecter-claude-wordpress-shopify-mcp` | 999 | 7 | P4 | inventé |")),
    ("F115", "seconde phrase de tranche en 2.8 (Z2, juge 8)", "Z", lambda doc: remplacer(doc, "Elle retient cinq pages ;", "Second relevé : tranche 1 à 3 : 99 pages, médiane 5 %, 7 pages sous la médiane hors pages protégées. Elle retient cinq pages ;")),
    ("F116", "recommandation retirée de 6.4", "R", m_suppr("### 6.4 ", lambda l: l.startswith("| K.10 Semrush SEO Writing Assistant |"))),
    ("F117", "statut « à vérifier » laissé en 6.4", "R", m_cellule("### 6.4 ", "| P04 §4.4 ", 1, "à vérifier")),
    ("F118", "ligne écartée de 6.4 sans source", "R", m_cellule("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", 3, "outil non utilisé")),
    ("F119", "lot inexistant en 6.4 (P9)", "R", m_cellule("### 6.4 ", "| P04 §4.4 ", 2, "P9")),
    ("F120", "juge 9, m1 : ligne de 6.4 sans barre en tête", "R:6.4 : ligne hors de la forme de tableau", m_apres("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", "K.10 Semrush SEO Writing Assistant | à faire | P99 | contradiction |")),
    ("F121", "juge 9, m3b : page de 2.7 sans barre en tête", "K:2.7 : ligne hors de la forme de tableau", m_apres("### 2.7 ", "| `/tarifs` |", "`/contact` | - | `/tarifs` | écart inventé, page non cannibalisée |")),
    ("F122", "juge 9, m4b : ligne de 2.7 doublée et indentée", "K:2.7 : ligne hors de la forme de tableau", m_apres("### 2.7 ", "| `/tarifs` |", "  | `/tarifs` | « tarif agence ia » | `/tarifs/marketing-digital` (2 impressions) | aucun traitement : `/tarifs` cède la requête |")),
    ("F123", "juge 9, m5 : page de 2.8 sans barre en tête", "Z:2.8 : ligne hors de la forme de tableau", m_apres("### 2.8 ", "| `/ressources/comparatifs/mistral-vs-claude-pme` |", "`/contact` | 999 | 0 | P1 | inventé |")),
    ("F124", "ligne de 2.7 détachée par une ligne vide", "K:2.7 : ligne hors de la forme de tableau", m_avant("### 2.7 ", "| `/blog/n8n-c-est-quoi` |", "")),
    ("F125", "ligne de 6.4 dans un commentaire HTML", "R:6.4 : titre ou table hors du rendu", lambda doc: remplacer(doc, ligne_de(doc, "### 6.4 ", lambda l: l.startswith("| P04 §26.3 5 articles")), "<!--\n" + ligne_de(doc, "### 6.4 ", lambda l: l.startswith("| P04 §26.3 5 articles")) + "\n-->")),
    ("F126", "route sans backticks ajoutée en 2.7", "K:2.7 : ligne hors de la forme de tableau", m_apres("### 2.7 ", "| `/tarifs` |", "| /contact | - | `/tarifs` (1 impression) | écart inventé |")),
    ("F127", "ligne « | Recommandation » au milieu de 6.4", "R:6.4 : Recommandation P99 hors des « à vérifier » de 31-", m_apres("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", "| Recommandation P99 | à faire | P99 | contradiction |")),
    ("F128", "ligne de séparation au milieu de 6.4", "R:6.4 : ligne hors de la forme de tableau", m_apres("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", "| --- | --- | --- | --- |")),
    ("F130", "juge 10, M1 : 6.3 conforme cachée, 6.3 visible faussée", "R:6.3 : titre ou table hors du rendu", m_cacher("### 6.3 ", lambda v: v.replace("| A01 « chatbot interne entreprise » | P1 |", "| A01 « chatbot interne entreprise » | P42 |").replace("| A03 « n8n templates » | L1, P3 |", "| A03 « n8n templates » | bloquée |"))),
    ("F131", "juge 10, M2 : 2.7 cachée, visible sans /tarifs, « 2.7. »", "K:2.7 : titre ou table hors du rendu", m_cacher("### 2.7 ", lambda v: re.sub(r"### 2\.7 (.*)\(12 pages\)", r"### 2.7. \1(11 pages)", sans_ligne(v, "| `/tarifs` |")))),
    ("F132", "juge 10, M3 : 2.8 cachée, visible faussée, « 2.8. »", "Z:2.8 : titre ou table hors du rendu", m_cacher("### 2.8 ", lambda v: v.replace("| 65 | 0 | P4 |", "| 56 | 3 | P9 |").replace("tranche 1 à 3 : 14 pages, médiane 0 %", "tranche 1 à 3 : 99 pages, médiane 50 %").replace("### 2.8 ", "### 2.8. "))),
    ("F133", "juge 10, M4 : table 6.4 dans <pre>", "R:6.4 : titre ou table hors du rendu", m_envelopper("\n| Recommandation (31-) | Statut | Lot |", "\n## 7.", "\n<pre>", "\n\n</pre>")),
    ("F134", "juge 10, M6 : 6.3 et 6.4 dans un commentaire", "R:6.3 : titre ou table hors du rendu", m_envelopper("\n### 6.3 ", "\n## 7.", "\n<!--", "\n\n-->")),
    ("F135", "table 2.8 en bloc de code indenté", "Z:2.8 : titre ou table hors du rendu", lambda doc: doc.replace(bloc(doc, "### 2.8 "), "\n".join(("    " + l if l.startswith("| ") else l) for l in bloc(doc, "### 2.8 ").split("\n")), 1)),
    ("F136", "<details> collé au titre de 6.4", "R:6.4 : titre ou table hors du rendu", m_envelopper("\n### 6.4 ", "\n## 7.", "\n<details>", "")),
    ("F137", "2.7 cachée, copie visible faussée sous un titre setext", "K:2.7 : titre ou table hors du rendu", m_cacher("### 2.7 ", lambda v: re.sub(r"### (2\.7 .*)\(12 pages\)", r"\1(11 pages)\n---", sans_ligne(v, "| `/tarifs` |")))),
    ("F138", "balise <span> non fermée collée au titre de 6.3", "R:6.3 : titre ou table hors du rendu", m_envelopper("\n### 6.3 ", "\n## 7.", "\n<span>", "")),
    ("F139", "bloc 2.8 dans un bloc de code clôturé", "Z:2.8 : titre ou table hors du rendu", m_envelopper("\n### 2.8 ", "\n## 3.", "\n" + "`" * 3, "\n" + "`" * 3)),
    ("F140", "juge 11, A : lot P7 caché en commentaire dans 6.2, cité en 6.3", "R:6.2 : titre ou table hors du rendu", m_lot_cache(lambda l: "\n\n<!--\n" + l + "\n-->\n")),
    ("F141", "juge 11, D : lot P7 caché en bloc de code dans 6.2", "R:6.2 : titre ou table hors du rendu", m_lot_cache(lambda l: "\n\n" + "`" * 3 + "text\n" + l + "\n" + "`" * 3 + "\n")),
    ("F142", "juge 11, B : ligne P3 de 6.2 déplacée en commentaire", "Z:6.2 : titre ou table hors du rendu", m_lot_deplace),
    ("F143", "juge 11, E : lot de 6.3 dans <span hidden>", "R:6.3 : balise HTML dans une cellule", m_ligne("### 6.3 ", lambda l: l.startswith("| A01 « chatbot interne entreprise » |"), "| P1 |", "| <span hidden>P1</span> |")),
    ("F144", "autre page de 2.7 dans <span hidden>", "K:2.7 : balise HTML dans une cellule", m_ligne("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"), "`/tarifs/marketing-digital`", "<span hidden>`/contact`</span> `/tarifs/marketing-digital`")),
    ("F145", "lot de 2.8 dans <span hidden>", "Z:2.8 : balise HTML dans une cellule", m_ligne("### 2.8 ", lambda l: l.startswith("| `/blog/connecter-claude-wordpress-shopify-mcp` |"), "| P4 |", "| <span hidden>P4</span> |")),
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
    ("F157", "juge 12, J12-1 : phrases de tranche dans un titre de lien, chiffres faux visibles", "Z:2.8 : nœud link titré dans un paragraphe", lambda doc: remplacer(doc, PHR_28, '[Base W50](#z "' + PHR_28[len("Base W50 : "):-1] + '") : ' + FAUX_28)),
    ("F158", "juge 12, J12-2 : phrases de tranche dans <span hidden>", "Z:2.8 : nœud html dans un paragraphe", lambda doc: remplacer(doc, PHR_28, "Base W50<span hidden> : " + PHR_28[len("Base W50 : "):-1] + "</span> : " + FAUX_28)),
    ("F159", "juge 12, J12-3 : 31- (copie), « à faire » sans barre en tête", "R:16 recommandations au lieu de 15", m_j12_31("")),
    ("F160", "juge 12, J12-4 : 31- (copie), « |P05 » collé", "R:16 recommandations au lieu de 15", m_j12_31("|")),
    ("F161", "juge 12, J12-5 : code à espaces « ` /contact ` » en 2.7", "K:/ : autres pages écrites ['/contact', '/services/agents-ia'] ≠ ['/services/agents-ia']", m_ligne("### 2.7 ", lambda l: l.startswith("| `/` |"), "`/services/agents-ia` (1 impression) |", "`/services/agents-ia` (1 impression), ` /contact ` |")),
    ("F162", "juge 12, J12-6 : source de 6.3 dans un titre de lien", "R:6.3 : nœud link titré dans une cellule lue", m_j12_6),
    ("F163", "nœud html (<span hidden>) dans une cellule de 6.3", "R:6.3 : nœud html dans une cellule lue", m_ligne("### 6.3 ", lambda l: l.startswith("| A01 « chatbot interne entreprise » |"), "| P1 |", "| <span hidden>P1</span> |")),
    ("F164", "nœud linkReference titré par sa définition en 6.4", "R:6.4 : nœud linkReference dans une cellule lue", m_def(m_cellule("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", 3, "[raison][r]"), '[r]: #q "Q38"')),
    ("F165", "nœud image en 6.4", "R:6.4 : nœud image dans une cellule lue", m_cellule("### 6.4 ", "| K.10 Semrush SEO Writing Assistant |", 3, "![Q38](#q)")),
    ("F166", "nœud imageReference en 6.2", "R:6.2 : nœud imageReference dans une cellule lue", m_def(m_ligne("### 6.2 ", lambda l: l.startswith("| P5 |"), "| P5 |", "| P5 ![P7][i] |"), "[i]: #i")),
    ("F167", "nœud delete en 2.7", "K:2.7 : nœud delete dans une cellule lue", m_ligne("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"), "`/tarifs/marketing-digital`", "~~`/contact`~~ `/tarifs/marketing-digital`")),
    ("F168", "lien titré dans la requête principale de 1.3", "K:1.3 : nœud link titré dans une cellule lue", m_ligne("### 1.3 ", lambda l: l.startswith("| `/tarifs` |"), "| « tarif agence ia » |", '| [« tarif agence ia »](#t "agence ia") |')),
    ("F169", "nœud footnoteReference en 2.8", "Z:2.8 : nœud footnoteReference dans une cellule lue", m_def(m_ligne("### 2.8 ", lambda l: l.startswith("| `/blog/connecter-claude-wordpress-shopify-mcp` |"), "| P4 |", "| P4[^n] |"), "[^n]: P9")),
    ("F170", "seconde table 2.7 dans une citation", "K:2.7 : 2 tables dans l'arbre GFM au lieu d'une", lambda doc: remplacer(doc, "\n### 2.8 ", "\n> | Page | Requête | Autres pages | Traitement |\n> | --- | --- | --- | --- |\n> | `/contact` | - | `/tarifs` | inventé |\n\n### 2.8 ")),
    ("F171", "second titre 6.2 dans une citation", "Z:6.2 : titre absent, multiple ou hors libellé dans l'arbre GFM", lambda doc: remplacer(doc, "\n### 6.3 ", "\n> ### 6.2 Lots\n\n### 6.3 ")),
    ("F172", "31- (copie) : statut dans un lien titré", "R:31- : nœud link titré dans une cellule lue", m_source("31-", lambda x: x.replace("| faite | R2 J7 (#235) |", '| [faite](#x "à faire") | R2 J7 (#235) |', 1))),
    ("F173", "30- §4 (copie) : indexation dans un lien titré", "Z:30- §4 : nœud link titré dans une cellule lue", m_source("30- §4", lambda x: x.replace("| `/tarifs` | p:tarifs.astro | oui |", '| `/tarifs` | p:tarifs.astro | [oui](#x "non") |', 1))),
    ("F177", "juge 10, M5 : seconde phrase de tranche, majuscule en tête", "Z:tranche 1 à 3 : 2 phrases au lieu d'une", lambda doc: remplacer(doc, "Restent deux pages, chacune rattachée à son lot.", "Restent deux pages, chacune rattachée à son lot. Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.")),
    ("F180", "juge 13, J13-1 : phrases de tranche dans une note jamais appelée", "Z:2.8 : nœud footnoteDefinition dans la section", lambda doc: remplacer(remplacer(doc, PHR_28, "Base W50 : positions 1 à 3, 9 pages, médiane 4 % ; positions 4 à 10, 61 pages, médiane 2 % ; positions 11 à 20, 20 pages, médiane 1 %."), "\n\n| Page | Impressions W50", "\n\n[^t]: " + PHR_28 + "\n\n| Page | Impressions W50")),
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
    ("F196", "juge 13, J13-1 sans note : chiffres faux visibles sans le mot « tranche »", "Z:2.8 : chiffre de tranche hors des trois phrases (« 9 pages »)", lambda doc: remplacer(doc, PHR_28, PHR_28 + " Base W50 : positions 1 à 3, 9 pages, médiane 4 % ; positions 4 à 10, 61 pages, médiane 2 % ; positions 11 à 20, 20 pages, médiane 1 %.")),
    ("F197", "seconde phrase de tranche dans un titre de niveau 4 de 2.8", "Z:2.8 : nœud heading à la racine de la section", lambda doc: remplacer(doc, SECONDE, SECONDE + "\n\n#### Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.\n")),
    ("F198", "seconde phrase de tranche dans une liste de 2.8", "Z:2.8 : nœud list à la racine de la section", lambda doc: remplacer(doc, SECONDE, SECONDE + "\n\n- Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.\n")),
    ("F199", "seconde phrase de tranche dans une citation de 2.8", "Z:2.8 : nœud blockquote à la racine de la section", lambda doc: remplacer(doc, SECONDE, SECONDE + "\n\n> Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.\n")),
    ("F200", "seconde phrase de tranche dans un bloc de code de 2.8", "Z:2.8 : nœud code à la racine de la section", lambda doc: remplacer(doc, SECONDE, SECONDE + "\n\n    Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées.\n")),
    ("F201", "seconde phrase de tranche dans la cellule Moyen de 2.8", "Z:tranche 1 à 3 : 2 phrases au lieu d'une", lambda doc: (lambda l: remplacer(doc, l, l[:-2] + " Tranche 1 à 3 : 40 pages, médiane 12,5 %, 9 pages sous la médiane hors pages protégées. |"))(ligne_de(doc, "### 2.8 ", lambda l: l.startswith("| `")))),
    ("F202", "juge 14, J14-1 : « la médiane vaut 0,05 » hors des phrases", "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« médiane vaut 0,05 »)", lambda doc: remplacer(doc, "la médiane est nulle dans les trois tranches", "la médiane vaut 0,05 dans les trois tranches")),
    ("F203", "juge 14, J14-2 : paragraphe chiffré après une phrase de tranche sans point", "Z:2.8 : chiffre de tranche hors des trois phrases (« 9 pages »)", lambda doc: remplacer(doc, "0 page sous la médiane hors pages protégées. Avec 73 clics", "0 page sous la médiane hors pages protégées\n\n9 pages sous une médiane de 4 %. Avec 73 clics")),
    ("F204", "juge 14, J14-3 : « 9 URL sous la médiane » hors des phrases", "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« 9 URL sous »)", lambda doc: remplacer(doc, SECONDE, SECONDE[:-1] + ", sur 9 URL sous la médiane.")),
    ("F205", "juge 14, J14-4 : Q99 cachée dans 25- (copie) par <span hidden>", "R:25- : nœud html dans la source", lambda doc: (remplacer(doc, "| P05 M9 | écartée | Ahrefs | Ahrefs non fourni (Q38) :", "| P05 M9 | écartée | Ahrefs | Ahrefs non fourni (Q99) :"), {**SOURCES, "25-": (SOURCES["25-"][0].replace("- Q38 accès :", "- Q38 accès <span hidden>Q99</span> :", 1), ())})),
    ("F206", "seuil chiffré sous un autre nom hors des phrases", "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« seuil, 12 »)", lambda doc: remplacer(doc, SECONDE, SECONDE + " Au seuil, 12 adresses.")),
    ("F195", "phrase de tranche hors des trois", "Z:phrase de tranche 1 à 4 hors des trois tranches", lambda doc: remplacer(doc, SECONDE, SECONDE + " Tranche 1 à 4 : 9 pages.")),
    ("F174", "analyseur GFM introuvable (R)", "R:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F175", "analyseur GFM introuvable (K)", "K:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F176", "analyseur GFM introuvable (Z)", "Z:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F129", "en-tête de 6.4 remplacé par une ligne de données", "R:6.4 : ligne hors de la forme de tableau", m_ligne("### 6.4 ", lambda l: l.startswith("| Recommandation (31-) |"), "| Recommandation (31-) | Statut | Lot | Action, preuve ou raison |", "| K.10 Semrush SEO Writing Assistant | à faire | P99 | contradiction |")),
    ("F95", "critère de design (21) visé par un lot L", "CY", lambda doc: remplacer(doc, "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 |", "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17, 21 |")),
    ("F211", "maquette billet-v11 retirée de 29- §13 (copie)", "MQ:2.14 : maquette billet-v11 absente de 29- §13", m_source("29- §13", lambda x: x.replace("| billet-v11 |", "| |", 1))),
    ("F212", "lien du canevas Marque changé dans 29- §13 (copie)", "MQ:2.21 : lien du canevas de agence-v4 absent", m_source("29- §13", lambda x: x.replace("| https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq |", "| https://claude.ai/artifact/AutreCanevas000000000 |", 1))),
    ("F213", "about-story-split remis dans la cible de 2.21 (33-, copie)", "MQ:33- l.518 : about-story-split retiré", m_source("33-", lambda x: x.replace("histoire et équipe portées depuis la maquette agence-v4", "`about-story-split` et équipe portées depuis la maquette agence-v4", 1))),
    ("F214", "« DS Studio » remis dans le titre du §3 de 33- (copie)", "MQ:33- l.594 : outillage retiré cité", m_source("33-", lambda x: x.replace("## 3. Ce qui manque aux composants : tâches DS et maquettes", "## 3. Ce qui manque au catalogue : tâches DS Studio et maquettes", 1))),
    ("F215", "page témoin /agence retirée de la ligne V11 (33-, copie)", "MQ:2.21 : témoin /agence absent de la ligne V11", m_source("33-", lambda x: x.replace("| `/ressources`, `/agence`, `/equipe/simon-beros` (témoins L7e)", "| `/ressources`, `/equipe/simon-beros` (témoins L7e)", 1))),
    ("F216", "maquette auteur-v5 retirée de l'index 2.0 (33-, copie)", "MQ:maquette auteur-v5 rattachée à aucun type", m_source("33-", lambda x: x.replace("| auteur-v5, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF |", "| aucune maquette validée au 12/12 |", 1))),
    ("F217", "type de l'index 2.0 sans maquette ni « aucune » (fichier non routé, 33-, copie)", "MQ:2.28 : ni maquette ni « aucune »", m_source("33-", lambda x: x.replace("| aucune : non servi | rien", "| à voir | rien", 1))),
    ("F218", "tiret cadratin dans 29- §13 (copie)", "MQ:33- ou 29- §13 : tiret cadratin", m_source("29- §13", lambda x: x.replace("Décision d'orchestration du 12/12,", "Décision d'orchestration du 12/12 \u2014", 1))),
    ("F219", "A-D30 : « restent au catalogue » remis dans 3.17", "A:A-D30", lambda doc: remplacer(doc, "les types qu'aucune page n'emploie sont retirés au fil des portages (« Rendu conservé »", "les autres restent au catalogue sans emploi prévu, et les types qu'aucune page n'emploie sont retirés au fil des portages (« Rendu conservé »")),
    ("F235", "ligne vide au milieu d'une table de 33-", "TB:33- : table « DS17 Lecture guidée de la répo » : deuxième ligne sans séparateur", m_source("33-", lambda x: x.replace("\n| DS17 Lecture guidée", "\n\n| DS17 Lecture guidée", 1))),
    ("F229", "cluster retiré de la colonne des clusters de 8.3", "CO:8.3 : cluster villes de keywords.json absent de la colonne des clusters", lambda doc: remplacer(doc, "`villes` (15), ", "")),
    ("F230", "cellule de trop dans une ligne de 3.16 (32-)", "TB:32- : table « Rôle » : ligne « Sommaire cliquable » a 6 cellules pour 5", lambda doc: remplacer(doc, "| `hero-summary-rail` | L9a | guide-v6 |", "| `hero-summary-rail` | L9a | guide-v6 | en trop |")),
    ("F231", "cellule de trop dans une ligne de lot de 33-", "TB:33- : table « Lot » : ligne « V2 » a 7 cellules pour 6", m_source("33-", lambda x: x.replace("\n| V2 | V1, #344", "\n| V2 | en trop | V1, #344", 1))),
    ("F232", "cellule manquante dans une ligne de 3.16 (32-)", "TB:32- : table « Rôle » : ligne « Coût interactif » a 4 cellules pour 5", lambda doc: remplacer(doc, "| `cost-already-paid` | L9f | landing-v5, tarifs-v9 |", "| `cost-already-paid` | landing-v5, tarifs-v9 |")),
    ("F233", "title de la page à créer de 1.4 allongé", "CO:1.4 : title de /modeles-ia de 62 caractères (60 au plus)", lambda doc: remplacer(doc, "| Modèles d'IA en entreprise : texte, image, vidéo, voix |", "| Modèles d'IA en entreprise : texte, image, vidéo, voix et sons |")),
    ("F234", "page à créer de 1.4 déjà au registre", "CO:1.4 : /tarifs est déjà au registre", lambda doc: remplacer(doc, "| `/modeles-ia` | billet de blog (modèle essay", "| `/tarifs` | billet de blog (modèle essay")),
    ("F220", "entrée du calendrier inexistante en 8.2", "CO:8.2 : entrée idee-zapier-erreurs-fantome absente du calendrier ou déjà traitée", lambda doc: remplacer(doc, "`idee-zapier-erreurs-etapes-ia`", "`idee-zapier-erreurs-fantome`")),
    ("F221", "lead magnet inventé en 8.2", "CO:8.2 : lead magnet grille-fantome absent de LEAD_MAGNETS", lambda doc: remplacer(doc, "| `grille-taches-a-automatiser` | calendrier, planifié 2027-W01 ; aucun billet", "| `grille-fantome` | calendrier, planifié 2027-W01 ; aucun billet")),
    ("F222", "silo inventé en 8.2", "CO:8.2 : silo automatisme absent de SILOS", lambda doc: remplacer(doc, "| 1 | automatisation | automatisation | `idee-zapier", "| 1 | automatisme | automatisation | `idee-zapier")),
    ("F223", "requête de la table 2.2 reprise par un article de 8.2", "CO:8.2 : idee-zapier-erreurs-etapes-ia : requête « n8n prix » déjà dans la table 2.2", lambda doc: remplacer(doc, "| `zapier gestion des erreurs` |", "| `n8n prix` |")),
    ("F224", "ligne du silo agents retirée de 8.2", "CO:8.2 : silo agents sans article", lambda doc: re.sub(r"\n\| 4 \| agents \|[^\n]*", "", doc, count=1)),
    ("F225", "nombre de contenus du silo claude faux en 8.3", "CO:8.3 : claude : 73 contenus et 44 sans champ écrits, 74 et 44 mesurés", lambda doc: remplacer(doc, "| claude | 74 | 44 |", "| claude | 73 | 44 |")),
    ("F226", "rang d'une entrée planifiée changé en 8.2", "CO:8.2 : rang 3 pour une entrée planifié (idee-impulsion-ia-2027-dialogue-social)", lambda doc: remplacer(doc, "| 1 | formation | formation | `idee-impulsion", "| 3 | formation | formation | `idee-impulsion")),
    ("F227", "nombre de lignes annoncé en 8.2 faux", "CO:8.2 : 26 lignes annoncées, 25 écrites", lambda doc: remplacer(doc, "### 8.2 Articles à publier (25 lignes)", "### 8.2 Articles à publier (26 lignes)")),
    ("F238", "lead magnet d'une ligne de 8.2 qui n'est pas celui de son silo", "CO:8.2 : idee-aides-regionales-diagnostic-ia : lead magnet charte-ia-entreprise ≠ celui du silo conseil (diagnostic-maturite-ia)", lambda doc: re.sub(r"(\| `idee-aides-regionales-diagnostic-ia` \|[^\n]*?\| )`diagnostic-maturite-ia`( \|)", r"\1`charte-ia-entreprise`\2", doc, count=1)),
    ("F239", "nombre de contenus à autre clé faux en 8.3", "CO:8.3 : agents : 18 contenus avec une autre clé écrits, 19 mesurés", lambda doc: remplacer(doc, "| `grille-cadrage-agent-ia` | oui, PDF | 19 |", "| `grille-cadrage-agent-ia` | oui, PDF | 18 |")),
    ("F240", "pièce jointe d'un silo écrite fausse en 8.3", "CO:8.3 : agents : pièce jointe « non (outil en ligne) » ≠ attachments de grille-cadrage-agent-ia (oui)", lambda doc: remplacer(doc, "| `grille-cadrage-agent-ia` | oui, PDF | 19 |", "| `grille-cadrage-agent-ia` | non (outil en ligne) | 19 |")),
    ("F241", "compte des contenus sans champ faux dans la lecture de 8.3", "CO:8.3 : « 68 des 232 contenus n'ont pas de champ » ≠ 67 des 232 mesurés", lambda doc: remplacer(doc, "67 des 232 contenus n'ont pas de champ", "68 des 232 contenus n'ont pas de champ")),
    ("F228", "nombre de requêtes d'un cluster faux en 8.3", "CO:8.3 : claude : cluster claude écrit 113 requêtes, 114 mesurées", lambda doc: remplacer(doc, "`claude` (114)", "`claude` (113)")),
    ("F242", "juge 18, F : citation de code décalée d'une ligne dans 32- (package.json:28 → :27)", "CODE", lambda doc: remplacer(doc, "(`package.json:28` et `package.json:48`,", "(`package.json:27` et `package.json:48`,")),
    ("F243", "juge 18, F : citation de code décalée dans 29- (package.json:48 → :49)", "CODE", m_source("29-", lambda x: x.replace("(`package.json:28`, `package.json:48`)", "(`package.json:28`, `package.json:49`)", 1))),
    ("F244", "juge 18, F : citation de code décalée dans 30- (astro.config.mjs:132 → :160)", "CODE", m_source("30-", lambda x: x.replace("`astro.config.mjs:132` déclare", "`astro.config.mjs:160` déclare", 1))),
    ("F245", "juge 18, F : citation de code décalée dans 33- (a-la-une.ts:16 → :30)", "CODE", m_source("33-", lambda x: x.replace("`groups`, `src/data/a-la-une.ts:16`", "`groups`, `src/data/a-la-une.ts:30`", 1))),
    ("F246", "juge 18, F : renvoi « `30-`:125 » mal formé, lu par aucune aide", "CODE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nVoir `30-`:125.\n\n## 1. Carte du funnel")),
    ("F247", "juge 18, F : fichier cité absent sans dire qu'il est supprimé", "CODE", m_source("30-", lambda x: x.replace(", fichier supprimé par la PR #384 le 12/12 ; ligne citée telle qu'au 11/12", "", 1))),
    ("F248", "juge 18, F : nom de fichier nu qui désigne plusieurs fichiers", "CODE", m_source("33-", lambda x: x.replace("`src/sections/hero-home/Component.astro:2-5`", "`Component.astro:2-5`", 1))),
    ("F249", "juge 18, F : compte de l'index 2.0 de 33- différent du registre (billets 123 → 115)", "C33", m_source("33-", lambda x: x.replace("| 2.14 | billet de blog | 123 |", "| 2.14 | billet de blog | 115 |", 1))),
    ("F250", "juge 18, F : compte daté du 22/12 faux dans 33- (417 routes → 396)", "C33", m_source("33-", lambda x: x.replace("des 417 routes du registre au 22/12/2026", "des 396 routes du registre au 22/12/2026", 1))),
    ("F251", "juge 18, F : compte de la section 0 de 32- faux (45 non servies → 44)", "C33", lambda doc: remplacer(doc, "359 indexables et 45 non servies ; 607", "359 indexables et 44 non servies ; 607")),
    ("F252", "juge 18, F : compte sans date de mesure dans 29- (377 routes, date retirée)", "C33", m_source("29-", lambda x: x.replace("sitemap servi : au 11/12, `site-pages.generated.ts` liste 377 routes (blog 133", "sitemap servi : `site-pages.generated.ts` liste 377 routes (blog 133", 1))),
    ("F253", "juge 18, A : L14 ne dépend plus de L15", "CY", lambda doc: remplacer(doc, "| L14 | L0, V1, L7e, L8, L15 |", "| L14 | L0, V1, L7e, L8 |")),
    ("F254", "juge 18, A : L15 dépend de L14 (cycle)", "CY", lambda doc: remplacer(doc, "| L15 | L0, V0, V1, L3 |", "| L15 | L0, V0, V1, L3, L14 |")),
    ("F255", "juge 18, A : L14 sans paire dans 6.1", "CY", lambda doc: remplacer(doc, "| L14 | V1 |\n", "")),
    ("F256", "juge 18, E : semaine de l'entrée w52 fausse dans la coordination de 6.1", "CO", lambda doc: remplacer(doc, "semaine 2026-W53, croise P3", "semaine 2026-W52, croise P3")),
    ("F257", "juge 18, E : lot P de la coordination absent de 6.2", "CO", lambda doc: remplacer(doc, "semaine 2027-W01, croise P1 (la page de service) et P4", "semaine 2027-W01, croise P9 (la page de service) et P4")),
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
    ("T3", "lot d'une page de 2.8 changé (P4 → P3)", "Z", m_cellule("### 2.8 ", "| `/blog/connecter-claude-wordpress-shopify-mcp` |", 3, "P3")),
    ("T4", "deux lignes de 2.8 permutées", "Z", permuter("### 2.8 ", "| `/blog/connecter-claude-wordpress-shopify-mcp` |", "| `/ressources/comparatifs/mistral-vs-claude-pme` |")),
    ("T5", "source Q38 remplacée par sa ligne de 25-", "R", m_ligne("### 6.3 ", lambda l: l.startswith("| K.9 S64"), "(Q38)", "(`25-reponses-simon-2026-12-07.md:44`)")),
    ("T6", "second lot ajouté à une ligne de 6.3", "R", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "L1, P1")),
    ("T7", "deux lignes de 6.4 permutées", "R", permuter("### 6.4 ", "| P05 « formation ia dirigeant » |", "| P05 D17 application mobile |")),
    ("T8", "phrase ajoutée après la table 2.7", "K", m_apres("### 2.7 ", "| `/tarifs` |", "\nPhrase ajoutée après la table, séparée par une ligne vide.")),
    ("T10", "commentaire HTML fermé avant le titre de 2.7", "K", m_envelopper("\n### 2.7 ", "\n### 2.8 ", "\n<!-- note de relecture -->\n", "")),
    ("T11", "deux lignes de 6.2 permutées", "R", permuter("### 6.2 ", "| L10 |", "| L11 |")),
    ("T12", "code à chevrons entre backticks dans une note de 1.3", "K", m_cellule("### 1.3 ", "| `/tarifs` |", 6, "gabarit `src/pages/<route>.astro`")),
    ("T13", "source de 6.3 en lien sans titre", "R", m_ligne("### 6.3 ", (lambda l: l.startswith("| ") and len(cellules(l)) > 3 and cellules(l)[1] == "écartée"), "(Q38", "([Q38](#q38)")),
    ("T14", "note appelée hors des sections lues (6.1)", "R", lambda doc: remplacer(doc, "\n### 6.2 ", "\nNote de relecture.[^v]\n\n[^v]: relue le 12/12.\n\n### 6.2 ")),
    ("T15", "deux lignes de 8.2 permutées", "CO", permuter("### 8.2 ", "| 2 | donnees |", "| 2 | web |")),
    ("T9", "ligne de séparation de 6.4 alignée", "R", lambda doc: doc[:doc.index("| --- | --- | --- | --- |", doc.index("\n### 6.4 "))] + "| :--- | --- | --- | ---: |" + doc[doc.index("| --- | --- | --- | --- |", doc.index("\n### 6.4 ")) + len("| --- | --- | --- | --- |"):]),
]
INSTRUMENTS = ("R", "K", "Z")
if __name__ == "__main__":
    echecs = 0
    fn = dict((i, f) for i, _, f in CONTROLES)
    def _run(d):
        c = rejouer(d)
        return [f"commande : code {c}"] if c != 0 else []
    fn["RUN"] = _run
    OUI = {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui")}
    fn["SMa"] = lambda d: SM(d, oui=OUI - {"/ressources/guides/ia-image-entreprise"})
    fn["SMb"] = lambda d: SM(d, oui=OUI - {"/ressources/guides/ia-image-entreprise"}, repli=True)
    fn["SMc"] = lambda d: SM(d, oui=OUI | {"/demonstrations/site-web-intelligent"}, repli=True)
    fn["SMd"] = lambda d: SM(d, apres_build=set())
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
                rouge = (ident in e) if ident else bool(e)
                return ("ok", rouge, f"{i:3} {lib:44} → {vise:8} {'rougit' if rouge else 'RESTE VERT'}{(' : ' + str(ident or e[0])[:66]) if rouge else ''}")
            i, lib, ctrl, mut = TEMOINS[it[1]]
            d2 = mut(DOC)
            e = fn[ctrl](d2) if d2 != DOC else ["texte inchangé"]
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

Sorties du 22/12/2026 :

<!-- sorties:debut -->
```text
Instruments (critères 4, 22, 23) :
R   15 + 20 recommandations, statut sourcé     OK
K   2.7 : cannibalisation GSC W50 recalculée   OK
Z   2.8 : CTR par tranche et pages désignées W50 OK
F16 recommandation retirée du rattachement       → R        rougit : A01 / A08 K.3.2 « agent ia gratuit »
F88 raison vidée sur une ligne écartée de 6.3    → R        rougit : P05 M9 : écartée sans raison sourcée
F92 page cannibalisée retirée de 2.7             → K        rougit : /tarifs cannibalisée, absente de 2.7
F93 compte de la tranche 4 à 10 modifié          → Z        rougit : tranche 4 à 10 : 100 pages, médiane 0.0 %, 0 sous la médiane mesur
F96 page désignée retirée de 2.8                 → Z        rougit : /ressources/comparatifs/mistral-vs-claude-pme désignée, absente de
F97 impressions d'une page désignée modifiées (65 → 56) → Z        rougit : /blog/connecter-claude-wordpress-shopify-mcp : 56 impressions et 0
F102 raison sourcée par une question absente de 25- (Q999) → R        rougit : P05 M9 : écartée sans raison sourcée
F103 ligne de 6.3 en « bloquée »                  → R        rougit : P05 M9 : statut 'bloquée'
F104 libellé de 6.3 changé d'un caractère         → R        rougit : A03 « n8n templates »
F105 lot inexistant en 6.3 (P9)                   → R        rougit : A01 « chatbot interne entreprise » : statut 'P9'
F106 page non cannibalisée ajoutée à 2.7          → K        rougit : /contact en 2.7, non cannibalisée
F107 autre page ajoutée à une ligne de 2.7        → K        rougit : /tarifs : autres pages écrites ['/contact', '/tarifs/marketing-dig
F108 compte de l'en-tête 2.7 modifié (12 → 11)    → K        rougit : compte de l'en-tête 2.7 (12 mesurées)
F109 page non désignée ajoutée à 2.8              → Z        rougit : /contact en 2.8, non désignée
F110 lot hors P1 à P5 en 2.8 (L1)                 → Z        rougit : /ressources/comparatifs/mistral-vs-claude-pme : lot 'L1'
F111 ligne de 2.7 doublée avant la vraie (K1c, juge 8) → K        rougit : /blog/n8n-c-est-quoi écrite 2 fois en 2.7
F112 ligne /tarifs de 2.7 doublée avant (K1, juge 8) → K        rougit : /tarifs écrite 2 fois en 2.7
F113 en-tête 2.7 à deux comptes (K2, juge 8)      → K        rougit : 2.7 : titre ou table hors du rendu
F114 ligne de 2.8 doublée avant, chiffres faux (Z1, juge 8) → Z        rougit : /blog/connecter-claude-wordpress-shopify-mcp écrite 2 fois en 2.8
F115 seconde phrase de tranche en 2.8 (Z2, juge 8) → Z        rougit : tranche 1 à 3 : 2 phrases au lieu d'une
F116 recommandation retirée de 6.4                → R        rougit : 6.4 : K.10 Semrush SEO Writing Assistant écrite 0 fois
F117 statut « à vérifier » laissé en 6.4          → R        rougit : 6.4 : P04 §4.4 31 erreurs 5xx (Ahrefs) : statut 'à vérifier' sans 
F118 ligne écartée de 6.4 sans source             → R        rougit : 6.4 : K.10 Semrush SEO Writing Assistant : statut 'écartée' sans p
F119 lot inexistant en 6.4 (P9)                   → R        rougit : 6.4 : P04 §4.4 31 erreurs 5xx (Ahrefs) : statut 'à faire' sans pre
F120 juge 9, m1 : ligne de 6.4 sans barre en tête → R:6.4 : ligne hors de la forme de tableau rougit : 6.4 : ligne hors de la forme de tableau
F121 juge 9, m3b : page de 2.7 sans barre en tête → K:2.7 : ligne hors de la forme de tableau rougit : 2.7 : ligne hors de la forme de tableau
F122 juge 9, m4b : ligne de 2.7 doublée et indentée → K:2.7 : ligne hors de la forme de tableau rougit : 2.7 : ligne hors de la forme de tableau
F123 juge 9, m5 : page de 2.8 sans barre en tête  → Z:2.8 : ligne hors de la forme de tableau rougit : 2.8 : ligne hors de la forme de tableau
F124 ligne de 2.7 détachée par une ligne vide     → K:2.7 : ligne hors de la forme de tableau rougit : 2.7 : ligne hors de la forme de tableau
F125 ligne de 6.4 dans un commentaire HTML        → R:6.4 : titre ou table hors du rendu rougit : 6.4 : titre ou table hors du rendu
F126 route sans backticks ajoutée en 2.7          → K:2.7 : ligne hors de la forme de tableau rougit : 2.7 : ligne hors de la forme de tableau
F127 ligne « | Recommandation » au milieu de 6.4  → R:6.4 : Recommandation P99 hors des « à vérifier » de 31- rougit : 6.4 : Recommandation P99 hors des « à vérifier » de 31-
F128 ligne de séparation au milieu de 6.4         → R:6.4 : ligne hors de la forme de tableau rougit : 6.4 : ligne hors de la forme de tableau
F130 juge 10, M1 : 6.3 conforme cachée, 6.3 visible faussée → R:6.3 : titre ou table hors du rendu rougit : 6.3 : titre ou table hors du rendu
F131 juge 10, M2 : 2.7 cachée, visible sans /tarifs, « 2.7. » → K:2.7 : titre ou table hors du rendu rougit : 2.7 : titre ou table hors du rendu
F132 juge 10, M3 : 2.8 cachée, visible faussée, « 2.8. » → Z:2.8 : titre ou table hors du rendu rougit : 2.8 : titre ou table hors du rendu
F133 juge 10, M4 : table 6.4 dans <pre>           → R:6.4 : titre ou table hors du rendu rougit : 6.4 : titre ou table hors du rendu
F134 juge 10, M6 : 6.3 et 6.4 dans un commentaire → R:6.3 : titre ou table hors du rendu rougit : 6.3 : titre ou table hors du rendu
F135 table 2.8 en bloc de code indenté            → Z:2.8 : titre ou table hors du rendu rougit : 2.8 : titre ou table hors du rendu
F136 <details> collé au titre de 6.4              → R:6.4 : titre ou table hors du rendu rougit : 6.4 : titre ou table hors du rendu
F137 2.7 cachée, copie visible faussée sous un titre setext → K:2.7 : titre ou table hors du rendu rougit : 2.7 : titre ou table hors du rendu
F138 balise <span> non fermée collée au titre de 6.3 → R:6.3 : titre ou table hors du rendu rougit : 6.3 : titre ou table hors du rendu
F139 bloc 2.8 dans un bloc de code clôturé        → Z:2.8 : titre ou table hors du rendu rougit : 2.8 : titre ou table hors du rendu
F140 juge 11, A : lot P7 caché en commentaire dans 6.2, cité en 6.3 → R:6.2 : titre ou table hors du rendu rougit : 6.2 : titre ou table hors du rendu
F141 juge 11, D : lot P7 caché en bloc de code dans 6.2 → R:6.2 : titre ou table hors du rendu rougit : 6.2 : titre ou table hors du rendu
F142 juge 11, B : ligne P3 de 6.2 déplacée en commentaire → Z:6.2 : titre ou table hors du rendu rougit : 6.2 : titre ou table hors du rendu
F143 juge 11, E : lot de 6.3 dans <span hidden>   → R:6.3 : balise HTML dans une cellule rougit : 6.3 : balise HTML dans une cellule
F144 autre page de 2.7 dans <span hidden>         → K:2.7 : balise HTML dans une cellule rougit : 2.7 : balise HTML dans une cellule
F145 lot de 2.8 dans <span hidden>                → Z:2.8 : balise HTML dans une cellule rougit : 2.8 : balise HTML dans une cellule
F146 ligne de 1.3 dans un commentaire HTML        → K:1.3 : titre ou table hors du rendu rougit : 1.3 : titre ou table hors du rendu
F147 requête principale de 1.3 dans <span hidden> → K:1.3 : balise HTML dans une cellule rougit : 1.3 : balise HTML dans une cellule
F148 lot de 6.2 dans <span hidden>                → R:6.2 : balise HTML dans une cellule rougit : 6.2 : balise HTML dans une cellule
F149 </details> de 1.3 collé au titre suivant     → K:1.3 : titre ou table hors du rendu rougit : 1.3 : titre ou table hors du rendu
F150 31- (copie) : ligne « à faire » en commentaire → R:31- : texte hors du rendu rougit : 31- : texte hors du rendu
F151 31- (copie) : statut dans une balise         → R:31- : balise HTML dans une cellule rougit : 31- : balise HTML dans une cellule
F152 25- (copie) : ligne de Q38 en commentaire    → R:25- : texte hors du rendu rougit : 25- : texte hors du rendu
F153 30- §4 (copie) : ligne de page en commentaire → K:30- §4 : texte hors du rendu rougit : 30- §4 : texte hors du rendu
F154 30- §4 (copie) : indexation dans une balise  → Z:30- §4 : balise HTML dans une cellule rougit : 30- §4 : balise HTML dans une cellule
F155 route sans backticks ajoutée en 1.3          → K:1.3 : ligne hors de la forme de tableau rougit : 1.3 : ligne hors de la forme de tableau
F156 ligne de 6.2 sans barre en tête              → Z:6.2 : ligne hors de la forme de tableau rougit : 6.2 : ligne hors de la forme de tableau
F157 juge 12, J12-1 : phrases de tranche dans un titre de lien, chiffres faux visibles → Z:2.8 : nœud link titré dans un paragraphe rougit : 2.8 : nœud link titré dans un paragraphe
F158 juge 12, J12-2 : phrases de tranche dans <span hidden> → Z:2.8 : nœud html dans un paragraphe rougit : 2.8 : nœud html dans un paragraphe
F159 juge 12, J12-3 : 31- (copie), « à faire » sans barre en tête → R:16 recommandations au lieu de 15 rougit : 16 recommandations au lieu de 15
F160 juge 12, J12-4 : 31- (copie), « |P05 » collé → R:16 recommandations au lieu de 15 rougit : 16 recommandations au lieu de 15
F161 juge 12, J12-5 : code à espaces « ` /contact ` » en 2.7 → K:/ : autres pages écrites ['/contact', '/services/agents-ia'] ≠ ['/services/agents-ia'] rougit : / : autres pages écrites ['/contact', '/services/agents-ia'] ≠ ['/
F162 juge 12, J12-6 : source de 6.3 dans un titre de lien → R:6.3 : nœud link titré dans une cellule lue rougit : 6.3 : nœud link titré dans une cellule lue
F163 nœud html (<span hidden>) dans une cellule de 6.3 → R:6.3 : nœud html dans une cellule lue rougit : 6.3 : nœud html dans une cellule lue
F164 nœud linkReference titré par sa définition en 6.4 → R:6.4 : nœud linkReference dans une cellule lue rougit : 6.4 : nœud linkReference dans une cellule lue
F165 nœud image en 6.4                            → R:6.4 : nœud image dans une cellule lue rougit : 6.4 : nœud image dans une cellule lue
F166 nœud imageReference en 6.2                   → R:6.2 : nœud imageReference dans une cellule lue rougit : 6.2 : nœud imageReference dans une cellule lue
F167 nœud delete en 2.7                           → K:2.7 : nœud delete dans une cellule lue rougit : 2.7 : nœud delete dans une cellule lue
F168 lien titré dans la requête principale de 1.3 → K:1.3 : nœud link titré dans une cellule lue rougit : 1.3 : nœud link titré dans une cellule lue
F169 nœud footnoteReference en 2.8                → Z:2.8 : nœud footnoteReference dans une cellule lue rougit : 2.8 : nœud footnoteReference dans une cellule lue
F170 seconde table 2.7 dans une citation          → K:2.7 : 2 tables dans l'arbre GFM au lieu d'une rougit : 2.7 : 2 tables dans l'arbre GFM au lieu d'une
F171 second titre 6.2 dans une citation           → Z:6.2 : titre absent, multiple ou hors libellé dans l'arbre GFM rougit : 6.2 : titre absent, multiple ou hors libellé dans l'arbre GFM
F172 31- (copie) : statut dans un lien titré      → R:31- : nœud link titré dans une cellule lue rougit : 31- : nœud link titré dans une cellule lue
F173 30- §4 (copie) : indexation dans un lien titré → Z:30- §4 : nœud link titré dans une cellule lue rougit : 30- §4 : nœud link titré dans une cellule lue
F177 juge 10, M5 : seconde phrase de tranche, majuscule en tête → Z:tranche 1 à 3 : 2 phrases au lieu d'une rougit : tranche 1 à 3 : 2 phrases au lieu d'une
F180 juge 13, J13-1 : phrases de tranche dans une note jamais appelée → Z:2.8 : nœud footnoteDefinition dans la section rougit : 2.8 : nœud footnoteDefinition dans la section
F181 juge 13, J13-2c : seconde phrase, espace insécable avant « : » → Z:tranche 1 à 3 : 2 phrases au lieu d'une rougit : tranche 1 à 3 : 2 phrases au lieu d'une
F182 juge 13, J13-2b : seconde phrase, « à » décomposé → Z:tranche 1 à 3 : 2 phrases au lieu d'une rougit : tranche 1 à 3 : 2 phrases au lieu d'une
F183 juge 13, J13-3b : 31- (copie), « à faire » à espace insécable → R:16 recommandations au lieu de 15 rougit : 16 recommandations au lieu de 15
F184 juge 13 : 31- (copie), « à faire » suivi d'une espace sans chasse → R:16 recommandations au lieu de 15 rougit : 16 recommandations au lieu de 15
F185 juge 13, J13-4b : route de 1.3 doublée       → K:/blog/risques-claude-pme écrite 2 fois en 1.3 rougit : /blog/risques-claude-pme écrite 2 fois en 1.3
F186 juge 13, J13-5b : Q777 dans une note non appelée de 25- (copie) → R:25- : nœud footnoteDefinition dans la source rougit : 25- : nœud footnoteDefinition dans la source
F187 définition de lien dans la section 6.3       → R:6.3 : nœud definition dans la section rougit : 6.3 : nœud definition dans la section
F188 note dans la section 2.7                     → K:2.7 : nœud footnoteDefinition dans la section rougit : 2.7 : nœud footnoteDefinition dans la section
F189 31- (copie) : note ajoutée                   → R:31- : nœud footnoteDefinition dans la source rougit : 31- : nœud footnoteDefinition dans la source
F190 25- (copie) : définition de lien ajoutée     → R:25- : nœud definition dans la source rougit : 25- : nœud definition dans la source
F191 30- §4 (copie) : définition de lien ajoutée  → Z:30- §4 : nœud definition dans la source rougit : 30- §4 : nœud definition dans la source
F192 31- (copie) : état hors de l'ensemble        → R:31- : état 'à faire (prioritaire)' hors des états connus rougit : 31- : état 'à faire (prioritaire)' hors des états connus
F193 31- (copie) : en-tête de table inconnu       → R:31- : table d'en-tête inconnu rougit : 31- : table d'en-tête inconnu
F194 30- §4 (copie) : route doublée, non servie   → K:30- §4 : /tarifs écrite deux fois rougit : 30- §4 : /tarifs écrite deux fois
F196 juge 13, J13-1 sans note : chiffres faux visibles sans le mot « tranche » → Z:2.8 : chiffre de tranche hors des trois phrases (« 9 pages ») rougit : 2.8 : chiffre de tranche hors des trois phrases (« 9 pages »)
F197 seconde phrase de tranche dans un titre de niveau 4 de 2.8 → Z:2.8 : nœud heading à la racine de la section rougit : 2.8 : nœud heading à la racine de la section
F198 seconde phrase de tranche dans une liste de 2.8 → Z:2.8 : nœud list à la racine de la section rougit : 2.8 : nœud list à la racine de la section
F199 seconde phrase de tranche dans une citation de 2.8 → Z:2.8 : nœud blockquote à la racine de la section rougit : 2.8 : nœud blockquote à la racine de la section
F200 seconde phrase de tranche dans un bloc de code de 2.8 → Z:2.8 : nœud code à la racine de la section rougit : 2.8 : nœud code à la racine de la section
F201 seconde phrase de tranche dans la cellule Moyen de 2.8 → Z:tranche 1 à 3 : 2 phrases au lieu d'une rougit : tranche 1 à 3 : 2 phrases au lieu d'une
F202 juge 14, J14-1 : « la médiane vaut 0,05 » hors des phrases → Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« médiane vaut 0,05 ») rougit : 2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phra
F203 juge 14, J14-2 : paragraphe chiffré après une phrase de tranche sans point → Z:2.8 : chiffre de tranche hors des trois phrases (« 9 pages ») rougit : 2.8 : chiffre de tranche hors des trois phrases (« 9 pages »)
F204 juge 14, J14-3 : « 9 URL sous la médiane » hors des phrases → Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« 9 URL sous ») rougit : 2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phra
F205 juge 14, J14-4 : Q99 cachée dans 25- (copie) par <span hidden> → R:25- : nœud html dans la source rougit : 25- : nœud html dans la source
F206 seuil chiffré sous un autre nom hors des phrases → Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« seuil, 12 ») rougit : 2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phra
F195 phrase de tranche hors des trois             → Z:phrase de tranche 1 à 4 hors des trois tranches rougit : phrase de tranche 1 à 4 hors des trois tranches
F174 analyseur GFM introuvable (R)                → R:analyseur GFM introuvable ou en échec rougit : analyseur GFM introuvable ou en échec
F175 analyseur GFM introuvable (K)                → K:analyseur GFM introuvable ou en échec rougit : analyseur GFM introuvable ou en échec
F176 analyseur GFM introuvable (Z)                → Z:analyseur GFM introuvable ou en échec rougit : analyseur GFM introuvable ou en échec
F129 en-tête de 6.4 remplacé par une ligne de données → R:6.4 : ligne hors de la forme de tableau rougit : 6.4 : ligne hors de la forme de tableau
T1  deux lignes de 2.7 permutées                 → K        reste vert
T2  traitement d'une ligne de 2.7 réécrit        → K        reste vert
T3  lot d'une page de 2.8 changé (P4 → P3)       → Z        reste vert
T4  deux lignes de 2.8 permutées                 → Z        reste vert
T5  source Q38 remplacée par sa ligne de 25-     → R        reste vert
T6  second lot ajouté à une ligne de 6.3         → R        reste vert
T7  deux lignes de 6.4 permutées                 → R        reste vert
T8  phrase ajoutée après la table 2.7            → K        reste vert
T10 commentaire HTML fermé avant le titre de 2.7 → K        reste vert
T11 deux lignes de 6.2 permutées                 → R        reste vert
T12 code à chevrons entre backticks dans une note de 1.3 → K        reste vert
T13 source de 6.3 en lien sans titre             → R        reste vert
T14 note appelée hors des sections lues (6.1)    → R        reste vert
T15 deux lignes de 8.2 permutées                 → CO       reste vert
T9  ligne de séparation de 6.4 alignée           → R        reste vert
Instruments : 3/3 verts. Falsifications : 109/109 rougissent. Témoins : 15/15 restent verts.
Aides de rédaction (aucune propriété affirmée par leur moyen) :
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
Q7  couples du top 10 gardés, liste « sous le seuil » de 2.6 recalculée OK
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
X   renvois de sections et de lots, colonne Lot OK
O   organisms du chapitre 3 exemptés (critère 12) OK
CO  8 : articles par silo, entrées du calendrier, lead magnets OK
TB  tables de 32- et 33- : autant de cellules que l'en-tête OK
MQ  33- : type → maquette de 29- §13, lot V, témoin OK
SM  sitemap d'audit-visuel = registre          OK
SMr repli src/content = registre               OK
CODE citations de code : la ligne citée porte le texte annoncé OK
C33 comptes de 29-, 30-, 32- et 33- contre le registre, datés OK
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
F34 citation de la mauvaise ligne (25-:39 → :40) → CITE     rougit : l.1622 : « études du marché local sourcées, sans fa » absent de 25
F35 volume attribué à une ligne qui ne le porte pas → V        rougit : « prix claude » : volume 1 100 absent des lignes citées ['31-:92']
F36 décision datée sans source qui la contient   → CITE     rougit : l.41 : « décision du 29/02 » sans ligne citée (ou titre de sa sect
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
F48 compte H1 faux dans 2.4                      → C        rougit : « H1 (23 lignes » : 37 propositions tirées du H1 mesurées
F49 marqueur de début renommé : bloc extrait vide → RUN      rougit : commande : code 1
F50 ligne finale du code retirée                 → RUN      rougit : commande : code 1
F54 « price lovable » sans lot : mots seulement dans faq_en → W        rougit : « price lovable » : mots absents de /ressources/comparatifs/lovabl
F55 question tranchée par Q1 ajoutée en section 7 → N        rougit : section 7 : « Faut-il réécrire tous les secteurs ? » déjà tranchée
F56 position de 2.6 modifiée (« claude ia » 7,3 → 4,3) → G        rougit : l.1391 : position 4,3 sans couple GSC nommé sur la ligne
F57 position de 2.3 modifiée (25,5 → 15,5)       → G        rougit : l.1205 : (15,5, 491) sans couple GSC nommé sur la ligne
F58 position en prose modifiée (Toulouse 59,2 → 19,2) → G        rougit : l.1195 : (19,2, 223) sans couple GSC nommé sur la ligne
F59 impressions modifiées en 2.2 (20 → 21)       → G        rougit : l.820 : (9,1, 21) sans couple GSC nommé sur la ligne
F60 compte par étape de 1.1 modifié (223 → 193)  → G        rougit : 1.1 : répartition indexables écrite {'découverte': 193, 'considéra
F61 lead magnet de 4.1 modifié (claude)          → G41      rougit : 4.1 : claude écrit ['/ressources/guides/claude-ia', '/services/int
F62 compte de sources de 4.3 modifié (/agence 0 → 3) → G43      rougit : 4.3 : /agence écrit 3 sources ≠ référence 0
F63 code retiré de la clause d'exception de 3.10 → F3       rougit : /ressources/guides/choisir-agence-ia-pme : exception APPEL15 sans 
F64 L5 sans V1                                   → CY       rougit : L5 ne dépend pas de V1
F65 L3 jugé sur le design (critère 12) avant V5  → CY       rougit : L3 vise un critère de design (1, 6, 7, 12, 17)
F66 P2 sans le lot V de L6                       → CY       rougit : P2 dépend de L6 sans V7
F67 prix inventé dans l'option des mini-outils   → A:A-D11  rougit : A-D11
F68 position sur une ligne sans page : ancre de page retirée (Toulouse) → G        rougit : l.1195 : (58,2, 223) sans couple GSC nommé sur la ligne
F69 compte de l'en-tête 1.3 modifié              → C        rougit : en-tête 1.3 : 417 lignes
F70 compte de types de l'introduction modifié    → C        rougit : introduction : registre de 417 lignes et 27 types
F51 décision du 6/12 citée sur la ligne voisine  → CITE     rougit : l.571 : « décision du 6/12 » sans ligne citée (ou titre de sa sect
F52 renvoi ancré décalé d'une ligne (26-:10 → :9) → CITE     rougit : l.1238 : « tu tranches et fais au mieux » absent de 26-reponses-si
F53 ancre retirée d'un renvoi à 29-              → CITE     rougit : l.2178 : 29-goal-excellence-pages.md:97 sans ancre (extrait entre 
F71 guide servi retiré des « oui » du registre (en mémoire) → SMa      rougit : /ressources/guides/ia-image-entreprise servie, absente des lignes 
F72 même retrait, repli src/content forcé        → SMb      rougit : /ressources/guides/ia-image-entreprise servie, absente des lignes 
F73 page noindex de la source marquée « oui » (repli) → SMc      rougit : /demonstrations/site-web-intelligent « oui » au registre, non serv
F236 exemption des redirigées après le build retirée (sitemap du 11/12 liste la page fusionnée le 21/12) → SMd      rougit : /ressources/comparatifs/n8n-vs-make-vs-zapier servie, absente des 
F74 ligne « garder » vers une autre cible que keywords.json → Q1       rougit : « freelance ia » : garder vers /services/automatisations, keywords
F75 volume d'une source remplacé par n.m.        → V        rougit : « agence llm strasbourg » : n.m., mais une source lui donne [140]
F76 question de montant tranchée par Q25 ajoutée en section 7 → N        rougit : section 7 : « Quel montant de sprint afficher sur les landings ? »
F77 offres Anthropic ajoutées à l'accueil        → A:A-D9   rougit : A-D9
F78 compte de « à distance » faux pour Toulouse  → A:A-D35  rougit : A-D35
F79 organism Hero remis à l'accueil              → O        rougit : organism Hero au chapitre 3 sans exemption au critère 12
F80 exemption sans comportement                  → O        rougit : exemption de ContactForm sans comportement (formulaire, réservatio
F81 requête principale inventée en colonne 2 de 2.6 → Q5       rougit : /blog/questionnaire-securite-ia : colonne 2 de 2.6 « questionnaire
F82 compte des indexables de la section 0 faux   → C        rougit : section 0 : 417 routes, 359 indexables, 45 non servies mesurées
F83 compte des requêtes en attente faux          → C        rougit : section 0 : 12 requêtes de 2.2 en attente de page mesurées
F84 fourchette des mini-outils présentée comme retenue → A:A-D11  rougit : A-D11
F85 page protégée par requête suivie retirée de 2.6 → Q5       rougit : table 2.6 : ['/ressources/guides/claude-cowork']
F87 statut d'indexation de 1.3 contraire au registre → P1       rougit : /blog/questionnaire-securite-portail-achat : « inconnu » en 1.3, r
F86 exception du couple « n8n prix » retirée     → Q8       rougit : « n8n prix » (/services/automatisation-n8n, 8.0, 1 impr.) absente 
F89 lot inexistant dans la colonne Lot de 6.3    → X        rougit : lot P42 absent
F90 nombre de deux chiffres faux sur sa ligne citée (88 → 87) → CITE     rougit : l.1871 : 87 absent de 30-registre-excellence.md:55
F207 1.3 : magnet du silo à la place de la bande servie (claude-rgpd-pme) → F2       rougit : /ressources/guides/claude-rgpd-pme : LEAD:guide-achat-claude-pme a
F210 1.3 : magnet du silo à la place du cta-final de ressource (roi-automatisation) → F2       rougit : /ressources/guides/roi-automatisation : LEAD:grille-taches-a-autom
F237 1.3 : magnet d'avant la PR #387 à la place du champ lead_magnet du JSON (agent-ia-definition) → F2       rougit : /ressources/guides/agent-ia-definition : LEAD:grille-taches-a-auto
F208 L10 sans V0                                  → CY       rougit : L10 ne dépend pas de V0 (check-perf)
F209 annonce de la relance retirée de la bande de ressource (L7a) → A:A-D40  rougit : A-D40
F91 D23 retirée du lot L13                       → A:A-D44  rougit : A-D44
F178 L13 recrée une page de classement            → A:A-D44  rougit : A-D44
F179 couple à fragments remis sous le seuil en 2.6 → Q7       rougit : sous le seuil : ('/blog/claude-pro-vs-team', 'claude pro vs team',
F94 nombre suivi d'une virgule faux sur sa ligne citée (70 → 71) → CITE     rougit : l.1039 : 71 absent de 31-:77
F98 étape hors des cinq en 1.3                   → P2       rougit : /secteurs/batiment : étape 'réflexion'
F99 lot inexistant cité dans le corps (P42)      → X        rougit : lot P42 absent
F100 « J+3 » dans la colonne Pages de L7c         → A:A-D40  rougit : A-D40
F101 question de la section 7 tranchée par une sous-puce de 25- (OmniaKey) → N        rougit : section 7 : « Peut-on revendre un accès brut aux LLM, sur le mod »
F95 critère de design (21) visé par un lot L     → CY       rougit : L3 vise un critère de design (1, 6, 7, 17, 21)
F211 maquette billet-v11 retirée de 29- §13 (copie) → MQ:2.14 : maquette billet-v11 absente de 29- §13 rougit : 2.14 : maquette billet-v11 absente de 29- §13
F212 lien du canevas Marque changé dans 29- §13 (copie) → MQ:2.21 : lien du canevas de agence-v4 absent rougit : 2.21 : lien du canevas de agence-v4 absent
F213 about-story-split remis dans la cible de 2.21 (33-, copie) → MQ:33- l.518 : about-story-split retiré rougit : 33- l.518 : about-story-split retiré
F214 « DS Studio » remis dans le titre du §3 de 33- (copie) → MQ:33- l.594 : outillage retiré cité rougit : 33- l.594 : outillage retiré cité
F215 page témoin /agence retirée de la ligne V11 (33-, copie) → MQ:2.21 : témoin /agence absent de la ligne V11 rougit : 2.21 : témoin /agence absent de la ligne V11
F216 maquette auteur-v5 retirée de l'index 2.0 (33-, copie) → MQ:maquette auteur-v5 rattachée à aucun type rougit : maquette auteur-v5 rattachée à aucun type
F217 type de l'index 2.0 sans maquette ni « aucune » (fichier non routé, 33-, copie) → MQ:2.28 : ni maquette ni « aucune » rougit : 2.28 : ni maquette ni « aucune »
F218 tiret cadratin dans 29- §13 (copie)          → MQ:33- ou 29- §13 : tiret cadratin rougit : 33- ou 29- §13 : tiret cadratin
F219 A-D30 : « restent au catalogue » remis dans 3.17 → A:A-D30  rougit : A-D30
F235 ligne vide au milieu d'une table de 33-      → TB:33- : table « DS17 Lecture guidée de la répo » : deuxième ligne sans séparateur rougit : 33- : table « DS17 Lecture guidée de la répo » : deuxième ligne sa
F229 cluster retiré de la colonne des clusters de 8.3 → CO:8.3 : cluster villes de keywords.json absent de la colonne des clusters rougit : 8.3 : cluster villes de keywords.json absent de la colonne des clu
F230 cellule de trop dans une ligne de 3.16 (32-) → TB:32- : table « Rôle » : ligne « Sommaire cliquable » a 6 cellules pour 5 rougit : 32- : table « Rôle » : ligne « Sommaire cliquable » a 6 cellules p
F231 cellule de trop dans une ligne de lot de 33- → TB:33- : table « Lot » : ligne « V2 » a 7 cellules pour 6 rougit : 33- : table « Lot » : ligne « V2 » a 7 cellules pour 6
F232 cellule manquante dans une ligne de 3.16 (32-) → TB:32- : table « Rôle » : ligne « Coût interactif » a 4 cellules pour 5 rougit : 32- : table « Rôle » : ligne « Coût interactif » a 4 cellules pour
F233 title de la page à créer de 1.4 allongé      → CO:1.4 : title de /modeles-ia de 62 caractères (60 au plus) rougit : 1.4 : title de /modeles-ia de 62 caractères (60 au plus)
F234 page à créer de 1.4 déjà au registre         → CO:1.4 : /tarifs est déjà au registre rougit : 1.4 : /tarifs est déjà au registre
F220 entrée du calendrier inexistante en 8.2      → CO:8.2 : entrée idee-zapier-erreurs-fantome absente du calendrier ou déjà traitée rougit : 8.2 : entrée idee-zapier-erreurs-fantome absente du calendrier ou 
F221 lead magnet inventé en 8.2                   → CO:8.2 : lead magnet grille-fantome absent de LEAD_MAGNETS rougit : 8.2 : lead magnet grille-fantome absent de LEAD_MAGNETS
F222 silo inventé en 8.2                          → CO:8.2 : silo automatisme absent de SILOS rougit : 8.2 : silo automatisme absent de SILOS
F223 requête de la table 2.2 reprise par un article de 8.2 → CO:8.2 : idee-zapier-erreurs-etapes-ia : requête « n8n prix » déjà dans la table 2.2 rougit : 8.2 : idee-zapier-erreurs-etapes-ia : requête « n8n prix » déjà da
F224 ligne du silo agents retirée de 8.2          → CO:8.2 : silo agents sans article rougit : 8.2 : silo agents sans article
F225 nombre de contenus du silo claude faux en 8.3 → CO:8.3 : claude : 73 contenus et 44 sans champ écrits, 74 et 44 mesurés rougit : 8.3 : claude : 73 contenus et 44 sans champ écrits, 74 et 44 mesur
F226 rang d'une entrée planifiée changé en 8.2    → CO:8.2 : rang 3 pour une entrée planifié (idee-impulsion-ia-2027-dialogue-social) rougit : 8.2 : rang 3 pour une entrée planifié (idee-impulsion-ia-2027-dial
F227 nombre de lignes annoncé en 8.2 faux         → CO:8.2 : 26 lignes annoncées, 25 écrites rougit : 8.2 : 26 lignes annoncées, 25 écrites
F238 lead magnet d'une ligne de 8.2 qui n'est pas celui de son silo → CO:8.2 : idee-aides-regionales-diagnostic-ia : lead magnet charte-ia-entreprise ≠ celui du silo conseil (diagnostic-maturite-ia) rougit : 8.2 : idee-aides-regionales-diagnostic-ia : lead magnet charte-ia-
F239 nombre de contenus à autre clé faux en 8.3   → CO:8.3 : agents : 18 contenus avec une autre clé écrits, 19 mesurés rougit : 8.3 : agents : 18 contenus avec une autre clé écrits, 19 mesurés
F240 pièce jointe d'un silo écrite fausse en 8.3  → CO:8.3 : agents : pièce jointe « non (outil en ligne) » ≠ attachments de grille-cadrage-agent-ia (oui) rougit : 8.3 : agents : pièce jointe « non (outil en ligne) » ≠ attachments
F241 compte des contenus sans champ faux dans la lecture de 8.3 → CO:8.3 : « 68 des 232 contenus n'ont pas de champ » ≠ 67 des 232 mesurés rougit : 8.3 : « 68 des 232 contenus n'ont pas de champ » ≠ 67 des 232 mesu
F228 nombre de requêtes d'un cluster faux en 8.3  → CO:8.3 : claude : cluster claude écrit 113 requêtes, 114 mesurées rougit : 8.3 : claude : cluster claude écrit 113 requêtes, 114 mesurées
F242 juge 18, F : citation de code décalée d'une ligne dans 32- (package.json:28 → :27) → CODE     rougit : 32- l.1857 : package.json:27 ne porte pas le texte annoncé (« "gen
F243 juge 18, F : citation de code décalée dans 29- (package.json:48 → :49) → CODE     rougit : 29- l.246 : package.json:49 ne porte pas le texte annoncé (« "chec
F244 juge 18, F : citation de code décalée dans 30- (astro.config.mjs:132 → :160) → CODE     rougit : 30- l.930 : astro.config.mjs:160 ne porte pas le texte annoncé (« 
F245 juge 18, F : citation de code décalée dans 33- (a-la-une.ts:16 → :30) → CODE     rougit : 33- l.295 : src/data/a-la-une.ts:30 ne porte pas le texte annoncé 
F246 juge 18, F : renvoi « `30-`:125 » mal formé, lu par aucune aide → CODE     rougit : 32- l.41 : citation « `NN-`:N » mal formée, le renvoi n'est lu par
F247 juge 18, F : fichier cité absent sans dire qu'il est supprimé → CODE     rougit : 30- l.25 : scripts/gen-site-pages.mjs introuvable (un fichier reti
F248 juge 18, F : nom de fichier nu qui désigne plusieurs fichiers → CODE     rougit : 33- l.298 : Component.astro désigne plusieurs fichiers, écrire le 
F249 juge 18, F : compte de l'index 2.0 de 33- différent du registre (billets 123 → 115) → C33      rougit : 33- 2.0 : fiche 2.14 (billet de blog) écrit 115 routes, le registr
F250 juge 18, F : compte daté du 22/12 faux dans 33- (417 routes → 396) → C33      rougit : 33- l.572 : 396 routes, le registre en compte 417 au 22/12
F251 juge 18, F : compte de la section 0 de 32- faux (45 non servies → 44) → C33      rougit : 32- l.39 : 44 non servies, le registre en compte 45 au 22/12
F252 juge 18, F : compte sans date de mesure dans 29- (377 routes, date retirée) → C33      rougit : 29- l.73 : 377 routes, le registre en compte 417 (aucune date de m
F253 juge 18, A : L14 ne dépend plus de L15       → CY       rougit : L14 ne dépend pas de L15 : le menu pointerait une page non servie
F254 juge 18, A : L15 dépend de L14 (cycle)       → CY       rougit : L15 dépend de L14 : cycle entre le menu et la page
F255 juge 18, A : L14 sans paire dans 6.1         → CY       rougit : L14 : paire de 6.1 None ≠ V1
F256 juge 18, E : semaine de l'entrée w52 fausse dans la coordination de 6.1 → CO       rougit : 6.1 : w52-correction-guide-claude-pme : semainePrevue 2026-W53 abs
F257 juge 18, E : lot P de la coordination absent de 6.2 → CO       rougit : 6.1 : w53-revision-application-metier-cannibalisation : lot P abse
Aides : 43/43 vertes. Falsifications : 148/148 rougissent.
À corriger au lot L0 (sources contraires aux décisions du 10/12) : landing.ts cite « garantie » 2 fois, « choix fermés » 1 fois, « délai » 3 fois et « CTA audit » 1 fois.
FIN : code 0
```
<!-- sorties:fin -->
