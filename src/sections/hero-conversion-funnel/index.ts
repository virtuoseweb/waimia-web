// Waimia · Co-location DS (Wave #38, T5) · module `hero-conversion-funnel` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-conversion-funnel/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-conversion-funnel/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-conversion-funnel' as const,
  schema,
  Component,
};
