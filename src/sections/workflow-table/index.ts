// Waimia · Co-location DS (Wave #38, T5) · module `workflow-table` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/workflow-table/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/workflow-table/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'workflow-table' as const,
  schema,
  Component,
};
