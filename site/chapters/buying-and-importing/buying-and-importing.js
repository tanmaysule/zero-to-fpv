/* Drawing and wiring for the "Border check" interactive. All rules live in buying-and-importing.model.js
   (BuyModel). Nothing here is hover-only. */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, M = window.BuyModel, fmt = window.FPV && FPV.fmt;
  if (!W || !M || !document.querySelector('#border-check')) return;

  var p = W.panel('#border-check');
  var route = W.select(p.controls, { label: 'How does it travel?', value: 'parcel', options: [
    ['parcel', 'Parcel from a foreign store (courier or post)'],
    ['baggage', 'In a friend’s baggage']] });
  var status = W.select(p.controls, { label: 'Your friend is (baggage only)', value: 'resident', options: [
    ['resident', 'Indian resident, NRI or OCI holder'],
    ['tourist', 'Foreign tourist']] });

  var toggles = M.ITEMS.map(function (it) {
    return W.toggle(p.controls, { label: it.label + ' · ' + fmt.inr(it.value), value: it.id === 'frame' || it.id === 'radio' });
  });

  var oTotal = W.output(p.outputs, { label: 'Value of the cart (Indian shop prices)' });
  var oAllow = W.output(p.outputs, { label: 'Free baggage allowance' });
  var oDuty = W.output(p.outputs, { label: 'Duty you would pay', primary: true });

  /* The verdict is the main result, so it is announced too (role="status" is polite by default). */
  var box = document.createElement('div');
  box.className = 'callout callout--note';
  box.setAttribute('role', 'status');
  box.setAttribute('aria-live', 'polite');
  var title = document.createElement('p'); title.className = 'callout__title';
  var body = document.createElement('div');
  box.appendChild(title); box.appendChild(body);
  p.view.appendChild(box);

  var CLASS = { empty: 'note', ok: 'tip', check: 'warning', risky: 'warning', stop: 'safety' };
  var TITLE = { empty: 'Result', ok: 'Green: components', check: 'Amber: check first', risky: 'Amber: kit risk', stop: 'Red: prohibited' };
  var KIT_NOTE = ' Duty is the smaller worry: a kit may be treated as a prohibited drone.';

  function add(tag, text) {
    var n = document.createElement(tag); n.textContent = text; body.appendChild(n); return n;
  }

  W.bind([route, status].concat(toggles), function (v) {
    var cart = {};
    M.ITEMS.forEach(function (it, i) { cart[it.id] = v[i + 2]; });
    var r = M.evaluate(cart, v[0], v[1]);
    status.input.disabled = r.route !== 'baggage';

    box.className = 'callout callout--' + CLASS[r.level];
    title.textContent = TITLE[r.level];
    body.textContent = '';
    add('p', r.headline).style.fontWeight = '600';
    r.reasons.forEach(function (t) { add('p', t); });
    if (r.notes.length) {
      var ul = add('ul', '');
      r.notes.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    }

    oTotal.set(r.total ? fmt.inr(r.total) : '–', null, 'Customs uses the invoice value, so this is an estimate.');
    var kitNote = r.level === 'risky' ? KIT_NOTE : '';
    if (r.route === 'baggage') {
      oAllow.set(fmt.inr(r.allowance || 0), null, 'Per person, and shared with everything else your friend brings. It cannot be pooled.');
    } else {
      oAllow.set('None for parcels', null, 'The baggage allowance does not apply to courier or post.');
    }
    if (r.level === 'stop') {
      oDuty.set('No price', 'bad', 'Prohibited goods have no duty option.');
    } else if (r.duty == null) {
      oDuty.set('–', null, '');
    } else if (r.route === 'baggage') {
      oDuty.set(fmt.inr(r.duty), r.duty ? 'warn' : 'good',
        (r.duty ? M.pct(M.DUTY_RATE) + ' of ' + fmt.inr(r.excess) + ' above the allowance.' : 'Within the allowance.') + kitNote);
    } else {
      oDuty.set(fmt.inr(r.duty), 'warn', 'About ' + M.pct(M.PARCEL_RATE) + ' of the value; shipping adds to it.' + kitNote);
    }
  });
})();
