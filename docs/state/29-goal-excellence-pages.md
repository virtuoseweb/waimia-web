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
| Design | Sections du catalogue seulement ou, dans le nouveau design, blocs de la version finale du modèle posés par le générateur (décision du 24/12/2026, §19) ; rythme des fonds par rôle, illustration de hero propre au contenu | `check-page-rhythm`, `check-hero-illustrations`, `check:section-modules` |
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
3. **Audit du catalogue face aux besoins** (225 types de section) : pour chaque type de page, l'ordre canonique des sections par rôle (accroche, réponse, preuve, méthode, offre, objections, FAQ, CTA) et les sections qui manquent. Améliorer une section existante passe avant en créer une. Toute nouvelle section ou variante est une tâche dédiée : DS Studio, `src/sections/<type>/`, `gen:section-aggregate`, `check:section-modules`, propagation au catalogue. Les tokens restent figés. Le design passe depuis par les artefacts (§13), sa mise en ligne par le générateur de pages (§19).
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

- **Deux étages pour l'axe Design.** Les critères Design binaires de la section 2 (débordement, CTA au-dessus de la ligne de flottaison, sections du catalogue ou blocs du nouveau design, contraste AA, cible de 33-) restent un plancher. Ils ne suffisent plus pour 10/10 : la note de l'axe Design est celle d'un **juge de style**.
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
  Une animation nouvelle passe par le système existant (`.reveal*`, `data-*`) ou, dans le nouveau design, par le générateur (§19), jamais par du code orphelin dans une page.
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
2. **Recherche des sections.** Pour le type de recherche visé (informationnelle, comparative, transactionnelle, locale), on regarde ce que montrent les pages déjà classées dans le top 10 (Exa et lecture des pages) et on choisit les sections qui y répondent le mieux. On part du catalogue, et l'amélioration d'une section existante passe avant la création d'une nouvelle (section 4). Dans le nouveau design, une section nouvelle naît dans la maquette du modèle, puis dans le générateur (§13, §19).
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
2. **Mise en production par le catalogue.** Le site se rend depuis `src/sections/` : une proposition retenue devient des sections ou variantes nouvelles, ou améliorées, passées par le DS Studio, jamais du markup orphelin dans une page. La liberté vaut pour la conception, pas pour un raccourci dans le code. Abrogé par le §13, puis par le §19 : le générateur de pages met les maquettes en ligne.

Les propositions ne changent aucun modèle livré : elles peuvent précéder le 10/10 de la stratégie (section 3 bis), qui reste requis avant la mise en production des modèles.

## 13. Décision de Simon du 12/12/2026 : l'outillage de design du site est retiré, le design se fait en artefact

Simon : « avec cette méthode de travail le travail est meilleur on voit donc que le problème s'est se système de DA et de library dans le site on a essayé de construire un outil aujourdhui on constate que sa créer de la date donc on doit supprimer cette partie et passer par les artéfacts pour confimer/itérer sur les design. Plutot que de changer a chaque fois les versions créer de nouvelle page des autres versions pour chaque modèle »

Ce que la décision change :

- **Conception.** Chaque modèle de page se conçoit, se confirme et s'itère dans un artefact Claude Design (méthode du premier temps de la section 12). Le second temps de la section 12, « mise en production par le catalogue […] passées par le DS Studio », est abrogé.
- **Versions.** Une version publiée d'un modèle ne se remplace jamais : chaque nouvelle version est une nouvelle page du canevas (`<modèle>-v2`, `-v3`), les précédentes restent consultables pour comparer.
- **Outillage retiré.** La surface d'outillage de design du site est supprimée : DS Studio, catalogue `/agence/design-system`, builder, atelier, routes de prévisualisation, serveur MCP du catalogue, et les scripts `gen:*` et `check:*` qui ne servent qu'à eux. Le périmètre exact est fixé par le graphe d'imports, pas par les noms de dossiers (carte dans le lot de suppression).
- **Rendu conservé.** Les pages en ligne sont rendues par `src/sections/`, `SectionsRenderer` et le moteur de templates de `packages/ds-kernel` : ils restent tant qu'une page les utilise. Un modèle validé en artefact est mis en ligne par le générateur de pages, qui entre dans le dépôt (§19) ; les sections qui ne servent plus à aucune page en sortent avec l'ancien design, au dernier lot. Les tokens de couleur et de typographie restent la source de l'identité Waimia.
- **Garde-fous maintenus.** Contenu réel seulement, preuve sur le build de production servi, juge de style (section 9) sur chaque modèle porté.

La règle « une section qui existe dans `src/sections/` ou une tâche DS nommée » (critère C3 du juge) et le passage par le DS Studio (critère C8) se lisent désormais : « un bloc de la version finale du modèle, posé par le générateur, ou le lot qui le mettra en ligne ».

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
- Navigation globale, tranchée par l'arbitrage SEO/GEO autorisé par Simon (« s'il juge qu'on devrait pas avoir de mega menu on en fait pas ») : méga-menu supprimé, menu simple de 8 liens (Agents IA, Automatisation, Claude, Sur mesure, Site internet, Formations, Ressources, Modèles IA) et bouton Audit, une seule liste pour ordinateur et téléphone, 45 liens de gabarit par page contre 249. Prototype : canevas Marque, `navigation-globale-v4`. Remplacé le 24/12/2026 par un menu à cinq portes, au même nombre de liens (§19) ; le méga-menu reste supprimé.
- « je veux garder modèle IA » puis « il peut y avoir une page dédié oui » : le refus du hub du 10/12 (26- « Menu, modèles et visibilité ») est levé. Page `/modeles-ia` (Article, texte suivi, une section par modalité), prototype `modeles-ia-v2` du canevas Ressources ; volumes de « modèles ia » à relever dans Semrush avant rédaction.
- Prérequis avant la mise en ligne du menu : bande des secteurs dans le corps de `/ressources` (remplacée le 24/12/2026 par la porte Métiers, §19), 3 liens contextuels vers `standardiser-processus`, 7 liens contextuels vers les pages en position 8 à 20 qui perdent leur lien de menu (`claude-vs-chatgpt-pme`, `mvp-saas`, `integration-openclaw`, `calculateur-roi-ia`) ; contrôle GSC 28 jours après la bascule, repli : méga-menu allégé (105 liens).

