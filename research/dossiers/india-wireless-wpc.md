# India's radio rules for FPV: licence-free bands, power limits, equipment approval and legal settings

- **Topic ID:** india-wireless-wpc
- **Part:** B. Indian law and where you may fly
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

Every FPV drone is a bundle of radio transmitters. Your handheld radio sends stick commands, and the drone's video transmitter (VTX) sends pictures to your goggles. In India these radios fall under the Department of Telecommunications' Wireless Planning and Coordination (WPC) wing, separately from the drone rules. You need no radio licence if every transmitter stays inside a licence-free ("delicensed") band and its limits. For FPV that means 2.4 GHz for control (for example ExpressLRS 2.4 GHz) and 5725–5875 MHz for video.

Gear ships with US or European defaults, so some things must change:
- **900 MHz control is out.** ExpressLRS 915/868 and even its "IN866" setting, and TBS Crossfire, do not meet India's 865–868 MHz conditions.
- **Other video bands are out.** 1.2/1.3 GHz and 3.3 GHz video are not licence-free, and 6 GHz is expressly banned for drones.
- **Power at 5.8 GHz:**
  - 25 mW (radiated) is the clearly lawful power for any video transmitter.
  - Up to 1 W is clearly allowed only for Wi-Fi-type digital systems. Nobody has yet ruled whether FPV systems count.
- **Channels:** use only channels that sit fully inside 5725–5875 MHz.

Since 23 June 2026, possessing radio equipment needs an authorisation or an exemption under the Telecommunications Act 2023; compliant licence-free gear is exempt. Prefer models with an Indian Equipment Type Approval (ETA). An amateur ("ham") licence exists but rarely helps a scenic FPV pilot.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | India's 2.4 GHz exemption | G.S.R. 45(E), 28 Jan 2005: 2.4–2.4835 GHz, any wireless equipment; max transmitter output 1 W (30 dBm) "in spread of 10 MHz or higher"; max ERP 4 W (36 dBm), antenna gain included | VERIFIED | [S3][S8] | 2026-11 |
| K2 | Any-purpose short-range-device (SRD) limit, 2400–2483.5 MHz | 10 mW e.i.r.p. (G.S.R. 1047(E) Table IX, "regardless of the application or the purpose") | VERIFIED | [S5][S8] | 2026-11 |
| K3 | Any-purpose SRD limit, 5725–5875 MHz | 25 mW e.i.r.p. (G.S.R. 1047(E) Table IX) | VERIFIED | [S5][S8] | 2026-11 |
| K4 | India's 5 GHz Wi-Fi-type exemption | G.S.R. 1048(E), 18 Oct 2018: 5150–5250, 5250–5350, 5470–5725 and 5725–5875 MHz, indoor and outdoor, for "low power wireless access systems, including radio local area networks" | VERIFIED | [S4][S8] | 2026-11 |
| K5 | G.S.R. 1048(E) limits in 5725–5875 MHz | ≤1 W (30 dBm) conducted with antenna ≤6 dBi (so ≤36 dBm EIRP); PSD ≤30 dBm per 500 kHz; 6 dB bandwidth ≥500 kHz; emissions ≤−17 dBm/MHz EIRP within 10 MHz outside the band edges | VERIFIED | [S4] | 2026-11 |
| K6 | G.S.R. 1048(E) "device" definition | Intentional radiators "that use wideband digital modulation techniques" providing high-data-rate communications; analog FM video is not digital | VERIFIED (text); applicability to FPV = UNCERTAIN | [S4][S8] | 2026-11 |
| K7 | 5150–5250 MHz in India | Outdoor use allowed; mobile/portable clients ≤250 mW conducted (≤6 dBi), PSD ≤11 dBm/MHz; outdoor access points ≤21 dBm EIRP above 30° elevation | VERIFIED | [S4] | 2026-11 |
| K8 | 865–868 MHz rule | G.S.R. 853(E), 10 Dec 2021 (superseded the 2005 865–867 MHz RFID rule). Telecommand (Table I): 25 mW e.r.p., duty cycle ≤1%, FHSS with occupied bandwidth ≤50 kHz on ≥58 hop channels | VERIFIED | [S1][S8] | 2026-11 |
| K9 | ExpressLRS IN866 domain | 865.375–866.950 MHz, 4 hop channels; all 900 MHz LoRa modes use 500 kHz bandwidth; packet intervals 1,000–40,000 µs | VERIFIED | [S31][S32] | 2026-11 |
| K10 | ExpressLRS IN866 vs G.S.R. 853(E) | Fails every table: bandwidth 500 kHz vs ≤50 kHz (Table I), ≤200 kHz (Table II) or >600 kHz (Table III); 4 vs ≥58 hop channels; continuous transmission vs 1–10% duty cycle | VERIFIED (derived from Tier A texts) | [S1][S31][S32] | 2026-11 |
| K11 | 902–928 MHz ("915 MHz") in India | Inside 890–942 MHz, identified for IMT (mobile cellular) in NFAP-2025; not in the licence-exempt list | VERIFIED | [S8] | 2026-11 |
| K12 | 433 MHz rule | G.S.R. 347(E), 9 May 2022: 433.05–434.79 MHz at 10 mW e.r.p. with ≤10% duty cycle (or 1 mW e.r.p.); "Other audio/video applications are excluded" | VERIFIED | [S2][S8] | 2026-11 |
| K13 | 1.2/1.3 GHz in India | No exemption; 1215–1300 MHz is primary for radionavigation-satellite and radiolocation; amateur only secondary, and only in 1240–1300 MHz | VERIFIED | [S8] | 2026-11 |
| K14 | 6 GHz and drones | G.S.R. 47(E), 20 Jan 2026 (5925–6425 MHz Wi-Fi exemption): "Communication with and control of drones and unmanned aerial systems shall be prohibited" (rule 5(3), "Operational restrictions"; it removes the licence exemption for drones in this band, so it is not a lawful drone band) | VERIFIED | [S25] | 2026-11 |
| K15 | Possession authorisation in force | Telecommunications Act 2023 s.3(1)(c) and 3(6) in force from 23 Jun 2026 (S.O. 3368(E)) | VERIFIED | [S9][S12] | 2026-11 |
| K16 | Old exemptions continue | Act s.61 (in force 26 Jun 2024) keeps earlier rules until superseded; s.3(4) and s.4(7) continue earlier exemptions; NFAP-2025 lists them as current | VERIFIED | [S8][S9][S10] | 2026-11 |
| K17 | Radio Equipment Possession Authorisation Rules 2026 | G.S.R. 592(E), 8 Jul 2026: authorisations only for companies, trade-licensed businesses, government and holders of an old 1965 Possession Rules licence (dealing, testing, demonstration); no authorisation needed by exemption holders or amateur certificate (ASOC) holders | VERIFIED | [S13][S14] | 2026-11 |
| K18 | Civil penalty for possessing radio equipment without an authorisation or exemption | Up to ₹50,000 for a first offence; up to ₹2 lakh for each subsequent instance (Third Schedule). Whether the adjudication machinery is operational was not verified | VERIFIED (text) | [S9] | 2026-11 |
| K19 | ETA rule | ETA is required for import, sale and use of delicensed-band devices; self-declaration ETA for all licence-exempt devices (O.M. 9 Sep 2024) except radar, jammers, drones and satellite equipment | VERIFIED | [S15][S16] | 2026-11 |
| K20 | Import of radios | Customs Notification 71 (1953) needs a WPC licence for any wireless transmitter or receiver; licence-exempt "Free" items clear with self-declaration ETA plus an import undertaking. Antennas, cables and batteries need no WPC licence; RF amplifiers do | VERIFIED | [S17] | 2026-11 |
| K21 | Analog channels outside 5725–5875 MHz | Raceband R1 5658, R2 5695, R7 5880, R8 5917 MHz; Fatshark F8 5880 MHz; all of band E | VERIFIED | [S36][S47] | stable |
| K22 | Analog edge channels | With ~30 MHz analog bandwidth, R3 5732, A8 5725, B1 5733, A1 5865 and B8 5866 MHz spill past the band edge | PROBABLE (bandwidth from one Tier B source) | [S36][S52] | 2026-11 |
| K23 | Walksnail Avatar channels | FCC: 5660/5695/5735/5770/5805/5878/5914/5839 MHz, 20 MHz each; CE/SRRC: 5735/5770/5805/5839 MHz. CH1, CH2, CH6 and CH7 are unusable in India | VERIFIED | [S44] | 2026-11 |
| K24 | DJI O4 Air Unit bands and power | 5.170–5.250 and 5.725–5.850 GHz. EIRP: 5.8 GHz <33 dBm (FCC), <14 dBm (CE), <30 dBm (SRRC); 5.1 GHz <23 dBm (CE) | VERIFIED | [S37] | 2026-11 |
| K25 | DJI O4 Pro power settings | Manual levels 25–1,200 mW in FCC mode; CE mode limited to 25 mW at 5.8 GHz (100 mW at 5.2 GHz in Auto only) | PROBABLE | [S49][S50] | 2026-11 |
| K26 | HDZero channels and power | R1–R8, E1, F1, F2, F4 (+L1–L8 at 5362–5621 MHz if low band unlocked); 25/200 mW; Freestyle V2 500/900 mW with "HAM license unlock" | VERIFIED | [S40][S41][S42] | 2026-11 |
| K27 | Amateur certificate (ASOC) basics | Telecommunications (Amateur Services) Rules 2024 (G.S.R. 675(E), 29 Oct 2024): citizens aged ≥12; 40% pass mark; General grade needs Morse proficiency (the Rules leave the level to the Government; the WPC FAQ [S23] gives 8 wpm); General fee ₹1,000 (20 years) or ₹2,000 (lifetime) | VERIFIED | [S22][S23] | 2026-11 |
| K28 | ExpressLRS versions relevant to domain setup | 4.0.0 on 6 Feb 2026 (not compatible with 3.x; wiped Web-UI domain overrides); 4.0.1 on 12 May 2026 (fixed missing sub-GHz domain option); 4.1.0 on 17 Jul 2026 (domain shown in Lua version string; still the latest stable release on 27 Nov 2026). A 3.6.4 maintenance release (8 Jun 2026) also exists, so 3.x is not dead | VERIFIED | [S33] | 2026-11 |
| K29 | ExpressLRS 2.4 GHz hopping range | 2400.4–2479.4 MHz, 80 channels (same range for the ISM2G4 and CE_LBT builds) | VERIFIED | [S31] | 2026-11 |
| K30 | ITU region | India is in ITU Region 3; TBS's manual maps Region 3 to 915 MHz, which does not hold in India | VERIFIED | [S8][S47] | 2026-11 |

## 3. Detailed findings

### 3.1 What are the exact licence-free bands and limits, and are they still in force under the Telecommunications Act 2023?

**The official list.** Annexure-1 of the National Frequency Allocation Plan 2025 (NFAP-2025) lists every licence-exempt notification [S8]. Five matter for FPV; Section 4, Table B, summarises them.

