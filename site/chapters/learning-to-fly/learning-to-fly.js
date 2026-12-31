/* Hero interactive for "Learning to fly": the "When will I get there?" planner.
   Drawing and wiring only; the maths lives in learning-to-fly.model.js (FPV.learnModel). */
(function () {
  'use strict';
  var root = document.getElementById('planner-widget');
  var M = window.FPV && FPV.learnModel;
  if (!root || !M || !FPV.widgets) return;
  var W = FPV.widgets;

  var p = W.panel('#planner-widget');
  var simSessions = W.slider(p.controls, { label: 'Simulator sessions per week', min: 0, max: 7, step: 1, value: 5, unit: '' });
  var simMinutes = W.slider(p.controls, { label: 'Minutes per simulator session', min: 10, max: 90, step: 5, value: 30, unit: 'min' });
  // Default 2: the dossier's steady plan is "one or two real sessions at the weekend" (learning-curve-timeline).
  var realSessions = W.slider(p.controls, { label: 'Real flying sessions per week', min: 0, max: 4, step: 1, value: 2, unit: '' });
  var packsPer = W.slider(p.controls, { label: 'Battery packs per real session', min: 2, max: 12, step: 1, value: 8, unit: 'packs' });

  // Start months: the next twelve, starting December 2026 (the guide was revised on 27 Nov 2026).
  // Freshness pass: after December 2026 the first option is in the past; move the start forward then.
  var startOptions = [];
  for (var i = 0; i < 12; i++) {
    var mi = (11 + i) % 12, yr = 2026 + Math.floor((11 + i) / 12);
    startOptions.push([String(i), M.MONTHS[mi] + ' ' + yr]);
  }
  var start = W.select(p.controls, { label: 'When you start', options: startOptions, value: '0' });

  var oMain = W.output(p.outputs, { label: 'First scenic flight, skill-ready', primary: true });
  var oSim = W.output(p.outputs, { label: 'Simulator time per week', unit: 'h' });
  var oReal = W.output(p.outputs, { label: 'Real air time per week', unit: 'min' });

  var table = document.createElement('div');
  table.className = 'table-wrap';
  p.view.appendChild(table);

  function el(tag, text, cls) { var e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; }

  W.bind([simSessions, simMinutes, realSessions, packsPer, start], function (v) {
    var simH = (v[0] * v[1]) / 60;
    var inp = { simHoursPerWeek: simH, realSessionsPerWeek: v[2], packsPerSession: v[3], startMonth: (11 + Number(v[4])) % 12 };
    var startYear = 2026 + Math.floor((11 + Number(v[4])) / 12);
    var easy = M.plan(inp, 0), hard = M.plan(inp, 1);

    var t = el('table', undefined, 'table num-table');
    t.appendChild(el('caption', 'Planning ranges: “comes easily” to “comes slowly”. Skill dates, not legal flight dates: estimates, not promises.'));
    var hr = el('tr');
    ['Milestone', 'Comes easily', 'Comes slowly'].forEach(function (h) { var th = el('th', h); th.scope = 'col'; hr.appendChild(th); });
    var thead = el('thead'); thead.appendChild(hr); t.appendChild(thead);
    var tb = el('tbody');
    easy.forEach(function (row, idx) {
      var a = row.weeks, b = hard[idx].weeks, tr = el('tr');
      var th = el('th', row.label); th.scope = 'row'; tr.appendChild(th);
      [a, b].forEach(function (w) {
        var td = el('td', w === null ? 'not within 5 years' : M.dateLabel(startYear, inp.startMonth, w));
        if (w !== null) td.appendChild(el('span', ' · ' + M.duration(w), 't-muted'));
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    table.textContent = '';
    table.appendChild(t);

    var last = easy[easy.length - 1].weeks, lastHard = hard[hard.length - 1].weeks;
    if (last === null) {
      var why = M.stallReason(simH, v[2], v[3]);
      oMain.set('Not reached', 'warn', why === 'sim' ? 'Add some simulator time first.'
        : why === 'real' ? 'Add real flying sessions: skills come from real packs too.'
        : 'At this pace it is more than five years away. Raise sessions or minutes.');
    } else {
      var txt = M.dateLabel(startYear, inp.startMonth, last) + (lastHard === null ? ' or later' : ' to ' + M.dateLabel(startYear, inp.startMonth, lastHard));
      var note = 'That is ' + M.duration(last) + (lastHard === null ? ' at the quickest.' : ' to ' + M.duration(lastHard) + '.');
      oMain.set(txt, lastHard !== null && lastHard > 104 ? 'warn' : null, note);
    }
    oSim.set(FPV.fmt.num(simH, 1), simH < 1 ? 'warn' : null, simH < 1 ? 'Under an hour a week is slow.' : '');
    var air = M.airTimePerWeek(v[2], v[3]);
    oReal.set(air[1] === 0 ? '0' : FPV.fmt.num(air[0], 0) + '–' + FPV.fmt.num(air[1], 0), null,
      'About ' + M.PACK_MINUTES[0] + '–' + M.PACK_MINUTES[1] + ' min per pack: two-thirds of the Aquila20’s 10-minute rating, or your sub-250 build flown gently.');
  });
})();
