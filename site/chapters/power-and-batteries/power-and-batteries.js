/* Drawing and wiring for the flight-time calculator on the "Power and batteries" page.
   All maths, the worked examples and the slider ranges live in power-and-batteries.model.js
   (PowerModel). */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, M = window.PowerModel, fmt = window.FPV && FPV.fmt;
  if (!W || !M || !document.querySelector('#flight-calc')) return;

  var P = M.PRESETS, R = M.RANGES;
  var p = W.panel('#flight-calc');
  var preset = W.select(p.controls, { label: 'Start from an example', value: 'free', options: [
    ['custom', 'My own numbers'],
    ['tinywhoop', P.tinywhoop.label],
    ['aquila', P.aquila.label],
    ['cine', P.cine.label],
    ['free', P.free.label],
    ['liion', P.liion.label]] });
  var chem = W.select(p.controls, { label: 'Battery type', value: 'lipo', options: [['lipo', 'LiPo'], ['lihv', 'LiHV'], ['liion', 'Li-ion']] });
  var cells = W.select(p.controls, { label: 'Cells in series (S)', value: '6', options: [['1', '1S'], ['2', '2S'], ['3', '3S'], ['4', '4S'], ['5', '5S'], ['6', '6S']] });
  var mah = W.slider(p.controls, { label: 'Capacity', min: R.mAh.min, max: R.mAh.max, step: R.mAh.step, value: 1100, unit: 'mAh' });
  var amps = W.slider(p.controls, { label: 'Average current in flight', min: R.amps.min, max: R.amps.max, step: R.amps.step, value: 15, unit: 'A' });
  var mass = W.slider(p.controls, { label: 'All-up weight with this pack', min: R.massG.min, max: R.massG.max, step: R.massG.step, value: 650, unit: 'g' });

  // Two rarely changed settings sit behind a closed "More settings" expander, to keep the
  // control list short on a phone.
  var more = document.createElement('details');
  more.className = 'deeper';
  more.innerHTML = '<summary><span class="deeper__kind">More settings</span> Pack health and resistance</summary>';
  var moreBody = document.createElement('div');
  moreBody.className = 'deeper__body';
  more.appendChild(moreBody);
  p.controls.appendChild(more);
  var health = W.slider(moreBody, { label: 'Pack health (capacity you really get)', min: R.health.min, max: R.health.max, step: R.health.step, value: 100, unit: '%' });
  var ir = W.slider(moreBody, { label: 'Resistance per cell', min: R.ir.min, max: R.ir.max, step: R.ir.step, value: 8, unit: 'mΩ' });

  var oWh = W.output(p.outputs, { label: 'Energy in the pack', unit: 'Wh' });
  var oW = W.output(p.outputs, { label: 'Average power', unit: 'W' });
  var oMin = W.output(p.outputs, { label: 'Estimated flight time', unit: 'min', primary: true });
  var oSag = W.output(p.outputs, { label: 'Voltage dip per cell at that current', unit: 'V' });
  var chart = W.chart(p.view, { type: 'line', title: 'Flight time if you change only the pack size', height: 240,
    x: { label: 'Pack capacity (mAh)' }, y: { label: 'minutes', min: 0 } });
  // A plain-language summary of the chart for screen readers (the chart's own summary has no units).
  var summary = document.createElement('p');
  summary.className = 'visually-hidden';
  summary.id = 'flight-calc-summary';
  p.view.appendChild(summary);
  chart.el.setAttribute('aria-describedby', summary.id);

  var applying = false;
  function apply(name) {
    var s = P[name];
    if (!s) return;
    applying = true;
    chem.set(s.chem); cells.set(String(s.cells)); mah.set(s.mAh); amps.set(s.amps); mass.set(s.massG); health.set(s.health);
    applying = false;
    update();
  }
  preset.on(function (v) { if (!applying) apply(v); });

  function read() {
    return { chem: chem.value, cells: Number(cells.value), mAh: mah.value, amps: amps.value,
      massG: mass.value, health: health.value / 100, irMilliohm: ir.value };
  }
  function update() {
    if (applying) return;
    var inp = read(), r = M.estimate(inp), c = r.chem;
    oWh.set(fmt.num(r.wh, 1), null, 'at ' + fmt.num(c.vNom, 1) + ' V per cell, as advertised');
    oW.set(fmt.num(r.watts, 0), null, fmt.num(inp.amps, 1) + ' A × ' + fmt.num(r.volts, 1) + ' V');
    var minNote = 'plan to use ' + Math.round(c.usable * 100) + '% of ' + fmt.num(r.whUse / c.usable, 1) + ' Wh';
    var minLevel = r.minutes < 3 ? 'warn' : null;
    if (r.massInconsistent) {
      minLevel = 'warn';
      minNote = 'the weight is below the pack’s own weight (about ' + fmt.num(Math.ceil(r.packMassG), 0) + ' g): raise it';
    }
    oMin.set(fmt.num(r.minutes, 1), minLevel, minNote);
    var full = 'a full pack reads about ' + fmt.num(r.fullLoadedCell, 2) + ' V per cell under this load';
    var sagNote = r.sagLevel === 'bad'
      ? full + ', already below the ' + fmt.num(c.vLand, 1) + ' V landing voltage: this pack cannot supply this current'
      : r.sagLevel === 'warn'
        ? full + '; a half-used pack will sag below ' + fmt.num(c.vLand, 1) + ' V and trip the alarm early'
        : full;
    oSag.set(fmt.num(r.dip, 2), r.sagLevel, sagNote);
    var rows = M.capacityCurve(inp, M.curveCapacities(inp.mAh));
    chart.update([
      { name: 'Ignoring weight', dashed: true, data: rows.map(function (x) { return [x.mAh, x.flat]; }) },
      { name: 'With weight', data: rows.map(function (x) { return [x.mAh, x.withWeight]; }), markers: [[inp.mAh, r.minutes]] }
    ]);
    var last = rows[rows.length - 1];
    summary.textContent = 'Your pack, ' + fmt.num(inp.mAh, 0) + ' mAh: about ' + fmt.num(r.minutes, 1) + ' minutes. A ' +
      fmt.num(last.mAh, 0) + ' mAh pack: about ' + fmt.num(last.withWeight, 1) + ' minutes with its extra weight, or ' +
      fmt.num(last.flat, 1) + ' minutes if weight did not matter.';
  }
  [chem, cells, mah, amps, mass, health, ir].forEach(function (ctl) {
    ctl.on(function () {
      if (applying) return;
      if (preset.value !== 'custom') { applying = true; preset.set('custom'); applying = false; }
      update();
    });
  });
  apply('free');
})();
