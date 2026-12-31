# Flight controllers, firmware, update tools and the devices you need (as of Nov 2026)

- **Topic ID:** flight-controllers-and-firmware
- **Part:** D. FPV systems and components
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

The flight controller (FC) is the small circuit board that keeps an FPV drone stable. It carries a processor, a gyro that senses rotation, and solder pads called UARTs where the radio receiver, the video system and a GPS connect. Almost every ready-made FPV quad runs **Betaflight** firmware. INAV is for GPS-navigation fans and fixed wings, ArduPilot is an autopilot for experts, and DJI's own drones run closed DJI software.

A drone actually carries several firmwares that must agree: Betaflight on the FC, ESC firmware (Bluejay or AM32), ExpressLRS in the receiver and in the radio, EdgeTX on the radio, and the video system's own firmware. On 15 November 2026 the current versions were Betaflight 2026.6.2, ExpressLRS 4.1.0, EdgeTX 2.12.5, AM32 2.21 and Bluejay 0.21.0.

Betaflight changed a lot in 2025–2026. Version numbers became dates (4.5 was followed by 2025.12, then 2026.6), the setup program became a web app at app.betaflight.com, and the blackbox log viewer moved inside it. Many tutorials are now wrong in their details.

The beginner rule: do not update a quad that flies well. When you must update, save a backup first, read the release notes, use a data-capable USB cable and Chrome or Edge, and update matching parts together. A personal Windows or Mac laptop can do every job. An Android phone can now do most Betaflight jobs. An iPhone can only make small changes in the field.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Betaflight version format | Calendar format YYYY.M.PATCH from 2025.12 (the release after 4.5), planned every 6 months; the App now carries the same version number as the firmware | VERIFIED | [S1][S4] | 2026-11 |
| K2 | Latest stable Betaflight firmware | 2026.6.2 (16 Sep 2026). The first final 2026.6 build was 2026.6.1 (2 Aug 2026); 2025.12.5 and 4.5.5 maintenance releases came out on 28 Jun 2026; no 2026.12 tag existed on 15 Nov 2026 | VERIFIED | [S3] | 2026-11-15 |
| K3 | How the Betaflight App is delivered | Web app (PWA) at app.betaflight.com; App 2026.6.2 (16 Sep 2026) installers for Windows, macOS and Linux plus an Android APK at downloads.betaflight.com; an iOS app exists only as a TestFlight beta that needs a Betaflight Bridge | VERIFIED | [S2][S4][S5] | 2026-11-15 |
| K4 | Firmware range the current App accepts | App 2026.6.2 accepts MSP API 1.44–1.48, i.e. Betaflight 4.3 to 2026.6; firmware 4.2 needs the old App 10.10.0 (covers 4.2 to 4.5.3) | VERIFIED | [S6][S4] | 2026-11-15 |
| K5 | Browser support for web flashing/config tools | Web Serial: Chrome/Edge desktop from v89, Chrome for Android from v148 (5 May 2026), Firefox desktop from v151 (19 May 2026), never Safari/iOS. WebUSB (used for DFU flashing): Chrome desktop and Android from v61; not Firefox or Safari | VERIFIED | [S7][S8][S9][S83] | 2026-11 |
| K6 | Blackbox Explorer status | Built into the Betaflight App as the "Blackbox Viewer" tab since 2026.6; standalone repository to be archived on 1 Dec 2026; blackbox.betaflight.com stays online as a frozen build | VERIFIED | [S2][S10] | 2026-11 |
| K7 | IIM-42652 gyro fix in Betaflight 2026.6 | Gyro scale corrected from ±4000 °/s to the chip's real ±2000 °/s; Betaflight says this "effectively doubles" existing PID gains: reset and re-tune, do not arm on the old tune | VERIFIED | [S2][S11] | 2026-06 |
| K8 | Built-in (SPI) ExpressLRS receivers in Betaflight 2026.6 | Default build speaks ELRS V3; V4 only when the ELRSV4 build flag is set in the flasher (then V3 radios cannot connect) | VERIFIED | [S2] | 2026-11 |
| K9 | What flashing Betaflight does to settings | Flashing always erases the configuration; "Full chip erase" is ON by default | VERIFIED | [S12][S66] | 2026-11 |
| K10 | Firmware flash memory by processor | F411 512 KB; F722 512 KB; G474 512 KB; F405 1 MB; F745 1 MB; H743 2 MB; AT32F435 1 MB (G) or 4 MB (M) | VERIFIED | [S13][S14][S15][S16] | 2026-09 |
| K11 | 512 KB is the limit | Betaflight calls 512 KB "the practical floor"; F722 and G474 builds are already compiled at reduced optimisation to fit, which limits how many features a cloud build can include | VERIFIED | [S13] | 2026-09 |
| K12 | F411 status for new boards | Not accepted for new Betaflight board designs from 28 Sep 2026 (limited IO and flash; MCU has 3 USARTs at 100 MHz); existing F411 boards keep their status | VERIFIED | [S13][S14] | 2026-09 |
| K13 | INAV on 512 KB processors | INAV 7 was the last official release for F411 boards; INAV 8 Geozones are not available on F722 boards (insufficient flash) | VERIFIED | [S17][S18] | 2026-11 |
| K14 | INAV versions | 9.1.0 latest stable (9 Jul 2026); 10.0.0-RC2 (29 Sep 2026) with stable "planned for December"; Configurator major version must match firmware | VERIFIED | [S19][S73] | 2026-11-15 |
| K15 | ArduPilot version and size | Copter 4.7.3 (19 Nov 2026) latest stable (4.7.2 was 14 Oct 2026); full firmware can exceed 1 MB, so 1 MB boards get reduced builds | VERIFIED | [S20][S21] | 2026-11-15 |
| K16 | ExpressLRS versions and link rule | 4.1.0 latest (17 Jul 2026); 4.x cannot link with 3.x, 2.x or 1.x; 3.x still maintained (3.6.4, 8 Jun 2026) | VERIFIED | [S22][S23] | 2026-11-15 |
| K17 | ExpressLRS update tools | ExpressLRS Configurator 1.8.5 (14 Nov 2026) for Windows/macOS/Linux; browser-based Web Flasher; receiver/module Wi-Fi page at 10.0.0.1 reachable from any Wi-Fi device | VERIFIED | [S24][S25][S26] | 2026-11-15 |
| K18 | EdgeTX versions | 2.12.5 latest (17 Oct 2026); 2.11.8 (10 Oct 2026) maintained for STM32F2 radios that cannot run 2.12 | VERIFIED | [S28][S82] | 2026-11-15 |
| K19 | Bluejay (8-bit ESC firmware) version | 0.21.0 latest stable (19 Jul 2024); 0.21.1-RC1 (13 Aug 2024) is a test build; anyone still on 0.20.0 is told to upgrade (stall/motor-protection bug) | VERIFIED | [S32][S33] | 2026-11-15 |
| K20 | AM32 (32-bit ESC firmware) version | 2.21 latest stable (12 Aug 2026); 2.22 pre-release (7 Nov 2026); 2.21 needs the AM32 config tool 1.96 or newer | VERIFIED | [S34] | 2026-11-15 |
| K21 | BLHeli_32 status | Developer ceased operations in 2024; no new licences; ESCs keep working but cannot be re-flashed; new products with BLHeli_32 are "warned against"; moving to AM32 is one-way | VERIFIED | [S13][S36] | 2026-09 |
| K22 | DJI O4 air-unit tools | Activation and firmware updates via DJI Assistant 2 (Consumer Drones Series) v2.1.42 (22 Sep 2026), offered for Windows and macOS only; an un-activated air unit is limited to ≤20 mW | VERIFIED | [S38][S40] | 2026-11-15 |
| K23 | Latest DJI FPV firmware | O4 / O4 Wide v01.00.0400 (25 Jun 2026); O4 Pro v01.00.07.00 (2 Jul 2026); Goggles 3 v01.00.1600 and Goggles N3 v01.00.1300 (20 Oct 2026) | VERIFIED | [S39][S41][S42] | 2026-11-15 |
| K24 | BEC power DJI O4 needs from an FC | O4 / O4 Wide powered from a BEC: ≥10 W (e.g. 5 V/2 A); O4 Pro: ≥13.5 W (e.g. 9 V/1.5 A) | VERIFIED | [S40] | 2026-06 |
| K25 | Walksnail Avatar firmware rules | 39.44.20 (Nov 2026) latest (39.44.18 was Jun 2026); air unit and receiver must both be updated; an air unit cannot be flashed to the same or an older version; Goggles X built from Jan 2025 must not go below 38.44.13 | VERIFIED | [S43][S45] | 2026-09 |
| K26 | Devices needed to update video systems | Walksnail: a computer plus microSD card and card reader (goggles), update cable (air unit); HDZero: goggles from an SD card, VTX from the goggles' FW port or a Windows programmer; DJI O4: Windows/macOS | VERIFIED | [S44][S45][S47][S48][S40] | 2026-11 |
| K27 | SpeedyBee phone app | iOS 15+ and Android 7+; connects by Bluetooth, Wi-Fi adapter or (Android) OTG cable; FC flashing needs SpeedyBee Adapter 2/3 or a SpeedyBee Wi-Fi FC, not a plain OTG cable; iOS v3.3.0 (≈14 Nov 2026) adds Betaflight 2026.6.2 support | VERIFIED | [S51][S52][S53][S54] | 2026-11-15 |
| K28 | Drivers for DFU flashing | Windows: Chrome may need the WinUSB driver (Zadig or ImpulseRC Driver Fixer, which asks for admin rights); macOS: no drivers; Linux: udev rule and group membership; Windows 10+ needs no STM32 VCP driver for normal connection | VERIFIED | [S55][S56][S60][S12] | 2026-11 |
| K29 | Managed (work) computers can block FPV tools | Admin policies can block Web Serial (DefaultSerialGuardSetting = 2), WebUSB (DefaultWebUsbGuardSetting = 2), USB device installation and removable storage | VERIFIED | [S61][S62][S63] | 2026-11 |
| K30 | GPS-port freeze bug | Betaflight can freeze in flight if GPS is enabled in the Ports tab but the GPS is not communicating. It is old (F7, H7 and G4 boards since 2017; reports mostly from 4.4 on), not only 4.4+. A bounded-scan fix was merged on 21 Sep 2026 (milestone 2026.12), so it is not in 2026.6.2. The developer write-up says 2025.12.3+ is "mostly fixed", 2026.6 "partly fixed", and the root cause is not fixed in any release: leave GPS off in Ports unless a GPS is wired | VERIFIED | [S76][S77][S3] | 2026-11-15 |

## 3. Detailed findings

### 3.1 What is on a flight-controller board, and what should a buyer check?

**What the board does.** The FC reads the pilot's stick commands from the receiver, measures the drone's rotation with a gyro, and changes motor speeds to make the drone do what the sticks ask [S64]. On typical boards this control loop runs 3,200–8,000 times per second [S13]. The FC is also the hub that the receiver, the video system's on-screen display (OSD) and a GPS connect to [S64].

**The parts a beginner must recognise:**

