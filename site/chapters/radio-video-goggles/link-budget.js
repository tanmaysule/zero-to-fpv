/* Drawing and wiring for the "Range, power and terrain" interactive. Maths, link table and wording rules
   live in link-budget.model.js (tested). */
(function () {
  var root = document.getElementById('range-widget');
  if (!root || !window.FPV || !FPV.widgets || !FPV.linkModel) return;
  var W = FPV.widgets, fmt = FPV.fmt, M = FPV.linkModel, LINKS = M.LINKS;

  var p = W.panel('#range-widget');
  // The three controls that teach the main lesson come first; the rest sit under "More settings".
  var link = W.select(p.controls, { label: 'Which link', value: 'elrs250',
    options: Object.keys(LINKS).map(function (k) { return [k, LINKS[k].name]; }) });
  var dist = W.slider(p.controls, { label: 'Distance to the drone', min: 100, max: 5000, step: 100, value: 1000, unit: 'm' });
  var ridge = W.slider(p.controls, { label: 'Ridge height above the line of sight (negative = below)', min: -20, max: 30, step: 1, value: -20, unit: 'm',
    hint: 'The ridge always sits halfway between you and the drone.' });

  var more = W.el('details', { class: 'deeper' });
  more.appendChild(W.el('summary', null, [W.el('span', { class: 'deeper__kind', text: 'More settings' }), 'power, antennas, body']));
  var moreBody = W.el('div', { class: 'deeper__body' });
  more.appendChild(moreBody);
  p.controls.appendChild(more);
  var power = W.select(moreBody, { label: 'Transmitter power', value: '100',
    options: [['25', '25 mW'], ['100', '100 mW'], ['250', '250 mW'], ['500', '500 mW'], ['1000', '1,000 mW']],
    hint: 'Changing the link resets this to that link’s usual power.' });
  var gain = W.slider(moreBody, { label: 'Antenna gain, both ends added', min: 0, max: 12, step: 1, value: 4, unit: 'dB' });
  var pol = W.select(moreBody, { label: 'Antenna match', value: 'same',
    options: [['same', 'Matched'], ['lin', 'Linear vs circular (-3 dB)'], ['opp', 'Opposite-hand circular (-20 dB)']] });
  var body = W.toggle(moreBody, { label: 'Your body between you and the antenna (-' + M.BODY_DB + ' dB)', value: false });

  var out = W.output(p.outputs, { label: 'Signal at the receiver', unit: 'dBm', primary: true });
  var mar = W.output(p.outputs, { label: 'Margin above the limit', unit: 'dB' });
  var fz = W.output(p.outputs, { label: 'Ridge versus first Fresnel zone', unit: '' });
  var rng = W.output(p.outputs, { label: 'Open-field range at 10 dB margin', unit: '' });
  var law = W.output(p.outputs, { label: 'In India', unit: '' });
  var chart = W.chart(p.view, { type: 'line', title: 'Signal strength against distance', height: 320,
    x: { label: 'distance (km)', min: 0 }, y: { label: 'dBm', min: -130, max: -30 } });

  var lastLink = 'elrs250';
  var LEVEL = { green: 'good', amber: 'warn', red: 'bad', lost: 'bad' };
  W.bind([link, power, gain, pol, body, ridge, dist], function (v) {
    var key = v[0];
    if (key !== lastLink) {
      lastLink = key;
      var def = String(LINKS[key].power);
      if (power.value !== def) { power.set(def); return; }   // power.set re-runs this function
    }
    var L = LINKS[key], d = v[6];
    var q = { powerMw: Number(v[1]), fMHz: L.f, gainDb: v[2], extraLossDb: M.POLARISATION[v[3]] + (v[4] ? M.BODY_DB : 0), ridgeH: v[5] };
    var rx = M.receivedDbm(q, d), margin = rx - L.sens, z = M.zone(margin);
    out.set(fmt.num(rx, 0), LEVEL[z], M.zoneMessage(z, key));
    mar.set(fmt.num(M.marginShown(margin), 0), LEVEL[z]);
    var r1 = M.fresnelRadius(L.f, d / 2, d / 2), clear = -q.ridgeH / r1 * 100;
    var f = M.fresnelText(clear, q.ridgeH, M.knifeEdgeLoss(q.ridgeH, d / 2, d / 2, L.f));
    fz.set(f.text, f.level);
    var r = M.rangeText(M.freeSpaceRangeM({ powerMw: q.powerMw, fMHz: q.fMHz, gainDb: q.gainDb, extraLossDb: q.extraLossDb }, L.sens, 10));
    rng.set(r.text, null, r.note);
    var note = M.legalNote(key, q.powerMw);
    law.set(note ? 'Check the law' : 'Lawful setting', note ? 'warn' : 'good',
      note || (L.video ? '25 mW e.i.r.p. (antenna gain counts), on a safe channel' : '2.4 GHz control at 250 mW or less'));
    var pts = [], i;
    for (i = 1; i <= 50; i++) { var m = i * 100; pts.push([m / 1000, Math.min(-30, Math.max(-130, M.receivedDbm(q, m)))]); }
    chart.update([
      { name: 'Signal', data: pts, markers: [[d / 1000, Math.min(-30, Math.max(-130, rx))]] },
      { name: 'Start back', data: [[0.1, L.sens + 15], [5, L.sens + 15]], dashed: true },
      { name: 'Turn now', data: [[0.1, L.sens + 10], [5, L.sens + 10]], dashed: true },
      { name: 'Limit', data: [[0.1, L.sens], [5, L.sens]], dashed: true }
    ]);
  });
})();
