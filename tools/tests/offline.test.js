'use strict';
// Offline mode: the service worker's pure helpers, site.js path/size helpers, the offline file list builder,
// the test server's routing, and the checker's service-worker rules.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const sw = require('../../site/sw.js');
const FPV = require('../../site/assets/js/site.js');
const { classify, buildManifest, render } = require('../build-offline.js');
const { route } = require('../serve.js');
const { run } = require('../check-site.js');

const ROOT = 'https://learner.github.io/zero-to-fpv/';

test('sw: cache keys drop query and fragment, and a folder means its index.html', () => {
  assert.equal(sw.cacheKey(ROOT), ROOT + 'index.html');
  assert.equal(sw.cacheKey(ROOT + 'library/'), ROOT + 'library/index.html');
  assert.equal(sw.cacheKey(ROOT + 'chapters/scenic-flying.html?utm=x#alt-calc'), ROOT + 'chapters/scenic-flying.html');
  assert.equal(sw.cacheKey(ROOT + 'assets/css/site.css#x'), ROOT + 'assets/css/site.css');
});

test('sw: site-relative paths only for URLs inside this site (not a sibling repo on the same origin)', () => {
  assert.equal(sw.relPath(ROOT + 'chapters/a.html#b', ROOT), 'chapters/a.html');
  assert.equal(sw.relPath(ROOT, ROOT), 'index.html');
  assert.equal(sw.relPath('https://learner.github.io/zero-to-fpv-staging/index.html', ROOT), null);
  assert.equal(sw.relPath('https://learner.github.io/other/', ROOT), null);
  assert.equal(sw.relPath('https://example.org/zero-to-fpv/index.html', ROOT), null);
});

test('sw: pages are network first, everything else stale-while-revalidate, foreign URLs untouched', () => {
  assert.equal(sw.strategyFor('navigate', 'chapters/a.html'), 'page');
  assert.equal(sw.strategyFor('cors', 'reference/glossary.html'), 'page');
  assert.equal(sw.strategyFor('no-cors', 'assets/js/site.js'), 'asset');
  assert.equal(sw.strategyFor('no-cors', 'assets/icons/icon-192.png'), 'asset');
  assert.equal(sw.strategyFor('navigate', null), null);
});

test('sw: cache names carry the site path, so two sites on one github.io origin never delete each other’s caches', () => {
  assert.equal(sw.cachePrefix(ROOT), 'fpv-offline:/zero-to-fpv/:');
  assert.equal(sw.cachePrefix('http://localhost:8123/repo/'), 'fpv-offline:/repo/:');
  assert.notEqual(sw.cachePrefix('https://learner.github.io/a/'), sw.cachePrefix('https://learner.github.io/a-b/'));
});

test('sw: a new build reuses only files whose content hash is unchanged', () => {
  const oldRev = { 'index.html': 'aaa', 'chapters/a.html': 'bbb', 'assets/css/site.css': 'ccc' };
  const newRev = { 'index.html': 'aaa', 'chapters/a.html': 'BBB', 'chapters/new.html': 'ddd' };
  assert.deepEqual(sw.unchanged(oldRev, newRev, ['index.html', 'chapters/a.html', 'assets/css/site.css', '__offline-state__.json']), ['index.html']);
  assert.deepEqual(sw.unchanged(undefined, newRev, ['index.html']), []);
});

test('site.js: site root from its own script URL, at any depth and under a sub-path', () => {
  assert.equal(FPV.util.siteRoot(ROOT + 'assets/js/site.js'), ROOT);
  assert.equal(FPV.util.siteRoot(ROOT + 'assets/js/site.js?v=2'), ROOT);
  assert.equal(FPV.util.siteRoot('file:///Users/x/Drone/site/assets/js/site.js'), 'file:///Users/x/Drone/site/');
  assert.equal(FPV.util.siteRoot(''), '');
  assert.equal(FPV.util.siteRoot(undefined), '');
});

test('site.js: offline copies only over http(s) with service workers', () => {
  assert.equal(FPV.util.canGoOffline('https:', { serviceWorker: {} }), true);
  assert.equal(FPV.util.canGoOffline('http:', { serviceWorker: {} }), true);
  assert.equal(FPV.util.canGoOffline('file:', { serviceWorker: {} }), false);
  assert.equal(FPV.util.canGoOffline('https:', {}), false);
  assert.equal(FPV.util.canGoOffline('https:', undefined), false);
});

test('site.js: download sizes in decimal MB, never shown as 0 for real data', () => {
  const nb = ' ';
  assert.equal(FPV.util.formatMB(842563), `0.8${nb}MB`);
  assert.equal(FPV.util.formatMB(1906678), `1.9${nb}MB`);
  assert.equal(FPV.util.formatMB(12000), `0.1${nb}MB`);
  assert.equal(FPV.util.formatMB(0), `0${nb}MB`);
  assert.equal(FPV.util.formatMB(12.6e6), `13${nb}MB`);
});

