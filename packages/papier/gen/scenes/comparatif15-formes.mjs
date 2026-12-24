import { ht, som, cotes, nu } from './billet-modele.mjs'; import { camps, face, feuillets, cases, duo, affichesC, FORMES_C, COTES_C } from './comparatif-formes.mjs'; import { bouge } from './comparatif-calques.mjs'; import { niveau, fiole, accrochee } from './comparatif15-regle.mjs';
const n2 = (x) => +x.toFixed(3), OMBRE = 'color-mix(in srgb,var(--nuit) 26%,transparent)';

const fond = (h) => h.replace(/(<div class="cq-couches" aria-hidden="true">)(<span class="cq-a"><span class="cq-i">)([\s\S]*?)(<\/span><\/span><span class="cq-b">)/, '$1<span class="cq-base">$3</span>$2$3$4');
export const camps15 = (b) => { const h = fond(camps(b)); if (!b.etats) return h; const E = Object.entries(b.etats), k = h.indexOf('<div class="cq-dit-z">'), l = h.slice(0, k).replace('<ul class="cq-fs puces">', `<div class="cq-dit" role="status"><p class="cq-dit-e">${b.etiquette}</p>${E.map(([e, x]) => `<p class="cq-dit-t" data-etat="${e}">${x.t}</p>`).join('')}</div><ul class="cq-fs puces">`); return `${l}<div class="cq-dit-p" aria-live="polite">${E.map(([e, x]) => `<p data-etat="${e}">${x.p}</p>`).join('')}</div></div></div>`; };

export const face15 = (b) => { const h = face(b), g = b.gagne || []; if (b.de.length !== 2 || !g.some((x) => x?.length)) return h; const [a, z] = h.split('<tbody>'); let k = 0; return `${a}<tbody>${z.replace(/<\/th>/g, () => { const x = g[k++] || []; return `${niveau(x.length ? (x[0] ? ' cq-nv-d' : ' cq-nv-g') : '')}</th>`; })}`; };

const valeurs = (b) => b.lignes.map((l) => +nu(l.at(-1)).replace(/&nbsp;|\s/g, '').replace(/[^\d]/g, ''));
const pile = (x, c) => `<g class="cq-pi cq-pi-${c}">${Array.from({ length: 9 }, (_, i) => { const d = [0, 3, -2, 1, -3, 2, 0, -2, 1][i], y = 236 - i * 18; return `<path class="pi-t" d="M${x - 62 + d} ${y}h124v14h-124Z"/><path class="pi-f" d="M${x - 62 + d} ${y}h124v4.500h-124Z"/><path class="pi-o" d="M${x - 62 + d} ${y}h26v14h-26Z"/>`; }).join('')}</g>`;
const piles = () => { const T = { f: 62, h: 17, w: 48, k: 11 }, L = 214, p = (c, d) => `<path class="${c}" d="${d}"/>`; return `<svg class="rg rg-f cq-piles" viewBox="0 0 480 268" aria-hidden="true" focusable="false"><clipPath id="cq-cp"><path d="M-40 -80H520V250H-40Z"/></clipPath><path class="rg-om" d="M24 250H456V262H24Z"/><g clip-path="url(#cq-cp)">${pile(104, 'a')}${pile(376, 'b')}<g transform="translate(240 74)"><g class="cq-pi-r">${p('rg-ha', `M${-L} -17l10 -8H${L + 10}L${L} -17Z`)}${p('rg-bo', `M${L} -17l10 -8v34L${L} 17Z`)}${p('rg-fa', `M${-L} -17H${L}V17H${-L}Z`)}${p('rg-tr', `M${-L + 22} -6h70v12h-70Z`)}${p('rg-tr', `M${L - 92} -6h70v12h-70Z`)}${fiole(T)}</g></g></g></svg>`; };
export const somme15 = (b) => { const v = valeurs(b), max = Math.max(...v); return `<div class="bi-large cq-somme${b.pareil ? ' cq-so-p' : ''}" data-visuel><table>${b.legende ? `<caption>${b.legende}</caption>` : ''}<thead><tr>${b.tetes.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${b.lignes.map((l, i) => `<tr><th scope="row">${l[0]}</th><td class="cq-so-c">${l[1]}</td><td class="cq-so-v"><b>${l[2]}</b><span class="cq-so-b" style="--v:${n2(v[i] / max)}"></span></td></tr>`).join('')}</tbody></table>${b.pareil ? piles() : ''}</div>`; };

