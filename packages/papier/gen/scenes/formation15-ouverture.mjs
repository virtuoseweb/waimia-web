import { teinte } from '../../kit-v15/teintes.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs'; import { lignesDe } from '../../kit-v15/lignes.mjs'; import { nu } from '../../kit-v15/textes.mjs';
import { F, T, n, GENS, cycliste, debout, brasDevant } from './formation15-gens.mjs'; import { defsCour, paves, portail, lanterne, ombre, lointain, tuiles, briques } from './formation15-cour.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';

const vues = new Map(), T0 = 60.6; garde(vues);
export const largeEm = (t) => { if (!vues.has(t)) { const s = `I ${t}`; let a = 0, b = 90 * (s.length + 3); while (b - a > .4) { const c = (a + b) / 2; if (lignesDe(s, 100, c, 800) > 1) a = c; else b = c; } vues.set(t, (b - T0) / 100); } return vues.get(t); };
const FAIBLE = /(?:^|\s)(?:à|a|de|du|des|le|la|les|un|une|en|et|ou|où|au|aux|se|sa|son|ses|ce|sur|par|pour|dans|avec|sans|qui|que|dont|votre|notre|vos|nos)$/i;
export function chaux(mots, L, H, kmax, { il = .97, max = 400, ec = 1.55 } = {}) { let r = null;
  const juge = (l) => { const w = l.map((x) => largeEm(x)), c = Math.min(...w.map((x) => L / x)), z0 = w.map((x) => Math.min(L / x, c * ec, max)), h = z0.reduce((a, b) => a + b, 0) * il, k = Math.min(1, H / h), z = z0.map((x) => x * k), aire = z.reduce((a, b, i) => a + b * w[i], 0) / (l.length * L), f = l.slice(0, -1).filter((x) => FAIBLE.test(x)).length, v = Math.sqrt(Math.min(...z) * z.reduce((a, b) => a + b, 0) / l.length) * (.55 + .45 * aire) * .55 ** f; if (!r || v > r.v) r = { l, w, z, v, h: Math.min(H, h) }; };
  const va = (i, l) => { if (i === mots.length) return juge(l); if (l.length === kmax) return; for (let j = i + 1; j <= mots.length; j++) va(j, [...l, mots.slice(i, j).join(' ')]); }; va(0, []); return r; }
const JAMBE = { F: .15, I: .23, P: .15, E: .15, D: .15, L: .15, R: .15, H: .15, K: .15, M: .15, N: .15, i: .15, l: .15, h: .14, n: .14, m: .14, r: .14, k: .14, d: .5, f: .19, t: .2 }, HAUTS = [.5, .24, .38, .17];
const coulures = (ligne, z, y, haut, max = 62) => { const out = []; [...ligne].forEach((c, i) => { if (JAMBE[c] !== undefined) out.push((largeEm(`${ligne.slice(0, i)}|`) - largeEm('|') + JAMBE[c]) * z); }); const pris = out.length > 4 ? [0, Math.floor(out.length * .4), Math.floor(out.length * .7), out.length - 1].map((k) => out[k]) : out; return pris.map((x, k) => `<span class="ve-coul" style="--cx:${n(x)};--cy:${n(y)};--cl:${n(z * .075)};--ch:${n(Math.min(max, z * HAUTS[k % 4], x > 676 && x < 756 ? Math.max(6, 394 - haut - y) : 99))};--k:${k}"></span>`).join(''); };
const motsDe = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0').replace(/&shy;/g, '').split(' ').filter(Boolean);
export const titreChaux = (h1, { L = 1000, H = 288, Lm = 350, Hm = 214, coule } = {}) => {
  const M = motsDe(h1), g = chaux(M, L, H, 5), p = chaux(M, Lm, Hm, 6, { ec: 1.45 }), taille = (r) => r.l.flatMap((x, i) => x.split(' ').map((_, k, t) => [r.z[i], k === t.length - 1 && i < r.l.length - 1])), a = taille(g), b = taille(p);
  const y = g.z.reduce((s, z) => s + z * .97, 0) - g.z.at(-1) * .2;
  return { html: M.map((m, i) => `<span class="ve-m" style="--a:${n(a[i][0])};--b:${n(b[i][0])}">${m}${i < M.length - 1 ? ' ' : ''}</span>${a[i][1] ? '<br class="ve-ba">' : ''}${b[i][1] ? '<br class="ve-bb">' : ''}`).join(''), ha: g.h, hb: p.h, ma: Math.min(...g.z), mb: Math.min(...p.z), coul: coulures(g.l.at(-1).replace(/\u00a0/g, ' '), g.z.at(-1), y, 112 + (292 - g.h) * .45, coule) };
};

