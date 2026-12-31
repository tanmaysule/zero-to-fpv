/* Pure model for the "What it costs in ₹" chapter. No DOM here: drawing is in what-it-costs.js.
   Works in the browser (window.CostModel) and in node (require).
   Rates and prices come from the india-prices-taxes-landed-cost dossier (read 15 Nov 2026) and the
   guide's canonical facts register v2 (27 Nov 2026). The results are ESTIMATES of a personal import by
   post or courier: the page says so.
   landed, floorMultiple, compare, verdict and ITEMS drive the landed-cost explorer. returnLoss, spareSets
   and sumRanges are not wired to the widget: they check the page's worked examples and budget sums in
   the tests. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CostModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Rates as of November 2026. Customs rates apply to personal imports by post or courier. */
  var RATES = {
    fx: 92.9139,        // ₹ per US$, FBIL reference rate, 27 Nov 2026 (₹94.1997 on 13 Nov 2026)
    bcd: 0.10,          // basic customs duty
    swsOfBcd: 0.10,     // social welfare surcharge: one tenth of the basic duty
    igst: 0.18,         // IGST on (value + duty + surcharge) since 22 Sep 2025
    gstOnFee: 0.18,     // GST charged on the card's forex fee
    dhlMin: 1100,       // DHL duty-processing fee: the higher of ₹1,100 or 2% of duty
    dhlPct: 0.02
  };

  /* The widget's examples. usd = foreign price; india = lowest Indian shelf price found (₹, GST incl.);
     kind drives the warning: 'drone' (import-prohibited), 'battery' (makers won't post), 'plain'.
     Pocket, O4 Pro and Aquila20 re-checked 27 Nov 2026; the rest are the 15 Nov snapshot. */
  var ITEMS = {
    pocket: { label: 'RadioMaster Pocket radio', usd: 71.5, india: 7504, kind: 'plain' },
    o4pro: { label: 'DJI O4 Air Unit Pro (US shop price)', usd: 289, india: 24750, kind: 'plain' },
    boxer: { label: 'RadioMaster Boxer radio', usd: 153.99, india: 20999, kind: 'plain' },
    frame: { label: 'TBS Source One V6 frame (5-inch)', usd: 47, india: 3999, kind: 'plain' },
    stack: { label: 'GEPRC Taker F405 60A stack', usd: 71.99, india: 7499, kind: 'plain' },
    motors: { label: 'BetaFPV 0702 whoop motor set', usd: 39.99, india: 5999, kind: 'plain' },
    aquila: { label: 'BetaFPV Aquila20 FPV Kit (complete drone)', usd: 258.99, india: 38849, kind: 'drone' },
    lipo: { label: 'Tattu R-Line 4S 850 mAh LiPo', usd: 31.49, india: 2299, kind: 'battery' },
    custom: { label: 'My own numbers', usd: null, india: null, kind: 'plain' }
  };
  var ORDER = ['pocket', 'o4pro', 'boxer', 'frame', 'stack', 'motors', 'aquila', 'lipo', 'custom'];

  /* A finite, non-negative number, or 0. */
  function amount(x) { return (typeof x === 'number' && isFinite(x) && x > 0) ? x : 0; }

  /* Customs duty as a share of the customs value (goods + shipping + insurance). 30.98% today. */
  function dutyShare(r) {
    r = r || RATES;
    var bcd = r.bcd, sws = bcd * r.swsOfBcd;
    return bcd + sws + r.igst * (1 + bcd + sws);
  }

  /* Landed cost of one personal import, in rupees.
     input: priceUsd, shippingUsd, fx, cardFee (0.035 = 3.5%), channel ('post' | 'courier') */
  function landed(input, rates) {
    var r = rates || RATES;
    var fx = (typeof input.fx === 'number' && isFinite(input.fx) && input.fx > 0) ? input.fx : r.fx;
    var price = amount(input.priceUsd);
    var ship = amount(input.shippingUsd);
    var card = (typeof input.cardFee === 'number' && isFinite(input.cardFee) && input.cardFee >= 0) ? input.cardFee : 0.035;
    var goods = price * fx;
    var shipping = ship * fx;
    var av = goods + shipping;                       // customs (CIF) value; insurance ignored
    var cardFee = av * card * (1 + r.gstOnFee);
    var bcd = av * r.bcd;
    var sws = bcd * r.swsOfBcd;
    var igst = (av + bcd + sws) * r.igst;
    var duty = bcd + sws + igst;
    var handling = 0;
    if (input.channel === 'courier' && av > 0) handling = Math.max(r.dhlMin, r.dhlPct * duty);
    var total = av + cardFee + duty + handling;
    return {
      goods: goods, shipping: shipping, cardFee: cardFee, bcd: bcd, sws: sws, igst: igst,
      duty: duty, handling: handling, total: total,
      multiple: goods > 0 ? total / goods : 0
    };
  }

  /* Minimum landed cost as a multiple of the foreign price, before shipping and courier fees. */
  function floorMultiple(cardFee, rates) {
    var r = rates || RATES;
    return 1 + (cardFee != null ? cardFee : 0.035) * (1 + r.gstOnFee) + dutyShare(r);
  }

  /* Compare an Indian shelf price with the landed cost. Positive saving means importing is cheaper. */
  function compare(indiaInr, landedInr) {
    var saving = indiaInr - landedInr;
    return { saving: saving, pct: indiaInr > 0 ? saving / indiaInr : 0, importWins: saving > 0 };
  }

  /* The widget's verdict. Complete drones and batteries stop whatever the sum says. Within 3% of the
     shelf price counts as equal (buy in India for the warranty). An import win under 10% is only a
     warning-level win, because waiting, returns and warranty are not counted. */
  var EQUAL_BAND = 0.03, THIN_WIN = 0.10;
  function verdict(indiaInr, landedInr, kind) {
    var c = compare(indiaInr, landedInr);
    var out = { saving: c.saving, pct: c.pct };
    if (kind === 'drone') { out.code = 'stop-drone'; out.level = 'bad'; return out; }
    if (kind === 'battery') { out.code = 'stop-battery'; out.level = 'bad'; return out; }
    if (Math.abs(c.saving) < indiaInr * EQUAL_BAND) { out.code = 'equal'; out.level = null; return out; }
    if (c.importWins) { out.code = 'import'; out.level = c.pct > THIN_WIN ? 'good' : 'warn'; return out; }
    out.code = 'india'; out.level = 'good'; return out;
  }

  /* Cost of returning an unused import: restocking, the card fee that is not refunded, and duty
     assumed unrecovered (dossier example E7). */
  function returnLoss(goodsInr, restock, cardFee, rates) {
    var r = rates || RATES;
    var restocking = goodsInr * (restock != null ? restock : 0.20);
    var fee = goodsInr * (cardFee != null ? cardFee : 0.035) * (1 + r.gstOnFee);
    var duty = goodsInr * dutyShare(r);
    return { restocking: restocking, cardFee: fee, duty: duty, total: restocking + fee + duty };
  }

  /* How many spare sets to hold: use rate per week × (lead time in weeks + 1 week margin). */
  function spareSets(usePerWeek, leadWeeks) {
    return Math.ceil(usePerWeek * (leadWeeks + 1));
  }

  /* Add up a list of {low, high} rupee ranges. */
  function sumRanges(items) {
    return items.reduce(function (a, it) { return { low: a.low + it.low, high: a.high + it.high }; }, { low: 0, high: 0 });
  }

  return { RATES: RATES, ITEMS: ITEMS, ORDER: ORDER, dutyShare: dutyShare, landed: landed,
    floorMultiple: floorMultiple, compare: compare, verdict: verdict, EQUAL_BAND: EQUAL_BAND, THIN_WIN: THIN_WIN,
    returnLoss: returnLoss, spareSets: spareSets, sumRanges: sumRanges };
});
