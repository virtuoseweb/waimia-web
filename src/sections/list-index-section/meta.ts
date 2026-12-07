// Waimia · Co-location DS (Wave #38, T5) · module `list-index-section` · meta (extrait)
// DEPLACE depuis src/lib/section-registry.ts (rule 60). SectionMeta = descriptor SANS component/usage.

import type { SectionMeta } from '@waimia/ds-kernel/sections/_shared/types';

export const meta: SectionMeta = {
    category: 'marketing',
    subcategory: 'Index Sections',
    categorySlug: 'index-sections',
    family: 'list',
    intent: ['orient-navigate'],
    pageRole: ['utility'],
    contentMode: 'instance',
    effects: ['scroll-reveal'],
    interactions: ['scroll'],
    elements: ['buttons'],
    layoutFacets: ['1-col'],
    tags: ['index', 'listing', 'filters', 'resources'],
    status: 'stable',
    description_fr: 'Masthead de listing avec bouton sous le lede (champ cta, appel de 15 minutes par défaut), filtres optionnels, conteneur de liste ouvert et footer custom.',
    description_en: 'Listing masthead with a button under the lede (cta field, 15-minute call by default), optional filters, open list container, and custom footer.',
  
};