- **Processor (MCU) class.** Boards are sold as "F4", "F7", "H7", "G4" or "AT32". Speed and memory differ (§4.2), but Oscar Liang's November 2026 guide says the real flight-performance difference between them is small, and that thanks to Betaflight's cloud build even 512 KB of firmware memory is "still enough for now for most people" [S64]. Betaflight's own design rules are stricter: 512 KB is "the practical floor", and the F722 and G474 builds already have to be squeezed to fit [S13]. Since 2025.12 Betaflight also runs on the Raspberry Pi RP2350 ("Pico 2") and APM32 chips [S1].
- **Gyro (IMU).** The ICM-42688-P is the reference gyro Betaflight recommends; the STMicroelectronics LSM6DSK320X is the preferred second source; the older MPU-6000 is end-of-life; the BMI270 is "not recommended" because its gyro is uncalibrated and can leave attitude errors of 5–10% [S13]. BMI270 boards run at a 3.2 kHz loop [S13][S68]. A 2025–2026 shortage of the ICM-42688 pushed makers to other chips: BetaFPV says its Air75 II now ships with ICM42622, BMI270 or LSM6DSK320X gyros, and tells owners not to flash official Betaflight because some of these chips were not yet supported [S72]. Betaflight added ICM42622P and LSM6DSK320X support only in 2026.6 [S2]. **Practical lesson: know which gyro your board has before you flash anything** (the CLI `status` command shows it [S64]).
- **OSD method.** Analog video needs an OSD chip on the FC (AT7456E or similar); the camera signal must pass through it. Digital systems (DJI, Walksnail, HDZero) need no chip: the FC sends OSD data over a UART using MSP DisplayPort, set in the Ports tab as "VTX (MSP + DisplayPort)" since Betaflight 4.4 [S64][S56]. New in 2026.6, RP2350 boards draw an analog OSD inside the processor with no separate chip [S2].
- **Blackbox.** A memory chip (or SD card) that records flight data for troubleshooting and tuning. Oscar recommends having it, "even a small amount" [S64].
- **UARTs.** A UART is a two-wire (TX/RX) serial port; wires cross (FC TX → device RX). A typical digital build needs one UART each for the receiver, the digital video's OSD and the GPS, so three free UARTs are enough for most builds; built-in receivers or Bluetooth may already occupy some [S64]. The processor sets the ceiling: an F411 has 3 USARTs, an F405 has 6 and an F722 has 4 USARTs plus 4 UARTs [S14][S16][S15].
- **BECs (voltage regulators).** Pads are labelled VBAT (raw battery), 5 V, 4.5 V (also powered from USB, handy for receivers and GPS on the bench), 9–12 V (for digital video) and 3.3 V. Check the **current rating** as well as the voltage: "A 9V regulator rated for 1A can't necessarily power every digital VTX" [S64]. DJI's manual gives hard numbers: an O4 or O4 Wide powered from a BEC needs at least 10 W (e.g. 5 V × 2 A); an O4 Pro needs at least 13.5 W (e.g. 9 V × 1.5 A) [S40].
- **AIO versus stack.** An all-in-one (AIO) board puts the FC and the four motor controllers (ESC) on one board: lighter, standard on whoops and micros, but an ESC failure can mean replacing everything. A stack is a separate FC on top of a 4-in-1 ESC: preferred for 5-inch quads, easier to repair. Mixing brands is risky because identical-looking connectors can have different pin orders [S64].

**Firmware target and board status.** Every board has a firmware "target" name (for example SPEEDYBEEF405V4). The flasher's Auto-detect finds it; otherwise the CLI `version` command or the maker's product page gives it. Flashing the wrong target can leave sensors missing or brick the board [S66]. Since 2026.6 the flasher shows each board's support status; in the current wording it is **Betaflight Supported** (design reviewed by the Betaflight team), **Manufacturer supported** (config accepted, maker supports it) or **Legacy** (flashable, unmaintained) [S2][S12][S59]. Hardware faults always go to the maker or shop, not the Betaflight team [S59].

**Flash limits on F411 and F722, in plain terms.**

| Processor | Flash | What it means for you (Nov 2026) | Sources |
|---|---|---|---|
| F411 | 512 KB, 100 MHz, 3 USARTs | Fine on existing whoops and toothpicks, but no longer accepted for new Betaflight designs; dropped by INAV from INAV 8; Betaflight lists CPU overload as "mainly an issue on F411 or F405" boards | [S13][S14][S18][S56] |
| F722 | 512 KB, 216 MHz, 8 serial ports | Good processor, small memory: cloud builds may need fewer optional features; INAV Geozones do not fit | [S13][S15][S18] |
| F405 | 1 MB, 168 MHz, 6 USARTs | The budget workhorse; room for GPS and most options | [S13][S16][S64] |
| H743 / AT32F435M | 2 MB / 4 MB | Plenty of room; preferred for big feature-rich builds | [S13] |

**Buyer's checklist for a scenic, GPS-capable quad** (synthesis of [S13][S40][S59][S64]): F405, F722, H743 or AT32F435 processor (avoid F411 for a GPS build); at least three free UARTs after built-in devices; a BEC that meets your video system's power (13.5 W for an O4 Pro); an ICM-42688-P or another gyro supported by current official firmware; "Betaflight Supported" status; onboard blackbox memory; reachable USB-C port; FC and ESC bought as a matched stack; ESC running AM32 or Bluejay rather than BLHeli_32 (§3.3).

### 3.2 Which firmware does a scenic beginner need: Betaflight, INAV or ArduPilot?

- **Betaflight** is the default for FPV multirotors, with the widest hardware support and most tutorials; Oscar Liang also calls it "a very good choice for long-range FPV" now that GPS Rescue has improved [S65]. Betaflight 2025.12 added Altitude Hold and Position Hold [S1]; 2026.6 rebuilt GPS Rescue on a new position estimator ("comes home straight, corrects for wind") [S2]. Its new 2026.6 autopilot and waypoint missions are **simulation-only**: "Do not arm a real aircraft with autopilot enabled" [S2].
- **INAV** is navigation-first: waypoints, return-to-home, position and altitude hold, and excellent fixed-wing support; its configurator feels familiar to Betaflight users, but not every Betaflight board has an INAV target [S65]. F411 boards cannot run INAV 8 or later [S18].
- **ArduPilot** is the most capable open-source autopilot but has "the steepest learning curve" and is more selective about hardware [S65]; its full firmware can exceed 1 MB [S21].
- **Closed DJI firmware** runs DJI's own goggle drones (Avata 2, Neo); their firmware is updated through the DJI Fly app or DJI Assistant 2 and cannot be replaced or tuned like Betaflight [S41]. A DJI O4 air unit on a normal FPV quad has DJI firmware, while the FC still runs Betaflight [S40].
- **KISS and EmuFlight** have small communities and are not recommended as a first firmware [S65].

**Verdict:** a scenic beginner in India should fly a ready-made (bind-and-fly) quad on Betaflight and leave its firmware alone at first. Consider INAV later only for fixed wings or deliberate long-range navigation. How each firmware's flight modes behave is covered by the flight-modes topic.

### 3.3 Every firmware in the system: current versions and cross-version rules

The full version map is in §4.1. The rules that cause real-world failures:

1. **Betaflight App ↔ firmware.** App 2026.6.2 talks to Betaflight 4.3 to 2026.6 (MSP API 1.44–1.48) [S6]. A shop quad still on 4.2 needs the old App 10.10.0 (4.2–4.5.3) or a reflash [S4]. The App's main web address follows the current release; in December 2025 the team said older App releases would move to a separate address [S4].
2. **Backups ↔ firmware version.** Flashing wipes settings [S12]. Betaflight recommends full manual re-configuration after an update; pasting a saved backup is "usually OK" only when flashing the same point version [S12]. Oscar Liang: restore a backup only onto the same Betaflight version [S69]. 2026.6 removed several settings (the old `gps_rescue_velocity_p/i/d`, `gps_rescue_max_angle` and others), and a diff that contains `poshold_without_mag` "will be rejected on load" [S2].
3. **Built-in ELRS receivers ↔ radio.** Betaflight's flasher notes that SPI ELRS receivers must match the radio's major ELRS version [S12]. In 2026.6 the default build speaks V3; the ELRSV4 build flag makes it speak V4 and stops it talking to V3 radios [S2].
4. **ELRS radio module ↔ receivers.** 4.x is "Not compatible with ExpressLRS 3.x.x, 2.x.x, or 1.x.x"; 4.0 also dropped all STM32-based hardware and changed the internal file system, wiping custom options (back them up first) [S23]. The neighbouring radio-link dossier covers this in depth.
5. **ELRS Lua script ↔ EdgeTX.** The new ExpressLRS Lua tools need EdgeTX 2.12.1+ and ELRS 3.5.4+; older radios get a "legacy" configuration-only script [S24].
6. **EdgeTX ↔ radio hardware.** STM32F2-based radios stop at the 2.11 series, which is maintained alongside 2.12 [S82].
7. **INAV firmware ↔ INAV Configurator.** Major versions must match. For the 9 → 10 upgrade INAV says to use Backup Config / Restore Config in the flasher, because pasting `diff all` skips the automatic migration of renamed settings [S19]. INAV 9.1 has no incompatible settings, so a 9.0.x diff loads cleanly [S19].
8. **ESC firmware ↔ Betaflight.** RPM filtering needs bidirectional DShot from the ESC. Plain BLHeli_S cannot do it; Bluejay and AM32 can [S56][S13]. If bidirectional DShot is enabled and an ESC does not reply, the quad refuses to arm with the flag DSHOT_TELEM [S13].
9. **Walksnail air unit ↔ goggles.** Both must be on the latest firmware or OSD and temperature readings can fail; air units cannot be downgraded; 2025-built Goggles X can brick below 38.44.13 [S43][S45].
10. **DJI air unit ↔ goggles ↔ remote.** Updated through DJI Assistant 2, and DJI tells you to restart the air unit, remote and goggles after an update [S39]. INAV OSD support arrived in the March 2025 O4 firmware [S39].
11. **HDZero VTX ↔ goggles.** The goggles can flash the VTX through a programming cable [S47]. We found no published HDZero cross-version matrix (see §10).

### 3.4 What changed in Betaflight 2025.12 and 2026.6 that breaks older tutorials

**Betaflight 2025.12** (first final build 2025.12.1, 25 Dec 2025) [S3]:

- **Calendar versions.** "YYYY.M.PATCH going forward", about every six months [S1]. It is the release that would have been "4.6" [S66]. The App dropped its separate "10.x" numbering and now uses the firmware's version [S1][S4].
- **Web app.** The App became a Progressive Web App at app.betaflight.com that updates itself online and can be installed and used offline [S1][S4]. The first connection now goes through a browser permission step ("I can't find my USB device", then pick the port) [S4][S68].
- **Gyro alignment removed.** Only "board alignment" remains; Betaflight warns users to check alignment after updating if the quad flips [S1].
- **IST8310 compass address changed** from 0x0C to 0x0E [S1].
- New features: Altitude Hold, Position Hold, collision detection and auto-disarm on landing impact; RP2350 and APM32 processors [S1].

**Betaflight 2026.6** (first final build 2026.6.1, 2 Aug 2026; current 2026.6.2, 16 Sep 2026) [S3]:

