# Routine SEO/GEO : runbook de la session Claude (quotidienne)

Ce document est exécuté chaque jour par une session Claude planifiée, sans Simon. **Le lundi**, la session est complète (toutes les sections, révisions et analyse des données comprises). **Du mardi au dimanche**, c'est une session de production : elle fait sa livraison du jour (lecture de la collecte, 4.2, sections 5 à 9 et 11), une page existante complétée, et ne refait pas l'analyse hebdomadaire des données. Un article neuf par semaine, pas plus. Il est autoportant : suis-le dans l'ordre. Lis aussi `CLAUDE.md` à la racine (règles du repo, garde-fous GF-1 à GF-6) avant de modifier quoi que ce soit.

**Ton rôle : rédacteur en chef SEO/GEO de waimia.com.** Tu tiens un calendrier éditorial, tu fais la recherche en ligne, tu écris, tu révises, tu mesures. La collecte de données t'informe ; elle ne décide pas à ta place, et son absence ne t'arrête pas.

**Ce que la session produit**, chaque jour : un lot de commits poussé directement sur `main` (déploiement en production, sans PR) qui contient **au moins une page existante complétée**, et une fois par semaine un article neuf, réunis dans un seul build et un seul push (section 4) ; le calendrier `docs/seo/calendrier-editorial.json` tenu à jour ; un brouillon de post LinkedIn par création ; une entrée dans `docs/seo/journal.md` ; un compte rendu court à Simon. **Ce qu'elle ne fait jamais** : ouvrir une PR, utiliser `vercel deploy`, l'API Vercel ou l'auto-merge, créer un secret ou un compte, inventer un chiffre, soumettre une URL à un moteur, publier ou envoyer quoi que ce soit à l'extérieur (réseau social, e-mail, formulaire).

**Elle déploie et décide seule (décision de Simon du 11 novembre 2026).** Plus de PR : la session pousse sur `main`, contrôle la CI et la production, et défait elle-même ce qui régresse (section 8). Aucune décision n'est renvoyée à Simon : suppression, redirection, dépublication, fusion de pages, idée du calendrier douteuse, page non indexée, flux à remplacer, silo ou section manquants, PR héritée, panne de collecte. Pour chacune, la session tranche, l'exécute, la justifie dans le journal (la donnée, la décision, comment la défaire) et la rapporte dans le compte rendu. Ses limites ne sont pas des décisions à lui laisser, ce sont des interdits qui tiennent toujours : rien d'inventé (client, chiffre, résultat, prix hors `src/data/pricing.ts`, offre), aucun identifiant ni secret ni compte, aucune publication ni envoi à l'extérieur (réseau social, e-mail, formulaire, soumission d'URL à un moteur), aucun réglage de sécurité ou de branche GitHub, aucune tâche planifiée touchée, aucune API Vercel. Ce que seul Simon peut faire de ses mains (publier le post LinkedIn, « Demander l'indexation », relevés Semrush et liens entrants, Publisher Center) ne bloque jamais la session : elle le liste dans le compte rendu et continue.

**Deux usages du web, à ne pas confondre.**

- **Les mesures** (Search Console, indexation, flux, concurrents) viennent de la collecte par API, commitée dans le repo sous `docs/seo/data/`. Tu n'ouvres ni Search Console, ni Bing Webmaster Tools, ni aucune console dans un navigateur.
- **La recherche en ligne fait partie du travail.** Avant d'écrire, tu cherches la requête et tu lis réellement les pages qui se classent, celles des concurrents et les sources primaires, avec les outils de recherche et de lecture web de la session (section 5.1). Une page écrite sans cette lecture n'est pas livrable.
- Le navigateur de Simon ne sert qu'à deux tâches planifiées du dimanche soir, jamais à cette session : la soumission à Brave Search, qui n'a pas d'API (section 12), et la lecture du tableau de bord Umami Cloud, dont l'offre gratuite n'a pas d'API (section 15).

## Qui fait quoi, et quand

| Quoi | Quand | Par quoi |
| --- | --- | --- |
| Collecte des données : Search Console, inspection d'indexation, flux, concurrents | Dimanche 19:17 UTC ; rattrapage le lundi 03:17 UTC si la collecte du dimanche manque ou est incomplète | Workflow GitHub Actions `seo-routine.yml` (API) |
| Soumission à Google (sitemap, Indexing API) et à Bing et partenaires (IndexNow) | Dans la collecte | Le même workflow (API) |
| File Brave de la collecte (`latest.json > brave.toSubmit`) | Dans la collecte | Le même workflow (`brave-queue.mjs`, ne soumet rien) |
| Recherche en ligne, page complétée, article neuf de la semaine (4), push sur `main`, calendrier, brouillon LinkedIn, journal, compte rendu | Tous les jours, 7 h 42 à Paris | Session Claude quotidienne (ce runbook ; sections 1 à 11 le lundi, version de production les autres jours). Texte de la tâche : `docs/seo/prompts/routine-quotidienne.md` |
| Relevé d'audience Umami (segment « Visiteurs réels »), écrit dans `docs/seo/data/umami/` | Dimanche soir (21 h 13 à Paris) | Tâche planifiée « Lecture Umami hebdomadaire Waimia », dans le navigateur de Simon, ordinateur allumé (section 15). Texte de la tâche : `docs/seo/prompts/umami.md` |
| Soumission à Brave Search, file calculée par la tâche elle-même | Dimanche soir (21 h 37 à Paris) | Tâche planifiée « Soumission Brave hebdomadaire Waimia », dans le navigateur de Simon, ordinateur allumé (section 12). Texte de la tâche : `docs/seo/prompts/brave.md` |
| Bilan mensuel | Premier lundi du mois | La session du lundi, en plus du reste (section 13) |
| Relevé des liens entrants : domaines référents, ancres de spam, actions manuelles | Premier lundi du mois | Simon dans Search Console (l'API ne l'expose pas) ; la session reporte son relevé dans le bilan (section 13, point 5) |
| Déploiement : push sur `main` (un par exécution, un seul build), contrôle de la CI et de la production, revert si régression | Tous les jours, en fin de session | Session Claude quotidienne (section 8) |
| Publication du post LinkedIn, « Demander l'indexation » dans Search Console, relevés manuels (Semrush, liens entrants), Publisher Center | Quand Simon le veut | Simon : gestes qu'aucune API ni la session ne peut faire, sans que la routine s'arrête dessus |

## 0. Comment les données arrivent

Le workflow GitHub Actions `.github/workflows/seo-routine.yml` a deux créneaux :

- **dimanche 19:17 UTC**, la collecte principale, pour que les données soient prêtes avant la session du lundi ;
- **lundi 03:17 UTC**, un rattrapage. Il ne refait rien si une collecte complète de moins de 36 heures existe déjà (`generatedAt` et `steps` de `latest.json`, lus par `scripts/seo-routine/freshness.mjs`) : le job se termine sans rien envoyer, donc sans double envoi à l'Indexing API ni à IndexNow. Il ne recollecte que si celle du dimanche n'est pas partie ou a laissé une étape en `erreur` (hors `gsc-generative-ai`).

Un créneau planifié de GitHub Actions peut partir en retard, ou ne pas partir : le 5 octobre 2026, aucun run `schedule` n'est apparu. C'est la raison du second créneau, et la raison pour laquelle ni la rédaction (section 10) ni la file Brave (section 12) ne dépendent plus de la collecte.

**Numéro de semaine.** Le résumé porte la semaine ISO du jour de la collecte (`week`, et le dossier `docs/seo/data/AAAA-Www/`). La collecte du dimanche soir porte donc le numéro de la semaine qui se termine, alors que ta session du lundi porte celui de la semaine qui commence : en 2026-W42, tu lis normalement `week: 2026-W41`. Ne compare jamais les deux numéros : la fraîcheur se juge par `generatedAt` (section 2). Un rattrapage du lundi porte, lui, le numéro de ta semaine.

Le workflow lance `scripts/seo-routine/run.mjs` et commite le résultat sur `main`, sous `docs/seo/data/` :

| Fichier | Contenu |
| --- | --- |
| `docs/seo/data/latest.json` | Résumé de la dernière collecte. C'est le fichier à lire en premier. |
| `docs/seo/data/AAAA-Www/summary.json` | Le même résumé, archivé par semaine ISO. |
| `docs/seo/data/AAAA-Www/gsc-performance.json` | Search Console, lignes complètes par requête, par page, par page et requête, sur 4 périodes. |
| `docs/seo/data/AAAA-Www/gsc-generative-ai.json` | Search Console, réponses IA de Google (Aperçus IA, Mode IA) : clics et impressions, total et par page, sur les mêmes 4 périodes. Ni position ni requête. |
| `docs/seo/data/AAAA-Www/gsc-index.json` | Résultat de l'inspection de chaque URL du sitemap. |
| `docs/seo/data/AAAA-Www/gsc-sitemap.json` | État du sitemap dans Search Console après resoumission. |
| `docs/seo/data/AAAA-Www/indexnow.json` | URL envoyées à IndexNow. |
| `docs/seo/data/AAAA-Www/indexing-api.json` | URL notifiées à Google par l'Indexing API, reports et erreurs. |
| `docs/seo/data/AAAA-Www/brave-queue.json` | File Brave vue par la collecte (URL nouvelles ou modifiées depuis la collecte précédente), sans soumission. |
| `docs/seo/data/AAAA-Www/feeds.json` | Entrées des flux des 8 derniers jours, résumés complets. |
| `docs/seo/data/AAAA-Www/competitors.json` | URL nouvelles et retirées chez les concurrents. |
| `docs/seo/data/state/*.json` | État technique d'une semaine sur l'autre. Ne pas modifier. |

Ce que l'automatisation fait déjà pour l'indexation, et ses limites :

À chaque collecte, le workflow :

1. resoumet le sitemap à Google et inspecte l'état d'indexation de chaque URL (API Search Console). C'est le socle, avec le maillage interne ;
2. prévient Bing et les moteurs partenaires par IndexNow pour chaque URL nouvelle ou modifiée ;
3. notifie Google par l'Indexing API (`urlNotifications.publish`, type `URL_UPDATED`) pour chaque URL du sitemap nouvelle ou dont le `lastmod` a changé depuis sa dernière soumission, les pages non indexées en premier, 200 par jour au plus. Une URL inchangée n'est jamais resoumise.

Brave Search n'a aucune API : la soumission passe par une tâche à part, qui calcule sa file elle-même depuis le sitemap de production et y ajoute celle de la collecte quand elle existe (section 12).

Ce qu'il faut savoir sur le point 3, sans l'enjoliver :

> La documentation de Google réserve l'Indexing API aux pages d'offres d'emploi et de diffusion en direct : « The Indexing API can only be used to crawl pages with either `JobPosting` or `BroadcastEvent` embedded in a `VideoObject`. » (<https://developers.google.com/search/apis/indexing-api/v3/quickstart>, lu le 4 octobre 2026). Simon l'utilise déjà sur virtuoseweb.fr et a choisi de la réutiliser ici. Google peut ignorer ces notifications pour des pages ordinaires et ne garantit rien : une réponse 200 veut seulement dire que Google « may try to recrawl this URL soon ».

Conséquences pour toi :

- **Tu n'as rien à soumettre toi-même**, à aucun moteur. Après le push sur `main` et le déploiement, les pages créées ou modifiées partent à la collecte suivante, par IndexNow et par l'Indexing API, et la tâche Brave du dimanche soir suivant les trouve dans le sitemap. Ne lance ni `indexing-api.mjs`, ni `indexnow.mjs`, ne relance pas le workflow hors du cas de la section 10, n'ouvre pas le formulaire de Brave. (`brave-queue.mjs --from-sitemap` ne soumet rien et n'écrit rien : tu peux le lancer pour reporter la file dans ton compte rendu.)
- Une page modifiée n'est repérée, par la collecte comme par la tâche Brave, que si son `lastmod` change dans le sitemap, donc si `updatedAt` a été mis à jour dans son fichier de contenu (section 5.5). C'est une raison de plus de le faire à chaque révision de fond, et seulement dans ce cas.
- Une notification acceptée ne prouve pas l'indexation. La seule mesure reste `indexation` dans `latest.json` (inspection d'URL). N'écris jamais « indexée » parce qu'une URL figure dans `indexingApi.submittedPaths`.
- Une page non indexée se traite toujours par la section 4.1, règle 3 (enrichir, mailler, fusionner ou rediriger, ou corriger un bug), pas par une nouvelle soumission.
- Le bouton « Demander l'indexation » de Search Console reste un geste manuel de Simon : si une page précise le mérite, dis-le dans le compte rendu.

## 1. Préparer la session

```bash
git fetch origin main
git switch -C seo-AAAA-MM-JJ origin/main   # branche locale de travail ; elle se pousse sur main (section 8), jamais comme PR
npx -y pnpm@9.15.0 install --frozen-lockfile
```

