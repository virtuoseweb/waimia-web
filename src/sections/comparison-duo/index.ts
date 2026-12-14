// Waimia · Co-location DS (Wave #38, T5) · module `comparison-duo` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/comparison-duo/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/comparison-duo/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'comparison-duo' as const,
  schema,
  Component,
};
