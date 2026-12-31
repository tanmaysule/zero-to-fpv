# Day one: from box to first hover

- **Topic ID:** first-day-setup
- **Part:** H. Setup, safety and maintenance
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

Day one is not really about flying. It is about proving, on the bench, that drone, radio and goggles
agree with each other, and that the drone shuts down safely when something goes wrong. Four facts
matter most:

1. **Both ends of each link must speak the same version.** ExpressLRS 4 radios cannot talk to
   ExpressLRS 3 receivers, and many whoops sold in late 2026 still ship with ExpressLRS 3 and Betaflight
   4.5. Indian shop listings may not say which version is inside, so check on day one.
2. **"Update everything to the latest" is the classic day-one mistake.** Betaflight's manual says to
   inspect a ready-made drone before flashing it, and one popular whoop's maker says not to flash
   standard Betaflight at all. Back up first; update only what makes the two ends match.
3. **Propellers come off for every bench test**: motor tests, failsafe tests and firmware work.
4. **Failsafe is trustworthy only once you have watched it work** with the props off.

Every checklist starts with "check that you have a device that works". Betaflight needs a computer
with a suitable browser or an Android phone (an iPhone alone is not enough); the DJI route needs a
phone running DJI Fly and internet. Each path also applies India's legal radio settings from the
india-wireless-wpc dossier. Make the first hover short, low and self-levelling while watching the
drone directly, then repeat it in goggles, seated, with a spotter beside you.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Latest stable Betaflight firmware | 2026.6.2, released 16 Sep 2026 (2026.6.1 on 2 Aug 2026); 2025.12.5 and 4.5.5 are older maintained lines | VERIFIED | [S1] | 2026-11-15 |
| K2 | Betaflight's configuration software | The "Betaflight App" (formerly Configurator) is a web app at app.betaflight.com whose version tracks the firmware; App 2025.12.1 supports firmware 2025.12 and 4.5 down to 4.3; Configurator 10.10.0 supports 4.5.3 down to 4.2 | VERIFIED | [S4][S2] | 2026-11 |
| K3 | Betaflight's own advice on new pre-built quads | "Resist the urge to flash"; connect and inspect first, because flashing wipes the maker's configuration | VERIFIED | [S6][S5] | 2026-11 |
| K4 | Latest ExpressLRS releases | 4.1.0 (17 Jul 2026) is the latest; 3.6.4 (8 Jun 2026) is the latest 3.x | VERIFIED | [S24] | 2026-11-15 |
| K5 | ExpressLRS version-matching rule | The first number of the version must match on transmitter and receiver; 4.x does not connect to 3.x, 2.x or 1.x | VERIFIED | [S20][S22] | 2026-11 |
| K6 | Built-in (SPI) ELRS receivers on Betaflight 2026.6 | ELRS 3 is the default; ELRS 4 only if the firmware is built with the ELRSV4 flag, which then cannot talk to ELRS 3 radios | VERIFIED | [S2][S18] | 2026-11 |
| K7 | Firmware on a whoop launched in 2026 | BetaFPV Air65 II ships with Betaflight 4.5.3 and ELRS receiver firmware 3.5.6 | PROBABLE (one Tier B reviewer) | [S57] | 2026-02 |
| K8 | Firmware on a radio launched in Nov 2026 | RadioMaster GX10 (pre-order) lists internal RF firmware ExpressLRS 3.6.3 | VERIFIED | [S63] | 2026-11-15 |
| K9 | Maker's "do not flash" warning | BetaFPV says not to flash official Betaflight on the Air65 II because some substitute IMU chips lack official firmware support | VERIFIED | [S59] | 2026-11-14 |
| K10 | ELRS binding methods (receiver firmware 3.4.0 or newer) | Binding phrase; three quick power cycles; Betaflight "Bind Receiver" button or `bind_rx` (Betaflight 4.5.0+); about 1.5 s press of the receiver button | VERIFIED | [S20][S16] | 2026-11 |
| K11 | ExpressLRS arm switch | AUX1 (channel 5), two-position, about 2000 µs means armed; ELRS 4 adds an optional "Arm using switch" mode that needs EdgeTX 2.11+ | VERIFIED | [S25][S26][S22] | 2026-11 |
| K12 | Number of arming-disable flags | 26 in Betaflight 4.5.5; 29 in 2025.12.5; 30 in 2026.6.2 | VERIFIED | [S8] | 2026-11-15 |
| K13 | Beep code of the arm-switch flag | 30 in 2026.6.2 (29 in 2025.12; 26 in 4.5 and in the official docs table) | VERIFIED (from source code; not yet in docs) | [S8][S9][S7] | 2026-11-15 |
| K14 | How to read the arming beeps | After five short attention beeps, code = 5 × (long beeps) + (short beeps); the lowest-numbered active reason is beeped | VERIFIED | [S7][S9] | 2026-11 |
| K15 | Default Betaflight failsafe (2026.6.2) | Stage 2 = Drop; Stage 1 guard time 1.5 s (`failsafe_delay` 15); failsafe throttle 1000 (off) | VERIFIED | [S11][S10] | 2026-11-15 |
| K16 | Failsafe "just disarm" rule | If throttle was low for 10 s before the link is lost, the quad disarms at once; so throttle up before a failsafe test | VERIFIED | [S10][S11] | 2026-11 |
| K17 | Recommended way to simulate link loss on the bench | Switch off the radio's transmitter module (props removed); Stage 2 cannot start until 5 s after boot | VERIFIED | [S10] | 2026-11 |
| K18 | ELRS 4.0.0 failsafe bug | "No-pulse" failsafe did not work on ESP32-C3 receivers; fixed in 4.0.1 (12 May 2026), which all 4.0.0 users should install | VERIFIED | [S23] | 2026-05-12 |
| K19 | Default battery warnings, Betaflight 2026.6.2 | Warning 3.50 V per cell; critical 3.30 V per cell; maximum 4.30 V per cell | VERIFIED | [S15] | 2026-11-15 |
| K20 | Common arming blocks and defaults | Throttle must be below `min_check` (default 1050); quad within 25° of level; wait 5 s after power-on | VERIFIED | [S38][S9][S7] | 2026-11 |
| K21 | The MSP (app-connected) arming block | Cleared only by pressing Disconnect in the app or by rebooting; pulling the USB cable with a battery plugged in does not clear it | VERIFIED (docs + source code) | [S7][S17] | 2026-11-15 |
| K22 | Current EdgeTX | 2.12.5 (17 Oct 2026); 2.11.8 (10 Oct 2026) for the older line | VERIFIED | [S32] | 2026-11-15 |
| K23 | New ExpressLRS Lua scripts (Nov 2026) | Need EdgeTX 2.12.1+ and ExpressLRS 3.5.4+; older radios use the "legacy" elrs.lua; setting a bind phrase from the radio needs ELRS 4.1+ | VERIFIED | [S30][S31] | 2026-11 |
| K24 | Where EdgeTX keeps your setup | On the SD card (MODELS and RADIO folders) since EdgeTX 2.5; back it up by copying the card over USB. Newer radios such as the GX10 have built-in flash and the SD card is optional; fitting a card turns the built-in flash off, so check which one your radio is using before you copy anything | VERIFIED (SD-card rule); PROBABLE (flash-versus-card detail, one maker page) | [S47][S33][S63] | 2026-11-27 |
| K25 | ELRS bench signal check | Radio at lowest power, 1 m away: about −25 to −40 dBm on 2.4 GHz is healthy | VERIFIED | [S25] | 2026-04 |
| K26 | DJI O4 air unit before activation | Transmission power limited to ≤20 mW and goggles menus locked; activate with DJI Assistant 2 and a DJI account | VERIFIED | [S64] | 2026-06 |
| K27 | DJI Neo 2 day-one requirements | Activation in DJI Fly needs internet; firmware update takes about 10 minutes and needs ≥20% charge; combo devices come pre-linked | VERIFIED | [S65] | 2025-12 |
| K28 | DJI Fly app requirements | Version 1.21.18; iOS 13.0+ or Android 9.0+ (Android floor UNCERTAIN: not visible on the live page on 27 Nov); phones only | VERIFIED (version, iOS floor) | [S66] | 2026-11-27 |
| K29 | Where 2026.6 moved calibration | In Betaflight App 2026.6.1+, accelerometer calibration and alignment are in the Sensors tab (Setup tab in 2025.12.1 and 10.10.0) | VERIFIED | [S13][S5] | 2026-11 |
| K30 | Indian listing transparency | Zbotic's Air75 II page states "Onboard Serial ELRS 2.4G" but no firmware versions | VERIFIED (one listing; a sample, not a survey) | [S67] | 2026-11-15 |

## 3. Detailed findings

### 3.1 How these checklists are organised (and how long day one takes)

The project fixes five starter paths (P1–P5; see the topic map). This topic writes day-one checklists for
the three set-ups a beginner actually unboxes:

- **Path A: bind-and-fly (BNF) whoop + ExpressLRS radio + goggles.** A1 is analog goggles (P1); A2 is
  digital (P2: DJI O4, Walksnail or HDZero). P3 and P5 quads follow the same Betaflight and EdgeTX steps.
- **Path B: a ready-to-fly (RTF) kit** with its own radio and goggles.
- **Path C: the DJI goggle-drone route** (P4: activation, app, linking goggles and controller).
  *Whether you can lawfully obtain and fly one in India is covered by goggle-drones-and-dji-route and
  the Part B legal dossiers. This checklist assumes the unit was lawfully obtained.*

Each checklist (section 3.10) has the same spine: **Step 0, check your device → record versions → back up
→ decide what to update → bind → Step R, India's legal radio settings → minimum configuration →
props-off tests → first hover.** Sections 3.2 to 3.9, 3.11 and 3.12 explain each step.

**Time.** Some steps have published durations: flashing Betaflight takes about 1–2 minutes [S43];
activating and updating an Avata 2 takes "no more than 10–15 minutes" [S54]; a Neo 2 update takes about
10 minutes [S65]. *Our estimate (not sourced):* a first-timer on Path A should budget half a day,
mostly for reading and checking. Path B takes about an hour beyond charging, and Path C about an hour
plus downloads.

### 3.2 Step 0 for every path: check that you have a device that works

The full task-by-device table belongs to flight-controllers-and-firmware. Day one needs only this minimum:

- **Betaflight (Paths A, and B kits that run Betaflight).** The Betaflight App is a web app at
  app.betaflight.com. It needs a Chromium-based desktop browser (Chrome or Edge) with WebUSB and Web
  Serial; heavily modified browsers such as Brave "may not work reliably" [S4]. Since 2026.6, Firefox
  151+ is also supported [S2]. Oscar Liang's November 2025 guides still say Firefox does not work, so
  that line is out of date [S42][S43]. In a mobile browser the web app supports only Bluetooth. A USB
  connection from a phone needs the native Android app [S4], and 2026.6 added DFU flashing over USB on
  Android [S2]. **iPhones have no USB serial.** The iOS app is a TestFlight beta that connects over TCP
  to a "Betaflight Bridge" [S2], so an iPhone-only learner needs to borrow a computer or an Android phone.
- **A USB *data* cable that fits the flight controller.** Charge-only cables are a top cause of "no
  port". Plug the cable into the flight controller itself, not into an HD air unit or the radio [S5][S12].
  On Windows, flashing may need a driver fix (ImpulseRC Driver Fixer, or Zadig for DFU) [S6][S12].
- **ExpressLRS updates.** Flashing uses the ExpressLRS Configurator, version 1.8.5 (14 Nov 2026), for
  Windows 8/10/11, macOS (Apple Silicon or Intel) or Linux (.deb) [S31]. Receivers with Wi-Fi can also
  be configured from any phone's browser on the "ExpressLRS RX" hotspot at 10.0.0.1 [S39].
- **EdgeTX.** You need a computer to copy the radio's SD card in "USB Storage" mode [S33][S47]. EdgeTX
  Buddy, the web flasher, needs a Chromium-based browser and working STM32 drivers [S33].
- **DJI (Path C, and DJI O4 in Path A2).** You need a phone that runs DJI Fly (v1.21.18: iOS 13.0+,
  Android 9.0+, phones only) [S66], plus an internet connection for activation and updates [S65]. An O4
  air unit is activated and updated from a computer running DJI Assistant 2, logged in with a DJI account
  [S64]. Oscar Liang reports that O4 activation cannot be done in DJI Fly and that the air unit must be
  powered by a battery during activation, not by USB alone [S53].

**The 5-minute device test (do it before day one):**

1. Open app.betaflight.com. If the browser is unsupported, the app says so [S4].
2. To explore without a drone, use Virtual Connect. In 2026.6 it appears only after you switch on Expert
   Mode in the Options tab [S2].
3. On day one, plug in the drone *without a battery*. Choose "I can't find my USB device", select the
   port and press Connect [S4][S42]. Tilt the drone: the 3D model should follow [S5].

### 3.3 What must be checked first: versions on both ends

Write these down before changing anything:

| Device | What to record | Where to see it |
|---|---|---|
| Radio | EdgeTX version | SYS → Version page [S26] |
| Radio's ELRS module | ELRS version (first number = "major") | ELRS Lua script, bottom line [S29] |
| Quad's receiver, if separate (UART) | ELRS version | Wi-Fi web UI, or ELRS Lua once bound [S29] |
| Quad's receiver, if built-in (SPI) | Betaflight version and target name (usually ending in SX1280) | Betaflight App on connect, or CLI `version` [S21][S16] |
| Flight controller | Betaflight version and target | Betaflight App; CLI `version` [S16] |
| DJI devices | Firmware of aircraft or air unit, goggles and controller | DJI Fly or DJI Assistant 2 [S64][S65] |
| Walksnail | Goggles and VTX firmware (must match, or a warning appears at every power-up) | Goggles menu [S55] |

**The rules that decide whether day one works:**

- **ELRS major versions must match.** A 3.1.2 transmitter works with a 3.0.1 receiver; a 3.2.0 module
  will not bind to a 2.4.0 receiver [S20]. Version 4 "will not connect at all" to 3.x, 2.x or 1.x [S22].
  Binding phrase and options such as the regulatory domain must also match [S28].
