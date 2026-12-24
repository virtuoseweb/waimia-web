import { FORMES_T, COTES_T, cssFactures, facture } from './guide-factures.mjs'; import { cotes } from './billet-modele.mjs'; import { bouge } from './guide-classeur.mjs'; import { chemises } from './guide15-formes.mjs';

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], date = (s) => { const m = /(\d{1,2})(er)?\s+(\p{L}+)\s+(\d{4})/u.exec(s.replace(/&nbsp;/g, ' ')); return { j: m[1] + (m[2] || ''), m: m[3], a: +m[4], n: +m[4] * 12 + MOIS.indexOf(m[3]) }; };
const frise = (b) => { const D = b.liste.map(([x]) => date(x)), n = D[1].n - D[0].n, fait = Math.max(0, Math.min(n, b.maintenant - D[0].n + 1)), mois = `<span class="gfr-mois" style="--n:${n};--r:${n > 8 ? Math.ceil(n / 2) : n}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<span${i < fait ? ' class="gfr-p"' : ''} style="--i:${i}">${MOIS[(D[0].n + i) % 12][0].toUpperCase()}${i < fait ? '<svg viewBox="0 0 44 44" focusable="false"><path class="gfr-v" pathLength="1" d="M9 24L19 34L39 6"/></svg>' : ''}</span>`).join('')}</span>`;
  return `<div class="bi-large gfr" data-visuel><ol>${b.liste.map(([, x], i) => { const d = D[i]; return `<li class="${d.n <= b.maintenant ? 'gfr-la' : 'gfr-pas'}"><div class="gfr-f"><p class="gfr-m">${d.j} ${d.m}</p><p class="gfr-a">${d.a}</p></div>${i ? '' : mois}<p class="gfr-x">${x}</p></li>`; }).join('')}</ol>${b.pied ? `<p class="gfr-n">${b.pied}</p>` : ''}</div>`; };
const cssFrise = `.gu-prose .gfr ol{position:relative;list-style:none;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,268px));justify-content:space-between}.gfr li{display:grid;gap:18px;align-content:start;padding:0!important}.gfr li::before{display:none!important}
.gfr-f{position:relative;display:grid;background:var(--papier);box-shadow:-9px 11px 0 var(--b90),inset 0 0 0 3px var(--champ);text-align:center;padding-bottom:14px}.gu-p .gfr-f{box-shadow:-9px 11px 0 var(--b76),inset 0 0 0 3px var(--champ)}.gfr-la .gfr-f{background:var(--lum)}
.gu-prose .gfr-m{position:relative;background:var(--champ);color:var(--sur-champ);font-weight:800;font-size:21px;line-height:1.2;padding:22px 12px 13px}.gfr-m::before,.gfr-m::after{content:"";position:absolute;top:-12px;left:26%;width:12px;height:26px;border-radius:6px;background:var(--b76)}.gfr-m::after{left:auto;right:26%}
.gu-prose .gfr-a{font:800 clamp(72px,7.1vw,100px)/1 var(--titre);letter-spacing:-.05em;color:var(--champ);padding:16px 0 6px}.gu-prose .gfr-x{color:var(--encre);font-weight:700;font-size:19px;line-height:1.4}
.gfr-mois{position:absolute;left:304px;right:304px;top:6px;display:grid;grid-template-columns:repeat(var(--r),minmax(0,1fr));gap:12px 9px}.gfr-mois>span{position:relative;display:grid;place-items:center;height:72px;padding-top:13px;font:800 20px/1 var(--titre);color:var(--encre);background:linear-gradient(var(--b64),var(--b64)) 0 0/100% 13px no-repeat,var(--papier);box-shadow:-5px 6px 0 var(--b90)}.gu-p .gfr-mois>span{box-shadow:-5px 6px 0 var(--b76)}.gfr-mois .gfr-p{color:var(--encre-2);background:linear-gradient(var(--champ),var(--champ)) 0 0/100% 13px no-repeat,var(--b90)}
.gfr-mois svg{position:absolute;inset:14px 2px 0;width:calc(100% - 4px);height:calc(100% - 12px);overflow:visible}.gfr-v{fill:none;stroke:var(--champ);stroke-width:6;stroke-linecap:round;stroke-linejoin:round}.gu-prose .gfr-n{font-size:16px;line-height:1.5;max-width:52em;margin-top:26px}
@media (max-width:1240px){.gu-prose .gfr ol{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,auto);gap:0 28px}.gfr li{grid-row:1/-1;grid-template-rows:subgrid;gap:0}.gfr li:not(:has(.gfr-mois)) .gfr-x,.gfr-x{grid-row:3}.gfr-mois{position:static;grid-row:2;width:calc(200% + 28px);grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:6px;margin:30px 0 20px}.gfr-mois>span{height:52px;font-size:18px}}
@media (max-width:900px){.gu-prose .gfr ol{gap:0 16px}.gu-prose .gfr-m{font-size:17px;padding:17px 4px 9px}.gu-prose .gfr-a{font-size:min(15.4vw,104px);padding:12px 0 2px}.gu-prose .gfr-x{font-size:17px;line-height:1.36}.gfr-mois{width:calc(200% + 16px);gap:4px;margin:26px 0 16px}.gfr-mois>span{height:40px;font-size:16px;padding-top:8px;background-size:100% 8px,auto;box-shadow:-3px 4px 0 var(--b90)}.gu-p .gfr-mois>span{box-shadow:-3px 4px 0 var(--b76)}.gfr-mois svg{inset:8px 0 0;width:100%;height:calc(100% - 6px)}.gfr-v{stroke-width:7}}`;

const OMBRE = '<path class="fa-o" d="M-10 12H290V412H-10Z"/>';
const bande = (b) => FORMES_T.bande(b).replace('<g transform="translate(40 -30) rotate(3)">', `<g transform="translate(40 -30) rotate(3)">${OMBRE}`)
  .replace(/(<circle class="fa-r" cx="76" cy="356" r="31"\/><path class="fa-r" d="M61 356L73 369L93 343"\/>)/, '<g transform="translate(0 11)">$1</g>');
const cssBande = `.gu-prose .gb ol{clip-path:inset(0 calc(var(--bd)*-1) 0 calc(var(--gg)*-1))}.gu-prose .gb ol::before{margin-left:calc(var(--gg)*-1 - 720px)}@media (max-width:1240px){.gu-prose .gb ol{clip-path:none}}`;

const croise = (b) => { const poser = (h, n, x) => h.replace(`<span class="gx-tir gx-tir-${n}" aria-hidden="true">`, `<span class="gx-tir gx-tir-${n}" aria-hidden="true"><span>${x}</span>`); return poser(poser(FORMES_T.croise(b), 'c', b.tetes[2]), 'l', b.lignes[1][0]); };
const cssCroise = `.gx{grid-template-columns:minmax(0,360px) minmax(0,1fr);gap:0 40px}.gx-fig{padding-right:128px}
.gx-tir{left:calc(100% - 66px);width:178px;height:50px;background:radial-gradient(circle at calc(100% - 15px) 50%,var(--b52) 0 5px,transparent 5.6px),var(--b90)}.gx-tir-c{top:calc(37% - 25px)}.gx-tir-l{top:calc(63.500% - 25px)}.gx-tir>span{position:absolute;left:74px;right:24px;top:50%;translate:0 -50%;font-weight:800;font-size:16px;line-height:1.12;color:var(--encre)}.gx-tir:hover{background-color:var(--papier)}
.gx:has(.gx-c1:checked) .gx-tir-c,.gx:has(.gx-l1:checked) .gx-tir-l{translate:14px}
@media (max-width:1240px){.gx{grid-template-columns:minmax(0,1fr);gap:38px 0}.gx-fig{padding:26px 132px 22px 34px}.gx-f{width:210px}}@media (max-width:900px){.gx-fig{padding:22px 128px 18px 22px}.gx-f{width:min(100%,186px)}}`;

const SUITE = [3, 6, 1, 7, 2, 0, 9, 4, 5, 1, 8, 3, 0, 6, 2, 5, 7, 1, 4, 9, 3, 0, 8, 6, 5, 2, 7], FAUX = { 9: 7, 10: 2, 17: 0, 22: 1, 23: 3 };
const rangee = (recue) => { let h = '', g = '', d = 0; SUITE.forEach((s, k) => { g += k in FAUX ? `<b class="s${recue ? FAUX[k] : s} gi-d" style="--i:${d++}"></b>` : `<b class="s${s}"></b>`; if (k % 4 === 3 || k === 26) { h += `<span>${g}</span>`; g = ''; } }); return `<div class="gi-l" aria-hidden="true">${h}</div>`; };
const iban = (b) => { let k = 1; return FORMES_T.iban(b).replace(/<div class="gi-l" aria-hidden="true">[\s\S]*?<\/div>/g, () => rangee(k--)); };
const cssIban = `.gu-prose .bi-large.gi{--y:calc(var(--h)*.35);--hr:calc(var(--gl) + 44px)}
.gi-calque{height:calc(var(--y) + 40px);left:calc(var(--gg) - 26px);right:calc(var(--bd) - 26px);--dx:26px}.gi-calque::before{opacity:1;background:var(--papier);box-shadow:-9px 7px 0 color-mix(in srgb,var(--nuit) 62%,transparent)}.gi-calque>.gi-l{left:var(--dx);right:var(--dx);bottom:0}.gi-m{height:calc(100% - var(--hr) - 6px)}
.gi-fiche{color:var(--nuit);background:var(--b90)}.gi-fiche::before{background:var(--b90)}
.gi-l .gi-d::after{inset:-11px -1px}.gi-calque .gi-t{left:calc(var(--dx) - 14px);bottom:calc(var(--hr) + 2px)}.gu-prose .gi-fiche .gi-t{background:var(--b90)}.gu-prose .gi-v{bottom:78px}
@media (max-width:900px){.gu-prose .bi-large.gi{--gl:clamp(28px,8.4vw,44px);--hr:calc(var(--gl) + 36px);--y:178px;--h:calc(var(--y) + var(--hr) + 396px)}.gu-prose .gi-v{bottom:226px}.gi-calque{--dx:8px;left:calc(var(--gg) + 6px - var(--dx));right:calc(var(--bd) + 4px - var(--dx));height:calc(var(--y) + 40px)}.gi-m{height:calc(100% - var(--hr) - 4px)}
.gi-calque>.gi-l{left:var(--dx);right:var(--dx);bottom:0}.gi-l{grid-template-columns:repeat(6,4fr) 3fr;gap:0 1.5%}.gi-l>span:last-child{grid-template-columns:repeat(3,minmax(0,1fr))}.gi-l b{padding:8px 9%}.gi-l .gi-d::after{inset:-10px 0}.gi-calque .gi-t{left:calc(var(--dx) - 4px);bottom:calc(var(--hr) + 2px)}}`;

const avion = '<g transform="translate(296 302)"><path class="fa-o" d="M53 12L-7 32L11 38L16 55L20 44L31 62Z"/><path class="fa-p2" d="M60 2L25 33L37 53Z"/><path class="fa-e" d="M60 2L17 28L22 46L25 33Z"/><path class="fa-p" d="M60 2L0 22L17 28Z"/><path class="fa-1" d="M14 20.500L35 13.500L36.500 16.500L18 23Z"/></g>';
const gestes = (b) => FORMES_T.gestes(b).replace(/<\/ol>(?![\s\S]*<\/ol>)/, `</ol><span class="gg-avion" data-visuel aria-hidden="true"><svg viewBox="-8 0 70 64" focusable="false">${avion.replace(' transform="translate(296 302)"', '')}</svg></span>`).replace(/<g transform="translate\(300 296\)">[\s\S]*?<\/g>(?=<\/svg>)/, avion).replace(/<path class="fa-l gg-l"/g, (() => { let i = 0; return () => `<path style="--i:${i++}" class="fa-l gg-l"`; })());
const cssGestes = `.gg-l{transform-box:fill-box;transform-origin:0 50%}.gg-avion{display:none}@media (max-width:900px){.gg-avion{display:block;justify-self:end;width:180px;margin:-6px 14px -14px}.gg-avion .fa-p{fill:var(--b90)}.gg-avion .fa-p2{fill:var(--b76)}.gg-avion .fa-e{fill:var(--b52)}.gg-avion svg{display:block;width:100%;height:auto;overflow:visible}}`;

const heures = (b) => { let i = 0; return FORMES_T.heures(b).replace(/<tr( class="gh-f")? style="/g, (m, c) => `<tr${c || ''} style="--i:${i++};`); };
const cssHeures = `.gh-b{position:relative;z-index:1}`;

