# Chapter 10, Buying and importing: v2 change log (27 Nov 2026)

Files changed: `site/chapters/buying-and-importing.html`, `site/chapters/buying-and-importing/buying-and-importing.{model,js,model.test}.js`. Glossary file unchanged (every new term link, `wpc`, `eta`, `stack`, `air-unit`, `type-certificate`, `nano-drone`, `micro-drone`, `rtf-bnf-pnp`, is defined by another chapter).

## Length and reading time

| Main path (expanders closed) | Before | After |
|---|---|---|
| Prose (incl. headings, callouts, link cards, captions) | 3,507 | 4,355 |
| Tables | 605 | 348 |
| Quiz and flashcards | 354 | 777 |
| Total | 4,466 | 5,480 |

Header: **About 25 minutes** (was 14). Prose and tables 4,703 words = 23.5 min at 200 wpm, plus about 2 minutes for the quiz and flashcards, whose answers stay hidden until tapped.

## What changed

**Binding facts and decision 002**
- The section 6 "Flying lawfully today" paragraph, verbatim, as `callout--legal` in `#after-the-border` (where flying is first discussed) and in `#for-you` (before the whoop step). Checked by script against the decision text: an exact match. The one-line version is used in `#other-routes`. The India box links to the full paragraph.
- Hook: Munnar ridge instead of Spiti, with Spiti later; "the lawful door" removed (fact 3).
- `#after-the-border`: the [5] sentence now dates the suspension ("since about 19 November 2025", banner live on 27 Nov 2026) and says it also blocks lawful drones (fact 1, teaching 2).
- `#your-build`: now opens with the default sub-250 g Build B (about ₹31,000–32,000; import the frame or props alone if needed), its nano class (about 214 g) against the 5-inch's micro class (about 550–576 g), and the registration link. New legal callout: set the VTX to 25 mW on a lawful channel (fact 5). The path money in steps (₹9,000–12,100, ₹38,849, ₹40,000–47,000, about ₹88,000–1.02 lakh in all; CF-52) (fact 4). The 5-inch table moved into "Go deeper: the 5-inch alternative", relabelled (not "Build A"). VTX row is "set to 25 mW", ₹5,402. EV800 is sold out at TujoRC, so the Robu price is given. Totals now ₹28,600 and ₹29,800–34,500, with VR04 → DJI goggles noted (facts 4, 5, 9).
- `#other-routes`: the whoop is the Aquila20 FPV Kit (Zbotic ₹38,849, 27 Nov), with the DGFT-authorisation advice, the switch rule and the flying caveat (fact 2). DJI: dealers sell only to authorised entities, there is no service centre, and FPV parts are open to you (O4 Pro from ₹24,750; goggles about ₹33,000–48,000) (fact 10).
- Radio law: the short-answer row now reads "Yes". It covers licence-free bands, the authorisation-or-exemption rule since 23 Jun 2026, 900 MHz (incl. IN866) and Crossfire. It no longer says "buying in India avoids it" (teaching 1, fact 7). The item table adds ETA and "receiver (2.4 GHz only)". `#what-to-carry` and the widget's radio note are updated too.
- LiPo wording per CF-21. The iFlight cell now says "air post says it accepts batteries; untested for India" (fact 18).
- `#import-or-india`: the main path keeps one sentence and links the cost chapter. The landed figures moved to a nerd box. That box states the ₹94.20 (13 Nov) basis, the 1.351× rule, the O4 Pro ₹24,750–25,799 range and the "about 1.4% lower at about ₹93" line (fact 8, teaching 5).
- `#spares`: CF-48 calendar in text and in the Figure 2 caption; GEPRC caption and source corrected (facts 12, 19). ELRS: "4.x will not bind to 3.x… keep every device on 3.x"; source [45] replaced by the ExpressLRS releases page (opened 27 Nov) (fact 14).
- `#lock-evidence`: ask for the DGFT import authorisation (fact 13); DOA windows re-worded ("photos or an unboxing video", "store credit") (fact 27).
- Quiz Q1 correct option and explanation (fact 11). The Mobula8 myth is dated 27 Nov and called "an 85 mm BNF whoop" (fact 16, teaching 2).
- As-of dates moved to 27 Nov where they were re-checked: the short-answer caption and callout, the item table, DGFT, Customs Act, DGCA, TujoRC, IATA, GEPRC, TRU, CBD-I, e-commerce rules, Pocket, O4 Pro, VTX (fact 17).
- `#shop-abroad` (now in Go deeper): FCC exemptions, checked on the FCC Covered List page on 27 Nov. Note: the page gives the Blue UAS and Buy American exemptions to 1 Jan 2028, not 2027 as the review said. The DJI US store stock is softened to "mid-November 2026" because it was not re-checked (facts 20, 21).
- Source [3] now links ss.111, 112 and 125 (s.112 penalty text verified on 27 Nov). The portal-home sources [17], [19] and [20] now say how to find the document (fact 25). The parcel nerd box gives the all-in 31% and 1.351× (fact 26). Baggage battery line: two spares per person, terminals covered (fact 22). Figure 1 Gate 4: "Registration shut since Nov 2025" (fact 24). Lowercase "a" fixed (fact 29).

