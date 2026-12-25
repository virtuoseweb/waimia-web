import { cssTexte, compter } from './hub-services16-texte.mjs'; import { cssDalles } from './hub-services16-dalles.mjs'; import { cssCorps } from './hub-services16-corps.mjs'; import { heros, cssHeros } from './hub-services16-heros.mjs'; import { liste, cssListe, scriptListe } from './hub-services16-liste.mjs'; import { trajet, cssTrajet } from './hub-services16-trajet.mjs'; import { metier, cssMetier } from './hub-services16-metier.mjs'; import { preuve, cssPreuve } from './hub-services16-preuve.mjs'; import { fin, cssFin } from './hub-services16-fin.mjs';
let m0 = {}; export { compter };
export const place = () => '';
export const ouvre = Object.assign((m) => { m0 = m; return { heros: heros(m), signets: false, affiche: false }; }, { h: () => [900, 700] });
export const finir = (S) => { const { heros: h, pied } = S; for (const k of Object.keys(S)) delete S[k]; Object.assign(S, { heros: h, liste: liste(), trajet: trajet(), metier: metier(), preuve: preuve(), audit: fin(m0.photo), pied }); };
export const css = `${cssTexte}${cssCorps}${cssDalles}${cssHeros}${cssListe}${cssTrajet}${cssMetier}${cssPreuve}${cssFin}`;
export const script = [scriptListe];
