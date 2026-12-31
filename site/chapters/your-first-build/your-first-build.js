/* Drawing and wiring for the "Your first build" planner. The maths is in your-first-build.model.js. */
(function () {
  if (!window.FPV || !FPV.widgets || !window.BuildPlanModel || !document.getElementById('build-planner')) return;
  var W = FPV.widgets, M = window.BuildPlanModel;

  var p = W.panel('#build-planner');
  var buildOpts = Object.keys(M.BUILDS).map(function (k) { return [k, M.BUILDS[k].name]; });
  var srcOpts = Object.keys(M.SOURCING).map(function (k) { return [k, M.SOURCING[k].name]; });
  var build = W.select(p.controls, { label: 'What you build', options: buildOpts, value: M.DEFAULT_BUILD });
  var src = W.select(p.controls, { label: 'Where the parts come from', options: srcOpts, value: 'india' });
  var hpw = W.slider(p.controls, { label: 'Hours you can spare each week', min: 3, max: 20, step: 1, value: M.DEFAULT_HPW, unit: 'h' });
  var practised = W.toggle(p.controls, { label: 'I have already practised soldering', value: false });
  var debug = W.toggle(p.controls, { label: 'Include the debugging tail (0 to 10 h)', value: false });
  var replace = W.toggle(p.controls, { label: 'One part turns out faulty and is replaced', value: false });

  var hoursOut = W.output(p.outputs, { label: 'Hours at the bench', unit: 'h', primary: true });
  var weeksOut = W.output(p.outputs, { label: 'Calendar time to a finished, tested quad', unit: 'weeks', primary: true });
  var practiceOut = W.output(p.outputs, { label: 'Soldering practice first', unit: 'h' });

  var chart = W.chart(p.view, { type: 'bar', title: 'Where the weeks go (longest case)', height: 230, y: { label: 'weeks', min: 0 } });

  W.bind([build, src, hpw, practised, debug, replace], function (v) {
    var plan = M.plan({ build: v[0], sourcing: v[1], hoursPerWeek: v[2], practised: v[3], debug: v[4], replace: v[5] });
    hoursOut.set(M.range(plan.hours), null, 'assembly, setup and bench tests; practice is separate');
    var wk = [M.half(plan.weeks.total[0]), M.half(plan.weeks.total[1])];
    var verdict = M.verdict(plan);
    weeksOut.set(M.range(wk, true), verdict.level, verdict.note);
    var pr = plan.practiceHours;
    practiceOut.set(pr[1] === 0 ? '0' : M.range(pr), null, pr[1] === 0 ? 'nothing to solder, or you have practised' : 'done while the parts are on their way');
    var w = plan.weeks;
    var bars = [
      ['Parts arrive', M.half(w.wait[1]), { series: 1 }],
      ['Customs', M.half(w.customs[1]), { series: 2 }],
      ['Bench work', M.half(w.bench[1]), { series: 3 }],
      ['Small fixes', M.half(w.fix[1]), { series: 4 }],
      ['Replacement', M.half(w.replace[1]), { series: 1 }]
    ].filter(function (b) { return b[1] > 0; });
    chart.update([{ data: bars }]);
  });
})();