- **2.4 GHz: G.S.R. 45(E), 28 Jan 2005.** "No licence shall be required by any person to establish, maintain, work, possess or deal in any wireless equipment" in 2.4–2.4835 GHz [S3]. Its table allows:
  - a maximum transmitter output of 1 W (30 dBm) "in spread of 10 MHz or higher";
  - a maximum effective radiated power of 4 W (36 dBm), defined to include antenna gain;
  - an antenna "within 5 metres above the roof top", with clearance from the Standing Advisory Committee on Frequency Allocation (SACFA) needed above that.

  The equipment must be type approved [S3]. NFAP-2025 describes this as the exemption for "Low Power Equipment" [S8]. It covers any equipment, not just Wi-Fi, so it is the natural home for ExpressLRS 2.4 GHz radios, TBS Tracer and DJI's 2.4 GHz links. There are two drafting wrinkles. "Spread of 10 MHz" assumes spread-spectrum signals: ExpressLRS hops across about 79 MHz, but each packet is under 1 MHz wide [S31][S32]. The rooftop-height clause was written for fixed installations.
- **Any-purpose short-range devices: G.S.R. 1047(E), 18 Oct 2018,** amended by G.S.R. 271(E), 9 May 2024. Table IX ("Non-Specific Short Range Device") applies to any radio "regardless of the application or the purpose", including telecommand and data [S5]. Its limits:
  - 2400–2483.5 MHz: 10 mW e.i.r.p.;
  - 5725–5875 MHz: 25 mW e.i.r.p.;
  - 27 MHz "model control" spots: 100 mW e.r.p., exempt from duty-cycle limits [S5].

  The 2024 amendment only deleted Table VIII and changed one 24 GHz entry; existing ETAs stay valid [S7]. This is India's EU-style safe harbour, the same 25 mW e.i.r.p. figure European pilots live with.
- **5 GHz Wi-Fi-type systems: G.S.R. 1048(E), 18 Oct 2018.** It replaced the 2005 and 2007 5 GHz rules [S4]. Under those, 5725–5825 MHz had been indoor-only at 200 mW EIRP [S28]. It now exempts use "under indoor and outdoor environment" for "low power wireless access systems, including radio local area networks". It defines the covered device as using "wideband digital modulation techniques" to provide high-data-rate communications [S4]. Its limits:
  - **5725–5875 MHz:** ≥500 kHz 6 dB bandwidth; ≤1 W conducted with an antenna of 6 dBi or less, reduced dB-for-dB above 6 dBi; PSD ≤30 dBm per 500 kHz; out-of-band emissions ≤−17 dBm/MHz EIRP within 10 MHz of the band edges and ≤−27 dBm/MHz beyond.
  - **5150–5250 MHz:** access points 1 W conducted, and outdoor access points ≤21 dBm EIRP above 30° elevation; mobile and portable clients ≤250 mW conducted with PSD ≤11 dBm/MHz [S4].

  NFAP-2025 footnote IND 28 repeats that these bands are exempt "for Wireless access services (WAS) and Radio Local Area networks (RLANs)" [S8].
- **865–868 MHz: G.S.R. 853(E), 10 Dec 2021,** which superseded the 2005 865–867 MHz RFID rule. It has four tables [S1]:
  - **Table I** (telemetry, telecommand, alarms): 25 mW e.r.p.; duty cycle ≤1% over the whole transmission; FHSS with occupied bandwidth ≤50 kHz on ≥58 hop channels.
  - **Table II** (tracking, tracing, data acquisition): 500 mW e.r.p. with adaptive power control; duty cycle ≤2.5% (≤10% for network access points); bandwidth ≤200 kHz.
  - **Table III** (wideband data): 25 mW e.r.p.; duty cycle ≤2.8% (≤10% for access points); bandwidth >600 kHz and ≤1 MHz.
  - **Table IV** (RFID): 2 W e.r.p., but only on four 200 kHz channels centred at 865.7, 866.3, 866.9 and 867.5 MHz.

  Equipment must comply with ETSI EN 300 220 and be type approved [S1].
- **433 MHz: G.S.R. 347(E), 9 May 2022.** 433.05–434.79 MHz at 10 mW e.r.p. with ≤10% duty cycle, or 1 mW e.r.p. Voice is allowed at 434.04–434.79 MHz, and "Other audio/video applications are excluded" [S2].

**Not exempt at all.** Several bands relevant to FPV have no exemption:
- **902–928 MHz:** inside 890–942 MHz, which IND 16 identifies for IMT (mobile cellular) [S8].
- **1215–1300 MHz:** radionavigation-satellite and radiolocation, with amateur only secondary in 1240–1300 MHz [S8].
- **3300–3670 MHz:** identified for IMT [S8].
- **5925–6425 MHz:** exempt for Wi-Fi 6E, but drone control and communication is expressly prohibited [S25].

**Status under the Telecommunications Act 2023.** The bands are still in force.
- Section 60 repeals the Indian Telegraph Act 1885 and the Indian Wireless Telegraphy Act 1933. Section 61 deems their rules made under the new Act "unless and until they are superseded". Sections 3(4) and 4(7) continue earlier exemptions "unless otherwise notified" [S9].
- Section 61 came into force on 26 Jun 2024 [S10]. Sections 3(1) and 3(6) came into force on 23 Jun 2026 [S12].
- DoT still issues new exemptions under the 1885 and 1933 Acts. Examples are the lower-6 GHz rules (G.S.R. 47(E), 20 Jan 2026) and the 5.9 GHz vehicle-communication rules (G.S.R. 466(E), 10 Jun 2026) [S25][S26]. We found no notification commencing the s.60 repeal.
- NFAP-2025 lists the five FPV-relevant notifications as current [S8].
- A scan of DoT's document index on 15 Nov 2026 found no 2025–26 amendment to G.S.R. 45(E), 1047(E), 1048(E), 853(E) or 347(E). That is our own check of the index, not an official statement.

**What is genuinely new in 2026 is possession.**
- Section 3(1)(c) requires an authorisation to "possess radio equipment" [S9].
- The Radio Equipment Possession Authorisation Rules 2026 (G.S.R. 592(E), 8 Jul 2026) grant authorisations only to companies, LLPs, trade-licensed businesses, government and holders of an old Indian Wireless Telegraphy (Possession) Rules 1965 licence (rule 4(2)), and only for dealing, repair, testing or demonstration [S13]. Applications opened on 6 Aug 2026 [S14].
- Rule 10 says no authorisation is needed by holders of the s.3(3)/4(6) or s.3(4)/4(7) exemptions, by amateur certificate (ASOC) holders, or by ordinary phone users [S13].
- Authorised dealers may hand equipment only to such exempt or authorised persons [S13].
- Possessing radio equipment "without an authorisation or an exemption" carries a civil penalty of up to ₹50,000 for a first offence and up to ₹2 lakh per subsequent instance [S9]. Search-and-seizure powers for offences under s.42 have been in force since June 2024 [S9][S10].

**What this means for you:** compliant 2.4/5.8 GHz gear is exempt to own and use. Gear that fits no exemption, such as 915 MHz radios or 1.3 GHz video, has no lawful hobby route except an amateur certificate.

### 3.2 Is the ExpressLRS IN_866 domain legal, and is 915 MHz gear illegal in India?

**IN866 is not legal as configured.** ExpressLRS defines IN866 as four hop channels between 865.375 and 866.950 MHz [S31]. Every 900 MHz LoRa mode, on SX127x, LR1121 and LR2021 chips, uses 500 kHz bandwidth. LoRa packets go out every 4–40 ms, and the FSK mode on newer chips sends one every 1 ms [S32]. Against G.S.R. 853(E) [S1]:
- **Table I** (the telecommand table) requires FHSS with ≤50 kHz occupied bandwidth on ≥58 channels. IN866 uses 500 kHz (10× too wide) on 4 channels. It also caps power at 25 mW e.r.p. and duty cycle at 1%.
- **Table II** is for tracking and data acquisition, not control, and caps bandwidth at 200 kHz.
- **Table III** needs bandwidth >600 kHz and a duty cycle ≤2.8%.
- **Table IV** is RFID on fixed channels.

The duty-cycle arithmetic (derived) shows why no ExpressLRS 900 MHz mode can comply. At the slowest rate, 25 Hz, the slot is 40 ms, so 1% allows 0.4 ms of airtime per packet. One LoRa symbol at that rate's SF9 and 500 kHz lasts 2⁹ ÷ 500,000 s ≈ 1.02 ms (standard LoRa symbol-time relation), so a single symbol already exceeds the whole allowance. At 200 Hz (SF6) the allowance is 0.05 ms against a 0.128 ms symbol. ExpressLRS transmits like this continuously for the whole flight.

The ExpressLRS docs simply say "enable whatever regulatory domain you are in" [S29]. A domain is a frequency list, not a compliance certificate. The old belief that India allows "1 W / 4 W at 865–867 MHz" came from the superseded 2005 RFID-era rule. Even that rule specified a 200 kHz carrier bandwidth [S28].

**Other sub-GHz options are also out.**
- **EU868** (863.275–869.575 MHz, 13 channels) runs outside 865–868 MHz [S31].
- **TBS Crossfire's "868"** setting operates across 860–885 MHz at up to 2 W, depending on the module [S47].
- **915 MHz gear** (ExpressLRS FCC915 at 903.5–926.9 MHz, AU915, TH920, Crossfire 915) transmits inside 890–942 MHz, which NFAP-2025 identifies for IMT. IND 25 notes 902.5–915 MHz may also carry railway train-control radio [S8]. There is no exemption, so since 23 Jun 2026 even possessing such a transmitter needs an authorisation that hobbyists cannot get [S12][S13].

The TBS manual tells ITU Region 3 (Asia) users to use 915 MHz [S47]. That advice is wrong for India, which is in Region 3 [S8].

**433 MHz:** ExpressLRS AU433, EU433, US433 and US433W [S31] cannot meet 10 mW e.r.p. with ≤10% duty cycle [S2]. US433 and US433W also extend beyond 434.79 MHz. Amateur radio is only secondary at 430–440 MHz [S8], and the amateur rules fit drone control poorly (§3.6).

**Dual-band hardware:** ExpressLRS "Dual" packet rates on LR1121 and LR2021 transmit 900 MHz LoRa at 500 kHz alongside 2.4 GHz [S32]. In India, use only 2.4 GHz packet rates.

**What this means for you:** buy 2.4 GHz ExpressLRS. Sub-GHz ExpressLRS and Crossfire have no lawful configuration for an Indian hobbyist.

### 3.3 Which analog Raceband and Fatshark channels fall outside 5.725–5.875 GHz?

Standard frequencies [S36][S47]: Raceband R1–R8 = 5658, 5695, 5732, 5769, 5806, 5843, 5880 and 5917 MHz. Fatshark (Airwave) F1–F8 = 5740, 5760, 5780, 5800, 5820, 5840, 5860 and 5880 MHz.

- **Centre outside the band:** R1, R2, R7 and R8; F8; all of band E (5645–5705 and 5885–5945 MHz); and low bands such as L (5362–5621 MHz) [S42].
- **Centre inside, but the signal spills past the edge:** an analog FM channel is about 30 MHz wide [S52], so the whole signal is inside only if the centre lies between 5740 and 5860 MHz. R3 (5732), A8 (5725), B1 (5733), A1 (5865) and B8 (5866) therefore spill.
  - Under G.S.R. 1048(E), emissions beyond the edge are capped at −17 dBm/MHz [S4].
  - Betaflight's worked example for a 5725–5875 MHz country blocks exactly these edge channels, keeping 5745–5847 MHz [S36].
  - Oscar Liang's channel plan "for locations restricted to approximately 5725–5866 MHz" includes R3 and A1, so it should not be copied in India [S52].
