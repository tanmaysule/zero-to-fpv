#!/usr/bin/env node
// render — open a web page in a private, headless Chrome (its own throw-away profile; NOT the shared
// browser) and print the text a person would see after JavaScript has run, including iframes.
// Use it for pages that tools/fetch cannot read: map viewers, portals, product pages whose prices load
// by script, "Loading..." pages.
//
//   node tools/render.js <url>                      first 400 lines of the rendered text
//   node tools/render.js <url> 200 401              200 lines starting at line 401
//   node tools/render.js <url> --grep "pattern"     matching lines with 2 lines of context
//   node tools/render.js <url> --links              every link as "text → href" (find PDF links etc.)
//   node tools/render.js <url> --eval "js"          run JS in the page after load (await allowed; may
//                                                   repeat; runs in order) and print each result
//   node tools/render.js <url> --shot /path/x.png   save a 1280×900 screenshot (look at it with Read)
//   node tools/render.js <url> --wait 8000          extra settle time after load (default 2500 ms)
//   node tools/render.js <url> --html               print the rendered HTML instead of text
//
// One page load per run; be polite (at most one run every 2–3 s per site). Gives up after ~100 s.
'use strict';

const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function usage(code) {
  console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 18).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(code);
}

function parseArgs(argv) {
  const o = { url: null, max: 400, start: 1, grep: null, links: false, evals: [], shot: null, wait: 2500, html: false };
  const nums = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--grep') o.grep = argv[++i];
    else if (a === '--links') o.links = true;
    else if (a === '--eval') o.evals.push(argv[++i]);
    else if (a === '--shot') o.shot = argv[++i];
    else if (a === '--wait') o.wait = Number(argv[++i]) || 0;
    else if (a === '--html') o.html = true;
    else if (a === '-h' || a === '--help') usage(0);
    else if (/^\d+$/.test(a)) nums.push(Number(a));
    else if (!o.url) o.url = a;
    else { console.error(`unexpected argument: ${a}`); usage(2); }
  }
  if (!o.url || !/^https?:\/\//i.test(o.url)) usage(2);
  if (nums[0]) o.max = nums[0];
  if (nums[1]) o.start = nums[1];
  if (o.grep === undefined || o.shot === undefined) usage(2);
  return o;
}

