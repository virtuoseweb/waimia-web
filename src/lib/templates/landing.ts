// Waimia · Template « landing » (landing page de campagne /lp/<slug>) en DÉFINITION LOGICIELLE.
//
// Doctrine « template-as-data » (comme `sector.ts`) : pas de composant à props, une liste
// ORDONNÉE de 13 emplacements (pack SEO/GEO, chap. 16.6, tâche L1), chacun rempli par une ou
// plusieurs sections cataloguées du JSON de la page (`sections`). La route fait
// `resolveTemplate(landingTemplate, landingContext(data, lang))` puis rend la liste via
// SectionsRenderer.
//
// Adhésion explicite : seules les LP qui portent `"gabarit": "landing"` passent par ce template.
// Les LP existantes (sans le champ) gardent leur rendu `sections` à l'identique.
//
// Le template ne RÉORDONNE rien : il classe chaque section du JSON dans le premier emplacement
// qui admet son type, à partir de l'emplacement courant. Une section hors de l'ordre, d'un type
// qu'aucun emplacement restant n'admet, ou un emplacement obligatoire absent font échouer le
// build avec un message qui nomme l'écart (jamais de correction silencieuse).
//
// Seul ajout du template : l'emplacement 8 (maintenance, « les 3 paliers affichés ») se construit
// depuis MAINTENANCE_PLANS de src/data/pricing.ts quand la page ne le fournit pas. Montants par
// jetons `{{prix.maintenance.*}}`, résolus ici (les sections bâties par un template ne passent
// pas par le loader des collections).
//
// Ordre 16.6 contre ordre 24.4 : le G3 révisé (page-recipes.json, 9 sections) place le cas client
// AVANT la méthode, l'ordre 16.6 retenu ici le place après. Une LP au G3 révisé échoue donc à
// l'emplacement `cas`. Arbitrage demandé à Simon (rapport du lot L1).

import type { CollectionEntry } from 'astro:content';
import { defineTemplate, type TemplateContext } from '@waimia/ds-kernel/templates';
import type { SectionData, SectionType } from '@waimia/ds-kernel';
import { MAINTENANCE_PLANS, applyPricingTokens } from '../../data/pricing';

export type LandingData = CollectionEntry<'lp'>['data'];

export type LandingSlotId =
  | 'hero'
  | 'logos'
  | 'douleurs'
  | 'cout'
  | 'inverse'
  | 'offres'
  | 'methode'
  | 'maintenance'
  | 'cas'
  | 'comparatif'
  | 'faq'
  | 'engagements'
  | 'formulaire';

export interface LandingSlot {
  id: LandingSlotId;
  /** Rang dans le chap. 16.6. */
  rang: number;
  /** Types de section admis, du catalogue. */
  types: readonly SectionType[];
  /** Emplacement sans lequel la page ne se construit pas. */
  required?: boolean;
  /** Nombre maximal de sections ; un emplacement plein passe la main au suivant qui admet le type. */
  max?: number;
  note: string;
}

/** Les 13 emplacements du chap. 16.6, dans l'ordre. */
export const LANDING_SLOTS: readonly LandingSlot[] = [
  { id: 'hero', rang: 1, required: true, types: ['hero-landing', 'hero-conversion-funnel', 'hero-form-inline', 'hero-split-media', 'hero-centered'], note: 'Surtitre (catégorie et délai), H1 bénéfice, prix d\'entrée et délai, CTA audit, 3 coches, capture légendée.' },
  { id: 'logos', rang: 2, types: ['logo-wall', 'logo-marquee', 'proof-bar', 'trust-badges-band'], note: 'Clients réels avec accord, badges confirmés.' },
  { id: 'douleurs', rang: 3, types: ['pain-points', 'pain-severity-list', 'problems-grid'], note: 'Cartes de douleur dans les mots du métier.' },
  { id: 'cout', rang: 4, types: ['cost-already-paid', 'roi-band'], note: 'Ce que vous payez déjà, hypothèses écrites (16.10).' },
  { id: 'inverse', rang: 5, types: ['icon-trio', 'feature-grid', 'comparison-duo', 'objection-handler'], note: '« Imaginez l\'inverse » : 3 bénéfices, puis l\'objection n° 1.' },
  { id: 'offres', rang: 6, required: true, max: 1, types: ['pricing-cards'], note: '3 cartes : Pour qui, Ce qu\'on livre, Délai, Garantie, CTA ; prix par jetons.' },
  { id: 'methode', rang: 7, types: ['method-timeline', 'method-stepline', 'process-steps'], note: 'Étapes datées, chacune finit par ce que le client obtient.' },
  { id: 'maintenance', rang: 8, max: 1, types: ['pricing-cards'], note: 'Les 3 paliers de maintenance ; construit depuis pricing.ts si absent.' },
  { id: 'cas', rang: 9, types: ['case-split', 'case-card-grid', 'case-spotlight'], note: '2 ou 3 études de cas aux chiffres vérifiables.' },
  { id: 'comparatif', rang: 10, types: ['comparison-table', 'versus-competitors', 'feature-comparison-grid'], note: 'Logiciel du marché, agence classique, Waimia.' },
  { id: 'faq', rang: 11, types: ['faq-accordion'], note: '6 questions d\'objections (FAQPage émis par la section).' },
  { id: 'engagements', rang: 12, types: ['commitments-grid', 'guarantee-block'], note: 'Code remis, prix ferme, garantie 30 jours, hébergement sur nos comptes ou sur ceux du client à sa demande.' },
  { id: 'formulaire', rang: 13, required: true, types: ['contact-form', 'cta-form-inline', 'cta-final', 'footer-cta-band'], note: 'Besoin et budget en choix fermés (manque catalogue : contact-form n\'a que nom, e-mail, message).' },
];

