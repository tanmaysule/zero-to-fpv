/* Pure model for the "Filming your flights" chapter. No DOM here: drawing is in
   filming-your-flights.js. Works in the browser (window.FilmModel) and in node (require).
   Sources: cinematic-shot-craft dossier (tilt-speed physics K8, Table 4.6; Betaflight Angle mode
   limit 60° K9), hd-cameras-and-stabilisation (storage GB/h = Mbps x 0.45).
   The tilt numbers are a TEACHING MODEL: the drag area is assumed. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FilmModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var G = 9.81;
  var ANGLE_LIMIT = 60; // Betaflight Angle mode default tilt limit, degrees

  /* Air density in kg/m3 at a height in metres (standard atmosphere, clamped to 0–11 km). */
  function airDensity(altM) {
    var a = Number(altM);
    if (!isFinite(a)) a = 0;
    var h = Math.max(0, Math.min(11000, a));
    return 1.225 * Math.pow(1 - 2.25577e-5 * h, 4.25588);
  }

  /* Forward tilt in degrees a quad needs in steady level flight: tan(theta) = drag / weight,
     with drag = 0.5 x rho x v^2 x CdA. v in m/s, massKg in kg, cdA in m2, rho in kg/m3.
     Any missing, zero or negative input gives 0 (no lean). */
  function tiltDeg(v, massKg, cdA, rho) {
    if (!(massKg > 0) || !(v > 0) || !(cdA > 0) || !(rho > 0)) return 0;
    var drag = 0.5 * rho * v * v * cdA;
    return Math.atan(drag / (massKg * G)) * 180 / Math.PI;
  }

  /* The whole-degree camera uptilt that matches the lean at this speed and height,
     clamped to 0..maxDeg (the uptilt slider's range). Used to start each example level. */
  function levelUptilt(v, massKg, cdA, altM, maxDeg) {
    var max = maxDeg > 0 ? maxDeg : ANGLE_LIMIT;
    var t = Math.round(tiltDeg(v, massKg, cdA, airDensity(altM)));
    return Math.max(0, Math.min(max, t));
  }

  /* Where the horizon sits in the picture. Positive diff (camera tilted up more than the
     body leans forward) means the camera looks above the horizon: horizon moves down.
     Within 5 degrees counts as level. Bad input gives a level, centred horizon. */
  function horizon(uptiltDeg, neededDeg, vFovDeg) {
    var diff = uptiltDeg - neededDeg;
    if (!isFinite(diff) || !(vFovDeg > 0)) return { diff: 0, y: 0.5, verdict: 'level' };
    var y = 0.5 + diff / vFovDeg;           // 0 = top of frame, 1 = bottom
    var clamped = Math.max(-0.2, Math.min(1.2, y));
    var verdict = Math.abs(diff) <= 5 ? 'level' : (diff > 0 ? 'sky' : 'ground');
    return { diff: diff, y: clamped, verdict: verdict };
  }

  /* Readout level and note for a needed lean: above Angle mode's 60° limit we warn,
     because few quads can hold level flight at such a lean. */
  function leanStatus(needDeg) {
    if (needDeg > ANGLE_LIMIT) {
      return { level: 'warn', note: 'more than Angle mode allows (60° by default) and past what most quads can sustain' };
    }
    return { level: null, note: 'camera uptilt that keeps the horizon level' };
  }

  /* Which example (if any) the current speed, mass and drag area match.
     presets: { key: { v, m, c } }. Returns the key, or 'custom' when none match. */
  function matchPreset(presets, v, massKg, cdA) {
    var eq = function (a, b) { return Math.abs(a - b) < 1e-6; };
    for (var k in presets) {
      if (!Object.prototype.hasOwnProperty.call(presets, k)) continue;
      var p = presets[k];
      if (eq(p.v, v) && eq(p.m, massKg) && eq(p.c, cdA)) return k;
    }
    return 'custom';
  }

  /* Convert m/s to km/h. */
  function kmh(ms) { return ms * 3.6; }

  /* Storage: GB per hour = megabits per second x 3600 / 8 / 1000 = Mbps x 0.45.
     No widget uses it; it is kept (and tested) because the page's storage table and the
     "58.5 GB per hour" figure in the text rely on this rule. */
  function gbPerHour(mbps) { return mbps * 0.45; }

  return { ANGLE_LIMIT: ANGLE_LIMIT, airDensity: airDensity, tiltDeg: tiltDeg, levelUptilt: levelUptilt,
    horizon: horizon, leanStatus: leanStatus, matchPreset: matchPreset, kmh: kmh, gbPerHour: gbPerHour };
});
