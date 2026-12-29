import { section } from '../../kit-v15/blocs.mjs'; import { nu, typo } from '../../kit-v15/textes.mjs';
import { opticienne, patientVerre, bras, EPAULE } from './demonstration16-gens.mjs'; import { anneauG, largeEm, TOURS, n } from './demonstration16-outils.mjs';
export const RESULTATS = { '/cas-clients/desangles-peinture': { img: '/images/cases/desangles-peinture/local-pack.webp', w: 1600, h: 1072, bandeau: 88, a: [373, 924], alt: 'Recherche «\u00a0peintre Eauze\u00a0» dans Google\u00a0: la carte, puis la fiche de Desangles Peinture ; les autres entreprises sont masquées' } };

const ORDI = { L: 1060, H: 486, y: [84, 188, 272, 341, 397, 443], d: [0, 62, 46, 34, 25, 18], k: [0, 7, 9, 11, 13, 15], c: [87, 60, 45, 34, 26, 18], cx: 552 };
const TELE = { L: 350, H: 404, y: [92, 196, 252, 298, 336, 368], d: [0, 36, 28, 21, 16, 12], k: [0, 4, 5, 5, 6, 6], c: [62, 23, 21, 17, 14, 12], cx: 128 };
const TEMPS = [[88, 100], [70, 75], [53, 58], [36, 41], [19, 24], [0, 8]];
const pc = (v, t) => `${n((v / t) * 100)}%`;
const rang = (T, r, nom) => { const k = T.k[r], d = T.d[r], pas = d * 1.72, w = (largeEm(nom) * T.c[r > 1 ? r : 0]) / 2 + 6, X = [...Array(k)].map((_, i) => T.cx + (i - (k - 1) / 2) * pas), un = (x, i) => anneauG(x, T.y[r], d, TOURS[(i * 3 + r) % 8]), m = X.map((x) => Math.abs(x - T.cx) < w + d / 2); return `<g>${X.map((x, i) => (m[i] ? '' : un(x, i))).join('')}</g><g class="m m${r + 1}">${X.map((x, i) => (m[i] ? un(x, i) : '')).join('')}</g>`; };
const dessin = (T, nom, c, k) => `<svg class="oe-an ${c}" viewBox="0 0 ${T.L} ${T.H}" aria-hidden="true" focusable="false">${[1, 2, 3, 4, 5].map((r) => rang(T, r, nom)).join('')}<text class="oe-tr" x="${T.cx}" y="${T.y[5]}" font-size="${n(T.c[5] * k)}">${nom}</text></svg>`;
const bras2 = (T, { ex, ey, e, x1, x6, y1 = 0 }) => T.y.map((h, r) => { const y = r ? h : y1 || h, X = (ex - (x1 + ((x6 - x1) * (h - T.y[0])) / (T.y[5] - T.y[0]))) / e, Y = (y - ey) / e, d = Math.hypot(X, Y); return [n((Math.atan2(Y, X) + Math.asin(8 / d)) * 57.3), n(Math.max(8, Math.sqrt(d * d - 64) - 167))]; });
const GENS = { o: { ex: 1194, ey: 146, e: 1.06, x1: 968, x6: 1022 }, t: { ex: 312, ey: 236, e: .47, x1: 268, x6: 216, y1: 160 } };

const pile = (nom, brut) => { const M = nom.split(' '), B = brut.split(' '); if (M.length !== 2) return `<span style="--x:${n(((TELE.cx - 175) / 3.5))}cqw;--y:${n((TELE.y[1] - TELE.y[0]) / 3.5)}cqw">${brut}</span>`; const c = TELE.c[1], W = largeEm(nom), w = M.map(largeEm), x = [-1, 1].map((s, i) => TELE.cx + (s * c * (W - w[i])) / 2 - 175), y = [-1, 1].map((s) => TELE.y[1] - TELE.y[0] - s * .48 * TELE.c[0]); return B.map((m, i) => `<span style="--x:${n(x[i] / 3.5)}cqw;--y:${n(y[i] / 3.5)}cqw">${m}</span>`).join('<br class="bt"> '); };

