# Beginner FPV kits, whoops and quads on sale in late 2026

- **Topic ID:** beginner-products-2026
- **Part:** E. Choosing your path
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

In November 2026 a beginner can start FPV with three kinds of product. A **ready-to-fly (RTF) kit** puts a small drone, a radio and goggles in one box. A **bind-and-fly (BNF) tiny whoop** is a 16–60 g drone with its propellers inside protective rings ("ducts"); you pair it with your own radio and goggles. Later, a **sub-250 g 2–3.5-inch digital quad** is the usual tool for outdoor scenic flying. On makers' own stores an analog whoop costs about US$100 (≈₹9,400) and a whoop or small cinewhoop with a DJI O4 camera costs US$205–365 (≈₹19,300–34,400). Those prices exclude goggles, radio, shipping and Indian taxes.

Three 2026 changes matter. **ExpressLRS 4.0** (February 2026), the latest version of the radio-control link most FPV drones use, cannot talk to version 3.x, which almost every whoop and kit radio still ships with, so the radio and the drone must run the same major version. DJI's **O4 Wide** camera (June 2026) is replacing the original O4 on new whoops. And "Walksnail" now means two incompatible systems: **Avatar** and the cheaper **Ascent**.

In India, current whoops are hard to find. On 15 November 2026 Zbotic listed five BetaFPV drones and kits at ₹12,968–49,063, but only one was in stock (by 27 November the Aquila20 kit was back in stock too, so two), and Robu listed none. Most models here can only be had by importing (for legality, see india-import-customs). Avoid kits with toy or FrSky radios; buy a standard ExpressLRS radio you can keep.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | ExpressLRS 4.0.0 release date | 6 Feb 2026 (4.0.1 on 12 May 2026; 4.1.0 on 17 Jul 2026) | VERIFIED | [S1][S4] | 2026-11 |
| K2 | ELRS 4.x links to ELRS 3.x, 2.x or 1.x devices | No. Major versions are not cross-compatible over the air; radio and receiver must both be on 4.x or both on 3.x | VERIFIED | [S1][S4] | 2026-11 |
| K3 | ELRS 4.x supports STM32-based ELRS hardware | No. Support was removed (e.g., Happymodel PP receivers, R9M, Ghost); the official target list gives the PP receiver a maximum version of 4.0.0 | VERIFIED | [S1][S3][S4] | 2026-11 |
| K4 | ELRS 3.x is still maintained | Yes. 3.6.4 was released on 8 Jun 2026 | VERIFIED | [S1] | 2026-11 |
| K5 | Betaflight support for ELRS 4 on SPI receivers (built into the flight controller) | Added in Betaflight 2026.6.1 (2 Aug 2026). ELRS v3 stays the default; v4 needs a firmware build with the USE_ELRSV4 option | VERIFIED | [S2][S5] | 2026-11 |
| K6 | ELRS firmware on current BetaFPV whoops as shipped | 3.5.6, on a serial (UART) receiver (Air65 II, Meteor75 Pro II, Meteor75 Pro P1, Pavo Pico II, Pavo20 Pro II) | VERIFIED | [S9][S31][S32][S34][S36][S37] | 2026-11 |
| K7 | BetaFPV's on-board "AIO" receiver can run ELRS 4.x | Yes. The official ELRS target list has no maximum version for this ESP8285 target | VERIFIED | [S3] | 2026-11 |
| K8 | EMAX Tinyhawk III Plus and Tinyhawk Lite / Lite Adventure receiver type | SPI ELRS, built into an STM32F411 flight controller | VERIFIED | [S14][S17] | 2026-11 |
| K9 | Firmware BetaFPV publishes for its LiteRadio kit radios | FrSky, ELRS 2 and ELRS 3 only; the latest configurator release (13 Aug 2025) mentions no ELRS 4 | VERIFIED | [S6][S12] | 2026-11 |
| K10 | DJI O4 Wide Air Unit weight and field of view | 13.3 g including camera; 159° FOV (4:3, Wide, EIS off) | VERIFIED | [S23][S26] | 2026-11 |
| K11 | Original DJI O4 Air Unit weight | 8.2 g including camera, without the lens mount (9.2 g with it, per DJI) | VERIFIED | [S23][S24] | 2026-11 |
| K12 | Original DJI O4 Air Unit production status | Reportedly stopped; to be replaced by the O4 Wide once stock runs out. Still only Oscar Liang's report on 27 Nov; DJI has not said so, and the original O4 was still in stock at Zbotic on 15 Nov | UNCERTAIN | [S26][S40] | 2026-11-27 |
| K13 | Walksnail Ascent compatibility with Walksnail Avatar | Not compatible; Ascent goggles work only with Ascent transmitters | VERIFIED | [S19] | 2026-11 |
| K14 | BetaFPV P1 (ArtLynk) air unit | 6.8 g; 1080p at 60 fps; about 60 ms latency; US$37.99 | VERIFIED | [S12][S34] | 2026-11 |
| K15 | Air65 II weight without battery | 16.6–17.8 g, depending on version | VERIFIED | [S9][S31] | 2026-01 |
| K16 | Meteor75 Pro II O4 (O4 Wide) with a 1S 580 mAh pack | 56.3 g all-up; 4:00–4:30 min in an independent test vs 5:00 min claimed | PROBABLE | [S9][S33] | 2026-07 |
| K17 | BetaFPV Aquila20 FPV Kit | US$258.99; 122 g take-off weight; ~10 min; LiteRadio 4 SE radio on ELRS V3; does not run Betaflight | VERIFIED | [S7][S8][S29] | 2026-11 |
| K18 | Kits still listed with a FrSky D8 radio | EMAX Tinyhawk III RTF (E8 radio, FrSky D8) and Tinyhawk II RTF (E6 radio, FrSky D8) on EMAX's US store | VERIFIED | [S14] | 2026-11 |
| K19 | Kits still listed with a proprietary (toy) radio protocol | EMAX EZ Pilot RTF (proprietary); NewBeeDrone VRDrone RTF V2.5 (BeeSign) | VERIFIED | [S14][S20] | 2026-11 |
| K20 | BetaFPV kits that bundled a FrSky D8 LiteRadio | Cetus, Cetus Pro, Cetus Lite and the Cetus X "Cetus FC" version; all sold out on BetaFPV's store | VERIFIED | [S7][S11] | 2026-11 |
| K21 | DeepSpace Seeker3 (3-inch, DJI O4 Pro) weight | 178 g without battery; 245 g with a 67 g 4S 720 mAh LiHV pack | PROBABLE | [S38] | 2025-11 |
| K22 | HGLRC Talon Pro 3-inch cinewhoop all-up weight | 425.6 g with a 6S 1,100 mAh pack; not a sub-250 g drone | PROBABLE | [S39] | 2026-07 |
| K23 | Zbotic price and stock, BetaFPV Pavo20 Pro II (O4 Pro) | ₹49,063.22 incl. 18% GST (₹41,579 + GST); in stock | VERIFIED | [S40] | 2026-11-15 |
| K24 | Zbotic price and stock, BetaFPV Air75 II | ₹14,809 incl. 18% GST; out of stock | VERIFIED | [S40] | 2026-11-15 |
| K25 | Zbotic price and stock, BetaFPV Aquila20 FPV Kit | ₹38,848.95 incl. 5% GST; out of stock on 15 Nov, but **in stock on 27 Nov** | VERIFIED | [S40] | 2026-11-27 |
| K26 | Zbotic warranty | At least 15 days from shipment against manufacturing defects, unless the product page says otherwise | VERIFIED | [S41] | 2026-11 |
| K27 | BetaFPV direct-purchase warranty | 30-day manufacturer-defect warranty | VERIFIED | [S13] | 2026-11 |
| K28 | BetaFPV shipping of stand-alone batteries to India | Not shipped; India is on BetaFPV's battery-restricted list. Whether a drone or kit with batteries packed in the box ships to India is UNCERTAIN: the policy only says batteries are restricted. Expedited shipping was suspended; standard post takes 12–30 days | VERIFIED (stand-alone packs); UNCERTAIN (kits) | [S13] | 2026-11-27 |
| K29 | Countries EMAX's US store ships to | United States and Canada only (policy effective 4 Aug 2026) | VERIFIED | [S15] | 2026-11 |
| K30 | Exchange rate used for ₹ conversions | ₹94.24 per US$ (ECB reference rates of 13 Nov 2026: EUR/USD 1.1052, EUR/INR 104.1575) | VERIFIED | [S44] | 2026-11-13 |

## 3. Detailed findings

### 3.1 What "on sale in November 2026" means here, and how this list was built

This is a dated snapshot taken on **15 November 2026**. Product status, variants and US-dollar prices come from manufacturers' own stores (BetaFPV, EMAX, CaddxFPV/Walksnail, HGLRC, GEPRC, Happymodel, NewBeeDrone) [S7][S14][S16][S18][S19][S20][S21][S22]. Weights and flight times come from the makers. Where possible they are checked against Oscar Liang's hands-on reviews, which often measure lower flight times than the makers claim [S31][S32][S33][S34][S36][S37][S38][S39]. Indian availability comes from the retailers' own pages on the same day [S40][S42][S43]. US$ prices are converted at ₹94.24/US$, the ECB cross rate for 13 November 2026 [S44]. The converted figure is **not** a landed cost: shipping, customs duty and GST are extra and belong to india-prices-taxes-landed-cost.

Some products are out of scope here: goggle drones such as DJI Avata 2 and Neo 2 (goggle-drones-and-dji-route), brand reputations (brand-landscape-reviews), import legality (india-import-customs) and flight modes (flight-modes-across-ecosystems).

**Limits of the snapshot.** The session's web-search budget ran out partway through, so retailer coverage is limited to sites reached directly. Quadkart.in showed a bot-verification page and was not assessed. Amazon.in and Flipkart were not checked. "Not found" in the tables therefore means "not found at the Indian retailers checked", not "unavailable anywhere in India".

### 3.2 Which models are current for each video system?

**Analog** is the cheapest and lowest-latency system, with the poorest image. The 2026 BetaFPV line was refreshed:
- **Air65 II** and **Air75 II** (late January 2026), each in Freestyle, Racing and Champion versions. They weigh 16.6–17.8 g and 20.2–21.3 g without a battery [S9][S31].
- **Meteor65 Pro II** and **Meteor75 Pro II** (September 2026) [S9][S32].

Oscar Liang still rates the Air65 as the best all-round 65 mm whoop and the Air75 as the 75 mm pick [S27]. For beginners he suggests the Air65 II **Freestyle** version, the gentlest of the three [S28].

Other analog BNF options:
- Happymodel **Mobula6 2024 V3** (17.6 g) [S18].
- NewBeeDrone **Hummingbird V4.1** (July 2026, sold in a bundle) [S20]. Oscar calls the V4 a slower, more durable whoop that suits beginners, from a company known for support [S27].
- EMAX **Tinyhawk Nanoscout Pro** (July 2026; 20 g dry, 28.9 g with its 320 mAh pack) [S14].
- EMAX **Tinyhawk Aero** (September 2026). It is a 65 mm racing whoop, and EMAX's own page quotes a reviewer saying it is not a beginner model [S14].
- EMAX's 2023 **Tinyhawk III Plus** is still sold [S14].

At the toy end, the EMAX **Tinyhawk Lite** and **Lite Adventure** use brushed (coreless) motors, which are cheaper and wear out faster than the brushless motors used everywhere else in this list [S14][S17][S27].

**DJI O4 family.** DJI now sells three air units (camera plus video transmitter):
- **O4 Air Unit**, also called O4 Lite: 8.2 g.
- **O4 Wide**: 13.3 g, with the same 1/2-inch sensor and a 159° field of view instead of 117.6°.
- **O4 Air Unit Pro**: 32 g plus antennas, with a 1/1.3-inch sensor.

All three work with DJI Goggles 3, Goggles N3, Goggles 2 and Goggles Integra [S23][S24][S25]. The O4 Wide appeared in late June 2026 [S24][S25]. DroneXL reports that DJI's own support pages say it is not sold in the US [S24]. Oscar Liang puts the whole O4 Wide at about 13.6 g, more than 5 g heavier than the O4 Lite, which hurts 1S whoops. He also reports that the original O4 has stopped production [S26].

