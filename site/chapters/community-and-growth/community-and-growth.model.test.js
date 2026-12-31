'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('./community-and-growth.model.js');
const names = (b) => b.channels.map((c) => c.name).join('+');

test('22 analog channels fit wholly inside 5725-5875 MHz', () => {
  const legal = m.legalChannels(30);
  assert.equal(legal.length, 22);
  const nm = legal.map((c) => c.name);
  ['F1', 'F7', 'R4', 'R5', 'R6', 'A2', 'A7', 'B2', 'B7'].forEach((n) => assert.ok(nm.includes(n), n));
  ['R1', 'R2', 'R3', 'R7', 'R8', 'A1', 'A8', 'B1', 'B8', 'F8'].forEach((n) => assert.ok(!nm.includes(n), n));
});

test('R3 spills over the lower edge of the band', () => {
  assert.equal(m.inBand(5732, 30), false);
  assert.equal(m.inBand(5740, 30), true);
  assert.equal(m.inBand(5860, 30), true);
  assert.equal(m.inBand(5861, 30), false);
});

test('intermodulation: 2fa - fb and fa + fb - fc, each product named by its kind', () => {
  const prods = m.imdProducts([5740, 5780, 5860]);
  const has = (f, kind) => prods.some((x) => x.f === f && x.kind === kind);
  assert.equal(5740 + 5860 - 5780, 5820);
  assert.ok(has(5820, 'fa+fb-fc')); // F1 + F7 - F3
  assert.equal(2 * 5740 - 5780, 5700);
  assert.ok(has(5700, '2fa-fb')); // 2 x F1 - F3
});

test('intermodulation: the model matches a brute-force triple loop for F1/F3/F7', () => {
  const f = [5740, 5780, 5860];
  const brute = [];
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b) brute.push(2 * f[a] - f[b]);
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) {
    if (a < b && c !== a && c !== b) brute.push(f[a] + f[b] - f[c]);
  }
  const got = m.imdProducts(f).map((x) => x.f).sort((x, y) => x - y);
  assert.deepEqual(got, brute.sort((x, y) => x - y));
  assert.equal(got.length, 9);
});

test('evenly spaced R4+R5+R6 puts an intermodulation product exactly on a channel', () => {
  const f = [5769, 5806, 5843];
  assert.equal(m.minSpacing(f), 37);
  assert.equal(m.imdGap(f), 0);
  assert.equal(m.verdict(m.clearance(f), 30), 'clash');
});

test('F1 + F3 + F7 has 40 MHz spacing and a 40 MHz intermodulation gap', () => {
  const f = [5740, 5780, 5860];
  assert.equal(m.minSpacing(f), 40);
  assert.equal(m.imdGap(f), 40);
  assert.equal(m.verdict(40, 30), 'workable');
});

test('two pilots: best is the widest pair, F1 + F7, 120 MHz', () => {
  const b = m.bestSet(2);
  assert.equal(b.clearance, 120);
  assert.equal(names(b), 'F1+F7');
});

test('three pilots: best clearance is 40 MHz', () => {
  const b = m.bestSet(3);
  assert.equal(b.clearance, 40);
  assert.equal(b.freqs[0], 5740);
  assert.equal(b.freqs[2], 5860);
});

test('four pilots: best clearance is only 20 MHz, so signals overlap', () => {
  const b = m.bestSet(4);
  assert.equal(b.clearance, 20);
  assert.equal(m.verdict(b.clearance, 30), 'clash');
});

test('the MultiGP IMDC profile uses channels outside India\'s band', () => {
  const r = m.report(m.IMDC.slice(0, 4), 30);
  assert.equal(r.outOfBand, 2); // 5658 and 5695 outside; 5760 and 5800 inside
});

// ---- v2 (27 Nov 2026): boundaries, plans and the widget messages (QA review findings) ----

test('verdict boundaries at the default 30 MHz width', () => {
  assert.equal(m.verdict(29), 'clash');
  assert.equal(m.verdict(30), 'marginal');
  assert.equal(m.verdict(39), 'marginal');
  assert.equal(m.verdict(40), 'workable');
  assert.equal(m.verdict(99), 'workable');
  assert.equal(m.verdict(100), 'comfortable');
  assert.equal(m.verdict(Infinity), 'comfortable');
});

test('verdict with a non-default width (HDZero about 27 MHz)', () => {
  assert.equal(m.verdict(26, 27), 'clash');
  assert.equal(m.verdict(29, 27), 'marginal'); // HDZero three pilots: 29 MHz against a 27 MHz signal
  assert.equal(m.verdict(37, 27), 'workable');
});

test('bestSet edge cases: 0 and 23 pilots return null, 1 pilot is F1 with infinite clearance', () => {
  assert.equal(m.bestSet(0), null);
  assert.equal(m.bestSet(23), null);
  const one = m.bestSet(1);
  assert.equal(names(one), 'F1');
  assert.equal(one.clearance, Infinity);
});

