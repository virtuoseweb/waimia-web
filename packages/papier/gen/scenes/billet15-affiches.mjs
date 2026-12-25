import CADRES, { neufs } from '../../donnees/cadrages.mjs'; import { theatre, tirage } from '../../kit-v15/theatre.mjs'; import { affichette } from '../../kit-v15/affichettes.mjs'; import { titreAffiche } from '../../kit-v15/scenes/abribus.mjs';
const encre = (nom, heure, role) => new RegExp(`--a-${role}:([^;]+)`).exec(tirage(nom, heure))[1];
const bleus = { shape: encre('bleu', 'nuit', 'shape'), soft: 'var(--b64)', pale: 'var(--b76)' }, verts = { shape: encre('conseil', 'nuit', 'shape'), deep: encre('conseil', 'nuit', 'field'), mid: encre('conseil', 'nuit', 'field'), soft: 'var(--b64)', pale: 'var(--b76)' };
export const ENCRES = { bleu: { ...bleus, mid: 'var(--champ)' }, agents: bleus, sites: bleus, apps: { shape: bleus.shape }, conseil: verts };
const SAUF = {
  'pale:': 'claude-skills-bifurcation integration-claude-v2-jetee n8n-vs-make-v3-deux-ponts pack-skills-essais ia-reponse-appel-offres-pme-amarre',
  'shadow:var(--champ)': 'centralisation-donnees-ecluse charte-ia-piscine claude-code-entreprise-sas claude-plugins-tailleur combien-coute-un-agent-ia-pme-barriere comptes-ia-ordinateur-allume finance-comptabilite-v3-double-cle formation-make-v3-passerelle portail-client-porte-cle prospection-linkedin-epreuves refonte-logiciel-metier-grue-module rh-v3-boite-lettres',
  'shadow:var(--b52)': 'claude-code-entreprise-nuit',
  'mid:var(--b58)': 'audit-seo-technique-portes ia-artisan-brouette integration-claude-v2-guichets portail-client-porte-cle refonte-logiciel-metier-grue-module',
  'deep:var(--b45)': 'risques-claude-apiculteur',
  'light:var(--b90)': 'agent-ia-24-7-pme-jour-nuit forward-deployed-engineer-passerelle',
  'light:var(--champ)': 'cout-claude-pme-sieges prospection-automatisee-v3-longue-vue rh-v3-entonnoir',
};
export const encres = (nom, slug) => { const e = { ...ENCRES[nom] }; for (const [cas, l] of Object.entries(SAUF)) if (l.split(' ').includes(slug)) { const [r, v] = cas.split(':'); if (v) e[r] = v; else delete e[r]; } return Object.entries(e).map(([k, v]) => `;--a-${k}:${v}`).join(''); };
const PROFILS = {
  'agent-ia-24-7-pme-jour-nuit': '00000000000000000kkkkkkkkkkkkkkkkkkkkkkkk000000000000000', 'automatiser-veille-lentille-ardente': '0000000000000000000000134679bhptzpib646e0000000000000000',
  'ia-artisan-brouette': '00000000000000000003tk32114tttzh0003aba99987650000000000', 'ia-cabinet-alambic': '0000000000000000000agpuc99afihb9412zwwk8a300ee0000000000',
  'ia-cabinet-classeurs': '0000000000000000000cc3qyxiuuxuztxpyuztxtzuzsxb1000000000', 'ia-e-studio-photo': '00000000000000000000000kd4d621dfgpuzrkllk600000000000000',
  'ia-editeur-semis': '000000000000000000006n94b4a8335gf644gria3byzjh0000000000', 'ia-equipe-boite-fiches': '00000000000000000000000000gd2agmztrssrrqod54000000000000',
  'ia-esn-damier': '0000000000000000000yz7d8dnnrgfijqkikfhjrffegh40000000000', 'ia-organisme-bassin': '000000000000000000gzmd99a9aabckoqstuutrpme99898100000000',
  'ia-pme-cordee': '00000000000000000011223456kfakldkrggzliilkhgeb7200000000', 'ia-pme-volant': '000000000000000000005i73clqzuwxvofdusrrrrqqsk00000000000',
  'ia-rh-fauteuils': '00000000000000000000000005zuwrkknuwskktyvt00000000000000', 'ia-sav-bouee': '00000000000000000000028bcnrgdcmzqtudcfrnjiigc20000000000',
  'landing-page-piste': '0000000000000000000011aogkqpedba3122222b54fzm50000000000', 'limova-avis-cabine-essayage': '00000000000000000000000jcb9d9dag5wj4zifs7000000000000000',
  'logiciel-seo-distributeur': '000000000000000000000000000002a5tzystsusv000000000000000', 'lovable-vs-developpement-sur-mesure-bateau-papier': '0001111122111112eccszofeklosqpoqnheootlf8111100011111000',
  'questionnaire-securite-cadenas': '00000000000000000000046660b91211hvysuutzud00000000000000', 'refonte-site-arbre': '000000000000000000122115rd6bhwzoaa5000023331461000000000',
  'registre-maitrise-toise': '00000000000000000000019555740001nlzoj3mh0000000000000000', 'seo-geo-pigeon': '000000000000000000004s82000038zuhgceffgfhopok90000000000',
  'tableau-de-station-meteo': '0000000000000000000000000000ag386czxuwzx8623500000000000', 'veille-reglementaire-sismographe': '00000000000000000000000000000rtzyyxyxrd22aq1000000000000',
  'webflow-vs-trois-barques': '000000000000000000226228zk115kja5022333245cb650000000000',
};
const CIELS = new Set(['agent-ia-24-7-pme-jour-nuit', 'lovable-vs-developpement-sur-mesure-bateau-papier']);
const grand = (r) => +(/ width="([\d.]+)"/.exec(r)?.[1] || 0) >= 1400 && +(/ height="([\d.]+)"/.exec(r)?.[1] || 0) >= 560;
export const dessin = (h, slug) => { let clair = (PROFILS[slug] || neufs.has(slug)) && !CIELS.has(slug); if (clair) h = h.replace('--fd:var(--a-light)', '--fd:var(--a-field)'); return h.replace(/<rect[^>]*>/g, (r) => { if (/ (?:height|width)="-/.test(r)) return ''; if (clair && grand(r)) { clair = false; return r.replace('var(--a-light)', 'var(--a-field)'); } return r; }); };
const foyer = (p0, x0, x1, f) => { const p = [...p0].map((x) => parseInt(x, 36)), mil = (x0 + x1) / 2; let b = 0, m = -1e9; for (let x = 0; x <= 1456 - f; x += 13) { const i = x / 26, j = (x + f) / 26 - .001; let s = 0; for (let k = Math.floor(i); k <= j; k++) s += p[k]; s -= 1.6 * ((x > 6 ? p[Math.floor(i)] : 0) + (x < 1450 - f ? p[Math.floor(j)] : 0)) + Math.abs(x + f / 2 - mil) / 90; if (s > m) { m = s; b = x; } } return b; };
const pc = (v) => `${+(-v / 14.56).toFixed(3)}%`;
export function regler(html, slugs, abri = false) {
  let n = 0;
  return html.split(/(?=<(?:div|span) class="theatre)/).map((bloc) => { if (!/^<div class="theatre/.test(bloc)) return bloc;
    const slug = slugs[n++], c = CADRES[slug]; if (!c) return bloc; let h = dessin(bloc, slug);
    for (const nom of Object.keys(ENCRES)) h = h.replace(tirage(nom, 'jour'), (x) => x + encres(nom, slug));
    const [x0, x1] = c, large = x1 - x0, fen = +/--fen:([\d.]+)/.exec(h)[1], longe = /^<div class="theatre th-longe"/.test(h), pose = (f, r, a, z, k) => { h = h.replace(/--fen:[\d.]+/, `--fen:${+f.toFixed(1)}`).replace(/--a:[^;]+;--z:[^;]+;--r:[^;]+;--k:([\d.]+)/g, (_, v) => `--a:${a === undefined ? /--a:([^;]+)/.exec(_)[1] : pc(a)};--z:${z === undefined ? /--z:([^;]+)/.exec(_)[1] : pc(z)};--r:${pc(r)};--k:${k && +v > 1 ? k : v}`); if (a !== undefined) h = h.replace(/--ox:[\d.]+%/, `--ox:${+((a + f / 2) / 14.56).toFixed(2)}%`); };
    if (abri && large > 700 && large <= 840) { const f = large + 60, a = Math.max(0, Math.min(1456 - f, (x0 + x1 - f) / 2)); h = h.replace('theatre th-longe', 'theatre'); pose(f, a, a, a, 1.02); }
    else if (abri && longe) { const a = foyer(PROFILS[slug] || c[5], x0, x1, fen), g = Math.max(0, x0 - 20), d = Math.min(1456 - fen, x1 + 20 - fen), z = a - g > d - a ? g : d; h = h.replace(/(class="ap ap-(\d)"[^>]*?style=")--a:[^;]+;--z:[^;]+;--r:[^;]+/g, (_, t, n) => `${t}--a:${pc(a)};--z:${pc(n === '1' ? a + (z - a) * .7 : z)};--r:${pc(a)}`).replace(/--ox:[\d.]+%/, `--ox:${+((z + fen / 2) / 14.56).toFixed(2)}%`); }
    else if (PROFILS[slug] && (longe || large > fen - 40)) { const r = foyer(PROFILS[slug], x0, x1, fen); if (longe) pose(fen, r); else pose(fen, r, r, r); }
    return abri ? h.replace('<div class', '<div data-fond class') : h; }).join('');
}
// un meuble étroit et haut monte jusque dans le titre de la couverture : la fenêtre s'élargit autour de lui jusqu'à ce qu'il tienne dessous
const sousTitre = (h, { slug, court, ratio = .75 }) => { const c = CADRES[slug]; if (!c || !court || ratio > .9 || c[1] - c[0] > 408) return h; const H = 400 / ratio, t = titreAffiche(court, 344, H * .33, 68), f = Math.min(1456, (624 - c[2]) * 400 / (H - 48 - t.c * (t.li.length * .98 + .02))), v = pc((c[0] + c[1] - f) / 2); return f <= 624 * ratio ? h : h.replace(/--fen:[\d.]+/, `--fen:${+f.toFixed(1)}`).replace(/--a:[^;]+;--z:[^;]+;--r:[^;]+/g, `--a:${v};--z:${v};--r:${v}`); };
export const vitre = (o) => regler(theatre(o), [o.slug]), carton = (o) => sousTitre(regler(affichette(o), o.slug ? [o.slug] : []), o);
const BAS = (slug) => MONTE[slug] || 592, MONTE = { 'agent-ia-gratuit-velos-cote': 540, 'agent-ia-rails-sentier': 560, 'claude-chatgpt-trois-wagons': 548, 'formation-ia-velo-ecole': 566, 'forward-deployed-pilote': 520, 'ia-pme-cordee': 450, 'ai-act-pme-utilisatrice-conductrice': 514 }, LARGE = { 'ai-act-pme-utilisatrice-conductrice': [880, 732] };
const plein = (p, x, f) => { let s = 0; for (let k = Math.floor(x / 26); k <= (x + f) / 26 - .001; k++) s += p[k]; return s; };
const fenetre = (slug, f, loin, ecart = .7) => { const c = CADRES[slug], p = [...(PROFILS[slug] || c[5])].map((x) => parseInt(x, 36)), mil = (c[0] + c[1]) / 2; let b = null, m = -1e9; for (let x = 0; x <= 1456 - f; x += 13) { if (loin !== undefined && Math.abs(x - loin) < f * ecart) continue; const s = plein(p, x, f) - 1.8 * ((x > 6 ? p[Math.floor(x / 26)] : 0) + (x < 1450 - f ? p[Math.floor((x + f) / 26 - .001)] : 0)) - Math.abs(x + f / 2 - mil) / 90; if (s > m) { m = s; b = x; } } return b === null ? null : { x: b, plein: plein(p, b, f) }; };
export { BAS };
export const vues = (slug, f = LARGE[slug]?.[0] || 840, fm = LARGE[slug]?.[1] || 640) => { if (!CADRES[slug]) return []; const un = fenetre(slug, f), unm = fenetre(slug, fm), l = [{ x: un.x, xm: unm.x }], deux = fenetre(slug, f, un.x, .5), deuxm = fenetre(slug, fm, unm.x); if (deux && deuxm && deux.plein > un.plein * .6 && deuxm.plein > unm.plein * .6) l.push({ x: deux.x, xm: deuxm.x }); return l.map((v) => ({ ...v, f, fm })); };
// Vus un par un au cadrage du détail : une tête coupée, un aplat vide ou un objet qu'on ne reconnaît plus. Ces dessins se montrent entiers ou pas du tout
const ENTIERS = new Set('agents-ia-v3-vigie ai-caiq-grille aides-regionales-loupe audit-geo-pme-echo calendrier-claude-lunes centralisation-donnees-ecluse checklist-90-jours-claude-sentier claude-cowork-deux-rivieres claude-design-mur-maquette claude-in-chrome-entreprise-fauconniere claude-opus-aiguillage claude-platform-vs-openai-platform-v2-grues claude-ship-tampon cold-email-b2b-ecluse combien-coute-un-agent-ia-pme-compteur cout-claude-pme-sous-plancher donnees-reporting-v3-cadran donnees-reporting-v3-trois-mesures expertise-cse-loupe formation-make-v3-passerelle formation-n8n-v3-draisine guide-achat-claude-pme-balance ia-organisme-bassin ia-video-projecteur mistral-5-tapis-feuilles montpellier-v3-racines n8n-3-passerelle parapluie-cadre paris-v3-tyrolienne plafond-depense-vanne redaction-seo-contenu-etendoir relance-devis-sablier seo-phare sequences-de-suivi-v3-horloge social-selling-ia-flotteur tri-emails-portique-validation'.split(' '));
export const vuesDe = (slug) => (ENTIERS.has(slug) ? [] : vues(slug));
export const detail = ({ slug, nom, vue, pfx }) => { const v = vues(slug)[vue], z = (x) => `${+(-x / 14.56).toFixed(3)}%`, b = (f) => `${+(-(624 - BAS(slug)) / f * 100).toFixed(3)}cqw`; return vitre({ slug, pfx, ratio: 2.6, nom, heure: 'jour', cadre: 'foyer', zoom: 1 }).replace(/style="/, `style="--f:${v.f};--x:${z(v.x)};--b:${b(v.f)};--fm:${v.fm};--xm:${z(v.xm)};--bm:${b(v.fm)};`); };

export const centre = (slug) => { const c = CADRES[slug]; return c ? Math.max(20, Math.min(80, Math.round((c[0] + c[1]) / 2 / 14.56))) : 50; };
