# Flight modes across Betaflight, INAV, ArduPilot, DJI and other makers

- **Topic ID:** flight-modes-across-ecosystems
- **Part:** G. Learning to fly
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

"Mode" is a slippery word in drones. It can mean your **stick mode** (which stick controls height), a **flight mode** (how much the drone's computer helps you), DJI's **N/S/C/M letters** (bundles of speed and safety settings), or Betaflight's **Modes tab** (a page of radio switches, most of which are not flight modes at all). Keep them apart.

Every flight mode from every maker fits on one ladder. To place a mode, ask: *what does the drone do when I let go of the sticks?* At the top, it flies itself: missions, follow-me, return home. Next is **position hold**: it brakes and stays over one spot, using satellites (GPS) or a downward-looking camera (optical flow). Then **altitude hold**: it keeps its height but drifts with the wind. Then **self-levelling (Angle)**: it levels itself but keeps sliding; height is yours. At the bottom is **Acro** (also called Rate or Manual): it keeps whatever tilt you left it at, and you fly every moment.

DJI, Antigravity and HoverAir drones live in the top half. FPV freestyle quads live at the bottom: Betaflight starts in Acro unless you switch Angle on. Of DJI's current goggle drones, only the Avata 2 and Neo 2, flown with DJI's FPV Remote Controller 3, have a true Manual mode. The Avata 360 and Antigravity A1 have none. Beginner kits use the same ladder under other names: BetaFPV's N/S/M, and EMAX's three levels. Remember: **Angle mode does not hold position.**

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Betaflight's current stable release | 2026.6.2, published 16 Sep 2026. The first stable 2026.6 build was 2026.6.1 (2 Aug 2026); there was no final 2026.6.0 | VERIFIED | [S6] | 2026-11 |
| K2 | Default flight mode in Betaflight and INAV | Acro (Rate): active whenever no self-levelling or navigation mode is switched on. There is no "Acro" switch | VERIFIED | [S1][S13] | 2026-11 |
| K3 | Entries in Betaflight 2026.6.2's mode list | 50 switchable entries (permanent IDs 0–57). Most are utilities (beeper, blackbox, LEDs, VTX, camera), not flight modes | VERIFIED (counted in source code) | [S2] | 2026-11 |
| K4 | Betaflight Angle-mode tilt limit | Default 60°, adjustable 10–80° (`angle_limit`) | VERIFIED | [S9] | 2026-11 |
| K5 | Air mode's default state in Betaflight | Enabled permanently by default as a feature; it then does not appear in the Modes tab | VERIFIED | [S3][S2] | 2026-11 |
| K6 | First Betaflight release with Altitude Hold and Position Hold | 2025.12 (first stable build 2025.12.1, tagged 25 Dec 2025) | VERIFIED | [S4][S7] | 2026-11 |
| K7 | Hold accuracy claimed by Betaflight's own guide | Altitude within 0.5–1 m; position within 1–2 m, in good conditions | VERIFIED (official claim, not independently measured) | [S8] | 2025-12 guide |
| K8 | Betaflight optical-flow hold | 2026.6 adds position and altitude hold without GPS, via the Upixel UP-T1-001-Plus flow-plus-laser sensor (range 2.5 cm–12 m) | VERIFIED | [S5] | 2026-11 |
| K9 | Status of Betaflight's Autopilot (waypoints) | Experimental, tested only in simulation; must not be armed on a real aircraft (2026.6) | VERIFIED | [S5] | 2026-11 |
| K10 | INAV's current stable release | 9.1.0 (9 Jul 2026). 10.0.0-RC2 is a pre-release (29 Sep 2026); stable 10.0 is planned for December 2026 | VERIFIED | [S16] | 2026-11 |
| K11 | Mode "boxes" defined in INAV 9.1.0 | 59 (IDs 0–59, ID 23 unused) | VERIFIED (source code) | [S17] | 2026-11 |
| K12 | INAV multicopter navigation modes are self-contained | POSHOLD, CRUISE, WP and RTH switch on Angle and altitude control by themselves | VERIFIED | [S14] | 2026-11 |
| K13 | ArduPilot Copter's current stable release | Copter-4.7.3, declared stable on 19 Nov 2026 (it replaced 4.7.2 of 11 Oct 2026) | VERIFIED | [S20][S70] | 2026-11-27 |
| K14 | Number of ArduPilot Copter modes | 26 numbered modes in 4.7.2's code (not re-counted in 4.7.3) (one, AUTO_RTL, is a reporting pseudo-mode); the docs say 25 built-in, of which 10 are regularly used | VERIFIED | [S18][S19] | 2026-11 |
| K15 | DJI Avata 2 flight modes and top speeds | Normal 8 m/s, Sport 16 m/s, Manual 27 m/s (19 m/s in the EU) | VERIFIED | [S21] | 2026-11 (firmware V01.00.0500) |
| K16 | Hardware that unlocks Manual mode on the Avata 2 | DJI FPV Remote Controller 3 only. DJI RC Motion 3 offers Normal and Sport | VERIFIED | [S21][S23] | 2026-11 |
| K17 | Avata 2 Beginner mode | On by default for the first flight; caps speed at 1 m/s | VERIFIED | [S21][S22] | 2026-11 |
| K18 | How the FPV Remote Controller 3 gates Manual mode | Off by default. Needs the throttle-stick screws tightened (no self-centring), a goggles setting, and a maximum flight distance of at least 30 m. Attitude is restricted on first use | VERIFIED | [S23] | 2026-03 (manual v1.2) |
| K19 | DJI Avata 360 modes | Cine/Normal/Sport with DJI RC 2; Normal/Sport with the motion controller. No Manual mode as of firmware v01.00.0900 (13 Nov 2026) | VERIFIED | [S24][S25][S31][S32] | 2026-11 |
| K20 | DJI Neo 2 Manual mode | Added by firmware in early November 2025. Needs DJI Goggles N3 or Goggles 3 **plus** the FPV Remote Controller 3 | VERIFIED | [S27][S28][S29] | 2026-11 |
| K21 | Neo 2 modes depend on the controller | Palm or app: no mode switching; RC-N3: N/S/C; motion controller: N/S; FPV Remote Controller 3: N/S/M | VERIFIED | [S27] | 2025-12 (manual v1.2) |
| K22 | Antigravity A1 has no acro/manual mode | Self-levelling only. Grip motion controller with "FreeMotion" and "FPV" control styles; C/N/S speed levels of 3/12/16 m/s | VERIFIED | [S35][S36][S37][S41] | 2026-11 |
| K23 | Antigravity dual-stick Remote Controller | Launched 20 Oct 2026; stick Modes 1, 2 and 3; needs the Vision goggles; adds "Fixed View"; sold on the UK store, not the US store | VERIFIED | [S38][S39][S40] | 2026-10 |
| K24 | HoverAir named flight modes | 21 names across the 2026 line-up; X1 PRO/PROMAX: 15. Manual control is optional, by phone or the Beacon controller | VERIFIED | [S42][S43] | 2026-11 |
| K25 | Meaning of BetaFPV's N/S/M (Cetus and Aquila kits) | N: self-levelling plus altitude hold (plus optical-flow hover on some models); S: self-levelling, manual throttle; M: rate (acro) | VERIFIED | [S48][S50][S52] | 2026-11 |
| K26 | Availability of Cetus-series kits | Every Cetus kit is listed but not purchasable on BetaFPV's store (15 Nov 2026); the Aquila16, Aquila16 HD, Aquila20 and Aquila20 HD kits are purchasable (re-checked 27 Nov 2026) | VERIFIED | [S50] | 2026-11-15 |
| K27 | Aquila20 firmware | BetaFPV's own firmware (flight-controller v2.3.8, 26 Feb 2026), not Betaflight | VERIFIED | [S51][S52] | 2026-11 |
| K28 | EMAX Tinyhawk 3 Plus RTF modes | Betaflight with three levels: self-level (tilt-limited), semi-self-level, and acro | VERIFIED | [S53] | 2026-11 |
| K29 | GEPRC TinyGO factory setup | Betaflight 4.4.0 dump: Angle / Horizon / Acro on one 3-position switch, turtle on another, Air mode on, 55° level limit | VERIFIED | [S55] | 2023-06 (dump) |
| K30 | Happymodel Mobula6 2024 factory setup | Betaflight 4.4.0 with only Arm and Turtle assigned: it flies in Acro (Air mode on) out of the box | VERIFIED | [S57] | 2024-03 (dump) |

## 3. Detailed findings

### Explainer box: the four meanings of "mode" (must-cover)

> **When someone says "mode", ask: "which one?"**
>
> 1. **Stick mode (Mode 1, 2, 3…)** is about your hands: which stick does what. In Mode 2 the left stick carries throttle (height) and yaw; in Mode 1 throttle is on the right stick. DJI's controllers default to Mode 2 and can be switched to Mode 1 or 3 [S24][S23]. GEPRC sells its ready-to-fly kits as "Mode1 (Right Throttle)" or "Mode2 (Left Throttle)" [S56]. BetaFPV's kit radios ship in Mode 2 [S50]. The deeper topic belongs to *rates-stick-modes-angle-vs-acro*.
> 2. **Flight mode** is about the drone: how much the flight computer helps, from "flies itself" to "you command every rotation". Learner question 12 is really about this, and the ladder below organises it.
> 3. **DJI's letters (C, N, S, M)** are product presets. Cine, Normal and Sport are all self-levelling, position-holding modes that differ in speed, braking and obstacle sensing. Manual is a different kind of mode: it is Acro [S21][S24][S27]. BetaFPV reuses the same letters with different meanings: its S is Angle, not a fast position hold (see the last key question) [S48].
> 4. **The Modes tab** (Betaflight, INAV) is a page where you tie radio switches to functions. Betaflight 2026.6.2 offers 50 entries and INAV 9.1.0 defines 59, but most are utilities: beeper, blackbox logging, LEDs, video-transmitter pit mode, camera control. Only a handful change how the drone flies [S2][S17][S61].
>
> **Three false friends.** *Speed levels* (BetaFPV SLOW/MID/FAST, toy Low/Medium/High, Tello Slow/Fast) change limits, not the kind of help [S48][S44][S46]. *Intelligent or shot modes* (DJI QuickShots and FocusTrack, HoverAir's Follow and Orbit) are autonomous routines [S24][S42]. *Modifiers* (Air mode, turtle, headless) are add-ons that sit beside the ladder.

### The autonomy ladder (must-cover)

The test that places any mode on the ladder: **let go of the sticks; what happens next?** The table runs from "flies itself" (rung 6) down to "no stabilisation at all" (rung 0). Each rung adds the sensors of the rungs below it.

| Rung | Name | Let go of the sticks and the drone… | What it needs beyond a gyro | Examples |
|---|---|---|---|---|
| 6 | Self-flying / mission | follows a plan or a subject by itself | Satellite positioning (GNSS) and/or cameras; planning software | ArduPilot Auto, Guided, Circle, Follow, ZigZag, Throw [S18]; INAV NAV WP, WP PLANNER, GCS NAV [S14]; DJI FocusTrack, QuickShots, Waypoint Flight (Avata 360) [S24][S25]; Neo 2 palm and gesture control [S27]; Antigravity Sky Path, Sky Genie, Deep Track [S35]; HoverAir's flight modes [S42]; Betaflight AUTOPILOT (simulation only) [S5] |
| 5 | Return home / auto-land | climbs, flies back and lands; mostly an emergency action | GNSS (plus compass) | DJI Return to Home [S21]; ArduPilot RTL, SmartRTL, Land [S18]; INAV NAV RTH [S14]; Betaflight GPS Rescue [S12] |
| 4 | Position hold | brakes, levels and stays over one spot at one height | GNSS, **or** optical flow plus a height sensor | DJI C, N, S [S21][S24][S27]; ArduPilot Loiter, PosHold, FlowHold, Brake [S18]; INAV NAV POSHOLD, COURSE HOLD, CRUISE [S14]; Betaflight POS HOLD (GPS from 2025.12, optical flow from 2026.6) [S8][S5]; BetaFPV N mode [S48]; Ryze Tello [S46]; optical-flow toys such as Holy Stone HS200P [S45]; the manual-control options of the A1 and HoverAir [S35][S43] |
| 3 | Altitude hold | levels itself and keeps its height, but drifts with momentum and wind | Barometer and/or GNSS altitude, or a rangefinder | ArduPilot Alt Hold [S18]; INAV ALTHOLD with ANGLE [S14]; Betaflight ALTHOLD on its own [S8]; toy altitude hold (Holy Stone HS210FS) [S44]; DJI's automatic ATTI fallback (the manuals describe horizontal drift, which implies height is still held) [S24][S27] |
| 2 | Self-levelling (Angle) | returns to level but keeps sliding; you control the height | Accelerometer | Betaflight and INAV ANGLE [S1][S13]; ArduPilot Stabilize [S18]; BetaFPV S [S48]; EMAX's "beginner self-level" [S53] |
| 1½ | Hybrids | levels near centre stick but flips at full stick (Horizon), or flies acro with a tilt limit (Acro Trainer) | Accelerometer | Betaflight and INAV HORIZON; Betaflight ACRO TRAINER [S1][S11][S13]; EMAX's "semi-self-level" [S53] |
| 1 | Acro / Rate / Manual | holds whatever tilt you left it at, and keeps flying that way | Nothing (gyro only) | Betaflight and INAV default mode [S1][S13]; ArduPilot Acro [S18]; DJI M [S21][S27]; BetaFPV M [S48] |
| 0 | No stabilisation (planes) | control surfaces follow the sticks directly | — | INAV MANUAL; Betaflight PASSTHRU [S13][S1] |

**Modes that straddle rungs:** ArduPilot's Sport (rate control that holds the current pitch and roll, with altitude hold) and Drift (Stabilize with plane-like coordinated turns; needs GPS) do not map neatly onto one rung [S18].

**Beside the ladder (modifiers, not rungs):** Air mode, which keeps full control authority at zero throttle [S1][S3]; Turtle / Flip Over After Crash, which spins the motors backwards to right an upside-down quad [S1][S64]; Launch Control for race starts [S10]; Headfree (toy "headless" mode) [S1][S44]; INAV Heading Hold [S13]; DJI Beginner mode (a 1 m/s speed cap) [S21]; DJI Easy ACRO (scripted flips launched from a position-holding mode) [S21]; and speed levels.

A rule that helps teaching: **each rung up adds a sensor.** Acro needs only the gyro; Angle adds the accelerometer; altitude hold adds a barometer, GNSS altitude or a rangefinder; position hold adds GNSS or optical flow; missions add planning. In Betaflight, the code hides Angle, Horizon, Alt Hold and Pos Hold when no accelerometer is present [S2], and switching on Alt Hold or Pos Hold puts the quad into Angle mode [S8]. INAV's navigation modes likewise switch on Angle themselves [S14].

**The ladder as a map of drone types (learner question 13).** The rung a product lives on says which corner of the drone world it belongs to:
- *Self-flying cameras* such as HoverAir sit at the top; flying by hand is optional [S42][S43].
- *Camera and goggle drones* (DJI Avata 360, Neo 2, Antigravity A1) live on the position-hold rung and visit the autonomous rungs [S24][S27][S35].
- *Toys* sit on the altitude-hold rung, or on position hold with optical flow [S44][S45].
- *Hobby FPV quads* (Betaflight and INAV) live at the bottom, in Acro, with optional rungs above for safety [S1][S8].
- The DJI Avata 2 and Neo 2 straddle both worlds: position hold with most controllers, Acro with the FPV Remote Controller 3 [S21][S27].

Experienced FPV pilots, in freestyle, racing and cinematic flying alike, fly on the bottom rung [S60]; the upper rungs then serve as safety nets. When and how a beginner should make that move belongs to *rates-stick-modes-angle-vs-acro*.

### What does each open-source mode do, and when does a beginner use it?

**Betaflight (2026.6.2, also true of 2025.12).**
- **Acro (Rate)** is the default. The sticks command a *rate of rotation*; centring them makes the controller hold the current orientation, so the quad does not level itself [S1]. It is the mode freestyle, racing and cinematic FPV pilots use [S60]. A beginner meets it first in a simulator. Whether and when to switch to it belongs to *rates-stick-modes-angle-vs-acro*.
- **Angle**: the sticks command a *tilt angle*; centring them levels the quad [S1]. Tilt is capped at 60° by default (adjustable 10–80°) [S9]. Angle needs the accelerometer, and the Modes tab hides it if the accelerometer is off [S2][S61]. Beginners use it for first hovers, line-of-sight practice and as an "emergency level" switch. Oscar Liang keeps one even though he flies Acro 99% of the time [S60].
- **Horizon**: like Angle near centre stick, then increasingly like Acro towards full stick, so flips and rolls are possible [S1]. Its 2025.12 defaults are `horizon_level_strength` 75 and `horizon_limit_degrees` 135 [S9]. Oscar Liang finds its changing behaviour unpredictable and skips it [S60].
- **Acro Trainer**: Acro with a tilt limit (10–80°) for learners. It works only in Acro and needs the accelerometer [S11].
- **Air mode**: a mixer feature, not a flight mode. It keeps full stabilisation authority at zero throttle, for clean dives and flips [S1]. In 2026.6.2 it is in the default feature set, so it is always on unless disabled [S3][S2]. The catch: an armed quad can spin its motors up on the ground [S61].
- **Turtle (Flip Over After Crash)**: reverses chosen motors to flip an upside-down quad [S1]. It needs the DShot ESC protocol, so brushed quads cannot use it. Tangled props risk motor or ESC damage. 2025.12 added a smarter crash-flip that stops the motors once the quad is upright, but only if `crashflip_rate` is set; the default is 0 [S4][S64].
- **Launch Control**: a race-start aid since Betaflight 4.0. The quad balances at a chosen pitch until throttle passes a trigger (20% by default). It refuses to activate if armed in any mode other than Acro [S10]. Beginners can ignore it.
- **Headfree / Headadj**: the controls stay relative to the heading at the moment of activation. Betaflight's docs call this friendly for new line-of-sight pilots [S1].
- **GPS Rescue**: an autopilot for emergencies. It climbs, turns towards home at 180°/s, flies back, descends and disarms [S12]. It was rebuilt in 2026.6 on a new position estimator [S5]. It is not a mode you fly in; set-up and risks belong to *gps-failsafe-recovery*.
- **Altitude Hold and Position Hold** (2025.12 onwards): see the next key question. The quad cannot be armed in either mode, and GPS Rescue overrides Position Hold [S8].
- **Autopilot** (2026.6): up to 30 waypoints. It is simulation-only, and arming is blocked while its switch is on [S5].
- **Others** in the list: CHIRP (a tuning test signal), PARALYZE (for races), FAILSAFE (to test failsafe), MAG (heading lock), FPV ANGLE MIX, and PASSTHRU (for wings) [S1][S5].

**INAV (9.1.0; 10.0 in release candidates).**
- The same core as Betaflight: **ACRO** is the default; **ANGLE** (bank limited by `max_angle_inclination`), **HORIZON**, **AIR MODE** and **TURTLE** (multirotors) [S13].
- **Navigation modes** appear in the Modes tab only once the accelerometer and compass are calibrated, GPS is enabled and an altitude source exists [S14]:
  - **NAV ALTHOLD**: a modifier, not a mode in its own right. INAV advises using it with ANGLE only [S14].
  - **NAV POSHOLD**: holds a 3D position. The sticks move the quad; centring them stops it [S14].
  - **MC BRAKING**: makes POSHOLD stop faster [S14].
  - **NAV COURSE HOLD**: holds course and speed. Multirotors have it since INAV 7.0, and position is held once speed falls below 0.5 m/s [S14].
  - **NAV CRUISE**: COURSE HOLD plus altitude hold [S14].
  - **NAV RTH**: climbs if more than 10 m from home, flies back, and lands within 1 m [S14].
  - **NAV WP**: flies a mission of up to 120 waypoints (since INAV 4.0) [S14].
  - **WP PLANNER** and **GCS NAV** [S14].
- Other entries: **HEADING HOLD**; **SURFACE** (terrain-relative height using a rangefinder); **MANUAL** (planes, no stabilisation); and **TERRAIN AGL HOLD** (planes, new in INAV 10) [S13][S16].
- If GPS is lost, POSHOLD falls back to forced ANGLE, and RTH or WP trigger an emergency landing [S14].

**ArduPilot Copter (stable 4.7.3 since 19 Nov 2026; the mode count below was checked in 4.7.2).** The docs list 25 built-in modes, "10 of which are regularly used" [S18]. The code numbers 26, including **Turtle** (mode 28) and the pseudo-mode AUTO_RTL [S19]. The beginner progression recommended by ArduPilot is **Stabilize → Alt Hold → Loiter → RTL → Auto** [S18]. Loiter, PosHold, RTL, Auto and the other position modes need a valid position before take-off; Stabilize, Acro, Alt Hold and Sport do not [S18]. Few FPV hobbyists run ArduPilot; it matters for long-range and autonomous builds.

### Where do the GPS-assisted and optical-flow hold modes (Betaflight 2025.12 and 2026.6, INAV) sit on the ladder?

All hold modes sit **above Angle**, because they are built on it.

- **Altitude hold (rung 3).**
  - *Betaflight ALTHOLD (2025.12)* takes its height from GPS and/or the barometer (`altitude_source` = DEFAULT, BARO_ONLY or GPS_ONLY) [S9]. Its guide claims 0.5–1 m height stability. Full throttle climbs at up to 5 m/s. On its own it gives "NO position stability" [S8].
  - *INAV ALTHOLD* needs at least a barometer on a multirotor [S14].
  - *ArduPilot Alt Hold* needs an altitude sensor [S18].
- **GPS position hold (rung 4, absolute reference).**
  - *Betaflight POS HOLD (2025.12)* holds within 1–2 m and switches the quad into Angle mode. GPS is essential and a compass strongly recommended. In the 2025.12 guide the stick deadband is 5%, and the pilot can command only half of the autopilot's 50° maximum tilt [S8].
  - *Betaflight 2026.6* changed the feel: stick input now requests a *velocity*, so the quad never leaves the hold controller [S5][S63]. The compass is ignored unless `trust_mag` is set ON [S5].
  - *INAV NAV POSHOLD* [S14], *ArduPilot Loiter and PosHold* [S18], and DJI's C, N and S modes [S21] sit on the same rung.
- **Optical-flow position hold (rung 4, relative reference).** It needs no satellites, but it drifts slowly over time, needs light and a textured surface, and works only close to the ground.
  - *Betaflight 2026.6* uses the Upixel UP-T1-001-Plus sensor, whose range is 2.5 cm–12 m. `poshold_position_source` can be AUTO, GPS_ONLY or OPTICALFLOW_ONLY; the release notes call it "ideal for indoor flying" [S5].
  - *INAV* works best 10 cm–3 m above textured ground and lets GPS override flow when available. INAV's own page is marked as a draft [S15].
  - *ArduPilot FlowHold* [S18][S19].
  - *BetaFPV's Cetus N mode*: optical flow effective at 0.3–3 m; auto-hover within ±0.2 m horizontally and ±0.3 m vertically in still air [S49][S48].
  - *DJI downward vision* positions the drone when GNSS is weak [S21]; the *Tello's* vision system works at 0.3–10 m [S46]; and some *Holy Stone toys* (HS200P) have optical-flow hover assist [S45].
- The **requirements and failure modes** of these holds belong to *gps-failsafe-recovery*. For this ladder, two points matter. First, hold modes are a *safety net and a pause button*, not a way of learning to fly. Second, they can fail: Betaflight's guide warns that bad heading data can make a quad in Position Hold tilt hard, circle or fly away [S8], and Oscar Liang calls the holds "not foolproof (yet)" [S62].

### What do DJI's Normal, Sport and Manual modes change, and which hardware unlocks Manual on each drone?

**What the letters change.** Section 4.2 has the full comparison.
- **Normal** hovers precisely and suits most flying [S21][S27].
- **Sport** raises the speed limit and needs much more room: DJI asks for at least 30 m of braking distance on the Avata 2 and Avata 360, and 15 m on the Neo 2 [S21][S24][S27]. Sport switches obstacle avoidance off on the Neo 2 and Avata 360 [S27][S24].
- **Cine** is Normal with a lower speed limit, for smooth footage [S24][S27].
- In N, S and C the drone positions itself with satellites and downward vision. If both fail, it drops to **ATTI** (attitude) mode: it still levels itself but drifts, and cannot brake or hover on its own [S24][S27][S21].
- **Manual** removes all of that. There is no self-levelling, no precise hovering and no auto-brake, and the drone "can reach any attitude" [S21][S23].
- On the Avata 2 the camera gimbal also changes: it stays level in N and S, but locks to the body in M [S21].
- The **FPV Remote Controller 3** gates Manual mode carefully [S23]:
  - Manual is off by default.
  - The throttle stick must first be made non-centring with two screws.
  - Manual must be enabled in the goggles, and it is refused if the maximum flight distance is under 30 m.
  - On first use the maximum attitude is restricted; later, the restriction can be lifted and Gain and Expo adjusted.
  - In Manual, pressing **Flight Pause** brakes the drone, levels it and switches it back to Normal: a built-in "panic button".
- On the Avata 2, the **Beginner mode** caps the first flight at 1 m/s [S21]. It arrived with firmware V01.00.0200 in April 2024 [S22].

**Hardware that unlocks Manual mode (as of November 2026).**
- **Avata 2**: only the DJI FPV Remote Controller 3, with Goggles 3 or Goggles N3. Manual arrived with firmware V01.00.0200; the current firmware is V01.00.0500 (30 Jul 2026) [S21][S22]. DJI RC Motion 3 offers only Normal and Sport [S21]. A May 2024 firmware added FPV Remote Controller 2 support with Goggles 2 and Goggles Integra [S22]. Whether that controller gives Manual mode was not verified (see Open questions).
- **Neo 2**: Goggles N3 or Goggles 3 **plus** the FPV Remote Controller 3 [S27][S28]. DJI added this by firmware in early November 2025 [S28][S29]. Goggle flight also needs the Neo 2's add-on transceiver module [S33]. DJI calls the Neo 2 "an entry-level drone for Manual mode": fine for throttle control and level flight, but not for dives, Split-S, power loops or yaw spins [S27]. Other controllers give fewer modes:
  - DJI RC-N3: N, S and C.
  - Motion controller: N and S.
  - Palm or app control: no mode switching [S27].
- **Avata 360**: no Manual mode with any controller (firmware v01.00.0900, 13 Nov 2026) [S24][S25]. It runs C, N and S with the DJI RC 2, and N and S with the motion controller [S24]. FPV Remote Controller 3 support arrived in March 2026 [S25], but without M [S31][S32]. DroneXL's April 2026 article first claimed Manual mode had been unlocked, then corrected itself: testers reported that Manual mode existed in early beta firmware and was removed before launch [S31]. Oscar Liang also found only N and S [S32].
- Product choice (which DJI drone to buy, and whether that is lawful in India) belongs to *goggle-drones-and-dji-route*.

### How do motion controllers (RC Motion 3, Antigravity Grip) work?

**DJI RC Motion 3** (Avata 2, Neo 2, Avata 360) is a one-handed pointer [S21][S24][S27]:
- The **lock button** starts the motors (press twice), takes off (press and hold; the Avata 2 climbs to about 1.2 m), and brakes to a hover (press once in flight). Four presses stop the motors in mid-air, which means a crash [S21].
- The **accelerator** has two stops. At the first stop, tilting the controller left or right turns (yaws) the drone. At the second stop, the drone flies towards a circle shown in the goggles; tilting up or down climbs or dives at an angle. Releasing it makes the drone hover [S21].
- A small **joystick** slides the drone sideways or vertically. A **mode button** toggles Normal and Sport [S21].
- In Easy ACRO, the joystick fires scripted flips, rolls, 180° drifts or a Power Loop. Easy ACRO is unavailable in Sport, below 1.5 m, above 10 m/s wind or below 25% battery [S21][S22].

In ladder terms, the drone stays on rung 4 and the controller only steers a target direction. That is why it is easy, and why Oscar Liang says it "does not teach real FPV skills" [S33].

**Antigravity Grip** (A1) also works by pointing: aim the controller and pull the trigger [S35]. It has 11 inputs, including a yaw wheel, a three-position mode selector and an emergency brake: tap to stop and hold, hold for Return to Home [S35]. It offers two control styles:
- **FreeMotion**: the drone flies wherever the controller points, regardless of where your head (and the 360° view) is looking [S35][S37].
- **FPV mode**: tilt the controller to steer while the drone keeps the horizon level [S35][S36].

In Oscar Liang's December 2025 test, both the style and the speed level reset to FreeMotion and N on every take-off [S35]. The A1 has no acro mode [S35].

In October 2026 Antigravity added more control options [S39][S40][S38]:
- A **dual-stick Remote Controller**: stick Modes 1/2/3, needs the Vision goggles, adds a "Fixed View" that locks the goggle view to the drone's heading, and keeps "Free View".
- A GNSS **Watch Remote** for follow-me.
- A **Ring Remote** for hand-gesture "Drag-to-Fly".

Antigravity's page promises "acrobatic flight maneuvers" with the stick controller, but nothing found shows a non-self-levelling mode [S40].

**HoverAir** drones fly themselves. Manual control is optional, from the phone or a modular Beacon controller that can be worn, used as a motion controller, or expanded into a two-handed controller [S43].

### How do toy-drone modes differ?

- **The standard toy feature set** is one-key take-off and landing, altitude hold (release the throttle stick and it re-centres to hold height), a headless mode, three speed levels, toss launch, and scripted 360° flips and circles. Holy Stone's HS210FS has all of these [S44].
- **Ladder position.** Most toys sit on **rung 3**: they level themselves and hold height, but drift. The HS210FS page says it is not a GPS drone and has no return-to-home [S44]. Toys with optical flow reach **rung 4** indoors. Holy Stone stresses that its optical flow is "hover assistance, not GPS positioning", and that it needs light and ground texture [S45].
- **The Ryze Tello** (manual v1.2, 2018) holds position with its vision system and falls back to ATTI when that fails [S46]. Its Slow setting limits tilt to 9° and speed to 10.8 km/h (3 m/s); Fast allows 25° and 28.8 km/h (8 m/s). Its "Intelligent Flight Modes" (Throw & Go, 8D Flips, Bounce, Up & Away, EZ Shots) are scripted routines [S46].
- **What toys lack** is the bottom of the ladder: there is no rate or acro mode, and a "flip" is a canned manoeuvre.
- **Headless mode** is Betaflight's HEADFREE under another name: the controls stay tied to the heading the drone had when you switched it on [S1]. It is a line-of-sight aid. *Our reasoning, not a sourced claim:* in goggles you see from the drone's own nose, so a headless frame of reference becomes confusing.

### How many modes does each company offer, and how do they map onto one ladder?

The honest answer is that **"how many" depends on what you count**, so the table in section 4.5 gives two numbers: entries in the mode list, and distinct rungs reached. The short version:
- **Betaflight 2026.6.2**: 50 switchable entries [S2]. It reaches rungs 1, 1½, 2, 3, 4 and 5, plus rung 6 in simulation only [S5].
- **INAV 9.1.0**: 59 entries [S17]. For multirotors it reaches rungs 1 to 6 [S13][S14].
- **ArduPilot Copter 4.7.2**: 26 numbered modes [S19]. It reaches every rung, and the docs say 10 are used regularly [S18].
- **DJI Avata 2**: three letters (N/S/M), plus Beginner mode, Easy ACRO and Return to Home [S21].
- **DJI Neo 2**: up to four letters (N/S/C/M), depending on the controller, plus palm, gesture, voice and watch control, FocusTrack and QuickShots [S27][S28].
- **DJI Avata 360**: three letters (C/N/S), plus FocusTrack and QuickShots (in 360° mode) and Waypoint Flight [S24][S25].
- **Antigravity A1**: two control styles times three speed levels, plus Sky Path, Sky Genie, Deep Track and follow-me [S35][S39].
- **HoverAir**: up to 21 named modes, nearly all on rung 6 [S42].
- **BetaFPV kits**: three letters (N/S/M), plus turtle and speed levels [S48][S50].
- **EMAX Tinyhawk 3 Plus**: three levels [S53].

The cross-company translation, stamped with firmware versions, is table 4.1.

### Which beginner modes do current RTF and BNF FPV kits ship with (BetaFPV, EMAX, GEPRC, Happymodel), and where do they sit on the ladder?

(*RTF*, ready-to-fly: drone, radio and goggles in one box. *BNF*, bind-and-fly: the drone alone, ready to pair with your own radio.)

- **BetaFPV (claim verified).** The Cetus kits did advertise switchable beginner modes with barometric altitude hold.
  - *Cetus FC version of the Cetus X*: N mode holds height with the barometer and position with optical flow; flow is on by default and the laser altimeter off. S levels itself but leaves throttle to the pilot. M is rate mode. Turtle sits on a separate switch, and SLOW/MID/FAST speed levels apply, though M offers only MID and FAST [S48][S47].
  - *Original brushed Cetus*: runs BetaFPV's LiteSilver firmware (built on Silverware and FreeRTOS), with N/S/M and altitude hold in N only [S49].
  - *Betaflight version of the Cetus X*: offers Angle/Horizon/Air/Turtle instead [S47].
  - **Every Cetus kit is now unpurchasable** on BetaFPV's store (15 Nov 2026) [S50]. The current kits are the Aquila16, Aquila16 HD, Aquila20 and Aquila20 HD (still true on 27 Nov 2026). They keep N/S/M plus turtle. BetaFPV's pages describe N as barometric altitude hold with "stable hover", and say S and M "disable all assists" [S50].
  - *Aquila20*: Oscar Liang found that N holds position (he credits LiDAR and optical flow), S is "basically Angle mode", and M is full manual. It does not run Betaflight [S52]. Its flight-controller firmware is v2.3.8 (26 Feb 2026) [S51].
- **EMAX.**
  - *Tinyhawk 3 Plus RTF*: runs Betaflight with three switch levels: a tilt-limited self-level mode (Angle), a semi-self-level mode (Horizon) and acro [S53].
  - *Tinyhawk Lite and Lite Adventure RTF kits* (listed 2025–2026): their pages say only that they are "pre-tuned"; no modes are listed [S53].
- **GEPRC.**
  - *TinyGO RTF*: its factory Betaflight 4.4.0 dump puts Angle, Horizon and Acro on one three-position switch and turtle on another, with Air mode always on and a 55° level limit [S55].
  - The TinyGO line is old: its pages carry changelogs ending in December 2022 and an FHSS radio [S56][S54].
- **Happymodel** (BNF only; defaults differ by model):
  - *Mobula6 2024* (Betaflight 4.4.0): only Arm and Turtle are assigned, so it flies **Acro only** until you add Angle in the Modes tab [S57].
  - *Mobula7 O4* (Betaflight 4.5.1): Angle on one switch position [S58].
  - *M8 Freestyle HD*: Angle and Horizon on a three-position switch [S59]. It ships a May 2025 development build labelled 4.6.0, which is what 2025.12 was called during development [S34].

## 4. Data tables

### 4.1 Cross-company mode translation table (must-cover)

Firmware stamps are as of 15 Nov 2026. A dash means the rung is not offered.

| Ecosystem / product | Firmware stamp | Rung 1: Acro / manual | Rung 1½–2: self-level | Rung 3: altitude hold | Rung 4: position hold | Rung 5: return home | Rung 6: autonomous | Sources |
|---|---|---|---|---|---|---|---|---|
| Betaflight | 2026.6.2 (16 Sep 2026); 2025.12 line updated to 2025.12.5 | Acro (default) + Air mode | Angle, Horizon, Acro Trainer | ALTHOLD (2025.12+) | POS HOLD: GPS (2025.12+), optical flow (2026.6+) | GPS RESCUE (rebuilt 2026.6) | AUTOPILOT (simulation only) | [S1][S2][S5][S6][S8] |
| INAV | 9.1.0 (9 Jul 2026); 10.0 RC2 (29 Sep 2026) | ACRO (default), MANUAL (planes) | ANGLE, HORIZON | NAV ALTHOLD (+SURFACE) | NAV POSHOLD (GPS or flow), COURSE HOLD, CRUISE | NAV RTH | NAV WP, WP PLANNER, GCS NAV | [S13][S14][S16][S17] |
| ArduPilot Copter | 4.7.3 (stable 19 Nov 2026); mode list checked in 4.7.2 | Acro | Stabilize (Sport and Drift straddle rungs) | Alt Hold | Loiter, PosHold, FlowHold, Brake | RTL, SmartRTL, Land | Auto, Guided, Circle, Follow, ZigZag, Throw | [S18][S19][S20][S70] |
| DJI Avata 2 | V01.00.0500 (30 Jul 2026) | M (FPV Remote Controller 3 only) | — | ATTI (automatic fallback) | N, S; Beginner mode (1 m/s) | RTH | Easy ACRO (scripted moves) | [S21][S22] |
| DJI Neo 2 | V01.00.0800 (20 Oct 2026) | M (Goggles N3/3 + FPV RC 3; since Nov 2025) | — | ATTI (fallback) | N, S, C | RTH | Palm/gesture/voice/watch control, FocusTrack, QuickShots | [S27][S28][S29] |
| DJI Avata 360 | v01.00.0900 (13 Nov 2026) | — (none) | — | ATTI (fallback) | C, N, S | RTH | FocusTrack, QuickShots (360° mode), Waypoint Flight (from v01.00.0800) | [S24][S25] |
| Antigravity A1 | No version number published; April 2026 update; October 2026 accessories | — (none) | — | — | FreeMotion or FPV control style × C/N/S speeds; stick RC (Fixed/Free View) | RTH (hold the brake) | Sky Path (waypoints), Sky Genie, Deep Track, Follow Me (Watch/Ring) | [S35][S37][S39][S40] |
| HoverAir X1 PRO / PROMAX | Not published | — | — | — | "Manual Control" by phone or Beacon | Not checked | 15 modes (21 across the line) | [S42][S43] |
| Holy Stone toys (HS210FS, HS200P) | n/a | — | Hands-off hover (self-levelling) | Altitude hold | HS200P: optical-flow hover assist | — | Flips, circle (scripted) | [S44][S45] |
| Ryze Tello | Manual v1.2 (2018) | — | — | ATTI (fallback) | Vision positioning (Slow/Fast) | — | Throw & Go, 8D Flips, Bounce, EZ Shots | [S46] |

### 4.2 What DJI's letters change

| Behaviour | Cine (C) | Normal (N) | Sport (S) | Manual (M) | Sources |
|---|---|---|---|---|---|
| Self-levels when sticks are centred | Yes | Yes | Yes | No | [S21][S23][S27] |
| Holds position and auto-brakes | Yes | Yes | Yes | No | [S21][S27] |
| Obstacle avoidance | As Normal | Active (where fitted) | Off on Neo 2 and Avata 360 | Off (Neo 2) | [S24][S27] |
| Braking room DJI asks for (still air) | — | ≥10 m vertically (Avata 2/360); ≥5 m (Neo 2) | ≥30 m (Avata 2/360); ≥15 m (Neo 2) | — | [S21][S24][S27] |
| Avata 2 gimbal | — | Level (attitude-stabilised) | Level | Locked to the body | [S21] |
| Controllers that offer it | DJI RC 2, RC-N3 | All | All | FPV Remote Controller 3 only | [S21][S24][S27] |

### 4.3 Speeds by mode (maker figures, still air)

| Product | Slowest mode | Normal | Fastest assisted mode | Manual | Sources |
|---|---|---|---|---|---|
| DJI Avata 2 | Beginner 1 m/s (3.6 km/h) | 8 m/s (28.8 km/h) | Sport 16 m/s (57.6 km/h) | 27 m/s (97.2 km/h); 19 m/s (68.4 km/h) in the EU | [S21] |
| DJI Avata 360 | Cine 6 m/s (21.6 km/h) | 16 m/s (57.6 km/h) | Sport 18 m/s (64.8 km/h) since firmware v01.00.0100 | none | [S26][S25] |
| DJI Neo 2 | Cine (ascent 0.5 m/s) | 8 m/s (28.8 km/h) | Sport 12 m/s (43.2 km/h) | no figure published | [S30] |
| Antigravity A1 | C 3 m/s (10.8 km/h) | N 12 m/s (43.2 km/h) | S 16 m/s (57.6 km/h) | none | [S41] |
| HoverAir X1 PROMAX | — | — | 11.7 m/s (42 km/h) | none | [S42] |
| Ryze Tello | Slow 3 m/s (10.8 km/h), 9° tilt | — | Fast 8 m/s (28.8 km/h), 25° tilt | none | [S46] |

(Conversion: km/h = m/s × 3.6.)

### 4.4 Beginner modes in RTF and BNF kits (must-cover rows)

| Kit (type) | Firmware stamp | Factory mode set-up | Ladder rungs reached | Status (BetaFPV/EMAX store, 15 Nov 2026) | Sources |
|---|---|---|---|---|---|
| BetaFPV Aquila20 / Aquila20 HD (RTF) | BetaFPV FC firmware v2.3.8 (26 Feb 2026); not Betaflight | N (altitude hold and stable hover) / S (Angle-like) / M (rate) + turtle | 4 (indoor), 2, 1 | Purchasable | [S50][S51][S52] |
| BetaFPV Aquila16 (RTF) | BetaFPV's own N/S/M system (version not checked) | N (barometric altitude hold; "position hold" in BetaFPV's words) / S / M + turtle; SLOW/MID/FAST | 3–4, 2, 1 | Purchasable | [S50] |
| BetaFPV Cetus X, Cetus FC version (RTF) | Cetus FC (manual 2023-02-09) | N (barometer + optical flow; laser optional) / S / M + turtle; SLOW/MID/FAST (M: MID/FAST only) | 4, 2, 1 | Listed, not purchasable | [S47][S48][S50] |
| BetaFPV Cetus X, Betaflight version (RTF) | Betaflight (version not stated on page) | Angle / Horizon / Air mode / Turtle | 2, 1½, 1 | Listed, not purchasable | [S47][S50] |
| BetaFPV Cetus (brushed, RTF) | LiteSilver (Silverware + FreeRTOS) | N (altitude hold, optical flow) / S / M; SLOW/MID/FAST | 4, 2, 1 | Listed, not purchasable | [S49][S50] |
| EMAX Tinyhawk 3 Plus (RTF) | Betaflight (version not published) | Self-level (tilt-limited) / semi-self-level / acro | 2, 1½, 1 | Purchasable | [S53] |
| EMAX Tinyhawk Lite / Lite Adventure (RTF) | Not stated | "Pre-tuned"; modes not stated | Unknown | Purchasable | [S53] |
| GEPRC TinyGO (RTF) | Betaflight 4.4.0 (factory dump, June 2023) | Angle / Horizon / Acro on one switch; turtle; Air mode on; 55° limit | 2, 1½, 1 | Listed on geprc.com (stock not checked) | [S54][S55][S56] |
| Happymodel Mobula6 2024 (BNF) | Betaflight 4.4.0 | Arm + turtle only: **Acro by default** | 1 | Not checked | [S57] |
| Happymodel Mobula7 O4 (BNF) | Betaflight 4.5.1 | Angle on one switch position; otherwise Acro | 2, 1 | Not checked | [S58] |
| Happymodel M8 Freestyle HD (BNF) | Betaflight "4.6.0" development build (May 2025) | Angle / Horizon / Acro on a three-position switch | 2, 1½, 1 | Not checked | [S59][S34] |

### 4.5 "How many modes?" with two ways of counting

| Ecosystem | Entries in its mode list | Distinct ladder rungs reached | Sources |
|---|---|---|---|
| Betaflight 2026.6.2 | 50 switchable entries | 1, 1½, 2, 3, 4, 5 (6 in simulation only) | [S2][S5] |
| INAV 9.1.0 | 59 boxes (the wiki's ID list shows 48 and is out of date) | 1–6 on multirotors; 0 on planes | [S17][S13] |
| ArduPilot Copter 4.7.2 | 26 numbered (25 per docs; about 10 in regular use) | 1–6 | [S18][S19] |
| DJI Avata 2 | 3 letters + Beginner mode + Easy ACRO | 1, 4, 5, scripted moves | [S21] |
| DJI Neo 2 | Up to 4 letters, depending on the controller | 1, 4, 5, 6 | [S27] |
| DJI Avata 360 | 3 letters | 4, 5, 6 | [S24] |
| Antigravity A1 | 2 control styles × 3 speeds + 3 automation features | 4, 5, 6 | [S35] |
| HoverAir line-up | 21 named modes (15 on X1 PRO/PROMAX) | mostly 6; 4 for manual control | [S42][S43] |
| BetaFPV kits | 3 letters + turtle + 3 speed levels | 1, 2, 3–4 | [S48][S50] |
| Typical toy (HS210FS) | 1 flying behaviour + headless + 3 speeds + tricks | 3 | [S44] |

## 5. India-specific notes

- **Import law (UNCERTAIN here).** This dossier does not research Indian import law. The retailer notes below say the camera and goggle drones are for authorised entities only, which fits India's 2022 ban on importing complete drones. We found no 2026 change in a quick search, but we did not open the DGFT notification. Do not quote any rule from this chapter; use *india-import-customs*.

- **Obtainability of the camera and goggle drones.** Indian retailers list the DJI Avata 2, the DJI Neo 2 and the Antigravity A1 as "sealed new, in stock", and the DJI Avata 360 is listed too. But each listing adds that within India these drones are available only to authorised entities; one retailer names defence, R&D, government and educational buyers [S66][S67][S68][S69]. For a private hobbyist in India, DJI's and Antigravity's modes may therefore be of academic interest. The legal import route belongs to *india-import-customs* and *goggle-drones-and-dji-route*.
- **FPV kits.** Whether the Aquila, Tinyhawk, TinyGO and Mobula kits can be bought in India belongs to *beginner-products-2026*; it was not re-researched here. The mode information above applies wherever the kit is bought.
- **Heat.** Betaflight's guide warns that a barometer can introduce altitude errors when the temperature changes, as well as in gusts and close to the ground [S8]. Expect barometric altitude hold to wander more on hot Indian afternoons (our inference).
- **Monsoon and wet ground.** Optical-flow hover needs light and ground texture. BetaFPV lists dim light, water surfaces and smooth single-colour floors as poor environments [S48], and DJI warns that wet ground and puddles can confuse its vision system [S21]. Flow-based holds (BetaFPV N, toys, DJI vision) will drift more over wet monsoon surfaces and polished floors.
- **High altitude.** DJI warns that the Avata 2's attitude can become unstable when turning in Manual mode above 3,000 m above sea level [S21]. That matters in Ladakh and Spiti.
- **Language.** DJI's manuals are in English. The Aquila20 manual is bilingual Chinese and English [S51].

## 6. Misconceptions & beginner pitfalls

- **Myth: "Angle mode holds position."** → **Reality:** Angle only levels the drone. With the sticks centred it keeps its momentum and drifts with the wind. Even Betaflight's altitude hold on its own gives "NO position stability" [S8]. Oscar Liang notes that Angle uses only the accelerometer and gyro, so it will not hold a spot like a DJI drone [S62]. Holding a spot needs GPS or optical flow (rung 4), and even INAV's POSHOLD falls back to plain Angle when GPS is lost [S14].
- **Myth: "Acro means no stabilisation."** → **Reality:** in Acro the gyro still holds whatever attitude you left; only *self-levelling* is missing [S1][S13].
- **Myth: "Air mode is a flight mode."** → **Reality:** it is a mixer feature that keeps control at zero throttle. It is on by default in Betaflight and can spin the motors on the ground while armed [S1][S3][S61].
- **Myth: "DJI's Sport mode is the FPV acro mode."** → **Reality:** Sport is a faster, self-levelling, position-holding mode, with obstacle avoidance off on the Neo 2 and Avata 360. Only M is acro [S21][S24][S27][S32].
- **Myth: "N/S/M mean the same on every brand."** → **Reality:** BetaFPV's S is Angle-like, with no height hold and no position hold [S48][S52]. DJI's S still holds position [S21].
- **Myth: "A kit's 'position hold' means GPS."** → **Reality:** BetaFPV's Cetus X and Aquila16 pages use "position hold" for barometer-based height keeping, plus optical flow on some models, and only in N mode [S47][S50].
- **Myth: "Easy ACRO or one-key flips means I can fly acro."** → **Reality:** these are scripted moves launched from a position-holding mode. Easy ACRO is unavailable in Sport and with the FPV Remote Controller 3 [S21].
- **Myth: "Turtle mode works on any quad."** → **Reality:** it needs DShot ESCs, so brushed quads cannot do it, and it can damage motors or ESCs if the props are tangled [S64].
- **Myth: "GPS Rescue or position hold will always save the drone."** → **Reality:** Betaflight warns a rescue may not bring the craft home [S12], and Oscar Liang calls position hold "not foolproof" [S62]. The details belong to *gps-failsafe-recovery*.
- **Myth: "Betaflight now flies waypoint missions."** → **Reality:** the 2026.6 Autopilot is simulation-only and must not be armed on a real aircraft [S5].
- **Myth: "The Modes tab lists my flight modes."** → **Reality:** about 50 entries, mostly utilities. Acro is not even listed, because it is what you get when nothing else is on [S2][S1].
- **Pitfall: a Happymodel or other BNF whoop may arrive in Acro only.** The Mobula6 2024 factory dump assigns no Angle switch [S57]. A beginner who expects self-levelling should check the Modes tab before the first flight.
- **Pitfall: headless mode in goggles** (*our reasoning*). Headless keeps the controls tied to the original heading [S1]. That helps line-of-sight flying but fights the camera's point of view.

## 7. Uncertainty, disagreements, fast-changing items

- **What Betaflight's altitude hold uses.** Oscar Liang writes that it uses only the barometer [S62]. Betaflight's guide says GPS alone is enough and a barometer is optional, and the CLI offers DEFAULT, BARO_ONLY and GPS_ONLY sources [S8][S9]. We follow the official documentation.
- **Avata 360 Manual mode.** DroneXL's 6 April 2026 article said firmware had unlocked Manual mode, then retracted the claim on 7 April [S31]. DJI's June 2026 manual lists only C/N/S [S24], and the firmware notes to 13 Nov 2026 add no Manual mode [S25]. DJI could add it later; the reports that early beta builds had it are community claims relayed by DroneXL.
- **Which Neo 2 firmware added Manual mode.** The 7 Nov 2025 notes credit V01.00.0400 [S29]; the later cumulative notes list it under V01.00.0300, dated 6 Nov 2025 [S28]. DJI's own documents disagree.
- **Avata 2 with the FPV Remote Controller 2.** Support was added in May 2024 for use with Goggles 2 and Integra [S22], while the manual says Manual mode needs the FPV Remote Controller 3 [S21]. Manual mode on the older controller is not verified.
- **INAV counts.** The wiki's Mode ID list has 48 entries [S13]; the 9.1.0 code defines 59 [S17]. The optic-flow guide is marked as a draft that "may contain errors" [S15].
- **What the Aquila20's N mode uses.** BetaFPV's page names a barometer [S50]; Oscar Liang credits LiDAR and optical flow [S52]. It may use both; this is unresolved.
- **Antigravity.** No firmware version numbers were found. The stick Remote Controller was on sale in the UK but not the US in October 2026, and Indian availability is unknown [S38]. Whether it unlocks any non-self-levelling flight is not stated [S40].
- **Release timing.** Betaflight moved to calendar versions with a roughly six-month cadence [S4], so a 2026.12 release could land within weeks of this dossier. INAV 10.0 stable is planned for December 2026 [S16]. The table in 4.1 will need re-stamping.
- **Kit defaults are snapshots.** The manufacturer dumps date from 2023 to 2025 [S55][S57][S58][S59], and current batches may ship newer firmware. EMAX does not publish its Betaflight version [S53].
- **Stale text in good sources.** Oscar Liang's 2026.6 article (dated 2 Sep 2026) still says 2026.6 is "not officially released yet" [S63], although 2026.6.1 shipped on 2 Aug 2026 [S6]. Betaflight's own Modes page labels Angle "Legacy auto-level flight mode" [S1]; no deprecation was found in the release notes [S4][S5], so the label's meaning is unclear.

## 8. Teaching hooks

- **The one-question test.** "Let go of the sticks: what happens?" Every mode on every brand answers this question differently, and the answer *is* its rung. Make it the chapter's refrain.
- **Analogy: driving aids in a car.**
  - Acro is a manual car with no assists.
  - Angle is self-centring steering: the wheel straightens, but the car keeps rolling.
  - Altitude hold is cruise control for height.
  - Position hold is a hill-hold brake that also corrects for wind.
  - Return to Home is "take me home" in a self-driving taxi.
  - Missions are full self-driving.
  Turtle is roadside assistance: off the ladder.
- **Phone demo.** Hold a phone flat: that is Angle with the sticks centred. Tilt it and keep it tilted: that is Acro. The phone does not straighten itself.
- **Widget 1, "Let go of the sticks" simulator.**
  - *Inputs:* mode (rung 1–4), wind speed *w* (0–8 m/s), tilt at release *θ* (0–45°), speed at release *v₀*.
  - *Acro:* the quad keeps its tilt. If height is held, the horizontal acceleration is *a = g·tan θ*. At 30° that is 9.81 × 0.577 ≈ 5.7 m/s², so after 2 s it is doing about 11 m/s (≈ 41 km/h), ignoring drag.
  - *Angle and altitude hold:* the quad levels, then coasts and joins the wind. In 4 m/s wind it drifts about 40 m in 10 s once it has matched the air. (Simplified: drag time constant assumed at 1–2 s.)
  - *Position hold:* it settles within a radius *r*. Use 1–2 m for Betaflight's GPS hold [S8] and ±0.2 m for BetaFPV's optical flow in still air [S49].
  - Toggle "GPS lost" to show it falling back to Angle [S14], and "dark or wet floor" to show flow drift [S48].
- **Widget 2, "Mode translator".** Pick a brand and mode; the matching rung lights up on the ladder, with the equivalent names on other brands (from table 4.1). It doubles as a quiz: "BetaFPV S = ? on DJI".
- **Widget 3, "Which 'mode' is this?" sorter.** Drag terms such as "Mode 2", "Angle", "Sport", "BEEPER", "SLOW", "QuickShots" and "Air mode" into four buckets plus "false friends".
- **Diagram.** A vertical ladder with a sensor stripe down the side: gyro → accelerometer → barometer or GNSS altitude → GNSS or optical flow → mission planner. Brand logos sit on each rung.
- **Myth-buster card.** A two-panel animation. In "Angle", the quad levels and floats away downwind; in "Position hold", it levels and stays put.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06-12 | beginner | EXCELLENT | The clearest plain-English account of Angle vs Horizon vs Acro, and how to tell which you are in | Opinionated (acro-first); no hold modes, DJI or kits. The angle-vs-acro decision belongs to the rates topic |
| R2 | Modes — Betaflight | https://betaflight.com/docs/wiki/guides/current/Modes | docs | current (2026) | intermediate | GOOD | The official list of every Modes-tab entry, including ALTHOLD, POS HOLD and AUTOPILOT; definitions of Angle, Horizon, Headfree and Air mode | Terse; mixes switches and flight modes; no beginner guidance |
| R3 | Betaflight Modes Explained and How to Setup — Oscar Liang | https://oscarliang.com/betaflight-modes/ | article | 2023-02-17 | beginner | GOOD (dated) | What each Modes-tab entry does and how to assign switches | Pre-2025.12: no Altitude/Position Hold, Chirp or Autopilot |
| R4 | Position Hold 2025.12 — Betaflight | https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12 | docs | 2025-12 (draft v1.1) | deep | GOOD | The authoritative description of how Altitude and Position Hold behave and fail | Partly superseded by 2026.6 (velocity sticks, `trust_mag`; `pos_hold_without_mag` removed) |
| R5 | 2026.6 Release Notes — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 | deep | GOOD | What changed: optical-flow hold, rebuilt GPS Rescue, simulation-only Autopilot | Long and developer-oriented |
| R6 | How to Setup Position Hold and Altitude Hold in Betaflight — Oscar Liang | https://oscarliang.com/betaflight-position-hold/ | article | 2026-01-13 | intermediate | GOOD | Practical set-up and an honest "not foolproof" verdict | Says Alt Hold uses only the barometer (official docs disagree); predates 2026.6 behaviour |
| R7 | How to Setup Betaflight Turtle Mode (Flip Over After Crash) — Oscar Liang | https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/ | article | 2026-03-12 | beginner | EXCELLENT | Current (2025.12 crash-flip changes), with clear limits (DShot, tangled props) | Betaflight only |
| R8 | Modes and Navigation modes — INAV wiki | https://github.com/iNavFlight/inav/wiki/Modes | docs | current wiki | intermediate | GOOD | The only full explanation of INAV's modes, with a sensor-requirement table on the Navigation page | Dense; plane and copter notes mixed; Mode ID list out of date vs 9.1.0 |
| R9 | Flight Modes (Copter) — ArduPilot | https://ardupilot.org/copter/docs/flight-modes.html | docs | current | intermediate | EXCELLENT (as a reference) | One table showing altitude/position control and GPS dependency per mode, plus a beginner progression | Not FPV-oriented; many modes irrelevant to hobby FPV |
| R10 | DJI Avata 2 User Manual (pp. 33–44) — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | PDF manual | v1.0 (2024-05) | beginner | EXCELLENT (for owners) | Exact N/S/M definitions, motion-controller operation, Easy ACRO limits | Predates later firmware (Goggles N3, Power Loop) |
| R11 | DJI Neo 2 User Manual v1.2, §4.1 — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | PDF manual | 2025-12 | beginner | EXCELLENT | Which controller gives which modes; DJI's own limits on Manual | Owners only |
| R12 | DJI FPV Remote Controller 3 User Manual v1.2, "Using Manual Mode" — DJI | https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf | PDF manual | 2026-03 | beginner–intermediate | EXCELLENT | How Manual mode is gated, enabled and escaped (Flight Pause) | Owners only |
| R13 | Review: Antigravity A1 — Oscar Liang (Flight Modes, Grip sections) | https://oscarliang.com/antigravity-a1/ | article | 2025-12-11 | beginner | GOOD | Clear FreeMotion vs FPV-mode explanation and C/N/S levels | Predates the April 2026 update and the October 2026 stick controller |
| R14 | Review: BetaFPV Aquila20 FPV Drone Kit — Oscar Liang | https://oscarliang.com/betafpv-aquila20/ | article | 2025-11-23 | beginner | GOOD | Plain-English N/S/M = position hold / Angle / manual on a current kit | Says M has "no stabilization" (it has rate stabilisation) |
| R15 | Review: DJI Neo 2 — Oscar Liang | https://oscarliang.com/dji-neo-2/ | article | 2026-07-05 | beginner | GOOD | How N/S/M feel on a camera drone; why the motion controller does not teach FPV | Product-review framing |
| R16 | Cetus X FPV Kit User Manual (Cetus FC version), §3.5 — BetaFPV | https://support.betafpv.com/hc/en-us/articles/15913888723609-Manual-for-Cetus-X-FPV-Kit-Cetus-Version- | PDF manual | 2023-02-09 | beginner | GOOD | The best primary definition of kit-style N/S/M behaviour | Product sold out; Aquila manuals do not define the modes as clearly |
| R17 | Optic Flow and Rangefinder Setup Guide — INAV wiki | https://github.com/iNavFlight/inav/wiki/Optic-Flow-and-Rangefinder | docs | undated | deep | AVOID (for beginners) | — | Its authors mark it DRAFT and "may contain errors" |
| R18 | How to Set Up Optical Flow & Rangefinder Sensors in iNav — Oscar Liang | https://oscarliang.com/setup-optical-flow-rangefinder-inav/ | article | 2024-06-25 | intermediate | OUTDATED | Concept of flow plus rangefinder hold [S65] | INAV 7-era; commenters report mode changes in INAV 8 and 9 |
| R19 | HoverAir Specs Comparison — HoverAir | https://hoverair.com/pages/specs-comparison | product page | 2026 | beginner | GOOD (list only) | The full list of HoverAir's named modes | Marketing; per-model support shown only as icons |

**Verdict: build the core, link for depth.** No existing resource untangles the four meanings of "mode", puts Betaflight, INAV, ArduPilot, DJI, Antigravity, HoverAir, toys and beginner kits on one ladder, or tells an Indian beginner which of these products they can actually buy. Existing material is brand-siloed (Betaflight docs, DJI manuals, INAV wiki), often dated (pre-2025.12), and in places wrong or contradictory. We should therefore **build**:
- the "meanings of mode" box;
- the autonomy ladder;
- the firmware-stamped translation table;
- the kit-defaults table;
- the "let go of the sticks" widget.

We should **link** to R1 for Angle, Horizon and Acro; R7 for turtle; R10–R12 for DJI owners; and R4 with R5 for advanced readers enabling holds, after the *gps-failsafe-recovery* chapter. Sub-areas with no good existing material: cross-brand mapping; the BetaFPV-versus-DJI N/S/M naming clash; Betaflight 2026.6 optical-flow hold explained for beginners; toy modes (only marketing pages exist); and the A1's new stick controller. Video resources were not evaluated (see Open questions).

## 10. Open questions

1. **Avata 2 Manual mode with the FPV Remote Controller 2.** Does Manual mode work with the FPV Remote Controller 2 (via Goggles 2 or Integra) after firmware V01.00.0300? DJI's manual names only the FPV Remote Controller 3 [S21][S22]. Not verified.
2. **Antigravity A1 firmware and the new controller.** What are the A1's firmware version numbers, and does the October 2026 stick controller enable any non-self-levelling mode? Antigravity's page is silent on both [S40].
3. **EMAX firmware.** Which Betaflight version and switch layout do the Tinyhawk 3 Plus and Tinyhawk Lite / Lite Adventure ship with? Not published [S53].
4. **GEPRC TinyGO firmware.** Do late-2026 TinyGO units still ship with the June 2023 Betaflight 4.4.0 configuration [S55]?
5. **HoverAir details.** Firmware versions, which of the 21 named modes each model supports, and whether a return-to-home exists. Not established; the comparison page uses icons [S42].
6. **Neo 2 Manual-mode firmware.** Which version actually introduced Manual mode, V01.00.0300 or V01.00.0400? DJI's own documents disagree [S28][S29].
7. **Aquila20 N-mode sensors.** Does N mode use a barometer, LiDAR, optical flow, or all three [S50][S52]?
8. **Availability in India.** Indian availability of the HoverAir, the Tello and the Antigravity stick controller was not checked. FPV-kit availability is left to *beginner-products-2026*.
9. **Tello status.** Whether the Ryze Tello is still sold was not checked; its manual dates from 2018 [S46].
10. **Search budget.** The session's web-search budget was exhausted before research began. Sources were found by following links from official sites and from URLs already cited in sibling dossiers. A fresh search could add more recent explainers, especially **video** (for example Joshua Bardwell's) and any GetFPV Learn article; none was evaluated here.

## 11. Sources

[S1] Modes — Betaflight — https://betaflight.com/docs/wiki/guides/current/Modes
     Published/updated: undated (site © 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: Mode list IDs 0–56 including ALTHOLD, POS HOLD, AUTOPILOT; Rate/Acro is the default "whenever no auto-leveled mode is enabled"; Angle, Horizon, Headfree and Airmode definitions.

[S2] src/main/msp/msp_box.c at tag 2026.6.2 — Betaflight (GitHub) — https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/msp/msp_box.c
     Published/updated: 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: 50 active mode boxes (permanent IDs 0–57); Angle, Horizon, Alt Hold and Pos Hold offered only with an accelerometer; the AIR MODE box is shown only when the Airmode feature is off.

[S3] src/main/config/feature.c at tag 2026.6.2 — Betaflight (GitHub) — https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/config/feature.c
     Published/updated: 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: default enabledFeatures include FEATURE_ANTI_GRAVITY and FEATURE_AIRMODE.

[S4] 2025.12 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2025-12-Release-Notes
     Published/updated: undated (release Dec 2025) · Accessed: 2026-11-15 · Tier: A
     Supports: New "Altitude Hold, Position Hold"; updated Turtle/Crashflip mode; calendar versioning YYYY.M.PATCH with a release about every 6 months.

[S5] 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: undated (2026.6 series) · Accessed: 2026-11-15 · Tier: A
     Supports: Optical-flow position and altitude hold (Upixel UP-T1-001-Plus, 2.5 cm–12 m, "ideal for indoor flying"); GPS Rescue rebuilt on the position estimator; stick input in position hold requests a velocity; `trust_mag` default OFF; Autopilot experimental, simulation-only, up to 30 waypoints.

[S6] Releases — betaflight/betaflight (GitHub) — https://github.com/betaflight/betaflight/releases
     Published/updated: 2026-09-16 (latest) · Accessed: 2026-11-15 · Tier: A
     Supports: 2026.6.2 marked Latest, released 16 Sep; 2026.6.1 released 2 Aug; 2026.6.1 change list includes "optical flow position hold" and "AUTOPILOT mode".

[S7] Tags (older page) — betaflight/betaflight (GitHub) — https://github.com/betaflight/betaflight/tags?after=4.5.4
     Published/updated: 2026-02-08 (newest tag on page) · Accessed: 2026-11-15 · Tier: A
     Supports: 2025.12.1 tagged "RELEASE: 2025.12.1" on Dec 25, 2025; release candidates RC1–RC4 from Oct to Dec 2025.

[S8] Position Hold 2025.12 — Betaflight — https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12
     Published/updated: undated ("draft v1.1", 2025.12) · Accessed: 2026-11-15 · Tier: A
     Supports: Alt Hold alone gives "NO position stability"; 0.5–1 m height and 1–2 m position accuracy; holds run in Angle mode; GPS essential, compass strongly recommended; cannot arm in either mode; GPS Rescue overrides Position Hold; barometer errors with temperature changes.

[S9] 2025.12 CLI Command Line Reference — Betaflight — https://betaflight.com/docs/wiki/guides/current/Betaflight-2025.12-CLI-commands
     Published/updated: undated (2025.12) · Accessed: 2026-11-15 · Tier: A
     Supports: angle_limit = 60 (range 10–80); horizon_level_strength = 75; horizon_limit_degrees = 135; altitude_source = DEFAULT, BARO_ONLY, GPS_ONLY; crashflip_rate = 0.

[S10] Launch Control — Betaflight — https://betaflight.com/docs/wiki/guides/current/Launch-Control
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Race-start aid since 4.0; launch_trigger_throttle_percent default 20; won't activate if armed in a flight mode other than acro.

[S11] Acro Trainer — Betaflight — https://betaflight.com/docs/wiki/guides/current/Acro-Trainer
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Angle-limiting mode for learners in acro; acro_trainer_angle_limit 10–80°; needs accelerometer; disabled in Angle or Horizon.

[S12] GPS Rescue — Betaflight — https://betaflight.com/docs/wiki/guides/current/GPS-Rescue
     Published/updated: undated (covers 4.4 and later) · Accessed: 2026-11-15 · Tier: A
     Supports: Rescue sequence (level mode, climb, rotate at 180°/s to home, fly, descend, disarm); "Even if you do everything right, GPS Rescue may not bring the craft home!"

[S13] Modes — INAV wiki (Markdown source) — https://raw.githubusercontent.com/wiki/iNavFlight/inav/Modes.md
     Published/updated: undated (current wiki) · Accessed: 2026-11-15 · Tier: A
     Supports: ACRO is the default mode with no selection box; ANGLE, HORIZON, AIR MODE, MANUAL (FW, no stabilisation), TURTLE (MC), HEADING HOLD, SURFACE, TERRAIN AGL HOLD; a Mode ID list of 48 entries.

[S14] Navigation modes — INAV wiki (Markdown source) — https://raw.githubusercontent.com/wiki/iNavFlight/inav/Navigation-modes.md
     Published/updated: undated (current wiki) · Accessed: 2026-11-15 · Tier: A
     Supports: "All multicopter navigation flight modes are self contained"; ALTHOLD is a modifier best used with ANGLE; POSHOLD, COURSE HOLD (MC since 7.0; position held below 0.5 m/s), CRUISE, RTH (climb if >10 m, land within 1 m), WP (120 waypoints since 4.0); on GPS loss POSHOLD falls back to forced ANGLE.

[S15] Optic Flow and Rangefinder Setup Guide — INAV wiki (Markdown source) — https://raw.githubusercontent.com/wiki/iNavFlight/inav/Optic-Flow-and-Rangefinder.md
     Published/updated: undated; marked "DRAFT … MAY CONTAIN ERRORS" · Accessed: 2026-11-15 · Tier: A (draft)
     Supports: GPS-free POSHOLD with flow plus rangefinder; works best 10 cm–3 m over textured ground; drifts over time; GPS overrides flow.

[S16] Releases — iNavFlight/inav (GitHub) — https://github.com/iNavFlight/inav/releases
     Published/updated: 2026-09-29 (latest pre-release) · Accessed: 2026-11-15 · Tier: A
     Supports: INAV 9.1.0 "Latest", released 9 Jul 2026; 10.0.0-RC2 on 29 Sep 2026, "stable release planned for December"; 10.0 adds Terrain AGL Hold.

[S17] src/main/fc/rc_modes.h at tag 9.1.0 — iNavFlight/inav (GitHub) — https://raw.githubusercontent.com/iNavFlight/inav/9.1.0/src/main/fc/rc_modes.h
     Published/updated: 2026-07-09 · Accessed: 2026-11-15 · Tier: A
     Supports: boxId enum BOXARM = 0 … BOXGIMBALHTRK = 59, with no ID 23: 59 mode boxes.

[S18] Flight Modes (Copter) — ArduPilot — https://ardupilot.org/copter/docs/flight-modes.html
     Published/updated: undated (current docs) · Accessed: 2026-11-15 · Tier: A
     Supports: "25 flight built-in flight modes, 10 of which are regularly used"; per-mode altitude/position control and GPS dependency table; recommended order Stabilize, Alt Hold, Loiter, RTL, Auto.

[S19] ArduCopter/mode.h at tag Copter-4.7.2 — ArduPilot (GitHub) — https://raw.githubusercontent.com/ArduPilot/ardupilot/Copter-4.7.2/ArduCopter/mode.h
     Published/updated: 2026-10 (tag) · Accessed: 2026-11-15 · Tier: A
     Supports: Mode enum STABILIZE = 0 … TURTLE = 28 (26 entries); AUTO_RTL "is not a true mode"; FLOWHOLD "holds position with optical flow".

[S20] Releases — ArduPilot/ardupilot (GitHub) — https://github.com/ArduPilot/ardupilot/releases
     Published/updated: 2026-10-14 · Accessed: 2026-11-15 · Tier: A
     Supports: "Copter-4.7.2 was released as the stable/official version for multicopters … on 11-Oct-2026".

[S21] DJI Avata 2 User Manual v1.0 — DJI — https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf
     Published/updated: 2024-05 (v1.0; file dated 2025-01-08) · Accessed: 2026-11-15 · Tier: A
     Supports: N/S/M definitions; Manual mode "only supported when using the DJI FPV Remote Controller 3"; Beginner mode 1 m/s; RC Motion 3 operation; Easy ACRO limits; gimbal locked in M; speeds 8/16/27 m/s (19 m/s EU); caution above 3,000 m; braking distances.

[S22] DJI Avata 2 Release Notes — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/avata-2/RN/DJI_Avata_2_Release_Notes_EN.pdf
     Published/updated: 2026-07-30 · Accessed: 2026-11-15 · Tier: A
     Supports: Current firmware V01.00.0500; V01.00.0200 added Easy ACRO, Beginner mode and Manual mode with FPV RC 3; V01.00.0300 added FPV Remote Controller 2 support with Goggles 2 and Integra; V01.00.0400 added Power Loop.

[S23] DJI FPV Remote Controller 3 User Manual v1.2 — DJI — https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf
     Published/updated: 2026-03 · Accessed: 2026-11-15 · Tier: A
     Supports: "Manual mode is disabled by default"; tighten throttle screws; cannot enable if max distance is under 30 m; first-use attitude restriction; Gain and Expo; Flight Pause brakes and switches to Normal; stick Modes 1/2/3.

[S24] DJI Avata 360 User Manual v1.0 — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/avata-360/UM/20260623/DJI_Avata_360_User_Manual_en.pdf
     Published/updated: 2026-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Normal/Sport/Cine with DJI RC 2, Normal/Sport with the motion controller; obstacle avoidance off in Sport; ATTI fallback; intelligent modes only in 360° mode; default stick Mode 2.

[S25] DJI Avata 360 Release Notes — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/avata-360/RN/20261113/DJI_Avata_360_Release_Notes_EN.pdf
     Published/updated: 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: Firmware v01.00.0900; v01.00.0800 "Added Waypoint Flight"; v01.00.0100 "Added support for DJI FPV Remote Controller 3" and Sport speed 18 m/s.

[S26] DJI Avata 360 Specs — DJI — https://www.dji.com/avata-360/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Max horizontal speed 6 m/s (Cine), 16 m/s (Normal), 18 m/s (Sport).

[S27] DJI Neo 2 User Manual v1.2 — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf
     Published/updated: 2025-12 · Accessed: 2026-11-15 · Tier: A
     Supports: Mode availability by controller (palm/app none; RC-N3 N/S/C; motion N/S; FPV RC N/S/M); "entry-level drone for Manual mode"; ATTI fallback; braking 15 m (Sport) and 5 m (vertical); obstacle avoidance off in Sport and Manual.

[S28] DJI Neo 2 Release Notes (cumulative) — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/neo-2/RN/20261020/DJI_Neo_2_Release_Notes_en.pdf
     Published/updated: 2026-10-20 · Accessed: 2026-11-15 · Tier: A
     Supports: Current firmware V01.00.0800; V01.00.0300 (2025-11-06) "Added Manual mode when used with DJI Goggles N3/DJI Goggles 3 and DJI FPV Controller 3"; Apple Watch control in V01.00.0500.

[S29] DJI Neo 2 Release Notes (November 2025 edition) — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/RN/20251107/DJI_Neo_2_Release_Notes_en.pdf
     Published/updated: 2025-11-07 · Accessed: 2026-11-15 · Tier: A
     Supports: V01.00.0400 (2025-11-07) credited with "Added Manual mode…", which conflicts with S28's V01.00.0300.

[S30] DJI Neo 2 Specs — DJI — https://www.dji.com/neo-2/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Max horizontal speed 8 m/s (Normal), 12 m/s (Sport); ascent 0.5 m/s (Cine).

[S31] DJI Avata 360 firmware update article (with 7 Apr 2026 correction) — DroneXL — https://dronexl.co/2026/04/06/dji-avata-360-firmware-update/
     Published/updated: 2026-04-06, corrected 2026-04-07 · Accessed: 2026-11-15 · Tier: B
     Supports: Correction: "The Avata 360 currently supports only Normal and Sport mode"; Manual reportedly existed in early betas and was removed.

[S32] DJI Avata 360: How Does It Compared to the Antigravity A1? — Oscar Liang — https://oscarliang.com/dji-avata-360/
     Published/updated: 2026-03-17 · Accessed: 2026-11-15 · Tier: B
     Supports: "doesn't support manual mode … It only support N and S mode (both are self-leveling flight modes)"; flips are automatic.

[S33] Review: DJI Neo 2 Selfie/FPV Drone — Oscar Liang — https://oscarliang.com/dji-neo-2/
     Published/updated: 2026-07-05 · Accessed: 2026-11-15 · Tier: B
     Supports: The motion controller "does not teach real FPV skills"; goggle flying needs the transceiver module; Manual added by firmware after release.

[S34] Betaflight 2025.12 (4.6) New Features & Improvements — Oscar Liang — https://oscarliang.com/betaflight-4-6/
     Published/updated: 2025-10-22 (updated note June 2026) · Accessed: 2026-11-15 · Tier: B
     Supports: Title equates "Betaflight 2025.12 (4.6)", i.e. 4.6 was the development name of 2025.12.

[S35] Review: Antigravity A1 – The 8K 360 Camera Drone That Changes How You Fly — Oscar Liang — https://oscarliang.com/antigravity-a1/
     Published/updated: 2025-12-11 · Accessed: 2026-11-15 · Tier: B
     Supports: Grip layout (11 inputs); FreeMotion vs FPV mode; C/N/S speed modes, defaults reset each take-off; tap brake to stop, hold for RTH; "no acro mode"; Sky Path, Sky Genie, Deep Track.

[S36] Antigravity A1 review — DroneXL — https://dronexl.co/2025/12/04/antigravity-a1-review-360-drone/
     Published/updated: 2025-12-04 · Accessed: 2026-11-15 · Tier: B
     Supports: The Grip responds "especially in FPV mode"; good for flying "without necessarily learning manual FPV skills".

[S37] Antigravity A1 spring update — DroneXL — https://dronexl.co/2026/04/28/antigravity-a1-spring-update/
     Published/updated: 2026-04-28 · Accessed: 2026-11-15 · Tier: B
     Supports: Firmware update adds omnidirectional obstacle avoidance and voice assistant; in FreeMotion mode head and heading are independent; a stick remote was promised for summer 2026.

[S38] Antigravity A1 Hits $799 Without Goggles. New Controller Skips the US — DroneXL — https://dronexl.co/2026/10/20/antigravity-a1-follow-me-bundle-799-remote-controller-4g-us/
     Published/updated: 2026-10-20 · Accessed: 2026-11-15 · Tier: B
     Supports: Dual-stick Remote Controller (Mode 1/2/3, needs goggles) sold in the UK, not the US; Watch and Ring remotes; Fixed View and Free View.

[S39] A1 Becomes More: Antigravity Reveals Three New Ways to Fly… — Antigravity via PR Newswire — https://www.prnewswire.com/news-releases/a1-becomes-more-antigravity-reveals-three-new-ways-to-fly-create-and-explore-with-a1-302913895.html
     Published/updated: 2026-10-20 · Accessed: 2026-11-15 · Tier: A (maker's own release)
     Supports: Remote Controller brings "familiar dual-stick controls"; new Fixed View; Watch Remote GPS and Ring Remote "Drag-to-Fly"; controller requires the Vision goggles.

[S40] A1 Remote Controller — Antigravity (UK store) — https://www.antigravity.tech/gb/accessories/a1-remote-controller/buy
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Supports Mode 1, 2 and 3; Fixed View and Free View; requires Vision goggles; "acrobatic flight maneuvers, like sweeping orbits" (no manual mode stated).

[S41] Antigravity A1 Drone (DE001) spec sheet — Antigravity (hosted by Abt) — https://content.abt.com/documents/175828/Insta360-Antigravity-A1-Drone-DE001-spec-sheet.pdf
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Max horizontal speed 16 m/s (S), 12 m/s (N), 3 m/s (C); ascent 8/6/3 m/s.

[S42] HOVERAir Specs Comparison — HoverAir (Zero Zero Robotics) — https://hoverair.com/pages/specs-comparison
     Published/updated: undated (2026 line-up) · Accessed: 2026-11-15 · Tier: A
     Supports: Flight-mode list of 21 names (Follow, Orbit, Hover … Manual Control, AI Framing, 3D Worlds); X1 PROMAX max horizontal speed 11.7 m/s.

[S43] HOVERAir X1 PRO and PROMAX — HoverAir — https://hoverair.com/pages/x1-pro-and-promax
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "15 cinematic flight modes"; optional manual control from the phone or a modular controller (wearable Beacon, motion control, two-handed).

[S44] HS210FS — Holy Stone — https://www.holystone.com/en/Drones/Mini-drone/HS210FS.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: One-key take-off/landing (~1.5 m hover), altitude hold, headless mode, 3 speed modes, toss launch, 360° flip, circle fly; no GPS or return-to-home.

[S45] HS200P — Holy Stone — https://www.holystone.com/en/Drones/Beginner/HS200P.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Optical flow "is hover assistance, not GPS positioning or obstacle avoidance"; needs light and texture; altitude hold, headless, 3 speeds.

[S46] Tello User Manual v1.2 — Ryze Tech — https://terra-1-g.djicdn.com/2d4dce68897a46b19fc717f3576b7c6a/%E4%BA%A7%E5%93%81Info%20%E6%96%87%E4%BB%B6/Tello_User_Manual_V1.2_EN.pdf
     Published/updated: 2018-04 · Accessed: 2026-11-15 · Tier: A
     Supports: Slow (9°, 10.8 km/h) and Fast (25°, 28.8 km/h); vision positioning 0.3–10 m; ATTI fallback; Throw & Go, 8D Flips, Bounce, Up & Away, EZ Shots.

[S47] Cetus X FPV Kit product data — BetaFPV — https://betafpv.com/products/cetus-x-fpv-kit.json
     Published/updated: 2026-11-14 (page data) · Accessed: 2026-11-15 · Tier: A
     Supports: Cetus FC version: N/S/M/Turtle, barometer "position hold" (stay at the current height) in N only; Betaflight version: Angle/Horizon/Air/Turtle; both variants unavailable.

[S48] Cetus X FPV Kit User Manual (Cetus Flight Controller Version) — BetaFPV — https://support.betafpv.com/hc/en-us/articles/15913888723609-Manual-for-Cetus-X-FPV-Kit-Cetus-Version-
     Published/updated: 2023-02-09 (manual PDF attachment) · Accessed: 2026-11-15 · Tier: A
     Supports: N holds a fixed point with altitude and position assist; S self-levels with manual throttle; M rate control; Turtle; SLOW/MID/FAST (M: MID/FAST only); optical flow on by default and ToF off in N; poor surfaces (dim, water, smooth tiles).

[S49] Cetus FPV Kit product data — BetaFPV — https://betafpv.com/products/cetus-fpv-kit.json
     Published/updated: 2026-11-14 (page data) · Accessed: 2026-11-15 · Tier: A
     Supports: LiteSilver firmware (Silverware + FreeRTOS); optical flow effective 0.3–3 m; auto-hover ±0.2 m horizontal, ±0.3 m vertical; altitude hold only in N; N/S/M with SLOW/MID/FAST.

[S50] Store catalogue (products.json, pages 1–3) — BetaFPV — https://betafpv.com/products.json?limit=250&page=1
     Published/updated: 2026-11-14 (product data) · Accessed: 2026-11-15 · Tier: A
     Supports: All Cetus kits available = false; Aquila16, Aquila20 and Aquila20 HD available; Aquila20 N mode = barometric altitude hold and stable hover, S and M "disable all assists"; Aquila16 N/S/M with SLOW/MID/FAST; kit radios in Mode 2.

[S51] Firmware for Aquila20 FPV Kit & Aquila20 HD FPV Kit — BetaFPV Support — https://support.betafpv.com/hc/en-us/articles/51689346668057-Firmare-for-Aquila20-FPV-Kit-Aquila20-HD-FPV-Kit
     Published/updated: c. 2026-05 (latest file 2026-02-26) · Accessed: 2026-11-15 · Tier: A
     Supports: Aquila20_FC_v2.3.8_20260226 firmware; updated through the BETAFPV Configurator.

[S52] Review: BetaFPV Aquila20 FPV Drone Kit — Oscar Liang — https://oscarliang.com/betafpv-aquila20/
     Published/updated: 2025-11-23 · Accessed: 2026-11-15 · Tier: B
     Supports: "Aquila20 does NOT run Betaflight"; N mode "essentially position hold" with LiDAR and optical flow; S "basically Angle mode"; M full manual.

[S53] Store catalogue (products.json) — EMAX USA — https://shop.emax-usa.com/products.json?limit=250
     Published/updated: 2026-11-15 (product data) · Accessed: 2026-11-15 · Tier: A
     Supports: Tinyhawk 3 Plus RTF runs Betaflight with "self-level beginner mode", "semi-self-level" and "full manual (acro)"; Tinyhawk Lite and Lite Adventure RTF "pre-tuned", no modes listed; availability flags.

[S54] TinyGo downloads — GEPRC — https://geprc.com/downloads/tinygo/
     Published/updated: undated (files 2021–2023) · Accessed: 2026-11-15 · Tier: A
     Supports: Factory CLI dumps for Betaflight 4.2.5, 4.3.2 and ELRS 4.4.0; TinyRadio GR8 manual.

[S55] TinyGo-ELRS-2.4G-4.4.0 CLI dump — GEPRC — https://geprc.com/wp-content/uploads/2023/06/TinyGo-ELRS-2.4G-4.4.0.txt
     Published/updated: 2023-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Betaflight 4.4.0; aux lines: ARM on AUX1, ANGLE (AUX4 low), HORIZON (AUX4 mid), turtle on AUX3; feature AIRMODE; level_limit = 55.

[S56] GEPRC TinyGO LED FPV Whoop RTF — GEPRC — https://geprc.com/product/geprc-tinygo-led-fpv-whoop-rtf/
     Published/updated: changelog to 2022-12-16 · Accessed: 2026-11-15 · Tier: A
     Supports: Kit options "Mode1 (Right Throttle) / Mode2 (Left Throttle)"; TinyRadio GR8 FHSS radio; Betaflight OSD.

[S57] Dump file for Mobula6 2024 (Betaflight 4.4.0) — Happymodel — https://www.happymodel.cn/wp-content/uploads/2024/02/Dump-file-for-Mobula6-2024.txt
     Published/updated: 2024-02 (posted 2024-03-23) · Accessed: 2026-11-15 · Tier: A
     Supports: Betaflight 4.4.0 (CRAZYBEEF4SX1280); only ARM and FLIP OVER AFTER CRASH assigned; feature AIRMODE.

[S58] Mobula7 O4 dump file for Betaflight 4.5.1 — Happymodel — https://www.happymodel.cn/wp-content/uploads/2025/01/Mobula7-O4-dump-for-betaflight-4.5.1.txt
     Published/updated: 2025-01 · Accessed: 2026-11-15 · Tier: A
     Supports: Betaflight 4.5.1; ANGLE on AUX2 (900–1200), turtle on AUX3; angle_limit = 60.

[S59] M8 FREESTYLE HD dump file for Betaflight 4.6.0 — Happymodel — https://www.happymodel.cn/wp-content/uploads/2025/01/M8-FREESTYLE-HD-dump-file-for-Betaflight-4.6.0.txt
     Published/updated: build dated 2025-05-12 (file in 2025/01 folder) · Accessed: 2026-11-15 · Tier: A
     Supports: Betaflight 4.6.0 development build; ANGLE (AUX4 high), HORIZON (AUX4 mid), turtle on AUX2.

[S60] Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang — https://oscarliang.com/acro-angle-horizon-modes/
     Published/updated: 2026-06-12 · Accessed: 2026-11-15 · Tier: B
     Supports: Angle = self-level plus limited tilt; Horizon = self-level near centre, flips at full stick; Acro holds tilt; he keeps Angle on a switch for emergencies.

[S61] Betaflight Modes Explained and How to Setup — Oscar Liang — https://oscarliang.com/betaflight-modes/
     Published/updated: 2023-02-17 · Accessed: 2026-11-15 · Tier: B
     Supports: "not all the modes are flight modes"; Acro is not in the Modes tab; Angle/Horizon vanish if the accelerometer is off; Airmode can spool motors on the ground.

[S62] How to Setup Position Hold and Altitude Hold in Betaflight — Oscar Liang — https://oscarliang.com/betaflight-position-hold/
     Published/updated: 2026-01-13 · Accessed: 2026-11-15 · Tier: B
     Supports: Angle "won't hold position perfectly like a DJI drone"; holds "not foolproof (yet)"; claims Alt Hold uses only the barometer (disputed by S8/S9).

[S63] Betaflight 2026.6 New Features and Improvements — Oscar Liang — https://oscarliang.com/betaflight-2026-6/
     Published/updated: 2026-09-02 · Accessed: 2026-11-15 · Tier: B
     Supports: In 2026.6 "you remain inside the Position Hold controller" and stick input is a velocity request; trust_mag default OFF; optical-flow hold added.

[S64] How to Setup Betaflight Turtle Mode (Flip Over After Crash) — Oscar Liang — https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/
     Published/updated: 2026-03-12 · Accessed: 2026-11-15 · Tier: B
     Supports: Turtle needs DShot; brushed quads unsupported; stall risk with tangled props; 2025.12 crash-flip needs crashflip_rate set (default 0).

[S65] How to Set Up Optical Flow & Rangefinder Sensors in iNav — Oscar Liang — https://oscarliang.com/setup-optical-flow-rangefinder-inav/
     Published/updated: 2024-06-25 · Accessed: 2026-11-15 · Tier: B
     Supports: Flow plus rangefinder improves INAV POSHOLD/ALTHOLD; reader comments (2025–2026) report mode differences in INAV 8 and 9 (basis for the OUTDATED verdict).

[S66] DJI Avata 2 Smart Combo (Fly More Combo) — Everse (Indian retailer) — https://everse.in/product/dji-avata-2-smart-combo-fly-more-combo
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: Sealed new "In Stock"; "Within India, available only to authorised entities."

[S67] DJI Neo 2 (drone only) — Everse — https://everse.in/product/dji-neo-2-drone-only
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: Sealed new "In Stock"; same "available only to authorised entities" note.

[S68] Insta360 Antigravity A1 Standard Bundle — Everse — https://everse.in/product/insta360-antigravity-a1-standard-bundle
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: Sealed new "In Stock"; same "available only to authorised entities" note.

[S70] Copter-4.7.3 release — ArduPilot (GitHub) — https://github.com/ArduPilot/ardupilot/releases/tag/Copter-4.7.3
     Published/updated: 2026-11-19 · Accessed: 2026-11-27 · Tier: A
     Supports: "Copter-4.7.3 was released as the stable version for multicopters and traditional helicopters on 19-Nov-2026".

[S69] DJI Avata category — Jetayu Gadgets (Indian retailer) — https://jetayugadgets.com/categories/dji-avata
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: DJI Avata 360 listed (₹1,49,499); "In India, available only to defence, R&D, government, educational & other authorised entities."

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | No review rounds yet (initial submission, 2026-11-15) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K1 Betaflight stable is 2026.6.2 (16 Sep 2026) | confirmed | Nothing newer in the releases list on 27 Nov | [S6] |
| K10 INAV stable 9.1.0; 10.0.0-RC2 is a pre-release | confirmed | Nothing newer on 27 Nov | [S16] |
| K13 ArduPilot Copter stable is 4.7.2 | outdated | Copter-4.7.3 became stable on 19 Nov 2026. Updated K13, section 3 and table 4.1; added [S70]. Mode count (K14) was checked in 4.7.2 only, so it is flagged as not re-counted | [S70] |
| K3 Betaflight 2026.6.2 has 50 mode entries, IDs up to 57 | confirmed | Re-counted 50 entries in msp_box.c; highest permanent ID 57 | [S2] |
| K4 Angle limit 60 default, range 10-80 | confirmed | None | [S9] |
| K5 Air mode on by default | confirmed | `FEATURE_AIRMODE` is in the default features | [S3] |
| K15 Avata 2 speeds 8 / 16 / 27 m/s (19 m/s EU) | confirmed | None | [S21] |
| K16 Avata 2 Manual only with FPV Remote Controller 3 | confirmed | The manual also says the Motion Controller 3 does not support Manual | [S21] |
| K17 Avata 2 Beginner mode, 1 m/s, default on first flight | confirmed | None | [S21] |
| Avata 2 firmware V01.00.0500 (30 Jul 2026) is current | confirmed | None | [S22] |
| Avata 2 caution above 3,000 m in Manual mode | confirmed | The manual lists it as one of three unstable-turn situations; also advises extra braking room above 3,000 m | [S21] |
| K19 Avata 360 has no Manual mode (v01.00.0900, 13 Nov 2026) | confirmed | No newer notes found; Manual mode not mentioned in the notes | [S25] |
| K20 Neo 2 Manual mode added Nov 2025 with Goggles N3/3 and FPV RC 3 | confirmed | The cumulative notes still list it under V01.00.0300; the version conflict with [S29] stays open | [S28] |
| K23 Antigravity stick controller launched 20 Oct 2026 | confirmed | The maker's release says it was available from 20 Oct 2026 | [S39] |
| K26 Every Cetus kit is not purchasable; Aquila kits are | corrected | Re-checked 27 Nov: all Cetus kits (incl. Lite, Pro, X HD) unavailable. Aquila16 HD is also purchasable and was missing from the list; added | [S50] |
| Section 5: Indian retailers list Avata 2, Neo 2, A1 and Avata 360 for authorised entities only; Avata 360 at 1,49,499 rupees | confirmed | Wording re-read on the retailer pages. Prices change; quote them only with a date | [S66][S67][S68][S69] |
| India import law for complete drones | uncertain | Not researched in this dossier; added an UNCERTAIN note pointing to *india-import-customs*. No 2026 change found in a quick search; DGFT text not opened | none |
