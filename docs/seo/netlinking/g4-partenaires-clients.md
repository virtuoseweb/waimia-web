# G4 · Partenaires et clients à solliciter pour un lien

Brouillon pour Simon. Rien n'est envoyé : aucun contact, aucune adresse, aucun accord n'est dans les sources. Les noms de personnes sont des emplacements, sauf un (Fabrice Bertrand, voir plus bas).

Tâche : G4 du lot G (rapport du pack, chap. 11.2, rang 3). Objectif du rang 3 : 5 à 8 liens, environ 2 heures, coût nul (RC:1681). Le lien demandé est une mention « réalisé par Waimia » ou un témoignage croisé.

## Pourquoi ces liens

Le profil de liens de waimia.com compte environ 3 domaines référents réels (RC:3015). Dans les résultats de recherche « agence ia », les petits acteurs du top 10 en ont 2 à 5 (RC:1671). Un lien d'un client ou d'un partenaire réel est le plus simple à obtenir, et un client satisfait, cité sur sa propre page, est aussi un signal de confiance.

## La liste

Seuls les huit noms du rang 3 (RC:1681) et les cas publiés de `src/content/cases/` figurent ici. Les trois cas internes (prototypes, VirtuoseOS, Waimia OS) sont exclus : ce ne sont pas des clients.