- **Fully inside:** A2–A7, B2–B7, F1–F7 (F1 and F7 just touch the edges) and R4–R6. The full chart is in Table C.

R1, R2 and E1–E3 also sit in 5650–5725 MHz, where radiolocation (radar) is a primary allocation in India [S8].

**Power.**
- 25 mW e.i.r.p. is the only clearly applicable limit for an analog VTX [S5]. The higher G.S.R. 1048(E) limits cover wireless access systems built on wideband digital modulation [S4][S8], and analog FM video is neither.
- Fine print: a VTX's "25 mW" setting is conducted power. With a 2 dBi antenna it radiates about 14 + 2 = 16 dBm ≈ 40 mW e.i.r.p. Strict compliance would need about 16 mW conducted; most VTXs offer 25 mW as their lowest normal level.
- Practical context: Oscar Liang reports that 25 mW can exceed 1 km with good antennas, and races usually mandate 25 mW [S53].

### 3.4 Is DJI's 5.1 GHz band usable outdoors in India, and which DJI region mode applies?

DJI's O4 Air Unit uses 5.170–5.250 and 5.725–5.850 GHz, and "operating frequency allowed varies among countries and regions" [S37]. With Avata 2, Goggles 3 also uses 2.4000–2.4835 GHz [S38]. DJI warns that some countries allow 5.1 GHz only indoors [S39].

**India opens the band outdoors, but only for Wi-Fi-type systems.** G.S.R. 1048(E) exempts 5150–5250 MHz "under indoor and outdoor environment". Mobile and portable clients are capped at 250 mW conducted (antenna ≤6 dBi) with PSD ≤11 dBm/MHz [S4]. Unlike 5.8 GHz, this band has no any-purpose fallback: Table IX does not cover 5150–5250 MHz [S5]. So 5.1 GHz use rests entirely on DJI counting as a "WAS/RLAN" device (§3.1).

If it does, DJI's CE-mode 5.1 GHz output (<23 dBm e.i.r.p., about 200 mW) [S37] is below the 250 mW cap. The density limit is likely met on channels 20 MHz or wider: 23 dBm spread over 20 MHz is about 10 dBm/MHz before antenna gain is subtracted (our arithmetic). Two further caveats:
- whether DJI firmware offers 5.1 GHz to a unit in India is DJI's decision and was not verified;
- in CE mode the 5.2 GHz/100 mW option works only in Auto channel mode [S49].

**Region modes.** DJI publishes FCC, CE, SRRC and MIC power figures; India is not listed [S37]. How to check and set the mode:
- **Reading the mode on Goggles 3/N3:** count the manual channels. FCC shows 3 channels at 40/60 MHz and 7 at 20 MHz. CE shows 1 channel at 40 MHz and 3 at 20 MHz, at 25 mW [S50].
- **Firmware updates:** these reset the goggles to their region default [S51].
- **Channels:** every DJI 5.8 GHz channel lies within 5.725–5.850 GHz. Manual channels are centred at 5768.5, 5789.5 and 5814.5 MHz (20/10 MHz) or 5794.5 MHz (40/60 MHz) [S37]. All are inside India's band.
- **Race Mode:** aligns channels to Raceband [S50]. Its exact frequencies were not verified, so check any race channel against Table C.

**Power.**
- CE mode (25 mW e.i.r.p. at 5.8 GHz) is clearly lawful [S5].
- FCC mode offers settings up to 1,200 mW [S49]. DJI publishes only a radiated ceiling (<33 dBm e.i.r.p. [S37]). If the label means conducted power, 1,200 mW = 30.8 dBm exceeds G.S.R. 1048(E)'s 1 W (30 dBm) conducted cap even before the WAS/RLAN question. Anyone relying on the WAS/RLAN reading should stay at 700 mW (28.5 dBm) or below.
- DJI's 2.4 GHz FCC output (<33 dBm e.i.r.p. [S38]) is within G.S.R. 45(E)'s 36 dBm radiated limit [S3]. DJI does not publish the conducted figure needed to check the 1 W output limit.

**What this means for you:** the DJI setting that maps onto India's clear rules is CE mode on a manual 5.8 GHz channel (25 mW). FCC-mode channels are in-band, but FCC-mode power is not clearly lawful, and Auto's move to 5.2 GHz relies on the WAS reading.

### 3.5 Does an individual importing a radio or VTX need an ETA, and do customs ask for one?

**The law requires type approval.** Every exemption requires the equipment to be "type approved": G.S.R. 45(E) r.6, 1048(E) r.7, 1047(E) r.5, 853(E) r.5 and 347(E) r.5 [S1][S2][S3][S4][S5]. So a compliant-looking radio without an Indian ETA arguably falls outside the exemption.
- DoT says ETA "is required for the import, sale, and use" of delicensed-band devices [S15].
- Since a WPC office memorandum (O.M.) of 9 Sep 2024, ETAs for all licence-exempt devices are granted on self-declaration via the Saral Sanchar portal. ETA holders must separately obtain any DGFT clearance [S16].
- DoT's ETA page lists four exceptions to self-declaration: radar, jammers, drones and satellite equipment. A ready-to-fly drone with built-in radios is therefore not a self-declaration item [S15]. The page does not say how this list relates to the 2024 O.M.'s "all ... license-exempt" wording.

**Customs.**
- Customs Notification 71 (1953) requires a Ministry of Communications licence to import "any wireless transmitter/receiver/transceiver" [S17].
- WPC's 2022 compendium explains the relaxations. Licence-exempt devices that are "Free" under DGFT policy clear with a self-declaration ETA plus an auto-generated import undertaking. "Restricted" items need a scrutiny-based ETA and an import licence [S17].
- Standalone antennas, cables, connectors and batteries need nothing from WPC; RF amplifiers need an import licence [S17].
- These instructions are addressed to Customs [S16][S17]. How often officers actually ask an individual for an ETA on a small parcel or in baggage was not verified in this session (see §10). Courier practice belongs to the import-customs topic.

**Individuals.**
- WPC import licences go to entities "registered in India" [S20].
- Saral Sanchar says applicants are "broadly" Indian entities (company, LLP or organisation) [S19].
- The undertaking template is for "subsequent importers/users" of an already-approved model [S17]. We found no route for a private person to obtain a new ETA for a one-off import.
- Saral Sanchar publishes a searchable "List of Issued ETA (Self-Declaration)" [S18]. Checking a model there is the practical test.
- In 2026 Saral Sanchar stopped taking new Telegraph-Act licence applications, but ETA is still filed there [S15][S19].
- The 2025 conformity-assessment framework rules (G.S.R. 315(E)) may reshape certification later [S27].

**What this means for you:** buy radios and VTXs that already have an Indian ETA (check the list). Do not import gear that fits no exemption: possessing it is itself a contravention [S9][S13].

### 3.6 Can an Indian amateur licence cover higher-power FPV video, and is that realistic?

**The current rules.** The Telecommunications (Amateur Services) Rules 2024 (G.S.R. 675(E), 29 Oct 2024) replaced the 1978 rules [S22].
- **Eligibility:** citizens aged 12 or over who pass an English exam with 40% in each part. The General grade also needs Morse at 8 words per minute [S22][S23].
- **Fees:** ₹100 for the exam; the General ASOC costs ₹1,000 for 20 years or ₹2,000 for life [S22].
- **Operating conditions:** transmissions in "plain language", "limited to messages of a technical nature", with the call sign sent at the start and end and every 10 minutes [S22].
- **Location:** operation away from the registered location is allowed for up to 90 days, outside restricted areas [S23].
- **Equipment:** ASOC holders need no separate import authorisation for amateur equipment [S22] and no possession authorisation [S13].
- **Migration:** holders of old paper licences had until 15 Jun 2026 to migrate to Saral Sanchar [S24].

**Bands and power are not in the Gazette text.** They are "as specified by the Central Government" [S22]. Under the superseded 1978/2003 schedule, 1260–1300 MHz and 5725–5840 MHz were open only to Grade I/Advanced licensees, on a secondary basis. Permitted emissions included A3F (AM television) but not F3F (FM television, which analog FPV uses), at 25 W for terrestrial use [S6]. NFAP-2025 keeps amateur radio secondary at 1240–1300 MHz (radionavigation-satellite and radiolocation are primary; wind-profiler radars use 1270–1295 MHz) and at 5650–5850 MHz [S8].

**Realism.** An amateur certificate would make owning 1.3 GHz or amateur-band 5.8 GHz gear lawful. Using it from a drone for scenic filming fits poorly:
- the "self-training, intercommunication and technical investigations" purpose [S22];
- the plain-language rules;
- secondary status next to GNSS and radar;
- untested emission permissions.

It also does nothing for 915 MHz, which has no amateur allocation in India [S8]. Manufacturers label their high-power and extra-channel unlocks for licensed hams:
- HDZero's "HAM license unlock" [S41];
- Walksnail's warning about channels 1, 2, 6 and 7 [S44];
- DJI's unlock file, named "ham_cfg_support" [S50].

For scenic flying, compliant 2.4 GHz and 5.8 GHz gear is enough. Pursue an ASOC only if you want amateur radio for its own sake.

### 3.7 "FCC unlocking" is a legal question, not a tip

"FCC unlock" means switching gear sold for Europe (CE) into its US mode. The effects:
- DJI: 25 mW and 3 channels become up to 1,200 mW and 7 channels [S50][S51].
- Walksnail: adds channels at 5660, 5695, 5878 and 5914 MHz [S44].
- TBS VTXs: up to 1 W with "no channels blocked" [S47].
- HDZero: 500/900 mW [S41].

India recognises no "FCC mode". The test is whether each emission fits an Indian exemption: band, power, bandwidth and out-of-band limits [S3][S4][S5]. The equipment must also remain type approved and "constructed in such a manner" that its parameters conform [S4].

Most unlocks fail that test on at least one count:
- Walksnail CH1, CH2, CH6 and CH7 are out of band.
- DJI's 1,200 mW setting very likely exceeds the 1 W conducted cap.
- Any analog power above 25 mW e.i.r.p. lacks a clear exemption.

Gear operating outside every exemption needs an authorisation that hobbyists cannot obtain [S13]. It also exposes the owner to the possession penalty [S9] and to orders to stop if a licensed user reports interference [S4]. Treat any unlock as off-limits in India unless every resulting setting appears as lawful in Table A.

### 3.8 ExpressLRS regulatory-domain setup steps (India)

1. **Use 2.4 GHz hardware**, or LR1121/LR2021 dual-band hardware restricted to 2.4 GHz packet rates [S32].
2. **Flash the standard ISM 2.4 GHz build** (`Regulatory_Domain_ISM_2400`, shown as "ISM2G4") in the ExpressLRS Configurator [S29][S31].
   - The EU_CE_2400 (listen-before-talk, LBT) build is a compile-time option [S30]. It is also lawful in India but capped at 100 mW, with a weaker link [S56].
3. **Match both ends.** Transmitter and receiver must share the major version, binding phrase and domain [S34].
   - ExpressLRS 4.x does not talk to 3.x [S33].
   - The 4.0 upgrade wiped any Web-UI domain overrides [S33].
4. **900 MHz-capable devices:** the Web UI "Options" tab has a domain field for 900 MHz devices only [S30]. Do not use sub-GHz in India (§3.2).
5. **SPI receivers built into whoop flight controllers** carry their ExpressLRS options inside Betaflight; check them with `get expresslrs` in the CLI [S56].
6. **Verify:** ExpressLRS 4.1 or later shows the domain in the Lua version string [S33].
7. **Set power:** 250 mW or less with Dynamic Power is the sensible default; never exceed 1 W conducted [S3][S56].
   - The new ExpressLRS Lua tools can also show and set VTX band, channel, power and pit mode from the radio [S35].

