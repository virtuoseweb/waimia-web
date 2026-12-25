// conformite-sol.mjs : la matière de /conformite-ia, de la peinture au sol. Des cases tracées à la bande, une coche passée au rouleau, un chat qui a marché dedans.
// Tout se dessine à plat, en unités de sol (u vers la droite, v vers le fond), puis une seule matrice le couche sous les pieds des personnages.
import { figure, viser } from './tarifs16-gens.mjs';
export const n = (x) => +(+x).toFixed(1);

/** Le plan du sol : pt(u, v) donne le point à l'écran, dans(x) couche un dessin fait à plat. */
export const plan = (X, Y, { fuite = .28, haut = .74 } = {}) => ({ pt: (u, v) => [X + u + fuite * v, Y - haut * v], dans: (x) => `<g transform="matrix(1 0 ${fuite} ${-haut} ${n(X)} ${n(Y)})">${x}</g>` });

// un bord de peinture n'est jamais net : le rouleau s'arrête en dents, et laisse des manques dans le sens du geste
const hasard = (g) => { let k = g >>> 0; return () => ((k = (k * 1664525 + 1013904223) >>> 0) / 4294967296); };
const dents = (x, e, sens, al, fin) => { const N = 9; let d = ''; for (let i = 0; i <= N; i++) d += `L${n(x + sens * al() * fin)} ${n(-e + 2 * e * (sens > 0 ? i : N - i) / N)}`; return d; };
/** Un passage de rouleau, de 0 à l le long de l'axe, épais de 2e. sec, debut : jusqu'où la peinture manque au bout et au départ. */
export const passage = (l, e, { graine = 5, c = 'coche', sec = 16, debut = 0, manques = 5 } = {}) => { const al = hasard(graine); let t = ''; for (let i = 0; i < manques; i++) { const y = -e + 2 * e * (.12 + .76 * al()), x = l * (.05 + .8 * al()), w = 26 + 70 * al(); t += `M${n(x)} ${n(y)}h${n(w)}l-8 ${n(1.6 + 1.8 * al())}h${n(16 - w)}Z`; }
  return `<path class="cf-${c}" d="M0 ${-e}${sec ? dents(l, e, 1, al, sec) : `L${n(l)} ${-e}V${e}`}${debut ? dents(0, e, -1, al, debut) : `L0 ${e}`}Z"/><path class="cf-manque" d="${t}"/>`; };
/** Le tracé à la craie qui attend sa peinture : les deux bords et le bout, en pointillé. */
export const craie = (l, e) => `<path class="cf-craie" d="M0 ${-e}H${n(l)}V${e}H0"/>`;
/** Une case tracée au sol : l et h ses côtés, b l'épaisseur de la bande. */
export const caseAuSol = (l, h, b) => `<path class="cf-bande" fill-rule="evenodd" d="M0 0H${l}V${h}H0ZM${b} ${b}V${h - b}H${l - b}V${b}Z"/>`;
/** Le petit trait d'une coche et son angle, d'un seul tenant : l'angle reste vif, le départ est sec. */
export const angle = (A, C, B, e, graine = 11) => { const [l, a] = cap(A, C), [L] = cap(C, B), q = 6 / L; return `<path class="cf-trait" stroke-width="${2 * e}" d="M${A.map(n)}L${C.map(n)}L${n(C[0] + (B[0] - C[0]) * q)} ${n(C[1] + (B[1] - C[1]) * q)}"/><g transform="translate(${n(A[0])} ${n(A[1])}) rotate(${n(a)})">${passage(l * .7, e, { graine, sec: 0, debut: 22, manques: 3 })}</g>`; };

export const cap = (a, b) => [Math.hypot(b[0] - a[0], b[1] - a[1]), Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI];
/** Le rouleau posé en travers du passage : son manchon, son bras coudé, son manche jusqu'aux mains. a, b : les deux bouts du manchon ; m : où finit le manche. */
export const rouleau = ([ax, ay], [bx, by], [mx, my], r = 15) => { const cx = (ax + bx) / 2, cy = (ay + by) / 2, L = Math.hypot(mx - bx, my - by), ux = (mx - bx) / L, uy = (my - by) / L, ex = bx + 16, ey = by - r - 2, k = [n(cx + (mx - cx) * .3), n(cy - r + (my - cy + r) * .3)];
  return `<path class="cf-om" d="M${n(ax - 8)} ${n(ay + 7)}L${n(bx - 8)} ${n(by + 7)}" stroke-width="${2 * r}"/><path class="cf-tige" d="M${n(bx)} ${n(by - r)}L${n(ex)} ${n(ey + 2)}L${n(ex + 4)} ${n(ey - 16)}L${k[0]} ${k[1]}"/><path class="cf-manche" d="M${k[0]} ${k[1]}L${n(mx)} ${n(my)}"/><path class="cf-manchon" d="M${n(ax)} ${n(ay - r)}L${n(bx)} ${n(by - r)}" stroke-width="${2 * r}"/><path class="cf-poil" d="M${n(ax + 2)} ${n(ay - r - 7)}L${n(bx + 2)} ${n(by - r - 7)}M${n(ax)} ${n(ay - r + 6)}L${n(bx)} ${n(by - r + 6)}"/><ellipse class="cf-bout" cx="${n(bx)}" cy="${n(by - r)}" rx="${n(r * .62)}" ry="${n(r)}"/><circle class="cf-axe" cx="${n(bx)}" cy="${n(by - r)}" r="3.200"/>`; };

