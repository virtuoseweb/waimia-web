// Waimia · Co-location DS (Wave #38, T5) · module `department-stack` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/department-stack/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/department-stack/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'department-stack' as const,
  schema,
  Component,
};