- **Built-in (SPI) receivers speak whatever Betaflight speaks.**
  - Betaflight 4.3.x: ELRS 2.x only.
  - Betaflight 4.4 and newer: ELRS 3.x [S20][S21].
  - Betaflight 2026.6: still ELRS 3 by default. ELRS 4 needs the ELRSV4 build flag, and then the quad
    cannot talk to ELRS 3 radios [S2].
  - A maintainer confirmed in June 2026 that without the flag "code will default to version 3" [S18].
  - The ExpressLRS SPI page (updated 3 Oct 2026) and binding page (last updated 4 Oct 2024) do not yet
    mention ELRS 4 on SPI [S21][S20].
- **SPI receivers support only 50, 150, 250 and 500 Hz** (plus F500/F1000 on Betaflight 4.5.1+). They
  "will not bind or sync" if the radio is set to a D-mode or a full-resolution mode [S21].
- **What you are likely to find in the box (late 2026):**
  - The Air65 II, launched early 2026, ships with Betaflight 4.5.3 and ELRS 3.5.6 [S57].
  - RadioMaster's newest radio lists ExpressLRS 3.6.3 [S63].
  - BetaFPV's kit-radio configurator offers only FrSky, ELRS 2 and ELRS 3 firmware [S61].
  - So the common day-one mismatch is not "new radio, old quad". It is **a learner updating the radio to
    4.x and stranding every 3.x quad.**
- **Betaflight App compatibility.** App 2025.12.1 supports firmware 4.3 and newer; for 4.2 you need the
  old Configurator 10.10.0 [S4]. Oscar Liang reports the 2026.6 App also supports 2025.12 and 4.5 down
  to 4.3 [S41].

### 3.4 What to update, what to leave alone, and how to back up first

**Myth check: "always update to the latest firmware."** The official Betaflight installation page opens
with a caution: "Resist the urge to flash your flight controller with the latest firmware right away."
A pre-built drone was configured by its maker, and flashing wipes that [S6]. The setup guide repeats
"connect and inspect the existing configuration first" [S5]. Concrete ways a casual update hurts a
beginner:

- **Unsupported hardware.** BetaFPV asks Air65 II owners not to flash official Betaflight, because some
  units use substitute IMU chips (ICM42622, BMI270, LSM6DSK320X). The page was still updated on
  14 Nov 2026 [S59], although the 2026.6.1 changelog adds drivers for LSM6DSK320X and ICM42622P [S1].
  Whether the official targets now cover these boards is unverified; follow the maker.
- **Changed defaults.**
  - 2025.12 removed the "gyro alignment" setting. Its release notes warn that a quad that "flips" after
    updating needs its board alignment checked [S3].
  - 2026.6 removed settings such as `poshold_without_mag` and several `gps_rescue_*` terms. A saved diff
    referencing them "will be rejected on load" [S2].
- **Settings wiped.** Moving to ELRS 4 wipes Wi-Fi-page options, including regulatory-domain overrides;
  back up hardware.json first [S22][S40].
- **Mismatched link.** Updating the radio's ELRS module alone breaks binding with every receiver left on
  the old major version (section 3.3).

**The opposite view exists, and it comes from an official source.** ExpressLRS's own "Checking FW
Version" pages say "it is still recommended that you update your gear to the latest firmware version"
[S29]. Oscar Liang's view is that if a setup works, "there's no urgent need to upgrade" [S40][S41][S43].
**Our synthesis:** on day one, update only to make the two ends of a link match, or to escape a known
bug. ELRS 4.0.1's notes say all 4.0.0 users should update [S23]. Plan any other update for a later day,
after backups.

**Decision rules for day one:**

| Item | Default on day one | Update on day one only if… |
|---|---|---|
| Betaflight on a pre-built quad | Leave alone; inspect and back up | It cannot talk to your radio (e.g., SPI on 4.3.x → ELRS 2 only) or the maker tells you to |
| Betaflight on Air65 II / Air75 II | Do not flash official Betaflight (maker's instruction) | BetaFPV publishes support |
| Radio's ELRS module | Match it to your receivers' major version (usually latest 3.6.x in late 2026) | It is on 4.0.0 (go to ≥4.0.1) or on a different major from all your receivers |
| Separate (UART) ELRS receiver | Leave on its major; move it and the radio together if you go to 4.x | You choose to run the whole fleet on 4.x |
| Built-in (SPI) ELRS receiver | Stay on ELRS 3 (Betaflight default) | Never on day one; ELRS 4 needs a custom Betaflight 2026.6 build with ELRSV4 [S2] |
| EdgeTX | Leave alone if 2.11 or newer | You want the new ELRS Lua suite (needs 2.12.1+) [S30]; back up the SD card first |
| DJI aircraft, goggles, controller | Update all together at home on Wi-Fi | DJI requires it before linking [S64] and prompts for it [S65] |
| Walksnail goggles + VTX | Update both together | Firmware mismatch warning at power-up [S55] |
| HDZero VTX + VRX | Update both | Oscar Liang recommends the latest for fixes [S56] |

**How to back up before touching anything:**

- **Betaflight.**
  1. In the CLI tab, send `diff all` (or `dump`) and save the output [S5].
  2. Or use the Presets tab's "Save backup", which is essentially `diff all` saved to a file [S44].
  3. Screenshot the Ports tab, because it shows which UART does what [S44].
  4. Restore a backup only onto the *same* Betaflight version it came from [S44].
  5. In 2026.6 the flasher can capture a backup and restore it right after flashing, and a Backups tab
     restores without opening the CLI [S2]. Cloud backups with an optional login are new [S2][S41].
- **EdgeTX.** Choose "USB Storage (SD)", then copy the whole card, or at least the MODELS and RADIO
  folders [S47]. Some new radios (the GX10, for example) store everything in built-in flash until you fit
  an SD card, which switches the flash off [S63]. Check which one yours is using before you back up. The EdgeTX manual says to always do this before updating [S33].
- **ELRS.** Download hardware.json from the Wi-Fi page before any 3.x → 4.x move [S22][S40].
- **DJI.** Write down RTH altitude and maximum distance, because Oscar Liang reports that firmware updates
  can reset them [S54].

### 3.5 How binding and bind phrases work across ELRS 3.x and 4.x

**Two ways to bind** [S20]:

1. **A binding phrase.** The same phrase is set on both devices, and they connect automatically at
   power-up. It is not a password: it only prevents collisions between pilots, so use a unique phrase of
   at least 8 letters or numbers [S20]. Ways to set it:
   - when flashing, in the ExpressLRS Configurator;
   - on the Wi-Fi web page (3.0+);
   - since 4.1, from the radio's Lua "Bind Phrase Manager", which needs 4.1+ on the device being changed
     [S24][S30].
2. **Traditional binding.** Put the receiver into bind mode, then press [Bind] in the radio's ELRS Lua
   script [S20].

**Ways into bind mode** (receiver firmware 3.4.0 or newer, even if it already has a binding UID) [S20]:

- three power cycles, each turned off within about 2 seconds (the LED then double-blinks);
- the Betaflight "Bind Receiver" button or the CLI command `bind_rx` (Betaflight 4.5.0+) [S20][S16];
- a press of about 1.5 s on the receiver's button. Oscar Liang says 2 s; holding longer starts Wi-Fi
  (7 s) or a full reset (15 s) [S39].

**Other binding facts:**

- A brand-new receiver with no phrase usually boots straight into bind mode [S39].
- **Success check:** a "C" appears at the top right of the ELRS Lua screen [S20]. "Model Mismatch"
  means the radio model's receiver number differs from the one stored in the receiver (section 3.11)
  [S20][S27].
- **Built-in (SPI) receivers on Betaflight:**
  - enter bind mode with the Receiver-tab Bind button, `bind_rx`, the flight controller's bind button, or
    `set expresslrs_uid = 0` followed by save and reboot;
  - the order matters: receiver first, then the radio [S21];
  - a binding phrase can also be typed into Betaflight's Receiver tab, which needs Betaflight 4.4 with
    Configurator 10.9+ [S21].
- **What changes from 3.x to 4.x is compatibility, not the procedure.** The same methods exist, but a
  4.x module and a 3.x receiver never connect [S22].
- **Version 4 extras:** the Lua script was renamed elrs.lua (delete old elrsV3.lua files) [S22]. Version
  4.1 lets you set the phrase from the radio and reduces the "Telemetry Lost" voice call-outs, which new
  pilots mistake for failsafes [S24].
- **Regulatory domain matters too.** The 2.4 GHz domains include ISM_2400 and EU_CE_2400 (listen-before-
  talk). Options must match on both ends to bind [S28]. Which domain is lawful in India is for
  india-wireless-wpc.

### 3.6 The minimum Betaflight configuration (written for 2026.6.x)

Do this with **props off**. Plug the battery in only when a step needs motor power.

1. **Connect and back up** (sections 3.2 and 3.4).
2. **Calibrate the accelerometer** on a level surface. Use the Sensors tab in App 2026.6.1 and later,
   or the Setup tab in 2025.12.1 and 10.10.0 [S13]. Without calibration you get the NO_ACC_CAL arming
   block (section 3.7).
3. **Check board alignment.** Tilting the quad must tilt the 3D model the same way. An arrow pointing
   forward means alignment 0 [S3][S5]. App 2026.6 adds a Board Alignment Wizard [S2].
4. **Receiver.**
   - Separate receiver: enable Serial RX on its UART in the Ports tab. 2026.6 allows only one Serial RX
     UART [S5][S2].
   - Receiver tab: "Serial (via UART)" with provider CRSF for ELRS, or "SPI Rx" with EXPRESSLRS for a
     built-in receiver [S5].
   - Turn telemetry on; it is also needed for VTX control from ELRS [S13].
   - For ELRS, set RSSI Channel and RSSI_ADC to disabled [S25].
   - Check that each stick moves the right channel (map AETR). Centres should read about 1500 and ends
     about 1000 and 2000 [S12][S46].
5. **Modes** [S5][S14][S25]:
   - **ARM** on AUX1 (channel 5), two-position, armed at about 2000 µs.
   - **ANGLE** (self-level) on a second switch for the first hover. With no mode switched on, Betaflight
     flies in Acro [S42].
   - **BEEPER** to find a downed quad.
   - **FLIP OVER AFTER CRASH** ("turtle") needs DShot. Its 2025.12 improvements are off by default
     [S14][S49].
   - Never leave ALTHOLD, POS HOLD or the 2026.6 AUTOPILOT mode switched on: each blocks arming
     (section 3.7) [S9]. The 2026.6 autopilot is "not flight-ready" and must not be armed on a real
     aircraft [S2].
6. **Failsafe.** For a quad without GPS, keep Stage 2 = Drop (the default) [S11][S42]. In the 2025.12 app
   the Failsafe tab was visible only in Expert Mode [S42]. Section 3.8 covers testing.
7. **Motors** (props off; this tab exists to spin motors) [S13]:
   - Choose DShot300 or DShot600 (MOTOR_PROTO blocks arming until you do) [S43][S13].
   - Raise the master slider gently and check order and direction. The default "props in" layout is:
     motor 1 rear-right clockwise, 2 front-right counter-clockwise, 3 rear-left counter-clockwise,
     4 front-left clockwise [S42].
   - Fix direction with the Motor direction tool, and order with "Reorder Motors" [S13][S42].
8. **Battery.** Compare the app's voltage with a voltmeter and calibrate if needed [S42]. The 2026.6.2
   defaults are a warning at 3.50 V per cell and critical at 3.30 V per cell [S15]. 2026.6 also adds
   switchable battery profiles [S2].
9. **OSD.** At minimum enable Warnings (with "Arming disabled"), Battery average cell voltage, and Link
   quality plus RSSI dBm. Use "RSSI dBm", not "RSSI Value" [S5][S25][S38]. Set Video Format to HD for
   digital systems and Auto or PAL/NTSC for analog [S42].
10. **Beeper.** Keep the receiver-lost and battery beeps. If the quad beeps non-stop on USB because the
    radio is off, untick the "USB" beeper condition [S42]. DShot beacon turns the motors into a locator
    beeper [S42].
11. **VTX.**
    - Analog: control over SmartAudio or Tramp needs a VTX table [S5].
    - Digital: set "VTX (MSP + Displayport)" on the air unit's UART, or apply the system's preset
      [S5][S53].
    - Channel and power come from Step R (section 3.9).
12. **Final props-off checks** from the official guide [S5]:
    - sticks move the right way;
    - arm and disarm work;
    - in ANGLE mode at about 30% throttle, the motor on the side you tip down speeds up.

**Where 4.x-era tutorials differ:** see table 4.6.

### 3.7 What each arming-disabled flag means

When a quad refuses to arm, Betaflight shows the reasons in the OSD warning, on the app's Setup tab and
via the CLI command `status`. A buzzer beeps the most important (lowest-numbered) reason [S7][S38].

**The numbering changed, and the docs have not caught up.**

- The official table still stops at the "4.2+" column, with ARMSWITCH = 26 [S7]. Oscar Liang's July 2026
  guide copies that table [S38].
- The 2025.12.5 source adds FLIP_SWITCH, ALT_HOLD_SW and POS_HOLD_SW, which moves ARM_SWITCH to 29.
- The 2026.6.2 source adds AUTOPILOT_SW, which moves ARM_SWITCH to 30 [S8].
- The beep code is the flag's bit position plus one, because the firmware uses `ffs()` [S9].
- Names also changed: BADRX became NOT_DISARMED in 4.5 [S10], RPMFILTER is now DSHOT_TELEM, and ARMSWITCH
  is now ARM_SWITCH [S8]. Betaflight's own troubleshooting page still says "RPMFILTER" [S12].

The complete 2026.6.2 list is in table 4.4. The ones a beginner meets on day one:

- **MSP:** the app is connected. Press Disconnect. The docs say pulling the USB cable does not clear it
  [S7]. The source agrees: the flag clears only when the app sends its "enable" message on disconnect, or
  when the flight controller reboots [S17].
- **CLI / CMS:** a CLI session or an OSD or Lua menu is open [S7].
- **THROTTLE:** the throttle is above `min_check` (default 1050). Check the radio's low end point [S38].
- **ANGLE:** the quad is tilted more than `small_angle` (25° default for multirotors) [S9][S38].
- **BOOTGRACE:** wait 5 s after power-up. **CALIB:** keep the quad still while it calibrates [S7].
- **RXLOSS:** there is no valid receiver signal. Check binding, wiring, protocol and the version match
  [S7][S12].
- **NOT_DISARMED / ARM_SWITCH:** the arm switch was on when the link came up, or when another block
  cleared. Switch it off, then on [S7][S10].
- **NO_ACC_CAL and MOTOR_PROTO:** typical straight after a fresh flash. Calibrate the accelerometer and
  choose a DShot protocol [S43].
- **DSHOT_TELEM:** bidirectional DShot is on, but the ESC is not returning RPM. Its ESC firmware lacks
  support [S7][S12].
- **FLIP_SWITCH:** after a crash-flip, if `crashflip_auto_rearm` is off, you must disarm before you can
  re-arm [S9][S49].
- **ALT_HOLD_SW / POS_HOLD_SW / AUTOPILOT_SW:** that mode's switch is on. Turn it off to arm [S9].

**Related bench surprise:** with props off, an armed quad's motors may rev up on their own. This is
I-term wind-up, because the controller "cannot correct" a craft that cannot move. It is not a fault [S12].

### 3.8 How failsafe is tested safely (the props-off rule in action)

**The props-off rule.** Remove propellers whenever a battery is connected for configuration, motor
tests, failsafe tests or firmware work [S13][S5][S51]. DJI's O4 manual likewise recommends detaching
propellers during firmware updates, against accidental motor start-up [S64]. Props go on only for the
first hover, after every bench check has passed.

**Myth check: "failsafe works out of the box."** Betaflight's failsafe page opens with a red warning:
"Always confirm that your failsafe system is working properly before flying!" [S10]. Reasons it can fail
without a test:

- **Receiver-based failsafe.** If a receiver sends "normal-looking" values on link loss (Hold or Custom
  modes on SBUS/PWM receivers or older radios), the flight controller never notices. Betaflight
  says it does "NOT recommend" this; the receiver must send no data [S10]. With ELRS serial receivers the
  flight controller is told automatically [S45]. Radios using FrSky D8/D16 may need "No Pulses" set in
  the radio [S45]. ELRS receivers outputting SBUS or PWM have their own failsafe values on the Wi-Fi page [S45].
- **Firmware bugs.**
  - ELRS 4.0.0's no-pulse failsafe did not work on ESP32-C3 receivers until 4.0.1 [S23].
  - On ELRS 3.x, receivers "sometimes behaved erratic after re-connect" following the radio-off test;
    4.0 fixed this [S22]. Power-cycle the quad after every radio-off test before flying.
- **Configuration.** A maker or preset may have chosen Landing or GPS Rescue for Stage 2. Landing mode
  keeps the motors running for a fixed time [S10].
- **DJI controller on a Betaflight quad.** Control rides on the video link, so losing video means a
  control failsafe [S53].

**The default timeline** (Betaflight 4.5 docs; same defaults in 2026.6.2) [S10][S11]:

| Time after the last valid packet | What happens |
|---|---|
| 0 to 0.3 s | Last stick values held; RXLOSS appears once loss exceeds 100 ms |
| 0.3 to 1.5 s | Stage 1 fallback: sticks centred, throttle to minimum |
| 1.5 s | Stage 2, Drop: disarm, motors stop, OSD shows FAILSAFE and RXLOSS |

If the throttle had been low for 10 s before the loss, the "just disarm" rule stops the motors at once.
Stage 2 is impossible in the first 5 s after boot [S10].

**Props-off bench test for Paths A and B with Betaflight** (adapted from the official bench tests [S10],
Oscar Liang [S42][S45] and the setup guide [S5]):

1. Remove all props. Disconnect the app (MSP blocks arming) [S7].
2. Battery in, radio on. Wait more than 5 s after boot [S10].
3. Confirm Stage 2 = Drop in the Failsafe tab [S11]. Know what your receiver does on link loss
   (above).
4. Arm. Raise the throttle to roughly a quarter and move it up and down. Never hold it at zero for
   10 s before the test [S10].
5. Cut the link. The method Betaflight recommends is to switch the radio's transmitter module off (in
   EdgeTX, set Internal RF to Off). Powering the radio down also works [S10][S45].
