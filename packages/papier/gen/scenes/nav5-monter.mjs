import { entete, cssEntete5, jsEntete5 } from '../../kit-v15/entete5.mjs'; import { pied, cssPied5, jsPied5 } from '../../kit-v15/pied5.mjs';
const une = (s, a, quoi) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${quoi} : ancre trouvée ${n} fois, 1 attendue (${a.slice(0, 70)})`); return s.indexOf(a); };
const entre = (s, a, b, quoi, neuf, avecFin = false) => { const i = une(s, a, quoi), j = s.indexOf(b, i); if (j < 0) throw new Error(`${quoi} : fin introuvable (${b.slice(0, 70)})`); return s.slice(0, i) + neuf + s.slice(avecFin ? j + b.length : j); };
export const cssSansEntete = (css, neuf = '') => entre(css, '.page{timeline-scope:--seuil,--texte}', '.sombre .btn:not(.btn-2),.nuit .btn:not(.btn-2){', 'style de l’en-tête', neuf);
export const cssSansPied = (css, neuf = '') => entre(css, '.pied{position:relative;background:var(--sol)', '.pied-champ{max-width:none}}', 'style du pied', neuf, true);
export const remplacer = (html, { pied: optPied = {} } = {}) => {
  const vieux = html.slice(html.indexOf('<a class="evite"'), html.indexOf('</header>')), lp = (vieux.match(/sur-lp/) && vieux.match(/href="#formulaire">([^<]+)</) || [])[1] || '';
  const sur = /sur-clair/.test(vieux) ? 'clair' : (vieux.match(/<header class="entete sur-(\w+)/) || [])[1], cour = vieux.match(/aria-current="(\w+)">([^<]+)</) || [];
  const plus = (vieux.match(/<div class="menu-plus">(<button class="fl-ligne"[\s\S]*?<\/button>)?/) || [])[1] || '';
  let h = entre(html, '<a class="evite"', '</header>', 'en-tête', entete({ sur, actif: cour[2] || '', ici: cour[1] === 'page', lp }).replace('<div class="menu-plus">', (x) => x + plus), true);
  const p = h.match(/<footer(?: data-cle="[^"]*")? class="pied[^>]*>/g) || []; if (p.length !== 1) throw new Error(`pied : trouvé ${p.length} fois`);
  const i = h.indexOf(p[0]), j = h.indexOf('</footer>', i), ancien = h.slice(i, j);
  h = h.slice(0, i) + pied({ toits: ancien.includes('pied-toits'), lp: ancien.includes('pied-lp'), ...optPied }).replace('<footer', '<footer data-cle="pied"') + h.slice(j + 9);
  const reste = cssSansEntete(h), plein = /\.entete::before\{[^}]*opacity:1/.test(reste) ? '.page .entete{--ba5:1!important}' : '';
  h = cssSansPied(cssSansEntete(h, `${cssEntete5}${plein}\n`), cssPied5);
  return entre(h, 'componentDidMount(){', 'componentDidMount(){', 'script', `componentDidMount(){${jsEntete5()}${jsPied5()}`, true);
};