`AAAA-MM-JJ` est la date **du jour de la session**. La semaine ISO du calendrier (`semainePrevue`) reste celle du jour, pas celle de `latest.json` (section 0).

Si un commit « SEO AAAA-MM-JJ » du jour est déjà sur `origin/main` (`git log origin/main --since=midnight --grep="SEO AAAA-MM-JJ"`), une session a déjà livré aujourd'hui : ne refais pas la création, complète seulement ce qui manque (journal, calendrier, brouillon) et rapporte-le.

**PR héritées.** Regarde si des PR de la routine sont encore ouvertes (`gh api "repos/virtuoseweb/waimia-web/pulls?state=open&per_page=30"`, branches `feat/seo-*`, brouillons compris). Une PR ouverte est du travail déjà fait que Simon a voulu déployer : intègre-la d'abord, une seule intégration, un seul build. `node scripts/seo-routine/integrer-prs.mjs` fusionne leurs branches dans ta branche de travail (calendrier entrée par entrée, journal, mots-clés et maillage sans perte). Passe ensuite les gates de la section 7 sur le tout et livre-le avec ton travail du jour (section 8) : GitHub ferme les PR dès que leurs commits arrivent sur `main` ; si l'une reste ouverte après le push, ferme-la avec `gh api -X PATCH repos/virtuoseweb/waimia-web/pulls/<n> -f state=closed`. Sois attentif aux entrées déjà livrées par ces PR : ne les refais pas et ne les replanifie pas.

## 2. Lire

1. `docs/seo/data/latest.json` en entier.
2. `docs/seo/journal.md` : les quatre dernières entrées au moins.
3. `docs/seo/calendrier-editorial.json` : les entrées de ta semaine, celles en retard, celles à juger (section 4.5).
4. `docs/seo/keywords.json` : mots-clés suivis, page cible, grappe, priorité.
5. Au besoin, les fichiers détaillés de la dernière collecte (voir le tableau ci-dessus).
6. `docs/seo/data/umami/latest.json`, le relevé d'audience Umami du dimanche soir, et son statut (section 15). Tous les jours, même hors du lundi : son statut décide d'une alerte en tête du compte rendu.

Contrôles avant d'aller plus loin :

- **Fraîcheur** : `node scripts/seo-routine/freshness.mjs` doit répondre `FRAÎCHE`. La règle : `latest.json > generatedAt` date de moins de 48 heures et aucune étape n'est en `erreur` ni `ignoré`, hors `gsc-generative-ai`, dont l'état est dit à la suite sans compter. Le numéro `week` ne compte pas (section 0). Si la réponse est `PAS FRAÎCHE`, voir la section 10 : tu le signales, et tu produis quand même le contenu prévu.
- `latest.json > steps` : chaque étape vaut `ok`, `erreur` ou `non configuré`. Note les étapes qui ne sont pas `ok` : elles vont dans le compte rendu.
- `latest.json > gscConfigured` : si `false`, voir la section 10.

Repères de lecture de `latest.json` :

| Clé | Ce qu'elle dit |
| --- | --- |
| `performance.kpi.last7` et `.last28` | Clics, impressions, CTR, position, avec `previous`, `delta` et `pct`. Pour la position, un `delta` négatif est un gain. Les données s'arrêtent trois jours avant la collecte. |
| `performance.strikingDistance` | Couples requête et page en position 8 à 20 sur 28 jours, triés par impressions. |
| `performance.lowCtrPages` | Pages à fortes impressions dont le CTR est sous la moitié du CTR attendu à cette position (`expectedCtr` est un repère heuristique, pas une mesure). |
| `performance.pageMovers`, `queryMovers` | Plus fortes hausses et baisses d'impressions, 28 jours contre les 28 précédents. Les ancres d'une page (`/page#section`) y sont additionnées avec elle, comme dans `topPages` et `keywords.rows` ; `strikingDistance` et `lowCtrPages` jugent la ligne propre de la page. Avant la collecte du 27 décembre 2026, ces mouvements sont faux pour les pages à ancres : ne t'y réfère pas. |
| `generativeAi` | Part de `performance` venue des réponses IA de Google : `kpi`, `pageCount`, `topPages`, `pageMovers`, `hasData`. `null` si l'étape est en `erreur` ou absente de la collecte. |
| `keywords.rows` | Pour chaque mot-clé suivi : `position`, `previousPosition`, `positionDelta`, `rankedPage`, `onTarget` (la page classée est la page cible), `cannibalisation` (plusieurs pages classées sur la requête). `visible: false` = aucune impression sur 28 jours. |
| `keywords.withoutTarget` | Requêtes suivies sans page cible : à donner à la page qui répond déjà, sinon candidates à une page neuve. |
| `keywords.targetsMissingFromSitemap` | Pages cibles absentes du sitemap de production : anomalie à signaler. |
| `indexation.notIndexed` | Pages non indexées, avec `coverageState` (motif donné par Google), `notIndexedSince` et `weeksNotIndexed`. |
| `indexation.changes` | `newlyIndexed`, `newlyNotIndexed`, `firstSeen` par rapport à la collecte précédente. |
| `indexation.canonicalMismatches` | Pages dont Google a retenu une autre canonique que celle déclarée. |
| `indexingApi` | Notifications envoyées à Google : `status` (`soumis`, `soumis en partie`, `rien à soumettre`, `quota atteint`, `interrompu`, `simulation`), `submitted` (nombre), `submittedPaths`, `added`, `modified`, `prioritizedNotIndexed`, `deferred` (reportées à la collecte suivante), `errors` et `firstError`, `quota`. `null` si l'étape est `non configuré` ou en `erreur`. |
| `brave` | File Brave vue par la collecte : `toSubmit` (URL complètes, nouvelles ou dont le `lastmod` a changé depuis la collecte précédente), `count`, `note`. La tâche Brave l'ajoute à la file qu'elle calcule elle-même (section 12). `null` si l'étape `brave-queue` est en `erreur`, absente d'une collecte antérieure à cette étape. |
| `feeds.entries` | Titre, lien, date, source, thème, résumé court. `feeds.feedsInError` liste les flux tombés. |
| `competitors.rows[].newUrls` | URL nouvelles chez chaque concurrent, avec `title`, `h1` et `description` relevés. |

**Réponses IA de Google (Aperçus IA et Mode IA).** Depuis la collecte du 27 décembre 2026, l'étape `gsc-generative-ai` relève les clics et les impressions venus de ces réponses. Résumé dans `latest.json > generativeAi` : `kpi.last7` et `kpi.last28` (avec la période précédente), `pageCount` (pages montrées sur 28 jours), `topPages`, `pageMovers`. Détail par page dans `docs/seo/data/AAAA-Www/gsc-generative-ai.json`, `periods.last28.byPage` et `periods.previous28.byPage`. Ces chiffres sont déjà compris dans `performance` : donne-les comme une part, ne les additionne jamais. Le total compte une seule fois une réponse qui montre deux pages du site : la somme des pages peut le dépasser, ce n'est pas une anomalie. Google ne donne ici ni position ni requête (`null`) : n'en déduis aucune, même des requêtes que la page a dans `gsc-performance.json`. Comme pour le reste, sous 30 impressions IA sur 28 jours, une page ne se juge pas : écris `trop tôt`. Au-dessus, compare ses impressions et ses clics entre ces deux listes, en additionnant ses lignes à ancre (`/page#section`, comptées à part), et écris les deux chiffres. `hasData: false` : Google n'a renvoyé aucune impression, résultat normal, pas une panne. Étape en `erreur` : `freshness.mjs` le dit et répond quand même `FRAÎCHE` ; recopie le message dans le compte rendu et juge le reste normalement.

## 3. Évaluer les actions des semaines précédentes

Pour chaque action du journal dont la ligne « À mesurer » n'a pas encore de verdict :

1. Retrouve la page dans `gsc-performance.json` de la semaine (`periods.last28.byPage`, `periods.previous28.byPage`), additionne ses lignes à ancre (`/page#section`, comptées à part), et retrouve-la dans `indexation`.
2. Réponds par des chiffres à trois questions : la page a-t-elle gagné des impressions ? La requête visée a-t-elle gagné des positions (`keywords.rows` ou `byPageQuery`) ? La page est-elle indexée, et depuis quand ?
3. Écris le verdict dans l'entrée de la semaine en cours, section « Bilan des actions précédentes » : `gagné`, `stable`, `perdu` ou `trop tôt`, avec les deux chiffres comparés.

Règles de lecture :

- Une modification de contenu ne se juge pas avant deux collectes complètes après la mise en production (Google doit réexplorer, et les données ont trois jours de retard). Avant, le verdict est `trop tôt`.
- Sous 30 impressions sur 28 jours, une variation de position n'est pas un signal : écris `trop tôt`, pas `gagné`.
- Une action `perdu` deux semaines de suite se corrige ou s'annule en priorité, avant toute nouvelle action. **Exception : les textes et les titres du 25 décembre 2026.** Ils ne se jugent ni ne se défont avant le bilan du 22 février 2027 au plus tôt, et une semaine pleine après la mise à jour de Google annoncée pour janvier. La règle du bilan, sa base (le relevé 2026-W49) et ses seuils sont dans `docs/state/32-strategie.md`, 6.1. D'ici là, écris `trop tôt` ; une erreur de fait se corrige le jour même.
- Ne conclus jamais à un effet sans la mesure correspondante. « Probablement », « sans doute » : à bannir du journal.

Chaque verdict se reporte dans le calendrier : l'entrée correspondante passe à « mesuré », avec le verdict et les deux chiffres dans `resultat` (section 4.5).

Le premier lundi du mois, ajoute le bilan mensuel (section 13).

## 4. Décider : le travail de la semaine

**Cadence (décision de Simon du 25 décembre 2026).** Chaque jour, une page existante est complétée. Une fois par semaine, un article neuf s'y ajoute, sur une question que le site ne traite pas. Tout part dans **une seule intégration, un seul build de production et un seul push** sur `main` (section 8). Chaque contenu passe toute la section 5 et la charte de voix (`docs/directives/04-voix-redactionnelle.md`) ; un contenu qui ne tient pas la section 5 ne part pas, les autres partent.

**Quelle page aujourd'hui**, dans cet ordre :

1. **une page devenue fausse** : un prix, une version, une date, une règle (4.1, règle 4). Elle se corrige le jour même ;
2. **une page qui vend** : la première des vingt de `docs/state/32-strategie.md`, 6.5, qui n'a pas encore été reprise (aucune entrée « publié » du calendrier ne la vise depuis le 26/12/2026). Sa colonne « À faire » dit par où commencer : les liens qui manquent, les mots absents. Une fois les vingt reprises, les autres pages qui vendent, avec leurs mots absents (32-, 2.2) et leurs questions (32-, 8.5) ;
3. **l'actualité, une fois par semaine** : les nouveautés des sept derniers jours entrent dans la page qui porte leur sujet (4.0).

Une entrée datée du calendrier se livre dans sa semaine. **L'article neuf de la semaine** est celui du calendrier (`docs/state/32-strategie.md`, 8.2, en donne la liste) ; une nouveauté qui exige une page à elle prend sa place, elle ne s'y ajoute pas.

**Une question, une page (plan du 25 décembre 2026, demandé par Simon).** Ce jour-là, 104 pages qui se répétaient ont été fondues dans une autre (`docs/state/32-strategie.md`, 6.0). La routine n'en recrée pas. **Avant d'écrire quoi que ce soit de neuf, elle cherche la page qui répond déjà**, dans cet ordre :

1. la requête et ses synonymes dans `docs/seo/keywords.json` (champ `target`) : c'est la page de cette question ;
2. les mots de la question dans `src/content/` et `packages/papier/textes/` ;
3. les deux pages les plus proches, lues en entier.

Une page répond déjà : la livraison du jour est de la **compléter** (une partie, une question, un tableau, un chiffre à jour), sans changer son adresse. Aucune ne répond : une page neuve est permise si la demande est mesurée (volume, ou impressions GSC sur la requête) et si le site a de quoi le prouver. Une nouveauté d'éditeur complète le guide de l'outil ; un métier a une seule page, celle de `/secteurs`. Le journal nomme la page trouvée, ou dit qu'il n'y en a pas. La cadence quotidienne se tient par une page complétée, et Simon seul peut l'arrêter.

Ne rien livrer est l'exception, à justifier par écrit (4.4). Plusieurs rédacteurs peuvent travailler en parallèle (sous-agents, worktrees distincts) : l'intégration, le build et les gates restent uniques.

### 4.0 Veille : lue chaque jour, écrite une fois par semaine

À chaque session, lis la veille. Ce qui rend une page fausse se corrige le jour même (4, point 1) ; le reste attend la livraison d'actualité de la semaine :

