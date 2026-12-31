# Troubleshooting by symptom, and how much tuning a beginner needs

- **Topic ID:** troubleshooting-and-tuning-basics
- **Part:** H. Setup, safety and maintenance
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

Most "my drone won't fly" problems are not broken parts. They are a switch in the wrong position, a propeller on the wrong motor, a wire on the wrong pad, or a setting changed by a firmware update. Betaflight, the flight software on most FPV quads, helps you find them. The on-screen display (OSD) and the app's Setup tab name the reason a quad will not arm, and typing `status` in the app's command line prints a health report. The Receiver and Motors tabs show whether sticks and motors respond. Beeps are codes, and a cheap multimeter finds short circuits before you plug in a battery. Check the most common, cheapest cause first, change one thing at a time, and take the propellers off before testing motors.

A beginner rarely needs to tune. Bind-and-fly quads ship with a working tune, and Betaflight's defaults fly well on most quads of 5 inches and smaller. Shaking and hot motors usually come from a bent prop, a loose screw or a worn motor, which no setting fixes. If you change the tune, save a backup, then use a preset for your firmware version or move the simplified sliders one notch at a time. Blackbox logging and Betaflight 2026.6's experimental Autotune can wait.

In India, spares can take weeks to arrive, so a correct diagnosis saves money and flying days. When stuck, ask for help with your versions, a `diff all`, photos and a video clip.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Latest stable Betaflight firmware and app | 2026.6.2, published 16 Sep 2026 (2026.6.1 was the first final, 2 Aug 2026); next release named 2026.12 | VERIFIED | [S2][S15] | 2026-11 |
| K2 | Betaflight's own list of common flight issues | Won't arm; motors rev with no throttle (props off or pushing air up); flips and shuts off on take-off; random twitches in flight | VERIFIED | [S3] | 2026-01 page |
| K3 | UK repair shop's "every week" mistakes (Unmanned Tech, 8 May 2026) | Cold solder joints, reversed motor wires, wrong prop direction, loose battery straps: "roughly 70%" of its "won't fly" repairs, from about 200 repairs (self-reported, no method published) | PROBABLE (single Tier B, self-reported) | [S56] | 2026-05 |
| K4 | Same shop on flips at take-off | "Ninety percent of the time" a prop on backwards or a motor spinning the wrong way | PROBABLE (self-reported); cause list VERIFIED | [S56][S3][S16] | 2026-05 |
| K5 | Number of arming-disable flags by version | 4.5: 26; 2025.12: 29 (adds FLIP_SWITCH, ALT_HOLD_SW, POS_HOLD_SW); 2026.6: 30 (adds AUTOPILOT_SW). ARM_SWITCH's beep code moved 26 → 29 → 30. The wiki table still stops at ARMSWITCH = 26 | VERIFIED (source code) | [S6][S5] | 2026-11 |
| K6 | Arming beep code | 5 short "attention" beeps, then long beeps (×5) plus short beeps = flag number; only the lowest-numbered (most important) flag is beeped | VERIFIED | [S5][S6] | 2026-11 |
| K7 | What `status` prints (2026.6.2) | MCU and core temperature, detected gyro and sensors, GPS state (port, sats, HDOP, fix, position), OSD device, CPU load and loop rates, battery voltage and cell count, arming-disable flags | VERIFIED (source code) | [S6][S7] | 2026-11 |
| K8 | Default arming thresholds in 2026.6.2 | `min_check` 1050; `small_angle` 25° (180° only in RACE_PRO builds); 5 s power-on grace | VERIFIED (source code) | [S6] | 2026-11 |
| K9 | Default failsafe timeline (2026.6.2) | Loss noticed after 100 ms; last values held 300 ms; Stage 1 until 1.5 s from last good packet; then Stage 2 = drop. RXLOSS shown at least 0.5 s | VERIFIED | [S20][S6] | 2026-11 |
| K10 | GPS Rescue arming rule | Minimum 8 satellites by default; arming blocked (GPS flag) unless "allow arming without fix" (default OFF) | VERIFIED (source code) | [S6][S7] | 2026-11 |
| K11 | Typical GPS lock times | Cold start "over 30 seconds to several minutes"; hot start 10–20 s; real quads slower than interference-free tests | PROBABLE (one Tier B) | [S54][S53] | 2026-04 |
| K12 | Hot-motor check | Fly 30–60 s at 50–70% throttle on the same path; pinch the bell after landing; if you can't hold it more than a few seconds, it is too hot | PROBABLE (one expert, two articles) | [S38][S39] | 2026-05 |
| K13 | Do defaults fly well? | Betaflight: "4.3 should fly really well on defaults"; Oscar Liang: the stock tune should not give oscillation or hot motors on 5-inch and smaller | VERIFIED | [S10][S38] | 2026-05 |
| K14 | Presets have no undo | Back up first; "There is no undo function" once saved; if two presets set the same value, the last one applied wins | VERIFIED | [S9][S10] | 2026-11 |
| K15 | Tune presets declared for firmware 2026.6 | Betaflight defaults, SupaflyFPV EasyTune (3–4", 5", 6"+, 7"), AOS frame tunes (Chris Rosser), Tiny Karate, Funkolius Impetus 2 (experimental). UAV Tech's presets stop at 2025.12 | VERIFIED (repository) | [S9] | 2026-11-15 |
| K16 | Restoring settings across versions | Never paste a `diff` or `dump` from one firmware version into another; names and ranges change | VERIFIED | [S7][S10] | 2026-11 |
| K17 | What Betaflight 2026.6 "Autotune" is | Experimental app tab behind Expert Mode; analyses a blackbox log of a "chirp" frequency sweep and recommends simplified-slider values; can apply them | VERIFIED | [S1][S13] | 2026-11 |
| K18 | What Autotune needs | Firmware built with the CHIRP option (off by default; since 2025.12), `debug_mode = CHIRP`, blackbox logging, a CHIRP switch and three in-flight sweeps (default 0.2–600 Hz over 20 s per axis) | VERIFIED | [S14][S6][S42] | 2026-11 |
| K19 | Autotune reliability in 2026 | A pre-release workshop test saw "Apply" zero the pitch gains (Jul 2026); Oscar Liang (Sep 2026) advises against applying results blindly | PROBABLE (two Tier B) | [S57][S42] | 2026-09 |
| K20 | Blackbox storage | A 16 MB flash chip holds about 5–10 minutes at 2 kHz logging; blackbox is "not mandatory" for tuning | PROBABLE | [S40] | 2025-12 |
| K21 | Where logs are viewed in 2026 | Viewer built into the Betaflight App since 2026.6; standalone Blackbox Explorer repository frozen now and due to be archived on 1 Dec 2026 (announced, not yet done as of 27 Nov) | VERIFIED | [S1][S15] | 2026-08 |
| K22 | IIM-42652 gyro boards upgrading to 2026.6 | Old PID gains are effectively doubled; reset and re-tune; do not arm on the old tune | VERIFIED | [S1][S42] | 2026-08 |
| K23 | Upgrading to 2025.12 or later | "Gyro alignment" removed; if the quad flips after updating, check board alignment | VERIFIED | [S24] | 2025-12 |
| K24 | ExpressLRS 4 versus 3 | 4.0.0 (6 Feb 2026) "will not connect at all" to 3.x (release notes add "theoretically"; v4 also drops STM32 receivers such as R9M); latest 4.1.0 (17 Jul 2026); 3.x still maintained (3.6.4, 8 Jun 2026) | VERIFIED | [S28] | 2026-11 |
| K25 | ELRS 2.4 GHz sensitivity by packet rate | 500 Hz −105 dBm; 250 Hz −108 dBm; 150 Hz −112 dBm; 7 dB ≈ 2.2× free-space range | PROBABLE (Tier B; range derived) | [S51][S50] | 2026-05 |
| K26 | BLHeli_32 status | Shut down June 2024 (no firmware updates); Betaflight warns against releases after 32.7 and recommends AM32 (32-bit) and Bluejay (8-bit) | VERIFIED | [S55][S19] | 2026-10 |
| K27 | BLHeli_S/Bluejay start-up beeps | 3 beeps at power-on; 1 low beep = throttle signal detected; 1 high beep = zero throttle, ready; idle beacon about 1 beep per 3 s | VERIFIED | [S25] | stable |
| K28 | DJI O4 / O4 Wide on the bench | About 2.5–3 min standby at 25 °C even in low-power mode (O4 Pro: up to 20 min on one DJI page, "maintain thermal balance" on another); shuts itself down when too hot; DJI advises external cooling when it is well above 25 °C | VERIFIED | [S29] | 2026-11 |
| K29 | Spares shipping times to India from two makers | iFlight air post 25–35 working days (express 5–8 days, only for orders ≥ US$250 or with a BNF; from 28 Oct 2026 express base fee US$40, plus US$10 if the parcel has batteries); RadioMaster ships within 7 working days, then 7–10 days expedited | VERIFIED (store policies) | [S34][S35] | 2026-11 |
| K30 | What Betaflight wants in a bug report | Firmware and app versions, board, `diff all`, steps to reproduce, blackbox log for in-flight faults; GitHub template asks for a "Support ID" from the CLI's "Submit Support Data" button | VERIFIED | [S4][S23][S13] | 2026-10 |

## 3. Detailed findings

**Scope.** This dossier covers diagnosing faults by symptom and deciding how much tuning a beginner needs. First-time setup belongs to `first-day-setup`; physical repairs (soldering, replacing motors or arms) to `crashes-maintenance-repair`; where to ask for help and forum etiquette to `india-fpv-community-and-getting-help`. Deep material on failsafe and GPS behaviour, the radio link, video systems, ESC firmware and Indian radio law lives in `gps-failsafe-recovery`, `radio-control-link-and-transmitters`, `fpv-video-systems-2026`, `motors-props-escs` and `india-wireless-wpc`. *Method note:* the shared web-search budget was exhausted early in this session, so sources were found by browsing sites directly (sitemaps, index pages, links inside opened pages, GitHub listings). Every cited page was opened in this session.

### 3.1 What are the most common faults and their causes?

**Official view.** Betaflight's troubleshooting page groups common problems as: no COM port or cannot flash; sensors not detected; settings that reset (conflicting options); high CPU load; bidirectional DShot not working; no receiver input or wrong channel order; no OSD; little or no video range; won't arm; motors that rev up with no throttle input (usually because the props are off or pushing air upwards); flips and shuts off on take-off; and random twitches in flight [S3]. Its most recent edit (January 2026) only fixed a link. It still tells BLHeli_32 owners to "update to the latest release" [S3]. That advice is out of date: BLHeli_32 was shut down in June 2024, and its update server no longer works [S55]. Betaflight's own ESC page warns of "stuck motors, hot motors and unexpected behavior" in BLHeli_32 releases after 32.7 [S19].

**Repair-shop evidence (UK, May 2026).** The brief asks for this as evidence. Unmanned Tech, a UK shop that runs a repair bench, published "After 200 Repairs, These Are the FPV Build Mistakes We See Every Week" on 8 May 2026 [S56]. It reports:
- four errors (cold solder joints, reversed motor wires, wrong prop direction and loose battery straps) make up "roughly 70%" of its "my drone won't fly" repairs;
- at least one customer a week has a quad that flips on take-off, and "ninety percent of the time" a prop is on backwards or a motor spins the wrong way;
- wiring "gremlins": UARTs (serial ports) on the wrong pads, TX and RX swapped, signal wires routed next to power leads. A receiver set up on UART1 but wired to UART3 "will bind to your radio but show no stick movement";
- flight controllers mounted on bare carbon pick up frame resonance and oscillate "even with good PIDs";
- many burnt video transmitters from powering up without an antenna [S56].

The same shop's other 2026 workshop articles add more:
- drift is one of its top three complaints, after "won't arm" and "video noise" [S64];
- it sees three or four throttle dropouts a week, almost always electrical [S65];
- 11 of 23 desync cases were fixed by replacing the battery [S60];
- VTX units returned as "faulty" were overheating in a cramped build [S62];
- prop balance "accounted for 45%" of its jello cases [S58].

*Caveats:* these are a retailer's blog posts with product links, a question-and-answer layout written for search engines and a pseudonymous author. The counts are self-reported, with no method published. Treat the ranking as evidence and the percentages as rough. The ranking agrees with Betaflight's list and with Oscar Liang's guides [S3][S37][S38].

**Community evidence (Tier C, labelled).** In a June 2026 IntoFPV thread, a pilot reported full-throttle runaways on two all-in-one boards after a Betaflight update. The replies listed the same five checks: motor direction, prop direction, motor order, board orientation and channel map [S72]. In Oscar Liang's comment threads, one beginner's MSP flag persisted after unplugging USB until the battery was re-plugged. Another reader saw MOTOR_PROTO despite selecting DShot300, and Oscar's reply was to re-flash with DShot selected in the firmware build [S36]. In August–September 2026, IntoFPV members reported Autotune results as "inconsistent". Several said they fly most quads on stock tunes [S71].

**The pattern.** The commonest faults are configuration and assembly errors. Radio-link and power problems come next; genuinely failed parts come last. Diagnose in that order. In India a wrong guess can cost weeks (§5).

**New since 2025: faults caused by updates.** Each of these has caught experienced pilots:
- *IIM-42652 gyro + 2026.6:* the gyro's full-scale range was corrected, so old PID gains act about twice as strong. Reset and re-tune, and "do not arm on your old tune" [S1][S42].
- *4.5 → 2025.12:* the "gyro alignment" setting was removed. If the quad flips after updating, check board alignment [S24].
- *Old backups:* never paste a diff from one version into another [S7]. A 2026.6 load rejects any diff that contains the removed `poshold_without_mag` [S1].
- *ExpressLRS 4 vs 3:* the two "will not connect at all" [S28]. Betaflight 2026.6's built-in (SPI) receivers default to the v3 protocol [S1].
- *Cloud builds:* a feature not selected when the firmware was built is simply absent. Firmware built without DShot shows MOTOR_PROTO [S36]; Autotune needs the CHIRP option [S14].
- *The app keeps moving:* from App 2026.6.1, accelerometer calibration and board alignment live in the Sensors tab [S8]. Guides written before August 2026 still point to the Setup tab [S64]. Firefox 151+ now works [S1], although a May 2026 guide says it does not [S63].
- *Docs lag code:* the arming-flag table in the wiki stops at 26 flags, while 2026.6.2 has 30 [S5][S6].

