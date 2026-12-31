/* Hero interactive for "Community, help and where this can lead": the India channel planner.
   Drawing and wiring only; the maths lives in community-and-growth.model.js (FPV.communityModel). */
(function () {
  'use strict';
  var root = document.getElementById('planner-widget');
  var M = window.FPV && FPV.communityModel;
  if (!root || !M || !FPV.widgets) return;
  var W = FPV.widgets;
  var LO = 5640, HI = 5960;

  var p = W.panel('#planner-widget');
  var kind = W.select(p.controls, {
    label: 'Channel plan',
    options: [['best', 'Best India-legal set (computed)'], ['imdc', 'MultiGP race profile (IMDC)'], ['even', 'Evenly spaced R4 + R5 + R6']],
    value: 'best'
  });
  var pilots = W.slider(p.controls, { label: 'Pilots in the air together', min: 2, max: 6, step: 1, value: 3, unit: '' });
  var oSet = W.output(p.outputs, { label: 'Channels', primary: true });
  var oClear = W.output(p.outputs, { label: 'Worst-case clearance', unit: 'MHz' });
  var oBand = W.output(p.outputs, { label: 'Outside India’s band' });

  var current = { freqs: [], names: [], rep: null, n: 3 };
  var BASE_LABEL = 'Strip of the 5.8 gigahertz band from 5640 to 5960 megahertz. India’s legal window, 5725 to 5875, is shaded. Each pilot’s video signal is a bar; red marks show intermodulation products, which are phantom signals.';
  var stage = W.stage(p.view, { height: 230, label: BASE_LABEL, draw: draw });

  function x(f, w) { var pad = 8; return pad + ((f - LO) / (HI - LO)) * (w - 2 * pad); }

  function draw(ctx, w, h) {
    var ink = stage.color('--svg-ink'), muted = stage.color('--svg-muted'), accent = stage.color('--svg-accent'),
      soft = stage.color('--svg-accent-soft'), bad = stage.color('--svg-bad'), warn = stage.color('--svg-warn'), grid = stage.color('--svg-grid');
    var fam = getComputedStyle(stage.el).fontFamily || 'sans-serif';
    ctx.font = '12px ' + fam; ctx.textBaseline = 'middle';
    var top = 22, axisY = h - 38;
    // legal window
    ctx.fillStyle = soft; ctx.fillRect(x(M.BAND_LO, w), top - 8, x(M.BAND_HI, w) - x(M.BAND_LO, w), axisY - top + 8);
    ctx.fillStyle = muted; ctx.textAlign = 'center';
    // On a 360 px phone the window is about 138 px wide: use the short caption when the long one would fill it.
    var winW = x(M.BAND_HI, w) - x(M.BAND_LO, w), cap = 'India licence-free window';
    if (ctx.measureText(cap).width > winW - 8) cap = 'India legal window';
    ctx.fillText(cap, (x(M.BAND_LO, w) + x(M.BAND_HI, w)) / 2, top - 14 + 6);
    // axis
    ctx.strokeStyle = grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(8, axisY); ctx.lineTo(w - 8, axisY); ctx.stroke();
    ctx.fillStyle = muted;
    [5650, 5725, 5800, 5875, 5950].forEach(function (f) {
      var xx = x(f, w); ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(xx, axisY); ctx.lineTo(xx, axisY + 5); ctx.stroke();
      ctx.textAlign = f === 5650 ? 'left' : f === 5950 ? 'right' : 'center';
      ctx.fillText(String(f), f === 5650 ? 8 : f === 5950 ? w - 8 : xx, axisY + 15);
    });
    ctx.textAlign = 'center'; ctx.fillText('MHz', w / 2, axisY + 30);
    // pilot bars
    var n = current.freqs.length, rowH = Math.min(24, (axisY - top - 40) / Math.max(1, n)), i;
    for (i = 0; i < n; i++) {
      var f = current.freqs[i], inb = M.inBand(f, M.ANALOG_WIDTH), y = top + 4 + i * rowH;
      var x0 = x(f - M.ANALOG_WIDTH / 2, w), x1 = x(f + M.ANALOG_WIDTH / 2, w);
      ctx.fillStyle = inb ? accent : bad; ctx.globalAlpha = 0.55; ctx.fillRect(x0, y, x1 - x0, rowH - 4); ctx.globalAlpha = 1;
      ctx.strokeStyle = inb ? accent : bad; ctx.lineWidth = 2; ctx.strokeRect(x0, y, x1 - x0, rowH - 4);
      ctx.fillStyle = ink; ctx.textAlign = 'center';
      if (x1 - x0 > 26) ctx.fillText(current.names[i], (x0 + x1) / 2, y + (rowH - 4) / 2);
    }
    // intermodulation products
    var prods = current.rep ? current.rep.products : [], py = axisY - 12;
    prods.forEach(function (pr) {
      if (pr.f < LO || pr.f > HI) return;
      var hit = current.freqs.some(function (c) { return Math.abs(c - pr.f) < M.ANALOG_WIDTH / 2; });
      var xx = x(pr.f, w); ctx.fillStyle = hit ? bad : warn;
      ctx.beginPath(); ctx.moveTo(xx, py - 8); ctx.lineTo(xx - 5, py + 4); ctx.lineTo(xx + 5, py + 4); ctx.closePath(); ctx.fill();
    });
    ctx.fillStyle = muted; ctx.textAlign = 'left'; ctx.fillText('▲ phantom signals', 10, axisY - 26 + 2);
  }

  W.bind([kind, pilots], function (v) {
    var k = v[0], n = Number(v[1]);
    var pl = M.plan(k, n);
    var rep = M.report(pl.freqs, M.ANALOG_WIDTH);
    current = { freqs: pl.freqs, names: pl.names, rep: rep, n: pl.freqs.length };
    // The fixed three-pilot plan ignores the slider, so grey it out instead of letting it read 5 beside 3 pilots.
    pilots.input.disabled = k === 'even';
    var vt = M.verdictMessage(rep, pl.freqs.length);
    oSet.set(pl.names.join(' + '), null, M.planNote(k, pl, rep));
    var clr = isFinite(rep.clearance) ? FPV.fmt.num(rep.clearance, 0) : '–';
    oClear.set(clr, vt.level, vt.text);
    oBand.set(rep.outOfBand === 0 ? 'None' : rep.outOfBand + ' of ' + pl.freqs.length, rep.outOfBand ? 'bad' : 'good',
      rep.outOfBand ? 'Not licence-free in India. Do not use them.' : 'All inside 5725–5875 MHz.');
    stage.redraw();
    stage.canvas.setAttribute('aria-label', M.canvasLabel(BASE_LABEL, pl, rep));
  });
})();
