'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { fmt, math } = require('../../site/assets/js/widgets.js');

test('Indian digit grouping', () => {
  assert.equal(fmt.groupIndian('1'), '1');
  assert.equal(fmt.groupIndian('999'), '999');
  assert.equal(fmt.groupIndian('1000'), '1,000');
  assert.equal(fmt.groupIndian('150000'), '1,50,000');
  assert.equal(fmt.groupIndian('1234567'), '12,34,567');
  assert.equal(fmt.groupIndian('123456789'), '12,34,56,789');
});

test('num() formats with Indian grouping and decimals', () => {
  assert.equal(fmt.num(150000), '1,50,000');
  assert.equal(fmt.num(1234567.891, 2), '12,34,567.89');
  assert.equal(fmt.num(3.14159), '3.1');
  assert.equal(fmt.num(42), '42');
  assert.equal(fmt.num(-1500), '−1,500');
  assert.equal(fmt.num(-0.01, 1), '0.0');
  assert.equal(fmt.num(NaN), '–');
  assert.equal(fmt.num(Infinity), '–');
});

test('inr() and inrShort()', () => {
  assert.equal(fmt.inr(150000), '₹1,50,000');
  assert.equal(fmt.inr(899), '₹899');
  assert.equal(fmt.inr(1999.5), '₹2,000');
  assert.equal(fmt.inr(-2500), '−₹2,500');
  assert.equal(fmt.inrShort(150000), '₹1.5 lakh');
  assert.equal(fmt.inrShort(100000), '₹1 lakh');
  assert.equal(fmt.inrShort(2500000), '₹25 lakh');
  assert.equal(fmt.inrShort(25000000), '₹2.5 crore');
  assert.equal(fmt.inrShort(45000), '₹45,000');
});

test('sig() rounds to significant figures', () => {
  assert.equal(fmt.sig(1234.5, 3), 1230);
  assert.equal(fmt.sig(0.012345, 2), 0.012);
  assert.equal(fmt.sig(0, 3), 0);
});

test('niceTicks() gives round, covering ticks', () => {
  assert.deepEqual(math.niceTicks(0, 100, 5), [0, 20, 40, 60, 80, 100]);
  assert.deepEqual(math.niceTicks(0, 1, 5), [0, 0.2, 0.4, 0.6, 0.8, 1]);
  const t = math.niceTicks(0, 2300, 5);
  assert.equal(t[0], 0);
  assert.ok(t.length >= 4 && t.length <= 8);
  assert.deepEqual(math.niceTicks(5, 5), [5]);
});

test('clamp and lerp', () => {
  assert.equal(math.clamp(5, 0, 3), 3);
  assert.equal(math.clamp(-1, 0, 3), 0);
  assert.equal(math.lerp(0, 10, 0.25), 2.5);
});

test('readoutSpeech builds the announced sentence', () => {
  assert.equal(fmt.readoutSpeech('Flight time', '7', 'min', null, null), 'Flight time 7 min');
  assert.equal(fmt.readoutSpeech('Thrust', '1.4', '', 'bad', 'too low'), 'Thrust 1.4, problem. too low');
  assert.equal(fmt.readoutSpeech('Cost', '–', undefined, 'warn'), 'Cost –, warning');
});
