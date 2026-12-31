/* Drawing and wiring for the "uptilt matcher" on the "Filming your flights" page.
   All maths lives in filming-your-flights.model.js (FilmModel). */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, M = window.FilmModel, fmt = window.FPV && FPV.fmt;
  if (!W || !M || !document.querySelector('#uptilt-calc')) return;

  var NS = 'http://www.w3.org/2000/svg';
  var V_FOV = 90; // assumed vertical field of view for the picture only (stated in the caption)
  var TILT_MAX = 60;
  function s(tag, attrs, text) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (text != null) el.textContent = text;
    return el;
  }

  /* Examples. Your O4 Pro build is the default (decision 002: the scenic camera is the
     sub-250 g 3-inch digital build, about 217 g); the 5-inch is the documented alternative and
     matches the page's table and fallback (0.65 kg, 0.010 m2). Drag areas are assumed. */
  var PRESETS = {
    buildA: { v: 10, m: 0.22, c: 0.006 },
    cruise5: { v: 15, m: 0.65, c: 0.010 },
    fast5: { v: 25, m: 0.65, c: 0.010 }
  };
  var start = PRESETS.buildA;

  var p = W.panel('#uptilt-calc');
  var preset = W.select(p.controls, { label: 'Start from an example', value: 'buildA', options: [
    ['buildA', 'Your O4 Pro build (sub-250 3-inch): 10 m/s'],
    ['cruise5', '5-inch (the alternative): scenic cruise 15 m/s'],
    ['fast5', '5-inch (the alternative): fast flyby 25 m/s'],
    ['custom', 'My own numbers']] });
  var speed = W.slider(p.controls, { label: 'Flying speed', min: 0, max: 30, step: 1, value: start.v, unit: 'm/s' });
  var mass = W.slider(p.controls, { label: 'All-up weight', min: 0.1, max: 1, step: 0.01, value: start.m, unit: 'kg' });
  var cda = W.slider(p.controls, { label: 'Drag area (assumed)', min: 0.005, max: 0.025, step: 0.001, value: start.c, unit: 'm²' });
  var alt = W.slider(p.controls, { label: 'Height above sea level', min: 0, max: 5000, step: 100, value: 0, unit: 'm' });
  var tilt = W.slider(p.controls, { label: 'Your camera uptilt', min: 0, max: TILT_MAX, step: 1,
    value: M.levelUptilt(start.v, start.m, start.c, 0, TILT_MAX), unit: '°' });

  var oNeed = W.output(p.outputs, { label: 'Body leans forward by', unit: '°', primary: true });
  var oKmh = W.output(p.outputs, { label: 'Speed', unit: 'km/h' });
  var oView = W.output(p.outputs, { label: 'What the picture shows' });

  var chart = W.chart(p.view, { type: 'line', title: 'Forward lean needed at each speed', height: 220,
    x: { label: 'Speed (m/s)' }, y: { label: 'degrees', min: 0, max: 90 } });

  // little frame preview: sky above the horizon line, ground below
  var frame = s('svg', { viewBox: '0 0 200 112', role: 'img', 'aria-label': 'Preview of the camera frame showing where the horizon sits', class: 'uptilt-frame' });
  var sky = s('rect', { x: 0, y: 0, width: 200, height: 56, class: 'f-sky' });
  var ground = s('rect', { x: 0, y: 56, width: 200, height: 56, class: 'f-soft' });
  var line = s('line', { x1: 0, x2: 200, y1: 56, y2: 56, class: 's-accent w-2' });
  var box = s('rect', { x: 1, y: 1, width: 198, height: 110, class: 'f-none s-muted', 'stroke-width': 2 });
  var cap = s('text', { x: 100, y: 106, 'text-anchor': 'middle', class: 't-muted', 'font-size': 9 }, '');
  [sky, ground, line, box, cap].forEach(function (n) { frame.appendChild(n); });
  var wrap = document.createElement('div');
  wrap.style.cssText = 'max-width:220px;margin:12px auto 0';
  frame.style.cssText = 'display:block;width:100%;height:auto';
  wrap.appendChild(frame);
  p.view.appendChild(wrap);

  // Choosing an example sets speed, weight and drag, and starts the uptilt matched (level).
  preset.on(function (key) {
    var x = PRESETS[key];
    if (!x) return;
    speed.set(x.v); mass.set(x.m); cda.set(x.c);
    tilt.set(M.levelUptilt(x.v, x.m, x.c, alt.value, TILT_MAX));
  });
  // Keep the example label honest: if speed, weight or drag no longer match it, show "My own
  // numbers" (without firing the preset handler). Height and uptilt are experiments on top.
  function syncPresetLabel() {
    var key = M.matchPreset(PRESETS, speed.value, mass.value, cda.value);
    if (preset.input.value !== key) preset.input.value = key;
  }
  [speed, mass, cda].forEach(function (c) { c.on(syncPresetLabel); });

  function update() {
    var rho = M.airDensity(alt.value);
    var need = M.tiltDeg(speed.value, mass.value, cda.value, rho);
    var h = M.horizon(tilt.value, need, V_FOV);
    var st = M.leanStatus(need);
    oNeed.set(fmt.num(need, 0), st.level, st.note);
    oKmh.set(fmt.num(M.kmh(speed.value), 0) + ' '); // narrow space so text readers say "36 km/h"
    var words = h.verdict === 'level' ? 'Horizon about level'
      : h.verdict === 'sky' ? 'Too much sky'
      : 'Too much ground';
    oView.set(words, h.verdict === 'level' ? 'good' : 'warn', h.verdict === 'level' ? 'a calm, natural frame' : fmt.num(Math.abs(h.diff), 0) + '° off level');

    var pts = [];
    for (var v = 0; v <= 30; v += 1) pts.push([v, M.tiltDeg(v, mass.value, cda.value, rho)]);
    chart.update([
      { name: 'Lean needed', data: pts, markers: [[speed.value, need]] },
      { name: 'Your uptilt', data: [[0, tilt.value], [30, tilt.value]], dashed: true }
    ]);

    var y = Math.round(h.y * 112);
    var yc = Math.max(0, Math.min(112, y));
    sky.setAttribute('height', yc);
    ground.setAttribute('y', yc);
    ground.setAttribute('height', 112 - yc);
    line.setAttribute('y1', y); line.setAttribute('y2', y);
    cap.textContent = h.verdict === 'level' ? 'horizon near the middle' : (h.verdict === 'sky' ? 'mostly sky' : 'mostly ground');
  }
  W.bind([speed, mass, cda, alt, tilt], update);
})();
