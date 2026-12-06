# G5 · Plan de trois contenus invités

Brouillon pour Simon. Rien n'est proposé ni publié. Les trois sujets sont écrits pour être signés par Simon Beros, avec les seuls faits qu'il peut défendre.

Tâche : G5 du lot G (rapport du pack, chap. 11.2, rang 7). Cadence du rapport : 2 à 3 contenus invités par trimestre, environ 4 heures chacun, coût nul. Médias visés : tribune Maddyness, « Avis d'expert » du Journal du Net, Les Echos Solutions, blogs d'éditeurs comme Pennylane, Qonto, HubSpot FR et Malt. Angles cités par le rapport : « facture électronique et IA », « coût réel d'un agent IA » (RC:1685). Budget : 2 à 3 contenus invités font partie des 300 à 600 € sur 6 mois (RC:307, D5).

## Règles de ce plan

- Chaque chiffre vient d'un cas de `src/content/cases/`, de `src/data/pricing.ts` ou du rapport, avec sa ligne dans le tableau de chaque sujet. Aucun chiffre vécu inventé : où une anecdote manque, l'emplacement reste entre crochets pour Simon (règle de `docs/seo/ROUTINE.md:346`).
- Les résultats web de nos cas (PageSpeed, trafic, abonnés) ne servent jamais de preuve d'un résultat d'IA. Brow.X est « en cours », sans mesure ; Balzeo écrit « volet IA non mesuré » (`balzeo.json:5`, `:24`).
- Médias cibles : ceux que nomme le rapport. Leur politique de contributions n'a pas été lue : elle est à vérifier avant d'écrire, car certains blogs d'éditeurs n'acceptent pas de tribunes. Question 1.
- Aucune adresse de rédaction n'est dans les sources.

## Sujet 1 · Ce que coûte réellement un agent IA dans une PME

**Titre de travail** : « Combien coûte un agent IA en PME ? Les lignes de la facture, dans l'ordre »

**Média cible** : Journal du Net, « Avis d'expert » (RC:1685). Alternatives du rapport : Les Echos Solutions, Maddyness (tribune). Raison : le rapport relève que la requête « combien coûte un agent IA pour une PME » est dominée par des pages qui affichent le coût en clair, et que Waimia n'y est pas cité, avec la précision que « sans autorité, la précision ne suffit pas » (RC:3794, RC:3793). Un lien depuis un média à forte autorité attaque ce plafond.

**Angle** : une réponse franche. On ne facture pas « un agent », on facture dans cet ordre : un cadrage, un premier système en production, puis la maintenance. Le texte nomme ce qui fait déraper une facture (commencer par la tâche la plus impressionnante, pas la plus répétitive) et dit à qui on déconseille un agent : à la PME qui n'a pas encore décrit ses tâches.

**Plan en cinq temps**

1. La réponse en trois phrases, utilisable seule : fourchettes publiées par Waimia et ce qu'elles couvrent.
2. L'ordre de la facture : audit, sprint de cadrage, pilote, maintenance, avec les prix.
3. Le coût caché : l'usage en tokens, qui n'est pas dans les forfaits. `[chiffre à sourcer dans le guide combien-coute-un-agent-ia-pme, qui a une section « coût d'usage en tokens », RC:1163 ; aucun chiffre repris ici sans lecture]`
4. Ce qui doit rester humain : la validation avant envoi. Exemple réel, à décrire sans chiffre : l'agent de service après-vente de Brow.X prépare les réponses, une personne valide chacune (`brow-x-professionnel.json:30`). Mission en cours : le dire.
5. Quand ne pas lancer un agent. `[exemple vécu à ajouter par Simon]`

**Chiffres, avec leur source**

