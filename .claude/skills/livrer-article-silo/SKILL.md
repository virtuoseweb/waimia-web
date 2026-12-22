---
name: livrer-article-silo
description: Livrer l'article suivant du plan par silo de waimia.com (32- §8), avec le bon lead magnet et son tunnel complet. Appelé par la routine SEO quotidienne (ROUTINE.md 4.2), jamais par une seconde tâche planifiée.
---

# Livrer l'article d'un silo

Demande de Simon du 14/12/2026 : « livrer un article dans chaque sillo/cluster qui propose le bon lead magnet ». Ce skill choisit l'article, fixe son silo, son lead magnet et son maillage. L'écriture suit la routine (`docs/seo/ROUTINE.md` 4.2 et 5) : rien n'est dupliqué ici.

## 1. Choisir la ligne

Source unique : `docs/state/32-strategie.md`, section « 8. Contenu à publier par silo et cluster », table 8.2. Lecture seule : la routine ne réécrit pas cette table.

1. Écarte les lignes déjà livrées : le JSON de la page cible existe sous `src/content/`, ou l'entrée du calendrier `docs/seo/calendrier-editorial.json` est « publié » ou « abandonné ».
2. Prends le rang le plus bas qui reste (1 avant 2, etc.). Les règles 4.0 (actualité du jour) et 4.1 (page qui perd) de la routine passent avant.
3. À rang égal, **rotation des silos** : prends le silo dont le dernier contenu publié est le plus ancien (`git log -1 --format=%cs -- <fichiers du silo>`). Ainsi chaque silo reçoit un article avant qu'un autre en reçoive deux.
4. Une ligne en gras (requête déjà portée par une autre page) ne s'écrit que sous une autre requête trouvée par la recherche (5.1). Sinon, l'entrée passe à « abandonné » avec sa raison.
5. Une ligne « à créer » : crée l'entrée du calendrier (statut « planifié », semaine du jour), puis fixe la requête par la recherche en ligne (5.1). Elle ne doit être ni dans la table 2.2 de 32- ni dans `docs/seo/keywords.json` avec une autre cible.

## 2. Écrire

Suis 4.2 et 5 de la routine en entier : recherche en ligne, apport propre, sources datées, GEO, voix (`docs/directives/04-voix-redactionnelle.md`), illustration de hero en moteur B, registre `src/lib/internal-mesh.ts`, `keywords.json`, brouillon LinkedIn.

## 3. Brancher le tunnel

Le tunnel est le même pour tous les silos (32- §8.4). Ce skill garantit chacune de ses pièces :

- `category` : la clé du silo de la ligne (`SILOS`, `src/data/taxonomies.ts`).
- `lead_magnet` : la clé de la ligne. Elle doit être une clé de `LEAD_MAGNETS` (`src/data/conversion.ts`) et le lead magnet du silo. La garde `node scripts/check-lead-magnet-silo.mjs` vérifie que la clé existe et que le champ est présent ; l'égalité avec `SILOS[category].leadMagnet` se compare à la main avant le push.
- Maillage : un lien contextuel dans le texte vers le pilier de la ligne et un vers son guide (colonne « Pilier et guide à mailler »), avec des ancres variées (32- §6.1). Ensuite, un lien entrant depuis le pilier ou le guide si la page en a moins de trois (`node scripts/check-entrants-contextuels.mjs`).
- Annonce de la ressource dans le corps, là où elle répond au problème de l'article, pas seulement dans le bandeau de fin.
- CTA d'étape d'un contenu éditorial : l'appel gratuit de 15 minutes (`cal.com/simon-beros-eg1hc4/15min`), jamais `simonberos/30min`, `rdv1h` ni `15min` (payants).

## 4. Prouver avant le push

En plus des portes de la section 7 de la routine :

```bash
node scripts/check-silos.mjs
node scripts/check-lead-magnet-silo.mjs
node scripts/check-tunnels.mjs
node scripts/check-entrants-contextuels.mjs
node scripts/check-hero-illustrations.mjs
node scripts/check-ai-tells.mjs
node scripts/check-no-emdash.mjs
```

Après le déploiement, sur waimia.com lue dans Chrome (`fetch` avec `cache: 'no-store'`), vérifie quatre choses sur la page :
- la page répond 200 et a un seul H1 ;
- le formulaire de la ressource poste la clé du lead magnet ;
- les liens vers le pilier et le guide sont présents ;
- le lien Cal est le lien gratuit.

## 5. Tracer

Calendrier : l'entrée passe à « publié », avec l'URL et la date. Journal (`docs/seo/journal.md`) : silo, requête, lead magnet, liens posés et preuve de production. Compte rendu à Simon : une ligne par article livré.
