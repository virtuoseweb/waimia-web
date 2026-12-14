// Waimia · Co-location DS (Wave #38, T5) · module `cta-band` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/cta-band/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/cta-band/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'cta-band' as const,
  schema,
  Component,
};
