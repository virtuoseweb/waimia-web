import { teinte } from '../../kit-v15/teintes.mjs';
import { PAYS } from './implantation16-vitre.mjs'; import { cliente, simon, p } from './implantation16-gens.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
const ROUTES = { toulouse: ['vignes', 'plaine', 'canal'], montpellier: ['vignes', 'canal', 'garrigue'], marseille: ['vignes', 'canal', 'garrigue'], lyon: ['vignes', 'bocage', 'monts'], dijon: ['vignes', 'plaine', 'bocage'], strasbourg: ['vignes', 'plaine', 'sapins'], paris: ['vignes', 'bocage', 'plaine'], lille: ['vignes', 'bocage', 'plaine'], nantes: ['vignes', 'plaine', 'bocage'], bordeaux: ['vignes', 'plaine', 'bocage'] };
export const route = (v) => ROUTES[v.dessin] || ['vignes', 'plaine', 'bocage'];
const faits = new Set(); export const neuf = () => faits.clear(); garde(faits);
export const pays = (v, k) => { if (k === v.pays && !v.siege) return '<use href="#iw-lepays"/>'; if (faits.has(k)) return `<use href="#ip-p-${k}"/>`; faits.add(k); return `<g id="ip-p-${k}">${PAYS[k]()}</g>`; };
const SOLEIL = [[1290, 240, 56], [980, 276, 62], [760, 300, 66]], HAUTS = { plaine: 146, sapins: 150 };
export function voie(v, i, { ciel = 'var(--fond)' } = {}) {
  const k = route(v)[i % 3], [x, y, r] = SOLEIL[i % 3], y0 = HAUTS[k] || 178, h = 404 - y0;
  return `<div class="ip-jt" aria-hidden="true" style="${teinte('bleu', 'jour')};--ciel:${ciel};--hu:${h};--de:${[-32, 8, 30][i % 3]}%;--a:${[30, 58, 72][i % 3]}%"><svg class="ip-jt-p" viewBox="480 ${y0} 1640 ${h}" preserveAspectRatio="xMidYMax slice" focusable="false"><circle class="iw-so" cx="${x}" cy="${y}" r="${r}"/>${pays(v, k)}</svg><span class="ip-jt-v"><svg class="ip-jt-r" viewBox="0 -100 560 100" focusable="false"><use href="#ip-rame"/></svg></span></div>`;
}
const l = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join(''), a = (c, d) => `<path class="ia-${c}" d="${d}"/>`, carre = (x, y, w, h) => `M${x} ${y}h${w}v${h}h-${w}Z`;
const DENTS = `M690 404V330${l(5, (i) => `L${690 + i * 96} 292L${786 + i * 96} 330`)}V404Z`, VITRES = (allume) => l(11, (i) => ([1, 2, 6, 9].includes(i) === allume ? carre(712 + i * 42, 352, 26, 18) : '')), ETAGES = (allume) => l(10, (i) => ([0, 3, 7].includes(i) === allume ? carre(1580 + i % 5 * 30, 334 + (i / 5 | 0) * 32, 18, 18) : ''));
const PEUPLIERS = [[560, 1], [592, 1.25], [630, .9], [1796, .85], [1968, 1.2], [2004, .95]].map(([x, e]) => `M${x} 404C${x - 13 * e} 380 ${x - 12 * e} ${404 - 74 * e} ${x} ${404 - 104 * e}C${x + 12 * e} ${404 - 74 * e} ${x + 13 * e} 380 ${x} 404Z`).join('');
const roule = `<g transform="rotate(82)">${p('pa', 'M-9 -52H9V52H-9Z')}${p('cp', 'M-9 -52a9 4.400 0 0 1 18 0a9 4.400 0 0 1 -18 0Z')}${p('el', 'M-10.500 -24h21v7h-21ZM-10.500 22h21v7h-21Z')}</g>`;
export const atelier = () => `<div class="ip-jt ip-jt-a" aria-hidden="true" style="${teinte('bleu', 'nuit')}"><svg class="ip-jt-p" viewBox="480 186 1640 218" preserveAspectRatio="xMidYMax slice" focusable="false"><circle class="iw-so" cx="1112" cy="300" r="66"/>${a('f', 'M-2000 404V374C-900 356 200 372 640 364S1000 352 1260 360S1700 350 1880 360S3200 352 4600 372V404Z')}${a('f', 'M1836 404L1845 332H1859L1868 404ZM1814 300H1890L1870 334H1834ZM1822 290h60v10h-60Z')}${a('g', PEUPLIERS)}${a('h', DENTS)}${a('v', VITRES(false))}${a('l', VITRES(true))}
${a('c', 'M1556 404V318H1744V404ZM1600 318V300H1650V318Z')}${a('v', ETAGES(false))}${a('l', ETAGES(true))}${a('h', 'M1184 404V296C1184 254 1262 212 1356 212S1528 254 1528 296V404Z')}${a('l', carre(1232, 292, 248, 112))}${a('r', carre(1232, 284, 248, 8))}${a('s', 'M1398 395H1474V404H1398ZM1449 318H1462V396H1449ZM1440 296H1470V308H1440ZM1390 365H1452V373H1390Z')}${a('q', 'M1406 306H1472a4 4 0 0 1 4 4V330a4 4 0 0 1 -4 4H1406a4 4 0 0 1 -4 -4V310a4 4 0 0 1 4 -4ZM1404 355H1430V365H1404Z')}${a('h', 'M1410 334H1426V342H1410ZM1416 342H1420V355H1416Z')}<path class="ia-m" d="M1450 320L1450 336M1450 320L1436 312M1450 320L1464 312"/>
<g transform="translate(1290 403) scale(.47)">${cliente({ x: 0, y: 0, e: 1, p: 4, ma: [12, -98], mr: [4, -96], dans: roule, pa: [22, 0], pr: [-20, -3, 12] })}</g><g transform="translate(1350 403) scale(.47)">${simon({ x: 0, y: 0, e: 1.04, p: 2, ma: [14, -78], mr: [-12, -80], pa: [26, 0], pr: [-24, -3, 14] })}</g></svg></div>`;
export const cssVoie = `
.ip-jt{position:relative;height:calc(var(--hu)*100vw/1640);background:var(--ciel);overflow:clip;view-timeline:--voie block}.ip-jt-p{position:absolute;inset:0;width:100%;height:100%}
.ip-jt::after{content:"";position:absolute;left:0;right:0;bottom:0;height:clamp(7px,.700vw,11px);background:linear-gradient(var(--nuit) 0 45%,var(--b76) 0)}
.ip-jt-v{position:absolute;inset:0;translate:var(--a) 0}.ip-jt-r{position:absolute;left:0;bottom:clamp(6px,.600vw,9px);width:clamp(170px,25vw,430px);height:auto;overflow:visible}
/* l'atelier : les murs se posent sur la page, qui est le sol */
.ip-jt.ip-jt-a{--ciel:var(--champ);height:calc(218*100vw/1640)}.ip-jt-a::after{content:none}.ip-jt-a+.s>.ps{display:none}.ia-f{fill:var(--b45)}.ia-g{fill:var(--c3)}.ia-h{fill:var(--nuit)}.ia-c{fill:var(--c1)}.ia-v{fill:var(--b45)}.ia-l{fill:var(--lum)}.ia-r{fill:var(--b52)}.ia-q{fill:var(--b76)}.ia-s{fill:var(--champ)}.ia-m{fill:none;stroke:var(--nuit);stroke-width:4;stroke-linecap:round}
@media (max-width:900px){.ip-jt.ip-jt-a{height:max(168px,218*100vw/1640)}.ip-jt{height:calc(var(--hu)*max(.5px,100vw/1640))}.ip-jt-r{width:max(176px,25vw)}}
`;
export const mvtVoie = `.ip-jt-v{animation:ip-va linear both;animation-timeline:--voie;animation-range:cover 4% cover 96%}@keyframes ip-va{from{translate:var(--de) 0}to{translate:calc(var(--a) + 22%) 0}}
.ip-jt-a .iw-so{animation:ip-leve linear both;animation-timeline:--voie;animation-range:cover 12% cover 52%}@keyframes ip-leve{from{transform:translateY(96px)}}`;
