# B4 · URL à inspecter par Simon dans la Search Console

Tâche B4 du goal SEO/GEO du 6/12/2026 : les 10 cibles du bloc « À la une » (B2), à inspecter à la main dans la Search Console après B1 à B3, puis « Demander une indexation ».

Relevé du 7/12/2026 :
- réponse HTTP et balise `robots` lues sur waimia.com (`curl -sL`) : les 10 répondent 200, sans redirection ni `noindex` ;
- état GSC lu dans `docs/seo/data/latest.json` (collecte du 7/12/2026 à 01 h 12 UTC, `indexation.notIndexed`) : 239 pages indexées sur 307.

| Ordre | URL | État GSC au 7/12 | Depuis |
| --- | --- | --- | --- |
| 1 | https://waimia.com/formations/claude-code | Google ne reconnaît pas cette URL | 16/10/2026 |
| 2 | https://waimia.com/ressources/guides/claude-gratuit | Détectée, actuellement non indexée | 16/10/2026 |
| 3 | https://waimia.com/services/automatisations | Détectée, actuellement non indexée | 04/10/2026 |
| 4 | https://waimia.com/formations/automatisation | Détectée, actuellement non indexée | 04/10/2026 |
| 5 | https://waimia.com/cas-clients/amploi | Détectée, actuellement non indexée | 04/10/2026 |
| 6 | https://waimia.com/cas-clients/les-carnets-de-montpellier | Détectée, actuellement non indexée | 04/10/2026 |
| 7 | https://waimia.com/ressources/comparatifs/n8n-vs-make | Détectée, actuellement non indexée | 04/10/2026 |
| 8 | https://waimia.com/ressources/diagnostics/maturite-ia | Détectée, actuellement non indexée | 04/10/2026 |
| 9 | https://waimia.com/cas-usages/finance-comptabilite | Détectée, actuellement non indexée | 05/10/2026 |
| 10 | https://waimia.com/cas-usages/rh | Indexée | |

Ordre : l'URL inconnue de Google d'abord, puis les pages de conversion (service, formations, cas clients), puis les ressources. La 10e est déjà indexée : l'inspecter seulement pour confirmer.

La Search Console limite les demandes d'indexation manuelles par jour : si elle refuse, reprendre le lendemain à l'URL suivante. La routine notifie déjà ces URL par l'Indexing API quand leur `lastmod` change ; l'inspection manuelle reste le seul moyen de voir le détail (dernière exploration, URL canonique choisie par Google).
