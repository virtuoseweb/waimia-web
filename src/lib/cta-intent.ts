// Intention de lecture d'un article · choix du CTA du milieu et de la fin de page.
//
// L'appel de 15 minutes reste le CTA de tête (src/lib/quick-call.ts) : ce module ne le touche pas.
// Il décide seulement de deux blocs, en réutilisant les offres et les pages qui existent déjà :
//   · milieu : encadré « service lié et ressource liée » (table silo → service = MONEY_PAGE de
//     internal-mesh.ts, la même que le tunnel des guides) ;
//   · fin    : bande d'appel à l'action selon l'intention.
//
// Intention : champ `cta_intent` de la page s'il existe, sinon un défaut calculé ici, sans
// toucher aux JSON. Règle du défaut, dans l'ordre (le `cluster` est vide sur tous les billets,
// il n'entre donc pas dans la règle) :
//   1. comparatif                                    → outil
//   2. actualité du silo Claude (S104)               → formation
//   3. silo `formation` ou slug `formation-*`        → formation
//   4. slug contenant le mot « n8n »                 → n8n  (le tag n8n ne suffit pas)
//   5. silo web ou applications                      → projet-dev
//   6. silo claude                                   → outil
//   7. silo automatisation, agents, commercial, acquisition → prestataire
//   8. tout le reste                                 → comprendre

import {
  AUDIT_BOOKING_HREF,
  AUDIT_BOOKING_LABEL,
  DIAGNOSTIC_HREF,
  LEAD_MAGNETS,
  TOOL_ENTRY_COPY,
  type LeadMagnetSlug,
} from '../data/conversion';
import { siloCtaText } from '../data/taxonomies';
import { MONEY_PAGE, TUNNEL_SERVICE_CALL } from './internal-mesh';

export const CTA_INTENTS = ['formation', 'prestataire', 'outil', 'comprendre', 'projet-dev', 'n8n'] as const;
export type CtaIntent = (typeof CTA_INTENTS)[number];

export interface CtaIntentInput {
  collection: 'blog' | 'guides' | 'comparatifs';
  id: string;
  category?: string;
  type?: string;
  cta_intent?: CtaIntent;
  lead_magnet?: string;
}

/** U+00A0 : espace insécable avant « : ». */
const NB = '\u00a0';

/** Titres de ressources : espace insécable avant « : ; ? ! ». */
const fixSpaces = (t: string) => t.replace(/ ([:;?!])/g, `${NB}$1`);

const N8N_SLUG = /(^|-)n8n(-|$)/;

/** Actualités du silo Claude : le bloc porte le financement OPCO et le lien vers /formations/claude (S104). */
export function isClaudeNews(input: Pick<CtaIntentInput, 'collection' | 'category' | 'type'>): boolean {
  return input.collection === 'blog' && input.type === 'actualite' && input.category === 'claude';
}

export function defaultCtaIntent(input: CtaIntentInput): CtaIntent {
  if (input.collection === 'comparatifs') return 'outil';
  if (isClaudeNews(input)) return 'formation';
  if (input.category === 'formation' || input.id.startsWith('formation-')) return 'formation';
  if (N8N_SLUG.test(input.id)) return 'n8n';
  if (input.category === 'web' || input.category === 'applications') return 'projet-dev';
  if (input.category === 'claude') return 'outil';
  if (['automatisation', 'agents', 'commercial', 'acquisition'].includes(input.category ?? '')) return 'prestataire';
  return 'comprendre';
}

export function resolveCtaIntent(input: CtaIntentInput): CtaIntent {
  return input.cta_intent ?? defaultCtaIntent(input);
}

export interface CtaRow {
  kind: 'service' | 'formation' | 'ressource';
  href: string;
  label_fr: string;
  label_en: string;
}

export interface CtaEnd {
  text_fr: string;
  text_en: string;
  label_fr: string;
  label_en: string;
  href: string;
}

export interface CtaPlan {
  intent: CtaIntent;
  /** Lignes de l'encadré du milieu (service lié, formation, ressource liée). Vide : pas d'encadré. */
  rows: CtaRow[];
  end: CtaEnd;
}

const bi = (fr: string, en = fr) => ({ fr, en });

/** Service lié d'un silo (table du tunnel des guides) ; `web` pointe vers sa page de service. */
function serviceRow(category: string | undefined, intent: CtaIntent): CtaRow | null {
  if (intent === 'n8n') {
    return { kind: 'service', href: '/services/automatisation-n8n', label_fr: 'Agence n8n', label_en: 'n8n agency' };
  }
  if (intent === 'projet-dev' && category !== 'web') {
    return { kind: 'service', href: MONEY_PAGE.applications, label_fr: TUNNEL_SERVICE_CALL.applications.label_fr, label_en: TUNNEL_SERVICE_CALL.applications.label_en };
  }
  if (!category || !(category in MONEY_PAGE)) return null;
  const topic = category as keyof typeof MONEY_PAGE;
  return { kind: 'service', href: MONEY_PAGE[topic], label_fr: TUNNEL_SERVICE_CALL[topic].label_fr, label_en: TUNNEL_SERVICE_CALL[topic].label_en };
}

