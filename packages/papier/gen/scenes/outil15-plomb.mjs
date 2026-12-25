import { typo, nu } from '../../kit-v15/textes.mjs'; import { GRAIN } from '../../kit-v15/papeterie.mjs';
export const n = (x) => +(+x).toFixed(2);
export const net = (t) => typo(nu(t)).replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&').replace(/&lt;/g, '<');
const att = (c) => c.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const SIGNES = [...' \u00a0!"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]_abcdefghijklmnopqrstuvwxyz{|}~«»’‘“”–…€×→°²ÀÂÇÈÉÊËÎÏÔÖÙÛÜàâäçèéêëîïôöùûüœæŒñ·≤≥'];
const GRAS800 = [19,19,30,42,75,61,94,70,23,36,36,39,63,30,45,31,49,64,43,61,61,65,63,62,58,63,63,31,31,63,63,63,58,94,75,69,72,75,61,59,74,77,46,61,75,59,96,78,77,70,77,71,66,71,74,73,104,77,67,65,38,49,38,50,61,64,60,64,61,38,59,62,30,31,63,31,93,63,62,64,64,48,56,40,63,62,91,63,63,56,37,29,37,63,56,56,30,30,56,56,50,86,66,63,100,47,39,75,75,72,61,61,61,61,46,46,77,77,74,74,74,61,61,61,60,61,61,61,61,30,30,62,62,63,63,63,96,93,111,63,31,55,55];
const LARGE = new Map(SIGNES.map((c, i) => [c, GRAS800[i] / 100]));
export const chasse = (t, esp = -.022) => [...t].reduce((w, c) => w + (LARGE.get(c) ?? .62) + esp, 0);
export const plomb = (t, q = 0) => [...t].map((c, i) => `<b class="${/[ \u00a0]/.test(c) ? 'ol-q' : q ? 'ol-q' : 'ol-c'}" data-c="${att(c)}" style="--i:${i}"></b>`).join('');
export const vide = (t) => { const x = net(t), m = /^\[(.*)\]$/.exec(x); return m ? `<b class="ol-c ol-k" data-c="["></b>${plomb(m[1], 1)}<b class="ol-c ol-k" data-c="]"></b>` : plomb(x); };
export const coupe = (t, k) => { const m = net(t).split(' '), L = (a, b) => chasse(m.slice(a, b).join(' ')); let best = null;
  const va = (d, r, l) => { if (r === 1) { const w = [...l, [d, m.length]], x = Math.max(...w.map(([a, b]) => L(a, b))), s = w.map(([a, b]) => m.slice(a, b).join(' ')), tetes = s.slice(0, -1), p = x + .012 * w.reduce((q, [a, b]) => q + L(a, b) ** 2, 0) + 2.4 * tetes.filter((z) => /(?:^|[ \u00a0])(?:[àa]|de|d’|un|une|le|la|les|et|ou|en|vos|votre|pour|que|qui|est|sur|par|dans)$/i.test(z)).length + 1.2 * s.slice(1).filter((z) => /^IA\b/.test(z)).length - 1.6 * tetes.filter((z) => /[:?,]$/.test(z)).length; if (!best || p < best[2]) best = [s, x, p]; return; } for (let i = d + 1; i <= m.length - r + 1; i++) va(i, r - 1, [...l, [d, i]]); };
  va(0, Math.min(k, m.length), []); return best; };
const fins = (L) => { let i = 0; return new Set(L.slice(0, -1).map((l) => (i += l.split(' ').length))); };
export const enLignes = (B, M) => { const b = fins(B), m = fins(M); return B.join(' ').split(' ').map((x, i) => `${x.replace(/\u00a0/g, '&nbsp;')}${b.has(i + 1) ? (m.has(i + 1) ? '<br>' : '<br class="bo">') : m.has(i + 1) ? '<br class="bt">' : ''}`).join(' '); };

export const titre = (h, lb, lm) => { if (/<|&(?!nbsp|amp)/.test(h)) return h; const t = net(h), k = (l) => { for (let i = 1; i < 6; i++) { const c = coupe(t, i); if (c[1] <= l) return c[0]; } return coupe(t, 6)[0]; }; return enLignes(k(lb), k(lm)); };

export const cssPlomb = `
.page{--grain:url(${GRAIN.uri})}
.page .ol{--bois:color-mix(in oklab,var(--s-apps) 34%,var(--m-apps,#FFD86E));--bois-c:color-mix(in oklab,var(--s-apps) 14%,var(--m-apps,#FFD86E));--bois-f:color-mix(in oklab,var(--s-apps) 68%,var(--m-apps,#FFD86E))}
.ol .bt{display:none}
.ol-li{display:flex;align-items:stretch;white-space:nowrap;font-family:var(--titre);font-weight:800;font-kerning:none;font-feature-settings:"liga" 0,"calt" 0;line-height:var(--hl);height:var(--hl);letter-spacing:0}
.ol-li>b{position:relative;flex:none;display:block;font:inherit;padding:0 .012em;color:var(--b90)}
.ol-c{background:linear-gradient(var(--b76) 0 5%,transparent 0),linear-gradient(to right,var(--b45) 0 .045em,var(--b58) 0 calc(100% - .045em),var(--b64) 0)}
.ol-q{background:linear-gradient(to right,var(--c1) 0 .03em,var(--champ) 0 calc(100% - .03em),var(--c3) 0)}
.ol-c::before,.ol-q::before{content:attr(data-c);display:block;white-space:pre;transform:scaleY(-1);text-shadow:-.028em -.034em 0 var(--b45)}
.ol-q::before{visibility:hidden}.ol-k{color:var(--btn)}
.ol-fin{flex:1 1 0;min-width:0;background:repeating-linear-gradient(to right,var(--c1) 0 .03em,var(--champ) 0 .47em,var(--c3) 0 .5em)}
/* l'encre : le rouleau passe, l'oeil de la lettre devient noir au moment ou il la touche */
.ol-li.encre .ol-c{color:var(--avant)}.ol-li.encre .ol-c::before{text-shadow:-.028em -.034em 0 var(--b52)}
@media (prefers-reduced-motion:no-preference){
.ol-c{transition:color .09s linear}.ol-li.roule .ol-c{transition-delay:calc(var(--x,0)*.52s + .05s)}
.tombe{animation:ol-tombe .36s cubic-bezier(.5,0,.85,.55) both}
@keyframes ol-tombe{0%{transform:translateY(-1.9em) rotate(-13deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}58%{transform:translateY(0) rotate(0);animation-timing-function:cubic-bezier(.2,.8,.4,1)}74%{transform:translateY(-.1em) rotate(2deg);animation-timing-function:cubic-bezier(.6,0,.9,.5)}100%{transform:none}}
}
`;
