#!/usr/bin/env node
/**
 * check-maillage.mjs
 * Waimia · contrôle du maillage interne (rapport SEO 7.5) sur le HTML bâti.
 *
 * Usage : node scripts/check-maillage.mjs [--dist <dir>] [--json]
 *         [--data <fichier>] [--gsc <fichier>] [--carte <csv>] [--top <n>]
 *         [--min-ancres <n>] [--vercel-config <fichier>] [--astro-config <fichier>]
 *
 * Ce n'est PAS une porte : rapport en lecture seule, code de sortie 0, sauf
 * erreur de lecture (dist, données, GSC illisibles) : 2.
 *
 * Lien « contextuel » : balise <a href> située dans <main>, hors des éléments
 * suivants et de leurs descendants.
 *   - balises : nav, header, footer, aside, template (le gabarit de page) ;
 *   - rôles et libellés de navigation (role=navigation|banner|contentinfo,
 *     aria-label contenant navigation, fil d'ariane, sommaire) ;
 *   - blocs de maillage répétés, repérés par leur classe réelle dans le HTML :
 *       related-links*, related-cards-band*, essay-footer-related, eep*
 *       (zone « maillage », comptée à part pour les entrants) ;
 *   - blocs de gabarit répétés : masthead-bar, u-masthead-crumbs, breadcrumb,
 *     essay-toc, toc-wrap, essay-mid-cta, essay-footer-cta, essay-footer-author,
 *     author-byline, byline, footer-cta, cta-band, cta-final, lc, lcb,
 *     data-lead-capture (zone « gabarit »).
 * Les liens hors <main> sont en zone « hors-main » (menu, pied de page).
 * Position d'un lien = part du texte contextuel de <main> qui le précède
 * (0 = tout en haut, 1 = tout en bas) : « premier tiers » = position <= 1/3.
 *
 * Node intégré seulement, déterministe, aucun tiret cadratin.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_HOSTS = /^https?:\/\/(?:www\.)?waimia\.com(?=[/?#]|$)/i;

const collator = new Intl.Collator('fr');
const alpha = (a, b) => collator.compare(a, b);

// ─── Classification des blocs (repérés dans le HTML bâti) ─────────────────────

const TAGS_GABARIT = new Set(['nav', 'header', 'footer', 'aside', 'template']);
const CLASSES_MAILLAGE = ['related-links', 'related-cards-band', 'essay-footer-related', 'eep'];
const CLASSES_GABARIT = [
  'masthead-bar', 'u-masthead-crumbs', 'breadcrumb', 'essay-toc', 'toc-wrap',
  'essay-mid-cta', 'essay-footer-cta', 'essay-footer-author', 'author-byline',
  'byline', 'footer-cta', 'cta-band', 'cta-final', 'lc', 'lcb',
];
const ROLES_GABARIT = new Set(['navigation', 'banner', 'contentinfo']);
const LABEL_GABARIT = /navigation|fil d.ariane|sommaire/i;
const VOID = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
]);

function classMatches(token, base) {
  return (
    token === base ||
    token.startsWith(base + '__') ||
    token.startsWith(base + '--') ||
    token.startsWith(base + '-')
  );
}

/** Zone d'exclusion propre à un élément : 'maillage' | 'gabarit' | null. */
function zoneDeLElement(tag, attrs) {
  const tokens = (attrs.class || '').split(/\s+/).filter(Boolean);
  if (tokens.some((t) => CLASSES_MAILLAGE.some((b) => classMatches(t, b)))) return 'maillage';
  if (TAGS_GABARIT.has(tag)) return 'gabarit';
  if (ROLES_GABARIT.has((attrs.role || '').toLowerCase())) return 'gabarit';
  if (attrs['aria-label'] && LABEL_GABARIT.test(attrs['aria-label'])) return 'gabarit';
  if ('data-lead-capture' in attrs) return 'gabarit';
  if (tokens.some((t) => CLASSES_GABARIT.some((b) => classMatches(t, b)))) return 'gabarit';
  return null;
}

// ─── Lecture du HTML ──────────────────────────────────────────────────────────

