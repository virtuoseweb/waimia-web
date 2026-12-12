// Waimia · Co-location DS (Wave #38, T5) · module `code-showcase` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/code-showcase/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/code-showcase/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'code-showcase' as const,
  schema,
  Component,
};