### 3.9 VTX channel and power settings for India

- **Analog (Betaflight).** Edit the `vtxtable` so out-of-band and edge channels are set to `0`, which blocks them. Omit power levels above 25 mW, as Betaflight's docs suggest "for compliance with local laws" [S36]. Use pit mode or low-power-when-disarmed.
- **HDZero.** Its channel table is built into the VTX firmware [S40]. Choose F1, F2, F4, R4, R5 or R6 at 25 mW; leave low band locked [S40][S42].
  - R3 (5732 MHz) spills below 5725 MHz with HDZero's 27 MHz signal [S52].
- **Walksnail.**
  - CE mode keeps all channels in band (5735/5770/5805/5839 MHz) at 25 mW [S43][S44].
  - In FCC mode, use only CH4, CH5 and CH8 (CH3 touches the edge) [S44].
  - Ascent gear is entirely in band at 5.730–5.815 GHz [S45][S46].
- **DJI.** CE mode with a manual 5.8 GHz channel at 25 mW is the clearly lawful setting [S5][S50]. Auto, which may move to 5.2 GHz at 100 mW [S49], relies on the WAS reading. Don't use the FCC hack.

## 4. Data tables

### Table A — "India legal settings" (single source for first-day-setup and india-legal-status-matrix)

"Clearly lawful" = fits an exemption on its plain wording. "Arguable" = needs the reading that the system is a "wireless access system" (Wi-Fi-type) under G.S.R. 1048(E), or that frequency hopping counts as "spread"; not recommended until clarified. As of 2026-11-15.

| # | Gear / system | Band / domain to use in India | Channels | Power: clearly lawful | Higher power: arguable only | Never use | Sources |
|---|---|---|---|---|---|---|---|
| A1 | ExpressLRS 2.4 GHz (SX1280; LR1121/LR2021 on 2.4 GHz rates) | ISM2G4 (`Regulatory_Domain_ISM_2400`); CE_LBT also lawful | Automatic hopping, 2400.4–2479.4 MHz | Up to 1 W conducted / 4 W ERP under G.S.R. 45(E) (residual doubt over the "spread" wording, §7); recommended ≤250 mW with Dynamic Power. Zero-doubt floor: 10 mW e.i.r.p. (Table IX) | — | 900 MHz and "Dual" packet rates | [S3][S5][S29][S31][S32][S56] |
| A2 | ExpressLRS 900 MHz (FCC915, AU915, EU868, IN866, TH920) | Do not use | — | None | None (no amateur band at 865–928 MHz in India) | All | [S1][S8][S31][S32] |
| A3 | ExpressLRS 433 MHz (AU433, EU433, US433, US433W) | Do not use | — | None (an ExpressLRS link cannot meet 10 mW e.r.p. with ≤10% duty cycle) | ASOC holders at 434–438 MHz only: legally doubtful, untested | All without ASOC | [S2][S6][S8][S31] |
| A4 | TBS Crossfire (868/915 modes) | Do not use | — | None | None | All modes (860–885 and 902–928 MHz) | [S8][S47] |
| A5 | TBS Tracer (2.4 GHz) | 2.4 GHz | Automatic | 25–100 mW (within G.S.R. 45(E)) | — | — | [S3][S48] |
| A6 | Analog 5.8 GHz VTX | 5725–5875 MHz | A2–A7, B2–B7, F1–F7, R4–R6 (centre 5740–5860 MHz) | 25 mW e.i.r.p. (lowest normal setting; a "25 mW" setting with a 2 dBi antenna radiates about 40 mW) | None clearly applicable (G.S.R. 1048(E) covers digital WAS/RLAN) | R1, R2, R7, R8, F8, E1–E8, L/U/O bands; edge channels R3, A8, B1, A1, B8 | [S4][S5][S36][S52] |
| A7 | HDZero | 5725–5875 MHz | F1, F2, F4, R4, R5, R6 | 25 mW | 200 mW (standard maximum) on the WAS reading; the 500/900 mW "HAM" unlock is not needed | R1, R2, R3 (edge), R7, R8, E1, L1–L8 | [S4][S5][S40][S41][S42][S52] |
| A8 | Walksnail Avatar (V2, mini, Moonlight family), CE/SRRC mode | 5725–5875 MHz | CH1 5735, CH2 5770, CH3 5805, CH8 5839 | 25 mW (CE <14 dBm e.i.r.p.) | — | — | [S5][S43][S44] |
| A9 | Walksnail Avatar, FCC mode | 5725–5875 MHz | CH4 5770, CH5 5805, CH8 5839 (CH3 5735 touches the edge) | 25 mW | Up to the FCC spec (<30 dBm e.i.r.p.) on the WAS reading | CH1 5660, CH2 5695, CH6 5878, CH7 5914 | [S4][S43][S44] |
| A10 | Walksnail Ascent | 5.730–5.815 GHz (goggles 5.7385–5.8065 GHz) | All | 25 mW (CE <14 dBm) | FCC/SRRC <20 dBm (Lite) or ≤27 dBm (Lite+) on the WAS reading | — | [S45][S46] |
| A11 | DJI O4 (Pro, Lite, Wide) with Goggles 3/N3/2/Integra, 5.8 GHz | 5.725–5.850 GHz | All DJI channels (5768.5/5789.5/5814.5 MHz; 5794.5 MHz wide) | CE mode on a manual 5.8 GHz channel, 25 mW (CE Auto may move to 5.2 GHz; see A12) | FCC mode at ≤700 mW on the WAS reading (the 1,200 mW setting very likely exceeds 1 W conducted) | FCC "ham" unlock to 1,200 mW; any Race-Mode channel outside 5740–5860 MHz (unverified) | [S4][S5][S37][S49][S50] |
| A12 | DJI 5.1 GHz (5.170–5.250 GHz) | Open outdoors in India, but only for WAS/RLAN-type devices | DJI Auto | None (no any-purpose exemption covers 5150–5250 MHz) | DJI CE output (<23 dBm e.i.r.p.) is below the client cap of 250 mW conducted (PSD ≤11 dBm/MHz) if DJI counts as WAS/RLAN | — | [S4][S5][S37][S39] |
| A13 | DJI 2.4 GHz links (Avata 2 with Goggles 3) | 2.4–2.4835 GHz | DJI Auto | FCC <33 dBm e.i.r.p. is within G.S.R. 45(E)'s 36 dBm radiated limit (conducted power not published) | — | — | [S3][S38] |
| A14 | 1.2/1.3 GHz video | Not licence-free | — | None | ASOC holders only, 1240–1300 MHz secondary; untested for FPV | All without ASOC | [S6][S8][S55] |
| A15 | 3.3 GHz video | Not licence-free (IMT band) | — | None | None | All | [S8][S54] |
| A16 | Any drone link at 5925–6425 MHz (6 GHz) | Prohibited for drones | — | None | None | All | [S25] |

### Table B — Licence-exempt notifications relevant to FPV (as of 2026-11)

| Band | Notification (date) | Scope | Key limits | Notes |
|---|---|---|---|---|
| 2400–2483.5 MHz | G.S.R. 45(E) (28 Jan 2005) | Any wireless equipment ("Low Power Equipment") | 1 W output "in spread of 10 MHz or higher"; 4 W (36 dBm) ERP incl. antenna gain; antenna ≤5 m above roof top, else SACFA clearance | Type approval required [S3][S8] |
| 2400–2483.5 MHz | G.S.R. 1047(E) Table IX (18 Oct 2018) | Non-specific SRD, any purpose | 10 mW e.i.r.p. | EN 300 440 [S5] |
| 5150–5250 MHz | G.S.R. 1048(E) (18 Oct 2018) | WAS/RLAN, wideband digital | Access points 1 W conducted, PSD 17 dBm/MHz, outdoor ≤21 dBm EIRP above 30°; clients 250 mW, PSD 11 dBm/MHz | Indoor and outdoor [S4] |
| 5250–5350, 5470–5725 MHz | G.S.R. 1048(E) | WAS/RLAN | ≤250 mW or 11 dBm + 10 log B; PSD 11 dBm/MHz; DFS/TPC mandatory | Not used by FPV systems [S4] |
| 5725–5875 MHz | G.S.R. 1048(E) | WAS/RLAN, wideband digital | 1 W conducted (≤6 dBi); PSD ≤30 dBm/500 kHz; 6 dB bandwidth ≥500 kHz; out-of-band −17/−27 dBm/MHz | Indoor and outdoor [S4][S8] |
| 5725–5875 MHz | G.S.R. 1047(E) Table IX | Non-specific SRD, any purpose | 25 mW e.i.r.p. | EN 300 440 [S5] |
| 865–868 MHz | G.S.R. 853(E) (10 Dec 2021) | Four tables (see §3.1) | Telecommand: 25 mW e.r.p., ≤1% duty cycle, FHSS ≤50 kHz on ≥58 channels | EN 300 220; type approval [S1] |
| 433.05–434.79 MHz | G.S.R. 347(E) (9 May 2022) | Low-power devices | 10 mW e.r.p. at ≤10% duty cycle; 1 mW e.r.p.; voice 10 mW at 434.04–434.79 MHz, ≤25 kHz | Audio/video excluded [S2] |
| 26.957–27.283 MHz spots | G.S.R. 1047(E) Table IX | Model control | 100 mW e.r.p., no duty-cycle limit | Legacy toy RC [S5] |
| 5925–6425 MHz | G.S.R. 47(E) (20 Jan 2026) | Wi-Fi 6E (low-power indoor / very-low-power outdoor) | 30 dBm / 14 dBm e.i.r.p. | Drones prohibited [S25] |

### Table C — Analog 5.8 GHz channels vs India's 5725–5875 MHz band (assumes ~30 MHz signal width [S52]; frequencies [S36][S47])

Key: ✓ fully inside · E = centre inside but the signal spills past the edge · ✗ = centre outside the band.

| Band | Ch1 | Ch2 | Ch3 | Ch4 | Ch5 | Ch6 | Ch7 | Ch8 |
|---|---|---|---|---|---|---|---|---|
| A (Boscam A) | 5865 E | 5845 ✓ | 5825 ✓ | 5805 ✓ | 5785 ✓ | 5765 ✓ | 5745 ✓ | 5725 E |
| B (Boscam B) | 5733 E | 5752 ✓ | 5771 ✓ | 5790 ✓ | 5809 ✓ | 5828 ✓ | 5847 ✓ | 5866 E |
| E (Boscam E) | 5705 ✗ | 5685 ✗ | 5665 ✗ | 5645 ✗ | 5885 ✗ | 5905 ✗ | 5925 ✗ | 5945 ✗ |
| F (Fatshark/Airwave) | 5740 ✓ | 5760 ✓ | 5780 ✓ | 5800 ✓ | 5820 ✓ | 5840 ✓ | 5860 ✓ | 5880 ✗ |
| R (Raceband) | 5658 ✗ | 5695 ✗ | 5732 E | 5769 ✓ | 5806 ✓ | 5843 ✓ | 5880 ✗ | 5917 ✗ |

Arithmetic: inside if centre − 15 MHz ≥ 5725 and centre + 15 MHz ≤ 5875, i.e. a centre between 5740 and 5860 MHz. F1 and F7 just touch the edges.

