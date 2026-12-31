# Stick modes, rates and expo, and the angle-vs-acro decision

- **Topic ID:** rates-stick-modes-angle-vs-acro
- **Part:** G. Learning to fly
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

Your radio has two sticks, and a "stick mode" decides which stick does what. Mode 2 puts throttle (up/down) and yaw (turn left/right) on the left stick, and pitch (forward/back) and roll (tilt left/right) on the right stick. It is the factory default on nearly all modern FPV radios, simulators and tutorials, so pick Mode 2 and never think about it again [S13][S14].

"Rates" are how your stick movement becomes rotation speed. In Betaflight (the firmware on almost every FPV quad) the default system is called Actual rates. It has three numbers: Center Sensitivity (how fast the quad turns for small stick movements, in degrees per second), Max Rate (turn speed at full stick), and Expo (how much to soften the middle of the stick) [S1][S6]. Betaflight's own factory setting is 70 / 670 / 0 [S7]. For a beginner, the single best rule is to use the same rates in the simulator and on the real quad, and not to fiddle with them in your first hours [S1][S2].

Angle mode makes the quad level itself when you let go of the sticks. Acro mode (also called Rate mode) does not: the quad keeps whatever tilt you gave it. Almost every expert says Acro is where you must end up. They disagree on whether you should start in Angle. There is no controlled study; it is expert opinion and community experience, and I present both sides in section 3. My recommended path for a scenic-flying learner: learn in a simulator in Acro (with Angle as a safety switch), take your first real flights on a small, cheap 1S whoop, and practise a little line-of-sight hovering, but only a little.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Mode 2 is the dominant stick mode for FPV and multirotors | Left stick: throttle + yaw. Right stick: pitch + roll | VERIFIED | [S13][S14][S3] | 2026-11 |
| K2 | Modern radios (RadioMaster, FlySky, FrSky, Spektrum) default to Mode 2, and all major simulators default to Mode 2 | Retailer claim; consistent with Oscar Liang describing Mode 2 as the throttle-on-left layout | PROBABLE | [S13][S3] | 2026-11 |
| K3 | Mode 1 survives mainly among long-time fixed-wing pilots (Australia, Japan, parts of Europe); Modes 3 and 4 are rare | Mode 1: throttle + aileron on right stick | PROBABLE | [S13] | 2026-11 |
| K4 | Actual rates have been Betaflight's default rate system since Betaflight 4.3 (introduced as a selectable option in 4.2) | 4.3.0 notes: "default to Actual rates" | VERIFIED | [S9][S10] | 2026-11 |
| K5 | Betaflight's factory Actual-rates profile (current source) | Center Sensitivity 70 deg/s, Max Rate 670 deg/s, Expo 0, all three axes | VERIFIED | [S7] | 2026-11 (master branch) |
| K6 | The Actual-rates formula (stick x from -1 to +1) | rate = x*CS + max(0, Max-CS) * |x| * (x^5*Expo + x*(1-Expo)) deg/s | VERIFIED | [S6] | 2026-11 |
| K7 | At 50% stick with factory Actual rates, the quad turns at 185 deg/s, not half of Max | Computed from K5 and K6: 0.5*70 + 600*0.5*0.5 = 185 | VERIFIED | [S6][S7] | 2026-11 |
| K8 | Legacy "Betaflight rates" formula: 200 * RC_Rate * stick / (1 - |stick| * SuperRate), after RC-Expo | RC Rate 1.0, Super Rate 0.7, Expo 0 gives about 667 deg/s at full stick | VERIFIED | [S6][S1] | 2026-11 |
| K9 | Betaflight supports five rate systems (Actual, Betaflight, Raceflight, KISS, Quick); only Actual needs to be learned | Oscar Liang says Actual is the most widely used | PROBABLE | [S1][S6] | 2026-07 |
| K10 | Oscar Liang's guideline Max Rate | Cinematic/racing 600-800; freestyle 800-1000; line-of-sight 1000+; most pilots 600-1000 deg/s | PROBABLE | [S1] | 2026-07 |
| K11 | Oscar Liang's guideline cinematic Center Sensitivity and Expo | CS 50-150; Expo 0.6-0.8 | PROBABLE | [S1] | 2026-07 |
| K12 | Very low rates are not automatically beginner-friendly | A quad that rotates slower than you expect makes stick coordination harder, and flips lose more height | PROBABLE (one expert) | [S1] | 2026-07 |
| K13 | Betaflight Angle mode default tilt limit is 60 degrees; Acro Trainer default limit is 20 degrees | `angle_limit = 60`, `acro_trainer_angle_limit = 20` in current source | VERIFIED | [S8] | 2026-11 (master branch) |
| K14 | Angle and Horizon need the accelerometer; Acro uses only the gyro | Gyro measures rotation speed; accelerometer gives attitude needed to self-level | PROBABLE | [S2][S5] | 2026 |
| K15 | Horizon mode self-levels near centre and behaves like Acro towards full stick; Oscar Liang advises against relying on it | Official docs describe the hybrid behaviour | VERIFIED (behaviour) | [S12][S2] | 2026 |
| K16 | Acro is the factory default flight mode in Betaflight; no mode switch is required to fly it | Acro is active when no self-level mode is switched on | VERIFIED | [S2][S14] | 2026-06 |
| K17 | Betaflight throttle curve defaults: Throttle Mid 50, Throttle Expo 0, Hover 50 | Expo 0 means a linear throttle | VERIFIED | [S7] | 2026-11 |
| K18 | Latest stable Betaflight release | 2026.6.2 (16 Sep 2026) | VERIFIED | [S11] | 2026-11 |
| K19 | No controlled study comparing Angle-first and Acro-first learning was found | Evidence is expert opinion and community anecdote | PROBABLE (absence, limited search) | [S2][S15][S16] | 2026-11 |

## 3. Detailed findings

### What are stick modes, and which should an Indian beginner pick?

An RC transmitter has two sticks, each moving up/down and left/right, giving four controls: throttle, yaw (rudder), pitch (elevator) and roll (aileron). A "mode" is simply which stick carries which control [S13].

