# Teaching review v2: Chapter 6, "The brain: flight controllers and flight modes"

Reviewer: teaching reviewer (beginner persona and pedagogy), 27 Nov 2026. Verdict: **REVISE**.

**Verdict.** The ladder, the four meanings of "mode", the failsafe table and the honest Angle-vs-Acro section are excellent, but they are buried under build-shopping detail and GPS-hold trivia.
**Length is fine** (about 4,060 main-path words); layering is not. Move about 900 words into expanders and spend about 400 on what a beginner is missing: arming, why anyone flies Acro, and what "let go" means for the throttle.
**Also:** question 12 is answered only 60% of the way in; the widget teaches a wrong lesson (Acro ignores wind); two quiz questions are recall; there are no flashcards.

Counts: 5 high, 9 medium, 6 low.

---

## HIGH

**1. Answer question 12 in the first screen.** Add a `callout--tip` after the hook (before `#brain`), reusing the citations from later sections:

> **Short answer: how many flight modes?** Counted as *kinds of help*, about six: the rungs of the ladder below. A Betaflight quad, like the one you will build, gives you three to fly in (Acro, Angle and Horizon) plus safety nets such as GPS Rescue. DJI drones give three or four letters (C, N, S, M), and only M is Acro. You will learn Acro, with Angle on a switch. Full table: [How many modes](#each-company).

**2. Fix the `#try-it` widget: Acro ignores wind.** With default wind 4 m/s, tilt 0 and speed 0, Acro reads 0 m and Angle about 18 m, so a beginner learns "Acro is steadier in wind", which is false. The caption says "in calm air" while wind reads 4.
- In `brains-and-flight-modes/brains-and-flight-modes.model.js`: `acroDistance = angleDistance(p, t) + 0.5 * a * t * t`. At tilt 0 the lines overlap, which is the real lesson. Update `.model.test.js`, the nerd box and the fallback (30°, 5 m/s, wind 4 now gives about 127 m).
- New caption: "Try: set the tilt to 0°. Acro and Angle now draw the same line: the only difference is what happens to the tilt. Raise the tilt a little and watch Acro escape. Then turn the satellite fix off and watch Position hold become Angle. (Tilt changes only Acro; Angle levels the moment you let go.)"
- Move the 90-word "teaching simplifications" paragraph into the nerd box.

**3. Teach arming.** `how-a-quad-flies.html` says "Chapter 6 covers arming and failsafe settings"; this chapter never explains arming, uses "armed" undefined, and its Modes-tab row omits ARM.
- `#four-modes` table, Modes-tab examples: "**Arm** (the most important one), Angle, beeper, turtle, LEDs".
- Open `#modes-in-betaflight` with (link `data-term="arming"`, cite [8]): "**Arming is the safety catch.** The motors cannot spin until you flip the ARM switch; once armed, the propellers can start at any moment. Flip it back (disarm) and they stop at once. Disarming the instant you crash is the first habit to build."
- Add "what arming is" to "What you'll learn".

**4. Close the gaps in `#ladder`.**
- (a) After the first paragraph: "'Let go' means centring the right stick and yaw. On most FPV radios the throttle stick does not spring back; it stays where you left it, so in Acro and Angle your height is still your job." **Fact check** against the radio dossier; if unsupported, file a fact request instead.
- (b) After the steps list, citing [8][14][15]: "Why choose the mode with no help? In Angle the stick sets a tilt, capped at 60°, and the quad pulls itself level whenever you ease off, so it cannot hold a steep dive or a smooth arc. In Acro it stays pointed exactly where you left it: you can hold a line down a hillside or roll through a gap, the moves that make scenic FPV footage."
- (c) Move the driving-aids analogy to directly after the "let go" question, before Figure 2 (intuition first).
- (d) "Each rung up adds a sensor" → "Each rung up needs more sensors or software" (rung 5 adds none; matches the caption).

**5. Rewrite `#for-you` along the learner's path** (all facts already in the chapter):

> **In the simulator (now):** Mode 2, Acro from day one, Angle on a switch. Leave rates at default and write the numbers down; your whoop should match.
> **Your first whoop:** before it flies, open the Modes tab: ARM on a reachable switch, Angle on another (a bind-and-fly whoop may arrive Acro-only). Leave failsafe on Drop (harmless for a 1S whoop over grass) and test it props-off. Don't flash a quad that flies.
> **Your build:** Betaflight board with at least 512 KB flash (not a new F411), an ICM-42688-P gyro if you can, three free UARTs (receiver, video, GPS) and a BEC strong enough for your video system.
> **Your scenic flights:** GPS Rescue, set up and tested many times, is what saves a quad that loses signal over a valley. It is not permission to fly farther. Near borders GPS can lie: choose a failsafe that does not need it.

## MEDIUM

**6. `#board-parts` → expander (about 230 words).** Keep one paragraph: "Besides the processor and gyro, the board has serial ports (UARTs) for receiver, video and GPS, a voltage regulator (BEC), and often an OSD chip and blackbox memory. You only choose these when you build." Move the list, the F7-vs-F4 myth and the "Check firmware on arrival" callout into Go deeper "Choosing a flight controller for your build"; there link `stack`, explain BLHeli_32 as motor-controller firmware, and link `your-first-build.html`.

**7. `#holds` → expander (about 220 words).** Keep: "Betaflight can now hold height and position too, with GPS (or, since 2026.6, an optical-flow sensor). For FPV these are helpers, never guarantees," plus the warning's first and last sentences. Move version history, 3D fix/compass needs (define 3D fix: "knows height as well as position"), accuracy figures, the 10 m rule, sensor range, simulation-only autopilot, 12–51 m jumps and the "Heat and barometers" callout into Go deeper "Altitude and position hold in detail".

**8. `#rates` numbers → nerd box (about 170 words).** Keep the first paragraph, "If unsure" callout and link card. Move the table and "Two things to notice" into the nerd box, retitled "Rates in numbers"; this removes the mixed message of "our beginner proposal" beside "do not touch rates". Drop the 10% and 75% columns for 360 px. Link `data-term="rates"`.

**9. Trim DJI (about 130 words).** Move the "DJI goggle drones" India callout to the top of `#dji-letters`. Move the Avata 2 speed table and the Manual-lock paragraph into Go deeper "DJI Avata 2 in detail". Keep the BetaFPV-S-vs-DJI-S myth (it matters for BetaFPV kits). Expand "C" as Cine at first use in `#four-modes`; define or drop "Easy ACRO" and "FocusTrack"; cut the Neo 2 "motion controller" sentence in `#which-to-learn`.

**10. Quiz and flashcards.** Rewrite Q2 as prediction: "On a BetaFPV kit you switch to S and let go. What happens?" (levels, no height or position hold; distractors "holds position like DJI's S", "keeps its tilt like Acro"). Replace Q4 (Modes-tab trivia): "Let go, and the drone levels, keeps its height, but drifts downwind. Which rung?" (altitude hold; explain why not Angle or position hold). Add 6–8 prediction flashcards (`id="cards-brains"`): Angle released; Acro released; default Betaflight failsafe; what GPS Rescue needs; arming; does expo change top speed; BetaFPV S vs DJI S; which stick mode.

**11. Figure 1.** The gyro arrow (`M202 86 V 112`) points FC → gyro; the desc says gyro feeds back. Reverse it (`M202 112 V 86`). Relabel "Radio + receiver" as "Receiver" with "hears your radio" (no wire from your hands); update `<desc>`.

**12. Jargon.** Link existing terms at first use: `acro-mode`, `angle-mode`, `horizon-mode`, `arming`, `rates`, `bnf`, `rtf`, `whoop`, `dshot`, `stack`. Define in passing: rangefinder, spoofing ("fake satellite signals giving a false position"), "Stage 1 and Stage 2" in the failsafe card (or cut). "Dump, Feb 2024" → "settings file, Feb 2024". Cut "video-power pit mode".

**13. Link cards** (URLs confirmed live with tools/fetch today):
- `#failsafe`, before the Betaflight docs card (relabel that one "Go deeper"): Oscar Liang, "What's Failsafe and How to Setup on FPV Drone (Betaflight & EdgeTX Radio)", https://oscarliang.com/setup-failsafe/, 9 Jun 2025. Why: plain-English failsafe, radio-side settings, tests. Caveat: Betaflight 4.5 era; affiliate links.
- After the props-off safety callout (move the buzzer sentence into its notes): Oscar Liang, "How to Find a Lost FPV Drone: Complete Recovery Guide", https://oscarliang.com/find-lost-quadcopter/, 11 Sep 2026. Why: beeper, motor beacon, self-powered buzzer, last GPS coordinates, DVR, ranked by range. Caveat: affiliate links; not India-aware. Not linked anywhere else yet.
- Inside the item-7 expander: video, Oscar FPV, "Betaflight Position Hold Demo - VERY STABLE! (with and without compass)", https://www.youtube.com/watch?v=6DAF-CDdKdU, 14 Jan 2026. Look for drift with and without compass. Caveat: 2025.12 firmware; length not checked.

**14. Repetition.** The 50/59 counts appear in `#four-modes`, `#each-company`, Q4 and a takeaway; in `#four-modes` keep only "Most entries are utility switches, and Acro is not listed: it is what you get when nothing else is on." In `#which-to-learn`, cut the "20 hours" anecdote and "20–30 hours" rule; link `learning-to-fly`, which owns timelines.

## LOW

**15.** "About 14 minutes" → "About 20 minutes" (revised main path about 3,600 words). Tell the curriculum owner (`curriculum-v1.json` says 14).

**16.** Fix "**Phone demo.**:" (stray colon) and move it before the widget.

**17.** "(development branch)" in `#modes-in-betaflight` and `#rates` → "(current Betaflight code)"; keep detail in source [15].

**18.** `#kits`: tie the table to the whoops `choosing-your-path` names: Aquila20 kit (BetaFPV firmware, N/S/M) and Air65 II (Betaflight BNF, so "open the Modes tab" applies). Do not state Air65 II factory modes without a source; file a fact request.

**19.** NavIC callout: link "near a border" to `where-you-can-fly.html#sky` (25 km land-border band is red) and to `scenic-flying.html` for jamming vs spoofing. Its rule of thumb matches `scenic-flying`.

**20. Consistency.** No contradictions in this chapter's numbers: 1.5 s drop, Mode 2, Acro Trainer over Horizon and "don't touch rates" agree with `how-a-quad-flies`, `first-flights-and-safety` and `learning-to-fly`. For other owners: `how-a-quad-flies` labels the 1.5 s guard "Betaflight 4.5"; the Oscar Liang Acro article is link-carded in three chapters, dated "undated" there but "June 2026" here and in `learning-to-fly`. This chapter is its natural home.
