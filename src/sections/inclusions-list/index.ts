// Waimia · Co-location DS (Wave #38, T5) · module `inclusions-list` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/inclusions-list/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/inclusions-list/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'inclusions-list' as const,
  schema,
  Component,
};