### Table D — Digital system channels vs the India band

| System | Channel width | Channels (MHz) | India status |
|---|---|---|---|
| DJI O4 (FCC/SRRC/CE manual) | 10/20 MHz; 40/60 MHz | 5768.5, 5789.5, 5814.5; 5794.5 | All inside [S37] |
| Walksnail Avatar FCC | 20 MHz | 5660, 5695, 5735, 5770, 5805, 5878, 5914, 5839 | CH1, 2, 6, 7 ✗; CH3 touches the edge; CH4, 5, 8 ✓ [S44] |
| Walksnail Avatar CE/SRRC | 20 MHz | 5735, 5770, 5805, 5839 | All inside (CH1 touches the edge) [S44] |
| Walksnail Ascent | — | 5730–5815 (VTX); 5738.5–5806.5 (goggles) | All inside [S45][S46] |
| HDZero | ~27 MHz [S52] | R1–R8, E1, F1, F2, F4; L1–L8 = 5362–5621 | F1, F2, F4, R4–R6 ✓; R3 E; others ✗ [S40][S42] |

### Table E — ExpressLRS regulatory domains vs India (frequencies from source [S31])

| Domain | Range (MHz) | Hop channels | India |
|---|---|---|---|
| ISM2G4 / CE_LBT | 2400.4–2479.4 | 80 | Lawful band (G.S.R. 45(E)) |
| IN866 | 865.375–866.950 | 4 | In band, but fails G.S.R. 853(E) bandwidth, hop-count and duty-cycle conditions |
| EU868 | 863.275–869.575 | 13 | Runs outside 865–868; fails the same conditions |
| FCC915 / AU915 / TH920 | 903.5–926.9 / 915.5–926.9 / 920.5–924.7 | 40 / 20 / 8 | IMT band; no exemption |
| AU433 / EU433 | 433.42–434.42 / 433.10–434.45 | 3 / 3 | In band, but cannot meet 10 mW e.r.p. at ≤10% duty cycle |
| US433 / US433W | 433.25–438.0 / 423.5–438.0 | 8 / 20 | Beyond 434.79; no exemption |

### Table F — Timeline of the governing instruments

| Date | Instrument | Effect for FPV |
|---|---|---|
| 1953-09-25 | Customs Notification 71 | Import of wireless transmitters/receivers needs a WPC licence [S17] |
| 2005-01-28 | G.S.R. 45(E) | 2.4 GHz exemption [S3] |
| 2018-10-18 | G.S.R. 1047(E), 1048(E) | SRD tables; 5 GHz WAS/RLAN indoor and outdoor; replaced the 2005–2007 5 GHz rules [S4][S5] |
| 2019-02-26 | WPC O.M. | Self-declaration ETA for finished products [S17] |
| 2021-12-10 | G.S.R. 853(E) | 865–868 MHz rule replaces the 2005 RFID rule [S1] |
| 2022-05-09 | G.S.R. 347(E) | 433 MHz rule [S2] |
| 2023-12-24 | Telecommunications Act 2023 | New framework [S9] |
| 2024-05-09 | G.S.R. 271(E) | Minor SRD amendment [S7] |
| 2024-06-26 / 07-05 | S.O. 2408(E) / 2623(E) | Sections 1, 2, 10–30, 42–44, 46, 47, 50–58, 61, 62 / 6–8, 48, 59(b) in force [S10][S11] |
| 2024-09-09 | WPC O.M. | Self-declaration ETA for all licence-exempt devices [S16] |
| 2024-10-29 | G.S.R. 675(E) | Amateur Services Rules [S22] |
| 2026-01-20 | G.S.R. 47(E) | 6 GHz Wi-Fi; drones prohibited [S25] |
| 2026-06-23 | S.O. 3368(E) | s.3(1) and 3(6) in force: possession needs an authorisation or exemption [S12] |
| 2026-07-08 | G.S.R. 592(E) | Possession Authorisation Rules [S13] |
| 2026-08-06 | Portal | Possession authorisation applications open [S14] |

## 5. India-specific notes

- **Defaults are wrong for India.** US 915 MHz and "FCC" modes, and the EU's "868", do not map onto India's rules. "IN866" sounds Indian but is not compliant (§3.2).
- **India's 5.8 GHz has two "doors".** One is a small door open to any device: 25 mW e.i.r.p. [S5]. The other is a big door labelled "Wi-Fi-type digital systems": 1 W conducted [S4]. Many pilots assume the big door applies to any VTX; the text does not say so.
- **5.1 GHz is open outdoors, but only for Wi-Fi-type systems.** India allows 5150–5250 MHz outdoors for WAS/RLAN devices, unlike countries DJI describes as indoor-only [S4][S39].
- **Learner Q5 (which needs a licence?), radio side:** none for compliant 2.4 GHz control and 5.8 GHz video. 1.2/1.3 GHz and other amateur-band gear needs an amateur certificate (ASOC). 900 MHz gear has no lawful hobby use at all.
- **Learner Q6 (import or bring from abroad?), radio side:**
  - A US- or EU-bought 2.4 GHz ExpressLRS radio and a 5.8 GHz VTX can be used if set per Table A, though an Indian ETA is expected.
  - A 915 MHz-only radio or a 1.3 GHz VTX cannot lawfully be owned by a hobbyist.
  - Possession needs an authorisation or exemption since 23 Jun 2026 [S9][S12][S13].
- **25 mW is compatible with visual-line-of-sight (VLOS) flying.** Good antennas give more than 1 km at 25 mW [S53]. The VLOS rules are covered by the goggles-and-VLOS topic.
- **Expect busy airwaves near towns.** G.S.R. 1048(E) explicitly provides for fixed point-to-point links with antennas up to 23 dBi in 5725–5875 MHz [S4], and Wi-Fi overlaps FPV channels in populated areas [S52].
- **Retail changed in 2026.** The old Dealer Possession Licence stopped taking applications from 3 Jul 2026 [S21]. Dealers of non-exempt equipment now need an authorisation and may supply only exempt or authorised persons [S13].
- **Radio paperwork is separate from drone paperwork.** UIN, airspace and DGFT drone-import rules are covered by other topics. This dossier covers only the radios inside the gear.

## 6. Misconceptions & beginner pitfalls

- **Myth:** "India allows 1 W at 865–867 MHz, so 900 MHz ExpressLRS or Crossfire is fine." → **Reality:** that was the 2005 RFID-era rule. Since 10 Dec 2021, telecommand at 865–868 MHz is limited to 25 mW e.r.p., ≤1% duty cycle and ≤50 kHz FHSS [S1][S28].
- **Myth:** "IN866 is the India setting, so it is legal." → **Reality:** a domain only picks frequencies. IN866's 500 kHz, continuous link fails every Indian table [S1][S31][S32].
- **Myth:** "Asia uses 915 MHz." → **Reality:** TBS says so [S47], but in India 890–942 MHz is cellular (IMT) spectrum [S8].
- **Myth:** "India allows 1 W on 5.8 GHz, so an 800 mW analog VTX is legal." → **Reality:** the 1 W rule is for Wi-Fi-type wideband digital systems. Any-purpose devices get 25 mW e.i.r.p. [S4][S5][S8].
- **Myth:** "If my VTX offers a channel, it is legal." → **Reality:** R1, R2, R7, R8, all of band E, F8 and the low bands are outside India's band [S36].
- **Myth:** "FCC mode is the normal mode; CE is crippled." → **Reality:** FCC mode implements US rules. Walksnail itself warns that four of its FCC channels may need an amateur licence even "in FCC regions" [S44].
- **Myth:** "The new Telecom Act scrapped the old delicensing rules." → **Reality:** they continue under s.61 and s.3(4)/4(7), and NFAP-2025 lists them as current [S8][S9].
- **Myth:** "Owning gear is fine; only using it matters." → **Reality:** since 23 Jun 2026, possessing radio equipment needs an authorisation or exemption [S9][S12].
- **Myth:** "A ham licence lets me run high power anywhere." → **Reality:** the ASOC carries conditions on bands, purpose, identification and secondary status, and its band table is not public in the Gazette [S6][S22].
- **Myth:** "1.3 GHz is the long-range secret." → **Reality:** it is not licence-free in India, it sits on GNSS and radar bands, and it can wreck GPS reception [S8][S54].
- **Myth:** "6 GHz Wi-Fi will be the next drone link." → **Reality:** India's 2026 6 GHz rule bans drone control and communication [S25].

## 7. Uncertainty, disagreements, fast-changing items

- **Whether FPV video links are "wireless access systems".** No DoT/WPC guidance on FPV was found. The text favours digital systems, which use wideband digital modulation, over analog FM [S4]. This decides whether anything above 25 mW is lawful at 5.8 GHz.
- **"Spread of 10 MHz or higher" (G.S.R. 45(E)).** It is unclear whether frequency hopping qualifies. The rooftop-height clause is also unaddressed for handheld or airborne use [S3].
- **The Telecommunications Act transition is live.** We found no notification commencing the s.60 repeal, new rules are still made under the old Acts [S25][S26], and new authorisation rules are rolling out [S13]. Whether the Third Schedule penalties can yet be adjudicated was not verified.
- **DJI region behaviour in India,** including availability of 5.1 GHz and the Race-Mode channel list, was not verified [S37][S51].
- **Enforcement and customs practice for individuals** was not researched. The shared web-search budget ran out early, so no community or news evidence was gathered.
- **Watch items:** new exemption rules under the 2023 Act; the 2025 conformity-assessment framework [S27]; ASOC band specification; ExpressLRS domain changes [S33].

## 8. Teaching hooks

- **Analogy: "a regulatory domain is a road map, not a driving licence."** IN866 shows the right road but breaks its speed and lane rules.
- **Analogy: "two doors at 5.8 GHz"** (§5). Draw the 5725–5875 MHz window with a small "any device, 25 mW" door and a large "Wi-Fi-type digital, 1 W" door.
- **Widget 1 — India channel ruler.**
  - Inputs: system (analog 30 MHz, HDZero 27 MHz, DJI/Walksnail 20 MHz, DJI 40/60 MHz) and channel.
  - Draw the bar from f−BW/2 to f+BW/2 across the 5725–5875 MHz window.
  - Status: ✓ if f−BW/2 ≥ 5725 and f+BW/2 ≤ 5875; E if the centre is inside but the bar is not; ✗ if the centre is outside. Data: Tables C and D.
- **Widget 2 — radiated-power (EIRP) calculator.**
  - Formulas: dBm = 10·log₁₀(mW); EIRP = P_dBm + G_dBi − L_cable; mW = 10^(dBm/10).
  - Compare the result with 25 mW (14 dBm) and with 36 dBm. Example: 25 mW + 2 dBi = 15.98 dBm ≈ 40 mW.
- **Widget 3 — duty-cycle checker (865–868 MHz).**
  - Duty = (packet airtime × packet rate) × 100%, compared with 1%, 2.5%, 2.8% and 10%.
  - LoRa symbol time = 2^SF ÷ bandwidth. Show that ExpressLRS fails even with a one-symbol packet.