| Ordre | Cible | Nature | Ce qu'on lui demande | Page de Waimia visée | Statut |
| --- | --- | --- | --- | --- | --- |
| 1 | Akigora | Organisme de formation, qui porte les formations de Waimia sous Qualiopi | Une page formateur ou partenaires qui présente Waimia, avec un lien. Une page événement quand Waimia intervient | `/formations`, ancre « formation IA en entreprise » ou « formation Claude Code » | À contacter |
| 2 | Inbound Value | Agence partenaire. Cas réalisé : serveur MCP pour des sites hub de preuve sociale | Mention « réalisé par Waimia » ou page partenaires | Accueil, ancre « Waimia » ou « studio IA Waimia » | À contacter |
| 3 | Balzeo | Client. Cas réalisé : migration WordPress en 8 semaines. Un lien de site existe déjà | Transformer le lien sitewide en lien contextuel, dans une phrase qui décrit la mission | Accueil, ancre « Waimia » | À contacter |
| 4 | Amploi | Client. Cas réalisé : site Astro en 6 semaines, demandes dans HubSpot, skills Claude | Mention « site réalisé par Waimia » ou témoignage | Accueil, ancre « agence IA Waimia » | À contacter |
| 5 | Les Carnets de Montpellier | Client. Cas réalisé : site WordPress, agent IA sur Notion, base de connaissance sur Drive. Contact nommé dans le cas : Fabrice Bertrand | Retarget des liens vers Waimia (ils pointent aujourd'hui vers VirtuoseWeb), ou nouvelle mention contextuelle | Accueil | À contacter |
| 6 | Desangles Peinture | Client. Cas : SEO local, de la page 6 à la page 1 de Google ; volet IA en cours | Mention « site réalisé par Waimia » | Accueil | À contacter. URL du site : non trouvée dans les sources |
| 7 | Babel Community | Communauté (30 membres et plus selon le rapport) | Une page membre ou partenaire, et une intervention, qui donne une page événement avec lien | Accueil, ou `/formations` pour une intervention | À contacter. Nature exacte à confirmer (question 3) |
| 8 | Brow.X Professionnel | Client. Cas en cours : agent IA de SAV avec validation humaine | Plus tard : demander le lien une fois la mission livrée et mesurée | Accueil | Plus tard. Le cas dit « en cours », sans mesure publiée |

Ordre proposé : d'abord ceux qui ont une mission terminée et un lien facile à poser (Inbound Value, Balzeo, Amploi, Les Carnets), puis Akigora (le lien le plus utile pour les formations), puis Babel et Desangles.

**Autres cas publiés, hors rang 3 du rapport** (à décider par Simon, aucun n'est dans la liste du rapport) :

| Cible | Cas | Remarque |
| --- | --- | --- |
| Sprinkable et Airess | Site du groupe Sprinkable et blog d'Airess sous WordPress, réalisé. Aucun chiffre publié | Lien « réalisé par » possible, mais métier éloigné de l'IA : l'ancre ne doit pas promettre une expertise sectorielle |
| Isabelle Diaz | Naturopathe : site administrable depuis un chatbot, agents Claude. En cours | Plus tard, comme Brow.X |

## Où pointer, avec quelle ancre

Le rapport répartit les liens entrants ainsi : 40 % vers l'accueil (ancres « Waimia », « waimia.com », « Waimia studio IA », « agence IA Waimia »), 10 % vers `/formations` (« formation IA en entreprise », « formation Claude Code »), le reste vers les pages de service (RC:1696 à :1703). Pour un « réalisé par », l'accueil est la bonne cible. Une ancre de marque convient mieux qu'une ancre à mot-clé chez un client : la phrase doit rester naturelle.

## L'e-mail type

Un seul gabarit, avec des blocs à garder ou à retirer selon le destinataire. Expéditeur : `contact@virtuoseweb.fr`, adresse publique du site (`src/site.config.ts:23`). Aucune adresse `@waimia.com` : le domaine n'a pas de MX (`dig +short MX waimia.com` vide le 06/12/2026 ; `backlinks-annuaires.md:81`).

**À** : `[adresse du contact]`
**Objet** : Un lien vers Waimia sur votre site : une phrase suffit

Bonjour `[prénom]`,

`[Bloc client réalisé]` Nous avons travaillé ensemble sur `[nom de la mission, avec les mots du cas publié : par exemple « votre site Astro livré en 6 semaines »]`. La mission est décrite sur `[URL du cas sur waimia.com/cas-clients/...]` : relisez-la, et dites-moi si une ligne ne vous convient pas, je la corrige.

`[Bloc partenaire]` Nous travaillons ensemble sur `[formations / projets communs]`. Je construis la visibilité de Waimia en ligne, et un lien d'un client ou d'un partenaire réel y contribue.

Je vous propose deux gestes, au choix, sans que l'un dépende de l'autre :

1. Une mention en pied de site ou sur votre page partenaires : « `[Site / Mission]` réalisé par Waimia, studio IA à Bordeaux », avec un lien vers waimia.com.
2. Deux ou trois phrases de votre part sur la mission, à publier où vous voulez. Je ne les écris pas à votre place : si vous préférez, je vous envoie des questions et vous répondez en vos mots.

`[Bloc facultatif]` Si vous voulez bien, un avis Google sur la fiche de Waimia m'aiderait aussi `[lien de la fiche, après vérification]`.

`[Si le cas publié contient un lien vers le site du client : « En échange, la page de la mission sur waimia.com renvoie déjà vers votre site. »]` Sinon, supprimer la phrase : seuls Balzeo, Amploi et Les Carnets de Montpellier (`showcase.url`) et Sprinkable et Airess (liste de sources) ont ce lien dans leur cas.

Merci du temps que vous y consacrerez, même pour dire non.

Simon Beros, Waimia · contact@virtuoseweb.fr · +33 6 20 61 56 93

## Suivi

Chaque lien obtenu s'inscrit dans `docs/seo/journal.md` : domaine, page cible, ancre, date. Contrôle mensuel dans Ahrefs : domaines référents réels, filtre « non spam », DR supérieur à 0 et trafic supérieur à 0 (RC:1711). Objectif à 90 jours : 25 domaines référents réels, dont au moins 10 en dofollow vers des pages piliers (RC:1673). Le rang 3 en apporte au mieux 5 à 8 (RC:1681).

## Questions pour Simon

1. Qui est le contact de chaque cible, et par quel canal ? Aucune adresse ni aucun nom (sauf Fabrice Bertrand pour Les Carnets) dans les sources.
2. Chaque client accepte-t-il d'être cité et lié ? Un lien « réalisé par » est un geste de leur part, pas de la nôtre.
3. Qu'est-ce que Babel Community, exactement : une communauté d'entrepreneurs, une association ? Le rapport la cite sans la décrire (RC:1681, RC:3031, RC:3377).
4. Quelle est l'URL du site de Desangles Peinture ? Elle n'est pas dans le cas publié.
5. Les liens actuels de Balzeo et des Carnets de Montpellier : vers quelle URL pointent-ils aujourd'hui ? Le rapport donne le lien de Balzeo comme existant (RC:3015) et ceux des Carnets comme historiques de VirtuoseWeb (RC:3021), sans l'URL cible. À lire sur chaque site avant d'écrire.
6. La redirection 301 de VirtuoseWeb (étape 3 de la fusion, RC:3021) est-elle faite ? Si oui, le retarget des Carnets perd son urgence.
7. Brow.X : dans combien de temps la mission sera-t-elle livrée et mesurée ? Le cas publié dit « en cours » (`brow-x-professionnel.json:30`).

## Sources

`RC` = `/private/tmp/claude-501/-Users-simonberos-waimia-web/5a527c91-c31e-409b-a9f5-d80bd831a808/scratchpad/pack-dl/rapport-complet.md`.

- Rang 3 : liste, effort, coût, forme du lien : RC:1681. Tableau des cibles et ancres : RC:1692 à RC:1703. Objectif de 25 domaines : RC:1673. Suivi mensuel : RC:1711. Profil de liens actuel : RC:3015. Liens historiques de VirtuoseWeb et 301 : RC:3021. Baromètre et Babel Community : RC:3031. Interventions : RC:3377.
- Cas : `src/content/cases/inbound-value.json:34`, `balzeo.json:24`, `balzeo.json:39` (site), `amploi.json:26`, `les-carnets-de-montpellier.json:25`, `:40` (site), `:72` (Fabrice Bertrand), `desangles-peinture.json:24`, `brow-x-professionnel.json:30`, `sprinkable-airess.json:41`, `isabelle-diaz-naturopathe.json:24`. Cas internes exclus : `prototypes-internes.json`, `virtuoseos.json`, `waimia-os.json`.
- Formations via Akigora : RC:1738 et `docs/seo/ROUTINE.md:305`.
- Coordonnées : `src/site.config.ts:23`, `:27`.