### 3.2 Which diagnostic tool answers which question?

| Question | Tool and where | What to look for | Sources |
|---|---|---|---|
| Why won't it arm? | OSD "Warnings" element with "Arming disabled" on; Setup tab "Arming Disable Flags"; CLI `status` (last line); buzzer code | The flag name; the OSD cycles through every active flag, while the buzzer gives only the most important one. Other OSD warnings: §4.9 | [S5][S6][S8][S36] |
| Is the flight controller healthy? | CLI `status` | Gyro listed (not "None"), I2C error count, CPU %, gyro and RX rates, core temperature. Oscar suggests CPU below 75% (Betaflight 4.5 guidance) | [S6][S7][S36] |
| Do my sticks reach the flight controller? | Receiver tab (battery connected) | Bars move the right way over about 1000–2000 µs; in 2026.6 a banner warns when the FC is in failsafe | [S36][S1] |
| Is the receiver connected to my radio? | Receiver LED; ELRS Lua script or WebUI | Slow blink = waiting; double blink = binding; triple blink = model mismatch; solid with radio *off* = bootloader mode | [S27] |
| Is the radio link healthy? | OSD LQ, RSSI dBm and RSNR, plus their alarms | Bench test: lowest TX power, 1 m apart, antennas aligned → about −25 to −40 dBm on 2.4 GHz | [S51] |
| Do the motors spin the right way and in the right order? | Motors tab, **props off**; "Motor Direction" and "Reorder Motors" wizards [S37][S8] | Quad X: motor 1 rear right, 2 front right, 3 rear left, 4 front left [S6] | [S37][S8][S6] |
| Is RPM telemetry working? | Motors tab RPM and error %; CLI `dshot_telemetry_info` | Errors ≤1%; "E: 100%" on USB power alone is normal until the LiPo is connected | [S18][S7] |
| Is the board orientation right? | Setup-tab 3D model; 2026.6 Board Alignment Wizard (Sensors tab) | The model moves exactly as the quad does in your hand | [S37][S1][S8] |
| Is one motor rough or noisy? | Motors tab, one motor at a time, while watching the gyro graph | One motor causes more vibration; rough bearing; bent shaft | [S38][S39] |
| Why did it shake, drop or tumble in flight? | Blackbox log; goggle DVR frame by frame | Desync: one motor's command pinned at 100%. All four motors dropping together: power | [S43][S65][S40] |
| Is there a short, or a wrong voltage? | Multimeter: continuity across the battery lead before first power; DC volts at 5 V/9 V pads and at the battery | A brief beep is capacitors charging; a continuous beep is a short | [S46] |
| Is the OSD battery voltage right? | Multimeter versus Power tab reading | Adjust the voltage "scale" until they match | [S8] |
| What has been changed from defaults? | CLI `diff all` | Only non-default settings (about 250 lines, against over 1,000 for `dump`) | [S7][S47] |
| Is the GPS working? | `status` GPS line; GPS tab; OSD satellite count | "NOT CONNECTED", "NO PORT", "NOT CONFIGURED" or "no fix"; satellites; HDOP | [S6][S53] |
| Are the ESCs alive and receiving a signal? | Listen at battery plug-in | The full tone sequence (§4.3) | [S25] |
| Is today's weather a factor? | 2026.6 Preflight tab | Wind, temperature and density altitude (weather only; it is not India's legal airspace check) | [S1] |

### 3.3 Fourteen symptom trees

Each tree runs from the cheapest, most likely check to the least likely. **Every motor test is done with the propellers off.** A summary with sources is in §4.1.

**T1. It won't arm.**
*Look first:* the OSD warning, the Setup tab flags, `status` or the buzzer code.

The common flags:
- **MSP or CLI:** the app is connected. Press disconnect; Betaflight says unplugging USB does not clear MSP [S5].
- **THROTTLE:** throttle is above `min_check` (1050). Check that the throttle bar reaches about 1000 in the Receiver tab [S36][S6].
- **ANGLE:** the quad is tilted more than 25° [S6].
- **RXLOSS or FAILSAFE:** no radio link. Go to T2.
- **NOT_DISARMED or ARM_SWITCH:** the arm switch was on at power-up or when the link returned. Switch it off, then on [S5][S61].
- **BOOTGRACE or CALIB:** wait 5 s and keep the quad still [S6][S22].
- **DSHOT_TELEM (RPMFILTER):** bidirectional DShot is on, but the ESCs send no RPM data. Flash Bluejay or AM32, or turn bidirectional DShot off [S18][S19].
- **MOTOR_PROTO:** no motor protocol. With cloud builds, re-flash with DShot selected [S36][S14].
- **GPS:** GPS Rescue is set up but there are fewer than 8 satellites [S6].
- **FLIP_SWITCH, ALT_HOLD_SW, POS_HOLD_SW or AUTOPILOT_SW** (new in 2025.12–2026.6): the turtle, altitude-hold, position-hold or autopilot switch is on [S6].
- **"ARM IN x.x" in the OSD:** arming waits up to 1.2 s after a motor beacon beep [S6].
- *Older firmware only:* 2026.6 fixed "a 35-minute arming lockout from timestamp overflow" [S1]. A microsecond timer overflows every 2³¹ µs ≈ 35.8 min, which matches.

*No flags shown?*
- Is an ARM range set in the Modes tab? ELRS usually uses AUX 1 (channel 5), but it is not set up automatically [S36][S61].
- Do the motors beep when the battery goes in? If not, see T11.
- Is CPU load high? [S36]
- Does the gyro refuse to calibrate on a noisy board? Raise `gyro_calib_noise_limit` [S36].

*Do not* buy a new flight controller for configuration flags. Only consider it when NOGYRO survives a power cycle and a reflash of the correct target [S61].

**T2. No stick response.**
*Look first:* the Receiver tab, with the LiPo connected (some boards power the receiver only from the battery) [S37].

(a) *Bars don't move.*
- Read the receiver LED (§3.2) [S27].
- A solid LED with the radio off means bootloader mode: the UART is pulling the RX pad low. Move to another UART [S27].
- A 4.x radio and a 3.x receiver will never connect [S28].
- Wiring: receiver TX → FC RX and receiver RX → FC TX. Serial RX must be on the UART you actually used (2026.6 allows only one). Provider CRSF for ELRS; no inversion; no half-duplex [S3][S27][S1].
- A receiver on the wrong UART binds but shows no movement [S56].
- After applying any preset, re-check the Ports tab. Some tune presets include a "Receiver Hardware UART" choice [S9].

