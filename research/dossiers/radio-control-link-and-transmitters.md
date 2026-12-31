# The radio link and your transmitter: ExpressLRS, versions, failsafe, choosing a radio and EdgeTX

- **Topic ID:** radio-control-link-and-transmitters
- **Part:** D. FPV systems and components
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

Your radio (the hand-held transmitter) is the FPV item you will keep longest: it flies your simulator, your first whoop and every quad after it. In November 2026 the default control link is ExpressLRS (ELRS), an open-source, fast, long-range system that many brands make hardware for. Buy a radio that has a built-in ELRS 2.4 GHz module and runs EdgeTX, the free radio operating system, on a model that EdgeTX still supports in its current 2.12 series.

ELRS has two live generations. Version 4 (February 2026; 4.1 in July 2026) cannot talk to version 3 at all, so your radio and every receiver must share a major version. Many tiny whoops have the receiver built into the flight controller (an "SPI" receiver). These speak version 3 unless the flight controller is re-flashed with Betaflight 2026.6.1 or later using a special ELRSV4 option.

In flight, watch two numbers: RSSI (signal loudness, in dBm) and LQ (the share of control packets arriving, in %). LQ stays near 100% and then collapses suddenly; RSSI warns earlier. Start heading back when RSSI is within about 15 dB of your packet rate's limit; turn back at once at 10 dB (−98 dBm at 250 Hz) or when LQ drops below about 70%.

Default picks in India (15 Nov 2026): RadioMaster Pocket ELRS (about ₹10,600), Boxer ELRS (about ₹24,500–25,200) or Zorro ELRS (about ₹15,500–15,700). Prices moved a little by 27 Nov, and the Pocket was sold out at the one shop checked. Avoid toy, legacy-protocol and end-of-support radios, even when cheaper.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | ExpressLRS 4.0.0 stable release date | 6 Feb 2026 (release candidates from 7 Dec 2025) | VERIFIED | [S1][S5][S51] | 2026-11 |
| K2 | ELRS 4.x links only with 4.x | 4.x over-the-air protocol cannot connect to 3.x, 2.x or 1.x; radio module and every receiver must share the major version | VERIFIED | [S1][S8][S51] | 2026-11 |
| K3 | ELRS 4.0 dropped STM32-based hardware | FrSky R9M, Happymodel PP ("ExpressLRS PP") and ImmersionRC Ghost devices cannot run 4.x | VERIFIED | [S1][S51] | 2026-11 |
| K4 | Latest ELRS stable release on 15 Nov 2026 | 4.1.0, released 17 Jul 2026; no later release published | VERIFIED | [S2][S5] | 2026-11-15 |
| K5 | ELRS 3.x branch still maintained in 2026 | 3.6.3 on 21 Jan 2026 and 3.6.4 on 8 Jun 2026 (bug-fix backports) | VERIFIED | [S4][S5] | 2026-11 |
| K6 | ELRS 4.0 optional "arm using switch" method | Arming from any EdgeTX source; needs EdgeTX ≥ 2.11.0; the default remains a 2-position arm switch on AUX1 (CH5) | VERIFIED | [S1][S7] | 2026-11 |
| K7 | Betaflight SPI receivers and ELRS 4 | ELRS 4 protocol available from Betaflight 2026.6.1 (2 Aug 2026) only when built with the ELRSV4 flag; default builds speak ELRS 3 | VERIFIED | [S22][S23][S25][S26][S27] | 2026-11 |
| K8 | Packet rates SPI receivers can use | 50, 150, 250, 500 Hz (plus F500/F1000 on Betaflight ≥ 4.5.1); no D-modes or full-resolution modes | VERIFIED | [S9] | 2026-10 |
| K9 | ELRS 2.4 GHz sensitivity limits (lowest usable RSSI) | 500 Hz −105 dBm; 250 Hz −108 dBm; 150 Hz −112 dBm; 50 Hz −115 dBm; F500/F1000 −104 dBm | VERIFIED | [S6][S54] | 2025-12 |
| K10 | RSSI warning margin | ELRS: alarm 5–10 dB above the limit; Oscar Liang: 10 dB, e.g. −98 dBm at 250 Hz | VERIFIED | [S6][S7][S54] | 2026-05 |
| K11 | LQ warning values in the literature | ELRS docs: 60% as a starting OSD alarm (UNCERTAIN: not found on re-check); Oscar Liang: 70% in his OSD example, EdgeTX alarms at 50 (Low) and 20 (Critical) | UNCERTAIN (ELRS 60%: not found in the cited pages on 27 Nov); VERIFIED (Oscar Liang 70% OSD example; EdgeTX Low alarm 50 / Critical 20); UNCERTAIN ("definitely turn back below 50%" wording) | [S7][S54] | 2026-05 |
| K12 | ELRS project's band advice to new users | Use 2.4 GHz unless flying hundreds of km or in heavy noise; 5 km line-of-sight at 250 Hz/100 mW even on a ceramic-antenna receiver | VERIFIED | [S10] | 2025-12 |
| K13 | ELRS IN866 regulatory domain (sub-GHz) | 865.375–866.950 MHz, 4 hop channels (FCC915: 40 channels; EU868: 13) | VERIFIED | [S11][S12] | 2026-07 |
| K14 | Link margin and range | ≈6 dB more margin doubles free-space range; 250 → 150 Hz (+4 dB) ≈ 1.58× | PROBABLE (rule from one Tier B source; arithmetic shown in §3.5) | [S54] | 2026-05 |
| K15 | How Betaflight detects a lost link | No valid data for > 100 ms → RXLOSS; last values held 300 ms; then Stage 1 (guard time 1.5 s by default in 4.5), then Stage 2 | VERIFIED | [S28] | 2026-11 |
| K16 | How ELRS receivers signal a lost link | Serial receivers stop sending channel data ("no-pulse" failsafe); PWM receivers apply set positions at LQ 0% or after 1 s without a valid packet | VERIFIED | [S3][S14] | 2026-05 |
| K17 | EdgeTX current release series | 2.12.0 released 29 Mar 2026; latest 2.12.5 on 17 Oct 2026; 2.11.8 (10 Oct 2026) maintained for older radios | VERIFIED | [S29] | 2026-11-15 |
| K18 | EdgeTX 3.0 status | Postponed because the new user interface "is not ready yet"; GitHub milestone due 20 Dec 2026; 7 open items on 15 Nov, 1 open and 301 closed on 27 Nov; no 3.0 release or RC yet | VERIFIED | [S29][S30] | 2026-11-15 |
| K19 | Radios capped at EdgeTX 2.11 (STM32F2) | e.g. Jumper T-Lite/T-Lite V2, T-Pro, T12; RadioMaster TX12 (Mk1), T8 Pro; BetaFPV LiteRadio 3 Pro; FrSky QX7, X9 Lite, X9D, X-Lite | VERIFIED | [S29][S31] | 2026-11 |
| K20 | New ExpressLRS Lua tools' requirements | EdgeTX ≥ 2.12.1 and ELRS ≥ 3.5.4; older radios get a "legacy" script (released Oct–Nov 2026) | VERIFIED | [S19][S20][S21] | 2026-11 |
| K21 | RadioMaster Pocket ELRS specification | EdgeTX; hall-effect nano gimbals; ELRS 2.4 GHz 10–250 mW; 2 × 18650 cells (not included); Nano module bay; 288 g without cells | VERIFIED | [S35][S15][S16][S56] | 2026-11 |
| K22 | RadioMaster Pocket ELRS price | US$71.50 at RadioMaster's store; ₹10,559 incl. GST at Robocraze on 15 Nov ("only 2 left"); on 27 Nov the page showed ₹10,603 and "Sold out" | VERIFIED (US$); PROBABLE (₹, one retailer, stock changes) | [S35][S66] | 2026-11-15 |
| K23 | RadioMaster Boxer ELRS specification and price | Full-size hall gimbals; ELRS 2.4 GHz 25–1000 mW; JR module bay; US$153.99; ₹25,237 incl. GST at Robocraze on 15 Nov (₹24,482, 7 left, on 27 Nov) | VERIFIED (spec, US$); PROBABLE (₹) | [S37][S15][S16][S68] | 2026-11-15 |
| K24 | RadioMaster Zorro ELRS specification and price | Hall gimbals; ELRS 2.4 GHz 10–250 mW; 2 × 18350 cells; US$119.99 on 15 Nov (UNCERTAIN on 27 Nov: the store page shows US$99.99 for the default CC2500 version and the ELRS price did not load); ₹15,509 incl. GST at Robocraze on 15 Nov (₹15,684, 12 left, on 27 Nov) | VERIFIED (spec, US$); PROBABLE (₹) | [S38][S15][S16][S67] | 2026-11-15 |
| K25 | RadioMaster T8L | US$34.99; ELRS 2.4 GHz 10–100 mW; no screen; own firmware configured in a web page (not EdgeTX) | VERIFIED | [S36][S57] | 2026-11-15 |
| K26 | Receiver cost, ELRS versus Crossfire | ELRS: RadioMaster XR2 US$9.99, XR1 US$11.99; TBS Crossfire Nano RX SE US$29.95, Nano RX Pro US$34.95 | VERIFIED | [S42][S47] | 2026-11-15 |
| K27 | DJI FPV Remote Controller 3 scope | Works only through DJI Goggles 3 or N3 with DJI air units (O4, O4 Pro; O3 per Oscar Liang), output to the flight controller as SBUS | VERIFIED | [S50][S64] | 2026-11 |
| K28 | FlySky FS-i6 (common in India) | 6 channels, AFHDS 2A protocol; ₹5,999 incl. GST with receiver at FlyRobo (in stock) | VERIFIED (spec); PROBABLE (₹) | [S49][S70] | 2026-11-15 |
| K29 | ELRS link security | Unencrypted by deliberate design; the binding phrase prevents collisions, it is not a password | VERIFIED | [S18][S8] | 2026-10 |
| K30 | Exchange rate used in this dossier | US$1 = ₹94.24 (ECB reference rates, 13 Nov 2026: 104.1575 INR/EUR ÷ 1.1052 USD/EUR; by 26 Nov the ECB rates gave about ₹92.45 per US$, so the rupee premium ratios below move by about 2%) | VERIFIED | [S74] | 2026-11-13 |

## 3. Detailed findings

### 3.1 What the radio link does, and why ExpressLRS is the default

The control chain has five links: your sticks and switches → the radio's software (EdgeTX) → its RF module (the ELRS transmitter) → the receiver on the quad → the flight controller (Betaflight). The same link carries telemetry back to the radio: link quality, signal strength, battery voltage and more [S8][S53].

ExpressLRS is open-source and built on Semtech SX12xx or LR1121 radio chips with a very short over-the-air packet; it offers packet rates up to 1000 Hz [S8]. On 2.4 GHz it hops between 80 channels spread over 2400.4–2479.4 MHz [S12]. The binding phrase seeds the hopping pattern so that pilots do not collide; it is not a security feature [S8]. The project states that the link is unencrypted by design: packets are 8 bytes over the air, and adding encryption or authentication would cost range and reliability [S18]. For a hobby pilot that is an accepted trade-off, not a defect.

Why it is the default in 2026:
- Oscar Liang's August 2026 buyer's guide sets two minimum requirements for any radio, EdgeTX and a built-in ELRS module, and calls ELRS "the go-to radio link" [S53]. His 2026 bundle guide tells beginners to make sure they get the ELRS version [S65].
- It is an open ecosystem. The official ELRS hardware list includes handsets from RadioMaster, Jumper, HelloRadio, BetaFPV (LiteRadio 3 Pro), FlySky (PA01) and others [S15]. The ELRS FAQ states that any receiver and transmitter on the same band, the same major version and the same settings will work together, whatever the brand [S8].
- Receivers are cheap: RadioMaster's XR2 2.4 GHz receiver is US$9.99 and the XR1 multi-band receiver US$11.99, against US$29.95–49.95 for TBS Crossfire nano receivers [S42][S47]. Every quad needs its own receiver, so this saving repeats.

**What this means for you:** buy into ExpressLRS 2.4 GHz. It is the link that current buying guides steer beginners towards [S53][S65], and each extra quad needs only a receiver of about US$10 [S42].

### 3.2 How ELRS compares with Crossfire/Tracer, legacy FrSky and FlySky, and DJI's closed controllers

- **TBS Crossfire** (868/915 MHz) built the long-range reputation that ELRS now shares. Its maximum update rate is 150 Hz, against up to 1000 Hz for ELRS 2.4 GHz, and its hardware costs more [S63]. TBS still sells it in November 2026: Nano TX US$69.95, Nano RX SE US$29.95, Diversity Nano RX US$49.95. The Tango 2 radio (US$159.95) is out of stock and the Mambo is US$139.95 [S47]. TBS radios run FreedomTX, an OpenTX derivative, not EdgeTX [S53]. Some veteran pilots say in comments that they trust Crossfire more in crowded RF environments (Tier C, anecdotal) [S63].
- **TBS Tracer** is TBS's 2.4 GHz link (Nano RX US$29.95; some items out of stock) [S47]. It is niche for beginners.
- **FrSky** still sells proprietary link families (ACCST, ACCESS, Twin "TW" dual 2.4 GHz, Tandem "TD" 2.4 + 900 MHz, R9) and ETHOS-firmware radios [S48]. Oscar Liang notes that older ACCST V1/V2 links are known for short range, about 1–1.5 km [S53]. FrSky radios that can run EdgeTX are "community supported only", and several are capped at EdgeTX 2.11 [S31]. FrSky's R9M modules (STM32) cannot run ELRS 4 [S1].
- **FlySky**: the FS-i6, still sold by Indian retailers [S69][S70], is a 6-channel AFHDS 2A radio [S49]. It runs FlySky's own firmware and cannot talk to ELRS receivers, so it cannot fly the ELRS quads that current buying guides steer beginners towards [S65]. Product data on which quads ship with which receiver belong to beginner-products-2026. FlySky's newer PA01 does have an official internal ELRS module target and EdgeTX support [S15][S31].
- **DJI's controllers are a closed system.** DJI lists the FPV Remote Controller 3 for the O4 air unit only when paired through DJI Goggles 3 or Goggles N3, and the flight controller must be configured for SBUS [S50]. The air unit then acts as the receiver, passing SBUS to the flight controller [S64]. Oscar Liang's guide adds O3 support with the same goggles and lists the trade-offs: control shares the video link (lose video, lose control), range is typically shorter than ELRS, and SBUS returns no telemetry such as LQ or RSSI [S64]. It suits pilots who only fly DJI O3/O4 micro quads; it will never fly an ELRS or analog quad. Goggle drones with their own controllers belong to goggle-drones-and-dji-route.

