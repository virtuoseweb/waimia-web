// Waimia · Co-location DS (Wave #38, T5) · module `editorial-callout` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/editorial-callout/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/editorial-callout/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'editorial-callout' as const,
  schema,
  Component,
};
