/* Zero to FPV — site.js (v1 site kit). One classic script; no modules, no network requests.
   Loaded in <head> after the data files. It sets the theme before first paint, then on DOMContentLoaded:
   builds the sidebar/drawer nav, search, theme toggle, on-page TOC, reading progress, prev/next,
   "mark chapter done", glossary and citation popovers, and every component found by data attribute.
   Over http(s) only (GitHub Pages), it also registers the offline service worker (sw.js) and adds the
   "Save the guide for offline use" control to the footer; on file:// that part does nothing.
   Content stays readable with JavaScript off. Pure helpers load in Node for tests. */
(function (global) {
  'use strict';
  var FPV = global.FPV = global.FPV || {};
  FPV.data = FPV.data || {};
  FPV.version = '1.0.0';

  /* =============================================================== pure helpers */
  function slugify(text) {
    return String(text).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
      .replace(/₹/g, 'rs').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64) || 'section';
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function normalize(s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, ''); }
  function tokens(q) { return normalize(q).split(/[^a-z0-9₹.+-]+/).filter(function (t) { return t.length > 1 || /\d/.test(t); }); }

  // Search over FPV.data.searchIndex = { pages: [{ u, t, k, s: [[heading, anchor, text], …] }] }.
  // Every query token must appear in the page title, section heading or section text.
  function searchRun(index, query, limit) {
    var toks = tokens(query);
    if (!toks.length || !index || !index.pages) return [];
    var hits = [];
    index.pages.forEach(function (p) {
      var title = normalize(p.t);
      var sections = p.s && p.s.length ? p.s : [['', '', '']];
      sections.forEach(function (sec) {
        var head = normalize(sec[0]), text = normalize(sec[2]);
        var score = 0;
        for (var i = 0; i < toks.length; i++) {
          var t = toks[i], inT = title.indexOf(t) >= 0, inH = head.indexOf(t) >= 0, inX = text.indexOf(t) >= 0;
          if (!inT && !inH && !inX) return;
          score += (inH ? 6 : 0) + (inT ? 3 : 0) + (inX ? 1 : 0);
          if (inH && new RegExp('(^|[^a-z0-9])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(head)) score += 2;
        }
        if (p.k === 'chapter') score += 1.5; else if (p.k === 'library') score -= 1;
        if (!sec[0]) score += 2; // page-level hit
        hits.push({ url: p.u + (sec[1] ? '#' + sec[1] : ''), page: p.t, heading: sec[0], text: sec[2], kind: p.k, score: score });
      });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    var seen = {}, out = [];
    for (var i = 0; i < hits.length && out.length < (limit || 12); i++) {
      if (seen[hits[i].url]) continue;
      seen[hits[i].url] = 1; out.push(hits[i]);
    }
    return out;
  }
  // A snippet of `text` around the first query token, HTML-escaped, with <mark> around matches.
  function snippet(text, query, len) {
    text = String(text || ''); len = len || 140;
    var toks = tokens(query), low = normalize(text), at = -1;
    toks.forEach(function (t) { var i = low.indexOf(t); if (i >= 0 && (at < 0 || i < at)) at = i; });
    var start = Math.max(0, at < 0 ? 0 : at - Math.round(len / 3));
    var cut = text.slice(start, start + len);
    var out = escapeHtml((start > 0 ? '…' : '') + cut + (start + len < text.length ? '…' : ''));
    toks.forEach(function (t) {
      if (!t) return;
      out = out.replace(new RegExp('(' + escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
    });
    return out;
  }
  function flatChapters(course) {
    return ((course && course.chapters) || []).slice().sort(function (a, b) { return a.order - b.order; });
  }
  // Prev/next among chapters that exist (ready !== false); the current chapter always counts.
  function neighbours(course, id) {
    var list = flatChapters(course).filter(function (c) { return c.ready !== false || c.id === id; }), i = -1;
    list.forEach(function (c, j) { if (c.id === id) i = j; });
    return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null, index: i, total: list.length };
  }
  function sortValue(text) {
    var t = String(text).replace(/[,\s₹]/g, '').replace(/−/g, '-');
    var m = t.match(/^[-+]?\d*\.?\d+/);
    return m ? parseFloat(m[0]) : null;
  }
  // The site root from this script's own URL (".../repo/assets/js/site.js" -> ".../repo/"): right at any page
  // depth, on file:// and under a GitHub Pages sub-path, unlike anything derived from location.
  function siteRoot(scriptSrc) { return scriptSrc ? String(scriptSrc).replace(/assets\/js\/site\.js(?:[?#].*)?$/, '') : ''; }
  // Offline copies need a service worker, and browsers run those only over http(s) — never on file://.
  function canGoOffline(protocol, nav) { return /^https?:$/.test(protocol) && !!nav && 'serviceWorker' in nav; }
  // Download sizes for people paying for mobile data: decimal MB, at least 0.1, no line break before "MB".
  function formatMB(bytes) {
    var mb = (Number(bytes) || 0) / 1e6;
    return (mb <= 0 ? '0' : mb < 0.1 ? '0.1' : mb < 10 ? mb.toFixed(1) : String(Math.round(mb))) + ' MB';
  }

  FPV.util = { slugify: slugify, escapeHtml: escapeHtml, normalize: normalize, tokens: tokens, sortValue: sortValue,
    siteRoot: siteRoot, canGoOffline: canGoOffline, formatMB: formatMB };
  FPV.search = { run: searchRun, snippet: snippet };
  FPV.course = { chapters: flatChapters, neighbours: neighbours };
  if (typeof module === 'object' && module.exports) module.exports = FPV;
  if (!global.document) return;

  /* =============================================================== browser setup (runs immediately) */
  var doc = global.document, html = doc.documentElement;
  var script = doc.currentScript;
  // The site root, derived from this script's own URL, so links work from any depth, on file:// and on a sub-path.
  var ROOT = siteRoot(script && script.src);
  FPV.root = ROOT;
  FPV.url = function (path) { return ROOT + path; };

  var store = FPV.store = {
    get: function (key, fallback) {
      try { var v = global.localStorage.getItem('fpv:v1:' + key); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { global.localStorage.setItem('fpv:v1:' + key, JSON.stringify(value)); return true; } catch (e) { return false; }
    },
    remove: function (key) { try { global.localStorage.removeItem('fpv:v1:' + key); } catch (e) { /* ignore */ } },
  };

  html.classList.add('js');
  var savedTheme = store.get('theme', null);
  if (savedTheme === 'light' || savedTheme === 'dark') html.setAttribute('data-theme', savedTheme);

  function el(tag, attrs, kids) {
    var e = doc.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v;
      else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (k) { if (k != null) e.appendChild(typeof k === 'string' ? doc.createTextNode(k) : k); });
    return e;
  }
  function icon(name) { return el('span', { class: 'icon', 'data-icon': name, 'aria-hidden': 'true' }); }
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function samePage(a, b) { return a.replace(/[#?].*$/, '').replace(/\/index\.html$/, '/') === b.replace(/[#?].*$/, '').replace(/\/index\.html$/, '/'); }
  var live = null;
  function announce(msg) {
    if (!live) { live = el('div', { class: 'visually-hidden', 'aria-live': 'polite' }); doc.body.appendChild(live); }
    live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 50);
  }
  FPV.announce = announce;
  function pageKey() { return location.pathname.replace(/^.*\/site\//, '').replace(/^\//, '') || 'index.html'; }

  var course = function () { return FPV.data.course || { parts: [], chapters: [], pages: [] }; };
  var chapterId = function () { return doc.body.getAttribute('data-chapter') || ''; };

  /* =============================================================== theme */
  function effectiveTheme() {
    var t = html.getAttribute('data-theme');
    if (t) return t;
    return global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function themeButton() {
    var btn = el('button', { type: 'button', class: 'icon-btn theme-toggle', 'aria-label': 'Dark theme' }, [icon('moon')]);
    function sync() {
      var dark = effectiveTheme() === 'dark';
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.firstChild.setAttribute('data-icon', dark ? 'sun' : 'moon');
      btn.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    }
    btn.addEventListener('click', function () {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next); store.set('theme', next); sync();
    });
    if (global.matchMedia) {
      var mq = global.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', sync);
    }
    sync();
    return btn;
  }

  /* =============================================================== header, nav, drawer, search */
  var drawerMq = global.matchMedia ? global.matchMedia('(max-width: 63.99em)') : { matches: false };
  var navToggle = null, nav = null, scrim = null, lastFocus = null;

  function buildHeader() {
    var header = $('.site-header');
    if (!header) return;
    nav = $('#site-nav');
    var tools = $('.site-header__tools', header);
    if (!tools) { tools = el('div', { class: 'site-header__tools' }); header.appendChild(tools); }
    if (nav) {
      navToggle = el('button', { type: 'button', class: 'icon-btn nav-toggle', 'aria-controls': 'site-nav', 'aria-expanded': 'false', 'aria-label': 'Open chapter menu' }, [icon('menu')]);
      header.insertBefore(navToggle, header.firstChild);
      navToggle.addEventListener('click', function () { openDrawer(); });
      var searchBtn = el('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Search the guide' }, [icon('search')]);
      searchBtn.addEventListener('click', function () {
        if (drawerMq.matches) openDrawer(true);
        var input = $('.search input', nav);
        if (input) { input.focus(); input.select(); }
      });
      tools.appendChild(searchBtn);
    }
    tools.appendChild(themeButton());
    var bar = el('div', { class: 'reading-progress', 'aria-hidden': 'true' }, [el('span')]);
    header.appendChild(bar);
    var span = bar.firstChild, ticking = false;
    function update() {
      ticking = false;
      var max = doc.documentElement.scrollHeight - global.innerHeight;
      span.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, global.scrollY / max) : 0).toFixed(4) + ')';
    }
    global.addEventListener('scroll', function () { if (!ticking) { ticking = true; global.requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  function setInert(on) {
    $$('body > *').forEach(function (n) {
      if (n === scrim || n.contains(nav) || n.tagName === 'SCRIPT') return;
      if (on) n.setAttribute('inert', ''); else n.removeAttribute('inert');
    });
    // nav lives inside .page: make its siblings inert too
    if (nav && nav.parentNode) $$(':scope > *', nav.parentNode).forEach(function (n) {
      if (n === nav) return;
      if (on) n.setAttribute('inert', ''); else n.removeAttribute('inert');
    });
  }
  function openDrawer(skipFocus) {
    if (!nav || !drawerMq.matches) return;
    lastFocus = doc.activeElement;
    if (!scrim) {
      scrim = el('div', { class: 'scrim', 'aria-hidden': 'true' });
      scrim.addEventListener('click', function () { closeDrawer(); });
      doc.body.appendChild(scrim);
    }
    scrim.hidden = false;
    html.setAttribute('data-drawer', 'open');
    navToggle.setAttribute('aria-expanded', 'true');
    nav.setAttribute('role', 'dialog'); nav.setAttribute('aria-modal', 'true');
    setInert(true);
    if (!skipFocus) {
      var cur = $('[aria-current="page"]', nav) || $('.nav-close', nav);
      if (cur) cur.focus();
    }
  }
  function closeDrawer(noReturn) {
    if (html.getAttribute('data-drawer') !== 'open') return;
    html.removeAttribute('data-drawer');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    nav.removeAttribute('role'); nav.removeAttribute('aria-modal');
    setInert(false);
    if (scrim) setTimeout(function () { if (html.getAttribute('data-drawer') !== 'open') scrim.hidden = true; }, 330);
    if (!noReturn && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  FPV.drawer = { open: openDrawer, close: closeDrawer };

  function doneMap() { var d = store.get('done', {}); return d && typeof d === 'object' ? d : {}; }

  function buildNav() {
    if (!nav) return;
    var c = course(), here = location.href, done = doneMap();
    var inner = el('div', { class: 'site-nav__inner' });
    var closeBtn = el('button', { type: 'button', class: 'icon-btn nav-close', 'aria-label': 'Close chapter menu' }, [icon('close')]);
    closeBtn.addEventListener('click', function () { closeDrawer(); });
    inner.appendChild(el('div', { class: 'site-nav__head' }, [el('p', { class: 'kicker', text: 'The guide' }), closeBtn]));
    inner.appendChild(buildSearch());

    var chapters = flatChapters(c);
    var doneCount = chapters.filter(function (ch) { return done[ch.id]; }).length;
    if (chapters.length) {
      var fill = el('span', { class: 'meter__fill' });
      fill.style.inlineSize = (doneCount / chapters.length * 100).toFixed(1) + '%';
      inner.appendChild(el('div', { class: 'nav-progress' }, [
        el('p', { class: 'nav-progress__text', text: doneCount + ' of ' + chapters.length + ' chapters done' }),
        el('span', { class: 'meter', role: 'presentation' }, [fill]),
      ]));
    }
    var pages = c.pages || [];
    var home = pages.filter(function (p) { return p.id === 'home'; })[0];
    if (home) inner.appendChild(navList([{ href: ROOT + home.path, title: 'Start here', num: '' }], here));
    (c.parts || []).forEach(function (part) {
      var items = chapters.filter(function (ch) { return ch.part === part.id; }).map(function (ch) {
        return { href: ROOT + 'chapters/' + ch.id + '.html', title: ch.title, num: String(ch.order), done: !!done[ch.id], id: ch.id, soon: ch.ready === false && ch.id !== chapterId() };
      });
      if (!items.length) return;
      var block = el('div', { class: 'nav-part' }, [el('p', { class: 'nav-part__title', text: 'Part ' + part.letter + ' · ' + part.title })]);
      block.appendChild(navList(items, here));
      inner.appendChild(block);
    });
    var refs = pages.filter(function (p) { return p.id !== 'home' && p.ready !== false; });
    if (refs.length) {
      var rb = el('div', { class: 'nav-part' }, [el('p', { class: 'nav-part__title', text: 'Reference' })]);
      rb.appendChild(navList(refs.map(function (p) { return { href: ROOT + p.path, title: p.title, num: '' }; }), here));
      inner.appendChild(rb);
    }
    nav.innerHTML = '';
    nav.appendChild(inner);
    nav.setAttribute('aria-label', 'Guide');
    nav.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (a && drawerMq.matches) closeDrawer(true);
    });
  }
  function navList(items, here) {
    var ul = el('ul', { class: 'nav-list' });
    items.forEach(function (it) {
      var done = el('span', { class: 'icon nav-link__done', 'data-icon': 'check', 'aria-hidden': 'true' });
      if (!it.done) done.hidden = true;
      var a = el(it.soon ? 'span' : 'a', { class: 'nav-link', href: it.soon ? null : it.href, 'data-chapter-link': it.id || null, 'data-soon': it.soon ? '' : null }, [
        el('span', { class: 'nav-link__num', text: it.num }), el('span', { text: it.title }), done,
        it.done ? el('span', { class: 'visually-hidden', text: ' (done)' }) : null,
        it.soon ? el('span', { class: 'nav-link__soon', text: 'soon' }) : null,
      ]);
      if (!it.soon && samePage(it.href, here)) a.setAttribute('aria-current', 'page');
      ul.appendChild(el('li', null, [a]));
    });
    return ul;
  }

  /* search box: the index (assets/data/search-index.js) is loaded on first use */
  var indexState = 'none', indexWaiters = [];
  function loadScript(path, cb) {
    var s = el('script', { src: ROOT + path });
    s.onload = function () { cb(true); }; s.onerror = function () { cb(false); };
    doc.head.appendChild(s);
  }
  function withIndex(cb) {
    if (FPV.data.searchIndex) return cb(FPV.data.searchIndex);
    indexWaiters.push(cb);
    if (indexState !== 'none') return;
    indexState = 'loading';
    loadScript('assets/data/search-index.js', function () {
      indexState = 'done';
      var w = indexWaiters; indexWaiters = [];
      w.forEach(function (f) { f(FPV.data.searchIndex || null); });
    });
  }
  function buildSearch() {
    var inputId = 'site-search-input';
    var input = el('input', { type: 'search', id: inputId, autocomplete: 'off', placeholder: 'Search the guide', 'aria-describedby': 'site-search-status' });
    var status = el('p', { class: 'search__status', id: 'site-search-status', 'aria-live': 'polite' });
    var list = el('ul', { class: 'search__results' });
    var form = el('form', { class: 'search', role: 'search' }, [
      el('label', { class: 'visually-hidden', for: inputId, text: 'Search the guide' }),
      el('div', { class: 'search__field' }, [icon('search'), input]), status, list,
    ]);
    form.querySelector('.icon').classList.add('search__icon');
    form.addEventListener('submit', function (e) { e.preventDefault(); var a = $('a', list); if (a) a.click(); });
    var timer = 0;
    function run() {
      var q = input.value.trim();
      if (q.length < 2) { list.innerHTML = ''; status.textContent = ''; return; }
      withIndex(function (idx) {
        if (input.value.trim() !== q) return;
        if (!idx) { status.textContent = 'Search is not available yet (the index has not been built).'; return; }
        var hits = searchRun(idx, q, 12);
        list.innerHTML = '';
        hits.forEach(function (h) {
          var a = el('a', { href: ROOT + h.url });
          a.innerHTML = '<span class="search__hit-where">' + escapeHtml(h.kind === 'library' ? 'Library · ' + h.page : h.page) + '</span>' +
            '<span class="search__hit-title">' + escapeHtml(h.heading || h.page) + '</span>' +
            (h.text ? '<span class="search__hit-text">' + snippet(h.text, q, 120) + '</span>' : '');
          list.appendChild(el('li', null, [a]));
        });
        status.textContent = hits.length ? hits.length + (hits.length === 12 ? '+' : '') + ' result' + (hits.length === 1 ? '' : 's') : 'No results for “' + q + '”.';
      });
    }
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    input.addEventListener('focus', function () { withIndex(function () {}); }, { once: true });
    return form;
  }

  /* =============================================================== TOC */
  function buildToc() {
    var scope = $('[data-toc]') || $('.prose');
    if (!scope || scope.hasAttribute('data-no-toc')) return;
    var heads = $$('h2, h3', scope).filter(function (h) {
      return !h.closest('.chapter-head, .link-card, .callout, details, .quiz, .flashcards, .widget, .figure, [data-toc-skip]');
    });
    if (heads.length < 3) return;
    var used = {};
    $$('[id]').forEach(function (n) { used[n.id] = 1; });
    heads.forEach(function (h) {
      if (!h.id) { var base = slugify(h.textContent), id = base, n = 2; while (used[id]) id = base + '-' + n++; h.id = id; used[id] = 1; }
    });
    function list() {
      var ol = el('ol');
      heads.forEach(function (h) {
        var text = h.getAttribute('data-toc-label') || h.textContent.trim();
        ol.appendChild(el('li', { class: h.tagName === 'H3' ? 'toc__h3' : 'toc__h2' }, [el('a', { href: '#' + h.id, text: text })]));
      });
      return ol;
    }
    var rail = $('.toc-rail');
    if (rail) {
      rail.appendChild(el('nav', { class: 'toc', 'aria-label': 'On this page' }, [el('p', { class: 'toc__title kicker', text: 'On this page' }), list()]));
      var page = rail.closest('.page'); if (page) page.classList.add('page--toc');
    }
    var inline = el('details', { class: 'toc-inline' }, [el('summary', { text: 'On this page' }), el('nav', { class: 'toc', 'aria-label': 'On this page' }, [list()])]);
    var head = $('.chapter-head', scope);
    var anchor = head ? head.nextElementSibling : scope.firstElementChild;
    while (anchor && anchor.classList.contains('status-note')) anchor = anchor.nextElementSibling;
    if (anchor) scope.insertBefore(inline, anchor); else scope.appendChild(inline);
    inline.addEventListener('click', function (e) { if (e.target.closest('a')) inline.open = false; });
    // scrollspy
    if (global.IntersectionObserver) {
      var links = $$('.toc a'), current = null;
      var io = new global.IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) current = en.target.id; });
        if (!current) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      }, { rootMargin: '-10% 0px -75% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
  }

  /* =============================================================== chapter end: done + pager */
  function buildChapterEnd() {
    var id = chapterId();
    var main = $('main');
    if (!id || !main) return;
    var nb = neighbours(course(), id);
    var article = $('.prose', main) || main;
    var done = !!doneMap()[id];
    var btn = el('button', { type: 'button', class: 'btn', 'aria-pressed': done ? 'true' : 'false' });
    function sync(d) {
      btn.setAttribute('aria-pressed', d ? 'true' : 'false');
      btn.innerHTML = '';
      btn.appendChild(icon(d ? 'check' : 'target'));
      btn.appendChild(doc.createTextNode(d ? 'Chapter done' : 'Mark this chapter as done'));
    }
    sync(done);
    btn.addEventListener('click', function () {
      var map = doneMap();
      if (map[id]) delete map[id]; else map[id] = new Date().toISOString().slice(0, 10);
      store.set('done', map); sync(!!map[id]);
      announce(map[id] ? 'Chapter marked as done.' : 'Chapter marked as not done.');
      var link = nav && nav.querySelector('[data-chapter-link="' + id + '"] .nav-link__done');
      if (link) link.hidden = !map[id];
      var m = doneMap(), total = flatChapters(course()).length, n = flatChapters(course()).filter(function (c) { return m[c.id]; }).length;
      var t = nav && $('.nav-progress__text', nav), f = nav && $('.meter__fill', nav);
      if (t) t.textContent = n + ' of ' + total + ' chapters done';
      if (f) f.style.inlineSize = (n / total * 100).toFixed(1) + '%';
    });
    var all = flatChapters(course()), me = all.filter(function (c) { return c.id === id; })[0];
    var end = el('div', { class: 'chapter-end' }, [
      el('p', { text: me ? 'Chapter ' + me.order + ' of ' + all.length + '. Your progress is saved in this browser only.' : 'Your progress is saved in this browser only.' }),
      btn,
    ]);
    var pager = $('.pager', main) || el('nav', { class: 'pager' });
    pager.setAttribute('aria-label', 'Previous and next chapter');
    pager.innerHTML = '';
    if (nb.prev) pager.appendChild(el('a', { class: 'pager__prev', href: ROOT + 'chapters/' + nb.prev.id + '.html', rel: 'prev' }, [
      el('span', { class: 'pager__dir', text: '← Previous' }), el('span', { class: 'pager__title', text: nb.prev.order + '. ' + nb.prev.title })]));
    if (nb.next) pager.appendChild(el('a', { class: 'pager__next', href: ROOT + 'chapters/' + nb.next.id + '.html', rel: 'next' }, [
      el('span', { class: 'pager__dir', text: 'Next →' }), el('span', { class: 'pager__title', text: nb.next.order + '. ' + nb.next.title })]));
    if (!pager.parentNode) main.appendChild(pager);
    pager.parentNode.insertBefore(end, pager);
  }
  function markDoneCards() {
    var done = doneMap();
    $$('[data-chapter-card]').forEach(function (c) {
      if (done[c.getAttribute('data-chapter-card')]) {
        c.setAttribute('data-done', '');
        var t = $('.card__title', c); if (t) t.appendChild(el('span', { class: 'visually-hidden', text: ' (done)' }));
      }
    });
  }

  /* =============================================================== popovers (glossary terms, citations) */
  var pop = null, popOwner = null, pinned = false, hoverTimer = 0, closeTimer = 0;
  function closePopover(returnFocus) {
    if (!pop) return;
    if (popOwner) { popOwner.setAttribute('aria-expanded', 'false'); popOwner.removeAttribute('aria-describedby'); }
    if (pop.parentNode) pop.parentNode.removeChild(pop);
    if (returnFocus && popOwner) popOwner.focus();
    pop = null; popOwner = null; pinned = false;
  }
  function placePopover() {
    if (!pop || !popOwner) return;
    var r = popOwner.getBoundingClientRect(), vw = doc.documentElement.clientWidth, vh = global.innerHeight;
    var pw = pop.offsetWidth, ph = pop.offsetHeight;
    var left = Math.max(8, Math.min(vw - pw - 8, r.left + r.width / 2 - pw / 2));
    var top = r.bottom + 8;
    if (top + ph > vh - 8 && r.top - ph - 8 > 8) top = r.top - ph - 8;
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
    if (r.bottom < 0 || r.top > vh) closePopover();
  }
  function openPopover(owner, title, bodyHtml, more, pin) {
    if (popOwner === owner && pop) { if (pin) pinned = true; return; }
    closePopover();
    popOwner = owner; pinned = !!pin;
    var pid = 'fpv-popover';
    var closeBtn = el('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Close' }, [icon('close')]);
    closeBtn.addEventListener('click', function () { closePopover(true); });
    pop = el('span', { class: 'popover', id: pid, role: 'tooltip' }, [
      el('span', { class: 'popover__head' }, [el('span', { class: 'popover__term', text: title }), closeBtn]),
      el('span', { class: 'popover__body', html: bodyHtml }),
    ]);
    pop.style.display = 'block';
    if (more) pop.appendChild(el('a', { class: 'popover__more', href: more.href, text: more.text }));
    owner.parentNode.insertBefore(pop, owner.nextSibling);
    owner.setAttribute('aria-expanded', 'true');
    owner.setAttribute('aria-describedby', pid);
    pop.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
    pop.addEventListener('mouseleave', function () { if (!pinned) closeTimer = setTimeout(function () { closePopover(); }, 250); });
    placePopover();
  }
  function termData(key) {
    var g = FPV.data.glossary || {};
    return g[key] || g[String(key).toLowerCase()] || null;
  }
  function showTerm(a, pin) {
    var key = a.getAttribute('data-term') || slugify(a.textContent);
    var t = termData(key);
    var body = t ? escapeHtml(t.def) : 'This term is in the <a href="' + escapeHtml(ROOT + 'reference/glossary.html#term-' + key) + '">glossary</a>.';
    if (!t && !FPV.glossaryLoaded) { loadGlossaries(function () { if (popOwner === a) { closePopover(); showTerm(a, pin); } }); }
    openPopover(a, t ? t.term : a.textContent, body, { href: ROOT + 'reference/glossary.html#term-' + key, text: 'Open the glossary' }, pin);
  }
  function showCite(a, pin) {
    var href = a.getAttribute('href') || '';
    var target = href.charAt(0) === '#' ? doc.getElementById(href.slice(1)) : null;
    if (!target) return false;
    var clone = target.cloneNode(true);
    $$('.sources__back, [id]', clone).forEach(function (n) { if (n.classList.contains('sources__back')) n.remove(); else n.removeAttribute('id'); });
    var num = (a.textContent || '').replace(/[\[\]]/g, '');
    openPopover(a, 'Source ' + num, clone.innerHTML, { href: href, text: 'Go to the source list' }, pin);
    return true;
  }
  function initPopovers() {
    var canHover = global.matchMedia && global.matchMedia('(hover: hover) and (pointer: fine)').matches;
    $$('.term').forEach(function (a) {
      a.setAttribute('aria-expanded', 'false');
      if (a.tagName !== 'A' && a.tagName !== 'BUTTON') { a.setAttribute('tabindex', '0'); a.setAttribute('role', 'button'); }
    });
    doc.addEventListener('click', function (e) {
      var term = e.target.closest && e.target.closest('.term');
      var cite = e.target.closest && e.target.closest('a.cite');
      if (term) {
        e.preventDefault();
        if (popOwner === term && pinned) closePopover(); else { if (popOwner === term) pinned = true; else showTerm(term, true); }
        return;
      }
      if (cite) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (popOwner === cite && pinned) return; // second tap follows the link
        if (showCite(cite, true)) e.preventDefault();
        return;
      }
      if (pop && !pop.contains(e.target)) closePopover();
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (pop) { closePopover(true); return; }
        if (html.getAttribute('data-drawer') === 'open') closeDrawer();
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('term') && e.target.tagName !== 'A') {
        e.preventDefault(); showTerm(e.target, true);
      }
    });
    doc.addEventListener('focusin', function (e) {
      var t = e.target;
      if (t.classList && t.classList.contains('term') && popOwner !== t) showTerm(t, false);
      else if (pop && !pop.contains(t) && t !== popOwner) closePopover();
    });
    if (canHover) {
      doc.addEventListener('mouseover', function (e) {
        var t = e.target.closest && e.target.closest('.term, a.cite');
        if (!t) return;
        clearTimeout(closeTimer); clearTimeout(hoverTimer);
        if (popOwner === t) return;
        hoverTimer = setTimeout(function () { if (t.classList.contains('term')) showTerm(t, false); else showCite(t, false); }, 180);
      });
      doc.addEventListener('mouseout', function (e) {
        var t = e.target.closest && e.target.closest('.term, a.cite');
        if (!t) return;
        clearTimeout(hoverTimer);
        if (popOwner === t && !pinned) closeTimer = setTimeout(function () { closePopover(); }, 250);
      });
    }
    global.addEventListener('scroll', function () { if (pop) placePopover(); }, { passive: true });
    global.addEventListener('resize', function () { if (pop) placePopover(); });
  }

  /* citations: number back-links in the sources list */
  function initSources() {
    var cites = $$('a.cite[href^="#"]');
    var firstFor = {};
    cites.forEach(function (a, i) {
      var target = a.getAttribute('href').slice(1);
      if (!a.id) a.id = 'cite-' + target + '-' + (i + 1);
      if (!a.hasAttribute('aria-label')) a.setAttribute('aria-label', 'Source ' + (a.textContent || '').replace(/[\[\]]/g, ''));
      if (!firstFor[target]) firstFor[target] = a.id;
    });
    Object.keys(firstFor).forEach(function (t) {
      var li = doc.getElementById(t);
      if (li && !$('.sources__back', li)) li.appendChild(el('a', { class: 'sources__back', href: '#' + firstFor[t], 'aria-label': 'Back to where source is cited', text: '↩' }));
    });
  }

  /* glossary: chapter files register into FPV.data.glossary; load them all, once */
  var glossaryWaiters = [];
  FPV.glossaryLoaded = false;
  function loadGlossaries(cb) {
    if (FPV.glossaryLoaded) { if (cb) cb(); return; }
    if (cb) glossaryWaiters.push(cb);
    if (loadGlossaries.started) return;
    loadGlossaries.started = true;
    var ids = flatChapters(course()).map(function (c) { return c.id; });
    var have = FPV.data.glossaryFiles || {};
    var pending = 0;
    function done() {
      pending -= 1;
      if (pending > 0) return;
      FPV.glossaryLoaded = true;
      var w = glossaryWaiters; glossaryWaiters = [];
      w.forEach(function (f) { f(); });
    }
    ids.forEach(function (id) {
      if (have[id]) return;
      pending += 1;
      loadScript('assets/data/glossary/' + id + '.js', done);
    });
    if (!pending) { pending = 1; done(); }
  }
  FPV.whenGlossaryReady = loadGlossaries;

  /* =============================================================== components */
  var components = FPV.components = FPV.components || {};

  components.checklist = function (box) {
    var id = box.id || box.getAttribute('data-id');
    var key = id ? 'check:' + pageKey() + '#' + id : null;
    var boxes = $$('input[type="checkbox"]', box);
    var saved = key ? store.get(key, []) : [];
    boxes.forEach(function (b, i) {
      if (saved.indexOf(i) >= 0) b.checked = true;
      var label = b.closest('label');
      if (label) {
        // wrap everything after the checkbox (text and inline markup) in one span, so it flows as text and the checked style applies
        var after = []; for (var n = b.nextSibling; n; n = n.nextSibling) if (n.nodeType === 1 || n.textContent.trim()) after.push(n);
        if (!(after.length === 1 && after[0].tagName === 'SPAN' && !after[0].className)) {
          var span = el('span'); while (b.nextSibling) span.appendChild(b.nextSibling); label.appendChild(span);
        }
      }
    });
    var count = el('span', { class: 'checklist__count', 'aria-live': 'polite' });
    var fill = el('span', { class: 'meter__fill' });
    var reset = el('button', { type: 'button', class: 'btn btn--quiet btn--small' }, [icon('reset'), 'Reset']);
    function sync(save) {
      var on = [];
      boxes.forEach(function (b, i) { if (b.checked) on.push(i); });
      count.textContent = on.length + ' of ' + boxes.length + ' done';
      fill.style.inlineSize = (boxes.length ? on.length / boxes.length * 100 : 0) + '%';
      if (save && key) store.set(key, on);
    }
    box.addEventListener('change', function () { sync(true); });
    reset.addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); sync(true); announce('Checklist reset.'); });
    var title = $('.checklist__title', box);
    var head = el('div', { class: 'checklist__head' });
    if (title) { box.insertBefore(head, title); head.appendChild(title); } else box.insertBefore(head, box.firstChild);
    head.appendChild(count);
    box.appendChild(el('div', { class: 'checklist__foot' }, [el('span', { class: 'meter', role: 'presentation' }, [fill]), reset]));
    sync(false);
  };

  components.quiz = function (quiz) {
    var items = $$('.quiz__item', quiz);
    var firstTry = {}, answered = {};
    var score = el('p', { class: 'quiz__score', 'aria-live': 'polite' });
    items.forEach(function (item, qi) {
      var opts = $$('.quiz__opt', item);
      var status = el('p', { class: 'visually-hidden', 'aria-live': 'polite' });
      var reveal = el('button', { type: 'button', class: 'btn btn--quiet btn--small', hidden: true, text: 'Show the answer' });
      var actions = el('div', { class: 'quiz__actions' }, [reveal]);
      item.appendChild(actions); item.appendChild(status);
      opts.forEach(function (o) {
        var why = $('.quiz__why', o);
        var right = o.hasAttribute('data-correct');
        if (why && !$('.quiz__verdict', why)) {
          why.insertBefore(el('span', { class: 'quiz__verdict quiz__verdict--' + (right ? 'right' : 'wrong'), text: right ? 'Correct.' : 'Not quite.' }), why.firstChild);
        }
        var input = $('input', o);
        if (!input) return;
        input.addEventListener('change', function () {
          opts.forEach(function (x) { x.removeAttribute('data-picked'); });
          o.setAttribute('data-picked', '');
          if (firstTry[qi] == null) firstTry[qi] = right;
          if (right) { answered[qi] = true; reveal.hidden = true; } else reveal.hidden = false;
          status.textContent = (right ? 'Correct. ' : 'Not quite. ') + (why ? why.textContent.replace(/^(Correct\.|Not quite\.)\s*/, '') : '');
          updateScore();
        });
      });
      reveal.addEventListener('click', function () {
        opts.forEach(function (x) { if (x.hasAttribute('data-correct')) x.setAttribute('data-revealed', ''); });
        answered[qi] = true; reveal.hidden = true; updateScore();
        var c = $('.quiz__opt[data-correct] input', item); if (c) c.focus();
      });
    });
    function updateScore() {
      var n = Object.keys(answered).length;
      if (items.length < 2) return;
      var right = Object.keys(firstTry).filter(function (k) { return firstTry[k]; }).length;
      score.textContent = n === items.length ? 'Done: ' + right + ' of ' + items.length + ' right first time.' : n + ' of ' + items.length + ' answered.';
    }
    if (items.length > 1) quiz.appendChild(score);
  };

  components.flashcards = function (box) {
    var list = $('.flashcards__list', box);
    if (!list) return;
    var cards = $$('.flashcard', list).map(function (c) { return { front: $('dt', c).innerHTML, back: $('dd', c).innerHTML }; });
    if (!cards.length) return;
    list.hidden = true;
    var order = cards.map(function (_, i) { return i; }), pos = 0;
    var front = el('span', { class: 'deck__face deck__face--front' });
    var back = el('span', { class: 'deck__face deck__face--back' });
    var card = el('button', { type: 'button', class: 'deck__card', 'aria-pressed': 'false' }, [el('span', { class: 'deck__inner' }, [front, back])]);
    var count = el('span', { class: 'deck__count', 'aria-live': 'polite' });
    var prev = el('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Previous card' }, [icon('chevron-left')]);
    var next = el('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Next card' }, [icon('chevron-right')]);
    var flip = el('button', { type: 'button', class: 'btn btn--small' }, [icon('flip'), 'Flip']);
    var shuffle = el('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Shuffle cards' }, [icon('shuffle')]);
    function show() {
      var c = cards[order[pos]];
      card.setAttribute('aria-pressed', 'false');
      front.innerHTML = '<small>Term</small><span>' + c.front + '</span>';
      back.innerHTML = '<small>Meaning</small><span>' + c.back + '</span>';
      back.setAttribute('aria-hidden', 'true'); front.removeAttribute('aria-hidden');
      card.setAttribute('aria-label', 'Card ' + (pos + 1) + ': ' + front.textContent.replace(/^Term/, '') + '. Press to show the meaning.');
      count.textContent = 'Card ' + (pos + 1) + ' of ' + cards.length;
    }
    function doFlip() {
      var on = card.getAttribute('aria-pressed') !== 'true';
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) { front.setAttribute('aria-hidden', 'true'); back.removeAttribute('aria-hidden'); card.setAttribute('aria-label', 'Meaning: ' + back.textContent.replace(/^Meaning/, '')); }
      else show();
    }
    card.addEventListener('click', doFlip); flip.addEventListener('click', doFlip);
    prev.addEventListener('click', function () { pos = (pos - 1 + cards.length) % cards.length; show(); });
    next.addEventListener('click', function () { pos = (pos + 1) % cards.length; show(); });
    shuffle.addEventListener('click', function () {
      for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
      pos = 0; show(); announce('Cards shuffled.');
    });
    var deck = el('div', { class: 'deck' }, [card, el('div', { class: 'deck__controls' }, [count, el('div', { class: 'deck__nav' }, [shuffle, prev, flip, next])])]);
    list.parentNode.insertBefore(deck, list.nextSibling);
    show();
  };

  function sortableTable(table) {
    var head = table.tHead && table.tHead.rows[0];
    var body = table.tBodies[0];
    if (!head || !body) return;
    Array.prototype.forEach.call(head.cells, function (th, col) {
      if (th.getAttribute('data-sort') === 'none') return;
      var btn = el('button', { type: 'button', class: 'sort-btn' });
      while (th.firstChild) btn.appendChild(th.firstChild);
      th.appendChild(btn);
      btn.addEventListener('click', function () {
        var dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        Array.prototype.forEach.call(head.cells, function (c) { c.removeAttribute('aria-sort'); });
        th.setAttribute('aria-sort', dir);
        var rows = Array.prototype.slice.call(body.rows);
        var numeric = rows.every(function (r) { var c = r.cells[col]; var t = c ? (c.getAttribute('data-value') || c.textContent).trim() : ''; return t === '' || t === '–' || sortValue(t) != null; });
        rows.sort(function (a, b) {
          var ta = a.cells[col] ? (a.cells[col].getAttribute('data-value') || a.cells[col].textContent).trim() : '';
          var tb = b.cells[col] ? (b.cells[col].getAttribute('data-value') || b.cells[col].textContent).trim() : '';
          var r;
          if (numeric) { var na = sortValue(ta), nb = sortValue(tb); r = (na == null ? Infinity : na) - (nb == null ? Infinity : nb); }
          else r = ta.localeCompare(tb, 'en-IN', { numeric: true, sensitivity: 'base' });
          return dir === 'ascending' ? r : -r;
        });
        rows.forEach(function (r) { body.appendChild(r); });
        announce('Sorted by ' + btn.textContent + ', ' + dir + '.');
      });
    });
  }
  function tableHints() {
    $$('.table-wrap').forEach(function (w) {
      var capEl = $('caption', w);
      if (capEl && !$('.caption-text', capEl)) { var ct = el('span', { class: 'caption-text' }); while (capEl.firstChild) ct.appendChild(capEl.firstChild); capEl.appendChild(ct); }
      if (!w.hasAttribute('tabindex')) w.setAttribute('tabindex', '0');
      if (!w.hasAttribute('role')) w.setAttribute('role', 'region');
      if (!w.hasAttribute('aria-label')) { var cap = $('caption', w); w.setAttribute('aria-label', cap ? cap.textContent.trim() : 'Table'); }
      function check() {
        var over = w.scrollWidth > w.clientWidth + 2;
        var hint = w.previousElementSibling && w.previousElementSibling.classList.contains('table-hint') ? w.previousElementSibling : null;
        if (over && !hint) w.parentNode.insertBefore(el('p', { class: 'table-hint', 'aria-hidden': 'true', text: 'Swipe or scroll sideways to see the whole table →' }), w);
        if (!over && hint) hint.remove();
      }
      check();
      if (global.ResizeObserver) new global.ResizeObserver(check).observe(w);
    });
  }

  FPV.init = function (root) {
    root = root || doc;
    $$('[data-component]', root).forEach(function (node) {
      if (node.hasAttribute('data-enhanced')) return;
      node.getAttribute('data-component').split(/\s+/).forEach(function (name) {
        var fn = components[name];
        if (!fn) { if (global.console) console.warn('FPV: unknown component "' + name + '"'); return; }
        try { fn(node); } catch (err) { if (global.console) console.error('FPV component ' + name + ' failed:', err); }
      });
      node.setAttribute('data-enhanced', '');
    });
    $$('table[data-sortable]', root).forEach(function (t) { if (!t.hasAttribute('data-enhanced')) { sortableTable(t); t.setAttribute('data-enhanced', ''); } });
  };

  /* =============================================================== offline copy (http(s) only) */
  // Over http(s) (GitHub Pages) this registers sw.js and adds a "Save the guide for offline use" control to the
  // footer. The worker owns the file lists (assets/data/offline-manifest.js); this side only shows sizes and
  // progress, and asks the worker to download one small batch at a time. On file:// it does nothing at all.
  var OFFLINE_BATCH = 12;
  function initOffline() {
    var sw = global.navigator && global.navigator.serviceWorker;
    if (!canGoOffline(location.protocol, global.navigator) || !/\/$/.test(ROOT)) return;
    // Added here rather than in every page's <head>: installable "add to home screen" with our name and icon,
    // and a tab icon (without one, browsers ask the host for /favicon.ico, outside the site, and get a 404).
    if (!$('link[rel="manifest"]')) doc.head.appendChild(el('link', { rel: 'manifest', href: ROOT + 'manifest.webmanifest' }));
    if (!$('link[rel="apple-touch-icon"]')) doc.head.appendChild(el('link', { rel: 'apple-touch-icon', href: ROOT + 'assets/icons/icon-192.png' }));
    if (!$('link[rel~="icon"]')) doc.head.appendChild(el('link', { rel: 'icon', type: 'image/svg+xml', href: ROOT + 'assets/icons/icon.svg' }));
    function register() {
      sw.register(ROOT + 'sw.js', { scope: ROOT, updateViaCache: 'none' })
        .then(function () { return sw.ready; })
        .then(function (reg) { offlineControl(reg); })
        .catch(function () { /* no worker (blocked, private mode): leave the control out */ });
    }
    // After load, so registering never competes with the page itself for a slow connection.
    if (doc.readyState === 'complete') register(); else global.addEventListener('load', register);
  }

  // One request to the worker, answered through a private MessageChannel.
  function askWorker(reg, msg) {
    return new Promise(function (resolve, reject) {
      if (!reg.active) { reject(new Error('the offline helper is not running')); return; }
      var ch = new global.MessageChannel();
      var timer = setTimeout(function () { reject(new Error('the offline helper did not answer')); }, 90000);
      ch.port1.onmessage = function (e) {
        clearTimeout(timer);
        if (e.data && e.data.error) reject(new Error(e.data.error)); else resolve(e.data);
      };
      reg.active.postMessage(msg, [ch.port2]);
    });
  }

  function offlineControl(reg) {
    var footer = $('.site-footer');
    if (!footer || $('#offline-save')) return;
    var coreBtn = el('button', { type: 'button', class: 'btn btn--primary' });
    var libBtn = el('button', { type: 'button', class: 'btn' });
    var cancel = el('button', { type: 'button', class: 'btn btn--quiet', hidden: true, text: 'Stop' });
    var fill = el('span', { class: 'meter__fill' });
    var meter = el('span', { class: 'meter', role: 'progressbar', 'aria-label': 'Saving for offline use', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '0' }, [fill]);
    var count = el('span', { class: 'offline__count' });
    var progress = el('div', { class: 'offline__progress', hidden: true }, [meter, count]);
    var status = el('p', { class: 'offline__status', 'aria-live': 'polite' });
    var note = el('p', { class: 'offline__note' });
    var box = el('div', { class: 'offline', id: 'offline-save', role: 'group', 'aria-labelledby': 'offline-title' }, [
      el('p', { class: 'offline__title', id: 'offline-title', text: 'Save the guide for offline use' }),
      el('p', { text: 'For flying spots with no mobile signal: keep the chapters, pre-flight checklists and calculators on this device. Afterwards, open the guide in this browser as usual, even with no signal.' }),
      status, el('div', { class: 'offline__actions' }, [coreBtn, libBtn, cancel]), progress, note,
    ]);

    var info = null, running = false, stopped = false;
    function complete(g) { return g.files > 0 && g.have >= g.files; }
    function show(message, state) {
      var c = info.groups.core, lib = info.groups.library, coreDone = complete(c), libDone = complete(lib);
      coreBtn.hidden = coreDone;
      coreBtn.textContent = 'Save the guide (' + formatMB(c.transfer) + ')';
      libBtn.hidden = libDone || !lib.files;
      libBtn.textContent = coreDone ? 'Also save the research library (' + formatMB(lib.transfer) + ')'
        : 'Save the guide and the research library (' + formatMB(c.transfer + lib.transfer) + ')';
      var stored = (coreDone ? 0 : c.bytes) + (libDone ? 0 : lib.bytes);
      note.textContent = coreDone && libDone ? 'It updates itself whenever you open the guide with a connection.'
        : 'Sizes are the mobile data used. The research library is ' + lib.files + ' extra pages of source notes. ' +
          'On this device the copy takes about ' + formatMB(stored) + ' more.';
      if (message == null) message = coreDone ? 'Saved on this device' + (libDone ? ', with the research library' : '') + '. The guide works here with no signal.' : '';
      status.textContent = message; status.hidden = !message;
      if (state || coreDone) status.setAttribute('data-state', state || 'done'); else status.removeAttribute('data-state');
    }
    function refresh(message, state) {
      return askWorker(reg, { type: 'status' }).then(function (r) { info = r; show(message, state); });
    }
    function save(groups) {
      if (running || !info) return;
      running = true; stopped = false;
      // Ask the browser not to clear the copy when the phone runs low on space (it may say no; that is fine).
      if (global.navigator.storage && global.navigator.storage.persist) global.navigator.storage.persist().catch(function () {});
      var total = 0, done = 0, failed = 0, chain = Promise.resolve();
      groups.forEach(function (g) { total += info.groups[g].files; });
      function tick() {
        var pct = total ? Math.round(done / total * 100) : 100;
        fill.style.inlineSize = pct + '%'; meter.setAttribute('aria-valuenow', String(pct));
        count.textContent = done + ' of ' + total + ' files';
      }
      groups.forEach(function (g) {
        for (var from = 0; from < info.groups[g].files; from += OFFLINE_BATCH) (function (g, from) {
          chain = chain.then(function () {
            if (stopped) return;
            return askWorker(reg, { type: 'save', group: g, from: from, count: OFFLINE_BATCH }).then(function (r) {
              done = Math.min(total, done + Math.min(OFFLINE_BATCH, r.total - from)); failed += r.failed.length; tick();
            });
          });
        })(g, from);
      });
      coreBtn.disabled = libBtn.disabled = true; cancel.hidden = false; progress.hidden = false; tick();
      status.removeAttribute('data-state'); status.hidden = false;
      status.textContent = 'Saving… keep this page open until it says done.';
      function end(err) {
        running = false; coreBtn.disabled = libBtn.disabled = false; cancel.hidden = true; progress.hidden = true;
        var msg = null, state = null;
        if (err) { msg = 'Saving stopped (' + err.message + '). Files already saved are kept; check the connection and press the button again to finish.'; state = 'error'; }
        else if (stopped) { msg = 'Stopped. Files already saved are kept; press the button again to finish.'; state = 'error'; }
        else if (failed) { msg = failed + ' of ' + total + ' files could not be downloaded. Check the connection and press the button again to finish.'; state = 'error'; }
        refresh(msg, state).catch(function () { status.textContent = msg || 'Done.'; });
      }
      chain.then(function () { end(null); }, end);
    }
    coreBtn.addEventListener('click', function () { save(['core']); });
    libBtn.addEventListener('click', function () { save(complete(info.groups.core) ? ['library'] : ['core', 'library']); });
    cancel.addEventListener('click', function () { stopped = true; });
    refresh().then(function () {
      footer.insertBefore(box, footer.firstChild);
      var navInner = nav && $('.site-nav__inner', nav);
      if (navInner) navInner.appendChild(el('div', { class: 'nav-part' }, [el('p', { class: 'nav-part__title', text: 'No signal?' }),
        navList([{ href: '#offline-save', title: 'Save the guide for offline use', num: '' }], location.href)]));
    }).catch(function () { /* the worker did not answer: leave the control out */ });
  }

  /* print: open every disclosure, then restore */
  function printSupport() {
    var opened = [];
    global.addEventListener('beforeprint', function () { opened = $$('details:not([open])'); opened.forEach(function (d) { d.open = true; }); });
    global.addEventListener('afterprint', function () { opened.forEach(function (d) { d.open = false; }); opened = []; });
  }

  function start() {
    try { buildHeader(); } catch (e) { console.error(e); }
    try { buildNav(); } catch (e) { console.error(e); }
    try { buildToc(); } catch (e) { console.error(e); }
    try { buildChapterEnd(); markDoneCards(); } catch (e) { console.error(e); }
    try { initSources(); initPopovers(); } catch (e) { console.error(e); }
    try { FPV.init(doc); tableHints(); } catch (e) { console.error(e); }
    try { initOffline(); } catch (e) { console.error(e); }
    printSupport();
    if (drawerMq.addEventListener) drawerMq.addEventListener('change', function () { if (!drawerMq.matches) closeDrawer(true); });
    var idle = global.requestIdleCallback || function (f) { return setTimeout(f, 400); };
    idle(function () { loadGlossaries(); });
    html.setAttribute('data-ready', '');
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
})(typeof window !== 'undefined' ? window : globalThis);
