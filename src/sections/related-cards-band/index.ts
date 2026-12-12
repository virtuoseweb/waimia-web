// Waimia · Co-location DS (Wave #38, T5) · module `related-cards-band` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/related-cards-band/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/related-cards-band/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'related-cards-band' as const,
  schema,
  Component,
};
