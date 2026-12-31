'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('./indian-drone-law.model.js');
const row = (r, id) => r.rows.find((x) => x.id === id);

test('class boundaries follow Rule 5', () => {
  assert.strictEqual(M.classOf(250), 'nano');
  assert.strictEqual(M.classOf(250.1), 'micro');
  assert.strictEqual(M.classOf(2000), 'micro');
  assert.strictEqual(M.classOf(2001), 'small');
  assert.strictEqual(M.classOf(25000), 'small');
  assert.strictEqual(M.classOf(25001), 'medium');
  assert.strictEqual(M.classOf(150001), 'large');
});

test('weight is the sum of bare quad, battery and camera', () => {
  const r = M.evaluate({ bare: 150, battery: 70, camera: 40, purpose: 'fun' });
  assert.strictEqual(r.weight, 260);
  assert.strictEqual(r.cls, 'micro');
  assert.strictEqual(r.nanoMargin, -10);
});

test('a camera can push a nano into micro', () => {
  assert.strictEqual(M.evaluate({ bare: 150, battery: 70, camera: 0, purpose: 'fun' }).cls, 'nano');
  assert.strictEqual(M.evaluate({ bare: 150, battery: 70, camera: 60, purpose: 'fun' }).cls, 'micro');
});

test('nano needs no TC, RPC or insurance, even when paid', () => {
  const r = M.evaluate({ bare: 100, battery: 40, camera: 0, purpose: 'paid', goggles: true });
  assert.strictEqual(row(r, 'tc').level, 'good');
  assert.strictEqual(row(r, 'rpc').level, 'good');
  assert.strictEqual(row(r, 'insurance').level, 'good');
});

test('non-commercial micro: no RPC; TC depends on goggles and spotter', () => {
  const base = { bare: 400, battery: 150, camera: 0, purpose: 'fun' };
  assert.strictEqual(row(M.evaluate(base), 'rpc').level, 'good');
  assert.strictEqual(row(M.evaluate(base), 'tc').level, 'good');
  assert.strictEqual(row(M.evaluate({ ...base, goggles: true }), 'tc').level, 'bad');
  assert.strictEqual(row(M.evaluate({ ...base, goggles: true, spotter: true }), 'tc').level, 'warn');
});

test('commercial micro needs an RPC and a TC', () => {
  const r = M.evaluate({ bare: 400, battery: 150, camera: 0, purpose: 'paid' });
  assert.strictEqual(row(r, 'rpc').level, 'bad');
  assert.strictEqual(row(r, 'tc').level, 'bad');
});

test('over 2 kg always needs an RPC; every class gets the UIN and always rows', () => {
  const r = M.evaluate({ bare: 2500, battery: 0, camera: 0, purpose: 'fun' });
  assert.strictEqual(r.cls, 'small');
  assert.strictEqual(row(r, 'rpc').level, 'bad');
  assert.ok(row(r, 'uin'));
  assert.ok(row(r, 'always'));
});

test('bad input is treated as zero', () => {
  const r = M.evaluate({ bare: 'x', battery: -5, camera: undefined });
  assert.strictEqual(r.weight, 0);
  assert.strictEqual(r.cls, 'nano');
});

/* v2 (27 Nov 2026): tests for the fixes in the widget and fact reviews. */

test('exactly 250 g is nano with zero margin; 255 g is micro, 5 g over', () => {
  const a = M.evaluate({ bare: 180, battery: 70, camera: 0 });
  assert.strictEqual(a.cls, 'nano');
  assert.strictEqual(a.nanoMargin, 0);
  const b = M.evaluate({ bare: 185, battery: 70, camera: 0 });
  assert.strictEqual(b.cls, 'micro');
  assert.strictEqual(b.nanoMargin, -5);
});

test('UIN row is blocked for every class, dated 27 Nov 2026, with the one-line flying-today text and the email route', () => {
  for (const bare of [100, 400, 3000]) {
    const u = row(M.evaluate({ bare, battery: 0, camera: 0 }), 'uin');
    assert.strictEqual(u.level, 'bad');
    assert.strictEqual(u.tag, 'Blocked');
    assert.ok(u.text.includes(M.FLYING_TODAY));
    assert.ok(u.text.includes('email route'));
    assert.ok(!u.text.includes('15 Nov'));
  }
  assert.ok(M.FLYING_TODAY.startsWith('As of 27 Nov 2026 DGCA has suspended registration'));
  assert.ok(M.FLYING_TODAY.includes('indoor flying is legally unsettled'));
});

test('insurance: required for micro and above (CF-09 wording, tag Required); OK for nano', () => {
  const micro = row(M.evaluate({ bare: 400, battery: 150 }), 'insurance');
  assert.strictEqual(micro.level, 'warn');
  assert.strictEqual(micro.tag, 'Required');
  assert.strictEqual(micro.text, 'The Rules require third-party insurance for micro drones (Rule 44); we found no enforcement against hobbyists.');
  assert.ok(!/expected|implication/i.test(micro.text));
  const small = row(M.evaluate({ bare: 3000 }), 'insurance');
  assert.strictEqual(small.tag, 'Required');
  const nano = row(M.evaluate({ bare: 100, battery: 40 }), 'insurance');
  assert.strictEqual(nano.level, 'good');
  assert.strictEqual(nano.tag, 'OK');
});

