export const borne = (css, racines, libres = []) => { const R = [].concat(racines), pre = `:where(${R.join(',')}) `; let o = '', i = 0; const N = css.length;
  const coupe = (s) => { const r = []; let d = 0, k = 0; for (let j = 0; j < s.length; j++) { if (s[j] === '(') d++; else if (s[j] === ')') d--; else if (s[j] === ',' && !d) { r.push(s.slice(k, j)); k = j + 1; } } r.push(s.slice(k)); return r; };
  const sel = (s) => coupe(s).map((x) => { const t = x.trim(); return R.some((r) => new RegExp('^' + r.replace('.', '\\.') + '(?![\\w-])').test(t)) || libres.some((r) => new RegExp('^' + r.replace('.', '\\.') + '(?![a-zA-Z0-9])').test(t)) ? t : pre + t; }).join(',');
  const fin = (k) => { let d = 0; for (let j = k; j < N; j++) { if (css[j] === '{') d++; else if (css[j] === '}' && !--d) return j; } throw new Error('accolade manquante : ' + css.slice(k, k + 80)); };
  while (i < N) { const c = css[i];
    if (css.startsWith('/*', i)) { const j = css.indexOf('*/', i) + 2; o += css.slice(i, j); i = j; continue; }
    if (/\s/.test(c) || c === '}') { o += c; i++; continue; }
    const a = css.indexOf('{', i), p = css.indexOf(';', i), tete = css.slice(i, a);
    if (c === '@') { if (p > -1 && p < a) { o += css.slice(i, p + 1); i = p + 1; continue; } if (/^@(media|supports)/.test(tete)) { o += tete + '{'; i = a + 1; continue; } const z = fin(a); o += css.slice(i, z + 1); i = z + 1; continue; }
    const z = fin(a); o += sel(tete) + css.slice(a, z + 1); i = z + 1; }
  return o; };
export const teintes = '.p0{fill:var(--papier)}.p1{fill:var(--c3)}.p2{fill:var(--b76)}.p3{fill:var(--trait)}.p4{fill:var(--m-agents)}.p5{fill:var(--b76)}.p-j{fill:var(--m-apps)}.p-s{fill:var(--m-sites)}.k1{fill:var(--lum)}.k2{fill:var(--ambre)}.k3{fill:var(--cone)}.g1{fill:var(--b76)}.g2{fill:var(--c3)}.c0{fill:var(--papier)}.c1{fill:var(--pale)}.c2{fill:var(--b90)}.c3{fill:var(--trait)}.co-l{fill:none;stroke:var(--b76);stroke-width:7;opacity:.42}';
const PETITS = "le|la|les|un|une|des|de|du|d'un|d'une|à|au|aux|en|et|ou|où|ce|ces|par|sur|qui|que|pour|vous|votre|vos|nous|dans|sans|avec|est|ne|se|si|il|on|dès|chez|son|sa|ses|leur|leurs|l'IA|et l'AI";
export const lie = (t) => { const re = new RegExp(`(^|[\\s\\u00a0(>])(${PETITS}) (?=\\S)`, 'gi'); let u = t, v; do { v = u; u = u.replace(re, '$1$2\u00a0'); } while (u !== v); return u; };
