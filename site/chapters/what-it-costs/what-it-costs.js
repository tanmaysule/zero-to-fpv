/* Drawing and wiring for the landed-cost explorer on the "What it costs in ₹" page.
   All maths, the examples and the verdict rule live in what-it-costs.model.js (CostModel). */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, M = window.CostModel, fmt = window.FPV && FPV.fmt;
  if (!W || !M || !fmt || !document.querySelector('#landed-calc')) return;

  var ITEMS = M.ITEMS;

  var p = W.panel('#landed-calc');
  var item = W.select(p.controls, { label: 'Start from an example', value: 'pocket',
    options: M.ORDER.map(function (k) { return [k, ITEMS[k].label]; }) });
  var price = W.slider(p.controls, { label: 'Price abroad (US$)', min: 5, max: 700, step: 0.01, value: ITEMS.pocket.usd, unit: 'US$' });
  var ship = W.slider(p.controls, { label: 'Shipping the seller charges (US$)', min: 0, max: 60, step: 1, value: 0, unit: 'US$' });
  var india = W.slider(p.controls, { label: 'Price in an Indian shop', min: 500, max: 60000, step: 1, value: ITEMS.pocket.india, unit: '₹',
    format: function (v) { return fmt.num(v); } });
  var channel = W.select(p.controls, { label: 'How it arrives', value: 'post',
    options: [['post', 'India Post (no courier fee)'], ['courier', 'DHL-style courier (₹1,100 minimum fee)']] });
  var card = W.select(p.controls, { label: 'Your card’s forex fee', value: '0.035',
    options: [['0.035', 'Standard card: 3.5% + GST'], ['0.02', 'Premium card: about 2% + GST'], ['0', 'No forex fee']] });
  var fx = W.slider(p.controls, { label: 'Exchange rate (₹ per US$; 92.9 on 27 Nov 2026)', min: 80, max: 105, step: 0.1,
    value: Math.round(M.RATES.fx * 10) / 10, unit: '₹' });

  var oLanded = W.output(p.outputs, { label: 'Landed cost of importing', primary: true });
  var oIndia = W.output(p.outputs, { label: 'Indian shop price' });
  var oVerdict = W.output(p.outputs, { label: 'Which is cheaper' });
  var oMult = W.output(p.outputs, { label: 'Landed cost ÷ foreign price' });
  var holder = document.createElement('div');
  p.view.appendChild(holder);
  var warn = document.createElement('p');
  warn.className = 'widget__note';
  p.view.appendChild(warn);

  function seg(x, w, cls) { return '<rect x="' + x.toFixed(1) + '" y="34" width="' + Math.max(w, 0).toFixed(1) + '" height="34" class="' + cls + '"/>'; }

  function draw(r, indiaPrice) {
    var parts = [
      ['Goods', r.goods, 'f-air'],
      ['Shipping', r.shipping, 'f-ground'],
      ['Card fee + GST', r.cardFee, 'f-warn'],
      ['Customs duty + IGST', r.duty, 'f-bad'],
      ['Courier fee', r.handling, 'f-signal']
    ].filter(function (s) { return s[1] > 0.5; });
    var max = Math.max(r.total, indiaPrice) * 1.04, left = 10, width = 380;
    var sx = function (v) { return left + (v / max) * width; };
    var out = '<svg viewBox="0 0 400 ' + (130 + parts.length * 22) + '" role="img" aria-labelledby="landed-svg-t landed-svg-d">' +
      '<title id="landed-svg-t">Where your rupees go when you import</title>' +
      '<desc id="landed-svg-d">A bar split into goods, shipping, card fee, customs duty and courier fee, with a line showing the Indian shop price. Landed cost ' + fmt.inr(r.total) + ', Indian shop price ' + fmt.inr(indiaPrice) + '.</desc>';
    var x = left;
    parts.forEach(function (s) { var w = (s[1] / max) * width; out += seg(x, w, s[2]); x += w; });
    out += '<rect x="' + left + '" y="34" width="' + (x - left).toFixed(1) + '" height="34" class="f-none s-ink w-1"/>';
    var ix = sx(indiaPrice);
    out += '<path d="M' + ix.toFixed(1) + ' 24 V 78" class="s-accent w-3"/>';
    var anchor = ix > 250 ? 'end' : 'start', tx = ix > 250 ? ix - 5 : ix + 5;
    out += '<text x="' + tx.toFixed(1) + '" y="18" text-anchor="' + anchor + '" class="t-accent t-small t-bold">Indian shelf price ' + fmt.inr(indiaPrice) + '</text>';
    out += '<text x="' + left + '" y="98" class="t-small t-muted">Landed cost: ' + fmt.inr(r.total) + '</text>';
    parts.forEach(function (s, i) {
      var y = 118 + i * 22;
      out += '<rect x="' + left + '" y="' + (y - 11) + '" width="12" height="12" rx="2" class="' + s[2] + '"/>' +
        '<text x="' + (left + 20) + '" y="' + y + '" class="t-small">' + s[0] + '</text>' +
        '<text x="' + (left + width) + '" y="' + y + '" text-anchor="end" class="t-small t-bold">' + fmt.inr(s[1]) + '</text>';
    });
    return out + '</svg>';
  }

  /* The kind of the example the reader last picked. Editing a price afterwards flips the select to
     "My own numbers" but keeps the kind, so a drone or battery warning does not silently disappear.
     Only picking "My own numbers" yourself clears it. */
  var kindNow = ITEMS.pocket.kind;
  var applying = false;
  item.on(function (v) {
    if (applying) return;
    var it = ITEMS[v];
    if (!it) return;
    if (it.usd == null) { kindNow = 'plain'; return; }
    kindNow = it.kind;
    applying = true;
    price.set(it.usd); india.set(it.india); ship.set(0);
    applying = false;
  });
  [price, india].forEach(function (c) {
    c.on(function () { if (!applying && item.value !== 'custom') { applying = true; item.set('custom'); applying = false; } });
  });

  var NOTES = {
    plain: 'Assumes 10% duty + 1% surcharge + 18% IGST on goods plus shipping (insurance ignored; some drone parts may be taxed at 5%). Not counted: waiting 12–30 days by standard post, no Indian warranty, any return.',
    drone: 'Stop: complete drones, whoops included, may not be imported at any weight, and there is no exemption for individuals. The sum is shown only to teach the idea.',
    battery: 'Stop: makers such as BetaFPV and RadioMaster won’t post LiPos to India. Buy LiPos in India whatever this sum says.'
  };

  W.bind([price, ship, india, channel, card, fx, item], function (v) {
    var r = M.landed({ priceUsd: v[0], shippingUsd: v[1], channel: v[3], cardFee: Number(v[4]), fx: v[5] });
    var d = M.verdict(v[2], r.total, kindNow);
    oLanded.set(fmt.inr(r.total));
    oIndia.set(fmt.inr(v[2]));
    if (d.code === 'stop-drone') oVerdict.set('Do not import this', 'bad', 'complete drones are import-prohibited');
    else if (d.code === 'stop-battery') oVerdict.set('Do not import this', 'bad', 'makers won’t post LiPos to India');
    else if (d.code === 'equal') oVerdict.set('About equal', null, 'within 3%, so buy in India for the warranty');
    else if (d.code === 'import') oVerdict.set('Importing, by ' + fmt.inr(d.saving), d.level,
      d.level === 'warn' ? 'a thin win: waiting and returns can wipe it out' : 'before waiting and any returns');
    else oVerdict.set('India, by ' + fmt.inr(-d.saving), 'good', 'and you keep the warranty');
    oMult.set(fmt.num(r.multiple, 2) + '×', null, (v[1] > 0 || r.handling > 0) ? 'above the floor: shipping or courier fee included' : 'the floor for this card, before shipping');
    holder.innerHTML = draw(r, v[2]);
    warn.textContent = NOTES[kindNow] || NOTES.plain;
  });
})();
