# G1 · E-mails aux éditeurs de listicles

Brouillons pour Simon. Rien n'est envoyé. L'envoi, la recherche des adresses et la décision de payer une inclusion restent à Simon.

Tâche : G1 du lot G (rapport du pack, chap. 10, action G1). Le registre `24-tri-R2.tsv` et la checklist du rapport nomment le fichier `docs/seo/outreach/listicles.md` ; ce livrable est écrit à `docs/seo/netlinking/g1-emails-listicles.md` comme demandé par le brief du lot. À aligner dans le registre.

## À savoir avant d'envoyer

1. **Adresses des éditeurs : aucune dans les sources.** Chaque e-mail porte `[adresse à trouver]` et `[prénom du contact]`. Aucun nom de contact n'est inventé.
2. **Clients cités : accord à obtenir.** Le plan d'annuaires interdit de nommer un client sans son accord écrit (`backlinks-annuaires.md:65`). Les trois références ci-dessous sont des cas publiés sur waimia.com, mais chaque mention est marquée `[client à confirmer]` : retirer la ligne si l'accord manque.
3. **Pas de certification Claude.** Le rapport propose de citer « Claude Certified Architect dès obtention » (RC:1627). Elle n'est pas obtenue (RC:7226) et la formule est interdite par la règle de fond (`ROUTINE.md:305`). Elle n'apparaît nulle part ici.
4. **Qualiopi** : formule exacte de la règle, « Formations dispensées via Akigora, organisme certifié Qualiopi » (`ROUTINE.md:305`). Jamais « CPF » ni « éligible ».
5. **Inclusions payantes.** Le rapport signale que certains éditeurs facturent (RC:1681, « 0 à quelques centaines d'euros »). Le budget autorité est de 300 à 600 € sur 6 mois pour l'ensemble (RC:307, D5). Les e-mails demandent le tarif avant tout engagement ; aucun montant n'est promis.
6. **Sortlist et La Fabrique du Net** reçoivent aussi une fiche (G2). Ici, la demande vise l'équipe éditoriale et les pages de classement ; le texte de la fiche vit dans `g2-fiches-annuaires.md`. Créer ou compléter la fiche avant d'écrire, pour que le lien du mail aboutisse sur du contenu.
7. **« Waimia n'y figure pas ».** Les e-mails 1 et 5 affirment l'absence de Waimia du billet ou du classement ; le rapport la constate (RC:1620). Un classement change : vérifier sur la page de l'éditeur le jour de l'envoi, et retirer la phrase si Waimia y est.
8. **Logo.** Le seul fichier trouvé est `public/og/logo.svg` : un pictogramme carré de 128 px, pas un logotype complet. À confirmer avec Simon avant de le joindre (voir questions en fin de fichier).

## Paragraphe de présentation (prêt à coller)

Version courte, pour un formulaire ou un commentaire :

> Waimia est un studio IA français basé à Bordeaux. Il conçoit, intègre et fait tourner des agents IA, des automatisations (n8n, Make) et des logiciels sur mesure pour les PME et ETI, avec une spécialité : l'écosystème Claude d'Anthropic. Audit gratuit de 45 minutes, sprint de cadrage à prix fixe, tarifs publiés sur waimia.com/tarifs.

Version longue, pour l'e-mail ou une fiche éditoriale :

> Waimia est un studio IA français qui conçoit, intègre et fait tourner des agents IA, des automatisations et des logiciels sur mesure pour les PME et ETI. Il est spécialisé dans l'écosystème Claude (Anthropic) et dans n8n. Fondé par Simon Beros, qui conçoit et déploie lui-même les systèmes, le studio est basé à Bordeaux et intervient dans toute la France. Les prix sont publics : audit gratuit de 45 minutes, sprint de cadrage à 999 € HT (10 heures, prix fixe), pilote à partir de 2 000 € HT, maintenance à partir de 99 € HT par mois. Formations dispensées via Akigora, organisme certifié Qualiopi : 2 000 € HT la session de 10 heures, 4 000 € HT la session de 20 heures, prix par session et non par participant.

Ligne optionnelle de réalisations, à n'ajouter qu'avec l'accord de chaque client :

> Réalisations publiées sur waimia.com/cas-clients : un serveur MCP pour l'agence Inbound Value `[client à confirmer]`, un agent IA sur Notion et une base de connaissance sur Drive pour Les Carnets de Montpellier `[client à confirmer]`, un site Astro livré en 6 semaines pour Amploi, PageSpeed 100/100 mesuré le 5 octobre 2026 `[client à confirmer]`. Un agent de service après-vente est en cours chez Brow.X Professionnel (e-commerce Shopify), avec validation humaine avant chaque envoi `[client à confirmer]`.

Les chiffres des cas portent sur le site livré (Amploi) ; le cas Carnets de Montpellier chiffre aussi son volet site (40+ articles, 2 000 membres et plus de 4 000 inscrits à la lettre en décembre 2026), pas l'agent IA. Ne pas les présenter comme des résultats d'IA.

## Les six e-mails

Expéditeur : Simon Beros, `contact@virtuoseweb.fr`, +33 6 20 61 56 93 (`src/site.config.ts:23,27`). Aucune adresse `@waimia.com` : le domaine n'a pas de MX (`dig +short MX waimia.com` vide le 06/12/2026 ; `backlinks-annuaires.md:81` ; leçon « Adresse e-mail affichée » de `AGENTS.md`).

### 1. codeur.com · billet « agences d'automatisation IA »

Cible : `codeur.com/blog/agences-automatisation-ia`, DR 77, classé sur « agence automatisation ia » (RC:626, RC:1627). Codeur est aussi une plateforme à abonnement (109,90 € HT par mois pour une agence, `backlinks-annuaires.md:133`) : ne rien souscrire sans Simon.

**À** : `[adresse à trouver]`
**Objet** : Waimia, studio d'automatisation IA à Bordeaux : une place dans votre billet ?

Bonjour `[prénom du contact]`,

Je dirige Waimia, un studio IA basé à Bordeaux. Votre billet sur les agences d'automatisation IA se classe sur la requête « agence automatisation ia », et Waimia n'y figure pas.

Nous construisons des automatisations n8n et Make, des agents IA avec validation humaine et des intégrations de Claude pour des PME et ETI. Ce qui peut intéresser vos lecteurs : nos prix sont publics (audit gratuit de 45 minutes, sprint de cadrage à 999 € HT, pilote dès 2 000 € HT) et nos réalisations sont en ligne, sur waimia.com/cas-clients.

Pouvez-vous étudier un ajout ? Je vous envoie le texte de présentation qui convient à votre format. Si l'inclusion est payante, dites-moi le tarif avant : je ne m'engage pas sans le connaître.

Simon Beros, Waimia · contact@virtuoseweb.fr · +33 6 20 61 56 93

### 2. La Fabrique du Net · classement « intelligence artificielle »

Cible : `lafabriquedunet.fr/agences/…intelligence-artificielle`, DR 76 (RC:1627). Le gratuit n'offre aucun lien déclaré, le Premium coûte 139 € HT par mois (`backlinks-annuaires.md:31`, `:115`). Le rapport ne retient le Premium que si les demandes suivent (RC:3023).

**À** : `[adresse à trouver]`
**Objet** : Waimia, agence IA à Bordeaux : fiche et classement

Bonjour `[prénom du contact]`,

Je viens de créer (ou de compléter) la fiche de Waimia sur La Fabrique du Net `[lien de la fiche, après publication]`. Waimia est un studio IA basé à Bordeaux : agents IA, automatisations, logiciels sur mesure, avec une spécialité sur Claude et n8n.

Je souhaite figurer dans votre classement des agences en intelligence artificielle. Deux éléments pour vous faciliter la vérification : un fondateur identifiable, qui réalise lui-même les missions, et des tarifs publiés sans détour (audit gratuit de 45 minutes, sprint de cadrage 999 € HT, pilote dès 2 000 € HT).

Quels critères appliquez-vous pour entrer dans le classement ? Et que change l'offre Premium, concrètement, pour la place dans la liste ?

Simon Beros, Waimia · contact@virtuoseweb.fr · +33 6 20 61 56 93

### 3. Sortlist · pages « intelligence artificielle »

Cible : `sortlist.fr/s/intelligence-artificielle/paris-fr`, DR 76 (RC:624). Sortlist capte environ 20 % du trafic de la requête « agence ia » (RC:221). Le profil gratuit n'a pas de lien ; le lien est réservé à Sortlist+ à 129 € par mois (page .com, `backlinks-annuaires.md:31`, `:116`). Ce message ne remplace pas la fiche : la créer d'abord.

**À** : `[adresse à trouver]`
**Objet** : Waimia (Bordeaux) : référencement dans la catégorie intelligence artificielle

Bonjour `[prénom du contact]`,

Waimia est un studio IA indépendant, basé à Bordeaux, pour les PME et ETI de toute la France. Ma fiche Sortlist est en ligne `[lien]`. J'aimerais comprendre comment elle peut apparaître dans les pages « intelligence artificielle », y compris pour Bordeaux.

Mes services : agents IA, automatisations n8n et Make, intégration de Claude, logiciels sur mesure, formation des équipes. Les prix sont publics sur waimia.com/tarifs. Les réalisations peuvent être documentées dans la fiche `[client à confirmer, un seul nom au départ]`.

Un indépendant peut-il être référencé dans ces pages, et sur quels critères ? Si un avis client est requis, dites-le-moi : je le demande aux clients concernés plutôt que de remplir la fiche avec du vide.

Simon Beros, Waimia · contact@virtuoseweb.fr · +33 6 20 61 56 93

### 4. Cloudlist · comparatif « agence dev IA »

Cible : `cloudlist.fr/comparatif/agence-dev-ia`, DR 31, environ 2 domaines référents sur la page (RC:624, RC:1627). Cité par le Mode IA de Google sur « quelle agence pour intégrer Claude dans une PME en France » (RC:3780).

**À** : `[adresse à trouver]`
**Objet** : Intégration de Claude et agents IA en PME : Waimia pour votre comparatif

Bonjour `[prénom du contact]`,

Votre comparatif « agence dev IA » apparaît dans les réponses de Google sur l'intégration de Claude en PME. C'est précisément ce que fait Waimia : configuration de Claude, connecteurs, charte d'usage, formation d'un référent, puis agents et automatisations quand le besoin est clair.

Le studio est basé à Bordeaux, dirigé par Simon Beros, qui conçoit et déploie lui-même. Pour un comparatif, ce qui se vérifie : sprint de cadrage à 999 € HT pour 10 heures, pilote dès 2 000 € HT, audit gratuit de 45 minutes, le tout publié sur waimia.com/tarifs. Réalisations : waimia.com/cas-clients.

Souhaitez-vous ajouter Waimia ? Je peux fournir la description, le logo et les éléments chiffrés dans votre format.

Simon Beros, Waimia · contact@virtuoseweb.fr · +33 6 20 61 56 93

### 5. koino · « Top 10 agences IA » 2026

Cible : `koino.fr`, top 10 des agences IA 2026, DR 32, classé n° 11 sur « agence ia » (RC:1627, RC:7265). Cité par le Mode IA de Google sur trois prompts, dont « agence n8n en France pour une PME » et « meilleure agence IA à Bordeaux » (RC:3780 à 3793). Le rapport met koino en priorité (RC:53).

**À** : `[adresse à trouver]`
**Objet** : Waimia, agence n8n et Claude à Bordeaux : une demande d'ajout

Bonjour `[prénom du contact]`,

Waimia est une agence IA bordelaise pour PME et ETI : n8n et Make, agents IA, intégration de Claude, logiciels sur mesure. Je ne figure pas dans votre classement des agences IA, et je vous écris pour demander à y entrer, ou pour savoir ce qui manque à mon dossier.

Trois éléments utiles pour juger : les tarifs sont publics (audit gratuit de 45 minutes, sprint de cadrage 999 € HT, pilote dès 2 000 € HT) ; un cas publié montre un agent IA de service après-vente en cours de déploiement, avec validation humaine avant chaque envoi `[client à confirmer : Brow.X]` ; un autre, réalisé, est un serveur MCP pour une agence partenaire `[client à confirmer : Inbound Value]`.

Une conversation de dix minutes suffit si cela vous arrange. Et si l'ajout est payant, donnez-moi le tarif, je déciderai ensuite.

Simon Beros, Waimia · contact@virtuoseweb.fr · +33 6 20 61 56 93

### 6. Le Quotidien des Entreprises · sélection 2026

Cible : `lequotidiendesentreprises.fr`, sélection 2026 pour les ETI, DR 37, environ 1 domaine référent (RC:626, RC:1627). Média, pas annuaire : le ton est celui d'une proposition d'information, sans exiger la place.

**À** : `[adresse à trouver]`
**Objet** : Sélection 2026 des prestataires IA pour les ETI : Waimia

Bonjour `[prénom du contact]`,

Votre sélection 2026 de prestataires IA pour les ETI se lit sur la requête « agence automatisation ia ». Je dirige Waimia, studio IA à Bordeaux, qui travaille pour des PME et des ETI : agents IA, automatisations, logiciels sur mesure, formation des équipes.

Si l'angle vous intéresse, je peux vous donner de la matière plutôt qu'une plaquette : le coût réel d'un premier système (sprint de cadrage 999 € HT, pilote dès 2 000 € HT, maintenance dès 99 € HT par mois) et ce qui casse en premier quand une ETI branche un agent sur ses outils. Réalisations en ligne sur waimia.com/cas-clients.

Un échange téléphonique serait le plus simple. Me préciserez-vous si la sélection est ouverte à de nouveaux prestataires ?

Simon Beros, Waimia · contact@virtuoseweb.fr · +33 6 20 61 56 93

## Questions pour Simon

1. Quelles sont les adresses (ou formulaires de contact) de chaque éditeur ? Aucune n'est dans les sources.
2. Quels clients acceptent d'être nommés dans ces e-mails : Inbound Value, Les Carnets de Montpellier, Amploi, Brow.X Professionnel ? Sans accord, les lignes `[client à confirmer]` sautent.
3. Le logo à joindre : `public/og/logo.svg` (pictogramme 128 px) convient-il, ou existe-t-il un logotype complet ?
4. Jusqu'à quel montant acceptez-vous une inclusion payante, sachant que le budget autorité du rapport est de 300 à 600 € sur 6 mois pour tous les chantiers ?
5. « Fait lui-même les missions » : l'affirmation est tirée de la voix éditoriale de Simon (`04-voix-redactionnelle.md`, section 2) et de la page tarifs. Vous la maintenez dans des e-mails extérieurs ?

## Sources

`RC` = `/private/tmp/claude-501/-Users-simonberos-waimia-web/5a527c91-c31e-409b-a9f5-d80bd831a808/scratchpad/pack-dl/rapport-complet.md` (rapport du pack). `WT` = le worktree `netlinking-geo`.

- Les six éditeurs, leur DR et l'argumentaire : RC:1627. Requête « agence automatisation ia » et « agence ia » : RC:624, RC:626. Priorité koino, impli, La Fabrique du Net, Sortlist : RC:53. Citations du Mode IA : RC:3780, RC:3793. koino classé n° 11 : RC:7265. Sortlist 20 % du trafic : RC:221. Absence de Waimia des listicles : RC:1620.
- Énoncé d'entité : RC:884. Qualiopi via Akigora : RC:1738 et `docs/seo/ROUTINE.md:305`. Certification Claude non obtenue : RC:7226.
- Budget autorité : RC:307 (D5). Inclusions payantes possibles : RC:1681. Premium La Fabrique du Net 139 € HT : RC:3023, `docs/seo/backlinks-annuaires.md:31`.
- Prix : `src/data/pricing.ts` : plancher 2 000 € HT (`:28`, `:292`), sprint 999 € HT et 10 h (`:288`, `:289`), formations 10 h à 2 000 € et 20 h à 4 000 € par session (`:217` à `:220`, `:225` à `:228`), maintenance dès 99 € HT par mois (`:112`). Audit gratuit de 45 minutes : `src/data/pages/tarifs.json:29`.
- Cas : `src/content/cases/inbound-value.json:34`, `les-carnets-de-montpellier.json:25`, `amploi.json:26`, `brow-x-professionnel.json:30`.
- Coordonnées : `src/site.config.ts:23`, `:27`. Fiche d'identité et accord client : `docs/seo/backlinks-annuaires.md:65`.
- Voix : `docs/directives/04-voix-redactionnelle.md`.