## 15. Demande de Simon du 14/12/2026 : refonte complète, versions finales, contenu et tunnels

- Demande de Simon, reportée telle quelle : « met en place toute les corrections prépare les VF dis moi quand la travail est finis/complet refonte complète et amélioration SEO/GEO avec le drive est entièrement fait et la strat a jour sans le gel avec tous le contenu qui doit être publié puis préparer les skills ensuite pour livrer un article dans chaque sillo/cluster qui propose le bon lead magnet et créer les meilleurs tunnel de prêt pour que le contenu soit ensuite en automatique et que le travail soit bouclé sans amélioration possible ».
- Gel levé (14/12, décision de Simon relayée par l'orchestrateur) : les pages du top 10 GSC, dites « protégées », ne sont plus gelées. Leur title, leur H1 et leur requête peuvent changer, par le lot nommé qui écrit la page, avec un relevé GSC requête par requête avant le changement, un relevé à J+28 et un retour arrière si une requête baisse. La règle des 3 semaines est levée pour elles aussi (ligne de statut, §7, §10) ; la condition « la formulation de chaque requête du top 10 GSC reste dans le title et le H1, on ajoute sans retirer » du §10 est levée ; la fenêtre de 56 jours de l'essai D28 (`| D28 |`, `R1-decisions.md:38`) et l'attente des autres lots avant cet essai sont levées : l'essai se pose sur la page d'essai dès que son lot est fusionné, avec la même mesure avant et à J+28. Ce qui demeure : le relevé avant, le relevé à J+28, le retour arrière, la preuve sur le build servi.
- Pull requests (14/12) : #330 (relance J+3), #339 (billets et comparatifs) et #344 (agrégats de sections) sont fusionnées par l'orchestrateur après preuve ; Simon les relit ensuite. Aucun lot n'attend plus une relecture de Simon avant de commencer ; un lot attend la fusion de la PR qu'il cite.
- Versions finales (14/12) : chaque modèle de l'index des prototypes a une VF, la dernière version notée 10 par le juge de l'index ; sans note de 10 elle est « VF en cours ». Registre : 46 modèles, 30 VF, 16 VF en cours (`35-modeles-prototypes.md` §7). Depuis le 24/12/2026 (§19), les lots V0 à V12 de `33-refonte-visuelle.md` et L9a à L9g de `32-strategie.md` disent quoi faire et comment juger : leur travail part dans les dix-neuf lots de la mise en ligne (`32-strategie.md` 6.1), une PR chacun, la VF pour spécification ; `gen:section-aggregate` et `check:section-modules` (`package.json:28`, `package.json:49`) ne gardent plus que les sections actuelles du site. Un modèle n'entre dans son lot qu'à l'arrêt du §17.
- Contenu et tunnels (14/12) : un article par silo et par cluster, avec le bon lead magnet et le tunnel de capture, de livraison et de relance, est écrit en `32-strategie.md` §8 (26 lignes au 24/12/2026, une ressource propre avec PDF à chaque silo depuis la PR #387, écarts mesurés). Les skills qui livrent ces articles sont appelés par la routine SEO existante (`docs/seo/ROUTINE.md`) : aucune seconde tâche planifiée, décision de Simon du 14/12 relayée par l'orchestrateur.
- Ce que cette décision remplace (14/12) : le §10 (gel des pages protégées, condition de présence du top 10 dans le title et le H1), la règle de `32-strategie.md` section 0 sur les pages protégées, la fenêtre de 56 jours de D28 et l'attente de V3 dans `33-refonte-visuelle.md`, la clause « fusion ou rebase avant de commencer » des lots qui dépendaient de #330, #339 et #344, et la critique C2 du brief du juge (`34-brief-juge.md:22`, « pages protégées (top 10 GSC requête par requête) gardées »), à réécrire en « pages du top 10 mesurées avant et à J+28, retour arrière si une requête baisse » : ce fichier est hors du périmètre de cette passe et reste à amender par l'orchestrateur.
- Non tranché par Simon, lu par l'orchestration (14/12) : le seuil d'une baisse. Lecture retenue : plus de 3 positions de moins sur 28 jours à J+28 que sur le relevé avant, seuil que le §10 avait posé le 11/12 ; en deçà, le lot rediagnostique sans revert automatique. Simon peut le changer sans toucher au reste.
- Lu, non promis (14/12) : « sans amélioration possible » se lit comme condition de sortie, la note 10 du juge sur chaque critère et chaque modèle, pas comme garantie d'un classement ; pour un modèle, la condition est devenue l'arrêt du §17.

## 16. Décisions de l'orchestrateur du 22/12/2026 : les exports Ahrefs et Semrush entrent dans la stratégie

Ces dix décisions sont celles de l'orchestrateur, prises sous la délégation de Simon (« pour tout tu tranches et fais au mieux », `26-reponses-simon-2026-12-10.md:10`). Simon ne les a pas prononcées ; chacune est réversible. Elles répondent à un relevé du 22/12/2026, tenu hors du dépôt : 40 écarts entre `32-strategie.md` et les exports de Simon (Ahrefs du 23/11 au 2/12/2026, Semrush des 1er et 2/12/2026, Search Console du 20/11 au 17/12/2026), et 60 opportunités. Les numéros sont ceux de ce relevé.

1. **Indexation (écarts 1, 3, 4 et 5).** La demande à la main n'attend plus le lot L8 : elle commence tout de suite, dix adresses par jour, dans l'ordre de `26-indexation-a-demander.md` (quarante adresses en quatre journées, liste refaite le 23/12/2026 sur le relevé du même jour, puis la règle qui donne la suite). Les 28 jours se comptent depuis la première lecture par Google qui suit la fusion. Le relevé à J+28 de la fusion, demandé aux §8 et §15, reste pris ; il ne juge une page que si Google a lu sa version fusionnée depuis 28 jours, sinon la page est notée « version non lue », rien ne revient en arrière, et le relevé est refait 28 jours après cette lecture. Le relevé du dimanche écrit trois comptes : pages non indexées, pages sans date de lecture, pages dont le title a changé depuis la lecture.
2. **Volumes (écarts 9, 11, 12, 15 et 35).** Le classement se fait au volume prudent, le plus petit des volumes mesurés. Les « n.m. » que les exports donnent sont remplis et les volumes démentis sont corrigés, dans `docs/seo/keywords.json`, dans `25-keywords-en-attente.json` et en 2.2 de `32-strategie.md`, sans champ nouveau. Une requête d'offre des exports qui vaut 300 ou plus (valeur définie en 6.5 de `32-strategie.md`) entre en 2.2, ou en attente si sa page est à créer ; 220 autres restent dehors, chacune avec sa raison, écrite en 6.5 : une ville autre que Bordeaux, une offre que le site ne vend pas, une requête trop proche d'une autre, un éditeur, un nom propre ou l'e-commerce. `keywords.json` passe de 449 à 784 requêtes, dont « agence social ads » (1 900 recherches par mois), « prestation seo » (1 000), « consultant digital » (720) et sept requêtes de création de site par métier (opportunité 20 ; celles de l'expert-comptable entrent au lot L1). Six requêtes que le relevé n'avait pas vues entrent aussi : « agence data » (720), « gemini prix » (700), « claude api pricing » (624), « développement ia sur mesure » (300), « agence web pme » (110) et « agence claude code » (100). « agence geo » reste la requête principale de `/services/referencement-ia`, déjà au title et au H1 ; « référencement ia » y garde la priorité 1 (écart 11).
3. **Ordre du travail (écarts 6, 10, 24 et 30).** La table 6.5 de `32-strategie.md`, soixante lignes au plus, remplace « puis pages par valeur » : page, requête, volume prudent, difficulté des deux outils, intention, aperçu IA de Google, indexation, geste. La table 2.2 garde ses colonnes.
4. **Requêtes principales (écarts 13, 16 à 21, 23, 25 à 27, 31 et 33 à 40).** Adoptées, sauf les trois exceptions écrites plus bas. Quand la page de résultats n'a pas été exportée, un title ne change qu'après sa lecture dans Google : c'est une condition du lot. Une page protégée garde son relevé avant et son relevé à J+28 (§15).
5. **Règles de page (écarts 7, 8, 24, 28 et 32).** Le lien vers le service vient dès la fin de la réponse directe ; les pages de service, de formation et de comparatif ont un rang « Maillage » ; on n'allonge plus une page, villes comprises depuis le 23/12 (suite de la passe 21, plus bas) ; la grille « claude pme ou tpe », faite d'impressions d'un outil de suivi, sort des priorités.
6. **Mesure (écarts 22 et 29).** Chaque bilan porte deux lignes, le site, puis le site sans le guide Claude in Chrome ; les parcours Umami se lisent filtrés sur la France.
7. **Contenus (opportunités 7, 21, 31 et 51).** Dix contenus à créer sont inscrits en 8.2 de `32-strategie.md`, avec leur silo, leur requête et leur lead magnet : les plateformes agréées de facturation électronique, le logiciel de gestion d'une PME, le choix d'une agence SEO, l'avis sur Claude, et six requêtes des mêmes exports (« application web », « lead magnet », « maillage interne », « arborescence site web », « tableau de bord rh », « agent conversationnel »). Les 92 questions sans réponse tiennent en une ligne par silo (8.5), qui nomme la page où répondre.
8. **Application mobile (écart 14, D17).** Le site vend l'offre à 16 900 € HT sur quatre pages : la condition de D17 (« si le service est vendu », `R1-decisions.md:27`) est remplie. La page `/services/application-mobile` est inscrite en 1.4 de `32-strategie.md`, sans client ni référence inventés, et dit sa limite : aucun cas publié ne montre une application mobile. Un « non » de Simon retire la page et le prix. Simon a tranché le 24/12/2026 : l’offre reste, dès 3 000 € HT (§18) ; la page est en ligne le même jour (PR #393).
9. **Trois offres que le site ne vend pas (opportunités 9, 16 et 32).** Formations SEO, GEO et Copilot ; design et audit UX ; marketing automation : une question à Simon en section 7 de `32-strategie.md`, réponse par défaut « non », rien n'attend la réponse. Réponse de Simon, le 24/12/2026 : non aux trois (§18).
10. **Ordre des sections (chapitre 3).** Les 46 fiches de contenu des 22 et 23/12/2026, dont partent les maquettes en cours, fixent l'ordre de chaque type de page. Points tranchés : page secteur en onze sections, landing page en neuf, formulaire à deux champs, menu à huit liens (remplacé le 24/12/2026 par cinq portes, §19), introduction de 150 à 300 mots avant la liste sur les index.

Trois propositions retenues autrement, sur les données. « hermes agent ia » (écart 31) devient la même requête que « hermes agent » une fois normalisée, déjà portée par le guide : la page de service garde la sienne ; pour OpenClaw, « agence openclaw », de même volume et moins difficile, passe devant « openclaw installation ». « tableau de bord excel » (écart 36) va au modèle de tableau de bord sans le mot « Excel » au title ni au H1, tant que ce modèle est un PDF. Les pages protégées (écart 33) restent lues sur la base 2026-W50, qui fonde leur liste (chaque lot, depuis le 23/12, se compare à un relevé pris juste avant sa fusion) ; les six pages qui le deviennent au relevé W52 du 23/12/2026 sont nommées sous la table 2.6.

Trois propositions écartées, parce qu'une décision de Simon, ou prise sous sa délégation, dit autre chose :

- « claude team » (opportunité 55) reste sur le hub « Prix de Claude », pas sur le billet (D24, `R1-decisions.md:34`).
- La fiche de la landing page prévoit une colonne « durée » : le tableau des prix s'écrit sans elle (« Aucun délai par palier ni garantie publiés », `26-reponses-simon-2026-12-10.md:14`).
- La fiche de l'index des secteurs n'avait pas d'ordre au chapitre 3, parce que ce hub est retiré (décision d'octobre 2026). Simon le rouvre le 24/12/2026 : `/secteurs`, la liste des métiers, est créée le 25/12/2026 (§19) ; son ordre est en 3.14 de `32-strategie.md`.

