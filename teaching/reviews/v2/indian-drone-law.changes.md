# Change log v2: chapter 7, Indian drone law

Reviser, 27 Nov 2026. Inputs: teaching review v2, widget review v2, fact review v2, `guardians/canonical-facts-v2.md`, decision 002.
Files changed: `site/chapters/indian-drone-law.html`, `indian-drone-law/indian-drone-law.model.js`, `indian-drone-law.js`, `indian-drone-law.model.test.js`. Glossary file unchanged.

## Numbers

| | Before (v1) | After (v2) |
|---|---|---|
| Main path, expanders closed (incl. quiz and cards) | 4,692 words | 5,416 words |
| Prose on the main path (excl. quiz and cards) | 4,193 | 4,583 |
| Quiz / flashcards | 499 / 0 | 650 / 183 |
| Everything incl. expanders | 4,780 | 6,580 |
| Header minutes | 15 | **27** (5,416 / 200) |
| Myth blocks / sources | 7 / 40 | 4 / 46 |

Counted with SVG text, the widget fallback, citation markers and the source list excluded. The teaching review's own tool measured v1 slightly higher (4,900 / 4,280); the method differs, the gap does not.

## What changed

**Flying today (decision 002, CF-01/02/06/54).** The decision 002 §6 paragraph appears verbatim as a `callout--legal` in `#registration` and at the top of `#for-you` (script-checked against the decision text). The hook now says "not outdoors, not yet". A new "Short answer" box in the first screen answers question 5 and gives the one-line version. Every place that implied outdoor flying now says "once it has a UIN": the 50 ft myth (now a sentence in `#silent`), the goggles safety callout, the goggles table caption, quiz Q2 and Q6, the takeaways and the widget's "always" row.

**Facts (all 6 high, 12 medium and 9 low findings).**
- `#registration`: added the email route for locally made nano or model drones (CF-03). Added an as-of callout stating that indoor flying is unsettled (CF-06). Added a tip on shop-bought registrability: GST invoice, DGFT authorisation, and a build made in India counts as made in India (CF-05).
- Insurance: "Required (Rule 44)" plus the CF-09 sentence, in the table, the short answer and the widget (tag "Required").
- DGCA BVLOS notice of 4 Jul 2026: new Tier A source (read today). Used in `#goggles`, `#rpc-course`, quiz Q2 and the widget's nano-goggles row.
- Police orders (CF-14): new step in `#everyone`, with the Mumbai order as a source.
- Import ban (CF-20/22): new `h3#import` in `#big-picture` with DGFT 54/2015-20 as a source; also in the short answer and takeaway 1.
- RPC prices are now ₹30,000–50,000, with GST treatment varying, cited to [flapone][bombay] only. Rule 50 wording; Accident Rules 24-hour scope (CF-15); about 180–190 type-certified models, none nano, hobby, FPV or DJI (CF-04).
- Oscar Liang caveat now covers R1/R7/R8. The uncited "more than a kilometre" claim is softened. The Walksnail and O4 20 mW specifics went into the nerd box, with maker manuals as sources.
- Aircraft Rules: noted as replaced on 1 Jan 2027. The TeamLease source is demoted to secondary behind the MoCA drone page, which I re-read today (stamped 26 Nov 2026). The Winter Session dates (30 Nov–3 Dec, reported as unofficial) are updated, and "what may change" now leads with DGCA reopening registration.
- As-of dates moved to 27 Nov 2026 where re-checked. Each source's "Accessed" line says "Re-read 27 Nov 2026" only where the fact review, a dossier v2 log or I actually re-read it; the rest keep 15 Nov or "Nov 2026".

**Teaching.**
- Short answer box first, and the lede's answers line points to it.
- `#for-you` is rewritten as a timeline along the decision-002 path: simulator now, then the Aquila20 kit (nano, 25 mW on B2–B7, indoor caveat), then your sub-250 g Build B (weigh it, email DGCA, no flight before a UIN; the 5-inch is the micro alternative), then the scenic dream. It links the destination atlas (`scenic-india.html`) and the field cards (`../reference/field-cards.html`, also linked from `#everyone`).
- About 1,100 words moved into nine expanders, with nothing true deleted:
  - where the Rules sit (plus the two-portals callout)
  - why the type-certificate route is closed
  - parts swaps and cancellations (plus the 17,000-nano register fact)
  - where "commercial" comes from
  - course contents and fees
  - why goggles with a spotter is unsettled
  - if an official stops you
  - radio nerd box (with the Oscar Liang card)
  - more on the Bill and Rule 12
