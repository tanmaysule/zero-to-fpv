/* Pure model for "Community, help and where this can lead": the India channel planner for group flying
   (analog 5.8 GHz video). No DOM. Works in browsers (FPV.communityModel) and Node.
   Method and numbers: research/dossiers/india-fpv-community-and-getting-help.md Table 4.5 (researcher arithmetic,
   simple model: third-order intermodulation per Oscar Liang's channel article). India-legal rule: the whole
   signal must sit inside 5725-5875 MHz (dossier india-wireless-wpc). Channel centre frequencies are the standard
   five-band analog table (A, B, F/Fatshark, R/Raceband; band E is outside India's band entirely). */
(function (root) {
  'use strict';
  var BAND_LO = 5725, BAND_HI = 5875, ANALOG_WIDTH = 30;

  var TABLE = {
    A: [5865, 5845, 5825, 5805, 5785, 5765, 5745, 5725],
    B: [5733, 5752, 5771, 5790, 5809, 5828, 5847, 5866],
    F: [5740, 5760, 5780, 5800, 5820, 5840, 5860, 5880],
    R: [5658, 5695, 5732, 5769, 5806, 5843, 5880, 5917]
  };

  // Every named channel: {name: 'F1', f: 5740}. Order F, R, A, B so that, when two bands share a frequency, F/R names win.
  var CHANNELS = [];
  ['F', 'R', 'A', 'B'].forEach(function (b) {
    TABLE[b].forEach(function (f, i) { CHANNELS.push({ name: b + (i + 1), f: f }); });
  });

  // True if a signal of the given width centred on f lies wholly inside India's licence-free 5725-5875 MHz band.
  function inBand(f, width) {
    var w = width == null ? ANALOG_WIDTH : width;
    return f - w / 2 >= BAND_LO && f + w / 2 <= BAND_HI;
  }

  // India-legal channels (unique frequencies), sorted by frequency.
  function legalChannels(width) {
    var seen = {}, out = [];
    CHANNELS.forEach(function (c) {
      if (inBand(c.f, width) && !seen[c.f]) { seen[c.f] = true; out.push(c); }
    });
    return out.sort(function (a, b) { return a.f - b.f; });
  }

  // Third-order intermodulation products of a set of transmit frequencies: 2fa - fb and fa + fb - fc.
  // Returns [{f, kind}] where kind says which formula made it.
  function imdProducts(freqs) {
    var out = [], n = freqs.length, a, b, c;
    for (a = 0; a < n; a++) for (b = 0; b < n; b++) if (a !== b) out.push({ f: 2 * freqs[a] - freqs[b], kind: '2fa-fb' });
    for (a = 0; a < n; a++) for (b = a + 1; b < n; b++) for (c = 0; c < n; c++) {
      if (c !== a && c !== b) out.push({ f: freqs[a] + freqs[b] - freqs[c], kind: 'fa+fb-fc' });
    }
    return out;
  }

  // Smallest gap (MHz) between two neighbouring channels; Infinity for fewer than two.
  function minSpacing(freqs) {
    var s = freqs.slice().sort(function (x, y) { return x - y; }), m = Infinity, i;
    for (i = 1; i < s.length; i++) m = Math.min(m, s[i] - s[i - 1]);
    return m;
  }

  // Smallest distance (MHz) from any intermodulation product to any channel in the set; Infinity for one channel.
  function imdGap(freqs) {
    var prods = imdProducts(freqs), m = Infinity;
    prods.forEach(function (p) { freqs.forEach(function (f) { m = Math.min(m, Math.abs(p.f - f)); }); });
    return m;
  }

  // Worst case of channel spacing and intermodulation gap: the number that decides whether a group can share the air.
  function clearance(freqs) { return Math.min(minSpacing(freqs), imdGap(freqs)); }

  // Verdict for a clearance and a signal width: 'clash' (< width), 'marginal' (< width + 10), 'workable', 'comfortable' (>= 100).
  function verdict(clear, width) {
    var w = width == null ? ANALOG_WIDTH : width;
    if (!isFinite(clear)) return 'comfortable';
    if (clear < w) return 'clash';
    if (clear < w + 10) return 'marginal';
    if (clear < 100) return 'workable';
    return 'comfortable';
  }

  // Best set of n pilots from the India-legal channels: highest clearance, then widest overall span, then lowest
  // frequencies. `ties` counts the sets that are exactly as good (same clearance and span), so the widget can say
  // "one of several equally good sets" instead of implying this one is unique.
  function bestSet(n, width) {
    var pool = legalChannels(width), best = null, idx = [];
    function consider() {
      var fr = idx.map(function (k) { return pool[k].f; }), c = clearance(fr), span = fr[fr.length - 1] - fr[0];
      if (!best || c > best.clearance || (c === best.clearance && span > best.span)) {
        best = { channels: idx.map(function (k) { return pool[k]; }), freqs: fr, clearance: c, span: span, ties: 1 };
      } else if (c === best.clearance && span === best.span) {
        best.ties += 1;
      }
    }
    function rec(start, depth) {
      if (depth === n) { consider(); return; }
      for (var i = start; i < pool.length; i++) { idx.push(i); rec(i + 1, depth + 1); idx.pop(); }
    }
    if (n < 1 || n > pool.length) return null;
    rec(0, 0);
    return best;
  }

  // Named plans the widget compares. Returns {freqs, names, label, fixedN}.
  var IMDC = [5658, 5695, 5760, 5800, 5880, 5917];
  function plan(kind, n) {
    if (kind === 'imdc') {
      var f = IMDC.slice(0, n);
      return { freqs: f, names: f.map(function (x) { return String(x); }), label: 'MultiGP IMDC profile (first ' + f.length + ' of 6)' };
    }
    if (kind === 'even') {
      return { freqs: [5769, 5806, 5843], names: ['R4', 'R5', 'R6'], label: 'Evenly spaced R4 + R5 + R6', fixedN: 3 };
    }
    var b = bestSet(n);
    return { freqs: b.freqs, names: b.channels.map(function (c) { return c.name; }), label: 'Best India-legal set for ' + n, ties: b.ties };
  }

  // Full report for a list of frequencies. `legal` is false when any channel's signal spills outside the band.
  function report(freqs, width) {
    var w = width == null ? ANALOG_WIDTH : width;
    var sp = minSpacing(freqs), gap = imdGap(freqs), clear = Math.min(sp, gap);
    var out = freqs.filter(function (f) { return !inBand(f, w); }).length;
    return {
      spacing: sp, imdGap: gap, clearance: clear, verdict: verdict(clear, w),
      outOfBand: out, legal: out === 0,
      products: imdProducts(freqs)
    };
  }

  // What the widget tells the reader about a plan: {level, text}. Legality comes first: a plan with any channel
  // outside India's band is "Not usable in India" whatever its spacing (a beginner must never read "may work"
  // for channels that are not licence-free).
  var VERDICT_LEVEL = { clash: 'bad', marginal: 'warn', workable: 'good', comfortable: 'good' };
  var VERDICT_TEXT = {
    clash: 'Clash: signals overlap or a phantom signal lands on a pilot. Take turns instead.',
    marginal: 'Marginal: it may work on a good day. Expect some glitches.',
    workable: 'Workable: about the most that fit in India’s band.',
    comfortable: 'Comfortable: plenty of room.'
  };
  function verdictMessage(rep, count) {
    if (!rep.legal) {
      return {
        level: 'bad',
        text: 'Not usable in India: ' + rep.outOfBand + ' of ' + count + ' channels are outside the licence-free band. (Spacing alone would be ' + rep.verdict + '.)'
      };
    }
    return { level: VERDICT_LEVEL[rep.verdict], text: VERDICT_TEXT[rep.verdict] };
  }

  // The note under the "Channels" output, built as a list of sentences so no full stop is ever doubled.
  function planNote(kind, pl, rep) {
    var parts = [pl.label + (kind === 'even' ? ' (always 3 pilots)' : '')];
    if (kind === 'best' && pl.ties > 1) parts.push('One of ' + pl.ties + ' equally good sets');
    if (kind === 'best' && rep.verdict === 'clash') parts.push('No set works for this many: take turns');
    parts.push('Frequencies in MHz: ' + pl.freqs.join(', '));
    return parts.join('. ') + '.';
  }

  // Accessible name for the canvas: the general description plus what it shows now.
  function canvasLabel(base, pl, rep) {
    return base + ' Now showing ' + pl.names.join(', ') + ' at ' + pl.freqs.join(', ') + ' megahertz; ' +
      rep.products.length + ' phantom signals' + (rep.legal ? '.' : '; ' + rep.outOfBand + ' channels outside India’s band.');
  }

  var api = {
    BAND_LO: BAND_LO, BAND_HI: BAND_HI, ANALOG_WIDTH: ANALOG_WIDTH, CHANNELS: CHANNELS, IMDC: IMDC,
    inBand: inBand, legalChannels: legalChannels, imdProducts: imdProducts, minSpacing: minSpacing, imdGap: imdGap,
    clearance: clearance, verdict: verdict, bestSet: bestSet, plan: plan, report: report,
    verdictMessage: verdictMessage, planNote: planNote, canvasLabel: canvasLabel
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  var g = root || {};
  g.FPV = g.FPV || {};
  g.FPV.communityModel = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