test('build-offline: which files are saved, and in which group', () => {
  assert.equal(classify('index.html'), 'core');
  assert.equal(classify('chapters/scenic-flying.html'), 'core');
  assert.equal(classify('chapters/scenic-flying/scenic-flying.model.js'), 'core');
  assert.equal(classify('reference/glossary.html'), 'core');
  assert.equal(classify('assets/data/search-index.js'), 'core');
  assert.equal(classify('manifest.webmanifest'), 'core');
  assert.equal(classify('library/simulators.html'), 'library');
  assert.equal(classify('chapters/scenic-flying/scenic-flying.model.test.js'), null);
  assert.equal(classify('dev/components.html'), null);
  assert.equal(classify('sw.js'), null);
  assert.equal(classify('assets/data/offline-manifest.js'), null);
  assert.equal(classify('404.html'), null);
  assert.equal(classify('.nojekyll'), null);
  assert.equal(classify('chapters/.DS_Store'), null);
});

test('build-offline: lists, sizes and a build ID that follows content (and sw.js)', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpv-offline-'));
  const put = (rel, text) => { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), text); };
  put('index.html', '<h1>Home</h1>'.repeat(50));
  put('chapters/a.html', 'chapter');
  put('library/x.html', 'library page');
  put('dev/components.html', 'not saved');
  put('sw.js', '// worker v1');
  const a = buildManifest(dir);
  assert.deepEqual(a.core, ['chapters/a.html', 'index.html']);
  assert.deepEqual(a.library, ['library/x.html']);
  assert.equal(a.bytes.core, 7 + 650);
  assert.equal(a.bytes.library, 12);
  assert.ok(a.transfer.core < a.bytes.core, 'repetitive HTML compresses');
  assert.match(a.build, /^[0-9a-f]{12}$/);
  assert.equal(buildManifest(dir).build, a.build, 'stable when nothing changes');
  put('chapters/a.html', 'chapter, revised');
  const b = buildManifest(dir);
  assert.notEqual(b.build, a.build);
  assert.notEqual(b.rev['chapters/a.html'], a.rev['chapters/a.html']);
  assert.equal(b.rev['index.html'], a.rev['index.html']);
  put('sw.js', '// worker v2');
  assert.notEqual(buildManifest(dir).build, b.build);
  // The generated file is a classic script that works in a worker (self) and in a page (window === self).
  const ctx = {}; ctx.self = ctx; vm.createContext(ctx);
  vm.runInContext(render(b), ctx);
  assert.equal(ctx.FPV.offline.build, b.build);
  assert.deepEqual([...ctx.FPV.offline.core], b.core); // copied out of the vm realm
  fs.rmSync(dir, { recursive: true, force: true });
});

test('serve.js: GitHub Pages-like routing under a sub-path', () => {
  assert.deepEqual(route('/repo/', '/repo'), { redirect: '/repo/' });
  assert.deepEqual(route('/repo/', '/repo/'), { rel: 'index.html' });
  assert.deepEqual(route('/repo/', '/repo/library/'), { rel: 'library/index.html' });
  assert.deepEqual(route('/repo/', '/repo/chapters/a.html?x=1#y'), { rel: 'chapters/a.html' });
  assert.deepEqual(route('/repo/', '/repo/a%20b.html'), { rel: 'a b.html' });
  assert.deepEqual(route('/repo/', '/other/index.html'), { notFound: true });
  assert.deepEqual(route('/repo/', '/repo/../tools/serve.js'), { notFound: true });
  assert.deepEqual(route('/repo/', '/repo/%2e%2e/secret'), { notFound: true });
  assert.deepEqual(route('/repo/', '/repo/%E0%A4%A'), { notFound: true });
});

test('check-site: fetch( only in sw.js; the web app manifest must point at real files', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpv-check-sw-'));
  fs.mkdirSync(path.join(dir, 'assets/js'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'sw.js'), 'self.addEventListener("fetch", (e) => e.respondWith(fetch(e.request)));');
  fs.writeFileSync(path.join(dir, 'assets/js/x.js'), 'fetch("data.json");');
  fs.writeFileSync(path.join(dir, 'manifest.webmanifest'), JSON.stringify({ start_url: 'index.html', icons: [{ src: 'assets/icons/Icon-192.png' }, { src: '/abs.png' }] }));
  const all = run(dir).errors.join('\n');
  assert.match(all, /assets\/js\/x\.js: uses fetch\(/);
  assert.doesNotMatch(all, /sw\.js: uses fetch\(/);
  assert.match(all, /manifest\.webmanifest: "index\.html" — missing/);
  assert.match(all, /manifest\.webmanifest: "assets\/icons\/Icon-192\.png" — missing/);
  assert.match(all, /manifest\.webmanifest: use a relative URL: \/abs\.png/);
  fs.rmSync(dir, { recursive: true, force: true });
});
