#!/usr/bin/env node
/**
 * check-internal-mesh.mjs · Rapport de maillage interne sur le build (mode AVERTISSEMENT).
 *
 * Pour chaque page indexable de dist/client :
 *   · liens entrants CONTEXTUELS : liens situés dans le contenu (<main>) d'une AUTRE page
 *     indexable. Le header, le mega menu et le footer ne comptent pas : ils lient tout le
 *     monde pareil et n'apportent ni contexte ni priorité ;
 *   · liens entrants de navigation (chrome global), à titre indicatif ;
 *   · profondeur : nombre de clics depuis l'accueil, tous liens confondus.
 * Signale :
 *   · les pages ORPHELINES (0 lien entrant contextuel) ;
 *   · les pages sous le seuil de 3 liens entrants contextuels ;
 *   · les pages à plus de 3 clics de l'accueil ;
 *   · les liens vers une URL redirigée (chaque saut dilue le signal).
 *
 *
 * Règles ajoutées (rapport du pack 7.5 et 21.6), AVERTISSEMENTS listés, non bloquants :
 *   · R4 (21.6.4) : toute page COMMERCIALE indexable a au moins 5 liens entrants contextuels.
 *     Commerciale = chemin sous /services, /formations, /tarifs, /audit-ia-pme, /conformite-ia
 *     (segment entier, hub compris ; préfixes réels du sitemap ; /conformite-ia est le pilier
 *     du silo conformité dans SILOS). Pour ces règles, « contextuel » = lien du <main>
 *     HORS <nav> (fil d'Ariane, sommaire, filtres) d'une autre page indexable, rel nofollow exclu ;
 *   · R1 (21.6.1) : tout article, guide ou comparatif dont le silo (`category` du JSON, SILOS de
 *     src/data/taxonomies.ts) a un pilier COMMERCIAL lie ce pilier dans les 300 premiers mots du
 *     <main> (lien commençant avant le 301e mot, <nav> et scripts exclus). Silo à pilier non
 *     commercial (guide, /agence) : non évalué ;
 *   · 7.5(a) : parmi les 30 pages aux plus d'impressions (gsc-performance.json, période last28,
 *     dernier dossier de semaine qui le contient), celles dont le silo a un pilier commercial
 *     et qui n'ont aucun lien contextuel vers lui ;
 *   · 7.5(c) : pour une page commerciale, l'ancre exacte (minuscule, espaces repliés) la plus
 *     fréquente de ses liens entrants dépasse 30 % (au moins 5 liens ; ancres génériques
 *     « en savoir plus » et vides ignorées) ;
 *   · R3 (21.6.3) : page « importante » (commerciale ou guide pilier d'un silo) absente de l'index
 *     Google d'après gsc-index.json (`notIndexed`), avec moins de 3 liens entrants contextuels
 *     de pages qui ont des impressions (last28).
 *   · R2 (21.6.2) : les 10 contenus (blog, guides, comparatifs, actualités) aux plus d'impressions
 *     (gsc-performance.json, last28, DÉRIVÉS à chaque lancement : la liste nommée du rapport est
 *     un instantané qui vieillit) ont chacun au moins 2 liens contextuels DISTINCTS vers les
 *     pages commerciales du tableau 21.2 du rapport (constante TABLE_21_2_COMMERCIAL).
 * Une donnée absente (taxonomie, GSC) fait ignorer la règle et s'écrit dans `notes` : abstention, pas vert.
 *
 * Usage : node scripts/check-internal-mesh.mjs [--report] [--json] [--strict] [--strict-new]
 *   --report     : tableau complet, une ligne par page
 *   --json       : sortie machine (n'applique que --strict-new pour le code de sortie)
 *   --strict     : exit 1 s'il reste une orpheline, une page sous le seuil ou trop profonde
 *   --strict-new : exit 1 s'il reste un avertissement des règles ajoutées ci-dessus
 * Exit  : 0 par défaut (rapport non bloquant) · 1 selon --strict / --strict-new · 2 dist/client absent.
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { scanDist, isIndexable, readVercelRedirects, normalizePath, textOf, decodeEntities, ROOT, SITE_ORIGIN } from './lib/dist-scan.mjs';

const VERBOSE = process.argv.includes('--report');
const AS_JSON = process.argv.includes('--json');
const STRICT = process.argv.includes('--strict');
const STRICT_NEW = process.argv.includes('--strict-new');
const MIN_INBOUND = 3;
const MAX_DEPTH = 3;
// Règles ajoutées (avertissements).
const COMMERCIAL_PREFIXES = ['/services', '/formations', '/tarifs', '/audit-ia-pme', '/conformite-ia'];
const MIN_COMMERCIAL_INBOUND = 5;
const EARLY_WORDS = 300;
const TOP_N = 30;
const ANCHOR_SHARE_MAX = 0.3;
const ANCHOR_MIN_LINKS = 5;
const MIN_IMPRESSION_INBOUND = 3;
const GENERIC_ANCHORS = new Set(['en savoir plus', 'lire la suite', 'découvrir', 'voir', 'read more', 'learn more']);
const CONTENT_ROUTES = [['blog', '/blog'], ['guides', '/ressources/guides'], ['comparatifs', '/ressources/comparatifs']];
// Pages commerciales du tableau 21.2 (rapport-complet.md, « Titles et metas à réécrire »), préfixes
// commerciaux ci-dessus ; les 12 autres lignes du tableau (blog, guides, implantations) n'en font pas partie.
// Instantané du rapport : à tenir à jour avec le tableau.
const TABLE_21_2_COMMERCIAL = new Set([
  '/services/applications-internes', '/services/seo-geo-contenu', '/services/automatisation-n8n',
  '/services/automatisation-make', '/services/agents-ia', '/services/agent-support-client',
  '/formations/claude', '/formations', '/formations/make', '/services/consultant-ia-claude',
  '/audit-ia-pme', '/tarifs', '/services/site-web-ia', '/services/referencement-ia', '/services/mvp-saas',
]);
// Instantané du rapport (21.6.2), pour mémoire : application-metier-exemples-pme,
// automatisation-factures-fournisseurs-pme, claude-pro-vs-team, claude-vs-chatgpt-pme,
// ai-act-pme-utilisatrice-ia, claude-pme, creer-agent-ia-claude, devis-automatise,
// chatgpt-dots-europe-disponibilite, claude-duet-vs-chatgpt-dots. Le script dérive le top 10 des GSC.
const TOP_CONTENT_N = 10;
const MIN_OUTBOUND_COMMERCIAL = 2;
const CONTENT_PREFIXES = ['/blog', '/ressources/guides', '/ressources/comparatifs', '/actualites'];
const isCommercial = (pathname) => COMMERCIAL_PREFIXES.some((pre) => pathname === pre || pathname.startsWith(`${pre}/`));
// Pages utilitaires : liées depuis le footer de toutes les pages, sans enjeu de
// positionnement. Elles sont listées à part et ne comptent pas dans le seuil.
const UTILITY = new Set(['/cgv', '/mentions-legales', '/politique-confidentialite', '/contact', '/sources-methodologie']);

const { pages } = scanDist();
const indexable = pages.filter(isIndexable);
const paths = new Set(indexable.map((p) => p.pathname));
const redirects = readVercelRedirects() || [];
const isRedirected = (href) => redirects.some((r) => r.src !== '^/(.*)/$' && !r.has && r.re.test(href));

const contextual = new Map(indexable.map((p) => [p.pathname, new Set()]));
const navigation = new Map(indexable.map((p) => [p.pathname, new Set()]));
const outgoing = new Map();
const redirectedLinks = new Map();

for (const p of indexable) {
  const out = new Set();
  for (const l of p.links) {
    if (l.href === p.pathname || l.nofollow) continue;
    if (isRedirected(l.href)) {
      if (!redirectedLinks.has(l.href)) redirectedLinks.set(l.href, new Set());
      redirectedLinks.get(l.href).add(p.pathname);
    }
    if (!paths.has(l.href)) continue;
    out.add(l.href);
    (l.inMain ? contextual : navigation).get(l.href).add(p.pathname);
  }
  outgoing.set(p.pathname, out);
}

// Profondeur : parcours en largeur depuis l'accueil.
const depth = new Map([['/', 0]]);
const queue = ['/'];
while (queue.length > 0) {
  const current = queue.shift();
  for (const next of outgoing.get(current) || []) {
    if (depth.has(next)) continue;
    depth.set(next, depth.get(current) + 1);
    queue.push(next);
  }
}

const rows = indexable
  .map((p) => ({
    pathname: p.pathname,
    contextual: contextual.get(p.pathname).size,
    navigation: navigation.get(p.pathname).size,
    depth: depth.has(p.pathname) ? depth.get(p.pathname) : null,
    from: [...contextual.get(p.pathname)].sort(),
  }))
  .sort((a, b) => a.contextual - b.contextual || a.pathname.localeCompare(b.pathname));

const counted = (r) => r.pathname !== '/' && !UTILITY.has(r.pathname);
const orphans = rows.filter((r) => counted(r) && r.contextual === 0);
const weak = rows.filter((r) => counted(r) && r.contextual > 0 && r.contextual < MIN_INBOUND);
const utility = rows.filter((r) => UTILITY.has(r.pathname));
const deep = rows.filter((r) => r.depth === null || r.depth > MAX_DEPTH);

// ── Règles ajoutées : avertissements ────────────────────────────────────────
const notes = [];

/** Liens contextuels d'une page : <main> hors <nav>, avec ancre et rang (mots avant le lien). */
function mainLinks(p) {
  const start = p.html.search(/<main\b/i);
  const end = p.html.lastIndexOf('</main>');
  if (start === -1 || end === -1) return [];
  const main = p.html
    .slice(start, end)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|template|nav)\b[\s\S]*?<\/\1>/gi, '');
  const links = [];
  let cursor = 0;
  let words = 0;
  for (const m of main.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    words += textOf(main.slice(cursor, m.index)).split(/\s+/).filter(Boolean).length;
    cursor = m.index;
    const h = /\shref=(?:"([^"]*)"|'([^']*)')/i.exec(m[1]);
    if (!h || /nofollow/i.test(m[1])) continue;
    const href = decodeEntities(h[1] ?? h[2]);
    let target = null;
    if (href.startsWith('/') && !href.startsWith('//')) target = href;
    else if (href.startsWith(SITE_ORIGIN)) target = href.slice(SITE_ORIGIN.length) || '/';
    if (target === null) continue;
    links.push({ href: normalizePath(target), text: textOf(m[2]), wordsBefore: words });
  }
  return links;
}

