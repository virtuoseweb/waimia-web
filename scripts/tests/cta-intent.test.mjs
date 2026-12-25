/**
 * cta-intent : choix de l'intention et cibles des blocs du milieu et de la fin d'un billet.
 * Lancer : node --test scripts/tests/cta-intent.test.mjs (sans build)
 * Toute cible doit se résoudre vers une page qui existe (src/pages ou src/content), par la logique
 * de route (slug du contenu, pas nom de fichier : un service peut être rangé dans un sous-dossier).
 */
import './_src-hooks.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const mod = await import(pathToFileURL(join(ROOT, 'src/lib/cta-intent.ts')).href);
const { CTA_INTENTS, defaultCtaIntent, resolveCtaIntent, planCta } = mod;

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** slugs publiés d'une collection : champ `slug` du JSON, sinon nom du fichier (ids du loader glob). */
function slugsOf(collection) {
  const dir = join(ROOT, 'src/content', collection);
  if (!existsSync(dir)) return new Set();
  return new Set(
    walk(dir)
      .filter((f) => f.endsWith('.json'))
      .map((f) => JSON.parse(readFileSync(f, 'utf8')).slug ?? f.split('/').pop().replace(/\.json$/, '')),
  );
}

const COLLECTION_OF = {
  services: slugsOf('services'),
  formations: slugsOf('formations'),
  outils: slugsOf('outils'),
  diagnostics: slugsOf('diagnostics'),
  guides: slugsOf('guides'),
};

/** Une URL interne existe si une page statique ou une entrée de contenu la sert. */
function exists(href) {
  const path = href.split('?')[0].replace(/\/$/, '') || '/';
  if (existsSync(join(ROOT, 'src/pages', `${path}.astro`)) || existsSync(join(ROOT, 'src/pages', path, 'index.astro'))) return true;
  if (path === '/formations') return existsSync(join(ROOT, 'src/content/formations/index.json'));
  const [, section, slug, ...rest] = path.split('/');
  if (rest.length > 0) return false;
  if (section === 'services') return COLLECTION_OF.services.has(slug);
  if (section === 'formations') return COLLECTION_OF.formations.has(slug);
  if (section === 'ressources') return false;
  return false;
}
function existsRessource(href) {
  if (exists(href)) return true;
  const m = href.match(/^\/ressources\/(outils|diagnostics|guides)\/([a-z0-9-]+)$/);
  return Boolean(m) && COLLECTION_OF[m[1]].has(m[2]);
}
const ok = (href) => existsRessource(href);

