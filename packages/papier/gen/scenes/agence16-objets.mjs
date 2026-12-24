export const n = (x) => +(+x).toFixed(1);
export const svg = (vb, corps, c = '', plus = '') => `<svg${c ? ` class="${c}"` : ''} viewBox="${vb}" aria-hidden="true" focusable="false"${plus}>${corps}</svg>`;
const p = (c, d, x = '') => `<path class="nq-${c}"${x} d="${d}"/>`;

const TETE = [
  `${p('ka', 'M-56 2L-18 -10L18 2L56 -10V84L18 96L-18 84L-56 96Z')}${p('kb', 'M-18 -10L18 2V96L-18 84Z')}${p('kt', 'M-42 74C-34 40 -22 62 -8 44S22 60 30 34')}<circle class="nq-kp" cx="-42" cy="74" r="8"/>${p('kq', 'M30 40C22 26 18 20 18 12A12 12 0 0 1 42 12C42 20 38 26 30 40Z')}<circle class="nq-ka" cx="30" cy="12" r="4.500"/>`,
  `${p('ka', 'M-50 -12H50A10 10 0 0 1 60 -2V88A10 10 0 0 1 50 98H-50A10 10 0 0 1 -60 88V-2A10 10 0 0 1 -50 -12Z')}${p('kt', 'M-18 18C-32 18 -28 34 -30 40C-31 45 -36 46 -40 46C-36 46 -31 47 -30 52C-28 58 -32 74 -18 74M18 18C32 18 28 34 30 40C31 45 36 46 40 46C36 46 31 47 30 52C28 58 32 74 18 74')}<circle class="nq-kp" cx="0" cy="36" r="6"/>${p('kp', 'M-6 52H6C6 62 2 68 -5 70L-6 64C-2 62 0 60 0 58H-6Z')}`,
  `${p('ka', 'M-46 -6H46V98H-46Z')}${p('kb', 'M-46 -6H46V10H-46Z')}${p('ks', 'M-34 -14V4M-17 -14V4M17 -14V4M34 -14V4')}${p('kt', 'M-32 30L-26 37L-15 23M-32 54L-26 61L-15 47M-32 78L-26 85L-15 71M-2 32H32M-2 56H32M-2 80H18')}`,
  `${p('kb', 'M-66 0V88C-44 80 -18 82 0 94C18 82 44 80 66 88V0C44 -8 18 -6 0 6C-18 -6 -44 -8 -66 0Z')}${p('ka', 'M-60 -6V78C-40 71 -16 73 0 84C16 73 40 71 60 78V-6C40 -13 16 -11 0 0C-16 -11 -40 -13 -60 -6Z')}${p('kt', 'M0 2V82M-46 14C-34 11 -22 12 -13 16M-46 34C-34 31 -22 32 -13 36M-46 54C-34 51 -22 52 -13 56M46 14C34 11 22 12 13 16M46 34C34 31 22 32 13 36M46 54C34 51 22 52 13 56')}`,
  `${p('ka', 'M-40 -12H40A10 10 0 0 1 50 -2V90A10 10 0 0 1 40 100H-40A10 10 0 0 1 -50 90V-2A10 10 0 0 1 -40 -12Z')}<circle class="nq-kp" cx="0" cy="34" r="15"/>${p('kp', 'M-30 86C-30 64 -18 56 0 56S30 64 30 86Z')}`,
];
export const CRANS = [[18, 30, 10, 24, 32, 14], [28, 12, 32, 20, 6, 26], [10, 24, 32, 14, 28, 20], [32, 20, 8, 30, 16, 24], [14, 32, 22, 6, 28, 12]];
export const X0 = 44, PAS = 20, CH = 4, BOUT = 176;
export const lame = (i) => { const c = CRANS[i], b = (j) => X0 + j * PAS; let d = `M-6 -8H162L${BOUT} 0L${b(6)} ${8 + c[5]}`; for (let j = 5; j > 0; j--) d += `H${b(j) + CH}L${b(j) - CH} ${8 + c[j - 1]}`; return `${d}H${X0 + CH}L${X0 - CH} 8H-6Z`; };
export const LT = BOUT;
const tige = (i) => `${p('kc', lame(i))}${p('kd', 'M-4 -14H8V14H-4ZM16 -11H22V11H16Z')}${p('kl', 'M28 -2.500H154')}`;
export const BORD = [[42, 88], [60, 96], [46, 96], [60, 84], [48, 96]];
export const cle = (i, pose = 'v') => `<g class="nq-cle nq-cle-${i}">${pose === 'v' ? `<g transform="translate(0 ${BORD[i][1]}) rotate(90)">${tige(i)}</g>` : `<g transform="translate(${BORD[i][0]} 44)">${tige(i)}</g>`}${TETE[i]}<circle class="nq-ko" cy="0" r="7"/></g>`;
export const ombreCle = (i, pose = 'v') => `<g class="nq-om" transform="translate(-9 11)">${cle(i, pose)}</g>`;
export const cleMobile = (i) => `<g class="nq-cle nq-cle-${i}" style="--gx:${-BORD[i][0]}px;--gy:44px;--vy:${BORD[i][1]}px"><g class="nq-tg"><g class="nq-tg1">${tige(i)}</g></g>${TETE[i]}<circle class="nq-ko" cy="0" r="7"/></g>`;
export const teteCle = (i) => `<g class="nq-cle nq-cle-${i}">${TETE[i]}</g>`;