const ENTITES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', rsquo: '’', lsquo: '‘', laquo: '«', raquo: '»' };

function decoder(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITES[e.toLowerCase()] ?? m;
  });
}

function lireAttributs(src) {
  const attrs = {};
  for (const m of src.matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    attrs[m[1].toLowerCase()] = decoder(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return attrs;
}

const TOKEN_RE =
  /<!--[\s\S]*?-->|<(script|style|template|noscript|svg)\b[^>]*>[\s\S]*?<\/\1\s*>|<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+)|</g;

/**
 * Analyse un document HTML.
 * Retourne { noindex, refresh, links: [{href, texte, zone, pos}], totalContextuel }.
 * pos : nombre de caractères de texte contextuel de <main> avant le lien.
 */
export function analyserHtml(html) {
  const links = [];
  const meta = { noindex: false, refresh: false };
  const racine = { tag: '#racine', inMain: false, zone: null };
  const pile = [racine];
  let chars = 0;
  let lienOuvert = null;

  for (const m of html.matchAll(TOKEN_RE)) {
    const haut = pile[pile.length - 1];
    if (m[1]) {
      // script, style, template, noscript, svg : contenu ignoré
      continue;
    }
    if (m[3]) {
      const tag = m[3].toLowerCase();
      if (m[2]) {
        // balise fermante : dépiler jusqu'à la plus proche ouverture du même nom
        if (tag === 'a') lienOuvert = null;
        for (let i = pile.length - 1; i > 0; i--) {
          if (pile[i].tag === tag) {
            pile.length = i;
            break;
          }
        }
        continue;
      }
      const attrs = lireAttributs(m[4]);
      if (tag === 'meta') {
        const nom = (attrs.name || '').toLowerCase();
        if (nom === 'robots' && /noindex/i.test(attrs.content || '')) meta.noindex = true;
        if ((attrs['http-equiv'] || '').toLowerCase() === 'refresh') meta.refresh = true;
      }
      const propre = zoneDeLElement(tag, attrs);
      const entree = {
        tag,
        inMain: haut.inMain || tag === 'main',
        zone: haut.zone || propre,
      };
      if (tag === 'img' && lienOuvert && attrs.alt) lienOuvert.texte += ' ' + attrs.alt;
      if (tag === 'a' && attrs.href !== undefined) {
        const zone = !entree.inMain ? 'hors-main' : entree.zone || 'contextuel';
        lienOuvert = { href: attrs.href, texte: '', zone, pos: chars };
        links.push(lienOuvert);
      }
      const autoFermee = /\/\s*$/.test(m[4]);
      if (!VOID.has(tag) && !autoFermee) pile.push(entree);
      continue;
    }
    if (m[5]) {
      const texte = decoder(m[5]).replace(/\s+/g, ' ');
      if (lienOuvert) lienOuvert.texte += texte;
      if (haut.inMain && !haut.zone) chars += texte.trim() === '' ? 0 : texte.length;
    }
  }
  for (const l of links) l.texte = l.texte.replace(/\s+/g, ' ').trim();
  return { ...meta, links, totalContextuel: chars };
}

// ─── Chemins et redirections ─────────────────────────────────────────────────

/** Chemin interne normalisé d'un href, ou null si le lien n'est pas interne. */
export function cheminInterne(href) {
  if (!href) return null;
  let h = href.trim();
  if (SITE_HOSTS.test(h)) h = h.replace(SITE_HOSTS, '') || '/';
  if (!h.startsWith('/') || h.startsWith('//')) return null;
  let p = h.split('#')[0].split('?')[0];
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p || '/';
}

function echapper(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Redirections de astro.config.mjs : { source: destination }, avec [...slug] et [param]. */
function redirectionsAstro(src) {
  const regles = [];
  const m = /redirects\s*:\s*\{/.exec(src);
  if (!m) return regles;
  const debut = m.index + m[0].length - 1;
  let prof = 0;
  let fin = -1;
  for (let i = debut; i < src.length; i++) {
    if (src[i] === '{') prof++;
    else if (src[i] === '}' && --prof === 0) {
      fin = i;
      break;
    }
  }
  if (fin === -1) return regles;
  const corps = src.slice(debut + 1, fin).replace(/^\s*\/\/.*$/gm, '');
  const re = /'(\/[^']*)'\s*:\s*(?:'([^']*)'|\{[^}]*?destination\s*:\s*'([^']*)'[^}]*\})/g;
  for (const e of corps.matchAll(re)) {
    const source = e[1];
    const destination = e[2] ?? e[3];
    regles.push(compilerRegleAstro(source, destination));
  }
  return regles;
}

function compilerRegleAstro(source, destination) {
  const noms = [];
  const motif = source
    .split(/(\[\.\.\.[^\]]+\]|\[[^\]]+\])/)
    .map((morceau) => {
      if (/^\[\.\.\./.test(morceau)) {
        noms.push(morceau.slice(4, -1));
        return '(.+)';
      }
      if (/^\[/.test(morceau)) {
        noms.push(morceau.slice(1, -1));
        return '([^/]+)';
      }
      return echapper(morceau);
    })
    .join('');
  return { re: new RegExp('^' + motif + '$'), noms, destination, status: 301, origine: 'astro.config' };
}

/** Redirections de .vercel/output/config.json : routes à code 3xx avec en-tête Location. */
function redirectionsVercel(config) {
  const regles = [];
  for (const r of config.routes || []) {
    const loc = r.headers && (r.headers.Location || r.headers.location);
    if (!loc || ![301, 302, 307, 308].includes(r.status) || !r.src) continue;
    if (loc === '/$1' && r.src === '^/(.*)/$') continue; // normalisation du slash final
    let re;
    try {
      re = new RegExp(r.src);
    } catch {
      continue;
    }
    regles.push({ re, noms: null, destination: loc, status: r.status, origine: 'vercel' });
  }
  return regles;
}

function appliquerRegle(regle, chemin) {
  const m = regle.re.exec(chemin);
  if (!m) return null;
  let dest = regle.destination;
  if (regle.noms) {
    regle.noms.forEach((nom, i) => {
      dest = dest.replace(new RegExp('\\[(?:\\.\\.\\.)?' + echapper(nom) + '\\]', 'g'), m[i + 1] ?? '');
    });
  } else {
    dest = dest.replace(/\$(\d+)/g, (_, n) => m[Number(n)] ?? '');
  }
  return { vers: dest, status: regle.status };
}

// ─── Lecture du build ────────────────────────────────────────────────────────

export function parcourirHtml(dir, acc = []) {
  for (const nom of readdirSync(dir)) {
    const plein = join(dir, nom);
    const st = statSync(plein);
    if (st.isDirectory()) parcourirHtml(plein, acc);
    else if (nom.endsWith('.html')) acc.push(plein);
  }
  return acc;
}

export function cheminDePage(dist, fichier) {
  const rel = fichier.slice(dist.length + 1).replace(/\\/g, '/');
  const p = '/' + rel.replace(/(?:^|\/)index\.html$/, '').replace(/\.html$/, '');
  return p === '/' || p === '' ? '/' : p;
}

export function lireSitemap(dist) {
  const locs = new Set();
  let trouve = false;
  for (const nom of readdirSync(dist)) {
    if (!/^sitemap.*\.xml$/.test(nom) || /index/.test(nom)) continue;
    trouve = true;
    const xml = readFileSync(join(dist, nom), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const p = cheminInterne(decoder(m[1].trim()));
      if (p) locs.add(p);
    }
  }
  return trouve ? locs : null;
}

function lireJson(fichier, etiquette) {
  try {
    return JSON.parse(readFileSync(fichier, 'utf8'));
  } catch (e) {
    throw new ErreurLecture(`${etiquette} illisible (${fichier}) : ${e.message}`);
  }
}

class ErreurLecture extends Error {}

function lireCsv(texte) {
  const lignes = [];
  let ligne = [];
  let champ = '';
  let guillemets = false;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (guillemets) {
      if (c === '"' && texte[i + 1] === '"') {
        champ += '"';
        i++;
      } else if (c === '"') guillemets = false;
      else champ += c;
    } else if (c === '"') guillemets = true;
    else if (c === ',') {
      ligne.push(champ);
      champ = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && texte[i + 1] === '\n') i++;
      ligne.push(champ);
      champ = '';
      if (ligne.length > 1 || ligne[0] !== '') lignes.push(ligne);
      ligne = [];
    } else champ += c;
  }
  if (champ !== '' || ligne.length) {
    ligne.push(champ);
    lignes.push(ligne);
  }
  const [entete, ...corps] = lignes;
  return corps.map((l) => Object.fromEntries(entete.map((k, i) => [k, l[i] ?? ''])));
}

