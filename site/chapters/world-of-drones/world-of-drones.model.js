/* Pure model for the "weigh your drone" explorer in chapter 1 (world-of-drones).
   No DOM here: the same file runs in the browser (window.WorldOfDronesModel) and in node:test.
   Sources: India's Drone Rules 2021, Rule 5 (weight classes: maximum all-up weight including
   payload); component weights from the maker or reviewer pages cited in the chapter.
   v2 (27 Nov 2026): pack "short" labels and "note" texts; NaN and unknown-preset guards. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.WorldOfDronesModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Rule 5, Drone Rules 2021: maximum all-up weight including payload, in grams.
  var CLASSES = [
    { id: 'nano', name: 'Nano', max: 250 },
    { id: 'micro', name: 'Micro', max: 2000 },
    { id: 'small', name: 'Small', max: 25000 },
    { id: 'medium', name: 'Medium', max: 150000 },
    { id: 'large', name: 'Large', max: Infinity }
  ];

  // "base" = everything except the battery (grams), including the stock camera.
  // Pack weights are derived from the published totals: pack = total with that pack minus base.
  // "approx" marks a pack whose weight is not a measured figure; "note" says why, for the reader.
  // "short" is the bar label in the chart.
  var PRESETS = {
    cinelog30: {
      name: 'GEPRC Cinelog30 V3 (3-inch ducted cinewhoop, O4 Pro camera)',
      base: 192, tolerance: 0,
      packs: [
        { id: 'p550', label: '4S 550 mAh', short: '4S 550', grams: 57 },
        { id: 'p850', label: '4S 850 mAh', short: '4S 850', grams: 94 }
      ]
    },
    explorer: {
      name: 'Flywoo Explorer LR4 (4-inch micro long-range, O4 Pro camera)',
      base: 171, tolerance: 0,
      packs: [
        { id: 'p720', label: '4S 720 mAh LiHV', short: '4S 720', grams: 68 },
        { id: 'p850', label: '4S 850 mAh', short: '4S 850', grams: 95 },
        { id: 'p18650', label: '4S Li-ion (about 30 min, previous version)', short: '4S Li-ion (approx.)', grams: 194, approx: true,
          note: 'Approximate: the reviewer measured about 365 g on the previous version' }
      ]
    },
    mini5: {
      name: 'DJI Mini 5 Pro (camera drone)',
      base: 178.7, tolerance: 4,
      packs: [
        { id: 'std', label: 'Standard battery', short: 'Standard', grams: 71.2 },
        { id: 'plus', label: 'Battery Plus', short: 'Plus (derived)', grams: 117, derived: true,
          note: 'Derived: 249.9 g minus the standard battery (71.2 g) plus the Plus battery (117 g)' }
      ]
    }
  };

  function round1(x) { return Math.round(x * 10) / 10; }

  // Total take-off weight: frame-and-electronics base + chosen pack + anything you add.
  function allUpWeight(base, pack, extra) {
    return round1(base + pack + Math.max(0, extra || 0));
  }

  // Which Indian class a weight falls in. Boundaries are inclusive at the top (250 g is still nano).
  // Not a weight (NaN, negative, undefined): no class.
  function classify(grams) {
    if (!(grams >= 0)) return null;
    for (var i = 0; i < CLASSES.length; i++) {
      if (grams <= CLASSES[i].max) return CLASSES[i];
    }
    return CLASSES[CLASSES.length - 1];
  }

  // Grams left before the nano line (negative = already over it).
  function headroomToNano(grams) { return round1(250 - grams); }

  // With a manufacturer tolerance (e.g. 249.9 g +/- 4 g) the class can be uncertain.
  function classWithTolerance(grams, tol) {
    var lo = classify(Math.max(0, grams - (tol || 0))), hi = classify(grams + (tol || 0));
    lo = lo && lo.id; hi = hi && hi.id;
    return { lo: lo, hi: hi, certain: lo != null && lo === hi };
  }

  // The note shown under the weight readout: maker tolerance and/or the pack's caveat.
  // Always a string ('' when there is nothing to say), so a stale note is always cleared.
  function weightNote(tolerance, pack) {
    var parts = [];
    if (tolerance) parts.push('Maker says plus or minus ' + tolerance + ' g');
    if (pack && pack.note) parts.push(pack.note);
    return parts.join('. ');
  }

  // Everything the explorer shows for one choice. Unknown drone: null.
  function evaluate(presetId, packId, extra) {
    var p = Object.prototype.hasOwnProperty.call(PRESETS, presetId) ? PRESETS[presetId] : null;
    if (!p) return null;
    var pack = p.packs.filter(function (k) { return k.id === packId; })[0] || p.packs[0];
    var auw = allUpWeight(p.base, pack.grams, extra);
    return {
      auw: auw,
      cls: classify(auw),
      headroom: headroomToNano(auw),
      tolerance: p.tolerance,
      tol: classWithTolerance(auw, p.tolerance),
      pack: pack,
      approx: !!pack.approx,
      note: weightNote(p.tolerance, pack)
    };
  }

  // Display helper: whole numbers without a decimal ("249"), others to one decimal ("249.9").
  function places(x) { return Math.round(x * 10) % 10 === 0 ? 0 : 1; }

  return {
    CLASSES: CLASSES, PRESETS: PRESETS,
    allUpWeight: allUpWeight, classify: classify, headroomToNano: headroomToNano,
    classWithTolerance: classWithTolerance, weightNote: weightNote, evaluate: evaluate, places: places
  };
});
