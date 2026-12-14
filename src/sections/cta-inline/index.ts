// Waimia · Co-location DS (Wave #38, T5) · module `cta-inline` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/cta-inline/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/cta-inline/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'cta-inline' as const,
  schema,
  Component,
};
