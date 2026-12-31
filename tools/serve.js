#!/usr/bin/env node
// Tiny static server that serves site/ the way GitHub Pages does: over http, under a sub-path, case-sensitive.
// Use it to try what only works over http(s), such as the offline service worker.
//   node tools/serve.js                           -> http://localhost:8123/repo/
//   node tools/serve.js --port 9000 --base /zero-to-fpv/
// Node built-ins only. "/repo" redirects to "/repo/", a folder URL serves its index.html, and anything missing
// (including a path in the wrong case) gets site/404.html with status 404, like GitHub Pages.
'use strict';
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { makeResolver } = require('./check-site.js');

const SITE = path.resolve(__dirname, '..', 'site');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8',
};

// Maps a request path to what to serve: { redirect } | { rel } (a site-relative path to look up) | { notFound }.
function route(base, urlPath) {
  let p;
  try { p = decodeURIComponent(String(urlPath).replace(/[?#].*$/, '')); } catch { return { notFound: true }; }
  if (p === base.replace(/\/$/, '')) return { redirect: base };
  if (!p.startsWith(base)) return { notFound: true };
  const rel = p.slice(base.length);
  if (rel.split('/').some((seg) => seg === '..' || seg === '.')) return { notFound: true };
  return { rel: rel === '' || rel.endsWith('/') ? rel + 'index.html' : rel };
}

// Starts the server; resolves to the http.Server. `files` can replace a file's contents (used by tests).
function start({ port = 8123, base = '/repo/', root = SITE, files = {}, log = null } = {}) {
  const resolveExact = makeResolver(root);
  const server = http.createServer((req, res) => {
    const r = route(base, req.url);
    if (log) log(req.method, req.url);
    if (r.redirect) { res.writeHead(301, { Location: r.redirect }); res.end(); return; }
    let body = null, status = 200, file = null;
    if (r.rel != null && Object.prototype.hasOwnProperty.call(files, r.rel)) { body = Buffer.from(files[r.rel]); file = r.rel; }
    else if (r.rel != null) {
      const found = resolveExact(path.join(root, r.rel));
      if (found.ok) { body = fs.readFileSync(found.path); file = found.path; }
    }
    if (body == null) { status = 404; file = path.join(root, '404.html'); body = fs.existsSync(file) ? fs.readFileSync(file) : Buffer.from('Not found'); }
    res.writeHead(status, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': body.length, 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : body);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
  let base = opt('--base', '/repo/');
  if (!base.startsWith('/')) base = '/' + base;
  if (!base.endsWith('/')) base += '/';
  start({ port: Number(opt('--port', 8123)), base }).then((s) => {
    console.log(`Serving site/ at http://localhost:${s.address().port}${base}  (Ctrl+C to stop)`);
  }, (e) => { console.error(e.message); process.exit(1); });
}
module.exports = { start, route };
