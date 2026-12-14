---
name: page-compose
description: |
  Compose une page Waimia en assemblant des types de section existants, sans
  inventer de markup : choisir une sequence (recette de src/data/page-recipes.json
  ou sequence sur mesure), lire le schema Zod de chaque type
  (packages/ds-kernel/src/sections/<type>/schema.ts), ecrire le JSON de contenu
  dans src/content/<collection>/<slug>.json avec un tableau `sections`, puis
  prouver la page sur le build servi. Declencheurs : nouvelle page composable,
  landing, page service, sections JSON, SectionsRenderer.
user-invocable: true
---

# Skill page-compose

## Role

Tu composes une page en ASSEMBLANT des types de section existants. Un tableau
`sections: [...]` d'un JSON de contenu est rendu par `SectionsRenderer`, qui
charge chaque `section.type` via `src/lib/section-loaders.generated.ts`. Ton
travail : choisir les types, l'ordre et les props, puis le prouver.

Pas de markup inline dans une page ou un template. Si aucun type ne convient,
le design se fait en artefact (decision du 12/12/2026), puis l'ajout d'un type
est une tache dediee (voir `waimia-web-patterns`).

## Sources de verite

- Types disponibles : les dossiers de `src/sections/`.
- Props exactes d'un type : `packages/ds-kernel/src/sections/<type>/schema.ts`
  (champs requis, enums, bilingue `_fr` / `_en`).
- Exemples reels : `rg -l '"type": "<type>"' src/content` puis lire un JSON qui
  l'utilise deja.
- Recettes d'archetypes : `src/data/page-recipes.json` (sequences derivees des
  pages reelles, lues aussi par `check:page-rhythm`).
- Collections qui acceptent `sections` : `src/content.config.ts`.

## Protocole

1. **Sequence** : partir de la recette la plus proche ou composer a la main,
   dans un ordre narratif (hero, probleme, preuve, methode ou offre, prix, faq, cta).
2. **Props** : pour chaque type, lire son `schema.ts` et un JSON qui l'utilise.
   Ne rien inventer hors enum.
3. **Ecrire** `src/content/<collection>/<slug>.json` (modele : un fichier voisin
   de la meme collection). `sections` non vide, copy reel, liens internes vers
   des pages existantes, 0 tiret cadratin.
4. **Prouver** (skill `prouver-une-page`) : `npx -y pnpm@9.15.0 exec astro check`,
   build par le parent, `check:internal-links` et `check:page-rhythm` sur le
   build, puis parcours sur le build servi (`scripts/serve-dist.mjs`) : capture
   au-dessus de la ligne de flottaison et `getComputedStyle` sur H1 et CTA.
