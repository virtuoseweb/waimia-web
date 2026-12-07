# G2 · Textes des fiches annuaires

Brouillons pour Simon. Rien n'est publié : création des comptes, validations par e-mail et envoi des formulaires restent à Simon.

Tâche : G2 du lot G (rapport du pack, chap. 10, actions G2 et G3). Le registre nomme `docs/seo/outreach/fiches.md` ; ce livrable est écrit à `docs/seo/netlinking/g2-fiches-annuaires.md` comme demandé par le brief du lot. À aligner dans le registre.

## Règles appliquées à tous les textes

- Un seul énoncé d'entité, repris du rapport (RC:884), avec une correction : « formations certifiées Qualiopi » est remplacé par la formule de la règle de fond, « Formations dispensées via Akigora, organisme certifié Qualiopi » (`docs/seo/ROUTINE.md:305`).
- Mentions autorisées : « Activateur France Num ». Interdites : « partenaire Anthropic », « Claude certified », « certifié » (hors formule Qualiopi), « n°1 », « leader », tout chiffre de résultat, tout client ou avis sans accord écrit (`backlinks-annuaires.md:62` à `:66`). Aucune de ces mentions ne figure ci-dessous.
- Aucune certification Claude : elle n'est pas obtenue (RC:7226).
- Meta Business Partner et Google Partner sont « confirmés réels » par le rapport (RC:1738), mais ce sont des mentions de publicité et de web, que la décision D1 déplace vers VirtuoseWeb (RC:303). Elles sont absentes des fiches Waimia. Question 2 ci-dessous.
- Prix : uniquement ceux de `src/data/pricing.ts`.
- Le mot « Virtuoseweb » ne doit plus apparaître dans le texte des fiches (la fiche France Num le cite encore, RC:3021). L'adresse e-mail `contact@virtuoseweb.fr` reste le contact public tant qu'aucune boîte `@waimia.com` n'existe.
- Limites de caractères des plateformes : non vérifiées. Chaque fiche a donc une version courte et une version longue ; couper selon le champ du formulaire.

## Champs communs (à copier à l'identique, nom, adresse, téléphone)

| Champ | Valeur | Source |
| --- | --- | --- |
| Nom commercial | Waimia | `src/site.config.ts:19` |
| Dénomination | Simon Beros, entrepreneur individuel, marque Waimia | `site.config.ts:21`, `backlinks-annuaires.md:40` |
| Fondateur | Simon Beros | RC:884 |
| Adresse | 221 avenue de la République, 33200 Bordeaux | `site.config.ts:40` à `:42` |
| Téléphone | +33 6 20 61 56 93 | `site.config.ts:27` |
| E-mail | contact@virtuoseweb.fr | `site.config.ts:23` |
| Site | https://waimia.com | `site.config.ts:17` |
| LinkedIn | https://www.linkedin.com/company/waimia | `site.config.ts:53` |
| SIRET | 89042630700058 | `site.config.ts:35` |
| Création | 15/10/2020 | `site.config.ts:33` |
| Taux horaire | 99 € HT | `pricing.ts:109` |
| Projet à partir de | 2 000 € HT (pilote) | `pricing.ts:28`, `:292` |
| Sprint de cadrage | 999 € HT, 10 heures | `pricing.ts:288`, `:289` |
| Audit | gratuit, 45 minutes en visio | `pricing.ts:31`, `tarifs.json:29` |
| Maintenance | dès 99 € HT par mois | `pricing.ts:112` |
| Formations | 10 h à 2 000 € HT, 20 h à 4 000 € HT, par session | `pricing.ts:217` à `:220` |
| Taille de l'équipe | à confirmer par Simon | aucune source |

Texte de base, utilisé par les fiches ci-dessous.

**Courte (moins de 160 caractères)**

> Studio IA basé à Bordeaux : agents IA, automatisations n8n et logiciels sur mesure pour PME et ETI. Spécialiste de l'écosystème Claude. Audit gratuit.

**Longue**

> Waimia est un studio IA français qui conçoit, intègre et fait tourner des agents IA, des automatisations et des logiciels sur mesure pour les PME et ETI. Il est spécialisé dans l'écosystème Claude (Anthropic) et dans n8n. Fondé par Simon Beros, basé à Bordeaux, il intervient dans toute la France. Chaque projet commence par un audit gratuit de 45 minutes, suivi d'un sprint de cadrage à prix fixe (999 € HT, 10 heures), puis d'un pilote à partir de 2 000 € HT. Le client garde son code et ses clés. Formations dispensées via Akigora, organisme certifié Qualiopi : 2 000 € HT la session de 10 heures, 4 000 € HT la session de 20 heures, prix par session et non par participant.

