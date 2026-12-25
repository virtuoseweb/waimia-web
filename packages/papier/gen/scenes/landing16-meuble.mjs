import { lignesDe } from '../../kit-v15/lignes.mjs';
export const n = (x) => +x.toFixed(1);
export const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const nu = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

const PETITS = /^(à|de|du|des|le|la|les|un|une|en|et|ou|où|par|pour|sur|dans|au|aux|qui|que|ce|ces|sa|son|ses|vos|nos|votre|notre|n’a|l’|d’|pas|plus)$/i;
export const coupeTitre = (h) => {
  let m = /^(.+?(?:&nbsp;| ):) (.+)$/.exec(h) || /^(.+?[.?!]) (.+)$/.exec(h); if (m) return [m[1], m[2]];
  const mots = h.split(' '), but = nu(h).length * .46; let i = 0, l = 0, choix = 1, ecart = 1e9;
  for (; i < mots.length - 1; i++) { l += nu(mots[i]).length + 1; if (!PETITS.test(nu(mots[i])) && Math.abs(l - but) < ecart) { ecart = Math.abs(l - but); choix = i + 1; } }
  return [mots.slice(0, choix).join(' '), mots.slice(choix).join(' ')];
};
const LIES = /(?<=^|[\s;(])(à|de|du|des|le|la|les|un|une|en|et|ou|où|dès|par|pour|sur|sans|dans|au|aux|qui|que|ce|ces|cette|sa|son|ses|vos|nos|votre|notre|leur|leurs|deux|ne|se) (?=\S)/gi;
export const soude = (h) => String(h).split(/(<[^>]+>)/).map((x, i) => (i % 2 ? x : x.replace(LIES, '$1&nbsp;'))).join('');
export const coupeChapeau = (s, max = 175) => {
  const [a, ...r] = String(s || '').split('\n\n'); if (r.length) return [a, r.join('\n\n')];
  const ph = a.split(/(?<=[.!?])\s+(?=[A-ZÀÉ])/); let i = 1; while (i < ph.length && ph.slice(0, i + 1).join(' ').length <= max) i++;
  return i < ph.length ? [ph.slice(0, i).join(' '), ph.slice(i).join(' ')] : [a, ''];
};
export const corps = (h, large, l, max, min) => { const t = nu(h).replace(/\u00a0/g, ' '); let s = max; for (; s > min && lignesDe(t, s, large, 800) > l; s -= .5); return s; };

const TYPES = [[/(?<=fichier )clients/i, 'fiche'], [/commandes?/i, 'bon'], [/devis/i, 'devis'], [/factur\w*/i, 'devis'], [/\bCRM\b/, 'fiche'], [/tableaux?|tableurs?/i, 'grille'], [/questions?|réponses?/i, 'bulle'], [/licences?|abonnements?/i, 'fiche'], [/mails?|messages?|newsletters?/i, 'bulle'], [/ressaisie|données?|informations?/i, 'grille'], [/relances?/i, 'bulle'], [/fichiers?|outils?/i, 'fiche'], [/essais?|démo\w*/i, 'bon'], [/prix|tarifs?/i, 'devis'], [/leads?|prospects?|contacts?|concurrents?/i, 'fiche'], [/reporting|rapports?|mesures?|trafic/i, 'grille'], [/process|procédures?/i, 'fiche'], [/articles?|contenus?/i, 'bon']];
const maj = (s) => s[0].toUpperCase() + s.slice(1);
export const papierDe = (titre, i = 0) => { for (const [r, type] of TYPES) { const m = r.exec(titre); if (m) return { type, mot: maj(m[0]) }; } return { type: ['bon', 'fiche', 'grille', 'bulle', 'devis'][i % 5], mot: '' }; };
const b = (x, y, l, h = 5, c = 'g') => `<path class="lf-${c}" d="M${x} ${y}h${l}v${h}h-${l}z"/>`;
const DEDANS = {
  bon: () => `${b(10, 32, 34)}${b(10, 41, 24)}${b(66, 32, 24, 14, 'c')}${b(10, 56, 80, 9, 'd')}${[72, 86, 100].map((y, i) => `${b(10, y, 10, 6, 'c')}${b(26, y, [38, 30, 34][i], 5)}${b(78, y, 12, 6, 'd')}`).join('')}${[0, 3, 7, 9, 13, 17, 19, 24, 28, 31].map((k) => b(10 + k, 116, k % 2 ? 1.6 : 2.4, 12, 'd')).join('')}`,
  devis: () => `${b(10, 32, 30)}${b(10, 41, 44)}${[58, 70, 82].map((y, i) => `${b(10, y, [46, 38, 42][i])}${b(76, y, 14, 5, 'd')}`).join('')}<path class="lf-a" d="M48 96h42v18h-42z"/>${b(54, 103, 14, 5, 'd')}${b(74, 103, 10, 5, 'd')}<path class="lf-l" d="M10 122c6 -10 10 4 15 -4s7 3 13 0"/>`,
  grille: () => `<path class="lf-d" d="M10 32h80v12h-80z"/><path class="lf-l" d="M10 56h80M10 68h80M10 80h80M10 92h80M10 104h80M10 116h80M10 128h80M36 44v84M63 44v84"/>${[0, 1, 2, 3, 4, 5, 6].map((k) => `${b(14, 48 + k * 12, [16, 12, 18, 14, 10, 16, 13][k])}${b(41, 48 + k * 12, [12, 16, 9, 14, 16, 10, 12][k])}`).join('')}<path class="lf-a" d="M64 69h25v10h-25z"/>${b(70, 72, 13, 4, 'd')}`,
  fiche: () => `<circle class="lf-d" cx="26" cy="46" r="9"/><path class="lf-d" d="M10 74c0 -20 32 -20 32 0z"/>${b(52, 40, 34, 6, 'd')}${b(52, 52, 24)}${b(52, 62, 30)}${[86, 98, 110, 122].map((y, i) => `${b(10, y, 18, 5, 'c')}${b(36, y, [48, 36, 52, 30][i])}`).join('')}`,
  bulle: () => `<path class="lf-d" d="M10 34h66v34h-46l-10 12v-12h-10z"/><path class="lf-q" d="M36 46c0 -9 15 -9 15 0c0 6 -7 5 -7.500 11M43.500 61.500v.5"/>${b(28, 90, 62, 24, 'c')}${b(34, 97, 42, 4, 'd')}${b(34, 105, 28, 4, 'd')}${b(10, 124, 50)}`,
};
export const feuille = ({ x, y, r = 0, e = 1, type = '', mot = '', ton = 'a', c = '', om = 1, pli = 0, coche = 0 }) => { const d = pli ? 'M0 1L82 0L100 17L99.500 136L.5 135Z' : 'M0 1L99.500 0L100 135.500L.5 136Z';
  return `<g class="lf lf-${ton}${c ? ` ${c}` : ''}" transform="translate(${n(x)} ${n(y)}) rotate(${r} 50 68) scale(${e})">${om ? `<path class="lf-o" d="${d}" transform="rotate(${-r}) translate(-6 7) rotate(${r})"/>` : ''}<path class="lf-f" d="${d}"/>${pli ? '<path class="lf-c" d="M82 0L83.500 16.500L100 17Z"/>' : ''}${mot ? `<text class="lf-t" x="10" y="23" font-size="${n(Math.max(10.8, Math.min(13.6, (coche ? 96 : 130) / mot.length)))}">${mot}</text>` : type ? b(10, 13, 40, 8, 'd') : ''}${type ? DEDANS[type]() : `${b(10, 14, 52)}${b(10, 25, 66)}${b(10, 36, 44)}`}</g>`; };
export const liasses = (x, y, l, k, ep = 9, tons = 'abacdab', g = 7) => { let s = ''; for (let i = 0; i < k; i++) { const dx = ((i * 5 + g) % 9) - 4, w = l + ((i * 7 + g) % 11) - 5, Y = y - (i + 1) * ep; s += `<path class="lf-f lf-${tons[i % tons.length]}" d="M${n(x + dx)} ${n(Y)}h${n(w)}v${ep}h${n(-w)}z"/><path class="lf-tr" d="M${n(x + dx)} ${n(Y + ep)}h${n(w)}"/>`; } return s; };

export const plaque = (mot, c = '', tag = 'span', href = '') => `<${tag}${href ? ` href="${href}"` : ''} class="lt-pl${mot ? '' : ' lt-vide'}${c ? ` ${c}` : ''}"${href ? '' : ' aria-hidden="true"'}><span class="lt-et">${mot || '<svg viewBox="0 0 80 14" width="80" height="14"><path class="lt-gr" d="M4 8c8 -9 12 6 20 0s10 -4 18 1s14 -6 22 -1"/></svg>'}</span><svg class="lt-co" viewBox="0 0 64 24" width="64" height="24" aria-hidden="true" focusable="false"><path class="lt-co-o" d="M2 8H62C62 20 50 27 32 27S2 20 2 8Z" transform="translate(-5 6)"/><path class="lt-co-a" d="M0 4H64V9C62 19 50 24 32 24S2 19 0 9Z"/><path class="lt-co-b" d="M0 4H64V9H0Z"/></svg></${tag}>`;
export const poignee = (c = '') => plaque('', `lt-nue${c ? ` ${c}` : ''}`).replace(/<span class="lt-et">[\s\S]*?<\/span>/, '');
export const fenetre = () => `<svg class="lt-fen" viewBox="0 0 220 420" aria-hidden="true" focusable="false"><path class="fe-m" d="M0 0H220V420H0Z"/><path class="fe-v" d="M14 14H206V406H14Z"/><path class="fe-t" d="M14 300L48 268V240H66V252L92 228L132 264V286H158V250H196V230H206V406H14Z"/><path class="fe-l" d="M104 292h12v16h-12zM172 268h12v16h-12z"/><path class="fe-e" d="M52 74l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3zM150 128l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/><path class="fe-b" d="M104 14h12v392h-12zM14 196h192v12H14z"/></svg>`;
export const lampe = () => `<svg class="lt-la" viewBox="0 0 300 330" aria-hidden="true" focusable="false"><path class="la-b" d="M470 402L168 214L214 58"/><path class="la-r" d="M470 389L176 206L218 74"/><circle class="la-n" cx="168" cy="214" r="13"/><circle class="la-n" cx="214" cy="58" r="10"/><g transform="translate(214 58) rotate(38)"><path class="la-o" d="M-28 -6L28 -6L58 62H-58Z" transform="translate(-9 5)"/><path class="la-a" d="M-26 -10H26L58 62H-58Z"/><path class="la-c" d="M-26 -10H-6L-20 62H-58Z"/><path class="la-l" d="M-58 62H58V72H-58Z"/><path class="la-n" d="M-13 -24H13V-10H-13Z"/></g></svg>`;
export const chaussetteSvg = '<path class="bas-o" d="M12 0H48V54C48 66 60 70 62 82C64 96 48 102 36 96C22 90 12 76 12 60Z" transform="translate(-6 7)"/><path class="bas-a" d="M12 0H48V54C48 66 60 70 62 82C64 96 48 102 36 96C22 90 12 76 12 60Z"/><path class="bas-b" d="M12 10H48V20H12ZM12 30H48V40H12Z"/><path class="bas-c" d="M50 66C58 72 63 80 61 88C57 98 44 99 38 96C36 86 40 74 50 66ZM12 54C20 54 26 60 26 68C26 74 22 78 18 79C14 73 12 66 12 60Z"/>';
export const chaussette = () => `<svg class="lt-ch" viewBox="0 0 70 104" width="70" height="104" aria-hidden="true" focusable="false">${chaussetteSvg}</svg>`;
