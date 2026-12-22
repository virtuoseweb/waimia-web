# Goal : chaque page et chaque modèle de page à 10/10 (décembre 2026)

Demande de Simon du 11/12/2026 : améliorer chaque page et chaque modèle de page (funnel, contenu, design) avec les skills Anthropic, le skill `waimia-illustration` et le dossier Drive du pack, revoir les sections et leur ordre, ajouter celles qui manquent, améliorer les sections servies par la bibliothèque interne et le DS Studio, réécrire le contenu jusqu'à ce qu'un juge adversarial donne 10/10 en SEO, GEO, design, contenu et marketing, et faire tout ce qui manque au site, sauf backlinks, annuaires et avis (notoriété).

Précision de Simon du 11/12/2026, pour chaque page et pour la stratégie : « itère jusqu'à ce que ça soit parfait ». Aucun plafond de passes : la boucle juge puis révision continue tant qu'un critère échoue et qu'une révision peut le faire passer.

Statut : fixé le 11/12/2026. Règle des 3 semaines levée pour tout le goal, sauf les pages du top 10 GSC (réponse de Simon : « Oui, lève-la ») ; levée aussi pour ces pages le 14/12/2026 (§15).

## 1. Texte à fixer comme goal

> **Terminé quand** la stratégie (section 3 bis), chaque type de page (modèle), puis chaque page indexable du sitemap servi, est dans l'un de ces trois états, consigné dans `docs/state/30-registre-excellence.md` et dans le registre R3 du dossier Drive du pack (`1XvlqqYpapqe22vYcTzQC_uGHZW_zax8h`), avec une ligne par élément :
> 1. **10/10** : le juge (section 3) a validé tous les critères de la grille (section 2) sur le build de production servi, chaque critère avec sa preuve citée ; la PR est fusionnée, la CI est verte et waimia.com est contrôlé après la fusion ;
> 2. **bloquée** : seulement quand le critère qui échoue ne dépend plus d'une révision mais d'un élément extérieur (fait introuvable dans une source, décision de Simon, preuve client absente, accès manquant) ; la dépendance est nommée avec la question exacte à poser, et l'élément repart dans la boucle dès qu'elle est levée ;
> 3. **écartée** : raison sourcée (page à fusionner avec redirection 301, `noindex` voulu, page interne, page légale hors grille marketing).
>
> Hors périmètre : backlinks, annuaires, avis clients et fiche d'établissement (notoriété). Les critères GEO ne portent donc que sur ce qui se voit dans la page.

## 2. Grille du juge (figée avant le premier lot)

10/10 sur un axe signifie que tous ses critères passent. Un critère est binaire et porte son instrument. La grille ne change qu'avec une décision consignée ici, datée.

| Axe | Critère | Instrument |
| --- | --- | --- |
| SEO | Une requête cible par page, sans cannibalisation, présente dans le title (≤ 60), le H1 et les 100 premiers mots | `docs/seo/keywords.json`, `s90-measure.py` sur `dist/client` |
| SEO | Description ≤ 160, canonical, sitemap cohérent | `check-head`, `check-seo`, `check-sitemap` |
| SEO | JSON-LD valide, sans doublon de type | `check-jsonld`, compte de `"@type"` dans le HTML |
| SEO | Chaque recommandation Ahrefs et Semrush qui vise la page (pack Drive, `docs/seo/semrush/`) est appliquée, ou écartée avec sa raison sourcée | registre, ligne de la recommandation |
| SEO | 3 sources de liens contextuels entrants au moins, et des liens sortants vers le pilier et le service du silo | `check-entrants-contextuels`, `check-tunnels`, `check-silos` |
| GEO | Réponse directe en tête (définition ou réponse de 40 à 60 mots) | lecture du HTML servi |
| GEO | Faits datés et sourcés dans l'encadré Sources, tableau ou liste quand le sujet compare | lecture du HTML servi |
| GEO | Auteur signé, date de mise à jour, entité Waimia nommée (siège, fondateur) | HTML servi, JSON-LD |
| GEO | FAQ de questions réelles, réponses autonomes | relevé des questions (GSC, aperçus IA, panel `geo-tracking.csv`) |
| Design | GF-1 à 1440 px et à 390×844 : hiérarchie, équilibre, aucun débordement horizontal | capture et styles calculés (opacity, transform) |
| Design | Bas des CTA du hero au-dessus de la ligne de flottaison à 390×844 | mesure `getBoundingClientRect` |
| Design | Sections du catalogue seulement, rythme des fonds par rôle, illustration de hero propre au contenu | `check-page-rhythm`, `check-hero-illustrations`, `check:section-modules` |
| Design | Contraste AA, cibles tactiles, navigation au clavier | skill `design:accessibility-review` |
| Design | La page atteint la cible de la fiche de son type dans `docs/state/33-refonte-visuelle.md` (hiérarchie, rythme des fonds, photo, illustration), jugée sur les captures du build servi à 1440 et 390×844 (ajout du 11/12/2026, section 8) | captures, fiche du type dans 33-, skills `design:design-critique` et `frontend-design` |
| Contenu | Directive 04 : voix de Simon, aucune trace de fabrication, typographie française | `check-ai-tells`, `check-no-emdash` |
| Contenu | Aucun fait, chiffre, client ou prix inventé ; chaque fait a sa source | relecture du juge contre les sources |
| Contenu | Les champs `_en` du JSON restent cohérents avec le français (le site est servi en français seulement) | relecture du juge |
| Marketing | Un CTA principal accordé à l'étape du funnel (découverte vers lead magnet, considération vers audit gratuit, sauf les contenus, qui gardent l'appel de 15 min de D31 (R1, 03/12), décision vers tarifs ou contact) | relecture du juge, carte du funnel (section 4) |
| Marketing | Preuve sur toute page commerciale : cas client réel ou étude de cas du marché sourcée | `src/content/cases/`, pages secteurs |
| Marketing | Objection principale traitée, prix canoniques, aucun lien Cal payant | `check-pricing`, recherche `cal.com` |
| Marketing | Le formulaire ou le lead magnet de la page aboutit | e2e sur le build servi, test de livraison (faux Resend) |
| SEO | Aucune autre page du site ne reçoit d'impressions GSC sur la requête cible de la page, sauf écart écrit au registre avec sa raison (ajout du 11/12/2026, section 8) | export GSC requête × page de la semaine (`docs/seo/data/<semaine>/`) |
| SEO | Title et description écrits pour le clic : une page qui a des impressions et un CTR sous la médiane du site dans sa tranche de position (1 à 3, 4 à 10, 11 à 20) reçoit un title et une description réécrits, hors pages protégées ; tant que cette médiane vaut 0 (73 clics sur 28 jours en W50), la règle vise les pages en position moyenne 1 à 10 qui ont au moins 50 impressions sur 28 jours et aucun clic (seuil de 50 fixé par Claude sous la délégation du 10/12, révisable) (ajout du 11/12/2026, section 8) | export GSC de la semaine, registre |

