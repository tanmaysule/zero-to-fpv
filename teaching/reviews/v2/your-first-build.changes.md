# Chapter 15 "Your first build": v2 change log (27 Nov 2026)

Reviser: chapter 15 reviser. Binding inputs: `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`.
Reviews applied: `teaching/reviews/v2/your-first-build.md`, `qa/reviews/v2/your-first-build.widgets.md`,
`research/reviews/chapters/your-first-build.v2-fact.md`.

## Numbers

| Measure (expanders closed) | Before | After |
|---|---|---|
| Main path, everything visible (prose, tables, checklists, link cards, captions) | 5,302 words | 5,722 words |
| Prose only (no tables, checklists, link cards or figures) | 4,293 | 4,554 |
| Quiz + flashcards | 506 | 767 |
| Inside Go deeper / Nerd boxes | 277 | 2,120 |
| Header minutes | 16 | **29** (5,722 ÷ 200 = 28.6) |

The chapter grew because decision 002 made it teach Build B (parts list, weight budget, differences) and added the
mandatory legal text. About 1,850 words were moved into 13 expanders to hold the main path under 30 minutes.

## What changed

**Rewritten around Build B (D002 §3 step 3, §8; CF-50, CF-53).**
- New `#default-build` section: why the sub-250 g 3-inch analog quad comes first, the D002 §6 "Flying lawfully today"
  paragraph verbatim in a `callout--legal`, nano/micro line (CF-07).
- `#parts`: Build B parts table with ₹, shop and stock as of 27 Nov 2026; props and (if the HSKRC does not fit) the frame
  marked as single-part imports; costs ₹31,000–32,000 parts, ₹40,000–47,000 with tools and charger, path
  ₹88,000–1.02 lakh (CF-52). India callout "Buy here, import that" (CF-20, CF-21) with the rules in a Go deeper box.
- `#weight-budget`: gram budget (≈114 g dry, ≈214 g with a Tattu 850), weigh-don't-add-up, myth box, Go deeper on
  one-quad-two-classes and Li-ion.
- `#what-differs`: AIO, XT30 and 4S, fine-tip iron, smoke stopper at 1 A rated for 4S, weigh-in, VTX at 25 mW.
- Go deeper "Later: Build A" (O4 Pro, ≈217 g, ₹53–55k + goggles, DJI CE mode).
- Go deeper "The 5-inch alternative": clearly labelled, parts summary, key differences (stack, XT60, 6S, 35 V cap,
  2 A), micro-class limits (CF-09, CF-11), ₹59–74k / ₹1.16–1.33 lakh, link to `../library/reference-builds-2026.html`.
