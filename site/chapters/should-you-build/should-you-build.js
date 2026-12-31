/* Drawing and wiring for the "Plan your build" planner. All maths lives in should-you-build.model.js (BuildModel). */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, M = window.BuildModel, fmt = window.FPV && FPV.fmt;
  if (!W || !M || !document.querySelector('#build-planner')) return;

  /* Labels are built from the model, so a price changes in one place only. */
  function about(n) { return 'about ' + fmt.inr(Math.round(n / 50) * 50); }
  function range(r) { return r[0] === r[1] ? fmt.inr(r[0]) : fmt.inr(r[0]) + ' to ' + fmt.inr(r[1]); }
  function hundreds(r) { return [Math.round(r[0] / 100) * 100, Math.round(r[1] / 100) * 100]; }

  var p = W.panel('#build-planner');
  var build = W.select(p.controls, { label: 'Which build?', value: 'sub250analog', options: Object.keys(M.BUILDS).map(function (k) { return [k, M.BUILDS[k].name]; }) });
  var have = W.toggle(p.controls, { label: 'I already have the whoop-stage radio, analog goggles and simulator', value: true,
    hint: 'Pocket radio, VR04 goggles from the Aquila20 kit, Liftoff. Turn off to price everything from scratch.' });
  var goggles = W.select(p.controls, { label: 'DJI goggles (digital builds only)', value: 'integra',
    options: Object.keys(M.DJI_GOGGLES).map(function (k) { var g = M.DJI_GOGGLES[k]; return [k, g.name + ', ' + range(g.price)]; }) });
  var gogglesHint = document.createElement('p');
  gogglesHint.className = 'ctl__hint';
  goggles.el.appendChild(gogglesHint);
  var tools = W.select(p.controls, { label: 'Tool kit', value: 'recommended', options: [
    ['bare', 'Bare minimum, ' + about(M.TOOLS.bare)], ['recommended', 'Recommended, ' + about(M.TOOLS.recommended)],
    ['portable', 'Portable-iron kit, ' + about(M.TOOLS.portable)]] });
  var sourcing = W.select(p.controls, { label: 'Where do the key parts come from?', value: 'india', options: [
    ['india', 'All from Indian shops, in stock'], ['express', 'Some key parts imported by express courier'], ['post', 'Some key parts imported by post']] });
  var sessions = W.slider(p.controls, { label: 'Bench sessions per week (' + M.HOURS_PER_SESSION + ' hours each)', min: 1, max: 5, step: 1, value: 3, unit: 'sessions' });
  var repl = W.toggle(p.controls, { label: 'One part arrives broken and must be replaced', value: false });

  var oCost = W.output(p.outputs, { label: 'What you still need to buy', unit: '', primary: true });
  var oHours = W.output(p.outputs, { label: 'Hours at the bench and in the software', unit: 'h' });
  var oWeeks = W.output(p.outputs, { label: 'Calendar time to a bench-tested drone', unit: 'weeks' });
  var chart = W.chart(p.view, { type: 'bar', title: 'Where the money goes (middle of each range)', height: 250,
    y: { label: 'rupees', min: 0, format: function (v) { return v < 10000 ? '₹' + fmt.num(v / 1000, 1) + 'k' : '₹' + fmt.num(Math.round(v / 1000), 0) + 'k'; } } });

  var note = document.createElement('p');
  note.className = 'planner-note';
  p.view.appendChild(note);

  W.bind([build, have, goggles, tools, sourcing, sessions, repl], function (v) {
    var b = M.BUILDS[v[0]] || M.BUILDS.sub250analog;
    goggles.input.disabled = !b.digital;
    gogglesHint.textContent = b.digital ? 'The DJI air unit works only with DJI goggles.' : 'Not used: analog builds use analog goggles (the VR04 from the whoop kit, or an Eachine EV800 at ' + range(M.ANALOG_GOGGLES) + ').';

    var c = M.cost({ build: v[0], haveGear: v[1], goggles: v[2], tools: v[3] });
    var t = M.time({ build: v[0], sourcing: v[4], sessions: v[5], replacement: v[6] });
    var tot = hundreds(c.total);
    oCost.set(fmt.inr(tot[0]) + ' to ' + fmt.inr(tot[1]), null,
      'Rounded to ₹100; the range runs from the cheaper to the dearer shop price. Shop prices read ' + M.AS_OF + '. Does not include crash repairs after the first flights.');
    oHours.set(t.hours[0] + ' to ' + t.hours[1], null, 'Plus 0 to 10 or more hours of fault-finding.');
    var lvl = t.weeks[1] > 8 ? 'warn' : (t.weeks[1] <= 5 ? 'good' : null);
    oWeeks.set(fmt.num(t.weeks[0], 1) + ' to ' + fmt.num(t.weeks[1], 1), lvl,
      v[4] === 'india' ? 'Shipping inside India takes days.' : 'Waiting for the post or courier is the long part. Includes an assumed customs hold of 0 to 1 week.');
    chart.update([{ data: c.rows.map(function (r) { return [r[0], Math.round((r[1][0] + r[1][1]) / 2), { series: 1 }]; }) }]);

    var msg = 'Batteries are always bought in India. ';
    if (v[1] && !b.digital) msg += 'Your radio, goggles and simulator carry over from the whoop stage, so they cost nothing here. ';
    if (b.sub250 && v[4] === 'india') msg += 'Few 3-inch frames and props were in Indian stock in Nov 2026: if you must import one, pick an import option. ';
    if (!b.sub250) msg += 'A 5-inch weighs about 550 to 576 g: a micro drone, with more rules than our sub-250 default. ';
    if (v[3] === 'portable') msg += 'The portable-iron kit also needs a USB-C power charger or a bench supply, which we did not price. ';
    msg += 'No build may fly until it has a UIN, and registration is suspended (Nov 2026). The times are our planning estimates.';
    if (note.textContent !== msg) note.textContent = msg;
  });
})();
