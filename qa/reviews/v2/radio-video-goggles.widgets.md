# Ch5 Radio, video and goggles: interactives review (engineering)

Reviewed 27 Nov 2026. Scope: `#range-widget` (the only interactive in the chapter; no other inline scripts).
Files: `site/chapters/radio-video-goggles/link-budget.model.js`, `link-budget.js`, `link-budget.model.test.js`.
Checks run: `node tools/test.js` 173/173 pass; `node tools/smoke.js ... --widths 360 --viewport-only` x3 (no console errors, no overflow, widget 342 px inside 342 px, selects and sliders 310x44).

## Verdicts
- **Range, power and terrain (`#range-widget`): PASS with fixes.** Maths matches dossier K1-K18 (FSPL, Fresnel, knife-edge, ELRS limits -105/-108/-112/-123, polarisation -3/-20, body about -15). Zones match the turn-back table. No high issues; two medium issues are about absurd readouts and unstated chart assumptions.

## Findings

1. **medium** · `link-budget.js` `rng.set(fmt.num(Math.round(M.freeSpaceRangeM(...)), 0), ...)` · Open-field range prints absurd values in metres: default 12,525 m (matches dossier 12.5 km, good) but 915 MHz gives "1,84,748 m" and 1 W + 12 dB gives "99,492 m". Beyond the horizon and VLOS, and hard to read in metres. Fix: show km above 1,000 m and cap with words:
   `var rm = M.freeSpaceRangeM(openQ, L.sens, 10); rng.set(rm >= 1000 ? fmt.num(rm/1000, rm >= 10000 ? 0 : 1) : fmt.num(Math.round(rm), 0), null, rm > 20000 ? 'free-space maths only; beyond the horizon and your sight, not a plan' : 'ignores the ridge; not a plan, see the text');` and set the output unit dynamically (or use the `unit:''` output and put "km"/"m" in the text).

2. **medium** · `link-budget.js` chart loop `M.receivedDbm(q, m)` for m = 100..5000 · The ridge is re-placed at the midpoint of every distance on the curve, with the same height. So the chart is not "terrain at a fixed place", and a +10 m ridge at 100 m looks the same as a mile-long hill. This is never told to the reader (fallback, figcaption and nerd box say only "a ridge", the model comment says "sits in the middle of the path"). Fix: add one sentence under the controls or in the figcaption, "The ridge always sits halfway between you and the drone, so the curve shows a ridge that moves with the drone." Alternative fix: pin the ridge at the current distance's midpoint and draw the curve with the ridge only for distances beyond it (`ridgeAt = d/2; loss only when m > ridgeAt*2`) , with the d1/d2 computed from the fixed position.

3. **medium** · `link-budget.js` zone messages for `video58` · The Fly/Amber/Red wording and the 10/15 dB rule come from ELRS's cliff behaviour. Analog video degrades gradually (snow and then loss), so "Red: turn back now" at a made-up -90 dBm reads as an authority it does not have. The page says the video value is illustrative, but the output does not. Fix: in `LINKS.video58` add `note: 'Picture gets snowy gradually; the colours are a teaching rule, not a spec'` and append it to the `msg` when `v[0] === 'video58'`.

4. **low** · `link-budget.model.js` `knifeEdgeLoss` · Discontinuity at v = -0.7: the formula gives about 0.5 dB just above the cut-off, then 0 below. The test tolerance of 0.6 at 60% clearance hides it. Fix: `return v <= -0.7 ? 0 : Math.max(0, ...)` is not enough; either leave it (standard ITU practice) and add a test `near(M.knifeEdgeLoss(h_at_v_-0.69,...), 0.5, 0.2)` plus a comment, or taper: `if (v <= -0.78) return 0;` (the formula crosses 0 at v of about -0.78).

5. **low** · `link-budget.model.js` `receivedDbm`/`knifeEdgeLoss` · `distM = 0` with a ridge gives NaN (d1 = d2 = 0 divides by zero in v). Unreachable now (slider min 100) and the display would show an en dash, but the model is exported and tested as pure. Fix: in `receivedDbm`, `var d = Math.max(distM, 1);` and use `d` for the ridge too; add a test `assert.ok(isFinite(M.receivedDbm({powerMw:100,fMHz:2400,ridgeH:5}, 0)))`.