### Suite du 23/12/2026 : après la passe 19 du juge

Six décisions de plus, prises par l'orchestrateur sous la même délégation. Simon ne les a pas prononcées ; chacune est réversible, la dernière tant qu'aucun e-mail n'est parti. Les quatre premières répondent aux incertitudes du juge, les deux dernières à des défauts trouvés en cherchant leurs pareils.

- **`/formations/ia-entreprise` n'attend plus.** La stratégie la retenait jusqu'au 12/01/2027. L'attente est retirée : la règle des trois semaines est levée (§7, §15) et la mesure en cours est encore mince : « formation ia entreprise », position 9,7 pour 13 impressions, contre 34,8 et 16 impressions pour `/formations` (relevé W52 ; une seule impression au relevé W51, quand la décision a été prise). Les deux pages ouvrent leur title et leur H1 par « Formation IA en entreprise » : autant les séparer au lot P1, où celle-ci prend « formation ia dirigeant » sans perdre « formation ia entreprise », qui la protège au relevé W52. On y perd un relevé de 28 jours sous le title actuel ; le relevé se prend avant la fusion, puis à J+28.
- **D18, axe data et BI : non, comme le recommande R1** (« Axe data et BI », `R1-decisions.md:28`, toujours « en attente » chez Simon). Aucune page et aucune offre ne s'ajoutent. `/services/donnees-reporting`, que D26 garde et qui vend déjà le reporting, prend « agence data ia » (110 recherches par mois) au title et au H1, qui portent alors aussi « agence data » (720). Un « oui » de Simon ouvrirait des pages propres à cet axe.
- **Intention des requêtes de 6.5 : la règle de mots reste.** Une requête qui dit « agence », « devis » ou « freelance » cherche un prestataire, donc compte pour 100 %. Les exports disent pourtant informationnelles 74 des 240 requêtes de décision. Notées à 20 %, elles laissent `/services/publicite-en-ligne` première du lot P1 (19 563 devient 9 048) et font passer `/services/wordpress` du 3e au 10e rang (6 779 devient 2 003) ; les huit pages qui suivent `/formations` restent parmi les dix plus fortes. La lecture de la page de résultats tranche avant l'écriture (`32-strategie.md`, 2.1, règle 7).
- **SEO : un second relevé à six mois.** Sur les requêtes SEO, les sites du top 10 suivis dans les exports ont un Domain Rating de 42 à 72 (Ahrefs, 30/11/2026), contre 9 pour le nôtre : `/services/seo-geo-contenu` ne se juge pas en 28 jours. Mesure : les impressions et la position des cinq requêtes sans impression aujourd'hui (« consultant seo », « freelance seo », « devis seo », « accompagnement seo », « agence référencement naturel »), plus la requête principale, « agence seo pme » (239 impressions, aucun clic, position 37,3 en W52). Quand : à J+28, puis six mois après la lecture de la page par Google. Outil : l'export Search Console hebdomadaire de `scripts/seo-routine/gsc-performance.mjs`.
- **Après une ressource demandée, un lien vers la suite.** La confirmation s'affiche sous le formulaire, et aucune page ne mène à `/bienvenue/livre-blanc`, faite pour proposer la suite (l'audit aujourd'hui, l'appel de 15 minutes après les lots L7e et P5). Le lot L7a pose ce lien dans la confirmation, à côté du message et du bouton du rapport PDF.
- **Relance à trois jours : prouvée au lot L7a, allumée après la relecture de Simon.** Simon a adopté cette relance, « annoncée dans le formulaire puis automatisée » (D31, `R1-decisions.md:41`). L'envoi, la phrase qui l'annonce et la case de refus sont en ligne depuis les PR #330 et #388, mais éteints : la variable `RELANCE_SECRET` manque, et le site promet encore « un seul e-mail » le 23/12/2026. Le lot L7a commence sans attendre (§15) et prouve la relance sur un build local. La variable se pose dans Vercel en dernier, quand Simon a relu le texte (« validation de la formulation », `24-tri-R2.tsv:242`). Ensuite, un e-mail signé Simon part trois jours après chaque demande venue d'une adresse professionnelle, sauf refus. Retirer la variable arrête les nouvelles relances ; un e-mail parti ne se reprend pas.