let chrome = null;
let profile = null;
function cleanup() {
  try { if (chrome && chrome.exitCode === null) chrome.kill('SIGKILL'); } catch { /* ignore */ }
  try { if (profile) fs.rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
}
process.on('exit', cleanup);
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(sig, () => { cleanup(); process.exit(130); });

async function launch() {
  if (!fs.existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME} (set CHROME_PATH)`);
  profile = fs.mkdtempSync(path.join(os.tmpdir(), 'fpv-render-'));
  chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--hide-scrollbars', '--mute-audio', '--window-size=1280,900', '--lang=en-IN',
    '--disable-features=IsolateOrigins,site-per-process', // keep iframes reachable for their text
    '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'ignore'] });
  // watchdog: if this script is killed before it can clean up (e.g. a tool timeout), still stop Chrome
  spawn('/bin/sh', ['-c', `while kill -0 ${process.pid} 2>/dev/null; do sleep 2; done; kill -9 ${chrome.pid} 2>/dev/null; rm -rf "${profile}"`],
    { detached: true, stdio: 'ignore' }).unref();
  const portFile = path.join(profile, 'DevToolsActivePort');
  const t0 = Date.now();
  let content = '';
  while (!content.includes('\n')) {
    if (Date.now() - t0 > 20000) throw new Error('Chrome did not start within 20 s');
    await sleep(100);
    try { content = fs.readFileSync(portFile, 'utf8'); } catch { /* not yet */ }
  }
  const [port, wsPath] = content.trim().split('\n');
  const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('CDP connection failed')); });
  return ws;
}

function client(ws) {
  let nextId = 0;
  const pending = new Map();
  const listeners = new Set();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : Buffer.from(ev.data).toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
    } else if (msg.method) for (const fn of [...listeners]) fn(msg);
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

const TEXT_JS = `(() => { const b = document.body; return b ? b.innerText : ''; })()`;
const LINKS_JS = `JSON.stringify([...document.querySelectorAll('a[href]')].map((a) =>
  ((a.innerText || a.title || a.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 140)) + ' → ' + a.href))`;

async function main() {
  const o = parseArgs(process.argv.slice(2));
  const killer = setTimeout(() => {
    console.log('RENDER FAILED: gave up after 100 s (the page never finished). Try tools/fetch, or a lighter page.');
    process.exit(1);
  }, 100000);

  const cdp = client(await launch());
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => cdp.send(m, p, sessionId);
  await s('Page.enable');
  await s('Runtime.enable');
  await s('Network.enable');
  await s('Network.setUserAgentOverride', { userAgent: UA, acceptLanguage: 'en-IN,en;q=0.9' });
  await s('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

  let doc = null; // main document response (last one wins: redirects)
  cdp.on((m) => {
    if (m.sessionId === sessionId && m.method === 'Network.responseReceived' && m.params.type === 'Document' && m.params.frameId === targetId) {
      doc = { status: m.params.response.status, mime: m.params.response.mimeType, url: m.params.response.url };
    }
  });
  const go = async () => {
    const loaded = new Promise((res) => {
      const stop = cdp.on((m) => { if (m.sessionId === sessionId && m.method === 'Page.loadEventFired') { stop(); res(); } });
    });
    const r = await s('Page.navigate', { url: o.url });
    if (!r.errorText) await Promise.race([loaded, sleep(45000)]);
    return r;
  };
  let nav = await go();
  let tls = '';
  if (nav.errorText && nav.errorText.startsWith('net::ERR_CERT_')) {
    // expired / self-signed certificate (common on Indian government sites): read it anyway, labelled
    try { await s('Security.setIgnoreCertificateErrors', { ignore: true }); } catch { await cdp.send('Security.setIgnoreCertificateErrors', { ignore: true }); }
    tls = `NOT VERIFIED (${nav.errorText}) — the text is shown for reading; cross-check before citing`;
    await sleep(2500);
    nav = await go();
  }
  if (nav.errorText) {
    const why = {
      'net::ERR_NAME_NOT_RESOLVED': 'host not found (DNS) — the domain no longer exists; find the current URL with WebSearch',
      'net::ERR_CONNECTION_TIMED_OUT': 'the site did not answer (down, or refuses this network); use a mirror or another source',
      'net::ERR_CONNECTION_REFUSED': 'the site refused the connection; use a mirror or another source',
    }[nav.errorText] || 'try tools/fetch or another source';
    console.log(`RENDER FAILED: ${nav.errorText} — ${why}.`);
    process.exit(1);
  }
  await sleep(o.wait);

  const evalIn = async (expression, contextId, repl = false) => {
    // replMode allows top-level await and statements: "await new Promise(r => setTimeout(r, 3000)); x.length"
    const r = await s('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, replMode: repl, ...(contextId ? { contextId } : {}) });
    if (r.exceptionDetails) return { error: (r.exceptionDetails.exception && r.exceptionDetails.exception.description) || r.exceptionDetails.text };
    return { value: r.result.value };
  };

  const href = (await evalIn('location.href')).value || o.url;
  const title = (await evalIn('document.title')).value || '';
  const status = doc ? doc.status : 'n/a';
  if (doc && doc.mime === 'application/pdf') {
    console.log(`URL: ${href}\nThis is a PDF — read it with: tools/fetch "${href}"`);
    clearTimeout(killer); process.exit(0);
  }

  const evalOut = [];
  for (const [i, e] of o.evals.entries()) {
    const r = await evalIn(e, undefined, true);
    evalOut.push(`eval #${i + 1}: ${r.error ? 'EXCEPTION: ' + r.error : typeof r.value === 'string' ? r.value : JSON.stringify(r.value)}`);
  }
  if (o.evals.length) await sleep(1000);

  if (o.shot) {
    const { data } = await s('Page.captureScreenshot', { format: 'png' });
    fs.mkdirSync(path.dirname(path.resolve(o.shot)), { recursive: true });
    fs.writeFileSync(o.shot, Buffer.from(data, 'base64'));
  }

  // collect text (or links / html) from the page and every frame
  const frames = [];
  const walk = (node) => { frames.push(node.frame); (node.childFrames || []).forEach(walk); };
  walk((await s('Page.getFrameTree')).frameTree);
  const parts = [];
  for (const [i, f] of frames.entries()) {
    let ctx;
    if (i > 0) {
      try { ctx = (await s('Page.createIsolatedWorld', { frameId: f.id, worldName: 'render' })).executionContextId; } catch { continue; }
    }
    if (o.html) { if (i === 0) parts.push((await evalIn('document.documentElement.outerHTML')).value || ''); continue; }
    const r = await evalIn(o.links ? LINKS_JS : TEXT_JS, ctx);
    if (r.error || !r.value) continue;
    const body = o.links ? [...new Set(JSON.parse(r.value))].join('\n') : r.value;
    if (!body.trim()) continue;
    parts.push(i === 0 ? body : `\n[frame: ${f.url}]\n${body}`);
  }
  clearTimeout(killer);

  const lines = parts.join('\n').split('\n').map((l) => l.replace(/\s+$/, ''))
    .filter((l, i, a) => l !== '' || (i > 0 && a[i - 1] !== '')); // squeeze blank runs
  console.log(`URL: ${href}`);
  console.log(`HTTP: ${status} · Title: ${title.replace(/\s+/g, ' ').trim() || 'n/a'} · Frames: ${frames.length} · Lines: ${lines.length}`);
  if (tls) console.log(`TLS: ${tls}`);
  const site = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
  if (site(href) && site(href) !== site(o.url)) {
    console.log(`NOTE: the page sent you to a different site (${site(href)}). If that is a shop, ad or spam page, the original site is not a usable source.`);
  }
  if (typeof status === 'number' && status >= 400) console.log(`WARNING: HTTP ${status} — this is probably an error or bot-check page, not the content.`);
  if (/just a moment|verify you are human|access denied|captcha/i.test(title + ' ' + lines.slice(0, 15).join(' '))) {
    console.log('NOTE: this looks like a bot check — do not try to get past it; use another source.');
  }
  if (o.shot) console.log(`Screenshot: ${path.resolve(o.shot)}`);
  for (const e of evalOut) console.log(e);
  console.log('----');
  if (o.grep !== null) {
    const re = new RegExp(o.grep, 'i');
    const keep = new Set();
    lines.forEach((l, i) => { if (re.test(l)) for (let j = Math.max(0, i - 2); j <= Math.min(lines.length - 1, i + 2); j++) keep.add(j); });
    const idx = [...keep].sort((a, b) => a - b).slice(0, 200);
    let prev = -2;
    for (const i of idx) { if (i !== prev + 1) console.log('--'); console.log(`${i + 1}: ${lines[i]}`); prev = i; }
    if (!idx.length) console.log('(no match)');
    process.exit(0);
  }
  const from = o.start - 1;
  const to = Math.min(lines.length, from + o.max);
  console.log(lines.slice(from, to).join('\n'));
  console.log(`---- [lines ${o.start}–${to} of ${lines.length}]`);
  process.exit(0);
}

main().catch((err) => { console.log(`RENDER FAILED: ${err.message}`); process.exit(1); });
