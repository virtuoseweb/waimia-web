// Waimia · Co-location DS (Wave #38, T5) · module `related-links` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/related-links/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/related-links/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'related-links' as const,
  schema,
  Component,
};
