// Waimia · module `cost-already-paid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/cost-already-paid/schema';
import { demo } from './demo';
import { meta } from './meta';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/cost-already-paid/schema';
export { demo } from './demo';
export { meta } from './meta';
export { default as Component } from './Component.astro';

export default {
  id: 'cost-already-paid' as const,
  schema,
  demo,
  meta,
  Component,
};
