# Sous-piliers : proposition (lot S71, règle 2 de L.3)

Règle : un pilier liste toutes ses grappes par sous-thème ; au-delà de 15 liens, on propose des sous-piliers. Rien n'est créé ici. Les blocs posés sur les piliers (`PILLAR_GROUPS`, `src/lib/internal-mesh.ts`) portent 15 liens au plus, choisis par sous-thème ; le reste des pages attend le sous-pilier. Pages comptées d'après `docs/seo/carte-thematique-waimia.csv`.

## Silos de plus de 15 pages

| Silo (pages) | Sous-thèmes proposés | Pages rattachées (L.2) | Page qui pourrait devenir sous-pilier |
|---|---|---|---|
| S4 Claude et LLM (66) | Accès et offres | claude-gratuit, claude-pro-vs-team, claude-max-pme, claude-fonctionnalites-pme, claude-for-small-business, claude-tpe, claude-pme | `guides/claude-pme` (déjà le plus lu du silo, 231 impressions) |
| | Produits Claude | claude-cowork, claude-skills, claude-design, claude-duet, claude-in-chrome-entreprise, claude-plugins-entreprise, claude-managed-agents, mcp-claude | `guides/claude-cowork` (75 impressions, 23 liens entrants) |
| | Claude Code | claude-code-entreprise, claude-code-mods, blog/claude-code-skills, deux comparatifs Claude Code | `guides/claude-code-entreprise` (28 liens entrants) |
| | Choisir et coûter | quel-modele-claude-choisir, cout-integration-claude-pme, guide-achat, checklist 90 jours | hub prix à créer (D24), non existant |
| | Autres LLM | chatgpt, chatgpt-business, chatgpt-dots, mistral-ai, gemini, comparatifs | `comparatifs/chatgpt-claude-gemini-perplexity-pme` (porte déjà un bloc) |
| S8 Site web, SEO, acquisition (46) | aucun sous-thème dans L.2 | à définir avec D25 | non proposé : L.2 ne donne pas de découpage |
| T Transversal (38) | hors silo : relie les silos | n/a | aucun |
| S3 Automatisation (35) | n8n | n8n-prix, n8n-auto-heberge-rgpd, workflow-erreur-n8n-ia, automatiser-relance-devis-n8n, avis-n8n-vs-zapier-2026 | `services/automatisation-n8n` (sous-pilier de la carte) |
| | Make | plugin-make-claude, tutoriel-make-tri-emails-claude, make-gestion-erreurs-ia | `services/automatisation-make` (sous-pilier de la carte) |
| | Finance | automatisation-factures-fournisseurs-pme (1 064 impressions), saisie-automatique-factures-pme, relance-factures-impayees-automatique-pme, facture-electronique-reception-pme | `guides/automatisation-factures-fournisseurs-pme` |
| | Ventes et CRM | devis-automatise, cabler-son-crm-en-10-jours, crm-scoring-routing, sequences-de-suivi | `guides/devis-automatise` |
| S2 Agents IA (32) | Services d'agents | agent-support-client, agent-qualification-leads, agent-traitement-documents, base-de-connaissance-ia | `services/agent-support-client` (255 impressions) |
| | Open source | guides/hermes-agent, guides/openclaw, integration-hermes-agent, integration-openclaw, comparatif Hermes ou OpenClaw | `guides/openclaw` ou `guides/hermes-agent` |
| | Agent toujours actif | agents-ia-toujours-actifs-pme, agent-ia-toujours-actif-missions-pme, agent-ia-24-7-pme, cout-agent-ia-toujours-actif | après fusion en deux pages (L.2) : `missions` et `coût` |
| S10 Conformité (30) | AI Act | ai-act-pme-utilisatrice-ia, article 50, registre article 4, transparence des chatbots | `blog/ai-act-pme-utilisatrice-ia` (280 impressions) ; `ai-act-pme-calendrier` serait le candidat naturel mais il est en noindex |
| | RGPD et CNIL | claude-rgpd-pme, rgpd-agents-ia-checklist, cepd-interet-legitime-ia-lignes-directrices, cnil-email-professionnel | `guides/rgpd-agents-ia-checklist` (31 liens entrants) |
| | Sécurité | questionnaire-securite-ia, ai-caiq-questionnaire-ia, cles-api, comptes personnels, securiser-openclaw, mods-claude-code-securite | `blog/questionnaire-securite-ia` (62 impressions) |
| S1 Agence IA (29) | aucun sous-thème dans L.2 | n/a | non proposé |
| S9 Formation (18) | Formations par outil | formations/claude, claude-code, n8n, make, chatgpt, automatisation | `/formations` (emit: false, voir ci-dessous) |
| | Financement et choix | formation-ia-cpf-qualiopi, financement-formation-ia-opco, comparatif formateur | `guides/financement-formation-ia-opco` |

