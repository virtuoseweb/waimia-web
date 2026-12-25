import { versHex, versOklch } from '../bin/oklch.mjs';
const JOUR = { bleu: '#CFDFF1', agents: '#CFC0F6', apps: '#FFD86E', conseil: '#BFE2D0', sites: '#FFB6A6' };
const TON = { bleu: [265, .128], agents: [291, .118], apps: [74, .07], conseil: [168, .066], sites: [26, .1] };
const nuit = (n) => { const [H, C] = TON[n], g = (L, k = 1) => versHex(L, C * k, H); return {
  fond: g(n === 'conseil' ? .335 : .308), h1: g(.345, 1.04), h2: g(.38, 1.08), h3: g(.415, 1.1), loin: g(.268, .94), mi: g(.236, .86), 'sol-s': g(.19, .7), bord: g(.52, 1.05), objet: g(.47, 1.1), 'objet-2': g(.6, 1.02), avant: g(.14, .5), sujet: g(.215, .8), clair: g(.86, .42), detail: '#FFE7A3', t: 'var(--sur-champ)', t2: 'var(--sur-champ-2)' }; };
const jour = (n) => { const [L, C, H] = versOklch(JOUR[n]), g = (dL, k = 1) => versHex(Math.min(.985, L + dL), C * k, H); return {
  fond: JOUR[n], h1: g(.02, .86), h2: g(.042, .7), h3: g(.064, .54), loin: g(-.05, 1.14), mi: g(-.12, 1.34), 'sol-s': { agents: '#A78FE6', apps: '#F2B632', sites: '#FF8E79' }[n] || g(-.17, n === 'bleu' ? 2.2 : 1.42), bord: 'var(--nuit)', objet: 'var(--champ)', 'objet-2': 'var(--b64)', avant: 'var(--nuit)', sujet: 'var(--nuit)', clair: 'var(--papier)', detail: n === 'apps' ? '#FDFDFB' : '#FFE7A3', t: 'var(--encre)', t2: 'var(--encre-2)' }; };
export const TEINTES = Object.fromEntries(Object.keys(JOUR).map((n) => [n, { jour: jour(n), nuit: nuit(n === 'apps' ? 'bleu' : n) }]));
export const teinte = (nom = 'bleu', heure = 'nuit') => { const v = TEINTES[nom][heure]; return `${Object.entries(v).map(([k, x]) => `--${k}:${x}`).join(';')};--t-hero:var(--t);--t-hero-2:var(--t2);--ombre:${heure === 'nuit' ? 'var(--avant)' : 'var(--nuit)'}`; };
