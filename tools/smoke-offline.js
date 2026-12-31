#!/usr/bin/env node
// End-to-end test of offline mode (site/sw.js + the footer control in site.js) in a private headless Chrome:
//  1. serves site/ over http under a sub-path, like GitHub Pages (tools/serve.js), and opens the home page:
//     service worker running, web app manifest found, "Save the guide for offline use" control with sizes;
//  2. saves the guide, then goes offline (DevTools network emulation for the page and the worker, and the server
//     is stopped too), reloads, and checks the home page, a never-visited chapter's calculator, a checklist and
//     search still work, and that an unsaved library page shows the offline page;
//  3. back online, saves the research library; offline again, a library page opens;
//  4. a new build (the server sends a changed file list): only the changed file is downloaded again, the old
//     cache is deleted and the saved copy stays complete;
//  5. file://: no control, no manifest link, zero console errors.
// Usage: node tools/smoke-offline.js [--port 8123] [--shots qa/screenshots/offline]   (exit 1 on any failure)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { launchChrome, cdpClient, sleep } = require('./smoke.js');
const serve = require('./serve.js');
const { buildManifest, render, OUT } = require('./build-offline.js');

const SITE = path.resolve(__dirname, '..', 'site');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const PORT = Number(opt('--port', 8123));
const SHOTS = opt('--shots', null);
const BASE_PATH = '/repo/';
const BASE = `http://localhost:${PORT}${BASE_PATH}`;