## 3. Le juge

- Un `reviewer` Opus en contexte neuf, qui ne reçoit ni le brief ni le raisonnement de l'auteur. Il ne sait pas que la cible est 10.
- Il juge le build de production servi (`node scripts/serve-dist.mjs --root dist/client`) : HTML, captures, mesures. Jamais le JSON source seul.
- Il rend une ligne par critère : passe ou échoue, la preuve, la correction attendue. La note d'un axe est le nombre de critères passés ramené sur 10.
- L'auteur ne se juge pas lui-même. On itère jusqu'à 10/10, sans plafond de passes. Chaque passe repart d'un juge neuf, pour qu'aucun juge ne s'habitue au texte qu'il a déjà lu.
- Un élément passe en « bloquée » uniquement si deux passes de suite échouent sur le même critère pour une cause extérieure à la page (voir section 1, état 2). Un échec qu'une révision peut corriger n'est jamais une raison de s'arrêter.

## 3 bis. La stratégie, jugée comme une page

Avant les modèles, le même juge note la stratégie elle-même jusqu'à 10/10 : la carte du funnel, l'ordre canonique des sections par type de page, la répartition des requêtes entre les pages (sans cannibalisation), le maillage entre silos et la grille de la section 2. Critères :

- chaque page a une place et une seule dans le funnel ;
- chaque requête de `keywords.json` a une page cible, et une seule ;
- chaque type de page a un ordre de sections justifié par le rôle de chaque section ;
- chaque critère de la grille a un instrument qui peut échouer, prouvé par une falsification ;
- rien n'y contredit une décision consignée de Simon (`R1-decisions.md`, `docs/state/25-` et `26-reponses-simon-*`).

