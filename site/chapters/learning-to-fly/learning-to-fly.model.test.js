'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('./learning-to-fly.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= (tol || 0.01), `${a} is not within ${tol || 0.01} of ${b}`);
const steady = { simHoursPerWeek: 2.5, realSessionsPerWeek: 1, packsPerSession: 8, startMonth: 11 }; // start in December
const get = (rows, id) => rows.find((r) => r.id === id).weeks;

test('season factor follows the Indian calendar assumption', () => {
  assert.equal(m.seasonFactor(11), 1); // Dec
  assert.equal(m.seasonFactor(0), 1);  // Jan
  assert.equal(m.seasonFactor(1), 1);  // Feb
  assert.equal(m.seasonFactor(2), 0.6); // Mar
  assert.equal(m.seasonFactor(4), 0.6); // May
  assert.equal(m.seasonFactor(5), 0.3); // Jun
  assert.equal(m.seasonFactor(8), 0.3); // Sep
  assert.equal(m.seasonFactor(9), 1);  // Oct
  assert.equal(m.seasonFactor(12), 1); // wraps to Jan
});

test('first real flight waits only for simulator hours: 5 h and 20 h at 2.5 h/week', () => {
  assert.equal(get(m.plan(steady, 0), 'ready'), 2);
  assert.equal(get(m.plan(steady, 1), 'ready'), 8);
});

test('real circuits need both simulator hours and packs (easy case, steady plan)', () => {
  // sim gate 5 h reached in week 2; packs 8/week from week 2: 8, 16, 24, 32 -> 25 packs in week 5; sim 10 h reached in week 4
  assert.equal(get(m.plan(steady, 0), 'circuits'), 5);
});

test('milestones come in order and slow scenario is never faster', () => {
  const easy = m.plan(steady, 0), hard = m.plan(steady, 1);
  for (let i = 0; i < easy.length; i++) {
    assert.ok(easy[i].weeks !== null && hard[i].weeks !== null);
    assert.ok(hard[i].weeks >= easy[i].weeks);
    if (i > 0) assert.ok(easy[i].weeks >= easy[i - 1].weeks);
  }
});

test('monsoon start slows real flying down', () => {
  const dec = get(m.plan(Object.assign({}, steady, { startMonth: 11 }), 1), 'line');
  const jun = get(m.plan(Object.assign({}, steady, { startMonth: 5 }), 1), 'line');
  assert.ok(jun > dec, `June start (${jun}) should take longer than December start (${dec})`);
});

test('no real sessions means no real milestones', () => {
  const rows = m.plan({ simHoursPerWeek: 2.5, realSessionsPerWeek: 0, packsPerSession: 8, startMonth: 0 }, 0);
  assert.equal(get(rows, 'ready'), 2);
  assert.equal(get(rows, 'circuits'), null);
  assert.equal(get(rows, 'scenic'), null);
});

test('no simulator time means nothing is reached', () => {
  const rows = m.plan({ simHoursPerWeek: 0, realSessionsPerWeek: 2, packsPerSession: 8, startMonth: 0 }, 0);
  assert.ok(rows.every((r) => r.weeks === null));
});

test('date labels and durations', () => {
  assert.equal(m.dateLabel(2026, 11, 0), 'Dec 2026');
  assert.equal(m.dateLabel(2026, 11, 8), 'Jan 2027'); // 8 weeks = 56 days after 1 Dec = 26 Jan
  assert.equal(m.duration(1), '1 week');
  assert.equal(m.duration(6), '6 weeks');
  assert.equal(m.duration(26), 'about 6 months');
  assert.equal(m.duration(null), 'more than 5 years');
  assert.equal(m.duration(130), 'about 2.5 years');
});

test('static-number helpers match the chapter prose', () => {
  near(m.frameTimeMs(30), 33.3, 0.05);
  near(m.frameTimeMs(60), 16.7, 0.05);
  near(m.frameTimeMs(120), 8.3, 0.05);
  near(m.turnDiameter(2, 30), 1.41, 0.01);
  near(m.turnDiameter(3, 30), 3.18, 0.01);
  near(m.turnDiameter(15, 45), 45.9, 0.1);
  near(m.impactJoules(120, 5), 1.5, 0.001);   // Aquila20 kit at 5 m/s (same figure as Day one)
  near(m.impactJoules(650, 30), 292.5, 0.1);  // 5-inch at 30 m/s
});

// v2 bug fix (widget review L1): the helpers divided by zero or returned garbage at the edges.
test('static-number helpers return NaN instead of Infinity or garbage', () => {
  assert.ok(Number.isNaN(m.frameTimeMs(0)));
  assert.ok(Number.isNaN(m.frameTimeMs(-5)));
  assert.ok(Number.isNaN(m.turnDiameter(5, 0)));
  assert.ok(Number.isNaN(m.turnDiameter(5, 90)));
  assert.ok(Number.isNaN(m.turnDiameter('x', 30)));
  assert.ok(Number.isNaN(m.impactJoules(-1, 3)));
  assert.equal(m.airMinutes, undefined); // unused helpers removed
  assert.equal(m.rollSeconds, undefined);
});

