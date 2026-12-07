# Goal : chantier SEO/GEO et conversion de waimia.com (décembre 2026)

Arbitrages de Simon du 6/12/2026, intégrés ci-dessous :
- « agence automatisation ia » reste sur `systemes-operationnels-ia`, comme le corrige l'annexe M (M.7, M.8, M.10) ; `services/automatisations` garde « automatisation des processus » (choix initial pour la carte L retiré le même jour, après lecture de M.10) ;
- `docs/seo/keywords.json` est aligné sur la table S45 dans une PR dédiée ;
- les 27 créations de L.4 entrent dans ce goal ;
- aucune limite au nombre de PR ouvertes ; l'agent tient l'ordre de fusion dans le registre.

Texte à fixer comme goal :

> **Terminé quand** chaque tâche du registre `R2-backlog.md` du pack (227 tâches, lots A à S, S91 à S105 de l'annexe N compris) et chacune des 27 créations de L.4 est dans l'un de ces trois états, consigné dans le registre R3 du Drive et dans `docs/state/21-goal-seo-geo-registre.md`, avec une ligne par tâche :
> 1. **livrée** : PR ouverte vers `main`, CI verte sur son dernier head, preuve sur le build de production servi en local (mesure avant/après chiffrée, capture si visuel), lien de la PR ;
> 2. **bloquée** : la dépendance est nommée (décision Dxx de Simon, élément à fournir, accès manquant, fait introuvable) avec la question exacte à poser ;
> 3. **écartée** : raison sourcée (déjà fait sur `main`, cible de la table S45 incohérente, contredit une décision).
>
> Les tâches « Simon » et « routine » ne sont pas exécutées : elles sont listées une fois, avec ce que Simon doit faire.

## Mesures de sortie (rejouables)

| Mesure | Base 06/12 (build actuel) | Cible | Instrument |
|---|---|---|---|
| Pages où la requête S45 manque au title, au H1 ou aux 100 premiers mots | 160 / 306 | 0, hors cibles écartées et justifiées | `s90-measure.py` sur `dist/client` |
| Pages indexables sans lien contextuel entrant | 31 (crawl du 30/11) | 0 | crawl du build |
| Liens entrants vers `guides/claude-ia` | 1 | ≥ 30 | idem |
| `docs/seo/keywords.json` d'accord avec la table S45 | non | oui, hors désaccords tranchés dans `22-keywords-alignement-s45.md` | diff scripté |
| Créations de L.4 | 0 / 27 | 27 livrées, bloquées ou écartées | registre |

## Ordre

1. S90 : PR #214 à #223 (silos S4, S2, S3, S1, S7, S5, S9, S10, S6, S8). Le silo T est repris avec S70 et les pages secteurs.
2. `keywords.json` : PR dédiée, selon `22-keywords-alignement-s45.md` (6 cibles où S45 a raison, requêtes absentes à 150 recherches par mois ou plus, cas S70 laissé en attente).
3. Inventaire : une ligne par ID de R2 dans le registre, avec son état (« agent », « Simon », « routine », « caduque : fusion du 23/11 », « déjà fait ») ; l'exécution suit ensuite l'ordre du chap. 28 §6 (P01), puis du chap. 14 (P03), après vérification dans `R1-decisions.md` de la décision dont la tâche dépend.
4. Petites tâches à PR unique : S76, S79, S80, S81, S82, S104, S75, S63.
5. Maillage : S65 (carte dans `docs/seo/`), S66, S67, S71.
6. Cannibalisations et fusions sans décision en attente : S46, S61, S70 (redirection seulement si GSC le confirme, sinon « bloquée »).
7. Sections courtes : S49 (IA agentique dans `agent-ia-definition`).
8. Créations de L.4 (S72, S41, S43, S50), dans l'ordre de priorité de la carte L. Une page sans fait sourcé est « bloquée », jamais inventée. Le hub prix (S41) attend D24.

## Règles (non négociables, reprises du brief)

- Source avant affirmation : aucun chiffre, prix ou fait sans source lue dans la session.
- Ne jamais saisir d'identifiant, ne jamais fusionner, ne jamais pousser sur `main`.
- Une PR par tâche ou par silo, branche partie d'`origin/main` à jour, fichiers disjoints des autres PR ouvertes ; à la fin de chaque PR : lien, CI, preuve, reste à faire.
- Ne toucher ni aux tâches planifiées ni aux fichiers de données de la routine SEO quotidienne (`docs/seo/ROUTINE.md`), sauf la PR `keywords.json` décidée par Simon le 6/12.
- Garder FormGuard et `_t`.
- Pas de nouveau title sur une page modifiée depuis moins de 3 semaines (règle 5 de l'index du pack) ; la vérifier aussi sur les PR S90 avant leur fusion.
- Question de tri : est-ce que ça rapproche Simon d'un rendez-vous client ?

## Garde-fous de volume

- Pas de limite au nombre de PR ouvertes. Le registre tient l'ordre de fusion à jour ; une PR qui touche un fichier d'une autre PR ouverte attend sa fusion.
- Un build à la fois ; supprimer `dist` et `.vercel` des worktrees fusionnés.
- Chaque rapport de fin de PR indique ce qui reste dans le registre (compte livrées / bloquées / écartées / restantes).
