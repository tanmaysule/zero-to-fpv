#!/usr/bin/env node
// reddit — search Reddit posts and comments, and read whole threads, from the command line.
// reddit.com blocks scripts (HTTP 403 / login walls), so this uses the public Pullpush archive
// (api.pullpush.io), falling back to Arctic Shift (arctic-shift.photon-reddit.com).
// Archives can lag by days to weeks: for anything newer, use WebSearch to find threads.
//
//   node tools/reddit.js search "drone customs india"                       posts, newest first
//   node tools/reddit.js search "dji mini customs" --sub IndianDrones,india --after 2024-01-01
//   node tools/reddit.js search "detention receipt drone" --comments        search comments instead
//   node tools/reddit.js thread https://www.reddit.com/r/xyz/comments/abc123/...   post + comments
//   node tools/reddit.js thread abc123
//
// Options: --sub a,b  --after YYYY-MM-DD  --before YYYY-MM-DD  --size N (default 25, max 100)
// Results are community anecdotes (Tier C): label them as such and record each post's date.
'use strict';

const UA = 'zero-to-fpv-research/1.0 (educational research; polite)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseArgs(argv) {
  const o = { cmd: argv[0], q: argv[1], sub: null, after: null, before: null, size: 25, comments: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--sub') o.sub = argv[++i];
    else if (a === '--after') o.after = argv[++i];
    else if (a === '--before') o.before = argv[++i];
    else if (a === '--size') o.size = Math.min(100, Number(argv[++i]) || 25);
    else if (a === '--comments') o.comments = true;
  }
  return o;
}

const epoch = (d) => Math.floor(new Date(d + 'T00:00:00Z').getTime() / 1000);
const day = (utc) => new Date(Number(utc) * 1000).toISOString().slice(0, 10);
const clip = (s, n) => {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n) + '…' : t;
};

async function getJSON(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(45000) });
      if (res.status === 429 || res.status >= 500) { await sleep(4000 * (i + 1)); continue; }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const j = await res.json();
      if (j && j.error && !j.data) { await sleep(4000 * (i + 1)); continue; }
      return j;
    } catch (e) {
      if (i === tries - 1) throw e;
      await sleep(3000 * (i + 1));
    }
  }
  return null;
}

function pullpushURL(kind, o, extra = {}) {
  const p = new URLSearchParams({ size: String(o.size || 25), sort: 'desc', sort_type: 'created_utc' });
  if (o.q) p.set('q', o.q);
  if (o.sub) p.set('subreddit', o.sub);
  if (o.after) p.set('after', String(epoch(o.after)));
  if (o.before) p.set('before', String(epoch(o.before)));
  for (const [k, v] of Object.entries(extra)) p.set(k, v);
  return `https://api.pullpush.io/reddit/search/${kind}/?${p}`;
}

function arcticURL(kind, o, extra = {}) {
  const p = new URLSearchParams({ limit: String(Math.min(o.size || 25, 100)), sort: 'desc' });
  if (o.q) p.set(kind === 'posts' ? 'query' : 'body', o.q);
  if (o.sub) p.set('subreddit', o.sub.split(',')[0]);
  if (o.after) p.set('after', o.after);
  if (o.before) p.set('before', o.before);
  for (const [k, v] of Object.entries(extra)) p.set(k, v);
  return `https://arctic-shift.photon-reddit.com/api/${kind}/search?${p}`;
}

function printPost(p) {
  const link = p.permalink ? `https://www.reddit.com${p.permalink}` : p.url || '';
  console.log(`[${day(p.created_utc)}] r/${p.subreddit} · score ${p.score ?? '?'} · ${p.num_comments ?? '?'} comments · id ${p.id}`);
  console.log(`  ${clip(p.title, 200)}`);
  if (link) console.log(`  ${link}`);
  if (p.selftext && p.selftext !== '[removed]' && p.selftext !== '[deleted]') console.log(`  ${clip(p.selftext, 700)}`);
  console.log('');
}

function printComment(c, indent = '') {
  const link = c.permalink ? `https://www.reddit.com${c.permalink}` : '';
  console.log(`${indent}[${day(c.created_utc)}] r/${c.subreddit} · score ${c.score ?? '?'} · ${link || 'post ' + String(c.link_id || '').replace('t3_', '')}`);
  console.log(`${indent}  ${clip(c.body, 900)}`);
  console.log('');
}

async function search(o) {
  const kind = o.comments ? 'comment' : 'submission';
  let items = [];
  try {
    const j = await getJSON(pullpushURL(kind, o));
    items = (j && j.data) || [];
  } catch (e) { console.error(`pullpush failed: ${e.message}`); }
  if (!items.length) {
    try {
      const j = await getJSON(arcticURL(o.comments ? 'comments' : 'posts', o));
      items = (j && j.data) || [];
    } catch (e) { console.error(`arctic-shift failed: ${e.message}`); }
  }
  if (!items.length) { console.log('No results (archives may lag; try other words, or WebSearch with site:reddit.com).'); return; }
  console.log(`${items.length} ${o.comments ? 'comments' : 'posts'} for "${o.q}"${o.sub ? ' in r/' + o.sub : ''} (newest first)\n`);
  for (const it of items) (o.comments ? printComment(it) : printPost(it));
}

async function thread(ref) {
  const m = /comments\/([a-z0-9]+)/i.exec(ref) || /^([a-z0-9]{5,10})$/i.exec(ref);
  if (!m) { console.error('Give a Reddit post URL or id.'); process.exit(2); }
  const id = m[1];
  let post = null;
  let comments = [];
  try {
    const j = await getJSON(`https://api.pullpush.io/reddit/search/submission/?ids=${id}`);
    post = j && j.data && j.data[0];
    await sleep(1500);
    const c = await getJSON(`https://api.pullpush.io/reddit/search/comment/?link_id=${id}&size=100&sort=asc&sort_type=created_utc`);
    comments = (c && c.data) || [];
  } catch (e) { console.error(`pullpush failed: ${e.message}`); }
  if (!post || !comments.length) {
    try {
      if (!post) {
        const j = await getJSON(`https://arctic-shift.photon-reddit.com/api/posts/ids?ids=${id}`);
        post = j && j.data && j.data[0];
      }
      if (!comments.length) {
        const c = await getJSON(`https://arctic-shift.photon-reddit.com/api/comments/search?link_id=${id}&limit=100&sort=asc`);
        comments = (c && c.data) || [];
      }
    } catch (e) { console.error(`arctic-shift failed: ${e.message}`); }
  }
  if (!post) { console.log('Post not found in the archives (it may be too new). Try WebFetch on the reddit URL, or WebSearch.'); return; }
  printPost(Object.assign({}, post, { selftext: post.selftext }));
  if (post.selftext) console.log(`FULL POST TEXT:\n${post.selftext}\n`);
  console.log(`--- ${comments.length} comments (oldest first; archive snapshot) ---\n`);
  for (const c of comments) printComment(c, '  ');
}

(async () => {
  const o = parseArgs(process.argv.slice(2));
  if (o.cmd === 'search' && o.q) await search(o);
  else if (o.cmd === 'thread' && o.q) await thread(o.q);
  else {
    console.log(require('node:fs').readFileSync(__filename, 'utf8').split('\n').slice(1, 17).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
    process.exit(2);
  }
})().catch((e) => { console.error(e.stack || String(e)); process.exit(1); });
