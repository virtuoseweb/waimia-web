// Waimia · Co-location DS (Wave #38, T5) · module `editorial-preview` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/editorial-preview/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/editorial-preview/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'editorial-preview' as const,
  schema,
  Component,
};
