import { teinte } from '../../kit-v15/teintes.mjs';
import { vitre } from './implantation16-vitre.mjs';
import { SCENES, attend, p } from './implantation16-gens.mjs'; import { COMMUN } from '../../textes/implantation.mjs';
const svg = (vb, d, c = '', x = '') => `<svg${c ? ` class="${c}"` : ''} viewBox="${vb}"${x} aria-hidden="true" focusable="false">${d}</svg>`;

const net = (t) => t.replace(/<[^>]+>/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const RANG = [[/\baudit/, 1], [/observ|visite|journee|suivre/, 2], [/atelier|cadrage|reuni/, 2.5], [/formation|former/, 4], [/passation/, 4.5], [/suivi|surveill|maintenance/, 5], [/./, 3]];
const rang = (t, lieu) => (lieu === 'loin' && /cadrage/.test(t) ? 1.5 : RANG.find(([r]) => r.test(t))[1]);
const LOIN = [[/\baudit|cadrage|point|demonstration/, 'visio'], [/surveill|suivi|alerte|maintenance/, 'alerte'], [/constru|branch|test|essai|develop|parametr|mise en forme|notification|workflow/, 'outil'], [/./, 'visio']];
const ICI = [[/observ|suivre|visite|journee|passation/, 0], [/atelier|cadrage|reuni/, 1], [/form/, 2]];
const vue = (t, lieu, i) => (lieu === 'loin' ? LOIN.find(([r]) => r.test(t))[1] : (ICI.find(([r]) => r.test(t)) || [0, i % 3])[1]);
export function moments(s) {
  if (s.bloc === 'trajet') return { voies: s.voies, liste: s.moments.map((m, i) => { const ici = /chez vous|sur place/i.test(m.ou), loin = /distance|visio/i.test(m.ou), lieu = ici && loin ? 'deux' : ici ? 'ici' : 'loin'; return { ...m, lieu, vue: vue(net(m.nom), lieu, i) }; }) };
  const un = (l, lieu) => l.map((x) => ({ texte: x.d ?? x, lieu, r: rang(net(x.d ?? x), lieu) }));
  return { voies: [s.oui.t, s.non.t], note: s.note, venir: COMMUN.venir, titres: 1, liste: [...un(s.oui.l, 'loin'), ...un(s.non.l, 'ici')].map((m, i) => ({ ...m, i })).sort((a, b) => a.r - b.r || a.i - b.i).map((m, i) => ({ ...m, vue: vue(net(m.texte), m.lieu, i) })) };
}

const noeud = (x, y, d, c = '') => `<g class="ip-no${c}" transform="translate(${x} ${y})"><path class="ip-nb" d="M-51 -37L-43 -45V41H41L35 49H-51Z"/><rect x="-43" y="-45" width="90" height="86" rx="6"/><g transform="translate(2 -2) scale(1.32)">${d}</g></g>`;
const SUITE = 'M112 210H262C322 210 316 108 372 108H470C532 108 548 210 612 210', BAS = 'M262 210C322 210 316 312 372 312H470C532 312 548 210 612 210';
const OUTIL = `<path class="ip-fl" d="${SUITE}${BAS}"/><g class="ip-pas">${p('pa', 'M-17 -22H9L17 -14V22H-17Z')}${p('ll', 'M-10 -6H9M-10 2H9M-10 10H3')}</g>
${noeud(108, 210, '<path class="ip-nt" d="M-18 -12H18V13H-18ZM-18 -11L0 4L18 -11"/>')}${noeud(264, 210, '<path class="ip-nt" d="M-17 -12H-4L0 -7H17V13H-17Z"/>')}${noeud(424, 108, '<circle class="ip-nt" r="16"/><path class="ip-nt" d="M0 -9V1L7 6"/>')}${noeud(424, 312, '<path class="ip-nt" d="M-12 -17H6L13 -9V17H-12ZM-5 -3H6M-5 5H6"/>', ' ip-no-a')}${noeud(612, 210, '<path class="ip-nt" d="M-14 1L-4 11L15 -10"/>', ' ip-no-f')}
<g class="ip-al" transform="translate(474 258)"><circle r="25"/><path class="ip-nt" d="M0 -13V3M0 12V12.500"/></g>`;
const visio = (photo) => `${svg('0 0 720 420', '<circle class="iw-h1" cx="400" cy="200" r="300"/><circle class="iw-h2" cx="400" cy="200" r="238"/><circle class="iw-h3" cx="400" cy="200" r="178"/>', '', ' preserveAspectRatio="xMidYMid slice"')}<img src="${photo}" alt="" loading="lazy"><span class="ip-moi">${svg('0 0 120 90', `<g transform="translate(62 226) scale(1.24)">${attend({ x: 0, y: 40, e: 1 })}</g>`)}</span>`;
const SOL = p('qu', 'M-400 180H700V240H-400Z') + p('qb', 'M-400 180H700V183H-400Z');
const grande = (v, photo, L) => vitre({ v, x: 40, s: .48, id: '#', classe: 'ip-g', quai: 0, dedans: `${[...new Set(L.filter((m) => m.lieu !== 'loin').map((m) => m.vue))].map((k) => `<div class="ip-ca ip-ca-ici ip-ca-${k}">${svg('0 0 300 200', SOL + SCENES[k](), '', ' preserveAspectRatio="xMidYMax slice"')}</div>`).join('')}<div class="ip-ca ip-ca-outil">${svg('0 0 720 420', `<g id="ip-ou">${OUTIL}</g>`)}</div><div class="ip-ca ip-ca-visio">${visio(photo)}</div>` });
const petite = (m, v, photo) => (m.lieu !== 'loin' ? `<span class="ip-im ip-im-ici" aria-hidden="true">${svg('0 0 300 190', `<svg x="0" y="22" width="300" height="158" viewBox="0 -430 1000 430" preserveAspectRatio="xMidYMax slice"><use href="#iv-${v.dessin}"/></svg>${SOL}${SCENES[m.vue]()}`, '', ' preserveAspectRatio="xMidYMax slice"')}</span>`
  : m.vue === 'visio' ? `<span class="ip-im ip-ca-visio" aria-hidden="true">${visio(photo)}</span>` : `<span class="ip-im ip-im-ou ip-im-${m.vue}" aria-hidden="true">${svg('0 0 720 420', '<use href="#ip-ou"/>')}</span>`);

export const vitrine = (k, photo) => `<div class="ip-frag ip-mf" aria-hidden="true"><div class="iw"><div class="iw-trou ip-ca-${k}">${k === 'visio' ? visio(photo) : svg('0 0 720 420', OUTIL)}</div><span class="iw-joint"></span></div></div>`;

const virage = (de, a) => svg('0 0 100 60', `<path d="M${de} 0C${de} 34 ${a} 26 ${a} 60"/>`, 'ip-co', ' preserveAspectRatio="none"'), X = { loin: 20, deux: 20, ici: 80 };
export function geste(s, u, { v, photo }) {
  const M = moments(s), L = M.liste, num = (i) => `${s.id}-m${i + 1}`, H = M.titres ? 'h3' : 'p';
  const gare = (m, i) => { const id = num(i), a = L[i - 1], b = L[i + 1], x = X[m.lieu], tour = a && X[a.lieu] !== x, tourne = b && X[b.lieu] !== x;
    return `<li class="ip-mo ip-mo-${m.lieu}${i ? '' : ' ip-mo-un'}${b ? '' : ' ip-mo-fin'}${tour ? ' ip-tour' : ''}${tourne ? ' ip-tourne' : ''}"><input type="radio" name="${s.id}-m" id="${id}" value="${m.lieu}" aria-labelledby="${id}-t" data-vue="${m.lieu === 'ici' ? `ici${m.vue}` : m.lieu === 'deux' ? 'deux' : m.vue}"${i ? '' : ' checked'}><span class="ip-rl" aria-hidden="true">${tour ? virage(X[a.lieu], x) : ''}${m.lieu === 'deux' ? svg('0 0 100 100', '<path d="M20 0C20 22 80 16 80 40V60C80 84 20 78 20 100"/>', 'ip-bo', ' preserveAspectRatio="none"') : ''}<span class="ip-st"></span></span><div class="ip-c"><div class="ip-t">${m.nom ? `<h3 id="${id}-t">${u.passe(m.nom)}</h3><p><b>${u.passe(m.ou)}.</b> ${u.passe(m.pourquoi)}</p>` : `<p class="ip-seul" id="${id}-t"><span class="ip-hors">${u.passe(M.voies[m.lieu === 'ici' ? 1 : 0])} : </span>${u.passe(m.texte)}</p>`}</div>${petite(m, v, photo)}</div></li>`; };
  return `<section class="ip-d${M.titres ? '' : ' ip-d-t'}" id="${s.id}" aria-labelledby="t-${s.id}" style="${teinte('bleu', 'jour')}"><div class="ip-d-g"><h2 class="titre" id="t-${s.id}">${u.passe(s.h2)}</h2>${s.intro ? `<div class="prose">${u.paras(s.intro)}</div>` : ''}<div class="ip-vue" aria-hidden="true">${grande(v, photo, L)}</div></div>
<div class="ip-d-d" role="radiogroup" aria-labelledby="i-${s.id}"><p class="ip-inv${s.invitation || M.note ? '' : ' ip-hors'}" id="i-${s.id}">${s.invitation ? `<b>${u.passe(s.invitation)}</b> ${u.passe(s.defaut)}` : M.note ? u.passe(M.note) : u.passe(s.h2)}</p><div class="ip-lg">${M.voies.map((t, i) => `<${H} class="ip-lg-${i}">${u.passe(t)}</${H}>`).join('')}</div>${M.venir ? `<p class="ip-ven">${u.passe(v.siege ? COMMUN.venirSiege : M.venir.replace('{v}', `à ${v.nom}`))}</p>` : ''}<ul class="ip-tj">${L.map(gare).join('')}</ul></div>${s.suite ? `<div class="ip-fr prose">${u.paras(s.suite)}</div>` : ''}<!--ip:suite--></section>`;
}
geste.h = [1300, 960];

const etat = (v, r) => v.split(' ').map((x) => `.ip-d:has([data-vue="${x}"]:checked) ${r}`).join(','), SUR = 'ici0 ici1 ici2 deux';
export const cssMoments = `
.ip-d{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.06fr);gap:clamp(24px,4vh,40px) clamp(36px,4.6vw,76px);align-items:start;background:var(--papier);color:var(--encre);padding:clamp(72px,11vh,112px) var(--marge) 28px;--tj:clamp(96px,8.6vw,130px);--lg:8px}
.ip-d-g{display:grid;gap:16px}.ip-d h2{font-size:calc(clamp(31px,3.300vw,50px)*var(--ech));line-height:1.04}.ip-d .prose{font-size:18px;line-height:1.5}.ip-d .prose p{color:var(--encre-2)}.ip-d .prose a{color:var(--lien);font-weight:600;text-underline-offset:4px;text-decoration-thickness:2px}
.ip-hors{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
.ip-inv{font-size:18px;line-height:1.45;color:var(--encre-2)}.ip-inv b{display:block;font-family:var(--titre);font-weight:800;font-size:24px;line-height:1.2;letter-spacing:-.012em;color:var(--encre);margin-bottom:4px}
/* la légende : la voie, le billet */
.ip-lg{display:flex;flex-wrap:wrap;gap:8px 28px;margin-top:16px}.ip-lg :is(h3,p){display:flex;align-items:center;gap:11px;font-family:var(--titre);font-weight:800;font-size:18px;line-height:1.2}.ip-lg :is(h3,p)::before{content:"";flex:none;width:34px;height:8px;border-radius:4px;background:var(--champ)}.ip-ven{margin-top:10px!important;font-size:18px;line-height:1.45;color:var(--encre-2)}.ip-lg .ip-lg-1::before{height:24px;border-radius:5px;background:radial-gradient(circle at 0 50%,var(--papier) 5px,#0000 5.500px),radial-gradient(circle at 100% 50%,var(--papier) 5px,#0000 5.500px),var(--champ)}
/* la ligne et ses gares */
.ip-tj{list-style:none;padding:0;display:grid;margin-top:14px!important}.ip-mo{position:relative;display:grid;--x:20%}.ip-mo-ici{--x:80%}.ip-mo>input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2}
.ip-rl{position:absolute;inset:0 auto 0 0;width:var(--tj);--ha:0px;--ba:0px}.ip-rl::before{content:"";position:absolute;left:calc(var(--x) - var(--lg)/2);width:var(--lg);top:var(--ha);bottom:var(--ba);background:var(--champ)}.ip-tour .ip-rl{--ha:29px}.ip-tourne .ip-rl{--ba:29px}.ip-mo-un .ip-rl{--ha:44px}.ip-mo-fin .ip-rl{--ba:calc(100% - 44px)}
.ip-co,.ip-bo{position:absolute;left:0;top:-30px;width:100%;height:60px;overflow:visible}.ip-bo{top:0;height:100%}.ip-co path,.ip-bo path{fill:none;stroke:var(--champ);stroke-width:var(--lg);vector-effect:non-scaling-stroke}.ip-bo path{stroke:var(--b52);stroke-width:5px;stroke-dasharray:3 9;stroke-linecap:round}
.ip-st{position:absolute;z-index:1;left:var(--x);top:44px;width:26px;height:26px;margin:-13px;border-radius:50%;background:var(--papier);box-shadow:inset 0 0 0 7px var(--champ);transition:scale .18s}.ip-mo>input:hover~.ip-rl .ip-st{scale:1.22}.ip-mo>input:checked~.ip-rl .ip-st{scale:1.32;background:var(--lum);box-shadow:inset 0 0 0 5px var(--nuit)}
.ip-c{position:relative;display:grid;min-width:0;margin:5px 0 5px var(--tj);padding:13px 20px 15px;border-radius:12px}.ip-t{align-self:center}
.ip-mo h3{font-family:var(--titre);font-weight:800;font-size:22px;line-height:1.16;letter-spacing:-.012em}.ip-mo .ip-t p{font-size:17px;line-height:1.42;color:var(--g2,var(--encre-2));margin-top:3px}.ip-mo .ip-t b{color:var(--g1,var(--encre))}.ip-mo .ip-t .ip-seul{margin:0;font-weight:700;font-size:19px;line-height:1.34;color:var(--g1,var(--encre))}
.ip-mo-un h3{font-size:32px}.ip-mo-un .ip-t p{font-size:19px}.ip-mo-un .ip-t .ip-seul{font-size:25px;line-height:1.2}
.ip-mo:not(.ip-mo-ici)>input:checked~.ip-c{background:var(--fond)}.ip-mo>input:focus-visible~.ip-c{outline:4px dashed var(--nuit);outline-offset:3px}
/* le billet : bleu plein, une souche percée, l'image de ce que l'on vient faire */
.ip-mo-ici .ip-c{grid-template-columns:minmax(0,1fr) clamp(120px,11vw,172px);padding:0;background:var(--champ);--g1:var(--sur-champ);--g2:var(--sur-champ-2);color:var(--sur-champ);overflow:clip}.ip-mo-ici .ip-t{padding:14px 20px 16px 24px}.ip-mo-ici>input:checked~.ip-c{box-shadow:0 0 0 4px var(--papier),0 0 0 8px var(--nuit)}
.ip-im{position:relative;display:none;overflow:clip}.ip-mo-ici .ip-im{display:block;border-left:3px dashed var(--papier)}.ip-im>svg{position:absolute;inset:0;width:100%;height:100%}.ip-im-ici{background:color-mix(in oklab,var(--b76) 46%,var(--b90));--vm:var(--b90);--vo:var(--b76);--vt:var(--b76);--vc:var(--papier);--vf:var(--b76);--vl:var(--b90);--ve:var(--b76);--vd:var(--b76);--vg:var(--papier)}.ip-d .ig-qu{fill:var(--b52)}.ip-d .ig-qb{fill:var(--papier)}
/* la grande fenêtre */
.ip-vue{--ray:clamp(40px,5vw,72px);display:grid;padding:14px;margin-top:8px}.ip-vue .iw{aspect-ratio:3/2}
.ip-ca{position:absolute;inset:0;overflow:clip;transition:translate .7s cubic-bezier(.6,0,.2,1);translate:0 -102%}.ip-ca-visio{background:var(--b76)}.ip-ca-outil,.ip-im-ou{background:var(--champ)}.ip-ca>svg,.ip-ca-visio>svg{position:absolute;inset:0;width:100%;height:100%}
.ip-ca-visio>img{position:absolute;bottom:-6.500%;left:50%;height:100%;width:auto;max-width:none;translate:-50% 0;transition:left .7s cubic-bezier(.6,0,.2,1)}.ip-moi{position:absolute;right:5%;bottom:8%;width:19%;aspect-ratio:4/3;border-radius:16px;background:var(--b76);box-shadow:0 0 0 4px var(--papier);overflow:clip}.ip-moi svg{display:block;width:100%}
.ip-ca-ici{translate:-104% 0;transition:translate 1.1s cubic-bezier(.1,.7,.2,1)}.ip-ca-ici>svg{transform-origin:0 100%}
.ip-no rect{fill:var(--papier)}.ip-no-f rect{fill:var(--of,var(--papier))}.ip-no-a rect{fill:var(--oa,var(--papier))}.ip-nb{fill:var(--nuit)}.ip-nt{fill:none;stroke:var(--nuit);stroke-width:3.400;stroke-linecap:round;stroke-linejoin:round}.ip-fl{fill:none;stroke:var(--b76);stroke-width:6;stroke-dasharray:1 15;stroke-linecap:round}.ip-al{opacity:var(--oal,0)}.ip-al circle{fill:var(--lum)}.ip-al .ip-nt{stroke-width:6}.ip-pas{offset-path:path("${SUITE}");offset-rotate:0deg;offset-distance:0%}
.ip-im-outil,.ip-mf{--of:var(--lum)}.ip-frag.ip-mf{padding:14px}.ip-frag.ip-mf .iw{aspect-ratio:1.850}.ip-mf .iw-trou>svg{position:absolute;inset:0;width:100%;height:100%}.ip-im-alerte{--oa:var(--lum);--oal:1}
.ip-g .iw-pays{transition:translate 1.5s cubic-bezier(.5,.05,.2,1)}.ip-g .iw-fond{transform-origin:0 68.6%;transition:transform 1.5s cubic-bezier(.5,.05,.2,1)}
${etat('visio', '.ip-ca-visio')},${etat('outil alerte', '.ip-ca-outil')},${[0, 1, 2].map((k) => etat(`ici${k}${k === 2 ? ' deux' : ''}`, `.ip-ca-${k}`)).join(',')}{translate:0 0}
${etat('outil', '.ip-vue')}{--of:var(--lum)}${etat('alerte', '.ip-vue')}{--oa:var(--lum);--oal:1}
${etat(SUR, '.iw-fond')}{transform:scale(1.5)}${etat(SUR, '.iw-pays')}{translate:150cqh 0}
${etat('deux', '.ip-ca-2>svg')}{scale:.62}${etat('deux', '.ip-ca-visio')}{translate:60% 0;box-shadow:-9px 0 0 var(--avant)}${etat('deux', '.ip-ca-visio>img')}{left:20%}${etat('deux', '.ip-ca-visio .ip-moi')}{display:none}
@media (prefers-reduced-motion:no-preference){
.ip-g .ip-no rect{transition:fill .25s}.ip-g .ip-al{transition:opacity .2s}
${etat('outil', '.ip-g .ip-pas')}{animation:ip-passe 2.4s .7s cubic-bezier(.4,0,.3,1) both}${etat('alerte', '.ip-g .ip-pas')}{offset-path:path("M112 210H262${BAS.slice(8)}");animation:ip-coince 1.7s .7s cubic-bezier(.4,0,.5,1) both}
${etat('outil', '.ip-g .ip-no-f rect')}{transition-delay:2.9s}${etat('alerte', '.ip-g .ip-no-a rect')},${etat('alerte', '.ip-g .ip-al')}{transition-delay:2.2s}}
@keyframes ip-passe{from{offset-distance:0%}to{offset-distance:100%}}@keyframes ip-coince{from{offset-distance:0%}to{offset-distance:61%}}
/* la phrase franche tient sous la fenêtre, à côté de la fin de la ligne */
@media (min-width:901px){.mo-ic+.ip-d{padding-top:clamp(106px,11vh,112px)}.ip-d:has(>.ip-fr){grid-template-rows:auto 1fr}.ip-d:has(>.ip-fr)>.ip-d-d{grid-row:1/3;grid-column:2}}.ip-fr{grid-column:1;align-self:end;margin:0}.ip-d .ip-fr p{max-width:27em;font-size:clamp(19px,1.500vw,22px);line-height:1.42;color:var(--encre)}
/* au téléphone : la ligne à gauche, l'image dans la ligne choisie */
@media (max-width:900px){.ip-d{grid-template-columns:minmax(0,1fr);padding-top:56px;padding-bottom:14px;gap:16px;--tj:54px;--lg:6px}.mo-ic+.ip-d{padding-top:158px}.mo-ic:has(li:nth-child(5))+.ip-d{padding-top:214px}.ip-d-g{gap:10px}.ip-d .prose{font-size:17px;line-height:1.47}.ip-vue{display:none}.ip-inv{font-size:17px}.ip-inv b{font-size:22px}.ip-lg{margin-top:12px;gap:8px 22px}.ip-d-t .ip-lg{display:none}.ip-tj{margin:8px -6px 0 -4px!important}
.ip-c,.ip-mo-ici .ip-c{grid-template-columns:minmax(0,1fr);margin:3px 0 3px var(--tj)}.ip-c{padding:9px 12px 10px}.ip-mo-ici .ip-t{padding:12px 16px 13px}.ip-mo h3{font-size:20px}.ip-mo-un h3{font-size:26px}.ip-mo .ip-t p,.ip-mo-un .ip-t p{font-size:17px}.ip-mo .ip-t .ip-seul{font-size:18px}.ip-mo-un .ip-t .ip-seul{font-size:21px}.ip-st{width:22px;height:22px;margin:-11px;top:34px}.ip-mo-un .ip-rl{--ha:34px}.ip-mo-fin .ip-rl{--ba:calc(100% - 34px)}
.ip-mo-ici .ip-im{display:none;border-left:0}.ip-mo>input:checked~.ip-c .ip-im{display:block;aspect-ratio:16/10;margin-top:12px;border-radius:14px}.ip-mo-ici>input:checked~.ip-c .ip-im{margin:0;border-radius:0;border-top:3px dashed var(--papier)}.ip-d .ip-fr p{font-size:17px}}
@media (min-width:600px) and (max-width:900px){.ip-mo>input:checked~.ip-c{grid-template-columns:minmax(0,1fr) 220px;gap:0 18px}.ip-mo>input:checked~.ip-c .ip-im{margin:0}}
@media (prefers-reduced-motion:reduce){.ip-g *,.ip-ca,.ip-st{transition:none!important}}
`;