function dernierExportGsc() {
  const base = join(ROOT, 'docs', 'seo', 'data');
  if (!existsSync(base)) return null;
  const dirs = readdirSync(base).filter((d) => /^\d{4}-W\d{2}$/.test(d)).sort();
  for (let i = dirs.length - 1; i >= 0; i--) {
    const f = join(base, dirs[i], 'gsc-performance.json');
    if (existsSync(f)) return f;
  }
  return null;
}

// ─── Ancres ──────────────────────────────────────────────────────────────────

/** Forme comparable d'une ancre : minuscules, sans accent ni ponctuation, au singulier. */
export function formeAncre(s) {
  const mots = String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9/]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  while (mots.length && ['le', 'la', 'les', 'l', 'un', 'une', 'des', 'nos', 'notre', 'vos', 'votre'].includes(mots[0])) {
    mots.shift();
  }
  return mots.map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)).join(' ');
}

// ─── Analyse ─────────────────────────────────────────────────────────────────

/**
 * @param {object} o
 * @param {string} o.dist
 * @param {object} o.donnees   contenu de maillage-piliers.json
 * @param {object} o.gsc       contenu de gsc-performance.json
 * @param {Array}  [o.carte]   lignes de la carte thématique
 * @param {object} [o.vercel]  contenu de .vercel/output/config.json
 * @param {string} [o.astroConfig]  texte de astro.config.mjs
 */
