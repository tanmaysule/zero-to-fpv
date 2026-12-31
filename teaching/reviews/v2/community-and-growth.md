# Teaching review v2: Community, help and where this can lead (chapter 18)

**Verdict: REVISE.** The chapter is honest, well sourced and India-specific (the channel planner and the "who is who" honesty are better than anything on the open web). The R4/R5/R6 and F1/F3/F7 arithmetic is correct.
But it is out of date on its own terms today (27 Nov): it sends the learner to two races that ended on 21 Nov. It has no flashcards, its quiz never tests question 7, and "What this means for you" ignores the learner's own path (simulator, whoop, Build A analog 5-inch, cinewhoop dream).
Everything is on the main path, with no expanders. Club fees, careers statistics and paperwork crowd out what this learner needs now: help, mentors and the first group flight.

Reviewer: teaching reviewer, 27 Nov 2026. HIGH = must fix, MEDIUM = should fix, LOW = polish. The main path is about 4,540 words with tables and the quiz (about 3,600 of prose), so the length is fine; layering and order are the problems. The moves in item 5 pay for what items 3, 4, 8 and 9 add.

## HIGH

**1. Remove the "upcoming" events that have already happened.** The UTL race (20–21 Nov) and the TechnoXian Galgotias event (20–21 Nov) are over.
- `#scene`, the as-of callout "Races you can still catch": retitle it "An open race, as an example". Put it in the past tense: "The UTL Ignition Challenge (20–21 Nov 2026, Atria University, Bengaluru) was open to hobbyists, students and clubs, with a ₹1,000 entry fee per team.[5] Watch for its next edition." Delete "MultiGP Open Class" (undefined) and "A good first outing…".
- City finder callout: "Bengaluru: the Atria race this month" becomes "Bengaluru: an open race at Atria University, Nov 2026". Make the Delhi NCR TechnoXian entry "Nov 2026". Avoid "this month" or "next" anywhere.
- `#for-you`: delete "(the Bengaluru event on 20–21 Nov is the next)". Point instead to the IIT Bombay Techfest race (each December, [4]) and the MultiGP chapter page for this year's date (not confirmed here: techfest.org needs JavaScript).

