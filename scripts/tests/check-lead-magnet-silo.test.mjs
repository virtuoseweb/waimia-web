// Falsification de scripts/check-lead-magnet-silo.mjs dans les deux sens : l'état réel passe,
// chaque mutant (clé inconnue, contenu neuf sans champ, silo sans ressource, liste périmée) échoue.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const GARDE = join(ROOT, 'scripts', 'check-lead-magnet-silo.mjs');

function decor() {
  const d = mkdtempSync(join(tmpdir(), 'lm-silo-'));
  for (const p of ['src/data/taxonomies.ts', 'src/data/conversion.ts', 'scripts/data/lead-magnet-silo-sans-champ.json']) {
    mkdirSync(join(d, p, '..'), { recursive: true });
    cpSync(join(ROOT, p), join(d, p));
  }
  for (const c of ['blog', 'guides', 'comparatifs']) cpSync(join(ROOT, 'src/content', c), join(d, 'src/content', c), { recursive: true });
  return d;
}
const lance = (d) => spawnSync(process.execPath, [GARDE], { cwd: d, env: { ...process.env, LEAD_MAGNET_SILO_ROOT: d }, encoding: 'utf8' });
const edit = (d, p, f) => writeFileSync(join(d, p), f(readFileSync(join(d, p), 'utf8')));

test('état réel : la garde passe', () => {
  const r = spawnSync(process.execPath, [GARDE], { cwd: ROOT, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});

test('mutants : chacun fait rougir la garde, pour la bonne raison', () => {
  const cas = [
    ['lead_magnet inconnu sur un contenu', (d) => edit(d, 'src/content/blog/audit-site-internet-pme.json', (s) => s.replace('"lead_magnet": "grille-audit-site-internet"', '"lead_magnet": "ressource-inconnue"')), /ressource-inconnue/],
    ['contenu neuf sans champ', (d) => {
      const f = 'src/content/blog/audit-site-internet-pme.json';
      edit(d, f, (s) => { const j = JSON.parse(s); delete j.lead_magnet; j.publishedAt = '2026-12-15'; return JSON.stringify(j, null, 2); });
    }, /obligatoire depuis le 2026-12-14/],
    ['contenu ancien sans champ hors liste', (d) => {
      const f = 'src/content/blog/audit-site-internet-pme.json';
      edit(d, f, (s) => { const j = JSON.parse(s); delete j.lead_magnet; j.publishedAt = '2026-01-02'; return JSON.stringify(j, null, 2); });
    }, /absent de scripts\/data\/lead-magnet-silo-sans-champ\.json/],
    ['leadMagnet de silo inconnu', (d) => edit(d, 'src/data/taxonomies.ts', (s) => s.replace("leadMagnet: 'grille-cadrage-agent-ia'", "leadMagnet: 'inconnu-du-registre'")), /leadMagnet « inconnu-du-registre »/],
    ['leadMagnet de silo absent', (d) => edit(d, 'src/data/taxonomies.ts', (s) => s.replace(/^ {4}leadMagnet: 'plan-montee-en-competence-ia-equipe',\n/m, '')), /champ leadMagnet absent/],
    ['liste périmée : ligne dont le champ est posé', (d) => edit(d, 'scripts/data/lead-magnet-silo-sans-champ.json', (s) => { const j = JSON.parse(s); j.contenus.push('blog/audit-site-internet-pme'); return JSON.stringify(j); }), /retirez la ligne/],
  ];
  for (const [nom, mute, attendu] of cas) {
    const d = decor();
    try {
      assert.equal(lance(d).status, 0, `témoin vert avant mutation : ${nom}`);
      mute(d);
      const r = lance(d);
      assert.equal(r.status, 1, `${nom} : la garde doit échouer`);
      assert.match(r.stderr, attendu, nom);
    } finally {
      rmSync(d, { recursive: true, force: true });
    }
  }
});
