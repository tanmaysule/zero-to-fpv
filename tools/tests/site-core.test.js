'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const FPV = require('../../site/assets/js/site.js');

const index = {
  pages: [
    { u: 'chapters/power-and-batteries.html', t: 'Power: electricity, batteries and flight time', k: 'chapter', s: [
      ['', '', 'Volts, amps and watt-hours in plain English.'],
      ['Why LiPo batteries catch fire', 'lipo-fire', 'A damaged LiPo can go into thermal runaway <script>.'],
      ['Flight time', 'flight-time', 'Most 5-inch flights last three to five minutes.'],
    ] },
    { u: 'library/simulators.html', t: 'Simulators', k: 'library', s: [['Which simulators are maintained', 'which', 'Liftoff costs ₹899 on Steam India.']] },
  ],
};

test('slugify makes stable ids', () => {
  assert.equal(FPV.util.slugify('What this means for you'), 'what-this-means-for-you');
  assert.equal(FPV.util.slugify('Costs in ₹ & taxes'), 'costs-in-rs-and-taxes');
  assert.equal(FPV.util.slugify('Café — déjà vu'), 'cafe-deja-vu');
  assert.equal(FPV.util.slugify('!!!'), 'section');
});

test('search requires every token and ranks heading hits first', () => {
  const hits = FPV.search.run(index, 'lipo fire');
  assert.equal(hits[0].url, 'chapters/power-and-batteries.html#lipo-fire');
  assert.equal(FPV.search.run(index, 'lipo unicorn').length, 0);
  const sim = FPV.search.run(index, 'liftoff');
  assert.equal(sim[0].url, 'library/simulators.html#which');
  assert.deepEqual(FPV.search.run(index, ' '), []);
  assert.deepEqual(FPV.search.run(null, 'x'), []);
});

test('search snippet escapes HTML and marks matches', () => {
  const s = FPV.search.snippet('A damaged LiPo can go into thermal runaway <script>.', 'lipo', 200);
  assert.ok(s.includes('<mark>LiPo</mark>'));
  assert.ok(s.includes('&lt;script&gt;'));
  assert.ok(!s.includes('<script>'));
});

test('chapter neighbours follow course order', () => {
  const course = { chapters: [{ id: 'b', order: 2 }, { id: 'a', order: 1 }, { id: 'c', order: 3 }] };
  const n = FPV.course.neighbours(course, 'b');
  assert.equal(n.prev.id, 'a');
  assert.equal(n.next.id, 'c');
  assert.equal(n.index, 1);
  assert.equal(FPV.course.neighbours(course, 'a').prev, null);
  assert.equal(FPV.course.neighbours(course, 'c').next, null);
});

test('sortValue reads numbers out of table cells', () => {
  assert.equal(FPV.util.sortValue('₹1,50,000'), 150000);
  assert.equal(FPV.util.sortValue('650 g'), 650);
  assert.equal(FPV.util.sortValue('−3.5'), -3.5);
  assert.equal(FPV.util.sortValue('Tiny whoop'), null);
});
