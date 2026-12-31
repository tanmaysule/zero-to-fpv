'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./first-flights-and-safety.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, a + ' not within ' + tol + ' of ' + b);

test('4S 1500 mAh at 1C needs 1.5 A and about 25 W', () => {
  const r = M.plan({ cells: 4, mAh: 1500, packs: 1, c: 1, chem: 'lipo', refill: 1, sourceWatts: 100, maxAmps: 0 });
  near(r.targetA, 1.5, 1e-9);
  near(r.neededW, 25.2, 0.05);
  assert.strictEqual(r.limitedBy, 'none');
});

test('learner path: Build B 4S 850 mAh at 1C is 0.85 A, about 14 W, about 70 min from empty', () => {
  const r = M.plan({ cells: 4, mAh: 850, packs: 1, c: 1, chem: 'lipo', refill: 1, sourceWatts: 50, maxAmps: 0 });
  near(r.actualA, 0.85, 1e-9);
  near(r.neededW, 14.28, 0.01);
  near(r.minutes, 70, 0.01);
  assert.strictEqual(r.limitedBy, 'none');
});

test('learner path: Aquila20 2S 1100 mAh LiHV at 1C is 1.1 A and about 9.6 W', () => {
  const r = M.plan({ cells: 2, mAh: 1100, packs: 1, c: 1, chem: 'lihv', refill: 1, sourceWatts: 80, maxAmps: 0 });
  near(r.actualA, 1.1, 1e-9);
  near(r.neededW, 9.57, 0.01);
});

test('6S 1300 mAh at 1C needs about 33 W', () => {
  near(M.plan({ cells: 6, mAh: 1300, packs: 1, c: 1, chem: 'lipo', sourceWatts: 200, maxAmps: 0 }).neededW, 32.8, 0.1);
});

test('four 6S 1300 mAh packs in parallel at 1C need 5.2 A and about 131 W', () => {
  const r = M.plan({ cells: 6, mAh: 1300, packs: 4, c: 1, chem: 'lipo', sourceWatts: 200, maxAmps: 0 });
  near(r.targetA, 5.2, 1e-9);
  near(r.neededW, 131, 0.5);
});

test('a 200 W supply holding six 6S 1500 mAh packs is limited by watts, below 1C', () => {
  const r = M.plan({ cells: 6, mAh: 1500, packs: 6, c: 1, chem: 'lipo', sourceWatts: 200, maxAmps: 0 });
  assert.strictEqual(r.limitedBy, 'watts');
  assert.ok(r.effC < 1);
  near(r.effC, (200 * 0.9) / 25.2 / 9, 0.001);
});

test('asking for more current than the power supply can give does not shorten the charge', () => {
  const a = M.plan({ cells: 4, mAh: 1500, packs: 4, c: 1, chem: 'lipo', sourceWatts: 100, maxAmps: 0 });
  const b = M.plan({ cells: 4, mAh: 1500, packs: 4, c: 3, chem: 'lipo', sourceWatts: 100, maxAmps: 0 });
  near(a.actualA, b.actualA, 1e-9);
  near(a.minutes, b.minutes, 1e-9);
});

test('charger current limit is reported as amps, not watts', () => {
  const r = M.plan({ cells: 1, mAh: 300, packs: 1, c: 5, chem: 'lihv', sourceWatts: 100, maxAmps: 1.3 });
  assert.strictEqual(r.limitedBy, 'amps');
  near(r.actualA, 1.3, 1e-9);
});

test('tie between watts and amps limits is reported as watts', () => {
  // 1S LiHV: 0.9 x 5.655 W / 4.35 V = 1.17 A from watts; charger limit set to the same 1.17 A.
  const amps = (0.9 * 5.655) / 4.35;
  const r = M.plan({ cells: 1, mAh: 1000, packs: 1, c: 3, chem: 'lihv', sourceWatts: 5.655, maxAmps: amps });
  assert.strictEqual(r.limitedBy, 'watts');
});

test('time at 1C from empty is about 70 minutes including the tail', () => {
  const r = M.plan({ cells: 4, mAh: 1500, packs: 1, c: 1, chem: 'lipo', refill: 1, sourceWatts: 100, maxAmps: 0 });
  near(r.minutes, 70, 0.01);
  near(r.minutesAt1C, 70, 0.01);
});

test('a partial refill shortens the bulk stage but keeps the tail', () => {
  const r = M.plan({ cells: 4, mAh: 1500, packs: 1, c: 1, chem: 'lipo', refill: 0.5, sourceWatts: 100, maxAmps: 0 });
  near(r.minutes, 40, 0.01);
  near(r.minutesAt1C, 40, 0.01);
});

