// Waimia · Co-location DS (Wave #38, T5) · module `hero-case-study` · demo bilingue (extrait)
// DEPLACE depuis src/lib/section-demos.ts (rule 60).

import type { DemoData } from '../../lib/section-demos';

export const demo: DemoData = {
    type: 'hero-case-study',
    case_num: '01',
    eyebrow_fr: '§ Cas client',
    eyebrow_en: '§ Case study',
    h1_fr: 'Scale-up SaaS B2B · <i>pipeline réactivé</i> en 10 semaines.',
    h1_en: 'B2B SaaS scale-up · <i>pipeline reactivated</i> in 10 weeks.',
    cta: {
      label_fr: "Réserver l'audit gratuit",
      label_en: 'Book the free audit',
      href: '/contact?offer=audit-ia-pme&intent=audit',
      variant: 'primary',
    },
    illustration: {
      src: '/images/illustrations/ds/super-girl-paper.webp',
      alt_fr: 'Une figure dynamique qui capte et qualifie les leads, illustration éditoriale duotone.',
      alt_en: 'A dynamic figure that captures and qualifies leads, a duotone editorial illustration.',
      side: 'right',
    },
    specs: [
      { label_fr: 'Client', label_en: 'Client', value: 'Scale-up SaaS B2B' },
      { label_fr: 'Secteur', label_en: 'Sector', value: 'SaaS B2B' },
      { label_fr: 'Durée', label_en: 'Duration', value: '10 sem.' },
      { label_fr: 'Stack', label_en: 'Stack', value: 'Claude · HubSpot · dbt' },
      { label_fr: 'Services', label_en: 'Services', value: 'RevOps Rebuild' },
    ],
  };
