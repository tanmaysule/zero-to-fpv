'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./filming-your-flights.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, a + ' not within ' + tol + ' of ' + b);

test('air density: sea level, 3,500 m and 5,000 m match the dossier', () => {
  near(M.airDensity(0), 1.225, 0.001);
  near(M.airDensity(3500), 0.86, 0.01);
  near(M.airDensity(5000), 0.74, 0.01);
});

test('air density is clamped below 0 m and above 11 km, and NaN counts as sea level', () => {
  assert.strictEqual(M.airDensity(-500), M.airDensity(0));
  assert.strictEqual(M.airDensity(20000), M.airDensity(11000));
  assert.strictEqual(M.airDensity(NaN), M.airDensity(0));
});

test('tilt table: 0.65 kg quad, CdA 0.010, sea level (page table and fallback)', () => {
  const t = (v) => M.tiltDeg(v, 0.65, 0.010, 1.225);
  near(t(5), 1, 0.6); // 1.38: the only cell that needs more than 0.5
  near(t(10), 5, 0.5);
  near(t(15), 12, 0.5);
  near(t(20), 21, 0.5);
  near(t(30), 41, 0.5);
});

test('tilt table: higher drag and thin air change the answer', () => {
  near(M.tiltDeg(20, 0.65, 0.020, 1.225), 38, 0.5);
  near(M.tiltDeg(30, 0.65, 0.020, 1.225), 60, 0.5);
  near(M.tiltDeg(20, 0.65, 0.010, 0.86), 15, 0.5);
  near(M.tiltDeg(30, 0.65, 0.010, 0.86), 31, 0.5);
});

test('O4 Pro build example (0.22 kg, assumed CdA 0.006): about 10° at 10 m/s, 21° at 15 m/s (page fallback)', () => {
  near(M.tiltDeg(10, 0.22, 0.006, 1.225), 10, 0.5);
  near(M.tiltDeg(15, 0.22, 0.006, 1.225), 21, 0.5);
});

test('lean grows with the square of speed: doubling speed gives about 4x the lean at small angles', () => {
  const a = M.tiltDeg(3, 0.65, 0.010, 1.225), b = M.tiltDeg(6, 0.65, 0.010, 1.225);
  near(b / a, 4, 0.05);
});

test('lean rises with speed, falls with mass, and is lower in thin air at every speed', () => {
  let prev = 0;
  for (let v = 1; v <= 30; v++) {
    const t = M.tiltDeg(v, 0.65, 0.010, 1.225);
    assert.ok(t > prev, 'not increasing at ' + v);
    prev = t;
    assert.ok(M.tiltDeg(v, 0.9, 0.010, 1.225) < t, 'heavier should lean less at ' + v);
    assert.ok(M.tiltDeg(v, 0.65, 0.010, M.airDensity(3500)) < t, 'thin air should lean less at ' + v);
  }
});

test('tilt edge cases: zero, negative or missing inputs give 0, not NaN', () => {
  assert.strictEqual(M.tiltDeg(0, 0.65, 0.01, 1.225), 0);
  assert.strictEqual(M.tiltDeg(10, 0, 0.01, 1.225), 0);
  assert.strictEqual(M.tiltDeg(10, 0.65, NaN, 1.225), 0);
  assert.strictEqual(M.tiltDeg(10, 0.65, 0, 1.225), 0);
  assert.strictEqual(M.tiltDeg(10, 0.65, 0.01, NaN), 0);
  assert.strictEqual(M.tiltDeg(-5, 0.65, 0.01, 1.225), 0);
});

test('extreme inputs stay below 90° and are flagged above the 60° Angle limit', () => {
  const t = M.tiltDeg(30, 0.1, 0.03, 1.225);
  assert.ok(t < 90 && t > 80, String(t));
  assert.strictEqual(M.leanStatus(t).level, 'warn');
  assert.match(M.leanStatus(t).note, /Angle mode/);
  assert.strictEqual(M.leanStatus(60).level, null);
  assert.strictEqual(M.leanStatus(12).level, null);
  assert.strictEqual(M.ANGLE_LIMIT, 60);
});

