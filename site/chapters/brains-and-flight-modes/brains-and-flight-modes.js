/* "Let go of the sticks" interactive. Drawing and controls only; the maths and the wording of the
   readout notes live in brains-and-flight-modes.model.js (window.FPVBrainsModel). */
(function () {
  'use strict';
  var W = FPV.widgets, fmt = FPV.fmt, M = window.FPVBrainsModel;
  if (!W || !M || !document.getElementById('release-demo')) return;
  var T_END = 6;
  var p = W.panel('#release-demo');
  var tilt = W.slider(p.controls, { label: 'Tilt when you let go', min: 0, max: 45, step: 5, value: 30, unit: '°' });
  var speed = W.slider(p.controls, { label: 'Speed when you let go', min: 0, max: 15, step: 1, value: 5, unit: 'm/s' });
  var wind = W.slider(p.controls, { label: 'Wind (blowing the same way)', min: 0, max: 8, step: 1, value: 4, unit: 'm/s' });
  var gps = W.toggle(p.controls, { label: 'Satellite fix is good (for Position hold)', value: true });
  var oAcro = W.output(p.outputs, { label: 'Acro: drifted after ' + T_END + ' s', unit: 'm', primary: true });
  var oAngle = W.output(p.outputs, { label: 'Angle: drifted after ' + T_END + ' s', unit: 'm' });
  var oHold = W.output(p.outputs, { label: 'Position hold: drifted after ' + T_END + ' s', unit: 'm' });
  var chart = W.chart(p.view, { type: 'line', title: 'Distance drifted after you let go of the sticks', height: 240,
    x: { label: 'seconds after release', min: 0, max: T_END }, y: { label: 'metres', min: 0 } });
  W.bind([tilt, speed, wind, gps], function (v) {
    var q = { tiltDeg: v[0], speed: v[1], wind: v[2], gpsOk: !!v[3] };
    var s = M.series(q, T_END, 24);
    var a = M.acroDistance(q, T_END), b = M.angleDistance(q, T_END), c = M.holdDistance(q, T_END);
    var n = M.notes(q, T_END);
    oAcro.set(fmt.num(a, 0), n.acro.level, n.acro.text);
    oAngle.set(fmt.num(b, 0), n.angle.level, n.angle.text);
    oHold.set(fmt.num(c, 1), n.hold.level, n.hold.text);
    chart.update([
      { name: 'Acro', data: s.acro },
      { name: 'Angle', data: s.angle },
      { name: 'Position hold', data: s.hold, dashed: true }
    ]);
  });
})();