function resourceRow(slug: string | undefined): CtaRow | null {
  if (!slug || !Object.prototype.hasOwnProperty.call(LEAD_MAGNETS, slug)) return null;
  const m = LEAD_MAGNETS[slug as LeadMagnetSlug];
  return { kind: 'ressource', href: m.path, label_fr: fixSpaces(m.title), label_en: m.title };
}

function endBlock(intent: CtaIntent, input: CtaIntentInput): CtaEnd {
  switch (intent) {
    case 'formation': {
      const claude = input.category === 'claude';
      const offer = claude ? 'formation-claude' : 'formation-formations';
      const t = claude
        ? bi(`Finançable selon votre OPCO. Programme et devis de session sur demande.`)
        : bi(`Programme et devis de session sur demande. Financement OPCO possible${NB}: on vérifie la prise en charge avec vous.`);
      return {
        text_fr: t.fr,
        text_en: t.en,
        label_fr: 'Recevoir le programme et un devis de session →',
        label_en: 'Get the programme and a session quote →',
        href: `/contact?offer=${offer}&intent=formation`,
      };
    }
    case 'outil': {
      const slug = input.lead_magnet;
      if (slug && Object.prototype.hasOwnProperty.call(LEAD_MAGNETS, slug)) {
        const m = LEAD_MAGNETS[slug as LeadMagnetSlug];
        return {
          text_fr: `Pour décider avec vos propres chiffres${NB}: ${fixSpaces(m.title)}.`,
          text_en: `To decide with your own numbers: ${m.title}.`,
          label_fr: 'Ouvrir la ressource →',
          label_en: 'Open the resource →',
          href: m.path,
        };
      }
      return auditEnd(input.category);
    }
    case 'comprendre': {
      const t = TOOL_ENTRY_COPY['diagnostic-maturite-ia'];
      return {
        text_fr: t.body,
        text_en: t.body,
        label_fr: 'Faire le diagnostic de maturité IA →',
        label_en: 'Take the AI maturity diagnostic →',
        href: DIAGNOSTIC_HREF,
      };
    }
    case 'projet-dev': {
      const s = serviceRow(input.category, intent);
      return {
        text_fr: `Un projet à cadrer ? Lisez d'abord la page du service, l'audit gratuit de 45 minutes vient ensuite.`,
        text_en: 'A project to scope? Read the service page first, the free 45-minute audit comes next.',
        label_fr: `${s?.label_fr ?? 'Voir le service'} →`,
        label_en: `${s?.label_en ?? 'See the service'} →`,
        href: s?.href ?? AUDIT_BOOKING_HREF,
      };
    }
    case 'n8n':
      return {
        text_fr: 'Vos workflows n8n, installés et suivis par l’agence, ou votre équipe formée pour les tenir seule.',
        text_en: 'Your n8n workflows, set up and followed by the agency, or your team trained to run them alone.',
        label_fr: "Voir l'agence n8n →",
        label_en: 'See the n8n agency →',
        href: '/services/automatisation-n8n',
      };
    case 'prestataire':
    default:
      return auditEnd(input.category);
  }
}

function auditEnd(category: string | undefined): CtaEnd {
  return {
    text_fr: siloCtaText(category, 'fr'),
    text_en: siloCtaText(category, 'en'),
    label_fr: `${AUDIT_BOOKING_LABEL.fr} →`,
    label_en: `${AUDIT_BOOKING_LABEL.en} →`,
    href: AUDIT_BOOKING_HREF,
  };
}

/** Plan complet d'un article : intention, lignes du milieu, bloc de fin. */
export function planCta(input: CtaIntentInput): CtaPlan {
  const intent = resolveCtaIntent(input);
  const rows: CtaRow[] = [];
  if (isClaudeNews(input)) {
    rows.push({
      kind: 'formation',
      href: '/formations/claude',
      label_fr: `Finançable selon votre OPCO${NB}: la formation Claude`,
      label_en: 'Fundable depending on your OPCO: the Claude training',
    });
  } else if (intent === 'formation') {
    rows.push({ kind: 'formation', href: MONEY_PAGE.formation, label_fr: 'Les formations IA et automatisation', label_en: 'AI and automation training' });
  }
  // Formation : la page formation tient lieu de service lié (pas de seconde ligne de service).
  const service = intent === 'formation' ? null : serviceRow(input.category, intent);
  if (service) rows.push(service);
  if (intent === 'n8n') rows.push({ kind: 'formation', href: '/formations/n8n', label_fr: 'La formation n8n', label_en: 'The n8n training' });
  // `outil` : la ressource porte déjà la bande de fin, pas de seconde mention au milieu.
  const resource = intent === 'outil' ? null : resourceRow(input.lead_magnet);
  if (resource) rows.push(resource);
  return { intent, rows, end: endBlock(intent, input) };
}

export const CTA_ROW_KIND_LABEL: Record<CtaRow['kind'], { fr: string; en: string }> = {
  service: { fr: 'Service lié', en: 'Related service' },
  formation: { fr: 'Formation', en: 'Training' },
  ressource: { fr: 'Ressource liée', en: 'Related resource' },
};