Silos de 15 pages ou moins, listés en entier par sous-thème sur leurs piliers : S5 (14), S7 (14), S6 (10).

## Alignement de SILOS (src/data/taxonomies.ts)

Les clés ne changent pas : elles portent `category` de ~300 contenus (z.enum de `content.config.ts`), le type `Topic` du maillage (garde `check:silos`), `data-silo` des cartes et le lien profond `?silo=<clé>` du filtre. Aucune route n'est générée par silo (`git grep SILOS -- src/pages` ne montre que `siloLabel`, jamais une route). Aucune URL publique ne change.

| Silo SILOS | Silo de la carte | Avant | Après | Décision |
|---|---|---|---|---|
| claude | S4 | pilier et guide `claude-pme` | `claude-ia` | aligné (correction n° 1 de la carte : 1 lien entrant). 66 pages du silo recâblées ; `claude-pme` perd son lien de tunnel, reste dans l'anneau |
| applications | S5 | guide `refonte-logiciel-metier` | `blog/application-metier-exemples-pme` | aligné (3 535 impressions, 1 lien entrant). 4 pages recâblées |
| donnees | S6 | guide `roi-automatisation` | `blog/tableau-de-bord-pme-quelles-donnees-suivre` | aligné. 1 page recâblée |
| automatisation | S3 | guide `taches-a-automatiser-pme` | inchangé | non aligné : la carte vise `n8n-c-est-quoi`, trop étroit pour 25 pages (Make, factures, CRM). À trancher |
| conformite | S10 | guide `ai-act-pme-utilisatrice-ia` | inchangé | non aligné : le pilier info de la carte, `ai-act-pme-calendrier`, est noindex (contradiction carte et site, à trancher) |
| acquisition | S7 + S8 | pilier `systeme-acquisition`, guide `audit-geo-pme` | inchangé | clé fusionnée : S7 (GEO) et S8 (site, SEO) ; dépend de D25 |
| conseil, studio | S1 | inchangé | inchangé | S1 éclaté sur deux clés, pas de correspondance univoque |
| commercial | aucun | inchangé | inchangé | absent de la carte (pages réparties entre S3 et S8) |
| web | S8 | inchangé | inchangé | pas de pilier info dans la carte |
| formation | S9 | pilier `/formations` | inchangé | pilier à créer `formations/ia-entreprise` : à basculer à sa création |
| agents | S2 | aligné d'origine | | |

Libellés non alignés (`Claude et assistants IA` contre `Claude et LLM en entreprise`, etc.) : visibles sur ~300 pages (kicker, `articleSection`, puces), sans enjeu de classement établi.

## Non fait, avec raisons

- Piliers à créer, absents du registre (aucune création : brief) : `prix-claude`, `developpement-sur-mesure`, `formations/ia-entreprise`. Basculer `SILOS.applications.pillar` et `SILOS.formation.guide` à leur création.
- `/formations` (pilier S9) : `emit: false`, la page porte sa propre section related-links dans `content/formations/index.json` ; non touchée.
- `/` (pilier S1) hors registre ; S1 et S8 sans sous-thèmes dans L.2 : aucun bloc.
- Ancres identiques (règle 5, 30 % par pilier) : tous les liens du maillage portent le `label_fr` du registre, donc par construction la même ancre pour une cible donnée. Non mesurable sans build : `node scripts/check-internal-mesh.mjs` section 7.5(c) après build. Suivi : varier les ancres dans le texte des pages, hors mécanisme.
- `check-tunnels` et `check-internal-mesh` n'ont pas été rejoués (exigent `dist/client`) ; le test `scripts/tests/check-internal-mesh.test.mjs` est déjà rouge sur la base (16 échecs, même sortie sur `git archive HEAD`).
- `pillar-groups.test.mjs` n'est branché à aucun script de `package.json` ni à la CI (fichier non attribué) ; à ajouter à la liste des tests.