**What this means for you:** for a new pilot in 2026, ELRS dominates on cost, choice and performance. Crossfire is still good but costs about three times as much per receiver. FrSky and FlySky protocols are legacy for FPV, and DJI controllers only make sense if every quad you own uses a DJI air unit. (The full product compatibility matrix belongs to ecosystem-compatibility-lock-in.)

### 3.3 ExpressLRS 4.0 and 4.1, the 3.6.x branch, and whoops with built-in (SPI) receivers

#### What 4.0 changed (released 6 February 2026)

ELRS 4.0.0 was published on 6 Feb 2026, after release candidates that began on 7 Dec 2025 [S5][S1]. The changes that matter to a beginner:

1. **No link with older versions.** The release notes say the version 4 protocol "is incompatible prior versions and will not connect at all (theoretically)" [S1]. Oscar Liang's explainer repeats that both the transmitter and the receiver must be updated to version 4 [S51]. The ELRS FAQ's general rule is that devices must share the same major version, binding phrase and settings such as the regulatory domain [S8].
2. **STM32 hardware dropped:** all R9M hardware, Happymodel PP receivers and ImmersionRC Ghost devices [S1][S51]. Cheap second-hand R9 or PP gear is a dead end.
3. **Optional new arming method.** You can now arm from any EdgeTX source (a switch or a logical switch), which frees CH5. It requires EdgeTX 2.11.0 or newer and is set with "Arm using: Switch" in EdgeTX's RF settings [S1]. The default behaviour is unchanged: ELRS expects the arm switch on AUX1 (CH5), 2-position, with about 2000 µs meaning armed [S7]. In the 8- and 12-channel full-resolution modes the arm flag moved to CH14 [S1]. Reader comments show users confused by this (Tier C) [S51].
4. **Automation and performance:** automatic antenna-mode selection, a statistical dynamic-power system aiming at 99%+ LQ, faster telemetry, new LR1121 packet modes and more robust syncing [S1]. The sync fix cured a 3.x problem in which receivers sometimes behaved erratically after the "radio off" failsafe test [S1].
5. **Settings can be wiped.** The internal filesystem changed, so items set in the WebUI "Options" tab are lost when upgrading. These include receiver baud rate, Wi-Fi details and **regulatory-domain overrides**. Back up hardware.json first [S1][S51].
6. **The Lua tool on the radio is renamed elrs.lua.** It works with ELRS 2.x to 4.x; delete old elrsV3.lua files [S1].
7. **OSD numbers changed.** Betaflight's link-quality element shows "RF mode:LQ", and the RF-mode numbers differ in 4.x: 250 Hz on 2.4 GHz shows as 27 instead of 7, and 500 Hz as 29 instead of 9 [S6][S54]. Users reported this as a fault after upgrading (Tier C) [S51].

ELRS 4.0.1 (12 May 2026) fixed random failsafes and reconnection failures on SX1280 (2.4 GHz) receivers, "no-pulse" failsafe on ESP32-C3 receivers, a missing regulatory-domain option on sub-GHz radios and slightly excessive output on the TX16S and Zorro. Its notes say all 4.0.0 users should update, especially those with SX1280 receivers [S3].

#### What 4.1 changed (released 17 July 2026)

4.1.0 is compatible with all 4.x hardware [S2]. It lets dynamic power come down more readily, lets you set the binding phrase from the radio's Lua script, adds VBAT calibration, adds GPS-time telemetry and prepares for Semtech's new LR2021 chip [S2]. One change is aimed squarely at beginners: the radio's frequent "Telemetry Lost" voice call-out now uses a grace period. The project notes that new users take it to mean a failsafe, when it only means a few downlink (telemetry) packets were missed [S2]. As of 15 Nov 2026, 4.1.0 is the newest release [S5].

#### The 3.6.x branch is still maintained

ELRS 3.6.0 came out on 5 Sep 2025 and 3.6.2 on 18 Nov 2025 [S5]. After 4.0 the team kept back-porting fixes: 3.6.3 on 21 Jan 2026 and 3.6.4 on 8 Jun 2026 [S4][S5]. Among other fixes, 3.6.3 cured constant connect/disconnect cycles on SPI receivers caused by VTX Admin [S4]. 3.6.4 is the newest 3.x release on 15 Nov 2026 [S5].

New products still ship on either generation. RadioMaster lists ExpressLRS 3.6.3 as the internal RF firmware of the GX10 it began taking pre-orders for in November 2026 [S40]. BetaFPV documents its LiteRadio 4 as "ELRS3" [S44].

#### Whoops with built-in SPI receivers: why they stay on 3.x

Some whoop all-in-one boards wire the ELRS radio chip directly to the flight controller. The ELRS code then lives inside Betaflight, so it is updated by flashing Betaflight, not with the ExpressLRS Configurator. The Betaflight targets for these boards usually end in "SX1280", for example CRAZYBEEF4SX1280 or BETAFPVF4SX1280 [S9]. They support only the 50, 150, 250 and 500 Hz packet rates (F500/F1000 on Betaflight ≥ 4.5.1, and F1000 is not recommended on F411 boards). They will not bind in D-modes or full-resolution modes [S9].

The ELRS 4 timeline inside Betaflight:
- **27 Feb 2026:** "SPI ExpressLRS 4.0 support" merged for the 2026.6 milestone [S22].
- **21 May 2026:** a follow-up made ELRS **3 the default** and ELRS 4 an opt-in build flag [S23].
- **28 Jun 2026:** testing a 2026.6 release candidate, a user's SPI board would not bind to a 4.0 radio. A Betaflight maintainer replied that "you need to add the ELRSV4 custom define when flashing"; with it, the board worked [S25].
- **2 Aug 2026:** Betaflight 2026.6.1, the first stable 2026.6 release, shipped with it; 2026.6.2 followed on 16 Sep 2026 [S26]. The official release notes say ELRS V3 remains the default when flashing new firmware and cannot talk to V4 transmitters. V4 is enabled by setting **ELRSV4** in the firmware flasher's build flags, after which the quad cannot talk to V3 transmitters [S27].
- **4 Oct 2026:** a back-port to the 2025.12 branch was merged (default still V3). As of 15 Nov 2026 it is not in any release, because the newest 2025.12 release is 2025.12.5 from 28 Jun 2026. A back-port to 4.5 was judged not straightforward [S24][S26].

The ExpressLRS developer who wrote this code headed the pull request "This ends ExpressLRS SPI support", said they would not touch the code again, and recalled that in June 2022 the project's official advice was not to buy SPI devices [S22]. Expect SPI whoops to remain the awkward corner of ELRS.

The popular explainers lag behind this. Oscar Liang's February article told SPI users not to update to 4.0 yet [S51]. His September Betaflight 2026.6 article announces SPI support without mentioning the ELRSV4 flag [S52]. Reader comments show beginners whose SPI whoops would not bind to 4.0 radios (Tier C) [S51].

#### What this means when you buy a new radio (decision rules)

1. **List every receiver you own or are about to buy.** Check its ELRS version in the radio's ELRS Lua ("Other Devices") or the receiver's WebUI. For an SPI whoop, look at the Betaflight version and target name [S9].
2. **If any quad has an SPI receiver on standard Betaflight**, keep the radio's internal module on the latest 3.x (3.6.4). A radio that arrived with 4.x can be flashed back to 3.x [S51]. The alternative is to re-flash that quad with Betaflight 2026.6.x with ELRSV4 enabled, which means backing up and restoring its configuration [S9][S27]. That is a job for later, not day one.
3. **If all your receivers are separate ("UART") ESP-based or LR1121 receivers**, you can move the radio and all receivers to 4.1.x together. Do not stay on 4.0.0, because of the failsafe fixes in 4.0.1 [S3].
4. **Never update the radio alone because a new version exists.** Oscar Liang's advice is that if a setup works, there is no urgent need to update [S51]. The trap is updating the radio and then finding that half your fleet will not bind.
5. Some pilots with mixed fleets keep a second, external ELRS module on the other version (community workaround, Tier C) [S51].

(First-day binding and update steps belong to first-day-setup; the firmware-version policy for Betaflight belongs to flight-controllers-and-firmware.)

### 3.4 2.4 GHz, sub-GHz (868/915/866 MHz) or dual-band for a scenic beginner

- **The ELRS project's own advice:** for new users, unless you plan to fly hundreds of kilometres or in a high-noise environment, use 2.4 GHz [S10]. Its hardware page notes that even a ceramic-antenna receiver without amplifiers achieves about 5 km line-of-sight at 250 Hz and 100 mW, and that 2.4 GHz "can still do 50+km" (record territory). 900 MHz can do more and penetrates slightly better [S10].
- Oscar Liang calls 2.4 GHz the current standard, legal for hobby use in most countries, with small antennas. He describes 900 MHz as the long-range option with much larger antennas, and he switched from 868/915 MHz Crossfire to 2.4 GHz ELRS in 2022 [S53].
- **Gemini** sends each packet twice, on two antennas and frequencies. It improves link quality in interference but does not increase range, roughly doubles the module's power draw and needs a true-diversity receiver [S62][S55]. ELRS 4.0 now selects Gemini or diversity mode automatically [S1]. **Gemini Xrossband ("Gem-X")** sends simultaneously on 2.4 GHz and 900 MHz and needs a dual-band transmitter and receiver, the most expensive ELRS option [S62]. Radios built for it include the TX16S MK3, which has two LR1121 chips [S41][S53]. Oscar Liang calls Gemini "overkill" for most hobbyists [S53][S55].
- **Single-chip LR1121 radios** (RadioMaster TX15, GX10) run either 2.4 GHz or 900 MHz, not both at once [S39][S40].

**India angle (technical facts only; legality is owned by india-wireless-wpc).** ELRS has an IN_866 regulatory domain for sub-GHz hardware [S11]. In the 4.1.0 source code it spans 865.375–866.950 MHz with only 4 hop channels, against 40 channels for FCC915 (903.5–926.9 MHz) and 13 for EU868 [S12]. Fewer channels mean less frequency diversity. Indian retailers do list 915 MHz radios, for example a Jumper T14 "915MHz" ELRS radio at Probots (₹11,499, out of stock on 15 Nov 2026) [S72]. Such gear must be set to the appropriate domain, and both ends must match [S8]. Upgrading to ELRS 4.0 erases WebUI domain overrides, so the domain must be checked again afterwards [S1].

**What this means for you:** choose 2.4 GHz, single band. A scenic beginner flying within sight needs reliability around trees and terrain far more than distance. Lower packet rates (§3.5) and good antenna placement buy that margin at no cost. Dual-band and Gemini are later upgrades for long-range specialists.

### 3.5 LQ, RSSI, failsafe signalling, packet rates and power, and when to turn back

#### RSSI and LQ in plain terms

ELRS's own explanation uses a conversation [S6]:
- **RSSI** (received signal strength) is how *loud* your partner's voice is. It is measured in dBm, from 0 downwards, and more negative is weaker [S6].
- **LQ** (link quality) is the *percentage of words understood*: the share of the last 100 packets that arrived intact [S6][S8].

On the radio's telemetry screen these appear as RQly (uplink LQ), 1RSS/2RSS (RSSI per receiver antenna), RSNR (signal-to-noise ratio), RFMD (packet-rate index) and TPWR (transmit power). The downlink equivalents are TQly and TRSS [S8].

#### Sensitivity limits and the "LQ cliff"

Every packet rate has a sensitivity limit, the weakest RSSI that can still be decoded. Slower rates hear fainter signals: from −105 dBm at 500 Hz on 2.4 GHz down to −123 dBm at 25 Hz on 900 MHz [S6]. The full table is in §4.2.

LQ is not a fuel gauge. It typically sits at 100% and then collapses within moments as RSSI reaches the limit. RSSI falls gradually and predictably with distance, so it is the better early warning [S6][S54]. In Oscar Liang's test at 10 mW and 500 Hz, the quad failsafed before RSSI even reached the −105 dBm limit [S54].

Each 6 dB of extra margin roughly doubles free-space range [S54]. The arithmetic for range ratios is 10^(ΔdB/20):
- 250 Hz → 150 Hz gains 4 dB (−108 → −112 dBm), so range × 10^(4/20) ≈ 1.58.
- 500 Hz → 150 Hz gains 7 dB, so range ≈ 2.24×, matching Oscar Liang's "doubles the range (and a bit more)" [S54].
- Power works the same way: 100 → 250 mW is +4 dB (≈ 1.58×), and 100 mW → 1 W is +10 dB (≈ 3.16×). Four times the power is needed for twice the range [S54].

These are idealised free-space figures. Trees, ridges and your own body take real decibels away; that physics belongs to rf-antennas-fundamentals.

#### How a lost link becomes a failsafe (the signalling chain)

1. **Receiver side.** An ELRS serial (CRSF) receiver that stops hearing the radio stops sending channel data to the flight controller. The release notes call this "no-pulse" failsafe [S3]. A PWM receiver (for planes) enters failsafe when LQ drops to 0% or one second passes without a valid packet. It then outputs set values, by default 1500 µs on all channels and 988 µs on output 3 [S14]; ELRS 4.0 widened the settable range to 476–2523 µs [S1].
2. **Flight-controller side (Betaflight).** If no valid data arrives for more than 100 ms, Betaflight shows **RXLOSS** in the OSD, holds the last values for 300 ms and then enters Stage 1. Stage 1 centres the sticks and cuts throttle for the guard time (1.5 s by default in 4.5). Stage 2 follows: by default the quad disarms and drops; alternatives are Landing or GPS Rescue [S28]. Betaflight insists the receiver must send *no data* on signal loss [S28], which is what ELRS's "no-pulse" failsafe does [S3].
3. **What it is not.** "Telemetry lost" on the radio means downlink packets were missed; the quad may still be under full control. ELRS 4.1 reduced these call-outs for that reason [S2]. RXLOSS in the goggles, by contrast, means the quad has received nothing from you for more than 0.1 s [S28].

What the quad does in Stage 2, and how to choose and test it, belongs to gps-failsafe-recovery. A props-off failsafe test belongs to first-day-setup.

#### Packet-rate and power defaults that make sense