6. Expect a short hold, then idle. The motors should stop and disarm about 1.5 s after loss. OSD: RXLOSS,
   then FAILSAFE [S10]. Oscar Liang's simple criterion is "within a couple of seconds" [S45].
7. **Restore the link with the arm switch still on.** The quad must *not* restart. The OSD shows
   NOT_DISARMED until you switch arm off, then on [S10].
8. Optional deeper test: lengthen Stage 1 to 10 s with a hover throttle. Check the 300 ms hold, Stage 1,
   and that control returns immediately if the link comes back within Stage 1. Then restore the defaults
   [S10].
9. Power-cycle the quad before flying [S22]. Repeat the test after any receiver, firmware or radio change.

**Path B without Betaflight (e.g., Aquila20).** The manual explains the lost-signal LED (brown, slow
flash) but does not say what the motors do [S60]. *Our recommendation (not sourced):* do the same
props-off test (arm, add throttle, switch the radio off). If the motors keep running, do not fly; ask the
seller.

**Path C (DJI).** The Neo 2 manual says "Failsafe RTH" triggers when the remote-control or video signal
is lost. The home point is recorded at take-off only with a strong GNSS signal, so set a suitable RTH
altitude "before each flight" [S65]. Without GNSS the aircraft may enter ATTI mode and land [S65]. Oscar
Liang reports that the Avata 2 also supports failsafe RTH [S54]. Check your own model's manual.

### 3.9 Step R in every path: apply India's legal radio settings

The settings table belongs to **india-wireless-wpc**. Its brief commits it to an "India legal settings"
table, covering ELRS regulatory domain, VTX channels and power, and DJI region mode, as "the single source
used by first-day-setup". This step applies whatever that table says. Where the knobs are:

- **ExpressLRS.** The regulatory domain is set when firmware is built or flashed (ISM_2400 or EU_CE_2400
  at 2.4 GHz; IN_866 and others for sub-GHz) and must match on both ends [S28]. Maximum power and packet
  rate are set in the ELRS Lua [S25][S30]. For the bench test use the lowest power [S25].