export function trouve(s, u) {
  const p = u.passe(s), res = RESULTATS[Object.keys(RESULTATS).find((k) => JSON.stringify(s).includes(k))], nom = (/^(.*?) est passé /.exec(nu(s.h2)) || [])[1] || nu(s.citation?.auteur || ''), brut = typo(nom), deux = pile(nom, brut), k = Math.min(1, 9.4 / largeEm(nom)), nk = `--nk:${n(k)}`;
  const [bas, haut] = p.reperes, d1 = bras2(ORDI, GENS.o)[0], t1 = bras2(TELE, GENS.t)[0];
  const scene = `<div class="oe-scene" data-visuel><div class="oe-tab" style="${nk}"><span class="oe-place" aria-hidden="true"></span><span class="oe-bande" aria-hidden="true"></span>${dessin(ORDI, brut, 'po', k)}${dessin(TELE, brut, 'pt', k)}<p class="oe-n oe-nf" aria-hidden="true">${deux}</p><p class="oe-n oe-nm" aria-hidden="true">${brut}</p><p class="oe-re oe-p1">${haut}</p><p class="oe-re oe-p6">${bas}</p></div>
<svg class="oe-op" viewBox="-240 -482 360 486" aria-hidden="true" focusable="false" style="--b0:${d1[0]}deg;--l0:${d1[1]};--b1:${t1[0]}deg;--l1:${t1[1]}"><g transform="scale(-1 1)">${opticienne()}<g transform="translate(${EPAULE[0]} ${EPAULE[1]})"><g class="oe-bras">${bras()}</g></g></g></svg></div>`;
  const cap = res ? (() => { const img = (a) => `<img src="${res.img}" alt="${a}" width="${res.w}" height="${res.h}" loading="lazy" decoding="async">`; return `<div class="oe-c" data-visuel style="--LI:${res.w};--AX:${res.a[0]};--AY:${res.a[1]};--BA:${res.bandeau}"><div class="oe-p"><div class="oe-pl">${img(res.alt)}</div><div class="oe-bd" aria-hidden="true">${img('')}</div></div><div class="oe-z" aria-hidden="true"><div class="oe-zi"><div class="oe-pl">${img('')}</div></div></div><span class="oe-b" aria-hidden="true"></span><svg class="oe-v" viewBox="-62 -62 124 124" aria-hidden="true" focusable="false"><circle class="o" r="58"/><circle class="c" r="54"/><circle class="i" r="50.500"/></svg><svg class="oe-pa" viewBox="-124 -466 290 470" aria-hidden="true" focusable="false"><g transform="scale(-1 1)">${patientVerre()}</g></svg></div>`; })() : '';
  const cit = p.citation ? `<blockquote class="oe-cit"><p>${p.citation.texte}</p><footer>${p.citation.auteur}</footer></blockquote>` : '';
  return section({ id: s.id, fond: 'pale', titre: p.h2, corps: `${scene}<div class="oe-sol"><div class="oe-g"><div class="oe-t">${cit}${p.texte.map((x) => `<p>${x}</p>`).join('')}<p class="oe-au">${p.autre}</p></div>${cap}</div></div>${peinture()}`, classe: 'oc oe' });
}
trouve.h = [1260, 1400];

const BANDES = [[0, 84], [1, 132], [2, 58], [3, 108], [4, 40], [5, 92], [6, 148], [7, 70], [8, 120], [9, 52]];
const peinture = () => `<svg class="oe-pe" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${BANDES.map(([i, h]) => `<path class="b" style="--i:${i}" d="M${i * 146 - 10} 220V${220 - h}h142V220Z"/>`).join('')}<g class="r"><path class="m" d="M1036 58H1050V96H974V128"/><path class="ma" d="M966 124h16l4 62c0 8 -24 8 -24 0Z"/><rect class="c" x="870" y="38" width="150" height="40" rx="6"/><path class="c2" d="M1008 38h12v40h-12ZM870 38h10v40h-10Z"/></g></svg>`;

