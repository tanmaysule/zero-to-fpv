# Release v2: Zero to FPV, India edition (27 November 2026)

## 1. What changed for the learner

**The legal headline changed.** DGCA's website still says (checked live on 27 Nov 2026) that registration of
drones without a type certificate has been "temporarily suspended until further notice", since November 2025.
Drone Rules 2021 Rule 14 requires a registration number (UIN) for every drone, nano included, and no hobby
exemption exists. So **no hobby drone (whoop or self-build) can be flown outdoors lawfully in India today**,
and indoor flying is legally unsettled. Every page now carries the same paragraph, word for word
(`guardians/decisions/002-learner-path-v2.md` §6, 32 copies checked by script). v1 had implied the plan was legal.

**The learner's path is now one binding decision** (`guardians/decisions/002-learner-path-v2.md`):
1. Now: simulator (Liftoff) with a RadioMaster Pocket on ExpressLRS 2.4 GHz, 5–20 hours judged by drill gates.
2. Whoop: BetaFPV Aquila20 FPV Kit (₹38,849, the only whoop kit in Indian stock), indoors only if you accept
   that indoor flying is legally unsettled.
3. First build: the **sub-250 g 3-inch analog quad** (about ₹31–32k in parts), bought and built now, flown
   only once it has a UIN. The 5-inch is the alternative.
4. Then the 3-inch digital (DJI O4) build as the scenic camera; first scenic trips below about 2,000 m (Coorg, Munnar).
5. Check DGCA's drone page once a month; the decision lists what would change it.

**One facts register** (`guardians/canonical-facts-v2.md`): every number used on more than one page (prices,
weights, flight times, law, duty, rupee rate, versions, sim hours, build times) has one agreed value, source,
as-of and re-check date. v1 chapters contradicted each other on about a dozen of these.

## 2. What shipped

- **All 18 v1 chapters, the questions page and the roadmap:** Opus fact review (94 high, 227 medium, 222 low
  findings), Opus teaching review (85 high, 129 medium, 85 low), Sonnet interactive review (1 high, 51 medium,
  117 low), then an Opus reviser per page: 899 fixes applied, 95 review points rejected with reasons
  (change logs in `teaching/reviews/v2/*.changes.md`).
  - Main paths now honest about length: 20–30 minutes each (v1 labels said 10–16); detail moved into
    "Go deeper" expanders, not deleted. The whole guide is about 8½ hours of reading.
  - "Your first build" rewritten around the sub-250 g build: Indian parts and stock, weigh-in to 250 g,
    all-in-one-board wiring map, 4S smoke stopper, 25 mW VTX, bench tests until the UIN; 5-inch in an expander.
  - Interactive bugs fixed with tests (stale readouts, acro drift ignoring wind, absurd range units, etc.).
- **New chapter 17, "Scenic India: where to fly":** 39 destination cards (23 Himalaya, 16 rest of India) with the
  zone colour found on DigitalSky at sample points on 27 Nov 2026, permits, height, season, connectivity and
  what to check; filters including "first-trip candidates"; works with JavaScript off. No map outline anywhere.
- **New reference page, "Field cards":** ten tickable, printable checklists (before leaving home, field,
  pre-flight, indoor whoop session, first power-up, after each flight, charging, LiPo fire, crash or fly-away,
  travel with batteries).
- **Offline mode** (GitHub Pages only; no change on file://): "Save the guide for offline use" (about 1.0 MB of
  data; with the library about 2.2 MB more), installable as an app; pages and calculators work with no signal.
  Tested by going offline in headless Chrome. The deploy now runs `node tools/build-offline.js`.
- **Research:** 60 dossiers got a Sonnet fact-check-and-fix pass (1,159 claims checked, 194 corrected,
  149 marked uncertain; a log at the end of each). Six new dossiers: destination atlases (Himalaya, rest of
  India; 231 map points queried), sub-250 g build, India legal-status matrix, ecosystem lock-in, first-scenic-flight
  playbook; the three Opus ones also had an adversarial review and revision. **Library: 63 dossiers, 0 drafts.**
- **Shared fixes:** checklists with inline links no longer overflow on phones; table captions wrap; slider thumbs
  and sort buttons meet touch-target sizes; screen readers hear only the main result, debounced; long URLs wrap;
  `check-site` warns on past `data-recheck` dates.
- **Consistency sweep** (`guardians/v2-consistency-sweep.md`): settled 10 register conflicts, fixed 71
  misdirected citations on Scenic India, garbled source titles, and stale text on 8 pages; added "What changed
  in v2" to About and a registration line to the home page.

**Quality gates:** `node tools/check-site.js` 0 errors (7 warnings: http links inside library sources, size);
`node tools/test.js` 371/371 (v1: 173); `node tools/smoke.js` on all 26 main pages at 360 and 1280 px in both
themes (104 runs) and all 64 library pages at 360 px: no errors, no sideways scrolling.

## 3. Findings worth knowing (from the research)

- Ladakh: Leh town, Nubra, Pangong, Tso Moriri, Hanle, Kargil, Drass are red (IB zones created April 2026);
  Gulmarg and Gurez too. Manali, Solang, Bir, Kaza, Kalpa, Rishikesh, Auli, Sonamarg were green at sample points.
- Rajasthan forts and Jaisalmer town are red (monument red zones, Nov 2025–Jul 2026); Sahyadri forts, Goa,
  Hampi airspace, Coorg and Munnar were green at sample points (ground rules still apply: ASI, forest bans).
- Owning 900 MHz radio gear (ExpressLRS 900, Crossfire) needs a DoT authorisation since 23 Jun 2026: buy 2.4 GHz.
- Video transmitter: 25 mW is the clearly lawful figure; the Aquila20's VTX goes to 350 mW, so set it low first.
- Customs: parts are free to import, but parts shipped together can be treated as a complete drone; a foreign
  post office reportedly seized about 75 drones from parcels in six months.
- Air India: drones up to 2 kg in cabin or hold; batteries out and in the cabin.
- Accident reporting: Rule 30 says 48 hours; the 2025 Accident Rules may require 24 hours (UNCERTAIN for hobbyists).

## 4. Honest status

- Facts are as of 27 Nov 2026. Zone results are point samples on one date; local orders expire and reappear.
  Re-check dates are in the register; the first ones fall in December 2026 (prices on 11 Dec).
- Library dossiers are "fact-checked (Nov 2026)", not "reviewed": one focused pass on the 12–20 highest-stakes
  claims each, not a full review.
- Not done: testing on a real phone, a screen-reader pass (the new debounced announcements are untested with
  one), and a second review round of the revised chapters (one citation-integrity audit only, §5).

## 5. Citation audit

After the consistency sweep found 71 misdirected citations on one page, a Sonnet auditor per page checked every
in-text citation on the 19 chapters and the questions, roadmap and field-cards pages against its source's title,
publisher and URL (and the research dossiers where needed): **2,123 citations, 8 fixed, 30 left as "unsure"**
(plausible but a better source may exist; listed in the workflow journal, not blocking). Numbering and source
entries were intact on every page.

## 6. Backlog

1. Re-check the volatile facts on their dates (register column "re-check by"); DGCA registration monthly.
2. When registration reopens: rewrite the §6 paragraph, the roadmap and the first-flight chapters (decision 002 §7).
3. Real-phone and screen-reader testing; a second review round of the most-used chapters.
4. Optional: a digital (O4) sub-250 build-along; the full site architecture (still deferred).