const casesDe = (l) => { let q = 1; const tot = 10; return l.map((x, i) => { const s = nu(x).toLowerCase(), j = /^jours? (\d+)(?: (?:et|à) (\d+))?/.exec(s), w = /^semaine (\d+)/.exec(s); let a = q, z = q; if (j) { a = +j[1]; z = +(j[2] || j[1]); } else if (/dernier/.test(s)) { a = z = tot; } else if (w) z = Math.min(+w[1] * 5, l.slice(i + 1).some((y) => /dernier/i.test(y)) && +w[1] * 5 >= tot ? tot - 1 : tot); q = z + 1; return [a, z]; }); };
export const calendrier15 = (b) => { const C = casesDe(b.liste.map((x) => x.quand)); return `<ol class="bi-large cq-essai puces" style="--n:${b.liste.length}" data-visuel>${b.liste.map((x, i) => { const [a, z] = C[i]; return `<li><span class="cq-es-j" aria-hidden="true">${Array.from({ length: Math.max(1, z - a + 1) }, (_, k) => `<span style="--i:${a + k}"></span>`).join('')}</span><p class="cq-es-q">${x.quand}</p><h3>${x.t}</h3><p>${x.d}</p></li>`; }).join('')}</ol>`; };

export const affiches15 = affichesC;
export const finC = (etats, etiquette) => `<div class="cq-fin" data-visuel><div aria-hidden="true">${accrochee()}</div>${etats ? `<div class="cq-rappel"><p>${etiquette}</p>${etats.map(([e, x]) => `<p class="cq-ra-t" data-etat="${e}">${x}</p>`).join('')}</div>` : ''}</div>`;

const fixe = (f) => (b) => { const h = f(b); return /[€$]/.test(h) ? h.replace('class="bi-large ', 'class="bi-large cq-fixe ') : h; };
export const FORMES_15C = { ...FORMES_C, camps: camps15, face: face15, somme: somme15, calendrier: calendrier15, feuillets: fixe(feuillets), cases: fixe(cases), duo: fixe(duo) };
export const COTES_15C = { ...COTES_C,
  camps: (b) => (b.etats ? cotes(34 + 60 + 84 + som(b.liste, (x) => 38 + Math.max(36, ht(x.t, 17, 280, 22.500))) + 150, 34, 0, 34 + 230 + som(b.liste, () => 58) + 120, 34, 0) : COTES_C.camps(b)),
  calendrier: (b) => cotes(34 + som(b.liste, (x) => 96 + ht(x.t, 21, 300, 25, 800) + ht(x.d, 17, 300, 24.6)), 34, 0, 34 + 250, 34, 0),
  somme: (b) => (b.pareil ? cotes(34 + 560, 300, 0, 34 + 300, 40, 0) : cotes(34 + 330, 60, 0, 34 + 260, 60, 0)) };

