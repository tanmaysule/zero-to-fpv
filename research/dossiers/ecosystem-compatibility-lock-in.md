# What talks to what: compatibility, lock-in and reading product listings

- **Topic ID:** ecosystem-compatibility-lock-in
- **Part:** E. Choosing your path
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

An FPV drone is a stack of separate "conversations", and each one needs both ends to speak the same language:

1. **Radio to receiver** (your sticks to the drone). Today almost everyone uses ExpressLRS (ELRS). ELRS has two generations, 3.x and 4.x, that cannot talk to each other. A radio and every receiver it flies must share the major version. FlySky, old FrSky and toy-kit radios cannot fly ELRS drones at all.
2. **Video transmitter to goggles** (the picture). Analog, DJI, Walksnail Avatar, Walksnail Ascent and HDZero are five closed families. Almost nothing crosses between them. Your goggles choose your drones.
3. **DJI controllers to DJI drones.** The FPV Remote Controller 3 is the only DJI controller with true manual (acro) mode, and it needs goggles.
4. **Battery, connector, charger.** Cell count (1S, 2S, 4S, 6S) must fit the drone's electronics. The plug (BT2.0, A30, XT30, XT60) must fit the drone. The charger must fit both the plug and the chemistry.
5. **Parts inside the drone.** Mounting hole pattern (20, 25.5 or 30.5 mm), voltage range and spare serial ports (UARTs) decide whether parts fit and work together.

Buying words add a trap: BNF (bind-and-fly) means the drone has a receiver but you bring the radio. PNP (plug-and-play) means no receiver. "ELRS 2.4" does not say 3.x or 4.x.

