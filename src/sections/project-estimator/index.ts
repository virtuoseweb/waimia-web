// Waimia · Co-location DS · module `project-estimator` · point d'agregation.
import { schema } from '@waimia/ds-kernel/sections/project-estimator/schema';
import Component from './Component.astro';

export { schema } from '@waimia/ds-kernel/sections/project-estimator/schema';
export { default as Component } from './Component.astro';

export default {
  id: 'project-estimator' as const,
  schema,
  Component,
};
