'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./your-first-build.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, a + ' not within ' + tol + ' of ' + b);
const base = { build: 'five-digital', practised: true, hoursPerWeek: 9, debug: false, replace: false };

test('bench hours: Build B 3-7 h; any first 5-inch 8-20 h (CF-47); whoops 2-5 and 3-7 h', () => {
  assert.deepStrictEqual(M.benchHours('three-analog', false), [3, 7]);
  assert.deepStrictEqual(M.benchHours('five-digital', false), [8, 20]);
  assert.deepStrictEqual(M.benchHours('five-analog', false), [8, 20]); // was [9, 21]: fixed per CF-47
  assert.deepStrictEqual(M.benchHours('whoop-plug', false), [2, 5]);
  assert.deepStrictEqual(M.benchHours('whoop-solder', false), [3, 7]);
});

test('the sub-250 g analog build is the first option and the default', () => {
  assert.strictEqual(Object.keys(M.BUILDS)[0], 'three-analog');
  assert.strictEqual(M.DEFAULT_BUILD, 'three-analog');
  assert.ok(M.BUILDS['three-analog'].solders);
});

test('the debugging allowance adds 0-10 hours, also through plan()', () => {
  assert.deepStrictEqual(M.benchHours('five-digital', true), [8, 30]);
  assert.deepStrictEqual(M.benchHours('three-analog', true), [3, 17]);
  const p = M.plan(Object.assign({}, base, { build: 'three-analog', debug: true, sourcing: 'india' }));
  assert.deepStrictEqual(p.hours, [3, 17]);
});

test('practice is advised only when the build needs soldering and you have not practised', () => {
  assert.deepStrictEqual(M.practiceHours('three-analog', false), [3, 6]);
  assert.deepStrictEqual(M.practiceHours('five-digital', true), [0, 0]);
  assert.deepStrictEqual(M.practiceHours('whoop-plug', false), [0, 0]);
});

test('plan().hours is bench time only; practice is reported separately (no double counting)', () => {
  const p = M.plan(Object.assign({}, base, { practised: false, sourcing: 'india' }));
  assert.deepStrictEqual(p.hours, [8, 20]);
  assert.deepStrictEqual(p.practiceHours, [3, 6]);
  assert.strictEqual(p.totalHours, undefined);
});

test('plan() works for every build', () => {
  for (const id of Object.keys(M.BUILDS)) {
    const p = M.plan(Object.assign({}, base, { build: id, sourcing: 'india' }));
    assert.ok(p.weeks.total[0] > 0 && p.weeks.total[1] >= p.weeks.total[0], id);
  }
  const w = M.plan(Object.assign({}, base, { build: 'whoop-plug', practised: false, sourcing: 'india' }));
  assert.deepStrictEqual(w.practiceHours, [0, 0]);
  const a = M.plan(Object.assign({}, base, { build: 'five-analog', sourcing: 'india' }));
  assert.deepStrictEqual(a.hours, [8, 20]);
});

test('all-Indian 5-inch at 9 h a week lands on the dossier range of about 2-4 weeks', () => {
  const p = M.plan(Object.assign({ sourcing: 'india' }, base));
  near(p.weeks.total[0], 1.89, 0.02);
  near(p.weeks.total[1], 4.22, 0.02);
});

test('Build B from Indian stock at the default 6 h a week: about 1.5-3 weeks to a tested quad', () => {
  const p = M.plan({ build: 'three-analog', practised: false, sourcing: 'india', hoursPerWeek: M.DEFAULT_HPW });
  assert.deepStrictEqual([M.half(p.weeks.total[0]), M.half(p.weeks.total[1])], [1.5, 3]);
});

test('imports stretch the calendar: express 2-7.5 weeks, post 3-11 weeks (CF-48)', () => {
  const ex = M.plan(Object.assign({ sourcing: 'express' }, base)).weeks.total;
  const po = M.plan(Object.assign({ sourcing: 'post' }, base)).weeks.total;
  near(ex[0], 1.9, 0.1); near(ex[1], 7.7, 0.1);
  assert.ok(po[1] > ex[1] && po[0] > ex[0]);
  near(po[0], 2.9, 0.1); near(po[1], 11.2, 0.1);
});

