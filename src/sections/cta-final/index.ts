// Waimia · Co-location DS (Wave #38, T5) · module `cta-final` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/cta-final/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/cta-final/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'cta-final' as const,
  schema,
  Component,
};