export function analyser({ dist, donnees, gsc, carte = [], vercel = null, astroConfig = '', top = 30, minAncres = 5 }) {
  const fichiers = parcourirHtml(dist);
  if (fichiers.length === 0) throw new ErreurLecture(`0 page HTML dans ${dist}`);

  const sitemap = lireSitemap(dist);
  const pages = new Map(); // chemin -> { noindex, refresh, links, totalContextuel, indexable }
  for (const f of fichiers) {
    const chemin = cheminDePage(dist, f);
    if (chemin === '/404') continue;
    const a = analyserHtml(readFileSync(f, 'utf8'));
    const indexable = !a.noindex && !a.refresh && (sitemap ? sitemap.has(chemin) : true);
    pages.set(chemin, { ...a, indexable });
  }

  const regles = [...(vercel ? redirectionsVercel(vercel) : []), ...redirectionsAstro(astroConfig)];
  const cacheRedirection = new Map();
  const redirectionDe = (chemin) => {
    if (cacheRedirection.has(chemin)) return cacheRedirection.get(chemin);
    let r = null;
    for (const regle of regles) {
      r = appliquerRegle(regle, chemin);
      if (r) break;
    }
    cacheRedirection.set(chemin, r);
    return r;
  };

  /** Statut d'une cible : page | redirection | noindex | fichier | absente. */
  const statutCible = (chemin) => {
    const r = redirectionDe(chemin);
    if (r) return { statut: 'redirection', vers: r.vers, code: r.status };
    const p = pages.get(chemin);
    if (p) return p.noindex ? { statut: 'noindex' } : { statut: 'page' };
    if (/\.[a-z0-9]{2,5}$/i.test(chemin)) {
      const f = join(dist, chemin.replace(/^\/+/, ''));
      if (existsSync(f) && statSync(f).isFile()) return { statut: 'fichier' };
    }
    return { statut: 'absente' };
  };

  // Liens entrants par zone, depuis les pages indexables seulement.
  const entrants = new Map(); // cible -> { contextuel: Map(source -> n), maillage: Set, liens: [{source,texte,zone,pos}] }
  const entrant = (cible) => {
    if (!entrants.has(cible)) entrants.set(cible, { sources: new Set(), maillage: new Set(), liens: [] });
    return entrants.get(cible);
  };
  for (const [source, page] of pages) {
    if (!page.indexable) continue;
    for (const l of page.links) {
      const cible = cheminInterne(l.href);
      if (!cible || cible === source) continue;
      const e = entrant(cible);
      if (l.zone === 'contextuel') {
        e.sources.add(source);
        e.liens.push({ source, texte: l.texte, pos: page.totalContextuel ? l.pos / page.totalContextuel : 0 });
      } else if (l.zone === 'maillage') e.maillage.add(source);
    }
  }

  const clef = (u) => u.replace(/\/+$/, '') || '/';
  const impressions = new Map();
  const periode = gsc && gsc.periods && gsc.periods.last28;
  if (!periode || !Array.isArray(periode.byPage)) throw new ErreurLecture('GSC : periods.last28.byPage absent');
  for (const p of periode.byPage) {
    const chemin = cheminInterne(String(p.page).replace(SITE_HOSTS, '') || '/');
    if (!chemin) continue;
    const cur = impressions.get(chemin) || { impressions: 0, clics: 0 };
    cur.impressions += p.impressions || 0;
    cur.clics += p.clicks || 0;
    impressions.set(chemin, cur);
  }

  // Silos
  const silos = donnees.silos || [];
  const present = (u) => pages.has(u) && !redirectionDe(u);
  const piliersAcceptes = (silo, cible) => {
    const bases = cible && cible !== silo.pilier ? [cible] : [silo.pilier, ...(silo.piliersEquivalents || [])];
    return bases.filter(present);
  };
  const tousPiliers = new Set();
  for (const s of silos) for (const u of [s.pilier, ...(s.piliersEquivalents || [])]) tousPiliers.add(u);
  const siloDeCarte = new Map();
  const carteParUrl = new Map(carte.map((r) => [r.url, r]));
  for (const r of carte) {
    const s = silos.find((x) => (x.carteSilos || []).includes(r.silo));
    if (s) siloDeCarte.set(r.url, s);
  }
  const siloDePage = (url) => {
    for (const s of silos) if (s.sources.some((x) => x.url === url)) return s;
    return siloDeCarte.get(url) || null;
  };

  // (a) top GSC sans lien vers le pilier, dans le premier tiers
  const topPages = [...impressions.entries()]
    .sort((x, y) => y[1].impressions - x[1].impressions || alpha(x[0], y[0]))
    .slice(0, top);
  const a = topPages.map(([chemin, m]) => {
    const ligne = { page: chemin, impressions: m.impressions, clics: m.clics };
    const page = pages.get(chemin);
    const silo = siloDePage(chemin);
    if (!page) return { ...ligne, statut: 'page-absente', note: redirectionDe(chemin) ? `redirigee vers ${redirectionDe(chemin).vers}` : 'absente du build' };
    if (!silo) return { ...ligne, statut: 'silo-inconnu', silo: carteParUrl.get(chemin)?.silo ?? null };
    ligne.silo = silo.id;
    const acceptes = piliersAcceptes(silo, null);
    ligne.pilier = acceptes;
    if (tousPiliers.has(chemin) || (silo.piliersComplementaires || []).some((c) => c.url === chemin)) {
      return { ...ligne, statut: 'est-un-pilier' };
    }
    if (acceptes.length === 0) return { ...ligne, statut: 'pilier-absent' };
    const liens = page.links
      .filter((l) => l.zone === 'contextuel' && acceptes.includes(cheminInterne(l.href)))
      .map((l) => ({ pos: page.totalContextuel ? l.pos / page.totalContextuel : 0, texte: l.texte }));
    if (liens.length === 0) return { ...ligne, statut: 'aucun-lien' };
    const premier = liens.reduce((m2, l) => (l.pos < m2.pos ? l : m2));
    ligne.position = Math.round(premier.pos * 100) / 100;
    ligne.ancre = premier.texte;
    return { ...ligne, statut: premier.pos <= 1 / 3 ? 'ok' : 'hors-premier-tiers' };
  });

  // (b) pages indexables sans lien contextuel entrant
  const b = [];
  for (const [chemin, page] of pages) {
    if (!page.indexable) continue;
    const e = entrants.get(chemin);
    const ctx = e ? e.sources.size : 0;
    if (ctx > 0) continue;
    const m = impressions.get(chemin);
    b.push({
      page: chemin,
      impressions: m ? m.impressions : 0,
      entrantsMaillage: e ? e.maillage.size : 0,
    });
  }
  b.sort((x, y) => y.impressions - x.impressions || alpha(x.page, y.page));

  // (c) ancres exactes vers les piliers
  const c = [];
  const vus = new Set();
  for (const silo of silos) {
    const exactes = new Set((silo.ancresExactes || []).map(formeAncre));
    for (const url of [silo.pilier, ...(silo.piliersEquivalents || [])]) {
      if (vus.has(url) || !present(url)) continue;
      vus.add(url);
      const liens = (entrants.get(url)?.liens || []);
      const nb = liens.length;
      const ex = liens.filter((l) => exactes.has(formeAncre(l.texte))).length;
      const freq = new Map();
      for (const l of liens) freq.set(l.texte || '(vide)', (freq.get(l.texte || '(vide)') || 0) + 1);
      c.push({
        silo: silo.id,
        pilier: url,
        ancres: nb,
        exactes: ex,
        part: nb ? Math.round((ex / nb) * 1000) / 1000 : 0,
        echantillonSuffisant: nb >= minAncres,
        depasse: nb >= minAncres && ex / nb > 0.3,
        frequentes: [...freq.entries()].sort((x, y) => y[1] - x[1] || alpha(x[0], y[0])).slice(0, 5).map(([texte, n]) => ({ texte, n })),
      });
    }
  }

  // (d) liens vers 301, noindex, 404
  const mauvais = new Map();
  for (const [source, page] of pages) {
    if (!page.indexable) continue;
    for (const l of page.links) {
      const cible = cheminInterne(l.href);
      if (!cible || cible === source) continue;
      const s = statutCible(cible);
      if (s.statut === 'page' || s.statut === 'fichier') continue;
      if (!mauvais.has(cible)) mauvais.set(cible, { cible, ...s, sources: new Set(), contextuelles: new Set() });
      const m = mauvais.get(cible);
      m.sources.add(source);
      if (l.zone === 'contextuel') m.contextuelles.add(source);
    }
  }
  const d = [...mauvais.values()]
    .map((m) => ({
      cible: m.cible,
      statut: m.statut,
      ...(m.vers ? { vers: m.vers, code: m.code } : {}),
      sources: m.sources.size,
      sourcesContextuelles: m.contextuelles.size,
      exemples: [...m.sources].sort(alpha).slice(0, 3),
    }))
    .sort((x, y) => y.sources - x.sources || alpha(x.cible, y.cible));

  // (e) liens du plan 7.3 et 7.4 absents
  const lienPresent = (source, cibles) => {
    const page = pages.get(source);
    if (!page) return false;
    return page.links.some((l) => l.zone === 'contextuel' && cibles.includes(cheminInterne(l.href)));
  };
  const entreesPlan = [];
  for (const silo of silos) {
    for (const s of silo.sources) {
      entreesPlan.push({
        origine: `silo ${silo.id}`,
        source: s.url,
        cible: s.cible || silo.pilier,
        accepte: piliersAcceptes(silo, s.cible),
        ancre: s.ancre,
        ancreOrigine: s.ancreOrigine,
      });
    }
  }
  for (const cas of (donnees.casClients && donnees.casClients.versService) || []) {
    for (const t of cas.cibles) {
      entreesPlan.push({
        origine: '7.4 cas vers service',
        source: cas.cas,
        cible: t.url,
        accepte: [t.url, ...(t.equivalents || [])].filter(present),
        ancre: t.ancre,
        ancreOrigine: t.ancreOrigine,
        groupe: cas.groupe ? `${cas.cas}#${cas.groupe}` : null,
      });
    }
  }
  for (const r of (donnees.casClients && donnees.casClients.reciproques) || []) {
    entreesPlan.push({
      origine: '7.4 service vers cas',
      source: r.service,
      cible: r.cas,
      accepte: [r.cas].filter(present),
      ancre: r.ancre,
      ancreOrigine: 'proposee',
    });
  }
  for (const en of entreesPlan) {
    if (!present(en.source)) {
      const r = redirectionDe(en.source);
      en.statut = 'source-absente';
      en.note = r ? `source redirigee vers ${r.vers}` : 'source absente du build';
    } else if (en.accepte.length === 0) {
      en.statut = 'cible-absente';
      en.note = 'cible absente du build';
    } else en.statut = lienPresent(en.source, en.accepte) ? 'present' : 'manquant';
  }
  // groupes « une parmi » : satisfait si une entrée du groupe est présente
  const groupes = new Map();
  for (const en of entreesPlan) if (en.groupe) groupes.set(en.groupe, (groupes.get(en.groupe) || false) || en.statut === 'present');
  const e = entreesPlan.map((en) => {
    const { accepte, groupe, ...reste } = en;
    const sortie = { ...reste, pilier: accepte[0] ?? en.cible };
    if (groupe) {
      sortie.groupe = groupe;
      if (en.statut === 'manquant' && groupes.get(groupe)) sortie.statut = 'couvert-par-le-groupe';
    }
    return sortie;
  });

  return {
    dist,
    pages: pages.size,
    indexables: [...pages.values()].filter((p) => p.indexable).length,
    sitemap: sitemap ? sitemap.size : null,
    gsc: { debut: periode.startDate, fin: periode.endDate, top },
    regles: regles.length,
    a,
    b,
    c,
    d,
    e,
  };
}

