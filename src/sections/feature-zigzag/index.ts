// Waimia · Co-location DS (Wave #38, T5) · module `feature-zigzag` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/feature-zigzag/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/feature-zigzag/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'feature-zigzag' as const,
  schema,
  Component,
};
