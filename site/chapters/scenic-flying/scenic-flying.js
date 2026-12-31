/* Drawing and wiring for the two calculators on the "Scenic flying" page.
   All maths and readout wording live in scenic-flying.model.js (ScenicModel), which has tests. */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, M = window.ScenicModel, fmt = window.FPV && FPV.fmt;
  if (!W || !M) return;

  /* ---------- 1. Altitude and heat calculator ---------- */
  if (document.querySelector('#alt-calc')) {
    var PLACES = {
      plains: { h: 200, t: 42 },
      hill: { h: 2000, t: 15 },
      ladakh: { h: 3500, t: 25 },
      pass: { h: 4500, t: 0 }
    };
    var p = W.panel('#alt-calc');
    var place = W.select(p.controls, { label: 'Start from an example place', value: 'ladakh', options: [
      ['custom', 'My own numbers'],
      ['plains', 'Plains, hot May afternoon: 200 m, 42 °C'],
      ['hill', 'Hill station morning: 2,000 m, 15 °C'],
      ['ladakh', 'Ladakh-type valley, summer afternoon: 3,500 m, 25 °C'],
      ['pass', 'High pass, cold morning: 4,500 m, 0 °C']] });
    var elev = W.slider(p.controls, { label: 'Height above sea level', min: 0, max: 5500, step: 50, value: 3500, unit: 'm' });
    var temp = W.slider(p.controls, { label: 'Air temperature', min: -20, max: 48, step: 1, value: 25, unit: '°C' });
    var rating = W.select(p.controls, { label: 'Rated take-off ceiling', value: 'none', options: [
      ['none', 'No rating (your sub-250 build, or any self-built quad)'],
      ['2000', 'Example: DJI Neo / Neo 2, 2,000 m'],
      ['4500', 'Example: DJI Avata 360, 4,500 m'],
      ['5000', 'Example: DJI Avata 2, 5,000 m']] });
    var base = W.slider(p.controls, { label: 'Flight time at sea level', min: 3, max: 30, step: 1, value: 6, unit: 'min' });
    var tw = W.slider(p.controls, { label: 'Thrust-to-weight at sea level', min: 1.5, max: 10, step: 0.5, value: 4, unit: ': 1' });

    var oDa = W.output(p.outputs, { label: 'Your air feels like', unit: 'm (density altitude)' });
    var oPow = W.output(p.outputs, { label: 'Hover power change', unit: '%' });
    var oMin = W.output(p.outputs, { label: 'Flight time, thin air only', unit: 'min', primary: true });
    var oSpare = W.output(p.outputs, { label: 'Spare thrust for gusts and punch-outs', unit: '%' });
    var oRate = W.output(p.outputs, { label: 'Against the rated ceiling' });
    var chart = W.chart(p.view, { type: 'line', title: 'Flight time as the air thins (line: standard day; dot: your temperature)', height: 240,
      x: { label: 'Height above sea level (m)' }, y: { label: 'minutes', min: 0 } });

    var applying = false;
    place.on(function (v) {
      var s = PLACES[v];
      if (!s) return;
      applying = true; elev.set(s.h); temp.set(s.t); applying = false;
      update();
    });
    function read() {
      return { elevation: elev.value, tempC: temp.value, baseMinutes: base.value, tw: tw.value,
        ceiling: rating.value === 'none' ? null : Number(rating.value) };
    }
    function update() {
      if (applying) return;
      var inp = read(), r = M.estimate(inp);
      /* A moved slider no longer matches the example place: show "My own numbers". */
      if (place.value !== 'custom' && M.matchPlace(PLACES, inp.elevation, inp.tempC) !== place.value) place.set('custom');
      oDa.set(fmt.num(Math.round(r.densityAltitude / 10) * 10), r.densityAltitude > inp.elevation + 400 ? 'warn' : null,
        'real height ' + fmt.num(inp.elevation) + ' m; ' + (r.heatAdds ? 'warm air adds the rest' : 'cold air makes it feel lower') +
        ' (a standard day here is ' + fmt.num(Math.round(r.std)) + ' °C)');
      oPow.set(M.powerLabel(r.powerGainPct), r.powerGainPct > 30 ? 'warn' : null, 'to hover, compared with sea level');
      oMin.set(fmt.num(r.minutes, 1), r.minutesLostPct > 20 ? 'warn' : null, M.timeNote(r.minutesLostPct));
      var spare = Math.round(r.spareShare * 100);
      oSpare.set(fmt.num(spare), spare < 35 ? 'bad' : (spare < 55 ? 'warn' : 'good'),
        'hovering takes ' + fmt.num(Math.round(r.hoverShare * 100)) + '% of the thrust you have');
      if (r.ratingStatus === 'none') oRate.set('No published rating', null, 'the margin is yours to judge: watch the spare thrust');
      else if (r.ratingStatus === 'over') oRate.set('Above the rating', 'bad', 'by ' + fmt.num(inp.elevation - inp.ceiling) + ' m: outside what the maker tested');
      else if (r.ratingStatus === 'at') oRate.set('At the rating limit', 'warn', 'no margin left above this height');
      else oRate.set('Inside the rating', 'good', fmt.num(inp.ceiling - inp.elevation) + ' m to spare');
      var cur = M.timeCurve(5500, 250).map(function (pt) { return [pt[0], pt[1] * inp.baseMinutes]; });
      chart.update([{ name: 'Standard day', data: cur, markers: [[inp.elevation, r.minutes]] }]);
    }
    W.bind([elev, temp, rating, base, tw], update);
  }

  /* ---------- 2. Battery energy and the airport checks ---------- */
  if (document.querySelector('#wh-calc')) {
    var q = W.panel('#wh-calc');
    var chem = W.select(q.controls, { label: 'Battery type', value: 'lihv', options: [
      ['lipo', 'LiPo (3.7 V per cell)'], ['lihv', 'LiHV (3.85 V per cell)'], ['liion', 'Li-ion (3.6 V per cell)']] });
    var cells = W.select(q.controls, { label: 'Cells in series (S)', value: '4', options: [
      ['1', '1S'], ['2', '2S'], ['3', '3S'], ['4', '4S'], ['6', '6S']] });
    var mah = W.slider(q.controls, { label: 'Capacity', min: 200, max: 8000, step: 10, value: 680, unit: 'mAh' });
    var packs = W.slider(q.controls, { label: 'Spare packs you want to carry', min: 1, max: 10, step: 1, value: 4, unit: 'packs' });
    var oWh = W.output(q.outputs, { label: 'Energy in one pack', unit: 'Wh', primary: true });
    var oBand = W.output(q.outputs, { label: 'Airline energy rule (IATA, 2026)' });
    var oCount = W.output(q.outputs, { label: 'Indian airport count (BCAS list)' });
    function upd2() {
      var r = M.tripCheck(Number(cells.value), mah.value, M.CHEM[chem.value], packs.value);
      oWh.set(fmt.num(r.wh, 1), null, 'cells × volts × amp-hours; total for ' + packs.value + ' packs: ' + fmt.num(r.totalWh, 0) + ' Wh');
      if (r.band === 'free') oBand.set('Up to 100 Wh: no approval needed', 'good', 'cabin bag only, terminals covered');
      else if (r.band === 'approval') oBand.set('100 to 160 Wh: ask the airline first', 'warn', 'at most 2 spares of this size, cabin only');
      else oBand.set('Over 160 Wh: not allowed', 'bad', 'cannot travel as passenger baggage');
      if (r.countStatus === 'banned') oCount.set('Not applicable: this pack cannot fly', 'bad', 'choose smaller packs first');
      else if (r.countStatus === 'over') oCount.set(packs.value + ' packs is over the 2-spare list', 'warn', r.extraPacks + ' too many: use bigger packs, share with a companion, or get written airline approval');
      else oCount.set(packs.value + ' pack' + (packs.value > 1 ? 's' : '') + ': within the 2-spare list', 'good', 'airlines apply this differently: confirm before you fly');
    }
    W.bind([chem, cells, mah, packs], upd2);
  }
})();