## Réalisations : bloc conditionnel

Aucun client n'est nommé dans les textes ci-dessous. Si Simon obtient l'accord écrit d'un client, une ligne par cas peut être ajoutée dans le champ « réalisations » de la fiche, sans chiffre autre que ceux publiés sur la page du cas :

- Inbound Value : serveur MCP qui génère des sites « hub de preuve sociale », réalisé pour cette agence partenaire (`inbound-value.json:34`). `[accord à obtenir]`
- Les Carnets de Montpellier : agent IA sur Notion, base de connaissance sur Drive, création de contenu automatisée (`les-carnets-de-montpellier.json:25`). `[accord à obtenir]`
- Amploi : site Astro livré en 6 semaines, demandes routées dans HubSpot, skills Claude, PageSpeed 100/100 mesuré le 5 octobre 2026 (`amploi.json:26`). `[accord à obtenir]`
- Brow.X Professionnel : agent IA de service après-vente en cours, validation humaine avant envoi (`brow-x-professionnel.json:30`). Mission en cours : à n'ajouter qu'en le disant. `[accord à obtenir]`

## 1. France Num (fiche Activateur)

Fiche existante, lien déjà vers `https://waimia.com` (RC:3021). Seul le texte change. Le texte actuel cite encore « Waimia et Virtuoseweb » (RC:3021). Procédure de modification non lue (`backlinks-annuaires.md:112`) : à vérifier dans le compte Activateur.

**Titre** (modèle de la fiche TeamIA, classée n° 7 sur « agence ia », RC:308)

> Waimia, agence IA et automatisation pour PME

**Description courte**

> Waimia conçoit et fait tourner vos agents IA, automatisations n8n et outils sur mesure. Spécialiste de Claude. Basé à Bordeaux, partout en France. Audit gratuit de 45 minutes.

**Description riche**

> Waimia est un studio IA français qui conçoit, intègre et fait tourner des agents IA, des automatisations et des logiciels sur mesure pour les PME et ETI. Il est spécialisé dans l'écosystème Claude (Anthropic) et dans n8n. Fondé par Simon Beros, basé à Bordeaux, il intervient dans toute la France.
>
> Un projet commence par un audit gratuit de 45 minutes en visio avec Simon, qui conçoit et déploie lui-même les systèmes. Vient ensuite un sprint de cadrage à prix fixe (999 € HT, 10 heures), puis un pilote : un premier système en production, à partir de 2 000 € HT. La maintenance démarre à 99 € HT par mois. Le client garde son code et ses clés.
>
> Waimia forme aussi les équipes à Claude et à l'automatisation. Formations dispensées via Akigora, organisme certifié Qualiopi.

**Domaines d'intervention** (liste à reprendre si la fiche en propose) : agents IA ; automatisation des processus (n8n, Make) ; intégration de Claude en entreprise ; développement sur mesure et applications internes ; formation IA des équipes ; visibilité dans les moteurs de réponse IA (GEO).

**Lien** : `https://waimia.com` (à vérifier après modification).

## 2. Sortlist

Création sur `sortlist.fr/claim/agency` (`backlinks-annuaires.md:116`). Profil gratuit : pas de lien déclaré ; le lien est réservé à Sortlist+ (page .com). La catégorie « Intelligence artificielle » est listée et les indépendants sont acceptés si indiqué (`backlinks-annuaires.md:116`).

**Accroche**

> Studio IA indépendant à Bordeaux : agents IA, automatisations et logiciels sur mesure pour PME et ETI.

**Description**

> Waimia est un studio IA français basé à Bordeaux. Simon Beros, son fondateur, audite vos processus, puis conçoit et déploie lui-même les automatisations (n8n, Make), les agents IA et les intégrations de Claude qui relient vos outils : CRM, facturation, documents. Chaque projet démarre par un audit gratuit de 45 minutes, puis un sprint de cadrage à prix fixe de 999 € HT. Les prix sont publics sur waimia.com/tarifs. Le client garde son code et ses clés.

**Services à cocher** : Intelligence artificielle ; automatisation ; développement logiciel sur mesure ; formation.

**Budget minimum** : 2 000 € HT (pilote). **Tarif horaire** : 99 € HT.

**Zone** : toute la France, siège à Bordeaux.

