import fs from 'node:fs'; import path from 'node:path'; import { registerHooks } from 'node:module'; import { pathToFileURL, fileURLToPath } from 'node:url'; import { liste as dessins } from './affiche.mjs';
const LANGUE = 'fr';

export const SURTITRES = ['kicker', 'eyebrow', 'definition_kicker', 'fig_title', 'service-catalog-list.label', 'hero-sector.dept', 'system-flow.meta', 'lead-capture-band.couverture.kicker', 'direct-answer.etiquette', 'empty_kicker'];
export const NUMEROS = ['fig_num', 'funnel_num', 'case_num', 'num_label', 'roman', 'glyph', 'features.icon', 'steps.num', 'events.num', 'problems.num', 'workflows.num', 'services.num', 'pain-points.items.num'];
export const TECHNIQUES = [
  'type', 'background', 'bgImage', 'ariaLabel', 'variant', 'layout', 'layoutMobile', 'size', 'density', 'maxWidth', 'side', 'reveal_mode', 'align', 'mediaSide', 'contentAlign', 'actionsAlign', 'headerKind', 'colRatio', 'proportion', 'width', 'height', 'display', 'media_kind', 'hero_variant', 'speed', 'tone', 'orientation', 'span', 'fillMedia', 'silo', 'trend', 'severity', 'pills.kind', 'screens.kind',
  'feature-grid.columns', 'key-metric-grid.columns', 'pain-severity-list.columns', 'pricing-cards.columns', 'resource-card-grid.columns',
  'lead_magnet', 'anchor', 'anchor_id', 'authorId', 'market-cases.groups.function',
  'case_label', 'sector_label', 'impact_label',
  'media-block.video_title', 'media-block.upload_date', 'media-block.duration', 'feature-grid.lede_cachee', 'testimonial-block.testimonials.slug', 'testimonial-block.testimonials.avatar',
  'sources.type',
  'cost-already-paid.inputs.key', 'cost-already-paid.inputs.kind', 'cost-already-paid.terms.factors', 'tool-widget.outil',
  'founder.photo', 'founder.alt', 'cta-form-inline.placeholder', 'author-byline.publishedDate', 'author-byline.updatedDate',
];
export const ETIQUETTES = ['Réponse courte', 'La réponse courte', 'Définition', 'Public'];
const HORS = new Set([...SURTITRES, ...NUMEROS, ...TECHNIQUES]);
export const passe = (type, ch) => { const c = ch.split('.'); return !(HORS.has(c.at(-1)) || HORS.has(c.slice(-2).join('.')) || c.some((_, i) => HORS.has([type, ...c.slice(0, i + 1)].join('.')))); };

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
export const COLLECTIONS = ['audits', 'authors', 'blog', 'cas-usages', 'cases', 'comparatifs', 'demonstrations', 'diagnostics', 'formations', 'guides', 'implantations', 'legal', 'lp', 'outils', 'secteurs', 'services', 'testimonials'];
const CODE = Object.assign({}, ...await Promise.all(['packages/ds-kernel/src/templates/index.ts', 'src/lib/templates/sector.ts', 'src/lib/templates/case-study.ts', 'src/lib/templates/landing.ts', 'src/lib/sector-cases.ts', 'src/lib/resolve-section-refs.ts', 'src/lib/sur-titre.ts', 'src/lib/quick-call.ts', 'src/lib/custom-estimate.ts', 'src/lib/hero-illustrations.ts', 'src/lib/seo/lastmod.mjs', 'src/lib/seo/service-catalog.ts', 'src/data/pricing.ts', 'src/data/taxonomies.ts', 'src/data/conversion.ts', 'src/data/eeat-proposals.ts', 'src/data/market-cases.ts', 'src/data/depublished.ts', 'src/site.config.ts'].map(charge)));
const { resolveTemplate, sectorTemplate, caseStudyTemplate, landingTemplate, landingContext, sectorCaseGridData, resolveSectionRefs, retirerParagraphes, withQuickCallHero, quickCallCta, customEstimate, defaultAnswers, formatHoursRange, formatPriceRange, outilHeroIllustration, COLLECTION_ROUTE_PREFIX, listRouteSources, hubChildren, CUSTOM_ESTIMATE_QUESTIONS, formatEur, SILOS, siloLabel, LEAD_CAPTURE_COPY, LEAD_MAGNETS, AUDIT_BOOKING_HREF, AUDIT_BOOKING_LABEL, AUDIT_PROMISE, lastmodFor, auditCtaBand, auditCtaFinal, EEAT_PACK, eeatCommitments, MARKET_CASE_LABEL, marketCasesFor, REDIRECTED_PATHS, DEPUBLISHED_SERVICES, DEPUBLISHED_DEMONSTRATION_IDS } = CODE;

