/**
 * Contrôle quotidien de robots.txt en production (tâche S13 du pack SEO/GEO, chap. 26.2).
 *
 * Pourquoi : la Search Console a relevé trois épisodes d'échec de robots.txt (10/10, 06/11, 09/11).
 * Quand Google ne peut pas lire robots.txt, il suspend l'exploration du site. Ce contrôle le voit
 * le jour même au lieu de l'apprendre dans les statistiques d'exploration, des semaines plus tard.
 *
 * Ce qu'il vérifie, avec l'agent utilisateur d'un navigateur puis celui de Googlebot (un pare-feu
 * peut traiter les deux différemment, S14) :
 *   - réponse 200, en text/plain, sans redirection vers une autre adresse ;
 *   - le groupe `User-agent: *` existe et aucune règle `Disallow: /` ne ferme tout le site ;
 *   - `Allow: /` et la ligne `Sitemap:` du sitemap principal sont présents.
 *
 * Aucune écriture : le script lit, imprime et sort en 1 au premier problème. L'alerte est l'échec
 * du workflow `.github/workflows/robots-watch.yml` (notification GitHub), à reporter dans le
 * journal SEO par la session qui le constate.
 *
 * Usage : node scripts/seo-routine/robots-check.mjs [--url=https://waimia.com/robots.txt]
 */
import { SITEMAP_URL } from './config.mjs';

export const ROBOTS_URL = 'https://waimia.com/robots.txt';
export const USER_AGENTS = {
  navigateur: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  googlebot: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
};

/** Problèmes de contenu d'un robots.txt (liste vide si conforme). */
export function assessRobots(text, { sitemapUrl = SITEMAP_URL } = {}) {
  const problems = [];
  const lines = text.split(/\r?\n/).map((l) => l.replace(/#.*$/, '').trim()).filter(Boolean);
  if (!lines.some((l) => /^user-agent:\s*\*$/i.test(l))) problems.push('groupe « User-agent: * » absent');
  if (lines.some((l) => /^disallow:\s*\/\s*$/i.test(l))) problems.push('« Disallow: / » ferme tout le site');
  if (!lines.some((l) => /^allow:\s*\/\s*$/i.test(l))) problems.push('« Allow: / » absent');
  if (!lines.some((l) => l.toLowerCase() === `sitemap: ${sitemapUrl}`.toLowerCase())) problems.push(`ligne « Sitemap: ${sitemapUrl} » absente`);
  return problems;
}

/** Lit robots.txt avec chaque agent utilisateur et rend { ok, results }. */
export async function checkRobots({ url = ROBOTS_URL, fetchImpl = fetch, sitemapUrl = SITEMAP_URL, timeoutMs = 15000 } = {}) {
  const results = [];
  for (const [name, ua] of Object.entries(USER_AGENTS)) {
    const problems = [];
    let status = null;
    try {
      const res = await fetchImpl(url, { headers: { 'user-agent': ua }, redirect: 'manual', signal: AbortSignal.timeout(timeoutMs) });
      status = res.status;
      const type = res.headers.get('content-type') || '';
      if (res.status !== 200) problems.push(`statut HTTP ${res.status}${res.headers.get('location') ? ` vers ${res.headers.get('location')}` : ''}`);
      else {
        if (!/^text\/plain/i.test(type)) problems.push(`type « ${type || 'absent'} » au lieu de text/plain`);
        problems.push(...assessRobots(await res.text(), { sitemapUrl }));
      }
    } catch (err) {
      problems.push(`lecture impossible : ${err?.name === 'TimeoutError' ? `pas de réponse en ${timeoutMs / 1000} s` : err?.message || String(err)}`);
    }
    results.push({ agent: name, status, problems });
  }
  return { ok: results.every((r) => r.problems.length === 0), results };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const url = process.argv.find((a) => a.startsWith('--url='))?.slice(6) ?? ROBOTS_URL;
  const { ok, results } = await checkRobots({ url });
  for (const r of results) {
    console.log(`${r.problems.length ? 'ÉCHEC' : 'ok   '}  ${r.agent.padEnd(10)} ${r.status ?? '-'}  ${url}`);
    for (const p of r.problems) console.log(`       - ${p}`);
  }
  process.exit(ok ? 0 : 1);
}
