# Electricity for FPV pilots: voltage, current, power, energy and sag

- **Topic ID:** electricity-essentials
- **Part:** C. How an FPV drone works
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** low (physics is stable; connector and component advice is semi-stable)

> Fast-track note: this is a compact v1 dossier. Every source below was opened in this session. Where a number could not be sourced to a measurement, it is labelled as a worked example or as UNCERTAIN, not as a fact.

## 1. Beginner summary

An FPV drone is a battery, a few electronic boards and four motors joined by wires. Five ideas explain almost everything the pilot sees.

1. **Voltage (volts, V)** is the electrical "push". A LiPo cell is 3.7 V nominal and 4.2 V full; the **S** number counts cells in series, so a 6S pack is 22.2 V nominal and 25.2 V full [S1]. (LiHV packs charge to 4.35 V per cell instead; only charge a pack to 4.35 V if it is marked LiHV [S1].)
2. **Current (amps, A)** is the flow. The motors, not the battery, decide how much flows: more throttle, more amps.
3. **Power (watts, W) = volts x amps.** Power is what makes thrust. The same power needs fewer amps on a higher-voltage pack: 1000 W is about 60 A on 4S but under 40 A on 6S [S17].
4. **Resistance (ohms) wastes power as heat.** Every battery, wire, solder joint and connector has some. The voltage lost is V = I x R and the heat is P = I^2 x R. That is why thin wires and small plugs get hot, and why a battery's voltage dips when you punch the throttle: **voltage sag** [S1][S12].
5. **A short circuit is a path with almost no resistance**, so the current is huge. Carbon fibre conducts, exposed pads touch the frame, and a reversed plug can kill an ESC. Two cheap habits prevent most damage: a **continuity check** with a multimeter before the first power-up [S3] and a **smoke stopper** (or a commercial equivalent) on the first connection [S4][S19].

Land by about 3.5 V per cell under load (roughly 10% charge left), and remember that sag makes the on-screen number look lower than the resting voltage [S2].

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | LiPo cell nominal and full-charge voltage | 3.7 V nominal, 4.2 V full (LiHV: up to 4.35 V, only if the pack is rated for it) | VERIFIED | [S1] | 2026-11 |
| K2 | Series (S) adds voltage | 1S 4.2 V, 2S 8.4 V, 3S 12.6 V, 4S 16.8 V, 6S 25.2 V when full | VERIFIED | [S1] | 2026-11 |
| K3 | Electrical power | P (W) = V (V) x I (A) | VERIFIED | [S17] | 2026-11 |
| K4 | Same power needs less current at higher voltage | 1000 W = about 60 A at 16.8 V (4S), under 40 A at 25.2 V (6S) | VERIFIED | [S17] | 2026-11 |
| K5 | Max current a pack can deliver is capacity x C rating | Max A = capacity (Ah) x C; advertised C ratings are often exaggerated | VERIFIED | [S1] | 2026-11 |
| K6 | Voltage sag is normal; the pack recovers when the throttle is reduced or after landing | e.g. dip to about 3.3 V/cell on a hard punch-out | VERIFIED | [S1][S2] | 2026-11 |
| K7 | Land at about 3.5 V per cell (about 10% left); 3.0 V is a lower limit, not a target | 6S: 21.0 V; 4S: 14.0 V; 1S: 3.5 V | VERIFIED | [S1][S2] | 2026-11 |
| K8 | Tiny whoops (1S) sag far more; pilots land at 3.1-3.2 V under load and the pack should recover to about 3.5 V | Recovery after 10-15 min rest | PROBABLE | [S1][S2] | 2026-11 |
| K9 | Resistance makes the pack heat and sag; internal resistance rises with use and age | Low R: current on demand, pack stays cool. High R: voltage drops on load | VERIFIED | [S12] | stable |
| K10 | Pack resistance includes cell interconnects, fuses and wiring, not only the cells | Peripherals can more than double the cell resistance | VERIFIED | [S12] | stable |
| K11 | DC-load method for internal resistance: Ri = (V_open - V_loaded) / I | Ohm's law applied to a pack | VERIFIED | [S13] | stable |
| K12 | Amass XT60-F (genuine) rating, manufacturer spec | 35 A rated at 12 AWG with temperature-rise limit 85 K (most retailers and Holybro still quote 30 A); contact resistance <= 1.0 mOhm; 80 V DC; plug life 100 cycles | VERIFIED | [S5] | 2025 spec |
| K13 | Holybro quotes genuine Amass XT60 with 12 AWG as 30 A continuous (4 h, <60 C rise) and 60 A burst (1 min) | Differs from [S5] (35 A at a different test condition) | PROBABLE | [S6][S5] | 2022-ish (page "updated 4 years ago") |
| K14 | Oscar Liang's rule-of-thumb connector ratings (continuous / burst) | JST 5/10 A; 2 mm bullet 20/40 A; XT30 30/60 A; XT60 60/180 A | PROBABLE (his tests; exceed the manufacturer figures in K12-K13; the same page also says the "official datasheet" gives XT60 60 A, which conflicts with [S5]) | [S10] | revised 2026-09 |
| K15 | Connector choice by drone class | BT2.0 or A30 for 1S whoops; XT30 for 2S-4S micros; XT60 for 5-inch and larger | PROBABLE | [S1] | 2026-11 |
| K16 | PH2.0 has higher resistance and more sag than BT2.0, A30, GNB27 and XT30 at a 12 A load; the other four performed similarly | Weights: PH2.0 0.4 g, BT2.0 0.6 g, A30 0.6 g, GNB27 0.8 g, XT30 1.6 g | PROBABLE (one tester) | [S11] | 2023-06 |
| K17 | Wire gauge rule: lower AWG number = thicker wire = more current. Typical 6S 5-inch: 14 AWG battery lead, 18-20 AWG ESC and motor wires, 28 AWG for signals | Weight per metre: 20 AWG 7.5 g, 18 AWG 11 g, 16 AWG 20 g, 14 AWG 27 g, 12 AWG 39 g | PROBABLE | [S10] | undated |
| K18 | A connection is limited by its thinnest wire | Match gauge when extending | PROBABLE | [S10] | undated |
| K19 | Smoke stopper current limit is about bulb watts / battery volts | 27 W bulb on 12.6 V gives about 2.1 A; the 7 W filament allows about 0.5 A. The bulb is a 12 V part: use a 3S pack (an empty 4S is the stated limit, about 15 V); do not use a 6S pack on it | PROBABLE | [S4] | 2018 |
| K20 | A smoke stopper limits current; it does not make a wrong build safe | "NOT bulletproof" | PROBABLE | [S4] | 2018 |
| K21 | Fast RPM changes (hard braking) cause ESC voltage spikes above battery voltage; a low-ESR capacitor across the battery pads is the preferred fix | Capacitor rating 1.5-2x pack voltage; 6S: 35 V or 50 V, 4S: 25 V or 35 V | PROBABLE | [S7][S9] | 2026-02 |
| K22 | Typical FC regulator rails | 5 V and 9 V BECs, each rated 2 A on one popular FC (also 3.3 V 500 mA); digital HD VTXs commonly use the 9 V rail | PROBABLE (one board; check your own FC) | [S16] | undated |
| K23 | Multimeter essentials for FPV | Continuity (power off), DC volts, resistance, and current in series only | VERIFIED | [S3] | 2026-09 |
| K24 | Carbon fibre frames can conduct, so an exposed positive pad or wire touching a frame edge can short | Top/bottom clearcoat is usually insulating; cut edges are not | COMMUNITY | [S15] | 2018 |
| K25 | A tiny whoop (1S, 65 mm) pulled about 11 A in gentle flight; a lighter 25 g build pulled 3-4 A | One forum pilot, OSD readings, BT2.0 or PH2.0 | COMMUNITY | [S14] | 2023-11 |
| K26 | A 6S high-KV 5-inch build: limiting full throttle to 70% cut peak current to about 65-70 A | One expert's build | PROBABLE (single build) | [S18] | undated (about 2018-2019) |