| Chiffre | Source |
| --- | --- |
| Audit gratuit, 45 minutes | `src/data/pages/tarifs.json:29`, `pricing.ts:31` |
| Sprint de cadrage : 999 € HT, 10 heures, prix fixe | `pricing.ts:288`, `:289`, `tarifs.json:29` |
| Pilote à partir de 2 000 € HT (grille indicative de 2 000 à 10 000 € HT, puis sur-mesure) | `pricing.ts:28`, `:292`, `:34` à `:70` |
| Maintenance : 99, 249 ou 449 € HT par mois | `pricing.ts:112` |
| Régie : 99 € HT de l'heure | `pricing.ts:109` |

Les montants du pilote sont des prix d'entrée indicatifs, cadrés au diagnostic gratuit (`pricing.ts:8`). Le texte doit le dire.

**Pitch en quatre phrases pour la rédaction**

> Je dirige Waimia, studio IA à Bordeaux. Je propose une tribune qui répond à une question que se posent les dirigeants de PME : combien coûte un agent IA, ligne par ligne. Mes tarifs sont publiés sur waimia.com/tarifs et je détaille ce qui fait varier la facture, avec un cas réel d'agent de service après-vente où chaque réponse est validée par une personne. Le texte fait 800 à 1 000 mots, avec une réponse tenable seule en tête.

**Lien visé** : `/services/agents-ia`, ancre « agents IA pour entreprise » ou « agent IA sur mesure » (RC:1697, 10 % des liens). Page à citer dans le texte : le guide « Combien coûte un agent IA en PME » sur waimia.com/ressources/guides/combien-coute-un-agent-ia-pme et la page `/tarifs`. Longueur et format : selon le média.

## Sujet 2 · Facture électronique : ce que l'IA peut faire de vos factures reçues, et ce qu'elle ne doit pas faire

**Titre de travail** : « Facture électronique : ce qu'une PME peut automatiser dès maintenant »

**Média cible** : blog de Pennylane ou de Qonto (RC:1685) ; alternatives du rapport : Maddyness (tribune), Les Echos Solutions. Raison : l'angle intéresse toute PME qui reçoit des factures fournisseurs, le public de ces éditeurs. Le rapport classe ce sujet premier des « IA × domaine » : « Sujet de fond pour toutes les PME, déjà amorcé » (RC:1529). Attention : un blog d'éditeur voudra que le texte serve son produit. Prévoir une version neutre pour un média généraliste.

**Angle** : démonter l'idée que « l'IA règle la facture électronique ». La réforme impose un calendrier ; l'IA aide pour le tri, le rapprochement et la relance, pas pour la conformité. Cadre juridique renvoyé aux sources officielles.

**Plan en cinq temps**

1. Le calendrier, en deux dates, sourcées sur l'administration. Réception obligatoire pour toutes les entreprises à partir du 1er septembre 2026 ; émission pour les PME et TPE en septembre 2027. **Le rapport demande de revérifier ce calendrier sur impots.gouv.fr avant publication** (RC:1529) : le faire, et citer la page officielle dans le texte.
2. Ce que l'IA peut faire de ces factures reçues : classer, extraire les champs, rapprocher d'un bon de commande, relancer une pièce manquante.
3. Ce qu'elle ne doit pas faire seule : valider un paiement. La personne décide.
4. Les outils du marché et le sur-mesure : le guide de Waimia compare Pennylane, Qonto, Dext, Libeo et le sur-mesure (RC:1319). Dans un texte pour le blog d'un de ces éditeurs, ne pas comparer.
5. Par quoi commencer lundi. `[exemple vécu à ajouter par Simon ; sans exemple réel, raisonner : « si votre facturation passe par trois outils, la panne viendra de la jointure »]`

**Chiffres, avec leur source**

| Chiffre | Source |
| --- | --- |
| Réception obligatoire depuis le 1er septembre 2026, pour toutes les entreprises | RC:1529, à revérifier sur impots.gouv.fr avant publication |
| Émission pour les PME et TPE en septembre 2027 | RC:1529, même réserve |
| Demande de recherche : « c'est quoi la facture électronique » 590 par mois, « qu'est-ce que la facturation électronique » 390 | RC:7035, volumes Ahrefs, pour justifier le sujet auprès de la rédaction, pas pour le corps du texte |