export const cssFormes15C = `
/* ---------- le grand moment ---------- */
.cq .cq-prose .cq-camps{--f:inherit}.cq .cq-prose .cq-camps.cq-k3{--am:0cqw}
.cq-base{position:absolute;inset:0;background:linear-gradient(90deg,var(--ca) 0 12px,transparent 0 calc(100% - 12px),var(--cb) 0) var(--cc)}.cq-base .cq-grands{color:var(--papier)}
.cq .cq-prose .cq-jeu{padding-bottom:clamp(34px,5vh,52px)}.cq-jeu .cq-table{gap:14px;margin-top:calc(var(--g)*.96*var(--gk) + clamp(18px,2.6vh,28px))}.cq-jeu .cq-fs{gap:8px}.cq-jeu .cq-p label{padding:7px 20px 7px 16px}.cq-jeu .cq-p .gu-coche{width:34px;height:34px}.cq-jeu .cq-p label>span{font-size:18.500px;line-height:1.26}
/* le verdict : une ligne, au-dessus de la liste, qui reste en haut de l'écran tant qu'on coche ; sa raison se lit sous la liste */
.cq .cq-dit{position:sticky;bottom:auto;top:calc(var(--bar) + 56px);z-index:4;margin:0 -100px 4px;padding:20px 34px 15px 214px;min-height:64px;box-sizing:border-box;align-items:center;box-shadow:-9px 11px 0 ${OMBRE}}.cq .cq-dit-e{left:-14px;top:50%;translate:0 -50%;rotate:-2deg;padding:8px 26px 10px}.cq .cq-dit-t{grid-area:1/1;visibility:hidden;margin:0!important;font-size:clamp(23px,2vw,28px);line-height:1.12;text-wrap:balance}
.cq-prose .cq-dit-p{position:relative;margin:4px -100px 0;padding:20px 34px 22px;background:var(--papier);box-shadow:-9px 11px 0 ${OMBRE}}.cq-prose .cq-dit-p p{position:absolute;visibility:hidden;margin:0!important;max-width:none;font-size:18px;line-height:1.5;color:var(--encre)}.cq-dit-p a{color:var(--lien);font-weight:700}
.cq .cq-jeu .cq-p :is(input,a){scroll-margin-block:calc(var(--bar) + 150px) 60px}
/* l'étiquette du camp est derrière le feuillet : elle en sort du côté du nom que la phrase favorise */
.cq-jeu .cq-p{isolation:isolate}.cq-jeu .cq-p-c{z-index:-1}.cq-jeu .cq-p>label,.cq-jeu .cq-p>.cq-p-r{background:inherit}
/* ---------- le tableau : la ligne gagnante sort de la feuille et rejoint son camp ---------- */
.cq-face tbody th .cq-nv{margin:9px auto 0}.cq-nv-g{--v:1}.cq-nv-d{--v:-1}
/* ---------- l'opération ---------- */
.cq-somme{display:grid;gap:30px 64px;align-items:center}.cq-so-p{grid-template-columns:minmax(0,1.24fr) minmax(0,1fr)}@media (min-width:901px){.cq-so-p tbody th{width:19%}.cq-so-p .cq-so-c{width:47%}.cq-so-p tbody :is(th,td){padding:20px 14px 20px 0}.cq-so-p :is(tbody th,.cq-so-c){font-size:18px}}.cq .cq-so-v>b{display:block;font:800 clamp(34px,3.1vw,46px)/1 var(--titre);letter-spacing:-.03em;color:var(--encre)}.cq .cq-so-v>.cq-so-b{display:block;width:calc(var(--v)*100%);height:12px;margin-top:14px;background:var(--b76)}.cq .cq-so-v>.cq-so-b::before{content:none}
.cq-piles{width:100%;height:auto;--tr:var(--pl)}.cq-pi-a{--p1:var(--ca);--p2:color-mix(in srgb,var(--ca) 45%,var(--papier));--p3:var(--sa)}.cq-pi-b{--p1:var(--cb);--p2:color-mix(in oklab,var(--cb) 62%,var(--ca));--p3:var(--sb)}.pi-t{fill:var(--p1);stroke:var(--fs);stroke-width:2.5}.pi-f{fill:var(--p2)}.pi-o{fill:var(--p3)}
/* ---------- des papiers scotchés, tous du même papier : aucun n'est un camp ---------- */
.cq .cq-feuillets li{--e:var(--b90)!important}.cq .cq-pale .cq-feuillets li{--e:var(--papier)!important}
/* ---------- l'essai ---------- */
.cq-prose ol.cq-essai{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:0 10px;padding:0}.cq-prose .cq-essai>li{display:grid!important;grid-template-rows:auto auto auto 1fr;gap:8px;align-content:start;padding:0}.cq-prose .cq-essai>li::before{display:none}
.cq-es-j{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px;height:54px;margin-bottom:8px}.cq-es-j>span{position:relative;background:var(--b90);box-shadow:inset 0 0 0 3px var(--b64)}.cq-es-j>span::before{content:"";position:absolute;inset:0;background:var(--b52)}.cq-essai>li:last-child .cq-es-j>span::before{background:var(--lum);box-shadow:inset 0 0 0 3px var(--encre)}
.cq-prose .cq-es-q{font-weight:800;font-size:17px;line-height:1.3;color:var(--encre)}.cq-prose .cq-essai h3{margin:0!important;font-size:21px;line-height:1.18;color:var(--encre);padding-right:14px;text-wrap:balance}.cq-prose .cq-essai h3+p{font-size:17px;line-height:1.46;padding-right:16px}
/* ---------- la fin ---------- */
.cq .cq-fin{width:min(100%,400px);aspect-ratio:auto;margin:26px 0 0;container-type:normal;rotate:none;box-shadow:none}.cq-fin .rg{width:100%;height:auto}
.cq-rappel{position:relative;display:grid;margin-top:14px;padding:30px 24px 20px;background:var(--papier);box-shadow:-7px 9px 0 ${OMBRE}}.cq-pale .cq-rappel,.cq-faq .cq-rappel{background:var(--b90)}.cq-rappel>p:first-child{position:absolute;left:18px;top:-16px;margin:0;padding:5px 22px 7px;background:var(--lum);font-size:16px;line-height:1.25;font-weight:700;color:var(--encre);rotate:-1.4deg}.cq .cq-rappel>.cq-ra-t{grid-area:1/1;position:absolute;visibility:hidden;margin:0;font:800 22px/1.18 var(--titre);letter-spacing:-.014em;color:var(--encre);text-wrap:balance}
@media (max-width:1240px){.cq .cq-dit,.cq-prose .cq-dit-p{margin-inline:-48px}}
@media (max-width:900px){
.cq-jeu .cq-table{margin-top:calc(var(--gm)*.96*var(--gmk) + 18px);gap:10px}.cq .cq-jeu .cq-p{margin-top:24px}.cq-jeu .cq-fs>:first-child{margin-top:26px!important}.cq-jeu .cq-p label{padding:9px 12px 10px;gap:12px}.cq-jeu .cq-p label>span{font-size:17px}.cq .cq-p-r>p{padding-left:58px}
.cq .cq-dit{top:calc(var(--bar) + 50px);margin:4px -8px 0;padding:40px 16px 13px;min-height:78px}.cq .cq-dit-e{left:8px;top:6px;translate:none;padding:3px 20px 5px;font-size:16px;rotate:-1deg}.cq .cq-dit-t{font-size:20.500px;line-height:1.16}.cq-prose .cq-dit-p{margin:14px -8px 0;padding:16px 16px 18px}.cq-prose .cq-dit-p p{font-size:17px;line-height:1.45}
.cq .cq-jeu .cq-p :is(input,a){scroll-margin-block:calc(var(--bar) + 170px) 40px}
.cq-face tbody th{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.cq-face tbody th .cq-nv{margin:0;--w:60px;--b:19px;height:18px}.cq-face tbody th .cq-nv>span{height:10px}.cq-face:not(.cq-f2) tbody th{display:block}
.cq-so-p{grid-template-columns:minmax(0,1fr)}.cq-piles{width:min(100%,340px);justify-self:center}.cq-somme .cq-so-v{grid-column:1/-1}.cq .cq-so-v>.cq-so-b{margin-top:10px}
.cq-prose ol.cq-essai{grid-template-columns:minmax(0,1fr);gap:26px}.cq-es-j{grid-auto-columns:46px;height:46px;margin-bottom:4px}.cq-prose .cq-essai h3{font-size:20px}
.cq .cq-fin{width:min(100%,360px);margin:14px auto 6px}}
/* ---------- le mouvement ---------- */
${bouge(`
/* les deux encres se referment avant que les noms arrivent : la page est à deux couleurs quand on lit */
.cq-camps .cq-couches>:is(.cq-a,.cq-b),.cq-camps .cq-couches>:is(.cq-a,.cq-b)>.cq-i,.cq-camps .cq-ab>.cq-b,.cq-camps .cq-ab .cq-i{animation-range:entry 0% entry 42%!important}
.cq-ranges .cq-p{animation:gu-place linear both;animation-timeline:view();animation-range:cover 10px cover 190px}.cq-ranges .cq-col1 .cq-p{--dx:-46px}.cq-ranges .cq-col:last-child .cq-p{--dx:46px}.cq-ranges.cq-k3 .cq-col2 .cq-p,.cq-ranges .cq-colr .cq-p{--dx:0px;--dy:36px}
.cq-f2 .cq-fa-0::before{transform-origin:100% 50%}.cq-f2 .cq-fa-1::before{transform-origin:0 50%}.cq-f2 .cq-g::before,.cq-f2 thead :is(.cq-fa-0,.cq-fa-1)::before{animation:cq-rejoint linear both;animation-timeline:view();animation-range:cover 60px cover 330px}@keyframes cq-rejoint{from{scale:.74 1}}
.cq-face .cq-nv>span{animation:cq-penche linear both;animation-timeline:view();animation-range:cover 70px cover 300px}@keyframes cq-penche{0%{translate:0}35%{translate:calc(var(--v,.6)*7px)}100%{translate:calc(var(--v,0)*(var(--b)/2 - var(--w)/2 + 5px))}}
.cq-jeu .cq-p-c{animation:gu-place linear both;animation-timeline:view();animation-range:entry 0% entry 100%}.cq-jeu .cq-p0 .cq-p-c{--dx:100%}.cq-jeu .cq-p1 .cq-p-c{--dx:-100%}
.cq-face:is(.cq-f3,.cq-f4) thead :is(.cq-fa-0,.cq-fa-1,.cq-fa-2,.cq-fa-3)::before{transform-origin:0 50%;animation:cq-rejoint linear both;animation-timeline:view();animation-range:cover 60px cover 330px}
.cq-face:not(:has(.cq-nv)) tbody th::after{content:"";position:absolute;left:0;bottom:-3px;width:100%;height:5px;background:var(--b52);transform-origin:0 50%;animation:cq-etire linear both;animation-timeline:view();animation-range:cover 40px cover 300px}
.cq-somme:not(.cq-so-p) .cq-so-b{transform-origin:0 50%;animation:cq-etire linear both;animation-timeline:view();animation-range:cover 30px cover 330px}@keyframes cq-etire{from{scale:0 1}}
.cq-piles{view-timeline:--piles block}.cq-piles :is(.cq-pi,.cq-pi-r){animation:cq-pa linear both;animation-timeline:--piles;animation-range:cover 16% cover 40%}.cq-pi-a{animation-name:cq-pi-a!important}.cq-pi-b{animation-name:cq-pi-b!important}.cq-pi-r{animation-name:cq-pi-r!important}@keyframes cq-pi-a{0%{translate:0 72px}45%{translate:0 18px}75%,100%{translate:0 0}}@keyframes cq-pi-b{0%,20%{translate:0 72px}70%{translate:0 14px}100%{translate:0 0}}@keyframes cq-pi-r{0%{translate:0 72px;rotate:0deg}45%{translate:0 37px;rotate:8.500deg}72%{translate:0 6px;rotate:2.600deg}100%{translate:0 0;rotate:0deg}}
.cq-feuillets>li{animation:cq-pose linear both;animation-timeline:view();animation-range:cover calc(10px + var(--k,0)*46px) cover calc(230px + var(--k,0)*46px)}.cq-feuillets>:nth-child(2){--k:1;--ro:.6deg}.cq-feuillets>:nth-child(3){--k:2;--ro:-.3deg}.cq-feuillets>:nth-child(4){--k:3}@keyframes cq-pose{from{translate:0 60px;rotate:3.4deg}}
.cq-cases{animation:cq-pose-c linear both;animation-timeline:view();animation-range:cover 10px cover 250px}@keyframes cq-pose-c{from{translate:54px 0;rotate:1.6deg}}
.cq-duo>section{animation:cq-serre linear both;animation-timeline:view();animation-range:cover 10px cover 250px}.cq-duo>.cq-duo-0{--dx:-58px}.cq-duo>.cq-duo-1{--dx:58px}@keyframes cq-serre{from{translate:var(--dx) 0}}
.cq .cq-fixe.cq-fixe,.cq .cq-fixe.cq-fixe>*{animation:none}
.cq-es-j>span::before{transform-origin:0 50%;animation:cq-etire linear both;animation-timeline:view();animation-range:cover calc(60px + var(--i)*26px) cover calc(120px + var(--i)*26px)}
.cq-prose .cq-res-v>*{animation:gu-place linear both;animation-timeline:view();animation-range:cover 40px cover 320px}.cq-prose .cq-res-v>span:first-child{--dr:0deg}.cq-prose .cq-res-v .affichette{--dx:46px;--dr:5deg}
.cq-suites li{animation:cq-colle linear both;animation-timeline:view();animation-range:cover calc(10px + var(--k,0)*50px) cover calc(260px + var(--k,0)*50px)}.cq-suites li:nth-child(2){--k:1}.cq-suites li:nth-child(3){--k:2}@keyframes cq-colle{from{translate:0 70px;rotate:-3deg}}
.cq-prose .bi-note{animation:gu-place linear both;animation-timeline:view();animation-range:cover 10px cover 220px;--dx:48px}`)}
${bouge(`.cq-jeu .cq-p0 .cq-p-c,.cq-jeu .cq-p1 .cq-p-c{--dx:0px;--dy:100%;animation-range:cover 0px cover 70px}.cq-face:not(:has(.cq-nv)) tbody th::after{bottom:auto;top:-4px}.cq-es-j>span::before{animation-range:cover calc(40px + var(--i)*5px) cover calc(150px + var(--i)*9px)}.cq-duo>section{--dx:0px!important}.cq-prose .bi-note{--dx:0px;--dy:30px}.cq-cases{animation-name:cq-pose-b}@keyframes cq-pose-b{from{translate:0 44px;rotate:1.2deg}}`, ' and (max-width:900px)')}
`;
