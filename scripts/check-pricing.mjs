#!/usr/bin/env node
// Gate · prix à source unique (src/data/pricing.ts).
//
//  1. Contenu (src/content/**, src/data/pages/**) : le taux horaire ne s'écrit jamais en dur,
//     il passe par le jeton `{{prix.horaire}}` (résolu au chargement).
//  2. Reste de src/ (démos de catalogue, pages .astro) : un taux horaire écrit en dur doit
//     valoir HOURLY_RATE_EUR.
//  3. Si dist/ existe : aucun jeton `{{prix.` non résolu, aucun taux horaire différent.
//  4. Formations (TRAINING_FORMATS) : dans le contenu, durée et prix d'un format passent par
//     les jetons `{{prix.formation.*}}` ; aucun montant en dur dans src/content/formations/.
//     Dans dist/, tout « N heures pour X € » doit correspondre à un format de la source, et
//     chaque page de formation affiche tous les formats.
//  5. Système commercial (SALES_SYSTEM_FLOOR_EUR) : le prix d'entrée mensuel ne s'écrit pas
//     en dur dans le contenu (jeton `{{prix.commercial}}`), `seo.priceMin` des pages qui
//     l'utilisent vaut la source, et la page bâtie n'affiche jamais « Dès 0 € ».
//  6. Sites internet (WEB_PRICING_EUR.site) : l'ancienne grille par taille d'entreprise ne revient
//     pas. Dans src/, aucun jeton `prix.web.solo`, `.tpe` ou `.pme`. Dans le contenu qui cite la
//     grille des sites, ni ancien montant en dur, ni prix « selon votre taille ». Sur les pages de
//     vente de sites, prix des cartes par jeton et `seo.priceMin` égal à la source. Chaque option
//     de `extra` figure dans les deux tableaux d'options.
//
// Usage : node scripts/check-pricing.mjs
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const pricingSrc = readFileSync(join(ROOT, 'src/data/pricing.ts'), 'utf8');
const rate = Number(/HOURLY_RATE_EUR\s*=\s*(\d+)/.exec(pricingSrc)?.[1]);
if (!Number.isFinite(rate)) {
  console.error('check-pricing : HOURLY_RATE_EUR introuvable dans src/data/pricing.ts');
  process.exit(1);
}

const formats = [...pricingSrc.matchAll(/\{\s*id:\s*'(f\d)',\s*hours:\s*(\d+),\s*price:\s*(\d+)\s*\}/g)].map((m) => ({
  id: m[1],
  hours: Number(m[2]),
  price: Number(m[3]),
}));
// Le sprint de cadrage s'écrit aussi « 10 heures pour 999 € » : ce couple-là n'est pas une formation.
const sprint = {
  hours: Number(/SCOPING_SPRINT_HOURS\s*=\s*(\d+)/.exec(pricingSrc)?.[1]),
  price: Number(/SCOPING_SPRINT_EUR\s*=\s*(\d+)/.exec(pricingSrc)?.[1]),
};
const salesFloor = Number(/SALES_SYSTEM_FLOOR_EUR\s*=\s*(\d+)/.exec(pricingSrc)?.[1]);
if (formats.length === 0 || !Number.isFinite(salesFloor)) {
  console.error('check-pricing : TRAINING_FORMATS ou SALES_SYSTEM_FLOOR_EUR introuvable dans src/data/pricing.ts');
  process.exit(1);
}

// Sites : `site: { vitrine: 2000, … }` et `extra: { page: 150, … }` de WEB_PRICING_EUR.
const group = (name) =>
  Object.fromEntries(
    [...(new RegExp(`^  ${name}: \\{([^}]*)\\}`, 'm').exec(pricingSrc)?.[1] ?? '').matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]),
  );
const site = group('site');
const options = Object.keys(group('extra'));
if (!site.vitrine || !site.boutique || !site.complet || options.length === 0) {
  console.error('check-pricing : WEB_PRICING_EUR.site ou .extra introuvable dans src/data/pricing.ts');
  process.exit(1);
}
const SITE_SALES = /^src\/content\/(?:services\/site-web-ia|lp\/(?:site-web-intelligent|systeme-acquisition)\.json)/;
const OPTION_TABLES = ['src/data/pages/tarifs-marketing-digital.json', 'src/content/services/site-web-ia.json'];

