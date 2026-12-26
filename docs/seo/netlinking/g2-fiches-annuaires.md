# G2 · Fiches d'annuaires : les textes prêts à coller

État au 25 décembre 2026. Rien n'est inscrit : Simon crée les comptes, colle les textes et valide. Tout ce qui suit est gratuit.

## Étape 1 : la boîte contact@waimia.com

Le domaine waimia.com ne reçoit aucun courrier. Trois annuaires en dépendent : La Fabrique du Net valide aussitôt une adresse au domaine du site, Cofounderbase et AI Automation DB la demandent pour confier la fiche à son propriétaire.

La messagerie de virtuoseweb.fr est chez Google. Google Workspace permet d'ajouter waimia.com comme « domaine avec alias d'utilisateur », **sans coût par utilisateur** : contact@virtuoseweb.fr reçoit alors aussi contact@waimia.com ([aide de Google](https://knowledge.workspace.google.com/admin/domains/add-a-user-alias-domain-or-secondary-domain?hl=fr)). Compter 20 minutes, puis le temps que le réseau se mette à jour.

1. Dans la [console d'administration](https://admin.google.com/ac/domains/manage?hl=fr) : Compte, Domaines, Gérer les domaines, Ajouter un domaine. Saisir waimia.com et choisir « Domaine avec alias d'utilisateur ». L'ancienne édition gratuite de Workspace ne propose pas ce bouton.
2. Chez Vercel, qui gère les réglages du domaine (DNS), ajouter l'enregistrement de validation. Revenir dans la console, cliquer sur « Activer Gmail », puis ajouter chez Vercel les enregistrements MX affichés.
3. Le domaine a déjà un enregistrement SPF, posé pour un outil d'e-mailing. Y ajouter Google, dans la même ligne. Ne pas en créer un second : deux enregistrements SPF font échouer le contrôle.
4. Activer la signature DKIM de waimia.com dans la console.
5. Dans Gmail : Paramètres, Comptes, « Envoyer des e-mails en tant que », Ajouter une adresse e-mail. Saisir contact@waimia.com et cocher « Traiter comme un alias ».
6. Écrire à contact@waimia.com depuis un autre compte, puis répondre avec cette adresse. Les deux messages doivent arriver.

Les fiches ci-dessous portent contact@virtuoseweb.fr, sauf celles qui exigent l'adresse au domaine. Une fois la boîte prouvée, les autres se mettent à jour.

## Les informations communes

À recopier à l'identique partout : un nom ou une adresse qui varie fait douter les moteurs.

| Champ | Valeur |
| --- | --- |
| Nom | Waimia |
| Dénomination légale | Simon Beros, entrepreneur individuel |
| Activité | Agence IA pour TPE et PME |
| Adresse | 221 avenue de la République, 33200 Bordeaux |
| Téléphone | +33 6 20 61 56 93 |
| E-mail | contact@virtuoseweb.fr, puis contact@waimia.com |
| Site | https://waimia.com |
| LinkedIn | https://www.linkedin.com/company/waimia |
| SIRET | 890 426 307 00058 |
| TVA | FR07 890 426 307 |
| Création | 15 octobre 2020 (la marque Waimia date de 2024) |
| Équipe | 1 personne |
| Premier prix | 2 000 € HT pour un premier système ; audit de 45 minutes gratuit |
| Logo | Le PNG carré s'exporte de `public/favicon.svg`, en 1024 x 1024, sans les coins arrondis |

Mots à ne jamais écrire : partenaire d'Anthropic, certifié, numéro un, leader, éligible au CPF. Pour Qualiopi, une seule formule : « Formations dispensées via Akigora, organisme certifié Qualiopi ».

## Les fiches, dans l'ordre

### 1. Entreprise.ai

Page : <https://entreprise.ai/referencer-un-prestataire-ia> · environ 10 minutes

- Guide indépendant des prestataires IA, 134 fiches, aucune place payante. La fiche est relue avant parution ([règles](https://entreprise.ai/methodologie)).
- La « Sélection » retient les sites qui publient au moins deux preuves sur trois : des prix, des clients nommés, l'IA au cœur de l'offre. Waimia publie les trois. Prochaine édition : **24 janvier 2027**. Un consultant seul y entre comme un cabinet de cent personnes.
- Une fois la fiche en ligne, l'[espace prestataire](https://entreprise.ai/inviter-mes-clients) donne un lien pour inviter vos clients à laisser un avis. Il part tout de suite si votre adresse est en @waimia.com.

**Votre demande** : Créer une fiche gratuite

**Nom de votre structure** : Waimia

**Site internet** : https://waimia.com

**Ville ou zone d'intervention** : Bordeaux (siège), et à distance partout en France

**Vos prestations IA ou les corrections demandées**

```text
Waimia est une agence IA pour TPE et PME. Une seule personne la tient : Simon Beros, entrepreneur individuel (SIREN 890 426 307), qui conçoit et construit chaque projet.

Prestations : agents IA avec Claude, automatisations n8n et Make, applications métier sur mesure, audit IA, formation des équipes.

Vos trois preuves, avec la page qui les porte :
1. Prix publiés : https://waimia.com/tarifs (audit gratuit, premier système dès 2 000 € HT, entretien dès 99 € HT par mois).
2. Clients nommés : https://waimia.com/cas-clients (Amploi, Createca, Balzeo, Les Carnets de Montpellier, Desangles Peinture).
3. L'IA au cœur de l'offre : https://waimia.com

Siège : 221 avenue de la République, 33200 Bordeaux. Les formations sont dispensées via Akigora, organisme certifié Qualiopi.
```

**Votre nom** : Simon Beros

**Votre email** : contact@virtuoseweb.fr

**Téléphone (facultatif)** : +33 6 20 61 56 93

**Type de prestataire (facultatif)** : Agence IA

**Budget de départ (facultatif)** : 1 000 à 5 000 €

**Exemples de missions et liens vers des réalisations (facultatif)**

```text
Amploi, RH et santé au travail : un site, des demandes envoyées dans HubSpot, un agent Claude qui rédige et publie. https://waimia.com/cas-clients/amploi
Createca, centre d'art-thérapie à Bordeaux : l'équipe modifie son site en écrivant en français à un agent IA. https://waimia.com/cas-clients/createca
Les Carnets de Montpellier, média d'histoire locale : un agent IA cherche dans les documents de l'auteur et prépare ses textes. https://waimia.com/cas-clients/les-carnets-de-montpellier
```

### 2. La Fabrique du Net

Page : <https://auth.lafabriquedunet.com/inscrire-mon-agence> · environ 25 minutes

- Prendre l'offre **Présence, 0 € par mois** : profil complet, avis, projets, place dans l'annuaire. L'offre Premium (139 € HT par mois) et les mises en avant sont payantes : ne rien prendre.
- Les indépendants sont admis : sa liste des agences IA de Bordeaux, copiée en juillet 2026, présente une équipe d'une personne. Le site refuse les robots : les conditions viennent de sa grille archivée le 19/11/2026 et de son formulaire public.
- Avec une adresse en @waimia.com, le formulaire annonce une validation immédiate ; sinon, un contrôle à la main.
- Les pourcentages d'activité sont une proposition : à ajuster à votre activité réelle, le total doit faire 100.

**Rechercher votre agence** : Waimia (puis « Créer une nouvelle agence »)

**Logo (PNG, 140 x 140 au moins, 10 Mo au plus)** : waimia-logo-carre-1024.png

**Nom de l'agence** : Waimia

**Site internet** : https://waimia.com

**Année de création** : 2020

**Nombre de collaborateurs** : 1

**Slogan** (120 caractères au plus)

```text
Agents IA et automatisations pour TPE et PME. Prix publics, un seul interlocuteur : celui qui construit.
```

**Description** (200 à 500 caractères)

```text
Waimia est une agence IA de Bordeaux, pour les TPE et PME. Simon Beros conçoit et construit lui-même chaque projet : agents IA avec Claude, automatisations n8n, applications métier, sites que l'équipe modifie en écrivant à un assistant. L'audit de 45 minutes est gratuit ; il finit par une liste écrite des tâches à confier, ou non, à l'IA. Un premier système démarre à 2 000 € HT. Les prix et les cas clients sont publics.
```

**Adresse** : 221 avenue de la République, 33200 Bordeaux

**Téléphone** : +33 6 20 61 56 93

**Expertise 1 : Intelligence Artificielle, 60 %**

```text
Agents IA ; Automatisation IA ; Conseil en IA ; IA générative ; Large Language Models (LLM) ; Chatbots & assistants virtuels
```

**Expertise 2 : Nocode, 20 %** : n8n ; Make

**Expertise 3 : Développement web, 20 %** : Astro ; React ; TypeScript

**Compte** : Simon Beros, contact@waimia.com une fois la boîte créée (sinon contact@virtuoseweb.fr)

### 3. Fiche Google de Waimia (Bordeaux)

Page : <https://www.google.com/search?q=my+business> · environ 30 minutes

- La fiche existe déjà : la [modifier](https://share.google/nmlHLC5wQak9TWRPl), ne pas en créer une autre. Regarder d'abord le nom, l'adresse et le téléphone qu'elle affiche.
- **Adresse.** Google n'affiche une adresse que pour un établissement qui porte une enseigne permanente et reçoit ses clients. Sans enseigne au 221 avenue de la République, masquer l'adresse et indiquer une zone desservie. Une simple domiciliation n'ouvre pas droit à une fiche ([règles de Google](https://support.google.com/business/answer/3038177?hl=fr)).
- **Description.** 750 caractères au plus, sans lien, sans prix ni promotion ([aide de Google](https://support.google.com/business/answer/3039617?hl=fr)). Les prix vont dans le champ prix de chaque service.
- Les modifications passent par une validation ; la zone desservie peut mettre 48 heures à s'afficher.

**Nom de l'établissement** : Waimia

**Catégorie principale**

```text
Dans la liste de Google, la plus proche de « conseil en informatique ». Une seule catégorie secondaire : création de sites Web
```

**Description** (750 caractères au plus)

```text
Waimia est une agence IA de Bordeaux, pour les TPE et PME. Simon Beros, son fondateur, conçoit et construit lui-même chaque projet : vous parlez à la même personne, du premier appel à la mise en service. Il crée des agents IA avec Claude, des automatisations avec n8n et Make, des applications métier et des sites que l'équipe modifie en écrivant à un assistant. Tout commence par un audit de 45 minutes en visio. Vous recevez ensuite une liste écrite : les tâches à confier à l'IA, celles qui peuvent attendre, celles à garder. Une personne de chez vous est formée à chaque projet. Waimia travaille sur place à Bordeaux, et à distance partout en France. L'entreprise existe depuis octobre 2020.
```

**Zone desservie** : Bordeaux ; Mérignac ; Pessac ; Talence ; Libourne ; Arcachon ; Gironde

**Téléphone** : +33 6 20 61 56 93

**Site Web** : https://waimia.com

**Date d'ouverture** : 15 octobre 2020

**Service 1 : Audit IA**

```text
Quarante-cinq minutes en visio, puis une liste écrite de vos tâches : à confier à l'IA, à faire attendre, à garder.
```

**Service 2 : Agent IA avec Claude**

```text
Un agent qui lit, prépare et attend votre accord : réponses aux clients, devis, recherche dans vos documents.
```

**Service 3 : Automatisation n8n et Make**

```text
Vos logiciels reliés entre eux, sans ressaisie : factures reçues, relances, fiches clients.
```

**Service 4 : Application métier sur mesure**

```text
Un outil de quelques écrans, branché sur vos données, quand aucun logiciel du marché ne convient.
```

**Service 5 : Site internet**

```text
Un site que votre équipe modifie en écrivant à un assistant IA, avec un accord avant chaque publication.
```

**Service 6 : Formation à Claude et aux outils IA**

```text
Huit personnes au plus par session, sur vos cas réels. Formations dispensées via Akigora, organisme certifié Qualiopi.
```

**Premier post (bouton « En savoir plus » vers https://waimia.com/cas-clients/createca)** (1500 caractères au plus)

```text
Qui met votre site à jour ? À Bordeaux-Caudéran, le centre d'art-thérapie Createca n'a pas de logiciel d'administration. L'équipe écrit sa demande en français. Un agent IA prépare la modification, la montre, attend un accord, puis publie. Site livré en octobre 2026.
```

### 4. France Num (fiche Activateur existante)

Page : <https://extranet.francenum.gouv.fr/> · environ 25 minutes

- La [fiche](https://www.francenum.gouv.fr/activateurs/beros-simon) a déjà la bonne adresse et le bon lien. Le texte, les références et les prestations datent du printemps : ils se changent dans l'extranet.
- Les textes gardent la longueur de ceux d'aujourd'hui : l'extranet n'affiche ses limites qu'une fois connecté.
- France Num demande de pouvoir justifier chaque label et chaque certification. Pour parler de votre statut, un seul mot est admis : « référencé » ([règles](https://www.francenum.gouv.fr/experts-du-numerique/experts-du-numerique-rejoignez-le-reseau-des-activateurs-france-num)).

**Présentation**

```text
Waimia est une agence IA de Bordeaux, pour les TPE et PME. Simon Beros conçoit et construit lui-même des agents IA, des automatisations et des applications métier, puis forme une personne de l'entreprise. L'audit de 45 minutes est gratuit, les prix sont publics.
```

**Offre** (950 caractères au plus)

```text
Vous refaites la même tâche chaque semaine : recopier une facture, trier une boîte mail, relancer un devis. Waimia la confie à une automatisation ou à un agent IA. Une personne de chez vous garde la main.

Ce que nous faisons :
- un audit gratuit de 45 minutes, puis une liste écrite des tâches à confier, ou non, à l'IA ;
- des automatisations avec n8n et Make ;
- des agents IA avec Claude, qui préparent et attendent votre accord ;
- des applications métier, des sites internet, des boutiques Shopify ;
- le référencement, dans Google et dans les réponses des assistants IA.

Un premier système démarre à 2 000 € HT, mise en service comprise. Tous les prix sont publiés. Les formations sont dispensées via Akigora, organisme certifié Qualiopi.
```

**Type de structure**

```text
Dans la liste, le plus proche de : agence ou prestataire. La fiche dit aujourd'hui « Editeur de solution numérique »
```

**Prestations à décocher** : « Financement », sur chaque ligne : Waimia ne finance pas les projets

**Certifications** : Ne garder que celles que Simon Beros détient lui-même et peut justifier par un document

**Référence 1 : Createca, 2026** (400 caractères au plus)

```text
Site refait pour ce centre d'art-thérapie et organisme de formation de Bordeaux. L'équipe le met à jour en écrivant en français à un agent IA, qui attend son accord avant de publier. Accessibilité : 100 sur 100 sur les pages mesurées (Lighthouse, 21 octobre 2026). Lien : https://waimia.com/cas-clients/createca
```

**Référence 2 : Amploi, 2026** (400 caractères au plus)

```text
Site livré en six semaines pour cette entreprise adaptée, qui suit les visites médicales et la paie de grandes entreprises. Les demandes arrivent dans HubSpot sans ressaisie, et un agent IA rédige puis publie les contenus. Google PageSpeed : 100 sur 100 le 5 octobre 2026. Lien : https://waimia.com/cas-clients/amploi
```

**Référence 3 : Les Carnets de Montpellier (texte à remplacer)** (400 caractères au plus)

```text
Site d'un historien, avec un espace membre : 2 000 membres et plus de 4 000 inscrits à la lettre en décembre 2026. Un agent IA cherche dans ses documents et prépare ses textes. Lien : https://waimia.com/cas-clients/les-carnets-de-montpellier
```

**Référence à retirer** : Virtuoseweb

**Présentation du référent** (560 caractères au plus)

```text
Ingénieur en systèmes IA, j'ai créé mon entreprise en 2020 et la marque Waimia en 2024. Je conçois et je construis moi-même des agents IA, des automatisations n8n et des applications métier pour des TPE et PME. Je forme aussi les équipes : deux sessions de groupe de vingt personnes, et une prise en main à chaque livraison. Le premier échange dure 45 minutes et ne coûte rien. Si un logiciel du marché suffit, je vous le dis.
```

### 5. Cofounderbase (fiche existante à corriger)

Page : <https://www.cofounderbase.com/claim/waimia-com/?plan=free> · environ 10 minutes

- ChatGPT s'est servi de [cette fiche](https://www.cofounderbase.com/agency/waimia-com/) pour décrire Waimia. Elle situe l'agence à Montpellier et dit qu'aucun prix n'est publié.
- Remplir le bloc « Send a free update », en anglais. Il est gratuit et relu à la main. Avec une adresse en @waimia.com, un lien de confirmation suffit ; avec une autre, il faut poser un code sur le site. Les offres Verified (29 $) et Growth (99 $ par mois) ne servent pas.

**Your work email** : contact@waimia.com

**Platforms** : n8n, Make, Claude, OpenAI, Mistral AI, HubSpot, Shopify

**Starting price** : EUR 2,000 excl. VAT for a first system. The 45-minute audit is free.

**Case study URLs**

```text
https://waimia.com/cas-clients/amploi
https://waimia.com/cas-clients/createca
https://waimia.com/cas-clients/les-carnets-de-montpellier
https://waimia.com/cas-clients/inbound-value
https://waimia.com/cas-clients/balzeo
```

**What should we change?**

```text
1. Location: Bordeaux, France (221 avenue de la République, 33200 Bordeaux). Not Montpellier.
2. Pricing is public, in French: https://waimia.com/tarifs. Free 45-minute audit, first system from EUR 2,000 excl. VAT, maintenance from EUR 99 per month.
3. Team: one person, Simon Beros, who designs and builds every project.
4. The business was registered in October 2020. The Waimia brand dates from 2024.
5. Clients: very small and small businesses in France, up to 250 people.
```

### 6. Bing Places

Page : <https://www.bing.com/forbusiness> · environ 10 minutes

- Après la fiche Google, jamais avant : Bing recopie ce que Google affiche ([annonce de Bing](https://blogs.bing.com/search/2025/10/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research/)). Gratuit, avec un compte Microsoft.
- Masquer l'adresse reste possible pour qui se déplace chez ses clients. Faire le même choix que sur Google.

**Méthode** : Importer depuis Google, puis relire chaque champ

**Nom** : Waimia

**Site** : https://waimia.com

**Téléphone** : +33 6 20 61 56 93

**Adresse** : 221 avenue de la République, 33200 Bordeaux (affichée ou masquée comme sur Google)

**Description, si l'import la laisse vide** (750 caractères au plus)

```text
Waimia est une agence IA de Bordeaux, pour les TPE et PME. Simon Beros conçoit et construit lui-même des agents IA avec Claude, des automatisations n8n et Make, des applications métier et des sites internet. Tout commence par un audit de 45 minutes en visio, suivi d'une liste écrite des tâches à confier, ou non, à l'IA.
```

### 7. PagesJaunes

Page : <https://www.pagesjaunes.fr/plusdeservices/gerer-ma-fiche-pagesjaunes> · environ 15 minutes

- Inscription gratuite, avec un SIRET actif. À l'écran des options, choisir **« Référencement non prioritaire »** : l'autre choix lance un essai d'un mois du service payant ([marche à suivre](https://help.solocal.com/hc/fr/articles/360018210100)).
- Le nom et l'adresse doivent être ceux du répertoire Sirene, sinon un justificatif est demandé. L'entreprise y porte votre nom, pas celui de Waimia.
- Description : 750 caractères au plus, sans lien, sans prix, sans caractère spécial, une espace après chaque point ([règles](https://help.solocal.com/hc/fr/articles/360017365120)).

**Raison sociale** : Simon Beros

**Nom commercial, si le champ existe** : Waimia

**SIRET** : 89042630700058

**Adresse** : 221 avenue de la République, 33200 Bordeaux

**Téléphone** : 06 20 61 56 93

**Option** : Référencement non prioritaire

**Activité principale** : Dans la liste, la plus proche de : conseil en informatique

**Activités complémentaires (deux au plus)** : Création de sites internet ; édition de logiciels

**Site** : https://waimia.com

**Description** (750 caractères au plus)

```text
Waimia est une agence IA de Bordeaux, pour les TPE et PME. Simon Beros conçoit et construit lui-même chaque projet : agents IA, automatisations, applications métier, sites internet. Vous parlez à la même personne, du premier appel à la mise en service. Tout commence par un audit de 45 minutes en visio. Vous recevez ensuite une liste écrite : les tâches à confier à l'IA, celles qui peuvent attendre, celles à garder. Une personne de chez vous est formée à chaque projet. Déplacements à Bordeaux et dans la métropole, travail à distance partout en France. L'entreprise existe depuis 2020.
```

### 8. Sortlist

Page : <https://www.sortlist.fr/claim/agency> · environ 25 minutes

- Le profil est gratuit. Répondre à un projet se paie, et l'abonnement Sortlist+ aussi : ne rien prendre. Le profil gratuit ne montre que **les deux premiers services** de la liste ([aide de Sortlist](https://intercom.help/sortlist/en/articles/7043949)).
- Google cite Sortlist sur « agence IA à Bordeaux ». Les règles ne disent rien d'un indépendant seul : le formulaire tranchera. Le site refuse les robots ; les étapes viennent de son centre d'aide et d'une copie d'août 2025.
- Une image est obligatoire pour chaque réalisation : prendre la capture du cas client sur waimia.com. Le budget demandé reste confidentiel : à remplir par vous.

**Votre entreprise** : Waimia (puis « Créer »)

**Site, téléphone, e-mail** : https://waimia.com ; +33 6 20 61 56 93 ; contact@virtuoseweb.fr

**Siège** : 221 avenue de la République, 33200 Bordeaux

**Service 1** : Intelligence artificielle

**Description du service 1**

```text
Des agents IA avec Claude et des automatisations n8n pour les TPE et PME : trier des e-mails, lire des factures, préparer des réponses. L'agent prépare, une personne valide. Un premier système démarre à 2 000 € HT, mise en service comprise. Simon Beros conçoit et construit chaque projet lui-même.
```

**Service 2** : Dans la liste, le plus proche de : développement de logiciels

**Description du service 2**

```text
Des applications métier de quelques écrans et des sites internet que l'équipe modifie en écrivant à un assistant IA. Le client reçoit le code et sa documentation, à confier à qui il veut.
```

**Réalisation 1, titre** : Createca : un site que l'équipe modifie en écrivant à un agent IA

**Réalisation 1, texte**

```text
Introduction : Createca est un centre d'art-thérapie et un organisme de formation, à Bordeaux-Caudéran.
Défi : l'ancien site était coupé à droite sur un téléphone, et s'affichait « Non sécurisé ».
Solution : un site refait, sans logiciel d'administration. L'équipe demande en français ; un agent IA prépare, vérifie, attend un accord, puis publie. Cinq skills encadrent ce qu'il fait.
Résultat : accessibilité 100 sur 100 sur les pages mesurées, vitesse sur téléphone 99 sur 100 sur l'accueil (Lighthouse, 21 octobre 2026). La fréquentation n'est pas mesurée.
```

**Réalisation 1, période et compétences** : Octobre 2026 ; Claude, Astro, web development, AI agents

**Réalisation 2, titre** : Amploi : un site livré en six semaines, relié à HubSpot

**Réalisation 2, texte**

```text
Introduction : Amploi accompagne de grandes entreprises sur leurs visites médicales et leurs obligations RH.
Défi : chaque demande du site devait arriver dans le logiciel de suivi des clients, sans ressaisie.
Solution : un site en Astro que l'équipe modifie elle-même, des formulaires reliés à HubSpot, un agent Claude qui rédige et publie.
Résultat : 100 sur 100 dans les quatre catégories de Google PageSpeed (5 octobre 2026). Douze heures de publication tiennent en une heure d'échange (notre estimation, décembre 2026).
```

**Réalisation 2, période et compétences** : 2026 ; HubSpot, Astro, Claude, web development

### 9. Apple Business (Plans, Siri)

Page : <https://business.apple.com/> · environ 25 minutes

- Choisir **« Ajouter une seule marque »**, l'option prévue pour qui n'a pas de lieu ouvert au public ([guide d'Apple](https://support.apple.com/fr-fr/guide/business/abcbb1973199/web)). Ne pas créer d'emplacement : il faudrait une adresse où les clients viennent. Gratuit.
- L'adresse e-mail du compte ne doit jamais avoir servi de compte Apple : contact@waimia.com convient.
- Validation par deux preuves, sous 60 jours : un enregistrement TXT sur le domaine, et un document officiel. Apple répond en cinq jours ouvrés environ ([marche à suivre](https://support.apple.com/fr-fr/guide/business/axm402206497/web)).

**E-mail du compte** : contact@waimia.com

**Nom de l'organisation** : Simon Beros

**Site web de l'organisation** : https://waimia.com

**Adresse de l'organisation** : 221 avenue de la République, 33200 Bordeaux

**Case « agence qui gère des données »** : Ne pas la cocher

**Nom de la marque** : Waimia

**Pays** : France

**Catégorie principale** : Dans la liste, la plus proche de « conseil en informatique »

**Site web de la marque** : https://waimia.com

**Propriété** : La marque vous appartient

**Logo (carré, 1024 x 1024 au moins)** : waimia-logo-carre-1024.png

**Preuve 1** : Validation de domaine : l'enregistrement TXT affiché par Apple, à ajouter chez Vercel

**Preuve 2** : Justificatif d'immatriculation à la TVA (numéro FR07 890 426 307)

### 10. Akigora (profil d'expert)

Page : <https://app.akigora.com/> · environ 10 minutes

- Akigora porte déjà les formations de Waimia : le profil est sans doute à mettre à jour, pas à créer. S'il n'existe pas, l'[inscription](https://app.akigora.com/auth/register) est gratuite. Les champs ne se voient qu'une fois connecté ; voici les textes.
- Akigora prend une commission sur les missions : 17 à 30 % selon sa [page](https://www.akigora.com/freelance-expert), 17 % pour le portage d'une formation.

**Titre** : Ingénieur en systèmes IA : Claude, agents et automatisations n8n

**Présentation**

```text
J'ai créé mon entreprise en 2020 et la marque Waimia, une agence IA, en 2024. Je construis des agents IA et des automatisations pour des TPE et PME, et je forme leurs équipes à s'en servir. Mes sessions partent de vos propres tâches : chacun repart avec un projet réglé sur son travail. J'ai déjà animé deux sessions de groupe de vingt personnes, et je forme une personne à chaque livraison de projet.
```

**Compétences**

```text
Claude ; Claude Code ; agents IA ; skills ; MCP ; n8n ; Make ; automatisation ; règles d'usage de l'IA en entreprise
```

**Formation 1**

```text
Formation Claude et agents IA, format de 10 heures : 2 000 € HT la session, huit personnes au plus
```

**Formation 2**

```text
Formation Claude et agents IA, format de 20 heures : 4 000 € HT la session, huit personnes au plus
```

**Lieux** : Bordeaux et Gironde sur place ; partout en France à distance

### 11. Bibliothèque de modèles n8n

Page : <https://creators.n8n.io/register> · environ 75 minutes

- L'annuaire des partenaires d'n8n n'est pas ouvert à la France aujourd'hui (voir plus bas), sa bibliothèque de modèles l'est. Un auteur y a une page publique, avec sa présentation et un lien ([exemple](https://n8n.io/creators/agentstudio/)).
- **Un montage reste à faire.** Le fichier à envoyer est [celui des factures fournisseurs](https://waimia.com/ressources/templates-n8n) ; n8n demande une note jaune de 100 à 300 mots, des notes blanches par section, des nœuds nommés, puis un essai complet après import ([règles](https://docs.n8n.io/contribute/create-templates/submission-guidelines)). Les textes sont ci-dessous, en anglais.
- Un modèle à la fois au début. Après trois modèles acceptés, l'auteur est vérifié ([marche à suivre](https://docs.n8n.io/contribute/create-templates)).

**Creator name** : Simon Beros, Waimia

**Bio**

```text
I run Waimia, a one-person AI agency in Bordeaux, France. I build n8n automations and Claude agents for small French companies. Ten free workflows, with notes in French, are on my website.
```

**Link** : https://waimia.com/ressources/templates-n8n

**Main note (yellow)**

```text
### How it works
This workflow helps small businesses log supplier invoices without retyping them. It watches a Gmail inbox for unread emails with a PDF attached and extracts the text of the first PDF. Claude then returns the supplier, company number (SIREN), invoice number, date, net amount, VAT, total and IBAN. It is told to leave a field empty rather than guess.

A Code node checks the result. Net plus VAT must equal the total, the SIREN must pass its check digit, and the invoice number must be present. Each invoice becomes one row in Google Sheets, marked "à valider" (ready to approve) or "à vérifier" (needs a check), with the reason. Nothing is paid and nobody is emailed.

### Setup
1. Connect your Gmail and Google Sheets credentials.
2. Create a Header Auth credential (header name x-api-key, value: your Anthropic API key) and select it in the Claude node.
3. Create a Google Sheet with a tab named "Factures fournisseurs" and paste its ID in the last node. The columns are created on the first run.
4. Send yourself one real PDF invoice, then a scanned one. The scan must be marked "à vérifier".

### Customization
Add a Gmail label to the trigger if suppliers write to a shared inbox. The workflow does not detect duplicates: the same invoice sent twice creates two rows.
```

**Section note 1 (white)**

```text
## Receive the invoice
Only unread emails with a PDF attached start the workflow. If an email holds several PDFs, only the first one is read, and the row says so.
```

**Section note 2 (white)**

```text
## Read it with Claude
Claude answers in JSON and leaves missing fields empty. A cut-off, refused or empty answer is never used: the row gives the reason.
```

**Section note 3 (white)**

```text
## Check before anyone pays
Totals, SIREN check digit and invoice number are tested. One doubt is enough to send the row to a person.
```

## Les annuaires de partenaires, contrôlés à la source

| Programme | Ouvert à Waimia ? | Condition publiée |
| --- | --- | --- |
| [Partenaires experts n8n](https://n8n.io/expert-partners/) | Non | Pilote fermé, avec liste d'attente. Trois clients n8n actifs au moins, et une activité au Royaume-Uni, en Irlande, en Europe du Nord ou en Amérique du Nord |
| [Partenaires de services Claude](https://www.anthropic.com/news/services-track-partner-hub) | Non | L'entrée engage à certifier dix personnes. L'[annuaire public](https://partnerhub.claude.com/directory) commence au niveau Select : dix certifiés, deux clients en production, une référence publique |
| [Partenaires solutions de Make](https://www.make.com/en/solution-partners) | Pas tout de suite | Gratuit, dès un expert, mais après une formation, des certifications et des clients Make. Jusqu'à deux mois. Page connue par une copie d'août 2025 |

La bibliothèque de modèles n8n, elle, est ouverte à tous : c'est la dernière fiche ci-dessus.

## Ce qu'on ne prend pas

Premium et mises en avant de La Fabrique du Net, Sortlist+, Verified et Growth de Cofounderbase, référencement prioritaire de PagesJaunes, annuaire de Comparateur-IA. Pas non plus les annuaires faits pour donner des liens : Google range les « annuaires de qualité médiocre » parmi les [liens toxiques](https://developers.google.com/search/docs/essentials/spam-policies?hl=fr).

## Suivi

| N° | Annuaire | Fait le | Adresse de la fiche |
| --- | --- | --- | --- |
| 1 | Entreprise.ai | | |
| 2 | La Fabrique du Net | | |
| 3 | Google | | https://share.google/nmlHLC5wQak9TWRPl |
| 4 | France Num | | https://www.francenum.gouv.fr/activateurs/beros-simon |
| 5 | Cofounderbase | | https://www.cofounderbase.com/agency/waimia-com/ |
| 6 | Bing Places | | |
| 7 | PagesJaunes | | |
| 8 | Sortlist | | |
| 9 | Apple Business | | |
| 10 | Akigora | | |
| 11 | Modèles n8n | | |
