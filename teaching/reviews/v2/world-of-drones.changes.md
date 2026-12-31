# Change log v2: world-of-drones (chapter 1)

- **Date:** 27 Nov 2026 · **Reviser:** chapter 1 reviser
- **Inputs applied:** `teaching/reviews/v2/world-of-drones.md` (16 points), `qa/reviews/v2/world-of-drones.widgets.md` (8 findings), `research/reviews/chapters/world-of-drones.v2-fact.md` (30 findings). Binding: `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`.
- **Files changed:** `site/chapters/world-of-drones.html`, `site/chapters/world-of-drones/world-of-drones.model.js`, `world-of-drones.js`, `world-of-drones.model.test.js`, `site/assets/data/glossary/world-of-drones.js`.

## Words and minutes

Counted with expanders closed (article text minus `details.deeper`, SVG, widget fallback and sources):

| | Before (v1) | After (v2) |
|---|---|---|
| Prose (incl. callouts and link cards) | 3,666 | 4,080 |
| Tables in the main path | 741 | 193 |
| **Main path, prose + tables** | **4,407** | **4,273** |
| Quiz + flashcards | 528 | 856 |
| Inside expanders | 87 | 1,344 |

**Header minutes: 25** (main path 4,273 words ≈ 21 min at 200 wpm, plus the quiz and flashcards ≈ 26 min). The v1 header said 14.

## What changed

