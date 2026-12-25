import { typo, echappe, nu } from './textes.mjs';
const SIGNES = [...' \u00a0!"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]_abcdefghijklmnopqrstuvwxyz{|}~«»’‘“”–…€×→°²ÀÂÇÈÉÊËÎÏÔÖÙÛÜàâäçèéêëîïôöùûüœæŒñ·≤≥'];
const MAIGRE = [25,25,24,35,65,56,85,69,20,31,31,44,63,27,49,28,44,61,34,57,58,58,58,59,53,58,59,28,27,63,63,63,53,88,70,64,70,70,59,56,72,72,35,54,66,55,87,73,77,61,77,63,61,64,67,68,93,65,62,60,31,44,31,50,55,59,55,59,57,34,56,57,24,27,55,26,87,58,60,59,59,40,51,34,58,55,81,56,55,50,33,24,33,63,48,48,27,27,46,46,50,73,66,63,100,43,37,70,70,70,59,59,59,59,35,35,77,77,67,67,67,55,55,55,55,57,57,57,57,24,24,60,60,58,58,58,93,89,114,58,28,55,55];
const GRAS = [19,19,30,42,75,61,94,70,23,36,36,39,63,30,45,31,49,64,43,61,61,65,63,62,58,63,63,31,31,63,63,63,58,94,75,69,72,75,61,59,74,77,46,61,75,59,96,78,77,70,77,71,66,71,74,73,104,77,67,65,38,49,38,50,61,64,60,64,61,38,59,62,30,31,63,31,93,63,62,64,64,48,56,40,63,62,91,63,63,56,37,29,37,63,56,56,30,30,56,56,50,86,66,63,100,47,39,75,75,72,61,61,61,61,46,46,77,77,74,74,74,61,61,61,60,61,61,61,61,30,30,62,62,63,63,63,96,93,111,63,31,55,55];
const CHASSE = new Map(SIGNES.map((c, i) => [c, [MAIGRE[i], GRAS[i]]])), signe = (c, g) => { const [a, b] = CHASSE.get(c) || [58, 62]; return (a + (b - a) * (g - 400) / 400) / 100; };
const LONG = 22;
export const lignesDe = (s, corpsPx, largeur, graisse = 400) => {
  const serre = graisse < 800 ? 0 : corpsPx > 27 ? -.022 : -.012, x = typo(echappe(s.replace(/\[([^\]]+)\]\([^)]*\)/g, '\u0002$1\u0003'))).replace(/&nbsp;/g, '\u00a0').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
  let g = graisse, code = 0, n = 1, ligne = 0;
  for (const mot of x.split(' ')) {
    const espace = ligne ? (signe(' ', g) + serre) * corpsPx : 0, net = mot.replace(/\*\*|[\u0002\u0003`]/g, ''), entier = net.length <= 18 && /^[^A-Za-zÀ-ÿ]*[A-Za-zÀ-ÿ’]+(?:-[A-Za-zÀ-ÿ’]+)+[^A-Za-zÀ-ÿ]*$/.test(net), bouts = [0];
    for (let i = 0; i < mot.length; i++) { const c = mot[i];
      if (c === '*' && mot[i + 1] === '*') { g = g === 700 ? graisse : 700; i++; } else if (c === '\u0002') g = graisse === 400 ? 600 : graisse; else if (c === '\u0003') g = graisse; else if (c === '`') { code = 1 - code; bouts[bouts.length - 1] += .28 * corpsPx; }
      else { bouts[bouts.length - 1] += (code ? .56 : signe(c, g) + serre) * corpsPx; if (((net.length > LONG && '/._=?'.includes(c)) || (c === '-' && !entier)) && /[\wÀ-ÿ]/.test(mot[i + 1] || '')) bouts.push(0); } }
    bouts.forEach((b, k) => { const e = k ? 0 : espace; if (ligne && ligne + e + b > largeur + .4) { n++; ligne = b; } else ligne += e + b; });
  }
  return n;
};
// la largeur d'un mot, pour savoir s'il tient dans sa case
export const chasse = (s, corpsPx, graisse = 400) => [...nu(s)].reduce((n, c) => n + signe(c, graisse), 0) * corpsPx;
export const ht = (s, corpsPx, largeur, interligne, graisse) => lignesDe(s, corpsPx, largeur, graisse) * interligne;
