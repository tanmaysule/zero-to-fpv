# Teaching review v2: Scenic flying (chapter 16)

Reviewer: teaching reviewer · 27 Nov 2026 · `site/chapters/scenic-flying.html`

**Verdict: REVISE.** Rich, honest, India-specific, and the chapter closest to the dream; the air → mountains → travel → abroad frame works.
But the main path is about 6,650 words with one expander (header says "About 15 minutes"), the licence question is answered only two-thirds down, and the video-loss advice mixes up three situations.
"What this means for you" is generic rather than about sim → whoop → own build, three facts contradict neighbouring chapters, and there are no flashcards.

Counts: High 5 · Medium 6 · Low 4.

---

## HIGH

**1. Layer the main path to about 4,400 words; set meta to "About 30 minutes".** Move (not cut) unless marked:
- `#thin-air`: lab-study sentences → existing nerd box. Main text keeps: "Real propellers do a little worse, so treat the table as the best case."
- `#density-altitude` warning: lead with the builder: "Your self-built quad has no altitude rating, so the margin is yours to judge. DJI rates the small Neo and Neo 2 for take-off only up to 2,000 m, below almost all of Ladakh.[4][5]" Avata 360/Avata 2 ceilings and braking-room advice → Go deeper "Ratings of DJI goggle drones".
- `#cold`: Avata 2 battery-rules paragraph → Go deeper "A maker's cold-weather rules"; keep its last sentence (−10 °C ratings) in the main text.
- `#heat`, car callout: keep "Car cabins in sun can reach 51 to 67 °C within 15 minutes, and cracking the windows does not help.[16] Never leave LiPos in a car." Rest → Go deeper.
- `#seasons`: monsoon-dates paragraph → Go deeper "The monsoon calendar, 2026".
- `#humidity`: keep condensation; one sentence each for fog ("barely affects the radio link, but you must still see the drone"), dust (avoid the March–May afternoon build-up), salt (clean and dry after a beach day). IMD classes, Delhi normals, 0.01 dB/km, Chavara sand, conformal coating → Go deeper "Fog, dust and salt in numbers". Move the misplaced wind myth box up into `#wind`.
- `#ridges`: step 3 (link settings) and the antenna link card → one Go deeper (see item 5).
- `#return-height`: table → Go deeper "Three terrain situations, three return settings"; keep the row-C lesson in prose.
- `#body`: keep sentence 1, the Leh 48-hour rule, "AMS usually starts 2 to 12 hours after arrival, so feeling fine on day one proves nothing", and the not-medical-advice line. CDC and UV figures, plus the long-range link card (a kind of flying with no lawful hobby route in India), → Go deeper "Altitude illness and sun".
- **Cut** the "Your first mountain trip" callout; its content moves into `#for-you`.
- `#gate-count`: keep "Two spares" and "Drones in the hold" plus "Spare packs stay with you, never in the overhead bin.[46]" Rest of the bullets, the ₹10 lakh penalty, `#trains` and the "Rules that are moving" callout → Go deeper "Circulars, trains and what is changing".
- `#gate-customs`: paragraph 2 (CBD-III, ATITHI, Red Channel) → Go deeper "Taking your own drone out and back".
- `#abroad`: keep the intro, "three patterns" and the "If unsure" callout. Table plus UK and EASA cards → Go deeper "Country by country".

**2. Answer the licence question near the top.** Right after the hook, add a Legal callout, "Short answers before you plan a trip": "Licence: for hobby flying, a nano or micro drone needs no pilot certificate, but the zone map, the 400 ft (120 m) green ceiling and keeping it in sight apply everywhere, mountains included. A friend bringing you a drone: complete drones are a prohibited import." Link `indian-drone-law.html#licence` and `buying-and-importing.html#friend`. Then trim `#legal-mountains` to its three bullets and the conservative-habit sentence.

**3. Untangle the video-loss drill** (`#ridges` step 4, quiz Q2). It blurs three cases: video lost but control kept; a switch-triggered GPS Rescue; a real failsafe. The radio chapter (`#failsafe`) says Betaflight's default failsafe just drops the drone, and Betaflight's GPS Rescue guide says not to touch the sticks during a real failsafe until video is solid. Replace step 4 with: "**Picture breaking up? Climb, don't turn.** If you still have control, climb straight up into line of sight. If you set GPS Rescue on a switch, flip it. If the drone has started a failsafe by itself, hands off the sticks until the video is solid. No video after 20 to 30 seconds: cancel, disarm and search near the last picture.[29]" In the return table, rename the column "(Betaflight default)" to "GPS Rescue, 'highest point' mode", and add above it: "None of this happens unless you set it up; out of the box, Betaflight's failsafe drops the drone."

