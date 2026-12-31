# Teaching review v2: new chapter "Scenic India: where to fly" (`site/chapters/scenic-india.html`)

Reviewer: teaching reviewer (beginner persona + pedagogy; 360 px phone; planning a real trip), 27 Nov 2026. Verdict: **REVISE** (3 high, 6 medium, 5 low).

**Verdict.** The research is rich and honest: four clear checks, dated per-point results, a verbatim decision-002 legal paragraph, a no-JS card list, and a strong "green over a monument" myth thread.
But it is 8,810 words (about 55,400 px tall at 360 px; the finder alone 23,900 px) under a "22 minutes" label. The answer a trip-planner wants (where first?) sits at 43,300 px, and the region essentials mostly repeat the cards.
Three things mislead: 23 cards headed "Lawful alternative" while nothing is lawful today; a "first-trip candidates" toggle that picks Manali, Bir, Rishikesh and Kalimpong but drops Munnar, against the prose and decision 002; and readouts that count Valley of Flowers and Hampi as "Green".

Method: read PROJECT.md §1–4 and §10, both role files, `guardians/canonical-facts-v2.md` and `guardians/decisions/002-learner-path-v2.md`; read the page, `scenic-india.js`, `scenic-india.model.js` and `.css`. Ran `node tools/smoke.js site/chapters/scenic-india.html --widths 360 --viewport-only` once, with an `--eval` for layout numbers. Result: it passes, with no horizontal scroll (scrollWidth 360). The only note is quiz and checklist inputs at 20x20 px (shared components, with full-row labels). The screenshot (scratchpad `si/scenic-india-360-light.png`) shows a clean first screen: kicker, title, lede, meta, "What you'll learn". Measured at 360 px: page 55,354 px; finder top 9,996 px and height 23,931 px, filter block 505 px; Himalaya essentials 33,958 px; re-check routine 42,263 px; "Your first scenic trip" 43,325 px; pager empty; both figure SVGs 310 px wide. The legal paragraph matches decision 002 §6 word for word (checked by script). The model tests pass. Card counts: 17 red/off, 12 green/ok, 1 green-to-200-ft/ok, 7 green/permission, 2 green/off.

## High

**1. Stop calling nearby places "lawful".**
23 cards carry `<dt>Lawful alternative</dt>`. The finder intro says "the lawful-looking alternative nearby", and the Hampi section says "Lawful flying means boulder country…". That contradicts the legal box three screens earlier and decision 002 §6 ("Never write that the plan is 'inside the legal route'"). A beginner skimming cards on a phone reads "Lawful alternative: Thiksey" as permission.
(a) In all 23 `.si-alt` blocks, change `<dt>Lawful alternative</dt>` to `<dt>Green alternative nearby</dt>`.
(b) In the finder's first paragraph, replace "and the lawful-looking alternative nearby when the headline spot is red or closed" with "and a green alternative nearby when the headline spot is red or closed (a place result, never permission for your drone)".
(c) In the Hampi `<h3>` section, replace "Lawful flying means boulder country well outside the protected zone, on private land whose owner agrees." with "Once your drone holds a UIN, the realistic option is boulder country well outside the protected zone, on private land whose owner agrees."
(d) Keep "lawfully" in the hook question ("where in India could you actually fly like that, lawfully?"). It is a question, and the legal box answers it.