// ─── Sortie lisible ──────────────────────────────────────────────────────────

const pct = (x) => `${Math.round(x * 100)} %`;

export function texte(r) {
  const out = [];
  const ln = (s = '') => out.push(s);
  ln(`check-maillage : ${r.pages} pages HTML, ${r.indexables} indexables (hors noindex, au sitemap${r.sitemap === null ? ' : sitemap absent, non appliqué' : ''}), ${r.regles} règles de redirection lues.`);
  ln(`GSC : 28 jours du ${r.gsc.debut} au ${r.gsc.fin}, top ${r.gsc.top}.`);

  const faux = r.a.filter((x) => ['aucun-lien', 'hors-premier-tiers'].includes(x.statut));
  ln();
  ln(`(a) Top ${r.gsc.top} GSC sans lien contextuel vers le pilier de leur silo dans le premier tiers : ${faux.length}`);
  for (const x of r.a) {
    const ctx = x.statut === 'hors-premier-tiers' ? ` (premier lien à ${pct(x.position)} du corps)` : x.statut === 'ok' ? ` (à ${pct(x.position)})` : x.note ? ` (${x.note})` : '';
    ln(`  ${String(x.impressions).padStart(5)} impr  ${x.page}  [${x.silo ?? 'hors silo'}]  ${x.statut}${ctx}`);
  }

  ln();
  ln(`(b) Pages indexables sans lien contextuel entrant : ${r.b.length}`);
  for (const x of r.b) ln(`  ${String(x.impressions).padStart(5)} impr  ${x.page}  (${x.entrantsMaillage} entrant(s) en bloc de maillage)`);

  ln();
  ln('(c) Part d\'ancres exactes vers les piliers (seuil 30 %, échantillon minimal respecté) :');
  for (const x of r.c) {
    const marque = x.depasse ? 'DEPASSE' : x.echantillonSuffisant ? 'ok' : 'échantillon trop petit';
    ln(`  ${x.pilier} : ${x.exactes}/${x.ancres} exactes (${pct(x.part)})  ${marque}`);
    if (x.depasse) ln(`      ancres les plus fréquentes : ${x.frequentes.map((f) => `« ${f.texte} » x${f.n}`).join(' ; ')}`);
  }

  ln();
  ln(`(d) Liens internes vers une URL en redirection, noindex ou absente : ${r.d.length} cible(s)`);
  for (const x of r.d) {
    const dest = x.vers ? ` -> ${x.vers} (${x.code})` : '';
    ln(`  ${x.statut.padEnd(11)} ${x.cible}${dest}  depuis ${x.sources} page(s), dont ${x.sourcesContextuelles} en contextuel`);
  }

  const aPoser = r.e.filter((x) => x.statut === 'manquant');
  const bloques = r.e.filter((x) => x.statut === 'source-absente' || x.statut === 'cible-absente');
  ln();
  ln(`(e) Plan 7.3 et 7.4 : ${r.e.length} liens planifiés, ${r.e.filter((x) => x.statut === 'present').length} présents, ${aPoser.length} à poser, ${bloques.length} bloqués (source ou cible absente), ${r.e.filter((x) => x.statut === 'couvert-par-le-groupe').length} couverts par un groupe.`);
  for (const x of aPoser) ln(`  A POSER  ${x.source} -> ${x.pilier}  « ${x.ancre} » (${x.ancreOrigine})  [${x.origine}]`);
  for (const x of bloques) ln(`  BLOQUE   ${x.source} -> ${x.cible}  ${x.note}  [${x.origine}]`);
  return out.join('\n') + '\n';
}

