// Waimia · Co-location DS (Wave #38, T5) · module `coming-soon-pills` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/coming-soon-pills/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/coming-soon-pills/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'coming-soon-pills' as const,
  schema,
  Component,
};