**2. Make the "first-trip" toggle match the chapter's own advice.**
`isFirstTripCandidate` = green + verdict `ok` + band `low`. On the current cards it returns Manali, Bir-Billing, Rishikesh and Mussoorie, Kalimpong, the Sahyadri ghats, Goa and Coorg, but **not Munnar** (verdict `perm`). The prose, the takeaways, quiz Q6 and decision 002 §3 step 5 all say the opposite: "Coorg or Munnar… the Himalaya in season two or three", with "Manali and Solang, Bir or Kalpa" named as the *later* step. A learner who presses the toggle gets four Himalayan places as first trips and loses one of the two recommended ones.
(a) Add an explicit author flag `data-first="yes"` to the cards that are this guide's first-trip picks: `dest-coorg`, `dest-munnar`, `dest-ghats` and `dest-goa`. All four are outside the Himalaya, green, below 2,000 m and in season October to March.
(b) In `scenic-india.model.js`, have `isFirstTripCandidate(p)` return `p.first === true`, read in `scenic-india.js` as `first: li.getAttribute('data-first') === 'yes'`. In `validatePlace`, add a rule: a flagged card must have zone `green`, band `low`, a region in group `rest`, and verdict `ok` or `perm`. Add a test for it. Munnar is `perm` ("estates with consent only"), and that is fine: consent is part of the plan.
(c) Change the toggle label to "Only this guide's first-trip picks (green, below 2,000 m, outside the Himalaya)". Change the finder paragraph's "Which places pass the first-trip test (green, open with checks, below 2,000 m)?" to "Which places does this guide pick for a first trip?".
(d) In "Your first scenic trip", after "start with green, lower places such as Manali and Solang, Bir or Kalpa", add: "(set the finder's region to Himachal Pradesh to see them)".

**3. Cut the page to a phone-sized chapter.**
8,810 words is about 38 minutes at an adult's reading pace, not 22, and is two to three times the teacher standard of 8–15 minutes. On a 360 px phone the finder is 36 screens of cards, and the region essentials (1,745 words) repeat most card facts a second time.
(a) **Collapse every card by default with native `<details>`, which works without JavaScript.** Keep these always visible as the `<summary>`: region kicker, title, zone chip, "Place verdict" and the alternative. Put Height, Season, Permits, Check before going and Connectivity inside the `<details>`, under a "Trip details" label. Keep `id`s and data attributes on the `<li>`. Expected finder height: about a third of today's. If the shared `.card` styles fight this, ask for a small shared rule rather than adding more chapter CSS.
(b) **Replace the two "region essentials" sections (14 `<h3>`s) with one short section**, "Patterns across India", of five bullets, each linking to its cards:
   - IB zones until 2029 close Ladakh's circuit and Gulmarg (`#dest-leh`, `#dest-pangong`, `#dest-gulmarg`).
   - The border band takes Sikkim, Darjeeling, Tawang and Sohra (`#dest-gangtok`, `#dest-darjeeling`, `#dest-tawang`, `#dest-sohra`).
   - Heritage red zones cover Rajasthan's forts (`#dest-rajforts`, `#dest-jaisalmer`).
   - Green over monuments and parks (Sahyadri forts, Hampi, Valley of Flowers) is still closed (`#dest-raigad`, `#dest-hampi`, `#dest-vof`).
   - The islands are closed in practice (`#dest-andaman`, `#dest-lakshadweep`).
   First move into the matching card's "Check before going" every fact that is only in the essentials. Examples: the Goa s.163 lapse reasoning, Kutch's "walk out onto the salt flat" warning, Meghalaya's community land, and the Kashmir judgement "that is a judgement, not a legal finding". Keep the three myth boxes. Move the Ladakh myth next to the Ladakh cards' summary bullet.
(c) Move the Go-deeper "Satellite interference, phone signal and what to finish before you leave" under the re-check routine, where the trip planning happens.
(d) After the cuts, recount the words and set the meta to the real time (aim at 15 minutes or less of core reading, with cards counted as skimmed). Update `minutes` in the course entry (shared request, item 6).

## Medium

