#!/usr/bin/env node
// Converts every research/dossiers/*.md into site/library/<id>.html (using the site shell) and writes
// site/library/index.html, grouped by the parts of research/topic-map.json, with status and word count.
// Each page carries a banner: research notes behind the guide; drafts not yet independently reviewed are
// labelled from the dossier's "Status:" line. Dependency-free Markdown subset: headings, paragraphs, lists
// (nested), tables, links and bare URLs, bold/italic, inline and fenced code, blockquotes, rules, [S12] citations.
// Usage: node tools/build-library.js
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const DOSSIERS = path.join(ROOT, 'research/dossiers');
const OUT = path.join(ROOT, 'site/library');

/* ------------------------------------------------------------------ Markdown → HTML */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function slugify(text) {
  return String(text).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/₹/g, 'rs')
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64) || 'section';
}
const EXT = 'target="_blank" rel="noopener noreferrer"';

// ctx: { sources: Set of 'sN' ids that exist, anchors: Set of heading ids }
function inline(text, ctx) {
  const store = [];
  const keep = (html) => `\u0000${store.push(html) - 1}\u0000`;
  let s = text;
  // code spans first (content is literal)
  s = s.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (_, __, code) => keep(`<code>${esc(code.trim())}</code>`));
  // markdown links [text](url)
  s = s.replace(/\[([^\]\n]+)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g, (_, label, url) => {
    const inner = inline(label, ctx);
    if (/^https?:\/\//i.test(url)) return keep(`<a href="${esc(url)}" ${EXT}>${inner}</a>`);
    if (url.startsWith('#') && ctx.anchors && ctx.anchors.has(url.slice(1))) return keep(`<a href="${esc(url)}">${inner}</a>`);
    return keep(inner); // relative links into the repo are not published: keep the text only
  });
  // autolinks <https://…> and bare URLs
  s = s.replace(/<(https?:\/\/[^>\s]+)>/g, (_, url) => keep(`<a href="${esc(url)}" ${EXT}>${esc(url)}</a>`));
  s = s.replace(/\bhttps?:\/\/[^\s<>"'`]*[^\s<>"'`.,;:!?)\]]/g, (url) => {
    // keep balanced parentheses inside URLs (e.g. Wikipedia)
    return keep(`<a href="${esc(url)}" ${EXT}>${esc(url)}</a>`);
  });
  // escape the rest
  s = esc(s);
  // citations: [S12], [S5 (note), S20] — link each S-number that exists on the page
  s = s.replace(/\[(S\d+\b[^\]\[\u0000]*)\]/g, (m, inner) => {
    const linked = inner.replace(/\bS(\d+)\b/g, (t, n) => (ctx.sources && ctx.sources.has('s' + n) ? `<a class="cite" href="#s${n}">S${n}</a>` : t));
    return `<span class="cite-group">[${linked}]</span>`;
  });
  // bold, italic
  s = s.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>').replace(/(^|[^\w])__(?=\S)([\s\S]*?\S)__(?!\w)/g, '$1<strong>$2</strong>');
  s = s.replace(/(^|[^\w*])\*(?=[^\s*])([^*\n]*?[^\s*])\*(?![\w*])/g, '$1<em>$2</em>').replace(/(^|[^\w])_(?=[^\s_])([^_\n]*?[^\s_])_(?!\w)/g, '$1<em>$2</em>');
  // restore
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => store[Number(i)]);
}