const piece = (c, vb, dedans, x = '') => `<svg class="ve-p ${c}" viewBox="${vb}" aria-hidden="true" focusable="false"${x}>${dedans}</svg>`;
export const TIENT = { b: [-168, -138], p: 20, tour: 2, ma: { m: [-72, -150], genre: 'tient', a: 20 }, mr: { m: [-108, -178], genre: 'ouverte', a: 10 } };
export const poussee = ({ plaque = 1, petites = 1, air = 'souris', jambes = 'marche', anime = 1 } = {}) => debout(GENS.lui, { ...TIENT, jambes, devant: 0 }) + cycliste(GENS.elle, { velo: { petites, plaque }, air, anime }) + brasDevant(GENS.lui, TIENT.b, TIENT.p, TIENT.ma);
const trou = (x, y, R, H) => y - H > 640 && x - R > 560 && x + R < 1240;
export const solCour = () => `${F('h2', 'M-1000 500H2440V1300H-1000Z')}${F('fo', 'M-1000 500H2440V552H-1000Z')}${F('de', 'M1180 500H1385L1330 552H1104Z')}${paves({ trou, fin: .6 })}`;

const B = 7, face = (k, i, d) => `<span class="ve-${k}"><span class="ve-fp ve-seyes" style="--i:${i}">${d}</span></span>`;
const feuille = (recto, verso) => { const va = (i) => (i === B ? '' : `<span class="ve-bd">${face('r', i, recto)}${face('v', B - 1 - i, verso)}${va(i + 1)}</span>`); return `<div class="ve-fe" aria-hidden="true">${va(0)}</div>`; };
const cercle = (x, y, r, g = 1) => { let d = ''; for (let i = 0; i <= 26; i++) { const a = -1.2 + i / 24 * Math.PI * 2, R = r * (1 + .018 * Math.sin(3 * a + g) + .0012 * i); d += `${i ? 'L' : 'M'}${n(x + R * Math.cos(a))} ${n(y + R * Math.sin(a))}`; } return d; };
const veloBille = (x, y, e, { petites = 0 } = {}) => { const p = (a, b) => `${n(x + a * e)} ${n(y + b * e)}`; return `${petites ? `<path class="ve-surl" d="M${p(-128, -4)}L${p(-24, -10)}"/>` : ''}<path class="ve-bille" d="${cercle(x - 90 * e, y - 60 * e, 60 * e, 1)}${cercle(x + 102 * e, y - 60 * e, 60 * e, 2)}${petites ? cercle(x - 104 * e, y - 21 * e, 21 * e, 3) + cercle(x - 52 * e, y - 24 * e, 17 * e, 4) : ''}M${p(-90, -60)}L${p(-14, -47)}L${p(66, -136)}L${p(-40, -128)}L${p(-90, -60)}M${p(-14, -47)}L${p(-44, -146)}M${p(-70, -146)}Q${p(-44, -156)} ${p(-16, -145)}M${p(102, -60)}L${p(56, -170)}Q${p(52, -200)} ${p(24, -190)}M${p(-90, -60)}L${p(-104, -22)}"/>`; };
const croquis1 = `<svg class="ve-cq" viewBox="0 0 560 480" aria-hidden="true" focusable="false">${veloBille(276, 376, 1.24, { petites: 1 })}<path class="ve-bille" d="M96 384H470M388 178C414 150 452 152 474 176M474 176l-4 -18M474 176l-18 2"/></svg>`;
const croquis2 = `<svg class="ve-cq" viewBox="0 0 560 480" aria-hidden="true" focusable="false">${veloBille(150, 156, .6, { petites: 1 })}${veloBille(250, 296, .6)}${veloBille(412, 436, .6)}<path class="ve-bille ve-poin" d="M66 164C150 170 232 172 262 184S152 250 164 302S300 316 332 326S300 392 322 440S470 448 520 444"/><path class="ve-bille" d="M312 440V326C312 262 508 262 508 326V440M312 334L280 322V448L312 440M508 334L536 322V448L508 440"/></svg>`;
export const cahier = (page) => `<div class="ve-cah"><div class="ve-pgg ve-seyes" aria-hidden="true">${croquis2}</div><div class="ve-pgd ve-seyes">${page}</div>${feuille(croquis1, croquis2)}</div>`;
const crayonP = `<svg class="ve-cray" viewBox="0 0 330 40" aria-hidden="true" focusable="false">${F('om', 'M2 34L18 26H300L326 34H18Z')}${F('de', 'M40 6H292V26H40Z')}${F('b90', 'M4 16L40 6V26Z')}${F('n', 'M4 16L15 13V19Z')}${F('vi', 'M292 6H318Q326 6 326 16T318 26H292Z')}${F('om', 'M40 19H292V26H40Z')}</svg>`;

