// aussi.mjs : « Sur le même sujet ». Le maillage du site (src/lib/internal-mesh.ts) calcule, page par page, celles qu'il faut lier : le service
// et le guide pilier du thème, les métiers, les cas, et ce qui manque de liens entrants. On le pose en texte, juste avant l'appel final :
// le titre à gauche, les liens à droite, comme les sources. Un lien déjà donné plus haut dans la page n'est pas répété, sauf dans un guide pilier, dont c'est le sommaire.
import { riche } from './kit-v15/textes.mjs';

const COURANT = 'Sur le même sujet';
// la dernière section de premier rang : l'appel final, quel que soit le modèle
function derniere(corps) {
  const debut = corps.indexOf('<main'), fin = corps.lastIndexOf('</main>'); let rang = 0, place = -1;
  for (const m of corps.slice(0, fin).matchAll(/<section\b|<\/section>/g)) {
    if (m.index < debut) continue;
    if (m[0] === '</section>') rang--; else if (rang++ === 0) place = m.index;
  }
  return place;
}

// Une page de service, de métier ou de ville dit quand elle a été revue, et par qui : lecteurs et moteurs le cherchent. Un article le dit déjà sous son titre
const JOUR = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const signature = (maj) => `<p class="aussi-maj">Page mise à jour le <time datetime="${maj}">${JOUR.format(new Date(`${maj}T00:00:00Z`)).replace(/^1 /, '1er ')}</time> par <a rel="author" href="/equipe/simon-beros">Simon Beros</a>, ingénieur en systèmes&nbsp;IA.</p>`;

export function poseAussi(page, maillage, maj) {
  const place = derniere(page.corps); if (place < 0) return page;
  const avant = page.corps.slice(0, place), main = page.corps.slice(page.corps.indexOf('<main'), page.corps.lastIndexOf('</main>'));
  const dit = new Set([...main.matchAll(/\shref="(\/[^"#?]*)/g)].map(([, u]) => u)), tous = maillage?.h2_fr !== COURANT, groupes = [], date = maj && !/<time\b/.test(main) ? signature(maj) : '';
  for (const g of maillage?.groups ?? []) {
    const liens = g.links.filter((l) => tous || !dit.has(l.href)), nom = g.label_fr.replace(/ \(suite\)$/, ''), meme = groupes.find((x) => x.nom === nom);
    liens.forEach((l) => dit.add(l.href));
    if (meme) meme.liens.push(...liens); else if (liens.length) groupes.push({ nom, liens });
  }
  if (!groupes.length) {
    // sans lien à donner, la date clôt la dernière section du contenu : chez un métier, chaque section est une page de livre, une de plus se verrait
    const fin = avant.trimEnd(); if (!date || !fin.endsWith('</section>')) return page;
    return { ...page, corps: `${fin.slice(0, -'</section>'.length)}${date}</section>${page.corps.slice(place)}`, css: page.css + CSS_DATE };
  }
  const voisine = [...avant.matchAll(/<section\b[^>]*class="([^"]*)"/g)].at(-1)?.[1] || '', fond = /\bs-papier\b/.test(voisine) ? 's-pale' : 's-papier';
  // un contenu qui a déjà sa partie « Pour aller plus loin » : le bloc prend l'autre titre, deux parties ne portent pas le même nom
  const nus = (x) => x.replace(/<[^>]+>|&nbsp;|[^\p{L}]/gu, '').toLowerCase(), pris = [...main.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(([, x]) => nus(x));
  const titre = maillage.h2_fr && !pris.includes(nus(maillage.h2_fr)) ? maillage.h2_fr : COURANT;
  // les cas clients suivent un tube, dans la marge, d'un bout à l'autre de la page
  const tube = page.corps.includes('<span class="cc-tv ') ? '<span class="cc-tv " aria-hidden="true"></span>' : '';
  const bloc = `<section class="s ${fond} aussi${tube ? ' cc-dec' : ''}" aria-labelledby="t-aussi">${tube}<div><h2 class="titre" id="t-aussi">${riche(titre)}</h2>${date}</div><div class="aussi-g" role="navigation" aria-labelledby="t-aussi">${groupes.map((g) => `<div><h3>${riche(g.nom)}</h3><ul>${g.liens.map((l) => `<li><a href="${l.href}"><span>${riche(l.label_fr)}</span></a></li>`).join('')}</ul></div>`).join('')}</div></section>`;
  return { ...page, corps: avant + bloc + page.corps.slice(place), css: page.css + CSS };
}

const CSS_DATE = '.page .aussi-maj{grid-column:1/-1;margin:clamp(40px,7vh,72px) 0 0;max-width:none;font-size:16px;line-height:1.5;color:var(--t2)}.aussi-maj a{color:inherit;text-decoration:underline;text-underline-offset:4px}.page .gl-s>.aussi-maj,.page .gl-s>.aussi-maj a{color:var(--pale)}@media (max-width:900px){.page .gl-s>.aussi-maj{margin-inline:20px}}';
const CSS = `
.page .aussi{padding-block:clamp(48px,8vh,84px)}.aussi h2{font-size:clamp(27px,2.7vw,40px)}${CSS_DATE}.page .aussi .aussi-maj{margin-top:16px;max-width:24em}
.aussi-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,264px),1fr));gap:34px clamp(28px,3.2vw,56px)}
.aussi h3{margin:0;padding-bottom:10px;border-bottom:3px solid var(--encre);font-size:18px;font-weight:800;line-height:1.3;color:var(--encre)}
.aussi ul{list-style:none;margin:0;padding:0}.aussi li{margin:0;border-bottom:1px solid var(--trait)}
.aussi li a{display:flex;align-items:baseline;min-height:46px;box-sizing:border-box;padding:11px 0 10px;font-size:17px;font-weight:600;line-height:1.35;color:var(--lien);text-decoration:none}
.aussi li a::before{content:"";flex:none;width:9px;height:9px;margin-right:-9px;background:var(--encre);transform:scaleX(0);transform-origin:0 50%}
.aussi li a:is(:hover,:focus-visible){color:var(--encre)}.aussi li a:is(:hover,:focus-visible) span{transform:translateX(18px)}.aussi li a:is(:hover,:focus-visible)::before{transform:none}
.aussi li a:focus-visible{outline:3px solid var(--encre);outline-offset:-3px}
@media (min-width:1001px){.aussi{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1fr);gap:0 clamp(44px,5.5vw,96px);align-items:start}}
@media (max-width:1000px){.aussi-g{margin-top:24px}}
@media (prefers-reduced-motion:no-preference){.aussi li a span,.aussi li a::before{transition:transform .22s cubic-bezier(.3,.7,.2,1)}}`;
