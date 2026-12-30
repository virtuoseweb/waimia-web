import { teinte } from '../../kit-v15/teintes.mjs';
import { F, T, n, GENS, cycliste, debout, petiteRoue, mainDe } from './formation15-gens.mjs'; import { paves, portail, lanterne, ombre, tuiles, briques } from './formation15-cour.mjs'; import { titreChaux, images } from './formation15-ouverture.mjs';

const piece = (c, vb, dedans) => `<svg class="ve-p ${c}" viewBox="${vb}" aria-hidden="true" focusable="false">${dedans}</svg>`;
const plaque = { petites: 0, plaque: 4 };
const equipe = [['chef', { cadre: 'ecole', c: 'vi', ...plaque }], ['compta', { cadre: 'droit', c: 'b76', ...plaque }], ['elle', { ...plaque, c: 'b76' }]];
const rond = (x, y, r) => petiteRoue(x, y, r, 0);
export const caisse = () => `${ombre(66, 2, 96, 9)}${rond(34, -84, 21)}${rond(72, -92, 23)}${rond(112, -82, 21)}${rond(52, -66, 20)}${rond(94, -68, 21)}${F('b64', 'M0 -66H142L136 0H6Z')}${F('b76', 'M-6 -74H148V-56H-6Z')}${T('b45', 'M4 -36H138M5 -14H137', 3)}${F('b45', 'M56 -48H86V-40H56Z')}`;
export const range = () => `${ombre(-36, 2, 90, 9)}${debout(GENS.lui, { b: [-58, -138], p: 24, tour: 8, air: 'souris', pa: [-34, 0], pr: [-82, 0], ma: { m: [34, -170], genre: 'tient', a: 40 }, mr: { m: [-2, -150], genre: 'ouverte', a: 30 }, dessus: '' })}${rond(50, -150, 22)}`;
const lointainNuit = () => `${F('c1', 'M-1000 100V58H-40L30 26L100 58H188V40H300L352 14L404 40H520V100ZM1010 100V62H1092L1150 30L1208 62H1300V44H1420L1500 8L1580 44H2440V100Z')}${F('de', 'M46 62H60V80H46ZM330 50H344V68H330ZM1144 62H1158V80H1144ZM1494 40H1508V58H1494ZM366 50H380V68H366Z')}`;
const solNuit = (trou) => `${paves({ trou, fin: .6 })}`;
const trou = (x, y, R, H) => (y - H > 640 && x - R > 560 && x + R < 1240) || (y < 612 && x > 1030 && x < 1360);