**Teaching**
- Flashcards `#cards-buying` added: 8 cards from the review plus one on flying a shop whoop today. Q5 (the friend carrying frame, motors and stack) and Q6 (915 MHz against 2.4 GHz) added, with every option explained.
- `#for-you` is now an `ol.steps` of three stages (radio now; Aquila20 whoop; Build B), plus the dream line (O4 Pro cheaper in India). It links the Scenic India atlas and the field cards, and keeps the full legal paragraph and the "If unsure" line.
- Tables made phone-friendly. The short answer has two columns with a bold verdict. The item-by-item table is two columns, in a Go deeper, with one main-path line defining RTF/BNF/PNP. The parcel table is now a 4-step `ol.steps` plus one India Post sentence and the parcel duty rate (about 31% from the first rupee). The allowance table has three columns.
- Moved to expanders:
  - shop-abroad detail;
  - Hyderabad seizures and the community callout ("What enforcement looks like");
  - landed figures and the Oscar Liang card;
  - the China export-control myth and its DroneXL card;
  - the Spot the Scam card.
- Removed (true repetition):
  - the DGCA notice link card (already source [4]);
  - the "No exceptions for hobbyists" callout, now one sentence in `#the-ban`.
- New link cards: the CBD-I arrival form (existing source) and the I4C Digital Arrest advisory (new source).
- Terms linked at first use: stack (defined inline), flight controller, ESC, LiPo, VTX, receiver, air unit, type certificate, WPC, ETA, nano and micro. Atithi/ICEGATE explained. "Covered in Part C" replaced. "1200 TVL" became "analog camera".
- Friend advice made consistent: one or two of frame, motors and stack are green; all three are amber. The checklist now says "No LiPos" with the cabin rule.
- Figure 1: `t-small` removed from the four sublines; the sublines were shortened to fit at 16 units.

**Interactive (border check)**
- The verdict box is now `role="status"` with `aria-live="polite"` (widget 1).
- New `check` level: a LiPo by parcel is amber, "Allowed in principle, but check the extras below". When notes apply, the green headline becomes "Components are allowed in principle. Read the notes below." (widget 2).
- The primary output is now "Duty you would pay". Parcel mode shows `round(total × 0.3098)` with "About 31% of the value; shipping adds to it." Both percentages are built from `DUTY_RATE` and `PARCEL_RATE`. `PARCEL_RATE` and `parcelDuty` were added (teaching 6; widget 3, 11).
- Notes added:
  - allowance: "shared with everything else your friend brings";
  - kit risk: "Duty is the smaller worry";
  - cart value: "invoice value, so this is an estimate".
- The friend-status select is disabled on the parcel route (widget 4–7).
- Item labels now give the bands (2.4 GHz, 5.8 GHz) and "Complete drone, e.g. a BNF whoop". Prices: VTX ₹5,402, goggles ₹11,099. "Rs 5,000" is now ₹5,000 in the UI text. The fallback mentions parcels (widget 8, 10; fact 23).
- Tests: 8 before, 17 now, all passing. There is a test for each bug fixed: LiPo-by-parcel amber; radio headline; parcel duty ₹11,503 → ₹3,564 and its label rates; ₹ not Rs. Edge cases added: precedence, allowance boundary, example B = ₹8,708, unknown status, null or undefined cart, unique ids and the sum, the battery note, risky on baggage.

## Review points rejected or adapted, and why
- **Teaching 2, whoop line** (65 mm whoops ₹12,968–15,999, out of stock): superseded by decision 002 §8. The whoop is now the Aquila20 FPV Kit with the switch rule.
- **Teaching 2, for-you step 1** ("from a shop on the maker's dealer list"): the chapter itself says RadioMaster publishes no dealer list. Changed to "an established shop, a GST invoice and a card".
- **Teaching 2, step 3** ("frame, stack and motors in India… a few 6S packs"): rewritten for Build B (decision 002): 4S packs, the frame or props imported alone if missing.
- **Teaching 2, `#your-build` "micro" sentence**: the default build is now nano. Both classes are stated (Build B nano, the 5-inch micro).
- **Widget 2, radio gear amber**: radio-only carts stay green, with a changed headline and the band note. Teaching 1 sets the radio verdict to "Yes" for licence-free bands, and the cart items are labelled 2.4 and 5.8 GHz. Only a LiPo by parcel became amber.
- **Fact 6, India-box wording**: shortened to a pointer to the full paragraph a few screens below, to avoid three copies of the same legal text.
- **Teaching 11, "About 22 minutes"**: set to 25 after the additions (see above).
- **Teaching 12 and facts 16, 28, 30**: these are for the guardian and dossier owners (see the report). The page follows CF-29 and D002.
- **Fact 27**: Robu's "up to 7 days" was not re-read this pass; kept, with its source dated 15 Nov.

## Checks
- `node tools/check-site.js`: no errors or warnings in this chapter's files. The scenic-india and field-cards links resolve (both pages exist now). Errors elsewhere belong to other chapters.
- `node tools/test.js`: this chapter's 17 tests pass. The 4 failures are in `first-flights-and-safety` (another reviser's work in progress).
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 ok, no console errors, no overflow. The 1×1 inputs are the visually hidden switch checkboxes. Screenshots are in `qa/screenshots/v2/buying-and-importing/`; the 360 px shot was checked.
