/* Pure model for the "Let go of the sticks" demo and the Actual-rates numbers.
   No DOM here. Works in the browser (window.FPVBrainsModel) and in node (module.exports).

   Teaching simplifications (all stated on the page):
   - Height is held in every mode (in reality a steep tilt loses lift unless you add throttle).
   - Angle: the quad levels at once, then its ground speed relaxes towards the wind speed with an
     assumed time constant TAU (our assumption, not a measured figure).
   - Acro: the same drift as Angle PLUS the sideways push of the tilt it keeps (a = g tan(tilt)).
     So at 0 degrees tilt Acro and Angle are identical; wind moves both. Speed is capped at VMAX
     (our assumption) because real drag stops a quad accelerating for ever.
   - Position hold: stays within HOLD_RADIUS (Betaflight's guide claims 1-2 m; we use the
     pessimistic 2 m). It gives up, and behaves like Angle, if it has no satellite fix or if it
     cannot stop within GIVE_UP m (Betaflight abandons the hold beyond 10 m). We assume it brakes
     no harder than a 30 degree tilt (BRAKE, our assumption). */
(function (root) {
  'use strict';
  var G = 9.81;
  var TAU = 1.5; // s. Assumed drag time constant for a self-levelled quad (teaching simplification).
  var VMAX = 30; // m/s (108 km/h). Assumed speed cap for the Acro line (no real drag model).
  var HOLD_RADIUS = 2; // m. Betaflight's guide claims position within 1-2 m in good conditions.
  var GIVE_UP = 10; // m. Betaflight abandons position hold if it cannot stay within 10 m.
  var BRAKE = G * Math.tan(30 * Math.PI / 180); // m/s^2. Assumed hardest braking (a 30 degree tilt).
  var DT = 0.01; // s. Integration step for the capped Acro line.

  function clamp(x, lo, hi) { return Math.min(hi, Math.max(lo, x)); }
  function num(x) { x = Number(x); return isFinite(x) ? x : 0; }
  function norm(p) {
    p = p || {};
    return { tiltDeg: clamp(num(p.tiltDeg), 0, 80), speed: Math.max(0, num(p.speed)),
      wind: Math.max(0, num(p.wind)), gpsOk: p.gpsOk !== false };
  }
  function tilt(p) { return G * Math.tan(p.tiltDeg * Math.PI / 180); }

  /* Ground speed in Angle t s after release: relaxes from the release speed towards the wind. */
  function angleSpeed(p, t) { return p.wind + (p.speed - p.wind) * Math.exp(-t / TAU); }

  /* Distance travelled along the line of drift t seconds after you let go of the sticks.
     p: { tiltDeg, speed (m/s at release), wind (m/s, drifting the same way), gpsOk (bool) } */
  function angleDistance(p, t) {
    p = norm(p); t = Math.max(0, num(t));
    return p.wind * t + (p.speed - p.wind) * TAU * (1 - Math.exp(-t / TAU));
  }
  function acroDistance(p, t) {
    p = norm(p); t = Math.max(0, num(t));
    var a = tilt(p);
    if (a === 0) return angleDistance(p, t); // no tilt: exactly the Angle line
    var free = angleDistance(p, t) + 0.5 * a * t * t;
    // Uncapped if the speed never reaches VMAX in the window (speed only grows when tilted).
    if (angleSpeed(p, t) + a * t <= VMAX) return free;
    var d = 0, s, v, n = Math.ceil(t / DT), h = t / n, i;
    for (i = 0; i < n; i++) {
      s = (i + 0.5) * h; // midpoint rule
      v = Math.min(Math.max(VMAX, p.speed), angleSpeed(p, s) + a * s);
      d += v * h;
    }
    return d;
  }
  /* Stopping distance if position hold brakes from the release speed. */
  function stopDistance(p) { p = norm(p); return p.speed * p.speed / (2 * BRAKE); }
  function holdGivesUp(p) { p = norm(p); return !p.gpsOk || stopDistance(p) > GIVE_UP; }
  function holdDistance(p, t) {
    p = norm(p);
    if (holdGivesUp(p)) return angleDistance(p, t); // no fix, or cannot stop within 10 m: like Angle
    return Math.min(angleDistance(p, t), HOLD_RADIUS);
  }
  function series(p, tMax, steps) {
    var out = { acro: [], angle: [], hold: [] }, i, t;
    for (i = 0; i <= steps; i++) {
      t = tMax * i / steps;
      out.acro.push([t, acroDistance(p, t)]);
      out.angle.push([t, angleDistance(p, t)]);
      out.hold.push([t, holdDistance(p, t)]);
    }
    return out;
  }

  /* Readout notes for the widget: { acro, angle, hold }, each { text, level } (level: null|'warn'|'bad'|'good').
     Worded from the cause (tilt, wind, fix), never from the distance alone. */
  function notes(p, t) {
    p = norm(p);
    var acro, angle, hold, still = p.speed === 0 && p.wind === 0;
    if (p.tiltDeg === 0) acro = { text: still ? 'No tilt, no speed, no wind: stays put' : 'No tilt: drifts exactly like Angle',
      level: null };
    else if (acroDistance(p, t) > angleDistance(p, t) + 30) acro = { text: 'Still tilted, still accelerating', level: 'bad' };
    else acro = { text: 'Tilted, so it creeps away and keeps speeding up', level: 'warn' };
    if (still) angle = { text: 'Levels itself and stays put', level: null };
    else if (p.wind === 0) angle = { text: 'Levels itself, then coasts to a stop', level: null };
    else angle = { text: 'Levels itself, then drifts with the wind', level: angleDistance(p, t) > 15 ? 'warn' : null };
    if (!p.gpsOk) hold = { text: 'No fix: behaves like Angle', level: 'bad' };
    else if (holdGivesUp(p)) hold = { text: 'Cannot stop within 10 m: gives up, behaves like Angle', level: 'bad' };
    else hold = { text: 'Stays within about ' + HOLD_RADIUS + ' m (maker claim)', level: 'good' };
    return { acro: acro, angle: angle, hold: hold };
  }

  /* Betaflight "Actual rates": stick x in [-1, 1] -> degrees per second.
     No widget uses these yet: the tests use them to check the rates table in the "Rates in
     numbers" nerd box, so the printed numbers cannot drift from the formula. */
  function actualRate(x, cs, max, expo) {
    var ax = Math.abs(x);
    return x * cs + Math.max(0, max - cs) * ax * (Math.pow(x, 5) * expo + x * (1 - expo));
  }
  function rollTime(max) { return 360 / max; }

  var api = { G: G, TAU: TAU, VMAX: VMAX, HOLD_RADIUS: HOLD_RADIUS, GIVE_UP: GIVE_UP, BRAKE: BRAKE,
    acroDistance: acroDistance, angleDistance: angleDistance, angleSpeed: angleSpeed,
    holdDistance: holdDistance, holdGivesUp: holdGivesUp, stopDistance: stopDistance,
    series: series, notes: notes, actualRate: actualRate, rollTime: rollTime };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FPVBrainsModel = api;
})(typeof window !== 'undefined' ? window : this);
