// Waimia · Co-location DS (Wave #38, T5) · module `hero-media-medallion` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/hero-media-medallion/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/hero-media-medallion/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'hero-media-medallion' as const,
  schema,
  Component,
};