export type LandingContext = TemplateContext<LandingData> & {
  /** Sections du JSON classées par emplacement (ordre du JSON conservé). */
  assigned: Record<LandingSlotId, SectionData[]>;
};

/**
 * Classe les sections d'une LP dans les 13 emplacements, sans réordonner. Lève une erreur
 * (build) si une section sort de l'ordre ou si un emplacement obligatoire manque.
 */
export function assignLandingSlots(sections: readonly SectionData[], where = 'lp'): Record<LandingSlotId, SectionData[]> {
  const assigned = Object.fromEntries(LANDING_SLOTS.map((s) => [s.id, [] as SectionData[]])) as Record<LandingSlotId, SectionData[]>;
  let cursor = 0;
  sections.forEach((section, i) => {
    const at = LANDING_SLOTS.findIndex(
      (slot, k) => k >= cursor && slot.types.includes(section.type) && assigned[slot.id].length < (slot.max ?? Infinity),
    );
    if (at === -1) {
      const earlier = LANDING_SLOTS.find((slot) => slot.types.includes(section.type));
      throw new Error(
        earlier
          ? `${where} : section ${i + 1} « ${section.type} » hors de l'ordre du gabarit landing (emplacement « ${earlier.id} », rang ${earlier.rang}, déjà dépassé : on est au rang ${LANDING_SLOTS[cursor]?.rang ?? 13})`
          : `${where} : section ${i + 1} « ${section.type} » admise par aucun emplacement du gabarit landing`,
      );
    }
    assigned[LANDING_SLOTS[at].id].push(section);
    cursor = at;
  });
  const missing = LANDING_SLOTS.filter((s) => s.required && assigned[s.id].length === 0).map((s) => s.id);
  if (missing.length) throw new Error(`${where} : emplacement(s) obligatoire(s) absent(s) du gabarit landing : ${missing.join(', ')}`);
  return assigned;
}

export function landingContext(data: LandingData, lang: 'fr' | 'en', where = 'lp'): LandingContext {
  return { data, lang, assigned: assignLandingSlots((data.sections ?? []) as SectionData[], where) };
}

/** Fond de la section bâtie : l'inverse de la section qui la précède, pour ne pas accoler deux fonds. */
function contrastAfter(ctx: LandingContext, slot: LandingSlotId): 'paper' | 'paper-2' {
  const idx = LANDING_SLOTS.findIndex((s) => s.id === slot);
  for (let k = idx - 1; k >= 0; k--) {
    const prev = ctx.assigned[LANDING_SLOTS[k].id];
    if (prev.length) return (prev[prev.length - 1] as { background?: string }).background === 'paper-2' ? 'paper' : 'paper-2';
  }
  return 'paper-2';
}

/** Emplacement 8 bâti depuis MAINTENANCE_PLANS (prix par jetons, résolus ici). */
export function maintenanceSection(background: 'paper' | 'paper-2'): SectionData {
  const section = {
    type: 'pricing-cards',
    background,
    columns: '3',
    kicker_fr: '§ Après la mise en production',
    kicker_en: '§ After going live',
    h2_fr: 'La maintenance, au mois, en trois paliers',
    h2_en: 'Maintenance, by the month, in three tiers',
    tiers: MAINTENANCE_PLANS.map((plan) => ({
      name_fr: `{{prix.maintenance.${plan.id}.nom}}`,
      name_en: `{{prix.maintenance.${plan.id}.nom.en}}`,
      price: `{{prix.maintenance.${plan.id}}} €`,
      period_fr: 'par mois · HT',
      period_en: 'per month · excl. VAT',
      features_fr: plan.includes.fr.map((_, i) => `{{prix.maintenance.${plan.id}.inclus.${i + 1}}}`),
      features_en: plan.includes.en.map((_, i) => `{{prix.maintenance.${plan.id}.inclus.${i + 1}.en}}`),
      cta: { label_fr: 'Voir les tarifs', label_en: 'See pricing', href: '/tarifs', variant: 'ghost' },
      featured: false,
    })),
  };
  return applyPricingTokens(section) as SectionData;
}

export const landingTemplate = defineTemplate<LandingContext>({
  id: 'landing',
  sections: LANDING_SLOTS.map((slot) => ({
    id: slot.id,
    when: (ctx: LandingContext) => ctx.assigned[slot.id].length > 0 || slot.id === 'maintenance',
    build: (ctx: LandingContext) =>
      ctx.assigned[slot.id].length > 0 ? ctx.assigned[slot.id] : [maintenanceSection(contrastAfter(ctx, slot.id))],
  })),
});