**Avis** : Sortlist en demande pour classer les fiches (`backlinks-annuaires.md:116`). Ne pas en inventer ; demander aux clients qui acceptent.

## 3. La Fabrique du Net

Création via `lafabriquedunet.fr/agences/tarifs` (URL de création non lue, accès direct 403, `backlinks-annuaires.md:115`). Présence gratuite sans lien déclaré ; Partenaire Premium 139 € HT par mois avec lien. Le rapport ne recommande le Premium que si les demandes suivent (RC:3023). Validation avec refus possible.

**Accroche**

> Agence IA à Bordeaux : agents IA, automatisation n8n, intégration de Claude, logiciels sur mesure.

**Description courte**

> Studio IA bordelais pour PME et ETI : agents IA, automatisations n8n et Make, intégration de Claude, applications internes. Audit gratuit de 45 minutes, prix publics.

**Description longue**

> Waimia est un studio IA français qui conçoit, intègre et fait tourner des agents IA, des automatisations et des logiciels sur mesure pour les PME et ETI. Spécialisé dans l'écosystème Claude (Anthropic) et dans n8n. Fondé par Simon Beros, basé à Bordeaux, il intervient dans toute la France.
>
> Audit gratuit de 45 minutes, sprint de cadrage à 999 € HT, pilote dès 2 000 € HT, maintenance dès 99 € HT par mois : les prix sont publiés sur waimia.com/tarifs. Le client garde son code. Formations dispensées via Akigora, organisme certifié Qualiopi.

**Catégories à viser** : intelligence artificielle ; automatisation IA ; développement logiciel. Le rapport relève des pages La Fabrique du Net sur l'IA en Nouvelle-Aquitaine et en Occitanie (RC:3804) : choisir la région Nouvelle-Aquitaine.

## 4. Clutch

Création sur `clutch.co/get-listed` (`backlinks-annuaires.md:118`). Profil Basic gratuit ; Verified 42 $ par mois facturé à l'année (499 $ par an). Nofollow sur tous les profils : l'intérêt est la citation et la crédibilité, pas le lien. Plateforme anglophone : textes en anglais, traduits des textes français ci-dessus sans ajout de fait. À relire par Simon.

**Tagline**

> French AI studio in Bordeaux: AI agents, n8n automation and custom software for small and mid-sized companies.

**Summary**

> Waimia is a French AI studio that designs, integrates and runs AI agents, automations and custom software for small and mid-sized companies. It specialises in the Claude (Anthropic) ecosystem and in n8n. Founded by Simon Beros and based in Bordeaux, it works across France. Every project starts with a free 45-minute audit, followed by a fixed-price scoping sprint (999 euros excl. VAT, 10 hours) and a pilot from 2,000 euros excl. VAT. The client keeps the code and the keys.

**Champs typiques** : taux horaire 99 euros HT ; projet minimum 2 000 euros HT ; taille de l'équipe `[à confirmer]`. Les avis clients font le classement : n'en solliciter qu'auprès de clients ayant accepté.

## 5. Malt

Profil de freelance : la fiche porte le nom de Simon Beros, statut d'entrepreneur individuel, marque Waimia. Inscription gratuite, commission de 5 % HT (10 % HT puis 5 % après 6 mois sur certains projets), charte à signer (`backlinks-annuaires.md:128`). Lien vers le site non vérifié. La cible « consultant ia » est une requête d'emploi (RC:221) : le titre n'emploie pas ce mot seul.

**Titre du profil**

> Simon Beros, studio IA Waimia : agents IA, automatisation n8n, Claude

**Description courte**

> Je conçois et je déploie des agents IA, des automatisations n8n et des outils sur mesure pour PME et ETI. Spécialiste de l'écosystème Claude. Basé à Bordeaux, missions partout en France.

