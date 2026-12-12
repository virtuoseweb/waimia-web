// Waimia · Co-location DS (Wave #38, T5) · module `method-timeline` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/method-timeline/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/method-timeline/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'method-timeline' as const,
  schema,
  Component,
};
