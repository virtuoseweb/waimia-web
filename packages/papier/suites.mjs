// suites.mjs : où mener le lecteur ensuite, selon la page. Les règles sont celles du site (src/lib/cta-intent.ts, src/data/taxonomies.ts) ; ici, on les pose dans le design.
//   article     : à côté de l'appel de quinze minutes, la fin propose ce que son intention appelle (audit, service, formation, diagnostic, ressource) ;
//   cas client  : trois autres réalisations ;
//   service     : la ressource gratuite de son thème, quand la page n'en donne aucune.
import billets from './textes/billet-ressources.mjs';

const RESSOURCE = /\shref="\/ressources\/(?:outils|diagnostics)\/[a-z0-9]/;
const espaces = (t) => t.replace(/ ([:;?!])/g, '\u00a0$1');

// à la fin d'un article, un bouton nomme la ressource : le bloc qui la présente est loin plus haut
const NOMMEE = { 'guide-achat-claude-pme': "Recevoir le guide d'achat Claude", 'pack-skills-claude-pme': 'Recevoir le pack de skills', 'kit-conformite-claude-entreprise': 'Recevoir le kit de conformité', 'charte-ia-entreprise': 'Recevoir la charte IA', 'grille-cadrage-agent-ia': 'Recevoir la grille de cadrage' };
const motsDe = (CODE, slug) => NOMMEE[slug] || billets.sections.find((s) => s.id === slug)?.boutons?.[0]?.[0] || CODE.LEAD_CAPTURE_COPY[slug]?.fr.submit;

/** L'intention d'un article et le second bouton de sa fin : { intent, formations, bouton: [mots, adresse] }. */
export function intentionDe(CODE, id, d) {
  const { intent, rows, end } = CODE.planCta({ collection: 'blog', id, category: d.category, type: d.type, cta_intent: d.cta_intent, lead_magnet: d.lead_magnet });
  const COURTS = { formation: () => 'Demander un devis de formation', comprendre: () => 'Faire le diagnostic de maturité', outil: () => motsDe(CODE, d.lead_magnet) };
  const bouton = COURTS[intent]?.() || end.label_fr.replace(/\s*→$/, '');
  return { intent, formations: rows.filter((r) => r.kind === 'formation'), bouton: [bouton, end.href] };
}

/** Ce que cette page ajoute à « Sur le même sujet » : des groupes { label_fr, links }. */
export function suitesDe({ CODE, contenus, collection, slug, donnees, intention, corps }) {
  if (intention?.formations.length) return [{ label_fr: 'Formations', links: intention.formations }];
  if (collection === 'cases') {
    const rang = (c) => c.data.card?.order ?? 99, tous = [...contenus('cases')].sort((a, b) => rang(a) - rang(b)), nature = (c) => c.data.kind === 'interne';
    const moi = tous.find((c) => c.id === slug), siens = tous.filter((c) => nature(c) === nature(moi)), i = siens.indexOf(moi);
    // les suivants dans l'ordre de la liste, puis le début : chaque cas mène à d'autres, aucun ne reste à l'écart
    const autres = [...siens.slice(i + 1), ...siens.slice(0, i), ...tous.filter((c) => nature(c) !== nature(moi))].slice(0, 3);
    return [{ label_fr: 'Autres réalisations', links: autres.map((c) => ({ href: `/cas-clients/${c.id}`, label_fr: espaces(c.data.title_fr) })) }];
  }
  if (collection === 'services' && !RESSOURCE.test(corps)) {
    const r = CODE.LEAD_MAGNETS[CODE.SILOS[donnees.category]?.leadMagnet];
    if (r) return [{ label_fr: 'Ressource gratuite', links: [{ href: r.path, label_fr: espaces(r.title) }] }];
  }
  return [];
}

/** Un clic dans ces trois blocs dit l'intention de l'article (src/components/seo/Provenance.astro, docs/mesure-des-leads.md). */
export const marque = (corps, intent) => [['(?:bi-gain|jn-f)', 'mid'], ['aussi', 'aussi'], ['cloture', 'end']]
  .reduce((c, [classe, bloc]) => c.replace(new RegExp(`<section(?=[^>]*\\sclass="[^"]*\\b${classe})`), `<section data-cta-intent="${intent}" data-cta-slot="${bloc}"`), corps);
