# The first 30 flights and the skill ladder: drills, readiness gates and where to practise

- **Topic ID:** skill-ladder-and-practice-plan
- **Part:** G. Learning to fly
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

Learning to fly FPV works like learning to drive: you climb one step at a time, and move up only when you can prove the step below. This dossier turns that idea into a ladder of drills, each with a pass test you can check yourself, for example "five figure-eights in a row, in both directions, without touching down". The drills come from expert guides and flying-club rules. The pass thresholds are our proposal, because no official standard exists.

The ladder runs from the simulator to line-of-sight basics, then first goggle flights on a tiny ducted "whoop", precise acro control, emergency drills (disarm, flip-over, video loss, landing by eye), a bigger quad outdoors, GPS rescue, a scenic site and finally the mountains. Every step up has a readiness gate with a safety reason.

India adds two hard facts. The first is the law. Every drone, even a 26 g whoop, needs a registration number (UIN) under Rule 14. There is no indoor exemption, and since about November 2025 DGCA has suspended registration of drones without a type certificate. So, as of 15 November 2026, the simulator is the only practice that raises no legal question. The second is the map. Most land near big-city centres is red or yellow airspace, and Mumbai's police ban drone flying across the city by order. Weekly practice therefore means simulator and skills work during the week, plus planned trips to verified green-zone land, with the landowner's permission, once outdoor flying is lawful for you.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Oscar Liang's FPV exercise ladder | Out-and-back (≈20 m at 1–2 m height), 50 × 50 m square, circling a pole while keeping it centred, figure-8 round two poles, sharp turns, gates, split-S, "clean lines"; all can be done in a simulator | PROBABLE | [S11] | 2020 text, still live 2026-11 |
| K2 | No numeric pass standard was found for FPV drills | Guides give goals ("repeat the task without relying on reset"); MultiGP scores the best 1 lap or best 3 consecutive laps. The thresholds in this dossier are proposals | PROBABLE (search limited) | [S35][S42][S17] | 2026-11 |
| K3 | Landing technique for acro learners | Hover low over grass and disarm about 20–30 cm above it; props break when they touch while spinning | PROBABLE | [S35] | 2026-05 |
| K4 | Simulator time before the first real flight | Oscar Liang: ideally at least 5–10 h before buying, "10+ hours" in his step list; Unmanned Tech: 10–20 h, quality over quantity | VERIFIED (two Tier B agree on ≈10 h) | [S13][S36] | 2025-04 / 2026-03 |
| K5 | In acro, holding a stationary hover is the hardest early skill | Community advice: keep moving forward, "Never hover in one place" | COMMUNITY | [S49][S33] | 2024-10 |
| K6 | Where the first real packs should be flown | On a light ducted 1S whoop over open grass, people clear; "don't start right off trying to fly inside your house" | VERIFIED (two Tier B) | [S35][S34] | 2026-05 / 2026-11 |
| K7 | Whoop size by space | 65 mm suits indoor flying and tight tracks; 75 mm suits calm outdoor days; a 65 mm whoop handles wind poorly | VERIFIED (two Tier B) | [S18][S34] | 2025-08 / 2026-11 |
| K8 | Typical beginner whoop: weight and flight time | Air65 II: 16.6–17.8 g dry, 4:30–5:00 on a 320 mAh pack (8.2 g); Air75 II: 20.2–21.3 g dry, up to 7:30 on 480 mAh (12.6 g) | VERIFIED | [S44][S45][S46] | 2026-11 |
| K9 | A whoop with its battery is far inside the nano class | 17.8 + 8.2 = 26.0 g and 21.3 + 12.6 = 33.9 g, against the 250 g nano limit | VERIFIED (derived) | [S44][S45][S46][S1] | 2026-11 |
| K10 | Turn diameter grows with the square of speed | d = 2v²/(g·tan θ): whoop at 2 m/s, 30° bank ≈ 1.4 m; at 3 m/s ≈ 3.2 m; a quad at 15 m/s, 45° bank ≈ 46 m | VERIFIED (physics; derived in §4.5) | §4.5 | stable |
| K11 | Impact energy grows with mass and the square of speed | 26 g whoop at 3 m/s ≈ 0.12 J; 650 g 5-inch at 30 m/s ≈ 290 J, about 2,500 times more (speeds assumed) | VERIFIED (derived) | [S13][S44][S46] | stable |
| K12 | When to land by voltage | ≈3.5 V per cell leaves ≈10% charge; 1S whoops commonly land at 3.1–3.2 V under load and recover to ≈3.5 V after 10–15 min | PROBABLE | [S21] | 2024-05 |
| K13 | Storage voltage after every session | 3.80–3.85 V per cell; BetaFPV's LAVA II (LiHV, 4.35 V full) lists 3.85 V | VERIFIED | [S16][S46] | 2024-04 / 2026-11 |
| K14 | What to do when video drops | GPS Rescue if set up; otherwise disarm in tight or populated places and as a beginner; punch out only over open ground; if video is not back within a few seconds, disarm | PROBABLE | [S15] | 2025-07 |
| K15 | What to do when you lose sight of the drone | Momentary: switch to Angle and climb; prolonged and not over people: disarm, because it is "far safer" to crash with the motors off | PROBABLE (US club guideline) | [S40] | 2023-05 |
| K16 | Betaflight's default failsafe | Stage 1, then after 1.5 s (Betaflight 4.5 and later; 1.0 s in 4.4) Stage 2 "Drop" (motors stop); bench test with props removed and the radio switched off | VERIFIED (Betaflight docs agree) | [S24][S50] | 2026-11 |
| K17 | GPS Rescue must be proved before it is trusted | First tests close in, with defaults, over soft grass; "a LOT" of switch tests; ≥8 satellites to arm, 10 preferred [S26]; heading can be wrong for 5–10 s without a compass; strong headwinds can defeat it | VERIFIED | [S26][S25] | 2026-11 |
| K18 | US club rules for goggle flying | A spotter for every goggle flight; novices first fly without goggles; drop to line of sight when a problem is not a brief glitch | VERIFIED (club rules, US) | [S37][S38][S40] | 2021–2023 |
| K19 | US club guidance for indoor FPV | Models ≤150 g or ≤300 g may fly indoors without a spotter; no pets; people told; slow speeds; safety glasses for onlookers | PROBABLE (one club document, 2014) | [S39] | 2014 |
| K20 | US club separation distances | Models ≤2 lb (907 g): 10 ft from pilots and helpers, 25 ft from spectators, 50 ft from vehicles and structures; heavier: 25/60/80 ft | PROBABLE (club rule) | [S38] | 2021 |
| K21 | Standard race-gate sizes | MultiGP tiny-whoop gate 19 × 19 in (483 mm); standard gate 5 × 5 ft (1.52 m) | VERIFIED | [S42][S43] | 2026-11 |
| K22 | India's Drone Rules have no indoor exemption | Rule 2(1)(c) covers drones "being operated ... in or over India"; Rule 14 forbids operation without a UIN unless exempted; the only exemption is Rule 42 (R&D bodies); the text never mentions indoor or enclosed premises | VERIFIED | [S1][S2] | 2026-11 |
| K23 | The old "nano indoors needs no UIN" rule no longer exists | DGCA's pre-2021 manual exempted nano drones "flying up to 50ft. in uncontrolled / enclosed premises"; the Drone Rules, 2021 contain no such wording | VERIFIED | [S4][S1] | 2026-11 |
| K24 | Registration of drones without a type certificate is suspended | "temporarily suspended until further notice"; the notice itself is undated (its file is dated 19 Nov 2025, and it follows a 12 Aug 2025 public notice); the same banner was still on DGCA's home page on 27 Nov 2026 | VERIFIED | [S3] | 2026-11-27 |
| K25 | What nano drones are excused from | Type certificate (Rule 13), remote pilot certificate (Rule 36) and third-party insurance (Rule 44); not the UIN | VERIFIED | [S1] | 2026-11 |
| K26 | Airport zones on India's drone map | Red within 5 km; yellow 5–8 km from the ground up; 8–12 km green only up to 200 ft (60 m) | VERIFIED | [S1][S6][S7] | 2026-11 |
| K27 | Mumbai's city-wide drone order | No drone flying in the Brihanmumbai Police Commissionerate, 14 Nov–13 Dec 2026, except police surveillance or written permission of the DCP (Operations) | VERIFIED | [S8] | 2026-11 |
| K28 | Normal monsoon dates | Onset over Kerala ≈1 June; whole country ≈8 July; withdrawn from the whole country ≈15 October; wetter and drier phases on a 14–15-day rhythm | VERIFIED | [S9] | 2026-11 |
| K29 | Heat season and safe hours | Heat waves mainly March–June, peaking in May; IMD advises avoiding the sun between 12:00 noon and 3:00 p.m. | VERIFIED | [S10] | 2026-11 |
| K30 | DJI's gate for Manual (full acro) mode | Off by default; "enough flight practice using flight simulators" first; fly in an open, wide, sparsely populated place | VERIFIED | [S47] | 2026-03 |

## 3. Detailed findings

> Legal statements are as of 15 November 2026. Weather, zone, police-order and privacy facts are owned by neighbouring dossiers (`flying-environment-india`, `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-insurance-liability-privacy`); they appear here only as far as practice planning needs them. Time estimates belong to `learning-curve-timeline`; this dossier counts packs, not weeks.

### 3.1 Which drills, in what order, with what pass criteria?

**Where the drills come from.** The best-known ladder is Oscar Liang's. It starts with line-of-sight (LOS) work: lift off quickly to about 1 m, because the quad is unstable closer to the ground ("ground effect/prop wash"); hover; land slowly; move with pitch and roll; then circle and figure-8 with yaw. FPV exercises follow: an out-and-back of about 20 m at 1–2 m height, a 50 × 50 m square flown both ways, circling a pole while keeping it centred, a figure-8 round two poles, sharp 180° turns, a gate, the split-S and finally "clean lines" and flow [S11]. He adds that every exercise can be done in a simulator [S11]. Unmanned Tech's 2026 plan orders the first real drills as throttle-and-disarm, forward circuits, figure-eights in both directions and landing [S35]. Club rules add the safety drills. The Academy of Model Aeronautics (AMA), one of the FAA's recognised community-based organisations [S41], expects a novice to fly without goggles before using FPV, to fly with a spotter beside them, and to switch to line of sight when a problem is not a brief glitch [S37][S38].

**No official pass standard.** None of the guides or club documents opened for this dossier sets numeric pass thresholds for FPV drills. Unmanned Tech's rule is qualitative: "move on when you can repeat the task without relying on reset" [S35]. MultiGP measures consistency as the best single lap or the best three consecutive laps [S42]. Oscar Liang treats "5 or 10 laps within a similar time without crashing" as the sign that you can start pushing speed [S17]. The thresholds in §4.1 turn these ideas into "N in a row, in both directions, without a reset". They are this dossier's proposal. Where drills overlap, they match the simulator curriculum in dossier `simulators` (§3.7), so the same card can be passed first in the simulator and then for real.

**Design rules for every drill card.**
1. **Consistency, not a lucky run.** Every pass is "N in a row". A crash or a touch-down restarts the count.
2. **Both directions.** Unmanned Tech warns against drilling only your comfortable side [S35]; Oscar Liang's square and figure-8 are flown both ways [S11].
3. **A height band.** Most whoops have no altimeter, so heights are judged against references: a pole marked at 1 m and 2 m outdoors, or "between knee and head height" indoors. A spotter can call out heights; one pilot found this helped beginners learn what different heights look like [S33].
4. **The same set-up you will keep.** Use the same radio, switches, rates and camera angle as later. Beginners do best with a 10–15° camera tilt [S31]. A throttle limit (Oscar Liang suggests 50% on a whoop track, raised as you improve) gives more time to react [S17][S30].
5. **Safety reflexes are drills too.** Disarm on every crash, use turtle mode, test the failsafe. Oscar Liang calls the disarm-before-reset habit in simulators "critical" [S12].
6. **Every rung has a simulator twin.** Rehearse in the simulator, then pass it for real.

**Hover first, or forward first?** `learning-curve-timeline` asked this dossier to settle the disagreement. The sources agree once flight mode is taken into account:
- **In Angle (self-levelling) mode and line of sight**, a hover comes first. The quad levels itself when you centre the sticks, so hovering mainly trains throttle. Oscar Liang's LOS section and Unmanned Tech's first simulator week both start with hovering and landing [S11][S36].
- **In acro mode through goggles**, a stationary hover is the hardest early skill. Community advice is to keep moving forward, high enough that the ground is not an immediate threat, and to make large, slow circles [S49][S33].
- Both camps put **throttle control and the disarm reflex** first [S35][S36].

So the ladder runs: throttle-and-disarm, then an LOS hover in Angle mode, then FPV forward flight and circuits, then orbits and figure-eights. A precise acro hover comes later, as a precision drill (C4).

**Why the first flights need the biggest, emptiest space you can get.** Joshua Bardwell warns beginners not to start inside the house, because "Flying indoors is way more difficult than it seems!" [S34]. Unmanned Tech puts the first real packs on a ducted 1S whoop over open grass with people clear [S35], and its simulator guide says the first real flight should be in an open area and "should feel easy" [S36]. In a 2024 forum thread, an experienced pilot told a beginner that a 65 mm whoop is limited mainly by indoor space, and that open space gives room to recover from mistakes [S49]. The catch is wind: a 65 mm whoop "won't handle wind as well" [S18]. The best first venue is therefore a large indoor hall, or open grass at dawn on a calm day. A small living room becomes a precision training ground later.