**4. Rewrite `#for-you` stage by stage:**
- **Simulator now:** practise "picture breaks up → climb, don't turn" until it is automatic.
- **Whoop:** nothing changes in your first months, except that whoop packs are spare batteries too: plan for two per person in the cabin when you fly anywhere.
- **Your 5-inch build:** no altitude rating, so run its sea-level flight time through the calculator before a hill trip. Don't idle its video unit in the sun. Set up and test GPS Rescue (if fitted) at home, props off first (`first-flights-and-safety.html#failsafe`).
- **First scenic trip:** below about 2,000 m, at a place green at its sample point in `where-you-can-fly.html#scenic-spots` (for example Munnar, Coorg, Hampi). Cool months, early morning, a spotter, in sight, land with margin.
- **Himalaya, season two or three:** 48 hours' rest in Leh, a tested failsafe, and a map check for each exact spot (see item 5).

**5. Fix three contradictions with neighbouring chapters.**
- `#ridges` says 50 Hz ELRS gives "roughly 12 dB more" than 500 Hz, "about four times" the range. The radio chapter's table gives −105 vs −115 dBm, so 10 dB, about three times the range. Fix it and link `radio-video-goggles.html#turn-back` (which names 250 Hz as the scenic default).
- `#legal-mountains` says to report a lost drone "on DigitalSky… Ask the law chapter whether that applies to you." The law chapter says Rule 30 covers nano drones and that the route is unclear since eGCA. Replace with: "A missing drone is an accident to report within 48 hours, nano drones included (Rule 30); the route is unclear, see Indian drone law."
- `#body` suggests flights "near your base" in Leh, but `where-you-can-fly` lists Leh and Pangong Tso as red or restricted at their sample points, and Kaza (Spiti) as green. Say so.

## MEDIUM

**6. Quiz.** Q1's stem says "warm afternoon" but a distractor reasons from cold air: change the stem to "cool morning". In Q4, the explanation "IATA caps the number" contradicts the page (the cap of 18 arrives with the 2027 edition). Change it to: "That is the US rule. Indian screening lists two spares per person; IATA's 2027 edition adds a cap of 18." Add two questions, every option explained:
- (a) **Predict:** "Which needs more hover power: 45 °C on the plains at 200 m, or 15 °C at a 2,000 m hill station?" Answer: the hill station. By the nerd-box formulas it sits near 2,450 m density altitude, against about 1,260 m on the plains; confirm with the calculator. Distractors: "the plains: heat beats height"; "the same".
- (b) **Apply:** "A 249 g quad on holiday in the UK: need anything?" Answer: a Flyer ID (from 100 g) and an observer beside you for goggles. Distractor: "under 250 g is exempt everywhere".

**7. Add flashcards** (`cards-scenic`, after the quiz), using the page's own wording: Density altitude · Spare thrust · Height above take-off · Ridge shadow · Watt-hours · Two-spare rule · Red Channel.

**8. Jargon.** Link the existing glossary keys at first use: `internal-resistance`, `thrust-to-weight`, `elrs`, `packet-rate`, `bitrate`, `gps-rescue`, `failsafe`, `betaflight`, `inav`, `arming`, `return-to-home`, `gnss`, `mountain-surfing`, `long-range`, `vlos`, `spotter`, `air-unit`, `storage-voltage`, `li-ion`, `dgft`, `uin`. Define these inline: dB (link the radio chapter's `#decibels`), omnidirectional, momentum theory, 6S2P, Remote ID, TRUST.

**9. Link cards, at most three new ones** (URLs confirmed with tools/fetch on 27 Nov 2026):
- `#ridges`: Betaflight, "GPS Rescue", https://betaflight.com/docs/wiki/guides/current/GPS-Rescue · Docs. Look for "Test GPS Rescue very carefully… at close range, with defaults, over soft grass" and the hands-off warning. Caveat: written before the 2026.6 rebuild.
- `#body`: District Administration Leh, "48 hours acclimatization for tourists arriving in Leh", https://leh.nic.in/48-hours-acclimatization-for-tourists-arriving-in-leh/ · 1 min. Look for: you may visit nearby areas of Leh town during those 48 hours.
- Altitude Go deeper: CDC Yellow Book, "High-Altitude Travel and Altitude Illness" (source 35's URL). Caveat: written for clinicians.

**10. Aim the calculator's "Try" line at the builder.** Add: "Then choose 'No rating (self-built)', enter your own quad's sea-level flight time, and watch spare thrust shrink."

**11. Phone.** The `#return-height` table has 4 columns of sentences. Inside its Go deeper, turn it into three `.steps` items (Situations A, B and C), each listing the three outcomes as short lines.

## LOW

**12.** `#cold`: "half… at around −20 °C". Power-and-batteries gives "−18 °C" from the same source. Use −18 °C.

**13.** Hook, paragraph 3: add "The first two parts matter for any trip, even a hill station; the last two only when you travel."

**14.** `#battery-budget`: add "This 60% is extra mountain margin; the normal landing rule (about 3.5 V per cell) still applies" and link `power-and-batteries.html#when-to-land`.

**15.** Takeaways bullet 5: change "two spares" to "two spare packs per person (whoop packs count)".