const pris = (html, re) => (re.exec(html) || [])[1] || '';
export function laFin(html) {
  const id = pris(html, /<section[^>]* id="([^"]+)"/), h2 = pris(html, /<h2[^>]*>([\s\S]*?)<\/h2>/), dedans = pris(html, /<div class="clo-texte">([\s\S]*?)<\/div><div class="clo-fig">/).replace(/^<h2[\s\S]*?<\/h2>/, ''), nav = pris(html, /(<nav class="r-nav"[\s\S]*?<\/nav>)/);
  if (!id || !dedans) return html; const t = titreChaux(h2, { H: 232, Hm: 176, coule: 24 });
  const voisines = nav ? nav.replace(/<nav class="r-nav"/, '<nav class="ve-nav"').replace(/<ul class="r-rue"[^>]*>/, '<ul>').replace(/<li[^>]*>/g, '<li>').replace(/<a class="r-a"/g, '<a class="ve-na"').replace(/<span class="r-(?:toit|lettre)"[^>]*><\/span>/g, '').replace(/<svg class="r-timbre"[\s\S]*?<\/svg>/g, '').replace(/<span class="r-bas"[\s\S]*?<\/span><\/span><\/span>/g, '') : '';
  const mot = pris(dedans, /<p class="clo-mot">([\s\S]*?)<\/p>/), texte = dedans.replace(/<p class="clo-mot">[\s\S]*?<\/p>/, ''), img = pris(html, /<img src="([^"]+)"/);
  return `<section class="sombre ve-h ve-nuit" id="${id}" aria-labelledby="t-${id}" style="${teinte('conseil', 'nuit')};--ha:${n(t.ha)};--hb:${n(t.hb)};--ma:${n(t.ma)};--mb:${n(t.mb)}"><div class="ve-haut"><div class="ve-scene" aria-hidden="true" data-visuel><div class="ve-ciel"></div>${piece('ve-loin', '0 0 1440 100', lointainNuit())}${piece('ve-tu', '0 0 1440 24', `${F('c3', 'M-1000 2H2440V14H-1000Z')}${tuiles(-1000, 2440, 0, 'b45')}`)}${piece('ve-br', '0 0 1440 412', briques(20, 330, [[0, 0], [52, 0, 60], [-26, 20, 60], [42, 20], [96, 20, 34], [0, 40, 52]], 'c1') + briques(1010, 306, [[0, 0, 50], [58, 0], [-20, 20], [32, 20, 58]], 'c1'))}<div class="ve-so"></div>${piece('ve-pav-s', '0 500 1440 400', solNuit(trou))}${piece('ve-porte', '1090 140 370 420', F('de', 'M1180 500H1385L1300 604H1010Z') + portail('ve-p2', { nuit: 1, dehors: `<g transform="translate(1300 492) scale(.36)">${cycliste(GENS.dev, { velo: { cadre: 'droit', c: 'p', ...plaque }, air: 'souris' })}</g>` }) + lanterne(1))}
${equipe.map(([q, v], i) => piece(`ve-eq ve-eq${i}`, '-190 -360 400 390', `<g class="ve-dv">${ombre(-20, 0, 178, 9)}${cycliste(GENS[q], { velo: v, air: 'souris', t: 30 + i * 45 })}</g>`)).join('')}</div>
<div class="ve-ht"><h2 class="titre ve-t1" id="t-${id}">${t.html}<span class="ve-couls" aria-hidden="true">${t.coul}</span></h2><div class="ve-mots ve-fmots">${texte}${mot ? `<div class="ve-rep">${img ? `<img src="${img}" alt="Simon Beros, ingénieur en systèmes IA" width="96" height="96" loading="lazy">` : ''}<p>${mot}</p></div>` : ''}</div></div>
<div class="ve-devant" aria-hidden="true">${piece('ve-gr', '-300 -350 520 380', `<g transform="translate(-40 0)">${range()}<g transform="translate(20 0)">${caisse()}</g></g>`)}</div></div>${voisines}</section>`;
}
export const cssFin = `
.page .ve-nuit{background:var(--h1);color:var(--papier);--pv0:var(--h1);--pv1:var(--h2);--pv2:var(--fond);--pv3:var(--h3);--pvo:var(--sol-s)}
.ve-nuit .ve-ciel{background:var(--loin)}.ve-nuit .ve-haut::before{background:var(--nuit);border-color:var(--sol)}.ve-nuit .ve-so{background:var(--h1)}
.ve-nuit .ve-ht{color:var(--papier);padding-bottom:calc(46*var(--u))}
.page .ve-nuit .ve-mots::before{background:var(--h1);border-color:var(--lum);inset:-30px -40px -100vh -40px;border-radius:84px 84px 0 0}.ve-nuit .ve-ht{padding-top:calc(604*var(--u) + var(--dy))}
.page .ve-fmots>p{max-width:none;font-size:max(21px,25*var(--u));line-height:1.32;font-weight:650;color:var(--papier);text-wrap:balance;margin:6px 0 0}.ve-fmots>.ctas{margin-top:clamp(18px,3vh,30px)!important}
.ve-rep{display:grid;grid-template-columns:88px minmax(0,1fr);gap:20px;align-items:center;margin-top:clamp(18px,3vh,30px)}.ve-rep img{width:88px;height:88px;border-radius:50%;object-fit:cover;object-position:50% 0;background:var(--fond-photo,var(--b76));display:block}.page .ve-rep p{color:var(--papier);font-size:18px;line-height:1.45;max-width:40em}.ve-rep .mo-maj{display:block;color:var(--clair);font-size:16px;margin-top:4px}
.ve-eq{--e:.49;--l:400;--h:390}.ve-eq0{--x:934;--y:372}.ve-eq1{--x:736;--y:376}.ve-eq2{--x:538;--y:380}
.ve-nav{position:relative;z-index:4;background:var(--sol);padding:clamp(44px,7vh,72px) var(--marge) clamp(52px,8vh,84px);display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:28px clamp(28px,5vw,72px)}.page .ve-nav h2{font-size:26px;line-height:1.15;color:var(--papier);font-weight:800}
.ve-nav ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:26px 30px}.ve-na{display:block;text-decoration:none;color:var(--papier)}.ve-na:hover b{text-decoration-thickness:4px}.ve-na .r-type{display:block;padding:0 0 4px;font-size:16px;color:var(--b76)}.ve-na b{display:block;font-weight:750;font-size:20px;line-height:1.25;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:5px;text-decoration-color:var(--b58)}.ve-na .r-raison{display:block;margin-top:7px;font-size:17px;line-height:1.42;color:var(--b90)}.ve-na :is(.r-face,.r-haut,.r-fen){display:block;padding:0;margin:0;background:none;clip-path:none;box-shadow:none}.ve-na .r-face::before{display:none}
@media (max-width:900px){
.ve-nuit{--y0:84px!important;--v:clamp(.8px,100vw/390,2px)!important}.ve-nuit .ve-ht{padding-bottom:52px}
.ve-eq{--e:.36}.ve-eq0{--x:176;--y:16}.ve-eq1,.ve-eq2{display:none}.ve-nuit .ve-ht{padding-top:var(--y0)}.ve-nuit .ve-gr{--e:.72;--x:-56;--y:20}.ve-nuit .ve-mots{margin-top:calc(300*var(--v))}
.page .ve-fmots>p{font-size:21px;order:0}.ve-fmots>.ctas{order:0!important}.ve-rep{grid-template-columns:72px minmax(0,1fr);gap:16px;order:0}.ve-rep img{width:72px;height:72px}
.ve-nav{grid-template-columns:minmax(0,1fr);padding-block:44px 52px;gap:20px}.ve-nav ul{gap:22px}.ve-na b{font-size:21px}.ve-na .r-raison{font-size:18px}
}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ve-nuit{view-timeline:--ve-soir block}
.ve-eq .ve-dv{animation:ve-sort linear both;animation-timeline:--ve-soir;animation-range:entry 30% cover 62%}@keyframes ve-sort{from{translate:-1500px 0}to{translate:0 0}}
.ve-eq .ve-ro{animation:ve-roule linear both;animation-timeline:--ve-soir;animation-range:entry 30% cover 62%}
${images('.ve-eq', 'linear both;animation-timeline:--ve-soir;animation-range:entry 30% cover 62%;animation-iteration-count:4')}
@media (max-width:900px){.ve-eq .ve-dv,.ve-eq :is(.ve-ro,.ve-f){animation-range:entry 10% cover 30%!important}}
}}
`;