**4. Make the widget teach the chapter's main idea: green is only check one.**
The readouts are "Places shown", "Red or border band" and "Green (to 400 ft or 200 ft)". The green count includes the Valley of Flowers, Hampi, Raigad, Kedarnath and four other "permission needed" places, so the widget repeats the myth the chapter debunks.
(a) Replace the "Green" output with "Green but closed or needing permission" (zone `green` or `limited`, verdict `off` or `perm`). Add a third output, "Open with checks" (verdict `ok`).
(b) Add a "Place verdict" select: Any, Open with checks, Permission needed or partly open, Off-limits to hobbyists.
(c) Rewrite `verdictSentence` for several places as: "Of these N places, R were red or in the border band, G were green but closed or needing permission, and O were open with checks, on 27 Nov 2026." With no filters that gives "17… 9… 13". Add a model test that asserts these three numbers for the full set.
(d) Change the figcaption's "Try" line to: "Try: choose "All Himalaya" and read how many were red. Then set the zone to "Green" and see how many green places still fail another check. Then switch on "Only this guide's first-trip picks"."

**5. Put the answer first, and repeat the legal line where the page says where to fly.**
A reader planning a trip meets the recommendation at 43,300 px. Task rule and decision 002 §6 require the legal text wherever the page says where you can fly. Today it appears once, 10,000 px above the finder and 33,000 px above "Your first scenic trip".
(a) Right after the `#lawful-today` callout, add a short callout (`callout--india`) titled "The short answer": "For a first scenic trip, once your drone holds a UIN: Coorg or Munnar between October and March, below about 2,000 m, on a field or estate whose owner agrees in writing. Many famous views were red on 27 November 2026: Leh, Pangong, Gulmarg, Gangtok, Tawang, Darjeeling, Jaisalmer's fort, Rajasthan's forts and Sohra. Save the Himalaya for season two or three. The rest of this chapter shows why, and how to check any place yourself."
(b) Add the decision-002 one-line version as a `callout callout--legal` in two places. The first is directly under the finder's `widget__head`, above the fallback, so it shows with JavaScript on and off. The second is at the start of "Your first scenic trip", replacing the first sentence of the "Not yet." paragraph. Use exactly: "As of 27 Nov 2026 DGCA has suspended registration of drones without a type certificate, so no hobby drone (whoop or self-build) can be flown outdoors lawfully in India; indoor flying is legally unsettled." Link it to `#lawful-today`.
(c) Replace takeaway bullet 1 with the same one-line version.

**6. The page is orphaned: it needs shared changes (request to the owners of `course.js` and the glossary).**
`scenic-india` is not in `site/assets/data/course.js`, so the site nav does not list it and the pager is empty (`.pager` innerText ""). The kicker says "Chapter 17", which is `filming-your-flights`' order. `site.js` `loadGlossaries` loads term files only for chapters in `course.js`. So the reference glossary never gets the five terms defined only in `glossary/scenic-india.js` (`border-band`, `sample-point`, `heritage-red-zone`, `inner-line-permit`, `protected-area-permit`), and their no-JS `href="../reference/glossary.html#term-…"` links land on nothing.
**Shared request:** add a `course.js` entry with id `scenic-india`, title "Scenic India: where to fly", part `g`, order 17 (after `scenic-flying`, 16), the real `minutes` from item 3(d), answers `[5, 14]`, path `chapters/scenic-india.html` and `ready: true`. Renumber `filming-your-flights` to 18 and `community-and-growth` to 19. Ask the `scenic-flying` reviser to add a "Next: where to fly" link. Until that lands, change the kicker to "Part G · The scenic dream" without a chapter number.

**7. Replace DJI-drone references with the learner's own drone.**
The learner cannot buy DJI drones (CF-27), and their scenic camera is Build A (CF-53). Yet the Indus card says "a DJI Neo or Neo 2 is rated only to 2,000 m", and the Khardung La card says "Both passes are above the DJI Avata 2's 5,000 m rating".
(a) Indus card: replace that clause with "Near 3,500 m any quad needs about 19% more hover power and flies about 0.84 as long as at sea level; plan shorter packs." This is CF-36 wording; do not invent a figure for 3,310 m.
(b) Khardung La card: replace with "At 5,300 m the air is far thinner than at 3,500 m, where hover power is already about 19% higher. No beginner trip belongs here."
(c) In "Why low first?", keep the Neo rating only as "even DJI rates its small Neo drones for take-off only up to 2,000 m".

