// Waimia · Co-location DS · module `project-estimator` · demo bilingue (fiche catalogue).
// 0 montant : questions, heures et prix viennent de src/data/pricing.ts.

import type { DemoData } from '../../lib/section-demos';

export const demo: DemoData = {
  type: 'project-estimator',
  background: 'paper-2',
  kicker_fr: '§ Estimer mon projet',
  kicker_en: '§ Estimate my project',
  h2_fr: 'Une fourchette en <i>trois questions</i>',
  h2_en: 'A range in <i>three questions</i>',
  lede_fr: 'Répondez, vous obtenez un nombre d’heures de projet et le prix qui en découle. Le devis précis vient après le cadrage.',
  lede_en: 'Answer, and you get a number of project hours and the price that follows. The precise quote comes after scoping.',
  disclaimer_fr: 'Estimation indicative : le devis fait foi.',
  disclaimer_en: 'Indicative estimate: the quote prevails.',
  cta: {
    label_fr: 'Réserver l’audit gratuit →',
    label_en: 'Book the free audit →',
    href: '/contact?offer=audit-ia-pme&intent=audit',
    variant: 'primary',
  },
};
