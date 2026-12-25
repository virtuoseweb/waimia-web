const COURTS = new Set('à a la le les du de des ou où et que qui un une en au aux ne ni si se sa son ses ce ces cet mon ma mes vos nos par sur il on y est'.split(' '));
const L = { i: .3, j: .32, l: .31, f: .38, t: .4, r: .48, m: .93, w: .91, s: .56, z: .56, œ: .96, I: .46, J: .61, M: .96, W: 1.04, E: .61, F: .59, L: .59, 1: .43, 7: .58, ' ': .19, '\u00a0': .19, '’': .3, ',': .3, '.': .31, ':': .31, ';': .31, '!': .3, '(': .36, ')': .36, '-': .45, '«': .6, '»': .6, '%': .94 };
const em = (t) => [...t.replace(/&nbsp;/g, '\u00a0').replace(/&\w+;/g, '-')].reduce((n, c) => n + (L[c] ?? (c >= 'A' && c <= 'Z' ? .73 : .62)) - .02, 0);
const court = (m) => COURTS.has(m.toLowerCase().split(/\u00a0|\u202f|&nbsp;/).at(-1).replace(/^[«(“"\s\u00a0]+/, '').replace(/^&nbsp;/, '').replace(/^(?:l|d|qu|n|s|c|j|m|t|jusqu|lorsqu|puisqu)’/, ''));
const lierTexte = (texte, max, bloc, suiteBalise) => {
  const p = texte.split(/([ \n\t]+)/); let r = '';
  for (let i = 0; i < p.length; i += 2) {
    if (!p[i] || !court(p[i])) { r += p[i] + (p[i + 1] ?? ''); continue; }
    let j = i; while (j + 2 < p.length && court(p[j])) j += 2;
    if (!p[j]) { r += p.slice(i, j - 1).filter((x, k) => k % 2 === 0).join('&nbsp;') + (suiteBalise ? '&nbsp;' : p[j - 1]); break; }
    if (j === i) { r += p[i] + (p[i + 1] ?? ''); continue; }
    let mots = []; for (let k = i; k <= j; k += 2) mots.push(p[k]);
    if (em(mots.join(' ')) <= max) r += mots.join('&nbsp;');
    else if (bloc) r += `<bdi class="lie">${mots.join(' ')}</bdi>`;
    else { while (mots.length > 2 && em(mots.join(' ')) > max) { r += mots.shift() + ' '; } r += em(mots.join(' ')) <= max ? mots.join('&nbsp;') : mots.join(' '); }
    r += p[j + 1] ?? ''; i = j;
  }
  return r;
};
const NOMBRE = /(?<![\wÀ-ÿ-])(?:dix|vingt|trente|quarante|cinquante|soixante|quatre-vingt)(?:-(?:et|dix|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|onze|douze|treize|quatorze|quinze|seize))+(?![\wÀ-ÿ-])/gi;
// « confieriez-vous », « attire-t-elle », « d'expert-comptable ? » : un titre ne se coupe pas au trait d'union. Le mot se lie avec ce qu'une insécable lui attache (une ligne se coupe devant un bloc, insécable ou pas), sauf si ce groupe devient trop long pour le téléphone ; jamais dans un groupe déjà lié, dont la largeur se mesurerait trop courte
const COMPOSE = /(?<![\p{L}\p{N}’-])(?:[ldnscjmt]’|qu’)?\p{L}+(?:-\p{L}+)+(?![\p{L}\p{N}-])/iu;
const tient = (m) => { const c = COMPOSE.exec(m); return !c || c[0].length > 19 || (em(m) > 8 && /\p{L}/u.test(m.slice(0, c.index).replace(/&nbsp;/g, ''))) ? m : `<bdi class="lie">${m}</bdi>`; };
const tientTout = (t) => t.split(/(<bdi class="lie">[^<]*<\/bdi>)/).map((x, i) => (i % 2 ? x : x.replace(/[^ \n\t]+/g, tient))).join('');
const entier = (t) => (t.includes('class="lie"') ? `<bdi class="lie-t">${t}</bdi>` : t);
const BREF = /^(?:[ldnscjm]’|qu’)?\p{L}{1,3}[.?!]?$/u, sansBdi = (x) => x.replace(/<\/?bdi[^>]*>/g, '');
const bouts = (t, max, debut, fin) => {
  const T = t.match(/<bdi class="lie">[^<]*<\/bdi>|[^ \n\t]+/g) || []; if (T.length < 3) return t;
  const joint = (a, b) => { const x = `${sansBdi(a)} ${sansBdi(b)}`; return em(x) <= max ? x.replace(/ /g, '&nbsp;') : `<bdi class="lie">${x}</bdi>`; };
  if (fin && BREF.test(T.at(-1)) && em(sansBdi(T.at(-2)) + ' ' + T.at(-1)) <= 8.2) T.splice(-2, 2, joint(T.at(-2), T.at(-1)));
  if (debut && T.length > 2 && BREF.test(T[0]) && /^<bdi|&nbsp;/.test(T[1]) && em(T[0] + ' ' + sansBdi(T[1])) <= 10) T.splice(0, 2, joint(T[0], T[1]));
  return (/^[ \n\t]/.test(t) ? ' ' : '') + T.join(' ') + (/[ \n\t]$/.test(t) ? ' ' : '');
};
const lierHtml = (html, max, bloc, rang = 0) => { const p = html.split(/(<svg[\s\S]*?<\/svg>|<[^>]+>)/); const mots = p.flatMap((x, i) => (i % 2 || !x.trim() ? [] : [i])); return p.map((x, i) => (i % 2 || !x.trim() || p[i - 1] === '<bdi class="lie">' ? x : entier((!bloc || /bi-un/.test(p[i - 1]) ? (y) => y : tientTout)(((y) => (rang ? bouts(y, max, rang === 1 && i === mots[0], i === mots.at(-1)) : y))(lierTexte(x, max, bloc, !!p[i + 1] && !/^<(?:br|svg|\/)/.test(p[i + 1]))).replace(NOMBRE, (n) => (bloc ? `<bdi class="lie">${n}</bdi>` : n)))))).join(''); };
export const lier = (html) => html
  .replace(/(<h([123])\b[^>]*>)([\s\S]*?)(<\/h\2>)/g, (x, a, n, c, b) => a + lierHtml(c, n === '1' ? 5 : 3.4, true, n < 3 ? +n : 0) + b)
  .replace(/(<(a|button)\b[^>]*class="(?:[^"]* )?btn(?: [^"]*)?"[^>]*>)([\s\S]*?)(<\/\2>)/g, (x, a, n, c, b) => a + lierHtml(c, 11, false) + b)
  .replace(/<a\b[^>]*>(?:(?!<\/a>)[\s\S])*?<b\b[\s\S]*?<\/a>/g, (x) => x.replace(/(<b\b[^>]*>)([^<]+)(<\/b>)/g, (y, a, c, b) => a + lierHtml(c, 3.4, true) + b))
  .replace(/(<summary\b[^>]*>)([\s\S]*?)(<\/summary>)/g, (x, a, c, b) => a + lierHtml(c, 3.4, true) + b);
export const cssLiaisons = '.page :is(.lie-t,.lie){text-decoration:inherit}.page .lie{display:inline-block}.page .lie-x{display:inline}.page .qr summary:hover .lie{text-decoration:underline 2px}';
export const jsLiaisons = () => `(()=>{const L=[...document.querySelectorAll('.lie')],m=()=>{for(const g of L)g.classList.remove('lie-x');for(const g of L.filter((g)=>g.offsetHeight>1.7*parseFloat(getComputedStyle(g).fontSize)))g.classList.add('lie-x')};let r;const q=()=>{cancelAnimationFrame(r);r=requestAnimationFrame(m)};document.fonts.ready.then(m);document.fonts.addEventListener('loadingdone',q);addEventListener('load',q);addEventListener('resize',q);document.addEventListener('toggle',q,true)})();`;

export const groupeLarge = (h1) => Math.max(0, ...[...lier(`<h1>${h1}</h1>`).matchAll(/<bdi class="lie">([^<]*)<\/bdi>/g)].map((m) => em(m[1])));
