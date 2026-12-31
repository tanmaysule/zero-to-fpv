#!/usr/bin/env node
// Static checker for the published site (site/). Run by CI before every deploy. Node built-ins only.
//   node tools/check-site.js            check site/
//   node tools/check-site.js --quiet    only print errors and the summary
// Errors (exit 1): broken internal links/scripts/stylesheets/anchors, wrong filename CASE (GitHub Pages is
// case-sensitive), root-absolute or protocol-relative internal URLs, links outside site/, missing viewport meta
// or zoom disabled, not exactly one <h1>, type="module", fetch(, external links without
// target="_blank" rel="noopener noreferrer", <img> without alt, duplicate ids, unknown glossary terms,
// sources lists not numbered src-1..n, missing required files, site larger than 15 MB, a web app manifest that
// does not parse or points at missing files. Warning: assets/data/offline-manifest.js out of date.
// fetch( is allowed only in sw.js: a service worker never runs on file://.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

/* ------------------------------------------------------------------ helpers */
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

// Exact-case resolution: every path segment must appear verbatim in its parent's directory listing.
function makeResolver(root) {
  const cache = new Map();
  const list = (dir) => {
    if (!cache.has(dir)) { try { cache.set(dir, fs.readdirSync(dir)); } catch { cache.set(dir, null); } }
    return cache.get(dir);
  };
  return function resolveExact(abs) {
    const rel = path.relative(root, abs);
    if (rel.startsWith('..') || path.isAbsolute(rel)) return { ok: false, reason: 'points outside site/ (not published)' };
    if (rel === '') return { ok: false, reason: 'points at the site folder, not a file' };
    let dir = root;
    for (const seg of rel.split(path.sep)) {
      const names = list(dir);
      if (!names) return { ok: false, reason: 'missing' };
      if (!names.includes(seg)) {
        const ci = names.find((n) => n.toLowerCase() === seg.toLowerCase());
        return { ok: false, reason: ci ? `wrong case: "${seg}" should be "${ci}"` : 'missing' };
      }
      dir = path.join(dir, seg);
    }
    if (fs.statSync(dir).isDirectory()) return { ok: false, reason: 'is a folder; link the file (e.g. …/index.html)' };
    return { ok: true, path: dir };
  };
}

// Split markup from <script>/<style> bodies and comments, in document order.
function splitHtml(html) {
  let out = '', i = 0;
  const inline = [];
  const re = /<!--|<(script|style)\b/gi;
  for (;;) {
    re.lastIndex = i;
    const m = re.exec(html);
    if (!m) { out += html.slice(i); break; }
    out += html.slice(i, m.index);
    if (m[0] === '<!--') {
      const end = html.indexOf('-->', m.index + 4);
      i = end < 0 ? html.length : end + 3;
      continue;
    }
    const tagEnd = html.indexOf('>', m.index);
    const close = html.toLowerCase().indexOf('</' + m[1].toLowerCase(), tagEnd);
    const open = html.slice(m.index, tagEnd + 1);
    out += open + '</' + m[1] + '>';
    inline.push({ tag: m[1].toLowerCase(), open, body: html.slice(tagEnd + 1, close < 0 ? html.length : close) });
    i = close < 0 ? html.length : html.indexOf('>', close) + 1;
  }
  return { markup: out, inline };
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
function tags(markup) {
  const out = [];
  const re = /<([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let m;
  while ((m = re.exec(markup))) {
    const attrs = {};
    const ar = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let a;
    while ((a = ar.exec(m[2]))) attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? '');
    out.push({ name: m[1].toLowerCase(), attrs, index: m.index });
  }
  return out;
}
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

/* ------------------------------------------------------------------ glossary and course data (evaluated like a browser would) */
function loadData(site) {
  const warnings = [];
  const ctx = { console: { warn: (m) => warnings.push(String(m)), log() {}, error: (m) => warnings.push(String(m)) } };
  ctx.window = ctx;
  vm.createContext(ctx);
  const files = ['assets/data/course.js', 'assets/data/glossary.js'];
  const gdir = path.join(site, 'assets/data/glossary');
  if (fs.existsSync(gdir)) for (const f of fs.readdirSync(gdir).sort()) if (f.endsWith('.js')) files.push('assets/data/glossary/' + f);
  const errors = [];
  for (const f of files) {
    const p = path.join(site, f);
    if (!fs.existsSync(p)) continue;
    try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f }); } catch (e) { errors.push(`${f}: does not run: ${e.message}`); }
  }
  const data = (ctx.FPV && ctx.FPV.data) || {};
  return { course: data.course || null, glossary: data.glossary || {}, errors, warnings };
}

