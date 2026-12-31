'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('./starter-budget.model.js');

const LOW = { radio: 'cheap', charger: 'hota', tools: 'min', extras: false };
const HIGH = { radio: 'dear', charger: 'b6', tools: 'rec', extras: true };

// ---- The learner's path (decision 002, canonical register CF-52) ----

test('analog path low end is about ₹88,000 (Pocket, Liftoff, Aquila20 kit, Build B, cheaper tools and charger)', () => {
  const r = M.budget({ build: 'sub250-analog', whoop: 'kit', goggles: 'vr04', ...LOW });
  assert.equal(r.total, 31390 + 38849 + 7504 + 0 + 3399 + 5900 + 899);
  assert.equal(M.roundTo(r.total, 1000), 88000);
});

test('analog path high end is about ₹1.02 lakh (spare whoop packs, dearer radio, B6 charger, recommended tools, extras)', () => {
  const r = M.budget({ build: 'sub250-analog', whoop: 'kitspares', goggles: 'vr04', ...HIGH });
  assert.equal(r.total, 31390 + 38849 + 3415 + 10559 + 5499 + 9650 + 899 + 1500);
  assert.equal(M.roundTo(r.total, 1000), 102000);
});

test('first-build step alone (Build B, tools, 4S charger) is inside ₹40,000–47,000', () => {
  for (const o of [LOW, HIGH]) {
    const r = M.budget({ build: 'sub250-analog', whoop: 'kit', goggles: 'vr04', ...o });
    const step = r.droneParts + r.items.find((i) => i[0] === 'Charger')[1] + r.items.find((i) => i[0] === 'Tools')[1];
    assert.ok(step >= 40000 && step <= 47000, String(step));
  }
});

test('Build A parts match the sub-250 dossier (about ₹53,000) and its all-in from nothing starts near ₹1.10 lakh', () => {
  const r = M.budget({ build: 'sub250-digital', whoop: 'none', goggles: 'n3', batteries: 2, ...LOW });
  assert.equal(r.droneParts, 53222);
  assert.equal(M.roundTo(r.total, 10000), 110000);
});

test('switching the default path from Build B to Build A adds about ₹61,000 (quiz question 4)', () => {
  const b = M.budget({ build: 'sub250-analog', whoop: 'kit', goggles: 'vr04', ...HIGH });
  const a = M.budget({ build: 'sub250-digital', whoop: 'kit', goggles: 'n3', ...HIGH });
  assert.equal(M.roundTo(a.total - b.total, 1000), 61000);
  const third = M.budget({ build: 'sub250-analog', whoop: 'kit', goggles: 'vr04', batteries: 3, ...HIGH });
  assert.equal(third.total - b.total, 2299);
  assert.equal(M.RADIO.dear - M.RADIO.cheap, 3055);
});

// ---- The 5-inch alternative (register CF-51; widget review findings 1 and 9a) ----

test('5-inch analog low end matches the dossier arithmetic (59,001; the dossier prints 58,999, a 2-rupee slip)', () => {
  const r = M.budget({ build: '5in-analog', whoop: 'none', goggles: 'ev800', batteries: 1, ...LOW });
  assert.equal(r.total, 29800 + 7504 + 11499 + 3399 + 5900 + 899);
  assert.equal(r.total, 59001);
});

test('5-inch digital spans ₹1.16 to ₹1.33 lakh (prose said 1.32: widget review finding 1)', () => {
  const lo = M.budget({ build: '5in-digital', whoop: 'none', goggles: 'integra', batteries: 2, ...LOW });
  const hi = M.budget({ build: '5in-digital', whoop: 'none', goggles: 'goggles2', batteries: 2, ...HIGH });
  assert.equal(lo.total, 115901);
  assert.equal(hi.total, 133306);
  assert.equal(M.roundTo(hi.total, 1000), 133000);   // "₹1.33 lakh", never 1.32
});

test('5-inch digital with one battery drops one 3,999 pack (widget review finding 9a)', () => {
  assert.equal(M.budget({ build: '5in-digital', batteries: 1 }).droneParts, 57200 - 3999);
  assert.equal(M.budget({ build: '5in-analog', batteries: 6 }).droneParts, 29800 + 5 * 3999);
});

