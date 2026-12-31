/* Drawing and wiring for the charge planner on the "Day one, safety and keeping it flying" page.
   All maths and readout wording live in first-flights-and-safety.model.js (SafetyModel). */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, M = window.SafetyModel, fmt = window.FPV && FPV.fmt;
  if (!W || !M || !document.querySelector('#charge-planner')) return;

  /* Chargers and supplies: rated watts you can really draw, and current limits (0 = none).
     maxAmps limits the charger's total; perPortAmps limits each pack on a multi-port charger.
     Figures are examples from maker manuals (ISDT 608AC, ToolkitRC M7AC, SkyRC B6neo type, 1S whoop chargers). */
  var SOURCES = {
    ac50: { label: 'Charger with built-in mains supply, about 50 W', watts: 50, maxAmps: 0, perPortAmps: 0 },
    ac100: { label: 'Charger with built-in mains supply, about 100 W', watts: 100, maxAmps: 0, perPortAmps: 0 },
    pd80: { label: 'Small charger on USB-C power, about 80 W', watts: 80, maxAmps: 0, perPortAmps: 0 },
    dc200: { label: 'Charger on a separate 200 W power supply', watts: 200, maxAmps: 0, perPortAmps: 0 },
    whoop: { label: '1S whoop charger, 1.3 A per port (one pack per port)', watts: 30, maxAmps: 0, perPortAmps: 1.3, oneS: true }
  };
  /* Presets. The learner's own path first: Build B's 4S 850 mAh LiPo (default) and the Aquila20's 2S 1,100 mAh LiHV. */
  var PRESETS = {
    custom: null,
    buildb: { cells: '4', mAh: 850, packs: 1, c: 1, chem: 'lipo', pack: 'lipo', src: 'ac50', refill: 100 },
    aquila: { cells: '2', mAh: 1100, packs: 1, c: 1, chem: 'lihv', pack: 'lihv', src: 'pd80', refill: 100 },
    whoop: { cells: '1', mAh: 300, packs: 1, c: 1, chem: 'lihv', pack: 'lihv', src: 'whoop', refill: 100 },
    four: { cells: '4', mAh: 1500, packs: 1, c: 1, chem: 'lipo', pack: 'lipo', src: 'ac50', refill: 100 },
    six: { cells: '6', mAh: 1300, packs: 1, c: 1, chem: 'lipo', pack: 'lipo', src: 'ac50', refill: 100 },
    many: { cells: '6', mAh: 1300, packs: 4, c: 1, chem: 'lipo', pack: 'lipo', src: 'ac100', refill: 100 }
  };
  var D = PRESETS.buildb;

  var p = W.panel('#charge-planner');
  var preset = W.select(p.controls, { label: 'Start from an example', value: 'buildb', options: [
    ['custom', 'My own numbers'],
    ['buildb', 'Your first build: 4S 850 mAh'],
    ['aquila', 'Your whoop: Aquila20 2S 1100 mAh LiHV'],
    ['whoop', 'Tiny 1S whoop: 300 mAh LiHV'],
    ['four', '5-inch alternative: 4S 1500 mAh'],
    ['six', '5-inch alternative: 6S 1300 mAh'],
    ['many', 'Advanced: four 6S 1300 mAh packs at once']] });
  var pack = W.select(p.controls, { label: 'Pack is', value: D.pack, options: [['lipo', 'LiPo (full at 4.20 V per cell)'], ['lihv', 'LiHV (full at 4.35 V per cell)']] });
  var chem = W.select(p.controls, { label: 'Charger set to', value: D.chem, options: [['lipo', 'LiPo mode (4.20 V per cell)'], ['lihv', 'LiHV mode (4.35 V per cell)']] });
  var cells = W.select(p.controls, { label: 'Cells in series (S)', value: D.cells, options: [['1', '1S'], ['2', '2S'], ['3', '3S'], ['4', '4S'], ['5', '5S'], ['6', '6S']] });
  var mah = W.slider(p.controls, { label: 'Capacity of one pack', min: 100, max: 2200, step: 50, value: D.mAh, unit: 'mAh' });
  var packs = W.slider(p.controls, { label: 'Packs charged together', min: 1, max: 6, step: 1, value: D.packs, unit: 'packs' });
  var rate = W.slider(p.controls, { label: 'Charge rate you set', min: 0.5, max: 3, step: 0.1, value: D.c, unit: 'C' });
  var src = W.select(p.controls, { label: 'What powers the charger', value: D.src, options: Object.keys(SOURCES).map(function (k) { return [k, SOURCES[k].label]; }) });
  var refill = W.slider(p.controls, { label: 'How empty the pack is', min: 20, max: 100, step: 5, value: D.refill, unit: '% to refill' });

  var oNeed = W.output(p.outputs, { label: 'Power you asked for', unit: 'W' });
  var oAmps = W.output(p.outputs, { label: 'Current the charger really gives', unit: 'A' });
  var oC = W.output(p.outputs, { label: 'Real charge rate', unit: 'C' });
  var oMin = W.output(p.outputs, { label: 'Estimated charge time', unit: 'min', primary: true });
  var chart = W.chart(p.view, { type: 'line', title: 'Charge time against the C rate you set', height: 240,
    x: { label: 'Charge rate you set (C)' }, y: { label: 'minutes', min: 0 } });

  var applying = false;
  function apply(name) {
    var s = PRESETS[name];
    if (!s) return;
    applying = true;
    pack.set(s.pack); chem.set(s.chem); cells.set(s.cells); mah.set(s.mAh); packs.set(s.packs); rate.set(s.c); src.set(s.src); refill.set(s.refill);
    applying = false;
    update();
  }
  preset.on(function (v) { apply(v); });

  function values() {
    return { cells: cells.value, mAh: mah.value, packs: packs.value, c: rate.value, chem: chem.value,
      pack: pack.value, src: src.value, refill: refill.value };
  }
  function read(c) {
    var s = SOURCES[src.value];
    return { cells: Number(cells.value), mAh: mah.value, packs: packs.value, c: c, chem: chem.value,
      refill: refill.value / 100, sourceWatts: s.watts, maxAmps: s.maxAmps, perPortAmps: s.perPortAmps };
  }
  function update() {
    if (applying) return;
    /* Any change by hand turns the example label into "My own numbers" (the custom preset does not re-apply). */
    if (preset.value !== 'custom' && !M.matchesPreset(PRESETS[preset.value], values())) preset.set('custom');
    var r = M.plan(read(rate.value));
    var n = M.notes(r);
    var chemBad = M.chemistryWarning(pack.value, chem.value) === 'overcharge';
    var portBad = SOURCES[src.value].oneS && cells.value !== '1';
    var needNote = chemBad ? '4.35 V is too high for a plain LiPo: set the charger to LiPo'
      : portBad ? 'a 1S whoop charger cannot charge this pack'
      : 'at ' + fmt.num(rate.value, 1) + ' C and full voltage';
    oNeed.set(fmt.num(r.neededW, M.wattDecimals(r.neededW)), chemBad || portBad ? 'bad' : (r.limitedBy !== 'none' ? 'warn' : null), needNote);
    oAmps.set(fmt.num(r.actualA, r.actualA < 1 ? 2 : 1), null, n.amps);
    oC.set(fmt.num(r.effC, 2), r.effC > 1.05 ? 'warn' : null, n.c);
    oMin.set(r.minutes == null ? '–' : fmt.num(r.minutes, 0), null, 'about ' + fmt.num(r.minutesAt1C, 0) + ' min at a true 1C for this refill');
    var data = [];
    for (var c = 0.5; c <= 3.001; c += 0.25) {
      var m = M.plan(read(c)).minutes;
      if (m != null) data.push([Math.round(c * 100) / 100, Math.round(m * 10) / 10]);
    }
    chart.update([{ name: 'Charge time', data: data, markers: r.minutes == null ? [] : [[rate.value, Math.round(r.minutes * 10) / 10]] }]);
  }
  W.bind([pack, chem, cells, mah, packs, rate, src, refill], update);
})();
