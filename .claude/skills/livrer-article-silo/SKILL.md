---
name: livrer-article-silo
description: Livrer la page du jour de waimia.com, dans l'ordre de 32- §6.5 puis §8, en complétant la page qui répond déjà, avec le bon lead magnet et son tunnel complet. Appelé par la routine SEO quotidienne (ROUTINE.md 4.2), jamais par une seconde tâche planifiée.
---

# Livrer l'article d'un silo

Demande de Simon du 14/12/2026 : « livrer un article dans chaque sillo/cluster qui propose le bon lead magnet ». Depuis le 25/12/2026, une question a une page : ce skill complète la page qui répond déjà. Un article neuf ne s'écrit qu'une fois par semaine, et seulement si aucune page ne répond (`docs/seo/ROUTINE.md`, 4). L'écriture suit la routine (4.2 et 5) : rien n'est dupliqué ici.

## 1. Choisir la ligne

Source : `docs/state/32-strategie.md`. D'abord les vingt pages qui vendent, dans l'ordre de la table de 6.5, avec leurs mots absents (2.2) et leurs questions (8.5). Puis la table 8.2 (sujets du calendrier et la page qui les prend), puis les autres questions de 8.5. L'article neuf de la semaine vient de la liste d'articles de 8.2.

1. Écarte une ligne déjà livrée : la page porte la question dans un titre, ou une entrée du calendrier la dit « publié » depuis le 26/12/2026, ou « abandonné ».
2. **Rotation des silos**, pour 8.2 et 8.5 seulement : prends le silo dont le dernier contenu modifié est le plus ancien (`git log -1 --format=%cs -- <fichiers du silo>`). Une page devenue fausse (routine, 4.1, règle 4) passe avant tout.
3. Ouvre la page nommée. Si elle répond déjà, passe à la ligne suivante. La table se lit, elle ne se modifie pas : la prochaine mise à jour de 32- retire les lignes livrées.
4. Une ligne « aucune » n'a pas de page : elle attend une demande mesurée. Elle ne s'écrit pas avant.
5. Page gelée (6.5) : le texte se complète, le title, la description et le H1 restent jusqu'au bilan (6.1).

## 2. Écrire

Suis 4.2 et 5 de la routine en entier : recherche en ligne, apport propre, sources datées, GEO, voix (`docs/directives/04-voix-redactionnelle.md`), illustration de hero en moteur B, registre `src/lib/internal-mesh.ts`, `keywords.json`, brouillon LinkedIn.

## 3. Brancher le tunnel

Le tunnel est le même pour tous les silos (32- §8.4). Ce skill garantit chacune de ses pièces :

- `category` : la clé du silo (`SILOS`, `src/data/taxonomies.ts`).
- `lead_magnet` : une clé de `LEAD_MAGNETS` (`src/data/conversion.ts`), par défaut celle du silo. La garde `node scripts/check-lead-magnet-silo.mjs` vérifie que la clé existe et que le champ est présent ; l'égalité avec `SILOS[category].leadMagnet` se compare à la main avant le push.
- Maillage : un lien contextuel dans le texte vers le pilier du silo et un vers son guide (32- 4.1), avec des ancres variées. Ensuite, un lien entrant depuis le pilier ou le guide si la page en a moins de trois (`node scripts/check-entrants-contextuels.mjs`).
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

Calendrier : l'entrée passe à « publié », avec l'URL du commit ; une page prise dans 6.5 ou 8.5 sans entrée reçoit la sienne, de type « révision ». Journal (`docs/seo/journal.md`) : silo, requête, lead magnet, liens posés et preuve de production. Compte rendu à Simon : une ligne par article livré.
