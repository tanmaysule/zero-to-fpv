#!/usr/bin/env node
// Headless-Chrome smoke test for site pages, opened exactly as the learner would: via file://.
// Each run launches its own isolated Chrome, so many engineers can run it in parallel.
//
// Usage:
//   node tools/smoke.js site/index.html site/chapters/*.html
//   node tools/smoke.js site/chapters/x.html --widths 390,1280 --both-themes --shots qa/screenshots/x
//   node tools/smoke.js page.html --eval "document.querySelectorAll('.quiz').length"
//   node tools/smoke.js http://localhost:8000/site/index.html   (test sub-path hosting like GitHub Pages)
//
// Options:
//   --widths 390,1280    viewport widths to test (default 1280; < 600 emulates a phone)
//   --dark               use prefers-color-scheme: dark   (--both-themes runs light and dark)
//   --shots <dir>        save full-page PNG screenshots into <dir>
//   --viewport-only      screenshot only the first viewport instead of the full page
//   --wait <ms>          extra settle time after load (default 800)
//   --eval <expr>        evaluate a JS expression in the page after load and report its value
//   --json               print machine-readable JSON only
//
// Exit code 1 if any page has a JS error, a failed resource load, or horizontal overflow.
'use strict';

const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function usage() {
  console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 22).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
}

function parseArgs(argv) {
  const o = { pages: [], widths: [1280], themes: ['light'], shots: null, wait: 800, json: false, fullPage: true, evalExpr: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--widths') o.widths = argv[++i].split(',').map(Number).filter(Boolean);
    else if (a === '--dark') o.themes = ['dark'];
    else if (a === '--both-themes') o.themes = ['light', 'dark'];
    else if (a === '--shots') o.shots = argv[++i];
    else if (a === '--viewport-only') o.fullPage = false;
    else if (a === '--wait') o.wait = Number(argv[++i]);
    else if (a === '--eval') o.evalExpr = argv[++i];
    else if (a === '--json') o.json = true;
    else if (a === '-h' || a === '--help') { usage(); process.exit(0); }
    else o.pages.push(a);
  }
  return o;
}