/* ------------------------------------------------------------------ the check */
// Elements carrying data-recheck="YYYY-MM-DD" whose date has passed (pure; `today` is a Date or ISO string).
function staleRechecks(tagList, today) {
  const t = (today instanceof Date ? today.toISOString() : String(today)).slice(0, 10);
  const out = [];
  for (const tg of tagList) {
    const d = tg.attrs && tg.attrs['data-recheck'];
    if (d == null) continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) out.push({ date: d, tag: tg.name, bad: true });
    else if (d < t) out.push({ date: d, tag: tg.name, bad: false });
  }
  return out;
}

function run(site, opts = {}) {
  const errors = [];
  const warnings = [];
  const err = (file, msg) => errors.push(`${file}: ${msg}`);
  const warn = (file, msg) => warnings.push(`${file}: ${msg}`);
  const resolveExact = makeResolver(site);
  const rel = (p) => path.relative(site, p).split(path.sep).join('/');

  const all = walk(site);
  const htmlFiles = all.filter((f) => f.endsWith('.html'));
  const jsFiles = all.filter((f) => f.endsWith('.js'));

  // data
  const data = loadData(site);
  data.errors.forEach((e) => errors.push(e));
  data.warnings.forEach((w) => errors.push('glossary: ' + w));
  const gkeys = new Set(Object.keys(data.glossary));
  for (const [k, t] of Object.entries(data.glossary)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(k)) errors.push(`glossary (${t.source}): key "${k}" must be lowercase-kebab`);
    const words = String(t.def || '').trim().split(/\s+/).length;
    if (words > 25) warnings.push(`glossary (${t.source}): "${k}" definition has ${words} words (aim for ≤ 25)`);
  }

  // required files
  const required = ['.nojekyll', '404.html', 'index.html', 'assets/css/site.css', 'assets/js/site.js', 'assets/js/widgets.js',
    'assets/data/course.js', 'assets/data/glossary.js', 'reference/glossary.html',
    'sw.js', 'manifest.webmanifest', 'assets/data/offline-manifest.js'];
  if (data.course) for (const c of data.course.chapters) required.push(`assets/data/glossary/${c.id}.js`);
  for (const r of required) if (!resolveExact(path.join(site, r)).ok) errors.push(`required file missing: site/${r}`);
  if (data.course) {
    const stale = 'assets/data/course.js is out of date: run node tools/build-course.js';
    for (const c of data.course.chapters) {
      const has = resolveExact(path.join(site, 'chapters', c.id + '.html')).ok;
      if (!has) warnings.push(`chapter not written yet: site/chapters/${c.id}.html`);
      if (c.ready && !has) errors.push(`${stale} (it lists chapters/${c.id}.html as ready, but the file is missing)`);
      if (c.ready === false && has) warnings.push(`${stale} (chapters/${c.id}.html exists but is hidden from the menu and home page)`);
    }
    for (const p of data.course.pages || []) {
      const has = resolveExact(path.join(site, p.path)).ok;
      if (!has) warnings.push(`page in the course menu not written yet: site/${p.path}`);
      if (p.ready && !has) errors.push(`${stale} (it lists ${p.path} as ready, but the file is missing)`);
      if (p.ready === false && has) warnings.push(`${stale} (${p.path} exists but is hidden from the menu)`);
    }
  } else errors.push('assets/data/course.js: FPV.data.course not defined');

  // ids per page (for anchor checks)
  const pages = new Map();
  for (const f of htmlFiles) {
    const src = fs.readFileSync(f, 'utf8');
    const { markup, inline } = splitHtml(src);
    const t = tags(markup);
    const ids = new Set();
    for (const tg of t) { if (tg.attrs.id) ids.add(tg.attrs.id); if (tg.name === 'a' && tg.attrs.name) ids.add(tg.attrs.name); }
    pages.set(f, { src, markup, inline, tags: t, ids });
  }

  for (const [f, pg] of pages) {
    const name = rel(f);
    const at = (i) => `${name}:${lineOf(pg.markup, i)}`;

    for (const r of staleRechecks(pg.tags, new Date())) {
      warn(name, r.bad ? `data-recheck="${r.date}" on <${r.tag}> is not YYYY-MM-DD` : `<${r.tag} data-recheck="${r.date}"> is past its re-check date: verify the fact and update or remove the marker`);
    }
    // structure
    if (!/<html\b[^>]*\blang=/i.test(pg.markup)) err(name, '<html> needs a lang attribute');
    const title = pg.src.match(/<title>([\s\S]*?)<\/title>/i);
    if (!title || !title[1].trim()) err(name, 'missing <title>');
    const vp = pg.tags.find((x) => x.name === 'meta' && (x.attrs.name || '').toLowerCase() === 'viewport');
    if (!vp) err(name, 'missing <meta name="viewport" content="width=device-width, initial-scale=1">');
    else {
      const c = vp.attrs.content || '';
      if (!/width=device-width/.test(c) || !/initial-scale=1/.test(c)) err(name, `viewport meta should be "width=device-width, initial-scale=1" (is "${c}")`);
      if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/.test(c)) err(name, 'viewport meta must not disable zoom');
    }
    const h1s = pg.tags.filter((x) => x.name === 'h1').length;
    if (h1s !== 1) err(name, `has ${h1s} <h1> elements (exactly one required)`);

    // ids
    const seen = new Map();
    for (const tg of pg.tags) if (tg.attrs.id) {
      if (seen.has(tg.attrs.id)) err(at(tg.index), `duplicate id "${tg.attrs.id}"`);
      seen.set(tg.attrs.id, true);
    }

    // scripts
    for (const s of pg.inline) {
      if (s.tag !== 'script') continue;
      if (/\btype\s*=\s*["']?module/i.test(s.open)) err(name, '<script type="module"> is not allowed (breaks file://)');
      if (/\bfetch\s*\(/.test(s.body)) err(name, 'inline script uses fetch( (breaks file://)');
      if (/^\s*(import|export)\s[^(]/m.test(s.body) && !/type\s*=\s*["']text\/html/i.test(s.open)) err(name, 'inline script uses import/export (modules are not allowed)');
    }

    // links and resources
    for (const tg of pg.tags) {
      const refs = [];
      if (tg.attrs.href != null && ['a', 'link', 'area', 'use', 'image'].includes(tg.name)) refs.push(['href', tg.attrs.href]);
      if (tg.attrs['xlink:href'] != null) refs.push(['xlink:href', tg.attrs['xlink:href']]);
      if (tg.attrs.src != null && ['script', 'img', 'source', 'iframe', 'video', 'audio', 'track', 'embed'].includes(tg.name)) refs.push(['src', tg.attrs.src]);
      if (tg.name === 'img' && tg.attrs.alt == null) err(at(tg.index), '<img> without alt (use alt="" if decorative)');

      for (const [attr, raw] of refs) {
        const url = raw.trim();
        if (!url) { err(at(tg.index), `empty ${attr}`); continue; }
        if (/^(data:|mailto:|tel:|javascript:)/i.test(url)) continue;
        if (/^https?:\/\//i.test(url)) {
          if (/^http:\/\//i.test(url) && !/^http:\/\/(localhost|127\.0\.0\.1)/.test(url)) warn(at(tg.index), `insecure http:// link: ${url}`);
          if (tg.name === 'a') {
            const relAttr = (tg.attrs.rel || '').toLowerCase().split(/\s+/);
            if (tg.attrs.target !== '_blank' || !relAttr.includes('noopener') || !relAttr.includes('noreferrer')) {
              err(at(tg.index), `external link needs target="_blank" rel="noopener noreferrer": ${url}`);
            }
          }
          continue;
        }
        if (url.startsWith('//')) { err(at(tg.index), `protocol-relative URL (use https://): ${url}`); continue; }
        if (url.startsWith('/')) { err(at(tg.index), `root-absolute URL breaks on the GitHub Pages sub-path; use a relative path: ${url}`); continue; }
        const hashAt = url.indexOf('#');
        const pathPart = (hashAt >= 0 ? url.slice(0, hashAt) : url).replace(/\?.*$/, '');
        const frag = hashAt >= 0 ? decodeURIComponent(url.slice(hashAt + 1)) : '';
        let targetFile = f;
        if (pathPart) {
          let decoded;
          try { decoded = decodeURIComponent(pathPart); } catch { err(at(tg.index), `bad URL encoding: ${url}`); continue; }
          if (/\/$/.test(decoded)) { err(at(tg.index), `folder URL (link the file, e.g. ${decoded}index.html): ${url}`); continue; }
          const r = resolveExact(path.resolve(path.dirname(f), decoded));
          if (!r.ok) { err(at(tg.index), `${attr}="${url}" — ${r.reason}`); continue; }
          targetFile = r.path;
        }
        if (frag) {
          const target = pages.get(targetFile);
          if (!target) continue; // fragment into a non-HTML file
          const isGlossary = rel(targetFile) === 'reference/glossary.html' && frag.startsWith('term-');
          if (isGlossary) { if (!gkeys.has(frag.slice(5))) err(at(tg.index), `glossary anchor "#${frag}" — no term "${frag.slice(5)}" in the glossary data`); }
          else if (!target.ids.has(frag)) err(at(tg.index), `anchor "#${frag}" not found in ${rel(targetFile)}`);
        }
      }

      // glossary terms
      if ((' ' + (tg.attrs.class || '') + ' ').includes(' term ')) {
        const key = tg.attrs['data-term'];
        if (!key) err(at(tg.index), 'glossary term needs data-term="key"');
        else if (!gkeys.has(key)) err(at(tg.index), `glossary term "${key}" is not defined (add it to site/assets/data/glossary/<chapter-id>.js)`);
      }
      // checklist persistence needs an id
      if ((tg.attrs['data-component'] || '').split(/\s+/).includes('checklist') && !tg.attrs.id) warn(at(tg.index), 'checklist without id: ticks will not be saved');
    }

    // sources lists: <li id="src-N"> in order
    const olRe = /<ol\b[^>]*class\s*=\s*"[^"]*\bsources\b[^"]*"[^>]*>([\s\S]*?)<\/ol>/gi;
    let ol;
    while ((ol = olRe.exec(pg.markup))) {
      const lis = [...ol[1].matchAll(/<li\b([^>]*)>/gi)].map((m) => (m[1].match(/\bid\s*=\s*"([^"]*)"/) || [])[1]);
      lis.forEach((id, i) => { if (id !== `src-${i + 1}`) err(`${name}:${lineOf(pg.markup, ol.index)}`, `sources item ${i + 1} should have id="src-${i + 1}" (has ${id ? `"${id}"` : 'none'})`); });
    }
  }

  // web app manifest (installable "add to home screen"; linked by site.js over http(s))
  const wm = path.join(site, 'manifest.webmanifest');
  if (fs.existsSync(wm)) {
    let m = null;
    try { m = JSON.parse(fs.readFileSync(wm, 'utf8')); } catch (e) { err('manifest.webmanifest', `is not valid JSON: ${e.message}`); }
    if (m) {
      const refs = [m.start_url, ...(m.icons || []).map((i) => i.src)].filter((u) => u != null);
      for (const u of refs) {
        if (/^(\/|[a-z]+:)/i.test(u)) { err('manifest.webmanifest', `use a relative URL: ${u}`); continue; }
        const r = resolveExact(path.resolve(site, u.replace(/[?#].*$/, '')));
        if (!r.ok) err('manifest.webmanifest', `"${u}" — ${r.reason}`);
      }
    }
  }
  // offline file list (generated; the deploy regenerates it, so a stale copy here is only a warning)
  if (fs.existsSync(path.join(site, 'assets/data/offline-manifest.js'))) {
    const { buildManifest, render, OUT } = require('./build-offline.js');
    if (fs.readFileSync(path.join(site, OUT), 'utf8') !== render(buildManifest(site))) {
      warnings.push(`${OUT} is out of date (files changed since it was built): run node tools/build-offline.js`);
    }
  }

  // JS files
  for (const f of jsFiles) {
    if (f.endsWith('.test.js')) continue;
    const src = fs.readFileSync(f, 'utf8');
    if (/\bfetch\s*\(/.test(src) && rel(f) !== 'sw.js') err(rel(f), 'uses fetch( — not allowed (breaks file://)');
    if (/^\s*(import|export)\s+[\w{*]/m.test(src)) err(rel(f), 'uses import/export — modules are not allowed (breaks file://)');
  }
  // CSS url() references
  for (const f of all.filter((x) => x.endsWith('.css'))) {
    const src = fs.readFileSync(f, 'utf8');
    for (const m of src.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)) {
      const u = m[2];
      if (/^(data:|https?:|#)/.test(u)) continue;
      if (u.startsWith('/')) { err(rel(f), `root-absolute url(${u})`); continue; }
      const r = resolveExact(path.resolve(path.dirname(f), u.replace(/[?#].*$/, '')));
      if (!r.ok) err(rel(f), `url(${u}) — ${r.reason}`);
    }
  }
  // file names: lowercase kebab-case
  for (const f of all) {
    const r = rel(f);
    if (r === '.nojekyll') continue;
    if (/[A-Z\s]/.test(r)) warn(r, 'file and folder names should be lowercase kebab-case');
  }
  // size
  const bytes = all.reduce((n, f) => n + fs.statSync(f).size, 0);
  if (bytes > 15 * 1024 * 1024) errors.push(`site is ${(bytes / 1048576).toFixed(1)} MB (limit 15 MB)`);
  else if (bytes > 10 * 1024 * 1024) warnings.push(`site is ${(bytes / 1048576).toFixed(1)} MB (target < 15 MB)`);

  return { errors, warnings, pages: htmlFiles.length, bytes };
}

if (require.main === module) {
  const quiet = process.argv.includes('--quiet');
  const site = path.resolve(__dirname, '..', 'site');
  const r = run(site);
  if (!quiet) for (const w of r.warnings) console.log(`  warn  ${w}`);
  for (const e of r.errors) console.log(`  ERROR ${e}`);
  console.log(`\ncheck-site: ${r.pages} pages, ${(r.bytes / 1048576).toFixed(2)} MB — ${r.errors.length} error(s), ${r.warnings.length} warning(s)`);
  process.exit(r.errors.length ? 1 : 0);
}
module.exports = { staleRechecks, run, splitHtml, tags, makeResolver };
