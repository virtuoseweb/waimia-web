# Carte thématique de waimia.com

`carte-thematique-waimia.csv` est la table de référence des pages du site : une ligne par URL (332 lignes), avec son silo, son rôle et sa requête cible. Elle vient du pack SEO/GEO du 6/12/2026 (`data/carte-thematique-waimia.csv` du dossier Drive, tâche S65).

## Colonnes

| Colonne | Contenu |
|---|---|
| `url` | chemin de la page, sans domaine |
| `silo`, `silo_nom` | silo S1 à S10, ou T (transverse) |
| `role` | pilier commercial ou info, sous-pilier, grappe commerciale ou info, transversal, actualité, hub local, noindex |
| `requete_cible` | requête visée par la page |
| `volume`, `kd` | volume mensuel et difficulté relevés pour le pack |
| `impressions_gsc_28j`, `clics_gsc_28j` | Search Console, 28 jours avant le pack |
| `mots` | nombre de mots relevé pour le pack |
| `liens_internes_entrants` | liens contextuels entrants relevés pour le pack (0 = page orpheline, tâche S67) |
| `action` | action prévue par le pack, quand il y en a une (20 lignes) |

Les colonnes chiffrées sont un relevé daté du 6/12/2026, pas une mesure tenue à jour.

## Règle

Avant de créer une page, chercher sa requête dans `requete_cible` : si une page la vise déjà, enrichir celle-ci plutôt que d'en créer une seconde. Toute nouvelle page est ajoutée à la table avant publication, avec son silo, son rôle et sa requête.
