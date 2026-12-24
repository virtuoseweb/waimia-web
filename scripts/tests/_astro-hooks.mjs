/**
 * Rend un composant .astro de src/ sans build (tests) : le composant et ceux qu'il importe sont
 * compilés par le compilateur d'Astro, puis rendus par son conteneur.
 *   const Formulaire = await importerAstro('components/sections/ContactForm.astro');
 *   const { window } = new JSDOM(await rendre(Formulaire, props), { runScripts: 'dangerously' });
 * jsdom (dépendance de @4hse/astro-llms-txt) exécute les scripts `is:inline` ; un script traité
 * par Vite n'est pas dans le HTML rendu. Une page entière se rend aussi, gabarit et mise en page
 * compris : seuls les modules de VIRTUELS sont remplacés.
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
  const { code } = await transform(source, { filename, compact: true, internalURL: 'astro/compiler-runtime', resolvePath: async (s) => s });
  compiles.set(url, code.replaceAll('import.meta.env', 'process.env'));
  for (const [, importe] of source.matchAll(/^import .* from '(\.[^']+\.astro)';$/gm)) await compiler(resolve(dirname(filename), importe));
}
// Modules qu'Astro ou un paquet fournit à la construction. `astro:content` lit les vrais JSON pour une
// entrée et rend des listes vides ; routeur, balises meta et mesure d'audience ne rendent rien.
const vide = (nom) => `import { createComponent } from 'astro/compiler-runtime'; const Vide = createComponent(() => ''); export { Vide as ${nom} };`;
const VIRTUELS = {
  'astro:content': `import { readFileSync } from 'node:fs';
    export const getEntry = async (collection, id) => ({ id, collection, data: JSON.parse(readFileSync(\`${ROOT}/src/content/\${collection}/\${id}.json\`, 'utf8')) });
    export const getCollection = async () => [];`,
  'astro:transitions': vide('ClientRouter'),
  'astro-seo': vide('SEO'),
  '@vercel/analytics/astro': vide('default'),
};
const virtuel = (nom) => `${import.meta.url}?${nom}`;
registerHooks({
  resolve: (nom, context, nextResolve) => (nom in VIRTUELS ? { url: virtuel(nom), format: 'module', shortCircuit: true } : nextResolve(nom, context)),
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true };
    if (url.endsWith('.tsx')) return { format: 'module', source: 'export default () => null;', shortCircuit: true };
    const nom = Object.keys(VIRTUELS).find((n) => url === virtuel(n));
    if (nom) return { format: 'module', source: VIRTUELS[nom], shortCircuit: true };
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
/** `url` : adresse de la page, pour un composant qui lit Astro.url ; `slots` : HTML par nom. */
export const rendre = (Composant, props = {}, url, slots = {}) => conteneur.renderToString(Composant, { props, slots, ...(url ? { request: new Request(url) } : {}) });
