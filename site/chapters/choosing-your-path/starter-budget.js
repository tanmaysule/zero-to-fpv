/* Drawing and wiring for the "Your starting budget" interactive. Maths lives in starter-budget.model.js. */
(function () {
  var root = document.getElementById('budget-widget');
  if (!root || !window.FPV || !FPV.widgets || !FPV.budgetModel) return;
  var W = FPV.widgets, fmt = FPV.fmt, M = FPV.budgetModel;
  var START = M.DEFAULT_BUILD;

  var p = W.panel('#budget-widget');
  var build = W.select(p.controls, { label: 'Which build', value: START,
    options: [['sub250-analog', 'Build B: sub-250 analog (your first)'], ['sub250-digital', 'Build A: sub-250 digital, DJI O4 Pro'],
              ['5in-analog', '5-inch analog (the alternative)'], ['5in-digital', '5-inch digital, DJI (the alternative)']] });
  var whoop = W.select(p.controls, { label: 'Whoop step before the build', value: 'kit',
    options: [['kit', 'Aquila20 FPV Kit'], ['kitspares', 'Aquila20 kit and spare battery pair'], ['none', 'Skip the whoop']] });
  var gog = W.select(p.controls, { label: 'Goggles', value: M.defaultGoggles(START, 'kit'),
    options: Object.keys(M.GOGGLES).map(function (k) { return [k, M.GOGGLES[k].name]; }) });
  var bat = W.slider(p.controls, { label: 'Flight batteries for the build', min: 1, max: 6, step: 1,
    value: M.BUILDS[START].baseBatteries, unit: '' });
  var radio = W.select(p.controls, { label: 'Radio price (two Indian listings)', value: 'cheap',
    options: [['cheap', 'Pocket at the cheaper listing'], ['dear', 'Pocket at the dearer listing']] });
  var chg = W.select(p.controls, { label: 'Charger', value: 'b6',
    options: [['b6', 'SkyRC B6AC Neo (plugs into the wall)'], ['hota', 'HOTA T6 (power supply not priced)']] });
  var tools = W.select(p.controls, { label: 'Tool kit', value: 'rec',
    options: [['min', 'Bare minimum'], ['rec', 'Recommended']] });
  var extra = W.toggle(p.controls, { label: 'Add a LiPo bag and small extras', value: true });

  var total = W.output(p.outputs, { label: 'Everything you need to start', unit: '', primary: true });
  var lakh = W.output(p.outputs, { label: 'In lakh', unit: '' });
  var cls = W.output(p.outputs, { label: 'Weight with battery', unit: 'g' });
  var fit = W.output(p.outputs, { label: 'Goggles match the camera?', unit: '' });
  var chart = W.chart(p.view, { type: 'bar', title: 'Where the money goes (₹)', height: 260, y: { label: '₹', min: 0 } });

  var lastBuild = START;
  W.bind([build, whoop, gog, bat, radio, chg, tools, extra], function (v) {
    if (v[0] !== lastBuild) {                       // a new build: reset goggles and battery count to its defaults
      lastBuild = v[0];
      gog.set(M.defaultGoggles(v[0], v[1]));
      bat.set(M.BUILDS[v[0]].baseBatteries);
      return;
    }
    var r = M.budget({ build: v[0], whoop: v[1], goggles: v[2], batteries: v[3], radio: v[4], charger: v[5], tools: v[6], extras: v[7] });
    var note = 'up-front only: budget extra for propellers and crash spares. Indian shop prices, 15–27 Nov 2026';
    var level = null;
    if (r.mismatch) { level = 'bad'; note = 'this will not work: these goggles cannot show this camera’s video'; }
    else if (r.noKit) { level = 'warn'; note = 'VR04 goggles come only in the Aquila20 kit: add the whoop step or pick EV800'; }
    total.set(fmt.inr(r.total), level, note);
    lakh.set(r.total >= 1e5 ? fmt.inrShort(r.total) : 'under ₹1 lakh');
    cls.set(fmt.num(r.auwG), r.isNano ? 'good' : 'warn',
      (r.isNano ? 'nano class (250 g or less), ' : 'micro class: over 250 g, so more rules apply; ') + r.packNote);
    fit.set(r.mismatch ? 'No' : 'Yes', r.mismatch ? 'bad' : 'good',
      r.mismatch ? 'DJI goggles cannot show an analog camera, and analog goggles cannot show DJI video' : 'camera and goggles speak the same video language');
    chart.update([{ data: r.items.map(function (it, i) { return [it[0], it[1], { series: 1 + (i % 4) }]; }) }]);
  });
})();
