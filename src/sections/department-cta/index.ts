// Waimia · Co-location DS (Wave #38, T5) · module `department-cta` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/department-cta/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/department-cta/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'department-cta' as const,
  schema,
  Component,
};
