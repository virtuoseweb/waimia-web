# Mesure des leads par canal

Le canal est déduit côté serveur (`deriveCanal`, `src/lib/lead-source.ts`) et figure dans l'alerte interne, l'étiquette Resend `canal` et la ligne de journal Vercel. Les UTM priment sur le référent.

## Paramètres UTM à poser dans chaque lien

| Canal | utm_source | utm_medium | Indicateur |
| --- | --- | --- | --- |
| email | email | ressource, contact, lettre ou relance | demandes venues de nos e-mails, par envoi (`utm_campaign`) et par place du lien (`utm_content` : bouton, texte, pied) |
| pdf | pdf | ressource | demandes venues d'un document reçu (`utm_campaign`) et de l'endroit cliqué (`utm_content` : couverture, fiche, fin, suite, sources) |
| linkedin | linkedin | social | demandes par publication (`utm_content`) |
| email-froid | nom de la liste | email | réponses et demandes par séquence (`utm_campaign`) |
| coworking | coworking-<ville> | qr ou affiche | demandes par lieu |
| annuaire | annuaire-<nom> | annuaire | demandes par fiche |
| partenaire | <partenaire> | partenaire | demandes par partenaire |
| organique | (aucun) | (aucun) | demandes dont le référent est un moteur ou un assistant IA |
| direct | (aucun) | (aucun) | demandes sans référent |
| inconnu | autre | autre | à réduire : tout lien posé doit porter ses UTM |

Exemple : `https://waimia.com/contact?utm_source=linkedin&utm_medium=social&utm_campaign=lancement&utm_content=post-1`

## Lire les résultats

- Demandes : journaux Vercel, champ `canal` des actions `contact_submitted`, `lead_magnet_delivered`, `newsletter_signup`, `devis_submitted`.
- Visites par canal : Vercel Web Analytics, filtre sur le paramètre `utm_source`.
- Conversion = demandes du canal divisées par visites du canal.
- Limite : la provenance vit en mémoire pendant la visite, une visite rouverte plus tard compte en `direct`.

## Parcours et conversions (ajout du 10 novembre 2026)

- Chaque demande porte aussi le **parcours de la visite** : pages vues dans l'ordre, 20 au plus (ligne « Parcours » de l'alerte, champs `pages` et `path` du journal, `metadata[path]` chez Cal).
- **Événements Vercel Web Analytics** émis au succès : `contact_submitted`, `newsletter_signup`, `lead_magnet_requested`, `rdv_booked` (réservation Cal confirmée), avec `page`, `landing` et `utm_source`. L'onglet UTM de Vercel demande l'option payante Plus, non retenue : les UTM se lisent dans les alertes et Resend.
- **Référent de spam** : `aocr.org` figure dans la liste Matomo des référents spammeurs (vérifié le 10/11/2026). L'exclure de toute lecture de Vercel Analytics : il gonflait les visites et la page `/404` début novembre.
- **Umami Cloud** (offre gratuite, 100 000 événements par mois, sans cookie, région EU, compte `contact@virtuoseweb.fr`), en ligne depuis le 10/11/2026 (PR #170). Pages vues comptées aussi sur la navigation interne Astro (vérifié en production : une requête `api/send` par page).
- **Événements Umami en plus des conversions** (`Base.astro`, un écouteur délégué, aucune donnée personnelle) : `cta_audit` (lien vers `/audit-ia-pme` ou `/contact?offer=`), `cta_contact` (`/contact` simple), `cta_ressource` (lien vers une autre page `/ressources/`), `cta_rdv` (lien cal.com), `cta_direct` (mailto, tel), avec `page`, `zone` (header, footer, page) et `cible` ; `lecture_50` et `lecture_90` (profondeur de lecture, une fois par page, articles et ressources seulement).
- **Blocs d'intention des billets** (ajout du 7 décembre 2026, PR #291, `src/lib/cta-intent.ts`) : le milieu et la fin de chaque billet portent `data-cta-intent` (formation, prestataire, outil, comprendre, projet-dev, n8n) et `data-cta-slot` (`mid`, `end`). Un clic dans ces blocs ajoute `intent` et `bloc` à l'événement. Un lien de service ou de formation, que les règles ci-dessus ignorent, y est compté en `cta_intent`. Un lien `/contact?offer=formation-…` (devis de session) reste compté en `cta_audit`, avec `intent=formation`.
- **Nouveau design (25/12/2026)** : ces attributs avaient disparu de 12 h 57 jusqu'à leur remise le même jour (`packages/papier/suites.mjs`, gardés par `scripts/tests/papier-suites.test.mjs`). `mid` est le bloc de la ressource, `end` l'appel final, dont le second bouton suit l'intention ; `aussi` est nouveau : le bloc « Sur le même sujet », où sont passés le service et la formation liés.
- **Rupture de série au 7/12/2026** : l'audit quitte le milieu de tous les billets et la fin des billets d'intention comprendre, projet-dev, n8n et outil avec ressource. Le taux `cta_audit` du blog et l'entonnoir `/blog/*` → `cta_audit` baissent donc mécaniquement à partir de cette date : comparer avant et après en ajoutant `cta_intent`, et lire `cta_audit` du blog en excluant `intent=formation`.
- **Objectifs Umami** (créés le 10/11) : page `/bienvenue/contact` ; événements `rdv_booked`, `lead_magnet_requested`, `newsletter_signup`, `cta_audit`.
- **Segment Umami « Visiteurs réels (hors Singapour et Chine) »** (créé le 17/11/2026, accord de Simon) : pays qui ne correspond pas à `^(SG|CN)$`. Des robots de ces deux pays faussent les visiteurs (99 sur 24 h le 17/11, rebond 98 %, 0 s, concentrés sur `/contact`, contre 7 visiteurs réels). Toujours lire les vues, objectifs et entonnoirs avec ce segment (`?segment=93171031-bd3f-4824-811b-c058daba6290`). Umami Cloud ne filtre pas un pays à la collecte : les données restent stockées.
- **Entonnoirs Umami** (fenêtre 60 min) : `/blog/*` → `cta_audit` → `/contact` → `/bienvenue/contact` ; `/audit-ia-pme` → `/contact` → `/bienvenue/contact` ; `/ressources/*` → `lead_magnet_requested` ; `/contact` → `rdv_booked`. L'étape finale d'un contact est l'URL de remerciement plutôt que `contact_submitted`, envoyé juste avant la redirection et donc plus fragile.
- **Non retenu** : zones de chaleur et enregistrements de sessions d'Umami (offre Business payante) ; Microsoft Clarity reporté (cookies, donc bandeau de consentement) tant qu'aucune page ne dépasse environ 500 visites par mois.
- **Lecture** : à 52 clics Google en 28 jours, les entonnoirs donneront des comptes à un chiffre pendant des semaines ; aucun taux de conversion à publier avant la collecte du 16/11 au plus tôt.