const SP = '[ \\u00a0\\u202f]';
// Jetons, montants et formules de l'ancienne grille par taille d'entreprise.
const OLD_TOKEN = /prix\.web\.(?:waas\.)?(?:solo|tpe|pme)\b/g;
const OLD_AMOUNT = new RegExp(`(?<![\\d.,])(?:[12347]|16)[ \\u00a0\\u202f,.]?900(?!\\d)`, 'g');
const BY_SIZE = new RegExp(
  `(?:selon|suit)${SP}(?:la|votre)${SP}taille(?!${SP}du${SP})|grille${SP}par${SP}taille|taille${SP}de${SP}votre${SP}structure|(?:1${SP}à${SP}2|3${SP}à${SP}10|plus${SP}de${SP}10|une${SP}à${SP}deux|trois${SP}à${SP}dix)${SP}personnes|by${SP}(?:company${SP})?size\\b|size${SP}of${SP}your${SP}(?:business|organisation)|(?:1${SP}to${SP}2|3${SP}to${SP}10|more${SP}than${SP}10|one${SP}or${SP}two|three${SP}to${SP}ten)${SP}people`,
  'gi',
);
// « 80 € HT de l'heure », « 80 €/h », « 80 € an hour », « €80 per hour », « 80 euros de l'heure »…
const HOURLY = new RegExp(
  `(?:(\\d[\\d ]*|\\{\\{prix\\.horaire\\}\\})${SP}(?:€|euros)(?:${SP}HT|${SP}ex[ -]VAT)?(?:${SP}de l['’]heure|${SP}l['’]heure|${SP}an hour|${SP}per hour|${SP}?/ ?h\\b))|(?:€(\\d+|\\{\\{prix\\.horaire\\}\\})${SP}per hour)`,
  'g',
);

// « 10 heures pour 2 000 € », « 20 hours for 4,000 € », « 10 h pour 2000 euros »…
const TRAINING = new RegExp(`(\\d+)${SP}?(?:heures|hours|h)${SP}(?:pour|for)${SP}(\\d[\\d \\u00a0\\u202f,.]*)${SP}?(?:€|euros)`, 'g');
// Montant en euros écrit en chiffres (« 2 000 € », « €2,000 », « 4000 euros »).
const ANY_EUR = new RegExp(`\\d[\\d \\u00a0\\u202f,.]*${SP}?(?:€|euros)|€${SP}?\\d`, 'g');
// Prix d'entrée du système commercial écrit en dur (« 980 € », « €980 », « 980-1650€ »).
const SALES = new RegExp(`(?<![\\d.,])${salesFloor}(?:${SP}?(?:€|euros)|[–-]\\d)|€${SP}?${salesFloor}(?!\\d)`, 'g');
const digits = (v) => Number(String(v).replace(/[^\d]/g, ''));
const isSprint = (m) => Number(m[1]) === sprint.hours && digits(m[2]) === sprint.price;

function walk(dir, exts, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, exts, out);
    else if (exts.some((e) => name.endsWith(e))) out.push(p);
  }
  return out;
}

const errors = [];
const isContent = (rel) => rel.startsWith('src/content/') || rel.startsWith('src/data/pages/');
const SKIP = /generated|section-quickref\.json$/;

for (const file of walk(join(ROOT, 'src'), ['.json', '.ts', '.astro', '.md', '.mdx', '.mjs'])) {
  const rel = relative(ROOT, file).replaceAll('\\', '/');
  if (SKIP.test(rel)) continue;
  const source = readFileSync(file, 'utf8');
  const lines = source.split('\n');
  lines.forEach((line, i) => {
    for (const m of line.matchAll(OLD_TOKEN)) errors.push(`${rel}:${i + 1} jeton de l'ancienne grille « ${m[0]} » : utiliser prix.web.site.* ou prix.web.waas.*`);
  });
  if (isContent(rel)) {
    if (source.includes('{{prix.web.site.')) {
      lines.forEach((line, i) => {
        for (const m of line.matchAll(OLD_AMOUNT)) errors.push(`${rel}:${i + 1} ancien prix de site « ${m[0]} » : utiliser {{prix.web.site.*}}`);
        for (const m of line.matchAll(BY_SIZE)) errors.push(`${rel}:${i + 1} prix selon la taille d'entreprise « ${m[0]} » : le prix suit le type de site`);
      });
    }
    if (SITE_SALES.test(rel)) {
      lines.forEach((line, i) => {
        if (/"price":\s*"[^"{]*\d/.test(line)) errors.push(`${rel}:${i + 1} prix de carte en dur : utiliser {{prix.web.site.*}}`);
      });
      const min = Number(/"priceMin":\s*(\d+)/.exec(source)?.[1]);
      const expected = rel.endsWith('/shopify.json') ? site.boutique : site.vitrine;
      if (min !== expected) errors.push(`${rel} seo.priceMin ${min} ≠ ${expected} (WEB_PRICING_EUR.site)`);
    }
    if (OPTION_TABLES.includes(rel)) {
      for (const id of options) if (!source.includes(`"{{prix.web.extra.${id}.nom}}"`)) errors.push(`${rel} option « ${id} » absente du tableau d'options`);
    }
    lines.forEach((line, i) => {
      for (const m of line.matchAll(TRAINING)) if (!isSprint(m)) errors.push(`${rel}:${i + 1} format de formation en dur « ${m[0]} » : utiliser {{prix.formation.*}}`);
      for (const m of line.matchAll(SALES)) errors.push(`${rel}:${i + 1} prix d'entrée commercial en dur « ${m[0]} » : utiliser {{prix.commercial}}`);
      if (rel.startsWith('src/content/formations/')) {
        for (const m of line.matchAll(ANY_EUR)) errors.push(`${rel}:${i + 1} montant en dur « ${m[0]} » dans une page de formation : utiliser {{prix.formation.*}}`);
      }
    });
    // `seo.priceMin` est numérique (pas de jeton possible) : il doit valoir la source.
    if (/"priceRange":\s*"\{\{prix\.commercial\}\}/.test(source)) {
      const min = Number(/"priceMin":\s*(\d+)/.exec(source)?.[1]);
      if (min !== salesFloor) errors.push(`${rel} seo.priceMin ${min} ≠ ${salesFloor} (SALES_SYSTEM_FLOOR_EUR)`);
    }
  }
  lines.forEach((line, i) => {
    for (const m of line.matchAll(HOURLY)) {
      const value = (m[1] ?? m[2]).trim();
      if (value.startsWith('{{')) continue;
      if (isContent(rel)) errors.push(`${rel}:${i + 1} taux horaire en dur « ${m[0]} » : utiliser {{prix.horaire}}`);
      else if (Number(value.replace(/\s/g, '')) !== rate) errors.push(`${rel}:${i + 1} taux horaire « ${m[0]} » ≠ ${rate} € (src/data/pricing.ts)`);
    }
  });
}