**The ladder at a glance** (full cards, set-ups and pass criteria in §4.1):

| Phase | Purpose | Drills |
|---|---|---|
| 0. Habits | Switch muscle memory; failsafe proven before the first flight | 0.1 switches by feel; 0.2 failsafe bench test |
| A. Line of sight | Throttle, orientation and the ability to fly home by eye | A1 hop and land; A2 hover box (tail-in, side-on, nose-in); A3 out-and-back; A4 LOS figure-8 |
| B. First FPV | Forward flight through goggles, Angle then Acro Trainer, then acro | B1 out-and-back; B2 circuits; B3 figure-8; B4 spot landing |
| C. Acro precision | The building blocks of scenic shots | C1 orbit; C2 sharp turn; C3 gates and laps; C4 acro hover; C5 low pass; C6 flow |
| D. Emergencies | Surviving things going wrong | D1 disarm reflex; D2 turtle mode; D3 video loss; D4 goggles-off recovery by eye; D5 disorientation; D6 battery discipline |
| E. Bigger quad | Same skills with hundreds to thousands of times the energy | E0 repeat B–C at scale; E1 wind circuits; E2 height calls; E3 open-field punch-out |
| F. GPS and scenic preparation | Making far-away flying recoverable | F1 GPS Rescue proof; F2 battery-range test; F3 scenic rehearsal |

### 3.2 Which objective gates should be passed before each step up, and what is the safety reasoning?

A readiness gate is a short exam that you pass before a step that raises the stakes: more energy, more space needed, more distance, more people, or less ability to see the drone. §4.2 lists the gates (G0–G6) with their criteria. The reasoning rests on six risk multipliers.

1. **Energy.** Impact energy is ½mv². A 26 g whoop at 3 m/s carries about 0.12 J. A 650 g 5-inch quad (Oscar Liang gives 600–800 g with battery [S13]) at 30 m/s carries about 290 J, roughly 2,500 times more (§4.6; speeds assumed). This is why Unmanned Tech puts the first real packs on a ducted whoop [S35]. Oscar Liang likes a 5-inch as a first quad for pilots who have farm-sized open spaces, but recommends a tiny whoop for city dwellers, followed by a 3.5-inch or 5-inch; he also suggests "100+ crashes" before buying a premium quad [S13]. For an Indian city learner, the whoop path fits.
2. **Space.** In a level, banked turn the quad's tilted thrust supplies the turning force, so tan θ = v²/(g·r) and the turn diameter is d = 2v²/(g·tan θ). Doubling speed quadruples the room you need (§4.5). A whoop turning at 2 m/s with 30° of bank needs about 1.4 m; a 5-inch at 15 m/s with 45° of bank needs about 46 m. That is why a 5-inch is "strictly for outdoor flying" [S13] and why a typical race course fills a volume of about 200 × 100 × 75 ft (61 × 30 × 23 m) [S40].
3. **Distance and seeing.** Beyond the distance at which you can find the quad by eye, recovery depends on the video link, a tested failsafe or GPS Rescue, and locating aids. Betaflight's own guide insists on "a LOT" of close-range switch tests over soft grass before you rely on Rescue [S26]. Oscar Liang's long-range guide says, bluntly, that long-range flying is "Not Your First Drone" [S27].
4. **People.** The AMA's buffers (25 ft from spectators for models up to 2 lb, 60 ft above that) [S38] and DGCA's public guidance to "Maintain a safe distance from people, buildings, vehicles, and animals" [S5] both grow more demanding as the craft grows. Indian cities are dense, so this multiplier is large.
5. **The 250 g line in Indian law.** A whoop or a sub-250 g 3–3.5-inch quad (Oscar Liang notes these sizes are often built under 250 g [S13]) is nano. Crossing 250 g makes it micro, which brings third-party insurance (Rule 44) and keeps the type-certificate exemption only for a "model" drone flown "within visual line of sight" (Rules 3(1)(n) and 13) [S1]. What that means for goggle flying is analysed in `india-fpv-goggles-vlos-legality`.
6. **The legal gate.** Every step outdoors must also pass the legal checks in §3.6: registration, zone, local orders, protected places and the landowner's permission. As of 15 November 2026, the first of these cannot be met for a newly bought hobby drone (§3.5).

**The DJI route.** DJI keeps Manual mode switched off until you enable it. Its controller manual asks for "enough flight practice using flight simulators" first and an "open, wide, and sparsely populated environment" [S47]. On a DJI goggle drone, the same ladder runs in Normal mode first, then Sport, then Manual, with gates G0–G3 applied before Manual.

### 3.3 A protocol for the first 30 flights

**Why 30 packs.** On an Air65 II, rated at 4:30–5:00 per 320 mAh pack [S44], 30 packs are about 2.3–2.5 hours of air time (30 × 4.5–5.0 min = 135–150 min). That is enough to build safe habits, not mastery. One forum beginner flew 30 packs in his first week and was told "30 packs is nothing" [S49]. The flight-by-flight plan is in §4.3. Its logic is that each block must be passed before the next, and drills are repeated in the simulator between sessions.

**Session routine.**
1. *Before you leave.* Check the weather (rain, wind) [S16]. Check props, screws and frame. Charge the batteries you need, and the radio and goggles [S16]. Confirm the failsafe after any radio, receiver or firmware change (drill 0.2) [S24]. For any outdoor site, check the DigitalSky map for that spot and that day; Rule 21 makes this mandatory before every flight [S1]. Also check police and district orders (`india-police-orders-and-security-areas`).
2. *On site.* Walk the area. Note bail-out landing spots, obstacles, power lines and the places where people may walk in, and brief the spotter [S40]. Confirm your video channel before powering up near other pilots [S13]. Do a test hover [S16].
3. *Flying.* Fly 6–8 packs at most, with rests (a proposal; fatigue shows as sloppy drills). Set a timer at about 75% of the rated pack time, which is about 3:30 on the Air65 II, until you know your real figure [S21][S44]. Record DVR on every flight [S23].
4. *After.* Return every pack to 3.80–3.85 V per cell [S16][S46]. Inspect for damage. Write the logbook: packs flown, drills passed, crashes, and whether you disarmed in time. Charging and LiPo storage at home belong to `charging-and-lipo-safety-india`.

**The spotter.** US club rules require a spotter for every goggle flight [S37][S38][S40], and Oscar Liang's safety list says "Use a spotter or fly with a buddy" [S13]. India's Drone Rules neither require nor define a spotter (`india-fpv-goggles-vlos-legality`). For the first 30 flights we recommend a spotter for every outdoor goggle flight, and for indoor flights a helper who keeps people and pets out of the room [S39]. The spotter's duties and briefing belong to `flying-among-people-india`.

**Battery discipline.** Land by numbers, not by feel.
- Oscar Liang treats 3.5 V per cell as the usual landing point, with about 10% charge left. 1S whoop packs sag more, so landing at 3.2 or even 3.1 V under load is normal; the pack recovers to about 3.5 V after 10–15 minutes [S21].
- Set a radio or OSD warning. Oscar Liang's EdgeTX example warns at 3.5 V per cell and repeats every 10 s [S22]. For a 1S whoop we propose a warning at about 3.3 V under load, which leaves seconds to land.
- A timer works when you have no sensor [S21].
- Low battery also cuts power: DJI warns that output is limited at low battery in Manual mode [S47]. Never start a manoeuvre that needs a punch of power late in the pack.
- Cold makes sag worse. Keep packs warm and fly the first cold pack close and gently [S32].

**Recovering from disorientation and video loss** (practised as drills D3–D5):
- *Video breaks up or goes black.* If GPS Rescue is set up and tested, use it. Otherwise, in a tight or populated place, or as a beginner, disarm immediately. Over open, empty ground you may switch to Angle and climb to try to recover the picture. If it is not back within a few seconds, disarm [S15].
- *You can see the quad but have lost orientation in the goggles.* Lift the goggles and fly line of sight. This is the AMA rule for any problem that is not a brief glitch [S38][S39], and the reason the ladder trains LOS first (Phase A).
- *You cannot see it or work out where it is.* Level (Angle switch), stop, climb a little if the space is open and you are inside the legal height limit, then yaw slowly towards a landmark you chose before take-off [S40][S27]. Betaflight describes a Rescue switch as a "panic" button for exactly this case, but only once it has been tested [S26][S23]. If the situation is not resolved within about 10 s, or you might be over people, make a controlled descent or disarm over clear ground [S40][S15].

**Crash routine.** Disarm (the reflex from drill D1). Wait, walk over, look, and unplug the battery [S13]. If a pack is dented or swollen, move it somewhere safe and watch it for at least half an hour [S37]. Log the crash. Note one legal oddity: the Drone Rules define "accident" to include a drone that "sustains significant damage or goes missing", and require a report within 48 hours (Rules 3(1)(b) and 30) [S1]. How this applies after the move to eGCA is covered in `india-drone-law-in-force`.

### 3.4 What feels different between simulator and real flying?

Oscar Liang's 2026 simulator guide sums it up: some people "fly like a god in simulators" yet keep crashing for real. Physics, wind, latency and video glitches "simply don't exist in simulators", and real flying adds nerves: worry about damage, or about someone watching [S12]. The table in §4.4 breaks this down. The practical points are these.
- **Mass and momentum.** Simulators differ from one another and from real quads (dossier `simulators` §3.8). Real whoops behave in their own way; one experienced pilot's tip is to keep the motors spinning fast and the throttle up, the opposite of a powerful 5-inch [S49].
- **Ground effect and prop wash.** Near the ground the quad is disturbed by its own airflow, which is why Oscar Liang lifts off to about 1 m straight away [S11]. Our advice follows from the same physics: descend while moving forward rather than straight down into your own airflow.
- **Wind.** Most simulator sessions are windless; real air is not, and a 65 mm whoop handles wind poorly [S18][S12]. Indoors, ceiling fans and air conditioners make wind.
- **Battery sag.** Power fades through a real pack, faster on 1S and in the cold [S21][S32].
- **Video.** Analog video often shows static and break-ups [S13]; Oscar Liang suggests a circularly polarised antenna for indoor video problems [S18], and home 5 GHz Wi-Fi can interfere [S29]. Digital links can look perfect and then drop at once [S27].
- **Depth perception.** Line-of-sight practice in a simulator is "not the most effective approach" because a screen gives no depth perception [S12]. LOS must be learned for real.
- **Consequences.** There is no reset button. You walk, you repair, and you may face the law. Training the disarm-before-reset habit in the simulator carries over [S12].
- **Nerves.** Expect a dip. Unmanned Tech's simulator guide notes that real flying adds "stress management under pressure" [S36]. Plan first flights where no one is watching.

### 3.5 How much indoor space does a 65/75 mm whoop need, and is indoor flying of a nano drone lawful?

**The craft.** A 65 mm whoop weighs about 18–20 g dry and a 75 mm whoop about 20–24 g [S18]. Current examples are the Air65 II at 16.6–17.8 g and the Air75 II at 20.2–21.3 g [S44][S45]. With a 1S pack of 6.8–16.2 g [S46], all-up weight is roughly 23–38 g; the usual pairings come to 26.0 g (Air65 II Freestyle with a 320 mAh pack) and 33.9 g (Air75 II Freestyle with a 480 mAh pack). Both experts recommend 65 mm for indoor flying and tight tracks, and 75 mm when you also fly outdoors [S18][S34]. A 75 mm is "more challenging" indoors because of its extra power [S18]. Indoors a whoop typically cruises at 30–35% throttle [S18].

**Space, from physics** (§4.5). At a brisk walking pace of 1.5–2 m/s with 30° of bank, a whoop's turn diameter is 0.8–1.4 m; at 3 m/s it is about 3.2 m. Adding about 0.5 m of margin on each side gives our proposed minimum clear spaces:

| Activity | Proposed minimum clear space | Reasoning |
|---|---|---|
| Hop, hover and spot landing (A1–A2, B4) | About 2 × 2 m of floor; fans off and stopped | Hover drills need little room; the risk is drift into furniture |
| Slow circuits and figure-8s in Angle mode (B1–B3) | A room at least about 3 m wide and 4 m long | Turn diameter ≈1.4 m at 2 m/s and 30° bank, plus 0.5 m margins |
| Flowing acro, gates and laps (C1–C3) | A hall about 6 × 10 m or larger, or several connected rooms | At 3 m/s a 30° turn needs ≈3.2 m, and gates need straight run-ins |
| Outdoor whoop drills | Open grass of about 20 × 20 m or more, in calm air | Speeds of 4–5 m/s need turn diameters of 3–9 m (§4.5), and wind adds drift |

Standard whoop tracks are room-sized. MultiGP's tiny-whoop time trial uses 483 mm square gates [S42][S43], and its setup diagram places them at distances of 3 to 11 ft (0.9–3.4 m) [S43]. Oscar Liang's home track uses 70 cm PVC pipe sections [S17]. The AMA's indoor guidance adds that indoor speeds should be "reasonably slow" [S39]. Bardwell's warning still applies: indoors is the harder place to begin [S34].

