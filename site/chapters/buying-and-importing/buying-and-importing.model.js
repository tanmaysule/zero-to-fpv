/* Pure model for the "Border check" interactive on the "Buying in India, importing, and what a friend
   can bring" page. No DOM here: the drawing code is in buying-and-importing.js. Works in the browser
   (window.BuyModel) and in node (require).
   Rules (guardians/canonical-facts-v2.md CF-16 to CF-24, CF-43, confirmed 27 Nov 2026):
   - complete drone (CBU, any weight): Prohibited import (DGFT Notification 54/2015-20), CF-20;
   - components: "Free" to import; a full matched set (frame + motors + flight controller/ESC) in one
     consignment may be treated as a knocked-down drone (General Interpretative Rule 2(a)): our reading,
     not a published threshold, CF-21;
   - baggage: free allowance Rs 75,000 (resident, NRI, OCI) or Rs 25,000 (foreign tourist), 35% on the
     excess, CF-23;
   - courier or post: no allowance; about 30.98% from the first rupee, CF-24;
   - radio gear: lawful to own without a licence only on licence-free bands (2.4 GHz control, 5.8 GHz
     video at 25 mW), CF-16, CF-17, CF-19;
   - airport security allows two spare batteries per person, in the cabin, CF-43.
   The output is a teaching estimate, not legal advice. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BuyModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Items a beginner might put in a cart. value = illustrative Indian shop price in rupees, used as a
     stand-in for the invoice value. Parts are the 5-inch alternative build (reference-builds-2026,
     snapshot 15 Nov 2026; VTX and camera, and goggles, re-read 27 Nov 2026). The complete drone is an
     85 mm BNF whoop listed in India at Rs 19,999 (27 Nov 2026). */
  var ITEMS = [
    { id: 'complete', label: 'Complete drone, e.g. a BNF whoop', value: 19999, kind: 'aircraft' },
    { id: 'frame', label: 'Frame', value: 3999, kind: 'part' },
    { id: 'motors', label: 'Four motors', value: 6300, kind: 'part' },
    { id: 'stack', label: 'Flight controller + ESC stack', value: 7499, kind: 'part' },
    { id: 'props', label: 'Propellers', value: 285, kind: 'part' },
    { id: 'vtx', label: 'Camera + 5.8 GHz video transmitter', value: 5402, kind: 'radio' },
    { id: 'rx', label: 'ELRS receiver (2.4 GHz)', value: 1399, kind: 'radio' },
    { id: 'radio', label: 'Radio (2.4 GHz transmitter)', value: 7504, kind: 'radio' },
    { id: 'goggles', label: 'Analog goggles', value: 11099, kind: 'radio' },
    { id: 'battery', label: '6S 1200 mAh LiPo pack', value: 3999, kind: 'battery' }
  ];

  var ALLOWANCE = { resident: 75000, tourist: 25000 };
  var DUTY_RATE = 0.35;        /* baggage, on the excess over the allowance (CF-23) */
  var PARCEL_RATE = 0.3098;    /* courier or post, on the whole value (CF-24) */
  var BATTERY_WH = 1.2 * 22.2; /* 1200 mAh x 6 cells x 3.7 V */

  function itemById(id) {
    for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i];
    return null;
  }

  function pct(rate) { return Math.round(rate * 100) + '%'; }

  /* Watt-hours: (mAh / 1000) x cells x volts per cell. */
  function packWh(mAh, cells, vCell) { return (mAh / 1000) * cells * (vCell || 3.7); }

  /* Duty on baggage: 35% of whatever is above the unused allowance. */
  function baggageDuty(totalValue, allowance) {
    var excess = Math.max(0, totalValue - allowance);
    return { excess: excess, duty: Math.round(excess * DUTY_RATE) };
  }

  /* Duty on a personal parcel: about 31% of the value, from the first rupee (shipping adds to the value). */
  function parcelDuty(totalValue) { return Math.round(Math.max(0, totalValue) * PARCEL_RATE); }

  function hasAll(set, ids) {
    for (var i = 0; i < ids.length; i++) if (!set[ids[i]]) return false;
    return true;
  }

  /* cart: {complete: true, frame: false, ...}; route: 'parcel' | 'baggage'; status: 'resident' | 'tourist'.
     Returns {level: 'empty'|'ok'|'check'|'risky'|'stop', headline, reasons[], notes[], total, allowance,
     excess, duty, route}. 'check' = allowed in principle but practically blocked (a LiPo by parcel). */
  function evaluate(cart, route, status) {
    cart = cart || {};
    var total = 0, count = 0, i;
    for (i = 0; i < ITEMS.length; i++) {
      if (cart[ITEMS[i].id]) { total += ITEMS[i].value; count++; }
    }
    var baggage = route === 'baggage';
    var out = { level: 'empty', headline: 'Tick some items to see what happens.', reasons: [], notes: [],
      total: total, allowance: null, excess: null, duty: null, route: baggage ? 'baggage' : 'parcel' };
    if (!count) return out;

    if (baggage) out.allowance = ALLOWANCE[status === 'tourist' ? 'tourist' : 'resident'];

    var kit = hasAll(cart, ['frame', 'motors', 'stack']);
    var radioKind = !!(cart.vtx || cart.rx || cart.radio || cart.goggles);

    if (cart.complete) {
      out.level = 'stop';
      out.headline = 'Stop: a complete drone cannot be imported by a private person.';
      out.reasons.push('Complete drones of any weight are a Prohibited import (DGFT, 9 Feb 2022). There is no hobby, baggage or under-250 g exception.');
      out.reasons.push(baggage
        ? 'No allowance or declaration changes this. Declared at the Red Channel, the best case is a detention receipt and taking it back out; the risk falls on your friend.'
        : 'A parcel can be seized and confiscated, with a penalty up to the drone\'s value or ₹5,000, whichever is greater.');
      out.reasons.push('Buy a ready-made drone from an Indian shop instead, or build one from parts.');
    } else if (kit) {
      out.level = 'risky';
      out.headline = 'Risky: this looks like a drone in kit form.';
      out.reasons.push('A frame, four motors and a flight controller/ESC stack in one consignment can be treated as a knocked-down drone, and that is also Prohibited. No published rule says exactly where the line is.');
      out.reasons.push('Safer: buy the frame, motors and stack from Indian shops and import only the extras that India lacks.');
    } else if (cart.battery && !baggage) {
      out.level = 'check';
      out.headline = 'Allowed in principle, but check the extras below.';
      out.reasons.push('Components are "Free" to import, but in practice a LiPo will rarely reach you by parcel.');
    } else {
      out.level = 'ok';
      out.headline = (cart.battery || radioKind)
        ? 'Components are allowed in principle. Read the notes below.'
        : 'Lawful in principle: these are components.';
      out.reasons.push('Components are "Free" to import. Duty and the carrier\'s own rules still apply.');
    }

    if (cart.battery) {
      out.notes.push(baggage
        ? 'The pack holds about ' + BATTERY_WH.toFixed(1) + ' Wh. Spare batteries travel in the cabin with terminals covered; Indian airport security allows two per person. Easier still: buy LiPos in India.'
        : 'Makers such as BetaFPV and RadioMaster won\'t post LiPos to India, and air rules for loose packs are strict. Buy LiPos in India.');
    }
    if (radioKind) {
      out.notes.push('Radios, video transmitters and goggles are lawful to own without a licence only on licence-free bands: 2.4 GHz for the radio, 5.8 GHz for video (at 25 mW). Avoid 915 MHz-only radios and 1.3 GHz video.');
    }
    if (out.level === 'stop') {
      out.notes.push('Duty is not the issue here, so none is shown.');
    } else if (baggage) {
      var d = baggageDuty(total, out.allowance);
      out.excess = d.excess; out.duty = d.duty;
    } else {
      out.duty = parcelDuty(total);
      out.notes.push('By courier or post there is no allowance: duty is about ' + pct(PARCEL_RATE) + ' from the first rupee, paid before delivery, and the name on the parcel must match your ID.');
    }
    return out;
  }

  return { ITEMS: ITEMS, ALLOWANCE: ALLOWANCE, DUTY_RATE: DUTY_RATE, PARCEL_RATE: PARCEL_RATE,
    BATTERY_WH: BATTERY_WH, itemById: itemById, pct: pct, packWh: packWh, baggageDuty: baggageDuty,
    parcelDuty: parcelDuty, evaluate: evaluate };
});