/** Des pas de chat le long d'une ligne brisée, en unités d'écran. */
export const pattes = (pts, { pas = 34, e = 1 } = {}) => { let out = '', k = 0, d = 0; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); for (; d < L; d += pas) { const c = (k++ % 2 ? 1 : -1) * 8 * e, x = x0 + Math.cos(a) * d - Math.sin(a) * c, y = y0 + Math.sin(a) * d + Math.cos(a) * c * .74; out += `<g transform="translate(${n(x)} ${n(y)}) scale(${e} ${n(e * 74) / 100}) rotate(${n(a * 180 / Math.PI + 90)})"><path d="M-6 5C-7 -1 -3 -4 0 -4S7 -1 6 5C4 9 -4 9 -6 5Z"/><circle cx="-7.500" cy="-6" r="2.700"/><circle cx="-2.700" cy="-10" r="2.900"/><circle cx="3" cy="-10" r="2.900"/><circle cx="7.700" cy="-6" r="2.700"/></g>`; } d -= L; } return `<g class="cf-pas">${out}</g>`; };

/** La règle qu'on lit avant de cocher : une longue feuille qui descend jusqu'au sol et s'y couche. Coordonnées de la figure, mains vers (62, -170). */
export const regle = (mots, { h = 172, l = 80, miroir = 0 } = {}) => { const x = 38, y = -198, pas = (h - 14) / mots.length, dit = (t, k) => `<text class="cf-rgt" ${miroir ? `transform="translate(${x + l / 2} 0) scale(-1 1)" x="0"` : `x="${x + l / 2}"`} y="${n(y + k * pas + 21)}">${t}</text>`; let t = ''; for (let k = 0; k < mots.length; k++) for (let i = 0; i < Math.floor((pas - 40) / 12); i++) t += `M${x + 11} ${n(y + k * pas + 44 + i * 12)}h${[56, 50, 58, 44, 57, 52, 36][(i + k * 3) % 7]}`;
  return `<g class="cf-regle"><path class="cf-rg3" d="M${x} ${y + h}C${x + 2} ${y + h + 22} ${x + 30} ${y + h + 26} ${x + 66} ${y + h + 24}H${x + 66 + l}C${x + 40 + l} ${y + h + 23} ${x + l} ${y + h + 16} ${x + l} ${y + h}Z"/><path class="cf-rg1" d="M${x} ${y}H${x + l}V${y + h}H${x}Z"/>${mots.map((m, k) => `<path class="cf-rg2" d="M${x} ${n(y + k * pas)}h${l}v29h${-l}Z"/>${dit(m, k)}`).join('')}<path class="cf-rgl" d="${t}"/></g>`; };

/** Celui qui peint, en reculant : il tire le manche vers lui. [rx, ry] : le milieu du manchon, à l'écran ; pied : où il se tient. */
export const peintre = ({ R, travers, pied, e = .86, r = 15 }) => { const a = [R[0] - travers[0], R[1] - travers[1]], b = [R[0] + travers[0], R[1] + travers[1]], K = [(pied[0] - b[0]) / e, (b[1] - r - pied[1]) / e], T = [4, -206], sur = (t) => [T[0] + (K[0] - T[0]) * t, T[1] + (K[1] - T[1]) * t], L = Math.hypot(K[0] - T[0], K[1] - T[1]), bout = [pied[0] - T[0] * e, pied[1] + T[1] * e];
  const pose = { b: [-4, -138], p: -7, ca: 1, cr: 1 };
  return figure({ qui: 'simon', x: pied[0], y: pied[1], e, s: -1, air: 'calme', incline: 6, ...pose, pa: [30, 0, -4], pr: [-36, 0, 6], ma: viser(pose, sur(74 / L)), mr: viser(pose, sur(26 / L), 5), ga1: 'poing', gr1: 'poing', objet: `<g transform="scale(${n(-1000 / e) / 1000} ${n(1000 / e) / 1000}) translate(${n(-pied[0])} ${n(-pied[1])})">${rouleau(a, b, bout, r)}</g>` }); };
export const lectrice = ({ x, y, e = .86, mots, s = -1 }) => { const pose = { b: [0, -140], p: 3, ca: 1, cr: 1 }; return figure({ qui: 'cliente', x, y, e, s, air: 'lit', incline: 6, ...pose, pa: [20, 0], pr: [-18, 0], ma: [42, -160], mr: [60, -178], ga1: 'poing', gr1: 'poing', objet: regle(mots, { miroir: s < 0 }) }); };

export const cssSol = `
.cf-bande{fill:var(--papier)}.cf-coche{fill:var(--detail)}.cf-trait{fill:none;stroke:var(--detail);stroke-linejoin:miter}.cf-manque{fill:var(--cf-sol,var(--fond))}.cf-pas{fill:var(--detail)}
.cf-craie{fill:none;stroke:var(--clair);stroke-opacity:.5;stroke-width:3;stroke-dasharray:15 12}.cf-om{fill:none;stroke:var(--mi);stroke-linecap:round}.cf-tige{fill:none;stroke:var(--b76);stroke-width:5;stroke-linejoin:round;stroke-linecap:round}.cf-manche{fill:none;stroke:var(--b64);stroke-width:8;stroke-linecap:round}.cf-manchon{fill:none;stroke:var(--detail);stroke-linecap:butt}.cf-poil{fill:none;stroke:var(--nuit);stroke-opacity:.16;stroke-width:2.4}.cf-bout{fill:var(--papier)}.cf-axe{fill:var(--nuit)}
.cf-rg1{fill:var(--papier)}.cf-rg2{fill:var(--champ)}.cf-rg3{fill:var(--b90)}.cf-rgt{fill:var(--papier);font-family:var(--titre);font-weight:800;font-size:19px;text-anchor:middle;letter-spacing:-.01em}.cf-rgl{fill:none;stroke:var(--b76);stroke-width:4}
`;
