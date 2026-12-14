// Waimia · Co-location DS (Wave #38, T5) · module `marquee-band` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/marquee-band/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/marquee-band/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'marquee-band' as const,
  schema,
  Component,
};
