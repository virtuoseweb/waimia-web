// Waimia · Co-location DS (Wave #38, T5) · module `guarantee-block` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/guarantee-block/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/guarantee-block/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'guarantee-block' as const,
  schema,
  Component,
};
