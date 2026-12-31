/* Pure model for the "Your starting budget" interactive in choosing-your-path.html.
   No DOM. Loads in the browser (FPV.budgetModel) and in node (require).
   Data (Indian shops, GST included):
   - sub-250 builds: dossier sub-250-build-2026 §3.4, §3.3 and §4.3, prices read 27 Nov 2026;
   - 5-inch builds, goggles, radio, chargers, tools, simulator: dossier reference-builds-2026,
     read 15 Nov and re-checked 27 Nov 2026; Goggles N3 from the canonical register CF-28;
   - whoop kit and spare pair: Zbotic, 27 Nov 2026 (register CF-29).
   Everything here is a snapshot: stock and prices change weekly. Up-front costs only (no crash spares). */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else { root.FPV = root.FPV || {}; root.FPV.budgetModel = m; }
})(this, function () {
  'use strict';

  // India: nano is 250 g or less all-up weight, including everything carried (Drone Rules 2021, Rule 5).
  var NANO_LIMIT_G = 250;

  // parts: drone parts including `baseBatteries` packs. packPrice: one more flight pack.
  // auwG: all-up weight with one pack fitted (spare packs ride in the bag, so they never change it).
  var BUILDS = {
    // Build B: dossier high arithmetic (SpeedyBee F405 AIO V2 35A, Caddx Ant camera, Zeus VTX + antenna,
    // three prop sets, two Tattu R-Line 4S 850 at 2,299 each) = 31,390. About 214 g with an 850 pack.
    'sub250-analog': { name: 'Build B: sub-250 g 3-inch analog', parts: 31390, baseBatteries: 2, packPrice: 2299, auwG: 214,
                       video: 'analog', packNote: 'on a 4S 850 mAh pack' },
    // Build A (route A1, O4 Pro): dossier low arithmetic = 53,222, including two BetaFPV LAVA II 4S 680 LiHV
    // (4,299 for two, so about 2,150 a pack). About 217 g with a 680 pack; about 253 g with a Tattu 850.
    'sub250-digital': { name: 'Build A: sub-250 g 3-inch digital (DJI O4 Pro)', parts: 53222, baseBatteries: 2, packPrice: 2150, auwG: 217,
                        video: 'dji', packNote: 'on a 4S 680 mAh LiHV pack; a 4S 850 makes it about 253 g, micro' },
    // 5-inch alternative (reference-builds-2026 §3.1–3.8). Tattu R-Line 5.0 6S 1200 mAh at 3,999, 197 g.
    '5in-analog': { name: '5-inch analog (the alternative)', parts: 29800, baseBatteries: 1, packPrice: 3999, auwG: 552,
                    video: 'analog', packNote: 'on a 6S 1200 mAh pack' },
    '5in-digital': { name: '5-inch digital, DJI O4 Pro (the alternative)', parts: 57200, baseBatteries: 2, packPrice: 3999, auwG: 576,
                     video: 'dji', packNote: 'on a 6S 1200 mAh pack' }
  };
  var DEFAULT_BUILD = 'sub250-analog';

  var GOGGLES = {
    vr04: { name: 'BetaFPV VR04 (analog, in the Aquila20 kit)', price: 0, video: 'analog', needsKit: true },
    ev800: { name: 'Eachine EV800 (analog)', price: 11499, video: 'analog' },
    n3: { name: 'DJI Goggles N3 (digital)', price: 38986, video: 'dji' },          // Zbotic listing, backorder; a dealer lists ₹33,039 but sells only to authorised entities
    integra: { name: 'DJI Goggles Integra (digital)', price: 40999, video: 'dji' },
    goggles2: { name: 'DJI Goggles 2 (digital)', price: 47999, video: 'dji' }
  };
  var WHOOP = {
    none: { name: 'Skip the whoop step', price: 0 },
    kit: { name: 'Aquila20 FPV Kit', price: 38849 },
    kitspares: { name: 'Aquila20 FPV Kit and a spare battery pair', price: 38849 + 3415 }
  };
  var RADIO = { cheap: 7504, dear: 10559 };       // RadioMaster Pocket ELRS: two Indian listings (cells not included)
  var CHARGER = { b6: 5499, hota: 3399 };         // SkyRC B6AC Neo / HOTA T6 (its power supply is not priced)
  var TOOLS = { min: 5900, rec: 9650 };
  var SIM = 899;                                  // Liftoff on Steam India
  var EXTRAS = 1500;                              // LiPo bag and small extras (upper figure)

  function buildKey(k) { return BUILDS[k] ? k : DEFAULT_BUILD; }

  /** Goggles that can actually show this build's video. The camera choice is a goggle choice. */
  function goggleOptions(key) {
    var v = BUILDS[buildKey(key)].video;
    return Object.keys(GOGGLES).filter(function (g) { return GOGGLES[g].video === v; });
  }

  /** The goggles a reader would start with on this build: the kit's VR04 if they bought the kit. */
  function defaultGoggles(key, whoop) {
    var ok = goggleOptions(key);
    if (ok.indexOf('vr04') >= 0 && !(whoop in WHOOP && whoop !== 'none')) return 'ev800';
    return ok[0];
  }

  /** Whole number of flight packs, at least 1; anything unreadable falls back to the build's default. */
  function packCount(value, base) {
    var n = Math.round(Number(value));
    if (value == null || value === '' || !isFinite(n)) n = base;
    return Math.max(1, n);
  }

  /** opts: {build, whoop, goggles, batteries, radio, charger, tools, extras}. Returns line items and totals. */
  function budget(opts) {
    opts = opts || {};
    var key = buildKey(opts.build);
    var b = BUILDS[key];
    var whoopKey = WHOOP[opts.whoop] ? opts.whoop : 'none';
    var gKey = GOGGLES[opts.goggles] ? opts.goggles : defaultGoggles(key, whoopKey);
    var mismatch = goggleOptions(key).indexOf(gKey) < 0;       // these goggles cannot show this camera's video
    var noKit = !!GOGGLES[gKey].needsKit && whoopKey === 'none'; // VR04 goggles come only in the whoop kit
    var n = packCount(opts.batteries, b.baseBatteries);
    var drone = b.parts + (n - b.baseBatteries) * b.packPrice;
    var items = [
      ['Drone parts', drone],
      ['Whoop step', WHOOP[whoopKey].price],
      ['Radio', RADIO[opts.radio] || RADIO.cheap],
      ['Goggles', GOGGLES[gKey].price],
      ['Charger', CHARGER[opts.charger] || CHARGER.b6],
      ['Tools', TOOLS[opts.tools] || TOOLS.rec],
      ['Simulator', SIM],
      ['Extras', opts.extras ? EXTRAS : 0]
    ];
    var total = items.reduce(function (s, it) { return s + it[1]; }, 0);
    return { build: key, items: items, total: total, goggles: gKey, whoop: whoopKey, mismatch: mismatch, noKit: noKit,
             batteries: n, auwG: b.auwG, isNano: b.auwG <= NANO_LIMIT_G, droneParts: drone, packNote: b.packNote };
  }

  /** Rounding helper for text: whole rupees to the nearest step. */
  function roundTo(x, step) { return Math.round(x / step) * step; }

  return { NANO_LIMIT_G: NANO_LIMIT_G, BUILDS: BUILDS, DEFAULT_BUILD: DEFAULT_BUILD, GOGGLES: GOGGLES, WHOOP: WHOOP,
           RADIO: RADIO, CHARGER: CHARGER, TOOLS: TOOLS, SIM: SIM, EXTRAS: EXTRAS,
           goggleOptions: goggleOptions, defaultGoggles: defaultGoggles, packCount: packCount, budget: budget, roundTo: roundTo };
});
