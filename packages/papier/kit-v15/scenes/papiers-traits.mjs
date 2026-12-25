import { cssPapier } from '../papier.mjs';
export const n = (x) => +x.toFixed(1);
export const svg = (vb, c, cl = '', plus = '') => `<svg class="${cl}" viewBox="${vb}" aria-hidden="true" focusable="false"${plus}>${c}</svg>`;
export const p = (d, c, plus = '') => `<path class="${c}" d="${d}"${plus}/>`;
export const bar = (l) => l.map(([x, y, w, h = 9]) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`).join('');
export const rr = (x, y, w, h, r) => `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${n(h - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${r}h${n(2 * r - w)}a${r} ${r} 0 0 1 ${-r} ${-r}v${n(2 * r - h)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
export const rond = (x, y, r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
export const hasard = (g = 7) => () => ((g = (g * 1664525 + 1013904223) >>> 0) / 4294967296);
export const coche = (x, y, c) => `M${n(x + c * .16)} ${n(y + c * .48)}q${n(c * .16)} ${n(c * .14)} ${n(c * .24)} ${n(c * .34)}q${n(c * .22)} ${n(-c * .66)} ${n(c * .74)} ${n(-c * 1.06)}`;
export const signature = (x, y, k = 1) => `M${n(x)} ${n(y)}c${n(10 * k)} ${n(-34 * k)} ${n(30 * k)} ${n(-46 * k)} ${n(28 * k)} ${n(-16 * k)}s${n(-26 * k)} ${n(30 * k)} ${n(-4 * k)} ${n(20 * k)}s${n(32 * k)} ${n(-34 * k)} ${n(38 * k)} ${n(-26 * k)}s${n(-6 * k)} ${n(22 * k)} ${n(8 * k)} ${n(18 * k)}s${n(16 * k)} ${n(-24 * k)} ${n(24 * k)} ${n(-20 * k)}s0 ${n(14 * k)} ${n(12 * k)} ${n(12 * k)}s${n(40 * k)} ${n(-10 * k)} ${n(66 * k)} ${n(-14 * k)}`;
export const trombone = (x, y, a = 0, k = 1) => `<g class="tr-b" transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path class="tr-o" d="M-12 58V-14a14 14 0 0 1 28 0V62a21 21 0 0 1 -42 0V2" transform="translate(-4 6)"/><path class="tr-f" d="M-12 58V-14a14 14 0 0 1 28 0V62a21 21 0 0 1 -42 0V2"/></g>`;
export const punaise = (x, y, k = 1, c = '') => `<g class="pu ${c}" transform="translate(${n(x)} ${n(y)}) scale(${k})"><path class="pu-ol" d="M0 0L-11 15"/><path class="pu-o" d="${rond(-14, 19, 12)}"/><path class="pu-a" d="M0 0L9 -13"/><path class="pu-t" d="${rond(12, -18, 15)}"/><path class="pu-r" d="M5 -23a8.500 8.500 0 0 1 7 -4"/></g>`;

export const encre = (k, de = 'var(--trait)', a = 'var(--nuit)') => `color-mix(in srgb,${a} calc(var(--l${k},0)*100%),${de})`;

const S = [398, 40], R = [.985, .115], D = [-.4, .916], LR = 236, LD = 206, G = 24, q = (a, b) => `${n(S[0] + R[0] * a + D[0] * b)} ${n(S[1] + R[1] * a + D[1] * b)}`;
const carreaux = (c) => { let o = ''; for (let j = -1; j < 6; j++) for (let i = 0; i < c; i++) { const a = i * (LR + G), b = j * (LD + G); o += `M${q(a, b)}L${q(a + LR, b)}L${q(a + LR, b + LD)}L${q(a, b + LD)}Z`; } return o; };
const amande = (x, y, ang, l, w, c) => { const a = ang * Math.PI / 180, r = (u, v) => `${n(x + u * Math.cos(a) - v * Math.sin(a))} ${n(y + u * Math.sin(a) + v * Math.cos(a))}`; return `M${r(0, 0)}C${r(l * .22, -w * .62)} ${r(l * .62, -w * .6)} ${r(l, l * c)}C${r(l * .72, w * .62)} ${r(l * .26, w * .6)} ${r(0, 0)}Z`; };
export const courbe = (A, B, C, E, t) => { const m = 1 - t; return [[0, 1].map((k) => m ** 3 * A[k] + 3 * m * m * t * B[k] + 3 * m * t * t * C[k] + t ** 3 * E[k]), (([u, v]) => Math.atan2(v, u) * 180 / Math.PI)([0, 1].map((k) => 3 * m * m * (B[k] - A[k]) + 6 * m * t * (C[k] - B[k]) + 3 * t * t * (E[k] - C[k])))]; };
const RAMEAU = (() => { const P = [[930, -60], [860, 210], [640, 350], [210, 352]], h = [], b = []; for (let i = 0; i <= 20; i++) { const t = i / 20, [c, a] = courbe(...P, t), k = (9 * (1 - t) + 2) / 2, s = (a + 90) * Math.PI / 180; h.push(`${n(c[0] - k * Math.cos(s))} ${n(c[1] - k * Math.sin(s))}`); b.unshift(`${n(c[0] + k * Math.cos(s))} ${n(c[1] + k * Math.sin(s))}`); }
  let o = `M${h.join('L')}L${b.join('L')}Z`; for (let i = 0; i < 14; i++) { const t = .06 + .94 * i / 14, [c, a] = courbe(...P, t), k = i % 2 ? 1 : -1, l = 150 - 40 * t; o += amande(c[0], c[1], a + k * (48 - 10 * t), l, l * .3, -k * .1); } const [c, a] = courbe(...P, 1); return o + amande(c[0], c[1], a, 110, 33, .04); })();
export const soleil = (colonnes = 4) => `<svg class="pp-so" viewBox="0 0 900 1300" aria-hidden="true" focusable="false"><clipPath id="pp-so"><path d="${carreaux(colonnes)}"/></clipPath><path class="so-j" d="${carreaux(colonnes)}"/><g clip-path="url(#pp-so)"><path class="so-r" d="${RAMEAU}"/></g></svg>`;
export const lampe = () => '<svg class="pp-la" viewBox="-500 -500 1000 1000" aria-hidden="true" focusable="false"><circle class="la1" r="500"/><circle class="la2" r="404"/><circle class="la3" r="316"/></svg>';

const anime = '(max-height:1600px) and (prefers-reduced-motion:no-preference)';
export const BUREAU = `@media (min-width:901px) and ${anime}`, TEL = `@media (max-width:900px) and ${anime}`;
export const auDefil = (sel, nom, de, au, plus = 'linear') => `${sel}{animation:${nom} ${plus} both;animation-timeline:scroll(root block);animation-range:calc(var(--hh)*${de}) calc(var(--hh)*${au})}`;
export const auTel = (sel, nom, de, au, plus = 'linear') => `${sel}{animation:${nom} ${plus} both;animation-timeline:--pp;animation-range:cover ${de}px cover ${au}px}`;
const PARAIT = `@keyframes pp-parait-m{${[...Array(9)].map((_, i) => { const k = i / 8 * .703, a = 128 * k * Math.PI / 180, x = i === 8 ? 0 : Math.min(1, 1.12 * Math.cos(a) / (1 - .32 * Math.sin(a)) - .04); return `${(k * 100).toFixed(1)}%${i === 8 ? ',to' : ''}{clip-path:inset(-30px -30px -30px ${x ? `${(x * 100).toFixed(1)}%` : '-40px'})}`; }).join('')}}`;
export const GESTES = {
  volet: `.pp-m-volet .pp-a{z-index:2}@supports (animation-timeline:view()){${BUREAU}{
.pp-h+.pp-m-volet .pp-a{transform-style:preserve-3d;transform-origin:100% 0}.pp-h+.pp-m-volet.pp-ga .pp-a{transform-origin:0 0}${auDefil('.pp-h+.pp-m-volet .pp-a', 'pp-volet', .27, .62)}@keyframes pp-volet{from{transform:perspective(2300px) rotateY(calc(180deg*var(--dir)))}to{transform:perspective(2300px) rotateY(0deg)}}
.pp-h+.pp-m-volet .pp-tx{backface-visibility:hidden}.pp-h+.pp-m-volet .pp-cv{display:block;position:absolute;inset:0;transform:rotateY(180deg);backface-visibility:hidden}${auDefil('.pp-h+.pp-m-volet .pp-cv', 'pp-dos', .27, .62)}}
${TEL}{.pp-h+.pp-m-volet .pp-cv{display:block;position:absolute;z-index:3;inset:0;transform-origin:0 0}${auTel('.pp-h+.pp-m-volet .pp-cv', 'pp-volet-m', 230, 520)}${auTel('.pp-h+.pp-m-volet .pp-tx', 'pp-parait-m', 230, 520)}${PARAIT}@keyframes pp-volet-m{from{transform:perspective(1100px) rotateY(0deg);visibility:visible}99%{visibility:visible}to{transform:perspective(1100px) rotateY(-128deg);visibility:hidden}}}}`,
  glisse: `.pp-m-glisse.pp-ga .pp-a{align-self:start}@supports (animation-timeline:view()){${BUREAU}{.pp-h+.pp-m-glisse .pp-a{z-index:0;clip-path:inset(-60px -60px -60px 0)}.pp-h+.pp-m-glisse.pp-dr .pp-a{clip-path:inset(-60px 0 -60px -60px)}.pp-h+.pp-m-glisse .pp-b{z-index:1}${auDefil('.pp-h+.pp-m-glisse .pp-tx', 'pp-glisse', .37, .62, 'cubic-bezier(.3,0,.2,1)')}@keyframes pp-glisse{from{transform:translateX(calc(101%*var(--dir)))}to{transform:none}}}}`,
  arrache: `.pp-m-arrache .pp-a{z-index:2}@supports (animation-timeline:view()){${BUREAU}{.pp-h+.pp-m-arrache .pp-a{transform-origin:0 0}${auDefil('.pp-h+.pp-m-arrache .pp-a', 'pp-arrache', .35, .62, 'cubic-bezier(.3,0,.2,1)')}@keyframes pp-arrache{0%{transform:translateX(calc(100%*var(--dir)))}28%{transform:translateX(calc(88%*var(--dir))) rotate(calc(-2.4deg*var(--dir)))}to{transform:none}}
.pp-h+.pp-m-arrache .pp-cv{display:block;position:absolute;inset:0;z-index:2}${auDefil('.pp-h+.pp-m-arrache .pp-cv', 'pp-ecrit', .38, .64)}@keyframes pp-ecrit{0%{clip-path:inset(0 0 0 0)}5%{clip-path:inset(var(--ti,0px) 0 0 0)}to{clip-path:inset(100% 0 0 0)}}}
${TEL}{.pp-h+.pp-m-arrache .pp-cv{display:block;position:absolute;inset:0;z-index:2}${auTel('.pp-h+.pp-m-arrache .pp-cv', 'pp-ecrit', 200, 540)}@keyframes pp-ecrit{0%{clip-path:inset(0 0 0 0)}5%{clip-path:inset(var(--ti,0px) 0 0 0)}to{clip-path:inset(100% 0 0 0)}}}}`,
};
export const cssTraits = `${cssPapier}
/* l'envers d'une pièce qui pivote s'efface quand elle passe la verticale : un moteur qui ignore backface-visibility le peindrait en miroir sur le texte */@keyframes pp-dos{0%,50%{visibility:visible}51%,to{visibility:hidden}}
.pp-h svg,.pp-d svg{display:block;overflow:visible}.tr-b path{fill:none;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}.tr-f{stroke:var(--b58)}.tr-o{stroke:rgb(11 25 79/.22)}
${[1, 2, 3, 4].map((k) => `.e${k}{fill:${encre(k)};transition:fill .2s}`).join('')}.g1{fill:var(--b76)}.g2{fill:var(--b90)}.g3{fill:var(--trait)}.gn{fill:var(--nuit)}.gc{fill:var(--c3)}.gp{fill:var(--papier)}.t3{fill:none;stroke:var(--trait);stroke-width:2.500}.tn{fill:none;stroke:var(--nuit);stroke-linecap:round;stroke-linejoin:round}
.pu-o{fill:rgb(11 25 79/.2)}.pu-ol{stroke:rgb(11 25 79/.2);stroke-width:3.500}.pu-a{stroke:var(--b64);stroke-width:3.500;stroke-linecap:round}.pu-t{fill:var(--pu,var(--champ))}.pu-r{fill:none;stroke:var(--papier);stroke-opacity:.7;stroke-width:3.500;stroke-linecap:round}
`;
