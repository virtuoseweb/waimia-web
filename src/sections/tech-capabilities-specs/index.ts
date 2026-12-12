// Waimia · Co-location DS (Wave #38, T5) · module `tech-capabilities-specs` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/tech-capabilities-specs/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/tech-capabilities-specs/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'tech-capabilities-specs' as const,
  schema,
  Component,
};
