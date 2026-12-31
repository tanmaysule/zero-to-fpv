# GPS, failsafe and recovery: what your drone does when things go wrong

- **Topic ID:** gps-failsafe-recovery
- **Part:** D. FPV systems and components
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

Your drone hears your radio many times a second. When it stops hearing it (you flew behind a hill, a wire came loose, something jammed the radio), its *failsafe* decides what happens next. On a standard Betaflight FPV quad the default is blunt: after about 1.5 seconds without signal the motors stop and the quad falls roughly where it is [S1][S4]. That is deliberate: a falling quad is predictable, while one that keeps flying without you is not. You can instead choose a gentle landing or *GPS Rescue*, which flies the quad home, but only with a working GPS, enough satellites, a correct sense of direction and a clear path. Betaflight's own guide warns that a rescue can fail even when everything is set up correctly [S6]. Betaflight added Altitude Hold and GPS Position Hold in 2025.12 and rebuilt GPS Rescue in 2026.6 (August 2026) [S2][S3]; INAV and DJI have older, more mature return-to-home systems. All of them trust the satellites. If the signals are jammed, the drone cannot navigate; if they are faked (*spoofed*), it may confidently fly the wrong way [S6][S28]. Airliners have logged spoofing along the India–Pakistan border since 2024 [S30]. India's own NavIC system is not received by hobby GPS modules, and in 2026 that does not matter [S21][S24]. Finally, plan for losing the quad: a self-powered buzzer, GPS coordinates on screen and recorded goggle video find most lost quads [S35].

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Betaflight's default Stage 2 failsafe procedure | DROP (disarm, motors stop); alternatives are AUTO-LAND (landing mode) and GPS-RESCUE | VERIFIED | [S1][S4] | 2026-11 |
| K2 | Betaflight default link-loss timing | Last values held to 0.3 s after the last good packet; Stage 1 (idle throttle, centred sticks) until failsafe_delay = 15 (1.5 s); then Stage 2. Minimum safe guard time 0.2 s | VERIFIED | [S1][S4] | 2026-11 |
| K3 | Betaflight re-arming after a failsafe drop | Link must be good for failsafe_recovery_delay = 5 (0.5 s) and the arm switch cycled; no power cycle needed since 4.3 | VERIFIED | [S1][S4] | 2026-11 |
| K4 | INAV default failsafe | failsafe_procedure = LAND (emergency landing) after failsafe_delay = 5 (0.5 s); options DROP, LAND, RTH, NONE | VERIFIED | [S13][S14] | 2026-11 |
| K5 | DJI Avata 2 signal-loss behaviour | Signal Lost Action selectable: RTH, hover or land; with RTH it first flies back 50 m along its route. (The earlier "lands at once if within 5 m of home" could not be found in the manual and is UNCERTAIN.) | VERIFIED | [S19] | 2026-11 (manual v1.0) |
| K6 | DJI Neo 2 failsafe trigger | RC signal lost for more than 6 s triggers Failsafe RTH if Signal Lost Action = RTH (Hover and Landing also selectable) | VERIFIED | [S20] | 2025-12 (manual v1.2) |
| K7 | First Betaflight release with Altitude Hold and Position Hold | 2025.12 (first final build 2025.12.1, published 25 Dec 2025) | VERIFIED | [S3][S5] | 2026-11 |
| K8 | Betaflight Position Hold hardware | GPS essential; magnetometer strongly recommended; barometer optional | VERIFIED | [S7][S41] | 2026-11 |
| K9 | Betaflight hold accuracy in good conditions (2025.12 guide) | Altitude within 0.5–1 m; position within 1–2 m; hold is abandoned if the quad cannot stay within 10 m of its start point | VERIFIED | [S7] | 2025.12 doc |
| K10 | Compass-free Position Hold needs forward flight first | About 50–100 m of straight, pitched-forward flight before the heading is known (2025.12 guide) | VERIFIED | [S7] | 2026-11 |
| K11 | Betaflight 2026.6 rebuilt GPS Rescue | Rebuilt on a new 3D position estimator and the position-hold controller; 2026.6.1 published 2 Aug 2026; 2026.6.2 (current) on 16 Sep 2026 | VERIFIED | [S2][S5] | 2026-11 |
| K12 | Compass use is opt-in in Betaflight 2026.6 | trust_mag defaults to OFF; the compass is ignored for rescue and position hold until set ON | VERIFIED | [S2][S40] | 2026-11 |
| K13 | Failed-rescue behaviour, 2026.6 versus earlier | 2026.6 attempts a controlled descent and shows RESCUE FAIL or HEADING N/A; 4.4–2025.12 disarm after 10–15 s of failed sanity checks (at once in a real failsafe with no home fix) | VERIFIED | [S2][S6] | 2026-11 |
| K14 | Minimum rescue distances in 2026.6 | gps_rescue_min_start_dist and gps_rescue_descent_dist can be as low as 5 m | VERIFIED | [S2] | 2026-11 |
| K15 | GPS Rescue arming gate | Needs a 3D fix and gps_rescue_min_sats satellites (default 8, range 5–50); 10 recommended | VERIFIED | [S6][S38] | 2026-11 |
| K16 | Compass-free heading in Betaflight | Learned from GPS course over ground; needs at least 2 m/s of clean nose-forward flight; home arrow should be correct within 5–10 s (50–80 m) of take-off | VERIFIED | [S6] | 2026-11 |
| K17 | GPS glitches seen in real Betaflight logs | Single-fix jumps of 12–51 m while hovering, and brief drop-outs to zero satellites (one developer's 7-inch quad) | PROBABLE | [S12] | 2026-07 |
| K18 | Betaflight optical-flow hold (2026.6) | Upixel UP-T1-001-Plus flow sensor plus laser rangefinder; range 2.5 cm–12 m; described as ideal for indoor flying | VERIFIED | [S2] | 2026-11 |
| K19 | Betaflight 2026.6 autopilot and waypoints | Experimental, simulation-only; must not be armed on a real aircraft | VERIFIED | [S2] | 2026-11 |
| K20 | INAV 9.1.0 navigation changes | Released 9 Jul 2026: position-estimator fixes for poor or fluctuating GPS; compass-free "point north" heading reset; Galileo and BeiDou on by default; GPS rate default 8 Hz | VERIFIED | [S16][S18] | 2026-11 |
| K21 | INAV RTH safety defaults | Climbs first to at least 10 m; switches to emergency landing if distance from home grows by 500 m, or if the GPS fix is lost | VERIFIED | [S13][S14] | 2026-11 |
| K22 | DJI RTH depends on GNSS | RTH impossible with weak or no GNSS; if GNSS degrades after Failsafe RTH starts, the Avata 2 descends and lands; the Neo 2 may enter ATTI mode and land | VERIFIED | [S19][S20] | 2026-11 |
| K23 | u-blox M10 constellations (chip in most FPV GPS modules) | GPS, GLONASS, Galileo, BeiDou and QZSS on L1; no NavIC; SBAS includes GAGAN | VERIFIED | [S21][S38] | 2026-01 (datasheet R08) |
| K24 | u-blox M10 datasheet performance | Cold-start fix 23–28 s in multi-GNSS modes; hot start 1 s; CEP 1.5 m (static, 24 h) | VERIFIED | [S21] | 2026-01 |
| K25 | A u-blox receiver that does take NavIC | Dual-band NEO-F10N supports NavIC SPS-L5 (an optional GPS+NavIC mode); not used in common FPV modules | VERIFIED | [S22][S39] | 2025-10 (datasheet R05) |
| K26 | NavIC constellation status | 11 satellites launched, 8 functional, 3 broadcasting navigation signals (Lok Sabha reply, 25 Mar 2026); NVS-03 launched 30 Oct 2026, reached geosynchronous orbit 4 Nov 2026 | VERIFIED | [S24][S26] | 2026-11 |
| K27 | GAGAN status | Operational and providing air-navigation services | VERIFIED | [S24] | 2026-03 |
| K28 | GNSS spoofing on the India–Pakistan border (airliner data) | Daily since May 2024; 316 flights spoofed in the Delhi FIR and 492 in the Lahore FIR during 15 Jul–15 Aug 2024 | PROBABLE | [S30] | 2024-09 |
| K29 | Official Indian reports of GNSS interference at airports | Civil Aviation Minister told the Rajya Sabha (written reply, reported 1 Dec 2025) that DGCA has required jamming and spoofing reports since November 2023; reports come from Kolkata, Amritsar, Mumbai, Hyderabad, Bangalore and Chennai airports, and Delhi (IGI) had spoofing on GPS-based approaches to Runway 10. No counts were given in the coverage read. Jammu: not found, UNCERTAIN | PROBABLE | [S47][S48] | 2025-12 |
| K30 | Self-powered buzzer endurance | VIFLY Finder Mini 3 g, up to about 7 h; Finder V2 5 g, up to about 30 h | PROBABLE | [S36] | 2026-08 |

## 3. Detailed findings

### 3.1 What does current Betaflight do by default on link loss, and when should each failsafe action be chosen?

**Two places a failsafe can live.** A receiver can keep sending made-up stick values when the link drops (receiver-based failsafe) or stop sending data so the flight controller notices (flight-controller failsafe). Betaflight strongly advises against the first, because the flight controller then cannot tell anything is wrong [S1]. Current ExpressLRS or Crossfire receivers wired by serial report the loss automatically; only SBUS or PWM outputs need their own setting [S37], and for ExpressLRS SBUS that means "No Pulses" rather than "Last Pos" [S32]. Link details belong to radio-control-link-and-transmitters.

**The default sequence.** The Failsafe guide was written around Betaflight 4.5, and the 2025.12 CLI reference lists the same defaults (failsafe_delay = 15, failsafe_recovery_delay = 5, failsafe_procedure = DROP) [S1][S4]:

| Time after the last good packet | What the quad does |
|---|---|
| 0–0.1 s | Holds the last stick values; no warning yet |
| 0.1–0.3 s | Still holds the last values; RXLOSS appears in the OSD and arming is blocked |
| 0.3–1.5 s | Stage 1 ("guard"): throttle to idle, sticks centred, switches held, PIDs active, so the quad starts to fall |
| 1.5 s | Stage 2: the default procedure, DROP, disarms and stops the motors; !FS! shows in the OSD |

Arithmetic: 0.3 s of held values plus 1.2 s of Stage 1 equals the 1.5 s default guard time [S1]. If the link returns during Stage 1, control returns at once. Stage 2 cannot start in the first 5 s after power-up. After a drop, the link must be good for 0.5 s and the arm switch must be cycled before re-arming; since 4.3 no power cycle is needed, so a quad that came down somewhere awkward can sometimes be re-armed and flown out once you are close enough to regain the link [S1]. A hidden fourth mode, "Just Disarm", disarms immediately if the throttle was low for 10 s before Stage 2 (unless Stage 2 is GPS Rescue). It stops props spinning up when you switch off the radio after landing, but it confuses bench tests [S1].

**What each Stage 2 choice does.**
- *Drop* (default). Simple and predictable; Betaflight notes racers and park fliers use it [S1]. Oscar Liang's beginner guide calls it possibly safer than letting an uncontrolled drone stay airborne [S37].
- *Landing mode* (AUTO-LAND). Applies a fixed throttle for a set time, then disarms. Betaflight calls it potentially hazardous and does not generally recommend it: PIDs stay active, the quad drifts with the wind, the motors may still be running at touchdown and it could come down on people. The default failsafe_throttle of 1000 means throttle off [S1]. With 2025.12 Altitude and Position Hold working, a landing-mode failsafe becomes a controlled descent in place, but GPS Rescue still takes precedence [S7].
- *GPS Rescue*. Climbs, turns towards home, flies home, descends, lands and disarms on touchdown [S6]. It needs a GPS, and Stage 1 must be set to Angle mode and hover throttle; otherwise the quad can fall during Stage 1, which over water may end the flight before the rescue starts [S1][S6]. After a real link loss, control returns only when the link has been good for 0.5 s *and* you move roll or pitch more than 30° from centre. Betaflight warns not to wiggle the sticks until your video is back [S1][S6]. There is no rescue in 3D mode [S6].

**When to choose which.** This table is the researcher's synthesis of the cited guidance, not a quotation:

| Situation | Suggested Stage 2 | Why |
|---|---|---|
| First months, tiny whoops, indoors, parks, near trees or buildings | Drop (default) | Predictable; Oscar Liang advises against GPS Rescue in abandoned buildings, forests, stadiums and indoors, where a climbing, straight-line return hits obstacles [S38][S37] |
| Open terrain beyond easy walking distance, GPS fitted and tested | GPS Rescue | Brings the quad back towards you, but only after repeated switch tests [S6][S38] |
| Over water | GPS Rescue if thoroughly tested; otherwise accept that a drop is a loss | A low Stage 1 throttle can put the quad in the water before the rescue begins [S6] |
| Where GNSS may be jammed or spoofed | Drop (Betaflight), LAND or DROP (INAV), Land (DJI) | Outcome does not depend on satellite positions (section 3.7) |
| Testing, finding hover throttle | Landing mode, for that purpose only | Betaflight's own advice [S1] |

**INAV and DJI defaults** (table 4.2). INAV defaults to LAND after a 0.5 s guard: the quad levels and descends, at a controlled rate if altitude sensors work, otherwise at a fixed throttle [S13][S14]. DJI's Avata 2 and Neo 2 let you choose return to home, hover or land [S19][S20].

### 3.2 How mature are GPS Rescue (2026.6), Position Hold and optical-flow hold compared with INAV 9.x and DJI RTH?

**Betaflight timeline.** GPS Rescue has existed through several firmware generations; Betaflight keeps separate guides for versions before 4.1, for 4.1–4.3 and for 4.4 onwards [S1][S6]. Altitude Hold and Position Hold arrived in 2025.12, together with collision detection and auto-disarm on landing impact; the first final build, 2025.12.1, was published on 25 December 2025 [S3][S5]. Betaflight 2026.6 (2026.6.1 published on 2 August 2026; 2026.6.2 on 16 September 2026) rebuilt GPS Rescue on a new 3D position estimator that fuses GPS, accelerometer, optical-flow and rangefinder data, and on the position-hold control code [S2][S5].

**What the 2026.6 rebuild changed** [S2][S11][S12]:
- The rescue comes home in a straight line, corrects for wind on both pitch and roll and descends smoothly. It shares its tuning with Position Hold, so tuning one improves the other.
- The compass became opt-in. trust_mag defaults to OFF, and until you set it ON after checking orientation and calibration, Betaflight ignores the compass for rescue and hold. Without a trusted compass, the quad must fly cleanly nose-forward for a while so its heading can be calibrated from the GPS course over ground. The developer's pull request calls the setting mag_trust; the release notes and later guides use trust_mag [S2][S11][S40].
- The minimum start and descent distances can now be as low as 5 m.
- If a rescue goes wrong, the firmware attempts a controlled descent and shows RESCUE FAIL or HEADING N/A. Earlier versions disarmed after the sanity checks had failed for 10–15 s, and at once in a real failsafe with no home fix [S2][S6].
- Several old rescue settings were removed, including gps_rescue_max_angle and gps_rescue_use_mag. Stick input during Position Hold now requests a speed instead of dropping the quad into Angle mode [S2].
- Position Hold now tolerates a single bad GPS fix: an excursion must last 1 s before it counts, the hold re-anchors once, and a genuine fly-away still fails and levels the wings [S12].
- GPS Position Hold now waits for a valid heading before engaging, and the setting that allowed hold without a compass was removed [S2].
- Optical-flow position and altitude hold works with one sensor (Upixel UP-T1-001-Plus, 2.5 cm–12 m), selected with poshold_position_source (AUTO, GPS_ONLY or OPTICALFLOW_ONLY) [S2].
- The new autopilot and waypoint missions are simulation-only and must not be armed on a real aircraft [S2].

**The documentation lags the firmware.** Betaflight's GPS Rescue guide still describes 4.4–2025.12 behaviour, including settings that 2026.6 removed and the old disarm outcomes [S6]. The Position Hold guide is the 2025.12 "draft v1.1" and still describes the compass-free switch that 2026.6 removed [S7][S2]. Oscar Liang's GPS Rescue tutorial still recommends 4.5 and describes the removed maximum-pitch-angle setting [S38]. For 2026.6 behaviour, the release notes are the authority [S2].

**INAV.** INAV is navigation-first firmware: return to home, position hold and waypoint missions are its core features [S44]. Its failsafe return has more independent safety checks. By default it climbs first to at least 10 m, switches to an emergency landing if the distance from home grows by 500 m (meant to catch fly-aways), and lands if the GPS fix is lost during the return; an option makes it climb to the return altitude before landing when GPS is poor [S13][S14]. Compass-free multirotor navigation arrived in INAV 7.1 (1 April 2024), with a public warning that a compass is still strongly advised [S17]. INAV 9.0 (17 January 2026) improved compass-free heading estimation. INAV 9.1.0 (9 July 2026) improved the position estimator for poor or fluctuating GPS, let compass-free quads reset their heading by pointing north before take-off, enabled Galileo and BeiDou by default, set the GPS rate to 8 Hz and added an OSD warning for compass-induced circling (toilet-bowling) [S16][S17][S18]. INAV already supported optical-flow and rangefinder sensors (such as the MTF-01) for position and altitude hold by 2024, so Betaflight's optical-flow hold is catching up rather than leading [S43]. INAV 10.0 is at release candidate 2 (29 September 2026) [S17]. INAV's own Navigation.md and Failsafe.md still say a compass (and, for multirotors, a barometer) is required, which no longer matches the release notes [S13][S15][S17].

**DJI.** Return to home is integrated and automatic. The home point is recorded at take-off once GNSS is strong, the return altitude is set before flight, and there are three triggers: you, a low battery and signal loss [S19][S20]. On the Avata 2, obstacles cannot be detected or avoided during the return. On signal loss it first flies back 50 m along its route; return is impossible with weak GNSS; and if GNSS weakens after a failsafe return has started, it descends and lands [S19]. The Neo 2 plans an Advanced RTH path with its vision system and forward LiDAR when the light allows. Otherwise it brakes, hovers and falls back to a simpler return (retracing up to 50 m of its route first), and if positioning fails it may enter ATTI mode and land [S20].

**Assessment** (researcher's judgement from release dates and documented safety features, not measured reliability). As of 15 November 2026, Betaflight's hold modes have been in final releases for about 10.7 months (325 days since 25 December 2025) and the rebuilt rescue for about 3.4 months (105 days since 2 August 2026). INAV's navigation has years of field use and more independent fly-away checks; DJI's return is the most automated but closed, and its manuals say little about spoofed GNSS. On documented safety layers, DJI and INAV rank ahead of Betaflight 2026.6, which ranks ahead of 4.5 and 2025.12. All depend on trustworthy GNSS (section 3.7).

### 3.3 What hardware do the hold modes need, and what can go wrong (wrong heading, fly-away)?

**GPS module basics.**
- *What it does.* A small receiver with a ceramic patch antenna works out its position from the timing of satellite signals. A 3D fix needs at least four satellites [S38]. More satellites and a better spread across the sky (lower PDOP, which Betaflight can show on the OSD) give a steadier position [S6][S39].
- *Chips.* Most FPV modules use a u-blox M8, M9 or M10 chip. The M10 is the newest, tracks four constellations at once and costs about the same as an M8 [S38]. The M10 datasheet gives a cold-start fix in 23–28 s in multi-constellation modes at lab signal levels, a 1 s hot start and a 1.5 m CEP when static [S21].
- *Real modules.* In Oscar Liang's 2026 test of 22 modules at one clear site with no video transmitter on, most M10 modules reached 8 satellites from a cold start in 33–70 s and tracked 14–33 satellites after 5 minutes; M10 modules cost US$9.5–30 at the lowest AliExpress prices (details in table 4.4) [S39]. Physically larger modules generally lock faster and see more satellites [S39][S6].
- *Faster fixes.* Modules with a backup battery re-acquire faster after a battery swap [S6][S38]. Betaflight 2026.6 adds u-blox AssistNow Autonomous (gps_ublox_enable_ana = ON) [S2], which the datasheet rates at a 3–4 s fix [S21].
- *Settings.* Use the u-blox (UBX) protocol rather than NMEA, 10 Hz and 57600 baud; packet loss has been seen at 115200 baud, NMEA modules often update only once a second, and an 8k4k loop rate leaves CPU headroom where 8k8k may not [S6][S8]. Use a hardware UART, not SoftSerial [S38][S41], and power the GPS together with the flight controller [S6].
- *Placement.* Mount it on top with a clear view of the sky, patch antenna facing up and nothing conductive (carbon, wires, metal) over it, as far as possible from the video transmitter, HD camera and receiver antennas; a mast or the battery strap works [S8][S38]. Tilting the quad 45° should not lose many satellites, and a still module should not report speeds above 0.25 m/s [S6]. Oscar Liang suggests USB-powered "4V5" pads so the GPS can search while the video transmitter is off, avoiding overheating and interference while you wait [S38].
- *Compass (magnetometer).* It is optional for Betaflight GPS Rescue but, since 2026.6, strongly recommended wherever a reliable rescue matters [S2][S11]. Mount it away from power wires, motors and ESCs, confirm its orientation, calibrate it and set the local magnetic declination (2025.12 limits the value to ±30°) [S9][S8]. Betaflight's older rescue guide says that on most 5-inch or smaller quads a compass is too noisy to help, and should be used only if logs show clean data [S6]. Oscar Liang advises recalibrating when you travel far from home [S42].
- *Barometer.* Optional. It can improve altitude control and landings on short flights, but it errs in gusts, with temperature and speed changes and close to the ground [S6][S7][S38].

**Documented failure modes** (mode-by-mode requirements are in table 4.3):
1. *Wrong heading*, the commonest cause of a bad return. Without a compass, the heading comes from GPS course over ground and needs at least 2 m/s of straight flight; a rescue started before that may fly 50–80 m the wrong way before turning back [S6]. The 2026.6 developer note says that without a compass, forward-flight calibration or optical flow, a rescue is very likely to fail and Position Hold may fly away [S11]. Betaflight's Position Hold guide warns that a false compass or corrupted GPS heading can make the quad tilt hard, circle or fly away at speed [S7]. Spinning the quad on take-off can corrupt the heading estimate [S38].
2. *Crosswind confusion.* When the nose points one way but the wind pushes the quad another, a GPS-derived heading is wrong; a strong headwind can stop the return making progress [S6].
3. *Compass problems.* A miscalibrated or noisy compass is worse than none, which is why trust_mag defaults to OFF [S2][S40]. A bad compass causes circling, which INAV 9.1 now warns about [S16]. Oscar Liang reports that about one in three GPS-plus-compass modules he has tested had a faulty compass (the author's own experience) [S42].
4. *GPS glitches.* A developer's logs showed single-fix jumps of 12–51 m and brief drop-outs to zero satellites. Before 2026.6, either ended Position Hold at once [S12].
5. *Altitude errors.* GPS altitude drift can cause a hard landing without disarming, or a wrong return height; there is no absolute-altitude check while flying home [S6].
6. *Obstacles.* Betaflight's rescue flies a straight line at the chosen altitude (default MAX_ALT: the highest altitude reached in the flight plus an initial climb) with no obstacle sensing [S6]. The DJI Avata 2 cannot detect obstacles during RTH [S19]. Terrain-specific return heights belong to mountain-and-long-range-flying.
7. *Home-point mistakes.* Betaflight sets home at every arm unless gps_set_home_point_once is ON, so if you disarm and re-arm elsewhere, the rescue flies to the new point. Arming without a fix means a rescue cannot fly home at all [S6]. DJI's home point can be inaccurate near tall buildings or with weak GNSS [S19].
8. *Optical-flow limits.* Flow sensors need light and surface texture; the MTF-01, for example, needs more than 60 lux, and its rangefinder covers 0.02–8 m [S43]. DJI lists monochrome, reflective, dim, wind-blown-grass and water surfaces as problems for vision positioning [S19].
9. *Processing and update rate.* An 8k8k loop can overload during a rescue, and 1 Hz GPS data is too slow for a smooth return [S6].

### 3.4 How should failsafe be tested safely (props off, then in the field)?

**On the bench, propellers off** [S1][S6][S37]:
1. In the Receiver tab, confirm what the receiver shows when the link is lost.
2. Simulate link loss by switching off the radio's transmitter module in its menu; this is Betaflight's recommended method. Do not power the radio off, because many radios refuse to start unless every switch is off [S1][S6].
3. *Stage 1 test:* temporarily set the guard time to 10 s, Stage 2 to Drop and a hover-like Stage 1 throttle. Arm, raise the throttle and cut the link. The motors should hold for about 0.3 s, drop to the Stage 1 value and disarm at 10 s, with RXLOSS on the OSD. Repeat, restoring the link within Stage 1, and check that the sticks respond at once. Then restore the 1.5 s default [S1].
4. *Stage 2 Drop test:* with default settings, arm, blip the throttle and cut the link; the motors should stop after 1.5 s [S1].
5. Avoid the "Just Disarm" trap by raising the throttle shortly before you cut the link [S1].
6. If you use a failsafe or rescue switch, check in the Modes tab that it triggers and that flipping it back returns control [S38].

**In the field** [S1][S6][S38]:
1. Choose an open area with no people and soft grass. Get a solid home lock: at least 8 satellites, preferably 10, then wait about 30 s for the altitude to settle [S6][S38].
2. Set a failsafe switch to STAGE1 to emulate the whole sequence (or STAGE2 to skip Stage 1). Do not share its channel with any other mode, and remove it from the Modes tab when testing is done [S6][S38].
3. Fly 50–100 m out at low height, flip the switch and watch the OSD show the rescue. Check that the home arrow points home within 5–10 s; flip the switch back at once if it does not [S6][S38].
4. Repeat many times. Only then test a real link loss by disabling the radio's transmitter module; when the link returns, wait for video, then move roll or pitch past 30° [S6].
5. For landing mode, hover about 1 m over soft ground and plan how you will restore the link if the quad climbs [S1].
6. Before every flight where the rescue matters, do a quick switch test at close range [S6].

INAV works the same way: a FAILSAFE aux mode triggers failsafe for testing. INAV warns that a landed but still armed quad can spin up its props when failsafe triggers, especially with RTH [S13]. On DJI drones, set the return altitude before every flight [S19][S20]; trying RTH from a short distance in an open area is a sensible first check (researcher's suggestion).

### 3.5 Which lost-drone tools work (self-powered buzzer, OSD coordinates, DVR, trackers)?

Physical recovery, personal safety and the recover-or-abandon decision belong to crashes-maintenance-repair. This section covers only the electronics and data that tell you *where* the quad is.

Table 4.5 compares the tools; the essentials:
- *Flight-controller beeper.* Betaflight beeps automatically while the link is lost, so switching your radio off after a crash makes a powered quad beep; a BEEPER switch or a held disarm stick also works as a locator [S10]. Expect to hear it within roughly 50 m, and only while the LiPo stays connected, which hard crashes often prevent [S35][S36].
- *DShot beacon.* The motors beep; no extra hardware, but audible only within a few metres [S35][S36].
- *Self-powered buzzer.* Its own battery charges in flight and takes over when main power disappears: VIFLY Finder Mini 3 g (up to about 7 h), Finder V2 5 g (up to about 30 h), or a stand-alone motion-triggered beacon (about 30 h) that suits camera drones [S36]. Oscar Liang rates it one of the best low-cost recovery upgrades for long-range builds [S35].
- *Last GPS coordinates.* Put latitude and longitude on the OSD so they are in the goggle recording, read them on the radio's telemetry screen or log them on the radio; the last fix may lag the crash point [S35]. Blackbox logs also record raw GPS data [S7].
- *DVR review.* Record every flight and replay the last seconds for landmarks and direction of travel [S35]. DJI goggles add Camera View Before Loss (the cached 30 s before signal loss), ESC beeping and the DJI Fly app's Find My Drone [S19].
- *Signal-strength hunting.* EdgeTX's official SD-card pack includes Model Locator by RSSI scripts for colour and monochrome radios [S33]. Start at low transmitter power (for example 10 mW), turn slowly to find the strongest direction and lower the power as you close in; analog goggle RSSI with a directional antenna works similarly. Both need the quad's electronics still powered [S35].
- *Trackers.* An AirTag (2nd generation) weighs 11.8 g, runs over a year on a user-replaceable CR2032 cell and has no GPS: nearby Apple devices in the Find My network relay its location [S34]. It works where people pass and poorly in remote fields, forests and mountains [S35].
- *Recommended stack.* For a valuable long-range quad: a self-powered buzzer, GPS Rescue, GPS-coordinate logging and DVR, because each fails in a different way [S35].

**Search technique (data side).** Note the time, replay the DVR before walking anywhere, take the last coordinates to a map app, and allow for distance travelled after the last update (speed × telemetry delay, plus tumbling). Close in with the RSSI locator or by listening for the buzzer [S35].

### 3.6 Do common GPS modules support NavIC and GAGAN, and does it matter?

**Datasheet answer.** The u-blox M10, the chip in most current FPV GPS modules, receives GPS/QZSS L1C/A, Galileo E1, GLONASS L1OF and BeiDou B1I/B1C. NavIC is not among its supported systems [S21][S38]. Its SBAS support covers EGNOS, GAGAN, MSAS, WAAS, KASS and SouthPAN, and SBAS works only when GPS is enabled [S21]. u-blox's M8 and M9 product pages likewise list GPS, GLONASS, Galileo and BeiDou (with QZSS), and no NavIC [S23]. u-blox's dual-band NEO-F10N does support NavIC on L5 (1176.45 MHz) as an optional "GPS+NavIC" mode [S22], but FPV modules are built on M8, M9 or M10 chips [S38][S39].

**Firmware.** Betaflight's SBAS options include GAGAN; the 2025.12 CLI reference lists NONE as the default, though the older GPS guide says AUTO [S4][S8]. The GPS Rescue guide warns that SBAS can make GPS data unreliable in some regions and suggests turning it off if that happens [S6]. INAV also offers GAGAN, with NONE as default [S14]. Neither firmware has a NavIC option: Betaflight exposes a Galileo switch (OFF by default in 2025.12), and INAV has Galileo, BeiDou and GLONASS switches [S4][S14].

**NavIC status.** NavIC covers India and about 1,500 km around it, with a designed accuracy better than 20 m [S27]. On 25 March 2026 the government told the Lok Sabha that 11 NavIC satellites had been launched, 8 were functional and only 3 were broadcasting navigation signals [S24]. IRNSS-1F's atomic clock stopped on 13 March 2026, at the end of its 10-year design life [S25]. NVS-03, carrying L1, L5 and S-band signals, was launched on 30 October 2026 and reached geosynchronous orbit on 4 November 2026 in normal health [S26]. Three broadcasting satellites are fewer than the four a receiver needs for a 3D fix [S38]. NVS-03 would make four once in service; as of 27 November 2026 no ISRO statement confirming that it is in navigation service was found (ISRO's 4 November note reports orbit only) [S26].

**GAGAN status.** GAGAN, India's satellite-based augmentation system, is operational for air navigation [S24].

**Does it matter for an FPV pilot? No, not in 2026.** Hobby modules cannot receive NavIC, NavIC alone could not provide a fix for much of 2026, and a multi-constellation M10 already tracks 14–33 satellites in tests [S39]. Enabling more constellations (Galileo in Betaflight; Galileo and BeiDou are default in INAV 9.1) matters more [S6][S16]. GAGAN is available but off by default in both firmwares, and Betaflight treats SBAS as a possible source of trouble rather than a requirement [S4][S6][S14].

### 3.7 Where in India has GNSS interference been officially reported (dates and figures), how do jamming and spoofing affect each return or hold mode, what are the symptoms, and which failsafe setting is safest where GNSS cannot be trusted?

**Jamming and spoofing.** Jamming is radio noise that stops a receiver locking on to satellites. Spoofing broadcasts counterfeit satellite signals so the receiver computes a wrong position, altitude, speed and time. Jamming is usually obvious at once; spoofing is harder to detect and riskier, and misleading positions can persist after leaving the affected area (EASA, July 2026) [S28]. Almost all spoofing that affects airliners is linked to conflict zones, where it is used against drones; police and security agencies also use counter-drone systems that jam or spoof GPS at events, borders and sensitive sites to force drones down [S30]. A US interagency advisory likewise lists radio and GPS jamming and spoofing among drone-mitigation techniques [S29]. This dossier gives no counter-measure detail; where such systems are reported in India belongs to india-police-orders-and-security-areas.

**What is reported for India (dated).**
The dated list for the destination atlases is table 4.6. In short:
- The OPSGROUP GPS Spoofing WorkGroup report (6 September 2024; airliner ADS-B data from SkAI and ZHAW) found daily spoofing on the India–Pakistan border since May 2024, mostly north-west of New Delhi and around Lahore, with false positions placed along the border line. In 15 July–15 August 2024 it counted 316 spoofed flights in the Delhi FIR and 492 in the Lahore FIR, both among the 12 most affected FIRs it listed, and it says the true numbers are probably higher [S30]. Over those 32 days that is about 9.9 flights a day (Delhi) and 15.4 (Lahore).
- GPSJam's FAQ, current on 15 November 2026, lists the area around Lahore among the regions that frequently show interference, probably linked to drone warfare [S31].
- Official source (Civil Aviation Minister's written reply in the Rajya Sabha, reported 1 Dec 2025): DGCA has required jamming and spoofing reports since November 2023, and GNSS interference reports arrive from Kolkata, Amritsar, Mumbai, Hyderabad, Bangalore and Chennai airports; Delhi's IGI airport had spoofing on GPS-based approaches to Runway 10 [S47][S48]. No incident counts were found in the coverage read, and the brief's Jammu lead is still **not verified**. The primary Parliament text was not opened (section 10).
- No report was found for the Thar, the Rann of Kutch or any Himalayan destination. That means "unknown", not "clear".
- Aircraft data overstate what a low drone sees: airliners have line of sight to far more distant sources, and a red map cell can reflect a short episode within 24 hours [S31]. A drone near a source can still be affected.

**How interference affects each return and hold mode:**

| Mode | GNSS jammed (no fix) | GNSS spoofed (false fix) |
|---|---|---|
| Betaflight GPS Rescue 4.4–2025.12 | No home fix at the start of a real failsafe: immediate disarm; satellites below half the minimum for a cumulative 10 s: disarm [S6] | Betaflight warns that false or erratic GPS data can send the quad the wrong way with no way of knowing, and can fool the sanity checks [S6] |
| Betaflight GPS Rescue 2026.6 | A failing rescue attempts a controlled descent and shows RESCUE FAIL; the no-fix-at-start case is not described [S2] | Same warning applies; nothing in the 2026.6 notes detects spoofing [S2][S6] |
| Betaflight Position and Altitude Hold | Position Hold will not work without a 3D fix (POSHOLD FAIL); during a brief drop-out the quad drifts blind, and 2026.6 re-anchors when the fix returns [S7][S12] | A slowly moving false position would be "held", moving the real quad (inference); a sudden large jump trips the 1 s fence [S12] |
| INAV RTH and POSHOLD | Emergency landing after a short timeout if the GPS fix is lost [S13] | The 500 m abort check uses the receiver's position, so a plausible false position may not trigger it (inference consistent with [S6][S28]) |
| DJI RTH (Avata 2, Neo 2) | Return impossible; descends and lands, or drifts in ATTI mode if vision positioning is unavailable [S19][S20] | Not documented by DJI; a false fix could misdirect RTH or hover (inference consistent with [S28]) |
| Any quad, radio-link jamming | Link loss triggers failsafe; if Stage 2 is a GNSS return and GNSS is also jammed, see above | — |

**Symptoms a pilot can see.** Items marked *inference* are the researcher's translation of aviation guidance to drones.
- *Jamming:* satellite count falling towards zero, fix lost, GPS warnings, home arrow and distance frozen or missing; Betaflight blocks arming when GPS Rescue is enabled and satellites are below the minimum [S6]. DJI's GNSS icon turns orange (weak) or red (very weak) [S19].
- *Spoofing:* satellite count can look normal while position, altitude or ground speed jump or drift. Signs include ground speed shown while you hover, home distance changing while the quad is still, a home arrow pointing the wrong way, and wrong time or date. EASA lists misleading position, altitude, ground speed and time as spoofing effects [S28]; applying them to an FPV OSD is inference. Betaflight 2026.6's HEADING N/A, RESCUE FAIL and position-hold readiness warnings, and INAV 9.1's circling warning, are the firmware's own alerts [S2][S16][S40].
- *Radio-link jamming (inference):* link quality collapses at short range, RXLOSS appears and video breaks up together.

**Safest settings where GNSS cannot be trusted** (researcher's synthesis of the behaviours above):
1. Make the failsafe GNSS-free. Use Betaflight's default DROP (avoid landing mode for the reasons in 3.1), INAV's LAND or DROP rather than RTH, and DJI's Signal Lost Action set to Land rather than RTH [S1][S13][S19][S20]. INAV's LAND does not navigate horizontally (it levels and descends), but its descent control can still use GPS altitude, which INAV blends with the barometer by default [S13][S14].
2. Do not engage GPS Rescue, Position Hold or Altitude Hold by switch; fly Angle or Acro yourself.
3. Fly only where a drop harms no one, and stay close enough to see the quad.
4. If symptoms appear, take manual control and land.

Why: a GNSS-free failsafe brings the quad down near where the link was lost, which is also where your last OSD coordinates point. A spoofed return can fly it towards a false "home", and the OPSGROUP data place false positions along the border line itself [S30], so a misdirected return near the border could cross restricted ground (inference). Whether you may fly near the border at all is decided by india-airspace-map-zones and india-police-orders-and-security-areas; terrain-specific planning belongs to mountain-and-long-range-flying.

## 4. Data tables

### 4.1 Versions and documents relevant to this topic (as of 15 Nov 2026)

| Item | Version and date | What changed for this topic | Sources |
|---|---|---|---|
| Betaflight 4.5 | 4.5.0 on 28 Apr 2024; 4.5.5 on 28 Jun 2026 (maintenance) | Failsafe timings as documented (1.5 s guard, 0.5 s recovery) | [S1][S5] |
| Betaflight 2025.12 | RC1 on 6 Oct 2025; 2025.12.1 on 25 Dec 2025; 2025.12.5 on 28 Jun 2026 | Altitude Hold, Position Hold, collision detection, landing auto-disarm | [S3][S5] |
| Betaflight 2026.6 | RC1 on 27 Jun 2026; 2026.6.1 on 2 Aug 2026; 2026.6.2 on 16 Sep 2026 (current) | GPS Rescue rebuilt; trust_mag; optical-flow hold; AssistNow Autonomous; heading required before GPS hold; simulation-only autopilot | [S2][S5] |
| INAV 7.1 | 1 Apr 2024 | Compass-free multirotor navigation, with a warning to fit a compass | [S17] |
| INAV 9.0.0 | 17 Jan 2026 | Better compass-free heading estimation | [S17] |
| INAV 9.1.0 | 9 Jul 2026 (current stable) | Position estimator for poor GPS; north-reset heading; Galileo and BeiDou on by default; circling warning | [S16][S18] |
| INAV 10.0 | RC2 on 29 Sep 2026 (not final) | Terrain-following altitude from SD-card data; per-constellation signal OSD element | [S17] |
| DJI Avata 2 manual | v1.0 (© 2024; file dated Jan 2025) | Return-to-home rules used here | [S19] |
| DJI Neo 2 manual | v1.2 (Dec 2025) | Return-to-home rules used here | [S20] |

### 4.2 Failsafe at a glance

| | Betaflight 2026.6 (default) | INAV 9.1 (default) | DJI Avata 2 | DJI Neo 2 |
|---|---|---|---|---|
| Detects loss | RXLOSS after 0.1 s; Stage 2 at 1.5 s | 0.5 s guard | RC or video signal loss (delay not stated) | RC loss for more than 6 s |
| Default action | Drop | LAND (emergency landing) | Not stated in the manual | Not stated in the manual |
| Options | Drop, landing mode, GPS Rescue | DROP, LAND, RTH, NONE | RTH, hover, land | RTH, Hover, Landing |
| Getting control back | Drop: re-arm after 0.5 s of good link; Rescue: move a stick more than 30° | Re-arm locked until 30 s of good link | Cancel RTH with the lock button | Advanced RTH continues even if the RC link returns; cancel in the app or with the button |
| GNSS lost during the return | 2025.12 and earlier: disarm after time-outs; 2026.6: controlled-descent attempt | Emergency landing | Descends and lands | May enter ATTI mode and land |
| Sources | [S1][S2][S4][S6] | [S13][S14] | [S19] | [S20] |

### 4.3 Hold and rescue modes: requirements and failure modes (single owner)

| Mode | Needs | Refuses or aborts when | Documented failure modes | Sources |
|---|---|---|---|---|
| Betaflight Altitude Hold (2025.12 onwards) | Altitude source: GPS with many satellites (some low on the horizon) and/or barometer; accurate hover_throttle; ALTITUDE_HOLD in the firmware build | Cannot be armed in this mode | Drops or climbs on engagement if hover throttle is wrong; barometer errors in gusts, temperature changes and near the ground; overshoot if engaged during a fast drop | [S7] |
| Betaflight Position Hold, GPS (2025.12 onwards) | GPS 3D fix; trusted, calibrated compass or a forward-flight heading; calibrated Angle mode; POSITION_HOLD build option | No fix, no valid heading or unhealthy compass (POSHOLD FAIL); cannot hold within 10 m (2026.6: 1 s grace and one retry) | Tilts, circles or flies away with a bad heading; 12–51 m single-fix jumps; hard stops from speed | [S2][S7][S11][S12] |
| Betaflight optical-flow hold (2026.6) | Upixel UP-T1-001-Plus on a UART at 115200 baud; quality and range thresholds | Low flow quality or out of range (2.5 cm–12 m) | Needs light and texture; vision-type sensors struggle over water and plain, shiny or dark surfaces | [S2][S19][S43] |
| Betaflight GPS Rescue (2026.6) | Satellites at or above the minimum plus a home fix; Stage 1 set to Angle and hover throttle; hover throttle set; trimmed level; heading from trusted compass or forward flight; not 3D mode; UBX at 10 Hz | Too few satellites or no home fix blocks arming; failed checks lead to a controlled descent | Wrong initial heading; headwinds; altitude drift; obstacles in the straight-line path; SBAS trouble in some regions | [S2][S6] |
| INAV RTH and POSHOLD (9.1) | GPS fix (gps_min_sats 6) and accelerometer; compass strongly advised (docs still say required); barometer for multirotors per docs | Arming blocked without a fix when navigation modes are set (bypass possible); GPS lost leads to emergency landing; distance up 500 m leads to emergency landing | Circling with a bad compass (warning added in 9.1); compass-free quads need forward flight or a north reset | [S13][S14][S15][S16][S17][S18] |
| DJI RTH (Avata 2, Neo 2) | Home point recorded with strong GNSS; RTH altitude set; vision system for Neo 2's Advanced RTH | Weak GNSS: no RTH; GEO zones stop it (Avata 2 hovers) | Avata 2 cannot avoid obstacles during RTH; wind; inaccurate home near tall buildings; ATTI drift | [S19][S20] |

### 4.4 GPS module numbers

| Parameter | Value | Sources |
|---|---|---|
| u-blox M10 constellations | GPS, GLONASS, Galileo, BeiDou, QZSS (L1); four at once | [S21] |
| u-blox M10 SBAS | EGNOS, GAGAN, MSAS, WAAS, KASS, SouthPAN | [S21] |
| NavIC support | None on M8, M9 or M10; NEO-F10N (L1/L5) supports NavIC on L5 | [S21][S22][S23] |
| Cold-start fix (datasheet, lab signals) | 23–28 s multi-GNSS; 27–56 s single-GNSS | [S21] |
| Hot start / AssistNow Autonomous | 1 s / 3–4 s | [S21] |
| Static accuracy (CEP, 24 h) | 1.5 m multi-GNSS | [S21] |
| Maximum navigation rate | 3–10 Hz by default depending on constellation mix; up to 20 Hz in a high-performance configuration | [S21] |
| Time to 8 satellites from cold, real FPV modules (Apr 2026 test) | Most M10 modules 33–70 s; smallest 12 mm module 2 min 7 s; cheap unbranded module 4 min 4 s | [S39] |
| Satellites after 5 minutes | 14–33 for most M10 modules; 11 for the smallest 12 mm module | [S39] |
| Price (lowest AliExpress, 2026) | US$9.5–30 for M10 modules; ₹ prices not researched | [S39] |
| Betaflight recommended GPS settings | UBX, 10 Hz, 57600 baud, 8k4k loop | [S6][S8] |
| "Good module" benchmark (Betaflight) | About 20 satellites within a couple of minutes from cold; 10–12 in the fix; speed below 0.25 m/s when still | [S6] |

### 4.5 Lost-drone tools

| Tool | Works if the LiPo is ejected? | Useful range | Weight and cost | Notes | Sources |
|---|---|---|---|---|---|
| Flight-controller beeper | No | About 50 m | 0.7 g (mini); cheap | Beeps automatically on link loss; 86–89 dB at 20 cm | [S10][S35][S36] |
| DShot motor beacon | No | A few metres | No extra weight | Quieter; cannot sound alarms in flight | [S35][S36] |
| Self-powered buzzer | Yes | Hearing range | 3–5 g; about 7–30 h | Charges in flight | [S35][S36] |
| Stand-alone motion beacon | Yes | Hearing range | About 30 h per USB-C charge | No soldering; suits camera drones | [S36] |
| GPS coordinates on the OSD (in DVR) | Yes (recorded before loss) | Anywhere | Needs a GPS | Last fix may lag the crash point | [S35] |
| Radio telemetry and logs | Yes (last received value) | Anywhere | Needs GPS and telemetry | Few decimals on screen; log for precision | [S35] |
| DVR review | Yes | Anywhere | Free | Landmarks and direction of travel | [S35] |
| EdgeTX Model Locator by RSSI | No | Radio range | Free script | Lower transmitter power as you close in | [S33][S35] |
| Analog video RSSI with a directional antenna | No | Video range | — | Point the antenna to find the peak | [S35] |
| AirTag (2nd generation) | Yes (own CR2032) | Wherever Apple devices pass | 11.8 g | No GPS; weak in remote areas; heavy for micros | [S34][S35] |
| DJI built-ins | Partly | — | Built in | Camera View Before Loss (30 s cache), ESC beeping, Find My Drone | [S19] |

### 4.6 GNSS interference: dated list of reported areas (for the destination atlases)

| # | Area as named by the source | Kind | Date or period | Evidence | Confidence | Suggested use |
|---|---|---|---|---|---|---|
| G1 | India–Pakistan border: areas north-west of New Delhi and around Lahore (Delhi and Lahore FIRs); false positions along the border line | Spoofing, daily | Since May 2024 (report dated 6 Sep 2024) | OPSGROUP WorkGroup report, airliner ADS-B data [S30] | PROBABLE | Mark the Punjab border belt as "interference reported (aviation data, 2024)"; locating Amritsar inside it is an inference from geography |
| G2 | Delhi FIR (India) and Lahore FIR (Pakistan) | Spoofed-flight counts: 316 and 492 | 15 Jul–15 Aug 2024 | [S30] | PROBABLE | Context figures only |
| G3 | Area around Lahore, Pakistan | Frequent low navigation accuracy (jamming or spoofing) | FAQ current on 15 Nov 2026 | GPSJam [S31] | COMMUNITY | Suggests G1 is not just history |
| G4 | Amritsar, Kolkata, Mumbai, Hyderabad, Bangalore, Chennai airports; Delhi IGI (Runway 10 approaches) | GNSS interference reports; spoofing at Delhi | Reporting mandated since Nov 2023; reply reported 1 Dec 2025 | Minister's Rajya Sabha reply as reported by All India Radio and The Register [S47][S48]; Jammu not found | PROBABLE (Amritsar); UNCERTAIN (Jammu) | Mark these airport areas as "interference reported (official, Dec 2025)"; no figures to cite |
| G5 | Thar (Rajasthan) and Rann of Kutch (Gujarat) border | — | — | None found | UNCERTAIN | Treat as unknown, not clear |
| G6 | Himalayan destinations (Ladakh, Kashmir, Himachal, Uttarakhand, Sikkim, Arunachal) | — | — | None found | UNCERTAIN | Treat as unknown, not clear |

## 5. India-specific notes

- **NavIC and GAGAN.** Hobby GPS modules (u-blox M8, M9, M10) cannot receive NavIC. NavIC had only 3 satellites broadcasting navigation signals on 25 March 2026; NVS-03 reached orbit on 4 November 2026. GAGAN is operational for aviation and selectable in Betaflight and INAV, but off by default and unnecessary for FPV [S4][S14][S21][S24][S26]. A learner who sees "NavIC support" in an Indian listing should treat it as irrelevant to GPS Rescue.
- **Interference geography.** The only dated, quantitative evidence found is airliner data for the India–Pakistan border near Lahore and north-west of New Delhi (daily spoofing since May 2024) [S30][S31]. An official Rajya Sabha reply (reported Dec 2025) names Amritsar among airports reporting GNSS interference; no figures, and Jammu is unverified (section 10) [S47][S48]. Border districts are also where the law is most restrictive; the airspace and police-orders topics decide whether flying there is lawful at all.
- **Counter-drone systems.** Security agencies use systems that jam or spoof GNSS and radio links at events, borders and sensitive sites [S30][S29]. Indian deployments are covered (non-operationally) by india-police-orders-and-security-areas. If you fly lawfully near such a place, expect possible link loss and choose a GNSS-free failsafe.
- **Heat.** Waiting on the ground for a GPS lock with the video transmitter on risks overheating it. In Indian summers, powering the GPS from USB-backed pads while the transmitter is off, and relying on a backup battery for fast hot starts, helps [S38][S6] (the India emphasis is the researcher's).
- **Travel.** If you fly Betaflight or INAV with a compass, recalibrate it and set the local declination after long trips, for example from the plains to Ladakh [S9][S42].
- **Trackers.** AirTag depends on nearby Apple devices [S34]; in remote Indian destinations it may never report [S35]. Android-network tags were not researched (section 10).
- **Connectivity.** Write down or screenshot the last coordinates, because remote sites may have no mobile data; per-destination connectivity belongs to destination-atlas-himalaya.
- **Law (flag only).** Possible Indian requirements for tracking beacons or geofencing are tracked by india-drone-law-watch. Whether a missing drone must be reported belongs to india-drone-law-in-force. DJI's own GEO zones can stop a DJI RTH (the Avata 2 hovers when it reaches one) [S19].
- **Terrain and canopy.** GPS needs open sky. Betaflight wants some satellites low on the horizon for good altitude, and DJI warns that the home point can be inaccurate among tall obstacles [S7][S19]. Deep valleys and dense forest reduce satellite counts; terrain planning belongs to mountain-and-long-range-flying.

## 6. Misconceptions & beginner pitfalls

- **Myth: "GPS makes it safe."** → Reality: GPS adds a return option, not a guarantee. Betaflight states: "Even if you do everything right, GPS Rescue may not bring the craft home!" [S6]. Returns need satellites, a correct heading, a correct home point and a clear straight path. They cannot see obstacles (Betaflight; DJI Avata 2 during RTH), they fail in strong headwinds, and they can be fooled by false GPS data [S6][S19][S28]. A GPS also makes some pilots fly farther than their link or skill supports.
- **Myth: "RTH will dodge the trees."** → Betaflight and the Avata 2 do not sense obstacles on the way home; the Neo 2 only when light and conditions suit its sensors [S6][S19][S20].
- **Myth: "Many satellites on the OSD means a good position."** → Wait for at least 8–10 satellites *and* about 30 s for altitude to settle; a spoofed receiver can show normal satellite counts with a false position [S6][S38][S28].
- **Myth: "A compass always helps."** → A badly placed or uncalibrated compass is worse than none; 2026.6 ignores it until you set trust_mag ON, and Oscar Liang found faulty compasses common [S2][S40][S42].
- **Myth: "Turning off the radio mid-flight is a fine failsafe test."** → Use a failsafe switch or disable the radio's transmitter module; a radio may refuse to restart until its switches are off, and the hidden "Just Disarm" behaviour can mislead bench tests [S1][S6].
- **Myth: "Landing mode is gentler than Drop."** → Betaflight calls landing mode potentially hazardous: it drifts with the wind with motors and PIDs active, and it does not generally recommend it [S1].
- **Myth: "Position Hold makes my FPV quad hover like a DJI."** → It needs a 3D fix and a known heading, holds to about 1–2 m in good conditions, can fly away with a bad heading, and works indoors only with an optical-flow sensor [S7][S2].
- **Myth: "The beeper will lead me to it."** → An ordinary beeper dies when the LiPo is ejected; only a self-powered buzzer keeps going [S35][S36].
- **Myth: "An AirTag is a GPS tracker."** → It has no GPS and relies on passing Apple devices [S34][S35].
- **Myth: "Buy a NavIC-compatible GPS for India."** → FPV GPS modules do not receive NavIC, and NavIC had too few satellites for a standalone fix in much of 2026 [S21][S24].
- **Myth: "If GPS is jammed, the drone will just hover."** → Betaflight disarms or (2026.6) attempts a controlled descent; INAV makes an emergency landing; DJI drifts in ATTI mode or descends [S6][S2][S13][S19][S20].
- **Outdated fact to flag loudly:** tutorials that set gps_rescue_max_angle, gps_rescue_use_mag or pos_hold_without_mag describe settings that Betaflight 2026.6 removed [S2].

## 7. Uncertainty, disagreements, fast-changing items

- **Official Indian interference figures are only partly verified.** A Rajya Sabha reply (reported 1 Dec 2025) confirms reports from Amritsar and five other airports, but no counts, and nothing on Jammu was found [S47][S48]. The interference section rests on aviation-industry data (Tier B), a news report of the minister's reply (Tier B) and a community map (Tier C).
- **Aircraft data versus drones.** Spoofing statistics come from airliners at cruise altitude. Exposure at drone heights near the ground was not measured [S31].
- **Betaflight 2026.6 is new.** The rebuilt rescue has about 3.4 months of field use; there are no independent reliability statistics. Its documentation lags the code (GPS Rescue and Position Hold pages), and the setting's name differs between the developer's pull request (mag_trust) and the release notes (trust_mag) [S2][S6][S7][S11].
- **Compass advice has shifted.** Betaflight's older rescue guide says most quads of 5 inches or less are too noisy for a compass; the 2026.6 developers now strongly recommend one where a reliable rescue matters. Both can be true: a well-placed, calibrated compass helps; a noisy one hurts [S6][S2][S11].
- **INAV documentation conflict.** Navigation.md and Failsafe.md still say a compass (and, for multirotors, a barometer) is required, while release notes since 7.1 describe compass-free navigation [S13][S15][S17]. INAV 10.0 is a release candidate and may change navigation behaviour.
- **SBAS default.** Betaflight's GPS guide says the default is AUTO; the 2025.12 CLI reference lists NONE [S8][S4].
- **Rescue started very close to home.** Betaflight's sanity-check table says a rescue started inside the minimum distance goes straight to landing, while Oscar Liang says the quad first flies out on its current heading to that distance [S6][S38]. Not re-checked for 2026.6, whose minimum distance can now be 5 m [S2].
- **DJI and spoofing.** DJI manuals describe weak-GNSS behaviour but not deceptive GNSS; firmware updates can change RTH behaviour, and the Avata 2 manual used here is v1.0.
- **NavIC.** Whether NVS-03 had begun broadcasting navigation service by mid-November 2026 was not confirmed; NVS-04 and NVS-05 are planned.
- **Single-source items.** VIFLY buzzer specifications (Oscar Liang only; the manufacturer's site was unreachable) and GPS module test results (one test, one location) are PROBABLE, not VERIFIED.

## 8. Teaching hooks

- **Analogies.** Failsafe is a lift's emergency brake: crude but predictable. GPS Rescue is a homing pigeon that must first know which way it is facing. Jamming is someone shouting over a conversation; spoofing is someone swapping the road signs. Compass versus course over ground: knowing which way your car faces versus which way it has been moving.
- **Failsafe timeline widget.** Inputs: failsafe_delay (0.2–20 s), Stage 2 procedure, speed *v* (0–30 m/s) and height *h* (0–120 m). Show the bar 0 → 0.1 s (RXLOSS) → 0.3 s (Stage 1) → guard time (Stage 2). For Drop, show an upper-bound coast distance *d ≈ v × (t_guard + √(2h/g))*, ignoring drag. Example: *v* = 10 m/s, *h* = 30 m gives t_fall = √(60/9.81) = 2.47 s and *d* ≈ 10 × (1.5 + 2.47) = 39.7 m. Label it clearly as an upper bound.
- **Heading-from-track widget.** A quad flying at airspeed *v* in crosswind *w* crabs by δ = asin(*w*/*v*); at 8 m/s in a 4 m/s crosswind, δ = 30°. Show why a compass-free heading is wrong in crosswind, and why Betaflight wants at least 2 m/s of straight flight.
- **"Where will RTH go?" spoof demo.** Drag a fake position dot; the home arrow and the planned path rotate; the real quad flies the mirror of the error. Pair it with the safest-settings checklist.
- **Search-cone widget.** Last coordinates, speed at the last update and telemetry delay Δt give a search radius *r ≈ v × Δt* plus a tumble margin. Example: 15 m/s and a 1 s delay gives 15 m plus the margin.
- **Failsafe decision tree.** Questions: Is a GPS fitted and tested? Is the compass trusted? Open field, trees, water or a GNSS-doubt area? Out comes a suggested Stage 2, linked to the table in 3.1.
- **Diagrams.** Failsafe stage bar; the trust chain behind a return (home point → position → heading → path → altitude), with each link's failure mode; jamming versus spoofing side by side; the GPS mounting do's and don'ts.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Failsafe — Betaflight | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | Written for 4.5; still valid per 2025.12 CLI | intermediate–deep | EXCELLENT | Stage 1/Stage 2, every procedure, bench and field tests | Long and dense; uses 4.5 version notes |
| R2 | 2026.6 Release Notes, GPS Rescue section — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 (2026.6.1 on 2 Aug 2026) | deep | EXCELLENT | The authoritative description of the rebuilt rescue, trust_mag and optical-flow hold | Not a tutorial |
| R3 | GPS Rescue (4.4 and later) — Betaflight | https://betaflight.com/docs/wiki/guides/current/GPS-Rescue | docs | Pre-2026.6 | deep | GOOD, partly OUTDATED | Requirements, testing tips, sanity checks, troubleshooting table | Describes settings and disarm outcomes changed in 2026.6 |
| R4 | Position Hold 2025.12 — Betaflight | https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12 | docs | 2025.12 ("draft v1.1") | intermediate | GOOD, partly OUTDATED | Fly-away warnings, pre-flight checks, how hold works | Still describes pos_hold_without_mag, removed in 2026.6 |
| R5 | How to Find a Lost FPV Drone — Oscar Liang | https://oscarliang.com/find-lost-quadcopter/ | article | 2026-09-11 | beginner | EXCELLENT | Every location method, with honest limits | Contains affiliate links; not India-aware |
| R6 | What's Failsafe and How to Setup — Oscar Liang | https://oscarliang.com/setup-failsafe/ | article | 2025-06-08 | beginner | GOOD | Plain-English Stage 1/2 and simple tests | Based on 4.5.2; brief on GPS Rescue |
| R7 | How to Setup GPS Rescue in Betaflight — Oscar Liang | https://oscarliang.com/setup-gps-rescue-mode-betaflight/ | article | 2025-04-12, updated 2026-08-02 | beginner–intermediate | GOOD, partly OUTDATED | Mounting, switch-based field testing, developer tips | Recommends 4.5; mentions settings removed in 2026.6 |
| R8 | Betaflight 2026.6 New Features — Oscar Liang | https://oscarliang.com/betaflight-2026-6/ | article | 2026-09-02, updated 2026-10-17 | intermediate | GOOD | Clear explanation of trust_mag and the shared hold/rescue system | Partly written before release; affiliate links |
| R9 | Position Hold and Altitude Hold setup — Oscar Liang | https://oscarliang.com/betaflight-position-hold/ | article | 2026-01-13, updated 2026-10-22 | beginner–intermediate | GOOD | Compass or no compass, mounting, setup | Written for 2025.12 |
| R10 | FPV GPS module review — Oscar Liang | https://oscarliang.com/gps-review/ | article | 2026-04-11, updated 2026-08-02 | beginner | GOOD | Real cold-start and satellite numbers | US$ and AliExpress prices; one test site |
| R11 | FPV drone beepers — Oscar Liang | https://oscarliang.com/beeper-fpv-drone/ | article | Updated 2026-08-03 | beginner | GOOD | Beeper types, self-powered buzzers, setup | Affiliate links |
| R12 | Failsafe.md — INAV | https://github.com/iNavFlight/inav/blob/master/docs/Failsafe.md | docs | Master branch, Nov 2026 | intermediate | GOOD | INAV procedures and RTH safety settings | Says a compass is required (outdated) |
| R13 | INAV 9.1.0 release notes — INAV | https://github.com/iNavFlight/inav/releases/tag/9.1.0 | docs | 2026-07-09 | deep | GOOD | What changed in position hold and GNSS defaults | Not a tutorial |
| R14 | DJI Avata 2 User Manual (RTH, pp. 45–46) — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | manual | v1.0 (file Jan 2025) | beginner | GOOD | Exact RTH rules and limitations | Long PDF; firmware may change behaviour |
| R15 | DJI Neo 2 User Manual (section 4.3) — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | manual | v1.2 (Dec 2025) | beginner | GOOD | Advanced RTH, signal-loss options | Long PDF |
| R16 | SIB 2022-02R4 on GNSS outages — EASA | https://ad.easa.europa.eu/ad/2022-02R4 | docs (PDF) | 2026-07-22 | intermediate | GOOD | Authoritative definitions of jamming versus spoofing and their effects | Written for airliners, not drones |
| R17 | GPS Spoofing: Final Report — OPSGROUP | https://ops.group/blog/gps-spoofing-final-report/ | report | 2024-09-06 | deep | GOOD (background) | Where spoofing happens, including the India/Pakistan border | 2024 data; aviation-focused |
| R18 | GPSJam daily interference map | https://gpsjam.org/ | interactive | Daily | beginner | GOOD with caveats | Check a region and date yourself | Aircraft data, 24-hour cells; not ground-level |
| R19 | Betaflight Position Hold Demo — Oscar FPV (YouTube) | https://www.youtube.com/watch?v=6DAF-CDdKdU | video | 2026-01-14 | beginner | GOOD | Seeing hold with and without a compass [S45] | 2025.12-era |
| R20 | Betaflight Rescue Mode (BF4.4) — Oscar FPV (YouTube) | https://www.youtube.com/watch?v=DHg7Snr8jiM | video | 2023-01-31 | beginner | OUTDATED | Shows the rescue phases visually [S46] | Pre-2025.12 firmware |

**Verdict: both link and build.** Excellent material exists for the mechanics: Betaflight's Failsafe guide and 2026.6 release notes, Oscar Liang's lost-drone and failsafe articles, and the DJI manuals. The site should link to these with a "what to look for" note. Nothing existing is current, beginner-friendly *and* ecosystem-neutral on what each system does when the link drops. Most rescue and hold tutorials predate 2026.6, and none covers GNSS jamming and spoofing for Indian pilots, NavIC and GAGAN, or India-specific lost-drone advice. The teachers should build: (1) a "what happens when the link drops" explainer with the decision tree and timeline widget; (2) a 2026.6-current requirements and failure-modes page for every hold and return mode; (3) the GNSS-interference page for India, once the official figures are verified; and (4) a short NavIC/GAGAN answer.

## 10. Open questions

1. **Ministry of Civil Aviation figures (must verify before teaching).** The brief says replies in Parliament reported GNSS interference near Amritsar and Jammu since late 2023. Partly resolved on 27 Nov 2026: a Rajya Sabha written reply of about 1 Dec 2025 (read via All India Radio and The Register, not the Parliament text) names Amritsar among airports reporting interference, with no counts. Jammu and any incident numbers are still not verified. Verify on sansad.in (Rajya Sabha and Lok Sabha questions, Ministry of Civil Aviation, sessions from 2024 to 2026; terms such as "GNSS interference" and "GPS spoofing"), with PIB copies.
2. Whether the government has reported GNSS interference at other Indian locations (for example around major airports) in 2025–2026. Not checked.
3. Official reports of interference in the Thar or Rann of Kutch border areas, which the rest-of-India atlas brief expects. None found.
4. Measured GNSS interference at drone heights near the Indian border. No data found.
5. Whether NVS-03 has entered navigation service (no official confirmation found as of 27 Nov 2026), and whether any hobby GNSS chip will add NavIC L1.
6. Manufacturer confirmation of VIFLY buzzer specifications (site unreachable), and Indian availability and ₹ prices of self-powered buzzers and M10 GPS modules (prices are owned by the price topics).
7. Android "Find My Device"-network trackers as an India-friendly alternative to AirTag. Not researched.
8. Field reliability of Betaflight 2026.6 GPS Rescue, and whether the official GPS Rescue and Position Hold guides will be updated.
9. DJI behaviour under spoofed (not weak) GNSS. Undocumented.
10. The 2025.12 CLI reference lists failsafe_landing_time = 60 while the Failsafe guide describes a 1 s default landing time; the units and current default were not confirmed.
11. Whether INAV's developers regard compass-free RTH on multirotors as fully supported (release notes) or not (docs).

## 11. Sources

[S1] Failsafe — Betaflight (Team Betaflight) — https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: undated (written for 4.4/4.5; page © 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: FC-based failsafe preferred; 100 ms validation, 300 ms hold, 1.5 s Stage 1 then Drop by default; landing mode not generally recommended; GPS Rescue recovery by 30° stick movement; Just Disarm; bench and field test steps.

[S2] 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 (2026.6.1 released 2026-08-02) · Accessed: 2026-11-15 · Tier: A
     Supports: GPS Rescue rebuilt on the new position estimator; trust_mag default OFF; 5 m minimum distances; controlled descent with RESCUE FAIL and HEADING N/A; removed settings; optical-flow hold (2.5 cm–12 m); simulation-only autopilot; AssistNow Autonomous; heading required before GPS hold.

[S3] 2025.12 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2025-12-Release-Notes
     Published/updated: 2025-12 · Accessed: 2026-11-15 · Tier: A
     Supports: 2025.12 adds Altitude Hold, Position Hold, collision detection and landing-impact auto-disarm; calendar versioning.

[S4] 2025.12 CLI Command Line Reference — Betaflight — https://betaflight.com/docs/wiki/guides/current/Betaflight-2025.12-CLI-commands
     Published/updated: 2025.12 · Accessed: 2026-11-15 · Tier: A
     Supports: failsafe_procedure = DROP (options AUTO-LAND, DROP, GPS-RESCUE); failsafe_delay = 15; failsafe_recovery_delay = 5; failsafe_stick_threshold = 30; gps_sbas_mode options include GAGAN, default NONE; gps_ublox_use_galileo = OFF.

[S5] Releases: betaflight/betaflight — Betaflight on GitHub — https://github.com/betaflight/betaflight/releases
     Published/updated: release dates via the GitHub API · Accessed: 2026-11-15 · Tier: A
     Supports: 4.5.0 on 2024-04-28; 2025.12.0-RC1 on 2025-10-06; 2025.12.1 on 2025-12-25; 2026.6.0-RC1 on 2026-06-27; 2026.6.1 on 2026-08-02; 2026.6.2 on 2026-09-16; 2026.6.1 change list (rescue as a flight-plan mission, position-hold changes).

[S6] GPS Rescue (Betaflight 4.4 and later) — Betaflight — https://betaflight.com/docs/wiki/guides/current/GPS-Rescue
     Published/updated: undated (pre-2026.6 content) · Accessed: 2026-11-15 · Tier: A
     Supports: rescue phases and requirements; min satellites default 8 (10 preferable); heading from course over ground at 2 m/s or more; arrow check within 5–10 s (50–80 m); sanity checks and disarm timings; false GPS data can send the craft the wrong way; UBX at 10 Hz; SBAS may cause problems; compass often too noisy on small quads; the single quote used in section 6.

[S7] Position Hold 2025.12 — Betaflight — https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12
     Published/updated: 2025.12 ("draft v1.1") · Accessed: 2026-11-15 · Tier: A
     Supports: GPS essential and compass strongly recommended; altitude within 0.5–1 m and position within 1–2 m; 10 m sanity check; 50–100 m forward flight without a compass; fly-away warning with bad heading; failsafe landing becomes a controlled descent; cannot arm in hold modes.

[S8] GPS — Betaflight — https://betaflight.com/docs/wiki/guides/current/Gps
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: mount the GPS above and away from interference and the compass away from power wires; UBX versus NMEA; packet loss at 115200; 8k4k; SBAS table including GAGAN for India.

[S9] Magnetometer — Betaflight — https://betaflight.com/docs/wiki/guides/current/Magnetometer
     Published/updated: undated (mentions 2025.12) · Accessed: 2026-11-15 · Tier: A
     Supports: mount away from motors, metal and high-current wires; confirm orientation; set mag_declination; 2025.12 limits declination to ±30°.

[S10] Buzzer — Betaflight — https://betaflight.com/docs/wiki/guides/current/Buzzer
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: beeper sounds when the transmitter is off or the signal is lost; aux-switch beeping and the disarm-stick tone as lost-model locators.

[S11] Pull request #15382 "GPS Rescue2026_6a" — Betaflight on GitHub — https://github.com/betaflight/betaflight/pull/15382
     Published/updated: merged 2026-07-06 · Accessed: 2026-11-15 · Tier: A
     Supports: rescue built on Position Hold methods; compass must be explicitly trusted; without a compass, forward-flight calibration or optical flow the rescue is very likely to fail and Position Hold may fly away; developer strongly suggests a compass.

[S12] Pull request #15454 "Autopilot: don't fail position hold on a single bad GPS fix" — Betaflight on GitHub — https://github.com/betaflight/betaflight/pull/15454
     Published/updated: merged 2026-07-22 · Accessed: 2026-11-15 · Tier: A
     Supports: logs show 12–51 m single-fix jumps while hovering and drop-outs to zero satellites; 1 s graded fence, one retry, genuine fly-away still fails wings-level.

[S13] Failsafe.md — INAV on GitHub — https://github.com/iNavFlight/inav/blob/master/docs/Failsafe.md
     Published/updated: master branch · Accessed: 2026-11-15 · Tier: A
     Supports: DROP, LAND, RTH and NONE procedures; emergency landing if a navigation sensor such as the GPS fix is lost during RTH; abort threshold; 30 s re-arm lock; props may spin up when landed but armed.

[S14] Settings.md and settings.yaml — INAV on GitHub — https://github.com/iNavFlight/inav/blob/master/docs/Settings.md
     Published/updated: master branch · Accessed: 2026-11-15 · Tier: A
     Supports: failsafe_procedure default LAND; failsafe_delay 5; nav_rth_abort_threshold 50000 cm; nav_rth_altitude 1000 cm (AT_LEAST); gps_min_sats 6; SBAS options include GAGAN, default NONE; Galileo and BeiDou default ON; GPS altitude weight 0.35.

[S15] Navigation.md — INAV on GitHub — https://github.com/iNavFlight/inav/blob/master/docs/Navigation.md
     Published/updated: master branch · Accessed: 2026-11-15 · Tier: A
     Supports: docs state position hold and RTH need GPS, accelerometer and compass (barometer for multirotors); home is the first arming position.

[S16] INAV 9.1.0 release notes — INAV on GitHub — https://github.com/iNavFlight/inav/releases/tag/9.1.0
     Published/updated: 2026-07-09 · Accessed: 2026-11-15 · Tier: A
     Supports: position-estimator improvements for poor or fluctuating GPS; compass-free heading north reset; Galileo and BeiDou default ON; GPS rate 10 to 8 Hz; toilet-bowl compass deviation warning.

[S17] Releases: iNavFlight/inav — INAV on GitHub — https://github.com/iNavFlight/inav/releases
     Published/updated: dates via the GitHub API · Accessed: 2026-11-15 · Tier: A
     Supports: 7.1.0 (2024-04-01) compass-free navigation notice recommending a compass; 9.0.0 (2026-01-17) improved compass-free yaw; 10.0.0-rc2 (2026-09-29) terrain AGL hold and per-constellation OSD element.

[S18] Pull request #11529 — INAV on GitHub — https://github.com/iNavFlight/inav/pull/11529
     Published/updated: merged 2026-05-12 · Accessed: 2026-11-15 · Tier: A
     Supports: compass-free multirotors can be pointed north and their heading reset before take-off, allowing navigation modes without a prior GPS ground course.

[S19] DJI Avata 2 User Manual v1.0 (English) — DJI — https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf
     Published/updated: v1.0 (© 2024; file dated 2025-01) · Accessed: 2026-11-15 · Tier: A
     Supports: RTH triggers including RC or video loss; no obstacle avoidance during RTH; no RTH with weak GNSS; descends and lands if GNSS degrades; 50 m backtrack; 5 m/20 m rules; Signal Lost Action options; Camera View Before Loss, ESC beeping, Find My Drone; GPS + Galileo + BeiDou; vision-positioning limits.

[S20] DJI Neo 2 User Manual v1.2 (English) — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf
     Published/updated: v1.2 (2025-12) · Accessed: 2026-11-15 · Tier: A
     Supports: Failsafe RTH after more than 6 s of RC loss; Hover and Landing options; may enter ATTI mode and land if positioning is abnormal; Advanced RTH with vision and LiDAR; obstacle sensing only when conditions suit.

[S21] MAX-M10S Data sheet, UBX-20035208 R08 — u-blox — https://www.u-blox.com/sites/default/files/MAX-M10S_DataSheet_UBX-20035208.pdf
     Published/updated: 2026-01-30 · Accessed: 2026-11-15 · Tier: A
     Supports: GPS/QZSS, Galileo, GLONASS and BeiDou L1 signals (no NavIC); SBAS EGNOS, GAGAN, MSAS, WAAS, KASS, SouthPAN; cold start 23–28 s multi-GNSS; hot start 1 s; CEP 1.5 m; AssistNow Autonomous 3–4 s; navigation rates.

[S22] NEO-F10N Data sheet, UBX-23002117 R05 — u-blox — https://www.u-blox.com/sites/default/files/documents/NEO-F10N_DataSheet_UBX-23002117.pdf
     Published/updated: 2025-10-09 · Accessed: 2026-11-15 · Tier: A
     Supports: dual-band L1/L5 receiver supporting NavIC SPS-L5 in an optional GPS+NavIC configuration; SBAS including GAGAN.

[S23] MAX-M10 series, NEO-M9N and NEO-M8 product pages — u-blox — https://www.u-blox.com/en/product/max-m10-series ; https://www.u-blox.com/en/product/neo-m9n-module ; https://www.u-blox.com/en/product/neo-m8-series
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: supported GNSS listed as BeiDou, Galileo, GLONASS and GPS/QZSS (with SBAS on some variants); no NavIC.

[S24] Parliament Question: NavIC Satellite System — Press Information Bureau (Department of Space reply in the Lok Sabha) — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2244977
     Published/updated: 2026-03-25 · Accessed: 2026-11-15 · Tier: A
     Supports: 11 NavIC satellites launched, 8 functional, 3 broadcasting navigation signals, 5 usable for one-way messaging; GAGAN operational for air navigation.

[S25] IRNSS-1F successfully completed its mission life of 10 years — ISRO — https://www.isro.gov.in/IRNSS-F_successfully.html
     Published/updated: 2026-03-13 · Accessed: 2026-11-15 · Tier: A
     Supports: IRNSS-1F's atomic clock stopped on 13 Mar 2026 after its 10-year design life; it continues messaging services only.

[S26] Final Orbit manoeuvring of NVS-03 spacecraft — ISRO — https://www.isro.gov.in/Final_Orbit_manoeuvring_of_NVS03_spacecraft.html
     Published/updated: 2026-11-04 · Accessed: 2026-11-15 · Tier: A
     Supports: NVS-03 launched by GSLV on 30 Oct 2026; carries L1, L5 and S-band signals; reached geosynchronous orbit; health normal.

[S27] IRNSS Programme — ISRO — https://www.isro.gov.in/IRNSS_Programme.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: service area India plus about 1,500 km; position accuracy better than 20 m in the primary service area (design).

[S28] Safety Information Bulletin 2022-02R4: GNSS outage and alterations — EASA — https://ad.easa.europa.eu/ad/2022-02R4
     Published/updated: 2026-07-22 · Accessed: 2026-11-15 · Tier: A
     Supports: definitions of jamming and spoofing; spoofing harder to detect and riskier; misleading position, altitude, ground speed and time; effects can persist after leaving the area; interference cannot be predicted.

[S29] Advisory on the Application of Federal Laws to the Acquisition and Use of Technology to Detect and Mitigate UAS — US DOJ, FAA, DHS and FCC (hosted by the FAA) — https://www.faa.gov/sites/faa.gov/files/uas/resources/c_uas/Interagency_Legal_Advisory_on_UAS_Detection_and_Mitigation_Technologies.pdf
     Published/updated: 2020-08-17 · Accessed: 2026-11-15 · Tier: A
     Supports: drone mitigation includes radio, Wi-Fi and GPS jamming and spoofing; spoofing can cause loss of control.

[S30] GPS Spoofing: Final Report published by WorkGroup (page and 128-page PDF) — OPSGROUP — https://ops.group/blog/gps-spoofing-final-report/
     Published/updated: 2024-09-06 · Accessed: 2026-11-15 · Tier: B
     Supports: India/Pakistan border spoofing daily since May 2024, north-west of New Delhi and around Lahore, with false positions along the border; 316 (Delhi FIR) and 492 (Lahore FIR) spoofed flights in 15 Jul–15 Aug 2024; security agencies use counter-drone jamming or spoofing at events, borders and sensitive areas.

[S31] FAQ — GPSJam (John Wiseman) — https://gpsjam.org/faq/
     Published/updated: undated (current) · Accessed: 2026-11-15 · Tier: C (community-run data; corroboration only)
     Supports: areas around Lahore frequently show interference; aircraft see more interference sources than ground users; 24-hour aggregation caveat.

[S32] Lua Script How-To — ExpressLRS — https://www.expresslrs.org/quick-start/transmitters/lua-howto/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: SBUS failsafe options "No Pulses" (stops output) and "Last Pos" (keeps last positions with the failsafe bit).

[S33] edgetx-sdcard repository — EdgeTX on GitHub — https://github.com/EdgeTX/edgetx-sdcard
     Published/updated: repository head, Nov 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: SD-card pack ships "Model Locator by RSSI" tools for colour radios and "ModelLocator.lua" for monochrome radios.

[S34] AirTag — Apple (India) — https://www.apple.com/in/airtag/
     Published/updated: undated (2nd generation; footnotes cite December 2025 testing) · Accessed: 2026-11-15 · Tier: A
     Supports: 11.8 g; user-replaceable CR2032 lasting over a year; located through nearby devices in the Find My network.

[S35] How to Find a Lost FPV Drone: Complete Recovery Guide — Oscar Liang — https://oscarliang.com/find-lost-quadcopter/
     Published/updated: 2026-09-11 · Accessed: 2026-11-15 · Tier: B
     Supports: beeper range about 50 m; DShot beacon a few metres; self-powered buzzers; coordinates via OSD, telemetry and logs, with lag; DVR review; EdgeTX RSSI locator method; AirTag limits in remote areas; recommended recovery stack.

[S36] FPV drone beepers guide — Oscar Liang — https://oscarliang.com/beeper-fpv-drone/
     Published/updated: 2024-10-29, updated 2026-08-03 · Accessed: 2026-11-15 · Tier: B
     Supports: basic beeper about 89 dB at 20 cm, mini 0.7 g about 86 dB; VIFLY Finder Mini 3 g up to about 7 h; Finder V2 5 g up to about 30 h; VIFLY Beacon about 30 h; DShot beacon limits.

[S37] What's Failsafe and How to Setup on FPV Drone — Oscar Liang — https://oscarliang.com/setup-failsafe/
     Published/updated: 2025-06-08 · Accessed: 2026-11-15 · Tier: B
     Supports: drop is the default and arguably safer; ExpressLRS and Crossfire receivers signal failsafe automatically; SBUS/PWM outputs configured in the ExpressLRS web UI; test GPS Rescue or landing by switch.

[S38] How to Setup GPS Rescue in Betaflight — Oscar Liang — https://oscarliang.com/setup-gps-rescue-mode-betaflight/
     Published/updated: 2025-04-12, updated 2026-08-02 · Accessed: 2026-11-15 · Tier: B
     Supports: most FPV modules use M8, M9 or M10; a 3D fix needs at least four satellites; rescue not advised in abandoned buildings, forests, stadiums or indoors; mounting and interference advice; 4V5 pads; developer tips (10 satellites, wait 30 s, check the arrow).

[S39] Best GPS modules for FPV drones (tested) — Oscar Liang — https://oscarliang.com/gps-review/
     Published/updated: 2026-04-11, updated 2026-08-02 · Accessed: 2026-11-15 · Tier: B
     Supports: cold-start time to 8 satellites, satellites after 5 minutes and PDOP for about 20 modules; larger modules generally better; prices US$4–30.

[S40] Betaflight 2026.6 New Features and Improvements — Oscar Liang — https://oscarliang.com/betaflight-2026-6/
     Published/updated: 2026-09-02, updated 2026-10-17 · Accessed: 2026-11-15 · Tier: B
     Supports: trust_mag is off by default because a badly calibrated compass can be worse than none; new readiness OSD warnings; shared hold and rescue system.

[S41] How to Setup Position Hold and Altitude Hold in Betaflight — Oscar Liang — https://oscarliang.com/betaflight-position-hold/
     Published/updated: 2026-01-13, updated 2026-10-22 · Accessed: 2026-11-15 · Tier: B
     Supports: GPS needed, barometer and compass optional; compass-free hold needs straight flight first; hardware UART.

[S42] How to Setup and Calibrate a Compass in Betaflight — Oscar Liang — https://oscarliang.com/setup-calibrate-compass-betaflight/
     Published/updated: 2026-01-15, updated 2026-10-22 · Accessed: 2026-11-15 · Tier: B
     Supports: recalibrate when flying far from home; set declination; trust_mag needed in 2026.6; author's reply that about one in three GPS-compass modules he tested had a faulty compass.

[S43] How to Set Up Optical Flow and Rangefinder Sensors in iNav — Oscar Liang — https://oscarliang.com/setup-optical-flow-rangefinder-inav/
     Published/updated: 2024-06-24 · Accessed: 2026-11-15 · Tier: B
     Supports: optical flow images the ground like a mouse sensor; MTF-01 rangefinder 0.02–8 m; needs more than 60 lux; useful range a few metres.

[S44] How to Set Up INAV on FPV Drone — Oscar Liang — https://oscarliang.com/setup-inav-fpv-drone/
     Published/updated: 2024-03-26 · Accessed: 2026-11-15 · Tier: B
     Supports: INAV is focused on GPS navigation and autonomous flight, offering return to home, position hold and waypoint missions.

[S45] Betaflight Position Hold Demo — VERY STABLE! (with and without compass) — Oscar FPV (YouTube) — https://www.youtube.com/watch?v=6DAF-CDdKdU
     Published/updated: 2026-01-14 · Accessed: 2026-11-15 · Tier: B
     Supports: section 9 entry R19 (title, creator and date confirmed).

[S46] Betaflight Rescue Mode (BF4.4) — Using Switch and Activated by Failsafe — Oscar FPV (YouTube) — https://www.youtube.com/watch?v=DHg7Snr8jiM
     Published/updated: 2023-01-31 · Accessed: 2026-11-15 · Tier: B
     Supports: section 9 entry R20 (title, creator and date confirmed).

[S47] Civil Aviation Minister informs Rajya Sabha of GPS spoofing near IGI Airport, DGCA issues SOP — All India Radio (Prasar Bharati) — https://newsonair.gov.in/civil-aviation-minister-informs-rajya-sabha-of-gps-spoofing-near-igi-airport-dgca-issues-sop/
     Published/updated: 2025-12-01 · Accessed: 2026-11-27 · Tier: B
     Supports: "GNSS Interference Reports are being received from Kolkata, Amritsar, Mumbai, Hyderabad, Bangalore and Chennai airports"; DGCA reporting mandate since November 2023.

[S48] Indian government reveals GPS spoofing at eight major airports — The Register — https://www.theregister.com/2025/12/03/india_gps_spoofing/
     Published/updated: 2025-12-03 · Accessed: 2026-11-27 · Tier: B
     Supports: written answer in parliament; "regular" spoofing reports since 2023 at Kolkata, Amritsar, Mumbai, Hyderabad, Bangalore and Chennai airports, plus Delhi. Outlets differ on the airport total (seven or eight).

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | No review yet | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K1/K2: Betaflight default DROP, 0.3 s hold, 1.5 s guard (failsafe_delay 15), no Stage 2 in first 5 s, Just Disarm after 10 s low throttle | confirmed | Nothing | Betaflight Failsafe guide [S1]; 2025.12 CLI reference [S4] |
| K3: failsafe_recovery_delay = 5 (0.5 s) | confirmed | Nothing (the "no power cycle since 4.3" detail was not re-checked) | [S1][S4] |
| K15: GPS Rescue min sats default 8, range 5–50 | confirmed | Nothing | Betaflight GPS Rescue guide [S6] |
| K4: INAV failsafe_procedure LAND, failsafe_delay 5 | confirmed | Nothing | INAV settings.yaml on GitHub [S14] |
| K21: INAV 500 m RTH abort, 10 m climb | confirmed | Nothing | INAV Settings.md/settings.yaml [S14] |
| K5: Avata 2 flies back 50 m on signal loss; "lands at once if within 5 m of home" | uncertain | 50 m confirmed; the 5 m landing claim was not found in manual v1.0, so it is flagged UNCERTAIN in K5 | DJI Avata 2 manual v1.0 [S19] |
| K6: Neo 2 Failsafe RTH after more than 6 s of signal loss | confirmed | Nothing | DJI Neo 2 manual v1.2 [S20] |
| K7/K11: Betaflight 2025.12.1 on 25 Dec 2025; 2026.6.1 on 2 Aug; 2026.6.2 latest on 16 Sep 2026 | confirmed | Nothing; no newer stable release was listed on 27 Nov 2026 | Betaflight releases [S5] |
| K12/K14/K19: trust_mag default OFF; 5 m minimum distances; autopilot simulation-only | confirmed | Nothing | 2026.6 release notes [S2] |
| K20: INAV 9.1.0 on 9 Jul 2026, 8 Hz default, Galileo and BeiDou on | confirmed | Nothing | INAV 9.1.0 release notes [S16] |
| INAV 10.0 status ("RC2, 29 Sep 2026, not final") | confirmed | Nothing; 9.1.0 is still the latest stable on 27 Nov 2026 | INAV releases [S17] |
| K24: u-blox M10 cold start 23–28 s, hot start 1 s | confirmed | Nothing | MAX-M10S datasheet [S21] |
| K26: NavIC 11 launched, 8 functional, 3 broadcasting (25 Mar 2026); NVS-03 in geosynchronous orbit 4 Nov 2026 | confirmed | Added that no official statement of NVS-03 entering service was found by 27 Nov 2026 | PIB [S24]; ISRO [S26] |
| K28: OPSGROUP 316 spoofed flights (Delhi FIR) and 492 (Lahore FIR) | confirmed | Nothing (read in the PDF report, not the web page) | OPSGROUP final report [S30] |
| K29/G4: official Indian GNSS interference reports (Amritsar, Jammu) | corrected | Was "not verified". Now: a Rajya Sabha reply (reported 1 Dec 2025) names Amritsar and five other airports, and Delhi spoofing. Jammu still unverified; no counts. New sources added | [S47][S48] |
| K30: VIFLY Finder Mini 3 g about 7 h; Finder V2 5 g about 30 h | confirmed | Nothing | Oscar Liang beeper guide [S36] |
| AirTag 11.8 g, user-replaceable CR2032 | confirmed | Nothing | Apple India [S34] |
| Not checked (time): Neo 2 and Avata 2 sale status and import legality in India | uncertain | No change. Whether these DJI drones can be bought or imported legally in India belongs to other topics; search results were conflicting commercial pages | none |
