/* Hero interactive for "How a quadcopter flies": tilt, thrust and sideways push.
   Drawing and wiring only; the physics lives in how-a-quad-flies.model.js (FPV.quadModel). */
(function () {
  'use strict';
  var root = document.getElementById('tilt-widget');
  var M = window.FPV && FPV.quadModel;
  if (!root || !M || !FPV.widgets) return;
  var W = FPV.widgets, fmt = FPV.fmt;

  var p = W.panel('#tilt-widget');
  var twrIn = W.slider(p.controls, { label: 'Thrust-to-weight ratio', min: 1.5, max: 14, step: 0.5, value: 5, unit: ': 1' });
  var tiltIn = W.slider(p.controls, { label: 'Tilt from level', min: 0, max: 85, step: 1, value: 30, unit: '°' });
  var weightIn = W.slider(p.controls, { label: 'Drone weight (with battery)', min: 100, max: 1200, step: 10, value: 650, unit: 'g',
    hint: 'Weight changes only the grams. The ratios, angles and pushes are the same for any weight.' });
  var oThrust = W.output(p.outputs, { label: 'Thrust needed to hold height', unit: '× weight', primary: true });
  var oThrottle = W.output(p.outputs, { label: 'Share of full throttle (estimate)', unit: '%' });
  var oSide = W.output(p.outputs, { label: 'Sideways push', unit: 'm/s²' });
  var oMax = W.output(p.outputs, { label: 'Steepest tilt that holds height', unit: '°' });
  var oFeel = W.output(p.outputs, { label: 'Feel (rule of thumb)' });

  var state = { twr: 5, tilt: 30, ok: true, ratio: 1 };

  var stage = W.stage(p.view, {
    height: 210, animate: false,
    label: 'Side view of a drone tilted nose-right. A long arrow shows thrust along the drone’s up axis. It splits into an upward part that must equal the weight arrow and a sideways part that pushes the drone along.',
    draw: function (ctx, w, h) {
      var ink = stage.color('--svg-ink'), force = stage.color('--svg-force'), accent = stage.color('--svg-accent'),
          bad = stage.color('--svg-bad'), muted = stage.color('--svg-muted'), paper = stage.color('--svg-paper');
      var cx = w / 2, cy = h * 0.52, th = state.tilt * Math.PI / 180;
      var fit = M.arrowFit(w, h, state.ratio, state.tilt);   // shrinks the whole picture so it stays on the canvas
      var unit = fit.unit, T = fit.T;
      function arrow(x0, y0, x1, y1, col, dash, lw) {
        ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 3; ctx.lineCap = 'round';
        ctx.setLineDash(dash || []);
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
        var a = Math.atan2(y1 - y0, x1 - x0), s = 8;
        if (Math.hypot(x1 - x0, y1 - y0) > 4) {
          ctx.beginPath(); ctx.moveTo(x1, y1);
          ctx.lineTo(x1 - s * Math.cos(a - 0.45), y1 - s * Math.sin(a - 0.45));
          ctx.lineTo(x1 - s * Math.cos(a + 0.45), y1 - s * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
      // Frame: a bar through the centre, tilted. Positive tilt: right end goes down.
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(th);
      ctx.strokeStyle = ink; ctx.lineWidth = 5; ctx.lineCap = 'round';
      var half = Math.min(w * 0.2, 64);
      ctx.beginPath(); ctx.moveTo(-half, 0); ctx.lineTo(half, 0); ctx.stroke();
      ctx.fillStyle = paper; ctx.fillRect(-12, -9, 24, 12); ctx.lineWidth = 2; ctx.strokeRect(-12, -9, 24, 12);
      ctx.strokeStyle = accent; ctx.lineWidth = 3;
      [-half, half].forEach(function (x) { ctx.beginPath(); ctx.moveTo(x - 22, -9); ctx.lineTo(x + 22, -9); ctx.stroke(); });
      ctx.restore();
      // Thrust along the frame's up axis (perpendicular to the bar). Up axis = (sin th, -cos th).
      var tx = cx + Math.sin(th) * T, ty = cy - Math.cos(th) * T;
      var col = state.ok ? force : bad;
      arrow(cx, cy, tx, ty, col, null, 4);
      // Components of thrust.
      arrow(cx, cy, cx, ty, col, [5, 4], 2);                 // upward part
      arrow(cx, ty, tx, ty, col, [5, 4], 2);                 // sideways part
      // Weight: one unit straight down, on the same scale as the thrust.
      arrow(cx, cy, cx, cy + unit, ink, null, 4);
      ctx.fillStyle = ink; ctx.font = '600 13px system-ui, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Weight', cx + 8, cy + unit - 4);
      ctx.fillStyle = col; ctx.textAlign = 'left';
      ctx.fillText('Thrust', Math.max(8, Math.min(w - 52, tx + 8)), Math.max(30, ty - 4));
      if (!state.ok) { ctx.fillStyle = bad; ctx.textAlign = 'center'; ctx.fillText('Not enough thrust to hold height: it sinks', w / 2, h - 8); }
      ctx.fillStyle = muted; ctx.textAlign = 'left'; ctx.font = '12px system-ui, sans-serif';
      ctx.fillText(fit.k < 1 ? 'Arrows to scale with each other (shrunk to fit)' : 'Arrows to scale with each other', 8, 16);
    }
  });

  var chart = W.chart(p.view, { type: 'line', title: 'Throttle needed to hold height as you tilt', height: 200,
    x: { label: 'tilt (°)', min: 0, max: 85 }, y: { label: '% of full throttle', min: 0, max: 150 } });

  W.bind([twrIn, tiltIn, weightIn], function (v) {
    var twr = v[0], tilt = v[1], wt = v[2];
    var ratio = M.thrustRatio(tilt), share = M.throttleShare(twr, tilt), ok = M.canHoldHeight(twr, tilt);
    var pct = M.throttlePct(share);
    state.twr = twr; state.tilt = tilt; state.ok = ok; state.ratio = ratio;
    oThrust.set(fmt.num(ratio, 2), ok ? null : 'bad', 'a ' + fmt.num(wt, 0) + ' g drone needs ' + fmt.num(ratio * wt, 0) +
      ' g of thrust; at ' + fmt.num(twr, 1) + ' : 1 it can make ' + fmt.num(twr * wt, 0) + ' g');
    oThrottle.set(fmt.num(pct, 0), !ok ? 'bad' : share > 0.8 ? 'warn' : 'good',
      !ok ? 'More than 100%: impossible, so it sinks'
          : 'Hovering level: roughly ' + fmt.num(M.throttlePct(M.hoverShare(twr)), 0) + '% (straight-line estimate; real motors differ, so read yours on the OSD)');
    var a = M.sideAccel(tilt);
    oSide.set(fmt.num(a, 1), null, a > 0 ? 'about ' + fmt.num(a / M.G, 2) + ' g; ignoring air drag and motor spin-up, 10 m/s would take ' +
      M.timeToSpeedText(M.timeToSpeed(10, a)) : 'level: no sideways push');
    oMax.set(fmt.num(M.maxTilt(twr), 0), null, 'at full throttle; the sideways push there is ' + fmt.num(M.maxSideAccel(twr), 0) + ' m/s²');
    var feel = M.bandText(twr);
    oFeel.set(feel[0], twr >= 10 ? 'warn' : null, feel[1]);
    var pts = [];
    for (var d = 0; d <= 85; d += 5) pts.push([d, Math.min(150, M.throttleShare(twr, d) * 100)]);
    chart.update([
      { name: 'Throttle needed', data: pts, markers: [[tilt, Math.min(150, pct)]] },
      { name: 'Full throttle', data: [[0, 100], [85, 100]], dashed: true }
    ]);
    stage.redraw();
  });
})();