const ctxLinks = new Map(indexable.map((p) => [p.pathname, mainLinks(p)]));
// cible → source → liens
const inbound = new Map(indexable.map((p) => [p.pathname, new Map()]));
for (const [src, links] of ctxLinks) {
  for (const l of links) {
    if (l.href === src || !inbound.has(l.href)) continue;
    const bySrc = inbound.get(l.href);
    if (!bySrc.has(src)) bySrc.set(src, []);
    bySrc.get(src).push(l);
  }
}

/** Silos : clé → { pillar, guide }, lus dans src/data/taxonomies.ts (même source que check-silos). */
function readSilos() {
  const file = join(ROOT, 'src', 'data', 'taxonomies.ts');
  if (!existsSync(file)) return null;
  const block = /export const SILOS = \{([\s\S]*?)\n\} as const/.exec(readFileSync(file, 'utf8'));
  if (!block) return null;
  const silos = {};
  for (const m of block[1].matchAll(/^ {2}([a-z-]+): \{([\s\S]*?)^ {2}\},?$/gm)) {
    const pillar = /pillar: '([^']+)'/.exec(m[2]);
    const guide = /guide: '([^']+)'/.exec(m[2]);
    if (pillar) silos[m[1]] = { pillar: pillar[1], guide: guide ? guide[1] : null };
  }
  return Object.keys(silos).length > 0 ? silos : null;
}

