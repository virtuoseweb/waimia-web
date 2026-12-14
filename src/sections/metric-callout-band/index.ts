// Waimia · Co-location DS (Wave #38, T5) · module `metric-callout-band` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/metric-callout-band/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/metric-callout-band/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'metric-callout-band' as const,
  schema,
  Component,
};
