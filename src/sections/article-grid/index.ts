// Waimia · Co-location DS (Wave #38, T5) · module `article-grid` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/article-grid/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/article-grid/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'article-grid' as const,
  schema,
  Component,
};