function splitRow(line) {
  let l = line.trim();
  if (l.startsWith('|')) l = l.slice(1);
  if (l.endsWith('|') && !l.endsWith('\\|')) l = l.slice(0, -1);
  return l.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));
}
const isTableSep = (l) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);
const LIST_RE = /^(\s*)([-*+]|\d{1,3}[.)])\s+(.*)$/;
const isFence = (l) => /^\s{0,3}(```|~~~)/.test(l);
const isHeading = (l) => /^\s{0,3}#{1,6}\s/.test(l);
const isRule = (l) => /^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(l);
const isSourceStart = (l) => /^\[S\d+\]\s/.test(l);

function convert(md, opts = {}) {
  const lines = md.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n');
  // pre-pass: heading ids and source ids
  const anchors = new Set();
  const used = new Map();
  const headingIds = [];
  const sources = new Set();
  let inFence = false;
  for (const l of lines) {
    if (isFence(l)) { inFence = !inFence; continue; }
    if (inFence) continue;
    const h = l.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (h) {
      const base = slugify(h[2].replace(/[*_`]/g, ''));
      const n = (used.get(base) || 0) + 1; used.set(base, n);
      const id = n === 1 ? base : `${base}-${n}`;
      headingIds.push(id); anchors.add(id);
    }
    const s = l.match(/^\[S(\d+)\]\s/);
    if (s) sources.add('s' + s[1]);
  }
  const ctx = opts.ctx || { anchors, sources };
  const out = [];
  const toc = [];
  let hIndex = 0, h1Seen = false, title = '';
  let i = 0;

  function renderList(block) {
    // block: array of lines belonging to a list (items + continuations)
    const root = { children: [] };
    const stack = [{ indent: -1, list: null, node: root }];
    let lastItem = null;
    for (const line of block) {
      const m = line.match(LIST_RE);
      if (m && m[1].length <= (lastItem ? lastItem.indent + 6 : 3)) {
        const indent = m[1].length, ordered = /\d/.test(m[2]);
        while (stack.length > 1 && stack[stack.length - 1].indent > indent) stack.pop();
        let top = stack[stack.length - 1];
        if (top.list && top.indent === indent && top.list.ordered !== ordered) {
          // same level, different list type: start a sibling list
          const list = { ordered, start: ordered ? parseInt(m[2], 10) : 1, items: [] };
          top.node.children.push(list);
          stack[stack.length - 1] = top = { indent, list, node: top.node };
        } else if (top.indent < indent || !top.list) {
          const parent = top.indent < indent && lastItem && stack.length > 1 ? lastItem : top.node;
          const list = { ordered, start: ordered ? parseInt(m[2], 10) : 1, items: [] };
          (parent.children || (parent.children = [])).push(list);
          top = { indent, list, node: parent };
          stack.push(top);
        }
        lastItem = { indent, text: m[3], children: [] };
        top.list.items.push(lastItem);
      } else if (lastItem) lastItem.text += ' ' + line.trim();
    }
    const render = (list) => {
      const tag = list.ordered ? 'ol' : 'ul';
      const start = list.ordered && list.start !== 1 ? ` start="${list.start}"` : '';
      return `<${tag}${start}>` + list.items.map((it) => {
        const task = it.text.match(/^\[([ xX])\]\s+(.*)$/);
        const body = task ? `${task[1] === ' ' ? '☐' : '☑'} ${inline(task[2], ctx)}` : inline(it.text, ctx);
        return `<li>${body}${(it.children || []).map(render).join('')}</li>`;
      }).join('') + `</${tag}>`;
    };
    return root.children.map(render).join('\n');
  }

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    // fenced code
    if (isFence(line)) {
      const fence = line.trim().slice(0, 3);
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(fence)) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    // headings
    const h = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (h) {
      let level = h[1].length;
      const id = headingIds[hIndex++];
      if (level === 1) { if (h1Seen) level = 2; else { h1Seen = true; title = h[2].replace(/[*_`]/g, ''); } }
      if (level === 1 && opts.skipH1) { i++; continue; }
      out.push(`<h${level} id="${id}">${inline(h[2], ctx)}</h${level}>`);
      if (level === 2 || level === 3) toc.push({ level, id, text: h[2] });
      i++;
      continue;
    }
    if (isRule(line)) { out.push('<hr>'); i++; continue; }
    // blockquote
    if (/^\s{0,3}>/.test(line)) {
      const buf = [];
      while (i < lines.length && lines[i].trim() && /^\s{0,3}>/.test(lines[i])) buf.push(lines[i++].replace(/^\s{0,3}>\s?/, ''));
      out.push(`<blockquote>${convert(buf.join('\n'), { nested: true, ctx }).html}</blockquote>`);
      continue;
    }
    // table
    if (line.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = splitRow(line);
      const aligns = splitRow(lines[i + 1]).map((c) => (/^:-+:$/.test(c) ? 'center' : /-+:$/.test(c) ? 'right' : ''));
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) rows.push(splitRow(lines[i++]));
      const al = (k) => (aligns[k] ? ` style="text-align:${aligns[k]}"` : '');
      out.push('<div class="table-wrap"><table class="table"><thead><tr>' + head.map((c, k) => `<th scope="col"${al(k)}>${inline(c, ctx)}</th>`).join('') + '</tr></thead><tbody>' +
        rows.map((r) => '<tr>' + head.map((_, k) => `<td${al(k)}>${inline(r[k] || '', ctx)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    // list
    const lm = line.match(LIST_RE);
    if (lm && lm[1].length <= 3) {
      const block = [];
      while (i < lines.length) {
        const l = lines[i];
        if (!l.trim()) {
          // a blank line ends the list unless the next line is still part of it
          const next = lines[i + 1] || '';
          const nm = next.match(LIST_RE);
          if (nm || /^\s{2,}\S/.test(next)) { i++; continue; }
          break;
        }
        if (isHeading(l) || isFence(l) || (isRule(l) && !LIST_RE.test(l)) || isSourceStart(l)) break;
        if (!LIST_RE.test(l) && !/^\s/.test(l) && block.length && !/^\s/.test(lines[i - 1] || '') && !lines[i - 1].trim()) break;
        block.push(l); i++;
      }
      out.push(renderList(block));
      continue;
    }
    // paragraph (source entries get an id)
    const buf = [line.trim()];
    i++;
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim() || isHeading(l) || isFence(l) || isSourceStart(l) || /^\s{0,3}>/.test(l)) break;
      const m = l.match(LIST_RE);
      if (m && m[1].length <= 3) break;
      if (l.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) break;
      buf.push(l.trim()); i++;
    }
    const src = buf[0].match(/^\[S(\d+)\]\s+(.*)$/);
    if (src) {
      const rest = [src[2]].concat(buf.slice(1));
      out.push(`<p class="md-source" id="s${src[1]}"><strong>[S${src[1]}]</strong> ${rest.map((x) => inline(x, ctx)).join('<br>')}</p>`);
    } else out.push(`<p>${inline(buf.join(' '), ctx)}</p>`);
  }
  return { html: out.join('\n'), title, toc };
}

/* ------------------------------------------------------------------ status and metadata */
function meta(md) {
  const get = (k) => { const m = md.match(new RegExp('^\\s*-\\s*\\*\\*' + k + ':\\*\\*\\s*(.+)$', 'mi')); return m ? m[1].trim() : ''; };
  return { status: get('Status'), verified: get('Last verified'), part: get('Part'), topic: get('Topic ID') };
}
function statusInfo(raw) {
  const s = String(raw || '').toLowerCase();
  if (/final-with-open-issues/.test(s)) return { kind: 'reviewed', label: 'Reviewed, with open issues', text: 'Independently fact-reviewed; some open issues are listed inside.' };
  if (/^final/.test(s)) return { kind: 'reviewed', label: 'Reviewed', text: 'Independently fact-reviewed.' };
  if (/v2-checked/.test(s)) return { kind: 'checked', label: 'Fact-checked (Nov 2026)', text: 'Its key claims were checked against sources in a November 2026 fact-check pass; the log is at the end. Not yet marked final. Check the sources before relying on a detail.' };
  if (/checked/.test(s)) return { kind: 'checked', label: 'Fact-checked once (v1)', text: 'Through a first fact-checking pass (v1), but not yet marked final. Check the sources before relying on a detail.' };
  if (/in-review/.test(s)) return { kind: 'draft', label: 'Draft · in fact review', text: 'Draft — not yet independently reviewed. A fact review is in progress; treat its facts as provisional and check the sources.' };
  return { kind: 'draft', label: 'Draft · unreviewed', text: 'Draft — not yet independently reviewed. Treat its facts as provisional and check the sources.' };
}
const words = (md) => md.split(/\s+/).filter(Boolean).length;
const fmtInt = (n) => n.toLocaleString('en-IN');

/* ------------------------------------------------------------------ page shell */
function shell({ title, description, body, depth = 1, toc = true, pageAttr = 'library' }) {
  const up = '../'.repeat(depth);
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Zero to FPV</title>
<meta name="description" content="${esc(description)}">
<meta name="color-scheme" content="light dark">
<link rel="stylesheet" href="${up}assets/css/site.css">
<script src="${up}assets/data/course.js"></script>
<script src="${up}assets/data/glossary.js"></script>
<script src="${up}assets/js/site.js"></script>
</head>
<body data-page="${pageAttr}">
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <a class="brand" href="${up}index.html"><span class="icon" data-icon="quad" aria-hidden="true"></span><span class="brand__name">Zero to FPV</span><span class="brand__tag">India edition</span></a>
  <div class="site-header__tools"></div>
</header>
<div class="page">
  <nav class="site-nav" id="site-nav" aria-label="Guide">
    <p class="site-nav__fallback"><a href="${up}index.html">All chapters</a></p>
  </nav>
  <main id="main" class="main">
${body}
  </main>
${toc ? '  <div class="toc-rail"></div>\n' : ''}</div>
<footer class="site-footer">
  <p>Zero to FPV — research library. Generated from research/dossiers by tools/build-library.js; do not edit these pages by hand.</p>
</footer>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ build */
function build() {
  const topicMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'research/topic-map.json'), 'utf8'));
  const partOf = new Map(topicMap.topics.map((t) => [t.id, t.part]));
  const files = fs.readdirSync(DOSSIERS).filter((f) => f.endsWith('.md')).sort();
  fs.mkdirSync(OUT, { recursive: true });
  // remove stale generated pages
  for (const f of fs.readdirSync(OUT)) if (f.endsWith('.html') && f !== 'index.html' && !files.includes(f.replace(/\.html$/, '.md'))) fs.unlinkSync(path.join(OUT, f));

  const entries = [];
  for (const f of files) {
    const id = f.replace(/\.md$/, '');
    if (!/^[a-z0-9-]+$/.test(id)) { console.warn(`skip ${f}: file name is not lowercase kebab-case`); continue; }
    const md = fs.readFileSync(path.join(DOSSIERS, f), 'utf8');
    const m = meta(md);
    const st = statusInfo(m.status);
    const conv = convert(md, { skipH1: true });
    const title = conv.title || id;
    const wc = words(md);
    const banner = `<div class="library-banner" role="note" data-status="${st.kind}">
  <p><strong>Research notes behind the guide.</strong> This is one of the working research dossiers the chapters are built from: detailed, sourced, and written for the guide’s authors rather than as a lesson. Start with the <a href="../index.html">chapters</a> if you are new.</p>
  <p><strong>Status: ${esc(st.label)}.</strong> ${esc(st.text)}${m.status ? ` <span class="visually-hidden">Recorded status: ${esc(m.status)}.</span>` : ''}</p>
  <p>${m.verified ? `Last verified ${esc(m.verified)} · ` : ''}${fmtInt(wc)} words · <a href="index.html">All research notes</a></p>
</div>`;
    const body = `    <article class="prose">
      <header class="chapter-head">
        <p class="kicker"><span>Research library</span>${partOf.get(id) ? `<span aria-hidden="true">·</span><span>${esc(partOf.get(id))}</span>` : ''}</p>
        <h1>${inline(title, { anchors: new Set(), sources: new Set() })}</h1>
      </header>
${banner}
${conv.html}
    </article>`;
    fs.writeFileSync(path.join(OUT, `${id}.html`), shell({ title: `${title} (research notes)`, description: `Research dossier: ${title}.`, body }));
    entries.push({ id, title, status: m.status, st, words: wc, verified: m.verified, part: partOf.get(id) || 'Other research notes' });
  }

  // index grouped by topic-map parts
  const order = topicMap.parts.concat(['Other research notes']);
  const groups = order.map((p) => ({ part: p, items: entries.filter((e) => e.part === p) })).filter((g) => g.items.length);
  const counts = entries.reduce((a, e) => { a[e.st.kind] = (a[e.st.kind] || 0) + 1; return a; }, {});
  const total = entries.reduce((n, e) => n + e.words, 0);
  const idx = `    <article class="prose">
      <header class="chapter-head">
        <p class="kicker">Behind the guide</p>
        <h1>Research library</h1>
        <p class="lede">The ${entries.length} research dossiers the chapters are built from: ${fmtInt(total)} words of sourced notes on drones, Indian law, gear, prices and flying.</p>
      </header>
      <div class="library-banner" role="note" data-status="${counts.draft ? 'draft' : 'checked'}">
        <p><strong>These are research notes, not lessons.</strong> They are long and detailed, written for the guide’s authors. If you are learning, read the <a href="../index.html">chapters</a> first.</p>
        <p><strong>Review status matters.</strong> ${counts.reviewed || 0} reviewed, ${counts.checked || 0} fact-checked, ${counts.draft || 0} drafts not yet independently reviewed. Every page says which.</p>
      </div>
${groups.map((g) => `      <h2 id="${slugify(g.part)}">${esc(g.part)}</h2>
      <ul class="card-grid card-grid--2" role="list">
${g.items.map((e) => `        <li><article class="card"><p class="card__num"><span class="badge${e.st.kind === 'draft' ? ' badge--draft' : e.st.kind === 'reviewed' ? ' badge--done' : ''}">${esc(e.st.label)}</span></p><h3 class="card__title"><a href="${e.id}.html">${inline(e.title, { anchors: new Set(), sources: new Set() })}</a></h3><p class="card__meta"><span>${fmtInt(e.words)} words</span>${e.verified ? `<span>Verified ${esc(e.verified)}</span>` : ''}</p></article></li>`).join('\n')}
      </ul>`).join('\n')}
    </article>`;
  fs.writeFileSync(path.join(OUT, 'index.html'), shell({ title: 'Research library', description: 'The research dossiers behind Zero to FPV, with review status.', body: idx }));
  console.log(`library: ${entries.length} dossiers → site/library/ (${counts.draft || 0} drafts, ${counts.checked || 0} checked, ${counts.reviewed || 0} reviewed)`);
}

if (require.main === module) build();
module.exports = { convert, inline, statusInfo, meta, slugify };
