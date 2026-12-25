// repartir.mjs : ce qui va sur quelle page. Chaque morceau est mesuré dans le navigateur, puis on cherche le découpage qui remplit le mieux.
// Règles : aucune page de plus de 150 mots (sources à part), jamais un titre seul en bas, le moins de pages possible, et le vide restant en bas, où un objet s'installe.
export const MOTS_MAX = 150;
// morceaux : [{ h, m (mots), titre (ouvre un bloc), seul (l'exemple : il n'appartient à aucun bloc), annexe, colle (jamais en tête de page), mou (ce qu'il peut céder en hauteur), hd (sa hauteur ailleurs qu'en tête de page) }] ; H : hauteur utile ; tete(i) : ce que coûte le haut d'une page qui commence par i
export function repartir(M, { H, tete = () => 0, jeu = 0 } = {}) {
  const N = M.length, C = Array(N + 1).fill(Infinity), P = Array(N + 1).fill(0); C[0] = 0; const bloc = (i) => { let n = 0; for (let k = i + 1; k < N && !M[k].titre; k++) n++; return n; };
  for (let j = 1; j <= N; j++) for (let i = j - 1; i >= 0; i--) {
    if (C[i] === Infinity) continue; let h = tete(i), m = 0, mou = 0; for (let k = i; k < j; k++) { h += ((k > i && M[k].hd) || M[k].h) + (k > i ? jeu : 0); mou += M[k].mou || 0; if (!M[k].annexe) m += M[k].m; }
    if (h > H + mou + 60) break; if (h > H + mou + .5) continue; if (m > MOTS_MAX && j - i > 1) continue;
    if (M[j - 1].titre && j < N) continue; if (j < N && M[j].colle) continue; const vide = Math.max(0, H - h) / H, serre = Math.max(0, h - H) / Math.max(1, mou), dernier = j === N, suit = j < N && !M[j].titre;
    let c = 1.1 + vide ** 2 * (dernier ? 2.2 : 5) + (vide > .45 ? 3 * (vide - .45) * 4 : 0) + serre * .12; if (suit && !M[j].seul) c += .22; for (let k = i + 1; k < j; k++) if (M[k].titre) c += .12;
    // un titre et un seul morceau en bas, ou un seul morceau resté en haut de la page suivante : la suite se cherche
    let t = j - 1; while (t > i && !M[t].titre) t--; if (suit && M[t].titre && j - 1 - t === 1 && bloc(t) > 1) c += .4; if (!M[i].titre && !M[i].seul && i > 0 && (i + 1 === N || M[i + 1].titre || M[i + 1].seul)) c += .3;
    if (C[i] + c < C[j]) { C[j] = C[i] + c; P[j] = i; } }
  if (C[N] === Infinity) throw new Error('un morceau ne tient pas dans une page'); const T = []; for (let j = N; j > 0; j = P[j]) T.unshift([P[j], j]); return T;
}
