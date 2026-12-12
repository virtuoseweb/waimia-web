// Waimia · Co-location DS (Wave #38, T5) · module `list-index-section` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/list-index-section/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/list-index-section/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'list-index-section' as const,
  schema,
  Component,
};