### Suite du 23/12/2026 : après la passe 20 du juge

Neuf décisions de plus, prises par l'orchestrateur sous la même délégation, sur les douze défauts de la passe 20. Simon ne les a pas prononcées ; chacune est réversible.

- **Un besoin, une page.** Deux requêtes qui disent la même chose vont à la même page, la page dédiée d'abord : 24 requêtes changent de cible en 2.2. Deux pages se partagent un besoin seulement quand leur intention diffère ; `32-strategie.md` 2.5 le montre alors par une requête et par les mots servis de chacune (27 besoins).
- **La requête principale est le sujet de la page,** et non la plus cherchée de sa liste. Dix pages en changent : « installer n8n » pour le guide d'installation, « portail client sur mesure » pour le portail, « lovable vs agence web » pour le comparatif Lovable (seule requête relevée qui compare Lovable à un prestataire, 10 recherches par mois). Le lot L1 les écrit dans `keywords.json` ; 63 pages ont des mots à ajouter au title ou au H1, chacune dans son lot (2.9).
- **Une page hors du modèle a son ordre écrit.** Quinze pages, une fois la fiche d'Isabelle Diaz retirée (§18) : `/conformite-ia`, `/tarifs/marketing-digital`, `/lp/hub`, les outils `calendrier-sorties-claude` et `prix-llm-pme`, les secteurs `agence` et `therapeutes`, et huit cas clients sans avant ni après mesuré, dont les trois projets internes, qui disent ce qui existe et ce qui n'est pas mesuré. `/tarifs/marketing-digital` garde sa promesse servie, « Aucun devis », et gagne trois sites livrés ; `/conformite-ia` gagne la preuve qui lui manque.
- **Les formulaires des landings passent après celui de `/contact`.** Aucune landing n'en porte encore ; ils posteront à la même API, qui exige aujourd'hui le nom, le message et le téléphone : le lot L7b attend donc le lot L7c, qui n'attend plus rien de la PR #390 (commit `b5536192`), fusionnée le 23/12. Le formulaire garde deux champs, comme D31 le demande (`R1-decisions.md:41`).
- **Aucun article sur les thérapeutes tant que D12 attend Simon** (« ne pas en faire un axe SEO », `R1-decisions.md:22`). `/blog/ia-therapeute-cabinet` sort de la liste des articles à écrire, et son entrée du calendrier est passée à « abandonné » le 23/12. Un « oui » de Simon la rouvrirait ; il a répondu le 24/12/2026 : pas d'axe santé pour l'instant (§18).
- **La surveillance du site et le pied de page allégé ont leur lot, L16.** Ils étaient confiés à L13, qui n'est qu'une liste de ce qui manque.
- **L'accueil garde l'ordre servi de ses rangs 6 et 7.** Aucune raison de conversion n'était écrite pour les inverser. Le lot P1 y ajoute la réponse directe, dans `src/pages/index.astro`.
- **« Audit de site web » va au billet qui explique quoi contrôler,** pas à la grille : la grille se remplit, le billet répond. La grille garde « grille audit site web ».
- **Accent bleu : la question est fermée.** La direction visuelle choisie les 22 et 23/12/2026 la remplace. `33-refonte-visuelle.md` sera réécrit après le choix du prototype.

