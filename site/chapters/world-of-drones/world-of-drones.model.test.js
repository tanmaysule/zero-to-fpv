'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('./world-of-drones.model.js');

test('classify uses India Rule 5 boundaries, inclusive at the top', () => {
  assert.equal(M.classify(20).id, 'nano');
  assert.equal(M.classify(250).id, 'nano');
  assert.equal(M.classify(250.1).id, 'micro');
  assert.equal(M.classify(2000).id, 'micro');
  assert.equal(M.classify(2001).id, 'small');
  assert.equal(M.classify(25000).id, 'small');
  assert.equal(M.classify(150000).id, 'medium');
  assert.equal(M.classify(175000).id, 'large');
});

test('classify gives no class for something that is not a weight (v2 bug fix: NaN was "Large")', () => {
  assert.equal(M.classify(NaN), null);
  assert.equal(M.classify(undefined), null);
  assert.equal(M.classify(-1), null);
  assert.equal(M.classify(0).id, 'nano');
});

test('allUpWeight adds base, pack and extra; negative or missing extra is ignored', () => {
  assert.equal(M.allUpWeight(192, 57, 0), 249);
  assert.equal(M.allUpWeight(192, 57, -10), 249);
  assert.equal(M.allUpWeight(192, 57, 5), 254);
  assert.equal(M.allUpWeight(1, 1, NaN), 2);
  assert.equal(M.allUpWeight(1, 1), 2);
});

test('published totals are reproduced by the presets', () => {
  assert.equal(M.evaluate('cinelog30', 'p550', 0).auw, 249);
  assert.equal(M.evaluate('cinelog30', 'p850', 0).auw, 286);
  assert.equal(M.evaluate('explorer', 'p720', 0).auw, 239);
  assert.equal(M.evaluate('explorer', 'p850', 0).auw, 266);
  assert.equal(M.evaluate('explorer', 'p18650', 0).auw, 365);
  assert.equal(M.evaluate('mini5', 'std', 0).auw, 249.9);
  assert.equal(M.evaluate('mini5', 'plus', 0).auw, 295.7);
});

test('headroom is rounded to 0.1 g (no float noise)', () => {
  assert.equal(M.evaluate('mini5', 'std', 0).headroom, 0.1);
  assert.equal(M.evaluate('mini5', 'plus', 0).headroom, -45.7);
});

test('a small payload can push a nano drone into micro', () => {
  assert.equal(M.evaluate('cinelog30', 'p550', 0).cls.id, 'nano');
  assert.equal(M.evaluate('cinelog30', 'p550', 2).cls.id, 'micro');
  assert.equal(M.evaluate('cinelog30', 'p550', 0).headroom, 1);
  assert.equal(M.evaluate('cinelog30', 'p850', 0).headroom, -36);
});

test('classWithTolerance boundaries around the 250 g line', () => {
  assert.equal(M.classWithTolerance(250, 4).certain, false);
  assert.deepEqual(M.classWithTolerance(246, 4), { lo: 'nano', hi: 'nano', certain: true });
  assert.equal(M.classWithTolerance(246.1, 4).certain, false);
  assert.equal(M.classWithTolerance(254, 4).certain, false);
  assert.deepEqual(M.classWithTolerance(254.1, 4), { lo: 'micro', hi: 'micro', certain: true });
  assert.equal(M.classWithTolerance(249, 0).certain, true);
});

test('tolerance makes the Mini 5 Pro class uncertain, not the others', () => {
  const mini = M.evaluate('mini5', 'std', 0);
  assert.equal(mini.tol.certain, false);
  assert.equal(M.evaluate('explorer', 'p720', 0).tol.certain, true);
  assert.equal(M.evaluate('mini5', 'plus', 0).tol.certain, true);
});

test('weight note is always a string, and empty when there is nothing to say (v2 bug fix: stale notes)', () => {
  // The widget passes this note on every update; '' clears the previous one.
  assert.equal(M.evaluate('explorer', 'p720', 0).note, '');
  assert.equal(M.evaluate('cinelog30', 'p850', 0).note, '');
  assert.match(M.evaluate('mini5', 'std', 0).note, /plus or minus 4 g/);
  assert.equal(typeof M.weightNote(0, null), 'string');
  assert.equal(M.weightNote(0, null), '');
});

test('the Li-ion pack is flagged approximate and says so (v2 bug fix: approx flag was unused)', () => {
  const r = M.evaluate('explorer', 'p18650', 0);
  assert.equal(r.approx, true);
  assert.match(r.note, /Approximate/);
  assert.match(r.pack.short, /approx/);
  assert.equal(M.evaluate('explorer', 'p720', 0).approx, false);
});

test('the Mini 5 Pro Plus figure is labelled derived, and its note keeps the tolerance', () => {
  const r = M.evaluate('mini5', 'plus', 0);
  assert.match(r.note, /plus or minus 4 g/);
  assert.match(r.note, /Derived/);
});

test('every pack has a short chart label', () => {
  Object.keys(M.PRESETS).forEach((k) => M.PRESETS[k].packs.forEach((p) => assert.ok(p.short, k + ' ' + p.id)));
});

test('unknown pack falls back to the first pack; unknown drone gives null instead of throwing', () => {
  assert.equal(M.evaluate('explorer', 'nope', 0).pack.id, 'p720');
  assert.equal(M.evaluate('nope', 'p720', 0), null);
  assert.equal(M.evaluate('toString', 'p720', 0), null);
});

test('places shows whole numbers without a decimal (v2: "249", not "249.0")', () => {
  assert.equal(M.places(249), 0);
  assert.equal(M.places(365), 0);
  assert.equal(M.places(249.9), 1);
  assert.equal(M.places(0.1), 1);
  assert.equal(M.places(-45.7), 1);
});
