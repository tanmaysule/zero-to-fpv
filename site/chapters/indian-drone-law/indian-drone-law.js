/* Drawing and wiring for the "What does my quad need?" explorer. Model: indian-drone-law.model.js */
(function () {
  'use strict';
  if (!window.FPV || !FPV.widgets || !window.FPVLaw) return;
  var W = FPV.widgets, fmt = FPV.fmt, M = window.FPVLaw;
  var root = document.getElementById('law-widget');
  if (!root) return;

  var p = W.panel('#law-widget');
  var bare = W.slider(p.controls, { label: 'Quad without battery', min: 20, max: 1500, step: 5, value: 150, unit: 'g', hint: 'Frame, motors, flight controller, props, video gear. For hobby quads up to about 2 kg; heavier drones always need a pilot certificate.' });
  var battery = W.slider(p.controls, { label: 'Battery', min: 5, max: 400, step: 5, value: 70, unit: 'g' });
  var camera = W.slider(p.controls, { label: 'Action camera and mount', min: 0, max: 250, step: 5, value: 0, unit: 'g', hint: 'Leave at 0 if you fly with the built-in camera only.' });
  var purpose = W.select(p.controls, { label: 'Why are you flying?', options: [['fun', 'For fun (clips not monetised)'], ['paid', 'Paid, sponsored or monetised (treat as commercial)']], value: 'fun' });
  var goggles = W.toggle(p.controls, { label: 'I fly wearing goggles', value: true });
  var spotter = W.toggle(p.controls, { label: 'A spotter stands beside me', value: false, hint: 'Someone who watches the drone with their own eyes, all flight, and can talk to you. Only matters if you fly with goggles.' });

  var out = W.output(p.outputs, { label: 'All-up weight', unit: 'g', primary: true });

  var meter = document.createElement('div');
  meter.className = 'law-meter';
  meter.innerHTML = '<div class="law-meter__track" aria-hidden="true"><span class="law-meter__seg law-meter__seg--a"></span><span class="law-meter__seg law-meter__seg--b"></span><span class="law-meter__seg law-meter__seg--c"></span><span class="law-meter__line"></span></div>' +
    '<p class="law-meter__scale" aria-hidden="true"><span>0 g</span><span class="law-meter__nano">250 g: nano line</span></p>';
  p.view.appendChild(meter);
  var segs = meter.querySelectorAll('.law-meter__seg'), line = meter.querySelector('.law-meter__line'), nanoLbl = meter.querySelector('.law-meter__nano');

  // Not a live region: it is rebuilt on every slider step. The output note above (already live) carries
  // a one-line summary, so screen readers hear one sentence, not six rows.
  var list = document.createElement('ul');
  list.className = 'law-verdicts';
  list.setAttribute('aria-label', 'Verdicts for this quad');
  p.view.appendChild(list);

  function draw(v) {
    var r = M.evaluate({ bare: v[0], battery: v[1], camera: v[2], purpose: v[3], goggles: v[4], spotter: v[5] });
    var cap = Math.max(500, Math.ceil((r.weight + 50) / 100) * 100);
    var parts = [v[0], v[1], v[2]];
    for (var i = 0; i < 3; i++) segs[i].style.width = (parts[i] / cap * 100) + '%';
    line.style.left = (M.NANO_MAX / cap * 100) + '%';
    nanoLbl.style.left = (M.NANO_MAX / cap * 100) + '%'; // cap >= 500, so never past 50%
    var note = r.nanoMargin >= 0 ? fmt.num(r.nanoMargin, 0) + ' g under the nano line' : fmt.num(-r.nanoMargin, 0) + ' g over the nano line';
    // Being micro is not an error, so no amber: only nano is coloured (green); the words carry the class.
    out.set(fmt.num(r.weight, 0), r.cls === 'nano' ? 'good' : null, r.classLabel + '. ' + note + '. ' + r.summary);
    list.innerHTML = '';
    r.rows.forEach(function (row) {
      var li = document.createElement('li');
      li.className = 'law-verdicts__row' + (row.level ? ' law-verdicts__row--' + row.level : '');
      var head = document.createElement('span');
      head.className = 'law-verdicts__label';
      head.textContent = row.label;
      if (row.tag) {
        var tag = document.createElement('span');
        tag.className = 'law-verdicts__tag';
        tag.textContent = row.tag;
        head.appendChild(document.createTextNode(' '));
        head.appendChild(tag);
      }
      var body = document.createElement('span');
      body.className = 'law-verdicts__text';
      body.textContent = row.text;
      li.appendChild(head); li.appendChild(body);
      list.appendChild(li);
    });
  }
  W.bind([bare, battery, camera, purpose, goggles, spotter], draw);
})();