/** Chemin d'URL d'un contenu éditorial → silo (`category` du JSON). */
function readContentSilos() {
  const out = new Map();
  for (const [dir, base] of CONTENT_ROUTES) {
    const full = join(ROOT, 'src', 'content', dir);
    if (!existsSync(full)) continue;
    for (const f of readdirSync(full).filter((x) => x.endsWith('.json'))) {
      try {
        const cat = JSON.parse(readFileSync(join(full, f), 'utf8')).category;
        if (typeof cat === 'string') out.set(`${base}/${f.slice(0, -'.json'.length)}`, cat);
      } catch {
        notes.push(`JSON illisible : src/content/${dir}/${f}`);
      }
    }
  }
  return out;
}

/** Données GSC du dernier dossier de semaine qui contient `name`. */
function readGsc(name) {
  const root = join(ROOT, 'docs', 'seo', 'data');
  if (!existsSync(root)) return null;
  const weeks = readdirSync(root).filter((d) => /^\d{4}-W\d{2}$/.test(d)).sort().reverse();
  for (const w of weeks) {
    const f = join(root, w, name);
    if (!existsSync(f)) continue;
    try {
      return { week: w, data: JSON.parse(readFileSync(f, 'utf8')) };
    } catch {
      notes.push(`${w}/${name} illisible`);
      return null;
    }
  }
  return null;
}
const gscPath = (url) => {
  try {
    return normalizePath(new URL(url).pathname);
  } catch {
    return null;
  }
};