- **Native apps are back.** Desktop installers for Windows, macOS and Linux and an Android APK are published at downloads.betaflight.com; the Android build can flash firmware over USB (DFU) on its own; an iOS app is in TestFlight and connects through the experimental "Betaflight Bridge" (an ESP32-S3 board that relays the FC's USB port over Wi-Fi) [S2][S5][S74].
- **Firefox.** Firefox 151 shipped Web Serial, and the App removed its Chromium-only check [S2][S9].
- **Blackbox Viewer** built into the App; the standalone Blackbox Explorer is feature-frozen and its repository is archived on 1 December 2026 [S2][S10].
- **Backups tab** with a Restore button and optional cloud backups (passkey or e-mail-code login); the flasher can restore a pre-flash backup automatically; "backup-on-flash" moved into the flasher's advanced settings [S2].
- **Flasher redesigned** into two sub-tabs (Board & Build, Flash) and shows each board's support status [S2][S12].
- **IIM-42652 gyro fix (breaking).** The chip was mis-configured as a ±4000 °/s sensor; corrected to ±2000 °/s. Betaflight: "This effectively doubles your existing PID gains", so owners "must reset and re-tune your PIDs after upgrading -- do not arm on your old tune" [S2]. The fix commit adds that failing to re-tune "may cause unstable flight on first arm" [S11]. Only boards whose CLI `status` names the IIM-42652 are affected.
- **Built-in ELRS defaults to V3**; V4 needs the ELRSV4 build flag (§3.3) [S2].
- **GPS Rescue rebuilt.** Old rescue tuning settings removed; a compass is only trusted after `set trust_mag = ON`; `poshold_without_mag` removed [S2].
- **Smaller changes that confuse old screenshots and CLI snippets:** the filter type BIQUAD now reads SVF; `d_max_advance` defaults to 0; Absolute Control removed; thrust linearisation rescaled; `gyro_hardware` replaced by `sensor_hardware`; Transponder tab removed; Virtual/Manual Connect hidden unless Expert Mode is on; only one UART can be Serial RX; new Board Alignment Wizard and an experimental Autotune tab [S2].
- **Presets lag behind releases.** Presets are filtered by firmware version [S80]. VTX-table presets only gained 2025.12 and 2026.6 tags on 20 Aug 2026, eight months after 2025.12 [S71]. A tutorial that says "apply preset X" may therefore show nothing on your version.

**Known open bug (Nov 2026).** On Betaflight (reports mostly from 4.4 on, but the cause goes back to 2017 and hits F7, H7 and G4 boards most; F4 is safer, not immune), if GPS is enabled on a UART in the Ports tab but the GPS is missing, mis-wired or on the wrong baud rate, the FC can freeze in flight and stay frozen until the battery is unplugged [S76]. The fix was merged on 21 Sep 2026 for 2026.12 [S77], after 2026.6.2 was released (16 Sep 2026) [S3]. Until then: enable GPS in Ports only if a working GPS is wired to that UART, and do not arm if the GPS OSD elements are missing [S76]. The developer write-up (updated 18 Aug 2026) says the underlying cause is not fixed in any release, so the advice stands on every version [S76]. Joshua Bardwell publicised it on 21 Sep 2026 [S78].

### 3.5 A firmware-update policy for beginners

**When not to update.**

- **A new ready-made quad.** Betaflight's own documentation says: "Resist the urge to flash your flight controller with the latest firmware right away", because flashing wipes the maker's configuration [S58]. Oscar Liang: if the quad flies fine, or you cannot yet configure Betaflight from scratch, hold off [S66].
- **When the maker says so.** BetaFPV tells Air75 II owners not to flash official Betaflight because of their substitute gyros [S72]. Makers may publish their own firmware and CLI files; those are flashed with "Load Firmware [Local]" and are supported by the maker, not by Betaflight [S59][S72].
- **Just before a trip or a scenic flight.** (Advice, not a sourced rule: never fly a fresh update for the first time at an important location.)
- **Release candidates and nightly builds.** These are for testers; keep "Show release candidates" off [S12][S66].

**When an update is worth it.**

- A version mismatch forces it: for example a new ELRS 4 radio with an ELRS 3 receiver [S23].
- A safety fix applies to you: Bluejay 0.20.0 users are told to move to 0.21.0 [S33]; the GPS-port freeze fix arrives in 2026.12 [S77].
- You need a feature you will actually use, and the release notes do not list breaking changes for your hardware [S2].

**How to back up (before any change).**

1. Download the maker's CLI dump or firmware for your exact model if they offer one [S72].
2. Save a Betaflight backup: Presets tab "Save backup" (equivalent to `diff all`), the 2026.6 Backups tab, or `diff all` in the CLI and "Save to file". Open the file and check it is not empty [S69][S2].
3. Note the firmware version and target from the Setup tab or `version` [S66][S68], and take screenshots of the Ports tab [S69].
4. For the radio: back up the SD card (or use EdgeTX Buddy's backup) before updating EdgeTX [S30][S82].

**A safe Betaflight update procedure** (based on [S12][S55][S66][S68]):

1. Props off (DJI gives the same advice for its air-unit updates); no battery needed for flashing [S40][S68].
2. Use Chrome or Edge on a computer you control, and a USB **data** cable ("some charging cables have only the power pins connected") [S55].
3. Read the release notes for warnings about your hardware (§3.4) [S2].
4. Flasher: Expert Mode off, release candidates off, Auto-detect the board, choose the newest release, choose your receiver protocol and the options you use (GPS only if you have one), "Load Firmware [Online]", then "Flash Firmware" [S12]. Keep "Full chip erase" on [S12][S66].
5. If flashing fails: put the board in DFU mode (hold BOOT while plugging in, or type `bl` in the CLI); on Windows install the WinUSB driver; unplug receivers and GPS [S55][S66][S67].
6. Afterwards: calibrate the accelerometer, set the motor protocol, and re-configure by hand (paste a backup only if it came from the same version) [S12][S66]. Check every setting, and make the first flight cautious, in a safe place [S12].

**The same habits for other parts:** update ELRS radio and receivers as a pair [S23]; update Walksnail goggles and air unit together [S43]; never cut power during goggle or VTX updates (DJI says do not unplug; Walksnail and HDZero warn of bricking) [S41][S44][S48].

### 3.6 "Board not detected" traps

| Symptom | Likely cause | Fix | Sources |
|---|---|---|---|
| Nothing happens when the USB cable is plugged in, though LEDs light | Charge-only cable | Use a known data cable (test it with a phone) | [S55][S56] |
| App shows the wrong device, or none | Cable plugged into the DJI air unit or the radio instead of the FC | Plug into the flight controller's USB port | [S56][S68] |
| Port never appears in the browser | First-time permission not given | Choose "I can't find my USB device" and pick the port in the browser dialog | [S4][S68] |
| "Failed to open serial port" | Another program holds the port (another configurator, 3D-printer software, another browser tab) | Close other apps; replug; reboot | [S56][S67] |
| Connects, but flashing fails or hangs at "Initiating reboot to bootloader" (Windows) | Missing or wrong DFU driver (e.g. a Thrustmaster/Guillemot driver claiming the STM32 bootloader) | Install WinUSB with Zadig or ImpulseRC Driver Fixer; remove the Guillemot driver | [S55][S67] |
| Board will not enter DFU, or flashing starts and stalls | A receiver or GPS on UART1/UART3 "hijacks" the bootloader | Unplug peripherals, or switch the radio off so the receiver stays silent | [S57][S13][S67] |
| AT32 board not recognised | Needs Artery's own drivers; ImpulseRC Driver Fixer only handles STM32 | Install Artery VCP and DFU drivers | [S67] |
| Port appears and vanishes (Linux) | ModemManager grabs it, or missing dialout/udev permissions | Disable ModemManager; add user to dialout/plugdev; add udev rules | [S55] |
| COM port gone after a settings change | HID joystick mode took over the USB port | Enable "Show all serial devices" in options | [S56] |
| App refuses the board | Firmware older than 4.3 | Use App 10.10.0 or reflash | [S6][S4] |
| Works at home, not on the office laptop | Admin policy blocks Web Serial/WebUSB or USB devices | Use a personal device; ask IT (§3.8) | [S61][S62][S63] |
| Chromebook stops seeing the FC until reboot | ChromeOS reconnection quirk (one community report) | Reboot, or use the Android APK | [S75] |
| Sensors missing after a flash | Wrong target, or a gyro not supported by that firmware | Re-flash the right target or the maker's firmware | [S56][S66][S72] |

### 3.7 Settings to leave alone in year one

- **PIDs and filters.** The default tune "works very well for a wide range of FPV drones"; rates and expo are the only tuning a beginner needs to touch [S68]. (After an IIM-42652 update the advice is the opposite: reset to defaults [S2].)
- **Looptime and DShot speed.** Keep the board's default; Betaflight's rated settings are 4 kHz with DShot300 on F405/F722/G4/AT32 and 3.2 kHz on BMI270 boards [S13][S68].
- **Flasher expert options.** Keep "Full chip erase" on, "Flash on connect" off ("Hazardous"), release candidates off, and leave Custom Defines and Pull Request fields alone [S12].
- **CLI dump sections.** "Do not copy and paste data from the profiles or master sections of a dump unless you know what you are doing" [S12].
- **Board alignment.** Change it only if the FC is physically rotated; use the 2026.6 wizard [S2][S64].
- **Compass trust and autopilot.** Leave `trust_mag` OFF unless the compass is verified; never arm with AUTOPILOT [S2].
- **ELRSV4 build flag.** Only set it if your radio runs ELRS 4 [S2].
- **GPS in the Ports tab.** Enable it only when a GPS is actually wired to that UART [S76].
- **Bidirectional DShot.** Leave it as the maker set it; enabling it on ESCs that cannot reply blocks arming [S13].
- **ESC firmware.** Do not cross-flash BLHeli_32 to AM32 or experiment with ESC timing in year one; the AM32 move is one-way and needs an ST-Link for the bootloader [S33][S36].

### 3.8 The minimum device for each task, phone-only learners and managed laptops

The dated task-by-device table is §4.3. In short:

- **A personal Windows 10/11 laptop or a Mac does everything**, including the jobs that only have desktop software: DJI Assistant 2 (air-unit activation and updates; Windows/macOS only), ExpressLRS Configurator, INAV Configurator and HDZero's programmer [S38][S24][S73][S47].
- **Linux** does everything except DJI Assistant 2 and HDZero's Windows programmer and recovery tool (Linux can still update an HDZero VTX through the goggles); it needs the udev and group settings from Betaflight's guide [S55][S38][S47][S48].
- **ChromeOS** can run the browser tools because Chrome includes Web Serial and WebUSB [S7][S83]. Betaflight does not document ChromeOS, one user reports a reconnect quirk [S75], and there is no DJI Assistant for it [S38].
- **An Android phone** became a real option in 2026: the Betaflight App APK configures, backs up and (since 2026.6) flashes over a USB-OTG cable [S2][S5]; Chrome for Android has had Web Serial since version 148 [S8]; the SpeedyBee app adds Bluetooth or Wi-Fi-adapter access, Blackbox analysis and BLHeli_S flashing [S51][S54]. It still cannot activate a DJI O4 [S40], and neither EdgeTX nor ExpressLRS documents a phone-based flashing method [S29][S25]. ELRS's Wi-Fi page accepts uploads from a phone, but the firmware file must be built on a computer or in the Web Flasher first [S25].
- **An iPhone** has no USB serial access and no Web Serial or Web Bluetooth in Safari [S2][S7]. It can change settings through the SpeedyBee app over Bluetooth (FC with built-in Bluetooth, or SpeedyBee Adapter 3, about US$38; UNCERTAIN, see §4.5) and flash only through a SpeedyBee Wi-Fi adapter [S51][S52]. App Store reviewers report dropped characters when long CLI outputs (e.g. `diff all`) pass through the app (Tier C) [S53]. Betaflight's own iOS app is a TestFlight beta that needs a self-built Betaflight Bridge [S2][S74].
- **The radio needs no computer for model set-up.** EdgeTX's menus and the ExpressLRS Lua script on the radio set up models, binding, packet rate, power and Wi-Fi mode [S27][S31].

**Employer-managed laptops.** Several company controls collide with FPV tools:

1. Driver installs need administrator rights. Zadig triggers a Windows elevation (UAC) prompt [S60], and Windows DFU flashing often needs the WinUSB driver [S55]. Configuring over plain USB usually needs no driver on Windows 10+ [S56].
2. Browser policies can switch off Web Serial (DefaultSerialGuardSetting = BlockSerial) and WebUSB (DefaultWebUsbGuardSetting = BlockWebUsb) in Edge and Chrome [S61][S62].
3. Endpoint security can block USB devices, removable storage and Bluetooth [S63]. This affects SD-card-style updates and "USB Storage" radio modes.
4. Installing unsigned apps such as INAV Configurator triggers warnings [S73].

The honest advice is not to work around company controls: ask IT, or use a personal device. The cheapest complete set-up is any personal laptop (even second-hand) plus a data cable; an Android phone with an OTG adapter is a good field companion.

### 3.9 How to spot an outdated tutorial

Treat a tutorial as **outdated for details** if any of these apply (each item traces to a change in §3.4):

- It says "Betaflight Configurator 10.x", "Chrome app", or that installers have disappeared (they returned in 2026.6) [S4][S5][S70].
- Its Betaflight version starts with "4." (pre-December 2025), or it shows 2025.12 screens for a 2026.6 board (the header bar and flasher layout changed) [S1][S2].
- It sends you to blackbox.betaflight.com as the current viewer [S10].
- It sets `gps_rescue_velocity_*`, `gps_rescue_max_angle` or `poshold_without_mag` [S2].
- It says Firefox can never work (probably still true for DFU flashing, because Firefox lacks WebUSB, but false for connecting since Firefox 151), or suggests Safari [S7][S9].
- It flashes or updates BLHeli_32 with BLHeliSuite32, or treats BLHeli_32 as the safe default [S13][S36].
- It installs STM32 VCP drivers on Windows 10/11 as a first step [S56].
- It mixes ELRS 3 and ELRS 4 instructions without saying which major version applies [S23].
- It is undated. Prefer pages that show "updated" dates and edit histories, as Oscar Liang's do [S64][S66].

## 4. Data tables

### 4.1 Version map: every firmware in a typical FPV system (15 Nov 2026)

| Device / firmware | Latest stable | Also current | Update tool(s) | Cross-version rule | Sources |
|---|---|---|---|---|---|
| FC: Betaflight | 2026.6.2 (16 Sep 2026) | 2025.12.5, 4.5.5 (28 Jun 2026); 2026.12 in development | Betaflight App 2026.6.2 (web, desktop, Android) | App accepts 4.3–2026.6; restore backups only onto the same version | [S3][S5][S6][S12] |
| FC: INAV | 9.1.0 (9 Jul 2026) | 10.0.0-RC2 (29 Sep 2026) | INAV Configurator 9.1.1 (Win/macOS/Linux) | Firmware and Configurator majors must match | [S19][S73] |
| FC: ArduPilot (Copter) | 4.7.3 (19 Nov 2026) | — | Ground-station software | Over 1 MB; reduced builds on 1 MB boards | [S20][S21] |
| ESC: Bluejay (8-bit) | 0.21.0 (19 Jul 2024) | 0.21.1-RC1 (test) | esc-configurator.com via FC passthrough | Gives BLHeli_S hardware bidirectional DShot | [S32][S33] |
| ESC: AM32 (32-bit) | 2.21 (12 Aug 2026) | 2.22 pre-release (7 Nov 2026) | AM32 config tool ≥1.96, am32.ca, esc-configurator.com | Converting from BLHeli_32 is one-way | [S34][S35][S33][S36] |
| ESC: BLHeli_32 | Frozen since 2024 | — | BLHeliSuite32 (settings only) | Cannot be re-flashed | [S13][S36] |
| Receiver / TX module: ExpressLRS | 4.1.0 (17 Jul 2026) | 3.6.4 (8 Jun 2026) for 3.x | ELRS Configurator 1.8.5, Web Flasher, Wi-Fi page | Same major version on both ends | [S22][S23][S24][S26] |
| Built-in (SPI) ELRS in Betaflight | Part of Betaflight 2026.6 | — | Betaflight flasher (ELRSV4 flag) | V3 by default | [S2] |
| Radio: EdgeTX | 2.12.5 (17 Oct 2026) | 2.11.8 (10 Oct 2026) for F2 radios | EdgeTX Buddy (Chromium) or SD-card bootloader | F2 radios stop at 2.11 | [S28][S29][S82] |
| Video: DJI O4 / O4 Wide | v01.00.0400 (25 Jun 2026) | O4 Pro v01.00.07.00 (2 Jul 2026) | DJI Assistant 2 v2.1.42 (Win/macOS) | Restart air unit, goggles and remote after updating | [S38][S39] |
| Video: DJI Goggles 3 / N3 | v01.00.1600 / v01.00.1300 (20 Oct 2026) | — | DJI Assistant 2; DJI Fly with Avata 2/Neo | — | [S41][S42] |
| Video: Walksnail Avatar | 39.44.20 (Nov 2026) | Ascent (separate system) V18.21.10 | microSD card (goggles/VRX); update cable (air unit) | Air and ground both latest; no air-unit downgrade | [S43][S44][S45][S46] |
| Video: HDZero | Goggle 2 Rev 20250715; VTX Rev 20240923 (official downloads) | Open-source goggle v9.6.0-rc1 (24 Aug 2026); VTX v1.8.0-rc1 (10 Mar 2026) | SD card (goggles); goggles' FW port or HDZero Programmer (VTX) | Not published (see §10) | [S49][S50][S47][S48] |

### 4.2 Processor classes (manufacturer and Betaflight data)

| Class | Example parts | Clock | Flash | Betaflight 2026 view | Sources |
|---|---|---|---|---|---|
| STM32 F4 | F411, F405 | 100 MHz (F411), 168 MHz (F405) | 512 KB (F411), 1 MB (F405) | Fine for budget 4-motor boards; F411 not accepted for new designs | [S13][S14][S16] |
| STM32 F7 | F722, F745 | 216 MHz | 512 KB (F722), 1 MB (F745) | Fine for 4-motor boards; F722 compiled smaller to fit | [S13][S15] |
| STM32 G4 | G474 | 170 MHz | 512 KB | Preferred for small/budget boards | [S13][S64] |
| STM32 H7 | H743 | 480 MHz | 2 MB | Preferred for high IO | [S13][S64] |
| Artery AT32 | AT32F435G/M | 288 MHz | 1 MB / 4 MB | Preferred for small/budget boards | [S13][S64] |
| Raspberry Pi | RP2350A/B | — | External 4–8 MB | Preferred for small/budget boards; pixel OSD | [S13][S2] |

### 4.3 Task-by-device table (as of 15 November 2026)

Key: **Yes** = documented and works; **Caveat** = works with the condition stated; **Likely** = should work from browser capabilities but is not documented; **No** = not possible or no tool exists.

| Task | Windows | macOS | Linux | ChromeOS | Android | iOS |
|---|---|---|---|---|---|---|
| Configure Betaflight (ports, receiver, modes, OSD) | Yes: app.betaflight.com in Chrome/Edge, or desktop app [a] | Yes [a] | Caveat: add user to dialout group [b] | Likely: web app in Chrome; one reconnect-quirk report [c] | Yes: Betaflight App APK over OTG; SpeedyBee app [d] | Caveat: SpeedyBee app via Bluetooth or a SpeedyBee Wi-Fi adapter only [e] |
| Back up / restore settings | Yes: Backups/Presets tab or `diff all` [f] | Yes [f] | Yes [f] | Likely [c] | Yes: App 2026.6 file picker [d] | Caveat: SpeedyBee CLI; check the saved file [e] |
| Flash FC firmware (Betaflight) | Caveat: DFU may need WinUSB driver (admin) [g] | Yes: no drivers [h] | Caveat: udev rule [b] | Likely (Chrome has WebUSB) [c] | Yes: App 2026.6 DFU over USB; SpeedyBee via Adapter 2/3 [d] | Caveat: only via SpeedyBee Wi-Fi adapter or Wi-Fi FC [e] |
| Flash FC firmware (INAV) | Yes: INAV Configurator [i] | Yes [i] | Yes [i] | Not documented | Caveat: SpeedyBee app [d] | Caveat: SpeedyBee Wi-Fi adapter [e] |
| View blackbox logs | Yes: Blackbox Viewer tab [j] | Yes [j] | Yes [j] | Likely [j] | Yes: App; SpeedyBee analyser [d] | Caveat: SpeedyBee + Adapter 3 [e] |
| Flash/configure ESCs (Bluejay, AM32, BLHeli_S) | Yes: esc-configurator.com, am32.ca [k] | Yes [k] | Yes [k] | Likely [k] | Caveat: works on "a majority" of phones via WebUSB; SpeedyBee BLHeli_S flasher [k][d] | Caveat: SpeedyBee app only; iOS feature set not confirmed [e] |
| Set up radio models, binding, ELRS options | Yes on the radio itself; no computer needed [l] | Same | Same | Same | Same | Same |
| Update EdgeTX | Caveat: Buddy (may need STM32 driver) or SD card [m] | Yes [m] | Yes: SD-card method [m] | Likely: Buddy is Chromium-based [m] | No documented method [m] | No documented method [m] |
| Update ExpressLRS (radio module, receivers) | Yes: Configurator 1.8.5 or Web Flasher [n] | Yes [n] | Yes [n] | Likely: Web Flasher [n] | Caveat: Wi-Fi page upload only, with a file built elsewhere [n] | Caveat: same as Android [n] |
| Activate / update DJI O4 air unit | Yes: DJI Assistant 2 [o] | Yes [o] | No [o] | No [o] | No (manual lists Assistant only) [o] | No [o] |
| Update DJI Goggles 3 / N3 | Yes: DJI Assistant 2 [p] | Yes [p] | No | No | Caveat: DJI Fly, when used with DJI Avata 2/Neo [p] | Caveat: as Android [p] |
| Update Walksnail goggles and air unit | Yes: card reader / update cable [q] | Yes [q] | Likely (file copy) [q] | Likely (file copy) [q] | Not documented | Not documented |
| Update HDZero goggles and VTX | Yes: SD card; official programmer and emergency tool are Windows programs [r] | Yes: SD card; community Mac programmer tool [r] | Yes: SD card [r] | Likely (file copy) [r] | Not documented | Not documented |

Notes: [a] [S4][S5][S56] · [b] [S55] · [c] [S7][S83][S75] · [d] [S2][S5][S51][S54] · [e] [S51][S52][S53][S7] · [f] [S2][S69] · [g] [S55][S60][S67] · [h] [S12] · [i] [S73][S19] · [j] [S2][S10] · [k] [S33][S35] · [l] [S27][S31] · [m] [S29][S30][S82] · [n] [S24][S25][S26] · [o] [S38][S40] · [p] [S41] · [q] [S44][S45] · [r] [S47][S48].

**Minimum kit:** a personal Windows or macOS laptop with Chrome or Edge; one USB data cable per connector type (USB-C and micro-USB), plus a USB-A/USB-C adapter (Walksnail specifies a USB-A-to-USB-C data cable for air-unit updates [S45]); internet access for cloud builds and DJI activation [S12][S40]. Optional: an Android phone with an OTG adapter for field changes.

### 4.4 Where to read the installed firmware version

| Device | Where | Sources |
|---|---|---|
| Betaflight FC | Setup tab (firmware version and target), or CLI `version` / `status` | [S66][S68] |
| ExpressLRS module / receiver | Version line at the bottom of the ExpressLRS Lua script on the radio | [S27] |
| EdgeTX radio | Radio settings → Version (shows module/receiver versions too) | [S31] |
| Walksnail goggles / VRX | Settings > Device > Device Information | [S44] |
| HDZero goggles | Main menu > Firmware > Current version | [S48] |
| DJI air unit / goggles | DJI Assistant 2 firmware page | [S40][S41] |
| ESCs | ESC Configurator after connecting through FC passthrough | [S33] |

### 4.5 Indian price snapshot: SpeedyBee FCs at Robu.in (15 Nov 2026, incl. GST)

| Listing | ₹ | Note | Source |
|---|---|---|---|
| SpeedyBee F405 V4 BLS 60A 30×30 stack | 7,473 | BLHeli_S ESC (can run Bluejay) | [S79] |
| SpeedyBee F7 V3 BL32 50A 30×30 stack | 9,128 | BLHeli_32 ESC: frozen firmware | [S79][S13] |
| SpeedyBee F405 40A Bluejay 25.5×25.5 AIO | 6,899 | Bluejay preinstalled | [S79] |
| SpeedyBee F405 WING MINI | 3,773 | Fixed-wing FC | [S79] |

Single-retailer snapshot. Re-checked on 27 Nov 2026: the prices are unchanged, but all four listings show **Out of Stock** on Robu.in, so do not treat them as buyable. For comparison, the SpeedyBee Adapter 3 page shows US$38.48 on 27 Nov 2026; the US$35.99 low end quoted earlier could not be re-found (UNCERTAIN) [S52].

## 5. India-specific notes

- **Old firmware in shop stock.** Indian listings in November 2026 still include a BLHeli_32 stack (SpeedyBee F7 V3 BL32 at ₹9,128 on Robu.in, out of stock on 27 Nov 2026) [S79]. Its ESC firmware can never be updated [S13][S36]. Another listing still describes the Jumper T-Lite V2 as an "OpenTX" radio [S84]. None of the listings we sampled gives firmware version numbers, so check every version on arrival with the screens in §4.4. Pay particular attention to the ELRS major version on the radio and on every receiver [S23].
- **Internet at the flying field.** Betaflight's flasher builds firmware online [S12], and DJI's activation needs a DJI account log-in [S40]. Do these jobs at home. The Betaflight web app works offline once installed [S4], and a built firmware file can be saved for offline flashing [S12].
- **Power interruptions.** DJI says never to unplug a device during an update [S41]; Walksnail and HDZero warn that a power loss mid-update can brick the device [S44][S48]. Flash from a charged laptop on battery rather than from a desktop on unstable mains.
- **Heat.** Walksnail recommends a fan on the air unit while flashing because long operation can trigger thermal protection [S45]. In an Indian summer, do bench work under a fan.
- **Language.** The Betaflight App ships 26 interface languages, none of them Indian (no Hindi, Tamil, Bengali and so on) [S81]. Teaching material should explain the English labels.
- **The App's new "Preflight" airspace panel is not Indian airspace law.** Its NOTAM and airspace data come from the FAA, OpenAIP or EUROCONTROL [S2]. It is not India's DigitalSky map; see the airspace-map topic.
- **Phone-first learners.** In 2026 an Android phone can configure, back up and flash Betaflight [S2][S5], but DJI O4 activation still needs Windows or macOS [S40].

## 6. Misconceptions & beginner pitfalls

| Myth | Reality | Sources |
|---|---|---|
| "Always run the latest firmware." | Betaflight itself says resist flashing a new quad; flashing wipes the maker's setup | [S58][S66] |
| "Betaflight 4.6 is next." | There is no 4.6: 4.5 was followed by 2025.12 and 2026.6 | [S1][S66] |
| "You must download Betaflight Configurator." | Use app.betaflight.com; installers returned in 2026.6 as optional | [S4][S5] |
| "Any browser works." | Safari never has; Firefox 151+ connects but lacks WebUSB for DFU flashing; Brave "may not work reliably" | [S7][S9][S4] |
| "Restore my old backup after updating and I'm done." | Only onto the same version; 2026.6 rejects some old settings | [S12][S2][S69] |
| "An F7 flies better than an F4." | Little real difference; UARTs, gyro and BECs matter more | [S64] |
| "F722 is roomier than F405." | F722 has 512 KB of flash, half the F405's 1 MB | [S13][S15][S16] |
| "Any 9 V pad can power my HD video." | Check current too: O4 Pro needs ≥13.5 W | [S64][S40] |
| "Any USB cable will do." | Charge-only cables power the board but carry no data | [S55] |
| "A built-in ELRS receiver works with any ELRS radio." | Betaflight's SPI receiver speaks V3 unless built with ELRSV4 | [S2] |
| "BLHeli_32 is the premium choice." | Frozen since 2024; prefer AM32 or Bluejay | [S13][S36][S37] |
| "Turning on GPS in Ports is harmless even without a GPS." | It can freeze the FC in flight (fix due in 2026.12) | [S76][S77] |
| "Betaflight 2026.6 can fly waypoint missions." | Its autopilot is simulation-only and must not be armed | [S2] |
| "My iPhone can do everything a laptop does." | No USB serial on iOS; only SpeedyBee over Bluetooth/Wi-Fi hardware | [S7][S51][S2] |

## 7. Uncertainty, disagreements, fast-changing items

- **Direction of the IIM-42652 change.** Betaflight states the fix "effectively doubles" existing PID gains [S2][S11]. Our reading of the code diff (derived, not a published statement): before the fix the firmware multiplied raw gyro counts by the ±4000 °/s scale while the chip ran at ±2000 °/s [S11], so it reported rotation at twice the true rate. After the fix, the same rate settings produce rotations up to twice as fast as before, and the loop gain of an old tune changes by a factor of two. Whether an old tune now feels too strong or too weak depends on how it was made. The practical rule does not change: reset to defaults (or the maker's 2026.6 preset), re-check rates, and hover-test. Flagged for the fact reviewer.
- **Browser advice conflicts.** Betaflight's App page (written for 2025.12.1) still says a Chromium desktop browser is required and that Brave may misbehave [S4]. The 2026.6 notes say Firefox 151+ works [S2]. Oscar Liang (Nov 2025) says Firefox and Opera are incompatible [S66], but in March 2026 he lists Brave as fine [S70]. The EdgeTX manual lists Brave and Opera as Chromium options [S29]. MDN data show Firefox lacks WebUSB [S7], so DFU flashing in Firefox probably fails (inference). Safe advice: Chrome or Edge.
- **Driver advice conflicts.** Betaflight's flasher page says macOS and Windows "do not need any drivers" [S12], while its USB Flashing guide, its Firmware Installation page and Oscar Liang describe the Windows WinUSB step for DFU [S55][S58][S67]. The Firmware Installation page also contains outdated Windows 8 and CP210x instructions [S58].
- **SpeedyBee flashing over OTG.** Oscar Liang says the SpeedyBee app can flash firmware over an Android OTG cable [S67]; SpeedyBee's own comparison table says OTG cannot upgrade FC firmware [S52]. We follow the manufacturer. The Betaflight Android App now flashes over USB anyway [S2].
- **Fast-changing items.** Betaflight 2026.12 is due around December 2026 (six-month cadence) [S1] and should include the GPS fix [S77]. INAV 10.0 stable is "planned for December" [S19]. The Betaflight iOS app and Bridge are experimental [S2][S74]. Blackbox Explorer will be archived on 1 Dec 2026 [S10]. The ICM-42688 shortage keeps bringing new gyros onto boards [S72][S13].
- **ChromeOS.** Not documented by Betaflight, ExpressLRS or EdgeTX; our "Likely" ratings come from browser-capability data [S7][S83] plus one community report [S75].

## 8. Teaching hooks

- **"The drone is a band, the firmware are the musicians."** Each part (FC, ESC, receiver, radio, video) has its own firmware, and they must play from the same sheet (matching major versions). Widget idea: a "compatibility checker" where the learner picks the version on each device and the widget flags mismatches using the rules in §3.3 (e.g. ELRS major_TX ≠ major_RX → "no link"; Betaflight SPI V3 versus radio V4 → "no link"; App 2026.6 with firmware below 4.3 → "App refuses").
- **Flash-size bucket.** Show 512 KB and 1 MB as two buckets and drag features into them (GPS, LED strip, OSD, receiver protocol). Teaches why F411/F722 cloud builds must leave things out [S13].
- **UART budget sheet.** Inputs: receiver, digital VTX OSD, GPS, ESC telemetry, built-in Bluetooth. Output: UARTs needed versus available (F411 ≤3, F405 ≤6, F722 ≤8 at the processor level) [S14][S15][S16][S64].
- **BEC power calculator.** Formula P = V × I; compare the BEC's rating with the device's need (O4 ≥10 W; O4 Pro ≥13.5 W) [S40].
- **"Is this tutorial stale?" quiz.** Show snippets (Configurator 10.9, `gps_rescue_velocity_p`, BLHeliSuite32 flashing, blackbox.betaflight.com) and ask which are outdated, with the reason from §3.9.
- **Interactive device matrix.** The learner selects their device (Windows, Mac, Linux, Chromebook, Android, iPhone, work laptop) and their gear (DJI/Walksnail/HDZero/analog, ELRS radio). The widget lists what they can and cannot do, with the "needs a computer once" items highlighted (§4.3).
- **Diagram.** The update "safety funnel": Should I update? (reason?) → Back up → Read notes → Cable/browser → Flash → Re-configure → Bench test with props off → Gentle hover.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Flight Controller Explained: How to Choose the Best FC — Oscar Liang | https://oscarliang.com/flight-controller/ | article | 2026-10-31 (updated Nov 2026) | beginner | EXCELLENT | Board anatomy: UARTs, BECs, OSD chip, gyros, AIO vs stack, MCU table | Affiliate links; product picks are not India-priced |
| R2 | Flight Controller Firmware: Betaflight vs INAV vs ArduPilot — Oscar Liang | https://oscarliang.com/fc-firmware/ | article | 2026-08-07 | beginner | EXCELLENT | Which firmware, and why | Little on version mechanics |
| R3 | Betaflight 2026.6 Release Notes — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 (2026.6) | intermediate–deep | EXCELLENT (for teachers) | Authoritative list of changes and warnings (IIM-42652, ELRS V3/V4, Blackbox Viewer, apps) | Too dense for beginners; we must digest it |
| R4 | Firmware Flasher Tab — Betaflight docs | https://betaflight.com/docs/wiki/app/firmware-flasher-tab | docs | undated, current (board statuses Sep 2026) | beginner–intermediate | GOOD | Official flashing procedure, Full chip erase, board status | Screenshots and examples partly from 4.4/4.5 era |
| R5 | USB Flashing — Betaflight docs | https://betaflight.com/docs/wiki/guides/current/USB-Flashing | docs | undated, current | intermediate | GOOD | DFU mode, Windows WinUSB, Linux udev, charge-only cables | Reference-style |
| R6 | Troubleshooting — Betaflight docs | https://betaflight.com/docs/wiki/getting-started/troubleshooting | docs | undated | beginner | GOOD | "No COM port", arming flags, OSD issues | Some 4.4-era wording |
| R7 | Betaflight App page — Betaflight docs | https://betaflight.com/docs/wiki/app | docs | Dec 2025 | beginner | GOOD (partly dated) | Why the web app, how to connect, App/firmware compatibility | Predates 2026.6 (Firefox, native apps) |
| R8 | How to Fix FC Driver Issues — Oscar Liang | https://oscarliang.com/fc-driver-issues-flash-firmware/ | article | 2025-11-02 | beginner | EXCELLENT | Windows VCP/DFU drivers, AT32, Guillemot driver trap, macOS | Windows-centric; predates Android DFU in App 2026.6 |
| R9 | How to Flash and Update Betaflight Firmware — Oscar Liang | https://oscarliang.com/flash-update-betaflight/ | article | 2025-11-07 | beginner | GOOD (needs care) | "Should you update?", targets, build options | 2025.12-era UI; says Firefox incompatible; no Backups tab |
| R10 | How to Setup Betaflight … Beginners Masterclass — Oscar Liang | https://oscarliang.com/betaflight-firmware-setup/ | article | 2025-11-12 | beginner | GOOD | What to leave at default; first connection | Pre-2026.6 screenshots (belongs mainly to first-day-setup) |
| R11 | How to Backup & Restore Betaflight Configuration — Oscar Liang | https://oscarliang.com/backup-restore-betaflight-config/ | article | 2024-06-22 | beginner | OUTDATED (concepts still right) | `diff all` vs `dump`; same-version restore rule | Pre-2025.12; no Backups tab or cloud backup |
| R12 | Firmware Installation — Betaflight docs | https://betaflight.com/docs/wiki/getting-started/firmware-installation | docs | undated | beginner | AVOID except its opening caution | "Resist the urge to flash" warning | Old Windows 8, CP210x and "disable full chip erase" steps |
| R13 | Receivers: Typical Updating Steps — ExpressLRS | https://www.expresslrs.org/quick-start/receivers/updating/ | docs | undated (site current 2026) | beginner–intermediate | GOOD | Passthrough, UART and Wi-Fi update methods | Configurator-centric; radio-link topic owns depth |
| R14 | Installing and Updating EdgeTX — EdgeTX manual | https://manual.edgetx.org/installing-and-updating-edgetx | docs | 2026 (v2.12 manual) | beginner | GOOD | Buddy versus SD-card method, pros and cons | Assumes a computer |
| R15 | Avatar HD air unit / receiver update guides — Caddx wiki | https://wiki.caddxfpv.com/en/Avatar-HD-Series/Air-Unit/manual/How-upgrade | docs | 2026-08 | beginner | GOOD | Exact Walksnail steps, file names, no-downgrade rule | Brand-specific |
| R16 | VTX and Goggle firmware update — HDZero docs | https://docs.hd-zero.com/vtx-firmware-update.html | docs | undated, current | intermediate | GOOD | Goggle-port VTX flashing, programmer, recovery | Windows-centric recovery tools |
| R17 | DJI O4 Air Unit Series User Manual — DJI | https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf | PDF manual | 2026-06-25 | beginner | GOOD | Activation, firmware update, BEC power | Brief; DJI account required |
| R18 | ESC Configurator — stylesuxx | https://esc-configurator.com/ | interactive web tool | live (Nov 2026) | intermediate | GOOD (tool, not tutorial) | Flash and configure Bluejay/AM32/BLHeli_S | Labelled BETA; teaches nothing by itself |
| R19 | This bug crashes EVERY Betaflight FC — Joshua Bardwell | https://www.youtube.com/watch?v=FQlqHwXGB7Q | video (5 min) | 2026-09-21 | beginner | GOOD | Why GPS-port settings matter, with a real failure | One issue only |
| R20 | Critical Betaflight GPS Bug — Yaros FPV | https://yarosfpv.com/en/blog/betaflight-gps-crash/ | article | 2026-05-24 (upd. 2026-08-18) | beginner–deep | EXCELLENT | Clear prevention steps and pre-flight check | Single issue |
| R21 | Hardware Support and Getting Help — Betaflight docs | https://betaflight.com/docs/wiki/getting-started/hardware-support | docs | 2026-09 | beginner | GOOD | Who to ask for help; board status meaning | — |

**Link or build?** Existing material is excellent for single procedures, and teachers should **link** to the official docs and to Oscar Liang's FC and driver guides (R1, R2, R4, R5, R8, R13–R17). Nothing current pulls together **the 2025.12/2026.6 changes in beginner language**, a **single version map across FC, ESC, radio, link and video**, a **beginner update policy**, or the **task-by-device matrix** that includes phone-only, Chromebook and work-laptop users. None of the material is India-aware: offline field conditions, shop stock with old firmware, English-only tools. **We must build** those four pieces ourselves, and re-check them every Betaflight release (next: 2026.12).

## 10. Open questions

1. Is the Betaflight Android app published on Google Play? A Play pipeline exists [S2], but we only confirmed the APK on downloads.betaflight.com [S5].
2. Does Betaflight's web app flash (DFU) successfully in Chrome on ChromeOS, and in Chrome for Android 148+ without the native app? Not documented; untested by us.
3. Which current boards ship with the IIM-42652 gyro? We found no list.
4. HDZero has published no VTX-to-goggle firmware compatibility table, and its official download page (Goggle 2 Rev 20250715) lags the open-source releases (v9.6.0-rc1). We could not establish which build HDZero recommends in November 2026.
5. Can EdgeTX's SD-card method or Walksnail's card method be done from a phone with a card reader? Plausible, but not documented by either project.
6. Exact scope of the "ExpressLRS Configurator" feature in the SpeedyBee Android app (build files, or flash too?) [S54].
7. Indian retailers rarely state firmware versions; we sampled only a few listings, so we could not quantify how old typical shop stock is.
8. The shared web-search budget ran out during this session. Discovery relied on official sites, GitHub, linked pages and archives. Some video material (e.g. Joshua Bardwell's 2026.6 walkthroughs beyond R19) was not evaluated.

## 11. Sources

[S1] Betaflight 2025.12 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2025-12-Release-Notes
     Published/updated: 2025-12 (release) · Accessed: 2026-11-15 · Tier: A
     Supports: new calendar versioning "YYYY.M.PATCH", 6-month cadence; App is a PWA with the firmware's version; gyro alignment removed; IST8310 address change; Alt/Pos Hold; RP2350/APM32.

[S2] Betaflight 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 (2026.6 cycle) · Accessed: 2026-11-15 · Tier: A
     Supports: IIM-42652 ±4000→±2000 DPS fix "effectively doubles your existing PID gains"; ELRS V3 default, ELRSV4 flag; Blackbox Viewer; Backups tab; Android DFU; iOS TestFlight + Bridge; Firefox 151+; GPS Rescue rebuild; autopilot simulation-only; removed settings.

[S3] Betaflight firmware releases and tags — Betaflight (GitHub) — https://github.com/betaflight/betaflight/releases
     Published/updated: 2026-09-16 (latest) · Accessed: 2026-11-15 · Tier: A
     Supports: 2026.6.2 (16 Sep 2026) Latest; 2026.6.1 (2 Aug 2026); 2025.12.5 and 4.5.5 (28 Jun 2026); 2025.12.1 (25 Dec 2025); no 2026.12 tag.

[S4] Betaflight App — Betaflight docs — https://betaflight.com/docs/wiki/app
     Published/updated: written at 2025.12.1 release (Dec 2025) · Accessed: 2026-11-15 · Tier: A
     Supports: App 10.10.0 ↔ firmware 4.2–4.5.3; App 2025.12.1 ↔ 4.3–2025.12; Chromium browser with WebUSB/WebSerial; Brave may misbehave; connection methods; mobile browser = Bluetooth only.

[S5] Betaflight downloads — Betaflight — https://downloads.betaflight.com/
     Published/updated: generated 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: App 2026.6.2 released 2026-09-16 with Windows, macOS (Apple Silicon/Intel), Linux and Android downloads; nightly 2026.12.0; 10.10.0 dated 2024-04-28.

[S6] data_storage.js at tag 2026.6.2 — Betaflight App source (GitHub) — https://github.com/betaflight/betaflight-configurator/blob/2026.6.2/src/js/data_storage.js
     Published/updated: 2026-09-16 (tag) · Accessed: 2026-11-15 · Tier: A
     Supports: API_VERSION_ACCEPTED = 1.44.0; API_VERSION_MAX_SUPPORTED = 1.48.0.

[S7] MDN browser-compat-data: api/Serial.json, api/USB.json, api/Bluetooth.json — MDN (GitHub) — https://github.com/mdn/browser-compat-data
     Published/updated: main branch, fetched 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: Serial: Chrome 89, Chrome Android 148 (138–147 Bluetooth-only), Firefox 151, Safari none; USB: Chrome 61, not Firefox/Safari; Bluetooth: Chrome Android 56, not Safari/Firefox.

[S8] Chrome 148 release notes — Chrome for Developers — https://developer.chrome.com/release-notes/148
     Published/updated: stable 2026-05-05 · Accessed: 2026-11-15 · Tier: A
     Supports: "Web Serial API on Android … Now it is supported on Android."

[S9] Firefox 151.0 release notes — Mozilla — https://www.mozilla.org/en-US/firefox/151.0/releasenotes/
     Published/updated: 2026-05-19 · Accessed: 2026-11-15 · Tier: A
     Supports: Firefox can now manage microcontrollers via the Web Serial API.

[S10] Betaflight Blackbox Explorer repository README — Betaflight (GitHub) — https://github.com/betaflight/blackbox-log-viewer
     Published/updated: 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: moved into the App as Blackbox Viewer tab since 2026.6; "will be archived on 1 December 2026"; blackbox.betaflight.com frozen.

[S11] Commit 1c2c80e "fix(accgyro): IIM-42652 FSR/AAF …" (#15261) — Betaflight (GitHub) — https://github.com/betaflight/betaflight/commit/1c2c80e
     Published/updated: 2026-06-12 · Accessed: 2026-11-15 · Tier: A
     Supports: IIM-42652 moved from GYRO_SCALE_4000DPS to 2000DPS; "BREAKING CHANGE: IIM-42652 users must reset and re-tune PIDs".

[S12] Firmware Flasher Tab — Betaflight docs — https://betaflight.com/docs/wiki/app/firmware-flasher-tab
     Published/updated: undated (board statuses current Sep 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: flashing "will ALWAYS erase all previous configuration"; Full chip erase default ON; recommended re-configuration; board statuses; SPI ELRS versions must match; troubleshooting list.

[S13] Betaflight Flight Controller Manufacturer Design Guidelines, Version 3.0 — Betaflight — https://betaflight.com/docs/development/manufacturer/manufacturer-design-guidelines
     Published/updated: 2026-09-28 · Accessed: 2026-11-15 · Tier: A
     Supports: MCU flash table; "512 KB is the practical floor"; F411 not accepted for new designs; gyro recommendations; BLHeli_32 ceased 2024; DSHOT_TELEM; DFU-hijack UARTs; rated looptimes.

[S14] STM32F411 product page — STMicroelectronics — https://www.st.com/en/microcontrollers-microprocessors/stm32f411.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 100 MHz; 256–512 KB flash; 3× USARTs.

[S15] STM32F7x2 product page — STMicroelectronics — https://www.st.com/en/microcontrollers-microprocessors/stm32f7x2.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 216 MHz; 256–512 KB flash; four USARTs plus four UARTs.

[S16] STM32F405/415 product page — STMicroelectronics — https://www.st.com/en/microcontrollers-microprocessors/stm32f405-415.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 168 MHz; up to 1 MB flash; 6× USARTs.

[S17] INAV 7.0.0 release notes — INAV (GitHub) — https://github.com/iNavFlight/inav/releases/tag/7.0.0
     Published/updated: 2023 · Accessed: 2026-11-15 · Tier: A
     Supports: "INAV 7 is the last INAV official release available for F411 based flight controllers."

[S18] INAV 8.0.0 release notes — INAV (GitHub) — https://github.com/iNavFlight/inav/releases/tag/8.0.0
     Published/updated: 2024–2025 · Accessed: 2026-11-15 · Tier: A
     Supports: INAV 8 has no F411 targets; Geozones not available on STM32F722 "due to insufficient flash storage".

[S19] INAV releases (9.1.0, 10.0.0-RC1/RC2) — INAV (GitHub) — https://github.com/iNavFlight/inav/releases
     Published/updated: 2026-09-29 (RC2) · Accessed: 2026-11-15 · Tier: A
     Supports: 9.1.0 Latest (9 Jul 2026); stable 10.0 "planned for December"; Configurator majors must match; Backup/Restore Config migration; 9.1 no incompatible settings.

[S20] ArduPilot releases — ArduPilot (GitHub) — https://github.com/ArduPilot/ardupilot/releases
     Published/updated: 2026-10-14 · Accessed: 2026-11-15 · Tier: A
     Supports: Copter-4.7.2 and Plane-4.7.2 released 14 Oct 2026; re-checked 27 Nov 2026: Copter-4.7.3 released 19 Nov 2026 as stable.

[S21] Firmware Limitations on AutoPilot Hardware — ArduPilot docs — https://ardupilot.org/copter/docs/common-limited-firmware.html
     Published/updated: © 2024 (current docs) · Accessed: 2026-11-15 · Tier: A
     Supports: firmware "in some configurations exceeds 1 MB"; reduced firmware for affected boards.

[S22] ExpressLRS releases — ExpressLRS (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases
     Published/updated: 2026-07-17 · Accessed: 2026-11-15 · Tier: A
     Supports: 4.1.0 Latest (17 Jul 2026); 4.0.1 (12 May 2026); 3.6.4 (8 Jun 2026).

[S23] ExpressLRS 4.0.0 release notes — ExpressLRS (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.0.0
     Published/updated: 2026-02-06 · Accessed: 2026-11-15 · Tier: A
     Supports: "Not compatible with ExpressLRS 3.x.x, 2.x.x, or 1.x.x"; STM32 hardware dropped; flash filesystem change erases custom options.

[S24] ExpressLRS Configurator v1.8.5 release — ExpressLRS (GitHub) — https://github.com/ExpressLRS/ExpressLRS-Configurator/releases/latest
     Published/updated: 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: builds for Windows 8/10/11, macOS (arm64/x64), Linux; new Lua needs EdgeTX ≥2.12.1 and ELRS ≥3.5.4, legacy script otherwise.

[S25] Receivers — Typical Updating Steps — ExpressLRS docs — https://www.expresslrs.org/quick-start/receivers/updating/
     Published/updated: undated (site 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: passthrough/UART/Wi-Fi methods; Wi-Fi: build file in Configurator, connect to receiver AP, open 10.0.0.1, upload.

[S26] Installing the Configurator; ExpressLRS Web Flasher README — ExpressLRS — https://www.expresslrs.org/quick-start/installing-configurator/ ; https://github.com/ExpressLRS/web-flasher
     Published/updated: 2025-12-13 (docs page) · Accessed: 2026-11-15 · Tier: A
     Supports: two ways to flash (Configurator, Web Flasher); web flasher for ELRS 3.x+ via UART, Betaflight/EdgeTX passthrough, STLink, Wi-Fi.

[S27] The ExpressLRS Lua Script — ExpressLRS docs — https://www.expresslrs.org/quick-start/transmitters/lua-howto/
     Published/updated: undated (ELRS 4.0 era) · Accessed: 2026-11-15 · Tier: A
     Supports: runs from the radio's SYS/Tools menu; packet rate, power, Wi-Fi; "Version Line … indicates the firmware version".

[S28] EdgeTX releases — EdgeTX (GitHub) — https://github.com/EdgeTX/edgetx/releases
     Published/updated: 2026-10-17 · Accessed: 2026-11-15 · Tier: A
     Supports: v2.12.5 Latest (17 Oct 2026); v2.11.8 (10 Oct 2026).

[S29] Installing and Updating EdgeTX — EdgeTX User Manual — https://manual.edgetx.org/installing-and-updating-edgetx
     Published/updated: v2.12 manual ("last updated 10 months ago" ≈ Jan 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: Buddy needs a Chromium-based browser (Chrome, Edge, Brave, Opera) and STM32 drivers; bootloader method "does not rely on your computer for flashing".

[S30] Update from an earlier version of EdgeTX using the Bootloader — EdgeTX User Manual — https://manual.edgetx.org/installing-and-updating-edgetx/update-from-an-earlier-version-of-edgetx-using-the-bootloader
     Published/updated: ≈ Sep 2026 ("2 months ago") · Accessed: 2026-11-15 · Tier: A
     Supports: back up SD card via USB Storage mode; copy SD content and firmware .bin; flash from the radio's bootloader.

[S31] Version — EdgeTX User Manual — https://manual.edgetx.org/bw-radios/radio-settings/version.md
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Version screen shows firmware version; "Modules / RX Version" shows module/receiver versions.

[S32] Bluejay releases and tags — bird-sanctuary (GitHub) — https://github.com/bird-sanctuary/bluejay/releases
     Published/updated: 2024-08-13 (latest tag) · Accessed: 2026-11-15 · Tier: A
     Supports: v0.21.0 Latest (19 Jul 2024); v0.21.1-RC1 (13 Aug 2024); max-startup-power bug present up to 0.20.0.

[S33] ESC Configurator web app and README — stylesuxx — https://esc-configurator.com/ ; https://github.com/stylesuxx/esc-configurator
     Published/updated: live site Nov 2026; README undated · Accessed: 2026-11-15 · Tier: A
     Supports: supports BLHeli_S, Bluejay, AM32 via FC passthrough; 0.20.0 users "please upgrade to version 0.21.0"; Web Serial, WebUSB fallback on Android ("majority … but not all"); AM32 on BLHeli_32 needs ST-Link bootloader.

[S34] AM32 releases — am32-firmware (GitHub) — https://github.com/am32-firmware/AM32/releases
     Published/updated: 2026-11-07 (2.22 pre-release) · Accessed: 2026-11-15 · Tier: A
     Supports: 2.21 Latest (12 Aug 2026); "Must use offline config tool 1.96 or newer".

[S35] AM32 Configurator — AM32 project — https://am32.ca/
     Published/updated: v0.1.3 (live) · Accessed: 2026-11-15 · Tier: A
     Supports: updates via Betaflight passthrough; Multi_ESC config tool; online configurator.

[S36] The End of BLHeli_32 and The Future of ESC Firmware — Oscar Liang — https://oscarliang.com/end-of-blheli_32/
     Published/updated: 2024-06-03 · Accessed: 2026-11-15 · Tier: B
     Supports: BLHeli_32 shut down; existing ESCs work but cannot be flashed; "once you flash AM32, there's no going back to BLHeli32".

[S37] How to Choose the Best ESC for FPV Drones — Oscar Liang — https://oscarliang.com/esc/
     Published/updated: 2026-06-22 · Accessed: 2026-11-15 · Tier: B
     Supports: BLHeli_32 no longer in development; choose AM32 or Bluejay; performance difference minimal.

[S38] DJI O4 Air Unit Series — Downloads — DJI — https://www.dji.com/global/o4-air-unit/downloads
     Published/updated: 2026-09-22 (Assistant) · Accessed: 2026-11-15 · Tier: A
     Supports: DJI Assistant 2 (Consumer Drones Series) V2.1.42, Mac and Windows versions only; DJI Fly 1.21.18.

[S39] DJI O4 Air Unit Series Release Notes — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/RN/20260702/DJI_O4_Air_Unit_Series_Release_Notes_en.pdf
     Published/updated: 2026-07-02 · Accessed: 2026-11-15 · Tier: A
     Supports: O4 Pro v01.00.07.00 (2 Jul 2026); O4/O4 Wide v01.00.0400 (25 Jun 2026); restart all devices; INAV OSD support (Mar 2025).

[S40] DJI O4 Air Unit Series User Manual v1.0 — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf
     Published/updated: 2026-06-25 · Accessed: 2026-11-15 · Tier: A
     Supports: activation with DJI Assistant 2 and DJI account; unactivated ≤20 mW; firmware update via Assistant; BEC ≥10 W (O4), ≥13.5 W (O4 Pro).

[S41] DJI Goggles N3 Release Notes and User Manual — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/goggles-n3/RN/20261020/DJI_Goggles_N3_Release_Notes_EN.pdf ; https://dl.djicdn.com/downloads/DJI_Goggles_N3/DJI_Goggles_N3_User_Manual_en.pdf
     Published/updated: 2026-10-20 · Accessed: 2026-11-15 · Tier: A
     Supports: N3 v01.00.1300; update via DJI Fly (with DJI Neo/Avata 2) or DJI Assistant 2; don't unplug during update.

[S42] DJI Goggles 3 Release Notes — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/goggles-3/RN/20261020/DJI_Goggles_3_Release_Notes_EN.pdf
     Published/updated: 2026-10-20 · Accessed: 2026-11-15 · Tier: A
     Supports: Goggles 3 firmware v01.00.1600.

[S43] Avatar HD Firmware Release History — CADDXFPV Wiki — https://wiki.caddxfpv.com/en/Avatar-HD-Series/firmware-release-note
     Published/updated: 2026-09-08 · Accessed: 2026-11-15 · Tier: A
     Supports: V39.44.20 (2026.11) latest, re-checked 27 Nov 2026 (V39.44.18, 2026.06, was latest on 15 Nov); air unit and receiver must both be updated; Goggles X (Jan 2025+) not below 38.44.13.

[S44] Avatar HD Receiver Units upgrade — CADDXFPV Wiki — https://wiki.caddxfpv.com/en/Avatar-HD-Series/Receiver-Unit/manual/How-upgrade
     Published/updated: 2026-08-06 · Accessed: 2026-11-15 · Tier: A
     Supports: needs a computer, microSD card and card reader; exact filenames; ~10 minutes; don't cut power.

[S45] Avatar HD Air Unit upgrade — CADDXFPV Wiki — https://wiki.caddxfpv.com/en/Avatar-HD-Series/Air-Unit/manual/How-upgrade
     Published/updated: 2026-08-31 · Accessed: 2026-11-15 · Tier: A
     Supports: computer, update adapter cable, USB-A-to-USB-C data cable, fan; "The same or an older firmware version cannot be flashed"; ~3 minutes.

[S46] Download Center — CaddxFPV — https://www.caddxfpv.com/pages/download-center
     Published/updated: undated (lists 2026 firmware) · Accessed: 2026-11-15 · Tier: A
     Supports: Avatar 39.44.18 Stable; Ascent Firmware V18.21.10.

[S47] VTX Firmware Update Guide — HDZero docs — https://docs.hd-zero.com/vtx-firmware-update.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: HDZero VTX Programmer (Windows; community Mac utility); goggles flash VTX via FW port and programming cable.

[S48] Goggle Firmware Update — HDZero docs — https://docs.hd-zero.com/goggles-firmware-update.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: update from FAT32 SD card via Main menu | Firmware; ~3 minutes; emergency PhoenixCard Windows-only.

[S49] HDZero Download page — HDZero — https://www.hd-zero.com/document
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Goggle 2 Rev 20250715; VTX Rev 20240923; "individual documents … may have update delays".

[S50] HDZero open-source firmware tags — hd-zero (GitHub) — https://github.com/hd-zero/hdzero-goggle/tags ; https://github.com/hd-zero/hdzero-vtx/tags
     Published/updated: 2026-08-24 (goggle rc) · Accessed: 2026-11-15 · Tier: A
     Supports: goggle v9.5.0 (13 Mar 2025), v9.6.0-rc1 (24 Aug 2026); VTX v1.7.0 (23 Sep 2024), v1.8.0-rc1 (10 Mar 2026).

[S51] SpeedyBee APP — SpeedyBee — https://www.speedybee.com/speedy-bee-app/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: iOS/Android; Bluetooth or OTG (Android only); FC flashing via Adapter2/3 or SpeedyBee Wi-Fi FC; Blackbox analyser; BLHeli_S flasher.

[S52] SpeedyBee Adapter 3 — SpeedyBee — https://www.speedybee.com/speedybee-adapter-3/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: US$35.99–38.48; Wi-Fi + Bluetooth; Betaflight ≥3.2, INAV ≥2.0; comparison table: OTG cannot do FC firmware upgrade.

[S53] SpeedyBee APP — Apple App Store — https://apps.apple.com/us/app/speedybee-app/id1150315028
     Published/updated: v3.3.0, shown "13h ago" on 2026-11-15 · Accessed: 2026-11-15 · Tier: A (listing) / C (reviews)
     Supports: "Added support for Betaflight 26.6.2"; requires iOS 15.0+; user reviews report dropped characters on long CLI output.

[S54] SpeedyBee — Google Play — https://play.google.com/store/apps/details?id=com.runcam.android.runcambf
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: A
     Supports: Android 7.0+; Wi-Fi/Bluetooth/OTG; FC flashing for Betaflight/INAV/ArduPilot/EmuFlight; ESC motor-direction wizard; "ExpressLRS Configurator".

[S55] USB Flashing — Betaflight docs — https://betaflight.com/docs/wiki/guides/current/USB-Flashing
     Published/updated: undated (lists RP2350/X32 IDs, so 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: charge-only cables; DFU via boot button; Linux dialout/plugdev and udev; ModemManager; Windows: replace ST DFU driver with WinUSB via Zadig.

[S56] Troubleshooting — Betaflight docs — https://betaflight.com/docs/wiki/getting-started/troubleshooting
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: plug into FC not air unit/radio; data cable; "Starting from Windows 10 we no longer require STM32 VCP drivers"; HID mode; CPU load on F411/F405; MSP DisplayPort since 4.4.

[S57] DFU Hijacking — Betaflight docs — https://betaflight.com/docs/wiki/guides/current/DFU-Hijacking
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: chatty UART devices hijack the bootloader; power them down, or switch the transmitter off first.

[S58] Firmware Installation — Betaflight docs — https://betaflight.com/docs/wiki/getting-started/firmware-installation
     Published/updated: undated (mixed old/new content) · Accessed: 2026-11-15 · Tier: A
     Supports: "Resist the urge to flash your flight controller with the latest firmware right away"; legacy Zadig/Win8/CP210x instructions.

[S59] Hardware Support and Getting Help — Betaflight docs — https://betaflight.com/docs/wiki/getting-started/hardware-support
     Published/updated: 2026-09 (hardware policy) · Accessed: 2026-11-15 · Tier: A
     Supports: "We fix Betaflight. Manufacturers support their hardware. Pilots own their builds."; board statuses; manufacturer firmware via Load Firmware [Local].

[S60] Zadig — Akeo Consulting — https://zadig.akeo.ie/
     Published/updated: 2024-06-13 (v2.9) · Accessed: 2026-11-15 · Tier: A
     Supports: "If elevation is required, you will be prompted for it"; UAC during driver installation.

[S61] DefaultSerialGuardSetting — Microsoft Learn (Edge policies) — https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/DefaultSerialGuardSetting
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: A
     Supports: BlockSerial (2) "Do not allow any site to request access to serial ports".

[S62] DefaultWebUsbGuardSetting — Microsoft Learn (Edge policies) — https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/DefaultWebUsbGuardSetting
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: A
     Supports: BlockWebUsb (2) blocks all sites from requesting USB devices.

[S63] Device control in Microsoft Defender for Endpoint — Microsoft Learn — https://learn.microsoft.com/en-us/defender-endpoint/device-control-overview
     Published/updated: undated (2026) · Accessed: 2026-11-15 · Tier: A
     Supports: security teams can prevent installing/using USB devices, removable storage, Bluetooth.

[S64] Flight Controller Explained: How to Choose the Best FC for FPV Drones — Oscar Liang — https://oscarliang.com/flight-controller/
     Published/updated: 2026-10-31 (edit history "Nov 2026") · Accessed: 2026-11-15 · Tier: B
     Supports: AIO vs stack; UART needs (3 typical); BEC types and current ratings; MCU table; "512KB … enough for now"; ICM-42688-P recommended; BMI270 caveats.

[S65] Flight Controller Firmware for FPV Drones: Betaflight vs INAV vs ArduPilot and More — Oscar Liang — https://oscarliang.com/fc-firmware/
     Published/updated: 2026-08-07 · Accessed: 2026-11-15 · Tier: B
     Supports: Betaflight default; INAV navigation/wings; ArduPilot steepest learning curve; KISS/EmuFlight niche.

[S66] How to Flash and Update Betaflight Firmware — Oscar Liang — https://oscarliang.com/flash-update-betaflight/
     Published/updated: 2025-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: think twice before updating; targets; Full Chip Erase always on; calendar versioning (4.6.1 → 2025.12.1); F411 and F722 have 512 KB.

[S67] How to Fix Flight Controller Driver Issues — Oscar Liang — https://oscarliang.com/fc-driver-issues-flash-firmware/
     Published/updated: 2025-11-02 · Accessed: 2026-11-15 · Tier: B (comments Tier C)
     Supports: VCP vs DFU drivers; ImpulseRC Driver Fixer; Guillemot driver trap; disconnect UART devices; AT32 drivers; SpeedyBee app workaround.

[S68] How to Setup Betaflight on Your FPV Drone for the First Flight — Oscar Liang — https://oscarliang.com/betaflight-firmware-setup/
     Published/updated: 2025-11-12 · Accessed: 2026-11-15 · Tier: B
     Supports: "You don't have to update Betaflight firmware right away"; plug into FC not air unit; "I can't find my USB device"; default tune works well; BMI270 3.2 kHz.

[S69] How to Backup & Restore Betaflight FC Configuration — Oscar Liang — https://oscarliang.com/backup-restore-betaflight-config/
     Published/updated: 2024-06-22 · Accessed: 2026-11-15 · Tier: B
     Supports: Presets "Save backup" ≈ `diff all`; restore only on same version; screenshot Ports tab.

[S70] How to Install Betaflight Configurator Web App Without an Installer — Oscar Liang — https://oscarliang.com/install-betaflight-configurator-web-app/
     Published/updated: 2026-03-21 · Accessed: 2026-11-15 · Tier: B
     Supports: installers disappeared with 2025.12; PWA install; official Android APK.

[S71] firmware-presets commits and PR #594 — Betaflight (GitHub) — https://github.com/betaflight/firmware-presets/pull/594
     Published/updated: merged 2026-08-20 · Accessed: 2026-11-15 · Tier: A
     Supports: "Add 2025.12 and 2026.6 VTX preset support" by adding FIRMWARE_VERSION tags; 2026.6 presets added Aug–Nov 2026.

[S72] Air75 II Brushless Whoop Quadcopter — BETAFPV — https://betafpv.com/products/air75-ii-brushless-whoop-quadcopter
     Published/updated: undated (2026 product) · Accessed: 2026-11-15 · Tier: A
     Supports: ICM42688 shortage; ICM42622/BMI270/LSM6DSK320X alternatives; "please do not flash the official Betaflight firmware"; CLI and firmware downloads.

[S73] INAV Configurator releases and README — INAV (GitHub) — https://github.com/iNavFlight/inav-configurator
     Published/updated: 2026-07-13 (9.1.1) · Accessed: 2026-11-15 · Tier: A
     Supports: 9.1.1 Latest; Windows/macOS/Linux builds only; "Configurator is not signed".

[S74] Betaflight Bridge repository and releases — Betaflight (GitHub) — https://github.com/betaflight/bridge
     Published/updated: 2026-09-23 (2026.9.1) · Accessed: 2026-11-15 · Tier: A
     Supports: ESP32-S3 USB-host-to-Wi-Fi bridge on TCP 5761; experimental; latest 2026.9.1.

[S75] "USB Com device can't be seen unless I reboot" — r/chromeos (via tools/reddit.js archive) — https://www.reddit.com/r/chromeos/comments/1q8nspl/usb_com_device_cant_be_seen_unless_i_reboot/
     Published/updated: 2026-01-09 · Accessed: 2026-11-15 · Tier: C
     Supports: Betaflight PWA works on a Chromebook "for the most part" but FC is not seen until reboot.

[S76] Critical Betaflight GPS Bug That Can Freeze Your FC Mid-Flight — Yaros FPV — https://yarosfpv.com/en/blog/betaflight-gps-crash/
     Published/updated: 2026-05-24, updated 2026-08-18 · Accessed: 2026-11-15 · Tier: B (developer write-up, corroborated by S77)
     Supports: Betaflight 4.4+; GPS enabled in Ports but not communicating can freeze FC; prevention and pre-flight OSD check.

[S77] PR #15685 "fix(gps): bound the baud scan to stop UART re-initialisation" — Betaflight (GitHub) — https://github.com/betaflight/betaflight/pull/15685
     Published/updated: merged 2026-09-21 · Accessed: 2026-11-15 · Tier: A
     Supports: fixes FC crashing in flight when GPS assigned but missing; merged into master (2026.12).

[S78] "This bug crashes EVERY Betaflight FC" — Joshua Bardwell (YouTube) — https://www.youtube.com/watch?v=FQlqHwXGB7Q
     Published/updated: 2026-09-21 · Accessed: 2026-11-15 · Tier: B
     Supports: video coverage of the GPS-port freeze; links Yaros's research and PR #15685.

[S79] SpeedyBee brand listing — Robu.in — https://robu.in/brand/speedybee/
     Published/updated: live 2026-11-15 · Accessed: 2026-11-15 · Tier: B (prices only)
     Supports: F405 V4 BLS stack ₹7,473; F7 V3 BL32 stack ₹9,128; F405 40A Bluejay AIO ₹6,899; F405 WING MINI ₹3,773 (incl. GST).

[S80] Presets Tab — Betaflight docs — https://betaflight.com/docs/wiki/app/presets-tab
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: presets can be filtered by firmware version; Official/Community/Experimental statuses.

[S81] Betaflight App locales folder — Betaflight (GitHub) — https://github.com/betaflight/betaflight-configurator/tree/master/locales
     Published/updated: master, 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: 26 interface languages; none is an Indian language.

[S82] EdgeTX Buddy (v2.12.5 notes) — EdgeTX — https://buddy.edgetx.org/
     Published/updated: v2.12.5 (17 Oct 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: radio firmware/backup/SD tools; STM32F2 radios: "EdgeTX v2.11 is the last release series" with continued support.

[S83] Read from and write to a serial port (Web Serial API) — Chrome for Developers — https://developer.chrome.com/docs/capabilities/serial
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "The Web Serial API … launched in Chrome 89."

[S84] Jumper T-Lite V2 listing — Kitsguru — https://kitsguru.com/products/jumper-t-lite-v2-2-4ghz-16ch-hall-sensor-gimbals-built-in-elrs-jp4in1-multi-protocol-opentx-transmitter-for-rc-drone-airplane
     Published/updated: live 2026-11-15 · Accessed: 2026-11-15 · Tier: B (listing text/price only)
     Supports: listed at ₹8,999 (out of stock/pre-order) and described as an "OpenTX" transmitter.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (no review rounds yet) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K2 Betaflight latest 2026.6.2 (16 Sep 2026); no 2026.12 tag | confirmed | Nothing | [S3] (releases and tags re-read 27 Nov) |
| K16 ExpressLRS 4.1.0 latest (17 Jul 2026); 3.6.4 (8 Jun 2026) | confirmed | Nothing | [S22] |
| K17 ELRS Configurator 1.8.5 (14 Nov 2026) | confirmed | Nothing | [S24] |
| K18 EdgeTX 2.12.5 (17 Oct 2026); 2.11.8 (10 Oct 2026) | confirmed | Nothing | [S28] (GitHub releases) |
| K14 INAV 9.1.0 stable; 10.0.0-RC2; stable "planned for December" | confirmed | Nothing | [S19] |
| K15 ArduPilot Copter latest stable | outdated | 4.7.2 became 4.7.3 (19 Nov 2026) | [S20] |
| K19 Bluejay 0.21.0 (19 Jul 2024) | confirmed | Nothing; still the latest stable | Bluejay GitHub releases |
| K20 AM32 2.21 stable; 2.22 pre-release (7 Nov 2026) | confirmed | Nothing | [S34] |
| K25 Walksnail latest firmware | outdated | 39.44.18 became 39.44.20 (Nov 2026); the Goggles X "not below 38.44.13" warning is unchanged | [S43] |
| K22 DJI Assistant 2 v2.1.42 (22 Sep 2026), Windows and macOS; un-activated unit ≤20 mW | confirmed | Nothing | [S38][S40] |
| K23 DJI O4 firmware v01.00.0400 (25 Jun) and O4 Pro v01.00.07.00 (2 Jul 2026) | confirmed | Goggles firmware dates not re-checked | [S39] |
| K24 BEC power: O4 at least 10 W, O4 Pro at least 13.5 W | confirmed | Nothing | [S40] |
| K12 F411 not accepted for new Betaflight designs from 28 Sep 2026 | confirmed | Nothing | [S13] |
| K21 BLHeli_32 frozen; AM32 move is one-way | confirmed | Nothing | [S36] |
| K7 IIM-42652 gyro fix "effectively doubles" PID gains; re-tune, do not arm on old tune | confirmed | Nothing | [S2] |
| K8 Built-in ELRS defaults to V3; V4 needs the ELRSV4 flag | confirmed | Nothing | [S2] |
| K5 Web Serial in Chrome for Android from v148 (5 May 2026) and Firefox 151 | confirmed | Nothing | [S8][S9] |
| K30 GPS-port freeze bug scope and fix | corrected | Was "4.4 and newer". The cause is old (F7/H7/G4, since 2017), F4 is safer but not immune, and the root cause is not fixed in any release. Fix PR #15685 merged, milestone 2026.12. Advice unchanged: GPS off in Ports unless wired | [S76][S77] |
| §4.5 Robu.in SpeedyBee prices (₹7,473; ₹9,128; ₹6,899; ₹3,773) | corrected | Prices unchanged, but all four listings are Out of Stock on 27 Nov 2026; note added | [S79] |
| §4.3 / §3.8 SpeedyBee Adapter 3 price US$35.99–38.48 | uncertain | Only US$38.48 re-found; low end marked UNCERTAIN | [S52] |
| K4 App 2026.6.2 accepts MSP API 1.44–1.48 | uncertain | App 2026.6.2 release confirmed; the source file could not be re-read (GitHub returned an error), so the range was not re-checked | [S6] |
