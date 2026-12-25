// site.mjs : ce que le site donne au générateur avant sa première page. Il n'y a pas d'autre porte : la liste des pages se calcule depuis les contenus du jour,
// les dessins récents se mesurent, puis seulement les modèles se chargent (plusieurs rangent cette liste à leur chargement).
//   const papier = await ouvre({ SITE, contenus, CODE, aimant, computeReadingTime, illustrations, sharp, relance })
//   const { contenu, page } = await papier.page('secteurs', 'batiment')      un contenu de src/content
//   const { contenu, page } = await papier.unique('index-secteurs')          une page qui n'existe qu'une fois
import { COLLECTIONS, convertisseur } from './bin/convertisseur.mjs';
import { catalogue } from './bin/catalogue.mjs';
import { remplace } from './donnees/catalogue.mjs';
import { donne } from './donnees/code.mjs';
import { complete } from './donnees/cadrages.mjs';
import { poseAussi } from './aussi.mjs';
import { intentionDe, marque, poseAudit, poseFin, suitesDe } from './suites.mjs';
import { pose } from './donnees/du-site.mjs';
export { COLLECTIONS };

// Une ancre écrite à la main dans un titre reste sur la page : Google en montre, d'autres pages y mènent. Le générateur donne ses propres
// ancres aux parties ; celle du contenu, quand elle diffère, se pose dans le titre qui porte les mêmes mots.
const lettres = (h) => h.replace(/<[^>]+>/g, '').replace(/&(?:nbsp|#160|#8239);/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase();
function* titresDe(o, cle = '') {
  if (typeof o === 'string') { if (o.includes('<h')) for (const [, id, mots] of o.matchAll(/<h[2-6]\b[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h[2-6]>/g)) yield [id, lettres(mots)]; }
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!k.endsWith('_en')) yield* titresDe(v, k);
}
export function gardeAncres(donnees, page) {
  const la = new Set([...page.corps.matchAll(/\sid="([^"]+)"/g)].map(([, x]) => x)), manquent = new Map();
  for (const [id, mots] of titresDe(donnees)) if (!la.has(id) && mots) manquent.set(mots, [...(manquent.get(mots) || []), id]);
  if (!manquent.size) return page;
  const corps = page.corps.replace(/(<(h[1-6]|summary)\b[^>]*>)([\s\S]*?)(?=<\/\2>)/g, (tout, ouvre_, _, dedans) => {
    const ids = manquent.get(lettres(dedans)); if (!ids) return tout;
    manquent.delete(lettres(dedans)); return `${ouvre_}${ids.map((id) => `<span class="anc" id="${id}"></span>`).join('')}${dedans}`;
  });
  return { ...page, corps, css: `${page.css}.anc{scroll-margin-top:96px}` };
}

// deux listes gardent le bloc que le maillage du site leur donnait : des lectures et des cas vers les services qui en répondent
const LISTES = { 'index-blog': 'meshForBlogHub', 'index-cas-clients': 'meshForCasClientsHub' };

// les pages qui portent leur date de mise à jour et leur auteur avant l'appel final
const REVUES = new Set(['services', 'formations', 'cas-usages', 'cases', 'implantations', 'secteurs', 'demonstrations']);

export async function ouvre({ SITE, contenus, CODE, aimant, computeReadingTime, illustrations, sharp, relance = false }) {
  donne(CODE);
  const { importe, redirige } = convertisseur({ SITE, contenus, CODE, aimant });
  pose({ SITE, contenus, CODE, importe }); // les pages uniques dont le texte vit dans src/
  remplace(await catalogue({ contenus, importe, redirige, computeReadingTime, illustrations }));
  await complete(sharp);
  const { rend, rendUnique, DESSINEES } = await import('./rend.mjs');
  const { LEAD_MAGNETS, LEAD_CAPTURE_COPY } = CODE;
  const ressources = Object.fromEntries(Object.entries(LEAD_MAGNETS).map(([slug, r]) => [slug, { bouton: LEAD_CAPTURE_COPY[slug].fr.submit, fichier: Boolean(r.attachments?.length) }]));
  return {
    importe,
    async unique(nom) {
      const { contenu, page } = await rendUnique(nom, { ressources, relance });
      return { contenu, page: LISTES[nom] ? poseAussi(page, CODE[LISTES[nom]]()) : page };
    },
    async page(collection, slug) {
      const contenu = await importe(collection, slug), seule = DESSINEES[contenu.page.route];
      // sans relance à trois jours, la page « document envoyé » n'en annonce pas
      const dessinee = seule === 'remerciement-ressource' && !relance ? 'remerciement-ressource-seule' : seule;
      const donnees = contenus(collection).find((e) => e.id === slug)?.data;
      const intention = collection === 'blog' ? intentionDe(CODE, slug, donnees) : null;
      if (dessinee) {
        const sien = await rendUnique(dessinee, { ressources, relance, dates: contenu.page });
        const suites = suitesDe({ CODE, contenus, collection, slug, donnees, intention, corps: sien.page.corps }), maillage = CODE.meshForPath(contenu.page.route);
        const finie = poseAussi(sien.page, maillage || suites.length ? { ...maillage, groups: [...suites, ...(maillage?.groups ?? [])] } : null, REVUES.has(collection) && !sien.signee && contenu.page.maj);
        // un article dessiné propose aussi l'audit gratuit ; un billet reçoit le second bouton de son intention et la mesure de ses clics
        if (['blog', 'guides', 'comparatifs'].includes(collection)) finie.corps = poseAudit(finie.corps);
        return { dessinee, contenu: { ...contenu, sections: sien.contenu.sections }, page: intention ? { ...finie, corps: marque(poseFin(finie.corps, intention.bouton), intention.intent) } : finie };
      }
      const page = gardeAncres(donnees, await rend(contenu.page.modele, contenu, donnees, { ressources, relance, fin: intention?.bouton }));
      const suites = suitesDe({ CODE, contenus, collection, slug, donnees, intention, corps: page.corps }), maillage = CODE.meshForPath(contenu.page.route);
      const finie = poseAussi(page, { ...maillage, groups: [...suites, ...(maillage?.groups ?? [])] }, REVUES.has(collection) && contenu.page.maj);
      return { contenu, page: intention ? { ...finie, corps: marque(finie.corps, intention.intent) } : finie };
    },
  };
}
