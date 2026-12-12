// Waimia · Co-location DS (Wave #38, T5) · module `branded-callout` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/branded-callout/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/branded-callout/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'branded-callout' as const,
  schema,
  Component,
};
