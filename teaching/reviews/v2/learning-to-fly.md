# Teaching review v2: Chapter 12, "Learning to fly"

Reviewer: teaching reviewer (beginner persona and pedagogy), 27 Nov 2026. Verdict: **REVISE**.

**Verdict.** The honesty labels, simulator table, readiness checklist, sim-transfer table and seasons plan are excellent, but the learner meets five overlapping ladders, acro drills before acro is explained, and a planner that contradicts the chapter's headline.
**Length:** about 4,400 prose words with expanders closed (5,600 with tables and quiz), the top of the range, while the header says "About 15 minutes". Move about 600 words into expanders, reorder, and add about 250 on the learner's own path (simulator → whoop bought in India → own build → scenic flight).
**Also:** question 11 is not answered on the first screen; the spotter advice is incomplete for a build over 250 g; Q1 is recall; there are no flashcards.

Counts: 5 high, 8 medium, 6 low.

## HIGH

**1. Answer question 11 first, and lead with the learner's route.**
- After the hook, add a `callout--tip` "Short answer" (cite [5][2][6][7]):
  > **How long does it take to learn to fly?** On your path, about two months in a simulator (5–20 hours, judged by pass tests), then months of real packs on a tiny whoop and then on your own build. Our estimate for a first scenic flight is about 6 to 12 months with one or two real sessions a week; fewer sessions, longer. Nobody has measured this properly: try your own numbers in the planner below.
- "What you'll learn" bullet 1: "An honest timeline for your path, simulator to whoop to your own build: months, not days, with numbers."
- In `#how-long`, put `#route-acro` first. Cut `#route-dji` to about 70 words: drop the hover-accuracy sentence, and replace "See Choosing your path for whether…" with "In India this is a comparison, not an option: private buyers cannot import complete drones, and dealers restrict DJI sales ([why](choosing-your-path.html#dji-goggle-drones))."

