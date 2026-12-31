'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('./sizes-weights-flight-times.model.js');

function build(quad, pack, camera, extras) {
  return m.auw({ dry: m.QUADS[quad].dry, pack: m.PACKS[pack || m.QUADS[quad].pack].g, camera: m.CAMERAS[camera || 'none'].g, extras: extras || 0 });
}

test('auw adds the four parts and ignores junk', () => {
  assert.equal(m.auw({ dry: 100, pack: 50, camera: 10, extras: 5 }), 165);
  assert.equal(m.auw({ dry: 100, pack: -5, camera: NaN }), 100);
  assert.equal(m.auw(), 0);
});

test('Rule 5 boundaries: the boundary weight belongs to the lighter class', () => {
  assert.equal(m.indiaClass(250).id, 'nano');
  assert.equal(m.indiaClass(250.1).id, 'micro');
  assert.equal(m.indiaClass(2000).id, 'micro');
  assert.equal(m.indiaClass(2000.5).id, 'small');
  assert.equal(m.indiaClass(25000).id, 'small');
  assert.equal(m.indiaClass(150000).id, 'medium');
  assert.equal(m.indiaClass(175000).id, 'large');
});

test('indiaClass edge inputs: junk counts as 0 g (nano); Infinity is large', () => {
  assert.equal(m.indiaClass(0).id, 'nano');
  assert.equal(m.indiaClass(-5).id, 'nano');
  assert.equal(m.indiaClass(NaN).id, 'nano');
  assert.equal(m.indiaClass(undefined).id, 'nano');
  assert.equal(m.indiaClass(Infinity).id, 'large'); // bug fixed in v2: used to return nano
});

test('float sums are rounded once, so the readout and the class agree (v2 fix)', () => {
  // 214 + 8.2 + 27.8 is 250.00000000000003 in floating point: it must read 250 g and stay nano.
  const t = m.auw({ dry: 214, pack: 8.2, camera: 27.8 });
  assert.equal(t, 250);
  assert.equal(m.indiaClass(t).id, 'nano');
  // 249.96 g would display as "250.0 g"; it is rounded to 250 and classed nano, matching the display.
  assert.equal(m.auw({ dry: 249.96 }), 250);
  assert.equal(m.indiaClass(m.auw({ dry: 249.96 })).id, 'nano');
  assert.equal(m.auw({ dry: 250.04 }), 250);
  assert.equal(m.indiaClass(m.auw({ dry: 250.06 })).id, 'micro');
  // every reachable slider/preset combination: the displayed one-decimal total classifies like the total
  for (let dry = 10; dry <= 1300; dry++) {
    for (const p of Object.values(m.PACKS)) {
      for (const c of Object.values(m.CAMERAS)) {
        for (const ex of [0, 1, 7, 33, 150]) {
          const total = m.auw({ dry, pack: p.g, camera: c.g, extras: ex });
          assert.equal(m.indiaClass(Number(total.toFixed(1))).id, m.indiaClass(total).id);
        }
      }
    }
  }
});

test('dossier worked examples', () => {
  // Seeker3 + 4S 720 LiHV: 245 g (nano); with a 4S 850 LiPo: about 273 g (micro)
  assert.ok(Math.abs(build('seeker3', '4s720') - 245) < 1);
  assert.equal(m.indiaClass(build('seeker3', '4s720')).id, 'nano');
  assert.ok(Math.abs(build('seeker3', '4s850') - 273.4) < 0.1);
  assert.equal(m.indiaClass(build('seeker3', '4s850')).id, 'micro');
  // Seeker3 + Osmo Nano on the small pack: about 297 g
  assert.ok(Math.abs(build('seeker3', '4s720', 'nano') - 296.7) < 0.1);
  // Helion10 on 6S2P 8000 Li-ion: 1,912 g; with a HERO13: about 2,071 g, which crosses 2 kg
  assert.equal(build('helion', '6s8000'), 1912);
  assert.equal(m.indiaClass(build('helion', '6s8000')).id, 'micro');
  assert.equal(build('helion', '6s8000', 'hero13'), 2071);
  assert.equal(m.indiaClass(build('helion', '6s8000', 'hero13')).id, 'small');
  // 65 mm whoop: about 26 g
  assert.ok(Math.abs(build('whoop65', '1s320') - 26) < 0.1);
});

test('this guide’s builds and whoop (sub-250-build-2026 §4.2; beginner-products-2026 Table A)', () => {
  // Build B (analog): about 214 g with a Tattu 4S 850 (range 205–225 g): nano
  assert.equal(build('buildB'), 214);
  assert.equal(m.indiaClass(build('buildB')).id, 'nano');
  // Build A (O4 Pro): about 217 g on a 4S 680 LiHV (nano), about 253 g on a Tattu 850 (micro)
  assert.ok(Math.abs(build('buildA') - 217) < 1);
  assert.equal(m.indiaClass(build('buildA')).id, 'nano');
  assert.equal(build('buildA', '4s850t'), 253);
  assert.equal(m.indiaClass(build('buildA', '4s850t')).id, 'micro');
  // Aquila20 kit: 120.4 g measured, 122 g maker spec
  assert.ok(Math.abs(build('aquila20') - 120.4) < 0.1);
  assert.equal(m.indiaClass(build('aquila20')).id, 'nano');
});

