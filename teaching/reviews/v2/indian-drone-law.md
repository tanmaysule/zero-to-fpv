# Teaching review v2: chapter 7, Indian drone law (`site/chapters/indian-drone-law.html`)

Reviewer: teaching reviewer (beginner persona + pedagogy), 27 Nov 2026. Verdict: **REVISE** (5 high, 6 medium, 4 low).

**Verdict.** It is accurate, well sourced and unusually honest about grey areas, with a working explorer and five applied quiz questions.
It buries the learner's question 5 under five sections, never states the import ban it promises, and leaves "registration is suspended" with no practical next step.
The main path is about 4,900 words (≈4,280 of prose) against a "15 minutes" label. It has seven myth blocks, a radio section full of jargon and no flashcards.

Measured with expanders closed (words): head+hook 344 · big-picture 298 · weight 165 · explorer 170 · licence 314 · registration 274 · swap-parts 184 · pilot-certificate 317 · rpc-course 147 · goggles 538 · everyone 268 · silent 206 · radio 533 · may-change 219 · read-source 155 · quiz 501 · takeaways 120 · for-you 147.

## High priority

**1. Answer question 5 in the first screen.** Insert a callout after the second hook paragraph, before the "Not legal advice" callout:

```html
<div class="callout callout--legal" role="note"><p class="callout__title">Short answer <span>As of 15 Nov 2026</span></p>
<p>Your first drone, a tiny whoop of 250 g or less flown for fun, needs no pilot certificate, no type certificate and no insurance. On paper it needs a registration number (UIN), but DGCA has paused registration for drones like it, so today there is no routine way to get one. Everyone must check the zone map, fly safely and report a lost or crashed drone within 48 hours. Your own build will probably weigh more than 250 g. Then goggle flying is unsettled even with a spotter, and paid flying is off the table.</p></div>
```
Cite [1][14] in the box. Change the lede's "Answers your question" line so it points to the box.

**2. Deliver the legal side of question 6, which the header promises.** The chapter never says that complete drones may not be imported. Add a short `h3 id="import"` titled "Can a friend bring one from abroad?" at the end of `#big-picture`, about 70 words: "One more gate sits before the five. Since 9 February 2022 India has banned importing complete drones, whether ready to fly, partly built or as a full kit, whatever the weight. Parts stay free to import. A friend cannot lawfully bring you a DJI Neo or a tiny whoop in their luggage, but they can bring motors or a flight controller. Details: [buying and importing](buying-and-importing.html#the-ban)." Add the source DGFT Notification 54/2015-20 (dossier `india-import-customs` [S1]) to the source list. Mention import in takeaway 1 as well.

**3. Turn "registration is stuck" into something the learner can act on.** Today the only advice is "check DGCA's page". After the `#registration` as-of callout, add a `callout--tip` titled "If unsure: while registration is paused". It should say: you cannot get a UIN for a whoop or a self-build today, and Rule 14's text still applies. We know of no penalty case, but that is not permission. The lowest-risk way to fly meanwhile is a nano drone, in a green zone, on land where you have permission, with a spotter. Check the DGCA banner monthly and register once the route reopens. Add "keep your GST invoice" only with a cite from the buying chapter. Repeat one sentence of this in `#for-you`.

**4. Rewrite `#for-you` around the learner's three stages and their dream.** Use a `timeline`:
- **Simulator:** no drone law applies.
- **Tiny whoop bought in India (≤250 g as flown):** nano. Goggles with a spotter, a zone check, report it if lost, and the registration tip.
- **Your own build:** decide its weight before buying parts. A typical 5-inch is micro, so goggles alone fall outside the model exemption, goggles with a spotter are unsettled, insurance is expected, and paid or monetised clips need certificates you cannot get.
- **The scenic dream:** a drone behind a ridge is out of sight under every reading. Planning a monetised channel? Read the `#pilot-certificate` table first.

Keep the "Next" links. Stay within about 200 words.

**5. Add flashcards; the chapter has none.** After the quiz, add `<div class="flashcards" data-component="flashcards" id="cards-law">` with 8 cards that ask the learner to apply the rules:
1. "245 g whoop + 30 g camera?" → Micro (275 g); nano exemptions gone.
2. "What does nano skip?" → Type certificate, pilot certificate, insurance. Nothing else.
3. "UIN" → The drone's number plate. Required by Rule 14; paused for non-type-certified drones since Nov 2025.
4. "Model drone" → ≤25 kg, recreation, education or research only, within line of sight. Skips the type certificate.
5. "Commercial (micro)?" → Our reading: any purpose of earning money or money's worth.
6. "Quad lost, can't find it?" → An accident. Report it within 48 hours and keep proof.
7. "Licence-free radio default" → 2.4 GHz control; 25 mW video on R4–R6 or F1–F7.
8. "Civil Drone Bill" → A draft (16 Sep 2025), not law.

## Medium priority