const blog = readdirSync(join(ROOT, 'src/content/blog'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => {
    const d = JSON.parse(readFileSync(join(ROOT, 'src/content/blog', f), 'utf8'));
    return { collection: 'blog', id: d.slug ?? f.replace(/\.json$/, ''), category: d.category, type: d.type, cta_intent: d.cta_intent, lead_magnet: d.lead_magnet };
  });

test('défaut : règle écrite dans l’en-tête du module', () => {
  const t = (input, want) => assert.equal(defaultCtaIntent({ collection: 'blog', ...input }), want, JSON.stringify(input));
  t({ id: 'claude-meetings-pme', category: 'claude', type: 'actualite' }, 'formation');
  t({ id: 'formation-ia-rh-pme', category: 'formation', type: 'post' }, 'formation');
  t({ id: 'n8n-c-est-quoi', category: 'automatisation', type: 'post' }, 'n8n');
  t({ id: 'agent-ia-gratuit', category: 'agents', type: 'post' }, 'prestataire'); // tag n8n sans slug n8n
  t({ id: 'claude-pro-vs-team', category: 'claude', type: 'post' }, 'outil');
  t({ id: 'refonte-site', category: 'web', type: 'post' }, 'projet-dev');
  t({ id: 'ai-act-pme', category: 'conformite', type: 'post' }, 'comprendre');
  assert.equal(defaultCtaIntent({ collection: 'comparatifs', id: 'x', category: 'agents' }), 'outil');
  assert.equal(resolveCtaIntent({ collection: 'blog', id: 'n8n-c-est-quoi', category: 'automatisation', cta_intent: 'comprendre' }), 'comprendre');
});

test('chaque intention donne une fin et des lignes qui existent', () => {
  const base = { collection: 'blog', id: 'x', category: 'claude', lead_magnet: 'guide-achat-claude-pme' };
  for (const intent of CTA_INTENTS) {
    for (const category of ['claude', 'web', 'automatisation', 'formation', 'conseil']) {
      const plan = planCta({ ...base, category, cta_intent: intent });
      assert.equal(plan.intent, intent);
      assert.ok(ok(plan.end.href.split('?')[0]) || plan.end.href.startsWith('/contact'), `fin ${intent}/${category} : ${plan.end.href}`);
      for (const row of plan.rows) assert.ok(ok(row.href), `ligne ${intent}/${category} : ${row.href}`);
    }
  }
});

test('chaque billet : toutes les cibles existent, /contact porte une offre connue', () => {
  assert.ok(blog.length >= 126); // la routine SEO en ajoute chaque semaine
  const seen = {};
  for (const b of blog) {
    const plan = planCta(b);
    seen[plan.intent] = (seen[plan.intent] ?? 0) + 1;
    for (const href of [plan.end.href, ...plan.rows.map((r) => r.href)]) {
      assert.ok(ok(href.split('?')[0]), `${b.id} (${plan.intent}) : ${href}`);
    }
    if (plan.end.href.startsWith('/contact')) assert.match(plan.end.href, /^\/contact\?offer=(audit-ia-pme&intent=audit|formation-(claude|formations)&intent=formation)$/);
  }
  for (const intent of CTA_INTENTS) assert.ok(seen[intent] > 0, `aucun billet en intention ${intent}`);
  console.log('répartition des billets :', JSON.stringify(seen));
});

test('S104 : les actualités Claude portent « Finançable selon votre OPCO » et /formations/claude', () => {
  const news = blog.filter((b) => b.category === 'claude' && b.type === 'actualite');
  assert.ok(news.length >= 9);
  for (const b of news) {
    const plan = planCta(b);
    assert.equal(plan.intent, 'formation', b.id);
    const row = plan.rows.find((r) => r.href === '/formations/claude');
    assert.ok(row && row.label_fr.includes('Finançable selon votre OPCO'), b.id);
    assert.ok(plan.end.text_fr.includes('Finançable selon votre OPCO'), b.id);
    assert.equal(plan.end.href, '/contact?offer=formation-claude&intent=formation');
  }
  // un billet Claude qui n'est pas une actualité n'est pas concerné
  const post = planCta({ collection: 'blog', id: 'claude-pro-vs-team', category: 'claude', type: 'post' });
  assert.ok(!post.rows.some((r) => r.href === '/formations/claude'));
});

test('outil : la ressource porte la fin, sans seconde mention au milieu ; sans ressource, audit', () => {
  const withLead = planCta({ collection: 'blog', id: 'a', category: 'claude', type: 'post', lead_magnet: 'guide-achat-claude-pme' });
  assert.equal(withLead.intent, 'outil');
  assert.equal(withLead.end.href, '/ressources/outils/guide-achat-claude-pme');
  assert.ok(!withLead.rows.some((r) => r.kind === 'ressource'));
  const without = planCta({ collection: 'blog', id: 'a', category: 'claude', type: 'post' });
  assert.match(without.end.href, /^\/contact\?offer=audit-ia-pme/);
});

test('typographie : pas de tiret cadratin, espace insécable avant les deux-points', () => {
  for (const b of blog) {
    const plan = planCta(b);
    // le texte d'audit vient de siloCtaText (taxonomies.ts, inchangé) : hors périmètre de ce lot
    const own = plan.end.href.startsWith('/contact?offer=audit') ? [] : [plan.end.text_fr];
    const all = [...own, plan.end.label_fr, ...plan.rows.map((r) => r.label_fr)].join('\n');
    assert.ok(!all.includes('—'), b.id);
    assert.ok(!/[^  ] :/.test(all), `${b.id} : espace sécable avant « : »`);
  }
});
