/* Wiring for the destination finder on the "Scenic India: where to fly" page.
   The full list of destination cards is plain HTML (it works with JavaScript off); this script only
   adds filters and counts. All logic lives in scenic-india.model.js (ScenicIndiaModel). */
(function () {
  'use strict';
  var W = window.FPV && FPV.widgets, M = window.ScenicIndiaModel;
  var root = document.querySelector('#dest-finder');
  if (!W || !M || !root) return;
  var list = root.querySelector('#dest-list');
  if (!list) return;

  /* Read every card's data attributes once. */
  var places = Array.prototype.map.call(list.querySelectorAll('.si-card'), function (li) {
    var elev = li.getAttribute('data-elev');
    return {
      id: li.id, el: li,
      region: li.getAttribute('data-region'),
      zone: li.getAttribute('data-zone'),
      permit: li.getAttribute('data-permit'),
      band: li.getAttribute('data-band'),
      elev: elev ? Number(elev) : null,
      season: li.getAttribute('data-season'),
      verdict: li.getAttribute('data-verdict'),
      first: li.getAttribute('data-first') === 'yes'
    };
  });

  var p = W.panel(root, { split: false });
  var regionOpts = [['all', 'All of India'], ['himalaya', 'All Himalaya'], ['rest', 'All outside the Himalaya']]
    .concat(M.REGIONS.map(function (r) { return [r.id, r.label]; }));
  var region = W.select(p.controls, { label: 'Region', options: regionOpts, value: 'all' });
  var zone = W.select(p.controls, { label: 'Zone colour at our 27 Nov 2026 check', value: 'any', options: [
    ['any', 'Any colour'], ['green', 'Green'], ['limited', 'Green only to 200 ft (60 m)'], ['red', 'Red or border band']] });
  var verdict = W.select(p.controls, { label: 'Place verdict', value: 'any', options: [
    ['any', 'Any verdict'], ['ok', 'Open with checks'], ['perm', 'Permission needed or partly open'], ['off', 'Off-limits to hobbyists']] });
  var permit = W.select(p.controls, { label: 'Entry permits for Indian visitors', value: 'any', options: [
    ['any', 'Either'], ['none-found', 'No entry permit found'], ['yes', 'Entry permit or fee needed']] });
  var band = W.select(p.controls, { label: 'Height of the place', value: 'any', options: [
    ['any', 'Any height'], ['low', 'Below 2,000 m'], ['mid', '2,000 to 3,500 m'], ['high', 'Above 3,500 m']] });
  var monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var month = W.select(p.controls, { label: 'Month you want to go (best season)', value: '0',
    options: [['0', 'Any month']].concat(monthNames.map(function (n, i) { return [String(i + 1), n]; })) });
  var first = W.toggle(p.controls, { label: 'Only this guide’s first-trip picks (green, below 2,000 m, outside the Himalaya)', value: false });

  var reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'btn btn--small';
  reset.textContent = 'Show all places';
  p.controls.appendChild(reset);

  var shown = W.output(p.outputs, { label: 'Places shown', primary: true });
  var red = W.output(p.outputs, { label: 'Red or border band' });
  var closed = W.output(p.outputs, { label: 'Green but closed or needing permission' });
  var open = W.output(p.outputs, { label: 'Open with checks' });

  /* The list moves under the readouts, so filters, counts and cards read as one unit. */
  var empty = root.querySelector('#dest-empty');
  p.view.appendChild(list);
  if (empty) p.view.appendChild(empty);

  var controls = [region, zone, verdict, permit, band, month, first];
  W.bind(controls, function (v) {
    var f = { region: v[0], zone: v[1], verdict: v[2], permit: v[3], band: v[4], month: Number(v[5]), firstTrip: v[6] };
    var s = M.summarise(places, f);
    places.forEach(function (pl) { pl.el.hidden = s.ids.indexOf(pl.id) === -1; });
    shown.set(s.shown + ' of ' + s.total, s.shown ? null : 'warn', M.verdictSentence(s));
    red.set(String(s.red), s.red ? 'bad' : null);
    closed.set(String(s.closed), s.closed ? 'warn' : null);
    open.set(String(s.open), null, 'a place result, not permission to fly');
    if (empty) empty.hidden = s.shown > 0;
  });

  function showAll() {
    region.set('all'); zone.set('any'); verdict.set('any'); permit.set('any'); band.set('any'); month.set('0'); first.set(false);
  }
  reset.addEventListener('click', showAll);

  /* Links elsewhere on the page point at single cards (#dest-leh). If a filter hides that card,
     clear the filters first so the link lands on something visible. */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#dest-"]') : null;
    if (!a) return;
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (target && target.hidden) showAll();
  });
})();
