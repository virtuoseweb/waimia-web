import { suite as rueDe } from '../../kit-v15/blocs.mjs'; import { riche, nu } from '../../kit-v15/textes.mjs'; import { titreCourt, raisonDe } from '../../kit-v15/moteur.mjs'; import { signature } from '../../kit-v15/scenes/papiers-traits.mjs';
import { clauses, clause, chiffre, reponse, adresse } from './legal15-clauses.mjs'; import { scelle, contresigne } from './legal15-objets.mjs'; import { css as leCss } from './legal15-css.mjs'; import { js } from './legal15-js.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
export const css = leCss, script = [js];
const ICI = 'Sur cette page';
const TROIS = ['/politique-confidentialite', '/mentions-legales', '/cgv'];
const VOISINES = [['/ressources/guides/rgpd-agents-ia-checklist', 'conseil', 'Guide'], ['/ressources/outils/charte-ia-entreprise', 'auto', 'Outil'], ['/ressources/guides/claude-rgpd-pme', 'agents', 'Guide'], ['/ressources/guides/n8n-auto-heberge-rgpd', 'apps', 'Guide']];

let m = null; export const ouvre = (x) => { m = x; return { heros: '<section id="heros"></section>', signets: false, affiche: false }; }; garde(() => m, (v) => { m = v; });

const entier = (t) => riche(t).replace(/[\p{L}]+-[\p{L}]+/gu, '<span class="insec">$&</span>');
const marge = (E) => `<nav class="lg-nav" id="questions" aria-label="${ICI}"><span class="lg-rub lg-rub0" aria-hidden="true"></span><span class="lg-rub" aria-hidden="true">${E.map((e) => `<b>${chiffre(e.c)}</b>`).join('')}</span><ol>${E.map((e) => `<li><a href="#${e.id}"><span class="lg-e"><span>${entier(e.t)}</span></span><b class="lg-k" aria-hidden="true">${chiffre(e.c)}</b></a></li>`).join('')}</ol></nav>`;

const PAS = [[182, 152, 80], [224, 143, 80], [266, 138, 86], [308, 137, 92], [350, 140, 97], [392, 147, 103], [434, 157, 106], [475, 169, 108], [516, 183, 109], [557, 197, 108], [598, 210, 107], [640, 222, 106]];
export const finir = (S, { mod }) => {
  const { suite, pied, audit } = S, C = clauses(mod), ici = mod.page.route, H = mod.sections[0];
  const autres = C.autres || { t: '', liens: TROIS.filter((u) => u !== ici).map((u) => [nu(titreCourt(u)), u]) };
  for (const k of Object.keys(S)) delete S[k];
  const faits = (m.faits || []).map((f) => (Array.isArray(f) ? f.slice(0, 2).filter(Boolean).map(nu).join(' : ').replace(/\s*·\s*/g, ', ') : f)).join(' ');
  const onglets = (c, t) => `<div class="${c}">${autres.t ? `<p class="lg-au">${riche(autres.t)}</p>` : ''}<ul>${autres.liens.map(([x, u]) => `<li><a href="${adresse(u)}">${riche(x)}</a></li>`).join('')}</ul></div>`;
  S.heros = `${m.entete}<div class="lg" style="--n:${C.entrees.length}"><div class="lg-f"><section class="lg-o texte-haut" id="heros" aria-labelledby="t-heros"><span id="contenu" tabindex="-1"></span><div class="lg-ob">${scelle()}</div>${m.fil}<h1 class="titre" id="t-heros">${m.h1}</h1><p class="lg-rp">${reponse(m.lede, C.liste)}</p>${faits ? `<p class="lg-ve">${faits}</p>` : ''}</section>${marge(C.entrees)}${onglets('lg-int')}`;
  C.liste.forEach((c) => { S[c.id] = clause(c); });
  const der = C.liste.at(-1).id;
  S[der] += `<div class="lg-bas"><svg class="lg-sg" viewBox="0 0 250 92" aria-hidden="true" focusable="false"><path d="${signature(16, 74, 1.25)}"/></svg>${contresigne(PAS)}</div></div>`;
  S.autres = `<section class="lg-fin" id="autres-textes"${autres.t ? ' aria-labelledby="t-autres"' : ''}>${autres.t ? `<h2 class="titre" id="t-autres">${riche(autres.t)}</h2>` : ''}<ul>${autres.liens.map(([x, u]) => `<li><a href="${adresse(u)}"><span>${riche(x)}</span></a></li>`).join('')}</ul></section></div>`;
  S.suite = rueDe({ portes: VOISINES.filter(([u]) => u !== ici).map(([u, metier, type]) => ({ href: u, metier, type, titre: titreCourt(u), raison: raisonDe(u) })) });
  S.pied = pied;
};
