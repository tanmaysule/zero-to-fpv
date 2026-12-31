# Chapter 8 "Where you can fly": v2 change log

Reviser: teacher · 27 Nov 2026. Files changed: `site/chapters/where-you-can-fly.html`,
`site/chapters/where-you-can-fly/airspace.model.js`, `airspace.js`, `airspace.model.test.js`.
The glossary file did not need changes. Binding inputs: `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`.

## Numbers

| | v1 | v2 |
|---|---|---|
| Main-path prose, expanders closed (no tables, quiz, cards or sources) | 4,361 | 4,898 |
| Main-path tables | 541 | 411 |
| **Main path read (prose + tables)** | **4,902** | **5,309** |
| Inside Go deeper and Nerd boxes | 314 | 1,092 |
| Quiz | 460 (5 questions) | 786 (7 questions) |
| Flashcards | 0 | 247 (7 cards) |
| Header minutes | "About 14" | **"About 27"** (5,309 ÷ 200 = 26.5) |

The counter strips tags, citation markers, SVG text and the widget fallback. It reads v1 as 4,361 words of prose; the teaching review measured about 4,100, so on the review's scale v2 is about 4,600. That is slightly above the 3,500–4,500 target. Most of the growth is required text: the verbatim §6 paragraph (about 170 words), its one-line version twice, the UIN and insurance wordings from the register, and a "What this means for you" built around the learner's path.

## Facts (fact review v2: 4 high, 10 medium, 8 low; all applied)

- **#1 (high).** Added the D002 §6 paragraph, verbatim (checked by script), as `callout--legal` `#lawful-today` at the top of `#four-checks`, followed by the bridging sentence. Added the D002 one-line version as `callout--legal` before the checklist and at the top of `#for-you`, the two other places that say what or where you can fly. Each links back to the full box.
- **#2 (high).** Rewrote `#for-you` (with teaching item 2).
- **#3 (high).** Replaced the green bullet in `#sky` with the register wording, including the 200 ft band and the UIN.
- **#4 (high).** The checklist opens with the UIN item, and the Paper item uses the CF-09 wording.
- **#5.** Rewrote `#licence` and the learning outcome so they list four things, the UIN first.
- **#6, #7, #8, #22.** Insurance now uses the CF-09 wording. The "If unsure" callout follows the D002 path. Added the Build B weight sentence (about 214 g, and 273–278 g on 4S 850 mAh) and the 5-inch at 550–710 g. Added "cover may not be obtainable while registration is suspended (not verified)".
- **#9.** "Your drone's UIN record…"
- **#10.** "a cognizable offence… up to ₹1 lakh (Rules 49–50)".
- **#11.** The yellow bullet now covers the eGCA login, UIN and RPC, and says "read yellow as no".
- **#12.** The widget's green permission text and the no-JS fallback now mention the UIN, with a test.
- **#13.** The CM's figures are now "was reported to have cited… (counts differ)". They moved into a Go deeper (see teaching).
- **#14.** Q4 (now Q5): the correct explanation adds the UIN and line of sight over 250 g.
- **#15.** The spotter sentence uses the CF-11 short form.
- **#16.** The perimeter sentence is now cited to the Rules and PIB [1][5].
- **#17.** "15 and 27 Nov 2026" for the old address; the source's accessed date is now 27 Nov.
- **#18.** The Amritsar line notes no renewal listed on 27 Nov.
- **#19.** Added `data-recheck="2026-12-13"` to the Mumbai line and its link card. No site code reads the attribute yet (see requests).
- **#20.** DPDP: "due to start around May 2027 (proposal to bring forward not confirmed by 27 Nov 2026)".
- **#21.** ASI source: "file dated 21 Jul 2025, re-posted 19 Aug 2026".
- **Sources.** Added a new source, TOI on the toy drone at Mumbai airport T1 (dossier india-police-orders-and-security-areas S12; page answered HTTP 200 on 27 Nov). Renumbered every citation by order of first use (47 sources). Accessed dates for the sources the fact reviewer re-opened on 27 Nov are now 27 Nov.

## Teaching (teaching review v2)

- **1, layering.** Moved into Go deeper boxes, without deleting:
  - insurance exclusions and other covers ("Reading a drone insurance policy");
  - DPDP plus the YouTube card ("Does data-protection law cover my videos? And what will YouTube do?");
  - seizure and court detail ("What happens to a seized drone"); `#caught` now has two sentences;
  - Kedarnath helicopters plus the AMA card ("Sharing the sky with helicopters"), with a link to `scenic-flying.html#mountains`;
  - wildlife study figures, the approach-angle maths and the PLOS card ("What the studies found"); one sentence stays in the main text;
  - the UP rumour figures (a new Go deeper).

  The "old address" warning is cut to two sentences.
