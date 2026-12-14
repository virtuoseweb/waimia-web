// Waimia · Co-location DS (Wave #38, T5) · module `system-flow` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/system-flow/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/system-flow/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'system-flow' as const,
  schema,
  Component,
};
