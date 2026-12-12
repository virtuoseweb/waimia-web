// Waimia · Co-location DS (Wave #38, T5) · module `bento-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/bento-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/bento-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'bento-grid' as const,
  schema,
  Component,
};
