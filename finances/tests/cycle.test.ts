// Tests de la fonction de cycle. Lancer avec : npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getCycle, daysLeftInCycle, toISODate, cycleLength } from '../src/lib/cycle.ts';
import { parseEuros } from '../src/lib/money.ts';

const d = (s: string) => { const [y, m, j] = s.split('-').map(Number); return new Date(y, m - 1, j, 15, 30); };

test('le 20 démarre un nouveau cycle', () => {
  const c = getCycle(d('2026-11-20'));
  assert.equal(toISODate(c.start), '2026-11-20');
  assert.equal(toISODate(c.end), '2026-12-19');
  assert.equal(c.id, '2026-11');
});

test('le 19 appartient encore au cycle précédent', () => {
  const c = getCycle(d('2026-12-19'));
  assert.equal(toISODate(c.start), '2026-11-20');
  assert.equal(daysLeftInCycle(d('2026-12-19')), 1);
});

test('passage d\'année (janvier)', () => {
  const c = getCycle(d('2027-01-05'));
  assert.equal(toISODate(c.start), '2026-12-20');
  assert.equal(toISODate(c.end), '2027-01-19');
});

test('cycles précédent / suivant', () => {
  assert.equal(getCycle(d('2026-12-02'), -1).id, '2026-10');
  assert.equal(getCycle(d('2026-12-02'), 1).id, '2026-12');
  assert.equal(getCycle(d('2027-01-02'), 1).id, '2027-01');
});

test('février', () => {
  const c = getCycle(d('2027-02-10'));
  assert.equal(toISODate(c.end), '2027-02-19');
  assert.equal(cycleLength(getCycle(d('2027-02-25'))), 28);
});

test('jours restants', () => {
  assert.equal(daysLeftInCycle(d('2026-12-02')), 18);
  assert.equal(daysLeftInCycle(d('2026-11-20')), 30);
});

test('saisie des montants en centimes', () => {
  assert.equal(parseEuros('12,5'), 1250);
  assert.equal(parseEuros('12.50 €'), 1250);
  assert.equal(parseEuros('0,1'), 10);
  assert.equal(parseEuros('19.99'), 1999);
  assert.equal(parseEuros('abc'), null);
  assert.equal(parseEuros('1,234'), null);
});