- **Starting settings (Oscar Liang, ELRS 4 guide, May 2026):** Telemetry Ratio "Std", Switch Mode "Wide", packet rate **250 Hz** as the balance of latency and range; 150 Hz or even 50 Hz for long range [S55]. "Std" adjusts the telemetry ratio automatically and is also his first fix for frequent "Telemetry Lost" warnings [S55].
- **Modes to avoid as a beginner:** F500/F1000 (FLRC) give the lowest latency for racing but shorter range; D-modes repeat packets for interference; "Full" modes give 8–16 full-resolution channels for planes [S55].
- **Power:** 100–250 mW is enough for most pilots, even at 500 Hz within a couple of miles [S53][S55]. With Dynamic Power the module starts at its minimum power and raises it as signal-to-noise falls or LQ drops [S13]. In the (pre-4.0) documentation, power jumps to maximum if LQ falls below 50% or drops suddenly, rises a step below 85%, and is lowered only at LQ ≥ 95% [S13]. ELRS 4.0 replaced the fixed thresholds with a statistical target of 99%+ LQ [S1], and 4.1 lets it step down sooner [S2].
- **Factory defaults are modest.** ELRS's hardware definitions set the default power at 50 mW for the Pocket, Zorro and Boxer and 100 mW for the TX15 and T8L. Maximum power is 250 mW for the Pocket and Zorro, 100 mW for the T8L and 1 W for the Boxer and TX15 [S15][S16].
- **EU "LBT" firmware** caps RadioMaster radios at 100 mW [S35][S37]. The power that is lawful in India is a question for india-wireless-wpc.
- **SPI whoops** limit you to 50/150/250/500 Hz (and F-modes on Betaflight ≥ 4.5.1) [S9].

#### The turn-back rule (this topic is the single owner of these thresholds)

The sources agree on the *shape* of the rule and differ only slightly on numbers. The ELRS team suggests an RSSI alarm 5–10 dB above the sensitivity limit [S6]. A 60% starting LQ alarm is also attributed to the ELRS docs, but UNCERTAIN: it was not found on the cited pages on 27 Nov [S6][S7]. Oscar Liang uses a 10 dB RSSI margin and a 70% LQ OSD alarm. He checks RSSI whenever LQ sits below 90%, turns back if RSSI is then within 10–15 dB of the limit, and says one should "definitely" turn back below 50% LQ (UNCERTAIN: the current article shows 50 only as his EdgeTX Low alarm, with 70 in his OSD example) [S54].

Our synthesis for a scenic beginner, flying 2.4 GHz at 250 Hz:

| Zone | RSSI (250 Hz, limit −108 dBm) | LQ | Action |
|---|---|---|---|
| Green | better than −93 dBm (> 15 dB margin) | 90–100% | Fly. |
| Amber | −93 to −98 dBm (10–15 dB margin) | sustained below 90%, but 70% or more | Stop going further; turn towards home; climb or regain clear line of sight. |
| Red | worse than −98 dBm (< 10 dB margin), or an OSD/radio alarm | below 70% (any reading below 50% means failsafe may be seconds away) | Turn back immediately and climb. Expect failsafe soon if you continue. |

Notes on the rule:
- **Why +15 dB for amber.** It adds a 5 dB buffer to the experts' +10 dB alarm. Free-space arithmetic: 10^(−5/20) ≈ 0.56, so you start back at roughly 56% of the distance at which the alarm would sound. Beginners need that buffer because, near the limit, even a slight turn of the quad or a partly blocked antenna can cause a sudden dip and a failsafe, and LQ gives almost no warning [S54][S6].
- **Suggested alarm settings.** Betaflight OSD: osd_rssi_dbm_alarm = limit + 10 dB (−98 at 250 Hz) [S54][S7] and osd_link_quality_alarm = 70, as Oscar Liang uses (the ELRS docs are said to suggest 60, UNCERTAIN) [S54][S7]. EdgeTX's receiver-signal alarm (labelled "Rqly" with ELRS) suggests generic values of 45/42 [S32]; for ELRS we suggest Low = 70 ("turn back") and Critical = 50 ("failsafe close"), to match the table. Oscar Liang uses 50/20 [S54]. An EdgeTX logical switch plus special function can also announce a chosen value aloud, as the ELRS docs show for transmit power [S13]; an amber RSSI call-out at limit + 15 dB could be set up the same way. These are synthesis values for reviewers to challenge; first-day-setup applies them.
- **Other packet rates:** see §4.3. The rule is always "limit + 15 dB = start back; limit + 10 dB = turn back now".

### 3.6 Choosing your radio in India (November 2026)

#### What matters, in order

1. **Link:** an internal ELRS 2.4 GHz module, from a maker whose radio is an official ELRS target. The ELRS team says that hardware absent from the Configurator either failed project requirements or comes from a maker who chose not to collaborate [S10][S15].
2. **Firmware:** EdgeTX, on a model listed as supported in the current 2.12 series (see §3.7) [S31].
3. **Gimbals:** hall-effect (contactless, durable) beats potentiometer. Full-size gimbals give longer stick travel and finer control than "mini"/"nano" gimbals [S53].
4. **Form factor and weight:** gamepad style is compact; full-size is more versatile. Try radios at a local meet-up if you can [S53].
5. **Battery:** most good radios take 18650 Li-ion cells (or 18350, 21700 or a 2S LiPo), usually *not included*, and charge over USB-C [S35][S37][S38][S53].
6. **External module bay:** JR (large) or Nano/Lite (small). It lets you add another link later without a new radio [S53].
7. **Power and switches:** 250 mW is plenty with ELRS. Three or four switches cover arming, flight mode, beeper and turtle mode or GPS Rescue [S53][S55]. If unsure, order Mode 2, the most common choice [S53]; stick modes belong to rates-stick-modes-angle-vs-acro.

#### Default picks (prices dated 15 Nov 2026; US$1 = ₹94.24 [S74])

Full specifications are in §4.4; the reasons and prices are here.

**Pick A: RadioMaster Pocket ELRS. Start here (most learners, paths P1–P3).**
- **Why:** it is the cheapest radio that is both full EdgeTX (supported in 2.12 [S31]) and mainline ELRS (an official target [S15]), with hall-effect gimbals, 250 mW maximum and a Nano module bay [S35][S16]. Oscar Liang calls it the "cheapest worth having" [S53][S65]. The compromises are small gimbals, short sticks and a rubbery back; battery life is about 8 h at 250 mW on 2500 mAh cells (measured 0.30 A; 2.5 Ah ÷ 0.30 A ≈ 8.3 h) [S56].
- **Price:** US$71.50 at RadioMaster's store [S35], up from the US$65 quoted in Oscar Liang's August 2026 guide [S53]. In India, Robocraze lists the Transparent edition at **₹10,559 incl. GST**, in stock with "only 2 left"; the Charcoal edition is ₹9,983 but out of stock [S66]. Add two 18650 cells (not included): RadioMaster's 3200 mAh pair is US$11.99 [S43], and a Probots listing shows a single "3500 mAh" cell at ₹319 [S72]. Budget about ₹11,200 in all (₹10,559 + 2 × ₹319).

**Pick B: RadioMaster Boxer ELRS. Buy once, full size.**
- **Why:** full-size hall gimbals, a fan-cooled ELRS module up to 1 W, a JR module bay and a battery bay that takes a 2S LiPo or two 18650s [S37][S16]. Oscar Liang calls it perhaps one of the best-value, most versatile radios on the market, offering basically everything the TX16S does apart from the colour touchscreen [S53]. He measured about 6 h at 1 W on two 3000 mAh cells [S60]. It weighs 638 g with cells [S60].
- **Price:** US$153.99 [S37]. In India, **₹25,237 incl. GST** at Robocraze, in stock [S68].

**Pick C: RadioMaster Zorro ELRS. Compact gamepad style.**
- **Why:** an EdgeTX-supported gamepad-style radio with hall gimbals, 250 mW ELRS and a Nano bay, in stock in India [S38][S31][S16].
- **Price:** US$119.99 [S38]. In India, **₹15,509 incl. GST** at Robocraze, in stock [S67].
- **Caveat:** the design is ageing; it runs on two small 18350 cells [S38]. Oscar Liang's 10 Nov 2026 review of its successor, the GX10, names the Zorro's small batteries, monochrome screen and older electronics as its main weaknesses [S59]. The GX10 (US$129.99, colour touchscreen, LR1121 2.4 GHz or 900 MHz) is still on **pre-order** and was not found at Indian retailers [S40][S59]. If you want gamepad style and can wait, watch for it.

#### Good alternatives (not found in Indian stock during this check, or niche)

- **RadioMaster TX15** (US$153.99): Oscar Liang's pick for a colour touchscreen, with full-size hall gimbals and an LR1121 module up to 1 W [S39][S53][S16].
- **RadioMaster TX16S MK3** (US$199.99): Gemini X dual-band; excellent but overkill for a beginner [S41][S53].
- **Jumper T20S** (about US$110): full-size gimbals in a compact body, internal ELRS, EdgeTX, up to 14 h battery life [S53][S31].
- **RadioMaster TX12 Mark II ELRS**: EdgeTX-current, 250 mW; ₹11,999 incl. GST at Probots, but out of stock [S31][S16][S71].
- **RadioMaster T8L** (US$34.99): screenless, 10–100 mW, configured in a web page [S36]. Oscar Liang calls it arguably the best budget simulator radio [S57]. It is not EdgeTX, so settings and telemetry features are limited, and in his test the low-battery warning came only at 5.5 V, just before shutdown [S57]. Treat it as a simulator or backup radio, not a scenic-flying main radio.
- **Jumper T15 Pro**: an alternative to the TX15. Oscar Liang's review unit arrived with Chinese-only factory firmware and needed an EdgeTX flash; he still prefers the TX15 [S61].

#### Radios and bundles to avoid as your *main* radio (and why)

| Avoid | Why | Evidence |
|---|---|---|
| FlySky FS-i6 / FS-i6S family | 6-channel AFHDS 2A, FlySky firmware, cannot use ELRS receivers. Cheap (₹5,999 with receiver at FlyRobo; ₹5,694 at Robocraze, out of stock) and therefore tempting | [S49][S70][S69] |
| Legacy-protocol bundle radios (FrSky D8/D16 versions of BetaFPV LiteRadio 2 SE/3, "Bayang") | Old protocols; BetaFPV says its D16 mode binds only ACCST 1.x receivers; non-EdgeTX | [S45][S46] |
| Radios capped at EdgeTX 2.11 (Jumper T-Lite/T-Lite V2, T-Pro (v1), T12; RadioMaster TX12 Mk1, T8 Pro; BetaFPV LiteRadio 3 Pro) | No EdgeTX 2.12+ and only the "legacy" ELRS Lua. Kitsguru still lists a T-Lite V2 (₹8,999, out of stock) | [S31][S29][S20][S73] |
| Non-EdgeTX "ELRS 3" radios such as BetaFPV LiteRadio 4 (US$44.99; Neo US$32.99) | BetaFPV documents it as ELRS3; it is not an official ELRS target, has potentiometer gimbals and a BetaFPV app. Fine for a simulator, but Oscar Liang says it is "NOT a radio you can grow with" | [S44][S15][S58] |
| CC2500 / multi-protocol-only versions of good radios | Only useful with old FrSky-type receivers; Oscar Liang steers new pilots to the ELRS version | [S35][S56] |
| STM32 ELRS gear (R9M, Happymodel PP, Ghost), often sold second-hand | Cannot run ELRS 4 | [S1] |
| Crossfire-only radios (TBS Tango 2, Mambo) for a first radio | Good but costly receivers (US$29.95+ against about US$10) and FreedomTX instead of EdgeTX | [S47][S53] |
| DJI FPV Remote Controller 3 as your only radio | Works only through DJI goggles and DJI air units | [S50][S64] |

#### The bundled-radio trap (explained)

A ready-to-fly (RTF) kit has to hit a low price, so the radio inside is often the weakest part. Typical compromises: firmware that is not EdgeTX, potentiometer gimbals, 100 mW maximum power, a built-in 1S battery, sometimes a legacy protocol (FrSky D8/D16, AFHDS 2A, Bayang) or a maker-specific ELRS build [S44][S45][S46][S58]. Oscar Liang's 2026 bundle guide says most RTF kits "suck" for learning. He warns that the biggest beginner mistake is buying gear you replace within two months, and recommends a separate Pocket or T8L plus a BNF quad instead [S65].

How to check a bundle radio in two minutes:
1. Does the listing say ExpressLRS 2.4 GHz, not "FrSky D8/D16", "AFHDS" or "proprietary"?
2. Is the radio on EdgeTX's supported list without the note "v2.11 is the last version" [S31]?
3. Is it an official ELRS target [S15]?
4. Is its ELRS major version the same as your quads' receivers [S8]?

Which kits on sale in Nov 2026 carry such radios belongs to beginner-products-2026.

### 3.7 EdgeTX: which features matter when choosing, and which radios run current EdgeTX

#### Status: 2.12 is current; 3.0 is postponed

EdgeTX 2.12.0 ("Queen Anne's Revenge") was released on 29 Mar 2026. Bug-fix releases followed up to 2.12.5 on 17 Oct 2026, and the 2.11 series is maintained in parallel (2.11.8, 10 Oct 2026) [S29]. The 2.12.0 notes state that 2.12 is the stable series for the newer STM32H7 radios. They also state that the pre-release 3.0 "has been postponed as the new UI being worked on is not ready yet for prime time use" [S29]. On 15 Nov 2026 the GitHub "3.0" milestone showed a due date of 20 Dec 2026, with 266 items closed and 7 open [S30]. On 27 Nov it showed 301 closed and 1 open, still due 20 Dec, with no 3.0 release yet. A date is a plan, not a promise.

Two practical consequences:
- **Older STM32F2 radios stop at 2.11.** The EdgeTX team will keep 2.11 alive "with a focus on bug fixes" [S29]. The affected models are marked on the supported-radios page [S31].
- **H7 radios update differently.** The TX15, TX16S MK3 and Jumper T15 Pro use a USB drive with a UF2 file [S29]. Some RadioMaster pages still say these radios "require" EdgeTX 3.0.0 [S39][S41], whereas EdgeTX lists them as supported from 2.12 [S31]. Use the EdgeTX list.

#### Features that matter when choosing (and why)

