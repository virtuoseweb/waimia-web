# Goal proposé : chantier SEO/GEO et conversion de waimia.com (décembre 2026)

Texte à fixer comme goal (une seule phrase de condition, puis les règles) :

> **Terminé quand** chaque tâche marquée « agent » du backlog `P03-backlog-agent.md` (pack du 6/12) est dans l'un de ces trois états, consignés dans `docs/state/21-goal-seo-geo-registre.md` (copie Drive : `R3-registre-execution.md`) avec une ligne par tâche :
> 1. **livrée** : PR ouverte vers `main`, CI verte sur son dernier head, preuve sur le build servi (mesure avant/après chiffrée, capture si visuel), lien de la PR ;
> 2. **bloquée** : la dépendance est nommée (décision Dxx de Simon, élément à fournir, accès manquant) avec la question exacte à poser ;
> 3. **écartée** : raison sourcée (déjà fait sur `main`, cible de la table S45 incohérente, contredit une décision).
>
> Les tâches « Simon » et « routine » ne sont pas exécutées : elles sont listées une fois, avec ce que Simon doit faire.

## Mesures de sortie (rejouables)

| Mesure | Base 06/12 (build actuel) | Cible | Instrument |
|---|---|---|---|
| Pages où la requête S45 manque au title, au H1 ou aux 100 premiers mots | 160 / 306 | 0, hors cibles écartées et justifiées | `s90-measure.py` sur `dist/client` |
| Pages indexables sans lien contextuel entrant | 31 (crawl du 30/11) | 0 | crawl du build |
| Liens entrants vers `guides/claude-ia` | 1 | ≥ 30 | idem |
| `docs/seo/keywords.json` d'accord avec la table S45 | non | oui | diff scripté |

## Ordre

1. S90 : une PR par silo, dans l'ordre de priorité de la carte L : S4 Claude, S2 Agents, S3 Automatisation (sans `services/automatisations`), S1 Agence, S7 GEO, S5 Sur mesure, S9 Formation, S10 Conformité, S6 Données, S8 Site web, puis T. Ensuite `keywords.json`.
2. Petites tâches à PR unique : S76, S79, S80, S81, S82, S104, S75, S63.
3. Maillage : S65 (carte dans `docs/seo/`), S66, S67, S71.
4. Cannibalisations et fusions sans décision en attente : S46, S61, S70 (redirection seulement si GSC le confirme, sinon « bloquée »).
5. Sections courtes sans création de page : S49 (IA agentique dans `agent-ia-definition`).

Hors de ce goal : les 27 créations de L.4 (S72, S41, S43, S50), à raison de 3 par semaine sur 12 mois. Elles forment un goal n° 2, à fixer quand celui-ci est atteint ; le hub prix (S41) attend D24.

## Règles (non négociables, reprises du brief)

- Source avant affirmation : aucun chiffre, prix ou fait sans source lue dans la session.
- Ne jamais saisir d'identifiant, ne jamais fusionner, ne jamais pousser sur `main`.
- Une PR par tâche ou par silo, branche partie d'`origin/main` à jour ; à la fin de chaque PR : lien, CI, preuve, reste à faire.
- Ne toucher ni aux tâches planifiées ni aux fichiers de données de la routine SEO quotidienne (`docs/seo/ROUTINE.md`).
- Garder FormGuard et `_t`. Ne pas toucher `services/automatisations`.
- Question de tri : est-ce que ça rapproche Simon d'un rendez-vous client ?

## Garde-fous de volume

- Au plus 10 PR ouvertes non fusionnées à la fois (lot A compris). Au-delà, le travail continue en commits sur des branches poussées sans PR, et l'agent donne à Simon la file à fusionner, dans l'ordre.
- Un build à la fois ; supprimer `dist` et `.vercel` des worktrees fusionnés.
- Chaque rapport de fin de PR indique ce qui reste dans le registre (compte livrées / bloquées / écartées / restantes).
