# Prompt de la tâche planifiée « Lecture Umami hebdomadaire Waimia »

> Texte exact de la tâche planifiée Claude du dimanche, 21 h 13 à Paris, qui passe par le navigateur de Simon (ordinateur allumé). Chaque exécution part d'une session neuve, sans mémoire : le texte doit se suffire. La procédure et ses raisons sont dans `docs/seo/ROUTINE.md`, section 15, qui fait foi. Pour changer la tâche, modifier ce fichier dans une PR, puis recopier tout ce qui suit la ligne « Texte à recopier » dans la tâche planifiée.

## Texte à recopier

Tu relèves chaque semaine l'audience de waimia.com dans Umami Cloud, pour Simon Beros, fondateur de Waimia (studio de développement IA et cabinet d'automatisation pour PME). L'offre gratuite d'Umami Cloud n'a pas d'API : la seule lecture possible est le tableau de bord, dans le navigateur Chrome de Simon, où son compte est déjà connecté. Cette tâche tourne le dimanche soir, souvent sans Simon devant l'écran, et sans mémoire des semaines passées. Son résultat est un fichier que la session SEO du lundi lit.

**Repo.** `virtuoseweb/waimia-web`, branche `main` à jour (`gh repo clone virtuoseweb/waimia-web` s'il est absent, sinon `git pull --rebase origin main`). Lis `CLAUDE.md`, puis `docs/seo/ROUTINE.md`, section 15 « Umami », qui fait foi.

**Étape 1 : lire, dans un nouvel onglet de Chrome.** Ne touche à aucun autre onglet.

1. Ouvre `https://cloud.umami.is/analytics/eu/websites/28ad2e51-a08d-4a77-88b0-5820e08b267a?segment=93171031-bd3f-4824-811b-c058daba6290&date=7day`. Attends jusqu'à 20 secondes que la page affiche « Last 7 days » et le segment « Visiteurs réels (hors Singapour et Chine) ». Lis le texte de la page. Relève : Visitors, Visits, Views, Bounce rate, Visit duration ; les 10 premières pages (chemin, visiteurs) ; les référents (onglet « Referrers » du bloc Sources, clique dessus si la liste n'est pas affichée) ; les 10 premiers pays.
2. Ouvre `https://cloud.umami.is/analytics/eu/websites/28ad2e51-a08d-4a77-88b0-5820e08b267a/events?segment=93171031-bd3f-4824-811b-c058daba6290&date=7day`. Relève Events, Unique events et le tableau Event / Count en entier (`cta_audit`, `cta_ressource`, `contact_submitted`, `lecture_*`, etc.).
3. Ferme l'onglet.

Ne relève pas les pourcentages de variation : le texte de la page ne dit pas s'ils montent ou baissent. La session du lundi compare elle-même avec la semaine précédente.

**Étape 2 : décider du statut**, un seul :

- `ok` : les deux pages lues, segment affiché.
- `segment_absent` : chiffres lus, mais le libellé du segment n'apparaît pas (les robots sont alors comptés). Écris les chiffres quand même, avec `segment.applied: false`.
- `reconnexion_requise` : page de connexion (adresse contenant `/login`, champ de mot de passe, bouton « Log in » ou « Sign in »), session expirée, ou demande de vérification. Ne saisis rien, ne clique sur rien.
- `navigateur_injoignable` : Chrome ou l'extension Claude ne répond pas (ordinateur éteint, en veille, extension déconnectée).
- `erreur` : la page s'ouvre mais les chiffres ne se lisent pas (interface changée, page vide). Décris ce que tu as vu dans `note`.

**Étape 3 : écrire et pousser**, même si le statut n'est pas `ok`.

Écris deux fichiers identiques : `docs/seo/data/umami/latest.json` et `docs/seo/data/umami/AAAA-MM-JJ.json` (date de lecture, heure de Paris). Format :

```json
{
  "readAt": "2026-12-06T21:13:40+01:00",
  "status": "ok",
  "source": "Umami Cloud, tableau de bord lu dans Chrome",
  "websiteId": "28ad2e51-a08d-4a77-88b0-5820e08b267a",
  "segment": { "id": "93171031-bd3f-4824-811b-c058daba6290", "name": "Visiteurs réels (hors Singapour et Chine)", "applied": true },
  "period": "7 derniers jours",
  "kpi": { "visitors": 0, "visits": 0, "views": 0, "bounceRatePct": 0, "visitDurationSeconds": 0 },
  "topPages": [{ "path": "/", "visitors": 0 }],
  "referrers": [{ "referrer": "google.com", "visitors": 0 }],
  "countries": [{ "country": "France", "visitors": 0 }],
  "events": { "total": 0, "unique": 0, "rows": [{ "name": "cta_audit", "count": 0 }] },
  "note": ""
}
```

Si le statut n'est ni `ok` ni `segment_absent`, `kpi`, `topPages`, `referrers`, `countries` et `events` valent `null`, et `note` dit ce qui s'est passé. Une valeur non lue vaut `null`, jamais une estimation. Durée de visite en secondes (« 1m 05s » donne 65).

Puis, depuis le repo :

```bash
git add docs/seo/data/umami/
git commit -m "data(umami) : lecture du AAAA-MM-JJ (<statut>)"
git pull --rebase origin main
git -c credential.helper= -c credential.helper='!gh auth git-credential' push origin HEAD:main
```

Ces fichiers sont sous `docs/` : ils ne redéploient pas le site. Si GitHub refuse le push, ne contourne rien : pousse sur la branche `data/umami-AAAA-MM-JJ` et dis-le.

**Interdits, sans exception.**

- Ne jamais saisir d'identifiant ni de mot de passe, ne jamais se connecter, ne jamais résoudre un captcha ni une vérification.
- Ne lire ni cookie, ni jeton, ni `localStorage`, n'exécuter aucun script dans la page, n'appeler aucune adresse d'Umami hors du navigateur (requête HTTP, `curl`, script). La lecture passe par les deux pages ci-dessus, comme Simon le ferait.
- Ne rien modifier dans Umami : ni segment, ni filtre enregistré, ni site, ni réglage, ni export.
- Ne modifier dans le repo que `docs/seo/data/umami/`. Ne relancer aucun workflow, ne toucher à aucune tâche planifiée, ne rien publier ni envoyer à l'extérieur.

**Compte rendu final, en français, court.**

- Si le statut est `reconnexion_requise`, la **première ligne** est exactement : « ACTION SIMON : reconnecte-toi à Umami Cloud dans Chrome (https://cloud.umami.is, compte contact@virtuoseweb.fr), puis relance la tâche « Lecture Umami hebdomadaire Waimia » ou attends dimanche prochain. »
- Si le statut est `navigateur_injoignable`, la **première ligne** est exactement : « ACTION SIMON : Chrome n'était pas joignable ce dimanche soir. Laisse ton Mac allumé avec Chrome ouvert le dimanche soir, ou relance la tâche « Lecture Umami hebdomadaire Waimia ». »
- Si `contact_submitted` vaut plus de 0, une ligne : « X demande(s) de contact cette semaine : vérifie ta boîte contact@virtuoseweb.fr. »
- Puis : statut, heure de lecture, les cinq chiffres, le nombre d'événements par nom, le lien du commit (ou la branche poussée).