// ---- Weight class (widget review finding 5: the output must be able to change) ----

test('sub-250 builds are nano, 5-inch builds are micro; spare packs never change the weight', () => {
  assert.equal(M.budget({ build: 'sub250-analog' }).isNano, true);
  assert.equal(M.budget({ build: 'sub250-digital' }).isNano, true);
  assert.equal(M.budget({ build: '5in-analog' }).isNano, false);
  assert.equal(M.budget({ build: '5in-digital' }).isNano, false);
  for (const k of Object.keys(M.BUILDS)) {
    assert.equal(M.budget({ build: k, batteries: 1 }).auwG, M.budget({ build: k, batteries: 6 }).auwG);
  }
  assert.equal(M.NANO_LIMIT_G, 250);
});

// ---- Goggles ----

test('goggles must match the video system: analog builds take VR04 or EV800, DJI builds take DJI goggles', () => {
  assert.deepEqual(M.goggleOptions('sub250-analog'), ['vr04', 'ev800']);
  assert.deepEqual(M.goggleOptions('5in-digital'), ['n3', 'integra', 'goggles2']);
  const r = M.budget({ build: 'sub250-analog', whoop: 'kit', goggles: 'goggles2' });
  assert.equal(r.goggles, 'goggles2');
  assert.equal(r.mismatch, true);
  assert.equal(M.budget({ build: 'sub250-digital', goggles: 'vr04', whoop: 'kit' }).mismatch, true);
  assert.equal(M.budget({ build: 'sub250-analog', goggles: 'ev800' }).mismatch, false);
});

test('VR04 goggles count as free only with the whoop kit; without it the model flags noKit', () => {
  assert.equal(M.budget({ build: 'sub250-analog', whoop: 'kit', goggles: 'vr04' }).noKit, false);
  assert.equal(M.budget({ build: 'sub250-analog', whoop: 'none', goggles: 'vr04' }).noKit, true);
  assert.equal(M.defaultGoggles('sub250-analog', 'kit'), 'vr04');
  assert.equal(M.defaultGoggles('sub250-analog', 'none'), 'ev800');
  assert.equal(M.defaultGoggles('sub250-digital', 'kit'), 'n3');
  assert.equal(M.budget({ build: 'sub250-analog', whoop: 'none' }).goggles, 'ev800');
});

// ---- Edge cases and guards (widget review finding 9b–9d) ----

test('battery count is a whole number of at least 1; NaN or empty falls back to the build default', () => {
  assert.equal(M.budget({ build: 'sub250-analog', batteries: 0 }).batteries, 1);
  assert.equal(M.budget({ build: 'sub250-analog', batteries: 2.6 }).batteries, 3);
  assert.equal(M.budget({ build: 'sub250-analog', batteries: NaN }).batteries, 2);
  assert.equal(M.budget({ build: '5in-analog', batteries: 'abc' }).batteries, 1);
  assert.equal(M.budget({ build: '5in-analog', batteries: '' }).batteries, 1);
  assert.ok(Number.isFinite(M.budget({ build: 'sub250-analog', batteries: NaN }).total));
});

test('unknown build, whoop, radio, charger and tool keys fall back instead of throwing', () => {
  const r = M.budget({ build: 'nope', whoop: 'nope', radio: 'nope', charger: 'nope', tools: 'nope' });
  assert.equal(r.build, M.DEFAULT_BUILD);
  assert.equal(r.whoop, 'none');
  const get = (name) => r.items.find((i) => i[0] === name)[1];
  assert.equal(get('Radio'), M.RADIO.cheap);
  assert.equal(get('Charger'), M.CHARGER.b6);
  assert.equal(get('Tools'), M.TOOLS.rec);
  assert.doesNotThrow(() => M.budget());
});

test('items always sum to the total', () => {
  for (const k of Object.keys(M.BUILDS)) {
    const r = M.budget({ build: k, whoop: 'kitspares', batteries: 4, ...HIGH });
    assert.equal(r.items.reduce((s, i) => s + i[1], 0), r.total);
  }
});
