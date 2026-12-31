# Teaching review v2: Radio, video and goggles (chapter 5)

**Verdict: REVISE.** Strong core: two links in two directions, decibels taught as adding, the Fresnel "rugby ball", the RSSI/LQ conversation, an honest goggles-and-body section, and every quiz option explained.
But it contradicts chapters 2, 3, 8 and 9 on DJI availability in India and the Pocket price, never states India's 25 mW video limit, and answers the learner's questions only at the very end.
The main path is about 5,000 words but labelled "About 15 minutes". Three tables scroll sideways on a phone, there are no flashcards, and `#for-you` ignores the sim → whoop → build path.

Reviewer: teaching reviewer, 27 Nov 2026. HIGH = must fix before v2, MEDIUM = should fix, LOW = polish.

---

## HIGH

**1. Make DJI availability and prices match the other chapters.**
- `#goggles-decide`, India callout and "If unsure" callout: they say DJI O4 and Goggles 3/N3 "were not listed", and they make DJI conditional ("if DJI O4 gear can be bought lawfully…"). That is true of Robu.in only. `what-it-costs`, `should-you-build` and `choosing-your-path` build the course's Build B from DJI gear bought in India (15 Nov 2026): O4 Air Unit Pro ₹24,750 (TujoRC), Goggles Integra ₹40,999–42,999, Goggles 2 ₹47,999, N3 ₹33,039 at one dealer. Replace the scenic sentence with: "**Scenic goal:** DJI O4 is the strongest scenic choice, and Indian shops sell it (O4 Air Unit Pro ₹24,750; DJI goggles about ₹33,000 to ₹48,000). Walksnail Avatar is the alternative." Name Robu.in in the India callout. Reuse those chapters' sources.
- `#radio-choice`: the chapter prices the Pocket at ₹10,559. Every other chapter leads with ₹7,504 (Indian Robo Store) and gives ₹10,559 as the second shop. Change the table cell to "7,504 to 10,559" and add the source. Write "about ₹8,100 to ₹11,200 with cells" here, in `#q-cost` and in `#for-you`. Update takeaway 4 to match. In the FS-i6 myth, add "at the dearer shop".
- Delete "These Indian prices ran about 1.4 to 1.7 times RadioMaster's US list prices…". It contradicts `buying-and-importing` (₹7,504 in India against about ₹9,100 imported). Replace it with: "Importing is not cheaper once duty is added: see [Buying in India](../chapters/buying-and-importing.html)."
- `#q-cost` table: re-total it with the price range. Add the row "Digital, DJI: Pocket + cells + DJI goggles ₹40,999–47,999". Write the EV800 as "₹11,049 to ₹11,499 (two shops)".