**6. Layering. Fix the label first, then move about 650 words into expanders.** Change "About 15 minutes" to "About 25 minutes", and ask the curriculum owner to change `minutes` from 15 to 25. Moves, all kept in full:
- `#big-picture`: keep sentence 1 of the "rulebook" paragraph, adding "still in force under the 2024 aviation law". Move the Adhiniyam and Niyam sentences into a Go deeper box, "Where the Drone Rules sit in Indian law".
- `#licence`: move the "all 96 … 189 …" statistics into a Go deeper box, "Why the type-certificate route is closed". The main text keeps: "In practice no hobby or FPV drone has a type certificate."
- `#registration`: move the August 2025 cancellation sentence, and the whole `#swap-parts` h3, into one Go deeper box, "If registration reopens: parts swaps and cancellations". The DGCA link card stays in the main text.
- `#rpc-course`: cut it to three sentences (5–8 days, ₹30,000–55,000 plus GST, no acro or goggle flying, so not worth it for this dream). Move the hours and fees into a Go deeper box.
- `#goggles`: move the "Why unsettled?" paragraph into a Go deeper box.
- `#silent`: move the Rule 52 and Rule 49(3) material into a Go deeper box, "If an official stops you". Keep "screenshot the zone map each flight" as a one-line tip.
- `#may-change`: cut the NPNT paragraph to two sentences. `#read-source`: fold the trust-order paragraph into the monthly-check expander, and keep the link card.

**7. `#radio`: too much jargon and a table too wide for a phone.** Raceband, bands A, B, E and F, "edge channels", ISM2G4, Dynamic Power, duty cycle, dBi and CE mode are not defined in this chapter or in `radio-video-goggles`.
- Link `raceband` (it is already in the glossary) at the first use in Figure 3's caption. Add one sentence: "Analog video channels come in named sets of eight (bands A, B, E, F and R, for Raceband); only some fall inside India's window."
- Cut the main table to three rows: 2.4 GHz control; analog video; digital video. Shorten the Setting cells, for example "ExpressLRS 2.4 GHz, 250 mW or less". Add one line below it: "Do not use: any 900 MHz control (including ExpressLRS 'IN866' and Crossfire), 1.2/1.3 or 3.3 GHz video, or any 6 GHz drone link."
- Move the removed rows' detail, the e.i.r.p. and dBi sentence, ISM2G4 and Dynamic Power into a Nerd box, "The exact limits". Add the dossier's fine print, which the chapter now leaves hanging: strict compliance would need about 16 mW, but most VTXs offer 25 mW as their lowest normal level (`india-wireless-wpc` Table A6).
- Add to the main text: "A VTX sold as '800 mW' (as in the `choosing-your-path` build) must be set to 25 mW, with the higher levels removed." This is the dossier's vtxtable advice.

**8. Seven myth blocks is too many on a phone; cut to four.** Merge "Nano drones are exempt from everything" (`#licence`) with "Drones under 250 g don't need registration" (`#registration`) into one block in `#registration`. Turn the "50 ft and night flying" myth into one sentence in `#silent`. Keep the DGCA-course, self-built paid shoots, 1 W/FCC and Bill myths.

**9. `#goggles` link cards.** Keep the UK CAA card. I fetched it on 27 Nov 2026: FPV flying needs an observer who stands next to you, can talk to you and keeps direct sight. Change its "Look for" to the "Flying with the help of an observer" and "Flying using first-person view (FPV)" paragraphs. **Cut the EASA card.** The fetched page is a hub, its FPV answers sit under sub-headings the card does not name, and it repeats the CAA point. Add no new cards: the dossiers rate every hobby-law explainer OUTDATED or AVOID, so BUILD is right.

**10. Quiz.** The questions are applied, and every option has an explanation; good. Fixes:
- In Q2, Q3 and Q5 the correct option is the longest one, which gives it away. Trim each to the length of the wrong options. For Q2: "Not prohibited for a nano; a spotter is still the safe default."
- Add Q6 about a lost drone: "Your 200 g whoop flies off over fields and you cannot find it. What now?"
  - (a) "Nothing; nano drones are exempt." Wrong: Rule 30 does not exempt nano.
  - (b) "Report it within 48 hours, and keep proof you sent it." Correct.
  - (c) "Report it only if it hits someone." Wrong: "goes missing" counts as an accident.

**11. `#licence` table: four columns on a 360 px phone.** Drop the "Small (2–25 kg)" column and add one sentence under the table: "Over 2 kg, a pilot certificate is always needed." Change Insurance for micro from "Expected" to "Yes, by implication of Rule 44" so a beginner reads it as a duty.

## Low priority

**12. Glossary links.** Link `nano-drone` and `micro-drone` at their first use in `#weight` (they are in the glossary but not linked), and `tiny-whoop` in the hook or in Figure 1.

**13. Contradictions with other chapters.** Report these to their owners; this chapter changes only the insurance wording (item 11).
- `radio-video-goggles.html` says Indian rules "expect you to keep a hobby drone within your visual line of sight". That contradicts `#goggles` and quiz Q2 here, since nano has no line-of-sight condition. Fix there: "…for drones over 250 g; see the law chapter."
- `scenic-flying.html` says to report a lost drone "on DigitalSky". This chapter says the route is unclear and suggests emailing DGCA; the scenic chapter should defer to this one.
- `where-you-can-fly.html` says micro "needs" insurance; this chapter says "Expected" (see item 11). Everything else matches: 400 ft, 200 ft at 8–12 km, ₹1 lakh, 48 hours, RPC exemptions.

**14. Widget label.** "Paid, sponsored or monetised" treats monetised as certainly commercial, but the `#pilot-certificate` table says "probably". In `indian-drone-law.js`, rename the option to "Paid, sponsored or monetised (treat as commercial)".

**15. Small wording fixes.** In the `#goggles` "key with teeth" analogy, say where it breaks: "The analogy is ours; the law never mentions spotters." In the `#licence` UIN row, change "Yes, on the text" to "Yes on paper (paused)".
