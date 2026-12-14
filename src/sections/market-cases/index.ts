// Waimia · module `market-cases` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/market-cases/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/market-cases/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'market-cases' as const,
  schema,
  Component,
};
