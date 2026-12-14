// Waimia · Co-location DS (Wave #38, T5) · module `icon-trio` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/icon-trio/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/icon-trio/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'icon-trio' as const,
  schema,
  Component,
};
