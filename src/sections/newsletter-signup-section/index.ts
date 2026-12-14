// Waimia · Co-location DS (Wave #38, T5) · module `newsletter-signup-section` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/newsletter-signup-section/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/newsletter-signup-section/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'newsletter-signup-section' as const,
  schema,
  Component,
};
