# G3 · Suivi GEO : mode d'emploi du relevé

Fichier de relevé : `docs/seo/geo-tracking.csv`. Il contient les 20 prompts du chapitre 10.4 du rapport, sur 5 moteurs : 100 lignes vides, une par prompt et par moteur. Rien n'est pré-rempli : aucune mesure n'a été faite pour ce lot.

Tâche : G3 du lot G (rapport du pack, action G7, chap. 10.3). Le relevé est mensuel, le 1er de chaque mois, environ 45 minutes, par Simon ou un agent navigateur (RC:1633).

## Ce que mesure le fichier

Le rapport veut savoir si Waimia est cité par les moteurs génératifs sur les requêtes qui amènent des clients. Il fixe les moteurs : ChatGPT (recherche), Claude (recherche web), Perplexity, Gemini et Google AI Mode ; et les trois choses à noter : Waimia cité (oui ou non), URL citée, concurrents cités (RC:1633). Le KPI du rapport compte les citations « sur 20 prompts × 5 moteurs » (RC:1804), d'où le format long : une ligne par couple prompt et moteur.

## Les colonnes

| Colonne | Contenu |
| --- | --- |
| `id_prompt` | P01 à P20, dans l'ordre du chap. 10.4 du rapport (RC:1638 à :1657). Ne pas renuméroter. |
| `prompt` | Le texte exact à coller dans le moteur. Ne pas le reformuler d'un mois à l'autre. |
| `moteur` | Un des cinq moteurs ci-dessus. |
| `mois` | Mois du relevé, au format `AAAA-MM`. |
| `date_releve` | Date du jour, `AAAA-MM-JJ`. |
| `waimia_cite` | `o` si « Waimia » ou « Simon Beros » apparaît dans le texte de la réponse. `n` si la réponse a été lue et ne les nomme pas. Vide : non relevé. |
| `url_citee` | L'URL de waimia.com présente dans les sources ou les liens de la réponse, en entier. Vide si aucune. Une page peut être citée sans que le nom le soit, et inversement : les deux colonnes sont indépendantes. |
| `concurrents_cites` | Les noms ou domaines cités dans la réponse, séparés par des points-virgules. |
| `releve_par` | `Simon` ou le nom de l'agent. |
| `capture` | Chemin ou ancre de la réponse copiée, voir « Où ranger la réponse ». |
| `notes` | Tout ce qui sort du cadre : réponse en anglais, moteur indisponible, erreur factuelle sur Waimia. |

Tous les champs sont entre guillemets, pour que les virgules des noms de concurrents ne cassent pas le fichier.

## Procédure

1. **Le 1er du mois**, ouvrir `geo-tracking.csv`. Pour un nouveau mois, copier les 100 lignes à la suite des précédentes et renseigner `mois`. Le premier relevé sert de base : le rapport n'a aucune mesure sur ces 20 prompts (RC:1804, « 0 mesuré »).
2. **Mêmes conditions chaque mois** : mêmes comptes, langue française, même mode de recherche. C'est une recommandation de méthode, pas un fait du rapport : sans elle, un écart d'un mois à l'autre peut venir du réglage et non de l'évolution du site.
3. **Un moteur à la fois.** Pour chaque moteur, ouvrir une nouvelle conversation par prompt, activer la recherche web quand elle ne l'est pas par défaut, coller le prompt tel quel.
   - ChatGPT : mode recherche. Claude : recherche web activée. Gemini et Google AI Mode : connectés à un compte.
   - Perplexity demande une connexion (RC:3799). ChatGPT, Claude et Gemini passent par les comptes de Simon (RC:3798) : un agent navigateur ne peut pas les relever sans accès.
4. **Lire la réponse en entier**, puis les sources affichées. Remplir `waimia_cite`, `url_citee`, `concurrents_cites`. Mettre `n` plutôt que laisser vide quand la réponse a été lue.
5. **Ranger la réponse** (section suivante), puis noter `capture`.
6. **Prompt 20, « Waimia avis »** : c'est une requête de marque. Waimia y est nommé par construction. Lire ce que le moteur en dit et noter les erreurs dans `notes` (une adresse fausse, un service inventé). Ne pas l'ajouter au compte de citations sur les requêtes sans marque.
7. **Tenir le journal.** Reporter le total du mois dans `docs/seo/journal.md`, avec les nouveaux domaines référents (RC:1711, suivi mensuel).

