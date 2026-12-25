import { barrePleine } from './nav.mjs'; import fs from 'node:fs'; import path from 'node:path'; import { dc } from '../bin/dc.mjs';
import { cssBase, jsAncres } from './base.mjs'; import { P } from './couleurs.mjs'; import { cssHeros } from './heros.mjs'; import { cssBlocs } from './blocs-css.mjs'; import { cssChat } from './scenes/chat.mjs'; import { cssPied } from './pied.mjs'; import { cssPassages } from './passages.mjs'; import { cssPapeterie, jsPapeterie } from './papeterie.mjs'; import { lier, cssLiaisons, jsLiaisons } from './liaisons.mjs'; import { feuille as laFeuille, feuilleLigne, cssFeuille, jsFeuille } from './feuille.mjs';
const V2 = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const marque = (html, k) => { for (const t of ['<section', '<footer', '<div']) { const i = html.indexOf(t); if (i >= 0) return `${html.slice(0, i + t.length)} data-cle="${k}"${html.slice(i + t.length)}`; } return html; };
export function compose({ titre, css = '', sections, classe = '', script = [], feuille = null }, choix = Object.keys(sections)) {
  const inconnues = choix.filter((k) => !(k in sections)); if (inconnues.length) throw new Error('section inconnue : ' + inconnues);
  const rendu = choix.map((k) => sections[k]).join(''), papeterie = /class="(?:(?:dp|cl|ch|cp|pi|ac|eg|ls|bf|rp|ml|tz|fa)-boite|cs|ch|ni|pb|av|cq|ge)[ "]/.test(rendu), copie = rendu.includes('data-copier=');
  const styles = [`body{margin:0}\n.page{${P.vars}}\n${cssBase}\n${cssLiaisons}\n${cssHeros}\n${cssBlocs}\n${cssPassages}\n${papeterie ? cssPapeterie : ''}\n${feuille ? cssFeuille : ''}\n${cssChat}`, `${css}${barrePleine(css)}`, cssPied], corps = `<div class="page${classe ? ` ${classe}` : ''}">${lier(choix.map((k) => marque(sections[k], k)).join('\n')).replace('<div class="menu-plus">', (x) => x + (feuille ? feuilleLigne('Votre feuille') : ''))}${feuille ? laFeuille() : ''}</div>`;
  const interdits = [[/\u2014/, 'tiret cadratin'], [/<(i|em)\b/, 'balise italique']];
  for (const [r, quoi] of interdits) if (r.test(corps)) throw new Error(`${quoi} dans la page : ${corps.slice(Math.max(0, corps.search(r) - 60), corps.search(r) + 30)}`);
  return { titre, css: styles, corps, script: [jsAncres(), ...(corps.includes('class="lie"') ? [jsLiaisons()] : []), ...(copie ? [jsPapeterie()] : []), ...(feuille ? [jsFeuille(feuille)] : []), ...script].join('') };
}
let recoit = null;
export const versLeSite = (f) => { recoit = f; };
export const dire = (...x) => { if (!recoit) console.log(...x); };
export function ecrire({ modele, version, nom, contenu, absents = [], ...page }) {
  if (recoit) { recoit({ modele, contenu, absents, page: compose({ ...page, feuille: null }) }); return true; }
  const { titre, css, corps, script } = compose(page, process.env.SECTIONS ? process.env.SECTIONS.split(',') : undefined), tout = css.join('\n');
  const D = process.env.DOSSIER || path.join(V2, `pages/${modele}-v${version}/project`); fs.mkdirSync(D, { recursive: true });
  const base = `${nom}V${version}`, sorties = process.env.SORTIES ? JSON.parse(process.env.SORTIES) : [{ nom: base, m: 0, h: 900 }, { nom: `${base}Mobile`, m: 1, h: 844 }];
  for (const o of sorties) {
    let h = dc({ titre, liens: [P.police], css: `${tout}${o.haut ? `\n.page{margin-top:-${o.haut}px}` : ''}`, corps, w: o.m ? 390 : 1440, h: o.h, classe: `class Component extends DCLogic { componentDidMount(){${script}} renderVals(){ return {}; } }` });
    if (process.env.IMAGES) { const m = JSON.parse(process.env.IMAGES); h = h.replace(/\/_blob\/[\w-]+/g, (x) => { if (!m[x]) throw new Error('image absente du canevas : ' + x); return m[x]; }).replace(/(["'(])(\/(?:images\/cases|logos)\/[\w./-]+)/g, (x, q, u) => { if (!m[u]) throw new Error('image absente du canevas : ' + u); return q + m[u]; }); }
    const f = path.join(D, `${o.nom}.dc.html`); fs.writeFileSync(f, h); console.log(`${path.basename(f)} ${Math.round(fs.statSync(f).size / 1024)} Ko`);
  }
}
