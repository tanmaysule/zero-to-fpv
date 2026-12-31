/* Pure model for the "Your first build" planner. No DOM here: drawing is in your-first-build.js.
   Works in the browser (window.BuildPlanModel) and in node (require).
   Numbers: first-build-skills-tools-and-time (sections 3.1 and 4.6), sub-250-build-2026 (section 3.8)
   and the canonical facts register v2 (CF-47 build hours, CF-48 calendar and replacement weeks),
   27 Nov 2026. They are PLANNING ESTIMATES for a first-timer, not measured results. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BuildPlanModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Hours at the bench for a FIRST build, as [low, high].
     bench = assembling and soldering; config = Betaflight, radio and bench tests;
     solders = whether the build needs real soldering (so practice sessions are advised).
     The first key is the default: this guide's recommended first build (decision 002). */
  var BUILDS = {
    'three-analog': { name: '3-inch sub-250 analog (default)', bench: [2, 4], config: [1, 3], solders: true },
    'whoop-plug':   { name: 'Tiny whoop, motors plug in', bench: [1, 2], config: [1, 3], solders: false },
    'whoop-solder': { name: 'Tiny whoop, motors soldered', bench: [2, 4], config: [1, 3], solders: true },
    'five-analog':  { name: '5-inch analog (alternative)', bench: [6, 15], config: [2, 5], solders: true },
    'five-digital': { name: '5-inch digital (alternative)', bench: [6, 15], config: [2, 5], solders: true }
  };
  var DEFAULT_BUILD = 'three-analog';

  /* Soldering practice before touching real parts: three sessions of 1-2 hours (our proposal). */
  var PRACTICE_H = [3, 6];
  /* Debugging allowance: "0-10+ hours" in the dossier. Finding a fault can take days. */
  var DEBUG_H = [0, 10];
  /* Small fixes after the bench tests (and, once the quad holds a UIN, the first hover), in weeks. */
  var FIX_WEEKS = [0, 1];
  /* Default hours a week: the lower end of the dossier's 2-3 sessions of about 3 h (6-9 h). */
  var DEFAULT_HPW = 6;

  /* Option labels stay at 32 characters or less: a longer <select> option widens the control past a
     360 px phone screen.
     Calendar weeks, [low, high], by where the parts come from. Imports are single parts, one per
     parcel: a complete drone or a full matched kit may not be imported (CF-20, CF-21).
     replace = extra weeks if one part is faulty and must be replaced from the same source (CF-48). */
  var SOURCING = {
    india:   { name: 'Indian shops, in stock', arrive: [1, 1], customs: [0, 0], replace: [1, 1] },
    express: { name: 'Single parts by express import', arrive: [1, 3.5], customs: [0, 1], replace: [1.5, 3.5] },
    post:    { name: 'Single parts by postal import', arrive: [2, 7], customs: [0, 1], replace: [2, 8.5] }
  };

  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function scale(a, k) { return [a[0] * k, a[1] * k]; }

  function getBuild(id) {
    var b = BUILDS[id];
    if (!b) throw new Error('Unknown build "' + id + '". Use one of: ' + Object.keys(BUILDS).join(', '));
    return b;
  }
  function getSource(id) {
    var s = SOURCING[id];
    if (!s) throw new Error('Unknown sourcing "' + id + '". Use one of: ' + Object.keys(SOURCING).join(', '));
    return s;
  }

  /* Hours you can spare each week: a missing, zero or non-numeric value falls back to the default;
     anything below 1 is clamped to 1 (so there is never a divide-by-zero). */
  function hoursPerWeek(x) {
    var n = Number(x);
    if (!isFinite(n) || n <= 0) return DEFAULT_HPW;
    return Math.max(1, n);
  }

  /* Hours at the bench: assembly + configuration (+ optional debugging tail). Practice is separate. */
  function benchHours(buildId, debug) {
    var b = getBuild(buildId);
    var h = add(b.bench, b.config);
    return debug ? add(h, DEBUG_H) : h;
  }

  /* Practice hours needed before the build: none if you have practised or nothing is soldered. */
  function practiceHours(buildId, practised) {
    return (getBuild(buildId).solders && !practised) ? PRACTICE_H.slice() : [0, 0];
  }

  /* Full plan. opts: build, practised (bool), sourcing, hoursPerWeek, debug (bool), replace (bool).
     hours = bench hours only (assembly, setup, bench tests); practiceHours is reported separately. */
  function plan(opts) {
    var hpw = hoursPerWeek(opts.hoursPerWeek);
    var src = getSource(opts.sourcing);
    var hours = benchHours(opts.build, opts.debug);
    var practice = practiceHours(opts.build, opts.practised);
    var practiceWeeks = scale(practice, 1 / hpw);
    /* Practice happens while parts are in transit, so the wait is whichever is longer. */
    var wait = [Math.max(src.arrive[0], practiceWeeks[0]), Math.max(src.arrive[1], practiceWeeks[1])];
    var customs = src.customs.slice();
    var bench = scale(hours, 1 / hpw);
    var fix = FIX_WEEKS.slice();
    var replace = opts.replace ? src.replace.slice() : [0, 0];
    var total = add(add(add(wait, customs), add(bench, fix)), replace);
    return {
      hours: hours, practiceHours: practice, hoursPerWeek: hpw,
      weeks: { wait: wait, customs: customs, bench: bench, fix: fix, replace: replace, total: total }
    };
  }

  /* Round to the nearest half unit for display. */
  function half(x) { return Math.round(x * 2) / 2; }

  /* "2 to 7.5", or "3" when both ends agree. digits: true keeps one decimal (so halves survive). */
  function range(r, digits) {
    var f = function (x) { return String(digits ? Math.round(x * 10) / 10 : Math.round(x)); };
    return f(r[0]) === f(r[1]) ? f(r[0]) : f(r[0]) + ' to ' + f(r[1]);
  }

  /* Colour and note for the calendar readout. Over 8 weeks, say which part dominates:
     waiting for parts (arrival, customs, a replacement) or the bench time itself. */
  function verdict(p) {
    var w = p.weeks, hi = half(w.total[1]);
    if (hi > 8) {
      var waiting = w.wait[1] + w.customs[1] + w.replace[1];
      return { level: 'bad', note: waiting >= w.bench[1]
        ? 'Waiting for parts dominates: the calendar, not the bench, is the problem'
        : 'At this few hours a week the bench time dominates: more hours a week shortens it' };
    }
    return { level: hi > 4 ? 'warn' : 'good', note: 'Includes waiting for parts and small fixes. Flying waits for a UIN' };
  }

  return {
    BUILDS: BUILDS, SOURCING: SOURCING, PRACTICE_H: PRACTICE_H, DEBUG_H: DEBUG_H, FIX_WEEKS: FIX_WEEKS,
    DEFAULT_BUILD: DEFAULT_BUILD, DEFAULT_HPW: DEFAULT_HPW,
    hoursPerWeek: hoursPerWeek, benchHours: benchHours, practiceHours: practiceHours, plan: plan,
    half: half, range: range, verdict: verdict
  };
});
