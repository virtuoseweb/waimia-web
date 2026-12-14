// Waimia · Co-location DS (Wave #38, T5) · module `tech-when-dual` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/tech-when-dual/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/tech-when-dual/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'tech-when-dual' as const,
  schema,
  Component,
};