- Stages now end with Stage 7 "Weigh it, and write to DGCA" and Stage 8 "First hover, once it holds a UIN".
- New `#weigh-in` section (1 g scale, ≤250 g, email to drone.dgca@gov.in, CF-03 uncertainty).
- `#first-hover` gated by the D002 one-line legal callout; green zone, permission, spotter, in sight; nano goggle note.
- Tools: fine-tip iron (TS21 ₹1,999), 1 g scale, smoke stopper with XT30 lead; table moved into a Go deeper box.
- Soldering: small AIO pads in the method and practice plan; XT30/XT60 big-joint practice.
- Smoke stopper: electronic, rated for 4S, 1 A (Oscar Liang's condition added); the 12 V bulb kind stated as 3S-only
  (electricity-essentials correction), formula moved to a Go deeper box.
- Wiring map redrawn for an AIO board with XT30, 4S, analog camera and VTX, ELRS receiver: portrait 400×560 viewBox,
  16-unit text. New Figure 2 (`fig-motor-order`): Betaflight default motor numbers and directions.
- `#wiring-video`: Build B camera/VTX wiring, the unknown Zeus input voltage and the AIO's missing 9 V rail (fact 13).

**Fact review (27 findings): all applied**, including: §6 paragraph (2); first-hover gate and CF-11 (3); India radio
callout with 2.4 GHz, 5725–5875 MHz at 25 mW e.i.r.p., channel list, no "unlock" (4); single-part imports (5);
₹1.33 lakh (6); planner Build B option (7); replacement weeks 1 / 1½–3½ / 2–8½ (8); 5-inch 8–20 h, no "9 to 21" (9);
ELRS 3.x rule and 3.6.4 (10, verified on GitHub: 3.6.4 of 8 Jun 2026); CF-41 failsafe wording (11); takeaways and
for-you rewritten to D002 (12); UK-shop claim marked as no longer on its page (14); one-ID and "after a notice" (15);
delivery line (16); iron ratio 1.7–1.9 at ≈₹93/US$ (17); iron spec wording (18); tool rows (19); 1 A condition (20);
4S capacitor 25/35 V (21); BNF shortcut closed (22); quiz "bench-tested" (23); Android/iPhone wording (24);
Oscar Liang dating (25); ₹89–434 (26); as-of badge and accessed dates (27).

**Teaching review (15 points): applied**, with the variations below: overlap with chapter 13 moved into Go deeper boxes
with links (`#match-versions`, `#arming-flags`, `#failsafe`, `#first-hover`); answer-first "Short answer" callout;
3-column hours table; evidence box; calendar table into Go deeper; jargon defined (Serial RX, CRSF, AUX1, DShot,
SBUS, flash, board alignment, unplug/replug, inrush); two figures; tools table 2 columns; fumes callout ≈55 words;
duplicate myth boxes and the capacitor-beep box removed; quiz rewritten (every option explained); 8 flashcards
(`cards-build`); link cards for ExpressLRS wiring and Adafruit faults; for-you timeline; mistakes as checklist
`check-mistakes`; "about 550–576 g".

**Widget review: all medium and low points fixed** (model `your-first-build.model.js`, tests 8 → 18):
weeks keep halves ("2 to 7.5"); "Hours at the bench" is bench only, `totalHours` removed; the over-8-weeks note says
whether waiting or bench time dominates (`verdict()`); "0" instead of "none neededh"; replacement bar uses series 1,
zero bars hidden, "(longest case)" in the caption; default 6 h/week; `hoursPerWeek` guards; unknown keys throw a
clear error; `range()` moved into the model and tested. Plus Build B (`three-analog`) as first option and default.
Also fixed: long option labels widened the select past 360 px (new test keeps labels ≤ 32 characters).

## Review points rejected or changed, and why

1. **Teaching 5, "About 25 minutes".** Header says 29: the honest count after adding Build B (D002 §8 requires it).
2. **Teaching 2 and fact 1, the 5-inch as the worked example / the short answer leading with a 5-inch.** The task
   and D002 make Build B the step-by-step; the 5-inch is a labelled alternative in a Go deeper box.
3. **Teaching 11, Bardwell whoop card "next to the plug-in whoop option".** Placed in the "Is building worth it?" box:
   on the D002 path the whoop is a ready-made kit, so a whoop build is not an option the chapter recommends.
4. **Teaching 12, "Week 2: a 5-inch is micro; choose analog or digital".** Superseded by D002 (analog Build B first).
5. **Teaching 9, Q6 framed on 6S.** Reframed on Build A (O4 Wide on 4S), the learner's actual later build. The UART
   quiz question was dropped to keep six questions; the crossover is a flashcard and a myth box.
6. **Fact 7, chart bar "First hover (once it has a UIN)".** The model's 0–1 week is small fixes, so the bar is "Small
   fixes" and the readout note says "Flying waits for a UIN"; output label "Calendar time to a finished, tested quad".
7. **Fact 5, option names "Some parts imported by … (one part per parcel)".** Shortened to "Single parts by express /
   postal import": the long labels overflowed a 360 px phone.
8. **Fact 2, callout title "Flying lawfully today".** Titled "Legal: Build now, fly later" so the verbatim paragraph's
   own bold lead is not repeated.
9. **Widget low, touch targets.** Framework issue (widgets.js), not this chapter.

## Checks

- `node tools/check-site.js`: 0 errors in this chapter (the run's 3 errors are in `chapters/scenic-india.html`, being
  written by another agent).
- `node tools/test.js`: this chapter's 18 tests pass; one failing test belongs to `scenic-india` (in progress).
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 pass, no overflow. The first runs found a 526 px
  overflow (long select labels, then a flex checklist label); both fixed. Figures checked at 360 px.

## Requests for shared files

- `teaching/curriculum-v1.json` / `course.js`: minutes 16 → 29; summary → the new lede.
- `site.css`: `.checklist label` is a flex container, so a label with inline markup (`<em>`, `<a>`) breaks into flex
  items and overflows at 360 px. Worked around with an inner `<span>`; a CSS fix would protect other chapters.
- Research library: there is no `library/sub-250-build-2026.html`; run `node tools/build-library.js` so Build B can
  link its dossier.
- Keep the anchors this page links: `first-flights-and-safety.html#match-versions`, `#arming-flags`, `#failsafe`,
  `#first-hover`; `should-you-build.html#toolkit`; `indian-drone-law.html#registration`;
  `reference/field-cards.html#first-power-up`.