const silos = readSilos();
if (!silos) notes.push('taxonomie src/data/taxonomies.ts illisible : règles R1, 7.5(a) et R3 (guides) ignorées');
const contentSilo = silos ? readContentSilos() : new Map();
const pillarOf = (pathname) => {
  const cat = contentSilo.get(pathname);
  return cat && silos[cat] ? silos[cat].pillar : null;
};
const perf = readGsc('gsc-performance.json');
const perfPages = perf && perf.data.periods && perf.data.periods.last28 ? perf.data.periods.last28.byPage || [] : null;
if (!perfPages) notes.push('gsc-performance.json absent ou sans last28 : règles 7.5(a), R2 et R3 ignorées');
const gscIndex = readGsc('gsc-index.json');
if (!gscIndex) notes.push('gsc-index.json absent : règle R3 ignorée');

const commercial = rows.filter((r) => isCommercial(r.pathname) && !UTILITY.has(r.pathname));

// R4 : 5 liens entrants contextuels pour une page commerciale.
const commercialWeak = commercial
  .map((r) => ({ pathname: r.pathname, contextual: inbound.get(r.pathname).size, from: [...inbound.get(r.pathname).keys()].sort() }))
  .filter((r) => r.contextual < MIN_COMMERCIAL_INBOUND)
  .sort((a, b) => a.contextual - b.contextual || a.pathname.localeCompare(b.pathname));

// R1 : lien vers le pilier commercial dans les 300 premiers mots.
const earlyLink = [];
let earlyEvaluated = 0;
for (const p of indexable) {
  const pillar = pillarOf(p.pathname);
  if (!pillar || !isCommercial(pillar)) continue;
  earlyEvaluated += 1;
  const hit = ctxLinks.get(p.pathname).find((l) => l.href === pillar);
  if (!hit) earlyLink.push({ pathname: p.pathname, pillar, reason: 'aucun lien contextuel vers le pilier', words: null });
  else if (hit.wordsBefore >= EARLY_WORDS) earlyLink.push({ pathname: p.pathname, pillar, reason: `premier lien après ${hit.wordsBefore} mots`, words: hit.wordsBefore });
}
earlyLink.sort((a, b) => a.pathname.localeCompare(b.pathname));

// 7.5(a) : top 30 impressions sans lien vers le pilier commercial.
const topNoPillar = [];
let topEvaluated = 0;
if (perfPages) {
  const top = perfPages
    .map((x) => ({ pathname: gscPath(x.page), impressions: x.impressions || 0 }))
    .filter((x) => x.pathname)
    .sort((a, b) => b.impressions - a.impressions || a.pathname.localeCompare(b.pathname))
    .slice(0, TOP_N);
  for (const t of top) {
    const pillar = pillarOf(t.pathname);
    if (!pillar || !isCommercial(pillar) || !paths.has(t.pathname)) continue;
    topEvaluated += 1;
    if (!ctxLinks.get(t.pathname).some((l) => l.href === pillar)) topNoPillar.push({ pathname: t.pathname, impressions: t.impressions, pillar });
  }
}

