'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./power-and-batteries.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, a + ' not within ' + tol + ' of ' + b);

test('watt-hours: 6S 1100 mAh and 4S 1500 mAh hold similar energy', () => {
  near(M.energyWh(1100, 6, 3.7), 24.4, 0.05);
  near(M.energyWh(1500, 4, 3.7), 22.2, 0.05);
});

test('same power needs fewer amps on a higher voltage', () => {
  near(M.currentFor(1000, 16.8), 59.5, 0.1);
  assert.ok(M.currentFor(1000, 25.2) < 40);
  near(M.currentFor(500, 22.2), 22.5, 0.1);
});

test('flight time is usable Wh over average watts', () => {
  near(M.flightMinutes(10.08, 83.3), 7.26, 0.05);
  assert.strictEqual(M.flightMinutes(10, 0), Infinity);
});

test('cinewhoop example: 4S 850 mAh at about 5.6 A flies about 7 minutes', () => {
  const r = M.estimate({ chem: 'lipo', cells: 4, mAh: 850, amps: 5.6, massG: 286, irMilliohm: 0 });
  near(r.wh, 12.58, 0.02);
  near(r.minutes, 7.3, 0.4);
});

test('sag: 4S with 8 mOhm cells at 60 A loses about 1.9 V', () => {
  near(M.sagVolts(4, 8, 60), 1.92, 0.01);
  near(M.loadedCellVolts(4.2, 8, 60), 3.72, 0.01);
  near(M.packHeatW(4, 8, 60), 115.2, 0.1);
});

test('weight spiral: heavier means more power, with diminishing returns', () => {
  near(M.scalePower(100, 300, 600), 282.8, 0.1);
  const input = { chem: 'lipo', cells: 4, mAh: 850, amps: 5.6, massG: 286, irMilliohm: 0 };
  const rows = M.capacityCurve(input, [850, 1700, 3400]);
  near(rows[0].flat, rows[0].withWeight, 1e-9);
  assert.ok(rows[1].withWeight < rows[1].flat);
  assert.ok(rows[2].withWeight - rows[1].withWeight < rows[2].flat - rows[1].flat);
});

test('charging at 1C: 6S 1300 mAh needs about 33 W', () => {
  near(M.chargeAmps(1300, 1, 1), 1.3, 1e-9);
  near(M.chargeWatts(1.3, 6, 4.2), 32.8, 0.05);
  near(M.chargeWatts(M.chargeAmps(1500, 1, 6), 6, 4.2), 226.8, 0.05);
});

test('Li-ion plans to use more of the pack and lands lower than LiPo', () => {
  assert.ok(M.CHEMISTRY.liion.usable > M.CHEMISTRY.lipo.usable);
  assert.ok(M.CHEMISTRY.liion.vLand < M.CHEMISTRY.lipo.vLand);
});

/* v2 (27 Nov 2026): one test per widget-review bug fixed. */

test('presets sit exactly on slider steps and inside the slider ranges (no silent snapping)', () => {
  const R = M.RANGES;
  const onStep = (v, r) => Math.abs((v - r.min) / r.step - Math.round((v - r.min) / r.step)) < 1e-9 && v >= r.min && v <= r.max;
  Object.keys(M.PRESETS).forEach((k) => {
    const p = M.PRESETS[k];
    assert.ok(onStep(p.mAh, R.mAh), k + ' mAh');
    assert.ok(onStep(p.amps, R.amps), k + ' amps');
    assert.ok(onStep(p.massG, R.massG), k + ' weight');
    assert.ok(onStep(p.health, R.health), k + ' health');
  });
  assert.strictEqual(M.PRESETS.cine.massG, 286);
  assert.strictEqual(M.PRESETS.liion.health, 91);
});

test('presets reproduce the measured or maker flight times', () => {
  const run = (k) => { const p = M.PRESETS[k]; return M.estimate({ chem: p.chem, cells: p.cells, mAh: p.mAh, amps: p.amps, massG: p.massG, health: p.health / 100, irMilliohm: 8 }).minutes; };
  near(run('free'), 3.5, 0.1);                 // 5-inch, hard freestyle 3-4 min
  const li = run('liion'); assert.ok(li >= 12 && li <= 13, 'Li-ion ' + li); // measured 12-13 min
  near(run('cine'), 7.3, 0.3);                 // cinewhoop 7-7.5 min
  const tw = run('tinywhoop'); assert.ok(tw >= 3 && tw <= 4, 'tiny whoop ' + tw); // 65 mm whoop 3-4 min
  near(run('aquila'), 10, 0.5);                // Aquila20, maker "about 10 mins"
});

