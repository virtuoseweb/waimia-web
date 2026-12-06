export const SILOS = {
  automatisation: {
    label: { fr: 'Automatisation', en: 'Automation' },
    pillar: '/services/automatisations',
    guide: '/ressources/guides/guide-x',
    magnet: 'm',
  },
  claude: {
    label: { fr: 'Claude', en: 'Claude' },
    pillar: '/ressources/guides/claude-pme',
    guide: '/ressources/guides/claude-pme',
    magnet: 'm',
  },
} as const satisfies Record<string, unknown>;