Aucun chiffre de résultat de Waimia sur ce sujet : aucun cas publié ne porte sur la facture électronique, et le texte n'en invente pas.

**Pitch en quatre phrases**

> Je dirige Waimia, studio IA à Bordeaux. Depuis le 1er septembre 2026, toute entreprise doit pouvoir recevoir des factures électroniques, et les PME devront en émettre en septembre 2027 `[dates à revérifier sur impots.gouv.fr avant l'envoi]`. Je propose un texte pratique : ce que l'IA automatise dans le traitement des factures reçues, ce qui doit rester sous contrôle humain, et par quoi commencer. Je peux l'adapter à votre ligne éditoriale.

**Lien visé** : `/ressources/guides/automatisation-factures-fournisseurs-pme` (guide existant, RC:1319), ou `/services/automatisations`. Ancre naturelle, pas d'ancre à mot-clé forcée (RC:1703, ressources 5 %).

## Sujet 3 · Être cité par ChatGPT, Claude et Perplexity : ce que nous avons mesuré sur nous-mêmes

**Titre de travail** : « Être cité par les IA : nous avons testé sur notre propre site »

**Média cible** : Maddyness, tribune (RC:1685) ; alternatives du rapport : FrenchWeb, Brief IA, Les Pépites Tech (RC:7228 : médias tech et startups à contacter avec une tribune ou une étude chiffrée). Raison : un texte de retour d'expérience chiffré, que les journalistes et les IA citent (RC:1564 : « les journalistes et les LLM citent des chiffres originaux »).

**Condition de publication** : ne pas publier avant deux ou trois relevés mensuels (`g3-geo-tracking-mode-emploi.md`). Le rapport l'exige pour la page GEO de Waimia (« ne publier que des résultats réels », RC:1662) : la même règle vaut pour une tribune. Si Simon veut aller plus vite, le seul chiffre disponible aujourd'hui est la base du 30/11 (ci-dessous), à présenter comme un point de départ.

**Angle** : une agence qui vend du GEO montre sa propre courbe. Le texte raconte ce que la mesure montre sans promettre de résultat : les moteurs citent d'abord les listicles et les pages qui affichent un prix ; une page précise ne suffit pas sans autorité.

**Plan en cinq temps**

1. La méthode : 20 requêtes fixes, 5 moteurs, un relevé le 1er de chaque mois.
2. Ce que montre la base du 30/11 sur 11 requêtes du Mode IA de Google.
3. Qui est cité à la place, et pourquoi.
4. Ce qu'on a changé sur le site et ce qui n'a pas bougé. `[à écrire après les relevés, sans extrapoler]`
5. Ce que nous ne savons pas encore. Le dire en conseil au lecteur, sans section dédiée.

**Chiffres, avec leur source**