### Suite du 23/12/2026 : après la passe 21 du juge

Cinq décisions de plus, prises par l'orchestrateur sous la même délégation, sur les huit défauts de la passe 21. Simon ne les a pas prononcées ; chacune est réversible. Quatre précisions ont été ajoutées par l'analyste qui a écrit ces lignes, puis relues et confirmées par l'orchestrateur le même jour : les deuxième et troisième conditions de la 301 ; le relevé pris juste avant la fusion, étendu de L5 à tous les lots de pages ; le choix des trois blocs de Lyon et de Toulouse ; la règle de P1 qui peut faire passer « formation ia entreprise » du hub `/formations` à `/formations/ia-entreprise`.

- **La 301 du guide comptable attend.** `/ressources/guides/automatisation-comptable` devait rediriger vers `/secteurs/comptabilite` au lot L5, parce qu'aucune des deux n'avait d'impression. Au relevé W52, le guide est en position 8 sur « automatisation comptable » (4 impressions), donc protégé, et Google n'a encore jamais lu la page secteur. Le guide reste servi. La 301 passe dans une seconde PR du lot L5, à trois conditions : le secteur est indexé ; Google l'a lu après sa réécriture ; la page de résultats de la requête a été lue, et ne montre pas que des guides pour entreprises (le guide parle à une PME, le secteur à un cabinet), sinon la redirection est abandonnée. Un relevé est pris juste avant, un autre à J+28. Si « automatisation comptable » a perdu plus de 3 positions ou ne sort plus, la 301 est retirée et le guide revient (`32-strategie.md`, 2.3).
- **Les chiffres GSC qui fondent une décision passent au relevé W52,** du 23/11 au 20/12/2026, collecté le 23/12 (commit `d0477ebd`). Le relevé W50 reste la base de la liste des pages protégées et du bilan du goal (§6) ; chaque lot se compare à un relevé pris juste avant sa fusion. La liste d'indexation à la main (`26-indexation-a-demander.md`) est refaite sur ce relevé : seize de ses quarante adresses avaient déjà été relues par Google.
- **Chaque bloc a une raison d'être à son rang.** Les ordres du chapitre 3 disent la question du visiteur à ce moment, et pourquoi le bloc bouge d'un type à l'autre. Les ordres eux-mêmes ne changent pas. La limite n'est pas au même rang partout : elle vient juste après ce qui la rend compréhensible, et juste avant la décision qu'elle peut bloquer.
- **« Une preuve avant le milieu » vaut pour les pages qui vendent une offre.** Les index en sont exemptés nommément, parce qu'ils orientent ; `/formations`, qui vend elle-même, y reste soumise.
- **Villes : l'étude du marché local est livrée** pour Lyon, Toulouse et Paris (Q33, commit `e6fa60f9` du 7/12). Lyon et Toulouse reçoivent au lot P2 les trois blocs qui leur manquent : une tâche type en tableau, un cas client, un prix. Dijon, Lille, Nantes et Strasbourg n'ont une étude que si une source Insee datée existe.

## 17. Décisions de Simon des 22 et 23/12/2026 : direction visuelle, barre de qualité, juges neufs

- **Direction visuelle.** Simon a comparé trois accueils, puis cinq polices et cinq palettes sur le canevas : « ok pour bleue de travail », « un vert plutot que l'orange serait til pas mieux », « je suis pas fan de l'écriture on a du mal à lire », puis « part sur ce que tu as dis pour le moment ». Retenus : Schibsted Grotesk pour les titres et le texte, palette Métiers (bleu dominant, vert anis pour ce qui agit, jaune pour la lumière, une couleur par métier). Police et palette restent des variables : la décision est réversible. Suite du même jour : « Bleu un peu plus sombre, avec un meilleur rythme visuel, de meilleur effets de contraste etc... avec plusieurs niveaux ( calques ) ou dimension […] sans nuir à la scannabilité a la recherche vite d'information par l'utilisateur ».
- **Barre de qualité.** « Je veux le niveau d'exigence des sites awwwards […] un site qui est visité, qui fait beaucoup de click […] Ce qu'on cherche avant tout s'est convertir, être plus visible, remarquable, identifiable, unique, créatif ». Les notes suivent la grille publique d'Awwwards (design 40 %, ergonomie 30 %, créativité 20 %, contenu 10 %). Cible interne : 8,2. La grille est remplacée le 24/12/2026 par celle de 240 points (§18, §19). Ce sont des notes internes, qui classent nos versions entre elles ; elles ne prédisent pas celle d'un jury.
- **Modèles réutilisables.** « Les modèles doivent être à la hauteur pour ensuite que le contenu s'intègre parfaitement […] pour pouvoir créer plein de nouvelle pages en modifiant juste le contenu ». Une page nouvelle ne demande aucun dessin, et chaque modèle se prouve avec trois contenus réels, un court, un moyen et un long.
- **Juges neufs.** « il devrait voir chaque nouvelle itération comme si elle était complètement nouvelle ». Un juge ne note qu'une fois. Son message ne dit rien du passé : ni ancienne note, ni défauts relevés, ni corrections. La version précédente et un site primé sont glissés sans nom parmi les copies, et une note ne se compare qu'à une autre du même rapport. Un autre agent, qui ne note pas, vérifie les corrections. La même règle vaut pour le juge de la stratégie (`34-brief-juge.md`).
- **Arrêt.** Lecture retenue de « itérer jusqu'à avoir la meilleur note de la part de chaque juge » : plus aucun défaut grave, et deux versions de suite sans gain chez un juge. On garde alors la meilleure des versions.
- **Index.** « l'index est à jour avec tous les nouveaux modèles à jour ? » : chaque page entre dans l'index dès qu'elle est vérifiée, sans attendre les autres.