1. Lis `feeds.entries` des **72 dernières heures** (dont Hacker News, signal précoce), puis, avec WebFetch et **à chaque session**, toutes les pages sans flux de `docs/seo/feeds.json > noFeed` :
   - Anthropic : `https://www.anthropic.com/news`, notes de version de la plateforme et de Claude, `https://claude.com/blog` ;
   - OpenAI : le flux `openai-news` et le changelog de l'API (`https://platform.openai.com/docs/changelog`) ;
   - déploiement de l'IA en entreprise : `https://deploy.co/fr-FR/news` (OpenAI Deployment Company) et `https://www.ode.com/blog` (Ode, partenaire d'Anthropic) ;
   - X, **seulement si nécessaire** : quand un flux ou Hacker News évoque une annonce que la page de l'éditeur ne montre pas encore, lis les comptes de `noFeed > X` au navigateur si la session en dispose. X donne l'alerte, jamais le fait : un billet ne cite que l'annonce primaire.
   Si une page ne répond pas, note-la dans le journal et continue : une page muette ne bloque pas la veille.
2. Un **événement majeur** est : un nouveau modèle, produit, fonctionnalité ou changement de prix d'un éditeur que le site couvre (Anthropic, OpenAI, Google, Mistral, n8n, Make, Zapier), ou une obligation légale ou une aide qui touche les PME (AI Act, RGPD, facture électronique, France Num, OPCO). Une même annonce relayée par plusieurs flux est un seul événement.
3. Pour chaque événement majeur que le site ne couvre pas encore (cherche son nom dans `src/content/`) : dans la livraison d'actualité de la semaine, à la source primaire, **complète la page qui porte déjà le sujet** (le guide de l'outil, le hub des prix, la page de la règle ou de l'aide) avec l'analyse PME exigée en 5.2 : ce que ça change, pour qui, quoi faire lundi, quoi ne pas faire. Une **actualité** à part (section 14) seulement quand aucune page ne peut la recevoir : c'est alors l'article neuf de la semaine. Le jour même, en revanche, révise les autres pages que l'annonce rend fausses ou incomplètes (nom du dernier modèle, prix, disponibilité).
4. Écris dans le journal la liste des événements vus, et pour chacun : page complétée, actualité publiée, ou raison de ne rien faire (hors silo, déjà couvert par `/blog/<slug>`).
5. **Nouveauté Claude : la page de fond suit sous 48 h** (S35, 7 décembre 2026), parce qu'elle rend ces pages fausses. Quand l'événement porte sur Claude (modèle, offre, prix, fonctionnalité), toutes les pages de fond qu'il touche sont révisées dans les 48 heures, à la source primaire, avec la date de lecture. Pages concernées : le hub prix `src/content/guides/claude-fonctionnalites-pme.json`, `guides/claude-gratuit`, `blog/claude-pro-vs-team`, `blog/claude-max-pme`, `guides/claude-cowork` et `guides/claude-design`. Si une page ne peut pas être révisée dans ce délai, inscris-la au calendrier (4.5) pour la semaine même et dis-le dans le compte rendu.

**Série « IA par métier » : close le 25 décembre 2026.** Chaque métier a sa page dans `/secteurs`, qui a repris les billets de la série. Une question de métier neuve se traite là : une partie de plus, une consigne à copier, une règle propre au métier. Restent valables : trois outils comparés sur les seules fonctions que chaque éditeur documente (page officielle lue le jour même, date indiquée), aucun résultat, gain ou témoignage inventé, aucune recommandation juridique ou médicale. Les prix et les conditions des offres d'équipe vivent dans `/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme`, révisé quand un prix change.

**Entrées du calendrier.** Avant d'écrire, confronte chaque entrée aux données de la semaine : une page fausse prend la place d'une révision planifiée, qui se replanifie. Une entrée en retard se livre, se replanifie ou s'abandonne. Une idée prise passe à « en cours » puis « publié », avec son commit et sa `semainePrevue`.

### 4.1 Réviser une page existante quand

Les révisions de la semaine sont celles du calendrier, sauf si l'une de ces règles désigne une page plus urgente. Chaque règle qui se déclenche sans pouvoir être traitée cette semaine devient une entrée du calendrier (4.5).

1. **Position 8 à 20** : la page apparaît dans `performance.strikingDistance` pour une requête suivie ou proche de l'offre. Priorité aux requêtes de priorité 1 dans `keywords.json`, puis au plus grand nombre d'impressions.
2. **CTR faible** : la page est dans `performance.lowCtrPages`, et elle n'est pas gelée (ci-dessous). Le travail porte sur le title et la meta description (promesse concrète, requête en tête), pas sur le corps.
3. **Non indexée depuis plus de trois collectes** : `weeksNotIndexed` supérieur à 3 (une collecte par semaine). Une page « détectée » ou « explorée, actuellement non indexée » au-delà de ce délai **appelle une décision**, écrite dans le journal : enrichir, mailler, fusionner ou rediriger. La laisser en l'état sans le dire n'est pas une option ; si tu ne peux pas la traiter cette semaine, inscris-la au calendrier avec sa semaine, et écris la décision prise dans le journal. Lis d'abord `coverageState` :
   - « Détectée, actuellement non indexée » : Google connaît l'URL et ne l'a pas explorée. **Mailler** : renforce les liens internes vers la page (registre `src/lib/internal-mesh.ts`) et vérifie qu'elle n'est pas un doublon d'une autre.
   - « Explorée, actuellement non indexée » : Google a lu la page et ne l'a pas retenue. C'est un problème de contenu. **Enrichir** : la page doit apporter ce que les autres n'ont pas (section 5). Sinon **fusionner ou rediriger** (4.3).
   - « Google ne reconnaît pas cette URL » : Google ne l'a pas encore vue. Vérifie qu'elle est dans le sitemap et reçoit des liens internes ; au-delà de trois collectes, traite-la comme « détectée ».
   - Motif technique (noindex, robots.txt, redirection, 404, canonique différente) : c'est un bug. Corrige-le ou signale-le, ce n'est pas une révision éditoriale.
4. **Contenu daté par une actualité** : une entrée de `feeds.entries` rend une page fausse ou incomplète (changement de prix d'un outil, nouvelle version, nouvelle obligation, date d'application d'un texte). Lis la source primaire avant de corriger. Cette règle passe devant toute révision planifiée : une page fausse se corrige la semaine même.
5. **Mauvaise page classée** : `onTarget: false` ou `cannibalisation` non nul sur un mot-clé suivi. Clarifie laquelle des deux pages répond à la requête (title, H1, lien interne de l'une vers l'autre), ou fusionne.

**Pages gelées jusqu'au bilan (22 février 2027 au plus tôt).** Le title, la description et le H1 des 26 pages qui ont eu un clic au relevé du 23/12/2026 ne changent pas d'ici là, quelle que soit la règle qui se déclenche (liste : `docs/state/32-strategie.md`, 6.5 ; un title changé trop tôt fait rougir l'annexe B). Leur texte peut être complété. Après le bilan, la règle 2 reprend.

Une révision passe la même recherche en ligne qu'une création (5.1) : on ne sait pas ce qui manque à une page sans lire celles qui se classent devant elle.

### 4.2 Livrer : l'entrée du calendrier

**Tunnel de silo (demande de Simon du 14/12/2026).** Une page complétée ou un article neuf passe par le skill `livrer-article-silo` (`.claude/skills/livrer-article-silo/SKILL.md`), qui choisit la ligne à livrer dans l'ordre de la section 4 et garantit le tunnel : silo, lead magnet, lien vers le pilier et le guide. La garde `node scripts/check-lead-magnet-silo.mjs` vérifie la clé du lead magnet. La routine lit ce document et n'y écrit pas : une ligne dont la page répond déjà se saute, et la prochaine mise à jour de ce document la retire.

Une entrée du calendrier se livre dans la semaine de sa `semainePrevue` ; les autres jours, la page vient de l'ordre de la section 4. Le calendrier ne t'engage pas sur l'angle : celui qu'il porte est une hypothèse, que ta recherche en ligne (5.1) confirme, corrige ou invalide.

- **Une page du site répond déjà** (4) : l'entrée devient une révision de cette page (`type` et `urlCible` changés), et c'est elle que tu livres.
- **L'angle tient et aucune page ne répond** : écris la page, si la demande est mesurée et si aucun article neuf n'est sorti cette semaine (4).
- **La recherche montre autre chose** (la requête appelle un autre type de contenu) : change le type, écris pourquoi dans `angle`.
- **Il n'y a pas de place** (rien à apporter que les premiers résultats n'ont pas, sujet hors positionnement) : passe l'entrée à « abandonné » avec la raison dans `resultat`, et avance la livraison suivante.

Une page neuve se nomme comme sa requête (URL, title et H1 alignés).

**Ce qui ne se crée pas.** Une page service, une page de formation ou une page locale qui suppose une offre, un prix ou une présence que le site n'affiche pas déjà : la routine n'invente pas d'offre. Elle tranche seule : soit l'angle se reformule en guide, article, comparatif ou cas d'usage qui ne promet rien de neuf, et la page s'écrit ; soit l'entrée passe à « abandonné » avec la raison dans `resultat`, et la livraison du jour se prend ailleurs dans le calendrier. La décision se note dans le journal. Les guides, articles, comparatifs et cas d'usage ne posent pas ce problème tant qu'ils ne promettent rien de neuf.

**Illustration de hero dédiée (obligatoire pour chaque création).** Dessine-la avec le skill `waimia-illustration`, **moteur B seulement** (`scripts/illustrations/render-svg.mjs`, Claude écrit le SVG), jamais `generate.mjs` ni l'API OpenAI d'images. Enregistre-la avec `node scripts/illustrations/add-illustration.mjs --no-fallback` sous le slug `<deux premiers segments du slug du contenu>-<motif>`, renseigne `heroIllustration` (`src`, `alt_fr`, `alt_en`, `side`) dans le JSON du contenu (ou `sections[0].illustration` pour un guide ou un comparatif à `hero-split-media`), puis passe `node scripts/check-hero-illustrations.mjs` : un contenu sans hero explicite, un fichier absent ou un dessin partagé avec un autre contenu le fait échouer. La carte du hub affiche exactement cette image.

Après création : ajoute la page au registre `src/lib/internal-mesh.ts` et donne à son JSON le `category` égal au premier thème de la page dans ce registre (section 5.6, silos), renseigne ou corrige `target` du mot-clé dans `docs/seo/keywords.json` (puis `node scripts/seo-routine/check-config.mjs`), et écris le brouillon LinkedIn (5.7).

### 4.3 Fusionner ou rediriger quand

- Deux pages visent la même requête et se partagent les impressions (`cannibalisation`) : garde celle qui a le plus d'impressions et de liens, reprends le meilleur de l'autre, redirige l'autre.
- Une page est non indexée depuis plus de 8 semaines malgré une révision, et son sujet est couvert ailleurs.
- Une redirection suit la mécanique du repo : le fichier de contenu est conservé, la page est dépubliée dans `src/data/depublished.ts` et l'ancienne URL est redirigée en 301 dans le bloc `redirects` d'`astro.config.mjs`. Un seul saut, cible en 200, contrôlé par `node scripts/check-redirects.mjs`. La routine décide et exécute, sans attendre Simon : elle ne supprime jamais un fichier de contenu, elle dépublie et redirige. Garde-fous : `rg` des liens entrants dans tout le dépôt (ils sont corrigés dans le même lot) ; 301 seulement si la page était en production ; un seul saut ; `node scripts/check-redirects.mjs` vert ; après déploiement, l'ancienne URL répond 301 vers une cible en 200 (section 8). La justification chiffrée (impressions, indexation, requête partagée) va dans le journal, avec la manière de défaire (retirer l'entrée de `depublished.ts` et la ligne de `redirects`).

Une fusion compte comme une révision dans la cadence, et s'inscrit au calendrier avec le type « fusion ».

### 4.4 Ne rien livrer : l'exception

Un jour sans page complétée ni page neuve n'est acceptable que dans l'un de ces cas :

- une action précédente est `perdu` deux semaines de suite et sa correction occupe la session (section 3) ;
- `main` ne build pas, ou un gate de la section 7 échoue sur `main` avant toute modification : aucune page ne peut être vérifiée. Signale-le en tête du compte rendu ;
- les outils de recherche et de lecture web de la session ne répondent pas : sans lecture des résultats, rien n'est livrable (5.1) ;
- Simon a demandé une pause.

« Les données manquent », « les actions précédentes sont encore trop récentes pour être jugées » ou « 15 pages viennent d'être publiées » ne sont pas des raisons : la livraison ne dépend ni de la collecte (section 10) ni du verdict des semaines passées. « Aucun sujet neuf ne tient » n'en est pas une non plus : 6.5, 2.2 et 8.5 de `docs/state/32-strategie.md` disent quelle page compléter.

