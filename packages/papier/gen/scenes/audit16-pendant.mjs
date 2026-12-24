import { teinte } from '../../kit-v15/teintes.mjs';
import { T, n, nu, LIGNES, TACHES, ETAPES, DUREE, sol, reseau, gares, rame, echelle } from './audit16-reseau.mjs';
import { POSTES } from './audit16-gens.mjs'; import { debout } from './audit16-ouverture.mjs';
const RESTE = 11;
const dans = (e, i, nb, bord = .6) => n(e.a + bord + (i * (e.b - e.a - bord * 1.4)) / nb);
const OUTILS = [[196, 440, 'M-15 -10H15V11H-15ZM-15 -9L0 3L15 -9'], [400, 545, 'M-15 -12H15V12H-15ZM-15 -4H15M-15 4H15M-5 -12V12M5 -12V12'], [735, 62, 'M-13 -8A13 5 0 0 1 13 -8V9A13 5 0 0 1 -13 9ZM-13 -8A13 5 0 0 0 13 -8M-13 1A13 5 0 0 0 13 1'], [907, 609, 'M-16 -11H16V11H-16ZM-11 6Q-11 1 -6.500 1T-2 6M-6.500 -6A3 3 0 1 1 -6.600 -6M4 -4H11M4 2H11']];
const outils = OUTILS.map(([x, y, d], i) => `<g class="ag-ou ag-ou${i}" transform="translate(${x} ${y})"><path class="ag-ou1" d="M-24 -20H24V20H-24Z"/><path class="ag-ou2" d="${d}"/></g>`).join('');
const crayon = `<g class="ag-cr">${LIGNES.map((l) => `<path d="${l.d}"/>`).join('')}</g><g class="ag-cr2">${LIGNES.map((l) => `<path d="${l.d}"/>`).join('')}</g>${LIGNES.map((l) => `<path id="ag-c-${l.k}" class="ag-lt" d="${l.t}"/><text class="ag-ln ag-lnc" dy=".34em"><textPath href="#ag-c-${l.k}" startOffset="${l.p}">${l.nom}</textPath></text>`).join('')}`;
const NOTES = [{ d: 64, h: 66 }, { d: 100.5, h: 45.500 }, { d: 64, h: 82.500 }, { g: 100.5, h: 1.500 }, { g: 100, h: 60 }, { g: 63, h: 51.500, l: 24 }];
const note = (t) => { const p = NOTES[t.i]; return p ? `<span class="ag-no ag-no${t.i}${p.d ? ' ag-nod' : ''}" style="${p.d ? `right:${p.d}%` : `left:${p.g}%`};top:${p.h}%${p.l ? `;width:${p.l}%` : ''}"><b data-n="${nu(t.nom)}" data-c="${t.court}"></b><small data-n="${nu(t.volume)}"></small><span class="ag-nv"><s data-n="${nu(t.temps)}"></s><u class="ag-u${t.v}" data-n="${nu(t.oui)}"></u></span></span>` : ''; };
export const drapeau = (t, c = '') => `<span class="ag-dr ag-dr${t.chantier} ${c}" style="left:${n(t.x / 10)}%;top:${n(t.y / 7.2)}%"><span><b data-n="${nu(t.rang)}" data-c="${t.chantier}"></b></span></span>`;
export const CHANTIERS = TACHES.filter((t) => t.chantier).sort((a, b) => a.chantier - b.chantier);
const minutes = `<svg class="ag-min" viewBox="0 0 ${DUREE} 1" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path vector-effect="non-scaling-stroke" d="${Array.from({ length: DUREE + 1 }, (_, i) => `M${i} 0V1`).join('')}"/></svg>`;
export const deroule = () => { const D = T.deroule, parts = D.h2.split(/, /);
  const h2 = parts.length === 3 ? parts.map((x, i) => { const [, a, b] = /^(.*?)\s+((?:sur|pour)\b.*)$/.exec(x) || [0, x, '']; return `<span style="flex-grow:${[10, 20, 15][i]}"><b>${a}</b> ${b}${i < 2 ? ', ' : ''}</span>`; }).join('') : D.h2;
  return `<section class="ag-der" id="deroule" aria-labelledby="t-deroule" style="${teinte('conseil', 'nuit')};--cols:${ETAPES.map((e, i) => `minmax(0,${i === ETAPES.length - 1 ? e.b - e.a + RESTE : e.b - e.a}fr)`).join(' ')};--part:${n((DUREE / (DUREE + RESTE)) * 100)}%"><div class="ag-dt"><h2 class="titre${parts.length === 3 ? ' ag-h3p' : ''}" id="t-deroule">${h2}</h2><p>${D.intro}</p></div>
<div class="ag-cad"><div class="ag-fixe"><div class="ag-bro" aria-hidden="true" data-visuel style="${teinte('conseil', 'jour')}">${sol()}<div class="ag-res">${reseau({ stations: [], dessous: crayon, dessus: outils, classe: 'ag-enc' })}${POSTES.map(([x, y, d], i) => (i === 4 ? '' : debout(x, y, d(), `ag-g${i}`))).join('')}${gares()}${TACHES.map(note).join('')}${CHANTIERS.map((t) => drapeau(t)).join('')}</div>
<div class="ag-tp">${minutes}${echelle()}<span class="ag-fait"></span><span class="ag-voie"><svg class="ag-tram" viewBox="-60 -20 120 40">${rame()}</svg></span></div></div>
<ol class="ag-tps">${ETAPES.map((e) => `<li style="--n:${e.b - e.a};--m:${e.a};--d:.4"><div><p class="ag-qd">${e.quand}</p><h3>${e.t}</h3><p>${e.d}</p></div></li>`).join('')}</ol></div></div></section>`; };
const quand = [...LIGNES.flatMap((l, i) => { const m = dans(ETAPES[0], i, 4, .3); return [[`.ag-${l.k} .ag-l`, m, 2], [`.ag-oms path:nth-child(${i + 1})`, m, 2], [`.ag-${l.k} text`, m + 1.7, .4], [`.ag-ou${i}>*`, m + 1.9, .5]]; }),
  ...TACHES.flatMap((t) => { const m = dans(ETAPES[1], t.i, TACHES.length), v = dans(ETAPES[2], t.i, TACHES.length, .4); return [[`.ag-s${t.i} .ag-s-b`, m, .7], [`.ag-g${t.i} .ag-p-d`, m + .4, 1], [`.ag-g${t.i} .ag-p-o`, m + .6, .8], [`.ag-no${t.i} :is(b,small)`, m + .5, 1.6], [`.ag-s${t.i} :is(.ag-s-p,.ag-s-n)`, v, .6], [`.ag-no${t.i} .ag-nv`, v + .2, .9]]; }),
  ...CHANTIERS.map((t, i) => [`.ag-dr${t.chantier}>span`, dans(ETAPES[3], i, CHANTIERS.length, .3), 1.5])].map(([s, m, d]) => `.ag-bro ${s}{--m:${n(m)};--d:${d}}`).join('');
