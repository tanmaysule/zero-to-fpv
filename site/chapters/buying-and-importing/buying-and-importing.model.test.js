'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./buying-and-importing.model.js');

test('empty cart gives the empty verdict', () => {
  const r = M.evaluate({}, 'parcel', 'resident');
  assert.strictEqual(r.level, 'empty');
  assert.strictEqual(r.total, 0);
});

test('null or undefined cart gives the empty verdict', () => {
  assert.strictEqual(M.evaluate(null, 'parcel', 'resident').level, 'empty');
  assert.strictEqual(M.evaluate(undefined, 'baggage').level, 'empty');
});

test('a complete drone is always a stop, on either route', () => {
  assert.strictEqual(M.evaluate({ complete: true }, 'parcel', 'resident').level, 'stop');
  const b = M.evaluate({ complete: true, radio: true }, 'baggage', 'resident');
  assert.strictEqual(b.level, 'stop');
  assert.strictEqual(b.duty, null);
  assert.strictEqual(M.evaluate({ complete: true }, 'parcel', 'resident').duty, null);
});

test('complete drone takes precedence over the kit rule', () => {
  const r = M.evaluate({ complete: true, frame: true, motors: true, stack: true }, 'baggage', 'resident');
  assert.strictEqual(r.level, 'stop');
});

test('frame + motors + stack is risky, even without a drone', () => {
  const r = M.evaluate({ frame: true, motors: true, stack: true, props: true }, 'parcel', 'resident');
  assert.strictEqual(r.level, 'risky');
});

test('risky on baggage still returns a numeric duty', () => {
  const r = M.evaluate({ frame: true, motors: true, stack: true }, 'baggage', 'resident');
  assert.strictEqual(r.level, 'risky');
  assert.strictEqual(r.duty, 0);
});

test('loose components are ok; two of the three kit parts are still ok', () => {
  assert.strictEqual(M.evaluate({ frame: true, motors: true }, 'parcel', 'resident').level, 'ok');
  assert.strictEqual(M.evaluate({ radio: true, goggles: true }, 'baggage', 'resident').level, 'ok');
});

/* Bug fix (widget review 2): a lone LiPo by parcel was shown green with "Lawful in principle". */
test('a LiPo by parcel is amber "check", not green', () => {
  const r = M.evaluate({ battery: true }, 'parcel', 'resident');
  assert.strictEqual(r.level, 'check');
  assert.ok(/check/i.test(r.headline));
  assert.ok(r.notes.some(n => /LiPo/.test(n)));
});

test('radio gear stays green but no longer says only "Lawful in principle"', () => {
  const r = M.evaluate({ radio: true }, 'parcel', 'resident');
  assert.strictEqual(r.level, 'ok');
  assert.ok(/notes below/.test(r.headline));
  assert.ok(r.notes.some(n => /2\.4 GHz/.test(n) && /5\.8 GHz/.test(n)));
  assert.strictEqual(M.evaluate({ frame: true }, 'parcel', 'resident').headline, 'Lawful in principle: these are components.');
});

test('baggage + battery mentions the watt-hours and two spares per person', () => {
  const r = M.evaluate({ battery: true }, 'baggage', 'resident');
  assert.strictEqual(r.level, 'ok');
  assert.ok(r.notes.some(n => /26\.6 Wh/.test(n) && /two per person/.test(n)));
});

test('baggage duty is 35% of the excess over the allowance', () => {
  assert.deepStrictEqual(M.baggageDuty(110000, 75000), { excess: 35000, duty: 12250 });
  assert.deepStrictEqual(M.baggageDuty(50000, 75000), { excess: 0, duty: 0 });
  assert.deepStrictEqual(M.baggageDuty(100000, 75000), { excess: 25000, duty: 8750 });
});

test('allowance boundary and dossier example B', () => {
  assert.deepStrictEqual(M.baggageDuty(75000, 75000), { excess: 0, duty: 0 });
  assert.deepStrictEqual(M.baggageDuty(25000, 25000), { excess: 0, duty: 0 });
  assert.strictEqual(M.baggageDuty(49879, 25000).duty, 8708);
});

test('foreign tourist gets Rs 25,000; resident Rs 75,000; unknown status falls back to resident', () => {
  const cart = { radio: true, goggles: true, rx: true, vtx: true };
  const tourist = M.evaluate(cart, 'baggage', 'tourist');
  const resident = M.evaluate(cart, 'baggage', 'resident');
  assert.strictEqual(tourist.allowance, 25000);
  assert.strictEqual(resident.allowance, 75000);
  assert.strictEqual(resident.duty, 0);
  assert.strictEqual(tourist.duty, Math.round((tourist.total - 25000) * 0.35));
  assert.strictEqual(M.evaluate(cart, 'baggage', undefined).allowance, 75000);
  assert.strictEqual(M.evaluate(cart, 'baggage', 'martian').allowance, 75000);
});

/* Bug fix (teaching review 6, widget review 3): the parcel route showed no duty and a "35%" label. */
test('parcel route has no allowance and about 31% duty from the first rupee', () => {
  const r = M.evaluate({ frame: true, radio: true }, 'parcel', 'resident');
  assert.strictEqual(r.allowance, null);
  assert.strictEqual(r.total, 11503);
  assert.strictEqual(r.duty, 3564);
  assert.strictEqual(M.parcelDuty(11503), 3564);
  assert.strictEqual(M.PARCEL_RATE, 0.3098);
  assert.strictEqual(M.pct(M.PARCEL_RATE), '31%');
  assert.strictEqual(M.pct(M.DUTY_RATE), '35%');
  assert.ok(r.notes.some(n => /31%/.test(n)));
});

test('items: ids unique, full cart sums to the item values', () => {
  const ids = M.ITEMS.map(i => i.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  const cart = {}; ids.forEach(id => { cart[id] = true; });
  const sum = M.ITEMS.reduce((s, i) => s + i.value, 0);
  assert.strictEqual(M.evaluate(cart, 'parcel', 'resident').total, sum);
});

test('model strings use the rupee sign, not "Rs"', () => {
  const r = M.evaluate({ complete: true }, 'parcel', 'resident');
  assert.ok(r.reasons.every(t => !/\bRs\b/.test(t)));
  assert.ok(r.reasons.some(t => /₹5,000/.test(t)));
});

test('battery energy: 1200 mAh x 6 cells x 3.7 V is about 26.6 Wh', () => {
  assert.ok(Math.abs(M.packWh(1200, 6, 3.7) - 26.64) < 0.01);
  assert.ok(Math.abs(M.BATTERY_WH - 26.64) < 0.01);
});