**8. Make the Coorg worked trip match the routine, and add the car-heat rule.**
The worked trip says "Check the map for that exact field two weeks before and the day before". The routine, the warning box and quiz Q5 say a week before, the evening before and on the morning you fly. A planner will follow whichever they read last.
(a) Change the trip's cadence to "a week before and the evening before, and screenshot both". Keep the 6 a.m. check.
(b) For a 250 km drive, add after the first sentence: "Carry the packs at storage charge in a LiPo bag in the cabin, and never leave them in a parked car (51–67 °C in 15 minutes)." That is CF-42; link to `scenic-flying.html`.
(c) Add "after checking the drone still weighs 250 g or less with the pack you will fly" to "brief your spotter". Build A's nano class is the stated reason for the choice.

**9. Add "check zero" to the re-check routine.**
The routine starts with permits, but the first gate is registration (the page itself calls it "check zero"). Add a first `timeline` item. When: "Before you book". Text: "Is registration open, and does your drone hold a UIN? Check DGCA's drone page. If not, make it a scouting trip with a camera." (The checklist's first item already covers this; leave it.)

## Low

**10. Heights outside the Himalaya.**
"Every place outside the Himalaya in this list lies well below 2,000 m" sits uneasily with the Munnar card. That card names Kolukkumalai and Ooty, and both are commonly given as about 2,100–2,250 m. Every non-Himalayan card shows only "Below 2,000 m", which a planner cannot compare. Check the beyond-Himalaya dossier. If it has SRTM heights, give the number on each card as the Himalayan cards do. If not, change the sentence to "most places outside the Himalaya in this list lie below about 2,000 m (heights not sampled)". Drop "well".

**11. Trim the four-checks list for a phone.**
Step 1 is about 130 words of zone rules, with heights, distances, penalty and IB. Step 3 cites four laws. Each step should be two or three short sentences, ending "Details: Where you can fly". Move rule numbers, the ₹1 lakh penalty and the Wild Life Act penalty into one Go-deeper "The law behind each check". Keep the 400/200 ft numbers and "check the map before every flight" in the core text, since the ceiling section depends on them.

**12. Figure 1: show check zero, and keep it legible.**
The SVG renders 310 px wide at 360 px (scale 0.78), so its `t-small` labels shrink to roughly 9–10 px.
(a) Add a top row "0 Drone has a UIN", with a red cross in all four columns and the caption "Today check zero fails everywhere." This makes the chapter's central fact visual.
(b) Widen the label column, or move the four place names into a legend below the grid on narrow screens. A `viewBox` of about 360 wide with the same content would also help.

**13. Quiz Q4 (South Goa ban) tests a legal technicality.**
Replace it with a sample-point question that a planner will actually face: "The Dhordo village point in Kutch was green on 27 Nov 2026. You walk 3 km out onto the salt flat to launch. What should you do first?" Correct option: "Look up that exact spot: an Air Force red zone began about 3 km east and north-east of the village." Distractors: "Nothing: the village was green" (a sample point is one spot), and "Fly below 200 ft" (the 200 ft cap is for 8–12 km from an airport; it does not open a red zone). Move the Goa lapse fact into the Goa card.

**14. Small wording fixes.**
(a) Status note: "written and reviewed on 27 November 2026" becomes "written on 27 November 2026", until the v2 reviews pass.
(b) Finder intro and widget title: "39 famous scenic places" becomes "39 destinations (some cards group several nearby spots)". For example, one card is "Pangong, Nubra, Tso Moriri and Hanle".
(c) Sinhagad card: its temporary zone ends 29 Nov 2026, two days after the check. Add to the chip text "(25–29 Nov 2026)", so a reader in December does not count it as permanently red.
