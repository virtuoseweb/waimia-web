// Waimia · Co-location DS (Wave #38, T5) · module `tech-stack-band` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/tech-stack-band/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/tech-stack-band/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'tech-stack-band' as const,
  schema,
  Component,
};
