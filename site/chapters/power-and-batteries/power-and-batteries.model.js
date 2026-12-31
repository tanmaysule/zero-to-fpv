/* Pure model for the "Power and batteries" chapter. No DOM here: the drawing code is in
   power-and-batteries.js. Works in the browser (window.PowerModel) and in node (require).
   Every formula comes from the batteries-energy-flight-time and electricity-essentials dossiers.
   The numbers it produces are ESTIMATES: the page says so. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PowerModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Per-cell assumptions by chemistry. vNom: nominal volts per cell (LiHV 3.8 is a typical
     value, not sourced). usable: share of the energy we plan to use before landing (model
     assumption, dossier default). rho: pack energy per kilogram (Wh/kg), derived in the dossier.
     vFull and vLand are per cell. */
  var CHEMISTRY = {
    lipo:  { name: 'LiPo',   vNom: 3.7, vFull: 4.2,  vLand: 3.5, usable: 0.80, rho: 120 },
    lihv:  { name: 'LiHV',   vNom: 3.8, vFull: 4.35, vLand: 3.5, usable: 0.80, rho: 150 },
    liion: { name: 'Li-ion', vNom: 3.6, vFull: 4.2,  vLand: 3.0, usable: 0.85, rho: 200 }
  };

  /* The calculator's worked examples. Every value sits exactly on a slider step, so what the
     reader sees is what the model computes. Currents for the two whoops are worked back from
     flight times (65 mm whoop: measured 3–4 min; Aquila20: maker's "about 10 mins"). */
  var PRESETS = {
    tinywhoop: { label: 'Tiny whoop 65 mm: 1S 320 mAh LiHV, 25 g', chem: 'lihv', cells: 1, mAh: 320, amps: 4.5, massG: 25, health: 100 },
    aquila: { label: 'Aquila20 kit: 2S LiHV 1100 mAh, 120 g', chem: 'lihv', cells: 2, mAh: 1100, amps: 5.5, massG: 120, health: 100 },
    cine: { label: 'Cinewhoop 3-inch: 4S 850 mAh, 286 g', chem: 'lipo', cells: 4, mAh: 850, amps: 5.5, massG: 286, health: 100 },
    free: { label: '5-inch freestyle: 6S 1100 mAh, 650 g', chem: 'lipo', cells: 6, mAh: 1100, amps: 15, massG: 650, health: 100 },
    liion: { label: '5-inch long range: 6S 4000 Li-ion, 850 g', chem: 'liion', cells: 6, mAh: 4000, amps: 14.5, massG: 850, health: 91 }
  };

  /* Slider ranges used by the page; exported so the tests can check that presets fit them. */
  var RANGES = {
    mAh: { min: 100, max: 6000, step: 10 },
    amps: { min: 1, max: 60, step: 0.5 },
    massG: { min: 20, max: 1500, step: 1 },
    health: { min: 60, max: 100, step: 1 },
    ir: { min: 1, max: 25, step: 1 }
  };

  /* Energy in watt-hours: (mAh / 1000) x cells x volts per cell. */
  function energyWh(mAh, cells, vCell) {
    return (mAh / 1000) * cells * vCell;
  }

  /* Power in watts from volts and amps. */
  function powerW(volts, amps) { return volts * amps; }

  /* Amps needed to deliver a power at a given voltage. */
  function currentFor(watts, volts) {
    return volts > 0 ? watts / volts : Infinity;
  }

  /* Flight time in minutes = 60 x usable Wh / average watts. */
  function flightMinutes(usableWh, avgWatts) {
    if (!(avgWatts > 0)) return Infinity;
    return 60 * usableWh / avgWatts;
  }

  /* Mass of a pack in grams for a given energy and pack energy density. */
  function packMassG(wh, rhoWhPerKg) {
    return wh / rhoWhPerKg * 1000;
  }

  /* Rotor theory: ideal hover power grows with weight to the power 1.5. */
  function scalePower(refWatts, refMassG, newMassG) {
    return refWatts * Math.pow(newMassG / refMassG, 1.5);
  }

  /* Voltage lost inside the pack: amps x resistance. irPerCellMilliohm is per cell, so the
     whole pack has cells x that. Returns volts. */
  function sagVolts(cells, irPerCellMilliohm, amps) {
    return amps * cells * irPerCellMilliohm / 1000;
  }

  /* Volts per cell while loaded, from the resting per-cell voltage. */
  function loadedCellVolts(restCellV, irPerCellMilliohm, amps) {
    return restCellV - amps * irPerCellMilliohm / 1000;
  }

  /* Heat made inside the pack, in watts: I squared x R (whole pack). */
  function packHeatW(cells, irPerCellMilliohm, amps) {
    return amps * amps * cells * irPerCellMilliohm / 1000;
  }

  /* Sag warning for the read-out, per cell:
       'bad'  - the dip alone is at least vFull - vLand: even a full pack would read below the
                landing voltage at this current;
       'warn' - the dip is at least vNom - vLand: a half-used pack will trip the landing alarm
                early under this load;
       null   - otherwise. */
  function sagLevel(dipPerCell, c) {
    if (dipPerCell >= c.vFull - c.vLand - 1e-9) return 'bad';
    if (dipPerCell >= c.vNom - c.vLand - 1e-9) return 'warn';
    return null;
  }

  /* The whole calculator. input:
       chem 'lipo'|'lihv'|'liion', cells, mAh, amps (average draw), massG (all-up weight with
       this pack), irMilliohm (per cell), health (0.6..1, delivered vs rated capacity),
       usable (optional override), vLoad (optional average loaded volts per cell; defaults to
       the chemistry's nominal voltage, so power = cells x vNom x amps). */
  function estimate(input) {
    var c = CHEMISTRY[input.chem] || CHEMISTRY.lipo;
    var health = input.health == null ? 1 : input.health;
    var usable = input.usable == null ? c.usable : input.usable;
    var vLoad = input.vLoad == null ? c.vNom : input.vLoad;
    var ir = input.irMilliohm || 0;
    var wh = energyWh(input.mAh, input.cells, c.vNom);
    var whUse = wh * health * usable;
    var volts = input.cells * vLoad;
    var watts = powerW(volts, input.amps);
    var minutes = flightMinutes(whUse, watts);
    var dip = input.amps * ir / 1000;
    var level = sagLevel(dip, c);
    var packG = packMassG(wh, c.rho);
    return {
      chem: c, wh: wh, whUse: whUse, volts: volts, watts: watts, minutes: minutes,
      dip: dip,
      sag: sagVolts(input.cells, ir, input.amps),
      fullLoadedCell: loadedCellVolts(c.vFull, ir, input.amps),
      sagLevel: level,
      belowLanding: level === 'bad',
      earlyAlarm: level !== null,
      packMassG: packG,
      massInconsistent: input.massG < packG
    };
  }

  /* The capacities to plot: from a quarter of the reader's pack to three times it, capped at
     the slider's 6,000 mAh so the chart stays within packs a reader could choose. The reader's
     own capacity always lies inside the range. */
  function curveCapacities(mAh, n) {
    var points = n || 12;
    var lo = Math.max(RANGES.mAh.min, Math.round(mAh / 4 / 50) * 50);
    var hi = Math.min(RANGES.mAh.max, Math.max(Math.round(mAh * 3 / 50) * 50, lo + 100));
    var caps = [], i;
    for (i = 0; i <= points; i++) caps.push(Math.round((lo + (hi - lo) * i / points) / 10) * 10);
    return caps;
  }

  /* Flight time at other capacities, same cells and chemistry, with and without the weight
     penalty. The reference is the reader's own point: its watts and its (consistent) mass, so
     the "with weight" curve always passes through the reader's estimate. If the entered weight
     is below the pack's own weight, the frame is clamped to 1 g and the reference mass becomes
     frame + pack, which keeps the curve anchored (the widget also warns the reader). */
  function capacityCurve(input, capacities) {
    var c = CHEMISTRY[input.chem] || CHEMISTRY.lipo;
    var health = input.health == null ? 1 : input.health;
    var usable = input.usable == null ? c.usable : input.usable;
    var vLoad = input.vLoad == null ? c.vNom : input.vLoad;
    var refWatts = powerW(input.cells * vLoad, input.amps);
    var refPackG = packMassG(energyWh(input.mAh, input.cells, c.vNom), c.rho);
    var frame = Math.max(1, input.massG - refPackG);
    var refMass = frame + refPackG;
    return capacities.map(function (mAh) {
      var wh = energyWh(mAh, input.cells, c.vNom) * health * usable;
      var mass = frame + packMassG(energyWh(mAh, input.cells, c.vNom), c.rho);
      return {
        mAh: mAh,
        flat: flightMinutes(wh, refWatts),
        withWeight: flightMinutes(wh, scalePower(refWatts, refMass, mass)),
        massG: mass
      };
    });
  }

  /* Charging: amps at a C rate, and the watts the charger must supply. Used by the worked
     examples in the text (33 W, 227 W) and their tests. */
  function chargeAmps(mAh, cRate, packs) {
    return (mAh / 1000) * cRate * (packs || 1);
  }
  function chargeWatts(amps, cells, vFull) {
    return amps * cells * vFull;
  }

  return {
    CHEMISTRY: CHEMISTRY, PRESETS: PRESETS, RANGES: RANGES,
    energyWh: energyWh, powerW: powerW, currentFor: currentFor,
    flightMinutes: flightMinutes, packMassG: packMassG, scalePower: scalePower,
    sagVolts: sagVolts, loadedCellVolts: loadedCellVolts, packHeatW: packHeatW, sagLevel: sagLevel,
    estimate: estimate, curveCapacities: curveCapacities, capacityCurve: capacityCurve,
    chargeAmps: chargeAmps, chargeWatts: chargeWatts
  };
});
