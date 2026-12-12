// Waimia · module `cost-already-paid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/cost-already-paid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/cost-already-paid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'cost-already-paid' as const,
  schema,
  Component,
};