- **Flowchart: "Is this radio OK in India?"** Steps: band → matching exemption → power → channel inside the band → Indian ETA → keep, or don't buy.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | National Frequency Allocation Plan 2025, Annexure-1 and IND 28 — DoT | https://www.dot.gov.in/static/uploads/2026/02/b110cdc386d3a4e41c8483d7ffd7c410.pdf | docs | 2025 | deep | GOOD | Official list of exempt bands; India's allocations | 230 pages; no FPV guidance |
| R2 | WPC subordinate legislation compilation — DoT | https://www.dot.gov.in/static/uploads/2025/07/84f33f09e137fa81930f44bcd5f2d238.pdf | docs | 2022-05 | deep | GOOD | Primary texts of G.S.R. 45(E), 1047(E), 1048(E) | Predates the 2024 amendment and 2026 rules; scanned in parts |
| R3 | G.S.R. 853(E) 865–868 MHz rules — Gazette copy | https://thc.nic.in/Central%20Governmental%20Rules/use%20of%20low%20power%20Equipment%20in%20the%20frequency%20band%20865%20to%20868%20MHz%20for%20Short%20Range%20Devices%20Exemption%20from%20Licence%20Rules,2021.pdf | docs | 2021-12 | deep | EXCELLENT | Decisive for the 900 MHz question | Legal text only |
| R4 | VTX (vtxtable) guide — Betaflight | https://betaflight.com/docs/wiki/guides/current/VTX | docs | undated (current) | intermediate | EXCELLENT | How to block channels and power levels | Example is for Germany, not India |
| R5 | Firmware Options and Web UI — ExpressLRS | https://www.expresslrs.org/quick-start/firmware-options/ | docs | 2024-01 / 2026-05 | intermediate | GOOD | Where domains are set | Lists IN866 without legal caveats |
| R6 | FPV channels — Oscar Liang | https://oscarliang.com/fpv-channels/ | article | 2026-09 | beginner | EXCELLENT | Channel chart, bandwidths, interference | Not India-aware; its "restricted" plan uses edge channels |
| R7 | ExpressLRS setup guide — Oscar Liang | https://oscarliang.com/setup-expresslrs-2-4ghz/ | article | 2026-10 | beginner | EXCELLENT | Flashing, binding, power | Says "FCC is globally accepted", which is wrong for India |
| R8 | How to set up DJI O4 Pro — Oscar Liang | https://oscarliang.com/how-to-setup-dji-o4-pro/ | article | 2026-08 | beginner | GOOD | Checking CE vs FCC mode | Recommends the FCC hack "if legal"; not lawful in India |
| R9 | Video transmitter guide — Oscar Liang | https://oscarliang.com/video-transmitter/ | article | 2026-08 | beginner | GOOD | VTX basics, pit mode | Its 200–600 mW outdoor advice is not clearly lawful in India |
| R10 | VTX general (menu, power, channels) — HDZero docs | https://docs.hd-zero.com/vtx-general.html | docs | 2026 | intermediate | GOOD | HDZero settings | Mentions the HAM unlock without India context |
| R11 | Avatar HD Goggles X manual — Walksnail | https://cdn.shopify.com/s/files/1/0036/3921/4169/files/Goggles_X_User_Manual_EN_V1.2.pdf?v=1715932778 | docs | 2024-05 | intermediate | GOOD | Channel table and region modes | Image-only PDF, hard to read |
| R12 | ETA page and ETA list — DoT / Saral Sanchar | https://eservices.dot.gov.in/equipment-type-approval-eta | interactive | undated (live, seen 2026-11) | intermediate | GOOD | ETA rules; checking issued ETAs | Written for businesses |
| R13 | Amateur Services Rules 2024 and FAQ — DoT | https://eservices.dot.gov.in/sites/default/files/circular-notifications/amateur-services-rules-2024.pdf | docs | 2024-10/12 | deep | GOOD | The ASOC route | No band table |
| R14 | TBS Crossfire manual — Team BlackSheep | https://www.team-blacksheep.com/tbs-crossfire-manual.pdf | docs | 2022-08 | intermediate | AVOID (for India region advice) | VTX region logic is useful | Maps Region 3 to 915 MHz |
| R15 | Unlicensed spectrum brief — CIS India | https://cis-india.org/telecom/unlicensed-spectrum-brief.pdf | article | c. 2012 | deep | OUTDATED | History only | Pre-2018 5 GHz regime |

**Verdict:** no accurate, beginner-level explainer of India's FPV radio rules was found; the closest material is either primary law or foreign-centric guides. We must build our own:
- the India legal-settings table (Table A);
- a "two doors" explainer of the 5.8 GHz exemptions;
- the 900 MHz myth-buster;
- the channel-ruler widget.

Link out for mechanics only: Betaflight vtxtable (R4), ExpressLRS flashing (R5, R7), the channel chart (R6) and the DJI mode check (R8), each with an India caveat. Note that the web search for Indian community explainers was cut short by the search budget.

## 10. Open questions

1. Would DoT/WPC treat FPV video links (analog or digital) as "wireless access systems" under G.S.R. 1048(E)? No guidance was found.
2. Does frequency hopping meet G.S.R. 45(E)'s "spread of 10 MHz or higher", and does the rooftop antenna-height clause apply to airborne or handheld transmitters?
3. Which region mode do DJI goggles adopt in India, is 5.1 GHz enabled, and what are DJI's Race-Mode channel frequencies?
4. Do customs ask individuals for an ETA for personal imports of radios and VTXs, and how often? (Not verified; community evidence not gathered because of the exhausted search budget.)
5. Do the FPV radios and VTXs sold by Indian retailers hold ETAs? (Not checked model by model on the Saral Sanchar list.)
6. What band, emission and power specification currently applies to ASOC General and Restricted holders under the 2024 rules? Are FM television (F3F) or digital video permitted?
7. Are the Act's adjudication provisions (ss.31–41) in force, so that Third Schedule penalties can be imposed? Has s.60 (the repeal) commenced? The official FAQ cites the amateur rules as "GSR 657(E)" while the Gazette says G.S.R. 675(E); which is the typo?
8. Has any enforcement action against FPV radio gear in India been reported (2024–2026)?

## 11. Sources

[S1] Use of Low Power Equipment in the Frequency Band 865-868 MHz for Short Range Devices (Exemption from Licence) Rules, 2021 (G.S.R. 853(E)) — Ministry of Communications (WPC), Gazette copy hosted by Tripura High Court — https://thc.nic.in/Central%20Governmental%20Rules/use%20of%20low%20power%20Equipment%20in%20the%20frequency%20band%20865%20to%20868%20MHz%20for%20Short%20Range%20Devices%20Exemption%20from%20Licence%20Rules,2021.pdf
     Published/updated: 2021-12-10 · Accessed: 2026-11-15 · Tier: A
     Supports: Supersedes the 2005 865–867 MHz RFID rules; Tables I–IV (25 mW e.r.p., 1% duty, FHSS ≤50 kHz on ≥58 channels; 500 mW/≤200 kHz; >600 kHz–1 MHz; RFID 2 W on four channels); type approval required.

[S2] The Use of Low Power Radio Frequency Devices in the frequency band 433.05 to 434.79 MHz (Exemption from License) Rules, 2022 (G.S.R. 347(E)) — DoT (WPC) — https://eservices.dot.gov.in/sites/default/files/circular-notifications/the-use-of-low-power-radio-frequency-devices-in-the-frequency-band-433.05-to-434.79-mhz-exemption-from-license-rules-2022.pdf
     Published/updated: 2022-05-09 (Gazette 2022-05-11) · Accessed: 2026-11-15 · Tier: A
     Supports: 10 mW e.r.p. at ≤10% duty cycle; 1 mW e.r.p.; voice at 434.04–434.79 MHz; "Other audio/ video applications are excluded"; type approval required.

[S3] Use of low power Equipment in the frequency band 2.4 GHz to 2.4835 GHz (Exemption from Licensing Requirement) Rules, 2005 (G.S.R. 45(E)), in "Sub-ordinate legislation ... administered by WPC Wing" — DoT — https://www.dot.gov.in/static/uploads/2025/07/84f33f09e137fa81930f44bcd5f2d238.pdf
     Published/updated: 2005-01-28 (compilation dated 2022-05-31) · Accessed: 2026-11-15 · Tier: A
     Supports: "any wireless equipment"; table: 1 W (30 dBm) "in Spread of 10 MHz or higher", 4 W (36 dBm) ERP, antenna within 5 m above roof top; ERP includes antenna gain; SACFA clearance; type approval.

[S4] Use of Wireless Access System including Radio Local Area Network in 5 GHz band (Exemption from Licensing Requirement) Rules, 2018 (G.S.R. 1048(E)), in the same compilation — DoT — https://www.dot.gov.in/static/uploads/2025/07/84f33f09e137fa81930f44bcd5f2d238.pdf
     Published/updated: 2018-10-18 · Accessed: 2026-11-15 · Tier: A
     Supports: Supersedes G.S.R. 46(E) (2005), 36(E) and 38(E) (2007); indoor and outdoor; WAS/RLAN scope; "wideband digital modulation" device definition; limits for 5150–5250 and 5725–5875 MHz; out-of-band limits; interference procedure; type approval.

[S5] Use of Low Power and Very Low Power Short Range Radio Frequency Devices (Exemption from Licensing Requirement) Rules, 2018 (G.S.R. 1047(E)), in the same compilation — DoT — https://www.dot.gov.in/static/uploads/2025/07/84f33f09e137fa81930f44bcd5f2d238.pdf
     Published/updated: 2018-10-18 · Accessed: 2026-11-15 · Tier: A
     Supports: Table IX non-specific SRD "regardless of the application or the purpose": 2400–2483.5 MHz at 10 mW e.i.r.p.; 5725–5875 MHz at 25 mW e.i.r.p.; 27 MHz model-control spots at 100 mW without duty-cycle limits; type approval.

[S6] Indian Wireless Telegraphs (Amateur Service) Rules 1978, Annexure V (as amended 2003), in the same compilation — DoT — https://www.dot.gov.in/static/uploads/2025/07/84f33f09e137fa81930f44bcd5f2d238.pdf
     Published/updated: 1978/2003 (compilation 2022-05-31; superseded 2024) · Accessed: 2026-11-15 · Tier: A
     Supports: Grade I/Advanced: 1260–1300 MHz and 5725–5840 MHz on a secondary basis; emissions include A3F; 25 W for terrestrial service.

[S7] Use of Low Power and Very Low Power Short Range Radio Frequency Devices (Exemption from Licensing Requirement) Amendment Rules, 2024 (G.S.R. 271(E)) — DoT (WPC) — https://eservices.dot.gov.in/sites/default/files/circular-notifications/use-of-low-power-and-very-low-power-short-range-radio-frequency-devices-exemption-from-licensing-requirement-amendment-rules-2024.pdf
     Published/updated: 2024-05-09 · Accessed: 2026-11-15 · Tier: A
     Supports: Omits Table VIII; changes Table IX item 14 to 24.00–24.25 GHz; existing ETAs remain valid.

[S8] National Frequency Allocation Plan 2025 — DoT (WPC) — https://www.dot.gov.in/static/uploads/2026/02/b110cdc386d3a4e41c8483d7ffd7c410.pdf
     Published/updated: 2025 (file uploaded 2026-02) · Accessed: 2026-11-15 · Tier: A
     Supports: Annexure-1 licence-exempt list; IND 28 (5 GHz exempt "for WAS and RLANs"; 2.4 GHz "for Low Power Equipment"); IND 16 (890–942 and 3300–3670 MHz for IMT); IND 25; India-column allocations at 430–440, 1215–1300 and 5650–5925 MHz; "India is within Region 3".