| Mode | Left stick (up/down, left/right) | Right stick (up/down, left/right) | Who uses it |
|---|---|---|---|
| Mode 1 | Pitch, yaw | Throttle, roll | Long-time fixed-wing pilots (Australia, Japan, parts of Europe) [S13] |
| **Mode 2** | **Throttle, yaw** | **Pitch, roll** | **Nearly all FPV and multirotor pilots** [S13][S14] |
| Mode 3 | Pitch, roll | Throttle, yaw | Rare [S13] |
| Mode 4 | Throttle, roll | Pitch, yaw | Rare [S13] |

Why Mode 2: the retailer source says it is the default for nearly all drones, that most FPV pilots and simulators use it, that modern radios default to it, and that most training videos are filmed in it [S13]. This is a retailer's blog (Tier B at best for this claim), but it is consistent with the other sources, none of which assume anything else; Oscar Liang's practice guide simply describes "yaw ... on the same stick as throttle (Mode 2 radio)" [S3]. The reason it matters for a beginner is practical: if you learn on Mode 2, every tutorial, simulator default, friend's radio and YouTube video matches your muscle memory.

India angle: nothing specific. A radio bought through any normal channel will be Mode 2 unless it says otherwise; buy a radio sold as Mode 2 rather than relying on a software swap (swapping is possible in EdgeTX-style radios, but I did not verify the menu path, see section 10). Rule: never change mode once you start learning; if you must borrow a Mode 1 radio, expect to be a beginner again.

Sources disagree on nothing material here; I did see a risk that tutorials describing Modes 3 and 4 differ in wording, so check the radio's own manual if you ever need them.

### What do RC rate, super rate, expo and Actual rates do?

**The idea.** In Acro, the stick does not command an angle; it commands a rotation speed in degrees per second (deg/s). A "rate curve" is the function from stick position (0 at centre, 1 at full) to that speed [S2][S6]. Three questions define a curve: how fast is a small push (sensitivity), how fast is a full push (maximum), and how is the middle shaped (expo).

**Actual rates (the default, learn only this).** Three numbers per axis [S1]:
- **Center Sensitivity (CS):** deg/s per full stick unit near the centre. Lower means finer, smoother control; higher means more reactive [S1].
- **Max Rate:** the exact full-stick speed in deg/s. Entering 700 means the quad attempts 700 deg/s. The maximum allowed is 2000, but Oscar Liang says that is "extremely unpredictable", and motors may not be able to reach very high values anyway [S1].
- **Expo:** flattens the curve between centre and full stick; 0 to 1. Raising it widens the fine-control zone but lowers sensitivity around centre [S1].

The exact formula from Betaflight's source code, with stick x between -1 and +1 [S6]:

`rate(x) = x * CS + max(0, Max - CS) * |x| * ( x^5 * Expo + x * (1 - Expo) )`

Note the "+ 10x" scaling in firmware: the value stored is CS/10 and Max/10, which is why the factory values are stored as 7 and 67 and appear in the configurator as 70 and 670 deg/s [S6][S7]. At full stick x = 1, the bracket equals 1, so rate = CS + (Max - CS) = Max regardless of Expo, which is why Expo changes the shape but never the top speed.

**Legacy "Betaflight rates"** (RC Rate, Super Rate, RC Expo). Oscar Liang explains: RC Rate scales the whole curve like mouse sensitivity; RC Expo reduces centre sensitivity without changing the maximum; Super Rate increases both maximum speed and centre-to-end steepness. Because the three interact, he does not recommend this system [S1]. The firmware formula applies expo first, then `200 * RC_Rate * x`, then divides by `(1 - |x| * SuperRate)` (RC Rate above 2.0 gets an extra increment) [S6]. Defaults of RC Rate 1.0, Super Rate 0.7, Expo 0 give 200/(1-0.7) = about 667 deg/s at full stick [S6][S1]. Beginners will still meet these because older tutorials and some simulators use them (see matching below), and you will see "RC Rate 1.0, Super Rate 0.7" quoted as a starting point [S1].

**Version history, so you can date a tutorial.** Actual and Quick rates were added in Betaflight 4.2 [S10], and Actual became the default in 4.3 [S9]. Any article that talks only about RC Rate, Super Rate and Expo is probably from the 4.1-or-earlier era (for example the 2019 article reviewed in section 9 [S20]). The current stable release is Betaflight 2026.6.2 [S11]. The factory profile today (current source) is CS 70, Max 670, Expo 0 [S7]; I verified this from the development branch ("master"), not a tagged release, so a beginner with an older firmware may see slightly different factory values.

**Worked numbers (computed from the formula in [S6]).** All values deg/s:

| Profile (CS / Max / Expo) | 10% stick | 25% | 50% | 75% | 100% |
|---|---|---|---|---|---|
| Betaflight factory (70 / 670 / 0) | 13 | 55 | 185 | 390 | 670 |
| Beginner proposal (100 / 600 / 0.4) | 13 | 44 | 128 | 279 | 600 |
| Cinematic proposal (80 / 450 / 0.6) | 9 | 29 | 80 | 183 | 450 |
| Oscar Liang freestyle roll/pitch (180 / 950 / 0.7) [S1] | 20 | 60 | 156 | 361 | 950 |
| Oscar Liang thumbing freestyle (140 / 950 / 0.5) [S1] | 18 | 60 | 178 | 405 | 950 |
| Oscar Liang tiny whoop (250 / 1100 / 0.55) [S1] | 29 | 87 | 228 | 486 | 1100 |

Two observations a teacher can use. First, at 10% stick the factory profile and a "beginner" profile with higher centre sensitivity and expo give almost the same gentle speed, but they diverge hugely by 50%, so "expo" is a mid-stick shaper, not a global softener. Second, time for one 360-degree roll at full stick is 360/Max: 0.8 s at 450, 0.6 s at 600, 0.54 s at 670, 0.38 s at 950 (computed). This is a nice way to explain why Max Rate matters for flips.

**Rates are only a request.** Oscar Liang notes the number in the configurator is the *commanded* rate; actual rotation depends on motors, props and weight, so the same numbers do not feel the same on a 7-inch and a whoop, and the motors may physically cap rotation (visible in Blackbox logs) [S1].

