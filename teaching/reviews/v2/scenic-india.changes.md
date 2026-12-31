# Change log v2: `site/chapters/scenic-india.html` (27 Nov 2026)

Reviser applied `research/reviews/chapters/scenic-india.v2-fact.md` (3 major, 13 minor) and
`teaching/reviews/v2/scenic-india.md` (3 high, 6 medium, 5 low). Binding files: canonical facts v2 and
decision 002. Files changed: the page, `scenic-india/scenic-india.model.js`, `.js`, `.css`, `.model.test.js`.
The glossary file was not changed.

## Fact review

| Item | Done |
|---|---|
| M1 first-trip toggle | Now an explicit author flag `data-first="yes"` on Coorg, Munnar, Sahyadri ghats and Goa (teaching 2b). `validatePlace` requires a flagged card to be green, below 2,000 m, outside the Himalaya, and `ok` or `perm`. Test asserts exactly those four and no Himalayan card. Munnar stays `perm` ("estates with consent only"), labelled as a first-trip pick. Toggle: "Only this guide’s first-trip picks (green, below 2,000 m, outside the Himalaya)". |
| M2 Kodagu | Opened The Hindu, 25 Aug 2026 (a Forest Department press release): unauthorised drone flights over forest areas around Nelji and Peruru are prohibited under forest and wildlife laws. Coorg card now says this, with the new source. The Coorg region paragraph was removed (teaching 3b). |
| M3 broken link | Kedarnath ban URL fixed (`…utn26042402481`); seizure now cites ETV Bharat [S33] (checked: HTTP 200). |
| m1 Rohtang | "None for Manali or Solang. Rohtang Pass needs an online permit" + rohtangpermits.hp.gov.in (checked). `data-permit` stays `none-found` (Rohtang is not in the card title). |
| m2 Andaman | "None found for Indian visitors at these points (not fully researched)". |
| m3 Amarnath | "from 1 July until the yatra ends (in 2026 it ran 3 July–28 August)". |
| m4 Hampi fee | "on ASI’s undated FAQ (current fee unverified)". |
| m5 Sohra | Reworded: approval is for promoting less-known sites; drones not mentioned; ask the village. |
| m6 Mullayanagiri | "in neighbouring Chikkamagaluru". |
| m7 cadence | Coorg trip: a week before and the evening before, screenshot both; 6 a.m. check kept. |
| m8 DJI ratings | Indus and Khardung La cards use CF-36 wording; "Why low first?" keeps only "even DJI rates its small Neo drones…". |
| m9 checklist | "(Today: registration is suspended for every hobby drone; see Indian drone law.)" |
| m10 CF-15 | Added to "On site" in the re-check routine. |
| m11 CF-42 | Added to the Coorg trip (LiPo bag, never in a parked car, 51–67 °C). |
| m12 seasons | Second seasons from the Himalaya atlas table: Kashmir Apr–Jun; Manali Mar–Jun; Bir, Kinnaur, Garhwal, Kumaon Mar–May; Darjeeling hills Mar–Apr. Visible labels regenerated from `data-season`. |
| m13 one-line caveat | One-line §6 version as a `callout--legal` inside the finder, above the fallback and cards. |
| Idukki lead | Not pursued (unverified whether drones are named). |

## Teaching review

| Item | Done |
|---|---|
| 1 "lawful" | All "Lawful alternative" → "Green alternative nearby" (test forbids the old label); finder intro reworded; Hampi sentence removed with the essentials. |
| 2 first-trip picks | As M1, plus "(set the finder’s region to Himachal Pradesh to see them)". |
| 3a cards | Verdict and alternative stay visible; height, season, permits, checks and connectivity sit in a native `<details>` "Trip details" (works without JS; 44 px summary). |
| 3b essentials | Both region-essentials sections (14 h3s) replaced by "Patterns across India": five bullets linking to cards, plus the Ladakh and fort myths. Facts that lived only there moved into cards: Leh orders lapse and archive, Kashmir "a judgement, not a legal finding", Hadimba Temple, Shivneri/Sindhudurg, monsoon, Goa s.163 lapse, Rajasthan heat, Kutch salt flat and tent city, Dholavira/Lakhpat/Mandvi, Meghalaya community land, Jarawa Supreme Court ban. |
| 3c Go deeper | Satellite/signal/finish-online box moved under the re-check routine (prepaid-SIM line added there). |
| 3d time | Core prose about 3,450 words; meta "About 20 minutes (15 of reading, plus the finder and quiz)". Request below. |
| 4 widget | New "Place verdict" select; readouts "Places shown", "Red or border band", "Green but closed or needing permission", "Open with checks"; new sentence; test asserts 17 / 9 / 13 for the full set; figcaption "Try" line rewritten. Links to `#dest-…` clear filters when the target card is hidden. |
| 5 answer first | "The short answer" `callout--india` after the legal box; legal callouts in the finder (one-line) and at the start of "Your first scenic trip"; takeaway 1 is the one-line version. |
| 6 orphan | Kicker now "Part G · The scenic dream" without a number. Shared request below. |
| 7 DJI | As m8. |
| 8 Coorg trip | Cadence, car-heat rule, and the 250 g weigh-in before the spotter brief. |
| 9 check zero | First timeline item "Before you book". |
| 10 heights | The atlas has no heights outside the Himalaya: sentence now "most … below about 2,000 m (heights not sampled)"; cards say "Below about 2,000 m (not sampled)"; Munnar notes Kolukkumalai and Ooty may lie higher. |
| 11 four checks | Steps shortened; rule numbers, ₹1 lakh penalty, s.163 duration, Wild Life Act and Official Secrets Act moved to Go deeper "The law behind each check". 400/200 ft and "check the map before every flight" kept. One "Details" line after the list, not one per step. |
| 12 Figure 1 | Row "0 Drone UIN" with a cross in all four columns; caption says check zero fails everywhere today; row labels at full text size (shortened to fit). |
| 13 quiz Q4 | Replaced by the Dhordo salt-flat question; Goa lapse moved into the Goa card. |
| 14 wording | Status note "written on…"; "39 destinations (some cards group several nearby spots)"; Sinhagad chip "(25–29 Nov 2026)". |

## Conflicts resolved by the binding files

- The task rule says the §6 paragraph goes wherever the page says where to fly. So "Your first scenic trip" opens with the **full** paragraph (teaching 5b asked for the one-line version there). The finder and takeaway use the one-line version, which decision 002 allows for callouts. The paragraph appears verbatim twice (checked by script).

## Checks

- `node tools/check-site.js`: 0 errors on this page. The 87 errors reported are all in `reference/roadmap.html`, which belongs to another agent.
- `node tools/test.js`: 369/369 pass (13 chapter tests).
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 ok. The only note is the shared 20 px radios and checkboxes (plus a 1 px toggle input). Screenshots are in `qa/screenshots/v2/scenic-india/`.

## Requests for shared changes

1. **course.js / curriculum owner:** add `scenic-india` with the title "Scenic India: where to fly", part `g`, order 17 (after `scenic-flying`), `minutes: 20`, answers `[5, 14]`, path `chapters/scenic-india.html`, `ready: true`. Renumber `filming-your-flights` to 18 and `community-and-growth` to 19. Until then, the nav, the pager and the reference glossary do not include this page or its five terms. Once it lands, the kicker can show the chapter number again.
2. **scenic-flying reviser:** add a "Next: where to fly" link to `scenic-india.html`.
3. **Dossier owners:** add the Kodagu Forest Department notice (The Hindu, 25 Aug 2026) to `destination-atlas-rest-of-india` §5 and the Rohtang permit portal to `destination-atlas-himalaya` row 7.
