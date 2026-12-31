'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('./brains-and-flight-modes.model.js');

const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, a + ' vs ' + b);

test('Betaflight factory Actual rates match the dossier table', () => {
  near(M.actualRate(0.1, 70, 670, 0), 13, 0.6);
  near(M.actualRate(0.5, 70, 670, 0), 185, 0.01);
  near(M.actualRate(0.75, 70, 670, 0), 390, 0.6);
  assert.equal(Math.round(M.actualRate(1, 70, 670, 0)), 670);
});

test('the "Rates in numbers" table on the page matches the formula (25%, 50%, 100%)', () => {
  const rows = [[70, 670, 0, [55, 185, 670]], [100, 600, 0.4, [44, 128, 600]], [80, 600, 0.6, [33, 97, 600]]];
  for (const [cs, max, expo, want] of rows) {
    assert.deepEqual([0.25, 0.5, 1].map((x) => Math.round(M.actualRate(x, cs, max, expo))), want);
  }
});

test('expo never changes the full-stick rate and is symmetric', () => {
  for (const e of [0, 0.4, 1]) near(M.actualRate(1, 100, 600, e), 600, 1e-9);
  near(M.actualRate(-0.5, 70, 670, 0.3), -M.actualRate(0.5, 70, 670, 0.3), 1e-9);
  assert.equal(M.actualRate(0, 70, 670, 0.5), 0);
});

test('roll time is 360 / max rate', () => {
  near(M.rollTime(670), 0.537, 0.001);
  near(M.rollTime(600), 0.6, 1e-9);
});

test('acro keeps accelerating: 30 degrees gives about 5.7 m/s^2', () => {
  const p = { tiltDeg: 30, speed: 0, wind: 0, gpsOk: true };
  near(M.acroDistance(p, 2), 0.5 * 9.81 * Math.tan(Math.PI / 6) * 4, 1e-9);
  assert.ok(M.acroDistance(p, 4) > 3.9 * M.acroDistance(p, 2));
});

// Bug fix (widget review 1, teaching review 2): wind had no effect on Acro.
test('wind moves Acro too: at 0 degrees tilt Acro and Angle are the same line', () => {
  const p = { tiltDeg: 0, speed: 4, wind: 4, gpsOk: true };
  near(M.acroDistance(p, 6), 24, 1e-9);
  for (const q of [{ tiltDeg: 0, speed: 0, wind: 8 }, { tiltDeg: 0, speed: 12, wind: 3 }]) {
    for (const t of [0, 1, 3, 6]) near(M.acroDistance(q, t), M.angleDistance(q, t), 1e-9);
  }
  assert.ok(M.acroDistance({ tiltDeg: 0, speed: 0, wind: 8 }, 6) > 30); // was 0 m before the fix
});

// Bug fix (widget review 2): no drag or speed cap gave 266 km/h.
test('acro speed is capped at VMAX, so tilt 45 and speed 15 stay plausible', () => {
  const p = { tiltDeg: 45, speed: 15, wind: 8 };
  const d = M.acroDistance(p, 6);
  assert.ok(d <= M.VMAX * 6 + 1e-6, 'never faster than VMAX on average');
  const v = (M.acroDistance(p, 6) - M.acroDistance(p, 5.9)) / 0.1;
  near(v, M.VMAX, 0.5);
});

// Bug fix (widget review 3, fact review 16): the no-JS fallback numbers must match the model.
test('numbers quoted in the no-JS fallback', () => {
  assert.equal(Math.round(M.acroDistance({ tiltDeg: 30, speed: 0, wind: 0 }, 6) / 10) * 10, 100);
  const def = { tiltDeg: 30, speed: 5, wind: 4, gpsOk: true };
  assert.equal(Math.round(M.acroDistance(def, 6) / 10) * 10, 120);
  assert.equal(Math.round(M.angleDistance(def, 6)), 25);
  assert.equal(M.holdDistance(def, 6), 2);
});

test('angle in still air coasts a finite distance (speed x tau)', () => {
  const p = { tiltDeg: 0, speed: 8, wind: 0, gpsOk: true };
  near(M.angleDistance(p, 60), 8 * M.TAU, 1e-6);
  assert.equal(M.angleDistance(p, 0), 0);
});

test('angle in wind ends up drifting at wind speed (about 4 m/s over 10 s)', () => {
  const p = { tiltDeg: 0, speed: 0, wind: 4, gpsOk: true };
  const d = M.angleDistance(p, 10) - M.angleDistance(p, 9);
  near(d, 4, 0.05);
});