- **2, `#for-you`.** Concrete steps along the D002 path: simulator now; the Aquila20 whoop; Build B (sub-250, nano); the 5-inch as the alternative, with insurance and line of sight; the scenic trip below 2,000 m. Links the field cards and the Scenic India atlas.
- **3.** Insurance moved after `#crowds` and merged with papers into `h2#paper` "Before you leave: insurance and papers", with the required opening line. The checklist is retitled "…plus papers".
- **4.**
  - Added the toy-drone bullet with its new source, and the 25–45 km myth block after the airport table.
  - Added two apply questions: the Pune terrace and the Munnar "what is still missing". Both are framed as "your drone holds a UIN", so they stay true today.
  - Expanded the thin explanations.
  - Added 7 flashcards (`#cards-where`), each with an application on the back.
- **5.** Section 66E is reworded: "private parts of a person's body… public or private place".
- **6.** The one-line licence answer comes first, and only one chapter 7 link remains.
- **7.** Airport table columns renamed, with "Nowhere (red/yellow)". Added "treat yellow as 'not today'".
- **8.** AAI is defined in the Figure 1 caption and in `#sky`. Glossary links added for `digitalsky`, `uin`, `tiny-whoop` and `egca`; 5-inch links to chapter 2. "Fully green" and "ft AGL" are defined. DCP and Commissionerate are cut; Superintendent rank is glossed. "Crash cover for your own drone" replaces "hull cover"; "standing … from the animals" replaces "ground station". Rule numbers now follow the plain statement in brackets.
- **9.** `#orders` is now a bold-led list. `#place` has two columns, with "who decides" folded into the row heading.
- **10.** The UK CAA card is removed from `#spotter`, which now says chapter 7 links it (checked: chapter 7 carries it). Added the YouTube Privacy Guidelines card, the CAA "points 3 to 9" card in the hillside Go deeper, and the Sudhir Rao section 163 link. All three were re-fetched on 27 Nov.
- **11.** Consistent with chapter 7 and the register (CF-09 wording; UIN record).
- **12.** Map step 2 now uses the suggested wording.
- **13–18.** Added the `#people` intro and the Pune note. Figure 1 is redrawn: "Says no: …" on line 2 at the default 16-unit size, with no 13-unit right-hand labels. Split the trespass sentence. Added two takeaways, merged to stay at 6 bullets. Closed the Munnar hook and linked `scenic-india.html`.

## Widget (`#airport-rings`)

- **1.** Red permission is split by cause: `redAirport` (Central Government) and `redOther` ("the agency that drew the zone…"). The readout says "Zone owner only". Tested.
- **2.** Added tests for:
  - boundaries at exactly 5, 8 and 12 km;
  - `band()` edges;
  - the colour and ceiling invariant across all bands;
  - `ftToM(200)` rounding to 61;
  - the new permission and ceiling-note behaviour.

  The file has 16 tests, all passing.
- **3.** New pure `ceilingNote()`. When yellow sits above a free ceiling, it says "= 122 m. You are above it: come down to 400 ft, or you need permission." Tested.
- **4.** The CSS already gives `.readout__unit` a 0.2em margin, so the gap is visible. The unit is now passed with a leading thin space, so copied or read-out text says "200 ft".
- **5.** Assumptions are stated in the figcaption (outline, not a circle; height above the ground below).
- **6.** The canvas `aria-label` is updated on every change with the dot's distance, height and colour.
- **7.** The toggle label is "Also inside another red zone"; the examples moved to the figcaption.

## Rejected or changed review points

- **Teaching 2, "Your 5-inch build (about 650 g)" as the learner's build, and "Fly it indoors" stated plainly.** Overruled by D002 §3, §5 and §8. The default build is the sub-250 Build B and the 5-inch is the alternative. Indoor flying is legally unsettled and may be written only as the learner's own judgement. "Spiti" is dropped from the first scenic trip, because D002 puts first trips below about 2,000 m.
- **Teaching 11, "mirror chapter 7's 'no official word on indoor-only flying'".** Replaced by the D002 wording, "legally unsettled".
- **Teaching 4a, "30 g whoop".** Changed to the path's whoop (about 120 g), and the question assumes it holds a UIN; otherwise the only correct answer today would be "no, no UIN".
- **Teaching 10, keep the AMA card.** Kept, but inside the helicopter Go deeper to hold the main path near budget.
- **Widget 4, a shared CSS change.** Not needed: the margin already exists.
- **Fact 19, a re-check marker.** Added as a `data-` attribute only. There is no site mechanism for it yet.

## Requests for shared files (not edited)

- `site/assets/data/course.js` / `teaching/curriculum-v1.json`: minutes for `where-you-can-fly` 14 → **27**.
- Optional, for the site kit owner: a re-check marker convention such as `data-recheck="YYYY-MM-DD"` that `check-site.js` flags after its date.
- Chapter 7 owner: its insurance table says micro insurance is "Expected"; the register's CF-09 wording should be used.

## Checks

- `node tools/check-site.js`: no errors or warnings in this chapter's files. Both `scenic-india.html` and `reference/field-cards.html` already exist. The run reports 100 errors elsewhere: choosing-your-path, power-and-batteries and brains-and-flight-modes, all being revised by other agents.
- `node tools/test.js`: 257/268 pass. The 11 failures are all in other chapters' models (what-it-costs and others) being revised in parallel. This chapter's 16 tests pass.
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 ok, no console errors, no overflow. The 360 px screenshot was checked. The touch-target notes are the expected radio and checkbox inputs.