New O4 whoops therefore ship with the O4 Wide:
- BetaFPV **Meteor65/75 Pro II O4** (July 2026, US$238.99, or US$79.99 without the air unit) [S9].
- BetaFPV **Pavo Pico II**: its O4 Lite variants are sold out and the O4 Wide variant is in stock [S7][S10].
- Happymodel **Mobula7 O4 Wide** and **Mobula8 O4 Wide**, 2S whoops from August 2026 [S18].
- Flywoo **Flytimes 85** and **Firefly 20PRO/25MINI O4 Wide** [S20].
- GEPRC **DarkStar25 O4 Wide** [S22].

BetaFPV's **Pavo Femto** still uses the O4 Lite [S10].

**Walksnail** is now two systems. **Avatar** is the established HD system (Goggles X and L, Avatar 1S modules). **Ascent** is a budget line launched from late 2025: Ascent HD goggles at US$149, plus Ascent Lite and Lite+ transmitters with 32–35 ms latency. CaddxFPV states plainly that Ascent goggles do not work with Avatar [S19]. The current Ascent whoops are CaddxFPV's:
- **Curve Micro 16** (August 2026, US$129.99).
- **Curve Micro P18** (October 2026, US$149.99).
- **Protos** RTF kit (October 2025, US$359) [S19].

The Curve Micro 16 can be re-fitted with an Avatar 1S module [S19]. Ready-made Avatar whoops are scarce. Flywoo's Firefly 25MINI "Walksnail Pro kit" is listed (US$332.49), and the 20PRO Walksnail version is sold out [S20].

**HDZero** is available on:
- EMAX's **Tinyhawk III Plus HDZero** (RTF US$524.99) [S14].
- **Nanoscout Pro HDZero** (US$269.99; 22.7 g dry) [S14].
- **Tinyhawk Aero HDZero**, on pre-order and expected to ship around 18 November 2026 [S14].
- GEPRC **T-Cube18 HDZero** (2S, US$189.99) [S22].
- Flywoo **Firefly 20PRO/25MINI HDZero** [S20].

For builders, NewBeeDrone sells an **HDZero Whoop V2** bundle of video transmitter (VTX) and camera (US$114.99, listed April 2026) [S20].

**ArtLynk** is a digital protocol built on Artosyn's AR803X chipset. BetaFPV describes it as open to many makers, with KAP providing the core technology [S9][S12]. BetaFPV's **P1** air unit weighs 6.8 g and delivers 1080p at 60 fps with about 60 ms latency. It transmits at up to 200 mW under FCC rules and below 25 mW under CE rules [S12]. Products:
- **Meteor75 Pro P1** BNF (US$129.99) [S7][S9].
- **Aquila20 P1** BNF (US$138.99) [S7][S9].
- Two RTF kits, the **Aquila20 HD** and **Meteor75 Pro HD**, with VR04 HD goggles [S7][S8].
- HGLRC's **Draco** air units and **Talon Lite** 2-inch HD (US$269.99) [S21].

Oscar Liang found the image clearly better than analog. The 50–60 ms latency, however, is noticeable in fast indoor flying [S34][S35]. The P1 air unit and goggles also refuse to pair if one runs V1 firmware and the other V2 [S34].

### 3.3 What receiver and ELRS version does each ship with, and will it bind to a new ELRS 4 radio?

**The rule.** ELRS 4.0.0 (6 February 2026) does not connect over the air to 3.x, 2.x or 1.x. Its release notes say such links "will not connect at all" [S1]. Oscar Liang's explainer agrees: both the transmitter and the receiver must run version 4 [S4]. The 3.x line is still maintained (3.6.4, June 2026), so makers can keep shipping 3.x [S1]. The radio-side settings script, elrs.lua, works with every version back to 2.0 [S1].

**What ships today.** Every whoop and kit with a stated version ships with ELRS 3.x:
- BetaFPV: 3.5.6 on the Air65 II, Meteor75 Pro II, Meteor75 Pro P1, Pavo Pico II and Pavo20 Pro II [S31][S32][S34][S36][S37]. BetaFPV's kits are labelled "ExpressLRS 2.4G V3" [S8].
- CaddxFPV Curve whoops: 3.5.0 [S19].
- Happymodel's 2026 O4 Wide whoops: 3.0.1 by default [S18].
- DeepSpace Seeker3: 3.5.1 [S38].
- HGLRC Talon Pro: 3.6.3 [S39].
- HGLRC Petrel kit: "ELRS 3.0" [S21].
- EMAX does not state the version for its whoops or its E8 radio [S14]. This is an open question.

**Whether a whoop can move to ELRS 4 depends on its receiver type:**
1. **Serial (UART) receiver on an ESP chip.** This covers BetaFPV's on-board "AIO RX", Happymodel's EP-type receiver, EMAX's ESP8285 receiver targets, the generic ESP8285 receivers in quads like the Seeker3, and NewBeeDrone's ESP32-C3 receivers. These can be reflashed to 4.x, because the official target list sets no maximum version for them [S3]. BetaFPV's newer Matrix P1 board explicitly supports Wi-Fi flashing [S35].
2. **SPI receiver.** Here the radio chip is driven directly by Betaflight on the flight controller. EMAX's Tinyhawk III Plus, Tinyhawk Lite and Lite Adventure, and the Nanoscout Pro HDZero, work this way [S14][S17]. Until August 2026 SPI receivers could only run ELRS 3 [S4]. Betaflight 2026.6.1 added SPI ELRS 4 support, but kept v3 as the default; v4 needs a custom build with the USE_ELRSV4 option [S2][S5]. That build will then no longer talk to 3.x radios [S2]. EMAX does not say whether its boards have such builds. Note also that BetaFPV tells Air65 II and Air75 II owners not to flash official Betaflight, because of substitute gyro chips [S9]; this is another reason not to change firmware casually.
3. **STM32-based ELRS receiver** (e.g., Happymodel PP). These can never run 4.x [S1][S3]. This mainly matters for second-hand or old-stock whoops.
4. **Maker-specific firmware.** BetaFPV's Aquila20 does not run Betaflight at all [S29]. Its upgrade path is unknown.

**Kit radios are the weak link.** BetaFPV's LiteRadio 2 SE, 3, 4 and 4 SE are configured only through BetaFPV's own configurator. Its last release (V2.0.1, 13 August 2025) lists FrSky, ELRS2 and ELRS3 firmware and no ELRS 4 [S6]. BetaFPV's LiteRadio 4 page also lists the LiteRadio 4 and 4 SE as "ELRS3" [S12]. A reader comment on Oscar Liang's LiteRadio 4 review says these radios run a closed BetaFPV fork of ELRS. That claim is unverified community input [S30].

**Practical answer for a learner who buys a new radio in late 2026.** If the radio arrives on 4.x and the whoop is on 3.x, they will not bind. There are three fixes:
- **(a)** Flash the radio's ELRS module to 3.x. A reply in the comments under Oscar's ELRS 4 article suggests this as the stop-gap; that is community advice [S4].
- **(b)** Flash the whoop's serial receiver to 4.x [S3].
- **(c)** For SPI whoops, flash a Betaflight 2026.6+ build with ELRS v4 [S2].

The lowest-friction policy for a beginner in late 2026 is to keep every device on 3.x until all of them can move together.

### 3.4 Which bundles include a toy or legacy-protocol radio?

The brief's lead, "FrSky D8 LiteRadio bundles", is **confirmed as history but not as a current BetaFPV product**:
- The **Cetus FPV Kit** and **Cetus Pro FPV Kit** shipped a LiteRadio 2 SE on FrSky D8 [S11].
- The **Cetus Lite** shipped a LiteRadio 1 on FrSky D8 [S11].
- The **Cetus X FPV Kit** "Cetus FC" version used FrSky D8 [S11].

All of them are sold out on BetaFPV's store [S7]. Every BetaFPV kit in stock now bundles an **ELRS** LiteRadio: the 2 SE in the Aquila16, and the 4 SE in the Aquila20, Aquila20 HD and Meteor75 Pro HD [S8]. FrSky radios are still sold on their own: BetaFPV lists the LiteRadio 3 and LiteRadio 2 SE in FrSky versions [S7][S12], and Robu lists FrSky LiteRadios, out of stock [S42].

Kits that **still carry a legacy or toy protocol** (listed as purchasable on 15 November 2026):
- **EMAX Tinyhawk III RTF**. EMAX says the Tinyhawk 3 RTF series uses an E8 radio on FrSky D8; the quad's receiver is SPI FrSky D8/D16 (US$294.99) [S14].
- **EMAX Tinyhawk II RTF**, with an E6 radio on FrSky D8 (US$243.99) [S14].
- **EMAX EZ Pilot RTF**, with a proprietary-protocol controller (US$144.99) [S14].
- **NewBeeDrone VRDrone RTF V2.5**, a brushed toy-class kit whose Beemote V2 uses NewBeeDrone's own BeeSign protocol (US$170.99; US$135.99 in a flash sale) [S20].

None of these radios can fly an ordinary ELRS BNF whoop.

A second tier is **"gamepad" ELRS radios**. These speak ELRS but are limited:
- BetaFPV LiteRadio 2 SE and 4 SE.
- EMAX E8 (ELRS version, up to 100 mW) [S14].
- CaddxFPV Alink (ELRS/CRSF, 100 mW) [S19].
- HGLRC C1 (ELRS 3.0) [S21].

Oscar Liang's view of the LiteRadio 4 is that it has no screen and does not run EdgeTX (the open-source radio software used by RadioMaster and others), and that it is not a radio to grow with. He suggests the RadioMaster Pocket for about US$15 more [S30]. In the Aquila20 kit he found the LiteRadio 4 SE adequate but limited by low power and a non-removable internal antenna [S29]. His beginner-bundle guide pairs an Air65 II with a RadioMaster T8L (US$34.99), not a kit radio. It says the T8L and Pocket will keep working with future ELRS drones [S28].

### 3.5 Which are stocked by Indian retailers, at what ₹ price and with what warranty?

**Zbotic** (zbotic.in) is the only Indian retailer found carrying current BetaFPV whoops [S40]. On 15 November 2026:

| Model | Zbotic price | Stock |
|---|---|---|
| BetaFPV **Pavo20 Pro II** (O4 Pro, ELRS) | ₹49,063 (₹41,579 + 18% GST) | In stock |
| BetaFPV **Air75 II** | ₹14,809 | Out of stock |
| BetaFPV **Meteor65 Pro II** | ₹12,968 | Out of stock |
| BetaFPV **Aquila16** BNF | ₹13,759 | Out of stock |
| BetaFPV **Aquila20 FPV Kit** | ₹38,849 (₹36,999 + 5% GST) | Out of stock on 15 Nov; **in stock on 27 Nov** |

Zbotic also had parts for building or upgrading [S40]:
- **DJI O4 Air Unit**: ₹20,999, in stock.
- **O4 Air Unit Pro**: ₹31,578, in stock.
- **DJI Goggles N3**: ₹38,986, on backorder.
- **Walksnail Avatar Mini 1S kit**: ₹14,174, in stock.
- **Walksnail Goggles L**: ₹31,499, in stock.
- **RadioMaster Pocket (ELRS)**: ₹9,439, in stock.

The listed **EMAX** stock was spares only, including Nanoscout spare motors, with no complete EMAX drones [S40].

**Compared with BetaFPV's own US$ prices**, Zbotic's pre-tax prices are 1.17–1.52 times the dollar price converted at ₹94.24/US$. With GST they are 1.38–1.59 times. For example, an Air75 II at US$99.99 converts to ₹9,423, against Zbotic's ₹12,550 before tax and ₹14,809 with tax [S7][S40][S44]. Zbotic applied **18% GST** to the whoops and **5%** to the Aquila20 kit and the DJI air units. The correct rates are for india-prices-taxes-landed-cost to establish.

**Warranty.** Zbotic gives a minimum 15-day warranty from shipment against manufacturing defects unless a product page states otherwise. Shipping damage must be reported within 5 days, and damage from misuse, soldering or modification is excluded [S41]. For comparison, BetaFPV's warranty on direct purchases is 30 days against manufacturing defects [S13]. EMAX's US store accepts returns only of unopened, unused items within 15 days [S15].

**Other Indian retailers checked:**
- **Robu.in**: its BetaFPV page listed only frames, goggles, LiteRadios and motors, nearly all out of stock. Its EMAX page listed only motors and ESCs. It had no BetaFPV or EMAX whoop or RTF kit [S42].
- **RC Mumbai**: mostly legacy, sold-out FPV items, with no current beginner whoop [S43].
- **Robocraze**: sells RadioMaster radios (Pocket ELRS ₹10,559) but no whoops [S43].
- **ThinkRobotics** and **MakerBazar**: carried no FPV whoops [S43].

### 3.6 Which popular models were discontinued or replaced since 2024?

