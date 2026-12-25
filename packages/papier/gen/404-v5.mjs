import fs from 'node:fs'; import path from 'node:path'; import { dc } from '../bin/dc.mjs'; import { textes, lire } from '../kit-v15/textes.mjs'; import { P } from '../kit-v15/couleurs.mjs'; import { TEINTES } from '../kit-v15/teintes.mjs'; import { cssBase, jsAncres } from '../kit-v15/base.mjs';
import { entete, cssEntete5, jsEntete5 } from '../kit-v15/entete5.mjs'; import { pied, cssPied5, jsPied5 } from '../kit-v15/pied5.mjs'; import { cssSansEntete } from './scenes/nav5-monter.mjs';
import { cssRegistre, onglets, griffes, traces } from './scenes/perdue5-registre.mjs'; import { chat5, cssChat5 } from './scenes/perdue5-chat.mjs'; import { champ, index, cssRecherche } from './scenes/perdue5-recherche.mjs'; import { tiroir, pages, vues, cssTiroir } from './scenes/perdue5-tiroir.mjs'; import { jsPerdue } from './scenes/perdue5-jeu.mjs'; import { perdus } from './scenes/adapte15.mjs';
const V2 = path.dirname(path.dirname(new URL(import.meta.url).pathname)), T = await textes('404'), M = T.message, C = T.chercher, R = T.repartir;
const EX = 'waimia.com/serivces', DIT = '(exemple)';
const adresse = `<p class="ad" aria-hidden="true" data-t="${EX}" data-ex="${DIT}">${EX}<small>${DIT}</small></p>`;
const h1 = M.h1.replace(/^(Cette page) (n’existe pas) (.+)$/, '<span class="li">$1</span> <span class="li">$2 <span class="li-m">$3</span></span>');
const h2 = R.h2.replace(/^(Trois pages) (pour.repartir)$/, '<span>$1</span> <span>$2</span>');
if (h1 === M.h1 || h2 === R.h2) throw new Error('le H1 ou le dernier H2 a changé : revoir leurs lignes');
const corps = `<div class="page pe">${entete({ sur: 'hero' })}<main id="contenu" tabindex="-1">
<div class="t5"><div class="la5" aria-hidden="true"></div>${traces}
<section class="ha" data-cle="message" aria-labelledby="t-404"><div class="ha-o" aria-hidden="true"></div><div class="ha-f" aria-hidden="true">${griffes}${adresse}</div><span class="ha-c" aria-hidden="true"></span><div class="ha-t texte-haut"><p class="su">${M.surtitre}</p><h1 class="titre" id="t-404">${h1}</h1><p class="re">${M.reponse}</p></div>${onglets(M.chemins)}</section>
<section class="ba" id="chercher" data-cle="chercher" aria-labelledby="t-chercher"><div class="pa" aria-hidden="true"><div class="pa-o"></div><div class="pa-l"></div><div class="pa-f">${adresse}</div></div><span class="sc sc-1" aria-hidden="true"></span><span class="sc sc-2" aria-hidden="true"></span>
<div class="ba-g"><h2 class="titre" id="t-chercher">${C.h2}</h2>${champ(C.champ)}</div><div class="ba-d"><ul class="rp" aria-label="Réponses"></ul><p class="lg">${M.legende}</p><div class="bo" aria-hidden="true">${chat5()}</div></div>${index()}</section>
${tiroir(C.types, C.tout)}</div>
<section class="re5" data-cle="repartir" aria-labelledby="t-repartir"><h2 class="titre" id="t-repartir">${h2}</h2>${pages(R.pages, vues)}</section>
</main>${pied({ toits: true })}</div>`;
const css = `body{margin:0}
.page{${P.vars};--m5-vert:${TEINTES.conseil.jour.fond}}
${cssSansEntete(cssBase, cssEntete5)}
${cssRegistre}
${cssChat5}
${cssRecherche}
${cssTiroir}
.ba-g{position:relative;z-index:3}.page .ba h2{font-size:clamp(32px,3.100vw,45px);line-height:1.05;text-wrap:balance}.ba-d{position:relative;min-height:366px}.rp{position:relative;z-index:3}
.ba{--cw:clamp(560px,41.700vw,680px)}.bo{position:absolute;z-index:4;left:calc(100% - var(--cw)*.387);top:calc(195px - var(--cw)*.6875);width:var(--cw);pointer-events:none}.h5{width:100%;filter:drop-shadow(-11px 14px 0 var(--om))}.h5-p{pointer-events:visiblePainted}
.page .lg{position:absolute;z-index:3;left:calc(100% - 176px);top:231px;font-weight:600;font-size:18px}.t5[data-trouve] .lg{visibility:hidden}
.h5:hover .h5-yeux,.t5[data-cherche]:not([data-trouve]) .h5-yeux{visibility:hidden}.h5:hover .h5-dort,.t5[data-cherche]:not([data-trouve]) .h5-dort{visibility:visible}
@media (max-width:1100px){.ba{--cw:clamp(290px,85vw,560px)}.ba-d{min-height:calc(var(--cw)*.450);margin-top:22px}.bo{z-index:2;left:auto;right:-14px;top:calc(var(--cw)*-.275)}.page .lg{left:0;top:calc(var(--cw)*.350)}.page .ba h2{font-size:clamp(28px,7.850vw,46px)}}@media (max-width:900px){.page .lg{display:none}}
${cssPied5}`;
const ancres = jsAncres(), nav = jsEntete5() + jsPied5(), js = `${ancres.includes(nav) ? '' : nav}${ancres}${jsPerdue()}`;
for (const [r, quoi] of [[/\u2014/, 'tiret cadratin'], [/<(i|em)\b/, 'balise italique'], [/undefined|NaN/, 'valeur manquante']]) if (r.test(corps)) throw new Error(`404 : ${quoi}, ${corps.slice(Math.max(0, corps.search(r) - 60), corps.search(r) + 30)}`);

// Pour le site : la page assemblée et ce qu'elle aurait perdu. Elle a sa propre feuille, plus légère que celle des autres pages, et ne passe donc pas par ecrire()
export const auSite = async () => ({ page: { titre: T.page.title, css: [css], corps, script: js }, absents: perdus({ sections: (await lire('404')).sections }, { corps })[0] });

// Lancé seul : la maquette, ordinateur et téléphone
if (process.argv[1] === import.meta.filename) {
  const D = process.env.DOSSIER || path.join(V2, 'pages/404-v5/project'); fs.mkdirSync(D, { recursive: true });
  const sorties = process.env.SORTIES ? JSON.parse(process.env.SORTIES) : [{ nom: 'Page404V5', m: 0, h: 900 }, { nom: 'Page404V5Mobile', m: 1, h: 844 }];
  for (const o of sorties) {
    const f = path.join(D, `${o.nom}.dc.html`); let h = dc({ titre: T.page.title, liens: [P.police], css: `${css}${o.haut ? `\n.page{margin-top:-${o.haut}px}` : ''}`, corps, w: o.m ? 390 : 1440, h: o.h, classe: `class Component extends DCLogic { componentDidMount(){${js}} renderVals(){ return {}; } }` });
    if (process.env.IMAGES) { const m = JSON.parse(process.env.IMAGES); h = h.replace(/\/_blob\/[\w-]+/g, (x) => { if (!m[x]) throw new Error('image absente du canevas : ' + x); return m[x]; }); }
    fs.writeFileSync(f, h); console.log(`${o.nom}.dc.html ${Math.round(fs.statSync(f).size / 1024)} Ko, script ${Buffer.byteLength(js)} octets`);
  }
}
