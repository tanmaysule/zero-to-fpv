# Change log v2: Chapter 2, "Sizes, weights and flight times"

Reviser: teacher (v2 pass), 27 Nov 2026. Files changed: `site/chapters/sizes-weights-flight-times.html`,
`site/chapters/sizes-weights-flight-times/` (model, widget, tests). Glossary file unchanged (an `air-unit`
term was tried, but radio-video-goggles already defines it, so the page links to theirs).
Binding inputs followed: `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`.

## Length and reading time

| Measure (expanders closed) | Before | After |
|---|---|---|
| Prose only (no tables, quiz, flashcards, link cards, figures) | 2,883 | 3,649 |
| Everything visible on the main path (tables, captions, quiz questions, correct-answer notes; no hidden fallback or unpicked quiz notes) | about 4,095 | about 5,272 |
| Header minutes (about 200 words a minute) | 14 (was too low) | **26** |

## What changed

**Facts (fact review: 5 high, 10 medium, 12 low, all fixed)**
- The decision 002 §6 "Flying lawfully today" paragraph, verbatim, as `callout--legal` in two places: `#india-spaces`
  (where to fly; `id="flying-today"`, linked from the short answers, `#how-far` and the 250 g callout) and `#for-you`
  (what to fly). Checked by script against the decision text: identical.
- "Why 250 g matters": nano skips only the type certificate, RPC and insurance and still needs a UIN (CF-08); there is no
  line-of-sight condition on a nano (CF-11); micro wording from CF-09; "above 2 kg" (CF-07). UK Flyer ID sentence cut.
- `#how-far` step 3 and quiz 3: no outdoor flying today; line of sight only for drones over 250 g; the 200 ft band and the
  map check before every flight (CF-02, CF-11, CF-12).
- Table 4: legal caption, indoor caveat, Aquila20 "large room, not a flat", police-order note on city parks (CF-06, CF-14).
- Numbers aligned with CF-33/34/35: 5-inch about 550–710 g (730–870 g with a GoPro) and 3–6 min (3–4 hard); sub-250
  205–245 g, 5–7 min gentle, 3–4 hard, Li-ion 15–30 min "then over 250 g"; 7-inch about 9 min on LiPo (new source)
  and 14–20 min on Li-ion; whoops 3–7 min; 65 mm whoop about 25 g (17–18 g dry); Neo 2 "without the goggle
  transceiver"; Avata 2 "plan on about 16"; Avata 360 added to Table 1; Figure 1's 5-inch bar redrawn (550–870 g).
- Oscar Liang's beginner guide [now 38] was rewritten on 27 Nov: the three sentences citing it were rewritten to what it
  says now, and its link card and source entry were updated.
- This guide's path: the Aquila20 kit (about 120 g, about 10 min, ₹38,849 at Zbotic, in stock on 27 Nov; both re-read
  today) in `#whoops`, Table 2 and `#for-you`; Build B about 214 g and Build A about 217 g / 253 g in `#micros` and the
  worked examples; the 5-inch named as the documented alternative; the switch rule (Air65 II / Air75 II) stated.
- Altitude: 2,000 m (Neo 2, re-read today) to 7,000 m, and the thin-air penalty (CF-36). Amendments sentence now names
  2022, 2023 and 21 Aug 2024 (new source). Import callout strengthened to CF-20/CF-21 (now a Go deeper box).
- Low items: 64–87% sentence split into gentle vs hard; Seeker3 weights stated as sums and its flight times tied to the
  850 pack; budget 7-inch wind and 2.8 V caveat; Meteor65 weight as dry plus pack and its 70 mm wheelbase; O4 price
  "still ₹20,999 on 27 November"; quiz 4 "roughly double"; the "simply too heavy" quote attributed to a reader reply.
- Sources renumbered in order of first citation (56). New: Rajya Sabha answer on the 2024 amendment, BetaFPV Aquila20
  listing, sub-250-build-2026 dossier (no web page yet), Oscar Liang's long-range guide, Zbotic BetaFPV page. Removed:
  UK CAA (no longer cited). Access dates moved to 27 Nov 2026 where the page was re-read today.

**Teaching (5 major, 6 minor applied, with the changes below)**
- "Short answers" note after the hook answers the three learner questions; the "200,000 times" sentence cut.
- Joule defined in the main path (soap and atta), linked to `joule` and `kinetic-energy`; the arithmetic is in the nerd
  box; Table 3 says "illustrative speed" and cites the measured top speed.
- `#for-you` rewritten for the path: simulator → Aquila20 → sub-250 analog build → O4 Pro; weigh on a 1 g scale;
  first scenic trips below about 2,000 m; links to the scenic India atlas and the field cards.
- Moved into Go deeper boxes (nothing deleted): "What buys hours", "More measured examples" (Explorer LR4, Pavo20),
  "Not settled: which weight does DGCA use?", "What the long-range tests measured", "Can you import a whoop?",
  "What a crash costs at each size" (prices, with the Lookup Table card). `#rest-of-ladder` list cut (Table 1 has it).