**Description longue** (première personne, c'est un profil personnel)

> Je dirige Waimia, un studio IA basé à Bordeaux. Je conçois, j'intègre et je fais tourner des agents IA, des automatisations et des logiciels sur mesure pour des PME et des ETI, avec une spécialité : l'écosystème Claude d'Anthropic et n8n.
>
> Je commence toujours par un audit gratuit de 45 minutes, où je déroule vos processus et vos outils tâche par tâche. Puis un sprint de cadrage à prix fixe, 999 € HT pour 10 heures, avant de lancer un pilote à partir de 2 000 € HT. La donnée et les clés restent chez vous, et le code vous est remis.
>
> Je forme aussi les équipes. Formations dispensées via Akigora, organisme certifié Qualiopi.

**Tarif** : taux journalier à fixer par Simon, aucune source (le taux horaire public est de 99 € HT). Question 3.

## 6. LinkedIn

La page entreprise est déjà référencée dans `site.config.ts:53` ; le rapport demande de la créer « si elle n'existe pas » (RC:1629). À confirmer. Limites de caractères non vérifiées : la version courte reste sous 120 caractères par prudence.

**Slogan de la page** (moins de 120 caractères)

> Studio IA à Bordeaux : agents IA, automatisations n8n et logiciels sur mesure pour PME et ETI.

**À propos** (page entreprise)

> Waimia est un studio IA français qui conçoit, intègre et fait tourner des agents IA, des automatisations et des logiciels sur mesure pour les PME et ETI. Spécialisé dans l'écosystème Claude (Anthropic) et dans n8n. Fondé par Simon Beros, basé à Bordeaux, il intervient dans toute la France.
>
> Audit gratuit de 45 minutes, sprint de cadrage à 999 € HT, pilote dès 2 000 € HT. Prix publics sur waimia.com/tarifs. Formations dispensées via Akigora, organisme certifié Qualiopi.

**Spécialités** : agents IA ; automatisation des processus ; Claude ; n8n ; Make ; développement sur mesure ; formation IA en entreprise.

**Site web** : `https://waimia.com`. **Siège** : Bordeaux.

**Titre du profil de Simon** (même énoncé, RC:1629)

> Fondateur de Waimia, studio IA à Bordeaux · Agents IA, automatisation n8n, Claude pour PME et ETI

**Section Infos de Simon**

> Je conçois et je déploie des agents IA, des automatisations et des logiciels sur mesure pour des PME et ETI. Spécialité : Claude et n8n. Audit gratuit de 45 minutes sur waimia.com.

## Questions pour Simon

1. L'équipe : seul, ou plusieurs personnes ? Clutch, Sortlist et LinkedIn demandent la taille. Aucune source dans le dépôt.
2. Meta Business Partner et Google Partner : à quelle entité appartiennent-ils, Waimia ou VirtuoseWeb ? Les remettre sur les fiches Waimia contredit D1 si ce sont des mentions d'agence web.
3. Taux journalier pour Malt ?
4. La page entreprise LinkedIn de Waimia existe-t-elle déjà ? `site.config.ts` la référence.
5. Quels clients acceptent d'être cités sur les fiches ? Sans accord écrit, le bloc « Réalisations » reste vide.
6. Le texte « Le client garde son code et ses clés » est-il valable pour toutes les missions ? Il vient de l'argumentaire du rapport (RC:1738 à :1742, « code remis ») et de la voix de Simon ; aucune clause contractuelle n'a été lue.
7. Faut-il faire valider l'adresse bordelaise par une pièce ? `backlinks-annuaires.md:29` et `:68` à `:73` signalent un écart entre le registre relevé au 21/10 (siège à Montpellier) et `site.config.ts` (extrait URSSAF du 02/11, siège à Bordeaux). PagesJaunes et Clutch Verified comparent au registre.

## Sources

`RC` = `/private/tmp/claude-501/-Users-simonberos-waimia-web/5a527c91-c31e-409b-a9f5-d80bd831a808/scratchpad/pack-dl/rapport-complet.md`.

- Énoncé d'entité : RC:884. Titre France Num et décision D6 : RC:308. Décision D1 : RC:303. Lien et texte de la fiche : RC:3021. Cohérence d'entité sur les profils : RC:1629. Badges réels : RC:1738. Code remis : RC:1738 à RC:1742. Premium La Fabrique du Net : RC:3023. Listes Nouvelle-Aquitaine et Occitanie : RC:3804. « consultant ia » requête d'emploi : RC:221. Certification Claude non obtenue : RC:7226.
- Règles de fond : `docs/seo/ROUTINE.md:305`. Fiche à copier, mentions interdites, tableau des cibles : `docs/seo/backlinks-annuaires.md:40` à `:66`, `:112` à `:128`.
- Prix : `src/data/pricing.ts:28`, `:31`, `:109`, `:112`, `:217` à `:220`, `:288`, `:289`, `:292`. Audit : `src/data/pages/tarifs.json:29`, `:37`.
- Coordonnées : `src/site.config.ts:17` à `:53`.
- Cas : `src/content/cases/inbound-value.json:34`, `les-carnets-de-montpellier.json:25`, `amploi.json:26`, `brow-x-professionnel.json:30`.