"Sold out on the maker's own store" does not always mean "discontinued". Where a successor exists, the model is treated as replaced. Status was checked on 15 November 2026 [S7][S14][S19].

- **BetaFPV:**
  - Air65 and Air75 (2023–24 versions): sold out; replaced by the Air65 II and Air75 II in January 2026 [S7][S31].
  - Meteor65 Pro and Meteor75 Pro (2022 versions): sold out; replaced by the Pro II in September 2026 [S7][S32].
  - Meteor65 and Meteor75 Pro O4 (January 2025): sold out; replaced by the Pro II O4 with O4 Wide in July 2026 [S7][S33].
  - Pavo20 Pro: replaced by the Pavo20 Pro II (November 2025) [S7][S37].
  - Pavo Pico: replaced by the Pavo Pico II (September 2025) [S7][S36].
  - Pavo25 V2, Pavo35, Beta95X V3 and every Cetus kit (Cetus, Cetus Pro, Cetus Lite, Cetus X, Cetus X HD): sold out with no direct successor. The Aquila16 and Aquila20 kits now fill the beginner-kit role [S7][S11].
  - VR03 and VR04 analog goggles: sold out as separate items, though still part of some kits [S7].
- **EMAX:**
  - Tinyhawk Lite BNF: sold out, although the Lite RTF is available.
  - Tinyhawk Nanoscout analog RTF: sold out.
  - EZ Pilot Pro RTF: sold out.
  - E8 radio sold separately (both protocols): sold out.
  - Nanohawk X: sold out [S14].
- **DJI:** the original O4 Air Unit (Lite) has reportedly stopped production, with the O4 Wide as its replacement [S26].
- **Walksnail:** Zbotic marks the **Avatar HD Kit V2** "Discontinued" [S40]. The Goggles L + Kit V2 bundle is sold out on CaddxFPV's store [S19].

### 3.7 Which are available from Indian sellers, and which could only be had by importing?

Only **five BetaFPV drones and kits** (the Pavo20 Pro II, Air75 II, Meteor65 Pro II, Aquila16 and Aquila20 FPV Kit) were found on an Indian retailer's site, and **only the Pavo20 Pro II was in stock** on 15 November [S40]. On 27 November the Aquila20 FPV Kit was also in stock; prices were unchanged [S40]. Every other model in the spec table, including all EMAX, Happymodel, NewBeeDrone, CaddxFPV, HGLRC, GEPRC and Flywoo complete drones, was not found at the retailers checked. On the evidence of this snapshot, it would have to be imported. Whether and how that is lawful is for india-import-customs.

Facts relevant to importing, all from the sellers' own pages:
- **BetaFPV** does not ship stand-alone batteries to India. It warns that Indian customs fees are the buyer's responsibility, and it asks Indian buyers for an Aadhaar, PAN or KYC number for customs clearance [S13].
- **EMAX's US store** ships only to the US and Canada [S15]. EMAX's global store lists the same Tinyhawk III Plus analog RTF at US$485.08, against US$314.99 on the US store [S14][S16]. That is about 54% more, before customs.

### 3.8 How small and light are they, and how long do they really fly? (learner questions 2 and 4)

"1S" means a battery with one lithium cell; "4S" means four cells in series. LiHV is a high-voltage lithium-polymer cell.

- **65–75 mm 1S analog whoops** weigh 16–28 g without a battery and about 25–42 g with one [S9][S14][S18]. Makers claim 4–7.5 minutes per pack, and the Meteor75 Pro II claims 10.5 minutes [S9]. Independent tests come in shorter: about 4 minutes for the Air65 II Champion on 320 mAh [S31]. Oscar did not get near the Meteor75 Pro II's claim flying aggressively, and notes it should do better at gentle cruising [S32].
- **1S whoops carrying an O4 Wide** are about 55–58 g all-up, with 3–5 minutes of real flight time [S33]. The 2S O4 whoops (Pavo Pico II, Mobula7/8 O4 Wide, Pavo Femto) are 45–59 g dry and about 81–88 g with a 2S pack [S10][S18][S36].
- **Brushed starter kits** (EMAX Tinyhawk Lite and Lite Adventure, NewBeeDrone VRDrone) are light (37–59 g dry for the EMAX models), but they use motors that wear out sooner [S14][S17][S20][S27].
- **2–2.5-inch digital cinewhoops** are 113–175 g dry. The Pavo20 Pro II measured 168–177 g with a 4S pack [S22][S37].
- **3-inch "sub-250" quads** are under 250 g only with the right battery. The Seeker3 reaches 245 g with a 67 g 4S 720 mAh LiHV pack [S38]. GEPRC claims a take-off weight under 250 g for the DarkStar25 O4 Wide with a 4S 700–850 mAh pack, which is not independently verified [S22]. By contrast, HGLRC's Talon Pro 3-inch weighs 425.6 g on 6S [S39], and GEPRC's Cinelog35 V3 O4 Pro is 280 g before a 6S battery [S22].

### 3.9 What this means for you (mapping to the canonical starter paths)

- **P1 (analog whoop):** the choice most recommended in current reviews is the Air65 II Freestyle or Air75 II [S27][S28], with the Nanoscout Pro and Hummingbird V4.1 as alternatives. Pair it with a standard ExpressLRS radio you can keep using, not a kit gamepad. Oscar Liang's under-US$300 bundle (T8L, VR04 goggles, Air65 II, 5 batteries, charger) totals US$261.95, about ₹24,700, almost the same as the Aquila20 kit (US$258.99), but with a reusable radio and a Betaflight drone [S28][S7][S44].
- **P2 (digital whoop):** the choice depends on the goggles you pick.
  - **DJI O4:** Meteor75 Pro II O4 (O4 Wide), or a 2S Pavo Pico II or Mobula O4 Wide.
  - **Walksnail Ascent:** Curve Micro 16 or P18.
  - **HDZero:** Nanoscout Pro HDZero or Tinyhawk III Plus HDZero.
  - **ArtLynk:** Meteor75 Pro P1. It is cheapest, but its latency is the highest of these systems [S34].
- **P3 (sub-250 g digital quad):** Pavo20 Pro II (the one drone in stock at Zbotic on 15 Nov and 27 Nov), DarkStar25 O4 Wide or Seeker3. Weigh the drone with the battery you will actually fly.
- **RTF kits** are sensible only for the BetaFPV Aquila-class "first hour of flying" experience, and you should expect to replace the radio [S29][S30]. Avoid any kit whose radio is FrSky-only or proprietary (§3.4).

## 4. Data tables

### Table A. Dated spec table: beginner kits, whoops and quads on sale (snapshot 15 Nov 2026)

Notes: weights are without battery → all-up weight (AUW) with the stated pack. "AUW ≈" is computed as maker dry weight plus BetaFPV's published LAVA II battery weight: 1S 320 mAh = 8.2 g, 480 = 12.6 g, 580 = 14.1 g, 680 = 16.2 g; 2S 580 = 29.2 g; 4S 580 = 55 g, 680 = 64.2 g [S12]. "test" means measured by Oscar Liang. "n/s" means not stated by the sources opened. ₹ = US$ × 94.24 (ECB, 13 Nov 2026) [S44], rounded, excluding shipping, duty and GST. "Not found" means not found at Zbotic, Robu, RC Mumbai, Robocraze, ThinkRobotics or MakerBazar on 15 Nov 2026 [S40][S42][S43]. Prices are the maker's own store price unless noted.