**2. Answer Q9 and Q10 near the top.** Straight after the hook, add a callout (`callout--india`, title "Short answers"):
> **What does it cost?** A radio you keep for years (RadioMaster Pocket ELRS, ₹7,504 to ₹10,559) plus goggles: analog box goggles from about ₹11,000, digital from about ₹34,000 (Walksnail) to ₹48,000 (DJI), as of 15 Nov 2026. **How long?** About 2 to 4 weeks of short sessions to get used to goggles. Learning to fly is the eight-week plan in Learning to fly. **What basics?** Five: decibels, terrain, RSSI and LQ, latency, and your own eyes. [Full costs](#q-cost).

**3. State India's legal radio settings in the main path.** "25 mW" never appears, yet the table and the widget use it. At the start of the Legal callout in `#goggles-decide`, add: "As of 15 Nov 2026 the clearly lawful pair in India is 2.4 GHz ELRS control (250 mW or less is a sensible default) and **25 mW** video inside 5725–5875 MHz on safe channels." Cite it as `indian-drone-law` does. Under the `#decibels` table, add: "25 mW is India's video limit; with good antennas it still reaches more than a kilometre." In the widget, relabel `elrs900` "(physics only, not lawful in India)" and show "not lawful for video in India" when the video link is set above 25 mW.

**4. Cut the main path to about 4,000 words and fix the time.** Measured with expanders closed and the quiz left out: about 5,000 words. Move, don't delete:
- `#frequency`: move the path-loss table into the existing nerd box.
- `#small-losses`: keep "Your body, a ridge edge and mismatched antennas each cost 3 to 20 dB; match RHCP with RHCP." and the Tip. Move the table and the paragraph on where the figures come from into `Go deeper: What each small mistake costs`.
- `#turn-back`: keep the 250 Hz numbers (−108 / −93 / −98) in the text. Move the four-row table and the callout's "experts differ" paragraph into `Go deeper: Other packet rates, and where experts differ`.
- `#latency`: keep "Analog, DJI O4, Walksnail and HDZero arrive in about 14 to 44 ms; budget ArtLynk about 66 ms" and the 60 km/h example. Move the table and the HDZero/DJI definitions paragraph into `Go deeper: Measured delays, system by system`.
- `#video`: fold the "Analog is not obsolete" note into the Analog bullet.
- `#fit`: move the IPD-study paragraph and the CaddxFPV lens detail into `Go deeper: Glasses, astigmatism and IPD`.
- `#sickness`: merge the two myth blocks into one. In the fogging callout, cut the "34 °C… illustrative assumption" sentence.
- Header: "About 30 minutes". Tell the curriculum owner the time changed.

## MEDIUM

**5. Add a worked scenic example in `#try-it`, before the widget.** These numbers come from the widget's own model (2.4 GHz, 100 mW, 4 dB of gain, 1 km):
> "Drone 1 km out over the valley: in open air the control link reads −76 dBm, 32 dB above its limit, so green. Behind a ridge poking 10 m above your line of sight it falls to −97 dBm, only 11 dB of margin: amber, head back. Your 25 mW analog video (illustrative limit) was already at its edge in open air; behind the ridge it is gone. That is 'video dies first'."
Remove or cap the widget readout "Open-field range at 10 dB margin". By default it shows "12,525 m", which invites the very plan the Safety callout forbids. Show "more than 5 km (theory; never plan with it)".

**6. Rewrite `#for-you` around the learner's path.**
> **Now, in the simulator:** buy the Pocket (₹7,504 to ₹10,559) and use it as a USB joystick. A screen is fine; goggles can wait. **Tiny whoop:** check its ELRS major version matches your radio (see First flights). Buy analog box goggles (about ₹11,000) only after the `#test-first` checks. Indoors, range is never your problem; fit and sickness might be. **Your build:** Build A uses the same goggles. For the scenic dream, the expensive digital goggles (DJI O4 for the best picture) are the "buy once" decision. **Every scenic flight:** 2.4 GHz at 250 Hz, 25 mW video, a spotter, and the turn-back card (−93 / −98 dBm) in your bag.
In `#goggles-decide`, after "buy the goggles once", add: "Cheap analog box goggles are the exception: a low-cost learning pair you keep for whoops."

**7. Phone layout (checked in a 360 px screenshot).**
- The packet-rate table has five columns and "Turn now" is off-screen. In its Go deeper version, use three columns: Rate | Start back | Turn now.
- The latency table hides its failure column. In the Go deeper version, drop the rowspan and the third column, and give failure behaviour as a list below the table.
- `#adapt`: turn the four-column table into the `timeline` component ("Days 1–4 · 2–5 min", then what to fly).
- Figure 3: the "Compressed digital" label sits on the HDZero line, and the "HDZero" and "Analog" labels are crossed by the curves. Move them clear.
- The widget shows seven controls before the chart. Put "Which link", "Distance" and "Ridge" first, and the other four under "More settings".

**8. Quiz and flashcards.**
- Add 8 flashcards that ask the reader to apply an idea, not recall a term: "+6 dB does what to range?", "Why does video die before control?", "RSSI or LQ: which warns early?", "Turn-now RSSI at 250 Hz?", "Betaflight's default failsafe?", "Why do goggles decide your system?", "What can't a focus dial fix?", "First queasiness: what now?".
- Q3: the option "Any goggles show any drone's video" does not answer "why". Replace it with "The camera sets picture quality, not the goggles". Why: "Partly true, but the real reason is lock-in: DJI goggles cannot show analog or Walksnail."
- Add a prediction question: "Your digital picture is crisp as the drone drifts behind a ridge. What warning comes before it fails?" Right answer: "Almost none; it can block or freeze suddenly". Wrong answers: "Gradual snow, like analog" and "LQ drops first". Explain every option.
- Q2: link "OSD" to the seed term `osd`.

**9. Undefined jargon.** Link or define at first use:
- Link `air-unit` (defined, never linked) in the digital bullet.
- Link `box-goggles` and `slim-goggles` in `#fit`.
- Fit table header: "Focus dial (dioptres)", linked to `dioptre`.
- "Digital box (60 Hz)": "screen refreshes 60 times a second".
- "binding phrase": the shared password that pairs radio and receiver.
- "dipole": the common stick antenna.
- U.FL/SMA: push-on and screw-on antenna plugs.
- Link `betaflight`, and gloss GPS Rescue as "flies home by GPS, if fitted".
- Use `dvr` in `#video` or delete it.

## LOW

**10. Link cards (URLs confirmed with tools/fetch, 27 Nov 2026).**
- End of `#goggles-body`: **"Best FPV Goggles in 2026: Beginner's Guide to Analog and Digital FPV"**, Oscar Liang, 22 Nov 2026, https://oscarliang.com/fpv-goggles/. Why: a current guide to box vs binocular goggles, IPD and focus, covering the Cobra SD and EV800D. Look for: "Box Goggles vs Binocular Goggles" and "Leaving the Lenses Facing the Sun". Caveat: US prices, affiliate links.
- `#small-losses`: **"Best Antenna Position & Alignment for FPV Drone Transmitter and Receiver"**, Oscar Liang, 13 Oct 2026, https://oscarliang.com/antenna-positioning/ (already source 5). Why: photos of good and bad antenna mounting. Caveat: affiliate links.
- `#radio-choice`: **"Choosing the Best Radio Transmitter for Your FPV Drone: A Beginner's Guide"**, Oscar Liang, 10 Aug 2026, https://oscarliang.com/radio-transmitter/ (already source 18). Why: gimbals, protocols and form factors beyond price. Caveat: US prices.
- With these, 6 of the 7 cards come from one author. In the link-or-build log, note that a second voice should be found for goggles fit.

**11. Small fixes.**
- The widget's "Turn back" line is at limit +10, but amber starts at +15. Draw both lines ("Start back" and "Turn now").
- End the ELRS 3/4 warning with a link: "How to match versions: [First flights](../chapters/first-flights-and-safety.html)."
- `#q-cost`: no source gives a time for "the radio is quick to set up". Replace it with "set-up and first bind are in First flights".
- Takeaway 3: "start back 15 dB above the limit (−93 dBm at 250 Hz), turn now at 10 dB (−98)".