// ─── Entrée ──────────────────────────────────────────────────────────────────

function lireArgs(argv) {
  const o = { json: false };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--json') o.json = true;
    else if (['--dist', '--data', '--gsc', '--carte', '--top', '--min-ancres', '--vercel-config', '--astro-config'].includes(k)) {
      o[k.slice(2)] = argv[++i];
    } else throw new ErreurLecture(`option inconnue : ${k}`);
  }
  return o;
}

function main() {
  let r;
  try {
    const o = lireArgs(process.argv.slice(2));
    const dist = resolve(o.dist || join(ROOT, 'dist', 'client'));
    if (!existsSync(dist) || !statSync(dist).isDirectory()) throw new ErreurLecture(`dist absent : ${dist}`);
    const fichierDonnees = resolve(o.data || join(ROOT, 'scripts', 'data', 'maillage-piliers.json'));
    const donnees = lireJson(fichierDonnees, 'données du plan de liens');
    const fichierGsc = o.gsc ? resolve(o.gsc) : dernierExportGsc();
    if (!fichierGsc || !existsSync(fichierGsc)) throw new ErreurLecture('export GSC introuvable (docs/seo/data/<semaine>/gsc-performance.json)');
    const gsc = lireJson(fichierGsc, 'export GSC');
    const fichierCarte = resolve(o.carte || join(ROOT, 'docs', 'seo', 'carte-thematique-waimia.csv'));
    const carte = existsSync(fichierCarte) ? lireCsv(readFileSync(fichierCarte, 'utf8')) : [];
    const fichierVercel = resolve(o['vercel-config'] || join(dist, '..', '..', '.vercel', 'output', 'config.json'));
    const vercel = existsSync(fichierVercel) ? lireJson(fichierVercel, 'config Vercel') : null;
    const fichierAstro = resolve(o['astro-config'] || join(ROOT, 'astro.config.mjs'));
    const astroConfig = existsSync(fichierAstro) ? readFileSync(fichierAstro, 'utf8') : '';
    r = analyser({
      dist,
      donnees,
      gsc,
      carte,
      vercel,
      astroConfig,
      top: o.top ? Number(o.top) : 30,
      minAncres: o['min-ancres'] ? Number(o['min-ancres']) : 5,
    });
    r.sources = { donnees: fichierDonnees, gsc: fichierGsc, vercel: vercel ? fichierVercel : null, astroConfig: astroConfig ? fichierAstro : null };
    process.stdout.write(o.json ? JSON.stringify(r, null, 2) + '\n' : texte(r));
  } catch (err) {
    process.stderr.write(`check-maillage : ${err.message}\n`);
    process.exit(err instanceof ErreurLecture ? 2 : 2);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
