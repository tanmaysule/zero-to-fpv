'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('./link-budget.model.js');

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} expected ${b} +/- ${tol}, got ${a}`);

test('dBm conversions (dossier K1)', () => {
  near(M.dbm(1), 0, 1e-9);
  near(M.dbm(100), 20, 1e-9);
  near(M.dbm(25), 14.0, 0.05);
  near(M.dbm(200), 23.0, 0.05);
  near(M.dbm(1000), 30, 1e-9);
});

test('6 dB doubles range, 3 dB gives 1.41x (K3, K4)', () => {
  near(M.rangeRatio(6), 2, 0.02);
  near(M.rangeRatio(3), 1.41, 0.01);
  near(M.rangeRatio(20), 10, 1e-9);
  near(M.rangeRatio(M.dbm(400) - M.dbm(200)), 1.41, 0.01, 'doubling power');
  near(M.rangeRatio(M.dbm(100) - M.dbm(25)), 2, 0.02, '4x power');
});

test('free-space path loss matches Table B', () => {
  near(M.fspl(5800, 0.1), 87.7, 0.1);
  near(M.fspl(2400, 1), 100.0, 0.1);
  near(M.fspl(868, 5), 105.2, 0.1);
  near(M.fspl(5800, 5), 121.7, 0.1);
});

test('5.8 GHz loses 7.7 dB versus 2.4 GHz (K6)', () => {
  near(M.fspl(5800, 2) - M.fspl(2400, 2), 7.7, 0.05);
});

test('Fresnel radius matches Table C', () => {
  near(M.fresnelRadius(5800, 500, 500), 3.6, 0.05);
  near(M.fresnelRadius(2400, 500, 500), 5.6, 0.05);
  near(M.fresnelRadius(868, 2500, 2500), 20.8, 0.1);
});

test('knife-edge loss: clear below 60% Fresnel, 6 dB grazing, 19-25 dB at 5-10 m (K9, Table D)', () => {
  const r1 = M.fresnelRadius(5800, 500, 500);
  assert.equal(M.knifeEdgeLoss(-0.6 * r1, 500, 500, 5800), 0, '60% clearance is exactly clear');
  near(M.knifeEdgeLoss(0, 500, 500, 5800), 6, 0.2, 'grazing');
  const five = M.knifeEdgeLoss(5, 500, 500, 5800);
  const ten = M.knifeEdgeLoss(10, 500, 500, 5800);
  assert.ok(five > 18 && five < 21, 'five metres: ' + five);
  assert.ok(ten > 23 && ten < 26, 'ten metres: ' + ten);
  assert.ok(ten > five, 'deeper means more loss');
});

// Bug fix (widget review finding 4): the old cut-off at v = -0.7 made the loss jump from about 0.5 dB to 0.
test('knife-edge loss has no jump at its cut-off (v = -0.78)', () => {
  // h that gives a chosen v at the middle of a 1 km, 5.8 GHz path: v = h * sqrt(2(d1+d2)/(lambda d1 d2)).
  const k = Math.sqrt(2 * 1000 / ((300 / 5800) * 500 * 500));
  const at = (v) => M.knifeEdgeLoss(v / k, 500, 500, 5800);
  assert.equal(at(-0.8), 0);
  assert.ok(at(-0.77) < 0.1, 'just inside the cut-off: ' + at(-0.77));
  assert.ok(at(-0.69) < 0.7 && at(-0.69) > 0.4, 'old cut-off point now on a smooth curve: ' + at(-0.69));
  let prev = 0;
  for (let v = -0.9; v <= 1; v += 0.01) { const l = at(v); assert.ok(l >= prev - 1e-9, 'monotonic at v=' + v.toFixed(2)); assert.ok(l - prev < 0.3, 'no jump at v=' + v.toFixed(2)); prev = l; }
});

test('received power drops 6 dB per doubling of distance', () => {
  const p = { powerMw: 100, fMHz: 2400, gainDb: 4, extraLossDb: 0, ridgeH: -50 };
  near(M.receivedDbm(p, 500) - M.receivedDbm(p, 1000), 6.02, 0.05);
});

test('worked example in the text: 1 km, 2.4 GHz, 100 mW, 4 dB gain', () => {
  const p = { powerMw: 100, fMHz: 2400, gainDb: 4, extraLossDb: 0, ridgeH: -20 };
  near(M.receivedDbm(p, 1000), -76, 0.1, 'open air');
  const ridge = M.receivedDbm(Object.assign({}, p, { ridgeH: 10 }), 1000);
  near(ridge, -97, 0.5, 'ridge 10 m above the line');
  assert.equal(M.zone(ridge - -108), 'amber');
  const video = M.receivedDbm({ powerMw: 25, fMHz: 5800, gainDb: 4, ridgeH: -20 }, 1000);
  near(video, -89.7, 0.1, '25 mW video at its edge');
});

test('a ridge only subtracts; obstacle height is monotonic', () => {
  const base = { powerMw: 100, fMHz: 5800, gainDb: 0, extraLossDb: 0 };
  const clear = M.receivedDbm(Object.assign({ ridgeH: -30 }, base), 1000);
  const graze = M.receivedDbm(Object.assign({ ridgeH: 0 }, base), 1000);
  const deep = M.receivedDbm(Object.assign({ ridgeH: 10 }, base), 1000);
  assert.ok(clear > graze && graze > deep);
});

test('no ridge (undefined or null) equals a ridge far below the path', () => {
  const base = { powerMw: 100, fMHz: 2400, gainDb: 4, extraLossDb: 0 };
  const none = M.receivedDbm(base, 1500);
  near(M.receivedDbm(Object.assign({ ridgeH: null }, base), 1500), none, 1e-9);
  near(M.receivedDbm(Object.assign({ ridgeH: -1000 }, base), 1500), none, 1e-9);
});

// Bug fix (widget review finding 5): distance 0 with a ridge used to divide by zero (NaN).
test('received power is finite at distance 0 with a ridge', () => {
  assert.ok(isFinite(M.receivedDbm({ powerMw: 100, fMHz: 2400, ridgeH: 5 }, 0)));
  assert.ok(isFinite(M.receivedDbm({ powerMw: 100, fMHz: 2400, ridgeH: -5 }, 0)));
});

test('free-space range: 4x power doubles range; the range formula inverts the budget', () => {
  const a = { powerMw: 25, fMHz: 2400, gainDb: 0, extraLossDb: 0 };
  const b = Object.assign({}, a, { powerMw: 100 });
  near(M.freeSpaceRangeM(b, -108, 10) / M.freeSpaceRangeM(a, -108, 10), 2, 0.02);
  const d = M.freeSpaceRangeM(a, -108, 10);
  near(M.receivedDbm(Object.assign({ ridgeH: -1000 }, a), d), -98, 0.05);
});

test('free-space range: gain and losses move it the dB way', () => {
  const a = { powerMw: 100, fMHz: 2400, gainDb: 4, extraLossDb: 0 };
  const base = M.freeSpaceRangeM(a, -108, 10);
  near(base, 12525, 125, 'dossier worked example, about 12.5 km');
  near(M.freeSpaceRangeM(Object.assign({}, a, { gainDb: 10 }), -108, 10) / base, 2, 0.01, '+6 dB doubles');
  near(base / M.freeSpaceRangeM(Object.assign({}, a, { extraLossDb: 15 }), -108, 10), 5.62, 0.02, 'body costs 5.6x');
});

test('zones follow the turn-back rule: limit + 15 dB start back, + 10 dB turn now', () => {
  assert.equal(M.zone(20), 'green');
  assert.equal(M.zone(15), 'green');
  assert.equal(M.zone(14.99), 'amber');
  assert.equal(M.zone(12), 'amber');
  assert.equal(M.zone(10), 'amber');
  assert.equal(M.zone(9.9), 'red');
  assert.equal(M.zone(0), 'red');
  assert.equal(M.zone(-0.1), 'lost');
});

// Bug fix (widget review finding 10): -0.4 dB used to print as "0" next to "link lost".
test('shown margin never contradicts the zone colour', () => {
  for (let m = -5; m <= 25; m += 0.1) {
    const s = M.marginShown(m), z = M.zone(m);
    assert.equal(M.zone(s), z, 'margin ' + m.toFixed(1) + ' shows ' + s);
  }
  assert.equal(M.marginShown(-0.4), -1);
  assert.equal(M.marginShown(14.7), 14);
});

// Bug fix (widget review finding 1, teaching review 5): the range readout printed "12,525 m" and "1,84,748 m".
test('range readout: km above 1 km, refuses a number beyond 5 km', () => {
  assert.equal(M.rangeText(12525).text, 'more than 5 km');
  assert.match(M.rangeText(184748).note, /never plan/);
  assert.equal(M.rangeText(4321).text, '4.3 km');
  assert.equal(M.rangeText(327).text, '327 m');
  assert.equal(M.rangeText(Infinity).text, '–');
});

// Bug fix (widget review finding 9): "Edging in: 0.0 dB lost".
test('Fresnel readout wording', () => {
  assert.equal(M.fresnelText(80, -10, 0).text, 'Clear of the zone');
  assert.equal(M.fresnelText(57, -3, 0.02).text, 'Touching the zone: under 1 dB lost');
  assert.equal(M.fresnelText(20, -1, 4.24).text, 'Edging in: 4.2 dB lost');
  assert.equal(M.fresnelText(-50, 5, 19.6).text, 'In the way: 20 dB lost');
});

// Widget review finding 3: video zones are a teaching rule, not a spec.
test('video zone messages carry the caveat; control ones do not', () => {
  assert.match(M.zoneMessage('red', 'video58'), /teaching rule/);
  assert.doesNotMatch(M.zoneMessage('red', 'elrs250'), /teaching rule/);
});

// Fact review finding 14, CF-16 and CF-17: 900 MHz and video above 25 mW are not lawful in India.
test('legal notes follow CF-16 and CF-17', () => {
  assert.match(M.LINKS.elrs900.name, /not lawful in India/);
  assert.match(M.legalNote('elrs900', 100), /not lawful/);
  assert.equal(M.legalNote('video58', 25), '');
  assert.match(M.legalNote('video58', 100), /not lawful for video/);
  assert.equal(M.legalNote('elrs250', 250), '');
  assert.match(M.legalNote('elrs250', 1000), /recommend 250 mW/);
});

// Widget review finding 6e: the link table must agree with the page's turn-back table (ELRS Signal Health).
test('link limits match the chapter table', () => {
  assert.equal(M.LINKS.elrs500.sens, -105);
  assert.equal(M.LINKS.elrs250.sens, -108);
  assert.equal(M.LINKS.elrs150.sens, -112);
  assert.equal(M.LINKS.elrs900.sens, -123);
  assert.equal(M.LINKS.video58.power, 25, 'video defaults to the Indian 25 mW limit');
  Object.keys(M.LINKS).forEach((k) => { assert.ok(M.LINKS[k].power <= 100, k + ' default power'); });
});
