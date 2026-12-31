# Widget review: chapter 7, Indian drone law (engineering reviewer)

Reviewed 27 Nov 2026. Files: site/chapters/indian-drone-law.html (widget at line 119), site/chapters/indian-drone-law/indian-drone-law.{model.js,js,css,model.test.js}. No inline script. `node tools/test.js`: 173 pass, 0 fail. Smoke at 360 px (1 run): no console errors, no failed loads, scrollWidth 360, all widget controls 44 px high, output reads "220 g / Nano (250 g or less). 30 g under the nano line.", 6 verdict rows rendered.

## Verdicts (one interactive)
- **"What does my quad need?" (#law-widget): PASS with minor fixes.** Model matches the dossiers (Rule 5 classes, 13(2), 36, 44 proviso, 30, goggles/VLOS reasoning, UIN suspension). No NaN or divide-by-zero paths. Main issues are screen-reader chatter, a thin test net around the UI wording, and one UIN sentence that is slightly absolute.

## Findings

**Medium · indian-drone-law.js:44-45, 65 (`list.setAttribute('aria-live','polite')`, `list.innerHTML = ''`)** · The whole verdict list is a live region and is rebuilt on every slider tick (W.bind fires on each input). A screen-reader user dragging the weight slider gets all six rows re-announced repeatedly, including the static "Always" and UIN rows. The output block already has its own aria-live (widgets.js:107). Fix: keep `aria-live` off the list (`list.removeAttribute('aria-live')`, give it `aria-label="Verdicts for this quad"`), and put a one-line change summary into the existing live output note, e.g. in draw(): build `var gist = r.rows.filter(function(x){return x.level==='bad'}).map(function(x){return x.label}).join(', ')` and pass `r.classLabel + '. ' + note + '. Needed: ' + (gist || 'nothing extra') + '.'` as the note. Alternatively diff rows and replace only `li`s whose text changed.

**Medium · indian-drone-law.model.js, uin row (text at "no routine way to get one")** · The dossier (india-registration-uin-egca §3.3) records one open door: DGCA's notice lets applicants for "locally manufactured non-TC UAS (Nano/Model; under Rule 13)" email drone.dgca@gov.in. "No routine way" is defensible but the row gives a beginner nothing to act on, and the page text at html:164 presumably covers it. Fix: append " A narrow e-mail route exists for locally made nano or model drones; see the registration section." Keep the "as of 15 Nov 2026" stamp.

**Low · tests (indian-drone-law.model.test.js)** · Gaps, all cheap to add:
1. `evaluate` at exactly 250 g: `cls 'nano'`, `nanoMargin 0`; and 250.1 not reachable by UI but 255 gives `-5`.
2. `goggles` row for all four cases (nano or micro, with or without spotter), plus `tc` for goggles on a nano (must stay `good`, even with `purpose:'paid'`).
3. Medium and large: `tc` is `bad` ("stops at 25 kg") and `rpc` is `bad`; a small (2-25 kg) fun flight with no goggles gives `tc` `good` (model) while `rpc` is `bad`.
4. Precedence: `paid` beats goggles in `tc` text (paid + goggles + micro gives the "monetised" text, not the goggles text).
5. Insurance: `warn` for micro and above, `good` for nano.
6. Non-finite input: `bare: Infinity` and `bare: NaN` should not throw (Infinity currently yields 'large' and a non-finite `nanoMargin`; harmless in the UI because sliders are bounded, but pin the behaviour or clamp with `Math.min(Number(x), 1e6)`).
7. The tag-word mapping in indian-drone-law.js:57-62 is untested and tangled (ternary plus two overrides). Move it into the model as `tag` on each row (`tc/rpc bad: 'Needed'`, `tc warn: 'Unsettled'`, `insurance warn: 'Expected'`, `goggles warn: 'Careful'`, `goggles bad: 'Do not'`, `uin: 'Blocked'`, good: 'OK') and test it. Then the UI is `tag.textContent = row.tag`.

**Low · indian-drone-law.js:34-36 (slider ranges)** · Max weight is 1500+400+250 = 2150 g, so the "small" class is only reachable in the top 150 g and medium/large never. The widget's own copy never claims otherwise, but the rpc "over 2 kg" branch is nearly unreachable by the reader. Fix: either raise the bare max to 2500 (step 5 is still fine, 500 steps) or leave it and say in the hint "For a hobby FPV quad; heavier drones are covered in the table below."

**Low · indian-drone-law.js:30 (`nanoLbl.style.left = Math.min(70, ...)`)** · Dead clamp: `cap >= 500` means the line is never past 50%. Harmless; remove or leave a comment. Also the 0 g / "250 g: nano line" scale labels are `aria-hidden`; fine since the output note carries the same fact.

**Low · indian-drone-law.js:50 (`out.set(..., r.cls === 'nano' ? 'good' : 'warn', ...)`)** · A 260 g quad shows an amber "warn" weight readout though nothing is wrong with being micro. The word note says the class, so it is not colour-only, but amber reads as "problem". Consider `null` level for non-nano, or keep `warn` and say so in the figcaption. Judgement call.

**Low · assumptions stated to the reader** · The model's two non-obvious assumptions are written on the page: "as we read them on 15 November 2026" (html:117) and the Unsettled wording for goggles with a spotter. Not stated beside the widget: that "paid" means any monetisation (the select label does say "Paid, sponsored or monetised"), and that spotter only matters when goggles are on. Add to the spotter hint: "Only matters if you fly with goggles."

## Checks that passed
- Units and numbers: grams throughout; class boundaries match Rule 5 and tested at 250, 250.1, 2000, 2001, 25000, 25001, 150001. Sum is integers (step 5), no float drift. Output uses `fmt.num` (Indian grouping; no values reach 1,00,000 in UI).
- Insurance row: nano exempt, micro+ "Expected by implication" matches dossiers K3 and india-insurance-liability-privacy §3.1.
- Goggles: nano not prohibited, model drone goggles without spotter fails VLOS, with spotter "Unsettled" matches india-fpv-goggles-vlos-legality (K5, K10).
- Always row: zone check, permission in red/yellow, 48 h accident report incl. lost drone matches Rules 21, 22, 30 and the dossier.
- No-JS fallback (html:122) gives the gist (nano skips TC/RPC/insurance; micro non-commercial no RPC; goggles without spotter and paid lose the model exemption; registration/zones/accident report for all). Good. It does not mention that micro still needs insurance by implication; consider adding "Insurance is still expected above 250 g."
- Accessibility: controls are labelled by widgets.js (44 px, labels linked), verdict state is always in words (tag text plus label), figure has `aria-labelledby`, meter is decorative with the same facts in the output note. Page-level 20x20 checkbox/radio inputs seen by smoke belong to the quizzes, not this widget; the two widget toggles are 310x44 labels (their 1x1 inputs are visually hidden by the shared toggle component).
- Runs on file:// (UMD model, no modules or fetch), single global `FPVLaw`, guarded early return if FPV or model missing.

## Counts
high 0 · medium 2 · low 5 (tests, slider range, dead clamp, warn colour on micro, spotter hint/fallback wording)