## 3. Detailed findings

### 3.1 What current and power do a 1S whoop and a 6S 5-inch draw?

**Honest summary: I found no authoritative measured hover figure for either class.** What can be said, with sources:

- **1S 65 mm whoop.** One forum pilot reading current on the OSD reports about 11 A for several stock 3-blade-prop whoops weighing 32-34 g with battery, and 3-4 A for a lighter 25 g build with 2-blade props [S14]. Oscar Liang's connector test used a 12 A load because "a typical tiny whoop draws fewer amps than this" [S11]. At 3.7 V nominal, 11 A is about 41 W. This is community data (COMMUNITY).
- **6S 5-inch.** Oscar Liang describes a high-KV 6S build whose full-throttle current was brought down to about 65-70 A by limiting throttle to 70% [S18]. He also notes that motor current rises faster than RPM, so efficiency falls at high throttle [S18]. A 2026 vendor blog gives a bench table for 2207 motors on 5-inch props and 6S: about 6.8-7.2 A per motor at 50% throttle, and says that static bench tests overstate in-flight current by 10-15% [S21]. That source is a motor shop's blog with no raw data, so treat its numbers as UNCERTAIN; they are only consistent in order of magnitude with [S18].
- **Quad-level estimate (worked example, not a sourced fact).** Four motors at about 7 A each is about 28 A total at a 50% throttle point; at 22.2 V that is about 620 W. Full-throttle punch-outs reach tens of amps per motor and total pack current of 60 A or more [S18]. Pilots should confirm with their own OSD current readout.

Useful, sourced ratios: Oscar Liang says that on a quad with a calibrated current sensor you should land at about 90% of capacity used [S2]. Flight time for a steady current is capacity x usable fraction / average current (simple arithmetic; see the widget in section 8).

**The ESC current rating is a limit, not a draw.** A 60 A rating does not push 60 A into the motors; it is the most the ESC can handle, and it can't be "too high" [S8]. On a 4-in-1 ESC the rating is per motor output (60 A each, so 240 A in total on paper) [S8]. The ESC must also support your pack voltage: check its input range (many stop at 4S or 6S) before you plug in a bigger pack [S8]. ESCs list a continuous and a burst rating (burst typically under 10 s) [S8].

### 3.2 Ohm's law, power, heating and why thin wires and small connectors get hot

