'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./airspace.model.js');

test('inside 5 km is red at any height', () => {
  for (const h of [0, 100, 400, 1000]) assert.strictEqual(M.classify({ distKm: 4.9, heightFt: h }).zone, 'red');
});
test('5 to 8 km is yellow from the ground up', () => {
  assert.strictEqual(M.classify({ distKm: 5, heightFt: 0 }).zone, 'yellow');
  assert.strictEqual(M.classify({ distKm: 7.9, heightFt: 50 }).zone, 'yellow');
});
test('8 to 12 km: green to 200 ft, yellow above', () => {
  assert.strictEqual(M.classify({ distKm: 8, heightFt: 200 }).zone, 'green');
  assert.strictEqual(M.classify({ distKm: 11.9, heightFt: 201 }).zone, 'yellow');
});
test('beyond 12 km: green to 400 ft, yellow above', () => {
  assert.strictEqual(M.classify({ distKm: 12, heightFt: 400 }).zone, 'green');
  assert.strictEqual(M.classify({ distKm: 30, heightFt: 401 }).zone, 'yellow');
});
test('another red zone forces red and a zero ceiling', () => {
  const r = M.classify({ distKm: 50, heightFt: 10, otherRed: true });
  assert.strictEqual(r.zone, 'red');
  assert.strictEqual(r.ceilingFt, 0);
});
test('green ceiling by band', () => {
  assert.strictEqual(M.greenCeilingFt(2), 0);
  assert.strictEqual(M.greenCeilingFt(6), 0);
  assert.strictEqual(M.greenCeilingFt(10), 200);
  assert.strictEqual(M.greenCeilingFt(20), 400);
  assert.strictEqual(M.greenCeilingFt(20, true), 0);
});
test('bad input is treated as zero', () => {
  assert.strictEqual(M.classify({}).zone, 'red');
  assert.strictEqual(M.classify({ distKm: NaN, heightFt: -5 }).zone, 'red');
});
test('ring areas match the teaching arithmetic (17 / 27 / 56 %)', () => {
  const a = M.ringAreas();
  assert.ok(Math.abs(a.totalKm2 - 452.4) < 0.1);
  assert.ok(Math.abs(a.redKm2 - 78.5) < 0.1);
  assert.ok(Math.abs(a.yellowKm2 - 122.5) < 0.1);
  assert.ok(Math.abs(a.lowGreenKm2 - 251.3) < 0.1);
  assert.strictEqual(Math.round(a.redShare * 100), 17);
  assert.strictEqual(Math.round(a.yellowShare * 100), 27);
  assert.strictEqual(Math.round(a.lowGreenShare * 100), 56);
});
test('feet to metres', () => {
  assert.ok(Math.abs(M.ftToM(400) - 121.9) < 0.1);
});

// v2 (27 Nov 2026): tests for the widget-review fixes and missing invariants.
test('another red zone names the zone owner, not the Central Government', () => {
  const airport = M.classify({ distKm: 2, heightFt: 50 });
  const other = M.classify({ distKm: 30, heightFt: 50, otherRed: true });
  assert.notStrictEqual(other.permission, airport.permission);
  assert.match(other.permission, /agency that drew the zone/);
  assert.match(airport.permission, /Central Government/);
  assert.strictEqual(other.permissionShort, 'Zone owner only');
  assert.strictEqual(airport.permissionShort, 'Central Govt only');
});
test('green permission says the drone still needs a UIN', () => {
  const r = M.classify({ distKm: 20, heightFt: 100 });
  assert.strictEqual(r.zone, 'green');
  assert.match(r.permission, /UIN/);
  assert.strictEqual(r.permissionShort, 'None (airspace)');
});
test('yellow above a free ceiling explains the ceiling instead of looking contradictory', () => {
  const r = M.classify({ distKm: 16, heightFt: 500 });
  assert.strictEqual(r.zone, 'yellow');
  assert.strictEqual(r.ceilingFt, 400);
  assert.match(M.ceilingNote(r), /You are above it: come down to 400 ft/);
  assert.strictEqual(M.ceilingNote(M.classify({ distKm: 20, heightFt: 100 })), '= 122 m');
  assert.strictEqual(M.ceilingNote(M.classify({ distKm: 6, heightFt: 0 })), 'None: no height is free here');
});
test('exact boundaries at ground level: 5 km flips red to yellow; 8 and 12 km set the ceiling', () => {
  assert.strictEqual(M.classify({ distKm: 4.99, heightFt: 0 }).zone, 'red');
  assert.strictEqual(M.classify({ distKm: 5, heightFt: 0 }).zone, 'yellow');
  assert.strictEqual(M.classify({ distKm: 7.99, heightFt: 0 }).zone, 'yellow');
  assert.strictEqual(M.classify({ distKm: 8, heightFt: 0 }).zone, 'green');
  assert.strictEqual(M.classify({ distKm: 8, heightFt: 0 }).ceilingFt, 200);
  assert.strictEqual(M.classify({ distKm: 11.99, heightFt: 0 }).ceilingFt, 200);
  assert.strictEqual(M.classify({ distKm: 12, heightFt: 0 }).ceilingFt, 400);
});
test('band edges', () => {
  assert.deepStrictEqual([4.99, 5, 7.99, 8, 11.99, 12].map(M.band), ['red', 'yellow', 'yellow', 'low-green', 'low-green', 'open']);
});
test('colour and ceiling agree everywhere', () => {
  for (const d of [0, 4.99, 5, 7.99, 8, 11.99, 12, 40]) for (const h of [0, 199, 200, 201, 399, 400, 401, 1000]) {
    const r = M.classify({ distKm: d, heightFt: h });
    assert.strictEqual(r.zone === 'green', r.ceilingFt > 0 && h <= r.ceilingFt, d + ' km ' + h + ' ft');
  }
});
test('200 ft shows as 61 m', () => {
  assert.strictEqual(Math.round(M.ftToM(200)), 61);
});