- The trust-order paragraph is folded into the monthly-check expander.
- Radio: the main table is down to 3 rows with short cells, plus a "Do not use" line, the 800 mW advice, a sentence explaining bands A/B/E/F/R with the `raceband` glossary link, and a definition of "edge channel". The nerd box adds e.i.r.p., the 16 mW fine print, ISM2G4, Dynamic Power and Betaflight's vtxtable.
- Myths are down from 7 to 4.
- Quiz: correct options are no longer the longest, and Q6 (lost drone) is new. Nine flashcards, applied.
- `#licence` table: the Small column is dropped, with a sentence underneath instead.
- Glossary links added for `nano-drone`, `micro-drone` and `tiny-whoop`.
- The analogy now says where it breaks. The EASA card is cut; the CAA card's "Look for" is updated.

**Widget.**
- The verdict list is no longer `aria-live` (it has an `aria-label` instead). A one-line `summary` ("Not yet: Registration (UIN) (blocked).") goes into the live output note.
- Tag words moved into the model as `row.tag`.
- UIN row: level `bad`, the CF one-line text plus the email route, dated 27 Nov.
- "Always" row: prefixed "Once it has a UIN:" and adds police orders.
- Insurance row uses the CF-09 wording.
- Non-finite input is clamped (NaN → 0, Infinity → 1e6 g).
- The dead clamp is removed. Micro no longer gets an amber readout; only nano is coloured.
- New hints: spotter ("Only matters if you fly with goggles") and weight range ("up to about 2 kg").
- The select label now reads "(treat as commercial)".
- The no-JS fallback adds insurance and the one-line flying-today text.
- 12 new tests, one or more for every fix: 250/255 g boundary, UIN row, insurance, four goggles cases, nano plus paid, medium/large, small by eye, paid-over-goggles precedence, tags, always row, summary, non-finite input. 20/20 pass.

## Review points rejected or changed, and why

- **Teaching 1 and 3: "the lowest-risk way to fly meanwhile is a nano, in a green zone, on land where you have permission, with a spotter".** Rejected: decision 002 §1 says no hobby drone may fly outdoors today. The "While registration is paused" tip instead gives the lawful actions and the CF-05 paperwork. The short-answer box is rewritten to match the decision and carries the one-line version.
- **Teaching 4: "Tiny whoop… goggles with a spotter, a zone check"; "a typical 5-inch is micro" as the build.** Changed to the decision-002 path: the Aquila20 is indoor-only and unsettled; the sub-250 g Build B is the default and the 5-inch the alternative.
- **Teaching 11: insurance "Yes, by implication of Rule 44".** Replaced by "Required (Rule 44)" and the CF-09 sentence (fact review 6 and the register win).
- **Teaching 15: UIN cell "Yes on paper (paused)".** Replaced by "Yes (Rule 14; no nano or hobby exemption)" (fact review 21; decision 002 §6 forbids any "nano needs no registration" reading).
- **Teaching 6: label "About 25 minutes".** It is 27, measured.
- **Teaching 7: "A VTX sold as 800 mW (as in the choosing-your-path build)".** Kept the advice and dropped the cross-reference: that chapter's default build is changing under decision 002.
- **Teaching 8: "cut to four" while keeping five named myths.** The list adds up to five. To reach four, the self-built paid-shoot myth became one sentence in `#pilot-certificate` ("a certificate alone does not change that"), still tested by quiz Q3.
- **Teaching 5, card 7: "25 mW video on R4–R6 or F1–F7".** Uses the full CF-18 channel list.
- **Widget review, slider range.** Took the "leave it and say so in the hint" option rather than raising the maximum to 2,500 g, which would make 5 g steps hard to hit on a 360 px phone.
- **Widget review, "keep the as of 15 Nov 2026 stamp" on the UIN row.** Superseded by fact review 7 (27 Nov).

## Requests for shared files and other owners

- `site/assets/data/course.js` / `teaching/curriculum-v1.json`: change `minutes` for `indian-drone-law` from 15 to **27**.
- Contradictions for other chapter owners (teaching review 13):
  - `radio-video-goggles` should say line of sight is "for drones over 250 g".
  - `scenic-flying` should not say to report a lost drone "on DigitalSky" (CF-15).
  - `where-you-can-fly` should use the CF-09 insurance wording.
- For the guardian (from the fact review): CF-11 says nano goggle flying "is not prohibited", but DGCA's 4 Jul 2026 notice bars BVLOS for everyone without authorisation, without defining BVLOS. I kept CF-11's wording and added the notice as context ("keep a spotter whatever it weighs"). Consider adding a sentence to CF-11.
- `tools/test.js`: 4 failures in `first-flights-and-safety.model.test.js` (not mine; that chapter is being revised).
