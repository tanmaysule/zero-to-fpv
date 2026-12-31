'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { convert, statusInfo } = require('../build-library.js');
const { run } = require('../check-site.js');

test('markdown: headings, emphasis, code, escaping', () => {
  const { html, title } = convert('# Title\n\n## A *small* **test**\n\nText with `a<x` and <b>tags</b> & more.\n');
  assert.equal(title, 'Title');
  assert.ok(html.includes('<h1 id="title">Title</h1>'));
  assert.ok(html.includes('<h2 id="a-small-test">A <em>small</em> <strong>test</strong></h2>'));
  assert.ok(html.includes('<code>a&lt;x</code>'));
  assert.ok(html.includes('&lt;b&gt;tags&lt;/b&gt; &amp; more'));
});

test('markdown: lists, nested lists and tables', () => {
  const md = '- one\n- two\n  - two-a\n  - two-b\n- three\n\n1. first\n2. second\n\n| A | B |\n|---|--:|\n| x | 1 |\n| y | 2 |\n';
  const { html } = convert(md);
  assert.ok(html.includes('<ul><li>one</li><li>two<ul><li>two-a</li><li>two-b</li></ul></li><li>three</li></ul>'), html);
  assert.ok(html.includes('<ol><li>first</li><li>second</li></ol>'));
  assert.ok(html.includes('<div class="table-wrap"><table class="table">'));
  assert.ok(html.includes('<th scope="col" style="text-align:right">B</th>'));
  assert.ok(html.includes('<td>y</td><td style="text-align:right">2</td>'));
});

test('markdown: links, bare URLs, citations and source entries', () => {
  const md = 'See [the rules](https://example.org/a?b=1&c=2) and https://example.com/x. Relative [notes](../notes.md) stay text. Cited [S1][S2] and [S1 (note), S9].\n\n[S1] Source one — https://example.org/one\n     Accessed: 2026-11-15\n';
  const { html } = convert(md);
  assert.ok(html.includes('<a href="https://example.org/a?b=1&amp;c=2" target="_blank" rel="noopener noreferrer">the rules</a>'));
  assert.ok(html.includes('<a href="https://example.com/x" target="_blank" rel="noopener noreferrer">https://example.com/x</a>.'));
  assert.ok(html.includes('Relative notes stay text'));
  assert.ok(html.includes('<a class="cite" href="#s1">S1</a>'));
  assert.ok(!html.includes('href="#s2"'), 'S2 has no entry, so it is not linked');
  assert.ok(html.includes('[<a class="cite" href="#s1">S1</a> (note), S9]'));
  assert.ok(html.includes('<p class="md-source" id="s1"><strong>[S1]</strong> Source one'));
  assert.ok(html.includes('<br>Accessed: 2026-11-15'));
});

test('dossier status labels', () => {
  assert.equal(statusInfo('in-review').kind, 'draft');
  assert.equal(statusInfo('draft-v1 (unreviewed)').kind, 'draft');
  assert.equal(statusInfo('v1-checked').kind, 'checked');
  assert.equal(statusInfo('final').kind, 'reviewed');
  assert.equal(statusInfo('final-with-open-issues').label, 'Reviewed, with open issues');
  assert.equal(statusInfo('').kind, 'draft');
});

test('check-site catches wrong case, root-absolute URLs, bad external links and anchors', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpv-check-'));
  fs.mkdirSync(path.join(dir, 'chapters'));
  fs.writeFileSync(path.join(dir, 'chapters', 'flight-modes.html'), '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>x</title></head><body><h1 id="top">x</h1></body></html>');
  fs.writeFileSync(path.join(dir, 'index.html'), [
    '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>Home</title></head><body><h1>Home</h1>',
    '<a href="chapters/Flight-Modes.html">wrong case</a>',
    '<a href="chapters/flight-modes.html#top">ok</a>',
    '<a href="chapters/flight-modes.html#nope">bad anchor</a>',
    '<a href="/chapters/flight-modes.html">root absolute</a>',
    '<a href="https://example.org/">no target</a>',
    '<a href="https://example.org/" target="_blank" rel="noopener noreferrer">fine</a>',
    '<img src="chapters/flight-modes.html">',
    '<!-- <a href="ignored-in-comment.html">x</a> -->',
    '</body></html>'].join('\n'));
  const r = run(dir);
  const all = r.errors.join('\n');
  assert.match(all, /wrong case: "Flight-Modes\.html" should be "flight-modes\.html"/);
  assert.match(all, /anchor "#nope" not found/);
  assert.match(all, /root-absolute URL/);
  assert.match(all, /external link needs target="_blank"/);
  assert.match(all, /<img> without alt/);
  assert.doesNotMatch(all, /ignored-in-comment/);
  assert.doesNotMatch(all, /#top/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('staleRechecks flags only past or malformed data-recheck dates', () => {
  const { staleRechecks } = require('../check-site.js');
  const tags = [
    { name: 'p', attrs: { 'data-recheck': '2026-11-26' } },
    { name: 'p', attrs: { 'data-recheck': '2026-11-27' } },
    { name: 'a', attrs: { 'data-recheck': '2027-01-01' } },
    { name: 'a', attrs: { 'data-recheck': 'soon' } },
    { name: 'a', attrs: {} },
  ];
  const r = staleRechecks(tags, '2026-11-27');
  assert.deepEqual(r.map((x) => [x.date, x.bad]), [['2026-11-26', false], ['soon', true]]);
});