test('position hold stays within its radius; GPS lost falls back to angle', () => {
  const p = { tiltDeg: 30, speed: 8, wind: 4, gpsOk: true };
  assert.ok(M.holdDistance(p, 8) <= M.HOLD_RADIUS);
  const lost = Object.assign({}, p, { gpsOk: false });
  assert.equal(M.holdDistance(lost, 8), M.angleDistance(lost, 8));
});

test('position hold equals Angle below its radius, and 0 when nothing moves', () => {
  const p = { tiltDeg: 0, speed: 1, wind: 0, gpsOk: true };
  near(M.holdDistance(p, 6), M.angleDistance(p, 6), 1e-12);
  assert.equal(M.holdDistance({ tiltDeg: 0, speed: 0, wind: 0, gpsOk: true }, 6), 0);
});

// Bug fix (widget review 6): a quad released at 15 m/s was shown stopping inside 2 m.
test('position hold gives up (behaves like Angle) if it cannot stop within 10 m', () => {
  const fast = { tiltDeg: 0, speed: 15, wind: 0, gpsOk: true };
  assert.ok(M.holdGivesUp(fast));
  assert.equal(M.holdDistance(fast, 6), M.angleDistance(fast, 6));
  assert.ok(!M.holdGivesUp({ speed: 5, gpsOk: true }));
});

// Bug fix (widget review 7): NaN or negative input rendered as "NaN m".
test('bad input is cleaned: no NaN, tilt clamped to 80, negative time is 0', () => {
  assert.equal(M.acroDistance({ tiltDeg: 90, speed: 0, wind: 0 }, 1), M.acroDistance({ tiltDeg: 80, speed: 0, wind: 0 }, 1));
  for (const f of [M.acroDistance, M.angleDistance, M.holdDistance]) {
    assert.ok(Number.isFinite(f({ tiltDeg: NaN, speed: undefined, wind: 'x' }, 3)));
    assert.equal(f({ tiltDeg: 30, speed: 5, wind: 4 }, -2), 0);
  }
});

test('every series is non-decreasing (distance never shrinks)', () => {
  for (const p of [{ tiltDeg: 30, speed: 5, wind: 4, gpsOk: true }, { tiltDeg: 45, speed: 15, wind: 8, gpsOk: false },
    { tiltDeg: 0, speed: 15, wind: 0, gpsOk: true }, { tiltDeg: 5, speed: 0, wind: 0, gpsOk: true }]) {
    const s = M.series(p, 6, 24);
    for (const k of ['acro', 'angle', 'hold']) {
      for (let i = 1; i < s[k].length; i++) assert.ok(s[k][i][1] >= s[k][i - 1][1] - 1e-9, k + ' at ' + i);
    }
  }
});

test('series has steps+1 points per mode', () => {
  const s = M.series({ tiltDeg: 20, speed: 3, wind: 2, gpsOk: true }, 8, 16);
  assert.equal(s.acro.length, 17);
  assert.equal(s.hold[0][0], 0);
  assert.equal(s.hold[16][0], 8);
});

// Bug fix (widget review 4, 5): notes were driven by distance, not by cause.
test('readout notes follow the cause', () => {
  let n = M.notes({ tiltDeg: 0, speed: 15, wind: 8, gpsOk: false }, 6);
  assert.match(n.acro.text, /No tilt/);
  assert.doesNotMatch(n.acro.text, /accelerating/);
  n = M.notes({ tiltDeg: 5, speed: 0, wind: 0, gpsOk: true }, 6);
  assert.match(n.acro.text, /creeps away/);
  assert.match(n.angle.text, /stays put/);
  n = M.notes({ tiltDeg: 30, speed: 5, wind: 0, gpsOk: true }, 6);
  assert.match(n.angle.text, /coasts to a stop/);
  assert.doesNotMatch(n.angle.text, /wind/);
  n = M.notes({ tiltDeg: 30, speed: 5, wind: 4, gpsOk: true }, 6);
  assert.match(n.angle.text, /wind/);
  assert.equal(n.acro.level, 'bad');
  assert.equal(n.hold.level, 'good');
  n = M.notes({ tiltDeg: 0, speed: 15, wind: 0, gpsOk: true }, 6);
  assert.match(n.hold.text, /10 m/);
});
