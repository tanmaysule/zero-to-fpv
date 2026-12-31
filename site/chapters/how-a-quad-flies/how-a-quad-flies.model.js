/* Pure physics for the "How a quadcopter flies" chapter. No DOM. Works in browsers (FPV.quadModel) and Node (require).
   Model: a quad holding its height while tilted. Thrust T points along the frame's "up" axis.
   Vertical balance: T cos(theta) = W.  Sideways force: T sin(theta) = W tan(theta).
   The throttle share assumes thrust is linear in throttle, which real motors are not: it is an estimate.
   Domain: tilt 0 to under 90 degrees (the widget's slider stops at 85). At 90 degrees cos is 0 and the
   thrust needed is effectively infinite (thrustRatio(90) is about 1.6e16), so canHoldHeight is false. */
(function (root) {
  'use strict';
  var G = 9.81;
  var RAD = Math.PI / 180;
  var EPS = 1e-9;

  // Thrust needed to hold height at a tilt, as a multiple of weight (1 / cos).
  function thrustRatio(thetaDeg) { return 1 / Math.cos(thetaDeg * RAD); }
  // Sideways acceleration (m/s^2) when holding height: g tan(theta).
  function sideAccel(thetaDeg) { return G * Math.tan(thetaDeg * RAD); }
  // Largest tilt (degrees) at which full thrust can still hold height: arccos(1 / TWR). 0 if TWR <= 1.
  function maxTilt(twr) { return twr > 1 ? Math.acos(1 / twr) / RAD : 0; }
  // Sideways acceleration at that largest tilt: g * sqrt(TWR^2 - 1).
  function maxSideAccel(twr) { return twr > 1 ? G * Math.sqrt(twr * twr - 1) : 0; }
  // Climb acceleration at full throttle from hover: g (TWR - 1).
  function climbAccel(twr) { return Math.max(0, G * (twr - 1)); }
  // Share of maximum thrust needed to hover (linear estimate): 1 / TWR. Infinity when there is no thrust.
  function hoverShare(twr) { return twr > 0 ? 1 / twr : Infinity; }
  // Share of maximum thrust needed to hold height at a tilt (linear estimate); may exceed 1 (not possible).
  function throttleShare(twr, thetaDeg) { return twr > 0 ? thrustRatio(thetaDeg) / twr : Infinity; }
  function canHoldHeight(twr, thetaDeg) { return throttleShare(twr, thetaDeg) <= 1 + EPS; }
  // Whole-number percentage for a throttle share. Shares that cannot be held round UP, so an impossible
  // share never reads "100" next to the "impossible" warning (it uses the same tolerance as canHoldHeight).
  function throttlePct(share) {
    if (!isFinite(share)) return Infinity;
    return share > 1 + EPS ? Math.max(101, Math.ceil(share * 100 - EPS)) : Math.min(100, Math.round(share * 100));
  }
  // Seconds to reach a speed (m/s) at a steady acceleration (m/s^2); Infinity if there is none.
  function timeToSpeed(speed, accel) { return accel > 0 ? speed / accel : Infinity; }
  // Plain words for that time. It ignores drag and motor spin-up, so very short times are capped in words.
  function timeToSpeedText(seconds) {
    if (!isFinite(seconds)) return 'never (no sideways push)';
    if (seconds < 0.5) return 'under half a second';
    return 'about ' + (Math.round(seconds * 10) / 10).toFixed(1) + ' s';
  }
  // Which "feel" band a thrust-to-weight ratio falls in (bands from Oscar Liang's rule of thumb).
  function band(twr) {
    if (twr < 2) return 'weak';
    if (twr < 4) return 'cinematic';
    if (twr < 5) return 'between';
    if (twr < 10) return 'freestyle';
    return 'racing';
  }
  var BAND_TEXT = {
    weak: ['Too weak', 'below 2 : 1, the minimum to fly'],
    cinematic: ['Calm', '2 to 4 : 1; 3 to 4 : 1 suits smooth video'],
    between: ['Lively', '4 to 5 : 1, between video and freestyle'],
    freestyle: ['Freestyle', '5 : 1 or more: powerful, the throttle needs respect'],
    racing: ['Racing-class', '10 : 1 or more: very twitchy, harder to control']
  };
  function bandText(twr) { return BAND_TEXT[band(twr)]; }
  // Ratio of total maximum thrust to weight, both in grams. Infinity for a weightless drone.
  function twrFrom(weightG, thrustPerMotorG, motors) {
    return weightG > 0 ? (thrustPerMotorG * (motors || 4)) / weightG : Infinity;
  }
  // Drawing scale for the widget, so the thrust arrow and its label always stay on the canvas.
  // Returns { unit: pixels that stand for one weight, k: shrink factor (1 = full size), T: thrust arrow length }.
  function arrowFit(w, h, ratio, thetaDeg) {
    var cy = h * 0.52, th = thetaDeg * RAD;
    var unit0 = Math.min(h * 0.30, w * 0.2);
    var T0 = Math.min(ratio, 6) * unit0;
    var maxX = w / 2 - 52, maxY = cy - 18;
    var sx = Math.abs(Math.sin(th)) * T0, sy = Math.abs(Math.cos(th)) * T0;
    var k = Math.min(1, sx > 0 ? maxX / sx : 1, sy > 0 ? maxY / sy : 1);
    k = Math.max(0, k);
    return { unit: unit0 * k, k: k, T: T0 * k };
  }

  var api = {
    G: G, thrustRatio: thrustRatio, sideAccel: sideAccel, maxTilt: maxTilt, maxSideAccel: maxSideAccel,
    climbAccel: climbAccel, hoverShare: hoverShare, throttleShare: throttleShare, canHoldHeight: canHoldHeight,
    throttlePct: throttlePct, timeToSpeed: timeToSpeed, timeToSpeedText: timeToSpeedText, band: band,
    bandText: bandText, twrFrom: twrFrom, arrowFit: arrowFit
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var FPV = root.FPV = root.FPV || {};
  FPV.quadModel = api;
})(typeof window !== 'undefined' ? window : globalThis);