const faitsDe = (l) => (l || []).map((f) => (Array.isArray(f) ? { t: f[0], v: f[1], a: f[2] } : { t: '', v: f }));
const lien = (v, a) => (a ? `<a class="ve-a" href="${a}">${v}</a>` : v);
const liste = (l) => `<dl class="ve-faits">${l.map((f) => `<div>${f.t ? `<dt>${f.t}</dt>` : ''}<dd>${lien(f.v, f.a)}</dd></div>`).join('')}</dl>`;

const enDeux = (t) => { if (/lede-2/.test(t) || nu(t).length < 130) return t; const m = /^((?:[^<.!?]|<[^>]+>|\.(?!\s))+[.!?])\s+([\s\S]+)$/.exec(t); return m && ['b', 'a', 'strong'].every((b) => (m[1].match(new RegExp(`<${b}[ >]`, 'g')) || []).length === (m[1].match(new RegExp(`</${b}>`, 'g')) || []).length) ? `${m[1]} <span class="lede-2">${m[2]}</span>` : t; };
export const ouvre = (m) => {
  const t = titreChaux(m.h1), D = m.D, faits = faitsDe(m.faits), bouts = D ? faitsDe(D.faits) : [];
  const muret = (dedans, tete = '') => `${tete}<div class="ve-sur">${dedans}${crayonP}</div>`;
  const heros = `${m.entete.replace('class="entete sur-hero', 'class="entete sur-hero sur-clair').replace('sur-clair sur-clair', 'sur-clair')}${defsCour()}<section class="heros claire ve-h" id="heros" style="${teinte(m.nom, 'jour')};--ha:${n(t.ha)};--hb:${n(t.hb)};--ma:${n(t.ma)};--mb:${n(t.mb)}"><div class="ve-haut"><div class="ve-scene" aria-hidden="true" data-visuel><div class="ve-ciel"></div>${piece('ve-loin', '0 0 1440 100', lointain())}${piece('ve-tu', '0 0 1440 24', `${F('b45', 'M-1000 2H2440V14H-1000Z')}${tuiles(-1000, 2440, 0, 'b52')}`)}${piece('ve-br', '0 0 1440 412', briques(20, 330, [[0, 0], [52, 0, 60], [-26, 20, 60], [42, 20], [96, 20, 34], [0, 40, 52]]) + briques(1010, 306, [[0, 0, 50], [58, 0], [-20, 20], [32, 20, 58]]))}<div class="ve-so"></div>${piece('ve-pav-s', '0 500 1440 400', solCour())}${piece('ve-porte', '1090 140 370 420', portail('ve-p1', { dehors: `<g transform="translate(1262 492) scale(.36)"><g class="ve-dv">${cycliste(GENS.dev, { velo: { cadre: 'droit', c: 'p' } })}</g></g>` }) + lanterne())}${piece('ve-petit', '-190 -360 400 390', `<g class="ve-dv">${ombre(-20, 0, 178, 9)}${cycliste(GENS.compta, { velo: { cadre: 'droit', c: 'b76' } })}</g>`)}</div>
<div class="ve-ht texte-haut" id="contenu" tabindex="-1">${m.fil}<h1 class="titre ve-t1">${t.html}<span class="ve-couls" aria-hidden="true">${t.coul}</span></h1><div class="ve-mots"><p class="lede">${enDeux(m.lede)}</p><div class="ctas">${m.ctas}</div>${m.qui || ''}</div></div>
<div class="ve-devant" aria-hidden="true">${piece('ve-gr', '-300 -350 520 380', `<g class="ve-dv">${ombre(-30, 2, 206, 11)}${poussee()}</g>`)}</div></div>
<div class="ve-parapet${D ? ' ve-court' : ''}">${piece('ve-chat', '-40 -66 80 90', chat({ pose: 'assis' }))}${D ? (faits.length ? `<div class="ve-bande">${liste(faits)}</div>` : '') : muret(cahier(liste(faits)))}</div></section>`;
  const direct = D ? `<section class="s claire ve-parapet ve-suite" id="${D.id}" aria-labelledby="t-${D.id}" style="${teinte(m.nom, 'jour')}">${muret(cahier(`<h2 class="titre ve-h2c" id="t-${D.id}">${D.titre}</h2><div class="ve-txt">${D.texte}</div>${bouts.length ? liste(bouts) : ''}`))}</section>${m.signets}` : '';
  return { heros, direct, signets: !D, css: '', affiche: false };
};
ouvre.h = (s) => [820, 640];

