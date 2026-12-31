'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const M = require('./scenic-india.model.js');

/* Read the destination cards straight from the chapter, so the data the page shows is what we test. */
const HTML = fs.readFileSync(path.join(__dirname, '..', 'scenic-india.html'), 'utf8');
const CARDS = [];
const re = /<li class="card si-card ([^"]*)"([^>]*)>([\s\S]*?)<\/li>/g;
let m;
while ((m = re.exec(HTML))) {
  const attrs = {};
  m[2].replace(/([a-z-]+)="([^"]*)"/g, (x, k, v) => { attrs[k] = v; });
  CARDS.push({
    cls: m[1], body: m[3],
    id: attrs.id, region: attrs['data-region'], zone: attrs['data-zone'], permit: attrs['data-permit'],
    band: attrs['data-band'], elev: attrs['data-elev'] ? Number(attrs['data-elev']) : null,
    season: attrs['data-season'], verdict: attrs['data-verdict'], first: attrs['data-first'] === 'yes'
  });
}
const text = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const fact = (card, label) => {
  const r = new RegExp('<dt>' + label + '</dt><dd>([\\s\\S]*?)</dd>');
  const hit = card.body.match(r);
  return hit ? text(hit[1]) : null;
};

test('band thresholds: below 2,000 m, 2,000–3,500 m, above 3,500 m', () => {
  assert.strictEqual(M.bandOf(355), 'low');
  assert.strictEqual(M.bandOf(1999), 'low');
  assert.strictEqual(M.bandOf(2000), 'mid');
  assert.strictEqual(M.bandOf(3500), 'mid');
  assert.strictEqual(M.bandOf(3501), 'high');
  assert.strictEqual(M.bandOf(null), null);
});

test('season labels, including seasons that wrap past December', () => {
  assert.deepStrictEqual(M.monthRange(10, 3), [10, 11, 12, 1, 2, 3]);
  assert.strictEqual(M.seasonLabel('10,11,12,1,2,3'), 'Oct–Mar');
  assert.strictEqual(M.seasonLabel([5, 6, 7, 8, 9]), 'May–Sep');
  assert.strictEqual(M.seasonLabel('10'), 'Oct');
  assert.strictEqual(M.seasonLabel('10,11,3,4,5'), 'Oct–Nov, Mar–May');
  assert.strictEqual(M.seasonLabel(M.monthRange(1, 12)), 'All year');
  assert.deepStrictEqual(M.parseSeason('0,13,x,4'), [4]);
});

const sample = [
  { id: 'a', region: 'ladakh', zone: 'red', permit: 'yes', band: 'high', season: '5,6,7,8,9', verdict: 'off' },
  { id: 'b', region: 'karnataka', zone: 'green', permit: 'none-found', band: 'low', season: '10,11,12,1,2,3', verdict: 'ok', first: true },
  { id: 'c', region: 'himachal', zone: 'limited', permit: 'none-found', band: 'low', season: '10,11', verdict: 'ok' },
  { id: 'd', region: 'goa', zone: 'green', permit: 'none-found', band: 'low', season: '11,12,1,2,3', verdict: 'perm' }
];

test('filters combine: region groups, zone, permit, band, month, first trip', () => {
  assert.deepStrictEqual(M.summarise(sample, {}).ids, ['a', 'b', 'c', 'd']);
  assert.deepStrictEqual(M.summarise(sample, { region: 'himalaya' }).ids, ['a', 'c']);
  assert.deepStrictEqual(M.summarise(sample, { region: 'rest' }).ids, ['b', 'd']);
  assert.deepStrictEqual(M.summarise(sample, { region: 'goa' }).ids, ['d']);
  assert.deepStrictEqual(M.summarise(sample, { zone: 'red' }).ids, ['a']);
  assert.deepStrictEqual(M.summarise(sample, { permit: 'yes' }).ids, ['a']);
  assert.deepStrictEqual(M.summarise(sample, { band: 'low', month: 1 }).ids, ['b', 'd']);
  assert.deepStrictEqual(M.summarise(sample, { month: 7 }).ids, ['a']);
  assert.deepStrictEqual(M.summarise(sample, { firstTrip: true }).ids, ['b'], 'only flagged places are first-trip picks');
  assert.deepStrictEqual(M.summarise(sample, { verdict: 'ok' }).ids, ['b', 'c']);
  assert.deepStrictEqual(M.summarise(sample, { verdict: 'perm' }).ids, ['d']);
  assert.deepStrictEqual(M.summarise(sample, { region: 'himalaya', zone: 'green' }).ids, []);
});

