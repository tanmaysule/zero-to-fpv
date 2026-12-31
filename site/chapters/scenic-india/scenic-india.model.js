/* Pure model for the destination finder on the "Scenic India: where to fly" page.
   No DOM here: reading the cards and drawing are in scenic-india.js.
   Works in the browser (window.ScenicIndiaModel) and in node (require).
   Data: the destination cards in scenic-india.html, from the two destination-atlas dossiers
   (DigitalSky point lookups of 27 Nov 2026). A card describes a PLACE, never a lawful flight. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ScenicIndiaModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CHECK_DATE = '27 Nov 2026';

  /* Regions, in the order the filter lists them. group: 'himalaya' or 'rest'. */
  var REGIONS = [
    { id: 'ladakh', label: 'Ladakh', group: 'himalaya' },
    { id: 'kashmir', label: 'Kashmir', group: 'himalaya' },
    { id: 'himachal', label: 'Himachal Pradesh', group: 'himalaya' },
    { id: 'uttarakhand', label: 'Uttarakhand', group: 'himalaya' },
    { id: 'sikkim-darjeeling', label: 'Sikkim and the Darjeeling hills', group: 'himalaya' },
    { id: 'arunachal', label: 'Arunachal Pradesh', group: 'himalaya' },
    { id: 'maharashtra', label: 'Sahyadri and Konkan', group: 'rest' },
    { id: 'goa', label: 'Goa', group: 'rest' },
    { id: 'karnataka', label: 'Karnataka (Hampi, Coorg)', group: 'rest' },
    { id: 'kerala', label: 'Kerala (Munnar)', group: 'rest' },
    { id: 'rajasthan', label: 'Rajasthan', group: 'rest' },
    { id: 'kutch', label: 'Kutch', group: 'rest' },
    { id: 'meghalaya', label: 'Meghalaya', group: 'rest' },
    { id: 'islands', label: 'Andaman and Lakshadweep', group: 'rest' }
  ];

  /* Zone colour at our sample point on the check date. 'limited' = green only to 200 ft (60 m),
     the 8–12 km band round an airport. 'red' includes the border band and temporary red zones. */
  var ZONES = ['green', 'limited', 'red'];
  var PERMITS = ['yes', 'none-found'];
  var BANDS = ['low', 'mid', 'high'];
  /* Our place verdict: ok = open on the map with checks; perm = permission needed or partly open;
     off = off-limits to hobbyists. None of them says a hobby drone may fly today. */
  var VERDICTS = ['ok', 'perm', 'off'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function regionById(id) {
    for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i].id === id) return REGIONS[i];
    return null;
  }
  function regionGroup(id) { var r = regionById(id); return r ? r.group : null; }

  /* Ground height (m) to altitude band. Thresholds follow the guide's advice: first trips below
     about 2,000 m (decision 002); above 3,500 m hover power is about 19% higher (CF-36). */
  function bandOf(metres) {
    if (typeof metres !== 'number' || !isFinite(metres)) return null;
    if (metres < 2000) return 'low';
    if (metres <= 3500) return 'mid';
    return 'high';
  }

  /* "10,11,12,1" → [10, 11, 12, 1]; invalid entries are dropped. */
  function parseSeason(text) {
    if (Array.isArray(text)) return text.slice();
    return String(text || '').split(',').map(function (s) { return parseInt(s, 10); })
      .filter(function (m) { return m >= 1 && m <= 12; });
  }

  /* Months from a to b inclusive, wrapping past December: monthRange(10, 3) → Oct…Mar. */
  function monthRange(a, b) {
    var out = [], m = a, guard = 0;
    while (guard++ < 12) { out.push(m); if (m === b) break; m = m === 12 ? 1 : m + 1; }
    return out;
  }

  /* [10, 11, 12, 1, 2, 3] → "Oct–Mar"; [5, 6, 7, 8, 9] → "May–Sep"; [10] → "Oct";
     several runs are joined with ", ". The runs follow the order given (a season may wrap the year). */
  function seasonLabel(months) {
    var list = parseSeason(months);
    if (!list.length) return '';
    if (list.length === 12) return 'All year';
    var runs = [], start = list[0], prev = list[0];
    for (var i = 1; i < list.length; i++) {
      var m = list[i];
      var next = prev === 12 ? 1 : prev + 1;
      if (m === next) { prev = m; continue; }
      runs.push([start, prev]); start = m; prev = m;
    }
    runs.push([start, prev]);
    return runs.map(function (r) {
      return r[0] === r[1] ? MONTHS[r[0] - 1] : MONTHS[r[0] - 1] + '–' + MONTHS[r[1] - 1];
    }).join(', ');
  }

  /* This guide's first-trip picks are an explicit author flag (data-first="yes" on the card),
     not a computed test: decision 002 names Coorg or Munnar, below about 2,000 m and outside the
     Himalaya. validatePlace checks that every flagged card fits that rule. */
  function isFirstTripCandidate(p) {
    return p.first === true;
  }

  /* Which of the three readout groups a place falls in: 'red' (red or border band at the sample
     point), 'closed' (green, or green to 200 ft, but off-limits or needing permission), or 'open'
     (open with checks). Red headline spots are always rated off (see validatePlace). */
  function groupOf(p) {
    if (p.zone === 'red') return 'red';
    return p.verdict === 'ok' ? 'open' : 'closed';
  }

  /* filters: { region: 'all' | 'himalaya' | 'rest' | <region id>, zone: 'any' | zone,
     verdict: 'any' | verdict, permit: 'any' | permit, band: 'any' | band, month: 0 (any) | 1–12,
     firstTrip: bool } */
  function matches(p, f) {
    f = f || {};
    var region = f.region || 'all';
    if (region === 'himalaya' || region === 'rest') { if (regionGroup(p.region) !== region) return false; }
    else if (region !== 'all' && p.region !== region) return false;
    if (f.zone && f.zone !== 'any' && p.zone !== f.zone) return false;
    if (f.verdict && f.verdict !== 'any' && p.verdict !== f.verdict) return false;
    if (f.permit && f.permit !== 'any' && p.permit !== f.permit) return false;
    if (f.band && f.band !== 'any' && p.band !== f.band) return false;
    var month = Number(f.month) || 0;
    if (month && parseSeason(p.season).indexOf(month) === -1) return false;
    if (f.firstTrip && !isFirstTripCandidate(p)) return false;
    return true;
  }

  /* Counts for the readouts. */
  function summarise(places, f) {
    var out = { total: places.length, shown: 0, green: 0, limited: 0, red: 0, closed: 0, open: 0, ids: [] };
    places.forEach(function (p) {
      if (!matches(p, f)) return;
      out.shown += 1; out[p.zone] += 1; out.ids.push(p.id);
      var g = groupOf(p);
      if (g !== 'red') out[g] += 1;
    });
    return out;
  }

  /* One sentence that states the chapter's main idea: green is only the first check. */
  function verdictSentence(s) {
    if (!s.shown) return 'No place matches these filters. Loosen one filter.';
    if (s.shown === 1) {
      return 'This place ' + (s.red ? 'was red or in the border band'
        : s.closed ? 'was green but closed or needing permission' : 'was open with checks') +
        ', on ' + CHECK_DATE + '.';
    }
    return 'Of these ' + s.shown + ' places, ' + s.red + ' were red or in the border band, ' + s.closed +
      ' were green but closed or needing permission, and ' + s.open + ' were open with checks, on ' + CHECK_DATE + '.';
  }

  /* Checks one card's data; returns a list of problems (empty = fine). Used by the tests. */
  function validatePlace(p) {
    var errs = [];
    if (!p.id) errs.push('missing id');
    if (!regionById(p.region)) errs.push(p.id + ': unknown region "' + p.region + '"');
    if (ZONES.indexOf(p.zone) === -1) errs.push(p.id + ': unknown zone "' + p.zone + '"');
    if (PERMITS.indexOf(p.permit) === -1) errs.push(p.id + ': unknown permit "' + p.permit + '"');
    if (BANDS.indexOf(p.band) === -1) errs.push(p.id + ': unknown band "' + p.band + '"');
    if (VERDICTS.indexOf(p.verdict) === -1) errs.push(p.id + ': unknown verdict "' + p.verdict + '"');
    if (p.elev != null && bandOf(p.elev) !== p.band) errs.push(p.id + ': band ' + p.band + ' does not fit ' + p.elev + ' m');
    if (!parseSeason(p.season).length) errs.push(p.id + ': no season months');
    if (p.zone === 'red' && p.verdict !== 'off') errs.push(p.id + ': a red headline spot must be rated off-limits');
    if (p.first === true && !(p.zone === 'green' && p.band === 'low' && regionGroup(p.region) === 'rest' &&
        (p.verdict === 'ok' || p.verdict === 'perm'))) {
      errs.push(p.id + ': a first-trip pick must be green, below 2,000 m, outside the Himalaya, and open or permission-only');
    }
    return errs;
  }

  return {
    CHECK_DATE: CHECK_DATE, REGIONS: REGIONS, ZONES: ZONES, PERMITS: PERMITS, BANDS: BANDS,
    VERDICTS: VERDICTS, MONTHS: MONTHS,
    regionById: regionById, regionGroup: regionGroup, bandOf: bandOf, parseSeason: parseSeason,
    monthRange: monthRange, seasonLabel: seasonLabel, isFirstTripCandidate: isFirstTripCandidate, groupOf: groupOf,
    matches: matches, summarise: summarise, verdictSentence: verdictSentence, validatePlace: validatePlace
  };
});
