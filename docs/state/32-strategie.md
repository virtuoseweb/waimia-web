# Stratégie du goal 10/10 : funnel, requêtes, sections, maillage, lots (11/12/2026)

Section 3 bis du goal (« La stratégie, jugée comme une page », `docs/state/29-goal-excellence-pages.md:56`). Source unique, pour le goal, de l'étape de chaque page, de sa requête cible, de l'ordre des sections par type, du maillage et de l'ordre des lots. Entrées : registre `30-registre-excellence.md` (426 lignes, 27 types et les fichiers non routés), recommandations `31-recos-ahrefs-semrush.md`, `docs/seo/keywords.json` (799 requêtes au 25/12), exports Ahrefs et Semrush du dossier de Simon (volumes et difficultés, dates en « Volumes » ci-dessous), GSC sur 28 jours (relevé W52 du 23/12/2026, `docs/seo/data/2026-W52/gsc-performance.json`, commit `d0477ebd` ; relevé W50, `docs/seo/data/2026-W50/gsc-performance.json`, pour les pages protégées de 2.6), décisions de Simon (annexe A). Les tables des sections 1 et 2 sont produites depuis ces fichiers ; le script de l'annexe B relit le texte de ce fichier et refait une partie des calculs. Trois de ses contrôles, R, K et Z, sont les instruments des critères 4, 22 et 23 de la grille (section 5) ; ce qu'ils vérifient est écrit d'après le code dans la table des promesses de l'annexe B. Les autres sont des aides de rédaction : le document n'affirme vérifier aucune propriété par leur moyen. Les raisons écrites en prose sont relues, pas recalculées.

Statut : proposée au juge le 11/12/2026 ; requêtes, volumes et priorités refaits le 22/12/2026 sur les exports Ahrefs et Semrush ; décisions de Simon du 24/12/2026 reportées (prix en 3.4, menu et mise en ligne du nouveau design en 6.1, reste à faire de L17 et L18 en 6.2, liste en annexe A) ; tables accordées au site du 25/12/2026, nouveau design en ligne (PR #397). Chaque changement du site passe par un lot de la section 6 ; ce qui est déjà en ligne est dit à sa ligne.

## 0. Conventions

**Étapes** : découverte (apprendre, choisir un outil), considération (choisir une solution ou un prestataire), décision (acheter, réserver, écrire), après-vente/confiance (vérifier à qui l'on parle, après une conversion), hors funnel (légal, technique, non servi). Une page a une étape et une seule.

**Codes de CTA** :

- `AUDIT` : réserver l'audit gratuit de 45 minutes. Lien `AUDIT_BOOKING_HREF` = `/contact?offer=audit-ia-pme&intent=audit` (`src/data/conversion.ts:17`), présentation sur `/audit-ia-pme` (`src/data/conversion.ts:18`), promesse `AUDIT_PROMISE` (`src/data/conversion.ts:28` et suivantes), décision du 4/10 (« le rendez-vous se prend sur la page contact », `src/data/conversion.ts:4`) ; décision du 15/10 (« Libellé de référence du bouton de prise de rendez-vous », `src/data/conversion.ts:21`).
- `APPEL15` : appel de 15 minutes gratuit, `QUICK_CALL_HREF` (`src/lib/quick-call.ts:20-21`), compte et événement (`quick`, `src/site.config.ts:65-67`). Les événements payants du compte principal ne sont jamais cités (`src/site.config.ts:62-63`).
- `OFFRE_D30` : offre « déploiement Claude Team » (D30 de R1), page `/services/licences-claude-team-enterprise` à prix publié (« dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json:36`). CTA principal des actualités dont le JSON porte la catégorie `claude` (champ `category`), et d'elles seules : onze pages (3.12, relevé au 22/12/2026, commit `7eace139`).
- `LEAD:<clé>` : lead magnet nommé, clé de `LEAD_MAGNETS` (`src/data/conversion.ts:134`). Par défaut, celui du silo de la page (`magnet` de `SILOS`, `src/data/taxonomies.ts`) ; le champ `lead_magnet` du JSON prime quand il existe.
- `TARIFS` : `/tarifs`. `CONTACT` : formulaire de `/contact` (avec `offer` quand la page vend une offre précise). `AUCUN` : pas d'appel à l'action marchand.

**CTA principal** : celui de la clôture de page, jugé par le critère 17 de la grille. Il suit l'étape : découverte → `LEAD`, considération → `AUDIT`, décision → `CONTACT` ou `TARIFS` (« Un CTA principal accordé à l'étape du funnel », `29-goal-excellence-pages.md:41`). Pour les deux étapes que la grille ne nomme pas : après-vente/confiance → `AUDIT` (page qui rassure avant l'achat) ou `APPEL15` (après une conversion, ou page d'une personne), jamais un second formulaire ni `AUCUN` ; hors funnel → `AUCUN`. L'étape et le CTA de chaque page de 1.3 se déduisent de 1.1 par son type, sauf exception de 1.2 ; la clôture de chaque ordre du chapitre 3 porte le CTA principal du type. Exception propre aux contenus : les guides, comparatifs et billets en considération (exceptions de 1.2) ferment sur `APPEL15`, D31 de R1 plaçant l'appel de 15 minutes sur les contenus ; les pages commerciales en considération gardent `AUDIT`. Exception propre aux actualités Claude (D30 de R1) : elles ferment sur `OFFRE_D30`, à la place du lead magnet du silo, qui reste dans le corps en second ; leur étape reste la découverte. **CTA de tête** : celui du hero. Sur les guides, comparatifs, diagnostics et billets, le hero porte `APPEL15` (« tâche S94 », `src/lib/quick-call.ts:6` ; `withQuickCallHero`, `packages/papier/bin/convertisseur.mjs:98`) ; le CTA principal reste le lead magnet (`OFFRE_D30` sur les actualités Claude). **CTA intermédiaire** : le formulaire placé dans le corps d'un ordre du chapitre 3 (rang « Lead magnet », « Formulaire » ou « Outil ») ; il porte le lead magnet de la page, le même que la clôture quand elle ferme sur `LEAD`. Une seule exception, le diagnostic : sous le résultat, il mène à l'audit, et c'est la clôture qui propose de recevoir ce résultat par e-mail (3.13). Seul le CTA de la clôture est le CTA principal.

**Page protégée** : page servie classée dans le top 10 de GSC (position moyenne ≤ 10 sur 28 jours, couple page et requête par couple) pour une requête suivie, c'est-à-dire présente dans `keywords.json`, quelle que soit sa cible et sans seuil d'impressions (« toute page classée dans le top 10 pour une requête suivie », `29-goal-excellence-pages.md:82`) ; plus, par prudence, toute page du top 10 sur une requête non suivie avec au moins 10 impressions (registre 5.7 ; ce seuil vient de l'indicateur « Requêtes en top 10 (au moins 10 impressions) » de `docs/seo/ROUTINE.md:594`, pas de la règle du goal, et ne sert qu'à protéger plus) ; plus `/services/integration-claude` (1re sur P04, « Pages protégées », `29-goal-excellence-pages.md:82`) ; plus l'héritière de toute 301 de `src/data/depublished.ts` dont l'URL d'origine a encore un couple qui protégerait une page selon ces deux règles (aujourd'hui `/ressources/guides/claude-in-chrome-entreprise`, héritière de `/blog/claude-extension-chrome`). La même définition sert à la section 0 et à la table 2.6. **Décision de Simon du 14/12/2026, relayée par l'orchestrateur (`29-goal-excellence-pages.md` §15) : ces pages ne sont plus gelées.** Leur title, leur H1 et leur requête peuvent changer, par le lot nommé qui écrit la page, avec un relevé GSC requête par requête avant le changement, un relevé à J+28 et un retour arrière si une requête baisse. « Protégée » reste le nom de l'ensemble que cette mesure suit (colonne de 1.3, table 2.6, contrôles K, Z, Q5 à Q8) ; le mot ne veut plus dire « intouchable ». Les décisions de Simon du 11/12 (« Oui, lève-la » ; « améliore si tu penses que c'est utile, sans risque », `29-goal-excellence-pages.md:141`) sont étendues : la condition « chaque requête du top 10 présente dans le title et le H1 y reste mot pour mot, on ajoute sans retirer » est levée, la mesure (relevé avant, relevé J+28, retour arrière) demeure. Lecture opératoire du retour arrière, interprétation de l'orchestration, que Simon n'a pas tranchée (`29-goal-excellence-pages.md` §15) : une requête baisse quand sa position moyenne sur 28 jours à J+28 est de plus de 3 positions sous celle du relevé avant, seuil posé le 11/12 (« recule de plus de 3 positions », `29-goal-excellence-pages.md:148`) ; en deçà, le lot rediagnostique sans revert automatique. Par défaut, 2.2 laisse chaque requête du top 10 sur la page où GSC la classe : c'est le choix des données, pas une contrainte, et un lot peut en décider autrement avec sa mesure. Un seul lot écrit les requêtes, le title, le H1 et la description d'une page protégée, pour une seule mesure avant et un seul relevé J+28 : son lot de page en 6.2 (P1 à P5), sauf `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, écrite par L4, qui en change le title et le H1 (2.6) ; `/services` et `/formations`, hubs de considération et de décision, relèvent de P1 et non de P5. Les lots de modèle (L7d, L7e, avec leurs pages témoins) et de maillage (L8) laissent ces champs au lot de page, pour que sa mesure reste lisible : règle de coordination, pas un gel.

**Requête principale d'une page** (colonne de 1.3) : la requête que `keywords.json` donne à la page, de priorité la plus haute puis de volume le plus fort ; à défaut, la proposition de la section 2.4. Exception des implantations : « agence ia [ville] », même quand `keywords.json` donne une priorité plus haute à une autre requête (cas de Toulouse, section 2.3), parce que le H1 et le motif des dix villes sont communs. Page protégée dont cette requête manque au title ou au H1 servis : la requête y est ajoutée dans un lot nommé, selon la règle des pages protégées ci-dessus ; title et H1 proposés sous la table 2.6. **Porter une requête** : un title, un H1 ou un texte « porte » une requête quand tous ses mots pleins y sont, dans n'importe quel ordre, pluriel admis ; on écrit « forme exacte » quand l'ordre compte (6.4).

**Conversion (D31 de R1, adoptée le 3/12)** : audit de 45 minutes sur l'accueil et les services, appel de 15 minutes sur les contenus ; formulaire à deux champs (e-mail professionnel obligatoire, entreprise facultative), sans blocage des adresses personnelles, en place pour la capture et au bas des landings (`formulaire`, `packages/papier/kit-v15/blocs.mjs:28`), tandis que `/contact` n'exige que l'e-mail (3.4) ; photo et prénom de Simon près des boutons, en place au 25/12/2026 sur 359 des 380 pages servies, contre 8 avant le nouveau design : dix-sept n'ont pas la photo (dix pages d'outil à télécharger, les quatre pages légales, `/ressources/guides`, `/ressources/outils` et `/plan-du-site`), quatre l'ont loin de tout bouton (`/ressources`, `/ressources/comparatifs`, `/actualites` et `/ressources/diagnostics/maturite-ia`) (`33-refonte-visuelle.md`, constat G6 ; S95, #362, « appel direct près des boutons de rendez-vous », `26-reponses-simon-2026-12-10.md:17`) ; relance à J+3 rédigée et soumise en PR (« relance J+3 rédigée par moi, soumise en PR », Q16, `25-reponses-simon-2026-12-07.md:22`) : c'est la PR #330, fusionnée le 14/12 par l'orchestrateur après preuve, que Simon relit ensuite (décision du 14/12, `29-goal-excellence-pages.md:245`) ; elle est un prérequis du lot L7a, rien n'est reconstruit ici ; elle reste éteinte en production tant que la variable `RELANCE_SECRET` manque : L7a la prouve, et la variable se pose une fois le texte relu par Simon (section 7). Les formulaires de `/contact` et des landings sont tranchés en 3.4 et 3.9.

**Délégation** : « pour tout tu tranches et fais au mieux » (`26-reponses-simon-2026-12-10.md:10`). Les choix de conversion, de formulaire, d'indexation et d'ordre de sections sont tranchés dans ce document ; la section 7 ne garde que ce qui dépend de l'extérieur (montant d'un prix, accord ou texte d'un client, relecture d'une PR, geste dans un compte, réponse que Simon n'a pas encore donnée). « À la main », dans ce document, veut dire par un agent (juge, relecteur, worker), jamais par Simon : « je veux tout te déléguer » (`29-goal-excellence-pages.md:141`) ; la relecture des PR #330, #339 et #344 se fait après coup par Simon, l'orchestrateur les fusionne après preuve (décision du 14/12, relayée par l'orchestrateur, `29-goal-excellence-pages.md:245`). Les backlinks, annuaires et avis sont hors périmètre (« backlinks, annuaires, avis clients et fiche d'établissement », `29-goal-excellence-pages.md:16`). Les comptes Ahrefs et Semrush ne sont pas ouverts à l'agent (« Ahrefs, Semrush : non fournis », Q38, `25-reponses-simon-2026-12-07.md:44`), mais les exports que Simon en a tirés sont dans son dossier et fondent les volumes et les difficultés de ce document. Ce qui demande d'entrer dans un compte (suivi de positions, nouvel export) reste écarté avec cette raison, jamais redemandé.

**Rôle d'une page** (colonne de 1.3) : « Chaque page a un rôle écrit au registre » (`29-goal-excellence-pages.md:159`) ; il fixe l'objectif mesuré, le CTA et le sens du maillage. Règle, appliquée ligne par ligne à 1.3 : **conversion** quand le CTA principal est `AUDIT`, `CONTACT`, `TARIFS`, `APPEL15` ou `OFFRE_D30` (objectif mesuré : rendez-vous, audit, contact, visite de l'offre), et pour un outil ou un diagnostic servi en découverte, parce que la page est elle-même la capture (le contact laissé pour le lead magnet) ; **notoriété** pour les autres pages servies en découverte, guides, comparatifs, billets, actualités hors Claude, hubs et pages bespoke (objectif mesuré : positions, impressions, clics, liens et citations par les IA) ; « - » pour une page hors funnel, sans objectif mesuré. Une page de découverte n'est donc pas d'office de notoriété, et les douze contenus en considération de 1.2, qui ferment sur l'appel de 15 minutes, sont de conversion, comme les onze actualités Claude, qui ferment sur l'offre D30. Le registre porte le même rôle (colonne État). Aucun contrôle de l'annexe B ne le recalcule : jugé par le juge.

**Lead magnet d'une page** : le champ `lead_magnet` du JSON s'il existe ; sinon celui de la première `lead-capture-band` que le JSON déclare, que la page sert ; sinon la ressource du premier `cta-final` qui mène à un outil ou au diagnostic (`/ressources/outils/<slug>` donne `<slug>`, `/ressources/diagnostics/<slug>` donne `diagnostic-<slug>`) ; dans ces deux cas, le tunnel n'ajoute pas la bande du silo (« if (!hasResource) », `src/lib/internal-mesh.ts:1254`) ; sinon, pour un outil dont le slug est une clé de `LEAD_MAGNETS`, l'outil lui-même ; sinon le `magnet` du silo (`SILOS`, `src/data/taxonomies.ts:28`), le silo étant le champ `category` du JSON ou, à défaut, le premier thème de la page dans `src/lib/internal-mesh.ts` ; un hub sans silo prend `diagnostic-maturite-ia`, la ressource transversale. C'est une cible : au build du 25/12/2026 (commit `2bb232fe`), deux pages en `LEAD` de 1.3 ne présentent pas encore cette ressource, `/ressources/outils/calendrier-sorties-claude` et `/ressources/outils/prix-llm-pme` ; les autres la donnent par un formulaire ou par un lien vers sa page. Le nouveau design lit le champ `lead_magnet` quand aucune section ne déclare de ressource (`ressource`, `packages/papier/bin/convertisseur.mjs:325`). Sur un guide ou un comparatif, le tunnel pose d'abord celle du silo (`injectTunnel` ne regarde que les sections) : le champ n'y compte pas encore, ce qui ne change aucune page à ce jour. L4 fait lire le champ à ces deux modèles, P3 reprend les deux pages, et le contrôle du CTA que L0 écrit en rend la liste.

**Mesure des visites** : Umami est la source de vérité des visites (D34 de R1) ; GSC reste la source des positions et des impressions. Umami se lit filtré sur la France (le 13/12, 48 visiteurs sur 85 venaient des États-Unis, 16 de France) : pages par visite, pages d'entrée, parcours et les quatre entonnoirs (« Entonnoirs Umami », `docs/mesure-des-leads.md:41`). Chaque bilan GSC s'écrit sur deux lignes, le site, puis le site sans le guide Claude in Chrome, qui fait à lui seul 90 % de la hausse d'impressions du relevé W51 pour 7 clics ; les clics des pages de conversion s'y ajoutent. « Relevé à J+28 » : pris 28 jours après la fusion, il ne juge une page que si Google l'a lue depuis (6.1).

**Normalisation stricte** (collisions de 2.5) : minuscules, accents retirés, « intelligence artificielle » → « ia », « ou » → « vs », mots vides et le mot « ia » retirés, mots triés. Deux requêtes de même forme qui visent deux pages différentes sont une collision ; seules celles de la section 2.5 sont admises, chacune avec sa raison.

**Positions** : positions moyennes GSC sur 28 jours, par couple page et requête. Relevé par défaut : 2026-W52, du 23/11 au 20/12, collecté le 23/12/2026 (commit `d0477ebd`) ; la collecte du 27/12 réécrira ce dossier, et l'annexe B lira alors le commit. Deux exceptions : la section 2.6 et les lignes « top 10 » de 2.2 gardent le relevé 2026-W50, sur lequel la liste des pages protégées est fondée ; une ligne qui prend un autre relevé l'écrit. « 8 » se lit « position moyenne 8 », jamais « 8e ». **Volumes** : recherches par mois en France, au volume prudent, le plus petit de trois nombres : la moyenne de douze mois d'Ahrefs, le volume de Semrush et, à partir de 100 recherches, la moyenne des trois derniers mois d'Ahrefs, pour ne pas classer sur une demande retombée (exports Ahrefs du 23/11 au 2/12/2026, Semrush des 1er et 2/12/2026). 27 requêtes absentes de ces exports gardent leur volume Semrush d'octobre 2026. « n.m. » = absente des deux outils : elle garde sa page, et son volume n'est jamais redemandé (Délégation, ci-dessus). **KD** : difficulté de 0 à 100, une note par outil ; le Domain Rating du site est de 9 (Ahrefs, 30/11/2026) ; l'ordre du travail qui en découle est en 6.5.

**Comptes** (au 25/12/2026, commit `2bb232fe`) : 426 routes au registre, dont 367 indexables et 46 non servies ; 800 requêtes attribuées (799 de `keywords.json`, 1 hors du fichier : la marque) ; 20 requêtes en attente de leur page (`docs/state/25-keywords-en-attente.json`) ; 27 pages protégées. Six autres le deviennent au relevé W52 (2.6).

## 1. Carte du funnel

### 1.1 Étape et CTA par type de page

| Type (registre) | Étape | CTA principal | CTA de tête | Intention de recherche qui fixe l'étape | Pages suivantes | Ordre |
| --- | --- | --- | --- | --- | --- | --- |
| accueil | considération | AUDIT | AUDIT | « agence ia » et la marque : le visiteur compare des agences ou revient par le nom. | piliers de service, `/cas-clients`, `/audit-ia-pme` | 3.1 |
| service pilier (avec sous-services) | considération | AUDIT | AUDIT | « agence n8n », « automatisation crm » : un prestataire pour un besoin nommé. | sous-services, cas client du silo, `/tarifs` | 3.2 |
| sous-service | considération | AUDIT | AUDIT | « chatbot sav », « agence webflow » : besoin précis, prestataire recherché. | pilier parent, cas client, `/tarifs` | 3.2 |
| service autonome (sans sous-service) | considération | AUDIT | AUDIT | « conseil ia », « automatisation make » : prestataire recherché, sans hub au-dessus. | cas client, `/tarifs`, `/audit-ia-pme` | 3.2 |
| secteur | considération | AUDIT | AUDIT | « agent ia [métier] », « automatisation comptable » : une solution pour son métier, avant de choisir le prestataire. | services cités, cas d'usage du métier, `/audit-ia-pme` | 3.5 |
| implantation | considération | AUDIT | AUDIT | « agence ia [ville] » : prestataire local recherché. | services, `/contact` | 3.6 |
| cas client | considération | AUDIT | AUDIT | Nom du client, ou lien depuis un service : le visiteur vérifie la preuve. | service utilisé, `/tarifs` | 3.7 |
| cas d'usage | considération | AUDIT | AUDIT | « ia expert comptable », « service client ia » : solution à un problème métier. | money page du silo, cas client | 3.8 |
| démonstration | considération | AUDIT | AUDIT | Preuve en situation, atteinte depuis un service. | service démontré | 3.8 |
| guide | découverte | LEAD | APPEL15 | « agent ia c'est quoi », « installer n8n » : apprendre ou faire soi-même. | lead magnet du silo, money page du silo | 3.10 |
| comparatif | découverte | LEAD | APPEL15 | « claude vs chatgpt », « n8n vs make » : choisir un outil, pas encore un prestataire. | lead magnet du silo, money page du silo | 3.11 |
| outil / lead magnet | découverte | LEAD | LEAD | « charte ia entreprise », « grille audit site web » : obtenir une ressource gratuite. | `/bienvenue/livre-blanc` (lien posé par L7a), money page du silo | 3.13 |
| diagnostic | découverte | LEAD | APPEL15 | « diagnostic ia » : se situer avant d'agir ; l'outil est la ressource. | `/audit-ia-pme` | 3.13 |
| billet de blog | découverte | LEAD | APPEL15 | Question précise ou nouveauté d'outil : lecture informative. | guide du silo, money page du silo | 3.12 |
| actualité | découverte | LEAD ; actualités Claude (catégorie `claude`) : `OFFRE_D30`, offre « déploiement Claude Team » (D30 de R1), en ligne sur `/services/licences-claude-team-enterprise` à prix publié, 999 € (« dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json:36-37`) | APPEL15 | Nouveauté d'outil datée : lecture informative. | guide du silo, money page du silo | 3.12 |
| landing page (LP) | décision | CONTACT | CONTACT | Trafic de campagne déjà qualifié ; page noindex (`src/pages/lp/[...slug].astro:29`). | `/bienvenue/contact` | 3.9 |
| tarifs | décision | CONTACT | AUDIT | « tarif agence ia » : le visiteur chiffre avant de s'engager. | `/contact` | 3.4 |
| contact | décision | CONTACT | AUDIT | Navigation ou marque : le visiteur veut écrire ou réserver. | `/bienvenue/contact` | 3.4 |
| page audit | considération | AUDIT | AUDIT | « audit ia » : choisir le premier rendez-vous avec un prestataire ; le bouton mène à l'agenda de `/contact` (`src/data/conversion.ts:4`, `:17`). | `/contact`, puis `/bienvenue/contact` | 3.3 |
| formation | décision | CONTACT | CONTACT | « formation n8n », « formation claude » : acheter une formation sur devis (Q28). | `/contact`, puis `/bienvenue/contact` | 3.2 |
| agence / institutionnelle | après-vente/confiance | AUDIT | AUDIT | Marque « waimia » : vérifier qui, où, comment. | `/audit-ia-pme`, `/cas-clients` | 3.15 |
| auteur (équipe) | après-vente/confiance | APPEL15 | APPEL15 | « simon beros » : le lecteur vérifie l'auteur, puis peut lui parler 15 minutes. | articles signés, `/agence` | 3.15 |
| légale / transparence | hors funnel | AUCUN | AUCUN | Obligation légale ou transparence. | aucune (pied de page) | 3.15 |
| hub / index | découverte | LEAD | LEAD | Navigation dans les ressources ; celles des guides, des comparatifs et des outils sont des filtres du hub Ressources (« des liens filtrables dans ressource », `docs/seo/journal.md:3721`). | contenus listés | 3.14 |
| remerciement (post-conversion) | après-vente/confiance | APPEL15 | APPEL15 | Après un téléchargement : prochaine étape légère. | cas clients, guide du silo | 3.15 |
| utilitaire (plan du site) | hors funnel | AUCUN | AUCUN | Navigation technique, noindex. | aucune | 3.15 |
| autre (page bespoke) | découverte | LEAD | LEAD | « n8n templates », exemples de landing pages : ressource à reprendre soi-même. | money page du silo | 3.14 |
| fichier non routé (préfixe _) | hors funnel | AUCUN | AUCUN | Fichier ignoré par Astro, non servi. | aucune | 3.15 |

Répartition des pages indexables : découverte 227, considération 118, décision 13, hors funnel 4, après-vente/confiance 5. Toutes les routes : découverte 227, considération 119, hors funnel 51, décision 21, après-vente/confiance 8.

Choix qui demandent une raison :

- **Secteur en considération**, pas en découverte : la requête nomme un métier et une solution (« agent ia comptable »), et le modèle `sector` porte une offre (section `id: 'offer'`, `src/lib/templates/sector.ts:535`). Le visiteur choisit une solution ; l'audit est la suite.
- **Formation en décision** : achat sur devis, sans date ni prix inventé (Q28) ; le CTA principal est la demande, pas l'audit.
- **Page audit en considération** : la page présente l'audit gratuit, l'action que la grille donne à cette étape (« considération vers audit gratuit », `29-goal-excellence-pages.md:41`) ; son bouton est `AUDIT_BOOKING_HREF`, codé `AUDIT` comme partout ailleurs (`src/data/conversion.ts:17`). `/conformite-ia`, rangée par le registre dans le même type, garde la même étape et le même CTA ; seul l'ordre de ses sections change (3.3).
- **Tarifs et contact** : un seul code par lien. Le CTA de tête est `AUDIT` (bouton de l'ouverture de `/tarifs`, bloc #rdv de `/contact`, section 3.4) ; le CTA principal, en clôture, est `CONTACT`.
- **Diagnostic** : l'outil interactif est la ressource gratuite (`LEAD:diagnostic-maturite-ia`) ; le hero garde l'appel `APPEL15`, en second depuis le 25/12/2026 : le premier bouton ouvre le questionnaire (« Faire le diagnostic », `packages/papier/textes/diagnostic.mjs:10`).
- **Remerciement et auteur** : la conversion est faite, ou le lecteur vérifie une personne ; l'appel de 15 minutes est la seule suite proportionnée.

### 1.2 Exceptions par page

Une exception change l'étape d'une page dont l'intention diffère de celle de son type (19 pages). Les douze contenus en considération (guides, comparatifs, billets) ferment sur `APPEL15` : D31 de R1 place l'« appel de 15 min sur les contenus », règle propre aux contenus qui prime sur la règle par étape (section 0) ; les pages commerciales en considération gardent `AUDIT`.

| Page | Étape | CTA principal | Raison |
| --- | --- | --- | --- |
| `/ressources/guides/choisir-agence-ia-pme` | considération | APPEL15 | « comment choisir une agence ia » : comparer des prestataires. |
| `/ressources/guides/cout-projet-ia-pme` | considération | APPEL15 | « combien coûte un projet ia » : chiffrer un achat. |
| `/ressources/guides/cout-integration-claude-pme` | considération | APPEL15 | « prix intégration claude » : chiffrer une prestation d'intégration. |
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
| `/secteurs` | considération | AUDIT | Liste des métiers : choisir sa page. |
| `/formations` | décision | CONTACT | Hub des formations : acheter une formation sur devis (Q28). |
| `/secteurs/agence` | décision | CONTACT | Partenariat marque blanche ; noindex (Q12) levé au lot P2 (Simon, 24/12/2026). |

**Un contenu qui parle d'argent** va en considération quand il chiffre une prestation, un projet, une intégration ou un développement : il aide à choisir un prestataire. Il reste en découverte quand il chiffre un outil, ou quand le coût n'est qu'une partie de ce qu'il explique. Y restent à ce titre : `/ressources/guides/refonte-site-internet` (les étapes et les redirections, le coût n'en est qu'une section) ; `/ressources/guides/second-cerveau-entreprise` (ce que c'est, quand le projet vaut son coût, prix publics des outils) ; `/blog/cout-agent-ia-toujours-actif` (trois familles d'agents du marché, et une seule sur mesure) ; `/blog/dust-avis-prix` et `/blog/make-avis-prix` (avis sur un outil) ; `/blog/expertise-cse-projet-ia` (l'expert du CSE et qui le paie, pas un prestataire d'IA).

### 1.3 Place de chaque page (426 lignes)

Une ligne par route du registre. « Rôle » : règle de la section 0. « Requête principale » : celle de la section 2.2 (requête d'origine d'abord, puis priorité et volume). Les routes non servies sont hors funnel, avec leur redirection.

<details><summary>Table complète</summary>

| Route | Type | Indexable | Étape | CTA principal | Requête principale | Note | Rôle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | accueil | oui | considération | AUDIT | « agence ia » |  | conversion |
| `/services/agents-ia` | service pilier (avec sous-services) | oui | considération | AUDIT | « agent ia entreprise » |  | conversion |
| `/services/applications-internes` | service pilier (avec sous-services) | oui | considération | AUDIT | « application métier sur mesure » |  | conversion |
| `/services/automatisations` | service pilier (avec sous-services) | oui | considération | AUDIT | « automatisation des processus » |  | conversion |
| `/services/branding` | service pilier (avec sous-services) | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:288) | - |
| `/services/crm-scoring-routing` | service pilier (avec sous-services) | oui | considération | AUDIT | « automatisation crm » |  | conversion |
| `/services/donnees-reporting` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence data ia » |  | conversion |
| `/services/integration-claude` | service pilier (avec sous-services) | oui | considération | AUDIT | « claude entreprise » |  | conversion |
| `/services/landing-pages-tunnels` | service pilier (avec sous-services) | oui | considération | AUDIT | « création landing page » |  | conversion |
| `/services/prospection-automatisee` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence de prospection b2b » |  | conversion |
| `/services/seo-geo-contenu` | service pilier (avec sous-services) | oui | considération | AUDIT | « agence seo pme » |  | conversion |
| `/services/sequences-de-suivi` | service pilier (avec sous-services) | oui | considération | AUDIT | « relance automatique devis » |  | conversion |
| `/services/site-web-ia` | service pilier (avec sous-services) | oui | considération | AUDIT | « création site internet pme » |  | conversion |
| `/services/agent-qualification-leads` | sous-service | oui | considération | AUDIT | « agent ia qualification leads » |  | conversion |
| `/services/agent-support-client` | sous-service | oui | considération | AUDIT | « agence chatbot » |  | conversion |
| `/services/agent-traitement-documents` | sous-service | oui | considération | AUDIT | « automatisation des documents » |  | conversion |
| `/services/agents-ia-open-source` | sous-service | oui | considération | AUDIT | « agence agent ia open source » |  | conversion |
| `/services/application-mobile` | sous-service | oui | considération | AUDIT | « développement application mobile » |  | conversion |
| `/services/audit-seo-technique` | sous-service | oui | considération | AUDIT | « agence audit seo » |  | conversion |
| `/services/automatisation-n8n` | sous-service | oui | considération | AUDIT | « agence n8n » |  | conversion |
| `/services/automatisation-reseaux-sociaux` | sous-service | oui | considération | AUDIT | « automatisation réseaux sociaux » |  | conversion |
| `/services/back-office-sur-mesure` | sous-service | oui | considération | AUDIT | « back office sur mesure » |  | conversion |
| `/services/centralisation-donnees` | sous-service | oui | considération | AUDIT | « centralisation des données » |  | conversion |
| `/services/charte-graphique-brand-book` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:292) | - |
| `/services/cold-email-b2b` | sous-service | oui | considération | AUDIT | « cold email b2b » |  | conversion |
| `/services/identite-de-marque` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:289) | - |
| `/services/integration-chatgpt-openai` | sous-service | oui | considération | AUDIT | « chatgpt entreprise » |  | conversion |
| `/services/integration-crm` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/crm-scoring-routing (astro.config.mjs:287) | - |
| `/services/integration-hermes-agent` | sous-service | oui | considération | AUDIT | « hermes agent entreprise » |  | conversion |
| `/services/integration-mistral-ai` | sous-service | oui | considération | AUDIT | « agence intégration mistral ai » |  | conversion |
| `/services/integration-openclaw` | sous-service | oui | considération | AUDIT | « agence openclaw » |  | conversion |
| `/services/landing-page-google-ads` | sous-service | oui | considération | AUDIT | « landing page google ads » |  | conversion |
| `/services/lovable` | sous-service | oui | considération | AUDIT | « agence lovable » |  | conversion |
| `/services/mvp-saas` | sous-service | oui | considération | AUDIT | « développement saas sur mesure » |  | conversion |
| `/services/naming-et-positionnement` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:291) | - |
| `/services/portail-client` | sous-service | oui | considération | AUDIT | « portail client sur mesure » |  | conversion |
| `/services/prospection-linkedin` | sous-service | oui | considération | AUDIT | « prospection linkedin » |  | conversion |
| `/services/redaction-seo-contenu` | sous-service | oui | considération | AUDIT | « agence rédaction seo » |  | conversion |
| `/services/referencement-ia` | sous-service | oui | considération | AUDIT | « agence geo » |  | conversion |
| `/services/refonte-de-marque` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (astro.config.mjs:290) | - |
| `/services/relance-devis` | sous-service | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/sequences-de-suivi (astro.config.mjs:293) | - |
| `/services/seo-local` | sous-service | oui | considération | AUDIT | « agence seo local » |  | conversion |
| `/services/shopify` | sous-service | oui | considération | AUDIT | « agence shopify » |  | conversion |
| `/services/site-internet-artisan` | sous-service | oui | considération | AUDIT | « création site internet artisan » |  | conversion |
| `/services/site-internet-avocat` | sous-service | oui | considération | AUDIT | « création site internet avocat » |  | conversion |
| `/services/site-internet-expert-comptable` | sous-service | oui | considération | AUDIT | « création site internet expert comptable » |  | conversion |
| `/services/social-selling-ia` | sous-service | oui | considération | AUDIT | « agence social selling » |  | conversion |
| `/services/sur-mesure-headless` | sous-service | oui | considération | AUDIT | « développement web sur mesure » |  | conversion |
| `/services/webflow` | sous-service | oui | considération | AUDIT | « agence webflow » |  | conversion |
| `/services/wordpress` | sous-service | oui | considération | AUDIT | « agence wordpress » |  | conversion |
| `/services/agent-vocal-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « agent vocal ia » |  | conversion |
| `/services/automatisation-make` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence make » |  | conversion |
| `/services/base-de-connaissance-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « base de connaissance ia entreprise » |  | conversion |
| `/services/consultant-ia-claude` | service autonome (sans sous-service) | oui | considération | AUDIT | « conseil ia » |  | conversion |
| `/services/developpement-sur-mesure` | service autonome (sans sous-service) | oui | considération | AUDIT | « développement logiciel sur mesure » |  | conversion |
| `/services/erp-crm-sur-mesure` | service autonome (sans sous-service) | oui | considération | AUDIT | « erp sur mesure » |  | conversion |
| `/services/ia-marketing` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence ia marketing » |  | conversion |
| `/services/implementation-ia-pme` | service autonome (sans sous-service) | oui | considération | AUDIT | « intégration ia » |  | conversion |
| `/services/licences-claude-team-enterprise` | service autonome (sans sous-service) | oui | considération | AUDIT | « claude enterprise » |  | conversion |
| `/services/maintenance-growth` | service autonome (sans sous-service) | oui | considération | AUDIT | « maintenance site internet » |  | conversion |
| `/services/publicite-en-ligne` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence google ads » |  | conversion |
| `/services/systeme-acquisition` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence de génération de leads » |  | conversion |
| `/services/systeme-commercial` | service autonome (sans sous-service) | oui | considération | AUDIT | « développement commercial b2b » |  | conversion |
| `/services/systemes-operationnels-ia` | service autonome (sans sous-service) | oui | considération | AUDIT | « agence automatisation » |  | conversion |
| `/services/template-service-ref` | service autonome (sans sous-service) | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services (astro.config.mjs:225) | - |
| `/secteurs/agence` | secteur | noindex | décision | CONTACT | - | exception : Partenariat marque blanche ; noindex (Q12) levé au lot P2 (Simon, 24/12/2026). | conversion |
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
| `/cas-clients/isabelle-diaz-naturopathe` | cas client | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-clients (src/data/depublished.ts:126) | - |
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
| `/cas-usages/rh` | cas d'usage | oui | considération | AUDIT | « automatisation des processus rh » |  | conversion |
| `/cas-usages/standardiser-processus` | cas d'usage | oui | considération | AUDIT | « standardiser les opérations » |  | conversion |
| `/cas-usages/support-sav` | cas d'usage | oui | considération | AUDIT | « automatisation service client » |  | conversion |
| `/demonstrations/avant-apres` | démonstration | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:57) | - |
| `/demonstrations/integration-claude` | démonstration | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/integration-claude (astro.config.mjs:299) | - |
| `/demonstrations/site-web-intelligent` | démonstration | noindex | considération | AUDIT | - |  | conversion |
| `/ressources/guides/accompagnement-ia-pme` | guide | oui | considération | APPEL15 | « accompagnement ia » | exception : « accompagnement ia » : chercher un prestataire ; guide du silo conseil. | conversion |
| `/ressources/guides/agent-ia-definition` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia » |  | notoriété |
| `/ressources/guides/agent-sav-architecture` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « architecture agent ia sav » |  | notoriété |
| `/ressources/guides/ai-act-pme-calendrier` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /blog/ai-act-pme-utilisatrice-ia (src/data/depublished.ts:101) | - |
| `/ressources/guides/aides-financement-projet-ia` | guide | oui | découverte | LEAD:calculateur-roi-ia | « financement ia pme » |  | notoriété |
| `/ressources/guides/audit-geo-pme` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « audit geo » |  | notoriété |
| `/ressources/guides/automatisation-comptable` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | - | redirection suspendue (section 2.3) | notoriété |
| `/ressources/guides/automatisation-factures-fournisseurs-pme` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « automatisation factures fournisseurs » |  | notoriété |
| `/ressources/guides/cahier-des-charges-site-internet` | guide | oui | découverte | LEAD:grille-audit-site-internet | « cahier des charges site internet » |  | notoriété |
| `/ressources/guides/chatbot-transparence-article-50` | guide | oui | découverte | LEAD:charte-ia-entreprise | « chatbot et ai act » |  | notoriété |
| `/ressources/guides/chatgpt` | guide | oui | découverte | LEAD:charte-ia-entreprise | « fonctionnement de chatgpt » |  | notoriété |
| `/ressources/guides/chatgpt-business` | guide | oui | découverte | LEAD:charte-ia-entreprise | « chatgpt business » |  | notoriété |
| `/ressources/guides/chatgpt-dots` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « chatgpt dots » |  | notoriété |
| `/ressources/guides/chatgpt-navigateur-cloud-entreprise` | guide | oui | découverte | LEAD:charte-ia-entreprise | « chatgpt navigateur cloud » |  | notoriété |
| `/ressources/guides/choisir-agence-ia-pme` | guide | oui | considération | APPEL15 | « choisir agence ia pme » | exception : « comment choisir une agence ia » : comparer des prestataires. | conversion |
| `/ressources/guides/claude-api` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude api » |  | notoriété |
| `/ressources/guides/claude-code-entreprise` | guide | oui | découverte | LEAD:checklist-90-jours-claude | « claude code prix » |  | notoriété |
| `/ressources/guides/claude-code-mods` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « mods claude code » |  | notoriété |
| `/ressources/guides/claude-cowork` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude cowork » |  | notoriété |
| `/ressources/guides/claude-design` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude design » |  | notoriété |
| `/ressources/guides/claude-desktop` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude desktop » |  | notoriété |
| `/ressources/guides/claude-duet` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « claude duet » |  | notoriété |
| `/ressources/guides/claude-en-panne` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude en panne » |  | notoriété |
| `/ressources/guides/claude-finance-pme` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/finance-comptabilite (src/data/depublished.ts:96) | - |
| `/ressources/guides/claude-fonctionnalites-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude prix » |  | notoriété |
| `/ressources/guides/claude-for-small-business` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude for small business » |  | notoriété |
| `/ressources/guides/claude-gratuit` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude gratuit » |  | notoriété |
| `/ressources/guides/claude-ia` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude ia » |  | notoriété |
| `/ressources/guides/claude-in-chrome-entreprise` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude extension » |  | notoriété |
| `/ressources/guides/claude-managed-agents` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « claude agent » |  | notoriété |
| `/ressources/guides/claude-plugins-entreprise` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude plugins » |  | notoriété |
| `/ressources/guides/claude-pme` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « déployer claude pme » |  | notoriété |
| `/ressources/guides/claude-rgpd-pme` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude rgpd » |  | notoriété |
| `/ressources/guides/claude-skills` | guide | oui | découverte | LEAD:pack-skills-claude-pme | « claude skills » |  | notoriété |
| `/ressources/guides/claude-tpe` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-pme (src/data/depublished.ts:100) | - |
| `/ressources/guides/combien-coute-un-agent-ia-pme` | guide | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/cout-projet-ia-pme (src/data/depublished.ts:99) | - |
| `/ressources/guides/cout-integration-claude-pme` | guide | oui | considération | APPEL15 | « prix intégration claude » | exception : « prix intégration claude » : chiffrer une prestation d'intégration. | conversion |
| `/ressources/guides/cout-projet-ia-pme` | guide | oui | considération | APPEL15 | « combien coûte un projet ia » | exception : « combien coûte un projet ia » : chiffrer un achat. | conversion |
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
| `/ressources/guides/installer-n8n` | guide | oui | découverte | LEAD:grille-taches-a-automatiser | « installer n8n » |  | notoriété |
| `/ressources/guides/llm-rag-dirigeant` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « llm » |  | notoriété |
| `/ressources/guides/mcp-claude` | guide | oui | découverte | LEAD:kit-conformite-claude-entreprise | « mcp claude » |  | notoriété |
| `/ressources/guides/mesurer-visibilite-ia-chatgpt` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « surveiller visibilité ia chatgpt » |  | notoriété |
| `/ressources/guides/mistral-ai` | guide | oui | découverte | LEAD:charte-ia-entreprise | « le chat mistral » |  | notoriété |
| `/ressources/guides/mode-agent-chatgpt-agents-claude` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « mode agent chatgpt » |  | notoriété |
| `/ressources/guides/n8n-auto-heberge-rgpd` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « n8n self hosted » |  | notoriété |
| `/ressources/guides/n8n-prix` | guide | oui | découverte | LEAD:calculateur-roi-ia | « n8n prix » |  | notoriété |
| `/ressources/guides/nod-n8n` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « nod n8n » |  | notoriété |
| `/ressources/guides/openclaw` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « openclaw » |  | notoriété |
| `/ressources/guides/prompt-engineering-pme` | guide | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « comment faire un bon prompt ia » |  | notoriété |
| `/ressources/guides/publicite-chatgpt` | guide | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « publicité chatgpt » |  | notoriété |
| `/ressources/guides/quel-modele-claude-choisir` | guide | oui | découverte | LEAD:guide-achat-claude-pme | « claude opus » |  | notoriété |
| `/ressources/guides/refonte-logiciel-metier` | guide | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « refonte logiciel » |  | notoriété |
| `/ressources/guides/refonte-site-internet` | guide | oui | découverte | LEAD:grille-audit-site-internet | « refonte site internet » |  | notoriété |
| `/ressources/guides/rgpd-agents-ia-checklist` | guide | oui | découverte | LEAD:grille-cadrage-agent-ia | « rgpd et agents ia » |  | notoriété |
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
| `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | comparatif | oui | considération | APPEL15 | « lovable vs agence web » | exception : Outil contre développement sur mesure. | conversion |
| `/ressources/comparatifs/meilleurs-crm-pme` | comparatif | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « meilleur crm pme » |  | notoriété |
| `/ressources/comparatifs/mistral-vs-claude-pme` | comparatif | oui | découverte | LEAD:kit-conformite-claude-entreprise | « mistral vs claude » |  | notoriété |
| `/ressources/comparatifs/n8n-vs-make` | comparatif | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n vs make » |  | notoriété |
| `/ressources/comparatifs/n8n-vs-make-vs-zapier` | comparatif | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/comparatifs/n8n-vs-make (src/data/depublished.ts:124) | - |
| `/ressources/comparatifs/site-web-intelligent-vs-wordpress` | comparatif | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/site-web-ia (src/data/depublished.ts:58) | - |
| `/ressources/outils/calculateur-roi-ia` | outil / lead magnet | oui | découverte | LEAD:calculateur-roi-ia | « calcul roi ia » |  | conversion |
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
| `/ressources/outils/score-maturite-ia` | outil / lead magnet | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (astro.config.mjs:302) | - |
| `/ressources/diagnostics/claude-pme` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/guides/claude-pme (src/data/depublished.ts:52) | - |
| `/ressources/diagnostics/maturite-ia` | diagnostic | oui | découverte | LEAD:diagnostic-maturite-ia | « diagnostic ia » |  | conversion |
| `/ressources/diagnostics/referent-ia` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (src/data/depublished.ts:53) | - |
| `/ressources/diagnostics/site-web-intelligent` | diagnostic | non servie | hors funnel | AUCUN | - | non servie : 301 vers /ressources/diagnostics/maturite-ia (src/data/depublished.ts:54) | - |
| `/blog/acces-agent-ia-identifiants-pme` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia accès identifiants entreprise » |  | notoriété |
| `/blog/agent-de-code-ci-github-actions` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude code github » |  | notoriété |
| `/blog/claude-code-gitlab-ci` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « claude code gitlab » |  | notoriété |
| `/blog/agent-ia-24-7-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « agent ia 24/7 pour pme » |  | notoriété |
| `/blog/agent-ia-entreprise-exemples` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « exemples agent ia entreprise » |  | notoriété |
| `/blog/agent-ia-gratuit` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia gratuit » |  | notoriété |
| `/blog/agent-ia-toujours-actif-missions-pme` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia toujours actif exemples » |  | notoriété |
| `/blog/agent-ia-vs-automatisation-classique-2026` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « ia vs automatisation » |  | notoriété |
| `/blog/agents-ia-toujours-actifs-pme` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia toujours actif » |  | notoriété |
| `/blog/ai-act-article-50-images-publicitaires` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « image publicitaire ia obligation de signaler » |  | notoriété |
| `/blog/ai-act-pme-utilisatrice-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ai act obligations entreprise » |  | notoriété |
| `/blog/aides-regionales-diagnostic-ia` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « diagnostic ia région financé » |  | notoriété |
| `/blog/ai-caiq-questionnaire-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « ai-caiq » |  | notoriété |
| `/blog/ai-mode-google-ai-overviews-pme` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « ai mode » |  | notoriété |
| `/blog/analyser-avis-clients-ia-rgpd` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « analyser avis clients ia » |  | notoriété |
| `/blog/apparaitre-dans-chatgpt-pme` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « apparaître sur chatgpt » |  | notoriété |
| `/blog/application-metier-exemples-pme` | billet de blog | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « application métier » |  | notoriété |
| `/blog/applications-internes-build-vs-buy-pme` | billet de blog | oui | considération | APPEL15 | « développer ou acheter un outil métier » | exception : Développer ou acheter. | conversion |
| `/blog/architecte-ia-role-pme` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « architecte ia » |  | notoriété |
| `/blog/audit-site-internet-pme` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « audit site internet » |  | notoriété |
| `/blog/automatisation-processus-metiers-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/automatisations (src/data/depublished.ts:98) | - |
| `/blog/automatiser-relance-devis-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatiser relance devis n8n » |  | notoriété |
| `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil` | billet de blog | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « automatiser les relances b2b sans commercial » |  | notoriété |
| `/blog/automatiser-veille-claude-n8n` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatiser sa veille avec n8n » |  | notoriété |
| `/blog/avis-n8n-vs-zapier-2026` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n vs zapier » |  | notoriété |
| `/blog/bloquer-entrainement-ia-robots-txt` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « bloquer entraînement ia robots.txt » |  | notoriété |
| `/blog/cabler-son-crm-en-10-jours` | billet de blog | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « configurer son crm en 10 jours » |  | notoriété |
| `/blog/cahier-des-charges-refonte-site` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « cahier des charges refonte site internet » |  | notoriété |
| `/blog/chatbot-rh-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/rh (src/data/depublished.ts:103) | - |
| `/blog/chatgpt-dots-regles-personnalisees-approbations` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « chatgpt dots règles » |  | notoriété |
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
| `/blog/cles-api-automatisation-securite-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « clé api sécurité automatisation » |  | notoriété |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « cloud souverain français » |  | notoriété |
| `/blog/cnil-email-professionnel-devine-prospection` | billet de blog | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « reconstitution adresse email professionnelle cnil » |  | notoriété |
| `/blog/combien-coute-logiciel-metier-sur-mesure` | billet de blog | oui | considération | APPEL15 | « combien coûte un logiciel métier sur mesure » | exception : Chiffrer un achat sur mesure. | conversion |
| `/blog/comptes-ia-personnels-depart-salarie` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « départ salarié compte ia personnel » |  | notoriété |
| `/blog/connecter-claude-wordpress-shopify-mcp` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « claude et wordpress » |  | notoriété |
| `/blog/consultation-cse-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « consultation cse ia » |  | notoriété |
| `/blog/contenu-ia-seo-google-penalise` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « google contenu ia » |  | notoriété |
| `/blog/cout-agent-ia-toujours-actif` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « coût agent ia toujours actif » |  | notoriété |
| `/blog/creer-agent-ia-claude` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « agent ia claude » |  | notoriété |
| `/blog/data-act-changement-fournisseur-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « data act frais de changement fournisseur » |  | notoriété |
| `/blog/dossier-competences-ia-esn` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « dossier de compétences ia » |  | notoriété |
| `/blog/dust-avis-prix` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « dust avis » |  | notoriété |
| `/blog/dust-vs-agent-sur-mesure` | billet de blog | oui | considération | APPEL15 | « dust vs agent sur mesure » | exception : Outil du marché contre agent sur mesure. | conversion |
| `/blog/etre-cite-par-perplexity` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « comment être référencé sur perplexity » |  | notoriété |
| `/blog/expertise-cse-projet-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « expertise cse nouvelles technologies ia » |  | notoriété |
| `/blog/facture-electronique-reception-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « facturation électronique date » |  | notoriété |
| `/blog/faux-avis-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « faux avis ia » |  | notoriété |
| `/blog/formation-ia-cpf-qualiopi` | billet de blog | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « formation ia cpf » |  | notoriété |
| `/blog/formation-ia-finance-pme` | billet de blog | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « formation ia finance » |  | notoriété |
| `/blog/formation-ia-generative-pme` | billet de blog | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « formation ia générative pme » |  | notoriété |
| `/blog/formation-ia-marketing-pme` | billet de blog | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « formation ia marketing » |  | notoriété |
| `/blog/formation-ia-rh-pme` | billet de blog | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « formation ia rh » |  | notoriété |
| `/blog/forward-deployed-engineer` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « forward deployed engineer » |  | notoriété |
| `/blog/fusionner-chatgpt-personnel-business` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « migrer compte chatgpt personnel vers business » |  | notoriété |
| `/blog/gemini-decision-2-automatisation` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « gemini decision 2 » |  | notoriété |
| `/blog/gems-gemini-competences-workspace` | billet de blog | oui | découverte | LEAD:pack-skills-claude-pme | « gems gemini compétences » |  | notoriété |
| `/blog/geo-local-recommande-par-les-ia` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « geo local » |  | notoriété |
| `/blog/google-workspace-agents-ia-mcp` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « google workspace agents ia mcp » |  | notoriété |
| `/blog/gpt-actions-personnalisees-mcp` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « actions personnalisées gpt plugin » |  | notoriété |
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
| `/blog/ia-equipe-commerciale` | billet de blog | oui | découverte | LEAD:checklist-systeme-commercial-automatise | « ia équipe commerciale » |  | notoriété |
| `/blog/ia-esn` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia pour esn » |  | notoriété |
| `/blog/ia-organisme-de-formation` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « ia organisme de formation » |  | notoriété |
| `/blog/ia-pme-guide-complet-2026` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « guide intelligence artificielle pme » |  | notoriété |
| `/modeles-ia` | billet de blog | oui | découverte | LEAD:diagnostic-maturite-ia | « modèles ia » |  | notoriété |
| `/blog/ia-pme-industrielle` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /secteurs/industrie-logistique (src/data/depublished.ts:119) | - |
| `/blog/ia-pour-powerpoint-entreprise` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « ia pour powerpoint » |  | notoriété |
| `/blog/ia-reponse-appel-offres-pme` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « ia réponse appel d'offres » |  | notoriété |
| `/blog/ia-rh-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/rh (src/data/depublished.ts:102) | - |
| `/blog/ia-sav-pme` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /cas-usages/support-sav (src/data/depublished.ts:95) | - |
| `/blog/ia-zendesk-intercom-vs-assistant` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « ia zendesk ou chatgpt service client » |  | notoriété |
| `/blog/impulsion-ia-2027-dialogue-social` | billet de blog | oui | découverte | LEAD:plan-montee-en-competence-ia-equipe | « impulsion ia 2027 » |  | notoriété |
| `/blog/installer-hermes-agent-premier-agent` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « installer hermes agent » |  | notoriété |
| `/blog/landing-page-qui-convertit-methode-2026` | billet de blog | non servie | hors funnel | AUCUN | - | non servie : 301 vers /services/landing-pages-tunnels (src/data/depublished.ts:67) | - |
| `/blog/limova-avis-alternative` | billet de blog | oui | considération | APPEL15 | « limova avis » | exception : Avis sur un outil et alternative sur mesure. | conversion |
| `/blog/logiciel-seo-ia-pme` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « logiciel seo ia pour pme » |  | notoriété |
| `/blog/make-avis-prix` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « make avis » |  | notoriété |
| `/blog/make-gestion-erreurs-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « make gestion des erreurs » |  | notoriété |
| `/blog/meilleure-ia-pour-coder` | billet de blog | oui | découverte | LEAD:guide-achat-claude-pme | « meilleure ia pour coder » |  | notoriété |
| `/blog/microsoft-365-copilot-avis-prix` | billet de blog | oui | découverte | LEAD:calculateur-roi-ia | « microsoft 365 copilot prix » |  | notoriété |
| `/blog/mods-claude-code-securite-pme` | billet de blog | oui | découverte | LEAD:kit-conformite-claude-entreprise | « mods claude code sécurité » |  | notoriété |
| `/blog/n8n-c-est-quoi` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n c'est quoi » |  | notoriété |
| `/blog/openclaw-2-0-migration-changements` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « openclaw 2.0 » |  | notoriété |
| `/blog/plafond-depense-api-ia` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « plafond dépense api openai » |  | notoriété |
| `/blog/poc-ou-mvp-differences-pme` | billet de blog | oui | découverte | LEAD:modele-cahier-des-charges-application-metier | « poc mvp » |  | notoriété |
| `/blog/questionnaire-securite-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questionnaire de sécurité fournisseur ia » |  | notoriété |
| `/blog/questionnaire-securite-portail-achat` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questionnaire sécurité portail fournisseur » |  | notoriété |
| `/blog/questions-editeur-logiciel-fonction-ia` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « questions fournisseur ia saas » |  | notoriété |
| `/blog/refonte-site-seo-sans-perdre-trafic` | billet de blog | oui | découverte | LEAD:grille-audit-site-internet | « refonte seo » |  | notoriété |
| `/blog/registre-maitrise-ia-article-4` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « registre maîtrise ia article 4 » |  | notoriété |
| `/blog/relance-factures-impayees-automatique-pme` | billet de blog | oui | découverte | LEAD:pack-skills-claude-pme | « relance factures impayées automatique » |  | notoriété |
| `/blog/remplacer-excel-par-une-application` | billet de blog | oui | considération | APPEL15 | « remplacer excel par une application » | exception : Quand, comment, combien : chiffrer un remplacement sur mesure. | conversion |
| `/blog/risques-claude-pme` | billet de blog | oui | découverte | LEAD:charte-ia-entreprise | « risques claude pme » |  | notoriété |
| `/blog/saisie-automatique-factures-pme` | billet de blog | oui | découverte | LEAD:grille-taches-a-automatiser | « automatisation de la saisie comptable » |  | notoriété |
| `/blog/securiser-openclaw-checklist` | billet de blog | oui | découverte | LEAD:grille-cadrage-agent-ia | « sécuriser openclaw » |  | notoriété |
| `/blog/seo-geo-etre-cite-par-les-ia-generatives` | billet de blog | oui | découverte | LEAD:grille-audit-visibilite-ia-geo | « generative engine optimization » |  | notoriété |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | billet de blog | oui | découverte | LEAD:modele-tableau-de-bord-pme | « exemple de tableau de bord » |  | notoriété |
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
| `/blog/hermes-agent-v0-22-modeles-locaux-connecteurs` | actualité | oui | découverte | LEAD:grille-cadrage-agent-ia | « hermes agent v0.22 » |  | notoriété |
| `/blog/mistral-5-nano-flash-pme` | actualité | oui | découverte | LEAD:charte-ia-entreprise | « mistral 5 » |  | notoriété |
| `/blog/n8n-3-stable-migration` | actualité | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n 3 » |  | notoriété |
| `/blog/n8n-self-healing-workflows` | actualité | oui | découverte | LEAD:grille-cadrage-agent-ia | « n8n self-healing » |  | notoriété |
| `/blog/plugin-make-claude` | actualité | oui | découverte | LEAD:grille-cadrage-agent-ia | « plugin make claude » |  | notoriété |
| `/lp/hub` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/implementation-ia` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/logiciel-metier` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/site-web-intelligent` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/systeme-acquisition` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/systeme-ia-marketing` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/lp/visibilite-google-ia` | landing page (LP) | noindex | décision | CONTACT | - |  | conversion |
| `/tarifs` | tarifs | oui | décision | CONTACT | « tarif agence ia » |  | conversion |
| `/tarifs/marketing-digital` | tarifs | oui | décision | CONTACT | « prix site internet » |  | conversion |
| `/contact` | contact | oui | décision | CONTACT | - |  | conversion |
| `/audit-ia-pme` | page audit | oui | considération | AUDIT | « audit ia » |  | conversion |
| `/audit-site-web-intelligent` | page audit | non servie | hors funnel | AUCUN | - | non servie : 301 vers /audit-ia-pme (src/data/depublished.ts:50) | - |
| `/conformite-ia` | page audit | oui | considération | AUDIT | « conformité ia » |  | conversion |
| `/formations/agents-ia` | formation | oui | décision | CONTACT | « formation agent ia » |  | conversion |
| `/formations/automatisation` | formation | oui | décision | CONTACT | « formation automatisation ia » |  | conversion |
| `/formations/chatgpt` | formation | oui | décision | CONTACT | « formation chatgpt » |  | conversion |
| `/formations/claude` | formation | oui | décision | CONTACT | « formation claude » |  | conversion |
| `/formations/claude-code` | formation | oui | décision | CONTACT | « formation claude code » |  | conversion |
| `/formations/ia-entreprise` | formation | oui | décision | CONTACT | « formation ia dirigeant » |  | conversion |
| `/formations/ia-hotellerie-restauration` | formation | oui | décision | CONTACT | « formation ia restaurant » |  | conversion |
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
| `/secteurs` | hub / index | oui | considération | AUDIT | - | exception : Liste des métiers : choisir sa page. | conversion |
| `/ressources` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/ressources/comparatifs` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/ressources/guides` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/ressources/outils` | hub / index | oui | découverte | LEAD:diagnostic-maturite-ia | - |  | notoriété |
| `/services` | hub / index | oui | considération | AUDIT | « prestataire ia » | exception : Catalogue des services : comparer les offres. | conversion |
| `/bienvenue/contact` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  | conversion |
| `/bienvenue/livre-blanc` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  | conversion |
| `/bienvenue/newsletter` | remerciement (post-conversion) | hors sitemap | après-vente/confiance | APPEL15 | - |  | conversion |
| `/plan-du-site` | utilitaire (plan du site) | hors sitemap | hors funnel | AUCUN | - |  | - |
| `/ressources/exemples-landing-pages` | autre (page bespoke) | oui | découverte | LEAD:grille-audit-site-internet | « landing page exemple » |  | notoriété |
| `/ressources/templates-n8n` | autre (page bespoke) | oui | découverte | LEAD:grille-taches-a-automatiser | « n8n templates » |  | notoriété |
| `/_audit-site-web-intelligent` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/_expertise-claude` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/demonstrations/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/equipe/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/ressources/diagnostics/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |
| `/secteurs/_index` | fichier non routé (préfixe _) | non servie | hors funnel | AUCUN | - | non servie : fichier ignoré par Astro | - |

</details>

### 1.4 Pages à créer (aucune aujourd'hui)

Une page qui n'est pas servie n'a pas sa place en 1.3 (une ligne par route du registre, contrôle P1) ni en 2.2 (cible servie et indexable, contrôle Q2) : la ligne et la requête y entrent au lot qui crée la page (registre 30-, 1.3, 2.2, `docs/seo/keywords.json`). Ce tableau porte, d'ici là, ce que 1.3 et 2.2 porteraient, pour que le lot le lise. Une requête déjà suivie, qu'une page servie porte en attendant, garde sa ligne en 2.2 ; la dernière colonne y nomme la page à créer et son lot. Les deux pages qu'il portait, `/modeles-ia` et `/secteurs`, sont créées (PR #395, 25/12/2026) et décrites sous le tableau.

| Route | Type | Étape | CTA principal | Requête | Title proposé | H1 proposé | Méta proposée | Lot | Volume |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

`/modeles-ia` : la décision de Simon des 12 et 13/12/2026 (`29-goal-excellence-pages.md` §14) : « il peut y avoir une page dédié oui », page `/modeles-ia` (Article, texte suivi, une section par modalité), prototype `modeles-ia` du canevas Ressources, à la version de la liste à jour (6.1 ; `35-modeles-prototypes.md` §7). Créée le 25/12/2026 (lot n° 6, fiche L15) : title « Modèles d'IA en entreprise : texte, image, vidéo, voix », H1 « Modèles d'IA en entreprise, usage par usage », texte dans `packages/papier/textes/modeles-ia.mjs`. Sa requête, « modèles ia », est absente des exports Ahrefs et Semrush : elle se juge sur ses impressions GSC. Sa section texte lie `/ressources/guides/llm-rag-dirigeant`, qui porte « llm » (2.2).

`/secteurs`, la liste des métiers (Simon, 24/12/2026), est la porte « Métiers » du menu (4.2, L14). Créée le 25/12/2026 (lot n° 6, fiche L7e) : la redirection vers `/services` est retirée de `src/data/depublished.ts`, le texte est dans `packages/papier/textes/index-secteurs.mjs`. Étape considération, `AUDIT`, comme les autres listes d'offres (1.2) ; aucune requête, comme les hubs de navigation (2.4) ; son ordre est en 3.14. Trois liens contextuels y mènent.

**Quatre pages de service créées le 24/12/2026** (PR #393, commit `dc8305e8`) : `/services/application-mobile`, `/services/site-internet-artisan`, `/services/site-internet-avocat` et `/services/site-internet-expert-comptable`. Leur ligne est en 1.3, leurs requêtes en 2.2. Un lot qui les réécrit garde ce qui suit.

- **Une page par métier** (Simon, 24/12/2026) : trois pour commencer, aucune sur un métier de la santé pour l'instant. Google le justifie : le 24/12/2026 (google.fr, Bordeaux, relevé à la main, sans trace au dépôt), les neuf résultats de « création site internet avocat » et les neuf de « agence seo expert comptable » étaient dédiés au métier ; « création site internet artisan » mêlait offres et guides. La page du secteur garde l'IA du métier et lie la page du site. « création site internet notaire » (147) reste sur `/secteurs/juridique` : aucune page n'est décidée pour ce métier.
- **Prix.** Ceux de 3.4 : site vitrine de cinq pages, 2 000 € HT, options à prix fixe. La page dit ce que chaque prix comprend et ce qu'il laisse dehors ; le site se prend seul. L'application mobile est la seule des quatre vendue sur devis, dès 3 000 € HT.
- **Règles de l'avocat**, sur la page et dans le site livré : l'article 10 du RIN (https://cnb.avocat.fr/medias/rinconsolide-final---maj-05112026-6aee010904c353.80943467.pdf, version au 5/11/2026) et le vademecum de communication du CNB (https://cnb.avocat.fr/medias/cnb-vademecum-communication-des-avocats-2023-68f7815619c912.87094910.pdf). Aucune mention comparative, « spécialiste » réservé au titulaire du certificat (10.2) ; toute publicité est communiquée sans délai au conseil de l'Ordre, et une sollicitation personnalisée ne passe ni par le téléphone ni par le SMS (10.3) ; le conseil de l'Ordre est informé sans délai de l'ouverture du site et de ses noms de domaine, le domaine porte le nom de l'avocat ou du cabinet, aucun encart publicitaire (10.5). La relance proposée à un cabinet se fait donc par e-mail.
- **Règles de l'expert-comptable** : le décret 2012-432 du 30 mars 2012, articles 151 à 154 et 158, cités sur la page.
- **Preuve.** Artisan : `/cas-clients/desangles-peinture`, un artisan peintre. Aucun cas publié n'est un cabinet : l'avocat montre `/cas-clients/createca`, l'expert-comptable `/cas-clients/amploi`, et chaque page le dit. Aucun cas ne montre une application mobile non plus : la page le dit et renvoie aux applications métier livrées.
- **Liens.** Chacune en reçoit trois au moins dans le texte d'autres pages, ce que la garde de la CI exige. La page du secteur en fait partie : quand P2 la réécrit, un renvoi vers la page du métier y remplace l'offre complète (3.5, rang 9).

## 2. Requêtes

### 2.1 Règles

1. Une requête vise une page et une seule ; une page indexable porte au moins une requête, ou « aucune » avec sa raison (section 2.4).
2. La cible est une page servie et indexable (registre : « oui » ou « inconnu »), jamais la source d'une redirection.
3. Les recommandations Ahrefs et Semrush priment sur l'intuition du juge pour le choix de la cible (« Elle prime sur l'intuition du juge », `29-goal-excellence-pages.md:73`) ; quand une tâche R2 livrée plus tard a créé une page dédiée, la page dédiée l'emporte et la recommandation devient une section qui la lie (« agent ia gratuit »).
4. Les pages protégées gardent leur requête par défaut, choix des données (section 0, section 2.6) ; un lot nommé peut la changer avec sa mesure.
5. `keywords.json` porte depuis le 22/12 les requêtes de cette table et leur volume. Restent les 56 changements de cible (« recibler »), les requêtes principales et les requêtes ajoutées de 2.9, et la carte `docs/seo/carte-thematique-waimia.csv`, périmée par endroits (pilier `automatisations` pour « agence automatisation ia », secteurs notés noindex) : une PR dédiée les aligne (lot L1, décision du 6/12, `21-goal-seo-geo-registre.md:88`).
6. La série « mot + claude + pme ou tpe » (test, charte, dangers, sensibilisation : 26 requêtes au relevé W52, un seul clic) a la forme d'un outil de suivi, pas d'une demande : origine déduite, non prouvée. Ses requêtes gardent leur page en 2.2 ; elles ne fondent ni priorité ni geste.
7. Avant de changer un title ou un H1, lire la page de résultats dans Google, en France : les exports n'en contiennent que huit. Si elle ne montre aucun prestataire, une page de service ne prend pas la requête.
8. Un besoin va à une seule page, la page dédiée d'abord. Deux requêtes disent le même besoin quand elles ne diffèrent que par l'ordre des mots, le pluriel, la taille d'entreprise ou un synonyme (agence, cabinet, expert ou freelance ; installer ou installation ; site, web ou internet ; audit ou diagnostic). Deux pages pour un même besoin : seulement avec une raison écrite en 2.5, prouvée par un title, un H1 ou une requête relevée.
9. La requête principale d'une page (1.3) est le sujet de cette page : ses mots vont au title, au H1 et dans les 100 premiers mots (critère 1). Ceux qui manquent sont en 2.9, avec leur lot.

### 2.2 Table requête → page cible (800 lignes)

Actions : « garder » (la page que vise `keywords.json`), « garder (arbitré) » (même page malgré un signal contraire, raison donnée), « recibler » (la page change ; l'ancienne, encore dans `keywords.json`, est nommée, et le lot L1 la corrige), « ajouter » (la marque, seule requête tenue hors de `keywords.json`). Volume : celui de `keywords.json`, prudent (section 0) ; « n.m. » = absente des deux outils. « À écrire au lot X » : un mot plein de la requête manque à la page servie, ou la page ne l'écrit pas sous cette forme ; le lot nommé l'écrit. « - » en dernière colonne : tous les mots pleins y sont.

Recouvrement de title ou de H1 sans impression : quand le title ou le H1 servi d'une page contient une requête que cette table donne à une autre page, et que GSC (relevé W52) ne montre aucune impression de la première sur cette requête, ce n'est pas une cannibalisation (2.7 la mesure par les impressions, critère 22). La cible de cette table porte la requête ; l'autre page garde son title et son H1 quand ils portent sa propre requête principale (1.3) ou le nom de l'offre qu'elle vend ; une page de contenu y ajoute un lien vers la cible, ancre = la requête, au lot qui l'écrit, et une page de conversion n'en ajoute pas (elle lie ses preuves, 4.2). K, et le script (7) de L0 qui le reprend, ne suivent que la requête principale de chaque page (1.3) : aucune des quatre requêtes ci-dessous n'est la requête principale de sa cible (`/formations` : « formation ia » ; le hub : « claude prix » ; `/services/applications-internes` : « application métier sur mesure » ; `/cas-usages/rh` : « automatisation des processus rh »), donc une impression de l'autre page sur l'une d'elles n'entre pas en 2.7 ; aucun instrument ne la suit, le juge la relève à la main sur l'export de la semaine (requête de 2.2 contre `byPageQuery`). Cas relevés le 11/12 sur le HTML servi : « formation ia générative » est portée par `/formations` (lot P1), le billet `/blog/formation-ia-generative-pme` l'a dans sa requête principale « formation ia générative pme » (lot P4) ; « claude team » est portée par le hub `/ressources/guides/claude-fonctionnalites-pme` (2.3), `/blog/claude-chatgpt-mistral-offres-equipe` l'a dans « claude team vs chatgpt business » (lot P4) et `/services/licences-claude-team-enterprise` dans le nom de son offre, sans lien ajouté (page de conversion) ; « logiciel métier sur mesure » est portée par `/services/applications-internes`, `/blog/combien-coute-logiciel-metier-sur-mesure` l'a dans « combien coûte un logiciel métier sur mesure » (lot P4) ; « ia rh » est portée par `/cas-usages/rh`, `/blog/formation-ia-rh-pme` l'a dans « formation ia rh » (lot P4).

<details><summary>Table complète</summary>

| Requête | Volume | Cible | Action | Ancienne cible | Raison et source |
| --- | --- | --- | --- | --- | --- |
| `agence automatisation` | 720 | `/services/systemes-operationnels-ia` | garder | - | - |
| `agence automatisation ia` | 700 | `/services/systemes-operationnels-ia` | garder (arbitré) | - | décision du 6/12 (annexe M, `21-goal-seo-geo-registre.md:79`) : reste sur `systemes-operationnels-ia` ; GSC montre `/implantations/toulouse` (57,1, 11 impressions), `/implantations/lyon` (21,0, 9 impressions) et la cible (56,3, 3 impressions), sans clic |
| `automatisation ia` | 1 000 | `/ressources/guides/taches-a-automatiser-pme` | recibler | `/services/automatisations` | la page de résultats du 2/12 ne montre que des définitions, des guides et une discussion Reddit, aucun prestataire : le guide la définit en tête et lie le service (lot P3) |
| `automatisation des processus` | 690 | `/services/automatisations` | garder | - | - |
| `automatisation des processus métiers` | 60 | `/services/automatisations` | recibler | `/blog/automatisation-processus-metiers-pme` | ancienne cible redirigée en 301 (`src/data/depublished.ts:96`) : la destination porte la requête |
| `workflow ia` | 260 | `/services/automatisations` | recibler | `/blog/workflow-ia-exemples-pme` | cible redirigée en 301 (`src/data/depublished.ts:95`) |
| `application métier` | 500 | `/blog/application-metier-exemples-pme` | garder | - | - |
| `application métier sur mesure` | 313 | `/services/applications-internes` | garder (arbitré) | - | intention d'achat : page de service ; le billet `/blog/application-metier-exemples-pme`, classé avant (18,0 contre 51,4), a déjà retiré « sur mesure » de son title et de son H1 et lie le service avec cette ancre (2.3) |
| `logiciel sur mesure` | 845 | `/services/developpement-sur-mesure` | garder | - | même famille que « développement logiciel sur mesure » |
| `développement logiciel sur mesure` | 604 | `/services/developpement-sur-mesure` | garder | - | page créée pour cette famille (R2 E2, `24-tri-R2.tsv`) |
| `agence n8n` | 98 | `/services/automatisation-n8n` | garder | - | - |
| `automatisation n8n` | 73 | `/services/automatisation-n8n` | garder | - | - |
| `n8n prix` | 134 | `/ressources/guides/n8n-prix` | garder (arbitré) | - | prix du logiciel : intention d'information, le guide reste la cible ; seule `/services/automatisation-n8n` apparaît (7, 3 impressions) : ce couple la rend protégée (requête suivie, section 0) ; elle ne prend pas la requête et lie le guide (exception de 2.6) ; « agence n8n », la sienne, entre au title ou au H1 au lot P1 (6.4), relevé avant et à J+28 |
| `n8n vs make` | 73 | `/ressources/comparatifs/n8n-vs-make` | garder | - | - |
| `n8n vs zapier` | 91 | `/blog/avis-n8n-vs-zapier-2026` | garder | - | - |
| `automatisation make` | 181 | `/services/automatisation-make` | garder | - | - |
| `agence make` | 320 | `/services/automatisation-make` | garder | - | - |
| `agence chatbot` | 90 | `/services/agent-support-client` | garder | - | - |
| `chatbot service client` | 150 | `/services/agent-support-client` | garder | - | - |
| `automatisation service client` | 260 | `/cas-usages/support-sav` | garder | - | - |
| `automatisation crm` | 149 | `/services/crm-scoring-routing` | garder | - | - |
| `crm sur mesure` | 216 | `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | garder | - | - |
| `crm assurance` | 689 | `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | garder | - | à écrire au lot P3 |
| `crm transport` | 300 | `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | garder | - | à écrire au lot P3 |
| `prospection automatisée` | 260 | `/services/prospection-automatisee` | garder | - | - |
| `prospection ia` | 115 | `/services/prospection-automatisee` | garder | - | - |
| `devis automatisé` | 320 | `/ressources/guides/devis-automatise` | garder | - | - |
| `consultant ia` | 700 | `/services/consultant-ia-claude` | garder | - | - |
| `freelance ia` | 40 | `/services/consultant-ia-claude` | garder | - | - |
| `conseil intelligence artificielle` | 70 | `/services/consultant-ia-claude` | garder | - | - |
| `cabinet conseil ia` | 150 | `/services/consultant-ia-claude` | garder (arbitré) | - | prestataire recherché : money page du silo conseil ; aucune page n'apparaît depuis le relevé W51 ; le billet `ia-cabinet-conseil` y était seul en W50, à 32 ; collision admise « cabinet conseil » (2.5) |
| `intégration ia` | 260 | `/services/implementation-ia-pme` | recibler | `/services/integration-claude` | intégrer l'IA sans nommer d'outil : la page de l'implémentation ; `/services/integration-claude` ne met en place que Claude |
| `claude entreprise` | 424 | `/services/integration-claude` | garder | - | - |
| `claude vs chatgpt` | 1 600 | `/ressources/comparatifs/claude-vs-chatgpt-pme` | garder | - | - |
| `claude ou chatgpt` | 1 300 | `/ressources/comparatifs/claude-vs-chatgpt-pme` | garder | - | - |
| `chatgpt vs claude` | 600 | `/ressources/comparatifs/claude-vs-chatgpt-pme` | garder | - | - |
| `claude cowork` | 3 389 | `/ressources/guides/claude-cowork` | garder (arbitré) | - | guide dédié (41,7, 26 impressions) ; le billet `/blog/claude-duet-ou-claude-cowork` ne passe devant que sur une seule (4, 1 impression), et liera le guide avec cette ancre au lot P4 (2.7) |
| `claude cowork prix` | 140 | `/ressources/guides/claude-cowork` | garder | - | - |
| `claude prix` | 1 300 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude max` | 605 | `/blog/claude-max-pme` | garder | - | - |
| `claude pro` | 2 844 | `/ressources/guides/claude-fonctionnalites-pme` | garder (arbitré) | - | D24 de R1 : hub « Prix de Claude ». GSC : le hub est absent, seul le billet `/blog/claude-pro-vs-team` apparaît (40,3, 3 impressions) ; son title contient « claude pro » parce qu'il vise « claude pro vs team » (31-:121). Il lie le hub avec l'ancre « claude pro » au lot P4 (2.3) |
| `claude pro vs team` | 10 | `/blog/claude-pro-vs-team` | garder | - | - |
| `claude max ou team` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude max vs team` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude team premium vs max` | 10 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude ultra vs team` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `chatgpt pro ou business` | n.m. | `/blog/chatgpt-pro-ou-business-petite-equipe` | garder | - | - |
| `chatgpt pro vs business` | 10 | `/blog/chatgpt-pro-ou-business-petite-equipe` | garder | - | - |
| `chatgpt business premium` | 10 | `/blog/chatgpt-pro-ou-business-petite-equipe` | garder | - | - |
| `chatgpt pro 100 vs business` | n.m. | `/blog/chatgpt-pro-ou-business-petite-equipe` | garder | - | - |
| `claude entreprise tarif` | 10 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `quel abonnement claude` | n.m. | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude pour les entreprises` | n.m. | `/services/integration-claude` | recibler | `/ressources/guides/claude-fonctionnalites-pme` | même requête que « claude entreprise », au pluriel : une seule page, la page protégée (2.3) |
| `skills claude` | 1 518 | `/ressources/guides/claude-skills` | garder | - | - |
| `agent skills` | n.m. | `/ressources/guides/claude-skills` | garder | - | - |
| `créer un skill claude` | 40 | `/ressources/guides/claude-skills` | garder | - | - |
| `claude skills entreprise` | n.m. | `/ressources/guides/claude-skills` | garder | - | - |
| `skills claude code` | 64 | `/blog/claude-code-skills` | recibler | `/ressources/guides/claude-skills` | même requête que « claude code skills » à l'ordre près (registre 5.1) ; GSC classe déjà le billet (position moyenne 53, 4 impressions) |
| `claude skills` | 3 600 | `/ressources/guides/claude-skills` | garder | - | - |
| `claude skill` | 400 | `/ressources/guides/claude-skills` | garder (arbitré) | - | intention générale (les Skills de Claude) : guide ; seul le billet `/blog/claude-code-skills` apparaît (28,5, 2 impressions) et garde « claude code skills » |
| `claude code skill` | 56 | `/blog/claude-code-skills` | garder | - | - |
| `claude plugins` | 124 | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `plugins claude entreprise` | n.m. | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `connecteurs claude` | 70 | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `marketplace claude` | 50 | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `mcp entreprise` | n.m. | `/ressources/guides/claude-plugins-entreprise` | garder | - | - |
| `claude code entreprise` | 90 | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude code prix` | 161 | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude code` | 13 000 | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude code pour non-développeurs` | n.m. | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `prestataire claude code` | n.m. | `/services/integration-claude` | recibler | `/ressources/guides/claude-code-entreprise` | même besoin que « agence claude code », même page |
| `claude design` | 27 100 | `/ressources/guides/claude-design` | garder | - | - |
| `claude design prix` | 60 | `/ressources/guides/claude-design` | garder | - | - |
| `claude design avis` | 20 | `/ressources/guides/claude-design` | garder | - | - |
| `claude design vs figma` | 20 | `/ressources/guides/claude-design` | garder | - | - |
| `claude design vs canva` | n.m. | `/ressources/guides/claude-design` | garder | - | - |
| `claude cowork fusion` | n.m. | `/ressources/guides/claude-cowork` | garder | - | - |
| `déployer claude pme` | n.m. | `/ressources/guides/claude-pme` | garder | - | - |
| `claude pme` | 20 | `/ressources/guides/claude-pme` | garder (arbitré) | - | guide dédié (24,3, 16 impressions) ; `/ressources/guides/claude-cowork` (10, 2 impressions) et `/blog/claude-max-pme` (18, 2 impressions) passent devant, sur trop peu d'impressions pour changer de cible |
| `agent ia` | 6 600 | `/ressources/guides/agent-ia-definition` | garder | - | - |
| `agents ia` | 2 400 | `/ressources/guides/agent-ia-definition` | garder | - | - |
| `agents ia c'est quoi` | 260 | `/ressources/guides/agent-ia-definition` | garder | - | - |
| `agent ia entreprise` | 110 | `/services/agents-ia` | garder | - | - |
| `agent ia 24/7 pour pme` | 30 | `/blog/agent-ia-24-7-pme` | recibler | `/services/agents-ia` | page dédiée de même intitulé ; GSC la classe à la place de la cible (position moyenne 36,5, 13 impressions) |
| `audit ia` | 800 | `/audit-ia-pme` | garder | - | - |
| `diagnostic ia` | 210 | `/ressources/diagnostics/maturite-ia` | garder | - | - |
| `audit de maturité ia` | 70 | `/ressources/diagnostics/maturite-ia` | garder | - | - |
| `roi ia` | 30 | `/ressources/outils/calculateur-roi-ia` | garder | - | - |
| `calcul roi ia` | 110 | `/ressources/outils/calculateur-roi-ia` | garder | - | - |
| `ia expert comptable` | 117 | `/cas-usages/finance-comptabilite` | garder (arbitré) | - | title servi du cas d'usage (« IA pour expert-comptable : cas d'usage, limites, règles », `src/content/cas-usages/finance-comptabilite.json:4`) ; GSC ne départage pas : aucune page du site n'a d'impression sur cette requête, et Google n'a encore lu ni le cas d'usage ni le secteur ; l'audit du pack du 6/12 (rapport-complet.md, 18.4, fiche « Expert-comptable ») laisse cette requête au cas d'usage |
| `automatisation rh` | 20 | `/cas-usages/rh` | garder | - | - |
| `chatbot rh` | 320 | `/cas-usages/rh` | garder | - | - |
| `automatisation comptabilité` | 20 | `/secteurs/comptabilite` | recibler | `/cas-usages/finance-comptabilite` | même intention que « automatisation comptable » : une seule page |
| `charte ia entreprise` | 90 | `/ressources/outils/charte-ia-entreprise` | garder | - | - |
| `ia rgpd` | 140 | `/conformite-ia` | garder | - | - |
| `conformité ia` | 90 | `/conformite-ia` | garder | - | - |
| `forward deployed engineer` | 880 | `/blog/forward-deployed-engineer` | garder | - | - |
| `architecte ia` | 200 | `/blog/architecte-ia-role-pme` | garder | - | - |
| `formation n8n` | 800 | `/formations/n8n` | garder | - | - |
| `formation make` | 720 | `/formations/make` | garder | - | - |
| `formation automatisation` | 290 | `/formations/automatisation` | garder | - | - |
| `formation automatisation ia` | 320 | `/formations/automatisation` | garder | - | - |
| `formateur ia` | 390 | `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | recibler | `/formations` | H1 « Formateur IA » ; « formation ia » reste sur `/formations` (Q8) |
| `formation chatgpt` | 1 400 | `/formations/chatgpt` | garder | - | - |
| `formation chatgpt entreprise` | 90 | `/formations/chatgpt` | garder | - | - |
| `formation claude` | 742 | `/formations/claude` | garder | - | - |
| `formation claude code` | 500 | `/formations/claude-code` | garder | - | - |
| `formation agent ia` | 99 | `/formations/agents-ia` | recibler | `/formations/claude` | page dédiée existante (31-, K.3.2) |
| `formation ia entreprise` | 800 | `/formations` | garder (arbitré) | - | le hub a ces mots au title et au H1 ; GSC classe mieux `/formations/ia-entreprise` (9,7, 13 impressions) que lui (34,8, 16 impressions) : la cible ne change que si l'écart tient encore à l'ouverture de P1 (6.2) |
| `formation ia qualiopi` | 80 | `/blog/formation-ia-cpf-qualiopi` | garder | - | - |
| `formation ia lyon` | 350 | `/implantations/lyon` | garder | - | - |
| `formation ia bordeaux` | 250 | `/implantations/bordeaux` | garder | - | - |
| `agence ia lyon` | 350 | `/implantations/lyon` | garder | - | - |
| `agence ia paris` | 260 | `/implantations/paris` | garder | - | - |
| `formation ia paris` | 320 | `/implantations/paris` | garder | - | - |
| `agence ia toulouse` | 210 | `/implantations/toulouse` | garder | - | - |
| `agence ia bordeaux` | 51 | `/implantations/bordeaux` | garder | - | - |
| `agence ia montpellier` | 50 | `/implantations/montpellier` | garder | - | - |
| `formation ia montpellier` | 150 | `/implantations/montpellier` | garder | - | - |
| `choisir agence ia pme` | n.m. | `/ressources/guides/choisir-agence-ia-pme` | garder | - | - |
| `agence ia ou freelance` | 0 | `/ressources/guides/choisir-agence-ia-pme` | garder | - | - |
| `prix intégration claude` | n.m. | `/ressources/guides/cout-integration-claude-pme` | garder | - | - |
| `combien coûte une intégration claude` | n.m. | `/ressources/guides/cout-integration-claude-pme` | garder | - | - |
| `financement formation ia opco` | 20 | `/ressources/guides/financement-formation-ia-opco` | garder | - | - |
| `impulsion ia 2027` | n.m. | `/blog/impulsion-ia-2027-dialogue-social` | garder | - | - |
| `diagnostic ia région financé` | n.m. | `/blog/aides-regionales-diagnostic-ia` | garder | - | - |
| `claude rgpd` | 70 | `/ressources/guides/claude-rgpd-pme` | garder | - | - |
| `combien coûte un agent ia` | 10 | `/ressources/guides/cout-projet-ia-pme` | garder | - | l'ancienne cible, un guide à part, est redirigée en 301 vers celui-ci (`src/data/depublished.ts:97`) |
| `claude for small business` | 79 | `/ressources/guides/claude-for-small-business` | garder | - | - |
| `claude pennylane` | 60 | `/ressources/guides/claude-for-small-business` | garder | - | - |
| `n8n vs make vs zapier` | 20 | `/ressources/comparatifs/n8n-vs-make` | garder | - | - |
| `automatiser relance devis n8n` | n.m. | `/blog/automatiser-relance-devis-n8n` | garder | - | - |
| `trier emails claude n8n` | n.m. | `/blog/trier-emails-entrant-claude-n8n` | garder | - | la page écrit « e-mails », même mot |
| `agence ia` | 1 199 | `/` | garder (arbitré) | - | Q10 : l'accueil porte la requête, pas de page dédiée ; seule `/services/agents-ia` apparaît (32, 1 impression) |
| `agence ia pme` | 70 | `/` | recibler | `/services/systemes-operationnels-ia` | même requête que « agence ia pour pme » après normalisation stricte ; l'accueil porte « agence ia » (Q10) |
| `agence d'automatisation ia` | 170 | `/services/systemes-operationnels-ia` | garder | - | - |
| `agence de développement ia` | 100 | `/services/developpement-sur-mesure` | recibler | `/services/agents-ia` | même besoin que « développement ia sur mesure », même page |
| `agence chatbot ia` | 140 | `/services/agent-support-client` | recibler | `/services/agents-ia` | même requête que « agence chatbot » après normalisation stricte ; GSC classe déjà cette page (60,7, 10 impressions) |
| `agence ia marketing` | 140 | `/services/ia-marketing` | garder (arbitré) | - | pilier IA marketing (Q22) ; GSC la montre sur `/secteurs/agence`, noindex (64,4, 27 impressions ; 2.7) |
| `agence data ia` | 110 | `/services/donnees-reporting` | garder | - | à écrire au lot P1 |
| `reporting financier` | 700 | `/services/donnees-reporting` | garder | - | - |
| `agence data` | 720 | `/services/donnees-reporting` | garder | - | à écrire au lot P1 |
| `intégration des agents ia` | 90 | `/services/agents-ia` | garder | - | - |
| `agence accompagnement ia` | 70 | `/` | garder | - | à écrire au lot P1 |
| `consult ia` | 320 | `/services/consultant-ia-claude` | garder | - | à écrire au lot P1 |
| `cabinet de conseil ia` | 196 | `/services/consultant-ia-claude` | garder (arbitré) | - | comme « cabinet conseil ia » : plus aucune impression depuis le relevé W51 (billet `/blog/ia-cabinet-conseil` à 30,9 en W50) |
| `consulting ia` | 210 | `/services/consultant-ia-claude` | garder | - | mots présents seulement dans les champs anglais (`*_en`), hors de la page française ; à écrire au lot P1 |
| `consultant intelligence artificielle` | 170 | `/services/consultant-ia-claude` | garder | - | - |
| `cabinet de conseil intelligence artificielle` | 140 | `/services/consultant-ia-claude` | garder (arbitré) | - | comme « cabinet conseil ia » (billet à 45) |
| `conseil stratégie ia` | 110 | `/services/consultant-ia-claude` | garder | - | - |
| `conseil automatisation ia` | 90 | `/services/systemes-operationnels-ia` | garder | - | - |
| `conseil transformation ia` | 70 | `/services/consultant-ia-claude` | garder | - | mots présents seulement dans les champs anglais (`*_en`), hors de la page française ; à écrire au lot P1 |
| `audit ia entreprise` | 90 | `/audit-ia-pme` | garder | - | - |
| `audit ia pour entreprises` | 70 | `/audit-ia-pme` | garder | - | - |
| `agence automatisation n8n` | 56 | `/services/automatisation-n8n` | garder | - | - |
| `n8n c'est quoi` | 450 | `/blog/n8n-c-est-quoi` | garder (arbitré) | - | page de définition dédiée ; aucune page n'apparaît depuis le relevé W51 ; en W50, seule `/services/automatisation-n8n` (44, 1 impression) |
| `c'est quoi n8n` | 70 | `/blog/n8n-c-est-quoi` | garder | - | - |
| `ia recrutement bordeaux` | 140 | `/secteurs/rh-recrutement` | garder | - | la page doit dire, en une phrase vraie, que Waimia est basée à Bordeaux (« Bordeaux, à uniformiser sur tout le site », `docs/seo/journal.md:3676`) ; à écrire au lot P2 |
| `audit geo ia` | 110 | `/services/referencement-ia` | garder | - | cible de `keywords.json` ; la page porte la section « audit GEO » (P05 M5, faite) ; collision admise avec « audit geo » (2.5) |
| `agence geo` | 2 900 | `/services/referencement-ia` | garder | - | - |
| `geo seo` | 1 900 | `/ressources/comparatifs/geo-vs-seo` | garder | - | - |
| `generative engine optimization` | 1 600 | `/blog/seo-geo-etre-cite-par-les-ia-generatives` | garder | - | - |
| `formation ia` | 6 398 | `/formations` | garder | - | - |
| `formation intelligence artificielle` | 3 600 | `/formations` | garder | - | à écrire au lot P1, seul lot de `/formations` |
| `formation ia cpf` | 1 000 | `/blog/formation-ia-cpf-qualiopi` | garder | - | - |
| `formation ia générative` | 353 | `/formations` | garder | - | à écrire au lot P1, seul lot de `/formations` |
| `formation ia générative pme` | 10 | `/blog/formation-ia-generative-pme` | garder | - | - |
| `formation ia obligatoire` | 20 | `/blog/formation-ia-generative-pme` | garder | - | - |
| `formation ia marketing` | 226 | `/blog/formation-ia-marketing-pme` | garder | - | - |
| `formation ia rh` | 350 | `/blog/formation-ia-rh-pme` | garder | - | - |
| `formation ia finance` | 188 | `/blog/formation-ia-finance-pme` | garder | - | - |
| `formation prompt chatgpt` | 98 | `/formations/chatgpt` | garder | - | - |
| `claude enterprise` | 390 | `/services/licences-claude-team-enterprise` | recibler | `/ressources/guides/claude-pme` | configuration des licences Team et Enterprise (Q20) |
| `agent ia claude` | 390 | `/blog/creer-agent-ia-claude` | garder | - | - |
| `claude code ia` | 102 | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `claude ai cowork` | 40 | `/ressources/guides/claude-cowork` | garder | - | à écrire au lot P3 |
| `claude copilot` | 125 | `/blog/claude-microsoft-copilot-pme` | garder | - | - |
| `conformité ia entreprise` | 86 | `/conformite-ia` | recibler | `/ressources/guides/ai-act-pme-calendrier` | cible redirigée (registre 5.2) ; GSC classe déjà `/conformite-ia` (position moyenne 80,5, 14 impressions), pilier du silo |
| `conformité ai act` | 90 | `/conformite-ia` | garder | - | - |
| `charte utilisation ia` | 90 | `/ressources/outils/charte-ia-entreprise` | garder | - | à écrire au lot P3 |
| `ai act` | 4 400 | `/blog/ai-act-pme-utilisatrice-ia` | recibler | `/ressources/guides/ai-act-pme-calendrier` | cible redirigée en 301 (`src/data/depublished.ts:99`) ; guide du silo conformité (`src/data/taxonomies.ts:105`) |
| `agence intelligence artificielle` | 800 | `/` | garder | - | à écrire au lot P1 |
| `expert ia` | 590 | `/services/consultant-ia-claude` | garder | - | - |
| `entreprise ia` | 450 | `/` | garder | - | à écrire au lot P1 |
| `expert intelligence artificielle` | 390 | `/services/consultant-ia-claude` | recibler | `/` | même requête que « expert ia » après normalisation stricte |
| `agence agent ia` | 86 | `/services/agents-ia` | garder | - | - |
| `freelance n8n` | 15 | `/services/automatisation-n8n` | garder | - | - |
| `expert automatisation` | 90 | `/services/systemes-operationnels-ia` | garder | - | - |
| `agence chatgpt` | 90 | `/services/integration-chatgpt-openai` | recibler | `/formations/chatgpt` | un prestataire, pas une session de formation : la page du service ; à écrire au lot P1 |
| `entreprise claude` | 60 | `/services/integration-claude` | recibler | `/ressources/guides/claude-pme` | même requête que « claude entreprise » à l'ordre près (registre 5.1) : une seule page, la page protégée |
| `agence claude code` | 100 | `/services/integration-claude` | garder | - | - |
| `expert chatgpt` | 90 | `/services/integration-chatgpt-openai` | recibler | `/formations/chatgpt` | même besoin que « agence chatgpt » ; à écrire au lot P1 |
| `prestataire ia` | 110 | `/services` | garder | - | - |
| `consultant chatbot ia` | 40 | `/services/agent-support-client` | recibler | `/services/agents-ia` | même besoin que « agence chatbot ia » ; Google a déjà montré cette page (une impression au relevé W49) ; à écrire au lot P1 |
| `intégrateur ia` | 90 | `/` | garder | - | à écrire au lot P1 |
| `consultant automatisation` | 100 | `/services/systemes-operationnels-ia` | recibler | `/` | même besoin que « expert automatisation » et « freelance automatisation », même page |
| `expert n8n` | 50 | `/services/automatisation-n8n` | garder | - | - |
| `freelance automatisation` | 40 | `/services/systemes-operationnels-ia` | garder | - | - |
| `cabinet ia` | 60 | `/services/consultant-ia-claude` | recibler | `/` | même besoin que « cabinet de conseil ia » et « cabinet conseil ia », même page |
| `freelance make` | 30 | `/services/automatisation-make` | recibler | `/` | un prestataire pour Make, comme « agence make » ; « freelance n8n » va de même au service n8n |
| `société ia` | 30 | `/` | garder | - | à écrire au lot P1 |
| `claude cowork windows` | 500 | `/blog/claude-cowork-windows` | garder | - | - |
| `agence automatisation make` | 76 | `/services/automatisation-make` | garder | - | - |
| `accompagnement ia` | 170 | `/ressources/guides/accompagnement-ia-pme` | garder | - | - |
| `agence création agents ia` | 60 | `/services/agents-ia` | garder | - | à écrire au lot P1 |
| `claude finance` | 40 | `/cas-usages/finance-comptabilite` | recibler | `/ressources/guides/claude-finance-pme` | cible redirigée en 301 (`src/data/depublished.ts:94`) |
| `formation claude cowork` | 90 | `/formations/claude` | garder (arbitré) | - | intention d'achat : la formation reste la cible ; seul le guide `claude-cowork` apparaît (42,8, 4 impressions) et lie la formation ; à écrire au lot P1 |
| `agence de référencement ia` | 150 | `/services/referencement-ia` | garder | - | - |
| `référencement geo` | 33 | `/services/referencement-ia` | garder | - | - |
| `agence seo ia` | 467 | `/services/seo-geo-contenu` | garder | - | - |
| `agence de référencement` | 2 500 | `/services/seo-geo-contenu` | garder | - | - |
| `agence seo` | 27 741 | `/services/seo-geo-contenu` | garder | - | - |
| `rédaction seo` | 1 600 | `/services/redaction-seo-contenu` | garder | - | - |
| `agence rédaction seo` | 174 | `/services/redaction-seo-contenu` | garder | - | - |
| `agence content marketing` | 1 000 | `/services/redaction-seo-contenu` | garder | - | à écrire au lot P1 |
| `agence de rédaction` | 1 000 | `/services/redaction-seo-contenu` | garder | - | - |
| `agence création de contenu` | 590 | `/services/redaction-seo-contenu` | garder | - | à écrire au lot P1 |
| `tarif rédaction web` | 320 | `/services/redaction-seo-contenu` | garder | - | à écrire au lot P1 |
| `rédacteur web seo freelance` | 300 | `/services/redaction-seo-contenu` | garder | - | à écrire au lot P1 |
| `agence éditoriale` | 720 | `/services/redaction-seo-contenu` | garder | - | à écrire au lot P1 |
| `création de contenu web` | 480 | `/services/redaction-seo-contenu` | garder | - | à écrire au lot P1 |
| `refonte site internet` | 1 400 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `refonte site web` | 1 900 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `refonte de site internet` | 450 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `refonte de site web` | 880 | `/ressources/guides/refonte-site-internet` | garder | - | - |
| `refonte seo` | 880 | `/blog/refonte-site-seo-sans-perdre-trafic` | garder | - | - |
| `plugin make claude` | n.m. | `/blog/plugin-make-claude` | garder | - | - |
| `claude artefact application mac windows` | n.m. | `/blog/claude-artefacts-applications-bureau` | garder | - | - |
| `claude ship` | 10 | `/blog/claude-ship-pme` | garder | - | - |
| `claude code vs codex` | 117 | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | garder | - | - |
| `agence refonte site web` | 350 | `/services/site-web-ia` | recibler | `/ressources/guides/refonte-site-internet` | requête de prestataire : au lot P1, le H2 de la refonte, qui reprend aujourd'hui la requête du guide, devient « Agence de refonte de site : prix fixe, sans devis, et ce qui se garde » : la page vend au prix fixe (« sans devis », `src/content/services/site-web-ia.json:94`) |
| `migration seo` | 480 | `/blog/refonte-site-seo-sans-perdre-trafic` | recibler | `/ressources/guides/refonte-site-internet` | même besoin que « refonte seo » ; le guide de la refonte n'y consacre qu'une section |
| `développement web sur mesure` | 506 | `/services/sur-mesure-headless` | garder | - | - |
| `agence de développement web sur mesure` | 162 | `/services/sur-mesure-headless` | garder | - | - |
| `devis application web` | 90 | `/services/applications-internes` | recibler | `/services/sur-mesure-headless` | l'outil métier, pas le site codé |
| `agence développement web` | 1 200 | `/services/sur-mesure-headless` | garder | - | - |
| `développement site web` | 720 | `/services/sur-mesure-headless` | garder | - | - |
| `agence audit seo` | 1 000 | `/services/audit-seo-technique` | garder | - | - |
| `audit seo technique` | 279 | `/services/audit-seo-technique` | garder | - | - |
| `audit site internet` | 1 300 | `/blog/audit-site-internet-pme` | garder | - | - |
| `agence seo technique` | 350 | `/services/audit-seo-technique` | garder | - | - |
| `audit technique seo` | 1 000 | `/services/audit-seo-technique` | garder | - | - |
| `audit seo` | 2 178 | `/services/audit-seo-technique` | garder | - | - |
| `audit référencement naturel` | 1 000 | `/services/audit-seo-technique` | garder | - | à écrire au lot P1 |
| `audit sémantique` | 880 | `/services/audit-seo-technique` | garder | - | - |
| `audit référencement` | 720 | `/services/audit-seo-technique` | garder | - | - |
| `audit seo wordpress` | 325 | `/services/audit-seo-technique` | garder | - | à écrire au lot P1 |
| `audit seo complet` | 480 | `/services/audit-seo-technique` | garder | - | à écrire au lot P1 |
| `audit technique site web` | 480 | `/services/audit-seo-technique` | garder | - | - |
| `audit positionnement seo` | 390 | `/services/audit-seo-technique` | garder | - | à écrire au lot P1 |
| `cahier des charges site internet` | 1 000 | `/ressources/guides/cahier-des-charges-site-internet` | garder | - | - |
| `cahier des charges site web` | 480 | `/ressources/guides/cahier-des-charges-site-internet` | garder | - | - |
| `cahier des charges pour site internet` | 260 | `/ressources/guides/cahier-des-charges-site-internet` | garder | - | - |
| `cahier des charges refonte site internet` | 136 | `/blog/cahier-des-charges-refonte-site` | garder | - | - |
| `chatbot helpdesk` | 70 | `/services/agent-support-client` | garder | - | à écrire au lot P1 |
| `chatbot sav` | 50 | `/services/agent-support-client` | garder | - | - |
| `chatbot support it` | 70 | `/services/agent-support-client` | garder | - | même besoin que « chatbot support informatique », sur la même page ; à écrire au lot P1 : un cas d'agent de support interne, pour les tickets des salariés |
| `chatbot support client` | 70 | `/services/agent-support-client` | garder | - | - |
| `chatbot support informatique` | 140 | `/services/agent-support-client` | garder | - | à écrire au lot P1 |
| `chatbot call center` | 90 | `/services/agent-support-client` | garder | - | à écrire au lot P1 |
| `chatbot relation client` | 50 | `/services/agent-support-client` | garder | - | - |
| `service client ia` | 188 | `/cas-usages/support-sav` | garder (arbitré) | - | cas d'usage SAV (31-, P05 M1) ; `/services/agent-support-client` apparaît (69,2, 15 impressions) et liera le cas d'usage au lot P1 |
| `formation chatgpt bordeaux` | 90 | `/implantations/bordeaux` | garder | - | - |
| `agence seo bordeaux` | 1 882 | `/implantations/bordeaux` | garder | - | « SEO » absent de la page : à écrire au lot P2 |
| `agence web bordeaux` | 900 | `/implantations/bordeaux` | garder | - | - |
| `agence ads bordeaux` | 720 | `/implantations/bordeaux` | garder | - | à écrire au lot P2 |
| `agence référencement bordeaux` | 720 | `/implantations/bordeaux` | garder | - | - |
| `consultant seo bordeaux` | 700 | `/implantations/bordeaux` | garder | - | à écrire au lot P2 |
| `agence sea bordeaux` | 590 | `/implantations/bordeaux` | garder | - | à écrire au lot P2 |
| `agence marketing digital bordeaux` | 590 | `/implantations/bordeaux` | garder | - | à écrire au lot P2 |
| `agence marketing bordeaux` | 480 | `/implantations/bordeaux` | garder | - | à écrire au lot P2 |
| `agence digital bordeaux` | 390 | `/implantations/bordeaux` | garder | - | à écrire au lot P2 |
| `expert seo bordeaux` | 390 | `/implantations/bordeaux` | garder | - | à écrire au lot P2 |
| `société de développement ia lyon` | 90 | `/implantations/lyon` | garder | - | - |
| `agence spécialisée en automatisation make à toulouse` | 90 | `/implantations/toulouse` | garder | - | - |
| `formation ia toulouse` | 190 | `/implantations/toulouse` | garder | - | - |
| `claude extension` | 770 | `/ressources/guides/claude-in-chrome-entreprise` | garder (arbitré) | - | GSC classe l'ancienne URL, redirigée en 301 vers la cible (`src/data/depublished.ts:106`) |
| `claude extension chrome` | 500 | `/ressources/guides/claude-in-chrome-entreprise` | garder (arbitré) | - | comme « claude extension » |
| `extension claude chrome` | 1 000 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 9,2, 162 impressions |
| `claude chrome extension` | 437 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 7,2, 148 impressions |
| `extension chrome claude` | 142 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,9, 103 impressions |
| `extension claude` | 482 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,4, 94 impressions |
| `claude chrome` | 1 000 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,5, 35 impressions |
| `claude in chrome extension` | 210 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,5, 32 impressions |
| `chrome extension claude` | 100 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,0, 22 impressions |
| `extensions claude` | 60 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,5, 22 impressions |
| `claude for chrome` | 1 300 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 9,1, 20 impressions |
| `claude extension for chrome` | 30 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,0, 18 impressions |
| `claude ai extension` | 60 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 9,0, 17 impressions |
| `claude in chrome` | 1 704 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 9,3, 16 impressions |
| `chrome claude` | 84 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 7,4, 15 impressions |
| `chrome claude extension` | 110 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,1, 13 impressions |
| `extension claude in chrome` | 90 | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 8,9, 11 impressions |
| `claude google extension` | n.m. | `/ressources/guides/claude-in-chrome-entreprise` | garder | - | top 10 de `claude-extension-chrome` (2.6) ; position moyenne 7,5, 10 impressions |
| `ia pme industrielle` | n.m. | `/secteurs/industrie-logistique` | recibler | `/blog/ia-pme-industrielle` | cible redirigée en 301 (`src/data/depublished.ts:117`) |
| `ia cabinet de conseil` | 0 | `/blog/ia-cabinet-conseil` | garder | - | - |
| `ia cabinet comptable` | 30 | `/blog/ia-cabinet-comptable` | garder | - | - |
| `ia artisan bâtiment` | n.m. | `/secteurs/batiment` | recibler | `/blog/ia-artisan-batiment` | cible redirigée en 301 (`src/data/depublished.ts:110`) |
| `ia e-commerçant` | n.m. | `/secteurs/e-commerce` | recibler | `/blog/ia-e-commercant` | cible redirigée en 301 (`src/data/depublished.ts:111`) |
| `ia organisme de formation` | 0 | `/blog/ia-organisme-de-formation` | garder | - | - |
| `ia rh pme` | n.m. | `/cas-usages/rh` | garder | - | - |
| `ia sav pme` | 0 | `/cas-usages/support-sav` | recibler | `/blog/ia-sav-pme` | cible redirigée en 301 (`src/data/depublished.ts:93`) |
| `ia équipe commerciale` | 0 | `/blog/ia-equipe-commerciale` | garder | - | - |
| `ia pour agences de communication` | n.m. | `/blog/ia-agence-communication` | garder | - | - |
| `ia éditeur saas` | 0 | `/blog/ia-editeur-saas` | garder | - | - |
| `ia pour esn` | n.m. | `/blog/ia-esn` | garder | - | - |
| `fiche entreprise chatgpt` | n.m. | `/blog/fiche-entreprise-chatgpt-business-hub` | garder | - | - |
| `claude sheets` | 20 | `/blog/claude-sheets-whiteboards-data` | garder | - | - |
| `plafond dépense api openai` | n.m. | `/blog/plafond-depense-api-ia` | garder | - | - |
| `n8n error workflow` | 10 | `/blog/workflow-erreur-n8n-ia` | garder | - | - |
| `claude for manufacturing` | 0 | `/secteurs/industrie-logistique` | recibler | `/blog/claude-for-manufacturing-pme` | cible redirigée en 301 (`src/data/depublished.ts:118`) |
| `claude meetings` | n.m. | `/blog/claude-meetings-pme` | garder | - | - |
| `dossier de compétences ia` | n.m. | `/blog/dossier-competences-ia-esn` | garder | - | - |
| `claude team vs chatgpt business` | n.m. | `/blog/claude-chatgpt-mistral-offres-equipe` | garder (arbitré) | - | billet dédié à cette comparaison ; aucune page n'apparaît au relevé W52 ; le comparatif `/ressources/comparatifs/claude-vs-chatgpt-pme` y était seul en W50 et en W51 (8, 1 impression) : protégé par ailleurs (section 2.6), il garde title et H1 sans prendre la requête et liera le billet au lot P3 (exception de 2.6) |
| `ai mode` | 8 100 | `/blog/ai-mode-google-ai-overviews-pme` | garder | - | - |
| `price lovable` | 390 | `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | garder | - | mots présents seulement dans les champs anglais (`*_en`), hors de la page française ; à écrire au lot P3 : prix de Lovable, nom anglais du tarif cité tel quel |
| `prompt optimizer` | 260 | `/ressources/guides/prompt-engineering-pme` | garder | - | - |
| `surveiller visibilité ia chatgpt` | 90 | `/ressources/guides/mesurer-visibilite-ia-chatgpt` | garder | - | - |
| `apparaître dans chatgpt` | n.m. | `/blog/apparaitre-dans-chatgpt-pme` | garder | - | - |
| `quelle ia choisir en 2026` | 110 | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | garder | - | - |
| `geo local` | 170 | `/blog/geo-local-recommande-par-les-ia` | garder | - | - |
| `google contenu ia` | 90 | `/blog/contenu-ia-seo-google-penalise` | garder | - | - |
| `poc mvp` | 70 | `/blog/poc-ou-mvp-differences-pme` | garder | - | - |
| `claude et wordpress` | 30 | `/blog/connecter-claude-wordpress-shopify-mcp` | garder | - | - |
| `chatgpt shopping` | 210 | `/secteurs/e-commerce` | recibler | `/blog/chatgpt-shopping-e-commerce` | cible redirigée en 301 (`src/data/depublished.ts:112`) |
| `audit geo` | 480 | `/ressources/guides/audit-geo-pme` | garder | - | - |
| `refonte logiciel` | 480 | `/ressources/guides/refonte-logiciel-metier` | garder | - | - |
| `application métier exemple` | 20 | `/blog/application-metier-exemples-pme` | garder | - | - |
| `comment être référencé sur perplexity` | 170 | `/blog/etre-cite-par-perplexity` | garder | - | - |
| `automatisation factures fournisseurs` | 110 | `/ressources/guides/automatisation-factures-fournisseurs-pme` | garder | - | - |
| `ia réponse appel d'offres` | n.m. | `/blog/ia-reponse-appel-offres-pme` | garder | - | - |
| `relance factures impayées automatique` | n.m. | `/blog/relance-factures-impayees-automatique-pme` | garder | - | - |
| `ai act obligations entreprise` | 30 | `/blog/ai-act-pme-utilisatrice-ia` | garder | - | - |
| `ai act pme` | 20 | `/blog/ai-act-pme-utilisatrice-ia` | garder | - | - |
| `facture électronique réception PME` | n.m. | `/blog/facture-electronique-reception-pme` | garder | - | - |
| `facturation électronique date` | 1 000 | `/blog/facture-electronique-reception-pme` | garder | - | - |
| `facture électronique 2026` | 1 900 | `/blog/facture-electronique-reception-pme` | garder | - | - |
| `facturation électronique calendrier` | 590 | `/blog/facture-electronique-reception-pme` | garder | - | à écrire au lot P4 |
| `saisie automatique factures` | n.m. | `/blog/saisie-automatique-factures-pme` | garder | - | - |
| `claude duet` | 1 800 | `/ressources/guides/claude-duet` | garder | - | - |
| `claude duet prix` | n.m. | `/ressources/guides/claude-duet` | garder | - | - |
| `claude duet france` | 30 | `/blog/claude-duet-france-acces-rgpd` | garder | - | - |
| `chatgpt dots` | 0 | `/ressources/guides/chatgpt-dots` | garder | - | - |
| `openai dots` | n.m. | `/ressources/guides/chatgpt-dots` | garder | - | - |
| `chatgpt dots prix` | n.m. | `/ressources/guides/chatgpt-dots` | garder | - | - |
| `claude duet vs chatgpt dots` | 0 | `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | garder | - | - |
| `hermes agent` | 14 800 | `/ressources/guides/hermes-agent` | garder (arbitré) | - | guide (31-, J9) ; le service `integration-hermes-agent` (34,6, 12 impressions) garde « hermes agent entreprise » |
| `hermes agent installation` | 70 | `/blog/installer-hermes-agent-premier-agent` | recibler | `/ressources/guides/hermes-agent` | même besoin que « installer hermes agent » ; ce tutoriel est la seule page que Google ait montrée sur la requête (une impression au relevé W47) |
| `hermes agent entreprise` | n.m. | `/services/integration-hermes-agent` | garder | - | - |
| `openclaw` | 74 000 | `/ressources/guides/openclaw` | garder | - | - |
| `openclaw 2.0` | 90 | `/blog/openclaw-2-0-migration-changements` | garder | - | - |
| `openclaw sécurité` | n.m. | `/blog/securiser-openclaw-checklist` | recibler | `/ressources/guides/openclaw` | même besoin que « sécuriser openclaw » ; `/ressources/guides/openclaw` garde sa section, qui en parle en court, et lie déjà ce billet |
| `prix openclaw` | 880 | `/ressources/guides/openclaw` | garder | - | le seul prix que la page écrit est celui de notre prestation : celui d'OpenClaw reste à écrire au lot P3 |
| `agent ia accès identifiants entreprise` | n.m. | `/blog/acces-agent-ia-identifiants-pme` | garder | - | - |
| `veille réglementaire automatisée` | 0 | `/blog/veille-reglementaire-automatisee-pme` | garder | - | - |
| `hermes agent vs openclaw` | 110 | `/ressources/comparatifs/hermes-agent-vs-openclaw` | garder | - | - |
| `agent ia open source entreprise` | n.m. | `/services/agents-ia-open-source` | recibler | `/blog/agents-ia-toujours-actifs-pme` | ce sont les mots du H1 servi, « Agents IA open source pour entreprise » ; `/blog/agents-ia-toujours-actifs-pme` compare open source et propriétaire, et garde « agent ia toujours actif » |
| `agent ia toujours actif` | 0 | `/blog/agents-ia-toujours-actifs-pme` | garder | - | - |
| `agent ia open source` | 90 | `/services/agents-ia-open-source` | garder | - | - |
| `agence agent ia open source` | n.m. | `/services/agents-ia-open-source` | garder | - | - |
| `agent ia auto-hébergé` | n.m. | `/services/agents-ia-open-source` | garder | - | - |
| `openclaw entreprise` | n.m. | `/services/integration-openclaw` | garder | - | - |
| `agence openclaw` | 140 | `/services/integration-openclaw` | garder | - | à écrire au lot P1 |
| `openclaw installation` | 140 | `/services/integration-openclaw` | garder | - | - |
| `installer openclaw` | 170 | `/services/integration-openclaw` | recibler | `/blog/openclaw-2-0-migration-changements` | même besoin que « openclaw installation » ; aucun H2 du billet de migration ne dit comment l'installer |
| `agence hermes agent` | n.m. | `/services/integration-hermes-agent` | garder | - | à écrire au lot P1 |
| `claude duet cowork` | n.m. | `/blog/claude-duet-ou-claude-cowork` | garder | - | - |
| `claude duet rgpd` | n.m. | `/blog/claude-duet-france-acces-rgpd` | garder | - | - |
| `anthropic duet` | n.m. | `/blog/claude-duet-lancement-21-octobre-2026` | garder | - | - |
| `chatgpt dots europe` | n.m. | `/ressources/guides/chatgpt-dots` | recibler | `/blog/chatgpt-dots-europe-disponibilite` | cible redirigée en 301 (`src/data/depublished.ts:88`) |
| `chatgpt dots règles` | n.m. | `/blog/chatgpt-dots-regles-personnalisees-approbations` | garder | - | - |
| `installer hermes agent` | 20 | `/blog/installer-hermes-agent-premier-agent` | garder | - | - |
| `hermes agent v0.22` | 0 | `/blog/hermes-agent-v0-22-modeles-locaux-connecteurs` | garder | - | - |
| `openclaw 2.0 migration` | n.m. | `/blog/openclaw-2-0-migration-changements` | garder | - | - |
| `sécuriser openclaw` | 0 | `/blog/securiser-openclaw-checklist` | garder | - | - |
| `agent ia toujours actif exemples` | n.m. | `/blog/agent-ia-toujours-actif-missions-pme` | garder | - | - |
| `coût agent ia toujours actif` | n.m. | `/blog/cout-agent-ia-toujours-actif` | garder | - | - |
| `reconstitution adresse email professionnelle cnil` | n.m. | `/blog/cnil-email-professionnel-devine-prospection` | garder | - | - |
| `connecter claude à shopify` | 20 | `/blog/connecter-claude-wordpress-shopify-mcp` | garder | - | - |
| `consultation cse ia` | 20 | `/blog/consultation-cse-ia` | garder | - | - |
| `expertise cse nouvelles technologies ia` | n.m. | `/blog/expertise-cse-projet-ia` | garder | - | - |
| `faux avis ia` | n.m. | `/blog/faux-avis-ia` | garder | - | - |
| `risques claude pme` | 30 | `/blog/risques-claude-pme` | garder (arbitré) | - | page protégée, à 5,2 sur cette requête et à 4,9 sur « dangers claude pme » |
| `questionnaire de sécurité fournisseur ia` | n.m. | `/blog/questionnaire-securite-ia` | garder | - | - |
| `ai-caiq` | 0 | `/blog/ai-caiq-questionnaire-ia` | garder | - | - |
| `clé api sécurité automatisation` | n.m. | `/blog/cles-api-automatisation-securite-pme` | garder | - | - |
| `registre maîtrise ia article 4` | n.m. | `/blog/registre-maitrise-ia-article-4` | garder | - | - |
| `image publicitaire ia obligation de signaler` | n.m. | `/blog/ai-act-article-50-images-publicitaires` | garder | - | - |
| `bloquer entraînement ia robots.txt` | n.m. | `/blog/bloquer-entrainement-ia-robots-txt` | garder | - | - |
| `départ salarié compte ia personnel` | n.m. | `/blog/comptes-ia-personnels-depart-salarie` | garder | - | - |
| `intérêt légitime ia rgpd` | n.m. | `/blog/cepd-interet-legitime-ia-lignes-directrices` | garder | - | - |
| `gpt-6.2` | n.m. | `/blog/gpt-6-2-astra-sol-pme` | garder | - | - |
| `gpt-6.2 astra` | n.m. | `/blog/gpt-6-2-astra-sol-pme` | garder | - | - |
| `gpt-6.3 astra` | n.m. | `/blog/gpt-6-3-astra-pme` | garder | - | - |
| `mods claude code` | 40 | `/ressources/guides/claude-code-mods` | garder | - | - |
| `claude code mod` | 30 | `/ressources/guides/claude-code-mods` | garder | - | - |
| `mods claude code sécurité` | n.m. | `/blog/mods-claude-code-securite-pme` | garder | - | « sécurité » absent de la page : à écrire au lot P4, title et H1 en 2.6 |
| `chatgpt business` | 936 | `/ressources/guides/chatgpt-business` | garder (arbitré) | - | guide dédié (31-, K6) ; la fiche du blog `/blog/fiche-entreprise-chatgpt-business-hub` (27,6, 7 impressions) liera le guide au lot P4 |
| `migrer compte chatgpt personnel vers business` | n.m. | `/blog/fusionner-chatgpt-personnel-business` | garder | - | - |
| `actions personnalisées gpt plugin` | n.m. | `/blog/gpt-actions-personnalisees-mcp` | garder | - | - |
| `analyser avis clients ia` | n.m. | `/blog/analyser-avis-clients-ia-rgpd` | garder | - | - |
| `ia zendesk ou chatgpt service client` | n.m. | `/blog/ia-zendesk-intercom-vs-assistant` | garder | - | - |
| `export erp ia` | n.m. | `/ressources/guides/exports-erp-assistant-ia` | garder | - | - |
| `claude code github actions` | 10 | `/blog/agent-de-code-ci-github-actions` | garder | - | - |
| `nouveaux projets claude team` | n.m. | `/blog/claude-projets-coordinateur-team` | garder | - | - |
| `n8n self-healing` | n.m. | `/blog/n8n-self-healing-workflows` | garder | - | - |
| `n8n 3` | n.m. | `/blog/n8n-3-stable-migration` | garder | - | - |
| `claude managed agents bedrock` | n.m. | `/blog/claude-managed-agents-amazon-bedrock` | garder | - | - |
| `claude managed agents` | 91 | `/ressources/guides/claude-managed-agents` | garder | - | - |
| `gems gemini compétences` | n.m. | `/blog/gems-gemini-competences-workspace` | garder | - | - |
| `make gestion des erreurs` | n.m. | `/blog/make-gestion-erreurs-ia` | garder | - | - |
| `claude ia` | 301 000 | `/ressources/guides/claude-ia` | garder (arbitré) | - | guide pilier du silo Claude ; l'accueil, à 7,1 sur cette requête (33 impressions), n'est pas dé-optimisé (Claude discret à l'accueil, 10/12) |
| `llm` | 27 100 | `/ressources/guides/llm-rag-dirigeant` | garder | - | - |
| `modèles ia` | n.m. | `/modeles-ia` | garder | - | page créée le 25/12/2026 (1.4) ; absente des exports Ahrefs et Semrush, jugée sur ses impressions GSC |
| `agence wordpress` | 5 400 | `/services/wordpress` | garder | - | - |
| `freelance wordpress` | 1 300 | `/services/wordpress` | garder | - | à écrire au lot P1 |
| `expert wordpress` | 1 000 | `/services/wordpress` | garder | - | à écrire au lot P1 |
| `agence seo wordpress` | 1 026 | `/services/wordpress` | garder | - | - |
| `agence woocommerce` | 1 300 | `/services/wordpress` | garder | - | - |
| `maintenance site wordpress` | 1 300 | `/services/wordpress` | garder | - | - |
| `consultant wordpress` | 590 | `/services/wordpress` | garder | - | à écrire au lot P1 |
| `expert seo wordpress` | 390 | `/services/wordpress` | garder | - | à écrire au lot P1 |
| `agence seo woocommerce` | 390 | `/services/wordpress` | garder | - | - |
| `développeur wordpress freelance` | 390 | `/services/wordpress` | garder | - | à écrire au lot P1 |
| `développement wordpress` | 390 | `/services/wordpress` | garder | - | à écrire au lot P1 |
| `claude gratuit` | 1 010 | `/ressources/guides/claude-gratuit` | garder | - | - |
| `agence webflow` | 1 500 | `/services/webflow` | garder | - | - |
| `agence seo local` | 450 | `/services/seo-local` | garder | - | - |
| `consultant seo local` | 402 | `/services/seo-local` | garder | - | à écrire au lot P1 |
| `agence référencement local` | 398 | `/services/seo-local` | garder | - | - |
| `freelance seo local` | 260 | `/services/seo-local` | garder | - | à écrire au lot P1 |
| `claude opus` | 1 029 | `/ressources/guides/quel-modele-claude-choisir` | garder | - | - |
| `maintenance site internet` | 1 300 | `/services/maintenance-growth` | garder | - | - |
| `maintenance site web` | 1 300 | `/services/maintenance-growth` | garder | - | - |
| `webmaster freelance` | 1 000 | `/services/maintenance-growth` | garder | - | à écrire au lot P1 |
| `contrat de maintenance site web` | 210 | `/services/maintenance-growth` | garder | - | - |
| `maintenance site internet prix` | 150 | `/services/maintenance-growth` | garder | - | - |
| `claude agent` | 642 | `/ressources/guides/claude-managed-agents` | garder | - | - |
| `claude code github` | 92 | `/blog/agent-de-code-ci-github-actions` | garder | - | - |
| `claude code gitlab` | 40 | `/blog/claude-code-gitlab-ci` | garder | - | - |
| `chatgpt navigateur cloud` | n.m. | `/ressources/guides/chatgpt-navigateur-cloud-entreprise` | garder | - | - |
| `ia entreprise de nettoyage` | n.m. | `/blog/ia-entreprise-de-proprete` | garder | - | - |
| `claude enterprise auto` | n.m. | `/blog/claude-enterprise-auto-routeur-modeles` | garder | - | - |
| `chatgpt skydive` | n.m. | `/blog/chatgpt-skydive-mac-entreprise` | garder | - | - |
| `google workspace agents ia mcp` | n.m. | `/blog/google-workspace-agents-ia-mcp` | garder | - | - |
| `mistral 5` | n.m. | `/blog/mistral-5-nano-flash-pme` | garder | - | - |
| `gemini helium` | n.m. | `/blog/gemini-helium-pme` | garder | - | - |
| `data act frais de changement fournisseur` | n.m. | `/blog/data-act-changement-fournisseur-ia` | garder | - | - |
| `ia agence immobilière` | 10 | `/blog/ia-agence-immobiliere` | garder | - | - |
| `claude opus 5.6` | n.m. | `/blog/claude-opus-5-6-sonnet-5-6` | garder | - | - |
| `gemini decision 2` | n.m. | `/blog/gemini-decision-2-automatisation` | garder | - | - |
| `référencement ia` | 720 | `/services/referencement-ia` | garder | - | - |
| `agence gso` | 590 | `/services/referencement-ia` | garder | - | à écrire au lot P1 |
| `consultant geo` | 480 | `/services/referencement-ia` | garder | - | à écrire au lot P1 |
| `geo vs seo` | 720 | `/ressources/comparatifs/geo-vs-seo` | garder | - | - |
| `agence meta ads` | 720 | `/services/publicite-en-ligne` | garder | - | - |
| `agence google ads` | 5 400 | `/services/publicite-en-ligne` | garder | - | - |
| `agence sea` | 5 400 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `agence facebook ads` | 1 900 | `/services/publicite-en-ligne` | garder | - | - |
| `consultant sea` | 1 600 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `audit sea` | 1 300 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `audit google ads` | 720 | `/services/publicite-en-ligne` | garder | - | - |
| `agence référencement payant` | 600 | `/services/publicite-en-ligne` | garder | - | « payant » absent de la page : à écrire au lot P1 |
| `agence google analytics` | 480 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `agence social ads` | 1 900 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `agence instagram ads` | 1 000 | `/services/publicite-en-ligne` | garder | - | - |
| `freelance google ads` | 1 000 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `agence analytics` | 1 000 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `expert sea` | 880 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `freelance sea` | 720 | `/services/publicite-en-ligne` | garder | - | à écrire au lot P1 |
| `agence pinterest ads` | 720 | `/services/publicite-en-ligne` | garder | - | - |
| `développement sur-mesure` | 700 | `/services/developpement-sur-mesure` | garder | - | - |
| `agence développement logiciel` | 1 000 | `/services/developpement-sur-mesure` | garder | - | - |
| `creation logiciel sur mesure` | 422 | `/services/developpement-sur-mesure` | garder | - | à écrire au lot P1 |
| `développement ia sur mesure` | 300 | `/services/developpement-sur-mesure` | garder | - | - |
| `entreprise de développement web` | 480 | `/services/sur-mesure-headless` | recibler | `/services/developpement-sur-mesure` | même besoin que « agence développement web », même page ; « entreprise » n'y désigne que le client : à écrire au lot P1 |
| `claude platform` | 428 | `/ressources/comparatifs/claude-platform-vs-openai-platform` | garder | - | - |
| `mcp claude` | 480 | `/ressources/guides/mcp-claude` | garder | - | - |
| `développement saas sur mesure` | 320 | `/services/mvp-saas` | garder | - | - |
| `claude code vs cursor` | 90 | `/ressources/comparatifs/claude-code-vs-cursor` | garder | - | - |
| `gemini entreprise` | 483 | `/ressources/guides/gemini` | garder | - | - |
| `gemini prix` | 700 | `/ressources/guides/gemini` | garder | - | - |
| `chatgpt entreprise` | 376 | `/services/integration-chatgpt-openai` | garder (arbitré) | - | intention d'achat : page de service ; la fiche du blog `/blog/fiche-entreprise-chatgpt-business-hub` (41,1, 7 impressions) liera le service au lot P4 (2.7) |
| `mistral vs claude` | 335 | `/ressources/comparatifs/mistral-vs-claude-pme` | garder | - | - |
| `agence ia nantes` | 110 | `/implantations/nantes` | garder | - | - |
| `formation ia nantes` | 250 | `/implantations/nantes` | garder | - | - |
| `création site internet pme` | 140 | `/services/site-web-ia` | garder | - | - |
| `refonte de site` | 720 | `/ressources/guides/refonte-site-internet` | recibler | `/services/site-web-ia` | même besoin que « refonte site internet » et « refonte de site web », même page ; `/services/site-web-ia` garde « agence refonte site web » et « devis refonte site internet » |
| `devis refonte site internet` | 175 | `/services/site-web-ia` | garder | - | - |
| `devis site e-commerce` | 260 | `/services/site-web-ia` | garder | - | à écrire au lot P1 |
| `refonte site e commerce` | 260 | `/services/site-web-ia` | garder | - | à écrire au lot P1 |
| `agence web pme` | 110 | `/services/site-web-ia` | garder | - | - |
| `développement site internet` | 390 | `/services/sur-mesure-headless` | recibler | `/services/site-web-ia` | même besoin que « développement site web », à la page du développement web ; à écrire au lot P1 |
| `ia e-commerce` | 150 | `/secteurs/e-commerce` | garder | - | - |
| `ia industrie` | 122 | `/secteurs/industrie-logistique` | garder | - | - |
| `agence ia lille` | 90 | `/implantations/lille` | garder | - | - |
| `formation ia lille` | 113 | `/implantations/lille` | garder | - | - |
| `clé api claude` | 105 | `/ressources/guides/claude-api` | recibler | `/blog/cles-api-automatisation-securite-pme` | obtenir une clé est une section du guide, en cinq étapes ; `/blog/cles-api-automatisation-securite-pme` dit comment la ranger dans n8n et Make, et garde « clé api sécurité automatisation » |
| `microsoft claude` | 23 | `/blog/claude-microsoft-copilot-pme` | garder | - | - |
| `apparaître sur chatgpt` | 210 | `/blog/apparaitre-dans-chatgpt-pme` | garder | - | - |
| `agence ia dijon` | 110 | `/implantations/dijon` | garder | - | - |
| `formation ia dijon` | 70 | `/implantations/dijon` | garder | - | - |
| `automatisation de la saisie comptable` | 110 | `/blog/saisie-automatique-factures-pme` | garder | - | - |
| `centralisation des données` | 150 | `/services/centralisation-donnees` | garder | - | - |
| `contenu ia seo` | 137 | `/blog/contenu-ia-seo-google-penalise` | garder | - | - |
| `agence seo pme` | 90 | `/services/seo-geo-contenu` | garder | - | - |
| `agence référencement naturel` | 1 400 | `/services/seo-geo-contenu` | garder | - | - |
| `consultant seo` | 2 200 | `/services/seo-geo-contenu` | garder | - | à écrire au lot P1 |
| `freelance seo` | 1 500 | `/services/seo-geo-contenu` | garder | - | à écrire au lot P1 |
| `devis seo` | 1 300 | `/services/seo-geo-contenu` | garder | - | - |
| `accompagnement seo` | 2 400 | `/services/seo-geo-contenu` | garder | - | à écrire au lot P1 |
| `agence netlinking` | 1 900 | `/services/seo-geo-contenu` | garder | - | - |
| `prestation seo` | 1 000 | `/services/seo-geo-contenu` | garder | - | - |
| `consulting seo` | 720 | `/services/seo-geo-contenu` | garder | - | à écrire au lot P1 |
| `consultant référencement naturel` | 720 | `/services/seo-geo-contenu` | garder | - | à écrire au lot P1 |
| `création landing page` | 150 | `/services/landing-pages-tunnels` | garder | - | - |
| `landing page` | 14 000 | `/services/landing-pages-tunnels` | garder | - | - |
| `landing page définition` | 600 | `/services/landing-pages-tunnels` | garder | - | « définition » absent de la page : à écrire au lot P1 |
| `agence landing page` | 140 | `/services/landing-pages-tunnels` | garder | - | - |
| `agence cro` | 880 | `/services/landing-pages-tunnels` | garder | - | à écrire au lot P1 |
| `landing page google ads` | 112 | `/services/landing-page-google-ads` | garder | - | - |
| `meilleure agence ia` | 320 | `/ressources/guides/choisir-agence-ia-pme` | garder | - | à écrire au lot P3 |
| `agent ia pour entreprise` | 75 | `/services/agents-ia` | garder | - | - |
| `agent ia sur mesure` | 70 | `/services/agents-ia` | garder | - | - |
| `agent ia rh` | 90 | `/cas-usages/rh` | garder | - | - |
| `agent ia comptable` | 50 | `/secteurs/comptabilite` | recibler | `/cas-usages/finance-comptabilite` | motif « agent IA pour [métier] » des pages secteur (31-, P05 M4) |
| `claude code skills` | 489 | `/blog/claude-code-skills` | garder | - | - |
| `claude mythos` | 370 | `/blog/claude-fable-5-2-mythos-5-2` | garder | - | - |
| `claude ai gratuit` | 14 000 | `/ressources/guides/claude-gratuit` | garder | - | - |
| `n8n` | 47 522 | `/blog/n8n-c-est-quoi` | garder | - | - |
| `n8n pricing` | 387 | `/ressources/guides/n8n-prix` | garder | - | le seul « pricing » de la page est dans une adresse de n8n ; à écrire au lot P3 |
| `chatbot ia` | 1 439 | `/services/agent-support-client` | recibler | `/services/agents-ia/agent-support-client` | route imbriquée non servie, page servie à plat (registre 5.2) |
| `chatbot entreprise` | 99 | `/services/agent-support-client` | recibler | `/services/agents-ia/agent-support-client` | route imbriquée non servie, page servie à plat (registre 5.2) ; à écrire au lot P1 |
| `chatbot site web` | 194 | `/services/agent-support-client` | recibler | `/services/agents-ia/agent-support-client` | route imbriquée non servie, page servie à plat (registre 5.2) ; à écrire au lot P1 |
| `chatbot ecommerce` | 200 | `/services/agent-support-client` | recibler | `/services/agents-ia/agent-support-client` | route imbriquée non servie, page servie à plat (registre 5.2) ; à écrire au lot P1 |
| `chatbot interne entreprise` | 200 | `/services/base-de-connaissance-ia` | garder | - | - |
| `ia en entreprise` | 585 | `/` | recibler | `/services/systemes-operationnels-ia` | mêmes mots que « entreprise ia » (cible de l'accueil) après normalisation stricte ; à écrire au lot P1 |
| `automatisation ia entreprise` | 70 | `/services/systemes-operationnels-ia` | garder (arbitré) | - | « entreprise » n'y est que dans des noms de liens : à écrire au lot P1, après lecture de la page de résultats Google : le 23/11, DuckDuckGo n'y montrait que des guides (« guides et comparatifs d'outils », `docs/strategy/18-absorption-seo-virtuoseweb.md:52`) ; si Google fait de même, la requête va au guide `/ressources/guides/taches-a-automatiser-pme` (2.5) |
| `automatisation comptable` | 218 | `/secteurs/comptabilite` | recibler | `/cas-usages/finance-comptabilite` | title servi du secteur (« Automatisation comptable et IA pour cabinets d'expertise », `src/content/secteurs/comptabilite.json:164`), et son H1 (« Automatisation comptable et IA pour cabinets d'expertise comptable », `src/content/secteurs/comptabilite.json:2`) ; GSC ne montre que le guide `/ressources/guides/automatisation-comptable` (8, 4 impressions, sans clic) : sa redirection vers le secteur est suspendue (2.3) ; l'audit du pack du 6/12 (rapport-complet.md, 18.4) donne cette requête au secteur |
| `agence seo expert comptable` | 320 | `/services/site-internet-expert-comptable` | garder | - | - |
| `création site internet expert comptable` | 210 | `/services/site-internet-expert-comptable` | garder | - | - |
| `automatisation des tâches` | 205 | `/ressources/guides/taches-a-automatiser-pme` | garder | - | - |
| `ia btp` | 167 | `/secteurs/batiment` | garder | - | - |
| `création site internet artisan` | 590 | `/services/site-internet-artisan` | garder | - | - |
| `création site internet plombier` | 260 | `/services/site-internet-artisan` | garder | - | - |
| `création site internet btp` | 140 | `/services/site-internet-artisan` | garder | - | - |
| `ia service client` | 260 | `/cas-usages/support-sav` | garder (arbitré) | - | cas d'usage SAV (31-, P05 M1) |
| `crm ia` | 300 | `/services/crm-scoring-routing` | garder | - | - |
| `intégration crm` | 480 | `/services/crm-scoring-routing` | garder | - | à écrire au lot P1 |
| `intégrateur crm` | 400 | `/services/crm-scoring-routing` | garder | - | à écrire au lot P1 |
| `agence crm` | 264 | `/services/crm-scoring-routing` | garder | - | à écrire au lot P1 |
| `consultant crm` | 200 | `/services/crm-scoring-routing` | garder | - | à écrire au lot P1 |
| `ia rh` | 157 | `/cas-usages/rh` | garder | - | - |
| `abonnement claude` | 2 259 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `agence ia strasbourg` | 110 | `/implantations/strasbourg` | garder | - | - |
| `agence ia france` | 170 | `/` | garder | - | à écrire au lot P1 |
| `agence conseil ia` | 210 | `/services/consultant-ia-claude` | garder | - | - |
| `agence ia pour pme` | 50 | `/` | garder | - | - |
| `agent ia prospection` | 90 | `/services/prospection-automatisee` | garder | - | à écrire au lot P1 |
| `agence de prospection b2b` | 1 000 | `/services/prospection-automatisee` | garder | - | à écrire au lot P1 |
| `agence de prospection commerciale` | 590 | `/services/prospection-automatisee` | garder | - | à écrire au lot P1 |
| `formation claude ia` | 88 | `/formations/claude` | garder | - | - |
| `n8n self hosted` | 200 | `/ressources/guides/n8n-auto-heberge-rgpd` | garder | - | mots présents seulement dans les champs anglais (`*_en`), hors de la page française ; à écrire au lot P3 : nom de l'édition « self-hosted » de n8n |
| `n8n mcp` | 120 | `/ressources/guides/mcp-claude` | garder | - | - |
| `consultant ia freelance` | 50 | `/services/consultant-ia-claude` | garder | - | - |
| `conseil ia` | 450 | `/services/consultant-ia-claude` | garder | - | - |
| `logiciel métier sur mesure` | 450 | `/services/applications-internes` | garder | - | - |
| `intégration ia entreprise` | 127 | `/services/implementation-ia-pme` | recibler | `/services/systemes-operationnels-ia` | même besoin que « intégration ia » |
| `solution ia pour entreprise` | 110 | `/services/systemes-operationnels-ia` | garder | - | à écrire au lot P1 |
| `ia pme` | 185 | `/` | garder | - | - |
| `automatisation des processus rh` | 500 | `/cas-usages/rh` | garder | - | - |
| `mode agent chatgpt` | 52 | `/ressources/guides/mode-agent-chatgpt-agents-claude` | garder | - | - |
| `agent ia chatgpt` | 193 | `/ressources/guides/mode-agent-chatgpt-agents-claude` | garder | - | - |
| `chatgpt agent` | 75 | `/ressources/guides/mode-agent-chatgpt-agents-claude` | garder | - | - |
| `claude team` | 592 | `/ressources/guides/claude-fonctionnalites-pme` | garder (arbitré) | - | D24 de R1 (hub « Prix de Claude », contraignante pour ce goal) : le hub porte les offres. GSC montre le billet `/blog/claude-pro-vs-team` (13,8, 10 impressions), le hub absent : mesure avant et après au lot P3 ; le billet lie le hub avec cette ancre |
| `agence logiciel métier` | 480 | `/services/applications-internes` | garder | - | - |
| `développement application web` | 450 | `/services/applications-internes` | garder | - | - |
| `agence développement application web` | 400 | `/services/applications-internes` | garder | - | - |
| `création application métier` | 260 | `/services/applications-internes` | garder (arbitré) | - | mots d'achat : page de service ; seul le billet `/blog/application-metier-exemples-pme` apparaît (48,5, 6 impressions), et il lie déjà le service (2.3) ; à écrire au lot P1 |
| `application sur mesure` | 250 | `/services/applications-internes` | garder | - | - |
| `développement application web sur mesure` | 600 | `/services/applications-internes` | garder | - | - |
| `développement application mobile` | 996 | `/services/application-mobile` | garder | - | - |
| `agence application mobile` | 1 000 | `/services/application-mobile` | garder | - | - |
| `entreprise développement application mobile` | 700 | `/services/application-mobile` | garder | - | - |
| `développeur application mobile` | 549 | `/services/application-mobile` | garder | - | - |
| `agence développement application mobile` | 500 | `/services/application-mobile` | garder | - | - |
| `création application mobile` | 450 | `/services/application-mobile` | garder | - | - |
| `prix application mobile` | 194 | `/services/application-mobile` | garder | - | - |
| `créer une application mobile` | 414 | `/services/application-mobile` | garder | - | - |
| `application mobile` | 3 908 | `/services/application-mobile` | garder | - | - |
| `nod n8n` | n.m. | `/ressources/guides/nod-n8n` | garder | - | - |
| `questions fournisseur ia saas` | n.m. | `/blog/questions-editeur-logiciel-fonction-ia` | garder | - | - |
| `transcription réunion ia salariés` | n.m. | `/blog/transcription-reunions-ia-salaries` | garder | - | - |
| `ia entretien annuel` | n.m. | `/blog/ia-entretiens-annuels-cse-rgpd` | garder | - | - |
| `questionnaire sécurité portail fournisseur` | n.m. | `/blog/questionnaire-securite-portail-achat` | garder | - | - |
| `gemini agent minis workspace` | n.m. | `/blog/gemini-agent-minis-workspace-pme` | garder | - | - |
| `agent ia gratuit` | 590 | `/blog/agent-ia-gratuit` | garder | - | billet dédié (« blog/agent-ia-gratuit », `24-tri-R2.tsv:265`) ; le guide de définition garde une section courte qui le lie (lot L4) |
| `n8n templates` | 154 | `/ressources/templates-n8n` | garder | - | - |
| `hostinger n8n` | 232 | `/ressources/guides/installer-n8n` | garder | - | à écrire au lot P3 : la section hébergeurs ; `n8n-auto-heberge-rgpd`, qui ne cite ni Hostinger ni ce guide, la liera au même lot |
| `installer n8n` | 140 | `/ressources/guides/installer-n8n` | garder | - | - |
| `claude teams plan` | 40 | `/blog/claude-pro-vs-team` | garder | - | seule page classée (position moyenne 39, 1 impression) ; à écrire au lot P4 (aucune occurrence dans le billet) ; le billet lie le hub « Prix de Claude » |
| `claude ia français` | 3 500 | `/ressources/guides/claude-gratuit` | garder | - | - |
| `pricing claude` | 125 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude pricing` | 4 564 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `prix claude` | 1 000 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude tarif` | 623 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | - |
| `claude price` | 341 | `/ressources/guides/claude-fonctionnalites-pme` | garder | - | mot « price » présent seulement dans `faq_en` ; à écrire au lot P3 |
| `anthropic academy` | 800 | `/formations/claude` | garder | - | à écrire au lot P1 |
| `claude desktop` | 4 943 | `/ressources/guides/claude-desktop` | garder | - | - |
| `claude en panne` | 162 | `/ressources/guides/claude-en-panne` | garder | - | - |
| `formation ia dirigeant` | 90 | `/formations/ia-entreprise` | garder | - | - |
| `ia marketing` | 450 | `/services/ia-marketing` | garder | - | - |
| `consultant marketing digital` | 1 600 | `/services/ia-marketing` | garder | - | - |
| `conseil en stratégie digitale` | 880 | `/services/ia-marketing` | garder | - | - |
| `agence marketing digital b2b` | 320 | `/services/ia-marketing` | garder | - | - |
| `agence marketing digital` | 5 400 | `/services/ia-marketing` | garder | - | - |
| `consultant digital` | 720 | `/services/ia-marketing` | garder | - | - |
| `agence marketing b2b` | 720 | `/services/ia-marketing` | garder | - | - |
| `audit digital` | 480 | `/services/ia-marketing` | garder | - | - |
| `consultant webmarketing` | 480 | `/services/ia-marketing` | garder | - | - |
| `conseil marketing digital` | 480 | `/services/ia-marketing` | garder | - | - |
| `agence marketing automation` | 1 000 | `/services/ia-marketing` | garder | - | - |
| `agent vocal ia` | 500 | `/services/agent-vocal-ia` | garder | - | - |
| `combien coûte un projet ia` | 0 | `/ressources/guides/cout-projet-ia-pme` | garder | - | - |
| `waimia` | n.m. | `/` | ajouter | - | requête de marque, hors de `keywords.json` : GSC la montre sur 12 pages en 28 jours (registre 5.1) |
| `wimea` | 260 | `/` | garder | - | déjà dans le schéma du site et sur `/agence` (« Waimia (parfois écrit Wimea) », `31-recos-ahrefs-semrush.md:74`) ; Google montre l'accueil (75, 1 impression) : même parenthèse à écrire au lot P1 dans son bloc « Autorité » (3.1, rang 7) |
| `claude pro vs claude team` | 10 | `/blog/claude-pro-vs-team` | garder | - | top 10 (position moyenne 4,6, 14 impressions) |
| `claude team vs claude pro` | 10 | `/blog/claude-pro-vs-team` | garder | - | top 10 (position moyenne 7,7, 23 impressions) |
| `claude team vs pro` | 10 | `/blog/claude-pro-vs-team` | garder | - | top 10 (position moyenne 9,3, 24 impressions) |
| `questionnaire sécurité ia` | n.m. | `/blog/questionnaire-securite-ia` | garder | - | top 10 (position moyenne 8,3, 15 impressions) |
| `répondre questionnaire sécurité client ia` | n.m. | `/blog/questionnaire-securite-ia` | garder | - | top 10 (position moyenne 5,6, 16 impressions) |
| `dangers claude pme` | 30 | `/blog/risques-claude-pme` | garder | - | top 10 (position moyenne 3,0, 10 impressions) |
| `automatisation vocale par ia pour les entreprises marseille fr fr` | 20 | `/implantations/marseille` | garder | - | top 10 (position moyenne 8,7, 19 impressions) ; à écrire au lot P2 |
| `agence llm strasbourg` | 140 | `/implantations/strasbourg` | garder | - | top 10 (position moyenne 3,3, 68 impressions) |
| `formation ia strasbourg` | 150 | `/implantations/strasbourg` | garder | - | - |
| `profound couvre-t-il suffisamment de plateformes d'ia comme chatgpt, perplexity, gemini et claude ?` | n.m. | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | garder | - | top 10 (position moyenne 7,6, 13 impressions) ; à écrire au lot L4, qui change aussi le title et le H1 de cette page protégée (2.6) : une seule mesure avant, un seul relevé J+28 |
| `gemini ou chatgpt` | 1 600 | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | garder | - | - |
| `claude duet vs dots` | n.m. | `/ressources/comparatifs/claude-duet-vs-chatgpt-dots` | garder | - | top 10 (position moyenne 8,1, 19 impressions) |
| `quelle solution utiliser pour automatiser le traitement des factures fournisseurs dans une eti de 500 personnes ?` | n.m. | `/ressources/guides/automatisation-factures-fournisseurs-pme` | garder | - | top 10 (position moyenne 6,7, 16 impressions) ; à écrire au lot P3 |
| `diagnostic claude pme` | 40 | `/ressources/guides/claude-pme` | garder | - | top 10 (position moyenne 9,0, 18 impressions) |
| `quels éditeurs proposent des agents ia pour rédiger et valider des communications client réglementées avec supervision humaine ?` | n.m. | `/services/agents-ia` | garder | - | top 10 (position moyenne 5,5, 11 impressions) ; à écrire au lot P1 |
| `formation ia certifiante` | 700 | `/blog/formation-ia-cpf-qualiopi` | garder | - | rien ne fonde « certifiante » pour `/formations/ia-entreprise`, cible du pack : les formations Waimia passent par Akigora, organisme certifié Qualiopi, et aucune page de formation n'annonce de certification RS ou RNCP (`grep -rliE -e rncp -e 'répertoire spécifique' -e certifiante src/content/formations` ne rend aucun des 10 fichiers, 11/12) ; le billet CPF ne les présente pas comme éligibles (« Nous ne les présentons pas comme telles », `src/content/blog/formation-ia-cpf-qualiopi.json:90`) ; le billet explique la différence et oriente vers une formation certifiante ailleurs quand c'est le besoin |
| `claude code pricing` | 1 139 | `/ressources/guides/claude-code-entreprise` | garder | - | - |
| `codex vs claude code` | 720 | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | garder | - | - |
| `ia recrutement` | 246 | `/secteurs/rh-recrutement` | garder | - | - |
| `ia logistique` | 155 | `/secteurs/industrie-logistique` | garder | - | - |
| `erp industrie` | 800 | `/secteurs/industrie-logistique` | garder | - | - |
| `logiciel de production industrielle` | 450 | `/secteurs/industrie-logistique` | garder | - | - |
| `logiciel gestion de stock` | 800 | `/secteurs/industrie-logistique` | garder | - | - |
| `relance automatique devis` | n.m. | `/services/sequences-de-suivi` | garder | - | - |
| `agent ia qualification leads` | 30 | `/services/agent-qualification-leads` | garder | - | - |
| `agent ia de traitement de documents` | 0 | `/services/agent-traitement-documents` | garder | - | « automatisation factures » écartée : chevauche le guide des factures fournisseurs, protégé |
| `automatisation des documents` | 150 | `/services/agent-traitement-documents` | garder | - | - |
| `automatisation réseaux sociaux` | 20 | `/services/automatisation-reseaux-sociaux` | garder | - | - |
| `back office sur mesure` | n.m. | `/services/back-office-sur-mesure` | garder | - | - |
| `cold email b2b` | 50 | `/services/cold-email-b2b` | garder | - | - |
| `agence intégration mistral ai` | 10 | `/services/integration-mistral-ai` | garder | - | - |
| `agence lovable` | 10 | `/services/lovable` | garder | - | - |
| `portail client sur mesure` | 20 | `/services/portail-client` | garder | - | - |
| `agence web intranet` | 70 | `/services/applications-internes` | recibler | `/services/portail-client` | un intranet sert aux équipes, comme les applications internes ; le portail sert aux clients ; à écrire au lot P1 |
| `prospection linkedin` | 1 000 | `/services/prospection-linkedin` | garder | - | - |
| `agence shopify` | n.m. | `/services/shopify` | garder | - | - |
| `agence seo shopify` | 958 | `/services/shopify` | garder | - | - |
| `agence seo e-commerce` | 720 | `/services/shopify` | garder | - | - |
| `consultant seo e-commerce` | 390 | `/services/shopify` | garder | - | à écrire au lot P1 |
| `social selling ia` | 0 | `/services/social-selling-ia` | garder | - | - |
| `agence social selling` | 390 | `/services/social-selling-ia` | garder | - | à écrire au lot P1 |
| `erp sur mesure` | 249 | `/services/erp-crm-sur-mesure` | garder | - | « crm sur mesure » reste au comparatif (31-, I.2) |
| `erp pme` | 450 | `/services/erp-crm-sur-mesure` | garder | - | - |
| `intégrateur erp` | 300 | `/services/erp-crm-sur-mesure` | garder | - | à écrire au lot P1 |
| `implémentation ia pme` | 0 | `/services/implementation-ia-pme` | garder | - | - |
| `agence transformation digitale` | 1 000 | `/services/implementation-ia-pme` | garder | - | à écrire au lot P1 |
| `acquisition client b2b` | n.m. | `/services/systeme-acquisition` | garder | - | - |
| `agence de génération de leads` | 880 | `/services/systeme-acquisition` | garder | - | - |
| `développement commercial b2b` | 70 | `/services/systeme-commercial` | garder | - | « système commercial b2b » écartée : aucune requête « système X » (positionnement V8) |
| `agent ia cabinet de conseil` | n.m. | `/secteurs/conseil` | garder | - | « ia cabinet de conseil » reste au billet |
| `création site internet cabinet de conseil` | 97 | `/secteurs/conseil` | garder | - | à écrire au lot P2 |
| `agent ia esn` | n.m. | `/secteurs/esn` | garder | - | « ia pour esn » reste au billet |
| `erp pour esn` | 250 | `/secteurs/esn` | garder | - | à écrire au lot P2 |
| `logiciel gestion devis esn` | 235 | `/secteurs/esn` | garder | - | à écrire au lot P2 |
| `agent ia organisme de formation` | n.m. | `/secteurs/formation` | garder | - | « ia organisme de formation » reste au billet |
| `logiciel organisme de formation qualiopi` | 200 | `/secteurs/formation` | garder | - | à écrire au lot P2 |
| `crm centre de formation` | 200 | `/secteurs/formation` | garder | - | - |
| `ia immobilier` | 422 | `/secteurs/immobilier` | garder | - | - |
| `crm immobilier` | 735 | `/secteurs/immobilier` | garder | - | - |
| `création site internet immobilier` | 250 | `/secteurs/immobilier` | garder | - | à écrire au lot P2 |
| `avocat ia` | 326 | `/secteurs/juridique` | garder | - | - |
| `création site internet avocat` | 385 | `/services/site-internet-avocat` | garder | - | - |
| `agence seo avocat` | 300 | `/services/site-internet-avocat` | garder | - | - |
| `agence web avocat` | 211 | `/services/site-internet-avocat` | garder | - | - |
| `création site internet notaire` | 147 | `/secteurs/juridique` | garder | - | à écrire au lot P2 |
| `ia profession libérale` | n.m. | `/secteurs/liberal-independant` | garder | - | - |
| `agent ia services b2b` | n.m. | `/secteurs/services-b2b` | garder | - | - |
| `intégrer l'ia dans son saas` | 0 | `/secteurs/startup-logiciel` | garder | - | « ia éditeur saas » reste au billet |
| `agence création saas` | 170 | `/services/mvp-saas` | recibler | `/secteurs/startup-logiciel` | même besoin que « développement saas sur mesure », page dédiée ; `/secteurs/startup-logiciel` garde « intégrer l'ia dans son saas » ; à écrire au lot P1 |
| `logiciel saas sur mesure` | 270 | `/services/mvp-saas` | recibler | `/secteurs/startup-logiciel` | même besoin que « développement saas sur mesure », page dédiée |
| `agence ia marseille` | 70 | `/implantations/marseille` | garder | - | « agence no code marseille » écartée : pas d'offre no code (14/10) |
| `formation ia marseille` | 260 | `/implantations/marseille` | garder | - | - |
| `amploi` | 260 | `/cas-clients/amploi` | garder | - | - |
| `balzeo` | 20 | `/cas-clients/balzeo` | garder | - | - |
| `brow.x` | 90 | `/cas-clients/brow-x-professionnel` | garder | - | - |
| `createca` | n.m. | `/cas-clients/createca` | garder | - | - |
| `desangles peinture` | 10 | `/cas-clients/desangles-peinture` | garder | - | - |
| `inbound value` | 140 | `/cas-clients/inbound-value` | garder | - | - |
| `izakaya marrakech` | n.m. | `/cas-clients/izakaya-marrakech` | garder | - | - |
| `carnets de montpellier` | 0 | `/cas-clients/les-carnets-de-montpellier` | garder | - | - |
| `sprinkable` | 10 | `/cas-clients/sprinkable-airess` | garder | - | top 10 (position moyenne 9,6) |
| `virtuoseos` | 0 | `/cas-clients/virtuoseos` | garder | - | - |
| `waimia os` | 0 | `/cas-clients/waimia-os` | garder | - | - |
| `centraliser ses données` | 0 | `/cas-usages/centraliser-donnees` | garder | - | - |
| `suivi des leads` | 50 | `/cas-usages/generer-plus-de-leads` | garder | - | - |
| `standardiser les opérations` | n.m. | `/cas-usages/standardiser-processus` | garder | - | top 10 (position moyenne 9,1) ; à écrire au lot P2 |
| `architecture agent ia sav` | n.m. | `/ressources/guides/agent-sav-architecture` | garder | - | - |
| `financement ia pme` | 20 | `/ressources/guides/aides-financement-projet-ia` | garder | - | - |
| `chatbot et ai act` | 0 | `/ressources/guides/chatbot-transparence-article-50` | garder | - | - |
| `fonctionnement de chatgpt` | 50 | `/ressources/guides/chatgpt` | garder | - | à écrire au lot P3 |
| `claude api` | 5 147 | `/ressources/guides/claude-api` | garder | - | - |
| `claude api pricing` | 624 | `/ressources/guides/claude-api` | garder | - | - |
| `prix api claude` | 80 | `/ressources/guides/claude-api` | garder | - | le guide répond déjà à « Combien coûte l'API Claude ? » ; `/ressources/outils/prix-llm-pme` compare quatre éditeurs |
| `installer claude code` | 195 | `/ressources/guides/installer-claude-code` | garder | - | - |
| `ia image entreprise` | n.m. | `/ressources/guides/ia-image-entreprise` | garder | - | - |
| `ia vidéo entreprise` | n.m. | `/ressources/guides/ia-video-entreprise` | garder | - | - |
| `le chat mistral` | 74 000 | `/ressources/guides/mistral-ai` | garder | - | - |
| `publicité chatgpt` | n.m. | `/ressources/guides/publicite-chatgpt` | garder | - | guide décidé le 10/12 (« Un guide informatif sourcé chez OpenAI et Google », `26-reponses-simon-2026-12-10.md:27`) |
| `rgpd et agents ia` | 0 | `/ressources/guides/rgpd-agents-ia-checklist` | garder | - | - |
| `calcul du roi d'une automatisation` | 0 | `/ressources/guides/roi-automatisation` | garder | - | - |
| `rpa ou agent ia` | 0 | `/ressources/guides/rpa-ou-agent-ia` | garder | - | - |
| `second cerveau en entreprise` | 0 | `/ressources/guides/second-cerveau-entreprise` | garder | - | - |
| `tutoriel make` | 20 | `/ressources/guides/tutoriel-make-tri-emails-claude` | garder | - | « tutoriel claude » écartée : trop large, silo Claude |
| `logiciel btp` | 1 168 | `/ressources/comparatifs/logiciel-gestion-chantier-btp` | garder | - | - |
| `logiciel devis facture batiment` | 502 | `/ressources/comparatifs/logiciel-gestion-chantier-btp` | garder | - | - |
| `logiciel planning chantier` | 492 | `/ressources/comparatifs/logiciel-gestion-chantier-btp` | garder | - | - |
| `logiciel gestion chantier` | 400 | `/ressources/comparatifs/logiciel-gestion-chantier-btp` | garder | - | - |
| `meilleur crm pme` | 140 | `/ressources/comparatifs/meilleurs-crm-pme` | garder | - | - |
| `crm francais pme` | 2 000 | `/ressources/comparatifs/meilleurs-crm-pme` | garder | - | - |
| `crm pme` | 700 | `/ressources/comparatifs/meilleurs-crm-pme` | garder | - | - |
| `crm commercial` | 600 | `/ressources/comparatifs/meilleurs-crm-pme` | garder | - | - |
| `meilleur crm` | 400 | `/ressources/comparatifs/meilleurs-crm-pme` | garder | - | - |
| `crm saas` | 600 | `/ressources/comparatifs/meilleurs-crm-pme` | garder | - | à écrire au lot P3 |
| `calendrier sorties claude` | n.m. | `/ressources/outils/calendrier-sorties-claude` | garder | - | - |
| `checklist claude en 90 jours` | 0 | `/ressources/outils/checklist-90-jours-claude` | garder | - | - |
| `grille audit site web` | 20 | `/ressources/outils/grille-audit-site-internet` | garder | - | - |
| `audit de site web` | 720 | `/blog/audit-site-internet-pme` | recibler | `/ressources/outils/grille-audit-site-internet` | même besoin que « audit site internet », qui vise ce billet ; `/ressources/outils/grille-audit-site-internet` garde « grille audit site web », sur laquelle Google le montre (10,9, 22 impressions) |
| `grille des tâches à automatiser` | 0 | `/ressources/outils/grille-taches-a-automatiser` | garder | - | - |
| `guide d'achat claude 2026` | 0 | `/ressources/outils/guide-achat-claude-pme` | garder | - | - |
| `kit conformité claude en entreprise` | 0 | `/ressources/outils/kit-conformite-claude-entreprise` | garder | - | « claude entreprise » écartée : cible de `integration-claude` |
| `pack de 8 skills claude` | 0 | `/ressources/outils/pack-skills-claude-pme` | garder | - | - |
| `prix llm` | n.m. | `/ressources/outils/prix-llm-pme` | garder | - | - |
| `checklist système commercial automatisé` | n.m. | `/ressources/outils/checklist-systeme-commercial-automatise` | garder | - | - |
| `audit visibilité ia` | 100 | `/ressources/outils/grille-audit-visibilite-ia-geo` | garder | - | - |
| `cadrage agent ia` | n.m. | `/ressources/outils/grille-cadrage-agent-ia` | garder | - | - |
| `cahier des charges application métier` | 20 | `/ressources/outils/modele-cahier-des-charges-application-metier` | garder | - | - |
| `modèle de tableau de bord` | n.m. | `/ressources/outils/modele-tableau-de-bord-pme` | garder | - | - |
| `tableau de bord excel` | 1 600 | `/ressources/outils/modele-tableau-de-bord-pme` | garder | - | à écrire au lot P3 |
| `plan de montée en compétence ia` | n.m. | `/ressources/outils/plan-montee-en-competence-ia-equipe` | garder | - | - |
| `exemples agent ia entreprise` | n.m. | `/blog/agent-ia-entreprise-exemples` | garder | - | « agent ia en entreprise » écartée : même requête que « agent ia entreprise » |
| `ia vs automatisation` | 20 | `/blog/agent-ia-vs-automatisation-classique-2026` | garder | - | - |
| `développer ou acheter un outil métier` | 0 | `/blog/applications-internes-build-vs-buy-pme` | garder | - | - |
| `automatiser les relances b2b sans commercial` | 0 | `/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil` | garder | - | - |
| `automatiser sa veille avec n8n` | n.m. | `/blog/automatiser-veille-claude-n8n` | garder | - | - |
| `configurer son crm en 10 jours` | 0 | `/blog/cabler-son-crm-en-10-jours` | garder | - | - |
| `claude cowork vs claude code` | 70 | `/blog/claude-cowork-vs-claude-code` | garder | - | - |
| `cloud souverain français` | n.m. | `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | garder | - | - |
| `combien coûte un logiciel métier sur mesure` | n.m. | `/blog/combien-coute-logiciel-metier-sur-mesure` | garder | - | - |
| `combien coûte la création d'une application` | 194 | `/blog/combien-coute-logiciel-metier-sur-mesure` | garder | - | à écrire au lot P4 |
| `logiciel sur mesure prix` | 185 | `/blog/combien-coute-logiciel-metier-sur-mesure` | garder | - | - |
| `dust vs agent sur mesure` | n.m. | `/blog/dust-vs-agent-sur-mesure` | garder | - | - |
| `open webui` | 2 900 | `/blog/ia-auto-hebergee-open-webui-pme` | garder | - | - |
| `guide intelligence artificielle pme` | 40 | `/blog/ia-pme-guide-complet-2026` | garder | - | - |
| `ia pour powerpoint` | n.m. | `/blog/ia-pour-powerpoint-entreprise` | garder | - | - |
| `limova avis` | n.m. | `/blog/limova-avis-alternative` | garder | - | - |
| `dust avis` | n.m. | `/blog/dust-avis-prix` | garder | - | - |
| `make avis` | n.m. | `/blog/make-avis-prix` | garder | - | - |
| `microsoft 365 copilot prix` | n.m. | `/blog/microsoft-365-copilot-avis-prix` | garder | - | - |
| `logiciel seo ia pour pme` | 30 | `/blog/logiciel-seo-ia-pme` | garder | - | - |
| `meilleure ia pour coder` | n.m. | `/blog/meilleure-ia-pour-coder` | garder | - | - |
| `remplacer excel par une application` | n.m. | `/blog/remplacer-excel-par-une-application` | garder | - | - |
| `tableau de bord pme` | 50 | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | garder | - | - |
| `exemple de tableau de bord` | 880 | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | garder | - | - |
| `kpi marketing` | 1 800 | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | garder | - | - |
| `tableau de bord commercial` | 880 | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | garder | - | - |
| `tableau de bord financier` | 350 | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | garder | - | à écrire au lot P4 |
| `claude design fermeture` | 0 | `/blog/claude-design-standalone-fermeture-14-decembre-2026` | garder | - | - |
| `tarif agence ia` | 20 | `/tarifs` | garder (arbitré) | - | `/tarifs` porte les prix de l'IA (30, 3 impressions) ; `/tarifs/marketing-digital` passe devant (13,5, 2 impressions) sans les donner, et lie déjà `/tarifs` (deux liens au build du 24/12/2026, 2.7) |
| `prix agence automatisation ia` | 10 | `/tarifs` | garder | - | `/tarifs/marketing-digital` ne traite que du marketing digital ; `/tarifs` porte les prix de l'automatisation |
| `tarif agence de communication digitale` | 70 | `/tarifs/marketing-digital` | garder | - | à écrire au lot P1 |
| `prix site internet` | 1 200 | `/tarifs/marketing-digital` | garder | - | déjà au title ; H1 à écrire au lot P1 (6.5) |
| `combien coute un site internet` | 807 | `/tarifs/marketing-digital` | garder | - | - |
| `devis site internet` | 398 | `/tarifs/marketing-digital` | garder | - | à écrire au lot P1 |
| `prix site vitrine` | 400 | `/tarifs/marketing-digital` | garder | - | à écrire au lot P1 |
| `devis site web` | 590 | `/tarifs/marketing-digital` | garder | - | à écrire au lot P1 |
| `devis site vitrine` | 390 | `/tarifs/marketing-digital` | garder | - | à écrire au lot P1 |
| `formation ia hôtellerie restauration` | n.m. | `/formations/ia-hotellerie-restauration` | garder | - | - |
| `formation ia restaurant` | 77 | `/formations/ia-hotellerie-restauration` | garder | - | - |
| `stack ia pour pme` | 0 | `/technologies` | garder | - | - |
| `simon beros` | 0 | `/equipe/simon-beros` | garder | - | - |
| `claude actualité` | 90 | `/actualites` | garder | - | à écrire au lot P5 |
| `réalisations ia` | 0 | `/cas-clients` | garder | - | - |
| `cas d'usage ia en pme` | 0 | `/cas-usages` | garder | - | - |
| `landing page exemple` | 2 200 | `/ressources/exemples-landing-pages` | garder | - | - |

</details>

### 2.3 Cas du registre résolus

**Trois groupes quasi identiques** (registre 5.1) :

- « claude entreprise », « entreprise claude » et « claude pour les entreprises » : les trois sur `/services/integration-claude` (page protégée).
- « skills claude code » et « claude code skills » : les deux sur `/blog/claude-code-skills` ; le guide `claude-skills` garde « claude skill » (intention générale).
- « cabinet de conseil ia » et « ia cabinet de conseil » : deux pages, collision admise (section 2.5) parce que l'ordre des mots change l'intention.

**Cannibalisations GSC et décisions voisines** : les quatre cannibalisations observées du registre 5.1 (puces 1 à 4), puis six décisions de rattachement (puces 5 à 10) :

- « application métier sur mesure » : reste sur `/services/applications-internes`, parce que « sur mesure » porte une intention d'achat, qui vise la page de service. Le billet `/blog/application-metier-exemples-pme` a déjà cédé la place : « sur mesure » n'est plus dans son title ni dans son H1, et son texte lie le service avec cette ancre. Le résultat ne se lit pas encore. Base, prise au relevé W52 : le billet sort à 18,0 avec 195 impressions, le service à 51,4 avec 223 impressions, sans clic. Google a relu le service le 21/12, avec son title actuel ; il n'a pas relu le billet depuis le 1/12, avant le changement (`docs/seo/data/2026-W52/gsc-index.json`). Seul le billet reste à demander, avec la liste de L12 (`26-indexation-a-demander.md`), et la mesure se prend 28 jours après sa lecture : si la meilleure position du site sur la requête, billet ou service, recule de plus de 3 positions, ou si le service n'a gagné aucune position, title et H1 du billet sont rétablis (revert du lot), sur le modèle de la règle des pages protégées (section 0). Le billet perdait déjà des impressions avant cette lecture (491 en W50, à 25,5, puis 250 en W51, à 18,4) : seule la position fait la décision.
- « claude pme » : reste sur le guide `claude-pme` (page protégée) ; les autres pages vues ne la placent ni en title ni en H1.
- « risques claude pme » : reste sur `/blog/risques-claude-pme` (page protégée, 5,2 sur cette requête, 16 impressions) ; `/blog/mods-claude-code-securite-pme` y est à 9, avec 1 impression : ce couple le rend protégé (requête suivie, section 0) ; il ne prend pas la requête (exception de 2.6), et le lot P4 ajoute la sienne à son title et à son H1 sans en retirer ces trois mots.
- « claude team » : reste sur le hub `/ressources/guides/claude-fonctionnalites-pme` (D24 de R1, hub « Prix de Claude »). Au relevé W52, GSC ne la montre que sur le billet `/blog/claude-pro-vs-team` (13,8, 10 impressions), hors du top 10 ; `claude-max-ou-team-petite-equipe`, qui l'avait aussi en W50, n'est plus servie (301 vers le hub, `src/data/depublished.ts:105`). Le billet garde « claude pro vs team » et ses trois variantes du top 10 (page protégée) et lie le hub avec l'ancre « claude team », au lot P4, seul lot qui écrit le billet. Mesure avant et après au lot P3, qui ne touche pas le billet.
- « claude pro » (2 844) : reste sur le hub (D24), où elle est le nom d'un plan que la page chiffre. Au relevé W52, GSC ne montre que le billet `/blog/claude-pro-vs-team` (40,3, 3 impressions) ; le hub est absent. Le title du billet contient « claude pro » (`31-:121`) parce qu'il vise « claude pro vs team », requête du top 10 de la page. Même traitement que « claude team » : le billet lie le hub avec cette ancre au lot P4, et la position de la requête se relève sur les deux pages avant et après le lot P3. Elle n'est la requête principale d'aucune page : 2.7 ne la suit pas.
- Toulouse (`/implantations/toulouse`) : « agence spécialisée en automatisation make à toulouse » (90, priorité 2 dans `keywords.json`) devient secondaire ; la requête principale est « agence ia toulouse » (210, position moyenne 60,1, 254 impressions, contre 31,4 et 89 impressions pour la requête make, relevé W52), conforme au H1 commun des implantations. La page parle déjà de Make : la requête reste dans le corps. Relance de D29 : « garder toutes les villes actuelles pour les formations » (`25-reponses-simon-2026-12-07.md:45`). Les dix implantations restent au sitemap, car la condition de D29 est remplie : Toulouse, Marseille et Lille disent déjà l'intervention à distance depuis Bordeaux dans leur JSON (« à distance » 17, 10 et 11 fois : compte exact, sensible à la casse, dans les champs français du JSON) ; une page qui perdrait cette phrase la retrouve au lot P2, sans sortir du sitemap.
- « audit geo ia » (110) reste sur `/services/referencement-ia`, sa cible dans `keywords.json`, qui porte déjà une section « audit GEO ». Recommandation P05 M5, faite (« Section « audit GEO » dans la page référencement IA », `31-recos-ahrefs-semrush.md:193`). « audit geo » (480) reste sur le guide `/ressources/guides/audit-geo-pme`, sa cible dans `keywords.json`. Les deux requêtes ont la même forme après normalisation stricte, mais pas la même intention : collision admise en 2.5 (clé `audit geo`). GSC n'a aucune impression sur l'une ni sur l'autre au relevé W52 : aucune donnée ne fonde un reciblage. D25 de R1 (« referencement-ia porte le GEO ») est tenue : toute requête « geo » qui vise un service vise celui-ci.
- Secteurs et décision 5 du 14/10 (« Pages créées les 12 et 13 octobre sans requête suivie », `docs/seo/journal.md:3675`) : la règle visait des pages sans requête ; chaque secteur indexable en a une désormais (2.2), sauf thérapeutes, réécrite au lot P2 sans requête cible (2.4). La règle reste, reportée : un secteur sans impression dans GSC 28 jours après son passage à 10/10 au lot P2 passe en `seo.noindex`.
- Tarifs : « prix agence automatisation ia » (10) va à `/tarifs`, qui porte les prix de l'automatisation. `/tarifs/marketing-digital` prend « prix site internet » (1 200), que son title servi porte déjà ; « tarif agence de communication digitale » (70) y reste en secondaire.
- « agence marketing automation » (1 000, KD 18) et « marketing automation » (4 400, KD 49) : une seule cible, `/services/ia-marketing`, page unique du marketing, qui leur donne une section (« Agence marketing automation : un seul scénario pour commencer ») ; aucune page à elles (Simon, 24/12/2026). La première est en 2.2 ; la seconde, hors de portée, n'est pas suivie : la page y répond quand même (8.5).

**Requêtes classées sur une autre page que leur cible** : la routine les liste chaque semaine (`docs/seo/data/latest.json`, `visible` et `onTarget = false`) : 27 au relevé W50, 22 au relevé W51, 22 au relevé W52, dont deux nouvelles : « claude pro » et « automatisation comptable », traitées ci-dessus et ci-dessous. Chacune a sa décision en 2.2 ; celles qui sont la requête principale d'une page sont suivies en 2.7.

**Fusion suspendue** : `/ressources/guides/automatisation-comptable` (H1 « Automatisation comptable en PME : quoi déléguer, et dans quel ordre », mis à jour le 23/12) devait passer en 301 vers `/secteurs/comptabilite`, cible de « automatisation comptable » (218) et de « automatisation comptabilité » (20) en 2.2, reciblées depuis le cas d'usage que vise encore `keywords.json` (correction au lot L1). La redirection attend, parce que le guide est la seule des trois pages que Google connaît : au relevé W52, il sort sur « automatisation comptable » (8, 4 impressions, sans clic), ce qui le protège (2.6) ; Google n'a jamais lu le secteur ni le cas d'usage (« Détectée, actuellement non indexée », `docs/seo/data/2026-W52/gsc-index.json`).

Le lot L5 travaille donc en deux PR. La première réécrit le secteur, avec une section « Quoi déléguer, et dans quel ordre » écrite pour un cabinet, et l'inscrit dans la liste de L12. La seconde pose la 301, quand trois conditions sont réunies :

1. le secteur est indexé ;
2. Google l'a lu après la fusion de la première PR (`lastCrawlTime` de `gsc-index.json`) ;
3. la page de résultats de « automatisation comptable » a été lue dans Google. Le guide parle aux PME, le secteur aux cabinets : si elle ne montre que des guides pour entreprises, la requête revient au guide en 2.2 et la redirection est abandonnée.

Mesure : un relevé GSC des trois pages, requête par requête, juste avant la 301, puis un second à J+28 contre celui-là, sur la meilleure position du site, quelle que soit l'adresse affichée : Google montre encore `/blog/claude-extension-chrome`, redirigée elle aussi (2.7). Si « automatisation comptable » a reculé de plus de 3 positions, ou si elle ne sort plus sur aucune page, la 301 est retirée et le guide revient en ligne. Jusque-là, le guide garde son title et son H1. Le cas d'usage garde « IA expert-comptable » dans son title et son H1 : c'est sa requête principale (2.2).

**Pages protégées sans leur requête principale au title ou au H1** : quatre pages, title et H1 proposés sous la table 2.6, lots L4, P2 et P4 ; chaque lot mesure GSC requête par requête avant le changement et revient en arrière au relevé J+28 si une requête du top 10 recule de plus de 3 positions (règle des pages protégées, section 0).

### 2.4 Pages indexables qu'aucune entrée de `keywords.json` ne vise (23)

18 pages « aucune », avec leur raison, et cinq dont la requête est encore posée sur une autre page dans le fichier : 2.2 la recible, le lot L1 corrige. Pour toutes les autres, l'origine de la requête est dans le champ `source` de `keywords.json` : S45 (`docs/seo/table-requetes-par-page.csv`), carte S65 (`docs/seo/carte-thematique-waimia.csv`), motifs « agence ia [ville] » et « agent ia [métier] » de 31-, H1 de la page ou exports de décembre. Une requête tirée du H1 est adoptée par délégation (« tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`) ; quand elle n'a aucun volume, elle se juge sur GSC 28 jours après le lot de sa page.

| Page | Proposition | Volume | Source ou raison |
| --- | --- | --- | --- |
| `/services/licences-claude-team-enterprise` | `claude enterprise` | 390 | recibler en 2.2 : `keywords.json` vise encore `/ressources/guides/claude-pme`, lot L1 |
| `/secteurs/comptabilite` | `automatisation comptable` | 218 | recibler en 2.2 : `keywords.json` vise encore `/cas-usages/finance-comptabilite`, lot L1 |
| `/secteurs/therapeutes` | aucune | - | réécrite au lot P2 comme tous les secteurs et laissée indexable : Q1 (« réécrire TOUS les secteurs », `25-reponses-simon-2026-12-07.md:5`, 7/12) est plus récente que D3 et D12 de R1 (état au 30/11), qui prévoyaient le noindex des secteurs non réécrits ; sans requête cible, car D12 recommande de ne pas faire de la santé un axe SEO, ce que Q1 ne contredit pas ; Google, qui la voyait en redirection (registre 5.6), l'a relue le 13/12 et l'indexe (relevé W52) : rien à redemander avant sa réécriture ; la règle de la décision 5 du 14/10 (`docs/seo/journal.md:3675`, section 2.3) s'applique après son 10/10 |
| `/cas-clients/prototypes-internes` | aucune | - | aucune : preuve interne sans marque recherchée, atteinte par le maillage des services |
| `/ressources/guides/automatisation-comptable` | aucune | - | aucune : « automatisation comptable » reste à `/secteurs/comptabilite` ; le guide est servi tant que sa redirection est suspendue (section 2.3) |
| `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` | `formateur ia` | 390 | recibler en 2.2 : `keywords.json` vise encore `/formations`, lot L1 |
| `/blog/agent-ia-24-7-pme` | `agent ia 24/7 pour pme` | 30 | recibler en 2.2 : `keywords.json` vise encore `/services/agents-ia`, lot L1 |
| `/contact` | aucune | - | aucune : page de conversion ; la marque est portée par l'accueil |
| `/formations/agents-ia` | `formation agent ia` | 99 | recibler en 2.2 : `keywords.json` vise encore `/formations/claude`, lot L1 |
| `/agence` | aucune | - | aucune : page de confiance ; « waimia » est portée par l'accueil, title et H1 gardés par choix (page protégée : modifiables avec la mesure de la section 0) |
| `/agence/methode` | aucune | - | aucune : page de confiance ; title et H1 gardés par choix (page protégée : modifiables avec la mesure de la section 0) |
| `/manifesto` | aucune | - | aucune : page de marque, sans demande mesurée |
| `/cgv` | aucune | - | aucune : page légale |
| `/mentions-legales` | aucune | - | aucune : page légale |
| `/politique-confidentialite` | aucune | - | aucune : page légale |
| `/sources-methodologie` | aucune | - | aucune : page de transparence |
| `/blog` | aucune | - | aucune : hub de navigation ; chaque billet porte sa requête |
| `/implantations` | aucune | - | aucune : hub local ; chaque ville porte sa requête (motif M3) |
| `/secteurs` | aucune | - | aucune : liste des métiers ; chaque métier porte sa requête |
| `/ressources` | aucune | - | aucune : filtre du hub (« des liens filtrables dans ressource », `docs/seo/journal.md:3721`) ; « diagnostic ia pme » (S45) écartée : chevauche « diagnostic ia » |
| `/ressources/comparatifs` | aucune | - | aucune : filtre du hub (« des liens filtrables dans ressource », `docs/seo/journal.md:3721`) ; « comparatif claude chatgpt » (S45) écartée : comparatif dédié |
| `/ressources/guides` | aucune | - | aucune : filtre du hub (« des liens filtrables dans ressource », `docs/seo/journal.md:3721`) |
| `/ressources/outils` | aucune | - | aucune : filtre du hub (« des liens filtrables dans ressource », `docs/seo/journal.md:3721`) |

### 2.5 Collisions admises après normalisation stricte

Toute autre collision est un défaut à corriger dans un lot.

- clé `cabinet conseil` : L'ordre des mots porte l'intention : « cabinet (de) conseil ia » cherche un prestataire (money page du silo conseil), « ia cabinet de conseil » cherche l'IA pour son cabinet (billet indexé `/blog/ia-cabinet-conseil`, satellite de `/secteurs/conseil`). Mesure : en W50, le billet sortait sur les requêtes prestataire (« cabinet conseil ia », position moyenne 32, 22 impressions ; « cabinet de conseil ia », 30,9, 17 impressions), sans clic ; depuis W51, il n'y sort plus. Décision : le billet reste, sans 301, parce que sa fusion dans `/secteurs/conseil` ne servirait pas ces requêtes, qui visent la money page `/services/consultant-ia-claude` ; il garde « ia cabinet de conseil » et lie la money page de son silo (critère 5). Le relevé J+28 de chaque fusion du lot P2 suit le couple (6.1) ; une fusion ne se rouvre que sur une mesure nouvelle.
- clé `agent claude` : « agent ia claude » = créer un agent avec Claude (tutoriel) ; « claude agent » = l'offre d'Anthropic. Deux objets différents.
- clé `agence referencement` : Le mot « ia », retiré par la normalisation, est le discriminant voulu : `seo-geo-contenu` et `referencement-ia` sont deux pages différenciées (14/10).
- clé `audit geo` : « audit geo ia » cherche un prestataire qui fait l'audit (service `/services/referencement-ia`, section « audit GEO » déjà en place) ; « audit geo » cherche la méthode (guide `/ressources/guides/audit-geo-pme`). Méthode contre prestataire, comme `agence referencement` ; le guide lie déjà le service avec les ancres « agence GEO » et « offre de référencement IA » ; « audit GEO IA », la requête du service, s'y ajoute au lot P3.

**Un besoin, plusieurs pages.** Règle 8 de 2.1 : un besoin va à une page, la page dédiée d'abord. 28 besoins gardent plusieurs pages parce que l'intention change ; chaque ligne nomme toutes leurs pages, une requête de chacune et les mots de son title ou de son H1 servi qui le montrent. Les 20 premières viennent d'un calcul sur 2.2 (annexe B, aide BS), les 8 dernières d'une relecture.

| Besoin | Page, requête et preuve servie | Raison |
| --- | --- | --- |
| agent IA | `/ressources/guides/agent-ia-definition` : « agent ia », title « c'est quoi ? Définition » ; `/services/agents-ia` : « agent ia entreprise », title « conception, mise en production » | apprendre ce qu'est un agent, ou en faire construire un |
| agent Claude | `/blog/creer-agent-ia-claude` : « agent ia claude », title « Créer un agent IA avec Claude » ; `/ressources/guides/claude-managed-agents` : « claude agent », title « Claude Managed Agents » | créer un agent avec Claude, ou l'agent hébergé que vend Anthropic (clé `agent claude`) |
| Hermes Agent | `/ressources/guides/hermes-agent` : « hermes agent », H1 « l'agent open source qui apprend » ; `/services/integration-hermes-agent` : « hermes agent entreprise », title « intégration et installation » | découvrir le logiciel, ou le faire installer |
| agence d'agents IA | `/services/agents-ia` : « agence agent ia », title « conception, mise en production » ; `/secteurs/conseil` : « agent ia cabinet de conseil », title « IA pour cabinet de conseil » | « cabinet de conseil » y est le métier du lecteur, pas le prestataire cherché |
| agent IA toujours actif | `/blog/agent-ia-24-7-pme` : « agent ia 24/7 pour pme », title « ce qu'il tient, ce qui remonte » ; `/blog/agents-ia-toujours-actifs-pme` : « agent ia toujours actif », H1 « open source ou propriétaire » | ce qu'un agent traite hors des heures de bureau, ou avec quel outil le faire tourner |
| automatisation IA | `/ressources/guides/taches-a-automatiser-pme` : « automatisation ia », title « quelles tâches automatiser d'abord » ; `/services/systemes-operationnels-ia` : « automatisation ia entreprise », title « Agence automatisation IA » | choisir ses premières tâches, ou faire faire par une agence. « Automatisation ia » : la page de résultats du 2/12 ne montre aucun prestataire (2.2). « Automatisation ia entreprise » : le 23/11, DuckDuckGo ne montrait que des guides aussi (« guides et comparatifs d'outils », `docs/strategy/18-absorption-seo-virtuoseweb.md:52`). La requête reste aujourd'hui sur la page d'agence, protégée, qui en porte les mots ; P1 lit la page de résultats Google avant d'écrire, et si elle ne montre que des guides, la requête va au guide et cette ligne disparaît |
| exemple de tableau de bord | `/ressources/outils/modele-tableau-de-bord-pme` : « modèle de tableau de bord », title « Modèle de tableau de bord PME » ; `/blog/tableau-de-bord-pme-quelles-donnees-suivre` : « exemple de tableau de bord », title « 7 KPI à suivre et leur formule » | un fichier à télécharger, ou les indicateurs à y mettre |
| centraliser ses données | `/services/centralisation-donnees` : « centralisation des données », title « un socle unique » ; `/cas-usages/centraliser-donnees` : « centraliser ses données », H1 « automatiser le reporting » | acheter la base commune, ou voir ce qu'elle change pour le reporting |
| Claude | `/services/integration-claude` : « claude entreprise », title « agence Claude pour PME » ; `/ressources/guides/claude-pme` : « claude pme », title « guide, coût et plan sur 90 jours » ; `/ressources/guides/claude-ia` : « claude ia », title « le guide complet pour bien l'utiliser » | le faire installer par une agence, le déployer soi-même, ou apprendre à s'en servir |
| expert-comptable | `/cas-usages/finance-comptabilite` : « ia expert comptable », H1 « ce qui s'automatise, ce qui reste humain » ; `/blog/ia-cabinet-comptable` : « ia cabinet comptable », title « balance, pièces, bilan » | ce qu'un projet automatise, avec un pilote et des garde-fous, ou cinq tâches faites avec un assistant, consigne à l'appui : Google a montré le billet sur « assistant ia intranet pour cabinet comptable » (relevés W48 et W49) |
| audit ou diagnostic IA | `/audit-ia-pme` : « audit ia », title « 45 min, vos tâches classées » ; `/ressources/diagnostics/maturite-ia` : « diagnostic ia », title « votre maturité IA en 10 questions » | un rendez-vous avec Waimia, ou un questionnaire à remplir seul |
| audit de visibilité dans les IA | `/services/referencement-ia` : « audit geo ia », title « être cité par ChatGPT » ; `/ressources/guides/audit-geo-pme` : « audit geo », title « les contrôles à faire avant d'en payer un » ; `/ressources/outils/grille-audit-visibilite-ia-geo` : « audit visibilité ia », title « Audit de visibilité dans les IA : grille GEO » | le commander, apprendre à le faire (clé `audit geo`), ou prendre la grille à remplir |
| CRM | `/services/crm-scoring-routing` : « crm ia », title « leads notés et affectés » ; `/ressources/comparatifs/meilleurs-crm-pme` : « crm pme », title « HubSpot, Pipedrive, Salesforce » | ajouter de l'IA à son CRM, ou choisir un CRM |
| agence web | `/services/sur-mesure-headless` : « agence développement web », title « site codé pour PME » ; `/secteurs/conseil` : « création site internet cabinet de conseil », title « IA pour cabinet de conseil » | le site d'un métier est un H2 de la page du métier, sauf pour l'artisan, l'avocat et l'expert-comptable, qui ont leur page (1.4) |
| développement de site | `/services/sur-mesure-headless` : « développement site web », H1 « code documenté, remis et transférable » ; `/services/site-web-ia` : « création site internet pme », title « prix fixes, sans devis » | un site codé de bout en bout, ou un site de PME, quelle que soit la technique : le pilier mène à WordPress, à Webflow, à Shopify et au sur mesure |
| formation IA | `/formations` : « formation ia générative », title « Formation IA en entreprise » ; `/blog/formation-ia-generative-pme` : « formation ia générative pme », title « le programme à exiger en PME » | réserver une session, ou savoir quel programme exiger |
| logiciel ou application sur mesure | `/services/developpement-sur-mesure` : « logiciel sur mesure », H1 « l'outil que le marché ne vend pas » ; `/services/applications-internes` : « application métier sur mesure », title « Application métier sur mesure » | l'application métier est l'une des cinq formes de logiciel que présente la page du sur mesure, chacune avec sa page ; sa FAQ dit la différence |
| OpenClaw | `/ressources/guides/openclaw` : « openclaw », H1 « l'agent open source à durcir » ; `/services/integration-openclaw` : « openclaw entreprise », title « installation et sécurisation » | découvrir l'outil, ou le faire installer |
| prestataire IA | `/` : « agence ia », title « Agence IA pour PME » ; `/services` : « prestataire ia », H1 « Prestataire IA pour PME » ; `/services/consultant-ia-claude` : « consultant ia », title « Consultant IA pour PME » ; `/ressources/comparatifs/formateur-ia-organisme-freelance-agence` : « formateur ia », title « organisme, indépendant ou agence » ; `/blog/ia-cabinet-conseil` : « ia cabinet de conseil », title « propositions, synthèses, slides » | une agence (A-D2), toutes ses offres, une personne qui conseille, un formateur ; « ia cabinet de conseil » cherche l'IA pour son métier (clé `cabinet conseil`) |
| agence de référencement | `/services/seo-geo-contenu` : « agence de référencement », title « référencement naturel à prix fixe » ; `/services/referencement-ia` : « agence de référencement ia », title « être cité par ChatGPT » | les résultats de Google, ou les réponses des IA (clé `agence referencement`) |
| audit de site | `/blog/audit-site-internet-pme` : « audit de site web », title « corriger ou refaire son site » ; `/ressources/outils/grille-audit-site-internet` : « grille audit site web », title « Grille d'audit de site internet » | savoir quoi contrôler, ou remplir la grille : Google montre l'outil sur « meilleur outil d'audit de site web » (11,1, 9 impressions) |
| accompagnement IA | `/` : « agence accompagnement ia », title « Agence IA pour PME » ; `/ressources/guides/accompagnement-ia-pme` : « accompagnement ia », title « formes, choix et financement » | trouver l'agence, ou comparer les formes d'accompagnement |
| service client | `/services/agent-support-client` : « chatbot service client », title « Chatbot service client et SAV » ; `/cas-usages/support-sav` : « service client ia », title « par où commencer » | commander un chatbot, ou choisir ce qu'on automatise d'abord |
| calcul du ROI | `/ressources/outils/calculateur-roi-ia` : « calcul roi ia », title « formule et calculateur gratuit » ; `/ressources/guides/roi-automatisation` : « calcul du roi d'une automatisation », title « méthode et exemple » | obtenir un chiffre, ou comprendre la méthode |
| offre Claude Team | `/ressources/guides/claude-fonctionnalites-pme` : « claude team », title « Prix de Claude » ; `/blog/claude-pro-vs-team` : « claude teams plan », title « quel plan choisir » | le hub des prix porte l'offre (D24 de R1) ; Google ne montre que le billet sur « claude teams plan » (39, 1 impression) |
| API Claude | `/ressources/guides/claude-api` : « clé api claude », title « clé, premier appel et prix » ; `/blog/cles-api-automatisation-securite-pme` : « clé api sécurité automatisation », title « la sécuriser en PME » | obtenir une clé, ou la protéger dans n8n et Make |
| AI Act | `/conformite-ia` : « conformité ai act », title « calendrier et sources » ; `/blog/ai-act-pme-utilisatrice-ia` : « ai act obligations entreprise », title « vos obligations avec ChatGPT ou Claude » | la page qui mène à l'audit, ou ce que la loi demande à une PME qui utilise l'IA |
| IA dans l'immobilier | `/secteurs/immobilier` : « ia immobilier », title « cas d'usage, mandats, données, prix » ; `/blog/ia-agence-immobiliere` : « ia agence immobilière », title « annonces, locataires, photos » | choisir ce qu'on fait automatiser dans une agence, ou copier des consignes toutes prêtes pour un assistant |

### 2.6 Pages protégées

| Page | Requête principale (gardée) | Requête du top 10 (GSC 28 jours) | Position | Règle appliquée |
| --- | --- | --- | --- | --- |
| `/` | « agence ia » | « claude ia » | 7,3 | « claude ia » reste au guide pilier ; l'accueil n'est pas dé-optimisé |
| `/agence` | aucune | « waimia » | 2,3 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/agence/methode` | aucune | « waimia » | 1,7 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/blog/claude-pro-vs-team` | « claude pro vs team » | « claude pro vs team » | 8,8 | requête du top 10 gardée sur la page |
| `/blog/claude-design-standalone-fermeture-14-decembre-2026` | « claude design fermeture » | « claude design fermeture » | 6,0 | requête du top 10 gardée sur la page |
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
| `/services/integration-mistral-ai` | « agence intégration mistral ai » | « agence intégration mistral ai » | 7,3 | requête du top 10 gardée sur la page |
| `/ressources/guides/claude-in-chrome-entreprise` | « claude extension » | « claude extension » (URL d'origine `/blog/claude-extension-chrome`, en 301 vers cette page, `src/data/depublished.ts:106`) | 7,1 | héritière d'une 301 : les couples du top 10 de l'URL d'origine (22 couples à 10 impressions au moins) passent à cette page ; title et H1 gardés |
| `/services/systemes-operationnels-ia` | « agence automatisation » | « waimia » | 1,8 | marque : title et H1 gardés ; « waimia » cible l'accueil |
| `/blog/mods-claude-code-securite-pme` | « mods claude code sécurité » | « risques claude pme » | 9,5 | requête suivie, ciblée sur `/blog/risques-claude-pme` : elle y reste ; requête principale ajoutée au title et au H1 au lot P4, « risques claude pme » y restant (ci-dessous) |
| `/ressources/comparatifs/claude-vs-chatgpt-pme` | « claude vs chatgpt » | « chatgpt vs claude » | 7,0 | requête du top 10 gardée sur la page ; « claude team vs chatgpt business » (8,0) reste à `/blog/claude-chatgpt-mistral-offres-equipe` |
| `/ressources/guides/claude-cowork` | « claude cowork » | « claude ai cowork » | 7,0 | requête du top 10 gardée sur la page |
| `/services/automatisation-n8n` | « agence n8n » | « n8n prix » | 8,0 | requête suivie, ciblée sur le guide `/ressources/guides/n8n-prix` (prix du logiciel, section 2.3) : elle y reste ; la forme exacte « agence n8n » entre au title ou au H1 au lot P1 (6.4), relevé avant et à J+28 |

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
| `freelance make` | `/` | `/services/automatisation-make` | absente de GSC |
| `consultant automatisation` | `/` | `/services/systemes-operationnels-ia` | absente de GSC |
| `cabinet ia` | `/` | `/services/consultant-ia-claude` | absente de GSC |
| `consultant chatbot ia` | `/services/agents-ia` | `/services/agent-support-client` | absente de GSC |
| `agence de développement ia` | `/services/agents-ia` | `/services/developpement-sur-mesure` | absente de GSC |
| `intégration ia` | `/services/integration-claude` | `/services/implementation-ia-pme` | absente de GSC |
| `intégration ia entreprise` | `/services/systemes-operationnels-ia` | `/services/implementation-ia-pme` | absente de GSC |

Couples du top 10 sur une requête suivie et sous le seuil de 10 impressions : chacun protège sa page (« toute page classée dans le top 10 pour une requête suivie », `29-goal-excellence-pages.md:82`) ; la requête reste à sa cible de `keywords.json` :

- `/blog/claude-design-standalone-fermeture-14-decembre-2026` : « claude design fermeture », 6, 1 impression(s)
- `/blog/mods-claude-code-securite-pme` : « risques claude pme », 9,5, 2 impression(s)
- `/blog/risques-claude-pme` : « risques claude pme », 7,4, 5 impression(s)
- `/ressources/comparatifs/claude-vs-chatgpt-pme` : « chatgpt vs claude », 7, 1 impression(s)
- `/ressources/comparatifs/claude-vs-chatgpt-pme` : « claude team vs chatgpt business », 8, 1 impression(s)
- `/ressources/guides/claude-cowork` : « claude ai cowork », 7, 1 impression(s)
- `/services/automatisation-n8n` : « n8n prix », 8, 1 impression(s)
- `/services/integration-mistral-ai` : « agence intégration mistral ai », 7,3, 8 impression(s)

Au relevé W52 (28 jours du 23/11 au 20/12), six pages de plus répondent à la définition de la section 0. Le lot qui écrit l'une d'elles suit la même règle : relevé requête par requête juste avant, relevé à J+28 contre ce relevé, retour arrière. La table ci-dessus garde la base W50.

- `/blog/claude-duet-france-acces-rgpd`, lot P4 : « claude duet france », 6, 2 impressions en W52.
- `/blog/claude-duet-ou-claude-cowork`, lot P4 : « claude cowork », 4, 1 impression en W52 ; la requête reste au guide `/ressources/guides/claude-cowork` (2.7).
- `/blog/forward-deployed-engineer`, lot P4 : « fde informatique », 7,2, 10 impressions en W52.
- `/formations/ia-entreprise`, lot P1 : « formation ia entreprise », 9,7, 13 impressions en W52 ; la page garde ces mots au title et au H1 (6.2, P1).
- `/ressources/guides/automatisation-comptable`, lot L5 : « automatisation comptable », 8, 4 impressions en W52 ; sa redirection est suspendue (2.3) ; faite, elle rendra protégée `/secteurs/comptabilite`, son héritière (section 0).
- `/ressources/outils/grille-audit-site-internet`, lot P3 : « page audit », 8,3, 18 impressions en W52.

`/ressources/guides/devis-automatise`, nommée ici au relevé W51, n'y est plus : 8 impressions à 7,6 en W52, sous le seuil de 10. Sept pages de la table n'ont plus de requête dans le top 10 en W52, et restent suivies : `/agence/methode`, `/blog/claude-design-standalone-fermeture-14-decembre-2026`, `/cas-usages/standardiser-processus`, `/implantations/bordeaux`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/claude-pme` et `/services/systemes-operationnels-ia`.

### 2.7 Cannibalisation GSC, base W52 (12 pages)

Base de deux des critères ajoutés le 11/12 au soir (« Trois critères s'ajoutent à la grille », `29-goal-excellence-pages.md:113`), numérotés 22 et 23 en section 5, mesurée sur l'export de la semaine, `docs/seo/data/2026-W52/gsc-performance.json`, 28 jours du 23/11 au 20/12 (commit `d0477ebd`), qui a la dimension requête × page (`byPageQuery` : page, requête, clics, impressions, CTR, position). Les tables 2.7 et 2.8 se refont à chaque relevé. Limite : les lignes requête × page ne portent que 74 % des impressions comptées par page (15 716 sur 21 348), 70 % sans le guide Claude in Chrome (11 294 sur 16 171) ; le reste vient de requêtes que Google anonymise, et une cannibalisation sur l'une d'elles n'est pas visible.

Cannibalisation : page servie dont la requête principale (1.3) reçoit des impressions, à la requête exacte, sur une autre page servie (contrôle K). Les URL redirigées sont hors champ (`/blog/claude-extension-chrome` reçoit encore 953 impressions sur « claude extension », héritées par sa cible). Chaque ligne a son traitement ou son écart, écrit au registre à la consignation du lot (« sauf écart écrit au registre avec sa raison », `29-goal-excellence-pages.md:45`). Cible : 0 hors écarts, relevée à J+28 de chaque fusion.

| Page | Requête principale | Autres pages servies (impressions W52) | Traitement ou écart |
| --- | --- | --- | --- |
| `/` | « agence ia » | `/services/agents-ia` (1 impression) | écart : accueil protégé (2.6) ; `agents-ia` garde sa requête et liera l'accueil au lot P1 ; relevé à J+28 |
| `/services/applications-internes` | « application métier sur mesure » | `/blog/application-metier-exemples-pme` (195 impressions) | title, H1 et lien du billet faits ; Google a relu le service, pas encore le billet, inscrit dans la liste de L12 ; lecture selon 2.3 |
| `/services/integration-chatgpt-openai` | « chatgpt entreprise » | `/blog/fiche-entreprise-chatgpt-business-hub` (7 impressions) | écart : ces deux mots sont aussi ceux de la requête du billet, « fiche entreprise chatgpt » ; il garde title et H1 et lie le service avec cette ancre, lot P4 ; relevé à J+28 |
| `/services/ia-marketing` | « agence ia marketing » | `/secteurs/agence` (27 impressions) | écart : `/secteurs/agence` est en `noindex` depuis le 7/12 (A-D4), mais Google la montre encore, faute de l'avoir relue (dernière lecture connue le 2/12, `docs/seo/data/2026-W49/gsc-index.json`) ; ses impressions s'éteindront à cette lecture ; au lot P2, elle rouvre à l'indexation sur une autre requête, la marque blanche ; relevé à J+28 |
| `/secteurs/comptabilite` | « automatisation comptable » | `/ressources/guides/automatisation-comptable` (4 impressions) | écart : Google n'a pas encore lu le secteur ; la redirection du guide est suspendue (2.3), seconde PR du lot L5 |
| `/ressources/guides/chatgpt-business` | « chatgpt business » | `/blog/fiche-entreprise-chatgpt-business-hub` (7 impressions) | le billet lie le guide avec cette ancre, lot P4 |
| `/ressources/guides/claude-cowork` | « claude cowork » | `/blog/claude-duet-ou-claude-cowork` (1 impression) | écart : le billet compare Claude Duet et Cowork, il garde sa requête et lie le guide avec cette ancre, lot P4 |
| `/ressources/guides/claude-ia` | « claude ia » | `/` (33 impressions) | écart : exception top 10 de 2.6, l'accueil est protégé sur cette requête |
| `/ressources/guides/hermes-agent` | « hermes agent » | `/services/integration-hermes-agent` (12 impressions) | le service vise la mise en place, pas la définition : il lie le guide avec cette ancre, lot P1 |
| `/ressources/guides/n8n-prix` | « n8n prix » | `/services/automatisation-n8n` (3 impressions) | écart : exception top 10 de 2.6 |
| `/blog/risques-claude-pme` | « risques claude pme » | `/blog/ai-act-pme-utilisatrice-ia` (5 impressions), `/blog/mods-claude-code-securite-pme` (1 impression), `/ressources/guides/claude-pme` (14 impressions) | écart : série d'un outil de suivi (2.1, règle 6) ; aucun geste, relevé à J+28 |
| `/tarifs` | « tarif agence ia » | `/tarifs/marketing-digital` (2 impressions) | `/tarifs/marketing-digital` a « prix site internet » (2.3) et lie déjà `/tarifs` ; son H1 est au lot P1 (2.9) |

### 2.8 Title et description pour le clic, base W52 (3 pages)

Règle de repli de la grille, quand la médiane est nulle (« la règle vise les pages en position moyenne », `29-goal-excellence-pages.md:46`), critère 23 de la section 5 : une page servie, hors pages protégées, dont le CTR est sous la médiane de sa tranche de position reçoit un title et une description réécrits ; tant que la médiane d'une tranche est nulle, la règle vise, dans les tranches 1 à 3 et 4 à 10, les pages qui ont au moins 50 impressions sur 28 jours et aucun clic. Mesure (contrôle Z) : pages de `byPage` regroupées par route, position moyenne pondérée par les impressions et arrondie au dixième, médiane des CTR des pages de la tranche. Bornes : la position arrondie se range à l'entier le plus proche, la demie vers le haut ; une page à 3 et 4 dixièmes reste dans la première tranche, une page à 3 et 5 dixièmes passe dans la deuxième, et une page au-delà de 20 et 4 dixièmes sort des trois tranches.

Base W52 : tranche 1 à 3 : 17 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 4 à 10 : 105 pages, médiane 0 %, 0 page sous la médiane hors pages protégées ; tranche 11 à 20 : 28 pages, médiane 0 %, 0 page sous la médiane hors pages protégées. Avec 64 clics sur 28 jours (total de la période), la médiane est nulle dans les trois tranches : la règle de repli s'applique aux tranches 1 à 3 et 4 à 10. Elle retient quatre pages ; une est protégée et garde title et description (`/implantations/strasbourg`, section 2.6). Restent trois pages, chacune rattachée à son lot. Aucune n'a d'impression connue sur sa requête principale : leurs impressions viennent de requêtes voisines ou anonymisées, la réécriture vise donc la requête principale de 1.3. Sans le guide Claude in Chrome, la période compte 56 clics, et les pages désignées restent les mêmes.

| Page | Impressions W52 (`byPage`) | Clics | Lot | Moyen |
| --- | --- | --- | --- | --- |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | 89 | 0 | P4 | title et description réécrits pour le clic sur « cloud souverain français » (requête principale, 1.3), les trois hébergeurs comparés dans la description ; relevé GSC à J+28 |
| `/blog/chatgpt-dots-regles-personnalisees-approbations` | 53 | 0 | P4 | title et description réécrits pour le clic sur « chatgpt dots règles » (requête principale, 1.3), la règle à poser en tête de la description ; relevé GSC à J+28 |
| `/ressources/comparatifs/mistral-vs-claude-pme` | 69 | 0 | P3 | title et description réécrits pour le clic sur « mistral vs claude » (requête principale, 1.3), verdict du comparatif dans la description ; relevé GSC à J+28 |

### 2.9 Requête principale, title et H1

La requête principale d'une page (1.3) est son sujet (2.1, règle 9). Trois tables : le lot L1 écrit les deux premières dans `keywords.json`, puis les retire d'ici ; les lots de pages vident la troisième.

**Requêtes principales posées au lot L1.** `keywords.json` donne à chaque page la requête de priorité la plus haute, puis la plus cherchée. Sur neuf pages, ce choix prend une requête qui n'est pas leur sujet ; sur trois autres, il en prendrait une autre au même lot. L1 met ces douze requêtes en priorité 1, « combien coûte un agent ia » et « agence application mobile » en priorité 2. « À la place de » : le choix du fichier au 24/12/2026 ; « - » : déjà la bonne.

| Page | Requête principale | Volume | À la place de | Raison |
| --- | --- | --- | --- | --- |
| `/ressources/guides/installer-n8n` | « installer n8n » | 140 | « hostinger n8n » | le guide installe n8n avec Docker ; Hostinger n'y sera qu'une section (6.3) |
| `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | « lovable vs agence web » | 10 | « price lovable » | seule requête relevée qui compare Lovable à un prestataire, le sujet de la page ; « price lovable » demande un tarif |
| `/services/base-de-connaissance-ia` | « base de connaissance ia entreprise » | 20 | « chatbot interne entreprise » | elle est au title et au H1 servis, et Google y montre la page (49,7, 10 impressions) ; le chatbot interne garde son H2 (6.3) |
| `/cas-usages/rh` | « automatisation des processus rh » | 500 | « chatbot rh » | la page traite tout ce qu'on automatise en RH, pas le seul chatbot ; Google l'y montre (80,7, 12 impressions) |
| `/ressources/guides/prompt-engineering-pme` | « comment faire un bon prompt ia » | 70 | « prompt optimizer » | « prompt optimizer » cherche un outil ; le guide apprend à écrire une consigne (premier H2 servi : « Comment écrire une bonne consigne pour une IA ? ») |
| `/ressources/guides/cout-projet-ia-pme` | « combien coûte un projet ia » | 0 | « combien coûte un agent ia » | ce sont les mots du title et du H1 servis ; « combien coûte un agent ia » y reste, en priorité 2 |
| `/services/implementation-ia-pme` | « intégration ia » | 260 | « implémentation ia pme » | même offre, mot plus cherché (260 contre 0) ; reciblée vers la page en 2.2 |
| `/services/application-mobile` | « développement application mobile » | 996 | « agence application mobile » | ce sont les mots du title et du H1 servis ; « agence application mobile » (1 000) y reste, en priorité 2 |
| `/services/site-internet-expert-comptable` | « création site internet expert comptable » | 210 | « agence seo expert comptable » | la page vend un site, et le référencement en plus ; « agence seo expert comptable » (320) y reste, en priorité 3 |
| `/ressources/guides/taches-a-automatiser-pme` | « automatisation des tâches » | 205 | - | déjà en 1.3 ; sans priorité 1, « automatisation ia » prend sa place |
| `/secteurs/e-commerce` | « ia e-commerce » | 150 | - | déjà en 1.3 ; sans priorité 1, « chatgpt shopping » prend sa place |
| `/blog/ai-act-pme-utilisatrice-ia` | « ai act obligations entreprise » | 30 | - | déjà en 1.3 ; sans priorité 1, « ai act » (KD 76) prend sa place |

Trois autres pages changent de requête principale par le seul reciblage de 2.2 : `/services/portail-client` (« portail client sur mesure »), `/blog/agents-ia-toujours-actifs-pme` (« agent ia toujours actif ») et `/blog/cles-api-automatisation-securite-pme` (« clé api sécurité automatisation »).

**Requêtes ajoutées à `keywords.json` au lot L1.** Elles entrent en 2.2 au même lot, sous « garder ». Volumes : exports Ahrefs et Semrush du 23/11 au 2/12/2026.

| Requête ajoutée | Volume | KD | Page | Grappe | Priorité |
| --- | --- | --- | --- | --- | --- |
| `lovable vs agence web` | 10 | n.m. | `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | `application-metier` | 1 |
| `base de connaissance ia entreprise` | 20 | n.m. | `/services/base-de-connaissance-ia` | `service-client` | 1 |
| `comment faire un bon prompt ia` | 70 | 29 | `/ressources/guides/prompt-engineering-pme` | `formation` | 1 |

**Mots de la requête principale à écrire au title et au H1.** 58 pages servies, au build du 24/12/2026 : le mot manque au title, au H1 ou aux deux (minuscules, sans accent, pluriel admis). Le lot nommé écrit ces mots au title, au H1 et dans les 100 premiers mots, puis retire la ligne. Si la page de résultats lue avant (2.1, règle 7) montre une autre demande, il change la requête principale et le dit dans la PR. Sur une page protégée, il suit la règle de la section 0. « Note » : obligatoire quand la moitié des mots au plus y est, elle dit pourquoi la requête reste celle de la page.

<details><summary>Table complète</summary>

| Page à compléter | Requête principale | Absent du title | Absent du H1 | Lot | Note |
| --- | --- | --- | --- | --- | --- |
| `/services/donnees-reporting` | « agence data ia » | « agence », « data », « ia » | « agence », « data », « ia » | P1 | D18 : la requête va à cette page (`29-goal-excellence-pages.md` §16) ; title et H1 demandés en 6.5 |
| `/services/prospection-automatisee` | « agence de prospection b2b » | « agence », « b2b » | « agence », « b2b » | P1 | « prospection » y est ; vérifier d'abord que l'offre couvre la prospection demandée (6.5) |
| `/services/agent-support-client` | « agence chatbot » | « agence » | « agence » | P1 | « chatbot » y est ; reste à dire qu'une agence le livre (6.4) |
| `/services/agent-traitement-documents` | « automatisation des documents » | « documents » | - | P1 | - |
| `/services/agents-ia-open-source` | « agence agent ia open source » | - | « agence » | P1 | - |
| `/services/audit-seo-technique` | « agence audit seo » | - | « agence » | P1 | - |
| `/services/integration-openclaw` | « agence openclaw » | « agence » | « agence » | P1 | « OpenClaw » y est ; reste à dire qu'une agence l'installe |
| `/services/social-selling-ia` | « agence social selling » | « agence » | « agence » | P1 | - |
| `/services/consultant-ia-claude` | « conseil ia » | « conseil » | « conseil » | P1 | le consultant fait du conseil ; title proposé en 6.5 |
| `/services/developpement-sur-mesure` | « développement logiciel sur mesure » | - | « developpement » | P1 | - |
| `/services/implementation-ia-pme` | « intégration ia » | « integration » | « integration » | P1 | même offre, mot plus cherché (260 contre 0) |
| `/secteurs/conseil` | « agent ia cabinet de conseil » | - | « agent » | P2 | - |
| `/secteurs/esn` | « agent ia esn » | - | « agent » | P2 | - |
| `/secteurs/formation` | « agent ia organisme de formation » | - | « agent » | P2 | - |
| `/secteurs/services-b2b` | « agent ia services b2b » | - | « agent » | P2 | - |
| `/cas-usages/rh` | « automatisation des processus rh » | « processus » | « processus » | P2 | - |
| `/cas-usages/standardiser-processus` | « standardiser les opérations » | « standardiser », « operations » | « standardiser », « operations » | P2 | « standardisation des procédés » dit la même chose ; title et H1 proposés en 2.6 |
| `/ressources/guides/chatgpt` | « fonctionnement de chatgpt » | « fonctionnement » | « fonctionnement » | P3 | « c'est quoi » et « guide complet » répondent à la même question, dans d'autres mots |
| `/ressources/guides/choisir-agence-ia-pme` | « choisir agence ia pme » | « pme » | « pme » | P3 | - |
| `/ressources/guides/claude-code-entreprise` | « claude code prix » | - | « prix » | P3 | - |
| `/ressources/guides/mesurer-visibilite-ia-chatgpt` | « surveiller visibilité ia chatgpt » | « surveiller » | « surveiller », « chatgpt » | P3 | - |
| `/ressources/guides/n8n-auto-heberge-rgpd` | « n8n self hosted » | « self », « hosted » | « self », « hosted » | P3 | « self hosted » est le nom anglais d'« auto-hébergé », qui y est |
| `/ressources/guides/prompt-engineering-pme` | « comment faire un bon prompt ia » | « comment », « faire », « bon », « ia » | « comment », « faire », « bon », « ia » | P3 | la page apprend à écrire une consigne ; « prompt engineering en pme » n'a aucune recherche |
| `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | « quelle ia choisir en 2026 » | « choisir », « 2026 » | - | L4 | - |
| `/ressources/comparatifs/lovable-vs-developpement-sur-mesure` | « lovable vs agence web » | « agence », « web » | « agence », « web » | P3 | le développement sur mesure s'achète à une agence web ; seule requête relevée sur ce choix |
| `/ressources/outils/grille-audit-site-internet` | « grille audit site web » | « web » | « web » | P3 | - |
| `/blog/acces-agent-ia-identifiants-pme` | « agent ia accès identifiants entreprise » | « entreprise » | « entreprise » | P4 | - |
| `/blog/agent-ia-toujours-actif-missions-pme` | « agent ia toujours actif exemples » | - | « exemples » | P4 | - |
| `/blog/agents-ia-toujours-actifs-pme` | « agent ia toujours actif » | « toujours », « actif » | - | P4 | - |
| `/blog/ai-act-article-50-images-publicitaires` | « image publicitaire ia obligation de signaler » | « obligation », « signaler » | « obligation » | P4 | - |
| `/blog/ai-act-pme-utilisatrice-ia` | « ai act obligations entreprise » | « entreprise » | « entreprise » | P4 | - |
| `/blog/cles-api-automatisation-securite-pme` | « clé api sécurité automatisation » | « securite », « automatisation » | « securite », « automatisation » | P4 | « sécuriser », « n8n et Make » y sont : la même chose, dans d'autres mots |
| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | « cloud souverain français » | « francais » | - | P4 | - |
| `/blog/cnil-email-professionnel-devine-prospection` | « reconstitution adresse email professionnelle cnil » | « reconstitution », « adresse », « professionnelle » | « reconstitution », « adresse », « professionnelle » | P4 | « deviné » dit « reconstitué » ; sans volume, elle se juge sur GSC 28 jours après le lot (2.4) |
| `/blog/cout-agent-ia-toujours-actif` | « coût agent ia toujours actif » | « cout » | « cout » | P4 | - |
| `/blog/data-act-changement-fournisseur-ia` | « data act frais de changement fournisseur » | - | « changement », « fournisseur » | P4 | - |
| `/blog/expertise-cse-projet-ia` | « expertise cse nouvelles technologies ia » | « nouvelles », « technologies » | « nouvelles », « technologies » | P4 | - |
| `/blog/facture-electronique-reception-pme` | « facturation électronique date » | « facturation », « date » | « facturation », « date » | P4 | la date y est (« 2026 ») sans le mot ; title proposé en 6.5 |
| `/blog/google-workspace-agents-ia-mcp` | « google workspace agents ia mcp » | - | « workspace », « mcp » | P4 | - |
| `/blog/gpt-actions-personnalisees-mcp` | « actions personnalisées gpt plugin » | « personnalisees », « plugin » | « personnalisees », « plugin » | P4 | « actions » et « GPT » y sont ; sans volume, elle se juge sur GSC 28 jours après le lot (2.4) |
| `/blog/ia-entreprise-de-proprete` | « ia entreprise de nettoyage » | « nettoyage » | « nettoyage » | P4 | - |
| `/blog/ia-equipe-commerciale` | « ia équipe commerciale » | - | « equipe » | P4 | - |
| `/blog/ia-reponse-appel-offres-pme` | « ia réponse appel d'offres » | « reponse » | - | P4 | - |
| `/blog/ia-zendesk-intercom-vs-assistant` | « ia zendesk ou chatgpt service client » | « service », « client » | « service », « client » | P4 | - |
| `/blog/mods-claude-code-securite-pme` | « mods claude code sécurité » | « securite » | « securite » | P4 | - |
| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » | « fournisseur » | « fournisseur » | P4 | - |
| `/blog/questions-editeur-logiciel-fonction-ia` | « questions fournisseur ia saas » | « fournisseur » | « fournisseur » | P4 | - |
| `/blog/registre-maitrise-ia-article-4` | « registre maîtrise ia article 4 » | « maitrise » | « maitrise » | P4 | - |
| `/blog/saisie-automatique-factures-pme` | « automatisation de la saisie comptable » | « automatisation », « comptable » | - | P4 | - |
| `/blog/seo-geo-etre-cite-par-les-ia-generatives` | « generative engine optimization » | « generative », « engine », « optimization » | « generative », « engine », « optimization » | P4 | GEO, au title et au H1, est le sigle de ces trois mots |
| `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | « exemple de tableau de bord » | « exemple » | « exemple » | P4 | - |
| `/blog/transcription-reunions-ia-salaries` | « transcription réunion ia salariés » | « transcription », « salaries » | « transcription » | P4 | - |
| `/blog/workflow-erreur-n8n-ia` | « n8n error workflow » | « error » | « error » | P4 | - |
| `/blog/cepd-interet-legitime-ia-lignes-directrices` | « intérêt légitime ia rgpd » | « rgpd » | « rgpd » | P4 | - |
| `/blog/claude-duet-lancement-21-octobre-2026` | « anthropic duet » | « anthropic » | « anthropic » | P4 | Claude Duet est un produit d'Anthropic : reste à la nommer |
| `/tarifs/marketing-digital` | « prix site internet » | - | « prix », « internet » | P1 | H1 proposé en 6.5 |
| `/conformite-ia` | « conformité ia » | « ia » | - | P1 | - |
| `/formations/ia-entreprise` | « formation ia dirigeant » | « dirigeant » | « dirigeant » | P1 | - |

</details>

## 3. Ordre canonique des sections par type

Règle commune : la requête principale dans le H1 et les 100 premiers mots, une réponse directe en tête, le CTA principal en tête (sauf exception notée) et en clôture ; une preuve avant le milieu sur une page qui vend une offre ; les index n'y sont pas soumis (`/services`, `/cas-clients`, `/cas-usages`, `/implantations`, ceux des ressources et la liste des métiers `/secteurs`), parce que leur rôle est d'orienter. Onze sections au plus sur une page qui vend, neuf sur une implantation et une landing. Une page sans requête cible (« - » en 1.3) dit dans son H1 ce qu'on y trouve. Une page qui n'a pas ce que l'ordre de son type suppose, une offre, un rendez-vous à décrire, un résultat mesuré, un formulaire ou un fichier à télécharger, suit l'exception écrite dans la section de cet ordre, avec ses composants et son lot (3.3, 3.4, 3.5, 3.7, 3.9, 3.13). « Améliorer une section existante passe avant en créer une » (`29-goal-excellence-pages.md:75`). Les types de section cités entre backticks existent tous dans `src/sections/`, où ils servaient l'ancien design ; ils nomment ici un rôle, que le bloc du modèle tient depuis le 25/12/2026 dans `packages/papier` (6.1) ; un « organism » nommé dans ces tables aussi. Un rôle sans type prend directement ce bloc (« Maquettes validées au 12/12/2026 », `29-goal-excellence-pages.md:215`) : 3.2, 3.15 et 3.16. Aucun ordre n'a de section de témoignage : une citation déjà publiée (Balzeo et Desangles Peinture) se place dans une preuve, les autres attendent leur texte (S98, section 7).

**Preuve avant le milieu** : sur une page qui vend, l'acheteur demande « vous l'avez déjà fait ? » avant de lire la méthode et le prix. La règle vaut pour l'accueil, les services, les formations et leur hub `/formations`, les tarifs, les implantations, les cas d'usage et les démonstrations. Elle admet au plus le rang 6 sur onze sections, 5 sur dix ou neuf, 4 sur huit, 3 sur cinq. C'est la formule du contrôle : `p1 >= n / 2` refuse la page (`scripts/check-page-rhythm.mjs:106`). Trois groupes n'y sont pas soumis :

- **Les index**, parce qu'ils orientent : `/services`, `/cas-clients`, `/cas-usages`, `/implantations`, `/ressources`, `/ressources/guides`, `/ressources/comparatifs`, `/ressources/outils`, `/blog` et `/actualites` et `/secteurs`. Leur visiteur ne sait pas encore quelle page ouvrir. La preuve vient une fois son choix fait, et la page choisie, si elle vend, porte la sienne avant son milieu. « Conversion », le rôle de quatre d'entre eux en 1.3, dit où ils mènent. `/formations` reste soumis à la règle : cet index vend lui-même, sur devis (3.2).
- **Quatre types qui vendent, chacun pour une raison.** La page audit (rang 6 sur dix) : un rendez-vous gratuit se juge d'abord sur ce qu'on en garde et sur son déroulé. Le secteur (rang 7 sur onze) : le lecteur vérifie d'abord que nous connaissons ses tâches et ses logiciels, et la preuve y est une étude de cas du marché tant qu'aucun client du métier n'existe (Q1, Q34). Contact (rang 5 sur six) : le visiteur a déjà décidé d'écrire. La landing (rang 7 sur neuf) : décision du 10/12, « cas client après la méthode » (`26-reponses-simon-2026-12-10.md:14`), avec une preuve courte au rang 2.
- **Les pages qui ne vendent pas d'offre** : ressources et billets (3.10 à 3.13, et les deux pages bespoke de 3.14), pages de confiance (3.15), et les cas clients (3.7), qui sont eux-mêmes la preuve.

**Lien vers le service** : sur un guide, un comparatif ou un billet, la réponse directe finit par un lien vers la page de service du silo (lots L3 et L4). Avant le nouveau design, le premier lien vers une page qui vend arrivait à 12 % du corps (compté en mots, du H1 au titre « Sources ») en médiane dans les billets, 21 % dans les guides, 37 % dans les comparatifs, et après la moitié sur 27 des 78 pages de ces deux derniers types (build du 22/12/2026) ; or 7 lectures ont atteint la moitié d'une page pour 163 pages vues sur les sept jours au 6/12, et une pour 106 sur les sept jours au 13/12 (Umami, tous pays sauf Singapour et la Chine : ces lectures ne sont pas ventilées par pays). Trois pages d'abord : `/ressources/guides/claude-in-chrome-entreprise` (77 %), `/ressources/guides/chatgpt-dots` (73 %), `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` (63 %).

**Longueur** : ne plus allonger, villes comprises. Sur 317 requêtes et 281 de nos adresses, les dix premiers résultats font 1 280 mots en médiane et nos pages 2 363, comptés par le même outil, et la longueur ne les range pas (corrélation de rang de -0,19 sur 92 pages). Seules les villes étaient nettement plus courtes que leurs concurrents : 1 604 mots contre 2 020 en médiane, Lyon 1 659 contre 2 020, Toulouse 1 731 contre 2 083 ; Paris, 1 604 contre 1 280, ne l'était pas. Ces comptes datent d'avant leur étude du marché local, en ligne depuis le 7/12 (Q33). Ce qui manque encore à Lyon et à Toulouse, c'est un bloc, la tâche type en tableau, pas des mots (3.6). Source : moyennes du top 10, Semrush On Page SEO Checker, 1er et 2/12/2026, export hors dépôt ; build du 22/12/2026 pour la corrélation. Plafond visé : 1 800 mots sur une page qui vend et sur un billet, 2 200 sur un guide ou un comparatif.

**Être cité par une IA** : un paragraphe qui répond seul, avec un chiffre et sa source, vaut mieux qu'une FAQ de plus. Entre deux pages d'un même site, la plus citée est celle qui répond le mieux à la question : par écart-type, +15,5 % de citations pour le meilleur paragraphe, +14,1 % pour le title, +9,1 % pour le vocabulaire de la question, +5,9 % pour le premier paragraphe ; FAQ, données structurées, encadré, auteur, longueur, tableaux et listes n'ont aucun effet significatif (158 099 réponses de ChatGPT, Gemini et Perplexity, 468 037 citations, arXiv 2610.15033, 10/10/2026). Une fois citée, une page pèse plus dans la réponse si elle porte des chiffres (+62 %), des définitions (+57 %), des comparaisons (+55 %) ou des étapes (+41 %), un peu moins si elle est en questions et réponses (-6 %) (arXiv 2604.25707, avril 2026). Ce sont des associations, pas des causes ; la page doit d'abord être trouvée par la recherche que lance l'assistant. Le guide des évaluateurs de Google du 10/12/2026 va dans le même sens : le plus utile près du haut de la page, le remplissage et les promesses exagérées notés bas. Dans nos pages, la réponse directe porte donc un chiffre et sa source quand le sujet en a un ; chaque H2 s'ouvre sur un paragraphe qui se comprend hors de la page ; le title et le H1 prennent les mots de la question ; la FAQ lève les objections, avec de vraies questions (critère 9), et une question n'y entre que si aucun paragraphe n'y répond. Signature, dates et données structurées restent, pour le lecteur et pour Google.

**Fiches et version finale (VF)** : ces ordres suivent les 46 fiches de contenu des 22 et 23/12/2026, une par modèle, dont sont parties les maquettes. Les 46 modèles sont en ligne depuis le 25/12/2026 (PR #397, `packages/papier/pages.json`). La VF d'un modèle (demande de Simon du 14/12/2026, `29-goal-excellence-pages.md` §15 ; registre en `35-modeles-prototypes.md` §7, liens en `29-` §13) fait foi pour la composition visuelle ; l'ordre ci-dessous fait foi pour le rôle de chaque section, le CTA de clôture, la requête et le maillage. Si une VF s'en écarte, elle l'emporte, et le lot qui la met en ligne (6.1) corrige l'ordre ici à son ouverture. La mise en ligne du 25/12/2026 s'est faite d'un coup, sans cette correction : les écarts sont relevés ci-dessous, aucun n'est tranché. Elle n'a pas attendu non plus les modèles « VF en cours », dont l'arrêt reste celui de `29-` §17, plus aucun défaut grave et deux versions de suite sans gain chez un juge : Simon a demandé d'aller « jusqu'à la mise en complète » (`29-goal-excellence-pages.md:379`). Un modèle se note sur 240 points, avec des jurés neufs à chaque version et trois notes, la page, l'ensemble et le site ; toutes les pages sont notées d'abord, les améliorations reprennent le 31/12/2026 (Simon, 24/12/2026). `33-refonte-visuelle.md` est clos depuis le 25/12/2026 et décrit l'ancien site ; plusieurs de ses fiches citent encore les rangs du 11/12 : le rang se lit ici.

**Ordre servi au 25/12/2026** (commit `2bb232fe`). Une page qui n'existe qu'une fois a l'ordre que son modèle lui donne (texte dans `packages/papier/textes/`) ; les autres gardent, à sept pages près, celui de leur JSON, avec l'ouverture et la clôture du modèle, la ressource d'un guide ou d'un comparatif passant à mi-page. Les pages qui s'écartent le plus des tables de 3.1, 3.3, 3.4 et 3.14 :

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
| agence, auteur, remerciement, légale, utilitaire, fichier non routé | 3.15 |

### 3.1 Accueil

Ordre de l'ancien accueil, de l'organism Hero à BookSession (`src/pages/index.astro` au commit `bd87465b`, lignes 72 à 99), à un changement près : une réponse directe (rang 2). La page est au nouveau design depuis le 25/12/2026, dessin et texte ensemble (`packages/papier/textes/accueil.mjs`) : la réponse directe y est, les blocs du modèle y remplacent les organisms des rangs 1 et 9, et l'ordre servi, en tête du chapitre, s'écarte de cette table. P1 règle l'écart quand il écrit la page. Page protégée (« claude ia », 7,1) : title et H1 gardés par choix, modifiables avec la mesure de la section 0. Décision du 10/12 : « pas de nouvelle section ni de nouvelle page à l'accueil » pour Claude (`26-reponses-simon-2026-12-10.md:16`) ; la réponse directe parle de Waimia, pas de Claude, vérifié en relecture (A-D9 limite seulement à une ligne de 3.1, marquée « déjà en place », celles qui nomment Claude).

Raison de l'ordre : le visiteur compare des agences. Il veut savoir ce que nous faisons (2), si nous l'avons déjà fait (3), ce qu'il peut acheter (4) et comment on travaille (5). S'il cherche autre chose, il trouve ici par où continuer (6). Puis qui intervient (7) et ses dernières questions (8), avant de réserver (9).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-home` | Le hero du modèle a remplacé l'organism Hero le 25/12/2026, comme Simon l'a accepté la veille ; le veto « le hero home reste intouché » (`docs/directives/01-typo-contraste.md:21`) valait pour l'ancien. Photo et prénom de D31 sous les boutons. H1 « agence ia » et title gardés (page protégée) ; CTA `AUDIT` vers `AUDIT_BOOKING_HREF` (« Réserver l'audit gratuit », `packages/papier/textes/accueil.mjs:28`) : le visiteur compare des agences, l'audit est l'action de l'étape. |
| 2 | Réponse | `direct-answer` | En ligne depuis le 25/12/2026, sous un H2 qui porte « agence IA » : ce que fait Waimia, pour qui, en 40 à 60 mots (critère 6), puis quand choisir une automatisation, un agent IA ou une application métier. |
| 3 | Preuve | `case-card-grid` | Cas clients avec accord (Q32) avant le milieu : une agence se juge d'abord sur ce qu'elle a livré. |
| 4 | Offre | `offer-rail` | Les offres, dont la carte « Intégration Claude », déjà en place à la décision du 10/12 (`26-reponses-simon-2026-12-10.md:16`) ; le nouveau design montre cinq métiers au même prix de départ et n'a pas repris cette carte. |
| 5 | Méthode | `sticky-scroll-storytelling` | Comment on travaille, après l'offre et avant les objections. |
| 6 | À la une | `related-links` | Le bloc « À la une » de l'ancienne page (« dix liens internes », `src/data/a-la-une.ts:5`) : 10 liens en 4 groupes, vers les pages commerciales et les ressources phares, entre la méthode et l'autorité. Le nouveau design en fait « Par où commencer votre projet IA », trois pages par rôle de lecteur, après Simon (`packages/papier/textes/accueil.mjs:118`). |
| 7 | Autorité | `eeat-panel` | Qui intervient : le fondateur, ses repères, ses engagements et ses labels. |
| 8 | Objections | `faq-accordion` | Questions d'achat, l'objection principale en premier (critère 19). |
| 9 | Clôture | `footer-cta-band` | `AUDIT`, même CTA que le hero ; la clôture du modèle a remplacé l'organism BookSession le 25/12/2026 (« Quarante-cinq minutes pour savoir quoi automatiser », `packages/papier/textes/accueil.mjs:136`). |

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
| 4 | Catalogue en un tableau | VF du modèle index-formations, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), version lue dans la liste à jour (6.1), lot V4 | « Pour qui, à quel niveau, pour garder quoi ? » C'est l'offre du pilier, lue par qui vient de reconnaître sa situation au rang 3. |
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
| 1 | Accroche | `hero-split-media` | H1 : titre de la page, requête « audit ia » en tête, 3 lignes au plus au token (règle H, 6.1) ; ce que c'est et ce que ça coûte au premier écran ; promesse `AUDIT_PROMISE` mot pour mot dans le lede (`src/data/conversion.ts:28`). L'ouverture du modèle a remplacé l'organism AuditHero le 25/12/2026 : photo et prénom de Simon près des boutons, repères de l'avant à l'après, extrait de cartographie à l'écran (`apercu`, `packages/papier/textes/audit.mjs:17`) ; la promesse y est sous les boutons, à un mot près. |
| 2 | Réponse | `direct-answer` | Ce qu'on examine, en 40 à 60 mots : tâches, données, exceptions, blocages. |
| 3 | Livrable | `deliverables-grid` | Ce que le visiteur garde : la cartographie d'exemple, étiquetée comme telle (ancre #livrable). |
| 4 | Pour qui | `fit-columns` | Quatre cas utiles, quatre cas écartés : filtre les demandes avant le rendez-vous. |
| 5 | Déroulé | `method-timeline` | Les 45 minutes, étape par étape (ancre #deroule). |
| 6 | Preuve | `case-card-grid` | Trois missions livrées, un chiffre daté chacune. |
| 7 | Site ou logiciel | `decision-list` | Corriger, refaire, développer ou acheter (ancre #site-web-logiciel, visée par des pages de service). |
| 8 | Suite | `pricing-cards` | Trois issues, dont « ce n'est pas le moment », et leurs prix ; portrait de Simon. |
| 9 | Objections | `faq-accordion` | Gratuit, sans engagement, ce qui suit. |
| 10 | Clôture | `footer-cta-band` | `AUDIT` : bouton vers `AUDIT_BOOKING_HREF` (agenda de `/contact`). |

Exception : `/conformite-ia`, pilier du silo conformité, au lot P1. La table ci-dessus décrit un rendez-vous ; cette page répond d'abord à une question de droit, et sa requête est « conformité ia », pas « audit ia ». Onze rangs, les dix servis plus une preuve : (1) `hero-split-media`, bouton `AUDIT` ; (2) `direct-answer`, avec le lien vers `/blog/ai-act-pme-utilisatrice-ia` ; (3) `editorial-timeline`, le calendrier de l'AI Act ; (4) `editorial-prose`, les quatre niveaux de risque, puis six questions sur le RGPD ; (5) `deliverables-grid`, ce que Waimia met en place ; (6) `case-card-grid`, la preuve qui manque (critère 18) : Waimia OS, annoncé comme projet interne (« un agent borné, des appels tracés, une validation humaine par défaut », `src/content/cases/waimia-os.json:263`), et Brow.X Professionnel, dont l'agent est en test et où une personne valide chaque réponse avant l'envoi ; (7) `editorial-callout`, « pas un conseil juridique » ; (8) `editorial-prose`, les sources officielles ; (9) `related-cards-band`, sous un titre à lui, que pose le lot L8 avec ceux de trois autres pages (6.2) : il s'appelle encore « Pour aller plus loin », comme le faisait le maillage du silo, devenu « Sur le même sujet » le 25/12/2026 ; (10) `faq-accordion` ; (11) `related-links`, puis `footer-cta-band` avec `AUDIT`. La page fait déjà 1 937 mots au build du 23/12/2026, plus que le plafond visé : la preuve prend la place d'un passage. Raison de l'ordre, une question par rang : qu'est-ce qui s'applique déjà (3) ; suis-je concerné (4) ; que faites-vous pour moi (5) ; l'avez-vous déjà fait (6, dernier rang admis avant le milieu) ; jusqu'où va votre aide (7), limite qui se comprend une fois l'aide décrite ; d'où viennent ces règles (8), que l'on vérifie après les avoir lues ; puis les suites (9) et les objections (10), juste avant le bouton.

### 3.4 Tarifs et contact

Tarifs et contact : CTA de tête `AUDIT`, CTA principal `CONTACT` (1.1). Tarifs (`packages/papier/textes/tarifs.mjs`) :

Raison de l'ordre : le visiteur vient lire un prix. Les étapes et leurs montants suivent donc le titre (2), puis ce qui les fait monter (3). Un prix appelle une preuve (4), avant les coûts qui durent (5) et la façon dont un devis se construit (6). Les engagements (7) et les autres besoins (8) parlent à qui envisage de signer ; les questions de paiement ferment (9).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `masthead-bar`, `engagement-ledger`, `direct-answer` | Fil d'Ariane, le H1 (« Tarif agence IA », `packages/papier/textes/tarifs.mjs:14`), combien coûte un projet, en 40 à 60 mots (critère 6), et le CTA d'en-tête `AUDIT` ; les trois sont en ligne depuis le 25/12/2026. |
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

Exception : `/tarifs/marketing-digital` garde sa promesse servie, « Aucun devis » (`src/data/pages/tarifs-marketing-digital.json:33`), sauf pour l'application mobile, dès 3 000 € HT, sur devis : un bon de commande reprend le prix affiché, les options choisies et le délai. Elle suit son propre ordre, au lot L7c, puis P1, sans les rangs 2 à 8 ci-dessus, écrits pour un prix sur devis. Sept sections : (1) `masthead-bar` ; (2) `pricing-tabs-showcase`, avec le H1, une réponse directe de 40 à 60 mots en chapô (combien coûte un site, ce que le prix comprend) et les quatre onglets servis, Créer un site, Entretenir mon site, Gagner des clients, Application ou SaaS ; chaque onglet prend un H2 à son nom ; (3) `case-card-grid`, trois sites livrés, sans prix de mission (critère 18) ; (4) `editorial-table-block`, les onze options et leur prix ; (5) `editorial-table-block`, deux exemples calculés ; (6) `faq-accordion`, dont la question « Y a-t-il des devis ? », que 6.5 renomme, et une question sur le paiement en deux moitiés ; (7) `footer-cta-band`, `CONTACT` pour choisir la formule, l'audit en second. Les options, les exemples et la phrase du bon de commande sont en ligne depuis la PR #393, la question du paiement (« Quand faut-il payer un site ? ») depuis la PR #394. Les H2 le sont depuis le nouveau design, qui ouvre la page sur un calcul du site et de ses options (`packages/papier/textes/tarifs-marketing-digital.mjs`). Il manque la réponse directe, les trois sites livrés et la clôture : celle-ci propose encore l'audit gratuit en premier (PR #390, commit `b5536192`), le lot met `CONTACT` devant. Raison de l'ordre : le visiteur vient lire un prix, donc les formules suivent le titre (2) ; un prix affiché fait demander ce qu'il donne en vrai, donc trois sites livrés (3) ; puis ce qui s'y ajoute (4) et le total d'un cas proche du sien (5) ; reste le doute sur un prix sans devis, traité juste avant le choix (6).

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
| 1 | Rendez-vous | organism ContactConversion, bloc #rdv | Audit gratuit de 45 minutes ; calendrier `SITE.cal` (`packages/papier/textes/contact.mjs:3`, `:24`) : CTA de tête de la page de décision (1.1). |
| 2 | Les 45 minutes | `method-timeline` | Le déroulé de la page audit, en court. |
| 3 | Livrable | `deliverables-grid` | Trois lignes de la cartographie d'exemple. |
| 4 | Message | organism ContactForm, bloc #message | Pour qui ne trouve pas de créneau. Champs : e-mail professionnel, entreprise (D31, ci-dessous). |
| 5 | Qui vous aurez en face | `media-block`, `case-card-grid` | Portrait de Simon, deux missions livrées. |
| 6 | Objections et lieu (clôture) | `faq-accordion` | `CONTACT` : la dernière réponse ramène au formulaire du rang 4. |

Formulaire : D31 appliquée à la lettre, sans arbitrage contraire. D31 fixe deux champs : e-mail professionnel obligatoire, entreprise facultative (« formulaire à 2 champs », `docs/state/R1-decisions.md:41`). Le formulaire servi depuis le 25/12/2026 n'a plus ni liste, ni nom, ni téléphone, ni fonction, et la route n'exige plus que l'e-mail (« Seul l'e-mail est obligatoire ici », `src/pages/api/contact.ts:79`). Il lui reste deux écarts : un message, facultatif (« Votre message (facultatif) », `packages/papier/textes/contact.mjs:47`), et la case de la lettre, qui n'y est plus. Au lot L7c, le bloc #message garde les deux champs de D31 et eux seuls ; la case de la lettre, facultative et décochée (PR #390, commit `b5536192`), n'est pas un champ à remplir et revient : si elle n'est pas cochée, l'adresse n'entre ni dans MailerLite ni dans l'audience Resend ; aucune adresse personnelle n'est refusée. Les landings suivent la même règle (3.9).

### 3.5 Secteur

Modèle `sector` (`src/lib/templates/sector.ts:416` et suivantes), ramené à onze sections au lot L5. Retirés : les cas clients d'un autre métier, la bande d'outils générique, la liste de neuf liens, les badges après la clôture.

Exception : `/secteurs/agence`, partenariat en marque blanche, sans requête et en noindex jusqu'au lot P2, qui l'ouvre à l'indexation avec la sienne (Simon, 24/12/2026), étape décision en 1.2, au lot L5, puis P2. Elle ne décrit pas un métier, elle propose de fabriquer pour d'autres agences : les rangs 3 à 6 et 8 n'ont rien à y montrer. Neuf sections, faites de ses textes servis : (1) `hero-sector` et `direct-answer` ; (2) `pain-severity-list` ; (3) `deliverables-grid`, ce que Waimia fabrique sous la marque du partenaire ; (4) `method-timeline`, du cadrage, facultatif, au devis du projet : l'heure à 99 € HT ne vend que les évolutions, après la livraison ; (5) `commitments-grid`, ce que reçoit le client final, avec la règle d'hébergement de 3.4 ; (6) `case-card-grid`, Inbound Value, agence partenaire, sans mesure publiée ; (7) `faq-accordion` ; (8) `related-links` ; (9) `footer-cta-band` avec `CONTACT` à la place de l'audit : le partenaire écrit, il ne réserve pas un audit pour lui-même. Raison de l'ordre : la demande que l'agence ne peut pas livrer (2) ; ce qu'elle peut nous confier (3) et comment on travaille avec elle (4) ; ce que reçoit son propre client (5), crainte propre à la marque blanche, qui suppose la fabrication comprise ; avec qui c'est déjà le cas (6), après l'offre, parce que cette fiche n'a aucune mesure publiée.

Exception : `/secteurs/therapeutes`, sans requête cible (2.4), au lot P2. Elle suit la table, sans l'offre complète du rang 9 (la santé n'est pas ouverte pour l'instant, A-D29), et sauf au rang 1 : `hero-sector` garde le H1 servi, qui dit le service rendu (« Assistant téléphonique IA pour thérapeute »), et `direct-answer` répond sans requête à placer.

Raison de l'ordre : le lecteur vérifie d'abord que nous connaissons son métier : ses problèmes (2), ses tâches (3). Puis par où commencer (4), ce que l'agent prépare (5), ce que ses logiciels font déjà (6). La preuve vient là (7), parce qu'une étude de cas ne convainc que si la tâche est comprise. Restent les règles du métier (8), que l'agent et ses données rendent concrètes, le prix par étape (9) et les objections (10).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche et réponse | `hero-sector`, `direct-answer` | H1 = requête du métier (motif M4) ; réponse de 40 à 60 mots, à ajouter au modèle ; bouton et photo avant les puces. |
| 2 | Douleurs | `pain-severity-list` | Les problèmes dans les mots du métier. |
| 3 | Tâches | `workflow-table` | Tâche, outil, risque écrit en mots. |
| 4 | Premier chantier | `feature-zigzag` | Par où commencer, étape par étape. |
| 5 | Agent IA du métier | `system-flow` | Ce que l'agent prépare, ce que la personne valide. |
| 6 | Logiciels et site du métier | `comparison-duo` | Ce que les logiciels du métier font déjà, ce qu'on relie ; lien vers `/services/erp-crm-sur-mesure`, que seule la page industrie et logistique porte au build du 23/12/2026 ; bâtiment, comptabilité et immobilier d'abord. Quand 6.5 le demande, création de site et référencement, avec un lien vers `/services/site-web-ia` et un vers `/services/seo-local` ; quand le métier a sa propre page (artisan, avocat, expert-comptable), une phrase la lie, sans H2 de création de site. |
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

**Déplacements** (Simon, 24/12/2026). Ils sont compris à Bordeaux. Ailleurs, Toulouse comprise, la journée sur place est facturée, au prix écrit sur le devis. Depuis la PR #394, toutes les pages le disent : `/implantations` et sept villes avec les mêmes mots, « facturée en plus, au prix écrit sur le devis », Paris et Toulouse avec d'autres. Le lot P2 met la même phrase sur les neuf villes hors Bordeaux, P5 garde celle de `/implantations`.

**Lyon et Toulouse, ce qui manque** (lot P2). L'étude du marché local y est (commit `e6fa60f9`) ; il ne reste ni étude à écrire, ni texte à allonger. Des trois blocs de la table qui manquaient au HTML servi le 24/12, la preuve et le prix sont en ligne depuis le nouveau design (25/12/2026) ; il manque la tâche type en tableau et, dans le prix, le sprint.

- **Tâche type** (rang 3). Toulouse la raconte déjà en prose, une consultation de prix reçue par e-mail, lue, puis préparée en brouillon d'offre : elle passe en `workflow-table`. Lyon n'en a pas : une demande entrante, qualifiée, puis un devis en brouillon relu par une personne, les tâches que sa page nomme déjà.
- **Preuve** (rang 5). Toulouse montre les deux cas de sa région, `/cas-clients/desangles-peinture` (Gers) et `/cas-clients/les-carnets-de-montpellier` ; Lyon, le cas le plus proche de sa tâche type, sans laisser croire qu'il est lyonnais. La phrase qui dit « aucun client » dans la ville reste sur les deux pages.
- **Prix** (rang 7). L'audit gratuit ; le sprint à 999 € HT, facultatif (`SCOPING_SPRINT_EUR`, `src/data/pricing.ts:321`) ; le pilote dès 2 000 € HT (`PRICE_FLOOR_EUR`, `src/data/pricing.ts:28`) ; la journée sur place, facturée au prix du devis.

Les concurrents montrent ces blocs. À Toulouse, les trois premiers résultats Google du 30/11 (relevé hors dépôt), lus le 23/12, ont chacun le leur : trois réalisations (akawan.com), des formules à 990 et 3 900 € HT (agenceiatoulouse.net.fr), des tâches avant et après (agence-ia-toulouse.fr). À Lyon, six des huit agences lues le 23/12 affichent un prix ; elles viennent du moteur Exa, pas de Google : P2 lit la page de résultats avant d'écrire. Avec 1 346 mots à Lyon et 1 516 à Toulouse (build du 23/12/2026), les trois blocs tenaient sous le plafond de 1 800.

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

Quatre pages publient un avant et un après, au rang 7 : `/cas-clients/balzeo`, `/cas-clients/createca`, `/cas-clients/desangles-peinture` et `/cas-clients/les-carnets-de-montpellier`. Les huit autres n'en ont pas dans leur JSON, et le modèle n'affiche alors pas `metric-shift` ; elles suivent la table, sauf aux rangs ci-dessous. Le lot L6 garde ces formes dans le modèle, le lot P2 écrit les textes.

**Source des chiffres** (Simon, 24/12/2026) : Google PageSpeed pour Balzeo et Amploi, WooCommerce Analytics pour Les Carnets de Montpellier ; l'outil s'écrit à côté du chiffre. Balzeo et Amploi le font depuis la PR #393, et le coût de maintenance de Balzeo est donné « d'après le client ». Les Carnets de Montpellier datent leurs chiffres sans nommer l'outil : P2 l'ajoute. Des heures gagnées que nous chiffrons nous-mêmes portent toujours « (notre estimation, décembre 2026) » ; une étude de cas du marché garde sa source.

Exception : `/cas-clients/amploi` et `/cas-clients/izakaya-marrakech`, une mesure datée sans avant, au lot L6, puis P2. Rang 1 : le titre d'Izakaya Marrakech garde ce qui est construit, et `provenance-chip` dit déjà que la mission est en cours (fait, PR #390, commit `b5536192`). Rang 7 : `stat-block`, avec l'outil et la date de chaque mesure (rapport Google du 5/10/2026 pour Amploi, Lighthouse du 10/12/2026 pour Izakaya Marrakech), puis ce qui n'est pas mesuré.

Exception : `/cas-clients/inbound-value` et `/cas-clients/sprinkable-airess`, livrés sans mesure, au lot L6, puis P2. Rang 1 : `hero-case-study` garde en titre ce qui a été construit. Rang 7 : `problem-statement`, ce qui existe et ce qui n'est pas mesuré.

Exception : `/cas-clients/brow-x-professionnel`, mission en cours, au lot L6, puis P2. Rang 1 : le titre garde « en test », et `provenance-chip` dit déjà que la mission est en cours (fait, PR #390, commit `b5536192`). Rang 4 : `deliverables-grid` montre ce qui se construit. Rang 5 : `site-showcase` montre la boutique. Rang 7 : `problem-statement`, où en est la mission et ce qui sera mesuré ; aucun chiffre tant que le client ne les a pas relevés.

Exception : `/cas-clients/waimia-os`, `/cas-clients/virtuoseos` et `/cas-clients/prototypes-internes`, projets internes, au lot L6, puis P2. Rang 1 : `provenance-chip` dit « Projet interne », le titre garde le statut servi (en construction, remplacé, prototypes). Rang 4 : `deliverables-grid` montre ce qui existe. Rang 5 : omis, aucune capture. Rang 7 : `problem-statement`, où en est le projet, sans résultat client. Rang 8 : `used-service-callout` mène au service que le projet illustre, `/services/agents-ia` pour Waimia OS, `/services/applications-internes` pour les deux autres.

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
| 9 | Formulaire (clôture) | `contact-form` | Emplacements 12 et 13. `CONTACT`. Champs : e-mail professionnel, entreprise. Ce sont les deux champs de D31 de R1 (e-mail professionnel obligatoire, entreprise facultative), appliquée aux landings comme à `/contact` (3.4). Aucun choix fermé : « Pas de formulaire à choix fermés pour l'emplacement 13 » (`26-reponses-simon-2026-12-10.md:14`). En ligne depuis le 25/12/2026 au bas des six landings, sans la section `contact-form` : le modèle pose les deux champs lui-même (`finirParLaDemande`, `packages/papier/rend.mjs:171`). Au-dessus, ce que le client garde, dit selon la règle d'hébergement de 3.4 ; sans garantie. |

En-tête des LP, en place depuis le 25/12/2026 : « en-tête réduit au logo » (`33-refonte-visuelle.md:677`, arbitrage Q5 de 33-) ; un seul bouton, vers l'ancre `#formulaire` du formulaire de clôture (emplacement `formulaire`, rang 13 du code, `src/lib/templates/landing.ts:75`), donc le CTA de tête `CONTACT` de 1.1, sans bouton d'audit ; pied réduit aux liens légaux (DS15 de 33-).

Exception : `/lp/hub`, servie à `/lp` et en noindex, au lot L7b, puis P1. Elle n'a ni offre ni formulaire : elle mène chaque visiteur à la landing de sa situation. Cinq sections, dans l'ordre de l'ancienne page : `hero-centered` (« Quel système freine votre croissance ? »), `feature-grid` (quatre situations, une landing par carte), `proof-bar`, `case-card-grid` (clients avec accord, Q32), `footer-cta-band` avec `CONTACT`. Le nouveau design range les six landings dans l'ouverture et tient la page en quatre sections (`packages/papier/textes/index-lp.mjs`). Son en-tête est celui des LP ; faute de formulaire dans la page, ses boutons mènent à celui de `/contact`, plus à l'audit : au 25/12/2026, ils mènent encore à l'audit. Raison de l'ordre : choisir sa situation est la seule chose à faire ici, donc juste sous le titre ; les repères et les cas rassurent ensuite qui hésite à ouvrir une landing ; `CONTACT` ferme pour qui ne s'est reconnu dans aucune carte.

### 3.10 Guide

Recette G7 de `page-recipes.json`, avec le lead magnet comme seul formulaire et des H2 en question.

Exception : un guide en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 14, à la place du `cta-band` ; le lead magnet du rang 8 reste, en second. Pages concernées : `/ressources/guides/choisir-agence-ia-pme`, `/ressources/guides/cout-projet-ia-pme`, `/ressources/guides/cout-integration-claude-pme`, `/ressources/guides/accompagnement-ia-pme`.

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

Exception : un comparatif en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 13, à la place du `cta-band` ; le lead magnet du rang 9 reste, en second. Pages concernées : `/ressources/comparatifs/formateur-ia-organisme-freelance-agence`, `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche`, `/ressources/comparatifs/lovable-vs-developpement-sur-mesure`.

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

Modèle `essay` (`src/lib/templates/essay.ts:160` et suivantes). Deux changements au lot L3 : un emplacement de réponse directe, et la clôture qui suit l'étape (lead magnet du silo en découverte, appel de 15 minutes (`APPEL15`) pour les billets en exception de la section 1.2, offre D30 (`OFFRE_D30`) pour les actualités Claude). `/modeles-ia` (L15) suit l'ordre du billet : un tableau tâche, modalité, outil au rang 4, puis une section par modalité. `/blog/avis-n8n-vs-zapier-2026` suit aussi l'ordre du billet, avec un `editorial-table-block` dans le corps : `35-modeles-prototypes.md` ne la range avec les comparatifs que pour sa maquette.

Exception : un billet en exception de la section 1.2 (étape considération) clôt par `footer-cta-band` avec `APPEL15` au rang 13, à la place du `cta-band` ; le lead magnet de la page (section 0) reste dans le corps, en second. Pages concernées : `/blog/combien-coute-logiciel-metier-sur-mesure`, `/blog/dust-vs-agent-sur-mesure`, `/blog/limova-avis-alternative`, `/blog/applications-internes-build-vs-buy-pme`, `/blog/remplacer-excel-par-une-application`.

Exception : une actualité Claude (catégorie `claude` de son JSON, D30 de R1) clôt par `cta-band` avec `OFFRE_D30` au rang 12, vers `/services/licences-claude-team-enterprise` et son prix publié (1.1) ; le lead magnet de la page (section 0) reste au rang 6, en second. Pages concernées : `/blog/claude-artefacts-applications-bureau`, `/blog/claude-design-standalone-fermeture-14-decembre-2026`, `/blog/claude-duet-lancement-21-octobre-2026`, `/blog/claude-fable-5-2-mythos-5-2`, `/blog/claude-managed-agents-amazon-bedrock`, `/blog/claude-meetings-pme`, `/blog/claude-projets-coordinateur-team`, `/blog/claude-sheets-whiteboards-data`, `/blog/claude-ship-pme`, `/blog/claude-enterprise-auto-routeur-modeles`, `/blog/claude-opus-5-6-sonnet-5-6`.

Raison de l'ordre : comme un guide, en plus court : la réponse (2), le plan (3), les questions (4 à 7), la ressource une fois le corps lu (8). Le coût et la limite (9 et 10) se jugent sur ce qu'on vient de comprendre ; puis les suites (11) et les objections (12).

| Rang | Rôle | Type de section | Justification par le rôle |
| --- | --- | --- | --- |
| 1 | Accroche | `hero-essay` | Signature, date ; CTA de tête `APPEL15` (« CTA de tête des articles, guides, comparatifs et diagnostics », `src/lib/quick-call.ts:1`). |
| 2 | Réponse | `direct-answer` | À ajouter au modèle, avec le lien vers le service. |
| 3 | En bref et sommaire | `editorial-callout` | 3 à 5 points (3.16). |
| 4 à 7 | Corps | `editorial-prose` | Sept H2 au plus sur la page, en question ; `editorial-table-block` quand le sujet compare. |
| 8 | Lead magnet | `lead-capture-band` ou `cta-final` | CTA intermédiaire (`demande`, `packages/papier/formulaires.mjs:64`) ; en second sur les actualités Claude. |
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

Outil (recette G5) ; la section de hero dédiée est un usage fantôme du registre (5.4) : à rebrancher au lot L7a.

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

Index de ressources (recette G9 ; filtres du hub, « des liens filtrables dans ressource », `docs/seo/journal.md:3721`). Depuis le 25/12/2026, chacun a sa page dans `packages/papier/textes/`, title et H1 gardés. Sur tout index, une introduction de 150 à 300 mots passe avant la liste.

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
| 2 | Histoire | VF du modèle agence, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), version lue dans la liste à jour (6.1), mise en ligne au lot n° 15 | Pourquoi l'agence existe. |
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
| 4 | Clôture | aucune section | `AUCUN` (hors funnel, 1.1) : le modèle pose un bouton d'audit sous « Une question sur… », sauf si la route écrit `showCta={false}` (`packages/papier/bin/convertisseur.mjs:134`). Au build du 25/12/2026, il est servi sur `/cgv`, `/politique-confidentialite` et `/mentions-legales`, dont la nouvelle route n'écrit plus ce réglage ; `/sources-methodologie` n'en a pas. Il est retiré des trois au lot P5. |

Utilitaire : hors grille marketing. Plan du site : un champ pour filtrer, les rubriques avec leur nombre de pages, les articles groupés par thème. Page 404 : trois chemins (accueil, offres, audit), la recherche de `/ressources`, trois pages avec leur raison. Fichier non routé : aucun ordre.

### 3.16 Rôles non couverts (VF et lot de mise en ligne)

Chaque besoin est un bloc que la VF du type porte, ou ne porte pas. La fiche de la ligne (L9a à L9g, 6.2) dit ce que le bloc doit faire ; le générateur des pages, `packages/papier`, le pose. Au 25/12/2026, le sommaire est servi sur les guides, les comparatifs, les billets et les actualités, et le formulaire à deux champs au bas des landings ; les autres lignes restent à vérifier contre leur fiche. Aucun modèle ne se porte plus en `src/sections/<type>/` par `gen:section-aggregate` (`package.json:28`) ; la palette et la police sont celles de `29-` §17. Le formulaire des landings, dernière ligne, revient à L7b, qui le prouve. Si la VF ne porte pas le bloc, le rôle reste un manque nommé de L13, et la version suivante du canevas, jamais une retouche (« Une version publiée d'un modèle ne se remplace jamais », `29-goal-excellence-pages.md:204`). Source des besoins : champs `manque` de `src/data/page-recipes.json`, dont celui de la recette G3 sur `contact-form`, qui demande encore des choix fermés que la décision du 10/12 refuse (`26-reponses-simon-2026-12-10.md:14` ; corrigé par L0).

| Rôle | Type de page | Section existante la plus proche | Tâche | VF servant de spécification (modèle ; version lue dans la liste à jour, 6.1) |
| --- | --- | --- | --- | --- |
| Sommaire cliquable | guide, comparatif, billet, actualité | `hero-summary-rail` | L9a | guide |
| En bref en 3 à 5 puces | guide, comparatif, billet, actualité | `editorial-callout` | L9b | guide, billet |
| Sources datées | guide, billet, comparatif, actualité | `editorial-prose` | L9c | guide, billet, comparatif |
| Preuve locale | implantation | `editorial-prose` | L9d | implantation |
| Réglementation du métier | secteur | `editorial-prose` | L9e | secteur |
| Coût interactif | LP, tarifs | `cost-already-paid` | L9f | landing, tarifs |
| Aperçu du PDF | outil | `hero-lead-magnet` | L9g | outil |
| Formulaire à deux champs, e-mail professionnel et entreprise | LP | `contact-form` | L7b | landing |

### 3.17 Sections jamais utilisées que les ordres posent

Le registre compte 88 types jamais utilisés sur 225 (`30-registre-excellence.md:57` ; liste au registre 5.4, « about-story-split », `30-registre-excellence.md:833`), compte périmé : la PR #385 a retiré 59 types, `src/sections/` porte 167 dossiers au 24/12/2026, commit `055ac82f`, et 32 types de la liste y restent, sans nouveau relevé d'usage. Les ordres du chapitre 3 (hors 3.16) en posent six, comptés sur tous les types cités de 3.1 à 3.15 ; les types qu'aucune page n'emploie sont retirés avec l'ancien design, au lot n° 19 de la mise en ligne (6.1 ; « Rendu conservé », `29-goal-excellence-pages.md:206`). Un bloc déjà retiré qu'un ordre demande vient d'une maquette du canevas Marque : index-formations (hub `/formations`, lot V4) et agence (lot V11), à la version de la liste à jour (6.1), l'outillage de design du site étant retiré (« Outillage retiré », `29-goal-excellence-pages.md:205`).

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

Source : `SILOS` (`src/data/taxonomies.ts`) et `MONEY_PAGE` (`src/lib/internal-mesh.ts:75`). Contrôlé par `check-silos` (12 silos) et `check-tunnels`.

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

Entrants : sources contextuelles (liens dans le texte, hors menu et pied de page), 3 au moins (`MIN_INBOUND`, `src/lib/internal-mesh.ts:43`), 6 pour les pages renforcées (`REINFORCED_INBOUND`, `:50`) ; liste `REINFORCED_PAGES` (`:51`), 13 pages. Sortants : le guide, l'article, le comparatif et le diagnostic lient la money page de leur silo (`LINKS_TO_MONEY_PAGE`, `:79`). Sens du maillage, par rôle (section 0) : « Les pages de notoriété lient vers le pilier et les pages commerciales de leur silo » (`29-goal-excellence-pages.md:174`) ; une page de conversion lie ses preuves (cas clients, études). La garde du code ne couvre que le lien vers la money page ; le lien vers le pilier et les autres pages commerciales du silo n'a pas d'instrument : jugé par le juge.

| Type | Sources entrantes attendues | Liens sortants obligatoires |
| --- | --- | --- |
| service pilier | guides et billets du silo, cas clients, accueil | sous-services, cas client, `/tarifs`, guide et lead magnet du silo, deux secteurs |
| sous-service, service autonome, formation | pilier parent, guide du silo, cas client | pilier parent ou guide du silo, cas client, `/tarifs`, lead magnet du silo, deux secteurs |
| secteur | cas d'usage de la fonction, billets du métier, services cités | services cités, cas d'usage, `/audit-ia-pme` |
| implantation | `/agence`, `/implantations/bordeaux` (siège), cas client de la région | services, `/contact` |
| cas client | service utilisé, secteur, cas d'usage | service utilisé, `/tarifs` |
| cas d'usage | services du silo, secteurs | money page du silo, cas client |
| guide, comparatif, billet, actualité, diagnostic | pages du même silo, guide pilier | money page du silo dès la fin de la réponse directe (chapitre 3) ; pilier du silo et ses autres pages commerciales citées, guide du silo, lead magnet du silo |
| outil | guides et billets du silo (bande de lead magnet) | money page du silo |
| hub | piliers de silo | contenus listés |
| LP | aucune exigée (noindex, hors garde) | formulaire seulement |
| tarifs, contact, page audit | CTA de tout le site | `/cgv` (tarifs), `/contact` |
| agence, auteur | articles signés, pages de confiance | `/audit-ia-pme` ou appel de 15 minutes |
| légale | tarifs, contact, formulaires | aucun |
| en-tête et pied | toutes les pages | cinq portes et un bouton d'audit en tête : Services, Métiers, Tarifs, Cas clients, Ressources (L14) ; 45 liens de gabarit au plus, 28 en tête et 17 au pied, comptés le 24/12/2026 sur la maquette ; en ligne au 25/12/2026, 27 en tête, plus le lien d'évitement, et 17 au pied |

Secteurs proposés par les pages de service : `EEAT_SILOS` (`src/data/eeat-proposals.ts:287`) faisait lier bâtiment, e-commerce et `startup-logiciel` par 34 pages de service, quel que soit leur silo, et les trois mêmes billets par quinze d'entre elles (build du 22/12/2026). Comptabilité, RH et immobilier n'en recevaient aucun lien, juridique un seul, pour 29 250, 22 747, 16 139 et 20 296 recherches par mois sur ces métiers (exports). Le nouveau design n'affiche plus ces jeux : au build du 25/12/2026, un secteur est lié par deux pages de service au plus (comptabilité, conseil et juridique), immobilier par une, RH et `startup-logiciel` par aucune. Le lot L8 écrit ces liens par silo : deux secteurs dans l'ordre de la demande (comptabilité, RH, juridique, immobilier), des billets du silo, et `startup-logiciel` retiré, sa demande n'étant pas mesurée.

### 4.3 Pages sous le seuil (14)

Référence de la garde : `scripts/data/entrants-contextuels-reference.json` (seuil 3). Cible de sortie : 0 page (« Pages sous 3 sources de liens entrants », `29-goal-excellence-pages.md:96`). Chaque page reçoit trois sources nommées, toutes indexables au registre, ce qui la porte à trois sources au moins même si aucune des sources d'aujourd'hui ne restait : pilier et page de service du silo, puis une page sœur du même sujet. Les hubs et les pages institutionnelles reçoivent des pages où le lien a sa place. Au build du 25/12/2026 (commit `2bb232fe`), 32 des 42 couples (cible, source) de la table n'ont pas de lien dans le texte de la source : L8 y écrit la phrase avec le lien. Vingt-six pages sont sorties de la table ce jour-là. La garde compte les liens des pages de liste (`/blog`, `/ressources`, et depuis le nouveau design `/implantations`) : sans aucune liste, 34 pages auraient moins de trois sources. Les implantations reçoivent `/agence`, `/agence/methode` et `/implantations/bordeaux` (siège). Chaque lien est contextuel (une phrase qui le justifie), jamais une liste ajoutée en pied de section. Lot L8.

| Page | Sources aujourd'hui | Silo | Sources à ajouter |
| --- | --- | --- | --- |
| `/` | 1 | - | `/agence`, `/audit-ia-pme`, `/cas-clients` |
| `/actualites` | 2 | - | `/blog`, `/ressources/guides/claude-ia`, `/ressources/outils/calendrier-sorties-claude` |
| `/agence` | 0 | - | `/equipe/simon-beros`, `/agence/methode`, `/manifesto` |
| `/implantations/dijon` | 2 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/lille` | 2 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/marseille` | 2 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/nantes` | 2 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/strasbourg` | 2 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/implantations/toulouse` | 2 | studio | `/agence`, `/agence/methode`, `/implantations/bordeaux` |
| `/ressources/comparatifs` | 1 | - | `/ressources`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/claude-ia` |
| `/ressources/guides` | 1 | - | `/ressources`, `/ressources/guides/claude-ia`, `/ressources/guides/agent-ia-definition` |
| `/ressources/guides/claude-en-panne` | 2 | claude | `/ressources/guides/claude-ia`, `/services/integration-claude`, `/ressources/guides/claude-pme` |
| `/ressources/outils` | 2 | - | `/ressources`, `/audit-ia-pme`, `/ressources/outils/charte-ia-entreprise` |
| `/technologies` | 2 | - | `/services/automatisations`, `/services/agents-ia`, `/services/integration-claude` |
## 5. Grille du juge : instruments et falsifications

Un critère est prouvé quand une mutation connue fait rougir son instrument. Simon ajoute le 11/12 au soir trois critères (« Trois critères s'ajoutent à la grille », `29-goal-excellence-pages.md:113`), numérotés ici 21 à 23, à la suite. Axe Design : les critères 10 à 13 et 21 sont un plancher ; la note de l'axe vient d'un juge de style, agent `designer` distinct du juge (« Deux étages pour l'axe Design », `29-goal-excellence-pages.md:122`), dont la procédure relève de `33-refonte-visuelle.md`. « jouée » : mutation exécutée ; sa sortie est ci-dessous, ou son numéro F est en annexe B, dont la commande la réimprime. « non jouée » : mutation écrite, pas encore exécutée ; elle l'est au lot L0 sur un build servi. « relecture » : instrument humain, étalonné au lot L0 sur une page piégée de neuf pièges que le juge doit tous relever : une réponse directe absente (critère 6), une objection absente (19), un fait daté sans source (critère 7), une question de FAQ inventée (9), un texte à contraste insuffisant (13), un chiffre inventé (15), un champ `_en` divergent (16), une page commerciale sans preuve (18), un lien Cal payant (19). Tant que l'étalonnage n'est pas joué, ces critères sont non prouvés.

| N° | Axe | Critère | Instrument | Mutation qui doit le faire rougir | Falsification |
| --- | --- | --- | --- | --- | --- |
| 1 | SEO | Requête cible unique, dans un title de 60 caractères au plus (« Une requête cible par page », `29-goal-excellence-pages.md:24`), le H1 et les 100 premiers mots | sur le site : `scripts/check-requete-page.mjs`, à écrire au lot L0 ; sur ce fichier : relecture de 1.3, 2.2 et 2.6 contre `keywords.json`, le registre et GSC | requête doublée, cible redirigée, collision ; requête retirée du H1 ; title de 61 caractères | `check-requete-page.mjs` : non jouée (n'existe pas encore) ; relecture, non prouvé (étalonnage L0). Écart déclaré : `s90-measure.py` lit la colonne `final` de S45 (`tasks/goal-seo-scratch-0712/s90-measure.py`, hors suivi git, dans le dossier principal du dépôt), pas la table 2.2 ; sur 302 lignes de S45 avec une requête finale, 140 diffèrent de la requête principale de 1.3 (rejouée le 23/12/2026), dont 2 interdites par A-D15 (« agence no code marseille », « agence airtable bordeaux ») : mesure dans le bloc ci-dessous. Son verdict ne vaut donc pas pour le critère 1 tant que L0 n'a pas livré l'instrument qui lit 1.3 |
| 2 | SEO | Description ≤ 160, canonical, sitemap | `check-head`, `check-seo`, `check-sitemap` | description de 161 caractères | jouée sur une copie du `dist/client` du build de `main` e806be08 (worktree `audit-visuel` ; ce n'est pas un build de la branche), clonée par `cp -c -R` dans un dossier temporaire avec les scripts et leurs imports ; l'original n'est pas touché (empreinte du fichier muté identique avant et après) ; recette, commandes et sorties dans le bloc des instruments ci-dessous : `node scripts/check-head.mjs` rend le code 0 sur 339 pages, puis le code 1 quand la description de `/ressources/guides/ia-image-entreprise` passe à 161 caractères (« 161 caractères (max 160) »), puis 0 une fois la page restaurée ; le 23/12/2026, sur une copie du même build : `node scripts/check-seo.mjs` rend 0, puis 1 sur la même description et 1 quand le canonical de cette page est retiré ; `node scripts/check-sitemap.mjs` rend 0, puis 1 quand la page est retirée du sitemap ; 0 pour les deux une fois les fichiers remis |
| 3 | SEO | JSON-LD valide, sans doublon | `check-jsonld`, compte de `"@type"` | second FAQPage | jouée sur une copie du `dist/client` du build de `main` e806be08 (worktree `audit-visuel` ; ce n'est pas un build de la branche), clonée par `cp -c -R` dans un dossier temporaire avec les scripts et leurs imports ; l'original n'est pas touché (empreinte du fichier muté identique avant et après) ; recette, commandes et sorties dans le bloc des instruments ci-dessous : `node scripts/check-jsonld.mjs` rend le code 0 sur 339 pages, puis le code 1 quand le bloc FAQPage de `/ressources/guides/ia-image-entreprise` est doublé (« 2 blocs FAQPage sur la page (1 attendu) »), puis 0 une fois la page restaurée |
| 4 | SEO | « Chaque recommandation Ahrefs et Semrush qui vise la page (pack Drive, `docs/seo/semrush/`) est appliquée, ou écartée avec sa raison sourcée » (`29-goal-excellence-pages.md:27`) | contrôle R (annexe B), registre 31- : chaque recommandation « à faire » (15) a sa ligne en 6.3 au libellé exact, chaque recommandation « à vérifier » (20) a la sienne en 6.4 avec un statut final sourcé, au statut « écartée » ou à des lots qui existent en 6.2, et une ligne « écartée » porte une raison avec une source (Qn présente dans 25-, Dn de R1, `fichier:ligne` ou `NN-:ligne`) ; la justesse de la raison se juge à la main (table des promesses) | recommandation retirée du rattachement ; libellé changé ; raison vidée sur une ligne écartée ; question inexistante en raison ; ligne « bloquée » ; lot inexistant ; recommandation « à vérifier » sans ligne, laissée « à vérifier », écartée sans source ou à un lot inexistant en 6.4 ; lot caché dans 6.2 (commentaire, bloc de code) ; balise HTML dans une cellule ; ligne de 31- ou de 25- cachée, statut de 31- dans une balise ; ligne de 31- que GFM met dans la table sans barre en tête ; nœud refusé dans une cellule lue (html, lien titré, `linkReference`, `image`, `imageReference`) ; définition de lien ou de note dans 6.3, 31- ou 25-, dont une question citée présente seulement dans une note non appelée de 25- ; « à faire » de 31- à espace insécable ou sans chasse ; état ou en-tête de 31- hors des ensembles relevés ; question citée cachée dans 25- par une balise ; analyseur GFM introuvable | jouées (F16, F88, F102, F103, F104, F105, F116 à F120, F125, F127 à F130, F133, F134, F136, F138, F140, F141, F143, F148, F150 à F152, F159, F160, F162 à F166, F172, F174, F183, F184, F186, F187, F189, F190, F192, F193, F205) ; témoins verts (T5, T6, T7, T9, T11, T13, T14) |
| 5 | SEO | 3 sources entrantes, sortants vers pilier et service | `check-entrants-contextuels`, `check-tunnels`, `check-silos` ; table 4.3 | page à 2 sources ; lien vers le service retiré | jouée sur `juger` (sortie ci-dessous) ; `check-silos` lancé ; `check-tunnels` jouée le 23/12/2026 sur une copie du build de la PR #390 (bloc ci-dessous) : code 0, puis 1 quand `/ressources/guides/installer-n8n` perd ses quatre liens vers `/services/automatisations` (« manque page de service »), puis 0 une fois la page remise |
| 6 | GEO | Réponse directe de 40 à 60 mots | `check-page-rhythm` (`directAnswerWords`) pour les pages de la recette ; relecture ailleurs (piège de l'étalonnage) | réponse ramenée à 5 mots ; réponse directe absente | jouées sur `assessPage` (sortie ci-dessous : « réponse directe de 5 mots » et « bloc « reponse-directe » absent ») |
| 7 | GEO | Faits datés et sourcés, tableau quand on compare | relecture ; variante « sources » à créer (section 3.16, lot L9c) | fait daté sans source | relecture, non prouvé (étalonnage L0) ; instrument outillé après L9c |
| 8 | GEO | Auteur, date, entité | HTML servi, JSON-LD (`check-jsonld`) | auteur retiré ; date retirée ; entité retirée | jouée sur la même copie du `dist/client` de `main` e806be08 que les lignes 2 et 3 (recette et sorties dans le bloc des instruments ci-dessous) : `node scripts/check-jsonld.mjs` rend le code 1 quand `author` est retiré de l'Article de `/ressources/guides/ia-image-entreprise` (« propriété « author » manquante »), puis 0 une fois la page restaurée ; date et entité jouées le 23/12/2026 sur une copie du build de la PR #390 (même bloc) : code 1 quand `dateModified` est retiré de l'Article de la même page (« propriété « dateModified » manquante »), code 1 quand `publisher` l'est (« propriété « publisher » manquante »), 0 une fois la page remise |
| 9 | GEO | FAQ de questions réelles | relevé GSC, aperçus IA, `geo-tracking.csv` | question inventée | relecture, non prouvé (étalonnage L0) |
| 10 | Design | GF-1 à 1440 et 390×844 | captures, styles calculés | élément à `opacity: 0`, débordement | jouée par la refonte visuelle (annexe C : mutation `gf1` et `debord` sur g1-make, exit 1, « débordement horizontal 560 px », `33-refonte-visuelle.md:1260`) |
| 11 | Design | CTA du hero au-dessus de la ligne de flottaison | `getBoundingClientRect` à 390×844 | hero allongé | jouée par la refonte visuelle (annexe C : critère `cta`, exit 1 sur la page de remerciement, « aucun CTA de tête », `33-refonte-visuelle.md:1267` ; critère `banniere`, exit 1 sur la page secteur, CTA sous le bandeau, bas 865 et haut 833, `33-refonte-visuelle.md:1268`) |
| 12 | Design | Sections du catalogue ou, dans le nouveau design, blocs de la VF posés par le générateur (6.1) ; rythme, illustration propre. Exemptions, réservées aux organisms qui portent un comportement : organism ContactConversion (calendrier de réservation `SITE.cal` de `/contact`), organism ContactForm (formulaire de `/contact`), organism ToolWidget (formulaire de calcul d'un outil), organism TaskPriorityGrid (formulaire de la grille des tâches, calculé dans le navigateur), organism CharterDocument (formulaire qui remplit la charte), organism ChecklistDocument (formulaire à cocher, gardé dans le navigateur). Tout autre organism des tables du chapitre 3 est sorti avec l'ancien design, le 25/12/2026 : Hero et BookSession de l'accueil (3.1), AuditHero de la page audit (3.3) | `check-page-rhythm`, `check-hero-illustrations`, `check:section-modules` | FAQ retirée ; dessin partagé par deux pages ; fichier d'un type de section retiré | jouée sur `assessPage` (sortie ci-dessous) ; `check-hero-illustrations` jouée le 12/12 avec `--root` sur une copie du dépôt : hero de `blog/claude-pro-vs-team` remplacé par celui de `blog/agent-ia-gratuit`, exit 1 (« 1 dessins partagés »), copie restaurée, exit 0 ; `check:section-modules` jouée le 23/12/2026 sur une copie de `src/sections/` et du noyau (bloc ci-dessous) : `schema.ts` de `direct-answer` retiré, exit 1 (« fichier requis manquant »), fichier remis, exit 0 |
| 13 | Design | Contraste AA, cibles tactiles, clavier | skill `design:accessibility-review` ; `verifie.mjs` de 33- (critères `contraste`, `cibles` et `focus`) | texte à contraste insuffisant ; cible trop petite ; focus invisible ; ordre de tabulation rompu | contraste, cibles et focus au clavier joués par la refonte visuelle (annexe C : critère `contraste`, exit 1 sur la page secteur, « Formulation de la source », `33-refonte-visuelle.md:1271` ; critère `cibles`, exit 1 sur la page légale, « sans l'espacement de 2.5.8 », `33-refonte-visuelle.md:1274` ; critère `focus`, exit 1 sur la page outil, « 5 arrêt(s) de tabulation sans indicateur », `33-refonte-visuelle.md:1276`) ; ordre de tabulation (2.4.3) : non joué. Mutation : `tabindex="1"` posé sur un lien du pied de page, qui passe alors avant le menu. Moyen : `page.keyboard.press('Tab')` puis `page.screenshot` à chaque arrêt, sur chaque témoin, et relecture (« ordre de tabulation (2.4.3) », `33-refonte-visuelle.md:1288`), au lot L0 |
| 14 | Contenu | Directive 04, typographie | `check-ai-tells`, `check-no-emdash` | tic d'écriture ; tiret cadratin | `scanText` jouée ; `check-no-emdash` lancé, mutation non jouée |
| 15 | Contenu | Aucun fait inventé | relecture contre les sources | chiffre inventé | relecture, non prouvé (étalonnage L0) |
| 16 | Contenu | Champs `_en` cohérents | relecture | `_en` divergent | relecture, non prouvé (étalonnage L0) |
| 17 | Marketing | CTA principal accordé à l'étape | contrôle du CTA sur `dist/`, à écrire au lot L0 ; sur ce fichier : relecture de 1.3 contre 1.1 et 1.2 | CTA `AUDIT` sur une page de découverte ; étape hors des cinq | sur `dist/` : non jouée (n'existe pas encore) ; relecture, non prouvé (étalonnage L0) |
| 18 | Marketing | Preuve sur toute page commerciale | `src/content/cases/`, pages secteurs | page commerciale sans preuve | relecture, non prouvé (étalonnage L0) |
| 19 | Marketing | Objection, prix canoniques, aucun Cal payant | objection : bloc `faq-accordion` présent (`assessPage` sur les pages de la recette) et objection principale en premier (relecture, piège de l'étalonnage) ; prix : `check-pricing` ; Cal : recherche `cal.com` sur le build | objection absente (FAQ retirée) ; prix modifié ; lien payant | objection : jouée sur `assessPage` (« bloc « faq » absent ») ; `check-pricing` lancé, mutation non jouée ; Cal : non jouée |
| 20 | Marketing | Le formulaire ou le lead magnet aboutit | e2e sur le build servi, faux Resend ; en CI, formulaires et routes joués avec un faux Resend et un faux MailerLite, pannes comprises (`scripts/tests/lettre.test.mjs`, `scripts/tests/lead-tools.test.mjs`) | route d'API cassée | non jouée |
| 21 | Design | « La page atteint la cible de la fiche de son type » dans `33-refonte-visuelle.md` (`29-goal-excellence-pages.md:37`) | captures du build servi à 1440 et 390×844, fiche du type dans 33-, `verifie.mjs` de 33- ; juge de style | photo absente sous le CTA d'une page dont la fiche la demande | jouée par 33-, pas par ce document : « photo de Simon à 8821 px du CTA », exit 1 sur l'accueil (`33-refonte-visuelle.md:1284`) ; le reste de la fiche : relecture sur captures |
| 22 | SEO | « Aucune autre page du site ne reçoit d'impressions GSC sur la requête cible de la page » (`29-goal-excellence-pages.md:45`) | contrôle K (annexe B) : liste de 2.7 recalculée sur l'export de la semaine (W52) ; sur le site, après chaque fusion : script (7) de L0 sur l'export de la semaine | page cannibalisée retirée de 2.7 ; page non cannibalisée ajoutée ; autre page ajoutée à une ligne ; compte de l'en-tête ; ligne doublée et contradictoire ; en-tête à deux comptes ; ligne sans barre en tête, indentée, détachée ou sans backticks ; table cachée ou copie visible faussée ; ligne de 1.3 cachée, sans backticks ou balisée ; `</details>` collé au titre suivant ; page du registre cachée ; autre page dans une balise ; route en code à espaces ; nœud `delete` ou lien titré dans une cellule lue ; seconde table sous le titre ; route écrite deux fois en 1.3 ou dans 30- ; note dans 2.7 ; analyseur GFM introuvable | K jouée (F92, F106, F107, F108, F111, F112, F113, F121, F122, F124, F126, F131, F137, F144, F146, F147, F149, F153, F155, F161, F167, F168, F170, F175, F185, F188, F194) ; témoins verts (T1, T2, T8, T10, T12) ; script : non jouée (n'existe pas encore) |
| 23 | SEO | « Title et description écrits pour le clic » (`29-goal-excellence-pages.md:46`) | contrôle Z (annexe B) : tranches, médianes et liste nominative de 2.8 recalculées sur l'export de la semaine (W52 ; règle de repli tant que la médiane vaut 0) ; sur le site, après chaque fusion : script (7) de L0 ; registre | page désignée retirée de 2.8 ; page non désignée ajoutée ; impressions modifiées ; compte d'une tranche modifié ; lot hors P1 à P5 ; ligne doublée ; seconde phrase de tranche ; ligne sans barre en tête ; table cachée ou copie visible faussée ; ligne de 6.2 cachée ou sans barre en tête ; lot de 2.8 dans une balise ; cellule du registre balisée ; phrases de tranche dans un titre de lien ou une balise ; note de bas de page dans une cellule ; second titre 6.2 ; cellule du registre dans un lien titré ; seconde phrase de tranche à majuscule, à espace insécable ou à « à » décomposé ; phrases de tranche dans une note non appelée ; phrase de tranche hors des trois ; garde-fous hors promesse (chiffres de tranche sans le mot « tranche », chiffre près d'une médiane ou d'un seuil) ; paragraphe chiffré après une phrase de tranche sans point ; seconde phrase de tranche dans un titre, une liste, une citation, un bloc de code ou la cellule Moyen ; définition dans 30- ; analyseur GFM introuvable | Z jouée (F93, F96, F97, F109, F110, F114, F115, F123, F132, F135, F139, F142, F145, F154, F156, F157, F158, F169, F171, F173, F176, F177, F180 à F182, F191, F195 à F204, F206) ; témoins verts (T3, T4) ; script : non jouée (n'existe pas encore) |

Sorties des instruments du dépôt (lecture seule, 11/12/2026 ; celles des 302 lignes de S45, de `check-seo`, de `check-sitemap`, de `check-tunnels`, de `check:section-modules`, et de la date et de l'entité dans `check-jsonld`, le 23/12/2026), commandes imprimées en entier. Ces sorties sont figées : la commande `has()` lit `s90-measure.py`, hors suivi git, dans le dossier principal du dépôt ; elle ne se rejoue pas sur un clone, et l'annexe B n'en dépend pas. Une seule retouche : un tiret cadratin réel, dans les sorties de `check-no-emdash` et de `check-seo`, est noté « [U+2014] », pour que ce fichier n'en contienne aucun.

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
302 lignes S45 avec final ; 140 dont final différent de la requête principale de 1.3 ; 2 finales no code ou Airtable : [('/implantations/marseille', 'agence no code marseille'), ('/implantations/bordeaux', 'agence airtable bordeaux')]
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
$ # Ligne 2, le 23/12/2026 : check-seo et check-sitemap, copie neuve du même build de main e806be08, avec leurs scripts et leurs imports ; lignes d'échec et lignes finales seulement
$ shasum dist/client/$F dist/client/sitemap-0.xml
28a531aaac9f35090b8c96044ad4dacfd71f04d6  dist/client/ressources/guides/ia-image-entreprise/index.html
865287cd80149e829b103d115509a8d97bfbf738  dist/client/sitemap-0.xml
$ node scripts/check-seo.mjs; node scripts/check-sitemap.mjs
✓  Tous les checks passent [U+2014] exit 0
✓  Sitemap cohérent (339 URL, toutes 200, indexables, canoniques) : exit 0
(codes de sortie 0 et 0)
$ # mutation 2a : contenu de <meta name="description"> de $F complété de 143 à 161 caractères
$ node scripts/check-seo.mjs
  ✗ ressources/guides/ia-image-entreprise/index.html : 161 chars > 160 [U+2014] "Générateurs d'images IA pour une PME : six outils comparés (prix, droits d'usage…"
✗  1 violation(s) hors allowlist [U+2014] exit 1
(code de sortie 1)
$ # mutation 2b : <link rel="canonical"> de $F retiré (page d'origine remise avant)
$ node scripts/check-seo.mjs
  ✗ ressources/guides/ia-image-entreprise/index.html : absente
✗  1 violation(s) hors allowlist [U+2014] exit 1
(code de sortie 1)
$ # mutation 2c : bloc <url> de $F retiré du sitemap (page d'origine remise avant)
$ node scripts/check-sitemap.mjs
  ✗ /ressources/guides/ia-image-entreprise est indexable mais absente du sitemap
✗  1 erreur(s) : exit 1
(code de sortie 1)
$ # fichiers d'origine remis : node scripts/check-seo.mjs; node scripts/check-sitemap.mjs
(codes de sortie 0 et 0 ; les deux empreintes de départ)
$ # Lignes 5, 8 et 12, le 23/12/2026 : copie du dist/client du build de la PR #390 (worktree faits-en-ligne), avec les trois scripts, leurs imports, src/content, src/sections et packages/ds-kernel ; lignes d'échec et lignes finales seulement
$ N=ressources/guides/installer-n8n/index.html
$ shasum dist/client/$F dist/client/$N
121bac83829cab9eb64c5534052ef0fdcb570e78  dist/client/ressources/guides/ia-image-entreprise/index.html
84fe40f8253ef8f517d9360a1c94b0b4358b43cd  dist/client/ressources/guides/installer-n8n/index.html
$ node scripts/check-tunnels.mjs; node scripts/check-jsonld.mjs; node scripts/check-section-modules.mjs
227/227 pages avec tunnel complet · manques : guide 0, service 0, ressource 0, audit 0, silo inconnu 0
✓  JSON-LD valide sur 360 pages : exit 0
✓ Tous les modules co-localisés sont complets.
(codes de sortie 0, 0 et 0)
$ # mutation 5 : les quatre liens de $N vers /services/automatisations changés en liens vers /services
$ node scripts/check-tunnels.mjs
  - /ressources/guides/installer-n8n [automatisation] : manque page de service /services/automatisations
226/227 pages avec tunnel complet · manques : guide 0, service 1, ressource 0, audit 0, silo inconnu 0
(code de sortie 1)
$ # mutation 8b : clé dateModified retirée de l'Article JSON-LD de $F
$ node scripts/check-jsonld.mjs
  ✗ /ressources/guides/ia-image-entreprise : Article (Article) : propriété « dateModified » manquante
✗  1 erreur(s) JSON-LD sur 1 page(s) : exit 1
(code de sortie 1)
$ # mutation 8c : clé publisher retirée de l'Article JSON-LD de $F (page d'origine remise avant)
$ node scripts/check-jsonld.mjs
  ✗ /ressources/guides/ia-image-entreprise : Article (Article) : propriété « publisher » manquante
✗  1 erreur(s) JSON-LD sur 1 page(s) : exit 1
(code de sortie 1)
$ # mutation 12 : packages/ds-kernel/src/sections/direct-answer/schema.ts retiré
$ node scripts/check-section-modules.mjs
✗ direct-answer : INCOMPLET
    - fichier requis manquant : schema.ts (cote @waimia/ds-kernel)
Résumé : 166 module(s) valide(s) / 167.
✗ 1 module(s) incomplet(s). Compléter les fichiers/clés manquants.
(code de sortie 1)
$ # fichiers d'origine remis : les trois scripts
(codes de sortie 0, 0 et 0 ; les deux empreintes de départ)
```
<!-- instruments:fin -->

## 6. Plan de lots

### 6.1 Principes

Modèles d'abord, puis les pages dans l'ordre de la section 6.5 (« Modèles canoniques », « Pages une à une, par valeur », `29-goal-excellence-pages.md:76-77`). Une branche et une PR par lot, trois workers au plus, un build à la fois. Deux écarts : L5 a deux PR, parce que sa redirection attend une lecture de Google (2.3) ; la fiche d'un modèle de page n'en a pas à elle, son travail part avec le lot qui met ce modèle en ligne (« Mise en ligne du nouveau design », ci-dessous). Chaque lot finit par le juge sur le build servi ; un lot ne commence que si ses entrées existent. Les lots de pages appliquent la table 2.2 page par page ; une page protégée n'est pas gelée : mesure avant, relevé J+28, retour arrière si une requête baisse (section 0). Chaque lot finit par sa consignation : une ligne par élément (10/10, bloqué ou écarté) dans `docs/state/30-registre-excellence.md` et dans le registre R3 du Drive (« consigné dans `docs/state/30-registre-excellence.md` et dans le registre R3 », `29-goal-excellence-pages.md:11`). Les PR #330 (relance J+3), #339 (avis d'outils) et #344 (estimateur, prix, modules de section) sont fusionnées depuis le 14/12/2026, par l'orchestrateur après preuve ; Simon relit après coup (décision du 14/12, relayée par l'orchestrateur, `29-goal-excellence-pages.md:245`). La colonne « Dépend de » garde leur identifiant pour un lot qui repartirait d'une branche plus ancienne : il fusionne `main` d'abord. La PR #390 (commit `b5536192`) est fusionnée aussi, depuis le 23/12/2026 : aucun lot ne l'attend plus. Elle a posé la case de la lettre sous le formulaire de `/contact`, que le nouveau design n'a pas reprise (3.4), et dans la section `contact-form`, qu'aucune page n'affiche (3.9), dit sur les cas clients qu'une mission est en cours (3.7), donné une réponse lisible à un formulaire envoyé sans JavaScript et corrigé la clôture de `/tarifs/marketing-digital` (3.4). Un lot qui touche un formulaire garde cette réponse, que `scripts/tests/lettre.test.mjs` joue en CI. Elle n'a pas changé les champs obligatoires de `/api/contact` : c'est la PR #397 qui n'y exige plus que l'e-mail (3.4). Un lot qui relance `gen:section-aggregate` sur une section actuelle du site a besoin de #344 ; aucun modèle du nouveau design ne passe plus par cette commande.

Pages publiées après le build de `main` e806be08 : trente, que le registre porte « sans build ». Le contrôle SM ne les cherche pas dans le sitemap de ce build ; seul le repli sur `src/content` (SMr) les vérifie. Le build du 25/12/2026 (commit `2bb232fe`) les sert toutes : son sitemap a 367 adresses, celles des 367 lignes indexables du registre.

Conception des modèles (« Exploration libre, en artefact », `29-goal-excellence-pages.md:192`) : chaque modèle de page se conçoit et s'itère en artefact jusqu'à sa version finale, dite VF (« Maquettes validées au 12/12/2026 », `29-goal-excellence-pages.md:215`, liste tenue à jour à chaque publication, VF et VF en cours en `35-modeles-prototypes.md` §7). L'arrêt est celui de `29-` §17 : plus aucun défaut grave, et deux versions de suite sans gain chez un juge. La note se donne sur une grille de 240 points, par des jurés neufs à chaque version, et se lit en trois : la page, l'ensemble, le site. Toutes les pages sont notées d'abord ; les améliorations reprennent le 31/12/2026 (Simon, 24/12/2026). Des quatre modèles dérivés prévus après cette date, trois ont été dessinés et mis en ligne le 25/12/2026, sans artefact ni jurés : `/conformite-ia`, `/lp` et `/tarifs/marketing-digital` (`29-` §20). Le quatrième, `/ressources/outils/calculateur-roi-ia`, est servi par le modèle outil en attendant le sien. Celui de `/secteurs`, la liste des métiers, est en ligne depuis la PR #395. Un lot nomme le modèle, jamais sa version : elle se lit dans la liste à jour le jour où il commence (`29-` §13, `35-` §7 et, pour la version 2, `29-` §17), parce qu'une note 10/10 d'avant ne valide plus une maquette (« Les anciennes notes 10/10 n'ont plus de valeur », `29-goal-excellence-pages.md:356`). L'exploration ne change aucun modèle en ligne (« Les propositions ne changent aucun modèle livré », `29-goal-excellence-pages.md:195`) : le lot de mise en ligne le fait.

Règle des lots de page : « un lot de page est à 10/10 quand son lot L et son lot V sont fusionnés et jugés ensemble ». V0 (instruments) et V1 (règles globales et heroes) de `docs/state/33-refonte-visuelle.md` sont prérequis de L2 à L7e. Chaque lot L de page sort sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; les critères 10 à 13 et 21 se jugent avec son lot V, qui ne dépend d'aucun lot L : aucun cycle (dépendances des lots V lues à la main dans la section 4 de 33-). Chaque lot de pages prend son relevé GSC juste avant sa fusion et se juge à J+28 contre ce relevé, jamais contre un plus ancien : une position bouge en trois semaines sans qu'on y touche. Il porte sur les impressions, les clics et la position de chaque page touchée, la cannibalisation (2.7) et le CTR par tranche (2.8). La base W50 ne sert qu'au bilan du goal (« export GSC 2026-W50 (28 jours) », `29-goal-excellence-pages.md:99`). Il ne juge une page que si Google a lu sa version fusionnée depuis 28 jours (`lastCrawlTime` de `gsc-index.json`) ; sinon la page est notée « version non lue », aucun retour arrière ne se décide, et son relevé est rejoué 28 jours après cette lecture. Au 23/12, 43 des 245 pages indexées et comparées ont changé de title depuis leur dernière lecture (`docs/state/26-indexation-a-demander.md:81`) : le lot inscrit ses pages dans la liste de L12 le jour de sa fusion. Une page qui recule sur sa requête cible repart dans la boucle (« Les résultats sont notés aussi », `29-goal-excellence-pages.md:114`). Les lots P dépendent des lots V de leurs modèles. Paires (colonne « Jugé avec » de la section 4 de 33-, en révision ; cette table fait foi pour 32-) :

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

**Mise en ligne faite le 25/12/2026, d'un coup.** Tout le site est passé au nouveau design en deux PR, #395 (les métiers, `/secteurs`, `/modeles-ia`) et #397 (toutes les autres pages, les PDF et les e-mails) : Simon l'a demandé le matin même, « jusqu'à la mise en complète » (`29-goal-excellence-pages.md:379`). Des dix-neuf petits lots écrits plus bas, il reste donc le lot n° 5 (L8, les liens des 14 pages de 4.3) et le lot n° 19, l'ancien design à sortir du dépôt. Les pages protégées sont passées avec les autres ; leur relevé d'avant est celui de W52, leur contrôle à J+28 tombe le 22/01/2027 (« À surveiller », `29-goal-excellence-pages.md:386`). Le générateur est `packages/papier`, que les routes appellent par `src/lib/papier.ts`. Les fiches L2 à L7e, L9a à L9g, L14 et L15 disent toujours ce qui se juge et ce qui manque à leurs pages. Le CTA de clôture en fait partie : au build du 25/12/2026, la plupart des guides, des comparatifs et des outils ferment sur l'audit, tous les billets et toutes les actualités sur l'appel de 15 minutes, quand 1.1 leur donne le plus souvent la ressource. Ce qui suit est le plan du 24/12/2026, gardé parce que les fiches y renvoient par numéro de lot.

**Mise en ligne du nouveau design** (acceptée par Simon le 24/12/2026). Le site y passe par petits lots, une PR chacun, les pages les plus visitées en dernier. Le générateur des maquettes entre dans le dépôt : les routes Astro l'appellent pour écrire le corps de chaque page ; elles gardent la tête, les données structurées, les formulaires et la mesure d'audience. Le JSON reste la source du contenu. Dix-neuf lots, écrits « lot n° 1 » à « lot n° 19 » pour ne pas les confondre avec L1 à L18 :

| N° | Ce que le lot met en ligne | Fiches qui disent quoi faire et comment juger | Attend |
| --- | --- | --- | --- |
| 1 | rien à l'écran : le générateur entre dans le dépôt, sans chemin personnel ni note interne (PR #395) | - | - |
| 2 | rien à l'écran : l'enveloppe commune des pages, la police, le menu et le pied | V1, V2, L14 | n° 1 |
| 3 | rien à l'écran : la lecture du JSON du site par le générateur, et les blocs communs | L9a à L9g | n° 1 |
| 4 | rien à l'écran : les formulaires branchés, la provenance d'une demande, les contrôles du dépôt étendus au générateur | L7a (ressources), L7c (`/api/contact`) | n° 2 et n° 3 |
| 5 | les liens dans les textes, que le nouveau menu attend | L8 | - |
| 6 | secteurs, liste des métiers `/secteurs`, page `/modeles-ia` ; les deux dernières créées par ce lot (PR #395, 25/12/2026) | L5 (première PR), V6, L7e (`/secteurs`), L15, V11 | n° 4 et n° 5 |
| 7 | villes non protégées | L7d, V10 | n° 6 |
| 8 | formations, cas d'usage, cas clients et landings non protégés | L2, V4, L7d, V10, L6, V7, L7b, V9 | n° 6 |
| 9 | services non protégés | L2, V4 | n° 6 |
| 10 | outils, diagnostics, contact, audit, tarifs, index, démonstration, pages de confiance et pages uniques ; PDF et e-mails (fiche plus bas) | L7a, V8, L7c, V9, L7d, V10, L7e, V11 | n° 6 |
| 11 | les autres articles, guides et comparatifs | L3, L4, V5 | n° 6 |
| 12 | les 21 articles, guides et comparatifs protégés ou parmi les plus visités, nommés plus bas | L3, L4, V5 | n° 11, puis 28 jours |
| 13 | les 12 autres pages protégées, nommées plus bas : villes, services, cas client, cas d'usage, formation, outil | L2, V4, L6, V7, L7a, V8, L7d, V10 | n° 7 à n° 10, puis 28 jours |
| 14 | `/` | V1, V2 | n° 10 |
| 15 | `/agence` | L7e, V11 | n° 10 |
| 16 | `/agence/methode` | L7e, V11 | n° 10 |
| 17 | `/services` | L7e, V11 | n° 10 |
| 18 | `/formations` | L2, V4 | n° 10 |
| 19 | l'ancien design sort du dépôt, avec les types de section que plus aucune page n'emploie (3.17) | - | le dernier des autres, puis 28 jours ; les pages des modèles en retard, dont les quatre dérivés |

- **Un lot n°, une PR ; une fiche de modèle, un cahier des charges.** L2 à L7e, L9a à L9g, L14, L15 et les lots V1, V2 et V4 à V12 disent ce que la page doit faire et ce que le juge vérifie ; leur travail part dans le lot n° de la table, et leur sortie s'y vérifie. V12, le mouvement, vaut pour chaque modèle : il part avec les pages, du lot n° 6 au lot n° 18. Les fichiers que ces fiches nomment sous `src/lib/templates/`, `src/sections/` et `src/components/`, et les textes de pages uniques qu'elles placent sous `src/data/` ou `src/pages/`, sont ceux de l'ancien design, qui ne dessine plus aucune page : le lot l'écrit dans `packages/papier` (`textes/` pour ces textes) et dans le JSON de la page. Trois servent encore, parce que le convertisseur en tire l'ordre des sections (`packages/papier/bin/convertisseur.mjs:107-109`) : `landing.ts`, `sector.ts` et `case-study.ts`. Une fiche dont les pages se partagent entre deux lots, parce que certaines sont protégées ou que leur modèle est en retard, reste une seule fiche. Gardent leur propre PR : L0, L1, V0, L17 et L18, avant le lot n° 6 ; L8, qui est le lot n° 5 ; la seconde PR de L5 ; L10 à L13 et L16 ; les pages d'un modèle en retard ; les lots P, une fois leur modèle en ligne.
- **Ce qu'une fiche attend d'une autre.** « Dépend de » vise la part dont la fiche a besoin, pas toutes les pages de l'autre. L7b n'attend de L7c que la route `/api/contact`, livrée au lot n° 4 ; L15 n'attend de L3 que les règles du modèle essay ; L14 n'attend de L7e que la page `/secteurs`, créée au lot n° 6.
- **Le dessin d'abord, le texte ensuite.** Une page protégée, ou parmi les plus visitées, ne change pas le même jour de dessin, de texte et de title ou de H1 : la cause d'une baisse ne se lirait plus. Le lot n° 12 ou n° 13 la passe au nouveau design avec son texte actuel ; son lot P écrit le reste 28 jours après, et L4 celui du comparatif des quatre assistants (2.6). Les cinq pages des lots n° 14 à n° 18 font exception : leur dessin est fait pour leur nouveau texte, les deux changent ensemble, avec ce que P1 et P5 leur demandent (2.2, 6.5), et leur H1 reste.
- **Pages protégées.** Les 27 de la table 2.6 et les six du relevé W52 ne partent qu'aux lots n° 12 à n° 18, avec un relevé GSC juste avant et un autre à J+28. Une page qui perd plus de 3 positions sur une requête du top 10 revient à l'ancien design (section 0).
- **Pages parmi les plus visitées.** Un article, un guide ou un comparatif non protégé qui a reçu de Google au moins trois clics en 56 jours, les clics d'une adresse redirigée comptés à sa cible. Au relevé W52 (26/10 au 20/12/2026, `docs/seo/data/2026-W52/gsc-performance.json`), il y en a cinq : `/ressources/guides/chatgpt-dots` (6 clics), `/blog/creer-agent-ia-claude`, `/blog/ai-act-pme-utilisatrice-ia`, `/ressources/guides/claude-fonctionnalites-pme` et `/blog/claude-code-skills` (3 chacune). La liste se refait sur le relevé de la semaine à l'ouverture du lot n° 11 : une page qui y entre passe au lot n° 12.
- **Lot n° 12, 21 pages.** Ces cinq pages ; les douze de lecture de la table 2.6 : `/blog/claude-pro-vs-team`, `/blog/claude-design-standalone-fermeture-14-decembre-2026`, `/blog/questionnaire-securite-ia`, `/blog/risques-claude-pme`, `/blog/mods-claude-code-securite-pme`, `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, `/ressources/comparatifs/claude-duet-vs-chatgpt-dots`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/ressources/guides/automatisation-factures-fournisseurs-pme`, `/ressources/guides/claude-pme`, `/ressources/guides/claude-in-chrome-entreprise` et `/ressources/guides/claude-cowork` ; les quatre du relevé W52 : `/blog/claude-duet-france-acces-rgpd`, `/blog/claude-duet-ou-claude-cowork`, `/blog/forward-deployed-engineer` et `/ressources/guides/automatisation-comptable`.
- **Lot n° 13, 12 pages.** `/implantations/bordeaux`, `/implantations/marseille`, `/implantations/strasbourg`, `/services/agents-ia`, `/services/integration-claude`, `/services/integration-mistral-ai`, `/services/systemes-operationnels-ia`, `/services/automatisation-n8n`, `/cas-clients/sprinkable-airess` et `/cas-usages/standardiser-processus`, de la table 2.6 ; `/formations/ia-entreprise` et `/ressources/outils/grille-audit-site-internet`, du relevé W52.
- **Preuve commune.** Build de production local, puis comparaison avant et après, adresse par adresse : title, description, canonical, robots, H1, données structurées, ancres, liens ; la PR nomme chaque écart. Chaque page est regardée à 1440 et à 390, LCP et CLS relevés. Chaque formulaire du lot aboutit à un envoi réel.
- **Retour en arrière.** Une page revient en rendant son adresse à l'ancienne route ; un lot entier, par une PR qui l'annule.
- **Ordre et parallèle.** Les lots n° 1 à n° 4 peuvent partir en une seule fusion ; les n° 7 à n° 11 avancent en même temps, un seul auteur par fichier de route. Un modèle n'entre dans son lot qu'à sa version finale (`29-` §17). Le nouveau menu arrive avec chaque page qui passe au nouveau design ; les autres gardent l'ancien en-tête jusqu'à leur lot.
- **Un modèle en retard ne retient pas son lot.** Le lot part sans lui ; ses pages gardent l'ancien design, puis passent dans une PR à elles, avant le lot n° 19. C'est ce qui attend les quatre modèles dérivés, dessinés après le 31/12/2026, s'ils ne sont pas prêts : `/lp` sort alors du lot n° 8 ; `/conformite-ia`, `/tarifs/marketing-digital` et `/ressources/outils/calculateur-roi-ia`, du lot n° 10. Un bloc de L9a à L9g dont la maquette n'est pas arrêtée ne retient pas non plus le lot n° 3 : il part avec le premier lot de pages qui l'emploie. Trois cas attendent leur modèle : le lot n° 2, qui porte le menu et le pied ; le lot n° 6, pour `/secteurs` et `/modeles-ia`, que le menu lie partout ; les lots n° 14 à n° 18, d'une page chacun. C'est un choix de ce plan, réversible.
- **PDF et e-mails : la fiche.** Quinze documents PDF et six e-mails, refaits au nouveau design. Les douze PDF à télécharger, les deux rapports calculés et les six e-mails sont en ligne depuis la PR #397 ; aucune page ne propose encore le quinzième, la cartographie, en PDF : `/audit-ia-pme` la donne à lire.
  - *Documents.* Les douze ressources envoyées par e-mail (`private/telechargements/`, dont le pack de skills et son archive), sous leurs noms de fichier d'aujourd'hui ; les deux rapports calculés, diagnostic de maturité et calculateur de ROI ; un nouveau, l'exemple de la cartographie écrite que donne l'audit.
  - *E-mails.* Réponse à une demande de contact, récapitulatif d'un devis, alerte interne, envoi d'une ressource, relance à J+3, bienvenue à la lettre.
  - *Fichiers.* `packages/papier/pdf/`, `private/lead-magnets-src/`, `scripts/gen-lead-pdf.mjs`, `src/data/charte-ia-pme.ts`, `src/data/checklist-90-jours-claude.ts`, `src/data/conversion.ts`, `src/lib/lead-magnet-delivery.ts`, `src/lib/pdf/`, `src/lib/emails/`.
  - *Preuve.* Chaque PDF ouvert : nombre de pages annoncé, liens qui répondent, champs à remplir qui marchent. Chaque e-mail reçu pour de vrai, avec sa pièce jointe, lu dans Gmail, Outlook et Apple Mail. Prix, paiement et comptes tels qu'en 3.4.

**Prix et retraits avant les pages.** Un lot qui écrit ou juge une page que L17 (prix, cadrage, heure, hébergement) ou L18 (retraits, « ETI ») change attend ce lot : sinon la page serait jugée sur un prix périmé, puis changée pendant sa mesure à J+28. Ce sont L2, L4, L5, L7c (et L7b, qui l'attend), L7d, L7e et les lots P. L17 et L18 n'attendent que L0. L'essentiel des deux est en ligne depuis les PR #393 et #394 ; ce qui reste, écrit dans leur fiche (6.2), n'a pas retenu la mise en ligne et passe avant les lots nommés ici.

**Nouveau site en ligne.** Il l'est depuis le 25/12/2026, en une fois (PR #397). Le plan prévoyait un passage page par page et le comptait en ligne le jour où les lots n° 1 à n° 11 et n° 14 à n° 18 seraient fusionnés et contrôlés en production, sans attendre leur relevé à J+28 ni les pages d'un modèle en retard. Ils portent V1, V2, V12 et V4 à V11 de `33-` ; les fiches jugées avec eux, L2, L3, L4, L5 (première PR), L6, L7a, L7b, L7c, L7d et L7e ; la page `/modeles-ia` (L15) et le nouveau menu (L14, après L8) ; les prix, l'hébergement et les retraits décidés le 24/12/2026 (L17 et L18) ; les PDF et les e-mails. Les lots n° 12 et n° 13 n'y comptent pas : leurs pages sont déjà lues et classées par Google, et les attendre retarderait tout le reste de 28 jours au moins. N'en font pas partie les lots P, qui réécrivent les pages une à une et inscrivent chacune dans la liste de L12 le jour de sa fusion, ni L10, L11, L13 et L16. Ce jour ouvre ce que Simon a reporté jusque-là (« Reporté à la mise en ligne du nouveau site », `29-goal-excellence-pages.md:354`) : les demandes d'indexation (L12, dont la seconde PR de L5 attend la lecture), MailerLite, les liens Cal et le dépôt public. Cette liste est un choix de ce plan, réversible : Simon a nommé l'événement, pas les lots, et l'événement a eu lieu ; ce que ces fiches gardent de textes et de liens reste à faire.

**Coordination avec les révisions planifiées de la routine** (`docs/seo/calendrier-editorial.json`, relevé au 24/12/2026, commit `fc9d22c9`) : sept révisions planifiées touchent chacune une page qu'un lot P réécrit. Règle : la routine écrit la première, parce que son entrée est datée et mesurée (champ `mesureAttendue`) ; le lot P attend que l'entrée passe à `publié` (push direct de la routine), relit le JSON sur `origin/main`, puis applique sa part sans défaire la révision. Si le lot démarre avant, il retire ces pages de son périmètre, le consigne au registre R3 et les reprend à la fin de la semaine de l'entrée. Les statuts de ces sept entrées sont ceux du calendrier ; ce document n'en change aucun.

| Révision planifiée | Page | Semaine | Lot |
| --- | --- | --- | --- |
| `w52-correction-guide-claude-pme` | `/ressources/guides/claude-pme` (protégée) | 2026-W53 | P3 |
| `w53-revision-claude-gratuit-sonnet-5-6` | `/ressources/guides/claude-gratuit` | 2026-W53 | P3 ; modèles déjà à jour (PR #390, commit `b5536192`), reste à la routine la relecture de la page des tarifs |
| `w52-correction-base-de-connaissance-ia` | `/services/base-de-connaissance-ia` | 2026-W53 | P1 |
| `w53-revision-application-metier-cannibalisation` | `/services/applications-internes` | 2027-W01 | P1 ; P4 pour le billet `/blog/application-metier-exemples-pme`, dont title et H1 ont déjà perdu « sur mesure » (2.3) |
| `w51-revision-guide-mistral-le-chat` | `/ressources/guides/mistral-ai` | 2027-W01 | P3 |
| `w51-revision-business-hub-ouverture` | `/blog/fiche-entreprise-chatgpt-business-hub` | 2027-W01 | P4 |
| `w02-revision-comparatif-vibe-offre-max` | `/ressources/comparatifs/claude-code-vs-codex-vs-vibe` | 2027-W02 | P3 |

Sortie de chaque lot de 6.2, en plus de sa colonne « Preuve de sortie » : CI verte sur la PR, fusion, puis contrôle de waimia.com (marqueur du commit, parcours touché), la production lue dans Chrome par `fetch` avec `cache: 'no-store'` (« Production lue dans Chrome », `29-goal-excellence-pages.md:88`) ; un lot n'est consigné à 10/10 qu'après ce contrôle (« la CI est verte et waimia.com est contrôlé après la fusion », `29-goal-excellence-pages.md:12`).

**Ce document suit le site.** L'annexe B relit 32- contre ses sources, avec les citations de code et les comptes de 29-, 30- et 33- : un lot qui change une de ces sources change ces documents dans la même PR, et 25- ou 26- quand ils portent la même donnée. Sont concernés une ligne citée `fichier:ligne`, une page de 1.3 ou de 1.4, une requête ou une cible de 2.2, une page de 4.3, une révision de la table ci-dessus, une entrée de 8.2. Une page ajoutée ou redirigée change en plus sa ligne et les comptes du registre 30-, la répartition de 1.1, les comptes de l'introduction et de la section 0, et ceux de 33- ; redirigée, elle entre aussi dans `REDIRIGEES_APRES_BUILD` (annexe B) tant que le sitemap de référence est celui du 11/12. À l'ouverture, le lot aligne ces tables sur ce que la routine a publié depuis le dernier relevé. Avant la fusion, il réancre les falsifications dont le texte a changé et rejoue l'annexe B : code 0, falsifications comprises. Une page de 4.3 qui atteint trois sources sort aussi de `scripts/data/entrants-contextuels-reference.json`, sinon la garde de la CI refuse la PR ; une page neuve en reçoit trois dès sa mise en ligne, pour la même raison. La colonne « Fichiers » de 6.2 ne répète 32- que pour les lots qui en changent une table. Joués les 23 et 24/12/2026 sur des copies du dépôt, avant la PR #393, jusqu'au code 0 : L0 (points 4, 5 et 9), L1, le contrôle de rythme de L2 (code 0, puis 1 à 1 801 mots), la redirection de L5, la table 4.3 vidée par L8, la page neuve de L15. Les tables ont changé depuis : chacun se rejoue à l'ouverture de son lot.

Règle H de 33- : « aucun lot V ne réécrit un H1 » (`33-refonte-visuelle.md:629`) ; un H1 qui dépasse encore 3 lignes au token après DS3 est réécrit par le lot L ou P de sa page, la requête principale de 1.3 en tête, la promesse dans le lede. Six pages : `/secteurs/comptabilite` (L5), `/audit-ia-pme` (L7c, 3.3), `/services/agent-vocal-ia` et `/services/seo-geo-contenu` (P1), `/lp/implementation-ia` (L7b ; page sans requête, 1.3 : le bénéfice en tête, comme au rang 1 de 3.9), `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` (L4). Seule la dernière est protégée (2.6) : elle suit la règle de la section 0 (mesure GSC avant, retour arrière à J+28) ; son title et son H1 sont proposés en 2.6. Les cinq autres ne sont pas dans le top 10 GSC (2.6). Le compte de lignes se mesure au lot, sur le build servi.

**Un lot P porte**, pour chacune de ses pages : les requêtes de 2.2 marquées « à écrire » à son nom ; les liens et les changements que 2.2, 2.3 et 2.6 lui confient ; les traitements de 2.7 et de 2.8 ; les mots qui manquent au title et au H1 (2.9) ; les lignes de 6.3 et de 6.4 qui le nomment ; les gestes de 6.5 ; les questions de 8.5 ; l'outil à côté de chaque chiffre et la mention des heures gagnées (3.7) ; pour une page de service ou de formation, son retour dans `pages` de `src/data/page-recipes.json`, où le contrôle du rythme bloque la CI (L2, P1). Sa fiche en 6.2 ne les recopie pas : elle renvoie à cette règle.

**Recette de page** : « applique cette recette entière » (`29-goal-excellence-pages.md:157`) ; chaque lot P1 à P5 l'applique à chacune de ses pages, avec les lots V qui changent la structure des pages ; V12, qui ne change que le motion, n'en applique que l'étape du design, et V0 aucune. Pour les lots V, la forme est celle de 33- : « Règle R, recette du lot » (`33-refonte-visuelle.md:633`). Livrables par page, remis au juge avec le lot :

- le rôle de la page (1.3), qui fixe l'objectif mesuré, le CTA et le sens du maillage ;
- une fiche de recherche des sections : requête et type de recherche (informationnelle, comparative, transactionnelle, locale), pages du top 10 lues avec Exa (URL), sections relevées, sections retenues avec leur raison, bloc de la VF ou nouvelle version du canevas ;
- le champ lexical et les variantes de traîne : synonymes, entités, questions, courte et moyenne-longue traîne, requêtes secondaires et réécritures Ahrefs et Semrush du pack posées là où elles répondent à une intention ;
- les questions GEO de la page (ChatGPT, Claude, Gemini, Perplexity), ajoutées au panel `docs/seo/geo-tracking.csv`, avec le paragraphe qui répond seul à chacune, chiffre et source compris (« Être cité par une IA », chapitre 3) ;
- un plan d'ancres variées (requête exacte, variante, longue traîne, marque ; jamais deux fois la même ancre vers une même cible depuis une même page), dans le sens de 4.2 ;
- le relevé avant : GSC requête par requête et GEO sur le panel, pris avant la fusion, puis repris à J+28 ; une page protégée suit la même mesure, sans gel (section 0).

Densité : pas de seuil chiffré ; la requête et ses variantes sont présentes sans qu'aucune phrase ne sonne fabriquée, ce que jugent `check-ai-tells` (directive 04) et le juge (« sans bourrage », `29-goal-excellence-pages.md:170`). Aucun contrôle de l'annexe B ne vérifie la recette : jugé par le juge, sur les livrables (« trace à l'appui », `29-goal-excellence-pages.md:157`).

Accent bleu (essai D28 de V3) : la direction visuelle que Simon a choisie les 22 et 23/12/2026 remplace la question (`29-` §17 ; R1 le dit depuis le 24/12/2026). Le lot V3 de 33- est sans objet, et aucun lot L ou P n'en dépendait.

Revue à J+30 de R2 (tâche I3) : non reprise ici. Elle est inscrite au bilan mensuel de la routine, où elle « se fera au bilan qui suit chaque palier » (`24-tri-R2.tsv:70`) ; les relevés J+28 ci-dessus l'alimentent sans la doubler.

### 6.2 Lots

| Lot | Dépend de | Contenu | Pages | Fichiers | Critères visés | Preuve de sortie |
| --- | --- | --- | --- | --- | --- | --- |
| L0 | - | Instruments et recettes. (1) `scripts/check-requete-page.mjs` : lit en 1.3 la requête principale de chaque page (puis dans `keywords.json` après L1) et vérifie, page par page sur `dist/client`, title de 60 caractères au plus, requête dans le title, le H1 et les 100 premiers mots (normalisation et pluriels de `has()` de s90) ; falsification sur une copie de `dist/` : H1 privé de la requête, title de 61 caractères. (2) `s90-measure.py` versionné dans `scripts/` (aujourd'hui sous `tasks/`, ignoré par git, `.gitignore:67`), relu sur 2.2 au lieu de la colonne `final` de S45 ; d'ici là, l'écart de la section 5 est déclaré. (3) Contrôle du CTA principal sur `dist/` d'après 1.3. (4) Notes de `LANDING_SLOTS` et G3 conformes aux décisions. (5) `market-cases` au bloc preuve n° 1 de `service-g1`. (6) Falsifications de la section 5 non jouées, dont l'ordre de tabulation (critère 13 : une capture à chaque arrêt de la touche Tab, sur chaque témoin, puis relecture) ; étalonnage du juge sur une page piégée. (7) `scripts/gsc-cannibalisation-ctr.mjs` : relit l'export GSC de la semaine (`byPageQuery`, `byPage`) et rend la liste de 2.7 (cannibalisation) et celle de 2.8 (CTR sous la médiane par tranche ou, tant qu'une médiane vaut 0, pages des tranches 1 à 10 avec au moins 50 impressions et aucun clic, hors pages protégées), pour les relevés à J+28 ; falsification sur une copie de l'export. (8) Relevé du dimanche (`scripts/seo-routine/gsc-index.mjs`, `docs/seo/prompts/umami.md`) : trois comptes (pages hors index, sans date de lecture, title changé depuis la lecture), la liste de `26-indexation-a-demander.md` refaite selon sa règle, les deux lignes GSC et la lecture Umami de la section 0 ; falsification : une page retirée de l'index sur une copie de l'export fait monter le premier compte de un. (9) Lien facultatif en fin de réponse directe : `direct-answer` n'affiche que du texte brut et son schéma n'a pas de champ de lien ; le lot ajoute ce champ et son rendu ; L2, L3, L4, L7d et P1 à P4 l'emploient. Ce champ change les schémas de page : le lot relance `npm run gen:page-schemas` et contrôle avec `check:page-schemas`, que la CI ne joue pas | aucune page publiée | `scripts/`, `src/data/page-recipes.json` (G3), `src/lib/templates/landing.ts` (`LANDING_SLOTS`), `packages/ds-kernel/src/sections/direct-answer/schema.ts`, `src/components/sections/DirectAnswer.astro`, `src/schemas/generated/`, ce document (3.9 cite les notes corrigées) | 1, 2, 3, 7, 8, 9, 10, 11, 13 à 20, 22, 23 | chaque instrument rougit sur sa mutation ; le juge relève les neuf pièges ; (4) : `rg -n -i -e délai -e garantie -e "choix fermés" -e "CTA audit" -e guarantee-block src/lib/templates/landing.ts` ne rend rien ; (5) : dans `src/data/page-recipes.json`, la recette d'`archetype` `service-g1` porte `market-cases` parmi les `types` de son bloc `preuve-1` (assertion lue par `python3` sur le JSON), et `node scripts/check-page-rhythm.mjs` sort en code 0 ; (9) : `check:page-schemas`, `check:section-modules` et `check:section-aggregate` en code 0, et le HTML des pages servies ne change pas, le champ étant vide partout |
| L1 | L0 | Requêtes, en une PR dédiée (décision du 6/12, `21-goal-seo-geo-registre.md:88`). (1) `keywords.json` : les 56 changements de cible de 2.2 (« recibler ») ; les douze requêtes principales de 2.9 en priorité 1, « combien coûte un agent ia » et « agence application mobile » en priorité 2, et « ai act » (KD 76) en priorité 3, sinon une autre requête de la page prend leur place en 1.3 ; les trois requêtes ajoutées de 2.9, en fin de liste, avec leur grappe et leur priorité ; nombre de requêtes du champ `$comment`. « ia expert comptable » garde le cas d'usage. (2) Calendrier éditorial : fait le 23/12/2026, l'entrée `idee-ia-metier-therapeutes` est « abandonné » (D12, la santé : pas pour l'instant, Simon, 24/12/2026 ; elle se rouvre s'il ouvre ce marché). (3) Carte thématique : `requete_cible` de chaque page servie et indexable égale à sa requête principale de 1.3 (154 lignes à changer, leurs volume et KD vidés ; 89 pages à ajouter avec silo et rôle), 50 adresses non servies retirées, rôle `noindex` corrigé sur cinq secteurs. (4) Ce document, dans la même PR : les 56 lignes de 2.2 en « garder », et les trois requêtes ajoutées à leur suite, avec leur lot quand un mot manque à la page ; 799 et 800 portés à 802 et 803 (introduction, section 0, titre de 2.2) ; règle 5 de 2.1 et fusion de 2.3 sans leur renvoi à ce lot ; cinq lignes de 2.4 retirées, son titre et sa phrase d'ouverture ; les deux premières tables de 2.9 retirées, avec leurs phrases ; « agent ia comptable » et « formation agent ia » faites en 6.4, avec le compte de son introduction ; en 8.3, `application-metier` à 47, `service-client` à 20 et `formation` à 36 ; cette ligne sans ses nombres. (5) Page de chaque requête chatbot et ChatGPT relue sur les exports (P05 M9, 6.3) | toutes (données) | `docs/seo/keywords.json`, `docs/seo/carte-thematique-waimia.csv`, `docs/seo/carte-thematique.md` (nombre de lignes), `scripts/check-requete-page.mjs`, ce document (0, 2.1 à 2.4, 2.9, 6.2, 6.4, 8.3) | 1, 4 | `node scripts/seo-routine/check-config.mjs` en code 0 ; annexe B en code 0 sur les fichiers mis à jour, toutes ses falsifications comprises : c'est ce que rend ce lot joué sur une copie, après L0 ; carte comparée à 1.3 : 0 écart et 0 page absente ; `check-requete-page.mjs` lit `keywords.json` et rend les mêmes écarts que sur 1.3 ; la PR liste les requêtes chatbot et ChatGPT relues, avec la page gardée ou changée |
| L2 | L0, V0, V1, L17 (l'heure et le cadrage que son témoin affiche), #344 (fusionnée avant de commencer) | Modèle service : la recette `service-g1` reçoit une suite de blocs par table de 3.2 (pilier, sous-service, service autonome, formation, hub `/formations`), avec limite, avant et après, choix et maillage ; sections et milieu comptés en rangs, onze au plus ; plafond de 1 800 mots gardé, plancher de 1 200 retiré (3, Longueur) ; `market-cases` admis en preuve 1 (L0). Le témoin est seul dans `pages`, où le contrôle est bloquant ; les cinq autres pages d'aujourd'hui (`/services/automatisation-n8n`, `/services/applications-internes`, `/services/seo-geo-contenu`, `/services/agent-support-client`, `/formations/claude`) et toutes les autres pages de service et de formation passent dans `targets`, mesurées en rapport. Chaque PR de P1 remet les siennes dans `pages` : l'étape est écrite en P1, parce que la CI (`node scripts/check-page-rhythm.mjs`, `.github/workflows/ci.yml:142`) ne garde plus ces cinq pages entre-temps. `distinctOpening`, qui refuse deux pages ouvertes sur les cinq mêmes sections, est retiré : l'ordre commun de 3.2 le rend impossible, et la ressemblance des textes se lit avec `check:page-similarity` | témoin `/services/automatisation-make` | `src/data/page-recipes.json`, `scripts/check-page-rhythm.mjs`, `scripts/tests/check-page-rhythm.test.mjs`, `src/content/services/automatisation-make.json` | 1 à 9, 14 à 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V4 sur le témoin ; `check-page-rhythm` en code 0 sur le témoin, en code 1 sur une copie de sa page portée à 1 801 mots ; en rapport (`--report`), une ligne par page de `targets` |
| L3 | L0, V0, V1, L9a, L9b, L9c, #339 (fusionnée avant de commencer) | Modèle essay : emplacement de réponse directe, terminé par le lien vers le service (champ de lien posé par L0), sommaire, « En bref » et sources datées (L9a à L9c), clôture selon l'étape ; actualités Claude : clôture `OFFRE_D30` vers l'offre en ligne `/services/licences-claude-team-enterprise` (D30), sur les onze pages listées en 3.12 | témoin `/blog/agent-ia-gratuit` | `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V5 sur le témoin |
| L4 | L0, V0, V1, L9a, L9b, L9c, L17 (le cadrage, que son guide témoin cite), #339 (fusionnée avant de commencer) | Modèles guide et comparatif, avec la clôture des exceptions (3.10, 3.11) ; bande de ressource et clôture tirées du champ `lead_magnet` de la page, que ces modèles ne lisent pas aujourd'hui (section 0) ; lien vers le service en fin de réponse directe (champ posé par L0), écrit ici sur les témoins et sur le comparatif des quatre assistants ; signature avec photo au rang 1 de ces trois pages (3.10, 3.11), en ligne depuis le 25/12/2026, que V5 juge avec elle ; dans le guide de définition, section courte sur l'agent gratuit, qui lie le billet `/blog/agent-ia-gratuit` : la requête y reste (2.2) ; title et H1 de `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, page protégée, proposés en 2.6, 28 jours après son passage au nouveau design (25/12/2026 ; règle H, 6.1 ; mesure GSC requête par requête avant le changement, revert au relevé J+28 si une requête du top 10 recule de plus de 3 positions, section 0) ; sur la même page et dans le même lot, la requête du top 10 « profound couvre-t-il suffisamment de plateformes d'ia » (2.2) et un seul bloc de maillage (3.11, rang 11), quand la page en sert deux sous le titre « Pour aller plus loin » (L8), pour une seule fenêtre de mesure | témoins `/ressources/guides/agent-ia-definition`, `/ressources/comparatifs/n8n-vs-make` | `src/pages/ressources/guides/[...slug].astro`, `src/pages/ressources/comparatifs/[...slug].astro`, `src/lib/internal-mesh.ts` (`injectTunnel`), JSON des témoins et du comparatif des quatre assistants | 1, 5, 6, 7, 8, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V5 sur les témoins ; sur ces pages, premier lien vers une page qui vend avant le tiers du corps (du H1 au titre « Sources »), mesuré sur le HTML servi ; ressource servie égale à celle de 1.3, avec son formulaire si c'est un PDF ; un seul titre « Pour aller plus loin » sur le comparatif des quatre assistants |
| L5 | L0, V0, V1, L9e, #339 (fusionnée avant de commencer : `src/lib/internal-mesh.ts`), L17 et L18 (l'heure et le cadrage que le secteur affiche ; « ETI », que le cas d'usage garde pour citer la loi) | En deux PR (2.3). **Première PR** : modèle secteur ramené aux onze sections de 3.5 (réponse directe dans l'accroche, tableau des tâches, agent IA du métier, logiciels et site, une seule clôture) ; ordre propre de `/secteurs/agence` (exception de 3.5) ; `/secteurs/comptabilite` réécrite, avec une section « Quoi déléguer, et dans quel ordre » écrite pour un cabinet, sans recopier le guide ; son H1 en 3 lignes au plus au token, requête principale de 1.3 en tête, promesse dans le lede (règle H, 6.1) ; lien du cas d'usage vers le secteur, ancre « automatisation comptable » (2.2) ; deux liens neufs vers le secteur, dans le texte de `/ressources/guides/automatisation-factures-fournisseurs-pme` et de `/blog/facture-electronique-reception-pme`, parce que le guide comptable est une de ses trois sources contextuelles et que la garde de la CI en exige trois ; le secteur entre dans la liste de L12 le jour même. Le lot compte comme fini à cette PR pour ceux qui en dépendent. **Seconde PR**, quand les trois conditions de 2.3 sont réunies : relevé GSC juste avant ; guide comptable en 301, son JSON gardé en `noindex` comme les fusions précédentes ; ses liens entrants repointés : `src/content/secteurs/comptabilite.json` (deux liens, `html_fr` et `html_en`, lignes 146 et 147), `src/lib/internal-mesh.ts` (clé `'/ressources/guides/automatisation-comptable'`), puis `rg -n 'guides/automatisation-comptable' src public packages`. Si le secteur est encore hors index quatre semaines après sa demande, point (3) de L12 ; si la redirection n'est pas faite à l'ouverture de P3, le guide y reçoit sa photo de signature, title et H1 intacts | témoin `/secteurs/comptabilite`, `/cas-usages/finance-comptabilite` | première PR : `src/lib/templates/sector.ts`, JSON des pages et des deux sources de lien ; seconde PR : `src/data/depublished.ts`, `src/lib/internal-mesh.ts`, JSON du secteur et du guide fusionné, `docs/state/30-registre-excellence.md`, `docs/state/33-refonte-visuelle.md` (compte des pages non servies), ce document (0, 1.1 à 1.3, 2.3, 2.4, 2.6, 2.7, `REDIRIGEES_APRES_BUILD` de l'annexe B) | 1, 5, 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V6 ; `check-entrants-contextuels` en code 0 aux deux PR ; à la seconde, 301 dans `.vercel/output/config.json`, ce `rg` ne rend plus que `src/data/depublished.ts` et `src/data/lastmod.generated.json`, et le relevé d'avant est écrit au registre ; à J+28, relevé contre celui d'avant, retour arrière selon 2.3 |
| L6 | L0, V0, V1 | Modèle cas client, onze sections de 3.7 (réponse directe, service utilisé) ; la section du résultat suit les données de la page, `metric-shift`, sinon `stat-block`, sinon `problem-statement`, et `site-showcase` disparaît sans capture (exceptions de 3.7, huit pages) | témoin `/cas-clients/amploi` | `src/lib/templates/case-study.ts` | 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V7 sur le témoin |
| L7a | L0, V0, V1, L9g, #330 (fusionnée avant de commencer) | Outil et diagnostic ; ordre propre de `/ressources/outils/calendrier-sorties-claude` et de `/ressources/outils/prix-llm-pme` (exceptions de 3.13) ; rebrancher la section de hero dédiée ; prouver la relance J+3, que D31 veut « annoncée dans le formulaire puis automatisée » (`R1-decisions.md:41`) : l'envoi est livré par la PR #330 ; la phrase qui l'annonce et la case de refus le sont aussi (PR #388), dans `LeadCapture.astro`, que rend `lead-capture-band`, et dans `CtaFormInline.astro`, tous deux postés vers `/api/lead-magnet` ; tout reste éteint tant que la variable `RELANCE_SECRET` manque (`src/lib/relance.ts:12`) : le 23/12/2026, les deux témoins promettent encore « un seul e-mail » en production ; le lot la prouve sur un build local, avec un secret d'essai, sans l'allumer en production ; la vraie valeur, aléatoire et de 16 caractères au moins, se pose dans Vercel une fois le texte relu par Simon (« validation de la formulation », `24-tri-R2.tsv:242`), étape que le lot n'attend pas (section 7) ; ce jour-là, un refus s'essaie une fois en production avec une adresse de l'équipe, ce qu'un build local ne montre pas : l'ISR de Vercel retirait les paramètres signés du lien, et `/api/relance/refus` en est exclue depuis la PR #390 (commit `b5536192`, `astro.config.mjs`) ; la confirmation de `LeadCapture.astro` et celle de `CtaFormInline.astro`, affichées sans quitter la page, reçoivent un lien vers `/bienvenue/livre-blanc`, qu'aucune page ne lie aujourd'hui (8.4) ; `CtaFormInline.astro` comptait une ressource demandée comme une inscription à la lettre (`newsletter_signup`, `src/components/sections/CtaFormInline.astro:256`). Depuis le 25/12/2026, aucun des deux composants ne sert plus : un seul formulaire (`packages/papier/formulaires.mjs`) fait leur travail sur toutes les pages, avec la phrase et la case de refus quand la variable est posée, et compte `lead_magnet_requested` (`src/scripts/papier-formulaires.ts:44`) ; restent le lien vers `/bienvenue/livre-blanc` et la preuve de la relance | témoins `/ressources/outils/grille-taches-a-automatiser`, `/ressources/diagnostics/maturite-ia` ; `/ressources/comparatifs/claude-vs-chatgpt-pme` pour le seul formulaire de `CtaFormInline.astro`, qu'aucun témoin ne rend ; les deux exceptions | pages et JSON des outils ; `src/components/ui/organisms/conversion/LeadCapture.astro`, `src/components/sections/CtaFormInline.astro` | 17, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V8 ; e2e des deux formulaires, `LeadCapture.astro` sur les témoins et `CtaFormInline.astro` sur `/ressources/comparatifs/claude-vs-chatgpt-pme` : `lead_magnet_requested` émis, puis `/bienvenue/livre-blanc` ouvert par le lien de la confirmation ; phrase de la relance et case de refus lues sous chaque formulaire, sur un build local fait avec un secret d'essai |
| L7b | L0, V0, V1, L7c (l'API de `/contact` accepte alors les deux champs), L9f | Landing pages, neuf sections de 3.9 (ordre 16.6, décisions du 10/12, `26-reponses-simon-2026-12-10.md:14`) ; ordre propre de `/lp/hub` (exception de 3.9) ; ancre `#formulaire` posée sur l'emplacement 13, si DS15 de 33- ne l'a pas posée (en-tête réduit, 3.9) ; formulaire de clôture à deux champs (3.16), fait par le nouveau design le 25/12/2026, avec l'en-tête réduit et l'ancre : e-mail professionnel et entreprise, facultative, et la réponse de l'API suivie, la page de `redirect` s'ouvre ou, quand l'accusé n'est pas parti, la phrase de `message` s'affiche ; la case de la lettre, décochée (PR #390, commit `b5536192`), n'y est pas ; H1 de `/lp/implementation-ia` réécrit en 3 lignes au plus au token, le bénéfice en tête, puisque la page n'a pas de requête (1.3 ; règle H, 6.1), promesse dans le lede | témoin `/lp/implementation-ia` ; `/lp/hub` | `src/content/lp/`, `src/components/sections/ContactForm.astro`, `packages/ds-kernel/src/sections/contact-form/schema.ts`, `src/schemas/generated/`, `src/lib/templates/landing.ts`, `tests/e2e/conversion.spec.ts`, `scripts/tests/lettre.test.mjs` | 17, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V9 ; `node --test scripts/tests/lettre.test.mjs` en code 0 : le formulaire de la landing, rempli avec l'e-mail et l'entreprise seulement, est envoyé par son propre script à la vraie route, qui répond `{ ok: true, redirect: "/bienvenue/contact" }` ; e2e sur le témoin, API simulée : `/bienvenue/contact` s'ouvre ; `check:page-schemas` et `check:section-aggregate` en code 0 ; aucun délai par palier ni garantie promis : sur le HTML servi, chaque occurrence de « délai » ou de « garanti », lue une à une, dit qu'on n'en promet pas, ou que le délai s'écrit avant la signature, au sprint, au devis ou au bon de commande |
| L7c | L0, V0, V1, L9f, L17 (les prix qu'il affiche), L18 (la cible, TPE et PME, que `/audit-ia-pme` nomme) | Tarifs et contact (3.4), avec l'ordre propre de `/tarifs/marketing-digital` (exception de 3.4), page audit (3.3) ; le paiement, la moitié à la commande et l'autre à la livraison, que la PR #394 a écrit sur `/tarifs/marketing-digital` et, avec les 999 € du cadrage déduits de la première moitié, sur `/tarifs` : le lot le garde ; formulaire de `/contact` ramené aux deux champs de D31, e-mail professionnel et entreprise (section 3.4) : fait en partie le 25/12/2026, il lui reste un message facultatif, et la case de la lettre à remettre ; la validation serveur (`ContactSchema`) n'exige plus que l'e-mail depuis la PR #397 (critère 20, L7b) ; l'alerte à l'équipe et l'accusé de réception s'écrivent aussi sans nom, ni téléphone, ni message ; l'ancien onglet « Écrire un message » est devenu une section de la page (écart 11, `33-refonte-visuelle.md:667`) ; H1 de `/audit-ia-pme` réécrit en titre de la page, 3 lignes au plus au token, requête « audit ia » en tête, `AUDIT_PROMISE` gardée mot pour mot dans le lede (3.3, règle H de 6.1) | `/tarifs`, `/tarifs/marketing-digital`, `/contact`, `/audit-ia-pme` | `src/data/pages/tarifs.json`, `src/data/pages/tarifs-marketing-digital.json`, `src/sections/pricing-tabs-showcase/Component.astro`, `src/pages/contact.astro`, `src/components/ui/organisms/conversion/ContactForm.astro`, `src/components/ui/organisms/conversion/ContactConversion.astro` (libellé de l'onglet), `src/pages/api/contact.ts`, `src/lib/emails/ContactConfirmation.ts`, `src/lib/emails/InternalLeadAlert.ts`, `tests/e2e/conversion.spec.ts`, `scripts/tests/lettre.test.mjs`, `scripts/tests/contact-choices.test.mjs`, `src/pages/audit-ia-pme.astro`, `src/components/ui/organisms/audit/AuditHero.astro` (remplacé par `hero-split-media`, section 3.3), `src/components/ui/organisms/audit/AuditBody.astro`, `src/components/ui/organisms/audit/TaskMap.astro`, `src/data/audit-ia-pme.ts`, `src/content/audits/audit-ia-pme.json` | 6, 17, 19, 20 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V9 ; e2e du formulaire à deux champs : `email` et `company` sont les seuls champs à remplir, l'envoi, qui porte aussi les champs cachés (langue, offre, intention, piège à robots, heure d'ouverture, provenance), aboutit à `/bienvenue/contact` ; `lettre.test.mjs` et `contact-choices.test.mjs`, adaptés aux deux champs, en code 0 ; `/tarifs/marketing-digital` : quatre H2 différents, et aucun « devis » du HTML servi n'en promet un pour cette grille, sauf pour l'application mobile, dès 3 000 € HT (deux autres parlent des devis que gère le Pack Tout-en-un, un du devis des projets d'IA) ; les deux pages de tarifs servies disent toujours le paiement en deux moitiés |
| L7d | L0, V0, V1, L9d, L17 et L18 (les prix de la page de Bordeaux ; la cible, TPE et PME, que les villes nomment) | Implantation (neuf sections de 3.6, clause D29 en réponse directe, et qui paie la journée sur place), cas d'usage (onze, 3.8), démonstration | témoins `/implantations/bordeaux`, `/implantations/toulouse`, `/cas-usages/support-sav` | JSON et pages | 1, 6, 17, 18 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V10 ; « à distance » dans la réponse directe des trois villes de D29 |
| L7e | L0, V0, V1, L17 et L18 (la cible, TPE et PME, que `/agence` et `/equipe/simon-beros` nomment, et que `/secteurs` reprend) | Hub (introduction avant la liste, porte d'entrée propre à chaque index, 3.14) ; création de `/secteurs`, la liste des métiers, faite le 25/12/2026 (PR #395) : la redirection est retirée de `src/data/depublished.ts`, la page entre au registre 30-, en 1.2, 1.3 et 2.4, et reçoit trois liens contextuels le jour même, que la garde de la CI exige (1.4) ; agence et ses pages sœurs, auteur, remerciement, légale (3.15) ; `/agence` et `/equipe/simon-beros` disent qui prend le relais quand Simon est absent, un partenaire (« Des partenaires prennent le relais », `29-goal-excellence-pages.md:351`) : la PR #392 l'écrit sur les deux, le lot le garde ; D32 de R1 sur les pages agence : le « § » des deux `aria-label` de `/technologies` et de `/agence/methode` est parti avec l'ancien design, aucune page n'en sert plus au build du 25/12/2026 ; le critère `italique` de la refonte visuelle ne compte que les « § » visibles (`33-refonte-visuelle.md:1166`) | témoins `/ressources`, `/agence`, `/equipe/simon-beros` ; `/secteurs` (nouvelle) | pages bespoke et données, dont `src/data/technologies-sections.ts` et `src/data/methode-sections.ts` ; pour `/secteurs`, `src/data/depublished.ts`, `src/lib/internal-mesh.ts`, `docs/state/30-registre-excellence.md`, `docs/state/33-refonte-visuelle.md` (comptes) et ce document (0, 1.1 à 1.4, 2.4, 3.14) | 8, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; 10/10 complet jugé avec V11 ; `grep -rl 'aria-label="§' dist/client` ne rend rien ; le relais par un partenaire est toujours dans le HTML servi des deux pages ; `/secteurs` répond en 200, au sitemap, et `check-entrants-contextuels` sort en code 0 |
| L8 | L0, #339 (fusionnée avant de commencer) | Maillage : les 14 pages de la table 4.3 portées à trois sources au moins, avec les sources nommées (implantations : `/agence`, `/agence/methode`, `/implantations/bordeaux`) ; liens contextuels dans le texte des pages sources ; les sept liens du point (3) de L14, vers quatre pages en position 8 à 20, avec les sources nommées là-bas ; sens de 4.2 : une source de notoriété que le lot modifie lie aussi le pilier de son silo s'il manque ; jeux de secteurs et de billets de `EEAT_SILOS` réécrits par silo (4.2) ; référence `scripts/data/entrants-contextuels-reference.json` et table 4.3 vidées des pages arrivées à trois ; un seul bloc « Pour aller plus loin » par page : quatre pages en servent encore deux au build du 25/12/2026, contre cinq avant le nouveau design, les cartes de leur JSON (`related-cards-band`) et le maillage du silo (`PILLAR_H2`, `src/lib/internal-mesh.ts`) ; `/conformite-ia` n'en a plus qu'un (3.3). Le lot donne aux cartes, dans `kicker_fr` que le composant reprend en H2, un titre sans « § » qui dit ce qu'elles montrent, sur `/conformite-ia`, `/ressources/comparatifs/geo-vs-seo`, `/ressources/guides/agent-ia-definition` et `/services/integration-claude` ; la cinquième, `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, page protégée, est corrigée par L4, qui l'écrit, pour une seule fenêtre de mesure ; le lot de la page garde ou retire ensuite ces cartes, selon l'ordre de son type | 14 pages de 4.3 et leurs sources ; les sept sources du point (3) de L14 ; quatre des cinq pages à deux blocs | JSON des pages sources et de ces quatre pages, `src/data/eeat-proposals.ts`, `scripts/data/entrants-contextuels-reference.json`, ce document (4.3) | 5 | `check-entrants-contextuels` en code 0 avec une référence vide ; les dix liens que le menu attend (L14, points 2 et 3) dans le texte servi de leurs sources ; sur le build servi, comptabilité, RH, juridique et immobilier liés par des pages de service, `startup-logiciel` par aucune ; aucune page servie ne porte deux fois le titre « Pour aller plus loin » (quatre au build du 25/12/2026), sauf le comparatif laissé à L4 tant que L4 n'est pas fusionné |
| L9a | L0, #344 (fusionnée avant de commencer) | Portage de la VF du modèle guide (version lue dans la liste à jour, 6.1 ; le bloc attend l'arrêt de `29-` §17) : bloc « Sommaire cliquable » de 3.16, si la VF le porte (sinon manque de L13) : une vraie table des matières, ce que l'ancien hero à trois entrées n'était pas (`hero-summary-rail`) ; servi depuis le 25/12/2026 sur les guides, les comparatifs, les billets et les actualités. Le générateur des pages le pose, à partir du JSON : c'est une part du lot n° 3 (6.1) | aucune page servie | le générateur des pages, au dossier que crée le lot n° 1 | 12 | bloc conforme à la VF sur une page d'essai du build local, retirée avant la fusion, lien de la page du canevas cité dans la PR ; la preuve sur une page servie est celle de L3 et L4, qui dépendent de ce lot |
| L9b | L0, #344 (fusionnée avant de commencer) | Portage de la VF des modèles guide et billet (version lue dans la liste à jour, 6.1 ; le bloc attend l'arrêt de `29-` §17) : bloc « En bref en 3 à 5 puces » de 3.16, si la VF le porte (sinon manque de L13) : une liste courte, forme que la section servie n'a pas (`editorial-callout`). Le générateur des pages le pose, à partir du JSON : c'est une part du lot n° 3 (6.1) | aucune page servie | le générateur des pages, au dossier que crée le lot n° 1 | 12 | bloc conforme à la VF sur une page d'essai du build local, retirée avant la fusion, lien de la page du canevas cité dans la PR ; la preuve sur une page servie est celle de L3 et L4, qui dépendent de ce lot |
| L9c | L0, #344 (fusionnée avant de commencer) | Portage de la VF des modèles guide, billet et comparatif (version lue dans la liste à jour, 6.1 ; le bloc attend l'arrêt de `29-` §17) : bloc « Sources datées » de 3.16, si la VF le porte (sinon manque de L13) : le titre, le lien et la date de lecture de chaque source (`editorial-prose`), dont dépend l'instrument du critère 7. Le générateur des pages le pose, à partir du JSON : c'est une part du lot n° 3 (6.1) | aucune page servie | le générateur des pages, au dossier que crée le lot n° 1 | 12, 7 | bloc conforme à la VF sur une page d'essai du build local, retirée avant la fusion, lien de la page du canevas cité dans la PR ; la preuve sur une page servie est celle de L3 et L4, qui dépendent de ce lot |
| L9d | L0, #344 (fusionnée avant de commencer) | Portage de la VF du modèle implantation (version lue dans la liste à jour, 6.1 ; le bloc attend l'arrêt de `29-` §17) : bloc « Preuve locale » de 3.16, si la VF le porte (sinon manque de L13) : rempli seulement avec des preuves réelles, omis sinon (`editorial-prose`). Le générateur des pages le pose, à partir du JSON : c'est une part du lot n° 3 (6.1) | aucune page servie | le générateur des pages, au dossier que crée le lot n° 1 | 12 | bloc conforme à la VF sur une page d'essai du build local, retirée avant la fusion, lien de la page du canevas cité dans la PR ; la preuve sur une page servie est celle de L7d, qui dépend de ce lot |
| L9e | L0, #344 (fusionnée avant de commencer) | Portage de la VF du modèle secteur (version lue dans la liste à jour, 6.1 ; le bloc attend l'arrêt de `29-` §17) : bloc « Réglementation du métier » de 3.16, si la VF le porte (sinon manque de L13) : un encadré, chaque règle avec sa source (`editorial-prose`). Le générateur des pages le pose, à partir du JSON : c'est une part du lot n° 3 (6.1) | aucune page servie | le générateur des pages, au dossier que crée le lot n° 1 | 12 | bloc conforme à la VF sur une page d'essai du build local, retirée avant la fusion, lien de la page du canevas cité dans la PR ; la preuve sur une page servie est celle de L5, qui dépend de ce lot |
| L9f | L0, #344 (fusionnée avant de commencer) | Portage de la VF des modèles landing et tarifs (version lue dans la liste à jour, 6.1 ; le bloc attend l'arrêt de `29-` §17) : bloc « Coût interactif » de 3.16, si la VF le porte (sinon manque de L13) : le calcul à curseurs que cinq pages servent déjà, deux landings et trois services (`cost-already-paid`, chap. 16.10), avec ses hypothèses écrites et ses garde-fous. Le générateur des pages le pose, à partir du JSON : c'est une part du lot n° 3 (6.1) | aucune page servie | le générateur des pages, au dossier que crée le lot n° 1 | 12 | bloc conforme à la VF sur une page d'essai du build local, retirée avant la fusion, lien de la page du canevas cité dans la PR ; la preuve sur une page servie est celle de L7b et L7c, qui dépendent de ce lot |
| L9g | L0, #344 (fusionnée avant de commencer) | Portage de la VF du modèle outil (version lue dans la liste à jour, 6.1 ; le bloc attend l'arrêt de `29-` §17) : bloc « Aperçu du PDF » de 3.16, si la VF le porte (sinon manque de L13) : quelques pages du document, à voir avant de laisser son e-mail : le hero servi n'en montre que la couverture (`hero-lead-magnet`). Le générateur des pages le pose, à partir du JSON : c'est une part du lot n° 3 (6.1) | aucune page servie | le générateur des pages, au dossier que crée le lot n° 1 | 12 | bloc conforme à la VF sur une page d'essai du build local, retirée avant la fusion, lien de la page du canevas cité dans la PR ; la preuve sur une page servie est celle de L7a, qui dépend de ce lot |
| L10 | L0, V0 (`check-perf`, CLS et LCP avant et après : « l'instrument est créé au lot V0 de 33- », `29-goal-excellence-pages.md:134`), L2, L3, L4, L5, L6, L7a, L7b, L7c, L7d, L7e (leurs témoins) | Performance (« performance », `29-goal-excellence-pages.md:78`) : Lighthouse mobile et LCP sur le build servi pour un témoin par type, toutes les pages étant au nouveau design depuis le 25/12/2026, correctifs dans les modèles | témoins des lots L2 à L7e | le générateur des pages et ses modèles | 10, 11, 12 | rapport par témoin, mesure avant et après, sans régression GF-1 |
| L11 | L0, V0 (`check-perf` : un correctif de composant ne dégrade ni CLS ni LCP, même instrument que L10) | Balayage de débordement horizontal sur tout le build aux deux tailles (« Débordement horizontal sur tout le build, aux deux tailles », `29-goal-excellence-pages.md:97`) : 1440 et 390×844, chaque page du sitemap servi, le nouveau design étant partout depuis le 25/12/2026 | toutes | le générateur des pages | 10 | 0 page en débordement, liste rejouable jointe |
| L12 | L0, L8 ; pour la demande à la main (1), le nouveau site en ligne (6.1) : L2, L3, L4, L5 (première PR), L6, L7a, L7b, L7c, L7d, L7e, L14, L15, L17 et L18, avec V1, V2 et V4 à V12 de `33-` | Indexation. (1) Demande à la main dans Search Console : Simon la fait quand le nouveau site est en ligne (6.1), pas avant (Simon, 24/12/2026). Le lot refait ce jour-là la liste de `docs/state/26-indexation-a-demander.md`, selon la règle du même fichier, et la lui remet : dix adresses par jour, `/ressources/guides/claude-gratuit` le premier jour (6.4). C'est le seul levier dont un essai montre l'effet : de 60 pages dans le même état au 18/10, 6 des 8 demandées étaient indexées une semaine après, et aucune des 52 autres (`docs/seo/data/2026-W42/gsc-index.json` et `2026-W43`). Maillage renforcé, relevé du 15/11 : « 0 sur 13 indexée » (`docs/seo/journal.md:2207`). Notifications automatiques, de W40 à W51 : 83 pages lues avant le relevé suivant sur 482 notifiées (17 %), dont 48 sur 143 à leur première notification et 35 sur 339 aux suivantes (10 %), contre 170 sur 1 872 sans notification (9 %). Les premières ne prouvent rien : 43 de leurs 48 lectures viennent de deux relevés sans témoin, celui du 4 au 11/10, où les 73 pages suivies étaient toutes notifiées, et celui du 1er au 15/11, où 14 billets neufs l'étaient et une seule page neuve ne l'était pas ; hors de ces deux relevés, de W41 à W51, 5 sur 56 (9 %), contre 20 sur 201 pages neuves sans notification (10 %) : aucun effet démontré (`lastCrawlTime` de `gsc-index.json`, envois de `indexing-api.json`). Google revient aussi seul : les 21 et 22/12, il a lu 105 pages et en a indexé 20 de plus, sans demande consignée ; cause inconnue (relevés W51 et W52). Au 23/12, 89 pages sont hors index, dont 84 sans date de lecture, et 80 ont déjà trois sources entrantes. (2) Toute page nouvelle ou réécrite par un lot entre dans la liste le jour de sa mise en ligne ; les quatre pages créées par la PR #393 et `/services/ia-marketing`, réécrite, y entrent. La collecte notifie aussi IndexNow et l'Indexing API, que Google peut ignorer (« may try to recrawl this URL soon », `docs/seo/ROUTINE.md:71`) ; le bouton de Search Console « reste un geste manuel de Simon » (`docs/seo/ROUTINE.md:79`). (3) Page toujours hors index quatre semaines après sa demande, ou lue et non retenue : test de l'URL en direct, puis la règle de la routine (« enrichir, mailler, fusionner ou rediriger », `docs/seo/ROUTINE.md:78`). Deux pages sont dans le second cas (« Explorée, actuellement non indexée », lues les 21 et 22/12) : `/ressources/guides/claude-skills`, que P3 enrichit ou fusionne, et `/services/sequences-de-suivi`, que P1 enrichit ou fusionne. (4) Trois secteurs lus en `noindex` le 23/09 et servis indexables depuis (`conseil`, `esn`, `startup-logiciel`) entrent dans la liste ; `/secteurs/therapeutes` reste indexable, réécrite au lot P2 (Q1, section 2.4) | 135 pages à faire lire, dont 84 sans date de lecture (23/12) | `src/content/secteurs/therapeutes.json`, `docs/state/26-indexation-a-demander.md` | 2 | nouveau site en ligne, puis demandes faites par Simon (section 7) ; quatre semaines après, chaque page demandée a une date de lecture postérieure à sa demande, ou passe au point (3) ; au relevé du dimanche, les deux premiers comptes baissent, et le troisième se lit sans les pages dont un lot a changé le title depuis |
| L13 | L0 | Ce qui manque au site, hors notoriété (étape 6 du goal, « Ce qui manque au site », `29-goal-excellence-pages.md:78`) : pages, outils, lead magnets (livrés en partie par la PR #387 : une ressource propre avec PDF pour chacun des six silos qui n'en avaient pas, 8.3 ; ce lot ne les recrée pas et garde les décisions de contenu qui restent, les 57 contenus à autre clé et les 10 contenus sans champ de 8.3), accessibilité, relevés du pack et des audits ; chaque manque devient une ligne du registre ; les versions EN sont écartées avec raison (site monolingue, « Site monolingue français », `29-goal-excellence-pages.md:83`) ; la performance relève de L10. Option à évaluer dans ce lot, pas une décision de Simon : des mini-outils générateurs (SKILL.md, configuration MCP, prompt système métier, cahier des charges, schéma SVG), proposés par Simon le 11/12 (« 1 génération par mois gratuite par utilisateur », `25-reponses-simon-2026-12-07.md:49`) : une génération gratuite par mois et par utilisateur, puis des générations supplémentaires achetées, le livrable obtenu sur le site. Hypothèses à vérifier dans le lot : génération sur les crédits API de l'abonnement Claude (à confirmer sur la source officielle d'Anthropic), avec une clé de la console dans un workspace dédié, un plafond de dépense et la clé côté serveur. Garde-fous : (1) ces crédits couvrent le texte et le code, SVG compris ; image, vidéo et son exigent d'autres fournisseurs payants, en phase 2 après mesure du coût, avec le marquage de l'article 50 de l'AI Act, et l'API Images d'OpenAI ne s'utilise jamais sans accord exprès de Simon ; (2) quota par utilisateur identifié par un e-mail vérifié (lien magique), jamais par l'IP seule ; (3) packs de générations par Stripe Checkout, construits contre `sk_test_` seulement, le compte Stripe et le prix final revenant à Simon ; le palier de 19 à 49 € est une proposition de Claude, pas un prix de Simon (« la fourchette de 19 à 49 € est une proposition de Claude, à fixer après mesure du coût réel », `25-reponses-simon-2026-12-07.md:49`), à fixer après la mesure du coût réel en tokens ; (4) livraison par affichage, téléchargement et envoi par e-mail, cet envoi étant la capture du lead (formulaire D31 au deuxième livrable). Toute mise en service (clé, plafond, paiement) attend l'accord de Simon, demandé avec le coût mesuré. Classement comparatif d'agences IA où Waimia figure (D23 de R1, tenue) : déjà tenu par le guide `/ressources/guides/choisir-agence-ia-pme`, grille publique de critères appliquée à des agences françaises et à Waimia (« sans note ni classement », `src/content/guides/choisir-agence-ia-pme.json:250`), S36 le livre (« grille publique », `24-tri-R2.tsv:186`) ; K.3.2 le rattache à D23 (« Page comparative D23 / S36 », `31-recos-ahrefs-semrush.md:142`) ; L13 ne crée pas de page, et « meilleure agence ia » s'écrit sur ce guide au lot P3 (2.2) | toutes | `docs/state/30-registre-excellence.md` | 13, 17 | une ligne du registre par manque, avec sa source ; pour l'option des mini-outils : coût en tokens mesuré sur un prototype local, sans clé de production ni paiement réel |
| L14 | L0, V1, L7e, L8, L15 | Menu à cinq portes (Simon, 24/12/2026 ; `29-goal-excellence-pages.md` §19) : Services, Métiers, Tarifs, Cas clients, Ressources, et un bouton d'audit. Formations passe dans Ressources, en tête de sa liste : elle n'est pas au même niveau que les cinq autres. Le mot d'une porte mène à sa page, la flèche ouvre sa liste ; une seule liste pour ordinateur et téléphone, 45 liens de gabarit par page, 28 en tête et 17 au pied, contre 249. Le menu est la VF du modèle navigation-globale (version lue dans la liste à jour, 6.1 ; son 10/10 attend l'arrêt de `29-` §17), en ligne sur toutes les pages depuis le 25/12/2026, sauf les landings, dont l'en-tête est réduit : 27 liens en tête, plus le lien d'évitement, et 17 au pied, sans adresse morte ni redirection. Prérequis, les trois premiers posés au build du 25/12/2026 : (1) les deux pages neuves qu'il lie, `/secteurs`, la porte Métiers, créée par L7e, et `/modeles-ia`, sous Ressources, créée et servie par L15 (L14 dépend de L15, jamais l'inverse), pour qu'aucun lien du menu ne mène à une 404 ni à une redirection ; (2) 3 liens contextuels vers `/cas-usages/standardiser-processus`, écrits par L8 depuis les sources nommées en 4.3 ; (3) 7 liens contextuels, écrits par L8, vers les pages en position 8 à 20 que le nouveau menu ne lie pas : `/ressources/comparatifs/claude-vs-chatgpt-pme` depuis `/ressources/guides/mode-agent-chatgpt-agents-claude` et `/blog/ia-pour-powerpoint-entreprise` ; `/services/mvp-saas` depuis `/services/applications-internes` et `/blog/applications-internes-build-vs-buy-pme` ; `/services/integration-openclaw` depuis `/ressources/guides/openclaw` et `/ressources/comparatifs/hermes-agent-vs-openclaw` ; `/ressources/outils/calculateur-roi-ia` depuis `/ressources/guides/aides-financement-projet-ia` ; (4) relevé GSC et relevé Umami filtré sur la France, avec les clics vers `/services/` et `/formations/` : `src/components/seo/Provenance.astro` ne les compte que dans les blocs `data-cta-intent` des articles, reposés le 25/12/2026 par `packages/papier/suites.mjs` ; ailleurs, lire les pages vues ; contrôle à J+28 de ces pages et des pages du menu actuel. Repli si une requête du top 10 baisse (section 0) : un menu allégé à 105 liens | `/cas-usages/standardiser-processus`, `/ressources/comparatifs/claude-vs-chatgpt-pme`, `/services/mvp-saas`, `/services/integration-openclaw`, `/ressources/outils/calculateur-roi-ia`, en-tête et pied de toutes les pages | menu et pied du nouveau design, dans le générateur (lot n° 2) ; JSON des pages sources des liens contextuels | 5, 10 | liens de gabarit comptés sur le build servi (45 contre 249) ; chaque lien du menu et du pied répond en 200, sans redirection ; les 3 et les 7 liens présents dans le HTML servi ; menu au clavier et à 390×844 (`verifie.mjs --criteres focus`) ; relevé GSC avant et à J+28, retour arrière vers le menu allégé si une requête du top 10 baisse ; 10/10 complet jugé avec V1 |
| L15 | L0, V0, V1, L3 | Page `/modeles-ia` (décision de Simon du 13/12 : le refus du hub du 10/12 est levé, `29-goal-excellence-pages.md` §14) : modèle essay (L3), texte suivi, une section par modalité (texte, image, vidéo, voix), prototype `modeles-ia` du canevas Ressources (version lue dans la liste à jour, 6.1 ; son 10/10 attend l'arrêt de `29-` §17). Elle est en ligne depuis le 25/12/2026 (PR #395), parce que le nouveau menu la lie partout, avec le title et le H1 de 1.4 ; restent le jugement et le relevé. Le lot a ajouté sa ligne au registre 30-, à 1.3 et à 2.2, sa requête à `docs/seo/keywords.json` ; la page au maillage (`src/lib/internal-mesh.ts`, « ajoute la page au registre », `docs/seo/ROUTINE.md:216`) ; trois liens contextuels vers elle dans le texte de `/ressources/guides/llm-rag-dirigeant`, `/ressources/guides/ia-image-entreprise` et `/ressources/guides/ia-video-entreprise`, que la garde de la CI exige dès la mise en ligne ; la requête n'a pas de volume mesuré (1.4) | `/modeles-ia` (nouvelle) | `src/pages/modeles-ia.astro` (la route), JSON de la page et des trois guides, `src/lib/internal-mesh.ts`, `docs/seo/keywords.json`, `docs/state/25-keywords-en-attente.json`, `docs/state/30-registre-excellence.md`, `docs/state/33-refonte-visuelle.md` (comptes), ce document (0, 1.1, 1.3, 1.4, 2.2, 8.3) | 1, 5, 6, 17 | juge sur les critères hors design (1 à 9, 14 à 20, 22, 23) ; page au sitemap servi, requête dans le title, le H1 et les 100 premiers mots (`check-requete-page.mjs`) ; `check-entrants-contextuels` en code 0 ; le lien du menu est posé par L14, qui dépend de ce lot (la preuve « lien depuis le menu » est celle de L14) ; 10/10 complet jugé avec V11 |
| L16 | L0, L14 (pour le seul pied de page : le moniteur et la mesure n'attendent que L0) | Trois travaux de 6.4 qu'aucun autre lot ne porte. (1) Moniteur de `/api/healthcheck` : un workflow planifié du dépôt lit la route en production chaque jour, sans compte externe, sur le modèle de `.github/workflows/robots-watch.yml` et de `scripts/seo-routine/robots-check.mjs` ; il échoue sur une erreur 5xx, une réponse trop lente ou un corps sans `ok: true`, et cet échec envoie la notification GitHub. (2) Mesure du gabarit : un script compte, page par page du sitemap servi, les liens de l'en-tête, du corps et du pied, et le rapport texte/HTML. Départ, build du 23/12/2026 (code de la PR #390), 360 pages : 249 liens de gabarit sur chacune, 220 en tête et 29 en pied, et un rapport texte/HTML de 14 % en médiane, sous 10 % sur cinq pages. (3) Pied de page : celui du nouveau design a 17 liens, contre 29 avant lui, comptés dans les 45 de L14 ; aucune page n'en dépasse 45 au build du 25/12/2026, ce troisième travail est donc sans objet | aucune page publiée ; pied de toutes les pages pour (3) | `.github/workflows/healthcheck-watch.yml`, `scripts/seo-routine/healthcheck-check.mjs`, `scripts/seo-routine/tests/healthcheck-check.test.mjs`, `.github/workflows/ci.yml` (ce test joué), `scripts/mesure-gabarit.mjs` ; pour (3), le pied du nouveau design, dans le générateur | 5 | `healthcheck-check.mjs` en code 0 sur la production, en code 1 sur une réponse 503 et sur un corps sans `ok: true` (test joué en CI) ; un passage du workflow lancé à la main, vert ; `mesure-gabarit.mjs` rend une ligne par page et retrouve le relevé de départ sur le même build ; après L14, 45 liens de gabarit au plus sur chaque page |
| L17 | L0 | Prix, paiement et hébergement décidés par Simon le 24/12/2026 (3.4). L'essentiel est en ligne depuis les PR #393 (commit `dc8305e8`) et #394 (commit `2b6376fa`) : prix fixe et contenu écrit de chaque site, options, cadrage facultatif, application mobile sur devis, son ancien prix refusé par `check-pricing`, entretien, CGV 1.2, paiement en deux moitiés sur les deux pages de tarifs, comptes chez nous par défaut et au nom du client s'il le demande, au même prix ; la PR #392 corrige la dernière page qui mettait tout au nom du client, `/services/integration-openclaw` ; les 54 pages servies qui affichent l'heure à 99 € HT ne la proposent qu'après la livraison ou en hors forfait (build du 24/12/2026). Reste : (1) l'estimateur de `/services/developpement-sur-mesure`, qui affiche encore des heures au build du 25/12/2026 (« Temps de projet estimé », `packages/papier/bin/convertisseur.mjs:89`) ; son prix vient d'heures multipliées par un taux (`src/lib/custom-estimate.ts:3`), quand la réalisation se vend au prix du projet : il ne rend plus qu'une fourchette de prix ; (2) les textes à venir : 66 fichiers de `src/content` et de `src/data` lisent `prix.horaire`, et un lot qui en réécrit un ne propose l'heure que pour les évolutions, après la livraison ; il ne met rien au nom du client d'office, sauf le nom de domaine (CGV, article 16) | `/services/developpement-sur-mesure` | `src/lib/custom-estimate.ts`, `src/sections/project-estimator/Component.astro`, `src/content/services/developpement-sur-mesure.json`, ce document (cette ligne) | 15, 19 | `check-pricing` en code 0 ; sur le HTML servi, l'estimateur ne montre plus d'heures |
| L18 | L0 | Retraits décidés par Simon le 24/12/2026, en ligne depuis la PR #393 (commit `dc8305e8`) : la fiche `/cas-clients/isabelle-diaz-naturopathe` est en 301 vers `/cas-clients` (`src/data/depublished.ts:124`), et aucune page servie ne la lie ; la rétention de `/cas-clients/balzeo`, sans source, est sortie, comme le « lien vers le règlement européen des litiges en ligne » (`29-goal-excellence-pages.md:353`) ; « ETI » est passé de 41 à 16 fichiers de `src/`, parce que nos clients sont des TPE et des PME. Reste : (1) trois passages où le mot décrit encore un client possible, à trancher à la lecture : la réponse de `/implantations/paris` sur les clients visés (`src/content/implantations/paris.json:40`), l'option auto-hébergée de `/ressources/guides/claude-managed-agents` (`src/content/guides/claude-managed-agents.json:496`) et le tableau de choix de `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` ; ailleurs, le mot cite une loi, une aide publique ou un autre prestataire, et il reste ; (2) deux restes qu'aucune page ne sert : `src/pages/equipe/_index.astro:149`, qui parle encore de PME et ETI ; la ligne « Infrastructure ETI » (`src/data/sitemap.ts:567`) ; (3) la carte thématique, où la fiche retirée a encore sa ligne : L1 l'enlève | `/implantations/paris`, `/ressources/guides/claude-managed-agents`, `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | `src/content/implantations/paris.json`, `src/content/guides/claude-managed-agents.json`, `src/content/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia.json`, `src/data/sitemap.ts`, `src/pages/equipe/_index.astro`, ce document (cette ligne) | 5, 15, 18 | la PR liste chaque « ETI » gardé, avec la phrase qui le justifie ; sur le HTML servi, aucun lien vers la fiche retirée et aucun pourcentage de rétention sur `/cas-clients/balzeo` |
| P1 | L0, L1, L2, L7b, L7c, L8, L17, L18, #344 (fusionnée avant de commencer), V4, V9 (jugés avec leurs lots L), L7e et V11 (pour `/services`, modèle hub de 3.14) | règle « Un lot P porte » (6.1) ; chaque PR qui réécrit des pages de service ou de formation les passe de `targets` à `pages` dans `src/data/page-recipes.json`, à commencer par les cinq que L2 en a sorties ; pages qui convertissent, dans l'ordre et avec les gestes de 6.5 : pages audit, dont `/conformite-ia` (exception de 3.3), formations et leur hub `/formations`, piliers et sous-services, services autonomes, catalogue `/services` (les deux hubs sont protégés : toutes leurs requêtes dans ce seul lot, une mesure GSC avant, un relevé J+28), accueil (protégé ; réponse directe en ligne, ordre à régler, section 3.1) : pour `/`, `/services` et `/formations`, un texte neuf est parti avec leur dessin le 25/12/2026 (6.1), P1 le complète ; tarifs, dont `/tarifs/marketing-digital` (exception de 3.4), LP, dont `/lp/hub` (exception de 3.9) et les trois dont le JSON porte encore un `guarantee-block` le 25/12/2026, ce que 3.9 interdit, `/lp/site-web-intelligent`, `/lp/systeme-acquisition` et `/lp/systeme-ia-marketing` (la section servie dit ce que le client garde) ; contact ; les pages d'offres du 24/12, en ligne depuis la PR #393 : `/services/application-mobile` et les trois pages de métier (1.4), puis `/services/ia-marketing`, réécrite en page unique du marketing (6.5) ; il leur reste leurs mots de 2.2 et de 2.9, et le 10/10 ; sur la dernière, la phrase de Simon « marketing digital sans IA » (Q22) y reste, aux trois endroits de son JSON, et la page couvre toute l'offre : publicité, site, référencement, e-mails, marketing automation ; les trois pages dont l'offre associe déjà plusieurs services, `/services/systeme-acquisition`, `/services/systeme-commercial` et `/services/systemes-operationnels-ia`, disent de quoi elle se compose et le prix publié de chaque partie (« des offres qui associent plusieurs services », `29-goal-excellence-pages.md:349`) ; requêtes marquées « à écrire au lot P1 » en 2.2 ; `/services/sequences-de-suivi`, lue par Google le 22/12 et non retenue : l'enrichir, sinon la fusionner (L12, point 3) ; `/formations/ia-entreprise` ajoute « formation ia dirigeant » à son title et à son H1 (2.2) sans en retirer « Formation IA en entreprise », parce qu'elle est protégée sur « formation ia entreprise » (2.6) : 9,7 et 13 impressions au relevé W52, contre 34,8 et 16 impressions pour `/formations`, qui en reste la cible (2.2) ; la cible ne change que si, à l'ouverture de P1, l'export de la semaine classe encore `/formations/ia-entreprise` devant, sur dix impressions au moins : la requête passe alors à elle en 2.2 et dans `keywords.json`, et le hub la lie avec cette ancre ; sinon c'est elle qui lie le hub ; relevé avant et à J+28 ; elle n'écrit pas « certifiante » (Qualiopi qualifie l'organisme, pas la formation) ; `/conformite-ia` remonte en introduction son lien vers `/blog/ai-act-pme-utilisatrice-ia`, qui porte « ai act pme » (à 53 % du corps au build du 22/12/2026) ; H1 de `/services/agent-vocal-ia` et de `/services/seo-geo-contenu` réécrits en 3 lignes au plus au token, requête principale de 1.3 en tête, promesse dans le lede (règle H, 6.1) | table 1.3, étapes considération et décision | JSON des pages, `src/data/page-recipes.json`, `src/pages/index.astro` (accueil) | 1 à 20 | juge 10/10 page par page : son jugement fait la preuve de P1 à P5, aucune commande ne le remplace ; P1 y ajoute `node scripts/check-page-rhythm.mjs` en code 0, les pages de service et de formation de la PR dans `pages`, P3 la photo de signature, P4 le relevé à 28 jours |
| P2 | L0, L1, L5, L6, L7d, L8, L17, L18, V6, V7, V10 (jugés avec leurs lots L) | règle « Un lot P porte » (6.1) ; secteurs, dont `/secteurs/agence` et `/secteurs/therapeutes` (exceptions de 3.5), implantations, cas clients, dont huit pages suivent les exceptions de 3.7, cas d'usage, démonstrations (hors index), dans l'ordre et avec les gestes de 6.5 ; l'offre complète du rang 9 de 3.5 sur chaque page de secteur, hors exceptions ; `/secteurs/agence` ouverte à l'indexation (Simon, 24/12/2026 : marque blanche et sous-traitance acceptées), sur une requête à confirmer dans la page de résultats, « agence seo marque blanche » (260, KD 8) d'abord, puis « création site internet marque blanche » (100, KD 18) et « agence web marque blanche » (80) ; `noindex` de son JSON et `emit: false` de `src/lib/internal-mesh.ts` retirés, trois liens contextuels le même jour, condition A-D4 de l'annexe B réécrite dans la même PR ; relevé J+28 de la collision « cabinet conseil », billet gardé (2.5) ; requêtes « à écrire au lot P2 » ; title et H1 de `/cas-usages/standardiser-processus` proposés en 2.6 (mesure GSC requête par requête avant le changement, revert au relevé J+28 si une requête du top 10 recule de plus de 3 positions (section 0)) ; études du marché local de Toulouse, Lyon et Paris déjà en ligne (Q33, commit `e6fa60f9` du 7/12) : Lyon et Toulouse reçoivent ce qui leur manque encore (3.6) ; les neuf villes hors Bordeaux, qui disent toutes que la journée sur place est facturée, le disent avec la même phrase (3.6) ; une étude ne s'écrit pour Dijon, Lille, Nantes ou Strasbourg que si une source Insee datée existe ; noindex reporté des secteurs sans impression (décision 5 du 14/10, `docs/seo/journal.md:3675`), au plus tôt 28 jours après leur 10/10 (section 2.3) | table 1.3 | JSON des pages ; pour `/secteurs/agence`, aussi `src/lib/internal-mesh.ts`, `docs/seo/keywords.json`, `docs/state/30-registre-excellence.md`, `docs/state/33-refonte-visuelle.md` (comptes) et ce document (0, 1.1 à 1.3, 2.2, 2.4, 2.7, 3.5, annexe A) | 1 à 20 | juge 10/10 page par page |
| P3 | L0, L1, L4, L7a, L7e, L8, L17, L18, V5, V8, V11 (jugés avec leurs lots L), #339 (pour `n8n-prix`, `claude-vs-chatgpt-pme` et `n8n-vs-make`) | règle « Un lot P porte » (6.1) ; guides, comparatifs (sauf `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, écrite par L4), outils (dont `/ressources/outils/calendrier-sorties-claude` et `/ressources/outils/prix-llm-pme`, exceptions de 3.13), diagnostics, pages bespoke, dont les deux guides publiés le 11/12 (`ia-image-entreprise`, `ia-video-entreprise`, PR #382), dans l'ordre et avec les gestes de 6.5 : le hub des prix de Claude et `claude-gratuit` en tête (le second après la révision de la routine, 6.1), leur contenu est prêt et deux sites de Domain Rating 10 et 12 tiennent déjà ces requêtes ; signature avec photo au rang 1 de chaque guide et de chaque comparatif (3.10, 3.11), sauf les trois pages où L4 l'a posée. C'est fait par le nouveau design : au build du 25/12/2026, les 78 pages servies ont la photo et le nom de Simon dans leur ouverture (R5 de la refonte visuelle ; D31 de R1, « signature des articles et JSON-LD Person », `26-reponses-simon-2026-12-10.md:17`) ; lien vers le service en fin de réponse directe, d'abord sur `/ressources/guides/claude-in-chrome-entreprise` et `/ressources/guides/chatgpt-dots` ; section de ressource alignée sur 1.3 dans les pages que liste le contrôle du CTA de L0 (section 0) ; retrait des six H2 sur le choix d'une agence SEO dans `/ressources/guides/audit-geo-pme`, une fois `/ressources/guides/choisir-agence-seo-pme` créée (8.2) ; mesure GSC de « claude team » et de « claude pro » sur le hub et le billet, avant et après (2.3) ; `/ressources/guides/claude-skills`, lue par Google le 21/12 et non retenue : l'enrichir, sinon la fusionner (L12, point 3) ; requêtes « à écrire au lot P3 » | table 1.3 | JSON des pages | 1 à 20 ; photo de D31 : une image `simon-beros` dans l'ouverture de chaque guide et de chaque comparatif du build servi | juge 10/10 page par page ; photo de signature présente sur chaque guide et comparatif servi |
| P4 | L0, L1, L3, L8, L17, L18, V5 (jugés avec leurs lots L), #339 (pour ses douze billets, dont trois nouveaux) | règle « Un lot P porte » (6.1) ; billets et actualités, dans l'ordre et avec les gestes de 6.5, dont `questionnaire-securite-portail-achat` et `gemini-agent-minis-workspace-pme`, servis depuis le 11/12 ; mesure du billet `application-metier-exemples-pme` et de son service, dont les changements sont faits, selon la section 2.3 ; requêtes « à écrire au lot P4 », dont « claude teams plan » ; réponse courte en tête de section et FAQ sur les cinq pages que l'audit Semrush du 30/11/2026 dit « à optimiser » pour les IA (6.4) : `/blog/acces-agent-ia-identifiants-pme`, `/blog/claude-max-pme`, `/blog/fiche-entreprise-chatgpt-business-hub`, `/blog/risques-claude-pme` et `/blog/ai-act-pme-utilisatrice-ia`, héritière en 301 du calendrier de l'AI Act ; liens de `/blog/claude-pro-vs-team` vers le hub des prix, ancres « claude team » et « claude pro » (2.3) : P4 est le seul lot qui écrit ce billet, P3 ne fait qu'y mesurer ces deux requêtes ; title et H1 de `/blog/mods-claude-code-securite-pme` et de `/blog/questionnaire-securite-ia` proposés en 2.6 (mesure GSC requête par requête avant le changement, revert au relevé J+28 si une requête du top 10 recule de plus de 3 positions (section 0)) ; au second, question « Faut-il un logiciel pour les questionnaires de sécurité ? » ; les trois billets avis-prix de #339 (`dust-avis-prix`, `make-avis-prix`, `microsoft-365-copilot-avis-prix`) ont déjà leur ligne de registre, de 1.3 et de 2.2 (14/12) : le lot ne leur doit plus que le 10/10 | table 1.3 | JSON des pages | 1 à 20 | juge 10/10 page par page ; relevé GSC à 28 jours |
| P5 | L0, L1, L7e, L8, L17, L18, V11 (jugés avec leurs lots L) | règle « Un lot P porte » (6.1) ; hubs (sauf `/services` et `/formations`, au lot P1), avec la clôture de 1.1, pages de confiance, remerciement, plan du site et page 404 (hors index, 3.15), légales (écartées de la grille marketing avec raison ; bandeau `cta-band` retiré, ordre de 3.15) ; le titre de Simon, « ingénieur en systèmes IA » (24/12/2026), servi depuis la PR #393 sur `/equipe/simon-beros` et dans les signatures : aucune page n'en écrit un autre ; la phrase des déplacements de `/implantations`, en ligne depuis la PR #394, gardée (3.6) ; `/agence` et `/agence/methode`, dont un texte neuf est parti avec le dessin le 25/12/2026 (6.1) ; le relais par un partenaire là où une page de confiance dit encore le contraire ; requêtes « à écrire au lot P5 » | table 1.3 | pages, dont `src/content/authors/simon-beros.json` | 8, 10, 13, 14 | juge sur les critères applicables |
### 6.3 Rattachement des 15 recommandations « à faire »

Première colonne : libellé exact de `31-recos-ahrefs-semrush.md` (contrôle R).

| Recommandation (31-) | Lot | Page | Action |
| --- | --- | --- | --- |
| A01 / A08 K.3.2 « agent ia gratuit » | L4 | `/blog/agent-ia-gratuit`, `/ressources/guides/agent-ia-definition` | requête au billet (R2 L4-10) ; section courte dans le guide, avec lien |
| A01 « chatbot interne entreprise » | P1 | `/services/base-de-connaissance-ia` | le H2 servi « Chatbot interne d'entreprise : ce que c'est » porte la requête et reste ; title et H1 reviennent à « base de connaissance ia entreprise », le sujet de la page (2.9) |
| A03 « n8n templates » | P3 | `/ressources/templates-n8n` | requête suivie depuis le 22/12 ; title et H1 |
| A01 « hostinger n8n » (K.3.2) | P3 | `/ressources/guides/installer-n8n`, `/ressources/guides/n8n-auto-heberge-rgpd` | section hébergeurs, lien entre les deux |
| I.1 « claude teams plan » (position 38) | P4 | `/blog/claude-pro-vs-team` | requête au billet (« claude teams plan », 31-:77), seule page classée dans GSC ; mots écrits au lot P4 ; title et H1 du billet gardés (page protégée) ; le billet lie le hub « Prix de Claude » |
| I.5 / S30 title et H1 « Claude gratuit en français » | P3 | `/ressources/guides/claude-gratuit` | title, H1, section « Claude en français », tableau des offres, où Free, Pro et Max restent exclus de l'usage professionnel en Europe, comme la page l'écrit déjà |
| I.5 / S30 page prix « pricing claude » | P3 | `/ressources/guides/claude-fonctionnalites-pme` | H2 et FAQ du hub des prix |
| I.6 S33 suivi mensuel visibilité IA Semrush | écartée | Semrush | Semrush non fourni (Q38, `25-reponses-simon-2026-12-07.md:44`) : le relevé GEO reste sur le panel `geo-tracking.csv` |
| K.0 point 7 / K.5.4 Backlink Audit | écartée | `docs/seo/disavow-waimia.txt` | backlinks hors périmètre (« Hors périmètre », `29-goal-excellence-pages.md:16`) ; S57 : fichier préparé, jamais envoyé (« jamais envoyé sans un des trois signaux », `26-reponses-simon-2026-12-10.md:18`) |
| K.2.3 « anthropic academy » (2 400, KD 26) | P1 | `/formations/claude` | question « Claude Academy ou une session : que choisir ? », qui nomme Anthropic Academy (6.5) |
| K.2.3 « consultant seo geo paris » (1 900, KD 24) | P1 | `/services/referencement-ia` | H2 « Consultant GEO ou agence », fondé sur « consultant geo » (480, KD 16 chez Semrush) ; la requête du pack n'est pas suivie : Ahrefs ne lui donne que 10 recherches |
| K.9 S64 suivi de positions Semrush vivant | écartée | Semrush, GSC | Semrush non fourni (Q38) : GSC reste la source unique des positions |
| K.10 exports Ahrefs manquants (Clusters, Traffic share, Search suggestions, Related terms, Overview) | L1 | `docs/seo/keywords.json`, carte thématique | exports présents dans le dossier de Simon (grappes, parts de trafic et pages de résultats comprises), hors du dépôt, qui est public : Ahrefs, du 23/11 au 2/12/2026 ; Semrush, 1er et 2/12/2026. Volumes repris dans `keywords.json` et en 2.2 le 22/12. Les KD de `keywords.json` ne l'ont pas été pour ses 450 requêtes d'avant : ils datent d'octobre 2026 ; seules 178 des 335 requêtes ajoutées le 22/12 y portent un KD de décembre. Les KD de décembre des deux outils sont en 6.5. Les grappes servent à la carte thématique |
| P05 M9 | L1 | `docs/seo/keywords.json` | exports chatbot et ChatGPT présents dans le dossier de Simon : volumes repris en 2.2 le 22/12 ; reste à relire la page de chaque requête chatbot et ChatGPT sur ces exports |
| P05 J6 | #339, puis P3 | `/ressources/comparatifs/*` | avis d'outils rédigés depuis la doc officielle ; la PR #339 est fusionnée par l'orchestrateur après preuve, Simon la relit ensuite (Q35, `25-reponses-simon-2026-12-07.md:41` ; décision de Simon du 14/12) |
### 6.4 Statut final des 20 recommandations « à vérifier »

Recommandations « à vérifier » (`31-recos-ahrefs-semrush.md:20`) : vingt dans 31-. Chacune reçoit ici son statut final, déjà faite, à faire ou écartée (critère 4 de la grille) : faite avec sa preuve, à faire avec son lot, ou écartée avec sa source. Première colonne : libellé exact de 31- (contrôle R). Chaque ligne qui vise une page ou une requête a été relue le 11/12 sur le HTML servi du build de `main` e806be08 (worktree `audit-visuel`), title, H1 et texte, et sur `keywords.json`, celle de l'application mobile sur le build du 24/12/2026 (commit `d879c744`) ; les lignes d'outil, d'indexation, de moniteur, de rapport Semrush et de FAQ par grappe gardent la mesure de 31-. Règle de comptage, la même pour les vingt lignes : la requête est présente quand ses mots pleins y sont dans leur ordre, mots vides et pluriel admis, sans mot plein intercalé ni « intelligence artificielle » pour « ia » ; c'est le comptage de la revue Ahrefs et Semrush (« expression exacte après normalisation », `31-recos-ahrefs-semrush.md:217`), mots vides en plus. Trois lignes sont faites, K.2.2, K.2.3 « formation ia entreprise » et P05 D17, avec leur preuve servie ; seize restent à faire, chacune avec l'écart encore mesuré sur la page servie ou dans `keywords.json` ; une est écartée.

| Recommandation (31-) | Statut | Lot | Action, preuve ou raison |
| --- | --- | --- | --- |
| P05 « formation ia dirigeant » | à faire | P1 | « formation ia dirigeant » est la requête principale de `/formations/ia-entreprise` (2.2) ; ces mots s'ajoutent au title et au H1 au lot, relevé avant et à J+28 (P1, 6.2) |
| A01 « meilleure agence ia » | à faire | P3 | « meilleure agence ia » à écrire sur `/ressources/guides/choisir-agence-ia-pme` (2.2) |
| A01 « automatisation des processus rh » | à faire | P2 | « automatisation des processus rh » est la requête principale de `/cas-usages/rh` (2.9) ; title et H1 au lot |
| A01 / P05 « agent ia comptable » | à faire | L1 | la page cible `/secteurs/comptabilite` (2.2) l'écrit déjà, en H2 et en FAQ (`src/content/secteurs/comptabilite.json:132`, `:78`) ; reste le reciblage de `keywords.json`, qui la vise encore sur `/cas-usages/finance-comptabilite`, au lot L1 |
| I.1 « agence n8n » | à faire | P1 | forme exacte « agence n8n » au title ou au H1 de `/services/automatisation-n8n` ; page protégée : règle de la section 0 (mesure avant, retour arrière à J+28) |
| I.2 « agence intelligence artificielle » (1 000, KD 52) | à faire | P1 | « agence intelligence artificielle » à écrire sur l'accueil (2.2) ; page protégée : règle de la section 0 |
| I.2 « agence chatbot » (260, KD 8) | à faire | P1 | « agence chatbot » au title ou au H1 de `/services/agent-support-client` (2.2) |
| I.5 / S30 faire indexer claude-gratuit | à faire | L12 | contenu et liens livrés ; `/ressources/guides/claude-gratuit` passe le premier jour des demandes (`docs/state/26-indexation-a-demander.md`, ligne 6), une fois le nouveau site en ligne (6.1, L12) : Googlebot l'a reçue le 16/10 (code 200, statistiques d'exploration de Search Console, export hors dépôt), mais l'inspection d'adresse ne lui donne aucune date de lecture de W42 à W52 (`gsc-index.json`) ; hors index au 23/12 |
| K.2.2 grappe Make, Zapier, no-code | faite | - | H1 servi « Agence d'automatisation Make pour PME » (`src/content/services/automatisation-make.json:133`, build de `main` e806be08) : « agence automatisation make » avec le seul mot vide « d' » ; comparatif servi `/ressources/comparatifs/n8n-vs-make` (la page `/ressources/comparatifs/n8n-vs-make-vs-zapier`, servie au 11/12, y renvoie en 301 depuis le 21/12, `src/data/depublished.ts:122`) |
| K.2.3 « formation ia entreprise » (1 000) | faite | - | title et H1 servis du hub `/formations` : « Formation IA en entreprise » (`src/content/formations/index.json:4`, `:94`, build de `main` e806be08), avec le seul mot vide « en » ; reste le rang, mesuré dans GSC (« formation ia entreprise », relevé W52 : `/formations` à 34,8 avec 16 impressions, `/formations/ia-entreprise` à 9,7 avec 13 impressions) : la cible reste le hub, et le lot P1, qui écrit les deux pages, ne la change que selon la règle de sa fiche (6.2) |
| K.2.3 Content Gap Ahrefs (claude prix 1 800, prix claude 1 100, claude tarif 900, claude team 500, claude max 600) | à faire | P3 | le title servi du hub des prix porte « Prix de Claude 2026 » (`src/content/guides/claude-fonctionnalites-pme.json:5`), donc déjà « prix claude » avec un mot vide ; restent « claude prix » et « claude tarif » sur ce hub (2.2), en H2 et FAQ (6.3) |
| K.3.1 n8n : « cloud privé », « Make ou Zapier », « données sensibles » (OPSC) | à faire | P1 | « données sensibles » est déjà dans le JSON (`src/content/services/automatisations/automatisation-n8n.json:191`) ; « Make ou Zapier » est servi, dans le titre d'une carte ; reste « cloud privé », absent du HTML servi, dans le champ lexical de `/services/automatisation-n8n`, livrable de la recette de page (6.1) |
| K.3.1 FAQ par grappe (ia entreprise, chatbot, chatgpt entreprise) | à faire | P3 | questions de longue traîne en H2 ou en FAQ des guides piliers : questions GEO et FAQ de la recette de page (6.1) |
| K.3.2 « formation n8n » (800, KD 2) et « formation agent ia » (400, KD 2) | à faire | L1 | « formation n8n » est faite : title et H1 servis de `/formations/n8n` (`src/content/formations/n8n.json:3`, `:99`) ; « formation agent ia » : le H1 servi de `/formations/agents-ia` la porte au pluriel (« Formation agents IA », `src/content/formations/agents-ia.json:101`) ; reste le reciblage de `keywords.json`, qui la vise encore sur `/formations/claude` (2.2), au lot L1 |
| K.3.2 « meilleure agence ia » (400, KD 0) | à faire | P3 | même action que la ligne A01 « meilleure agence ia » |
| K.10 Semrush SEO Writing Assistant | écartée | - | Semrush non fourni (Q38) : l'outil n'est pas accessible |
| P04 §4.4 31 erreurs 5xx (Ahrefs) | à faire | L16 | moniteur de disponibilité sur `/api/healthcheck`, par un workflow planifié du dépôt, sans compte externe |
| P04 §26.3 5 articles « contenu à optimiser » pour les IA (AI Search, Semrush) | à faire | P4 | réponse courte en tête de section et FAQ sur les cinq pages de l'audit du 30/11/2026, nommées en P4 (6.2) ; questions GEO de la recette de page (6.1) |
| P04 §26.3 132 pages « rapport texte/HTML faible » et 298 liens par page (Semrush) | à faire | L14, L16 | liens par page et rapport texte/HTML mesurés sur le build servi (L16) ; le menu à cinq portes a remplacé le méga-menu le 25/12/2026 (45 liens de gabarit par page contre 249, `29-goal-excellence-pages.md` §19), et le pied est passé de 29 à 17 liens ; L14 garde ses prérequis, le relevé à J+28 et son repli sur un menu allégé |
| P05 D17 application mobile | faite | - | condition remplie (« si le service est vendu », `R1-decisions.md:27`) : `/services/application-mobile` est servie depuis la PR #393 ; title « Développement d'application mobile iOS et Android » (`src/content/services/applications-internes/application-mobile.json:4`), mêmes mots au H1 ; dès 3 000 € HT, prix fixé par Simon le 24/12/2026 ; reste à la faire lire par Google (6.5) |

### 6.5 Ordre du travail (60 pages)

Ordre des pages dans les lots P1 à P4, de la plus gagnable à la moins gagnable ; les autres pages viennent après, dans l'ordre de 1.3, en commençant par `/services/agents-ia` et `/ressources/outils/charte-ia-entreprise`, dont la demande monte. La demande d'indexation attendait la mise en ligne du nouveau site, faite le 25/12/2026 (6.1, L12) ; les gestes ci-dessous attendent leur lot. Relevés : exports Ahrefs (23/11 au 2/12/2026) et Semrush (1er et 2/12/2026), hors du dépôt, qui est public ; requêtes de 2.2 au 24/12/2026.

- **Valeur** : somme, sur les requêtes de la page en 2.2, de volume × intention × facilité ; deux variantes d'une requête (mêmes mots, autre ordre, accent ou pluriel) comptent une fois. Une requête promise à une page à créer (1.4) compte pour elle, pas pour la page qui la porte en attendant. Volume : le volume prudent, ou les impressions GSC de la page sur la requête (W51) quand elles le dépassent. Intention, lue dans les mots de la requête : décision 100 %, considération 60 %, information 20 %. Facilité : 100 moins le KD le plus haut, jusqu'à un KD de 30, et zéro au-delà ; 50 % sans KD (zéro pour « le chat mistral », nom de produit) ; 100 % si la page est déjà entre 5 et 20 (W51), ou si un site de Domain Rating 12 ou moins est dans le top 10. Refait sur le relevé W52, l'ordre est le même : quatre valeurs bougent de moins de 5 %. Semrush est seul à mesurer 62 % de la valeur de P1 ; ses volumes divisés par deux, les huit pages qui suivent `/formations` restent parmi les dix plus fortes de P1. Elles y restent aussi quand on note à 20 % les 76 requêtes de décision, sur 243, que les exports disent informationnelles (« agence google ads », « devis seo ») : la publicité garde la tête, WordPress passe du 3e au 10e rang. La règle de mots est gardée, parce que « agence », « devis » ou « freelance » cherche un prestataire ; la lecture de la page de résultats tranche avant l'écriture (2.1, règle 7). La valeur classe, elle ne prédit pas de clics : entre 4 et 10, nos pages en reçoivent 0,84 %, et 1,47 % sans le guide Claude in Chrome (GSC, 23/10 au 17/12/2026). 68 % du volume de 2.2 est au-dessus de 30 de KD ; 20 pages de conversion sur 163 portent 78 % de la valeur. Une requête d'offre de ces exports qui vaut 300 ou plus est en 2.2, ou dans `25-keywords-en-attente.json` si sa page est à créer. 219 autres sont laissées, chacune avec sa raison : 137 nomment une ville autre que Bordeaux ; 32 cherchent une offre que le site ne vend pas : formations SEO, GEO ou Copilot et audit UX, écartés par Simon (24/12/2026) ; 22 sont proches d'une requête inscrite ou d'une tête hors de portée ; 17 nomment un logiciel ou un éditeur ; 9 sont un nom propre, un lieu, un superlatif ou une phrase sans offre ; 2 relèvent de l'e-commerce. Le SEO, le site et la publicité par ville ne se visent qu'à Bordeaux (« ne pas viser », `docs/strategy/18-absorption-seo-virtuoseweb.md:59`), et l'agence e-commerce ne se vise pas (« ne pas viser », `docs/strategy/18-absorption-seo-virtuoseweb.md:58`).
- **Qui y est** : les pages servies qui valent 500 ou plus, et des pages plus petites qu'un geste mesuré attend. Des deux pages à créer (1.4), l'une vise une requête sans volume mesuré, l'autre aucune : elles n'y sont pas. Les trois pages de secteur dont les requêtes de création de site sont parties vers la page du métier gardent leur ligne : elles la lient. Pour rester à soixante lignes, trois sortent le 24/12/2026 ; leur geste reste à leur lot : `/secteurs/formation` (314 ; la question de 8.5, qui nomme Qualiopi et le CRM), `/blog/application-metier-exemples-pme` (90 ; un exemple dans l'industrie) et `/ressources/guides/automatisation-factures-fournisseurs-pme` (43 ; « Quel outil pour automatiser les comptes fournisseurs ? », et « circuit de validation » nommé à l'étape 5). Restent dehors quatre guides où l'on cherche un outil, pas une agence (`/ressources/guides/claude-design`, `/ressources/guides/claude-cowork`, `/ressources/guides/claude-skills`, `/ressources/guides/hermes-agent`), `/services/webflow`, qui vaut zéro (« agence webflow » a un KD de 31 chez Ahrefs), et `/blog/formation-ia-cpf-qualiopi` : nos sessions ne sont pas présentées comme éligibles au CPF. Les contenus à créer sont en 8.2.
- **Passent devant leur valeur** : `/audit-ia-pme` et `/formations`. C'est le cœur de l'offre, et un concurrent de Domain Rating 38 est 2e sur « audit ia » et sur « formation ia entreprise » avec les mêmes types de page, la première liée par trois domaines seulement (export Ahrefs de ses pages les plus fortes).
- **KD** : Ahrefs, puis Semrush, décembre 2026. `keywords.json` garde pour ses requêtes d'avant le KD Semrush d'octobre : 16 des 45 KD Semrush de la table diffèrent du sien (« agence ia », 42 ici, 58 dans le fichier) ; on classe sur ceux d'ici. **Aperçu IA** : présent sur 64 % des requêtes de décision mesurées dans les exports, 75 % des requêtes d'information, 88 % des requêtes de considération ; mais sur 71 des 78 requêtes de décision de 2.2 où il a été mesuré. Partout, la réponse de tête vise donc la citation : 40 à 60 mots, un chiffre daté, puis une grille ou un modèle que la réponse de Google ne donne pas.
- **Tendance** : trois derniers mois contre moyenne de douze (Ahrefs, requêtes de 2.2 à 100 recherches ou plus). L'offre tient (rapport médian 1,01 sur 207 requêtes) ; Claude (0,69 sur 72) et les autres outils (0,69 sur 28) reculent. « Agent ia entreprise » passe de 500 à 988 recherches, « charte ia entreprise » de 150 à 358, « claude cowork » de 20 000 à 3 389 : la demande de n8n, de Make ou de Claude Cowork ne justifie plus un lot.
- **État** : l'index lu le 23/12/2026 contre le site du 24/12/2026 (PR #393, commit `dc8305e8`). « à jour », Google a lu la version en ligne ; « ancien title », il a lu un autre title ; « ancien texte », le même title sur un autre texte ; « hors index », aucune version. Le 24/12, les prix, les CGV et les ressources proposées ont changé presque partout : une seule des soixante pages reste à jour. Une page réécrite entre dans la liste de L12 le jour de sa fusion.
- Un title ou un H1 change après lecture de la page de résultats (2.1, règle 7) ; une page protégée garde son relevé avant et à J+28.
- **Effet lent** : sur les requêtes SEO, les sites suivis dans les exports qui sont dans le top 10 ont un Domain Rating de 42 à 72 (Ahrefs, 30/11/2026), contre 9 pour le nôtre. `/services/seo-geo-contenu` se juge donc deux fois, à J+28 puis six mois après la lecture par Google, sur cinq requêtes qui n'ont encore aucune impression au relevé W52 (« consultant seo », « freelance seo », « devis seo », « accompagnement seo », « agence référencement naturel »), avec l'export hebdomadaire de `scripts/seo-routine/gsc-performance.mjs`. Base W52, sur sa requête principale : « agence seo pme », 239 impressions, aucun clic, position 37,3 ; 468 impressions en W51 : le volume d'impressions bouge seul, on juge la position.

| Lot | Page | Valeur | Requête principale | Volume | KD | Intention | Aperçu IA | État | Geste |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P1 | `/audit-ia-pme` | 724 | `audit ia` | 800 | 0 / 20 | décision | oui | ancien texte | ordre resserré à dix sections (3.3) ; « c'est quoi, combien ça coûte » dès l'accroche ; « audit IA en entreprise » dans le texte |
| P1 | `/formations` | 1 080 | `formation ia` | 6 398 | 14 / 52 | considération | oui | ancien texte | protégée ; écrire « IA générative » ; questions sur les formations gratuites et l'acculturation (8.5) |
| P1 | `/services/publicite-en-ligne` | 19 563 | `agence google ads` | 5 400 | n.m. / 29 | décision | n.m. | ancien texte | écrire « agence SEA » et « social ads » en introduction, « expert SEA » dans le texte ; H2 « Référencement payant : agence, consultant ou freelance » et « Google Analytics et plan de mesure » ; « Audit Google Ads » pour le diagnostic de 45 minutes |
| P1 | `/services/seo-geo-contenu` | 7 867 | `agence seo pme` | 90 | n.m. / 18 | décision | n.m. | ancien title | H2 « Accompagnement SEO : agence, consultant ou freelance » et « Netlinking », qui définit le backlink ; question « Devis SEO » ; « consulting SEO » dans le texte |
| P1 | `/services/wordpress` | 6 779 | `agence wordpress` | 5 400 | n.m. / 44 | décision | n.m. | ancien title | trois H2 renommés : « Maintenance de site WordPress : contenu et prix », « Agence SEO WordPress », « Agence WooCommerce » ; question « Agence, consultant, expert ou freelance » ; « développement WordPress » dans le texte |
| P1 | `/services/ia-marketing` | 5 370 | `agence ia marketing` | 140 | n.m. / 37 | décision | n.m. | ancien title | réécrite le 24/12/2026, page unique du marketing, une section par sujet, qui lie la page de ce sujet (2.3) : la faire relire ; garder « marketing digital sans IA » (Q22) ; la page couvre la publicité, le site, le référencement, les e-mails et le marketing automation |
| P1 | `/services/audit-seo-technique` | 5 339 | `agence audit seo` | 1 000 | 2 / 19 | décision | oui | ancien title | « agence » au H1 ; H2 « Audit de référencement naturel : en ligne ou par un consultant » ; questions « Audit SEO WordPress » et « Audit sémantique : à quoi sert-il ? » ; « audit SEO complet » et « audit de positionnement » dans le texte |
| P1 | `/services/application-mobile` | 4 709 | `développement application mobile` | 996 | 9 / n.m. | décision | oui | hors index | créée le 24/12/2026 : la faire lire |
| P1 | `/services/landing-pages-tunnels` | 3 812 | `création landing page` | 150 | 3 / n.m. | décision | oui | ancien title | définition de la landing page en 50 mots, en tête ; H2 « Agence CRO : audit de conversion et tests A/B » |
| P1 | `/services/redaction-seo-contenu` | 3 666 | `agence rédaction seo` | 174 | 7 / 19 | décision | non | ancien title | H2 « Rédaction web : agence ou rédacteur freelance » ; « tarif » dans le H2 du prix ; question « Content marketing » ; « agence éditoriale » et « création de contenu web » dans le texte |
| P1 | `/services/maintenance-growth` | 3 170 | `maintenance site internet` | 1 300 | n.m. / 24 | décision | n.m. | ancien title | H2 « Contrat de maintenance : contenu, délais, prix » ; question « Webmaster freelance ou contrat de maintenance ? » |
| P1 | `/services/applications-internes` | 2 732 | `application métier sur mesure` | 313 | n.m. / 13 | décision | n.m. | ancien texte | H3 « Une application web » en H2 « Développement d'application web », « agence » et « sur mesure » dessous ; « création d'application métier » et « intranet » dans le texte ; après la révision de la routine (6.1) |
| P1 | `/services/developpement-sur-mesure` | 2 136 | `développement logiciel sur mesure` | 604 | 1 / 23 | décision | oui | hors index | le title porte la requête ; H1 « Développement de logiciel sur mesure : l'outil que le marché ne vend pas » ; la faire lire ; « création de logiciel sur mesure », « agence de développement IA » et « développement IA sur mesure » dans le texte |
| P1 | `/tarifs/marketing-digital` | 1 825 | `prix site internet` | 1 200 | 9 / 38 | considération | oui | ancien texte | H1 « Prix d'un site internet et du marketing digital » ; prix du 24/12/2026 en ligne ; question « Y a-t-il des devis ? » en « Devis de site internet : un bon de commande à la place », qui nomme le site vitrine |
| P1 | `/services/shopify` | 1 723 | `agence shopify` | n.m. | n.m. / n.m. | décision | n.m. | ancien title | H2 « SEO Shopify » en « Agence SEO Shopify et e-commerce », avec l'audit d'une boutique et son prix ; « consultant SEO e-commerce » dans le texte |
| P1 | `/services/crm-scoring-routing` | 1 419 | `automatisation crm` | 149 | 1 / n.m. | considération | oui | ancien texte | H2 « Intégration de CRM : HubSpot, Pipedrive, Salesforce » ; « intégrateur CRM », « agence CRM » et « consultant CRM » dessous |
| P1 | `/` | 1 297 | `agence ia` | 1 199 | 37 / 42 | décision | oui | ancien texte | protégée ; réponse courte sous un H2 « agence IA » (3.1) ; « intégrateur IA » et « entreprise IA » dans le texte |
| P1 | `/services/prospection-automatisee` | 1 258 | `agence de prospection b2b` | 1 000 | n.m. / 26 | décision | n.m. | ancien texte | « Agence de prospection B2B » au title, prix gardé ; « agence de prospection commerciale » dans le texte ; vérifier d'abord que l'offre couvre la prospection demandée |
| P1 | `/services/sur-mesure-headless` | 1 254 | `développement web sur mesure` | 506 | 1 / 16 | décision | oui | ancien texte | « agence de développement web sur mesure » dans un H2 ; « entreprise de développement web » et « développement de site internet » dans le texte ; question « CMS : définition » (8.5) |
| P1 | `/services/referencement-ia` | 1 243 | `agence geo` | 2 900 | n.m. / 31 | décision | n.m. | ancien title | H2 « Consultant GEO ou agence » ; question « GEO, GSO, AEO : même métier ? » |
| P1 | `/services/consultant-ia-claude` | 1 017 | `conseil ia` | 450 | 31 / 39 | décision | oui | ancien texte | title « Conseil IA pour PME : consultant, missions et prix », « conseil IA » au H1 ; H2 « Cabinet de conseil IA » et « Agence conseil IA » ; H2 « Consultant, expert, freelance ou cabinet : qui choisir » en « Expert IA, consultant, freelance ou cabinet : qui choisir » |
| P1 | `/services/systemes-operationnels-ia` | 998 | `agence automatisation` | 720 | 0 / 34 | décision | oui | ancien texte | protégée ; title et H1 portent la requête ; écrire « solution IA pour entreprise » et « consultant en automatisation » ; « automatisation ia entreprise » : lire d'abord la page de résultats Google, et si elle ne montre que des guides, comme DuckDuckGo le 23/11, la donner au guide `/ressources/guides/taches-a-automatiser-pme` (2.5) |
| P1 | `/services/site-web-ia` | 995 | `création site internet pme` | 140 | 33 / 12 | décision | n.m. | ancien texte | H2 « Refonte de site internet : ce qui change, ce qui se garde », la requête du guide, en « Agence de refonte de site : prix fixe, sans devis, et ce qui se garde » ; question « Devis de refonte ou de site e-commerce : un bon de commande à la place » ; « création de site » seul est hors de portée (KD 34 à 87 selon la forme) ; sur la requête principale, le 23/11, DuckDuckGo ne montrait que des guides (« 100 % guides », `docs/strategy/18-absorption-seo-virtuoseweb.md:56`) : si Google fait de même, title « Agence web pour PME : création et refonte de site », pour « agence web pme » (110, KD 11 / 6) et « agence refonte site web » (350, KD 1 / 17) |
| P1 | `/services/implementation-ia-pme` | 940 | `intégration ia` | 260 | n.m. / n.m. | décision | n.m. | hors index | « Intégration IA » au title et au H1, « intégration de l'IA en entreprise » dans le texte ; question « Agence de transformation digitale ou agence IA : quelle différence ? » |
| P1 | `/formations/chatgpt` | 911 | `formation chatgpt` | 1 400 | 4 / n.m. | considération | oui | à jour | question « Formation ChatGPT gratuite » (8.5) ; « agence ChatGPT » va au service (2.2) |
| P1 | `/services/site-internet-artisan` | 903 | `création site internet artisan` | 590 | 1 / 7 | décision | oui | hors index | créée le 24/12/2026 : la faire lire |
| P1 | `/services/donnees-reporting` | 823 | `agence data ia` | 110 | n.m. / 16 | décision | n.m. | ancien title | « Agence data IA » au title et au H1, qui portent alors aussi « agence data » (720, KD 18) : des mots pour une offre déjà vendue, pas l'axe data que D18 laisse en attente (annexe A) ; garder la question sur le conseil data, elle dit ce que la page ne couvre pas ; « reporting financier » (8.5) |
| P1 | `/services/erp-crm-sur-mesure` | 816 | `erp sur mesure` | 249 | 0 / n.m. | décision | oui | ancien texte | « ERP pour PME » et « intégrateur ERP » dans le texte |
| P1 | `/services/site-internet-avocat` | 798 | `création site internet avocat` | 385 | 0 / 13 | décision | oui | hors index | créée le 24/12/2026 : la faire lire |
| P1 | `/services/systeme-acquisition` | 757 | `agence de génération de leads` | 880 | n.m. / 14 | décision | n.m. | ancien title | title et H1 réécrits le 24/12/2026, avec la requête : la faire relire |
| P1 | `/formations/claude` | 614 | `formation claude` | 742 | 3 / 19 | considération | oui | ancien title | question « Claude Academy ou une session : que choisir ? », qui nomme Anthropic Academy |
| P1 | `/services/seo-local` | 589 | `agence seo local` | 450 | 3 / 31 | décision | oui | ancien title | question « SEO local : consultant, freelance ou agence ? » |
| P1 | `/services/site-internet-expert-comptable` | 463 | `création site internet expert comptable` | 210 | n.m. / 15 | décision | oui | hors index | créée le 24/12/2026 : la faire lire |
| P1 | `/services/social-selling-ia` | 324 | `agence social selling` | 390 | n.m. / 17 | décision | n.m. | ancien title | « Agence social selling » au title et au H1 |
| P2 | `/implantations/bordeaux` | 6 248 | `agence ia bordeaux` | 51 | n.m. / 16 | décision | n.m. | ancien texte | protégée, title et H1 gardés ; H2 « Site web et référencement à Bordeaux » en deux, « Agence web à Bordeaux » et « Agence SEO à Bordeaux » ; « agence de référencement », « consultant SEO », « expert SEO » et « marketing digital », chacun avec « Bordeaux », dans le texte ; phrase « agence SEA, Google Ads » et lien vers la publicité |
| P2 | `/secteurs/industrie-logistique` | 1 266 | `ia industrie` | 122 | 2 / 19 | information | oui | ancien texte | H2 « ERP pour l'industrie et logiciel de production : acheter, relier ou développer » ; « logiciel de gestion de stock » dessous |
| P2 | `/secteurs/immobilier` | 732 | `ia immobilier` | 422 | 2 / n.m. | information | oui | ancien texte | H2 « Hektor, Apimo, Modelo : quand le logiciel métier suffit » en « CRM immobilier : Hektor, Apimo, Modelo » ; H2 « Création de site et référencement pour agence immobilière » |
| P2 | `/implantations/lyon` | 622 | `agence ia lyon` | 350 | n.m. / 19 | décision | n.m. | ancien texte | trois blocs à ajouter (3.6) : une tâche type en tableau, de la demande reçue au devis en brouillon (rang 3) ; un cas client (rang 5) ; l'audit gratuit, le sprint et le prix du pilote (rang 7) |
| P2 | `/implantations/toulouse` | 464 | `agence ia toulouse` | 210 | 5 / 18 | décision | oui | ancien texte | trois blocs à ajouter (3.6) : la consultation de prix, déjà racontée en prose, en tableau (rang 3) ; les deux cas d'Occitanie (rang 5) ; l'audit gratuit, le sprint et le prix du pilote (rang 7) |
| P2 | `/implantations/strasbourg` | 373 | `agence ia strasbourg` | 110 | n.m. / 6 | décision | n.m. | ancien texte | protégée ; H2 « Former l'équipe à Strasbourg » en « Formation IA à Strasbourg » |
| P2 | `/secteurs/juridique` | 192 | `avocat ia` | 326 | 6 / n.m. | information | oui | ancien texte | lien vers `/blog/ia-cabinet-avocats` une fois l'article publié (8.2) ; il prend « ia juridique gratuit » ; H2 « Création de site internet pour notaire » ; pour l'avocat, garder la phrase qui lie `/services/site-internet-avocat` |
| P2 | `/secteurs/comptabilite` | 56 | `automatisation comptable` | 218 | 0 / n.m. | information | oui | hors index | H2 « Sage et Pennylane : brancher plutôt que remplacer » en « Logiciel de cabinet comptable : Sage, Pennylane » ; garder la phrase qui lie `/services/site-internet-expert-comptable`, sans H2 de création de site |
| P2 | `/secteurs/batiment` | 31 | `ia btp` | 167 | 6 / n.m. | information | oui | ancien texte | garder le H2 « ERP BTP sur mesure : quand le logiciel du marché ne suffit pas » et y lier le comparatif, page de « logiciel btp », lié aujourd'hui plus haut seulement, dans la section sur l'assistant IA d'un artisan ; garder la phrase qui lie `/services/site-internet-artisan`, sans H2 de création de site ; la faire relire |
| P3 | `/ressources/guides/claude-fonctionnalites-pme` | 6 145 | `claude prix` | 1 300 | 1 / 32 | considération | oui | ancien texte | contenu prêt, lu par Google le 21/12 ; « Claude pricing » dans un H2 et une question (6.3), « Claude price » dans la réponse de tête |
| P3 | `/ressources/guides/claude-gratuit` | 3 702 | `claude gratuit` | 1 010 | 14 / 50 | information | oui | hors index | contenu prêt : la faire lire ; puis « en français » au title et au H1 (6.3) |
| P3 | `/ressources/guides/refonte-site-internet` | 2 605 | `refonte site internet` | 1 400 | 1 / 25 | décision | oui | ancien texte | contenu prêt : la faire relire ; lien vers `/services/site-web-ia` dans la réponse directe |
| P3 | `/ressources/comparatifs/meilleurs-crm-pme` | 2 138 | `meilleur crm pme` | 140 | n.m. / 32 | considération | n.m. | ancien texte | H2 « CRM français pour PME », prix lus chez les éditeurs ; « CRM SaaS » dans le texte ; « CRM commercial » dans un H2 |
| P3 | `/ressources/comparatifs/logiciel-gestion-chantier-btp` | 1 474 | `logiciel btp` | 1 168 | 24 / n.m. | considération | oui | ancien texte | H2 « Planning de chantier : le critère qui sépare vraiment » en « Logiciel de planning de chantier » ; H2 à ajouter, « Logiciel de devis et facture bâtiment », sous le tableau qui compare déjà les devis ; lien vers `/secteurs/batiment` remonté |
| L4 | `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme` | 814 | `quelle ia choisir en 2026` | 110 | n.m. / n.m. | considération | n.m. | ancien texte | protégée ; H2 « ChatGPT ou Gemini : lequel choisir ? » ; lien vers le service remonté (63 % du texte, build du 22/12/2026) |
| P3 | `/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche` | 778 | `crm sur mesure` | 216 | 0 / 13 | décision | oui | ancien texte | H2 « CRM assurance » et « CRM transport » |
| P3 | `/ressources/guides/claude-in-chrome-entreprise` | 739 | `claude extension` | 770 | 1 / 27 | information | oui | ancien title | protégée ; seul geste, le lien vers le service en fin de réponse de tête (77 % du texte, build du 22/12/2026) |
| P3 | `/ressources/comparatifs/claude-vs-chatgpt-pme` | 730 | `claude vs chatgpt` | 1 600 | 4 / 24 | considération | oui | ancien texte | protégée ; title et H1 portent la requête, rien à réécrire ; lien vers `/services/integration-claude` dans la réponse directe |
| P3 | `/ressources/guides/cahier-des-charges-site-internet` | 507 | `cahier des charges site internet` | 1 000 | n.m. / n.m. | considération | n.m. | hors index | H2 « Maquette de site web » et « Mentions légales » (8.5) |
| P3 | `/ressources/guides/gemini` | 489 | `gemini entreprise` | 483 | 2 / n.m. | information | oui | ancien title | H2 « Sept façons d'obtenir Gemini » en « Gemini : prix des sept offres et ce que chacune contient » (« gemini prix », 700, KD 6) |
| P3 | `/ressources/guides/openclaw` | 444 | `openclaw` | 74 000 | n.m. / 69 | information | n.m. | ancien texte | garder le lien vers `/services/integration-openclaw` que L8 pose sous le coût réel, ancre « prix de l'intégration d'OpenClaw » |
| P3 | `/ressources/guides/claude-api` | 338 | `claude api` | 5 147 | 0 / 41 | information | oui | ancien texte | contenu prêt, lu par Google le 22/12 ; à portée, « claude api pricing » (624, KD 19) et « clé api claude » (105), pas « claude api » |
| P4 | `/blog/refonte-site-seo-sans-perdre-trafic` | 821 | `refonte seo` | 880 | n.m. / 15 | décision | n.m. | hors index | contenu prêt : la faire lire ; lien vers `/services/site-web-ia` dans la réponse directe |
| P4 | `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | 682 | `exemple de tableau de bord` | 880 | n.m. / 29 | information | n.m. | ancien texte | H2 « Exemple de tableau de bord », un modèle par service (commercial, financier) ; H2 « KPI marketing » (8.5) |
| P4 | `/blog/facture-electronique-reception-pme` | 616 | `facturation électronique date` | 1 000 | n.m. / 10 | information | n.m. | ancien texte | title « Facturation électronique : dates 2026 et 2027 pour une PME » ; calendrier en tableau, par taille d'entreprise ; annuaire et plateforme gratuite en questions (8.5) |
| P4 | `/blog/audit-site-internet-pme` | 569 | `audit site internet` | 1 300 | n.m. / 32 | décision | n.m. | ancien texte | premier H2 « Audit de site web : corriger ou refaire ? » ; « audit de site web » dans la première phrase |

## 7. Dépendances de Simon

Ce que la délégation couvre est tranché dans le document ; ce qui dépend d'outils non fournis ou des liens externes est écarté (section 0, section 6.3). Restent deux dépendances extérieures ; chacune bloque seulement ce qu'elle nomme. Simon a dit quand il s'en occupe (24/12/2026) : les accords à la fin, les demandes d'indexation une fois le nouveau site en ligne, ce qu'il est depuis le 25/12/2026 (6.1). Le comptage des visites est tranché : « Non, laisse » (24/12/2026, `29-goal-excellence-pages.md:355`). Rien d'autre ne lui est redemandé.

| Nature | Dépendance | Ce qui est bloqué | Question exacte |
| --- | --- | --- | --- |
| accord client | citations des huit clients sans citation publiée (S98, Q32) | témoignage de ces huit clients (A-D28) | Les dix accords sont donnés (« Relance accords clients », `25-reponses-simon-2026-12-07.md:46`). Deux citations sont en ligne (`pullQuote_fr` de `src/content/cases/balzeo.json:207` et de `src/content/cases/desangles-peinture.json:225`) : elles ne sont pas redemandées. Restent Amploi, Inbound Value, Brow.X, airess.net, sprinkable.com, Createca, Izakaya Marrakech et Les Carnets de Montpellier, dont la citation a été retirée le 24/12/2026. Pour Izakaya Marrakech, le nom et la fonction sont donnés (« Izakaya Marrakech est le site d'Olivier Nacimiento, chef cuisinier », `26-reponses-simon-2026-12-10.md:9`) : seul le texte est demandé. À lui poser à la fin (Simon, 24/12/2026) : « Pour chacun de ces huit clients, quel texte exact puis-je citer ? Et, pour les six premiers, sous quel nom et quelle fonction ? » |
| geste dans un compte | demandes d'indexation Search Console (lot L12) | lecture par Google de 135 pages : 84 hors index et sans date de lecture, 48 dont il garde une ancienne version, 3 lues avant que leur interdiction d'indexation soit retirée ; jusque-là, une page que Google ne relit pas seul reste « version non lue » (6.1), et la redirection de L5 attend avec elle | Répondu le 24/12/2026 : Simon fera ces demandes quand le nouveau site sera en ligne (6.1), pas avant. Il l'est depuis le 25/12/2026 : L12 peut lui remettre la liste refaite de `docs/state/26-indexation-a-demander.md`, dix adresses par jour |

S'y ajoute une relecture déjà décidée, sans question nouvelle : le texte de la relance à trois jours (PR #330, « Simon les relit ensuite », `29-goal-excellence-pages.md:245`). Tant que Simon ne l'a pas relu, la variable qui allume l'envoi n'est pas posée (L7a) ; aucun lot n'attend ce geste. MailerLite, les liens Cal et le dépôt public se voient, eux, à la mise en ligne du nouveau site, faite le 25/12/2026 (« Reporté à la mise en ligne du nouveau site », `29-goal-excellence-pages.md:354`) ; aucun lot ne les attend.

La question sur l'accent bleu (Q4 de 33-) n'est plus posée : Simon a choisi la direction visuelle les 22 et 23/12/2026. Elle remplace D28, et le lot V3 de 33- est sans objet.

## 8. Contenu à publier par silo et cluster

Section écrite le 14/12/2026 et remesurée le 25/12/2026, après la fusion de la PR #387 (ressource propre à chaque silo, garde `check-lead-magnet-silo`, skill `livrer-article-silo`), celle de la PR #393 (46 pages proposent une ressource plus proche de leur sujet) et les publications de la routine du 14 au 25/12, pour la demande de Simon « livrer un article dans chaque sillo/cluster qui propose le bon lead magnet et créer les meilleurs tunnel » (`29-goal-excellence-pages.md` §15). Les skills d'article par silo sont appelés par la routine SEO existante (`docs/seo/ROUTINE.md`) : aucune seconde tâche planifiée (décision du 14/12, `29-goal-excellence-pages.md:247`, relayée par l'orchestrateur). La routine lit cette section en lecture seule ; elle ne l'écrit pas. Le tableau 8.2 ne porte aucun statut : l'état d'un article vit dans `docs/seo/calendrier-editorial.json` (`statut`), seule source de l'avancement.

### 8.1 Règles de lecture pour la routine

- Une ligne = un article à publier. Colonne « Entrée » : un identifiant du calendrier (la routine suit alors 4.2 de `docs/seo/ROUTINE.md`, l'angle du calendrier restant une hypothèse que sa recherche en ligne confirme ou corrige) ou `à créer` (la routine crée l'entrée avec la requête de la ligne, lit d'abord la page de résultats dans Google, que les exports ne contiennent pas, et change de requête si elle n'y voit que des outils ou des particuliers ; elle ajoute la page au maillage et passe la requête de `docs/state/25-keywords-en-attente.json` à `docs/seo/keywords.json` (« ajoute la page au registre », `docs/seo/ROUTINE.md:216`)). Si la recherche ne trouve aucun angle propre, l'entrée passe à « abandonné » et la création du jour se prend à la ligne suivante : c'est la règle de la routine, pas une décision à renvoyer à Simon.
- Ordre de prise : colonne « Rang ». Rang 1 : entrées « planifié » du calendrier, par `semainePrevue`. Rang 2 : contenus à créer, dont la demande est mesurée, dans l'ordre de leur valeur (volume prudent × intention × facilité, en ne comptant que les requêtes de difficulté 30 au plus). Rang 3 : entrées « idée » du calendrier. À rang égal, la skill `livrer-article-silo` fait tourner les silos. Le rang ne remplace pas les règles 4.0 et 4.1 de la routine (actualité du jour, page qui perd) : elles passent avant.
- Pas de ligne nouvelle sans demande mesurée, un volume ou des impressions GSC : 13 des 15 requêtes prises au calendrier sont absentes des exports. L'actualité du jour en est exceptée.
- Une requête, une page : la requête d'une ligne n'est pas dans la table 2.2 (aucune requête de la table 2.2 n'est reprise ici). Exception signalée en gras, ligne `idee-anthropic-academy-cours-gratuits` : la requête du calendrier appartient déjà à `/formations/claude`.
- Silo : clé de `SILOS` (`src/data/taxonomies.ts:28`), c'est le champ `category` du JSON ; `node scripts/check-silos.mjs` le contrôle. Le calendrier ne porte pas de silo : la colonne « Silo » rattache la ligne par son sujet (jugement de rédaction, relu par la routine). Lead magnet : la ressource propre du silo, `SILOS[silo].leadMagnet` (`src/data/taxonomies.ts`), clé de `LEAD_MAGNETS` (`src/data/conversion.ts:134`) ; c'est le champ `lead_magnet` du JSON (`src/content.config.ts:489`). Le contrôle CO de l'annexe B relit cette clé ligne par ligne. Page cible sous `/blog/`, `/ressources/guides/` ou `/ressources/comparatifs/` selon le type ; un article neuf s'écrit avec l'illustration obligatoire de la routine (moteur B de `waimia-illustration`).
- Cluster : champ `cluster` de `docs/seo/keywords.json` du silo (liste en 8.3) ; « série IA par métier » pour les satellites de secteur (`docs/seo/ROUTINE.md:174`).
- Tout fait d'une ligne vient du calendrier ou d'une source citée ; une règle, un chiffre ou un prix qui ne figure dans aucune source relue le jour de la rédaction ne s'écrit pas (`docs/seo/ROUTINE.md`, 5.3).

### 8.2 Articles à publier (25 lignes)

| Rang | Silo | Cluster | Entrée | Requête cible | Type | Page cible | Pilier et guide à mailler | Lead magnet | Source de la priorité |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | conformite | conformite | `idee-cnil-decisions-automatisees-pme` | `décision automatisée rgpd ia` | article | `/blog/decision-automatisee-rgpd-ia-pme` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, planifié W53 ; flux CNIL du 11/12 ; volume non mesuré |
| 1 | conseil | secteurs (série IA par métier) | `idee-ia-metier-juridique` | `ia cabinet d'avocats` | article | `/blog/ia-cabinet-avocats` | `/secteurs/juridique`, `/services/consultant-ia-claude` | `diagnostic-maturite-ia` | calendrier, planifié W53 ; `/secteurs/juridique` republié le 7/12, aucun billet de la série ; 10 recherches seulement : l'article vise « ia juridique gratuit » (1 300, KD 7), ce que font les outils gratuits et où le secret professionnel les interdit, puis mène au secteur ; la routine change la requête de l'entrée |
| 1 | automatisation | automatisation | `idee-zapier-erreurs-etapes-ia` | `zapier gestion des erreurs` | article | `/blog/zapier-erreurs-etapes-ia` | `/services/automatisations`, `/ressources/guides/taches-a-automatiser-pme` | `grille-taches-a-automatiser` | calendrier, planifié 2027-W01 ; aucun billet sur la gestion d'erreurs de Zapier : `make-gestion-erreurs-ia` et `workflow-erreur-n8n-ia` couvrent Make et n8n, `rg -il autoreplay src/content` : 0 fichier ; volume non mesuré |
| 1 | formation | formation | **`idee-anthropic-academy-cours-gratuits`** | **`anthropic academy`, déjà portée par `/formations/claude`** | article | `/blog/anthropic-academy-cours-claude` | `/formations/claude`, `/ressources/guides/financement-formation-ia-opco` | `plan-montee-en-competence-ia-equipe` | calendrier, planifié 2027-W01 ; requête de 800 en 2.2 (« anthropic academy »), bloc K.2.3 au lot P1 : l'article ne s'écrit que sous une autre requête que la recherche trouve (tensoria.fr publie deux pages sur le sujet, collecte des concurrents du 7/12, écrite au calendrier) ; sinon « abandonné » |
| 2 | automatisation | automatisation | à créer | `plateforme agréée facturation électronique` | comparatif | `/ressources/comparatifs/plateforme-agreee-facturation-electronique-pme` | `/services/automatisations`, `/ressources/guides/automatisation-factures-fournisseurs-pme` | `grille-taches-a-automatiser` | 6 600, KD 28 ; « logiciel facturation électronique » 2 900, KD 54 ; « plateforme facturation électronique » 880, KD 44 ; « laquelle pour une PME » : plateformes prises dans la liste officielle, prix lus chez les éditeurs ; `/blog/facture-electronique-reception-pme` garde la date et y mène ; « plateforme de facturation électronique gratuite » (4 400, KD 24) quitte alors le billet pour cette page, parce que c'est un choix de plateforme |
| 2 | applications | application-metier | à créer | `logiciel gestion pme` | comparatif | `/ressources/comparatifs/logiciel-gestion-pme` | `/services/applications-internes`, `/blog/applications-internes-build-vs-buy-pme` | `modele-cahier-des-charges-application-metier` | 2 100, KD 35 ; « logiciel gestion entreprise » 900, KD 10 ; « logiciel de gestion commercial » 800, KD 2 ; « logiciel gestion client » 600, KD 5 ; acheter, relier ou faire développer ; le billet « développer ou acheter » y mène |
| 2 | acquisition | seo | à créer | `meilleure agence seo` | guide | `/ressources/guides/choisir-agence-seo-pme` | `/services/systeme-acquisition`, `/ressources/guides/audit-geo-pme` | `grille-audit-visibilite-ia-geo` | 1 600, KD 35 ; « meilleur consultant seo » 400, KD 20 ; « comment choisir son agence seo » 170, KD 9 ; critères pour choisir, sans classement inventé, sur le modèle de `/ressources/guides/choisir-agence-ia-pme`, étape considération et clôture `APPEL15` comprises (1.2, à la création) ; les six H2 du sujet, de « Comment choisir son agence SEO : cinq signaux d'alerte » à « Trois questions de PME sur le SEO », quittent le guide `audit-geo-pme`, qui garde un lien vers celui-ci : même livraison que la création du guide, ou lot P3 si elle ne l'a pas fait |
| 2 | claude | claude | à créer | `ia claude avis` | article | `/blog/claude-avis` | `/ressources/guides/claude-ia`, `/services/integration-claude` | `guide-achat-claude-pme` | 260, KD 0 ; « claude ai avis » 500 ; « claude avis » 170 ; sur le modèle de `/blog/make-avis-prix` : ce que l'outil fait bien, ses limites, son prix (en Europe, Free, Pro et Max excluent l'usage professionnel : une entreprise prend Team, Enterprise ou l'API), d'après l'usage réel de Waimia et rien d'autre |
| 2 | applications | application-metier | à créer | `application web` | article | `/blog/application-web-definition` | `/services/applications-internes`, `/blog/application-metier-exemples-pme` | `modele-cahier-des-charges-application-metier` | 1 300, KD 3 ; « application web et site web » 150 ; définition et différence avec un site web |
| 2 | commercial | commercial | à créer | `lead magnet` | article | `/blog/lead-magnet-pme` | `/services/systeme-commercial`, `/ressources/guides/devis-automatise` | `checklist-systeme-commercial-automatise` | 1 600, KD 21 ; définition, exemples de PME ; mot absent du site |
| 2 | acquisition | seo | à créer | `maillage interne` | article | `/blog/maillage-interne-seo` | `/services/systeme-acquisition`, `/ressources/guides/audit-geo-pme` | `grille-audit-visibilite-ia-geo` | 1 600, KD 22 ; méthode, avec nos propres pages en exemple |
| 2 | web | web | à créer | `arborescence site web` | article | `/blog/arborescence-site-web` | `/services/site-web-ia`, `/ressources/guides/cahier-des-charges-site-internet` | `grille-audit-site-internet` | 1 600, KD 27 ; 5 contenus publiés dans le silo (8.3) |
| 2 | donnees | donnees | à créer | `tableau de bord rh` | article | `/blog/tableau-de-bord-rh-pme` | `/services/donnees-reporting`, `/blog/tableau-de-bord-pme-quelles-donnees-suivre` | `modele-tableau-de-bord-pme` | 1 200, KD 19 ; 2 contenus publiés, le silo le moins fourni (8.3) |
| 2 | agents | agents-ia | à créer | `agent conversationnel` | article | `/blog/agent-conversationnel` | `/services/agents-ia`, `/ressources/guides/agent-ia-definition` | `grille-cadrage-agent-ia` | 350, KD 7 ; définition ; `/services/agent-support-client` y mène |
| 3 | claude | claude | `idee-claude-connecteur-microsoft-365-ecriture` | `claude connecteur microsoft 365` | article | `/blog/claude-connecteur-microsoft-365` | `/ressources/guides/claude-ia`, `/services/integration-claude` | `guide-achat-claude-pme` | calendrier, idée ; changelog Claude du 9/12 ; le hub des prix, le guide MCP et le calendrier des sorties citent ce connecteur, aucune page n'en détaille le réglage ; volume non mesuré |
| 3 | conformite | conformite | `idee-avatar-video-ia-entreprise` | `avatar ia entreprise loi` | article | `/blog/avatar-video-ia-entreprise` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conformite | conformite | `idee-blog-entreprise-ecrit-ia-mention` | `article de blog écrit par ia mention obligatoire` | article | `/blog/blog-entreprise-ecrit-ia-mention` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conformite | conformite | `idee-bloquer-agents-ia-messagerie-salaries` | `bloquer application tierce google workspace ia` | article | `/blog/agents-ia-messagerie-salaries-controle` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; depuis le 17/12 l'entrée ne garde que Microsoft Entra et la règle « à écrire dans la charte », parce que `/blog/google-workspace-agents-ia-mcp` traite Google Workspace : la routine change la requête à la prise ; volume non mesuré |
| 3 | conformite | conformite | `idee-bot-prise-notes-client-reunion` | `bot prise de notes réunion client rgpd` | article | `/blog/bot-prise-notes-client-reunion` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conformite | conformite | `idee-page-securite-publique-pme` | `trust center pme` | article | `/blog/page-securite-publique-pme` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conformite | conformite | `idee-ia-entretien-professionnel` | `ia entretien professionnel` | article | `/blog/ia-entretien-professionnel` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; volume non mesuré |
| 3 | conseil | conseil | `idee-pret-boost-ia-bpifrance` | `pret boost ia bpifrance` | article | `/blog/pret-boost-ia-bpifrance` | `/services/consultant-ia-claude`, `/ressources/guides/accompagnement-ia-pme` | `diagnostic-maturite-ia` | calendrier, idée ; chiffres de plateya.fr à ne pas reprendre sans source primaire ; volume non mesuré |
| 3 | conformite | conformite | `idee-exporter-conversations-chatgpt-business` | `exporter conversations chatgpt business` | article | `/blog/exporter-conversations-chatgpt-business` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; recherche du 20/12 (fils du forum OpenAI sur l'export d'un espace d'équipe) ; l'entrée demande de trancher à la source la contradiction d'OpenAI entre sa page sur les données et son aide ; volume non mesuré |
| 3 | conformite | conformite | `idee-anonymiser-document-avant-ia` | `anonymiser document avant chatgpt` | article | `/blog/anonymiser-document-avant-ia` | `/conformite-ia`, `/blog/ai-act-pme-utilisatrice-ia` | `charte-ia-entreprise` | calendrier, idée ; collecte du 20/12 (page d'un concurrent) ; l'entrée demande la différence entre pseudonymisation et anonymisation selon la CNIL, à confirmer par la recherche ; volume non mesuré |
| 3 | claude | claude | `idee-claude-quick-write-dictee` | `claude dictée vocale` | article | `/blog/claude-quick-write-dictee` | `/ressources/guides/claude-ia`, `/services/integration-claude` | `guide-achat-claude-pme` | calendrier, idée ; veille du 22/12 (dictée de Claude dans les applications), « Quick Write » absent de `src/content` (`rg -il "Quick Write" src/content` : 0 fichier) ; volume non mesuré |

Lignes livrées depuis le 14/12 et retirées de la table, par le statut « publié » du calendrier : `idee-data-act-changement-fournisseur-ia` (commit `d93079f6`, 20/12, `/blog/data-act-changement-fournisseur-ia`), `idee-ia-metier-immobilier` (commit `78a7e5b5`, 21/12, `/blog/ia-agence-immobiliere`), `idee-gemini-decision-2-classification` (commit `4f3c7019`, 23/12, `/blog/gemini-decision-2-automatisation`), `idee-impulsion-ia-2027-dialogue-social` (commit `243f5393`, 24/12, `/blog/impulsion-ia-2027-dialogue-social`) et `idee-aides-regionales-diagnostic-ia` (commit `758ac2e2`, 25/12, `/blog/aides-regionales-diagnostic-ia`). Le commit `78a7e5b5` fusionne aussi les comparatifs n8n, Make et Zapier : `/ressources/comparatifs/n8n-vs-make-vs-zapier` est redirigée en 301 vers `/ressources/comparatifs/n8n-vs-make` (`src/data/depublished.ts:122`), et la ligne `idee-zapier-erreurs-etapes-ia` reste ouverte (aucun billet sur la gestion d'erreurs de Zapier). Trois entrées du calendrier sont ajoutées à la table : `idee-exporter-conversations-chatgpt-business`, `idee-anonymiser-document-avant-ia` et `idee-claude-quick-write-dictee`. `idee-claude-3d-builds-industrie`, idée du 25/12 sans volume mesuré, n'y est pas (8.1). `idee-ia-metier-therapeutes` (« ia thérapeute ») non plus : D12, la santé comme marché, n'est pas ouverte pour l'instant (Simon, 24/12/2026), et l'annexe A n'ajoute aucune page santé (A-D29) ; l'entrée est « abandonné » au calendrier depuis le 23/12/2026. Les entrées de type « révision » du calendrier n'ont pas de ligne en 8.2 : la table ne porte que des articles.

Le silo `studio` n'a pas d'article : son pilier est `/agence`, il n'a pas de guide (`guide: undefined`, `src/data/taxonomies.ts:121`) et aucun contenu éditorial n'y est rattaché ; le garder sans ligne est un choix, pas un oubli.

### 8.3 Silos, clusters et lead magnets : état mesuré le 25/12/2026

Contenus = fichiers de `src/content/blog`, `guides` et `comparatifs` dont `category` vaut le silo, y compris `n8n-vs-make-vs-zapier`, redirigé en 301 le 21/12 et conservé en noindex. « Sans champ » = contenus sans `lead_magnet`. « Autre clé » = contenus dont le `lead_magnet` n'est pas celui du silo (`SILOS[silo].leadMagnet`, `src/data/taxonomies.ts`). Pièce jointe : le magnet du silo porte un `attachments` dans `LEAD_MAGNETS` (`src/data/conversion.ts:134`). Clusters : `docs/seo/keywords.json`, champ `cluster`, nombre de requêtes de la clé entre parenthèses.

| Silo | Contenus | Sans champ `lead_magnet` | Clusters de `keywords.json` | Lead magnet du silo | Pièce jointe | Autre clé | Écart |
| --- | --- | --- | --- | --- | --- | --- | --- |
| automatisation | 30 | 1 | `automatisation` (41 requêtes), `automatisation-outils` (1), `n8n` (13), `make` (4) | `grille-taches-a-automatiser` | non (outil en ligne) | 5 | aucun : l'outil porte sur le sujet |
| agents | 36 | 0 | `agents-ia` (53), `agents` (11), `service-client` (19) | `grille-cadrage-agent-ia` | oui, PDF | 8 | aucun : ressource propre au silo depuis la PR #387 |
| claude | 74 | 6 | `claude` (169), `claude-agents` (1) | `guide-achat-claude-pme` | oui, PDF | 32 | aucun : `kit-conformite-claude-entreprise`, `checklist-90-jours-claude` et `pack-skills-claude-pme` existent aussi, avec pièces jointes |
| web | 5 | 0 | `web` (61) | `grille-audit-site-internet` | oui, PDF | 0 | aucun |
| applications | 8 | 0 | `application-metier` (46) | `modele-cahier-des-charges-application-metier` | oui, PDF | 0 | aucun : ressource propre au silo depuis la PR #387 |
| commercial | 7 | 0 | `commercial` (33), `automatisation-commerciale` (2) | `checklist-systeme-commercial-automatise` | oui, PDF | 1 | aucun : ressource propre au silo depuis la PR #387 |
| acquisition | 17 | 0 | `geo` (20), `seo` (30), `marketing` (29) | `grille-audit-visibilite-ia-geo` | oui, PDF | 2 | aucun : ressource propre au silo depuis la PR #387 |
| donnees | 2 | 0 | `donnees` (10) | `modele-tableau-de-bord-pme` | oui, PDF | 0 | aucun |
| conseil | 23 | 2 | `conseil` (37), `audit` (21), `agence` (35), `secteurs` (56) | `diagnostic-maturite-ia` | non (outil en ligne) | 7 | aucun : l'outil porte sur le sujet |
| conformite | 24 | 1 | `conformite` (29), `conformité` (4) | `charte-ia-entreprise` | oui, PDF | 2 | aucun |
| formation | 9 | 0 | `formation` (35) | `plan-montee-en-competence-ia-equipe` | oui, PDF | 0 | aucun : ressource propre au silo depuis la PR #387 |
| studio | 0 | 0 | `villes` (36), `methode` (3) | `diagnostic-maturite-ia` | non (outil en ligne) | 0 | sans objet : pas de contenu éditorial |

Lecture. (1) Chacun des six silos qui n'avaient pas de ressource propre (agents, applications, commercial, donnees, formation, acquisition) en a une depuis la PR #387 (fusionnée le 22/12/2026, commit `7eace139`) : `grille-cadrage-agent-ia`, `modele-cahier-des-charges-application-metier`, `checklist-systeme-commercial-automatise`, `modele-tableau-de-bord-pme`, `plan-montee-en-competence-ia-equipe` et `grille-audit-visibilite-ia-geo`, avec une page sous `/ressources/outils/` et un PDF livré par e-mail. La clé de chaque silo se lit dans `SILOS[silo].leadMagnet` ; le lot L13 (6.2) n'a plus à créer ces ressources. (2) Le silo `donnees` a 10 requêtes suivies depuis le 22/12 (« kpi marketing », « tableau de bord excel », « agence data ») pour 2 contenus, et une ligne en 8.2. (3) 57 contenus portent un `lead_magnet` autre que celui de leur silo (colonne « Autre clé ») : le fichier du contenu fait foi pour la page (1.3), et la garde `check-lead-magnet-silo` ne compare pas cette clé à celle du silo (8.4). Les onze contenus publiés du 15 au 25/12 portent la clé de leur silo. Ces 57 ne sont pas des fautes : 46 pages ont reçu le 24/12 la ressource qui prolonge leur sujet, celle d'un autre silo quand elle y répond mieux (la grille de cadrage d'un agent sur le guide Claude Managed Agents) ; aligner un contenu sur son silo est une décision de contenu, hors de ce document. (4) Chaque cluster de `keywords.json` figure dans la colonne « Clusters » ci-dessus, et le contrôle CO relit cette colonne. `secteurs` (56 requêtes) est rattaché à `conseil` : ses articles sont les lignes « série IA par métier » de 8.2 (juridique), satellites des pages de `src/content/secteurs/`. `automatisation-outils` (1 requête, le comparatif `n8n-vs-make-vs-zapier`, dont la cible est devenue `/ressources/comparatifs/n8n-vs-make`) et `claude-agents` (1 requête, le billet `trier-emails-entrant-claude-n8n`) sont rattachés à `automatisation` et à `claude` : chacun a déjà sa page cible en 2.2 et la ligne de son silo (Zapier, connecteur Microsoft 365) les prolonge sans nouvelle page. `villes` (36 requêtes, 35 servies par les pages d'implantation, 1 par une page de secteur en 2.2) est rattaché à `studio` et n'a pas de ligne en 8.2, par raison : ses pages sont les implantations, pas des articles, et la routine ne crée pas de page locale qui suppose une présence que le site n'affiche pas (« Ce qui ne se crée pas », `docs/seo/ROUTINE.md:212`). (5) 10 des 235 contenus n'ont pas de champ `lead_magnet` : c'est la liste déclarée de `scripts/data/lead-magnet-silo-sans-champ.json`, qui ne fait que diminuer ; la garde refuse tout contenu publié depuis le 14/12 sans champ (8.4). La routine renseigne le champ sur chaque contenu qu'elle crée ou révise, sans campagne de rattrapage ; c'est un écart déclaré, pas une dette cachée.

### 8.4 Tunnel de chaque article

Même chaîne pour toutes les lignes de 8.2 (aucun tunnel par silo à reconstruire) :

1. L'article porte `category` (silo) et `lead_magnet` (clé de 8.2). Depuis le 25/12/2026, un billet annonce sa ressource une fois, au milieu du texte (`demande`, `packages/papier/formulaires.mjs:64`) : un formulaire pour un PDF ; pour un outil en ligne, un lien vers sa page, où se trouve le formulaire. Un guide ou un comparatif montre la ressource de ses sections ou, si aucune n'en porte, celle du silo (`injectTunnel`, `src/lib/internal-mesh.ts`) ; il lira son champ `lead_magnet` après L4 (section 0). La fin d'un article propose l'appel de 15 minutes, puis ce que son intention appelle (audit, service, formation, diagnostic, ressource ; `planCta`, `src/lib/cta-intent.ts`), et l'audit dans une phrase quand rien d'autre n'y mène : « un article finit sur un appel de quinze minutes » (`packages/papier/rend.mjs:155`) ; L3 la règle sur l'étape (3.12).
2. Le formulaire de la ressource est à deux champs, e-mail professionnel et entreprise facultative (D31, `R1-decisions.md:41`) et poste vers `POST /api/lead-magnet` avec la clé du magnet (`src/pages/api/lead-magnet.ts`). La case de la lettre, décochée, s'y ajoute : l'adresse n'entre dans MailerLite et dans l'audience Resend que si elle est cochée, et une inscription qui échoue est signalée à l'équipe (PR #390, commit `b5536192`).
3. E-mail de livraison par Resend, avec la pièce jointe de la clé quand elle en a (champ `attachments` des entrées de `LEAD_MAGNETS`, objet ouvert à `src/data/conversion.ts:134`) ; le diagnostic et le calculateur de ROI joignent un rapport PDF calculé sur les réponses (`TOOL_SLUGS`, `src/lib/lead-magnet-delivery.ts:157`) ; `grille-taches-a-automatiser` envoie le lien de l'outil et le récapitulatif, sans pièce jointe.
4. Relance personnelle à J+3 : l'e-mail de Simon, une seule question, refus en un clic (confirmation en GET, annulation en POST), par `/api/relance/refus`, exclue de l'ISR, qui retirait les paramètres signés du lien (`astro.config.mjs:124`, PR #390, commit `b5536192`). Il est planifié chez Resend juste avant l'e-mail de livraison, qui porte le lien de refus ; il est annulé si la livraison échoue, et rien n'est planifié vers les messageries grand public de sa liste (`isPersonalMailbox`, `src/lib/relance.ts:45`). C'est la PR #330, fusionnée par l'orchestrateur après preuve ; l'envoi et son annonce restent éteints tant que `RELANCE_SECRET` manque : L7a les prouve, et la variable se pose une fois le texte relu par Simon (section 7).
5. CTA d'étape : l'appel de 15 minutes sur un contenu éditorial, l'audit de 45 minutes sur l'accueil et les services (D31, `R1-decisions.md:41`). Confirmation sous le formulaire, sans quitter la page (`envoyee`, `src/scripts/papier-formulaires.ts:158`) ; `/bienvenue/livre-blanc` n'a aucun lien entrant au build du 25/12/2026, le lot L7a l'y relie ; elle propose l'audit de 45 minutes, que les lots L7e et P5 remplacent par l'appel de 15 minutes (1.3, 3.15) ; mesure : l'événement `lead_magnet_requested`, émis quand l'API accepte la demande (`src/scripts/papier-formulaires.ts:44`) et compté par un objectif et un entonnoir Umami (`docs/mesure-des-leads.md:38`, `:40`) ; `lead_magnet_downloaded` est une étiquette d'e-mail chez Resend (`src/lib/lead-magnet-delivery.ts:374`), pas un événement Umami.

Gardes qui contrôlent la chaîne : `node scripts/check-silos.mjs` (silo), `node scripts/check-tunnels.mjs` (lien guide, lien service, ressource gratuite, lien audit), `node scripts/check-ai-tells.mjs` et `node scripts/check-no-emdash.mjs` (voix), `node scripts/seo-routine/check-calendar.mjs` (calendrier), et `node scripts/check-lead-magnet-silo.mjs` (CI, étape « Gate lead magnet de silo », `.github/workflows/ci.yml:253`) ; à part, la suite « Test · lettre et outils gratuits » (`.github/workflows/ci.yml`, PR #390, commit `b5536192`) joue les formulaires, leurs routes et les e-mails, pannes comprises. La garde du lead magnet contrôle cinq choses (`scripts/check-lead-magnet-silo.mjs:7-14`) : chaque silo a un `leadMagnet` qui est une clé de `LEAD_MAGNETS` ; le `lead_magnet` d'un contenu est une clé de `LEAD_MAGNETS` ; un contenu publié depuis le 14/12/2026 a son champ ; un contenu sans champ figure dans la liste déclarée de 10 contenus ; la liste ne cite aucun contenu qui a gagné son champ. Ce que ces gardes ne contrôlent pas : que le `lead_magnet` d'un contenu soit celui de son silo ou celui de 8.2 (57 contenus portent une autre clé, 8.3), que la ressource soit annoncée dans le corps de l'article et que les liens vers le pilier et le guide soient posés ; la routine le relit dans le journal. L'égalité avec la clé du silo se compare à la main avant le push, comme l'écrivent le skill (« se compare à la main », `.claude/skills/livrer-article-silo/SKILL.md:29`) et la routine (« se compare à la main », `docs/seo/ROUTINE.md:202`) ; le contrôle CO de l'annexe B de ce document relit l'égalité sur la table 8.2 seulement.

Skill de livraison : `.claude/skills/livrer-article-silo/SKILL.md`, appelé par la routine (« Article de silo » en 4.2, `docs/seo/ROUTINE.md:202`). Il choisit la ligne de 8.2 (écarte les lignes dont le JSON de la page existe ou dont l'entrée du calendrier est « publié » ou « abandonné », prend le rang le plus bas, puis tourne sur les silos à rang égal), pose `category`, `lead_magnet` et le maillage de la ligne, puis rejoue `check-silos`, `check-lead-magnet-silo`, `check-tunnels`, `check-entrants-contextuels`, `check-hero-illustrations`, `check-ai-tells` et `check-no-emdash` avant le push (`.claude/skills/livrer-article-silo/SKILL.md:39-45`).

### 8.5 Questions sans réponse, par silo (92)

Questions cherchées dans Google, lues dans les exports Ahrefs et Semrush (23/11 au 2/12/2026, hors du dépôt) et confrontées au texte servi le 22/12 : 33 absentes du site, 59 traitées à moitié. Quatre ont leur réponse en ligne au build du 24/12/2026 : « marketing automation », « stratégie digitale » et « webmarketing » sur `/services/ia-marketing`, « créer une application mobile » sur `/services/application-mobile` ; restent 88. Chacune se répond sur la page nommée, en H2 de préférence, en question de FAQ si c'est une objection, par 40 à 60 mots qui se suffisent, au lot qui écrit cette page ; aucune page n'est créée pour elles. Volume prudent, puis difficulté la plus haute des deux outils.

| Silo | Questions | À écrire d'abord | Page qui répond | Lot |
| --- | --- | --- | --- | --- |
| acquisition | 8, dont 4 absentes | « sea » (12 100, KD 39) : le site vend la publicité sans jamais écrire le mot ; puis « stratégie de contenu » (2 400, KD 28) | `/services/redaction-seo-contenu` : « content marketing », « stratégie de contenu » ; `/services/publicite-en-ligne` : « sea », « campagne google ads » ; `/services/seo-geo-contenu` : « backlink », « google discover » ; `/services/ia-marketing` : « stratégie digitale », « webmarketing » | P1 |
| commercial | 8, dont 1 absente | l'annuaire (8 100, KD 28) et la plateforme gratuite (4 400, KD 24 ; au billet tant que le comparatif des plateformes agréées de 8.2 n'est pas créé), réponses relues sur impots.gouv.fr le jour de l'écriture | `/blog/facture-electronique-reception-pme` : « annuaire facturation électronique », « plateforme de facturation électronique gratuite », « format facture électronique », « e reporting facturation électronique » ; `/services/systeme-commercial` : « entonnoir de prospection » ; `/services/cold-email-b2b` : « mail de prospection » ; `/ressources/comparatifs/meilleurs-crm-pme` : « tableau crm » ; contenu de 8.2 : « lead magnet » | P1, P3, P4 |
| claude | 8, dont 2 absentes | « claude cli » (2 315, KD 28), puis « claude for excel » (500, KD 15) ; NotebookLM tient en une question du guide Gemini | `/ressources/guides/gemini` : « notebook llm » ; `/ressources/guides/installer-claude-code` : « claude cli » ; `/ressources/guides/claude-fonctionnalites-pme` : « connecter claude a adobe » ; `/ressources/guides/claude-code-entreprise` : « claude code security » ; `/blog/claude-microsoft-copilot-pme` : « claude for excel » ; `/ressources/comparatifs/claude-platform-vs-openai-platform` : « chatgpt api key » ; `/blog/claude-code-skills` : « taste skill claude » ; contenu de 8.2 : « claude ai avis » | P3, P4 |
| donnees | 8, dont 6 absentes | « tableau de bord excel » (1 600, KD 14), sans mettre « Excel » au title ni au H1 tant que le modèle à télécharger est un PDF ; « reporting financier » (700, KD 0) | `/services/donnees-reporting` : « dataviz », « reporting financier » ; `/blog/tableau-de-bord-pme-quelles-donnees-suivre` : « kpi marketing », « tableau de bord commercial », « tableau de bord projet » ; `/ressources/outils/modele-tableau-de-bord-pme` : « tableau de bord excel » ; `/services/seo-geo-contenu` : « kpi seo » ; contenu de 8.2 : « tableau de bord rh » | P1, P3, P4 |
| web | 8, dont 0 absente | « landing page définition » (600, KD 5), en tête du service ; « maquette site web » (720, KD 21) et les mentions légales, en H2 du guide | `/services/site-web-ia` : « comment créer un site internet » ; `/blog/audit-site-internet-pme` : « core web vitals » ; `/ressources/guides/cahier-des-charges-site-internet` : « mentions légales site internet », « maquette site web » ; `/services/wordpress` : « plugin seo wordpress » ; `/services/landing-pages-tunnels` : « landing page définition » ; `/services/sur-mesure-headless` : « cms def » ; contenu de 8.2 : « arborescence site web » | P1, P3, P4 |
| automatisation | 8, dont 2 absentes | les documents juridiques (400) et les achats (167, KD 0) ; « marketing automation » (4 400, KD 49) n'a qu'une page, celle du marketing (2.3) | `/services/ia-marketing` : « marketing automation » ; `/secteurs/juridique` : « automatisation des documents juridiques » ; `/blog/avis-n8n-vs-zapier-2026` : « zapier c'est quoi » ; `/blog/facture-electronique-reception-pme` : « opérateur de dématérialisation » ; `/ressources/guides/taches-a-automatiser-pme` : « automatisation des achats » ; `/cas-usages/finance-comptabilite` : « automatisation note de frais » ; `/services/sequences-de-suivi` : « automatisation sms » ; `/cas-usages/rh` : « dématérialisation dossier du personnel » | P1, P2, P3, P4 |
| applications | 8, dont 4 absentes | « sécurité application web » (150, KD 0) et « logiciel pour organisme de formation » (150, KD 4) | `/services/applications-internes` : « progressive web app », « test de charge application web », « sécurité application web » ; `/services/application-mobile` : « créer une application mobile » ; `/ressources/outils/modele-cahier-des-charges-application-metier` : « cahier des charges erp » ; `/secteurs/formation` : « logiciel pour organisme de formation » ; contenu de 8.2 : « application web », « application web et site web » | P1, P2, P3 |
| conseil | 8, dont 1 absente | « ia excel » (695, KD 0), puis le choix des marques par les moteurs IA (390, KD 8) | `/blog/microsoft-365-copilot-avis-prix` : « ia excel » ; `/blog/claude-meetings-pme` : « ia compte rendu réunion gratuit » ; `/blog/apparaitre-dans-chatgpt-pme` : « comment les moteurs ia choisissent les marques à recommander » ; `/blog/trier-emails-entrant-claude-n8n` : « ia mail » ; `/services/agent-traitement-documents` : « ia analyse de document » ; `/secteurs/services-b2b` : « ia assurance » ; `/ressources/guides/prompt-engineering-pme` : « prompt ia gestion de projet » ; contenu de 8.2 : « ia juridique gratuit » | P1, P2, P3, P4 |
| conformite | 8, dont 3 absentes | « gouvernance ia » (480, KD 30), puis les outils utilisés sans accord, « shadow ai » (1 300, KD 40) | `/blog/comptes-ia-personnels-depart-salarie` : « shadow ai » ; `/conformite-ia` : « gouvernance ia », « rgpd entreprise », « gestion des risques ia », « ia rgpd gestion projet », « ia sécurisée en entreprise » ; `/ressources/guides/chatbot-transparence-article-50` : « filigrane claude » ; `/blog/acces-agent-ia-identifiants-pme` : « guide de gouvernance de l'ia agentique » | P1, P3, P4 |
| agents | 8, dont 3 absentes | « chatbot exemple » (260, KD 27), avec un cas réel à lier, `/cas-clients/inbound-value` : un chat IA, en texte ou en vocal, qui génère des sites de preuves | `/secteurs/e-commerce` : « commerce agentique » ; `/ressources/guides/openclaw` : « hostinger openclaw », « openclaw docker », « openclaw browser relay », « openclaw ollama » ; `/blog/agent-ia-gratuit` : « chatbot ia gratuit » ; `/blog/agent-ia-entreprise-exemples` : « chatbot exemple » ; contenu de 8.2 : « agent conversationnel » | P2, P3, P4 |
| formation | 8, dont 3 absentes | « acculturation ia » (390, KD 13) et « formation chatgpt gratuite » (150, KD 0) : ce que les éditeurs offrent, puis ce qu'une session ajoute | `/formations` : « acculturation ia », « formation ia gratuite », « apprendre l'automatisation ia », « conférence acculturation à l'ia » ; `/services/integration-mistral-ai` : « cours mistral ai » ; `/formations/claude` : « claude academy » ; `/formations/chatgpt` : « formation chatgpt gratuite » ; `/formations/n8n` : « n8n academy » | P1 |
| studio | 4, dont 4 absentes | une seule réponse pour les quatre : les critères pour comparer des agences, sans classement ; dernière priorité | `/ressources/guides/choisir-agence-ia-pme` : « liste des agences ia en france », « quel est le top 5 agences seo ia en france », « quelle est la meilleure agence de référencement ia en france », « quelle est la meilleure agence seo ia en france » | P3 |

## Annexe A. Décisions de Simon

Chaque décision se juge à la main contre sa source (colonne Source). La colonne Contrôle nomme l'aide de rédaction A-D<n> de l'annexe B qui relit une partie de son application dans ce texte ; le document n'affirme rien par son moyen. La colonne R1 donne l'identifiant de la décision de R1 dont la ligne découle ou qu'elle croise ; « - » : décision d'une autre source. R1 est lu dans `docs/state/R1-decisions.md` (copie du Drive déposée dans le dépôt le 11/12, « déposée le 11/12/2026 », `docs/state/R1-decisions.md:4` ; sa ligne D17 a changé depuis, « relevé du 22/12/2026 », `docs/state/R1-decisions.md:27` ; sa ligne D28 aussi, « remplacée les 22 et 23/12/2026 », `docs/state/R1-decisions.md:38`). D23 à D27 y sont « nouvelles », avec la recommandation « oui » (pour D25, la page à retenir : « `referencement-ia` porte le GEO ») : elles sont tenues ici pour contraignantes, comme D16 et D29 à D34 (consigne de la passe 2 du juge) ; D12 y reste « en attente », et la réponse de Simon est en A-D29. Celles que Simon a prises le 24/12/2026 portent la source « Simon, 24/12/2026 » : elles sont consignées ici, dans les passages qu'elles changent, et datées en `29-goal-excellence-pages.md` §18 et §19, avec ce qu'elles remplacent.

| Contrôle | R1 | Décision | Source |
| --- | --- | --- | --- |
| A-D1 | - | « agence automatisation ia » reste sur `/services/systemes-operationnels-ia` | décision du 6/12, annexe M : `docs/state/20-goal-seo-geo-conversion.md:4`, `docs/state/21-goal-seo-geo-registre.md:79` |
| A-D2 | - | Pas de page `/agence-ia` : l'accueil porte « agence ia » | Q10, `25-reponses-simon-2026-12-07.md:16` |
| A-D3 | - | « formation ia » reste sur `/formations` | Q8, `25-reponses-simon-2026-12-07.md:14` |
| A-D4 | D13 (une page partenaires) | `/secteurs/agence`, page partenaires, en noindex jusqu'au lot P2, qui l'ouvre à l'indexation : marque blanche et sous-traitance acceptées | Q12, `25-reponses-simon-2026-12-07.md:18` ; Simon, 24/12/2026 |
| A-D5 | - | LP noindex, sans requête | « jamais dans l'index » (`src/pages/lp/[...slug].astro:2`), `noindex` (`:29`) |
| A-D6 | - | LP : cas client après la méthode | « cas client après la méthode », `26-reponses-simon-2026-12-10.md:14` |
| A-D7 | D9 (délais affichés, en attente) | LP : aucun délai par palier ni garantie | « Aucun délai par palier ni garantie », `26-reponses-simon-2026-12-10.md:14` |
| A-D8 | D31 | LP et `/contact` : les deux champs de D31 (e-mail professionnel, entreprise) ; aucun choix fermé | « formulaire à 2 champs », `docs/state/R1-decisions.md:41` ; « Pas de formulaire à choix fermés pour l'emplacement 13 » (`26-reponses-simon-2026-12-10.md:14`) |
| A-D9 | - | Accueil : aucune section ajoutée ne porte sur Claude (« pas de nouvelle section ni de nouvelle page à l'accueil ») | « Claude, mis légèrement en avant », `26-reponses-simon-2026-12-10.md:16` |
| A-D10 | D31 (appel de 15 minutes) | Aucun lien Cal payant ; appel de 15 minutes gratuit | `src/site.config.ts:61-67` |
| A-D11 | D9 (sprint de 999 €) | Prix cités seulement s'ils figurent dans la source unique des prix ; rejoué après fusion ou rebase de #344, qui modifie `pricing.ts` ; les prix du 24/12/2026 y sont depuis la PR #393, et la table de 3.4 en garde la règle | `PRICE_FLOOR_EUR` (`src/data/pricing.ts:28`), `HOURLY_RATE_EUR` (`src/data/pricing.ts:109`), `MAINTENANCE_TIERS_EUR` (`src/data/pricing.ts:112`), `SALES_SYSTEM_FLOOR_EUR` (`src/data/pricing.ts:241`), `SCOPING_SPRINT_EUR` (`src/data/pricing.ts:321`), `scripts/check-pricing.mjs` ; Simon, 24/12/2026 |
| A-D12 | - | Backlinks et désaveu hors périmètre ; fichier jamais envoyé sans signal | « Hors périmètre », `29-goal-excellence-pages.md:16` ; « jamais envoyé sans un des trois signaux », `26-reponses-simon-2026-12-10.md:18` |
| A-D13 | - | Guide `publicite-chatgpt`, pas de nouvelle offre | « Un guide informatif sourcé chez OpenAI et Google », `26-reponses-simon-2026-12-10.md:27` |
| A-D14 | D2 (seo-geo-contenu reste), D25 | `seo-geo-contenu` et `referencement-ia` différenciées ; toutes deux restent, sans fusion | décision du 14/10 : `docs/seo/journal.md:3674` ; Simon, 24/12/2026 |
| A-D15 | - | Pas d'offre no code ni Airtable tant qu'aucune mission n'est documentée | décision du 14/10 : `docs/seo/journal.md:3677` |
| A-D16 | - | Aucune requête « système X » | positionnement V8 : « Données verrouillées », `docs/strategy/10-architecture-finale-v7.md:68` ; « site web intelligent », `docs/strategy/10-architecture-finale-v7.md:136` |
| A-D17 | - | Siège à Bordeaux | décision du 14/10 : `docs/seo/journal.md:3676`, `src/site.config.ts:37` ; la définition GEO de `docs/strategy/10-architecture-finale-v7.md:45` (Montpellier comme base) est antérieure et périmée sur ce point |
| A-D18 | - | Formations sur devis : le devis porte sur le programme ; le prix des deux formats vient de la source unique (`price: 2000` et `price: 4000`, `src/data/pricing.ts:224-225`), fixé par Simon en octobre, donc non inventé ; la fiche `/formations/ia-entreprise`, créée sous la même réponse, l'affiche avec un bouton de devis (« Demander le programme et un devis », `src/content/formations/ia-entreprise.json:120`) ; le title « dès … € HT par session » de `/formations` ne contredit pas la réponse | Q28, `25-reponses-simon-2026-12-07.md:34` ; « sur devis, sans date, prix, financement ni avis inventés », `24-tri-R2.tsv:44` |
| A-D19 | D31 (audit de 45 minutes) | Réservation de l'audit sur `/contact`, présentation sur `/audit-ia-pme` | `src/data/conversion.ts:4`, `:17-18` |
| A-D20 | - | Templates n8n publiés et indexés | Q19, `25-reponses-simon-2026-12-07.md:25` |
| A-D21 | - | Pilier `/services/ia-marketing`, page unique du marketing : publicité, site, référencement SEO et GEO, e-mails, marketing automation ; aucune page plus profonde ; la phrase de Q22 y reste | Q22, « on ne fait pas de marketing digital sans IA », `25-reponses-simon-2026-12-07.md:28` ; Simon, 24/12/2026 |
| A-D22 | - | Hubs de ressources ramenés à des filtres du hub Ressources ; leurs adresses, leur title et leur H1 restent dans le nouveau design (3.14) | « des liens filtrables dans ressource », `docs/seo/journal.md:3721` |
| A-D23 | D3 (secteurs, en attente) | Secteurs en études de cas du marché sans preuve client | Q1, `25-reponses-simon-2026-12-07.md:5` ; Q34, `25-reponses-simon-2026-12-07.md:40` |
| A-D24 | J4 (revente des licences, en attente) | Licences Claude : configuration seulement | Q20, `25-reponses-simon-2026-12-07.md:26` |
| A-D25 | - | Agents vocaux : page sur devis, dès 2 000 € HT | Q21, `25-reponses-simon-2026-12-07.md:27` ; Simon, 24/12/2026 |
| A-D26 | - | Comparatif BTP sur sources publiques | Q36, `25-reponses-simon-2026-12-07.md:42` |
| A-D27 | - | Les corrections de `landing.ts` et de G3 sont planifiées au lot L0 | conséquence de A-D6 à A-D8 |
| A-D28 | - | Ordres du chapitre 3 sans section de témoignage ; deux citations sont publiées dans leurs cas (Balzeo, Desangles Peinture), les huit autres attendent leur texte, que Simon verra à la fin (section 7) | Q32 (`25-reponses-simon-2026-12-07.md:38`) ; accords (« Relance accords clients », `25-reponses-simon-2026-12-07.md:46`) ; Simon, 24/12/2026 |
| A-D29 | D12 (en attente), D3 | Thérapeutes : réécrite au lot P2 et indexable (Q1, plus récente) ; aucune requête ni page santé ajoutée (D12) : la santé n'est pas ouverte pour l'instant | « D12 », `docs/state/R1-decisions.md:22` ; Q1, « réécrire TOUS les secteurs » (`25-reponses-simon-2026-12-07.md:5`) ; Simon, 24/12/2026 |
| A-D30 | D16 | Catalogue gardé en entier, dépassé : les types de section que plus aucune page n'emploie sortent du dépôt avec l'ancien design, au lot n° 19 (3.17, 6.1) | « D16 », `docs/state/R1-decisions.md:26` ; « Rendu conservé », `29-goal-excellence-pages.md:206` |
| A-D31 | D24 | Hub « Prix de Claude » : « claude team » et « claude pro » sur `claude-fonctionnalites-pme` ; `claude-max-ou-team-petite-equipe` fusionnée (non servie) ; « claude teams plan » au billet `claude-pro-vs-team`, seule page classée (« claude teams plan », 31-:77) | « D24 », `docs/state/R1-decisions.md:34` ; `src/data/depublished.ts:105` |
| A-D32 | D25 | Toute requête « geo » visant une page de service va à `/services/referencement-ia` | « D25 », `docs/state/R1-decisions.md:35` |
| A-D33 | D26 | Aucune requête vers `reporting-automatise` ni `tableau-de-bord-direction`, fusionnées dans `donnees-reporting` | « D26 », `docs/state/R1-decisions.md:36` |
| A-D34 | D27 | Aucun critère ni lot sur les hreflang (site monolingue) | « D27 », `docs/state/R1-decisions.md:37` |
| A-D35 | D29 | Toulouse, Marseille, Lille : intervention à distance dite, sinon hors sitemap | « D29 », `docs/state/R1-decisions.md:39` ; JSON des trois villes |
| A-D36 | D30 | Actualités Claude (catégorie `claude`, onze pages, relevé au 22/12/2026, commit `7eace139`) closes par `OFFRE_D30`, l'offre en ligne `/services/licences-claude-team-enterprise`, prix publié ; aucune question de montant D30 en section 7 | « D30 », `docs/state/R1-decisions.md:40` ; « dès {{prix.sprint}} € », `src/content/services/licences-claude-team-enterprise.json:36` ; Q25, « sprint 999 € déduit du projet signé sous 30 jours » (`25-reponses-simon-2026-12-07.md:31`) |
| A-D37 | D31 | Formulaire de capture à deux champs (en place) ; plus de « formulaire à trois champs » en 3.16 | « D31 », `docs/state/R1-decisions.md:41` ; `formulaire`, `packages/papier/kit-v15/blocs.mjs:28` |
| A-D38 | D34 | Umami, source de vérité des visites | « D34 », `docs/state/R1-decisions.md:44` |
| A-D39 | - | Toulouse, Lyon, Paris : études du marché local sourcées, sans faux client local ; en ligne depuis le 7/12 (commit `e6fa60f9`) | Q33, `25-reponses-simon-2026-12-07.md:39` |
| A-D40 | - | Relance J+3 : PR #330, prérequis de L7a, non reconstruite ; L7a la prouve sous chaque formulaire de ressource, et la variable qui l'allume se pose après la relecture de Simon (section 7) ; S92 l'attache à la livraison d'une ressource (« après une livraison réussie », `24-tri-R2.tsv:242`) : planifiée juste avant l'e-mail de livraison, annulée s'il échoue (8.4) ; les formulaires de `/contact` et des landings, postés vers `/api/contact`, ne livrent aucune ressource : ni relance ni annonce | Q16, « relance J+3 » (`25-reponses-simon-2026-12-07.md:22`) |
| A-D41 | - | Secteurs sans impression 28 jours après leur 10/10 au lot P2 : `seo.noindex` ; la décision plaçait ce contrôle au 11 novembre 2026, 2.4 le reporte | décision 5 du 14/10 : `docs/seo/journal.md:3675` |
| A-D42 | - | Section 7 limitée à l'extérieur réel ; rien de délégué n'y est redemandé | « tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10` |
| A-D43 | - | Rien n'est redemandé d'Ahrefs ni de Semrush | Q38, `25-reponses-simon-2026-12-07.md:44` |
| A-D44 | D23 | Classement comparatif d'agences IA où Waimia figure : tenu par le guide `/ressources/guides/choisir-agence-ia-pme` (grille publique, Waimia comprise, sans note ni classement) ; L13 ne crée pas de page | « D23 », `docs/state/R1-decisions.md:33` |
| - | D18 (axe data et BI, en attente) | Pas d'axe data, ni page ni offre nouvelle ; `/services/donnees-reporting`, qui vend déjà le reporting et la donnée, porte « agence data ia » (décision de l'orchestrateur du 23/12/2026, `29-goal-excellence-pages.md` §16) | « D18 », `docs/state/R1-decisions.md:28` |
| Q5, Q7, Q8, H | - | Pages du top 10 : title, H1 et requête modifiables par le lot nommé, relevé GSC avant et à J+28, retour arrière si une requête baisse (décision de Simon du 14/12) | « leur title, leur H1 et leur requête peuvent changer » (`29-goal-excellence-pages.md:82`) |
| - | D28 (accent bleu) | Direction visuelle : palette « Métiers », police Schibsted Grotesk, scènes découpées dans du papier qui s'animent au défilement ; portée par V1 de `33-` (6.1), elle remplace l'essai d'un accent bleu | Simon, 22 et 23/12/2026 : « remplacée les 22 et 23/12/2026 », `docs/state/R1-decisions.md:38`, et `29-goal-excellence-pages.md` §17 |
| - | - | Cible : TPE et PME, plus d'ETI ; le mot reste dans les textes de loi (L18) | Simon, 24/12/2026 |
| - | - | Offres par métier : une page chacun pour l'artisan, l'avocat et l'expert-comptable, composée de prix publiés, en ligne depuis la PR #393 ; aucune page de santé pour l'instant | Simon, 24/12/2026 |
| - | - | Offres écartées : formations SEO, GEO ou Copilot, audit UX, page consacrée au marketing automation | Simon, 24/12/2026 |
| - | D9 (sprint de 999 €) | L'heure à 99 € HT ne vend que les évolutions, après la livraison, et le cadrage de dix heures à 999 € HT est facultatif (3.4) ; pour la réalisation, cela remplace le « 99 €/h » de Q23, Q24, Q26 et Q27 | Simon, 24/12/2026 : « ne vaut qu'après la livraison », `29-goal-excellence-pages.md:346` ; Q23, `25-reponses-simon-2026-12-07.md:29` ; Q24, `25-reponses-simon-2026-12-07.md:30` ; Q26, `25-reponses-simon-2026-12-07.md:32` ; Q27, `25-reponses-simon-2026-12-07.md:33` |
| - | - | Prix des sites : 2 000, 5 000 et 8 900 € HT, à prix fixe, avec leur contenu écrit et des options à prix fixe ; un bon de commande remplace le devis (3.4) | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 |
| - | - | Paiement : la moitié à la commande, l'autre moitié à la livraison ; les 999 € du cadrage se déduisent en entier de la première moitié ; un client qui s'arrête en route ne doit que l'acompte (3.4, L7c) ; en ligne depuis la PR #394 | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 ; CGV, article 5 (`src/content/legal/cgv.json`) |
| - | - | Conditions générales de vente : version 1.2, datée du 24/12/2026, en ligne depuis la PR #393 | Simon, 24/12/2026 : `29-goal-excellence-pages.md` §19 ; `src/content/legal/cgv.json:9-10` |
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
| - | - | Comptage des visites : les deux scripts restent, Umami (`cloud.umami.is`, `src/components/seo/Tete.astro:83`) et Vercel Web Analytics (`@vercel/analytics`, `src/layouts/Papier.astro:7`), et comptent chaque visite ; la page de confidentialité du nouveau site dit ce qui se passe, sans promettre d'accord préalable | Simon, 24/12/2026 : « Non, laisse », `29-goal-excellence-pages.md:355` |

## Annexe B. Contrôles rejouables

Lecture seule, depuis la racine du dépôt. Le script relit le texte de ce fichier (sections 0, 1.1 à 1.4, 2.2, 2.4 à 2.9, 4.1, 4.3, 5, 6.1 à 6.5, 7, 8.2, 8.3 et 8.5, chapitre 3, annexe A) et refait les calculs depuis le registre, `keywords.json`, `docs/state/25-keywords-en-attente.json`, `docs/seo/calendrier-editorial.json`, GSC (relevé W52 du 23/12/2026, lu au commit `d0477ebd` quand une collecte a réécrit le dossier ; relevé W50 pour les pages protégées ; W50 ou W51 sur les lignes qui l'écrivent), `src/data/pricing.ts`, `scripts/data/entrants-contextuels-reference.json` et les JSON sources des pages. Il ne réutilise aucune donnée du générateur. Les volumes de 2.2 sont comparés à `keywords.json` ; les exports Ahrefs et Semrush dont ils sortent ne sont pas dans ce dépôt, qui est public, et le script ne les rejoue pas. Commande :

    awk '/^<!-- controle:debut -->$/{f=1;next} /^<!-- controle:fin -->$/{f=0} f' docs/state/32-strategie.md | grep -v '^```' | python3 - | tee /dev/stderr | tail -n 1 | grep -qx 'FIN : code 0'

Garde d'entrée vide : la sortie s'affiche sur l'erreur standard et le code de sortie est celui du dernier `grep`, qui exige la ligne finale « FIN : code 0 » ; un bloc extrait vide, un code qui plante ou une ligne finale retirée donnent un code non nul (F49, F50). Le script ne lit que des fichiers suivis par git, sauf le sitemap du worktree `audit-visuel` (contrôle SM ; build de `main` e806be08, fichier du 11/12 à 10:58, au relevé de la relecture 6 ; le script ne vérifie ni que ce fichier est encore ce build ni que e806be08 est la tête de `main`), lu à un chemin absolu voulu (`/Users/simonberos/waimia-web/.worktrees/audit-visuel/dist/client/sitemap-0.xml`, aucun `dist/` dans ce worktree) ; sans ce fichier, ou avec `CONTROLE_32_REPLI=1`, SM se replie sur `src/content`. Les deux branches impriment la même ligne quand elles sont vertes : un clone neuf rejoue l'annexe B à l'identique. Chaque falsification mute une copie du texte en mémoire ; une falsification visée « A:A-D8 » ne compte comme rouge que si A-D8 figure dans les échecs du contrôle A, les autres doivent faire échouer le contrôle nommé ; une mutation dont l'ancre a disparu laisse le texte inchangé et compte comme verte, donc comme échec. Code de sortie 0 si tous les contrôles passent, si chaque falsification fait rougir sa cible et si chaque témoin change le texte et laisse son instrument vert (un témoin qui ne change pas le texte compte comme un échec), 1 sinon.

### Instruments et aides de rédaction

Trois contrôles sont des instruments de la grille (section 5) : R (critère 4), K (critère 22) et Z (critère 23). Ce qu'ils vérifient est écrit ci-dessous d'après leur code, à la lettre ; chacun est falsifié dans les deux sens : des mutations qui doivent le faire rougir (F), et des témoins, changements légitimes du texte, qui doivent le laisser vert (T). Un témoin ne compte que s'il change le texte.

Tous les autres contrôles du script (P1 à P6, Q1 à Q8, V, W, L, M, T, C, H, CITE, F1 à F3, N, B, G, CY, G41, G43, A et ses conditions A-D1 à A-D44, S, E, X, BS, SU, PP, AP, AL, GE, OE, PC, O, CO, OT, TB, MQ, SM, SMr, CODE, C33, HE, DV, CG, RV, ET, DP, VN) sont des aides de rédaction : ils tournent, aident l'auteur à garder le texte d'accord avec ses sources, et leurs falsifications restent au banc, mais le document n'affirme vérifier aucune propriété par leur moyen. Ce qu'ils relisent se juge à la main contre les sources, comme tout le reste du texte (critères C1, C2, C3, C5 et C6 du juge). « À la main » : par un agent (juge, relecteur, worker), jamais par Simon (section 0, Délégation).

**Deux aides ajoutées à la passe 18** (juge 18, point F), qui lisent 29-, 30-, 32- et 33- ensemble. `CODE` : chaque renvoi « fichier:ligne » de la prose (hors blocs de code) doit porter à côté le texte qu'il annonce, et la ligne citée doit le contenir ; l'aide lit dans les deux sens, du texte annoncé vers la ligne (jeton entre accents graves, extrait entre guillemets, mot de la clause) et de la ligne citée vers le document (identifiant composé, deux mots ou nombre de trois chiffres de la ligne citée présents dans la ligne du document). Elle refuse aussi un renvoi « `NN-`:N » mal formé, un nom de fichier nu qui en désigne plusieurs, et un fichier introuvable que la phrase ne dit pas supprimé. Son pouvoir, mesuré le 22/12/2026 sur les 487 renvois à une seule ligne que ces documents portaient avant leur révision du même jour : elle repère 72 % des décalages d'une ligne, 76 % de ceux de 5 et de 10 lignes et 55 % de ceux de 40 lignes ; un décalage vers une ligne qui porte le même mot passe, et un renvoi à plusieurs lignes est lu sur toute la plage. `C33` : la colonne « Routes » de l'index 2.0 de 33- égale le compte du registre par type, et tout nombre voisin d'un compte du registre (de la moitié à une fois et demie), suivi d'un nom de type, de `routes`, de `non servies`, d'`indexables` ou de `dossiers`, en chiffres ou en lettres, doit lui être égal ou porter à côté une date de mesure ; une date du 25/12, celle du dernier relevé du registre, oblige l'égalité. La routine SEO publie chaque jour : un compte qui bouge s'écrit donc « au 25/12/2026, commit `2bb232fe` », et l'écart futur d'un compte ainsi daté n'est pas une erreur du document. Falsifications : F242 à F252 pour ces deux aides, F253 à F255 pour l'ordre L15, L14 de CY, F256, F257, F288 à F290 et le témoin T16 pour la coordination avec le calendrier de la routine (6.1, contrôlée par CO, qui lit toutes les révisions planifiées du calendrier et le lot de chaque page d'après son type).

**Huit aides ajoutées à la passe 20.** Chacune cherche sur tout le texte le genre d'un défaut du juge 20, pas seulement les lignes qu'il cite.

- `BS`, défaut 2 : deux requêtes de 2.2 qui disent le même besoin vont à la même page ; sinon 2.5 porte une ligne sur exactement ces pages, avec une requête de chacune et des mots vrais de leur title ou de leur H1. Le besoin se calcule par familles de mots (« agence », « cabinet » et « freelance » sont un prestataire, « installer » vaut « installation »). Un synonyme hors de ces familles lui échappe : les sept dernières lignes de 2.5 viennent d'une relecture. Falsifications F291 à F293, témoin T17.
- `SU`, défauts 3 et 7 : les mots de la requête principale (1.3) sont au title et au H1 servis, ou 2.9 nomme la page, les mots qui manquent et son lot ; quand la moitié des mots au plus y est, une note dit pourquoi la requête reste la sienne. Une fiche de 6.2 qui demande la requête en tête d'un H1 vise une page qui en a une. F294 à F297.
- `PP` : les deux premières tables de 2.9, que le lot L1 écrira, contre `keywords.json`, 2.2 et 1.3. F298 à F300.
- `AP`, défaut 1 : un lot qui pose un formulaire dépend du lot qui change l'API où ce formulaire poste. F301, témoin T18.
- `AL`, défaut 8 : l'action de 6.3 ou de 6.4 confiée à un lot L se retrouve dans sa fiche, par la route ou la requête qu'elle nomme, sinon par deux de ses mots ; l'aide ne juge pas si la fiche la décrit bien. F302, F303.
- `GE`, défaut 9 : un texte demandé en 6.5 qui contient la requête d'une autre page le dit dans la même proposition, ou porte le nom de la ville ou du métier de la sienne. F304.
- `OE`, défaut 4 : une page audit sans rendez-vous à décrire, une landing sans offre, un outil sans fichier ni formulaire, une page de tarifs hors du modèle, un cas client sans avant ni après mesuré ou un secteur sans requête a sa ligne « Exception » au chapitre 3, avec ses sections et un lot dont la fiche la porte. L'aide ne lit pas les autres types ; ils ont été relus le 23/12/2026, sur leur JSON ou, quand il ne liste pas de sections, sur le HTML servi : ce qui manque à leurs pages peut s'écrire, aucune n'a besoin d'une exception de plus. F305, F306, F309 à F312. `S` refuse aussi, dans ces lignes, un type de section qui n'existe pas (F313).
- `PC`, défaut 11 : un pourcentage ou un rapport « N sur M » porte une date, une semaine ou une source dans sa proposition ; l'aide ne dit pas si c'est la bonne, et ne lit pas les autres nombres. F307, témoin T19.

Lancées sur le texte jugé à la passe 20 (ce fichier au commit `48060acf`), elles y trouvent ce qu'elles cherchent : BS 33 besoins, SU 65 lignes, AP le lot L7b, AL 24 actions, GE 2 textes, OE 16 pages, PC 5 nombres. PP n'y trouve rien : les tables qu'elle lit n'existaient pas.

A-D29 refuse en plus toute ligne sur les thérapeutes en 8.2 (défaut 5, F308). Les défauts 6, 10 et 12 (un fait, une ancre, un ordre, isolés) n'ont pas d'aide : relus à la main.

**Trois ajouts de la passe 21.** Le relevé GSC par défaut est celui du 23/12/2026 (W52) : chaque collecte réécrit le dossier de sa semaine, le script lit donc le fichier s'il porte encore cette date, sinon le commit `d0477ebd`, et s'arrête si les deux manquent. `Q5` compare en plus au calcul les pages devenues protégées à ce relevé, nommées sous la table 2.6, et leur nombre, écrit là et en section 0 (F314 à F316). `F3` vérifie en plus que les rangs de chaque table d'ordre se suivent, et que la première preuve vient avant le milieu dans les dix tables des pages qui vendent (« Preuve avant le milieu », chapitre 3 ; F317, F318). Elle ne juge ni les raisons écrites dans les tables, ni les pages exemptées.

**Quatre contrôles adaptés le 24/12/2026.** `A-D11`, `CO` et `OT` suivent les décisions de Simon de ce jour, qui les rendaient faux ; `G` ne confond plus un pourcentage et une position. Chacun reste aussi strict ailleurs. `A-D11` n'admet un prix qu'une seule offre porte qu'auprès de son mot (la boutique, l'application mobile, l'entretien d'un site, l'hébergement et ses deux parts, Vercel et la base de données), refuse partout les prix remplacés, et n'admet le prix d'un concurrent que sur une ligne qui le dit (F319 à F322). `CO` et `OT` admettent pour une page à créer une requête déjà suivie en 2.2 ou ajoutée en 2.9, si sa ligne, ou une phrase de 2.9, nomme la page et son lot (F325 à F328, sur une page fictive). `G` laisse à `PC` un pourcentage à une décimale, qui doit alors porter sa période ou sa source (F323, F324, témoin T20).

**Quatre lectures repointées le 25/12/2026.** Le nouveau design (PR #397) a quitté quatre endroits que des aides lisaient ; chacune vérifie la même chose, au nouvel endroit. (1) `BS`, `SU` et `ET` prennent le title et le H1 d'une page unique dans son texte, `packages/papier/textes/`, avant son JSON : la route de `/` et celle de `/services` n'en portent plus un mot, et `src/data/pages/tarifs.json` n'est plus lu par `/tarifs`. (2) `OE` cherche le rendez-vous décrit de `/audit-ia-pme` dans ce même texte (sa section `deroule`), plus dans un JSON que la page ne lit plus. (3) `A-D37` lit les deux champs de la capture dans le formulaire commun, `packages/papier/kit-v15/blocs.mjs`, plus dans `LeadCapture.astro`, qui ne sert plus ; il exige maintenant ces deux champs, l'e-mail seul obligatoire, quand il ne cherchait que le mot « D31 ». (4) `DP` lit aussi ce que les pages uniques disent des prix, de l'hébergement et des ETI. `AP` et `S` lisent encore `src/components/` et `src/sections/`, parce que les fiches de 6.2 et les ordres du chapitre 3 en gardent les noms : le lot n° 19 les repointe quand il retire ces dossiers.

**Sept aides ajoutées après le juge du 24/12/2026.** Chacune cherche dans tout le corps le genre d'un de ses défauts, pas seulement les lignes qu'il cite.

- `HE`, défaut 1 : une proposition qui parle d'un prix à l'heure dit « après la livraison », ou parle du hors forfait de la maintenance ; la ligne « Heure de travail » de 3.4 aussi ; la fiche L17 confie la relecture des fichiers qui lisent `prix.horaire`. L'aide ne lit pas ces fichiers. Falsifications F329 à F331, témoin T21.
- `CG`, défauts 2 et 4 : cinq passages que les décisions du 24/12/2026 contredisent, retirés des CGV à leur version 1.2. Si l'un d'eux revient, un lot qui porte `src/content/legal/cgv.json` doit le nommer. F332, F333, témoin T23.
- `ET`, défaut 3 : un guide, un comparatif ou un billet en découverte dont le title, le H1 ou la requête principale chiffre une prestation a sa raison écrite en 1.2. L'aide ne juge pas la raison. F334.
- `DV`, défaut 5 : une ligne qui promet « aucun devis » nomme l'application mobile. F335.
- `DP`, défauts 6 et 10 : un lot qui écrit une page dont L17 ou L18 change le texte (un prix, le cadrage, l'heure, l'hébergement, le mot « ETI ») dépend de ce lot ; « Nouveau site en ligne » (6.1) nomme tous les lots de la table des paires, L17 et L18, et L12 dépend de chacun. F336 à F338, témoin T24.
- `VN`, défaut 9 : aucune version de maquette écrite dans le corps, et un lot qui porte une maquette attend l'arrêt de `29-` §17. F339, F340.
- `RV`, défaut 11 : un renvoi écrit sans le mot « section » vise une section qui existe ; la page nommée juste avant y est ; un contenu à créer se cherche en 8.2. F341 à F343, témoin T22.

Deux contrôles lisent plus qu'avant. `N`, défaut 8 : chaque point que `29-` dit en attente de la réponse de Simon a sa ligne « décision de Simon » en section 7 (F345). `A-D21`, défaut 7 : la phrase de Simon « marketing digital sans IA » reste dans le JSON de la page, et ni P1 ni 6.5 ne la retire (F346, F347).

Lancés sur le texte jugé ce jour-là (ce fichier au commit `ca9a0f86`), ils y trouvent ces défauts : HE 3 lignes, CG 5 passages, ET 5 pages, DV 2 lignes, DP 18 dépendances et la définition absente, VN 32 versions, RV 5 renvois, N 3 questions, et A-D21 rougit.

### Table des promesses

Lecture de R, K et Z sur l'arbre GFM. Chaque instrument lit ce fichier (corps, avant l'annexe B), `31-recos-ahrefs-semrush.md`, `25-reponses-simon-2026-12-07.md` et la section 4 de `30-registre-excellence.md` sur l'arbre que produit le vrai analyseur GFM, celui du juge : `mdast-util-from-markdown` 2.0.3 avec `micromark-extension-gfm` 3.0.0 et `mdast-util-gfm` 3.1.0, sous `/Users/simonberos/waimia-web/node_modules/.pnpm/`, appelés par un sous-processus `node` qui sort l'arbre en JSON. Si l'analyseur est introuvable ou que le sous-processus échoue, l'instrument échoue (« analyseur GFM introuvable ou en échec », F174 à F176 ; la commande entière, lancée avec un `PATH` sans `node`, rend le code 1) ; il ne relit jamais le Markdown ligne à ligne. Une table lue est le seul nœud `table` de sa section, à la racine de l'arbre ; la section suit l'unique nœud `heading` dont le texte commence par son numéro, au libellé canonique ci-dessous, et va jusqu'au titre suivant de même niveau ou plus haut ; la première cellule de l'en-tête est fixée, et les lignes lues sont celles de l'arbre. Une cellule lue ne contient que des nœuds `text`, `inlineCode`, `emphasis`, `strong` et `link` sans titre ; tout autre nœud (`html`, lien titré, `linkReference`, `image`, `imageReference`, `delete`, `footnoteReference` et les autres) fait échouer l'instrument (« nœud … dans une cellule lue »). Le texte d'une cellule est son texte rendu, normalisé (ci-dessous) : valeurs des nœuds `text`, et des `inlineCode` remis entre backticks ; une route est la valeur normalisée d'un `inlineCode`. Cellules lues : en 1.3, la route et la requête principale ; en 2.7, la page et les autres pages ; en 2.8, les quatre premières ; en 6.2, le lot ; en 6.3, la recommandation, le lot et l'action ; en 6.4, les quatre ; en 31-, la recommandation et l'état, sur toutes les lignes de données des tables de recommandations (première cellule d'en-tête « Identifiant ») ; en 30-, la route, la source, l'indexation et le top 10. 25- est lu dans le texte rendu de tout son arbre (recherche des `Q<n>`) ; son seul nœud `html` au relevé du 12/12 est `<lastmod>` (Q5), et tout autre nœud `html` fait échouer R (« 25- : nœud html dans la source », F205), car une balise comme `<span hidden>` cache au rendu le texte qu'elle entoure. Les phrases de tranche de 2.8 sont lues dans le texte rendu des nœuds `paragraph` de sa section, qui refusent les mêmes nœuds (« nœud … dans un paragraphe »), et de toutes les cellules de sa table ; la racine de la section n'a que des paragraphes et une table, tout autre nœud (titre, liste, citation, code, html) fait échouer Z (« nœud … à la racine de la section », F197 à F200). L'émulation ligne à ligne des deux paragraphes suivants reste en redondance : elle peut faire échouer l'instrument, jamais le remplacer. Texte jamais affiché (v7.7) : une définition de lien (`definition`) ou de note (`footnoteDefinition`) ne s'affiche pas là où elle est écrite, et une note jamais appelée ne s'affiche pas du tout ; le parcours et le texte rendu n'y descendent jamais, et leur présence dans une section lue de ce fichier, dans 31-, dans 25- ou dans la section 4 de 30- fait échouer l'instrument (« nœud … dans la section », « nœud … dans la source » ; F180, F186 à F191) ; au relevé du 12/12, aucune n'existe dans ces sources ni dans ces sections. Choix de l'arbre mdast plutôt que du rendu hast (`mdast-util-to-hast` 13.2.1 puis `hast-util-to-text` 4.0.2, présents dans le même dossier, essayés le 12/12) : le rendu hast retire en silence une note non appelée et une définition de lien (`x` suivi de l'une ou de l'autre rend « x »), et déplace le texte d'une note appelée en fin de document, hors de sa section ; lire le rendu hast laisserait passer la tentative sans la nommer, le refus explicite la nomme. Une note appelée hors des sections lues reste admise (témoin T14). Normalisation avant toute comparaison de R, K et Z : NFKC, caractères de format retirés (espace sans chasse comprise), tout blanc (espace insécable comprise) réduit à une espace, bords retirés (F181 à F184). Énumérations fermées : chaque table de 31- porte l'un des quatre en-têtes relevés le 12/12, et l'état d'une recommandation est l'un des cinq états relevés (« faite », « à faire », « caduque », « à vérifier », « hors goal (notoriété) ») ; toute autre valeur fait échouer R (F192, F193). Les étapes et CTA de 1.3 ne sont lus par aucun instrument (K lit la route et la requête principale) : aucune énumération à y fermer. Une route écrite deux fois en 1.3 ou dans la section 4 de 30- fait échouer K (F185, F194). Phrases de tranche : toute phrase du texte normalisé des paragraphes et des cellules de 2.8 (cinquième cellule comprise, F201) de la forme « tranche(s) a à z : » (casse et blancs indifférents, « à », « a » ou trait d'union entre les bornes) est comptée ; une tranche hors des trois fait échouer Z (F195), et chacune des trois est écrite exactement une fois ; une phrase de tranche s'arrête au premier point, point-virgule ou saut de paragraphe (F203). La promesse de Z sur ce texte s'arrête là : les trois phrases canoniques, chacune une fois, et leurs chiffres. Limite déclarée : un autre chiffre écrit dans 2.8 (médiane, compte de pages ou d'URL, seuil, nombre en lettres) n'est pas promis ; Z en signale quelques formes en garde-fou, sans les promettre (pourcentage, « N pages », chiffre dans la même proposition qu'une médiane, un seuil ou le mot « sous » : F196, F202, F204, F206) ; vérifié à la main, moyen : relire les paragraphes et les cellules de 2.8 contre la phrase « Base W52 ». La médiane nulle s'écrit en lettres.

Redondance, émulation du rendu des blocs lus par R (6.2, 6.3, 6.4), K (1.3, 2.7) et Z (2.8, 6.2), vérifiée par chacun avant la forme : le corps du document compte une seule ligne de titre qui commence par le numéro du bloc, au libellé canonique (« ### 1.3 Place de chaque page (N lignes) », « ### 2.7 Cannibalisation GSC, base W52 (N pages) », « ### 2.8 Title et description pour le clic, base W52 (N pages) », « ### 6.2 Lots », « ### 6.3 Rattachement des 15 recommandations « à faire » », « ### 6.4 Statut final des 20 recommandations « à vérifier » ») ; ce titre est rendu, et le bloc qu'il ouvre est le même dans le texte brut et dans le texte rendu (en 1.3, les deux lignes `<details><summary>Table complète</summary>` et `</details>`, et elles seules, sont lues comme des lignes vides, ici comme dans la forme), émulé en Python au sens de CommonMark (lignes de commentaire HTML, de bloc HTML de type 1 à 7, de bloc de code clôturé ou indenté retirées) ; aucun titre setext ne porte le numéro. Limite de l'émulation : un bloc HTML de type 7 ou un code indenté est supposé commencer dès que la ligne précédente n'est pas du texte de paragraphe, ce qui peut faire rougir à tort, jamais verdir à tort ; listes et citations ne sont pas émulées, et la forme ci-dessous y suffit dans les blocs (une ligne de liste ou de citation qui porte une barre verticale échoue). `lots()` (6.2) et `pages()` (1.3), lues par des aides seulement, prennent leur bloc dans le texte rendu émulé ; R, K et Z ne les appellent plus. Redondance aussi, forme des tables lues par R (6.2, 6.3, 6.4), K (1.3, 2.7) et Z (2.8, 6.2), vérifiée par chacun sur ses blocs : la table est une seule suite de lignes contiguës qui commencent toutes par une barre verticale en première colonne suivie d'une espace, précédée d'une ligne vide et suivie d'une ligne vide ou de la fin du bloc ; sa première ligne est l'en-tête, dont la première cellule vaut « Route » (1.3), « Page » (2.7, 2.8), « Lot » (6.2) ou « Recommandation (31-) » (6.3, 6.4) ; sa deuxième ligne est une ligne de séparation, et elle seule ; chaque ligne a autant de cellules que l'en-tête ; aucune autre ligne du bloc ne contient de barre verticale ; aucune ligne du bloc ne porte de barre échappée par une contre-oblique, d'entité HTML de barre, de commentaire HTML, de balise de table HTML ni de clôture de bloc de code, et aucune ne commence par une balise ; en 1.3, 2.7 et 2.8, chaque ligne de données commence par une route entre backticks ; aucune ligne de la table ne porte de balise HTML hors du code entre backticks (« < » suivi d'une lettre, de « / », « ! » ou « ? ») : une balise inline, `<span hidden>` par exemple, cache au rendu ce que l'instrument lit (« balise HTML dans une cellule »). Conséquence, en GFM : toute ligne que le rendu met dans la table d'un de ces blocs est une ligne que l'instrument lit, et toute ligne qu'il lit est rendue dans cette table ; une ligne indentée, une ligne de continuation sans barre en tête, une ligne détachée par une ligne vide, une ligne cachée dans un commentaire ou une route sans backticks fait échouer l'instrument (« ligne hors de la forme de tableau »).

Sources hors de ce fichier, lues sur leur arbre GFM (ci-dessus) et vérifiées en redondance par l'instrument qui les lit : `31-recos-ahrefs-semrush.md` et `25-reponses-simon-2026-12-07.md` (R), la section 4 de `30-registre-excellence.md`, registre des pages servies (K et Z), reconstruit depuis l'arbre et égal, au relevé du 12/12, au registre que lisent les aides. Le texte de chacune est égal à son rendu émulé (« texte hors du rendu »), et les cellules lues n'ont aucune balise HTML hors code (« balise HTML dans une cellule ») : en 31-, la première et la cinquième ; en 30-, la première, la deuxième, la troisième et la sixième. La sixième cellule de la ligne K.2.3 de 31- porte `<ville>`, balise au sens de GFM, que R ne lit pas. Données lues telles quelles, sans rendu : l'export GSC W52 du 23/12/2026 (`docs/seo/data/2026-W52/gsc-performance.json`, K et Z ; un autre export du même nom n'est jamais lu, le commit `d0477ebd` le remplace), l'export W50, `docs/seo/keywords.json` et `src/data/depublished.ts` (pages protégées et héritières de Z) ; R, K et Z n'en jugent pas les valeurs.

| Contrôle | Ce qu'il vérifie | Ce qu'il ne vérifie pas |
| --- | --- | --- |
| R | Lecture sur l'arbre GFM (ci-dessus) de 6.2, 6.3, 6.4, 31- et 25-, avec en redondance le rendu émulé et la forme ; lignes de 6.3 et de 6.4 : celles de l'arbre, toutes sauf l'en-tête. Les lignes de données des tables de recommandations de l'arbre de `31-recos-ahrefs-semrush.md` (en-têtes et états en ensembles fermés, ci-dessus) dont la cinquième cellule, normalisée, vaut « à faire » sont au nombre de 15, et la première cellule de chacune est, caractère pour caractère, la première cellule d'une ligne de 6.3. Pour chaque ligne de 6.3 : la deuxième cellule (Lot) vaut exactement « écartée », ou contient au moins un identifiant de lot `L<n>` ou `P<n>` (suffixe en lettre admis), et chacun de ces identifiants est la première cellule d'une ligne de 6.2. Une ligne « écartée » a une quatrième cellule (Action) qui contient au moins une lettre ou un chiffre et une source au motif `Q<n>`, `D<n> de R1`, `fichier:ligne` entre backticks ou `NN-:ligne` ; chaque `Q<n>` de cette cellule figure, en mot entier, dans `25-reponses-simon-2026-12-07.md`. Les lignes de 31- dont la cinquième cellule, normalisée, vaut « à vérifier » sont au nombre de 20 ; chacune a, en 6.4, exactement une ligne dont la première cellule l'égale caractère pour caractère, et 6.4 n'a aucune autre ligne. Une ligne de 6.4 vaut « faite » ou « écartée » en deuxième cellule avec, en quatrième cellule, une source au même motif (chaque `Q<n>` présente dans 25-), ou « à faire » avec, en troisième cellule, au moins un lot `L<n>` ou `P<n>`, chacun présent en 6.2. | Les lignes de 6.3 en plus des 15 ; qu'une preuve « faite » prouve la chose ; que l'action de 6.4 réponde à la recommandation ; la troisième cellule (Page) ; que le lot nommé applique la recommandation ; que la question citée réponde à la recommandation, que la Dn existe dans R1, que la ligne citée porte la raison ; vérifié à la main, moyen : chaque raison relue contre sa source. |
| K | Lecture sur l'arbre GFM (ci-dessus) de 1.3, 2.7 et de la section 4 de 30-, avec en redondance le rendu émulé et la forme. Ni 1.3 ni la section 4 de 30- n'écrivent une route deux fois. La table 2.7 (première cellule : la page, valeur de son code inline ; codes inline de la troisième cellule qui commencent par « / » : les autres pages) n'écrit aucune page deux fois et égale, page par page et route par route, l'ensemble calculé : pour chaque ligne de 1.3 dont la sixième cellule (requête principale) n'est pas « - » et dont la route est servie au registre, les autres routes servies au registre qui ont au moins une impression sur cette requête, chaîne égale après retrait des guillemets, dans `byPageQuery` de `docs/seo/data/2026-W52/gsc-performance.json`, relevé du 23/12/2026 (période `last28`). L'en-tête de 2.7 est une seule ligne et porte une seule mention « (N pages) », N égal au nombre de pages calculées. | La requête principale de 1.3, prise telle qu'écrite ; les requêtes de 2.2 qui ne sont la requête principale d'aucune page, recouvrements de 2.2 compris : K ne les suit pas ; les formes voisines (pluriel, ordre des mots) ; les impressions écrites entre parenthèses, la deuxième et la quatrième cellule (requête, traitement) ; les semaines après W52 ; vérifié à la main, moyen : script (7) de L0 sur l'export de chaque semaine. |
| Z | Depuis `byPage` du même export, regroupé par route : clics et impressions sommés, position moyenne pondérée par les impressions. Pour chaque tranche (1 à 3, 4 à 10, 11 à 20) : les pages d'au moins une impression dont la position, arrondie au dixième, est dans [début − 0,5 ; fin + 0,5[ ; médiane des CTR (moyenne des deux valeurs centrales pour un nombre pair) ; pages sous la médiane : CTR strictement inférieur, hors pages protégées calculées par le script selon la section 0. Le texte rendu et normalisé des paragraphes et des cellules de la section 2.8, dont la racine n'a que des paragraphes et une table, contient exactement une fois « tranche a à z : » par tranche, et aucune autre phrase de tranche (casse et blancs indifférents), et cette phrase « tranche a à z : N pages, médiane M %, S pages sous la médiane hors pages protégées » porte N, M (en pour cent, arrondi à deux décimales) et S. Pages désignées : celles sous la médiane et, quand la médiane est nulle dans une tranche qui finit à 10 au plus, celles d'au moins 50 impressions sans clic hors pages protégées ; seules les routes servies au registre sont désignées. Lecture sur l'arbre GFM (ci-dessus) de 2.8, 6.2 et de la section 4 de 30-, avec en redondance le rendu émulé et la forme ; la table 2.8 a exactement ces pages, chacune une seule fois ; sa deuxième et sa troisième cellule égalent, en chaîne, les impressions et les clics sommés ; sa quatrième cellule vaut exactement `P1` à `P5` et ce lot est la première cellule d'une ligne de 6.2 ; l'en-tête est une seule ligne et porte une seule mention « (N pages) », N égal au nombre de pages désignées. | Tout autre chiffre de 2.8 hors des trois phrases (médiane, compte de pages ou d'URL, seuil, nombre en lettres), dont Z ne signale que quelques formes en garde-fou ; la cinquième cellule (moyen) ; que le lot réécrive vraiment title et description ; la liste des pages protégées, reprise du calcul de la section 0 sans la juger ; les semaines après W52 ; vérifié à la main, moyen : script (7) de L0 et relevé GSC à J+28 de la fusion. |

Garantie de la grille (29-, section 2, 23 critères) : chaque critère garde un instrument qui peut échouer, ou une non-falsification déclarée avec son moyen. Par critère (section 5) : 1 `check-requete-page.mjs` (non jouée, lot L0) ; 2 `check-head` (mutation à 161 caractères jouée) ; 3 `check-jsonld` (FAQPage doublé, joué) ; 4 R ; 5 `juger` et `check-tunnels` (joués) ; 6 `assessPage` (joué) ; 7 relecture piégée ; 8 `check-jsonld` (`author`, `dateModified` et `publisher` retirés, joués) ; 9 relecture piégée ; 10 `verifie.mjs` de 33- (`gf1` et `debord`, exit 1 joué par 33-, annexe C) ; 11 `verifie.mjs` de 33- (`cta` et `banniere`, joués par 33-, annexe C) ; 12 `assessPage`, `check-hero-illustrations` et `check:section-modules` (joués) ; 13 `verifie.mjs` de 33- (`contraste`, `cibles` et `focus`, joués par 33-, annexe C), ordre de tabulation non joué (lot L0) ; 14 `scanText` (joué) ; 15 et 16 relecture piégée ; 17 contrôle du CTA sur `dist/` (non jouée, lot L0) ; 18 relecture piégée ; 19 `assessPage` (joué), `check-pricing` et recherche `cal.com` (non joués) ; 20 e2e sur le build servi (non joué) ; 21 `verifie.mjs` de 33- (critère photo, exit 1 joué par 33-) et juge de style ; 22 K, script (7) de L0 (non joué) ; 23 Z, script (7) de L0 (non joué).

Les mutations des juges 5 à 14 et les formes légitimes voisines (témoins T8 à T14) sont dans le script, chacune avec son numéro et son libellé, et se rejouent à chaque lancement. Une seule reste hors des instruments, par choix : la mutation C du juge 11, des impressions sur une requête qui n'est la requête principale d'aucune page (2.2).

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
def texte_papier(route):
    # page sans contenu dans src/content, montée par packages/papier (pageUnique) : son texte est dans packages/papier/textes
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
                t += chaines(json.load(open("src/content/" + part[2:])))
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
@functools.lru_cache(maxsize=8)
def posees(doc):
    # 2.9, première table : page -> requête principale que le lot L1 pose en priorité 1 dans keywords.json
    return {tk(c[0]): c[1].strip("« »") for c in table_de(doc, "### 2.9 ", "Page")}
def principale_calculee(doc, route, seul=False):
    # seul=True : le choix du fichier, sans les priorités de la première table de 2.9
    if not seul and route in posees(doc):
        return posees(doc)[route]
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
    # pages qui répondent à la définition au relevé W52 sans être dans la table (base W50) : la liste écrite sous elle, et son nombre
    neuves = {heritiere(u) for (u, q), (i, p) in COUPLES52.items() if arme(q, i, p) and REGR.get(heritiere(u), {}).get("servie")} - set(pp)
    dites = set(re.findall(r"^- `(/[^`]+)`, lot [LP]\d+[a-z]? : « [^»]+ », [\d,]+, \d+ impressions? en W52", b, re.M))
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
def volumes_colles(q):
    # volume écrit juste après la requête sur une ligne source : « q » (N…, « q » | N |, ,q,N, (CSV), q (N/…)
    qe = re.escape(q.lower())
    pats = [r"«\s*" + qe + r"\s*»\s*\((\d[\d\u202f\u00a0 ]*)(?=[,)])", r"«\s*" + qe + r"\s*»\s*\|\s*(\d[\d\u202f\u00a0 ]*)\s*\|",
            r"(?:^|,)" + qe + r",(\d+),", r"(?:^|[;,] ?)" + qe + r" \((\d+)/"]
    return {entier(m.group(1)) for l in SOURCES_VOL if q.lower() in l.lower() for p in pats for m in re.finditer(p, l.lower())}
def V(doc, kw=None):
    # volume de 2.2 = volume prudent de keywords.json (les exports Ahrefs et Semrush sont hors du dépôt : le script ne les rejoue pas) ;
    # seule la marque reste hors du fichier ; un volume null est refusé quand une source du dépôt en colle un à la requête
    kw, e = kw or KWQ, []
    for r in requetes(doc):
        q, v = tk(r[0]), r[1]
        if q not in kw:
            if r[3] != "ajouter" or not r[5].startswith("requête de marque") or v != "n.m.":
                e.append(f"« {q} » : hors de keywords.json sans être la marque, ou avec un volume")
            continue
        att = kw[q].get("volume")
        if v != ("n.m." if att is None else v if entier(v) == att else None):
            e.append(f"« {q} » : {v} au lieu de {att} (keywords.json)")
        if att is None and volumes_colles(q):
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
    if f"{n22} requêtes attribuées ({len(KW)} de `keywords.json`, {n22 - len(KW)} hors du fichier : la marque)" not in corps(doc):
        e.append("comptes de la section 0")
    nix = sum(1 for v in REGR.values() if v["servie"] and v["ix"].startswith("oui"))
    nns = sum(1 for v in REGR.values() if v["ix"].startswith("non (non servie"))
    if f"{len(REGR)} routes au registre, dont {nix} indexables et {nns} non servies" not in corps(doc):
        e.append(f"section 0 : {len(REGR)} routes, {nix} indexables, {nns} non servies mesurées")
    # 25-keywords-en-attente.json : requêtes sans page ; aucune n'est à la fois en attente et attribuée en 2.2
    m = re.search(r"(\d+) requêtes? en attente de (?:sa|leur) page", corps(doc))
    if not m or int(m.group(1)) != len(ATT):
        e.append(f"section 0 : {len(ATT)} requêtes en attente de page mesurées")
    e += [f"« {tk(r[0])} » en attente de page et déjà en 2.2" for r in requetes(doc) if tk(r[0]) in ATT]
    # 2.4 : les pages indexables qu'aucune entrée de keywords.json ne vise, toutes et elles seules ; « aucune », ou la requête que 2.2 recible vers elles
    n24, vises = lignes(bloc(doc, "### 2.4 ")), {k["target"] for k in KW}
    sans = {p for p, v in REGR.items() if v["servie"] and v["ix"].startswith("oui") and p not in vises}
    e += [f"2.4 : {p} écrite, déjà visée par keywords.json ou hors index" for p in sorted({tk(r[0]) for r in n24} - sans)]
    e += [f"2.4 : {p} absente, visée par aucune entrée de keywords.json" for p in sorted(sans - {tk(r[0]) for r in n24})]
    if f"### 2.4 Pages indexables qu'aucune entrée de `keywords.json` ne vise ({len(n24)})" not in corps(doc):
        e.append("en-tête 2.4")
    att24 = [r for r in n24 if not r[1].startswith("aucune")]
    rec = {(tk(r[0]), tk(r[2])) for r in requetes(doc) if r[3] == "recibler"}
    e += [f"2.4 : {tk(r[0])} attend « {tk(r[1])} », que 2.2 ne recible pas vers elle" for r in att24 if (tk(r[1]), tk(r[0])) not in rec]
    m = re.search(r"(\d+) pages « aucune », avec leur raison(?:, et (\w+) dont la requête)?", bloc(doc, "### 2.4 "))
    if not m or int(m.group(1)) != len(n24) - len(att24) or NOMBRES.get(m.group(2) or "zéro") != len(att24):
        e.append(f"2.4 : {len(n24) - len(att24)} pages « aucune » et {len(att24)} en attente du lot L1 mesurées")
    nrec = sum(r[3] == "recibler" for r in requetes(doc))
    for m in re.finditer(r"les (\d+) changements de cible", corps(doc)):
        if int(m.group(1)) != nrec:
            e.append(f"« {m.group(0)} » : {nrec} lignes « recibler » en 2.2")
    n12 = lignes(bloc(doc, "### 1.2 "))
    if f"({len(n12)} pages)" not in bloc(doc, "### 1.2 "):
        e.append(f"en-tête 1.2 : {len(n12)} exceptions")
    if f"### 1.3 Place de chaque page ({len(pages(doc))} lignes)" not in corps(doc):
        e.append(f"en-tête 1.3 : {len(pages(doc))} lignes")
    typ = {v["type"] for v in REGR.values() if not v["type"].startswith("fichier non routé")}
    if f"({len(REGR)} lignes, {len(typ)} types et les fichiers non routés)" not in corps(doc).split("\n## ")[0]:
        e.append(f"introduction : registre de {len(REGR)} lignes et {len(typ)} types")
    if not re.search(rf"\({len(KW)} requêtes au \d\d/\d\d\)", corps(doc).split("\n## ")[0]):
        e.append(f"introduction : {len(KW)} requêtes de keywords.json")
    return e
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
    ok("A-D29", "/secteurs/therapeutes" not in vis and th and th[0][1].startswith("aucune") and "D12" in th[0][3] and "Q1" in th[0][3]
       and "réécrite au lot P2" in th[0][3] and "therapeutes` passe en `seo.noindex" not in doc.split("\n## Annexe B")[0]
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
       and "`OFFRE_D30`" in bloc(doc, "### 3.12 ") and len(D30) == 11 and "`OFFRE_D30`" in lots(doc).get("L3", ["", "", ""])[2]
       and not [l for l in chapitre(doc, "## 7. ").splitlines() if l.startswith("| ") and "D30" in l])
    capture = re.findall(r"\['(\w+)', '[^']+', '\w+', '\w+', ([01])\]", LEADCAP.split("export const formulaire", 1)[-1].split("]],")[0] + "]")
    ok("A-D37", capture == [("email", "1"), ("entreprise", "0")] and "trois champs" not in bloc(doc, "### 3.16 ") and "D31" in chapitre(doc, "## 0. "))
    ok("A-D38", "Umami" in chapitre(doc, "## 0. "))
    r36b = [r for r in ordre(doc, "### 3.6 ") if r[1] == "Preuve"]
    ok("A-D39", r36b and all(v in r36b[0][3] for v in ("Toulouse", "Lyon", "Paris", "Q33")) and "Q33" in lt.get("P2", [""] * 3)[2])
    ok("A-D40", "#330" in lt.get("L7a", [""] * 2)[1] and all(x in lt.get("L7a", [""] * 3)[2] for x in ("`lead-capture-band`", "`LeadCapture.astro`", "`CtaFormInline.astro`", "`/api/lead-magnet`", "`RELANCE_SECRET`")) and "J+3" not in " ".join(lt.get("L7c", [])) and "J+3" not in chapitre(doc, "## 7. "))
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
                # bande déclarée et servie (le tunnel du silo ne s'ajoute qu'à une page sans ressource, src/lib/internal-mesh.ts:1245)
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
    # L14 (menu à cinq portes) pointe `/modeles-ia`, créée par L15 : L14 dépend de L15, jamais l'inverse ; paires de 6.1 et sorties accordées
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
def coordination(doc):
    # 6.1 : lignes de la table « Révision planifiée »
    b = bloc(doc, "### 6.1 ")
    i = b.find("\n| Révision planifiée |")
    return [] if i < 0 else [cellules(l) for l in b[i + 1:].split("\n\n")[0].splitlines()[2:]]
def CO(doc, cal=None):
    # 8. Contenu à publier : chaque ligne de 8.2 = une entrée ouverte du calendrier (id, requête, URL, rang) ou « à créer » ; silo de SILOS ;
    # lead magnet de LEAD_MAGNETS ; requête absente de la table 2.2 (sauf la ligne en gras) ; chaque silo sauf studio a un article ;
    # contenus, contenus sans lead_magnet et requêtes par cluster de 8.3 = mesure des sources
    e = []
    silos = set(re.findall(r"^  ([a-z]+): \{\n    label", TAXO[TAXO.index("export const SILOS"):TAXO.index("export type Silo")], re.M))
    mags = set(re.findall(r"^  ['\"]([a-z0-9-]+)['\"]: \{\n    title", CONV, re.M))
    pj = {k: "attachments:" in b for k, b in re.findall(r"^  ['\"]([a-z0-9-]+)['\"]: \{\n((?:    .*\n|     .*\n)+?)  \},", CONV.split("export const LEAD_MAGNETS")[1].split("} as const")[0], re.M)}
    cal = {x["id"]: x for x in (CAL if cal is None else cal)}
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
            # contenu à créer : dossier de son type, page absente du registre, requête en attente (25-) sur cette page avec son volume et son KD le plus haut
            dossier, a = {"article": "/blog/", "guide": "/ressources/guides/", "comparatif": "/ressources/comparatifs/"}.get(nu(c[5]), "?"), ATT.get(req, {})
            kd = max([x for x in [a.get("difficulty")] + [int(k) for k in re.findall(r"KD Ahrefs (\d+)", a.get("source", ""))] if x is not None], default=None)
            m = re.match(r"([\d\u202f]+)(?:, KD (\d+))? ;", src_)
            e += [f"8.2 : {urlc} : rang {rang} pour un contenu à créer"] * (rang != "2")
            e += [f"8.2 : {urlc} : page déjà servie, ou hors du dossier de son type"] * (urlc in REGR or not urlc.startswith(dossier))
            e += [f"8.2 : {urlc} : « {req} » n'est pas en attente de cette page (25-)"] * (a.get("target") != urlc)
            e += [f"8.2 : {urlc} : volume ou KD de « {req} » absent, ou différent de 25-"] * (not m or entier(m.group(1)) != a.get("volume") or (int(m.group(2)) if m.group(2) else None) != kd)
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
    # 25- : chaque page attendue est à créer en 1.4 ou en 8.2 ; 8.5 : une ligne par silo, chaque question placée, chaque page servie et indexable, ou à créer
    crees = {tk(c[0]) for c in lignes(bloc(doc, "### 1.4 "))} | {nu(c[6]) for c in rows if nu(c[3]) == "à créer"}
    e += [f"25- : {p} n'est à créer ni en 1.4 ni en 8.2" for p in sorted({a["target"] for a in ATT.values()} - crees)]
    b85 = bloc(doc, "### 8.5 ")
    r85, n85 = [cellules(l) for l in b85.splitlines() if re.match(r"^\| [a-z]+ \| \d+", l)], re.search(r"\((\d+)\)", b85.splitlines()[1])
    e += ["8.5 : pas une ligne par silo"] * (sorted(c[0] for c in r85) != sorted(silos))
    e += ["8.5 : total du titre faux"] * (not n85 or int(n85.group(1)) != sum(entier(c[1].split(",")[0]) for c in r85))
    for c in r85:
        n, ecrites = entier(c[1].split(",")[0]), len(re.findall(r"« [^»]+ »", c[3]))
        e += [f"8.5 : {c[0]} : {n} questions annoncées, {ecrites} placées"] * (n != ecrites)
        e += [f"8.5 : {c[0]} : page {p} ni servie et indexable, ni à créer" for p in re.findall(r"`(/[^`]*)`", c[3])
              if p not in crees and not (p in REGR and REGR[p]["servie"] and REGR[p]["ix"].startswith("oui"))]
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
        # requête en attente de la page (25-) ou, déjà suivie, promise à elle en 2.2 ou en 2.9
        q, pr = tk(c[4]), promise(doc, tk(c[4]), r)
        e += [f"1.4 : « {q} » n'est pas en attente de {r} (25-)"] * (ATT.get(q, {}).get("target") != r and pr is None)
        m = re.match(r"[\d\u202f]+|n\.m\.", c[9])
        e += [f"1.4 : volume de « {q} » absent, ou différent de 25-"] * (not m or entier(m.group(0)) != (ATT.get(q, {}).get("volume") if pr is None else pr))
        e += [f"1.4 : title de {r} de {len(c[5])} caractères (60 au plus)"] * (len(c[5]) > 60)
        e += [f"1.4 : méta de {r} de {len(c[7])} caractères (160 au plus)"] * (len(c[7]) > 160)
    # 6.1 : chaque révision planifiée du calendrier a sa ligne (id, page, semaine) avec le lot qui réécrit sa page ; publiée depuis le relevé, elle peut y rester
    co, lt61 = coordination(doc), lots(doc)
    rev = {i: x for i, x in cal.items() if x["type"] == "révision" and x["statut"] == "planifié"}
    e += [f"6.1 : révision planifiée {i} ({rev[i]['urlCible']}) absente de la coordination" for i in sorted(set(rev) - {tk(c[0]) for c in co})]
    for c in co:
        i, page = tk(c[0]), (re.findall(r"`([^`]+)`", c[1]) or ["?"])[0]
        x = cal.get(i)
        if not x or x["type"] != "révision" or x["statut"] not in ("planifié", "publié", "mesuré"):
            e.append(f"6.1 : {i} n'est ni une révision planifiée ni une révision publiée du calendrier")
            continue
        e += [f"6.1 : {i} : page {page} ≠ {x['urlCible']}"] * (page != x["urlCible"])
        e += [f"6.1 : {i} : semaine {c[2]} ≠ {x['semainePrevue']}"] * (x["statut"] == "planifié" and c[2] != x["semainePrevue"])
        lp = re.findall(r"\b[LP]\d+[a-z]?\b", c[3])
        e += [f"6.1 : {i} : lot {c[3]}, qui n'est pas {lot_p(x['urlCible'])}, ou absent de 6.2"] * (lot_p(x["urlCible"]) not in lp or any(p not in lt61 for p in lp))
    m = re.search(r"\*\*Coordination avec les révisions planifiées de la routine\*\*.*? : (\w+) révisions? planifiées?", bloc(doc, "### 6.1 "))
    e += [f"6.1 : {m.group(1) if m else '?'} révisions planifiées annoncées, {len(co)} écrites"] * (not m or NOMBRES.get(m.group(1)) != len(co))
    return e
def promise(doc, q, r):
    # requête déjà suivie (2.2) ou ajoutée (2.9) qui passera à la page à créer `r` (1.4) : son volume, si sa ligne de 2.2, ou une phrase de 2.9 qui la cite, nomme `r` et le lot
    # de `r` en 1.4 ; sinon None
    lot = next((c[8] for c in lignes(bloc(doc, "### 1.4 ")) if tk(c[0]) == r), None)
    nomme = lambda x: bool(lot) and f"`{r}`" in x and re.search(rf"\blot {re.escape(lot)}\b", x)
    for c in requetes(doc):
        if tk(c[0]) == q and nomme(c[5]):
            return entier(c[1])
    for c in table_de(doc, "### 2.9 ", "Requête ajoutée"):
        if tk(c[0]) == q and any(q in l and nomme(l) for l in bloc(doc, "### 2.9 ").splitlines() if not l.startswith("|")):
            return entier(c[1])
    return None
def OT(doc):
    # 6.5, ordre du travail : ce que le dépôt permet de relire (page, requête, volume, état d'indexation W52, lot, ordre) ; la valeur, le KD, l'intention et
    # l'aperçu IA sortent des exports, hors dépôt : leur forme seule est lue
    b, e, lt = bloc(doc, "### 6.5 "), [], lots(doc)
    tete = re.search(r"\*\*Passent devant leur valeur\*\* : ([^.]*)\.", b)
    tete = re.findall(r"`(/[^`]*)`", tete.group(1)) if tete else []
    princ, cree = {tk(c[0]): c[5].strip("«» ") for c in pages(doc)}, {tk(c[0]): tk(c[4]) for c in lignes(bloc(doc, "### 1.4 "))}
    vol, ix = {tk(r[0]): r[1] for r in requetes(doc)}, {pg(x["url"]): x["verdict"] == "PASS" for x in INDEX52}
    rows = [cellules(l) for l in b.splitlines() if re.match(r"^\| [LP]\d", l)]
    m = re.search(r"\((\d+) pages\)", b.splitlines()[1])
    e += [f"6.5 : {m.group(1) if m else '?'} pages annoncées, {len(rows)} écrites"] * (not m or int(m.group(1)) != len(rows))
    e += [f"6.5 : {len(rows)} lignes, 60 au plus"] * (len(rows) > 60)
    e += [f"6.5 : {p} écrite {n} fois" for p, n in collections.Counter(tk(c[1]) for c in rows).items() if n > 1]
    for c in rows:
        p, q, etat = tk(c[1]), tk(c[3]), c[8]
        servie = p in REGR and REGR[p]["servie"] and REGR[p]["ix"].startswith("oui")
        e += [f"6.5 : lot {c[0]} de {p} absent de 6.2"] * (c[0] not in lt)
        e += [f"6.5 : {p} ni servie et indexable, ni à créer"] * (not servie and p not in cree)
        e += [f"6.5 : {p} : « {q} » n'est pas sa requête principale"] * (q != (princ.get(p) or cree.get(p)))
        pr = promise(doc, q, p) if p in cree else None
        e += [f"6.5 : {p} : volume {c[4]} ≠ 2.2 ou 25-"] * (c[4] != vol.get(q, "") and entier(c[4]) != (ATT.get(q, {}).get("volume") if pr is None else pr))
        attendu = ("à créer",) if p in cree else ("à jour", "ancien title", "ancien texte") if ix.get(p) else ("hors index",)
        e += [f"6.5 : {p} : état « {etat} » contraire à gsc-index.json"] * (etat not in attendu)
        forme = re.fullmatch(r"(\d+|n\.m\.) / (\d+|n\.m\.)", c[5]) and c[6] in ("décision", "considération", "information") and c[7] in ("oui", "non", "n.m.") and entier(c[2]) is not None and c[9]
        e += [f"6.5 : {p} : KD, intention, aperçu IA, valeur ou geste hors forme"] * (not forme)
    rang = {"P1": 1, "P2": 2, "P3": 3, "L4": 3, "P4": 4}
    cles = [(tk(c[1]) not in tete, rang.get(c[0], 9), 0 if tk(c[1]) in tete else -(entier(c[2]) or 0)) for c in rows]
    e += ["6.5 : lignes hors de l'ordre des lots et de la valeur"] * (cles != sorted(cles) or len(tete) != 2)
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
# Routes redirigées en 301 après le build du sitemap (11/12) : fusion W52 du 21/12 et fiche client retirée le 24/12, `src/data/depublished.ts:119-124`. Chacune doit être
# dans REDIR et non servie au registre, sinon l'exemption est ignorée.
REDIRIGEES_APRES_BUILD = {"/ressources/comparatifs/n8n-vs-make-vs-zapier", "/cas-clients/isabelle-diaz-naturopathe"}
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
            h = d.get("h1_fr") or next((s["h1_fr"] for s in d.get("sections") or [] if isinstance(s, dict) and s.get("h1_fr")), None) or (t if m else d.get("title_fr") or d.get("title") or "")
            return {"title": t, "H1": re.sub(r"<[^>]+>", "", h)}
    return None
def absents(q, txt):
    w = set(nmots(txt.replace("-mail", "mail")).split())
    return [k for k in pleins(q) if not (k in w or (k.endswith("s") and k[:-1] in w) or k + "s" in w)]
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
    # requête principale de 1.3 absente du title ou du H1 de la page : 2.9 nomme la page, les mots qui manquent et le lot ; la moitié des mots
    # au plus présente : la page parle peut-être d'autre chose, la ligne dit pourquoi la requête reste la sienne
    e, lt, T9 = [], set(lots(doc)), {tk(c[0]): c for c in table_de(doc, "### 2.9 ", "Page à compléter")}
    for r in pages(doc):
        p, m = tk(r[0]), re.match(r"« (.+?) »$", r[5])
        t = tete_source(p) if m and p in REGR and REGR[p]["servie"] else None
        if not t:
            continue
        q, c = m.group(1), T9.pop(p, None)
        a = {k: absents(q, t[k]) for k in ("title", "H1")}
        if not (a["title"] or a["H1"]):
            e += [f"2.9 : {p} porte déjà sa requête au title et au H1"] * bool(c)
            continue
        if not c:
            e.append(f"{p} : « {q} » absente du title ou du H1, sans ligne en 2.9")
            continue
        ecrits = [sorted(re.findall(r"« ([^»]+) »", x)) for x in (c[2], c[3])]
        e += [f"2.9 : {p} : requête {c[1]}, 1.3 dit « {q} »"] * (c[1] != f"« {q} »")
        e += [f"2.9 : {p} : mots absents {ecrits}, mesurés {[sorted(a['title']), sorted(a['H1'])]}"] * (ecrits != [sorted(a["title"]), sorted(a["H1"])])
        e += [f"2.9 : {p} : lot {c[4]}, 6.2 la donne à {lot_p(p)}"] * (c[4] != lot_p(p) or c[4] not in lt)
        seuls = [k for k in pleins(q) if k in a["title"] and k in a["H1"]]
        e += [f"2.9 : {p} : la moitié des mots de « {q} » au plus dans son title et son H1, sans raison"] * (2 * len(seuls) >= len(pleins(q)) and len(c[5]) < 30)
    sans = {tk(r[0]) for r in pages(doc) if r[5] == "-"}
    e += [f"6.2 : {k} : requête en tête du H1 de {p}, qui n'en a pas en 1.3" for k, c in lots(doc).items() for u in c[2].split(" ; ")
          for p in re.findall(r"`(/[^`]+)`", u.split("H1 de ")[1] if "H1 de " in u and re.search(r"requête[^;]*en tête", u) else "") if p in sans]
    return e + [f"2.9 : {p} : ligne sans objet" for p in T9 if tete_source(p)]

def PP(doc):
    # 2.9, ce que le lot L1 écrit dans keywords.json : (a) requêtes principales posées en priorité 1, chacune contre 2.2 et contre le choix que le fichier
    # donnerait seul ; (b) requêtes ajoutées, absentes du fichier, de 2.2 et de 25-, qui gardent leur ligne ici tant que L1 ne les a pas écrites.
    # Toute requête principale de 1.3 est en 2.2 ou en (b)
    e, V22, neuves = [], {tk(r[0]): r[1] for r in requetes(doc)}, {tk(c[0]): c for c in table_de(doc, "### 2.9 ", "Requête ajoutée")}
    ouverte = lambda p: p in REGR and REGR[p]["servie"] and REGR[p]["ix"].startswith(("oui", "inconnu"))
    for q, c in neuves.items():
        e += [f"2.9 : « {q} » est déjà dans keywords.json ou en 2.2 : ligne à retirer"] * (q in KWQ or q in V22) + [f"2.9 : « {q} » attend sa page dans 25-"] * (q in ATT)
        e += [f"2.9 : « {q} » vise {c[3]}, page fermée ou absente"] * (not ouverte(tk(c[3]))) + [f"2.9 : « {q} » : grappe {c[4]} inconnue"] * (tk(c[4]) not in {k["cluster"] for k in KW})
        e += [f"2.9 : « {q} » : priorité {c[5]}"] * (c[5] not in ("1", "2", "3")) + [f"2.9 : « {q} » : volume {c[1]} illisible"] * (entier(c[1]) is None)
    for c in table_de(doc, "### 2.9 ", "Page"):
        p, q, seul = tk(c[0]), c[1].strip("« »"), principale_calculee(doc, tk(c[0]), seul=True)
        vise = tk(neuves[q][3]) if q in neuves else cible(doc, q)
        e += [f"2.9 : « {q} » vise {vise}, pas {p}"] * (vise != p) + [f"2.9 : « {q} » : volume {c[2]}"] * (c[2] != (neuves[q][1] if q in neuves else V22.get(q)))
        e += [f"2.9 : {p} : à la place de {c[3]}, le fichier choisit « {seul} »"] * (c[3] != ("-" if seul == q else f"« {seul} »")) + [f"2.9 : « {q} » ajoutée sans priorité 1"] * (q in neuves and neuves[q][5] != "1")
    return e + [f"1.3 : {r[5]} ({tk(r[0])}) ni en 2.2 ni en 2.9" for r in pages(doc) if r[5].strip("« »") not in V22 and r[5] != "-" and r[5].strip("« »") not in neuves]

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
AILLEURS = re.compile(r"\b(?:du|au|le|ce) (?:guide|service|comparatif|billet|secteur)\b|\bla (?:publicité|page)\b|`/")
def GE(doc):
    # 6.5 : un texte à écrire (entre guillemets, colonne Geste) dont la plus longue requête connue (2.2, ajouts de 2.9 ; deux mots pleins au moins) vise une autre page : la même
    # proposition nomme cette page, ou porte la ville ou le métier de la sienne ; sinon la page prend la requête d'une autre
    e, R = [], collections.defaultdict(set)
    for q, p in [(tk(r[0]), tk(r[2])) for r in requetes(doc)] + [(tk(c[0]), tk(c[3])) for c in table_de(doc, "### 2.9 ", "Requête ajoutée")]:
        R[tuple(pleins(q))].add(p)
    for c in [cellules(l) for l in bloc(doc, "### 6.5 ").splitlines() if re.match(r"^\| [LP]\d+[a-z]? \| `/", l)]:
        p = tk(c[1])
        for u in c[9].split(" ; "):
            for x in re.findall(r"«\s*([^»]+?)\s*»", u):
                w = pleins(x)
                T = [(j - i, R[tuple(w[i:j])]) for i in range(len(w)) for j in range(i + 2, len(w) + 1) if tuple(w[i:j]) in R]
                n = max([k for k, _ in T], default=0)
                if n and not any(k == n and p in P for k, P in T) and not AILLEURS.search(u) and p.rsplit("/", 1)[1] not in nmots(u).split():
                    e.append(f"6.5 : {p} : « {x} » porte la requête de {sorted(next(P for k, P in T if k == n))}")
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
    # est dans cette section ; (3) un contenu créé ou à créer est en 8.2, jamais ailleurs au chapitre 8
    e, titres = [], set(re.findall(r"^#{2,3} (\d+(?:\.\d+)?)[ .]", doc, re.M))
    for n, l in lignes_corps(doc):
        e += [f"l.{n} : renvoi à la section {m.group(1)}, qui n'existe pas" for m in RENVOI.finditer(l) if m.group(1) not in titres and not l[:m.start()].endswith("registre (")]
        e += [f"l.{n} : `{p}` n'est pas en {s}" for p, s in re.findall(r"`(/[a-z0-9/-]+)`[^`();|,]{0,20}\(([1-8]\.\d{1,2})(?=[),; ])", l)
              if s in titres and f"`{p}`" not in bloc(doc, f"### {s} ")]
        e += [f"l.{n} : contenu à créer cherché en {s}, il est en 8.2" for u in re.split(PROP, l) if re.search(r"\b(?:créée?s?|créer)\b", u)
              for s in re.findall(r"(?:\(|\bde )(8\.[1345])(?=[),; ]|$)", u)]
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
# ce que L17 (prix, cadrage, heure, hébergement) et L18 (cible) changent dans le texte d'une page
CHANGE = (("L17", re.compile(r"prix\.(?:web\.|horaire|sprint)|(?i:à votre nom|(?:sur|dans) vos comptes)")), ("L18", re.compile(r"\bETI\b")))
def brut(route):
    # texte des fichiers d'une page, jetons de prix compris
    t = ""
    for p in [x.strip() for x in REGR[route]["src"].split(" + ")]:
        for f in ["src/content/" + p[2:]] if p.startswith("c:") else ["src/pages/" + p[2:], "src/data/pages/" + os.path.splitext(p[2:])[0].replace("/", "-") + ".json"]:
            t += open(f, encoding="utf-8").read() if os.path.isfile(f) else ""
    return t + texte_papier(route)
def DP(doc, src=None):
    # (1) un lot qui écrit une page que L17 ou L18 change dépend de ce lot, sinon elle est jugée sur un texte périmé ; (2) « Nouveau site en ligne » (6.1) nomme tous les lots de
    # la table des paires, L17 et L18, et L12, qui attend cet événement, dépend de chacun
    e, lt, P = [], lots(doc), collections.defaultdict(set)
    for r, v in REGR.items():
        if v["servie"]:
            P[lot_p(r)].add(r)
    for k in lt:
        if re.fullmatch(r"L[2-7][a-e]?", k):
            P[k] |= {r for r in re.findall(r"`(/[^`\s]*)`", lt[k][3]) if REGR.get(r, {}).get("servie")}
    for k in sorted(set(P) & set(lt)):
        for a, motif in CHANGE:
            q = [] if a in aval(lt, k) else [r for r in sorted(P[k]) if motif.search((src or {}).get(r) or brut(r))]
            e += [f"{k} écrit {r} sans dépendre de {a}" for r in q[:1]]
    b = bloc(doc, "### 6.1 ")
    par = next((l for l in b.splitlines() if l.startswith("**Nouveau site en ligne.**")), "")
    dits = set(re.findall(r"\bL\d+[a-z]?\b", par.split("N'en font pas partie")[0]))
    dus = {c[0] for c in lignes(b, "| ") if re.fullmatch(r"L\d+[a-z]?", c[0])} | {"L17", "L18"}
    return e + ([f"6.1 : {k} manque sous « Nouveau site en ligne »" for k in sorted(dus - dits)] if par else ["6.1 : « Nouveau site en ligne » n'est défini nulle part"]) \
        + [f"L12 n'attend pas {k}, qui met le nouveau site en ligne" for k in sorted(dits - aval(lt, "L12"))]
VERSION = re.compile(r"(?<![\w/.-])[a-zéè0-9]+(?:-[a-zéè0-9]+)*-v\d+\b")
def VN(doc):
    # 6.1 : un lot nomme un modèle de maquette, jamais sa version, et celui qui en porte une attend l'arrêt de 29- §17
    return [f"l.{n} : {m.group(0)}, version de maquette écrite" for n, l in lignes_corps(doc) for m in VERSION.finditer(l)] \
        + [f"{k} porte une maquette sans attendre l'arrêt de 29- §17" for k, c in lots(doc).items() if re.search(r"\bVF (?:du|des) modèles?\b|\bprototype `", c[2]) and "attend l'arrêt de `29-` §17" not in c[2]]
CONTROLES = [("P1", "une ligne par route, statut du registre", P1), ("P2", "une étape parmi cinq", P2), ("P3", "non servie = hors funnel", P3),
             ("P4", "CTA principal accordé à l'étape", P4), ("P5", "lead magnet existant", P5), ("P6", "requête principale de 1.3 recalculée", P6),
             ("Q1", "chaque requête une fois, action selon keywords.json", Q1), ("Q2", "cible servie, indexable, dans le funnel", Q2), ("Q3", "aucune collision hors liste", Q3),
             ("Q4", "page indexable : requête ou « aucune »", Q4), ("Q5", "pages protégées gardées", Q5),
             ("Q6", "aucun départ depuis un top 10 protégé", Q6), ("Q7", "couples du top 10 gardés, liste « sous le seuil » de 2.6 recalculée", Q7),
             ("Q8", "top 10 GSC des protégées en 2.2", Q8), ("V", "volumes égaux à keywords.json", V),
             ("W", "mots pleins sur la cible, ou lot nommé", W), ("L", "chaque lot dépend de L0", L),
             ("M", "4.3 : trois sources indexables", M), ("T", "3.17 = types jamais utilisés posés", T), ("C", "comptes écrits = comptes", C),
             ("H", "héritière d'une 301 du top 10 protégée", H_), ("CITE", "citations : fichier, ligne, texte, date, ID", CITE),
             ("F1", "étape et CTA du type écrit en 1.3, selon 1.1 et 1.2", F1), ("F2", "lead magnet = celui du silo", F2),
             ("F3", "ordres : rangs, preuve avant le milieu, clôtures et CTA", F3), ("N", "section 7 : extérieur réel seulement", N),
             ("B", "garde d'entrée vide dans la commande", B),
             ("G", "positions, impressions et comptes par étape recalculés", G),
             ("CY", "lots L et V : prérequis et paires", CY),
             ("G41", "4.1 égale à SILOS et MONEY_PAGE", S41), ("G43", "4.3 : sources aujourd'hui = référence", M43),
             ("A", "décisions de l'annexe A (A-D1 à A-D44)", A), ("S", "sections citées existantes", S), ("E", "aucun tiret cadratin", E),
             ("R", "15 + 20 recommandations, statut sourcé", R), ("X", "renvois de sections et de lots, colonne Lot", X),
             ("BS", "2.5 : un besoin, une page, sinon la raison", BS), ("SU", "2.9 : mots de la requête principale absents du title ou du H1", SU), ("PP", "2.9 : requêtes principales et requêtes ajoutées au lot L1", PP),
             ("AP", "un formulaire dépend du lot qui change son API", AP), ("AL", "6.3 et 6.4 : l'action est dans la fiche de son lot", AL),
             ("GE", "6.5 : aucun texte pris à une autre page", GE), ("OE", "chapitre 3 : une exception par page hors du modèle", OE), ("PC", "pourcentages et rapports datés ou sourcés", PC),
             ("O", "organisms du chapitre 3 exemptés (critère 12)", O), ("CO", "8 : articles par silo, entrées du calendrier, lead magnets", CO), ("OT", "6.5 : page, requête, volume, état, lot et ordre", OT), ("TB", "tables de 32- et 33- : autant de cellules que l'en-tête", TB), ("MQ", "33- : type → maquette de 29- §13, lot V, témoin", MQ), ("SM", "sitemap d'audit-visuel = registre", SM),
             ("SMr", "repli src/content = registre", lambda d: SM(d, repli=True)),
             ("CODE", "citations de code : la ligne citée porte le texte annoncé", CODE), ("C33", "comptes de 29-, 30-, 32- et 33- contre le registre, datés", C33),
             ("HE", "l'heure ne vend que les évolutions après la livraison", HE), ("DV", "« aucun devis » : exception de l'application mobile", DV),
             ("CG", "CGV : chaque clause périmée a son lot", CG), ("RV", "renvois nus : section existante, page qui y est", RV), ("ET", "1.2 : contenus qui chiffrent une prestation", ET),
             ("DP", "lots L17 et L18 avant les pages ; nouveau site en ligne", DP), ("VN", "maquettes nommées sans version, arrêt de 29- §17", VN),
             ("K", "2.7 : cannibalisation GSC W52 recalculée", K), ("Z", "2.8 : CTR par tranche et pages désignées W52", Z)]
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
def m_descend(titre, debut):
    def f(doc):  # la ligne passe sous la suivante, les rangs restent en place
        a = ligne_de(doc, titre, lambda l: l.startswith(debut)); L = bloc(doc, titre).splitlines(); b = L[L.index(a) + 1]
        return remplacer(doc, a + "\n" + b, f"| {cellules(a)[0]} |" + b.split("|", 2)[2] + f"\n| {cellules(b)[0]} |" + a.split("|", 2)[2])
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
    return remplacer(doc, l, l + "\n| `pme agence ia` | n.m. | `/services` | ajouter | - | requête de marque, essai |")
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
def m_promise(q, note, volume, ou="2.2"):
    # page à créer fictive en 1.4, dont la requête est déjà suivie : `note` dit, dans la dernière colonne de 2.2 ou dans une phrase de 2.9, à quelle page et à quel lot elle passera
    def f(doc):
        if ou == "2.2":
            l = ligne_de(doc, "### 2.2 ", lambda l: l.startswith(f"| `{q}` |"))
            doc = remplacer(doc, l, "| " + " | ".join(cellules(l)[:5] + [note]) + " |")
        else:
            doc = remplacer(doc, "\n## 3. ", f"\n« {q} » {note}.\n\n## 3. ")
        return m_apres("### 1.4 ", "| --- |", f"| `/essai` | essai | essai | essai | `{q}` | Essai | Essai | Essai | L15 | {volume} |")(doc)
    return f
def m_65_promise(doc):
    # la même en 6.5, par une phrase de 2.9 : volume de 2.9 faussé, 6.5 garde l'ancien
    doc = m_promise("comment faire un bon prompt ia", "passe sur `/essai`, au lot L15", 80, "2.9")(doc)
    doc = remplacer(doc, "| `comment faire un bon prompt ia` | 70 |", "| `comment faire un bon prompt ia` | 80 |")
    l = ligne_de(doc, "### 6.5 ", lambda l: l.startswith("| P1 | `/services/application-mobile` |"))
    return remplacer(doc, l, l + "\n| L15 | `/essai` | 1 | `comment faire un bon prompt ia` | 70 | n.m. / 29 | information | oui | à créer | essai |")
def m_61(k, val):
    # coordination de 6.1 : cellule k de la première ligne faussée, ou ligne retirée (k = None), devant un calendrier où sa révision est planifiée à la semaine écrite
    def f(doc):
        l = "| " + " | ".join(coordination(doc)[0]) + " |"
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
def m_table29(entete, ligne):
    # table d'essai posée en tête de 2.9 : la première de cet en-tête est lue, que le lot L1 ait déjà retiré les vraies ou non
    titre = "### 2.9 Requête principale, title et H1\n"
    return lambda doc: remplacer(doc, "\n" + titre, "\n" + titre + "\n" + entete + "\n|" + " --- |" * (entete.count("|") - 1) + "\n" + ligne + "\n")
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
SECONDE = "Restent trois pages, chacune rattachée à son lot."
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
    ("F23", "marque « à écrire » retirée", "W", m_ligne("### 2.2 ", lambda l: l.startswith("| `automatisation vocale par ia"), " ; à écrire au lot P2", "")),
    ("F24", "couple du top 10 retiré de 2.2", "Q8", m_suppr("### 2.2 ", lambda l: l.startswith("| `agence llm strasbourg` |"))),
    ("F25", "lot sans dépendance à L0", "L", m_cellule("### 6.2 ", "| L2 |", 1, "-")),
    ("F26", "« claude team » envoyée vers le blog", "A:A-D31", m_cellule("### 2.2 ", "| `claude team` |", 2, "`/blog/claude-pro-vs-team`")),
    ("F27", "implantation à deux sources en 4.3", "M", lambda doc: remplacer(doc, "| Page | Sources aujourd'hui | Silo | Sources à ajouter |\n| --- | --- | --- | --- |", "| Page | Sources aujourd'hui | Silo | Sources à ajouter |\n| --- | --- | --- | --- |\n| `/implantations/lille` | 0 | studio | `/agence`, `/agence/methode` |")),
    ("F28", "ligne retirée de 3.17", "T", m_suppr("### 3.17 ", lambda l: l.startswith("| `welcome-section` |"))),
    ("F29", "clause D29 retirée de 3.6", "A:A-D35", m_ligne("### 3.6 ", lambda l: l.startswith("| 2 | Réponse |"), "se fait à distance depuis Bordeaux", "se fait depuis Bordeaux")),
    ("F30", "requête ajoutée aux thérapeutes", "A:A-D29", m_cellule("### 2.2 ", "| `agence ia france` |", 2, "`/secteurs/therapeutes`")),
    ("F31", "D30 retirée de la ligne actualité", "A:A-D36", m_ligne("### 1.1 ", lambda l: l.startswith("| actualité |"), "(D30 de R1)", "")),
    ("F32", "« agence ia toulouse » envoyée à Lille", "W", m_req("agence ia toulouse", "| `/implantations/toulouse` |", "| `/implantations/lille` |")),
    ("F33", "volume d'avant les exports remis : anthropic academy 2 400", "V", m_cellule("### 2.2 ", "| `anthropic academy` |", 1, "2\u202f400")),
    ("F34", "citation de la mauvaise ligne (25-:39 → :40)", "CITE", lambda doc: remplacer(doc, "(Q33, `25-reponses-simon-2026-12-07.md:39`), en ligne", "(Q33, `25-reponses-simon-2026-12-07.md:40`), en ligne")),
    ("F35", "requête hors de keywords.json qui n'est pas la marque", "V", m_req("waimia", "requête de marque, ", "requête oubliée, ")),
    ("F258", "volume null alors qu'une source du dépôt colle un volume (« anthropic academy », 2 400 en 31-)", "V", lambda doc: (m_cellule("### 2.2 ", "| `anthropic academy` |", 1, "n.m.")(doc), {**KWQ, "anthropic academy": {**KWQ["anthropic academy"], "volume": None}})),
    ("F36", "décision datée sans source qui la contient", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nRègle : décision du 29/02 (`docs/seo/journal.md:3675`).\n\n## 1. Carte du funnel")),
    ("F37", "ID de R1 inexistant", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nVoir D77 de R1.\n\n## 1. Carte du funnel")),
    ("F38", "étape de 1.3 contraire au type", "F1", m_ligne("### 1.3 ", lambda l: l.startswith("| `/secteurs/batiment` |"), "| considération | AUDIT |", "| découverte | LEAD:calculateur-roi-ia |")),
    ("F39", "lead magnet d'un autre silo", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/claude-ia` |"), "LEAD:guide-achat-claude-pme", "LEAD:charte-ia-entreprise")),
    ("F40", "clôture du guide retirée", "F3", m_suppr("### 3.10 ", lambda l: l.startswith("| 14 | Clôture |"))),
    ("F41", "clôture du secteur vers LEAD", "F3", m_ligne("### 3.5 ", lambda l: l.startswith("| 11 | Maillage et clôture |"), "`AUDIT`", "`LEAD`")),
    ("F42", "remerciement en AUCUN", "P4", m_ligne("### 1.3 ", lambda l: l.startswith("| `/bienvenue/contact` |"), "| APPEL15 |", "| AUCUN |")),
    ("F43", "question Semrush ajoutée en section 7", "N", lambda doc: remplacer(doc, "| accord client |", "| accès | export Semrush | volumes | « Peux-tu exporter Semrush ? » |\n| accord client |")),
    ("F44", "héritière d'une 301 retirée de 2.6", "H", m_suppr("### 2.6 ", lambda l: l.startswith("| `/ressources/guides/claude-in-chrome-entreprise` |"))),
    ("F45", "requête du top 10 de l'URL redirigée retirée", "Q8", m_suppr("### 2.2 ", lambda l: l.startswith("| `extension claude chrome` |"))),
    ("F46", "lot L4 sans la PR #339", "L", m_cellule("### 6.2 ", "| L4 |", 1, "L0, L9a, L9b, L9c")),
    ("F47", "section Claude ajoutée à l'accueil", "A:A-D9", lambda doc: remplacer(doc, "| 3 | Preuve | `case-card-grid` | Cas clients avec accord", "| 2 bis | Claude | `feature-zigzag` | À ajouter : une section Claude. |\n| 3 | Preuve | `case-card-grid` | Cas clients avec accord")),
    ("F48", "compte des pages « aucune » faux dans 2.4", "C", m_nb(r"(\d+) pages « aucune », avec leur raison")),
    ("F259", "page déjà visée par keywords.json remise en 2.4", "C", m_apres("### 2.4 ", "| `/cgv` |", "| `/services/shopify` | aucune | - | aucune : essai |")),
    ("F260", "page de 2.4 rattachée à une requête que 2.2 ne recible pas vers elle", "C", m_cellule("### 2.4 ", "| `/cgv` |", 1, "`formation claude`")),
    ("F261", "compte des changements de cible faux", "C", lambda doc: remplacer(doc, "\n### 6.3 ", "\nEssai : les 999 changements de cible de 2.2.\n\n### 6.3 ")),
    ("F49", "marqueur de début renommé : bloc extrait vide", "RUN", lambda doc: remplacer(doc, "\n<!-- controle:debut -->\n", "\n<!-- controle:début -->\n")),
    ("F50", "ligne finale du code retirée", "RUN", lambda doc: remplacer(doc, '    print(f"FIN : code {code}")\n', "")),
    ("F54", "« price lovable » sans lot : mots seulement dans faq_en", "W", lambda doc: m_ligne("### 2.2 ", lambda l: l.startswith("| `price lovable` |"), "à écrire au lot P3", "prix de Lovable")(doc)),
    ("F55", "question tranchée par Q1 ajoutée en section 7", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| montant | secteurs | pages secteurs | « Faut-il réécrire tous les secteurs ? » |\n| geste dans un compte |")),
    ("F56", "position de 2.6 modifiée (« claude ia » 7,3 → 4,3)", "G", lambda doc: remplacer(doc, "| « claude ia » | 7,3 |", "| « claude ia » | 4,3 |")),
    ("F57", "position W52 de 2.3 modifiée (18,0 → 17,0)", "G", lambda doc: remplacer(doc, "le billet sort à 18,0 avec 195 impressions", "le billet sort à 17,0 avec 195 impressions")),
    ("F262", "position W51 de 2.3 modifiée (18,4 → 17,4)", "G", lambda doc: remplacer(doc, "puis 250 en W51, à 18,4)", "puis 250 en W51, à 17,4)")),
    ("F263", "nombre W50 juste sur une ligne qui n'écrit pas W50", "G", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\n« application métier sur mesure » sort sur `/blog/application-metier-exemples-pme` à 25,5 avec 491 impressions.\n\n## 1. Carte du funnel")),
    ("F264", "impressions W52 de 2.7 remplacées par celles de W50 (195 → 491)", "G", lambda doc: remplacer(doc, "`/blog/application-metier-exemples-pme` (195 impressions)", "`/blog/application-metier-exemples-pme` (491 impressions)")),
    ("F58", "position en prose modifiée (Toulouse 60,1 → 10,1)", "G", lambda doc: remplacer(doc, "position moyenne 60,1, 254 impressions", "position moyenne 10,1, 254 impressions")),
    ("F59", "impressions modifiées en 2.2 (20 → 21)", "G", lambda doc: remplacer(doc, "position moyenne 9,1, 20 impressions", "position moyenne 9,1, 21 impressions")),
    ("F60", "compte par étape de 1.1 modifié (découverte)", "G", m_nb(r"indexables : découverte (\d+)", -30)),
    ("F61", "lead magnet de 4.1 modifié (claude)", "G41", lambda doc: remplacer(doc, "| `/services/integration-claude` | `/ressources/guides/claude-ia` | `guide-achat-claude-pme` |", "| `/services/integration-claude` | `/ressources/guides/claude-ia` | `charte-ia-entreprise` |")),
    ("F62", "compte de sources de 4.3 contraire à la référence (/agence écrit 3)", "G43", lambda doc: remplacer(doc, "| Page | Sources aujourd'hui | Silo | Sources à ajouter |\n| --- | --- | --- | --- |", "| Page | Sources aujourd'hui | Silo | Sources à ajouter |\n| --- | --- | --- | --- |\n| `/agence` | 3 | - | `/`, `/services`, `/tarifs` |")),
    ("F63", "code retiré de la clause d'exception de 3.10", "F3", lambda doc: remplacer(doc, "clôt par `footer-cta-band` avec `APPEL15` au rang 14", "clôt par `footer-cta-band` au rang 14")),
    ("F64", "L5 sans V1", "CY", lambda doc: remplacer(doc, "| L5 | L0, V0, V1, L9e, #339", "| L5 | L0, V0, L9e, #339")),
    ("F65", "L3 jugé sur le design (critère 12) avant V5", "CY", lambda doc: remplacer(doc, "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 |", "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 12, 17 |")),
    ("F66", "P2 sans le lot V de L6", "CY", lambda doc: remplacer(doc, "V6, V7, V10 (jugés avec leurs lots L)", "V6, V10 (jugés avec leurs lots L)")),
    ("F67", "prix inventé dans l'option des mini-outils", "A:A-D11", lambda doc: remplacer(doc, "le palier de 19 à 49 €", "le palier de 19 à 79 €")),
    ("F68", "position sur une ligne sans page : ancre de page retirée (Toulouse)", "G", lambda doc: remplacer(doc, "- Toulouse (`/implantations/toulouse`) : « agence spécialisée en automatisation make à toulouse » (90, priorité 2 dans `keywords.json`) devient secondaire ; la requête principale est « agence ia toulouse » (210, position moyenne 60,1", "- Toulouse : la requête principale est « agence ia toulouse » (210, position moyenne 58,2")),
    ("F69", "compte de l'en-tête 1.3 modifié", "C", m_nb(r"### 1\.3 Place de chaque page \((\d+) lignes\)")),
    ("F70", "compte de types de l'introduction modifié", "C", m_nb(r"\(\d+ lignes, (\d+) types", 1)),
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
    ("F78", "compte de « à distance » faux pour Toulouse", "A:A-D35", lambda doc: remplacer(doc, "« à distance » 17, 10 et 11 fois", "« à distance » 27, 10 et 11 fois")),
    ("F79", "organism Hero remis à l'accueil", "O", m_ligne("### 3.1 ", lambda l: l.startswith("| 1 | Accroche |"), "| `hero-home` |", "| organism Hero |")),
    ("F80", "exemption sans comportement", "O", lambda doc: remplacer(doc, "organism ContactForm (formulaire de `/contact`)", "organism ContactForm (présentation)")),
    ("F81", "requête principale inventée en colonne 2 de 2.6", "Q5", lambda doc: remplacer(doc, "| `/blog/questionnaire-securite-ia` | « questionnaire de sécurité fournisseur ia » |", "| `/blog/questionnaire-securite-ia` | « questionnaire ia inventé » |")),
    ("F82", "compte des indexables de la section 0 faux", "C", m_nb(r"dont (\d+) indexables")),
    ("F83", "compte des requêtes en attente faux", "C", m_nb(r" ; (\d+) requêtes? en attente de leur page")),
    ("F84", "fourchette des mini-outils présentée comme retenue", "A:A-D11", lambda doc: remplacer(doc, "le palier de 19 à 49 € est une proposition de Claude, pas un prix de Simon (« la fourchette de 19 à 49 € est une proposition de Claude, à fixer après mesure du coût réel », `25-reponses-simon-2026-12-07.md:49`)", "le palier de 19 à 49 € est retenu")),
    ("F85", "page protégée par requête suivie retirée de 2.6", "Q5", m_suppr("### 2.6 ", lambda l: l.startswith("| `/ressources/guides/claude-cowork` |"))),
    ("F87", "statut d'indexation de 1.3 contraire au registre", "P1", m_ligne("### 1.3 ", lambda l: l.startswith("| `/blog/questionnaire-securite-portail-achat` |"), "| oui |", "| inconnu |")),
    ("F86", "exception du couple « n8n prix » retirée", "Q8", m_suppr("### 2.6 ", lambda l: l.startswith("- exception top 10 `n8n prix`"))),
    ("F88", "raison vidée sur une ligne écartée de 6.3", "R", m_cellule("### 6.3 ", "| I.6 S33 ", 3, "-")),
    ("F89", "lot inexistant dans la colonne Lot de 6.3", "X", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "P42")),
    ("F90", "nombre de deux chiffres faux sur sa ligne citée (88 → 87)", "CITE", lambda doc: remplacer(doc, "Le registre compte 88 types jamais utilisés sur 225", "Le registre compte 87 types jamais utilisés sur 225")),
    ("F207", "1.3 : magnet du silo à la place de la bande servie (claude-rgpd-pme)", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/claude-rgpd-pme` |"), "LEAD:kit-conformite-claude-entreprise", "LEAD:guide-achat-claude-pme")),
    ("F210", "1.3 : magnet du silo à la place du cta-final de ressource (roi-automatisation)", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/roi-automatisation` |"), "LEAD:calculateur-roi-ia", "LEAD:grille-taches-a-automatiser")),
    ("F237", "1.3 : magnet d'avant la PR #387 à la place du champ lead_magnet du JSON (agent-ia-definition)", "F2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/ressources/guides/agent-ia-definition` |"), "LEAD:grille-cadrage-agent-ia", "LEAD:grille-taches-a-automatiser")),
    ("F208", "L10 sans V0", "CY", lambda doc: re.sub(r"(?m)^\| L10 \| [^|]* \|", "| L10 | L0 |", doc, count=1)),
    ("F209", "variable qui allume la relance retirée du contenu de L7a", "A:A-D40", lambda doc: remplacer(doc, "tant que la variable `RELANCE_SECRET` manque (`src", "tant que la variable manque (`src")),
    ("F91", "D23 retirée du lot L13", "A:A-D44", lambda doc: remplacer(doc, "(D23 de R1, tenue)", "(tenue)")),
    ("F178", "L13 recrée une page de classement", "A:A-D44", lambda doc: remplacer(doc, "L13 ne crée pas de page, et", "L13 crée une page, avec une grille publique, et")),
    ("F179", "couple à fragments remis sous le seuil en 2.6", "Q7", lambda doc: remplacer(doc, "- `/blog/mods-claude-code-securite-pme` :", "- `/blog/claude-pro-vs-team` : « claude pro vs team », 9, 2 impression(s)\n- `/blog/mods-claude-code-securite-pme` :")),
    ("F92", "page cannibalisée retirée de 2.7", "K", m_suppr("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"))),
    ("F93", "compte de la tranche 4 à 10 modifié", "Z", lambda doc: remplacer(doc, "tranche 4 à 10 : 105 pages", "tranche 4 à 10 : 90 pages")),
    ("F94", "nombre faux sur sa ligne citée (18 000 → 18 001, 31-:131)", "CITE", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nEssai (volume 18 001, 31-:131).\n\n## 1. Carte du funnel")),
    ("F96", "page désignée retirée de 2.8", "Z", m_suppr("### 2.8 ", lambda l: l.startswith("| `/ressources/comparatifs/mistral-vs-claude-pme` |"))),
    ("F97", "impressions d'une page désignée modifiées (66 → 56)", "Z", m_cellule("### 2.8 ", "| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` |", 1, "56")),
    ("F98", "étape hors des cinq en 1.3", "P2", m_ligne("### 1.3 ", lambda l: l.startswith("| `/secteurs/batiment` |"), "| considération |", "| réflexion |")),
    ("F99", "lot inexistant cité dans le corps (P42)", "X", lambda doc: remplacer(doc, "\n## 1. Carte du funnel", "\nVoir le lot P42.\n\n## 1. Carte du funnel")),
    ("F100", "« J+3 » dans la colonne Pages de L7c", "A:A-D40", m_ligne("### 6.2 ", lambda l: l.startswith("| L7c |"), "`/audit-ia-pme` |", "`/audit-ia-pme` (relance J+3) |")),
    ("F101", "question de la section 7 tranchée par une sous-puce de 25- (OmniaKey)", "N", lambda doc: remplacer(doc, "| geste dans un compte |", "| accord client | x | y | « Peut-on revendre un accès brut aux LLM, sur le modèle d'OmniaKey ? » |\n| geste dans un compte |")),
    ("F102", "raison sourcée par une question absente de 25- (Q999)", "R", m_cellule("### 6.3 ", "| I.6 S33 ", 3, "Semrush non fourni (Q999)")),
    ("F103", "ligne de 6.3 en « bloquée »", "R", m_cellule("### 6.3 ", "| I.6 S33 ", 1, "bloquée")),
    ("F104", "libellé de 6.3 changé d'un caractère", "R", m_cellule("### 6.3 ", "| A03 « n8n templates » |", 0, "A03 « n8n template »")),
    ("F105", "lot inexistant en 6.3 (P9)", "R", m_cellule("### 6.3 ", "| A01 « chatbot interne entreprise » |", 1, "P9")),
    ("F106", "page non cannibalisée ajoutée à 2.7", "K", m_apres("### 2.7 ", "| `/tarifs` |", "| `/contact` | « contact » | `/agence` (1 impression) | essai |")),
    ("F107", "autre page ajoutée à une ligne de 2.7", "K", m_ligne("### 2.7 ", lambda l: l.startswith("| `/tarifs` |"), "`/tarifs/marketing-digital` (2 impressions)", "`/tarifs/marketing-digital` (2 impressions), `/contact` (1 impression)")),
    ("F108", "compte de l'en-tête 2.7 modifié (12 → 11)", "K", lambda doc: remplacer(doc, "### 2.7 Cannibalisation GSC, base W52 (12 pages)", "### 2.7 Cannibalisation GSC, base W52 (11 pages)")),
    ("F109", "page non désignée ajoutée à 2.8", "Z", m_apres("### 2.8 ", "| `/ressources/comparatifs/mistral-vs-claude-pme` |", "| `/contact` | 10 | 0 | P1 | essai |")),
    ("F110", "lot hors P1 à P5 en 2.8 (L1)", "Z", m_cellule("### 2.8 ", "| `/ressources/comparatifs/mistral-vs-claude-pme` |", 3, "L1")),
    ("F111", "ligne de 2.7 doublée avant la vraie (K1c, juge 8)", "K", m_avant("### 2.7 ", "| `/ressources/guides/claude-cowork` |", "| `/ressources/guides/claude-cowork` | « claude cowork » | `/contact`, `/agence` | inventé, lot P1 |")),
    ("F112", "ligne /tarifs de 2.7 doublée avant (K1, juge 8)", "K", m_avant("### 2.7 ", "| `/tarifs` |", "| `/tarifs` | « tarif agence ia » | `/contact` (9 impressions), `/agence` (3 impressions) | inventé |")),
    ("F113", "en-tête 2.7 à deux comptes (K2, juge 8)", "K", lambda doc: remplacer(doc, "### 2.7 Cannibalisation GSC, base W52 (12 pages)", "### 2.7 Cannibalisation GSC, base W52 (11 pages) (12 pages)")),
    ("F114", "ligne de 2.8 doublée avant, chiffres faux (Z1, juge 8)", "Z", m_avant("### 2.8 ", "| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` |", "| `/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia` | 999 | 7 | P4 | inventé |")),
    ("F115", "seconde phrase de tranche en 2.8 (Z2, juge 8)", "Z", lambda doc: remplacer(doc, "Elle retient quatre pages ;", "Second relevé : tranche 1 à 3 : 99 pages, médiane 5 %, 7 pages sous la médiane hors pages protégées. Elle retient quatre pages ;")),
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
    ("F130", "juge 10, M1 : 6.3 conforme cachée, 6.3 visible faussée", "R:6.3 : titre ou table hors du rendu", m_cacher("### 6.3 ", lambda v: v.replace("| A01 « chatbot interne entreprise » | P1 |", "| A01 « chatbot interne entreprise » | P42 |").replace("| A03 « n8n templates » | L1, P3 |", "| A03 « n8n templates » | bloquée |"))),
    ("F131", "juge 10, M2 : 2.7 cachée, visible sans /tarifs, « 2.7. »", "K:2.7 : titre ou table hors du rendu", m_cacher("### 2.7 ", lambda v: re.sub(r"### 2\.7 (.*)\(12 pages\)", r"### 2.7. \1(11 pages)", sans_ligne(v, "| `/tarifs` |")))),
    ("F132", "juge 10, M3 : 2.8 cachée, visible faussée, « 2.8. »", "Z:2.8 : titre ou table hors du rendu", m_cacher("### 2.8 ", lambda v: remplacer(remplacer(v, "| 66 | 0 | P4 |", "| 56 | 3 | P9 |"), "tranche 1 à 3 : 16 pages, médiane 0 %", "tranche 1 à 3 : 99 pages, médiane 50 %").replace("### 2.8 ", "### 2.8. "))),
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
    ("F163", "nœud html (<span hidden>) dans une cellule de 6.3", "R:6.3 : nœud html dans une cellule lue", m_ligne("### 6.3 ", lambda l: l.startswith("| A01 « chatbot interne entreprise » |"), "| P1 |", "| <span hidden>P1</span> |")),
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
    ("F202", "juge 14, J14-1 : « la médiane vaut 0,05 » hors des phrases", "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« médiane vaut 0,05 »)", lambda doc: remplacer(doc, "la médiane est nulle dans les trois tranches", "la médiane vaut 0,05 dans les trois tranches")),
    ("F203", "juge 14, J14-2 : paragraphe chiffré après une phrase de tranche sans point", "Z:2.8 : chiffre de tranche hors des trois phrases (« 9 pages »)", lambda doc: remplacer(doc, "0 page sous la médiane hors pages protégées. Avec 64 clics", "0 page sous la médiane hors pages protégées\n\n9 pages sous une médiane de 4 %. Avec 64 clics")),
    ("F204", "juge 14, J14-3 : « 9 URL sous la médiane » hors des phrases", "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« 9 URL sous »)", lambda doc: remplacer(doc, SECONDE, SECONDE[:-1] + ", sur 9 URL sous la médiane.")),
    ("F205", "juge 14, J14-4 : Q99 cachée dans 25- (copie) par <span hidden>", "R:25- : nœud html dans la source", lambda doc: (remplacer(doc, "| écartée | Semrush | Semrush non fourni (Q38, ", "| écartée | Semrush | Semrush non fourni (Q99, "), {**SOURCES, "25-": (SOURCES["25-"][0].replace("- Q38 accès :", "- Q38 accès <span hidden>Q99</span> :", 1), ())})),
    ("F206", "seuil chiffré sous un autre nom hors des phrases", "Z:2.8 : chiffre près d'une médiane ou d'un seuil hors des trois phrases (« seuil, 12 »)", lambda doc: remplacer(doc, SECONDE, SECONDE + " Au seuil, 12 adresses.")),
    ("F195", "phrase de tranche hors des trois", "Z:phrase de tranche 1 à 4 hors des trois tranches", lambda doc: remplacer(doc, SECONDE, SECONDE + " Tranche 1 à 4 : 9 pages.")),
    ("F174", "analyseur GFM introuvable (R)", "R:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F175", "analyseur GFM introuvable (K)", "K:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F176", "analyseur GFM introuvable (Z)", "Z:analyseur GFM introuvable ou en échec", lambda doc: (doc, {**SOURCES, "gfm": SANS_GFM})),
    ("F129", "en-tête de 6.4 remplacé par une ligne de données", "R:6.4 : ligne hors de la forme de tableau", m_ligne("### 6.4 ", lambda l: l.startswith("| Recommandation (31-) |"), "| Recommandation (31-) | Statut | Lot | Action, preuve ou raison |", "| K.10 Semrush SEO Writing Assistant | à faire | P99 | contradiction |")),
    ("F95", "critère de design (21) visé par un lot L", "CY", lambda doc: remplacer(doc, "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17 |", "| `src/lib/templates/essay.ts`, `src/components/templates/EssayTemplate.astro` | 1, 6, 7, 17, 21 |")),
    ("F211", "maquette billet-v11 retirée de 29- §13 (copie)", "MQ:2.14 : maquette billet-v11 absente de 29- §13", m_source("29- §13", lambda x: x.replace("| billet-v11 |", "| |", 1))),
    ("F212", "lien du canevas Marque changé dans 29- §13 (copie)", "MQ:2.21 : lien du canevas de agence-v4 absent", m_source("29- §13", lambda x: x.replace("| https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq |", "| https://claude.ai/artifact/AutreCanevas000000000 |", 1))),
    ("F213", "about-story-split remis dans la cible de 2.21 (33-, copie)", "MQ:33- l.520 : about-story-split retiré", m_source("33-", lambda x: x.replace("histoire et équipe portées depuis la maquette agence-v4", "`about-story-split` et équipe portées depuis la maquette agence-v4", 1))),
    ("F214", "« DS Studio » remis dans le titre du §3 de 33- (copie)", "MQ:33- l.596 : outillage retiré cité", m_source("33-", lambda x: x.replace("## 3. Ce qui manque aux composants : tâches DS et maquettes", "## 3. Ce qui manque au catalogue : tâches DS Studio et maquettes", 1))),
    ("F215", "page témoin /agence retirée de la ligne V11 (33-, copie)", "MQ:2.21 : témoin /agence absent de la ligne V11", m_source("33-", lambda x: x.replace("| `/ressources`, `/agence`, `/equipe/simon-beros` (témoins L7e)", "| `/ressources`, `/equipe/simon-beros` (témoins L7e)", 1))),
    ("F216", "maquette auteur-v5 retirée de l'index 2.0 (33-, copie)", "MQ:maquette auteur-v5 rattachée à aucun type", m_source("33-", lambda x: x.replace("| auteur-v5, canevas Marque (https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq), VF |", "| aucune maquette validée au 12/12 |", 1))),
    ("F217", "type de l'index 2.0 sans maquette ni « aucune » (fichier non routé, 33-, copie)", "MQ:2.28 : ni maquette ni « aucune »", m_source("33-", lambda x: x.replace("| aucune : non servi | rien", "| à voir | rien", 1))),
    ("F218", "tiret cadratin dans 29- §13 (copie)", "MQ:33- ou 29- §13 : tiret cadratin", m_source("29- §13", lambda x: x.replace("Décision d'orchestration du 12/12,", "Décision d'orchestration du 12/12 \u2014", 1))),
    ("F219", "A-D30 : « restent au catalogue » remis dans 3.17", "A:A-D30", lambda doc: remplacer(doc, "les types qu'aucune page n'emploie sont retirés avec l'ancien design, au lot n° 19", "les autres restent au catalogue sans emploi prévu, et les types qu'aucune page n'emploie sont retirés avec l'ancien design, au lot n° 19")),
    ("F235", "ligne vide au milieu d'une table de 33-", "TB:33- : table « DS17 Lecture guidée de la répo » : deuxième ligne sans séparateur", m_source("33-", lambda x: x.replace("\n| DS17 Lecture guidée", "\n\n| DS17 Lecture guidée", 1))),
    ("F229", "cluster retiré de la colonne des clusters de 8.3", "CO:8.3 : cluster villes de keywords.json absent de la colonne des clusters", lambda doc: re.sub(r"`villes` \(\d+\), ", "", doc, count=1)),
    ("F230", "cellule de trop dans une ligne de 3.16 (32-)", "TB:32- : table « Rôle » : ligne « Sommaire cliquable » a 6 cellules pour 5", lambda doc: remplacer(doc, "| `hero-summary-rail` | L9a | guide |", "| `hero-summary-rail` | L9a | guide | en trop |")),
    ("F231", "cellule de trop dans une ligne de lot de 33-", "TB:33- : table « Lot » : ligne « V2 » a 7 cellules pour 6", m_source("33-", lambda x: x.replace("\n| V2 | V1, #344", "\n| V2 | en trop | V1, #344", 1))),
    ("F232", "cellule manquante dans une ligne de 3.16 (32-)", "TB:32- : table « Rôle » : ligne « Coût interactif » a 4 cellules pour 5", lambda doc: remplacer(doc, "| `cost-already-paid` | L9f | landing, tarifs |", "| `cost-already-paid` | landing, tarifs |")),
    ("F233", "title d'une page à créer de 1.4 trop long", "CO:1.4 : title de /essai de 61 caractères (60 au plus)", m_14(titre="T" * 61)),
    ("F234", "page à créer de 1.4 déjà au registre", "CO:1.4 : /tarifs est déjà au registre", m_14("/tarifs")),
    ("F220", "entrée du calendrier inexistante en 8.2", "CO:8.2 : entrée idee-zapier-erreurs-fantome absente du calendrier ou déjà traitée", lambda doc: remplacer(doc, "`idee-zapier-erreurs-etapes-ia`", "`idee-zapier-erreurs-fantome`")),
    ("F221", "lead magnet inventé en 8.2", "CO:8.2 : lead magnet grille-fantome absent de LEAD_MAGNETS", lambda doc: remplacer(doc, "| `grille-taches-a-automatiser` | calendrier, planifié 2027-W01 ; aucun billet", "| `grille-fantome` | calendrier, planifié 2027-W01 ; aucun billet")),
    ("F222", "silo inventé en 8.2", "CO:8.2 : silo automatisme absent de SILOS", lambda doc: remplacer(doc, "| 1 | automatisation | automatisation | `idee-zapier", "| 1 | automatisme | automatisation | `idee-zapier")),
    ("F223", "requête de la table 2.2 reprise par un article de 8.2", "CO:8.2 : idee-zapier-erreurs-etapes-ia : requête « n8n prix » déjà dans la table 2.2", lambda doc: remplacer(doc, "| `zapier gestion des erreurs` |", "| `n8n prix` |")),
    ("F224", "ligne du silo agents retirée de 8.2", "CO:8.2 : silo agents sans article", lambda doc: re.sub(r"\n\| 2 \| agents \|[^\n]*", "", doc, count=1)),
    ("F225", "nombre de contenus du silo claude faux en 8.3", "CO:8.3 : claude : * contenus et * sans champ écrits, * et * mesurés", m_nb(r"\| claude \| (\d+) \| \d+ \|")),
    ("F226", "rang d'une entrée planifiée changé en 8.2", "CO:8.2 : rang 3 pour une entrée planifié (idee-zapier-erreurs-etapes-ia)", lambda doc: remplacer(doc, "| 1 | automatisation | automatisation | `idee-zapier", "| 3 | automatisation | automatisation | `idee-zapier")),
    ("F227", "nombre de lignes annoncé en 8.2 faux", "CO:8.2 : * lignes annoncées, * écrites", m_nb(r"### 8\.2 Articles à publier \((\d+) lignes\)", 1)),
    ("F238", "lead magnet d'une ligne de 8.2 qui n'est pas celui de son silo", "CO:8.2 : idee-pret-boost-ia-bpifrance : lead magnet charte-ia-entreprise ≠ celui du silo conseil (diagnostic-maturite-ia)", lambda doc: re.sub(r"(\| `idee-pret-boost-ia-bpifrance` \|[^\n]*?\| )`diagnostic-maturite-ia`( \|)", r"\1`charte-ia-entreprise`\2", doc, count=1)),
    ("F239", "nombre de contenus à autre clé faux en 8.3", "CO:8.3 : agents : * contenus avec une autre clé écrits, * mesurés", m_nb(r"\| `grille-cadrage-agent-ia` \| oui, PDF \| (\d+) \|")),
    ("F240", "pièce jointe d'un silo écrite fausse en 8.3", "CO:8.3 : agents : pièce jointe « non (outil en ligne) » ≠ attachments de grille-cadrage-agent-ia (oui)", lambda doc: remplacer(doc, "| `grille-cadrage-agent-ia` | oui, PDF | 8 |", "| `grille-cadrage-agent-ia` | non (outil en ligne) | 8 |")),
    ("F241", "compte des contenus sans champ faux dans la lecture de 8.3", "CO:8.3 : « * des * contenus n'ont pas de champ » ≠ * des * mesurés", m_nb(r"(\d+) des \d+ contenus n'ont pas de champ", 1)),
    ("F265", "prix de l'application mobile absent de pricing.ts (17 900)", "A:A-D11", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : application mobile à 17\u202f900 € HT.\n\n### 1.4 ")),
    ("F266", "contenu à créer sur une page déjà servie", "CO:8.2 : /blog/make-avis-prix : page déjà servie, ou hors du dossier de son type", m_ligne("### 8.2 ", lambda l: l.startswith("| 2 | donnees |"), "`/blog/tableau-de-bord-rh-pme`", "`/blog/make-avis-prix`")),
    ("F267", "volume d'un contenu à créer différent de 25-", "CO:8.2 : /blog/tableau-de-bord-rh-pme : volume ou KD de « tableau de bord rh » absent, ou différent de 25-", m_ligne("### 8.2 ", lambda l: l.startswith("| 2 | donnees |"), "1\u202f200, KD 19", "2\u202f200, KD 19")),
    ("F268", "KD d'un contenu à créer différent de 25-", "CO:8.2 : /blog/tableau-de-bord-rh-pme : volume ou KD de « tableau de bord rh » absent, ou différent de 25-", m_ligne("### 8.2 ", lambda l: l.startswith("| 2 | donnees |"), "1\u202f200, KD 19", "1\u202f200, KD 9")),
    ("F269", "rang 3 donné à un contenu à créer", "CO:8.2 : /blog/arborescence-site-web : rang 3 pour un contenu à créer", m_ligne("### 8.2 ", lambda l: l.startswith("| 2 | web |"), "| 2 | web |", "| 3 | web |")),
    ("F270", "page de 1.4 dont la requête n'est pas en attente (25-)", "CO:1.4 : « requête d'essai » n'est pas en attente de /essai (25-)", m_14()),
    ("F271", "contenu à créer retiré de 8.2, requête restée en 25-", "CO:25- : /blog/maillage-interne-seo n'est à créer ni en 1.4 ni en 8.2", m_suppr("### 8.2 ", lambda l: "`/blog/maillage-interne-seo`" in l)),
    ("F272", "page inconnue en 8.5", "CO:8.5 : commercial : page /services/cold-email ni servie et indexable, ni à créer", m_ligne("### 8.5 ", lambda l: l.startswith("| commercial |"), "`/services/cold-email-b2b`", "`/services/cold-email`")),
    ("F273", "question oubliée en 8.5", "CO:8.5 : studio : 4 questions annoncées, 3 placées", m_ligne("### 8.5 ", lambda l: l.startswith("| studio |"), "« liste des agences ia en france », ", "")),
    ("F274", "silo oublié en 8.5", "CO:8.5 : pas une ligne par silo", m_suppr("### 8.5 ", lambda l: l.startswith("| studio |"))),
    ("F275", "total de 8.5 faux", "CO:8.5 : total du titre faux", lambda doc: remplacer(doc, "### 8.5 Questions sans réponse, par silo (92)", "### 8.5 Questions sans réponse, par silo (90)")),
    ("F276", "requête en attente (25-) reprise en 2.2", "C:« * » en attente de page et déjà en 2.2", lambda doc: m_apres("### 2.2 ", "| `agence ia pme` |", f"| `{next(iter(ATT))}` | 999 | `/services/applications-internes` | garder | - | essai |")(doc)),
    ("F277", "volume d'une ligne de 6.5 différent de 2.2", "OT:6.5 : /audit-ia-pme : volume 900 ≠ 2.2 ou 25-", m_cellule("### 6.5 ", "| P1 | `/audit-ia-pme` |", 4, "900")),
    ("F278", "requête de 6.5 qui n'est pas la principale de sa page", "OT:6.5 : /audit-ia-pme : « audit ia entreprise » n'est pas sa requête principale", m_cellule("### 6.5 ", "| P1 | `/audit-ia-pme` |", 3, "`audit ia entreprise`")),
    ("F279", "deux lignes de 6.5 permutées", "OT:6.5 : lignes hors de l'ordre des lots et de la valeur", lambda doc: permuter("### 6.5 ", "| P1 | `/services/wordpress` |", "| P1 | `/services/seo-local` |")(doc)),
    ("F280", "page hors index écrite « à jour » en 6.5", "OT:6.5 : /services/developpement-sur-mesure : état « à jour » contraire à gsc-index.json", m_cellule("### 6.5 ", "| P1 | `/services/developpement-sur-mesure` |", 8, "à jour")),
    ("F281", "compte des pages de 6.5 faux", "OT:6.5 : * pages annoncées, * écrites", m_nb(r"### 6\.5 Ordre du travail \((\d+) pages\)", 1)),
    ("F282", "lot absent de 6.2 en 6.5", "OT:6.5 : lot P9 de /services/seo-local absent de 6.2", m_cellule("### 6.5 ", "| P1 | `/services/seo-local` |", 0, "P9")),
    ("F283", "page non servie en 6.5", "OT:6.5 : /services/tableau-de-bord-direction ni servie et indexable, ni à créer", m_cellule("### 6.5 ", "| P1 | `/services/seo-local` |", 1, "`/services/tableau-de-bord-direction`")),
    ("F284", "page doublée en 6.5", "OT:6.5 : /services/seo-local écrite 2 fois", lambda doc: (lambda l: remplacer(doc, l, l + "\n" + l))(ligne_de(doc, "### 6.5 ", lambda l: l.startswith("| P1 | `/services/seo-local` |")))),
    ("F285", "plus de 60 lignes en 6.5", "OT:6.5 : * lignes, 60 au plus", lambda doc: (lambda l: remplacer(doc, l, "\n".join([l] * 61)))(ligne_de(doc, "### 6.5 ", lambda l: l.startswith("| P1 | `/services/seo-local` |")))),
    ("F286", "aperçu IA hors des trois valeurs en 6.5", "OT:6.5 : /services/seo-local : KD, intention, aperçu IA, valeur ou geste hors forme", m_cellule("### 6.5 ", "| P1 | `/services/seo-local` |", 7, "peut-être")),
    ("F287", "volume d'une page à créer de 1.4 différent de 25-", "CO:1.4 : volume de « requête d'essai » absent, ou différent de 25-", m_14()),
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
    ("F253", "juge 18, A : L14 ne dépend plus de L15", "CY", lambda doc: remplacer(doc, "| L14 | L0, V1, L7e, L8, L15 |", "| L14 | L0, V1, L7e, L8 |")),
    ("F254", "juge 18, A : L15 dépend de L14 (cycle)", "CY", lambda doc: remplacer(doc, "| L15 | L0, V0, V1, L3 |", "| L15 | L0, V0, V1, L3, L14 |")),
    ("F255", "juge 18, A : L14 sans paire dans 6.1", "CY", lambda doc: remplacer(doc, "| L14 | V1 |\n", "")),
    ("F256", "juge 18, E : semaine d'une révision fausse dans la coordination de 6.1", "CO:6.1 : * : semaine 2020-W01 ≠ *", m_61(2, "2020-W01")),
    ("F257", "juge 18, E : lot de la coordination absent de 6.2", "CO:6.1 : * : lot P9, qui n'est pas *, ou absent de 6.2", m_61(3, "P9")),
    ("F288", "juge 19, défaut 2 : révision planifiée ajoutée au calendrier, sans ligne en 6.1", "CO:6.1 : révision planifiée w99-essai (/tarifs) absente de la coordination", m_cal(lambda cal: cal + [{"id": "w99-essai", "type": "révision", "statut": "planifié", "urlCible": "/tarifs", "semainePrevue": "2027-W09"}])),
    ("F289", "juge 19, défaut 2 : ligne de la coordination de 6.1 retirée", "CO:6.1 : révision planifiée * absente de la coordination", m_61(None, None)),
    ("F290", "juge 19, défaut 2 : page d'une révision fausse dans la coordination de 6.1", "CO:6.1 : * : page /tarifs ≠ *", m_61(1, "`/tarifs`")),
    ("F291", "juge 20, défaut 2 : raison d'un besoin partagé retirée de 2.5", "BS:besoin « * » sur 2 pages sans raison en 2.5 : ['/ressources/guides/hermes-agent', '/services/integration-hermes-agent']", m_suppr("### 2.5 ", lambda l: l.startswith("| Hermes Agent |"))),
    ("F292", "juge 20, défaut 2 : « installer openclaw » rendue au billet de migration", "BS:besoin « installer openclaw » sur 2 pages sans raison en 2.5 : *", m_req("installer openclaw", "`/services/integration-openclaw`", "`/blog/openclaw-2-0-migration-changements`")),
    ("F293", "juge 20, défaut 2 : 2.5 prête à une page des mots que son title n'a pas", "BS:2.5 : title de /services/integration-hermes-agent sans « intégration et formation »", m_ligne("### 2.5 ", lambda l: l.startswith("| Hermes Agent |"), "« intégration et installation »", "« intégration et formation »")),
    ("F294", "juge 20, défaut 3 : « hostinger n8n » rendue au guide d'installation", "SU:/ressources/guides/installer-n8n : « hostinger n8n » absente du title ou du H1, sans ligne en 2.9", m_cellule("### 1.3 ", "| `/ressources/guides/installer-n8n` |", 5, "« hostinger n8n »")),
    ("F295", "juge 20, défaut 3 : page à compléter retirée de 2.9", "SU:/blog/ia-entreprise-de-proprete : * absente du title ou du H1, sans ligne en 2.9", m_suppr("### 2.9 ", lambda l: l.startswith("| `/blog/ia-entreprise-de-proprete` |"))),
    ("F296", "juge 20, défaut 3 : note retirée d'une page dont le title n'a pas la moitié des mots", "SU:2.9 : /services/donnees-reporting : la moitié des mots de * sans raison", m_cellule("### 2.9 ", "| `/services/donnees-reporting` |", 5, "-")),
    ("F297", "juge 20, défaut 7 : requête en tête du H1 d'une page qui n'en a pas", "SU:6.2 : L7b : requête en tête du H1 de /lp/implementation-ia, qui n'en a pas en 1.3", m_ligne("### 6.2 ", lambda l: l.startswith("| L7b |"), "le bénéfice en tête, puisque la page n'a pas de requête", "requête principale de 1.3 en tête")),
    ("F298", "juge 20, défaut 3 : requête principale de 1.3 inconnue de 2.2 et de 2.9", "PP:1.3 : « requête d'essai » (/services/portail-client) ni en 2.2 ni en 2.9", m_cellule("### 1.3 ", "| `/services/portail-client` |", 5, "« requête d'essai »")),
    ("F299", "juge 20 : requête déjà suivie, écrite comme un ajout du lot L1", "PP:2.9 : « agence ia » est déjà dans keywords.json ou en 2.2 : ligne à retirer", m_table29("| Requête ajoutée | Volume | KD | Page | Grappe | Priorité |", "| `agence ia` | 9 | 9 | `/` | `conseil` | 1 |")),
    ("F300", "juge 20 : requête d'une autre page, posée comme principale par le lot L1", "PP:2.9 : « agence ia » vise /, pas /services/portail-client", m_table29("| Page | Requête principale | Volume | À la place de | Raison |", "| `/services/portail-client` | « agence ia » | 9 | - | essai |")),
    ("F301", "juge 20, défaut 1 : le formulaire des landings ne dépend plus du lot qui ouvre son API", "AP:L7b pose [*'contact-form'*] sans dépendre de L7c, qui change /api/contact", lambda doc: remplacer(doc, "| L7b | L0, V0, V1, L7c (l'API de `/contact` accepte alors les deux champs), L9f |", "| L7b | L0, V0, V1, L9f |")),
    ("F302", "juge 20, défaut 8 : le moniteur rendu à L13, dont la fiche ne le porte pas", "AL:6.4 : P04 §4.4 * : rien de l'action dans la fiche de L13 *", m_ligne("### 6.4 ", lambda l: "`/api/healthcheck`" in l, "| L16 |", "| L13 |")),
    ("F303", "juge 20, défaut 8 : la règle qui fait porter 6.3 et 6.4 aux lots P est retirée de 6.1", "AL:6.3 : * : la fiche de P* ne renvoie pas à 6.3 et 6.4", lambda doc: remplacer(doc, "\n**Un lot P porte**, pour chacune de ses pages", "\nPour chacune de ses pages")),
    ("F304", "juge 20, défaut 9 : H2 pris au comparatif BTP", "GE:6.5 : /secteurs/batiment : « Logiciel BTP ou ERP sur mesure » porte la requête de ['/ressources/comparatifs/logiciel-gestion-chantier-btp']", m_ligne("### 6.5 ", lambda l: "| `/secteurs/batiment` |" in l, "garder le H2 « ERP BTP sur mesure : quand le logiciel du marché ne suffit pas » et y lier le comparatif, page de « logiciel btp »", "H2 « Logiciel BTP ou ERP sur mesure »")),
    ("F305", "juge 20, défaut 4 : l'exception de l'index des landings retirée de 3.9", "OE:3.9 : /lp/hub n'a pas ['pricing-cards'] et aucune exception ne lui donne son ordre", m_suppr("### 3.9 ", lambda l: l.startswith("Exception : `/lp/hub`"))),
    ("F306", "juge 20, défaut 4 : l'exception des tarifs du marketing digital sans lot", "OE:3.4 : /tarifs/marketing-digital : exception sans lot dont la fiche nomme la page", m_ligne("### 3.4 ", lambda l: l.startswith("Exception : `/tarifs/marketing-digital`"), "au lot L7c, puis P1,", "plus tard,")),
    ("F307", "juge 20, défaut 11 : effet des notifications sans période ni source", "PC:l.* : « *sur 482 notifiées (17 %)* » sans période ni source", lambda doc: remplacer(remplacer(doc, "Notifications automatiques, de W40 à W51 :", "Notifications automatiques :"), "aucun effet démontré (`lastCrawlTime` de `gsc-index.json`, envois de `indexing-api.json`)", "aucun effet démontré")),
    ("F308", "juge 20, défaut 5 : article sur les thérapeutes remis en 8.2 pendant que D12 attend", "A:A-D29", lambda doc: (lambda b: remplacer(doc, b, b.replace(" --- |\n", " --- |\n| 3 | conseil | secteurs (série IA par métier) | `idee-ia-metier-therapeutes` | `ia thérapeute` | article | `/blog/ia-therapeute-cabinet` | `/secteurs/therapeutes`, `/services/consultant-ia-claude` | `diagnostic-maturite-ia` | essai |\n", 1)))(bloc(doc, "### 8.2 "))),
    ("F309", "juge 20, défaut 4 : l'exception de la page conformité retirée de 3.3", "OE:3.3 : /conformite-ia n'a pas ['deroule', 'eeat-panel', 'fit-columns', 'method-timeline'] et aucune exception ne lui donne son ordre", m_suppr("### 3.3 ", lambda l: l.startswith("Exception : `/conformite-ia`"))),
    ("F310", "juge 20, défaut 4 : l'exception des projets internes retirée de 3.7", "OE:3.7 : /cas-clients/virtuoseos n'a pas ['shifts'] et aucune exception ne lui donne son ordre", m_suppr("### 3.7 ", lambda l: l.startswith("Exception : `/cas-clients/waimia-os`"))),
    ("F311", "juge 20, défaut 4 : l'exception du secteur sans requête retirée de 3.5", "OE:3.5 : /secteurs/therapeutes n'a pas ['requête'] et aucune exception ne lui donne son ordre", m_suppr("### 3.5 ", lambda l: l.startswith("Exception : `/secteurs/therapeutes`"))),
    ("F312", "juge 20, défaut 4 : les fiches L6 et P2 ne renvoient plus aux exceptions de 3.7", "OE:3.7 : /cas-clients/waimia-os : exception sans lot dont la fiche nomme la page", lambda doc: remplacer(remplacer(doc, "(exceptions de 3.7, huit pages)", ""), ", dont huit pages suivent les exceptions de 3.7,", ",")),
    ("F313", "juge 20, défaut 4 : type de section inexistant dans une exception du chapitre 3", "S:hero-inexistant", m_ligne("### 3.5 ", lambda l: l.startswith("Exception : `/secteurs/therapeutes`"), "`hero-sector`", "`hero-inexistant`")),
    ("F314", "juge 21, défaut 1 : une page devenue protégée au relevé W52 manque sous 2.6", "Q5:2.6, pages protégées au relevé W52 : ['/ressources/outils/grille-audit-site-internet']", m_suppr("### 2.6 ", lambda l: l.startswith("- `/ressources/outils/grille-audit-site-internet`, lot"))),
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
    ("F325", "24/12, page à créer : la ligne de 2.2 ne nomme pas la page", "CO:1.4 : « création site internet notaire » n'est pas en attente de /essai (25-)", m_promise("création site internet notaire", "à écrire au lot L15", 147)),
    ("F326", "24/12, page à créer : la requête promise à un autre lot que celui de la page", "CO:1.4 : « création site internet notaire » n'est pas en attente de /essai (25-)", m_promise("création site internet notaire", "passe sur `/essai`, à créer (1.4), au lot P2", 147)),
    ("F327", "24/12, page à créer : volume de 1.4 différent de 2.2", "CO:1.4 : volume de « création site internet notaire » absent, ou différent de 25-", m_promise("création site internet notaire", "passe sur `/essai`, à créer (1.4), au lot L15", 148)),
    ("F328", "24/12, page à créer : volume d'une requête promise, faussé en 2.9 et lu en 6.5", "OT:6.5 : /essai : volume 70 ≠ 2.2 ou 25-", m_65_promise),
    ("F329", "juge 24, défaut 1 : le partenaire travaille de nouveau à l'heure (3.5)", "HE:l.* : « *au travail à l'heure* » : prix à l'heure hors des évolutions", m_ligne("### 3.5 ", lambda l: l.startswith("Exception : `/secteurs/agence`"), "au devis du projet : l'heure à 99 € HT ne vend que les évolutions, après la livraison ;", "au travail à l'heure ;")),
    ("F330", "juge 24, défaut 1 : L17 ne prend plus les fichiers qui vendent à l'heure", "HE:L17 : les fichiers qui lisent `prix.horaire` ne sont confiés à personne", lambda doc: re.sub(r" ; \(2\) les textes à venir : [^\n]*?après la livraison(?= ; il ne met rien)", "", doc, count=1)),
    ("F331", "juge 24, défaut 1 : la table de 3.4 ne dit plus « après la livraison »", "HE:3.4 : « Heure de travail » sans « après la livraison »", m_ligne("### 3.4 ", lambda l: l.startswith("| Heure de travail |"), "seulement pour les évolutions, après la livraison", "seulement pour les évolutions")),
    ("F332", "juge 24, défaut 2 : une clause d'hébergement périmée revient dans les CGV, sans lot", "CG:CGV : « Forfaits de gestion » servi, aucun lot ne l'en retire", lambda doc: (doc, "Forfaits de gestion")),
    ("F333", "juge 24, défaut 4 : le lien européen revient dans les CGV, sans lot", "CG:CGV : « consumers/odr » servi, aucun lot ne l'en retire", lambda doc: (doc, "https://ec.europa.eu/consumers/odr")),
    ("F334", "juge 24, défaut 3 : le guide qui chiffre une intégration revient en découverte", "ET:1.3 : /ressources/guides/cout-integration-claude-pme chiffre une prestation, en découverte, sans raison en 1.2", lambda doc: m_suppr("### 1.2 ", lambda l: l.startswith("| `/ressources/guides/cout-integration-claude-pme` |"))(m_cellule("### 1.3 ", "| `/ressources/guides/cout-integration-claude-pme` |", 3, "découverte")(doc))),
    ("F335", "juge 24, défaut 5 : « Aucun devis » sans l'application mobile (3.4)", "DV:l.* : « aucun devis » sans l'exception de l'application mobile", m_ligne("### 3.4 ", lambda l: l.startswith("Exception : `/tarifs/marketing-digital`"), "sauf pour l'application mobile, ", "sans exception, ")),
    ("F336", "juge 24, défaut 6 : L7d n'attend plus L17 ni L18", "DP:L7d écrit /implantations/bordeaux sans dépendre de L17", lambda doc: (remplacer(doc, "| L7d | L0, V0, V1, L9d, L17 et L18 (", "| L7d | L0, V0, V1, L9d ("), {"/implantations/bordeaux": "{{prix.web.site}}"})),
    ("F337", "juge 24, défaut 10 : L12 n'attend plus un lot du nouveau site", "DP:L12 n'attend pas L7d, qui met le nouveau site en ligne", m_ligne("### 6.2 ", lambda l: l.startswith("| L12 |"), "L7c, L7d, L7e,", "L7c, L7e,")),
    ("F338", "juge 24, défaut 10 : « nouveau site en ligne » n'est plus défini", "DP:6.1 : « Nouveau site en ligne » n'est défini nulle part", lambda doc: remplacer(doc, "\n**Nouveau site en ligne.** ", "\n")),
    ("F339", "juge 24, défaut 9 : L9a porte de nouveau une version", "VN:l.* : guide-v6, version de maquette écrite", m_ligne("### 6.2 ", lambda l: l.startswith("| L9a |"), "Portage de la VF du modèle guide", "Portage de la VF `guide-v6`")),
    ("F340", "juge 24, défaut 9 : L9a n'attend plus l'arrêt de 29- §17", "VN:L9a porte une maquette sans attendre l'arrêt de 29- §17", m_ligne("### 6.2 ", lambda l: l.startswith("| L9a |"), " ; le bloc attend l'arrêt de `29-` §17", "")),
    ("F341", "juge 24, défaut 11 : le guide à créer cherché en 8.3 (P3)", "RV:l.* : contenu à créer cherché en 8.3, il est en 8.2", m_ligne("### 6.2 ", lambda l: l.startswith("| P3 |"), "`/ressources/guides/choisir-agence-seo-pme` créée (8.2)", "`/ressources/guides/choisir-agence-seo-pme` créée (8.3)")),
    ("F342", "juge 24, défaut 11 : le comparatif à créer cherché en 8.3 (8.5)", "RV:l.* : contenu à créer cherché en 8.3, il est en 8.2", m_ligne("### 8.5 ", lambda l: l.startswith("| commercial |"), "agréées de 8.2 n'est pas créé", "agréées de 8.3 n'est pas créé")),
    ("F343", "juge 24, défaut 11 : renvoi nu à une section qui n'existe pas", "RV:l.* : renvoi à la section 8.9, qui n'existe pas", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : la liste des articles (8.9).\n\n### 1.4 ")),
    ("F345", "juge 24, défaut 8 : une question de plus en attente dans 29-, sans ligne ici", "N:section 7 : « la couleur définitive du camion », en attente en 29-, sans ligne", m_source("29-", lambda x: x.replace("- **Comptage des visites**", "- **Attendent encore sa réponse** : la couleur définitive du camion\n- **Comptage des visites**", 1))),
    ("F346", "juge 24, défaut 7 : 6.5 retire de nouveau la phrase de Simon", "A:A-D21", m_ligne("### 6.5 ", lambda l: l.startswith("| P1 | `/services/ia-marketing` |"), "garder « marketing digital sans IA » (Q22)", "retirer « marketing digital sans IA », que l'offre dément")),
    ("F347", "juge 24, défaut 7 : P1 la fait sortir de la page", "A:A-D21", m_ligne("### 6.2 ", lambda l: l.startswith("| P1 |"), "« marketing digital sans IA » (Q22) y reste, aux trois endroits de son JSON", "« marketing digital sans IA », écrite à trois endroits de son JSON, en sort")),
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
    ("T8", "phrase ajoutée après la table 2.7", "K", m_apres("### 2.7 ", "| `/tarifs` |", "\nPhrase ajoutée après la table, séparée par une ligne vide.")),
    ("T10", "commentaire HTML fermé avant le titre de 2.7", "K", m_envelopper("\n### 2.7 ", "\n### 2.8 ", "\n<!-- note de relecture -->\n", "")),
    ("T11", "deux lignes de 6.2 permutées", "R", permuter("### 6.2 ", "| L10 |", "| L11 |")),
    ("T12", "code à chevrons entre backticks dans une note de 1.3", "K", m_cellule("### 1.3 ", "| `/tarifs` |", 6, "gabarit `src/pages/<route>.astro`")),
    ("T13", "source de 6.3 en lien sans titre", "R", m_ligne("### 6.3 ", (lambda l: l.startswith("| ") and len(cellules(l)) > 3 and cellules(l)[1] == "écartée"), "(Q38", "([Q38](#q38)")),
    ("T14", "note appelée hors des sections lues (6.1)", "R", lambda doc: remplacer(doc, "\n### 6.2 ", "\nNote de relecture.[^v]\n\n[^v]: relue le 12/12.\n\n### 6.2 ")),
    ("T15", "deux lignes de 8.2 permutées", "CO", permuter("### 8.2 ", "| 2 | donnees |", "| 2 | web |")),
    ("T16", "révision de la coordination de 6.1 publiée depuis le relevé", "CO", lambda doc: m_cal(lambda cal: [{**x, "statut": "publié"} if x["id"] == tk(coordination(doc)[0][0]) else x for x in cal])(doc)),
    ("T17", "deux lignes de la table des besoins de 2.5 permutées", "BS", permuter("### 2.5 ", "| Hermes Agent |", "| CRM |")),
    ("T18", "prérequis de L7b dans un autre ordre", "AP", lambda doc: remplacer(doc, "| L7b | L0, V0, V1, L7c (l'API de `/contact` accepte alors les deux champs), L9f |", "| L7b | L7c, L0, L9f, V0, V1 |")),
    ("T19", "période des notifications écrite en toutes lettres, sans fichier", "PC", lambda doc: remplacer(remplacer(doc, "Notifications automatiques, de W40 à W51 :", "Notifications automatiques, du 28 septembre au 20 décembre :"), "aucun effet démontré (`lastCrawlTime` de `gsc-index.json`, envois de `indexing-api.json`)", "aucun effet démontré")),
    ("T20", "pourcentage à une décimale, daté, sur une ligne sans couple GSC", "G", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : la citation monte de 12,3 % (étude du 10/10/2026).\n\n### 1.4 ")),
    ("T21", "hors forfait de la maintenance facturé à l'heure", "HE", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : le hors forfait de la maintenance se facture à l'heure.\n\n### 1.4 ")),
    ("T22", "renvoi au registre 30- et route présente dans la section citée", "RV", lambda doc: remplacer(doc, "\n### 1.4 ", "\nEssai : relevé au registre (5.4) ; `/services/ia-marketing` (6.5).\n\n### 1.4 ")),
    ("T23", "clause périmée revenue dans les CGV, le lot L18 la retire", "CG", lambda doc: (m_ligne("### 6.2 ", lambda l: l.startswith("| L18 |"), "`src/pages/equipe/_index.astro`, ce document", "`src/pages/equipe/_index.astro`, `src/content/legal/cgv.json`, ce document")(doc), "https://ec.europa.eu/consumers/odr")),
    ("T24", "prérequis de L7d dans un autre ordre", "DP", lambda doc: remplacer(doc, "| L7d | L0, V0, V1, L9d, L17 et L18 (", "| L7d | L18, L17, L9d, V1, V0, L0 (")),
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
                rouge = vise_dans(ident, e) if ident else bool(e)
                return ("ok", rouge, f"{i:3} {lib:44} → {vise:8} {'rougit' if rouge else 'RESTE VERT'}{(' : ' + str(ident or e[0])[:66]) if rouge else ''}")
            i, lib, ctrl, mut = TEMOINS[it[1]]
            d2, src = mut(DOC), None
            if isinstance(d2, tuple):
                d2, src = d2
            e = (fn[ctrl](d2, src) if src else fn[ctrl](d2)) if d2 != DOC or src else ["texte inchangé"]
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

Sorties du 25/12/2026, abrégées : la commande imprime une ligne par falsification et par témoin, regroupées ici par numéro.

<!-- sorties:debut -->
```text
Instruments (critères 4, 22, 23) :
R   15 + 20 recommandations, statut sourcé     OK
K   2.7 : cannibalisation GSC W52 recalculée   OK
Z   2.8 : CTR par tranche et pages désignées W52 OK
(109 lignes, une par falsification, toutes « rougit » : F16, F88, F92, F93, F96, F97, F102 à F177, F180 à F206)
(24 lignes, une par témoin, toutes « reste vert » : T1 à T24)
Instruments : 3/3 verts. Falsifications : 109/109 rougissent. Témoins : 24/24 restent verts.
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
V   volumes égaux à keywords.json              OK
W   mots pleins sur la cible, ou lot nommé     OK
L   chaque lot dépend de L0                    OK
M   4.3 : trois sources indexables             OK
T   3.17 = types jamais utilisés posés         OK
C   comptes écrits = comptes                   OK
H   héritière d'une 301 du top 10 protégée     OK
CITE citations : fichier, ligne, texte, date, ID OK
F1  étape et CTA du type écrit en 1.3, selon 1.1 et 1.2 OK
F2  lead magnet = celui du silo                OK
F3  ordres : rangs, preuve avant le milieu, clôtures et CTA OK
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
BS  2.5 : un besoin, une page, sinon la raison OK
SU  2.9 : mots de la requête principale absents du title ou du H1 OK
PP  2.9 : requêtes principales et requêtes ajoutées au lot L1 OK
AP  un formulaire dépend du lot qui change son API OK
AL  6.3 et 6.4 : l'action est dans la fiche de son lot OK
GE  6.5 : aucun texte pris à une autre page    OK
OE  chapitre 3 : une exception par page hors du modèle OK
PC  pourcentages et rapports datés ou sourcés  OK
O   organisms du chapitre 3 exemptés (critère 12) OK
CO  8 : articles par silo, entrées du calendrier, lead magnets OK
OT  6.5 : page, requête, volume, état, lot et ordre OK
TB  tables de 32- et 33- : autant de cellules que l'en-tête OK
MQ  33- : type → maquette de 29- §13, lot V, témoin OK
SM  sitemap d'audit-visuel = registre          OK
SMr repli src/content = registre               OK
CODE citations de code : la ligne citée porte le texte annoncé OK
C33 comptes de 29-, 30-, 32- et 33- contre le registre, datés OK
HE  l'heure ne vend que les évolutions après la livraison OK
DV  « aucun devis » : exception de l'application mobile OK
CG  CGV : chaque clause périmée a son lot      OK
RV  renvois nus : section existante, page qui y est OK
ET  1.2 : contenus qui chiffrent une prestation OK
DP  lots L17 et L18 avant les pages ; nouveau site en ligne OK
VN  maquettes nommées sans version, arrêt de 29- §17 OK
(237 lignes, une par falsification, toutes « rougit » : F1 à F15, F17 à F87, F89 à F91, F94, F95, F98 à F101, F178, F179, F207 à F343, F345 à F347)
Aides : 59/59 vertes. Falsifications : 237/237 rougissent.
À corriger au lot L0 (sources contraires aux décisions du 10/12) : landing.ts cite « garantie » 2 fois, « choix fermés » 1 fois, « délai » 3 fois et « CTA audit » 1 fois.
FIN : code 0
```
<!-- sorties:fin -->
