// Waimia · Co-location DS (Wave #38, T5) · module `faq-two-column` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/faq-two-column/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/faq-two-column/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'faq-two-column' as const,
  schema,
  Component,
};
