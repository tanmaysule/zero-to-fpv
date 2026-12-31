# Engineering review: chapter 1 interactives (world-of-drones)

Reviewer lens: correctness, tests, phone behaviour, fallback and accessibility. Date: 27 Nov 2026.
Checks run: `node tools/test.js` (173 pass, 0 fail); `node tools/smoke.js ... --widths 360 --viewport-only` x2 with `--eval` driving every preset, pack and slider extremes (no console errors, no overflow, scrollWidth 360).

## Verdicts (one interactive)

- **Weigh your drone (`#weigh-widget`)**: REVISE. Constants and class boundaries match the dossiers and Rule 5, but the readout notes go stale after changing inputs (shows false facts), so one high-severity fix is needed.

## Findings

1. **HIGH** · `world-of-drones/world-of-drones.js`, the `W.bind` callback (`outW.set(...)` and `outH.set(...)`) · Readout notes are never cleared. `W.output().set` only updates the note when `note != null` (widgets.js:200), and the code passes `null` for "no note". Reproduced at 360 px: choose DJI Mini 5 Pro, then Explorer LR4 with the Li-ion pack: "All-up weight 365.0 g, Maker says plus or minus 4 g" stays on screen, which is false for the Explorer (tolerance 0). Likewise "Over the line by 36 g" stays after switching from Cinelog 850 mAh back to 550 mAh while headroom reads +1.0 g (green). Fix: pass an empty string instead of null:
   `outW.set(fmt.num(r.auw, 1), null, r.tolerance ? 'Maker says plus or minus ' + r.tolerance + ' g' : '');`
   `outH.set(fmt.num(r.headroom, 1), level, r.headroom < 0 ? 'Over the line by ' + fmt.num(-r.headroom, 1) + ' g' : '');`
   (the class note already always gets a string, so it is fine). Add a smoke/eval check or a note in the test list that note text is empty for tolerance 0.

2. **MEDIUM** · `world-of-drones.js` · The `approx: true` flag on the Li-ion pack (model.js line 38) is never used. The result reads "365.0 g" and "Room left -115.0 g" as if exact, yet the dossier says "about 365 g" and the pack weight is derived from a rounded figure. Fix: in the bind callback, `var approx = M.PRESETS[presetId].packs.filter(function (k) { return k.id === packId; })[0].approx;` (or return `pack.approx` from `evaluate`, which already returns `pack`: use `r.pack.approx`), then pass the note `'Approximate: this pack weight is a reviewer figure'` when true, and in the chart label append "(approx.)" for that bar.

3. **MEDIUM** · assumptions not stated to the reader · (a) The presets already include the stock camera (O4 Pro / built-in), but the slider is labelled "Extra gear you add (camera, antenna, guards)", which invites double counting a camera. Fix label: `'Extra gear on top of this kit (action camera, antenna, prop guard)'`. (b) The model treats the 250 g line as the all-up weight including battery and payload (correct per Rule 5), but the widget never says "including battery and anything attached"; add to the class note or the `figcaption`: "Rule 5 counts the whole take-off weight, payload included." (c) Maker tolerance ±4 g is applied to the Mini 5 Pro only; the other presets show a hard class although a real unit varies by a few grams. The caption's "weigh yours" covers it; optionally add a ±3 g generic note on the near-line cases (headroom under 10 g already turns amber).

4. **MEDIUM** · tests · `world-of-drones.model.test.js` misses the risky edges: (a) `classWithTolerance` boundaries: `{250, tol 4}` uncertain, `{246, 4}` certain nano, `{246.1, 4}` uncertain, `{254, 4}` uncertain, `{254.1, 4}` certain micro; (b) Mini 5 Pro headroom `0.1` and the plus pack headroom `-45.7` (float rounding via `round1`); (c) `classify(NaN)` currently returns Large and `allUpWeight(1, 1, NaN)` is fine only because of `|| 0`; `classify(NaN)` should not return a class; (d) `evaluate('nope', ...)` throws TypeError (guarded only by the UI); (e) the Li-ion `approx` flag. Suggested guard: in `classify`, `if (!(grams >= 0)) return null;` plus a test, or document that inputs are validated by the slider (min 0, max 120).

5. **LOW** · `world-of-drones.js` · `fmt.num(r.auw, 1)` prints integers as "249.0" and "365.0", implying decimal precision the sources do not have (only the Mini 5 Pro has a real decimal). Fix: `var n = function (x) { return fmt.num(x, Number.isInteger(x) ? 0 : 1); };` and use `n()` for weight, headroom, and "Over the line by". Keeps "249.9" and "0.1" but shows "249", "286".

6. **LOW** · `world-of-drones.js` · `syncPacks` runs inside the bind callback and calls `pack.set(...)`, which emits and schedules a second run (harmless double render, but it re-enters bind). Fix: set `pack.input.value` directly (and skip `pack.set`), since the same callback already reads `pack.value` fallback logic. Also `W.select`'s option list is rebuilt with `innerHTML = ''`, which drops focus if the reader is on the pack select in some browsers; here it only happens on the preset change, so low risk.

7. **LOW** · chart · The dropdown shows "4S Li-ion (about 30 min)" while the bar label strips the parenthesis with a regex, so the chart and dropdown differ. Cleaner: add a `short` field to each pack in the model (`short: '4S Li-ion'`) and use `k.short || k.label`. Also add a per-bar note that the Mini 5 Pro "Battery Plus" is derived (249.9 - 71.2 + 117, dossier key-facts K15, derived), and the dossier notes the Plus battery is not sold in the EU; check availability in India before the chapter implies it is an option.

8. **LOW** · accessibility, positive notes plus one gap · Good: controls have real labels (`<label for>`), the slider exposes `aria-valuetext` ("0 g"), outputs sit in an `aria-live="polite"` region, level colours are always accompanied by words, the chart SVG has an accessible name listing every bar and value, the fallback paragraph gives the gist (all weights and classes). Gap: with the note bug fixed, nothing else is needed; but the live region announces all three readouts on every slider tick, which is chatty. Optional: `aria-live` only on the class readout.

## Phone behaviour (360 px, headless)

- No JS errors, no failed loads, no horizontal overflow (scrollWidth = 360).
- Widget controls are 310 x 44 px (selects and slider meet 44 px). The smoke note about ten 20 x 20 inputs is from other page elements (quiz or checklist radios), outside this widget; it is for the page reviewer.
- Outputs update after changes (batched by `requestAnimationFrame`, so a synchronous read straight after a change sees old values; this is expected, not a bug).
- Extremes: Mini 5 Pro with +120 g gives 369.9 g, Micro, "-119.9 g"; Cinelog 850 +120 g gives 406 g; all plausible, no NaN, correct minus sign and Indian grouping (values are under 1,000 so grouping does not appear).

## Model correctness vs dossiers

- Rule 5 classes and top-inclusive boundaries (nano <= 250 g, micro <= 2 kg, small <= 25 kg, medium <= 150 kg) are right; weight includes payload.
- Presets match `fpv-subgenres` K9/K13 and `drone-sectors` K15/K26 and key-facts K15: Cinelog30 192/249/286 g, Explorer 171/239/266/~365 g, Mini 5 Pro 249.9 g +/- 4 g, Plus about 295.7 g (derived). Unit tests reproduce every published total.
- No divide-by-zero or sign problems; `round1` handles float error (178.7 + 71.2 = 249.9).

## Counts

high 1 · medium 3 · low 4