Ce que ces décisions remplacent : l'essai d'un accent bleu sur une seule page (D28 de `R1-decisions.md`) ; la palette crème et terracotta et ses polices comme cible de la refonte (`33-refonte-visuelle.md`) ; la note 10 sur dix critères binaires comme condition de sortie d'une maquette (§14), remplacée par la grille et l'arrêt ci-dessus. Le site en ligne garde ses tokens ; les nouveaux arrivent avec le générateur, page par page (§19).

Canevas de la version 2, au 23/12/2026 :

| Canevas | Pages modernisées dans l'index | Lien |
| --- | --- | --- |
| Marque v2 | accueil-v13 | https://claude.ai/artifact/LuuQnup9dSPEb6q1svpApx |
| Services v2 | service-pilier-v11 | https://claude.ai/artifact/4KncgCxuzgpDqDn8BXqyb5 |
| Ressources v2 | billet-v12, guide-v7, comparatif-v7, actualite-v6, hub-ressources-v7, index-blog-v4, index-guides-v4, index-comparatifs-v3, index-outils-v3, index-actualites-v5, index-cas-clients-v6, index-cas-usages-v5, index-implantations-v5, index-formations-v7, templates-n8n-v5, exemples-landing-pages-v3, plan-du-site-v8 | https://claude.ai/artifact/QeAMR8jz37nt9gETbhJQT3 |

La liste du §13, `33-` et `35-` passent à ces versions dans la même PR, une fois les autres modèles montés : les contrôles de l'annexe B de `32-` les comparent entre elles.

### Décisions de l'orchestrateur du 23/12/2026, sous délégation, réversibles