**Is indoor flying of a nano drone lawful?** No source settles it, and we cannot tell a learner that it is lawful.
- The Drone Rules apply to every drone "being operated for the time being, in or over India" (Rule 2(1)(c)) [S1].
- Rule 14(1) forbids operating a drone without first registering it and obtaining a UIN "unless exempted" [S1]. The only UIN exemption is Rule 42, which covers research bodies, recognised educational institutions, recognised start-ups, testing entities and manufacturers doing R&D on their own premises in a green zone [S1]. Hobbyists are not on the list.
- The 2021 text never uses the words "indoor", "enclosed" or "building" (search of the Gazette text), and the 2022 amendment adds no such provision [S1][S2]. The pre-2021 DGCA manual did exempt nano drones "flying up to 50ft. in uncontrolled / enclosed premises" from the UIN [S4]. That exemption belongs to the old regime and is the likely source of the widespread belief that indoor nano flying needs nothing (`india-registration-uin-egca`).
- The zones are defined as "airspace ... above the land areas or territorial waters of India" [S1]. Whether the map rules (Rules 21–22) reach inside a building is not addressed. The UIN rule does not depend on zones.
- Nano drones need no type certificate, no pilot certificate and no third-party insurance (Rules 13, 36 and 44) [S1]. That is the source of the "nano is exempt" impression, but the UIN is not among the exemptions.
- DGCA has "temporarily suspended until further notice" the registration of drones without a type certificate [S3]. DGCA's public SOP lists "Use of non-type certified or unregistered drones" among common violations [S5].
- Scale of consequences, for information: breaching the Rules can bring a penalty of up to ₹1 lakh after a hearing (Rule 50); only breaches of Rules 22 and 27 are cognizable offences (Rule 49(2)) [S1]. City police orders can be worded broadly. Mumbai's bans "flying activities of drone" across the whole Commissionerate [S8]; whether that reaches inside private homes is untested.

**Our reading.** Indoor nano flying has no express exemption, DGCA has not clarified, and a new hobby drone cannot currently be registered. The simulator is the only practice with no legal question. Teachers should present indoor whoop flying with this uncertainty stated, and should not describe it as permitted.

### 3.6 What is the legal and practical status of terraces, college grounds, farmland and beaches?

Every outdoor practice spot must pass five layers. Green on the map is necessary, not sufficient.
1. **Registration.** The UIN (§3.5). As of 15 November 2026 a new hobby drone without a type certificate cannot be registered [S3][S1].
2. **Zone.** Check the DigitalSky map before every flight (Rule 21) [S1]. Red and yellow zones need prior permission (Rule 22) [S1]. Around every operational airport, the area within 5 km is red, 5–8 km is yellow, and 8–12 km is green only up to 200 ft [S7][S6][S1]. Police and other authorities can add temporary red zones for up to 96 hours [S1][S7]. Details belong to `india-airspace-map-zones`.
3. **Local orders.** District magistrates and police commissioners issue drone orders. Mumbai's current order bans drone flying city-wide [S8]; `india-police-orders-and-security-areas` tracks others.
4. **Protected places.** Monuments, forests, sanctuaries and turtle-nesting beaches have their own rules (`india-protected-places-heritage-wildlife`).
5. **The land and the people.** You need the permission of whoever controls the ground: the managing committee for society terraces and compounds, and both the owner and the cultivator for farmland (`india-insurance-liability-privacy`). Rule 26 forbids operating so as "to endanger the safety and security of any person or property" [S1]. DGCA's public guidance asks you to keep a safe distance from people, buildings, vehicles and animals, and not to film individuals or private property without consent [S5].

**Terraces (rooftops of apartment buildings).** Legally, a terrace is outdoor airspace, so all five layers apply. Most terraces near metro centres lie in red or yellow airspace (§3.7). The terrace is usually a common area, so the society's managing committee or association decides how it is used; the Tier A legal basis is open in `india-insurance-liability-privacy`. Neighbours' privacy is the main social risk: a low pass can look straight into balconies, and DGCA asks pilots not to film people or private property without consent [S5]. In practice, terraces have low parapets, water tanks, antennas, solar panels, washing lines and gusty air around buildings. Kites and kite strings are a hazard too; Oscar Liang lists kites among the obstacles a spotter should watch for [S27]. A goggled pilot should stay seated, well back from the parapet, with a spotter (our safety rule). **Verdict:** only for a nano whoop, only in a green zone, only with written society permission and a lawful registration.

**Housing-society compounds and lawns.** These have the same layers as terraces, with more people, children and parked cars. They are rarely suitable for training.

**College and school grounds.** You need the institution's permission, a green zone, and lawful registration. Rule 42 exempts a recognised educational institution only for its own research, development and testing on premises it controls in a green zone [S1]. It does not cover a student's personal hobby practice, even on campus. In practice: book early mornings, when games and spectators are absent. A ground of about 60 × 30 m suits whoop and sub-250 g drills. A 5-inch needs a flight area of that size (a race course fills about 61 × 30 m [S40]) plus buffers around it, such as the AMA's 25–60 ft from spectators [S38]. **Verdict:** good, if the zone is green and the institution agrees in writing.

**Farmland.** You need the owner's and the cultivator's permission, a green zone and lawful registration. Keep clear of livestock and standing crops (`india-insurance-liability-privacy`), and of power lines. Expect curious onlookers. Your spotter watches the field edges where people walk in [S40]. **Verdict:** the best outdoor option for 3–5-inch drills, often 5–20 km outside city centres (§3.7).

**Beaches.** Ports and naval areas create red zones (`india-airspace-map-zones`), and city orders often cover the waterfront: Mumbai's order covers the whole Commissionerate [S8]. Some beaches are protected nesting sites (`india-protected-places-heritage-wildlife`). The AMA advises against flying near crowds at beaches [S38]. Sea breeze, salt and sand damage gear (`flying-environment-india`). **Verdict:** a poor training ground; at most a dawn, off-season site after every check.

**Public parks and municipal grounds.** Crowds, civic-body rules (not researched here) and city orders make these unsuitable for training.

**Indoor halls, badminton courts and basements.** These are the best indoor option where a manager agrees, but they carry the same legal uncertainty as flying at home (§3.5). The AMA's indoor guidance applies: slow speeds, onlookers told and wearing glasses, no pets [S39].

The full comparison is in §4.7.

### 3.7 Practice-spot guide by type of Indian city

