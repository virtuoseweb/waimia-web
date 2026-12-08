// Waimia · module `cost-already-paid` · schema
// Section « Coût de ce que vous payez déjà » (pack SEO/GEO, chap. 16.10, tâche L13).
// Le prospect additionne ce qu'il paie aujourd'hui (abonnements, heures de ressaisie,
// questions répétées) et le voit cumulé année par année ; en face, le prix d'entrée Waimia
// (jetons `{{prix.*}}` de src/data/pricing.ts) et le CTA audit.
//
// Rendu serveur : un EXEMPLE ÉTIQUETÉ, calculé avec les valeurs par défaut, hypothèses écrites
// sous le graphique. Côté navigateur : les entrées `slider` deviennent des curseurs, les barres
// se recalculent ; les montants s'affichent toujours à leur valeur finale (pas de compteur).
//
// Garde-fou porté par le schéma (16.10) : chaque valeur par défaut a soit une source publique
// datée (`sources`), soit l'étiquette `hypothesis: true`. Aucune promesse de résultat : la section
// dit « ce que vous payez aujourd'hui, d'après vos chiffres », jamais « vous économiserez ».
//
// Montant annuel = somme des `terms` ; chaque terme = `multiplier` × produit des entrées citées
// dans `factors` (ex. heures par semaine × coût d'une heure × semaines travaillées).

import { z } from 'zod';
import { ctaSchema } from '../_shared/subschemas';

const sourceSchema = z.object({
  label_fr: z.string().min(1),
  label_en: z.string().min(1),
  url: z.string().url(),
  /** Date de lecture de la source (AAAA-MM-JJ). */
  read_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

const inputSchema = z
  .object({
    /** Clé citée par `terms[].factors`. */
    key: z.string().regex(/^[a-z][a-zA-Z0-9]*$/),
    label_fr: z.string().min(1),
    label_en: z.string().min(1),
    /** Unité écrite après la valeur (« h par semaine »). Absente pour un montant en euros. */
    unit_fr: z.string().optional(),
    unit_en: z.string().optional(),
    /** `eur` : affichée comme un montant (« 50 € ») ; `number` : nombre suivi de l'unité. */
    kind: z.enum(['eur', 'number']).default('number'),
    min: z.number().min(0),
    max: z.number().positive(),
    step: z.number().positive().default(1),
    /** Valeur de l'exemple rendu côté serveur. */
    value: z.number().min(0),
    /** `false` : paramètre fixe de l'exemple, listé dans les hypothèses mais sans curseur. */
    slider: z.boolean().default(true),
    /** Valeur posée par nous, à remplacer par celle du prospect. */
    hypothesis: z.boolean().optional(),
    /** Source publique de la valeur ou de son fondement (date de lecture comprise). */
    sources: z.array(sourceSchema).max(2).optional(),
    /** Précision affichée avec l'hypothèse (comment la valeur est obtenue). */
    note_fr: z.string().optional(),
    note_en: z.string().optional(),
  })
  .superRefine((input, ctx) => {
    if (input.hypothesis !== true && !(input.sources && input.sources.length > 0)) {
      ctx.addIssue({ code: 'custom', message: `entrée « ${input.key} » : valeur par défaut sans source ni étiquette « hypothèse »` });
    }
    if (input.min >= input.max) ctx.addIssue({ code: 'custom', message: `entrée « ${input.key} » : min ≥ max` });
    if (input.value < input.min || input.value > input.max) {
      ctx.addIssue({ code: 'custom', message: `entrée « ${input.key} » : valeur ${input.value} hors des bornes ${input.min} à ${input.max}` });
    }
  });

const termSchema = z.object({
  label_fr: z.string().min(1),
  label_en: z.string().min(1),
  /** Clés d'entrées multipliées entre elles. */
  factors: z.array(z.string()).min(1).max(4),
  /** Facteur de passage à l'année (12 pour un coût mensuel, 0,2 pour des minutes par mois). */
  multiplier: z.number().positive().default(1),
});

// Membre d'une union discriminée : le schéma racine reste un z.object nu (pas d'effet). Les
// contrôles croisés vivent sur le tableau `inputs` ; la référence des facteurs aux entrées est
// vérifiée au rendu (le composant lève une erreur de build) par `costFactorErrors`.
export const schema = z.object({
    type: z.literal('cost-already-paid'),
    /** Section sombre par défaut (16.6, rang 4) ; fonds clairs pour éviter deux bandes ink accolées. */
    background: z.enum(['paper', 'paper-2', 'paper-3', 'ink']).optional(),
    /** Ancre de la section (lien « calculez votre cas » plus haut dans la page). */
    anchor_id: z.string().regex(/^[a-z0-9-]+$/).optional(),
    kicker_fr: z.string().optional(),
    kicker_en: z.string().optional(),
    /** Titre qui pose l'objection (« … vous paraît cher ? »). Peut porter un `<i>`. */
    h2_fr: z.string().min(1),
    h2_en: z.string().min(1),
    lede_fr: z.string().optional(),
    lede_en: z.string().optional(),
    /** Entrées : 2 à 5, dont 1 à 3 curseurs. */
    inputs: z
      .array(inputSchema)
      .min(2)
      .max(5)
      .superRefine((inputs, ctx) => {
        const keys = new Set(inputs.map((i) => i.key));
        if (keys.size !== inputs.length) ctx.addIssue({ code: 'custom', message: "clés d'entrées en double" });
        const sliders = inputs.filter((i) => i.slider !== false).length;
        if (sliders < 1 || sliders > 3) ctx.addIssue({ code: 'custom', message: `${sliders} curseurs (attendu 1 à 3)` });
      }),
    /** Postes additionnés chaque année (1 à 3). */
    terms: z.array(termSchema).min(1).max(3),
    /** Nombre d'années cumulées dans le graphique (une barre par année). */
    horizon_years: z.number().int().min(2).max(10).default(5),
    /** Ce qu'on oppose : prix d'entrée Waimia, par jetons `{{prix.*}}` uniquement. */
    offer_fr: z.string().min(1),
    offer_en: z.string().min(1),
    /** CTA principal. Absent : réservation de l'audit gratuit (AUDIT_BOOKING_HREF). */
    cta: ctaSchema.optional(),
    /** Lien « calcul détaillé ». Absent : /ressources/outils/calculateur-roi-ia. */
    calculator_href: z.string().optional(),
    calculator_label_fr: z.string().optional(),
    calculator_label_en: z.string().optional(),
});

/** Facteurs de `terms` absents des entrées (liste vide = cohérent). */
export function costFactorErrors(data: { inputs: { key: string }[]; terms: { label_fr: string; factors: string[] }[] }): string[] {
  const keys = new Set(data.inputs.map((i) => i.key));
  return data.terms.flatMap((t) => t.factors.filter((f) => !keys.has(f)).map((f) => `terme « ${t.label_fr} » : facteur « ${f} » absent des entrées`));
}

export type CostAlreadyPaidData = z.infer<typeof schema>;
