import * as C from './cas-usage15-gens.mjs'; import * as T from './tarifs15-gens.mjs';
const ELLE = { coif: 'gris', haut: 'pull', c: 'cu-b52', bas: 'cu-n', ga1: 'poing', gr1: 'poing' };
export const elle = (o) => C.figure({ ...ELLE, ...o });
export const simon = (o) => T.figure({ qui: 'simon', ...o });
export const viser = C.viser;
export const TIRE = [
  { b: [-6, -138], p: 2, pa: [34, 0], pr: [-14, 0], ma: [62, -172], mr: [40, -160], ca: 1, cr: 1, air: 'lit' },
  { b: [-24, -126], p: -15, pa: [46, 0, -6], pr: [8, 0], ma: [46, -190], mr: [20, -180], ca: 1, cr: 1, air: 'fache' },
  { b: [-46, -104], p: -29, pa: [54, 0, -14], pr: [2, 0, 0], ma: [26, -186], mr: [0, -176], ca: 1, cr: 1, air: 'fache' },
];
export const cssGens = `${C.cssGens}${T.cssGens}
.cu-fg .cu-p:first-child:not(.cu-hc),.tg-fg .tg-p:first-child:not(.tg-hc){stroke:var(--b64);stroke-width:3.800;stroke-linejoin:round}`;
