import { lignesDe } from '../../kit-v15/lignes.mjs'; import { nu, typo } from '../../kit-v15/textes.mjs';
export const n = (x) => +(+x).toFixed(1);

const brute = (t, corps, g) => { let a = 0, b = 9000; while (b - a > .4) { const m = (a + b) / 2; if (lignesDe(t, corps, m, g) === 1) b = m; else a = m; } return b; };
export const largeur = (t, corps, g = 800) => { const x = typo(nu(t)).replace(/&nbsp;/g, '\u00a0'); if (x.includes(' ')) return brute(x, corps, g); const a = brute('n n', corps, g), b = brute('n n n', corps, g) - a; return brute(`n ${x}`, corps, g) - b; };
const PETITS = /^(?:à|au|aux|de|des|du|d’|en|et|ou|le|la|les|l’|un|une|pour|par|sur|sans|dans|avec|qui|que|son|sa|ses|vos|votre|notre|nos|est|ne|se|ce|cet|cette|ces|«|ia|chaque|plus)$/i;
export const coupe = (texte, combien, large, corps = 100) => { const M = typo(nu(texte)).replace(/&nbsp;/g, '\u00a0').split(' '), L = M.length; if (combien > L) return null; const W = {}, w = (i, j) => (W[`${i},${j}`] ??= largeur(M.slice(i, j).join(' '), corps));
  let mieux = null; const va = (i, k, faites, cout) => { if (mieux && cout >= mieux.cout) return; if (k === combien) { if (i === L) mieux = { cout, l: faites }; return; }
    for (let j = i + 1; j <= L - (combien - k - 1); j++) { const x = w(i, j) / large(k); if (x > 1) break; const fin = M[j - 1].split('\u00a0').pop(); va(j, k + 1, [...faites, M.slice(i, j).join(' ')], cout + (1 - x) ** 2 + (j < L && PETITS.test(fin) ? 3 : 0)); } };
  va(0, 0, [], 0); return mieux && mieux.cout < 3 ? mieux.l : null; };
export const titreEnRangees = (texte, { haut, nmin = 2, nmax = 6, large, rapport = 1.1, max = 999 }) => { for (let q = nmin; q <= nmax; q++) { const rang = haut / q, corps = Math.min(max, rang / rapport), l = coupe(texte, q, (k) => large(k, q) * 100 / corps); if (l) return { l, rang, corps }; } const q = nmax; return { l: typo(nu(texte)).replace(/&nbsp;/g, '\u00a0').split(' ').reduce((a, m, i, M) => { const k = Math.min(q - 1, Math.floor(i * q / M.length)); (a[k] ||= []).push(m); return a; }, []).map((x) => x.join(' ')), rang: haut / q, corps: haut / q / rapport * .8 }; };

export const titreAuTelephone = (texte, { large = 350, fin = 206, max = 47, min = 27, nmax = 7, haut = 999 } = {}) => { for (const H of haut < 999 ? [haut, 999] : [999]) for (let corps = max; corps >= min; corps -= .5) for (let q = 2; q <= nmax && q * corps * 1.17 <= H; q++) { const l = coupe(texte, q, (k) => (k === q - 1 ? fin : large) * 100 / corps); if (l) return { l, corps }; } return { l: null, corps: min }; };

const T = ['var(--h1)', 'var(--fond)', 'var(--h2)', 'var(--h1)', 'var(--loin)', 'var(--h3)', 'var(--fond)', 'var(--h2)', 'var(--pale)', 'var(--h1)', 'var(--b90)'];
export const ton = (r, k) => T[(((r * 7 + k * 5 + ((r * k) % 3)) % T.length) + T.length) % T.length];
export const pan = ({ rangs, x0, x1, cw, sauf = () => 0, j = 2.5, serrures = 1 }) => { const F = {}; let cl = '', so = '', se = '', fe = ''; const k0 = Math.floor(x0 / cw), k1 = Math.ceil(x1 / cw);
  rangs.forEach(([y, h], r) => { for (let k = k0; k < k1; k++) { if (sauf(r, k)) continue; const x = k * cw + j, a = cw - 2 * j, t = y + j, b = h - 2 * j; (F[ton(r, k)] ||= []).push(`M${n(x)} ${n(t)}h${n(a)}v${n(b)}h${n(-a)}Z`);
    cl += `M${n(x)} ${n(t)}h${n(a)}v${n(b)}h-3v${n(-b + 3)}h${n(3 - a)}Z`; so += `M${n(x)} ${n(t)}h3v${n(b - 3)}h${n(a - 3)}v3h${n(-a)}Z`;
    if (serrures) { const sx = x + a - 17, sy = t + b * .56; se += `M${n(sx - 6.5)} ${n(sy)}a6.500 6.500 0 1 0 13 0a6.500 6.500 0 1 0 -13 0Z`; fe += `M${n(sx - 1.2)} ${n(sy - 3.4)}h2.400v6.800h-2.400Z`; if ((r + k) % 3 === 0) fe += [0, 1, 2].map((q) => `M${n(x + a * .3)} ${n(t + 14 + q * 8)}h${n(a * .34)}v3h${n(-a * .34)}Z`).join(''); } } });
  return `${Object.entries(F).map(([c, d]) => `<path style="fill:${c}" d="${d.join('')}"/>`).join('')}<path class="cu-jc" d="${cl}"/><path class="cu-js" d="${so}"/><path class="cu-ser" d="${se}"/><path class="cu-fe" d="${fe}"/>`; };