| # | Model (maker) · listed | Kind · video system | Size · cells | Dry → AUW (g) | Flight time: claim / test | Receiver · ELRS as shipped | Route to ELRS 4 | Price US$ (≈₹) | Sold in India? (15 Nov 2026) | Src |
|---|---|---|---|---|---|---|---|---|---|---|
| **RTF kits** | | | | | | | | | | |
| A1 | BetaFPV Aquila16 FPV Kit · 2023 | RTF; analog; VR03 goggles; LiteRadio 2 SE (ELRS 3.0) | 86 mm · 1S | 47.1 → 72.5 | 8 min / n/s | Serial ELRS 3.0 | Kit radio has no published ELRS 4 firmware: keep on 3.x | 219.99 (≈20,700) | Kit not found; Zbotic lists the BNF drone ₹13,759, out of stock | [S7][S8][S40] |
| A2 | BetaFPV Aquila20 FPV Kit · Nov 2025 | RTF; analog; VR04; LiteRadio 4 SE (ELRS V3) | 100 mm · 2S | 67.6 → 120.4 (test); 122 (spec) | ~10 min | ELRS V3 (type n/s); BetaFPV firmware, not Betaflight | Unknown; keep on 3.x | 258.99 (≈24,400) | Zbotic ₹38,849, out of stock | [S7][S8][S29][S40] |
| A3 | BetaFPV Aquila20 HD FPV Kit · Dec 2025 | RTF; ArtLynk P1; VR04 HD; LiteRadio 4 SE | 100 mm · 2S | → 127 | ~10 min | ELRS V3 | As A2 | 358.99 (≈33,800) | Not found | [S7][S8] |
| A4 | BetaFPV Meteor75 Pro HD FPV Kit · May 2026 | RTF; ArtLynk P1; VR04 HD; LiteRadio 4 SE | 80.8 mm · 1S | 37.5 → 51.5 | 5.5 min / 4–5 min | Serial ELRS 3.x (3.5.6 on the BNF) | Drone: reflash receiver; kit radio stays on 3.x | 318.99 (≈30,100) | Not found | [S7][S8][S34] |
| A5 | BetaFPV Meteor75 Pro II FPV Kit · Sep 2026 | RTF; analog; VR03; LiteRadio 2 SE | 80 mm · 1S | 28 → 45 | 10.5 min / shorter in test | Serial ELRS 3.0 | As A4 | 208.99, **sold out** | Not found | [S7][S8][S32] |
| A6 | EMAX Tinyhawk Lite RTF · Sep 2025 | RTF; analog; Transporter 2; E8 (ELRS) | 75 mm · 1S, brushed | 37 → n/s | n/s | SPI ELRS (version n/s) | Betaflight 2026.6+ USE_ELRSV4 build, if one exists for the board | 214.99 (≈20,300) | Not found | [S14][S17] |
| A7 | EMAX Tinyhawk Lite Adventure RTF · May 2026 | RTF; analog 0–400 mW; Transporter 2; E8 (ELRS) | 115 mm · 1S, brushed | 59 → n/s | n/s | SPI ELRS | As A6 | 224.99 (≈21,200); RDQ 207.99 | Not found | [S14][S16][S17] |
| A8 | EMAX Tinyhawk III Plus RTF · 2023 | RTF; analog or HDZero; Transporter II or II HD; E8 (ELRS) | 76 mm · 1S | 32.5 (analog), 35.5 (HDZero) → n/s | ~4 min | SPI ELRS | As A6 | 314.99 analog (≈29,700); 524.99 HDZero (≈49,500) | Not found | [S14] |
| A9 | CaddxFPV Protos RTF · Oct 2025 | RTF; Walksnail Ascent Lite; Ascent goggles; Alink (ELRS) | 78 mm (1.6") · 2S Li-ion 840 mAh | 104.4 (with or without battery n/s) | 8.5 min | ESP8285 ELRS (serial) | Receiver reflashable; Alink route unknown | 359.00 (≈33,800) | Not found | [S19] |
| A10 | HGLRC Petrel 75 Whoop RTF · Sep 2024 | RTF; analog; VR100 goggles; C1 radio (ELRS 3.0) | 75 mm · 1S 550 mAh | 27 → n/s | n/s | ELRS 3.0 | Unknown | 289.99 (≈27,300) | Not found | [S21] |
| **Kits with legacy or toy radios (still listed)** | | | | | | | | | | |
| A11 | EMAX Tinyhawk III RTF · 2021 | RTF; analog; E8 radio on **FrSky D8** | 76 mm · 1S | 32 → n/s | n/s | SPI FrSky D8/D16 | Not ELRS: dead end | 294.99 | Not found | [S14] |
| A12 | EMAX Tinyhawk II RTF · 2020 | RTF; analog; E6 radio on **FrSky D8** | n/s · 1S/2S | n/s | n/s | SPI FrSky D8 | Not ELRS | 243.99 | Not found | [S14] |
| A13 | EMAX EZ Pilot RTF · 2020 | RTF; analog; **proprietary** controller | n/s · 1S 450 mAh | n/s | ~4 min | Proprietary | Not ELRS | 144.99 | Not found | [S14] |
| A14 | NewBeeDrone VRDrone RTF V2.5 · 2024 | RTF; analog monitor goggles; Beemote V2 (**BeeSign**) | n/s · 1S, brushed | n/s | n/s | BeeSign (proprietary) | Not ELRS | 170.99 (135.99 sale) | Not found | [S20] |
| **Analog BNF whoops** | | | | | | | | | | |
| W1 | BetaFPV Air65 II (Freestyle/Racing/Champion) · Jan 2026 | BNF; analog 25–400 mW | 65 mm · 1S | 16.6–17.8 → ≈25–26 (320 mAh) | 4:30–5:00 / ~4 min (Champion) | Serial ELRS (ESP8285 AIO RX), 3.5.6 | Reflash receiver | 99.99–104.99 (≈9,400–9,900) | Not found | [S9][S31][S3] |
| W2 | BetaFPV Air75 II · Jan 2026 | BNF; analog | 75 mm · 1S | 20.2–21.3 → ≈33–34 (480) | 6:50–7:30 / n/s | Serial ELRS 3.x | Reflash receiver | 99.99–104.99 (≈9,400–9,900) | Zbotic ₹14,809, out of stock | [S9][S40] |
| W3 | BetaFPV Meteor65 Pro II · Sep 2026 | BNF; analog | 70 mm · 1S | 22.6 → ≈35 (480) | 5:50 / n/s | Serial ELRS 3.x | Reflash receiver | 99.99 (≈9,400) | Zbotic ₹12,968, out of stock | [S9][S40] |
| W4 | BetaFPV Meteor75 Pro II · Sep 2026 | BNF; analog | 80 mm · 1S | 27.98 (spec), 28.2 (test) → 40.9 (480, test) | 10:30 (580) / well short when flown hard | Serial ELRS 3.5.6 | Reflash receiver | 99.99 (≈9,400) | Not found | [S9][S32] |
| W5 | Happymodel Mobula6 2024 V3 · Dec 2025 | BNF; analog 400 mW | 65 mm · 1S | 17.6 → n/s | n/s | Serial ELRS (EP1/EP2 target) | Reflash receiver | n/s | Not found | [S18][S3] |
| W6 | NewBeeDrone Hummingbird V4.1 · Jul 2026 | BNF; analog 400 mW | 65 mm frame · 1S (NX69) | n/s | n/s | ELRS 2.4 GHz (type n/s) | n/s | 259.99 bundle (drone, 4 packs, charger, spares) (≈24,500) | Not found | [S20][S27] |
| W7 | EMAX Tinyhawk Nanoscout Pro (analog) · Jul 2026 | BNF; analog 25–400 mW | 65 mm · 1S | 20 → 28.9 (320) | ~4 min hover | Serial ELRS | Serial: reflash likely; target not confirmed | 129.99 (≈12,300) | Not found (Zbotic sells its spare motors) | [S14][S40] |
| W8 | EMAX Tinyhawk Aero (analog) · Sep 2026 | BNF; analog 400 mW; racing-oriented | 65 mm · 1S (EM2.0) | 16.3 (lightest version) → n/s | 4:48–5:07 hover | ELRS (type n/s) | n/s | 130–132 (≈12,300) | Not found | [S14] |
| **Digital whoops: DJI O4 family** (needs DJI Goggles 3, N3, 2 or Integra [S23]) | | | | | | | | | | |
| H1 | BetaFPV Meteor75 Pro II O4 · Jul 2026 | BNF; **O4 Wide** | 80 mm · 1S | 41.5 (spec), 42.2 (test) → 56.3 (580, test) | 5:00 / 4:00–4:30 | Serial ELRS 3.x | Reflash receiver | 238.99 (≈22,500); 79.99 without air unit | Not found | [S9][S33] |
| H2 | BetaFPV Meteor65 Pro II O4 · Jul 2026 | BNF; O4 Wide | 70 mm · 1S | 36.2 → ≈48.8 (480) | 4:05 / n/s | Serial ELRS 3.x | Reflash receiver | 238.99 (≈22,500) | Not found | [S9] |
| H3 | BetaFPV Pavo Pico II · Sep 2025 | BNF; O4 Wide (O4 Lite variants sold out) | 80 mm · 2S | 59.0 → ≈88 (2S 580) | 6:10 / ~5 min (O4 Lite version) | Serial ELRS 3.5.6, or DJI SBUS (DJI's own radio link) | Reflash receiver | 263.99 (≈24,900) | Not found | [S7][S10][S36] |
| H4 | BetaFPV Pavo Femto · Jan 2025 | BNF; O4 (Lite) | 75 mm · 2S | 52.2 → ≈81 (2S 580) | 5:15 / n/s | Serial ELRS 3.x | Reflash receiver | 204.99 (≈19,300) | Not found | [S10] |
| H5 | Happymodel Mobula7 O4 Wide · Aug 2026 | BNF; O4 Wide | 80 mm · 2S | 45 → n/s | n/s | UART ELRS, default 3.0.1 | Serial: reflash likely; target not stated | n/s | Not found | [S18] |
| H6 | Happymodel Mobula8 O4 Wide · Aug 2026 | BNF; O4 Wide | 85 mm · 2S | 55 → n/s | n/s | UART ELRS, default 3.0.1 | As H5 | n/s | Not found | [S18] |
| H7 | GEPRC DarkStar16 O4 Pro · Sep 2025 | BNF/PNP; O4 Pro | 91 mm · 2S | 86 → n/s | 4:00 (indoor cruise) | ELRS or DJI receiver | n/s | 389.99–399.99 (≈36,800–37,700) | Not found | [S22] |
| **Digital whoops: Walksnail** | | | | | | | | | | |
| H8 | CaddxFPV Curve Micro 16 · Aug 2026 | BNF; **Ascent Lite+** (Ascent goggles only) | 75 mm · 1S (A30) | ~48 (without battery) | ~6 min (580/680) | ELRS V3.5.0 | n/s | 129.99 (≈12,300); with Ascent goggles 268.00 | Not found | [S19][S20] |
| H9 | CaddxFPV Curve Micro P18 · Oct 2026 | BNF; Ascent Lite+ | 68 mm wheelbase, 45 mm props · 1S (A30) | 33 → n/s | 8 min (680) | ELRS V3.5.0 | n/s | 149.99–159.99 (≈14,100–15,100); with goggles 288–298 | Not found | [S19] |
| **Digital whoops: HDZero** | | | | | | | | | | |
| H10 | EMAX Nanoscout Pro HDZero · Sep 2026 | BNF; HDZero 25/200 mW | 65 mm · 1S | 22.7 → 31.6 (320) | 2:48 hover | SPI ELRS | Betaflight USE_ELRSV4 build, if available | 269.99 (≈25,400) | Not found | [S14] |
| H11 | EMAX Tinyhawk Aero HDZero · pre-order | BNF; HDZero 200 mW | 65 mm · 1S | n/s | n/s | ELRS | n/s | 249.99–251.99 (≈23,600); ships ~18 Nov 2026 | Not found | [S14] |
| H12 | GEPRC T-Cube18 HDZero · 2024 | BNF; HDZero ECO | 87 mm · 2S | 42.6 → n/s | 3–5 min | Built-in ELRS | n/s | 189.99 (≈17,900) | Not found | [S22] |
| **Digital whoops: ArtLynk** (needs VR04 HD goggles or P1 VRX) | | | | | | | | | | |
| H13 | BetaFPV Meteor75 Pro P1 · Dec 2025 | BNF; ArtLynk P1 (~50–60 ms) | 80.8 mm · 1S | 37–37.5 → 51.2 (580, test) | 5:30 / 4–5 min | Serial ELRS 3.5.6 | Reflash receiver | 129.99 (≈12,300) | Not found | [S9][S34] |
| H14 | BetaFPV Aquila20 P1 (BNF) · Apr 2026 | BNF; ArtLynk P1 | 100 mm · 2S | → 127 | ~10 min | ELRS V3; BetaFPV firmware | Unknown | 138.99 (≈13,100) | Not found | [S7][S9] |
| H15 | HGLRC Talon Lite HD · Jul 2026 | BNF; ArtLynk (Draco A1 Lite+) | 2" · n/s | n/s | n/s | n/s | n/s | 269.99 (≈25,400); analog 219.99 | Not found | [S21] |
| **Cinewhoops and sub-250 g quads (path P3)** | | | | | | | | | | |
| C1 | BetaFPV Pavo20 Pro II (4S, O4 Pro) · Nov 2025 | BNF cinewhoop; O4 Pro or O4 Wide | 2.2" · 3S/4S | 113.3 (test), 116.2 (spec) → 168.3–176.9 (4S 580/680, test) | 8:30–10:30 | Serial ELRS 3.5.6 or DJI SBUS | Reflash receiver | 364.99 (≈34,400) | **Zbotic ₹49,063, in stock** | [S10][S37][S40] |
| C2 | GEPRC DarkStar25 O4 Wide · Aug 2026 | BNF cinewhoop; O4 Wide | 2.5" (115 mm) · 4S | 175 → "under 250" (maker claim) | 6:20–8:30 (slow cruise) | ELRS or DJI receiver | n/s | 349.99–389.99 (≈33,000–36,700) | Not found | [S22] |
| C3 | DeepSpace Seeker3 (O4 Pro) · 2025 | BNF 3-inch freestyle; O4 Pro (analog and O3 options) | 3" · 4S | 178 → 245 (4S 720 mAh LiHV, 67 g) | n/s | ESP8285 ELRS 3.5.1 | Reflash receiver | ≈480 O4 Pro version (≈45,200), Oscar's price | Not found | [S38][S28] |
| C4 | Flywoo Explorer LR 4 V2 (O4 Pro) · Aug 2026 | BNF 4-inch long range; O4 Pro, O4 Wide or Walksnail; GPS | 4" · 4S | 179 → ~246 (4S 750 mAh) | n/s | ELRS | n/s | 205.19 at NewBeeDrone ("drone kit"; contents unclear) | Not found | [S20] |
| C5 | HGLRC Talon Pro 3" (O4 Pro) · Jun 2026 · *for contrast* | 3" cinewhoop; **not sub-250 g** | 3" · 6S | 233.5 → 425.6 (6S 1,100, test) | 6–7 min (test) | ELRS 3.6.3, dual-band | Reflash receiver | 189.99–299.99 | Not found | [S21][S39] |
| C6 | GEPRC Cinelog35 V3 O4 Pro · Sep 2025 · *for contrast* | 3.5" cinewhoop; **not sub-250 g** | 3.5" · 6S | 280 dry, before a 6S 1,100–1,300 mAh pack | 7:00–8:30 | ELRS or DJI receiver | n/s | 479.99–509.99 | Not found | [S22] |

### Table B. Radios bundled in kits

| Radio (kit) | Protocol | Configurable how | Binds ordinary ELRS BNF drones? | ELRS 4? | Src |
|---|---|---|---|---|---|
| BetaFPV LiteRadio 2 SE (Aquila16, Meteor75 Pro II kit) | ELRS 3 (FrSky version sold separately) | BetaFPV Configurator on a PC; no screen | Yes, if both on 3.x | No firmware published | [S6][S8][S12] |
| BetaFPV LiteRadio 4 SE (Aquila20, Aquila20 HD, Meteor75 Pro HD) | ELRS 3 | BetaFPV Configurator; not EdgeTX | Yes, if both on 3.x; low power, internal antenna | No firmware published | [S6][S12][S29][S30] |
| EMAX E8, ELRS version (Tinyhawk Lite, Lite Adventure, III Plus, Nanoscout RTF) | ELRS, up to 100 mW; version n/s | n/s | Presumably, if versions match | Unknown | [S14] |
| EMAX E8, FrSky D8 version (Tinyhawk III RTF) | FrSky D8 | — | No | No | [S14] |
| EMAX E6 (Tinyhawk II RTF) | FrSky D8 | — | No | No | [S14] |
| EMAX EZ Pilot controller | Proprietary | — | No | No | [S14] |
| NewBeeDrone Beemote V2 (VRDrone) | BeeSign (proprietary) | — | No | No | [S20] |
| CaddxFPV Alink (Protos) | ELRS 2.4 GHz, CRSF; AT32F413 chip; 100 mW | n/s | n/s | Unknown | [S19] |
| HGLRC C1 (Petrel 75 and 85) | ELRS 3.0 | n/s | n/s | Unknown | [S21] |

### Table C. Will my whoop bind to a radio on ELRS 4? (decision table)

| Whoop's receiver | Examples | What to do | Src |
|---|---|---|---|
| Serial ESP-based receiver on 3.x | BetaFPV Air, Meteor, Pavo and P1 whoops; Happymodel Mobula; Seeker3 | Flash the receiver to 4.x (Wi-Fi or Betaflight passthrough), or keep the radio on 3.x | [S3][S31][S35] |
| SPI receiver (driven by Betaflight) | EMAX Tinyhawk III Plus, Tinyhawk Lite and Lite Adventure, Nanoscout Pro HDZero | Keep the radio on 3.x, or flash a Betaflight 2026.6+ build with USE_ELRSV4 (that build then loses 3.x) | [S2][S4][S5][S14] |
| STM32 ELRS receiver | Happymodel PP and other older STM32 receivers | Cannot run 4.x: replace the receiver or keep the radio on 3.x | [S1][S3] |
| Maker's own flight-controller firmware | BetaFPV Aquila20 | Keep on 3.x; upgrade path unknown | [S29] |
| FrSky or proprietary | Tinyhawk III/II RTF, EZ Pilot, VRDrone | Not ELRS at all | [S14][S20] |

### Table D. India retail snapshot and mark-up (15 Nov 2026)

| Item | Maker price US$ (≈₹ at 94.24) | Zbotic before GST | Zbotic incl. GST (rate) | Mark-up vs converted US$ (before / incl. GST) | Stock | Src |
|---|---|---|---|---|---|---|
| Air75 II | 99.99 (≈9,423) | ₹12,550 | ₹14,809 (18%) | 1.33× / 1.57× | Out | [S7][S40][S44] |
| Meteor65 Pro II | 99.99 (≈9,423) | ₹10,990 | ₹12,968 (18%) | 1.17× / 1.38× | Out | [S7][S40][S44] |
| Aquila16 BNF | 99.99 (≈9,423) | ₹11,660 | ₹13,759 (18%) | 1.24× / 1.46× | Out | [S7][S40][S44] |
| Aquila20 FPV Kit | 258.99 (≈24,408) | ₹36,999 | ₹38,849 (5%) | 1.52× / 1.59× | Out (15 Nov); **In stock (27 Nov)** | [S7][S40][S44] |
| Pavo20 Pro II (O4 Pro) | 364.99 (≈34,398) | ₹41,579 | ₹49,063 (18%) | 1.21× / 1.43× | **In stock** | [S7][S40][S44] |

## 5. India-specific notes

- **Availability is the binding constraint, not choice.** The current whoop line-up is wide abroad (§3.2), but only one current BetaFPV drone was actually in stock at an Indian retailer on 15 Nov 2026, and two (adding the Aquila20 kit) on 27 Nov [S40]. Robu.in listed no BetaFPV or EMAX whoop or kit [S42].
- **Indian retail prices are 1.4–1.6 times the maker's dollar price** once GST is included [S40][S44]. The pages do not show how the premium splits between import costs, duty and margin; comparing it with importing yourself is a landed-cost question for india-prices-taxes-landed-cost.
- **Warranty is short.** Indian retail gives a 15-day defect warranty at Zbotic [S41]; buying direct from BetaFPV gives 30 days [S13]. Crash damage is excluded everywhere.
- **Batteries are the hidden supply problem.** Whoops use several battery plugs:
  - BT2.0: BetaFPV Air and Meteor [S12][S9].
  - A30: CaddxFPV Curve [S19].
  - EM2.0: EMAX Nanoscout, Aero and Lite Adventure [S14][S17].
  - NX69: NewBeeDrone [S20].
  - BT3.0 "exclusive" smart packs: Aquila20 [S8].

  BetaFPV will not ship stand-alone batteries to India [S13], and Zbotic's LAVA batteries were mostly out of stock [S40]. Choosing a whoop whose batteries you can actually buy in India matters as much as the drone itself.
- **Parts for a digital whoop were easier to find in India than ready-made digital whoops.** DJI O4 and O4 Pro air units and Walksnail Avatar 1S kits were in stock at Zbotic [S40]. A drone sold "PNP" (no camera or video transmitter installed), such as the Meteor75 Pro II O4 at US$79.99 [S9], plus an air unit bought in India is a possible route; it is for build-vs-buy to weigh. The O4 Wide itself was not seen at Indian retailers.
- **Importing from the makers:** BetaFPV asks Indian buyers for Aadhaar, PAN or KYC details for customs and warns of customs fees [S13]. EMAX's US store does not ship to India [S15]. EMAX's global store lists the same RTF kit for about 54% more than the US store [S14][S16]. Legality is for india-import-customs.

## 6. Misconceptions & beginner pitfalls

- **Myth:** "Any ELRS radio binds to any ELRS drone." **Reality:** only within the same major version. ELRS 4.x and 3.x will not connect, and almost everything ships on 3.x [S1][S4][S31].
- **Myth:** "An RTF kit with an ELRS radio is future-proof." **Reality:** BetaFPV's LiteRadios are configured only through BetaFPV's tool, and no ELRS 4 firmware has been published for them [S6]. Oscar Liang says the LiteRadio 4 is not a radio to grow with [S30].
- **Myth:** "A kit is cheaper than buying the parts." **Reality:** Oscar Liang's self-assembled analog bundle costs US$261.95, the same as the Aquila20 kit (US$258.99). The bundle gives you a RadioMaster T8L, which Oscar expects to keep working with future ELRS drones, and a Betaflight whoop; the kit gives you a gamepad radio and a drone on BetaFPV's own firmware [S28][S7][S29].
- **Myth:** "Sub-250 g on the box means sub-250 g in the air." **Reality:** it depends on the battery. The Seeker3 is 245 g only with a 67 g pack [S38]. Some "3-inch" cinewhoops weigh 425 g on 6S [S39].
- **Myth:** "The claimed flight time is what you get." **Reality:** an independent test of the Meteor75 Pro II O4 gave 4:00–4:30 against a 5:00 claim, and the tester could not get close to the claim even when cruising gently [S33].
- **Myth:** "An old-stock bargain kit is fine." **Reality:** older BetaFPV Cetus kits (FrSky D8) and EMAX Tinyhawk III and II kits (FrSky D8) lock you into a dying protocol [S11][S14]. Check the radio protocol before buying any kit, especially one offered by a marketplace seller.
- **Myth:** "Walksnail is Walksnail." **Reality:** Ascent goggles do not work with Avatar transmitters [S19].
- **Myth:** "Digital is always better than analog." **Reality:** ArtLynk's 50–60 ms latency is noticeable in tight indoor flying [S34][S35]. The O4 Wide adds about 5 g, which makes a 1S whoop feel heavier [S26].
- **Myth:** "Always update firmware." **Reality:** don't update an SPI whoop's radio to ELRS 4 without a matching Betaflight build [S2][S4]. BetaFPV asks Air65 II and Air75 II owners not to flash official Betaflight because of substitute gyro chips [S9].

## 7. Uncertainty, disagreements, fast-changing items

- **Prices and stock change weekly.** Every price, stock state and "listed" date here is as of 15 Nov 2026. Shopify "listed" dates are first-publication dates on the store, not necessarily launch dates.
- **Flight times disagree.** Makers' figures are consistently higher than Oscar Liang's tests [S32][S33][S34]. EMAX openly quotes hover times [S14], and Oscar suspects BetaFPV measured hovering indoors [S33].
- **Original O4 production.** Its end is reported by Oscar Liang, not stated by DJI [S26].
- **The O4 Wide in the US.** DroneXL cites DJI support documents saying it is not sold there [S24]. This matters for buying-abroad-friend-import.
- **ELRS versions not published.** EMAX (E8 radio, SPI whoops), the CaddxFPV Alink radio and the Aquila20 do not state an ELRS 4 path. BetaFPV may or may not publish LiteRadio ELRS 4 firmware [S6].
- **Weights not clear.** The Curve Micro 16's 48 g is without a battery: CaddxFPV's FAQ says the battery is not included (checked 27 Nov) [S19]. Whether the Protos's 104.4 g includes the battery is still not clear [S19].
- **Flywoo specifications** (Flytimes 85, Firefly 20PRO/25MINI) could not be checked on Flywoo's own site, which blocked automated access. Only NewBeeDrone's prices and variants are used [S20].
- **Indian retail coverage is partial.** Quadkart's bot verification blocked access, and Amazon.in and Flipkart were not checked.
- **Likely to change soon:** more makers moving to ELRS 4 by default (ELRS 4.1 shipped in July 2026 [S1]); O4 Wide replacing the O4 Lite across whoop line-ups [S26]; and further ArtLynk and Walksnail Ascent products [S19][S21].

## 8. Teaching hooks

- **"Will it bind?" checker (widget).** Inputs:
  - The radio's protocol and ELRS major version (FrSky, proprietary, 3.x or 4.x).
  - The whoop's receiver type (serial ESP, SPI, STM32 or proprietary).
  - The Betaflight version and whether the build includes USE_ELRSV4.

  Output: the result (binds or does not bind) plus the cheapest fix (flash the radio to 3.x, flash the receiver to 4.x, flash Betaflight, or "cannot"). Data: Table C [S1][S2][S3].
- **All-up-weight calculator (widget).** AUW = dry weight + battery weight, where battery weight ≈ pack capacity in mAh × the grams-per-mAh figure for that cell count, taken from LAVA II data. Examples: 1S 580 mAh = 14.1 g, so about 0.024 g/mAh; 4S 680 mAh = 64.2 g [S12]. Show the 250 g line, with presets: Air65 II, Meteor75 Pro II O4, Pavo20 Pro II, Seeker3.
- **Kit vs. assemble-your-own cost comparator.** The Aquila20 kit (US$258.99) set against Oscar's US$261.95 bundle, converted at the day's ECB rate [S44]. Add a sidebar listing what each option leaves you with after month 3 (reusable radio or not, Betaflight or not).
- **Claimed vs. real flight-time chart.** Paired bars for the Meteor75 Pro II O4 (5:00 vs 4:00–4:30), Meteor75 Pro P1 (5:30 vs 4–5), Air65 II Champion (4:40 vs ~4) and Meteor75 Pro II analog [S9][S31][S32][S33][S34].
- **"Which goggles go with which camera" map.** Analog; DJI O4, O4 Wide and O4 Pro → DJI Goggles 3/N3/2/Integra [S23]; Walksnail Avatar ↔ Avatar goggles; Walksnail Ascent ↔ Ascent goggles only [S19]; HDZero; ArtLynk ↔ VR04 HD or P1 VRX [S8][S12]. The point to make visible is that the camera choice is really a goggle choice.
- **Analogy.** ELRS major versions are like phone network generations: a phone and a tower on different generations cannot talk, even though both "have ELRS".

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | The Best Beginner FPV Drone Bundles To Get Started — Oscar Liang | https://oscarliang.com/beginner-fpv-drone-bundles/ | article | 2026-02-13 (upd. 2026-10-23) | beginner | EXCELLENT | The clearest current argument for assembling your own bundle instead of buying an RTF kit, with tiered budgets from US$100 to US$1,500 | US$ prices, US and Chinese retailers, affiliate links; no India availability or ₹ costs |
| R2 | The Best Tiny Whoops and Accessories — Oscar Liang | https://oscarliang.com/best-tiny-whoop/ | article | upd. 2026-11-09 | beginner–intermediate | EXCELLENT | The current whoop picks (Air65, Air75, Hummingbird V4, Meteor75 Pro O4) and 65 vs 75 mm, 1S vs 2S and battery-plug basics | US-centric; parts of the text still refer to 2024–25 models; affiliate links |
| R3 | ExpressLRS 4.0 Released: New Features, Compatibility Changes — Oscar Liang | https://oscarliang.com/expresslrs-4/ | article | 2026-02-11 (upd. 2026-10-22) | intermediate | EXCELLENT | Why 4.x does not bind to 3.x, which hardware is dropped, and when not to upgrade | The SPI section predates Betaflight 2026.6; read it with R5 |
| R4 | ExpressLRS 4.0.0 release notes — ExpressLRS project | https://github.com/ExpressLRS/ExpressLRS/releases | official docs | 2026-02-06 | deep | GOOD | Primary statement of the incompatibility and the STM32 removal | Written for experienced users; not a tutorial |
| R5 | Betaflight 2026.6 New Features — Oscar Liang | https://oscarliang.com/betaflight-2026-6/ | article | 2026-09-01 (upd. 2026-10-17) | intermediate | GOOD | The SPI ELRS 4 support that matters for EMAX-style whoops | Does not explain the USE_ELRSV4 build option; check R4 and the Betaflight release notes |
| R6 | Review: BetaFPV Aquila20 FPV Drone Kit — Oscar Liang | https://oscarliang.com/betafpv-aquila20/ | review | 2025-11-23 (upd. 2026-10-22) | beginner | EXCELLENT | An honest look at what an RTF kit gives and withholds (no Betaflight, proprietary batteries, basic radio) | US-sourced; no India stock or price |
| R7 | Review: BetaFPV LiteRadio 4 — Oscar Liang | https://oscarliang.com/betafpv-literadio-4/ | review | 2025-11-16 (upd. 2026-08-02) | beginner | GOOD | Why kit "gamepad" radios are limiting | Does not address ELRS 4 |
| R8 | Review: BetaFPV Meteor75 Pro II with DJI O4 Wide — Oscar Liang | https://oscarliang.com/betafpv-meteor75-pro-dji-o4-wide/ | review | 2026-07-25 (upd. 2026-10-20) | beginner–intermediate | GOOD | Measured weights by battery and real flight times for the reference O4 whoop | 1S O4 whoops are power-hungry; review is US-sourced |
| R9 | Review: BetaFPV Meteor75 Pro P1 (ArtLynk) — Oscar Liang | https://oscarliang.com/betafpv-meteor75-pro-p1/ | review | 2026-05-23 (upd. 2026-10-17) | intermediate | GOOD | ArtLynk latency, range and firmware-pairing pitfalls | ArtLynk firmware is changing fast |
| R10 | Review: DJI O4 Wide Air Unit — Oscar Liang | https://oscarliang.com/dji-o4-wide-air-unit/ | review | 2026-07-23 (upd. 2026-10-23) | intermediate | GOOD | What changed from the O4, the weight penalty, and the O4's production status | Builder-focused |
| R11 | DJI O4 Air Unit Series — Specs — DJI | https://www.dji.com/global/o4-air-unit/specs | official docs | undated (accessed 2026-11-15) | deep | GOOD | Primary weights, fields of view and goggle compatibility for O4, O4 Wide and O4 Pro | Spec sheet only; no buying advice |
| R12 | Review: DeepSpace Seeker3 3-inch — Oscar Liang | https://oscarliang.com/deepspace-seeker3/ | review | 2025-11-05 (upd. 2026-10-23) | intermediate | GOOD | How battery choice decides whether a 3-inch quad is under 250 g | Beyond a first-week beginner; US-sourced |
| R13 | Review: BetaFPV Air65 II — Oscar Liang | https://oscarliang.com/betafpv-air65-ii/ | review | 2026-02-01 (upd. 2026-10-23) | beginner–intermediate | GOOD | Detailed specs, firmware versions as shipped, and real flight time of the current reference analog whoop | Racing-oriented in places |
| R14 | Review: BetaFPV Meteor75 Pro II (analog) — Oscar Liang | https://oscarliang.com/betafpv-meteor75-pro-ii-analog/ | review | 2026-10-09 | beginner–intermediate | GOOD | An outdoor-capable 1S analog whoop; how weak batteries limit it | Flight times are for aggressive flying |
| R15 | BetaFPV Aquila20 FPV Kit product page — BetaFPV | https://betafpv.com/products/aquila20-fpv-kit | manufacturer page | live (accessed 2026-11-15) | beginner | GOOD (for specs only) | What is in the box, plus the official specs | Marketing copy; read R6 for the critique |

**Is existing material good enough?** For **product-level knowledge** (which whoop flies well, measured weights and flight times, how ELRS 4 broke compatibility), Oscar Liang's 2026 articles are excellent and current, and the teachers should **link** to R1–R3, R6 and R8 rather than rewrite them. **No existing source answers the India questions**: what is actually in stock in India, at what ₹ price, with what warranty and with which batteries, or that most models must be imported. None ties ELRS-version compatibility to specific products, as Table C does. None warns, in one place, about kits with FrSky or proprietary radios that are still sold. **Build our own** for three things: the India availability and ₹ table (refreshed on each update), the "Will it bind?" checker, and a short "kit radio trap" explainer. Link out for the reviews.

## 10. Open questions

1. Which ELRS version do EMAX's E8 radio and EMAX's SPI whoops ship with, and will EMAX publish Betaflight 2026.6+ ELRS 4 builds for the Tinyhawk III Plus and Tinyhawk Lite boards?
2. Will BetaFPV release ELRS 4 firmware for the LiteRadio 2 SE, 3, 4 and 4 SE? None was listed as of the configurator's 13 Aug 2025 release [S6].
3. What receiver hardware is in the Aquila16 and Aquila20, and can they move to ELRS 4 at all?
4. Do Quadkart, Amazon.in, Flipkart or other Indian FPV specialists stock any of these models? Quadkart was blocked by bot verification, and the marketplaces were not checked.
5. Is the DJI O4 Wide sold in India through official channels? It was not seen at Zbotic, which stocked the O4 and O4 Pro.
6. The Hummingbird V4.1's weight, receiver type and stand-alone BNF price; only the bundle price was found [S20].
7. Whether the Protos's "104.4 g" includes the battery [S19]. (The Curve Micro 16's 48 g is without battery.)
8. Specifications of the Flywoo Flytimes 85 and Firefly 20PRO/25MINI (Flywoo's site blocked automated access).
9. After-sales and repair support in India for BetaFPV and EMAX products bought from Indian retailers beyond the retailer's 15-day warranty; this may belong to india-spares-repairs-used-market.
10. The radio-equipment approval status in India of ArtLynk, Walksnail Ascent and HDZero transmitters belongs to india-wireless-wpc and is not assessed here.

## 11. Sources

[S1] ExpressLRS releases 4.0.0, 4.0.1, 4.1.0 and 3.6.4 (release notes) — ExpressLRS project, GitHub — https://github.com/ExpressLRS/ExpressLRS/releases (read through the GitHub API, api.github.com/repos/ExpressLRS/ExpressLRS/releases)
     Published/updated: 2026-02-06 (4.0.0); 2026-05-12 (4.0.1); 2026-06-08 (3.6.4); 2026-07-17 (4.1.0) · Accessed: 2026-11-15 · Tier: A
     Supports: 4.0.0 is not compatible with 3.x, 2.x or 1.x ("will not connect at all"); support for STM32 hardware (R9M, PP, Ghost) was removed; the new elrs.lua works with all versions back to 2.0; 4.1.0 is compatible with all 4.x hardware; 3.6.4 was still released in June 2026.

[S2] Betaflight releases 2026.6.1 and 2026.6.2 (release notes) — Betaflight, GitHub — https://github.com/betaflight/betaflight/releases (read through the GitHub API)
     Published/updated: 2026-08-02 (2026.6.1); 2026-09-16 (2026.6.2) · Accessed: 2026-11-15 · Tier: A
     Supports: the 2026.6.1 changelog lists "SPI ExpressLRS 4.0 support" and a change making ELRS v3 the default, with USE_ELRSV4 required for v4.

[S3] ExpressLRS hardware targets list (targets.json, master branch) — ExpressLRS project — https://raw.githubusercontent.com/ExpressLRS/targets/master/targets.json
     Published/updated: undated (live file) · Accessed: 2026-11-15 · Tier: A
     Supports: BETAFPV 2.4GHz AIO RX (ESP8285), EMAX 2.4GHz RX (ESP8285), HappyModel EP1/EP2 (ESP8285), generic ESP8285 receivers and NewBeeDrone ESP32-C3 receivers have no maximum version; HappyModel PP (STM32) has a maximum version of 4.0.0.

[S4] ExpressLRS 4.0 Released: New Features, Compatibility Changes & What You Should Know Before Upgrading — Oscar Liang — https://oscarliang.com/expresslrs-4/
     Published/updated: 2026-02-11 / 2026-10-22 · Accessed: 2026-11-15 · Tier: B (comment thread: Tier C)
     Supports: 4.0 does not work with 3.x, 2.x or 1.x devices or with older STM32 hardware; whoops with built-in SPI receivers still ran ELRS 3 code and needed a Betaflight update; a reply in the comments suggests flashing the radio back to 3.x as a stop-gap (community advice).

[S5] Betaflight 2026.6 New Features and Improvements — Oscar Liang — https://oscarliang.com/betaflight-2026-6/
     Published/updated: 2026-09-01 / 2026-10-17 · Accessed: 2026-11-15 · Tier: B
     Supports: SPI ExpressLRS 4.0 support arrives in 2026.6, which matters for whoops with integrated receivers; the edit history records the official release in August 2026.

[S6] BETAFPV Configurator releases V2.0.0 and V2.0.1 — BetaFPV, GitHub — https://github.com/BETAFPV/BETAFPV_Configurator/releases (read through the GitHub API)
     Published/updated: 2024-12-09 (V2.0.0); 2025-08-13 (V2.0.1, latest) · Accessed: 2026-11-15 · Tier: A
     Supports: the supported radios are listed as LiteRadio 1 (FrSky), LiteRadio 2 SE V2 (FrSky/ELRS2/ELRS3), LiteRadio 3 (FrSky/ELRS2/ELRS3) and LiteRadio 4 SE (ELRS3); no ELRS 4 is mentioned.

[S7] BetaFPV official store catalogue: product status, variants and US$ prices — BetaFPV — https://betafpv.com/products.json (product feed, pages 1–3), with the corresponding product pages under https://betafpv.com/products/
     Published/updated: live data, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: A (for BetaFPV's own products)
     Supports: availability and prices of the Air65 II and Air75 II (US$99.99–104.99), Meteor65/75 Pro II (US$99.99), Pro II O4 (US$238.99), Meteor75 Pro P1 (US$129.99), Aquila kits, Pavo Pico II (O4 Wide in stock, O4 sold out), Pavo20 Pro II (US$364.99); and sold-out status of the Air65/Air75 v1, Meteor Pro O4 (2025), Cetus kits, Pavo25 V2, Pavo35, Beta95X V3, VR03 and VR04.

[S8] BetaFPV RTF kit pages — BetaFPV — https://betafpv.com/products/aquila20-fpv-kit ; https://betafpv.com/products/aquila20-hd-fpv-kit ; https://betafpv.com/products/aquila16-fpv-kit ; https://betafpv.com/products/meteor75-pro-hd-fpv-kit ; https://betafpv.com/products/meteor75-pro-fpv-kit (content read through the store feed)
     Published/updated: listed 2023-10 to 2026-09 · Accessed: 2026-11-15 · Tier: A
     Supports: kit contents (LiteRadio 4 SE or 2 SE, VR04, VR04 HD or VR03); "ExpressLRS 2.4G V3" or "Serial ELRS 3.0" receivers; take-off weights of 122 g, 127 g, 72.5 g, 51.5 g and 45 g; flight times; the Aquila20's BT3.0 exclusive 2S HV 1,100 mAh battery.

[S9] BetaFPV BNF whoop pages — BetaFPV — https://betafpv.com/products/air65-ii-brushless-whoop-quadcopter ; …/air75-ii-brushless-whoop-quadcopter ; …/meteor65-pro-ii-brushless-whoop-quadcopter ; …/meteor75-pro-ii-brushless-whoop-quadcopter ; …/meteor65-pro-ii-o4-brushless-whoop-quadcopter ; …/meteor75-pro-ii-o4-brushless-whoop-quadcopter ; …/meteor75-pro-p1-brushless-whoop-quadcopter ; …/aquila20-brushless-whoop-quadcopter
     Published/updated: listed 2025-12 to 2026-09 · Accessed: 2026-11-15 · Tier: A
     Supports: weights, flight times and "Onboard Serial ELRS 2.4G" receivers; the O4 Wide on the Pro II O4; the note asking owners not to flash official Betaflight on the Air65 II and Air75 II because of substitute IMU chips; ArtLynk built on the Artosyn AR803X with KAP support.

[S10] BetaFPV cinewhoop pages — BetaFPV — https://betafpv.com/products/pavo-pico-ii-brushless-whoop-quadcopter ; …/pavo-femto-brushless-whoop-quadcopter ; …/pavo20-pro-ii-brushless-whoop-quadcopter
     Published/updated: listed 2025-01 to 2025-11 · Accessed: 2026-11-15 · Tier: A
     Supports: Pavo Pico II 59.0 g (O4 Wide) and 6:10 min; Pavo Femto 52.2 g with O4 and 5:15 min; Pavo20 Pro II 116.2 g with O4 Pro and 8:30–10:30 min on 4S; serial ELRS or DJI SBUS options.

[S11] BetaFPV legacy Cetus kit pages — BetaFPV — https://betafpv.com/products/cetus-fpv-kit ; …/cetus-pro-fpv-kit ; …/cetus-lite-fpv-kit ; …/cetus-x-fpv-kit ; …/cetus-x-hd-fpv-kit
     Published/updated: 2021-05 to 2024-01 (all sold out) · Accessed: 2026-11-15 · Tier: A
     Supports: Cetus and Cetus Pro kits use a LiteRadio 2 SE on FrSky D8; the Cetus Lite uses a LiteRadio 1 on FrSky D8; the Cetus X "Cetus FC" version is FrSky D8 and the Betaflight version ELRS; the Cetus X HD uses SPI ELRS 3.0.

[S12] BetaFPV accessory pages: LiteRadio 4, LiteRadio 3, LiteRadio 2 SE, LAVA II batteries and P1 Air Unit — BetaFPV — https://betafpv.com/products/literadio-4-radio-transmitter ; …/literadio-3-radio-transmitter ; …/literadio-2-se-radio-transmitter ; …/lava-ii-1s-battery (and the 2S, 3S and 4S pages) ; …/p1-air-unit-hd-vtx
     Published/updated: listed 2022–2026 · Accessed: 2026-11-15 · Tier: A
     Supports: the LiteRadio 4 and 4 SE are listed as ELRS3 radios; LiteRadio 3 and 2 SE are sold in FrSky versions; LAVA II weights (1S 280 mAh 6.8 g to 680 mAh 16.2 g; 2S 580 mAh 29.2 g; 4S 580 mAh 55 g and 680 mAh 64.2 g; BT2.0 plug); P1 weighs 6.8 g, 1080p60, about 60 ms, under 200 mW FCC and under 25 mW CE, US$37.99.

[S13] BetaFPV shipping policy and warranty policy — BetaFPV — https://betafpv.com/pages/shipping-policy ; https://betafpv.com/pages/warranty
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: India is on the battery-restricted list; India may impose extra customs fees; Aadhaar, PAN or KYC is needed for Indian customs clearance; 30-day manufacturer-defect warranty on direct purchases.

[S14] EMAX USA store: catalogue and product pages — EMAX USA — https://shop.emax-usa.com/products.json, with pages including /products/tinyhawk-lite-rtf-ready-to-fly-kit, /products/tinyhawk-lite-adventure-rtf-ready-to-fly-kit, /products/tinyhawk-3-plus-ready-to-fly-rtf-kit, /products/tinyhawk-nanoscout-pro-elrs-2-4ghz-bnf, /products/emax-tinyhawk-aero-65mm-1s-fpv-racing-whoop-bnf-elrs, /products/tinyhawk-3-fpv-racing-drone-ready-to-fly-w-controller-and-goggles, /products/emax-tinyhawk-2-indoor-fpv-racing-drone-rtf, /products/ez-pilot-beginner-indoor-racing-drone-rtf, /products/e8-transmitter
     Published/updated: live data, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: prices and stock; Tinyhawk III Plus specs (32.5 or 35.5 g, 1S HV 650 mAh, about 4 min, onboard SPI ELRS, E8 ELRS radio); Nanoscout Pro specs (serial ELRS on the analog version, SPI on the HDZero version); Aero (16.3 g; pre-order dates); E8 radio (FrSky D8 for the Tinyhawk 3 RTF, ELRS for the Tinyhawk 3 Plus RTF); EZ Pilot proprietary protocol; Tinyhawk II RTF with E6 on FrSky D8.

[S15] EMAX USA shipping policy and refund policy — EMAX USA — https://shop.emax-usa.com/policies/shipping-policy ; https://shop.emax-usa.com/policies/refund-policy
     Published/updated: shipping policy effective 2026-08-04 · Accessed: 2026-11-15 · Tier: A
     Supports: ships only to the United States and Canada; unopened, unused items may be returned within 15 days.

[S16] EMAX global store catalogue — EMAX — https://shop.emaxmodel.com/products.json (and /products/tinyhawk-lite-adventure-rtf-ready-to-fly-kit)
     Published/updated: live data, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: the Tinyhawk III Plus analog RTF at US$485.08 (the store currency is USD); Tinyhawk Lite Adventure specs (115 mm, about 59 g, 1020 coreless motors, SPI ELRS, 1S HV 850 mAh).

[S17] EMAX Tinyhawk Lite BNF and Tinyhawk Lite Adventure RTF listings — RaceDayQuads — https://www.racedayquads.com/products/emax-tinyhawk-lite-bnf-drone-analog-1s-elrs-2-4ghz ; https://www.racedayquads.com/products/emax-tinyhawk-lite-adventure-rtf-drone-kit-1s-elrs-2-4ghz
     Published/updated: listed 2026-10-06 / 2026-10-07 · Accessed: 2026-11-15 · Tier: B (retailer; specs repeat EMAX's)
     Supports: Tinyhawk Lite 75 mm, about 37 g, 0816 coreless motors, SPI ELRS, RunCam Nano 3, 1S HV 750 mAh, US$97.99 BNF; Lite Adventure RTF contents (E8 ELRS, Transporter 2), EM2.0 plug, US$207.99.

[S18] Happymodel product pages: Mobula6 2024 V3, Mobula7 O4 Wide, Mobula8 O4 Wide — Happymodel — https://www.happymodel.cn/index.php/2025/12/11/mobula6-2024-v3-1s-65mm-ultra-light-micro-fpv-whoop/ ; https://www.happymodel.cn/index.php/2026/08/05/mobula7-o4-2s-80mm-digital-hd-micro-fpv-whoop-2/ ; https://www.happymodel.cn/index.php/2026/08/06/mobula8-o4-wide-2s-85mm-digital-hd-micro-fpv-whoop/
     Published/updated: 2025-12-11; 2026-08-05; 2026-08-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Mobula6 2024 V3 is 17.6 g with a serial ELRS receiver (EP1/EP2 target) and Betaflight 2025.12.1; Mobula7 O4 Wide is 45 g and Mobula8 O4 Wide 55 g, both with UART ELRS defaulting to V3.0.1.

[S19] CaddxFPV / Walksnail store: catalogue and product pages — CaddxFPV — https://caddxfpv.com/products.json ; https://caddxfpv.com/products/curve-micro-16-hd-fpv-whoop ; https://caddxfpv.com/products/caddxfpv-curve-micro-p18-hd-tiny-whoop-fpv-drone ; https://caddxfpv.com/products/caddxfpv-protos-fpv-drone-rtf-kit ; https://caddxfpv.com/products/walksnail-ascent-goggles
     Published/updated: listed 2025-10 to 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: Ascent goggles (US$149) are not compatible with Avatar systems; Curve Micro 16 (Ascent Lite+, ELRS V3.5.0, about 6 min) and P18 (33 g, 8 min, ELRS V3.5.0) specs and prices; Protos RTF (ESP8285 ELRS, 104.4 g, 8.5 min, Alink ELRS radio, 2S Li-ion 840 mAh, US$359); Goggles L + Kit V2 bundle sold out.

[S20] NewBeeDrone store: catalogue and product pages — NewBeeDrone — https://newbeedrone.com/products.json, with pages /products/newbeedrone-vrdrone-rtf-bundle-kit-v2-5-copy, /products/hummingbird-v4-1-complete-starter-bundle, /products/hdzero-whoop-v2-bundle and the Flywoo listings (/products/flywoo-explorer-lr-4-v2-o4-wide-o4-pro-walksnail-drone-kit-elrs and others)
     Published/updated: live data, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: A for NewBeeDrone's own products; B (retailer) for third-party listings
     Supports: VRDrone RTF V2.5 uses NewBeeDrone's own BeeSign protocol (US$170.99; US$135.99 flash sale); Hummingbird V4.1 bundle (ELRS, 400 mW, US$259.99); HDZero Whoop V2 bundle US$114.99; Flywoo O4 Wide, HDZero and Walksnail variants and prices; Explorer LR 4 V2 is about 179 g dry and about 246 g with a 4S 750 mAh pack.

[S21] HGLRC store: Petrel 75 RTF, Talon Lite, Draco air unit — HGLRC — https://hglrc.com/products/hglrc-petrel-75whoop-entry-level-rtf-set ; https://hglrc.com/products/hglrc-talon-lite-analog-hd-fpv-2-inch-cinewhoop ; https://hglrc.com/products/hglrc-draco-a1-a2-hd-vtx (read through https://hglrc.com/products.json)
     Published/updated: 2024-09 to 2026-07 · Accessed: 2026-11-15 · Tier: A
     Supports: Petrel 75 RTF has ELRS 3.0, weighs 27 g, uses 1S 550 mAh, VR100 goggles and the C1 radio, US$289.99; Talon Lite HD with Draco A1 Lite+ at US$269.99 (analog US$219.99); Draco air units from US$92.99.

[S22] GEPRC product pages — GEPRC — https://geprc.com/product/geprc-darkstar25-o4-wide-cinewhoop-quadcopter/ ; https://geprc.com/product/geprc-cinelog35-v3-o4-pro-fpv-drone/ ; https://geprc.com/product/geprc-t-cube18-hd-zero-quadcopter/ ; https://geprc.com/product/geprc-darkstar16-o4-pro-tinywhoop/ ; https://geprc.com/product/geprc-t-cube18-2s-wtfpv-kit-quadcopter/
     Published/updated: 2024-11 to 2026-08 · Accessed: 2026-11-15 · Tier: A
     Supports: DarkStar25 O4 Wide (175 g, 4S 700–850 mAh, take-off weight under 250 g claimed, 6:20–8:30 min, US$349.99–389.99); Cinelog35 V3 O4 Pro (280 g, 6S); T-Cube18 HDZero (42.6 g, 2S, US$189.99); DarkStar16 O4 Pro (86 g); "WTFPV" means a kit without a video system.

[S23] DJI O4 Air Unit Series — Specs — DJI — https://www.dji.com/global/o4-air-unit/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: O4 Air Unit 8.2 g with camera; O4 Wide 13.3 g with camera, 1/2-inch sensor, 159° FOV; O4 Pro about 32 g with camera, 1/1.3-inch sensor, 155° FOV; compatible with Goggles 3 and N3 (FPV Remote Controller 3) and Goggles 2 and Integra.

[S24] DJI O4 Wide Air Unit Brings 159-Degree FPV Vision, But Skips The US Market Entirely — DroneXL (Haye Kesteloo) — https://dronexl.co/2026/06/30/dji-o4-wide-air-unit-skips-us-market/
     Published/updated: 2026-06-30 · Accessed: 2026-11-15 · Tier: B
     Supports: field of view widened from 117.6° to 159°; about 13 g vs 8.2 g; the O4 family debuted in January 2025; DJI support documents say the O4 Wide is not sold in the US or Puerto Rico.

[S25] DJI gives tiny FPV drones a much bigger view — DroneDJ — https://dronedj.com/2026/06/29/dji-air-unit-wide-fpv/
     Published/updated: 2026-06-30 · Accessed: 2026-11-15 · Tier: B
     Supports: the O4 Wide sits between the O4 and O4 Pro, with the same 1/2-inch sensor, and works with DJI's latest goggles.

[S26] Review: DJI O4 Wide Air Unit — Oscar Liang — https://oscarliang.com/dji-o4-wide-air-unit/
     Published/updated: 2026-07-23 / 2026-10-23 · Accessed: 2026-11-15 · Tier: B
     Supports: about 13.6 g measured, more than 5 g heavier than the O4 and a challenge for 1S whoops; the original O4 has reportedly stopped production; same gyro as the O4.

[S27] The Best Tiny Whoops and Accessories — Oscar Liang — https://oscarliang.com/best-tiny-whoop/
     Published/updated: 2025-08-01 / 2026-11-09 · Accessed: 2026-11-15 · Tier: B
     Supports: picks are the Air65 (best all-round 65 mm), NBD RaceSpec V2, Hummingbird V4 (good for beginners; durable; customer support), Air75, Mobula7 1S (outdated next to the Air75) and Meteor75 Pro O4; brushless whoops are more powerful and their motors last longer than brushed ones.

[S28] The Best Beginner FPV Drone Bundles To Get Started (From $50 to $1500) — Oscar Liang — https://oscarliang.com/beginner-fpv-drone-bundles/
     Published/updated: 2026-02-13 / 2026-10-23 · Accessed: 2026-11-15 · Tier: B
     Supports: most RTF kits are poor value; the under-US$300 bundle is T8L (US$34.99), VR04 (US$74.99), Air65 II (US$99.99), five LAVA II 320 mAh packs (US$21.99) and HexaCharger (US$29.99); the T8L and Pocket stay usable with future ELRS drones; the Air65 II Freestyle suits beginners; Seeker3 O4 Pro about US$480.

[S29] Review: BetaFPV Aquila20 FPV Drone Kit — Oscar Liang — https://oscarliang.com/betafpv-aquila20/
     Published/updated: 2025-11-23 / 2026-10-22 · Accessed: 2026-11-15 · Tier: B
     Supports: the drone does not run Betaflight; 67.6 g dry and 120.4 g take-off; proprietary batteries; the VR04 receiver has no diversity; the LiteRadio 4 SE is basic, with low output power and an internal, non-removable antenna.

[S30] Review: BetaFPV LiteRadio 4 — Oscar Liang — https://oscarliang.com/betafpv-literadio-4/
     Published/updated: 2025-11-16 / 2026-08-02 · Accessed: 2026-11-15 · Tier: B (reader comment: Tier C)
     Supports: not EdgeTX; no screen; configured through the BetaFPV Configurator; not a radio to grow with, with the RadioMaster Pocket suggested instead; a reader comment claims the LiteRadios run a closed ELRS fork (unverified).

[S31] Review: BetaFPV Air65 II — Oscar Liang — https://oscarliang.com/betafpv-air65-ii/
     Published/updated: 2026-02-01 / 2026-10-23 · Accessed: 2026-11-15 · Tier: B
     Supports: weights 16.6, 17.7 and 17.8 g; ships with Betaflight 4.5.3 and ELRS receiver firmware 3.5.6 (serial); about 4 min on LAVA II 320 mAh (Champion).

[S32] Review: BetaFPV Meteor75 Pro II Analog Edition — Oscar Liang — https://oscarliang.com/betafpv-meteor75-pro-ii-analog/
     Published/updated: 2026-10-09 / 2026-10-10 · Accessed: 2026-11-15 · Tier: B
     Supports: 28.2 g dry and 40.9 g with 480 mAh; receiver firmware 3.5.6; tested flight times nowhere near the claim when flown aggressively, with better results expected from gentle cruising.

[S33] Review: BetaFPV Meteor75 Pro II with DJI O4 Wide — Oscar Liang — https://oscarliang.com/betafpv-meteor75-pro-dji-o4-wide/
     Published/updated: 2026-07-25 / 2026-10-20 · Accessed: 2026-11-15 · Tier: B
     Supports: 42.2 g dry; 54.9, 56.3 and 58.5 g with 480, 580 and 680 mAh; flight times 3:00–3:30, 4:00–4:30 and 4:30–5:00; could not approach the claimed times.

[S34] Review: BetaFPV Meteor75 Pro P1 – First Tiny Whoop with ArtLynk FPV System — Oscar Liang — https://oscarliang.com/betafpv-meteor75-pro-p1/
     Published/updated: 2026-05-23 / 2026-10-17 · Accessed: 2026-11-15 · Tier: B
     Supports: 37 g dry and 51.2 g with 580 mAh; 4–5 min (580 mAh); latency about 50–60 ms; P1 firmware V1 and V2 will not pair with each other; receiver firmware 3.5.6.

[S35] Building the Lightest Digital Tiny Whoop Yet with BetaFPV Matrix P1 AIO FC (ArtLynk) — Oscar Liang — https://oscarliang.com/betafpv-matrix-p1/
     Published/updated: 2026-09-20 · Accessed: 2026-11-15 · Tier: B
     Supports: the Matrix P1 has a serial ELRS receiver (BETAFPV 2.4G AIO V2 RX target, Wi-Fi flashing supported); about 60 ms latency is noticeable indoors.

[S36] Review: BetaFPV Pavo Pico II — Oscar Liang — https://oscarliang.com/betafpv-pavo-pico-ii/
     Published/updated: 2025-10-06 / 2025-10-08 · Accessed: 2026-11-15 · Tier: B
     Supports: 54 g with O4 and 84 g with a 2S 550 mAh pack; about 5 min cruising; receiver firmware 3.5.6.

[S37] Review: BetaFPV Pavo20 Pro II 4S Cinewhoop — Oscar Liang — https://oscarliang.com/betafpv-pavo20-pro-ii/
     Published/updated: 2026-08-22 / 2026-10-25 · Accessed: 2026-11-15 · Tier: B
     Supports: 113.3 g with O4 Pro, 168.3 g with 4S 580 mAh and 176.9 g with 4S 680 mAh; Betaflight 2025.12.2; receiver firmware 3.5.6.

[S38] Review: DeepSpace Seeker3 3-Inch FPV Drone — Oscar Liang — https://oscarliang.com/deepspace-seeker3/
     Published/updated: 2025-11-05 / 2026-10-23 · Accessed: 2026-11-15 · Tier: B
     Supports: 178 g without battery including the O4 Pro; to stay under 250 g the largest practical pack is a 67 g 4S 720 mAh LiHV; receiver is a generic ESP8285 PA on ELRS 3.5.1.

[S39] Review: HGLRC Talon Pro 3-Inch Cinewhoop — Oscar Liang — https://oscarliang.com/hglrc-talon-pro-3inch-cinewhoop/
     Published/updated: 2026-07-20 / 2026-10-22 · Accessed: 2026-11-15 · Tier: B
     Supports: 233.5 g dry with O4 Pro and 425.6 g with 6S 1,100 mAh; 6–7 min; receiver firmware 3.6.3.

[S40] Zbotic (India): BetaFPV brand page, Air75 II product page, and DJI, CaddxFPV, EMAX and RadioMaster brand pages — Zbotic — https://zbotic.in/shop/brand/betafpv/ ; https://zbotic.in/product/betafpv-air75-ii-brushless-whoop-fpv-drone/ ; https://zbotic.in/shop/brand/dji/ ; https://zbotic.in/shop/brand/caddxfpv/ ; https://zbotic.in/shop/brand/emax/ ; https://zbotic.in/shop/brand/radiomaster/
     Published/updated: live, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B (Indian retailer; price and availability only)
     Supports: ₹ prices and stock for the Pavo20 Pro II (₹49,063.22, in stock), Air75 II (₹14,809), Meteor65 Pro II (₹12,968.20), Aquila16 (₹13,758.80) and Aquila20 FPV Kit (₹38,848.95), all but the Pavo20 out of stock; DJI O4 ₹20,998.95 and O4 Pro ₹31,578.02 (in stock); Goggles N3 ₹38,985.81 (backorder); Walksnail Avatar Mini 1S kit ₹14,173.95; Goggles L ₹31,498.95; RadioMaster Pocket ₹9,438.82; EMAX spares only; Avatar HD Kit V2 marked discontinued.

[S41] Zbotic Shipping & Return Policy — Zbotic — https://zbotic.in/shipping-return-policy/
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: B
     Supports: standard warranty of at least 15 days from shipment against manufacturing defects; 5 days to report shipping damage; misuse, soldering and modification excluded; COD available.

[S42] Robu.in BetaFPV brand page, EMAX brand page and Drone Kit category — Robu.in (Macfos Ltd) — https://robu.in/brand/betafpv/ ; https://robu.in/brand/emax/ ; https://robu.in/product-category/drone-kit/
     Published/updated: live, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B
     Supports: no complete BetaFPV or EMAX whoops or RTF kits listed; LiteRadio 3 (FrSky and ELRS) at ₹6,779 and LiteRadio 2 SE at ₹5,709, out of stock.

[S43] Other Indian retailer catalogues — RC Mumbai, Robocraze, ThinkRobotics, MakerBazar — https://rcmumbai.com/products.json ; https://robocraze.com/products.json ; https://thinkrobotics.com/products.json ; https://makerbazar.in/products.json
     Published/updated: live, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B
     Supports: no current beginner whoops or kits in stock; RC Mumbai's FPV items are legacy and mostly sold out; Robocraze lists the RadioMaster Pocket ELRS at ₹10,559.

[S44] Euro foreign exchange reference rates, 13 November 2026 — European Central Bank — https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
     Published/updated: 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: EUR/USD 1.1052 and EUR/INR 104.1575, giving a cross rate of ₹94.24 per US$.


## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (no review yet) | — | — |

## Fact-check log (v2, 27 Nov 2026)

Method: 20 claims chosen for beginner risk (versions and dates, prices and stock, imports, product specs, compatibility, exchange rate). Each was checked against the cited source or a live 2026 page. Fetched on 27 Nov 2026.

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K1: ELRS 4.0.0 on 6 Feb 2026; 4.0.1 on 12 May; 4.1.0 on 17 Jul | confirmed | Nothing. 4.1.0 is still the latest release on 27 Nov | [S1] |
| K2: ELRS 4.x will not connect to 3.x, 2.x or 1.x | confirmed | Nothing. The 4.0.0 notes say so in as many words | [S1][S4] |
| K3: STM32 hardware dropped; PP receiver capped in the target list | corrected | Wording: the target list gives a maximum version of 4.0.0 (not "below"). STM32 removal (R9M, PP, Ghost) is confirmed in the release notes | [S1][S3] |
| K4: ELRS 3.6.4 on 8 Jun 2026 | confirmed | Nothing | [S1] |
| K5: Betaflight 2026.6.1 (2 Aug) adds SPI ELRS 4; v3 default, USE_ELRSV4 for v4 | confirmed | Nothing. 2026.6.2 (16 Sep) is the latest and its notes do not change ELRS defaults | [S2][S5] |
| K7: BetaFPV AIO receiver can run ELRS 4.x | confirmed (partly) | The AIO entry exists in the official target list; a maximum-version key was not re-read, so rely on S3 as before | [S3] |
| K9: BetaFPV LiteRadio firmware stops at ELRS 3 | confirmed | Nothing. Configurator V2.0.1 (13 Aug 2025) is still the latest release | [S6] |
| K10: O4 Wide 13.3 g, 159° FOV | confirmed | Nothing. Oscar Liang measured about 13.6 g | [S23][S26] |
| K11: original O4 weighs 8.2 g | corrected | DJI's 8.2 g excludes the lens mount; 9.2 g with it | [S23] |
| K12: original O4 production stopped | uncertain | Still only Oscar Liang's "reportedly" (page updated 27 Nov); DJI has not said so | [S26] |
| K13: Ascent goggles work only with Ascent air units | confirmed | Nothing. CaddxFPV's FAQ says so. Goggles US$149 confirmed | [S19] |
| K17: Aquila20 kit US$258.99, ELRS V3, about 10 min | confirmed | Nothing | [S8][S29] |
| K23: Zbotic Pavo20 Pro II ₹49,063.22, in stock | confirmed | Price and stock unchanged on 27 Nov | [S40] |
| K24: Zbotic Air75 II ₹14,809, out of stock | confirmed | Unchanged on 27 Nov. Meteor65 Pro II and Aquila16 also still out | [S40] |
| K25: Zbotic Aquila20 kit out of stock | outdated | Back in stock on 27 Nov (price unchanged). Summary, §3.5, §3.7, §3.9, §5 and Table D updated | [S40] |
| K26: Zbotic warranty at least 15 days | confirmed | Nothing. 5 days to report shipping damage also confirmed | [S41] |
| K27: BetaFPV 30-day defect warranty | confirmed | Nothing (exchange or store credit, not cash) | [S13] |
| K28: BetaFPV does not ship batteries to India | corrected | India is on the "Batteries Restricted" list; the policy does not say whether kits with packed batteries ship, so that is marked UNCERTAIN. Expedited shipping suspended; standard 12–30 days. Aadhaar, PAN or KYC and customs-fee warning confirmed | [S13] |
| K29: EMAX US store ships to US and Canada only (policy of 4 Aug 2026) | confirmed | Nothing | [S15] |
| K30: ₹94.24 per US$ (ECB, 13 Nov 2026) | confirmed | ECB history file gives USD 1.1052 and INR 104.1575 for 13 Nov, so 94.24. All ₹ conversions and mark-ups recomputed correctly. The rate is 14 days old; prices move | [S44] |
| Curve Micro 16 weight "48 g, battery unclear" | corrected | 48 g is without a battery (CaddxFPV FAQ: battery not included) | [S19] |
| K16 and §3.8: Meteor75 Pro II O4 56.3 g; 4:00–4:30 vs 5:00 claimed | confirmed | Nothing | [S33] |
| K21: Seeker3 178 g plus 67 g pack = 245 g | confirmed | Nothing. 245 g is the sum of two quoted figures, not a measured all-up weight | [S38] |
| Air65 II / Air75 II "do not flash official Betaflight" | confirmed | Nothing. The BetaFPV note about substitute IMU chips is still on the page | [S9] |
