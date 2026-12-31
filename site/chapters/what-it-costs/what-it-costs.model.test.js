'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./what-it-costs.model.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, a + ' not within ' + tol + ' of ' + b);
const CARD = 0.035;
const FX_13NOV = 94.1997;   // the 15 Nov snapshot's rate; the dossier's worked examples use it

test('duty share is 30.98% of customs value', () => {
  near(M.dutyShare(), 0.3098, 0.00005);
});

test('landed floor is 1.351 times the foreign price at a 3.5% card', () => {
  near(M.floorMultiple(CARD), 1.351, 0.0005);
});

test('default exchange rate is the FBIL rate of 27 Nov 2026, not the 13 Nov snapshot', () => {
  near(M.RATES.fx, 92.9139, 0.0001);
});

test('E1: BetaFPV Air65 II by post at 99.99 USD lands near ₹12,726 (13 Nov rate)', () => {
  const r = M.landed({ priceUsd: 99.99, shippingUsd: 0, cardFee: CARD, channel: 'post', fx: FX_13NOV });
  near(r.goods, 9419, 1);
  near(r.cardFee, 389, 1);
  near(r.bcd, 942, 1);
  near(r.sws, 94, 1);
  near(r.igst, 1882, 1);
  near(r.total, 12726, 1);
});

test('E2: the same by courier with 25 USD shipping lands near ₹17,008 (13 Nov rate)', () => {
  const r = M.landed({ priceUsd: 99.99, shippingUsd: 25, cardFee: CARD, channel: 'courier', fx: FX_13NOV });
  near(r.handling, 1100, 0.5);
  near(r.total, 17008, 1);
});

test('E3: RadioMaster Pocket at 71.50 USD, no shipping, lands near ₹9,100 at the 13 Nov rate', () => {
  near(M.landed({ priceUsd: 71.5, cardFee: CARD, channel: 'post', fx: FX_13NOV }).total, 9100, 1);
});

test('E3 today: the Pocket lands near ₹8,975 at the default 27 Nov rate (page says "about ₹9,000")', () => {
  near(M.landed({ priceUsd: 71.5, cardFee: CARD, channel: 'post' }).total, 8975, 2);
});

test('E5: DJI O4 Air Unit Pro at 289 USD lands near ₹36,782 by post (13 Nov rate)', () => {
  near(M.landed({ priceUsd: 289, cardFee: CARD, channel: 'post', fx: FX_13NOV }).total, 36782, 1);
});

test('Boxer floor beats India by about ₹1,400 before shipping (13 Nov rate)', () => {
  near(20999 - M.landed({ priceUsd: 153.99, cardFee: CARD, channel: 'post', fx: FX_13NOV }).total, 1400, 5);
});

test('courier handling is 2% of duty when that exceeds ₹1,100', () => {
  const r = M.landed({ priceUsd: 2000, cardFee: CARD, channel: 'courier' });
  near(r.handling, 0.02 * r.duty, 0.01);
  assert.ok(r.handling > 1100);
});

test('post and courier differ only by the courier fee', () => {
  const a = M.landed({ priceUsd: 120, shippingUsd: 10, channel: 'post' });
  const b = M.landed({ priceUsd: 120, shippingUsd: 10, channel: 'courier' });
  assert.strictEqual(a.handling, 0);
  near(b.total - a.total, b.handling, 1e-6);
  near(b.duty, a.duty, 1e-9);
});

test('zero price gives zero cost and no courier fee', () => {
  const r = M.landed({ priceUsd: 0, channel: 'courier' });
  assert.strictEqual(r.total, 0);
  assert.strictEqual(r.handling, 0);
});

test('card fee of exactly 0 is honoured, not replaced by 3.5%', () => {
  assert.strictEqual(M.landed({ priceUsd: 100, cardFee: 0 }).cardFee, 0);
});

test('negative and NaN prices clamp to zero', () => {
  assert.strictEqual(M.landed({ priceUsd: -5, shippingUsd: NaN }).total, 0);
  assert.strictEqual(M.landed({ priceUsd: NaN, shippingUsd: -3 }).total, 0);
});

test('a non-finite or zero exchange rate falls back to the default instead of giving NaN', () => {
  const ref = M.landed({ priceUsd: 50 }).total;
  [NaN, 0, -90, Infinity].forEach((fx) => {
    const t = M.landed({ priceUsd: 50, fx }).total;
    assert.ok(Number.isFinite(t), 'fx ' + fx + ' gave ' + t);
    near(t, ref, 1e-9);
  });
});

test('a free-forex card lowers the floor to 1.31', () => {
  near(M.floorMultiple(0), 1.3098, 0.0005);
});

test('compare: Pocket is cheaper in India than imported', () => {
  const c = M.compare(7504, 9100);
  assert.strictEqual(c.importWins, false);
  near(c.saving, -1596, 0.5);
});

test('compare at exact equality and at a zero shelf price', () => {
  assert.strictEqual(M.compare(100, 100).importWins, false);
  assert.strictEqual(M.compare(0, 50).pct, 0);
});

