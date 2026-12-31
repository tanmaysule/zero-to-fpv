'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./should-you-build.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol + 1e-9, a + ' not within ' + tol + ' of ' + b);
const partsRow = c => c.rows.find(r => r[0] === 'Drone parts')[1];

/* ---------- money (CF-49 to CF-52) ---------- */

test('default sub-250 analog parts are about 31,000 to 32,000 rupees (CF-50)', () => {
  const p = partsRow(M.cost({ build: 'sub250analog', tools: 'recommended', haveGear: true }));
  assert.ok(p[0] >= 30500 && p[1] <= 32000, p.join('–'));
});

test('sub-250 digital parts are about 53,000 to 55,000 rupees (CF-50)', () => {
  const p = partsRow(M.cost({ build: 'sub250digital', tools: 'recommended', haveGear: true }));
  near(p[0], 53000, 500);
  near(p[1], 55000, 500);
});

test('first-build step with whoop gear in hand: about 40,000 to 47,000 plus a LiPo bag (CF-52)', () => {
  const bare = M.cost({ build: 'sub250analog', tools: 'bare', haveGear: true });
  const rec = M.cost({ build: 'sub250analog', tools: 'recommended', haveGear: true });
  near(bare.total[0], 40000, 300);                 // bare tools, cheapest charger, no extras
  near(rec.total[1] - 1500, 47000, 500);           // recommended tools, dearer charger, before the LiPo bag
});

test('whoop-stage gear carries over: no radio, analog goggles or simulator rows when you already have them', () => {
  const c = M.cost({ build: 'sub250analog', tools: 'recommended', haveGear: true });
  const labels = c.rows.map(r => r[0]);
  assert.ok(!labels.includes('Radio') && !labels.includes('Simulator') && !labels.includes('Goggles'), labels.join());
  const fresh = M.cost({ build: 'sub250analog', tools: 'recommended', haveGear: false });
  assert.deepStrictEqual(fresh.total, [c.total[0] + 7504 + 11099 + 899, c.total[1] + 10559 + 11499 + 899]);
});

test('digital builds always need DJI goggles, even with the whoop gear in hand', () => {
  const c = M.cost({ build: 'sub250digital', tools: 'recommended', haveGear: true, goggles: 'n3' });
  assert.deepStrictEqual(c.rows.find(r => r[0] === 'Goggles')[1], [33039, 38986]);
});

test('DJI goggles span about 33,000 to 48,000 (CF-28)', () => {
  const lo = M.cost({ build: 'digital5', tools: 'bare', haveGear: true, goggles: 'n3' }).rows.find(r => r[0] === 'Goggles')[1][0];
  const hi = M.cost({ build: 'digital5', tools: 'bare', haveGear: true, goggles: 'goggles2' }).rows.find(r => r[0] === 'Goggles')[1][1];
  near(lo, 33000, 100);
  near(hi, 48000, 10);
});

test('analog goggles are the same whatever DJI goggles are picked (dead control)', () => {
  const a = M.cost({ build: 'analog5', tools: 'bare', haveGear: false, goggles: 'n3' });
  const b = M.cost({ build: 'analog5', tools: 'bare', haveGear: false, goggles: 'goggles2' });
  assert.deepStrictEqual(a.total, b.total);
});

test('5-inch alternative, analog, everything bought: about 59,000 to 74,000 (CF-51)', () => {
  const low = M.cost({ build: 'analog5', tools: 'bare', haveGear: false });
  const high = M.cost({ build: 'analog5', tools: 'recommended', haveGear: false });
  near(low.total[0], 59000, 500);
  near(high.total[1], 74000, 200);
});

test('5-inch alternative, digital, everything bought: about 1.16 to 1.33 lakh (CF-51)', () => {
  const low = M.cost({ build: 'digital5', tools: 'bare', haveGear: false, goggles: 'integra' });
  const high = M.cost({ build: 'digital5', tools: 'recommended', haveGear: false, goggles: 'goggles2' });
  near(low.total[0], 116000, 150);
  near(high.total[1], 133300, 150);
});

test('5-inch analog parts: about 29,800, or 34,500 with a second battery and spare props', () => {
  const p = partsRow(M.cost({ build: 'analog5', tools: 'bare' }));
  near(p[0], 29800, 100);
  near(p[1], 34500, 100);
});

test('tool kits are about 5,900, 9,650 and 17,600 (CF-49; never 9,700)', () => {
  near(M.TOOLS.bare, 5900, 50);
  near(M.TOOLS.recommended, 9650, 10);
  near(M.TOOLS.portable, 17600, 50);
});

test('breakdown rows add up to the total, low and high, for every build and kit', () => {
  for (const build of Object.keys(M.BUILDS)) for (const tools of Object.keys(M.TOOLS)) for (const haveGear of [true, false]) {
    const c = M.cost({ build, tools, haveGear, goggles: 'integra' });
    const sum = c.rows.reduce((t, r) => [t[0] + r[1][0], t[1] + r[1][1]], [0, 0]);
    assert.deepStrictEqual(sum, c.total, build + ' ' + tools);
    assert.ok(c.total[0] <= c.total[1]);
  }
});

