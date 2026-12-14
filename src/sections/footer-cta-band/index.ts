// Waimia · Co-location DS (Wave #38, T5) · module `footer-cta-band` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/footer-cta-band/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/footer-cta-band/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'footer-cta-band' as const,
  schema,
  Component,
};
