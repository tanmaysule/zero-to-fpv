/* Pure model for the "Should you build?" chapter planner. No DOM here: drawing is in should-you-build.js.
   Works in the browser (window.BuildModel) and in node (require).
   Prices: Indian shop listings, ₹ incl. GST. Sub-250 builds read 27 Nov 2026 (sub-250-build-2026 §3.3, §3.4, §4.3);
   5-inch builds, tools, radio and chargers read 15 Nov 2026 (reference-builds-2026, first-build-skills-tools-and-time).
   Canonical register: guardians/canonical-facts-v2.md CF-28 to CF-31, CF-47 to CF-52.
   Time figures are planning ESTIMATES (first-build dossier §4.6, CF-47, CF-48), not measured results. The page says so.
   Every money figure is a [low, high] range. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BuildModel = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var AS_OF = 'Nov 2026';

  /* parts: drone parts [low, high]. hours: first-time bench work and setup [low, high].
     digital: needs DJI goggles. sub250: a nano build that relies on a few imported parts. */
  var BUILDS = {
    sub250analog: {
      name: '3-inch sub-250 analog (our default)', short: '3-inch analog',
      parts: [30788, 31390],            /* sub-250-build-2026 §4.3: about ₹31,000–32,000 */
      hours: { bench: [2, 4], config: [1, 3] }, digital: false, sub250: true
    },
    sub250digital: {
      name: '3-inch sub-250 digital, DJI O4 Pro', short: '3-inch digital',
      parts: [53222, 55022],            /* §4.3: about ₹53,000–55,000 before the microSD card */
      hours: { bench: [2, 4], config: [1, 3] }, digital: true, sub250: true
    },
    analog5: {
      name: '5-inch analog (alternative)', short: '5-inch analog',
      parts: [29837, 34537],            /* one battery and one prop set; or a second battery and two more prop sets */
      hours: { bench: [6, 15], config: [2, 5] }, digital: false, sub250: false
    },
    digital5: {
      name: '5-inch digital, O4 Pro (alternative)', short: '5-inch digital',
      parts: [57241, 57241],            /* two batteries, three prop sets, ND filters and a card included */
      hours: { bench: [6, 15], config: [2, 5] }, digital: true, sub250: false
    }
  };

  var TOOLS = { bare: 5888, recommended: 9654, portable: 17609 };
  var RADIO = [7504, 10559];                       /* RadioMaster Pocket ELRS, CF-31 (cells extra) */
  var ANALOG_GOGGLES = [11099, 11499];             /* Eachine EV800, CF-30 */
  var DJI_GOGGLES = {                              /* CF-28 */
    n3: { name: 'DJI Goggles N3', price: [33039, 38986] },
    integra: { name: 'DJI Goggles Integra', price: [40999, 42999] },
    goggles2: { name: 'DJI Goggles 2', price: [47999, 47999] }
  };
  var CHARGER = [3399, 5499];                      /* CF-49 */
  var SIMULATOR = 899;                             /* Liftoff, Steam India */
  var EXTRAS = [0, 1500];                          /* LiPo bag and small extras */

  /* Calendar weeks. parts: weeks until the key parts arrive; customs: assumed hold (no Indian data);
     repl: extra weeks if one part must be replaced (CF-48). Batteries are always bought in India. */
  var SOURCING = {
    india:   { parts: [1, 1],   customs: [0, 0], repl: [1, 1] },
    express: { parts: [1, 3.5], customs: [0, 1], repl: [1.5, 3.5] },
    post:    { parts: [2, 7],   customs: [0, 1], repl: [2, 8.5] }
  };
  var FIX_WEEKS = [0, 1];          /* fixing faults found in the bench test */
  var HOURS_PER_SESSION = 3;
  var DEFAULT_SESSIONS = 3;

  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function round1(x) { return Math.round(x * 10) / 10; }
  function pick(table, key, fallback) { return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : table[fallback]; }

  /* o: { build, tools, haveGear (radio, analog goggles and simulator from the whoop stage), goggles (n3|integra|goggles2) }
     -> { total: [low, high], rows: [[label, [low, high]]…] }. Rows that cost nothing are left out. */
  function cost(o) {
    o = o || {};
    var b = pick(BUILDS, o.build, 'sub250analog');
    var have = !!o.haveGear;
    var dji = pick(DJI_GOGGLES, o.goggles, 'integra');
    var rows = [
      ['Drone parts', b.parts.slice()],
      ['Radio', have ? [0, 0] : RADIO.slice()],
      ['Goggles', b.digital ? dji.price.slice() : (have ? [0, 0] : ANALOG_GOGGLES.slice())],
      ['Charger', CHARGER.slice()],
      ['Tools', [pick(TOOLS, o.tools, 'recommended'), pick(TOOLS, o.tools, 'recommended')]],
      ['Simulator', have ? [0, 0] : [SIMULATOR, SIMULATOR]],
      ['LiPo bag, extras', EXTRAS.slice()]
    ];
    var total = rows.reduce(function (t, r) { return add(t, r[1]); }, [0, 0]);
    return { total: total, rows: rows.filter(function (r) { return r[1][1] > 0; }) };
  }

  /* o: { build, sourcing, sessions (bench sessions per week), replacement (bool) } -> hours and weeks
     to a finished, bench-tested drone (not to a first flight: that needs a UIN). */
  function time(o) {
    o = o || {};
    var b = pick(BUILDS, o.build, 'sub250analog'), s = pick(SOURCING, o.sourcing, 'india');
    var n = Number.isFinite(o.sessions) ? o.sessions : DEFAULT_SESSIONS;
    var perWeek = HOURS_PER_SESSION * Math.max(1, n);
    var minH = b.hours.bench[0] + b.hours.config[0], maxH = b.hours.bench[1] + b.hours.config[1];
    var repl = o.replacement ? s.repl : [0, 0];
    return {
      hours: [minH, maxH],
      weeks: [
        round1(s.parts[0] + s.customs[0] + minH / perWeek + FIX_WEEKS[0] + repl[0]),
        round1(s.parts[1] + s.customs[1] + maxH / perWeek + FIX_WEEKS[1] + repl[1])
      ]
    };
  }

  return { AS_OF: AS_OF, BUILDS: BUILDS, TOOLS: TOOLS, RADIO: RADIO, ANALOG_GOGGLES: ANALOG_GOGGLES, DJI_GOGGLES: DJI_GOGGLES,
    CHARGER: CHARGER, SIMULATOR: SIMULATOR, EXTRAS: EXTRAS, SOURCING: SOURCING, HOURS_PER_SESSION: HOURS_PER_SESSION,
    cost: cost, time: time };
});