| Chiffre | Source |
| --- | --- |
| Waimia cité sur 1 requête sur 11 dans le Mode IA de Google, le 30/11 (celle de l'intégration de Claude en PME) | RC:3586, RC:3780 |
| koino cité sur 3 requêtes, impli sur 2 | RC:3793 |
| Les pages qui affichent le prix ou le coût sont citées en priorité | RC:3793 |
| YouTube cité sur 4 requêtes sur 11 | RC:3795 |
| Profil de liens : DR 9, environ 3 domaines référents réels | RC:1671, RC:3015 |
| 20 requêtes, 5 moteurs, relevé le 1er du mois | RC:1633 |

Le texte ne dit pas que le GEO « fonctionne » : une citation sur onze, sur un seul moteur, ne le prouve pas.

**Pitch en quatre phrases**

> Je dirige Waimia, studio IA à Bordeaux, et nous vendons de la visibilité dans les réponses de ChatGPT, Claude et Perplexity. Plutôt que de promettre, nous mesurons sur notre propre site : 20 requêtes, 5 moteurs, un relevé par mois. Je propose de partager la méthode et les résultats réels, y compris ce qui ne marche pas. `[à envoyer après deux ou trois relevés]`

**Lien visé** : `/services/referencement-ia` (RC:1659), ancre « être cité par ChatGPT, Claude et Perplexity ». La page de service n'existe pas encore dans `src/content/services` au 06/12/2026 (le dossier contient `seo-geo-contenu`, que la décision D2 reformule en `referencement-ia`, RC:304) : ne pas envoyer le pitch avant sa mise en ligne, sinon viser l'accueil avec une ancre de marque.

## Calendrier

| Ordre | Sujet | Quand | Pourquoi |
| --- | --- | --- | --- |
| 1 | Coût réel d'un agent IA | À écrire en premier | Tous ses chiffres existent déjà dans `pricing.ts`, le guide de Waimia est publié |
| 2 | Facture électronique et IA | Après la revérification des dates sur impots.gouv.fr | La rentrée de septembre est passée (RC:1554 place la facture électronique en septembre) ; le sujet reste de fond pour 2027 |
| 3 | Être cité par les IA | Après deux ou trois relevés GEO | Dépend de la mesure, pas du temps de rédaction |

Rythme du rapport : 2 à 3 contenus par trimestre, 4 heures chacun (RC:1685). Les trois sujets rentrent dans un trimestre si l'ordre 3 attend ses relevés.

## Questions pour Simon

1. Quelles sont les politiques de contribution de Maddyness, du Journal du Net, des Echos Solutions, de Pennylane, de Qonto, de HubSpot FR et de Malt, et quelles adresses de rédaction ? Rien dans les sources.
2. Le cas publié de Brow.X peut-il être cité dans une tribune, avec nom ? `[accord à obtenir]` Sinon : « une boutique Shopify de Montpellier », sans nom. À confirmer.
3. Souhaitez-vous Qonto ou Pennylane pour le sujet 2, sachant qu'un blog d'éditeur attend un texte qui sert son produit ? Une tribune neutre dans un média généraliste est l'autre branche.
4. Peut-on lire le guide `combien-coute-un-agent-ia-pme` pour y prendre un chiffre sourcé sur le coût en tokens ? Je ne l'ai pas fait : aucun chiffre de tokens n'est repris dans ce plan.
5. Date de publication des relevés GEO : à partir de quand cite-t-on la courbe ?

## Sources

`RC` = `/private/tmp/claude-501/-Users-simonberos-waimia-web/5a527c91-c31e-409b-a9f5-d80bd831a808/scratchpad/pack-dl/rapport-complet.md`.

- Rang 7, médias et angles, 4 heures par contenu : RC:1685. Budget D5 : RC:307. Médias tech, tribunes et études chiffrées : RC:7228. Facture électronique, calendrier et réserve : RC:1529. Guide des factures fournisseurs, outils comparés : RC:1319. Volumes de recherche : RC:7035. Agent IA, coût en tokens : RC:1163. Mesure du 30/11 : RC:3586, RC:3780, RC:3793 à RC:3795, RC:3794. Profil de liens : RC:1671, RC:3015. Protocole GEO : RC:1633. Page GEO, résultats réels : RC:1659, RC:1662. Chiffres originaux : RC:1564. Cibles de liens : RC:1697, RC:1703. Saisonnalité : RC:1554.
- Prix : `src/data/pricing.ts:8`, `:28`, `:31`, `:34` à `:70`, `:109`, `:112`, `:288`, `:289`, `:292`. Audit : `src/data/pages/tarifs.json:29`.
- Cas : `src/content/cases/brow-x-professionnel.json:30`, `balzeo.json:5`, `:24`.
- Règle sur les anecdotes à compléter : `docs/seo/ROUTINE.md:346`.
