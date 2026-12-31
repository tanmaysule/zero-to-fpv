# Chapter 8 "Where you can fly": interactive review (engineering)

Reviewed 27 Nov 2026. Files: site/chapters/where-you-can-fly.html, where-you-can-fly/airspace.model.js, airspace.js, airspace.model.test.js. The chapter has ONE interactive. `node tools/test.js`: 173/173 pass. Smoke at 360 px: no console errors, no overflow (scrollWidth 360).

## Verdicts
- **Airport rings (#airport-rings): PASS with fixes.** Bands, heights and the "another red zone overrides" rule match dossier K7-K9 and the zone table; no NaN or divide-by-zero paths; works on a phone and updates live (checked by setting inputs via --eval: 0 km/0 ft gives Red, 16 km/500 ft gives Yellow above 400 ft, 6 km gives Yellow, the toggle gives Red). Findings below are about permission wording for non-airport red zones, one confusing readout and thin tests.

## Findings

1. **medium · airspace.model.js PERMISSION.red, airspace.js permOut ("Central Govt only") · wording is airport-specific but also shown when the "another red zone" toggle is on.** Dossier (permission section): in an airport red zone, ATC and air-defence clearance follow only after Central Government permission; for other red zones the approver is the person who created the zone (state police for a 96-hour temporary zone, the defence unit, and so on), with MoCA also involved for some. A reader who switches on a Pune-style temporary red zone is told only the Central Government can allow it. Fix: split the text by cause. In `classify`, set `permission` for the `other` branch to `'The agency that drew the zone must agree (police for a temporary zone, the defence unit for a defence site). For a hobbyist, treat red as no.'`; in airspace.js use `r.zone === 'red' ? (v[2] ? 'Zone owner only' : 'Central Govt only')`. Add a test that the `otherRed` permission text differs from the airport-red one.

2. **medium · airspace.model.test.js · key invariants and exact boundaries are untested.** Missing: (a) boundary at exactly 5, 8, 12 km at h = 0 (red/yellow flip at 5; 8 and 12 flip the ceiling); (b) `band()` is exported but never tested; (c) the invariant that `classify().zone === 'green'` exactly when `heightFt <= greenCeilingFt(d, other)` and `ceilingFt > 0`, which ties ceiling to colour across all bands. Fix, add:
   ```js
   test('colour and ceiling agree everywhere', () => {
     for (const d of [0, 4.99, 5, 7.99, 8, 11.99, 12, 40]) for (const h of [0, 199, 200, 201, 399, 400, 401, 1000]) {
       const r = M.classify({ distKm: d, heightFt: h });
       assert.strictEqual(r.zone === 'green', r.ceilingFt > 0 && h <= r.ceilingFt, d + ' km ' + h + ' ft');
     }
   });
   test('band edges', () => { assert.deepStrictEqual([4.99, 5, 7.99, 8, 11.99, 12].map(M.band), ['red', 'yellow', 'yellow', 'low-green', 'low-green', 'open']); });
   ```
   Also test `ftToM(200)` rounds to 61 (the page shows "= 61 m").

3. **low · airspace.js ceilOut · "Highest no-permission height here" shows 400 ft while the colour reads Yellow** (e.g. 16 km, 500 ft). Correct, but a beginner may read it as contradictory. Fix: when `r.zone === 'yellow' && r.ceilingFt`, set the note to `'You are above it. Come down to ' + r.ceilingFt + ' ft or ask for permission.'` instead of the metre conversion alone (keep the metres: `'= ' + m + ' m. You are above it.'`).

4. **low · airspace.js · unit sticks to the number: readout shows "200ft", "0ft".** Seen in the output text at 360 px. If the CSS adds no gap, pass the unit with a thin space or check `.output__unit` has `margin-left`. Fix: in site CSS `.output__unit{margin-left:.25em}` (shared component, so check with the framework owner), or use `ceilOut.set(fmt.num(r.ceilingFt,0)+' ', ...)` as a local workaround.

5. **low · airspace.js stage label and page text · assumptions not all stated to the reader.** The model assumes (a) a point-sized airport with circular bands (only the nerd box mentions this), (b) distances from the airport perimeter (slider says "boundary", good), (c) heights above the ground directly below (slider says "above the ground", but the dossier flags sloping ground as unconfirmed, and the code comment marks it UNCERTAIN). Fix: add one sentence to the figcaption: "Real bands follow the airport's outline, not a circle, so always check the DigitalSky map; heights are above the ground below the drone." Also say "typical" is not needed; just state this.

6. **low · airspace.js stage `label` (canvas role=img) is static** and does not describe the dot or the "another red zone" state. Not a blocker because the polite live outputs carry the result and the sliders have `aria-valuetext` ("16.0 km", "500 ft"). Optional: set `stage` label text at the end of the bind callback if W.stage exposes it, e.g. `'... Your dot is at ' + v[0] + ' km and ' + v[1] + ' ft: ' + label + '.'`.

7. **low · airspace.js · toggle label is long (66 px tall at 360 px, 310 px wide).** Fine for the target (touch area is the whole label), but shorten to "Also inside another red zone" and move the examples to the figcaption to keep the controls compact on a phone.

## Checks that passed
- Units and orders of magnitude: 5/8/12 km, 200/400 ft, 3.28084 ft per m; 200 ft shows 61 m, 400 ft shows 122 m (page tables say 60 and 120 m, the rule's own rounding; fine, but 61 vs 60 may look inconsistent, covered by note in finding 3 if desired).
- Bad input (NaN, negative, missing object) is coerced to 0, which gives Red: safe default.
- Nerd-box arithmetic (452 / 78.5 / 122.5 / 251 km2; 132.5 / 285 / 576 km2 for a 4 x 1 km airfield) re-computed and correct.
- Touch targets: sliders 310 x 44, toggle label 310 x 67. The smoke note on "input 20x20" refers to other page controls (table sort / quiz radios), not this widget.
- No-JS fallback states all four bands, the 200/400 ft heights and the override rule: gist is complete.
- Accessibility: fieldset-style labels tied to sliders, `aria-valuetext` present, outputs are `aria-live="polite"`, colour is always paired with the words Green/Yellow/Red. No Indian-format numbers are involved (all values under 1,000).
