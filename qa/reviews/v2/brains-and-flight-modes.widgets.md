# Chapter 6 widgets review: brains-and-flight-modes

Checks run: `node tools/test.js` 173/173 pass. `node tools/smoke.js ... --widths 360 --viewport-only` (3 runs): no console errors, no overflow (scrollWidth 360), outputs and chart update (after about 1 frame, so a synchronous read straight after setting a slider sees stale text).

## Verdicts
- `#release-demo` "What happens when you let go of the sticks?" (the only interactive; `actualRate` and `rollTime` in the model have no widget): REVISE. Mechanics, a11y and phone layout are fine; the model gives implausible Acro numbers, ignores wind in Acro, and the fallback and some labels do not match the default or extreme states.

## Findings

1. **medium** · model.js `acroDistance` + js `oAcro` · Wind has no effect on Acro. At tilt 0, speed 0, wind 8 the readout says Acro 0 m "Barely moving" while Angle says 36 m. Ground drift of an uncontrolled quad in 8 m/s wind is the same order in any mode. Fix: add the wind term, `return p.wind * t + p.speed * t + 0.5 * a * t * t` only if wind is defined as air speed relative to the ground (the quad moves with the air, so drift = wind*t plus the initial speed relative to the air). Simplest teaching version: Acro `d = wind*t + (speed - wind)*t + 0.5*a*t*t`. Update the nerd box. Add a test (tilt 0, wind 4, speed 4 gives 24 m at 6 s).

2. **medium** · model.js `acroDistance` · No drag or speed cap, so tilt 45 and speed 15 give 267 m with 74 m/s (266 km/h) at 6 s, faster than any quad flies. The prose admits "no drag" but the slider range makes the chart go far beyond reality, and the y-axis rescales. Fix: apply a terminal speed, e.g. add `var VMAX = 30; // m/s assumption` and compute with a speed-capped integration: `t1 = Math.max(0,(VMAX - p.speed)/a); if (t <= t1) return p.speed*t + 0.5*a*t*t; return p.speed*t1 + 0.5*a*t1*t1 + VMAX*(t - t1);` (if `p.speed >= VMAX` use `p.speed*t`). State "capped at about 30 m/s (108 km/h) in this demo" in the prose. Also max out the tilt slider at 30 or say so.

3. **medium** · html:202 (fallback) vs default state · Fallback says "roughly 100 m after six seconds" (that is speed 0, wind 0, tilt 30 = 102 m), but the live default (speed 5, wind 4) shows 132 m. A reader moving from no-JS to JS sees a contradiction. Fix: either set default speed to 0 and wind 0 (then Angle is 0 m and the chart is less interesting), or change the fallback to "…if you let go at a standstill in calm air, about 100 m away after six seconds; with 5 m/s forward speed, about 130 m." Also add Angle (about 25 m at default) numbers if wanted.

4. **medium** · js `oAcro.set` · Note and level are driven by `a > 30` regardless of cause. Tilt 0, speed 15, wind 8, no fix gives Acro 90 m "Still tilted, still accelerating", which is false at 0° tilt (it is just coasting). Tilt 5, speed 0 gives 15 m labelled "Barely moving". Fix: `var note = q.tiltDeg === 0 ? 'No tilt: just coasts on at its speed' : (a > 30 ? 'Still tilted, still accelerating' : 'Tilted, so it creeps away and keeps speeding up');` and drop the 'Barely moving' string, or use `q.tiltDeg === 0 && q.speed === 0 && q.wind === 0` for it.

5. **low** · js `oAngle.set` · Note "joins the wind" is shown even with wind 0, and level is `warn` only above 15 m. Fix: `q.wind === 0 ? 'Levels itself, then coasts to a stop' : '...joins the wind'`.

6. **low** · model.js `holdDistance` · Hold is `min(angle, 2)`, so a quad released at 15 m/s is shown stopping inside 2 m with no overshoot. The dossier (gps-failsafe-recovery K9) says position hold is abandoned if the quad cannot stay within 10 m of its start. Fix: return Angle's distance when `angleDistance(p, T) > 10` at any time in the window, or at least note on the output "assumes it was already stable when you let go"; add a test for speed 15 (hold gives up, matches Angle). The 1-2 m figure itself matches K7/K9 (official claim, stated as unmeasured in the prose, good).

7. **low** · model.js `acroDistance` · `p.tiltDeg` clamped to 0-80 but `speed`, `wind`, `t` are not validated: NaN or negative input propagates (NaN renders as "NaN m"). Not reachable from sliders. Fix (cheap): `function num(x){return isFinite(x)?x:0}` at the top of each function; clamp `t` to >= 0.

8. **low** · model.test.js · Missing tests: (a) wind in Acro (see 1); (b) `tiltDeg` over 80 clamps; (c) `holdDistance` equals Angle exactly when below radius and with `gpsOk` true and speed 0, wind 0 gives 0; (d) series monotonic non-decreasing; (e) default-state numbers quoted in the fallback (102 m at tilt 30, speed 0, wind 0, t 6; `Math.round(M.acroDistance({tiltDeg:30,speed:0,wind:0},6)) === 102`) so the fallback text cannot drift. Existing tests for rates, tau and radius are correct against the dossier table (70/670/0: 13, 185, 390, 670 deg/s).

9. **low** · model.js `actualRate`/`rollTime` · Exported and tested but used by no interactive on this page (the rates section is prose). Fix: either remove them or add the planned rates widget; if kept, note in a comment "used by the rates graph, not yet wired".

10. **low** · phone/a11y · Smoke note lists "touch targets < 44px: input 1x1, input 20x20 ..." These come from the visually-hidden switch checkbox (`input[role=switch]` 1x1) and 20x20 inputs elsewhere on the page (quiz radios, not this widget). The three sliders are 310x44, the switch is operable through its label, labelled, and the chart SVG has an accessible name containing the end values and an `aria-live` region exists. No fix needed beyond confirming the switch label row is at least 44 px tall (not measured, as this was outside the 3-run budget).

11. **low** · caption/prose · Assumptions are stated (no drag, tau 1.5 s assumed, hold 1-2 m unmeasured) but not that hold uses a fixed 2 m radius (the top of the range, so it is the pessimistic end) and that height is held in Acro (the 45° case would lose lift). Add one sentence after the existing simplifications paragraph.

Counts: high 0, medium 4, low 7.
