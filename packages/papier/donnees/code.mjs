// code.mjs : ce que le site sait et que les textes citent (prix, adresses, agenda). site.mjs le donne avant la première page, comme la liste des pages :
// un prix ou une adresse ne s'écrit qu'une fois, dans src/data ou src/site.config.ts.
//   const { SITE, HOURLY_RATE_EUR } = await duSite();   puis `${euros(HOURLY_RATE_EUR)} HT de l'heure`
// Une page montée seule (rendre.mjs) va lire ces fichiers elle-même : il lui faut Node 22.18 ou plus récent.
let code;
export const donne = (x) => { code = x; };
export const duSite = async () => (code ??= Object.assign({}, ...await Promise.all(['data/pricing.ts', 'data/conversion.ts', 'site.config.ts'].map((f) => import(new URL(`../../../src/${f}`, import.meta.url).href)))));
/** « 2 000 € », avec des espaces ordinaires : typo() (kit-v15/textes.mjs) les rend insécables, comme dans le reste du texte. */
export const euros = (n) => `${String(n).replace(/\B(?=(\d{3})+$)/g, ' ')} €`;
