# Chapter 12 "Learning to fly": v2 change log

27 Nov 2026 · reviser: teacher (v2 pass) · binding: `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`.

## Numbers
- **Words (main path, expanders closed, no-JS fallback excluded):** prose **4,229 → 4,594**; with tables, quiz and flashcards 5,434 → 6,122. Expanders 121 → 963 words.
- **Header:** "About 15 minutes" → **"About 30 minutes"** (6,122 words incl. tables, quiz and cards at 200 wpm ≈ 31 min; prose alone ≈ 23 min).
- **Sources:** 42 → 46, renumbered in order of first citation (added: BetaFPV Aquila20 FPV Kit page, Oscar Liang's Aquila20 review, Oscar Liang's Pocket setup guide, Zbotic BetaFPV page, Unmanned Tech "Cinematic Trap"; dropped: BetaFPV Air65 II page, no longer cited). Re-checked sources re-dated to 27 Nov 2026.
- **Checks:** check-site, no errors in this chapter; tests 369 pass (chapter file 10 → 17 tests); smoke at 360 and 1280 px, both pass, no overflow.

## What changed
**Facts and legal (fact review #1–#17; CF-01/02/06/11/12/14/18/27/29/31/33/35/40/42/44/46/53/54):**
- The decision 002 §6 "Flying lawfully today" paragraph is used verbatim as a `callout--legal` in two places: right after the new short answer (`#flying-today`) and in `#where`, replacing the 15 Nov paraphrase that said "26 g". `#first-30` has a "Where these flights happen today" legal callout with step 2's indoor caveat. It links back to the full paragraph.
- The learner's whoop runs through the chapter: the Aquila20 kit with N, then S, then M modes (no Betaflight, no Acro Trainer); 2S LiHV packs; about 10 min per pack, with the timer at two-thirds (about 6½ min); landing at 3.5–3.6 V per cell (7.0–7.2 V); storage 3.80–3.85 V only if packs sit for more than about a week. Before the first power-up: VTX at 25 mW on B2–B7; bind to the Pocket on ELRS 3.x; failsafe test with the radio off and props off.
- Ladder figure: step 2 is "Aquila20, N then S mode, large clear room", step 5 is "Your own build: green zone, UIN only; 10–20 easy packs", step 6 is "5–10 sessions on that quad" (matching the route table). The `<desc>` and caption are updated.
- Every outdoor instruction now has a UIN condition: first-30 rows, "Before you leave" (map at digitalsky.aai.aero/digital-sky-map, Rules 21–22), `#where` ("When your drone holds a UIN…"), and the return-routine admin.
- Simulator hours: Oscar Liang now says "at least 5 to 10 hours"; the "10-hour floor" is gone; "some forum veterans say 20–30" added. The "100 crashes" claim is removed and the myth rewritten.
- The spotter callout is rewritten: the AMA rule, then nano versus over-250 g per CF-11; the Oscar Liang "buddy" citation, which the source no longer supports, is dropped. The energy comparison now uses the Day one chapter's figures (Aquila20 1.5 J against 290 J) and has moved into the nerd box.
- `#route-dji` is cut to about 65 words and says the route is closed in India. The simulator table is re-dated to 27 Nov, with VelociDrone at about ₹2,060, the WebFPV Steam edition at ₹509, and the Intel Mac note.
- Planner: CF-46 is stated ("can run later because it adds the monsoon") and every date is flagged as a skill date gated by registration. The seasons claim changes from "up to six months" to "three to four months, evening out over a slow path". Mumbai is labelled with the order dates and "renewed about monthly". The 38–43 h figure is labelled "our arithmetic".
- Banner is the exact v2 status note.

**Teaching (review #1–#19):**
- A "Short answer" callout after the hook answers Q11 first. "What you'll learn" bullet 1 is rewritten. `#route-acro` comes first, and the simulator-hours column is dropped from its table.
- Reordered: hook → short answer → `#how-long` → `#planner` → `#ladder` + `#drills` → `#angle-or-acro` → `#simulator`… → `#first-30` → `#where` → `#seasons` → `#stay`. The Mode 2 paragraph opens `#sim-radio`.
- `#first-30` is now an `ol.timeline` (phone-friendly). Its routine has a "Before the first power-up" step and links to the printable field cards.
- Moved to expanders, not deleted:
  - "How the planner works" (season factors and assumptions);
  - "Where the experts disagree";
  - "More on simulators" (StatCounter, GST, refunds, FPV.SkyDive, DJI simulators, the Oscar Liang round-up card);
  - the frame-time nerd box;
  - "Coming back after a break" (return routine and GetFPV card).
- Sim plan: five 30-minute sessions for eight weeks is about 20 h, the top of the 5–20 range, which matches the planner.
- `#when-wrong`: disarm first on the whoop, GPS Rescue later on a build, and battery per CF-42.
- Quiz rebuilt (5 questions, each option explained): Q1 is the readiness gate, not hours; a new planner question asks what brings the scenic flight forward; the flat/monsoon question has a fixed rationale; the video-loss question now says the whoop has no GPS.
- Flashcards `cards-learning` added (8 prediction cards).
- Jargon linked at first use. "Throttle limited" is cut, "tail-in/side-on" defined, and "RTX 2060-class" glossed as a gaming graphics card.
- Link cards: the Oscar Liang Pocket setup card replaces the EdgeTX card (EdgeTX stays as a source), and the Unmanned Tech "Cinematic Trap" card closes `#for-you`.
- `#for-you` is rewritten as Now → after the readiness test (Aquila20, GST invoice and DGFT authorisation, indoor caveat, "do not buy it yet" option) → build Build B and fly only with a UIN → scenic flight below about 2,000 m, linking `scenic-india.html#first-trip`.
- `#where` has the indoor grey-area sentence (#13).

**Interactive (widget review M1–M4, L1–L6; fact #13):**
- Default real sessions 1 → 2. The no-JS fallback now quotes model output: Mar–Dec 2027 at 2×8, Aug 2027–Nov 2028 at 1×8. The caption and "Two things to notice" are rewritten to match what the widget shows. Tests pin all of these.
- Air time per week was 4.5 min per pack (an Air65 II figure). It is now a 5–7 min range (two-thirds of the Aquila20's rating, or the sub-250 build flown gently) via a pure `airTimePerWeek()`. Tested.
- The stall hint was wrong when both inputs were present but tiny. It now uses a pure `stallReason()` and shows "more than five years away" in that case. Tested.
- Dead helpers `airMinutes` and `rollSeconds` are removed. `frameTimeMs`, `turnDiameter` and `impactJoules` now return NaN on zero or out-of-range input and are documented as static-number helpers. Tested.
- Added tests for the season effect (March against October), the quiz claim (a second session beats more simulator time), extreme inputs, garbage input and the 260-week cap.
- The table caption now says "Skill dates, not legal flight dates".

## Review points rejected or changed, and why
- **Teaching #3 and #4: "build your 5-inch… over 250 g".** Superseded by decision 002: the first build is the sub-250 g 3-inch analog (Build B), a nano drone. The spotter text follows CF-11, so it covers nano versus over 250 g.
- **Teaching #3: "a ready-made 1S analog whoop".** Superseded by decision 002: the Aquila20 kit (2S), with the switch rule left to other chapters.
- **Teaching #8: "3.1–3.2 V under load is normal" once you know your packs.** Rejected: CF-42 is binding (land at 3.5–3.6 V per cell), and the learner's whoop is 2S LiHV.
- **Teaching #14: use "30 g at 5 m/s, about 780 times".** Day one (v2) now uses the Aquila20 at 5 m/s (1.5 J) against 290 J, so we matched that chapter instead ("nearly 200 times").
- **Fact #6: "five sessions of 25 minutes… 17 hours".** We used teaching #7 (5 × 30 min = 20 h) so the plan matches the planner's default; both are inside 5–20.
- **Fact #13: multiplier 10 min per pack.** Changed to 5–7 min per pack, per CF-33's "plan on two-thirds of any box figure" and the widget review's range suggestion.
- **Widget M4: expected scenic = 14 for (10.5 h, 4 × 12, Jan).** The arithmetic gives 5 (30 sim h by week 3; 210 packs at 48 a week by week 5). The test pins 5 and has a comment explaining why.
- **Widget M4: default state "37 and 102 weeks".** That was the old 1-session default. The test now pins the new default (13 and 55 weeks) and keeps 37 and 102 as the one-session case.
- **Widget L3: "2.5h" spacing.** No change: the shared `.readout__unit` already has a 0.2em margin, so it renders as "2.5 h".
- **Widget L5: start months hard-coded from Dec 2026.** Left as is with a code comment; flagged for the freshness pass.
- **Verbatim §6 paragraph count.** It appears in full twice (top and `#where`), not in every section that touches flying. `#first-30` and `#for-you` use step 2 of decision 002 with a link back, to avoid printing the same 150 words four times.

## Requests for shared files and other owners
- Teaching review #13 (indoor caveat in `first-flights-and-safety.html` and `choosing-your-path.html`): checked on 27 Nov 2026. Both v2 pages already say indoor flying is legally unsettled, so nothing is needed.
- `chapters/scenic-india.html#first-trip` and `reference/field-cards.html` are linked from this chapter. Both exist now; please keep those anchors.