- Glossary links added: lipo, li-ion, mah, ducted, digital-video, freestyle, airspace-zones, type-certificate, rpc,
  third-party-insurance, uin, lihv, watt-hour, air-unit. Figure 1 labels "Mini camera" and "Military"; caption notes
  "Bars show the range of a class".
- Quiz: Q2 answer "about 16", Q3 fourth option, new Q5 (hillside wind) and Q6 (plan on two-thirds). Eight flashcards.
- Link cards: new "I Don't Fly 5inch Anymore" (title and date confirmed today); the beginner's guide card moved to
  after Table 2.
- Status note replaced with the v2 wording; header minutes 26.

**Interactive (`weight-budget`; 2 medium, 8 low)**
- Stale class note fixed: every readout string now comes from a new pure `readout()` in the model, and notes are
  always strings ('' clears). Test added.
- Rounding: `auw` rounds once to 0.1 g, so the shown total and the class always agree. Tests added, including an
  exhaustive sweep of every slider and preset combination.
- `indiaClass(Infinity)` now returns large (it returned nano); NaN, negative and 0 are nano. Tests added.
- Pavo20 preset now uses a sourced 4S 680 pack (176.9 g measured); a 4S 580 pack added. Test added.
- Room readout names the next class ("before it becomes micro") and switches to kg above 1,000 g. Tests added.
- Whole-gram totals show no ".0". Slider label "Quad without battery (video unit included)"; caption states the
  preset assumptions and points to Table 2 for flight times.
- New presets: this guide's Build B (114 g + 100 g Tattu 850 = 214 g), Build A (153 g + 64.2 g = 217 g) and the
  Aquila20 kit (120.4 g); moving the dry-weight slider by hand switches the menu to "custom". Tests added.
- No-JS fallback now mentions Build B and the 2 kg line (Helion10).

## Review points rejected or changed, and why

- Teaching #1 and #4 wording ("5-inch 600–800 g", "a 65 or 75 mm whoop… 3–4 minutes indoors", "kitchen scale",
  "4–7 minutes per LiPo", "light digital camera" as the build) is superseded by CF-33/35 and decision 002
  (Aquila20, analog first, 1 g scale). "How far: as far as you can see" would be wrong for a nano (CF-11) and silent on
  the suspension (CF-02).
- Teaching #5 header "25 minutes": measured 26.
- Teaching #6 "Military (long flights)": too long for the 104-unit label column on a phone; "Military" used.
- Teaching #9 claim that the downsizing article uses the Air65/75: not seen in its contents on 27 Nov; dropped.
- Teaching #10 Table 2 cells "239–245 g" and "4–7 min LiPo": replaced by the canonical 205–245 g and 5–7 / 3–4 min.
- Teaching #3 cricket-ball comparison: not added (no sourced ball mass and speed), as the review allowed.
- Fact #3 wanted to keep the UK Flyer ID sentence; the teaching review cut it. Cut (not India; saves words).
- Fact #22 footnote: the 70 mm wheelbase went into the names paragraph instead of a table footnote.
- Widget #2 "show room as at least 0.1 g": a build at exactly 250.0 g shows "0 g" and nano, which is true.
- Widget #1 "fix widgets.js": not my file; fixed locally instead (see requests).
- Widget #9 dead `camera` field: kept; it documents intent and the `custom` preset uses the table.

## Requests to other owners

- Curriculum owner: `teaching/curriculum-v1.json` minutes for this chapter → 26.
- Guardian: CF-35 says a 65 mm whoop is "17–18 g without" its battery; BetaFPV lists the Air65 II at 16.6–17.8 g. I
  followed CF-35. Consider "about 17–18 g (16.6–17.8 g by the maker)".
- power-and-batteries: Vapor D5 claim "14 to 19 claimed, about 3 to 4 measured"; delete "no trustworthy measured flight
  time for a 1S tiny whoop" (fpv-size-classes K5 has 3–4 min).
- world-of-drones: "about 20 g without its battery, 25 g with it".
- Site kit owner (optional): `widgets.js` `output.set` keeps the old note when `note` is null or undefined.
- Library: `sub-250-build-2026` has no page in `site/library/`; source [28] is cited as text without a link until it does.
- Integration: `assets/data/offline-manifest.js` is out of date (check-site warning); run `node tools/build-offline.js`.

## Checks

- `node tools/check-site.js`: 0 errors (the 8 warnings are in library pages and the offline manifest, not this chapter).
  The scenic India atlas and field cards already exist, so those links resolve.
- `node tools/test.js`: 367/367 pass (14 in this chapter's model test).
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 ok, no errors, no overflow; the 360 px screenshot
  checked. The 20×20 radio notes are the quiz radios (the whole label row is the target).