test('bestSet(5) is only 9 MHz: no five-pilot plan works', () => {
  const b = m.bestSet(5);
  assert.equal(b.clearance, 9);
  assert.equal(m.verdict(b.clearance), 'clash');
});

test('four pilots: the dossier set F1+F3+F6+F7 is exactly as good, so ties are counted', () => {
  const b = m.bestSet(4);
  const dossier = [5740, 5780, 5840, 5860];
  assert.equal(m.clearance(dossier), b.clearance);
  assert.equal(dossier[3] - dossier[0], b.span);
  assert.ok(b.ties >= 2);
  assert.equal(m.bestSet(2).ties, 1); // F1 + F7 is the only 120 MHz pair
});

test('plan(): IMDC takes the first n of 6, even is always R4+R5+R6', () => {
  assert.deepEqual(m.plan('imdc', 2).freqs, [5658, 5695]);
  assert.deepEqual(m.plan('imdc', 6).freqs, [5658, 5695, 5760, 5800, 5880, 5917]);
  assert.equal(m.plan('imdc', 6).label, 'MultiGP IMDC profile (first 6 of 6)');
  const e = m.plan('even', 5);
  assert.deepEqual(e.freqs, [5769, 5806, 5843]);
  assert.equal(e.fixedN, 3);
});

test('report() of no channel or one channel: infinite clearance, nothing out of band', () => {
  const r0 = m.report([]);
  assert.equal(r0.clearance, Infinity);
  assert.equal(r0.outOfBand, 0);
  const r1 = m.report([5800]);
  assert.equal(r1.clearance, Infinity);
  assert.equal(r1.verdict, 'comfortable');
  assert.equal(r1.legal, true);
});

test('duplicate frequencies have zero spacing', () => {
  assert.equal(m.minSpacing([5800, 5800]), 0);
  assert.equal(m.verdict(m.clearance([5800, 5800])), 'clash');
});

test('inBand with digital widths (HDZero 27, DJI 20 and 40 MHz)', () => {
  assert.equal(m.inBand(5739, 27), true);   // 5725.5 to 5752.5
  assert.equal(m.inBand(5737, 27), false);
  assert.equal(m.inBand(5735, 20), true);   // exactly on the lower edge
  assert.equal(m.inBand(5865, 20), true);   // exactly on the upper edge
  assert.equal(m.inBand(5745, 40), true);
  assert.equal(m.inBand(5744, 40), false);
});

test('the full IMDC profile has 4 of 6 channels outside India\'s band', () => {
  const r = m.report(m.IMDC);
  assert.equal(r.outOfBand, 4); // 5658, 5695, 5880, 5917
  assert.equal(r.legal, false);
});

test('bug fix: an IMDC plan never reads "may work"; legality overrides spacing', () => {
  const pl = m.plan('imdc', 2);
  const rep = m.report(pl.freqs);
  assert.equal(rep.verdict, 'marginal'); // 37 MHz apart on its own
  const v = m.verdictMessage(rep, pl.freqs.length);
  assert.equal(v.level, 'bad');
  assert.match(v.text, /^Not usable in India: 2 of 2 channels/);
  assert.doesNotMatch(v.text, /may work/);
});

test('legal plans keep the spacing verdict, with the reworded "workable" text', () => {
  const v = m.verdictMessage(m.report([5740, 5780, 5860]), 3);
  assert.equal(v.level, 'good');
  assert.equal(v.text, 'Workable: about the most that fit in India’s band.');
});

test('bug fix: the plan note never has a doubled full stop and says the even plan is fixed', () => {
  ['best', 'imdc', 'even'].forEach((k) => {
    [2, 3, 4, 5, 6].forEach((n) => {
      const pl = m.plan(k, n);
      const note = m.planNote(k, pl, m.report(pl.freqs));
      assert.doesNotMatch(note, /\.\./, k + n);
    });
  });
  const e = m.plan('even', 5);
  assert.match(m.planNote('even', e, m.report(e.freqs)), /^Evenly spaced R4 \+ R5 \+ R6 \(always 3 pilots\)\. Frequencies/);
});

test('bug fix: the best-set note admits ties and says to take turns when nothing works', () => {
  const p3 = m.plan('best', 3);
  assert.match(m.planNote('best', p3, m.report(p3.freqs)), /One of 2 equally good sets/);
  const p5 = m.plan('best', 5);
  assert.match(m.planNote('best', p5, m.report(p5.freqs)), /No set works for this many: take turns/);
  const p2 = m.plan('best', 2);
  assert.doesNotMatch(m.planNote('best', p2, m.report(p2.freqs)), /equally good|take turns/);
});

test('bug fix: the canvas label describes the current plan', () => {
  const pl = m.plan('even', 3), rep = m.report(pl.freqs);
  const label = m.canvasLabel('Base.', pl, rep);
  assert.match(label, /^Base\. Now showing R4, R5, R6 at 5769, 5806, 5843 megahertz; 9 phantom signals\.$/);
  const pi = m.plan('imdc', 3), ri = m.report(pi.freqs);
  assert.match(m.canvasLabel('Base.', pi, ri), /2 channels outside India’s band\.$/);
});