test('weeks display keeps halves: express shows "2 to 7.5", not "2 to 8"', () => {
  const ex = M.plan(Object.assign({ sourcing: 'express' }, base)).weeks.total;
  assert.strictEqual(M.range([M.half(ex[0]), M.half(ex[1])], true), '2 to 7.5');
  assert.strictEqual(M.range([4.5, 4.5], true), '4.5');
  assert.strictEqual(M.range([2, 2], true), '2');
  assert.strictEqual(M.range([3, 7]), '3 to 7');
  assert.strictEqual(M.range([3, 6]), '3 to 6');
});

test('practice overlaps with the wait for parts', () => {
  const p = M.plan(Object.assign({}, base, { practised: false, sourcing: 'post' }));
  assert.deepStrictEqual(p.weeks.wait, [2, 7]);
  const q = M.plan(Object.assign({}, base, { practised: false, sourcing: 'india', hoursPerWeek: 3 }));
  assert.strictEqual(q.weeks.wait[1], 2);
});

test('replacing one part adds weeks by source: 1 (India), 1.5-3.5 (express), 2-8.5 (post) (CF-48)', () => {
  for (const [src, lo, hi] of [['india', 1, 1], ['express', 1.5, 3.5], ['post', 2, 8.5]]) {
    const a = M.plan(Object.assign({}, base, { sourcing: src }));
    const b = M.plan(Object.assign({}, base, { sourcing: src, replace: true }));
    near(b.weeks.total[0] - a.weeks.total[0], lo, 1e-9);
    near(b.weeks.total[1] - a.weeks.total[1], hi, 1e-9);
  }
});

test('import options are single parts, never a kit', () => {
  assert.match(M.SOURCING.express.name, /^Single parts/);
  assert.match(M.SOURCING.post.name, /^Single parts/);
});

test('option labels are short enough not to widen the select past a 360 px phone', () => {
  for (const k of Object.keys(M.BUILDS)) assert.ok(M.BUILDS[k].name.length <= 32, M.BUILDS[k].name);
  for (const k of Object.keys(M.SOURCING)) assert.ok(M.SOURCING[k].name.length <= 32, M.SOURCING[k].name);
});

test('hours-per-week guards: 0, undefined, NaN and text fall back to the default; 0.5 clamps to 1', () => {
  assert.strictEqual(M.hoursPerWeek(0), M.DEFAULT_HPW);
  assert.strictEqual(M.hoursPerWeek(undefined), M.DEFAULT_HPW);
  assert.strictEqual(M.hoursPerWeek(NaN), M.DEFAULT_HPW);
  assert.strictEqual(M.hoursPerWeek('abc'), M.DEFAULT_HPW);
  assert.strictEqual(M.hoursPerWeek(0.5), 1);
  assert.strictEqual(M.hoursPerWeek('9'), 9);
  const p = M.plan(Object.assign({}, base, { sourcing: 'india', hoursPerWeek: 0 }));
  assert.strictEqual(p.hoursPerWeek, M.DEFAULT_HPW);
  assert.ok(isFinite(p.weeks.total[1]));
});

test('unknown build or sourcing throws a clear error instead of a TypeError', () => {
  assert.throws(() => M.plan(Object.assign({}, base, { sourcing: 'mars' })), /Unknown sourcing "mars"/);
  assert.throws(() => M.plan(Object.assign({}, base, { build: 'seven-inch', sourcing: 'india' })), /Unknown build "seven-inch"/);
  assert.throws(() => M.benchHours('nope'), /Unknown build/);
});

test('verdict blames the right thing when the calendar runs past 8 weeks', () => {
  const slowBench = M.plan({ build: 'five-digital', practised: false, sourcing: 'india', hoursPerWeek: 3, debug: true });
  const v1 = M.verdict(slowBench);
  assert.strictEqual(v1.level, 'bad');
  assert.match(v1.note, /bench time dominates/);
  const slowPost = M.plan(Object.assign({}, base, { sourcing: 'post' }));
  const v2 = M.verdict(slowPost);
  assert.strictEqual(v2.level, 'bad');
  assert.match(v2.note, /Waiting for parts dominates/);
  const quick = M.plan({ build: 'three-analog', practised: true, sourcing: 'india', hoursPerWeek: 9 });
  assert.strictEqual(M.verdict(quick).level, 'good');
  assert.match(M.verdict(quick).note, /UIN/);
});

test('fewer hours a week stretches the bench time; half() rounds to 0.5', () => {
  const f = M.plan(Object.assign({}, base, { sourcing: 'india', hoursPerWeek: 4 }));
  near(f.weeks.bench[1], 5, 1e-9);
  assert.strictEqual(M.half(2.26), 2.5);
  assert.strictEqual(M.half(2.2), 2);
});
