/* Weight-budget explorable for chapter 2. Drawing and wiring only; the maths and every readout string
   are in the .model.js file (tested by node tools/test.js). */
(function () {
  'use strict';
  var root = document.getElementById('weight-budget');
  if (!root || !window.FPV || !FPV.widgets || !FPV.sizesModel) return;
  var W = FPV.widgets, fmt = FPV.fmt, M = FPV.sizesModel;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var p = W.panel('#weight-budget');

  function opts(table) { return Object.keys(table).map(function (k) { return [k, table[k].label]; }); }
  function grams(total) { return fmt.num(total, total % 1 ? 1 : 0); }

  var START = 'seeker3';
  var quad = W.select(p.controls, { label: 'Start from a real quad', options: opts(M.QUADS), value: START });
  var dry = W.slider(p.controls, { label: 'Quad without battery (video unit included)', min: 10, max: 1300, step: 1, value: M.QUADS[START].dry, unit: 'g' });
  var pack = W.select(p.controls, { label: 'Battery pack', options: opts(M.PACKS), value: M.QUADS[START].pack });
  var cam = W.select(p.controls, { label: 'Extra camera', options: opts(M.CAMERAS), value: 'none' });
  var extras = W.slider(p.controls, { label: 'Anything else (GPS, guards, bigger antennas)', min: 0, max: 150, step: 1, value: 0, unit: 'g' });

  var outW = W.output(p.outputs, { label: 'All-up weight', unit: 'g', primary: true });
  var outC = W.output(p.outputs, { label: 'India class (Rule 5)' });
  var outM = W.output(p.outputs, { label: 'Room before the next class' });

  var svg = document.createElementNS(SVGNS, 'svg');
  svg.setAttribute('viewBox', '0 0 400 170');
  svg.setAttribute('role', 'img');
  svg.setAttribute('class', 'wb-svg');
  p.view.appendChild(svg);

  function s(tag, attrs, text) {
    var e = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    svg.appendChild(e);
    return e;
  }

  var STYLE = {
    dry: 'f-soft s-muted', pack: 'f-power s-power', camera: 'f-signal s-signal', extras: 'f-air s-air',
  };

  function draw(parts, total, cls) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var x0 = 10, w = 380, y = 62, h = 32;
    var max = M.axisMax(total);
    var X = function (g) { return x0 + g / max * w; };
    var x = x0;
    M.segments(parts).forEach(function (sg) {
      var wd = sg.g / max * w;
      s('rect', { x: x.toFixed(1), y: y, width: Math.max(wd, 1).toFixed(1), height: h, class: STYLE[sg.key], 'stroke-width': 1.5 });
      x += wd;
    });
    // class limits that fit on the axis
    [[250, '250 g: nano limit'], [2000, '2 kg: micro limit']].forEach(function (l) {
      if (l[0] > max) return;
      var lx = X(l[0]);
      s('line', { x1: lx.toFixed(1), x2: lx.toFixed(1), y1: 34, y2: 112, class: 's-bad w-2 dashed' });
      s('text', { x: Math.min(lx, 300).toFixed(1), y: 28, 'text-anchor': lx > 300 ? 'end' : 'middle', class: 't-small t-muted' }, l[1]);
    });
    var tx = X(total);
    s('text', { x: Math.min(tx, 392).toFixed(1), y: 134, 'text-anchor': tx > 330 ? 'end' : 'middle', class: 't-bold' }, grams(total) + ' g');
    s('line', { x1: tx.toFixed(1), x2: tx.toFixed(1), y1: 96, y2: 120, class: 's-ink w-1' });
    // legend
    [['dry', 'Quad'], ['pack', 'Battery'], ['camera', 'Camera'], ['extras', 'Extras']].forEach(function (k, i) {
      var gx = 10 + i * 96;
      s('rect', { x: gx, y: 150, width: 12, height: 12, class: STYLE[k[0]], 'stroke-width': 1.5 });
      s('text', { x: gx + 17, y: 161, class: 't-small' }, k[1]);
    });
    svg.setAttribute('aria-label', 'Stacked bar of the all-up weight: ' + grams(total) + ' grams, ' + cls.label + ' class in India.');
  }

  // Picking a preset fills the controls; moving the dry-weight slider by hand switches the menu to "custom".
  var presetting = false;
  quad.on(function (id) {
    var q = M.QUADS[id];
    if (!q || q.dry == null) return; // custom: keep whatever the reader has set
    presetting = true;
    dry.set(q.dry); pack.set(q.pack); cam.set(q.camera); extras.set(0);
    presetting = false;
  });
  dry.on(function () {
    if (!presetting && quad.value !== 'custom') quad.set('custom');
  });

  W.bind([quad, dry, pack, cam, extras], function (v) {
    var parts = { dry: v[1], pack: M.PACKS[v[2]].g, camera: M.CAMERAS[v[3]].g, extras: v[4] };
    var total = M.auw(parts);
    var r = M.readout(total);
    outW.set(grams(total), null, '');
    outC.set(r.cls.label, null, r.classNote);
    outM.set(r.roomText, r.roomLevel, r.roomNote);
    draw(parts, total, r.cls);
  });
})();
