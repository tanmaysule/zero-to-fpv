# Motors, propellers and ESCs: how thrust is made, matched and kept healthy

- **Topic ID:** motors-props-escs
- **Part:** D. FPV systems and components
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

> v1 fast-track dossier: 16 sources opened (listed in section 11). Where a point rests on a single expert source it is marked PROBABLE. Gaps are listed in sections 7 and 10.

## 1. Beginner summary

Every FPV drone makes lift the same way: a battery feeds an **ESC** (electronic speed controller), the ESC switches power into the three wires of a **brushless motor** thousands of times a second, and the motor spins a **propeller** that throws air downwards. Three decisions have to agree with each other: the motor (its size and KV), the propeller (diameter, pitch, blades), and the battery voltage (cell count). Get them to agree and the drone is smooth, efficient and cool. Get them wrong and you get hot motors, short flights or burnt parts.

Key ideas for a newcomer:

- **Motor code** such as 2207 is the stator size: 22 mm wide, 7 mm tall. Bigger stator means more torque and more weight.
- **KV** is "rpm per volt with no propeller". It is NOT a quality score. Higher KV is not "better". The right KV falls as battery voltage or propeller size rises. A 5-inch drone typically uses roughly 1600-2100 KV on 6S or 2300-2800 KV on 4S.
- **Prop numbers** such as 5x4.3x3 mean 5 in diameter, 4.3 in pitch, 3 blades. Lower pitch is usually smoother and more efficient; higher pitch loads the motor more.
- **Thrust tables** are measured on a stand, not in flying air, so treat them as a way to compare, not as a promise.
- **ESC**: the amp rating is a ceiling, not what the motors will draw. Most builds today use a 4-in-1 ESC board on the flight controller stack.
- **ESC firmware**: BLHeli_32 stopped being developed in June 2024. Today's choices are **Bluejay** (for older-style BLHeli_S ESCs) and **AM32** (for 32-bit ESCs). A beginner should buy an ESC that already has the firmware it needs and not flash it.
- **Check your motor screws.** Too-long screws can touch the motor windings and wreck the motor.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | A four-digit motor code AABB gives stator width (AA) and height (BB) in millimetres | 2207 = 22 mm wide x 7 mm tall; a decimal such as 2806.5 is read the same way (28 x 6.5 mm) | VERIFIED (AABB rule); PROBABLE (decimal reading) | [S1] | 2026-08 |
| K2 | KV is motor rpm per volt with no propeller fitted; it is a rough manufacturer estimate | 2300 KV x 12.6 V = about 28,980 rpm unloaded; under load rpm falls sharply | VERIFIED | [S1] | 2026-08 |
| K3 | KV does not by itself set torque; higher KV means a higher torque constant (more amps for the same torque) and more heat | Higher KV on the same stator runs hotter and is less efficient at the same flight speed | PROBABLE | [S1] | 2026-08 |
| K4 | Typical 5-inch motor/KV by battery | 6S: 1600-2100 KV; 4S: 2300-2800 KV (Oscar Liang) | PROBABLE | [S1][S14] | 2026-08 |
| K5 | Typical 5-inch freestyle build range | Motors 2306/2207/2208/2308; 4S 2300-2700 KV; 6S 1700-2100 KV; dry weight 300-450 g | PROBABLE | [S14] | 2026-11 |
| K6 | Typical 7-inch build range | 6S freestyle 2806/2807/2808/3106 at 1200-1400 KV; dry weight 400-500 g | PROBABLE | [S14] | 2026-11 |
| K7 | Thrust-to-weight guidance | At least 2:1 to fly at all; more than 3:1 or 4:1 for slow cinematic; at least 5:1 for freestyle; racing 10:1 or even 14:1 "not uncommon" | PROBABLE | [S1] | 2026-08 |
| K8 | A prop code reads diameter x pitch x blades | 5x4.3x3 = 5 in, 4.3 in pitch, 3 blades | VERIFIED | [S2] | 2026-09 |
| K9 | Pitch alone does not decide prop behaviour; blade shape, area, diameter, motor torque and rpm all matter | Two props with the same pitch can feel very different | PROBABLE | [S2] | 2026-09 |
| K10 | Static thrust-stand figures overstate in-flight thrust and are not wind-tunnel results | Moving air changes blade angle of attack; props can make substantially less thrust in flight | PROBABLE | [S2] | 2026-09 |
| K11 | Common prop mounts | Prop nut on M5 shaft (5 in and up); T-mount with two M2 screws (about 2-4 in); press fit on 1 mm or 1.5 mm shafts (tiny whoops, toothpicks) | PROBABLE | [S2][S1] | 2026-09 |
| K12 | Motor screw length rule of thumb | Screw thread about 2 mm longer than arm thickness (5 mm arm: 7 mm screw); check continuity between each screw and a motor wire | PROBABLE | [S13][S1] | 2020-09 |
| K13 | ESC current rating is a limit, not the current delivered; a 60 A-per-motor ESC can handle 240 A total | Typical 5 in 4-in-1 ESCs: 45-65 A continuous per motor | PROBABLE | [S3] | 2026-06 |
| K14 | 4-in-1 ESCs dominate; common mounts 30x30 mm (5 in and up) and 20x20 mm (3-4 in); AIO boards 25.5x25.5 mm | Single ESCs are now rare | PROBABLE | [S3] | 2026-06 |
| K15 | BLHeli_32 development and licensing ended; BLHeli AS shut BLHeli_32 down in early June 2024 (Oscar Liang's report is dated 3 June 2024) and the flashing server went offline | Existing BLHeli_32 ESCs keep working but cannot be reflashed | VERIFIED | [S4][S12] | 2024-06 |
| K16 | BLHeli_32 was closed source, 32-bit-only; AM32 is open source (GPL-3.0) and continues to evolve | AM32 README (Nov 2026) lists STSPIN32F0, STM32F051, STM32G071, GD32E230, AT32F415, AT32F421 and MCXA133; GitHub shows AM32 2.21 as the latest full release (built 12 Aug 2026) and 2.22 as a pre-release (7 Nov 2026). Bluejay's newest tags are v0.21.0 and a v0.21.1 release candidate | VERIFIED (open source, evolving, MCU list as of 2026-11-27) | [S5][S11][S12] | 2026-11-27 |
| K17 | Bluejay is open-source firmware for BLHeli_S ESCs with EFM8 BB21/BB51 MCUs; based on BLHeli_S 16.7; supports DShot300/600 and bidirectional DShot; BB10 ("L layout") deprecated | Last release for BB10 is 0.18.1 | VERIFIED | [S10] | 2026-11 |
| K18 | Moving a BLHeli_32 ESC to AM32 erases the MCU memory; you cannot go back to BLHeli_32 | Not every BLHeli_32 ESC is supported | VERIFIED (two Oscar Liang pages agree; ArduPilot says BLHeli_32 is replaced by AM32) | [S4][S5][S15] | 2026-03 |
| K19 | DShot is a 16-bit digital frame: 11-bit throttle (2048 steps), 1 telemetry bit, 4-bit CRC; no ESC calibration needed | DShot600 sends one frame in about 26.7 microseconds | VERIFIED | [S7][S9] | 2026-02 |
| K20 | DShot speed is chosen to match the PID loop | 2 kHz/1.6 kHz: DShot150; 4 kHz/3.2 kHz: DShot300; 8 kHz: DShot600 | PROBABLE | [S3][S8] | 2026-06 |
| K21 | Bidirectional DShot returns ESC rpm data on the same signal wire; Betaflight's RPM filter uses it to place notch filters on motor noise | Default 3 harmonics per motor; 36 notches on a quad | VERIFIED | [S8][S9] | 2026-02 |
| K22 | RPM filtering needs the correct motor pole count (count the bell magnets) | 14 poles for typical 22xx-24xx motors; 12 for small 08xx-16xx; wrong value breaks the filter | PROBABLE | [S8][S9][S1] | 2026-02 |
| K23 | Both Bluejay and AM32 support bidirectional DShot, so either gives RPM filtering | Oscar Liang: performance difference between the two is minimal | PROBABLE | [S3][S6][S10] | 2026-06 |
| K24 | Indian retailers stock mainstream 5-inch motors | Velox V2207 V3 1750 KV listed at INR 2,132 incl. GST (INR 1,807 + 18% GST) at Zbotic on 27 Nov 2026 (was INR 2,084 on 15 Nov); EMAX ECO II 2207 1700 KV listed at INR 1,935 incl. GST at Robocraze on 27 Nov 2026. Prices move; check live | PROBABLE | [S16][S17] | 2026-11 |

## 3. Detailed findings

### 3.1 What do motor codes (1404, 2207, 2806.5) and KV tell a buyer?

**How the motor works (intuition).** The fixed centre of the motor is the *stator*: a stack of thin iron plates with copper wire wound on teeth (poles). Around it spins the *bell*, which carries permanent magnets glued inside. The ESC pushes current through the coils in a rotating sequence, the coils' magnetic fields pull and push the magnets, and the bell turns. The shaft, fixed to the bell, carries the propeller [S1].

**Reading the size code.** The four digits are AABB: AA is stator width and BB stator height, both in mm [S1]. So 1404 is 14 mm x 4 mm, 2207 is 22 x 7, and 2806.5 is 28 x 6.5 (the half-millimetre is the height). Stator volume is roughly torque: V = pi x r^2 x h, so a 2207 is about pi x 11^2 x 7 = 2,661 mm^3 and a 2306 about 2,493 mm^3, which is why a 2207 has more torque than a 2306 [S1]. A 2806.5 is about pi x 14^2 x 6.5 = 4,002 mm^3 (our arithmetic, same formula). Bigger stators spin heavier props but weigh more and respond more slowly. Wide-and-short motors cool better but have more inertia; tall-and-narrow motors are snappier [S1].

**Poles and magnets.** A label such as 12N14P means 12 stator poles and 14 magnets in the bell. Common 22xx-23xx motors use 12N14P. More poles give smoother running; fewer give more power. A beginner mostly needs this number for one reason: the RPM filter setting (see 3.6) [S1].

**KV.** KV is the unloaded rpm per volt [S1]. Example from the source: 2300 KV on a 3S pack at 12.6 V spins at about 28,980 rpm with no prop. With a prop the rpm drops far below that. KV is set mostly by the number of winding turns (more turns, lower KV) and magnet strength [S1]. What KV changes in practice is the voltage the motor is meant for and the current it draws on a given prop.

**Voltage rating.** "Rated for 4S" is a guideline matching size, KV and prop to a normal battery, not a hard limit; the real limits are heat and current. Running a 4S-class motor on 6S with the same prop can overheat and burn the winding insulation [S1]. Betaflight's motor output limit as a trick to use 4S motors on 6S is discouraged in favour of choosing the correct KV [S1].

### 3.2 Typical motor, prop and cell-count combinations per class

From Oscar Liang's lookup table (a Tier B expert table, not a standard) [S14] and his motor guide [S1]:

- 5 in freestyle: 4S 2300-2700 KV; 6S 1700-2100 KV; motors 2306, 2207, 2208, 2308; dry weight 300-450 g; battery 1,000-1,500 mAh.
- 5 in racing: 4S 2500-3000 KV; 6S 1900-2300 KV; dry weight 250-300 g.
- 5 in two-blade ultralight (sub-250 g): motors 2004/2204/2205; 4S 2300-3000 KV; 6S 1600-2300 KV.
- 6 in freestyle: 2207/2208/2308/2407; 4S 2100-2500 KV; 6S 1500-1900 KV.
- 7 in: 6S freestyle 2806/2807/2808/3106 at 1200-1400 KV, 400-500 g; for long range, 6S about 1300 KV, 4S 1500 KV or more [S1].
- Small classes: tiny whoops (31-40 mm props) use 0702-1102 motors on 1S-3S at very high KV (up to 30,000 on 1S); cinewhoops with 2 in props use 1003-1304 motors on 2S-4S at 450-720 KV [S14].

Rule of thumb from the same guide: choose in the order frame, then prop size, then motor size and KV [S1]. Frame size is set by the biggest prop it accepts [S2].

### 3.3 Pitch, blade count and size: thrust, efficiency, noise and durability

Prop codes are diameter x pitch x blades [S2].

- **Diameter.** Bigger props move more air more slowly, which is generally more efficient, but have more rotational inertia, so rpm changes more slowly, need stronger motors, and vibrate more [S2]. The paddle analogy in the source: a big paddle moving slowly beats a small paddle moving fast.
- **Pitch.** Pitch is how far the prop would theoretically advance per revolution. Lower pitch loads the motor less, accelerates and brakes faster (good against propwash), and is often more efficient in hover. Higher pitch moves more air per revolution, helps at higher forward speed, but draws more current and heats the motor. Pitch alone does not determine performance [S2]. Theoretical top speed: max speed (in/s) = max rpm x pitch / 60, but drag, angle of attack and wind make real speeds lower [S2]. Example (ours): 30,000 rpm x 4.3 in / 60 = 2,150 in/s, about 55 m/s or 197 km/h theoretical.
- **Blades.** Two blades are efficient and common for long range at 7 in and up; three blades give more thrust at the same rpm, a more locked-in feel, and are standard for freestyle and racing at 5 in or below. More blades (4-5) add thrust inside a fixed diameter, popular on cinewhoops, but add drag, weight and inertia, so motors must be strong enough or they run hot and the quad feels sluggish [S2].
- **Weight and material.** Lighter props respond faster; mass nearer the hub is more responsive but may be more fragile at the tips. Plastic (polycarbonate) is standard because it bends rather than breaks; carbon props suit planes, not crashy quads [S2].
- **Direction and mounting.** Quads use two CW and two CCW props; the leading edge is the higher edge, and the glossy/lettered side faces up. Wrong direction or upside-down props can stop take-off or flip the drone [S2]. Betaflight's default is props-in; reversing all four is props-out [S2].
- **Disc loading.** Disc loading = aircraft weight / total prop area. Source examples run about 8-16 kg/m^2 for small FPV aircraft; "no magic number" [S2]. Our arithmetic: a 500 g 5 in quad has total disc area 4 x pi x (0.0635 m)^2 = 0.0507 m^2, so about 9.9 kg/m^2.

### 3.4 Reading a thrust table, and its caveats

A thrust table (from a motor maker or a tester) lists, for each prop and throttle step: thrust (g), current (A), power (W), efficiency (g/W), often rpm. Use it to (a) check max thrust per motor against your weight (four motors times max thrust divided by all-up weight = thrust-to-weight ratio), (b) check current at full throttle against your ESC and battery, and (c) compare efficiency (g/W) around hover throttle, where long-range flying spends its time [S1].

Worked example (ours): 600 g all-up weight and four motors each making 1,000 g at full throttle gives 4,000/600 = 6.7:1, enough for freestyle by the guidance of 5:1 or more [S1]. Hover needs thrust equal to weight, so each motor makes about 150 g, a small slice of the table.

Caveats:
1. Static stand tests differ from flight: incoming airflow changes angle of attack, and props can make substantially less thrust in flight than on the stand [S2].
2. Which battery, what voltage sag, and which ESC the test used all change the numbers; tests are at fresh-battery voltage [S1] (PROBABLE; not every source checked states test conditions).
3. Props "perform wildly differently" static versus moving, so pick props by flying them; props are cheap [S2].
4. Smoothness and "feel" cannot be read off a table [S2].

### 3.5 Heat, bearings, shafts and the screw-length check

- **Heat.** Too much load (high KV with too big or too high-pitch a prop, or too high voltage) draws excess current; the coil enamel can melt and cause internal shorts [S1]. Hot motors also lose magnetic strength, lowering efficiency [S1].
- **Bearings and shaft.** Bearing size sets ball size: bigger balls are tougher, smaller are smoother at high rpm. Ceramic bearings are smoother but more fragile. A 9 x 4 mm bearing is a good compromise. Most motors for 3-6 in props use an M5 shaft; the smallest use 1 or 1.5 mm. Modern shafts are usually hollow titanium or steel; two-piece bells are cheaper but less crash-durable than unibell [S1].
- **Screw-length check.** Carbon fibre conducts electricity, so a motor screw that pokes into the winding can short it. Symptoms: one motor runs hot, persistent oscillation not fixed by tuning, video noise, or a motor that burns out for no apparent reason. Prevention: screw length about 2 mm longer than arm thickness (3 mm arm: 5 mm screw; 5 mm arm: 7 mm screw), or use washers. Test: set a multimeter to continuity, one probe on each screw, the other on one motor wire (all three are connected inside); any beep means a touching winding [S13]. Mounting patterns for 22xx-24xx are 16x19 mm and 16x16 mm with M3 screws [S1]. Our recommendation: do this check on every new build and after any motor swap (the source's check is not specific to crashes, but screws can loosen and shift, so recheck after hard crashes).

### 3.6 ESCs: what they do, current headroom, failure modes

**What an ESC is.** It receives throttle commands from the flight controller and drives the motors [S3]. Main parts: microcontroller (holds the firmware), gate driver, MOSFETs (the switches that turn power on and off thousands of times a second), a voltage regulator, a current sensor, and filter capacitors. Bigger MOSFETs generally mean more voltage and current robustness, which matters most on 6S because of voltage spikes [S3].

**4-in-1 vs single vs AIO.** A 4-in-1 puts four ESCs on one board, usually stacked under the flight controller: simpler wiring, centralised weight, now the standard. Downside: one failed channel means replacing the board. Single ESCs (one per arm) are rare. 30x30 mm 4-in-1s suit 5 in and above (bigger FETs, easier soldering); 20x20 mm suit 3-4 in; AIO boards (FC + ESC on one 25.5 x 25.5 mm board) suit sub-250 g, cinewhoop and toothpick builds with lower power demands [S3].

**Current headroom.** ESCs have a continuous rating and a burst rating (seconds). The rating is a limit per motor output, not current delivered, and "an amp rating can never be too high, only too low." Example: a 60 A-per-motor board can take 240 A total, while 100 A total is already a heavy load for a 5 in quad and near what many LiPo packs can sustain [S3]. Higher-rated boards also tend to survive crashes and spikes better, at some weight cost [S3]. Practical sourcing check: find the thrust table's maximum current per motor on your prop and choose an ESC rated clearly above it (our inference; no source gives a fixed margin percentage).

**Failure modes (sourced).**
- Voltage too high for the ESC (check it supports your cell count; some are limited to 4S) [S3].
- Voltage spikes on 6S with small FETs [S3]; fit an extra low-ESR capacitor on the ESC power pads [S3].
- Weaker, lower-amp boards are more vulnerable to crash damage [S3].
- Motor shorts from screws (3.5) or overheating windings (3.1) can take the ESC with them (inference).
- Firmware faults: ArduPilot warns older BLHeli_32 revisions had a bug that could cause surprise uncontrollable motor starts and recommends 32.10 [S12]. Take propellers off whenever the battery is connected and you are configuring.

### 3.7 ESC firmware after BLHeli_32

**What happened.** BLHeli_32 development and licensing ended in 2024. BLHeli AS shut it down in early June 2024 (Oscar Liang's report is dated 3 June 2024; ArduPilot says only "terminated in 2024"); the firmware server went offline, and the closed-source BLHeli_32 cannot be reflashed any more [S4][S12]. Oscar Liang reports the company cited export-control and wartime-use risk (the company's letter as relayed by Oscar Liang: geopolitical risk and Norwegian/EU export-control rules; one source, so PROBABLE) [S4]. Existing BLHeli_32 ESCs still work and can be configured with BLHeliSuite32; they just cannot be updated. Hex files are useless without the licence server (a Q&A comment from Oscar Liang on his page; COMMUNITY-level) [S4].

**The families today** [S15][S3]:

| Family | ESC hardware | Source | Notes |
|---|---|---|---|
| BLHeli_S | 8-bit "Busybee" MCUs (SiLabs EFM8BB) | Open source, official dev stalled | Cheap, common |
| Bluejay | Same BLHeli_S ESCs (BB21, BB51) | Open source (bird-sanctuary), based on BLHeli_S 16.7 | DShot300/600, bidirectional DShot, startup tuning; BB10 "L" ESCs deprecated; flash with the web ESC Configurator (Chrome-based browsers) [S10][S6] |
| BLHeli_32 | 32-bit ARM MCUs | Closed source, ended 2024 | Works, cannot be flashed |
| AM32 | 32-bit MCUs (STM32, AT32, GD32 families) | Open source (GPL-3.0) | Bidirectional DShot, DShot300/600, variable PWM, sinusoidal start, stuck-motor protection (as listed in 2023) [S5][S11] |

**Which ESCs can run which firmware.** Bluejay: BLHeli_S ESCs with BB21 or BB51 MCUs [S10]. AM32: ESCs whose MCU is on AM32's supported-hardware list; not every BLHeli_32 ESC is supported [S5]. Some new ESCs ship with AM32 already installed, and some BLHeli_32 models have moved to AM32 in newer batches [S3][S5]. Current version numbers belong to the flight-controllers-and-firmware dossier.

**Irreversibility.** Flashing a BLHeli_32 ESC to AM32 erases the old firmware and "there is no going back" [S4][S5][S15]. A wrong or interrupted flash on any ESC can leave it unresponsive; Bluejay lists a separate recovery tool for bricked ESCs that needs a hardware C2 interface (community tool, not officially supported) [S10].

**Should a beginner touch ESC firmware?** Source advice: if your ESC works, "stick with the firmware that your ESC came with for now" [S15]; there is "no real benefit" in rushing a flash [S4]. For a new purchase, either buy a BLHeli_S ESC that will take Bluejay, or an ESC with AM32 already installed [S4]; the performance difference is minimal [S3]. Our recommendation for v1: buy a ready-made FC/ESC stack or a drone that already has RPM filtering enabled, and do not reflash ESCs on the first build. The one thing a beginner may need to do is identify which firmware they have [S15].

### 3.8 DShot, bidirectional DShot and RPM filtering in plain terms

**DShot.** DShot is the digital language the flight controller uses to tell each ESC the throttle. Each message is 16 bits: 11 bits of throttle (2,048 steps), one telemetry-request bit, and 4 bits of error check, so a corrupted message is rejected. It needs no ESC calibration. The speed variants are DShot150, 300 and 600 (150,000 / 300,000 / 600,000 bits/s); DShot600 sends a frame in about 26.7 microseconds (16 / 600,000 s) [S7]. Match the speed to the PID loop: 2 kHz or 1.6 kHz uses DShot150; 4 kHz or 3.2 kHz uses DShot300; 8 kHz uses DShot600. Older BB1 "L" BLHeli_S ESCs are limited to the slower speeds [S3][S8].

**Bidirectional DShot.** The same wire that carries throttle to the ESC can also carry data back. The line is inverted, the flight controller sends its frame, releases the line, and about 30 microseconds later the ESC replies with the period of one electrical rotation. The flight controller turns that into real rpm using the motor pole count (rpm = eRPM / (poles / 2)) [S9]. It needs ESC firmware that supports it: Bluejay and AM32 do; so did BLHeli_32 from revision 32.7 onwards [S10][S5][S8].

**RPM filter.** The noise that disturbs a drone's gyro sits at each motor's rotation frequency and its multiples (harmonics). Betaflight's RPM filter uses the live rpm from bidirectional DShot to place narrow notch filters exactly on that noise, three harmonics per motor on three axes (4 x 3 x 3 = 36 notches). Because the noise is removed precisely, broad low-pass filters can be relaxed, which cuts delay and gives a crisper, cooler-running drone [S8][S9]. In Betaflight's Motors tab, an "R" figure next to the throttle shows the rpm data is arriving [S8]. If the pole count is wrong the filter silently misplaces its notches [S8][S9].

## 4. Data tables

**Table A: Motor size to typical use (Oscar Liang's guideline, 4S basis; a starting point, not a rule) [S1]**

| Frame (wheelbase) | Prop | Motor size | KV (4S) |
|---|---|---|---|
| 150 mm or smaller | 3 in or smaller | 1105-1306 or smaller | 3000+ |
| 180 mm | 4 in | 1806, 2204 | 2600-3000 |
| 210 mm | 5 in | 2205-2208, 2305-2306 | 2300-2600 |
| 250 mm | 6 in | 2206-2208, 2306 | 2000-2300 |
| 350 mm | 7 in | 2506-2508 | 1200-1600 |
| 450 mm | 8 in and up | 26xx and larger | 1200 and lower |

**Table B: 5 in and 7 in builds by battery [S14]**

| Class | Cells | Motor sizes | KV | Battery (mAh) | Dry weight |
|---|---|---|---|---|---|
| 5 in freestyle | 4S | 2306/2207/2208/2308 | 2300-2700 | 1300-1500 | 300-450 g |
| 5 in freestyle | 6S | same | 1700-2100 | 1000-1300 | 300-450 g |
| 5 in racing | 4S | same | 2500-3000 | 1300-1500 | 250-300 g |
| 5 in racing | 6S | same | 1900-2300 | 1000-1300 | 250-300 g |
| 5 in two-blade ultralight | 6S | 2004/2204/2205 | 1600-2300 | 650-850 | 150-250 g |
| 6 in freestyle | 6S | 2207/2208/2308/2407 | 1500-1900 | 1000-1500 | 300-450 g |
| 7 in freestyle | 6S | 2806/2807/2808/3106 | 1200-1400 | 2200-3000 | 400-500 g |

**Table C: Prop quick guide [S2]**

| Goal | Typical choice |
|---|---|
| Freestyle | 3-blade, medium pitch |
| Racing | lightweight 3-blade, medium/high pitch |
| Long range | 2-blade, low/medium pitch |
| Cinematic | lower-pitch 3-blade |
| Heavy cinewhoop | 3-5 blades, wider blades |

**Table D: Example ESC specs (Oscar Liang list, 2026) [S3]**

| ESC | Firmware | Voltage | Continuous / burst per motor | Mount | Weight |
|---|---|---|---|---|---|
| Lumenier ELITE PRO 60A | AM32 | 2S-6S | 60 A / 100 A | 30.5 x 30.5 mm | 27 g |
| Hobbywing XRotor Micro 65A | AM32 | 3S-6S | 65 A / 80 A | 30.5 x 30.5 mm | 15 g |

**Table E: Indian listings seen (check live; prices change) [S16][S17]**

| Item | Retailer | Detail |
|---|---|---|
| T-Motor Velox V2207 V3.0 1750 KV, 4-6S | Zbotic | INR 2,132.26 incl. GST (INR 1,807 + GST) on 27 Nov 2026 (INR 2,083.88 on 15 Nov), "In Stock", free shipping above INR 999 |
| EMAX ECO II 2207 1700 KV | Robocraze | INR 1,935 incl. GST on 27 Nov 2026, "Only 5 left in stock" (was 6 on 15 Nov); free delivery above INR 999 |

**Table F: DShot frame time at 100 percent throttle [S7]**

| Protocol | Frame time |
|---|---|
| DShot150 | 106.7 microseconds |
| DShot300 | 53.3 microseconds |
| DShot600 | 26.7 microseconds |

## 5. India-specific notes

- Mainstream 5 in motors (2207 class from T-Motor, EMAX and others) are stocked by Indian electronics/drone retailers such as Zbotic and Robocraze, with GST shown on the page; the two listings rechecked on 27 Nov 2026 were INR 1,935 and INR 2,132 per motor incl. GST [S16][S17]. The earlier "INR 1,100" low end came from search listings we have not rechecked (UNCERTAIN); expect roughly INR 1,900-2,200 for a branded 2207 and check live. We did not verify stock for 2806.5 (7 in), 1404 or 1204 motors, nor AM32 or Bluejay-ready ESCs in India; see section 10.
- Some Indian listings sell older or toy-class parts (for example SimonK-era ESCs, F2206 combo kits) that are not suited to a modern Betaflight build; check the firmware and DShot support before buying (inference; the search listings showed these product types but we did not open them).
- Heat: India's summer and parked-car temperatures add to motor and ESC heating; Oscar Liang notes temperature affects motor performance generally [S1]. The monsoon and humidity matter for exposed motors and ESC boards; conformal coating guidance is outside this topic.
- Altitude: thin air reduces prop thrust, relevant to mountain flying [S2 lists altitude as a factor; details not read].
- Customs and import rules for parts are covered elsewhere.

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "Higher KV is simply better/faster." | KV is rpm per volt. A higher KV on the same prop and voltage draws more current, runs hotter, and is less efficient. KV must be matched to cell count and prop size [S1]. |
| "A bigger-amp ESC will push more current to the motors." | The rating is only a limit; the draw is set by motor, prop and battery [S3]. |
| "Higher-pitch props are always faster." | A high-pitch prop can load the motor so it cannot reach high rpm; speed needs balanced thrust and rpm, and pitch is only one factor [S2]. |
| "The thrust table tells me what I will get in flight." | Static tests overstate in-flight thrust [S2]. |
| "A motor rated for 4S will burn out instantly on 6S." | It is a recommendation based on heat and current, not an instant failure, but real risk of overheating on the same prop [S1]. |
| "After BLHeli_32 ended, those ESCs are dead." | They keep working; you simply cannot reflash them [S4]. |
| "Flash AM32 to be future-proof." | Irreversible, and no real benefit for a working ESC; leave the factory firmware for now [S4][S15]. |
| "More blades is always more power." | Extra blades add thrust at a given diameter but also drag, weight and motor load [S2]. |
| "Any screw will do." | Too-long motor screws can short the winding or damage the stator [S13]. |

## 7. Uncertainty, disagreements, fast-changing items

- Firmware landscape: AM32 and Bluejay are both under active development; version numbers and supported-ESC lists change. Pull current versions from the flight-controllers-and-firmware dossier.
- Experts disagree mildly on which of Bluejay or AM32 is better; Oscar Liang says the difference is minimal and the debate ongoing [S3][S15]. AM32 was called "relatively new" in 2023 with possible bugs [S5]; that caution may have aged and we did not find a 2026 stability review.
- Oscar Liang's size/KV tables are one expert's guidance; other sources give slightly different ranges. We have a single source family for the class table (PROBABLE).
- Motor and prop product recommendations change often; these were not asked for here (parts picks belong to reference-builds-2026).
- The BLHeli_32 shutdown reason is as reported by one source; treat the motive as unconfirmed.

## 8. Teaching hooks

- **Analogy: bicycle gearing.** KV and prop pitch are like gear ratio: a big prop on a high-KV motor is a hard gear that the legs (torque) cannot spin, so it overheats. A low-pitch prop is an easy gear.
- **Analogy: paddle in water** for diameter and efficiency, from [S2].
- **Interactive 1, KV and voltage:** inputs: KV, cell count (1S = 3.7 V nominal, 4.2 V full), prop. Output: unloaded rpm = KV x V. Show the rpm drop under load as a slider (load factor), with a warning if rpm x pitch / 60 gives a theoretical speed above a sensible ceiling.
- **Interactive 2, thrust-to-weight:** inputs: all-up weight (g), per-motor max thrust (g) from a table. Output: T/W = 4 x thrust / weight; hover throttle roughly weight/(4 x thrust) in thrust terms (ignoring the non-linear throttle curve; label that); a band with labels: under 2 will not fly well, 3-4 cinematic, 5+ freestyle, 10-14 racing [S1].
- **Interactive 3, motor code decoder:** type 2207 or 2806.5 and see width, height, stator volume (pi r^2 h) and an estimated "torque rank" versus common motors.
- **Interactive 4, disc loading and prop top speed:** inputs: diameter, pitch, rpm, weight. Outputs: disc loading = W / (4 pi r^2), top speed = rpm x pitch / 60 [S2].
- **Interactive 5, ESC headroom:** inputs: per-motor amps from thrust table, ESC rating; show per-motor and total current, and where a typical LiPo cannot supply it.
- **Diagram ideas:** exploded motor (stator, magnets, bell, bearing, shaft); prop cross-section with leading edge and top face; the 16-bit DShot frame with the reply frame after about 30 microseconds; a spectrum with motor noise peaks and notch filters moving with throttle.
- **Hands-on safety demo:** the screw-continuity test with a cheap multimeter, step by step with photos.
- **Decision flowchart:** "Which ESC firmware do I have, and should I touch it?" ending mostly in "leave it" [S15].

## 9. Best existing learning material (curated)

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Choose FPV Drone Motors, Oscar Liang | https://oscarliang.com/motors/ | article | 2026-08 | beginner to intermediate | EXCELLENT | Motor codes, KV, voltage, stator, poles, bearings, screws | Long; affiliate links; some product picks US/Europe-oriented |
| R2 | FPV Drone Propellers guide, Oscar Liang | https://oscarliang.com/propellers/ | article | 2026-09 | beginner | EXCELLENT | Pitch, blades, mounts, direction, disc loading, thrust-stand caveats | No India stock info |
| R3 | ESC guide, Oscar Liang | https://oscarliang.com/esc/ | article | 2026-06 | beginner | EXCELLENT | ESC types, current ratings, anatomy, firmware overview | Product list is US/EU retail |
| R4 | The End of BLHeli_32, Oscar Liang | https://oscarliang.com/end-of-blheli_32 | article | 2024-06 | beginner | GOOD | What the shutdown means and what to do | Dated June 2024 (comments to 2026); AM32 stability advice may have aged |
| R5 | Bidirectional DShot and RPM filtering explained, blck.mn | https://blckmn.pages.dev/2026/02/bidirectional-dshot-and-rpm-filtering/ | article | 2026-02 | intermediate | GOOD | Clear mechanism with formulas | Code-flavoured; not for first-time readers |
| R6 | RPM Filter in Betaflight, Oscar Liang | https://oscarliang.com/rpm-filter/ | article | 2023-04 (BF 4.4) | beginner | GOOD | Setup steps and checks | Betaflight UI may have changed since 4.4 |
| R7 | Bluejay README, bird-sanctuary | https://github.com/bird-sanctuary/bluejay | docs | 2026 | intermediate | GOOD | Official feature and supported-MCU list | Technical; flashing steps are elsewhere |
| R8 | Check if motor screws touch winding, Oscar Liang | https://oscarliang.com/check-motor-screws-touching-winding | article | 2017, updated 2020 | beginner | GOOD | The continuity test | Short; old date but physics is stable |
| R9 | DShot explained, Oscar Liang | https://oscarliang.com/dshot/ | article | 2016 (comments 2025) | intermediate | OUTDATED in parts | Frame structure and timings | Written 2016; no mention of bidirectional DShot |

**Verdict.** Existing material is good enough for the concepts (motor codes, KV, props, ESC types, the BLHeli_32 story, RPM filtering). What does not exist, as far as we found, is a single beginner-level page that ties these together with India context (stocking, INR prices, heat) and interactive calculators. Recommended: link to R1-R3 as "read this next", but build our own short, visual "matching trio" explainer (motor + prop + voltage), the KV/thrust/headroom calculators in section 8, and a one-page "should I touch ESC firmware?" decision card. We could not find strong video material in this pass; videos were not reviewed.

## 10. Open questions

- Current AM32 supported-hardware list and whether Hobbywing XRotor and other 4-in-1s ship AM32 as standard in 2026 (only the Oscar Liang product list was read).
- Whether Bluejay and AM32 have known beginner-relevant bugs as of late 2026 (no recent review read).
- Official Betaflight documentation on bidirectional DShot and RPM filter (the docs page we tried returned 404; we relied on a Betaflight developer's blog [S9] and Oscar Liang [S8]).
- Indian retail availability and INR prices for 2806.5/7 in motors, 1204/1404 motors, 3-blade and 2-blade 5 in props, and AM32-ready ESCs; Robocraze price was INR 1,935 on 27 Nov 2026. Robu.in and other pages returned 403.
- Manufacturer thrust tables were not opened in this pass; no manufacturer spec sheet is cited for specific thrust or current figures.
- ESC failure statistics (which modes are most common) were not found; failure modes above are from guidance, not data.
- Exact power-draw margin to leave on ESC rating: no source gives a number.

## 11. Sources

[S1] How to Choose FPV Drone Motors, Considerations and Best Motor Recommendations, Oscar Liang, https://oscarliang.com/motors/
     Published/updated: 2026-08-14 · Accessed: 2026-11-15 · Tier: B
     Supports: motor size AABB, stator volume, KV ("rpm per volt with no load"), voltage ratings, poles, windings, bearings, shafts, thrust-to-weight rules, screw length, KV/size table.
[S2] FPV Drone Propellers, how to choose, Oscar Liang, https://oscarliang.com/propellers/
     Published/updated: 2026-09-17 · Accessed: 2026-11-15 · Tier: B
     Supports: diameter/pitch/blades, mounts (nut, T-mount, press fit), direction, thrust-stand caveat, top-speed formula, disc loading, blade-count trade-offs.
[S3] ESC for FPV drones, how to choose, Oscar Liang, https://oscarliang.com/esc/
     Published/updated: 2026-06-22 · Accessed: 2026-11-15 · Tier: B
     Supports: single vs 4-in-1 vs AIO, current ratings ("can never be too high, only too low"), anatomy, firmware overview, DShot speed vs PID loop, example ESC specs.
[S4] The End of BLHeli_32, Oscar Liang, https://oscarliang.com/end-of-blheli_32/
     Published/updated: 2024-06-03 (comments to 2026) · Accessed: 2026-11-15 · Tier: B
     Supports: existing BLHeli_32 ESCs keep working but cannot be flashed; AM32 and Bluejay are alternatives; flashing AM32 is irreversible; shutdown date per comments and ArduPilot.
[S5] AM32 ESC firmware, an open-source alternative to BLHeli_32, Oscar Liang, https://oscarliang.com/am32-esc-firmware-an-open-source-alternative-to-blheli32/
     Published/updated: 2023-05 · Accessed: 2026-11-15 · Tier: B
     Supports: AM32 open source; feature list (bidirectional DShot, DShot300/600, stuck-motor protection); supported MCU list; "no turning back" after flashing.
[S6] How to Flash Bluejay on BLHeli_S ESCs, Oscar Liang, https://oscarliang.com/bluejay-blheli-s/
     Published/updated: 2023-04 (comments 2025-09) · Accessed: 2026-11-15 · Tier: B
     Supports: Bluejay features (bidirectional DShot, PWM frequency options), web ESC Configurator.
[S7] DShot explained, Oscar Liang, https://oscarliang.com/dshot/
     Published/updated: 2016-11 (comments 2025-04) · Accessed: 2026-11-15 · Tier: B
     Supports: DShot 16-bit frame, 2048 steps, speeds and frame times, no calibration.
[S8] RPM Filter in Betaflight, Oscar Liang, https://oscarliang.com/rpm-filter/
     Published/updated: 2023-04 (BF 4.4 update) · Accessed: 2026-11-15 · Tier: B
     Supports: how RPM filter uses bidirectional DShot, pole counts, 3 harmonics / 36 notches, "R" number check, DShot speed vs loop rate.
[S9] Bidirectional DShot and RPM filtering, explained, blck.mn (Betaflight developer blog), https://blckmn.pages.dev/2026/02/bidirectional-dshot-and-rpm-filtering/
     Published/updated: 2026-02-11 · Accessed: 2026-11-15 · Tier: B
     Supports: telemetry on same wire about 30 microseconds after frame; rpm formula using pole count; defaults (3 harmonics, Q 500, min 100 Hz).
[S10] Bluejay, bird-sanctuary/bluejay README, GitHub, https://github.com/bird-sanctuary/bluejay
     Published/updated: undated (accessed page) · Accessed: 2026-11-15 and 2026-11-27 (also its Releases page) · Tier: A
     Supports: "Based on BLHeli_S revision 16.7"; DShot 300/600, bidirectional DShot; supports EFM8 BB21 and BB51; BB10 deprecated (last release 0.18.1).
[S11] AM32, am32-firmware/AM32 repository, GitHub, https://github.com/am32-firmware/AM32
     Published/updated: undated · Accessed: 2026-11-15 and 2026-11-27 (also its Releases page) · Tier: A
     Supports: GPL-3.0 licence, active repository (about 1k stars, 482 commits on 2026-11-27; README MCU list and release list also read then).
[S12] BLHeli32, AM32, and BLHeli_S ESCs, ArduPilot documentation, https://ardupilot.org/copter/docs/common-blheli32-passthru.html
     Published/updated: 2026-11 (page header) · Accessed: 2026-11-15 · Tier: A
     Supports: "BLHeli32 is closed source ... development and licensing was terminated in 2024"; AM32 open source and continues to evolve; BLHeli_32 32.10 bug warning.
[S13] Check if motor screws are touching motor winding, Oscar Liang, https://oscarliang.com/check-motor-screws-touching-winding
     Published/updated: 2017-06 (updated 2020-09) · Accessed: 2026-11-15 · Tier: B
     Supports: carbon conducts so screws touching winding short it; symptoms; screw length 2 mm over arm thickness; multimeter continuity test.
[S14] FPV drone components table (prop, motor, LiPo, weight), Oscar Liang, https://oscarliang.com/table-prop-motor-lipo-weight/
     Published/updated: 2026-11 (page current) · Accessed: 2026-11-15 · Tier: B
     Supports: class-by-class motor size, KV, cell count, battery and weight ranges.
[S15] How to identify ESC firmware, Oscar Liang, https://oscarliang.com/identify-esc-firmware/
     Published/updated: 2023-11 (comments 2026-03) · Accessed: 2026-11-15 · Tier: B
     Supports: four firmware options; Bluejay for 8-bit, AM32 for 32-bit; switching erases memory; "stick with the firmware that your ESC came with for now".
[S16] T Motor Velox V2207 V3.0 5 in Freestyle 1750 KV, Zbotic, https://zbotic.in/product/t-motor-velox-v2207-v3-0-5%e2%80%b3freestyle-fpv-racing-drone-motor-4-6s-1750-kv/
     Published/updated: product page, reviews 2025 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: price INR 2,083.88 (INR 1,766 + GST) on 2026-11-15, INR 2,132.26 (INR 1,807 + GST) on 2026-11-27; "In Stock"; free shipping above INR 999.
[S17] EMAX ECO II Series 2207 1700KV Brushless Motor, Robocraze, https://robocraze.com/products/emax-eco-ii-series-2207-1700kv-brushless-motor-for-fpv-racing-drones
     Published/updated: product page · Accessed: 2026-11-15 · Tier: B (availability only)
     Supports: listed for India, INR 1,935 incl. GST (2026-11-27), "Only 6 left in stock" on 2026-11-15 and "Only 5 left" on 2026-11-27, free delivery above INR 999, "1700KV rating ideal for 5-inch drone builds using 4S-6S".

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| (none yet; draft-v1, unreviewed) | | | | |

## Fact-check log (v2, 27 Nov 2026)

Method: each claim below was checked against its cited page (fetched again on 27 Nov 2026, grep for the passage). Prices, stock and firmware releases were also compared with the live pages. No Indian law or duty rules appear in this dossier; the GST rate was checked from the retailer's own price split. Official Betaflight pages for RPM filtering still return 404, so Oscar Liang and the Betaflight developer's blog remain the sources for those claims.

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K15: BLHeli_32 shut down "4 June 2024" | corrected | Oscar Liang's report is dated 3 June 2024 (4 June is only the date of comments); ArduPilot says only "2024". Now "early June 2024". Still true that BLHeli_32 ESCs work but cannot be reflashed | [S4][S12] |
| Reason for the shutdown (export control, wartime use) | confirmed | Matches the company letter as relayed by Oscar Liang. Still one source | [S4] |
| K24 / Table E: Velox V2207 V3 1750 KV at INR 2,084 incl. GST, in stock | outdated | Now INR 2,132.26 (INR 1,807 + 18% GST), still in stock. The 18% GST split checks out | [S16] |
| K24 / Table E: EMAX ECO II 2207 1700 KV price and stock | corrected | Price now captured: INR 1,935 incl. GST; stock is "Only 5 left" (was 6) | [S17] |
| India note: motors "INR 1,100-2,100" | uncertain | Only two listings rechecked (INR 1,935 and 2,132). The INR 1,100 low end is unverified, so it is marked UNCERTAIN in the text | [S16][S17] |
| K16: AM32 open source (GPL-3.0), still evolving | confirmed | GPL-3.0 confirmed; repository now shows 482 commits; AM32 2.21 is the latest full release (12 Aug 2026), 2.22 pre-release (7 Nov 2026) | [S11] |
| K16: AM32 MCU list | corrected | Old list was partial and from 2023. README now lists STSPIN32F0, STM32F051, STM32G071, GD32E230, AT32F415, AT32F421, MCXA133 | [S11] |
| K17: Bluejay for BB21/BB51, based on BLHeli_S 16.7, DShot300/600, bidirectional DShot, BB10 dropped (last release 0.18.1) | confirmed | Added newest tags: v0.21.0 and a v0.21.1 release candidate | [S10] |
| K12: motor screw about 2 mm longer than arm thickness (5 mm arm, 7 mm screw); continuity test | confirmed | No change. Page also says use washers if screws are too long | [S13] |
| K7: thrust-to-weight guidance | corrected | Source says at least 2:1; more than 3:1 or 4:1 for slow cinematic; at least 5:1 for freestyle; racing 10:1 or 14:1 "not uncommon". Wording tightened (racing figures are not a target range) | [S1] |
| K4: 5 in KV 1600-2100 on 6S, 2300-2800 on 4S | confirmed | No change | [S1] |
| K5/K6, Table B: class ranges (5 in freestyle 4S 2300-2700, 6S 1700-2100, 300-450 g; 7 in 6S 1200-1400, 400-500 g) | confirmed | No change. Source also lists 8S 5 in rows (1500-1700 KV) not used here | [S14] |
| K13/K14: ESC amp rating is a limit; 60 A x 4 = 240 A; 100 A total is heavy; 30x30, 20x20 and 25.5x25.5 mm mounts; single ESCs rare | confirmed | No change | [S3] |
| Table D: Lumenier ELITE PRO 60 A and XRotor Micro 65 A specs | confirmed | No change (2S-6S / 3S-6S, 60/100 A and 65/80 A, 30.5 mm holes, 27 g and 15 g, AM32) | [S3] |
| K19, Table F: DShot 16 bits, 2048 steps, CRC, 26.7 / 53.3 / 106.7 microseconds, no calibration | confirmed | No change | [S7] |
| K20: DShot speed per loop rate (150/300/600) | confirmed | No change; BB1 "L" ESCs limited to 2 kHz and DShot150 | [S3][S8] |
| K21/K22: 36 notches (3 harmonics x 3 axes x 4 motors); poles 14 for 22xx-24xx, 12 for 08xx-16xx | confirmed | No change. The Betaflight developer's post says 14 is the default pole count | [S8][S9] |
| Bidirectional DShot on BLHeli_32 from 32.7 | confirmed | No change (Oscar Liang: 32.7 or newer) | [S8] |
| K18: BLHeli_32 to AM32 erases memory, no way back | confirmed | No change | [S4][S15] |
| ArduPilot: older BLHeli_32 bug, update to 32.10 | confirmed | No change | [S12] |
| Arithmetic (28,980 rpm; stator volumes 2,661 / 2,493 / 4,002 mm^3; 197 km/h; 9.9 kg/m^2; 26.7 microseconds) | confirmed | Recomputed; all correct | [S1][S2][S7] |
| Official Betaflight docs on bidirectional DShot / RPM filter | uncertain | Both guessed doc URLs still return 404; claims rest on [S8][S9] as before | n/a |
