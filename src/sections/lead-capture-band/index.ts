// Waimia · module `lead-capture-band` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/lead-capture-band/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/lead-capture-band/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'lead-capture-band' as const,
  schema,
  Component,
};
