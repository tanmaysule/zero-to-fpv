/* Pure model for the "Scenic flying" chapter. No DOM here: drawing is in scenic-flying.js.
   Works in the browser (window.ScenicModel) and in node (require).
   Formulas: flying-environment-india dossier (standard atmosphere, momentum theory) and
   travel-with-gear-and-batteries dossier (Wh bands). The outputs are ESTIMATES: the page says so.
   v2 (27 Nov 2026): density altitude below -1,000 m, signed readouts in cold air, rating limit
   status, preset matching and the "pack not allowed" count status (widget review findings 1-8). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ScenicModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var P0 = 101325, T0 = 288.15, RHO0 = 1.225, R_AIR = 287.05;

  /* Standard-atmosphere temperature (K) and pressure (Pa) at height h metres (troposphere). */
  function stdTempK(h) { return T0 - 0.0065 * h; }
  function stdTempC(h) { return stdTempK(h) - 273.15; }
  function pressure(h) { return P0 * Math.pow(stdTempK(h) / T0, 5.25588); }

  /* Air density (kg/m3) at height h; tempC defaults to the standard-day temperature. */
  function density(h, tempC) {
    var tK = (tempC === null || tempC === undefined) ? stdTempK(h) : tempC + 273.15;
    return pressure(h) / (R_AIR * tK);
  }

  /* Density ratio against sea level: 1 at sea level, about 0.63 at 4,500 m. */
  function sigma(h, tempC) { return density(h, tempC) / RHO0; }

  /* Density altitude: the standard-day height that has the same air density.
     The search starts at -3,000 m so very cold, dense air (0 m at -20 C is about -1,800 m)
     is not clamped (v1 started at -1,000 m). */
  var DA_LO = -3000, DA_HI = 12000;
  function densityAltitude(h, tempC) {
    var target = density(h, tempC), lo = DA_LO, hi = DA_HI, i, mid;
    for (i = 0; i < 60; i++) {
      mid = (lo + hi) / 2;
      if (density(mid) > target) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  /* Ideal hover power rises as 1 / sqrt(sigma); flight time falls as sqrt(sigma). */
  function hoverPowerFactor(sig) { return 1 / Math.sqrt(sig); }
  function flightTimeFactor(sig) { return Math.sqrt(sig); }

  /* Share of maximum thrust used just to hover. Central estimate: maximum thrust falls as
     sqrt(sigma) (dossier; the honest range is sigma ... sigma^(1/3)). tw = thrust-to-weight at sea level. */
  function hoverShare(tw, sig) { return 1 / (tw * Math.sqrt(sig)); }

  /* Rated take-off ceiling check: 'none' (no rating), 'over', 'at' (exactly at the limit) or 'under'. */
  function ratingStatus(elevation, ceiling) {
    if (ceiling === null || ceiling === undefined) return 'none';
    if (elevation > ceiling) return 'over';
    if (elevation === ceiling) return 'at';
    return 'under';
  }

  /* Everything the calculator shows, from elevation (m), air temperature (C), the drone's
     sea-level flight time (min), its thrust-to-weight ratio and its rated ceiling (m or null).
     In air denser than sea level (cold, low) powerGainPct and minutesLostPct are negative:
     the ideal sum then gives a slightly longer flight. */
  function estimate(inp) {
    var sig = sigma(inp.elevation, inp.tempC);
    var da = densityAltitude(inp.elevation, inp.tempC);
    var p = hoverPowerFactor(sig);
    var share = hoverShare(inp.tw, sig);
    var status = ratingStatus(inp.elevation, inp.ceiling);
    return {
      sigma: sig,
      densityAltitude: da,
      heatAdds: da > inp.elevation,
      powerGainPct: (p - 1) * 100,
      minutes: inp.baseMinutes * flightTimeFactor(sig),
      minutesLostPct: (1 - flightTimeFactor(sig)) * 100,
      hoverShare: share,
      spareShare: Math.max(0, 1 - share),
      ratingStatus: status,
      overRating: status === 'over',
      std: stdTempC(inp.elevation)
    };
  }

  /* Readout text for the hover-power change, rounded to whole per cent: "+13", "−6" or "0"
     (v1 printed "+−6" in cold air). Uses the true minus sign, as FPV.fmt does. */
  function powerLabel(pct) {
    var r = Math.round(pct);
    if (r > 0) return '+' + r;
    if (r < 0) return '−' + Math.abs(r);
    return '0';
  }

  /* Note under the flight-time readout (v1 said "−7% shorter" when the flight was longer). */
  function timeNote(minutesLostPct) {
    var r = Math.round(minutesLostPct);
    if (r > 0) return r + '% shorter, before any cold-battery loss';
    if (r < 0) return Math.abs(r) + '% longer in this dense air, but cold-battery sag usually cancels it';
    return 'about the same as at sea level, before any cold-battery loss';
  }

  /* Which example place matches these slider values exactly, or 'custom'. places: {key: {h, t}}. */
  function matchPlace(places, h, t) {
    for (var k in places) {
      if (Object.prototype.hasOwnProperty.call(places, k) && places[k] && places[k].h === h && places[k].t === t) return k;
    }
    return 'custom';
  }

  /* Flight-time factor on a standard day, for the chart. */
  function timeCurve(maxH, step) {
    var out = [], h;
    for (h = 0; h <= maxH; h += step) out.push([h, flightTimeFactor(sigma(h))]);
    return out;
  }

  /* ---- Travel: battery energy and the two airline numbers ---- */
  /* Nominal volts per cell: LiPo 3.7 (IATA's worked examples), LiHV 3.85 and Li-ion 3.6 (common
     nominal values printed on packs; the Wh printed on your own pack wins). */
  var CHEM = { lipo: 3.7, lihv: 3.85, liion: 3.6 };

  /* Watt-hours = cells x volts per cell x amp-hours. */
  function packWh(cells, mAh, vCell) { return cells * vCell * mAh / 1000; }

  /* IATA bands for one spare battery: free up to 100 Wh, airline approval up to 160 Wh, not allowed above. */
  function whBand(wh) {
    if (wh <= 100) return 'free';
    if (wh <= 160) return 'approval';
    return 'no';
  }

  /* Indian airport screening list (BCAS, 2023 list): at most 2 spare batteries per person.
     countStatus: 'banned' when the pack is over 160 Wh (the count does not matter then),
     'over' above two spares, otherwise 'ok' (v1 showed a green count next to a banned pack). */
  var BCAS_SPARES = 2;
  function tripCheck(cells, mAh, vCell, packs) {
    var wh = packWh(cells, mAh, vCell);
    var band = whBand(wh);
    var over = packs > BCAS_SPARES;
    return { wh: wh, band: band, totalWh: wh * packs, overCount: over,
      extraPacks: Math.max(0, packs - BCAS_SPARES),
      countStatus: band === 'no' ? 'banned' : (over ? 'over' : 'ok') };
  }

  return { sigma: sigma, density: density, pressure: pressure, stdTempC: stdTempC,
    densityAltitude: densityAltitude, hoverPowerFactor: hoverPowerFactor, flightTimeFactor: flightTimeFactor,
    hoverShare: hoverShare, ratingStatus: ratingStatus, estimate: estimate, powerLabel: powerLabel,
    timeNote: timeNote, matchPlace: matchPlace, timeCurve: timeCurve, CHEM: CHEM, packWh: packWh,
    whBand: whBand, tripCheck: tripCheck, BCAS_SPARES: BCAS_SPARES };
});