test('goggles row, all four nano/micro and spotter cases', () => {
  const g = (bare, spotter) => row(M.evaluate({ bare, battery: 0, goggles: true, spotter }), 'goggles');
  assert.deepStrictEqual([g(200, true).level, g(200, true).tag], ['good', 'OK']);
  assert.deepStrictEqual([g(200, false).level, g(200, false).tag], ['warn', 'Careful']);
  assert.ok(g(200, false).text.includes('4 Jul 2026'));
  assert.deepStrictEqual([g(500, true).level, g(500, true).tag], ['warn', 'Careful']);
  assert.deepStrictEqual([g(500, false).level, g(500, false).tag], ['bad', 'Do not']);
  const eye = row(M.evaluate({ bare: 500, goggles: false, spotter: true }), 'goggles');
  assert.strictEqual(eye.level, 'good');
});

test('goggles on a nano never cost the type certificate, even when paid', () => {
  for (const spotter of [true, false]) {
    const t = row(M.evaluate({ bare: 150, battery: 70, goggles: true, spotter, purpose: 'paid' }), 'tc');
    assert.strictEqual(t.level, 'good');
    assert.strictEqual(t.tag, 'OK');
  }
});

test('medium and large: TC needed (model stops at 25 kg) and RPC needed', () => {
  for (const bare of [30000, 200000]) {
    const r = M.evaluate({ bare, purpose: 'fun' });
    assert.strictEqual(row(r, 'tc').level, 'bad');
    assert.ok(row(r, 'tc').text.includes('stops at 25 kg'));
    assert.strictEqual(row(r, 'rpc').level, 'bad');
  }
});

test('small (2-25 kg) for fun, flown by eye: TC OK as a model, but RPC needed', () => {
  const r = M.evaluate({ bare: 3000, purpose: 'fun', goggles: false });
  assert.strictEqual(r.cls, 'small');
  assert.strictEqual(row(r, 'tc').level, 'good');
  assert.strictEqual(row(r, 'rpc').level, 'bad');
});

test('paid takes precedence over goggles in the TC text', () => {
  const t = row(M.evaluate({ bare: 400, battery: 150, purpose: 'paid', goggles: true }), 'tc');
  assert.strictEqual(t.level, 'bad');
  assert.ok(t.text.includes('monetised'));
  assert.ok(!t.text.includes('goggles alone'));
});

test('tags are words from the model: Needed, Unsettled, Do not, Careful, Blocked, OK; none on the always row', () => {
  const micro = M.evaluate({ bare: 400, battery: 150, purpose: 'fun', goggles: true, spotter: true });
  assert.strictEqual(row(micro, 'tc').tag, 'Unsettled');
  const paid = M.evaluate({ bare: 400, battery: 150, purpose: 'paid' });
  assert.strictEqual(row(paid, 'tc').tag, 'Needed');
  assert.strictEqual(row(paid, 'rpc').tag, 'Needed');
  for (const r of [micro, paid]) {
    for (const x of r.rows) {
      if (x.level) assert.ok(typeof x.tag === 'string' && x.tag.length > 0, x.id);
      else assert.strictEqual(x.tag, null);
    }
  }
});

test('always row says it applies once the drone has a UIN, and includes police orders', () => {
  const a = row(M.evaluate({ bare: 150 }), 'always');
  assert.ok(a.text.startsWith('Once it has a UIN:'));
  assert.ok(a.text.includes('police orders'));
  assert.ok(a.text.includes('48 hours'));
});

test('summary names every blocker for the screen-reader note', () => {
  const nano = M.evaluate({ bare: 150, battery: 70, goggles: true });
  assert.strictEqual(nano.summary, 'Not yet: Registration (UIN) (blocked).');
  const paid = M.evaluate({ bare: 400, battery: 150, purpose: 'paid', goggles: true });
  assert.ok(paid.summary.includes('Type certificate (needed)'));
  assert.ok(paid.summary.includes('Pilot certificate (RPC) (needed)'));
  assert.ok(paid.summary.includes('Goggles and line of sight (do not)'));
});

test('non-finite input does not throw and keeps the margin finite', () => {
  const inf = M.evaluate({ bare: Infinity, battery: 0, camera: 0 });
  assert.strictEqual(inf.cls, 'large');
  assert.ok(Number.isFinite(inf.weight));
  assert.ok(Number.isFinite(inf.nanoMargin));
  const nan = M.evaluate({ bare: NaN, battery: 70, camera: -Infinity });
  assert.strictEqual(nan.weight, 70);
  assert.strictEqual(nan.cls, 'nano');
  assert.doesNotThrow(() => M.evaluate());
});