**2. Add flashcards and two quiz questions, including one on question 7.** The handbook asks for 5–12 cards, and this chapter's own learner question (reviews and reputation) is never tested.
- Add `div.flashcards#cards-community` after the quiz, with cards that make the learner apply an idea: "Friend's quad on R7: fine in India?" (no: 5880 MHz is outside the band); "Three analog pilots: which channels?" (F1, F3, F7 at 25 mW; four or more take turns); "Intermodulation" (phantom signals that can land on a third pilot's channel); "Pits" (never a video transmitter on); "Spotter" (the easiest way into a group); "Dead-on-arrival flight controller: who first?" (the Indian seller); "Tutorial shows Configurator 4.x" (probably before Dec 2025); "Paid shoot with your 5-inch" (no lawful route: RPC plus a type-certified drone); "Commissioned work" (the client owns it unless a written contract says otherwise).
- Quiz Q5 (reviews): "A popular creator calls a frame 'the best for beginners'. The description has affiliate links, the frame carries his name, and there is no 'Ad' label. What do you do?" Correct: "Treat it as an opinion bent by sales: look for measurements, the date and a second, independent source." Wrong: "Trust it: no label means he wasn't paid" (ASCI requires labels for affiliate deals too). Wrong: "Ignore every creator review" (measurements can still be right; discount the word "best").
- Quiz Q6 (field): "You arrive at a field where two pilots are flying. Your analog 5-inch came set to R1. What first?" Correct: "Keep it unplugged, ask which channels are in use, and agree a free India-legal channel before any battery goes in." Wrong: "Plug in at the pits to check your video." Wrong: "Fly on R1, since nobody is using it." (Explain: R1 is 5658 MHz, outside India's band.)
- Q1: replace the "big WhatsApp group" distractor with "The Betaflight Discord". That is the tempting wrong answer. Explanation: "Volunteers can help you find the cause, but a dead-on-arrival part is a return to the seller."

**3. Rewrite `#for-you` around this learner's path and dream.** Proposed text, as an `ol.timeline`:
- **Now, on the simulator:** Bookmark Betaflight's help page and IntoFPV's Beginner Questions, and read a few threads each week. Open FPV India's MultiGP page and message the organiser nearest you for the local group chat. Keep the date table beside every tutorial.
- **When your tiny whoop arrives:** It is analog and under 250 g. Flying with a friend? Use F1 and F7 at 25 mW.
- **When you build:** A part dead on arrival goes back to the Indian seller first. An arming or setup problem goes to Discord or IntoFPV, written up with the help template above (see also [When it will not arm](your-first-build.html#arming-flags)). At your first group day: F1, F3 or F7, nothing powered in the pits, a spotter beside you. Your Build A 5-inch is micro class: registration is stuck, and it cannot legally earn money.
- **Toward the dream:** Your first scenic flight needs a spotter, and this is where you find one. If you ever want paid work, the only open door today is a sub-250 g cinewhoop and a written contract.
- Keep "If you are the only pilot in your city…", then close the course: "That is the whole course. Go back to [Your first 30 real flights](learning-to-fly.html#first-30) whenever you need the next step."

**4. Answer question 7 early and explicitly, and build on chapter 9 instead of repeating it.** The reader reaches `#reviews` 60% of the way down, and `choosing-your-path#reading-reviews` already teaches a five-point review check.
- Right after the hook, add a `callout--note` titled "Your two questions, short answers". (1) "How do the brands compare? Honestly, the evidence is thin. No independent survey ranks FPV brands, and most reviewers earn from what they recommend. Our brand table is in [Which brands have earned trust](choosing-your-path.html#brands). In India your real protection is the shop's return policy." (2) "What didn't you know to ask? Where to get help, how to fly safely with others, how to spot an outdated tutorial, and what changes if someone pays you. That is this chapter."
- `#reviews`, paragraph 2: replace with "You met the two-minute review check in [Choosing your path](choosing-your-path.html#reading-reviews). Here are three checks to add for India: the ASCI labels, retailer-made content, and the tutorial's date." Define "co-branded product" inline: "a product sold under the reviewer's own name".

## MEDIUM

**5. Layering: the chapter has no expanders. Move these sections (nothing is cut):**
- `#orgs`: keep one sentence on the main path: "Besides FPV India, you will hear of the Aero Club of India, aeromodelling clubs and campus contests. None runs a beginner FPV programme yet." Move the table, the "Two leads we could not confirm" warning and the "DGCA-sanctioned" myth into `details.deeper` "Go deeper: who is who, and two leads we could not confirm".
- `#three-pilots`: move the sentence "The phantoms sit at 2a − b and a + b − c…" into a Nerd box "The phantom arithmetic", together with the worked line 2 × 5806 − 5769 = 5843. Cut "What you should see" to its last two sentences (the fallback and If-unsure callout repeat the rest). Fold the Legal callout into the If-unsure callout as one line: "Limit: 25 mW e.i.r.p. in 5725–5875 MHz; foreign plans often use channels outside it. Not legal advice; see [Your radios have their own law](indian-drone-law.html#radio)."
- `#paperwork`: keep step 1 (weigh it with the camera) on the main path. Move the other five steps into "Go deeper: the paperwork for a paid shoot".
- `#paid-work`, the Money callout: keep its first and last sentences. Move the wedding count and the BCCI tender into the paperwork expander.
- `#careers`: keep the opening sentence, one line "Funding swung from a 2025 surge to a 97% fall in 2026", the myth, and the If-unsure callout. Move the training, instructor and agriculture-university figures into "Go deeper: the numbers behind drone jobs".

**6. Define or link jargon at first use.** Undefined: the channel names (add to `#meetups`: "Analog channels have short names: a band letter and a number. F1 is 5740 MHz and R4 is 5769 MHz."), "heats" ("rounds of a few pilots at a time"), "GitHub" ("the site where the software's makers track bugs"), "the wiki" ("Betaflight's own documentation"), and "e.i.r.p.". These glossary terms exist but are not linked: `analog-video`, `vtx`, `digital-video`, `eirp`, `betaflight`, `elrs`, `edgetx`, `uin`, `egca`, `digitalsky`, `affiliate-link`, `failsafe`, `tiny-whoop`, `cinewhoop`, `five-inch`, `freestyle`, `long-range-quad`, `fpv-wing`, `cinelifter`, `vlos`, `nano-drone`, `micro-drone`, `all-up-weight`, `gst`, `simulator`.

**7. Reorder by when the learner needs it.** [Staying with it](learning-to-fly.html#stay) tells the learner to "find a community early", yet this chapter frames it as after the dream. Proposed order: hook, the short-answers callout, `#find-people` (with `#scene` shortened to its first paragraph plus Figure 1), `#unstuck`, `#reviews`/`#date-stamp`, `#meetups`/`#three-pilots`, `#beyond-year-one`, `#paid-work`, `#careers`. Change the hook's second paragraph to begin: "You don't have to wait for that ridge. The first half of this chapter is for this week, while you are still on the simulator."

**8. Add the dossier's mentor and meetup advice that is missing** (`india-fpv-community-and-getting-help` §3.3–3.4):
- In `#find-people`, add a step "Make it easy to say yes": "Offer to spot or carry gates first, bring a quad that is already bound and failsafe-tested, and ask for one specific thing ('can you watch my first three packs?')."
- Add a safety line: "Meet strangers first at a public event, in daylight, and tell someone where you are."
- In `#meetups`, add "Keep your quad about 15 m from the pilot area, and power it down as soon as you pick it up" to the pit card.
- Add a `callout--warning`: "Posting footage of an illegal flight can become evidence: Instagram posts led to arrests in Uttar Pradesh in 2025." Cite it from the dossier's source.

**9. Link cards** (both URLs confirmed on 27 Nov 2026 with tools/fetch):
- In `#find-people`, after the steps: "FPV India chapter page", MultiGP, https://www.multigp.com/chapters/view/?chapter=FPV-India. Why: India's race dates and organisers. Look for: Races and the organiser contact. Caveat: racing only.
- In `#unstuck`, beside the Betaflight card: "Beginner Questions", IntoFPV forum, https://intofpv.com/forum-beginner-questions. Why: a searchable archive of answered beginner problems. Look for: the pinned "Some common questions New pilots ask". Caveat: community opinion, global.
- Turn the "Ask in a way people can answer" tip into a worked example for their own build: "Build A: GEPRC Taker F405 stack, ELRS receiver, Betaflight 2026.6.2. Props off, battery in: it won't arm. Arming flag shown: [copied exactly]. Tried: re-bound the receiver. Photo of the receiver wiring attached." Link [When it will not arm](your-first-build.html#arming-flags).

**10. Tie the growth table to what the learner will own.** Add under it: "If you built Build A, you already own analog goggles and tools. Going digital means swapping in a DJI O4 Air Unit Pro (₹24,750) and buying DJI goggles; see [The side door](choosing-your-path.html#side-door)." "Building and 3D printing" row: "Tools ₹3,398 if you have none (chapter 14's kit covers them); the new spend is a printer." Cinewhoop row: `choosing-your-path` shows a Pavo20 Pro II at ₹49,063 at another shop, so add "prices vary by shop".

## LOW

**11. Phone reading.** Make the city finder a `ul`, one city per line, and put the gap cities on one line. Split the Money callout into two short paragraphs. The header says "About 18 minutes" and the curriculum says 10; after these edits, set it to about 20.

**12. Small accuracy and consistency fixes.** In the `#date-stamp` table, the last row should read "R1, R2, R7 or R8 (and the edge channel R3)". That matches `indian-drone-law`, where R3 is called risky. "Spectators are welcome at public events" has no citation: cite [14] or soften it to "Public races usually welcome spectators; ask the organiser." Takeaway 1 says "10 FPV India races"; add "since Nov 2023".

**13. Clean-up and Figure 2.** Delete the template's "COPY THIS FILE…" comment in `<head>`: it shows up as stray text in text extracts. Add a row to Figure 2: "Which part should I buy?" → "Local group or shop, then this guide". Smoke test at 360 px: zero errors, no overflow.
