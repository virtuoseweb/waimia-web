// Waimia · Co-location DS (Wave #38, T5) · module `diagnostic-stages` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/diagnostic-stages/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/diagnostic-stages/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'diagnostic-stages' as const,
  schema,
  Component,
};