test('verdict: a complete drone or a battery stops, whatever the sum says', () => {
  const drone = M.verdict(38849, 30000, 'drone');      // importing would look cheaper
  assert.strictEqual(drone.code, 'stop-drone');
  assert.strictEqual(drone.level, 'bad');
  assert.strictEqual(M.verdict(2299, 1500, 'battery').code, 'stop-battery');
});

test('verdict: within 3% is "equal"; just outside is not', () => {
  assert.strictEqual(M.verdict(10000, 10290, 'plain').code, 'equal');
  assert.strictEqual(M.verdict(10000, 9710, 'plain').code, 'equal');
  assert.strictEqual(M.verdict(10000, 10310, 'plain').code, 'india');
  assert.strictEqual(M.verdict(10000, 9690, 'plain').code, 'import');
});

test('verdict: a thin import win (<10%) is a warning, a big one is good; an India win is good', () => {
  assert.strictEqual(M.verdict(10000, 9500, 'plain').level, 'warn');
  assert.strictEqual(M.verdict(10000, 8000, 'plain').level, 'good');
  const pocket = M.verdict(7504, M.landed({ priceUsd: 71.5 }).total, 'plain');
  assert.strictEqual(pocket.code, 'india');
  assert.strictEqual(pocket.level, 'good');
});

test('widget examples match the canonical register (27 Nov 2026) and the dossier', () => {
  const I = M.ITEMS;
  assert.deepStrictEqual([I.pocket.usd, I.pocket.india], [71.5, 7504]);        // CF-31, K28
  assert.deepStrictEqual([I.o4pro.usd, I.o4pro.india], [289, 24750]);          // CF-28
  assert.deepStrictEqual([I.aquila.usd, I.aquila.india], [258.99, 38849]);     // CF-29, BetaFPV page
  assert.deepStrictEqual([I.boxer.usd, I.boxer.india], [153.99, 20999]);
  assert.deepStrictEqual([I.lipo.india, I.lipo.kind], [2299, 'battery']);
  assert.strictEqual(I.aquila.kind, 'drone');
  M.ORDER.forEach((k) => assert.ok(I[k], 'ORDER lists missing item ' + k));
  assert.strictEqual(M.ORDER[M.ORDER.length - 1], 'custom');
  Object.keys(I).forEach((k) => {
    if (k === 'custom') return;
    assert.ok(I[k].usd >= 5 && I[k].usd <= 700, k + ' usd outside the slider range');
    assert.ok(I[k].india >= 500 && I[k].india <= 60000, k + ' india outside the slider range');
  });
});

test('E7: returning an unused Pocket loses about ₹3,712 (13 Nov goods value)', () => {
  const r = M.returnLoss(6735, 0.2, CARD);
  near(r.total, 3712, 8);
});

test('spare sets: one set a week with a five-week wait needs 6', () => {
  assert.strictEqual(M.spareSets(1, 5), 6);
  assert.strictEqual(M.spareSets(0.5, 5), 3);
});

test('sumRanges adds lows and highs', () => {
  const s = M.sumRanges([{ low: 1, high: 2 }, { low: 10, high: 20 }]);
  assert.deepStrictEqual(s, { low: 11, high: 22 });
});

test('5-inch analog alternative, all-in: ₹59,001 to ₹74,106 (CF-51)', () => {
  const s = M.sumRanges([{ low: 29800, high: 34500 }, { low: 7504, high: 10559 }, { low: 11499, high: 11499 },
    { low: 3399, high: 5499 }, { low: 5900, high: 9650 }, { low: 899, high: 899 }, { low: 0, high: 1500 }]);
  assert.strictEqual(s.low, 59001);
  assert.strictEqual(s.high, 74106);
});

/* The learner's path (CF-52), as the page's table and Figure 1 state it. */
const step1 = M.sumRanges([{ low: 7504, high: 10559 }, { low: 640, high: 640 }, { low: 899, high: 899 }]);
const step2 = { low: 38849, high: 38849 + 3415 };
const step3 = M.sumRanges([{ low: 31000, high: 32000 }, { low: 5900, high: 9650 }, { low: 3399, high: 5499 }]);

test('path step 1 (Pocket, two cells, Liftoff) is about ₹9,000–12,100', () => {
  near(step1.low, 9000, 100);
  near(step1.high, 12100, 50);
});

test('path step 3 (3-inch analog parts, tools, 4S charger) is about ₹40,000–47,000', () => {
  near(step3.low, 40000, 400);
  near(step3.high, 47000, 200);
});

test('analog path in all is about ₹88,000–1.02 lakh', () => {
  const all = M.sumRanges([step1, step2, step3]);
  near(all.low, 88000, 500);
  near(all.high, 102000, 600);
});

test('digital upgrade (3-inch O4 Pro parts and DJI goggles) is about ₹86,000–1.03 lakh', () => {
  const d = M.sumRanges([{ low: 53000, high: 55000 }, { low: 33039, high: 47999 }]);
  near(d.low, 86000, 100);
  near(d.high, 103000, 100);
});

test('first-build spares illustration is about ₹6,200–6,800', () => {
  const s = M.sumRanges([{ low: 1200, high: 1800 }, { low: 7145 / 2, high: 7145 / 2 }, { low: 1399, high: 1399 }]);
  near(s.low, 6200, 50);
  near(s.high, 6800, 50);
});