const pas = [...Array(8)].map((_, k) => `@keyframes ve-i${k}{${k ? `0%,${n(k * 12.5 - .1)}%{visibility:hidden}` : ''}${n(k * 12.5)}%,${n((k + 1) * 12.5 - .1)}%{visibility:visible}${k < 7 ? `${n((k + 1) * 12.5)}%,100%{visibility:hidden}` : ''}}`).join('').replace('7{0%,87.4%{visibility:hidden}87.5%,99.9%{visibility:visible}', '7{0%,87.4%{visibility:hidden}87.5%,100%{visibility:visible}');
export const images = (sel, reste) => [...Array(8)].map((_, k) => `${sel} .ve-f${k}{animation:ve-i${k} ${reste}}`).join('');
export const cssOuverture = `${pas}
@property --ve-pg{syntax:'<number>';inherits:true;initial-value:1}
.ve-h{--u:min(100vw/1440,100svh/900);--v:var(--u);--v1:calc(var(--v)*1px);display:block!important;background:var(--h2);color:var(--encre);--x0:calc((100vw - 1440*var(--u))/2);--dy:max(0px,86px - 88*var(--u));overflow:clip}
.ve-haut{position:relative;overflow:clip;min-height:calc(884*var(--u) + var(--dy))}
.ve-scene{position:absolute;inset:0}
.ve-p{position:absolute;display:block;overflow:visible;left:calc(var(--x0) + var(--x)*var(--v));top:calc(var(--dy) + var(--y)*var(--v));width:calc(var(--l)*var(--e,1)*var(--v));height:calc(var(--h)*var(--e,1)*var(--v))}
.ve-ciel{position:absolute;inset:0 0 auto;height:calc(98*var(--v) + var(--dy));background:var(--h3)}
.ve-loin{--x:0;--y:-12;--l:1440;--h:100}
.ve-haut::before{content:"";position:absolute;inset:calc(var(--dy) + 98*var(--v)) 0 auto;height:calc(402*var(--v));background:var(--champ);border-bottom:calc(14*var(--v)) solid var(--c1);box-sizing:border-box}
.ve-tu{--x:0;--y:86;--l:1440;--h:24}.ve-br{--x:0;--y:88;--l:1440;--h:412}
.ve-so{position:absolute;inset:calc(var(--dy) + 500*var(--v)) 0 0;background:var(--h2)}
.ve-pav-s{--x:0;--y:500;--l:1440;--h:400}.ve-porte{--x:1090;--y:140;--l:370;--h:420}
.ve-petit{--e:.35;--x:733.500;--y:386;--l:400;--h:390}
.ve-gr{--e:1.35;--x:-143;--y:395.500;--l:520;--h:380}
.ve-ht{position:relative;padding:calc(576*var(--u) + var(--dy)) 0 26px;color:var(--encre)}
.ve-ht>.fil{position:absolute;left:var(--marge);top:50px;margin:0;z-index:2}
.ve-t1{position:absolute!important;left:max(calc(var(--x0) + 64*var(--u)),20px);top:calc(var(--dy) + (112 + (292 - var(--ha))*.45)*var(--u));font-size:calc(var(--ma)*var(--u))!important;line-height:.97!important;white-space:nowrap;color:var(--papier);letter-spacing:-.022em;font-weight:800}
.ve-m{font-size:calc(var(--a)*var(--u))}.ve-bb{display:none}.ve-couls{position:absolute;left:0;top:0;font-size:0}
.ve-coul{position:absolute;left:calc((var(--cx) - var(--cl)/2)*var(--u));top:calc(var(--cy)*var(--u));width:calc(var(--cl)*var(--u));height:calc(var(--ch)*var(--u));background:var(--papier);border-radius:0 0 99px 99px}
.ve-mots{--gm:max(calc(var(--x0) + 562*var(--u)),35vw);margin-left:var(--gm);width:min(max(740px,740*var(--u)),100vw - var(--gm) - 64px);position:relative;z-index:2}
.ve-mots>.lede{max-width:none;margin:0!important;font-weight:750;font-size:max(19px,21.500*var(--u));line-height:1.26;color:var(--encre);text-wrap:balance}
.ve-mots .lede-2{font-weight:400;font-size:max(16px,17*var(--u));line-height:1.46;margin-top:.5em;text-wrap:pretty;max-width:44em}.ve-mots .lede-2 b{font-weight:700}
.ve-mots>.ctas{margin-top:clamp(10px,1.6vh,18px)}.ve-mots>.qui{margin-top:clamp(8px,1.4vh,16px)!important;color:var(--encre)}.ve-mots>.qui .qt{max-width:40em}.ve-mots>.qui .qt>span{display:inline}
.ve-mots::before{content:"";position:absolute;z-index:-1;inset:-36px -40px -100vh -40px;background:var(--h2);border:6px solid var(--papier);border-radius:104px 104px 0 0}
@media (max-width:1380px),(max-height:820px){.ve-mots .btn{padding:0 18px;font-size:17px;min-height:52px}.ve-ht{padding-bottom:96px}}
/* un seul bouton plein au premier écran : celui de l'en-tête est en contour tant que la barre n'est pas posée. Le plein est une ombre intérieure : Chrome ne recalcule pas le fond pendant la transition d'ombre du kit */
.entete.sur-clair .btn-petit{background:transparent;color:var(--encre)!important;box-shadow:inset 0 0 0 2px var(--encre)}
@supports not (animation-timeline:view()){@media (max-height:1600px){.entete.sur-clair .btn-petit{color:var(--sur-champ)!important;box-shadow:inset 0 0 0 2px var(--sur-champ)}}}
@supports (animation-timeline:view()){@media (max-height:1600px){.entete.sur-clair .btn-petit{box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--btn) calc(var(--ba5,0)*100%),var(--encre)),inset 0 0 0 60px color-mix(in srgb,var(--btn) calc(var(--ba5,0)*100%),transparent)}}}
.ve-devant{position:absolute;inset:0;pointer-events:none;z-index:3}
.ve-parapet{position:relative;z-index:4;background:var(--c1);color:var(--sur-champ);--anneau:var(--sur-champ);padding:calc(58*var(--u,1px)) var(--marge) clamp(74px,11vh,112px);--om:var(--sol)}
/* la perforation de la section suivante prolonge le mur, pas une feuille */.ve-suite+.mo-ic+.s>.ps{--av:var(--c1)!important}
.ve-parapet::before{content:"";position:absolute;inset:0 0 auto;height:9px;background:var(--b52)}
.ve-parapet::after{content:"";position:absolute;inset:9px 0 0;z-index:-1;background:linear-gradient(var(--sol),var(--sol)) 19% 0/3px 100% no-repeat,linear-gradient(var(--sol),var(--sol)) 81% 0/3px 100% no-repeat}
.ve-chat{left:auto;right:calc(var(--x0,0px) + 34*var(--u,1px));top:auto;bottom:calc(100% - 25px*1.35);width:108px;height:121.500px}
.ve-suite{--u:min(100vw/1440,100svh/900);padding-top:0;overflow:clip}.ve-suite::before,.ve-court::after{display:none}.ve-court{padding-block:26px 30px}
.ve-bande .ve-faits{display:flex;flex-wrap:wrap;gap:10px 46px;font-weight:700;font-size:18px}.ve-bande dd{margin:0}
.ve-sur{position:relative;max-width:1120px;margin:auto}
.ve-cah{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);perspective:2300px;perspective-origin:50% 20%;--ve-pg:1;color:var(--encre)}
.ve-cah::before{content:"";position:absolute;inset:-9px -13px -13px;border-radius:7px;background:var(--m-conseil);box-shadow:-20px 22px 0 var(--sol)}
.ve-seyes{--li:color-mix(in srgb,var(--b64) 34%,transparent);--lf:color-mix(in srgb,var(--b64) 15%,transparent);background:linear-gradient(var(--li),var(--li)) 0 0/100% 1px no-repeat,linear-gradient(90deg,var(--lf) 1px,transparent 1px) 0 0/32px 32px,linear-gradient(var(--li) 1.4px,transparent 1.4px) 0 25px/32px 32px,linear-gradient(var(--lf) 1px,transparent 1px) 0 1px/32px 8px,var(--papier)}
.ve-pgg,.ve-pgd{position:relative;min-height:480px}.ve-pgg{border-radius:4px 0 0 4px;box-shadow:inset -2px 0 0 var(--b76)}.ve-pgd{border-radius:0 4px 4px 0;padding:64px 44px 60px 76px}
.ve-pgd::before{content:"";position:absolute;inset:0 auto 0 52px;width:2px;background:var(--m-agents)}
.ve-cq{position:absolute;inset:0;width:100%;height:100%}.ve-bille{fill:none;stroke:var(--b45);stroke-width:2.600;stroke-linecap:round;stroke-linejoin:round}.ve-poin{stroke-dasharray:2 11;stroke-width:4}.ve-surl{fill:none;stroke:var(--lum);stroke-width:34;stroke-linecap:round}
.ve-faits{display:grid;grid-template-columns:minmax(0,1fr);gap:32px;margin:0}.ve-suite .ve-faits{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 24px}.ve-suite .ve-faits>div{display:flex;flex-direction:column-reverse;justify-content:flex-end}.ve-suite .ve-pgd .ve-faits dd{font-weight:800;font-size:22px}.ve-suite .ve-pgd .ve-faits dt{font-weight:400;font-size:17px;width:auto;background:none}.ve-pgd .ve-faits{font-size:19px;line-height:32px}.ve-faits dd{margin:0}.ve-pgd .ve-faits dt{font-weight:800;width:max-content;max-width:100%;background:linear-gradient(var(--m-agents),var(--m-agents)) 0 26px/100% 3px no-repeat}
.ve-pgd .ve-faits>div{position:relative}.ve-a{color:inherit;text-decoration-thickness:1.5px;text-underline-offset:5px;text-decoration-color:var(--b64)}.ve-a::after{content:"";position:absolute;inset:-14px -20px -14px -24px}.ve-a:hover{text-decoration-thickness:4px;text-decoration-color:var(--btn-d,var(--b45))}
.ve-h2c{font-size:29px!important;line-height:32px!important;margin-bottom:32px!important}.ve-txt{display:grid;gap:16px;font-size:18px;line-height:32px}.page .ve-txt p{color:var(--encre)}.ve-txt+.ve-faits{margin-top:32px}
.ve-fe{position:absolute;left:50%;top:0;width:50%;height:100%;transform-style:preserve-3d;transform-origin:0 50%;transform:translateZ(1px) rotateY(calc(var(--ve-pg)*-180deg - sin(var(--ve-pg)*180deg)*30deg));pointer-events:none}
.ve-bd{position:absolute;left:100%;top:0;width:100%;height:100%;transform-style:preserve-3d;transform-origin:0 50%;transform:rotateY(calc(sin(var(--ve-pg)*180deg)*10deg))}.ve-fe>.ve-bd{left:0;width:${n(100 / B)}%;transform:none}
.ve-r,.ve-v{position:absolute;inset:0 -.6px 0 0;overflow:hidden;backface-visibility:hidden}.ve-v{transform:rotateY(180deg)}.ve-r::after,.ve-v::after{content:"";position:absolute;inset:0;background:var(--b76);opacity:calc(sin(var(--ve-pg)*180deg)*.3)}.ve-r::after{opacity:calc(sin(var(--ve-pg)*180deg)*.12)}
.ve-fp{position:absolute;top:0;height:100%;width:${B * 100}%;left:calc(var(--i)*-100%)}
.ve-cray{position:absolute;right:-150px;top:36%;width:300px;rotate:78deg}
@media (max-width:1380px){.ve-cray{display:none}}
@media (min-width:901px) and (max-width:1100px){.ve-pgd{padding-inline:66px 26px}.ve-pgd::before{left:42px}}
@media (max-width:900px){
.ve-mots::before{display:none}
.ve-h{--vt:min(100vw/390,100svh/760);--v:clamp(.4px,min(100vw/390,(100svh - 296px - var(--hb)*var(--vt))/286),2px);--u:var(--v);--x0:calc((100vw - 390*var(--v))/2);--y0:114px;--dy:calc(var(--y0) + 10px + var(--hb)*var(--vt))}
.ve-haut{min-height:0}
.ve-ciel{height:var(--y0)}.ve-loin{left:calc(50vw - 460px);top:calc(var(--y0) - 80px);width:1152px;height:80px}
.ve-haut::before{inset:var(--y0) 0 auto;height:calc(var(--dy) - var(--y0) + 116*var(--v));border-bottom-width:6px}.ve-tu{left:-120px;top:calc(var(--y0) - 10px);width:1152px;height:19.200px}.ve-br{display:none}
.ve-so{inset:calc(var(--dy) + 116*var(--v)) 0 0}
.ve-pav-s{--x:0;--y:116;--l:1440;--h:400;--e:.47;overflow:hidden;width:calc(100vw + 4px);left:-2px;height:calc(170*var(--v))}
.ve-porte{--e:.37;--x:262;--y:-17}.ve-porte .ve-lan{display:none}
.ve-petit{display:none}
.ve-gr{--e:.79;--x:-24;--y:2}
.ve-ht{padding:0 var(--marge) 74px}.ve-ht>.fil{position:relative;left:0;top:0;display:flex;align-items:flex-end;padding:0 0 9px;height:114px;box-sizing:border-box;line-height:1.3}.ve-ht>.fil ol{flex:0 1 auto;min-width:0;flex-wrap:nowrap;gap:0 4px}.ve-ht>.fil li{flex:none;gap:4px}.ve-ht>.fil li+li::before{margin:0 3px}.ve-ht>.fil li:last-child{flex:0 1 auto;min-width:0}.ve-ht>.fil [aria-current]{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ve-t1{position:relative!important;left:0;top:0;margin-top:10px!important;height:calc(var(--hb)*var(--vt));font-size:calc(var(--mb)*var(--vt))!important}.ve-m{font-size:calc(var(--b)*var(--vt))}.ve-ba,.ve-couls{display:none}.ve-bb{display:inline}
.ve-mots{margin:calc(286*var(--v)) 0 0;width:auto;display:flex;flex-direction:column}.ve-mots>.lede{display:contents;font-size:20px;line-height:1.25}.ve-mots .lede-2{order:4;font-size:18px;line-height:1.48;margin-top:22px;color:var(--encre)}.ve-mots>.ctas{order:2;margin-top:12px}.ve-mots>.qui{order:3;margin-top:14px!important}
.ve-parapet{padding:58px var(--marge) 74px}.ve-parapet::after{display:none}.ve-chat{right:26px;width:80px;height:90px;bottom:calc(100% - 25px)}
.ve-suite{padding-top:0}.ve-court{padding-block:26px 34px}
.ve-cah{grid-template-columns:minmax(0,1fr);perspective:1100px}.ve-pgg{display:none}.ve-pgd{border-radius:4px;min-height:0;padding:64px 18px 56px 58px}.ve-pgd::before{left:42px}.ve-fe{left:0;width:100%}.ve-cah::before{inset:-8px -10px -10px;box-shadow:-10px 14px 0 var(--sol)}
.ve-pgd .ve-faits{font-size:18px}.ve-h2c{font-size:27px!important}.ve-suite .ve-faits{grid-template-columns:minmax(0,1fr)}.ve-bande .ve-faits{gap:8px 28px}
}
@media (prefers-reduced-motion:no-preference){
.ve-gr .ve-dv{animation:ve-arrive 1.9s cubic-bezier(.3,.1,.35,1) backwards}@keyframes ve-arrive{from{translate:-156px 0}}
.ve-gr .ve-ro{animation:ve-tour 1.9s cubic-bezier(.3,.1,.35,1) backwards}@keyframes ve-tour{from{rotate:-149deg}}
${images('.ve-gr', '1.9s cubic-bezier(.3,.1,.35,1) backwards')}
.ve-coul{animation:ve-coule 2.6s cubic-bezier(.2,.7,.3,1) calc(.5s + var(--k)*.35s) backwards}@keyframes ve-coule{from{clip-path:inset(0 0 100% 0 round 0 0 99px 99px)}to{clip-path:inset(0 0 0 0 round 0 0 99px 99px)}}
}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ve-cah{animation:ve-tourne linear both;animation-timeline:view(block);animation-range:entry 38% entry 96%}@keyframes ve-tourne{from{--ve-pg:0}to{--ve-pg:1}}
.ve-petit .ve-dv,.ve-porte .ve-dv{animation:ve-longe linear both;animation-timeline:scroll(root block);animation-range:0 90vh}@keyframes ve-longe{from{translate:-70px 0}to{translate:820px 0}}
.ve-porte .ve-dv{animation-name:ve-passe;animation-range:0 56vh}@keyframes ve-passe{from{translate:-40px 0}to{translate:560px 0}}
:is(.ve-petit,.ve-porte) .ve-ro{animation:ve-roule linear both;animation-timeline:scroll(root block);animation-range:0 90vh}@keyframes ve-roule{to{rotate:850deg}}
${images(':is(.ve-petit,.ve-porte)', 'linear both;animation-timeline:scroll(root block);animation-range:0 90vh;animation-iteration-count:2')}
}}
@media (max-width:900px){.entete.sur-clair .btn-petit{background:var(--btn);color:var(--btnt)!important;box-shadow:none}}
@media (max-width:900px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){.ve-cah{animation-range:entry 16% entry 74%}}
`;
