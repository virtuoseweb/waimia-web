// Waimia · Co-location DS (Wave #38, T5) · module `cta-form-inline` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/cta-form-inline/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/cta-form-inline/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'cta-form-inline' as const,
  schema,
  Component,
};