- **Ohm's law:** V = I x R. Voltage lost across a part = current x its resistance.
- **Power lost as heat:** P = I x V = I^2 x R. Doubling the current quadruples the heat. This is the single most useful idea for wires and plugs.
- **Worked example from a sourced figure.** The Amass XT60 contact resistance is at most 1.0 mOhm [S5]. At 30 A: P = 30^2 x 0.001 = 0.9 W of heat in the contact. At 60 A: 3.6 W. A few watts in a small plastic housing is why a worn or badly soldered XT60 can melt. (Resistance of a *worn* plug is higher than the new-part limit; that part is my inference.)
- **Wires:** current rating depends on gauge. Oscar Liang's guideline for burst current: 10 AWG 250 A, 12 AWG 160 A, 14 AWG 110 A, 16 AWG 80 A, 18 AWG 50 A, 20 AWG 30 A, 22 AWG 24 A, 24 AWG 20 A. He says the table is for burst demand, and that a table figure is a continuous rating if not stated otherwise [S10]. He uses 14 AWG on 6S 5-inch battery leads even though full-throttle current can exceed the continuous rating, and does not consider it a major issue in practice, because the draw is brief [S10]. A beginner on a first build should follow the thicker choice (12-14 AWG) that most 5-inch kits ship with [S10].
- **Connectors.** Ratings disagree, so pick the safer one. The manufacturer's own sheet says 35 A for XT60 under a defined temperature-rise test [S5]; Holybro, quoting genuine Amass parts, says 30 A continuous / 60 A burst [S6]; Oscar Liang's testing suggests XT60 handles far more (60 A continuous, 180 A burst for 10 s) and XT30 about 30 A continuous / 60 A burst [S10]. The beginner rule: **trust the manufacturer sheet for design, treat blog tests as evidence of margin, and never run a connector near its limit on a hot day.** XT30 is for about 20 A or less in practice; Oscar Liang says an XT30 is better suited to larger micros that draw "20 A or higher" than a BT2.0 is [S11], while [S1] puts XT30 on 2S-4S micros.
- **1S whoop connectors** (BT2.0, A30, PH2.0): in a 12 A discharge test on a 2S pack, PH2.0 showed more sag because of its higher resistance; BT2.0, A30, GNB27 and XT30 were similar, so on a whoop weight decides and A30 and BT2.0 win [S11]. That is a single tester's result (PROBABLE).
- **Fakes and wear:** counterfeit or cheap XT plugs may not meet the genuine spec (genuine plug life is 100 cycles per [S5]); the Holybro table is explicitly for "genuine Amass" connectors [S6].

### 3.3 What do S and P do to voltage, capacity and current?

- **S (series)** adds voltages; capacity (mAh) stays the same as one cell [S1]. 4S 1500 mAh = 14.8 V nominal, 1.5 Ah [S1].
- **P (parallel)** adds capacities and the current the pack can deliver, voltage stays the same. (Standard circuit rule; the sources opened here describe S packs only. A "2S2P" pack is two 2S strings in parallel: 7.4 V, double the capacity. Most hobby FPV packs are S-only, so beginners rarely meet P; it appears in Li-ion packs for long-range, which belongs to the batteries topic.)
- **Energy (watt-hours) = nominal voltage x capacity (Ah).** Example: 6S 1300 mAh = 22.2 V x 1.3 Ah = 28.9 Wh. Energy is what airline rules count, and it is what flight time depends on (see travel topics).
- **Max current = capacity x C rating** [S1]. A 1500 mAh 75C pack gives 1.5 x 75 = 112 A on paper. Oscar Liang warns that ratings "are often exaggerated" [S1]; use them to compare within a brand, not across brands. The C-rate you actually ask for is I / capacity: 12 A from a 300 mAh pack is 40C (derived).
- **Voltage:** do not put a higher-S pack on a drone that was built for fewer cells; the higher voltage can damage electronics and motors [S1].

### 3.4 Why does the on-screen voltage dip under throttle, and what does it mean for landing?

