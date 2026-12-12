// Waimia · Co-location DS (Wave #38, T5) · module `case-spotlight` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/case-spotlight/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/case-spotlight/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'case-spotlight' as const,
  schema,
  Component,
};
