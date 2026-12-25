import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module'; import { pathToFileURL, fileURLToPath } from 'node:url'; import { COLLECTIONS, convertisseur, module } from './convertisseur.mjs';
export { SURTITRES, NUMEROS, TECHNIQUES, ETIQUETTES, passe, COLLECTIONS, module } from './convertisseur.mjs';

export const SITE = fs.realpathSync(process.env.SITE || path.join(import.meta.dirname, '../../..'));
const url = (f) => pathToFileURL(path.join(SITE, f)).href, ZOD = JSON.stringify(url('node_modules/astro/dist/zod.js'));
const VIRTUELS = {
  'astro:content': `export { z } from ${ZOD}; import { z } from ${ZOD}; const lis = (n) => globalThis.__contenus(n);
    export const defineCollection = (c) => c, reference = (c) => z.any().transform((id) => (typeof id === 'string' ? { collection: c, id } : id)), getCollection = async (n, f = () => 1) => lis(n).filter(f), getEntry = async (n, id) => (n.collection ? lis(n.collection).find((e) => e.id === n.id) : lis(n).find((e) => e.id === id));`,
  'astro/loaders': 'export const glob = () => null, file = () => null;',
};
registerHooks({ resolve(nom, ctx, suite) {
  if (!ctx.parentURL?.startsWith(`${pathToFileURL(SITE).href}/`)) return suite(nom, ctx);
  if (VIRTUELS[nom]) return { url: `data:text/javascript,${encodeURIComponent(VIRTUELS[nom])}`, shortCircuit: true };
  if (/^\.\.?\//.test(nom)) { const p = path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), nom), f = [p, `${p}.ts`, `${p}.mjs`, `${p}/index.ts`].find((x) => fs.existsSync(x) && fs.statSync(x).isFile()); if (f) return { url: pathToFileURL(f).href, shortCircuit: true, importAttributes: f.endsWith('.json') ? { type: 'json' } : {} }; }
  return suite(nom, ctx);
} });
const charge = (f) => import(url(f)), CONTENU = path.join(SITE, 'src/content');
const { applyPricingTokens } = await charge('src/data/pricing.ts'), { collections } = await charge('src/content.config.ts'), { sectionsArraySchema } = await charge('packages/ds-kernel/src/index.ts');
const fichiers = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }) : []).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((f) => (f.isDirectory() ? fichiers(path.join(d, f.name)) : f.name.endsWith('.json') ? [path.join(d, f.name)] : []));
const lus = {};
export const contenus = (collection) => lus[collection] ??= fichiers(path.join(CONTENU, collection)).map((f) => {
  const e = { collection, rel: path.relative(path.join(CONTENU, collection), f).slice(0, -5), data: {} }, schema = collections[collection]?.schema, s = typeof schema === 'function' ? schema({ image: () => ({}) }) : schema;
  try {
    const brut = e.data = applyPricingTokens(JSON.parse(fs.readFileSync(f, 'utf8')));
    e.data = s ? s.parse(brut) : { ...brut, ...(brut.sections ? { sections: sectionsArraySchema.parse(brut.sections) } : {}) };
  } catch (err) { e.refus = err.issues ? `refusé par le schéma du site, ${err.issues[0].path.join('.')} : ${err.issues[0].message}` : `illisible, ${err.message}`; }
  return { ...e, id: (collection !== 'formations' && e.data.slug) || e.rel };
});
globalThis.__contenus = contenus;
export const CODE = Object.assign({}, ...await Promise.all(['packages/ds-kernel/src/templates/index.ts', 'src/lib/templates/sector.ts', 'src/lib/templates/case-study.ts', 'src/lib/templates/landing.ts', 'src/lib/sector-cases.ts', 'src/lib/internal-mesh.ts', 'src/data/charte-ia-pme.ts', 'src/data/checklist-90-jours-claude.ts', 'src/lib/resolve-section-refs.ts', 'src/lib/sur-titre.ts', 'src/lib/quick-call.ts', 'src/lib/cta-intent.ts', 'src/lib/custom-estimate.ts', 'src/lib/hero-illustrations.ts', 'src/lib/seo/lastmod.mjs', 'src/lib/seo/service-catalog.ts', 'src/data/pricing.ts', 'src/data/taxonomies.ts', 'src/data/conversion.ts', 'src/data/eeat-proposals.ts', 'src/data/market-cases.ts', 'src/data/depublished.ts', 'src/site.config.ts'].map(charge)));
export const aimant = async (id) => { const f = `src/data/lead-magnets/${id}.ts`; return fs.existsSync(path.join(SITE, f)) ? (await charge(f)).data : undefined; };
export const { dit, servies, TABLE, releve, preuve, convertis, importe, laisses, redirige, langue } = convertisseur({ SITE, contenus, CODE, aimant });

