/* Pure model for "Learning to fly": the milestone planner and a few small helper formulas. No DOM.
   Revised 27 Nov 2026 (v2): air time per pack follows the learner's whoop and build (CF-33), the stall hint
   is a pure function, and the static-number helpers are guarded against zero and out-of-range inputs.
   Works in browsers (FPV.learnModel) and Node (require).
   Every milestone range comes from research/dossiers/learning-curve-timeline.md section 4.1 (acro route).
   Only "ready for the first real flight" has expert numbers behind it (5-20 sim hours). The later rows are
   the project's own planning estimates, and the season factors are a teaching assumption. */
(function (root) {
  'use strict';
  var G = 9.81;
  var MAX_WEEKS = 260; // five years: beyond this we say "not within five years"
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // simH: simulator hours (cumulative) [easy, hard]; packs: real battery packs flown [easy, hard];
  // sessions: extra real sessions on the same quad [easy, hard] (counted as packsPerSession each).
  var MILESTONES = [
    { id: 'ready', label: 'Ready for the first real flight', simH: [5, 20], packs: [0, 0], sessions: [0, 0] },
    { id: 'circuits', label: 'Real acro circuits, a full pack, landing near take-off', simH: [10, 30], packs: [25, 150], sessions: [0, 0] },
    { id: 'orbits', label: 'Smooth orbits around a subject', simH: [20, 40], packs: [100, 300], sessions: [0, 0] },
    { id: 'line', label: 'First cinematic line', simH: [30, 60], packs: [150, 400], sessions: [0, 0] },
    { id: 'scenic', label: 'First scenic flight (skill-ready)', simH: [30, 60], packs: [150, 400], sessions: [5, 10] }
  ];

  // Share of a normal week's real flying you can do in this calendar month (0 = Jan ... 11 = Dec).
  // Teaching assumption for most of the Indian plains: Oct-Feb 1.0, Mar-May 0.6 (heat, early mornings), Jun-Sep 0.3 (monsoon, dry spells).
  function seasonFactor(month) {
    var m = ((month % 12) + 12) % 12;
    if (m >= 9 || m <= 1) return 1;
    if (m <= 4) return 0.6;
    return 0.3;
  }

  // Month index (0-11) of the calendar week w (1 = first week) when you start on the 1st of startMonth.
  function monthAtWeek(startMonth, w) { return (startMonth + Math.floor(((w - 1) * 7) / 30.4375)) % 12; }

  // Weeks until each milestone, for one scenario: 0 = easy (low end of every range), 1 = hard (high end).
  // in: { simHoursPerWeek, realSessionsPerWeek, packsPerSession, startMonth }. Returns [{id, weeks|null}].
  function plan(inp, scenario) {
    var s = scenario ? 1 : 0;
    var simPW = Math.max(0, +inp.simHoursPerWeek || 0);
    var packsPW = Math.max(0, (+inp.realSessionsPerWeek || 0) * (+inp.packsPerSession || 0));
    var gate = MILESTONES[0].simH[s];
    var out = MILESTONES.map(function (m) { return { id: m.id, label: m.label, weeks: null }; });
    var simH = 0, packs = 0, w, i;
    for (w = 1; w <= MAX_WEEKS; w++) {
      simH += simPW;
      if (simH >= gate) packs += packsPW * seasonFactor(monthAtWeek(inp.startMonth || 0, w));
      for (i = 0; i < MILESTONES.length; i++) {
        var m = MILESTONES[i];
        if (out[i].weeks !== null) continue;
        var need = m.packs[s] + m.sessions[s] * (+inp.packsPerSession || 0);
        var gateOk = simH >= m.simH[s] && simH >= gate;
        if (gateOk && packs >= need && (need > 0 || m.packs[s] === 0)) out[i].weeks = w;
      }
    }
    return out;
  }

  // Calendar label for "weeks after the 1st of startMonth in startYear", like "Mar 2027".
  function dateLabel(startYear, startMonth, weeks) {
    var days = Math.round(weeks * 7);
    var d = new Date(Date.UTC(startYear, startMonth, 1 + days));
    return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }

  // Plain-words length of time.
  function duration(weeks) {
    if (weeks === null || weeks === undefined) return 'more than 5 years';
    if (weeks <= 1) return '1 week';
    if (weeks < 9) return weeks + ' weeks';
    var months = Math.round(weeks / 4.345);
    if (months < 24) return 'about ' + months + ' months';
    return 'about ' + (Math.round((weeks / 52.18) * 10) / 10) + ' years';
  }

  // Real air time per pack, in minutes, used for the "real air time per week" readout: [low, high].
  // About two-thirds of the Aquila20 kit's 10-minute maker figure, or a sub-250 g 3-inch flown gently (5-7 min).
  // Canonical register CF-33: "plan on two-thirds of any box figure".
  var PACK_MINUTES = [5, 7];
  function airTimePerWeek(realSessionsPerWeek, packsPerSession) {
    var n = Math.max(0, +realSessionsPerWeek || 0) * Math.max(0, +packsPerSession || 0);
    return [n * PACK_MINUTES[0], n * PACK_MINUTES[1]];
  }

  // Which hint to show when the first scenic flight is not reached within MAX_WEEKS.
  // 'sim' = no simulator time; 'real' = no real sessions; 'slow' = both present but too little of them.
  function stallReason(simHoursPerWeek, realSessionsPerWeek, packsPerSession) {
    if (!(+simHoursPerWeek > 0)) return 'sim';
    if (!(+realSessionsPerWeek > 0) || !(+packsPerSession > 0)) return 'real';
    return 'slow';
  }

  // Helpers behind static numbers in the chapter's prose and nerd boxes (not used by the planner).
  // Each returns NaN for inputs that make no physical sense, instead of Infinity or garbage.
  // Frame time in milliseconds for a frame rate: 1000 / fps.
  function frameTimeMs(fps) { return +fps > 0 ? 1000 / fps : NaN; }
  // Diameter (m) of a level coordinated turn at speed v (m/s) and bank angle (degrees): 2 v^2 / (g tan(bank)).
  // Only defined for banks strictly between 0 and 90 degrees.
  function turnDiameter(v, bankDeg) {
    if (!(+bankDeg > 0 && +bankDeg < 90) || !(+v >= 0)) return NaN;
    return (2 * v * v) / (G * Math.tan((bankDeg * Math.PI) / 180));
  }
  // Kinetic energy in joules for a mass in grams at speed v (m/s).
  function impactJoules(massG, v) { return (+massG >= 0 && isFinite(+v)) ? 0.5 * (massG / 1000) * v * v : NaN; }

  var api = {
    MILESTONES: MILESTONES, MAX_WEEKS: MAX_WEEKS, MONTHS: MONTHS, seasonFactor: seasonFactor, monthAtWeek: monthAtWeek,
    plan: plan, dateLabel: dateLabel, duration: duration, PACK_MINUTES: PACK_MINUTES, airTimePerWeek: airTimePerWeek,
    stallReason: stallReason, frameTimeMs: frameTimeMs, turnDiameter: turnDiameter, impactJoules: impactJoules
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var g = root || {};
  g.FPV = g.FPV || {};
  g.FPV.learnModel = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