6. **low** · `link-budget.model.test.js` coverage gaps · (a) `zone(10)` boundary (expected 'amber') and `zone(14.99)`; (b) `freeSpaceRangeM` with `gainDb`, `extraLossDb` (+6 dB gain doubles range; -15 dB body cuts it 5.6x); (c) dossier worked example: 100 mW, 2 dBi each end, -108 dBm, 10 dB margin gives about 12.5 km at 2.4 GHz (dossier rf-antennas §realistic range), widget default gain is 4 so assert `freeSpaceRangeM({powerMw:100,fMHz:2400,gainDb:4,extraLossDb:0},-108,10)` is within 12,400 to 12,650; (d) `receivedDbm` with `ridgeH` undefined/null equals no ridge; (e) a test that the zone and `LINKS` table in `link-budget.js` agree with the page's table (limits -105/-108/-112; 915 MHz -123). The `LINKS` table lives in the untested UI file; moving it into the model (`M.LINKS`) would make (e) testable.

7. **low** · `link-budget.js` `W.bind` callback, link switch · Switching link resets power to that link's default and returns early, relying on `power.set` to trigger a re-run. It works (verified: video gives 25 mW defaults, outputs updated), but any manual power choice is silently lost on every link change. Fix: mention it in the select's note, or drop the reset and keep the user's power (the label already shows mW).

8. **low** · Options list · Power choices go to 1,000 mW for all links including 5.8 GHz analog video and 915 MHz. 915 MHz is not a legal ELRS band in India (IN866 is the Indian region; the label says "physics only", which is fine) and 1 W on video is far above typical or legal hobby levels. Suggest limiting video options to 25/100/250/500 mW, or confirm against the india-wireless-wpc dossier. Not an arithmetic fault.

9. **low** · `fz` output · The label "Ridge versus first Fresnel zone" with `unit: ''` is fine, but at exactly ridge 0 m the text says "Edging in: 6.0 dB lost" (correct), and for ridge slightly negative with clearance under 60% it can say "Edging in: 0.0 dB lost", which reads oddly. Fix: when `loss < 0.5` and `clear < 60` say 'Touching the zone: under 1 dB lost'.

10. **low** · Display of the margin at the lost boundary · Margin of -0.4 dB renders as "0 dB" (fmt.num drops the minus on zero after rounding) while the message says "link lost". Fix: for `z === 'lost'` use `fmt.num(Math.min(margin, -1), 0)` or show one decimal (`fmt.num(margin, 1)`).

11. **low** · Touch targets · Smoke notes the toggle's real checkbox as 1x1 (visually hidden input; the label is the target). Not measured separately: verify the label row is at least 44 px high in `widgets.js` toggle CSS. The 20x20 inputs in the smoke note are the quiz radios, not this widget.

## Checked and fine
- Units and orders of magnitude: dBm, dB, m and km consistent; FSPL 100.0 dB at 2.4 GHz 1 km; default signal -76 dBm and margin 32 dB match the nerd-box worked example exactly.
- Extremes: 5 km with a +30 m ridge gives -113 dBm and "link lost"; 100 m gives -56 dBm; max power and gain gives -72 dBm at 5 km. All finite, signs correct, chart clamps at -130 and the marker follows.
- Indian number format used via `fmt.num` ("1,84,748", "12,525"). Dossier limits and the page's turn-back table agree (limit +15 start back, +10 turn now).
- Assumptions stated: ELRS values sourced, analog limit marked illustrative, "model, not a promise" safety callout, VLOS note. Missing: the ridge-at-midpoint assumption (finding 2) and gain being the sum of both ends in dBi (the label says "both ends added").
- No-JS fallback gives the gist (6 dB per doubling, 6 to 25 dB ridge cost, turn back at 10 to 15 dB margin). Outputs sit in an `aria-live="polite"` region; the chart has an accessible name that reports its end values; all controls have labels; colours always come with words.
- Phone at 360 px: no console errors, no horizontal overflow, outputs update on every control change.

## Counts
high 0 · medium 3 · low 8