async function tout() {
  const T = {}, blocsVus = {}, typesVus = {}, aTrancher = {}, rates = [], ajoute = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
  for (const c of COLLECTIONS) { const x = T[c] = { contenus: 0, sections: 0, blocs: 0, 'type inconnu': 0, 'mots perdus': 0, 'autre échec': 0 }; for (const e of contenus(c)) {
    x.contenus++;
    try { const m = await importe(c, e.id); x.sections += m.servies.length; x.blocs += m.sections.length; for (const s of m.sections) ajoute(blocsVus, s.bloc); for (const s of m.servies) ajoute(typesVus, s.type); for (const v of m.aVoir) ajoute(aTrancher, v.replace(/« .*? »/g, '« … »').replace(/#[\w-]+/g, '#…').replace(/\/[\w/.-]+/g, '/…').replace(/\d+/g, 'N')); }
    catch (err) { ajoute(x, { type: 'type inconnu', mots: 'mots perdus' }[err.genre] || 'autre échec'); rates.push(err.genre ? err.message : `${c}/${e.rel} : ${err.stack.split('\n').slice(0, 3).join(' ')}`); }
  } }
  const somme = Object.values(T).reduce((a, x) => { for (const k in x) ajoute(a, k, x[k]); return a; }, {}), enLigne = (o) => Object.entries(o).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([k, n]) => `${k} ${n}`).join(', ');
  for (const r of rates) console.log(`ÉCHEC · ${r}`);
  console.table({ ...T, total: somme });
  console.log(`types servis (${Object.keys(typesVus).length}) : ${enLigne(typesVus)}\n\nblocs employés (${Object.keys(blocsVus).length}) : ${enLigne(blocsVus)}\n\nlaissé au modèle, parce que calculé par un gabarit du site : ${enLigne(laisses)}\n\nà voir, par genre :\n${Object.entries(aTrancher).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${String(n).padStart(5)}  ${k}`).join('\n')}`);
  console.log(`\n${somme.contenus} contenus lus, ${somme.sections} sections servies, ${somme.blocs} blocs · types inconnus : ${somme['type inconnu']} · mots perdus : ${somme['mots perdus']} · autres échecs : ${somme['autre échec']}`);
  return rates.length ? 1 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const [, , c, slug, ou] = process.argv;
  if (c === '--tout') process.exitCode = await tout();
  else if (!c || !slug) { console.error('node bin/importe.mjs <collection> <slug> [fichier de sortie]   ou   node bin/importe.mjs --tout'); process.exitCode = 2; }
  else try { const m = await importe(c, slug), f = ou || path.join(import.meta.dirname, '../.tmp/importe', `${c}-${slug.replace(/\//g, '-')}.mjs`); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, module(m)); console.log(`${path.relative(process.cwd(), f)} : ${m.sections.length} blocs\n${m.aVoir.map((v) => `  à voir : ${v}`).join('\n')}`); }
  catch (err) { console.error(`ÉCHEC · ${err.genre ? err.message : err.stack}`); process.exitCode = 1; }
}