- **Model memory:** one model per quad. EdgeTX stores each model as a file on the SD card and can copy and back up models on the radio [S33]. Combined with ELRS **Model Match**, the radio refuses to fully connect to a quad whose receiver number does not match the selected model, so you cannot fly the wrong quad with the wrong settings [S17].
- **Switches:** the radio's switches are how you arm and select flight modes (angle, acro and so on), plus the beeper and turtle mode or GPS Rescue. Three or four two- and three-position switches are enough for a quad [S53]. The modes themselves belong to flight-modes-across-ecosystems (learner question 12).
- **Telemetry alerts:** the receiver-signal alarm (shown as "Rqly" with ELRS) gives "RF signal low/critical" voice warnings [S32]. Logical switches and special functions can, for example, announce transmit power when it changes [S13]. This is how the §3.5 turn-back rule reaches your ears while you wear goggles.
- **Lua scripts:** the ELRS Lua tool changes packet rate, telemetry ratio and power, and starts binding, from the radio [S55][S9]. The new ExpressLRS Lua suite (v1.0.0 on 26 Oct 2026, v1.1.0 on 1 Nov 2026) adds a bind-phrase manager and telemetry and VTX widgets. It needs **EdgeTX 2.12.1+** and **ELRS 3.5.4+**; older radios get a "legacy" configuration-only script [S19][S20][S21]. The Betaflight Lua (settings over telemetry) needs telemetry enabled [S7].
- **Backups and updates:** models and settings live on the SD card [S33]. EdgeTX Buddy (a web flasher that also writes SD-card contents) and EdgeTX Companion (Windows/macOS/Linux) are the official tools [S34]. Companion 2.12 can also fetch the ELRS Lua [S29].
- **Simulator use over USB** is a buying criterion, but the details belong to simulators [S53].

#### Which radios run current EdgeTX (as of 15 Nov 2026)

The full list is in §4.7. In short, current RadioMaster, Jumper, HelloRadioSky, FlySky (PA01 and newer) and iFlight radios run EdgeTX 2.12. The older STM32F2 models listed in K19 stop at 2.11. The T8L, AX12, BetaFPV LiteRadios, TBS radios, FrSky ETHOS radios, DJI controllers and the FlySky FS-i6 do not run EdgeTX at all [S31][S36][S44][S53][S48][S49]. The RadioMaster GX10 needs EdgeTX ≥ 2.12 but was not yet on EdgeTX's list on 15 Nov 2026; the list notes that makers may ship a pre-release build first [S40][S31]. **Rule of thumb: check the EdgeTX list before you pay.**

## 4. Data tables

### 4.1 Version timeline (dated)

| Software | Version / event | Date | Why it matters | Source |
|---|---|---|---|---|
| ExpressLRS | 3.6.0 | 2025-09-05 | Last 3.x feature series | [S5] |
| ExpressLRS | 4.0.0-RC1 | 2025-12-07 | First public v4 test build | [S5] |
| ExpressLRS | 3.6.3 | 2026-01-21 | Back-ports, incl. SPI VTX-Admin connect/disconnect fix | [S4] |
| ExpressLRS | 4.0.0 | 2026-02-06 | No link with 3.x; STM32 dropped | [S1] |
| Betaflight | SPI ELRS 4 code merged | 2026-02-27 | For the 2026.6 milestone | [S22] |
| EdgeTX | 2.12.0 | 2026-03-29 | Current series; 3.0 postponed | [S29] |
| ExpressLRS | 4.0.1 | 2026-05-12 | Failsafe/reconnect fixes; all 4.0.0 users should update | [S3] |
| Betaflight | ELRS 3 made default, 4 opt-in | 2026-05-21 | ELRSV4 build flag | [S23] |
| ExpressLRS | 3.6.4 | 2026-06-08 | Latest 3.x | [S4] |
| ExpressLRS | 4.1.0 | 2026-07-17 | Latest release | [S2] |
| Betaflight | 2026.6.1 | 2026-08-02 | First stable release with opt-in SPI ELRS 4 | [S26][S27] |
| Betaflight | 2026.6.2 | 2026-09-16 | Latest stable on 15 Nov 2026 | [S26] |
| Betaflight | 2025.12 back-port merged | 2026-10-04 | Not yet in a release on 15 Nov 2026 | [S24][S26] |
| EdgeTX | 2.11.8 / 2.12.5 | 2026-10-10 / 2026-10-17 | Latest of each series | [S29] |
| ExpressLRS Lua | v1.0.0 / v1.1.0 | 2026-10-26 / 2026-11-01 | Needs EdgeTX ≥ 2.12.1, ELRS ≥ 3.5.4 | [S20][S21] |
| ExpressLRS Configurator | 1.8.5 | 2026-11-14 | Offers new or legacy Lua download | [S21] |
| EdgeTX | 3.0 milestone due | 2026-12-20 (planned) | 7 open items on 15 Nov 2026 | [S30] |

### 4.2 ELRS packet rates: names, OSD numbers and sensitivity

