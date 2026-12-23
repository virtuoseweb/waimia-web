/**
 * Rend un composant .astro de src/ sans build (tests) : le composant et ceux qu'il importe sont
 * compilés par le compilateur d'Astro, puis rendus par son conteneur.
 *   const Formulaire = await importerAstro('components/sections/ContactForm.astro');
 *   const { window } = new JSDOM(await rendre(Formulaire, props), { runScripts: 'dangerously' });
 * jsdom (dépendance de @4hse/astro-llms-txt) exécute les scripts `is:inline` ; un script traité
 * par Vite n'est pas dans le HTML rendu.
 */
import './_src-hooks.mjs';
import { createRequire, registerHooks } from 'node:module';
import { readFileSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { experimental_AstroContainer } from 'astro/container';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const depuis = (paquet) => createRequire(realpathSync(join(ROOT, 'node_modules', paquet, 'package.json')));
const { transform } = depuis('astro')('@astrojs/compiler');
export const { JSDOM, VirtualConsole } = depuis('@4hse/astro-llms-txt')('jsdom');

const compiles = new Map();
async function compiler(filename) {
  const url = pathToFileURL(filename).href;
  if (compiles.has(url)) return;
  const source = readFileSync(filename, 'utf8');
  compiles.set(url, (await transform(source, { filename, compact: true, internalURL: 'astro/compiler-runtime', resolvePath: async (s) => s })).code);
  for (const [, importe] of source.matchAll(/^import .* from '(\.[^']+\.astro)';$/gm)) await compiler(resolve(dirname(filename), importe));
}
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true };
    return compiles.has(url) ? { format: 'module-typescript', source: compiles.get(url), shortCircuit: true } : nextLoad(url, context);
  },
});

/** Le composant par défaut de `src/<chemin>`. */
export async function importerAstro(chemin) {
  const filename = join(ROOT, 'src', chemin);
  await compiler(filename);
  return (await import(pathToFileURL(filename).href)).default;
}

const conteneur = await experimental_AstroContainer.create();
/** `url` : adresse de la page, pour un composant qui lit Astro.url. */
export const rendre = (Composant, props = {}, url) => conteneur.renderToString(Composant, { props, ...(url ? { request: new Request(url) } : {}) });
