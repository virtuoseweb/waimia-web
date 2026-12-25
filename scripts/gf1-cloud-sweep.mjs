#!/usr/bin/env node
/**
 * gf1-cloud-sweep.mjs · Sweep GF-1 (preuve visuelle empirique) sur les pages publiques du build.
 *
 * Les pages balayées sont lues dans le sitemap du build (`<dist>/sitemap-<n>.xml`) : uniquement
 * des URL publiques, indexables et canoniques. Le balayage visait les /preview/<type> du
 * catalogue de sections, retirés avec l'outillage de design le 12/12/2026.
 *
 * Peut tourner en session CLOUD (claude.ai/code) où le download Playwright est bloqué : un
 * chromium PRÉ-INSTALLÉ dans /opt/pw-browsers est alors utilisé via `executablePath`.
 *
 * Workflow :
 *   1. `pnpm build`            → dist/client + sitemap-<n>.xml
 *   2. serveur HTTP local      → `node scripts/serve-dist.mjs --root dist/client`
 *   3. `node scripts/gf1-cloud-sweep.mjs --base http://localhost:4321 --dist dist/client`
 *
 * Pour CHAQUE page du sitemap :
 *   · navigation vers le chemin de la page
 *   · première section de <main> rendue avec hauteur > 0 (above-fold)
 *   · heading principal : opacity ≠ 0 ET transform neutre (none / pas de translate géant)
 *   · CTA visible dans le viewport initial (si présent) : opacity ≠ 0
 *   · 0 erreur console / pageerror
 *   · screenshot above-fold (1440x900) sauvegardé
 *
 * Sortie : JSON parsable (stdout) + PNG par page (--out) + exit code (0 = tous PASS).
 * Par défaut les captures vont sous `docs/visual-audit/previews/` ; override via `--out`.
 */
import { promises as fs } from 'node:fs';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Chemins des pages publiques listées par les sitemaps d'un build (`sitemap-<n>.xml`, hors
 * index). Lève une erreur si le dossier ou les sitemaps manquent, ou si aucune URL n'est
 * trouvée : un 0/0 PASS serait un faux vert.
 */
export function listPublicPaths(distDir) {
  if (!existsSync(distDir)) {
    throw new Error(`build introuvable (${distDir}) : lancer \`pnpm build\` d'abord.`);
  }
  const files = readdirSync(distDir).filter((f) => /^sitemap-\d+\.xml$/.test(f)).sort();
  if (files.length === 0) throw new Error(`aucun sitemap-<n>.xml sous ${distDir} : rien à balayer.`);
  const paths = new Set();
  for (const f of files) {
    const xml = readFileSync(join(distDir, f), 'utf8');
    for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
      paths.add(new URL(m[1]).pathname.replace(/\/+$/, '') || '/');
    }
  }
  if (paths.size === 0) throw new Error(`aucune URL dans les sitemaps de ${distDir} : rien à balayer.`);
  return [...paths].sort();
}

/** Nom de fichier de capture d'un chemin de page (`/` → `index`, `/a/b` → `a__b`). */
export function shotName(pathname) {
  return pathname === '/' ? 'index' : pathname.replace(/^\//, '').replace(/\//g, '__');
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) await main();

async function main() {
const { chromium } = await import('@playwright/test');

// ─── CLI args ──────────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const args = {};
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith('--')) {
    const key = argv[i].slice(2);
    const val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : 'true';
    args[key] = val;
    if (val !== 'true') i++;
  }
}

const BASE = (args.base || 'http://localhost:4321').replace(/\/$/, '');
const OUT = resolve(args.out || 'docs/visual-audit/previews');
const DIST = resolve(args.dist || 'dist/client');
const TIMEOUT = parseInt(args.timeout || '20000', 10);
const VIEWPORT = { width: 1440, height: 900 };

// Header(s) custom, ex. bypass de la Vercel Deployment Protection en CI :
//   --header "x-vercel-protection-bypass: <secret>" --header "x-vercel-set-bypass-cookie: true"
// Répétable. Sert à atteindre une preview Vercel protégée depuis un runner réseau-ouvert.
const extraHTTPHeaders = {};
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--header' && argv[i + 1]) {
    const idx = argv[i + 1].indexOf(':');
    if (idx > 0) extraHTTPHeaders[argv[i + 1].slice(0, idx).trim()] = argv[i + 1].slice(idx + 1).trim();
  }
}

// Auto-détection du chromium pré-installé (cloud) ou bundle local.
function findChromium() {
  if (process.env.PW_CHROME && existsSync(process.env.PW_CHROME)) return process.env.PW_CHROME;
  const roots = ['/opt/pw-browsers'];
  for (const root of roots) {
    if (!existsSync(root)) continue;
    const dir = readdirSync(root).find((d) => /^chromium-\d+$/.test(d));
    if (dir) {
      const exe = join(root, dir, 'chrome-linux', 'chrome');
      if (existsSync(exe)) return exe;
    }
  }
  return undefined; // laisse Playwright résoudre son bundle par défaut
}

await fs.mkdir(OUT, { recursive: true });
const pages = listPublicPaths(DIST);
const executablePath = findChromium();

const browser = await chromium.launch({
  headless: true,
  executablePath,
  args: ['--no-sandbox', '--disable-gpu'],
});

