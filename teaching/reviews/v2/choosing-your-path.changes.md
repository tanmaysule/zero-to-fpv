# Chapter 9 "Choosing your path": v2 change log

- **Reviser:** teacher (v2 revision pass) · **Date:** 27 Nov 2026
- **Binding inputs:** `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`
- **Reviews applied:** `teaching/reviews/v2/choosing-your-path.md`, `qa/reviews/v2/choosing-your-path.widgets.md`, `research/reviews/chapters/choosing-your-path.v2-fact.md`
- **Files changed:** `site/chapters/choosing-your-path.html`, `site/chapters/choosing-your-path/starter-budget.{model.js,js,model.test.js}`, `site/assets/data/glossary/choosing-your-path.js`

## Length and time

| | v1 | v2 |
|---|---|---|
| Main path, expanders closed (prose, tables, captions, link cards, takeaways, for-you; no quiz or flashcards) | 3,278 words | **4,592 words** |
| Quiz + flashcards | 341 | 598 + 148 |
| Inside expanders | 66 | 1,017 |
| Header minutes | 15 | **23** (4,592 ÷ 200) |

About 400 of the 4,592 words are table cells. The decision 002 §6 paragraph appears twice (about 175 words each); see "Rejected or adapted" below.

## What changed

**Path and law (decision 002, CF-53, CF-54).**
- The page now teaches the decided path: radio and Liftoff → Aquila20 FPV Kit (₹38,849) → Build B, the sub-250 g 3-inch analog quad → Build A (DJI O4 Pro) later. The 5-inch builds are now "the alternative", in their own h3, with the parts table in an expander.
- The §6 "Flying lawfully today" paragraph is used verbatim as a `callout--legal` (with `id="flying-today"`) in `#build-path`, before the ladder, and again in `#decide` after the plan. A script compared both copies with the decision text. The one-line version follows the four-paths table and appears in "Short answers".
- The whoop's "where you can fly it" callout uses decision 002 step 2 wording (indoor flying unsettled; outdoors only with a UIN; GST invoice and DGFT authorisation). The switch rule is stated and linked to a new glossary term.
- Removed the following: "inside the legal route", "India's rules favour it" (now "import rules"), "fly it indoors" with no caveat, and "lawful door" with no flying caveat.

**Facts (fact review: 9 high, 15 medium, 10 low).** All 32 findings that needed a page change are applied. Highlights:
- Path totals from CF-52.
- Sub-250 prices and weights from `sub-250-build-2026`.
- ₹1.33 lakh (never 1.32).
- DJI listings from CF-27, and O4 and goggle prices from CF-28. The Jetayu prices are described as authorised-entity only.
- Whoop stock on 27 Nov (CF-29); weights and flight times from CF-33 and CF-35.
- ELRS wording from CF-40; delays from CF-37 (DJI 20–44 ms, ArtLynk about 65 ms); goggles and line of sight from CF-11.
- 25 mW on lawful channels for every VTX mention (CF-17, CF-18).
- Neo 2's 19 min is without the transceiver; Avata 2 is about 16 min real; the O4 weighs about 9 g.
- iFlight's warranty page is marked offline.
- DGFT exceptions corrected, with the full DGFT URL.
- The US bundle is reframed as not copyable from India (moved into an expander), and its ₹ uses about ₹93 per US$.
- The ₹94.20 landed-cost example is now labelled with its date.
- Findings 33 and 34 are guardian notes only, so the page did not change for them.

**Teaching.**
- Sections reordered to follow the journey: map → four paths → your path → step 2 whoop and radio trap → step 3 build, widget, 5-inch alternative, build time → DJI (retitled "Why not just buy a DJI goggle drone?", with the side door framed as your later upgrade) → brands → decide.
- "Short answers" callout added after the hook.
- Build-time question answered: sub-250 3–7 h plus debugging, 5-inch 8–20 h, 2–4 / 2–7.5 / 3–11 weeks, 5–20 simulator hours, and 6–12 months to a first scenic flight with the monsoon caveat (CF-46).
- The four-paths table is down to 3 columns (the "teaches flying" column is folded into the path names). `#decide` is an `ol.steps`.
- Jargon note added (KV, 4S, TVL, AIO), and the review's 13 glossary terms are linked at first use. "Steep dives or flips" and the Manual-mode definition added; "Neo 2 + FPV RC 3" in Figure 1.
- Video-system brand rows (Walksnail, HDZero, ArtLynk) moved into "Go deeper: video-system brands at a glance", with the FPV-system link card. DJI keeps one row on the main path. Tattu added; iFlight split from BetaFPV.
- New link cards: Oscar Liang's "Best Tiny Whoops" (published 2 Aug 2025) and "ExpressLRS 4.0 Released" (11 Feb 2026). Both were fetched on 27 Nov.
- Moved into expanders rather than cut: whoop first-power-up steps, the US bundle, the 5-inch parts list and the cheapest-build card, the motion-controller myth and the Avata-vs-5-inch card, and the review checklist.
- "What this means for you" is rewritten as dated actions (this month / after the gates / then / the ridge). It links the destination atlas (`scenic-india.html`) and the field cards (`../reference/field-cards.html`).
- Quiz has 6 questions:
  - Q2 is now an ELRS 4-vs-3 prediction.
  - New: "where may you fly Build B today?"
  - New: a widget question ("which change raises the total most?").
  - The bundle explanation is fixed.
  - Every option is explained.
