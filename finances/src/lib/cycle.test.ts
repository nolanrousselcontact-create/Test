/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getCycle, getCycleById, shiftCycle, daysLeftInCycle, cycleLength, isInCycle } from './cycle.ts';

const d = (y: number, m: number, day: number, h = 12) => new Date(y, m - 1, day, h);
const ymd = (x: Date) => `${x.getFullYear()}-${x.getMonth() + 1}-${x.getDate()}`;

test('le 20 démarre un nouveau cycle', () => {
  const c = getCycle(d(2026, 11, 20, 0));
  assert.equal(c.id, '2026-11');
  assert.equal(ymd(c.start), '2026-11-20');
  assert.equal(ymd(c.end), '2026-12-19');
});

test('le 19 appartient encore au cycle précédent', () => {
  const c = getCycle(d(2026, 12, 19, 23));
  assert.equal(c.id, '2026-11');
});

test('passage d\'année (janvier → cycle de décembre)', () => {
  const c = getCycle(d(2027, 1, 5));
  assert.equal(c.id, '2026-12');
  assert.equal(ymd(c.end), '2027-1-19');
});

test('getCycleById et shiftCycle', () => {
  assert.equal(getCycleById('2026-12').id, '2026-12');
  assert.equal(shiftCycle(getCycleById('2026-12'), 1).id, '2027-01');
  assert.equal(shiftCycle(getCycleById('2026-01'), -1).id, '2025-12');
});

test('jours restants et longueur', () => {
  assert.equal(daysLeftInCycle(d(2026, 12, 19)), 1);
  assert.equal(daysLeftInCycle(d(2026, 11, 20)), 30);
  assert.equal(cycleLength(getCycleById('2027-01')), 31); // 20 janv → 19 févr
  assert.equal(cycleLength(getCycleById('2027-02')), 28); // 20 févr → 19 mars
});

test('isInCycle', () => {
  const c = getCycleById('2026-11');
  assert.ok(isInCycle(d(2026, 12, 19, 23), c));
  assert.ok(!isInCycle(d(2026, 12, 20, 0), c));
});