const controles = (b) => FORMES_T.controles(b).replaceAll('<path class="go-v" ', '<path class="go-v" pathLength="1" ');

const PIECE = ['total', 'champs', 'iban'];

export const FORMES_F = { ...FORMES_T, frise, bande, croise, iban, gestes, heures, controles, chemises: (b) => chemises(b, (i) => facture({ ligne: PIECE[i % 3], vue: '0 0 300 400' })) };
export const COTES_F = { ...COTES_T, frise: () => cotes(520, 34, 0, 424, 34, 0), gestes: (b) => { const c = COTES_T.gestes(b); return { ...c, h: c.h + 140 }; }, croise: () => cotes(772, 56, 481, 440, 94, 56), iban: () => cotes(640, 42, 0, 720, 5, 0) };

export const cssFactures15 = `${cssFactures}
${cssFrise}${cssBande}${cssCroise}${cssIban}${cssGestes}${cssHeures}
/* ---------- le mouvement ---------- */
@keyframes gu-trace{from{stroke-dasharray:1 1;stroke-dashoffset:1}to{stroke-dasharray:1 1;stroke-dashoffset:0}}@keyframes gu-etire{from{scale:0 1}}
${bouge(`
/* par où commencer : la fiche transparente vient se poser sur la facture, une fois */
.gd-fig{view-timeline:--gd block}.gd-calque{--dx:46px;--dy:-120px;--dr:15deg;animation:gu-place linear both;animation-timeline:--gd;animation-range:cover 120px cover 380px}
/* la frise : les mois écoulés se cochent, un par un */
.gfr-mois{view-timeline:--gfr block}.gfr-v{animation:gu-trace linear both;animation-timeline:--gfr;animation-range:cover calc(150px + var(--i,0)*62px) cover calc(206px + var(--i,0)*62px)}
/* la bande : la pellicule vient de la droite et s'arrête sur la première image */
@media (min-width:1241px){.gu-prose .gb ol{view-timeline:--gb block}.gu-prose .gb ol::before,.gb-v{animation:gb-file linear both;animation-timeline:--gb;animation-range:cover 30px cover 400px}@keyframes gb-file{0%{translate:720px 0;animation-timing-function:cubic-bezier(.3,.2,.35,1)}100%{translate:0 0}}}
@media (max-width:1240px){.gb-v{--dx:-34px;--dr:-3deg;animation:gu-place linear both;animation-timeline:view();animation-range:cover 20px cover 240px}}
/* ce que l'équipe garde est surligné, d'un bout à l'autre */
@media (min-width:1241px){.gb-e dd{background:linear-gradient(var(--lum),var(--lum)) 0 0/100% 100% no-repeat;animation:gu-teinte linear both;animation-timeline:view();animation-range:cover calc(60px + var(--i,1)*34px) cover calc(110px + var(--i,1)*34px)}@keyframes gu-teinte{from{background-size:0% 100%}}}
/* les tirettes sortent de derrière la facture */
.gx-f{view-timeline:--gx block}.gx-tir{--dx:-92px;animation:gu-place linear both;animation-timeline:--gx;animation-range:cover 210px cover 330px}.gx-tir-l{animation-range:cover 300px cover 420px}.gx-tir>span{animation:gx-dit linear both;animation-timeline:--gx;animation-range:cover 210px cover 330px}.gx-tir-l>span{animation-range:cover 300px cover 420px}@keyframes gx-dit{0%,96%{visibility:hidden}97%,100%{visibility:visible}}
/* l'IBAN : la facture se pose, les paires s'allument, le verdict tombe, la main décroche */
.gi-calque{animation-range:cover 10% cover 33%}@keyframes gi-pose{0%{transform:translate(-5%,calc(var(--y)*-1.05)) rotate(-4deg);animation-timing-function:cubic-bezier(.35,.1,.3,1)}100%{transform:none}}
.gi-l .gi-d::after{animation-name:gi-paire;transform-origin:50% 0;animation-range:cover calc(34% + var(--i)*2.300%) cover calc(35.700% + var(--i)*2.300%)}.gi-fiche .gi-d::after{animation-range:cover calc(35% + var(--i)*2.300%) cover calc(36.700% + var(--i)*2.300%)}@keyframes gi-paire{from{scale:1 0}}
.gu-prose .gi-v{transform-origin:0 100%;animation-range:cover 47.500% cover 50%}@keyframes gi-stop{0%{visibility:hidden;scale:1.4;rotate:-7deg}1%{visibility:visible}100%{visibility:visible;scale:1;rotate:0deg}}
/* les quatre factures à revoir s'allument l'une après l'autre */
.gg-v{view-timeline:--gg block}.gg-l{animation:gu-etire linear both;animation-timeline:--gg;animation-range:cover calc(250px + var(--i,0)*58px) cover calc(300px + var(--i,0)*58px)}
/* l'avion se pose, venu du bord de la feuille */
.gg-avion{--dx:86px;--dy:-34px;--dr:16deg;animation:gu-place linear both;animation-timeline:view();animation-range:cover 20px cover 220px}
/* les heures retirées tombent de la première barre */
.gh tbody tr:not(:first-child) .gh-b{animation:gu-place linear both;animation-timeline:view();animation-range:cover calc(60px + var(--i)*12px) cover calc(240px + var(--i)*12px)}@media (min-width:901px){.gh tbody tr:not(:first-child) .gh-b{--dy:calc(var(--i)*-77px)}}@media (max-width:900px){.gh tbody tr:not(:first-child) .gh-b{transform-origin:100% 50%;animation-name:gu-etire}.gh tbody tr.gh-f .gh-b{transform-origin:0 50%}}
/* ce qui reste coché se coche */
.go li{view-timeline:--go block}.go-v{animation:gu-trace linear both;animation-timeline:--go;animation-range:cover 60px cover 190px}.go li:nth-child(3n+2) .go-v{animation-range:cover 130px cover 260px}.go li:nth-child(3n) .go-v{animation-range:cover 200px cover 330px}`)}`;