test('summary counts and the sentence it produces', () => {
  const s = M.summarise(sample, {});
  assert.deepStrictEqual([s.total, s.shown, s.green, s.limited, s.red, s.closed, s.open], [4, 4, 2, 1, 1, 1, 2]);
  assert.strictEqual(M.verdictSentence(s), 'Of these 4 places, 1 were red or in the border band, 1 were green but closed or needing permission, and 2 were open with checks, on 27 Nov 2026.');
  assert.match(M.verdictSentence(M.summarise(sample, { region: 'goa' })), /^This place was green but closed or needing permission/);
  assert.match(M.verdictSentence(M.summarise(sample, { region: 'karnataka' })), /^This place was open with checks/);
  assert.match(M.verdictSentence(M.summarise(sample, { region: 'kutch' })), /No place matches/);
});

test('validatePlace catches bad data', () => {
  assert.deepStrictEqual(M.validatePlace(sample[0]), []);
  assert.ok(M.validatePlace({ id: 'x', region: 'mars', zone: 'blue', permit: 'maybe', band: 'low', season: '', verdict: 'ok' }).length >= 4);
  assert.ok(M.validatePlace({ id: 'y', region: 'goa', zone: 'red', permit: 'yes', band: 'low', season: '1', verdict: 'ok' })
    .some((e) => /off-limits/.test(e)));
  assert.ok(M.validatePlace({ id: 'z', region: 'goa', zone: 'green', permit: 'yes', band: 'low', elev: 3000, season: '1', verdict: 'ok' })
    .some((e) => /does not fit/.test(e)));
  /* A first-trip pick must be green, low, outside the Himalaya, and open or permission-only. */
  assert.deepStrictEqual(M.validatePlace({ id: 'f1', region: 'kerala', zone: 'green', permit: 'none-found', band: 'low', season: '1', verdict: 'perm', first: true }), []);
  for (const bad of [
    { region: 'himachal', zone: 'green', band: 'low', verdict: 'ok' },
    { region: 'goa', zone: 'limited', band: 'low', verdict: 'ok' },
    { region: 'goa', zone: 'green', band: 'mid', verdict: 'ok' },
    { region: 'goa', zone: 'green', band: 'low', verdict: 'off' }
  ]) {
    const p = Object.assign({ id: 'f2', permit: 'none-found', season: '1', first: true }, bad);
    assert.ok(M.validatePlace(p).some((e) => /first-trip pick/.test(e)), JSON.stringify(bad));
  }
});

/* ---- The chapter's own cards ---- */

test('the chapter lists 39 destination cards with unique ids', () => {
  assert.strictEqual(CARDS.length, 39);
  assert.strictEqual(new Set(CARDS.map((c) => c.id)).size, CARDS.length);
  assert.match(HTML, /all 39 places are listed below/);
});

test('every card has valid data, and its colour class matches its zone', () => {
  for (const c of CARDS) {
    assert.deepStrictEqual(M.validatePlace(c), [], c.id);
    assert.ok(c.cls.includes('si-card--' + c.zone), c.id + ' colour class');
    assert.ok(c.body.includes('si-chip--' + c.zone), c.id + ' chip');
  }
});

test('every card is dated, shows its season label, and red cards give a green alternative nearby', () => {
  for (const c of CARDS) {
    assert.ok(c.body.includes('27 Nov 2026'), c.id + ' needs the check date');
    assert.strictEqual(fact(c, 'Best season'), M.seasonLabel(c.season), c.id + ' season label');
    for (const label of ['Place verdict', 'Height', 'Permits', 'Check before going', 'Connectivity']) {
      assert.ok(fact(c, label), c.id + ' needs "' + label + '"');
    }
    if (c.zone === 'red') assert.ok(fact(c, 'Green alternative nearby'), c.id + ' needs a green alternative nearby');
    assert.ok(!c.body.includes('Lawful alternative'), c.id + ': nothing is lawful today, never label a place "lawful"');
    /* verdict and alternative stay visible; the rest sits in a native <details> */
    assert.match(c.body, /<details class="si-more">\s*<summary>Trip details<\/summary>[\s\S]*<dt>Height<\/dt>/, c.id + ' trip details');
    assert.ok(c.body.indexOf('<dt>Place verdict</dt>') < c.body.indexOf('<details'), c.id + ' verdict is visible');
    if (c.elev != null) assert.ok(fact(c, 'Height').includes(c.elev.toLocaleString('en-IN')), c.id + ' height text');
  }
});

