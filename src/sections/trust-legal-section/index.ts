// Waimia · Co-location DS (Wave #38, T5) · module `trust-legal-section` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/trust-legal-section/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/trust-legal-section/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'trust-legal-section' as const,
  schema,
  Component,
};