**2. The planner contradicts the prose and its own caption.** With the defaults (5 × 30 min sim, 1 real session × 8 packs, December start), `learning-to-fly.model.js` gives a first scenic flight from **Aug 2027 to Nov 2028 (8–23 months)**. The fallback says "June to December of the next year". Raising sim sessions from 5 to 6 changes nothing; a second real session gives **Mar–Dec 2027**. So the caption ("raise simulator sessions to 6… win back the wait") and "Simulator hours… are the lever" teach the opposite of what the widget shows.
- `learning-to-fly.js`: `realSessions` default `2` (the dossier's steady plan is "one or two real sessions at the weekend", learning-curve-timeline line 123). `#planner` If unsure: "…one or two real sessions at the weekend."
- Fallback: "…two real sessions of 8 packs a week from December 2026: a first scenic flight between about March and December 2027. With one session a week, the slow end stretches to late 2028."
- Caption: "Try: drop real sessions to 1 and watch the slow end stretch towards two years. Then add simulator sessions: they bring the first real flight closer, but after that, real packs set the pace. Then compare a June start with an October start."
- "Two things to notice": "The simulator gets you to the starting line in any weather; after that, real packs set the pace, which is why the season matters. And the 'comes slowly' column is not failure: it is the normal spread between people."
- Check `#seasons` "a March start… up to about six months" against the planner; soften if not shown.

**3. Put the learner's path into Figure 1 and `#for-you`.**
- Figure 1 step 5: "5 Your own build" / "Open field, spotter, 10–20 easy packs" (the 10–20 is from `#stay`). Step 6 says "20+ packs on that quad", but the `#route-acro` table says "5–10 local sessions" (40–80 packs): use "5–10 sessions on that quad" in both. Update `<desc>` and caption.
- Rewrite `#for-you` (facts already in the guide):
  > **Now:** Laptop without a graphics card? Start free on WebFPV, then VelociDrone or The Zone; with one, Liftoff (₹899). Buy the radio you will keep, the RadioMaster Pocket ELRS ([Choosing your path](choosing-your-path.html#decide)), set up Mode 2, Acro, and Angle and ARM on switches, and start the eight-week plan with a log.
  > **After the readiness test (about February at that pace):** read [Indian drone law](indian-drone-law.html), then buy a ready-made 1S analog whoop from an Indian shop ([prices](what-it-costs.html); stock runs out) and fly the first 30 flights with a helper.
  > **While you fly the whoop:** build your 5-inch ([Your first build](your-first-build.html): 2–4 weeks with parts in stock in India). It weighs over 250 g: open field, spotter, 10–20 easy packs first.
  > **Your scenic flight:** an October–February window, after 5–10 local sessions on the build, at dawn, on permitted land.

**4. Spotter callout is incomplete for the build.** `#when-wrong` "Spotter and distance" says only that the Rules "do not require or define a spotter". `indian-drone-law.html` explains that a drone over 250 g flown in goggles keeps its "model" exemption only if someone sees it directly. Add (link `spotter`, `vlos`; cite [33]): "For a drone over 250 g, like the 5-inch you will build, the spotter matters legally too: in goggles, only someone watching the drone directly can keep the flight within line of sight. See [Indian drone law](indian-drone-law.html)."

**5. Reorder so nothing is used before it is taught.** Sim week 2 is "First acro", but Angle and Acro are explained two sections later; out-and-back, figure-8, orbit and hover box are defined only in `#drills`. New order (ids unchanged): hook + short answer → `#how-long` → `#planner` → **`#ladder` + `#drills`** → **`#angle-or-acro`** → `#simulator`…`#sim-transfer` → `#first-30` → `#when-wrong` → `#where` → `#seasons` → `#stay`. Under Figure 1: "Step 1 is the eight-week simulator plan below; steps 2–4 are your first 30 real flights; step 5 is your build." Move the Mode 2 paragraph to the start of `#sim-radio`.

## MEDIUM

**6. Layering (about 600 words; header "About 15 minutes" → "About 30 minutes").**
- `#planner`: the season-factor assumptions ("The planner assumes…" to "…not an official figure") → Go deeper "How the planner works".
- `#sim-choose`: the FPV.SkyDive sentence, the "Money and devices" callout and the DJI-simulator half of the DRL warning → Go deeper "Prices, GST, refunds and simulators to avoid". Keep in the warning: "Do not buy the DRL Simulator (₹349): no developer news since May 2023 and its servers are reported down."
- `#sim-setup`: the 33/17/8 ms arithmetic → nerd box; link `frame-rate`.
- `#route-acro` table: drop the "Simulator hours" column (it repeats the sim plan).
- `#where`: label Mumbai "(order of 14 Nov–13 Dec 2026)".

**7. Make the sim numbers agree.** `#sim-weeks` says "five sessions of 25 minutes… about 17 hours… the experts' 10-hour floor", but the planner and dossier use 5 × 30 min. Write: "five 30-minute sessions a week for eight weeks is about 20 hours, the top of the experts' 5–20 range." In the myth, change "a floor" to "a starting point". Q1's explanation quotes "5–10" hours, which is not in the chapter: use "5–20, or '10+'".

**8. `#when-wrong`: fit it to the whoop.** A whoop has no GPS, yet "Video breaks up" opens with GPS Rescue. Rewrite: "On your whoop, or in any tight or busy place: disarm. Over open, empty ground you may punch out… Later, on a build with GPS Rescue set up and tested, use it." Battery: `first-flights-and-safety.html` says land at the on-screen warning (default 3.5 V per cell). Prefix: "On your first flights, land when the warning appears ([Day one](first-flights-and-safety.html)). Once you know your packs, …3.1–3.2 V under load is normal." Link `lipo`, `voltage-sag` and `cell-count` (for "1S").

**9. Quiz and flashcards.**
- Replace Q1: "You have 25 sim hours, but one in three 3-minute test flights ends in a reset. Ready for the whoop?" (Not yet: the gate is three clean flights in a row, not hours. Distractors: "Yes, 25 h is above 5–20"; "Yes, in Angle mode"; "No, you need 100 hours".)
- Add: "You fly one real session a week. What brings your first scenic flight forward most?" (A second real session; explain why the options of a sixth sim session, longer sim sessions and a March start are weaker.)
- Q3, first option: rewrite the explanation so it is wrong for "needs nothing" and "daily in a small flat", not for being indoors (see 13).
- Q4, third option: "A whoop has no GPS: nothing brings it back, and flying blind over people is dangerous."
- Flashcards `id="cards-learning"`, 6–8 prediction cards: Angle released vs Acro released; readiness gate; "in a row"; when to disarm; video lost over people; storage 3.80–3.85 V; Mode 2; what the sim cannot teach.

**10. Jargon: link at first use** (keys exist): `tiny-whoop`, `arming` (sim week 0, checklist), `self-level` (week 1), `horizon-mode`, `vlos` ("line of sight", `#ladder`), `spotter`, `lipo`, `failsafe`, `gps-rescue`, `uin`, `digitalsky`, `type-certificate`, `freestyle`, `five-inch`, `elrs`, `kinetic-energy`, `readiness-gate`. Define or cut "throttle limited" (first-30, flights 6–12), "tail-in / side-on", and "RTX 2060-class" ("a gaming graphics card").

**11. Phone: make `#first-30` a timeline.** Its three-column table with long cells scrolls sideways at 360 px. Use `ol.timeline` ("Flights 1–5", "6–12", "13–20", "21–30"), each step with two short paragraphs: drills, then pass test.

**12. Link cards** (both confirmed live with tools/fetch today):
- `#sim-radio`: replace the EdgeTX card (keep it as a source) with Oscar Liang, "How to Setup Radiomaster Pocket Radio | Upgrades, Tips and Tricks", https://oscarliang.com/setup-radiomaster-pocket/, 6 Aug 2023, reader comments active in 2026. Why: setup for the radio this guide recommends: stick calibration, USB mode "Ask", a dedicated "FPV Sim" model with RF off. Look for: "Creating a Profile for FPV Sims". Caveat: 2023 screenshots; affiliate links.
- End of `#for-you`: Unmanned Tech, "The Cinematic Trap: Why Your FPV Journey Shouldn't Start with the Perfect Shot", https://www.unmannedtechshop.co.uk/blogs/knowledge-base/cinematic-trap-why-fpv-journey-shouldnt-start-perfect-shot, 28 Jul 2026. Why: the learner's own route to the dream, from simulator to whoop to repairable quad to cinematic flying. Look for: "The Beginner Route to Cinematic FPV" and the repeatability test. Caveat: UK retailer that names its own products; US$; not India-aware.

**13. Indoor flying: a cross-chapter conflict (for the orchestrator).** This chapter and `indian-drone-law.html` call indoor legality unsettled. `first-flights-and-safety.html` ("first hovers with a tiny whoop indoors") and `choosing-your-path.html#decide` ("fly it indoors") give no caveat. In `#where`, add: "Physically, a large clear room is the safest place for a whoop's first hovers ([Day one](first-flights-and-safety.html)); legally it is a grey area, so read the law chapter and decide knowingly." Ask the owners of those two chapters to add the matching caveat.

## LOW

**14.** The safety callout's energy comparison (26 g at 3 m/s, "2,500 times") clashes with `first-flights-and-safety.html` (30 g at 5 m/s, 0.4 J, "about 780 times"). Use that chapter's figures and link it.
**15.** `#seasons`: "38–43 hours by October" is our own arithmetic, not [9]. Label it "(our arithmetic)" and keep [9] for the monsoon dates only.
**16.** The glossary terms `frame-rate`, `readiness-gate` and `self-level` are defined in this chapter's file but never linked (covered in 6 and 10).
**17.** `#stay`: shorten the gym-study sentence to "In a large study of gym members, 63% quit before month three [40]. It is not about FPV, but it is why this plan is built to survive month three."
**18.** `brains-and-flight-modes.html` quotes a forum rule of 20–30 sim hours. Add "(some forum veterans say 20–30)" to the "How sure are we?" callout so the chapters do not look contradictory.
**19.** "How sure are we?": add "treat pack counts as a rough range, not a target."
