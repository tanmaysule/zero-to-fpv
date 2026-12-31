# Widgets review: chapter 10, Buying and importing (27 Nov 2026)

Scope: one interactive, `#border-check` ("The border check"), in `site/chapters/buying-and-importing.html`, with `buying-and-importing/buying-and-importing.{model,js,model.test.js}`. No other widgets or inline scripts.
Checks run: `node tools/test.js` all pass (0 fail); `node tools/smoke.js ... --widths 360 --viewport-only` twice: no console errors, no overflow, 12 controls all labelled, every control row >= 44 px tall (the "input 1x1" smoke note is the visually hidden checkbox; its label is the target). Driving the controls with `--eval` updated total, allowance, duty and verdict correctly (tourist cart ₹26,028 gives allowance ₹25,000 and duty ₹360; adding the complete drone turns red with "No price"; frame + motors + stack gives amber with duty ₹0 under the ₹75,000 allowance). Outputs refresh one animation frame after a change (widgets.js `bind` uses rAF), so any scripted check must wait.

## Verdicts
- Border check (`#border-check`): PASS with minor fixes. Rules, constants and sums match the dossiers (35%, ₹75,000/₹25,000, Rule 2(a) kit reading, ₹5,000 penalty floor, DGFT 9 Feb 2022, 26.64 Wh, item prices from the landed-cost dossier B-rows). No NaN/negative/divide paths exist. One a11y gap and a few wording and test gaps below.

## Findings

1. MEDIUM · `buying-and-importing.js` line `box.setAttribute('role', 'note')` · The verdict (the main result: red/amber/green headline and reasons) sits in `p.view`, outside the `aria-live="polite"` `.widget__outputs` region, so a screen-reader user who toggles an item hears the duty figure change but never the verdict. Fix: `box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');` (replace the `role="note"` line). Rebuilding `body` via `textContent = ''` is fine for live regions.

2. MEDIUM · `buying-and-importing.model.js` `evaluate`, `ok` branch (headline "Lawful in principle: these are components.") · A cart of only a LiPo, or only radios/goggles/VTX, is shown green. The dossier says LiPos are practically unobtainable by parcel and radios raise a WPC question; green plus "Lawful in principle" reads as a go-ahead. The notes qualify it, but the colour and headline do not. Fix: when `cart.battery` and route is parcel, or when `radioKind`, set level `'risky'` (amber, title "Amber: check first") with headline "Allowed in principle, but check the extras below.", or at least change the ok headline to "Components are allowed in principle. Read the notes below." and keep green only for the no-battery, no-radio case. Add tests for it.

3. MEDIUM · `buying-and-importing.js` output labels · The third output is labelled "Duty at 35% of the excess" on every route. On the parcel route it reads "Paid before delivery" (not a 35% figure) and, for a complete drone, "No price". A reader sees a label that is false for that route. Fix: set the label dynamically, e.g. `oDuty.label.textContent = r.route === 'baggage' ? 'Baggage duty (35% of the excess)' : 'Parcel duty'` (check the W.output handle for the label node), or rename to "Duty" and put the 35% in the note.

4. LOW · assumption not told to the reader · The allowance applies to everything the friend brings back (the dossier: "covers all"; `buying-abroad-friend-import` section 4), but the model only counts this cart, so ₹0 duty can mislead a friend who also buys a phone. The note "Per person. It cannot be pooled." is good. Fix: change the note to `'Per person, and shared with everything else your friend brings. It cannot be pooled.'`

5. LOW · model, kit risk with baggage · For `risky` carts on the baggage route the duty (e.g. ₹0, "Within the allowance") is shown as if the cart were clear. Fix: in the `.js`, when `r.level === 'risky'` add to the duty note " Duty is the smaller worry: a kit may be treated as a prohibited drone." (or show "If allowed: ₹x").

6. LOW · duty base · Duty is computed on Indian shop prices, the page says so ("standing in for the invoice value", status-note "Real customs value goods itself"), so no change needed, but the output label "Value of the cart (Indian shop prices)" would benefit from a note: `oTotal.set(..., null, 'Customs uses the invoice value, so this is an estimate.')`.

7. LOW · inputs irrelevant on parcel route · The "Your friend is (baggage only)" select stays active when the route is parcel. Not wrong (label says so) but it invites fiddling that does nothing. Fix: disable it when route is parcel (`status.input.disabled = v[0] !== 'baggage'` inside bind, if the control exposes its input) or leave as is.

8. LOW · item mix · "Complete drone (BNF or PNP whoop or quad)" is priced ₹19,999 (a whoop BNF from the customs dossier) while the parts are 5-inch parts (frame ₹3,999, stack ₹7,499, motors ₹6,300). Harmless for the lesson, but a note in the model comment or the item label ("Complete drone, e.g. a BNF whoop") makes the price honest.

9. LOW · tests (`buying-and-importing.model.test.js`) · Core relationships are covered (stop on both routes, kit, 35% duty, tourist vs resident against dossier examples B and C, parcel has no allowance, Wh). Missing edge cases worth adding:
   - complete + frame + motors + stack still returns `stop` (precedence).
   - `baggageDuty(allowance, allowance)` is `{excess:0,duty:0}` (boundary), and `baggageDuty(24879+25000, 25000)` rounds to 8708 (dossier example B exactly: ₹24,879 excess gives ₹8,708).
   - unknown/undefined status falls back to resident (₹75,000); `evaluate(null)` and `evaluate(undefined, ...)` give `empty`.
   - totals: full cart sum equals the sum of `ITEMS` values; ITEMS ids unique.
   - notes: baggage + battery mentions "26.6 Wh"; parcel + battery mentions LiPos; radio item adds the WPC note; baggage + stop has `duty === null`.
   - risky on baggage returns a numeric duty.
   Example: `test('dossier example B rounds to 8708', () => assert.strictEqual(M.baggageDuty(49879, 25000).duty, 8708));`

10. LOW · fallback and static content · The no-JS fallback gives the gist (red/amber/green, ₹75,000/₹25,000, 35%) in plain text, and the figure is named by `aria-labelledby`. It omits the parcel route ("no allowance for parcels, duty paid before delivery"). Fix: append "By courier or post there is no allowance; you pay duty before delivery."

11. LOW · hard-coded constants duplicated in prose · Model strings embed "9 Feb 2022", "Rs 5,000" and "35%" (in the output label in the .js) separately from `DUTY_RATE`. If the rate changes the label stays stale. Fix: build the label from `Math.round(M.DUTY_RATE * 100) + '%'`. Note the model uses "Rs" in comments but ₹ in UI, which is fine.

## Counts
High 0 · Medium 3 · Low 8