Prises en corrigeant les faits du site (PR #390 et #391) :

1. GPT personnalisés retirés par OpenAI le 11 décembre 2026 : titres, H1 et étapes des pages concernées réécrits ; le niveau 2 de la formation ChatGPT enseigne projets et plugins.
2. Claude Pro, Max et Ultra : leurs conditions grand public en Europe excluent l'usage professionnel. L'avis signé de `/blog/claude-pro-vs-team` devient « pour le travail, Team dès deux membres, ou une clé d'API si l'on est seul ». Title, H1 et H2 inchangés ; la page se compare au relevé GSC W52 à J+28.
3. Pages d'applications : la réponse sur la propriété du code reprend l'article 9 des CGV.
4. Connexion au CRM : option à 500 € HT sur le site à 1 900 €, comprise dans les formules supérieures. Prix du site porté à 2 000 € HT par Simon le 24/12/2026 (§18) ; l’option ne change pas.
5. Google Ads : les promesses sur le Quality Score sont ramenées à ce que dit l'aide de Google.

## 18. Décisions de Simon du 24/12/2026 : prix, hébergement, offres, retraits, notation des pages

Réponses de Simon à quarante-six questions, puis à trois précisions, dans la nuit du 23 au 24/12/2026. `32-strategie.md` les porte à leur place (1.2 à 1.4, 3.4, lots L17 et L18, annexe A) ; cette section les garde datées, avec ce qu’elles remplacent. Le §19 les complète le même jour.

- **Prix.** Site vitrine 2 000 € HT, boutique 5 000 € HT, site complet 8 900 € HT (stratégie, illustration, motion design, déclinaisons pour les réseaux sociaux et l’impression) ; onze options à prix fixe, acceptées ensuite (§19) ; application mobile dès 3 000 € HT ; agent vocal dès 2 000 € HT, sur devis. « On diminue les prix ». Remplace les 1 900 €, 2 900 €, 3 900 €, 4 900 €, 7 900 € et 16 900 € cités aux §16 et §17.
- **Cadrage.** 999 € HT les dix heures, payé en une fois, facultatif : seulement quand le périmètre est flou. L’heure à 99 € HT ne vaut qu’après la livraison.
- **Maintenance et hébergement.** 99, 249 ou 449 € HT par mois pour un logiciel ou un agent, 79, 149 ou 249 € pour un site (§19), sans engagement de durée. Chaque forfait comprend 30 € d’hébergement par mois, 20 € de Vercel et 10 € de base de données ; seul le dépassement est refacturé, sans marge. Le modèle d’IA est refacturé à l’usage, sans marge. Par défaut sur les comptes de Simon ; sur demande, sur des comptes au nom du client, au même prix.
- **Cible.** « Je vise plutot les TPE et PME plutot que les ETI ».
- **Offres.** Une seule page de marketing, `/services/ia-marketing`, qui dit tout ce que nous faisons (publicité, site, référencement, e-mails, marketing automation) ; des offres qui associent plusieurs services ; des offres par métier. Aucune page pour les formations SEO, GEO et Copilot, ni pour l’audit UX. Le GEO garde ses deux pages. Pas d’axe santé pour l’instant.
- **Marque blanche.** « Oui marque blanche / sous traitance / partenariat » : `/secteurs/agence` sort du noindex au lot P2.
- **Absence de Simon.** Des partenaires prennent le relais.
- **Chiffres des clients.** Google PageSpeed pour Balzeo et Amploi, WooCommerce Analytics pour Les Carnets de Montpellier. Les heures gagnées sont des estimations et s’annoncent comme telles.
- **Retraits.** Fiche d’Isabelle Diaz ; un nom d’entreprise sur la maquette de la page Toulouse, où la clause reste citée sans lui ; rétention de Balzeo, sans source ; lien vers le règlement européen des litiges en ligne.
- **Reporté à la mise en ligne du nouveau site** : demande d’indexation à la main, MailerLite, liens Cal, dépôt public.
- **Comptage des visites** (24/12/2026 au soir) : « Non, laisse ». Umami et Vercel Web Analytics restent et comptent chaque visite ; la page de confidentialité du nouveau site dira ce qui se passe, sans promettre d’accord préalable.
- **Notation des maquettes.** Une grille de 240 points, dont 40 propres au type de page et 64 d’animation, et trois notes, la page, l’ensemble et le site (§19) ; aucune vitesse mesurée sur des maquettes ; aucun point pour la ressemblance avec l’ancien site ; « c au juge de trancher pas mon avis personnel ». Les anciennes notes 10/10 n’ont plus de valeur. La grille classe nos versions entre elles : elle ne prédit aucun prix.

## 19. Décisions de Simon du 24/12/2026, suite : paiement, prix écrits, menu, mise en ligne du nouveau design

Prises le même jour que le §18, après lui. `32-strategie.md` les porte à leur place (3.4, 3.6, 4.2, 6.1, 7, annexe A) ; cette section les garde datées, avec ce qu’elles remplacent. Les prix, l’entretien, les deux formules de n8n et les CGV sont en ligne depuis la PR #393 (commit `dc8305e8`).

- **Prix des sites.** 2 000, 5 000 et 8 900 € HT, à prix fixe, chacun avec son contenu écrit, et onze options à prix fixe (`src/data/pricing.ts`, `/tarifs/marketing-digital`). Un bon de commande remplace le devis ; l’application mobile reste sur devis.
- **Paiement.** La moitié à la commande, l’autre moitié à la livraison. Les 999 € du cadrage se déduisent en entier de la première moitié. Un client qui s’arrête en route ne doit que l’acompte. Remplace le paiement en trois fois : 30, 40 puis 30 %.
- **CGV.** Version 1.2, datée du 24/12/2026.
- **Entretien.** Dès 79 € HT par mois pour un site, dès 99 € pour un logiciel ou un agent, au même prix que les comptes soient les nôtres ou au nom du client ; 30 € d’hébergement compris par mois, le dépassement au coût réel, sans marge.
- **n8n, deux formules.** Un serveur réservé au client et géré par Waimia, son coût refacturé sans marge ; ou un compte n8n à son nom. La licence de n8n l’autorise tant que le client n’ouvre pas l’éditeur de notre serveur.
- **Déplacements.** Compris à Bordeaux ; ailleurs, Toulouse comprise, la journée sur place est facturée, au prix écrit sur le devis.
- **Menu à cinq portes.** Services, Métiers, Tarifs, Cas clients, Ressources. Formations passe dans Ressources : « comme formation n'est pas au même niveau mettre formation dans ressources ». `/secteurs`, la liste des métiers, est à créer ; l’adresse redirige aujourd’hui vers `/services`. Remplace le menu à huit liens du §14.
- **Mise en ligne du nouveau design, acceptée.** Par petits lots, une PR chacun, les pages les plus visitées en dernier ; le générateur des pages entre dans le dépôt. `32-strategie.md` 6.1 décrit les dix-neuf lots et les fiches L et V que chacun met en ligne. Remplace la mise en production par `src/sections/` et `gen:section-aggregate` (§12, §13, §15).
- **PDF et e-mails.** Quinze documents et six e-mails refaits au nouveau design ; ils sortent avec le nouveau site.
- **Notation des modèles.** Grille de 240 points, jurés neufs à chaque version, trois notes : la page, l’ensemble, le site. Toutes les pages sont notées d’abord ; les améliorations reprennent le 31/12/2026. Remplace la grille d’Awwwards du §17.
- **Modèles dérivés.** Quatre à dessiner après le 31/12/2026 : `/conformite-ia` depuis l’audit, `/lp` depuis la landing page, `/tarifs/marketing-digital` depuis les tarifs, `/ressources/outils/calculateur-roi-ia` depuis l’outil. Celui de `/secteurs` est en cours de dessin.
- **Titre de Simon.** « Ingénieur en systèmes IA » ; « architecte » est réservé aux inscrits à l’Ordre.
- **Agent de Brow.X.** En test, en conditions réelles ; le site le dit, sans chiffre tant que le client ne les a pas relevés.
- **Comptage des visites.** Rien ne change pour l’instant ; c’est la seule question qui attend encore sa réponse (`32-strategie.md`, 7).

## 20. Tout le site au nouveau design (25/12/2026)

Demande de Simon, le matin du 25/12/2026 : « enchaine chaque modèle et chaque pages jusqu'à la mise en complète », sans nouvelle demande de permission et sans perdre en vitesse. Remplace la mise en ligne par petits lots du §19. Livrée par la PR #397, après les quinze métiers de la PR #395.

- **Ce qui est en ligne.** Les 381 pages, les douze PDF, les deux rapports calculés et les six e-mails. Les trois modèles qui manquaient (`/conformite-ia`, `/lp`, `/tarifs/marketing-digital`) ont été dessinés et montés ce jour-là, sans passer par un artefact ni par les jurés.
- **Où vit le design.** `packages/papier`, seule source (`README.md` du paquet). Une maquette reprise part de ses fichiers et y revient. Le texte des pages uniques est dans `packages/papier/textes/`, celui des autres dans `src/content/`.
- **Ce qui n'a pas bougé.** Adresses, canoniques, H1 et types de données structurées, comparés page par page à l'ancien site ; les titres aussi, sauf celui de `/ressources/outils/grille-audit-site-internet`, accordé au nouveau document (« 8 points » au lieu de « 8 axes »), et sept descriptions, pour la même raison (six documents et `/lp`).
- **Perdu, puis remis le jour même (PR #398).** Le nouveau générateur donnait la même fin à tous les articles, ne menait plus d'un cas client à un autre, laissait treize services sans ressource gratuite, coupait le blog et les cas clients de leurs liens vers les services, et ne posait plus les attributs qui mesurent les clics ; l'accueil était passé de onze mentions de Claude à une. Les règles vivent dans `packages/papier/suites.mjs`, gardées par `scripts/tests/papier-suites.test.mjs`.
- **Décidé sans Simon, réversible.** Contact ne demande plus que l'e-mail (D31) ; la politique de confidentialité passe en version 1.4, parce que le nouveau site ne recueille plus la liste des pages vues ; quatre phrases de `/services` sont de la main de l'agent.
- **À surveiller.** Search Console, au bilan du 22/02/2027 : il remplace, le soir même, le relevé prévu à J+28 (§22).
- **Reste.** Les améliorations des modèles reprennent le 31/12/2026, de la note la plus faible à la plus forte ; les textes des métiers et des villes sont à réécrire ; les anciens composants sans emploi sont à retirer du dépôt ; aucun essai sur un vrai iPhone, sous Firefox, dans Gmail ou dans Outlook.

## 21. Une question, une page : le plan de pages appliqué (25/12/2026)

Demande de Simon, le 25/12/2026 : « consolider la strat seo », avec « fusion suppression ajout réecriture ». Appliquée le jour même en deux lots, le premier en ligne à 20 h 17 (PR #400). Le détail et la suite sont dans `32-strategie.md`, 6.0.

- **Fait.** 104 pages fondues dans celle qui répond le mieux à la même question, 75 réécrites, 24 complétées. Le site passe de 380 à 276 pages. `docs/seo/keywords.json` dit la page de chaque requête suivie.
- **Ne bouge pas.** Le title, la description et le H1 des 26 pages qui font les clics, sauf neuf titres ou descriptions posés le soir (§22).
- **Change pour la routine.** Avant d'écrire un article, elle cherche la page qui répond déjà ; si elle existe, elle la complète (`docs/seo/ROUTINE.md`, section 4). La cadence quotidienne reste celle de Simon ; l'ordre du travail change le soir (§22).
- **Reste.** Deux articles à fondre quand Google aura lu les pages qui les reprennent, quatre pages que Simon doit décider (oui, le soir même, §22), et dix adresses par jour à faire lire à Google (`26-indexation-a-demander.md`).
- **Remplacé.** L'ordre du travail et les dix contenus à créer du §16 (points 3 et 7).

## 22. Décisions de Simon du 25/12/2026 au soir

Prises après la mise en ligne des pages, sur les questions de la stratégie et sur le rapport d'un auditeur indépendant ; trois datent de la nuit, le 26/12. `32-strategie.md` les porte à leur place (sections 0, 3.4, 6.1, 6.5, 7, 8 et annexe A) ; cette section les garde datées, avec ce qu'elles remplacent.

- **Bilan des pages.** Le 22/02/2027 au plus tôt, et une semaine pleine après la fin de la mise à jour que Google annonce pour janvier, contre le relevé W49. Remplace le relevé du 22/01/2027 contre W52 : une mise à jour de Google, du 2 au 18/12, traverse W52, et aucune page réécrite n'aurait eu ses 28 jours.
- **Pages gelées.** Neuf titres ou descriptions prêts, posés le soir même avec le texte neuf, pour que Google lise tout en une fois. Plus rien ne bouge en tête des 26 pages avant le bilan.
- **Ordre du travail.** Une page devenue fausse, puis les pages qui vendent, puis l'actualité, une fois par semaine ; et un article neuf par semaine, sur une question que le site ne traite pas. Remplace l'actualité en premier et l'absence de plafond du 11/11/2026.
- **Hors du site.** Chantier ouvert : listes d'agences, annuaires, avis des clients. Rien ne s'achète, et chaque envoi reste à Simon. Remplace, sur ce point, le « hors périmètre » du goal de décembre.
- **Installation de Claude Team.** 999 € HT, prix fixe, jusqu'à dix personnes, dix heures : les sièges ouverts, les réglages de sécurité, les règles d'usage écrites, trois skills faits avec l'équipe, deux heures de prise en main. L'abonnement se paie à Anthropic ; au-delà de dix personnes, sur devis. À ne pas confondre avec le cadrage facultatif, au même prix, qui précède un projet.
- **Comment se fait un site.** Un site neuf se fait avec notre système : Astro, contenus en fichiers, dépôt Git, assistant IA branché dessus pour publier ; pages statiques par défaut, autre rendu selon le besoin. C'est la base sur laquelle l'agence mise, à la place de WordPress, de Lovable et des autres CMS. Une boutique neuve : Shopify. Un site existant se garde et se pilote par l'IA, par son API ou son connecteur officiel, depuis ChatGPT, Codex, Gemini, Claude ou Mistral ; ou il passe à notre système. Plus de site neuf sous WordPress, Webflow ou Framer.
- **Sans code.** Offre ouverte : Make, n8n, Webflow, Airtable et Notion ; par défaut, Claude et ses artefacts (documents, tableaux de bord, prototypes, petites applications). Remplace le refus du 14/10/2026.
- **Pages neuves.** `/services/agence-no-code`, `/services/site-internet-restaurant`, `/implantations/bordeaux/agence-web`, `/implantations/bordeaux/consultant-seo` et le guide `/ressources/guides/site-statique-ou-dynamique` : le site passe de 276 à 281 pages. Bordeaux fait exception à `docs/strategy/18-absorption-seo-virtuoseweb.md`, qui écartait toute page « agence web » de ville.
- **Prix.** Publicité en trois formules, budget des annonces à part, trois mois d'engagement : 400 € HT par mois pour un budget de moins de 400 €, avec 200 € de réglage au départ, puis 990 et 1 490 €. Site par abonnement : il reste à Waimia, et le client peut l'acheter 1 000 € HT après 24 mois. Page à 150 € HT avec les textes et les images du client ; 100 € HT de plus si nous écrivons, illustrons et animons. Pack le plus complet : 150 demandes par mois ; au-delà, traitées sans supplément, et un nouveau prix proposé si cela dure deux mois de suite. Le 26/12 : SEO et GEO Léger, 300 € HT par mois, cinq articles par mois et le suivi par les données, trois mois d'engagement ; le pack Visibilité, à 649 € HT, passe de deux à trente articles par mois, le reste inchangé. Une page complétée compte pour un article.
- **Ce que les pages peuvent dire.** Formations déjà données : deux sessions de groupe, vingt personnes chacune, et la prise en main à la livraison d'un projet ; rien de plus précis. Huit projets sont livrés, dont Izakaya Marrakech, en trois langues ; un est en cours, Brow.X ; un est à nous, Waimia OS. Avocats, notaires et professions de santé ont un accord de confidentialité sans limite de durée, signé avant toute mission. L'avis de Simon sur Claude est signé : le plus stable et le plus performant de ceux qu'il utilise ; l'application garde ses données aux États-Unis.
- **CGV.** Version 1.3, datée du 26/12/2026 : engagement de trois mois et réglage de la publicité (article 4), site par abonnement (article 9), accord de confidentialité (article 10).
- **Nom.** Waimia se dit « agence » partout, plus « studio », sauf dans le H1 de l'accueil (26/12).