2.4 GHz (the beginner's band):

| Lua name | Modulation | OSD "RF mode" in 3.x | OSD "RF mode" in 4.x | Sensitivity limit | Works on SPI receivers? | Typical use |
|---|---|---|---|---|---|---|
| 50Hz | LoRa | 2 | 21 | −115 dBm | Yes | Maximum range |
| 100Hz Full | LoRa | 4 | 23 | −112 dBm | No | Planes needing 8–16 full channels |
| 150Hz | LoRa | 5 | 24 | −112 dBm | Yes | Long range, behind trees and terrain |
| 250Hz | LoRa | 7 | 27 | −108 dBm | Yes | **Default for scenic flying** |
| 333Hz Full | LoRa | 8 | 28 | −105 dBm | No | Planes |
| 500Hz | LoRa | 9 | 29 | −105 dBm | Yes | Freestyle, whoops |
| D250 / D500 | FLRC (repeated packets) | 10 / 11 | 30 / 31 | −104 dBm | No | Heavy interference |
| F500 / F1000 | FLRC | 12 / 13 | 32 / 33 | −104 dBm | Yes, on Betaflight ≥ 4.5.1 (F1000 not on F411) | Racing |
| DK250 / DK500 / K1000 | FSK (new LR1121 modes in 4.x) | — / 16 / — | 34 / 35 / 36 | −103 dBm (v3 table lists DK500 at −101) | No | Advanced, LR1121 hardware |

900 MHz (for reference): 25 Hz −123 dBm; 50 Hz −120 dBm; 100 Hz −117 dBm; 100 Hz Full −112 dBm; 200 Hz −112 dBm; 200 Hz Full −111 dBm; 250 Hz −111 dBm; D50 −112 dBm. Sources: [S6] (both version tabs), [S9] (SPI column), [S55] (use cases).

### 4.3 Turn-back thresholds per packet rate (2.4 GHz)

| Packet rate | Sensitivity limit | Start heading back (limit + 15 dB) | Turn back now / OSD RSSI alarm (limit + 10 dB) | ELRS team's alarm band (limit + 5 to 10 dB) |
|---|---|---|---|---|
| 500 Hz | −105 dBm | −90 dBm | −95 dBm | −100 to −95 dBm |
| 250 Hz | −108 dBm | −93 dBm | −98 dBm | −103 to −98 dBm |
| 150 Hz | −112 dBm | −97 dBm | −102 dBm | −107 to −102 dBm |
| 50 Hz | −115 dBm | −100 dBm | −105 dBm | −110 to −105 dBm |
| F500 / F1000 | −104 dBm | −89 dBm | −94 dBm | −99 to −94 dBm |

LQ guidance at every rate: sustained below 90% → amber (check RSSI, stop going further); below 70% → red (turn back now); below 50% → failsafe may be seconds away [S54][S7]. Arithmetic: thresholds = limit + margin; limits from [S6]; the +10 dB margin is from [S54] and [S7]; the +15 dB buffer is our synthesis (§3.5).

### 4.4 Radio comparison (specifications and prices on 15 Nov 2026)

| Radio | Form | Gimbals | ELRS band and power range (factory default) | Battery (not included unless stated) | Screen | EdgeTX status | Module bay | List price US$ | India ₹ (retailer, stock) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| RadioMaster Pocket ELRS | Compact | X5 hall, nano | 2.4 GHz, 10–250 mW (50) | 2 × 18650 | 128×64 mono LCD | Current (since 2.10) | Nano | 71.50 | 10,559 incl. GST (Robocraze, 2 left); 9,983 Charcoal (out of stock) | **Default pick A** |
| RadioMaster Boxer ELRS | Compact full-size | V4.0 hall, full-size | 2.4 GHz, 25–1000 mW (50) | 2S LiPo or 2 × 18650 | 128×64 mono LCD | Current (since 2.8.1) | JR | 153.99 | 25,237 incl. GST (Robocraze, in stock) | **Default pick B** |
| RadioMaster Zorro ELRS | Gamepad | X4 hall | 2.4 GHz, 10–250 mW (50) | 2 × 18350 | Mono LCD | Current (since 2.6) | Nano | 119.99 | 15,509 incl. GST (Robocraze, in stock) | **Default pick C** (ageing) |
| RadioMaster GX10 | Gamepad | X4-V2 hall, mini | LR1121, 2.4 GHz or 900 MHz, up to 1 W | 2 × 18650 | 2.8-inch colour touch | Needs ≥ 2.12; not yet listed | Nano | 129.99 (pre-order) | Not found | Watch |
| RadioMaster TX15 | Full-size | V5.0 hall, full-size | LR1121, 2.4 GHz or 900 MHz, 10–1000 mW (100) | 2S LiPo / 2 × 18650 / 21700 | 3.5-inch colour touch | Current (since 2.12) | JR | 153.99 | Not found | Strong alternative |
| RadioMaster TX16S MK3 | Full-size | V6 hall | Dual LR1121, Gemini X (2.4 + 900), up to 1 W | 18650 / 21700 / 2S | 5-inch colour touch | Current (since 2.12) | JR | 199.99 | Not found | Overkill to start |
| RadioMaster TX12 Mark II ELRS | — | Hall | 2.4 GHz, up to 250 mW | — | — | Current (since 2.8) | — | — | 11,999 incl. GST (Probots, out of stock) | Fine if in stock |
| RadioMaster T8L | Compact, no screen | X5 hall, nano | 2.4 GHz, 10–100 mW (100) | 2 × 18650 | None (LEDs) | Not EdgeTX | — | 34.99 | Not found | Simulator/backup only |
| BetaFPV LiteRadio 4 | Gamepad | Potentiometer (standard) | 2.4 GHz "ELRS3", 25–100 mW | Built-in 1S 2000 mAh | None | Not EdgeTX; not an ELRS target | — | 44.99 (Neo 32.99) | Not checked | Avoid as main |
| Jumper T-Lite V2 | Compact | Hall | ELRS + multi-protocol | — | — | Capped at 2.11 | — | — | 8,999 (Kitsguru, out of stock) | Avoid (end of support) |
| FlySky FS-i6 | — | — | AFHDS 2A, 6 channels | — | — | Not EdgeTX | — | — | 5,999 incl. GST with receiver (FlyRobo, in stock) | Avoid for FPV |
| TBS Tango 2 | Compact | — | Crossfire 868/915 MHz | — | — | FreedomTX | — | 159.95 (out of stock) | — | Not for a first radio |
| DJI FPV Remote Controller 3 | Compact | — | DJI O3/O4 link via goggles | — | — | DJI firmware | — | — | — | DJI-only builds |

Sources: [S35]–[S41], [S15], [S16], [S31], [S36], [S44], [S47], [S49], [S50], [S56]–[S60], [S64], [S66]–[S73]. "—" means not verified in this session.

### 4.5 India price snapshot (accessed 15 Nov 2026; volatile)

| Item | Retailer | ₹ price | GST | Stock | US list price → ₹ at 94.24 | India ÷ list | Source |
|---|---|---|---|---|---|---|---|
| RadioMaster Pocket ELRS (Transparent) | Robocraze | 10,559 | Included | In stock ("only 2 left") | 71.50 → 6,738 | 1.57× | [S66][S35] |
| RadioMaster Pocket ELRS (Charcoal) | Robocraze | 9,983 | Included | Out of stock | 71.50 → 6,738 | 1.48× | [S66] |
| RadioMaster Zorro ELRS | Robocraze | 15,509 | Included | In stock | 119.99 → 11,308 | 1.37× | [S67][S38] |
| RadioMaster Boxer ELRS | Robocraze | 25,237 | Included | In stock | 153.99 → 14,512 | 1.74× | [S68][S37] |
| RadioMaster TX12 Mark II ELRS | Probots | 11,999 (10,168.64 + 1,830.36 GST, i.e. 18%) | Included | Out of stock | — | — | [S71] |
| Jumper T14 915 MHz ELRS | Probots | 11,499 (9,744.92 + 1,754.08 GST) | Included | Out of stock | — | — | [S72] |
| Jumper T-Lite V2 (ELRS + multi-protocol) | Kitsguru | 8,999 | — | Out of stock | — | — | [S73] |
| FlySky FS-i6 + receiver | FlyRobo | 5,999 | Included | In stock | — | — | [S70] |
| FlySky FS-i6 + FS-iA6B receiver | Robocraze | 5,694 | Included | Out of stock | — | — | [S69] |
| 18650 cell "3500 mAh" (single) | Probots | 319 | — | Listed | — | — | [S72] |

The "India ÷ list" ratio compares an Indian retail price including GST with a US store price that excludes shipping and taxes. It shows the size of the gap, not a landed-cost calculation (that belongs to india-prices-taxes-landed-cost). Robu.in could not be checked (its bot-check page blocks automated access) and Amazon.in was not checked.

### 4.6 Control-link comparison (Nov 2026)

| Link | Band(s) | Max update rate | Openness | Receiver price | Radios | Status for a 2026 beginner |
|---|---|---|---|---|---|---|
| ExpressLRS | 2.4 GHz; 868/915/866 MHz; dual-band | 1000 Hz on 2.4 GHz (more modes on LR1121 in 4.x) | Open-source, many makers | US$9.99–11.99 (RadioMaster XR2/XR1) | Most EdgeTX radios | **Default** |
| TBS Crossfire | 868/915 MHz | 150 Hz | Proprietary (TBS) | US$29.95–49.95 | TBS (FreedomTX), modules | Still sold; costly |
| TBS Tracer | 2.4 GHz | Not verified | Proprietary | US$29.95 | Modules | Niche |
| FrSky ACCST/ACCESS/TW/TD | 2.4 GHz (TD: 2.4 + 900) | Not verified | Proprietary | Not checked | ETHOS radios | Legacy for FPV; ACCST range about 1–1.5 km |
| FlySky AFHDS 2A | 2.4 GHz | Not verified | Proprietary | Not checked | FS-i6 family | Avoid for FPV |
| DJI (O3/O4 + Remote Controller 3) | DJI video link | Not verified | Closed | Air unit acts as receiver | DJI RC3 | DJI builds only; no telemetry over SBUS |

Sources: [S8][S42][S47][S48][S49][S50][S53][S63][S64].

### 4.7 EdgeTX support status of common radios (15 Nov 2026)

| Status | Radios | Source |
|---|---|---|
| Current (2.12 series) | RadioMaster Pocket, Boxer, Zorro, TX12 Mark II, MT12, GX12, GX15, TX15, TX16S/MAX/MkII, TX16S MK3; Jumper T14, T15, T15 Pro, T15-H7, T18-H7, T20, T20 V2, T-Pro v2, T-Pro S, T12 Max, Bumblebee, T22; HelloRadioSky V12, V14, V15, V16; FlySky PA01, PL18U, EL18, NV14; iFlight Commando 8/14 | [S31] |
| Capped at 2.11 (STM32F2) | Jumper T-Lite / T-Lite V2, T-Pro (v1), T12/T12 Plus/T12 Pro Hall; RadioMaster TX12 (Mk1), T8 Pro; BetaFPV LiteRadio 3 Pro; FrSky QX7/QX7S, X9 Lite/S, X9D/X9D+/SE, X-Lite family | [S31][S29] |
| Not EdgeTX | RadioMaster T8L, AX12; BetaFPV LiteRadio 2 SE/3/4; TBS Tango 2/Mambo (FreedomTX); FrSky ETHOS radios; FlySky FS-i6; DJI controllers | [S36][S44][S53][S48][S49][S50] |
| Pending | RadioMaster GX10 (ships with EdgeTX ≥ 2.12; not yet on the list) | [S40][S31] |

## 5. India-specific notes

- **Availability (15 Nov 2026; re-checked 27 Nov: Pocket Transparent sold out at ₹10,603, Boxer ₹24,482 with 7 left, Zorro ₹15,684 with 12 left).** The three default picks were in stock at one Indian online retailer (Robocraze): Pocket ₹10,559 (only two left), Zorro ₹15,509, Boxer ₹25,237, all including GST [S66][S67][S68]. Other listings checked were out of stock: a TX12 Mark II and a 915 MHz Jumper T14 at Probots, and a T-Lite V2 at Kitsguru [S71][S72][S73]. The TX15, T8L and GX10 were not found at the Indian retailers checked. Stock is thin, so expect to compare several shops or import.
- **The Indian premium.** Indian prices, including GST and import costs, ran 1.37–1.74 times RadioMaster's US list prices at ₹94.24 per US$ [S74]. Examples: Pocket 10,559 ÷ (71.50 × 94.24) = 1.57; Boxer 25,237 ÷ (153.99 × 94.24) = 1.74. Whether importing is cheaper, and whether it is lawful for radio transmitters (equipment-approval rules), belong to india-prices-taxes-landed-cost, india-import-customs and india-wireless-wpc.
- **GST.** One retailer's price breakdown shows 18% GST on a radio: ₹10,168.64 + ₹1,830.36 = ₹11,999 [S71]. UNCERTAIN: we did not confirm the official GST rate for radio transmitters after the 2025 GST changes; treat 18% as one retailer's figure. Tax rules belong to india-prices-taxes-landed-cost.
- **Old listings and old firmware.** End-of-support radios stay listed: the T-Lite V2 listing dates from January 2024 [S73]. Even in-stock radios may carry old firmware; Oscar Liang's 2023 Pocket review unit came with EdgeTX 2.8-era firmware and ELRS 3.0.1 [S56]. Before binding anything, check the radio's ELRS version against your receivers (§3.3).
- **Warranty.** At least one Indian electronics retailer offers only 7 days' cover against confirmed manufacturing defects [S71]. Read the terms before buying (see india-buying-new-safely).
- **Grey imports and language.** An imported Jumper T15 Pro review unit had Chinese-only factory firmware; the fix was flashing EdgeTX with EdgeTX Buddy [S61][S34].
- **Sub-GHz and IN_866.** ELRS's IN866 domain covers 865.375–866.950 MHz with 4 hop channels [S12][S11]. 915 MHz radios appear on Indian shelves [S72]. Upgrading to ELRS 4 erases regulatory-domain overrides, so check the domain after any upgrade [S1]. Whether IN866, 2.4 GHz at a given power, or FCC versus EU-LBT firmware is lawful in India is answered by india-wireless-wpc. Technically, the TX and RX domains must match [S8], and RadioMaster's LBT firmware caps output at 100 mW [S35][S37].
- **Heat.** High-power modules need cooling. The Boxer's 1 W module has a fan and heatsink [S37][S60], and RadioMaster advertises the TX15's cooling "on the hottest days" [S39]. BetaFPV warns that its LiteRadio 3 Pro risks packet loss at high temperatures when set to 500 mW [S46]. In an Indian summer, keep power at 100–250 mW (it is enough) and keep the radio out of direct sun between flights. Battery temperature behaviour belongs to batteries-energy-flight-time and flying-environment-india.
- **18650 cells.** Most picks need two cells that are not included [S35][S37]. Indian shops sell 18650s cheaply (a "3500 mAh" cell at ₹319 [S72]), but capacity claims and quality vary. Oscar Liang names Molicel M35A and Sanyo NCR18650GA as tested choices [S57]. Cell safety and counterfeits belong to charging-and-lipo-safety-india.
- **The trap in rupees.** Buying an FS-i6 first (₹5,999 [S70]) and a Pocket later (₹10,559 [S66]) costs ₹16,558. That is 57% more than buying the Pocket on day one, and the FS-i6 cannot fly ELRS quads.

## 6. Misconceptions & beginner pitfalls

1. **Myth: "The cheapest radio is fine because I will upgrade later."** Reality: the radio outlives every quad, and Oscar Liang advises investing a bit more because a good transmitter lasts [S53]. The trap is not low price but the wrong protocol or firmware. A ₹5,999 FS-i6 cannot fly ELRS quads, so "upgrade later" means paying twice (₹16,558 against ₹10,559; §5) [S70][S66]. Oscar Liang says the LiteRadio 4 is "NOT a radio you can grow with" and that the Pocket costs only about US$15 more [S58]; he calls replacing gear within two months the biggest beginner mistake [S65]. Nuance: a cheap radio that *is* mainline ELRS, such as the T8L at US$34.99, is a fine simulator and backup radio [S36][S57].
2. **Myth: "ELRS is ELRS, so any ELRS radio binds to any ELRS receiver."** Reality: only on the same band, the same *major version*, the same regulatory domain and the same binding phrase [S8]. 4.x and 3.x never connect [S1]. An SPI whoop speaks whatever its Betaflight build speaks [S9][S27].
3. **Myth: "Always update to the newest ELRS."** Reality: update deliberately and update everything together. If it works, there is no urgent need [S51]. If you are on 4.0.0, do update to at least 4.0.1 because of its failsafe fixes [S3].
4. **Myth: "Flashing Betaflight 2026.6 makes my SPI whoop ELRS 4."** Reality: only with the ELRSV4 build flag; the default stays ELRS 3 [S27][S25].
5. **Myth: "'Telemetry lost' means I've failsafed."** Reality: it means downlink packets were missed. RXLOSS in the OSD is the real warning [S2][S28].
6. **Myth: "LQ 100% means plenty of range left."** Reality: LQ falls off a cliff near the limit; RSSI dBm is the early warning [S6][S54].
7. **Myth: "More transmitter power gives proportionally more range."** Reality: four times the power gives about twice the free-space range [S54]. Higher power costs heat and battery, and 100–250 mW is enough with ELRS [S53][S55]. (rf-antennas-fundamentals owns the full myth.)
8. **Myth: "Gemini or dual-band means more range."** Reality: Gemini improves reliability, not range. Gem-X adds a 900 MHz path but is the most expensive option and is overkill for beginners [S62][S53].
9. **Myth: "900 MHz is the beginner's long-range choice."** Reality: the ELRS team recommends 2.4 GHz to new users [S10].
10. **Myth: "My binding phrase protects my drone from being hijacked."** Reality: the binding phrase only avoids collisions; ELRS is unencrypted by design [S8][S18].
11. **Myth: "A DJI controller can fly any FPV quad."** Reality: only quads with DJI O3/O4 air units, through DJI Goggles 3 or N3 [S50][S64].
12. **Myth: "A 1 W radio is better for a beginner."** Reality: power is rarely the limit within sight. EU-LBT versions are capped at 100 mW [S35], and Indian legal limits are for india-wireless-wpc. Gimbals, EdgeTX support and version management matter more [S53].
13. **Pitfall: second-hand bargains.** R9M, Happymodel PP and Ghost hardware cannot run ELRS 4 [S1]. Radios capped at EdgeTX 2.11 miss the new ELRS Lua tools [S20][S31].
14. **Pitfall: arming switch.** By default ELRS expects arming on AUX1 (CH5, 2-position). The 4.0 alternative needs EdgeTX 2.11+ and deliberate setup [S7][S1].

## 7. Uncertainty, disagreements, fast-changing items

- **Threshold numbers differ between experts.** LQ alarm values range from 60% (ELRS docs) to 70% OSD and 50/20 EdgeTX alarms (Oscar Liang), against EdgeTX's generic 45/42 [S7][S54][S32]. RSSI margins range from 5–10 dB (ELRS) to 10 dB (Oscar Liang) [S6][S54]. Our +15 dB "start back" buffer and 70/50 EdgeTX alarm suggestion are a synthesis for reviewers to challenge.
- **Dynamic power behaviour changed in 4.x.** The detailed public page describes the 3.x thresholds (last updated March 2024) [S13]; 4.0 and 4.1 changed the algorithm [S1][S2].
- **ELRS 4 adoption is uneven.** New radios ship with 3.6.x or 4.x (GX10: 3.6.3) [S40]. BetaFPV documents the LiteRadio 4 as "ELRS3" [S44]. Whether BetaFPV will give it ELRS 4 is unknown. A user's claim that "new drones… come with ELRS v4" is unverified [S24].
- **SPI receivers' future.** Their ELRS 4 support exists but is opt-in. The 2025.12 back-port is merged but not released, a 4.5 back-port is unlikely, and the code's author says they will not touch it again [S22][S24][S26]. Future Betaflight changes could alter this.
- **EdgeTX 3.0** is postponed; the 20 Dec 2026 milestone date may slip [S29][S30]. RadioMaster product pages still cite a 3.0 requirement for H7 radios that EdgeTX supports from 2.12 [S39][S41][S31].
- **Prices and stock** are a single-day snapshot, largely from one retailer. The listings show large gaps between "compare-at" and selling prices (₹13,499–13,899 versus ₹9,983–10,559 for the Pocket), so treat advertised discounts with caution [S66]. RadioMaster's own US prices rose in 2026 (Pocket US$65 → US$71.50; TX15 US$139 → US$153.99) [S53][S35][S39].
- **GX10** is on pre-order; its India launch and price are unknown [S40][S59].
- **Crossfire versus ELRS in RF-crowded places** (concerts, events): community anecdotes favour Crossfire's robustness; this is not evidence [S63].
- **Legality** (2.4 GHz power, IN866, LBT versus FCC firmware, equipment approval of imported radios) was not researched here; india-wireless-wpc owns it.

## 8. Teaching hooks

- **Analogy: the conversation.** RSSI is how loud your friend is; LQ is how many words you catch. Shouting does not help if a generator drowns you out (noise), and the conversation stops the moment you cannot hear at all (the cliff) [S6].
- **Analogy: fuel gauge versus warning light.** RSSI is the fuel gauge, falling steadily; LQ is the warning light that comes on late.
- **Analogy: two languages.** ELRS 3 and ELRS 4 are different languages. Your radio must speak the language of every receiver, and an SPI whoop speaks whatever Betaflight taught it.
- **Widget 1, "Turn-back trainer".** Inputs: packet rate (sets the limit S from §4.2), current RSSI R (dBm), current LQ (%). Margin M = R − S. Zone: red if M ≤ 10 or LQ < 70; otherwise amber if M ≤ 15 or LQ < 90; otherwise green. Show "distance headroom to the alarm" = 10^((M − 10)/20). Example: 250 Hz, R = −88 dBm, so M = 20 dB and headroom ≈ 3.2× in free space. Add a "tree-line" button that subtracts an illustrative 10–20 dB (to be checked against rf-antennas-fundamentals) to show the cliff.
- **Widget 2, "Will my radio talk to my quad?" (mini version).** Inputs: band (2.4/900), radio ELRS major version (3/4), receiver type (UART/SPI), receiver ELRS version or Betaflight version plus ELRSV4 flag, domain (FCC/LBT/IN866). Output: works / does not work / what to change. The full matrix belongs to ecosystem-compatibility-lock-in.
- **Widget 3, "Radio chooser".** Inputs: budget, hand size and portability, future plans (whoops only, digital cinematic, planes), wants a colour screen. Output: Pick A/B/C with ₹ price and caveats, plus trap warnings (non-EdgeTX, capped at 2.11, legacy protocol).
- **Diagram: the control and failsafe chain.** Sticks → EdgeTX → ELRS TX (80 hop channels on 2.4 GHz) → RX → CRSF → Betaflight. On loss: RX stops sending → Betaflight waits 100 ms → RXLOSS → holds 300 ms → Stage 1 (1.5 s) → Stage 2 (drop, land or rescue) [S28].
- **Demo: range doubling with 6 dB.** A slider for packet rate and power shows the range multiplier 10^(ΔdB/20); 250 → 150 Hz is the same gain as 100 → 250 mW (+4 dB ≈ 1.58×) [S54][S6].
- **Gear analogy for packet rates.** 500 Hz is a sports gear (quick, short reach); 150 Hz is a climbing gear (slower, pulls through trees and over ridges).
- **Timeline graphic.** ELRS 3.6 → 4.0 → 4.1 alongside Betaflight 2026.6.1 and EdgeTX 2.12 / 3.0 (§4.1).

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Signal Health — ExpressLRS | https://www.expresslrs.org/info/signal-health/ | docs | 2025-12-12 | intermediate | EXCELLENT | LQ vs RSSI analogy, sensitivity limits, v3 and v4 RF-mode tables | Terse; no India angle |
| R2 | LQ, RSSI and SNR: RC Link Signal Indicators Explained — Oscar Liang | https://oscarliang.com/lq-rssi/ | article | 2026-05-30 | beginner–intermediate | EXCELLENT | Practical turn-back thresholds, a real range test, alarm settings | Simplified table lists 50 Hz at −117 dBm (2.4 GHz is −115); affiliate links |
| R3 | Choosing the Best Radio Transmitter for Your FPV Drone — Oscar Liang | https://oscarliang.com/radio-transmitter/ | article | 2026-08-10 | beginner | EXCELLENT | What matters in a radio; current picks | US prices and shops; no India; affiliate links |
| R4 | ExpressLRS 4.0.0 release notes — ExpressLRS team | https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.0.0 | docs | 2026-02-06 | deep | EXCELLENT | Authoritative compatibility and feature list | Jargon-heavy |
| R5 | ExpressLRS 4.0 Released: New Features, Compatibility Changes — Oscar Liang | https://oscarliang.com/expresslrs-4/ | article | 2026-02-11 | beginner | GOOD | Plain-English summary of 4.0 | SPI section superseded (Betaflight 2026.6.1 + ELRSV4) |
| R6 | Betaflight 2026.6 Release Notes (ExpressLRS 4.0 SPI Support) — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 (section revised 2026-06-30) | deep | GOOD | The only clear statement of the ELRSV4 opt-in | Developer-oriented; long |
| R7 | Before First Flight — ExpressLRS | https://www.expresslrs.org/quick-start/pre-1stflight/ | docs | 2026-04-04 | intermediate | GOOD | OSD alarms, bench test, telemetry | Does not mention 4.0's optional arming |
| R8 | Hardware Selection — ExpressLRS | https://www.expresslrs.org/hardware/hardware-selection/ | docs | 2025-12-17 | beginner–intermediate | GOOD | 2.4 vs 900 MHz advice; receiver types | Receiver-focused |
| R9 | A Complete Guide to Flashing and Setting Up ExpressLRS 4 — Oscar Liang | https://oscarliang.com/setup-expresslrs-2-4ghz/ | article | 2026-05-11 | intermediate | GOOD | Settings explained (packet rate, telemetry ratio, power, Gemini) | Very long; set-up steps belong to first-day-setup |
| R10 | Check Supported Radios — EdgeTX | https://edgetx.org/supportedradios/ | docs | live (v2.12.5 era) | all | EXCELLENT | Check before buying any radio | Reference list, not a guide |
| R11 | EdgeTX v2.12.0 release notes — EdgeTX | https://github.com/EdgeTX/edgetx/releases/tag/v2.12.0 | docs | 2026-03-29 | deep | GOOD | 3.0 postponement; STM32F2 end of support; new radios | Not beginner-oriented |
| R12 | The Best Beginner FPV Drone Bundles — Oscar Liang | https://oscarliang.com/beginner-fpv-drone-bundles/ | article | 2026-02-13 | beginner | GOOD | The RTF/bundle trap; budget radio advice | US budgets and stores |
| R13 | Review: Radiomaster Pocket — Oscar Liang | https://oscarliang.com/radiomaster-pocket/ | article | 2023-08-02 | beginner | OUTDATED (prices and firmware) | Ergonomics, battery-life measurements | 2023 price and firmware (EdgeTX 2.8, ELRS 3.0.1) |
| R14 | Review: Radiomaster T8L — Oscar Liang | https://oscarliang.com/radiomaster-t8l/ | article | 2025-12-02 | beginner | GOOD | Honest look at the cheapest ELRS radio | Product is not sold by the Indian retailers checked |
| R15 | Review: RadioMaster GX10 — Oscar Liang | https://oscarliang.com/radiomaster-gx10/ | article | 2026-11-10 | beginner | GOOD | Newest compact radio; Zorro comparison | Pre-order product |
| R16 | ExpressLRS vs Crossfire — Oscar Liang | https://oscarliang.com/expresslrs/ | article | rev. 2023-04 | beginner | OUTDATED | Concept-level comparison only | Pre-4.0 hardware details (STM32, 200 Hz 900 MHz cap) |
| R17 | What's ExpressLRS Gemini (or Gemini-X) — Oscar Liang | https://oscarliang.com/expresslrs-gemini/ | article | 2023-09-03 | intermediate | GOOD (concepts) | Why Gemini is not about range | Manual antenna modes now automatic in 4.0 |
| R18 | Failsafe — Betaflight | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | undated | deep | GOOD | Exactly how link loss is detected | Quad-side behaviour belongs to gps-failsafe-recovery |
| R19 | How to Setup DJI Remote Controller 3 and O4 Air Unit — Oscar Liang | https://oscarliang.com/setup-dji-rc3-o4-betaflight/ | article | 2025-03-24 | intermediate | GOOD | Pros and cons of DJI RC3 versus ELRS | DJI-only audience |
| R20 | On Link Security and Vulnerability Reports — ExpressLRS | https://www.expresslrs.org/blog/2026/10/29/on-link-security-and-vulnerability-reports/ | article | 2026-10-29 | intermediate | GOOD | Why ELRS is unencrypted, and the real risks | Informal tone; not essential for beginners |

**Is existing material good enough?** For the *mechanics* of ExpressLRS (LQ versus RSSI, sensitivity limits, packet rates, settings) the official ELRS documentation and Oscar Liang's 2026 articles are excellent and current, so we should **link** to them (R1, R2, R3, R4). Nothing ties together the November 2026 version situation for a beginner: ELRS 3.6.x versus 4.x, SPI whoops, Betaflight's ELRSV4 opt-in, the new Lua requirements and EdgeTX 2.12 versus 3.0. The best-known explainers are partly superseded (R5, R13, R16). No source is India-aware: there are no ₹ prices, Indian availability, IN866 notes, Indian-heat advice or Indian-retail traps, and turn-back thresholds are scattered and inconsistent. We must **build**: (1) an India radio-buying guide with dated picks; (2) a version-compatibility explainer with the "two languages" decision rules; (3) a one-card turn-back rule plus widget; (4) a bundled-radio-trap explainer. Video material was not assessed in this session (see §10). Link-or-build verdict: **both**.

## 10. Open questions

1. Which ELRS major version (3.6.x or 4.x) BNF whoops and radios currently in Indian stock ship with, model by model, was not verified (relevant to beginner-products-2026 and ecosystem-compatibility-lock-in).
2. Indian prices and availability at Robu.in (blocked by a bot-check page) and Amazon.in (not checked) are unknown; the Pocket's ₹ price rests on one retailer.
3. Whether the TX15, T8L or GX10 are sold by any Indian retailer, and at what ₹ price, is unknown.
4. Whether BetaFPV will offer ELRS 4 firmware for the LiteRadio 4 is unknown.
5. When (or whether) a Betaflight 2025.12.x release will include the merged ELRS 4 SPI back-port is unknown.
6. The actual EdgeTX 3.0 release date is unknown (milestone 20 Dec 2026).
7. Legality in India of 2.4 GHz power levels, the IN866 domain, FCC versus EU-LBT firmware, and equipment approval for imported radios was not researched (owned by india-wireless-wpc and india-import-customs).
8. The factory default *packet rate* of new ELRS 4.x modules was not verified (default *power* levels were, from ELRS hardware files).
9. The FlySky FS-i6's gimbal type and the TX12 Mark II's battery and bay details were not verified in this session.
10. Video tutorials (for example Joshua Bardwell's ELRS and radio videos) were not assessed: the shared web-search budget was exhausted during this session, so only directly known first-party URLs and sitemaps could be opened.
11. No Indian-climate field data on transmitter-module overheating were found; only a manufacturer caution (BetaFPV, at 500 mW) exists.

## 11. Sources

[S1] ExpressLRS 4.0.0 release notes — ExpressLRS team (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.0.0
     Published/updated: 2026-02-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Not compatible with 3.x/2.x/1.x; STM32 support removed (R9M, PP, Ghost); optional arming method needs EdgeTX 2.11.0+; statistical dynamic power; filesystem change wipes WebUI options incl. regulatory-domain overrides; elrs.lua; more robust syncing; PWM failsafe range 476–2523 µs.

[S2] ExpressLRS 4.1.0 release notes — ExpressLRS team (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.1.0
     Published/updated: 2026-07-17 · Accessed: 2026-11-15 · Tier: A
     Supports: "Compatible with all hardware running any ExpressLRS 4.x version"; dynamic power lowers more readily; bind phrase from handset; grace period cuts "Telemetry Lost" call-outs that new users mistake for failsafe; LR2021 groundwork.

[S3] ExpressLRS 4.0.1 release notes — ExpressLRS team (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.0.1
     Published/updated: 2026-05-12 · Accessed: 2026-11-15 · Tier: A
     Supports: Fixes SX1280 random failsafes and reconnection failures, "no-pulse failsafe" on ESP32-C3, missing sub-GHz domain option, TX16S/Zorro overpower; all 4.0.0 users should update.

[S4] ExpressLRS 3.6.3 and 3.6.4 release notes — ExpressLRS team (GitHub) — https://github.com/ExpressLRS/ExpressLRS/releases/tag/3.6.3 and https://github.com/ExpressLRS/ExpressLRS/releases/tag/3.6.4
     Published/updated: 2026-01-21 and 2026-06-08 · Accessed: 2026-11-15 · Tier: A
     Supports: 3.x patch releases compatible with earlier 3.x; back-ports incl. fix for "SPI receivers constant connect/disconnect cycles due to VTX Admin"; 3.6.4 servo-jitter and PDET power fixes.

[S5] ExpressLRS releases list — ExpressLRS team (GitHub; read via the GitHub releases API) — https://github.com/ExpressLRS/ExpressLRS/releases
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Release dates: 3.6.0 2025-09-05; 3.6.2 2025-11-18; 4.0.0-RC1 2025-12-07; 4.0.0 2026-02-06; 4.1.0 2026-07-17; no release after 4.1.0 as of access.

[S6] Signal Health — ExpressLRS documentation — https://www.expresslrs.org/info/signal-health/
     Published/updated: 2025-12-12 · Accessed: 2026-11-15 · Tier: A
     Supports: RSSI/LQI definitions and conversation analogy; LQ can "drop off a cliff"; limits from −105 dBm (500 Hz 2.4 GHz) to −123 dBm (25 Hz 915 MHz); warning 5–10 dB above the limit; RF-mode tables for 3.x and 4.x.

[S7] Before First Flight — ExpressLRS documentation — https://www.expresslrs.org/quick-start/pre-1stflight/
     Published/updated: 2026-04-04 · Accessed: 2026-11-15 · Tier: A
     Supports: AUX1 as arm switch (~2000 µs armed); RSSI dBm alarm 5–10 above sensitivity (250 Hz −108 → −103 to −98); "60 is a good value to start with" for the LQ alarm; bench test; Betaflight Lua needs telemetry.

[S8] FAQ — ExpressLRS documentation — https://www.expresslrs.org/faq/
     Published/updated: 2026-07-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Semtech SX12xx/LR1121; up to 1000 Hz; any RX/TX on same band, same major version, same binding phrase and options (e.g. regulatory domain) work together; binding phrase is "not used for security"; RQly/1RSS/TQly definitions; OpenTX unmaintained, EdgeTX recommended.

[S9] SPI Receivers — ExpressLRS documentation — https://www.expresslrs.org/hardware/spi-receivers/
     Published/updated: 2026-10-03 · Accessed: 2026-11-15 · Tier: A
     Supports: SPI receivers updated via Betaflight, not the Configurator; targets usually end in SX1280; only 50/150/250/500 Hz; F500/F1000 from Betaflight 4.5.1 (F1000 not recommended on F411); no D or Full-res modes.

[S10] Hardware Selection — ExpressLRS documentation — https://www.expresslrs.org/hardware/hardware-selection/
     Published/updated: 2025-12-17 · Accessed: 2026-11-15 · Tier: A
     Supports: For new users, 2.4 GHz unless flying hundreds of km or in high noise; 5 km at 250 Hz/100 mW LOS on ceramic antenna; 900 MHz slightly better penetration; check the Configurator for supported hardware.

[S11] Firmware Options — ExpressLRS documentation — https://www.expresslrs.org/quick-start/firmware-options/
     Published/updated: 2024-01-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Regulatory domain options include Regulatory_Domain_IN_866, FCC_915, EU_868, AU_915, ISM_2400, EU_CE_2400 (LBT); options must match on TX and RX.

[S12] FHSS.cpp at tag 4.1.0 — ExpressLRS source code (GitHub) — https://github.com/ExpressLRS/ExpressLRS/blob/4.1.0/src/lib/FHSS/FHSS.cpp
     Published/updated: 2026-07-17 (tag) · Accessed: 2026-11-15 · Tier: A
     Supports: IN866 865.375–866.950 MHz, 4 channels; FCC915 903.5–926.9 MHz, 40; EU868 863.275–869.575 MHz, 13; 2.4 GHz 2400.4–2479.4 MHz, 80 channels (ISM2G4 or CE_LBT).

[S13] Dynamic Transmit Power — ExpressLRS documentation — https://www.expresslrs.org/software/dynamic-transmit-power/
     Published/updated: 2024-03-31 · Accessed: 2026-11-15 · Tier: A
     Supports: Starts at minimum power; lowers only at LQ ≥ 95%; jumps to max below 50% LQ or on sudden drop; raises a step below 85%; EdgeTX logical switch/special function to announce TPWR. (Describes pre-4.0 thresholds.)

[S14] PWM Receivers — ExpressLRS documentation — https://www.expresslrs.org/hardware/pwm-receivers/
     Published/updated: 2024-09-09 · Accessed: 2026-11-15 · Tier: A
     Supports: Failsafe entered at LQ 0 or 1 s without valid channels packet; default failsafe 1500 µs, output 3 988 µs; no pulses until a transmitter connects.

[S15] ExpressLRS targets repository (targets.json and TX layout files) — ExpressLRS team (GitHub) — https://github.com/ExpressLRS/targets
     Published/updated: live (master) · Accessed: 2026-11-15 · Tier: A
     Supports: Official TX targets incl. RadioMaster Pocket, Zorro, Boxer, T8L, TX12 MkII, TX15, TX16S MK3, GX12, GX15, AX12; Jumper T-Lite, T14, T15, T20; HelloRadio V12–V16; FlySky PA01; BetaFPV only LiteRadio 3 Pro. Power indices: Pocket/Zorro max 4 (250 mW), default 2 (50 mW); Boxer max 6 (1 W), default 2; T8L max 3 (100 mW), default 3; TX15 max 6, default 3.

[S16] POWERMGNT.h at tag 4.1.0 — ExpressLRS source code (GitHub) — https://github.com/ExpressLRS/ExpressLRS/blob/4.1.0/src/lib/POWERMGNT/POWERMGNT.h
     Published/updated: 2026-07-17 (tag) · Accessed: 2026-11-15 · Tier: A
     Supports: Power index enum: 0 = 10 mW, 1 = 25, 2 = 50, 3 = 100, 4 = 250, 5 = 500, 6 = 1000, 7 = 2000 mW.

[S17] Model Match — ExpressLRS documentation — https://www.expresslrs.org/software/model-config-match/
     Published/updated: 2025-08-07 · Accessed: 2026-11-15 · Tier: A
     Supports: Model Match prevents a full connection if the receiver number set in EdgeTX does not match the receiver's Model Match number.

[S18] On Link Security and Vulnerability Reports — ExpressLRS blog (MUSTARDTIGER, maintainer) — https://www.expresslrs.org/blog/2026/10/29/on-link-security-and-vulnerability-reports/
     Published/updated: 2026-10-29 · Accessed: 2026-11-15 · Tier: A
     Supports: ELRS is unencrypted by deliberate design; packets are 8 bytes over the air; authentication/encryption would cost range and reliability; risks are telemetry disclosure and forged inputs.

[S19] Meet the New ExpressLRS Lua Scripts — ExpressLRS blog (Julius Jurgelėnas) — https://www.expresslrs.org/blog/2026/11/08/meet-the-new-expresslrs-lua-scripts/
     Published/updated: 2026-11-08 · Accessed: 2026-11-15 · Tier: A
     Supports: New Lua suite (configuration tool, VTX Admin, telemetry widget, Bind Phrase Manager) needs EdgeTX 2.12.1+ or 3.0+ and ELRS 3.5.4+; legacy zip for older EdgeTX/OpenTX/low-RAM radios; Bind Phrase Manager needs ELRS 4.1+.

[S20] ExpressLRS/Lua releases v1.0.0 and v1.1.0 — ExpressLRS team (GitHub) — https://github.com/ExpressLRS/Lua/releases
     Published/updated: 2026-10-26 and 2026-11-01 · Accessed: 2026-11-15 · Tier: A
     Supports: Download table: "EdgeTX 2.12.1+ or 3.0+" → new zip; older EdgeTX/OpenTX/low-RAM → legacy zip; scripts require ExpressLRS 3.5.4+.

[S21] ExpressLRS Configurator v1.8.5 release notes — ExpressLRS team (GitHub) — https://github.com/ExpressLRS/ExpressLRS-Configurator/releases/tag/v1.8.5
     Published/updated: 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: Lua download dialog: new ExpressLRS Lua (EdgeTX 2.12.1+, ELRS 3.5.4+) or legacy script for EdgeTX 2.11 or older and OpenTX.

[S22] Pull request #14932 "SPI ExpressLRS 4.0 support" — Betaflight (GitHub) — https://github.com/betaflight/betaflight/pull/14932
     Published/updated: merged 2026-02-27 (milestone 2026.6) · Accessed: 2026-11-15 · Tier: A
     Supports: Updates Betaflight's SPI ELRS to OTA v4; the author headed it "This ends ExpressLRS SPI support", said they will not touch the code again, and recalls official 2022 advice not to buy SPI devices.

[S23] Pull request #15232 "make ELRS V3 default, require USE_ELRSV4 for V4" — Betaflight (GitHub) — https://github.com/betaflight/betaflight/pull/15232
     Published/updated: merged 2026-05-21 (milestone 2026.6) · Accessed: 2026-11-15 · Tier: A
     Supports: V3 is the default with no flag; V4 behaviour requires the ELRSV4 build flag.

[S24] Pull request #15769 (2025.12 back-port of SPI ELRS 4) and issue #15622 — Betaflight (GitHub) — https://github.com/betaflight/betaflight/pull/15769
     Published/updated: merged 2026-10-04; issue opened 2026-08-24 · Accessed: 2026-11-15 · Tier: A (PR); issue body is a user's claim (Tier C)
     Supports: Back-port merged to 2025.12-maintenance; "Default builds are unchanged… V4 is opt-in"; contributor judged a 4.5 back-port not simple (https://github.com/betaflight/betaflight/issues/15622).

[S25] Issue #15370 "ELRS 4.0 SPI binding broken on CRAZYBEEF4SX1280" — Betaflight (GitHub) — https://github.com/betaflight/betaflight/issues/15370
     Published/updated: 2026-06-27 to 2026-06-28 · Accessed: 2026-11-15 · Tier: A (maintainer reply)
     Supports: Maintainer: to use ELRS SPI version 4 "you need to add the ELRSV4 custom define when flashing – otherwise code will default to version 3"; user confirmed it worked.

[S26] Betaflight releases list — Betaflight (GitHub; read via the GitHub releases API) — https://github.com/betaflight/betaflight/releases
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: 2026.6.1 published 2026-08-02 (lists SPI ExpressLRS 4.0 support and the V3-default change); 2026.6.2 on 2026-09-16; latest 2025.12 release is 2025.12.5 (2026-06-28).

[S27] Betaflight 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 (ELRS SPI section revised 2026-06-30) · Accessed: 2026-11-15 · Tier: A
     Supports: ELRS V3 is the default when flashing new firmware and is not compatible with V4 transmitters; V4 is enabled by setting ELRSV4 in the firmware flasher's build flags.

[S28] Failsafe — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Receiver must send no data on signal loss; >100 ms without data → RXLOSS; values held 300 ms; Stage 1 guard (1.5 s default in 4.5); Stage 2 default drop, or landing / GPS Rescue.

[S29] EdgeTX v2.12.0 release notes and release list — EdgeTX (GitHub) — https://github.com/EdgeTX/edgetx/releases/tag/v2.12.0
     Published/updated: 2026-03-29 (list read 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: 3.0 "postponed as the new UI being worked on is not ready yet"; 2.11 last series for STM32F2 radios, kept for bug fixes; H7 radios (TX15, TX16S MK3, T15 Pro) update via UF2; Companion can install ELRS Lua; 2.12.5 2026-10-17; 2.11.8 2026-10-10.

[S30] EdgeTX milestones — EdgeTX (GitHub API) — https://github.com/EdgeTX/edgetx/milestones
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Milestone "3.0" open, due 2026-12-20, 7 open and 266 closed items.

[S31] Check Supported Radios — EdgeTX — https://edgetx.org/supportedradios/
     Published/updated: live (site banner: v2.12.5 released) · Accessed: 2026-11-15 · Tier: A
     Supports: Supported radios with "since" versions; "v2.11 is the last version to support this radio" for T-Lite/V2, T-Pro, T12, TX12 (Mk1), T8 Pro, LiteRadio 3 Pro, several FrSky; FrSky community-supported; makers may ship pre-merge builds.

[S32] Telemetry (v2.12 manual, monochrome radios) — EdgeTX — https://manual.edgetx.org/bw-radios/model-select/telemetry
     Published/updated: v2.12 manual · Accessed: 2026-11-15 · Tier: A
     Supports: RX alarm label changes with protocol (Rx-Stats, RSSI, Rqly, Sgnl); "Low alarm" recommended 45, "Critical alarm" 42; voice prompts "RF signal low/critical".

[S33] Model Select and SD Card (v2.12 manual, monochrome radios) — EdgeTX — https://manual.edgetx.org/bw-radios/model-select and https://manual.edgetx.org/bw-radios/radio-settings/sd-card
     Published/updated: v2.12 manual · Accessed: 2026-11-15 · Tier: A
     Supports: Create/copy/backup models; models stored as model[#].yml in MODELS on the SD card; Lua scripts in SCRIPTS.

[S34] Get EdgeTX — EdgeTX — https://edgetx.org/getedgetx/
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: EdgeTX Buddy online tool flashes EdgeTX and SD-card contents; EdgeTX Companion for Windows, macOS, Linux.

[S35] Pocket Radio Controller (M2) — RadioMaster — https://radiomasterrc.com/products/pocket-radio-controller-m2
     Published/updated: product page (store data read 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: ELRS version US$71.50 (CC2500 US$59.99); EdgeTX; X5 hall nano gimbals; 2 × 18650 not included; USB-C QC3; Nano bay; 288 g; LBT version limited to 100 mW.

[S36] T8L Radio Controller (M2) — RadioMaster — https://radiomasterrc.com/products/t8l-radio-controller
     Published/updated: listed 2025-11-26 · Accessed: 2026-11-15 · Tier: A
     Supports: US$34.99; first screenless radio officially supported by ExpressLRS; 10–100 mW; hall gimbals; 2 × 18650 not included; firmware "T8L (Special T8L Edition, non-configurable)"; web UI configuration; up to 10 channels.

[S37] Boxer Radio Controller (M2) — RadioMaster — https://radiomasterrc.com/products/boxer-radio-controller-m2
     Published/updated: listed 2025-06-16 · Accessed: 2026-11-15 · Tier: A
     Supports: ELRS US$153.99; EdgeTX; full-size V4.0 hall gimbals; fan-cooled ELRS module; 2S LiPo or 2 × 18650; JR bay; 532.5 g; carry case and gimbal protector included; LBT limited to 100 mW.

[S38] Zorro Radio Controller (M2) — RadioMaster — https://radiomasterrc.com/products/zorro-radio-controller
     Published/updated: listed 2025-06-16 · Accessed: 2026-11-15 · Tier: A
     Supports: ELRS US$119.99; X4 hall gimbals (AG01 Mini compatible); 2 × 18350 not included; EdgeTX compatible; nano bay.

[S39] TX15 Radio Controller (ELRS/M2) — RadioMaster — https://radiomasterrc.com/products/tx15-radio-controller-elrs-m2
     Published/updated: listed 2025-07-29 · Accessed: 2026-11-15 · Tier: A
     Supports: US$153.99; LR1121 2.4 GHz or 900 MHz; 3.5-inch touchscreen; V5.0 hall gimbals; JR bay; 605 g; cooling "even on the hottest days"; page states EdgeTX "requires version 3.0.0 or later".

[S40] [Pre-order] GX10 Radio Controller — RadioMaster — https://radiomasterrc.com/products/gx10-radio-controller
     Published/updated: listed 2026-11-10 · Accessed: 2026-11-15 · Tier: A
     Supports: Pre-order, US$129.99, not yet available; LR1121 2.4 GHz or 900 MHz; EdgeTX 2.12.0 or later; "Internal RF Firmware: ExpressLRS 3.6.3"; 2 × 18650; nano bay; 456 g.

[S41] TX16S MK3 Radio Controller (ELRS/M2) — RadioMaster — https://radiomasterrc.com/products/tx16s-mk3-radio-controller
     Published/updated: listed 2026-01-22 · Accessed: 2026-11-15 · Tier: A
     Supports: US$199.99; dual LR1121 Gemini-X 2.4 GHz + 900 MHz; 5-inch touchscreen; V6 hall gimbals; 813 g; page states EdgeTX "require 3.0.0 or higher".

[S42] XR2 and XR1 ExpressLRS receivers — RadioMaster — https://radiomasterrc.com/products/xr2-nano-2-4ghz-expresslrs-receiver
     Published/updated: listed 2025-06-16 · Accessed: 2026-11-15 · Tier: A
     Supports: XR2 2.4 GHz US$9.99; XR1 multi-frequency US$11.99 (https://radiomasterrc.com/products/xr1-nano-multi-frequency-expresslrs-receiver).

[S43] 18650 3200 mAh 3.7 V Battery (2 pcs) — RadioMaster — https://radiomasterrc.com/products/18650-3200mah-3-7v-battery-2pcs-for-tx16s-boxer-tx12-mt12-radios
     Published/updated: store data read 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: Two 3200 mAh cells for US$11.99 (Pocket, Boxer, TX16S, TX12, MT12).

[S44] LiteRadio 4 Radio Transmitter — BetaFPV — https://betafpv.com/products/literadio-4-radio-transmitter
     Published/updated: listed 2026-09-23 · Accessed: 2026-11-15 · Tier: A
     Supports: LiteRadio 4 US$44.99, Neo US$32.99; 10 channels; ELRS 2.4 GHz 25/50/100 mW; built-in 1S battery; BetaFPV Configurator supports "LiteRadio 4 (ELRS3)".

[S45] LiteRadio 2 SE Radio Transmitter — BetaFPV — https://betafpv.com/products/literadio-2-se-radio-transmitter
     Published/updated: listed 2020-12-30 (current listing) · Accessed: 2026-11-15 · Tier: A
     Supports: US$24.99; ELRS 2.4G or FrSky D8/D16, Futaba, Bayang versions; D16 binds only ACCST 1.x receivers; ≤100 mW; 8 channels.

[S46] LiteRadio 3 and LiteRadio 3 Pro — BetaFPV — https://betafpv.com/products/literadio-3-pro-radio-transmitter
     Published/updated: listings 2022 (current) · Accessed: 2026-11-15 · Tier: A
     Supports: LR3 Pro US$89.99, EdgeTX, hall gimbals, ELRS up to 250 mW, caution on packet loss at high temperature at 500 mW; LiteRadio 3 US$32.99 with ELRS or FrSky versions, BetaFPV Configurator (https://betafpv.com/products/literadio-3-radio-transmitter).

[S47] TBS shop: Crossfire, Tracer and Radio categories — Team BlackSheep — https://www.team-blacksheep.com/shop/cat:cat_crossfire
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Crossfire Nano TX US$69.95, Nano RX SE US$29.95, Nano RX Pro US$34.95, Diversity Nano RX US$49.95; Tracer Nano RX US$29.95 (https://www.team-blacksheep.com/shop/cat:cat_tracer); Tango 2 US$159.95 out of stock, Mambo US$139.95 (https://www.team-blacksheep.com/shop/cat:rc-link-radio).

[S48] FrSky homepage — FrSky — https://www.frsky-rc.com/
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Product families: ETHOS series, 2.4G & 900 MHz TD, dual 2.4 GHz TW, 2.4 GHz ACCESS, 900 MHz R9, 2.4 GHz ACCST, TF.

[S49] FS-i6 — FlySky — https://www.flysky-cn.com/fsi6
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Channels 6; RF range 2.408–2.475 GHz; protocol AFHDS 2A.

[S50] DJI O4 Air Unit — Specs — DJI — https://www.dji.com/o4-air-unit/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Supported pairs: Goggles 3 + FPV Remote Controller 3; Goggles N3 + FPV Remote Controller 3; Goggles 2/Integra + FPV RC 2; flight controller must support SBUS.

[S51] ExpressLRS 4.0 Released: New Features, Compatibility Changes & What You Should Know Before Upgrading — Oscar Liang — https://oscarliang.com/expresslrs-4/
     Published/updated: 2026-02-11 · Accessed: 2026-11-15 · Tier: B (reader comments Tier C)
     Supports: Must update both TX and RX to V4; STM32 devices incompatible; SPI receivers "still running ELRS 3.x"; if setup works, no urgent need to update; comments: SPI whoop not binding to a 4.0 radio, mixed-fleet workarounds, RF-mode number changes.

[S52] Betaflight 2026.6 New Features and Improvements — Oscar Liang — https://oscarliang.com/betaflight-2026-6/
     Published/updated: 2026-09-02 · Accessed: 2026-11-15 · Tier: B
     Supports: Announces SPI ExpressLRS 4.0 support in 2026.6 without mentioning the ELRSV4 opt-in.

[S53] Choosing the Best Radio Transmitter for Your FPV Drone: A Beginner's Guide — Oscar Liang — https://oscarliang.com/radio-transmitter/
     Published/updated: 2026-08-10 (edit history "Aug 2026") · Accessed: 2026-11-15 · Tier: B
     Supports: Minimum requirements EdgeTX + built-in ELRS; Pocket "$65", Boxer best value with 1 W, T20S ~$110 with 14 h, TX15 "$139"; ELRS "go-to"; ACCST ~1–1.5 km; 100–250 mW enough; FreedomTX on Tango 2/Mambo; 3–4 switches enough; good transmitter lasts.

[S54] LQ, RSSI and SNR: RC Link Signal Indicators Explained for ExpressLRS and Crossfire — Oscar Liang — https://oscarliang.com/lq-rssi/
     Published/updated: 2026-05-30 (updated for ELRS 4.0) · Accessed: 2026-11-15 · Tier: B
     Supports: LQ drops suddenly near the limit; turn back if RSSI within 10–15 dB of limit; "definitely" turn back below 50% LQ; 10 dB margin (−98 at 250 Hz); 6 dB ≈ 2× range; 4× power for 2× range; OSD alarms −98/70/4; EdgeTX alarms 50/20; v4 RF-mode table.

[S55] A Complete Guide to Flashing and Setting Up ExpressLRS 4 — Oscar Liang — https://oscarliang.com/setup-expresslrs-2-4ghz/
     Published/updated: 2026-05-11 · Accessed: 2026-11-15 · Tier: B
     Supports: Recommended Telemetry Ratio Std, Switch Mode Wide, 250 Hz (150/50 Hz for long range); F/D/Full modes explained; 100–250 mW enough; Gemini increases reliability not range and costs battery.

[S56] Review: Radiomaster Pocket — Oscar Liang — https://oscarliang.com/radiomaster-pocket/
     Published/updated: 2023-08-02 · Accessed: 2026-11-15 · Tier: B
     Supports: 0.24 A at 10 mW, 0.30 A at 250 mW; ~8 h at 250 mW on 2500 mAh cells; review unit EdgeTX 2023-05-29 build and ELRS 3.0.1; ELRS version recommended over CC2500 for new pilots.

[S57] Review: Radiomaster T8L ExpressLRS Controller — Oscar Liang — https://oscarliang.com/radiomaster-t8l/
     Published/updated: 2025-12-02 · Accessed: 2026-11-15 · Tier: B
     Supports: No EdgeTX, web configurator; 100 mW max; "arguably the best budget FPV simulator radio"; low-battery warning only at 5.5 V before shutdown at 5.4 V; recommends Molicel M35A and Sanyo NCR18650GA cells.

[S58] Review: BetaFPV LiteRadio 4 — Oscar Liang — https://oscarliang.com/betafpv-literadio-4/
     Published/updated: 2025-11-16 · Accessed: 2026-11-15 · Tier: B
     Supports: Potentiometer gimbals (standard); 25/50/100 mW; not EdgeTX, BetaFPV Configurator; "NOT a radio you can grow with long-term"; Pocket about $15 more.

[S59] Review: RadioMaster GX10 – The Zorro V2 We've Been Waiting For? — Oscar Liang — https://oscarliang.com/radiomaster-gx10/
     Published/updated: 2026-11-10 · Accessed: 2026-11-15 · Tier: B
     Supports: GX10 up to 1000 mW, EdgeTX 2.12+, 2 × 18650, nano bay; Zorro's small batteries, mono screen and older electronics feel outdated; standard GX10 at $129.99 a solid first serious radio.

[S60] Review: Radiomaster Boxer Radio Controller — Oscar Liang — https://oscarliang.com/radiomaster-boxer/
     Published/updated: 2022-12-15 · Accessed: 2026-11-15 · Tier: B
     Supports: 1 W ELRS; 0.48 A at 1 W → ~6 h on two 3000 mAh 18650s; 638 g with two cells; fan and heatsink on the ELRS module.

[S61] Review: Jumper T15 Pro Controller — Oscar Liang — https://oscarliang.com/jumper-t15-pro/
     Published/updated: 2026-03-07 · Accessed: 2026-11-15 · Tier: B
     Supports: Review unit's factory firmware menu was Chinese-only; fixed by flashing EdgeTX via buddy.edgetx.org; TX15 still the better choice for most.

[S62] What's ExpressLRS Gemini (or Gemini-X), How to Enable it? — Oscar Liang — https://oscarliang.com/expresslrs-gemini/
     Published/updated: 2023-09-03 (sitemap lastmod 2026-01-28) · Accessed: 2026-11-15 · Tier: B
     Supports: Gemini is not for increasing range; doubles power consumption; needs a Gemini TX and true-diversity RX; Gemini-X sends on 2.4 GHz and 900 MHz and is the most expensive option.

[S63] ExpressLRS vs Crossfire: Which Radio Link is Best? — Oscar Liang — https://oscarliang.com/expresslrs/
     Published/updated: 2021-03-15, revised 2023-04 · Accessed: 2026-11-15 · Tier: B (comments Tier C)
     Supports: Crossfire max 150 Hz vs ELRS up to 1000 Hz; Crossfire costs more; ELRS lacks encryption; comments from pilots preferring Crossfire in crowded RF.

[S64] How to Setup DJI Remote Controller 3 and O4 Air Unit in Betaflight FPV Drones — Oscar Liang — https://oscarliang.com/setup-dji-rc3-o4-betaflight/
     Published/updated: 2025-03-24 · Accessed: 2026-11-15 · Tier: B
     Supports: RC3 works with Goggles 3/N3 and O3/O4/O4 Pro via SBUS; control shares video link; ELRS typically more range; no telemetry over SBUS.

[S65] The Best Beginner FPV Drone Bundles To Get Started (From $50 to $1500) — Oscar Liang — https://oscarliang.com/beginner-fpv-drone-bundles/
     Published/updated: 2026-02-13 (sitemap lastmod 2026-10-23) · Accessed: 2026-11-15 · Tier: B
     Supports: Most RTF kits rarely future-proof; budget radio picks Pocket and T8L; get the ELRS version; avoid mediocre RTF kits and outdated radio systems.

[S66] RadioMaster Pocket ELRS listings (Transparent and Charcoal) — Robocraze — https://robocraze.com/products/radiomaster-2-4ghz-pocket-elrs-radio-controller
     Published/updated: listings dated 2026-10-28 · Accessed: 2026-11-15 · Tier: B (price/availability only)
     Supports: Transparent ₹10,559 incl. GST, "Only 2 left in stock" (compare-at ₹13,899); Charcoal ₹9,983, out of stock (https://robocraze.com/products/radiomaster-pocket-elrs-radio-controller-charcoal-grey).

[S67] Radiomaster Zorro ELRS listing — Robocraze — https://robocraze.com/products/radiomaster-zorro-elrs-drone-controller-remote-2-4ghz-radio-transmitter-for-fpv-rc-drones
     Published/updated: listing 2025-11-18 · Accessed: 2026-11-15 · Tier: B
     Supports: ₹15,509, in stock.

[S68] Radiomaster Boxer ELRS listing — Robocraze — https://robocraze.com/products/radiomaster-boxer-portable-2-4ghz-elrs-drone-transmitter
     Published/updated: listing 2025-09-08 · Accessed: 2026-11-15 · Tier: B
     Supports: ₹25,237, in stock.

[S69] FlySky FS-i6 listing — Robocraze — https://robocraze.com/products/flysky-fsi6-2-4ghz-6-channel-rc-transmitter
     Published/updated: listing 2021-05-27 · Accessed: 2026-11-15 · Tier: B
     Supports: FS-i6 with FS-iA6B receiver ₹5,694, out of stock.

[S70] FlySky FS-i6 listing — FlyRobo — https://www.flyrobo.in/flysky_fs-i6_2.4g_6ch_afhds_rc_transmitter
     Published/updated: live · Accessed: 2026-11-15 · Tier: B
     Supports: FS-i6 with FS-iA6 receiver ₹5,999 (inc GST), in stock.

[S71] RadioMaster TX12 Mark II ELRS listing — Probots — https://probots.co.in/radiomaster-tx12-mark-ii-elrs-radio-controller.html
     Published/updated: live · Accessed: 2026-11-15 · Tier: B
     Supports: ₹11,999 (₹10,168.64 + ₹1,830.36 GST), out of stock; warranty 7 days from delivery for confirmed manufacturing defects.

[S72] Jumper T14 915 MHz ELRS listing — Probots — https://probots.co.in/jumper-t14-915mhz-hall-sensor-gimbals-drone-fpv-radio-remote-controller-elrs-edgetx-2-42-oled-screen.html
     Published/updated: live · Accessed: 2026-11-15 · Tier: B
     Supports: ₹11,499 (₹9,744.92 + ₹1,754.08 GST), out of stock; 1 W ELRS 915 MHz, EdgeTX; related listing "18650 3.65V 3500mAh… Cell ₹319.00".

[S73] Jumper T-Lite V2 ELRS listing — Kitsguru — https://kitsguru.com/products/jumper-t-lite-v2-2-4ghz-16ch-hall-sensor-gimbals-built-in-elrs-jp4in1-multi-protocol-opentx-transmitter-for-rc-drone-airplane
     Published/updated: listing 2024-01-29 · Accessed: 2026-11-15 · Tier: B
     Supports: ₹8,999 (compare-at ₹14,399), out of stock.

[S74] Euro foreign exchange reference rates (daily XML) — European Central Bank — https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
     Published/updated: 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: USD 1.1052 per EUR; INR 104.1575 per EUR → US$1 = ₹94.24.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (no review rounds yet) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| ELRS latest stable is 4.1.0 (17 Jul 2026); 4.0.0 on 6 Feb; 4.0.1 on 12 May; 3.6.4 on 8 Jun | confirmed | Nothing. No newer release on 27 Nov | GitHub releases API, ExpressLRS [S5] |
| ELRS 4 cannot link with 3.x; STM32 (R9M, PP, Ghost) dropped | confirmed | Nothing | ELRS 4.0.0 release notes [S1] |
| ELRS 4 optional arm-by-switch needs EdgeTX 2.11.0+; default arm on AUX1 at about 2000 us | confirmed | Nothing | [S1], [S7] |
| Betaflight 2026.6.1 (2 Aug) and 2026.6.2 (16 Sep); SPI ELRS V3 default, V4 only with ELRSV4 flag | confirmed | Nothing | Betaflight releases API [S26]; 2026.6 release notes [S27] |
| EdgeTX 2.12.5 (17 Oct) and 2.11.8 (10 Oct) are the newest of each series | confirmed | Nothing. A nightly build exists, no stable after 2.12.5 | GitHub releases API, EdgeTX [S29] |
| EdgeTX 3.0 milestone: due 20 Dec 2026, 7 open items | outdated | Now 301 closed, 1 open, still due 20 Dec; no 3.0 release or RC | GitHub milestones API, EdgeTX [S30] |
| Radios capped at EdgeTX 2.11 (T-Lite, T-Pro v1, T12, TX12 Mk1, T8 Pro); Pocket since 2.10, TX15 since 2.12 | confirmed | Nothing | EdgeTX supported radios [S31] |
| 2.4 GHz sensitivity limits (500 Hz -105, 250 Hz -108, 150 Hz -112, 50 Hz -115, F500/F1000 -104 dBm) | confirmed | Nothing | ELRS Signal Health [S6] |
| ELRS alarm 5-10 dB above limit (-103 to -98 dBm at 250 Hz) | confirmed | Nothing | [S6] |
| Oscar Liang: 10 dB margin, -98 dBm alarm at 250 Hz, OSD LQ alarm 70, EdgeTX 50/20 | confirmed | Nothing. His text also says he leaves LQ at defaults | Oscar Liang LQ/RSSI guide [S54] |
| ELRS docs suggest a 60% LQ alarm | uncertain | Marked UNCERTAIN in K11, §3.5 and the alarm settings; not found on the cited pages | [S6], [S7] |
| Oscar Liang says "definitely turn back" below 50% LQ | uncertain | Marked UNCERTAIN; the article only shows 50 as an EdgeTX Low alarm | [S54] |
| Betaflight failsafe: 100 ms to RXLOSS, 300 ms hold, Stage 1 guard 1.5 s (4.5), Stage 2 default disarm | confirmed | Nothing | Betaflight Failsafe docs [S28] |
| IN866 domain: 865.375-866.950 MHz, 4 hop channels (FCC915 40, EU868 13) | confirmed | Nothing | ELRS 4.1.0 FHSS.cpp [S12] |
| DJI FPV Remote Controller 3 works with Goggles 3/N3 and O4 (O3 per Oscar Liang) | confirmed | Nothing | DJI O4 specs [S50]; Oscar Liang [S64] |
| RadioMaster US prices: Pocket US$71.50, Boxer US$153.99 | confirmed | Nothing | RadioMaster store [S35], [S37] |
| RadioMaster Zorro ELRS US$119.99 | uncertain | The store page now shows US$99.99 for the default CC2500 version; the ELRS price did not load. Marked UNCERTAIN in K24 | RadioMaster store [S38] |
| Indian prices at Robocraze: Pocket 10,559; Zorro 15,509; Boxer 25,237 | outdated | 27 Nov: Pocket 10,603 and sold out; Zorro 15,684 (12 left); Boxer 24,482 (7 left). Summary and K22-K24 updated | Robocraze listings [S66], [S67], [S68] |
| Exchange rate US$1 = ₹94.24 | outdated | By 26 Nov the ECB rates give about ₹92.45. Note added to K30; other ratios left as of 15 Nov | ECB reference rates [S74] |
| 18% GST on radios | uncertain | Marked as one retailer's figure; official rate after the 2025 GST changes not confirmed | Probots listing [S71] |
| FlySky FS-i6 ₹5,999 at FlyRobo | uncertain | FlyRobo returned HTTP 403 to our tool; not re-checked, left as of 15 Nov | [S70] |