test('horizon verdicts and the ±5° level band', () => {
  assert.strictEqual(M.horizon(12, 12, 90).verdict, 'level');
  assert.strictEqual(M.horizon(30, 12, 90).verdict, 'sky');
  assert.strictEqual(M.horizon(5, 25, 90).verdict, 'ground');
  near(M.horizon(12, 12, 90).y, 0.5, 1e-9);
  assert.strictEqual(M.horizon(17, 12, 90).verdict, 'level');
  assert.strictEqual(M.horizon(17.1, 12, 90).verdict, 'sky');
  assert.strictEqual(M.horizon(7, 12, 90).verdict, 'level');
  assert.strictEqual(M.horizon(6.9, 12, 90).verdict, 'ground');
});

test('horizon y is clamped, and bad input gives a centred, level horizon', () => {
  assert.strictEqual(M.horizon(50, 0, 0.5).y, 1.2);
  assert.strictEqual(M.horizon(0, 50, 0.5).y, -0.2);
  assert.deepStrictEqual(M.horizon(15, NaN, 90), { diff: 0, y: 0.5, verdict: 'level' });
  assert.deepStrictEqual(M.horizon(15, 10, 0), { diff: 0, y: 0.5, verdict: 'level' });
});

test('levelUptilt: each example starts matched (bug: presets used to start in a warning state)', () => {
  const presets = { buildA: { v: 10, m: 0.22, c: 0.006 }, cruise5: { v: 15, m: 0.65, c: 0.010 }, fast5: { v: 25, m: 0.65, c: 0.010 } };
  for (const k of Object.keys(presets)) {
    const x = presets[k];
    for (const alt of [0, 3500]) {
      const up = M.levelUptilt(x.v, x.m, x.c, alt, 60);
      const need = M.tiltDeg(x.v, x.m, x.c, M.airDensity(alt));
      assert.strictEqual(M.horizon(up, need, 90).verdict, 'level', k + ' at ' + alt + ' m');
    }
  }
  assert.strictEqual(M.levelUptilt(10, 0.22, 0.006, 0, 60), 10);
  assert.strictEqual(M.levelUptilt(30, 0.1, 0.025, 0, 60), 60); // clamped to the slider maximum
  assert.strictEqual(M.levelUptilt(0, 0.65, 0.01, 0, 60), 0);
});

test('matchPreset: the example label follows the numbers (bug: it kept showing a preset after edits)', () => {
  const presets = { buildA: { v: 10, m: 0.22, c: 0.006 }, fast5: { v: 25, m: 0.65, c: 0.010 } };
  assert.strictEqual(M.matchPreset(presets, 10, 0.22, 0.006), 'buildA');
  assert.strictEqual(M.matchPreset(presets, 25, 0.65, 0.01), 'fast5');
  assert.strictEqual(M.matchPreset(presets, 26, 0.65, 0.01), 'custom');
  assert.strictEqual(M.matchPreset(presets, 25, 0.66, 0.01), 'custom');
  assert.strictEqual(M.matchPreset(presets, 25, 0.65, 0.011), 'custom');
  assert.strictEqual(M.matchPreset(presets, 10, 0.22 + 1e-9, 0.006), 'buildA'); // float noise from sliders
});

test('kmh: 10 m/s is 36 km/h', () => {
  assert.strictEqual(M.kmh(10), 36);
  near(M.kmh(30), 108, 1e-9);
});

test('storage: 130 Mbps is 58.5 GB per hour; 220 Mbps about 99; a 128 GB card holds about 2 h of 4K60', () => {
  near(M.gbPerHour(130), 58.5, 0.01);
  near(M.gbPerHour(220), 99, 0.01);
  near(128 / M.gbPerHour(130), 2.19, 0.01);
});