async function launchChrome() {
  if (!fs.existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME} (set CHROME_PATH)`);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpv-smoke-'));
  const proc = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--hide-scrollbars', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${dir}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'ignore'] });
  const portFile = path.join(dir, 'DevToolsActivePort');
  const t0 = Date.now();
  let content = '';
  while (!content.includes('\n')) {
    if (Date.now() - t0 > 20000) { proc.kill(); throw new Error('Chrome did not start within 20 s'); }
    await sleep(100);
    try { content = fs.readFileSync(portFile, 'utf8'); } catch { /* not yet */ }
  }
  const [port, wsPath] = content.trim().split('\n');
  const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('CDP connection failed')); });
  return { proc, dir, ws };
}

function cdpClient(ws) {
  let nextId = 0;
  const pending = new Map();
  const listeners = new Set();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : Buffer.from(ev.data).toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
    } else if (msg.method) {
      for (const fn of [...listeners]) fn(msg);
    }
  };
  return {
    send(method, params = {}, sessionId) {
      const id = ++nextId;
      ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
      return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
    },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}

const PROBE = `(() => {
  const de = document.documentElement;
  const wide = [...document.querySelectorAll('body *')].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.right > de.clientWidth + 1 && getComputedStyle(el).position !== 'fixed';
  }).slice(0, 5).map((el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : ''));
  return JSON.stringify({
    title: document.title,
    overflowX: de.scrollWidth > de.clientWidth + 1,
    scrollWidth: de.scrollWidth,
    innerWidth: de.clientWidth,
    widestOffenders: wide,
    h1Count: document.querySelectorAll('h1').length,
    dataComponents: document.querySelectorAll('[data-component]').length,
    fpvNamespace: typeof window.FPV,
    imagesWithoutAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
    smallTouchTargets: de.clientWidth < 600 ? [...document.querySelectorAll('button, input:not([type=hidden]), select, textarea, summary, [role="button"], [role="tab"], [role="switch"], nav a, .button')]
      .filter((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && (r.width < 44 || r.height < 44); })
      .slice(0, 10).map((el) => { const r = el.getBoundingClientRect(); return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '') + ' ' + Math.round(r.width) + 'x' + Math.round(r.height); }) : [],
  });
})()`;

async function checkPage(cdp, file, width, theme, o) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => cdp.send(m, p, sessionId);
  const errors = [];
  const warnings = [];
  const off = cdp.on((msg) => {
    if (msg.sessionId !== sessionId) return;
    if (msg.method === 'Runtime.exceptionThrown') {
      const d = msg.params.exceptionDetails;
      errors.push(`Uncaught ${(d.exception && d.exception.description) || d.text} @ ${d.url || '?'}:${d.lineNumber + 1}`);
    } else if (msg.method === 'Runtime.consoleAPICalled') {
      const text = msg.params.args.map((a) => (a.value !== undefined ? String(a.value) : a.description || '')).join(' ');
      if (msg.params.type === 'error' || msg.params.type === 'assert') errors.push(`console.${msg.params.type}: ${text}`);
      else if (msg.params.type === 'warning') warnings.push(`console.warn: ${text}`);
    } else if (msg.method === 'Log.entryAdded') {
      const e = msg.params.entry;
      const line = `${e.source}: ${e.text}${e.url ? ' @ ' + e.url : ''}`;
      if (e.level === 'error') errors.push(line); else if (e.level === 'warning') warnings.push(line);
    }
  });
  await s('Runtime.enable');
  await s('Log.enable');
  await s('Page.enable');
  const mobile = width < 600;
  await s('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 844 : 800, deviceScaleFactor: 1, mobile });
  await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
  const loaded = new Promise((res) => {
    const stop = cdp.on((m) => { if (m.sessionId === sessionId && m.method === 'Page.loadEventFired') { stop(); res(); } });
  });
  await s('Page.navigate', { url: /^https?:\/\//.test(file) ? file : pathToFileURL(path.resolve(file)).href });
  await Promise.race([loaded, sleep(15000)]);
  await sleep(o.wait);
  const probe = JSON.parse((await s('Runtime.evaluate', { expression: PROBE, returnByValue: true })).result.value);
  let evalResult;
  if (o.evalExpr) {
    const r = await s('Runtime.evaluate', { expression: o.evalExpr, returnByValue: true, awaitPromise: true });
    evalResult = r.exceptionDetails ? `EXCEPTION: ${r.exceptionDetails.text}` : r.result.value;
  }
  let screenshot = null;
  if (o.shots) {
    fs.mkdirSync(o.shots, { recursive: true });
    const params = { format: 'png' };
    if (o.fullPage) {
      const m = await s('Page.getLayoutMetrics');
      const h = Math.min(Math.ceil((m.cssContentSize || m.contentSize).height), 20000);
      Object.assign(params, { captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: h, scale: 1 } });
    }
    const { data } = await s('Page.captureScreenshot', params);
    screenshot = path.join(o.shots, `${(path.basename(file.replace(/[?#].*$/, ''), '.html') || 'index').replace(/[^a-z0-9._-]/gi, '_')}-${width}-${theme}.png`);
    fs.writeFileSync(screenshot, Buffer.from(data, 'base64'));
  }
  off();
  await cdp.send('Target.closeTarget', { targetId });
  return { file, width, theme, ...probe, errors, warnings, screenshot, ...(o.evalExpr ? { eval: evalResult } : {}) };
}

async function main() {
  const o = parseArgs(process.argv.slice(2));
  if (!o.pages.length) { usage(); process.exit(2); }
  const { proc, dir, ws } = await launchChrome();
  const cdp = cdpClient(ws);
  const results = [];
  try {
    for (const file of o.pages) {
      if (!/^https?:\/\//.test(file) && !fs.existsSync(file)) { results.push({ file, errors: [`File not found: ${file}`], warnings: [] }); continue; }
      for (const width of o.widths) for (const theme of o.themes) results.push(await checkPage(cdp, file, width, theme, o));
    }
  } finally {
    try { ws.close(); } catch { /* ignore */ }
    proc.kill();
    await sleep(200);
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* ignore */ }
  }
  let bad = 0;
  for (const r of results) if (r.errors.length || r.overflowX) bad++;
  if (o.json) {
    console.log(JSON.stringify({ ok: bad === 0, results }, null, 2));
  } else {
    for (const r of results) {
      const flag = r.errors.length || r.overflowX ? 'FAIL' : 'ok  ';
      console.log(`${flag} ${r.file} @${r.width}px ${r.theme || ''}${r.title ? ` — "${r.title}"` : ''}`);
      for (const e of r.errors) console.log(`     ERROR ${e}`);
      for (const w of r.warnings || []) console.log(`     warn  ${w}`);
      if (r.overflowX) console.log(`     OVERFLOW-X scrollWidth=${r.scrollWidth} > ${r.innerWidth}; offenders: ${r.widestOffenders.join(', ')}`);
      if (r.h1Count !== undefined && r.h1Count !== 1) console.log(`     note  h1 count = ${r.h1Count}`);
      if (r.imagesWithoutAlt) console.log(`     note  ${r.imagesWithoutAlt} <img> without alt`);
      if (r.smallTouchTargets && r.smallTouchTargets.length) console.log(`     note  touch targets < 44px: ${r.smallTouchTargets.join(', ')}`);
      if (r.eval !== undefined) console.log(`     eval  ${JSON.stringify(r.eval)}`);
      if (r.screenshot) console.log(`     shot  ${r.screenshot}`);
    }
    console.log(`\n${results.length - bad}/${results.length} checks passed.`);
  }
  process.exit(bad ? 1 : 0);
}

if (require.main === module) main().catch((e) => { console.error(e.stack || String(e)); process.exit(2); });
// Reused by tools/smoke-offline.js and tools/make-icons.js.
module.exports = { launchChrome, cdpClient, sleep };
