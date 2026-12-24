export const NAV = process.env.NAV || '5';
export const E5 = NAV === '5' ? await import('./entete5.mjs') : null, P5 = NAV === '5' ? await import('./pied5.mjs') : null;
const DE = '.page{timeline-scope:--seuil,--texte}', A = '.sombre .btn:not(.btn-2),.nuit .btn:not(.btn-2){';
export const poseEntete = (css) => { if (!E5) return css; const i = css.indexOf(DE), j = css.indexOf(A, i); if (i < 0 || j < 0 || css.indexOf(DE, i + 1) > 0) throw new Error('nav.mjs : bloc de l’en-tête introuvable dans cssBase'); return css.slice(0, i) + E5.cssEntete5 + '\n' + css.slice(j); };
export const jsNav = () => (E5 ? E5.jsEntete5() + P5.jsPied5() : '');
export const barrePleine = (css) => (E5 && /\.entete::before\{[^}]*opacity:1/.test(css) ? '\n.page .entete{--ba5:1!important}' : '');