const cles = (nom, val) => `@keyframes ${nom}{${TEMPS.map(([a, b], r) => `${a}%,${b}%{${val(r)}}`).join('')}}`;
const montee = (T, G, id) => { const cw = (v) => `${n((v / T.L) * 100)}cqw`, B = bras2(T, G), fin = T === ORDI ? 0 : 1; return [
  cles(`oe-m${id}`, (r) => `transform:translate(-50%,-50%) translateY(${cw(T.y[r] - T.y[0])}) scale(${n(T.c[Math.max(r, fin)] / T.c[fin])})${fin && r === 1 ? ';visibility:visible' : ''}`).replace(/}}$/, fin ? '}75.010%,100%{visibility:hidden}}' : '}}'),
  cles(`oe-b${id}`, (r) => `--eba:${B[r][0]}deg;--ebl:${B[r][1]}`)].join('\n'); };
const passe = [1, 2, 3, 4].map((r) => { const [a, b] = TEMPS[r], v = r === 1 ? 5 : 0; return `@keyframes oe-r${r + 1}{0%,${a - 8}%{opacity:1}${a - 3}%,${b + 3 + v}%{opacity:0}${b + 8 + v}%,100%{opacity:1}}`; }).join('');

export const cssTrouve = `
@property --eba{syntax:'<angle>';inherits:true;initial-value:0deg}@property --ebl{syntax:'<number>';inherits:true;initial-value:84}
.oe{--mur:var(--b76);overflow:clip;padding-bottom:0;background:var(--mur);color:var(--encre)}.oe .tete{margin-bottom:clamp(22px,2.400vw,36px)}.oe .tete h2{max-width:19em;color:var(--encre)}
.oe>*{position:relative}.oe::before{content:"";position:absolute;z-index:0;right:4%;top:0;width:46%;height:760px;background:color-mix(in oklab,var(--b76) 62%,var(--b90));clip-path:polygon(38% 0,72% 0,34% 100%,0 100%)}
.oe-scene{--e:min(1px,calc(100vw/1440),calc((100svh - 56px)/690));position:relative;display:flex;padding-bottom:calc(46*var(--e));width:calc(1312*var(--e));max-width:100%;margin-inline:auto}
.oe-tab{position:relative;flex:none;container-type:inline-size;width:calc(1060*var(--e));height:calc(486*var(--e));background:var(--papier);box-shadow:0 0 0 calc(10*var(--e)) var(--nuit),calc(-24*var(--e)) calc(20*var(--e)) 0 calc(4*var(--e)) var(--b58)}
/* deux pieds : le tableau est posé, il ne flotte pas */
.oe-tab::before,.oe-tab::after{content:"";position:absolute;top:100%;width:calc(16*var(--e));height:calc(46*var(--e));background:var(--nuit)}.oe-tab::before{left:14%}.oe-tab::after{right:14%}
.oe-an{position:absolute;inset:0;width:100%;height:100%;--an:var(--nuit)}.oe-an.pt{display:none}.oe-an .m6{display:none}
/* la place à prendre : une ligne à remplir, tant que le nom n'y est pas */
.oe-place{position:absolute;left:15.500%;right:11%;top:${pc(ORDI.y[0] + .4 * ORDI.c[0], ORDI.H)};border-top:max(2px,.300cqw) dashed var(--trait)}
.oe-bande{position:absolute;left:0;right:0;top:${n((22 / 486) * 100)}%;height:${n((124 / 486) * 100)}%;background:var(--lum);transform-origin:0 50%}
.page .oe-n{position:absolute;margin:0;left:${pc(ORDI.cx, ORDI.L)};top:${pc(ORDI.y[0], ORDI.H)};transform:translate(-50%,-50%);font-family:var(--titre);font-weight:800;font-size:calc(var(--nk,1)*${n((ORDI.c[0] * 100) / ORDI.L)}cqw);line-height:.95;letter-spacing:-.03em;white-space:nowrap;text-align:center;color:var(--encre)}.page .oe-nm{visibility:hidden}
.oe-tr{font-family:var(--titre);font-weight:800;letter-spacing:-.01em;text-anchor:middle;dominant-baseline:central;fill:var(--b52)}
.page .oe-re{position:absolute;margin:0;left:3.200cqw;translate:0 -50%;font-family:var(--titre);font-weight:800;line-height:1;letter-spacing:-.01em;white-space:nowrap;color:var(--encre)}.page .oe-p1{top:${pc(ORDI.y[0], ORDI.H)};font-size:max(16px,2.500cqw)}.page .oe-p6{top:${pc(ORDI.y[5], ORDI.H)};font-size:max(16px,1.600cqw);color:var(--encre-2)}
.oe-op{position:absolute;left:calc(${n(GENS.o.ex - 240 * 1.06)}*var(--e));bottom:calc(-4*1.060*var(--e));width:calc(${360 * 1.06}*var(--e));height:calc(${n(486 * 1.06)}*var(--e));overflow:visible;--eba:var(--b0);--ebl:var(--l0);--bl:var(--ebl)}.oe-bras{transform:rotate(var(--eba))}
/* le sol : la même pièce, là où l'on pose les preuves */
.oe-sol{position:relative;margin-inline:calc(-1*var(--marge));padding:clamp(48px,5.600vw,84px) var(--marge) clamp(190px,18vw,260px);background:var(--b90);border-top:14px solid var(--b64)}
.oe-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.300fr);gap:clamp(36px,5vw,84px);align-items:start;max-width:1312px;margin-inline:auto}
.oe-t{display:grid;gap:20px}.oe-t p{font-size:19px;line-height:1.52;color:var(--encre)}.oe-cit{margin:0 0 6px}.page .oe-cit p{font-family:var(--titre);font-weight:800;font-size:clamp(25px,2.300vw,34px);line-height:1.16;letter-spacing:-.016em;text-wrap:balance}.oe-cit footer{margin-top:12px;font-size:17px;color:var(--encre-2)}.oe-t p>a:last-child{white-space:nowrap}.oe-t a{color:var(--lien);font-weight:600;text-underline-offset:4px;text-decoration-thickness:2px}
@property --fi{syntax:'<number>';inherits:true;initial-value:1}
.oe-c{--fi:1;--W:1262;--WB:1262;--H:51;--r:24;--zo:1.720;--ay:39;--u:calc(100/var(--W));--ax:calc(var(--AX)*var(--u));--def:calc(var(--AY)*var(--u) - var(--ay));position:relative;container-type:inline-size;padding-bottom:calc((var(--ay) + var(--r)*1.230 - var(--H))*1cqw)}.oe-p{position:relative;height:calc(var(--H)*1cqw);overflow:clip;background:var(--papier);box-shadow:0 0 0 6px var(--nuit),-20px 20px 0 2px var(--b76)}.oe-c img{display:block;max-width:none;width:calc(var(--LI)*var(--u)*1cqw);height:auto}
/* la page de Google défile, son bandeau reste en haut ; sous le verre, la même page, au même endroit, plus grande */
.oe-pl{position:absolute;left:0;top:0;translate:0 calc(var(--fi)*var(--def)*-1cqw)}.oe-bd{position:absolute;left:0;top:0;width:100%;height:calc(var(--BA)*100cqw/var(--WB));overflow:clip}.oe-c .oe-bd img{width:calc(var(--LI)*100cqw/var(--WB))}
.oe-z{position:absolute;left:0;top:0;width:100cqw;height:calc((var(--ay) + var(--r))*1cqw);clip-path:circle(calc(var(--r)*1cqw) at calc(var(--ax)*1cqw) calc(var(--ay)*1cqw));background:var(--papier)}.oe-zi{position:absolute;inset:0;transform:scale(var(--zo));transform-origin:calc(var(--ax)*1cqw) calc(var(--ay)*1cqw)}
.oe-v{position:absolute;width:calc(var(--r)*2.460cqw);height:calc(var(--r)*2.460cqw);left:calc(var(--ax)*1cqw);top:calc(var(--ay)*1cqw);translate:-50% -50%;overflow:visible}.oe-v circle{fill:none}.oe-v .o{stroke:var(--nuit);stroke-width:7}.oe-v .c{stroke:var(--b90);stroke-width:5}.oe-v .i{stroke:var(--nuit);stroke-width:2}
/* la personne assise : sa main est en (3,57 ; 10,72) de son dessin, le manche y arrive */
.oe-pa{--px:56.500;--py:15;position:absolute;left:calc(var(--px)*1cqw);top:calc(var(--py)*1cqw);width:42cqw;height:68.070cqw;overflow:visible}
.oe-b{position:absolute;--ex:calc((60.300 - var(--ax))*1cqw);--ey:calc((25.500 - var(--ay))*1cqw);left:calc(var(--ax)*1cqw);top:calc(var(--ay)*1cqw);height:1.700cqw;margin-top:-.850cqw;width:calc(hypot(var(--ex),var(--ey)) + 2cqw);transform-origin:0 50%;rotate:atan2(var(--ey),var(--ex));background:linear-gradient(90deg,transparent calc(var(--r)*1.180cqw),var(--nuit) 0)}
/* le rouleau */
.oe-pe{position:absolute;z-index:1;left:0;bottom:-1px;width:100%;height:clamp(120px,15.300vw,240px);overflow:visible;pointer-events:none}.oe-pe .b{fill:var(--m-sites);transform-origin:50% 100%;transform-box:fill-box}.oe-pe .m{fill:none;stroke:var(--nuit);stroke-width:7;stroke-linejoin:round}.oe-pe .ma{fill:var(--nuit)}.oe-pe .c{fill:var(--m-sites);stroke:var(--nuit);stroke-width:6}.oe-pe .c2{fill:var(--nuit)}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.oe-scene{view-timeline:--monte block;view-timeline-inset:56px 0px}.oe-nm,.oe-op,.oe-an .m,.oe-place,.oe-bande,.oe-tr,.oe-nf{animation:linear both;animation-timeline:--monte;animation-range:entry 90% contain 74%}
.page .oe-nm{animation-name:oe-mo}.oe-op{animation-name:oe-bo}.oe-an .m2{animation-name:oe-r2}.oe-an .m3{animation-name:oe-r3}.oe-an .m4{animation-name:oe-r4}.oe-an .m5{animation-name:oe-r5}.oe-bande{animation-name:oe-ba}.oe-place{animation-name:oe-pl}@keyframes oe-pl{0%,74%{opacity:1}79%,100%{opacity:0}}.oe-tr{animation-name:oe-tr}.page .oe-nf{animation-name:oe-nf}
.page .oe-nm{visibility:visible}@keyframes oe-ba{0%,82%{transform:scaleX(0)}94%,100%{transform:none}}@keyframes oe-tr{0%,9%{opacity:0}14%,100%{opacity:1}}@keyframes oe-nf{0%,87%{visibility:hidden}88%,100%{visibility:visible}}
${montee(ORDI, GENS.o, 'o')}${passe}
.oe-c{view-timeline:--fiche block;animation:oe-de linear both;animation-timeline:--fiche;animation-range:entry 60% contain 40%}@keyframes oe-de{0%,12%{--fi:0}88%,100%{--fi:1}}
.oe-pe{view-timeline:--rouleau block}.oe-pe .b,.oe-pe .r{animation:oe-ro linear both;animation-timeline:--rouleau;animation-range:entry calc(10% + var(--i,6)*7%) entry calc(60% + var(--i,6)*7%)}@keyframes oe-ro{from{transform:scaleY(0)}}.oe-pe .r{animation-name:oe-rr}@keyframes oe-rr{from{transform:translateY(148px)}}
}}
@media (max-width:900px){
.oe{padding-top:50px}.oe .tete{margin-bottom:20px}.oe-scene{--e:min(calc((100vw - 2*var(--marge))/350),1.900px);display:block;width:calc(350*var(--e));padding-bottom:calc(26*var(--e))}
.oe-tab{width:calc(350*var(--e));height:calc(404*var(--e));box-shadow:0 0 0 calc(7*var(--e)) var(--nuit),calc(-13*var(--e)) calc(14*var(--e)) 0 calc(3*var(--e)) var(--b58)}.oe-tab::before,.oe-tab::after{width:calc(9*var(--e));height:calc(26*var(--e))}
.oe-an.po{display:none}.oe-an.pt{display:block}.oe-place{left:6%;right:6%;top:${pc(TELE.y[0] - .12 * TELE.c[0], TELE.H)};height:${n((.96 * TELE.c[0] * 100) / TELE.L)}cqw;border-block:2px dashed var(--trait)}.oe-bande{top:0;height:${pc(158, TELE.H)}}
.page .oe-n{left:50%;top:${pc(TELE.y[0], TELE.H)};font-size:calc(var(--nk,1)*${n((TELE.c[0] * 100) / TELE.L)}cqw);line-height:.96}.page .oe-nm{left:${pc(TELE.cx, TELE.L)};font-size:calc(var(--nk,1)*${n((TELE.c[1] * 100) / TELE.L)}cqw)}.oe .oe-nf .bt{display:inline}.oe-nf span{display:inline-block}
.page .oe-p1{left:3.500cqw;top:2.600cqw;translate:none;font-size:16px}.page .oe-p6{left:3.500cqw;top:${pc(TELE.y[5], TELE.H)}}
.oe-op{left:calc(${n(GENS.t.ex - 238 * GENS.t.e)}*var(--e));bottom:calc(-2*var(--e));width:calc(${n(360 * GENS.t.e)}*var(--e));height:calc(${n(486 * GENS.t.e)}*var(--e));--eba:var(--b1);--ebl:var(--l1)}
.oe-sol{padding-top:32px;padding-bottom:114px}.oe-g{grid-template-columns:minmax(0,1fr);gap:26px}.oe-t{gap:13px}.oe-t p{font-size:17px}
.oe-c{--W:960;--WB:640;--H:67;--r:35;--zo:1.950;--ay:50}.oe-pa{display:none}.oe-b{--ex:49cqw;--ey:33cqw;height:5.200cqw;margin-top:-2.600cqw;border-radius:0 2.600cqw 2.600cqw 0}
.oe-pe{height:106px}
}
@supports (animation-timeline:view()){@media (max-width:900px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){.oe-c{animation-range:entry 45% contain 18%}.page .oe-nm{animation-name:oe-mt}.oe-op{animation-name:oe-bt}.page .oe-nf{animation-name:oe-nt}@keyframes oe-nt{0%,75%{visibility:hidden}75.010%,100%{visibility:visible}}.oe-nf span{animation:oe-nw0 linear both;animation-timeline:--monte;animation-range:entry 90% contain 74%}.oe-nf br+span{animation-name:oe-nw1}${[[75, 85], [78, 88]].map(([a, b], i) => `@keyframes oe-nw${i}{0%,${a}%{transform:translate(var(--x),var(--y)) scale(${n(TELE.c[1] / TELE.c[0])})}${b}%,100%{transform:none}}`).join('')}${montee(TELE, GENS.t, 't')}}}
`;