test('missing packs count as one pack', () => {
  const r = M.plan({ cells: 4, mAh: 1500, c: 1, chem: 'lipo', refill: 1, sourceWatts: 100, maxAmps: 0 });
  near(r.targetA, 1.5, 1e-9);
});

test('zero capacity gives no time instead of Infinity', () => {
  const r = M.plan({ cells: 4, mAh: 0, packs: 1, c: 1, chem: 'lipo', refill: 1, sourceWatts: 100, maxAmps: 0 });
  assert.strictEqual(r.minutes, null);
});

test('bug fix: high C does not cut the time by more than half (tail grows with rate)', () => {
  const base = { cells: 4, mAh: 1500, packs: 1, chem: 'lipo', refill: 0.8, sourceWatts: 1000, maxAmps: 0 };
  const at1 = M.plan(Object.assign({ c: 1 }, base)).minutes;
  const at3 = M.plan(Object.assign({ c: 3 }, base)).minutes;
  assert.ok(at3 > 0.5 * at1, at3 + ' should be more than half of ' + at1);
  near(at3, 16 + 20, 0.01); // 48 / 3 + (10 + 5 x 2)
  near(M.tailMinutes(1), 10, 1e-9);
  near(M.tailMinutes(0.5), 10, 1e-9);
});

test('bug fix: a 1S whoop charger limits each port, not the whole bank', () => {
  const one = M.plan({ cells: 1, mAh: 300, packs: 1, c: 1, chem: 'lihv', refill: 1, sourceWatts: 30, maxAmps: 0, perPortAmps: 1.3 });
  const six = M.plan({ cells: 1, mAh: 300, packs: 6, c: 1, chem: 'lihv', refill: 1, sourceWatts: 30, maxAmps: 0, perPortAmps: 1.3 });
  near(six.effC, 1, 1e-9);
  near(six.minutes, one.minutes, 1e-9);
  assert.strictEqual(six.limitedBy, 'none');
  const fast = M.plan({ cells: 1, mAh: 300, packs: 2, c: 5, chem: 'lihv', refill: 1, sourceWatts: 30, maxAmps: 0, perPortAmps: 1.3 });
  near(fast.actualA, 2.6, 1e-9);
  assert.strictEqual(fast.limitedBy, 'amps');
});

test('bug fix: readout notes are empty strings, never null, so stale notes clear', () => {
  const none = M.notes(M.plan({ cells: 1, mAh: 300, packs: 1, c: 1, chem: 'lihv', sourceWatts: 30, maxAmps: 0, perPortAmps: 1.3 }));
  assert.strictEqual(none.amps, '');
  assert.strictEqual(typeof none.c, 'string');
  const watts = M.notes(M.plan({ cells: 6, mAh: 1500, packs: 6, c: 1, chem: 'lipo', sourceWatts: 50, maxAmps: 0 }));
  assert.match(watts.amps, /power supply/);
  assert.match(M.notes({ limitedBy: 'none', effC: 2 }).c, /above 1C/);
});

test('bug fix: small powers keep one decimal (1.3 W, not 1 W)', () => {
  assert.strictEqual(M.wattDecimals(1.3), 1);
  assert.strictEqual(M.wattDecimals(9.6), 1);
  assert.strictEqual(M.wattDecimals(25.2), 0);
});

test('bug fix: a preset stops matching once a control is changed by hand', () => {
  const p = { cells: '4', mAh: 850, packs: 1, c: 1, chem: 'lipo', pack: 'lipo', src: 'ac50', refill: 100 };
  assert.ok(M.matchesPreset(p, { cells: '4', mAh: 850, packs: 1, c: 1, chem: 'lipo', pack: 'lipo', src: 'ac50', refill: 100 }));
  assert.ok(!M.matchesPreset(p, { cells: '4', mAh: 900, packs: 1, c: 1, chem: 'lipo', pack: 'lipo', src: 'ac50', refill: 100 }));
  assert.ok(!M.matchesPreset(null, {}));
});

test('LiPo pack on a LiHV setting is an overcharge; the other way round is safe', () => {
  assert.strictEqual(M.chemistryWarning('lipo', 'lihv'), 'overcharge');
  assert.strictEqual(M.chemistryWarning('lihv', 'lipo'), null);
  assert.strictEqual(M.chemistryWarning('lipo', 'lipo'), null);
});

test('LiHV charges to 4.35 V per cell', () => {
  near(M.fullVolts('lihv'), 4.35, 1e-9);
  near(M.fullVolts('lipo'), 4.2, 1e-9);
});