- 8 flashcards added (`#cards-choosing`).
- Takeaways are updated with the path cost, the registration line and build time.

**Interactive (budget widget).**
- Rebuilt rather than relabelled. It now offers four builds (Build B default, Build A, 5-inch analog, 5-inch digital) and a whoop-step select (Aquila20 kit, or kit plus spare pair).
- Goggles added: the kit's VR04 (₹0, flagged if no kit) and DJI N3.
- Each build has its own pack price. The weight output now changes: nano for the sub-250 builds, micro for the 5-inch, with the pack named.
- Widget review fixes:
  - 1: ₹1.33 lakh, with a test.
  - 2: title "Your starting budget: everything you need before spares", and an up-front-only note.
  - 3: HOTA "power supply not priced", in the label and the caption.
  - 4: Rule 5 comment.
  - 5: dead `* 0` removed; weight now varies, with a test.
  - 7: "under ₹1 lakh".
  - 8: a mismatch makes the total `bad` with a note.
  - 9a–d: tests added; NaN and unknown-key guards added.
- 14 model tests in total, all passing.

**Header and sources.**
- Minutes set to 23. The v1 draft note is replaced by the exact v2 status note. The chapter as-of badge and the table badges read Nov 2026.
- Sources renumbered by first citation (47 in all). New sources:
  - DGCA non-TC notice
  - sub-250, beginner-products, build-time, WPC, goggles-VLOS, video-systems and DJI-route dossiers
  - Robu, FPV Guru and TujoRC sub-250 parts
  - FPV Guru O4 Pro
- Re-checked sources are dated 27 Nov.

## Rejected or adapted review points

- **Teaching 4 and 7: Air65 II or Air75 II as *the* whoop, with a ₹12,968–15,999 price and a ₹37–43k step; Build A (5-inch) as step 3.** Superseded by decision 002 §2 and §8: the whoop is the Aquila20 kit, the Air sets come in through the switch rule, and the default build is sub-250. The rest of item 4 (row text, "never import a whoop", the ELRS sentence) is applied.
- **Teaching 3 "Short answers" and teaching 2 "How long?"** These gave 5-inch figures. They are rewritten with sub-250 figures first, and the 5-inch 8–20 h is kept as the comparison.
- **Teaching 5, "swap three parts", rewritten.** Build B to Build A is a second build: a new frame and board, with the motors and receiver moved across. It is not a three-part swap.
- **Teaching 5: ArtLynk "64 to 68 ms".** We used CF-37's binding wording, "about 65 ms in one test", on the page and in the glossary.
- **Teaching 15: minutes 22.** Measured at 23 after the D002 additions. course.js still says 15 (shared file; see requests).
- **Widget 6 (prose "₹59,000 to ₹73,000").** Not applied: CF-51 fixes the 5-inch analog all-in at "about ₹59,000–74,000". The widget's 73,405 rounds within "about".
- **Widget 10, 11.** Informational; no change needed.
- **Fact 2(c): one full §6 paragraph and links elsewhere.** The task requires the paragraph wherever the page says what or where you can fly. It sits in `#build-path` (the plan) and `#decide` (the final plan). The whoop's "where to fly" callout uses decision 002's own step 2 wording and links to `#flying-today`.
- **Widget: the radio's two 18650 cells (about ₹600) are not in the widget.** Including them would push the 5-inch digital top to ₹1.34 lakh, against CF-51's binding 1.33. The caption says the cells are excluded. With the Build B list at ₹31,390, the widget's path ends still round to ₹88,000 and ₹1.02 lakh (tested).
- **N3 price in the widget.** It uses ₹38,986 (Zbotic, backorder) instead of ₹33,039, which is Jetayu's authorised-entity-only listing. The prose keeps CF-28's "about ₹33,000–48,000".

## Requests for shared files and other owners

1. **course.js / curriculum:** choosing-your-path `minutes` 15 → 23 (via `teaching/curriculum-v1.json`, then `node tools/build-course.js`).
2. **your-first-build (chapter 14) owner:** the teaching review notes its widget fallback says "9 to 21 hours" while its prose says "8 to 20". CF-47 says to fix every "9 to 21".
3. **Guardian:**
   - CF-28's N3 low end (₹33,039) is Jetayu's authorised-entity listing, which is probably not open to individuals.
   - CF-51's 5-inch all-in leaves out the radio's 18650 cells, while CF-52 includes them.
   - Fact-review notes 33 (CF-27 vs brand-landscape K9) and 34 (missing v2 log on ecosystem-compatibility-lock-in).
4. **Site kit / integration:** `assets/data/offline-manifest.js` is out of date (`node tools/build-offline.js`), and the search index needs `node tools/build-search.js`. check-site's remaining errors are in other chapters (buying-and-importing → what-it-costs `#build-b`; filming-your-flights terms; what-it-costs source ids).
