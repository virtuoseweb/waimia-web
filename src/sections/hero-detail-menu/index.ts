// Waimia · Co-location DS (Wave #38, T5) · module `hero-detail-menu` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-detail-menu/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-detail-menu/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-detail-menu' as const,
  schema,
  Component,
};
