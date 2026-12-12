// Waimia · Co-location DS (Wave #38, T5) · module `tunnel-step-hero` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/tunnel-step-hero/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/tunnel-step-hero/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'tunnel-step-hero' as const,
  schema,
  Component,
};
