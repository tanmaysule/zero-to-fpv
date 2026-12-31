/* Pure model for the "Range, power and terrain" interactive in radio-video-goggles.html.
   No DOM. Loads in the browser (FPV.linkModel) and in node (require). Formulas: research dossier
   rf-antennas-fundamentals (K1-K9; free-space path loss, Fresnel zone, single knife-edge diffraction).
   Indian legal limits: guardians/canonical-facts-v2.md CF-16 (2.4 GHz control only) and CF-17 (25 mW video). */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else { root.FPV = root.FPV || {}; root.FPV.linkModel = m; }
})(this, function () {
  'use strict';
  var LOG10 = Math.log(10);
  function log10(x) { return Math.log(x) / LOG10; }

  /* The links the widget offers. sens = receiver limit (dBm). ELRS values: ExpressLRS Signal Health page.
     The analog video limit is an illustrative teaching number, not a measured spec. power = default mW. */
  var LINKS = {
    elrs250: { name: 'Control: ELRS 2.4 GHz, 250 Hz', f: 2400, sens: -108, power: 100 },
    elrs500: { name: 'Control: ELRS 2.4 GHz, 500 Hz', f: 2400, sens: -105, power: 100 },
    elrs150: { name: 'Control: ELRS 2.4 GHz, 150 Hz', f: 2400, sens: -112, power: 100 },
    elrs900: { name: 'Control: ELRS 915 MHz, 25 Hz (physics only, not lawful in India)', f: 915, sens: -123, power: 100, unlawful: true },
    video58: { name: 'Video: analog 5.8 GHz (illustrative)', f: 5800, sens: -90, power: 25, video: true }
  };
  /** Loss (dB) from mismatched antennas. */
  var POLARISATION = { same: 0, lin: 3, opp: 20 };
  /** Loss (dB) when your body sits between you and the antenna (2.4 GHz studies: 10-20 dB). */
  var BODY_DB = 15;

  /** Milliwatts to dBm. 1 mW = 0 dBm, 100 mW = 20 dBm. */
  function dbm(mw) { return 10 * log10(mw); }
  /** Range multiplier for a gain (or loss, if negative) of deltaDb: 6 dB doubles free-space range. */
  function rangeRatio(deltaDb) { return Math.pow(10, deltaDb / 20); }
  /** Free-space path loss in dB. fMHz in MHz, dKm in km. */
  function fspl(fMHz, dKm) { return 32.44 + 20 * log10(fMHz) + 20 * log10(dKm); }
  /** First Fresnel zone radius (metres) at a point d1 m from one end and d2 m from the other. */
  function fresnelRadius(fMHz, d1, d2) {
    var lambda = 300 / fMHz;
    return Math.sqrt(lambda * d1 * d2 / (d1 + d2));
  }
  /** Knife-edge diffraction loss (dB). h = how far the edge pokes ABOVE the straight line (m);
      negative = the edge is below the line. ITU-R P.526 single-edge approximation, valid for v > -0.78;
      0 dB at or below -0.78, where the formula itself reaches 0, so the curve has no jump. */
  function knifeEdgeLoss(h, d1, d2, fMHz) {
    var lambda = 300 / fMHz;
    var v = h * Math.sqrt(2 * (d1 + d2) / (lambda * d1 * d2));
    if (!(v > -0.78)) return 0;
    var t = v - 0.1;
    return Math.max(0, 6.9 + 20 * log10(Math.sqrt(t * t + 1) + t));
  }
  /** Received power (dBm) at distance distM. p: {powerMw, fMHz, gainDb, extraLossDb, ridgeH}.
      The ridge, if any, always sits halfway between you and the drone (so it moves with the drone).
      Distances below 1 m are treated as 1 m, so the result is always finite. */
  function receivedDbm(p, distM) {
    var d = Math.max(Number(distM) || 0, 1);
    var ridge = (p.ridgeH == null) ? 0 : knifeEdgeLoss(p.ridgeH, d / 2, d / 2, p.fMHz);
    return dbm(p.powerMw) + (p.gainDb || 0) - fspl(p.fMHz, d / 1000) - (p.extraLossDb || 0) - ridge;
  }
  /** Free-space distance (m) at which the margin above sensitivity falls to marginDb. Ignores any ridge. */
  function freeSpaceRangeM(p, sensitivityDbm, marginDb) {
    var budget = dbm(p.powerMw) + (p.gainDb || 0) - (p.extraLossDb || 0) - sensitivityDbm - marginDb;
    var dKm = Math.pow(10, (budget - 32.44 - 20 * log10(p.fMHz)) / 20);
    return dKm * 1000;
  }
  /** Traffic-light state from margin above the receiver's limit (dB). */
  function zone(marginDb) {
    if (marginDb < 0) return 'lost';
    if (marginDb < 10) return 'red';
    if (marginDb < 15) return 'amber';
    return 'green';
  }
  /** The margin as shown: rounded down, so the number never contradicts the colour
      (14.7 dB shows 14, amber; -0.4 dB shows -1, lost). */
  function marginShown(marginDb) { return Math.floor(marginDb); }
  /** Readout text for the open-field range. Above 5 km we refuse to give a number: it is beyond what
      any beginner can see, and free-space maths ignores the ground and the horizon. */
  function rangeText(rangeM) {
    if (!isFinite(rangeM)) return { text: '–', note: '' };
    if (rangeM > 5000) return { text: 'more than 5 km', note: 'theory only; never plan with it' };
    if (rangeM >= 1000) return { text: (Math.round(rangeM / 100) / 10).toFixed(1) + ' km', note: 'ignores the ridge; not a plan, see the text' };
    return { text: Math.round(rangeM) + ' m', note: 'ignores the ridge; not a plan, see the text' };
  }
  /** Ridge readout. clearPct = how much of the first Fresnel zone radius is clear (100 = ridge one radius below). */
  function fresnelText(clearPct, ridgeH, lossDb) {
    if (clearPct >= 60) return { text: 'Clear of the zone', level: 'good' };
    if (ridgeH > 0) return { text: 'In the way: ' + Math.round(lossDb) + ' dB lost', level: 'bad' };
    if (lossDb < 1) return { text: 'Touching the zone: under 1 dB lost', level: 'warn' };
    return { text: 'Edging in: ' + lossDb.toFixed(1) + ' dB lost', level: 'warn' };
  }
  /** Words for the zone. Video links get a caveat: analog fades gradually, so the colours are our rule, not a spec. */
  function zoneMessage(z, linkKey) {
    var msg = { green: 'Fly: plenty of margin', amber: 'Amber: stop going further, head back',
      red: 'Red: turn back now', lost: 'Below the limit: link lost' }[z];
    var L = LINKS[linkKey];
    if (L && L.video) msg += '. Analog picture gets snowy gradually; the colours are a teaching rule, not a spec';
    return msg;
  }
  /** Legal note for India (CF-16, CF-17), or '' when the setting is lawful. */
  function legalNote(linkKey, powerMw) {
    var L = LINKS[linkKey];
    if (!L) return '';
    if (L.unlawful) return '915 MHz: physics only, not lawful in India';
    if (L.video && powerMw > 25) return 'Above 25 mW: physics only, not lawful for video in India';
    if (!L.video && powerMw > 250) return 'Lawful at 2.4 GHz up to 1 W, but we recommend 250 mW or less';
    return '';
  }
  return { LINKS: LINKS, POLARISATION: POLARISATION, BODY_DB: BODY_DB,
    dbm: dbm, rangeRatio: rangeRatio, fspl: fspl, fresnelRadius: fresnelRadius,
    knifeEdgeLoss: knifeEdgeLoss, receivedDbm: receivedDbm, freeSpaceRangeM: freeSpaceRangeM, zone: zone,
    marginShown: marginShown, rangeText: rangeText, fresnelText: fresnelText, zoneMessage: zoneMessage, legalNote: legalNote };
});
