// allege.mjs : la feuille d'une page, réduite à ce que cette page emploie, ses hauteurs d'écran fixées (hauteur.mjs). Les modèles écrivent la feuille de toutes leurs pièces ;
// une page n'en montre qu'une partie, et la moitié des règles n'y trouvent rien.
//   allege(postcss, { css, corps, script, plus })     plus : les scripts du site qui touchent à la page
// Une règle s'en va quand chacun de ses sélecteurs nomme une classe ou un identifiant absent de la page et des scripts. Le reste garde son
// ordre et ses mots : regrouper « animation » et « animation-timeline », comme le font les outils courants, arrête les dessins.
import { fige } from './hauteur.mjs';

const NOM = /[.#](-?[_a-zA-Z\u00a0-\uffff](?:[\w\u00a0-\uffff-]|\\.)*)/g;

// coupe une liste aux virgules qui ne sont pas entre parenthèses, crochets ou guillemets
function alternatives(s) {
  const r = []; let n = 0, q = '', debut = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') { i++; continue; }
    if (q) { if (c === q) q = ''; continue; }
    if (c === '"' || c === "'") q = c;
    else if (c === '(' || c === '[') n++;
    else if (c === ')' || c === ']') n--;
    else if (c === ',' && !n) { r.push(s.slice(debut, i)); debut = i + 1; }
  }
  return [...r, s.slice(debut)].map((x) => x.trim()).filter(Boolean);
}

// un sélecteur peut-il trouver quelque chose ? :not() ne demande rien ; :is(), :where() et :has() demandent une de leurs alternatives
function peutServir(selecteur, connu) {
  let dehors = '', i = 0;
  while (i < selecteur.length) {
    const f = /^:(not|is|where|has|matches|-webkit-any)\(/.exec(selecteur.slice(i));
    if (f) {
      let n = 1, k = i + f[0].length; const debut = k;
      for (; k < selecteur.length && n; k++) { if (selecteur[k] === '\\') k++; else if (selecteur[k] === '(') n++; else if (selecteur[k] === ')') n--; }
      if (f[1] !== 'not' && !alternatives(selecteur.slice(debut, k - 1)).some((x) => peutServir(x, connu))) return false;
      i = k; continue;
    }
    if (selecteur[i] === '[') { const fin = selecteur.indexOf(']', i); i = fin < 0 ? selecteur.length : fin + 1; dehors += ' '; continue; }
    dehors += selecteur[i++];
  }
  for (const [, nom] of dehors.matchAll(NOM)) if (!connu(nom.replace(/\\/g, ''))) return false;
  return true;
}

const serre = (v) => v.replace(/\/\*[\s\S]*?\*\//g, '').replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\s*,\s*|\s+/g, (x, texte) => texte ?? (x.includes(',') ? ',' : ' ')).trim();
const ecris = (noeuds) => {
  let s = '';
  for (const n of noeuds) {
    if (n.type === 'comment') continue;
    if (n.type === 'decl') { s += `${n.prop}:${fige(n.prop.startsWith('--') ? (n.raws.value?.raw ?? n.value).trim() || ' ' : serre(n.value))}${n.important ? '!important' : ''};`; continue; }
    const dedans = n.nodes ? ecris(n.nodes) : null;
    if (n.type === 'rule') { if (dedans) s += `${n.garde.map((x) => x.replace(/\s+/g, ' ')).join(',')}{${dedans.replace(/;$/, '')}}`; } else if (dedans === null) s += `@${n.name}${n.params ? ` ${serre(n.params)}` : ''};`;
    else if (dedans) s += `@${n.name}${n.params ? ` ${serre(n.params)}` : ''}{${dedans.replace(/;$/, '')}}`;
  }
  return s;
};

export function allege(postcss, { css, corps, script = '', plus = '' }) {
  const scripts = `${script}\n${plus}`, mots = new Set(`${corps}\n${scripts}`.match(/[\w\u00a0-\uffff-]+/g));
  // un nom que le script fabrique (`ic-${i}`, 'vu-' + k) : tous ceux qui commencent ainsi restent
  const debuts = [...scripts.matchAll(/['"`. #]([a-zA-Z][\w-]*-)(?:\$\{|['"`]\s*\+)/g)].map((m) => m[1]);
  const vus = new Map(), connu = (nom) => { let v = vus.get(nom); if (v === undefined) vus.set(nom, v = mots.has(nom) || debuts.some((d) => nom.startsWith(d))); return v; };
  const arbre = postcss.parse(css), etapes = [], reste = [];
  arbre.walk((n) => {
    if (n.type === 'atrule' && /keyframes$/.test(n.name)) { etapes.push(n); return; }
    if (n.type === 'rule') {
      const dansEtapes = n.parent?.type === 'atrule' && /keyframes$/.test(n.parent.name);
      n.garde = dansEtapes ? [n.selector] : alternatives(n.selector.replace(/\/\*[\s\S]*?\*\//g, '')).filter((x) => peutServir(x, connu));
      if (!n.garde.length) reste.push(n);
    }
  });
  for (const n of reste) n.remove();
  // une animation que plus aucune règle ne nomme
  const nommees = new Set(); arbre.walkDecls((d) => { if (/animation|^--/.test(d.prop)) for (const m of d.value.match(/[\w-]+/g) || []) nommees.add(m); });
  for (const n of etapes) if (!nommees.has(n.params.trim()) && !scripts.includes(n.params.trim())) n.remove();
  return ecris(arbre.nodes);
}