const results = [];
for (const pathname of pages) {
  const url = `${BASE}${pathname}`;
  const ctx = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
    ...(Object.keys(extraHTTPHeaders).length ? { extraHTTPHeaders } : {}),
  });
  const page = await ctx.newPage();
  // JS errors (réels) vs ressources 4xx (ressources absentes du serveur local, ex. scripts
  // d'analytics servis par Vercel seulement). On distingue.
  const jsErrors = [];
  const resource4xx = [];
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const t = m.text();
    if (/Failed to load resource/i.test(t)) return; // capté via 'response' ci-dessous
    jsErrors.push(t);
  });
  page.on('pageerror', (e) => jsErrors.push(String(e)));
  page.on('response', (resp) => { if (resp.status() >= 400) resource4xx.push(`${resp.status()} ${resp.url()}`); });

  const r = { path: pathname, url };
  try {
    const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: TIMEOUT });
    r.status = resp?.status() ?? null;
    await page.waitForTimeout(500);

    const probe = await page.evaluate(() => {
      const norm = (t) => !t || t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)';
      const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const inView = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0; };
      // Première section de <main> (le header et le lien d'évitement précèdent <main>).
      const main = document.querySelector('main');
      // Une réserve de dessins (<svg> de symboles, sans taille) peut la précéder : ce n'est pas une section.
      const section = (main && [...main.children].find((e) => !(e instanceof SVGElement))) || main || document.body.firstElementChild;
      const secRect = section ? section.getBoundingClientRect() : { height: 0 };
      // Heading principal : 1er h1 de <main>, sinon h1/h2 ou classe headline connue.
      const scope = main || document;
      const head = scope.querySelector('h1') || scope.querySelector('.hero-headline, [class*="-h1"], [class*="headline"], h2');
      // Élément de contenu principal : heading SINON 1er élément porteur de texte du viewport initial.
      let primary = head && vis(head) ? head : null;
      if (!primary) {
        const sels = ['[class*="cta"]', 'a', 'button', 'p', '[class*="label"]',
          '[class*="value"]', '[class*="metric"]', '[class*="title"]', 'span', 'div'];
        for (const s of sels) {
          for (const el of scope.querySelectorAll(s)) {
            if (inView(el) && (el.textContent || '').trim().length > 1) { primary = el; break; }
          }
          if (primary) break;
        }
      }
      const pCS = primary ? getComputedStyle(primary) : null;
      // CTA : 1er candidat de <main> dans le viewport initial (un .reveal plus bas est à opacity 0
      // tant qu'il n'est pas atteint : ce n'est pas un défaut).
      const cta = [...scope.querySelectorAll('a[class*="cta"], a[class*="btn"], button, .pill-cta, .terminal-cta, [class*="cta-"]')].find(inView) || null;
      const ctaCS = cta ? getComputedStyle(cta) : null;
      return {
        sectionHeight: Math.round(secRect.height),
        headingPresent: !!(head && vis(head)),
        primaryFound: !!primary,
        primaryText: primary ? (primary.textContent || '').trim().slice(0, 60) : null,
        primaryOpacity: pCS ? pCS.opacity : null,
        primaryTransform: pCS ? pCS.transform : null,
        primaryTransformOk: pCS ? norm(pCS.transform) : null,
        hasVisibleText: (document.body.innerText || '').trim().length > 0,
        ctaFound: !!cta,
        ctaOpacity: ctaCS ? ctaCS.opacity : null,
      };
    });
    Object.assign(r, probe);
    r.jsErrors = jsErrors;
    r.resource4xx = resource4xx; // warnings (serveur local), non bloquants

    const shot = join(OUT, `${shotName(pathname)}.png`);
    await page.screenshot({ path: shot, fullPage: false });
    r.screenshot = shot;

    // Verdict GF-1 par page : la page rend-elle du contenu visible above-fold,
    // opacity≠0 + transform neutre, sans erreur JS ?
    const fails = [];
    if (r.status !== 200) fails.push(`status=${r.status}`);
    if (r.sectionHeight <= 0) fails.push('section hauteur 0 (pas above-fold)');
    if (!r.hasVisibleText) fails.push('aucun texte visible');
    if (!r.primaryFound) fails.push('aucun élément de contenu visible');
    else {
      if (r.primaryOpacity !== null && parseFloat(r.primaryOpacity) === 0) fails.push('contenu opacity=0');
      if (r.primaryTransformOk === false) fails.push(`contenu transform=${r.primaryTransform}`);
    }
    if (r.ctaFound && r.ctaOpacity !== null && parseFloat(r.ctaOpacity) === 0) fails.push('cta opacity=0');
    if (jsErrors.length) fails.push(`${jsErrors.length} erreur JS`);
    r.pass = fails.length === 0;
    r.fails = fails;
    r.warnings = resource4xx.length ? [`${resource4xx.length} ressource(s) 4xx (serveur local)`] : [];
  } catch (e) {
    r.pass = false;
    r.fails = [`exception: ${e.message}`];
  } finally {
    await ctx.close();
  }
  results.push(r);
  const warn = r.warnings && r.warnings.length ? `  ⚠️ ${r.warnings.join('; ')}` : '';
  process.stderr.write(`${r.pass ? '✅' : '❌'} ${pathname}${r.pass ? '' : ' → ' + r.fails.join('; ')}${warn}\n`);
}

await browser.close();

const passed = results.filter((r) => r.pass).length;
const summary = {
  capturedAt: new Date().toISOString(),
  base: BASE,
  executablePath: executablePath || '(playwright bundle default)',
  total: results.length,
  passed,
  failed: results.length - passed,
  outDir: OUT,
  results,
};
await fs.writeFile(join(OUT, 'summary.json'), JSON.stringify(summary, null, 2));
console.log(JSON.stringify({ ...summary, results: undefined }, null, 2));
process.stderr.write(`\n→ ${passed}/${results.length} PASS · screenshots+summary: ${OUT}\n`);
process.exit(passed === results.length ? 0 : 1);
}