process.env.G = path.join(CONTENU, 'blog'); const { ligne, nMots, phrases, decoupe, blocs } = await import('../gen/scenes/billet-importe.mjs');
const BALISES = 'a|b|blockquote|br|caption|code|div|em|figcaption|figure|footer|h[1-6]|i|img|li|ol|p|pre|section|small|span|strong|sub|sup|table|tbody|td|th|thead|tr|u|ul|wbr';
const brut = (x) => String(x ?? '').replace(/&#(x?)([\da-f]+);/gi, (_, h, n) => { const c = String.fromCodePoint(parseInt(n, h ? 16 : 10)); return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] || c; }).replace(new RegExp(`<(?!/?(?:${BALISES})\\b[^<>]*>)`, 'gi'), '&lt;');
const t = (x) => ligne(brut(x)), lib = (x) => t(x).replace(/\s*[→↗›]$/, ''), titre = (x) => t(x).replace(/\*\*/g, '').replace(/ [·|] Waimia$/, '');
const paras = (...x) => x.flat().filter(Boolean).flatMap((y) => decoupe(t(y))).join('\n\n'), lignes = (l) => l.filter(Boolean).join('\n'), suite = (...x) => x.filter(Boolean).join('\n\n');
const chapeau = (a, b) => (!a ? b : !b ? a : `**${a}${/[.!?:…]$/.test(a) ? '' : '.'}** ${b}`), lien = (a, u) => (u && lib(a) ? `[${lib(a)}](${u})` : lib(a));
const SIGLE = /^(?:[B-DF-HJ-NP-TV-XZ]{2,5}|A|B|IA|SEO|GEO|API|SAV|ERP|KPI|ROI)$/;
const casse = (x) => { const s = t(x); if (s !== s.toUpperCase()) return s; const y = s.replace(/\p{L}+/gu, (m) => (SIGLE.test(m) ? m : m.toLowerCase())); return y && y[0].toUpperCase() + y.slice(1); };
const ancre = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').slice(0, 5).join('-');
const date = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const langue = (o) => (Array.isArray(o) ? o.map(langue) : o && o.constructor === Object ? Object.fromEntries(Object.entries(o).filter(([k]) => !/_(fr|en)$/.test(k) || k.endsWith(`_${LANGUE}`)).map(([k, v]) => [k.replace(/_(fr|en)$/, ''), langue(v)])) : o);

const sources = {};
export const dit = (fichier, debut, ...valeurs) => {
  const s = sources[fichier] ??= fs.readFileSync(path.join(SITE, 'src', fichier), 'utf8').replace(/\u00a0|\u202f|\\u00a0/g, ' ');
  for (let i = s.indexOf(debut); i >= 0; i = s.indexOf(debut, i + 1)) {
    const q = /['"`]/.exec(s[i - 1])?.[0], n = q ? s.slice(i).search(new RegExp(`(?<!\\\\)${q}`)) : /[>}]\s*$/.test(s.slice(0, i)) ? s.slice(i).search(/[<{]/) : -1;
    if (n > 0) return s.slice(i, i + n).replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\(['"`])/g, '$1').replace(/\$\{[^{}]*\}/g, () => valeurs.shift() ?? '').replace(/\s+/g, ' ').trim();
  }
  throw new Error(`src/${fichier} n'écrit plus « ${debut} »`);
};
const CS = (f) => `components/sections/${f}.astro`, S = (type) => `sections/${type}/Component.astro`;
const SEUL_TITRE = new Set(['definition-extract', 'logo-marquee', 'metric-shift', 'problem-statement', 'proof-bar', 'related-cards-band', 'tech-stack-band', 'trust-badges-band']);
const photoDuCas = (href) => { const d = contenus('cases').find((x) => `/cas-clients/${x.id}` === href)?.data, i = d?.showcase?.screens?.[0] || d?.illustration; return i ? { media_src: i.src, media_alt: i.alt_fr } : {}; };
const COMPLETE = {
  'testimonial-block': (s) => { for (const x of s.testimonials) if (x.company && x.role?.includes(x.company)) delete x.company; },
  'hero-split-media': (s) => { if (s.illustration) { delete s.media_src; delete s.media_alt; } },
  'feature-grid': (s) => { if (s.lede && !/lede/.test(s.headerKind || '')) { s.lede_cachee = s.lede; delete s.lede; } },
  'comparison-table': (s) => { for (const r of s.rows) { r.pastilles = r.values.some((v) => typeof v === 'boolean'); r.values = r.values.map((v) => (typeof v === 'boolean' ? dit(CS('ComparisonTable'), v ? 'Inclus' : 'Non inclus') : v)); } },
  'direct-answer': (s) => { if (ETIQUETTES.includes(t(s.term))) { s.etiquette = s.term; delete s.term; } },
  'case-card-grid': (s) => { s.cases ??= []; if (!s.cases.length && !s.empty_body) return false; for (const c of s.cases) { c.stack_label = dit(CS('CaseCardGrid'), 'Stack'); if (!c.media_src) Object.assign(c, photoDuCas(c.href)); } },
  'pricing-cards': (s) => { for (const x of s.tiers) if (x.featured) x.mot = dit(CS('PricingCards'), 'Recommandé'); },
  'diagnostic-stages': (s) => { for (const x of s.stages) if (x.current) x.mot = dit(CS('DiagnosticStages'), 'Vous êtes ici'); },
  'pain-points': (s) => { s.aside ??= dit(CS('PainPoints'), "Avant d'automatiser"); },
  'workflow-table': (s) => { s.tetes = ['Workflow', 'Modèle', 'Gain', 'Comment'].map((x) => dit(CS('WorkflowTable'), x)); },
  'objection-handler': (s) => { s.tetes = ['Ce que vous pensez', 'Notre réponse'].map((x) => dit(CS('ObjectionHandler'), x)); },
  'resource-card-grid': (s) => { for (const r of s.resources) { r.cta_label ??= dit(CS('ResourceCardGrid'), 'Télécharger'); if (r.gated) r.acces = dit(CS('ResourceCardGrid'), 'Inscription'); } },
  'faq-accordion': (s) => { s.h2 ??= dit(CS('FaqAccordion'), 'Questions fréquentes'); },
  'newsletter-signup-section': (s) => { s.submit_label = dit('components/ui/molecules/NewsletterSignup.astro', "S'abonner"); },
  'site-showcase': (s) => { if (!s.url) return; s.url_label ??= dit(S('site-showcase'), 'Visiter le site'); for (const x of s.screens) x.addr ??= s.url.replace(/^https?:\/\//, '').replace(/\/$/, ''); },
  'versus-competitors': (s) => { for (const r of s.rows) r.values = s.columns.map((_, i) => r.values[i] ?? false); s.deux = s.columns.length === 2 && s.rows.every((r) => r.values.filter((v) => v === true).length === 1 && r.values.includes(false)); if (!s.deux) for (const r of s.rows) r.values = r.values.map((v) => (typeof v === 'boolean' ? dit(CS('VersusCompetitors'), v ? 'Oui' : 'Non') : v)); },
  'lead-capture-band': (s) => {
    const c = LEAD_CAPTURE_COPY[s.lead_magnet][LANGUE], v = s.preview || {}; delete s.preview;
    for (const [k, x] of [['kicker', c.kicker], ['h2', c.h2], ['body', c.body], ['benefits', c.benefits], ['submit_label', c.submit]]) if (x !== undefined) s[k] ??= x;
    s.couverture = v.image_src ? { src: v.image_src, alt: v.image_alt } : { kicker: v.cover_kicker ?? c.cover.kicker, title: v.cover_title ?? c.cover.title, meta: v.cover_meta ?? c.cover.meta };
  },
  'eeat-panel': (s) => { const { author: a, milestones, honestyNote, credentials } = EEAT_PACK; Object.assign(s, { h2: dit(S('eeat-panel'), 'Qui intervient'), auteur: { name: a.name, role: a.role, bio: a.bio, href: a.profileHref }, profil: dit(S('eeat-panel'), 'Voir le parcours'), reperes: milestones.map((m) => [m.year, m.label]), engagements: eeatCommitments(s.silo).map((c) => [c.label, c.detail]), note: honestyNote, labels: credentials.map(({ src, alt, scope, href }) => ({ src, alt, scope, href })) }); },
  'market-cases': (s) => {
    const f = S('market-cases'), d = (x) => dit(f, x), complet = (s.variant ?? 'full') === 'full'; s.notice = d('Aucun de ces projets'); s.etiquette_cas = MARKET_CASE_LABEL[LANGUE]; if (!complet) s.outil = d('Outil');
    for (const g of s.groups) g.cases = marketCasesFor(g.function).map(langue).map((c) => ({ company: c.company, profile: c.profile, ...(!complet ? { tool: c.tool } : {
      faits: [[d('Ce qui a été automatisé'), c.automated], [d('Outil'), c.tool], [d('Résultat annoncé'), `${c.attribution} : ${c.result}`]], citation: [d('Formulation de la source'), c.quote], limites: [d('Limites'), c.limits],
      sources: [d('Source'), ...c.sources.map((x) => ({ nom: `${x.publisher}, ${x.kind}`, url: x.url, le: x.publishedOn ? `${d('publié le')} ${date(x.publishedOn)}` : '' }))], lu: `${d('Source lue le')} ${date(c.readOn)}.` }) }));
  },
  'cta-form-inline': (s) => { const c = LEAD_CAPTURE_COPY[s.lead_magnet]?.[LANGUE].cover; s.couverture = { title: c?.title ?? s.h2, meta: c?.meta }; },
  'cost-already-paid': (s) => {
    const d = (...x) => dit(S('cost-already-paid'), ...x); s.horizon_years ??= 5; for (const x of s.terms) x.multiplier ??= 1; s.cta ??= { label: AUDIT_BOOKING_LABEL[LANGUE], href: AUDIT_BOOKING_HREF };
    s.calculator_href ??= d('/ressources/outils/calculateur-roi-ia'); s.calculator_label ??= d('Faire le calcul détaillé');
    s.gabarit = { exemple: d('Exemple'), vosChiffres: d('Calcul avec vos chiffres'), somme: d('payés en', '{n}'), parAn: d('par an'), an: d('An ${', '{n}'), hypotheses: d("Les hypothèses de l'exemple"), hypothese: d('Hypothèse'), source: d('Source'), controles: d('Vos chiffres'), consigne: d('Déplacez les curseurs'), graphique: d('Cumul de ce que vous payez') };
  },
  'project-estimator': (s) => {
    const d = (...x) => dit(S('project-estimator'), ...x), a = defaultAnswers(), e = customEstimate(a), Q = CUSTOM_ESTIMATE_QUESTIONS;
    Object.assign(s, { questions: Q.map((q) => ({ q: q.label[LANGUE], choix: q.options.map((o) => o.label[LANGUE]) })), exemple: d('Fourchette par défaut'), retenu: Q.map((q) => q.options.find((o) => o.id === a[q.id]).label[LANGUE]), resultats: [[d('Temps de projet estimé'), formatHoursRange(e.hours, LANGUE)], [d('Prix de la réalisation'), formatPriceRange(e.build, LANGUE)]], notes: [d('Si le périmètre reste flou', formatEur(e.sprint))] }); s.disclaimer ??= d('Estimation indicative');
  },
  'tool-widget': (s) => { s.outil = { inputs: s.inputs, outputs: s.outputs }; s.inputs = s.inputs.map((x) => (x.options ? { label: x.label, options: x.options.map((o) => o.label) } : { label: x.label, depart: x.defaultValue, unit: x.unit })); s.outputs = s.outputs.map((x) => ({ label: x.label, unit: x.unit })); const d = (x) => dit('components/ui/organisms/ToolWidget.astro', x); Object.assign(s, { hypotheses: d('Vos hypothèses, modifiables'), resultat: d('Résultat selon vos hypothèses'), cta: { label: d('Vérifier ces hypothèses'), href: AUDIT_BOOKING_HREF }, note: d('Le résultat se recalcule') }); },
};
const MOITIES = { all_label: ['all_href'], link_label: ['link_href'], cta_label: ['cta_href', 'href'], header_cta_label: ['header_cta_href'], url_label: ['url'], media_alt: ['media_src'], illustration_alt: ['illustration_src'], image_alt: ['image_src'], alt: ['src'] };
const entieres = (o) => (Array.isArray(o) ? o.map(entieres) : o && o.constructor === Object ? Object.fromEntries(Object.entries(o).filter(([k]) => !Object.hasOwn(MOITIES, k) || MOITIES[k].some((x) => o[x])).map(([k, v]) => [k, entieres(v)])) : o);
const prose = (html) => ({ type: 'editorial-prose', html_fr: html }), esc = (v) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const desSources = (l) => prose(`<h2 id="sources">${dit('pages/ressources/guides/[...slug].astro', '<h2 id="sources">').replace(/<[^>]+>/g, '').replace(/\$.*/, '')}</h2><ul>${l.map((s) => `<li><a href="${esc(s.url)}">${esc(s.name)}</a></li>`).join('')}</ul>`);
const avecSources = (d) => { const S = d.sections; if (!d.sources?.length || S.some((s) => [s.html_fr, s.html_en].some((h) => /<h2[^>]*>\s*Sources/i.test(h || '')))) return S; const i = S.findIndex((s) => s.type === 'footer-cta-band'), k = i < 0 ? S.length : i; return [...S.slice(0, k), desSources(d.sources), ...S.slice(k)]; };
const lecture = (d, S) => withQuickCallHero(S, { silo: d.category, override: { fr: d.callPromise_fr, en: d.callPromise_en } });
const AU_MODELE = new Set(['masthead-bar', 'related-links']), laisses = {}, garde = (s) => { if (!AU_MODELE.has(s.type)) return true; laisses[s.type] = (laisses[s.type] || 0) + 1; return false; };
const gabarit = (modele, ctx) => { const ici = process.cwd(); process.chdir(SITE); try { return resolveTemplate(modele, ctx).filter((i) => i.kind === 'section').map((i) => i.section).filter(garde); } finally { process.chdir(ici); } };
const questions = (l, titre) => (l?.length ? [{ type: 'faq-accordion', h2_fr: titre, items: l.map((x) => ({ q_fr: x.q, a_fr: x.a })) }] : []);
const ROUTES = {
  audits: (d) => d.sections, 'cas-usages': (d) => d.sections, demonstrations: (d) => d.sections, formations: (d) => d.sections,
  services: avecSources, implantations: avecSources, guides: (d) => lecture(d, avecSources(d)), comparatifs: (d) => lecture(d, avecSources(d)), diagnostics: (d) => lecture(d, d.sections),
  lp: (d, e) => (d.gabarit === 'landing' ? gabarit(landingTemplate, landingContext(d, LANGUE, `lp/${e.id}`)) : d.sections),
  secteurs: async (d, e) => (d.sections?.length ? d.sections : gabarit(sectorTemplate, { data: d, lang: LANGUE, slug: d.slug ?? e.id, caseGrid: await sectorCaseGridData(d.slug ?? e.id, LANGUE, d.caseRefs ?? (d.caseRef ? [d.caseRef] : [])) })),
  cases: (d, e) => gabarit(caseStudyTemplate, { data: d, lang: LANGUE, caseNum: '01', slug: e.id, transitionId: e.id, authorSlug: 'simon-beros', relatedCards: [] }),
  blog: (d) => { const E = 'components/templates/EssayTemplate.astro', lis = (c, ids) => (ids || []).map((id) => contenus(c).find((x) => x.id === id)).filter(Boolean), [un, ...reste] = d.body_sections || [];
    const portes = [...lis('cases', d.relatedCases).map((c) => ({ kicker_fr: dit(E, 'Cas client'), title_fr: c.data.title_fr, href: `/cas-clients/${c.id}` })), ...lis('blog', d.relatedPosts).map((c) => ({ kicker_fr: `Blog · ${siloLabel(c.data.category)}`, title_fr: c.data.title_fr, lead_fr: c.data.description_fr, href: `/blog/${c.id}` }))];
    return [{ type: 'hero-split-media', h1_fr: d.h1_fr ?? d.title_fr, lede_fr: d.description_fr, cta_primary: quickCallCta({ silo: d.category, override: { fr: d.callPromise_fr, en: d.callPromise_en } }), illustration: d.heroIllustration },
      ...(un ? [{ ...un, reponse: true }] : []), ...reste, ...(d.sources?.length ? [desSources(d.sources)] : []), ...(portes.length ? [{ type: 'related-cards-band', kicker_fr: dit(E, 'À lire ensuite'), cards: portes }] : []), ...questions(d.faq_fr, dit(E, 'Questions fréquentes'))]; },
  outils: async (d, e) => { const f = `src/data/lead-magnets/${e.id}.ts`;
    if (fs.existsSync(path.join(SITE, f))) { const { data: m } = await charge(f), L = (x) => dit('components/templates/LeadMagnetLanding.astro', x);
      return [{ type: 'hero-split-media', h1_fr: m.title_fr, lede_fr: m.promise_fr, specs: [{ label_fr: L('Format'), value: m.format_fr }, { label_fr: L('E-mail'), value: L('Requis : le fichier') }], cta_primary: { label_fr: L('Recevoir par e-mail'), href: '#recevoir-le-fichier' }, illustration: d.heroIllustration },
        { type: 'lead-capture-band', lead_magnet: m.slug, anchor_id: 'recevoir-le-fichier' }, { type: 'process-steps', h2_fr: L('Ce que contient le fichier'), steps: m.inside_fr.map((x) => ({ title_fr: x.title, body_fr: x.desc })) }, { type: 'decision-list', heading_fr: L('Pour qui'), items: m.forWho_fr.map((x) => ({ label_fr: x })) },
        ...(m.body_fr ? [prose(m.body_fr)] : []), prose(`<h2>${L('Un extrait')}</h2>${m.extract_fr}<p>${L("Ceci n'est qu'un extrait")}</p>`), ...questions(m.faq_fr, L('Questions fréquentes')), auditCtaFinal(L('Le fichier donne la méthode'), L('45 minutes en visio, gratuit'))]; }
    const g = path.join(SITE, `src/pages/ressources/outils/${e.id}.astro`), main = fs.existsSync(g) && fs.readFileSync(g, 'utf8'), ecrit = (k) => main && new RegExp(`\\b${k}: '((?:[^'\\\\]|\\\\.)*)'`).exec(main)?.[1].replace(/\\(.)/g, '$1') || undefined;
    const recevoir = d.captureEmail && e.id in LEAD_MAGNETS ? [{ type: 'lead-capture-band', lead_magnet: e.id, anchor_id: ecrit('anchor_id') ?? 'recevoir-par-email', body_fr: ecrit('body_fr') }] : []; if (main) return recevoir;
    return [{ type: 'hero-split-media', h1_fr: d.title_fr, lede_fr: d.description_fr, cta_primary: quickCallCta(), illustration: d.heroIllustration ?? outilHeroIllustration(e.id) }, ...(d.inputs?.length && d.outputs?.length ? [{ type: 'tool-widget', inputs: d.inputs, outputs: d.outputs }] : []),
      ...recevoir, ...(d.body_sections?.[0] ? [d.body_sections[0]] : []), ...questions(d.faq_fr, dit('components/templates/EssayTemplate.astro', 'Questions fréquentes'))]; },
  authors: (d) => { const A = (x) => dit('components/templates/AuthorPageTemplate.astro', x), [un, ...bio] = d.bio_fr.trim().split(/\n\s*\n/).map((p) => p.replace(/\*\*/g, '')), RESEAUX = { linkedin: 'LinkedIn', x: 'X', github: 'GitHub', website: 'Site', email: 'Email', bluesky: 'Bluesky', mastodon: 'Mastodon' }, puce = (u, l, r = '') => `<li><a href="${esc(u)}">${esc(l)}</a>${r}</li>`;
    return [{ type: 'hero-split-media', h1_fr: d.h1_fr ?? d.title_fr, subtitle_fr: d.role_fr, lede_fr: un, badges: d.expertise.map((x) => ({ label_fr: x })), illustration: { src: d.photo, alt_fr: d.photoAlt_fr } }, auditCtaBand(), ...(d.body_sections || []), prose(bio.map((p) => `<p>${esc(p)}</p>`).join('')), { type: 'pull-quote-block', quote_fr: A('Commencez par la tâche'), cite_fr: A('Simon Beros') },
      { type: 'process-steps', h2_fr: A('Comment je travaille'), steps: [['Audit', 'Je regarde le travail réel'], ['Priorisation', 'Je classe les workflows'], ['Pilote', "Je branche l'IA"], ['Mesure', 'Chaque workflow a sa mesure'], ['Transfert', 'Vos équipes reprennent la main']].map(([a, b]) => ({ title_fr: A(a), body_fr: A(b) })) },
      { type: 'editorial-timeline', title_fr: A('Curriculum'), events: [...d.experience.map((x) => ({ title_fr: x.role_fr, meta_fr: `${x.company} · ${x.year}`, body_fr: x.summary_fr ?? x.company })), ...(d.education || []).map((x) => ({ title_fr: x.degree_fr, meta_fr: /^\d{4}/.test(x.year) ? `${x.institution} · ${x.year}` : x.institution, body_fr: x.details_fr ?? x.institution }))] },
      prose(`<h2>${A('Articles, notes, manifestes')}</h2><p>${A('Un système qui tourne')}</p><ul>${d.publications.map((p) => puce(p.url, p.title, `, ${esc(p.venue)}, ${p.year}`)).join('')}${puce('/ressources', A('Voir toutes les ressources'))}</ul><h2>${A('Suivre')}</h2><ul>${Object.entries(RESEAUX).filter(([k]) => d.social[k]).map(([k, l]) => puce(k === 'email' ? `mailto:${d.social[k]}` : d.social[k], A(l))).join('')}</ul>`),
      { type: 'cta-final', h2_fr: A('Quarante-cinq minutes pour'), cta_primary: { label_fr: AUDIT_BOOKING_LABEL.fr, href: AUDIT_BOOKING_HREF } }]; },
  legal: (d, e) => (d.kind === 'welcome' ? [{ type: 'hero-centered', h1_fr: d.headlineHtml, lede_fr: d.ledeHtml, cta_primary: { label_fr: dit(CS('WelcomeSection'), '← Retour').replace('← ', ''), href: '/' } }, ...(d.nextSteps?.length ? [{ type: 'process-steps', steps: d.nextSteps.map((x) => ({ num: x.num, title_fr: x.title_fr, body_fr: x.body_fr, cta_label: x.ctaLabel, cta_href: x.ctaHref })) }] : [])]
    : [{ type: 'hero-centered', h1_fr: d.headlineHtml, lede_fr: d.ledeHtml, specs: d.revisedAt ? [{ label_fr: dit(CS('TrustLegalSection'), 'Dernière révision'), value: [new Date(d.revisedAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }), d.version].filter(Boolean).join(' · ') }] : [] }, prose(d.sectionsHtml), ...(d.legalFooterFr ? [prose(`<p>${d.legalFooterFr}</p>`)] : []), ...(/showCta=\{false\}/.test(fs.readFileSync(path.join(SITE, `src/pages/${e.id}.astro`), 'utf8')) ? [] : [{ type: 'cta-band', text_fr: dit('components/templates/TrustLegalTemplate.astro', 'Une question sur', d.ctaSubjectFr, CODE.SITE.email), cta: { label_fr: AUDIT_BOOKING_LABEL.fr, href: AUDIT_BOOKING_HREF } }])]),
  testimonials: (d) => [{ type: 'testimonial-block', testimonials: [d] }],
};
export async function servies(e) {
  const r = [];
  for (const s0 of (await ROUTES[e.collection](e.data, e)) ?? []) {
    const s1 = await resolveSectionRefs(s0, LANGUE);
    for (const [k, v] of Object.entries(s0)) if (Array.isArray(v) && s1[k]?.length !== v.length) throw new Error(`${s0.type} : une référence de « ${k} » n'existe plus (${JSON.stringify(v)})`);
    const s = entieres(langue(retirerParagraphes(s1))); if (SEUL_TITRE.has(s.type) && s.kicker) { [, s.num_label, s.h2] = /^(\d+ · )?(.*)$/s.exec(s.kicker); delete s.kicker; }
    if (COMPLETE[s.type]?.(s) !== false) r.push(s);
  }
  return r;
}

const sec = (s, bloc, a = {}) => ({ id: s.anchor || s.anchor_id || '', bloc, h2: titre(s.h2 ?? s.title ?? s.heading), intro: paras(s.lede ?? s.lead ?? s.intro), ...a });
const ps = (...x) => paras(...x).split('\n\n').filter(Boolean).map((p) => ({ p })), partie = (s, ...corps) => ({ id: s.anchor || s.anchor_id || '', bloc: 'partie', h2: titre(s.h2 ?? s.title ?? s.heading), corps: corps.flat().filter((x) => x && Object.values(x).some((v) => (Array.isArray(v) ? v.length : v))) });
const fiche = (l) => l.flatMap((x) => [{ h3: x.t }, x.img && { figure: { img: x.img, alt: x.alt } }, ...x.d.split('\n\n').filter(Boolean).map((p) => ({ p }))]), boutons = (...b) => b.filter(Boolean).map((x) => [lib(x.label), x.href]);
const puis = (b, note) => (note ? [b, { id: '', bloc: 'partie', h2: '', corps: ps(note) }] : b);
const pas = (l) => l.map((x) => ({ t: titre(x.title ?? x.label), d: suite(chapeau(t(x.meta), paras(x.body ?? x.sub ?? x.desc)), lien(x.cta_label, x.cta_href)) }));
const negatif = (x) => /\b(?:ne|n['’])\s?.*\b(?:pas|plus|rien)\b|déconseill|éviter|refus|pièges|passez votre (?:chemin|tour)|passe mon tour|abstenez|passez-vous-en|s['’]interdi|garder hors|ailleurs/i.test(x);
const signes = (second) => (negatif(second) ? ['oui', 'non'] : ['neutre', 'neutre']);
const nomme = (l, signe) => { const x = l.map((y) => /^([^.:[*`]{3,46}) : (.+)$/s.exec(y)); return l.map((y, i) => ({ ...(signe ? { signe } : {}), ...(x.every(Boolean) ? { t: `${x[i][1]} :`, d: x[i][2] } : { d: y }) })); };
const image = (src, alt) => (src ? { img: src, alt: t(alt) } : {}), dessin = (src = '') => { const n = path.basename(src).replace(/(-(paper|ink))?\.\w+$/, ''); return [n, n.replace(/^hero-/, '')].find((x) => DESSINS.has(x)); }, DESSINS = new Set(dessins());

const SANS_PLACE = /<(?:!--|\/?(?:abbr|address|article|aside|audio|button|cite|dd|del|details|dfn|dl|dt|form|h1|header|hr|iframe|input|ins|kbd|main|mark|nav|picture|q|s|samp|script|source|style|summary|svg|time|var|video)\b)[^>]*>?/i;
const enParties = (html, voir) => {
  const x = SANS_PLACE.exec(html); if (x) throw echec('autre', `prose : ${x[0]} n'a pas de place dans une partie`);
  const figures = [], legendes = [], vu = {}; let h = brut(html).replace(/<(section|div|span)\b[^>]*>|<\/(section|div|span)>|<wbr>/gi, (m, o) => (/^(section|div)$/i.test(o || '') ? m.replace(/^<\w+/, '<h2-ancre').replace(/^(?!.*\bid=).*$/s, '') : ''));
  h = h.replace(/<h2-ancre\b[^>]*\bid="([^"]+)"[^>]*>\s*<h2\b(?![^>]*\bid=)/g, '<h2 id="$1"').replace(/<h2-ancre[^>]*>/g, '').replace(/<(\/?)footer\b[^>]*>/g, '<$1p>').replace(/<(\/?)h[4-6]\b/g, '<$1h3');
  h = h.replace(/<figure\b[^>]*>([\s\S]*?)<\/figure>/g, (_, x) => { const l = /<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/.exec(x); if (/<table\b/.test(x)) return x.replace(l?.[0], '').replace(/<table\b[^>]*>/, (y) => (l ? `${y}<caption>${l[1]}</caption>` : y)); const g = (r) => r.exec(x)?.[1] || ''; figures.push({ ...image(g(/<img[^>]*\bsrc="([^"]+)"/), g(/<img[^>]*\balt="([^"]*)"/)), legende: t(g(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/)) }); return `<p>\uE000${figures.length - 1}</p>`; });
  h = h.replace(/<table\b[\s\S]*?<\/table>/g, (x) => { legendes.push(t(/<caption[^>]*>([\s\S]*?)<\/caption>/.exec(x)?.[1])); return x; });
  h = h.replace(/<ul\b[^>]*>(?:(?!<\/ul>)[\s\S])*<pre\b[\s\S]*?<\/ul>/g, (x) => x.replace(/<pre\b[\s\S]*?<\/pre>/g, '</li></ul>$&<ul><li>').replace(/<li>\s*<\/li>/g, '').replace(/<ul>\s*<\/ul>/g, ''));
  for (let a = ''; a !== h;) { a = h; h = h.replace(/(<li\b[^>]*>(?:(?!<\/?li\b)[\s\S])*?)<(ul|ol)\b[^>]*>((?:(?!<\/?(?:ul|ol)\b)[\s\S])*)<\/\2>\s*<\/li>/g, (_, li, k, x) => { voir('une liste dans une liste est passée au premier niveau'); return `${li}</li>${x}`; }); }
  h = h.replace(/(<p\b[^>]*>(?:(?!<\/?(?:p|h[1-6]|[uo]l|li|table|pre|blockquote)\b)[\s\S])*)(?=<(?:p|\/?(?:h[1-6]|[uo]l|li|table|pre|blockquote))\b|$)/g, '$1</p>');
  const B = blocs(h, vu); for (const k of ['hors', 'ignores', 'imbriquees']) if (vu[k]) throw new Error(`prose : ${k}, ${JSON.stringify(vu[k].slice(0, 2))}`);
  const r = [];
  for (const b of B) {
    if (b.h2 !== undefined) { r.push({ id: b.id || '', bloc: 'partie', h2: titre(b.h2), corps: [] }); continue; }
    if (!r.length) r.push({ id: '', bloc: 'partie', h2: '', corps: [] });
    const f = /^\uE000(\d+)$/.exec(b.p || '');
    r.at(-1).corps.push(f ? { figure: figures[f[1]] } : b.code !== undefined ? { code: { fichier: '', langue: '', lignes: b.code.split('\n').map((x) => ({ t: x })) } } : b.table ? { table: { ...b.table, ...(legendes[0] ? { legende: legendes.shift() } : (legendes.shift(), {})) } } : b);
  }
  return r;
};

const ouvre = (s, voir) => {
  const i = s.illustration || (s.media_src ? { src: s.media_src, alt: s.media_alt } : {}), couple = (l = [], a = 'label', b = 'value') => l.map((x) => [t(x[a]), t(x[b])]), etiquettes = [...(s.badges || []), ...(s.tags || []), ...(s.meta_pills || [])].map((x) => t(x.label));
  const faits = [...couple(s.kpis, 'cap', 'num'), ...couple(s.stats), ...couple(s.specs), ...etiquettes], h1 = titre(s.h1);
  if (h1.length < 28 || h1.length > 107) voir(`titre de la page : ${h1.length} signes (28 à 107)`); if (faits.length > 4) voir(`ouverture : ${faits.length} repères, quatre s'affichent`);
  return [{ id: 'heros', bloc: 'heros', h1, lede: chapeau(t(s.subtitle), t(s.lede ?? s.lead)), boutons: boutons(s.cta_primary ?? s.cta, s.cta_secondary), mention: [t(s.cta_sub), t(s.proof), s.founder && chapeau(t(s.founder.name), t(s.founder.line))].filter(Boolean).join(' '), faits, affiche: dessin(i.src), ...image(i.src, i.alt) },
    ...(s.benefits?.length ? [{ bloc: 'cocher', h2: '', liste: s.benefits.map((x) => t(x.label)), signe: 'oui' }] : [])];
};
const aEcrire = (h2, voir) => voir(`titre de la réponse : « ${h2} », à écrire comme une réponse à la requête`);
const reponse = (s, texte, voir) => { const n = nMots(texte.split('\n\n')[0]); if (n < 40 || n > 60) voir(`réponse directe : ${n} mots (40 à 60)`); return { ...sec(s, 'direct'), texte }; };
const tableau = (s, tetes, l, voir, note) => { if (l.length < 2 || l.length > 14 || tetes.length > 8) voir(`tableau « ${titre(s.h2 ?? s.heading)} » : ${tetes.length} colonnes et ${l.length} lignes (8 et 14 au plus)`); return { ...sec(s, 'tableau'), tetes: tetes.map(t), lignes: l.map((x) => x.map(t)), note: paras(note) }; };
const cocher = (s, liste, voir, a = {}) => (liste.length >= 3 && liste.length <= 14 ? { ...sec(s, 'cocher'), liste, signe: 'oui', ...a } : (voir(`« ${titre(s.h2 ?? s.heading)} » : ${liste.length} points, en texte (copie à cocher : 3 à 14)`), partie(s, ps(s.lede), { puces: liste.map((x) => (x.t ? chapeau(x.t, x.d) : x)) }, a.note && ps(a.note))));
const livre = (s, l, voir, note = '') => { const liste = l.map((x) => (x.format?.length > 18 ? { ...x, d: chapeau(x.format, x.d), format: undefined } : x)); if (liste.length < 3 || liste.length > 8) { voir(`« ${titre(s.h2 ?? s.title ?? s.heading)} » : ${l.length} livrables, en texte (chemise : 3 à 8)`); return partie(s, ps(s.lede ?? s.lead ?? s.intro), fiche(l.map((x) => ({ ...x, d: chapeau(x.format, x.d) }))), note && ps(note)); } return puis({ ...sec(s, 'livrables'), liste }, note); };
const coupures = (s, l, voir, note = '') => { if (l.length > 6 || l.some((x) => x.valeur.length > 16)) { voir(`« ${titre(s.h2 ?? s.title)} » : chiffres trop longs ou trop nombreux pour des coupures, en liste`); return partie(s, ps(s.lede), { puces: l.map((x) => chapeau(x.valeur, x.texte)) }, note && { p: note }); } if (l.some((x) => /\d/.test(x.valeur))) voir(`« ${titre(s.h2 ?? s.title)} » : dire d'où viennent les chiffres (source)`); return { ...sec(s, 'chiffres'), liste: l, note }; };
const engage = (s, l, voir) => { if (!s.h2) voir('garanties servies sans titre'); return { ...sec(s, 'garanties'), liste: l.map((x) => ({ t: titre(x.title), d: paras(x.body) })) }; };
const appel = (s, h2, texte, b, mention) => ({ id: s.anchor || '', bloc: 'cloture', h2: titre(h2), texte: paras(texte), boutons: b, mention: t(mention), ...(b.some((x) => x[1] === AUDIT_BOOKING_HREF) ? { minutes: 45 } : b.some((x) => /cal\.com\/.*15min/.test(x[1])) ? { minutes: 15 } : {}) });
const bande = (s) => { const [un, ...reste] = phrases(t(s.text)); return appel(s, un, reste.join(' '), boutons(s.cta)); };
const demande = (s, a) => ({ id: s.anchor || s.anchor_id || '', bloc: 'ressource', h2: titre(s.h2), texte: paras(s.body), contenu: (s.benefits || []).map(t), bouton: lib(s.submit_label), mention: t(s.hint), slug: s.lead_magnet, ...a });

export const TABLE = {
  ...Object.fromEntries(['hero-split-media', 'hero-masthead-card', 'hero-centered', 'hero-conversion-funnel', 'hero-sector', 'hero-case-study'].map((k) => [k, ouvre])),
  'provenance-chip': (s) => ({ dans: 'heros', mention: lien(s.label, s.href) }),
  'author-byline': (s) => ({ dans: 'page', auteur: { nom: t(s.name), role: t(s.role), href: s.profileHref } }),
  'direct-answer': (s, voir) => reponse({ ...s, h2: s.question }, paras(chapeau(t(s.term), t(s.answer))), voir),
  'proof-bar': (s, voir) => { const l = s.metrics.map((m) => ({ valeur: t(m.value), texte: t(m.label) })), suite = s.link_href ? lien(s.link_label, s.link_href) : ''; return s.vers ? { dans: 'direct', legende: titre(s.h2), faits: l.map((x) => [x.texte, x.valeur]), suite } : coupures(s, l, voir, suite); },
  'definition-extract': (s, voir) => { const l = [...(s.pills || []), ...(s.specs || [])].map((x) => t(x.label)), texte = suite(paras(s.statement), lignes(l)); if (s.reponse) { aEcrire(titre(s.h2), voir); return reponse(s, texte, voir); } return { id: '', bloc: 'aparte', ton: 'definition', titre: titre(s.h2), texte }; },
  'editorial-prose': (s, voir) => {
    const P = enParties(s.html, voir), un = P[0] || { corps: [] }; if (s.figures?.length) un.corps.unshift(...s.figures.map((f) => ({ figure: image(f.src, f.alt) })));
    if (s.anchor) { if (un.id && un.id !== s.anchor) voir(`deux ancres pour une section : #${s.anchor} gardée, #${un.id} perdue`); un.id = s.anchor; }
    if (!s.reponse || !un.h2 || un.corps.some((b) => !b.p && !b.puces)) return P;
    aEcrire(un.h2, voir); return [{ ...reponse({ h2: un.h2, anchor: un.id }, suite(...un.corps.map((b) => b.p ?? lignes(b.puces))), voir) }, ...P.slice(1)];
  },
  'media-block': (s, voir) => { voir('vidéo : à poser par le modèle'); return partie(s, { figure: { ...image(s.poster ?? s.src, s.alt), ...(s.poster ? { video: s.src } : {}), legende: t(s.caption) } }); },
  'feature-split-media': (s) => partie(s, s.media_src && { figure: { ...image(s.media_src, s.media_alt), legende: t(s.media_caption) } }, !s.media_src && s.media_caption && { p: t(s.media_caption) }, ps(s.body), { puces: s.points.map((x) => t(x.label)) }, s.cta_href && { p: lien(s.cta_label, s.cta_href) }),
  'logo-marquee': (s, voir) => { const l = s.logos || []; if (!l.length) return partie(s); voir('logos : leurs noms sont en liste, leurs images dans `logos`, à poser par le modèle'); return { ...partie(s, { puces: l.map((x) => lien(x.name, x.href)) }), logos: l.map((x) => ({ img: x.src })) }; },
  'tech-stack-band': (s) => partie(s, ps(s.lead), { puces: s.pills.map((x) => t(x.label)) }),
  'related-links': (s) => partie(s, s.groups.flatMap((g) => [{ h3: titre(g.label) }, { puces: g.links.map((l) => suite(lien(l.label, l.href), t(l.desc)).replace('\n\n', ' : ')) }])),
  'project-estimator': (s, voir) => { voir('estimateur : sur le site, un outil à trois questions ; ici, ses réponses par défaut'); return partie(s, ps(s.lede), s.questions.flatMap((q) => [{ h3: titre(q.q) }, { puces: q.choix.map(t) }]), { h3: titre(s.exemple) }, { p: s.retenu.map(t).join(' · ') }, { puces: s.resultats.map(([a, b]) => chapeau(t(a), t(b))) }, ps(s.notes, s.disclaimer), { p: lien(s.cta.label, s.cta.href) }); },
  'tool-widget': (s, voir) => { voir('outil interactif : ses champs, ses formules et ses résultats sont à câbler par le modèle'); return { id: '', bloc: 'partie', h2: titre(s.hypotheses), corps: [{ puces: s.inputs.map((x) => chapeau(t(x.label), x.options ? x.options.map(t).join(', ') : t([x.depart, x.unit].filter((y) => y !== undefined).join(' ')))) }, { h3: titre(s.resultat) }, { puces: s.outputs.map((x) => [t(x.label), t(x.unit)].filter(Boolean).join(', ')) }, ...ps(s.note), { p: lien(s.cta.label, s.cta.href) }], outil: s.outil }; },
  'editorial-table-block': (s, voir) => tableau(s, s.columns, s.rows, voir, s.caption),
  'comparison-table': (s, voir) => { if (s.rows.some((r) => r.pastilles)) voir('pastilles ◉ et ◦ du tableau : écrites en toutes lettres'); return tableau(s, s.column_headers, s.rows.map((r) => [r.feature, ...r.values]), voir); },
  'data-table': (s, voir) => tableau(s, s.columns.map((c) => c.label), s.rows.map((r) => r.cells.map((c) => c.text)), voir, s.caption),
  'workflow-table': (s, voir) => tableau(s, s.tetes, s.workflows.map((w) => [w.title, w.model, w.gain, w.how]), voir, s.aside),
  'objection-handler': (s, voir) => tableau(s, s.tetes, s.objections.map((o) => [o.objection, o.response]), voir),
  'market-cases': (s, voir) => {
    const cas = s.groups.flatMap((g) => g.cases); if (s.outil) return { ...tableau(s, [s.etiquette_cas, s.outil], cas.map((c) => [chapeau(c.company, c.profile), c.tool]), voir), intro: paras(s.intro, s.notice) };
    return partie(s, ps(s.intro, s.notice), { p: `**${t(s.etiquette_cas)}**` }, cas.flatMap((c) => [{ h3: titre(c.company) }, ...ps(c.profile), { puces: c.faits.map(([a, b]) => chapeau(t(a), t(b))) }, { citation: { texte: t(c.citation[1]), nom: t(c.citation[0]) } }, ...ps(chapeau(...c.limites.map(t))), { p: chapeau(t(c.sources[0]), c.sources.slice(1).map((x) => [lien(x.nom, x.url), x.le].filter(Boolean).join(', ')).join(' ; ')) }, { p: t(c.lu) }]));
  },
  'decision-list': (s, voir) => { const h2 = titre(s.heading); return cocher({ ...s, h2 }, s.items.map((x) => t(x.label)), voir, { signe: negatif(h2) ? 'non' : 'oui' }); },
  'tech-when-dual': (s) => { const [a, b] = signes(titre(s.avoid_title)); return { ...sec(s, 'choisir'), oui: { t: titre(s.use_title), l: nomme(s.use_items.map(t), a) }, non: { t: titre(s.avoid_title), l: nomme(s.avoid_items.map(t), b) }, note: paras(s.aside) }; },
  'versus-competitors': (s, voir) => { if (!s.deux) return tableau(s, ['', ...s.columns.map((c) => c.name)], s.rows.map((r) => [chapeau(t(r.group), t(r.feature)), ...r.values]), voir); const volet = (i, signe) => ({ t: titre(s.columns[i].name), l: s.rows.filter((r) => r.values[i]).map((r) => ({ signe, ...(r.group ? { t: `${t(r.group)} :` } : {}), d: t(r.feature) })) }); const [a, b] = signes(titre(s.columns[1].name)); return { ...sec(s, 'choisir'), oui: volet(0, a), non: volet(1, b) }; },
  'comparison-duo': (s) => ({ ...sec(s, 'avantApres'), avant: { e: t(s.without_label), t: titre(s.without_title), l: s.without_items.map((x) => t(x.text)) }, apres: { e: t(s.with_label), t: titre(s.with_title), l: s.with_items.map((x) => t(x.text)) } }),
  'process-steps': (s) => ({ ...sec(s, 'etapes'), liste: pas(s.steps) }),
  'method-stepline': (s) => puis({ ...sec(s, 'etapes'), liste: pas(s.steps) }, s.duration),
  'method-timeline': (s) => ({ ...sec(s, 'etapes'), liste: pas(s.steps.map((x) => ({ ...x, meta: [x.duration, x.meta].filter(Boolean).join(' · ') }))) }),
  'steps-horizontal': (s) => ({ ...sec(s, 'etapes'), liste: pas(s.steps) }),
  'editorial-timeline': (s) => ({ ...sec(s, 'etapes'), liste: pas(s.events) }),
  'system-flow': (s, voir) => { const liste = pas(s.steps); if (liste.length <= 7 && liste.every((x) => x.d.length <= 135)) return { ...sec(s, 'circuit'), liste, boucle: t(s.loop_label) }; voir(`« ${titre(s.h2)} » : volets trop longs ou trop nombreux pour un circuit, en étapes`); return puis({ ...sec(s, 'etapes'), liste }, s.loop_label); },
  'diagnostic-stages': (s) => ({ ...sec(s, 'niveaux'), liste: s.stages.map((x) => ({ t: titre(x.title), d: paras(x.body), phase: t(x.phase), ...(x.current ? { actuel: true } : {}) })), mot: t(s.stages.find((x) => x.mot)?.mot) }),
  'pricing-cards': (s, voir) => { const C = s.tiers.map((x) => ({ nom: titre(x.name), prix: t(x.price), unite: t(x.period), d: paras(x.description), inclus: x.features.map(t), bouton: x.cta && [lib(x.cta.label), x.cta.href], ...(x.featured ? { forte: true, mot: t(x.mot) } : {}) })); if (C.length <= 4) return { ...sec(s, 'prix'), cartes: C, note: paras(s.footnote) }; voir(`« ${titre(s.h2)} » : ${C.length} cartes de prix, en texte (quatre au plus)`); return partie(s, ps(s.lede), C.flatMap((c) => [...fiche([{ t: c.nom, d: suite(c.mot, chapeau([c.prix, c.unite].filter(Boolean).join(' '), c.d)) }]), c.inclus.length && { puces: c.inclus }, c.bouton && { p: lien(...c.bouton) }]), ps(s.footnote)); },
  'cost-already-paid': (s) => ({ ...sec(s, 'calcul'), annees: s.horizon_years, entrees: s.inputs.map((x) => ({ cle: x.key, t: t(x.label), unite: t(x.unit), genre: x.kind === 'eur' ? 'eur' : 'nombre', min: x.min, max: x.max, pas: x.step ?? 1, valeur: x.value, curseur: x.slider !== false, hypothese: x.hypothesis === true, note: t(x.note), sources: (x.sources || []).map((y) => ({ t: t(y.label), href: y.url, le: y.read_at })) })),
    termes: s.terms.map((x) => ({ t: t(x.label), facteurs: x.factors, fois: x.multiplier })), offre: paras(s.offer), boutons: boutons(s.cta), lien: [lib(s.calculator_label), s.calculator_href], gabarit: Object.fromEntries(Object.entries(s.gabarit).map(([k, v]) => [k, t(v)])) }),
  'deliverables-grid': (s, voir) => livre(s, s.items.map((x) => ({ t: titre(x.title), d: chapeau(t(x.duration), paras(x.body)), format: x.format && casse(x.format), ...image(x.illustration_src, x.illustration_alt) })), voir),
  'feature-grid': (s, voir) => livre(s, s.features.map((x) => ({ t: titre(x.title), d: suite(paras(x.body), x.cta_href && lien(x.cta_label, x.cta_href)) })), voir, s.header_cta_href && lien(s.header_cta_label, s.header_cta_href)),
  'bento-grid': (s, voir) => livre(s, s.cells.map((x) => ({ t: titre(x.title), d: paras(x.body) })), voir),
  'icon-trio': (s, voir) => livre(s, s.items.map((x) => ({ t: titre(x.title), d: paras(x.body) })), voir),
  'service-catalog-list': (s, voir) => livre(s, s.services.map((x) => ({ t: lien(x.title, x.href), d: paras(x.desc), format: t(x.meta) })), voir, s.aside),
  'resource-card-grid': (s, voir) => livre(s, s.resources.map((x) => ({ t: titre(x.title), d: suite(chapeau(t(x.kind), paras(x.desc)), [lien(x.cta_label, x.href), t(x.acces)].filter(Boolean).join(' · ')), format: t(x.format) })), voir),
  'commitments-grid': (s, voir) => engage(s, s.commitments, voir), 'guarantee-block': (s, voir) => engage(s, s.guarantees, voir),
  'trust-badges-band': (s, voir) => cocher(s, s.badges.map((x) => t(x.label)), voir),
  'case-card-grid': (s, voir) => {
    const fin = lien(s.all_label, s.all_href); if (!s.cases.length) return partie(s, ps(casse(s.spec), s.empty_body), fin && { p: fin });
    const C = s.cases.map((c) => ({ ...c, texte: suite(paras(c.impact), chapeau(t(c.stack_label), t(c.stack))) })); for (const c of C) if (!c.media_src) voir(`« ${t(c.client)} » : aucune image de ce cas`);
    if (C.length > 1 || !C[0].media_src) return { ...sec(s, 'cartes'), intro: suite(casse(s.spec), fin), liste: C.map((c) => ({ href: c.href, type: [t(c.sector), t(c.duration)].filter(Boolean).join(', '), titre: titre(c.client), raison: c.texte, ...image(c.media_src, c.media_alt) })) };
    const [c] = C, [chiffre, fait] = [c.duration, c.sector].map(t).filter(Boolean); return { ...sec(s, 'temoin'), intro: casse(s.spec), nom: lien(c.client, c.href), chiffre, fait, texte: c.texte, ...image(c.media_src, c.media_alt), ...(fin ? { lien: [lib(s.all_label), s.all_href] } : {}) };
  },
  'hover-reveal-list': (s) => ({ ...sec(s, 'cartes'), liste: s.items.map((x) => ({ href: x.link_href, type: '', titre: titre(x.label), raison: t(x.meta), ...image(x.media_src, x.media_alt) })) }),
  'case-split': (s, voir) => coupures({ ...s, lede: s.body }, s.results.map((x) => ({ valeur: t(x.value), texte: t(x.label) })), voir, lien(s.cta_label, s.cta_href)),
  'testimonial-block': (s) => (!s.testimonials.length ? partie(s) : s.testimonials.map((x, i) => ({ ...(i ? { bloc: 'avis', h2: '' } : sec(s, 'avis')), texte: t(x.quote), nom: t(x.author), role: [t(x.role), t(x.company)].filter(Boolean).join(', ') }))),
  'key-metric-grid': (s, voir) => coupures(s, s.metrics.map((x) => ({ valeur: t(x.value), texte: t(x.label) })), voir), 'stat-block': (s, voir) => TABLE['key-metric-grid'](s, voir),
  'stats-bento': (s, voir) => coupures(s, s.stats.map((x) => ({ valeur: t(x.value), texte: [t(x.label), t(x.delta)].filter(Boolean).join(' · ') })), voir),
  'metric-shift': (s, voir) => coupures(s, s.shifts.map((x) => ({ valeur: t(x.delta ?? x.after), texte: `${t(x.label)} : ${t(x.before)} → ${x.delta ? t(x.after) : ''}`.replace(/ → $/, '') })), voir),
  'site-showcase': (s) => { const l = s.screens.map((x) => ({ ...image(x.src, x.alt), t: titre(x.caption), d: t(x.addr) })), visite = s.url ? lien(s.url_label, s.url) : ''; return l.length > 1 && l.length < 7 ? { ...sec(s, 'montrer'), intro: suite(paras(s.lede), visite), liste: l } : partie(s, ps(s.lede), l.map((x) => ({ figure: { img: x.img, alt: x.alt, legende: [x.t, x.d].filter(Boolean).join(' · ') } })), visite && { p: visite }); },
  'feature-zigzag': (s, voir) => { const l = s.rows.map((r) => ({ ...image(r.media_src, r.media_alt), t: titre(r.h3), d: paras(r.body), ...(r.points?.length ? { points: r.points.map((x) => t(x.label)) } : {}), ...(r.link_href ? { lien: [lib(r.link_label), r.link_href] } : {}) })); if (l.length > 1 && l.length < 7 && l.every((x) => x.img)) return { ...sec(s, 'montrer'), liste: l }; const nues = l.filter((x) => !x.img).length; voir(`« ${titre(s.h2)} » : ${nues ? `${nues} volet(s) sans image à eux` : `${l.length} volet(s)`}, en texte (vitrine : 2 à 6 images)`); return partie(s, ps(s.lede), l.flatMap((x) => [...fiche([x]), x.points && { puces: x.points }, x.lien && { p: lien(...x.lien) }])); },
  'code-showcase': (s) => ({ ...sec(s, 'code'), fichier: s.label, langue: s.lang_label, lignes: s.lines.map((l) => ({ t: l.text, ...(l.comment ? { note: t(l.comment) } : {}) })) }),
  'eeat-panel': (s) => ({ ...sec(s, 'qui'), texte: suite(chapeau(t(s.auteur.name), t(s.auteur.role)), paras(s.auteur.bio), lignes(s.reperes.map(([a, b]) => chapeau(t(a), t(b)))), paras(s.note), lien(s.profil, s.auteur.href)), garanties: s.engagements.map((x) => x.map(t)), labels: s.labels.map((x) => ({ ...(x.src ? { img: x.src } : {}), alt: t(x.alt), ...(x.scope ? { d: t(x.scope) } : {}), ...(x.href ? { href: x.href } : {}) })) }),
  'pain-severity-list': (s) => ({ ...sec(s, 'coute'), liste: s.items.map((x) => ({ niveau: { critical: 'critique', high: 'eleve', medium: 'modere', low: 'faible' }[x.severity], t: titre(x.title), d: paras(x.desc), remede: t(x.fix) })) }),
  'pain-points': (s, voir) => cocher(s, s.items.map((x) => ({ t: titre(x.title), d: paras(x.body) })), voir, { signe: negatif(titre(s.h2 ?? s.title ?? s.heading)) ? 'non' : 'neutre', note: paras(s.aside) }),
  'problems-grid': (s, voir) => cocher(s, s.problems.map((x) => ({ t: titre(x.title), d: paras(x.body) })), voir, { signe: negatif(titre(s.h2 ?? s.title ?? s.heading)) ? 'non' : 'neutre' }),
  'problem-statement': (s, voir) => (s.stats?.length ? (aEcrire(titre(s.h2), voir), { ...sec(s, 'direct'), texte: paras(s.statement), faits: s.stats.map((x) => [t(x.label), t(x.value)]) }) : { id: '', bloc: 'aparte', ton: 'note', titre: titre(s.h2), texte: paras(s.statement) }),
  'editorial-callout': (s) => { const [, a, b] = /^\*\*(.+?)\*\*\s*(.*)$/s.exec(t(s.body)) || [0, '', t(s.body)]; return { id: '', bloc: 'aparte', ton: s.variant === 'warn' ? 'attention' : 'note', titre: a, texte: paras(b) }; },
  'pull-quote-block': (s) => ({ id: '', bloc: 'aparte', ton: 'note', titre: titre(s.cite), texte: paras(s.quote) }),
  'branded-callout': (s) => ({ id: '', bloc: 'aparte', ton: 'note', titre: titre(s.h2), texte: suite(paras(s.body1, s.body2), s.cta && lien(s.cta.label, s.cta.href)) }),
  'lead-capture-band': (s) => demande(s, { couverture: s.couverture.src ? { titre: titre(s.h2), ...image(s.couverture.src, s.couverture.alt) } : { titre: titre(s.couverture.title), sous: t(s.couverture.meta) } }),
  'newsletter-signup-section': (s) => demande(s, { slug: undefined, couverture: { titre: titre(s.kicker), sous: '' } }),
  'cta-form-inline': (s) => demande(s, { couverture: { titre: titre(s.couverture.title), sous: t(s.couverture.meta) } }),
  'faq-accordion': (s, voir) => { if (s.items.length > 18) voir(`${s.items.length} questions (18 au plus)`); return { ...sec(s, 'questions'), liste: s.items.map((x) => ({ q: titre(x.q), r: paras(x.a) })) }; },
  'related-cards-band': (s, voir) => { if (s.cards.length > 4) voir(`${s.cards.length} pages voisines : quatre s'affichent`); const l = s.cards.filter((c) => titre(c.title).length > 45 || t(c.lead).length > 90).length; if (l) voir(`pages voisines : ${l} titre(s) de plus de 45 signes ou raison(s) de plus de 90, à raccourcir`); return { ...sec(s, 'suite'), portes: s.cards.map((c) => ({ metier: metierDe(c.href), type: t(c.kicker), titre: titre(c.title), raison: t(c.lead), href: c.href })) }; },
  'footer-cta-band': (s) => appel(s, s.h2, s.subtitle, boutons(...s.buttons)), 'cta-final': (s) => appel(s, s.h2, s.body, boutons(s.cta_primary, s.cta_secondary), s.reassurance), 'cta-inline': bande, 'cta-band': bande,
};
const apparie = (S) => { const i = S.findIndex((s) => s.type === 'proof-bar'), d = i < 0 ? 0 : S.find((s) => s.type === 'direct-answer') ?? S.slice(i).find((s) => s.type === 'definition-extract'); if (d) { S[i].vers = true; if (d.type === 'definition-extract') d.reponse = true; } };

const MOTS = /[\p{L}\p{N}]+|[€$%×+=≥≤≈±&]/gu;
const estAdresse = (x, ch) => /(?:href|src|url|poster|photo|img|video|boutons?|lien)$/i.test(ch) && /^(?:[/#]|https?:|mailto:|tel:)\S*$/.test(x);
const BLOC_HTML = new RegExp('</?(?:p|section|div|ul|ol|li|table|thead|tbody|tr|t[dh]|h[1-6]|pre|blockquote|figure|figcaption|caption|footer|br)\\b[^>]*>', 'gi');
const MUETS = new Set(['bloc', 'dans', 'id', 'ton', 'signe', 'niveau', 'cle', 'genre', 'facteurs', 'metier', 'affiche', 'minutes', 'slug', 'outil']);
const met = (r, k, n = 1) => r.set(k, (r.get(k) || 0) + n), adresse = (u) => `→ ${u.replace(/&amp;/g, '&').replace(/\(/g, '%28').replace(/\)/g, '%29')}`;
const clair = (x) => x.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&(?:rsquo|apos);/g, "'").replace(/&hellip;/g, '…').replace(/&amp;/g, '&');
const compte = (x, r, module, ch) => {
  if (estAdresse(x, ch)) return met(r, adresse(x));
  const y = module ? x.replace(/\]\(([^)\s]+)\)/g, (_, u) => (met(r, adresse(u)), ' ')).replace(/\*\*|`/g, '')
    : clair(brut(x).replace(/<(?:a|img)\b[^>]*>/gi, (b) => { for (const [, k, , v] of b.matchAll(/\b(href|src|alt)=(["'])([\s\S]*?)\2/g)) if (k !== 'alt') met(r, adresse(v)); return / alt="([^"]+)"/.exec(b) ? ` ${/ alt="([^"]+)"/.exec(b)[1]} ` : ''; }).replace(BLOC_HTML, ' ').replace(/<\/?[a-z][^>]*>/gi, ''));
  for (const m of y.toLowerCase().match(MOTS) || []) met(r, m);
};
export const releve = (o, { module = false, type = '', tout = false } = {}, r = new Map(), ch = '') => {
  if (typeof o === 'string' || typeof o === 'number') { if (module || tout || passe(type, ch)) compte(String(o), r, module, ch); }
  else if (Array.isArray(o)) for (const x of o) releve(x, { module, type, tout }, r, ch);
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!module || !MUETS.has(k)) releve(v, { module, type, tout }, r, ch ? `${ch}.${k}` : k);
  return r;
};
const moins = (a, b) => [...a].flatMap(([k, n]) => { const d = n - (b.get(k) || 0); return d > 0 ? [d > 1 ? `${k} ×${d}` : k] : []; });
export const preuve = (s, B) => { const m = releve(B, { module: true }); return { perdus: moins(releve(s, { type: s.type }), m), inventes: moins(m, releve(s, { type: s.type, tout: true })) }; };
const echec = (genre, m) => Object.assign(new Error(m), { genre }), inconnu = (type, ou) => echec('type', `type inconnu « ${type} » dans ${ou} : lui donner une ligne dans TABLE`), dixMots = (l) => `${l.slice(0, 10).join(' · ')}${l.length > 10 ? ` et ${l.length - 10} autres` : ''}`;

const DUES = new Set('h1 lede h2 t d titre texte nom role type raison sous alt fichier langue route'.split(' '));
const net = (o) => (Array.isArray(o) ? o.map(net) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).filter(([k, v]) => !(v === undefined || (v === '' && !DUES.has(k)) || (Array.isArray(v) && !v.length))).map(([k, v]) => [k, k === 'lignes' ? v : net(v)])) : o);
export const convertis = (s, { table = TABLE, voir = () => {}, ou = 'une section' } = {}) => {
  if (!Object.hasOwn(table, s.type)) throw inconnu(s.type, ou);
  const B = [table[s.type](s, voir)].flat().map(net), { perdus, inventes } = preuve(s, B);
  if (perdus.length) throw echec('mots', `${s.type} dans ${ou}, mots perdus : ${dixMots(perdus)}`); if (inventes.length) throw echec('mots', `${s.type} dans ${ou}, mots absents du contenu servi : ${dixMots(inventes)}`);
  return B;
};
const LUS = 'title seoTitle h1 description category publishedAt updatedAt revisedAt slug sections body_sections offer_sections sources faq lead_magnet callPromise heroIllustration illustration gabarit relatedCases relatedPosts role bio experience education expertise photo photoAlt publications inputs outputs captureEmail headlineHtml ledeHtml sectionsHtml nextSteps legalFooterFr ctaSubjectFr kind social author company quote approachHeading bottlenecks bottlenecksHeading contextStatement contextStats ctaHeading ctaSubtitle ctaPrimary deliverableCards deliverablesHeading impact metrics phases pullQuote pullQuoteCite resultsHeading shifts showcase stack stackLead client sector duration caseRef caseRefs icp kpis pains methodSteps kicker version';
const NON_AFFICHES = '$schema apiSlug card cluster ctaSubjectEn deliverablesKicker editorialType excerpt featured headings icpSize impactKicker kickerEn kickerFr legalFooterEn ndaProtected provenance readingTime relatedPages seo status tags toc type visible workflowsCible';
const CLES = new Set(`${LUS} ${NON_AFFICHES}`.split(' '));
const PAR_ROUTE = new Map(), routeDe = ({ collection: c, id }) => (id.startsWith('bienvenue-') ? `/${id.replace('-', '/')}` : c in COLLECTION_ROUTE_PREFIX ? `${COLLECTION_ROUTE_PREFIX[c]}${/^(?:hub|index)$/.test(id) ? '' : `/${id}`}` || '/' : '');
const contenuDe = (href = '') => { if (!PAR_ROUTE.size) for (const c of COLLECTIONS) for (const e of contenus(c)) PAR_ROUTE.set(routeDe(e), e); return PAR_ROUTE.get(href.split(/[?#]/)[0]); };
const METIERS = { applications: 'apps', donnees: 'apps', agents: 'agents', web: 'sites', acquisition: 'sites', studio: 'sites', conformite: 'conseil', conseil: 'conseil', formation: 'conseil' };
const themeDe = (e) => e?.data.category ?? (e?.collection === 'formations' ? 'formation' : ''), metier = (e) => METIERS[themeDe(e)] || { formations: 'conseil', outils: 'conseil' }[e?.collection] || 'auto', metierDe = (href) => metier(contenuDe(href));
const MODELES = { audits: 'audit', authors: 'auteur', 'cas-usages': 'cas-usage', cases: 'cas-client', comparatifs: 'comparatif', demonstrations: 'demonstration', diagnostics: 'diagnostic', formations: 'formation', guides: 'guide', implantations: 'implantation', lp: 'landing', outils: 'outil', secteurs: 'secteur' };
const modele = (e) => { const { collection: c, data: d, rel, id } = e; return /^(?:hub|index)$/.test(id) ? `index-${c}` : c === 'blog' ? (d.type === 'actualite' ? 'actualite' : 'billet') : c === 'legal' ? (d.kind === 'welcome' ? 'remerciement' : 'legal') : c !== 'services' ? MODELES[c]
  : hubChildren(routeDe(e)).length || contenus(c).some((x) => x.rel.startsWith(`${rel}/`)) ? 'service-pilier' : rel.includes('/') ? 'sous-service' : 'service-autonome'; };
const jour = (x) => (x ? new Date(x).toISOString().slice(0, 10) : undefined);
const astroDe = (route) => (FICHIERS.get(route) || []).find((x) => x.file.endsWith('.astro'))?.file, constante = (f, k) => { const x = f && new RegExp(`^const ${k} = (.+);$`, 'm').exec(fs.readFileSync(f, 'utf8'))?.[1]; return x === 'AUDIT_PROMISE.meta[lang]' ? AUDIT_PROMISE.meta[LANGUE] : /^(["'`])((?:\\.|(?!\1).)*)\1$/.exec(x || '')?.[2].replace(/\\(.)/g, '$1'); };
const page = async (e, S) => { const d = langue(e.data), c = e.collection, theme = themeDe(e), route = routeDe(e), f = astroDe(route), r = `src/data/lead-magnets/${e.id}.ts`, m = c === 'outils' && fs.existsSync(path.join(SITE, r)) ? langue((await charge(r)).data) : {};
  return { modele: modele(e), collection: c, slug: e.id, route, title: titre(m.seoTitle ?? constante(f, 'title') ?? d.seoTitle ?? (c === 'secteurs' ? d.title.split(':')[0] : d.title)), description: t(m.seoDescription ?? constante(f, 'description') ?? d.description), theme, metier: metier(e), publie: jour(d.publishedAt),
    maj: /^(?:blog|cas-usages)$/.test(c) ? jour(d.updatedAt > d.publishedAt && d.updatedAt) : (route && lastmodFor(route, SITE)) || jour(d.updatedAt ?? d.revisedAt), ressource: S.find((s) => s.lead_magnet)?.lead_magnet ?? d.lead_magnet ?? SILOS[theme]?.leadMagnet, noindex: d.seo?.noindex || c === 'lp' || d.kind === 'welcome' || undefined }; };

const REDIRIGE = (() => { const x = /\n  redirects: \{\n([\s\S]*?)\n  \},\n/.exec(fs.readFileSync(path.join(SITE, 'astro.config.mjs'), 'utf8'))[1].split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n');
  return { ...Object.fromEntries([...x.matchAll(/'(\/[^']*)': (?:'([^']*)'|\{[^}]*destination: '([^']*)')/g)].map(([, a, b, c]) => [a, b ?? c])), ...REDIRECTED_PATHS, ...Object.fromEntries(Object.entries(DEPUBLISHED_SERVICES).map(([a, b]) => [`/services/${a}`, `/services/${b}`])), ...Object.fromEntries([...DEPUBLISHED_DEMONSTRATION_IDS].map((x) => [`/demonstrations/${x}`, '/services/integration-claude'])) }; })();
const redirige = (u) => REDIRIGE[u] ?? Object.entries(REDIRIGE).filter(([a]) => a.endsWith('/[...slug]') && u.startsWith(a.slice(0, -9))).map(([a, b]) => b.replace('[...slug]', u.slice(a.length - 9)))[0];
const FICHIERS = Map.groupBy(listRouteSources(SITE).filter((x) => !x.file.includes('/formations/')), (x) => x.route), fichiersDe = (u) => [...(FICHIERS.get(u) || []).map((x) => x.file), contenuDe(u) && path.join(CONTENU, contenuDe(u).collection, `${contenuDe(u).rel}.json`)].filter(Boolean);
let DONNEES; const fichiersSous = (d) => fs.readdirSync(d, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name));
const porteAncre = (f, a) => (f.endsWith('.json') ? new RegExp(`(?:\\bid=\\\\?["']|"anchor(?:_id)?": ?")${a}["\\\\']`).test(fs.readFileSync(f, 'utf8')) : new RegExp(`["']${a}["']`).test(DONNEES ??= fichiersSous(path.join(SITE, 'src/data')).map((x) => fs.readFileSync(x, 'utf8')).join('\n')));
const adresses = (o, r = new Set(), ch = '') => { if (typeof o === 'string') { if (estAdresse(o, ch)) r.add(o); for (const [, u] of o.matchAll(/\]\(([^)\s]+)\)/g)) r.add(u); } else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) adresses(v, r, Array.isArray(o) ? ch : k); return r; };
const voirAdresses = (M, ancres, voir) => { for (const u of adresses(M)) {
  const [ch, a] = u.replace(/^https:\/\/waimia\.com(?=\/|$)/, '').split('#').map((x) => x.split('?')[0]); if (!/^(?:\/|$)/.test(ch)) continue;
  if (!ch) { if (a && !ancres.has(a)) voir(`ancre absente de la page : #${a}`); continue; }
  const u2 = ch.replace(/(.)\/$/, '$1'), vers = redirige(u2), F = fichiersDe(u2); if (vers) voir(`adresse redirigée : ${u2} → ${vers}`); else if (!F.length && !fs.existsSync(path.join(SITE, 'public', u2)) && !fs.existsSync(path.join(SITE, 'src/pages', `${u2}.ts`))) voir(`adresse sans page : ${u2}`); else if (a && /^[\w-]+$/.test(a) && F.length && !F.some((f) => porteAncre(f, a))) voir(`ancre à vérifier : ${u2}#${a}`);
} };

export async function importe(collection, slug) {
  const e = COLLECTIONS.includes(collection) && contenus(collection).find((x) => x.id === slug || x.rel === slug); if (!e) throw echec('autre', `aucun contenu ${collection}/${slug} dans ${CONTENU}`);
  const ou = `${collection}/${e.rel}`, aVoir = new Set(), voir = (x) => aVoir.add(x);
  if (e.refus) { const x = [...(e.data.sections || []), ...(e.data.body_sections || [])].find((y) => !Object.hasOwn(TABLE, y.type)); throw x ? inconnu(x.type, ou) : echec('autre', `${ou}.json : ${e.refus}`); }
  for (const [k, v] of Object.entries(e.data)) if (v && !(Array.isArray(v) && !v.length) && !CLES.has(k.replace(/_(?:fr|en)$/, ''))) throw echec('type', `champ inconnu « ${k} » dans ${ou} : dire dans LUS ou NON_AFFICHES ce que la page en fait`);
  const S = await servies(e); if (!S.length) throw echec('autre', `${ou} : aucune section servie`); apparie(S); const B = S.flatMap((s) => convertis(s, { voir, ou })), M = B.filter((b) => !b.dans), P = await page(e, S);
  for (const { dans, ...b } of B.filter((x) => x.dans)) {
    if (dans === 'page') { Object.assign(P, b); continue; }
    const c = M.find((x) => x.bloc === dans && !(b.faits && x.faits)); if (!c) throw echec('autre', `${ou} : rien à compléter dans « ${dans} »`);
    if (b.mention) c.mention = [c.mention, b.mention].filter(Boolean).join(' '); if (b.suite) c.texte = suite(c.texte, b.suite); if (b.faits) Object.assign(c, { faits: b.faits, legende: b.legende });
  }
  const pris = new Set(); for (const b of M) { for (const x of [b, ...(b.corps || []).filter((y) => y.h3 !== undefined)]) if (x.id) { if (pris.has(x.id)) { voir(`ancre servie deux fois : #${x.id}`); x.id = ''; } else pris.add(x.id); } }
  for (const b of M) if (!b.id) { const a = ancre((b.h2 || b.titre || b.bloc).replace(/\]\([^)]*\)/g, '')) || b.bloc.toLowerCase(); let n = 1; while (pris.has(n > 1 ? `${a}-${n}` : a)) n++; pris.add(b.id = n > 1 ? `${a}-${n}` : a); }
  const f = astroDe(P.route), ecrits = f ? [...fs.readFileSync(f, 'utf8').matchAll(/import (\w+) from '[^']*ui\/organisms\//g)].map((x) => x[1]) : []; if (ecrits.length) voir(`page écrite en partie hors du contenu, à reprendre à la main : ${ecrits.join(', ')} (${path.relative(SITE, f)})`);
  const vers = redirige(P.route); if (vers) voir(`page non servie : ${P.route} mène à ${vers}`); if (!P.route) voir("ce contenu n'a pas de page à lui"); else if (!M.some((b) => b.bloc === 'heros')) voir("aucune ouverture dans le contenu : le site l'écrit dans un composant");
  if (e.data.sources?.length && !M.some((b) => /\bsources\b/i.test(b.h2))) voir(`${e.data.sources.length} source(s) dans le contenu, que la page n'affiche pas`);
  const codes = new Set(JSON.stringify(M).match(/&(?:#\w+|[a-z]\w*);/gi)); if (codes.size) voir(`signe resté en code : ${[...codes].join(' ')}`);
  const h = M.find((b) => b.bloc === 'heros'), i = e.data.heroIllustration; P.affiche = h ? h.affiche : dessin(i?.src); if (!h && i) P.illustration = image(i.src, i[`alt_${LANGUE}`]); voirAdresses(M, pris, voir);
  const servi = new Map(); for (const s of S) for (const [k, n] of releve(s, { type: s.type })) met(servi, k, n);
  const perdus = moins(servi, releve([M, P.auteur], { module: true })); if (perdus.length) throw echec('mots', `${ou}, mots perdus à l'assemblage : ${dixMots(perdus)}`);
  return { page: net(P), sections: M.map(({ id, bloc, h2, ...r }) => ({ id, bloc, ...(h2 === undefined ? {} : { h2 }), ...r })), aVoir: [...aVoir], servies: S };
}

const js = (o, n = 2) => {
  if (typeof o === 'string') return /['\n\\]/.test(o) ? JSON.stringify(o) : `'${o}'`; if (!o || typeof o !== 'object') return String(o);
  const p = ' '.repeat(n), l = Array.isArray(o) ? o.map((x) => js(x, n + 2)) : Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => `${/^[a-zA-Z]\w*$/.test(k) ? k : JSON.stringify(k)}: ${js(v, n + 2)}`), [a, b] = Array.isArray(o) ? ['[', ']'] : ['{ ', ' }'], c = `${a}${l.join(', ')}${b}`;
  return c.length < 160 && !c.includes('\n') ? c : `${a.trim()}\n${l.map((x) => `${p}${x}`).join(',\n')},\n${' '.repeat(n - 2)}${b.trim()}`;
};
export const module = ({ page, sections, aVoir }) => `// ${page.route || `${page.collection}/${page.slug}`} : importé tel quel par bin/importe.mjs. Corriger le contenu servi, pas ce fichier : le prochain import l'écrase.\n${aVoir.map((x) => `// À VOIR · ${x}\n`).join('')}export default ${js({ page, sections, aVoir })};\n`;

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
