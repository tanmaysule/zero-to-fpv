'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./scenic-flying.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, a + ' not within ' + tol + ' of ' + b);

test('standard-atmosphere density matches the dossier table', () => {
  near(M.density(0), 1.225, 0.002);
  near(M.density(2000), 1.007, 0.005);
  near(M.density(3500), 0.863, 0.005);
  near(M.density(4500), 0.777, 0.005);
  near(M.density(5500), 0.697, 0.005);
});

test('hover power and flight time factors at 2,000 / 3,500 / 4,500 / 5,500 m', () => {
  near((M.hoverPowerFactor(M.sigma(2000)) - 1) * 100, 10, 1);
  near((M.hoverPowerFactor(M.sigma(3500)) - 1) * 100, 19, 1);
  near((M.hoverPowerFactor(M.sigma(4500)) - 1) * 100, 26, 1);
  near((M.hoverPowerFactor(M.sigma(5500)) - 1) * 100, 33, 1);
  near(M.flightTimeFactor(M.sigma(3500)), 0.84, 0.01);
});

test('45 C at sea level is about 1,000 m of density altitude', () => {
  near(M.density(0, 45), 1.11, 0.005);
  near(M.densityAltitude(0, 45), 1000, 100);
  near(M.densityAltitude(200, 45), 1260, 100);
});

test('a standard day has density altitude equal to its height', () => {
  near(M.densityAltitude(3500), 3500, 1);
});

test('hot afternoon at altitude is thinner than a standard day', () => {
  assert.ok(M.densityAltitude(3500, 25) > 4400);
  assert.ok(M.sigma(3500, 25) < M.sigma(3500));
});

test('estimate: flight time shrinks, ceiling flag works, spare thrust shrinks', () => {
  const sea = M.estimate({ elevation: 0, tempC: 15, baseMinutes: 20, tw: 4, ceiling: 2000 });
  const high = M.estimate({ elevation: 3500, tempC: -8, baseMinutes: 20, tw: 4, ceiling: 2000 });
  near(sea.minutes, 20, 0.1);
  assert.ok(high.minutes < 17.5 && high.minutes > 16);
  assert.strictEqual(sea.overRating, false);
  assert.strictEqual(high.overRating, true);
  assert.ok(high.spareShare < sea.spareShare);
  near(sea.hoverShare, 0.25, 0.001);
});

test('no rating means never over rating', () => {
  assert.strictEqual(M.estimate({ elevation: 5500, tempC: 0, baseMinutes: 5, tw: 8, ceiling: null }).overRating, false);
});

test('pack energy: 4S 1500 mAh LiPo and 6S 1300 mAh LiPo', () => {
  near(M.packWh(4, 1500, 3.7), 22.2, 0.05);
  near(M.packWh(6, 1300, 3.7), 28.9, 0.05);
  near(M.packWh(1, 1300, 3.7), 4.8, 0.05);
});

test('energy bands', () => {
  assert.strictEqual(M.whBand(100), 'free');
  assert.strictEqual(M.whBand(100.1), 'approval');
  assert.strictEqual(M.whBand(160), 'approval');
  assert.strictEqual(M.whBand(173), 'no');
});

test('trip check counts packs against the two-spare screening rule', () => {
  const r = M.tripCheck(6, 1300, 3.7, 5);
  assert.strictEqual(r.overCount, true);
  assert.strictEqual(r.extraPacks, 3);
  assert.strictEqual(M.tripCheck(4, 1500, 3.7, 2).overCount, false);
});

/* ---- v2 (27 Nov 2026): one test per bug fixed from the widget review ---- */

test('finding 2: density altitude is not clamped at -1,000 m in cold dense air', () => {
  // The review suggested about -1,800 m; the ISA sum gives about -1,370 m (rho = 1.394 kg/m3). v1 returned -1,000.
  near(M.densityAltitude(0, -20), -1370, 50);
  assert.ok(M.densityAltitude(0, -20) > -3000);
});