test('bad inputs fall back to defaults instead of NaN or a throw', () => {
  const c = M.cost({ build: 'x', tools: 'y', goggles: 'z' });
  assert.ok(Number.isFinite(c.total[0]) && Number.isFinite(c.total[1]));
  assert.deepStrictEqual(c.total, M.cost({ build: 'sub250analog', tools: 'recommended' }).total);
  const t = M.time({ build: 'x', sourcing: 'y', sessions: NaN });
  assert.ok(t.weeks.every(Number.isFinite) && t.hours.every(Number.isFinite));
  assert.deepStrictEqual(t, M.time({ build: 'sub250analog', sourcing: 'india', sessions: 3 }));
  assert.ok(Number.isFinite(M.cost().total[0]));
});

/* ---------- time (CF-47, CF-48) ---------- */

test('first 5-inch: 8 to 20 hours of work, never 9 to 21 (CF-47)', () => {
  assert.deepStrictEqual(M.time({ build: 'analog5', sourcing: 'india', sessions: 3 }).hours, [8, 20]);
  assert.deepStrictEqual(M.time({ build: 'digital5', sourcing: 'post', sessions: 2 }).hours, [8, 20]);
});

test('first 3-inch all-in-one: about 3 to 7 hours (CF-47)', () => {
  assert.deepStrictEqual(M.time({ build: 'sub250analog', sourcing: 'india', sessions: 3 }).hours, [3, 7]);
  assert.deepStrictEqual(M.time({ build: 'sub250digital', sourcing: 'express', sessions: 3 }).hours, [3, 7]);
});

test('5-inch, all parts in India, three sessions a week: about 2 to 4 weeks (CF-48)', () => {
  const t = M.time({ build: 'analog5', sourcing: 'india', sessions: 3, replacement: false });
  near(t.weeks[0], 2.0, 0.15);
  near(t.weeks[1], 4.2, 0.2);
});

test('express imports give about 2 to 7.5 weeks (CF-48)', () => {
  const t = M.time({ build: 'digital5', sourcing: 'express', sessions: 3, replacement: false });
  near(t.weeks[0], 2.0, 0.15);
  near(t.weeks[1], 7.5, 0.25);
});

test('importing by post stretches the range to about 3 to 11 weeks (CF-48)', () => {
  const t = M.time({ build: 'digital5', sourcing: 'post', sessions: 3, replacement: false });
  near(t.weeks[0], 2.9, 0.2);
  near(t.weeks[1], 11.0, 0.3);
});

test('one replacement part adds 1 week (India), 1.5 to 3.5 (express) or 2 to 8.5 weeks (post) (CF-48)', () => {
  const base = { build: 'analog5', sessions: 3 };
  const diff = (sourcing, i) => M.time({ ...base, sourcing, replacement: true }).weeks[i] - M.time({ ...base, sourcing, replacement: false }).weeks[i];
  near(diff('india', 0), 1, 0.11); near(diff('india', 1), 1, 0.11);
  near(diff('express', 0), 1.5, 0.11); near(diff('express', 1), 3.5, 0.11);
  near(diff('post', 0), 2, 0.11); near(diff('post', 1), 8.5, 0.11);
});

test('more bench sessions shorten the bench time but not the shipping time', () => {
  const few = M.time({ build: 'analog5', sourcing: 'post', sessions: 1, replacement: false });
  const many = M.time({ build: 'analog5', sourcing: 'post', sessions: 5, replacement: false });
  assert.ok(many.weeks[1] < few.weeks[1]);
  assert.ok(many.weeks[0] >= 2, 'shipping floor remains');
});

test('zero sessions a week is treated as one, not as a division by zero', () => {
  assert.deepStrictEqual(M.time({ build: 'analog5', sourcing: 'india', sessions: 0 }), M.time({ build: 'analog5', sourcing: 'india', sessions: 1 }));
});

test('the low end of the weeks never exceeds the high end, for every combination', () => {
  for (const build of Object.keys(M.BUILDS)) for (const sourcing of Object.keys(M.SOURCING))
    for (let sessions = 1; sessions <= 5; sessions++) for (const replacement of [true, false]) {
      const t = M.time({ build, sourcing, sessions, replacement });
      assert.ok(t.weeks[0] <= t.weeks[1], [build, sourcing, sessions, replacement].join(' '));
      assert.ok(t.hours[0] <= t.hours[1]);
    }
});

test('hours do not depend on sourcing', () => {
  const a = M.time({ build: 'digital5', sourcing: 'post', sessions: 2 }).hours;
  const b = M.time({ build: 'digital5', sourcing: 'india', sessions: 2 }).hours;
  assert.deepStrictEqual(a, b);
});
