# Widget review: How a quad flies (chapter 3)

Checks run: `node tools/test.js` (173 pass, 0 fail); `node tools/smoke.js ... --widths 360 --viewport-only` x3 (no console errors, no overflow, scrollWidth 360; sliders 310x44, labelled, `aria-valuetext` set, outputs in an `aria-live="polite"` region). Extreme inputs driven with `--eval` (sliders need an `input` event plus ~150 ms wait before the outputs repaint).

Only one interactive exists in this chapter.

- **tilt-widget (Tilt, thrust and sideways push): PASS with fixes.** Model matches the dossier (1/cos, g tan, arccos(1/TWR), g sqrt(TWR^2-1)); defaults give 1.15x, 23% (hover 20%), 5.7 m/s², 78°/48 m/s². Phone behaviour fine. Main defects: the thrust arrow is drawn off the canvas at steep tilts, and the "time to 10 m/s" and linear-throttle assumptions are under-stated.

Counts: high 0 · medium 3 · low 6.

## Findings

1. **medium · how-a-quad-flies.js, `draw` (lines ~27-29, 59)** · At 360 px the canvas is 310 px wide, so `unit` = 62 px and cx = 155. Thrust length is `min(ratio,6)*unit`. From about 67° tilt (ratio 2.5+) the arrow tip x = cx + sin(th)*T exceeds 310 and is clipped; at 85° it ends at x ≈ 525. The sideways dashed part and the "Thrust" label (x-clamped only in y) vanish exactly where the lesson says the drone is most extreme. The caption "to scale up to 6 × weight" is then false. Fix: after computing T, shrink the whole picture to fit and say so:
   `var maxX = w/2 - 44, maxY = cy - 18; var k = Math.min(1, maxX / Math.max(1e-6, Math.sin(th)*T), maxY / Math.max(1e-6, Math.cos(th)*T)); var scale = k*unit; T = Math.min(state.ratio, 6) * scale;` and draw Weight with `scale` too. Change the note to `'Arrows to scale with each other'`. Also clamp the label x: `Math.max(8, Math.min(w-8, tx+8))`.

2. **medium · how-a-quad-flies.js, oSide note (line ~83)** · "to reach 10 m/s takes 0.1 s" (85°, 112 m/s², 11 g) and 0.6 s at 60° are unrealistic: no drag, no motor spin-up, no tilt-in time, and the constant-tilt assumption. Beginners will read it as fact. Fix: drop the time-to-speed note, or label it `'ignoring air drag and motor spin-up, 10 m/s would take ' + ... + ' s'` and cap the display (`t < 0.5 ? 'under half a second' : ...`). Add one line under the figure (figcaption or `.ctl__hint`): "Assumes thrust points along the frame's up axis, no air drag, and thrust that rises in a straight line with throttle."

3. **medium · how-a-quad-flies.js, oThrottle note and label** · Hover note "Hovering level needs about 20%" for 5:1 is the linear estimate. Dossier (§3.2, K-list) says real powerful quads hover around 25% or lower, and "Hover is at 50% throttle" is a named myth, so the number is only a first estimate. "(estimate)" is in the label but the reason is not given. Fix: note text `'Hovering level: roughly ' + pct + '% (straight-line estimate; real motors differ, so measure yours in the OSD)'`. Keep it short for 360 px.

4. **low · model.js `throttleShare` / `canHoldHeight` + widget `Math.round(share*100)`** · Share 100.1-100.49% rounds to "100" yet is coloured bad with "More than 100%: impossible, so it sinks" (e.g. TWR 1.5, tilt 49-50: share 1.0165 shows 102, but TWR 12 near the edge can show 100). Cosmetic but contradictory. Fix: `var pct = share > 1 ? Math.ceil(share*100) : Math.round(share*100)`; if `ok` and pct would read 100 while share<1, fine. Use the same `pct` for the chart marker.

5. **low · widget drone-weight slider** · Weight only changes the grams in the first note; no output or picture changes and "Steepest tilt" ignores it, which is physically right but may look like a dead control. Fix: show max thrust too, `'needs ' + g + ' g of total thrust; at ' + twr + ':1 this drone can make ' + fmt.num(twr*wt,0) + ' g'` (both numbers, makes the TWR meaning concrete), or add a hint "Weight changes only the grams below; the ratios do not depend on it."

6. **low · slider range** · TWR max is 12, dossier racing band is 10:1 to 14:1 (and interactive spec says 1.5 to 14). Fix: `max: 14` (step 0.5 stays). Also the figcaption/outputs never show the feel band even though `M.band()` exists and the dossier asks for the "harder to control" warning. Add `oBand` output or put `band(twr)` in the TWR slider hint (Oscar Liang's bands, cite [S2] already used in the page). If bands are not wanted here, `band`, `twrFrom`, `climbAccel` are currently unused by this page's script (check the later TWR section before removing).

7. **low · model.test.js** · Missing: `band` exact boundaries (2, 4, 5, 10); `throttleShare` at 85° (≈11.47/twr) and its monotonic rise; `hoverShare` extreme (twr small/0 returns Infinity: guard `twr > 0 ? 1/twr : Infinity` and test it); negative or >=90° tilt (`thrustRatio(90)` ≈ 1.6e16, `canHoldHeight` false; fine for 85° slider cap but document the domain); `twrFrom` with weight 0 (Infinity) and `motors` 0 falling back to 4 via `||`. No rounding/format test of the widget strings; consider testing the pct helper from finding 4. Fix: add one test per item above.

8. **low · dossier mismatch (not a page bug)** · quadcopter-flight-physics.md line ~166 gives "83° (TWR 8): 79.9 m/s²" (rounded angle used), while the model and its test give 82.82° and 77.84 m/s², matching §8's 77.9. The model is right. Fix the dossier row to 82.8° / 77.8 so a later reviewer does not "correct" the code.

9. **low · accessibility / no-JS** · Fallback text is good and carries the gist (1.15x, 1.41x, 2x, 5.7 and 9.8 m/s², 2:1 cannot hold beyond 60°); the page table repeats it. Canvas has `label` and the chart has a summary name; outputs are live. Two small gaps: (a) `aria-live="polite"` on all four outputs re-announces every field on every slider tick (noisy for screen-reader users); consider announcing only the primary output, in widgets.js. (b) smoke lists ten 20x20 `input` touch targets: these are the 15 quiz radios elsewhere on the page, not the widget (all widget sliders are 310x44); confirm their label rows are >= 44 px tall (quiz component, outside this widget).

No NaN, negative or divide-by-zero outputs found within the slider ranges; Indian number format is not needed (largest value 1,147 g, comma grouping correct).
