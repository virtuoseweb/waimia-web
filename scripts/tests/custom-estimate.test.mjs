// Test du calcul « Estimer mon projet » (src/lib/custom-estimate.ts, données de src/data/pricing.ts).
// Les attendus sont calculés à la main : heures sommées sur les trois questions, prix = heures × 99.
// Lancer : npx tsx --test scripts/tests/custom-estimate.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { customEstimate, defaultAnswers, formatHoursRange, formatPriceRange } from '../../src/lib/custom-estimate.ts';
import { CRM_FLOOR_EUR, CUSTOM_ESTIMATE_QUESTIONS, HOURLY_RATE_EUR, PILOT_FLOOR_EUR, SCOPING_SPRINT_EUR, WEB_PRICING_EUR, tierById } from '../../src/data/pricing.ts';

test('réponses par défaut : outil interne, 1 à 2 outils, jusqu’à 10 utilisateurs', () => {
  assert.deepEqual(defaultAnswers(), { type: 'outil-interne', integrations: 'un-deux', volume: 'jusqu-a-10' });
  const e = customEstimate(defaultAnswers());
  assert.deepEqual(e.hours, { min: 28, max: 60 });
  assert.deepEqual(e.build, { min: 2772, max: 5940 });
  assert.equal(e.sprint, 999);
});

test('back-office, 3 outils ou plus, plus de 50 utilisateurs', () => {
  const e = customEstimate({ type: 'back-office', integrations: 'trois-plus', volume: 'plus-de-50' });
  assert.deepEqual(e.hours, { min: 133, max: 240 });
  assert.deepEqual(e.build, { min: 13167, max: 23760 });
});

test('MVP SaaS, aucun outil, 11 à 50 utilisateurs', () => {
  const e = customEstimate({ type: 'mvp-saas', integrations: 'aucun', volume: '11-a-50' });
  assert.deepEqual(e.hours, { min: 84, max: 172 });
  assert.deepEqual(e.build, { min: WEB_PRICING_EUR.app.mvp, max: 17028 });
});

test('plancher : outil interne, aucun outil, jusqu’à 10 utilisateurs = 20 h, jamais sous PILOT_FLOOR_EUR', () => {
  const e = customEstimate({ type: 'outil-interne', integrations: 'aucun', volume: 'jusqu-a-10' });
  assert.equal(e.hours.min * HOURLY_RATE_EUR, 1980);
  assert.equal(e.build.min, PILOT_FLOOR_EUR);
  assert.equal(e.build.min, 2000);
});

test('MVP SaaS : le minimum égale WEB_PRICING_EUR.app.mvp, pour toute réponse', () => {
  for (const integrations of ['aucun', 'un-deux', 'trois-plus']) {
    const e = customEstimate({ type: 'mvp-saas', integrations, volume: 'jusqu-a-10' });
    assert.ok(e.build.min >= WEB_PRICING_EUR.app.mvp);
  }
  const e = customEstimate({ type: 'mvp-saas', integrations: 'aucun', volume: 'jusqu-a-10' });
  assert.equal(e.build.min, WEB_PRICING_EUR.app.mvp);
});

test('le prix découle des heures et du taux, sans autre montant', () => {
  for (const type of CUSTOM_ESTIMATE_QUESTIONS[0].options) {
    const e = customEstimate({ ...defaultAnswers(), type: type.id });
    if (['mvp-saas', 'crm', 'back-office'].includes(type.id)) continue; // planchers testés à part
    assert.equal(e.build.min, Math.max(e.hours.min * HOURLY_RATE_EUR, PILOT_FLOOR_EUR));
    assert.equal(e.build.max, Math.max(e.hours.max * HOURLY_RATE_EUR, PILOT_FLOOR_EUR));
    assert.equal(e.sprint, SCOPING_SPRINT_EUR);
    assert.ok(e.hours.min <= e.hours.max);
  }
});

test('chaque type part du prix annoncé sur le site : espace client au pilote, CRM à son prix, ERP au système complet', () => {
  const seul = { integrations: 'aucun', volume: 'jusqu-a-10' };
  assert.equal(customEstimate({ type: 'portail', ...seul }).build.min, PILOT_FLOOR_EUR);
  assert.equal(customEstimate({ type: 'crm', ...seul }).build.min, CRM_FLOOR_EUR);
  assert.equal(CRM_FLOOR_EUR, 4000);
  assert.equal(customEstimate({ type: 'back-office', ...seul }).build.min, tierById('systeme').price);
});

test('réponse inconnue : erreur, jamais une fourchette inventée', () => {
  assert.throws(() => customEstimate({ ...defaultAnswers(), type: 'inconnu' }), /réponse inconnue/);
});

test('format : espaces insécables, pas de tiret cadratin', () => {
  const e = customEstimate(defaultAnswers());
  assert.equal(formatHoursRange(e.hours, 'fr'), '28 à 60 h');
  const fr = formatPriceRange(e.build, 'fr');
  assert.equal(fr, '2\u202f800\u202f€\u00a0à\u00a05\u202f900\u202f€\u00a0HT');
  assert.equal(formatPriceRange(e.build, 'en'), '€2,800 to €5,900 excl. VAT');
  assert.ok(!fr.includes('—'));
});
