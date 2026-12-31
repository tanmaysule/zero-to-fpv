#!/usr/bin/env node
// github.js — read public GitHub repositories (firmware releases, files, folders, commits) WITHOUT
// spending the GitHub API quota.
//
// Why: api.github.com allows only 60 requests per hour for this whole Mac, shared by every agent.
// When it is used up it answers {"message":"API rate limit exceeded ..."} instead of data, and scripts
// then fail with "TypeError: string indices must be integers". `gh` here cannot read public repos
// either (it answers 404). These commands read github.com's own pages and feeds instead.
//
//   node tools/github.js releases <owner/repo> [--page 2]   releases (GitHub's order, newest first):
//                                                            date, tag, [Latest] / [Pre-release]
//   node tools/github.js notes <owner/repo> <tag|latest>    one release's notes as text
//   node tools/github.js tags <owner/repo>                  recent tags with dates
//   node tools/github.js commits <owner/repo> [path] [--ref <branch>]   recent commits (repo, or one
//                                                            file/folder)
//   node tools/github.js ls <owner/repo> [path] [--ref <branch|tag>]    list a folder
//   node tools/github.js file <owner/repo> <path> [--ref <branch|tag>] [--grep "regex"]
//                                                            [--start N] [--max N]   print a file
//   node tools/github.js api <endpoint>                     raw REST API JSON, only while this Mac's
//                                                            quota lasts (e.g. "search/repositories?q=x")
//   node tools/github.js quota                              API requests left this hour for this Mac
//
// <owner/repo> may also be a github.com URL. --ref defaults to the default branch.
// Answers are cached for 30 minutes (shared by all agents; --fresh skips the cache), and requests to
// the same GitHub host are spaced at least 3 s apart across all agents — be polite.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const CACHE = process.env.GH_CACHE_DIR || path.join(os.tmpdir(), 'fpv-github-cache');
const TTL_MS = 30 * 60 * 1000;
const GAP_MS = 3000;
const ME = 'node tools/github.js';
// output piped into head/sed that stops reading early: exit quietly instead of crashing with EPIPE
process.stdout.on('error', (e) => { if (e.code === 'EPIPE') process.exit(0); throw e; });

// ---------- arguments ----------
const argv = process.argv.slice(2);
const flags = {};
const pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--fresh') flags.fresh = true;
  else if (/^--(ref|grep|page|start|max)$/.test(a)) flags[a.slice(2)] = argv[++i];
  else if (a.startsWith('--')) usage(`unknown option ${a}`);
  else pos.push(a);
}

function usage(msg) {
  const head = fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 30)
    .filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n');
  out((msg ? `ERROR: ${msg}\n\n` : '') + head);
  process.exit(msg ? 1 : 0);
}
function out(s) { process.stdout.write(s.endsWith('\n') ? s : s + '\n'); }
function fail(msg, code = 1) { out(`FAILED: ${msg}`); process.exit(code); }