let failures = 0;
function check(ok, label, detail) {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail != null ? ` — ${typeof detail === 'string' ? detail : JSON.stringify(detail)}` : ''}`);
}

async function main() {
  let requests = [];
  let server = null;
  const startServer = async (files = {}) => { server = await serve.start({ port: PORT, base: BASE_PATH, files, log: (m, u) => requests.push(u) }); };
  const stopServer = () => new Promise((res) => { server.closeAllConnections(); server.close(() => res()); });
  await startServer();

  const { proc, dir, ws } = await launchChrome();
  const cdp = cdpClient(ws);
  try {
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => cdp.send(m, p, sessionId);
    let errors = [];
    cdp.on((msg) => {
      if (msg.sessionId !== sessionId) return;
      if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
      if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') errors.push('console.error: ' + msg.params.args.map((a) => a.value ?? a.description).join(' '));
      if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') errors.push(`${msg.params.entry.text} ${msg.params.entry.url || ''}`);
    });
    for (const d of ['Runtime', 'Log', 'Page', 'Network']) await s(`${d}.enable`);
    await s('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });

    const js = async (expression) => {
      const r = await s('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(`${expression.slice(0, 80)}…: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
      return r.result.value;
    };
    const waitFor = async (expression, ms = 15000) => {
      const t0 = Date.now();
      while (Date.now() - t0 < ms) { try { if (await js(expression)) return true; } catch { /* page still loading */ } await sleep(200); }
      return false;
    };
    const go = async (url) => {
      const loaded = new Promise((res) => { const off = cdp.on((m) => { if (m.sessionId === sessionId && m.method === 'Page.loadEventFired') { off(); res(); } }); });
      await s('Page.navigate', { url });
      await Promise.race([loaded, sleep(15000)]);
      await sleep(400);
    };
    // Network emulation for the page and for every service worker (a worker is a separate DevTools target).
    // One session per worker, reused: a second session would not lift the first one's "offline".
    const swSessions = new Map();
    const setOffline = async (offline) => {
      const cond = { offline, latency: 0, downloadThroughput: -1, uploadThroughput: -1 };
      await s('Network.emulateNetworkConditions', cond);
      const { targetInfos } = await cdp.send('Target.getTargets');
      for (const t of targetInfos.filter((x) => x.type === 'service_worker' && x.url.startsWith(BASE))) {
        if (!swSessions.has(t.targetId)) {
          const { sessionId: sw } = await cdp.send('Target.attachToTarget', { targetId: t.targetId, flatten: true });
          await cdp.send('Network.enable', {}, sw);
          swSessions.set(t.targetId, sw);
        }
        await cdp.send('Network.emulateNetworkConditions', cond, swSessions.get(t.targetId));
      }
      if (offline) await stopServer();
    };
    const fpvCaches = `caches.keys().then((k) => k.filter((n) => n.startsWith('fpv-offline:')))`;
    const shot = async (name) => {
      if (!SHOTS) return;
      fs.mkdirSync(SHOTS, { recursive: true });
      await js(`document.querySelector('#offline-save') && document.querySelector('#offline-save').scrollIntoView({ block: 'center', behavior: 'instant' })`);
      await sleep(300);
      const { data } = await s('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(SHOTS, name + '.png'), Buffer.from(data, 'base64'));
    };

    /* 1. online, first visit */
    await go(BASE + 'index.html');
    check(await waitFor('!!navigator.serviceWorker.controller'), 'service worker controls the page', await js('navigator.serviceWorker.controller && navigator.serviceWorker.controller.scriptURL'));
    check(await waitFor(`!!document.querySelector('#offline-save')`), 'offline control shown in the footer');
    const ui = await js(`[...document.querySelectorAll('#offline-save button:not([hidden]), #offline-save .offline__note')].map((b) => b.textContent)`);
    check(/Save the guide \(\d+(\.\d)?\sMB\)/.test(ui[0]), 'sizes shown before starting', ui);
    const man = await s('Page.getAppManifest');
    check(man.url === BASE + 'manifest.webmanifest' && !man.errors.length, 'web app manifest linked and valid', { url: man.url, errors: man.errors });
    const inst = await s('Page.getInstallabilityErrors');
    check(!inst.installabilityErrors.length, 'installable (no installability errors)', inst.installabilityErrors.map((e) => e.errorId));
    await shot('1-ready-390-light');

    /* 2. save the guide, then offline */
    requests = [];
    await js(`document.querySelector('#offline-save .btn--primary').click()`);
    await shot('2-saving-390-light');
    let maxSeen = '';
    const t0 = Date.now();
    while (Date.now() - t0 < 120000) {
      const st = await js(`(() => { const s = document.querySelector('#offline-save .offline__status'); const c = document.querySelector('#offline-save .offline__count'); return { state: s.dataset.state || '', text: s.textContent, count: c.textContent }; })()`);
      if (st.count) maxSeen = st.count;
      if (st.state) break;
      await sleep(150);
    }
    const done = await js(`document.querySelector('#offline-save .offline__status').dataset.state + ': ' + document.querySelector('#offline-save .offline__status').textContent`);
    check(/^done:/.test(done), 'save flow reports done', `${done} (progress seen: ${maxSeen})`);
    const status = await js(`new Promise((res) => { const ch = new MessageChannel(); ch.port1.onmessage = (e) => res(e.data); navigator.serviceWorker.controller.postMessage({ type: 'status' }, [ch.port2]); })`);
    check(status.groups.core.have === status.groups.core.files, 'every core file is in the cache', status.groups.core);
    console.log(`     core: ${status.groups.core.files} files, ${(status.groups.core.bytes / 1e6).toFixed(2)} MB stored, ~${(status.groups.core.transfer / 1e6).toFixed(2)} MB download; ` +
      `library: ${status.groups.library.files} files, ${(status.groups.library.bytes / 1e6).toFixed(2)} MB, ~${(status.groups.library.transfer / 1e6).toFixed(2)} MB; ${requests.length} requests while saving`);
    await shot('3-saved-390-light');
    if (SHOTS) {
      await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
      await shot('3-saved-390-dark');
      await s('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
      await shot('3-saved-1280-dark');
      await s('Emulation.setEmulatedMedia', { features: [] });
      await s('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    }

    await setOffline(true);
    errors = [];
    await go(BASE + 'index.html');
    check(await js(`document.querySelector('h1').textContent.trim()`) === 'Zero to FPV', 'offline: home page reloads');
    check(await waitFor(`(document.querySelector('#offline-save .offline__status') || {}).dataset?.state === 'done'`), 'offline: control still says saved');
    await go(BASE);
    check(/Zero to FPV/.test(await js(`(document.querySelector('h1') || {}).textContent || ''`)), 'offline: folder URL serves the saved index.html');
    await go(BASE + 'chapters/scenic-flying.html');
    const readout = `document.querySelector('#alt-calc .readout--primary .readout__value').textContent`;
    const before = await js(readout);
    await js(`(() => { const s = [...document.querySelectorAll('#alt-calc .ctl--slider')].find((c) => /Height above sea level/.test(c.textContent)).querySelector('input');
      s.value = 5000; s.dispatchEvent(new Event('input', { bubbles: true })); })()`); // outputs repaint on the next animation frame
    await waitFor(`${readout} !== ${JSON.stringify(before)}`, 3000);
    const calc = { before, after: await js(readout), styled: await js(`getComputedStyle(document.querySelector('.site-header')).position !== 'static'`) };
    check(calc.before !== calc.after && calc.styled, 'offline: never-visited chapter loads styled, altitude calculator recomputes', calc);
    await go(BASE + 'chapters/first-flights-and-safety.html');
    const list = await js(`(() => { const c = document.querySelector('[data-component~="checklist"]'); const b = c.querySelector('input[type=checkbox]'); const before = c.querySelector('.checklist__count').textContent; b.click(); return { before, after: c.querySelector('.checklist__count').textContent }; })()`);
    check(list.before !== list.after, 'offline: pre-flight checklist ticks', list);
    await js(`(() => { const i = document.querySelector('#site-search-input'); i.value = 'lipo'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    check(await waitFor(`document.querySelectorAll('.search__results li').length > 0`, 5000), 'offline: search works', await js(`document.querySelector('.search__status').textContent`));
    check(!errors.length, 'offline: no console errors on saved pages', errors);
    await go(BASE + 'library/simulators.html');
    check(await js('document.title') === 'Offline · Zero to FPV', 'offline: unsaved library page shows the offline page');

    /* 3. online again: save the research library */
    await startServer();
    await setOffline(false);
    await go(BASE + 'index.html');
    await waitFor(`!!document.querySelector('#offline-save')`);
    const libLabel = await js(`[...document.querySelectorAll('#offline-save .offline__actions .btn')].find((b) => !b.hidden).textContent`);
    await js(`[...document.querySelectorAll('#offline-save .offline__actions .btn')].find((b) => !b.hidden).click()`);
    await waitFor(`!!document.querySelector('#offline-save .offline__status').dataset.state`, 120000);
    const libDone = await js(`document.querySelector('#offline-save .offline__status').textContent`);
    check(/with the research library/.test(libDone), 'library saved', `${libLabel} → ${libDone}`);
    await setOffline(true);
    await go(BASE + 'library/simulators.html');
    check(await js('document.title') !== 'Offline · Zero to FPV' && /imulator/.test(await js(`document.querySelector('h1').textContent`)), 'offline: saved library page opens');

    /* 4. a new build: one file changed */
    const m = buildManifest(SITE);
    const oldBuild = m.build;
    m.build = 'test-upgrade';
    m.rev['chapters/scenic-flying.html'] = 'changed000';
    await startServer({ [OUT]: render(m) });
    await setOffline(false);
    // skipWaiting() still waits until the old worker is idle, and a worker with DevTools attached never counts
    // as idle, so detach first. Chrome may then take up to ~30 s (its idle delay) to swap workers.
    for (const sw of swSessions.values()) await cdp.send('Target.detachFromTarget', { sessionId: sw }).catch(() => {});
    swSessions.clear();
    requests = [];
    await js(`navigator.serviceWorker.getRegistration().then((r) => r.update())`);
    const tUp = Date.now();
    const upgraded = await waitFor(`${fpvCaches}.then((k) => k.length === 1 && k[0].endsWith(':test-upgrade'))`, 90000);
    console.log(`     new worker active after ${((Date.now() - tUp) / 1000).toFixed(1)} s`);
    const files = requests.filter((u) => !/\/(sw\.js|assets\/data\/offline-manifest\.js)$/.test(u));
    check(upgraded && files.length === 1 && files[0].endsWith('chapters/scenic-flying.html'), 'new build: only the changed file re-downloaded, old cache deleted',
      { from: oldBuild, caches: await js(fpvCaches), downloaded: files,
        workers: await js(`navigator.serviceWorker.getRegistration().then((r) => ['installing', 'waiting', 'active'].map((k) => k + ':' + (r[k] ? r[k].state : '-')).join(' '))`) });
    const st2 = await js(`new Promise((res) => { const ch = new MessageChannel(); ch.port1.onmessage = (e) => res(e.data); navigator.serviceWorker.getRegistration().then((r) => r.active.postMessage({ type: 'status' }, [ch.port2])); })`);
    check(st2.build === 'test-upgrade' && st2.groups.core.have === st2.groups.core.files && st2.groups.library.have === st2.groups.library.files, 'new build: saved copy still complete', st2.groups);
    await stopServer();

    /* 5. file:// is unaffected */
    errors = [];
    for (const page of ['index.html', 'chapters/scenic-flying.html', 'library/simulators.html']) {
      await go(pathToFileURL(path.join(SITE, page)).href);
      const r = await js(`({ control: !!document.querySelector('#offline-save'), manifest: !!document.querySelector('link[rel=manifest]'), ready: document.documentElement.hasAttribute('data-ready') })`);
      check(!r.control && !r.manifest && r.ready, `file:// ${page}: no offline control or manifest link, page script ran`, r);
    }
    check(!errors.length, 'file://: zero console errors', errors);
  } finally {
    try { ws.close(); } catch { /* ignore */ }
    proc.kill();
    if (server && server.listening) await new Promise((res) => { server.closeAllConnections(); server.close(() => res()); });
    await sleep(200);
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* ignore */ }
  }
  console.log(failures ? `\n${failures} check(s) failed.` : '\nAll offline checks passed.');
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e.stack || String(e)); process.exit(2); });
