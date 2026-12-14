import { schema } from '@waimia/ds-kernel/sections/pricing-tabs-showcase/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/pricing-tabs-showcase/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'pricing-tabs-showcase' as const,
  schema,
  Component,
};