A real pack behaves as a perfect voltage source in series with a small internal resistance (a standard model; [S12] says that the pack's resistance determines how much the voltage falls under load).

V_terminal = V_open - I x R_pack

Higher current, higher R (older pack, cold pack, tiny pack, small connector, long thin wires) gives more sag. Battery University states the effect plainly: low resistance means high current on demand with a cool pack; high resistance means restricted current, falling voltage and a hot pack, and the equipment shuts off "leaving energy behind" [S12]. Internal resistance rises with use and age [S12], and cold worsens sag [S1].

Worked example (illustrative numbers, not measured): R_pack = 0.015 ohm (15 mOhm) at 60 A: drop = 0.9 V across the whole 6S pack, about 0.15 V per cell. If the resting 6S voltage is 21.0 V (3.5 V/cell), the screen shows about 20.1 V during punch-out and recovers when you ease off. If R doubles with age, the same punch-out drops 1.8 V and a low-voltage alarm may trigger early.

What to do: **landing guidance is "start thinking about landing at 3.5-3.6 V per cell" [S1]; "3.5 V per cell is about 10% left" [S2]; do not rely on voltage alone, use consumed mAh as well, since sag makes voltage fluctuate** [S2]. Whoop pilots land at 3.1-3.2 V because sag is larger, but a beginner should check recovery after landing: it should rise above 3.5-3.6 V [S1].

### 3.5 Which devices go on which regulator rail?

A flight controller or ESC board makes lower voltages from the battery with regulators (BECs). On one popular FC the BECs are 9 V 2 A, 5 V 2 A and 3.3 V 500 mA [S16].

| Rail | Typical loads | Notes |
|---|---|---|
| Battery (direct, via pads) | ESC, motors; some digital VTXs and cameras allow direct battery input | Check the part's input range (e.g. some HD units accept 2S-6S) |
| 9-10 V | Digital HD air units/VTXs (DJI, Walksnail, HDZero) | Oscar Liang recommends the 9 V BEC for the VTX to reduce the chance of voltage spikes damaging it; he highlights it for digital systems [S16] |
| 5 V | Receiver, GPS, buzzer, LEDs, many cameras | Total load must stay inside the BEC rating (2 A on [S16] board) |
| 3.3 V | Microcontroller, sensors; some receivers | Low current (500 mA on [S16]) |

**What happens on the wrong rail:** a 5 V-only part on 9 V is over-voltaged and can die; a 9 V VTX on 5 V may not start or may reset (my reading of the device ranges; always check the part's label). Worked rule: **P (BEC) = rail V x total load A**. A 9 V 2 A rail supplies 18 W, so an HD VTX drawing more than that needs another source. I did not verify per-device ratings in this session; always read the specific board's manual (community note: one forum reader asks whether 9 V x 2 A = 18 W is enough for an HDZero VTX, which shows that this is a common point of confusion [S16 comments]).

### 3.6 Low-ESR capacitors and voltage spikes

When motor RPM changes quickly, especially during active braking, ESCs produce voltage spikes much higher than the battery voltage, which can exceed the ratings of the ESC parts and cause damage, including an ESC catching fire on disarm or crash [S9]. A capacitor buffers spikes and noise; common sizes are 220-1000 uF, with larger capacitors for bigger or more powerful quads (by size: 2-inch 220-330 uF; 3-4 inch 330-470 uF; 5-inch 680-1000 uF; 6-7 inch 1000-2200 uF), and the voltage rating should be 1.5-2x the pack voltage (3S: 16 V or 25 V; 4S: 25 V or 35 V; 6S: 35 V or 50 V) [S7]. Low ESR (equivalent series resistance) means the capacitor can absorb and release energy faster, so filtering is better [S7]. Oscar Liang considers capacitors preferable to TVS diodes, which cap spikes but smooth less; one ExpressLRS developer's tests showed little benefit from TVS diodes [S9]. Put the capacitor as close as possible to the ESC power pads with short leads (Oscar Liang's guide covers this; I did not review the placement section in detail).

### 3.7 What does an ESC do? (plain-English model)

The ESC is the "muscle". The flight controller (the brain) says "motor 3: 40% power". The ESC takes battery power and switches it, thousands of times a second, into the three motor wires in the right sequence so that the motor's magnets are pulled around. The switches are MOSFETs; the sequencing is called commutation and must be precisely timed [S8]. Throttle commands arrive digitally (DShot) from the FC [S8]. Power is controlled by switching rapidly on and off (PWM), not by wasting extra voltage as heat. Consequences for a beginner: (1) the battery current goes to the ESC, not the FC; (2) a dead short on the ESC is a dead short on the battery; (3) the ESC current rating is a ceiling [S8]; (4) hard braking creates the spikes of 3.6.

### 3.8 Shorts, polarity, carbon fibre and the smoke stopper

- **Carbon fibre conducts.** Builders treat the frame as conductive: an exposed positive pad or wire touching a cut carbon edge can short, whereas the factory clearcoat on the top and bottom faces is normally non-conductive (community statement, [S15]). Conductive carbon dust is a related hazard [S15 / community; not strongly sourced]. Practical rules for the teacher: insulate or space the stack from the frame, use nylon or rubber standoffs where appropriate, and keep loose wires clear of the carbon edges. I found no Tier A source on the electrical conductivity of carbon fibre composites in this session; that fact is COMMUNITY-confirmed and consistent with how builders insulate stacks.
- **Reversed polarity** (battery plugged in backwards) can destroy an ESC instantly. A commercial smoke-stopper alternative (Vifly ShortSaver) was tested by Oscar Liang to protect an ESC against reversed polarity and to cut off at over-current [S19]. Always verify polarity with the multimeter in DC-volts mode: a negative reading means the probes are reversed, which also identifies the battery's positive and negative leads [S3].
- **Smoke stopper:** a light bulb in series with the battery lead limits current to roughly bulb watts / battery volts: 27 W bulb on 12.6 V is about 2.1 A, and the low 7 W filament allows about 0.5 A [S4]. If there is a short, the bulb glows brightly and the quad is spared. It is not bulletproof; a wrongly wired part can still be damaged by a small continuous current [S4]. The bulbs are rated 12 V, so [S4] says to test with a 3S pack (up to about 15 V is said to be fine); a full 6S pack (25.2 V) is far beyond that, so test a 6S build from a 3S pack or use a commercial stopper rated for the voltage.
- **A short on motor pads:** a multimeter may beep between adjacent motor pads even when nothing is wrong, because motor winding resistance is below 100 mOhm; Oscar Liang recommends spinning the motor by hand instead: a healthy motor spins freely for a moment, a shorted one stops almost at once [S20].

### 3.9 The essential multimeter checks

From [S3] (a basic meter costs about $10 and lasts for years; continuity mode is the one feature to insist on):

1. **Continuity across the battery lead (power off, battery unplugged):** check positive to negative before the first power-up. A continuous beep or near-zero resistance that does not rise = real short; do not plug in. A brief beep that fades is the capacitors charging and is normal.
2. **Continuity between neighbouring pads and solder joints:** find solder bridges; also check which pads are tied together (ground, 5 V, 9 V).
3. **Motor screw check:** one probe on the motor screw, the other on each motor wire; a beep means the screw is touching the winding (motor screws too long).
4. **DC volts:** battery voltage, polarity, and the 5 V and 9 V rails.
5. **Current (rarely needed):** must be in series, never across a battery in current mode, or the meter's fuse blows [S3].

Order for a first power-up (the teachers can adapt): continuity check, then smoke stopper on the low-current setting, then the high-current setting, then the real battery [S4][S3].

## 4. Data tables

**LiPo pack voltages (per cell 3.7 V nominal, 4.2 V full) [S1]; landing-threshold arithmetic from [S2] (3.5 V/cell)**

| Pack | Nominal (V) | Full (V) | Land at 3.5 V/cell (V) |
|---|---|---|---|
| 1S | 3.7 | 4.2 | 3.5 |
| 2S | 7.4 | 8.4 | 7.0 |
| 3S | 11.1 | 12.6 | 10.5 |
| 4S | 14.8 | 16.8 | 14.0 |
| 6S | 22.2 | 25.2 | 21.0 |

**Current needed for the same power (P = V x I), arithmetic from K3-K4**

| Power | 1S (3.7 V) | 4S (14.8 V) | 6S (22.2 V) |
|---|---|---|---|
| 100 W | 27 A | 6.8 A | 4.5 A |
| 500 W | 135 A | 34 A | 22.5 A |
| 1000 W | 270 A | 68 A | 45 A |

(Nominal voltages used; [S17] uses full-charge 16.8 V and 25.2 V and gets about 60 A and under 40 A.)

**Connector and wire reference**

| Item | Typical use | Rating (source) | Weight / notes |
|---|---|---|---|
| PH2.0 | older 1S whoops | JST class 5 A (10 A burst) [S10] | 0.4 g (pair) [S11]; most sag [S11] |
| BT2.0 / A30 | 1S whoops | tested at 12 A with low sag [S11] | 0.6 g [S11] |
| XT30 | 2S-4S micros | 30 A (60 A burst) [S10] | 1.6 g [S11] |
| XT60 | 5-inch and larger | 35 A at 12 AWG, 85 K rise [S5]; 30 A cont. / 60 A burst [S6]; 60 A / 180 A [S10] | contact resistance <= 1.0 mOhm [S5] |
| 12 / 14 / 16 / 18 / 20 AWG | battery lead / battery lead / long-range lead / ESC and motor wires / micro XT30 | burst guide 160 / 110 / 80 / 50 / 30 A [S10] | 39 / 27 / 20 / 11 / 7.5 g per m [S10] |

**Capacitor selection (guideline from [S7])**

| Pack | Capacitor voltage | Capacitance by size |
|---|---|---|
| 3S (12.6 V) | 16 V or 25 V | by drone size, not pack: |
| 4S (16.8 V) | 25 V or 35 V | 3-4 inch: 330-470 uF; 5-inch: 680-1000 uF |
| 6S (25.2 V) | 35 V or 50 V | 6-7 inch: 1000-2200 uF (5-inch: 680-1000 uF) |

## 5. India-specific notes

- The topic brief says the India angle is minimal; 230 V mains charging is covered in charging-and-lipo-safety-india.
- Genuine XT60 and XT30 connectors from Amass are the ones the ratings refer to [S5][S6]; cheap lookalikes sold online may have higher resistance. I did not research Indian retailers in this fast-track pass.
- Heat: hot Indian weather raises pack temperature, which lowers internal resistance (less sag), but heat also stresses connectors and wires; [S12] notes that temperature affects resistance, while [S1] covers cold weather. No India-specific measurement was found.

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "Higher C rating always means a better battery." | C ratings are often exaggerated and not comparable across brands [S1]. |
| "A 60 A ESC pushes 60 A into my motors." | The rating is a limit, not the draw [S8]. |
| "Voltage sag means the battery is empty." | Sag is normal and recovers; use voltage plus mAh used [S1][S2]. |
| "A big connector is always safer." | Weight penalty, and on whoops no benefit [S10][S11]. |
| "More cells on any drone is fine." | Higher voltage can damage parts built for fewer cells [S1]. |
| "A beep on the multimeter always means a short." | Charging capacitors cause a brief beep [S3]; motor windings cause false beeps between motor pads [S20]. |
| "A smoke stopper makes testing safe." | It only limits current [S4]. |
| "Carbon fibre is just plastic." | It can conduct; keep live pads off the frame (community, [S15]). |
| "Measure current by touching probes across the battery." | In current mode that is a short and blows the meter fuse [S3]. |

## 7. Uncertainty, disagreements, fast-changing items

- **Connector ratings disagree**: 35 A (manufacturer, specific test) [S5], 30 A / 60 A [S6], 60 A / 180 A [S10]. Not resolved; recommend the lower figures for guidance.
- **Hover and full-throttle currents** lack authoritative measurements in this pass (see 3.1). A MiniQuadTestBench-style dataset (thrust, current and power by throttle for each motor) would settle it; its data explorer was not readable by my tools.
- **Typical internal resistance values** (for example 12-18 mOhm for a healthy 6S pack) appeared only in vendor blogs I did not open, so they are not stated as facts; the widget should let the user choose R.
- Physics will not change; component choices (ESC firmware, BEC ratings, HD systems) will.

## 8. Teaching hooks

- **Water analogy:** voltage = pressure, current = flow, resistance = a narrow pipe; a narrow pipe at high flow loses pressure and heats up (friction).
- **Widget 1, Power and current:** inputs: cells S (1-6), per-cell voltage (3.0-4.2 V), power W. Outputs: V_pack = S x v; I = W / V_pack. Show how the same power needs less current on 6S than 4S (K4).
- **Widget 2, Sag simulator:** inputs: S, capacity mAh, R_pack (mOhm), throttle current I (A). Outputs: V_loaded = S x v_open - I x R_pack; per-cell voltage; flag "land now" when V_loaded / S < 3.3-3.5 V; heat in the pack = I^2 x R_pack. Let the learner raise R to simulate an old pack or a PH2.0 plug.
- **Widget 3, Heating in a wire or plug:** inputs: I (A), R (mOhm). Output: P = I^2 R (W), time to heat. Preset: XT60 contact 1.0 mOhm at 30 A = 0.9 W, at 60 A = 3.6 W (from [S5]).
- **Widget 4, Flight-time estimator:** t (min) = capacity (Ah) x 0.9 / average current (A) x 60 (the 90% rule is from [S2]; average current is the learner's logged value). Example: 1.3 Ah x 0.9 / 14 A x 60 = 5.0 min (example arithmetic).
- **Widget 5, Smoke stopper:** I_limit = bulb W / battery V (K19). Let learners pick a bulb and pack.
- **Widget 6, Rail load check:** sum the load currents of attached parts on a 5 V or 9 V rail and compare with the BEC rating (2 A on [S16] board); show watts = V x A.
- **Diagram ideas:** battery with internal-resistance box in series; the path of current from the battery through the ESC to the three motor wires; the continuity-check order of operations.
- **Demo:** a multimeter and a 3S pack to show polarity (negative reading when the probes are reversed [S3]); hand-spinning a motor with its wires twisted together to feel the short [S20].

## 9. Best existing learning material (curated)

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Use LiPo Batteries for FPV Drones, Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | 2026-11-03 | beginner | EXCELLENT | S, mAh, C rating, connectors, voltage sag, when to land | Affiliate links; no India angle; sag explained qualitatively only |
| R2 | Tutorial: How to Use a Multimeter to Test Your FPV Drone, Oscar Liang | https://oscarliang.com/multimeter-fpv/ | article | 2026-09-25 | beginner | EXCELLENT | Continuity, voltage, polarity checks | Meter model links are affiliate |
| R3 | Build a Smoke Stopper, Oscar Liang | https://oscarliang.com/smoke-stopper/ | article | 2018-05-15 | beginner | GOOD | Current-limit formula and how to use it | DIY with a 12 V automotive bulb (US parts); older article |
| R4 | Why Capacitors Are Important For FPV Drones, Oscar Liang | https://oscarliang.com/capacitors-mini-quad/ | article | 2026-02-18 | beginner | GOOD | Capacitor sizing by pack voltage | Practical only, no electronics background |
| R5 | Wires and connectors guide, Oscar Liang | https://oscarliang.com/wires-connectors/ | article | undated | beginner | GOOD (ratings from tests; exceed manufacturer figures) | AWG choice, weights, connector comparison | Conflicts with [S5][S6] on XT60 rating |
| R6 | Micro battery connectors testing, Oscar Liang | https://oscarliang.com/micro-battery-connectors-testing/ | article | 2023-06-04 | beginner | GOOD | PH2.0 vs BT2.0 vs A30 vs XT30, sag evidence | One tester, one pack |
| R7 | BU-802a Rising Internal Resistance, Battery University | https://batteryuniversity.com/article/bu-802a-how-does-rising-internal-resistance-affect-performance | article | undated | intermediate | GOOD | Why internal resistance causes heat and sag | Not drone-specific |
| R8 | Ohm's Law simulation, PhET (University of Colorado) | https://phet.colorado.edu/en/simulations/ohms-law | interactive | n/a | beginner | NOT ASSESSED | A page I opened was JavaScript-only; the search listing says users can vary voltage and resistance and see current change | I could not read its content, so I only list it as a candidate |

**Verdict:** For beginners, existing material covers batteries, connectors, multimeter use and the smoke stopper well (Oscar Liang), and links are suitable. **What is missing:** one short, India-agnostic page that ties Ohm's law, power, sag and heating together *with drone numbers* (amps per class, I^2R in plugs, sag arithmetic, BEC load budget), and anything on carbon fibre conductivity and regulator rails in plain language. Build that core ourselves as a short explainer with the widgets of section 8, and link out to R1, R2 and R5 for deeper reading.

## 10. Open questions

1. Measured hover and full-throttle current for a typical 5-inch 6S freestyle build and for 1S/2S whoops from an authoritative bench source.
2. A manufacturer datasheet for genuine XT30 (rating) and BT2.0/A30; I only found XT60 from Amass [S5].
3. Authoritative statement of carbon fibre electrical conductivity for builders (Tier A/B).
4. Typical pack internal resistance by size and age from an opened, credible source.
5. Per-device current and voltage limits for HD VTXs and cameras (for the rail table).
6. Whether the PhET Ohm's law page is worth linking (could not read it).

## 11. Sources

[S1] How to Use LiPo Batteries for FPV Drones: Beginner's Guide and Recommendations, Oscar Liang, https://oscarliang.com/lipo-battery-guide/
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: B
     Supports: cell 3.7 V nominal, 4.2 V full; S table; C rating; connector use by class; sag normal; land around 3.5-3.6 V; PH2.0 vs BT2.0/A30.

[S2] Decide When to Land FPV Drone by Monitoring Battery Voltage and mAh Consumption, Oscar Liang, https://oscarliang.com/monitor-measure-battery-voltage-alarm-drone/
     Published/updated: 2017-08 (updated 2024-05) · Accessed: 2026-11-15 (re-checked 2026-11-27) · Tier: B
     Supports: "At 3.5V per cell, approximately 10% of the charge is left"; 90% rule for mAh; whoop 1S sags more.

[S3] Tutorial: How to Use a Multimeter to Test Your FPV Drone, Oscar Liang, https://oscarliang.com/multimeter-fpv/
     Published/updated: 2026-09-25 · Accessed: 2026-11-15 · Tier: B
     Supports: continuity first, battery lead check, capacitor beep, polarity via negative reading, current in series.

[S4] Build a Smoke Stopper for Mini Quad and Drones, Oscar Liang, https://oscarliang.com/smoke-stopper/
     Published/updated: 2018-05-15 · Accessed: 2026-11-15 · Tier: B
     Supports: current limit = bulb watts / battery volts; 27 W on 12.6 V about 2.1 A; 7 W filament about 500 mA; not bulletproof.

[S5] XT60-F Product Specification (2025V0), Amass, https://www.china-amass.net/uploads/57.XT60-F-SPEC-2025V0.pdf
     Published/updated: 2025 (version 2025V0) · Accessed: 2026-11-15 · Tier A
     Supports: current rating 35 A (12 AWG, 85 K rise); 80 V DC; contact resistance <= 1.0 mOhm; plug life 100 times.

[S6] Connector & Wire Rating, Holybro docs, https://docs.holybro.com/power-module-and-pdb/power-module/connector-and-wire-rating
     Published/updated: about 2022 ("last updated 4 years ago") · Accessed: 2026-11-15 · Tier A (manufacturer for its own parts)
     Supports: genuine Amass XT60 with 12 AWG: 30 A continuous (4 h, <60 C rise), 60 A burst (1 min).

[S7] Why Capacitors Are Important For FPV Drones, Oscar Liang, https://oscarliang.com/capacitors-mini-quad/
     Published/updated: 2026-02-18 · Accessed: 2026-11-15 · Tier: B
     Supports: capacitance 220-1000 uF; low ESR; voltage rating 1.5-2x pack voltage; 6S 35 V or 50 V.

[S8] ESC guide for FPV drones, Oscar Liang, https://oscarliang.com/esc
     Published/updated: created 2016, updated 2026-06 · Accessed: 2026-11-15 · Tier: B
     Supports: ESC controls motor speed from FC commands; continuous vs burst rating; rating is a limit; commutation.

[S9] Using TVS Diodes to Protect Your FPV Drone from ESC Voltage Spikes, Oscar Liang, https://oscarliang.com/using-tvs-diode-in-fpv-drone/
     Published/updated: 2021-01-31 (comments to 2026-09) · Accessed: 2026-11-15 · Tier: B
     Supports: spikes occur during rapid RPM changes, especially active braking; capacitors preferred over TVS diodes.

[S10] Wires and connectors guide, Oscar Liang, https://oscarliang.com/wires-connectors/
     Published/updated: created 2014, revised 2023-03, product links updated 2026-09 · Accessed: 2026-11-15 · Tier: B
     Supports: AWG weights; burst-current table; 14 AWG battery lead on 6S 5-inch; connector ratings JST/bullet/XT30/XT60.

[S11] Micro battery connectors testing, Oscar Liang, https://oscarliang.com/micro-battery-connectors-testing/
     Published/updated: 2023-06-04 · Accessed: 2026-11-15 · Tier: B
     Supports: 12 A discharge test; PH2.0 highest sag; BT2.0/A30/GNB27/XT30 similar; connector weights.

[S12] BU-802a: How does Rising Internal Resistance affect Performance?, Battery University, https://batteryuniversity.com/article/bu-802a-how-does-rising-internal-resistance-affect-performance
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: "High resistance causes the battery to heat up and the voltage to drop"; resistance rises with use and age; pack resistance includes interconnects and wiring.

[S13] BU-902: How to Measure Internal Resistance, Battery University, https://batteryuniversity.com/article/bu-902-how-to-measure-internal-resistance
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: DC load method: open-circuit voltage, brief load, resistance from the voltage drop.

[S14] Tiny Whoop Current Draw and Flight Times (forum thread), IntoFPV, https://intofpv.com/t-tiny-whoop-current-draw-and-flight-times
     Published/updated: 2023-11-04 · Accessed: 2026-11-15 · Tier C
     Supports: one pilot: stock 65 mm whoops draw "11-ish amps"; a 25 g build 3-4 A, per OSD.

[S15] Ground ESC to carbon fiber (forum thread), IntoFPV, https://intofpv.com/archive/index.php/thread-5437.html
     Published/updated: 2018-03-15 · Accessed: 2026-11-15 · Tier C
     Supports: positive touching carbon frame could short; top/bottom clearcoat non-conductive, sides the concern.

[S16] Review: SpeedyBee F405 V3 FC/ESC Stack, Oscar Liang, https://oscarliang.com/speedybee-f405-v3/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: BEC 9 V 2 A + 5 V 2 A + 3.3 V 500 mA; power the VTX from 9 V to reduce spike damage.

[S17] 6S vs 4S LiPo for FPV Drones, Oscar Liang, https://oscarliang.com/6s-mini-quad-racing-drone
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: P = V x I; 1000 W is nearly 60 A on 4S and under 40 A on 6S.

[S18] Testing 6S Mini Quad with High KV Motors, Oscar Liang, https://oscarliang.com/6s-high-kv-motors/
     Published/updated: undated (update note May 2019) · Accessed: 2026-11-15 · Tier: B
     Supports: limiting throttle to 70% gives about 65-70 A max; current rises faster than RPM.

[S19] Review: Vifly ShortSaver (Smoke Stopper Alternative), Oscar Liang, https://oscarliang.com/vifly-shortsaver
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: protected the ESC against reversed polarity; over-current protection worked.

[S20] How to Check If ESC Motor Pads are Short-Circuited, Oscar Liang, https://oscarliang.com/check-esc-motor-pads-short/
     Published/updated: 2024-06-09 · Accessed: 2026-11-15 · Tier: B
     Supports: multimeter may beep falsely across motor pads (motor resistance under 100 mOhm); hand-spin test.

[S21] FPV Motor KV Efficiency Testing: Real-World Current Draw, Thrust, and Flight Time Measurement (2026 Guide), UAVModel blog, https://blog.uavmodel.com/fpv-motor-kv-efficiency-testing-real-world-current-draw-thrust-and-flight-time-measurement-2026-guide/
     Published/updated: 2026 · Accessed: 2026-11-15 · Tier C (vendor blog; use with caution)
     Supports: 2207 on 5-inch prop, 6S, about 6.8-7.2 A at 50% throttle; static tests overstate in-flight amps by 10-15%.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| - | - | Not yet reviewed (draft-v1) | - | - |
| v2 | Fact-check pass 2026-11-27 | See the fact-check log at the end | - | Edits applied in place |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| LiPo cell 3.7 V nominal, 4.2 V full; S table (K1, K2) | confirmed | Added a LiHV caveat (4.35 V per cell) because charging a normal LiPo to 4.35 V is a safety risk | [S1] |
| Land at about 3.5 V per cell, about 10% left; 3.0 V is a lower limit (K7) | confirmed | Nothing; S1 also says "3.5-3.6 V", already quoted in 3.4 | [S1][S2] |
| Whoops land at 3.1-3.2 V and recover to about 3.5 V (K8) | confirmed | Nothing | [S2][S1] |
| 1000 W is about 60 A on 4S and under 40 A on 6S (K4); worked-example arithmetic (tables, sag, I^2R, Wh, flight time) | confirmed | Re-ran every number; all correct | [S17] |
| C rating is often exaggerated (K5) | confirmed | Nothing | [S1] |
| Amass XT60 35 A, 1.0 mOhm, 80 V, 100 cycles (K12) | confirmed | Made clear this is the XT60-F sheet; retailers and Holybro still quote 30 A | [S5]; WebSearch of retailer listings (30 A) |
| Holybro: XT60 30 A continuous / 60 A burst (K13) | confirmed | Page still reads as in the dossier; "last updated 4 years ago" | [S6] |
| Oscar Liang connector ratings: JST 5/10, bullet 20/40, XT30 30/60, XT60 60/180 A (K14) | corrected | Ratings match, but the same page calls 60 A XT60 the "official datasheet" figure, which conflicts with Amass 35 A; flagged. Source date fixed (revised 2023-03, links 2026-09) | [S10][S5] |
| Wire gauge burst table and weights per metre (K17) | confirmed | Nothing | [S10] |
| PH2.0 sags most; connector weights (K16) | confirmed | Nothing (test used a 2S 300 mAh LiHV pack at 12 A) | [S11] |
| Smoke stopper: 27 W on 12.6 V is about 2.1 A; 7 W is about 0.5 A; not bulletproof (K19, K20) | corrected | Added missing safety limit: bulbs are 12 V parts, tested on 3S (about 15 V at most). Not for a 6S pack | [S4] |
| Capacitor voltage rating 1.5-2x pack voltage; 6S 35/50 V; 4S 25/35 V (K21) | confirmed | Added the 3S row | [S7] |
| Capacitor sizes by pack (table in section 4) | corrected | Source sizes by drone size: 3-4 inch 330-470 uF, 5-inch 680-1000 uF, 6-7 inch 1000-2200 uF. Old table said 6S 470-1000 uF for 4-7 inch and understated large quads | [S7] |
| Spikes on hard braking; capacitor preferred to TVS (K21) | confirmed | Source date fixed to 2021-01-31 | [S9] |
| ESC rating is a limit; burst under 10 s (3.1) | confirmed | Added that 4-in-1 ratings are per motor and that the ESC must support the pack voltage | [S8] |
| FC BECs 9 V 2 A, 5 V 2 A, 3.3 V 500 mA; use 9 V for VTX (K22) | confirmed | Still one board (SpeedyBee F405 V3); remains PROBABLE | [S16] |
| Multimeter: continuity first, brief beep from capacitors; about $10 (K23) | confirmed | Nothing | [S3] |
| Motor pad beep, motor resistance under 100 mOhm, hand-spin test | confirmed | Nothing | [S20] |
| Whoop draws about 11 A; light 25 g build 3-4 A (K25) | confirmed | Nothing; still one forum pilot (COMMUNITY) | [S14] |
| 70% throttle limit gives about 65-70 A (K26) | confirmed | Nothing; single build, still dated about 2018-19 | [S18] |
| Pack resistance includes interconnects, fuses and wiring; heat lowers resistance (K10, section 5) | confirmed | Nothing | [S12] |
| Carbon edges can conduct; clearcoat faces do not (K24) | uncertain | Unchanged; still only a 2018 forum statement (Tier C), as already labelled COMMUNITY | [S15] |
| 2207 motors draw about 7 A at 50% throttle (S21) | uncertain | Unchanged; vendor blog not re-checked, stays UNCERTAIN | [S21] |

