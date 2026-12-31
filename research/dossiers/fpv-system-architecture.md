# Inside an FPV drone: the control, video and power chains, and what to learn how deeply

- **Topic ID:** fpv-system-architecture
- **Part:** C. How an FPV drone works
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

> Fast-track v1 dossier. 16 sources were opened. Not opened (so not cited): GetFPV Learn (HTTP 403 from this machine), Joshua Bardwell's videos, UAV Tech, DJI's full PDF manual. Gaps are listed in section 10.

## 1. Beginner summary

An FPV drone is three separate systems that share one frame. Think of them as three chains, each with its own way of failing.

1. **Control chain** (your hands to the propellers). Sticks on the transmitter are read by the radio, sent over the air as small packets to a receiver on the drone, passed to the flight controller (the drone's small computer), which reads its own gyroscope many thousands of times a second and tells four ESCs how fast to spin four motors. The flight controller is what makes a quadcopter flyable at all; without it a quad cannot hover.
2. **Video chain** (the drone's eyes to your eyes). A camera feeds a video transmitter (VTX), which sends the picture over the air to your goggles. The flight controller often adds an on-screen display (battery voltage, link quality) on the way.
3. **Power chain.** One battery feeds the motors through the ESCs (that is most of the energy) and feeds small regulated supplies for the flight controller, receiver, camera and VTX.

Each chain fails differently. Lose the control link and the flight controller must decide what to do (drop, descend, or fly home on GPS). Lose video and you are flying blind. Lose power and everything stops.

Packaging changes who does the thinking. A DIY or ready-to-fly 5-inch drone leaves almost everything to you. A DJI-style drone such as the Avata 2 automates stabilisation, positioning, return-to-home and battery management, and hides the settings behind an app. That is a good trade for a first flight and a poor one if you later want to understand failures.

For the learner's question 10 (what to read up on), the short answer is in section 3.6: learn the three chains and their failure behaviour well; learn batteries and safety to a working level; know the rest only by name until after your first build.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | The flight controller reads sensors (gyro, accelerometer, GPS), computes the action, commands the ESCs, and can also drive VTX control, telemetry and LEDs | Betaflight is the firmware most FPV quads run | VERIFIED | [S14] | 2026-11 |
| K2 | The ESC turns flight-controller signals into phased pulses for a brushless motor; its current rating must exceed what motors and props draw | 3 motor wires out, 4 power/signal wires in | PROBABLE | [S1] | 2026-11 |
| K3 | Radio link latency is typically 5 to 25 ms across systems | Flight controller (PID and filters) adds 1 to 5 ms | PROBABLE | [S5] | 2026-11 |
| K4 | A 5-inch motor can take 50 ms or more to reach full speed, a large share of the control chain delay | Motor spin-up is physical, not electronic | PROBABLE | [S5] | 2026-11 |
| K5 | ExpressLRS 2.4 GHz modes trade rate for sensitivity: 250 Hz = -108 dBm, 500 Hz = -105 dBm sensitivity limit | Lower rate reaches further | VERIFIED | [S2] | 2026-11 |
| K6 | At 500 Hz the radio sends a packet every 2 ms (1/500 s); at 250 Hz every 4 ms | Derived: packet interval = 1000 / rate (ms) | VERIFIED | [S2] (arithmetic) | 2026-11 |
| K7 | For ELRS, LQI (percent of packets received) matters most; RSSI (dBm) shows how close you are to the sensitivity cliff | Warn about 5 to 10 dB above the sensitivity limit | VERIFIED | [S2] | 2026-11 |
| K8 | Typical whole-system FPV latency spans about 10 ms to over 100 ms | Analog/HDZero video 10-20 ms; DJI/Walksnail video 30-50 ms (exact video figures belong to fpv-video-systems-2026) | PROBABLE | [S5] | 2026-11 |
| K9 | Betaflight failsafe: no data for 100 ms is noted; last values held 300 ms; then Stage 1 "guard" (1.5 s default in 4.5, counted from the last good packet, so the 300 ms hold is part of it); then Stage 2 (drop, auto-land or GPS Rescue) | Recommended: receiver set to "send no data" on loss | VERIFIED | [S3] | 2026-11 |
| K10 | Failsafe default "Drop" disarms and lets the quad fall; the default landing throttle of 1000 (off) makes it descend very rapidly | Must be tuned and bench-tested before flight | VERIFIED | [S3] | 2026-11 |
| K11 | GPS Rescue needs a valid Home Point; if absent, the quad disarms and crashes on real failsafe | Use u-blox GPS, 5 Hz minimum for smooth rescue (10 Hz recommended); a good GPS gets about 20 sats from cold in a couple of minutes | VERIFIED | [S8] | 2026-11 |
| K12 | After a real failsafe rescue, control does not return automatically; roll or pitch stick must be moved beyond 30 % (default) | Touching sticks early can end the rescue | VERIFIED | [S8] | 2026-11 |
| K13 | Betaflight shows why it will not arm (beep codes, OSD, CLI): e.g. no gyro, failsafe active, no receiver signal, arm switch left on | Arming prevention is built-in safety | VERIFIED | [S9] | 2026-11 |
| K14 | DJI Avata 2: takeoff weight approx. 377 g; max flight time approx. 23 min (controlled test); hover approx. 21 min | Manufacturer figures; real flights are shorter | VERIFIED (maker figures) | [S4] | 2026-11 |
| K15 | Avata 2 has no obstacle avoidance; it has downward and backward visual positioning | Downward ToF effective height 10 m | VERIFIED | [S4][S11] | 2026-11 |
| K16 | Avata 2 supports Smart RTH, Low Battery RTH and Failsafe RTH; Failsafe RTH triggers after signal is lost for 3.5 s when Signal Lost Action is RTH | Over 50 m away it first flies 50 m backwards along its route | VERIFIED | [S10][S11] | 2026-11 |
| K17 | Avata 2 low battery RTH cannot be cancelled once battery is only enough to land; the aircraft forcibly descends | Smart battery decision, not the pilot's | VERIFIED | [S10] | 2026-11 |
| K18 | Avata 2 speeds: 8 m/s Normal, 16 m/s Sport, 27 m/s Manual mode | Manual mode removes self-levelling | VERIFIED | [S4] | 2026-11 |
| K19 | Tiny whoops are small, light, ducted and good for indoor flying (the "about 20 g" figure was not found on the current page; treat as UNCERTAIN) | Oscar Liang's description | PROBABLE | [S7] | 2026-11 |
| K20 | Cinewhoops are 3 inch or smaller ducted drones for cinematic footage; 1.6 or 2 inch is the way to stay under 250 g with an HD air unit | Prop guards add weight and drag | PROBABLE | [S7][S12] | 2026-11 |
| K21 | UNCERTAIN: a typical 5-inch on 4S 1500 mAh (or 6S 1100 mAh) flies roughly 5 to 7 minutes. Not found on the current version of [S7] at the 27 Nov 2026 re-check; use only as a rough guide | 6- and 7-inch drones carry larger packs for long range | UNCERTAIN | [S7] | 2026-11 |
| K22 | Beginner path per Oscar Liang: at least 5 to 10 hours in a simulator before buying a drone; learn Acro early. (The "100+ crashes" line was not found on the current page: UNCERTAIN) | Opinion of an established expert | VERIFIED for sim hours | [S7] | 2026-11 |
| K23 | Betaflight offers presets for tune and filters that give a good starting point within seconds | Reduces need for manual PID theory | VERIFIED | [S14] | 2026-11 |
| K24 | Carbon fibre blocks 5.8 GHz [S1, confirmed]. A VTX powered without an antenna can burn out: widely taught safety rule, but UNCERTAIN as sourced (the cited page says every VTX requires an antenna, not that it burns out) | Keep the antenna clear and connected; never power the VTX without it | VERIFIED / UNCERTAIN | [S1] | 2026-11 |

## 3. Detailed findings

### 3.1 Which components sit in each chain for each package type?

**The three chains, one line per part** (stable, textbook content; [S1][S7][S14])

| Chain | Part | One-line job |
|---|---|---|
| Control | Transmitter (radio) | Turns stick positions into digital channel values and sends them by radio |
| Control | Receiver (RX) | Receives those packets and passes them to the flight controller over a serial wire |
| Control | Flight controller (FC) | Reads the gyro and accelerometer thousands of times a second and decides each motor's speed [S14] |
| Control | ESC | Converts the FC's command into phased electrical pulses for a brushless motor [S1] |
| Control/Power | Motors and propellers | Turn electrical power into thrust; one motor per corner |
| Video | FPV camera | Gives a low-latency, wide-dynamic-range picture (picture quality is secondary) [S1] |
| Video | VTX + antenna | Broadcasts the video, mostly on 5.8 GHz for analog [S1]; DJI systems also use 2.4 GHz and 5.1/5.8 GHz where permitted [S4] |
| Video | OSD | Overlays battery, link and flight data on the video, usually from the FC [S1] |
| Video | Goggles | Display the picture to the pilot (detail in later topics) |
| Power | Battery (LiPo, e.g. 4S = 14.8 V nominal at 3.7 V per cell) | The single heaviest part; feeds motors and everything else [S1] |
| Power | Regulators (BEC, on the FC/ESC/VTX) | Step battery voltage down to 5 V or 3.3 V for electronics [S1] |
| Optional | GPS, buzzer, LEDs, action camera | GPS enables position logging and GPS Rescue [S8]; buzzer helps find a lost quad [S1] |

Caveat on [S1]: the article's own edit history shows creation in 2013 and a last edit in 2018. Its roles for parts are still right, but its wiring details (separate PDB, PPM and Spektrum receivers, BLHeli) are dated. Use it for roles only.

**Packaging, by drone type.** The table lists who owns each job. "You" means the pilot must choose, wire, configure or tune it.

| Package | Control chain | Video chain | Power chain | What is typical |
|---|---|---|---|---|
| Tiny whoop (about 20 g, ducted, indoor [S7]) | RX integrated on an all-in-one board; ELRS common [S13] | Camera + VTX often one unit | Very small battery; no GPS | Safe around people; Angle (self-level) mode recommended; settings tweaks like Crash Recovery help [S13] |
| Cinewhoop (3 inch or smaller, ducted [S7]) | Separate FC/ESC stack; ELRS | Usually HD air unit (DJI O4 class); optional action camera [S12] | 2S to 4S; 7-8 minutes is typical for a 2.5-inch [S12] | Slow, stable, safer near people; stay under 250 g with 1.6 or 2 inch [S12] |
| 5-inch | FC + 4-in-1 ESC stack, ELRS receiver | Analog or HD; can carry a GoPro [S7] | 4S 1500 mAh or 6S 1100 mAh, about 5-7 min [S7] | Does everything, but fast and loud; needs large open space [S7] |
| 7-inch (long range) | As 5-inch, plus GPS recommended [S7] | As above | Larger LiPo or Li-ion, low-KV motors for efficiency [S7] | Efficient and stable; less agile; GPS Rescue possible [S7][S8] |
| DJI-style RTF (Avata 2) | Closed link: aircraft, goggles and controller are one system; no separate receiver to configure [S4] | O4 video system, 1080p up to 100 fps [S4] | Intelligent battery that tells the aircraft when to return [S10] | 377 g, ducted, built-in positioning and RTH [S4] |

### 3.2 Control-link latency (stick to motor) and video latency order of magnitude

There is no single "stick-to-motor" number published by a standards body. The best sourced breakdown is Oscar Liang's: radio system 5 to 25 ms, flight controller (PID and filters) 1 to 5 ms, and a motor on a typical 5-inch that may take up to 50 ms or more to spin to full speed [S5]. Overall FPV system latency, counting video, ranges from about 10 ms to more than 100 ms [S5]. Treat these as ballpark ranges from one expert, not lab measurements.

The elements Oscar lists that add delay are: stick encoding, radio link rate, receiver protocol, PID loop frequency, ESC protocol, motor acceleration, camera, link and goggles [S5]. The radio packet interval is exactly computable from the packet rate: 1000 / rate ms (500 Hz is 2 ms, 250 Hz is 4 ms) [S2]. The interval is a floor, not the total.

Video order of magnitude only (exact figures are in fpv-video-systems-2026): analog and HDZero about 10-20 ms; DJI and Walksnail about 30-50 ms [S5]. DJI's own page says the Avata 2 achieves 24 ms at 1080p/100 fps and 40 ms at 1080p/60 fps with Goggles 3 [S4].

Why it matters to a beginner: a 10 ms delay at 45 m/s (about 100 mph) is 0.45 m of travel [S5]. At beginner speeds (a few m/s) the same 10 ms is a few centimetres, so latency matters much less in year one than in racing. Oscar's own tests of what pilots notice: most cannot feel the difference between 150 Hz and 500 Hz [S13].

A note on [S6] (Oscar's radio latency article): its measured figures (e.g. 22-37 ms for Taranis + XM+) are from the OpenTX-and-FrSky era and the author himself says the article needs a refresh in the comments; do not use them as current.

### 3.3 What happens when each chain fails, and what protects against it?

**Control link lost.** The flight controller keeps watching for data. Per Betaflight [S3]:

- no data for 100 ms: noted, last values held;
- hold the last values for 300 ms, then Stage 1 ("guard": sticks centred, throttle at idle), up to 1.5 s by default in 4.5 (1.0 s in 4.4). The 1.5 s is counted from the last good packet, so the 300 ms hold is inside it [S3];
- then Stage 2: **Drop** (motors off, quad falls), **Auto-land** (fixed throttle, level), or **GPS Rescue**.

Betaflight strongly recommends configuring the receiver to "send no data" on loss so the FC itself detects the failure, and says it does not recommend receiver-based failsafe [S3]. The default landing throttle of 1000 is "throttle off" and makes the quad descend very rapidly, so the setting must be tuned [S3]. Betaflight itself calls Landing Mode potentially hazardous and not generally recommended: the quad falls with motors live and can land on people [S3]. By default, after Stage 1 the quad simply disarms and drops [S3]. Failsafe must be bench-tested with props removed [S3].

*Protection:* telemetry and link-quality warnings. ExpressLRS tells you to watch LQI (packets received, percent) first, and RSSI (dBm) second; set a warning 5-10 dB above the sensitivity limit for your packet rate [S2]. Link quality falls off a cliff: you get full control until you do not.

**Video lost.** There is no built-in recovery in basic analog or digital FPV; the control link may still be fine. GPS Rescue can be started by a switch when video is lost: "Climbing and flying back when the FPV video link is lost; the pilot must activate a mode switch" [S8]. Avata 2 triggers Failsafe RTH after the signal is lost for 3.5 s [S10] (re-checked 27 Nov 2026); one DJI table lists the trigger as "loss of remote control or video transmission signal" [S10] (see section 7 for the conflict among sources about video loss).

**GPS Rescue limits.** It needs a valid Home Point and a GPS with a 3D fix before arming, or the quad will disarm and crash [S8]. Rescue is not guaranteed: headwinds can defeat it, 3D mode disables it, and a poor GPS fix gives a jerky rescue [S8]. Use u-blox GPS at 5 Hz or more (10 Hz recommended; 2 Hz works but is jerky, 1 Hz must not be used) [S8]. After link recovery, roll or pitch must be moved beyond the failsafe stick threshold (30 % by default) to regain control [S8].

**Power lost or low.** The battery is the heaviest part and cheap "no name" packs show inconsistent cells and voltage sag [S1]. DJI's smart battery protects by forcing a return to home and, once the battery is only sufficient for landing, a forced descent that the pilot cannot cancel [S10]. On a DIY drone, this protection is a low-voltage warning you must set up and obey [S14 mentions battery sensors via FC; detail in later topics].

**Arming safety.** Betaflight refuses to arm in unsafe states (no gyro, failsafe active, no receiver, arm switch left on after recovery) and tells you why via beeper, OSD, CLI or the app [S9]. The arm-switch default is deliberately outside the arm range, but bad initial receiver values can override it [S9].

### 3.4 What a DJI-style ready-to-fly drone automates, and what it hides

**Automates** (Avata 2 as the example):

| Function | How | Source |
|---|---|---|
| Stabilisation (self-levelling) | Normal and Sport modes keep the drone level; Manual mode (up to 27 m/s) removes it | [S4][S7] |
| GNSS position hold | GPS + Galileo + BeiDou | [S4] |
| Positioning near ground | Downward and backward visual positioning, ToF to 10 m; works on surfaces with discernible patterns and lux > 15 | [S4] |
| Return to home (three kinds) | Smart RTH, Low Battery RTH, Failsafe RTH | [S11] |
| Smart batteries | Aircraft decides when remaining charge only covers the return; final descent cannot be cancelled | [S10] |
| Find My Drone, ESC beeping | Video from 30 s before loss; motor beepers | [S11] |

**Does not automate:** obstacle avoidance. The Avata 2 has none, only downward and backward positioning [S4][S11]. Oscar notes it is not built to withstand crashes and recommends Normal mode and simulator time before Manual mode [S7].

**Hides:**

- The control link is closed: goggles, aircraft and controller are one system, and the aircraft cannot be used without the goggles [S11]. You cannot bring your own radio or receiver.
- Failsafe is a menu choice in the goggles (RTH, hover or land) rather than a configuration you assemble; DJI's table says failsafe RTH only works if Signal Lost Action is set to RTH [S10].
- The RTH route is planned for you ("Optimal" or "Preset" altitude); forum users report odd behaviour, so it should never be treated as a guarantee (see section 7).
- Tuning, filtering, motor and ESC choices, and the firmware are not accessible; the pilot learns less about why a drone behaved as it did.

**What this means:** DJI-style RTF is the lowest-skill path to a first flight and still requires learning RTH settings and limits; a DIY/BNF quad requires you to build and test the failsafe yourself.

### 3.5 Which concepts do established curricula treat as essential versus optional, and which gaps cause real failures?

Evidence base: Oscar Liang's beginner guide [S7] (Tier B), Betaflight's own Getting Started and safety docs [S9][S14] (Tier A), and one community thread [S16] (Tier C). GetFPV Learn and Bardwell's curriculum could not be opened, so this is thinner than the brief asks (section 10).

**Treated as essential (by [S7]):**
1. A radio that works with simulators.
2. 5-10+ hours in a simulator learning Acro (manual) mode.
3. Choosing a size class and flying style.
4. Choosing an FPV system.
5. For a build: soldering, component compatibility and voltage ratings.
6. Safety rules, including flying with others (frequency spacing) [S1][S7].

**Optional or later:**
- Tuning. Betaflight itself promotes presets, "a good starting point within seconds" [S14]. A community-written wiki page on PID tuning ([S15], one pilot's compiled notes, so Tier B at best) starts from default settings and walks through P, I, D gains; that depth is not a year-one need.
- Blackbox logging, filter design, ESC firmware: advanced.

**Real beginner failure points found in the evidence:**
- Props fitted incorrectly leading to a failed first takeoff, and not checking that the camera is actually recording (one Reddit post, anecdotal) [S16].
- VTX powered without an antenna can burn out (common warning; not stated in [S1], so UNCERTAIN as sourced).
- Failsafe left at defaults so the quad falls rapidly [S3].
- Forgetting to wiggle the sticks after a GPS Rescue, or touching them too early [S8].
- Arm switch left on after link recovery, giving NOT_DISARMED [S3][S9].
- Treating DJI's RTH or Normal mode as a guarantee; flying Manual mode without sim hours [S7].

### 3.6 How much maths is really needed, and what can be taught with pictures and widgets? (and learner question 10)

For year one you need arithmetic and unit sense, not calculus. The only formulas that matter are in section 8: cell count and voltage (S x 3.7 V), energy (V x Ah), distance = speed x time for latency, and packet interval = 1000 / rate. Everything else can be taught with pictures and sliders: the three chains, the failsafe timeline, the LQI cliff, and the battery-sag intuition.

**Depth map.** D = deep (understand why, can explain it to a friend), W = working (can set it up and use it correctly), A = aware (know the name and what it is for).

| Area | Before buying | Before the first flight | Before the first build | Before the first mountain trip |
|---|---|---|---|---|
| Three-chain mental model | W | D | D | D |
| Control link and failsafe (what the drone does on loss) | W | D | D | D |
| Video link basics (range vs latency vs picture quality) | W | W | W | D |
| Battery and power basics, LiPo safety | W | D | D | D |
| Flight modes (Angle vs Acro) and arming | A | W | W | W |
| Simulator practice (5-10+ h, Acro) | D (before buying) | D | D | D |
| Legal and airspace | W | D | D | D |
| Soldering, wiring, component compatibility | A | A | D | W |
| GPS and GPS Rescue | A | A | W | D |
| Aerodynamics and propeller basics | A | A | W | W |
| PID, filters, blackbox | A | A | A | A |
| Antenna design, custom firmware | A | A | A | A |

**"Not in year one" list:** PID theory beyond "use the preset" [S14][S15], blackbox log analysis, antenna design, custom firmware, ESC firmware flashing, writing your own flight modes. Know each one by name only.

**Answer to learner question 10 (one paragraph for the site):** you do not need to study aerodynamics, electronics theory or control theory before starting. Learn deeply: the three-chain model (control, video, power) and what happens when each fails, plus LiPo battery safety and the law. Learn to a working level: voltage and cell count, how flight modes and arming work, how to read link quality, and enough aerodynamics to understand why bigger propellers fly longer. Know only by name: PID tuning, filters, blackbox, antenna design, custom firmware. Spend your first hours on a simulator with a radio that also works on a real drone, because that is where most of the skill is built [S7].

## 4. Data tables

**Control-chain delay budget (ballpark, one source [S5])**

| Stage | Range | Note |
|---|---|---|
| Radio system | 5 to 25 ms | ELRS packet interval 2 ms at 500 Hz, 4 ms at 250 Hz [S2] |
| Flight controller (PID and filters) | 1 to 5 ms | [S5] |
| Motor spin-up (5-inch) | up to 50 ms or more | physical |
| Video (analog / HDZero) | 10 to 20 ms | exact values in fpv-video-systems-2026 |
| Video (DJI / Walksnail) | 30 to 50 ms | DJI states 24 ms at 100 fps (Avata 2 with Goggles 3) [S4] |
| Whole system | about 10 to over 100 ms | [S5] |

**ExpressLRS 2.4 GHz modes (excerpt) [S2]**

| Packet rate | Sensitivity limit | Packet interval (derived) |
|---|---|---|
| 50 Hz | -115 dBm | 20 ms |
| 150 Hz | -112 dBm | 6.7 ms |
| 250 Hz | -108 dBm | 4 ms |
| 500 Hz | -105 dBm | 2 ms |

**DJI Avata 2 headline specs [S4]**

| Item | Value |
|---|---|
| Takeoff weight | approx. 377 g |
| Max flight time / hover time | approx. 23 min / 21 min (controlled test conditions) |
| Speeds | 8 m/s Normal, 16 m/s Sport, 27 m/s Manual (19 m/s cap in the EU) |
| Sensing | Downward + backward visual positioning; no obstacle avoidance [S11] |
| Max transmission distance (unobstructed, FCC) | 13 km; urban strong interference approx. 1.5-4 km |
| Failsafe RTH trigger | signal lost 3.5 s [S10] |

**Package comparison for the anatomy diagram:** see the table in 3.1.

## 5. India-specific notes

- **Buying a DJI drone in India (added at v2).** India prohibited imports of drones (DGFT notice, 9 Feb 2022), which effectively blocks DJI [S17]; no official DJI sale route was found in 2026 searches. The Avata 2 and Avata 360 may only be had from old stock or grey-market sellers, with seizure and no-warranty risk. This was not checked against the current DGFT notice: UNCERTAIN, so the legal-import chapter owns the final answer. Do not tell a beginner to "just buy an Avata 2".
- Minimal otherwise for this topic, per the brief. Two points from the evidence: DJI's transmit power and frequency limits are region-specific (FCC, CE, SRRC, MIC), and 5.1/5.8 GHz are only available where local law permits [S4]. Which regime applies in India, and what an FPV link may legally do here, is owned by india-wireless-wpc and the legal topics. Not verified in this dossier.
- Recommended study material works on a phone or a low-spec laptop: Oscar Liang's pages, Betaflight docs, ELRS docs are plain web pages. Oscar notes Velocidrone suits low-spec PCs while Liftoff and Tryp prefer a decent gaming PC [S7]; the simulator topic should confirm.
- Heat, humidity and altitude affect flight time and ESC cooling: DJI lists a max takeoff altitude of 5000 m and operating temperature -10 to 40 C for the Avata 2 [S4]; VTX gets hot and needs airflow [S1].

## 6. Misconceptions and beginner pitfalls

| Myth | Reality | Source |
|---|---|---|
| "A bigger battery always means longer flight time." | The battery is the heaviest part; more weight can cancel the gain | [S1] |
| "If the link drops, the drone will come home." | Only if GPS Rescue (or DJI Failsafe RTH) is configured, GPS has a fix and a home point exists; default Betaflight failsafe drops the quad | [S3][S8] |
| "Failsafe works out of the box." | Defaults (throttle 1000 landing) make the quad fall rapidly; you must set and bench-test it, props off | [S3] |
| "After GPS Rescue brings it back, I just fly on." | You must move roll or pitch beyond 30 % and not touch the sticks early | [S8] |
| "DJI RTH is a safety guarantee." | It is a set of conditional behaviours: it needs a recorded home point and good positioning, the aircraft has no forward obstacle avoidance, and low battery RTH cannot always be cancelled | [S4][S10][S11] |
| "Lower latency is what beginners should chase." | At beginner speeds, 10 ms is centimetres of travel; most pilots cannot feel 150 Hz vs 500 Hz | [S5][S13] |
| "I need to learn PID tuning before flying." | Presets give a starting point in seconds; most hours should go to the simulator | [S14][S7] |
| "Receiver-based failsafe is fine." | Betaflight does not recommend it: the FC cannot see the failure | [S3] |

## 7. Uncertainty, disagreements, fast-changing items

- **Stick-to-motor latency:** only an expert breakdown [S5] was found; no independent lab measurement. Treat as ranges. The ELRS packet-rate "end-to-end" figures seen in forums (e.g. 4-5 ms for 500 Hz) were from search snippets of informal sources and were **not opened**, so they are not cited.
- **Does DJI Failsafe RTH trigger on video loss?** DJI's own help page says loss of "remote control or video transmission signal" [S10] in one place and describes "remote controller signal" in another; forum users report DJI support saying only RC loss counts (search snippet, not opened). Unsettled.
- **Failsafe timer for Avata 2:** 3.5 s per DJI's Avata 2 table [S10], confirmed 27 Nov 2026; the same page quotes 6 s for other models (Mini 3 Pro class) and 11 s for the Mini 2. Use 3.5 s for Avata 2 only.
- **Min satellites for GPS Rescue:** Betaflight [S8] states what a good GPS should do (about 20 sats in a couple of minutes, 10-12 in the fix) but sources conflict on the arming minimum. Not resolved here.
- **Fast-changing (re-checked 27 Nov 2026):** ExpressLRS latest release is 4.1.0 [S20]. Betaflight's latest release is 2026.6.2 (16 Sep 2026); the 2025.12.x and 4.5.x lines are still listed [S19]. The failsafe and GPS Rescue pages are the "current" guide; their 4.5/4.4 default notes may differ in 2026.6, so bench-test your own settings. DJI launched the Avata 360 on 26 Mar 2026, positioned as an Avata 2 successor [S18]; DJI's help page lists both [S10]. Whether the Avata 2 is still sold new was not found: UNCERTAIN.
- **Avata 2 weight:** DJI says approx. 377 g takeoff weight [S4]; whether this includes the battery was not verified here (some retailers list it differently).

## 8. Teaching hooks

**Analogies.** Control chain = a spoken conversation; RSSI is volume, LQI is how much of the sentence you understood (ELRS uses this exact image) [S2]. Flight controller = an autopilot that corrects balance thousands of times a second so you only say "tilt forward". Power chain = one water tank (battery) feeding one fire hose (motors) and three garden taps (electronics).

**Anatomy diagram specification (reused across the site).** A single top-down SVG of a 5-inch quad with one colour per chain: control = blue, video = orange, power = red. Labelled parts: transmitter (off-diagram, left), receiver, FC, 4-in-1 ESC (or four ESCs), four motors/props (two labelled CW, two CCW), battery, camera, VTX, antennas (RX and VTX), OSD (as a layer on the video path), GPS (dotted, optional), buzzer (dotted, optional). Arrows show signal flow; line thickness shows current (thick red from battery to ESC). A toggle changes the package (whoop / cinewhoop / 5" / 7" / DJI RTF) and greys out or merges parts; for DJI, a translucent "closed box" covers receiver+VTX+camera+FC. Mouse or tap on a part shows its one-line job and its failure mode.

**Interactive widgets:**
1. **Failsafe timeline.** Sliders: failsafe_delay (0.1 s steps, default 1.5 s), failsafe_off_delay, stage 2 type (drop / land / GPS Rescue). Animate: 0-100 ms validation, hold to 400 ms, Stage 1 to t, Stage 2. Show altitude vs time for drop vs land [S3].
2. **Latency budget.** Sliders for packet rate (50-500 Hz), FC loop, motor spin-up, video system. Output: sum in ms and a metre-travelled readout using distance = speed x time (e.g. v in m/s x t in s). At 45 m/s and 10 ms: 0.45 m [S5].
3. **LQI cliff.** Distance slider vs RSSI and LQI curve for 250 vs 500 Hz sensitivity limits (-108 vs -105 dBm [S2]); alarm line at limit + 5-10 dB.
4. **Battery card.** Inputs: cells (S), capacity (mAh), flight time. Outputs: nominal voltage = S x 3.7; energy (Wh) = V x Ah; average power = Wh / hours. Worked example: 4S 1500 mAh = 14.8 V x 1.5 Ah = 22.2 Wh; flown 6 minutes (0.1 h) gives about 222 W average (derived from [S7] numbers).
5. **"What does it do on link loss?"** pick a package (DIY default, DIY with GPS Rescue, Avata 2 RTH, Avata 2 hover) and see the outcome and the preconditions that must hold [S3][S8][S10].

**Demo ideas.** Pull the receiver wire on a props-off bench quad and watch RXLOSS appear in OSD [S3]; arming-prevention beep decoder exercise [S9].

## 9. Best existing learning material (curated)

| # | Resource | URL | Format | Date | Level | Verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How To Get Started With FPV Drone, Ultimate Beginner's Guide, Oscar Liang | https://oscarliang.com/fpv-drone-guide | article | updated 2026-11 (page header) | beginner | GOOD | Overall path: radio, simulator, size choice, system choice, safety rules [S7] | Not India-aware; affiliate site with product picks; long |
| R2 | Quadcopter Hardware Overview, Oscar Liang | https://oscarliang.com/quadcopter-hardware-overview/ | article | created 2013, last edit 2018 | beginner | OUTDATED (parts' roles still fine) | Plain-language role of each part | PDB, PPM and old receiver text is dated [S1] |
| R3 | FPV Drone Latency Explained, Oscar Liang | https://oscarliang.com/fpv-drone-latency/ | article | updated 2026-11 (page header) | intermediate | GOOD | The latency chain and typical ranges [S5] | One author; not lab data |
| R4 | Failsafe, Betaflight wiki | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | current | intermediate | EXCELLENT | Exact failsafe stages and bench test steps [S3] | Written for config users, not beginners; learner needs a gloss |
| R5 | GPS Rescue, Betaflight wiki | https://betaflight.com/docs/wiki/guides/current/GPS-Rescue | docs | current | intermediate | EXCELLENT | Limits and warnings of GPS Rescue [S8] | Same as R4 |
| R6 | Signal Health, ExpressLRS | https://www.expresslrs.org/info/signal-health/ | docs | 2026-11 | beginner-intermediate | EXCELLENT | RSSI vs LQI and sensitivity per mode [S2] | Radio-link only |
| R7 | Arming Sequence & Safety, Betaflight wiki | https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety | docs | current | intermediate | GOOD | Why a quad will not arm [S9] | Reference, not a tutorial |
| R8 | Avata 2 specs and FAQ, DJI | https://www.dji.com/global/avata-2/specs | docs | current | beginner | GOOD (for specs) | What a closed RTF offers, official numbers [S4][S11] | Maker's claims under test conditions |
| R9 | Betaflight Getting Started | https://betaflight.com/docs/wiki/getting-started | docs | current | beginner | GOOD | One-paragraph role of the FC and the preset idea [S14] | Very short |

**Verdict:** existing material is good enough for individual parts (R1, R3-R7) but there is **no single beginner-level, India-aware explainer that shows all three chains together, how each fails, how packaging changes it, and what to learn when**. We should **build** the whole-system anatomy page, the failsafe timeline, the depth map and the answer to question 10, and **link** to Betaflight failsafe and GPS Rescue docs (R4, R5), the ELRS Signal Health page (R6) and Oscar's latency page (R3) as optional deeper reading, each with a one-line "what to look for". GetFPV Learn and Joshua Bardwell videos were not evaluated.

## 10. Open questions

- GetFPV Learn pages (e.g. the cinewhoop vs 5" vs 7" comparison) returned HTTP 403 here; not opened, not cited.
- Joshua Bardwell's and UAV Tech's beginner curricula were not opened; the "essential vs optional" ranking therefore rests mainly on [S7] and [S14].
- Repair-shop evidence on what actually breaks (the brief's preferred source) was not collected in this fast pass.
- Independent measured stick-to-motor latency was not found.
- Whether Avata 2 Failsafe RTH triggers on video loss alone is unresolved.
- Avata 2 takeoff weight with or without battery not verified.
- Typical weights and battery sizes for each class are only partly sourced (whoop about 20 g [S7]; 5-inch 4S 1500 mAh [S7]); full ranges belong to fpv-size-classes and size-weight-performance-ladder.
- No India-specific frequency or legality check was done here.

## 11. Sources

[S1] Quadcopter Hardware Overview, Every Component Explained — Oscar Liang — https://oscarliang.com/quadcopter-hardware-overview/
     Published/updated: 2013-06 created, 2018-04 last edit (undated page header 2026-11) · Accessed: 2026-11-15 · Tier: B
     Supports: roles of RX, ESC, motors, battery, camera, VTX, antenna; carbon blocks 5.8 GHz; cheap packs show voltage sag. Dated wiring details.

[S2] Signal Health — ExpressLRS project docs — https://www.expresslrs.org/info/signal-health/
     Published/updated: 2026-11 (site build 2026-11-14) · Accessed: 2026-11-15 · Tier: A
     Supports: RSSI vs LQI definitions; sensitivity limits (250 Hz -108 dBm, 500 Hz -105 dBm); alarm 5-10 dB above limit.

[S3] Failsafe — Betaflight wiki — https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: undated (current guide) · Accessed: 2026-11-15 · Tier: A
     Supports: 100 ms validation, 300 ms hold, Stage 1 1.5 s default (4.5), Stage 2 options, "send no data", default landing throttle 1000, bench tests.

[S4] DJI Avata 2 Specs — DJI — https://www.dji.com/global/avata-2/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (maker figures)
     Supports: approx. 377 g; 23 min; speeds 8/16/27 m/s; downward and backward visual positioning; O4; latency 24 ms and 40 ms.

[S5] FPV Drone Latency Explained: What It Is and How to Reduce It — Oscar Liang — https://oscarliang.com/fpv-drone-latency/
     Published/updated: page header 2026-11 · Accessed: 2026-11-15 · Tier: B
     Supports: latency 10 ms to over 100 ms; radio 5-25 ms; FC 1-5 ms; analog 10-20 ms; DJI/Walksnail 30-50 ms; motor up to 50 ms; 0.45 m example.

[S6] How to Improve Radio Control Latency for FPV Drones — Oscar Liang (author Daniel Appel) — https://oscarliang.com/improve-radio-control-latency
     Published/updated: older article (OpenTX era), page header 2026-11 · Accessed: 2026-11-15 · Tier: B
     Supports: only that old figures exist and the article needs a refresh; not used for current numbers.

[S7] How To Get Started With FPV Drone, The Ultimate Beginner's Guide — Oscar Liang — https://oscarliang.com/fpv-drone-guide
     Published/updated: page header 2026-11 · Accessed: 2026-11-15 · Tier: B
     Supports: 5-10+ sim hours; 100+ crashes; whoop about 20 g; cinewhoop 3 inch or smaller; 5-inch 4S 1500 mAh about 5-7 min; Avata 2 advice.

[S8] GPS Rescue — Betaflight wiki — https://betaflight.com/docs/wiki/guides/current/GPS-Rescue
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: behaviour sequence; valid Home Point required; 5 Hz minimum, 10 Hz recommended; 30 % stick threshold; 3D mode unsupported; headwinds.

[S9] Arming Sequence & Safety — Betaflight wiki — https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: arming prevention flags and beep codes (NOGYRO, FAILSAFE, RXLOSS, NOT_DISARMED).

[S10] Drone RTH Logic — DJI repair/help centre — https://repair.dji.com/help/content?customId=en-us03400006776&spaceId=34&re=US&lang=en&documentType=artical&paperDocType=paper
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (maker)
     Supports: RTH triggers (user, low battery, signal lost); Avata 2 failsafe RTH after 3.5 s; 50 m backward flight; low-battery forced descent.

[S11] DJI Avata 2 FAQ — DJI — https://www.dji.com/global/avata-2/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (maker)
     Supports: "Does DJI Avata 2 support obstacle avoidance? No."; supports Smart, Low Battery and Failsafe RTH; cannot be used without goggles; Find My Drone.

[S12] Best Cinewhoops in 2026 — Oscar Liang — https://oscarliang.com/cinewhoop
     Published/updated: page header 2026-11 · Accessed: 2026-11-15 · Tier: B
     Supports: prop guards add weight and drag; 1.6/2 inch for under 250 g; 2.5-inch flight time 7-8 min.

[S13] Best Settings for Tiny Whoop Optimal Performance — Oscar Liang — https://oscarliang.com/best-tinywhoop-settings/
     Published/updated: page header 2026-11 · Accessed: 2026-11-15 · Tier: B
     Supports: difficult to notice 150 Hz vs 500 Hz; Crash Recovery helpful on whoops; air mode often disabled in Angle mode.

[S14] Getting Started — Betaflight wiki — https://betaflight.com/docs/wiki/getting-started
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: FC reads sensors, commands ESCs, runs peripherals; tune and filter presets give a good starting point within seconds.

[S15] PID Tuning Guide (Quadcopter and Betaflight cheat sheet) — Betaflight wiki, community-written — https://betaflight.com/docs/wiki/guides/current/PID-Tuning-Guide
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: one pilot's compiled notes (from Bardwell, UAV Tech and others); starts from default settings; freestyle bias stated.

[S16] "My first REAL FPV drone after DJI Avata 2 ... beginner mistakes" — r/fpv post 1x3a2u2 — via tools/reddit.js — https://www.reddit.com/r/fpv/comments/1x3a2u2/my_first_real_fpv_drone_after_dji_avata_2_iflight/
     Published/updated: 2026-10-11 · Accessed: 2026-11-15 · Tier: C
     Supports: anecdote only: wrong prop installation and no onboard footage recorded on a first flight.

[S17] India prohibiting drone imports effectively blocks a giant in China — Business Standard (Bloomberg) — https://www.business-standard.com/article/economy-policy/india-prohibiting-drone-imports-effectively-blocks-a-giant-in-china-122021001637_1.html
     Published/updated: 2022-02-10 · Accessed: 2026-11-27 · Tier: B
     Supports: India banned drone imports in Feb 2022, blocking DJI. Dated: current status not confirmed in a 2026 primary source.

[S18] DJI release announcement for Avata 360 — DJI — https://www.dji.com/media-center/announcements/dji-release-avata-360
     Published/updated: 2026-03-26 · Accessed: 2026-11-27 (search result snippet only, page not opened) · Tier: A (maker)
     Supports: Avata 360 announced 26 Mar 2026.

[S19] Betaflight releases — GitHub — https://github.com/betaflight/betaflight/releases
     Published/updated: 2026-09-16 (2026.6.2) · Accessed: 2026-11-27 · Tier: A
     Supports: latest release 2026.6.2; 2025.12.5 and 4.5.5 also listed.

[S20] ExpressLRS releases — GitHub — https://github.com/ExpressLRS/ExpressLRS/releases
     Published/updated: undated (4.1.0 top of list) · Accessed: 2026-11-27 · Tier: A
     Supports: ExpressLRS 4.1.0 is the newest listed release.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| (none yet) | | | | |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K9 Betaflight failsafe timeline (100 ms, 300 ms, guard 1.5 s in 4.5 / 1.0 s in 4.4) | confirmed | Added that the 1.5 s runs from the last good packet (300 ms hold is inside it) | [S3] |
| K10 Failsafe default drops quad; landing throttle 1000 | confirmed | Added Betaflight's own warning that Landing Mode is hazardous and that Drop is the default | [S3] |
| K11/K12 GPS Rescue: home point, 5 Hz min, 10 Hz best, 30 % stick threshold | confirmed | Added 2 Hz jerky / 1 Hz not allowed, and the 20-sat guide | [S8] |
| K5/K6 ELRS sensitivity (-115/-112/-108/-105 dBm), 5-10 dB alarm | confirmed | None; ELRS site rebuilt 26 Nov 2026 | [S2] |
| K14 Avata 2: 377 g, 23 min, 21 min hover | confirmed | None (maker test-condition figures) | [S4] |
| K18 Avata 2 speeds 8/16/27 m/s; 19 m/s EU cap; 5000 m; ToF 10 m; lux > 15 | confirmed | None | [S4] |
| Avata 2 latency 24 ms (100 fps) / 40 ms (60 fps) | confirmed | None | [S4] |
| K16 Avata 2 Failsafe RTH after 3.5 s; 50 m backward | confirmed | Noted other models use 6 s or 11 s | [S10] |
| K17 Low battery forced descent cannot be cancelled | confirmed | None | [S10] |
| K3/K8 Latency ranges (radio 5-25 ms, FC 1-5 ms, analog 10-20, DJI/Walksnail 30-50, 0.45 m at 45 m/s) | confirmed | None | [S5] |
| K22 5-10 h simulator; "100+ crashes" | uncertain | Sim hours confirmed; "100+ crashes" not on current page, flagged | [S7] |
| K19 whoop about 20 g; K21 5-inch 4S 1500 mAh 5-7 min | uncertain | Not found on current guide; flagged UNCERTAIN | [S7] |
| K24 Carbon blocks 5.8 GHz; VTX without antenna burns | corrected | Carbon claim confirmed; "burns out" not in source, flagged UNCERTAIN (keep the safety advice) | [S1] |
| Latest versions: ELRS 4.1.0; Betaflight 2025.12 | outdated | Betaflight latest is 2026.6.2 (16 Sep 2026); ELRS 4.1.0 still latest | [S19][S20] |
| DJI lineup / Avata 2 as a first buy | outdated | Added Avata 360 (26 Mar 2026); Avata 2 new-sale status UNCERTAIN | [S10][S18] |
| Buying DJI in India (missing from v1) | corrected | Added India drone import prohibition (Feb 2022) and warning; current status UNCERTAIN | [S17] |
