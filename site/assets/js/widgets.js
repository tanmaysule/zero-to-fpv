/* Zero to FPV — widgets.js (v1 site kit). Small helpers for chapter interactives.
   Classic script, no modules, no network. Defines FPV.widgets (alias FPV.w) and FPV.fmt.
   Pure helpers (FPV.fmt) also load in Node for unit tests: require('site/assets/js/widgets.js').
   Usage and examples: process/standards/site-v1-handbook.md and site/dev/components.html. */
(function (global) {
  'use strict';
  var FPV = global.FPV = global.FPV || {};

  /* ---------------------------------------------------------------- formatting (pure) */
  // Indian digit grouping: 1234567.8 -> "12,34,567.8" (last three digits, then pairs).
  function groupIndian(intStr) {
    if (intStr.length <= 3) return intStr;
    var last3 = intStr.slice(-3), rest = intStr.slice(0, -3);
    return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
  }
  function num(n, digits) {
    if (typeof n !== 'number' || !isFinite(n)) return '–';
    var d = digits == null ? (Math.abs(n) >= 100 || Number.isInteger(n) ? 0 : 1) : digits;
    var neg = n < 0;
    var fixed = Math.abs(n).toFixed(d);
    var parts = fixed.split('.');
    var out = groupIndian(parts[0]) + (parts[1] ? '.' + parts[1] : '');
    if (neg && Number(fixed) !== 0) out = '−' + out;
    return out;
  }
  function inr(n, digits) {
    if (typeof n !== 'number' || !isFinite(n)) return '–';
    var s = num(Math.abs(n), digits == null ? 0 : digits);
    return (n < 0 && Math.round(Math.abs(n)) !== 0 ? '−' : '') + '₹' + s;
  }
  // Compact rupees: 150000 -> "₹1.5 lakh"; 25000000 -> "₹2.5 crore"; below 1 lakh -> full figure.
  function inrShort(n) {
    if (typeof n !== 'number' || !isFinite(n)) return '–';
    var a = Math.abs(n), sign = n < 0 ? '−' : '';
    function trim(x) { return x.toFixed(x < 10 ? 2 : 1).replace(/\.?0+$/, ''); }
    if (a >= 1e7) return sign + '₹' + trim(a / 1e7) + ' crore';
    if (a >= 1e5) return sign + '₹' + trim(a / 1e5) + ' lakh';
    return inr(n);
  }
  // Round to a sensible number of significant figures for display (e.g. physics results).
  function sig(n, figures) {
    if (!isFinite(n) || n === 0) return n;
    var f = figures || 3, p = Math.pow(10, f - Math.ceil(Math.log10(Math.abs(n))));
    return Math.round(n * p) / p;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function niceTicks(min, max, count) {
    if (!(max > min)) return [min];
    var span = max - min, step = Math.pow(10, Math.floor(Math.log10(span / (count || 5))));
    var err = (count || 5) / span * step;
    if (err <= 0.15) step *= 10; else if (err <= 0.35) step *= 5; else if (err <= 0.75) step *= 2;
    var ticks = [], dec = Math.max(0, -Math.floor(Math.log10(step))), first = Math.ceil(min / step - 1e-9);
    for (var k = first; k * step <= max + step * 1e-9; k++) ticks.push(Number((k * step).toFixed(dec)));
    return ticks;
  }
  // Spoken form of one readout for the live region: "Label 12 unit, warning. Note".
  var LEVEL_WORDS = { good: 'good', warn: 'warning', bad: 'problem' };
  function readoutSpeech(label, value, unit, level, note) {
    var s = [label, value, unit].filter(function (x) { return x != null && x !== ''; }).join(' ');
    if (level && LEVEL_WORDS[level]) s += ', ' + LEVEL_WORDS[level];
    if (note) s += '. ' + note;
    return s;
  }
  FPV.fmt = { num: num, inr: inr, inrShort: inrShort, sig: sig, groupIndian: groupIndian, readoutSpeech: readoutSpeech };
  FPV.math = { clamp: clamp, lerp: lerp, niceTicks: niceTicks };

  if (typeof module === 'object' && module.exports) module.exports = { fmt: FPV.fmt, math: FPV.math };
  if (!global.document) return;

  /* ---------------------------------------------------------------- DOM helpers */
  var doc = global.document;
  var uid = 0;
  function id(prefix) { uid += 1; return (prefix || 'w') + '-' + uid; }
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
  function resolve(target) { return typeof target === 'string' ? doc.querySelector(target) : target; }
  function reducedMotion() {
    var r = doc.documentElement.getAttribute('data-motion');
    if (r === 'reduce') return true;
    if (r === 'allow') return false;
    return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function fmtValue(spec, v) {
    if (spec.format) return spec.format(v);
    var step = spec.step || 1, d = step >= 1 ? 0 : Math.min(3, String(step).split('.')[1].length);
    return num(Number(v), d);
  }
  function emitter() {
    var fns = [];
    return { on: function (fn) { fns.push(fn); }, emit: function (v) { fns.forEach(function (f) { f(v); }); } };
  }

  /* ---------------------------------------------------------------- panel */
  // Turns a widget figure into a working panel: removes the no-JS fallback, returns the areas to fill.
  // opts.split: put controls beside the view when the widget is ≥ 40rem wide.
  function panel(target, opts) {
    var root = resolve(target);
    if (!root) throw new Error('FPV.widgets.panel: element not found');
    opts = opts || {};
    var fallback = root.querySelector('[data-fallback]');
    if (fallback) fallback.hidden = true;
    var body = el('div', { class: 'widget__body' + (opts.split === false ? '' : ' widget__body--split') });
    var controls = el('div', { class: 'widget__controls' });
    var view = el('div', { class: 'widget__view' });
    // Readouts are not live themselves (a slider drag would re-announce every one on every tick);
    // output() writes the primary readout, debounced, into this one region instead.
    var outputs = el('div', { class: 'widget__outputs' });
    view.appendChild(outputs);
    view.appendChild(el('div', { class: 'visually-hidden widget__live', 'aria-live': 'polite', 'aria-atomic': 'true' }));
    body.appendChild(controls); body.appendChild(view);
    var caption = root.querySelector(':scope > figcaption');
    if (caption) root.insertBefore(body, caption); else root.appendChild(body);
    root.setAttribute('data-enhanced', '');
    return { root: root, body: body, controls: controls, view: view, outputs: outputs };
  }

  /* ---------------------------------------------------------------- controls */
  // slider({label, min, max, step, value, unit, hint, format}) → control
  function slider(parent, spec) {
    var inputId = id('sl');
    var valueEl = el('output', { class: 'ctl__value', for: inputId });
    var input = el('input', { type: 'range', id: inputId, min: spec.min, max: spec.max, step: spec.step || 1, value: spec.value });
    var wrap = el('div', { class: 'ctl ctl--slider' }, [
      el('div', { class: 'ctl__top' }, [el('label', { class: 'ctl__label', for: inputId, text: spec.label }), valueEl]),
      input,
      spec.hint ? el('p', { class: 'ctl__hint', text: spec.hint }) : null,
    ]);
    resolve(parent).appendChild(wrap);
    var ev = emitter();
    function paint() {
      var v = Number(input.value), lo = Number(spec.min), hi = Number(spec.max);
      input.style.setProperty('--fill', ((v - lo) / (hi - lo) * 100).toFixed(2) + '%');
      var text = fmtValue(spec, v) + (spec.unit ? ' ' + spec.unit : '');
      valueEl.textContent = text;
      input.setAttribute('aria-valuetext', text);
    }
    input.addEventListener('input', function () { paint(); ev.emit(Number(input.value)); });
    paint();
    return {
      el: wrap, input: input, on: ev.on,
      get value() { return Number(input.value); },
      set: function (v) { input.value = v; paint(); ev.emit(Number(input.value)); },
    };
  }
  // select({label, options:[{value,label}] | [[value,label]], value, hint}) → control
  function select(parent, spec) {
    var inputId = id('se');
    var input = el('select', { id: inputId });
    (spec.options || []).forEach(function (o) {
      var value = Array.isArray(o) ? o[0] : (typeof o === 'object' ? o.value : o);
      var label = Array.isArray(o) ? o[1] : (typeof o === 'object' ? o.label : o);
      input.appendChild(el('option', { value: value, text: label }));
    });
    if (spec.value != null) input.value = String(spec.value);
    var wrap = el('div', { class: 'ctl ctl--select' }, [
      el('label', { class: 'ctl__label', for: inputId, text: spec.label }), input,
      spec.hint ? el('p', { class: 'ctl__hint', text: spec.hint }) : null,
    ]);
    resolve(parent).appendChild(wrap);
    var ev = emitter();
    input.addEventListener('change', function () { ev.emit(input.value); });
    return {
      el: wrap, input: input, on: ev.on,
      get value() { return input.value; },
      set: function (v) { input.value = String(v); ev.emit(input.value); },
    };
  }
  // toggle({label, value}) → control (a switch; role="switch" on a real checkbox)
  function toggle(parent, spec) {
    var input = el('input', { type: 'checkbox', role: 'switch' });
    input.checked = !!spec.value;
    var wrap = el('div', { class: 'ctl ctl--toggle' }, [
      el('label', null, [el('span', { text: spec.label }), input, el('span', { class: 'switch', 'aria-hidden': 'true' })]),
      spec.hint ? el('p', { class: 'ctl__hint', text: spec.hint }) : null,
    ]);
    resolve(parent).appendChild(wrap);
    var ev = emitter();
    input.addEventListener('change', function () { ev.emit(input.checked); });
    return {
      el: wrap, input: input, on: ev.on,
      get value() { return input.checked; },
      set: function (v) { input.checked = !!v; ev.emit(input.checked); },
    };
  }
  // output({label, unit, primary, note}) → { set(text, level?, note?) }  (only the primary readout is announced, debounced 500 ms)
  //    level: 'good' | 'warn' | 'bad' | null
  function output(parent, spec) {
    var valueEl = el('span', { class: 'readout__value' });
    var unitEl = spec.unit ? el('span', { class: 'readout__unit', text: spec.unit }) : null;
    var noteEl = el('span', { class: 'readout__note', text: spec.note || '' });
    if (!spec.note) noteEl.hidden = true;
    var box = el('div', { class: 'readout' + (spec.primary ? ' readout--primary' : '') }, [
      el('span', { class: 'readout__label', text: spec.label }),
      el('span', null, [valueEl, unitEl]), noteEl,
    ]);
    resolve(parent).appendChild(box);
    var timer = 0, first = true, lastSpoken = '';
    function speak(msg) {
      var root = box.closest('[data-enhanced]'), live = root && root.querySelector('.widget__live');
      if (!live || msg === lastSpoken) return;
      lastSpoken = msg;
      live.textContent = msg;
    }
    return {
      el: box,
      // set(text, level, note): a null/undefined/'' note clears the old note.
      set: function (text, level, note) {
        valueEl.textContent = text;
        if (level) box.setAttribute('data-level', level); else box.removeAttribute('data-level');
        noteEl.textContent = note == null ? '' : note; noteEl.hidden = !noteEl.textContent;
        if (!spec.primary) return;
        var msg = readoutSpeech(spec.label, text, spec.unit, level, note);
        if (first) { first = false; lastSpoken = msg; return; }   // initial paint is not news
        global.clearTimeout(timer);
        timer = global.setTimeout(function () { speak(msg); }, 500);
      },
    };
  }
  // bind([controls], fn): run fn now and whenever any control changes. fn receives the controls' values.
  function bind(controls, fn) {
    var scheduled = false;
    function run() {
      scheduled = false;
      fn(controls.map(function (c) { return c.value; }));
    }
    function later() { if (!scheduled) { scheduled = true; (global.requestAnimationFrame || setTimeout)(run); } }
    controls.forEach(function (c) { c.on(later); });
    run();
    return run;
  }

  /* ---------------------------------------------------------------- canvas stage */
  // stage(parent, {height | aspect, draw(ctx, w, h, t, dt), animate, label}) → { redraw, play, pause, color, canvas }
  // Caps devicePixelRatio at 2, resizes with ResizeObserver, pauses off-screen / hidden tab, honours reduced motion.
  function stage(parent, opts) {
    opts = opts || {};
    var canvas = el('canvas', { role: 'img', 'aria-label': opts.label || 'Animated diagram' });
    var box = el('div', { class: 'stage' }, [canvas]);
    if (opts.aspect) box.style.aspectRatio = String(opts.aspect); else box.style.blockSize = (opts.height || 240) + 'px';
    resolve(parent).appendChild(box);
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, raf = 0, last = 0, t = 0, visible = true;
    var wantsPlay = !!opts.animate && !reducedMotion();
    var playBtn = null;
    function size() {
      var r = box.getBoundingClientRect(), dpr = Math.min(2, global.devicePixelRatio || 1);
      w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function frame(now) {
      raf = 0;
      var dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now; t += dt;
      ctx.clearRect(0, 0, w, h);
      opts.draw(ctx, w, h, t, dt);
      if (wantsPlay && visible && !doc.hidden) raf = global.requestAnimationFrame(frame);
    }
    function redraw() { if (!raf) { last = 0; raf = global.requestAnimationFrame(frame); } }
    function play() { wantsPlay = true; syncBtn(); redraw(); }
    function pause() { wantsPlay = false; syncBtn(); }
    function syncBtn() {
      if (!playBtn) return;
      playBtn.setAttribute('aria-label', wantsPlay ? 'Pause animation' : 'Play animation');
      playBtn.firstChild.setAttribute('data-icon', wantsPlay ? 'pause' : 'play');
    }
    if (opts.animate) {
      playBtn = el('button', { type: 'button', class: 'icon-btn stage__play' }, [el('span', { class: 'icon', 'aria-hidden': 'true' })]);
      playBtn.addEventListener('click', function () { if (wantsPlay) pause(); else play(); });
      box.appendChild(playBtn); syncBtn();
    }
    size();
    if (global.ResizeObserver) new global.ResizeObserver(function () { size(); redraw(); }).observe(box);
    if (global.IntersectionObserver) {
      new global.IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible) redraw();
      }).observe(box);
    }
    doc.addEventListener('visibilitychange', function () { if (!doc.hidden) redraw(); });
    redraw();
    return {
      canvas: canvas, el: box, redraw: redraw, play: play, pause: pause,
      get width() { return w; }, get height() { return h; },
      // Resolve a CSS custom property (e.g. '--svg-accent') to a real colour for canvas drawing.
      color: function (name) { return getComputedStyle(box).getPropertyValue(name).trim() || '#888'; },
    };
  }

  /* ---------------------------------------------------------------- SVG charts */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function s(tag, attrs, text) {
    var e = doc.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] != null) e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }
  // chart(parent, {type:'line'|'bar', title, width, height, x:{label,min,max,format}, y:{label,min,max,format},
  //               series:[{name, data:[[x,y],…]}]  (bar: data:[[category, value],…], one series)})
  // → { el, update(series, x?, y?) }. Lines are labelled at their ends; bars carry value labels.
  function chart(parent, cfg) {
    var W = cfg.width || 440, H = cfg.height || 260;
    var m = { t: 22, r: cfg.type === 'bar' ? 12 : 92, b: 46, l: 70 };
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'chart', role: 'img' });
    var title = s('title', null, cfg.title || 'Chart');
    svg.appendChild(title);
    var g = s('g'); svg.appendChild(g);
    resolve(parent).appendChild(svg);
    function draw(series, xc, yc) {
      xc = xc || cfg.x || {}; yc = yc || cfg.y || {};
      while (g.firstChild) g.removeChild(g.firstChild);
      series = (series || []).filter(function (sr) { return sr && sr.data && sr.data.length; });
      if (!series.length) return;
      var pw = W - m.l - m.r, ph = H - m.t - m.b;
      var all = [];
      series.forEach(function (sr) { sr.data.forEach(function (p) { all.push(p); }); });
      var yMin = yc.min != null ? yc.min : Math.min(0, Math.min.apply(null, all.map(function (p) { return p[1]; })));
      var yMax = yc.max != null ? yc.max : Math.max.apply(null, all.map(function (p) { return p[1]; })) * 1.1 || 1;
      var yfmt = yc.format || function (v) { return num(v); };
      var Y = function (v) { return m.t + ph - (v - yMin) / (yMax - yMin) * ph; };
      niceTicks(yMin, yMax, 5).forEach(function (tv) {
        g.appendChild(s('line', { x1: m.l, x2: m.l + pw, y1: Y(tv), y2: Y(tv), class: 'gridline' }));
        g.appendChild(s('text', { x: m.l - 8, y: Y(tv) + 4, 'text-anchor': 'end' }, yfmt(tv)));
      });
      g.appendChild(s('line', { x1: m.l, x2: m.l + pw, y1: m.t + ph, y2: m.t + ph, class: 'axis' }));
      if (yc.label) g.appendChild(s('text', { x: 14, y: m.t + ph / 2, transform: 'rotate(-90 14 ' + (m.t + ph / 2) + ')', 'text-anchor': 'middle', class: 'chart__label' }, yc.label));
      if (xc.label) g.appendChild(s('text', { x: m.l + pw / 2, y: H - 6, 'text-anchor': 'middle', class: 'chart__label' }, xc.label));
      var summary = [];
      if (cfg.type === 'bar') {
        var data = series[0].data, n = data.length, bw = pw / n;
        data.forEach(function (p, i) {
          var x = m.l + i * bw + bw * 0.15, y = Y(Math.max(p[1], yMin)), bh = Y(yMin) - y;
          var cls = 'series-' + ((p[2] && p[2].series) || (series[0].series || 1));
          g.appendChild(s('rect', { x: x, y: y, width: bw * 0.7, height: Math.max(0, bh), rx: 3, class: cls }));
          g.appendChild(s('text', { x: x + bw * 0.35, y: y - 6, 'text-anchor': 'middle', class: 'bar-value' }, yfmt(p[1])));
          g.appendChild(s('text', { x: x + bw * 0.35, y: m.t + ph + 18, 'text-anchor': 'middle' }, String(p[0])));
          summary.push(p[0] + ': ' + yfmt(p[1]));
        });
      } else {
        var xs = all.map(function (p) { return p[0]; });
        var xMin = xc.min != null ? xc.min : Math.min.apply(null, xs);
        var xMax = xc.max != null ? xc.max : Math.max.apply(null, xs);
        var xfmt = xc.format || function (v) { return num(v); };
        var X = function (v) { return m.l + (v - xMin) / (xMax - xMin || 1) * pw; };
        niceTicks(xMin, xMax, 6).forEach(function (tv) {
          g.appendChild(s('line', { x1: X(tv), x2: X(tv), y1: m.t + ph, y2: m.t + ph + 5, class: 'axis' }));
          g.appendChild(s('text', { x: X(tv), y: m.t + ph + 18, 'text-anchor': 'middle' }, xfmt(tv)));
        });
        series.forEach(function (sr, i) {
          var cls = 'series-' + (sr.series || i + 1);
          var d = sr.data.map(function (p, j) { return (j ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ');
          g.appendChild(s('path', { d: d, class: 'line ' + cls, 'stroke-dasharray': sr.dashed ? '6 5' : null }));
          var lastP = sr.data[sr.data.length - 1];
          if (lastP) g.appendChild(s('text', { x: X(lastP[0]) + 6, y: Y(lastP[1]) + 4, class: 'chart__label' }, sr.name || ''));
          (sr.markers || []).forEach(function (p) { g.appendChild(s('circle', { cx: X(p[0]), cy: Y(p[1]), r: 5, class: 'marker ' + cls })); });
          if (lastP) summary.push((sr.name || 'Series ' + (i + 1)) + ' ends at ' + yfmt(lastP[1]));
        });
      }
      svg.setAttribute('aria-label', (cfg.title ? cfg.title + '. ' : '') + summary.join('; '));
    }
    draw(cfg.series || [], cfg.x, cfg.y);
    return { el: svg, update: draw };
  }

  FPV.widgets = FPV.w = {
    panel: panel, slider: slider, select: select, toggle: toggle, output: output, bind: bind,
    stage: stage, chart: chart, el: el, reducedMotion: reducedMotion, fmt: FPV.fmt, math: FPV.math,
  };
})(typeof window !== 'undefined' ? window : globalThis);
