import { ht, som, cotes } from './billet-modele.mjs';
import { COTES } from './guide-formes.mjs'; import { FORMES_15 } from './guide15-formes.mjs';
const nu = (x) => x.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
const large = (v) => { const s = nu(v).trim(), m = /^([\d\s,.]*\d)(.*)$/.exec(s), mot = (x) => Math.max(0, ...x.trim().split(/\s+/).map((y) => y.length)); return m ? m[1].length + (m[2].trim() ? .4 + .5 * mot(m[2]) : 0) : Math.max(mot(s), s.length / 2); };
export const FORMES_SITE = {
  chiffres: (b) => { const n = b.liste.length; return FORMES_15.chiffres(b).replace('class="bi-large ', 'class="bi-large gu-tient ').replace(`style="--n:${n}"`, `style="--n:${n > 6 ? 4 : n > 4 ? 3 : n};--c:${Math.max(...b.liste.map(([v]) => large(v))).toFixed(1)}"`); },
  film: (b) => `<figure class="bi-large gu-film" data-visuel><video src="${b.source}" poster="${b.img}"${b.l && b.h ? ` width="${b.l}" height="${b.h}"` : ''} aria-label="${b.alt}" controls muted playsinline preload="none"></video>${b.legende ? `<figcaption>${b.legende}</figcaption>` : ''}</figure>`,
  volets: (b) => `<div class="bi-large gu-chemises gu-volets" style="--n:${b.liste.length}" data-visuel>${b.liste.map((x) => `<section class="gu-ch"><h3>${x.t}</h3><div class="gu-vo">${x.sous ? `<p><b>${x.sous}</b></p>` : ''}<ul class="puces">${x.l.map((y) => `<li><p>${y}</p></li>`).join('')}</ul></div></section>`).join('')}</div>`,
};
export const COTES_SITE = {
  chiffres: (b) => { const n = b.liste.length; return n > 4 ? cotes(34 + 180 * Math.ceil(n / 2), 34, 0, 34 + 226 * Math.ceil(n / (n > 6 ? 4 : 3)), 34, 0) : COTES.chiffres(b); },
  film: (b) => { const l = b.legende || ''; return cotes(34 + 199 + 14 + ht(l, 17, 350, 24.6), 34, 14 + ht(l, 17, 350, 24.6), 34 + 562 + 14 + ht(l, 18, 720, 26), 34, 14 + ht(l, 18, 720, 26)); },
  volets: (b) => COTES.chemises({ liste: b.liste.map((x) => ({ t: x.t, l: [x.sous, ...x.l].filter(Boolean) })) }),
};
const CSS = {
  chiffres: '.gu-tient{row-gap:16px}.gu-tient>div{grid-template-columns:minmax(0,1fr)}.gu-tient dt{container-type:inline-size}.gu-tient dt>*{--fb:min(clamp(52px,5.4vw,80px),calc(100cqi/var(--c)/.6))}.gu-tient dt b{font-size:var(--fb)}.gu-tient dt span{font-size:clamp(15px,calc(var(--fb)*.5),24px)}@media (max-width:900px){.gu-tient{row-gap:12px}.gu-tient dt>*{--fb:min(52px,calc(100cqi/var(--c)/.6))}}',
  film: '.gu-film video{display:block;width:100%;height:auto;aspect-ratio:16/9;background:var(--nuit);box-shadow:-9px 11px 0 var(--b90)}.gu-film figcaption{margin-top:14px;max-width:40em;font-size:18px;line-height:1.45;color:var(--encre)}@media (max-width:900px){.gu-film figcaption{font-size:17px}}',
  volets: '.gu-prose .gu-vo{display:grid;gap:14px;align-content:start;background:var(--of);padding:20px 24px 28px}.gu-prose .gu-vo ul{background:none;padding:0}.gu-prose .gu-vo p{font-size:17.5px;line-height:1.42;color:var(--encre)}',
};
export const cssSite = (sections) => Object.keys(CSS).filter((k) => sections.some((s) => s.corps?.some((b) => b?.forme === k))).map((k) => CSS[k]).join('');
