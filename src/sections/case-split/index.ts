// Waimia · Co-location DS (Wave #38, T5) · module `case-split` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/case-split/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/case-split/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'case-split' as const,
  schema,
  Component,
};
