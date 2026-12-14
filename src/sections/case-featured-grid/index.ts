// Waimia · Co-location DS (Wave #38, T5) · module `case-featured-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/case-featured-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/case-featured-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'case-featured-grid' as const,
  schema,
  Component,
};
