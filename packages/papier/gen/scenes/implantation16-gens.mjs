import { qui } from './diagnostic12-gens.mjs';
const n = (x) => +(+x).toFixed(1), D = 180 / Math.PI;
const C = (x, y, r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
export const p = (c, d, x = '') => `<path class="ig-${c}"${x} d="${d}"/>`;
const VISAGE = 'M34 -52C45 -47 51 -39 51 -28C51 -24 49 -21 50 -17L66 4C69 9 66 13 57 13C56 17 58 19 61 22C64 26 61 28 57 29C61 31 63 34 60 37C57 39 55 41 56 46C58 57 53 65 43 66C31 67 17 63 7 55L12 124L-50 124L-40 0Z';
const OREILLE = p('p', 'M-20 4C-21 -5 -13 -9 -6 -6C2 -3 3 7 -2 14C-6 20 -15 20 -18 13Z') + p('l', 'M-13 1C-7 -1 -4 4 -7 9');
const TIGNASSE = 'M59 -25C68 -42 70 -66 57 -84C44 -104 14 -117 -14 -112C-46 -114 -76 -92 -81 -60C-86 -34 -82 -10 -70 6C-66 18 -62 25 -65 34C-54 36 -42 32 -35 24C-30 16 -31 8 -29 1C-25 -8 -16 -12 -7 -9C-5 -2 -1 6 5 11C6 -4 11 -17 20 -29C22 -23 27 -19 34 -18C32 -24 33 -30 36 -35C41 -27 49 -23 59 -25Z';
const EPIS = ['M-34 -106C-28 -118 -14 -124 -1 -120C-9 -116 -12 -112 -10 -104Z', 'M20 -104C28 -112 41 -112 49 -103C42 -103 38 -99 36 -92Z', 'M-76 -66C-85 -68 -91 -74 -93 -83C-86 -78 -78 -79 -70 -84Z'];
const MECHES = 'M-10 -104C18 -98 38 -78 43 -42M-38 -102C-8 -88 12 -62 17 -36M-62 -84C-42 -68 -24 -44 -19 -12M-77 -40C-68 -24 -60 -8 -55 20M34 -96C48 -84 56 -66 56 -44';
export const tetes = {
  simon: p('p', VISAGE) + p('o', 'M7 55C-2 48 -8 40 -11 30L-24 124H12Z') + p('o', 'M-12 22C-4 36 8 47 22 51C32 53 40 52 46 49C52 46 55 45 56 46C58 57 53 65 43 66C31 67 17 63 7 55C-3 47 -10 36 -12 22Z')
    + p('n', 'M56 45C58 57 53 66 43 66.500C36 67 30 65.500 24 63C33 61 40 57 45 52C49 48 52 45.500 56 45Z') + p('n', 'M57 15C57.500 18 59 20.500 61 22C55 24 47 24.500 38 28.500C41 21.500 48 16 57 15Z') + p('l', 'M57 29.500Q50 32.500 43 29.500')
    + OREILLE + [TIGNASSE, ...EPIS].map((d) => p('n', d)).join('') + p('m', MECHES) + p('n', C(39, -8, 4.200)) + p('l', 'M29 -13Q38 -18.500 48 -13'),
  chignon: p('p', VISAGE) + p('o', 'M7 55C-2 48 -8 40 -11 30L-20 124H12Z') + p('n', 'M37 -51C31 -71 8 -84 -19 -80C-51 -75 -71 -50 -69 -16C-67 10 -56 30 -41 42C-39 31 -34 23 -24 19C-31 4 -25 -10 -11 -12C1 -13 8 -6 10 3C13 -16 23 -34 37 -51Z') + p('n', C(-62, -72, 29)) + p('r', 'M-80 -84C-72 -94 -56 -96 -46 -88M-84 -70C-78 -78 -66 -80 -58 -76M-50 -58C-38 -68 -14 -72 6 -64M-56 -38C-44 -50 -20 -56 0 -48') + OREILLE + p('b', C(-13, 24, 5)) + p('l ig-lg', 'M27 -10Q35 -2 45 -9') + p('l ig-ls', 'M24 -31Q35 -38 47 -31') + p('l', 'M57 29Q50 31 46 27'),
};
const coude = ([x0, y0], [x1, y1], a, b, s) => { const dx = x1 - x0, dy = y1 - y0, d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(a - b) + .5), a + b - .5), t = Math.atan2(dy, dx) + s * Math.acos((a * a + d * d - b * b) / (2 * a * d)); return [x0 + a * Math.cos(t), y0 + a * Math.sin(t)]; };
const os = ([x, y], [u, v], e0, e1, c, raie, id) => { const l = Math.hypot(u - x, v - y), a = Math.atan2(v - y, u - x) * D, d = `M0 ${n(-e0 / 2)}L${n(l)} ${n(-e1 / 2)}A${n(e1 / 2)} ${n(e1 / 2)} 0 0 1 ${n(l)} ${n(e1 / 2)}L0 ${n(e0 / 2)}A${n(e0 / 2)} ${n(e0 / 2)} 0 0 1 0 ${n(-e0 / 2)}Z`; let r = ''; if (raie) for (let k = -8; k < l; k += 19) r += `M${n(k)} -50q4 50 0 100h9q4 -50 0 -100Z`;
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})">${raie ? `<clipPath id="${id}"><path d="${d}"/></clipPath>` : ''}${p(c, d)}${raie ? `<g clip-path="url(#${id})">${p('n', r)}</g>` : ''}</g>`; };
export const bras = (S, M, { a = 100, b = 100, s = 1, e = [44, 38, 27], c = 't', raie = 0, id = '' } = {}) => { const E = coude(S, M, a, b, s), w = [E[0] + (M[0] - E[0]) * .84, E[1] + (M[1] - E[1]) * .84]; return { E, w, a: Math.atan2(M[1] - E[1], M[0] - E[0]) * D, h: os(S, E, e[0], e[1], c, raie, `${id}a`) + os(E, w, e[1], e[2], c, raie, `${id}b`) }; };
export const main = ([x, y], a = 0, s = 1, e = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${e} ${n(s * e)})">${p('p', 'M-14 -12C-2 -17 12 -16 21 -11C28 -7 29 4 25 11C17 17 0 17 -14 12Z')}${p('l', 'M9 -3C15 -4 20 -3 25 -1M8 4C14 3 19 4 24 5')}${p('p', 'M-6 -10C3 -19 14 -19 18 -12C18 -7 10 -6 6 -3Z')}</g>`;

const membre = (S, E, M, e, c1, c2) => os(S, E, e[0], e[1], c1) + os(E, M, e[2], e[3], c2);
const SIEGE = p('l ig-sp', 'M-234 -322C-256 -318 -258 -284 -234 -280') + p('si', 'M-104 60L-142 -216C-146 -234 -126 -246 -124 -264L-128 -300C-132 -330 -152 -348 -184 -348C-218 -348 -240 -328 -238 -298L-212 60Z') + p('si3', 'M-104 60L-142 -216C-146 -234 -126 -246 -124 -264L-150 -250C-172 -240 -172 -226 -170 -206L-140 60Z')
  + p('si2', 'M-124 -260L-128 -300C-132 -330 -152 -348 -184 -348C-218 -348 -240 -328 -238 -302C-206 -300 -172 -286 -160 -246Q-140 -246 -124 -260Z') + p('l ig-sq', 'M-236.500 -290C-206 -288 -178 -274 -168 -240') + p('l ig-sl', 'M-228 -190C-210 -184 -190 -184 -170 -190M-221 -104C-204 -98 -180 -98 -160 -104');
const ACCOUDOIR = `<g class="ig-acc">${p('si3', 'M-198 -40H-150V60H-206Z')}${p('si4', 'M-224 -78H-70a17 17 0 0 1 0 34H-221Z')}${p('l ig-sq', 'M-216 -68H-72')}</g>`;
export function voyageur({ id = 'iv0' } = {}) {
  const S = [-42, -150], E = [-8, -20], M = [138, 14], S2 = [32, -146], E2 = [86, -28], N = [176, -30], a1 = Math.atan2(M[1] - E[1], M[0] - E[0]) * D;
  const buste = 'M-30 -204C-52 -192 -86 -186 -100 -166C-118 -140 -126 -90 -126 -40L-130 60H70L70 -20C74 -70 72 -120 56 -160C50 -178 40 -190 24 -200Z';
  return `<g class="ig-voy"><clipPath id="${id}c"><path d="M-500 -700H500V56H-500Z"/></clipPath><g clip-path="url(#${id}c)">${SIEGE}${membre(S2, E2, N, [54, 46, 36, 28], 'o', 'p')}
<g transform="translate(6 -272) rotate(3) scale(.94)">${tetes.simon}</g>${p('t', buste)}${p('o', 'M70 60L70 -20C74 -70 72 -120 56 -160L40 -170C52 -110 52 -50 44 60Z')}${p('t', 'M-44 -204L-14 -190L20 -204L36 -184L8 -160L-14 -178L-40 -164L-58 -190Z')}${p('l', 'M-14 -190L-14 -178M20 -204L36 -184L8 -160L-14 -178L-40 -164L-58 -190L-44 -204M10 -158C24 -110 26 -50 22 0')}${p('n', `${C(21, -126, 2.800)}${C(27, -84, 2.800)}`)}${ACCOUDOIR}</g>
${main(N, 2, 1, .92)}<g class="ig-carnet">${p('cb', 'M40 8L200 4L230 44L52 50Z')}${p('pa', 'M46 6L122 4L136 42L58 45ZM122 4L196 2L224 39L136 42Z')}${p('ll', 'M60 14L116 12M63 21L106 19.500M66 28L122 26M69 35L112 33.500M132 11L184 9.500')}${p('l', 'M122 4L136 42')}</g>
${os(E, M, 40, 29, 'p')}${os(S, E, 62, 56, 't')}${p('l', 'M-50 -118C-40 -80 -30 -50 -30 -18M-34 6C-20 14 6 12 20 -2')}<g transform="translate(${M[0]} ${M[1]}) rotate(-58)">${p('st', 'M-12 -3.400H46L54 0L46 3.400H-12Z')}</g>${main(M, a1, 1)}</g>`; }
export const tasse = (x = 0, y = 0, e = 1, niveau = 1) => `<g class="ig-tasse" transform="translate(${x} ${y}) scale(${e})">${niveau > .5 ? p('va', 'M-9 -62c-9 -11 9 -17 0 -29M9 -60c-8 -9 8 -15 0 -25') : ''}${p('ca2', 'M-46 -4H46L38 4H-38Z')}${p('ca', 'M-27 -48H27L21 -6Q20 -4 17 -4H-17Q-20 -4 -21 -6Z')}${p('ca2', 'M-27 -48H-14L-11 -4H-17Q-20 -4 -21 -6Z')}${p('an', 'M26 -40h8a11 11 0 0 1 0 22h-11')}</g>`;
export const cssGens = `
.ig-p{fill:var(--gp,var(--papier))}.ig-t,.ig-pa{fill:var(--gt,var(--papier))}.ig-o{fill:var(--go,var(--b76))}.ig-si{fill:var(--c3)}.ig-si2{fill:var(--papier)}.ig-si3{fill:var(--champ)}.ig-si4{fill:var(--b52)}.ig-n{fill:var(--gn,var(--nuit))}.ig-b{fill:var(--gb,var(--b52))}
.ig-l,.ig-ll,.ig-r,.ig-an,.ig-va{fill:none;stroke:var(--gn,var(--nuit));stroke-width:2.600;stroke-linecap:round;stroke-linejoin:round}.ig-l.ig-sl{stroke:var(--champ);stroke-width:4}.ig-l.ig-sq{stroke:var(--b64);stroke-width:5}.ig-l.ig-sp{stroke:var(--champ);stroke-width:9}.ig-lg{stroke-width:4}.ig-ls{stroke-width:5}.ig-ll{stroke:var(--b76);stroke-width:2.400}.ig-r,.ig-m{stroke:var(--b45)}.ig-m{fill:none;stroke-width:2.600;stroke-linecap:round}
.ig-st{fill:var(--champ)}.ig-cb{fill:var(--c3)}.ig-ca{fill:var(--papier)}.ig-ca2{fill:var(--b76)}.ig-an{stroke:var(--papier);stroke-width:6}.ig-va{stroke:var(--papier);stroke-width:4}.ig-ph{fill:none}
`;
const rouleau = (e = 1) => `<g transform="scale(${e})">${p('pa', 'M-6 -46H6V40H-6Z')}${p('cp', 'M-6 -46a6 3 0 0 1 12 0a6 3 0 0 1 -12 0Z')}${p('la', 'M-7.500 -8h15v6h-15Z')}</g>`;
const dossier = `<g transform="rotate(-6)">${p('cb', 'M-4 -20H12L16 -15H34V8H-4Z')}${p('pa', 'M0 -14H30V4H0Z')}</g>`;
export const cliente = (o = {}) => `<g class="ig-mar">${qui({ t: 1, coif: 'chignon', ...o })}</g>`;
export const simon = (o = {}) => `<g class="ig-sim">${qui({ t: 2, coif: 'frise', ...o })}</g>`;
export const autre = (t, o = {}) => qui({ t, ...o });
export const SCENES = [
  () => `${cliente({ x: 48, y: 180, e: .74, ma: [40, -104], mr: [30, -98], dans: dossier })}${autre(3, { x: 142, y: 180, e: .76, s: -1, coif: 'court', ma: [44, -102], mr: [22, -92] })}${autre(4, { x: 190, y: 180, e: .72, s: -1, coif: 'carre', ma: [20, -86], pa: [8, 0], pr: [-10, 0] })}${simon({ x: 258, y: 180, e: .78, s: -1, ma: [30, -112], mr: [34, -100], dans: `<g transform="rotate(12)">${p('pa', 'M-14 -12H14V8H-14Z')}${p('cb', 'M-14 6H14V10H-14Z')}</g>`, tete: 8 })}`,
  () => `${cliente({ x: 44, y: 180, e: .74, p: 6, ma: [46, -84], mr: [38, -88] })}${autre(3, { x: 84, y: 180, e: .74, coif: 'chauve', p: 4, ma: [34, -86] })}${simon({ x: 150, y: 176, e: .78, s: -1, ma: [30, -96], mr: [14, -100], tete: 6 })}${autre(4, { x: 226, y: 180, e: .74, s: -1, coif: 'carre', p: 4, ma: [36, -86] })}${autre(3, { x: 266, y: 180, e: .75, s: -1, coif: 'court', p: 6, ma: [46, -84], mr: [36, -90] })}${p('ta', 'M72 112H240V122H72ZM92 122h9V180h-9ZM211 122h9V180h-9Z')}${p('pa', 'M118 104H196L202 112H112Z')}`,
  () => `${p('cb', 'M150 34H286a8 8 0 0 1 8 8V122a8 8 0 0 1 -8 8H150a8 8 0 0 1 -8 -8V42a8 8 0 0 1 8 -8Z')}${p('pa', 'M152 44H284V120H152Z')}${p('b', 'M164 58h44v14h-44ZM228 58h44v14h-44ZM196 92h44v14h-44Z')}${p('ll', 'M208 65H228M250 72V99H240M186 72V99H196')}${simon({ x: 122, y: 180, e: .78, ma: [44, -136], mr: [18, -90] })}${cliente({ x: 34, y: 180, e: .74, ma: [22, -86] })}${autre(3, { x: 72, y: 180, e: .74, coif: 'court', ma: [20, -88] })}`,
];
export const attend = ({ x = 0, y = 0, e = 1, plan = 0, s = 1 } = {}) => cliente({ x, y, e, s, ma: plan ? [34, -96] : [24, -84], mr: [18, -84], dans: plan ? `<g transform="rotate(14)">${rouleau(1.1)}</g>` : `<g transform="translate(-2 6)">${dossier}</g>` });
export const cssQui = `
.ig-ta{fill:var(--champ)}.ig-la{fill:var(--lum)}.ig-cp{fill:var(--b76)}
.d-k{fill:var(--qp,var(--b90))}.d-v{fill:var(--qn,var(--nuit))}.d-x,.d-w{fill:var(--qn,var(--nuit))}.d-j{fill:var(--qj,var(--champ))}.d-w{fill:var(--qw,var(--nuit))}.d-h{fill:var(--qh,var(--b52))}.d-i{fill:var(--qi,var(--c3))}
.d-q3{--qh:var(--b45);--qi:var(--c3)}.d-q4{--qh:var(--b64);--qi:var(--b52);--qj:var(--c1)}.ig-sim{--qh:var(--papier);--qi:var(--papier)}.ig-sim .d-i{stroke:var(--b76);stroke-width:1.500}.ig-mar{--qh:url(#ip-raies);--qi:url(#ip-raies)}
`;
export const RAIES = `<pattern id="ip-raies" width="12" height="9" patternUnits="userSpaceOnUse">${p('t', 'M0 0H12V9H0Z')}${p('n', 'M0 2H12V5.500H0Z')}</pattern>`;