export const trousseau = ({ r = 74, e = .74, angles = [44, 15, -15, -44], cles = [0, 1, 2, 3], avant = '' } = {}) => { const une = (k, i) => { const a = angles[i], t = a * Math.PI / 180, x = -r * Math.sin(t), y = r * Math.cos(t); return `<g class="nq-tk nq-tk-${k}" transform="translate(${n(x)} ${n(y)}) rotate(${n(a * .82)}) scale(${e})"><g class="nq-tk1">${cle(k, 'v')}</g></g>`; };
  return `<circle class="nq-an nq-an0" r="${r}"/>${cles.map(une).join('')}${avant}<path class="nq-an" d="M${n(-r * Math.sin(1.05))} ${n(r * Math.cos(1.05))}A${r} ${r} 0 1 1 ${n(r * Math.sin(1.05))} ${n(r * Math.cos(1.05))}"/><path class="nq-an2" d="M${n(-r * .5)} ${n(-r * .87)}A${r} ${r} 0 0 1 ${n(r * .87)} ${n(-r * .5)}"/>`; };

export const trous = (nx, ny, { pas = 28, r = 7, ox = nx - 1, oy = 0, c = '' } = {}) => { let h = ''; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const d = Math.hypot(i - ox, j - oy); h += `<g style="--d:${n(d)}"><circle class="nq-tr0" cx="${i * pas + r + 2}" cy="${j * pas + r + 2}" r="${r}"/><circle class="nq-tr1" cx="${i * pas + r}" cy="${j * pas + r + 4}" r="${n(r * .78)}"/></g>`; } return svg(`0 0 ${(nx - 1) * pas + 2 * r + 4} ${(ny - 1) * pas + 2 * r + 4}`, h, `nq-hp${c ? ` ${c}` : ''}`); };
export const attache = (a = 0) => svg('-30 -30 60 60', `<circle class="nq-at0" cx="-4" cy="5" r="24"/><circle class="nq-at1" r="24"/><path class="nq-at2" transform="rotate(${a})" d="M-15 -3H15V3H-15Z"/>`, 'nq-at');

export const cssObjets = `
.nq-kc{fill:var(--kc,var(--nuit))}.nq-kd{fill:var(--kd,var(--b52))}.nq-kl{fill:none;stroke:var(--kd,var(--b52));stroke-width:2.500}
.nq-ka{fill:var(--ka)}.nq-kb{fill:var(--kb)}.nq-kt{fill:none;stroke:var(--ki,var(--nuit));stroke-width:6;stroke-linecap:round;stroke-linejoin:round}.nq-kp{fill:var(--ki,var(--nuit))}.nq-ks{fill:none;stroke:var(--nuit);stroke-width:5;stroke-linecap:round}.nq-kq{fill:var(--kq,var(--champ))}.nq-ko{fill:var(--nuit)}
.nq-cle-0{--ka:var(--papier);--kb:var(--b90);--ki:var(--b52);--kq:var(--nuit)}.nq-cle-1{--ka:var(--champ);--kb:var(--c3);--ki:var(--papier)}.nq-cle-2{--ka:var(--m-agents);--kb:var(--s-agents)}.nq-cle-3{--ka:var(--papier);--kb:var(--m-conseil);--ki:var(--m-conseil)}.nq-cle-4{--ka:var(--m-apps)}.nq-cle-1 .nq-ko,.nq-cle-3 .nq-ko{fill:var(--sol)}
.nq-om *{fill:var(--nq-om,var(--b45))!important;stroke:var(--nq-om,var(--b45))!important}.nq-om .nq-kl{stroke:none!important}
.nq-an{fill:none;stroke:var(--b76);stroke-width:13;stroke-linecap:round}.nq-an0{stroke:var(--b58)}.nq-an2{fill:none;stroke:var(--papier);stroke-width:4;stroke-linecap:round}
.nq-hp{display:block;overflow:visible}.nq-tr0{fill:var(--nq-tr,var(--nuit))}.nq-tr1{fill:var(--nq-tr2,var(--b45))}.nq-hp g{transform-box:fill-box;transform-origin:50% 50%}
.nq-at{display:block;overflow:visible}.nq-at0{fill:var(--nq-oml,var(--b58))}.nq-at1{fill:var(--papier)}.nq-at2{fill:var(--b58)}
`;