function repoOf(s) {
  if (!s) usage('missing <owner/repo>');
  const m = String(s).replace(/^https?:\/\//, '').replace(/^(www\.)?github\.com\//, '')
    .match(/^([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:[/?#].*)?$/);
  if (!m) usage(`"${s}" is not owner/repo`);
  return `${m[1]}/${m[2]}`;
}
const enc = (p) => String(p).split('/').map(encodeURIComponent).join('/');
const clean = (p) => String(p || '').replace(/^\/+|\/+$/g, '');

// ---------- HTTP with a shared cache and polite spacing ----------
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function space(host) {
  try { fs.mkdirSync(CACHE, { recursive: true }); } catch { return; }
  const stamp = path.join(CACHE, `last-${host}`);
  const until = Date.now() + 15000; // never wait more than 15 s in total
  for (;;) {
    let last = 0;
    try { last = fs.statSync(stamp).mtimeMs; } catch { /* first request */ }
    const wait = last + GAP_MS - Date.now();
    if (wait <= 0 || Date.now() > until) break;
    await sleep(Math.min(wait, GAP_MS) + Math.floor(Math.random() * 300));
  }
  try { fs.writeFileSync(stamp, String(Date.now())); } catch { /* cache dir not writable */ }
}

async function get(url, { api = false, cache = true, follow = true } = {}) {
  const file = path.join(CACHE, crypto.createHash('sha1').update(url).digest('hex') + '.json');
  if (cache && !flags.fresh) {
    try {
      const c = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (Date.now() - c.t < TTL_MS) return { ...c, cached: true };
    } catch { /* not cached */ }
  }
  const host = new URL(url).host;
  await space(host);
  let res;
  let body;
  try {
    res = await fetch(url, {
      headers: { 'User-Agent': UA, 'Accept-Language': 'en', ...(api ? { Accept: 'application/vnd.github+json' } : {}) },
      redirect: follow ? 'follow' : 'manual',
      signal: AbortSignal.timeout(40000),
    });
    body = await res.text();
    if (!follow && res.status >= 300 && res.status < 400) {
      return { t: Date.now(), status: res.status, url, body: '', location: res.headers.get('location') || '' };
    }
  } catch (e) {
    fail(`could not reach ${host} (${(e.cause && e.cause.code) || e.name}: ${e.message}). Try once more in a ` +
      `minute; if it fails again, use WebFetch on the github.com page or another source.`);
  }
  if (res.status === 429) {
    fail(`RATE-LIMITED (HTTP 429): ${host} is throttling this Mac. Do NOT request GitHub again for at least ` +
      `10 minutes; use WebFetch on the github.com page or another source meanwhile.`, 2);
  }
  const r = { t: Date.now(), status: res.status, url: res.url, body, remaining: res.headers.get('x-ratelimit-remaining') };
  if (cache && res.status < 400) {
    try {
      fs.mkdirSync(CACHE, { recursive: true });
      const tmp = `${file}.${process.pid}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(r));
      fs.renameSync(tmp, file);
    } catch { /* cache is optional */ }
  }
  return r;
}

function notFound(r, what) {
  if (r.status === 404) fail(`${what} not found (HTTP 404). Check the owner/repo spelling, the path and the --ref; ` +
    `find the repository with WebSearch "site:github.com <name>".`);
  if (r.status >= 400) fail(`HTTP ${r.status} for ${r.url}`);
}

// ---------- HTML helpers ----------
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
function unent(s) {
  return String(s).replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENT[e.toLowerCase()] !== undefined ? ENT[e.toLowerCase()] : m;
  });
}
const strip = (s) => unent(String(s).replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

function htmlToText(html) {
  const r = spawnSync('textutil', ['-convert', 'txt', '-format', 'html', '-inputencoding', 'UTF-8', '-stdin', '-stdout'],
    { input: `<meta charset="utf-8">${html}`, encoding: 'utf8', timeout: 30000, maxBuffer: 64 << 20 });
  let t = r.status === 0 && r.stdout ? r.stdout
    : unent(html.replace(/<(br|\/p|\/li|\/h\d|\/tr|\/div)[^>]*>/gi, '\n').replace(/<li[^>]*>/gi, '• ').replace(/<[^>]+>/g, ''));
  t = t.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return t;
}

function divAt(html, start) { // the <div …> that starts at `start`, through its matching </div>
  const re = /<div\b|<\/div>/gi;
  re.lastIndex = start;
  let depth = 0;
  let m;
  while ((m = re.exec(html))) {
    depth += m[0][1] === '/' ? -1 : 1;
    if (depth === 0) return html.slice(start, m.index + 6);
  }
  return html.slice(start);
}

function embedded(html) {
  const m = html.match(/<script type="application\/json" data-target="react-app\.embeddedData">([\s\S]*?)<\/script>/);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch { return null; }
}

function atomEntries(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
    const e = m[1];
    const pick = (t) => { const x = e.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return x ? x[1] : ''; };
    return { updated: pick('updated'), title: unent(pick('title')).trim(), author: strip(pick('name')),
      link: ((e.match(/<link[^>]*href="([^"]+)"/) || [])[1] || ''), content: pick('content') };
  });
}
const day = (iso) => (iso ? String(iso).slice(0, 10) : '????-??-??');
const hhmmIST = (epochS) => new Date(epochS * 1000).toLocaleTimeString('en-IN',
  { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });

// ---------- commands ----------
async function releases(repo) {
  const page = Math.max(1, parseInt(flags.page || '1', 10) || 1);
  const url = `https://github.com/${repo}/releases${page > 1 ? `?page=${page}` : ''}`;
  const r = await get(url);
  notFound(r, `repository ${repo}`);
  const rows = [];
  for (const s of r.body.split(/(?=<section id="release-)/).slice(1)) {
    const href = s.match(/href="\/[^/"]+\/[^/"]+\/releases\/tag\/([^"?#]+)"/);
    const anchor = s.match(/data-release-anchor="release-([^"]+)"/);
    let tag = href ? href[1] : anchor ? anchor[1] : '?';
    try { tag = decodeURIComponent(tag); } catch { /* keep as is */ }
    const h2 = s.match(/<h2 class="sr-only"[^>]*>([\s\S]*?)<\/h2>/);
    const head = s.split('markdown-body')[0];
    const labels = [...new Set([...head.matchAll(/class="Label Label--\w+[^"]*"[^>]*>\s*([A-Za-z -]+?)\s*</g)].map((m) => m[1]))];
    const dt = s.match(/released this\s*<relative-time[^>]*datetime="([^"]+)"/) || s.match(/datetime="([^"]+)"/);
    rows.push({ date: day(dt && dt[1]), tag: unent(tag), title: h2 ? strip(h2[1]) : '', labels });
  }
  let note = 'dates = published (UTC). [Latest] = the newest stable release.';
  if (!rows.length) { // page layout changed or no releases: fall back to the Atom feed
    const a = await get(`https://github.com/${repo}/releases.atom`);
    notFound(a, `repository ${repo}`);
    for (const e of atomEntries(a.body)) {
      const m = e.link.match(/\/releases\/tag\/([^"?#]+)$/);
      rows.push({ date: day(e.updated), tag: m ? decodeURIComponent(m[1]) : e.title, title: e.title, labels: [] });
    }
    note = 'from the Atom feed: dates = last updated, not published; Latest/Pre-release not shown — ' +
      `open https://github.com/${repo}/releases/latest to see which tag is the latest stable release.`;
  }
  if (!rows.length) {
    out(`${repo} has no releases. Try: ${ME} tags ${repo}`);
    return;
  }
  const w = Math.min(28, Math.max(...rows.map((x) => x.tag.length)));
  out(`Releases of ${repo} — ${url}${r.cached ? ' (cached)' : ''}\n`);
  for (const x of rows) {
    const t = x.title && x.title !== x.tag ? `  "${x.title}"` : '';
    out(`${x.date}  ${x.tag.padEnd(w)}${x.labels.length ? `  [${x.labels.join('] [')}]` : ''}${t}`.trimEnd());
  }
  out(`\n(${note} Older: --page ${page + 1}. Notes: ${ME} notes ${repo} <tag>)`);
}

async function notes(repo, tag) {
  if (!tag) usage('notes needs a tag (or "latest")');
  const url = tag === 'latest' ? `https://github.com/${repo}/releases/latest`
    : `https://github.com/${repo}/releases/tag/${enc(tag)}`;
  const r = await get(url);
  if (r.status === 404) {
    fail(`${tag === 'latest' ? 'no stable (Latest) release' : `no release tagged "${tag}"`} in ${repo} (HTTP 404). ` +
      `List the real tags with: ${ME} releases ${repo}   (or ${ME} tags ${repo})`);
  }
  notFound(r, `release ${tag} of ${repo}`);
  let real = (r.url.match(/\/releases\/tag\/([^/?#]+)/) || [])[1] || tag;
  try { real = decodeURIComponent(real); } catch { /* keep */ }
  const b = r.body;
  const h1 = b.match(/<h1[^>]*class="[^"]*d-inline[^"]*"[^>]*>([\s\S]*?)<\/h1>/);
  const dt = b.match(/released this\s*<relative-time[^>]*datetime="([^"]+)"/) || b.match(/datetime="([^"]+)"/);
  const i = b.indexOf('class="markdown-body');
  const labels = [...new Set([...b.slice(0, i > 0 ? i : b.length)
    .matchAll(/class="Label Label--\w+[^"]*"[^>]*>\s*(Latest|Pre-release|Draft)\s*</g)].map((m) => m[1]))];
  out(`Release ${real} of ${repo}${h1 ? ` — "${strip(h1[1])}"` : ''}`);
  out(`Published: ${dt ? dt[1] : 'unknown'}${labels.length ? `  [${labels.join('] [')}]` : ''}`);
  out(`URL: https://github.com/${repo}/releases/tag/${enc(real)}${r.cached ? ' (cached)' : ''}\n----`);
  if (i < 0) { out('(this release has no notes)'); return; }
  const lines = htmlToText(divAt(b, b.lastIndexOf('<div', i))).split('\n');
  const max = parseInt(flags.max || '300', 10);
  out(lines.slice(0, max).join('\n'));
  if (lines.length > max) out(`---- [first ${max} of ${lines.length} lines; --max ${lines.length} for all]`);
}

async function tags(repo) {
  const url = `https://github.com/${repo}/tags.atom`;
  const r = await get(url);
  notFound(r, `repository ${repo}`);
  const es = atomEntries(r.body);
  if (!es.length) { out(`${repo} has no tags.`); return; }
  out(`Recent tags of ${repo} (newest first; date = tag's commit date)${r.cached ? ' (cached)' : ''}\n`);
  for (const e of es) {
    const m = e.link.match(/\/(?:releases\/tag|tree)\/([^"?#]+)$/);
    out(`${day(e.updated)}  ${m ? decodeURIComponent(m[1]) : e.title}`);
  }
  out(`\n(Release status: ${ME} releases ${repo})`);
}

async function commits(repo, p) {
  const ref = flags.ref || 'HEAD';
  const url = `https://github.com/${repo}/commits/${enc(ref)}${p ? `/${enc(clean(p))}` : ''}.atom`;
  const r = await get(url);
  notFound(r, `commits of ${repo}${p ? `/${p}` : ''} on ${ref}`);
  const es = atomEntries(r.body);
  out(`Recent commits to ${repo}${p ? ` (${clean(p)})` : ''} on ${ref === 'HEAD' ? 'the default branch' : ref}` +
    `${r.cached ? ' (cached)' : ''} — date (UTC), commit, author, message\n`);
  if (!es.length) { out('(none)'); return; }
  for (const e of es) {
    const sha = (e.link.match(/\/commit\/([0-9a-f]{7})/) || [])[1] || '???????';
    out(`${day(e.updated)}  ${sha}  ${e.author.slice(0, 18).padEnd(18)}  ${e.title.split('\n')[0]}`);
  }
  out(`\n(One commit: tools/fetch https://github.com/${repo}/commit/<sha>)`);
}

async function ls(repo, p) {
  const ref = flags.ref || 'HEAD';
  const dir = clean(p);
  const url = `https://github.com/${repo}/tree/${enc(ref)}${dir ? `/${enc(dir)}` : ''}`;
  const r = await get(url, { follow: false });
  if (/\/blob\//.test(r.location || r.url)) {
    out(`${dir} is a file. Print it with: ${ME} file ${repo} ${dir}${flags.ref ? ` --ref ${flags.ref}` : ''}`);
    return;
  }
  if (r.status >= 300 && r.status < 400) fail(`${url} redirects to ${r.location}; try: ${ME} ls with that owner/repo.`);
  notFound(r, `folder ${dir || '/'} of ${repo} on ${ref}`);
  const d = embedded(r.body);
  const route = d && d.payload && d.payload.codeViewTreeRoute;
  const items = route && route.tree && route.tree.items;
  if (!items) fail(`could not read the folder listing from ${url} (page layout changed?). Try: tools/fetch "${url}"`);
  const branch = ref === 'HEAD' ? (((d.payload.codeViewLayoutRoute || {}).repo || {}).defaultBranch || 'default branch') : ref;
  out(`${repo}/${dir} on ${branch} — ${items.length}${route.tree.totalCount > items.length ? ` of ${route.tree.totalCount}` : ''} entries${r.cached ? ' (cached)' : ''}\n`);
  for (const it of items) out(it.contentType === 'directory' ? `${it.name}/` : it.name);
  out(`\n(Print a file: ${ME} file ${repo} ${dir ? `${dir}/` : ''}<name>${flags.ref ? ` --ref ${flags.ref}` : ''})`);
}

async function file(repo, p) {
  if (!p) usage('file needs a path');
  const ref = flags.ref || 'HEAD';
  const url = `https://raw.githubusercontent.com/${repo}/${enc(ref)}/${enc(clean(p))}`;
  const r = await get(url);
  notFound(r, `file ${clean(p)} of ${repo} on ${ref}`);
  if (r.body.includes('\u0000') || r.body.startsWith('%PDF-')) {
    out(`${clean(p)} is a binary file. For a PDF: tools/fetch "${url}"; otherwise download it with curl -sL -o <file> "${url}"`);
    return;
  }
  const lines = r.body.split('\n');
  out(`${repo}/${clean(p)} on ${ref === 'HEAD' ? 'the default branch' : ref} — ${lines.length} lines${r.cached ? ' (cached)' : ''}\n` +
    `URL: https://github.com/${repo}/blob/${enc(ref)}/${enc(clean(p))}\n----`);
  if (flags.grep) {
    let re;
    try { re = new RegExp(flags.grep, 'i'); } catch (e) { usage(`bad --grep pattern: ${e.message}`); }
    const keep = new Set();
    lines.forEach((l, i) => { if (re.test(l)) for (let j = Math.max(0, i - 2); j <= Math.min(lines.length - 1, i + 2); j++) keep.add(j); });
    if (!keep.size) { out('(no match)'); return; }
    let prev = -2;
    let shown = 0;
    for (const j of [...keep].sort((a, b) => a - b)) {
      if (j !== prev + 1) out('--');
      out(`${j + 1}: ${lines[j]}`);
      prev = j;
      if (++shown >= 300) { out('---- [stopped after 300 lines; narrow the pattern]'); break; }
    }
    return;
  }
  const start = Math.max(1, parseInt(flags.start || '1', 10) || 1);
  const max = parseInt(flags.max || '400', 10) || 400;
  out(lines.slice(start - 1, start - 1 + max).join('\n'));
  const end = Math.min(lines.length, start - 1 + max);
  if (start > 1 || end < lines.length) out(`---- [lines ${start}–${end} of ${lines.length}; --start/--max for more, or --grep]`);
}

async function rateLimit() {
  const r = await get('https://api.github.com/rate_limit', { api: true, cache: false }); // does not count
  try { return JSON.parse(r.body).resources; } catch { return null; }
}

async function quota() {
  const q = await rateLimit();
  if (!q) fail('could not read the API quota.');
  for (const k of ['core', 'search']) {
    const x = q[k];
    out(`${k.padEnd(6)} ${x.remaining}/${x.limit} left (resets ${hhmmIST(x.reset)} IST)`);
  }
  out('(Shared by every agent on this Mac. The web commands — releases, notes, tags, commits, ls, file — use none of it.)');
}

async function api(endpoint) {
  if (!endpoint) usage('api needs an endpoint, e.g. repos/betaflight/betaflight/releases');
  const ep = endpoint.replace(/^https?:\/\/api\.github\.com\//, '').replace(/^\/+/, '');
  const url = `https://api.github.com/${ep}`;
  const err = (m) => { process.stderr.write(`FAILED: ${m}\n`); process.exit(2); };
  const used = (q) => `GitHub API quota for this Mac is used up (${q.used}/${q.limit} this hour, shared by every agent; ` +
    `resets ${hhmmIST(q.reset)} IST). Don't wait: use ${ME} releases|notes|tags|commits|ls|file, or WebFetch on the github.com page.`;
  const file = path.join(CACHE, crypto.createHash('sha1').update(url).digest('hex') + '.json');
  let cachedOk = false;
  try { cachedOk = !flags.fresh && Date.now() - JSON.parse(fs.readFileSync(file, 'utf8')).t < TTL_MS; } catch { /* no */ }
  if (!cachedOk) {
    const q = await rateLimit();
    const bucket = q && (ep.startsWith('search/') ? q.search : q.core);
    if (bucket && bucket.remaining < 3) err(used(bucket));
  }
  const r = await get(url, { api: true });
  if ((r.status === 403 || r.status === 429) && /rate limit/i.test(r.body)) {
    const q = await rateLimit();
    err(q ? used(ep.startsWith('search/') ? q.search : q.core) : 'GitHub API rate limit exceeded for this Mac.');
  }
  if (r.status >= 400) err(`HTTP ${r.status} for ${url}: ${r.body.slice(0, 300)}`);
  process.stdout.write(r.body.endsWith('\n') ? r.body : `${r.body}\n`);
  if (!r.cached && r.remaining !== null) process.stderr.write(`(${r.remaining} API requests left this hour for this Mac)\n`);
}

// ---------- main ----------
(async () => {
  const [cmd, a, b] = pos;
  switch (cmd) {
    case 'releases': return releases(repoOf(a));
    case 'notes': return notes(repoOf(a), b);
    case 'tags': return tags(repoOf(a));
    case 'commits': return commits(repoOf(a), b);
    case 'ls': return ls(repoOf(a), b);
    case 'file': return file(repoOf(a), b);
    case 'api': return api(a);
    case 'quota': return quota();
    case undefined: case 'help': case '-h': case '--help': return usage();
    default: return usage(`unknown command "${cmd}"`);
  }
})().catch((e) => fail(`${e.name}: ${e.message}`));
