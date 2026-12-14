// Waimia · Co-location DS (Wave #38, T5) · module `editorial-prose` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/editorial-prose/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/editorial-prose/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'editorial-prose' as const,
  schema,
  Component,
};