// v2 bug fix (widget review L2, fact review #13): air time used an Air65 II figure of 4.5 min per pack.
test('real air time per week uses 5-7 min per pack (two-thirds of the Aquila20 rating; sub-250 gentle)', () => {
  assert.deepEqual(m.PACK_MINUTES, [5, 7]);
  assert.deepEqual(m.airTimePerWeek(2, 8), [80, 112]);
  assert.deepEqual(m.airTimePerWeek(0, 8), [0, 0]);
  assert.deepEqual(m.airTimePerWeek('x', 8), [0, 0]);
});

// v2 bug fix (widget review L4): "Add real flying sessions" was shown even when real sessions were present.
test('stall hint names the real reason', () => {
  assert.equal(m.stallReason(0, 2, 8), 'sim');
  assert.equal(m.stallReason(2.5, 0, 8), 'real');
  assert.equal(m.stallReason(10 / 60, 1, 2), 'slow');
  const rows = m.plan({ simHoursPerWeek: 10 / 60, realSessionsPerWeek: 1, packsPerSession: 2, startMonth: 11 }, 1);
  assert.equal(get(rows, 'scenic'), null); // the case the old hint got wrong
});

// v2 bug fix (widget review M1/M2, teaching review 2, fact review 4): the no-JS fallback quoted dates the model
// does not produce. These pin the numbers the fallback and the prose now quote.
test('default planner state (2.5 h sim, 2 x 8 packs, December 2026) gives Mar 2027 to Dec 2027', () => {
  const def = Object.assign({}, steady, { realSessionsPerWeek: 2 });
  const e = get(m.plan(def, 0), 'scenic'), h = get(m.plan(def, 1), 'scenic');
  assert.equal(e, 13);
  assert.equal(h, 55);
  assert.equal(m.dateLabel(2026, 11, e), 'Mar 2027');
  assert.equal(m.dateLabel(2026, 11, h), 'Dec 2027');
});

test('one real session a week (the fallback second case) gives Aug 2027 to Nov 2028', () => {
  const e = get(m.plan(steady, 0), 'scenic'), h = get(m.plan(steady, 1), 'scenic');
  assert.equal(e, 37);
  assert.equal(h, 102);
  assert.equal(m.dateLabel(2026, 11, e), 'Aug 2027');
  assert.equal(m.dateLabel(2026, 11, h), 'Nov 2028');
});

// v2 bug fix (widget review M3, fact review #15): the prose claimed a March start costs "up to six months".
test('season effect: a March start is about 3-4 months slower than October at the easy end, and evens out slowly', () => {
  const def = Object.assign({}, steady, { realSessionsPerWeek: 2 });
  const mar = Object.assign({}, def, { startMonth: 2 }), oct = Object.assign({}, def, { startMonth: 9 });
  const diffEasy = get(m.plan(mar, 0), 'scenic') - get(m.plan(oct, 0), 'scenic');
  assert.equal(diffEasy, 15); // 28 vs 13 weeks: about 3.5 months
  const diffHard = get(m.plan(mar, 1), 'scenic') - get(m.plan(oct, 1), 'scenic');
  assert.ok(Math.abs(diffHard) <= 4, `slow end should even out, got ${diffHard}`);
});

test('quiz: a second real session brings the scenic flight forward far more than more simulator time', () => {
  const base = get(m.plan(steady, 1), 'scenic');
  const twoReal = get(m.plan(Object.assign({}, steady, { realSessionsPerWeek: 2 }), 1), 'scenic');
  const sixSim = get(m.plan(Object.assign({}, steady, { simHoursPerWeek: 3 }), 1), 'scenic');
  const longSim = get(m.plan(Object.assign({}, steady, { simHoursPerWeek: 3.75 }), 1), 'scenic');
  assert.ok(base - twoReal > 40);
  assert.ok(base - sixSim <= 2);
  assert.ok(base - longSim <= 2);
});

test('extreme inputs (widget review M4)', () => {
  const tiny = m.plan({ simHoursPerWeek: 0.17, realSessionsPerWeek: 1, packsPerSession: 2, startMonth: 5 }, 1);
  assert.equal(get(tiny, 'circuits'), 231);
  assert.equal(get(tiny, 'orbits'), null);
  // The review expected 14 here; the arithmetic gives 5 (30 sim h by week 3; 210 packs at 48 a week by week 5).
  const max = m.plan({ simHoursPerWeek: 10.5, realSessionsPerWeek: 4, packsPerSession: 12, startMonth: 0 }, 0);
  assert.equal(get(max, 'scenic'), 5);
  const junk = m.plan({ simHoursPerWeek: 'x', realSessionsPerWeek: 1, packsPerSession: 8 }, 0);
  assert.ok(junk.every((r) => r.weeks === null));
  assert.equal(m.dateLabel(2026, 11, 260), 'Nov 2031');
  assert.equal(m.MAX_WEEKS, 260);
});
