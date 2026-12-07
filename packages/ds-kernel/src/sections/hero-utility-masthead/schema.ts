// Waimia · Co-location DS (Wave #38, T5) · module `hero-utility-masthead` · schema (extrait)
// DEPLACE depuis src/schemas/sections.ts (rule 60). z.object SANS discriminatedUnion.
// z vient d'astro:content (build Astro + pattern codegen). Imports partages reresolus.

import { z } from 'zod';
import { ctaSchema } from '../_shared/subschemas';

export const schema = z.object({
  type: z.literal('hero-utility-masthead'),
  background: z.enum(['paper', 'paper-2', 'paper-3', 'ink']).optional(),
  kicker_fr: z.string().optional(),
  kicker_en: z.string().optional(),
  h1_fr: z.string(),
  h1_en: z.string(),
  lede_fr: z.string(),
  lede_en: z.string(),
  align: z.enum(['left', 'centered']).default('left'),
  // CTA sous le lede (bouton dans l'en-tête, au-dessus de la ligne de flottaison).
  // Absent : le composant pose l'appel de 15 minutes (src/lib/quick-call.ts).
  cta: ctaSchema.optional(),
});