// R2 : les 10 contenus à plus d'impressions lient au moins 2 pages commerciales du tableau 21.2.
const topOutbound = [];
let topOutboundEvaluated = 0;
if (perfPages) {
  const isContent = (x) => CONTENT_PREFIXES.some((pre) => x.startsWith(`${pre}/`));
  const topContent = perfPages
    .map((x) => ({ pathname: gscPath(x.page), impressions: x.impressions || 0 }))
    .filter((x) => x.pathname && isContent(x.pathname))
    .sort((a, b) => b.impressions - a.impressions || a.pathname.localeCompare(b.pathname))
    .slice(0, TOP_CONTENT_N);
  for (const t of topContent) {
    if (!paths.has(t.pathname)) continue;
    topOutboundEvaluated += 1;
    const targets = [...new Set(ctxLinks.get(t.pathname).map((l) => l.href).filter((h) => TABLE_21_2_COMMERCIAL.has(h) && h !== t.pathname))];
    if (targets.length < MIN_OUTBOUND_COMMERCIAL) topOutbound.push({ pathname: t.pathname, impressions: t.impressions, commercialLinks: targets.length, targets: targets.sort() });
  }
}

// 7.5(c) : part de l'ancre exacte la plus fréquente vers une page commerciale.
const anchorShare = [];
for (const r of commercial) {
  const counts = new Map();
  let total = 0;
  for (const links of inbound.get(r.pathname).values()) {
    for (const l of links) {
      const a = l.text.toLowerCase().replace(/\s+/g, ' ').trim();
      if (!a || GENERIC_ANCHORS.has(a)) continue;
      counts.set(a, (counts.get(a) || 0) + 1);
      total += 1;
    }
  }
  if (total < ANCHOR_MIN_LINKS) continue;
  const [anchor, n] = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
  if (n / total > ANCHOR_SHARE_MAX) anchorShare.push({ pathname: r.pathname, anchor, share: Math.round((n / total) * 100) / 100, links: total });
}

// R3 : page importante non indexée avec moins de 3 liens entrants de pages à impressions.
const notIndexedWeak = [];
if (perfPages && gscIndex && silos && Array.isArray(gscIndex.data.notIndexed)) {
  const withImpressions = new Set(perfPages.filter((x) => (x.impressions || 0) > 0).map((x) => gscPath(x.page)));
  const guides = new Set(Object.values(silos).map((s) => s.guide).filter(Boolean));
  const seen = new Set();
  for (const e of gscIndex.data.notIndexed) {
    const pathname = gscPath(e.url);
    if (!pathname || seen.has(pathname) || !paths.has(pathname)) continue;
    seen.add(pathname);
    if (!isCommercial(pathname) && !guides.has(pathname)) continue;
    const from = [...inbound.get(pathname).keys()].filter((src) => withImpressions.has(src)).sort();
    if (from.length < MIN_IMPRESSION_INBOUND) notIndexedWeak.push({ pathname, fromImpressionPages: from.length, from });
  }
  notIndexedWeak.sort((a, b) => a.fromImpressionPages - b.fromImpressionPages || a.pathname.localeCompare(b.pathname));
}

const warnings = { commercialWeak, earlyLink, topNoPillar, topOutbound, anchorShare, notIndexedWeak };
const warningCount = Object.values(warnings).reduce((n, list) => n + list.length, 0);
const newExit = STRICT_NEW && warningCount > 0 ? 1 : 0;

if (AS_JSON) {
  console.log(JSON.stringify({ pages: rows, orphans: orphans.map((r) => r.pathname), weak: weak.map((r) => r.pathname), deep: deep.map((r) => r.pathname), redirectedLinks: Object.fromEntries([...redirectedLinks].map(([k, v]) => [k, [...v]])), warnings, notes, gscWeek: { performance: perf ? perf.week : null, index: gscIndex ? gscIndex.week : null } }, null, 2));
  process.exit(newExit);
}

const LINE = '═'.repeat(68);
console.log(`\n${LINE}`);
console.log('  check:internal-mesh : maillage interne (rapport, non bloquant)');
console.log(`  Pages indexables : ${indexable.length} · seuil : ${MIN_INBOUND} liens entrants contextuels · profondeur max : ${MAX_DEPTH}`);
console.log(LINE);

const line = (r) =>
  `  ${String(r.contextual).padStart(3)} ctx  ${String(r.navigation).padStart(3)} nav  prof. ${r.depth === null ? '∞' : r.depth}  ${r.pathname}`;

