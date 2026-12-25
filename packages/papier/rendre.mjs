#!/usr/bin/env node
// rendre.mjs [page …] [--verifier | --ecrire] : monte les pages de pages.json dans .tmp/pages, ordinateur et téléphone.
//   --verifier compare chaque fichier à empreintes.json (code 1 au premier écart), --ecrire refait empreintes.json après un changement voulu.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';

const ICI = import.meta.dirname, REF = path.join(ICI, 'empreintes.json'), SORTIE = path.join(ICI, '.tmp/pages');
const options = new Set(process.argv.slice(2).filter((x) => x.startsWith('--')));
const voulues = process.argv.slice(2).filter((x) => !x.startsWith('--'));
const PAGES = JSON.parse(fs.readFileSync(path.join(ICI, 'pages.json'), 'utf8')).map((p) => path.basename(p.module, '.mjs'));
const inconnues = voulues.filter((x) => !PAGES.includes(x));
if (inconnues.length) { console.error('page inconnue :', inconnues.join(', ')); process.exit(2); }
if (options.has('--ecrire') && voulues.length) { console.error('--ecrire refait toutes les empreintes : sans nom de page'); process.exit(2); }

const monter = (id) => new Promise((fini) => {
  const dossier = path.join(SORTIE, id); fs.rmSync(dossier, { recursive: true, force: true }); fs.mkdirSync(dossier, { recursive: true });
  const p = spawn(process.execPath, [`gen/${id}.mjs`], { cwd: ICI, env: { ...process.env, DOSSIER: dossier } }); let erreur = '';
  p.stderr.on('data', (x) => { erreur += x; });
  p.on('close', (code) => fini({ id, code, erreur, fichiers: Object.fromEntries(fs.readdirSync(dossier).sort().map((f) => [`${id}/${f}`, crypto.createHash('sha256').update(fs.readFileSync(path.join(dossier, f))).digest('hex')])) }));
});
const file = voulues.length ? [...voulues] : [...PAGES], rendus = [];
await Promise.all(Array.from({ length: 6 }, async () => { while (file.length) rendus.push(await monter(file.shift())); }));

const rates = rendus.filter((r) => r.code || !Object.keys(r.fichiers).length);
for (const r of rates) console.error(`ECHEC ${r.id} : ${r.erreur.trim().split('\n').slice(-3).join(' ') || 'aucun fichier'}`);
const obtenues = Object.assign({}, ...rendus.map((r) => r.fichiers));
console.log(`${rendus.length - rates.length} page(s) montée(s) sur ${rendus.length}, ${Object.keys(obtenues).length} fichiers dans .tmp/pages`);
if (rates.length) process.exit(1);
if (options.has('--ecrire')) { fs.writeFileSync(REF, `${JSON.stringify(Object.fromEntries(Object.entries(obtenues).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1)}\n`); console.log('empreintes.json refait'); }
if (options.has('--verifier')) {
  const ref = JSON.parse(fs.readFileSync(REF, 'utf8')), noms = Object.keys(ref).filter((f) => !voulues.length || voulues.includes(f.split('/')[0]));
  const ecarts = [...noms.filter((f) => obtenues[f] !== ref[f]), ...Object.keys(obtenues).filter((f) => !(f in ref))];
  for (const f of ecarts) console.error(`ECART ${f}${f in obtenues ? '' : ' (absent)'}`);
  console.log(`${noms.length} fichiers comparés, ${ecarts.length} écart(s)`); if (ecarts.length || !noms.length) process.exit(1);
}