test('finding 1: cold air gives a negative power change and a longer flight, labelled correctly', () => {
  const r = M.estimate({ elevation: 0, tempC: -20, baseMinutes: 15, tw: 4, ceiling: null });
  assert.ok(r.powerGainPct < 0);
  assert.ok(r.minutesLostPct < 0);
  assert.ok(r.minutes > 15);
  assert.strictEqual(r.heatAdds, false);
  assert.strictEqual(M.powerLabel(r.powerGainPct), '−' + Math.abs(Math.round(r.powerGainPct)));
  assert.ok(!M.powerLabel(r.powerGainPct).includes('+'));
  assert.match(M.timeNote(r.minutesLostPct), /longer/);
  assert.strictEqual(M.powerLabel(19.4), '+19');
  assert.strictEqual(M.powerLabel(-0.3), '0');
  assert.match(M.timeNote(16), /^16% shorter/);
});

test('finding 2 note: heat adds only when density altitude is above the real height', () => {
  assert.strictEqual(M.estimate({ elevation: 3500, tempC: 25, baseMinutes: 6, tw: 4, ceiling: null }).heatAdds, true);
  assert.strictEqual(M.estimate({ elevation: 4500, tempC: -20, baseMinutes: 6, tw: 4, ceiling: null }).heatAdds, false);
});

test('finding 3: a moved slider no longer matches the example place', () => {
  const PLACES = { plains: { h: 200, t: 42 }, ladakh: { h: 3500, t: 25 } };
  assert.strictEqual(M.matchPlace(PLACES, 3500, 25), 'ladakh');
  assert.strictEqual(M.matchPlace(PLACES, 3550, 25), 'custom');
  assert.strictEqual(M.matchPlace(PLACES, 200, 41), 'custom');
});

test('finding 6: exactly at the rated ceiling reads "at", not "inside"', () => {
  assert.strictEqual(M.ratingStatus(2000, 2000), 'at');
  assert.strictEqual(M.ratingStatus(1950, 2000), 'under');
  assert.strictEqual(M.ratingStatus(2050, 2000), 'over');
  assert.strictEqual(M.ratingStatus(5000, null), 'none');
  assert.strictEqual(M.estimate({ elevation: 2000, tempC: 2, baseMinutes: 6, tw: 4, ceiling: 2000 }).overRating, false);
});

test('finding 7: a pack over 160 Wh makes the spare count not applicable', () => {
  const r = M.tripCheck(6, 8000, M.CHEM.lipo, 2);
  assert.strictEqual(r.band, 'no');
  assert.strictEqual(r.countStatus, 'banned');
  assert.strictEqual(M.tripCheck(4, 680, M.CHEM.lihv, 4).countStatus, 'over');
  assert.strictEqual(M.tripCheck(4, 680, M.CHEM.lihv, 2).countStatus, 'ok');
});

test('finding 8: extra coverage (thrust share, curve, one pack, LiHV and Build A pack)', () => {
  const hot = M.estimate({ elevation: 5500, tempC: 48, baseMinutes: 6, tw: 1.5, ceiling: null });
  assert.ok(hot.hoverShare < 1 && hot.hoverShare > 0.99);
  const curve = M.timeCurve(5500, 250);
  assert.strictEqual(curve.length, 23);
  assert.strictEqual(curve[0][0], 0);
  near(curve[0][1], 1, 0.0001);
  assert.strictEqual(curve[22][0], 5500);
  assert.strictEqual(M.tripCheck(4, 1500, 3.7, 1).extraPacks, 0);
  near(M.packWh(6, 1300, M.CHEM.lihv), 30.0, 0.05);
  near(M.packWh(4, 680, M.CHEM.lihv), 10.5, 0.05);
  near(M.stdTempC(2000), 2, 0.01);
});

test('quiz check: a 15 C hill station at 2,000 m is thinner than 45 C plains at 200 m', () => {
  near(M.densityAltitude(2000, 15), 2450, 60);
  near(M.densityAltitude(200, 45), 1260, 60);
  assert.ok(M.hoverPowerFactor(M.sigma(2000, 15)) > M.hoverPowerFactor(M.sigma(200, 45)));
});
