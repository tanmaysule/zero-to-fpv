/* Pure model for the "What does my quad need?" explorer (chapter: indian-drone-law).
   Rules as of 27 Nov 2026: Drone Rules 2021 as amended (Rules 5, 6, 13, 14, 21, 22, 30, 36, 44), the
   DGCA suspension of non-type-certified registration and DGCA's BVLOS notice of 4 Jul 2026.
   No DOM here, so it can be tested with node:test. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FPVLaw = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var NANO_MAX = 250, MICRO_MAX = 2000, SMALL_MAX = 25000, MEDIUM_MAX = 150000;
  var GRAMS_CAP = 1e6; // inputs above 1,000 kg are clamped so the margin stays finite

  function classOf(grams) {
    if (grams <= NANO_MAX) return 'nano';
    if (grams <= MICRO_MAX) return 'micro';
    if (grams <= SMALL_MAX) return 'small';
    if (grams <= MEDIUM_MAX) return 'medium';
    return 'large';
  }

  var CLASS_LABEL = {
    nano: 'Nano (250 g or less)',
    micro: 'Micro (over 250 g, up to 2 kg)',
    small: 'Small (over 2 kg, up to 25 kg)',
    medium: 'Medium (over 25 kg, up to 150 kg)',
    large: 'Large (over 150 kg)'
  };

  /* Short tag words shown beside each row; always words, never colour alone. */
  var TAG = { good: 'OK', warn: 'Unsettled', bad: 'Needed' };

  var FLYING_TODAY = 'As of 27 Nov 2026 DGCA has suspended registration of drones without a type certificate, so no hobby drone (whoop or self-build) can be flown outdoors lawfully in India; indoor flying is legally unsettled.';

  function grams(x) {
    var n = Number(x);
    if (n !== n || n <= 0) return 0;      // NaN, negative, zero
    return Math.min(n, GRAMS_CAP);        // also turns Infinity into the cap
  }

  /* input: { bare, battery, camera } in grams; purpose 'fun' | 'paid'; goggles, spotter booleans */
  function evaluate(input) {
    input = input || {};
    var weight = grams(input.bare) + grams(input.battery) + grams(input.camera);
    var cls = classOf(weight);
    var commercial = input.purpose === 'paid';
    var goggles = !!input.goggles, spotter = !!input.spotter;
    var rows = [];

    // 1. Type certificate (Rules 6, 13)
    var tc;
    if (cls === 'nano') {
      tc = { level: 'good', text: 'Not needed. Nano drones are exempt (Rule 13(2)(b)).' };
    } else if (commercial) {
      tc = { level: 'bad', text: 'Needed. A paid or monetised flight is not “recreational only”, so the model exemption is lost. A self-built or imported FPV quad has no type certificate.' };
    } else if (cls === 'medium' || cls === 'large') {
      tc = { level: 'bad', text: 'Needed. The “model” exemption stops at 25 kg.' };
    } else if (goggles && !spotter) {
      tc = { level: 'bad', text: 'Needed. A “model” drone must stay within visual line of sight, and goggles alone break that condition.' };
    } else if (goggles && spotter) {
      tc = { level: 'warn', text: 'Unsettled. The model exemption holds only if a spotter’s sight counts as line of sight. No official answer exists.' };
    } else {
      tc = { level: 'good', text: 'Not needed if it counts as a “model” drone: 25 kg or less, recreation only, flown within line of sight.' };
    }
    rows.push({ id: 'tc', label: 'Type certificate', level: tc.level, tag: TAG[tc.level], text: tc.text });

    // 2. Remote Pilot Certificate (Rules 31, 36)
    var rpc;
    if (cls === 'nano') rpc = { level: 'good', text: 'Not needed, whatever the purpose (Rule 36(a)).' };
    else if (cls === 'micro') rpc = commercial
      ? { level: 'bad', text: 'Needed. Non-commercial is the only micro exemption (Rule 36(b)).' }
      : { level: 'good', text: 'Not needed for non-commercial flying (Rule 36(b)).' };
    else rpc = { level: 'bad', text: 'Needed. Rule 36 does not exempt drones over 2 kg.' };
    rows.push({ id: 'rpc', label: 'Pilot certificate (RPC)', level: rpc.level, tag: TAG[rpc.level], text: rpc.text });

    // 3. Insurance (Rule 44): required above nano; no enforcement against hobbyists found
    var nano = cls === 'nano';
    rows.push({
      id: 'insurance', label: 'Third-party insurance',
      level: nano ? 'good' : 'warn',
      tag: nano ? TAG.good : 'Required',
      text: nano ? 'Not required for nano drones (Rule 44 proviso).' : 'The Rules require third-party insurance for micro drones (Rule 44); we found no enforcement against hobbyists.'
    });

    // 4. UIN / registration (Rule 14 and the DGCA suspension): blocked for every hobby drone today
    rows.push({
      id: 'uin', label: 'Registration (UIN)', level: 'bad', tag: 'Blocked',
      text: 'Required by Rule 14, nano included; no hobby exemption exists. ' + FLYING_TODAY + ' A narrow email route exists for locally made nano or model drones; see the registration section.'
    });

    // 5. Goggles and sight
    var g;
    if (!goggles) g = { level: 'good', tag: TAG.good, text: 'Flying by eye: keep the drone in view for the whole flight.' };
    else if (nano) g = spotter
      ? { level: 'good', tag: TAG.good, text: 'Not prohibited for a nano, and a spotter is the safe default. You have one.' }
      : { level: 'warn', tag: 'Careful', text: 'No line-of-sight condition applies to a nano, so goggles are not prohibited. But DGCA bars flight beyond line of sight without authorisation (notice, 4 Jul 2026): keep a spotter.' };
    else g = spotter
      ? { level: 'warn', tag: 'Careful', text: 'Only a reasoned argument, not a ruling. Keep the drone where the spotter can see it, always.' }
      : { level: 'bad', tag: 'Do not', text: 'Outside the model definition. Do not fly this way.' };
    rows.push({ id: 'goggles', label: 'Goggles and line of sight', level: g.level, tag: g.tag, text: g.text });

    // 6. Always
    rows.push({
      id: 'always', label: 'Always, every class', level: null, tag: null,
      text: 'Once it has a UIN: check the zone map before every flight; no flying in a red or yellow zone without permission; obey police orders; report an accident, including a lost drone, within 48 hours; never endanger people or property.'
    });

    var margin = NANO_MAX - weight; // positive: grams of room under the nano line
    var blockers = rows.filter(function (r) { return r.level === 'bad'; })
      .map(function (r) { return r.label + ' (' + r.tag.toLowerCase() + ')'; });
    var summary = 'Not yet: ' + blockers.join(', ') + '.';
    return { weight: weight, cls: cls, classLabel: CLASS_LABEL[cls], commercial: commercial, rows: rows, nanoMargin: margin, summary: summary };
  }

  return { evaluate: evaluate, classOf: classOf, CLASS_LABEL: CLASS_LABEL, NANO_MAX: NANO_MAX, MICRO_MAX: MICRO_MAX, FLYING_TODAY: FLYING_TODAY };
});
