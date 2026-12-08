// Waimia · Co-location DS (Wave #38, T5) · module `media-block` · schema (extrait)
// DEPLACE depuis src/schemas/sections.ts (rule 60). z.object SANS discriminatedUnion.
// z vient d'astro:content (build Astro + pattern codegen). Imports partages reresolus.

import { z } from 'zod';

export const schema = z.object({
  type: z.literal('media-block'),
  background: z.enum(['paper', 'paper-2', 'paper-3', 'ink']).optional(),
  // 'inset' = média centré sur --wrap-prose (illustrations carrées) · défaut = full (inchangé)
  display: z.enum(['full', 'inset']).optional(),
  caption_fr: z.string().optional(),
  caption_en: z.string().optional(),
  media_kind: z.enum(['image', 'svg', 'video', 'embed']),
  src: z.string(),
  alt_fr: z.string().optional(),
  alt_en: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  // Vidéo seulement : image d'affiche montrée avant lecture (chemin public, ex. /videos/x.jpg).
  poster: z.string().optional(),
  // Vidéo seulement : données du JSON-LD VideoObject, émis par la section qui AFFICHE la vidéo
  // (porte scripts/check-jsonld.mjs). Sans video_title et upload_date, aucun balisage.
  video_title_fr: z.string().optional(),
  video_title_en: z.string().optional(),
  upload_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  // Durée ISO 8601 (ex. PT1M18S), mesurée sur le fichier.
  duration: z.string().regex(/^PT(\d+H)?(\d+M)?(\d+S)?$/).optional(),
});
