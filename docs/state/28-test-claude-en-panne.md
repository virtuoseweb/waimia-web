# Test « Claude en panne » : page utilitaire, mesure à 3 mois

Tâche S7 / L4-27 de `docs/state/23-inventaire-R2.md` et ligne 27 du registre `docs/state/21-goal-seo-geo-registre.md`. Décision de Simon : le test est lancé.

## Ce qui est testé

- Page : `src/content/guides/claude-en-panne.json`, route `/ressources/guides/claude-en-panne`, gabarit G7 en version courte (une page utilitaire, environ 2 000 mots), silo `claude`.
- Requêtes visées : « is claude down » (volume 1 300 selon le brief du lot), « claude en panne », « claude down ».
- Hypothèse : une page qui apprend à lire status.claude.com, à distinguer panne, surcharge et limite d'usage, puis donne un plan de repli, prend des impressions sur ces requêtes sans cannibaliser une page existante.
- La page ne donne aucune donnée en temps réel : elle renvoie vers status.claude.com. Les incidents cités sont datés et viennent de cette page.

## Dates

- T0 : le jour du déploiement de la page sur `main` (production). Le brief suppose une mise en ligne autour du 7/12/2026, d'où la mesure au 7/03/2027. Si le déploiement glisse, la mesure glisse du même nombre de jours : T0 + 3 mois.
- Mesure : à T0 + 3 mois, soit le 7/03/2027 si T0 = 7/12/2026.

## Mesure (Search Console)

1. Propriété `waimia.com`, rapport Performances, type de recherche Web.
2. Filtre Page : égal à `https://waimia.com/ressources/guides/claude-en-panne`.
3. Période : de T0 à T0 + 3 mois. Relever les impressions totales et la position moyenne ; le mensuel est le total divisé par 3.
4. Relever aussi, onglet Requêtes, les lignes « is claude down », « claude en panne », « claude down ».

## Critère de repli

Une des deux conditions suffit :

- moins de 100 impressions par mois en moyenne sur les 3 mois ;
- position moyenne au-delà de 30.

Sous 100 impressions, la position moyenne est peu fiable : lire alors le seuil d'impressions en premier.

## Repli

- L'article `blog/panne-claude-resilience-ia-entreprise` n'existe pas dans `src/content/blog/` (126 fichiers listés le 7/12/2026, aucun nom contenant panne, résilience ou continuité). La seule occurrence de ce slug dans le dépôt est une URL de `claudin.tech` dans `docs/seo/data/state/competitors.json`, c'est-à-dire un article d'un concurrent. Il n'y a donc aucune page de fusion.
- Repli applicable : passer la page en noindex (`"seo": { "noindex": true }` dans le JSON), sans redirection, sans suppression. Les liens sortants vers `/services/integration-claude` et les guides Claude restent utiles aux lecteurs qui y arrivent déjà.
- Si le seuil est atteint : garder la page indexée, l'ajouter à `docs/seo/keywords.json` avec sa requête principale, puis juger l'extension (G7 complet) à la lumière des requêtes réellement servies.

## Limites

- Le volume de 1 300 vient du brief du lot, sans export Semrush relu ici.
- L'impression d'une page utilitaire dépend des incidents réels : une période calme sur status.claude.com réduit les recherches. Trois mois peuvent tomber sur un trimestre sans incident marquant ; relever les incidents de la période sur la page d'état avant de trancher.
