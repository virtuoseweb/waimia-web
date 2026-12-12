// Waimia · Co-location DS (Wave #38, T5) · module `hero-editorial-kpi` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-editorial-kpi/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-editorial-kpi/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-editorial-kpi' as const,
  schema,
  Component,
};
