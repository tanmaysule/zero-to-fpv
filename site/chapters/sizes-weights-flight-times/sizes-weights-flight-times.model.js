/* Pure model for the "weight budget" explorable in chapter 2. No DOM, no drawing.
   Works in the browser (FPV.sizesModel) and in node (require). Weights are in grams.
   All part weights come from the research dossiers (see the chapter's Sources list).
   v2 (27 Nov 2026): totals rounded once to 0.1 g so the readout and the class always agree; readout()
   builds every output string (no stale notes); presets for this guide's own builds and the Aquila20 kit. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.FPV = root.FPV || {}; root.FPV.sizesModel = api; }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  // India's Drone Rules 2021, Rule 5: classes by maximum all-up weight including payload.
  var LIMITS = [
    { id: 'nano', label: 'Nano', upTo: 250 },
    { id: 'micro', label: 'Micro', upTo: 2000 },
    { id: 'small', label: 'Small', upTo: 25000 },
    { id: 'medium', label: 'Medium', upTo: 150000 },
    { id: 'large', label: 'Large', upTo: Infinity },
  ];

  // Dry weight = the quad without its flight battery, with its video unit and antennas fitted.
  // 'custom' is what the menu shows once the reader moves the dry-weight slider by hand.
  var QUADS = {
    whoop65: { label: '65 mm whoop (BetaFPV Air65 II)', dry: 17.8, pack: '1s320', camera: 'none' },
    aquila20: { label: 'This guide’s first whoop (BetaFPV Aquila20)', dry: 67.6, pack: '2s1100', camera: 'none' },
    pavo: { label: '2.2-inch cinewhoop (BetaFPV Pavo20 Pro II)', dry: 113.3, pack: '4s680', camera: 'none' },
    buildB: { label: 'This guide’s analog 3-inch (Build B, estimate)', dry: 114, pack: '4s850t', camera: 'none' },
    buildA: { label: 'This guide’s DJI O4 Pro 3-inch (Build A, estimate)', dry: 153, pack: '4s680', camera: 'none' },
    seeker3: { label: '3-inch (DeepSpace Seeker3)', dry: 178, pack: '4s720', camera: 'none' },
    explorer: { label: '4-inch long range (Flywoo Explorer LR4)', dry: 171, pack: '4s720', camera: 'none' },
    five: { label: 'Typical 5-inch with DJI O4 Pro', dry: 440, pack: '6s-light', camera: 'none' },
    helion: { label: '10-inch long range (iFlight Helion10)', dry: 1072, pack: '6s8000', camera: 'none' },
    custom: { label: 'Your own numbers (custom)', dry: null, pack: null, camera: null },
  };

  var PACKS = {
    '1s320': { label: '1S 320 mAh (whoop pack)', g: 8.2 },
    '2s1100': { label: '2S 1,100 mAh HV (Aquila20 pack)', g: 52.8 },
    '4s580': { label: '4S 580 mAh LiHV', g: 55 },
    '4s680': { label: '4S 680 mAh LiHV', g: 64.2 },
    '4s720': { label: '4S 720 mAh LiHV', g: 66.7 },
    '4s850': { label: '4S 850 mAh LiPo (light)', g: 95.4 },
    '4s850t': { label: '4S 850 mAh LiPo (Tattu, 100 g)', g: 100 },
    '4sli': { label: '4S Li-ion (18650 cells)', g: 200 },
    '6s-light': { label: '6S LiPo, lighter end of 1,050 to 1,300 mAh', g: 177 },
    '6s-heavy': { label: '6S LiPo, heavier end of 1,050 to 1,300 mAh', g: 199 },
    '6s4000': { label: '6S 4,000 mAh Li-ion (21700 cells)', g: 398 },
    '6s8000': { label: '6S2P 8,000 mAh Li-ion (21700 cells)', g: 840 },
  };

  var CAMERAS = {
    none: { label: 'No extra camera', g: 0 },
    thumb2: { label: 'RunCam Thumb 2', g: 27.8 },
    nano: { label: 'DJI Osmo Nano', g: 52 },
    hero: { label: 'GoPro HERO (small 4K)', g: 86 },
    hero13: { label: 'GoPro HERO13 Black', g: 159 },
  };

  function num(x) { x = Number(x); return isFinite(x) && x > 0 ? x : 0; }
  function round1(x) { return Math.round(x * 10) / 10; }

  // All-up weight in grams: dry + pack + camera + extras, rounded once to 0.1 g (what the readout shows).
  // Missing or negative parts count as zero.
  function auw(parts) {
    parts = parts || {};
    return round1(num(parts.dry) + num(parts.pack) + num(parts.camera) + num(parts.extras));
  }

  // Rule 5 class for a weight in grams. The boundary weight belongs to the lighter class (250 g is nano).
  // Junk (NaN, negative, missing) counts as 0 g, so nano; Infinity is heavier than any limit, so large.
  function indiaClass(grams) {
    var g = Number(grams);
    if (!(g > 0)) g = 0;
    for (var i = 0; i < LIMITS.length; i++) if (g <= LIMITS[i].upTo) return LIMITS[i];
    return LIMITS[LIMITS.length - 1];
  }

  // Grams between a weight and the nearest class boundary at or above it (positive = room left under it).
  function marginUnder(grams, limit) {
    return round1(limit - num(grams));
  }

  // "250 g", "2 kg", "25 kg": how a class limit is written.
  function limitText(g) { return g >= 1000 ? round1(g / 1000) + ' kg' : round1(g) + ' g'; }
  // A small gram figure: one decimal only when it is under 10 g and not whole.
  function gramsText(g) { g = round1(g); return (g < 10 && g % 1 ? g.toFixed(1) : String(Math.round(g))) + ' g'; }

  // Everything the three readouts show, for one total. Every note is a string ('' = no note), never null,
  // so a note from an earlier build can never stay on screen.
  function readout(total) {
    total = num(total);
    var cls = indiaClass(total);
    var idx = LIMITS.indexOf(cls);
    var prev = idx > 0 ? LIMITS[idx - 1] : null;
    var next = idx < LIMITS.length - 1 ? LIMITS[idx + 1] : null;
    var over = prev ? round1(total - prev.upTo) : 0;
    var classNote = prev && over <= 60 ? gramsText(over) + ' over the ' + prev.label.toLowerCase() + ' limit of ' + limitText(prev.upTo) : '';
    var r = { total: total, cls: cls, classNote: classNote, room: null, roomText: 'None', roomLevel: null, roomNote: 'Large is the heaviest class' };
    if (next) {
      var room = marginUnder(total, cls.upTo);
      var nextName = next.label.toLowerCase();
      r.room = room;
      r.roomText = room >= 1000 ? limitText(room) : gramsText(room);
      r.roomLevel = room < 15 ? 'warn' : null;
      r.roomNote = room < 15 ? 'Almost nothing: a heavier battery or one accessory makes it ' + nextName : 'before it becomes ' + nextName;
    }
    return r;
  }

  // Segments for a stacked bar: [{key, g}], dropping zero parts.
  function segments(parts) {
    parts = parts || {};
    return [['dry', 'Quad'], ['pack', 'Battery'], ['camera', 'Camera'], ['extras', 'Extras']]
      .map(function (k) { return { key: k[0], label: k[1], g: num(parts[k[0]]) }; })
      .filter(function (s) { return s.g > 0; });
  }

  // Scale for the bar: always shows at least 300 g, and leaves 10 % headroom.
  function axisMax(grams) { return Math.max(300, num(grams) * 1.1); }

  return { LIMITS: LIMITS, QUADS: QUADS, PACKS: PACKS, CAMERAS: CAMERAS, auw: auw, indiaClass: indiaClass, marginUnder: marginUnder, readout: readout, limitText: limitText, gramsText: gramsText, segments: segments, axisMax: axisMax };
});