`india-airspace-map-zones` measured the share of land within 10 km of each city centre that is red: Delhi 61%, Mumbai 99%, Bengaluru 63%, Pune 100%, Hyderabad 66%, Chennai 75%, Kolkata 57% and Panaji 19%. The nearest fully green land was 3.2 km from the centre in Panaji, 5.0–7.2 km in Chennai, Bengaluru, Hyderabad and Kolkata, 8.5 km in Delhi, 12.7 km in Pune and 18.9 km in Mumbai (that dossier's own computation from official map data, K27–K28; not re-checked here). The airport pattern alone (red to 5 km, yellow to 8 km) rules out routine flying over at least a 16 km-wide disc around every operational airport: about 200 km² (π × 8² ≈ 201 km²), plus the airport itself [S7]. So in most large cities, weekly outdoor practice means travelling.

| City type | Typical constraint | Weekly recipe | Monthly recipe |
|---|---|---|---|
| Metro under a standing city-wide order (example: Mumbai) | No drone flying anywhere in the Commissionerate without written DCP permission [S8] | Simulator 4–5 times; indoor work subject to §3.5 | A trip outside the order's area to verified green land, with permission |
| Metro with airports inside (Delhi, Bengaluru, Chennai, Kolkata, Hyderabad, Pune) | 57–100% of land within 10 km of the centre is red (`india-airspace-map-zones`); event-day orders (`india-police-orders-and-security-areas`) | Simulator; indoor or hall drills | Peri-urban farmland or a college ground in a green zone, 5–20 km out |
| Cantonment and border cities | Military red zones; border-belt orders such as Amritsar's (`india-police-orders-and-security-areas`) | Simulator; indoor | Travel well away from installations and border belts |
| Tier-2 and tier-3 cities away from airports | More green land, but district orders still apply | Simulator; whoop sessions at a school or college ground or a friend's farm at dawn | Bigger-quad sessions on farmland |
| Hill towns and tourist hubs | Slopes, gusts, crowds, forests; seasonal district orders | Simulator; indoor | Learn in the plains; treat hill flying as gates G5–G6 |
| Coastal cities | Port and naval red zones, sea breeze, salt, crowded beaches | Simulator; indoor | Inland fields at dawn; beaches only after every check |
| Villages and rural areas | Green land more likely; curious crowds; livestock | Farmland sessions with owner and cultivator permission | Gates E–F |

### 3.8 What should be practised during the monsoon and peak heat?

The weather calendar belongs to `flying-environment-india`. The practice plan built on it is in §4.9; the key facts are these.

**Monsoon.** The south-west monsoon normally reaches Kerala around 1 June, covers the whole country around 8 July, and withdraws from the whole country around 15 October [S9]. Within the season, wetter and drier phases alternate on a 14–15-day rhythm, so dry breaks happen [S9], and IMD notes a recent shift towards "more frequent dry spells and more intense wet spells" [S9]. Don't fly in rain. The AMA notes that water can short a transmitter [S37]. Monsoon practice is therefore:
- The simulator curriculum (dossier `simulators`), including Phase D emergencies rehearsed with simulated video break-up and wind.
- Bench skills with props off: switch set-up, failsafe tests (0.2), turtle-mode set-up [S20], throttle limits [S30], OSD voltage warnings [S22]. Building and repair skills (`first-build-skills-tools-and-time`, `crashes-maintenance-repair`).
- DVR review of last season's flights against the C-phase pass criteria.
- Indoor whoop work, subject to §3.5 and the hazard audit in §4.10.
- Short outdoor sessions in dry breaks, once outdoor flying is lawful for you.

**Peak heat.** IMD's heat-wave season runs mainly March–June and peaks in May; temperatures above 45 °C occur mainly over Rajasthan and Vidarbha [S10]. IMD's advice is to "Avoid going out in the sun, especially between 12.00 noon and 3.00 p.m.", to schedule strenuous work in cooler hours and to take longer, more frequent rest breaks [S10]. Hot-weather practice is therefore:
- Outdoor sessions at dawn, short and with water.
- Simulator and indoor work in the middle of the day.
- Shade for gear. Video units and batteries overheat (`flying-environment-india`).

### 3.9 Indoor hazards of Indian homes, and getting permission from family, neighbours and the RWA

**Indoor hazards.** Ducts make whoops gentle, and Oscar Liang calls them "safe around people and pets" [S13]. US club guidance is stricter: no pets in the room for goggle flying out of sight, people told, and safety glasses for onlookers [S39]. We follow the stricter line. The full room audit is §4.10. The India-specific items are:
- **Ceiling fans.** A spinning blade can strike and fling a whoop, and its downdraft pushes a 26 g craft off line. Switch fans off and wait until they stop.
- **Air conditioners and coolers.** Split ACs, pedestal fans and desert coolers blow air across the room. Turn them off.
- **Open flames.** Puja diyas, incense, the gas stove and mosquito coils must be kept away from the flight area. A crashed quad near a flame adds a LiPo to a fire risk.
- **Glass.** Windows, crockery cabinets, mirrors, television screens, glass table tops and chandeliers.
- **Open windows and balconies.** A whoop that escapes outside becomes an outdoor flight, with every outdoor rule.
- **Marble and tile floors.** Hard landings break parts. Put down a mat as a landing pad. Flat floors suit turtle mode, which works best on flat surfaces [S20].
- **Clothes lines, mosquito nets and curtains** catch props.
- **Home Wi-Fi.** It can interfere with analog video. Oscar Liang's fix is to fly indoors on Raceband R7 or R8, which sit at 5880 and 5917 MHz [S29]. Both lie outside India's licence-free 5725–5875 MHz band (`india-wireless-wpc`), so in India move away from the router instead.

**Permission.** The scripts in §4.11 cover the three audiences:
- **Family:** time, room, safety rules and the fire plan.
- **Neighbours:** what the drone is, when you fly, and a promise to keep the camera off their homes and delete any recording that shows them [S5].
- **The housing society or RWA:** a written request. It is honest about the legal conditions. It never claims a flight is lawful unless the drone is registered and the terrace is in a green zone.

The AMA bans "surveillance" of places where people expect privacy without written permission [S38][S39], and DGCA asks pilots not to film individuals or private property without consent [S5]. Who controls a terrace, and the privacy law behind these promises, belong to `india-insurance-liability-privacy`.

### 3.10 What this means for the learner's questions 11 and 14

**Question 11: how long does it take to learn to fly?** Count gates, not days. The first 30 flights are about 2.3–2.5 hours of air time on a whoop (§3.3) and build habits, not mastery. Expert markers point the same way. Oscar Liang advises 10+ hours in a simulator before the first real drone and "100+ crashes" before a premium quad [S13]. In one forum thread, a learner with 20 simulator hours could still not fly his whoop in acro after 30 real packs. About 25 acro packs later he could sometimes fly a whole 5-minute pack without having to rescue it [S49]. Calendar estimates, and the reasons people stall or quit, are in `learning-curve-timeline`.

**Question 14: what else does a newcomer need?** The things beginners rarely ask about are all here:
- where they may practise, and why "green on the map" is not enough (§3.6–3.7);
- that registration currently blocks lawful real-world flying for new hobby drones (§3.5);
- how to recover when video or orientation is lost (§3.3, drills D3–D5);
- how to land on time (§3.3, drill D6);
- how to plan around the monsoon and the heat (§3.8);
- how to make a room safe, and how to ask family, neighbours and the society for permission (§3.9).

## 4. Data tables

### 4.1 Drill cards with pass criteria

Pass thresholds are this dossier's proposals (§3.1). "In a row" means a crash, touch-down or reset restarts the count. Distances marked "indoors" assume the spaces in §3.5.

**Phase 0 – Habits (simulator and bench)**

| ID | Drill | Set-up | Pass criteria (proposal) | Why / basis |
|---|---|---|---|---|
| 0.1 | Switches by feel | Simulator plus the real radio | Arm, disarm, Angle bailout and turtle switch found without looking, 20 out of 20; on 10 deliberate simulator crashes in a row, disarm before pressing reset | The disarm-before-reset habit is "critical" [S12]; an Angle switch is the emergency bailout [S19][S35] |
| 0.2 | Failsafe bench test | Props removed; arm; switch the radio off | Motors stop within about 2 s; repeat after every radio, receiver or firmware change | Betaflight's default drops to Stage 2 after 1.5 s; Oscar Liang's test method [S24] |

**Phase A – Line-of-sight foundations** (Angle mode allowed; whoop or sub-250 g quad; large hall or calm open grass)

| ID | Drill | Set-up | Pass criteria (proposal) | Why / basis |
|---|---|---|---|---|
| A1 | Hop and land | Stand behind the quad, both facing forward | 10 in a row: lift off to about 1 m, hold 5 s, land inside a 1 m circle, disarm within 2 s; no tip-overs | Lift straight to about 1 m to escape ground effect and prop wash; land with slow, smooth throttle [S11] |
| A2 | Hover box | An imaginary 1 m cube at eye level | 30 s tail-in, 15 s side-on each way, 10 s nose-in, all inside the cube; 3 attempts in a row | Hover practice; the nose-in orientation is what you need to fly home by eye [S11][S36] |
| A3 | LOS out-and-back | Marker 5 m away (3 m indoors) | 5 in a row: fly to the marker, turn, return, land in the 1 m circle | Pitch and roll control [S11] |
| A4 | LOS figure-8 | Two markers 4–6 m apart, about 1.5 m height | 3 figure-8s each way without touching down | "Yaw wandering": circles and figure-8s [S11] |

**Phase B – First FPV flights** (camera 10–15°, throttle limited; Angle, then Acro Trainer, then acro)

| ID | Drill | Set-up | Pass criteria (proposal) | Why / basis |
|---|---|---|---|---|
| B1 | FPV out-and-back | 20 m outdoors or the length of the room or hall; 1–2 m height | 5 in a row, no touch, height inside the band | Oscar Liang's exercise 1 [S11]; camera angle [S31]; throttle limit [S30] |
| B2 | Circuits | 50 × 50 m square outdoors [S11], or the room or hall perimeter | 3 laps each way, constant height and pace; then 2 full packs in a row flown to the timer without a crash | Turns and path correction in a bigger area [S11]; forward circuits [S35] |
| B3 | FPV figure-8 | Two poles 10–15 m apart outdoors (chairs 3–4 m apart indoors); shorten as you improve | 5 in a row, in both directions, turns equally smooth | Coordination of all four axes [S11]; both sides equally [S35] |
| B4 | Spot landing | 1 m circle outdoors, 50 cm mat indoors | 5 out of 5 inside the target; in acro, disarm 20–30 cm above grass | Landing is often overlooked [S11][S12]; disarm height [S35] |

**Phase C – Acro precision** (whoop or sub-250 g quad)

| ID | Drill | Set-up | Pass criteria (proposal) | Why / basis |
|---|---|---|---|---|
| C1 | Orbit | A pole or tree; constant radius and height | 2 full orbits each way with the object kept in the middle third of the frame (checked on DVR) | Circling a pole while keeping it centred [S11]; the core scenic shot |
| C2 | Sharp turn and brake | Marker or pole | 5 out of 5 fast 180° turns with less than 1 m height loss | Sharp turns as braking and crash avoidance [S11] |
| C3 | Gates and laps | 70 cm PVC gate or 483 mm whoop gate; 1.5 m gate for bigger quads | 10 passes in a row; then 3 consecutive clean laps of a 4–5-gate course with lap times within about 10% of each other | Gates [S11][S17]; 3-lap consistency [S42]; "5 or 10 laps within a similar time" [S17] |
| C4 | Acro hover | 1 m box, eye height | 20 s inside the box, 3 times | The hardest early acro skill [S49]; practise once forward flight is solid [S19] |
| C5 | Low pass | Open, empty grass; straight 20–30 m line | 3 passes at a steady 1 m (later 0.5 m), no contact, then climb out | Flying close to objects and smooth flying [S28] |
| C6 | Flow | Any open area | 60 s of continuous flight with no jerky corrections, judged on DVR by you and one other viewer | "Clean lines" and flow [S11]; smooth cinematic flying [S28] |

**Phase D – Emergencies and recovery** (from the first real flights onwards)

| ID | Drill | Set-up | Pass criteria (proposal) | Why / basis |
|---|---|---|---|---|
| D1 | Disarm reflex | Logbook | In your next 10 real crashes, you disarmed before or at impact every time | Disarm when a crash is unavoidable [S35]; simulator habit [S12] |
| D2 | Turtle mode | Flat ground; DShot and accelerometer set up | 5 out of 5 flips upright without a motor stall; you know not to try it with props tangled in grass | Works best on flat surfaces; stalled motors risk damage [S20] |
| D3 | Video-loss decision | Open grass, low height, spotter | The spotter calls "VIDEO, TIGHT" or "VIDEO, OPEN" at random; you perform the matching response: disarm (from no more than 1 m over grass), or switch to Angle, climb, hover and land. 5 correct responses out of 5 | Disarm versus punch-out rules [S15]; Angle and climb when sight is lost [S40] |
| D4 | Goggles-off recovery by eye | Open grass, quad 10–20 m away at 3–5 m height, Angle mode | On the call, lift off the goggles, find the quad (the spotter points) within about 10 s, and land it by line of sight within 5 m of the target; 5 out of 5 | Abandon FPV and fly VLOS when a problem is not a brief glitch [S38][S39]; LOS skills for video loss [S11] |
| D5 | Disorientation recovery | Simulator first, then open field | 5 out of 5: level, stop, climb if open, slow yaw to a pre-chosen landmark, return; if not resolved in about 10 s, controlled descent or disarm over clear ground (Rescue switch only after F1) | [S40][S27][S26][S23] |
| D6 | Battery discipline | Timer and voltage warning set | 10 packs in a row landed at or before the timer or voltage call | Land before the battery is critically low [S14][S21][S22] |

**Phase E – Bigger quad outdoors** (3–5-inch; open field with buffers)

| ID | Drill | Set-up | Pass criteria (proposal) | Why / basis |
|---|---|---|---|---|
| E0 | Repeat B1–C6 at scale | Distances doubled or tripled; figure-8 poles 20–30 m apart | Same criteria as on the whoop | Same skills, more energy (§4.6); AMA buffers [S38] |
| E1 | Wind circuits | Light wind; square with upwind and downwind legs | 3 laps each way; note the voltage drop or mAh used on upwind legs | Headwind eats battery on the way back [S27] |
| E2 | Height calls | Spotter estimates heights | You hold a chosen band for a whole pack, well below the legal ceiling (and below 200 ft in the 8–12 km airport band) | Spotter altitude calls [S33]; height limits [S1][S7] |
| E3 | Open-field punch-out | Simulator first, then a large empty field | 5 punch-outs with a controlled return to level flight and a gentle descent | When a punch-out is acceptable [S15] |

**Phase F – GPS and scenic preparation**

| ID | Drill | Set-up | Pass criteria (proposal) | Why / basis |
|---|---|---|---|---|
| F1 | GPS Rescue proof | Home fix with at least 8 satellites; soft grass; switch-initiated failsafe | Bench check with props off; then 5 successful switch-initiated rescues in a row, first close in, then at 50–100 m; heading correct within about 10 s; then a link-loss test by disabling the receiver module, not by switching the radio off | [S25][S26] |
| F2 | Battery-range test | Known out-and-back distance | You know the percentage of battery used per out-and-back in calm air and in wind, and you have a written turn-back rule | "If flying 1 km out and back uses less than 50% ... you might be able to reach 2 km max" [S27] |
| F3 | Scenic rehearsal | Local field with a similar line; camera, or a dummy of the same weight | 3 smooth takes of the planned line, battery margin kept, scouting plan written | Scout and plan; practise with a GoPro dummy [S28]; walk the area [S40] |

### 4.2 Readiness gates

| Gate | Step up | Objective criteria (proposal) | Safety reasoning |
|---|---|---|---|
| G0 | Simulator → first real flight | The readiness test in dossier `simulators` §3.7 (three 3-minute flights in a row without a crash, on the same set-up as the real quad); drill 0.1 | Simulator hours do not convert one-to-one [S12]; habits do carry over |
| G1 | First real LOS flights → first FPV flights | A1–A3 passed, including A2 in all four orientations (A4 may continue alongside Phase B); 0.2 done; helper or spotter present; large space | US clubs require novices to fly without goggles first [S38]; LOS is the fallback when video fails [S11][S13] |
| G2 | Large space → small room, or indoors → outdoors | B1–B4, D1 and D2 passed. Outdoors: all five legal layers (§3.6) and calm air for a whoop (we propose no more than a light breeze of about 3 m/s) | Indoor flying is harder than it looks [S34]; 65 mm whoops handle wind poorly [S18] |
| G3 | Whoop → bigger quad (3–5-inch) | All of Phases C and D on the whoop; the same drills on a bigger-quad model in the simulator; failsafe proved on the new quad; a field large enough for the AMA buffers. Above 250 g, the legal changes are understood | Energy grows hundreds to thousands of times (§4.6); 5-inch is outdoor-only [S13]; buffers [S38]; Rules 3(1)(n), 13 and 44 [S1] |
| G4 | Adding GPS | F1 passed; arm only after a home fix; no compass unless verified | An untested Rescue can fly the wrong way or fail in headwinds [S26]; arming before a fix disables Rescue [S25] |
| G5 | Local field → scenic site | Phases E and F2–F3 passed on that exact quad; at least 20 packs on it in similar wind (proposal); locating aids fitted (beeper, self-powered buzzer, GPS coordinates on the OSD, DVR always on); full legal checks for the site | The farther you fly, the more you depend on recovery aids [S23][S27] |
| G6 | First mountain trip | G5 plus: a line-of-sight plan (never behind a ridge), enough battery to climb back after descending, a headwind margin on the return, a cold-weather battery plan; altitude effects understood (`flying-environment-india`); technique in `mountain-and-long-range-flying` | Mountain dives need extra power to climb back; keep line of sight [S27]; headwinds can defeat Rescue [S26]; cold increases sag [S32] |
| DJI | Normal → Sport → Manual | G0–G3 equivalents passed in the simulator and in Normal mode; throttle stick set not to re-centre; open, sparsely populated site | DJI's own conditions for Manual mode [S47] |
| L | Every outdoor step | Registration, zone, local orders, protected places, landowner (§3.6) | Rules 14, 21 and 22 [S1]; registration suspended [S3]; orders [S8] |

### 4.3 The first 30 flights (a whoop, or a sub-250 g quad in a large space)

Flight numbers are a guide. Repeat a block until its passes are met; never skip ahead to keep to the count.

| Flights | Where | Mode | Drills | Must pass before the next block | Notes |
|---|---|---|---|---|---|
| 1–5 | Largest calm space available: a hall, or open grass at dawn | LOS, Angle | A1–A4; D2 on the ground | A1–A3, with A2 in all four orientations (gate G1) | Helper or spotter present; 3–5 packs per session; simulator between sessions |
| 6–12 | Same | FPV, Angle; camera 10–15°; throttle limit | B1, B2; start the D1 log | B1 | Spotter outdoors; DVR on |
| 13–20 | Same; add a home room only after the §4.10 audit and the §3.5 legal note | FPV, Acro Trainer, then acro | B3, B4, C1; D3, D6 | B2, B3 | Angle switch as the bailout [S35] |
| 21–30 | Open ground, plus a gate course | Acro | C2, C3, C5, C6 (C4 attempts); D4, D5 | B4, C1, D4 | After flight 30: review the DVR and the log against Phases B–D |

### 4.4 Simulator versus real flying

| Factor | In the simulator | In real flying | What to do | Sources |
|---|---|---|---|---|
| Mass and momentum | Varies by simulator; some feel floaty, some heavy | Real inertia; whoops like high motor speed | Match the craft class; expect a dip at first | `simulators` §3.8; [S49] |
| Wind and gusts | Usually absent | Real; 65 mm whoops struggle; fans and ACs indoors | Calm days first; wind drills later (E1) | [S12][S18] |
| Ground effect and prop wash | Simplified | Unstable near the ground and when descending into your own wash | Lift to about 1 m at once; descend while moving | [S11] |
| Battery sag | Often idealised | Power fades; 1S packs and cold packs sag more | Timer plus voltage warnings | [S21][S32] |
| Video | Clean | Break-up, Wi-Fi interference, sudden digital loss | Channel plan; disarm or punch-out rule | [S29][S27][S15] |
| Depth perception | Poor (flat screen) | Real stereo vision for LOS | Learn LOS for real (Phase A) | [S12] |
| Consequences | Reset button | Walking, repairs, legal exposure | Disarm habit; turtle mode | [S12][S20] |
| Nerves and onlookers | None | Fear of damage or of being watched | First flights unobserved; spotter | [S12][S36] |
| Body and environment | Comfortable | Heat, glare, sweat, fatigue | Short sessions; shade; dawn in summer | [S10] |

### 4.5 Turn diameter against speed (derived)

Level coordinated turn: vertical thrust balances weight (T cos θ = mg) and horizontal thrust supplies the centripetal force (T sin θ = mv²/r). So r = v²/(g·tan θ) and diameter d = 2r, with g = 9.81 m/s². The formula ignores drag and gusts; real turns need margins.

| Speed (m/s) | Typical use | d at 30° bank (m) | d at 45° bank (m) | d at 60° bank (m) |
|---|---|---|---|---|
| 1.5 | Whoop, slow indoor | 0.8 | 0.5 | 0.3 |
| 2 | Whoop, walking pace | 1.4 | 0.8 | 0.5 |
| 3 | Whoop, brisk | 3.2 | 1.8 | 1.1 |
| 4 | Whoop outdoors | 5.6 | 3.3 | 1.9 |
| 5 | Whoop or micro outdoors | 8.8 | 5.1 | 2.9 |
| 10 | 3–5-inch cruising | 35 | 20 | 12 |
| 15 | 5-inch | 79 | 46 | 26 |
| 20 | Fast 5-inch | 141 | 82 | 47 |

### 4.6 Impact energy (derived; speeds are illustrative assumptions)

| Craft | Mass | Speed | Kinetic energy ½mv² | Basis for mass |
|---|---|---|---|---|
| Air65 II Freestyle + 320 mAh | 26.0 g | 3 m/s | 0.12 J | [S44][S46] |
| Same | 26.0 g | 5 m/s | 0.33 J | [S44][S46] |
| Air75 II Freestyle + 480 mAh | 33.9 g | 10 m/s | 1.7 J | [S45][S46] |
| Sub-250 g 3.5-inch | 249 g | 20 m/s | 50 J | Upper nano limit [S1] |
| DJI Avata 2 at its Manual-mode maximum | 377 g | 27 m/s | 137 J | [S48] |
| 5-inch freestyle | 650 g | 30 m/s | 290 J | 600–800 g range [S13] |

### 4.7 Practice spots: legal and practical status (as of 15 Nov 2026)

Every real-flight row is also subject to the registration problem in §3.5: no new hobby drone without a type certificate can currently be registered [S3], and Rule 14 has no indoor exemption [S1].

| Spot | Legal layers beyond registration | Practical notes | Best for | Verdict |
|---|---|---|---|---|
| Simulator | None | Any time, any weather | Every drill's rehearsal; Phase D emergencies | The weekly core |
| Your own home (indoors) | Indoor status unsettled (§3.5); city orders worded for all "flying activities" (Mumbai [S8]); family consent | Fans, flames, glass, pets: §4.10 audit | A1–A2, B1–B4 slowly, C3 gates, D2 | Legally unsettled; safe only after the audit |
| Indoor hall, court or basement | As for home, plus the manager's written permission | More room; onlookers in safety glasses [S39] | B–C drills, gate courses | Best indoor option where a manager agrees |
| Apartment terrace | Zone (often red or yellow in metros); society permission (common area); neighbours' privacy [S5]; local orders | Low parapets, tanks, antennas, gusts, kites [S27]; pilot seated | A and B drills with a nano whoop | Only with green zone, registration and written society permission |
| Society compound or lawn | As for terrace | Children, residents, cars | Rarely | Generally unsuitable |
| Own independent house: garden or roof | Owner or occupier (tenants check the lease); zone; neighbours' privacy | Space varies | Whoop drills | Workable when every layer is clear |
| College or school ground | Institution's written permission; zone; Rule 42 covers institutional R&D only [S1] | Book early mornings; no players | B–E drills | Good |
| Public park or municipal ground | Civic rules (not researched); zone; city orders | Crowds | — | Avoid for training |
| Farmland | Owner and cultivator permission (`india-insurance-liability-privacy`); zone | Livestock, crops, power lines, onlookers [S40] | E–F drills | Best outdoor option |
| Beach | Port and naval zones; city orders [S8]; protected nesting beaches; crowds [S38] | Wind, salt, sand (`flying-environment-india`) | — | Poor training site |
| Organised club or event field | Organiser's arrangements | Supervision, gates, other pilots | All | Best where it exists (`india-fpv-community-and-getting-help`) |

### 4.8 City types at a glance

See the table in §3.7. The key numbers come from `india-airspace-map-zones` (K27–K28, its own computation from official map data) and the airport-zone radii from DigitalSky [S7].

### 4.9 Seasonal practice calendar (practice content; weather facts from `flying-environment-india`, [S9] and [S10])

| Period | North Indian plains | Peninsula and coasts | Practice focus |
|---|---|---|---|
| June–September (monsoon: Kerala ≈1 June, whole country ≈8 July [S9]) | Monsoon; dry breaks on a 14–15-day rhythm [S9] | Monsoon; the west coast is very wet | Simulator curriculum; bench set-up (0.2, turtle mode, warnings); builds and repairs; DVR review; indoor drills subject to §3.5; dry-break outdoor sessions |
| October–November (withdrawal ≈15 October [S9]) | Post-monsoon; good mornings | North-east monsoon rain and cyclone season in parts of the east coast (`flying-environment-india`) | Outdoor blocks B–E where dry; first-30-flights season in the north |
| December–January | Fog and smog mornings (`flying-environment-india`) | Mostly dry and pleasant | North: late-morning sessions, simulator on foggy days. South: main outdoor season, gates E–F |
| February–March | Best outdoor window | Good, warming | Gates G3–G5; scenic rehearsals (F3) |
| April–June (heat: March–June, peak May [S10]) | Heat waves; pre-monsoon storms and dust (`flying-environment-india`) | Hot and humid | Dawn sessions only; avoid 12:00–15:00 [S10]; shade for gear; simulator at midday |
| May–September in Ladakh (`flying-environment-india`) | — | — | The usual window for a first high-mountain trip (gate G6) |

### 4.10 Indoor hazard checklist for Indian homes (room audit)

| Hazard | Why it matters | Rule (proposal unless cited) |
|---|---|---|
| Ceiling and exhaust fans | Blade strike; downdraft pushes a 26 g whoop off line | Off and fully stopped before arming |
| ACs, pedestal fans, desert coolers | Drafts | Off; doors and windows closed |
| Open flames (diyas, incense, gas stove, mosquito coils) | A crash near a flame adds a LiPo to a fire risk | No flying in the kitchen or puja area; flames out |
| Pets (dogs, cats, birds, aquariums) | Chasing, bites, injury from props | Pets out of the room [S39] |
| Children, elders, onlookers | Eye injury risk from props | Out of the room, or seated behind the pilot with glasses [S39]; never fly close to or above people [S13] |
| Glass (windows, crockery cabinets, mirrors, TVs, glass tables, chandeliers) | Breakage | Clear or cover; fly away from them |
| Open windows and balconies | An escape outdoors creates an outdoor flight under every outdoor rule | Close them |
| Curtains, mosquito nets, washing lines, plants | Prop snags | Tie back or remove |
| Hard marble or tile floors | Broken frames and props | Put down a landing mat |
| Cables, chargers, inverter wiring | Trips for a goggled pilot; shorts | Pilot seated; keep the charging station out of the room (`charging-and-lipo-safety-india`) |
| Wi-Fi router | Analog video interference [S29] | Move away; use only channels inside 5725–5875 MHz (`india-wireless-wpc`) |
| Doors | People walk into the flight path | Close; a helper guards the door |
| Fire plan | LiPo damage after crashes | Fire-safe bag or tin and sand nearby; watch a damaged pack for 30 min in a safe place [S37] |

### 4.11 Permission scripts (templates to adapt)

**Family (a five-minute conversation, then a note on the fridge).**
- *What:* "a palm-sized practice drone of about 26 g with guarded propellers."
- *Where and when:* "only in [room], [days], between [times], never during meals, puja or sleep."
- *Safety:* "fans and AC off, doors and windows closed, pets out, nobody in the room except my helper, glasses for anyone watching."
- *Fire:* "batteries charged only in [place], never unattended, with a fire-safe bag and sand ready."
- *Stop rule:* "if anyone says stop, I land immediately."

**Neighbours (a short message or note).** "Namaste. I'm learning to fly a very small practice drone (about the size of my palm). I fly it [indoors / on our terrace, only with the society's permission] on [days and times]. The camera is there for steering. I keep it pointed away from homes, my practice recordings are only for my own review, and I delete anything that shows someone's home. If the noise or anything else bothers you, please call me on [number] and I'll stop. You're welcome to watch a session."

**Housing society or RWA (a written request to the managing committee).**
> Subject: Request to practise flying a small practice drone on the terrace
>
> I am a resident of flat [__]. I am learning to fly a very small practice drone: about 26 g, with its propellers fully guarded, which puts it in the nano class (250 g or less) under the Drone Rules, 2021. I request permission to practise on the terrace on [days] between [times], for up to 45 minutes.
>
> I will fly only if: (1) my drone is registered as the Drone Rules require; (2) the official DigitalSky airspace map shows the terrace as a green zone on that day; and (3) no local order bans flying.
>
> While flying I will: stay seated, away from the edges, with a helper who keeps the terrace clear; fly only when no other resident is on the terrace; keep away from water tanks, antennas, solar panels and kite strings; keep the camera pointed away from homes, balconies and people, use practice recordings only for my own review and delete any that show residents; never charge batteries on the terrace; and stop at once if any resident or the committee asks.
>
> I am happy to demonstrate the drone to the committee first. Contact: [__].

## 5. India-specific notes

- **Registration blocks lawful real-world practice for most new learners.** Rule 14 requires a UIN for every drone, with no nano or indoor exemption [S1]. DGCA suspended registration of drones without a type certificate on or about 19 November 2025 (the notice is undated; that is its file date), and the banner was still live on 27 November 2026 [S3]. Until that changes, the simulator rungs of the ladder are the only ones a new learner can climb with no legal question. When registration reopens, the ladder is ready. Watch `india-registration-uin-egca` and `india-drone-law-watch`.
- **Cities push outdoor practice outwards.** In seven of eight big cities measured, most land within 10 km of the centre is red, and the nearest fully green land is 3–19 km out (`india-airspace-map-zones`). Mumbai's police currently ban drone flying across the whole city [S8]. Temporary red zones can appear for up to 96 hours [S1][S7].
- **Dense housing makes privacy the main social risk** on terraces and in compounds. DGCA asks pilots not to film individuals or private property without consent [S5].
- **Climate shapes the year.** Monsoon months are for the simulator, builds and indoor skills [S9]. Summer flying happens at dawn, never 12:00–15:00 [S10]. Northern winter mornings bring fog (`flying-environment-india`).
- **Indian homes have their own hazards:** ceiling fans, desert coolers, puja flames and marble floors (§4.10).
- **Radio law differs.** A common foreign tip, using Raceband R7 or R8 indoors to dodge Wi-Fi [S29], puts video outside India's licence-free 5.8 GHz band (`india-wireless-wpc`).
- **Rule 42 is not a student loophole.** It exempts a recognised institution's own R&D flights in a green zone on its premises, not personal hobby practice on campus [S1].

## 6. Misconceptions & beginner pitfalls

- **Myth:** "Indoors, a nano drone needs nothing." **Reality:** The Drone Rules apply to any drone operated "in or over India", the UIN rule has no indoor exemption, and the old "enclosed premises" exemption disappeared with the 2021 Rules [S1][S4]. Indoor legality is unsettled; it is not clearly lawful.
- **Myth:** "Ten simulator hours and I'm ready for a 5-inch." **Reality:** Real flying adds wind, latency, video glitches and nerves [S12]. Unmanned Tech starts the first real packs on a ducted whoop [S35], and Oscar Liang recommends a whoop first for city dwellers [S13].
- **Myth:** "Start in your living room." **Reality:** "Flying indoors is way more difficult than it seems!" [S34]. Start in the biggest, emptiest space you can find [S35][S36].
- **Myth:** "Always master the hover first." **Reality:** That is true in Angle mode and line of sight [S11][S36]. In acro through goggles, fly forward first; a precise hover comes later [S49][S33].
- **Myth:** "Line-of-sight flying is obsolete." **Reality:** It is your fallback when video fails [S11][S13], and US clubs require it of novices [S38].
- **Myth:** "If video drops, punch out." **Reality:** Over people or in tight spaces, and as a beginner, disarm [S15].
- **Myth:** "GPS Rescue will save me." **Reality:** Only after many tests. It can fly the wrong way while its heading settles, and strong headwinds can defeat it [S26].
- **Myth:** "Land when it feels weak." **Reality:** Land by timer and voltage. Sag on 1S packs fools you [S21].
- **Myth:** "It's my terrace, so I decide." **Reality:** In most apartment buildings it is a common area that the society controls (`india-insurance-liability-privacy`), and the airspace rules still apply [S1].
- **Myth:** "Green on the map means go." **Reality:** Registration, local orders, protected places and the landowner come too [S1][S8][S5].
- **Myth:** "Whoops are harmless." **Reality:** Ducts reduce injuries, but clubs still ask onlookers to wear safety glasses indoors [S39]. Keep a safe distance from people and animals [S5][S13].
- **Myth:** "More power makes learning easier." **Reality:** A throttle limit gives you time to react; raise it as you improve [S30][S17].

## 7. Uncertainty, disagreements, fast-changing items

- **Pass thresholds are proposals.** No official numeric standard was found (K2). Teachers and reviewers should test them with real learners.
- **Indoor legality** is unsettled: there is no exemption in the text, DGCA is silent, and city orders are broadly worded (§3.5).
- **Whether city orders reach private homes** (for example Mumbai's ban on "flying activities of drone") is untested [S8].
- **Expert disagreements.**
  - Is LOS needed? Oscar Liang says it is optional but valuable [S13]; AMA requires it of novices [S38].
  - Whoop first or 5-inch first? Oscar Liang "highly recommend[s]" a 5-inch to serious learners who have large open spaces, and a tiny whoop to city dwellers [S13]; Unmanned Tech puts the first real packs on a ducted 1S whoop [S35]. Indian city learners have little open space, so this dossier's ladder starts on a whoop.
  - Should whoops fly near pets? Oscar Liang says whoops are "safe around ... pets" [S13]; AMA says no pets in the room [S39].
  - Should beginners use throttle expo? Oscar Liang suggests some for indoor whoops [S18] but does not recommend it for beginners in his throttle-scaling guide [S30].
  - Angle or acro first? That question belongs to `rates-stick-modes-angle-vs-acro`.
- **Old club documents.** AMA's indoor FPV document dates from 2014 [S39] and Oscar Liang's drill article from 2020 [S11]. They are used for practices that newer sources corroborate.
- **An official summary that oversimplifies.** DGCA's public SOP table lists type certification, RPC and insurance as requirements for all drones [S5], although Rules 13, 36 and 44 exempt nano drones [S1]. Rely on the Rules.
- **Fast-changing items:** DGCA's registration suspension [S3]; the draft Civil Drone Bill (`india-drone-law-watch`); Betaflight's GPS Rescue behaviour, which changed in 2025.12 and 2026.6 (`gps-failsafe-recovery`); city orders, which are renewed roughly monthly in Mumbai (`india-police-orders-and-security-areas`).
- **Research limitation.** The shared web-search budget for this session was exhausted before this dossier began. Every source was reached by direct visits to known sites, site maps, links inside opened pages, or URLs already documented in project dossiers. Sources that would need open-web discovery are listed in §10.

## 8. Teaching hooks

- **The driving-licence analogy.** Simulator = theory test; Phase A = the empty car park; Phases B–C = quiet roads; Phase D = the emergency stop; gates G3–G6 = highway, night and mountain driving. Each gate is a "test day".
- **Skill passport (interactive).** Printable drill cards from §4.1, with a checklist that stores progress in the browser (localStorage, per viewer) and unlocks the next gate. Each card shows its "simulator twin".
- **Turn-diameter widget.** Sliders for speed (1–20 m/s) and bank angle (20–60°) give d = 2v²/(9.81·tan θ). Overlay the learner's own room width and a cricket field. The lesson: space grows with the square of speed.
- **Impact-energy widget.** Pick a craft (26 g whoop to 650 g 5-inch) and a speed; it computes ½mv² and compares the result with familiar objects. The lesson: why whoop first, and why buffers grow.
- **Battery widget.** A sag curve for 1S and 4S packs, showing why voltage under load lies and why the timer and voltage warning matter [S21].
- **"Lost video? Lost orientation?" decision card.** A flowchart from §3.3 [S15][S40][S26], rehearsed with the spotter's "VIDEO, TIGHT" and "VIDEO, OPEN" calls (drill D3).
- **Practice-spot finder.** Three questions in order: is it legal (five layers), is it safe (room audit or field check), and does the owner agree? Each answer links to the owning dossier.
- **Room audit.** An interactive version of §4.10. Tick each item and the "ready to arm" light turns green.
- **Permission letter generator.** Fill in name, days and times, and output English, Hindi or another regional language from §4.11. It always includes the legal conditions.
- **Seasonal wheel.** Months around a circle, coloured by region, with practice focus labels (§4.9).
- **DVR "middle third" overlay.** A transparent grid for judging orbit quality (drill C1).

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Learn How to Fly FPV Drones – Tips and Practice — Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors/ | article | 2020-05 (site map 2023-04) | beginner | GOOD | The classic drill ladder: LOS basics, then eight FPV exercises with goals | No pass criteria; no gates; no India context; dated in places |
| R2 | The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang | https://oscarliang.com/fpv-simulator/ | article | 2026-08 | beginner | EXCELLENT | "What to practise in simulators" and "Is IRL flying harder" sections | Prices are US; simulator choice belongs to dossier `simulators` |
| R3 | Pro Tip: When I Lose Video Signal, Should I Disarm or Punch Out? — Oscar Liang | https://oscarliang.com/lose-video-disarm-punch-out/ | article | 2025-07 | beginner | EXCELLENT | A clear decision rule for the scariest moment | Assumes some experience; no drill to practise it |
| R4 | Build an FPV Track at Home Using PVC Pipes — Oscar Liang | https://oscarliang.com/tiny-whoop-racing-gates/ | article | 2026-10 | beginner–intermediate | GOOD | Indoor gate course, timing, consistency target, 50% throttle trick | UK parts and links; racing framing |
| R5 | Preparing for FPV Drone Session: Checklist — Oscar Liang | https://oscarliang.com/fpv-drone-pre-flight-checklist/ | article | 2024-04 | beginner | GOOD | Before-and-after session routine, storage voltage | No legal or site checks for India |
| R6 | How to Setup Betaflight Turtle Mode — Oscar Liang | https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/ | tutorial | 2026-03 | beginner | GOOD | Setting up and using flip-over-after-crash (Betaflight 2025.12) | Setup-heavy |
| R7 | GPS Rescue — Betaflight documentation | https://betaflight.com/docs/wiki/guides/current/GPS-Rescue | official docs | current (2025.12 era) | intermediate | EXCELLENT | The authoritative testing procedure and failure modes | Technical; pair with R8 and dossier `gps-failsafe-recovery` |
| R8 | How to Setup GPS Rescue in Betaflight — Oscar Liang | https://oscarliang.com/setup-gps-rescue-mode-betaflight/ | tutorial | 2025-04 | intermediate | GOOD | A field-test walkthrough (8+ satellites, 50–100 m, switch test) | Predates Betaflight 2025.12 and 2026.6 changes |
| R9 | A Guide to Long Range FPV Drone Flying — Oscar Liang | https://oscarliang.com/long-range-fpv-flying-mini-quad/ | article | 2025-07 | intermediate | GOOD | "Not your first drone", baby steps, battery and headwind planning | Long-range focus; legality varies by country |
| R10 | Acro Mode Feels Wrong Until This One Habit Clicks — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-fly-fpv-drone-acro-mode-beginner-method | article | 2026-05 | beginner | GOOD | Drill order, the "repeat without reset" rule, landing technique | Retailer page with product links; UK |
| R11 | FPV Simulator Guide: Practice Before You Fly — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-simulator-guide-practice-before-you-fly | article | 2026-03 | beginner | GOOD | Simulator week plan and readiness signs | Retailer page; no numeric pass tests |
| R12 | FPV Shopping List – Micro Whoop — Joshua Bardwell | https://www.fpvknowitall.com/fpv-shopping-list-micro-whoop/ | buyer's guide | 2026-11 | beginner | GOOD | Choosing a first whoop; the indoor-difficulty warning | A shopping list, not a training guide; US links |
| R13 | AMA Document 550: FPV operations — Academy of Model Aeronautics | https://www.modelaircraft.org/system/files/documents/550.pdf | club rule | 2021-03 | beginner | GOOD | Spotter and hand-over protocol; LOS-first rule; separation distances | US club rules; not Indian law |
| R14 | AMA Document 551: indoor FPV — Academy of Model Aeronautics | https://www.modelaircraft.org/sites/default/files/FPVIndoor.pdf | club rule | 2014 | beginner | GOOD (old but sound) | Indoor rules: pets, onlookers, safety glasses, slow speeds | 2014; US; short |
| R15 | FPV Freedom Coalition Safety Guidelines | https://fpvfc.org/safety-guidelines | club guideline | 2023-05 | beginner | GOOD | Site scouting, an emergency list, lost-sight procedure | US regulatory framing |
| R16 | SOP for public sensitization on safe and legal use of drones — DGCA | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/SOP%20for%20legal%20operation%20of%20drone.pdf | official guidance | 2026-01 | beginner | GOOD (with caveat) | India's official do's and don'ts: zones, distance, privacy, common violations | Oversimplifies nano exemptions; no practice advice |
| R17 | Universal Time Trial — MultiGP | https://www.multigp.com/universal-time-trial-utt/ | league resource | 2026-11 | intermediate | GOOD | Standard tracks and the 1-lap/3-lap consistency metric | Racing-oriented; needs chapter events to submit times |

**Is existing material good enough?** Partly. For individual techniques, existing material is good and should be linked: Oscar Liang's drill ladder (R1), video-loss rule (R3), home gate track (R4), turtle mode (R6), Betaflight's GPS Rescue testing (R7), and the US club spotter rules (R13–R15). But no existing source gives what this topic needs most: a coherent ladder with measurable pass criteria and readiness gates aimed at scenic flying, a first-30-flights protocol, the Indian legal reality of practice spots (registration suspension, airport zones, city orders), a practice-spot guide by type of Indian city, an Indian seasonal plan, an Indian-home hazard audit, or permission scripts for family, neighbours and RWAs. **Conclusion: both. Build** the ladder, gates, protocol, spot guide, seasonal plan, room audit and scripts, and **link** to the specific technique articles listed above.

## 10. Open questions

1. Does DGCA treat flying a nano drone inside a private home as an "operation" that needs a UIN? No clarification, FAQ or enforcement case was found (§3.5).
2. Do broadly worded city orders, such as Mumbai's ban on "flying activities of drone", apply inside private homes and halls? Untested [S8].
3. What is the Tier A legal basis for a housing society's control of terraces (RERA's definition of common areas, state apartment-ownership laws, model bye-laws)? Not opened in this session; also open in `india-insurance-liability-privacy`.
4. Do Indian indoor sports venues (badminton halls, futsal and box-cricket cages) rent space to drone hobbyists, and on what terms? Not verified; open-web search was unavailable.
5. Are there Indian club fields or RPTO training grounds where hobbyists may practise lawfully? Not researched; belongs partly to `india-fpv-community-and-getting-help`.
6. How strongly do ceiling-fan downdrafts and AC drafts affect a 25–35 g whoop? No measurements found; the guidance in §4.10 is precautionary.
7. Are there published wind limits for 65 mm and 75 mm whoops? None were found. The "light breeze of about 3 m/s" in gate G2 is a proposal. For comparison, DJI rates the 377 g Avata 2 at 10.7 m/s (Level 5) [S48].
8. What do injury data say about ducted whoop propellers and eyes? Not found; open-web search was unavailable. AMA's safety-glasses recommendation [S39] is the only source used.
9. Kite-season hazards (strings, festival dates) for terrace flying in Indian cities were not sourced beyond Oscar Liang's general mention of kites as obstacles [S27].
10. The pass thresholds in §4.1 have not been validated with learners; whether they are too hard or too easy is unknown.

## 11. Sources

[S1] Drone Rules, 2021 (G.S.R. 589(E)) — Ministry of Civil Aviation, Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 2(1)(c) applies to drones "being operated for the time being, in or over India"; 3(1)(b) accident; 3(1)(l) zones defined as airspace "above the land areas or territorial waters"; 3(1)(n) model RPAS "operated within visual line of sight"; Rule 5 classes; 13; 14(1); 21; 22; 24 (temporary red zone up to 96 h); 26; 30; 36; 42; 44; 49(2)–(4); 50; the words indoor, enclosed and building do not occur (text search).

[S2] Drone (Amendment) Rules, 2022 (G.S.R. 108(E)) — Ministry of Civil Aviation (copy of the Gazette) — https://www.civilaviation.gov.in/sites/default/files/2025-11/drone-amendment-rules-2022-dated-11-feb-2022.pdf
     Published/updated: 2022-02-11 (file 2025-12-01) · Accessed: 2026-11-15 · Tier: A
     Supports: substitutes the Remote Pilot Certificate definition and the Rule 16 deadline; adds no indoor provision (search of the English text).

[S3] Registration of Non-Type Certified (non-TC) UAS — Directorate General of Civil Aviation — https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Registration%20of%20Non-Type%20Certified%20UAS.pdf
     Published/updated: undated; server file 2025-11-19 · Accessed: 2026-11-15 · Tier: A
     Supports: "Registration of Non-Type Certified (non-TC) UAS has been temporarily suspended until further notice"; email route only for locally manufactured nano or model drones, with organisation-style documents.

[S4] DGCA RPAS Guidance Manual (Revision 3) — Directorate General of Civil Aviation — https://public-prd-dgca.s3.ap-south-1.amazonaws.com/InventoryList/headerblock/drones/DGCA%20RPAS%20Guidance%20Manual.pdf
     Published/updated: 2020-12 (file 2021-01-06) · Accessed: 2026-11-15 · Tier: A (historical)
     Supports: "Except Nano (flying up to 50ft. in uncontrolled / enclosed premises) ... are required to obtain UIN."

[S5] Standard Operating Procedure (SOP) for public sensitization on Safe and Legal Use of Drones — Directorate General of Civil Aviation — https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/SOP%20for%20legal%20operation%20of%20drone.pdf
     Published/updated: undated; server file 2026-01-22 · Accessed: 2026-11-15 · Tier: A
     Supports: check zones before flying; "Maintain a safe distance from people, buildings, vehicles, and animals"; "Respect privacy, do not capture images or videos of individuals or private property without consent"; avoid bad weather; common violations include "Use of non-type certified or unregistered drones"; a simplified requirements table.

[S6] Ministry of Civil Aviation releases India's airspace map for drone operations — Press Information Bureau — https://www.pib.gov.in/PressReleasePage.aspx?PRID=1757850
     Published/updated: 2021-09-24 · Accessed: 2026-11-15 · Tier: A
     Supports: green up to 400 ft, and up to 200 ft at 8–12 km from an operational airport; yellow "above ground in the area located between 5-8 km"; check the latest map before flying.

[S7] DigitalSky — Frequently Asked Questions — Airports Authority of India — https://digitalsky.aai.aero/faq
     Published/updated: page "Last Updated 11-11-2026" · Accessed: 2026-11-15 (rendered headlessly, answers expanded) · Tier: A
     Supports: "Airport Red Zone: Within a 5 km radius of the airport"; yellow 5–8 km; 8–12 km "flight restriction of up to 200 ft"; a temporary red zone lasts at most 96 hours.

[S8] Order under section 163 BNSS, ref. CP/XI(6)/163/(11)/2026 — Commissioner of Police, Greater Mumbai (DCP Operations) — https://mumbaipolice.gov.in/files/PressRelease/4080.pdf
     Published/updated: 2026-11-05 · Accessed: 2026-11-15 · Tier: A
     Supports: "no flying activities of drone ... shall be allowed in the jurisdiction of Brihanmumbai Police Commissionerate" from 14/11/2026 to 13/12/2026, except police aerial surveillance or written permission of the DCP (Operations); punishable under BNS s.223.

[S9] FAQ on Monsoon — India Meteorological Department (Climate Research & Services, Pune) — https://imdpune.gov.in/faq_monsoon.php
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: onset over Kerala around 1 June; covers the entire country around 8 July; withdrawn from the entire country around 15 October; quasi-biweekly 14–15-day oscillation; recent shift to "more frequent dry spells and more intense wet spells".

[S10] Heat Wave FAQ — India Meteorological Department — https://mausam.imd.gov.in/responsive/faq.php (pages heatwavefaq-1.jpg to heatwavefaq-10.jpg, read by OCR)
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: heat waves mainly March–June, peak in May; above 45 °C mainly Rajasthan and Vidarbha; "Avoid going out in the sun, especially between 12.00 noon and 3.00 p.m."; schedule strenuous jobs in cooler times; more rest breaks.

[S11] Learn How to Fly FPV Drones – Tips and Practice — Oscar Liang — https://oscarliang.com/learn-flying-fpv-multirotors/
     Published/updated: 2020-05-23 (edit history 2015–2020; site-map date 2023-04-12) · Accessed: 2026-11-15 · Tier: B (reader comments Tier C)
     Supports: LOS exercises (lift to about 1 m because of "ground effect/prop wash"; hover; landing; pitch and roll; yaw circles and figure-8); FPV exercises 1–8 (20 m out-and-back at 1–2 m; 50 × 50 m square; circling a pole keeping it centred; figure-8; sharp turns; gate; split-S; clean lines); "You can do all the practices ... in a sim"; LOS useful when video is lost.

[S12] The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang — https://oscarliang.com/fpv-simulator/
     Published/updated: 2026-08-29 · Accessed: 2026-11-15 · Tier: B
     Supports: practise arming and disarming and disarm before reset ("a critical habit"); landing; gaps; LOS practice in simulators "not the most effective approach" (no depth perception); "fly like a god in simulators"; physics, wind, latency and video glitches; nerves about damage or being watched.

[S13] How To Get Started With FPV Drone – The Ultimate Beginner's Guide — Oscar Liang — https://oscarliang.com/fpv-drone-guide/
     Published/updated: 2025-04-19 · Accessed: 2026-11-15 · Tier: B
     Supports: ideally 5–10 h of simulator before buying; "Dedicate 10+ hours"; "Aim for 100+ crashes" before a premium model; tiny whoops ≈20 g, indoor, "safe around people and pets"; 5-inch 600–800 g, "strictly for outdoor flying", and "I highly recommend starting with a 5-inch drone" for serious learners with large open spaces; for urban pilots a tiny whoop is "a great choice", then a 3.5–5-inch; 2–3.5-inch often sub-250 g; LOS optional but valuable; safety rules (spotter; never too close to or above people and animals; disconnect the battery after a crash); video-channel etiquette.

[S14] Top 10 Common Mistakes FPV Drone Beginners Should Avoid — Oscar Liang — https://oscarliang.com/common-mistakes-fpv-beginners/
     Published/updated: 2023-05-14 · Accessed: 2026-11-15 · Tier: B
     Supports: 10+ h of simulator; land before the battery is critically low; set up failsafe; remove props for bench work.

[S15] Pro Tip: When I Lose Video Signal, Should I Disarm or Punch Out? — Oscar Liang — https://oscarliang.com/lose-video-disarm-punch-out/
     Published/updated: 2025-07-13 · Accessed: 2026-11-15 · Tier: B
     Supports: Rescue mode first; disarm in tight, populated or uncertain places and for beginners; punch out only over open areas; switch to Angle before punching out; if the signal is not back after a few seconds, abort and disarm.

[S16] Preparing for FPV Drone Session: Checklist Before Flying Your Quad — Oscar Liang — https://oscarliang.com/fpv-drone-pre-flight-checklist/
     Published/updated: 2024-04-12 · Accessed: 2026-11-15 · Tier: B
     Supports: weather; props and screws; test hover; goggles channel and DVR; return batteries to 3.80–3.85 V per cell after every session.

[S17] Build an FPV Track at Home Using PVC Pipes: RaceGOW Tiny Whoop Racing Gates — Oscar Liang — https://oscarliang.com/tiny-whoop-racing-gates/
     Published/updated: 2026-10-14 · Accessed: 2026-11-15 · Tier: B
     Supports: 70 cm PVC sections; "If you can complete 5 or 10 laps within a similar time without crashing, you have a good foundation"; smooth first, fast later; start with a 50% throttle limit.

[S18] The Best Tiny Whoops and Accessories — Oscar Liang — https://oscarliang.com/best-tiny-whoop/
     Published/updated: 2025-08-02 (edit history to May 2025; site-map date 2026-11-09) · Accessed: 2026-11-15 · Tier: B
     Supports: 65 mm 18–20 g and 75 mm 20–24 g dry; 65 mm best indoors; 75 mm for calm outdoor days; 65 mm "won't handle wind as well"; 1S whoops safer indoors; indoor cruise at 30–35% throttle and 20–30 throttle expo; circular-polarised antennas for indoor video problems.

[S19] How to Transition from Angle Mode to Acro Mode — Oscar Liang — https://oscarliang.com/tiny-whoop-angle-mode/
     Published/updated: 2020-03-31 (site-map date 2024-09-23) · Accessed: 2026-11-15 · Tier: B
     Supports: Angle a good start "especially in small spaces"; a switch to revert to Angle in emergencies; in acro, practise hovering then forward flight and turns; practise in a simulator first.

[S20] How to Setup Betaflight Turtle Mode (Flip Over After Crash) — Oscar Liang — https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/
     Published/updated: 2026-03-12 · Accessed: 2026-11-15 · Tier: B
     Supports: needs DShot and a working accelerometer (2025.12 improvements); works best on flat surfaces, less reliably on grass; stalled motors risk damage; disarm, flip the switch, arm, move the stick towards the OSD arrow.

[S21] Decide When to Land FPV Drone by Monitoring Battery Voltage and mAh Consumption — Oscar Liang — https://oscarliang.com/monitor-measure-battery-voltage-alarm-drone/
     Published/updated: 2017-08-20 (updated May 2024) · Accessed: 2026-11-15 · Tier: B
     Supports: 3.5 V per cell ≈ 10% left; 1S whoops normally land at 3.2–3.1 V under load and recover to ≈3.5 V after 10–15 min; the 90% capacity rule; voltage alarms; timers.

[S22] EdgeTX voltage callout and low-voltage warning — Oscar Liang — https://oscarliang.com/edgetx-voltage-callout/
     Published/updated: 2026-01-23 · Accessed: 2026-11-15 · Tier: B
     Supports: an automatic warning example at 3.5 V per cell, repeated every 10 s while below the threshold.

[S23] How to Find a Lost FPV Drone: Complete Recovery Guide — Oscar Liang — https://oscarliang.com/find-lost-quadcopter/
     Published/updated: 2026-09-11 · Accessed: 2026-11-15 · Tier: B
     Supports: beepers work within about 50 m; DShot beacons within a few metres; self-powered buzzers; GPS Rescue is also useful when orientation is lost, but must be tested; last GPS coordinates; "always record your flights".

[S24] FPV drone failsafe: setup and testing — Oscar Liang — https://oscarliang.com/setup-failsafe/
     Published/updated: 2025-06-09 · Accessed: 2026-11-15 · Tier: B
     Supports: Betaflight Stage 1 and Stage 2; default Stage 2 "Drop" after 1.5 s (4.5.2); Drop test with props removed and the radio turned off; Land and GPS Rescue tested with a failsafe switch.

[S25] How to Setup GPS Rescue in Betaflight (FPV Drone Return to Home) — Oscar Liang — https://oscarliang.com/setup-gps-rescue-mode-betaflight/
     Published/updated: 2025-04-12 · Accessed: 2026-11-15 · Tier: B
     Supports: switch and failsafe-switch tests with props removed; field test in an open area over soft grass with ≥8 satellites, flying 50–100 m out; heading needs 5–10 s without a magnetometer; repeat until confident; Rescue will not work if armed before a satellite lock.

[S26] GPS Rescue — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/GPS-Rescue
     Published/updated: undated (current docs, 2025.12 era) · Accessed: 2026-11-15 · Tier: A
     Supports: "Test GPS Rescue very carefully before relying on it. Initial testing should be done at close range, with defaults, over soft grass"; "Do a LOT of GPS Rescue tests"; a "panic" switch for LOS pilots who lose orientation; heading needs straight forward flight without a magnetometer; "High headwinds in the return leg may cause rescue failure"; test link loss by disabling the receiver module, not by powering the radio off.

[S27] A Guide to Long Range FPV Drone Flying: Tips for Safe & Confident Exploration — Oscar Liang — https://oscarliang.com/long-range-fpv-flying-mini-quad/
     Published/updated: 2025-07-01 · Accessed: 2026-11-15 · Tier: B
     Supports: "Not Your First Drone"; GPS Rescue; self-powered buzzer; take baby steps; keep line of sight, avoid the far side of mountains; a spotter watches for power lines, trees, kites and balloons; headwind battery planning; "if flying 1km out and then back uses less than 50% of your battery, you might be able to reach 2km max"; extra power to climb back after mountain dives; digital links can drop suddenly.

[S28] How to Make Your FPV Drone Videos Look Cinematic — Oscar Liang — https://oscarliang.com/cinematic-fpv-drone-video/
     Published/updated: 2024-10-01 · Accessed: 2026-11-15 · Tier: B
     Supports: master acro; scout and plan the flight path; smooth flying, adjust rates, practise in simulators; "Simulators will never replace actual flights"; practise with a GoPro dummy.

[S29] FPV channels and frequencies — Oscar Liang — https://oscarliang.com/fpv-channels/
     Published/updated: 2026-09-24 · Accessed: 2026-11-15 · Tier: B
     Supports: 5 GHz Wi-Fi overlaps part of the 5.8 GHz FPV band; indoors he uses R7 or R8; Raceband R7 = 5880 MHz, R8 = 5917 MHz; a VTX can disrupt home Wi-Fi.

[S30] How to reduce throttle sensitivity: throttle scale — Oscar Liang — https://oscarliang.com/throttle-scale/
     Published/updated: 2025-06-18 · Accessed: 2026-11-15 · Tier: B
     Supports: a typical FPV quad hovers at 20–30% throttle; set a throttle limit (for example 80%, or a knob from 50% to 100%); raise it gradually; throttle expo not recommended for beginners.

[S31] FPV camera angle — Oscar Liang — https://oscarliang.com/camera-angle/
     Published/updated: 2026-01-13 · Accessed: 2026-11-15 · Tier: B
     Supports: beginners start at 10–15°, which keeps speeds manageable and makes hovering and landing easier.

[S32] How to Fly FPV Drones in Winter: Tips for Cold Weather Flying — Oscar Liang — https://oscarliang.com/fly-fpv-winter/
     Published/updated: 2026-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: cold batteries sag more; keep them warm before flying; on the first cold flight stay close, avoid full-throttle punch-outs and watch voltage.

[S33] Trouble Learning FPV – How to Improve my Flying? — Oscar Liang (compilation of community replies) — https://oscarliang.com/learn-fpv-flying-faster/
     Published/updated: 2015-11-26 (site-map date 2018-04-04) · Accessed: 2026-11-15 · Tier: C
     Supports: community advice to "Fly Forward"; fly "nice and high" at first; a spotter calling out approximate altitude; a 4 × 4 ft gate as a reference; LOS and FPV are different skills.

[S34] FPV Shopping List: Micro Whoop FPV Drones and Parts — Joshua Bardwell (FPV Know-It-All) — https://www.fpvknowitall.com/fpv-shopping-list-micro-whoop/
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: B
     Supports: "don't start right off trying to fly inside your house! Flying indoors is way more difficult than it seems!"; 65 mm ideal for indoor flying and tight tracks such as RaceGOW; 75 mm for outdoors; Air65 II ≈17 g, Freestyle version best for beginners and flying around the house.

[S35] Acro Mode Feels Wrong Until This One Habit Clicks — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-fly-fpv-drone-acro-mode-beginner-method
     Published/updated: 2026-05-31 · Accessed: 2026-11-15 · Tier: B
     Supports: "move on when you can repeat the task without relying on reset"; drill order (throttle and disarm, forward circuits, figure-eights both ways, landing); disarm roughly 20–30 cm above grass; first real packs on a ducted 1S whoop (Air75 II 20.2–21.3 g) over open grass with people clear; Angle as a bailout; Acro Trainer.

[S36] FPV Simulator Guide: Practice Before You Fly (2026) — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-simulator-guide-practice-before-you-fly
     Published/updated: 2026-03-22 · Accessed: 2026-11-15 · Tier: B
     Supports: 10–20 h of simulator; week 1: take off and land 10 times, hover 2 min at different heights, figure-8s both ways; first real flight in an open area; hover practice before forward flight; readiness signs; real flying adds "stress management under pressure".

[S37] AMA Member Safety Program Handbook — Academy of Model Aeronautics — https://www.modelaircraft.org/sites/default/files/documents/100.pdf
     Published/updated: 2023-03 · Accessed: 2026-11-15 · Tier: B (club)
     Supports: "A spotter is required when flying using First-Person View (FPV) with goggles"; no powered model outdoors within 25 ft of individuals except at the flight line; a crash-damaged LiPo should be moved to a safe place and watched for at least half an hour; rain can short a transmitter.

[S38] AMA Document 550: Uncrewed Aircraft Operations Utilizing First-Person View — Academy of Model Aeronautics — https://www.modelaircraft.org/system/files/documents/550.pdf
     Published/updated: updated 2021-03-03 · Accessed: 2026-11-15 · Tier: B (club)
     Supports: novices must first fly without FPV; a buddy box below 100 ft, or practise higher; a spotter beside the pilot on every FPV flight, briefed and ready to take over by line of sight; abandon FPV and fly VLOS for problems that are not brief glitches; LOS test flight after new FPV systems or repairs; separation distances (≤2 lb: 10/25/50 ft; heavier: 25/60/80 ft); avoid crowds, including at beaches; privacy.

[S39] AMA Document 551: Radio Controlled Model Aircraft Operation Utilizing "First Person View" Systems for Indoor Flying of Ultra-Micro & Micro-Aircraft — Academy of Model Aeronautics — https://www.modelaircraft.org/sites/default/files/FPVIndoor.pdf
     Published/updated: approved 2014-04-05 (file 2018-06-26) · Accessed: 2026-11-15 · Tier: B (club)
     Supports: ultra-micro ≤150 g and micro ≤300 g may fly FPV indoors without a spotter; abandon FPV and fly VLOS, or end the flight, on problems; LOS test flight first; flying out of sight only where there are no pets (and, for ultra-micro, people are told); indoor speeds "reasonably slow"; safety glasses for pilots not in goggles and for spectators; simulators for novices.

[S40] FPV Freedom Coalition Safety Guidelines for Recreational Unmanned Aircraft — FPV Freedom Coalition — https://fpvfc.org/safety-guidelines
     Published/updated: last revised 2023-05 · Accessed: 2026-11-15 · Tier: B (club)
     Supports: pre-flight checks; scouting (the observer knows the plan; landing and retrieval spots; obstacles; where people may enter); failsafe set up before any flight; emergency list; lost sight: Angle and climb, prolonged and not over people: disarm; an observer on every FPV flight; sub-250 g shrouded-prop racing needs no set-back; race course volume about 200 × 100 × 75 ft.

[S41] FAA-Recognized Community Based Organizations — Federal Aviation Administration — https://www.faa.gov/uas/recreationalfliers/faa-recognized-community-based-organizations
     Published/updated: 2026-05-05 · Accessed: 2026-11-15 · Tier: A
     Supports: the Academy of Model Aeronautics and the First Person View Freedom Coalition are FAA-recognised CBOs; recreational flyers must use CBO safety guidelines.

[S42] Universal Time Trial (UTT) — MultiGP — https://www.multigp.com/universal-time-trial-utt/
     Published/updated: page modified 2026-11-14 · Accessed: 2026-11-15 · Tier: B
     Supports: gates with a 5 × 5 ft opening, or 19 × 19 in (483 mm) for micro and tiny-whoop tracks; times are the fastest single lap or the fastest 3 consecutive laps; flat terrain with room for turns; tracks fit "inside a football field".

[S43] Universal Time Trial Track 7 ("Tiny WhUTT") — Track rules and setup diagram — MultiGP — https://www.multigp.com/wp-content/uploads/2017/05/MultiGP-universal-time-trial-track-7-manual.pdf
     Published/updated: 2015 design (file 2017-11-09) · Accessed: 2026-11-15 · Tier: B
     Supports: 483 mm gates; a spotter counts laps and alerts the pilot to safety issues; the diagram's marked distances run from 3 ft (0.91 m) to 11 ft (3.35 m) (read by OCR).

[S44] Air65 II Brushless Whoop Quadcopter — BetaFPV — https://betafpv.com/products/air65-ii-brushless-whoop-quadcopter
     Published/updated: product data as listed 2026-11 · Accessed: 2026-11-15 · Tier: A (own specifications)
     Supports: 65 mm; 16.6/17.7/17.8 g (Champion, Racing, Freestyle); flight time with a LAVA II 1S 320 mAh pack 4:40/4:30/5:00; VTX 25–400 mW; recommended packs 280 or 320 mAh.

[S45] Air75 II Brushless Whoop Quadcopter — BetaFPV — https://betafpv.com/products/air75-ii-brushless-whoop-quadcopter
     Published/updated: product data as listed 2026-11 · Accessed: 2026-11-15 · Tier: A (own specifications)
     Supports: 75 mm; 20.2/20.9/21.3 g; up to 7:30 flight time with a LAVA II 1S 480 mAh pack.

[S46] LAVA II 1S Battery — BetaFPV — https://betafpv.com/products/lava-ii-1s-battery
     Published/updated: product data as listed 2026-11 · Accessed: 2026-11-15 · Tier: A (own specifications)
     Supports: 280/320/480/580/680 mAh weigh 6.8/8.2/12.6/14.1/16.2 g (1.06–2.58 Wh); LiHV, 4.35 V maximum; storage voltage 3.85 V.

[S47] DJI FPV Remote Controller 3 User Manual v1.2 — DJI — https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf
     Published/updated: 2026-03 · Accessed: 2026-11-15 · Tier: A
     Supports: Manual mode disabled by default; "make sure to have enough flight practice using flight simulators"; "fly in an open, wide, and sparsely populated environment"; power limited at low battery; do not switch to Sport or Manual until familiar with the aircraft.

[S48] DJI Avata 2 — Specs — DJI — https://www.dji.com/global/avata-2/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: take-off weight ≈377 g; 27 m/s in Manual mode (19 m/s in the EU); maximum wind speed resistance 10.7 m/s (Level 5); operating temperature −10 to 40 °C.

[S49] Recommendations: Good at sim but I can't fly the real thing in acro — IntoFPV forum thread — https://intofpv.com/t-recommendations-good-at-sim-but-i-can-t-fly-the-real-thing-in-acro
     Published/updated: 2024-10-14 to 2024-10-17 · Accessed: 2026-11-15 · Tier: C
     Supports: 20 h of simulator and 30 packs (≈150 min) in a first week on an Air65; "Never hover in one place, it's the hardest skill to learn"; a 65 mm whoop is limited by indoor space and poor in wind; "30 packs is nothing"; after about 25 more packs the pilot could sometimes fly a whole 5-minute pack; keep throttle and motor speed up on a whoop.

[S50] Failsafe — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: undated (current docs) · Accessed: 2026-11-27 · Tier: A
     Supports: Stage 1 guard time 1.5 s by default in 4.5 (1.0 s in 4.4); Stage 2 default is to disarm and drop; Land or GPS Rescue are the alternatives; a switch can trigger failsafe for field testing.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| 0 | — | Initial draft submitted for review | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K24: non-TC registration suspended; "since November 2025" | corrected | Still live on 27 Nov 2026 (DGCA home-page banner). The notice itself is undated: 19 Nov 2025 is only its file date, and it follows a 12 Aug 2025 public notice. Wording now says "on or about" | [S3] |
| K22/K25: Rule 14 needs a UIN, no indoor exemption; nano excused from type certificate (13), pilot licence (36), insurance (44) | confirmed | Rule text re-read; no change. Rule 36 text says "licence" (the 2022 amendment made it "certificate") | [S1] |
| K26: red 5 km; yellow 5–8 km; green only to 200 ft at 8–12 km | confirmed | No change | [S1][S6] |
| Rule 24: temporary red zone up to 96 hours | confirmed | No change | [S1] |
| Rules 49–50: penalty up to ₹1 lakh; only Rules 22 and 27 cognizable | confirmed | No change | [S1] |
| K23: old "nano, 50 ft, enclosed premises" exemption was in the pre-2021 manual | confirmed | No change | [S4] |
| K27: Mumbai drone ban 14 Nov–13 Dec 2026, BNS s.223 | confirmed | Order re-read (OCR); no change. It expires 13 Dec 2026, so a renewal must be checked | [S8] |
| K16: Betaflight failsafe default (1.5 s, then drop) | corrected | Added that 1.5 s applies to 4.5 and later (1.0 s in 4.4); confidence raised after checking Betaflight's own docs | [S24][S50] |
| K17: GPS Rescue needs at least 8 satellites | corrected | Betaflight docs: 8 are needed to arm and 10 is preferable. Text updated | [S26] |
| K12: land at 3.5 V per cell; 1S whoops at 3.1–3.2 V | confirmed | Wording matches the source; no change | [S21] |
| K13: storage voltage 3.80–3.85 V; LAVA II 3.85 V, 4.35 V max | confirmed | BetaFPV page also says 3.8–3.9 V for long-term storage and not to store fully charged for over 3 days | [S46] |
| K8/K9: Air65 II 16.6–17.8 g, 4:30–5:00 on 320 mAh; Air75 II 20.2–21.3 g, up to 7:30; pack weights | confirmed | Both products still listed and available on 27 Nov 2026 | [S44][S45][S46] |
| K21: MultiGP gates 5 × 5 ft; tiny-whoop 19 × 19 in (483 mm) | confirmed | No change | [S42] |
| K28: monsoon dates 1 June, 8 July, 15 October | confirmed | No change | [S9] |
| K30: DJI Manual mode off by default; simulator practice first | confirmed | Manual (v1.2, March 2026) says to get enough simulator practice first | [S47] |
| K20: AMA separation distances | confirmed | 10/25/50 ft and 25/60/80 ft re-read. The file was re-saved Nov 2023, so the "2021" date is the document's revision date | [S38] |
| Betaflight "2025.12 and 2026.6" releases | confirmed | 2026.6.2 is the latest stable (16 Sep 2026); 2025.12.5 and 4.5.5 also current | GitHub release list (tools/github.js) |
| K14: video drop, disarm vs punch out | confirmed | No change | [S15] |
| K3: disarm 20–30 cm over grass | confirmed | No change | [S35] |
| Crash-damaged LiPo: watch for at least half an hour | confirmed | No change | [S37] |
| Draft Civil Drone Bill not law; no 2025–26 change to Drone Rules found | uncertain | Open-web search was unavailable in this pass, so only the DGCA and Ministry pages were checked; the neighbouring law dossier lists the draft Bill (16 Sep 2025) as not law | [S1] |