test('both halves of India are covered, with the regions the chapter promises', () => {
  const regions = new Set(CARDS.map((c) => c.region));
  for (const r of M.REGIONS) assert.ok(regions.has(r.id), 'no card for ' + r.id);
  assert.ok(CARDS.filter((c) => M.regionGroup(c.region) === 'himalaya').length >= 15);
  assert.ok(CARDS.filter((c) => M.regionGroup(c.region) === 'rest').length >= 12);
});

test('first-trip picks are Coorg, Munnar, the Sahyadri ghats and Goa, none in the Himalaya (decision 002)', () => {
  const firsts = M.summarise(CARDS, { firstTrip: true }).ids;
  assert.deepStrictEqual(firsts.slice().sort(), ['dest-coorg', 'dest-ghats', 'dest-goa', 'dest-munnar']);
  for (const id of firsts) {
    const c = CARDS.find((x) => x.id === id);
    assert.strictEqual(M.regionGroup(c.region), 'rest', id + ' must be outside the Himalaya');
    assert.ok(c.zone === 'green' && c.band === 'low' && (c.verdict === 'ok' || c.verdict === 'perm'), id);
  }
});

test('the full set reads 17 red, 9 green but closed, 13 open with checks', () => {
  const s = M.summarise(CARDS, {});
  assert.deepStrictEqual([s.shown, s.red, s.closed, s.open], [39, 17, 9, 13]);
  assert.match(M.verdictSentence(s), /Of these 39 places, 17 were red or in the border band, 9 were green but closed or needing permission, and 13 were open with checks/);
});

test('the famous red places from the dossiers are red on the page', () => {
  for (const id of ['dest-leh', 'dest-pangong', 'dest-kargil', 'dest-gulmarg', 'dest-tabo', 'dest-nainital', 'dest-gangtok',
    'dest-darjeeling', 'dest-tawang', 'dest-jaisalmer', 'dest-frontier', 'dest-rajforts', 'dest-sohra', 'dest-andaman', 'dest-lakshadweep']) {
    const c = CARDS.find((x) => x.id === id);
    assert.ok(c, id + ' missing');
    assert.strictEqual(c.zone, 'red', id);
  }
  /* Green on the map but closed by other layers: the "green over a monument or park" lesson. */
  for (const id of ['dest-vof', 'dest-hampi']) {
    const c = CARDS.find((x) => x.id === id);
    assert.strictEqual(c.zone, 'green', id);
    assert.strictEqual(c.verdict, 'off', id);
  }
});

test('the page carries the "Flying lawfully today" paragraph and the re-check warning', () => {
  assert.match(HTML, /callout callout--legal[\s\S]{0,200}Flying lawfully today \(as of 27 November 2026\)\./);
  assert.match(HTML, /So today you cannot lawfully fly your own drone outdoors anywhere in India, green zones and private land included\./);
  assert.match(HTML, /href="https:\/\/digitalsky\.aai\.aero\/digital-sky-map"/);
  assert.match(HTML, /400 ft \(120 m\)/);
  /* The one-line version sits as a legal callout in the finder, before the cards. */
  const oneLine = 'As of 27 Nov 2026 DGCA has suspended registration of drones without a type certificate, so no hobby drone (whoop or self-build) can be flown outdoors lawfully in India; indoor flying is legally unsettled.';
  const finder = HTML.slice(HTML.indexOf('id="dest-finder"'), HTML.indexOf('id="dest-list"'));
  assert.ok(finder.includes('callout callout--legal') && finder.includes(oneLine), 'finder legal line');
  /* The full paragraph also opens "Your first scenic trip". */
  const firstTrip = HTML.slice(HTML.indexOf('id="first-trip"'), HTML.indexOf('id="check-yourself"'));
  assert.match(firstTrip, /callout callout--legal[\s\S]{0,200}Flying lawfully today \(as of 27 November 2026\)\./);
});
