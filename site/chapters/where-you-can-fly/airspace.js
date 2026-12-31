/* Zero to FPV: "Airport rings" explorable for the chapter "Where you can fly in India".
   Drawing and wiring only; the rules live in airspace.model.js (tested). */
(function () {
  'use strict';
  var root = document.getElementById('airport-rings');
  if (!root || !window.FPV || !FPV.widgets || !FPV.airspaceModel) return;
  var W = FPV.widgets, fmt = FPV.fmt, M = FPV.airspaceModel;

  var p = W.panel('#airport-rings');
  var dist = W.slider(p.controls, { label: 'Distance from the airport boundary', min: 0, max: 16, step: 0.5, value: 10, unit: 'km' });
  var height = W.slider(p.controls, { label: 'Height above the ground', min: 0, max: 500, step: 10, value: 150, unit: 'ft' });
  var other = W.toggle(p.controls, { label: 'Also inside another red zone', value: false });
  var zoneOut = W.output(p.outputs, { label: 'Airspace colour here', primary: true });
  // Thin space before the unit so copied or read-out text says "200 ft", not "200ft".
  var ceilOut = W.output(p.outputs, { label: 'Highest no-permission height here', unit: '\u2009ft' });
  var permOut = W.output(p.outputs, { label: 'Permission needed' });

  var state = { d: 10, h: 150, other: false };
  var X_MAX = 16, Y_MAX = 500;

  var BASE_LABEL = 'Side view of the sky around an airport. Distance runs left to right, height upwards. Red from the airport to 5 km, yellow from 5 to 8 km, then green up to 200 feet from 8 to 12 km, and green up to 400 feet beyond 12 km, with yellow above the green.';
  var stage = W.stage(p.view, {
    height: 230,
    label: 'Side view of the sky around an airport. Distance runs left to right, height upwards. Red from the airport to 5 km, yellow from 5 to 8 km, then green up to 200 feet from 8 to 12 km, and green up to 400 feet beyond 12 km, with yellow above the green. A dot marks your chosen distance and height.',
    draw: function (ctx, w, h) {
      var L = 40, R = 8, T = 8, B = 30;
      var pw = w - L - R, ph = h - T - B;
      function X(km) { return L + km / X_MAX * pw; }
      function Y(ft) { return T + ph - ft / Y_MAX * ph; }
      var good = stage.color('--svg-good'), warn = stage.color('--svg-warn'), bad = stage.color('--svg-bad');
      var ink = stage.color('--svg-ink'), grid = stage.color('--svg-grid'), paper = stage.color('--svg-paper');
      var accent = stage.color('--svg-accent');
      function block(x0, x1, y0, y1, c, a) {
        ctx.globalAlpha = a; ctx.fillStyle = c;
        ctx.fillRect(X(x0), Y(y1), X(x1) - X(x0), Y(y0) - Y(y1)); ctx.globalAlpha = 1;
      }
      block(0, 5, 0, Y_MAX, bad, 0.32);
      block(5, 8, 0, Y_MAX, warn, 0.32);
      block(8, 12, 0, 200, good, 0.32); block(8, 12, 200, Y_MAX, warn, 0.32);
      block(12, X_MAX, 0, 400, good, 0.32); block(12, X_MAX, 400, Y_MAX, warn, 0.32);
      if (state.other) block(0, X_MAX, 0, Y_MAX, bad, 0.45);
      ctx.font = '600 12px system-ui, sans-serif'; ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Red', X(2.5), Y(440));
      ctx.fillText('Yellow', X(6.5), Y(440));
      ctx.fillText('Green', X(10), Y(40)); ctx.fillText('Yellow', X(10), Y(350));
      ctx.fillText('Green', X(14), Y(200)); ctx.fillText('Yellow', X(14), Y(450));
      if (state.other) { ctx.font = '700 13px system-ui, sans-serif'; ctx.fillText('Another red zone overrides all of this', L + pw / 2, Y(250)); ctx.font = '600 12px system-ui, sans-serif'; }
      // axes and ticks
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
      ctx.font = '12px system-ui, sans-serif'; ctx.fillStyle = ink;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [0, 5, 8, 12, 16].forEach(function (k) { ctx.fillText(String(k), X(k), T + ph + 4); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [0, 200, 400].forEach(function (f) { ctx.fillText(String(f), L - 5, Y(f)); });
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText('km from airport boundary', L + 4, h - 1 + 0);
      // drone marker with crosshair
      var cx = X(state.d), cy = Y(state.h);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = ink; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, T + ph); ctx.lineTo(cx, cy); ctx.moveTo(L, cy); ctx.lineTo(cx, cy); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = accent; ctx.strokeStyle = paper; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  });

  W.bind([dist, height, other], function (v) {
    state.d = v[0]; state.h = v[1]; state.other = v[2];
    var r = M.classify({ distKm: v[0], heightFt: v[1], otherRed: v[2] });
    var label = r.zone === 'green' ? 'Green' : r.zone === 'yellow' ? 'Yellow' : 'Red';
    zoneOut.set(label, r.zone === 'green' ? 'good' : r.zone === 'yellow' ? 'warn' : 'bad', r.reason);
    ceilOut.set(fmt.num(r.ceilingFt, 0), null, M.ceilingNote(r));
    permOut.set(r.permissionShort, null, r.permission);
    if (stage.canvas) stage.canvas.setAttribute('aria-label', BASE_LABEL + ' Your dot is at ' + v[0] + ' km and ' + v[1] + ' ft' +
      (v[2] ? ', inside another red zone' : '') + ': ' + label + '.');
    stage.redraw();
  });
})();
