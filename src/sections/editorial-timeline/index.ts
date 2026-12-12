// Waimia · Co-location DS (Wave #38, T5) · module `editorial-timeline` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/editorial-timeline/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/editorial-timeline/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'editorial-timeline' as const,
  schema,
  Component,
};