const DIST = ['dist/client', '.vercel/output/static', 'dist'].map((d) => join(ROOT, d)).find((d) => existsSync(d));
let scanned = 0;
if (DIST) {
  for (const file of walk(DIST, ['.html', '.md', '.txt', '.xml'])) {
    scanned++;
    const html = readFileSync(file, 'utf8');
    const rel = relative(ROOT, file);
    if (html.includes('{{prix.')) errors.push(`${rel} jeton de prix non résolu ({{prix.…}})`);
    for (const m of html.matchAll(HOURLY)) {
      const value = (m[1] ?? m[2]).trim();
      if (Number(value.replace(/\s/g, '')) !== rate) errors.push(`${rel} taux horaire « ${m[0]} » ≠ ${rate} €`);
    }
    for (const m of html.matchAll(TRAINING)) {
      if (!isSprint(m) && !formats.some((f) => f.hours === Number(m[1]) && f.price === digits(m[2]))) {
        errors.push(`${rel} format de formation « ${m[0]} » absent de TRAINING_FORMATS`);
      }
    }
    const page = rel.replaceAll('\\', '/');
    if (/\/formations\/[^/]+\/index\.html$/.test(page)) {
      // une étiquette dessinée dit « 10 heures », puis « 2 000 € HT » : on lit le texte de la page, balises retirées
      const texte = html.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');
      const etiquettes = [...texte.matchAll(/(\d+) heures (\d[\d ]*) ?€ HT/g)];
      const shown = [...html.matchAll(TRAINING), ...etiquettes].map((m) => `${Number(m[1])}:${digits(m[2])}`);
      for (const f of formats) {
        if (!shown.includes(`${f.hours}:${f.price}`)) errors.push(`${rel} format ${f.hours} h / ${f.price} € non affiché`);
      }
    }
    if (/\/services\/systeme-commercial\/index\.html$/.test(page)) {
      if (new RegExp(`[Dd]ès${SP}0${SP}?€`).test(html)) errors.push(`${rel} « Dès 0 € » : le prix d'entrée est ${salesFloor} € HT par mois, l'essai gratuit n'est pas un prix`);
      if (!new RegExp(`[Dd]ès${SP}${salesFloor}${SP}?€`).test(html)) errors.push(`${rel} prix d'entrée « dès ${salesFloor} € » non affiché`);
    }
  }
}

if (errors.length) {
  console.error(`✗ check-pricing : ${errors.length} écart(s)`);
  for (const e of errors.slice(0, 60)) console.error('  · ' + e);
  process.exit(1);
}
console.log(
  `✓ check-pricing : taux horaire ${rate} € HT, ${formats.length} formats de formation (${formats.map((f) => `${f.hours} h / ${f.price} €`).join(', ')}), prix d'entrée commercial ${salesFloor} € HT, sites ${site.vitrine} / ${site.boutique} / ${site.complet} € et ${options.length} options à source unique (src/ ${DIST ? `+ ${scanned} fichiers bâtis` : ', dist/ absent'}).`,
);