test('power uses the chemistry\'s own voltage, and the model returns volts and dip', () => {
  const lihv = M.estimate({ chem: 'lihv', cells: 2, mAh: 1100, amps: 5.5, massG: 120, irMilliohm: 10 });
  near(lihv.volts, 7.6, 1e-9);
  near(lihv.watts, 41.8, 1e-9);
  near(lihv.dip, 0.055, 1e-9);
  const liion = M.estimate({ chem: 'liion', cells: 6, mAh: 4000, amps: 10, massG: 850 });
  near(liion.volts, 21.6, 1e-9);
  // An explicit vLoad still overrides.
  near(M.estimate({ chem: 'lipo', cells: 4, mAh: 1000, amps: 10, massG: 300, vLoad: 3.5 }).watts, 140, 1e-9);
});

test('health and usable scale flight time linearly', () => {
  const a = M.estimate({ chem: 'lipo', cells: 4, mAh: 1000, amps: 10, massG: 300 }).minutes;
  near(M.estimate({ chem: 'lipo', cells: 4, mAh: 1000, amps: 10, massG: 300, health: 0.5 }).minutes, a / 2, 1e-9);
  near(M.estimate({ chem: 'lipo', cells: 4, mAh: 1000, amps: 10, massG: 300, usable: 0.4 }).minutes, a / 2, 1e-9);
});

test('sag warning tests the full pack and a half-used pack, per chemistry', () => {
  const lipo = (amps, ir) => M.estimate({ chem: 'lipo', cells: 4, mAh: 1000, amps, massG: 300, irMilliohm: ir });
  assert.strictEqual(lipo(15, 8).sagLevel, null);          // 0.12 V dip: fine
  assert.strictEqual(lipo(60, 8).sagLevel, 'warn');        // 0.48 V: a half-used pack (3.7 V) drops below 3.5 V
  assert.strictEqual(lipo(60, 8).belowLanding, false);
  near(lipo(60, 8).fullLoadedCell, 3.72, 1e-9);
  const bad = lipo(60, 25);                                // 1.5 V dip: even a full pack (4.2 V) reads 2.7 V
  assert.strictEqual(bad.sagLevel, 'bad');
  assert.ok(bad.belowLanding && bad.earlyAlarm);
  // Li-ion lands at 3.0 V, so the same 0.48 V dip is not a warning there (3.6 - 3.0 = 0.6 V margin).
  assert.strictEqual(M.estimate({ chem: 'liion', cells: 4, mAh: 1000, amps: 60, massG: 300, irMilliohm: 8 }).sagLevel, null);
});

test('chart capacities are capped at the slider maximum and include the reader\'s pack', () => {
  const big = M.curveCapacities(4000);
  assert.strictEqual(big[big.length - 1], 6000);
  assert.strictEqual(big[0], 1000);
  const max = M.curveCapacities(6000);
  assert.ok(max.every((c) => c <= 6000));
  [100, 320, 1100, 4000, 6000].forEach((m) => {
    const c = M.curveCapacities(m);
    assert.ok(c[0] <= m && c[c.length - 1] >= m, 'range covers ' + m);
    for (let i = 1; i < c.length; i++) assert.ok(c[i] > c[i - 1], 'increasing');
  });
});

test('weight below the pack\'s own weight is flagged, and the curve stays anchored at the reader\'s point', () => {
  const inp = { chem: 'lipo', cells: 6, mAh: 6000, amps: 1, massG: 30 };
  const r = M.estimate(inp);
  assert.ok(r.massInconsistent);
  near(r.packMassG, 1110, 0.5);
  const rows = M.capacityCurve(inp, [100, 6000]);
  rows.forEach((x) => assert.ok(Number.isFinite(x.withWeight) && Number.isFinite(x.flat)));
  near(rows[1].withWeight, r.minutes, 1e-9);
  // Consistent inputs: the with-weight curve passes through the estimate.
  const ok = { chem: 'lihv', cells: 2, mAh: 1100, amps: 5.5, massG: 120 };
  assert.strictEqual(M.estimate(ok).massInconsistent, false);
  near(M.capacityCurve(ok, [1100])[0].withWeight, M.estimate(ok).minutes, 1e-9);
});
