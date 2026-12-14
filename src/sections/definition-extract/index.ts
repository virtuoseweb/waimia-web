// Waimia · Co-location DS (Wave #38, T5) · module `definition-extract` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/definition-extract/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/definition-extract/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'definition-extract' as const,
  schema,
  Component,
};
