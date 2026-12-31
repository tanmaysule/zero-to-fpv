/* Pure model for the charge planner on the "Day one, safety and keeping it flying" page.
   No DOM here: drawing and wiring are in first-flights-and-safety.js.
   Works in the browser (window.SafetyModel) and in node (require).
   Formulas come from the charging-and-lipo-safety-india dossier (section 3, Table A and section 8):
     charge current = C x capacity (Ah) x packs in parallel
     power needed   = current x full-charge volts per cell x cells
     time           = 60 min x share to refill / effective C, plus a constant-voltage tail.
   The tail grows at higher rates, because a higher current lengthens the constant-voltage stage
   (dossier: more watts shorten the total "not by much"). Results are estimates, not a charger's promise. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SafetyModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Full-charge voltage per cell. */
  var FULL_V = { lipo: 4.2, lihv: 4.35 };
  /* Minutes added at the end at 1C while the charger holds the voltage and the current tails off. */
  var TAIL_MIN = 10;
  /* Extra tail minutes for every C above 1. */
  var TAIL_PER_C = 5;
  /* Share of a supply's rated watts we assume the charger can really use. */
  var SUPPLY_EFFICIENCY = 0.9;

  function fullVolts(chem) {
    return FULL_V[chem] || FULL_V.lipo;
  }

  /* Current you are asking the charger for, in amps. */
  function targetAmps(mAh, packs, c) {
    return (mAh / 1000) * packs * c;
  }

  /* Power the charger must deliver at full voltage, in watts. */
  function neededWatts(amps, cells, chem) {
    return amps * fullVolts(chem) * cells;
  }

  /* Tail minutes at an effective rate (C). */
  function tailMinutes(effC) {
    return TAIL_MIN + TAIL_PER_C * Math.max(0, effC - 1);
  }

  /* Plan one charge.
     in: { cells, mAh, packs, c, chem, refill (0..1), sourceWatts, maxAmps, perPortAmps }
       maxAmps: a limit on the charger's total current (0 = none).
       perPortAmps: a limit per pack, for multi-port chargers with one pack per port (0 = none).
     out: { targetA, neededW, limitW, actualA, effC, limitedBy, minutes, minutesAt1C, vFull }
       minutes is null when there is nothing to charge (capacity 0). */
  function plan(inp) {
    var cells = inp.cells, packs = inp.packs || 1, c = inp.c;
    var capAh = (inp.mAh / 1000) * packs;
    var vFull = fullVolts(inp.chem) * cells;
    var targetA = capAh * c;
    var neededW = targetA * vFull;
    var limitW = inp.sourceWatts * SUPPLY_EFFICIENCY;
    var ampsByWatts = limitW / vFull;
    var ampsByCharger = Infinity;
    if (inp.maxAmps > 0) ampsByCharger = inp.maxAmps;
    if (inp.perPortAmps > 0) ampsByCharger = Math.min(ampsByCharger, inp.perPortAmps * packs);
    var actualA = Math.min(targetA, ampsByWatts, ampsByCharger);
    var limitedBy = 'none';
    if (actualA < targetA) limitedBy = ampsByWatts <= ampsByCharger ? 'watts' : 'amps';
    var effC = capAh > 0 ? actualA / capAh : 0;
    var refill = inp.refill == null ? 1 : inp.refill;
    var minutes = effC > 0 ? (60 * refill) / effC + tailMinutes(effC) : null;
    var minutesAt1C = 60 * refill + TAIL_MIN;
    return { targetA: targetA, neededW: neededW, limitW: limitW, actualA: actualA, effC: effC,
      limitedBy: limitedBy, minutes: minutes, minutesAt1C: minutesAt1C, vFull: vFull };
  }

  /* Is the charger's chemistry setting dangerous for this pack?
     Charging a plain LiPo (4.20 V) in LiHV mode (4.35 V) overcharges it. LiHV packs in LiPo mode are
     only charged a little less full, which is safe. Returns 'overcharge' or null. */
  function chemistryWarning(packChem, chargerChem) {
    return packChem === 'lipo' && chargerChem === 'lihv' ? 'overcharge' : null;
  }

  /* Readout notes for a plan. Always strings: '' means "no note", so a stale note is always cleared
     (the widget kit keeps the old note when it is given null). */
  function notes(r) {
    return {
      amps: r.limitedBy === 'watts' ? 'the power supply is the limit'
        : r.limitedBy === 'amps' ? 'the charger’s current limit is the limit' : '',
      c: r.effC > 1.05 ? 'above 1C: only if the pack maker allows it' : 'at or below the 1C default'
    };
  }

  /* Decimals to show for a power figure: small whoop chargers need one decimal (1.3 W, not "1 W"). */
  function wattDecimals(w) {
    return w < 10 ? 1 : 0;
  }

  /* Do the current control values still match a preset? Compares every key of the preset loosely
     (selects give strings, sliders numbers). A null preset ("my own numbers") never matches. */
  function matchesPreset(preset, values) {
    if (!preset) return false;
    return Object.keys(preset).every(function (k) { return String(preset[k]) === String(values[k]); });
  }

  return { FULL_V: FULL_V, TAIL_MIN: TAIL_MIN, TAIL_PER_C: TAIL_PER_C, SUPPLY_EFFICIENCY: SUPPLY_EFFICIENCY,
    fullVolts: fullVolts, targetAmps: targetAmps, neededWatts: neededWatts, tailMinutes: tailMinutes,
    plan: plan, chemistryWarning: chemistryWarning, notes: notes, wattDecimals: wattDecimals,
    matchesPreset: matchesPreset };
});