Ajout du 11/12/2026, sur demande de Simon (« y'a aussi les refontes visuelles, le juge doit aussi noter cette partie-là ») : la stratégie comprend le plan de refonte visuelle par type de page (`docs/state/33-refonte-visuelle.md`), fondé sur des captures du build de production servi à 1440 et 390×844. Le juge le note sur un huitième critère : les quatre critères Design de la section 2 ont une cible et un instrument par type ; les décisions D28, D31 et D32 sont tenues ; les tokens restent figés ; chaque diagnostic cite une capture ou une mesure ; illustrations en moteur B ; aucune contradiction avec l'ordre des sections ; un lot et une page témoin par type.

Brief du juge figé le même jour (huit critères binaires, note = critères passés sur 8 ramenée à 10). Une mutation que les contrôles du document ne font pas rougir n'est un défaut que si elle vise une propriété que le document affirme contrôler ; le reste se vérifie à la main contre les sources.

## 4. Ordre

0. Finir le lot en cours (guides IA image et IA vidéo, menu Modèles IA à 4 colonnes) jusqu'en production.
1. **Inventaire.** Recompter sur le sitemap servi : au 11/12, `site-pages.generated.ts` liste 377 routes (blog 133, ressources 104, services 55, secteurs 16, cas clients 14, implantations 11, cas d'usage 9, LP 7, etc.). Une ligne par type de page et par page dans le registre. Relire le pack Drive (P01 à P11, annexes A01 à A11, R1, R2) et reprendre les tâches de R2 encore ouvertes au lieu de les recréer. Consigne de Simon du 11/12/2026 : « suis les reco Ahrefs et Semrush qui sont normalement dans le Drive ». Les annexes A01 (Ahrefs du 23/11), A03 et A04 (exports du 26 et du 30/11), A06 (Semrush et Ahrefs du 30/11 au soir), A08 (exploitation complète Semrush et Ahrefs), P04 (audit technique) et P05 (marché et mots-clés), avec `docs/seo/semrush/`, sont lues en entier. Chaque recommandation y reçoit une ligne du registre : déjà faite sur `main`, à faire (avec sa page), ou écartée avec sa raison. Elle prime sur l'intuition du juge pour le choix de la requête cible.
2. **Carte du funnel.** Chaque type de page reçoit son étape, son CTA principal et sa page suivante.
3. **Audit du catalogue face aux besoins** (225 types de section) : pour chaque type de page, l'ordre canonique des sections par rôle (accroche, réponse, preuve, méthode, offre, objections, FAQ, CTA) et les sections qui manquent. Améliorer une section existante passe avant en créer une. Toute nouvelle section ou variante est une tâche dédiée : DS Studio, `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue. Les tokens restent figés.
4. **Modèles canoniques** (templates-as-data, `src/lib/templates/`) : jugés sur une page témoin par type. Leur passage à 10/10 fait monter toutes les pages du type.
5. **Pages une à une, par valeur** : d'abord celles qui convertissent (accueil, services, audit, tarifs, LP, contact), puis piliers, secteurs et implantations, puis guides, comparatifs et outils, enfin blog et actualités.
6. **Ce qui manque au site**, hors notoriété : pages, outils, lead magnets, versions EN, performance, accessibilité, relevés du pack et des audits. Chaque manque devient une ligne du registre.

## 5. Règles

- Pages protégées : toute page classée dans le top 10 pour une requête suivie, d'après GSC (requête par requête, pas la position moyenne de la page) ou le relevé GEO (par exemple `/services/integration-claude`, 1re en organique sur P04 le 10/12, alors que sa position moyenne GSC sur 28 jours est 21,9). Depuis la décision du 14/12/2026 (§15), leur title, leur H1 et leur requête peuvent changer : relevé GSC requête par requête avant, relevé à J+28, retour arrière si une requête baisse.
- Site monolingue français (`astro.config.mjs`, `locales: ['fr']`) : aucun critère hreflang ni page anglaise à juger ; les champs `_en` restent tenus à jour pour une ouverture future.
- Illustrations : skill `waimia-illustration`, moteur B (SVG) uniquement, jamais l'API Images d'OpenAI.
- Skills par axe : `marketing:seo-audit`, `optimiser-une-page-seo`, `design:design-critique`, `design:accessibility-review`, `frontend-design`, `design:ux-copy`, `marketing:brand-review`, `prouver-une-page`, `ecrire-un-brief`, `integrer-un-lot`.
- Une branche et une PR par lot ; 3 workers au plus ; un build à la fois ; deux écrivains, deux worktrees.
- Aucun fait inventé : une page sans source est « bloquée », jamais remplie.
- Production lue dans Chrome (`fetch`, `cache: 'no-store'`) après chaque fusion.

## 6. Mesures de sortie

| Mesure | Base | Cible |
| --- | --- | --- |
| Types de page à 10/10 | à mesurer à l'étape 1 | tous, hors bloqués et écartés justifiés |
| Pages indexables à 10/10 | à mesurer à l'étape 1 | toutes, hors bloquées et écartées justifiées |
| Pages sous 3 sources de liens entrants | référence de `check-entrants-contextuels` | 0 |
| Débordement horizontal sur tout le build, aux deux tailles | à mesurer | 0 |
| Nouvelles traces de texte IA | `check-ai-tells` | 0 |
| Impressions, clics et position GSC des pages traitées | export GSC 2026-W50 (28 jours) | en hausse à J+28 de chaque fusion ; une page qui recule sur sa requête cible repart dans la boucle |
| Pages en cannibalisation dans GSC (deux pages ou plus avec impressions sur une même requête cible) | à mesurer à l'étape 1 | 0, hors écarts écrits au registre |

## 7. Décision de Simon du 11/12/2026

La règle des 3 semaines entre deux changements de title, H1 ou description est levée pour tout le goal (« Oui, lève-la »), y compris pour les pages du top 10 GSC depuis la décision du 14/12/2026 (§15) : relevé GSC avant, relevé à J+28, retour arrière si une requête baisse.

## 8. Décision de Simon du 11/12/2026 (soir)

« On doit aussi noter ensuite les résultats jusqu'à ce que ce soit parfait, même en termes de design, après la refonte, ou itérer sur les refontes et améliorations design jusqu'à ce que ce soit parfait, avec le bon contenu, les bons mots-clés et le bon maillage pour chaque page du site, sans cannibalisation, avec tout ce qui peut être utile pour gagner position, impressions et clics. »

Conséquences, consignées ici comme le demande la section 2 :

- La boucle ne s'arrête pas au plan. Après chaque lot de refonte, chaque page touchée est rejugée sur le build servi, design compris (captures à 1440 et 390×844), par un juge neuf, sur les cinq axes de la grille, jusqu'à 10/10. Une page à 10/10 dont le rendu régresse à un lot suivant repart dans la boucle.
- Trois critères s'ajoutent à la grille : la cible visuelle de 33- atteinte par type, l'absence de cannibalisation mesurée dans GSC, et le title et la description écrits pour le clic.
- Les résultats sont notés aussi : impressions, clics et position GSC de chaque page traitée, à J+28 de sa fusion, contre la base 2026-W50. Une page qui recule sur sa requête cible est rediagnostiquée et repart dans la boucle. Un recul n'autorise pas à toucher une page protégée sans preuve mesurée (section 5).

## 9. Décision de Simon du 11/12/2026 (soir) : le design se juge au goût d'un expert

« Ce n'est pas binaire, c'est du jugement, du goût à apprécier par un agent spécialisé dans le style visuel, pour quelque chose de visuel, moderne, efficace, travaillé, unique, comme l'aurait fait un expert UI/UX et web design, avec animations et effets de style, motion design à la Apple si la DA s'y prête, en trouvant le bon équilibre. »

Conséquences :

- **Deux étages pour l'axe Design.** Les critères Design binaires de la section 2 (débordement, CTA au-dessus de la ligne de flottaison, sections du catalogue, contraste AA, cible de 33-) restent un plancher. Ils ne suffisent plus pour 10/10 : la note de l'axe Design est celle d'un **juge de style**.
- **Le juge de style** est un agent `designer` Opus en contexte neuf, distinct du juge `reviewer`, qui ne connaît pas la cible. Il regarde le build servi : captures à 1440 et 390×844, et parcours au défilement pour voir les animations (enregistrement ou suite de captures). Il note de 0 à 10 sept dimensions :
  1. singularité : la page ne ressemble pas à un gabarit ;
  2. hiérarchie et lisibilité ;
  3. composition et rythme ;
  4. finition typographique ;
  5. motion design et micro-interactions : utiles, fluides, au bon dosage ;
  6. fidélité à la DA Waimia (éditoriale, papier, terracotta, illustrations riso) ;
  7. efficacité : le regard va au CTA.
- **La note Design** est la plus basse des sept. Chaque note sous 10 porte la correction concrète qui la ferait monter. 10/10 veut dire que le juge de style n'a plus rien à proposer.
- **Le motion design** est dans l'esprit Apple quand la DA s'y prête : apparitions au défilement, transitions liées au scroll, parallaxe légère, effets de texte, toujours au service du contenu et jamais décoratifs en série. Il garde trois bornes, qui restent binaires :
  - `prefers-reduced-motion` respecté ;
  - aucune régression de performance (CLS et LCP mesurés avant et après ; l'instrument est créé au lot V0 de 33-, `check-perf` n'existant pas au 11/12) ;
  - tokens figés.
  Une animation nouvelle passe par le système existant (`.reveal*`, `data-*`) ou par une tâche DS dédiée, jamais par du code orphelin dans une page.
- **Le plan de refonte** (`33-refonte-visuelle.md`) porte, par type de page, une direction de style et de motion : quoi animer, comment, et pourquoi c'est juste pour ce type.

## 10. Décision de Simon du 11/12/2026 (nuit) : pages protégées et délégation des revues

Sur les pages protégées dont la requête principale manque au title ou au H1 : « améliore si tu penses que c'est utile, sans risque ». Et sur les vérifications à la main : « je veux tout te déléguer ».

Conséquences :

- **Pages protégées.** Un changement de title, de H1 ou de description est permis quand il est utile et sans risque. Sans risque veut dire trois choses :
  - la formulation de chaque requête du top 10 GSC reste dans le title et le H1, on ajoute sans retirer (condition levée le 14/12/2026, §15) ;
  - le changement passe par un lot nommé, avec mesure GSC requête par requête avant le changement ;
  - au relevé J+28, si une requête du top 10 recule de plus de 3 positions, on revient en arrière.

  Cette section est remplacée par le §15 (14/12/2026) : plus de gel, la mesure seule demeure.
- **Revues à la main.** « À la main » veut dire vérifié contre les sources par un agent (le juge, un relecteur ou un worker), pas par Simon. Aucune vérification n'est renvoyée à Simon, sauf une décision qui lui appartient (montant, accord client, fait que seul lui connaît).

## 11. Décision de Simon du 11/12/2026 (nuit) : la recette de chaque page

Simon demande que la refonte et la restructuration suivent, pour chaque page, la même recette : les meilleures sections pour l'objectif et le type de recherche, trouvées par une recherche et testées sur le rendu ; le contenu amélioré avec les recommandations et réécritures Ahrefs et Semrush ; une réflexion GEO ; un maillage où les pages de notoriété font monter les pages commerciales.

Chaque lot de page (P1 à P5) et chaque lot de refonte qui change la structure des pages applique cette recette entière ; un lot de refonte qui ne change que les couleurs ou le motion (V3, V12 au sens de 33-) applique l'étape 3, et un lot sans rendu (V0) n'en applique aucune. Le juge vérifie qu'elle a été suivie, trace à l'appui.

1. **Rôle de la page.** Chaque page a un rôle écrit au registre :
   - **conversion** : rendez-vous, audit, contact ;
   - **notoriété** : positions, impressions, clics, liens et citations par les IA, au profit de l'autorité du domaine.

   Le rôle fixe l'objectif mesuré, le CTA et le sens du maillage.
2. **Recherche des sections.** Pour le type de recherche visé (informationnelle, comparative, transactionnelle, locale), on regarde ce que montrent les pages déjà classées dans le top 10 (Exa et lecture des pages) et on choisit les sections qui y répondent le mieux. On part du catalogue, et l'amélioration d'une section existante passe avant la création d'une nouvelle (section 4). Toute nouvelle section passe par une tâche DS dédiée.
3. **Design.** On propose une amélioration avec les skills `frontend-design` et `design:design-critique`, on la teste sur le build servi avec Playwright (captures à 1440 et 390×844, défilement pour le motion), puis le juge de style la note (section 9).
4. **Contenu.**
   - La requête principale apparaît dans le title, le H1 et les 100 premiers mots.
   - Les requêtes secondaires et les réécritures Ahrefs et Semrush du pack sont posées là où elles répondent à une intention.
   - Le champ lexical de la même famille est développé : synonymes, entités, questions.
   - On vise la courte et la moyenne-longue traîne avec des tournures variées, sans bourrage. Le critère de densité : la requête et ses variantes sont présentes sans qu'aucune phrase ne sonne fabriquée (`check-ai-tells`, directive 04).
5. **GEO.** Pour chaque page, on liste les questions qu'un internaute poserait à ChatGPT, Claude, Gemini ou Perplexity et dont la réponse devrait citer Waimia ou mener à un rendez-vous. La page y répond par des réponses directes, des faits datés et sourcés, et une FAQ de questions réelles. Ces questions alimentent le panel `docs/seo/geo-tracking.csv`, relevé avant et après.
6. **Maillage.**
   - Les ancres sont variées : requête exacte, variante, longue traîne, marque. Jamais deux fois la même ancre vers une même cible depuis une même page.
   - Les pages de notoriété lient vers le pilier et les pages commerciales de leur silo, pour leur transmettre l'autorité.
   - Les pages commerciales lient vers les preuves (cas clients, études).
7. **Mesure.** Relevé GSC et GEO avant le changement, puis à J+28 (section 8). Les pages du top 10 suivent la même mesure (§15).


## 12. Demande de Simon du 12/12/2026 : chaque composant de la bibliothèque et le top 10 par requête

Simon : « Il faut bien refondre/améliorer/revoir le design de chaque modèle de page / chaque composant dans la library / et revoir le contenu pour intégrer toute les modifications recommandé par ahref et semrush et ce que montre la data pour avoir de meilleur position individuelle sur chaque requète pour chaque page donc plus d'impression et de click en essayant d'atteindre le top 10 sur l'ensemble des requètes ».

Ce qui était déjà couvert : les modèles de page (lots L et V, `33-`), le contenu et les recommandations Ahrefs et Semrush (`31-`, lots P), la cible de chaque requête (`32-` 2.2). Ce que la demande ajoute :

- **Bibliothèque.** Les composants sont revus comme conséquence des refontes de page, pas un par un sur leur fiche : on crée ou on améliore les sections dont la nouvelle composition a besoin, on retire celles qui ne servent plus.
- **Top 10 par requête.** L'objectif se lit requête par requête, couple page et requête de `keywords.json` : base GSC 2026-W50, relevé à J+28 de chaque lot ; une requête hors du top 10 rouvre sa page dans la boucle (recette de la section 11). Les requêtes à forte difficulté peuvent rester hors du top 10 sans liens externes, que le goal exclut (notoriété) : l'écart est mesuré et écrit, pas caché.

Même jour, Simon : « est ce que le plus simple s'est pas une nouvelle proposition avec le contenu de la page dans un nouveau artéfacts avec le skill /frontend-design:frontend-design et l'utilisation de claude design pour se déconnecter de la library qui à l'air d'empècher la créativité des agents et de les cantonner a des cases alors qu'ils devraient revoir entièrement les secitons de chaque modèle les retrier et les réordonner en ajoutant supprimant certaine section et certaine partie ou il y a beaucoup de texte devrait être stylysé pour donner envie aux visiteurs de parcourir l'information. »

Méthode retenue, en deux temps :

1. **Exploration libre, en artefact.** Pour chaque modèle de page, une proposition faite avec le skill `frontend-design` dans un artefact de type Design, sans la contrainte du catalogue : sections triées, réordonnées, ajoutées ou supprimées, blocs de texte longs mis en forme pour donner envie de lire (étapes, chiffres mis en avant, comparatifs, onglets, citations extraites). La palette, les polices et le style d'illustration du site restent, pour que la proposition reste Waimia. Contenu réel de la page témoin seulement, aucun fait inventé ; le title et le H1 d'une page du top 10 peuvent changer depuis le 14/12/2026 (§15). Chaque proposition passe `design:design-critique` avant d'être montrée à Simon.
2. **Mise en production par le catalogue.** Le site se rend depuis `src/sections/` : une proposition retenue devient des sections ou variantes nouvelles, ou améliorées, passées par le DS Studio, jamais du markup orphelin dans une page. La liberté vaut pour la conception, pas pour un raccourci dans le code.

Les propositions ne changent aucun modèle livré : elles peuvent précéder le 10/10 de la stratégie (section 3 bis), qui reste requis avant la mise en production des modèles.

## 13. Décision de Simon du 12/12/2026 : l'outillage de design du site est retiré, le design se fait en artefact

Simon : « avec cette méthode de travail le travail est meilleur on voit donc que le problème s'est se système de DA et de library dans le site on a essayé de construire un outil aujourdhui on constate que sa créer de la date donc on doit supprimer cette partie et passer par les artéfacts pour confimer/itérer sur les design. Plutot que de changer a chaque fois les versions créer de nouvelle page des autres versions pour chaque modèle »

Ce que la décision change :

- **Conception.** Chaque modèle de page se conçoit, se confirme et s'itère dans un artefact Claude Design (méthode du premier temps de la section 12). Le second temps de la section 12, « mise en production par le catalogue […] passées par le DS Studio », est abrogé.
- **Versions.** Une version publiée d'un modèle ne se remplace jamais : chaque nouvelle version est une nouvelle page du canevas (`<modèle>-v2`, `-v3`), les précédentes restent consultables pour comparer.
- **Outillage retiré.** La surface d'outillage de design du site est supprimée : DS Studio, catalogue `/agence/design-system`, builder, atelier, routes de prévisualisation, serveur MCP du catalogue, et les scripts `gen:*` et `check:*` qui ne servent qu'à eux. Le périmètre exact est fixé par le graphe d'imports, pas par les noms de dossiers (carte dans le lot de suppression).
- **Rendu conservé.** Les pages en ligne sont rendues par `src/sections/`, `SectionsRenderer` et le moteur de templates de `packages/ds-kernel` : ils restent tant qu'une page les utilise. Un modèle validé en artefact est porté en code comme composant de page de son type ; les sections qui ne servent plus à aucune page sont retirées au fil de ces portages. Les tokens de couleur et de typographie restent la source de l'identité Waimia.
- **Garde-fous maintenus.** Contenu réel seulement, preuve sur le build de production servi, juge de style (section 9) sur chaque modèle porté.

La règle « une section qui existe dans `src/sections/` ou une tâche DS nommée » (critère C3 du juge) et le passage par le DS Studio (critère C8) se lisent désormais : « un composant de page porté depuis une maquette validée, ou le lot qui le portera ».

Même jour, après la première série de maquettes, Simon : « Je pense que cela manque de dimensions (calques) pour créer un design un peu plus complexe sur les modèles et de mise en valeur avec plus d'image déjà créer qu'on a dans la bdd avec l'ensemble des images généré par le skill waimia illustration ou de nouvelle image que tu peux faire en svg en utilisant le skill ou sans l'utiliser si tu veux faire des trucs encore plus merveilleux pour éviter que sa face trop amat de bloc, et texte dans les modèles mais sinon les nouvelles bases sont beaucoup mieux que les anciennes. Evite l'IA slop en créant des choses originales comme un web designer créatif avec beaucoup d'expérience on fait de l'éditorial-tech/swiss donc s'est bien la DA actuel mais tu respectes un peu trop les archétypes de ses styles on doit aussi apporter créativité et être plus narratif avec une expérience premium mais toujours aussi efficace dans la compréhension du message et des textes (tout au service de la retention lecture, du click et de la conversion) avec un bounce rate visé inférieur à 20% »

Ce qui en découle pour chaque modèle (version suivante, nouvelle page du canevas) : profondeur par calques (images et formes qui chevauchent les sections, plans superposés, découpes), images de la bibliothèque `public/images/illustrations/ds/` ou SVG nouveaux dans la palette d'illustration, un récit qui guide la lecture de section en section, une DA éditoriale-tech suisse tenue mais pas appliquée comme un gabarit. Les nouvelles bases restent le point de départ. Cible de comportement : taux de rebond sous 20 %, mesuré après mise en production (GA4 ou Umami, 28 jours), avec la rétention de lecture et le clic sur le CTA principal.

### Maquettes validées au 12/12/2026

Décision d'orchestration du 12/12, prise sous la délégation de Simon (« pour tout tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`, et délégation du 12/12 relayée par l'orchestrateur) : la maquette validée d'un modèle est la dernière version publiée sur son canevas. Une version suivante, publiée comme nouvelle page du même canevas, devient la maquette validée dès sa publication, et cette liste change dans le même geste. `33-refonte-visuelle.md` rattache chaque type de page à sa maquette validée et au lot V qui la porte (index 2.0).

| Canevas | Lien | Maquettes validées |
| --- | --- | --- |
| Billet | https://claude.ai/artifact/FLCfAXSbafq3Sb6HJPzYsN | billet-v11 |
| Guide | https://claude.ai/artifact/KMVSKFRYBwaRe76hHzR5Yq | guide-v6 |
| Implantation | https://claude.ai/artifact/VXu1d3X4mz9NWzgjerqnPq | implantation-v5 |
| Services | https://claude.ai/artifact/5NRjJ8P4K9EQ3s7VM8mwKT | hub-services-v8, service-pilier-v10, sous-service-v6, service-autonome-v6, tarifs-v9 |
| Conversion | https://claude.ai/artifact/SPENVUi2hP731vzUmRY3wR | accueil-v5, audit-v7, landing-v5, contact-v6, remerciement-v7 |
| Preuves | https://claude.ai/artifact/4uTFBaZRJ6j6ibUpdjtzkT | secteur-v5, demonstration-v5, cas-usage-v5, cas-client-v4, index-cas-clients-v5, index-cas-usages-v4, index-implantations-v3, index-secteurs-v4 |
| Ressources | https://claude.ai/artifact/PYknVcVwfzCYL36f6W7KEm | outil-v5, diagnostic-v7, comparatif-v6, hub-ressources-v6, actualite-v5, index-blog-v2, index-actualites-v2, index-guides-v2, index-comparatifs-v2, index-outils-v2, templates-n8n-v2, exemples-landing-pages-v2, modeles-ia-v3 |
| Marque | https://claude.ai/artifact/WKva1oXw6T57RZRL19k4uq | agence-v4, auteur-v5, formation-v5, index-formations-v3, methode-v3, manifeste-v3, technologies-v3, sources-methodologie-v3, plan-du-site-v3, legal-v3, 404-v3, navigation-globale-v4 |

Liste mise à jour le 14/12/2026 (même geste que la publication, comme le veut la règle ci-dessus) : chaque ligne donne la dernière version publiée de chaque modèle de l'index des prototypes ; une version est « VF » quand le juge de l'index l'a notée 10 sur cette version, « VF en cours » sinon (registre complet, notes et routes en `35-modeles-prototypes.md` §7). La page 404 (`404-v3`, VF en cours) n'est pas dans la liste : son identifiant commence par un chiffre, hors de la forme que lit le contrôle MQ de l'annexe B de `32-`. `tarifs-v9` est la page « Tarifs » du canevas Services, page témoin `/tarifs` ; `/tarifs/marketing-digital` n'a pas de maquette et l'inventaire (35-) dit s'il lui faut un modèle propre. Les types légale, utilitaire et autre (page bespoke), sans maquette au 12/12, ont maintenant chacun une page de canevas (`legal-v3`, `sources-methodologie-v3`, `plan-du-site-v3`, `templates-n8n-v2`), toutes VF en cours.

## 14. Décisions de Simon des 12 et 13/12/2026 : index des prototypes, barre de qualité, navigation

- Index des prototypes : https://claude.ai/artifact/CYEMwjyocHRcLoXMSzkGX8. Mis à jour après chaque publication, de façon incrémentale, sans demande de Simon (« Ça doit être fait à chaque fois pas à ma demande », « pas tout refaire juste mettre à jour pour minimiser la conso »).
- Barre de qualité : « les v4-v5 doivent être la qualité cible dès la première itération sans être biaisé par le design actuel, le DS et la librairie du site ». Étalons : secteur-v5, cas-client-v3, cas-usage-v3, accueil-v5. Mouvement au défilement obligatoire, visible en mode Lecture (▶) du canevas.
- « note et itère sur ce qui sont pas en v5 jusqu'à ce que chaque modèle soit parfait » : un juge adversarial note chaque modèle sur 10 critères binaires, le designer itère en nouvelle version jusqu'à 10/10, sans plafond de passes.
- Navigation globale, tranchée par l'arbitrage SEO/GEO autorisé par Simon (« s'il juge qu'on devrait pas avoir de mega menu on en fait pas ») : méga-menu supprimé, menu simple de 8 liens (Agents IA, Automatisation, Claude, Sur mesure, Site internet, Formations, Ressources, Modèles IA) et bouton Audit, une seule liste pour ordinateur et téléphone, 45 liens de gabarit par page contre 249. Prototype : canevas Marque, `navigation-globale-v4`.
- « je veux garder modèle IA » puis « il peut y avoir une page dédié oui » : le refus du hub du 10/12 (26- « Menu, modèles et visibilité ») est levé. Page `/modeles-ia` (Article, texte suivi, une section par modalité), prototype `modeles-ia-v2` du canevas Ressources ; volumes de « modèles ia » à relever dans Semrush avant rédaction.
- Prérequis avant la mise en ligne du menu : bande des secteurs dans le corps de `/ressources`, 3 liens contextuels vers `standardiser-processus`, 7 liens contextuels vers les pages en position 8 à 20 qui perdent leur lien de menu (`claude-vs-chatgpt-pme`, `mvp-saas`, `integration-openclaw`, `calculateur-roi-ia`) ; contrôle GSC 28 jours après la bascule, repli : méga-menu allégé (105 liens).

## 15. Demande de Simon du 14/12/2026 : refonte complète, versions finales, contenu et tunnels

- Demande de Simon, reportée telle quelle : « met en place toute les corrections prépare les VF dis moi quand la travail est finis/complet refonte complète et amélioration SEO/GEO avec le drive est entièrement fait et la strat a jour sans le gel avec tous le contenu qui doit être publié puis préparer les skills ensuite pour livrer un article dans chaque sillo/cluster qui propose le bon lead magnet et créer les meilleurs tunnel de prêt pour que le contenu soit ensuite en automatique et que le travail soit bouclé sans amélioration possible ».
- Gel levé (14/12, décision de Simon relayée par l'orchestrateur) : les pages du top 10 GSC, dites « protégées », ne sont plus gelées. Leur title, leur H1 et leur requête peuvent changer, par le lot nommé qui écrit la page, avec un relevé GSC requête par requête avant le changement, un relevé à J+28 et un retour arrière si une requête baisse. La règle des 3 semaines est levée pour elles aussi (ligne de statut, §7, §10) ; la condition « la formulation de chaque requête du top 10 GSC reste dans le title et le H1, on ajoute sans retirer » du §10 est levée ; la fenêtre de 56 jours de l'essai D28 (`| D28 |`, `R1-decisions.md:38`) et l'attente des autres lots avant cet essai sont levées : l'essai se pose sur la page d'essai dès que son lot est fusionné, avec la même mesure avant et à J+28. Ce qui demeure : le relevé avant, le relevé à J+28, le retour arrière, la preuve sur le build servi.
- Pull requests (14/12) : #330 (relance J+3), #339 (billets et comparatifs) et #344 (agrégats de sections) sont fusionnées par l'orchestrateur après preuve ; Simon les relit ensuite. Aucun lot n'attend plus une relecture de Simon avant de commencer ; un lot attend la fusion de la PR qu'il cite.
- Versions finales (14/12) : chaque modèle de l'index des prototypes a une VF, la dernière version notée 10 par le juge de l'index ; sans note de 10 elle est « VF en cours ». Registre : 46 modèles, 30 VF, 16 VF en cours (`35-modeles-prototypes.md` §7). Le plan de refonte visuelle (`33-refonte-visuelle.md`, lots V0 à V12) et les lots L9a à L9g de `32-strategie.md` deviennent des lots de portage : une VF par lot ou par famille de modèles, une PR par lot, la VF pour spécification, une page témoin, `gen:section-aggregate` et `check:section-modules` (`package.json:28`, `package.json:48`) comme gardes. Une VF en cours se porte quand le juge la note 10 ; le lot ne la porte pas avant.
- Contenu et tunnels (14/12) : un article par silo et par cluster, avec le bon lead magnet et le tunnel de capture, de livraison et de relance, est écrit en `32-strategie.md` §8 (25 articles au 22/12, une ressource propre avec PDF à chaque silo depuis la PR #387, écarts mesurés). Les skills qui livrent ces articles sont appelés par la routine SEO existante (`docs/seo/ROUTINE.md`) : aucune seconde tâche planifiée, décision de Simon du 14/12 relayée par l'orchestrateur.
- Ce que cette décision remplace (14/12) : le §10 (gel des pages protégées, condition de présence du top 10 dans le title et le H1), la règle de `32-strategie.md` section 0 sur les pages protégées, la fenêtre de 56 jours de D28 et l'attente de V3 dans `33-refonte-visuelle.md`, la clause « fusion ou rebase avant de commencer » des lots qui dépendaient de #330, #339 et #344, et la critique C2 du brief du juge (`34-brief-juge.md:22`, « pages protégées (top 10 GSC requête par requête) gardées »), à réécrire en « pages du top 10 mesurées avant et à J+28, retour arrière si une requête baisse » : ce fichier est hors du périmètre de cette passe et reste à amender par l'orchestrateur.
- Non tranché par Simon, lu par l'orchestration (14/12) : le seuil d'une baisse. Lecture retenue : plus de 3 positions de moins sur 28 jours à J+28 que sur le relevé avant, seuil que le §10 avait posé le 11/12 ; en deçà, le lot rediagnostique sans revert automatique. Simon peut le changer sans toucher au reste.
- Lu, non promis (14/12) : « sans amélioration possible » se lit comme condition de sortie, la note 10 du juge sur chaque critère et chaque modèle, pas comme garantie d'un classement.