## Où ranger la réponse

Le protocole du chapitre 26.9 demande de copier chaque réponse dans `docs/seo/geo-baseline/AAAA-MM.md` avec « Waimia cité oui ou non, sources citées » (RC:3801). Le CSV garde le résultat en une ligne ; le fichier du mois garde le texte de la réponse. `capture` pointe de l'un vers l'autre, par exemple `geo-baseline/2026-12.md#p05-chatgpt`. Le dossier `docs/seo/geo-baseline/` n'existe pas encore : il est à créer au premier relevé.

## Compter

- **Citations du mois** : nombre de lignes où `waimia_cite` vaut `o` ou `url_citee` n'est pas vide, sur P01 à P19 (95 lignes, hors requête de marque).
- **Total du rapport** : le KPI « 20 prompts × 5 moteurs » parle de 100 lignes. Si Simon veut suivre cette définition, ajouter P20. Question 2.
- **Objectifs du rapport** : base au premier relevé, puis +3 citations à 60 jours et +8 à 90 jours (RC:1804, colonnes 30 j, 60 j, 90 j). Ce sont des « hypothèses de pilotage, pas des promesses » (RC:1808). Si les domaines référents réels sont sous 12 à 60 jours, le rapport divise les objectifs de trafic par deux (RC:1808).

## À ne pas mélanger

Le 30/11, un relevé du Mode IA de Google a porté sur 11 autres prompts, formulés autrement : Waimia est cité sur 1 de ces 11 (RC:3586, RC:3780). Ce relevé, sur un seul moteur, n'est pas comparable au présent fichier : il n'est pas repris dans le CSV et ne sert pas de base. Le chapitre 26.9 prévoit de faire tourner les 11 prompts et les 20 prompts ensemble, soit 31 prompts (RC:3801, RC:3994). Question 1.

## Usage de la mesure

La page `/services/referencement-ia` (à créer : elle n'existe pas dans `src/content/services` au 06/12/2026, la décision D2 du rapport la reformule depuis `seo-geo-contenu`, RC:304) doit présenter la méthode du site et ses résultats de suivi GEO « dès qu'ils existent », et « ne publier que des résultats réels » (RC:1662). Les chiffres de ce fichier peuvent y servir une fois deux ou trois mois relevés. Avant, la page ne cite pas de résultat.

## Questions pour Simon

1. Fusionne-t-on les deux protocoles, 20 prompts du chap. 10.4 et 11 prompts du Mode IA du 26.9 (31 prompts, RC:3994), dans un seul fichier, ou garde-t-on `geo-tracking.csv` pour les 20 et `geo-baseline/` pour les 11 ?
2. Le KPI compte-t-il les 100 lignes (P20 inclus) ou les 95 sans requête de marque ?
3. Qui relève : Simon à la main, ou un agent navigateur avec quels accès aux comptes ChatGPT, Claude et Gemini ? Le rapport ne les lui donne pas (RC:3798).
4. Les prompts contiennent une espace insécable avant le point d'interrogation et les deux-points, conforme à la typographie du dépôt. Un moteur n'y réagit pas à ma connaissance, mais cela n'a pas été testé : en cas de doute au premier relevé, la remplacer par une espace ordinaire pour tous les prompts.

## Sources

`RC` = `/private/tmp/claude-501/-Users-simonberos-waimia-web/5a527c91-c31e-409b-a9f5-d80bd831a808/scratchpad/pack-dl/rapport-complet.md`.

- Les 20 prompts : RC:1638 à RC:1657 (copiés mot pour mot, avec une espace insécable avant « ? » et « : »). Action G7, moteurs, champs à noter, fichier : RC:1633.
- KPI, objectifs et réserve : RC:1804, RC:1808. Rituel mensuel : RC:1711 (chap. 11.5) et RC:1810 (13.3).
- Mesure du 30/11, limites, protocole mensuel : RC:3586, RC:3780, RC:3798, RC:3799, RC:3801, RC:3994.
- Page GEO de Waimia, résultats réels uniquement : RC:1662.