console.log(`\n⚠ [${orphans.length}] orphelines (0 lien entrant contextuel)`);
orphans.forEach((r) => console.log(line(r)));
console.log(`\n⚠ [${weak.length}] sous le seuil (1 ou 2 liens entrants contextuels)`);
weak.forEach((r) => console.log(`${line(r)}   ← ${r.from.join(', ')}`));
console.log(`\n· [${utility.length}] pages utilitaires (hors seuil, liées depuis le footer)`);
utility.forEach((r) => console.log(line(r)));
console.log(`\n⚠ [${deep.length}] à plus de ${MAX_DEPTH} clics de l'accueil (ou injoignables)`);
deep.forEach((r) => console.log(line(r)));
console.log(`\n⚠ [${redirectedLinks.size}] URL redirigées encore liées`);
for (const [href, from] of redirectedLinks) console.log(`  ${href}   ← ${[...from].slice(0, 4).join(', ')}${from.size > 4 ? ` (+${from.size - 4})` : ''}`);

console.log(`\n── Règles ajoutées (avertissements${STRICT_NEW ? ', BLOQUANTS (--strict-new)' : ''}) ──`);
console.log(`\n⚠ [${commercialWeak.length}] pages commerciales sous ${MIN_COMMERCIAL_INBOUND} liens entrants contextuels (R4)`);
commercialWeak.forEach((r) => console.log(`  ${String(r.contextual).padStart(3)} ctx  ${r.pathname}${r.from.length ? `   ← ${r.from.slice(0, 4).join(', ')}` : ''}`));
console.log(`\n⚠ [${earlyLink.length}/${earlyEvaluated}] contenus sans lien vers leur pilier commercial dans les ${EARLY_WORDS} premiers mots (R1)`);
earlyLink.forEach((r) => console.log(`  ${r.pathname}  →  ${r.pillar}  (${r.reason})`));
console.log(`\n⚠ [${topNoPillar.length}/${topEvaluated}] pages du top ${TOP_N} impressions sans lien vers leur pilier commercial (7.5a, GSC ${perf ? perf.week : 'absent'})`);
topNoPillar.forEach((r) => console.log(`  ${String(r.impressions).padStart(6)} impr.  ${r.pathname}  →  ${r.pillar}`));
console.log(`\n⚠ [${topOutbound.length}/${topOutboundEvaluated}] des ${TOP_CONTENT_N} contenus aux plus d'impressions sous ${MIN_OUTBOUND_COMMERCIAL} liens vers une page commerciale du tableau 21.2 (R2)`);
topOutbound.forEach((r) => console.log(`  ${String(r.impressions).padStart(6)} impr.  ${r.pathname}  (${r.commercialLinks} lien(s)${r.targets.length ? ` : ${r.targets.join(', ')}` : ''})`));
console.log(`\n⚠ [${anchorShare.length}] pages commerciales à plus de ${ANCHOR_SHARE_MAX * 100} % d'ancres identiques (7.5c)`);
anchorShare.forEach((r) => console.log(`  ${Math.round(r.share * 100)} % « ${r.anchor} » sur ${r.links} liens  ${r.pathname}`));
console.log(`\n⚠ [${notIndexedWeak.length}] pages importantes non indexées sous ${MIN_IMPRESSION_INBOUND} liens de pages à impressions (R3, GSC ${gscIndex ? gscIndex.week : 'absent'})`);
notIndexedWeak.forEach((r) => console.log(`  ${r.fromImpressionPages} lien(s)  ${r.pathname}${r.from.length ? `   ← ${r.from.join(', ')}` : ''}`));
notes.forEach((n) => console.log(`· non mesuré : ${n}`));

if (VERBOSE) {
  console.log('\nToutes les pages (liens entrants contextuels croissants) :');
  rows.forEach((r) => console.log(line(r)));
}

const total = rows.filter(counted).length;
const ok = total - orphans.length - weak.length;
console.log(`\n${LINE}`);
console.log(`  ${ok}/${total} pages au seuil · ${orphans.length} orpheline(s) · ${weak.length} sous le seuil · ${deep.length} trop profonde(s)`);
console.log(`  ${warningCount} avertissement(s) des règles ajoutées`);
console.log(LINE);
process.exit((STRICT && (orphans.length > 0 || weak.length > 0 || deep.length > 0)) || newExit ? 1 : 0);
