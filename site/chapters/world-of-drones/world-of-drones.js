/* Drawing and controls for the "Weigh your drone" explorer (chapter 1). The maths lives in
   world-of-drones.model.js. v2 (27 Nov 2026): notes always cleared, approximate and derived packs
   labelled, whole numbers shown without ".0", one render per change, quieter live region. */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, fmt = window.FPV && FPV.fmt, M = window.WorldOfDronesModel;
  if (!W || !M || !document.querySelector('#weigh-widget')) return;

  var p = W.panel('#weigh-widget');
  var presetOptions = Object.keys(M.PRESETS).map(function (k) { return [k, M.PRESETS[k].name]; });
  var preset = W.select(p.controls, { label: 'Drone', options: presetOptions, value: 'cinelog30' });
  var packOptions = function (id) { return M.PRESETS[id].packs.map(function (k) { return [k.id, k.label]; }); };
  var pack = W.select(p.controls, { label: 'Battery', options: packOptions('cinelog30'), value: 'p550' });
  var extra = W.slider(p.controls, { label: 'Extra gear on top of this kit (action camera, antenna, prop guard)', min: 0, max: 120, step: 1, value: 0, unit: 'g' });

  var outW = W.output(p.outputs, { label: 'All-up weight', unit: 'g', primary: true });
  var outC = W.output(p.outputs, { label: 'India weight class' });
  var outH = W.output(p.outputs, { label: 'Room left under 250 g', unit: 'g' });
  var chart = W.chart(p.view, { type: 'bar', title: 'All-up weight for each battery, against the 250 g nano limit', height: 240, y: { label: 'grams', min: 0 } });

  // Announce only the class to screen readers, not all three readouts on every slider step.
  p.outputs.setAttribute('aria-live', 'off');
  outC.el.setAttribute('aria-live', 'polite');

  // Whole numbers without a decimal ("249"), others to one decimal ("249.9").
  var n = function (x) { return fmt.num(x, M.places(x)); };

  // Changing the drone changes which batteries are on offer. Sets the select directly (no extra
  // change event), so one change gives one render.
  var lastPreset = null;
  function syncPacks(presetId) {
    if (lastPreset === presetId) return;
    lastPreset = presetId;
    var sel = pack.input;
    sel.innerHTML = '';
    M.PRESETS[presetId].packs.forEach(function (k) {
      var o = document.createElement('option'); o.value = k.id; o.textContent = k.label; sel.appendChild(o);
    });
    sel.value = M.PRESETS[presetId].packs[0].id;
  }

  W.bind([preset, pack, extra], function (v) {
    var presetId = v[0];
    syncPacks(presetId);
    var r = M.evaluate(presetId, pack.value, v[2]);
    if (!r) return;
    var uncertain = r.tolerance && !r.tol.certain;
    outW.set((r.approx ? 'about ' : '') + n(r.auw), null, r.note);
    outC.set(r.cls.name, r.cls.id === 'nano' ? (uncertain ? 'warn' : 'good') : 'warn',
      uncertain ? 'Too close to call: weigh your own unit' :
        (r.cls.id === 'nano' ? 'Nano: 250 g or less, battery and payload included' : 'Above 250 g, so micro'));
    outH.set(n(r.headroom), r.headroom < 0 ? 'bad' : r.headroom < 10 ? 'warn' : 'good',
      r.headroom < 0 ? 'Over the line by ' + n(-r.headroom) + ' g' : '');
    var bars = [['250 g limit', 250, { series: 3 }]];
    M.PRESETS[presetId].packs.forEach(function (k) {
      var w = M.allUpWeight(M.PRESETS[presetId].base, k.grams, v[2]);
      bars.push([k.short || k.label, w, { series: w <= 250 ? 1 : 2 }]);
    });
    chart.update([{ data: bars }]);
  });
})();
