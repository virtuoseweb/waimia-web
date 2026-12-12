// Waimia · Co-location DS (Wave #38, T5) · module `faq-accordion` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/faq-accordion/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/faq-accordion/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'faq-accordion' as const,
  schema,
  Component,
};