**Facts and the path (D002, canonical register)**
- Added the D002 §6 "Flying lawfully today" paragraph verbatim as a `callout--legal` in `#your-sub-area`, right after the learner path; the one-line version closes the takeaways and "What this means for you". New sources: DGCA non-TC notice and DGCA home page.
- Nano callout rewritten: nano skips only the type certificate, RPC and insurance; it still needs a UIN, the map, police orders and 48-hour reporting (route unclear); import ban since 9 Feb 2022 at any weight, no individual exemption (CF-01, CF-08, CF-15, CF-20).
- Whoop is now the Aquila20 FPV Kit (₹38,849, Zbotic, in stock 27 Nov, re-read today); Air75 II out of stock. Removed "very low legal exposure", "light legal friction", "safe indoors" and "buyable in India" without the CF-05 caveat.
- DJI goggle and camera drones are now "closed to you" everywhere (CF-27): ladder item 3, the If-unsure callout, the styles tables, the quiz.
- Ladder item 1 is now the sub-250 3-to-4-inch O4 Pro quad, named as the guide's scenic camera (Build A, about 217 g); item 4 (5-inch) is "the documented alternative first build" with its micro-class limits (D002 §5).
- Numbers aligned with CF-33/35/37: whoop about 25 g with battery (17–18 g without), 3–4 min; 5-inch micro, about 550–710 g, 3–6 min ("about 5–6 mixed, 3–4 hard"); Aquila20 122 g, about 10 min; latency wording "as low as 15–19 ms in racing mode; measured 14–44 ms digital, 10–20 analog". Citations moved off [Oscar's beginner guide], which does not contain them, to the Air65 II, Vapor D5, Avata-2-vs-5-inch, Aquila20 and Seeker3 pages.
- Goggles callout gives the CF-11 split (nano: not prohibited, spotter default; micro: goggles alone probably fail; with spotter unsettled; ridge = out of sight). India callout adds the 200 ft band, temporary red zones and the map check (CF-12).
- Explorer LR4 Li-ion figures marked "measured on the previous version" (page, fallback and widget). Quiz 4 uses CF-44 (5–20 h, drill gates). Rules amended 2022, 2023 and 2024. MoCA counts: "none is a nano, hobby FPV or DJI drone"; "grow every month" removed. DGCA SOP adds "illegally imported or foreign-manufactured drones". Neo 2 rated time "without the goggle transceiver (17 with prop guards)". Cinewhoop prop sizes made consistent (1.6–3.5 in).
- Low: Mini 4 Pro labelled "older"; duplicate citation removed; status note replaced with the v2 note the task specified; as-of badges on the three legal/India callouts set to 27 Nov 2026; access dates refreshed to 27 Nov 2026 only for sources re-read today.

**Teaching**
- "Short answer" `callout--tip` before `#how-many-types`; FPV defined in the hook.
- Moved into expanders (nothing true deleted): the official words; the weights list behind Figure 2; the flight-time table; India's drone world in numbers (counts, light show, farm drones and the farm-drone myth, BVLOS, armed forces, Army order, incident list); the product-by-product seeing/flying table; the full styles table ("Styles in numbers").
- `#who-flies-why` and `#neighbours` merged into one list of three rings; Safety callout cut to its core.
- Airframes table cut to 3 columns; main styles table is 3 columns (Style | In one line | For you now?). All captions ≤ 45 characters.
- Figure 1 redrawn with 16-unit text (viewBox 400×330), "By hand" pill, row label "2. India weight class". Figure 2 redrawn as five two-line rows, nano and micro highlighted, no bars. New Figure 3 "Let go of the stick" (angle vs acro).
- Control ladder: motion controller is a sentence, not a rung; opening line ties it to Figure 1.
- Glosses and terms: 4S 550 mAh (cell-count, mah), type certificate, RPC, UIN, O4 Pro, Li-ion, DGCA, green airspace (airspace-zones); "large camera on a motorised steadying mount"; latency car analogy.
- Quiz: Q3 is now an application question (goggles + handset: FPV, not acro); Q4 fixed (5–20 h, no built-in false reason, D002 caveats); new Q6 (let go at 30°). Every option explained. Added `cards-world` with 8 flashcards.
- Link cards: deleted acro, Avata-2-vs-5-inch and MoCA cards and the `#go-read` heading; added the Oscar Liang types-of-drones card after the first myth; beginner's-guide card at the end of `#fpv-styles`; video card at the end of `#your-sub-area`.
- Takeaways split and given a path bullet and the flying-today line. "What this means for you" is a concrete five-step list for this learner, with ₹ from CF-52, links to What it costs, Learning to fly, Choosing your path, the new `scenic-india.html` atlas and `reference/field-cards.html`.

**Interactive (`#weigh-widget`)**
- HIGH: notes are always passed as a string, so stale notes ("plus or minus 4 g", "Over the line by 36 g") clear. Test added (`weight note is always a string…`).
- Li-ion pack: `approx` now used: readout shows "about 365", note "Approximate…", bar "4S Li-ion (approx.)". Test added.
- Labels: "Extra gear on top of this kit (action camera, antenna, prop guard)"; "India weight class"; class note and caption say Rule 5 counts the whole take-off weight; caption says presets include the stock camera.
- Model guards: `classify(NaN)` returns null (was "Large"); `evaluate` on an unknown drone returns null (was a TypeError). Tests added, plus tolerance-boundary and rounding tests (246/246.1/250/254/254.1 g; headroom 0.1 and −45.7).
- Whole numbers shown without ".0" (`places` helper, tested). `syncPacks` sets the select directly: one render per change. Pack `short` labels for bars (tested); Mini 5 Pro Plus labelled "derived" with its arithmetic. Live region now announces only the class.
- `node tools/test.js`: the 14 world-of-drones tests pass.

## Review points rejected or changed, and why

1. **Teaching HIGH 1 (make the 5-inch the default first build, "Rungs 1 and 2 are scenic cameras to add later"):** rejected. D002 §5 sets the sub-250 g 3-inch (Build B, then Build A) as the default and explicitly overrules this item. The 5-inch is "the documented alternative".
2. **Teaching HIGH 5 wording (₹4,700–8,400 now; whoop "flown indoors" for ₹37,000–43,000; first build per Choosing your path):** changed. Used CF-52 (₹9,000–12,100; Aquila20 ₹38,849; build ₹40,000–47,000), the indoor caveat (CF-06) and the UIN gate; "Not now" also lists DJI drones as closed rather than "importing a complete DJI drone".
3. **Teaching 11 "For you now?" values ("5-inch: Your first build"):** changed to "The alternative first build"; the 3-inch micro row is "Your first build, then your scenic camera"; goggle drone "Closed to you in India".
4. **Teaching 12 "let pills wrap to two lines":** not needed; wider pills fit single-line 16-unit labels.
5. **Fact #24 (CF-04 "about 180–190" vs MoCA's 178):** kept 178 with its date, as the fact reviewer advised; conflict is with the guardian.
6. **Fact #27 status note wording:** replaced by the exact note the task specifies.
7. **Teaching 10, Neo 2 Manual needs the FPV Remote Controller 3:** added, but linked to Choosing your path rather than cited, because DJI's Neo 2 FAQ (re-read 27 Nov) confirms the entry-level Manual mode but not the controller requirement (that comes from the ecosystem-compatibility dossier).
8. **Widget 7, is the Mini 5 Pro Battery Plus sold in India:** not checked; the bar is labelled derived. The Mini 5 Pro is a DJI drone closed to private buyers anyway; it stays in the widget only as the tolerance example.

## Not re-verified today

Jetayu's ₹65,624 Neo 2 combo price (from the goggle-drones dossier); Everse's "authorised entities" status (per CF-27, 27 Nov); the Seeker3-derived 5–7 min sub-250 estimate (sub-250-build K24, UNCERTAIN). Re-read today: DGCA non-TC notice, BetaFPV Aquila20 page, Zbotic BetaFPV page, Oscar Liang Air65 II, Vapor D5 and Avata-2-vs-5-inch pages, DJI Neo 2 FAQ.

## Requests for shared files

- `teaching/curriculum-v1.json` / `course.js`: set world-of-drones `minutes` to 25 (now 14).
- Site kit: table captions are clipped inside `.table-wrap` at 360 px (teaching review 11); we shortened ours to ≤ 45 characters as a workaround.
- Guardian: the two conflicts the fact reviewer raised (CF-04 count; fpv-subgenres log's Avata 360 "about 400 g" vs DJI's 455 g).
