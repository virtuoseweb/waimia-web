// Waimia · Co-location DS (Wave #38, T5) · module `stat-block` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/stat-block/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/stat-block/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'stat-block' as const,
  schema,
  Component,
};