[S9] The Telecommunications Act, 2023 (No. 44 of 2023) — Gazette of India — https://eservices.dot.gov.in/sites/default/files/circular-notifications/new-telecom-Act-2023.pdf
     Published/updated: 2023-12-24 · Accessed: 2026-11-15 · Tier: A
     Supports: s.3(1)(c) possession authorisation; s.3(3)–(4) and 4(6)–(7) exemptions continue; s.42–43; s.60 repeal; s.61 rules continue; Third Schedule (₹50,000 / ₹2 lakh for possession without authorisation or exemption).

[S10] S.O. 2408(E) — commencement notification, Telecommunications Act 2023 — DoT — https://eservices.dot.gov.in/sites/default/files/circular-notifications/Notification%20for%20enforcement%20of%20sections%20of%20the%20Telecommunications%20Act%202023.pdf
     Published/updated: 2024-06-21 · Accessed: 2026-11-15 · Tier: A
     Supports: Sections 1, 2, 10–30, 42–44, 46, 47, 50–58, 61 and 62 in force from 26 Jun 2024.

[S11] S.O. 2623(E) — commencement notification — DoT — https://eservices.dot.gov.in/sites/default/files/circular-notifications/Notification%20for%20enforcement%20of%20sections%20of%20the%20Telecommunications%20Act%2C%202023.pdf
     Published/updated: 2024-07-04 · Accessed: 2026-11-15 · Tier: A
     Supports: Sections 6–8, 48 and 59(b) in force from 5 Jul 2024.

[S12] S.O. 3368(E) — enforcement of section 3(1) and 3(6) — DoT — https://www.dot.gov.in/static/uploads/2026/06/35e1d307f3cbb6396b4c48802ed4b044.pdf
     Published/updated: 2026-06-23 · Accessed: 2026-11-15 · Tier: A
     Supports: Section 3(1) and 3(6) of the Act in force from 23 Jun 2026.

[S13] Telecommunications (Radio Equipment Possession Authorisation) Rules, 2026 (G.S.R. 592(E)) — DoT — https://eservices.dot.gov.in/sites/default/files/circular-notifications/telecommunications-radio-equipment-possession-authorisation-rules-2026.pdf
     Published/updated: 2026-07-08 · Accessed: 2026-11-15 · Tier: A
     Supports: Eligibility (companies, businesses, government); purposes; fees; rule 8 (dealers give possession only to rule-10 or authorised persons); rule 10 exemptions incl. exemption holders and ASOC holders.

[S14] Radio Equipment Possession Authorisation Services — DoT Telecom eServices — https://eservices.dot.gov.in/radio-equipment-possession-authorisation-services
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: Applications enabled from 06.08.2026; eligible entities; fees (₹1,000 application; ₹10,000 or ₹2,000 per year).

[S15] Equipment Type Approval (ETA) — DoT Telecom eServices — https://eservices.dot.gov.in/equipment-type-approval-eta
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: ETA "required for the import, sale, and use" of delicensed-band devices; self-declaration; exceptions: radar, jammers, drones, satellite; apply on Saral Sanchar.

[S16] Office Memorandum: Issuance of Equipment Type Approval (ETA) for License-Exempt Wireless Equipment Devices — WPC, DoT — https://eservices.dot.gov.in/sites/default/files/2024-11/Issuance%20of%20Equipment%20Type%20Approval%20%28ETA%29%20forLicense-Exempt.pdf
     Published/updated: 2024-09-09 · Accessed: 2026-11-15 · Tier: A
     Supports: All licence-exempt devices get ETA on self-declaration via Saral Sanchar; ETA holders must obtain DGFT clearances; addressed to DGFT and Customs.

[S17] Compendium of Orders/Circulars/Guidelines on import licensing from WPC Wing — WPC, DoT — https://eservices.dot.gov.in/sites/default/files/circular-notifications/Compendium%20of%20Orders%20related%20import%20licence%20-signed%20copy%20060722.pdf
     Published/updated: 2022-07-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Notification 71 (1953); self-declaration ETA plus import undertaking for "Free" items; scrutiny ETA plus licence for "Restricted" items; no licence for antennas, cables or batteries; licence for RF amplifiers; 26 Feb 2019 O.M.; undertaking template for "subsequent importers/users".

[S18] ETA (Self-Declaration) — List of Issued ETA — Saral Sanchar, DoT — https://saralsanchar.gov.in/wpc_eta_report.php
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: Public list of issued self-declaration ETAs searchable by ETA number and equipment category; import-undertaking lookup.

[S19] Saral Sanchar portal home — DoT — https://saralsanchar.gov.in/
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: Applicants "broadly" Indian entities (company, LLP, organisation); new Telegraph-Act applications stopped; authorisation portal from 25.06.2026.

[S20] Import License — DoT Telecom eServices — https://eservices.dot.gov.in/import-license
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: "Import License can be granted to any entity registered in India and holding valid permission granted by DoT".

[S21] Dealer / Non-Dealer Possession License — DoT Telecom eServices — https://eservices.dot.gov.in/dealer-possession-license
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: DPL/NDPL applications, including renewals, stopped from 03.07.2026.

[S22] Telecommunications (Amateur Services) Rules, 2024 (G.S.R. 675(E)) — DoT — https://eservices.dot.gov.in/sites/default/files/circular-notifications/amateur-services-rules-2024.pdf
     Published/updated: 2024-10-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Supersedes the 1978 rules; ASOC categories; eligibility; fees; bands "as specified by the Central Government"; no separate import authorisation; Annexure A operating conditions.

[S23] Frequently Asked Questions on the Telecommunication (Amateur Service) Rules, 2024 — WPC, DoT — https://www.dot.gov.in/static/uploads/2025/07/7b38afa21be8a82fa4509afeba130ab2.pdf
     Published/updated: 2024-12-05 · Accessed: 2026-11-15 · Tier: A
     Supports: Temporary operation away from home location (≤90 days, not in restricted areas); 40% pass; Morse 8 wpm for General.

[S24] O.M. — Extension for Amateur/HAM migration on Saral Sanchar portal — WPC, DoT — https://www.dot.gov.in/static/uploads/2026/02/f310aed1dae7179d7fa9f43ee90ec390.pdf
     Published/updated: 2026-01-05 · Accessed: 2026-11-15 · Tier: A
     Supports: Migration deadline extended to 15.06.2026.

[S25] Use of Low Power and Very Low Power WAS including RLAN in Lower 6 GHz Band (Exemption from Licensing Requirement) Rules, 2026 (G.S.R. 47(E)) — DoT — https://www.dot.gov.in/static/uploads/2026/02/88f0ac8c74eb6f6907934d17d0015ab5.pdf
     Published/updated: 2026-01-20 · Accessed: 2026-11-15 · Tier: A
     Supports: Made under the 1885 and 1933 Acts; "Communication with and control of drones and unmanned aerial systems shall be prohibited".

[S26] Use of On Board Unit for C-V2X in the 5.9 GHz band (Exemption from Licensing Requirements) Rules, 2026 (G.S.R. 466(E)) — DoT — https://www.dot.gov.in/static/uploads/2026/06/e57098ec9d7015e859c1b98d6e3fadad.pdf
     Published/updated: 2026-06-10 · Accessed: 2026-11-15 · Tier: A
     Supports: New exemption still made under sections 4 and 7 of the 1885 Act and sections 4 and 10 of the 1933 Act.

[S27] Telecommunications (Framework to Notify Standards, Conformity Assessment and Certification) Rules, 2025 (G.S.R. 315(E)) — DoT — https://www.dot.gov.in/static/uploads/2026/10/cf0f88a1c2283495a139eb787b32e536.pdf
     Published/updated: 2025-05-16 · Accessed: 2026-11-15 · Tier: A
     Supports: Supersedes Telegraph Rules 528–537 (testing and certification), keeping existing standards and exemptions.

[S28] Unlicensed Spectrum policy brief — Centre for Internet and Society (India) — https://cis-india.org/telecom/unlicensed-spectrum-brief.pdf
     Published/updated: undated (c. 2012) · Accessed: 2026-11-15 · Tier: B
     Supports: Pre-2018 regime: 865–867 MHz at 1 W/4 W ERP with 200 kHz carrier bandwidth; 5725–5825 MHz indoor-only at 200 mW EIRP; 5825–5875 MHz at 1 W/4 W.

[S29] Firmware Options — ExpressLRS — https://www.expresslrs.org/quick-start/firmware-options/
     Published/updated: 2024-01-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Domains AU_915, EU_868, IN_866, FCC_915, ISM_2400, EU_CE_2400; "enable whatever regulatory domain you are in".

[S30] The Web UI — ExpressLRS — https://www.expresslrs.org/quick-start/webui/
     Published/updated: 2026-05-26 · Accessed: 2026-11-15 · Tier: A
     Supports: Regulatory Domain field "only applies to the 900MHz system"; EU_CE is compile-time.

[S31] FHSS.cpp (master) — ExpressLRS source — https://raw.githubusercontent.com/ExpressLRS/ExpressLRS/master/src/lib/FHSS/FHSS.cpp
     Published/updated: master branch as of access · Accessed: 2026-11-15 · Tier: A
     Supports: Domain frequency tables (IN866 865.375–866.950 MHz, 4 channels; others as in Table E; ISM2G4/CE_LBT 2400.4–2479.4 MHz, 80 channels).

[S32] common.cpp (master) — ExpressLRS source — https://raw.githubusercontent.com/ExpressLRS/ExpressLRS/master/src/src/common.cpp
     Published/updated: master branch as of access · Accessed: 2026-11-15 · Tier: A
     Supports: 900 MHz LoRa modes at 500 kHz bandwidth (SX127x, LR1121, LR2021); intervals 1,000–40,000 µs; Dual modes combine 900 MHz and 2.4 GHz.

[S33] ExpressLRS releases — GitHub (via API listing) — https://api.github.com/repos/ExpressLRS/ExpressLRS/releases?per_page=30
     Published/updated: 4.0.0 2026-02-06; 4.0.1 2026-05-12; 4.1.0 2026-07-17 · Accessed: 2026-11-15 · Tier: A
     Supports: 4.0 incompatible with 3.x and erased Web-UI domain overrides; 4.0.1 restored the sub-GHz domain option; 4.1.0 shows the domain in the Lua version string.

[S34] FAQ — ExpressLRS — https://www.expresslrs.org/faq/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Gear must share band, major version, binding phrase and options "(e.g. Regulatory Domain)".

[S35] Meet the new ExpressLRS Lua scripts — ExpressLRS blog — https://www.expresslrs.org/blog/2026/11/08/meet-the-new-expresslrs-lua-scripts/
     Published/updated: 2026-11-08 · Accessed: 2026-11-15 · Tier: A
     Supports: VTX widget shows and sets band, channel, power and pit mode.

[S36] VTX (vtxtable) — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/VTX
     Published/updated: undated (current docs) · Accessed: 2026-11-15 · Tier: A
     Supports: Band A/B/E/F/R frequencies; entries blocked by setting 0 (German 5725–5875 MHz example); power levels may be omitted "for compliance with local laws".

[S37] DJI O4 Air Unit Pro specs — DJI — https://www.dji.com/o4-air-unit/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 5.170–5.250 and 5.725–5.850 GHz; EIRP by region; manual channel centres; "Operating frequency allowed varies among countries and regions".