export const O = {
  colis: '<path class="cu-carton" d="M-44 -62H44V0H-44Z"/><path class="cu-carton2" d="M-44 -62L-30 -78H58L44 -62ZM44 -62L58 -78V-16L44 0Z"/><path class="cu-n" fill-opacity=".85" d="M-8 -62L4 -78H16L6 -62V-34H-8Z"/><path class="cu-p" d="M12 -26H38V-8H12Z"/><path class="cu-l cu-f" d="M17 -20H33M17 -14H27"/>',
  casse: '<path class="cu-carton" d="M-46 -56H40V0H-46Z"/><path class="cu-carton2" d="M-46 -56L-68 -80L-28 -74L-12 -56ZM40 -56L64 -72L34 -84L8 -56Z"/><path class="cu-n" d="M-6 -56L4 -40L-8 -30L6 -16L-4 0H8L18 -18L4 -30L16 -42L8 -56Z"/><path class="cu-b76" d="M-34 -56L-26 -78L-14 -56ZM14 -56L26 -92L34 -56Z"/>',
  lampe: '<path class="cu-n" d="M-26 -8H26V0H-26Z"/><path class="cu-l" style="stroke-width:7" d="M0 -8L-16 -46L6 -74"/><path class="cu-b52" d="M-12 -96L30 -78L20 -46L-24 -66Z"/><path class="cu-lum" d="M-24 -66L20 -46L14 -38Q-10 -40 -28 -56Z"/>',
  lettre: '<path class="cu-p" d="M-48 -62H48V0H-48Z"/><path class="cu-b90" d="M-48 -62L0 -24L48 -62Z"/><path class="cu-l cu-f" d="M-48 -62L0 -24L48 -62"/><path class="cu-b52" d="M26 -20H40V-8H26Z"/>',
  facture: '<path class="cu-p" d="M-32 -96H32V-4L21 -12L11 -4L0 -12L-11 -4L-21 -12L-32 -4Z"/><path class="cu-l cu-f" d="M-20 -80H8M-20 -64H20M-20 -52H20M-20 -40H12"/><path class="cu-b52" d="M2 -30H22V-20H2Z"/>',
  photo: '<path class="cu-p" d="M-44 -84H44V0H-44Z"/><path class="cu-b76" d="M-34 -74H34V-20H-34Z"/><path class="cu-c3" d="M-34 -20L-12 -50L4 -32L16 -46L34 -20Z"/><path class="cu-l cu-f" d="M-6 -74L4 -56L-8 -44L6 -30"/>',
  etiquette: '<path class="cu-l cu-f" d="M-34 -44C-54 -64 -40 -92 -16 -88"/><path class="cu-p" d="M-40 -44L-22 -66H50V-22H-22Z"/><circle class="cu-n" cx="-22" cy="-44" r="5"/><path class="cu-l" d="M-4 -50H36M-4 -37H22"/>',
  dossier: '<path class="cu-c3" d="M-50 -78H-14L-4 -66H50V0H-50Z"/><path class="cu-p" d="M-40 -70H36V-20H-40Z"/><path class="cu-l cu-f" d="M-30 -58H20M-30 -48H26"/><path class="cu-b52" d="M-50 -40H50V0H-50Z"/><path class="cu-pale" d="M-22 -28H22V-14H-22Z"/>',
  classeur: '<path class="cu-c3" d="M-26 -96H26V0H-26Z"/><path class="cu-p" d="M-16 -82H16V-46H-16Z"/><circle class="cu-n" cx="0" cy="-22" r="8"/><path class="cu-l cu-f" d="M-9 -72H9M-9 -62H5"/>',
  cv: '<path class="cu-p" d="M-34 -96H34V0H-34Z"/><circle class="cu-n" cx="-14" cy="-74" r="8"/><path class="cu-n" d="M-28 -52A14 14 0 0 1 0 -52Z"/><path class="cu-l cu-f" d="M8 -76H24M8 -64H22M-24 -38H24M-24 -26H24M-24 -14H10"/>',
  agenda: '<path class="cu-p" d="M-44 -82H44V0H-44Z"/><path class="cu-c3" d="M-44 -82H44V-60H-44Z"/><path class="cu-b90" d="M-34 -50H-18V-36H-34ZM-8 -50H8V-36H-8ZM18 -50H34V-36H18ZM-34 -26H-18V-12H-34ZM18 -26H34V-12H18Z"/><path class="cu-n" d="M-8 -26H8V-12H-8ZM-26 -92H-18V-72H-26ZM18 -92H26V-72H18Z"/>',
  avis: '<path class="cu-p" d="M-52 -92H52V-26H-6L-26 -4V-26H-52Z"/><path class="cu-n" d="M-32 -48L-26 -60L-38 -68L-24 -70L-18 -82L-12 -70L2 -68L-10 -60L-4 -48L-18 -55Z"/><path class="cu-l cu-f" d="M12 -48L16 -58L8 -66H18L23 -78L28 -66H38L30 -58L34 -48L23 -54Z"/>',
  contrat: '<path class="cu-p" d="M-34 -96H34V0H-34Z"/><path class="cu-l cu-f" d="M-22 -80H10M-22 -66H22M-22 -54H22M-22 -42H14"/><path class="cu-r" d="M-20 -14C-10 -30 -6 -4 2 -18S16 -20 22 -14"/>',
  telephone: '<path class="cu-n" d="M-26 -100H26V0H-26Z"/><path class="cu-lum" d="M-20 -90H20V-14H-20Z"/><path class="cu-p" d="M-14 -80H10V-58H-14Z"/><path class="cu-b76" d="M-8 -50H14V-32H-8Z"/>',
  valise: '<path class="cu-l" style="stroke-width:7" d="M-16 -70V-90H16V-70"/><path class="cu-n" d="M-50 -70H50V-6H-50Z"/><path class="cu-c1" d="M-50 -50H50V-42H-50Z"/><path class="cu-n" d="M-38 -6H-24V0H-38ZM24 -6H38V0H24Z"/>',
  camion: '<path class="cu-b52" d="M-52 -58H14V-10H-52Z"/><path class="cu-c3" d="M14 -44H36L50 -26V-10H14Z"/><path class="cu-b90" d="M21 -37H33L42 -25H21Z"/><circle class="cu-n" cx="-30" cy="-9" r="10"/><circle class="cu-n" cx="30" cy="-9" r="10"/><circle class="cu-p" cx="-30" cy="-9" r="4"/><circle class="cu-p" cx="30" cy="-9" r="4"/><path class="cu-l cu-f" style="stroke:var(--papier)" d="M-42 -42H-8M-42 -30H-20"/>',
  cintre: '<path class="cu-l" d="M0 -60C0 -76 14 -74 12 -84C10 -92 -2 -92 -4 -84M0 -60L-44 -34H44Z"/>',
};
const MOTS = [['avis', /avis|rembours|réclam|étoile|satisf/], ['casse', /cass|abîm|litige|défaut/], ['lampe', /lampe|renvoi|renvoyer|retour/], ['lettre', /adresse|courrier|message|e-mail|relanc/], ['cv', /candidat|cv\b|recrut|profil|entretien/], ['agenda', /rendez-vous|planning|congé|absence|agenda|\bdates?\b|\bjours?\b/], ['facture', /factur|devis|paie|prix|montant/], ['contrat', /contrat|juridi|document|dossier du personnel|signature/], ['colis', /colis|commande|livr|stock|transport/], ['etiquette', /souci|tri|class|étiquet|qualif/], ['dossier', /dossier|pièces|client|fiche|crm/], ['telephone', /appel|téléphon|chat|site/]];
export const objetDe = (texte, sauf = new Set()) => { const t = nu(texte).toLowerCase(), r = MOTS.find(([o, x]) => !sauf.has(o) && x.test(t))?.[0] || ['lettre', 'dossier', 'classeur', 'colis', 'facture', 'agenda', 'contrat', 'photo', 'telephone'].find((o) => !sauf.has(o)) || 'dossier'; sauf.add(r); return r; };
export const objetsDe = (L) => { const pris = new Set(), dit = (t) => /colis|lampe|cass|avis|factur|contrat|rendez-vous|candidat/i.test(t), R = []; for (const i of [...L.keys()].sort((a, b) => dit(L[b]) - dit(L[a]))) R[i] = objetDe(L[i], pris); return R; };
export const pose = (o, x, y, e = 1, r = 0, c = '') => `<g class="cu-ob ${c}" transform="translate(${n(x)} ${n(y)})${r ? ` rotate(${r})` : ''} scale(${e})">${O[o] || ''}</g>`;
export const cle = (c = 'cu-n') => `<path class="${c}" fill-rule="evenodd" d="M0 -17A17 17 0 1 1 -16 6H-46V16H-55V6H-62V16H-71V-6H-16A17 17 0 0 1 0 -17ZM3 -7A7 7 0 1 0 3 7A7 7 0 1 0 3 -7Z"/>`;

export const cssMur = `
.cu-jc{fill:var(--papier);fill-opacity:.62}.cu-js{fill:var(--mi);fill-opacity:.85}.cu-ser{fill:var(--mi)}.cu-fe{fill:var(--nuit);fill-opacity:.42}.cu-carton{fill:var(--b76)}.cu-carton2{fill:var(--b64)}
`;
