/* Zero to FPV: airport-rings model for the chapter "Where you can fly in India".
   Pure functions, no DOM. Rules as in the Drone Rules, 2021 (Rule 3 definitions, Rules 21-24) and the
   DigitalSky FAQ, as of Nov 2026. Distances are measured from the airport PERIMETER (best reading;
   the FAQ says "radius"). Heights are above the ground directly below the drone (best reading, UNCERTAIN). */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  root.FPV = root.FPV || {};
  root.FPV.airspaceModel = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var RED_KM = 5, YELLOW_KM = 8, LOW_GREEN_KM = 12;
  var GREEN_FT = 400, LOW_GREEN_FT = 200;
  var FT_PER_M = 3.28084;

  // Long permission texts. Red is split by cause: near an airport the Central Government decides;
  // in any other red zone the agency that drew it does (v2 widget review, finding 1).
  var PERMISSION = {
    green: 'No airspace permission needed (check the DigitalSky map first, Rule 21). Green answers only the airspace question: the drone also needs a UIN, which hobby drones cannot get today.',
    yellow: 'Air traffic control permission, plus Air Force air-defence clearance, through DigitalSky (needs the drone\u2019s UIN and a pilot certificate). For a hobbyist, read yellow as no.',
    redAirport: 'Only the Central Government can allow it. For a hobbyist, treat red as no.',
    redOther: 'The agency that drew the zone must agree (police for a temporary zone, the defence unit for a defence site). For a hobbyist, treat red as no.'
  };
  // Short readout labels for the same cases.
  var PERMISSION_SHORT = { green: 'None (airspace)', yellow: 'ATC + Air Force', redAirport: 'Central Govt only', redOther: 'Zone owner only' };

  function num(x, fallback) { return typeof x === 'number' && isFinite(x) ? x : fallback; }

  // Which band is this distance from an airport perimeter in?
  function band(distKm) {
    var d = Math.max(0, num(distKm, 0));
    if (d < RED_KM) return 'red';
    if (d < YELLOW_KM) return 'yellow';
    if (d < LOW_GREEN_KM) return 'low-green';
    return 'open';
  }

  // Highest height (ft) you may fly with no permission at that distance. 0 means none at all.
  function greenCeilingFt(distKm, otherRed) {
    if (otherRed) return 0;
    var b = band(distKm);
    if (b === 'low-green') return LOW_GREEN_FT;
    if (b === 'open') return GREEN_FT;
    return 0;
  }

  // The colour of the airspace at (distance, height). otherRed = inside any other red zone
  // (temporary red zone, border band, defence site, ...), which forces red.
  function classify(input) {
    var d = Math.max(0, num(input && input.distKm, 0));
    var h = Math.max(0, num(input && input.heightFt, 0));
    var other = !!(input && input.otherRed);
    var zone, reason, cause;
    if (other) { zone = 'red'; cause = 'redOther'; reason = 'You are inside another red zone, which overrides everything else.'; }
    else if (d < RED_KM) { zone = 'red'; cause = 'redAirport'; reason = 'Within 5 km of an airport boundary is airport red, from the ground up.'; }
    else if (d < YELLOW_KM) { zone = 'yellow'; reason = 'From 5 to 8 km the sky is yellow from the ground up.'; }
    else if (d < LOW_GREEN_KM) {
      if (h <= LOW_GREEN_FT) { zone = 'green'; reason = 'From 8 to 12 km you may fly up to 200 ft (60 m) without permission.'; }
      else { zone = 'yellow'; reason = 'Above 200 ft in the 8 to 12 km band is yellow.'; }
    } else {
      if (h <= GREEN_FT) { zone = 'green'; reason = 'Beyond 12 km, with nothing else marked, green goes up to 400 ft (120 m).'; }
      else { zone = 'yellow'; reason = 'Above 400 ft is yellow everywhere.'; }
    }
    if (!cause) cause = zone;
    return {
      zone: zone,
      ceilingFt: greenCeilingFt(d, other),
      permission: PERMISSION[cause],
      permissionShort: PERMISSION_SHORT[cause],
      reason: reason
    };
  }

  // The note under "Highest no-permission height here". When the colour is yellow but a free height
  // exists (above the green ceiling), say so plainly, so 400 ft beside "Yellow" does not read as a
  // contradiction (v2 widget review, finding 3).
  function ceilingNote(result) {
    var c = result && result.ceilingFt;
    if (!c) return 'None: no height is free here';
    var m = Math.round(ftToM(c));
    if (result.zone === 'yellow') return '= ' + m + ' m. You are above it: come down to ' + c + ' ft, or you need permission.';
    return '= ' + m + ' m';
  }

  // Area shares around a point-sized airport (teaching simplification): discs of 5, 8 and 12 km.
  function ringAreas() {
    var pi = Math.PI;
    var a5 = pi * RED_KM * RED_KM, a8 = pi * YELLOW_KM * YELLOW_KM, a12 = pi * LOW_GREEN_KM * LOW_GREEN_KM;
    var red = a5, yellow = a8 - a5, low = a12 - a8;
    return { redKm2: red, yellowKm2: yellow, lowGreenKm2: low, totalKm2: a12,
             redShare: red / a12, yellowShare: yellow / a12, lowGreenShare: low / a12 };
  }

  function ftToM(ft) { return ft / FT_PER_M; }

  return { classify: classify, band: band, greenCeilingFt: greenCeilingFt, ringAreas: ringAreas, ftToM: ftToM,
           ceilingNote: ceilingNote, PERMISSION: PERMISSION,
           RED_KM: RED_KM, YELLOW_KM: YELLOW_KM, LOW_GREEN_KM: LOW_GREEN_KM, GREEN_FT: GREEN_FT, LOW_GREEN_FT: LOW_GREEN_FT };
});
