import { cssEntete5, jsEntete5 } from '../../kit-v15/entete5.mjs'; import { cssPied5, jsPied5 } from '../../kit-v15/pied5.mjs';
import { entete7, cssEntete7, jsEntete7, compte7 } from './nav7-entete.mjs'; import { pied7, cssPied7, jsPied7 } from './nav7-pied.mjs';
const une = (s, a, quoi) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${quoi} : trouvé ${n} fois, 1 attendue (${a.slice(0, 70)})`); return s.indexOf(a); };
const poser = (s, a, neuf, quoi) => { const i = une(s, a, quoi); return s.slice(0, i) + neuf + s.slice(i + a.length); };
export const remplacer7 = (html, { actif = '', ...pied } = {}) => {
  const i = une(html, '<a class="evite"', 'en-tête'), j = html.indexOf('</header>', i) + 9, vieux = html.slice(i, j);
  const sur = /sur-clair/.test(vieux) ? 'clair' : (vieux.match(/<header class="entete sur-(\w+)/) || [])[1], lp = (/sur-lp/.test(vieux) && vieux.match(/href="#formulaire">([^<]+)</) || [])[1] || '', plus = (vieux.match(/<div class="menu-plus">(<button class="fl-ligne"[\s\S]*?<\/button>)?/) || [])[1] || '';
  const tete = entete7({ sur, actif, lp }).replace('<div class="menu-plus">', (x) => x + plus); let h = html.slice(0, i) + tete + html.slice(j);
  const p = h.match(/<footer(?: data-cle="[^"]*")? class="pied[^>]*>/g) || []; if (p.length !== 1) throw new Error(`pied : trouvé ${p.length} fois`);
  const a = h.indexOf(p[0]), b = h.indexOf('</footer>', a) + 9, ancien = h.slice(a, b), cle = (p[0].match(/ data-cle="[^"]*"/) || [''])[0];
  const neuf = pied7({ toits: ancien.includes('pied-toits'), lp: ancien.includes('pied-lp'), photo: (ancien.match(/<img src="([^"]+)"/) || [])[1], ici: actif, ...pied }).replace('<footer', `<footer${cle}`); h = h.slice(0, a) + neuf + h.slice(b);
  const n = compte7(tete).length + compte7(neuf).length; if (n > 45) throw new Error(`${n} liens dans l’en-tête et le pied, 45 au plus`);
  h = poser(poser(h, cssEntete5, cssEntete7, 'style de l’en-tête'), cssPied5, cssPied7, 'style du pied');
  return poser(poser(h, jsEntete5(), jsEntete7(), 'script de l’en-tête'), jsPied5(), jsPied7(), 'script du pied');
};