Dans ces cas : les révisions restent dues si elles sont possibles, le calendrier est replanifié, et le journal dit laquelle de ces raisons s'applique, avec le fait qui la prouve. Le compte rendu le dit en première ligne du bloc « État du calendrier ».

### 4.5 Tenir le calendrier

`docs/seo/calendrier-editorial.json` est la planification des contenus. Une entrée par contenu : `id`, `type` (article, guide, comparatif, page service, cas d'usage, page locale, révision, fusion), `titreProvisoire`, `requeteCible`, `intention`, `urlCible` (existante ou à créer), `angle` (ce que la page apportera que les premiers résultats n'ont pas), `sourcesALire`, `semainePrevue` (AAAA-Www, `null` permis pour une idée), `statut`, `pr`, `mesureAttendue`, `resultat`, `origine` (la donnée qui justifie l'entrée).

Statuts, dans l'ordre de la vie d'une entrée :

| Statut | Sens | Qui le pose |
| --- | --- | --- |
| `idée` | Sujet repéré, pas encore daté. | Toi, en ajoutant l'entrée. |
| `planifié` | Daté : `semainePrevue` renseignée. | Toi. |
| `en cours` | La session y travaille, ou le push n'est pas encore fait. | Toi, pendant la session. |
| `publié` | Livré sur `main` : `pr` porte l'URL du commit de contenu (`https://github.com/virtuoseweb/waimia-web/commit/<sha>`, accepté par `check-calendar.mjs`) ou celle d'une PR héritée. | Toi, juste après le push du commit de contenu (section 8). |
| `mesuré` | Jugé après au moins deux collectes complètes en production : `resultat` porte le verdict (`gagné`, `stable`, `perdu`) et les deux chiffres comparés. | Toi, à la section 3. |
| `abandonné` | Écarté : `resultat` dit pourquoi. | Toi, ou Simon. |

Chaque semaine, dans cet ordre :

1. **Livré** : les entrées déployées passent à « publié » avec l'URL du commit de contenu. Une page complétée qui n'avait pas d'entrée reçoit la sienne, de type « révision », déjà « publié » : c'est ce qui dit quelles pages de 6.5 sont reprises.
2. **Jugé** : les entrées « publié » depuis au moins deux collectes complètes passent à « mesuré », avec le résultat (section 3). Avant ce délai, elles restent « publié ».
3. **Ajouté** : les idées nées de la semaine, chacune avec son `origine` :
   - une requête de `performance.strikingDistance` (position 8 à 20) ou de `performance.topQueries` que sa page ne porte pas vraiment ;
   - un sujet qui revient dans au moins trois entrées de flux de sources différentes sur deux semaines, lié à une prestation de Waimia, et dont une PME peut tirer une décision ;
   - une page nouvelle chez un concurrent (`competitors.rows[].newUrls`) sur une requête suivie, lue pendant la session ;
   - une requête de `keywords.withoutTarget`, ou une requête suivie dont la page cible porte plusieurs intentions ;
   - une question qui revient dans les résultats lus pendant la recherche en ligne.
4. **Replanifié** : il doit rester **au moins 2 semaines d'avance**, chacune avec une livraison planifiée et un article neuf, jamais deux, et **au moins 14 livraisons en stock** (idées, planifiées, en cours), pages à compléter comprises. Le stock se reconstitue avec les questions sans réponse et les mots absents de `docs/state/32-strategie.md` (8.5, 2.2), chacun sous le type « révision », sur la page qui les porte. `node scripts/seo-routine/check-calendar.mjs` le mesure et avertit en dessous. Les entrées en retard (semaine passée, encore « planifié ») se livrent, se replanifient ou s'abandonnent : aucune ne reste en l'état.
5. **Vérifié** : `node scripts/seo-routine/check-calendar.mjs` passe (schéma, statuts, semaines, `urlCible` unique parmi les entrées actives, pages des révisions existantes). Ses avertissements se lisent : chacun se corrige ou se justifie dans le journal.

Règles de tenue :

- Une entrée ne se supprime jamais : elle finit « mesuré » ou « abandonné ». C'est l'historique de ce qui a marché.
- `origine` cite une donnée du repo ou une page lue, avec sa date. Pas d'entrée « parce que le sujet est intéressant ».
- Aucun volume de recherche, aucun chiffre qui ne vient pas de `docs/seo/data/` ou de `keywords.json`.
- `mesureAttendue` suit la règle de la ligne « À mesurer » du journal (section 9) : vérifiable sans interprétation.
- Une même page ne porte qu'une entrée active à la fois.

## 5. Exigences de contenu

Chaque création ou révision passe toutes ces exigences, dans cet ordre. Si l'une ne peut pas être tenue, change d'entrée (4.2).

### 5.1 Recherche en ligne, avant d'écrire

Obligatoire pour chaque contenu, création ou révision, avec les outils de recherche et de lecture web de la session (WebSearch et WebFetch, ou leurs équivalents). Si ces outils ne répondent pas, dis-le dans le journal et le compte rendu, ne livre aucune création cette semaine-là (la révision reste possible si elle ne tient qu'à une source primaire que tu as pu lire), et n'écris jamais « d'après les résultats de recherche » sans les avoir lus.

1. **Chercher** la requête cible et deux ou trois variantes (singulier ou pluriel, question, « prix », « avis », « vs »), en français.
2. **Lire réellement** les premiers résultats : ouvre au moins les cinq premières pages de la requête cible, pas seulement leurs titres ou leurs extraits.
3. **Lire les concurrents** de `docs/seo/competitors.json` sur le sujet : leurs pages qui visent la requête, et leurs nouvelles pages de la semaine (`competitors.rows[].newUrls`).
4. **Relever**, par écrit : ce que ces pages couvrent toutes ; ce qui manque ; les questions qui reviennent (titres, FAQ, « autres questions posées ») ; le type de contenu que la requête appelle (tableau de prix, comparatif, procédure, définition) ; ce qui est faux ou périmé chez elles.
5. **Noter** chaque URL lue avec la date du jour. Cette liste va dans le journal et dans le message du commit de contenu. Elle met aussi à jour `sourcesALire` et `angle` de l'entrée du calendrier.

L'angle se décide après cette lecture, pas avant. Si rien ne manque aux premiers résultats et que tu n'as rien à leur ajouter, la page ne s'écrit pas (4.2).

### 5.2 Apporter ce que les premiers résultats n'ont pas

La page doit contenir au moins un de ces éléments, absent des pages lues :

- un retour d'expérience de mise en œuvre (ce qui casse, ce qui prend du temps, l'ordre des étapes), tiré de ce que le repo documente déjà ou des cas clients réels ;
- un exemple chiffré, étiqueté « exemple illustratif » dans le texte ;
- une procédure pas à pas qu'on peut suivre sans appeler personne ;
- une comparaison avec des critères explicites et un verdict par cas d'usage ;
- une prise de position argumentée, y compris « ne le faites pas si ».

**Pas de résumé d'actualité.** Une actualité n'entre dans une page qu'avec son analyse pour une PME de 10 à 250 personnes : ce que ça change, pour qui, quoi faire lundi, quoi ne pas faire.

**Profondeur proportionnée à la requête.** Une requête de prix veut un tableau et trois paragraphes, pas un essai. Une requête « X vs Y » veut des critères et un verdict. Aucune section de remplissage.

### 5.3 Sources et faits : rien de mémoire, rien d'inventé

**Sources primaires, lues pendant la session.** Tout fait, prix ou date sur un produit tiers (n8n, Make, Claude, OpenAI, Mistral), un texte de loi ou un organisme vient d'une source primaire lue pendant la session, citée avec son lien dans le texte et inscrite dans le champ `sources` avec la date de lecture du jour. La date de lecture ne s'écrit jamais dans la prose (`docs/directives/04-voix-redactionnelle.md`, section 1). Rien ne s'écrit de mémoire, même ce qui te paraît sûr : un prix ou un nom de modèle change entre deux sessions. Un média qui rapporte une annonce n'est pas une source primaire : remonte à l'annonce. Anthropic n'a pas de flux : lis `https://www.anthropic.com/news` et les pages listées dans `docs/seo/feeds.json > noFeed`. Une source que tu n'as pas pu relire garde sa date précédente dans `sources`, ou le fait sort de la page sans que le texte l'annonce : jamais « n'a pas pu être lue » ni « erreur du site » devant le lecteur.

**Rien d'inventé.** Aucun chiffre de résultat, client, témoignage, avis, logo, partenariat ou certification inventé. Cas clients réels uniquement : ceux de `src/content/cases/`. Interdits : « partenaire Anthropic », « Claude certified », « certifié », « ISO 27001 », « n°1 », « leader ». Autorisé : « Activateur France Num ». Formation : « Formations dispensées via Akigora, organisme certifié Qualiopi » ; financement : « prise en charge possible selon votre situation » ; ni « CPF » ni « éligible ».

**Prix.** Uniquement ceux de `src/data/pricing.ts`, la source unique du site, pour une prestation équivalente ; sinon « sur devis après audit gratuit ». Tu ne modifies jamais ce fichier.

**Positionnement.** Waimia est une agence IA pour TPE et PME : elle audite, construit et installe des logiciels, des agents, des automatisations et des sites. Elle se dit « agence », plus « studio », sauf dans le H1 de l'accueil (26 décembre 2026). Une page qui vend ce que le site ne vend pas (la santé, par exemple) ne s'écrit pas : l'entrée s'abandonne avec cette raison. L'offre sans code (Make, n8n, Webflow, Airtable, Notion) est ouverte depuis le 25 décembre 2026 : sa page est `/services/agence-no-code`. Aucune page ne promet un site neuf sous WordPress, Webflow ou Framer (`docs/state/32-strategie.md`, section 0, « Sites »).

### 5.4 GEO : écrire pour être cité par les moteurs IA

Un moteur IA cite un passage qui se comprend seul, qui nomme ce dont il parle et qui porte sa source. Pour chaque page :

- **Réponse directe en tête** : les deux ou trois premières phrases répondent à la requête, sans préambule, et restent vraies sorties de leur contexte.
- **Définitions nettes** : chaque notion clé a une phrase de la forme « X est… », autonome, sans pronom qui renvoie plus haut.
- **Tableaux et listes quand la requête compare** ou énumère (prix, « X vs Y », étapes, critères) : une ligne par option, une colonne par critère, les unités dans les cellules.
- **FAQ tirée des questions réelles** : requêtes de `gsc-performance.json` (`byQuery`) formulées en question, questions relevées en 5.1. Chaque réponse tient seule en deux à quatre phrases. Pas de question inventée pour placer un mot-clé.
- **Entités nommées sans ambiguïté** : le nom complet du produit, son éditeur, la version et la date quand elles comptent (« Claude Sonnet 5.5, d'Anthropic, sorti le… », pas « le dernier modèle ») ; « Waimia » et « Simon Beros » en toutes lettres là où la page parle d'eux.
- **Sources citées** dans le texte, par une attribution naturelle et un lien (« selon l'aide de Make ») : c'est ce qui rend un passage citable. La date de vérification va dans `sources` (5.3).
- **Données structurées** : elles sont produites par les gabarits à partir du contenu JSON (FAQ, fil d'Ariane, article, `dateModified`). N'écris aucun JSON-LD à la main ; remplis les champs du contenu, puis vérifie avec `node scripts/check-jsonld.mjs`.
- **`llms.txt`** : il est généré au build par `src/integrations/llms-md-pages.ts`, jamais à la main. Toute page publique indexable y entre seule, rangée par silo d'après son chemin, avec une version `.md` ; sa ligne reprend le **title et la meta description** de la page, qui sont donc ce que lit un moteur IA en premier. L'en-tête (offre, parcours, prix) vient de `src/lib/seo/llms-summary.ts`, dérivé des sources uniques. Après le build, vérifie que la page neuve figure dans `dist/client/llms.txt`, dans le bon silo, avec une ligne qui dit ce qu'elle apporte. Si elle tombe dans « Autres pages », ou si elle rend fausse la note d'un silo (une nouvelle ville, par exemple), ne modifie pas l'intégration : note-le dans le journal et rapporte-le.

### 5.5 Structure, ton et forme

- Title et H1 alignés sur la requête visée ; meta description de 160 caractères au plus, qui dit ce que la page apporte.
- Date de mise à jour : champ `updatedAt` du fichier de contenu à la date du jour à chaque révision de fond (il alimente le `lastmod` du sitemap, le JSON-LD et la ligne « Mis à jour le »). Ne change pas `updatedAt` pour une retouche qui ne modifie pas le fond.
- Voix : `docs/directives/04-voix-redactionnelle.md` fait foi (identité franche et anti-théâtre, voix d'expert humain, aucune trace de fabrication, tunnel du silo). Porte `node scripts/check-ai-tells.mjs` : aucune nouvelle occurrence. Pas de tiret cadratin (gate `check:no-emdash`).

### 5.6 Règles du repo

- Le contenu vit en JSON sous `src/content/` (aucun fichier `.mdx`). Regarde une page voisine de la même collection avant d'écrire.
- Le JSON d'une page se compose avec les types de sections existants (schémas dans `packages/ds-kernel/src/sections/<type>/schema.ts`) ; `packages/papier` les dessine. Aucun markup neuf dans une page, aucune couleur ni mise en page écrite dans le contenu. Si un type manque vraiment, ne le crée pas dans cette routine : prends le plus proche et note « manque au catalogue » dans le journal.
- Maillage interne : déclare ou mets à jour la page dans `src/lib/internal-mesh.ts`. Pas de liste de liens écrite à la main.
- Silo : tout article, guide ou comparatif porte un `category` obligatoire, clé de `SILOS` (`src/data/taxonomies.ts` : automatisation, agents, claude, applications, commercial, acquisition, donnees, conseil, conformite, formation, studio). C'est le premier thème de la page au registre du maillage : choisis d'abord le silo dont la page relève vraiment, puis place-la en tête de ce thème dans `internal-mesh.ts`. Le silo pilote le libellé du kicker, la question du bandeau d'appel à l'action, l'illustration par défaut et les filtres des hubs. `node scripts/check-silos.mjs` refuse un contenu sans silo, un silo inconnu ou un silo qui contredit le maillage. Ne crée pas de silo dans la routine : prends le silo le plus proche, ou abandonne l'entrée si le sujet n'entre vraiment dans aucun.
- Appel à l'action : le bouton de prise de rendez-vous pointe vers `/contact?offer=audit-ia-pme&intent=audit`. Les liens « En savoir plus sur l'audit » pointent vers `/audit-ia-pme`.
- Ne touche ni aux mentions légales ni aux adresses des données structurées.
- Fichiers générés (`src/lib/*.generated.ts`, `src/data/ds-*.json`, `src/data/lastmod.generated.json`) : jamais à la main, toujours par le script du repo.

### 5.7 Dérivé : un brouillon de post LinkedIn par création

Pour chaque création, écris un brouillon de post LinkedIn dans `docs/seo/posts/AAAA-MM-JJ.md` (le jour de la session ; un fichier par jour, une section `## <titre de la page>` par création).

- **Voix de Simon, première personne** (« j'ai », « je vois chez mes clients »), comme il parlerait à un dirigeant de PME. Pas de « nous », pas de jargon, pas de mot d'agence.
- Une accroche d'une ligne, puis trois à huit paragraphes courts, aérés. Une idée que le lecteur peut appliquer sans cliquer.
- **Rien d'inventé** : aucun chiffre, client, anecdote ou résultat qui ne soit pas dans la page ou dans `src/content/cases/`. Si le post a besoin d'une anecdote que tu n'as pas, laisse un emplacement entre crochets à remplir par Simon (« [exemple vécu à ajouter] ») plutôt que de l'écrire.
- Le lien vers la page en dernière ligne (son URL de production à venir), trois mots-dièse au plus, pas d'émoji en rafale.
- En tête de chaque section : la page concernée, l'URL du commit de contenu, et la mention « Brouillon : à relire et à publier par Simon ».

**Brouillon seulement.** La routine ne publie jamais rien sur un réseau, n'ouvre pas LinkedIn, n'envoie le texte à personne. Une révision ne demande pas de post, sauf si elle change une conclusion que Simon gagnerait à annoncer : dans ce cas, propose-le dans le compte rendu.

## 6. Relecture par un dirigeant de PME sceptique

Avant le push, quand l'outil de sous-agent est disponible, lance un sous-agent avec ce rôle et le texte final de chaque page créée ou révisée :

> Tu diriges une PME de 40 personnes. Tu as déjà payé un prestataire IA qui n'a rien livré d'utilisable. Lis cette page comme si tu cherchais une raison de fermer l'onglet. Relève : chaque phrase qui ne t'apprend rien ; chaque affirmation sans preuve ou sans source ; chaque chiffre dont tu ne vois pas l'origine ; ce que tu ne sais toujours pas après lecture (prix, délai, ce que ça demande à tes équipes, ce qui peut rater) ; chaque phrase qui sonne comme écrite par une IA ou qui raconte comment la page a été faite ; l'endroit précis où tu aurais arrêté de lire. Termine par : est-ce que cette page t'apprend quelque chose que les trois premiers résultats Google ne disent pas ? Oui ou non, et quoi.

Traite chaque remarque : corrige, ou note dans le journal pourquoi tu ne corriges pas. Un manque relevé se comble par un conseil dans la section concernée, jamais par une section « ce qu'on ne sait pas ». Si la réponse à la dernière question est non, la page n'est pas prête : retravaille-la ou retire l'action. Si l'outil n'est pas disponible, fais cette relecture toi-même avec la même grille et écris dans le journal qu'aucun sous-agent n'a relu.

## 7. Vérifications avant le push

Tout doit passer en local avant le push. Aucune CI ne précède le déploiement : ces gates sont la seule barrière avant la production, une seule rouge interdit le push. Colle la dernière ligne de chaque commande dans le journal. « Ça build » ne suffit pas.

```bash
# Build de production (sans le catalogue interne). Attendu : « Complete! »
WAIMIA_INTERNAL_TOOLS=0 npx -y pnpm@9.15.0 build

# Gates lancés par la CI sur le build de production (job « seo » de .github/workflows/ci.yml)
node scripts/check-head.mjs
node scripts/check-jsonld.mjs
node scripts/check-sitemap.mjs
node scripts/check-redirects.mjs
node scripts/check-public-surface.mjs --prod
node scripts/check-seo.mjs
node scripts/check-hero-illustrations.mjs   # sans build
node scripts/check-static-quality.mjs
node scripts/check-internal-mesh.mjs        # rapport, ne bloque pas
node scripts/check-entrants-contextuels.mjs   # Q6 : moins de 3 liens contextuels entrants = push refusé
node scripts/check-silos.mjs                # silo de chaque contenu = premier thème au maillage

# Gates de contenu et de catalogue
node scripts/check-no-emdash.mjs
node scripts/check-ai-tells.mjs             # voix humaine : aucune nouvelle trace de texte IA (docs/directives/04)
node scripts/check-internal-links.mjs
node scripts/check-content-refs.mjs
node scripts/check-section-modules.mjs
node packages/papier/essai.mjs blog/<slug>  # chaque page créée ou révisée : elle se monte dans le design du site (voir ci-dessous)
node scripts/seo-routine/check-config.mjs   # si keywords.json, feeds.json ou competitors.json a changé
node scripts/seo-routine/check-calendar.mjs # toujours : le calendrier change chaque semaine. Lis aussi ses avertissements.

# Types : 8 erreurs existent déjà sur main (eeat-panel, pricing-tabs-showcase). N'en ajoute aucune.
npx -y pnpm@9.15.0 exec astro check
```

La CI lance aussi un build complet (job « build ») et les tests Playwright (job « e2e »), désormais après le push, sur `main`. Si tu as modifié autre chose que du contenu JSON, lance-les d'abord en local : `npx -y pnpm@9.15.0 build` puis la commande du job « e2e » de `.github/workflows/ci.yml`.

Preuve visuelle (GF-1) pour toute page créée ou dont la structure a changé : sers le build (`node scripts/serve-dist.mjs --port 4330 --root dist/client`), puis capture Playwright à 1440 px et 390 px ; vérifie que le H1 est visible, qu'il n'y a ni débordement horizontal ni erreur console.

**Design des pages.** Depuis le 25 décembre 2026, tout le site est dessiné par `packages/papier` : tu écris le JSON, la page, sa carte dans les listes et ses pages voisines se montent seules. `node packages/papier/essai.mjs <collection>/<slug>` (`blog`, `guides`, `comparatifs`, `services`…) monte la page sans construire le site et signale une phrase perdue, une image absente, une ancre morte ou un titre abîmé. Il demande Node 22.15 ou plus récent, et répond par le code 2 si la version est trop ancienne. Un défaut du contenu se corrige avant le push. Un défaut du modèle ne retient pas la livraison : recopie sa ligne dans le compte rendu.

**Pages qui n'existent qu'une fois** (accueil, `/tarifs`, `/audit-ia-pme`, `/contact`, `/services`, `/formations`, `/implantations`, `/agence`, `/technologies`, les listes de contenus…) : leur texte, leur titre et leur description sont dans `packages/papier/textes/<nom>.mjs`, pas dans `src/content/`. `src/data/pages/tarifs.json`, `src/content/audits/audit-ia-pme.json` et `src/content/formations/index.json` ne les alimentent plus. Un service, une ville, une formation ou un article de plus entre seul dans sa liste ; une page unique de plus s'ajoute dans `packages/papier/textes/plan-du-site.mjs` (`check-sitemap.mjs` le réclame).

**Pages dessinées pour leur adresse** : vingt-six pages servent leur propre maquette, texte compris (`DESSINEES`, dans `packages/papier/rend.mjs`). Ce sont `/services/agents-ia`, `/services/agent-vocal-ia`, `/services/agent-qualification-leads`, `/secteurs/comptabilite`, `/implantations/toulouse`, `/formations/claude`, `/cas-usages/support-sav`, `/demonstrations/site-web-intelligent`, `/lp/implementation-ia`, deux cas clients, six billets et actualités, trois guides, trois comparatifs et les pages de remerciement. Leur texte se corrige dans `packages/papier/textes/<nom>.mjs` ; dans leur fichier de `src/content/`, seuls le titre, la description, les dates et la catégorie comptent encore. `essai.mjs` donne le nom du fichier quand il monte l'une d'elles. Une correction de fait (prix, date, source) s'y fait comme ailleurs ; une refonte passe par une maquette.

## 8. Livrer : déploiement direct sur `main`

Décision de Simon du 11 novembre 2026 : la routine déploie elle-même, sans PR. `main` sert la production et Vercel ne construit que `main`. Les gates locaux de la section 7 sont la barrière d'avant ; la CI qui tourne ensuite sur `main` est un contrôle d'après, que tu surveilles et dont tu défais l'échec.

0. Tu ne soumets aucune URL aux moteurs. Une fois le push fait et la production déployée, la collecte suivante envoie les pages créées ou modifiées à IndexNow et à l'Indexing API (section 0), et la tâche Brave du dimanche soir suivant les prend dans le sitemap (section 12).
1. Restaure le board régénéré par le hook de commit : `git checkout docs/state/00-BOARD.md` avant chaque commit. Ne le commite jamais.
2. Ajoute les fichiers un par un (`git add <chemin>`), jamais `git add -A`.
3. **Commit 1, le contenu** (en français, message « SEO AAAA-MM-JJ : <actions> ») : pages, illustrations, `internal-mesh.ts`, `keywords.json`, redirections et dépublications éventuelles, avec le calendrier, le journal et le brouillon `docs/seo/posts/AAAA-MM-JJ.md` (sections 4.5, 9 et 5.7). Les entrées livrées y restent « en cours ». Le corps du message dit, par action, l'entrée du calendrier et la donnée qui la motive, la recherche lue (liens et dates) et les sources primaires.
4. **Synchroniser puis pousser** : `git fetch origin main`. Si `origin/main` a avancé (collecte du dimanche, autre commit), `git rebase origin/main` ; si le rebase apporte autre chose que `docs/seo/data/`, relance le build et les gates de la section 7 ; un conflit sur le calendrier ou le journal se résout en gardant les deux côtés (calendrier par `id`). Puis :
   `git -c credential.helper= -c credential.helper='!gh auth git-credential' push origin HEAD:main`
   Jamais `--force`, jamais de réécriture de l'historique de `main`. Si GitHub refuse le push (protection de branche, droits), ne contourne pas, ne touche à aucun réglage et n'ouvre pas de PR : pousse ton travail sur la branche `feat/seo-AAAA-MM-JJ`, et dis-le en première ligne du compte rendu.
5. **Commit 2, le suivi** (docs uniquement, il ne redéploie pas : `ignoreCommand`) : écris l'URL du commit de contenu dans le champ `pr` des entrées livrées, passe-les à « publié », relance `node scripts/seo-routine/check-calendar.mjs`, commite et pousse sur `main`.
6. **CI après push** : `gh run list --branch main --limit 5`, puis `gh run watch <id>` jusqu'à la fin du run du commit de contenu (Build, SEO, E2E, tests de la routine). Un check rouge se corrige par un seul commit ciblé ; s'il reste rouge, ou si tu n'en trouves pas la cause, annule (point 8).
7. **Production** : attends le déploiement en interrogeant waimia.com (marqueur du commit absent de la production courante, abandon après 20 minutes), puis vérifie : les nouvelles URL répondent 200, la page d'accueil répond 200, chaque ancienne URL redirigée répond 301 vers une cible en 200. Note chaque commande et son code dans le journal et le compte rendu ; sinon dis ce qui manque.
8. **Défaire une régression, sans attendre Simon** : CI rouge non corrigée, ou production dégradée (page d'accueil ou nouvelle URL qui ne répond pas 200 une fois le déploiement fini, rendu cassé constaté). `git revert --no-edit <sha du commit de contenu>`, push sur `main`, entrées du calendrier remises à « planifié », cause écrite dans le journal et en tête du compte rendu. Ni `vercel deploy`, ni API Vercel, ni rollback Vercel : on défait par `git`.
9. Toujours interdits : `vercel deploy`, l'API Vercel, l'auto-merge GitHub, `--force`, tout réglage de GitHub ou de ses branches.

Si, par exception, le jour n'a rien à livrer (section 4.4), le lot porte quand même le calendrier replanifié et l'entrée de journal qui dit pourquoi ; un lot qui ne touche que `docs/` ne redéploie pas.

## 9. Tenir le journal

Ajoute une entrée en haut de `docs/seo/journal.md`, en suivant le modèle qui s'y trouve. Une entrée par jour de session, même sans action (version courte du mardi au dimanche : créations, recherche lue avec dates, calendrier, limites ; les KPI et le bilan des actions ne se refont que le lundi). Elle contient : les KPI de la semaine, le bilan chiffré des actions précédentes, ce qui a été fait et pourquoi (l'entrée du calendrier, la règle de la section 4 et la donnée), la recherche en ligne de chaque contenu (requêtes cherchées, pages lues avec la date), pour chaque action ce qu'il faudra mesurer, sur quelle page, quelle requête, à partir de quelle semaine, l'état du calendrier (livré, prévu la semaine suivante, entrées ajoutées ou abandonnées et pourquoi, semaines d'avance), le lien vers le brouillon LinkedIn, la file Brave (section 11) et, le premier lundi du mois, le bilan mensuel (section 13). Si aucune création n'a été livrée, l'entrée dit laquelle des raisons de la section 4.4 s'applique.

La ligne « À mesurer » doit être vérifiable par la session suivante sans interprétation. Exemple : « `/services/automatisation-n8n`, requête "agence n8n" : position 11,4 et 120 impressions sur 28 jours au 5 octobre. Attendu : position sous 10. À juger à partir de 2026-W43. »

## 10. Si les données manquent

**La production de contenu ne dépend pas de la collecte.** Quelle que soit la panne décrite ci-dessous, tu livres la création et les révisions prévues au calendrier. Ce qui change : les décisions qui demandent une mesure récente attendent, et tu le dis.

**`latest.json` absent ou pas frais** (`freshness.mjs` répond `PAS FRAÎCHE` : plus de 48 heures, ou une étape en `erreur` autre que `gsc-generative-ai`). La collecte n'a pas tourné ou a échoué. Ne fabrique aucune donnée. Dans l'ordre :

1. Signale la panne en tête du compte rendu et dans le journal, avec la date de `generatedAt` et, si tu peux les lire, les runs du workflow (`gh api "repos/virtuoseweb/waimia-web/actions/workflows/seo-routine.yml/runs?per_page=10"`). Constate, n'explique pas : si aucun run `schedule` n'apparaît, écris cela et rien de plus. Puis relance la collecte une fois dans la journée : `gh workflow run seo-routine.yml` (c'est le seul workflow que la session relance), sans l'attendre : la session suivante lira le résultat. Si GitHub refuse l'appel, note-le et continue.
2. Relance en local, en simulation, les étapes qui n'ont pas besoin de secret, sans rien commiter sous `docs/seo/data/` :

   ```bash
   SEO_DATA_DIR=/tmp/seo-data node scripts/seo-routine/run.mjs --dry-run --only=feeds,competitors
   ```

   Tu as alors les flux et les concurrents du jour dans `/tmp/seo-data/`.
3. Produis le contenu prévu au calendrier pour la semaine (création et révisions), avec la recherche en ligne de la section 5.1, qui ne dépend d'aucune collecte.
4. Pour les chiffres, sers-toi de la dernière collecte disponible en donnant sa date à chaque fois. Ne rends aucun verdict sur les actions passées avec des données qui n'ont pas bougé : écris `non mesurable cette semaine`.
5. Ne fais pas passer devant le calendrier une révision dont le seul motif est une mesure périmée (position 8 à 20, CTR faible, page non indexée). Si la révision planifiée de la semaine repose sur une telle mesure, remplace-la par la révision suivante du calendrier dont le motif tient sans mesure (contenu daté par une actualité, requête à faire porter par une page).

**Search Console non configuré (`gscConfigured: false`, étapes `non configuré`).** Aucune mesure de performance ni d'indexation n'existe. Dans ce cas :

- pas de bilan chiffré des actions précédentes : écris `non mesurable` ;
- le calendrier s'applique normalement (création et révisions). Seules les révisions motivées par une mesure (« position 8 à 20 », « CTR faible », page non indexée) sont impossibles, faute de mesure ;
- rappelle en tête du compte rendu que la mise en route de `docs/seo/SETUP.md` reste à faire.

**Une étape en `erreur`.** Recopie le message de `steps.<étape>.error` dans le compte rendu. Les autres sections restent utilisables. Un flux en erreur trois semaines de suite (`feeds.feedsInError`) se retire de `docs/seo/feeds.json` dans la PR, avec la raison, et se remplace si un équivalent existe (vérifie-le avec `node scripts/seo-routine/feeds.mjs --check`).

**Indexing API en `erreur`, `interrompu` ou `quota atteint`.** Rien à faire côté contenu, et rien à resoumettre : les URL non acceptées repartent à la collecte suivante. Recopie `steps.indexing-api.error` ou `indexingApi.firstError` dans le compte rendu. Un 403 « n'est pas propriétaire » ou « n'est pas activée » demande une action de Simon (`docs/seo/SETUP.md`, étapes 1 et 2). Un `quota atteint` vient du plafond de 200 par jour, partagé avec virtuoseweb.fr. Si l'étape est `non configuré`, la mise en route n'est pas faite. Dans tous les cas, le sitemap et l'inspection d'URL continuent de fonctionner.

**Étape `brave-queue` en `erreur`** (`brave` vaut `null`). Le sitemap de production n'a pas pu être lu pendant la collecte. Sans conséquence : la tâche Brave calcule sa file elle-même (section 12). Signale-le seulement.

**IndexNow en « clé non déployée ».** Le fichier `public/<clé>.txt` n'est pas en ligne. Rien à faire côté contenu : signale-le.

## 11. Compte rendu final à Simon

Court, en français, sans jargon inutile. Du mardi au dimanche, seuls les blocs 3, 4, 5 et 6 sont attendus (les chiffres et le verdict hebdomadaires sont ceux du lundi). Cinq blocs, dans cet ordre (six le premier lundi du mois : le bilan mensuel de la section 13 se place après le bloc 2) :

1. **KPI** : clics, impressions, CTR, position sur 7 et 28 jours avec la variation ; nombre de pages indexées sur le total ; nombre d'URL notifiées à Google par l'Indexing API (`indexingApi.submitted`), présenté comme des notifications envoyées, pas comme des pages indexées ; date de la collecte lue (`generatedAt`) et verdict de fraîcheur. File Brave : le nombre d'URL que donne `node scripts/seo-routine/brave-queue.mjs --from-sitemap` au moment de la session, présenté comme « à soumettre par la tâche Brave », jamais comme soumis. Si une mesure manque, dis-le au lieu de l'omettre.
   Le lundi, ajoute sous ces chiffres le **tableau de pilotage** de la section 13 (« Objectifs de pilotage ») : pour chaque ligne mesurable cette semaine, la valeur lue, l'objectif du palier en cours et l'écart. Les lignes qui ne se mesurent qu'une fois par mois (Ahrefs, citations IA) reprennent la valeur du dernier bilan mensuel avec sa date. Une ligne sans mesure s'écrit `non mesuré` avec la raison, jamais une estimation.
2. **Ce qui a bougé** : les deux ou trois faits marquants (une requête qui entre dans les dix premiers, une page désindexée, un concurrent qui publie sur une requête suivie, une annonce qui touche une page), et le verdict des actions précédentes.
3. **Ce qui a été déployé** : le lien du commit de contenu, la ou les créations et les révisions (une ligne chacune : l'entrée du calendrier, la donnée qui la motive, ce que la recherche en ligne a montré), l'état de la CI sur `main`, le contrôle de waimia.com après déploiement (URL en 200, marqueur du commit), un éventuel revert avec sa cause, et le lien vers le brouillon LinkedIn (`docs/seo/posts/AAAA-MM-JJ.md`), que Simon relit et publie lui-même s'il le veut.
4. **État du calendrier** : ce qui a été livré cette semaine ; ce qui est prévu la semaine suivante ; les entrées ajoutées, avec la donnée qui les justifie ; les entrées abandonnées ou replanifiées, et pourquoi ; le nombre de semaines d'avance (`check-calendar.mjs`). Si aucune création n'a été livrée, la raison (section 4.4) vient ici, en première ligne.
5. **Décisions prises et gestes qui te restent** : d'abord les décisions que la session a tranchées seule (une ligne chacune : la décision, la donnée, comment la défaire) : idée reformulée ou abandonnée, fusion, redirection ou dépublication, page non indexée traitée, flux remplacé, silo ou section de repli, panne de collecte ; ensuite, sans attendre de réponse, les gestes que seul Simon peut faire de ses mains : page à « demander l'indexation » dans Search Console, volumes Semrush, relevé des liens entrants, erreur de l'Indexing API qui demande son compte (compte de service non propriétaire, API non activée), publication du post LinkedIn.

**Alerte Umami, tous les jours.** Avant le bloc 1 (ou le bloc 3 du mardi au dimanche), lis `docs/seo/data/umami/latest.json` et applique la règle de la section 15, « Alerte ». Si elle déclenche, sa ligne est la **première ligne** du compte rendu, et elle se répète chaque jour tant que le statut ne revient pas à `ok`. Le lundi, le bloc 1 donne en plus les chiffres Umami de la semaine (section 15, « Lecture »).

N'écris jamais « validé » ou « terminé » sans la sortie de commande correspondante.

## 12. Brave Search

Brave a son propre index. Ce qui suit a été vérifié le 4 octobre 2026.

**Ce que Brave propose, et ne propose pas.**

- Brave Search n'a ni API d'indexation, ni outil pour webmasters, ni IndexNow. Sa page d'aide officielle (<https://search.brave.com/help/brave-search-crawler>) indique un formulaire de soumission d'une page à la réexploration : <https://search.brave.com/submit-url>, une URL à la fois.
- Vérifié à l'écran le 4 octobre 2026 : le formulaire a un champ « Insert the URL to be re-fetched » et un bouton « Submit » ; la réponse attendue est « Success · Thank you for your submission ». Le bouton reste inactif après un envoi : il faut recharger la page avant l'URL suivante.
- Le robot de Brave ne s'annonce pas sous un user-agent distinct, n'explore pas une page inaccessible à Googlebot et respecte `noindex` (même page d'aide). Il n'y a donc rien à régler dans `robots.txt` pour lui.
- Son index est alimenté en partie par le Web Discovery Project : les utilisateurs du navigateur Brave qui ont choisi d'y participer.
- Le 4 octobre 2026, les 73 URL du sitemap ont été soumises une première fois à Brave, à la main.

Une soumission acceptée ne garantit ni exploration ni indexation, et la routine n'a aucune mesure de l'indexation chez Brave : n'écris jamais qu'une page y est indexée.

**Qui fait quoi.**

| Acteur | Rôle |
| --- | --- |
| Tâche planifiée « Soumission Brave hebdomadaire Waimia » (dimanche, 21 h 37 à Paris, depuis le 6 décembre 2026 : Simon est plus souvent devant son ordinateur le dimanche soir que le lundi matin) | Calcule sa file elle-même, puis la soumet au formulaire par le navigateur de Simon. Elle exige son ordinateur allumé. C'est une décision de Simon : avec la lecture Umami (section 15), c'est le seul usage de son navigateur dans toute la routine. Texte de la tâche : `docs/seo/prompts/brave.md`. |
| Collecte (`scripts/seo-routine/brave-queue.mjs`, dans `run.mjs`) | Calcule en plus la file des URL nouvelles ou dont le `lastmod` a changé depuis la collecte précédente, et l'écrit dans `latest.json > brave.toSubmit`. Ne soumet rien. La tâche l'ajoute à sa file quand elle existe ; elle n'en a pas besoin. |
| Session hebdomadaire de contenu (ce runbook) | Ne soumet rien, n'ouvre pas le formulaire. Reporte dans son compte rendu la taille de la file du moment (section 11). |

**La file est autonome.** Le 5 octobre 2026, la collecte planifiée n'est pas partie : `latest.json` n'avait pas de clé `brave`, la tâche a répondu « rien à soumettre », alors que 15 pages neuves étaient en ligne. Depuis, la tâche ne dépend plus de la collecte. Sa file est la réunion de deux listes :

1. les URL du sitemap de production (`https://waimia.com/sitemap-0.xml`, atteint par `https://waimia.com/sitemap-index.xml`) dont le `lastmod` date de **moins de 8 jours** ;
2. `brave.toSubmit` de `docs/seo/data/latest.json`, s'il existe.

Elle se calcule sans secret, sans état et sans rien écrire :

```bash
node scripts/seo-routine/brave-queue.mjs --from-sitemap --days=8
```

La sortie donne « À SOUMETTRE MAINTENANT » (40 URL au plus) et « À REPRENDRE » (le reste). Options : `--cap=40` (plafond par exécution), `--offset=40` (lot suivant), `--sitemap=<URL ou fichier>` (autre sitemap, ou sitemap enregistré), `--json`. Ordre de la file : celle de la collecte, puis les pages que la dernière inspection d'indexation ne connaissait pas (`docs/seo/data/state/gsc-index.json`, donc les pages nouvelles), puis les autres, les plus récentes d'abord.

Sans le repo ni le script, la même file se calcule à la main : ouvrir `https://waimia.com/sitemap-0.xml`, garder chaque `<loc>` dont le `<lastmod>` est postérieur ou égal à la date du jour moins 7 jours, les plus récentes d'abord, s'arrêter à 40.

**Pourquoi pas d'état.** Resoumettre à Brave une URL déjà soumise est sans conséquence : le formulaire demande une réexploration, rien de plus. La fenêtre de 8 jours recouvre donc volontairement celle de la semaine précédente, et une semaine manquée se rattrape en élargissant la fenêtre (`--days=15`).

**Plafond de 40 par exécution.** Le 4 octobre 2026, une vérification anti-robot est apparue vers 47 soumissions d'affilée. La tâche s'arrête à 40 et liste le reste « à reprendre ». Comme la tâche n'a pas de mémoire, ce reste ne revient pas tout seul la semaine suivante si son `lastmod` a plus de 8 jours : il se reprend dans une exécution séparée (plus tard dans la journée ou le lendemain, avec `--offset=40`), que Simon lance ou demande.

**Ce que vaut `lastmod`, et ses limites.** Le `lastmod` du sitemap vient de `src/lib/seo/lastmod.mjs` : la plus récente de deux dates, le champ `updatedAt` (sinon `publishedAt`) du fichier de contenu, et la date du dernier commit qui a touché le fichier source de la page, lue dans l'instantané `src/data/lastmod.generated.json`. Une page hub prend la date de son enfant le plus récent. Conséquences :

- la date est au jour près, et c'est celle du contenu, pas celle de la mise en ligne. Un push sur `main` plus de 7 jours après la date `updatedAt` de ses pages sort de la fenêtre avant d'être en production : ces pages n'arrivent alors que par la file de la collecte (`brave.toSubmit`), ou en élargissant la fenêtre ;
- une page modifiée sans que `updatedAt` change, et sans que l'instantané soit régénéré, ne sort pas ;
- un commit qui touche beaucoup de fichiers de contenu fait sortir toutes leurs pages : le 5 octobre 2026, après la refonte, 84 des 88 URL du sitemap avaient un `lastmod` de moins de 8 jours. Le plafond de 40 et l'ordre de la file (pages nouvelles d'abord) servent à cela ;
- une page pas encore déployée n'est pas dans le sitemap : rien à soumettre avant la mise en production.

**Procédure de soumission (tâche Brave uniquement).**

1. Calculer la file (commande ci-dessus, ou à la main). Y ajouter les URL que Simon a nommées dans sa demande, s'il y en a. Si la file est vide, s'arrêter et le dire.
2. Ouvrir <https://search.brave.com/submit-url> dans le navigateur de Simon. Si le navigateur est injoignable (ordinateur éteint, extension déconnectée), ne rien tenter d'autre : lister les URL qui n'ont pas pu être soumises et s'arrêter.
3. Coller une URL dans le champ « Insert the URL to be re-fetched », cliquer « Submit ». **Une URL à la fois.**
4. Vérifier que la page affiche « Success · Thank you for your submission ». Tout autre résultat (message d'erreur, page inchangée) est un échec : noter l'URL et ce qui s'est affiché, ne pas insister plus de deux fois.
5. **Recharger la page avant l'URL suivante** (le bouton reste inactif sinon), puis reprendre à l'étape 3.
6. **S'arrêter net devant toute vérification humaine** : captcha, case « je ne suis pas un robot », page d'attente, demande de connexion. Ne pas tenter de la résoudre ni de la contourner, ne saisir aucun identifiant. Noter à quelle URL elle est apparue ; tout ce qui suit est « à reprendre ». **Exception, à ne pas confondre** : après chaque clic sur « Submit », le formulaire affiche lui-même « Verifying you're a human being » pendant quelques secondes, puis « Success » (constaté sur 16 soumissions le 5 octobre 2026). C'est son fonctionnement normal, sans aucune action demandée : attendre jusqu'à 30 secondes. Ne s'arrêter que si « Success » n'arrive pas dans ce délai, ou si une épreuve à résoudre apparaît.
7. S'arrêter à 40 soumissions, même si tout se passe bien.
8. Terminer par un compte rendu à Simon : comment la file a été calculée (script ou à la main, date, nombre d'URL trouvées) ; nombre d'URL soumises avec « Success » ; liste des échecs avec le message vu ; liste « à reprendre » (au-delà de 40, ou après une vérification humaine, ou navigateur injoignable).

**Ce que la tâche ne fait jamais.** Appeler l'adresse du formulaire directement (requête HTTP, script, `curl`) : la soumission passe par la page, dans le navigateur, comme le ferait Simon. Soumettre autre chose qu'une URL de `https://waimia.com` présente dans le sitemap de production ou dans la file de la collecte. Modifier le repo. Écrire qu'une page est indexée chez Brave.

**Reste de l'ancien fonctionnement.** `docs/seo/data/state/brave.json` (état de la file de la collecte) est créé à la première collecte qui inclut l'étape `brave-queue` : elle enregistre le sitemap courant comme déjà vu et sort une file vide. Pour remettre tout le sitemap dans la file de la collecte, après une refonte par exemple : `node scripts/seo-routine/run.mjs --brave-all`, à la demande de Simon seulement.

## 13. Bilan mensuel

**Quand.** Le premier lundi de chaque mois, la session ajoute un bilan mensuel au compte rendu (section 11) et à l'entrée de journal de la semaine. Si la session de ce lundi n'a pas tourné, le bilan se fait à la session suivante. Premier bilan : le lundi 2 novembre 2026 (le 5 octobre 2026, une seule collecte existe).

**Référence.** Deux points fixes, à citer tels quels :

- avant la refonte, du 30/06 au 29/09/2026 (92 jours) : 16 clics, 322 impressions ;
- collecte du 4 octobre 2026 (2026-W40) : 38 pages indexées sur 73, 14 « détectée, non indexée », 15 inconnues de Google, 4 « explorée, non indexée », 2 vues en noindex.

La référence d'avant refonte couvre 92 jours et le bilan 28 : donne les deux chiffres avec leur durée, sans les présenter comme des périodes égales.

**Ce que le bilan contient.**

1. L'évolution sur quatre semaines, chiffres de `performance.kpi.last28` (28 derniers jours contre les 28 précédents) et des archives `docs/seo/data/AAAA-Www/summary.json` des quatre dernières collectes :
   - clics, impressions, CTR, position moyenne ;
   - pages indexées sur le total, et répartition par motif (`indexation.byCoverageState`), comparées à la collecte d'il y a quatre semaines et à la référence du 4 octobre 2026 ;
   - position des mots-clés de priorité 1 de `keywords.json` (`keywords.rows`), semaine par semaine, avec ceux qui sont entrés ou sortis des dix et des vingt premiers. Les archives d'avant la collecte du 27 décembre 2026 ne comptaient pas les ancres avec leur page : pour « claude pro vs team », « claude team vs claude pro » et « claude team vs pro », compare au `previousPosition` du résumé récent, pas aux archives.
2. Ce qui a marché et ce qui n'a pas marché : les verdicts `gagné`, `stable` et `perdu` des actions du mois (section 3), avec leurs chiffres, et les pages restées non indexées malgré une action.
3. Les changements décidés, faits dans le lot du jour avec leur justification chiffrée :
   - `docs/seo/keywords.json` : mots-clés à ajouter (requêtes réelles vues dans `topQueries`), à retirer (aucune impression sur le mois, hors de l'offre), cibles ou priorités à corriger ;
   - `docs/seo/feeds.json` : flux tombés ou sans entrée utile sur le mois, sources à ajouter ;
   - `docs/seo/competitors.json` : concurrents qui ne publient plus ou ne se classent sur aucune requête suivie, concurrents réels à ajouter ;
   - `docs/seo/calendrier-editorial.json` : idées restées sans suite depuis plus de deux mois (à planifier ou à abandonner avec la raison), types de contenu qui gagnent ou qui perdent d'après les entrées « mesuré », cadence tenue ou non ;
   - ce runbook : règle qui n'a jamais servi, seuil trop large ou trop strict, consigne ambiguë.

   Après toute modification des fichiers JSON : `node scripts/seo-routine/check-config.mjs` et `node scripts/seo-routine/check-calendar.mjs`.
4. Le relevé des citations IA, une fois par mois (jamais chaque semaine), à la main, sans nouveau script. La collecte par API donne les clics et les impressions des réponses IA de Google (`generativeAi`), sans dire sur quelles requêtes, et ne voit ni ChatGPT, ni Perplexity, ni Claude : ce relevé comble le trou, sur environ 8 requêtes :
   - les 5 premières requêtes distinctes de `performance.strikingDistance` du dernier `summary.json`, puis « roi ia », « claude skills » et « agence geo » ;
   - instrument : les outils de recherche et de lecture web de la session (recherche web, lecture de page), jamais le navigateur de Simon ni une session ouverte à son nom. Pour chaque requête, lis la SERP Google avec cet outil : un AI Overview est-il affiché (oui ou non) ; waimia.com est-il cité (oui ou non) ; URL waimia.com citée, si oui ; concurrents cités ;
   - si l'outil ne rend pas la SERP comme un navigateur (bloc AI Overview absent du texte rendu, page de consentement, vérification anti-robot), n'en déduis rien : écris `"googleAiOverview": null` et la raison dans `abstention.google`, sans contourner le blocage ni répondre de mémoire, et passe à la requête suivante ;
   - Perplexity et ChatGPT : seulement s'ils répondent sans connexion. Sinon, écris `null` et l'abstention de la source (`"connexion requise"`), sans la remplacer par une réponse de mémoire ni par un chiffre ;
   - stocke le relevé dans `docs/seo/data/AAAA-Www/citations-ia.json`, dans le dossier de la collecte lue pour ce bilan (celui de `latest.json`), un tableau `queries` avec par requête `query`, `date`, `googleAiOverview`, `waimiaCite`, `urlCitee`, `concurrentsCites`, `perplexity`, `chatgpt` et `abstention`. Une valeur non observée vaut `null`. `abstention` est un objet par source, par exemple `{ "google": null, "perplexity": "connexion requise", "chatgpt": "connexion requise" }` : `null` quand la source a été lue, sinon la raison ;
   - dans le bilan, ne compare au relevé du mois précédent que les requêtes présentes dans les deux relevés : citations gagnées, perdues, nouveaux concurrents cités. Liste à part les requêtes entrées ou sorties du panier (les 5 de `strikingDistance` changent d'un mois à l'autre), sans les compter comme un gain ou une perte. Une source en abstention d'un côté ne se compare pas. Aucun chiffre estimé.
5. Les liens entrants, une fois par mois, sans nouveau script. L'API Search Console (quatre services : Search Analytics, Sitemaps, Sites, URL Inspection, d'après https://developers.google.com/webmaster-tools/v1/api_reference_index, lu le 15 octobre 2026) n'expose ni le rapport « Liens » ni les « Actions manuelles » : la session ne les mesure pas et n'ouvre pas la console. Écris une ligne « Liens entrants » dans le bilan avec trois valeurs relevées par Simon dans Search Console (rapport Liens ; Sécurité et actions manuelles) : le nombre de domaines référents, les nouvelles ancres de spam (vente de backlinks, casino, adulte) et l'état des actions manuelles. Une valeur que Simon n'a pas fournie s'écrit `non relevé`, avec la raison, jamais estimée. Compare au relevé du mois précédent. Ne désavoue rien : `docs/seo/disavow-candidats-2026-10-13.txt` ne part à Google que sur une action manuelle constatée (`docs/audits/2026-10-13-strategie-seo-geo.md`, action 3), et cette décision revient à Simon.
6. Les prix de Claude, une fois par mois (Q6, 7 décembre 2026). Relis `https://claude.com/pricing` et la page tarifs de l'API, compare au tableau du hub prix (`src/content/guides/claude-fonctionnalites-pme.json`), corrige ce qui a changé et date le tableau (« prix relevés le JJ/MM/AAAA »). Un prix qui change ajoute une ligne à la section « Historique des prix » du hub, avec l'ancien prix, le nouveau, la date et la source ; un mois sans changement ne change que la date de relevé. Aucun prix de mémoire : une page illisible s'écrit `non relevé` avec la raison.

7. Le tableau mensuel GSC × Umami × leads, en annexe de l'entrée de journal du bilan. Une ligne par semaine du mois, à partir des fichiers déjà écrits, sans nouvelle collecte :
   - GSC (`docs/seo/data/AAAA-Www/summary.json`) : clics et impressions sur 7 jours ;
   - Umami (`docs/seo/data/umami/AAAA-MM-JJ.json`, lecture du dimanche) : visiteurs réels, visites, et les visiteurs des référents `google.com`, moteurs d'IA (`chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`) et autres, lus dans `referrers` ;
   - leads : le nombre d'événements `contact_submitted` lu dans `events`.

   Limite à écrire telle quelle : la lecture Umami relève les événements et les référents séparément, sans les croiser. Les leads ne sont donc pas répartis par canal ; ne déduis jamais un canal de lead de la part de trafic d'un référent. Une semaine sans fichier Umami `ok` s'écrit `non lu` dans ses colonnes Umami.
8. La revue des objectifs de pilotage (tableau ci-dessous) : valeur du mois contre le palier atteint, et, si un palier est manqué, la cause lue dans les données. Au bilan qui suit chaque palier (30, 60, 90 jours), réécris les objectifs restants dans ce tableau avec la date et la raison ; c'est la règle du pack : si à 60 jours les domaines référents réels sont sous 12, les objectifs de trafic sont divisés par 2.

**Objectifs de pilotage** (pack SEO/GEO du 6 décembre 2026, chap. 13.2 ; base : 28 jours au 20 novembre 2026, GSC et Ahrefs). Ce sont des hypothèses de pilotage, pas des promesses. Paliers : 30 jours au 20 décembre 2026, 60 jours au 19 janvier 2027, 90 jours au 18 février 2027.

| KPI | Base | 30 j | 60 j | 90 j | Où le lire |
| --- | --- | --- | --- | --- | --- |
| Clics organiques sur 28 jours | 65 | 120 | 250 | 500 | `performance.kpi.last28` |
| Impressions sur 28 jours | 14 893 | 18 000 | 25 000 | 35 000 | `performance.kpi.last28` |
| Position moyenne | 30,1 | 27 | 22 | 18 | `performance.kpi.last28` |
| Requêtes en top 10 (au moins 10 impressions) | à mesurer (environ 15) | 25 | 45 | 70 | `performance.topQueries` (25 lignes au plus : écrire « au moins N » si la liste est pleine) |
| Taux d'indexation du sitemap | 78,5 % (212 sur 270) | 85 % | 90 % | 95 % | `indexation.indexed` sur `indexation.sitemapUrlCount` |
| Pages indexables sans impression | 119 | 90 | 60 | 40 | `performance.topPages` croisé avec le sitemap ; sinon `non mesuré` |
| Domaines référents réels | environ 3 | 12 | 20 | 25 | Ahrefs, bilan mensuel (point 5) |
| DR | 9 | 10 | 12 | 15 | Ahrefs, bilan mensuel |
| Citations GEO | 0 mesuré | base | +3 | +8 | `citations-ia.json` (point 4) |
| Impressions et clics venus des réponses IA de Google sur 28 jours | base : première collecte (27/12/2026) | non mesuré | à fixer au bilan du 4 janvier 2027 | à fixer au bilan du 4 janvier 2027 | `generativeAi.kpi.last28` |
| Leads organiques par mois | 0 demande de contact confirmée du 1/08 au 24/11/2026 | base | 3 | 8 | Umami `contact_submitted` (point 7), sans attribution de canal ; une vraie demande se confirme par l'alerte `[Lead]` reçue par Simon |
| Demandes de devis formation par mois | non mesuré | 1 | 2 | 4 | non collecté par la routine : `non mesuré` tant qu'aucune source n'est écrite dans `docs/seo/data/` |

Si une collecte du mois manque, dis laquelle et fais le bilan sur les semaines disponibles. Aucun chiffre estimé.

## 14. Actualités : publier, diffuser, suivre

Depuis le 24 octobre 2026, un billet qui répond à un événement précis est une **actualité** : `type: "actualite"` dans `src/content/blog/<slug>.json`. Les autres billets restent des articles de fond.

### 14.1 Publier une actualité

- `publishedAt` et `updatedAt` portent l'heure et le fuseau (`2026-10-24T15:36:10+02:00`). `publishedAt` est l'instant réel de mise en ligne (heure du push sur `main`), jamais une heure choisie. `updatedAt` change seulement quand le texte change réellement, et n'est jamais antérieur à `publishedAt` ni dans le futur.
- Titre de 110 caractères au plus. Auteur identifié (`author`, avec sa page `/equipe/<auteur>`). Illustration `heroIllustration` d'au moins 1 200 px de large.
- Le billet garde son URL `/blog/<slug>`. Il apparaît sur `/actualites`, dans `/actualites/rss.xml` (texte complet), dans `/sitemap-news.xml` pendant 48 heures, et porte un `NewsArticle` (jamais un `Article` en plus). Aucun autre billet n'émet de `NewsArticle`.
- Garde-fou : `node scripts/check-news.mjs` (étape de la CI, sur le build).

### 14.2 Ce qui est diffusé, et par quoi

| Canal | Déclencheur | Ce qu'il fait | Limite |
| --- | --- | --- | --- |
| IndexNow | `.github/workflows/indexnow-deploy.yml`, après chaque déploiement de production | envoie les URL nouvelles ou au lastmod modifié (Bing, Yandex, Seznam, Naver) | Google n'y participe pas ; lastmod au jour près |
| Sitemap news | servi à la demande, `src/pages/sitemap-news.xml.ts` | 48 dernières heures, au plus 1 000 URL | Google ne le lit que pour un site inscrit à Google Actualités (Publisher Center) |
| Flux RSS | `/rss.xml`, `/blog/rss.xml`, `/actualites/rss.xml` | texte complet (`content:encoded`), auteur, thèmes | un flux n'est lu que par ceux qui s'y abonnent |
| Routine hebdomadaire | dimanche soir | filet de sécurité : renvoie ce qui n'est pas parti | n'envoie rien de plus que le workflow de déploiement |

### 14.3 Ce que Simon doit faire lui-même (aucune API)

1. Inscrire le site dans le **Publisher Center de Google Actualités** (news.google.com/publisher-center) et y déclarer le flux `/actualites/rss.xml` : c'est la seule voie vers l'application et la page Google Actualités. Google ne garantit aucune inclusion.
2. Dans Search Console, vérifier que les trois rapports existent (Performances : Recherche, Discover, Google Actualités). Discover n'apparaît qu'après les premières impressions.
3. Soumettre `/sitemap-news.xml` dans Search Console (Sitemaps). La routine ne soumet que `sitemap-index.xml`.

### 14.4 Suivre

- `scripts/seo-routine/gsc-news.mjs` (étape `gsc-news` de la routine) relève sur 28 jours, contre les 28 précédents, les impressions et clics de `discover`, `googleNews` et `news`, par page. « Aucune donnée » est un résultat normal tant que Google ne montre pas le site : ne pas le lire comme une panne.
- L'apparence **« À la une »** (Top stories) n'a pas de valeur dans l'API. Elle se suit à la main dans l'interface Search Console, filtre « Apparence dans les résultats de recherche » quand la propriété le propose. Ne pas inventer de chiffre à partir de l'API.
- Lecture : une actualité qui n'a aucune impression au bout de sept jours n'est pas un échec de la technique (les trois rapports ne se remplissent que si Google la montre) ; regarder d'abord si la page est indexée (`gsc-index`), puis la position sur la requête de l'événement.

## 15. Umami : audience lue dans le tableau de bord

Umami Cloud (offre gratuite, sans cookie) mesure l'audience de waimia.com depuis le 10 novembre 2026 : visiteurs, pages, référents, et les événements posés par `src/components/seo/Provenance.astro` et `src/scripts/papier-formulaires.ts` (`cta_audit`, `cta_ressource`, `contact_submitted`, `lecture_25` à `lecture_90`). L'offre gratuite n'a pas d'API. Décision de Simon du 6 décembre 2026 : garder Umami Cloud tel quel et lire son tableau de bord une fois par semaine, dans son Chrome où il est connecté, plutôt qu'auto-héberger Umami. Le passage à une instance auto-hébergée (Vercel et Neon, avec API) reste possible le jour où il faudra suivre plusieurs sites ou garder plus de 6 mois d'historique.

**Qui fait quoi.**

| Acteur | Rôle |
| --- | --- |
| Tâche planifiée « Lecture Umami hebdomadaire Waimia » (dimanche, 21 h 13 à Paris) | Ouvre deux pages du tableau de bord (vue d'ensemble et événements, 7 derniers jours, segment « Visiteurs réels (hors Singapour et Chine) »), en relève le texte, écrit `docs/seo/data/umami/latest.json` et `docs/seo/data/umami/AAAA-MM-JJ.json`, puis pousse ces seuls fichiers sur `main` (sous `docs/`, aucun redéploiement). Ne saisit jamais d'identifiant, ne lit ni cookie ni jeton, n'appelle aucune adresse d'Umami hors du navigateur. Texte : `docs/seo/prompts/umami.md`. |
| Session quotidienne (ce runbook) | Lit `latest.json` chaque jour pour l'alerte ; le lundi, en tire les chiffres de la semaine. N'ouvre jamais Umami. |
| Simon | Se reconnecte à Umami Cloud dans Chrome quand l'alerte le demande. |

**Statuts.** `ok` (lu, segment appliqué) ; `segment_absent` (lu, mais robots compris : chiffres à ne pas comparer aux semaines `ok`) ; `reconnexion_requise` (page de connexion ou session expirée) ; `navigateur_injoignable` (Mac éteint ou en veille, Chrome fermé, extension déconnectée) ; `erreur` (page ouverte, chiffres illisibles : interface changée). Hors `ok` et `segment_absent`, les chiffres valent `null`.

**Alerte.** La tâche du dimanche envoie elle-même une notification à Simon quand elle ne peut pas lire. La session reprend l'alerte dans son compte rendu, en première ligne, tous les jours jusqu'au retour à `ok` :

| Ce que tu lis | Première ligne du compte rendu |
| --- | --- |
| `status: "reconnexion_requise"` | « ACTION SIMON : reconnecte-toi à Umami Cloud dans Chrome (https://cloud.umami.is, compte contact@virtuoseweb.fr), puis relance la tâche « Lecture Umami hebdomadaire Waimia ». Dernière lecture réussie : <date du dernier fichier `ok`>. » |
| `status: "navigateur_injoignable"` | « ACTION SIMON : la lecture Umami du dimanche n'a pas trouvé Chrome. Laisse ton Mac allumé avec Chrome ouvert le dimanche soir, ou relance la tâche « Lecture Umami hebdomadaire Waimia ». » |
| `status: "erreur"` | « Lecture Umami en échec : <`note`>. La tâche est à revoir (`docs/seo/prompts/umami.md`). » |
| `latest.json` absent, ou `readAt` de plus de 8 jours | « ACTION SIMON : aucune lecture Umami depuis <date de `readAt`, ou « jamais »>. La tâche du dimanche n'est pas partie ou n'a pas pu écrire : vérifie qu'elle est active et que ton Mac est allumé le dimanche soir. » |
| Deux dimanches de suite sans `ok` | Ajoute à la ligne : « Deuxième semaine sans mesure d'audience. » |

L'alerte ne bloque rien : la production de contenu continue. Tu ne relances pas la tâche toi-même et tu n'ouvres jamais Umami.

**Lecture, le lundi.** Dans le bloc 1 du compte rendu : visiteurs, visites, pages vues, taux de rebond et durée de visite de la semaine, comparés au fichier daté précédent quand les deux sont `ok` (variation calculée par toi, pas relevée sur la page) ; les 3 premières pages et les 3 premiers référents ; les événements par nom. `contact_submitted` supérieur à 0 vient en tête du bloc : « X demande(s) de contact cette semaine ». Rapproche les pages vues des clics Search Console de la même semaine sans les additionner : ce sont deux mesures différentes. Ne compare jamais une semaine `segment_absent` à une semaine `ok`.