Safe defaults in November 2026: an ELRS radio running EdgeTX, ELRS receivers kept on one major version, one video family chosen on purpose, and XT30 or XT60 for anything above 1S. Dead ends: FrSky D8, toy protocols, STM32 ELRS gear (R9M, Happymodel PP, Ghost), BLHeli_32 ESCs and DJI O3 gear.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | ELRS 4.x cannot link with 3.x, 2.x or 1.x | Radio module and every receiver must share the major version | VERIFIED | [D1] K2 | 2026-11 |
| K2 | Latest ELRS releases | 4.1.0 (17 Jul 2026, Latest); 3.6.4 (8 Jun 2026) is the newest 3.x | VERIFIED | [S12][D1] K4,K5 | 2026-11-27 |
| K3 | ELRS 4.0 dropped STM32-based hardware | FrSky R9M, Happymodel PP and ImmersionRC Ghost cannot run 4.x | VERIFIED | [D1] K3 | 2026-11 |
| K4 | Whoops with the receiver built into the flight controller (SPI) | Default Betaflight builds speak ELRS 3; ELRS 4 needs Betaflight 2026.6.1 or later built with the ELRSV4 flag, after which ELRS 3 radios cannot connect | VERIFIED | [D1] K7; [D5] K8 | 2026-11 |
| K5 | Latest Betaflight on 27 Nov 2026 | 2026.6.2 (16 Sep 2026) | VERIFIED | [S13][D5] K2 | 2026-11-27 |
| K6 | ELRS transmitter and receiver regulatory domains should match | ELRS Lua documentation: "TX and RX Regulatory Domains should match" | VERIFIED | [S8] | 2026-11 |
| K7 | UART-based ELRS receivers talk to the flight controller over CRSF | Wire receiver TX to the FC RX pad of the same UART number; set Serial Receiver Provider to CRSF | VERIFIED | [S9][S10] | 2026-11 |
| K8 | DJI O4 air units work only with DJI goggles | Goggles 3 and N3 (with FPV Remote Controller 3); Goggles 2 and Integra (with FPV Remote Controller 2); third-party goggles not supported | VERIFIED | [S11][D2] K11 | 2026-11 |
| K9 | Third-party radios on DJI O4 need their own receiver | DJI: "an additional receiver is required"; the DJI FPV controllers require the flight-control protocol set to SBUS | VERIFIED | [S11] | 2026-11 |
| K10 | DJI O4 firmware requirement on the flight controller | Betaflight 4.3.0 or later, INAV 8.0.1 or later | VERIFIED | [S11] | 2026-11 |
| K11 | DJI Goggles N3 cannot fly the O3 air unit | O3 works with Goggles 3, Integra, Goggles 2 and FPV Goggles V2 | VERIFIED | [D2] K13 | 2026-11 |
| K12 | No DJI goggles show analog or other systems | None of Goggles 3, N3, 2 or Integra has analog or HDMI input | VERIFIED | [D2] K14 | 2026-11 |
| K13 | Walksnail Ascent is not compatible with Walksnail Avatar | Ascent air units pair only with Ascent goggles or the Ascent VRX; Avatar air units with Goggles X, L or the Avatar VRX | VERIFIED | [D2] K16 | 2026-11 |
| K14 | HDZero has its own goggles and VTXs only | HDZero VTXs pair with HDZero goggles; HDZero Goggle 2 also has a built-in analog receiver | VERIFIED | [D2] K19 | 2026-11 |
| K15 | Neo 2 manual (acro) mode needs FPV Remote Controller 3 plus goggles | RC-N3: Normal, Sport, Cine; RC Motion 3: Normal, Sport (Easy ACRO); FPV RC 3: adds Manual | VERIFIED | [D3] K3, §4.2 | 2026-11 |
| K16 | Avata 360 has no manual mode with any controller | Normal, Sport, Cine only, through firmware v01.00.0900 (13 Nov 2026) | VERIFIED | [D3] K9 | 2026-11 |
| K17 | Battery connector by class (Oscar Liang) | BT2.0 or A30 for 1S whoops; XT30 for 2S–4S micro drones; XT60 for 5-inch and larger | PROBABLE (one expert source) | [S1] | 2026 |
| K18 | Cell count from the balance lead | Count the wires in the balance plug and subtract one: 5 wires = 4S, 7 wires = 6S | VERIFIED | [S1] | 2026 |
| K19 | Some 1S whoop chargers charge only to 4.35 V (LiHV) | Unsuitable for ordinary 4.20 V LiPo packs; example BetaFPV BT2.0 Charger V2 | PROBABLE | [D7] K11 | 2026-11 |
| K20 | Flight-controller mounting patterns | 30.5 x 30.5 mm (M3) full size; 20 x 20 mm (M2 or M3) mini; about 25.5 x 25.5 mm (M2) whoop all-in-one boards, with no formal standard | PROBABLE | [S2][S4][S5][S6] | 2026-11 |
| K21 | DJI O4 Air Unit Lite mounting (the standard O4 Air Unit is 30 x 30 mm per DJI [S15]) | 25.5 x 25.5 mm, M2; its camera has two M2 holes 16 mm apart that most frames do not support | PROBABLE | [S7][S15] | 2026 |
| K22 | DJI O4 input voltage | O4 and O4 Wide 3.7–13.2 V; O4 Pro 7.4–26.4 V (2S–6S) | VERIFIED (re-read on DJI specs page 27 Nov 2026) | [S15][D2] K1–K3 | 2026-11-27 |
| K23 | Motor code AABB, KV and ESC rating meanings | 2207 = 22 x 7 mm stator; KV = rpm per volt unloaded; "55A" is a per-motor continuous limit | VERIFIED / PROBABLE | [D6] K1, K2, K13 | 2026-11 |
| K24 | BLHeli_32 ESCs are frozen: no new BLHeli_32 firmware can be flashed | Developer ceased in 2024. Existing ESCs still work and can still be configured; the only way forward is a one-way move to AM32. Still sold in Indian shops in Nov 2026 | VERIFIED | [S17][D5] K21; [D6] K15 | 2026-11 |
| K25 | RTF/BNF/PNP definitions | RTF: drone, receiver, radio, battery, charger (usually goggles); BNF: drone with receiver, no radio, battery, charger, goggles; PNP: drone only | VERIFIED (Oscar Liang's table, 2023) | [S3] | 2023-06 |
| K26 | Kits still on dead-end radios | EMAX Tinyhawk III RTF and II RTF (FrSky D8), EMAX EZ Pilot (proprietary), NewBeeDrone VRDrone RTF (BeeSign) | VERIFIED | [D4] K18,K19 | 2026-11 |
| K27 | Kit radios may have no ELRS 4 firmware | BetaFPV LiteRadio 2 SE, 3, 4, 4 SE: configurator lists FrSky, ELRS 2 and ELRS 3 only | VERIFIED | [D4] K9 | 2026-11 |
| K28 | Current BetaFPV whoops ship ELRS 3.5.6 on a serial receiver | Reflashable to 4.x, unlike SPI boards | VERIFIED | [D4] K6 | 2026-11 |
| K29 | FlySky FS-i6 cannot fly ELRS drones | 6-channel AFHDS 2A radio; ₹5,999 with receiver at FlyRobo | VERIFIED | [D1] K28 | 2026-11 |
| K30 | Indian listing example: BetaFPV Pavo20 Pro II (O4 Pro version) | Zbotic ₹49,063.22 (₹41,579 + 18% GST; official drone rate is 5% [S16], so the dealer's GST treatment is UNCERTAIN); "RX Version: Serial ELRS, DJI SBUS"; battery connector XT30; FC "F4 2-3S 20A AIO"; ELRS version not stated | VERIFIED (page text) | [S14] | 2026-11-27 |

## 3. Detailed findings

### 3.1 The five conversations, and who owns the facts

This dossier is a synthesis. Product facts settled elsewhere are reused with a pointer: radio link and ELRS versions [D1], video systems [D2], DJI goggle drones and controllers [D3], kits and shelf stock [D4], firmware [D5], motors and ESCs [D6], charging [D7], batteries [D8], size classes and weight [D9]. New work here: how the pieces cross-check, how to read a listing, and what to avoid. Firmware update steps belong to `flight-controllers-and-firmware`; product picks to `beginner-products-2026`.

A useful rule: **compatibility has layers, and a part can pass one layer and fail the next.** A receiver may bind (radio layer) yet be wired to the wrong UART (flight-controller layer). A battery may plug in (connector layer) yet exceed the flight controller's voltage (electrical layer).

### 3.2 Which radio and receiver combinations work

**ELRS 3.x and 4.x.** The over-the-air protocol of 4.x cannot connect to 3.x, 2.x or 1.x [D1 K2]. The newest release is 4.1.0 (17 Jul 2026), and 3.6.4 (8 Jun 2026) is the newest 3.x [S12]. There is no "mostly compatible": a mixed fleet means a second module or reflashing.

Three practical consequences:

- **Serial (UART) receivers on ESP chips** can be re-flashed to either generation, so they are the flexible case. Current BetaFPV whoops ship 3.5.6 on such receivers [D4 K6][D4 §3.4].
- **SPI receivers** (radio chip driven by the flight controller) are the awkward case. A standard Betaflight build speaks ELRS 3. ELRS 4 needs Betaflight 2026.6.1 or later built with the ELRSV4 flag, and then 3.x radios cannot connect [D1 K7][D5 K8]. Betaflight's latest stable on 27 Nov 2026 is 2026.6.2 [S13].
- **STM32 ELRS hardware** (FrSky R9M, Happymodel PP, Ghost) cannot run 4.x at all [D1 K3]. Cheap second-hand listings of these are dead ends for anyone who wants to move to 4.x.

**Regulatory domain.** ELRS devices carry a regulatory domain in their firmware, and the project says transmitter and receiver domains should match [S8]. For 2.4 GHz this rarely bites a buyer, because most listings are built for the common domain, but it matters for sub-GHz gear (the Indian band is IN866, 865.375–866.950 MHz, 4 hop channels [D1 K13]). Buying a 900 MHz module or receiver made for FCC915 or EU868 is a mismatch to check, not a guess.

**Binding phrase.** Receiver and transmitter must share a binding phrase to sync, but it is a collision guard, not a password: ELRS links are unencrypted by design [D1 K29]. Receivers on 3.3.2 or earlier that were set with a phrase do not enter bind mode, so the bind command does nothing [S8 summary of the Lua documentation].

**Wiring a UART receiver.** The receiver's TX pad goes to the flight controller's RX pad on the *same UART number*, and Betaflight must set Serial Receiver Provider to CRSF [S9][S10]. This is why "spare UARTs" is a compatibility check: each digital air unit, GPS, serial receiver and telemetry device may need its own UART, and small flight controllers have few.

**Other control protocols.**

| Radio / protocol | Flies ELRS drones? | Verdict (Nov 2026) |
|---|---|---|
| EdgeTX radio with ELRS module, same major version | Yes | Default [D1] |
| TBS Crossfire (868/915 MHz) | Only with Crossfire receivers (US$29.95+ each) | Good but costly; not for a first radio [D1 K26] |
| FrSky ACCST/ACCESS | No, needs FrSky receivers; R9M cannot run ELRS 4 | Legacy for FPV [D1 §3.2] |
| FrSky D8 and D16 kit radios | No | Dead end [D4 K18] |
| FlySky FS-i6 (AFHDS 2A) | No | Avoid for FPV [D1 K28] |
| Toy protocols (EMAX EZ Pilot, BeeSign, Bayang) | No | Dead end [D4 K19] |
| BetaFPV LiteRadio 2 SE/3/4/4 SE | Yes, ELRS 3 only; no ELRS 4 firmware published | Fine on 3.x, no growth path [D4 K9] |
| DJI FPV Remote Controller 3 | Only DJI air units, and the flight controller must speak SBUS | Closed system [S11][D1 K27] |

A radio with an **external module bay** (JR or Nano) can switch protocol later without a new radio [D1 §3.6]. That is the best lock-in insurance on a radio.

### 3.3 Which air units work with which goggles

[D2] holds the full matrix. Summary, with dates:

| Air unit / VTX | Works with | Does not work with |
|---|---|---|
| DJI O4, O4 Wide, O4 Pro | Goggles 3, N3, 2, Integra (Racing Mode only on 3 and N3) [S11][D2 K11,K12] | Any third-party goggles, analog, Walksnail, HDZero [S11] |
| DJI O3 | Goggles 3, 2, Integra, FPV Goggles V2 [D2 K13] | Goggles N3 [D2 K13] |
| Walksnail Avatar | Goggles X, L, Avatar VRX [D2] | Ascent goggles [D2 K13] |
| Walksnail Ascent / Ascent Lite+ | Ascent goggles, Ascent VRX / VRX Pro [D2] | Avatar goggles [D2 K13] |
| HDZero VTXs | HDZero goggles (G1 with module bay, Goggle 2, BoxPro) [D2 K14] | DJI, Walksnail goggles unless fed by an HDZero receiver over HDMI [D2] |
| Any analog VTX | Any analog goggles on matching channels; HDZero Goggle 2 (built-in receiver); Walksnail Goggles X via AV input [D2] | DJI goggles, Goggles L [D2 K12] |

The unifying idea: **HDMI is the escape hatch.** A stand-alone digital receiver (Avatar VRX, Ascent VRX, HDZero VRX) can feed any HDMI-in goggles, at the cost of extra latency [D2]. DJI sells no equivalent, so DJI is the most locked-in of the families [D2 K12].

**Goggles as the anchor.** The goggles are the most expensive and longest-lived item. [D2] measured Indian shelf prices at roughly 1.56–1.94 times US list for goggles (derived ratio), and found DJI O4 gear and HDZero not on the shelves of the retailers checked [D2 K27–K29]. So "which goggles" is also "what can I lawfully buy, repair and re-supply in India", not only a picture-quality question.

**Region and activation.** An un-activated DJI O4 air unit is limited to 20 mW, and DJI Assistant 2 sets the air unit to the radio mode of the current region [D5 K22][D2 K10]. A used O4 set that was never activated, or that was locked to another region, is not plug-and-play.

### 3.4 Which DJI controllers pair with which DJI drones

Source of truth: [D3 §4.2] and [D2 K11].

| Drone | RC-N3 (phone-based) | RC Motion 3 (with goggles) | FPV Remote Controller 3 (with goggles) |
|---|---|---|---|
| Neo 2 | Normal, Sport, Cine | Normal, Sport; Easy ACRO | Normal, Sport, **Manual** |
| Avata 2 | Works per DJI (no goggles) [D3] | Normal, Sport; Easy ACRO | Normal, Sport, **Manual** (27 m/s) |
| Avata 360 | Normal, Sport, Cine (with RC 2; RC-N3 not confirmed in [D3]) | Normal, Sport; Easy ACRO | Normal, Sport; **no Manual** |
| DJI O4 air unit on your own quad | Not applicable | Not applicable | Yes (Goggles 3/N3), flight controller on SBUS; Goggles 2/Integra pair with FPV RC 2 [S11] |

Notes: the Neo 2 Manual mode was added in firmware around early November 2025 and needs Goggles N3 or 3 plus the FPV Remote Controller 3 [D3 K3]. DJI's own limits say it is for throttle and level-flight practice, not freestyle [D3 K6]. Avata 2 software support is only guaranteed to 31 Dec 2026 [D3 K12]. DJI controllers do not run EdgeTX and do not carry over to other drones [D1 §3.7].

**The O4-on-your-own-quad twist.** The DJI FPV Remote Controller 3 talks to an O4 air unit, which passes the sticks to the flight controller over SBUS. If you instead fly the quad with an ELRS radio, the O4 only supplies video, and the ELRS receiver supplies control. DJI states that third-party controllers need an additional receiver [S11]. Some BNFs (for example the BetaFPV Pavo20 Pro II) list both "Serial ELRS" and "DJI SBUS" receiver versions: you choose one, and the choice decides which radio you can use [S14][D4 H-rows].

**India caveat.** Complete DJI goggle drones (Neo 2, Avata 2, Avata 360) are not lawfully importable by private hobbyists, and Indian dealers sell them only to "authorised entities" [D3 K16, K18]. The lawful DJI route is the air unit as a component on a quad you build or buy in India [D3 K26]. The controller table above is therefore of practical use mainly for the Neo 2/Avata 2 owner who already has one, or for readers of foreign reviews.

### 3.5 Connectors, cell counts, chargers

**Connectors.** Oscar Liang's table: BT2.0 or A30 on 1S whoops and other micro drones; XT30 on 2S–4S micro drones; XT60 on 5-inch freestyle and bigger [S1]. His advice is to match the pack's connector to the drone's rather than use adapters, and he prefers BT2.0 or A30 to the older PH2.0 for 1S because of lower voltage drop [S1]. Data points from the dossiers: BetaFPV Air and Meteor use BT2.0; Caddx Curve uses A30 [D4 §3.5]; the Pavo20 Pro II uses XT30 [S14]. A30 and BT2.0 are reported as "semi-compatible" (A30 packs fit BT2.0 sockets, the reverse is harder), but a reader disputed the details and the point is unsettled (UNCERTAIN) [search summary of S1 comments; not independently confirmed].

**Cell count (S).** Nominal volts per cell are 3.7 V, full charge is 4.20 V, and LiHV packs charge to 4.35 V [D8 K1, K2]. Derived voltages, arithmetic shown:

| Pack | Nominal (x 3.7 V) | Full (x 4.20 V) | Typical use |
|---|---|---|---|
| 1S | 3.7 V | 4.2 V | 65–80 mm whoops |
| 2S | 7.4 V | 8.4 V | 2-inch micro, Pavo-class |
| 3S | 11.1 V | 12.6 V | cinewhoops |
| 4S | 14.8 V | 16.8 V | 3-inch, 5-inch (older) |
| 6S | 22.2 V | 25.2 V | 5-inch, 7-inch |

Compare with each part's rated range: DJI O4 and O4 Wide accept 3.7–13.2 V, so 4S (16.8 V full) is out of range unless a regulator supplies the air unit; O4 Pro accepts 7.4–26.4 V (2S–6S) [D2 K1–K3]. The Pavo20 Pro II's flight controller is listed for 2–3S, so a 4S pack would be outside its rating [S14]. Oscar Liang's sizing guide pairs 65 mm whoops with 1S, 2-inch with 2S, 3-inch with 4S, 5-inch with 6S [S1].

**Chargers.** Charge power is W = current x 4.2 V x cells, so 6S 1300 mAh at 1C needs about 33 W [D7 K3]. Chargers often give much less power on AC than on DC [D7 K4]. 1S chargers with BT2.0 or A30 ports are convenient but some charge only to 4.35 V and are unsuitable for ordinary LiPo [S1][D7 K11]. Match: connector, chemistry (LiPo, LiHV, Li-ion), cell count, and enough watts. Safety rules sit in `charging-and-lipo-safety-india`.

### 3.6 RTF, BNF, PNP, ARF and what a BNF buyer must still match

- **RTF (ready-to-fly):** drone, receiver, radio, battery and charger, usually goggles [S3].
- **BNF (bind-and-fly):** the drone with a receiver installed; radio, battery, charger and goggles are usually not included [S3].
- **PNP (plug-and-play):** the drone only, with no receiver [S3]. Many digital "PNP" quads omit the air unit as well [S14].
- **ARF (almost-ready-to-fly):** not defined in the Oscar Liang page, and used loosely in the trade (UNCERTAIN). Treat it as "missing something, read the list".

A BNF buyer must still match: (1) **protocol and ELRS major version** of the receiver to the radio; (2) **video system** of the drone to the goggles; (3) **battery connector and cell range**; (4) **charger**; (5) for lawful flying, **weight** against the 250 g line [D9 K8, K10]. Oscar Liang prefers BNF for people who can solder little [S3], but his definitions are from 2023 and predate ELRS 4, so they do not warn about SPI receivers or kit radios [S3][D1].

### 3.7 Mounting, voltage, UARTs and all-up weight

**Mounting.** The usual patterns: 30.5 x 30.5 mm (M3) for full-size stacks [S2][S4], 20 x 20 mm (M2 on mini stacks, M3 on some frames) [S4][S6], and about 25.5 x 25.5 mm (M2) for whoop all-in-one boards and for the DJI O4 Air Unit Lite [S5][S7]. DJI's own FAQ gives the standard O4 Air Unit a 30 x 30 mm hole distance, so do not assume 25.5 mm for every DJI air unit; check the exact model's drawing [S15]. There is no formal standard, and 25.5 mm is a convention near 1 inch (the search summary also reports 26.0 and 26.5 mm variants; not independently confirmed). A frame can list different patterns for the flight-controller stack and for the VTX: the AxisFlying Manta 5 SE lists FC/ESC 20 x 20 and 30.5 x 30.5 mm (M3), VTX 20 x 20 and 25.5 x 25.5 mm (M2), and motor mount 16 x 16 mm (M3) [S6]. The O4 Air Unit (Lite) camera uses two M2 holes 16 mm apart that most frames lack [S7]. Motors for 5-inch props often use a 19 x 12 mm pattern [S2]. A prop's mounting (M5 nut, T-mount with two M2 screws, or press fit on 1–1.5 mm shafts) is another match [D6 K11].

**Voltage ranges.** Check three: battery full voltage versus the flight controller and ESC rating; versus the VTX or air unit; versus any BEC (regulator) supplying 5 V. DJI O4 needs at least 10 W from a BEC, O4 Pro at least 13.5 W [D5 K24].

**UARTs.** Count the serial ports you need: receiver, digital air unit (MSP DisplayPort), GPS, camera control. Check the flight controller listing for UART count. A GPS enabled in the Ports tab but not connected can freeze Betaflight 4.4 and newer in flight [D5 K30]. F411-class boards have few serial ports, and Betaflight stopped accepting new F411 designs from 28 Sep 2026 [D5 K12].

**All-up weight (AUW).** Drone class is set by maximum take-off weight including battery and payload; nano is up to 250 g [D9 K8]. A 3-inch Seeker3 weighs 178 g dry and 245 g with a 67 g pack, but about 273 g with a 4S 850 mAh pack: the battery alone can push a quad out of the nano class [D9 K10, K11]. This means a "compatible" battery can still be an unsuitable one.

**ESC and motors.** A "55A" ESC rating is a per-motor continuous limit, not total current [D6 K13]. Motor KV and cell count must agree: 6S 5-inch motors are typically 1600–2100 KV, 4S 2300–2800 KV [D6 K4].

### 3.8 Decoding a listing

| Listing text | Decoded | Check |
|---|---|---|
| **2207 1950KV** | 22 mm wide, 7 mm tall stator; about 1950 rpm per volt unloaded [D6 K1, K2] | On 6S (25.2 V full): 1950 x 25.2 = about 49,100 rpm unloaded, inside the 1600–2100 KV 6S range [D6 K4]. It is a 6S motor, not a 4S one. |
| **6S 1100 mAh 120C XT60** | 6 cells in series (22.2 V nominal, 25.2 V full); 1.1 Ah; "120C" claims 1.1 x 120 = 132 A; XT60 plug | Advertised C ratings are often exaggerated [D8 K7]; the plug and 6S rating must match the drone. |
| **F722 + 55A 4-in-1 30.5x30.5** | F722 processor (512 KB flash) [D5 K10]; four ESCs on one board, 55 A each; 30.5 mm hole pattern | Frame must take 30.5 x 30.5 (M3). Check motor-wire fit and that ESC firmware is BLHeli_S/Bluejay or AM32, not BLHeli_32 [D5 K21]. |
| **BNF ELRS 2.4** | Bind-and-fly; ELRS receiver; 2.4 GHz band | Does not state 3.x or 4.x, nor serial vs SPI receiver [S3][D1]. Ask or check the product page; the Pavo20 Pro II page says "Serial ELRS" but not the version [S14]. |
| **O4 version** | May mean O4, O4 Wide or O4 Pro air unit in the box, or only a bracket for one | "PNP versions do NOT include the VTX" [S14]. Check what is in the box and whether the frame fits both (the Pavo20 Pro II frame takes both O4 and O4 Pro [S14]). |
| **2-3S 20A AIO FC** | All-in-one board: flight controller plus ESC, 20 A, rated for 2–3S | A 4S pack exceeds the rating [S14]. |
| **XT30 / BT2.0 / A30 / XT60** | Battery plug types | Match the plug on the drone; adapters add resistance [S1]. |
| **Serial ELRS, DJI SBUS** | Receiver option: either ELRS serial or DJI's SBUS | Only one receiver type per quad; DJI SBUS only works with DJI controllers [S14][S11]. |

**Warning signs.** Listings with a missing or vague protocol ("2.4G transmitter" without a name), with FrSky D8/D16, "AFHDS", "BeeSign" or "proprietary" in the radio line, or with a price far below peers (old stock).

### 3.9 Caveat: the firmware age of Indian shelf stock

Indian shelves can carry old firmware and old designs. Facts checked in the dossiers: a SpeedyBee F7 V3 BL32 stack (BLHeli_32, no new firmware possible) was listed for ₹9,128 at Robu.in in Nov 2026 [D5 §7]; a Jumper T-Lite V2 listing dated from January 2024 even though the radio is capped at EdgeTX 2.11 [D1 §5]; and a 2023 review unit of the RadioMaster Pocket shipped with ELRS 3.0.1 and old EdgeTX [D1 §5]. BetaFPV whoops currently ship ELRS 3.5.6 [D4 K6]. Many whoops in India are listed but out of stock [D4].

The consequence: **a new-looking box may hold an old ELRS version.** The fix is to update the receiver and radio to the same release before first flight. That procedure belongs to `flight-controllers-and-firmware`. For ESCs, the one-way move from BLHeli_32 to AM32 erases the old firmware [D6 K18].

### 3.10 Future-proof defaults and dead ends

**Defaults (as of 27 Nov 2026):**
1. **Radio:** an EdgeTX radio with an ELRS 2.4 GHz internal module and a module bay, on a model still supported by EdgeTX 2.12 (RadioMaster Pocket, Zorro or Boxer ELRS) [D1 K21–K24, K17, K19].
2. **Receivers:** serial ESP-based ELRS receivers, kept on one major version across the fleet [D1 §3.3].
3. **Video:** choose the family by what you can buy and service. Analog is the cheapest start; DJI O4 gives the best picture but is hard to source and service in India; HDZero has no listed Indian dealer; Walksnail is stocked by one checked retailer [D2 K27, K29].
4. **Batteries:** XT30 for 2S–4S and XT60 for 6S and 5-inch; BT2.0 or A30 only on 1S whoops [S1].
5. **Parts:** mainstream 30.5 x 30.5 (or 20 x 20) stacks and AM32 or Bluejay ESCs [D6 K16, K17].

**Dead ends:** FrSky D8 and proprietary-radio kits [D4 K18, K19]; STM32 ELRS hardware (R9M, PP, Ghost) [D1 K3]; BLHeli_32 ESCs [D5 K21]; DJI O3 gear for anyone planning on N3 [D2 K13]; radios capped at EdgeTX 2.11 (T-Lite, TX12 Mk1, QX7 and others) as a main radio [D1 K19]; DJI Avata 2 if software support after 31 Dec 2026 matters [D3 K12]; SPI whoops if you want ELRS 4 [D1 K7].

## 4. Data tables

### 4.1 Dated compatibility matrix (designed for updating)

Update the "As of" column and the Source when any row changes.

| Layer | Item A | Item B | Compatible? | Rule | As of | Source |
|---|---|---|---|---|---|---|
| Radio | ELRS 4.x module | ELRS 3.x receiver | No | Major versions must match | 2026-11 | [D1] K2 |
| Radio | ELRS 4.x module | Serial ELRS receiver reflashed to 4.x | Yes | ESP-based receivers can be updated | 2026-11 | [D4] K6 |
| Radio | ELRS 4.x module | SPI receiver, default Betaflight | No | Needs Betaflight 2026.6.1+ with ELRSV4 flag | 2026-11 | [D5] K8 |
| Radio | ELRS 4.x module | R9M, Happymodel PP, Ghost | No | STM32 dropped in 4.0 | 2026-11 | [D1] K3 |
| Radio | FlySky FS-i6 | Any ELRS receiver | No | Different protocol | 2026-11 | [D1] K28 |
| Radio | FrSky D8 radio | ELRS BNF whoop | No | Different protocol | 2026-11 | [D4] K18 |
| Radio | DJI FPV Remote Controller 3 | O4 air unit | Yes, via goggles; FC on SBUS | DJI controllers need SBUS | 2026-11 | [S11] |
| Radio | Any ELRS radio | O4 quad | Yes, with a separate ELRS receiver | Receiver required | 2026-11 | [S11] |
| Video | O4 air unit | Goggles N3 / 3 / 2 / Integra | Yes | Racing Mode only 3 and N3 | 2026-11 | [D2] K11, K12 |
| Video | O3 air unit | Goggles N3 | No | N3 does not support O3 | 2026-11 | [D2] K13 |
| Video | O4 air unit | Analog or third-party goggles | No | Third-party goggles unsupported | 2026-11 | [S11] |
| Video | Avata air unit | Ascent goggles | No | Separate systems | 2026-11 | [D2] K13 |
| Video | Ascent air unit | Avata goggles | No | Separate systems | 2026-11 | [D2] K13 |
| Video | Analog VTX | HDZero Goggle 2 | Yes | Built-in analog receiver | 2026-11 | [D2] K14 |
| DJI | Neo 2 | FPV RC 3 + Goggles | Manual mode | RC-N3 and RC Motion 3 give no Manual | 2026-11 | [D3] K3 |
| DJI | Avata 360 | FPV RC 3 | No Manual mode | Firmware 01.00.0900 | 2026-11 | [D3] K9 |
| Power | BT2.0 charger port | A30 pack | Reported yes (disputed) | Oscar Liang and a reader disagree | 2026-11 | [S1] summary (UNCERTAIN) |
| Power | 4.35 V-only 1S charger | Ordinary LiPo pack | No | Overcharges | 2026-11 | [D7] K11 |
| Power | 4S pack (16.8 V) | O4 / O4 Wide direct | No | Rated 3.7–13.2 V | 2026-11 | [D2] K1 |
| Power | 4S pack | "2-3S" AIO flight controller | No | Outside rating | 2026-11 | [S14] |
| Mount | 25.5 mm board | 30.5 mm-only frame | No | Pattern mismatch (adapter possible) | 2026-11 | [S6] |
| Mount | 30.5 x 30.5 stack | Frame with 20 x 20 only | No | Pattern mismatch | 2026-11 | [S6] |

### 4.2 Controller / mode summary

See §3.4 and [D3 §4.2].

## 5. India-specific notes

- **Complete drones cannot be imported by private hobbyists, but parts can.** DJI goggle drones are therefore not a lawful private route; the DJI air-unit-on-your-own-quad route is [D3 K16, K26]. Compatibility questions in India are mostly about parts.
- **Stock may be old and inconsistent.** Listings mix "BNF", "PNP", "kit" and "combo" loosely. The Zbotic Pavo20 Pro II page lists a 4-screw frame, an XT30 connector and an ELRS "2.4 G" receiver without saying the ELRS version; the Pavo20 Pro II was ₹49,063.22 including GST on 27 Nov 2026 [S14]. The same drone was in stock at Zbotic at that price on 15 Nov 2026 [D4 §C1].
- **Mixed GST and price levels.** The official GST rate on all drones is 5% since 22 Sep 2025 (it was 18% or 28%) [S16][D3 K21]. Some dealers still show 18%, which looks out of date, and goggles and air units are mostly 18% as parts (UNCERTAIN: how each dealer classifies a kit). The Zbotic Pavo20 Pro II price above is ₹41,579 + 18% GST, so it may be higher than a 5% bill would be [S14], and Indian shelf prices run about 1.56–1.94 times US list for goggles [D2 K28]. Check the total before comparing options.
- **Heat and bench time.** DJI O4 air units overheat on the bench; do not leave one powered without cooling [D2 K26].
- **Radio rules.** Channels and power limits for analog, DJI and ELRS in India are in `india-wireless-wpc`. A legal channel on one system may not exist on another.
- **Registration and weight.** A parts-built quad above 250 g has registration implications handled in other chapters [D9 K8][D3 K28].
- **Repair and spares.** Spares for whoops, BNFs and DJI parts are frequently out of stock in Indian shops [D9 K28]; compatibility with *common* parts matters more here than elsewhere.

## 6. Misconceptions and beginner pitfalls

| Myth | Reality |
|---|---|
| "ELRS is ELRS; any receiver works with my radio." | ELRS 4 cannot talk to ELRS 3 [D1 K2]. Check the version on both. |
| "An RTF kit with an ELRS radio is future-proof." | Kit radios (BetaFPV LiteRadio) have no published ELRS 4 firmware [D4 K27]. |
| "SPI whoops update like other ELRS receivers." | They update through Betaflight and need the ELRSV4 flag [D1 K7]. |
| "My cheap FlySky radio can fly an ELRS BNF." | No: different protocol [D1 K28]. |
| "Goggles are interchangeable between digital systems." | They are not [D2]. |
| "N3 can fly my friend's O3 quad." | No [D2 K13]. |
| "Any 4S pack will do on my 2S–3S micro." | Over the rating [S14]. |
| "A plug that fits is the right plug." | The plug fits but the cell count or charger may not [S1][D7]. |
| "BNF means everything is included." | No radio, battery, charger or goggles [S3]. |
| "30.5 mm stacks fit every 5-inch frame." | Frames list FC, VTX and motor patterns separately [S6]. |
| "The DJI controller works with my ELRS quad." | Only with a DJI air unit and SBUS [S11]. |
| "BLHeli_32 is fine; it is just a firmware." | It still works and can be configured, but it can never get new firmware [S17]. |

## 7. Uncertainty, disagreements, fast-changing items

- **A30 vs BT2.0 compatibility** is disputed in Oscar Liang's comments; an owner of both should test with a spare battery (UNCERTAIN).
- **Mounting "standards"** are conventions, and variants such as 26.0 mm were reported in the search summary but not confirmed (UNCERTAIN).
- **ARF** has no authoritative definition here (UNCERTAIN).
- **ELRS 4.x on SPI receivers** is new (Betaflight 2026.6.1, 2 Aug 2026) and explainers lag behind [D1 §3.3]; re-check after Betaflight 2026.12.
- **EdgeTX 3.0** is postponed (milestone due 20 Dec 2026) [D1 K18].
- **DJI in India and the US:** DJI FPV hardware is not sold new in the US, and Indian availability of O4 air units is unclear [D2 K15, K27].
- **Walksnail Ascent / BetaFPV ArtLynk / HGLRC Draco cross-compatibility** (a BetaFPV claim) is unverified [D2 §4.3 notes].
- **Indian stock snapshots** (₹ prices, in-stock flags) change daily; the Zbotic figure above is a single-day reading [S14].
- Not found: a manufacturer-neutral cross-system compatibility chart. This dossier's matrix is built from per-system sources.

## 8. Teaching hooks

- **The five-conversations diagram:** drone in the middle, five arrows (radio, video, battery, mounts, firmware). Learners tick each arrow before buying.
- **"Language" analogy:** a radio and receiver must speak the same language and dialect (protocol and major version).
- **Plug analogy:** a connector is a door, cell count the width of the room; both must fit.
- **Listing decoder (interactive):** paste or tap a listing phrase; a tooltip decodes it (rows of §3.8).
- **Compatibility checker (specification):**
  - *Inputs (dropdowns):* radio (protocol, ELRS version), receiver type (serial, SPI, SBUS), video system and model, goggles, battery (cells, connector), charger (connectors, chemistry, watts), FC (voltage range, UART count, mount), frame (mounts), AUW.
  - *Rules (from §4.1):* match protocol and major version; SPI needs ELRSV4 build for 4.x; air unit to goggles by the §3.3 table; battery full voltage (cells x 4.2 V, or 4.35 V for LiHV) within the FC and VTX range; connector equality; charger chemistry and watts (W = A x 4.2 x cells); mounts equal; UARTs needed <= UARTs free; AUW <= 250 g for nano.
  - *Outputs:* green / amber / red per layer with a one-line reason and a pointer to the chapter; "UNCERTAIN" when a field is unknown.
  - *Data:* a JSON file with a date and source per rule, so editors can update it as in §4.1.
- **Worked examples** (below) as "Will this work?" cards.

### Worked "Will this work together?" examples

1. **RadioMaster Pocket ELRS (on 4.1) + BetaFPV Meteor75 Pro II BNF.** The drone ships a serial ELRS 3.5.6 receiver, so no, not as shipped. Reflash the receiver to 4.x or keep the radio's module on 3.x [D4 K6][D1 §3.3].
2. **A new radio on 4.1 + EMAX Tinyhawk III Plus (SPI receiver).** No unless the quad is re-flashed with Betaflight 2026.6.1+ and the ELRSV4 flag, which then breaks 3.x radios [D1 K7].
3. **FlySky FS-i6 + any ELRS BNF.** No [D1 K28].
4. **Goggles N3 + BetaFPV Pavo20 Pro II with O4 Pro.** Yes for video. For control, the quad has a "Serial ELRS" or "DJI SBUS" receiver; pick one. With SBUS, use the FPV Remote Controller 3; with ELRS, any ELRS radio [S14][S11].
5. **Walksnail Goggles L + a friend's Ascent Lite+ quad.** No [D2 K13].
6. **Analog goggles + DJI O4 quad.** No [S11][D2 K12].
7. **Neo 2 + RC-N3, hoping for acro.** No. Manual needs FPV Remote Controller 3 and goggles [D3 K3].
8. **4S 850 mAh XT30 pack on a "2-3S, XT30" cinewhoop.** The plug fits; the voltage (16.8 V full) is out of range [S14].
9. **BT2.0 charger V2 (4.35 V only) + ordinary 1S LiPo.** Not safe: it overcharges [D7 K11].
10. **F722 + 55A 30.5 stack in a frame listing 20 x 20 and 25.5 x 25.5.** No [S6]; an adapter would be needed.
11. **Seeker3-class 3-inch with a 4S 850 mAh pack.** Works electrically, but about 273 g, over the 250 g nano line [D9 K11].

## 9. Best existing learning material (curated)

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | ExpressLRS documentation, Quick Start (receivers, wiring, configuring FC) | https://www.expresslrs.org/quick-start/receivers/wiring-up/ | docs | pages updated Nov 2026 | intermediate | EXCELLENT | Wiring and CRSF setup; regulatory domain | No cross-ecosystem view |
| R2 | DJI O4 Air Unit Series FAQ, DJI | https://www.dji.com/o4-air-unit/faq | docs | 2026 | beginner | EXCELLENT | Which goggles and controllers work; SBUS; third-party limits | DJI only; no India notes |
| R3 | How to Use LiPo Batteries for FPV Drones, Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | revised (undated) | beginner | GOOD | Connectors, balance lead, battery sizing | One expert's view; no India notes |
| R4 | What is BNF, RTF and PNP, Oscar Liang | https://oscarliang.com/what-is-bnf/ | article | 2023-06 | beginner | OUTDATED (for ELRS 4) | The definitions | Predates ELRS 4 and SPI trap |
| R5 | Quadcopter Hardware Overview, Oscar Liang | https://oscarliang.com/quadcopter-hardware-overview/ | article | older (undated) | beginner | GOOD for mounting basics | Mounting and motor-pattern tip | Brief; old |
| R6 | Which DJI FPV Goggles Should You Get? G3 / G2 / Integra / N3 / V2, Oscar Liang (listed in [D2], not re-opened here) | https://oscarliang.com/which-dji-fpv-goggles-g3-g2-integra-n3-v2/ | article | see [D2] | beginner | GOOD (per [D2]) | DJI goggle comparison | Not re-opened in this session |

**Is existing material good enough?** No, not as a whole. Each ecosystem has good official documentation (R1, R2), and Oscar Liang explains single topics (R3–R5). But nothing found combines radio versions, video systems, DJI controllers, batteries and mounts into one compatibility chart, and nothing handles ELRS 4 (including the SPI trap), Indian shelf stock or Indian listing jargon. **Link** to R1, R2 and R3 for the individual procedures; **build** our own matrix (§4.1), decoder (§3.8), worked examples and checker.

## 10. Open questions

1. Which ELRS major version do Indian-stocked receivers and kits ship with today? Only BetaFPV (3.5.6) and a few others are confirmed [D4]; most listings do not say.
2. Does the O4 air unit currently have a lawful, in-stock Indian channel with GST invoice and warranty? Not confirmed [D2 §10].
3. A30/BT2.0 mating details, as above.
4. Whether any DJI controller works with a non-DJI air unit: not found, and unlikely.
5. Mounting variants (26.0 and 26.5 mm) beyond the search summary.
6. BNF listings on Amazon.in, Flipkart and AliExpress were not sampled; only Zbotic was opened here.
7. DJI RC Motion 3 and RC-N3 compatibility with every drone variant is taken from [D3], which cites DJI.

## 11. Sources

**Internal dossiers** (research/dossiers/; cited as [D#] with the key-fact number or section):
[D1] radio-control-link-and-transmitters.md
[D2] fpv-video-systems-2026.md
[D3] goggle-drones-and-dji-route.md
[D4] beginner-products-2026.md
[D5] flight-controllers-and-firmware.md
[D6] motors-props-escs.md
[D7] charging-and-lipo-safety-india.md
[D8] batteries-energy-flight-time.md
[D9] fpv-size-classes.md

**External**

[S1] How to Use LiPo Batteries for FPV Drones: Beginner's Guide — Oscar Liang — https://oscarliang.com/lipo-battery-guide/
     Published/updated: undated (page carries a revision log from 2017) · Accessed: 2026-11-27 · Tier: B
     Supports: connector table (BT2.0/A30 for 1S, XT30 for 2S–4S micro, XT60 for 5-inch); balance-lead cell count; "match the connector"; typical battery sizes.

[S2] Quadcopter Hardware Overview — Oscar Liang — https://oscarliang.com/quadcopter-hardware-overview/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: full-featured flight controllers are most common at 30.5 x 30.5 mm; 5-inch motors often use a 19 x 12 mm pattern.

[S3] What's BNF, RTF and PNP? — Oscar Liang — https://oscarliang.com/what-is-bnf/
     Published/updated: 2023-06-09 · Accessed: 2026-11-27 · Tier: B
     Supports: BNF includes the receiver but not radio, battery, charger or goggles; PNP is the drone only; RTF includes all components.

[S4] Review: Flywoo GOKU F722 Pro V2 FC/ESC Stack, 30.5x30.5mm and 20x20mm — Oscar Liang — https://oscarliang.com/flywoo-goku-f722-v2-fc-stack/
     Published/updated: 2024-06-14 · Accessed: 2026-11-27 · Tier: B
     Supports: the title shows the same product family in 30.5 x 30.5 mm and 20 x 20 mm versions (screw-size detail from a search summary, not read in the page text).

[S5] Whoop and Toothpick Flight Controllers Round Up — Oscar Liang — https://oscarliang.com/whoop-toothpick-fc/
     Published/updated: 2022-05-30 · Accessed: 2026-11-27 · Tier: B
     Supports: a round-up of popular 25.5 x 25.5 mm flight controllers for whoop and toothpick drones.

[S6] Review: AxisFlying Manta 5 SE Frame — Oscar Liang — https://oscarliang.com/axisflying-manta-5-se-frame/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: FC/ESC mounting 20x20 (M3) and 30.5x30.5 (M3); VTX mounting 20x20 (M2) and 25.5x25.5 (M2); motor mount 16x16 (M3).

[S7] Review: DJI O4 Air Unit (Lite) — Oscar Liang — https://oscarliang.com/dji-o4-air-unit-lite/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: mounting M2, 25.5 x 25.5 mm; camera adapter with two M2 holes at 16 mm spacing.

[S8] The ExpressLRS Lua Script — ExpressLRS — https://www.expresslrs.org/quick-start/transmitters/lua-howto/
     Published/updated: site updated 2026-11-26 · Accessed: 2026-11-27 · Tier: A
     Supports: "TX and RX Regulatory Domains should match."; receivers on 3.3.2 and earlier with a binding phrase do not enter bind mode (from search summary of the same page).

[S9] Configuring FC — ExpressLRS — https://www.expresslrs.org/quick-start/receivers/configuring-fc/
     Published/updated: site updated 2026-11-26 · Accessed: 2026-11-27 · Tier: A
     Supports: UART-based ELRS receivers use the CRSF serial protocol; set Serial Receiver Provider to CRSF.

[S10] Receiver Wiring — ExpressLRS — https://www.expresslrs.org/quick-start/receivers/wiring-up/
      Published/updated: site updated 2026-11-26 · Accessed: 2026-11-27 · Tier: A
      Supports: receiver TX pad to an FC RX pad of the same UART number, and RX to TX.

[S11] DJI O4 Air Unit Series — FAQ — DJI — https://www.dji.com/o4-air-unit/faq
      Published/updated: undated (2026) · Accessed: 2026-11-27 · Tier: A
      Supports: third-party goggles not supported; third-party remote controllers need an additional receiver; DJI FPV controllers need SBUS; Betaflight 4.3.0 and INAV 8.0.1.

[S12] Releases of ExpressLRS/ExpressLRS — via tools/github.js (github.com release pages) — https://github.com/ExpressLRS/ExpressLRS/releases
      Published/updated: list shows 4.1.0 (2026-07-17, Latest) and 3.6.4 (2026-06-08) · Accessed: 2026-11-27 · Tier: A
      Supports: newest ELRS releases.

[S13] Releases of betaflight/betaflight — via tools/github.js — https://github.com/betaflight/betaflight/releases
      Published/updated: list shows 2026.6.2 (2026-09-16, Latest) · Accessed: 2026-11-27 · Tier: A
      Supports: latest Betaflight release.

[S14] BETAFPV Pavo20 Pro II Brushless Whoop Quadcopter (O4 Pro Version) ELRS 2.4 G — Zbotic — https://zbotic.in/product/betafpv-pavo20-pro-ii-brushless-whoop-quadcopter-04-pro-version-elrs-2-4-g/
      Published/updated: page fetched 2026-11-27 · Accessed: 2026-11-27 · Tier: B (price and availability, plus the manufacturer text it reproduces)
      Supports: ₹49,063.22 (₹41,579 + GST); "RX Version: Serial ELRS, DJI SBUS"; "Battery Connector: XT30"; "F4 2-3S 20A AIO FC V1"; "all PNP versions does NOT include the VTX system".

[S15] DJI O4 Air Unit Series — Specs and FAQ — DJI — https://www.dji.com/global/o4-air-unit/specs (and /o4-air-unit/faq)
      Published/updated: undated · Accessed: 2026-11-27 · Tier: A
      Supports: input voltage 7.4-26.4 V (O4 Pro), 3.7-13.2 V (O4 Wide and O4); FAQ: standard O4 Air Unit "mounting hole distance of 30 × 30 mm"; Betaflight 4.3.0 and INAV 8.0.1 or later; third-party goggles not supported.

[S16] GST Rate Rationalisation: GST on Drones Slashed to 5% — Press Information Bureau (Ministry of Civil Aviation) — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2165085
      Published/updated: 2025-09-09 · Accessed: 2026-11-27 · Tier: A
      Supports: earlier 18% (integrated camera) and 28% (personal use); uniform 5% on all drones after the 56th GST Council.

[S17] The End of BLHeli_32 and The Future of ESC Firmware — Oscar Liang — https://oscarliang.com/end-of-blheli_32/
      Published/updated: 2024-06-03 · Accessed: 2026-11-27 · Tier: B
      Supports: existing BLHeli_32 ESCs keep working and can be configured; new firmware cannot be flashed.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| (none yet) | | | | |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| ELRS latest 4.1.0 (17 Jul 2026); 3.6.4 (8 Jun 2026) newest 3.x | confirmed | Nothing | [S12] release list |
| ELRS 4.x cannot connect to 3.x, 2.x, 1.x | confirmed | Nothing | ELRS 4.0.0 release notes |
| ELRS 4.0 removed STM32 hardware (R9M, PP, Ghost) | confirmed | Nothing | ELRS 4.0.0 release notes |
| Betaflight latest 2026.6.2 (16 Sep 2026) | confirmed | Nothing | [S13] release list |
| SPI receivers: ELRS 3 default, V4 needs a build flag (2026.6.1) | confirmed | Nothing; notes say "make ELRS V3 default, require USE_ELRSV4 for V4" | Betaflight 2026.6.1 notes |
| EdgeTX 2.12 current, 2.11 branch for older radios | confirmed | Nothing (2.12.5 latest, 17 Oct 2026) | EdgeTX release list |
| DJI O4 input voltage (O4/Wide 3.7-13.2 V; Pro 7.4-26.4 V) | confirmed | Re-read on DJI page; [S15] added | [S15] |
| DJI O4 needs Betaflight 4.3.0 / INAV 8.0.1+; third-party goggles unsupported; extra receiver for third-party radios; SBUS for DJI controllers | confirmed | Nothing | [S11] / [S15] |
| O4 Air Unit mounting is 25.5 mm | corrected | 25.5 mm is the O4 Lite (Oscar Liang). DJI's FAQ gives the standard O4 Air Unit 30 x 30 mm. K21 and mounting paragraph reworded | [S7][S15] |
| BLHeli_32 ESCs "cannot be re-flashed" | corrected | Overstated: they still work and can be configured; only new firmware is impossible, and AM32 is a one-way move. Reworded in K24, pitfalls table, 3.9 | [S17] |
| GST on drones "5% and 18% at two dealers" | corrected | Official rate on all drones is 5% since 22 Sep 2025; 18% looks outdated or a parts classification. Reworded | [S16] |
| Pavo20 Pro II price ₹49,063.22 incl. GST | confirmed (price); uncertain (GST basis) | Price re-read 27 Nov 2026; page shows ₹41,579 + GST (18%). Marked UNCERTAIN | [S14] |
| Un-activated O4 limited to 20 mW; DJI Assistant 2 v2.1.42 | confirmed (version); uncertain (20 mW) | Version and date seen on DJI downloads page. 20 mW is in the DJI manual, not re-opened here | DJI downloads page; [D5] K22 |
| Neo 2 Manual mode needs Goggles N3/3 plus FPV Remote Controller 3 (Nov 2025) | confirmed | Nothing | DJI Neo 2 release notes 2025-11-07 |
| Avata 360 has no Manual mode through v01.00.0900 (13 Nov 2026) | confirmed | Release notes show v01.00.0900 dated 2026.11.13 and no Manual mode | DJI Avata 360 release notes |
| Avata 2 software updates guaranteed to 31 Dec 2026 | confirmed | Nothing | DJI Avata 2 specs page |
| BetaFPV BT2.0 Charger V2 charges to 4.35 V only (LiHV) | confirmed | Nothing | Oscar Liang best-tiny-whoop page |
| FlySky FS-i6 with receiver ₹5,999 at FlyRobo | confirmed | Re-read 27 Nov 2026 (struck-through ₹6,499 also shown) | FlyRobo listing |
| India bans import of complete drones; parts are free | uncertain | Search found no 2026 change, but the DGFT text was not re-read here. Guidance kept; defer to the legal chapter | web search; [D3] K16 |
