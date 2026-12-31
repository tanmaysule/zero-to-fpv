'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('./how-a-quad-flies.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= (tol || 0.01), `${a} is not within ${tol || 0.01} of ${b}`);

test('thrust needed to hold height grows as 1 / cos(tilt)', () => {
  near(m.thrustRatio(0), 1);
  near(m.thrustRatio(30), 1.155, 0.001);
  near(m.thrustRatio(45), 1.414, 0.001);
  near(m.thrustRatio(60), 2, 0.001);
  near(m.thrustRatio(75), 3.864, 0.002);
});

test('sideways acceleration at held height is g tan(tilt)', () => {
  near(m.sideAccel(0), 0);
  near(m.sideAccel(30), 5.66, 0.01);
  near(m.sideAccel(45), 9.81, 0.01);
  near(m.sideAccel(60), 16.99, 0.01);
});

test('largest tilt and sideways acceleration depend on thrust-to-weight', () => {
  near(m.maxTilt(2), 60, 0.01);
  near(m.maxTilt(8), 82.82, 0.01);
  near(m.maxSideAccel(2), 16.99, 0.01);
  near(m.maxSideAccel(8), 77.84, 0.05);
  assert.equal(m.maxTilt(1), 0);
  assert.equal(m.maxSideAccel(0.5), 0);
});

test('maxSideAccel agrees with sideAccel at maxTilt', () => {
  for (const twr of [1.5, 2, 5, 8, 12]) near(m.sideAccel(m.maxTilt(twr)), m.maxSideAccel(twr), 1e-6 * m.maxSideAccel(twr) + 1e-6);
});

test('hover share and throttle share (linear estimate)', () => {
  near(m.hoverShare(5), 0.2, 1e-9);
  near(m.hoverShare(2), 0.5, 1e-9);
  near(m.throttleShare(2, 60), 1, 1e-9);
  assert.equal(m.canHoldHeight(2, 59), true);
  assert.equal(m.canHoldHeight(2, 61), false);
  assert.equal(m.canHoldHeight(8, 82), true);
});

test('climb acceleration and time to speed', () => {
  near(m.climbAccel(5), 39.24, 0.01);
  assert.equal(m.climbAccel(0.8), 0);
  near(m.timeToSpeed(10, 5), 2, 1e-9);
  assert.equal(m.timeToSpeed(10, 0), Infinity);
});

test('twrFrom and bands', () => {
  near(m.twrFrom(650, 875, 4), 5.38, 0.01);
  near(m.twrFrom(600, 1000), 6.67, 0.01);
  assert.equal(m.band(1.5), 'weak');
  assert.equal(m.band(3), 'cinematic');
  assert.equal(m.band(4.5), 'between');
  assert.equal(m.band(6), 'freestyle');
  assert.equal(m.band(12), 'racing');
});

// v2 (27 Nov 2026): one test per fixed widget defect, plus the missing edge cases from the widget review.

test('fix: thrust arrow and label stay on a 310 px canvas at every tilt (was clipped from about 67°)', () => {
  const w = 310, h = 210, cx = w / 2;
  for (const twr of [1.5, 5, 8, 14]) {
    for (let tilt = 0; tilt <= 85; tilt += 1) {
      const f = m.arrowFit(w, h, m.thrustRatio(tilt), tilt);
      const th = tilt * Math.PI / 180;
      const tipX = cx + Math.sin(th) * f.T, tipY = h * 0.52 - Math.cos(th) * f.T;
      assert.ok(tipX <= w - 52 + 1e-6, `tip x ${tipX} off canvas at ${tilt}°`);
      assert.ok(tipY >= 18 - 1e-6, `tip y ${tipY} off canvas at ${tilt}°`);
      assert.ok(f.k > 0 && f.k <= 1);
      near(f.T, Math.min(m.thrustRatio(tilt), 6) * f.unit, 1e-9);   // thrust and weight share one scale
    }
  }
  const level = m.arrowFit(310, 210, 1, 0);
  assert.equal(level.k, 1);                                        // no shrinking when it already fits
  assert.ok(m.arrowFit(310, 210, m.thrustRatio(85), 85).k < 1);    // 85° must shrink
});

test('fix: impossible throttle shares never read 100% (round up past 100)', () => {
  assert.equal(m.throttlePct(1.0165), 102);
  assert.equal(m.throttlePct(1.001), 101);
  assert.equal(m.throttlePct(1.004), 101);
  assert.equal(m.throttlePct(1), 100);
  assert.equal(m.throttlePct(1 + 1e-12), 100);                   // same tolerance as canHoldHeight
  assert.equal(m.throttlePct(0.234), 23);
  assert.equal(m.throttlePct(0.996), 100);
  assert.equal(m.throttlePct(Infinity), Infinity);
  for (const twr of [1.5, 2, 5, 12, 14]) {
    for (let tilt = 0; tilt <= 85; tilt++) {
      const s = m.throttleShare(twr, tilt);
      if (!m.canHoldHeight(twr, tilt)) assert.ok(m.throttlePct(s) > 100, `${twr} at ${tilt}°`);
      else assert.ok(m.throttlePct(s) <= 100);
    }
  }
});

test('fix: time-to-speed text is capped in words and says when there is no push', () => {
  assert.equal(m.timeToSpeedText(m.timeToSpeed(10, m.sideAccel(85))), 'under half a second');
  assert.equal(m.timeToSpeedText(0.49), 'under half a second');
  assert.equal(m.timeToSpeedText(m.timeToSpeed(10, m.sideAccel(30))), 'about 1.8 s');
  assert.equal(m.timeToSpeedText(m.timeToSpeed(10, 0)), 'never (no sideways push)');
});

test('fix: feel band text exists for every band, boundaries exact', () => {
  assert.equal(m.band(1.99), 'weak');
  assert.equal(m.band(2), 'cinematic');
  assert.equal(m.band(3.99), 'cinematic');
  assert.equal(m.band(4), 'between');
  assert.equal(m.band(5), 'freestyle');
  assert.equal(m.band(9.99), 'freestyle');
  assert.equal(m.band(10), 'racing');
  assert.equal(m.band(14), 'racing');
  for (const t of [1.5, 3, 4.5, 6, 12]) {
    const b = m.bandText(t);
    assert.equal(b.length, 2);
    assert.ok(b[0] && b[1]);
  }
});

test('throttle share at 85° and its steady rise with tilt', () => {
  near(m.throttleShare(1, 85), 11.474, 0.001);
  near(m.throttleShare(5, 85), 11.474 / 5, 0.001);
  for (const twr of [2, 5, 14]) {
    let prev = -1;
    for (let tilt = 0; tilt <= 85; tilt++) {
      const s = m.throttleShare(twr, tilt);
      assert.ok(s > prev, `not rising at ${tilt}°`);
      prev = s;
    }
  }
});

test('domain edges: no thrust, no weight, 90° tilt, default motor count', () => {
  assert.equal(m.hoverShare(0), Infinity);
  assert.equal(m.hoverShare(-1), Infinity);
  assert.equal(m.throttleShare(0, 30), Infinity);
  assert.equal(m.twrFrom(0, 1000, 4), Infinity);
  near(m.twrFrom(600, 1000, 0), 6.67, 0.01);                      // 0 motors falls back to 4
  assert.ok(m.thrustRatio(90) > 1e15);
  assert.equal(m.canHoldHeight(14, 90), false);
  assert.equal(m.canHoldHeight(14, 85), true);
});