[S38] DJI Goggles 3 specs — DJI — https://www.dji.com/goggles-3/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: With Avata 2: 2.4000–2.4835, 5.150–5.250 and 5.725–5.850 GHz; 2.4 GHz <33 dBm (FCC).

[S39] DJI Goggles 3 FAQ — DJI — https://www.dji.com/goggles-3/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Some countries prohibit 5.1 or 5.8 GHz, and some allow 5.1 GHz only indoors.

[S40] VTX General — HDZero documents — https://docs.hd-zero.com/vtx-general.html
     Published/updated: undated (page edited 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: R1–R8, E1, F1, F2, F4 (+L1–L8 if unlocked); 25/200 mW; pit and low-power modes; VTX tables in firmware.

[S41] HDZero VTX Products summary — HDZero documents — https://docs.hd-zero.com/vtx-summary.html
     Published/updated: undated (edited 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: Freestyle V2 "25mW, 200mW (500mW, 900mW with HAM license unlock)".

[S42] Goggles operation — HDZero documents — https://docs.hd-zero.com/goggles-operation.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Scan channels; low-band frequencies 5362–5621 MHz.

[S43] Walksnail Avatar HD VTX V2 — CaddxFPV (Walksnail) — https://www.caddxfpv.com/products/walksnail-avatar-hd-vtx-v2-only
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 5.725–5.850 GHz; EIRP FCC <30, CE <14, SRRC <20, MIC <25 dBm; 8 channels.

[S44] Walksnail Avatar HD Goggles X User Manual v1.2 — Walksnail — https://cdn.shopify.com/s/files/1/0036/3921/4169/files/Goggles_X_User_Manual_EN_V1.2.pdf?v=1715932778
     Published/updated: 2024-05 (file) · Accessed: 2026-11-15 (read by OCR) · Tier: A
     Supports: FCC and CE/SRRC channel tables; 20 MHz per channel; amateur licence "may be needed" for FCC channels 1, 2, 6 and 7.

[S45] Walksnail Ascent Lite Kit — CaddxFPV — https://www.caddxfpv.com/products/walksnail-ascent-lite-kit
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 5.730–5.815 GHz; FCC/SRRC <20 dBm, CE <14 dBm; 3 channels.

[S46] Walksnail Ascent FPV Goggles — CaddxFPV — https://www.caddxfpv.com/products/walksnail-ascent-goggles
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 5.7385–5.8065 GHz; 4 channels; FCC/SRRC <20 dBm, CE <14 dBm.

[S47] TBS Crossfire manual — Team BlackSheep — https://www.team-blacksheep.com/tbs-crossfire-manual.pdf
     Published/updated: 2022-08-08 (revision) · Accessed: 2026-11-15 · Tier: A
     Supports: 868 mode 860–885 MHz; 915 mode 902–928 MHz; TX 10 mW–2 W; Region 3 mapped to 915 MHz; VTX CE region 25 mW with blocked channels; FCC/AU 1 W.

[S48] TBS Tracer manual — Team BlackSheep — https://www.team-blacksheep.com/tbs-tracer-manual.pdf
     Published/updated: 2022-08-08 (revision) · Accessed: 2026-11-15 · Tier: A
     Supports: 2.4 GHz; 25–100 mW selectable.

[S49] DJI O4 Air Unit Pro review — Oscar Liang — https://oscarliang.com/dji-o4-air-unit-pro/
     Published/updated: 2025-01-09 / 2026-10-22 · Accessed: 2026-11-15 · Tier: B
     Supports: Power options to 1,200 mW (FCC); CE limited to 25 mW at 5.8 GHz and 100 mW at 5.2 GHz in Auto only.

[S50] How to set up DJI O4 Pro — Oscar Liang — https://oscarliang.com/how-to-setup-dji-o4-pro/
     Published/updated: 2025-01-28 / 2026-08-02 · Accessed: 2026-11-15 · Tier: B
     Supports: CE vs FCC channel counts; "ham_cfg_support" unlock file; Race Mode aligned to race band.

[S51] Enable FCC mode on DJI FPV System and Avata 2 — Oscar Liang — https://oscarliang.com/dji-fpv-system-fcc-700mw/
     Published/updated: 2020-03-15 / 2024-04-30 · Accessed: 2026-11-15 · Tier: B
     Supports: Firmware updates reset the region default; channel counts by mode.

[S52] FPV channels — Oscar Liang — https://oscarliang.com/fpv-channels/
     Published/updated: 2026-09-23 / 2026-09-25 · Accessed: 2026-11-15 · Tier: B
     Supports: Bandwidths: analog 30 MHz, DJI/Avatar 20/40 MHz, HDZero 27 MHz; "restricted to approximately 5725–5866 MHz" plan; Wi-Fi overlap.

[S53] Video transmitter guide — Oscar Liang — https://oscarliang.com/video-transmitter/
     Published/updated: 2024-05-05 / 2026-08-03 · Accessed: 2026-11-15 · Tier: B
     Supports: 25 mW can exceed 1 km; races require 25 mW; digital channels near Raceband.

[S54] The different frequencies for FPV — Oscar Liang — https://oscarliang.com/fpv-frequency/
     Published/updated: 2019-01-27 / 2026-07-10 · Accessed: 2026-11-15 · Tier: B
     Supports: 1.2/1.3 GHz is close to GPS and can make GPS unusable; 3.3 GHz illegal in many countries.

[S55] 1.2 GHz FPV guide — Oscar Liang — https://oscarliang.com/1-2ghz-fpv-guide/
     Published/updated: 2019-02-14 / 2023-02-25 · Accessed: 2026-11-15 · Tier: B
     Supports: Common 1.2/1.3 GHz channels from 1080 to 1360 MHz.

[S56] ExpressLRS setup guide — Oscar Liang — https://oscarliang.com/setup-expresslrs-2-4ghz/
     Published/updated: 2026-05-10 / 2026-10-17 · Accessed: 2026-11-15 · Tier: B
     Supports: Domain choice (EU = LBT, rest = ISM); TX power options 25 mW–1 W; LBT capped at 100 mW; `get expresslrs` for SPI receivers.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (no review yet) | — | — |
| v1 | v1 critical-claims check (2026-11-15) | Checked against primary texts: K1–K8, K12, K14–K20, K27 and the Beginner summary legal and money claims (G.S.R. 45(E), 1047(E), 1048(E), 853(E), 347(E); NFAP-2025 Annexure-1 still lists them; S.O. 3368(E); G.S.R. 592(E) incl. rule 10; Act Third Schedule penalties; ETA page; DPL stop from 3 Jul 2026; authorisation fees; ASOC rules; ELRS release dates). All confirmed as written. A web search found no 2025–26 amendment to the 2.4 GHz, 5 GHz, 865–868 or 433 MHz rules. Not re-checked (vendor or derived, left as labelled): K9–K10, K21–K26, K29. Note: the ETA page excludes drones from self-declaration ETA (K19 already says so). | Low | 3 small precision fixes (K14, K17 and §3.1, K27); no factual errors found |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K15: possession authorisation in force from 23 Jun 2026 (S.O. 3368(E)) | confirmed | Nothing. Gazette text re-read: s.3(1) and 3(6) in force 23 Jun 2026 | [S12] |
| K17: G.S.R. 592(E), 8 Jul 2026; eligible applicants; rule 10 exemptions incl. exemption holders and ASOC holders | confirmed | Nothing. Rule 4(2)(a)–(d) and rule 10(a)–(f) match | [S13] |
| K18: penalty ₹50,000 first, ₹2 lakh each later, for possession without authorisation or exemption | confirmed | Nothing. Third Schedule item 1(a) re-read. Adjudication status still unverified | [S9] |
| K14: 6 GHz bans drone control and communication | corrected | Rule number was wrong. The ban is rule 5(3) (Operational restrictions), not rule 3(3). Wording and date unchanged | [S25] |
| K1: 2.4 GHz exemption, 1 W output in 10 MHz spread, 4 W ERP, 5 m above rooftop | confirmed | Nothing. Table re-read; the exemption also applies only on a non-interference, non-protection, shared basis | [S3] |
| K2/K3: any-purpose SRD, 10 mW e.i.r.p. at 2400–2483.5 and 25 mW at 5725–5875 MHz | confirmed | Nothing. Table IX rows 12 and 13 re-read; 27 MHz model control 100 mW, no duty-cycle limit also holds | [S5] |
| K4/K5: G.S.R. 1048(E) 5725–5875 MHz limits (1 W conducted, PSD 30 dBm/500 kHz, 500 kHz bandwidth, −17/−27 dBm/MHz) | confirmed | Nothing. Para (v), rule 4 and the 23 dBi point-to-point clause re-read | [S4] |
| K8/K10: G.S.R. 853(E) Table I, 25 mW e.r.p., 1% duty, FHSS ≤50 kHz on ≥58 channels | confirmed | Nothing | [S1] |
| K9/K29: ExpressLRS IN866 and 2.4 GHz frequency tables | confirmed | Nothing. Master source re-read: IN866 865.375–866.950 MHz, 4 channels; ISM2G4 2400.4–2479.4 MHz, 80 channels | [S31] |
| K28: ExpressLRS 4.0.0, 4.0.1, 4.1.0 dates and "latest" | confirmed | Added that 4.1.0 is still the latest stable on 27 Nov 2026, and that 3.6.4 (8 Jun 2026) exists | [S33] |
| K19: ETA needed; self-declaration for all except radar, jammers, drones, satellite | confirmed | Nothing. DoT page re-read | [S15] |
| Dealer Possession Licence applications stopped from 3 Jul 2026; authorisation applications open 6 Aug 2026 | confirmed | Nothing. Page also shows a 30 Nov 2026 portal-migration notice for NCCS (not relevant to FPV) | [S21][S14] |
| Authorisation fees ₹1,000 / ₹10,000 / ₹2,000 | confirmed | Nothing | [S14] |
| K27: ASOC age ≥12, 40% pass, exam fee ₹100, General ₹1,000 (20 years) or ₹2,000 (lifetime), Morse level set by Government | confirmed | Nothing. The Gazette's recital calls the draft "Amateur Station Operator Rules" but the short title is "Amateur Services" Rules, 2024, as the dossier says | [S22] |
| K24: DJI O4 Air Unit bands and EIRP (5.8 GHz <33 FCC, <14 CE, <30 SRRC dBm; 5.1 GHz <23 dBm CE) | confirmed | Nothing. DJI's page lists the figures for the Air Unit family; the source title says "Pro" but the URL is the family page | [S37] |
| K25: DJI O4 Pro manual power 25–1,200 mW in FCC; CE 25 mW at 5.8 GHz, 100 mW at 5.2 GHz in Auto only | confirmed | Stays PROBABLE (one Tier B source; review page updated 27 Nov 2026) | [S49] |
| K26: HDZero channels and 25/200 mW; 500/900 mW with HAM unlock | confirmed | Nothing | [S40][S41] |
| Any 2025–26 change to the exemption rules for 2.4/5 GHz, 865–868 and 433 MHz (volatile) | uncertain | No change found in a fresh web search on 27 Nov 2026; the only recent related item is a March 2026 public notice on re-certifying devices for the new 6 GHz band. Not an official statement of "no change" | [S25] |
| K21–K23, K30: channel and Walksnail tables; TBS Region 3 advice | uncertain | Not re-fetched this pass (vendor PDFs; derived arithmetic). Left as labelled | [S36][S44][S47] |