export const cssPendant = `
.page .ag-der{--ag-om:var(--s-conseil);position:relative;background:var(--fond);color:var(--sur-champ);padding-bottom:clamp(56px,8vh,88px)}
.ag-dt{padding:clamp(56px,8vh,84px) var(--marge) clamp(26px,4vh,38px)}.page .ag-dt h2{color:var(--sur-champ);font-size:clamp(34px,3.9vw,56px);line-height:1.02}.ag-dt>p{margin-top:18px!important;font-size:20px;color:var(--sur-champ-2)}
.ag-bro{position:relative;margin:0 max(66px,calc(var(--marge) - 30px)) 0 calc(var(--marge) - 30px);height:calc(var(--nh) + 150px);background:var(--h3);color:var(--encre);overflow:hidden;overflow:clip;box-shadow:-12px 14px 0 0 var(--ag-om)}
.ag-der{--nh:min(520px,(100vw - 2*var(--marge) - 548px)/1.389)}.ag-bro .ag-res{position:absolute;left:50%;translate:-50% 0;top:44px}.ag-bro .ag-rs{position:absolute;inset:0;height:100%}
.ag-cr path,.ag-cr2 path{fill:none;stroke-linejoin:round;stroke-linecap:round}.ag-cr path{stroke:var(--mi);stroke-width:61}.ag-cr2 path{stroke:var(--h3);stroke-width:54}.ag-lnc{fill:var(--s-conseil)}
.ag-ou1{fill:var(--papier);stroke:var(--encre);stroke-width:4}.ag-ou2{fill:none;stroke:var(--encre);stroke-width:3.400;stroke-linejoin:round;stroke-linecap:round}
.ag-no{position:absolute;display:grid;justify-items:start;font-size:17px;line-height:1.22;width:max-content;max-width:21em}.ag-nod{justify-items:end;text-align:right}.ag-no [data-n]::after{content:attr(data-n)}.ag-no b{font-weight:700}.ag-no5 b{max-width:7em}.ag-no small{font-size:1em;color:var(--encre-2)}
.ag-nv{display:flex;align-items:baseline;gap:9px}.ag-no :is(s,u){text-decoration:none}.ag-no s{font-family:var(--titre);font-weight:var(--gr);font-size:27px;line-height:1.08;letter-spacing:-.02em}.ag-no u{font-weight:600}
.ag-dr{position:absolute;width:0;height:0}.ag-dr>span{position:absolute;left:-2.500px;bottom:0;width:5px;height:88px;background:var(--encre);border-radius:3px;transform-origin:50% 100%;rotate:5deg}.ag-dr b{position:absolute;left:3px;top:4px;height:36px;padding:0 24px 0 11px;display:flex;align-items:center;white-space:nowrap;background:var(--lum);color:var(--encre);font-size:17px;font-weight:800;clip-path:polygon(0 0,100% 0,calc(100% - 13px) 50%,100% 100%,0 100%)}.ag-dr b::after{content:attr(data-n)}
/* le premier drapeau se plante au bord de sa station : sa hampe ne passe pas sur le nom de la ligne */.ag-res .ag-dr1{margin-left:calc(25*var(--u))}.ag-dr1>span{height:60px}
.ag-dr2>span{rotate:-10deg}.ag-dr2 b{left:auto;right:3px;padding:0 11px 0 24px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,13px 50%)}
.ag-tp{position:absolute;left:30px;right:30px;bottom:0;height:78px}.ag-tp .ag-ech,.ag-min,.ag-fait,.ag-voie{position:absolute;left:0;width:var(--part)}.ag-tp .ag-ech{top:26px;margin:0;height:18px}.ag-tp .ag-ech ::after{top:24px;font-size:18px}.ag-min{top:14px;height:11px}.ag-min path{fill:none;stroke:var(--encre);stroke-width:2}
.ag-fait{top:31px;height:8px;background:var(--lum);box-shadow:0 0 0 2px var(--encre);transform-origin:0 50%}.ag-voie{top:0;height:0;transform:translateX(100%)}.ag-tram{position:absolute;right:100%;top:15px;width:120px;height:40px;overflow:visible}.ag-tram .ag-rame{offset-path:none}
.page .ag-tps{list-style:none;padding:0 var(--marge);display:grid;grid-template-columns:var(--cols)}.ag-tps li{position:relative;padding:16px 20px 0 16px;border-left:3px solid var(--bord)}.ag-tps li::before{content:"";position:absolute;left:-3px;top:0;bottom:0;width:3px;background:var(--lum)}
.ag-tps p{font-size:17px;line-height:1.42;color:var(--sur-champ-2)}.page .ag-tps .ag-qd{font-weight:700;color:var(--lum);font-size:17px;line-height:1.2}.page .ag-tps h3{font-family:var(--titre);font-weight:var(--gr);font-size:25px;line-height:1.15;margin:3px 0 6px;color:var(--sur-champ)}
@media (min-width:1181px){.page .ag-dt .ag-h3p{display:flex;font-size:clamp(26px,2.75vw,42px);line-height:1.08}.ag-h3p>span{flex-basis:0;min-width:0;padding-top:26px;position:relative}.ag-h3p>span::before{content:"";position:absolute;left:0;right:0;top:0;height:12px;border:3px solid var(--papier)}.ag-h3p>span:nth-child(odd)::before{background:var(--papier)}.ag-h3p b{display:block;font-weight:inherit;color:var(--lum)}}
/* carte plus petite, étiquettes de même taille : on ne garde que le nom, les heures et le verdict */@media (min-width:1181px) and (max-width:1399px){.ag-no small{display:none}.ag-no2{top:85.500%!important}.ag-no5{left:65%!important}}
@media (min-width:1181px) and (max-width:1259px){.ag-bro .ag-dr b::after{content:attr(data-c)}.ag-bro .ag-no5{left:60.500%!important}}
${quand}
@supports (animation-timeline:view()){@media (min-width:1181px) and (min-height:600px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ag-der{--sh:clamp(600px,100svh,1040px);--ht:max(0px,(100svh - var(--sh))/2);--pas:4.2svh;--o:calc(105svh - var(--ht));--nh:min(var(--sh) - 396px,35vw,(100vw - 2*var(--marge) - 548px)/1.389)}
.ag-dt{padding-bottom:0}.ag-cad{height:calc(var(--sh) + 45*var(--pas) + 14svh);view-timeline:--ag-sc block}.ag-fixe{position:sticky;top:var(--ht);height:var(--sh);padding-top:98px;display:grid;grid-template-rows:minmax(0,1fr) auto}.ag-bro{height:auto;container-type:size}.page .ag-tps{min-height:178px;padding-bottom:12px}.ag-bro .ag-res{--nh:min(100cqh - 118px,35vw,(100vw - 2*var(--marge) - 580px)/1.389);top:max(34px,(100cqh - 108px - var(--nh))/2)}
}
@media (min-width:1181px) and (min-height:600px) and (prefers-reduced-motion:no-preference) and (max-width:1399px),(min-width:1181px) and (min-height:600px) and (prefers-reduced-motion:no-preference) and (max-height:799px){
.ag-der{--part:100%!important;--nt:376px}.ag-bro .ag-res{--nh:min(100cqh - 118px,(100vw - 2*var(--marge) - var(--nt) - 270px)/1.389);left:calc(50% - 22px)}.ag-fixe{grid-template-columns:minmax(0,1fr) calc(var(--marge) + var(--nt));grid-template-rows:minmax(0,1fr);padding-bottom:26px}.ag-bro{margin-right:0}
.page .ag-tps{grid-template-columns:minmax(0,1fr);align-content:space-between;min-height:0;padding:0 var(--marge) 0 30px}.ag-tps li{padding:0 0 0 16px}.ag-tps p{font-size:16px;line-height:1.38}.page .ag-tps .ag-qd{font-size:16px}.page .ag-tps h3{font-size:23px;margin:1px 0 3px}
.ag-no small{display:none}.ag-no b{text-wrap:balance}.ag-nv{white-space:nowrap}.ag-no0,.ag-no2{max-width:200px}:is(.ag-no1,.ag-no3) b{max-width:112px}.ag-no4 b{max-width:116px;text-wrap:wrap}.ag-no2{top:91%!important}
}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (min-height:600px) and (prefers-reduced-motion:no-preference){
.ag-bro :is(.ag-l,.ag-oms path,.ag-li text,.ag-ou>*,.ag-st>*,.ag-p-d,.ag-p-o,.ag-no :is(b,small,.ag-nv),.ag-dr>span,.ag-fait,.ag-voie),.ag-tps li::before{animation:var(--an,ag-surgit) var(--tf,linear) both;animation-timeline:--ag-sc;animation-range:cover calc(var(--o) + var(--m)*var(--pas)) cover calc(var(--o) + (var(--m) + var(--d))*var(--pas))}
@keyframes ag-surgit{from{opacity:0}}
.ag-bro :is(.ag-l,.ag-oms path){stroke-dasharray:1;--an:ag-trace}@keyframes ag-trace{from{stroke-dashoffset:1;visibility:hidden}1%{visibility:visible}to{stroke-dashoffset:0;visibility:visible}}
.ag-bro :is(.ag-ou>*,.ag-st>*){--an:ag-tamponne}@keyframes ag-tamponne{from{scale:0}70%{scale:1.3}to{scale:1}}
.ag-bro .ag-p-d{--an:ag-monte;--tf:steps(5)}@keyframes ag-monte{from{transform:scaleY(0)}to{transform:none}}
.ag-bro .ag-no :is(b,small,.ag-nv){--an:ag-ecrit}@keyframes ag-ecrit{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 -4px 0)}}
.ag-bro .ag-dr>span{--an:ag-plante}@keyframes ag-plante{from{opacity:0;transform:translateY(-120px) rotate(-20deg)}45%{opacity:1;transform:none}60%{transform:rotate(9deg)}78%{transform:rotate(-5deg)}to{opacity:1;transform:none}}
.ag-bro :is(.ag-fait,.ag-voie){--m:0;--d:${DUREE}}.ag-bro .ag-fait{--an:ag-remplit}@keyframes ag-remplit{from{transform:scaleX(0)}to{transform:none}}.ag-bro .ag-voie{--an:ag-roule}@keyframes ag-roule{from{transform:none}to{transform:translateX(100%)}}
}}
@media (max-width:1180px){
.ag-der{--part:100%!important;--nh:min(62vw,34svh);--ln:36px}.ag-dt{padding-block:40px 22px}.page .ag-der{padding-bottom:22px}.page .ag-dt h2{font-size:clamp(31px,8.4vw,50px)}.ag-dt>p{font-size:18px;margin-top:14px!important}
.ag-h3p>span{display:block}.ag-h3p b{font-weight:inherit;color:var(--lum)}
.ag-bro{z-index:2;margin:0;height:calc(var(--nh) + 96px);box-shadow:0 10px 0 0 var(--ag-om)}.ag-bro .ag-res{top:30px}.ag-tp{left:var(--marge);right:var(--marge);height:60px}.ag-tp .ag-ech{top:12px}.ag-tp .ag-ech ::after{font-size:17px;top:22px}.ag-min{top:4px;height:8px}.ag-fait{top:17px}.ag-tram{top:1px;width:72px}
.ag-bro .ag-no :is(small,u){display:none}.ag-bro .ag-no{width:auto!important;white-space:nowrap;font-size:16px;line-height:1.1}.ag-bro .ag-no b{max-width:none!important}.ag-bro .ag-no b::after{content:attr(data-c)}.ag-bro .ag-no s{font-size:20px}
.ag-bro .ag-no0{right:65.500%!important;top:66%!important}.ag-bro .ag-no2{right:65.500%!important;top:82%!important}.ag-bro .ag-no1{right:auto!important;left:-6.500%!important;top:18%!important;justify-items:start;text-align:left}.ag-bro .ag-no3{left:auto!important;right:-5%!important;top:-9.500%!important;display:flex;gap:8px;align-items:baseline}.ag-bro .ag-no4{left:auto!important;right:11.500%!important;top:67.500%!important;justify-items:end}.ag-bro .ag-no5{left:62%!important;top:51%!important}
.ag-bro .ag-dr>span{height:62px}.ag-bro .ag-dr2>span{height:41px;rotate:-6deg}.ag-bro .ag-dr b{font-size:20px;height:28px;padding:0 17px 0 9px}.ag-bro .ag-dr b::after{content:attr(data-c)}.ag-bro .ag-dr2 b{padding:0 9px 0 17px}
.page .ag-tps{grid-template-columns:minmax(0,1fr);padding:34px var(--marge) 0}.ag-tps li{padding:2px 0 30px 20px}.ag-tps p{font-size:18px}
}
@supports (animation-timeline:view()){@media (max-width:1180px) and (max-height:1600px) and (min-height:600px) and (prefers-reduced-motion:no-preference){
.ag-der{--pas:17px;--o:calc(100svh - 140px);--hb:calc(var(--nh) + 96px)}.ag-cad{view-timeline:--ag-sc block}.ag-bro{position:sticky;top:56px}
.page .ag-tps{padding-top:0}.ag-tps li{min-height:calc(var(--n)*var(--pas));padding:0 0 10px 20px}.ag-tps li>div{position:sticky;top:calc(56px + var(--hb) + 22px);padding-top:26px}
}}
`;