(b) *Bars move but are wrong.*
- Fix the channel map (Betaflight's default is AETR1234) [S3].
- Reverse a backwards channel in the radio [S37].
- Calibrate endpoints to about 1000/1500/2000 [S36].
- If only four channels move, add switches in the radio's mixer [S3].

(c) *Bars are fine but the motors don't respond:* the quad is not armed. Go to T1.

**T3. Failsafe or RXLOSS in flight.**
*Look first:* the DVR. RXLOSS is an "early warning" of serious packet loss. FAIL SAFE means Stage 2 [S20][S6]. With defaults, a quad without signal drops about 1.5 s after the last good packet [S20][S6].

Causes, commonest first:
- Flying behind obstacles or too far away.
- A packet rate too fast for the distance: 500 Hz → 150 Hz gains 7 dB, about 2.2× range [S50][S51].
- A model with low maximum power, or dynamic power misbehaving. Turn it off to test [S50].
- A damaged, disconnected or badly oriented antenna. Use the bench test [S50][S51].
- Receiver supply below 4.5 V, or a loose wire [S27].
- A non-ELRS receiver not set to "send no data" on signal loss [S20].
- A version mismatch after an update [S28].

If failsafes happen close in, ground the quad: something is wrong with the hardware or settings. Never "fix" range with power that is illegal in India (see `india-wireless-wpc`).

**T4. No video, or broken video.**
- *Nothing at all (analog):*
  - VTX and goggles on the same band and channel [S59].
  - VTX not in pit mode and not at minimum power [S3].
  - VTX supplied with the voltage it needs [S3].
  - Antenna on before power, always. Powering a VTX without one can destroy it [S3][S56].
- *No OSD:*
  - Analog: the camera must feed through the FC's OSD chip, and the OSD feature must be on. Some FCs power the OSD chip only from the battery [S3].
  - Digital: select "VTX (MSP + DisplayPort)" in the Ports tab (Betaflight 4.4 and later) or the matching preset [S3].
- *Snow or static:*
  - At close range: a channel mismatch or a loose U.FL/MMCX/coax connector.
  - At distance: normal signal loss.
  - Mixed RHCP and LHCP antennas cut signal sharply [S59].
- *Cuts out after a few minutes, returns after landing:* the VTX is shutting itself down from heat. Lower the power, give it airflow, and use low power on the ground ("UNTIL_FIRST_ARM") [S62]. DJI O4 and O4 Wide manage only about 2.5–3 min of ground standby at 25 °C and shut down when too hot. In flight they warn, stop recording and cap the bitrate at 50 Mbps [S29].
- *In flight:* near people, a beginner should disarm rather than climb blind [S49].

**T5. Flips on take-off, or flips then shuts off.**
Work in this order [S3][S37][S56]:
1. Props: on the right motors, right way up, nuts tight.
2. Motor direction (Motors-tab wizard).
3. Motor order (Reorder wizard).
4. "Motor direction is reversed" matches props-in or props-out.
5. Board alignment (Setup-tab 3D model). Mandatory after updating to 2025.12 or later [S24].
6. Turtle (crash-flip) switch left on.
7. A motor screw touching the windings: a multimeter continuity test, one probe on the screw and one on a motor wire, finds it [S73][S46].
8. A faulty motor or ESC: swap it and see if the fault follows [S37].

"Shuts off" is Runaway Takeoff Prevention working: it disarms, gives one long and one short beep and shows RUNAWAY. Betaflight says do not disable it [S16]. On 6S only, an electrically noisy gyro may need `gyro_calib_noise_limit` [S37]. IIM-42652 boards on 2026.6 with an old tune: reset the PIDs [S1].

**T6. Oscillation, shaking and hot motors.**
*Do the hot-motor check first:* fly 30–60 s at 50–70% throttle, land, pinch each motor bell [S38]. In Indian summer heat, compare motors with each other and with a cool-day baseline (our advice).

Then, in order:
1. New props.
2. Loose screws; a stack crushed too tight (grommets need room); wires touching the FC.
3. Each motor in the Motors tab: worn bearing, bent shaft. A screw touching the windings can make one motor run hotter than the rest [S73].
4. A capacitor on the ESC power pads.
5. Roll back recent PID or filter changes, or return to defaults or a matching preset.
6. RPM filter health: errors ≤1%; motor-pole count right (14 on 2207-class motors, 12 on 1103-class).
7. ESC firmware: avoid BLHeli_32 above 32.7; prefer Bluejay or AM32.
8. Try 48 kHz ESC PWM.

Sources for this order: [S38][S18][S19][S8]. If defaults still give hot motors, the problem is mechanical or a faulty part [S38]. Grinding noises, or the quad jumping as you arm, mean too little filtering or too much D: do not fly it [S18]. Oscillation only at high throttle points to TPA, an intermediate setting [S39].

**T7. Jello in the footage.**
Jello is rolling-shutter distortion from vibration reaching the camera sensor [S58]. Check, in order:
1. Props: balance or replace them.
2. Motor screws and bent shafts: 0.5 mm of runout vibrates at high RPM.
3. A soft camera mount.
4. Grommets under the FC.
5. Frame resonance at one throttle range.
6. Only then, filters [S58].

A faster shutter or an ND filter is "a band-aid" [S58]. Sand in bearings causes damage and scraping noise [S69]. Stabilisation software belongs to `hd-cameras-and-stabilisation`.

**T8. Short flights or early low-battery warnings.**
- *Check the alarms:* the default warning is 3.5 V per cell and the minimum 3.3 V [S7][S8]. Calibrate the voltage scale against a multimeter [S8]. "BATT < FULL" means you armed with a partly charged pack. "OVER CAP" means you used more mAh than your set limit [S6].
- *Causes:*
  - Worn packs (see `charging-and-lipo-safety-india`).
  - Voltage sag from too low a C-rating, or a pack too heavy for the quad [S52].
  - Cold packs: LiPos work best at 25–35 °C [S52].
  - Constant throttle pumping and wind [S52].
  - Damaged props and hot motors, which waste energy [S38][S52].
  - Altitude. Ideal hover power rises about 19% at 3,500 m (§4.8).
  - On whoops, ESC PWM frequency: 2:50 at 24 kHz versus 4:00 at 96 kHz in Oscar's test [S52].

**T9. No GPS fix, or "RESCUE N/A".**
*Look first:* `status` reports NOT ENABLED, NO PORT, NOT CONNECTED or NOT CONFIGURED, or gives satellites, HDOP and "no fix" [S6].

- *Patience:* a cold start takes over 30 s to several minutes [S54].
- *Sky view:* no carbon, metal or wires over the antenna; not indoors [S53].
- *Interference:* video transmitters and HD cameras jam GPS. Mount the GPS away from them. While waiting for a lock, power the GPS from a USB-powered "4V5" pad with the VTX off [S53].
- *Wiring and settings:* TX/RX crossed; UART set to GPS; baud AUTO (try 57600 if 115200 drops packets); `gps_auto_config = ON`. Some boards do not power the GPS from USB at all [S21][S3].
- *Faster locks:* in India, `gps_sbas_mode = GAGAN` "may achieve a faster GPS lock" [S21]. In 2026.6, `gps_ublox_enable_ana = ON` (AssistNow Autonomous) also speeds fixes [S1].

Rescue behaviour itself belongs to `gps-failsafe-recovery`.

**T10. Motor twitch, stutter or no spin.**
- *Spins or twitches before arming:* bidirectional DShot or RPM filtering is on, but the ESCs can't do it. UAV Tech's preset warns this "can spin up motors even before you arm" [S9]. RP2350 boards had a twitch-while-disarmed bug, fixed in 2026.6 [S1].
- *Twitches on arming but won't spin up (whoops):* raise Bluejay's minimum startup power (Oscar suggests about 1100), then lower it in steps. If the Motors tab can't spin a motor either, the hardware is faulty [S45][S26].
- *Beeps or twitches on the bench after sitting idle:* the ESC beacon (default delay 10 min) or the DShot beacon. This is normal [S44][S25].
- *Random twitches in flight:* something loose or touching the gyro. A yaw-only twitch may need proper soft mounting [S3][S17].
- *Stutter or drop at high throttle:* desync. Check battery sag, ESC timing and demag settings, startup power and idle. In Bluejay, high deadtime (≥30) with high PWM can stutter [S43][S60][S26].
- *Gradually loses power:* ESC temperature protection, or an all-in-one board with the wrong power rating set (1S versus 2S+) [S26].

**T11. Beeps and what they mean.** See §4.3. The key test: if you hear only the three power-on beeps and never the low–high pair, the ESC is not receiving a valid signal [S25]. Bluejay accepts DShot only [S26].

**T12. Can't connect to the Betaflight App.**
- Try a proven *data* cable in a direct port, and watch whether the computer sees a new device [S63][S3].
- A COM port is normal mode. "STM32 BOOTLOADER" is DFU (flashing mode). "Unknown device" means a cable, port or socket problem [S63].
- For DFU driver trouble, use ImpulseRC Driver Fixer. Close other programs holding the port (3D-printing software, ESC configurators) [S3][S63].
- Turning on HID joystick mode takes over the USB port [S3].
- The web app needs Web Serial: Chromium browsers, or Firefox 151+ since 2026.6. iPhones and iPads need the experimental Betaflight Bridge [S1].

**T13. Drifts in Angle mode, or won't hover level.**
- Calibrate the accelerometer on a genuinely flat surface. It is in the Sensors tab from App 2026.6.1; the Setup tab in older apps [S8][S64].
- Check board alignment, and that soft mounts haven't sagged; check props and centre of gravity [S64].
- Test on a calm day [S64].
- In Acro mode the accelerometer is not used, so testing in Acro isolates it [S37].

**T14. It falls out of the sky or loses power.**
Classify the event from the DVR or blackbox:
- *All motors stop together:* failsafe (OSD shows RXLOSS or FAIL SAFE) or a power loss: battery sag, a worn XT60, a cold joint [S43][S65].
- *One motor stops and the quad tumbles:* desync, or a failing ESC or motor [S43].
- *Gradual weakening:* ESC thermal protection or a tired battery [S26].
- A throttle-limit setting can look like a dropout [S65].
- An impact auto-disarm happens only if `landing_disarm_threshold` was set; the default is 0, off [S6].

Physical repair belongs to `crashes-maintenance-repair`.

### 3.4 When does a beginner actually need to tune?

**Usually not in the first months.** The official and expert positions agree:
- Betaflight's 4.3 notes: "4.3 should fly really well on defaults. Start there, or with a Preset" [S10].
- Oscar Liang: the stock tune should not cause oscillation or hot motors on 5-inch and smaller quads. If it does, "that is a strong sign the problem may be mechanical" [S38].
- Chris Rosser's course FAQ: "Most BNF drones come with a good factory tune" [S67].
- UAV Tech (Mark Spatz, a Betaflight contributor): "maybe start with a preset" before the tuning "rabbit hole" [S66][S9].
- Unmanned Tech (self-reported): slider tuning lands "within 10–15%" of a full blackbox tune on its test 5-inch builds [S57].
- Community (Tier C): experienced pilots report flying many quads on stock tunes [S71].

**Tune, or change the preset, when:**
1. a symptom survives the mechanical checks *and* a return to defaults or a matching preset: oscillation, hot motors, bounce-back after flips, wobble in your own prop wash;
2. your quad is far from what the defaults were made for (originally "5" freestyle machines"). Whoops, 7-inch and heavy cinematic builds differ [S10];
3. a firmware change alters scaling (IIM-42652 on 2026.6) [S1];
4. you add weight such as an action camera. Some presets have an option for this [S9].

**Mechanical checks first, always:** new props; screws; stack and grommets; wires off the FC; each motor checked in the Motors tab; a capacitor fitted [S38][S39][S56].

**The skill gate.** Slider tuning by eye and ear means flying flips and rolls and listening for a "whoof whoof" double sound of bounce-back [S39]. Chris Rosser's course assumes you can already fly safely [S67]. A beginner who cannot yet do clean flips cannot judge a tune. The fastest path is practice on a stock tune (see `learning-curve-timeline`).

**When you are ready, later.** Betaflight's Freestyle Tuning Principles, written with UAV Tech's Mark Spatz among others, explains why freestyle tunes favour smoothness and gives 5-inch starting values. It is marked "work in progress" [S12].

**Bind-and-fly caution.** Save the factory `diff all` before changing anything. "Reset Settings" produces an *empty* configuration, not a factory reset [S8]. Some makers say not to flash official Betaflight at all. BetaFPV still says this for the Air65 II because of substitute IMU chips [S30], even though 2026.6 added support for two of them (ICM-42622P, LSM6DSK320X) [S1]. Follow the manufacturer until it says otherwise.

### 3.5 How are presets and simplified sliders applied safely?

**Presets** are short CLI snippets that change many settings at once [S8].
1. **Back up first.** Save `diff all` to a file and screenshot key tabs (Ports, Modes, PID, OSD) [S7][S42]. The presets README says to back up with `dump all` [S9]. The 2026.6 app also has a Backups tab with one-click Restore and optional cloud backups (login needed) [S1]. Restore only onto the same firmware version [S7].
2. **Pick a preset that declares your firmware version.** Read its status (OFFICIAL, COMMUNITY or EXPERIMENTAL), description and warnings [S8][S9]. For example, SupaflyFPV's 5-inch preset requires RPM-capable ESC firmware [S9].
3. **Choose options deliberately:**
   - SupaflyFPV offers "Average Build (Safe Setup)", the default, versus "Clean Build (High Performance)" filters.
   - "Flying with Action Camera".
   - A **receiver UART** choice: pick the wrong one and you lose stick response.
   - Chris Rosser's AOS tune ships with the master multiplier at 1.2 "for safety", and says RPM filtering is mandatory [S9].
4. **Apply, read the CLI it will run, then Save.** "There is no undo function", and the last preset applied wins [S9][S10].
5. **Verify on the bench:** Receiver tab, Modes, Motors (props off) and `status`. Then do a short hover and the hot-motor check [S38].

*In late 2026 the 2026.6 tune catalogue is thin.* The repository has five entries in the 2026.6 tune folder, added between 20 August and 10 November 2026. UAV Tech's presets exist only up to 2025.12 [S9]. The repository's index file was last regenerated on 29 June 2026, so we could not confirm exactly which presets the app lists (§7).

**Simplified sliders** are built into the firmware, stored on the quad, and adjustable from the OSD or a radio Lua script [S10]. Mode OFF, RP or RPY decides which axes they control. Switching RP → RPY overwrites the yaw values [S8]. The sliders [S8]:
- **Damping:** D gain.
- **Tracking:** P and I.
- **Stick Response:** feedforward.
- **Dynamic Damping:** D max.
- **Drift–Wobble:** I.
- **Pitch Damping** and **Pitch Tracking:** pitch relative to roll.
- **Master Multiplier:** everything together.

"Too much master gain may cause trilling oscillations or hot motors" [S8]. The safe routine: one slider, one notch, one 30-second test flight, then a motor-temperature check. Step back at heat or grinding [S39][S38]. Typing raw PID numbers needs the sliders off [S10]. Unmanned Tech says its customers' most common tuning mistake is pushing the master multiplier too high on a noisy build [S57].

### 3.6 What do Betaflight 2026.6 Autotune and blackbox logging do, and why can they wait?

**Blackbox** records stick inputs, gyro, PID output and motor commands, so you can replay a flight [S40]. It needs a flash chip or SD card. A 16 MB chip holds about 5–10 minutes. Logging at 1 kHz is enough for PID work; 2 kHz is better for noise. Recording starts at arming [S40]. Since 2026.6, logs open in a **Blackbox Viewer tab inside the app**, with a spectrum analyser and attitude view [S1]. The standalone Explorer is frozen and its repository will be archived on 1 Dec 2026 [S15]. For beginners, its best uses are:
- diagnosis: desync shows one motor at 100% [S43]; a power drop hits all four motors at once [S65];
- attaching to a help request [S4].

It is "not mandatory" for tuning [S40][S41].

**Autotune (2026.6, experimental).** An app tab, hidden behind Expert Mode, analyses a blackbox log containing "chirp sweep data". It computes the closed-loop frequency response and recommends simplified-slider values based on bandwidth, phase margin, resonant peak and noise floor. Connected to the quad, "Apply Gains" writes them [S1][S13]. The procedure:
1. Build firmware with the **CHIRP** option. It is off by default, and new since 2025.12 [S14].
2. Set `debug_mode = CHIRP`, enable blackbox at about 2 kHz, and put CHIRP on a switch [S42][S13].
3. On a calm day, hover steadily and flip the switch three times: roll, pitch, then yaw. Each sweep runs 20 s, from 0.2 Hz up to 600 Hz by default, and **the quad deliberately shakes** [S6][S42].
4. Load the log in the Autotune tab [S42][S71].

**Why it can wait:**
1. It needs a custom build, Expert Mode, debug settings and log handling.
2. It needs a steady hover in open space while the quad shakes, skills a beginner is still building.
3. Its maturity is unproven. In a July 2026 pre-release test, the Apply button "zeroed pitch-axis PID gains" [S57]. Oscar Liang (September 2026) would be "cautious about blindly applying the recommended settings" [S42]. The release notes record a fix so it can "never recommend less D-term filtering than currently configured (flyaway safety)" [S1]. One forum tester found results "inconsistent" [S71].
4. A mechanically poor quad produces a poor measurement.
5. Most beginners' quads already fly well on factory or default tunes (§3.4).

Use it later as a measurement tool, not a one-click fix [S57][S42]. UAV Tech's 2026 CHIRP explainer is behind a US$5 Patreon tier [S66].

### 3.7 What belongs in a help request?

Betaflight's support model: "We fix Betaflight. Manufacturers support their hardware. Pilots own their builds." [S4]. Faults and warranty go to the maker. Setup, tuning and video questions go to the community. GitHub is only for bugs you can reproduce in the current release [S4][S23]. A good request contains:
1. **The symptom in one sentence:** when it happens (bench, arming, hover, punch-out) and what changed just before (update, crash, new part, preset) [S23].
2. **Versions:** Betaflight firmware and app, and board target [S4]; ESC firmware and version [S26]; ExpressLRS on *both* the radio module and the receiver [S28]; video system, goggles and firmware; radio firmware.
3. **`diff all`** as a text file. It is shorter and clearer than `dump` [S7][S47]. Alternatively, the CLI tab's **"Submit Support Data"** button runs commands chosen by Betaflight's build server, adds your problem description, uploads the output and returns a Support ID to give helpers [S13][S23].
4. **`status` output** and the exact OSD warning text [S5][S6].
5. **Photos of both sides of the wiring**, plus which UART each device uses [S23].
6. **A DVR clip** of the event. Frame-by-frame review can show which corner dropped first [S43]. Add a **blackbox log** for in-flight faults [S4].
7. **What you already tried**, with results: motor test, multimeter readings, swaps.
8. **Exact hardware names, and where you bought them** [S23].

*Privacy:* when the GPS has a fix, `status` prints your latitude and longitude [S6]. Delete them before posting publicly, since the quad is often at home.

### 3.8 Symptom-tree interactive specification (for the engineers)

**Purpose.** A phone-first, offline decision tool. The learner picks a symptom, answers short questions, runs the named check and lands on a cause and fix. If stuck, they leave with a ready-made help request. It teaches a method (look → isolate → change one thing → verify), not just answers.

**Entry screen.** 14 symptom tiles (T1–T14) plus "Not sure — start from beeps/OSD text". Above them, set once and remember (in localStorage, with graceful fallback):
- firmware version: 4.5, 2025.12, 2026.6, or unknown;
- link: ELRS 3, ELRS 4, other;
- video: analog, DJI, Walksnail, HDZero;
- quad type: whoop, 3–5", 7"+;
- "BNF or self-built";
- toggles: "hot day (>35 °C)" and "high altitude (>2,500 m)".

**Node types (JSON).**
- `question`: text plus options. Every question includes "I don't know", which routes to the check that answers it.
- `check`: the tool, where to find it, what to look for, and the expected value or range.
- `cause`: rank, evidence sources, versions it applies to.
- `fix`: steps, risk level, `propsOff: true|false`, parts needed (local-stock and lead-time notes).
- `stop`: a safety exit, for smoke, a swollen pack, fire, or a quad near power lines.
- `help`: opens the help-request builder.

Every leaf carries ≥1 source ID and an "as of" date.

**Required fields per node:** `id`, `type`, `text` (≤240 characters, beginner English), `next[]`, `sources[]`, `asOf`, `appliesTo` (firmware range, link, video, quad type), `safety` (`propsOff`, `batteryRisk`), `india` (heat, altitude and spares notes, optional).

**Version awareness.**
- Arming flags and beep codes come from a per-version table: 4.5 = 26 flags, 2025.12 = 29, 2026.6 = 30. ARM_SWITCH is code 26, 29 or 30 respectively.
- The UI paths change by version, for example "Calibrate accelerometer: Sensors tab (App ≥ 2026.6.1) / Setup tab (older)".
- Nodes outside the selected version are hidden, but can be revealed.

**Built-in mini-widgets.**
1. *Arming beep decoder:* enter the long and short beep counts. It computes flag = 5×long + short and names the flag for the selected version.
2. *`status` parser:* paste the output. It extracts "Arming disable flags:", CPU %, the GPS line and voltage, explains each, and highlights a GPS position for redaction.
3. *Hot-motor test card:* a 30–60 s timer at 50–70% throttle, the pinch check, and per-motor comparison boxes.
4. *Failsafe timeline:* an animation of 100 ms → 300 ms → 1.5 s → drop.
5. *Packet-rate range calculator:* relative range = 10^(Δsensitivity/20), using the sensitivity table in §4.6.

**Help-request builder (output).** Fills a template from the answers so far:
- symptom and context;
- versions (prompted fields);
- placeholders for `diff all`, `status` and the Support ID;
- a photo checklist;
- DVR and blackbox prompts;
- "already tried" (auto-filled from the checks done).

It offers to copy or download as text. It never uploads anything. India note: "Before ordering parts, run the swap test; imported spares can take 1–7 weeks."

**Content rules.**
- Questions are ordered by likelihood × cheapness.
- Every motor-spinning check shows a props-off gate the user must confirm.
- No node recommends disabling a safety feature (Runaway Takeoff Prevention, arm angle) as a fix.
- No node suggests raising radio power beyond legal limits (link to `india-wireless-wpc`).

**Accessibility and hosting.** Plain-text navigation; keyboard and screen-reader friendly; no time limits; works from `file://` and a GitHub Pages sub-path; no network calls; JSON embedded.

**Example node set (T1 excerpt):**
```json
{"id":"T1.q1","type":"question","text":"What does the OSD or Setup tab say is stopping arming?",
 "options":[{"label":"THROTTLE","next":"T1.c.throttle"},{"label":"MSP or CLI","next":"T1.c.msp"},
            {"label":"RXLOSS / FAILSAFE","next":"T2.start"},{"label":"Nothing shown","next":"T1.q.noflag"},
            {"label":"I don't know","next":"T1.check.status"}],
 "sources":["S5","S6","S36"],"asOf":"2026-11","appliesTo":{"firmware":">=4.2"}}
{"id":"T1.c.msp","type":"fix","text":"The app is still connected. Press Disconnect in the app; unplugging USB alone does not clear MSP.",
 "safety":{"propsOff":true},"sources":["S5"],"asOf":"2026-11"}
```

**Acceptance tests.**
- The graph is acyclic (no loops).
- Every path ends at a fix, a stop or the help builder within 8 steps.
- Every leaf has sources.
- The beep decoder matches the §4.2 table for 2026.6.2, and the 4.5 and 2025.12 lists.
- An "unknown version" setting shows both UI paths.

## 4. Data tables

### 4.1 Symptom trees at a glance

| Tree | First look | Top causes (most common first) | Typical fix | Sources |
|---|---|---|---|---|
| T1 Won't arm | OSD/Setup flags, `status`, beeps | Configurator connected; throttle not low; tilted; no link; arm switch on at boot | Read the flag, fix that one thing | [S5][S6][S36][S61] |
| T2 No stick response | Receiver tab (LiPo in) | Not bound or version mismatch; wrong UART or swapped wires; wrong provider; bootloader-mode receiver | Fix binding or wiring; Serial RX on the right UART | [S27][S28][S3][S56] |
| T3 Failsafe in flight | DVR: RXLOSS / FAIL SAFE / LQ | Range or obstacles; packet rate too high; low power setting; antenna damage; receiver power | Lower packet rate; bench test; replace antenna | [S20][S50][S51] |
| T4 No or broken video | Channel, pit mode, antenna; time to dropout | Channel mismatch; pit mode; antenna or connector; thermal shutdown | Match channel; lawful power; airflow; antenna before power | [S3][S59][S62][S29] |
| T5 Flips on take-off | Props, Motors tab, Setup 3D model | Prop or motor direction; motor order; board alignment | Fix in order; never disable runaway protection | [S3][S16][S37][S56] |
| T6 Oscillation, hot motors | Hot-motor test; Motors tab per motor | Bent props; loose parts; bad bearing; aggressive tune; RPM filter or ESC firmware issue | Mechanical first; roll back tune | [S38][S18][S19] |
| T7 Jello | Props, mounts | Unbalanced props; motor screws or shaft; hard-mounted camera; resonance | Balance or replace props; soft mounts | [S58][S69] |
| T8 Short flights | OSD voltage under load; Power tab | Worn or sagging pack; weight; style; cold; altitude | Healthy packs; calibrate alarms; fly smoothly | [S52][S8][S31] |
| T9 No GPS fix | `status` GPS line; GPS tab | Too little time; poor sky view; VTX interference; wiring or UART | Wait; relocate GPS; USB-powered 4V5 pad; GAGAN SBAS | [S6][S53][S54][S21] |
| T10 Motor twitch | Motors tab; beeps | Bidirectional DShot unsupported; low startup power; beacon (normal); desync | Match ESC firmware; raise startup power; fix sag | [S9][S45][S43][S26] |
| T11 Beeps | Count them | See §4.3 | — | [S25][S22][S5] |
| T12 Won't connect | OS device list | Charge-only cable; DFU vs COM; port busy; browser | Data cable; driver fixer; close apps | [S3][S63][S1] |
| T13 Drift (Angle) | Setup 3D model level? | Accelerometer not calibrated; FC tilt; props; centre of gravity; wind | Calibrate on a flat surface (Sensors tab, App ≥ 2026.6.1) | [S64][S8][S37] |
| T14 Falls or power loss | DVR or blackbox: one motor or all? | All: failsafe or power; one: desync or ESC; gradual: thermal | Fix power path; ESC settings; link | [S43][S65][S26] |

### 4.2 Arming-disable flags in Betaflight 2026.6.2 (code = beep number)

Codes 1–25 match the wiki's "4.2+" column [S5]. Codes 26–30 come from the 2026.6.2 source [S6]. On 2025.12, codes 26–28 are the same and ARM_SWITCH is 29; on 4.5, ARMSWITCH is 26 [S6]. The OSD shows the names; the buzzer gives the lowest code only [S5][S6].

| Code | Name | Meaning (short) | First fix |
|---|---|---|---|
| 1 | NOGYRO | No gyro detected | Correct target? Power-cycle; then suspect hardware |
| 2 | FAILSAFE | Failsafe active | Fix the link, then re-arm |
| 3 | RXLOSS | No valid receiver signal | T2 |
| 4 | NOT_DISARMED | Link recovered with arm switch on | Arm switch off |
| 5 | BOXFAILSAFE | Failsafe switch on | Switch it off |
| 6 | RUNAWAY | Runaway takeoff detected | Disarm; fix the cause (T5) |
| 7 | CRASH | Crash recovery triggered | Disarm |
| 8 | THROTTLE | Throttle above `min_check` | Throttle fully down; check endpoints |
| 9 | ANGLE | Tilted beyond `small_angle` (25°) | Level the quad |
| 10 | BOOTGRACE | Too soon after power-on (5 s) | Wait |
| 11 | NOPREARM | Prearm not toggled | Toggle prearm |
| 12 | LOAD | CPU load too high | Disable features; lower loop or DShot rate |
| 13 | CALIB | Sensors calibrating | Keep still |
| 14 | CLI | CLI open | Exit the CLI |
| 15 | CMS | OSD menu open | Exit the menu |
| 16 | BST | Black Sheep telemetry device blocking | See hardware manual |
| 17 | MSP | App connected | Press Disconnect in the app |
| 18 | PARALYZE | Paralyze mode | Power-cycle |
| 19 | GPS | Rescue set up, too few satellites | Wait for 8 sats or change settings |
| 20 | RESCUE_SW | Rescue switch on | Switch off |
| 21 | DSHOT_TELEM | No valid RPM telemetry | Bidirectional-capable ESC firmware |
| 22 | REBOOT_REQD | Reboot needed | Reboot |
| 23 | DSHOT_BBANG | Bit-bang DShot failing | Timer conflict; disable features |
| 24 | NO_ACC_CAL | Accelerometer not calibrated | Calibrate or disable features using it |
| 25 | MOTOR_PROTO | No motor protocol | Select DShot (re-flash cloud build with DShot) |
| 26 | FLIP_SWITCH | Turtle switch reverted mid-flip (manual re-arm) | Disarm manually, then arm |
| 27 | ALT_HOLD_SW | Altitude-hold switch on | Switch off |
| 28 | POS_HOLD_SW | Position-hold switch on | Switch off |
| 29 | AUTOPILOT_SW | Autopilot switch on | Switch off |
| 30 | ARM_SWITCH | Arm switch in unsafe position | Toggle arm off and on |

### 4.3 What the beeps mean

| Source of sound | Pattern | Meaning | Sources |
|---|---|---|---|
| ESC (BLHeli_S / Bluejay) at battery plug-in | 3 power-up beeps → 1 low → 1 high | Powered → throttle signal detected → zero throttle, ready | [S25] |
| ESC | Only the 3 power-up beeps | No valid signal: wrong protocol (Bluejay is DShot-only), FC not outputting, broken signal wire | [S25][S26] |
| ESC beacon | About 1 beep every 3 s after sitting idle | Zero throttle for the "beacon delay" (default 10 min); normal, also a lost-model aid | [S25][S44] |
| DShot beacon (motors) | Motor beeps on a switch or when the link is lost | Finder beeper; long use heats motors; arming waits 1.2 s afterwards | [S44][S6] |
| FC buzzer | 3 beeps after power-up | Gyro calibrated; keep the quad still until then | [S22] |
| FC buzzer | 5 short, then long/short beeps | Arming-flag code (5×long + short) | [S5] |
| FC buzzer | One long, one short | Runaway Takeoff Prevention fired | [S16] |
| FC buzzer | Repeating 0.5 s on, 0.5 s off | Radio off or signal lost | [S22] |
| FC buzzer | 0.25 s on, 0.5 s off (repeating); 0.5 s on, 0.02 s off (repeating) | Battery low; battery critically low | [S22] |
| AM32 ESCs | — | No official beep table found; check your ESC's documentation | (open question) |

### 4.4 Defaults and thresholds that explain symptoms (2026.6.2 source unless marked "2025.12 ref.")

| Setting / behaviour | Default | Why it matters | Sources |
|---|---|---|---|
| `min_check` | 1050 | Throttle must read below this to arm | [S6] |
| `small_angle` | 25° (180° in RACE_PRO builds) | ANGLE flag | [S6] |
| Power-on arming grace | 5 s | BOOTGRACE flag | [S6] |
| Failsafe Stage 1 (`failsafe_delay`) | 1.5 s; then DROP | Quad falls about 1.5 s after the link is lost | [S6][S20] |
| Failsafe recovery delay | 0.5 s (0.1 s RACE_PRO) | RXLOSS lingers; arming blocked meanwhile | [S6][S20] |
| GPS Rescue minimum satellites | 8; arming without fix OFF | GPS flag; "RESCUE N/A" | [S6] |
| Battery warning / minimum | 3.50 V / 3.30 V per cell (2025.12 ref.) | "LOW BATTERY" / "LAND NOW" warnings | [S7][S6][S8] |
| `motor_poles` | 14 (2025.12 ref.); 2207-class motors have 14 magnets, 1103 and smaller 12 | Wrong value aims the RPM filter at the wrong frequencies | [S7][S8] |
| `landing_disarm_threshold` | 0 (off) | Impact auto-disarm only if set | [S6] |
| DShot beacon guard | 1.2 s | "ARM IN x.x" after beacon | [S6] |
| Chirp sweep (Autotune) | 0.2→600 Hz, 20 s per axis | Length of each in-flight test | [S6] |
| Blackbox rate | 1/4 of PID loop, i.e. 2 kHz at 8 kHz (2025.12 ref.) | Log size versus detail | [S7] |

### 4.5 Tune presets that declare firmware 2026.6 (repository snapshot, 15 Nov 2026)

| Preset | Author / status | For | Notes | Sources |
|---|---|---|---|---|
| 2026.6 TUNE defaults | Betaflight / OFFICIAL | Reset tune values | Added 20 Aug 2026 | [S9] |
| Tiny Karate 2026.6 | sugarK / OFFICIAL | 533 TinyTrainer spec racing whoop | Racing tune | [S9] |
| Funkolius – Impetus 2 Frame | Funkolius / EXPERIMENTAL | One frame | Added 30 Aug 2026 | [S9] |
| SupaflyFPV Freestyle EasyTune (3–4", 5", 6"+, 7") | SupaflyFPV / OFFICIAL | Generic freestyle | Needs bidirectional-capable ESCs; options for filters, action camera, RX UART, rates | [S9] |
| AOS tunes (3.5"–10", cinewhoops) | Chris Rosser / COMMUNITY | AOS frames | Master 1.2 "for safety"; RPM filtering mandatory; added 10 Nov 2026 | [S9] |
| UAV Tech set | Mark Spatz / COMMUNITY | Whoop to 10" | 2025.12 and earlier only | [S9] |

### 4.6 ExpressLRS 2.4 GHz packet rate versus sensitivity (ELRS 4 table)

| Packet rate | Sensitivity limit | Relative free-space range vs 500 Hz |
|---|---|---|
| 150 Hz LoRa | −112 dBm | 10^(7/20) ≈ 2.24× |
| 250 Hz LoRa | −108 dBm | 10^(3/20) ≈ 1.41× |
| 500 Hz LoRa | −105 dBm | 1× |
| 1000 Hz FLRC / FSK | −104 / −103 dBm | ≈0.9× / ≈0.8× |

Sensitivity values are from [S51]. The range column is our free-space arithmetic (range ∝ 10^(ΔdB/20)). Terrain and antennas dominate in practice. Oscar's rule of thumb, 150 Hz "can double your range" over 500 Hz [S50], matches it.

### 4.7 Repair-shop evidence (Unmanned Tech, UK, 2026), labelled

| Claim | Number given | Date | Caveat | Source |
|---|---|---|---|---|
| Four assembly errors behind most "won't fly" repairs | ≈70% of ≈200 repairs | 2026-05-08 | Self-reported; no method | [S56] |
| Flips at take-off due to props or motor direction | 90% | 2026-05-08 | Self-reported | [S56] |
| Five-minute pre-flight inspection catches most bench issues | "90%" | 2026-05-08 | Self-reported | [S56] |
| Prop balance as a jello cause | 45% of jello cases | 2026-05-13 | Self-reported | [S58] |
| Desyncs on high-KV 6S; fixed by battery swap | 19 of 23; 11 of 23 | 2026-05-24 | Small sample | [S60] |
| Throttle dropouts mostly electrical | >150 cases a year; connectors ≈⅓ | 2026-05-12 | Self-reported | [S65] |
| XT60 with 0.3 V drop at 60 A | 0.3 × 60 = 18 W of heat | 2026-05-12 | Single bench measurement | [S65] |
| Slider tune vs full blackbox tune | Within 10–15% | 2026-07-14 | Self-reported; their builds | [S57] |

### 4.8 India numbers

| Item | Value | Arithmetic / note | Sources |
|---|---|---|---|
| iFlight air post to most countries | 25–35 working days | ≈5–7 weeks; express 5–8 days only for orders ≥US$250 (≈₹23,550) or with a BNF (₹ at ₹94.20/US$) | [S34][S33] |
| RadioMaster | Processing ≤7 working days + 7–10 days expedited | Up to ≈16–19 days (7 working days ≈ 9 calendar days, plus 7–10) | [S35] |
| Indian store spot check (RC Mumbai, 15 Nov 2026) | Gemfan 51466 V2 props ₹189 and Flywoo Atomic antenna ₹576 both unavailable | One shop, one day | [S70] |
| Air density at 3,500 m (e.g. Ladakh) | ≈0.865 kg/m³ vs ≈1.227 at sea level (ratio 0.705) | NASA curve fit: T = 15.04 − 0.00649h; p = 101.29[(T+273.1)/288.08]^5.256; ρ = p/[0.2869(T+273.1)] | [S31] |
| Ideal hover power and time at 3,500 m | +19% power; ×0.84 hover time | Actuator disc: P = √(T³/2ρA) → P ∝ 1/√ρ; 1/√0.705 = 1.19 | [S32][S31] |
| Same at 2,000 m and 4,500 m | +10% / ×0.91 and +26% / ×0.80 | ρ ratios 0.822 and 0.635 from the same formulas | [S31][S32] |
| VTX heat margin on a hot day (illustration) | If a VTX settles ≈50 °C above ambient: ≈75 °C at 25 °C ambient, ≈93 °C at 43 °C | Shop: most 5.8 GHz units throttle at 75–85 °C | [S62] (assumption ours) |
| Paid 2026.06 tuning course (Chris Rosser) | US$99.99 ≈ ₹9,419 | Before bank forex mark-up and any tax | [S67][S33] |

### 4.9 OSD warning messages in Betaflight 2026.6.2 (from the source code)

Most of these only appear if the "Warnings" OSD element is on and that warning is enabled in the OSD tab [S6][S51].

| OSD text | When it shows | What to do | Sources |
|---|---|---|---|
| A flag name, e.g. THROTTLE, MSP | Arming is blocked; the OSD cycles through every active flag | Table §4.2 | [S6] |
| BEACON ON / ARM IN x.x | You tried to arm just after a DShot beacon | Wait up to 1.2 s | [S6] |
| FAIL SAFE (blinking) | Failsafe active | T3 | [S6][S20] |
| CRASHFLIP SW | Disarmed with the turtle switch on | Switch it off | [S6] |
| RSSI LOW / RSSI DBM / RSNR LOW / LINK QUALITY | Link below your alarm threshold | Turn back; T3 | [S6][S51] |
| LAND NOW | Battery critical | Land immediately | [S6] |
| LOW BATTERY | Battery at warning level | Head back | [S6] |
| BATT < FULL | Pack not full before arming | Check the pack; fly short | [S6] |
| OVER CAP | mAh used above your set limit | Land | [S6] |
| CPU OVERLOAD | LOAD flag set | Disable unneeded features | [S6] |
| CORE (temperature) | FC processor above its alarm temperature | Let it cool; airflow | [S6] |
| RESCUE N/A | Rescue set up but unavailable at arming (first 5 s) | Wait for satellites before take-off | [S6] |
| HEADING N/A | Rescue has no reliable heading yet (2026.6) | Fly straight ahead briefly | [S6][S1] |
| RESCUE FAIL / POSHOLD FAIL | Rescue or position hold failed its checks (2026.6) | Take manual control | [S6][S1] |
| ESC… (e.g. ESCCCCC, ESCTTTT, ESCRRRR) | ESC current, temperature or RPM alarm (off by default; often false alarms) | Check that motor; adjust or disable the alarm | [S6][S48] |
| CHIRP EXC FINISHED | Autotune sweep on this axis is done | Switch CHIRP off | [S6] |

## 5. India-specific notes

- **Diagnosis is worth more here because spares are slow.** Imported spares can take one to seven weeks (§4.8) [S34][S35]. Domestic stock is patchy: both sampled spares were unavailable at one Indian store on 15 Nov 2026 [S70]. So:
  - read the flag before buying anything; most flags point to configuration, not hardware [S61];
  - run swap tests (move the motor; see if the fault follows) before ordering [S37];
  - keep known-good spares of the cheap, commonly failing parts (props, an antenna, a receiver). Kit contents belong to `crashes-maintenance-repair`.
- **A replacement drone from abroad is not a quick fix.** Whether a complete drone may be imported at all is a separate legal question, covered in `india-import-customs`.
- **Heat.**
  - Bench sessions on hot days kill video first. DJI O4 units have about 2.5–3 min of ground standby at 25 °C and shut down when too hot; DJI advises external cooling when it is well above 25 °C [S29].
  - Use low-power-on-ground VTX settings, and a fan [S62].
  - While waiting for GPS, power the GPS from a USB-powered pad with the VTX off [S53].
  - LiPos work best at 25–35 °C [S52].
  - On a 40 °C day, the motor pinch test needs a baseline: compare the four motors with each other. One motor hotter than the rest points to that corner (our advice).
  - "Gradually losing power" can be ESC temperature protection [S26].
  - The OSD can warn of flight-controller core temperature ("CORE") [S6].
- **Altitude (Ladakh, Spiti, high passes).** Thinner air needs more power to hover: ideally about +19% at 3,500 m. Expect shorter flights and warmer motors (§4.8) [S31][S32]. The 2026.6 Preflight tab shows density altitude [S1]. Details belong to `flying-environment-india`.
- **Dust, sand, monsoon.** Sand damages bearings and causes scraping noise. Grass and dust "can attract moisture"; salt causes corrosion [S69]. These show up as rough motors, jello and heat (T6, T7).
- **GPS in India.** Setting `gps_sbas_mode = GAGAN` (India's satellite-based augmentation) "may achieve a faster GPS lock" than AUTO [S21].
- **Radio law.** Several common "fixes" for weak video or radio links involve more power or other bands. In India these may be unlawful. Check `india-wireless-wpc` before changing VTX power or channel, or the ELRS domain.
- **Paid learning in ₹.** The structured 2026.06 tuning course costs US$99.99 (≈ ₹9,419) [S67][S33]. A beginner does not need it in year one (§3.4).

## 6. Misconceptions & beginner pitfalls

| Myth | Reality | Sources |
|---|---|---|
| "It won't arm, so the flight controller is broken." | Arming is blocked by safety flags that name the reason; buy hardware only after NOGYRO survives a reflash. | [S5][S61] |
| "Unplugging USB clears the MSP flag." | Disconnect in the app; unplugging alone doesn't clear it. | [S5][S36] |
| "Hot motors mean I need to tune." | On defaults they usually mean a mechanical fault. | [S38] |
| "More filtering fixes oscillation." | Fix the mechanics; over-filtering adds delay and makes the quad feel mushy. | [S58][S57] |
| "Autotune will tune my quad for me." | Experimental; needs a custom build and a chirp flight; may give poor recommendations. | [S1][S42][S57] |
| "You need blackbox to tune." | Helpful, not mandatory. | [S40][S41] |
| "Always update everything to the latest version." | ELRS 4 won't talk to 3; IIM-42652 boards need a re-tune on 2026.6; there is "no need to update every quad". | [S28][S1][S42] |
| "Restore my old settings by pasting my old diff." | Not into a different firmware version. | [S7][S10] |
| "Update BLHeli_32 to fix it" (Betaflight troubleshooting page). | BLHeli_32 can no longer be updated; Betaflight warns against releases after 32.7. | [S3][S55][S19] |
| "Angle-mode drift means bad PIDs." | Usually accelerometer calibration, FC tilt, props, centre of gravity or wind. | [S64] |
| "Video cutting out means the VTX is dead." | Often thermal shutdown. | [S62][S29] |
| "Falling out of the sky is a desync." | All motors stopping is failsafe or power; desync stops one motor. | [S43] |
| "A tune preset can't affect my receiver." | Presets can include receiver-UART and link options. | [S9] |
| "Set the arm angle to 180° to stop the ANGLE flag." | That hides a safety check; level the quad or fix the accelerometer. | [S36][S61] |

## 7. Uncertainty, disagreements, fast-changing items

- **Betaflight's documentation disagrees with itself.**
  - The troubleshooting page says to update BLHeli_32; the ESC page warns against post-32.7 releases [S3][S19].
  - The arming table (edited 31 Oct 2026) still lists 26 flags against 30 in the code [S5][S6].
  - The Setup tab doc calls "usually 6 or more" satellites a good fix, while GPS Rescue needs 8 by default [S8][S6].
  - The PID Tuning Guide is an old personal cheat sheet ("8k" loops, "turn notch filters off") hosted among current guides [S11].
- **Expert disagreements.**
  - Oscar's arming guide says unplug USB to clear MSP; Betaflight says unplugging does not clear it [S36][S5].
  - Oscar's flip guide labels motor 1 "rear left". Betaflight's Quad X mixer makes motor 1 rear right [S37][S6].
  - Unmanned Tech lists five sliders and omits Tracking; the docs list eight [S57][S8].
  - Unmanned Tech's May 2026 USB guide says Firefox lacks Web Serial; 2026.6 supports Firefox 151+ [S63][S1].
- **Autotune maturity.** We could not confirm whether the July 2026 "zeroed pitch gains" behaviour persists in 2026.6.1/2026.6.2 [S57][S1]. Expect changes in 2026.12 [S15].
- **The preset catalogue the app actually shows for 2026.6.** The repository's `index.json` was last committed 29 Jun 2026 and lists no 2026.6 entries, yet the 2026.6 folders hold presets. How the app indexes them was not verified [S9].
- **Repair-shop percentages** are self-reported, from a retailer, with no method published [S56].
- **Manufacturer advice versus Betaflight support.** BetaFPV says don't flash official Betaflight on the Air65 II, although 2026.6 added two of the substitute IMUs [S30][S1].
- **Fast-changing items:** app tab layout (2026.6 moved calibration to Sensors); the next release (2026.12); ELRS 4.x minor versions; the tune-preset list; Bluejay (latest stable v0.21.0, July 2024, but Betaflight's ESC page still lists 0.19.2 as current [S26][S19]).

## 8. Teaching hooks

- **Analogies.**
  - *Arming flags are dashboard warning lights:* the car won't start, and the light tells you why.
  - *Troubleshooting is triage:* check the commonest and cheapest first.
  - *D-term is a shock absorber* (the analogy used on the Betaflight wiki) [S11]. Too much amplifies road noise, here motor noise, into heat [S38].
  - *One change at a time* is the scientific method.
- **Mental model: three layers.** Configuration (flags, ports, modes) → link and power (radio, battery, connectors) → hardware (motor, ESC, gyro). Most faults live in the first layer [S56][S3].
- **Demos.**
  - With props off, show the Receiver tab while moving sticks.
  - Pull the throttle endpoint up to show the THROTTLE flag.
  - Tilt the quad to show ANGLE.
  - Decode a recorded beep sequence.
- **Widgets** (see §3.8):
  1. the symptom tree;
  2. an arming beep decoder, version-aware: flag = 5×long + short;
  3. a `status` paste-in explainer that highlights the GPS position for redaction;
  4. a hot-motor test card with a timer and four motor boxes;
  5. a failsafe timeline animation, 0.1 s → 0.4 s → 1.5 s;
  6. a packet-rate range slider, range ∝ 10^(Δ/20) (§4.6);
  7. an altitude flight-time calculator, t ∝ √(ρ/ρ₀) (§4.8).
- **Link inside the widget:** Joshua Bardwell's PID simulator, whose "motor heat" gauge rises with D gain when noise is on [S68].
- **Diagrams.**
  - Quad X motor numbering (1 rear right, 2 front right, 3 rear left, 4 front left) with props-in arrows [S6][S37].
  - The BLHeli_S tone sequence as a timeline [S25].
  - "Where each tab lives in App 2026.6" [S8][S1].

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Why Your Betaflight Drone Won't Arm — Oscar Liang | https://oscarliang.com/quad-arming-issue-fix/ | article | 2026-07 | beginner | EXCELLENT | The clearest arming walkthrough: OSD, Setup, CLI, beeps, endpoints | Flag table stops at 26 (2026.6.2 has 30); "unplug USB" for MSP contradicts Betaflight; affiliate links |
| R2 | Why FPV Drone Motors Get Hot — Oscar Liang | https://oscarliang.com/fpv-drone-motors-get-hot/ | article | 2026-05 | beginner | EXCELLENT | Hot-motor test; mechanical first; "stick with defaults" | Not India-aware (ambient heat) |
| R3 | Tutorial: How to Use a Multimeter — Oscar Liang | https://oscarliang.com/multimeter-fpv/ | article | 2026-09 | beginner | EXCELLENT | Continuity before first power; voltages; what a brief beep means | Affiliate links |
| R4 | Troubleshooting — Betaflight | https://betaflight.com/docs/wiki/getting-started/troubleshooting | docs | 2026-01 | beginner | GOOD | Official symptom list: connection, receiver, video, flips | BLHeli_32 advice outdated; nothing on ELRS 4 or 2026.6 |
| R5 | Arming Sequence & Safety — Betaflight | https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety | docs | 2026-10 | beginner–intermediate | GOOD | Flag meanings; beep decoding | Table lacks the four flags added in 2025.12–2026.6 and ARM_SWITCH's new code |
| R6 | How to Fix FPV Drone Flips Over Taking Off — Oscar Liang | https://oscarliang.com/quad-flip-over-issue-fix/ | article | 2023-04 | beginner | GOOD | Full checklist with Motors-tab wizards | Text gives wrong motor positions (motor 1 is rear right in Betaflight); predates 2025.12 alignment change |
| R7 | After 200 Repairs, These Are the FPV Build Mistakes We See Every Week — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-build-mistakes-common-errors-after-200-repairs | article | 2026-05 | beginner | GOOD (as evidence) | Recurring mistakes; five-minute pre-flight inspection | Retailer; self-reported percentages; UK-centric |
| R8 | ExpressLRS Troubleshooting + LED Status — ExpressLRS | https://www.expresslrs.org/quick-start/troubleshooting/ | docs | 2026-11 | beginner–intermediate | EXCELLENT | Bound-but-no-sticks, LED meanings, bootloader-mode trap | ELRS only |
| R9 | How to Fix ExpressLRS Range Issues — Oscar Liang | https://oscarliang.com/fix-expresslrs-range-issues/ | article | 2026-03 | intermediate | GOOD | Packet rate, dynamic power, model settings, bench test | Short; read with his LQ/RSSI guide |
| R10 | Hardware Support and Getting Help — Betaflight | https://betaflight.com/docs/wiki/getting-started/hardware-support | docs | 2026-10 | beginner | EXCELLENT | Who supports what; what to include in a report | Brief; nothing on photos or DVR |
| R11 | PID Tuning Tab — Betaflight | https://betaflight.com/docs/wiki/app/pid-tuning-tab | docs | 2026-04 | beginner–intermediate | GOOD | What each simplified slider does, and its side effects | Filter-slider section did not render; reference, not a method |
| R12 | Firmware Presets README — Betaflight | https://github.com/betaflight/firmware-presets | docs | 2026-11 | intermediate | GOOD | Safe preset steps: backup, options, no undo | Written partly for preset authors |
| R13 | 4.3 Tuning Notes — Betaflight | https://betaflight.com/docs/wiki/tuning/4-3-Tuning-Notes | docs | 2022 | intermediate | GOOD (principles) | "Fly defaults or a preset; back up before saving" | 4.3-era specifics |
| R14 | Betaflight FPV Drone Tuning in 10 Simple Steps — Oscar Liang | https://oscarliang.com/fpv-drone-tuning/ | article | 2022-09 | intermediate | GOOD method / OUTDATED details | Slider tuning without blackbox, by eye and ear | Cites BF 4.3.1 and BLHeli_32 settings; needs flips and rolls |
| R15 | How to Use Blackbox in Betaflight — Oscar Liang | https://oscarliang.com/blackbox/ | article | 2025-12 | intermediate | GOOD | Hardware, logging rate, reading traces, desync example | Predates the in-app viewer (2026.6) |
| R16 | How to Tune Filters & PID with Blackbox — Oscar Liang | https://oscarliang.com/pid-filter-tuning-blackbox/ | article | 2024-06 | deep | OUTDATED (for 2026.6) | The deepest free method guide | Written for 4.5 (D/D-max naming changed in 2025.12); PIDtoolbox GitHub link returned 404 on 15 Nov 2026 |
| R17 | Betaflight 2026.6 New Features — Oscar Liang | https://oscarliang.com/betaflight-2026-6/ | article | 2026-09 | intermediate | GOOD | Autotune procedure and caution; IIM-42652 warning; "no need to update every quad" | Doesn't mention the CHIRP build option; one "ICM" typo for IIM |
| R18 | 2026.6 Release Notes — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026-08 | intermediate–deep | EXCELLENT (reference) | Every 2026.6 change and upgrade warning | Dense; not a tutorial |
| R19 | Freestyle Tuning Principles — Betaflight (Palme, Appel, DusKing, Spatz) | https://betaflight.com/docs/wiki/guides/current/Freestyle-Tuning-Principles | docs | WIP | intermediate | GOOD (later) | Why smoothness over sharpness; 5" starting numbers | "Work in progress"; 5"-specific |
| R20 | PID Tuning Guide — Betaflight wiki (community cheat sheet) | https://betaflight.com/docs/wiki/guides/current/PID-Tuning-Guide | docs | ≤2023 content | — | AVOID | Only the P/I/D intuition is sound | Old starting settings ("8k", notch filters off); a personal cheat sheet |
| R21 | Tuning hub — UAV Tech (Mark Spatz) | https://theuavtech.com/tuning/ | videos / guides | undated (2026 items) | intermediate–deep | GOOD | PID principles; "start with a preset" | 2026 CHIRP/Autotune video behind a US$5 Patreon; presets stop at 2025.12 |
| R22 | Betaflight 2026.06 Tuning (course) — AOS RC / Chris Rosser | https://www.aos-rc.com/course/betaflight-2026.06-tuning | paid course | 2026 | intermediate | GOOD (optional, later) | The only structured course found that covers 2026.06 end to end | US$99.99 (≈₹9,419); assumes you can already fly; free YouTube content exists (not reviewed) |
| R23 | PID Controller Simulator — Joshua Bardwell (FPV Know-It-All) | https://www.fpvknowitall.com/pid-controller-simulator/ | interactive | 2026-10 | beginner | EXCELLENT (concept) | Feel what P, I and D do; see D heat motors with noise on | Conceptual; gains don't map to real quads |
| R24 | Betaflight Autotune vs Slider Tuning — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/betaflight-autotune-vs-slider-tuning-what-actually-works | article | 2026-07 | intermediate | GOOD (with caveats) | Honest early Autotune test; the slider workflow | Pre-release test; slider list incomplete; commercial |

**Link or build?** Existing material is excellent for single faults. Oscar Liang's 2026 arming, hot-motor and multimeter guides, the ExpressLRS troubleshooting pages and Betaflight's help page should be linked as "go read this". But nothing found ties all the common symptoms into one symptom-first path. Much of it lags 2025.12–2026.6: flag numbering, BLHeli_32 advice, UI moves, ELRS 4. None of it is India-aware (spares lead times, heat on the bench, altitude, radio law). **We must build:**
1. the symptom-tree interactive with version-aware flags and beeps and the India layer;
2. a short "how much tuning do I need?" page;
3. the help-request builder.

For tuning, link the Betaflight slider docs, the presets README and Bardwell's simulator now. Point to Oscar's blackbox basics, UAV Tech and the Rosser course "for later". Steer beginners away from the wiki's PID Tuning Guide cheat sheet and from applying Autotune results.

## 10. Open questions

1. Does the Autotune "Apply zeroed the pitch gains" behaviour from a July 2026 pre-release test still occur in 2026.6.1 or 2026.6.2? Not verified [S57].
2. Which commands does "Submit Support Data" run (the list is fetched from Betaflight's build server at run time), and how long is the data kept? Not verified [S13].
3. AM32 start-up and fault beep meanings: no official table was found in the AM32 wiki.
4. Where has PIDtoolbox gone? Its GitHub repository returned HTTP 404 on 15 Nov 2026, and no replacement link was verified.
5. Which tune presets does the app actually list for 2026.6, given that the repository index was last regenerated in June 2026?
6. Unmanned Tech's statistics: method, sample and time window not published.
7. No Indian repair shop's published fault list was found. Web search was unavailable this session, and a targeted search could change this.
8. Common Indian budget kits that use non-ELRS receivers (e.g. FlySky iBUS) were not researched; their no-stick-response steps differ.
9. Will BetaFPV withdraw its "don't flash official Betaflight" note for the Air65 II now that 2026.6 supports two of the substitute IMUs?
10. Betaflight 2026.12: what will change in the app tabs, Autotune and arming flags? Re-check this dossier when it ships.
11. Walksnail regional channel sets (FCC versus CE) as a cause of "no link" were not verified here: the manual URL used elsewhere now serves a one-page quick-start.
12. Free tuning videos by Joshua Bardwell and Chris Rosser from 2025–2026 were not opened, because they could not be found without search; they may deserve link verdicts.

## 11. Sources

[S1] 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 (release 2026.6.1 on 2026-08-02) · Accessed: 2026-11-15 · Tier: A
     Supports: Autotune tab (experimental, Expert Mode, chirp log → slider recommendations; fix "can never recommend less D-term filtering"); Blackbox Viewer tab; Board Alignment Wizard; Receiver-tab failsafe banner; one Serial RX UART; Firefox 151+; Backups Restore; Preflight tab; IIM-42652 "do not arm on your old tune"; `poshold_without_mag` diffs rejected; SPI ELRS v3 default; AssistNow `gps_ublox_enable_ana`; RP2350 twitch fix; 35-minute arming lockout fix.

[S2] Betaflight firmware and app releases (GitHub, read via API) — Betaflight — https://github.com/betaflight/betaflight/releases ; https://github.com/betaflight/betaflight-configurator/releases
     Published/updated: 2026-09-16 (2026.6.2) · Accessed: 2026-11-15 · Tier: A
     Supports: 2026.6.2 on 16 Sep 2026; 2026.6.1 on 2 Aug 2026; 2025.12.5 on 28 Jun 2026; app 2026.6.2 on 16 Sep 2026; no later pre-release.

[S3] Troubleshooting — Betaflight — https://betaflight.com/docs/wiki/getting-started/troubleshooting
     Published/updated: last commit 2026-01-24 (link fix) · Accessed: 2026-11-15 · Tier: A
     Supports: common issues and fixes (COM port, sensors, CPU, BiDir DShot, receiver input, channel order AETR1234, OSD, video range, pit mode, arming flags, I-term windup without props, flips and shuts off, random twitches); "update to the latest release" for BLHeli_32.

[S4] Hardware Support and Getting Help — Betaflight — https://betaflight.com/docs/wiki/getting-started/hardware-support
     Published/updated: last commit 2026-10-02 · Accessed: 2026-11-15 · Tier: A
     Supports: "We fix Betaflight. Manufacturers support their hardware. Pilots own their builds."; where to go; report must include versions, board, `diff all`, steps, blackbox log.

[S5] Arming Sequence & Safety — Betaflight — https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety
     Published/updated: last commit 2026-10-31 · Accessed: 2026-11-15 · Tier: A
     Supports: flags via CLI `status`, OSD, beeps, app; beep formula (5 × long + short); flag table to ARMSWITCH (26); MSP: "unplugging USB does not clear this flag".

[S6] Betaflight firmware source at tag 2026.6.2 — Betaflight (GitHub) — https://github.com/betaflight/betaflight/tree/2026.6.2 (files: src/main/fc/runtime_config.h and .c; src/main/cli/cli.c `cliStatus`; src/main/osd/osd_warnings.c; src/main/fc/core.c; src/main/flight/imu.c; src/main/pg/rx.c; src/main/config/config.c; src/main/pg/gps_rescue_multirotor.c; src/main/flight/failsafe.c; src/main/flight/pid.c; src/main/cli/settings.c; src/main/io/beeper.h; src/main/flight/mixer_init.c); also runtime_config.c at tags 4.5.5 and 2025.12.5 for the flag lists of those versions
     Published/updated: tag 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: 30 arming flags and names; `status` contents incl. GPS position; OSD warning strings and conditions; mincheck 1050; small_angle 25 (180 RACE_PRO); grace 5 s; minSats 8; failsafe_delay 15, DROP, recovery 0.5 s; chirp defaults (0.2–600 Hz, 20 s); landing_disarm_threshold 0; beacon guard 1.2 s; Quad X order REAR_R, FRONT_R, REAR_L, FRONT_L.

[S7] Command Line Interface (CLI) — 2025.12 reference — Betaflight — https://betaflight.com/docs/wiki/guides/current/Cli
     Published/updated: 2025.12 reference · Accessed: 2026-11-15 · Tier: A
     Supports: `status`, `diff all`, `dump`, `dshot_telemetry_info`, `simplified_tuning`; "Never paste a diff or dump from one firmware version into a different version"; defaults (vbat warning 3.50 V, min 3.30 V, motor_poles 14, blackbox 1/4).

[S8] Betaflight App tab documentation: Setup, Motors, Power & Battery, PID Tuning, Presets — Betaflight — https://betaflight.com/docs/wiki/app/setup-tab ; https://betaflight.com/docs/wiki/app/motors-tab ; https://betaflight.com/docs/wiki/app/power-tab ; https://betaflight.com/docs/wiki/app/pid-tuning-tab ; https://betaflight.com/docs/wiki/app/presets-tab
     Published/updated: 2026 (PID/Presets last commit 2026-04-17) · Accessed: 2026-11-15 · Tier: A
     Supports: calibration in Sensors tab from App 2026.6.1; Reset Settings gives an empty config; "usually 6 or more" sats; motor poles 14 vs 12; props-in/props-out; voltage scale; warning 3.5–3.6 V, min 3.3 V; slider meanings; RP→RPY overwrites yaw; preset status types.

[S9] Firmware Presets repository — Betaflight (GitHub) — https://github.com/betaflight/firmware-presets
     Published/updated: last push 2026-11-10 · Accessed: 2026-11-15 · Tier: A
     Supports: README (backup with `dump all`; no undo; last applied wins); 2026.6 tune folder contents and commit dates; SupaflyFPV options and bidirectional warning; AOS master 1.2 and RPM mandatory; UAV Tech preset limited to 2025.12 with "spin up motors even before you arm" warning; index.json last committed 2026-06-29.

[S10] 4.3 Tuning Notes — Betaflight — https://betaflight.com/docs/wiki/tuning/4-3-Tuning-Notes
     Published/updated: 2022 (4.3 release) · Accessed: 2026-11-15 · Tier: A
     Supports: "4.3 should fly really well on defaults. Start there, or with a Preset"; firmware-based sliders; back up before saving a preset; don't paste old diffs; defaults originally for 5" freestyle.

[S11] PID Tuning Guide (community cheat sheet) — Betaflight wiki — https://betaflight.com/docs/wiki/guides/current/PID-Tuning-Guide
     Published/updated: content in repo since ≤2023-12; last commit 2026-04-17 · Accessed: 2026-11-15 · Tier: A host, community content
     Supports: outdated start settings ("Gyro update freq 8k", "turn notch filters off"); D likened to a shock absorber; "check for hot motors after raising D gain".

[S12] Freestyle Tuning Principles — Betaflight — https://betaflight.com/docs/wiki/guides/current/Freestyle-Tuning-Principles
     Published/updated: "work in progress"; last commit 2026-04-17 · Accessed: 2026-11-15 · Tier: A
     Supports: authorship (incl. Mark Spatz); smoothness and consistency principles; 5"-specific suggested values.

[S13] Betaflight App source at tag 2026.6.2 — Betaflight (GitHub) — https://github.com/betaflight/betaflight-configurator/tree/2026.6.2 (Autotune tab components; locales/en/messages.json; src/composables/useCli.js; src/components/tabs/CliTab.vue)
     Published/updated: tag 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: Autotune import needs `debug_mode = CHIRP`; outputs bandwidth, phase margin, resonant peak, proposed sliders, Apply Gains; "Submit Support Data" runs server-chosen commands, uploads output and returns an ID.

[S14] Build Options — Betaflight — https://betaflight.com/docs/wiki/guides/current/Build-Options
     Published/updated: 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: CHIRP option, default "No", introduced 2025.12; DShot option removes telemetry/RPM filter if absent.

[S15] Blackbox Explorer Is Now Part of the App — Betaflight blog — https://betaflight.com/blog/2026/08/20/blackbox-explorer-is-now-part-of-the-app
     Published/updated: 2026-08-20 · Accessed: 2026-11-15 · Tier: A
     Supports: viewer in app since 2026.6; standalone repository frozen, "will be archived on 1 December 2026" (future as of 27 Nov 2026); "Coming in 2026.12".

[S16] Runaway Takeoff Prevention — Betaflight — https://betaflight.com/docs/wiki/guides/current/Runaway-Takeoff-Prevention
     Published/updated: undated (3.3–4.0 era) · Accessed: 2026-11-15 · Tier: A
     Supports: common causes (props, motor order, direction, orientation); auto-disarm; one long, one short beep; RUNAWAY flag; "WE DO NOT RECOMMEND DISABLING THE FEATURE".

[S17] Soft Mounting and Noise Reduction — Betaflight — https://betaflight.com/docs/wiki/guides/current/Soft-Mounting-and-Noise-Reduction
     Published/updated: undated (forum-era content) · Accessed: 2026-11-15 · Tier: A host, community content
     Supports: yaw twitches fixed by proper soft mounting or gyro replacement; FC must float freely.

[S18] DShot RPM Filtering — Betaflight — https://betaflight.com/docs/wiki/guides/current/DSHOT-RPM-Filtering
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: RPMFILTER arming block; Motors-tab error ≤1%; "E: 100%" without LiPo; motor magnet count; grinding noise/jumping on arming means too little filtering or too much D.

[S19] ESC Firmware — Betaflight — https://betaflight.com/docs/wiki/getting-started/hardware/esc-firmware
     Published/updated: last commit 2026-04-17 · Accessed: 2026-11-15 · Tier: A
     Supports: AM32 recommended for 32-bit; Bluejay for 8-bit; BLHeli_32 after 32.7: "Stuck motors, hot motors and unexpected behavior"; lists Bluejay 0.19.2 as current stable.

[S20] Failsafe — Betaflight — https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: undated (4.5-era) · Accessed: 2026-11-15 · Tier: A
     Supports: receiver must send no data on loss; 100 ms validation, 300 ms hold, Stage 1 guard 1.5 s, Stage 2 drop; RXLOSS as early warning held 0.5 s.

[S21] GPS — Betaflight — https://betaflight.com/docs/wiki/guides/current/Gps
     Published/updated: undated (4.5+) · Accessed: 2026-11-15 · Tier: A
     Supports: mount above and away from interference; baud AUTO, 57600 if packet loss; `gps_auto_config`; SBAS GAGAN option "may achieve a faster GPS lock"; some boards don't power GPS from USB.

[S22] Buzzer — Betaflight — https://betaflight.com/docs/wiki/guides/current/Buzzer
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: three beeps after power-up = gyro calibrated; tone table (RX_LOST 50/50, BAT_LOW 25/50, BAT_CRIT_LOW 50/2, arming, disarming).

[S23] Firmware Bug Report template and contact links — Betaflight (GitHub) — https://github.com/betaflight/betaflight/blob/master/.github/ISSUE_TEMPLATE/firmware-bug-report.yml
     Published/updated: current master · Accessed: 2026-11-15 · Tier: A
     Supports: required description, reproduction steps, expected behaviour, Support ID from "Submit Support Data", flight controller, other components with firmware versions, wiring with ports; config questions to Discord; hardware issues to manufacturer.

[S24] 2025.12 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2025-12-Release-Notes
     Published/updated: 2025-12 · Accessed: 2026-11-15 · Tier: A
     Supports: "IMPORTANT: Check your board alignment" (gyro alignment removed); calendar versioning; app became a PWA.

[S25] BLHeli_S manual SiLabs Rev16.x — bitdump/BLHeli (GitHub) — https://raw.githubusercontent.com/bitdump/BLHeli/master/BLHeli_S%20SiLabs/BLHeli_S%20manual%20SiLabs%20Rev16.x.pdf
     Published/updated: document rev 16.x (stable) · Accessed: 2026-11-15 · Tier: A
     Supports: power-on 3 beeps; low beep at signal detected; high beep at zero throttle; beacon about one beep per three seconds after zero throttle for a set time.

[S26] Bluejay wiki FAQ and releases — Bird Sanctuary (GitHub) — https://github.com/bird-sanctuary/bluejay/wiki/FAQ ; https://github.com/bird-sanctuary/bluejay/releases
     Published/updated: FAQ 2023-09-23; latest stable v0.21.0 on 2024-07-19 · Accessed: 2026-11-15 · Tier: A
     Supports: raise startup power if motors don't spin or spin irregularly; gradual power loss = temperature protection / wrong power rating; deadtime ≥30 + high PWM → stutters and desyncs; DShot only; give logs, exact hardware and description when reporting.

[S27] ExpressLRS Troubleshooting and LED Status — ExpressLRS — https://www.expresslrs.org/quick-start/troubleshooting/ ; https://www.expresslrs.org/quick-start/led-status/
     Published/updated: Last-Modified 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: bound but no inputs (swapped wires, serial RX config, inversion); triple blink = model mismatch; solid LED with radio off = bootloader mode, move UART; receiver needs ≥4.5 V; LED table.

[S28] ExpressLRS 4.0.0 release notes and release list — ExpressLRS (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.0.0
     Published/updated: 2026-02-06 (4.0.0); 4.1.0 on 2026-07-17; 3.6.4 on 2026-06-08 · Accessed: 2026-11-15 · Tier: A
     Supports: "Not compatible with ExpressLRS 3.x.x … will not connect at all".

[S29] DJI O4 Air Unit Series — FAQ — DJI — https://www.dji.com/global/o4-air-unit/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: ground standby 2.5–3 min (O4/O4 Wide) and up to 20 min (O4 Pro) at 25 °C; external cooling above 25 °C; standby over-temperature shutdown; in flight: warning, recording stops, bitrate max 50 Mbps.

[S30] Air65 II Brushless Whoop product page — BetaFPV — https://betafpv.com/products/air65-ii-brushless-whoop-quadcopter
     Published/updated: listing current on 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: substitute IMUs (ICM42622, BMI270, LSM6DSK320X); "please do not flash the official Betaflight firmware".

[S31] Earth Atmosphere Model – Metric Units — NASA Glenn Research Center — https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html
     Published/updated: 2021 · Accessed: 2026-11-15 · Tier: A
     Supports: troposphere curve fits T = 15.04 − 0.00649h, p = 101.29[(T+273.1)/288.08]^5.256, r = p/[0.2869(T+273.1)].

[S32] An Experimental Analysis on Propeller Performance in a Climate-controlled Facility — Scanavino, Vilardi, Guglieri (J. Intelligent & Robotic Systems) — https://staff.polito.it/giorgio.guglieri/Flight_Mechanics_Research_Team/Papers_files/10.1007_s10846-019-01132-9.pdf
     Published/updated: 2020 · Accessed: 2026-11-15 · Tier: A
     Supports: disc actuator theory T = 2ρAv², P = √(T³/2ρA).

[S33] Reserve Bank of India home page, exchange rates (source FBIL) — RBI — https://www.rbi.org.in/
     Published/updated: 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: INR / 1 USD 94.1997 as at 1.00 pm, 13 Nov 2026.

[S34] Shipping Tips — iFlight — https://shop.iflight.com/help-center-shipping.html
     Published/updated: latest dated entry 2026-10-28 · Accessed: 2026-11-15 · Tier: A (store's own policy)
     Supports: air post 25–35 working days; express 5–8 workdays; express for orders ≥US$250 or any BNF; BNF express-only since 23 Sep 2024.

[S35] Shipping & Delivery — RadioMaster — https://www.radiomasterrc.com/pages/shipping-delivery
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (store's own policy)
     Supports: orders processed within 7 working days; expedited delivery 7–10 days.

[S36] Why Your Betaflight Drone Won't Arm? Let's Troubleshoot and Fix it — Oscar Liang — https://oscarliang.com/quad-arming-issue-fix/
     Published/updated: 2026-07-28 (created 2018) · Accessed: 2026-11-15 · Tier: B (reader comments Tier C)
     Supports: common causes and order; OSD/Setup/CLI/beeps; endpoints 1000–2000; CPU below 75%; `gyro_calib_noise_limit`; disabling accelerometer disables Angle/Horizon/Rescue/PosHold; comments: MSP cleared only after battery re-plug; MOTOR_PROTO → re-flash with DShot.

[S37] How to Fix FPV Drone Flips Over Taking Off Issues — Oscar Liang — https://oscarliang.com/quad-flip-over-issue-fix/
     Published/updated: 2023-04-30 (created 2019) · Accessed: 2026-11-15 · Tier: B
     Supports: props, direction, order, board alignment, turtle mode, ESC protocol, receiver checks, acro test, swap test, 6S gyro noise; motor-position text conflicts with Betaflight source.

[S38] Why FPV Drone Motors Get Hot: Causes and How to Fix/Prevent It — Oscar Liang — https://oscarliang.com/fpv-drone-motors-get-hot/
     Published/updated: 2026-05-01 · Accessed: 2026-11-15 · Tier: B
     Supports: pinch test; 30 s–1 min at 50–70% throttle; props, screws, motors, 48 kHz, capacitors; defaults shouldn't give hot motors on ≤5"; hot on defaults = mechanical.

[S39] Betaflight FPV Drone Tuning In 10 Simple Steps — Oscar Liang — https://oscarliang.com/fpv-drone-tuning/
     Published/updated: 2022-09-20 · Accessed: 2026-11-15 · Tier: B
     Supports: slider method without blackbox; one change at a time; check motor temperature; "whoof whoof" bounce-back; TPA for high-throttle oscillation; shakes and jello checklist.

[S40] How to Use Blackbox in Betaflight — Oscar Liang — https://oscarliang.com/blackbox/
     Published/updated: 2025-12-04 · Accessed: 2026-11-15 · Tier: B
     Supports: "not mandatory"; flash chip or SD; 16 MB ≈ 5–10 min; 1 kHz vs 2 kHz; starts on arm; mass-storage download.

[S41] How to Tune FPV Drone Filters & PID with Blackbox — Oscar Liang — https://oscarliang.com/pid-filter-tuning-blackbox/
     Published/updated: 2024-06-28 (updated to 4.5) · Accessed: 2026-11-15 · Tier: B
     Supports: "Blackbox is not a must for tuning"; PIDtoolbox-based method; PIDtoolbox links to GitHub (returned 404 on 2026-11-15).

[S42] Betaflight 2026.6 New Features and Improvements — Oscar Liang — https://oscarliang.com/betaflight-2026-6/
     Published/updated: 2026-09-02 · Accessed: 2026-11-15 · Tier: B
     Supports: IIM-42652 warning; chirp test steps (debug CHIRP, blackbox 2 kHz, switch, calm hover, three axes); "cautious about blindly applying"; backups and screenshots before flashing; "no need to update every quad immediately".

[S43] How to Fix ESC Desync in FPV Drones — Oscar Liang — https://oscarliang.com/fix-esc-desync/
     Published/updated: 2024-02-23 · Accessed: 2026-11-15 · Tier: B
     Supports: desync = one motor stalls, quad spins/rolls; all motors stop = failsafe or power; blackbox shows motor at 100%; DVR frame by frame; startup power, demag, idle.

[S44] How to Enable DShot Beacon — Oscar Liang — https://oscarliang.com/dshot-beacon/
     Published/updated: 2024-07-10 · Accessed: 2026-11-15 · Tier: B
     Supports: DShot beacon via motors; overheating warning; ESC beacon delay default 10 minutes.

[S45] How to Fix Tiny Whoop Motors that Won't Spin When Armed — Oscar Liang — https://oscarliang.com/fix-tiny-whoop-motors-not-spin/
     Published/updated: 2024-11-25 · Accessed: 2026-11-15 · Tier: B
     Supports: Motors-tab test first; raise Bluejay minimum startup power (about 1100), then reduce.

[S46] Tutorial: How to Use a Multimeter to Test Your FPV Drone — Oscar Liang — https://oscarliang.com/multimeter-fpv/
     Published/updated: 2026-09-25 · Accessed: 2026-11-15 · Tier: B
     Supports: continuity check before first power; brief beep = capacitors; continuous = short; voltage checks.

[S47] Using "diff all" vs. "dump" in Betaflight CLI — Oscar Liang — https://oscarliang.com/use-diff-not-dump-betaflight/
     Published/updated: 2017-02-21 · Accessed: 2026-11-15 · Tier: B
     Supports: diff all ≈250 lines vs dump >1,000; better for troubleshooting.

[S48] Fix Betaflight OSD Warnings: ESCCCCC / ESCTTTT / ESCRRRR Explained — Oscar Liang — https://oscarliang.com/betaflight-osd-warnings-esccccc-esctttt-escrrrr-explained/
     Published/updated: 2025-04-01 · Accessed: 2026-11-15 · Tier: B
     Supports: ESC current/temperature/RPM alarms; off by default; often false positives.

[S49] Pro Tip: When I Lose Video Signal, Should I Disarm or Punch Out? — Oscar Liang — https://oscarliang.com/lose-video-disarm-punch-out/
     Published/updated: 2025-07-13 · Accessed: 2026-11-15 · Tier: B
     Supports: beginners and populated areas: disarm.

[S50] How to Fix ExpressLRS Range Issues — Oscar Liang — https://oscarliang.com/fix-expresslrs-range-issues/
     Published/updated: 2026-03-01 · Accessed: 2026-11-15 · Tier: B
     Supports: dynamic power off to test; model settings; 500→150 Hz "can double your range"; antenna alignment; faulty receiver or antenna.

[S51] LQ, RSSI and SNR — RC Link Signal Indicators Explained — Oscar Liang — https://oscarliang.com/lq-rssi/
     Published/updated: 2026-05-30 · Accessed: 2026-11-15 · Tier: B
     Supports: ELRS 4 sensitivity table (2.4 GHz 150 Hz −112, 250 Hz −108, 500 Hz −105 dBm); bench test −25 to −40 dBm at 1 m; OSD alarms.

[S52] How to Improve FPV Drone Efficiency and Get Longer Flight Time — Oscar Liang — https://oscarliang.com/improve-fpv-drone-flight-time-efficiency/
     Published/updated: 2023-11-24 · Accessed: 2026-11-15 · Tier: B
     Supports: weight, C-rating trade-off, battery health, LiPos best at 25–35 °C, smooth throttle, wind; whoop PWM test 2:50 / 3:40 / 4:00.

[S53] How to Setup GPS Rescue in Betaflight — Oscar Liang — https://oscarliang.com/setup-gps-rescue-mode-betaflight/
     Published/updated: updated 2026-08-02 · Accessed: 2026-11-15 · Tier: B
     Supports: 3D fix ≥4 sats can take a few minutes; cold start slower; sky view; HD camera/VTX interference; 4V5 pads powered by USB; minimum 8 sats.

[S54] Best GPS modules for FPV drones (tested) — Oscar Liang — https://oscarliang.com/gps-review/
     Published/updated: 2026-04-12 · Accessed: 2026-11-15 · Tier: B
     Supports: cold start 30 s to several minutes; hot start 10–20 s; tests without VTX interference; best module 36 s.

[S55] The End of BLHeli_32 and The Future of ESC Firmware — Oscar Liang — https://oscarliang.com/end-of-blheli_32/ (also https://oscarliang.com/esc/, updated 2026-10-17: "BLHeli32 is no longer in development")
     Published/updated: 2024-06-03 · Accessed: 2026-11-15 · Tier: B
     Supports: BLHeli_32 shut down; no more firmware updates; AM32 and Bluejay as alternatives.

[S56] After 200 Repairs, These Are the FPV Build Mistakes We See Every Week — Unmanned Tech (UK shop) — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-build-mistakes-common-errors-after-200-repairs
     Published/updated: 2026-05-08 (page shows 9 May 2026) · Accessed: 2026-11-15 · Tier: B (repair-shop evidence; self-reported)
     Supports: four errors ≈70%; flips 90% props or motor direction; UART/TX-RX/wire routing; FC on bare carbon oscillates; five-minute inspection; VTX without antenna.

[S57] Betaflight Autotune vs Slider Tuning: What Actually Works — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/betaflight-autotune-vs-slider-tuning-what-actually-works
     Published/updated: 2026-07-14 · Accessed: 2026-11-15 · Tier: B (self-reported)
     Supports: chirp tool "excellent as a measurement tool, dangerous as a one-click fix"; Apply zeroed pitch gains in one test; slider method; master multiplier mistake; 1.2–1.5× typical; within 10–15% of blackbox tune.

[S58] FPV drone jello fix: vibration checklist — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-jello-fix-vibration-checklist-every-build
     Published/updated: 2026-05-13 · Accessed: 2026-11-15 · Tier: B (self-reported)
     Supports: jello = vibration at the sensor; order of causes; 45% prop balance; 0.5 mm runout; shutter speed a band-aid; DVR vs goggles.

[S59] FPV drone video static: diagnose and fix — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-video-static-diagnose-fix-signal-problems
     Published/updated: 2026-04-29 · Accessed: 2026-11-15 · Tier: B
     Supports: channel match; antenna and connector faults; polarisation mismatch; close-range vs long-range static. (UK power advice not applicable to India.)

[S60] FPV drone motor desync: why a motor stops mid-flight — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-motor-desync-why-motor-stops-mid-flight-fix
     Published/updated: 2026-05-24 · Accessed: 2026-11-15 · Tier: B (self-reported)
     Supports: 23 cases, 19 high-KV 6S, 11 fixed by battery replacement; timing, demag, firmware checklist.

[S61] FPV drone won't arm: troubleshooting guide — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-wont-arm-troubleshooting-guide
     Published/updated: 2026-03-25 (sitemap lastmod 2026-09-04) · Accessed: 2026-11-15 · Tier: B
     Supports: use the flag, not guesswork; don't replace FC for configuration flags; replace only after NOGYRO survives reflash; flag numbers vary by version; ARM not automatic on AUX 1.

[S62] FPV VTX overheating and video dropout — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-vtx-overheating-video-dropout-thermal-fix-guide
     Published/updated: 2026-05-22 · Accessed: 2026-11-15 · Tier: B
     Supports: returned "faulty" VTXs were thermal; cut-out after minutes = thermal shutdown; throttling at 75–85 °C; mounting, power, low-power-on-ground.

[S63] FPV drone not connecting to Betaflight: USB and driver fix — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-not-connecting-betaflight-usb-driver-fix
     Published/updated: 2026-05-11 · Accessed: 2026-11-15 · Tier: B
     Supports: prove USB first; data cable; COM vs DFU vs unknown device; driver fixer/Zadig for DFU only; close port-owning software; claims Firefox lacks Web Serial (superseded by [S1]).

[S64] FPV drone won't hover level: drift fix guide — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-wont-hover-level-drift-fix-guide
     Published/updated: 2026-05-30 · Accessed: 2026-11-15 · Tier: B
     Supports: drift in top three complaints; accelerometer calibration on a flat surface (described on Setup tab, superseded in App 2026.6.1); FC tilt, props, CG, wind.

[S65] FPV drone throttle dropout troubleshooting — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-throttle-dropout-troubleshooting-guide
     Published/updated: 2026-05-12 · Accessed: 2026-11-15 · Tier: B (self-reported)
     Supports: dropouts mostly electrical; 150+ cases a year; connectors ≈⅓; 0.3 V at 60 A on one XT60; throttle limit can mimic dropouts; all motors vs one motor in blackbox.

[S66] Tuning — UAV Tech (Mark Spatz) — https://theuavtech.com/tuning/
     Published/updated: undated (lists 2026 video) · Accessed: 2026-11-15 · Tier: B
     Supports: "start with a preset" before tuning; free principles guides and videos; 2026 CHIRP/Autotune video behind US$5 Patreon.

[S67] Betaflight 2026.06 Tuning (course) — AOS RC (Chris Rosser) — https://www.aos-rc.com/course/betaflight-2026.06-tuning
     Published/updated: 2026 · Accessed: 2026-11-15 · Tier: B
     Supports: US$99.99; assumes you can fly safely; "Most BNF drones come with a good factory tune"; free content on his YouTube channel.

[S68] PID Controller Simulator — Joshua Bardwell (FPV Know-It-All) — https://www.fpvknowitall.com/pid-controller-simulator/
     Published/updated: 2026-10-20 · Accessed: 2026-11-15 · Tier: B
     Supports: conceptual PID simulator; noise + high D raises a "motor heat" gauge; gains don't relate to real drones.

[S69] How to Clean FPV Drone Motors — MEPS King (motor maker) — https://www.mepsking.com/blog/how-to-clean-fpv-bldc-motors.html
     Published/updated: 2025-11-24 (updated 2025-11-26) · Accessed: 2026-11-15 · Tier: B
     Supports: dust, sand, grass, mud, salt build up; dirty motors run hotter; sand damages bearings and scrapes; grass/dust can attract moisture; salt corrodes.

[S70] RC Mumbai product data (Shopify product JSON) — RC Mumbai — https://rcmumbai.com/products/gemfan-hurricane-51466-v2-3-blade-propeller-mck-edition-set-of-4-tiger-orange ; https://rcmumbai.com/products/flywoo-atomic-5-8ghz-rhcp-fpv-antenna-for-analog-fpv
     Published/updated: read 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price and availability only)
     Supports: ₹189 props and ₹576.23 antenna both "available: false" on 15 Nov 2026.

[S71] Anyone using the new BF configurator with autotune feature? — IntoFPV forum (community) — https://intofpv.com/t-anyone-using-the-new-bf-configurator-with-autotune-feature
     Published/updated: 2026-08-14 to 2026-09-02 · Accessed: 2026-11-15 · Tier: C
     Supports: CHIRP selectable in the online builder; results "inconsistent"; experienced pilots fly stock tunes; "still too experimental" reports.

[S72] Runaway drone after Betaflight Update — IntoFPV forum (community) — https://intofpv.com/t-runaway-drone-after-betaflight-update
     Published/updated: 2026-06-30 to 2026-07-01 · Accessed: 2026-11-15 · Tier: C
     Supports: runaway after update on two AIOs; replies list motor direction, prop direction, motor order, board orientation, channel mapping; unresolved on page 1.

[S73] Check if Motor Screws are Touching Motor Windings — Oscar Liang — https://oscarliang.com/check-motor-screws-touching-winding/
     Published/updated: 2017-06-16 (stable technique) · Accessed: 2026-11-15 · Tier: B
     Supports: continuity test with one probe on a motor screw and one on a motor wire; symptoms include one motor running hotter, desync-like behaviour, video noise; screw length ≈ arm thickness + 2 mm.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|

## Fact-check log (v2, 27 Nov 2026)

Method: each claim re-checked against its cited source (passage grep) and, where it moves over time, against the live page or repository on 27 Nov 2026. Arithmetic re-computed. Nothing new needed adding to the source list; existing [S#] entries were re-opened.

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K1: latest Betaflight 2026.6.2 (16 Sep 2026), 2026.6.1 on 2 Aug | confirmed | Nothing. Release list still shows 2026.6.2 as Latest; no 2026.12 yet. | [S2][S15] |
| K21: Blackbox Explorer repository "archived 1 Dec 2026" | corrected | Date is in the future. The blog says it "will be archived on 1 December 2026"; the repository is frozen, not archived. Wording fixed in K21 and the S15 note. | [S15] |
| K24: ELRS 4.0.0 "will not connect at all" to 3.x; 4.1.0 latest; 3.6.4 | confirmed (nuance added) | Release notes say "(theoretically)" and v4 drops STM32 hardware such as R9M; added to K24. Versions and dates match the release list. | [S28] |
| K26: BLHeli_32 shut down June 2024; Betaflight warns against releases after 32.7 | confirmed | Nothing. | [S55][S19] |
| Bluejay latest stable v0.21.0 (Jul 2024) vs 0.19.2 on Betaflight page | confirmed | Nothing. v0.21.1-RC1 (Aug 2024) is only a pre-release. | [S26][S19] |
| K29: iFlight air post 25–35 working days; express 5–8 days for orders ≥ US$250 or BNF | confirmed, updated | Added the 28 Oct 2026 express fee (US$40 base, +US$10 with batteries). Arithmetic US$250 ≈ ₹23,550 checks at ₹94.20. | [S34][S33] |
| K29: RadioMaster 7 working days, then 7–10 days expedited | confirmed | Nothing. Page also lists 10–20 working days for the standard method. | [S35] |
| K28: DJI O4 / O4 Wide standby 2.5–3 min at 25 °C; cooling advice | confirmed (nuance added) | DJI's O4 Pro figure differs between two FAQ lines (up to 20 min vs "maintain thermal balance"); K28 now says so. | [S29] |
| K8: `min_check` 1050 | confirmed | Source at tag 2026.6.2 reads mincheck = 1050. | [S6] |
| K9: failsafe 100 ms, 300 ms hold, 1.5 s Stage 1, then drop; RXLOSS 0.5 s | confirmed | Wiki and source both match (failsafe_delay 15, DROP_IT, recovery delay 5 = 500 ms). | [S20][S6] |
| K10: GPS Rescue minSats 8, arming without fix off | confirmed | Source at 2026.6.2 reads minSats = 8, allowArmingWithoutFix = false. | [S6] |
| K5: 30 arming-disable flags in 2026.6; ARM_SWITCH last | confirmed | Enum has bits 0–29 (30 flags), ARM_SWITCH last. | [S6] |
| K22: IIM-42652 gains doubled after upgrade; reset and re-tune | confirmed | Release notes: "do not arm on your old tune". | [S1] |
| K23: gyro alignment removed in 2025.12; check board alignment | confirmed | Nothing. | [S24] |
| K17: Autotune experimental, behind Expert Mode | confirmed | Nothing. | [S1] |
| K19: Oscar Liang advises against blind Autotune apply | confirmed | His wording: "cautious about blindly applying". | [S42] |
| K25: ELRS 2.4 GHz −105 / −108 / −112 dBm | confirmed | Matches the V4 table; range ratios re-derived (10^(7/20) = 2.24). | [S51] |
| K12: hot-motor test 30–60 s at 50–70% throttle, pinch test | confirmed | Quote matches. | [S38] |
| K13/K20: LiPos best at 25–35 °C; 16 MB flash holds about 5–10 min; blackbox "not mandatory" | confirmed | Temperature range and "not mandatory" re-read at source. | [S52][S40] |
| K14: presets have no undo; last applied wins | confirmed | README text matches. | [S9] |
| K15: five entries in the 2026.6 tune folder | confirmed | Folder still has five entries (Karate, aos_rc, supafly_fpv, Funkolius file, defaults). A 18 Nov commit added AOS 6 presets for 4.5 and 2025.12 only. | [S9] |
| K3/K4: repair-shop "roughly 70%" and "Ninety percent" | confirmed | Quotes match. Page displays 9 May 2026 (dossier keeps 8 May from page metadata; self-reported). | [S56] |
| §4.8: air density at 2,000 / 3,500 / 4,500 m and power factors | confirmed | Recomputed: ratios 0.822 / 0.705 / 0.635; power +10% / +19% / +26%. | [S31][S32] |
| §4.8: US$99.99 course ≈ ₹9,419 | confirmed | Price still US$99.99; 99.99 × 94.1997 = 9,419. Rate is as of 13 Nov; will move. | [S67][S33] |
| §4.8: RC Mumbai props ₹189 | uncertain | Price ₹189.00 confirmed; stock status could not be re-read from the product feed. Availability is a one-day snapshot of 15 Nov. | [S70] |