- **Analog VTX.** Channel and power are set in Betaflight's VTX tab via SmartAudio or Tramp with a VTX
  table, in the OSD menu, or with the VTX's own button [S5].
  - Raceband runs from 5,658 MHz (R1) to 5,917 MHz (R8) [S5].
  - The Aquila20 kit leaves the factory on Band B, 5,733–5,866 MHz [S60]. Its maker says the VTX power is
    adjustable from 25 mW up to 350 mW [S60]. Set it to the lowest level before the first powered-up
    flight, until the WPC table says what is allowed (India's clearly lawful figure there is 25 mW).
  - The Tinyhawk III Plus analog VTX offers 0 (pit), 25, 100 and 200 mW [S62].
  - Only the WPC table says which of these channels and powers are licence-free in India.
  - The setup guide notes some VTXs must be "unlocked" for more channels or power [S5]. Treat unlocking
    as a legal question, not a tip.
- **DJI O4.**
  - Connected to DJI Assistant 2, the air unit "will update to the radio mode of the current region
    automatically". Available powers vary by region [S64].
  - Auto channel mode picks between 5.170–5.250 GHz and 5.725–5.850 GHz [S64].
  - Oscar Liang's O4 Lite and Avata 2 guides link an unofficial "ham_cfg" file that switches DJI goggles
    from CE to FCC power, "only... if it's legal where you fly" [S53][S54]. **Do not apply it on day one.**
    Its legality in India is for india-wireless-wpc.
  - Oscar also warns that DJI's 2.4 GHz video option interferes with 2.4 GHz radio links such as ELRS
    [S54].
- **Walksnail and HDZero.** Power and channel are set in the goggles' and VTX menus [S55][S56]. Apply the
  WPC table.

### 3.10 The per-path day-one checklists

**Path A1: BNF whoop + ELRS radio + analog goggles (P1)**

0. **Check that you have a device that works** (section 3.2): a computer or Android phone, a USB data
   cable, and the 5-minute device test.
1. **Charge** the radio (some take 18650 cells, sold separately [S63]), the goggles and the flight
   packs. See charging-and-lipo-safety-india.
2. **Inspect and remove the props.** Whoop props press-fit; use the removal tool. Oscar Liang's checks
   for a new build or a newly bought BNF also apply: screws present, wiring undamaged, the VTX antenna
   fitted before power is applied, and a smoke stopper for the first battery plug-in [S52].
3. **Record versions** (table in section 3.3):
   - radio: EdgeTX and ELRS;
   - quad (USB only, no battery): Betaflight version and target, receiver type (SPI or UART) and ELRS
     version.
4. **Back up:** Betaflight `diff all` or "Save backup", a Ports screenshot, and the EdgeTX SD card
   (section 3.4).
5. **Decide what to update** (decision table, section 3.4). Usually leave the quad alone and match the
   radio's ELRS major version to the quad.
6. **Create one EdgeTX model for this quad** and install the right ELRS Lua (section 3.11).
7. **Bind** (section 3.5). Confirm "C" in the Lua, and sticks moving in Betaflight's Receiver tab.
8. **Step R:** apply the india-wireless-wpc settings for the ELRS domain and power, and the VTX channel
   and power (section 3.9).
9. **Minimum Betaflight configuration** (section 3.6): modes, failsafe check, OSD, beeper, battery
   warnings, motor order and direction.
10. **Props-off tests:** clear all arming flags (section 3.7), the failsafe test (section 3.8) and the
    angle-mode tilt test [S5]. ELRS bench test: radio at lowest power, 1 m away, should read about
    −25 to −40 dBm [S25].
11. **Goggles.** Power on and auto-search to the quad's channel. For example, holding the VR04's 5D button for
    2–3 s selects the best available frequency [S60]. Check the OSD shows voltage, link quality and warnings.
    Insert a DVR card.
12. **Radio telemetry:** discover sensors, set alarms and a timer (section 3.11).
13. **Back up again.** This is your "known good" state.
14. **Props on** (correct orientation for each motor's direction). Then the first-hover protocol
    (section 3.12).

**Path A2: digital-video variants (P2).** Do Path A1 with these changes:

- **DJI O4 air unit or O4 whoop:**
  1. Activate with DJI Assistant 2 on a computer while the quad runs on its battery. Until then it is
     limited to ≤20 mW and the goggles menus are locked [S64][S53].
  2. Update the goggles and air unit to the latest firmware before linking [S64].
  3. Link: press the air unit's link button (LED blinks red), then the goggles' link button. Solid green
     means linked [S64].
  4. Set "VTX (MSP + Displayport)" or the DJI OSD preset in Betaflight [S53][S64].
  5. If you use your own ELRS receiver instead of a DJI controller, remove the air unit's SBUS wire
     [S53].
  6. Keep bench sessions short. The air unit sits in a low-power mode on the ground and can overheat
     without airflow [S64].
- **Walksnail:** press the link button on the VTX, then on the goggles. Solid green means paired [S55].
  Keep goggles and VTX on the same firmware [S55].
- **HDZero:** there is no binding. Set the goggles to the VTX's channel; the receiver scans channels at
  power-up [S56].

**Path B: RTF kit**

0. **Check that you have a device that works.**
   - Betaflight-based kits (e.g., EMAX Tinyhawk III Plus: STM32F411 board, built-in SPI ELRS, E8 ELRS
     radio [S62]) need the section 3.2 kit for any setting change.
   - Kits with their own firmware (e.g., BetaFPV Aquila20, "powered by the self-developed flight
     controller" [S60]) need only the manual. Its kit radio, the LiteRadio 4 SE, is ELRS [S60].
1. **Charge everything.** Read the kit's **switch map**. On the Aquila20 [S60]:
   - SA = arm, and also the emergency motor stop;
   - SB = N, S or M mode;
   - SC = speed limit;
   - SD = next VTX channel;
   - SE and SF = turtle.
2. **Check it came pre-bound.** Radio on first, then the quad. Learn the status lights [S60]:
   - Aquila20 solid blue = connected;
   - green fast flash = bind mode;
   - brown slow flash = signal lost;
   - white fast flash = throttle was not at the bottom when arming.
   - If it is not bound, follow the manual's bind-button steps [S60].
3. **Do not update the kit radio to ELRS 4.** BetaFPV's configurator offers ELRS 2 or 3 only for its kit
   radios [S61]. A Betaflight kit's built-in receiver speaks ELRS 3 on Betaflight 4.4 to 2026.6 unless
   specially built [S20][S2].
4. **Step R:** check the factory VTX channels and power against the WPC table [S60][S62].
5. **Start in the most assisted mode.**
   - Aquila20 "N" mode holds altitude with a barometer [S60].
   - Tinyhawk III Plus has a "self-level beginner mode", then semi-self-level, then manual [S62].
6. **Level calibration if it drifts.** On the Aquila20: OSD menu, CONFIG, CALI, on a flat surface
   [S60]. On Betaflight kits, recalibrate the accelerometer (section 3.6).
7. **Props-off failsafe test** (section 3.8).
8. **Preflight**, per the manual: everything charged and bound, props secure, an open area, and at least
   1 m between pilot and quad. Use an observer when wearing goggles, and stay seated [S60].
9. **First hover** (section 3.12).

*Note:* Oscar Liang's opinion (Tier B) is that "most RTF... kits suck" and that a self-assembled bundle is
better value [S58]. Path choice belongs to starter-paths-and-roadmap.

**Path C: DJI goggle drone (P4), e.g., Neo 2 with Goggles N3 and RC Motion 3, or Avata 2**

0. **Check that you have a device that works.** You need:
   - a phone meeting DJI Fly's requirements (iOS 13+ or Android 9+) [S66];
   - internet access and a DJI account;
   - a USB-C data cable from goggles to phone;
   - for an O4 air unit, a computer with DJI Assistant 2 [S64].
1. **Charge every device and battery** (≥20% is the minimum for updates [S65]; full is better).
2. **Activate.**
   - Neo 2 Motion Fly More Combo: power on aircraft, goggles and motion controller; connect the goggles to
     the phone; run DJI Fly and follow the prompts [S65].
   - Avata 2: activate the goggles through DJI Fly (or DJI Assistant 2); Oscar Liang reports the drone and
     remote "don't require separate activation" [S54].
3. **Update all devices together** at home [S65]:
   - Internet is needed and it takes about 10 minutes. Do not unplug.
   - Battery firmware is included, so update every battery.
   - Restart all devices afterwards, and re-check RTH altitude and maximum distance, which an update can
     reset [S54].
4. **Linking.** Combo devices come pre-linked [S65][S54]. To re-link:
   - the remote: DJI Fly → Control → "Re-pair to Aircraft", then hold the aircraft's power button for
     more than four seconds [S65];
   - the Avata 2's devices: hold each device's power button about 5 s [S54].
5. **Step R:** the region mode is set automatically [S64]. Check transmission power and channel against
   the WPC table. **No "FCC unlock" hacks** [S54].
6. **Safety settings:** maximum altitude, maximum distance and RTH altitude "according to local laws"
   [S65]. Keep the Avata 2's default Beginner mode on (slow, flight-mode switching locked) [S54].
7. **Learn the stop controls** before take-off. On the Neo 2 with RC Motion 3: press the lock button
   twice to start the motors, hold it to take off to about 1.2 m, and hold it again to land [S65]. The
   FPV Remote Controller 3 has a flight-pause/RTH button [S54].
8. **First flight outdoors**, in an open area with a strong GNSS signal (wait for the home-point voice
   prompt), not indoors, where the aircraft may drift in ATTI mode [S65]. Use the goggle view with a
   spotter (section 3.12).
9. **Leave Manual mode** (FPV Remote Controller 3 only) for later; see goggle-drones-and-dji-route.

### 3.11 What is the minimum EdgeTX setup on day one?

1. **Check the version** (SYS → Version) [S26]. ELRS needs EdgeTX 2.4.0+ [S26]. The new ELRS Lua needs
   2.12.1+ [S30]. Current releases are 2.12.5 and 2.11.8 [S32]. Back up the SD card before any update
   [S33].
2. **One model per quad.**
   - Create a model, name it after the quad, choose "Multirotor" if a wizard is offered, and keep channel
     order AETR [S46].
   - Set Internal RF to CRSF; set External RF to Off unless you use an external module [S26][S46].
   - Give the model a **unique receiver number** [S37].
   - Why per quad: ExpressLRS stores packet rate, telemetry ratio, switch mode, maximum power and Model
     Match **per receiver number**. With Model Match on, a model "only connects to a specific receiver",
     which prevents "accidental control of the wrong aircraft" [S27].
   - *Disagreement:* Oscar Liang keeps one model per radio *link* for many quads and calls it a personal
     choice [S46]. For a beginner with one or two quads we recommend one per quad.
3. **Arm switch and other switches** [S25][S46]:
   - **channel 5:** a **two-position** arm switch;
   - channel 6: a three-position mode switch (Angle, Horizon, Acro);
   - channel 7: beeper;
   - channel 8: turtle.
   - ELRS 4's "Arm using: Switch" frees channel 5, but ExpressLRS still encourages the classic channel-5
     arm for Betaflight users [S26][S22].
4. **Pre-start checks.** Turn on the throttle-position check and set switch warnings so the radio
   complains if the arm switch is not in the disarmed position when the model loads [S36]. Turn the ADC
   filter off for quads with a flight controller [S26][S46].
5. **Telemetry alerts.**
   - Enable telemetry in Betaflight. On the radio choose "Discover new": sensors should update constantly
     [S46][S34].
   - Set the receiver-signal alarm (its label depends on the protocol, e.g., "Rqly"). EdgeTX's generic
     suggestion is Low 45 and Critical 42 [S34]. The ELRS docs suggest an OSD link-quality alarm of 60 "to start" [S25]. The
     radio-control-link-and-transmitters dossier owns the final thresholds (its in-review proposal is
     70/50 for ELRS); apply what it finalises.
   - **Battery call-out.**
     1. In the Betaflight CLI: `set report_cell_voltage = on`, so RxBt reports per-cell voltage [S48].
     2. Logical switch: `a<x`, RxBt below 3.5 V, 3 s delay.
     3. Special function: "Play Value" RxBt, repeating every 10 s [S48][S35].
   - Optional: a timer started by the arm switch [S46].
6. **Lua script.** Install the ExpressLRS Lua suite (v1.x; EdgeTX 2.12.1+ and ELRS 3.5.4+) or, on older
   radios, the legacy elrs.lua [S30][S31]:
   1. Delete old elrs*.lua files from SCRIPTS/TOOLS.
   2. Extract the zip to the SD card's root.
   3. Use it to read versions, check the "C", bind, and set power [S30][S20].
   4. The Betaflight Lua is optional on day one and needs telemetry [S25].
7. **Backups.** After setup, copy the SD card (MODELS and RADIO at least) to your computer [S47].

### 3.12 Should the first hover be line-of-sight indoors, or straight into goggles?

**Evidence:**

- Oscar Liang: "Before jumping straight into flying FPV, it's best to have some experience with flying
  LOS". It lets you land if video fails. Stand behind the quad with both of you facing forward, and lift
  off "almost instantly to around 1 meter" to escape ground effect [S50]. This is a 2020 article; learning
  advice like this is semi-stable.
- Betaflight's guide ends with "a quick hover test" [S5].
- Its failsafe field test hovers "only a meter or so above ground" over something soft [S10].
- BetaFPV's kit manual: keep the quad in visual line of sight when not wearing goggles. With goggles,
  have an observer and stay seated [S60].
- Legal context: see india-fpv-goggles-vlos-legality. Its in-review conclusion is that goggle flying of
  a nano-class drone is not prohibited and that a spotter is the wise default.
- *Limitation:* this session's search budget ran out (section 10). No published expert argument
  *against* an LOS shake-down hover was found, and community opinion was not sampled.

**Recommendation** (synthesis): split day one into two different hovers.

1. **A shake-down hover, watching the drone directly.** Its job is to *verify the aircraft*, not to learn
   FPV.
   - In ANGLE mode, after every props-off check has passed.
   - A whoop indoors in the largest clear room, with fans off and pets out. A larger quad goes to an
     open field away from people.
   - Stand behind the quad, nose pointing away from you.
   - Arm, lift smoothly to about 1 m, hold 20–30 s, make small corrections, ease down without chopping
     the throttle [S50], then disarm.
   - The arm switch is your emergency stop. The Aquila20 manual makes the same point about its SA switch
     [S60].
   - Then check props and look for any motor much hotter than the others; troubleshooting belongs to
     troubleshooting-and-tuning-basics.
   - If it flips on take-off, stop. The usual causes are props, motor direction, motor order or board
     alignment [S12][S3].
2. **The first goggles hover.** Same mode and place, seated, with a spotter beside you. Hover and land,
   then gentle forward and back.
   - Land when the OSD battery warning appears (3.5 V per cell by default [S15]).
   - Landing-voltage policy belongs to batteries-energy-flight-time.

**DJI route:** the hover is designed to be flown through the goggles. Motion-controller take-off climbs
to about 1.2 m and hovers. Do it outdoors, rear of the drone towards you, after checking for warnings and
strong GNSS, with a spotter [S65].

## 4. Data tables

### 4.1 Version snapshot (15 Nov 2026)

| Software | Current release | Date | Day-one relevance | Source |
|---|---|---|---|---|
| Betaflight firmware | 2026.6.2 | 2026-09-16 | Day-one reference version; most new quads ship older | [S1] |
| Betaflight firmware | 2026.6.1 | 2026-08-02 | First 2026.6 stable; SPI ELRS 4 (opt-in), new gyro drivers | [S1] |
| Betaflight App | 2026.6.2 | 2026-09-16 | Web app; tracks firmware version | [S19] |
| ExpressLRS | 4.1.0 | 2026-07-17 | Latest; 4.x does not link with 3.x | [S24] |
| ExpressLRS | 4.0.1 | 2026-05-12 | Mandatory over 4.0.0 (failsafe fixes) | [S23] |
| ExpressLRS | 3.6.4 | 2026-06-08 | Latest 3.x; what most whoops and kit radios speak | [S24] |
| ExpressLRS Configurator | 1.8.5 | 2026-11-14 | Desktop flasher; offers new or legacy Lua | [S31] |
| ExpressLRS Lua suite | v1.x | Oct–Nov 2026 | Needs EdgeTX 2.12.1+, ELRS 3.5.4+ | [S30] |
| EdgeTX | 2.12.5 / 2.11.8 | 2026-10-17 / 2026-10-10 | Radio operating system | [S32] |
| DJI Fly | 1.21.18 | live 2026-11-15 | Activation and updates for DJI drones | [S66] |

### 4.2 What must match for a link to work

| Link | Must match | If not |
|---|---|---|
| ELRS radio module ↔ receiver | Major version; binding phrase or bind; regulatory domain and options; packet-rate family (SPI: no D or full-res modes) | No "C"; RXLOSS [S20][S21][S28] |
| Radio model ↔ receiver (Model Match on) | Receiver number = Model Match number | Connects but sends nothing to the flight controller [S27] |
| Betaflight ↔ receiver | Ports (UART), provider (CRSF or SPI EXPRESSLRS) | RXLOSS [S5][S12] |
| DJI goggles ↔ air unit or aircraft ↔ controller | Latest firmware on all; linked; activated | No link; ≤20 mW; locked menus [S64] |
| Walksnail goggles ↔ VTX | Firmware version | Warning at each power-up [S55] |
| Backup file ↔ flight controller | Same Betaflight version | Rejected or incorrect settings [S44][S2] |

### 4.3 ELRS binding methods

| Method | Works on | Requirement | Note | Source |
|---|---|---|---|---|
| Binding phrase (flash or Wi-Fi page) | UART receivers, radio modules | Phrase set on both; Wi-Fi page on 3.0+ | Auto-connect at power-up; not a password | [S20][S39] |
| Binding phrase from radio (Bind Phrase Manager) | Devices on ELRS 4.1+ | New Lua suite | New Nov 2026 | [S30][S24] |
| 3× power cycle → Lua [Bind] | Receivers | Phrase not baked in (or receiver on 3.4.0+) | LED double-blink = bind mode | [S20] |
| Receiver button ~1.5–2 s | Receivers on 3.4.1+ | Button or boot pad reachable | 7 s = Wi-Fi; 15 s = reset | [S20][S39] |
| Betaflight "Bind Receiver" or `bind_rx` | CRSF (UART) or SPI receivers | Betaflight 4.5.0+ | Receiver first, then radio | [S20][S21][S16] |
| `set expresslrs_uid = 0`, save, reboot | SPI receivers | Betaflight CLI | Puts SPI receiver in bind mode | [S21] |
| Phrase typed into Betaflight Receiver tab | SPI receivers | Betaflight 4.4 + Configurator 10.9+ | Converted to UID bytes | [S21] |

### 4.4 Arming-disable flags in Betaflight 2026.6.2

The beep code equals the bit position plus one. Names are from the 2026.6.2 source [S8]; meanings and
fixes are from the docs [S7] and, for flags 26–29, from the source [S9].

| Code | Flag (2026.6.2 name) | Meaning | Fix |
|---|---|---|---|
| 1 | NOGYRO | Gyro not detected | Hardware fault or wrong target flashed |
| 2 | FAILSAFE | Failsafe active | Fix the cause |
| 3 | RXLOSS | No valid receiver signal | Bind, wiring, protocol, version match |
| 4 | NOT_DISARMED | Link recovered while arm switch on | Arm switch off, then on |
| 5 | BOXFAILSAFE | Failsafe switch on | Switch it off |
| 6 | RUNAWAY | Runaway-takeoff prevention fired | Disarm; check props and motor direction |
| 7 | CRASH | Crash recovery fired | Disarm |
| 8 | THROTTLE | Throttle above `min_check` (1050) | Throttle down; fix radio end point |
| 9 | ANGLE | Tilted beyond `small_angle` (25°) | Level the quad |
| 10 | BOOTGRACE | Within power-on grace (5 s) | Wait |
| 11 | NOPREARM | Prearm not toggled | Toggle prearm switch |
| 12 | LOAD | CPU load too high | Disable features; lower DShot or loop rate |
| 13 | CALIB | Sensors calibrating | Keep still; wait |
| 14 | CLI | CLI active | Exit CLI |
| 15 | CMS | OSD or Lua menu open | Exit menu |
| 16 | BST | Black Sheep Telemetry device blocking | See that device's manual |
| 17 | MSP | App connected | Press Disconnect, or power-cycle |
| 18 | PARALYZE | Paralyze mode | Power-cycle |
| 19 | GPS | GPS rescue set but too few satellites | Wait or reconfigure |
| 20 | RESCUE_SW | GPS rescue switch on | Switch it off |
| 21 | DSHOT_TELEM | Bidirectional DShot on, no RPM telemetry | Proper ESC firmware, or turn bidirectional off |
| 22 | REBOOT_REQD | Reboot required | Reboot |
| 23 | DSHOT_BBANG | Bitbang DShot not working | Timer conflict; change features |
| 24 | NO_ACC_CAL | Accelerometer needs calibration | Calibrate (Sensors tab, App 2026.6.1+) |
| 25 | MOTOR_PROTO | No motor protocol selected | Pick DShot300 or DShot600 |
| 26 | FLIP_SWITCH (2025.12+) | Crash-flip ended while armed, auto-rearm off | Disarm, then re-arm |
| 27 | ALT_HOLD_SW (2025.12+) | Altitude-hold switch on | Switch off to arm |
| 28 | POS_HOLD_SW (2025.12+) | Position-hold switch on | Switch off to arm |
| 29 | AUTOPILOT_SW (2026.6+) | Autopilot switch on (simulation-only feature) | Switch off; do not use |
| 30 | ARM_SWITCH | Arm switch in unsafe position | Toggle arm switch off, then on |

Version shift: in Betaflight 4.5, ARMSWITCH was 26; in 2025.12, ARM_SWITCH was 29 [S8].

### 4.5 Minimum device per path (day one only; the full matrix belongs to flight-controllers-and-firmware)

| Task | Works on | Does not work, or awkward | Source |
|---|---|---|---|
| Betaflight configure and flash | Windows, macOS, Linux with Chrome or Edge (Firefox 151+ since 2026.6); Android native app | iPhone (beta via Betaflight Bridge over TCP only); Brave unreliable | [S4][S2] |
| ELRS flashing | ExpressLRS Configurator on Windows 8/10/11, macOS, Linux; Wi-Fi web page from any phone or laptop | No mobile configurator | [S31][S39] |
| EdgeTX backup | Any computer (USB storage) | — | [S47][S33] |
| EdgeTX Buddy | Chromium browser + STM32 drivers | Non-Chromium browsers | [S33] |
| DJI activation and updates (aircraft, goggles) | DJI Fly on phones (iOS 13+, Android 9+) with internet | DJI offers the download for phones only | [S66][S65] |
| DJI O4 air unit activation | DJI Assistant 2 on a computer, unit on battery power | DJI Fly (per Oscar Liang) | [S64][S53] |

### 4.6 Where 4.x-era tutorials differ from Betaflight 2026.6.x

| Topic | Older tutorials say | 2026.6.x reality | Source |
|---|---|---|---|
| Software | Download "Betaflight Configurator 10.x" | Web app at app.betaflight.com, version = firmware version; desktop and Android builds at downloads.betaflight.com | [S4][S2] |
| Version names | 4.3, 4.4, 4.5 | Calendar versions YYYY.M.PATCH (2025.12, 2026.6), about every 6 months | [S3] |
| Browser | Chrome only | Chromium or Firefox 151+ | [S2] |
| Accelerometer calibration | Setup tab | Sensors tab (App 2026.6.1+) | [S13] |
| Board or gyro alignment | Gyro alignment option exists | Removed in 2025.12; check board alignment after updating | [S3] |
| Backups | CLI `diff all` only | Also Presets "Save backup", Backups tab with Restore, backup-on-flash, optional cloud backups | [S2][S44] |
| Flasher | Four sub-tabs | Two sub-tabs (Board & Build; Flash) with board qualification status | [S2] |
| Arming flags | BADRX, RPMFILTER, ARMSWITCH = 26 | NOT_DISARMED, DSHOT_TELEM, ARM_SWITCH = 30; new FLIP_SWITCH, ALT_HOLD_SW, POS_HOLD_SW, AUTOPILOT_SW | [S8][S10] |
| Turtle mode | Stick-driven reverse thrust | 2025.12 crash-flip rework, new settings off by default; `crashflip_auto_rearm` | [S3][S49] |
| ELRS on SPI whoops | "SPI = ELRS 3" (4.4/4.5) | Still ELRS 3 by default; ELRS 4 only with ELRSV4 build flag | [S2][S18] |
| Failsafe guard time | 1.0 s (4.4 tutorials) | 1.5 s (unchanged since 4.5) | [S10][S11] |
| Ports | Several Serial RX UARTs could be ticked | Only one Serial RX allowed | [S2] |
| Receiver tab during failsafe | Bars just jump | Banner and tinted bars say "failsafe" | [S2] |
| GPS rescue tuning | `gps_rescue_velocity_p` etc. | Removed; old diffs with such lines are rejected | [S2] |
| Digital OSD | CLI commands (4.3 and older) | "VTX (MSP + Displayport)" in Ports (4.4+) | [S12][S5] |

### 4.7 Day-one EdgeTX settings

| Setting | Value | Why | Source |
|---|---|---|---|
| Models | One per quad, unique receiver number | Per-model ELRS settings; optional Model Match | [S27][S37] |
| Internal RF | CRSF (External Off) | ELRS uses CRSF | [S26][S46] |
| Baud rate | 400K for ≤250 Hz; 921K for ≤500 Hz | Module ↔ radio speed | [S26] |
| Channel 5 | Two-position arm switch | ELRS sends AUX1 every packet | [S25] |
| Pre-start checks | Throttle check + arm-switch warning | No live-arm surprises | [S36] |
| ADC filter | Off (quads with flight controller) | Lower latency | [S26][S46] |
| Telemetry | Discover new sensors | Alarms and call-outs | [S34] |
| RQly alarms | Per radio-link dossier (EdgeTX generic 45/42) | Turn-back warning | [S34] |
| Battery alert | RxBt < 3.5 V/cell, 3 s delay → Play Value, repeat 10 s | Land on time | [S48][S35] |
| Lua | ExpressLRS suite (2.12.1+) or legacy | Versions, bind, power | [S30] |
| Backup | Copy SD card (MODELS, RADIO) | Recovery | [S47] |

### 4.8 Which mode to use for the first hover (day-one choice only; flight-modes-across-ecosystems owns the full comparison)

| Path / product | Modes the maker or docs list | Day-one choice | Source |
|---|---|---|---|
| Betaflight quads (Paths A, P3, P5) | Acro by default when no mode is on; ANGLE (self-level), HORIZON; ALTHOLD and POS HOLD exist but block arming if on | ANGLE for both first hovers | [S5][S14][S9] |
| BetaFPV Aquila20 kit | N (altitude hold, barometer), S and M (no assists) | N | [S60] |
| EMAX Tinyhawk III Plus kit | Self-level beginner, semi-self-level, full manual (acro) | Self-level beginner | [S62] |
| DJI Neo 2 | RC Motion 3: Normal and Sport; FPV Remote Controller 3: Normal, Sport, Manual; RC-N3: Normal, Sport, Cine; no mode switching with palm or phone control | Normal | [S65] |
| DJI Avata 2 | Beginner mode on by default (slow; mode switching locked); Normal, Sport; Manual with Remote Controller 3 | Leave Beginner mode on | [S54] |

## 5. India-specific notes

- **Plan for old firmware in Indian stock.**
  - Brand-new 2026 products leave the factory on older lines: Air65 II with Betaflight 4.5.3 and ELRS
    3.5.6 [S57]; GX10 with ELRS 3.6.3 [S63].
  - Stock that sat in an Indian warehouse may be older still. A Betaflight 4.3.x SPI whoop speaks only
    ELRS 2.x [S20][S21].
  - Indian listings rarely say which version is inside; Zbotic's Air75 II page lists only "Onboard Serial
    ELRS 2.4G" [S67].
  - So the first step after charging is to **record versions** (section 3.3), not to update.
- **Legal radio settings come before the first powered-up flight.** Step R in every path takes the
  india-wireless-wpc table. On day one, treat "FCC unlock" files and VTX unlocking as legal questions, not
  set-up tips [S53][S54][S5].
- **If you own only a phone.** Android can configure Betaflight over USB with the native app; an iPhone
  cannot (USB) [S4][S2]. ELRS flashing and DJI air-unit activation need a
  computer [S31][S64]. *India-relevant inference:* arrange a laptop for day one if you do not own one.
  Managed work laptops are covered in flight-controllers-and-firmware.
- **The DJI route needs internet and a DJI account at activation** [S65][S64]. Whether the route is
  lawfully available in India is covered in goggle-drones-and-dji-route; do not assume it.
- **Heat.**
  - DJI O4 air units drop into a low-power mode on the ground and can overheat when idling without airflow
    [S64]. In an Indian summer, keep bench sessions short and use a fan.
  - The ELRS bench test itself suggests a fan or pit mode for the VTX [S25].
  - The Aquila20's battery is rated for use at 0–40 °C [S60].
  - Field heat limits belong to flying-environment-india.
- **Indoors first suits Indian conditions for whoops**, given monsoon rain, summer heat and dust. Indoor
  hazards and permission from housing societies (RWAs) are covered in skill-ladder-and-practice-plan.
- **Spotter.** The kit manual's "observer" advice [S60] matches the VLOS dossier's "spotter as the wise
  default" for nano-class goggle flying.

## 6. Misconceptions & beginner pitfalls

1. **Myth: "Always update to the latest firmware first."** Reality:
   - Betaflight: "Resist the urge to flash... Connect and inspect first" [S6].
   - A whoop maker forbids official Betaflight on its current model [S59].
   - Updates change or remove settings [S3][S2], and ELRS 4 wipes Wi-Fi options [S22].
   - Update only to make both ends match or to fix a known bug [S23].
2. **Myth: "Failsafe works out of the box."** Reality: Betaflight demands that you confirm it [S10].
   Receiver-based "hold" failsafes hide link loss from the flight controller [S10]. ELRS 4.0.0 shipped a
   no-pulse failsafe bug on ESP32-C3 receivers [S23]. Test with props off (section 3.8).
3. **Myth: "Any ELRS radio binds to any ELRS receiver."** Reality: the major version, phrase, domain and
   (for SPI) packet-rate family must match [S20][S21][S28]. 4.x and 3.x never connect [S22].
4. **Myth: "My quad won't arm, so it is broken."** Reality: it is almost always a safety block. Read the
   flag in the OSD or with `status` (section 3.7) [S7][S38].
5. **Myth: "The arm-switch beep code is 26."** Reality: it is 30 on 2026.6 and 29 on 2025.12; the
   official table is out of date [S8][S7].
6. **Myth: "Unplugging USB clears the MSP block."** Reality: press Disconnect or reboot [S7][S17].
7. **Myth: "Motors revving on the bench mean a fault."** Reality: with props off, the PID controller
   winds up because the craft cannot move [S12]. Disarm.
8. **Myth: "A 'Telemetry Lost' call-out means failsafe."** Reality: it means a few downlink packets were
   missed; ELRS 4.1 added a grace period [S24].
9. **Myth: "The binding phrase protects my drone like a password."** Reality: it only prevents
   collisions [S20].
10. **Myth: "An old diff or 4.x tutorial will set up a 2026.6 quad."** Reality: tabs moved, names changed
    and some settings are rejected [S13][S2][S8].
11. **Myth: "A DJI drone flies straight out of the box."** Reality: activation, internet, firmware
    updates and linking come first. Unactivated O4 units are capped at ≤20 mW [S64][S65].
12. **Pitfall: testing failsafe with throttle at zero.** The "just disarm" path hides your real Stage 2
    behaviour [S10].
13. **Pitfall: flying in the goggles before an eyes-on shake-down hover.** You cannot see the
    surroundings in goggles [S60]. Verify the aircraft first (section 3.12).

## 7. Uncertainty, disagreements, fast-changing items

- **Update policy.** ExpressLRS docs recommend staying on the latest firmware [S29]; Oscar Liang and
  Betaflight's installation page advise against reflexive updates [S40][S6]. Our rule (match both ends;
  fix known bugs; otherwise later) is a synthesis for reviewers to challenge.
- **One model per quad versus per link.** ELRS Model Match favours per quad [S27]; Oscar Liang uses per
  link [S46].
- **LOS before goggles.** Supported by one Tier B article from 2020 [S50] and by manufacturers' VLOS and
  observer advice [S60]. No counter-source was opened in this session.
- **Arming-flag numbering** comes from source code [S8][S9]. The docs table and popular guides still show
  4.5 numbering [S7][S38]. Expect the docs to change.
- **Betaflight's next release** is due on its 6-month calendar cadence (2025.12 notes [S3]). It may add
  flags, move tabs or change ELRS SPI defaults again.
- **ELRS 4 on SPI** is opt-in and new (Betaflight 2026.6.1, 2 Aug 2026). The ExpressLRS SPI and binding
  pages do not cover it yet [S2][S21][S20].
- **The ExpressLRS Lua suite** is brand new (v1.x, Oct–Nov 2026); few tutorials exist yet [S30].
- **BetaFPV's Air65 II "do not flash" note** versus Betaflight 2026.6.1's new gyro drivers: unresolved
  [S59][S1].
- **The App 2026.6 lower firmware bound** (4.3) is from one Tier B source; the official page states the
  range only for App 2025.12.1 [S41][S4].
- **Doc-internal inconsistency on failsafe timing.** The Betaflight failsafe page describes a 100 ms
  detection followed by a further 300 ms hold in one place, and 300 ms from the last packet in another.
  The Drop-mode example (300 ms + 1,200 ms = 1.5 s) is used here [S10].

## 8. Teaching hooks

- **Analogy: "two keys in two locks."** A link works only when both ends hold the same key: the same major
  version, phrase and domain. Updating one end changes its key.
- **Analogy: "pre-flight seatbelts."** Arming flags are the seatbelt chimes of a car. The quad tells you
  exactly which belt is unbuckled.
- **Widget 1: version-match checker.**
  - Inputs: radio ELRS major (2, 3 or 4); receiver type (UART or SPI); for UART the receiver major; for
    SPI the Betaflight version (≤4.3.x → 2; 4.4–2026.6 default → 3; 2026.6 + ELRSV4 → 4); radio packet
    mode (SPI: D or full-res modes unsupported).
  - Output: "Will bind / will not bind, and why", plus the least-risk fix.
  - Rules: [S20][S21][S2].
- **Widget 2: arming-beep decoder.**
  - Inputs: firmware family (4.5, 2025.12 or 2026.6); number of long and short beeps.
  - Formula: code = 5 × long + short.
  - Output: flag name, meaning and fix from table 4.4, version-mapped [S7][S8].
  - Shows learners that the same beeps mean different things on 4.5 and 2026.6 (26 versus 30).
- **Widget 3: failsafe timeline.**
  - A slider from 0 to 3 s after link loss shows hold → Stage 1 → Drop. Toggles: "throttle low for
    10 s" (just disarm) and "booted less than 5 s ago" (no Stage 2) [S10][S11].
  - Animate the motors and the OSD text (RXLOSS, FAILSAFE, NOT_DISARMED).
- **Widget 4: day-one checklist with branching.** Path A1, A2 (DJI, Walksnail, HDZero), B or C. Step 0
  device test and Step R legal settings are mandatory, can't-skip cards. The Step R card pulls values
  from the india-wireless-wpc table. Progress is saved in the browser.
- **Widget 5: channel-legality checker** (after india-wireless-wpc is final). Pick a band and channel:
  show the frequency (e.g., Raceband R1 5,658 to R8 5,917 MHz [S5]; Aquila Band B 5,733–5,866 MHz
  [S60]) against India's licence-free ranges from the WPC table.
- **Diagram: "Who talks to whom".** Radio ↔ receiver (ELRS), flight controller ↔ ESC (DShot), VTX ↔
  goggles (analog or digital), computer ↔ flight controller (USB or MSP), and where each version lives.
- **Demo video idea:** props-off failsafe test with the OSD visible: arm, raise throttle, switch the TX
  module off, motors stop at about 1.5 s, NOT_DISARMED after recovery.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Setup Guide — Betaflight | https://betaflight.com/docs/wiki/getting-started/setup-guide | docs | current (cites App 2026.6.1) | beginner–intermediate | EXCELLENT | Official order of operations, OSD minimum, final props-off tests | Terse; assumes RC basics; no ELRS 4/SPI caveat; no India settings |
| R2 | Failsafe — Betaflight | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | current (4.5 defaults, unchanged in 2026.6) | intermediate–deep | EXCELLENT | Stage timeline; exact bench-test recipes | Long; some internal inconsistency on timing |
| R3 | Arming Sequence & Safety — Betaflight | https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety | docs | current page, 4.x table | intermediate | GOOD (meanings) / OUTDATED (numbering) | What each flag means; beep formula | Missing 2025.12 and 2026.6 flags; arm-switch code shown as 26 |
| R4 | How to Setup Betaflight… Beginners Masterclass — Oscar Liang | https://oscarliang.com/betaflight-firmware-setup/ | article | 2025-11 (for 2025.12) | beginner | GOOD | Friendly tab-by-tab walkthrough with screenshots | Calibration now in Sensors tab; "no Firefox" now wrong; affiliate links |
| R5 | Why Your Betaflight Drone Won't Arm — Oscar Liang | https://oscarliang.com/quad-arming-issue-fix/ | article | 2026-07 | beginner | GOOD | Common real-world causes | Flag table stops at 4.5 numbering |
| R6 | Failsafe explained and setup — Oscar Liang | https://oscarliang.com/setup-failsafe/ | article | 2025-06 | beginner | GOOD | Simple props-off radio-off test; when radio-side failsafe matters | Omits the 10 s "just disarm" trap and the TX-module method |
| R7 | Before First Flight — ExpressLRS | https://www.expresslrs.org/quick-start/pre-1stflight/ | docs | 2026-04 | intermediate | EXCELLENT | AUX1 arming rule, OSD alarms, bench signal test, link presets | Some legacy DJI V1/V2 notes |
| R8 | Binding ExpressLRS — ExpressLRS | https://www.expresslrs.org/quick-start/binding/ | docs | last updated 2024-10 | beginner | GOOD (methods) | All binding methods; "C" check; Model Mismatch | Silent on 4.x and on Betaflight's ELRSV4 flag |
| R9 | SPI Receivers — ExpressLRS | https://www.expresslrs.org/hardware/spi-receivers/ | docs | 2026-10 | intermediate | GOOD | Whoop-receiver binding and backup | Silent on ELRS 4 / ELRSV4 |
| R10 | How to Bind ExpressLRS Receivers — Oscar Liang | https://oscarliang.com/bind-expresslrs-receivers/ | article | 2023-07 (edit 2024-02) | beginner | GOOD (methods) / OUTDATED (versions) | Clear step-by-step for six methods | Mentions V2/V3 only |
| R11 | ExpressLRS 4.0 Released — Oscar Liang | https://oscarliang.com/expresslrs-4/ | article | 2026-02 | beginner–intermediate | GOOD | Why both ends must move together; hardware.json backup | "SPI not yet" superseded by Betaflight 2026.6 opt-in |
| R12 | Meet the New ExpressLRS Lua Scripts — ExpressLRS | https://www.expresslrs.org/blog/2026/11/08/meet-the-new-expresslrs-lua-scripts/ | blog | 2026-11 | beginner | EXCELLENT | Which Lua to install and how; compatibility table | Brand new; few third-party guides yet |
| R13 | How to Create New Model Profiles on EdgeTX — Oscar Liang | https://oscarliang.com/create-new-model-profile-edgetx/ | article | 2026-04 | beginner | EXCELLENT | Model, switches, CRSF, telemetry discovery, ADC filter, end points | Prefers one model per link (we advise per quad) |
| R14 | Battery Voltage Callouts on EdgeTX — Oscar Liang | https://oscarliang.com/edgetx-voltage-callout/ | article | 2026-01 | beginner | EXCELLENT | Exactly the day-one battery alert | None significant |
| R15 | Backup and Restore Models and Radio Settings on EdgeTX — Oscar Liang | https://oscarliang.com/backup-restore-models-radio-settings-edgetx/ | article | 2023-11 | beginner | GOOD | SD-card backup (still valid since EdgeTX 2.5) | Older; no 2.12 specifics |
| R16 | EdgeTX User Manual (v2.12) — EdgeTX | https://manual.edgetx.org | docs | 2026 | beginner–intermediate | GOOD | Reference for telemetry, pre-start checks, RF settings | Not FPV-specific; no worked FPV example |
| R17 | DJI Neo 2 User Manual v1.2 — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | manual (PDF) | 2025-12 | beginner | GOOD | Activation, update, linking, motion-control first take-off, RTH | 99 pages; nothing India-specific |
| R18 | DJI O4 Air Unit Series User Manual — DJI | https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf | manual (PDF) | 2026-06 | intermediate | GOOD | Activation, linking, Canvas-mode Betaflight steps | Regional power caveats unexplained |
| R19 | How to Setup DJI O4 Lite — Oscar Liang | https://oscarliang.com/how-to-setup-dji-o4-lite/ | article | 2025-02 (updated) | intermediate | GOOD with caveat | Activation pitfalls; OSD preset; SBUS wire | Links an unofficial "FCC unlock" file: legal question in India; do not use on day one |
| R20 | DJI Avata 2 Setup — Oscar Liang | https://oscarliang.com/setup-dji-avata-2/ | article | 2024-08 (updated) | beginner | GOOD with caveat | Activation, Beginner mode, linking, RTH, update cautions | Same "ham file" hack (avoid); US/EU framing |
| R21 | Aquila20 FPV Kit User Manual — BetaFPV | https://support.betafpv.com/hc/en-us/articles/52545717783449-Manual-for-Aquila20-FPV-Kit | manual (PDF) | 2026-03 | beginner | GOOD (for that kit) | Switch map, status LEDs, goggles channel search | Failsafe behaviour not documented |
| R22 | Learn How to Fly FPV Drones — Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors/ | article | 2020-05 | beginner | GOOD (semi-stable) | LOS-first and hover/landing drills | Dated; no goggles-with-spotter framing |

**Link or build?** Build. The parts exist, but no current resource joins them into a day-one plan for a
beginner in India. Link R1, R2, R7, R12, R13, R14 and R17 for depth on single steps. Build our own on:

- an interactive, version-aware day-one checklist with branching paths;
- the ELRS 3-versus-4 problem with SPI whoops and Betaflight's ELRSV4 flag (no good material);
- the 2025.12 and 2026.6 arming-flag numbering (all popular tables are out of date);
- the props-off failsafe protocol with the 10 s and 5 s traps;
- the India legal-settings step and planning for old Indian stock (nothing exists);
- an LOS-then-goggles first-hover protocol.

## 10. Open questions

1. **India's legal radio values** (ELRS domain and maximum power; VTX channels and power; DJI region
   mode in India) are pending the india-wireless-wpc dossier. Step R is written to consume its table.
2. **Lowest firmware the Betaflight App 2026.6 connects to.** One Tier B source says 4.3 [S41]; the
   official page states this only for App 2025.12.1 [S4]. Not verified from a Betaflight document.
3. **ELRS version on new radios sold in India.** RadioMaster states it only for the GX10 (3.6.3) [S63],
   not for the Pocket. Indian listings do not state versions [S67]. Per-unit checking remains necessary.
4. **Whether official Betaflight 2026.6 targets now support the Air65 II's substitute IMUs.** The
   changelog adds drivers [S1]; BetaFPV still says do not flash [S59].
5. **Stability of ELRS 4 on SPI whoops (ELRSV4 builds) for beginners.** Little field evidence was found.
6. **What non-Betaflight RTF kits (e.g., Aquila20) do on signal loss.** Not stated in the manual [S60].
7. **Whether the Failsafe tab is still hidden without Expert Mode in App 2026.6.** Reported for 2025.12
   only [S42].
8. **Arming-beep codes on 2025.12 and 2026.6** are derived from source code [S8][S9]. A bench
   confirmation on real hardware would be ideal.
9. **Community view on LOS versus straight-into-goggles.** Not sampled. This session's shared WebSearch
   budget was exhausted early. Sources were found through the publishers' own sitemaps, links inside
   opened pages and URLs listed in neighbouring dossiers, and every cited page was opened directly.
10. **DJI activation from India** (DJI account region, app availability, service region) is owned by
    goggle-drones-and-dji-route. Not tested here.

## 11. Sources

[S1] Betaflight firmware releases — Betaflight (GitHub) — https://github.com/betaflight/betaflight/releases
     Published/updated: live; 2026.6.2 on 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: 2026.6.2 marked Latest (16 Sep); 2026.6.1 released 2 Aug; changelog lists "SPI ExpressLRS 4.0 support", "Add ACCGYRO_LSM6DSK320X", "Add support for ICM42622P"; 2025.12.5 and 4.5.5 listed.

[S2] 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 (2026.6 cycle) · Accessed: 2026-11-15 · Tier: A
     Supports: Use the PWA; app uses firmware's version; flasher now two sub-tabs; Backups tab Restore; backup-on-flash and post-flash restore; Firefox 151+; Android DFU; iOS via TestFlight and Betaflight Bridge (no USB serial); Expert Mode hides Virtual Connect; one Serial RX UART; failsafe banner; AUTOPILOT flag; autopilot "not flight-ready"; ELRS V3 default, V4 needs ELRSV4 build flag; `poshold_without_mag` removed and old diffs rejected; GPS rescue settings removed; battery profiles; Board Alignment Wizard.

[S3] 2025.12 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2025-12-Release-Notes
     Published/updated: 2025-12 · Accessed: 2026-11-15 · Tier: A
     Supports: Calendar versioning YYYY.M.PATCH, about 6-monthly; app becomes a PWA; gyro alignment removed, "check your board alignment" if the quad flips; Turtle/Crashflip improvements; altitude and position hold added.

[S4] Betaflight App — Betaflight documentation — https://betaflight.com/docs/wiki/app
     Published/updated: undated (current 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: app.betaflight.com; Android native app; 10.10.0 ↔ firmware 4.5.3–4.2; 2025.12.1 ↔ 2025.12, 4.5–4.3; Chromium desktop browser with WebUSB/WebSerial; Brave "may not work reliably"; mobile browser Bluetooth only; "I can't find my USB device" connection flow.

[S5] Setup Guide — Betaflight documentation — https://betaflight.com/docs/wiki/getting-started/setup-guide
     Published/updated: undated (references App 2026.6.1) · Accessed: 2026-11-15 · Tier: A
     Supports: Inspect pre-built drones first; back up with `diff all` or `dump`; data cable, drivers, do not connect app to HD system or radio; Serial RX/CRSF or SPI/EXPRESSLRS; VTX table example (Raceband 5658–5917 MHz), unlocking note; props-off motor test; ARM, BEEPER, ANGLE, FLIP OVER AFTER CRASH; OSD minimum; final props-off tests; "quick hover test".

[S6] Firmware Installation — Betaflight documentation — https://betaflight.com/docs/wiki/getting-started/firmware-installation
     Published/updated: undated (current) · Accessed: 2026-11-15 · Tier: A
     Supports: "Resist the urge to flash your flight controller with the latest firmware right away"; pre-built drones are pre-configured and flashing wipes that; driver tools (ImpulseRC Driver Fixer, Zadig).

[S7] Arming Sequence & Safety — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety
     Published/updated: undated (table columns to "4.2+") · Accessed: 2026-11-15 · Tier: A
     Supports: Flags viewable via `status`, OSD, beeps, app; beep pattern (5 attention beeps; code = 5 × long + short; lowest number first); flag meanings and fixes; ARMSWITCH = 26; MSP: "unplugging USB does not clear this flag"; BOOTGRACE 5 s; small_angle 25.

[S8] Betaflight source: runtime_config.h and runtime_config.c at tags 2026.6.2, 2025.12.5 and 4.5.5 — Betaflight (GitHub) — https://github.com/betaflight/betaflight/blob/2026.6.2/src/main/fc/runtime_config.c (and runtime_config.h; same paths at tags 2025.12.5 and 4.5.5)
     Published/updated: tags 2026-09-16 / 2026-06-28 / 4.5.5 · Accessed: 2026-11-15 · Tier: A
     Supports: 2026.6.2 has 30 flags ending FLIP_SWITCH, ALT_HOLD_SW, POS_HOLD_SW, AUTOPILOT_SW, ARM_SWITCH; 2025.12.5 has 29 (no AUTOPILOT_SW); 4.5.5 has 26 ending MOTOR_PROTO, ARMSWITCH; names NOT_DISARMED, DSHOT_TELEM.

[S9] Betaflight source: core.c and imu.c at tag 2026.6.2 — Betaflight (GitHub) — https://github.com/betaflight/betaflight/blob/2026.6.2/src/main/fc/core.c (and src/main/flight/imu.c)
     Published/updated: tag 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: Arming blocked while ALTHOLD, POSHOLD or AUTOPILOT mode active; CRASHFLIP block until manual disarm when auto-rearm is off; ANGLE when not upright (except crashflip); THROTTLE; DSHOT_TELEM; ACC_CALIBRATION; beep reason uses ffs() (1-based); small_angle default 25 for multirotors.

[S10] Failsafe — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: undated (4.5-era, current) · Accessed: 2026-11-15 · Tier: A
     Supports: "Always confirm that your failsafe system is working properly"; receiver-based failsafe "NOT recommended"; stages and Drop timeline (300 ms hold, 1,200 ms Stage 1); "Just Disarm" after 10 s low throttle; no Stage 2 in first 5 s; disabling the TX module "recommended"; bench-test recipes "remove the props!"; NOT_DISARMED (BAD_RX before 4.5); 4.4 guard 1.0 s versus 4.5 1.5 s.

[S11] Betaflight source: failsafe.c at tag 2026.6.2 — Betaflight (GitHub) — https://github.com/betaflight/betaflight/blob/2026.6.2/src/main/flight/failsafe.c
     Published/updated: tag 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: Defaults failsafe_throttle 1000, failsafe_throttle_low_delay 100 (10 s), failsafe_delay 15 (1.5 s), procedure DROP, switch mode STAGE1, stick threshold 30.

[S12] Troubleshooting — Betaflight documentation — https://betaflight.com/docs/wiki/getting-started/troubleshooting
     Published/updated: undated (current) · Accessed: 2026-11-15 · Tier: A
     Supports: No COM port causes (wrong device, charge-only cable, drivers); RXLOSS causes; channel map; digital OSD in 4.3 vs 4.4+; "RPMFILTER" naming; motors rev without props (I-term windup); "flips and shuts off on takeoff" causes.

[S13] Betaflight App tab documentation: Setup tab, Motors tab, Failsafe tab, Receiver tab — Betaflight — https://betaflight.com/docs/wiki/app/setup-tab ; https://betaflight.com/docs/wiki/app/motors-tab ; https://betaflight.com/docs/wiki/app/failsafe-tab ; https://betaflight.com/docs/wiki/app/receiver-tab
     Published/updated: undated (mentions App 2026.6.1) · Accessed: 2026-11-15 · Tier: A
     Supports: In App 2026.6.1+, calibration and alignment controls are in the Sensors tab (Setup tab in 2025.12.1/10.10.0); "Always remove props before connecting a battery and testing motors"; Motor direction tool; DShot speed pairing; failsafe fallback Auto/Hold/Set; SPI receiver option; telemetry needed for ELRS VTX control.

[S14] Modes — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Modes
     Published/updated: undated (current) · Accessed: 2026-11-15 · Tier: A
     Supports: Mode list incl. ARM, ANGLE, HORIZON, ALTHOLD, POS HOLD, BEEPER ON, FAILSAFE, FLIP OVER AFTER CRASH ("DShot required"), PREARM, GPS RESCUE, BEEPER MUTE.

[S15] Battery — Betaflight documentation, with battery.c and battery.h at tag 2026.6.2 — https://betaflight.com/docs/wiki/guides/current/Battery ; https://github.com/betaflight/betaflight/blob/2026.6.2/src/main/sensors/battery.c
     Published/updated: undated / tag 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: vbat settings explained (example values 340/330); 2026.6.2 defaults: warning 350, min 330, max 430 (×0.01 V per cell), full 410; battery profiles.

[S16] Betaflight 2025.12 CLI commands — Betaflight documentation, with cli.c at tag 2026.6.2 — https://betaflight.com/docs/wiki/guides/current/Betaflight-2025.12-CLI-commands ; https://github.com/betaflight/betaflight/blob/2026.6.2/src/main/cli/cli.c
     Published/updated: undated / tag 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: `bind_rx` "initiate binding for RX SPI, SRXL2 or CRSF"; `diff`, `dump`, `status`, `version`, `save`, `defaults`; `options` prints numeric build options.

[S17] Betaflight source: msp.c at tag 2026.6.2 — Betaflight (GitHub) — https://github.com/betaflight/betaflight/blob/2026.6.2/src/main/msp/msp.c
     Published/updated: tag 2026-09-16 · Accessed: 2026-11-15 · Tier: A
     Supports: ARMING_DISABLED_MSP is set by the MSP_SET_ARMING_DISABLED command and cleared only when the app sends the enable command (no timeout).

[S18] Issue #15370 "ELRS 4.0 SPI binding broken on CRAZYBEEF4SX1280" and PR #15232 "make ELRS V3 default, require USE_ELRSV4 for V4" — Betaflight (GitHub) — https://github.com/betaflight/betaflight/issues/15370 ; https://github.com/betaflight/betaflight/pull/15232
     Published/updated: issue 2026-06-27/28; PR merged (2026.6 milestone) · Accessed: 2026-11-15 · Tier: A (maintainer statements; the issue body is a user report)
     Supports: Maintainer: "you need to add the ELRSV4 custom define when flashing - otherwise code will default to version 3"; user confirmed; PR: "V3 is now the default with no flag needed"; "V4 behavior requires USE_ELRSV4 build flag".

[S19] Betaflight App releases — Betaflight (GitHub, betaflight-configurator) — https://github.com/betaflight/betaflight-configurator/releases
     Published/updated: 2026.6.2 on 2026-09-16; 2026.6.1 on 2026-08-02 · Accessed: 2026-11-15 · Tier: A
     Supports: App 2026.6.2 Latest; 2026.6.1 features: login with backups, Firefox 151 WebSerial, post-flash backup restore, iOS TestFlight app.

[S20] Binding ExpressLRS — ExpressLRS documentation — https://www.expresslrs.org/quick-start/binding/
     Published/updated: page footer 2024-10-04 (site rebuilt 2026-11-14) · Accessed: 2026-11-15 · Tier: A
     Supports: "The first number in the Version string should match"; SPI on Betaflight ≤4.3.1 → ELRS 2.x, 4.4.0+ → 3.x; phrase vs traditional binding; phrase "is not for security"; ≥8 characters; 3× power cycle; 3.4.0+ methods incl. Betaflight bind button (Betaflight 4.5.0+) and 1.5 s button; "C" connection check; Model Mismatch.

[S21] SPI Receivers — ExpressLRS documentation — https://www.expresslrs.org/hardware/spi-receivers/
     Published/updated: 2026-10-03 · Accessed: 2026-11-15 · Tier: A
     Supports: SPI ELRS updated by flashing Betaflight, not the Configurator; targets end in SX1280; only 50/150/250/500 Hz (+F500/F1000 on 4.5.1+); no D or Full Res; back up `diff all`; bind via button, `bind_rx`, bind button or `set expresslrs_uid = 0`; "RX first, TX second"; phrase in Receiver tab (Configurator 10.9+); no mention of ELRS 4.

[S22] ExpressLRS 4.0.0 release notes — ExpressLRS (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.0.0
     Published/updated: 2026-02-06 · Accessed: 2026-11-15 · Tier: A
     Supports: "Not compatible with ExpressLRS 3.x.x, 2.x.x, or 1.x.x"; STM32 removed; optional arming method needs EdgeTX 2.11+; hardware.json/options lost (back up); delete elrsV3.lua; more robust syncing "Solves the 'radio off to check failsafe' issue where sometimes the receiver behaved erratic after re-connect".

[S23] ExpressLRS 4.0.1 release notes — ExpressLRS (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.0.1
     Published/updated: 2026-05-12 · Accessed: 2026-11-15 · Tier: A
     Supports: Fixes random failsafes and reconnection on SX1280; "Fixes no-pulse failsafe not working on ESP32C3"; "Who Should Update: All users on 4.0.0, especially those with SX1280 (2.4GHz) based receivers".

[S24] ExpressLRS 4.1.0 release notes and releases list — ExpressLRS (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.1.0 ; https://github.com/ExpressLRS/ExpressLRS/releases
     Published/updated: 2026-07-17; list live · Accessed: 2026-11-15 · Tier: A
     Supports: 4.1.0 marked Latest (17 Jul); bind phrase settable from handset Lua; "Telemetry Lost" grace period because new users "believe this means they've failsafed"; 3.6.4 released 8 Jun; 4.0.1 released 12 May.

[S25] Before First Flight — ExpressLRS documentation — https://www.expresslrs.org/quick-start/pre-1stflight/
     Published/updated: 2026-04-04 · Accessed: 2026-11-15 · Tier: A
     Supports: Arm on AUX1, two-position, ~2000 µs armed; RSSI Channel and RSSI_ADC disabled; use LQ and RSSI dBm elements; RSSI dBm alarm 5–10 above sensitivity; LQ alarm "60 is a good value to start with"; bench test at lowest power, 1 m, −40 to −25 dBm on 2.4 GHz; RC Link Preset after backup; telemetry "Discover new sensors".

[S26] Radio Preparation — ExpressLRS documentation — https://www.expresslrs.org/quick-start/transmitters/tx-prep/
     Published/updated: undated (site rebuilt 2026-11-14; mentions EdgeTX 3.0 and ELRS 4.0) · Accessed: 2026-11-15 · Tier: A
     Supports: EdgeTX ≥2.4.0 needed; check version on SYS → Version; baud 400K (≤250 Hz), 921K (≤500 Hz); ADC filter off for flight-controller craft; Internal RF CRSF; optional unique receiver ID; "Arm using CH5" default and encouraged for Betaflight users; "Arm using Switch" needs EdgeTX 2.11+ and ELRS 4.0+.

[S27] Model Matching — ExpressLRS documentation — https://www.expresslrs.org/software/model-config-match/
     Published/updated: undated (current) · Accessed: 2026-11-15 · Tier: A
     Supports: Settings stored per Receiver number (packet rate, telemetry ratio, switch mode, model match, max power, dynamic power); Model Match prevents "accidental control of the wrong aircraft"; half-connection rules.

[S28] Firmware Options — ExpressLRS documentation — https://www.expresslrs.org/quick-start/firmware-options/
     Published/updated: 2024-01-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Regulatory domains AU_915, EU_868, IN_866, FCC_915, ISM_2400, EU_CE_2400 (LBT); options must match on TX and RX to bind.

[S29] Checking FW Version (transmitters and receivers) — ExpressLRS documentation — https://www.expresslrs.org/quick-start/transmitters/firmware-version/ ; https://www.expresslrs.org/quick-start/receivers/firmware-version/
     Published/updated: undated (current) · Accessed: 2026-11-15 · Tier: A
     Supports: Version shown at the bottom of the ELRS Lua, on module OLED, or Wi-Fi web UI; "It is still recommended that you update your gear to the latest firmware version".

[S30] Meet the New ExpressLRS Lua Scripts — ExpressLRS blog (Julius Jurgelėnas) — https://www.expresslrs.org/blog/2026/11/08/meet-the-new-expresslrs-lua-scripts/
     Published/updated: 2026-11-08/09 · Accessed: 2026-11-15 · Tier: A
     Supports: New suite (configuration tool, VTX Admin, telemetry widget, Bind Phrase Manager); needs EdgeTX 2.12.1+ or 3.0+ and ELRS 3.5.4+; legacy zip for older; Bind Phrase Manager needs ELRS 4.1+; install by deleting old elrs*.lua and extracting to SD root.

[S31] ExpressLRS Configurator 1.8.5 release — ExpressLRS (GitHub) — https://github.com/ExpressLRS/ExpressLRS-Configurator/releases
     Published/updated: 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: Lua button offers new suite (EdgeTX 2.12.1+, ELRS 3.5.4+) or legacy; builds for Windows 8/10/11, macOS (arm64, x64), Linux (.deb).

[S32] EdgeTX releases — EdgeTX (GitHub) — https://github.com/EdgeTX/edgetx/releases
     Published/updated: v2.12.5 on 2026-10-17; v2.11.8 on 2026-10-10 · Accessed: 2026-11-15 · Tier: A
     Supports: v2.12.5 "Latest"; v2.11.8 maintenance release for the 2.11 series.

[S33] Installing and Updating EdgeTX; Update from an earlier version using the Bootloader — EdgeTX User Manual — https://manual.edgetx.org/installing-and-updating-edgetx ; https://manual.edgetx.org/installing-and-updating-edgetx/update-from-an-earlier-version-of-edgetx-using-the-bootloader
     Published/updated: "last updated 10 months ago" / "2 months ago" (as shown 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: EdgeTX Buddy needs a Chromium-based browser and STM32 drivers; "Before making any updates to your radio, we ALWAYS recommend that you back up your current SD Card contents".

[S34] Telemetry (colour-screen radios) — EdgeTX User Manual — https://manual.edgetx.org/color-radios/model-settings/telemetry
     Published/updated: "last updated 2 months ago" (as shown 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: "Discover New" sensors; Rx-Stats (RSSI/Rqly) low alarm "recommended value is 45", critical 42.

[S35] Configure a low battery alert — EdgeTX User Manual — https://manual.edgetx.org/edgetx-how-to/useful-logical-switches-and-special-functions
     Published/updated: undated (v2.12 manual) · Accessed: 2026-11-15 · Tier: A
     Supports: Logical switch a<x on a telemetry sensor with delay; special function Play Value with repeat.

[S36] Pre-start Checks — EdgeTX User Manual — https://manual.edgetx.org/color-radios/model-settings/model-setup/preflight-checks
     Published/updated: "last updated 10 months ago" (as shown 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: Throttle-state and switch-position checks with warnings when a model loads; interactive checklist.

[S37] Internal/External RF — EdgeTX User Manual — https://manual.edgetx.org/color-radios/model-settings/model-setup/internal-external-rf
     Published/updated: "last updated 2 months ago" (as shown 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: "Each model must have a unique receiver number"; CRSF options (baud rate, channel range, receiver number).

[S38] Why Your Betaflight Drone Won't Arm? Let's Troubleshoot and Fix it — Oscar Liang — https://oscarliang.com/quad-arming-issue-fix/
     Published/updated: 2026-07-28 (created 2018) · Accessed: 2026-11-15 · Tier: B
     Supports: Common causes (USB/MSP, throttle above min_check 1050, 25° arm angle, receiver, arm mode on AUX1); enable "Arming Disabled" OSD warning; `status`; beep decoding; table copied from the Betaflight wiki ending ARMSWITCH 26.

[S39] How to Bind ExpressLRS Receivers — Oscar Liang — https://oscarliang.com/bind-expresslrs-receivers/
     Published/updated: 2023-07-04 (edited 2024-02) · Accessed: 2026-11-15 · Tier: B
     Supports: New receivers boot into bind mode; Betaflight bind button (ELRS 3.4+); boot button 2 s bind, 7 s Wi-Fi, 15 s reset; web UI at 10.0.0.1 on "ExpressLRS RX" hotspot; 3× power cycle; majors must match.

[S40] ExpressLRS 4.0 Released: New Features, Compatibility Changes — Oscar Liang — https://oscarliang.com/expresslrs-4/
     Published/updated: 2026-02-11 · Accessed: 2026-11-15 · Tier: B
     Supports: Update both TX and RX to V4; SPI receivers "will not work with V4 yet"; back up hardware.json; "If your current setup works perfectly… there's no urgent need to upgrade".

[S41] Betaflight 2026.6 New Features and Improvements — Oscar Liang — https://oscarliang.com/betaflight-2026-6/
     Published/updated: 2026-09-02 · Accessed: 2026-11-15 · Tier: B
     Supports: New configurator "supports older firmware versions, including 2025.12 and Betaflight 4.5 to 4.3"; optional login with backups; "no need to update every quad immediately"; back up and screenshot before updating; SPI ELRS 4 announced (no ELRSV4 mention).

[S42] How to Setup Betaflight on Your FPV Drone for the First Flight: Beginners Masterclass — Oscar Liang — https://oscarliang.com/betaflight-firmware-setup/
     Published/updated: 2025-11-12 (updated for 2025.12) · Accessed: 2026-11-15 · Tier: B
     Supports: Web app "only works in" Chromium browsers (dated); don't update right away; connection flow; Presets "Save Backup"; Failsafe tab needs Expert Mode; Drop for non-GPS quads; modes; motor order and default directions; DShot speed; voltage check; OSD essentials; USB beeper; DShot beacon; props-off radio-off failsafe check.

[S43] How to Flash and Update Betaflight Firmware — Oscar Liang — https://oscarliang.com/flash-update-betaflight/
     Published/updated: 2025-11-07 (updated for 2025.12) · Accessed: 2026-11-15 · Tier: B
     Supports: "Think twice before flash… especially if you're a beginner"; flashing takes one to two minutes; after flashing, accelerometer-not-calibrated and no-motor-protocol warnings and fixes; cloud build installs one receiver protocol.

[S44] How to Backup & Restore Betaflight FC Configuration — Oscar Liang — https://oscarliang.com/backup-restore-betaflight-config/
     Published/updated: 2024-06-22 · Accessed: 2026-11-15 · Tier: B
     Supports: Presets "Save backup" ≈ `diff all`; restore only to the same Betaflight version; `dump` vs `diff all`; screenshot Ports tab.

[S45] Failsafe explained and setup — Oscar Liang — https://oscarliang.com/setup-failsafe/
     Published/updated: 2025-06-09 · Accessed: 2026-11-15 · Tier: B
     Supports: ELRS/Crossfire need no radio-side failsafe; FrSky D8/D16 may need No Pulses/Hold settings; ELRS SBUS/PWM failsafe in web UI; Drop test: props off, arm, radio off, motors stop "within a couple of seconds".

[S46] How to Create New Model Profiles on EdgeTX Radios — Oscar Liang — https://oscarliang.com/create-new-model-profile-edgetx/
     Published/updated: 2026-04-30 · Accessed: 2026-11-15 · Tier: B
     Supports: AETR; Multirotor wizard; CH5 two-position arm for ELRS; switch suggestions; Internal RF CRSF; telemetry discovery; ADC filter off; arm timer; centres 1500, ends 1000/2000; one model per radio link is his preference.

[S47] How to Backup and Restore Models and Radio Settings on EdgeTX Radios — Oscar Liang — https://oscarliang.com/backup-restore-models-radio-settings-edgetx/
     Published/updated: 2023-11-13 · Accessed: 2026-11-15 · Tier: B
     Supports: Since EdgeTX 2.5 settings live on the SD card in MODELS and RADIO; back up via "USB Storage (SD)"; back up before firmware updates.

[S48] Battery Voltage Callouts / Low Voltage Voice Alerts on Any EdgeTX Radio — Oscar Liang — https://oscarliang.com/edgetx-voltage-callout/
     Published/updated: 2026-01-23 · Accessed: 2026-11-15 · Tier: B
     Supports: RxBt reports total voltage by default; `set report_cell_voltage = on`; logical switch a<x RxBt 3.5 V with 3 s delay; Play Value with 10 s repeat.

[S49] Turtle Mode (Flip Over After Crash) setup — Oscar Liang — https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/
     Published/updated: 2026-03-12 (updated for 2025.12) · Accessed: 2026-11-15 · Tier: B
     Supports: Requires DShot; 2025.12 improvements "not enabled by default"; `crashflip_auto_rearm` risks; usage steps.

[S50] Learn How to Fly FPV Drones – Tips and Practice — Oscar Liang — https://oscarliang.com/learn-flying-fpv-multirotors/
     Published/updated: 2020-05-23 (created 2015) · Accessed: 2026-11-15 · Tier: B
     Supports: "best to have some experience with flying LOS" before FPV; stand behind the quad; lift to about 1 m to avoid ground effect; land by lowering throttle smoothly.

[S51] Common Mistakes FPV Beginners Make — Oscar Liang — https://oscarliang.com/common-mistakes-fpv-beginners/
     Published/updated: 2023-05-14 · Accessed: 2026-11-15 · Tier: B
     Supports: Remove propellers for bench work; failsafe setup matters; 10+ hours of simulator before a real quad.

[S52] Preparing for FPV Drone Session: Checklist Before Flying Your Quad — Oscar Liang — https://oscarliang.com/fpv-drone-pre-flight-checklist/
     Published/updated: 2024-04-12 · Accessed: 2026-11-15 · Tier: B
     Supports: Pre-flight items (props, antenna installed before power, test hover, goggles channel); new-build/new-BNF checks incl. smoke stopper on first plug-in.

[S53] How to Setup DJI O4 Lite Air Unit — Oscar Liang — https://oscarliang.com/how-to-setup-dji-o4-lite/
     Published/updated: 2025-02-02 (updated 2026) · Accessed: 2026-11-15 · Tier: B
     Supports: Activation via DJI Assistant 2 with battery power ("cannot be activated using just the USB-C cable"; "activation CANNOT be done in the DJI Fly App"); update goggles first; pairing steps; remove SBUS wire with own receiver; OSD preset; DJI RC failsafe tied to video link; "FCC hack… only do this if it's legal where you fly".

[S54] DJI Avata 2 setup guide — Oscar Liang — https://oscarliang.com/setup-dji-avata-2/
     Published/updated: 2024-08-05 (updated 2026) · Accessed: 2026-11-15 · Tier: B
     Supports: Activate goggles via DJI Fly or DJI Assistant 2; 10–15 minutes; pre-linked; Beginner mode default; re-linking by holding power buttons; updates can reset RTH altitude and max distance; restart after updates; he waits for community feedback before updating; region chosen automatically; "ham_cfg_support" hack; 2.4 GHz video interferes with 2.4 GHz radio links; Remote Controller 3 needs activation and update.

[S55] Walksnail Avatar FPV System setup — Oscar Liang — https://oscarliang.com/setup-avatar-fpv-system/
     Published/updated: 2023-02-08 (updated 2024-09) · Accessed: 2026-11-15 · Tier: B
     Supports: Pairing by link buttons on VTX then goggles (solid green); firmware mismatch warning at each power-up.

[S56] HDZero setup — Oscar Liang — https://oscarliang.com/setup-hdzero/
     Published/updated: 2023-02-09 (updated) · Accessed: 2026-11-15 · Tier: B
     Supports: "There's no binding required… select the same channel"; VRX scans channels at power-up; firmware via SD card; update VTX and VRX.

[S57] BetaFPV Air65 II review — Oscar Liang — https://oscarliang.com/betafpv-air65-ii/
     Published/updated: 2026-02-01 · Accessed: 2026-11-15 · Tier: B
     Supports: Ships with Betaflight 4.5.3 (target BETAFPVG473_V2) and ExpressLRS receiver firmware 3.5.6.

[S58] The Best Beginner FPV Drone Bundles — Oscar Liang — https://oscarliang.com/beginner-fpv-drone-bundles/
     Published/updated: 2026-02-13 · Accessed: 2026-11-15 · Tier: B
     Supports: Opinion that "most RTF… kits suck" and self-assembled bundles are better value; get the ELRS version of radios.

[S59] Air65 II Brushless Whoop Quadcopter — BetaFPV (product page, store data) — https://betafpv.com/products/air65-ii-brushless-whoop-quadcopter
     Published/updated: 2026-11-14 (store "updated_at") · Accessed: 2026-11-15 · Tier: A (maker, own product)
     Supports: Substitute IMUs ICM42622, BMI270, LSM6DSK320X; "please do not flash the official Betaflight firmware"; onboard serial ELRS 2.4G receiver; VTX 25–400 mW.

[S60] Aquila20 FPV Kit — BetaFPV (product page and User Manual) — https://betafpv.com/products/aquila20-fpv-kit ; https://support.betafpv.com/hc/en-us/articles/52545717783449-Manual-for-Aquila20-FPV-Kit
     Published/updated: page 2026-11-14; manual article 2026-03-26 · Accessed: 2026-11-15 · Tier: A (maker)
     Supports: "self-developed flight controller"; N/S/M modes with barometer altitude hold in N; LiteRadio 4 SE (ELRS 2.4G); switch map; status LEDs; VR04 quick frequency search; factory VTX Band B 5,733–5,866 MHz; observer when using goggles, stay seated; 1 m distance; level calibration via OSD menu; battery use 0–40 °C.

[S61] BETAFPV Configurator releases V2.0.0 and V2.0.1 — BetaFPV (GitHub) — https://github.com/BETAFPV/BETAFPV_Configurator/releases
     Published/updated: V2.0.1 on 2025-08-13 · Accessed: 2026-11-15 · Tier: A (maker)
     Supports: Supported radios LiteRadio 2 SE V2 and 3 (FrSky/ELRS2/ELRS3), LiteRadio 4 SE (ELRS3); no ELRS 4.

[S62] Tinyhawk 3 Plus Ready-To-Fly RTF Kit — EMAX USA (store data) — https://shop.emax-usa.com/products/tinyhawk-3-plus-ready-to-fly-rtf-kit
     Published/updated: 2026-11-15 (store "updated_at") · Accessed: 2026-11-15 · Tier: A (maker)
     Supports: STM32F411 AIO with onboard SPI ExpressLRS; runs Betaflight; three flight modes (self-level beginner, semi-self-level, manual); E8 ELRS transmitter; analog VTX 0 (pit)/25/100/200 mW.

[S63] GX10 Radio Controller (pre-order) and Pocket Radio Controller (M2) — RadioMaster (store data) — https://radiomasterrc.com/products/gx10-radio-controller ; https://radiomasterrc.com/products/pocket-radio-controller-m2
     Published/updated: GX10 created 2026-11-07; both updated 2026-11-15 · Accessed: 2026-11-15 · Tier: A (maker)
     Supports: GX10 "Internal RF Firmware: ExpressLRS 3.6.3", EdgeTX 2.12.0 or later; Pocket preinstalled with EdgeTX, uses 2 × 18650 (not included), no ELRS version stated.

[S64] O4 Air Unit Series User Manual v1.0 — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf
     Published/updated: 2026.06 · Accessed: 2026-11-15 · Tier: A
     Supports: Unactivated air unit limited to ≤20 mW and goggles menu locked; unactivated goggles on public channel; activation via DJI Assistant 2 with DJI account; detach propellers during updates; update all devices before linking; link-button procedure; regional power levels; auto region update; auto channel 5.170–5.250/5.725–5.850 GHz; low-power mode and overheating on ground; Canvas mode Betaflight steps.

[S65] DJI Neo 2 User Manual v1.2 — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf
     Published/updated: 2025.12 · Accessed: 2026-11-15 · Tier: A
     Supports: Activation in DJI Fly, internet required; combo devices pre-linked; "Update the firmware whenever prompted"; update needs internet, ≥20% charge, ~10 min, update all batteries; re-pair remote; Immersive Motion Control take-off to ~1.2 m; Failsafe RTH on signal loss; set RTH altitude before each flight; ATTI without GNSS; limits per local law.

[S66] DJI Fly download page — DJI — https://www.dji.com/global/downloads/djiapp/dji-fly
     Published/updated: live (V1.21.18 on 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: Version 1.21.18; "Only supported for download on phones"; iOS 13.0+ (iPhone 11 or newer recommended); Android 9.0+.

[S67] BETAFPV Air75 II Brushless Whoop FPV Drone — Zbotic (Indian retailer) — https://zbotic.in/product/betafpv-air75-ii-brushless-whoop-fpv-drone/
     Published/updated: Last-Modified 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price/availability only)
     Supports: ₹14,809.00 (₹12,550.00 + GST), out of stock; spec lists "Onboard Serial ELRS 2.4G" with no firmware version stated.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|

## Fact-check log (v2, 27 Nov 2026)

One focused pass. 22 fetches in all. Checked against live pages, release lists and source code on 27 Nov 2026.

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K1: Betaflight 2026.6.2 latest (16 Sep 2026); 2025.12.5 and 4.5.5 on 28 Jun | confirmed | Nothing newer on the releases list | [S1] (tools/github.js releases, 27 Nov) |
| K2/K6/K29: App tracks firmware; 10.10.0 and 2025.12.1 ranges; ELRS V3 default on SPI, V4 only with the ELRSV4 flag; calibration in Sensors tab | confirmed | None | [S4][S2] |
| K4: ELRS 4.1.0 (17 Jul 2026) latest; 3.6.4 (8 Jun) latest 3.x; 4.0.1 (12 May) | confirmed | None | [S24] (releases list) |
| K5/K18: 4.x not compatible with 3.x; 4.0.1 fixes no-pulse failsafe on ESP32C3 | confirmed | None | [S22][S23] |
| K10: binding methods since ELRS 3.4.0 (phrase, 3 power cycles, Betaflight 4.5.0+ bind button or `bind_rx`, 1.5 s button press) | confirmed | None | [S20] |
| K11/K25: arm on AUX1, about 2000 µs; bench check at lowest power, -40 to -25 dBm on 2.4 GHz | confirmed | None | [S25] |
| K11: ELRS 4 optional "Arm using switch" needs EdgeTX 2.11+ | confirmed | None | [S22] |
| K12/K13: 30 arming-disable flags in 2026.6.2; ARM_SWITCH is the last, bit 29, beep code 30 | confirmed | Counted the enum in runtime_config.h | [S8] |
| K15/K16/K17: failsafe defaults (Drop, 1.5 s guard time, throttle 1000); 10 s "just disarm"; no Stage 2 in the first 5 s | confirmed | None | [S11][S10] |
| K19: battery warning 3.50 V, critical 3.30 V, max 4.30 V per cell | confirmed | None | [S15] (battery.c and battery.h) |
| K20: `min_check` default 1050; 25° angle limit; 5 s boot wait | confirmed (1050 and 5 s seen in code and docs; 25° from docs only) | None | [S7][S9] |
| K22: EdgeTX 2.12.5 (17 Oct 2026) latest; 2.11.8 (10 Oct) | confirmed | Nightly build exists but is a pre-release | [S32] |
| K23: new ELRS Lua suite needs EdgeTX 2.12.1+ and ELRS 3.5.4+; bind phrase from radio needs 4.1+ | confirmed | None | [S30] |
| K7/K9: Air65 II ships with Betaflight 4.5.3 and ELRS 3.5.6; BetaFPV says do not flash official Betaflight | confirmed | None | [S57][S59] |
| K8: GX10 internal RF firmware ExpressLRS 3.6.3, pre-order, EdgeTX 2.12.0+ | confirmed | Page still says the same on 27 Nov | [S63] |
| K26: unactivated O4 air unit limited to 20 mW; goggles menus locked | confirmed | None | [S64] |
| K27: Neo 2 needs internet; update about 10 minutes, at least 20% charge; combos pre-linked | confirmed | None | [S65] |
| K28: DJI Fly 1.21.18, phones only, iOS 13.0+ | confirmed (version and iOS floor); uncertain (Android 9.0+ not visible on the live page this time) | Left the Android figure in; treat it as UNCERTAIN until re-seen | [S66] |
| K24: EdgeTX setup lives on the SD card | corrected | Added that new radios such as the GX10 use built-in flash and an inserted card switches it off; added to the backup step in 3.4 | [S63] |
| Section 3.9: Aquila20 Band B 5,733–5,866 MHz; battery 0–40 °C; Tinyhawk III Plus power steps 0/25/100/200 mW | confirmed | None | [S60][S62] |
| Section 3.9: nothing said about Aquila20 VTX power | corrected | Added the maker's 25–350 mW range and a "lowest power first" instruction, pointing to the WPC table (25 mW is the clearly lawful figure there) | [S60] |
| K30: Zbotic Air75 II lists "Onboard Serial ELRS 2.4G", no version; ₹14,809 incl. GST; out of stock | confirmed | None | [S67] |

