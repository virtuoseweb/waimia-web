// Waimia · Co-location DS · module `project-estimator` · schema.
// Mini-configurateur « Estimer mon projet » du sur mesure. Les questions, les heures et les prix
// ne vivent PAS dans le contenu : ils viennent de src/data/pricing.ts (CUSTOM_ESTIMATE_QUESTIONS,
// HOURLY_RATE_EUR, SCOPING_SPRINT_EUR). Le contenu ne porte que les textes autour et le CTA.
// z.object SANS discriminatedUnion (assemble par gen-section-aggregate). Bilingue fr/en, 0 U+2014.

import { z } from 'zod';

export const schema = z.object({
  type: z.literal('project-estimator'),
  background: z.enum(['paper', 'paper-2', 'paper-3', 'ink']).optional(),
  anchor_id: z.string().optional(),
  kicker_fr: z.string().optional(),
  kicker_en: z.string().optional(),
  h2_fr: z.string(),
  h2_en: z.string(),
  lede_fr: z.string().optional(),
  lede_en: z.string().optional(),
  /** Mention sous le résultat : estimation indicative, le devis fait foi. */
  disclaimer_fr: z.string().optional(),
  disclaimer_en: z.string().optional(),
  cta: z.object({
    label_fr: z.string(),
    label_en: z.string(),
    href: z.string(),
    variant: z.enum(['primary', 'secondary', 'ghost', 'accent']).optional(),
  }),
});
