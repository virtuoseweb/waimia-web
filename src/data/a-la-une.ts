// ─────────────────────────────────────────────────────────────────────────────
// Bloc « À la une » · maillage interne vers les pages commerciales et les ressources phares
// ─────────────────────────────────────────────────────────────────────────────
// Section cataloguée `related-links`, source unique rendue par la home (/) et par /ressources.
// Pack SEO (rapport-complet.md, « À la une ») : dix liens internes vers des pages qui n'en
// recevaient pas assez. Chaque href est une route existante (contenu sous src/content/).
import type { SectionByType } from '@waimia/ds-kernel';

export const aLaUne = {
  type: 'related-links',
  background: 'paper',
  kicker_fr: '§ À la une',
  kicker_en: '§ Featured',
  h2_fr: 'Par où <i>commencer</i> selon votre besoin.',
  h2_en: 'Where to <i>start</i>, depending on your need.',
  groups: [
    {
      label_fr: 'Services et formations',
      label_en: 'Services and training',
      links: [
        {
          label_fr: 'Automatisation des processus',
          label_en: 'Process automation',
          href: '/services/automatisations',
          desc_fr: 'Supprimer la ressaisie entre vos outils.',
          desc_en: 'Remove re-keying between your tools.',
        },
        {
          label_fr: 'Formation Claude Code',
          label_en: 'Claude Code training',
          href: '/formations/claude-code',
          desc_fr: 'Prendre en main l’agent de code d’Anthropic.',
          desc_en: 'Get started with Anthropic’s coding agent.',
        },
        {
          label_fr: 'Formation automatisation',
          label_en: 'Automation training',
          href: '/formations/automatisation',
          desc_fr: 'Monter vos propres workflows, sans dépendre d’un prestataire.',
          desc_en: 'Build your own workflows, without depending on a vendor.',
        },
      ],
    },
    {
      label_fr: 'Cas clients',
      label_en: 'Client cases',
      links: [
        {
          label_fr: 'Cas client Amploi',
          label_en: 'Amploi case study',
          href: '/cas-clients/amploi',
          desc_fr: 'Ce qui a été mis en production, et avec quels résultats.',
          desc_en: 'What went into production, and with what results.',
        },
        {
          label_fr: 'Cas client Les Carnets de Montpellier',
          label_en: 'Les Carnets de Montpellier case study',
          href: '/cas-clients/les-carnets-de-montpellier',
          desc_fr: 'Un projet de bout en bout, de l’audit à la livraison.',
          desc_en: 'An end-to-end project, from audit to delivery.',
        },
      ],
    },
    {
      label_fr: 'Cas d’usage par métier',
      label_en: 'Use cases by function',
      links: [
        {
          label_fr: 'IA et automatisation pour les RH',
          label_en: 'AI and automation for HR',
          href: '/cas-usages/rh',
        },
        {
          label_fr: 'IA et automatisation pour la finance et la comptabilité',
          label_en: 'AI and automation for finance and accounting',
          href: '/cas-usages/finance-comptabilite',
        },
      ],
    },
    {
      label_fr: 'Ressources',
      label_en: 'Resources',
      links: [
        {
          label_fr: 'Comparatif n8n et Make',
          label_en: 'n8n vs Make comparison',
          href: '/ressources/comparatifs/n8n-vs-make',
        },
        {
          label_fr: 'Utiliser Claude gratuitement',
          label_en: 'Using Claude for free',
          href: '/ressources/guides/claude-gratuit',
        },
        {
          label_fr: 'Diagnostic de maturité IA',
          label_en: 'AI maturity diagnostic',
          href: '/ressources/diagnostics/maturite-ia',
          desc_fr: 'Dix questions, un niveau de 1 à 5.',
          desc_en: 'Ten questions, a level from 1 to 5.',
        },
      ],
    },
  ],
} satisfies SectionByType<'related-links'>;