### Which beginner and cinematic profiles are sensible?

There is no single "best" rate set; Oscar Liang says outright that one does not exist [S1]. These are sourced starting points.

**Beginner.**
- Oscar Liang: in your first hours in a sim, do not touch rates [S1]; "default rates are usually fine" [S2]. He also warns that the default zero expo is, in his view, too linear ("almost unflyable") and should be raised once you know what you want [S1].
- He also says very slow rates do not automatically help beginners, since the quad responds slower than you expect, flips take too long and lose height; choose rates matching your reaction time [S1].
- Community note (Tier C): one forum user says they used about half the default Angle-mode tilt limit for their first three months, then raised it, as a way to slow the quad [S15].
- **My proposal, clearly labelled as my own synthesis, not a sourced preset:** start with the factory profile (70 / 670 / 0) in both simulator and quad. If it feels twitchy near centre after the first few hours, move to roughly CS 100, Max 600-700, Expo 0.3-0.5. That keeps the top speed near Betaflight's own and the range Oscar Liang cites for most pilots (600-1000), and only softens the middle [S1][S7].

**Cinematic / scenic.**
- Oscar Liang's guideline: Max Rate 600-800 (cinematic/racing), CS 50-150, Expo 0.6-0.8 (high expo for "ultra-smooth shots") [S1]. He adds that on cinematic rigs he uses more expo, and shows "smooth cruiser" legacy rates RC Rate 0.80, Super Rate 0.65, Expo 0 (about 457 deg/s at full stick by the firmware formula in [S6]), with expo deliberately zero [S1].
- An older Oscar Liang article suggests "slow rates" with max velocity around 500 deg/s for smooth flying versus around 900 deg/s for acro flying (legacy rates RC 0.9, Super 0.65, Expo 0.2; about 514 deg/s by the firmware formula in [S6]) [S3]. Dated legacy numbers, but the 500 deg/s figure agrees with the cinematic range above.
- Community suggestion from an IntoFPV forum search: very low cinewhoop rates (200-500 deg/s) [from search snippet, not opened; see section 10]. I do not rely on it.
- The expert opinions disagree about *how* to get smoothness: some want high expo with a modest max, others (Oscar Liang's "smooth cruiser") want zero expo and a low RC Rate/Super Rate. That is a genuine, taste-dependent choice, not an error by one of them.

**Throttle management.** Throttle is the one control without a curve in most tutorials but it is very beginner-relevant. Betaflight has Throttle Mid (the stick position where the curve is flattened) and Throttle Expo (how flat); the factory values are Mid 50, Expo 0 [S7]. Oscar Liang sets Mid to his cruise throttle (not hover): for a whoop that cruises at 28% and hovers at 20% he sets Mid 0.28 and Expo 0.6-0.65, and says beginners "can go up to 0.8" for gentler altitude control [S1]. A second, independent practitioner makes the same argument: set the mid-point to your cruise throttle and add expo so small throttle movements do not cause yo-yo altitude [S17]. A caveat: the same Oscar Liang article says you can instead build a throttle curve in the transmitter [S1]. Some forum users prefer that; the dissent is just about *where* to apply the curve, and the Oscar Liang tip about stick expo is "set expo in the flight controller, not in the radio, whenever possible" because radio expo reduces stick resolution [S1].

**Consistency.** Oscar Liang's advice is to pick one set of rates and keep it across similar quads, so muscle memory builds; change only for a very different aircraft (a 5-inch versus a whoop) [S1].

### How should rates be matched between simulator and real quad?

1. **Use the same rate system and numbers in both.** Oscar Liang says most simulators now have realistic rate/expo systems "just like Betaflight", and that you can set them to match your drone [S3]. This is his general claim, not a check of each simulator; see section 10. VelociDrone's manual offers a Betaflight flight controller option in quad settings (in addition to a legacy one) [S19]. Liftoff announced independent pitch and roll rate tuning in Physics 4.0 (2020) [S18].
2. **Check which rate type the sim supports.** I could not confirm from an official source whether each current simulator accepts Actual rates directly; a 2021 community thread said Liftoff did not, and that users converted to legacy-style values by matching curves with an online graphing tool (this came from a search summary; I did not open the thread, see section 10). So: when you start, set the sim's rates, read the resulting max deg/s and expo shape, then set the real quad to the same Max Rate, centre sensitivity and expo. The widget in section 8 lets the learner compare curves directly.
3. **Match on deg/s at 25%, 50% and 100% stick**, not on the names of the sliders. That is what you feel.
4. **Do not expect equal feel.** The same numbers do not feel identical on different quads [S1], and a real-world forum thread shows a pilot with 20 hours in a simulator who could not control the real quad in Acro [S16] (see below). The sim teaches the sticks; the real quad teaches the vehicle.
5. **Simulator choice and setup are out of scope here;** see the `simulators` dossier. As of 15 November 2026 the best-supported simulators per that dossier include Liftoff, Uncrashed and VelociDrone.

### Thumbs versus pinch grip

Oscar Liang's summary (updated January 2025): **thumbing** is simple, good on small radios, comfortable, but less precise, and a thumb can slip; **pinching** gives more precision and steadiness (helpful for shaky fingers or cold weather) but is harder to hold the radio with, can strain the wrist, and restricts stick travel; **hybrid** (thumb on top, index finger lightly guiding) is a compromise [S4]. His verdict: "the best grip style depends on your transmitter and personal preference"; thumbing is "sufficient for most freestyle or casual pilots" [S4]. Small radios such as the RadioMaster Pocket are harder to pinch comfortably [S4]. He recommends trying all three in the sim [S4].

Rates link to grip: his own pinching rates have higher centre sensitivity and higher expo than his thumbing rates for the same max, because pinching allows slower, more accurate movements (pinch: CS 180, expo 0.7; thumb: CS 140, expo 0.5, both Max 950) [S1]. Practical rule for the learner: choose a grip in the first week and then leave it; set rates once the grip is settled.

### What do evidence and expert opinion say about starting in Angle versus Acro?

**Evidence.** I found no controlled study comparing novice multirotor pilots who start in a self-levelling mode with those who start in a rate mode. The nearest material is manned-aviation "transfer of training" research, and the search summary I relied on says it is less well understood for manual flying; I did not open those papers (section 10). So everything below is **expert opinion and anecdote**, and anyone claiming "the research shows" either way is overstating.

**The Acro-first case.**
- Oscar Liang (June 2026): FPV pilots "should absolutely fly in Acro mode". Angle makes the first flights easier ("training wheels"), but "if you spend too long in Angle or Horizon ... you can end up building habits that do not transfer well"; he calls it "fine as a training tool" but would "only use it briefly" [S2]. In his beginners' guide he is softer: "It's fine to start with Self-level mode as a beginner, but you should learn acro mode as soon as possible" [S3]. This is not a contradiction so much as a degree: Angle for the first few flights at most [S2][S3].
- Horizon is a poor bridge, in his view, because it behaves like two modes depending on stick position [S2]. The official docs describe exactly that hybrid [S12].
- A retailer's beginner-method article (May 2026): learn in a simulator, then use Acro Trainer or Acro; use Angle as a "deliberate bailout", not the default for take-off and landing, because those are exactly the throttle and attitude skills to learn [S14].
- Reader comments under Oscar Liang's post (Tier C): a pilot with no prior RC experience flew two batteries in Angle, switched to Acro and "found it wasn't hard at all"; a retired jet instructor used Horizon first and gradually moved to Acro as Angle began to feel like "fighting the stability system" [S2]. A r/fpv user in March 2026 reports first real Acro flight after 40 sim hours and 12 real Angle flights [S21].

**The Angle-first (or "use what you like") case.**
- Forum veterans on IntoFPV (Feb 2025, Tier C): "Nothing wrong with Angle mode"; it gets a new pilot airborne quicker, is good for line-of-sight and indoor flying; Angle then Acro Trainer then Acro is a common route; some pilots fly mostly Angle by choice and do not need tricks [S15]. One experienced member: "I could not believe how much more control I had over the rig once I switched to acro", having started in Angle [S15].
- The opposing practical point from the same thread: with video-game experience and sims, it "might be easier to dive directly into acro", and some say 20-30 sim hours is enough for FPV Acro [S15].
- A caution against pure sim confidence: a beginner with 20 hours of DRL sim (mode not stated) still could not fly his real Air65 in Acro in the first week, only in Horizon [S16].

**What the experts agree on.** Angle is easier at the start; Acro is the destination for anyone who wants to fly smooth lines, dive, loop or shoot cinematic FPV; Angle should stay on a switch as a bailout; a simulator is the cheapest place to learn Acro [S2][S3][S14][S15]. They disagree on whether the first real flights should be in Angle, and whether Angle is harmful at all [S2][S15].

**Acro Trainer** is the middle path: Acro behaviour with a tilt-angle limit that stops you flipping over [S5][S12]. The default limit is 20 degrees [S8]. Note the Betaflight Configurator mode list exposes it as "ACRO TRAINER" [S12]. Angle's own default limit is 60 degrees [S8]. Third-party sources gave other defaults (30-35 degrees) in a search summary, but the current source code says 20, so older firmware may differ.

**Recommended path for a scenic learner** (my synthesis from the above; scenic goals favour smooth, slow, controlled flight, which Acro, once learned, delivers better than Angle's constant self-levelling snap-back, see the Tim Green comment in [S2]):

1. **Simulator first, in Acro from the start**, with Angle on a switch you can use when disoriented. Expect it to feel wrong for hours [S2]. If Acro is overwhelming after a few sessions, use Acro Trainer, not Horizon [S14][S5].
2. Don't judge Acro by the first few attempts; Oscar Liang says "almost everyone feels terrible at it initially" [S2]. Roughly: basics in a few attempts for some, "a few days" to feel somewhat comfortable for many, much longer for confidence [S2]. A forum veteran's rule of thumb is 20-30 sim hours before FPV Acro [S15]. These are anecdotes, not benchmarks.
3. **Take the first real flights on a cheap, light 1S whoop** over soft grass, with Angle on a switch for take-off or recovery if you need it, moving to Acro within the first sessions [S14][S2]. Learn to disarm immediately in a crash [S2][S14].
4. Keep **simulator and quad rates identical** (section 3, matching).
5. Only after this: move to a bigger scenic quad.

This conflicts with a pure "Angle for weeks" approach, and I flag it as one defensible choice, not the only one.

### How do cinematic pilots set rates and throttle curves for smooth footage?

See the ranges above: low max (about 450-800 deg/s), low-to-moderate centre sensitivity, and expo from moderate to high [S1]. Throttle: mid-point at cruise throttle with expo 0.4-0.8 (whoop examples) [S1][S17]. Oscar Liang states smoothness is helped by more expo on cinematic rigs [S1], and one commenter notes that Acro produces smoother video than Angle because Angle keeps snapping the quad back to level [S2] (Tier C). Footage technique itself is out of scope (see `cinematic-shot-craft`). I could not verify any named cinematic pilot's actual settings beyond Oscar Liang's, so the "smooth profile" section is thin on independent corroboration (section 7).

### How much line-of-sight (LOS) practice is worthwhile?

- Oscar Liang's beginner guide says it is "best to have some experience with flying LOS" before FPV, mainly so you can still control and land the quad if video is lost, and gives a basic drill set: hover about 1 m up, then landing (smooth throttle), standing behind the quad [S3].
- In the same Oscar Liang article, however, he states that Acro in FPV and Acro in LOS are "completely different skills"; if you struggle with Acro LOS it does not mean you cannot learn Acro FPV; for most people FPV Acro is easier because left and right always make sense from the pilot's seat [S2].
- Counter-view from a reader comment: the standard LOS exercises (low, slow) did not work for them; they went to an open field and flew FPV at altitude, "felt much more organic", and broke only props [S3] (Tier C).
- An IntoFPV veteran suggests a hover test in a room in LOS in Angle (a pre-flight check), then goggles [S15].
- **My recommendation:** a small amount, about an hour in total, in Angle on a whoop or in a LOS-capable simulator: take-off, hover, a few passes, and land, nose pointing away from you. The goal is a basic recovery skill and knowing what the quad looks like when it flies, not LOS Acro mastery. Do not postpone FPV Acro until LOS Acro is good. This hours figure is mine and unsupported by any study; sources give no numbers. Also note legal context: Indian rules on line of sight and goggles are covered in the `india-fpv-goggles-vlos-legality` dossier, not here.

## 4. Data tables

**Stick-position to rotation-rate table** (computed from the Actual formula in [S6]; see Section 3). **Mode layout table** is in Section 3.

**Mode comparison.**

| Mode | Sticks command | Self-levels? | Tilt limit | Needs accelerometer | Source |
|---|---|---|---|---|---|
| Angle | Tilt angle | Yes | Default 60 degrees | Yes | [S8][S2][S5] |
| Horizon | Angle near centre; rate near full stick | Near centre | None at extremes | Yes | [S12][S2] |
| Acro Trainer | Rotation rate, with tilt limit | No | Default 20 degrees | Yes | [S5][S8] |
| Acro (Rate) | Rotation rate | No | None | No | [S2][S5] |

**Expert starting values.**

| System | Style | Values | Source |
|---|---|---|---|
| Actual | Cinematic | CS 50-150, Max 600-800, Expo 0.6-0.8 | [S1] |
| Actual | Freestyle | CS 100-200, Max 800-1000, Expo 0.5-0.7 | [S1] |
| Actual | Racing / LOS | CS 150-250, Max 600-800 (racing) or 1000+ (LOS), Expo 0.4-0.6 | [S1] |
| Legacy | "Smooth cruiser" | RC 0.80, Super 0.65, Expo 0 (about 457 deg/s max, computed) | [S1][S6] |
| Legacy | Freestyle | RC 1.2, Super 0.77, Expo 0.20 (about 1043 deg/s max, computed) | [S1][S6] |
| Legacy | Smooth (older article) | RC 0.9, Super 0.65, Expo 0.2 (about 514 deg/s max, computed) | [S3][S6] |

Units: CS and Max are deg/s; Expo is 0-1.

## 5. India-specific notes

- Minimal, as the brief says. Mode 2 is the global default and Indian beginners should follow it [S13][S14].
- Safety and law still apply to the first real flights this dossier recommends (a 1S whoop on open grass). Nano drones (250 g or less all-up) have lighter rules than heavier ones, but airspace zones, crowds and the accident-reporting duty still apply. See `india-drone-law-in-force`, `india-fpv-goggles-vlos-legality` and `flight-safety-checklists`; nothing here is legal advice.
- Monsoon or heat has no direct effect on rates. A very cheap whoop on grass is the lowest-risk first real quad, wherever you are.
- The ₹ cost of crash damage is relevant to the "learn in the sim" advice; see `simulators` and `india-spares-repairs-used-market` for prices and spares.
- Most learning videos and articles are in English; Oscar Liang and the Betaflight docs are the main references.
- Line-of-sight legality is not covered here.

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "Lower rates are always easier for beginners." | Very low rates can make flips slow, lose altitude, and break the link between your stick timing and the quad [S1]. |
| "Max Rate 2000 is better because it is the maximum." | It is extremely hard to control; motors may cap the real rotation anyway [S1]. |
| "Expo changes how fast the quad can spin." | Expo changes the shape of the middle only; at full stick the speed is the same (formula in [S6]). |
| "At half stick I get half the max rate." | Not with Actual or Betaflight rates; factory Actual gives 185 of 670 deg/s at 50% [S6][S7]. (One source states the half-rate property for RC Expo alone [S1]; true only with Super Rate 0 and no other shaping.) |
| "Acro is stabilisation switched off." | The gyro and PID controller are still working; only the return-to-level instruction is missing [S14]. |
| "Air mode and Acro are the same." | Acro is the stick-to-rotation mode; Air mode is a feature that keeps motor control at low throttle [S14][S2]. |
| "Horizon is the perfect stepping stone." | Oscar Liang: its behaviour changes with stick position and can feel inconsistent [S2]. Others disagree; the aviator-comment shows it helped him [S2]. |
| "Angle mode is risk-free." | A comment under [S2] reports that after a collision Angle can make the quad react unpredictably while trying to self-stabilise (Tier C). |
| "Sim hours guarantee real Acro." | Counter-example in [S16]; real aircraft add wind, latency and consequences. |
| "Rates are interchangeable between firmware." | Different firmware has different ranges and scaling, so the same numbers behave differently [S1]. |
| "Rates matter before basics." | Oscar Liang: if you crash every 30 seconds in the sim, it is too early to modify rates [S1]. |

## 7. Uncertainty, disagreements, fast-changing items

- **Angle-first vs Acro-first:** unresolved, no controlled evidence (K19). Experts differ in degree rather than direction (everyone ends in Acro).
- **Horizon mode:** official docs describe it neutrally [S12]; Oscar Liang dislikes it for learning [S2].
- **Cinematic rates:** numbers vary between sources (Oscar Liang's expo 0.6-0.8 vs a different 2026 blog's 0.4-0.55, from a search summary, not opened); treat all as starting points.
- **Defaults drift:** Betaflight's factory rates and Acro Trainer limit are from the development branch; the latest stable is 2026.6.2 [S11], and defaults could differ in tagged builds. Check the CLI or configurator of the firmware on the actual quad.
- **Simulator rate-system support** changes with updates; check each simulator's current notes.
- Rate systems may be revised again in Betaflight, since the 2026.6 line has just been released [S11].

## 8. Teaching hooks

**Analogies.**
- Angle vs Acro: Angle is a car with automatic steering back to straight; Acro is a bicycle, where you steer a *turning speed* and it holds the lean until you change it (Oscar Liang's "training wheels" image is in [S2]).
- Rates as mouse sensitivity [S1]: Center Sensitivity is the "slow DPI zone" near the middle; Max Rate is the "flick" speed.
- Expo as a "bendy" stick: more expo means more stick travel spent in the gentle zone.

**Interactive widget 1: Rates visualiser** (the must-cover spec).
- **Inputs (per axis: roll/pitch/yaw tabs):** a rate-system selector (Actual default; optional Betaflight legacy); sliders: Center Sensitivity 10-300 deg/s (Actual), Max Rate 100-2000 deg/s, Expo 0.00-1.00 (step 0.05). For legacy: RC Rate 0.01-2.55, Super Rate 0.00-0.99, RC Expo 0.00-1.00.
- **Formulas** (from [S6], x = stick position -1 to +1):
  - Actual: `rate = x*CS + max(0, Max-CS) * |x| * (x^5*E + x*(1-E))`
  - Legacy: `x' = E>0 ? x*|x|^3*E + x*(1-E) : x; rc = RC>2 ? RC + 14.54*(RC-2) : RC; rate = 200*rc*x'; if SR>0: rate /= clamp(1 - |x|*SR, 0.01, 1)`
- **Outputs:** (1) a curve plot (stick % on the x-axis, deg/s on the y-axis, 0 to 100% stick) with a straight reference line; (2) readouts at 10%, 25%, 50%, 75%, 100% stick; (3) time for a 360-degree roll at full stick, `t = 360 / Max`; (4) a stick-feel marker: a draggable stick with a small spinning quad icon rotating at the current rate; (5) a **compare** mode overlaying 2-3 curves (e.g. "Factory", "Beginner", "Cinematic") and a warning if centre sensitivity at 10% is above about 30 deg/s or Max is above about 1000 (hint text only; thresholds are my own, tied to the guideline ranges in [S1]).
- **Presets** from section 3 (Factory 70/670/0; Beginner 100/600/0.4; Cinematic 80/450/0.6; Oscar Liang's freestyle and whoop examples, labelled with source).
- **Sim-matching helper:** two curves, one for "simulator" and one for "real quad", with a printed table of deg/s at 25/50/100% and the largest difference.

**Interactive widget 2: Angle vs Acro demo.** A side-view quad. Stick centre in Angle: the target tilt is `theta = stick * angle_limit` (limit 60 default [S8]); in Acro: `d(theta)/dt = rate(stick)`, so release leaves the tilt unchanged. A slider for the tilt limit, with an "Acro Trainer" setting at 20 degrees [S8]. Output: tilt vs time, and forward drift (drift speed roughly proportional to sin(tilt)), which shows why releasing the stick in Acro keeps the quad moving.

**Interactive widget 3: Throttle curve.** Inputs Throttle Mid (0-1), Throttle Expo (0-1), Hover (0-1); the curve passes through (Mid, Hover) and gets flatter around it as Expo increases (Betaflight builds the curve from two quadratic segments through that point [S6]). Output: stick percent to motor percent, with the stick range covering "hover +/- 5% of lift".

**Diagrams.** Stick-mode picture (4 modes, colour-coded controls); "what does each stick do" overlay on the goggle view; a rotation-speed vs stick graph.

**Demo / practice drills (sim):** roll at 0.5 stick and measure time; disarm drill; figure-eights both directions; landing at 20-30 cm disarm [S14].

## 9. Best existing learning material (curated)

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | FPV Drone Rates and Expo Explained, Oscar Liang | https://oscarliang.com/rates/ | article | 2026-07 | beginner-intermediate | EXCELLENT | Explains Actual rates, guideline ranges, throttle mid/expo and "don't change your rates" | Opinionated; long; no interactive curve; does not give the formula |
| R2 | Why You Should Fly Acro Mode and NOT Angle or Horizon Mode, Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06 | beginner | GOOD | Clear case for Acro; also states when Angle is fine; good comments from real beginners | One-sided on Angle-first; no data |
| R3 | Learn How to Fly FPV Drones, Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors | article | undated (current) | beginner | GOOD | LOS drills, practice order, rates and sim links | Partly legacy rate numbers (older text) |
| R4 | You're Holding the Sticks Wrong! Thumb, Pinch, or Hybrid-Pinch?, Oscar Liang | https://oscarliang.com/pinch-thumb-stick | article | 2025-01 | beginner | GOOD | Pros and cons of each grip | Expert opinion only |
| R5 | Betaflight Modes Explained, Oscar Liang | https://oscarliang.com/betaflight-modes | article | undated | beginner | GOOD | Plain explanations of Angle, Horizon, Acro Trainer | A tutorial, not the official spec |
| R6 | Acro Mode Feels Wrong Until This One Habit Clicks, UnmannedTechShop | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-fly-fpv-drone-acro-mode-beginner-method | article | 2026-05 | beginner | GOOD | Sim-then-whoop practice order, Acro Trainer table, disarm drill | Retailer blog (sells products); UK |
| R7 | Betaflight docs: Modes | https://betaflight.com/docs/wiki/guides/current/Modes | official docs | current | intermediate | GOOD (official) | Authoritative mode definitions | Terse |
| R8 | Betaflight source: rc.c (rates formulas) | https://github.com/betaflight/betaflight/blob/HEAD/src/main/fc/rc.c | source code | current | deep | EXCELLENT for formulas | Exact formulas for the widget | Code, not for beginners |
| R9 | Understanding Mode 1-4, Campbelltown Hobbies | https://www.campbelltownhobbies.com.au/blog/our-blog/understanding-mode-1-mode-2-mode-3-and-mode-4-a-co/ | article | undated | beginner | GOOD | Clear layout of all four modes | Australian retailer; Mode 1 emphasis |
| R10 | Intro to FPV: Betaflight Rates, AirJacker (Medium) | https://medium.com/intro-to-fpv/intro-to-fpv-betaflight-rates-4f7427a7e19f | article | 2019-04 | beginner | OUTDATED | Legacy rate explanation only | Pre-4.2; Actual rates not covered |
| R11 | IntoFPV thread "What is the point of advising beginners to go near Rate Mode?" | https://intofpv.com/printthread.php?tid=27779 | forum | 2025-02 | beginner | GOOD (community) | Seeing both sides of the Angle debate | Tier C opinions; some humour/bias |

**Verdict.** Existing material is good enough for *explaining* modes, rate concepts and the angle-vs-acro debate: link to Oscar Liang (R1, R2, R4) and the Betaflight docs (R7). We should **build our own** for: (a) an interactive rates visualiser with a simulator-vs-quad comparison (none found, and no source gave the formula in beginner terms); (b) a balanced, evidence-labelled treatment of the Angle-versus-Acro debate for a scenic learner (existing writing is mostly one-sided); (c) cinematic rate/throttle starter sets with honest uncertainty; and (d) a stick-mode picture that is simple and India-neutral. I did not find Joshua Bardwell's own pages for this topic, so those are not rated (section 10).

## 10. Open questions

- **Joshua Bardwell's** position on Angle versus Acro: search found only secondhand mentions (a forum summary and a reader comment, not opened). Needs his own video or article.
- **Which current simulators accept Actual rates directly** (Liftoff, Uncrashed, VelociDrone, DRL): not verified from official sources; only an older community report and the VelociDrone manual's Betaflight option were opened.
- **How to change stick mode on EdgeTX radios** (menu path): not verified.
- **Controlled studies** of Angle-first learning: search found none; the manned-aviation transfer-of-training papers were not opened.
- **Cinematic numbers beyond Oscar Liang:** other guides gave different ranges (expo 0.4-0.55; max 200-500 deg/s) but I did not open those pages.
- **Default values in the latest tagged Betaflight release** (2026.6.2): I checked the development source, not the tag.
- **Time to learn Acro:** no evidence beyond anecdotes.

## 11. Sources

[S1] FPV Drone Rates and Expo Explained: How to Find the Best Betaflight Actual Rates — Oscar Liang — https://oscarliang.com/rates/
     Published/updated: 2026-07-03 · Accessed: 2026-11-15 · Tier: B
     Supports: Actual rates (CS, Max, Expo), guideline ranges by style, slow rates not always beginner friendly, throttle mid/expo, "don't change your rates".

[S2] Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang — https://oscarliang.com/acro-angle-horizon-modes/
     Published/updated: 2026-06-12 · Accessed: 2026-11-15 · Tier: B (comments: C)
     Supports: Angle/Horizon/Acro definitions; "training wheels"; Angle only briefly; Horizon inconsistent; Acro is default; LOS Acro is a different skill; reader comments.

[S3] Learn How to Fly FPV Drones – Tips and Practice — Oscar Liang — https://oscarliang.com/learn-flying-fpv-multirotors
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B (comments: C)
     Supports: "fine to start with Self-level mode"; LOS drills and rationale; sims have Betaflight-like rates; yaw on throttle stick (Mode 2); smooth ~500 vs acro ~900 deg/s legacy example (RC 0.9, Super 0.65, Expo 0.2).

[S4] You're Holding the Sticks Wrong! Thumb, Pinch, or Hybrid-Pinch? — Oscar Liang — https://oscarliang.com/pinch-thumb-stick
     Published/updated: 2025-01-06 · Accessed: 2026-11-15 · Tier: B
     Supports: Pros and cons of thumbing, pinching, hybrid; radio size matters; try in a simulator.

[S5] Betaflight Modes Explained and How to Setup — Oscar Liang — https://oscarliang.com/betaflight-modes
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: Angle needs the accelerometer; Acro Trainer is Acro with a tilt limit.

[S6] src/main/fc/rc.c — Betaflight — https://github.com/betaflight/betaflight/blob/HEAD/src/main/fc/rc.c
     Published/updated: development branch, read 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: applyActualRates, applyBetaflightRates formulas; throttle curve construction from thrMid/thrExpo/thrHover.

[S7] src/main/fc/controlrate_profile.c — Betaflight — https://github.com/betaflight/betaflight/blob/HEAD/src/main/fc/controlrate_profile.c
     Published/updated: development branch, read 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: Default rates_type Actual; rcRates 7, rates 67, expo 0; thrMid 50, thrExpo 0, thrHover 50.

[S8] src/main/flight/pid.c — Betaflight — https://github.com/betaflight/betaflight/blob/HEAD/src/main/flight/pid.c
     Published/updated: development branch, read 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: angle_limit = 60; acro_trainer_angle_limit = 20.

[S9] Betaflight 4.3.0 release notes — Betaflight (via tools/github.js notes) — https://github.com/betaflight/betaflight/releases
     Published/updated: 4.3.0 release (date not checked) · Accessed: 2026-11-15 · Tier: A
     Supports: "default to Actual rates" (#10724).

[S10] Betaflight 4.2.0 release notes — Betaflight — https://github.com/betaflight/betaflight/releases
     Published/updated: 4.2.0 release (date not checked) · Accessed: 2026-11-15 · Tier: A
     Supports: "added new selectable ACTUAL and QUICK rates models".

[S11] Betaflight releases list — Betaflight — https://github.com/betaflight/betaflight/releases
     Published/updated: 2026-09-16 (latest) · Accessed: 2026-11-15 · Tier: A
     Supports: Latest stable 2026.6.2 published 2026-09-16.

[S12] Modes — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Modes
     Published/updated: current · Accessed: 2026-11-15 · Tier: A
     Supports: Angle self-levels; Horizon hybrid behaviour; ACRO TRAINER angle limiting in acro mode.

[S13] Understanding Mode 1, Mode 2, Mode 3 and Mode 4 — Campbelltown Hobbies — https://www.campbelltownhobbies.com.au/blog/our-blog/understanding-mode-1-mode-2-mode-3-and-mode-4-a-co/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B (retailer)
     Supports: Stick layouts of Modes 1-4; Mode 2 most common; modern radios and sims default to Mode 2.

[S14] Acro Mode Feels Wrong Until This One Habit Clicks — UnmannedTechShop — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-fly-fpv-drone-acro-mode-beginner-method
     Published/updated: 2026-05-31 · Accessed: 2026-11-15 · Tier: B (retailer)
     Supports: Acro is default; not "stabilisation off"; sim-then-whoop order; Angle as bailout; Air mode differs from Acro.

[S15] What is the point of advising beginners to go anywhere near Rate Mode? — IntoFPV forum — https://intofpv.com/printthread.php?tid=27779
     Published/updated: 2025-02-24 · Accessed: 2026-11-15 · Tier: C
     Supports: Community views on Angle vs Acro; Angle-to-Trainer-to-Acro route; 20-30 sim hours; Angle tilt limit halving.

[S16] Good at sim but I can't fly the real thing in acro — IntoFPV forum — https://intofpv.com/t-recommendations-good-at-sim-but-i-can-t-fly-the-real-thing-in-acro
     Published/updated: 2024-10-14 · Accessed: 2026-11-15 · Tier: C
     Supports: Anecdote: 20 sim hours (DRL), could not fly real quad in Acro in first week, only Horizon.

[S17] Stop Over-Controlling: Profile Your Throttle in Betaflight — Whirly Bloke (Substack) — https://whirlybloke.substack.com/p/stop-over-controlling-profile-your
     Published/updated: 2025-06-27 · Accessed: 2026-11-15 · Tier: C/B
     Supports: Set Throttle Mid to cruise throttle and add expo for smoother altitude control.

[S18] Physics 4.0 available for testing — Liftoff — https://www.liftoff-game.com/node/95
     Published/updated: 2020-04-17 · Accessed: 2026-11-15 · Tier: A (for Liftoff)
     Supports: "Pitch and Roll RC rates can be tuned independently".

[S19] VelociDrone Manual — VelociDrone — https://velocidrone.com/downloads/VelociDroneManual.pdf
     Published/updated: 2023-10 · Accessed: 2026-11-15 · Tier: A (for VelociDrone)
     Supports: Flight Controller option: legacy or Betaflight.

[S20] Intro to FPV: Betaflight Rates — AirJacker (Medium) — https://medium.com/intro-to-fpv/intro-to-fpv-betaflight-rates-4f7427a7e19f
     Published/updated: 2019-04-17 · Accessed: 2026-11-15 · Tier: C
     Supports: Legacy RC/Super/Expo explanation (three separate numbers; tune RC Rate then Super Rate to hit a target deg/s). The 500/900 deg/s figures are in [S3], not here.

[S21] First acro mode flight — r/fpv (via tools/reddit.js) — https://www.reddit.com/r/fpv/comments/1s0a4yh/first_acro_mode_flight/
     Published/updated: 2026-03-22 · Accessed: 2026-11-15 · Tier: C
     Supports: Anecdote: first real Acro flight after 40 sim hours and 12 Angle flights.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| - | - | Unreviewed first draft (v1 fast track) | - | - |

## Fact-check log (v2, 27 Nov 2026)

Method: each claim checked against its cited source (fetched and searched for the passage) and, for moving items, against Betaflight's current repository and release list. Betaflight source read from the default branch on 27 Nov 2026.

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K18: latest stable Betaflight is 2026.6.2 (16 Sep 2026) | confirmed | Still the newest stable on 27 Nov 2026 (2026.6.1 on 2 Aug; 2025.12.5 and 4.5.5 are older-line fixes). Release is a small I2C fix | [S11] |
| K5: factory Actual rates 70 / 670 / 0 | confirmed | None (stored as 7 and 67, shown x10) | [S7] |
| K13: Angle limit 60, Acro Trainer limit 20 | confirmed | None. Tagged 2026.6.2 defaults still not checked (stays in section 7) | [S8] |
| K4: Actual rates added in 4.2, default from 4.3 | confirmed | None | [S9][S10] |
| K6/K7: Actual-rates formula and 185 deg/s at 50% stick | confirmed | None; formula matches `applyActualRates` | [S6] |
| K8 and legacy figures (667, 457, 1043 deg/s) | confirmed | Recomputed from the `applyBetaflightRates` formula; added 514 for RC 0.9 / Super 0.65 | [S6][S1] |
| Worked-numbers table (six profiles x five stick points) | confirmed | Recomputed all 30 values; all match | [S6] |
| K17: throttle Mid 50, Expo 0, Hover 50 | confirmed | None | [S7] |
| K9, K10, K11: five rate systems; Max Rate, CS and Expo guideline ranges | confirmed | None; the page was updated July 2026 | [S1] |
| Oscar Liang's personal rates (180/950/0.7; 140/950/0.5; 250/1100/0.55) and throttle Mid/Expo advice | confirmed | None | [S1] |
| Max Rate allowed 2000; Oscar Liang says too high is unpredictable | confirmed | None | [S1] |
| K1-K3: Mode 2 layout and default; Mode 1 in Australia, Japan, parts of Europe | confirmed | Table said Mode 4 is "Rarest"; source calls only Mode 3 "uncommon" and ranks nothing, so changed to "Rare" | [S13] |
| K14/K16: Angle and Horizon need the accelerometer; Acro is the default and uses only the gyro | confirmed | None | [S2][S5][S14] |
| K15: Horizon hybrid behaviour and ACRO TRAINER mode | confirmed | None | [S12] |
| Acro/Angle expert quotes (Oscar Liang June 2026; retailer May 2026; disarm 20-30 cm drill; Angle as bailout) | confirmed | None | [S2][S3][S14] |
| "Smooth ~500 vs acro ~900 deg/s; RC 0.9, Super 0.65, Expo 0.2" attributed to a 2019 article [S20] | corrected | These figures are in Oscar Liang's learning article [S3], not the 2019 Medium piece [S20]. Citations fixed; the "2019" label removed (S3 is undated); source notes updated | [S3][S20] |
| "Default rates are usually fine" cited to [S1] and [S2] | corrected | The quote is in [S2] only; citation split | [S2] |
| Angle tilt limit "users" halving; S16 "20 hours in Acro" | corrected | Source has one user (not several) halving the limit for three months; the S16 pilot does not say which mode he used in the sim | [S15][S16] |
| Simulator rate support (Liftoff, VelociDrone); Liftoff Physics 4.0 date | uncertain | Liftoff 17 Apr 2020 independent pitch/roll rates and VelociDrone manual (Oct 2023) Legacy/Betaflight option confirmed. Whether each current sim takes Actual rates directly remains unverified | [S18][S19] |
| Tagged-release defaults and 2026.6 rate changes | uncertain | Release notes for 2026.6.2 list only a bus fix; no rate change seen, but tag-level defaults not read | [S11] |
| India context: nano weight class and legal limits for first real flights | confirmed | Added a short safety/legal pointer in section 5 to existing India dossiers (nano is 250 g or less; zones and 48-hour accident reporting still apply); no new sourcing | `india-drone-law-in-force` |
