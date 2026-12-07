/**
 * Choix fermés « besoin » et « budget » du formulaire de contact : valeurs admises, vide et
 * hors liste ignorés, libellés pour l'e-mail interne. Sans build, sans e-mail.
 * Lancer : node --test scripts/tests/contact-choices.test.mjs
 */
import './_src-hooks.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const m = await import(pathToFileURL(join(ROOT, 'src', 'data', 'contact-choices.ts')).href);

test('chaque valeur de la liste est acceptée telle quelle', () => {
  for (const o of m.CONTACT_BESOINS) assert.equal(m.BesoinSchema.parse(o.value), o.value);
  for (const o of m.CONTACT_BUDGETS) assert.equal(m.BudgetSchema.parse(o.value), o.value);
  assert.equal(m.CONTACT_BUDGETS.length, 6);
});

test('absent ou vide = pas de choix', () => {
  assert.equal(m.BesoinSchema.parse(undefined), undefined);
  assert.equal(m.BesoinSchema.parse(''), undefined);
  assert.equal(m.BudgetSchema.parse(''), undefined);
});

test('hors liste = ignoré, sans erreur', () => {
  assert.equal(m.BesoinSchema.parse('<script>'), undefined);
  assert.equal(m.BudgetSchema.parse('1 million'), undefined);
  assert.equal(m.BudgetSchema.parse(42), undefined);
});

test('libellés pour l\'e-mail interne', () => {
  assert.equal(m.libelleBudget('2000-5000'), '2 000 à 5 000 €');
  assert.equal(m.libelleBesoin('site-web'), 'Site web');
  assert.equal(m.libelleBudget('x'), undefined);
});