test('Pavo20 preset uses a pack the dossier lists (v2 fix: was an unsourced 4S 720)', () => {
  assert.equal(m.QUADS.pavo.pack, '4s680');
  assert.ok(Math.abs(build('pavo') - 176.9) < 1); // reviewer scale: 176.9 g with a 4S 680
  assert.ok(Math.abs(build('pavo', '4s580') - 168.3) < 0.1); // and 168.3 g with a 4S 580
});

test('typical 5-inch preset lies in the canonical 550–710 g range (CF-35)', () => {
  const t = build('five');
  assert.equal(t, 617);
  assert.ok(t >= 550 && t <= 710);
});

test('Explorer LR4 stays within a few grams of the reviewer scale (239 / 266 / 365 g)', () => {
  assert.ok(Math.abs(build('explorer', '4s720') - 239) < 2);
  assert.ok(Math.abs(build('explorer', '4s850') - 266) < 2);
  assert.ok(Math.abs(build('explorer', '4sli') - 365) < 7);
});

test('readout: no stale class note once a build is far over the lower limit (v2 fix)', () => {
  const near = m.readout(build('seeker3', '4s850'));
  assert.equal(near.cls.id, 'micro');
  assert.equal(near.classNote, '23 g over the nano limit of 250 g');
  const far = m.readout(build('five'));
  assert.equal(far.cls.id, 'micro');
  assert.equal(far.classNote, ''); // a string, so the widget clears the old note
  assert.equal(typeof m.readout(10).classNote, 'string');
  assert.equal(m.readout(build('helion', '6s8000', 'hero13')).classNote, ''); // 71 g over: more than 60 g, no note
  assert.equal(m.readout(build('helion', '6s8000', 'hero', 10)).classNote, '8 g over the micro limit of 2 kg');
});

test('readout: room says which class comes next and switches to kg for big numbers (v2 fix)', () => {
  const seeker = m.readout(build('seeker3', '4s720'));
  assert.equal(seeker.roomText, '5.3 g');
  assert.equal(seeker.roomLevel, 'warn');
  assert.match(seeker.roomNote, /makes it micro$/);
  const buildB = m.readout(build('buildB'));
  assert.equal(buildB.roomText, '36 g');
  assert.equal(buildB.roomLevel, null);
  assert.equal(buildB.roomNote, 'before it becomes micro');
  const helion = m.readout(build('helion', '6s8000'));
  assert.equal(helion.roomText, '88 g');
  assert.equal(helion.roomNote, 'before it becomes small');
  const lifted = m.readout(build('helion', '6s8000', 'hero13'));
  assert.equal(lifted.roomText, '22.9 kg');
  assert.equal(lifted.roomNote, 'before it becomes medium');
  const exact = m.readout(250);
  assert.equal(exact.cls.id, 'nano');
  assert.equal(exact.roomText, '0 g');
  const large = m.readout(200000);
  assert.equal(large.cls.id, 'large');
  assert.equal(large.room, null);
  assert.equal(typeof large.roomNote, 'string');
});

test('limitText and gramsText', () => {
  assert.equal(m.limitText(250), '250 g');
  assert.equal(m.limitText(2000), '2 kg');
  assert.equal(m.limitText(25000), '25 kg');
  assert.equal(m.gramsText(0.4), '0.4 g');
  assert.equal(m.gramsText(23.4), '23 g');
  assert.equal(m.gramsText(5), '5 g');
});

test('marginUnder and segments and axisMax', () => {
  assert.equal(m.marginUnder(245, 250), 5);
  assert.equal(m.marginUnder(273.4, 250), -23.4);
  const s = m.segments({ dry: 178, pack: 67, camera: 0, extras: 3 });
  assert.deepEqual(s.map((x) => x.key), ['dry', 'pack', 'extras']);
  assert.equal(m.axisMax(100), 300);
  assert.ok(Math.abs(m.axisMax(1000) - 1100) < 1e-9);
});

test('every preset names a real pack and camera (custom keeps the reader’s values)', () => {
  for (const [id, q] of Object.entries(m.QUADS)) {
    if (id === 'custom') { assert.equal(q.dry, null); continue; }
    assert.ok(m.PACKS[q.pack], q.label);
    assert.ok(m.CAMERAS[q.camera], q.label);
    assert.ok(q.dry >= 10 && q.dry <= 1300, q.label + ' fits the slider');
  }
});
