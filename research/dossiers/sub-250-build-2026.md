# A sub-250 g build for India, Nov 2026: parts, weights, prices

- **Topic ID:** sub-250-build-2026
- **Part:** I. Building your own
- **Status:** v2-checked (reviewed and revised, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

India's lightest drone class is "nano": 250 g or less all-up weight (AUW), meaning the weight of the whole drone with its battery and anything it carries [D6]. This dossier gives two drones you can build at or under that line in November 2026.

- **Build A, a 3-inch digital cruiser for scenery.** It uses a DJI O4 Pro air unit (O4 Wide to save money), four small 1404 motors and a 4S 680 mAh battery. It should weigh about 209–229 g with the battery. Parts cost about ₹53,000–55,000 before the microSD card and import shipping (§4.3). The O4 Wide would cut that to about ₹43,000–45,000, but it was out of stock at FPV Guru on 27 November. Expect roughly 5–7 minutes of gentle cruising per pack.
- **Build B, a cheaper 3-inch analog quad.** It weighs about 180–215 g with a battery, and parts cost about ₹31,000–32,000 (about ₹28,000 only if the discontinued SpeedyBee board returns to stock).

Three honest warnings.

1. **The battery decides the class.** Put a 100 g 4S 850 mAh pack on Build A and it weighs more than 250 g, which makes it a "micro" drone with different rules.
2. **Some parts must come from abroad.** On 27 November 2026 Indian shops had few light 3-inch frames or 3-inch propellers in stock. A frame bought alone from abroad is a legal component import. A complete drone, or every part of one in one parcel, is not.
3. **Staying nano does not settle registration.** Nano drones need no type certificate, no pilot certificate and no insurance, and goggle flying is not prohibited. But they still need a UIN, and DGCA has suspended registration of non-type-certified drones since November 2025 (banner still live on 27 Nov 2026) [D7][D8][D9]. **Until DGCA reopens registration, or confirms that its email route covers home builds, you cannot lawfully fly this drone anywhere in India (Rule 14). Check DGCA's drone notices before you buy parts.**

Building this is fiddlier than a 5-inch build: small solder pads, all-in-one boards and a tight weight budget.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | India's nano class | All-up weight including payload 250 g or less; micro is above 250 g up to 2 kg (Drone Rules 2021, Rule 5) | VERIFIED | [D6] | 2026-11 |
| K2 | Typical 3-inch micro quad | "typically" under 250 g with battery, 4–6 min per pack; ready-made PNP weights 139–199 g without battery | PROBABLE | [S1] | 2025-10 |
| K3 | Motor KV for 3-inch on 4S | 4000–4500 KV on 4S (Oscar Liang); ESC of 30 A or more is adequate | PROBABLE | [S1] | 2025-10 |
| K4 | 1404 vs 1505 motors on 3-inch props | 1404 suits efficiency and endurance cruising; 1505 is the newer standard for freestyle punch | PROBABLE | [S1][S2] | 2025-11 |
| K5 | DeepSpace Seeker3 (reference sub-250 3-inch) | 178 g without battery including an O4 Pro; 139 mm wheelbase; 1505 4000 KV; HQ T3×3×3 props; XT30; 4S 650–850 mAh recommended; cruise draw 6–7 A | PROBABLE | [S2] | 2025-11 |
| K6 | Seeker 3 frame kit, sold alone abroad | US$41.79 sale (US$43.99 list); for DJI O4 Pro and O3; 20×20 and 25.5×25.5 mm stack mounts; frame weight not published | PROBABLE | [S3] | 2026-11-27 |
| K7 | Light 3-inch frames at Robu on 27 Nov 2026 | In stock: HSKRC 3-inch 140 mm ₹1,261. Out of stock: HGLRC Sector30CR ₹2,843, HF150 ₹1,589, GEPRC CL30 ₹2,809, Axisflying C30 ₹3,219 | VERIFIED (₹, stock) | [S4][S5] | 2026-11-27 |
| K8 | HSKRC 3-inch 140 mm frame specs | 32 g, 3 mm arms, 19 mm camera mount, 1.5/3 mm plates; stack and motor hole patterns not stated | PROBABLE | [S6] | 2026-11-27 |
| K9 | Other sub-250-capable frames in Indian catalogues | SpeedyBee Bee25 2.5-inch cinewhoop ₹3,499 (TujoRC); TBS Source PodRacer 4-inch ₹2,999, in stock (TujoRC); Flywoo Explorer LR O4 frame ₹3,575, out of stock (FPV Guru) | VERIFIED (₹, stock as shown) | [S7][S8][S12] | 2026-11-27 |
| K10 | SpeedyBee Bee25 frame | 68 ± 2 g; 120 mm wheelbase; 25.5×25.5 mm stack; 9×9 mm motor holes; 1404/1504/1505 at 4300–4800 KV on 4S; 4S 650–1100 mAh; fits O3 directly, other video units need 3D-printed parts | PROBABLE | [S9] | 2026-11-27 |
| K11 | 1404 motors in India | RCINPOWER GTS V3 1404 3850 KV, about 9 g, ₹7,145 per set of 4; AOS Supernova 1404 4000 KV, 10.2 g, ₹7,475 per set of 4; both "2 in stock" (FPV Guru) | VERIFIED (₹, stock); PROBABLE (weights) | [S10][S11] | 2026-11-27 |
| K12 | 1505 motors in India | None found at TujoRC or FPV Guru by search | PROBABLE (search-based absence) | [S26][S27] | 2026-11-27 |
| K13 | MicoAir H743 AIO V2 45A AM32 | 10 g, 25.5×25.5 mm, 3–6S, BEC 5 V 2 A and 12 V 2 A, AM32 ESC firmware; ₹7,499 at TujoRC (stock not shown) | PROBABLE (specs, one retailer); VERIFIED (₹) | [S16][S17] | 2026-11-27 |
| K14 | SpeedyBee F405 AIO 40A (25.5 mm) | 13.6 g (including CNC part); no on-board 9 V BEC (external 5/9 V 2 A module supplied); marked "Discontinued" on SpeedyBee's store; V2 also "Discontinued"; V2 35A ₹9,499 in stock at TujoRC | VERIFIED (BEC, status, ₹, 13.6 g on the page; some units may weigh less without the CNC part) | [S13][S14][S15] | 2026-11-27 |
| K15 | DJI O4 air unit weights and input voltage | O4 Pro 32 g plus two 2.1 g antennas, 7.4–26.4 V; O4 Wide 13.3 g (camera module; about 14.1 g with its 0.75 g antenna) and O4 8.2 g (about 9.9 g with lens mount and antenna), both 3.7–13.2 V (must not take 4S battery voltage) | VERIFIED | [D4][D5] | 2026-11 |
| K16 | DJI O4 prices in India | O4 Pro ₹24,750 (TujoRC) to ₹31,578 (Zbotic); O4 Wide ₹14,475 (FPV Guru, **out of stock on 27 Nov 2026**); O4 ₹20,999 (Zbotic); O4 Pro at TujoRC "only 2 left" on 27 Nov | VERIFIED (₹, stock re-read 27 Nov for TujoRC and FPV Guru) | [D1][D3] | 2026-11-27 |
| K17 | BetaFPV LAVA II 4S LiHV packs | 55 g (580 mAh), 64.2 g (680 mAh), XT30; US$31.99 for two 680 mAh; TujoRC ₹2,299 (one) to ₹4,299 (two) | VERIFIED | [S21][S22] | 2026-11-27 |
| K18 | Tattu R-Line V5 4S 850 mAh | 100 g, 59×30×32 mm, XT30; ₹2,299 in stock at TujoRC | VERIFIED | [S19][S20] | 2026-11-27 |
| K19 | 4S Li-ion pack in Indian stock | TujoRC 4S1P 3000 mAh Molicel, about 214 g, XT60, ₹4,499, in stock | VERIFIED (retailer) | [S23] | 2026-11-27 |
| K20 | Estimated AUW, Build A (O4 Pro, 4S 680 LiHV) | About 217 g (range about 209–229 g); margin to 250 g about 20–40 g | PROBABLE (derived) | §4.2 | 2026-11-27 |
| K21 | Estimated AUW, Build A with a Tattu 4S 850 | About 253 g (range about 245–265 g): micro, not nano | PROBABLE (derived) | §4.2 | 2026-11-27 |
| K22 | Estimated AUW, Build B (analog, Tattu 4S 850) | About 214 g (range about 205–225 g) | PROBABLE (derived) | §4.2 | 2026-11-27 |
| K23 | Estimated parts cost | Build A ≈ ₹53,000–55,000 (O4 Pro) or ≈ ₹43,000–45,000 (O4 Wide, out of stock at FPV Guru on 27 Nov); Build B ≈ ₹31,000–32,000 (₹28,000 only if the Robu SpeedyBee board returns); excludes import shipping and microSD | PROBABLE (derived) | §4.3 | 2026-11-27 |
| K24 | Expected flight time, Build A on 4S 680 | About 5–7 min of gentle cruising; about 3–4 min hard flying | UNCERTAIN (derived from one review) | [S2] §3.6 | 2026-11 |
| K25 | Nano exemptions in India | No type certificate to operate (Rule 13(2)(b)), no remote pilot certificate (Rule 36(a)), no third-party insurance (Rule 44(1) proviso) | VERIFIED | [D6][D9] | 2026-11 |
| K26 | Nano still needs a UIN, and the route is blocked | Rule 14 has no nano exemption; non-TC registration "temporarily suspended" since about 19 Nov 2025 (DGCA banner still live 27 Nov 2026); email route only for "locally manufactured" nano/model drones, and whether a home build counts is unsettled | VERIFIED (text); UNCERTAIN (home builds) | [D7] | 2026-11-27 |
| K27 | Goggles and nano | The nano type-certificate exemption has no VLOS condition, so goggle flying of a nano is not prohibited; a non-TC micro must fly as a "model" within visual line of sight | VERIFIED (text); PROBABLE (micro analysis) | [D8] | 2026-11 |
| K28 | Import status | Drones in built, semi-knocked-down or completely-knocked-down form are prohibited; drone components are "Free"; a complete matched kit can be treated as a knocked-down drone | VERIFIED (law); UNCERTAIN (kit line) | [D10][D11] | 2026-11 |
| K29 | High-altitude penalty | Ideal hover power +19% and flight time ×0.84 at 3,500 m (standard atmosphere) | VERIFIED (theory) | [D15] | stable |

## 3. Detailed findings

### 3.1 Why a sub-250 g build, and what "250 g" really means

**The rule.** Rule 5 of the Drone Rules 2021 classes drones by maximum all-up weight including payload. Nano is 250 g or less; micro is more than 250 g and up to 2 kg [D6]. For an FPV quad the "payload" is everything on it: battery, air unit, GPS, action camera, strap and even a lens filter.

**Why 3 inches.** Oscar Liang describes a 3-inch quad as typically under 250 g with its battery. It handles wind far better than a whoop, flies 4–6 minutes per pack and can carry a small action camera [S1]. Another project dossier records that 4 inches is the largest size that comfortably meets 250 g, and that 6S 3.5-inch cinewhoops are never sub-250 g [D2].

**What the class is good for.** A light 3-inch suits the dream in PROJECT.md §1: smooth flying with goggles through a scenic place. It is quieter than a 5-inch. Oscar Liang calls the Seeker3 "noticeably quieter" than a typical 5-inch [S2]. It is also legally lighter (§3.10).

**What the class is not good for.**
- Strong wind and long range.
- High mountain air, where thin air steals thrust (§3.7).
- Carrying a GoPro-class camera: the extra weight takes the quad over 250 g.

**The decisive point.** The battery, not the frame, usually decides the class. The Seeker3 is 178 g without a battery. It reaches 245 g only with the largest workable sub-250 pack, a 67 g 4S 720 mAh LiHV [S2][D2]. With a 100 g 4S 850 mAh LiPo the same drone is about 278 g, which is micro (our arithmetic from [S2][S20]).

### 3.2 What Indian shops actually stocked on 27 November 2026

Earlier research found no light 3-inch frame in Indian stock on 15 November [D1]. We re-checked four shops on 27 November. Here is what we found.

**Frames.**
- *Robu.* Its "3 inch frame" search listed ten frames. Only two were in stock: the heavy SpeedyBee Bee35 3.5-inch (₹5,419) and the HSKRC 3-inch 140 mm racing frame (₹1,261) [S4]. Out of stock:
  - HGLRC Sector30CR (₹2,843), whose listing confirms 20×20 to 25.5×25.5 mm mounts and four 3-inch prop guards [S5];
  - HF150 (₹1,589);
  - GEPRC CL30 (₹2,809);
  - Axisflying Cineon C30 (₹3,219 to ₹6,909);
  - both HGLRC Rekon35 3.5-inch long-range frames [S4].
- *TujoRC.* Its "Micro Frames 2″–3″" category returned "Not found", and a "3inch" search found no 3-inch frame [S28]. Searches for "1505" and "1404" brought up two sub-250-class frames:
  - the SpeedyBee Bee25 2.5-inch cinewhoop frame (₹3,499, Standard or Pro version, add-to-cart shown);
  - the TBS Source PodRacer 4-inch (₹2,999, "In stock") [S26][S7][S8].
- *FPV Guru.* Lists the Flywoo Explorer LR O4 frame kit (₹3,575), out of stock [S12]. Its page says the O4/O4 Pro version changes only the camera and antenna mounts from the O3 version and fits DJI O3, O4 and O4 Pro [S12].
- *Zbotic.* Lists the HSKRC 3-inch 140 mm frame at ₹1,140, out of stock [S6].

**Motors.**
- FPV Guru had two 1404 motor sets, each "2 in stock" [S10][S11]:
  - RCINPOWER GTS V3 1404 3850 KV, about 9 g, 9×9 mm mounts, 1.5 mm shaft, ₹7,145 per set of 4;
  - AOS Supernova 1404 4000 KV, 10.2 g, 9 mm M2 mounts, ₹7,475 per set of 4. Its page says it is built for 3–4S and 2.5–4-inch props.
- Searches for "1505" found no 1505 motors at TujoRC or FPV Guru [S26][S27].

**Flight controllers (all-in-one boards).** TujoRC listed three 25.5 mm AIO boards [S15][S16]:
- SpeedyBee F405 AIO V2 35A, ₹9,499, in stock;
- MicoAir H743 AIO V2 45A AM32, ₹7,499, stock not shown;
- GEPRC F722 45A AIO V2, ₹9,499.

Robu listed the SpeedyBee F405 40A AIO at ₹6,899 on 15 November [D18]. On 27 November the same board showed "Out of Stock" at Robu, and SpeedyBee marks it discontinued, so it may not return.

**Batteries.** TujoRC listed these 4S packs [S18][S19][S22][S23]:
- Tattu R-Line V5 850 mAh, ₹2,299, in stock;
- BetaFPV LAVA II 4S 680 mAh, ₹2,299 for one or ₹4,299 for two;
- GEPRC 4S 530 mAh HV, ₹2,299;
- LAVA 4S 450 mAh, ₹1,799;
- Turnigy Graphene 4S 450 mAh, ₹1,999;
- TujoRC's own 4S1P Li-ion packs: 2,800 mAh for ₹3,999 and 3,000 mAh for ₹4,499.

**Propellers.**
- We found no 3-inch open-prop tri-blade (HQ T3×3×3, Gemfan 3016 class) with a readable Indian price.
  - TujoRC's searches showed only 5-inch, whoop and Avata 2 props [S26].
  - FPV Guru's "3 inch propeller" search showed 2.5-inch ducted and 7-inch props [S27].
  - Robu's Gemfan search showed none [S32].
- A web search showed a Quadkart page for Gemfan Hurricane 3016 3-blade props, but Quadkart's bot check (HTTP 403) blocked us, so price and stock are unknown.
- Treat 3-inch props as **an item to import with the frame** until a shop is confirmed. They are cheap, light, and a plain component.

**What this means.** In November 2026 an Indian learner can buy the motors, flight controller, air unit, receiver and batteries for a sub-250 g 3-inch in India. The weak links are a suitable 3-inch frame (thin or out of stock) and 3-inch props (not confirmed). That shapes both designs below.

### 3.3 Build A: 3-inch digital scenic cruiser (DJI O4 Pro, or O4 Wide)

**Design intent.** The aim is smooth, quiet cruising with a clean picture and good recordings. It is not built for hard freestyle. That intent drives three choices.

1. **1404 motors, not 1505.** Oscar Liang says 1404s on 3-inch props are best for "efficiency and endurance flights", not for freestyle where throttle response matters [S1]. 1505s are the newer standard for punch [S2]. 1404s are the size in Indian stock [S10][S11], and they save roughly 15–25 g against 1505s. That 1505 weight is our estimate: no 1505 weight was verified.
2. **The O4 Pro for the picture, or the O4 Wide for the budget.**
   - The O4 Pro has a 1/1.3-inch sensor, records 4K/120 to microSD, and runs straight off a 4S battery (7.4–26.4 V) [D4][D5].
   - The O4 Wide weighs about 14 g (13.3 g camera module plus 0.75 g antenna) instead of about 36 g, costs ₹14,475 instead of ₹24,750 (but was out of stock at FPV Guru on 27 Nov; no other confirmed Indian seller found), and records 4K/60 to 23 GB of internal storage [D4][D1]. But it needs a regulated supply of 13.2 V or less. A 4S pack is 16.8 V when full, so the O4 Wide must run from a 9–12 V BEC (a voltage regulator on the board), never from the battery [D5].
3. **A 25.5 mm AIO board with a 12 V BEC.** The MicoAir H743 AIO V2 45A weighs 10 g. It has a 12 V 2 A BEC suited to DJI units and runs open-source AM32 ESC firmware [S17]. It ships with ArduPilot by default (it also supports Betaflight and INAV), so flash the Betaflight target before following a Betaflight setup guide, and confirm that target exists for this board [S17]. It has no OSD chip for analog video, so it is for digital builds only, not Build B.
   - The SpeedyBee F405 AIO 40A is heavier (13.6 g) and has no on-board 9 V rail; it ships with an external 5/9 V module instead. SpeedyBee's store now marks both versions "Discontinued" [S13][S14].
   - Oscar Liang advises choosing open-source ESC firmware (AM32 or Bluejay) for long-term support, because BLHeli_32 development ended [S1][D18].

**The frame: two routes.**

- **A1, the reference frame (import).** The DeepSpace Seeker 3 frame kit (US$41.79 on sale) is the frame of Oscar Liang's top-pick 3-inch [S1][S3].
  - It is designed for the O4 Pro and O3, with 20×20 and 25.5×25.5 mm stack mounts, a forward GPS mount and a "sub-250g build target" [S3].
  - Its deadcat shape keeps the props out of the camera view, which matters for scenic footage [S2].
  - The ready-made Seeker3 weighs 178 g without a battery with an O4 Pro and GPS fitted [S2]. That proves a sub-250 g O4 Pro 3-inch exists on this frame.
  - Landed cost: US$41.79 × ₹94.20 × 1.351 ≈ ₹5,320 before shipping and courier fees [D14]. Duty is charged on the shipped value, so international shipping attracts duty too, and DHL charges at least ₹1,100 to process duty [D14]. We did not read NewBeeDrone's shipping options or whether it ships to India. As an illustration only, US$25–35 of shipping would put the all-in cost near ₹9,600–10,900. Treat the frame as **about ₹6,500–11,000 landed (UNCERTAIN)** until the shipping price is read. Order props in the same parcel.
- **A2, the Indian-stock frame (cinewhoop).** The SpeedyBee Bee25 2.5-inch frame is ₹3,499 at TujoRC [S8].
  - It weighs 68 ± 2 g and takes 25.5 mm boards and 1404/1504/1505 motors on 9×9 mm holes [S9].
  - Ducts protect the props, which helps near people and obstacles. Oscar Liang measured a Bee25 at about 7–8 minutes on 4S 850 mAh [D2].
  - The catch: SpeedyBee recommends 4300–4800 KV on 4S, while the 1404s in Indian stock are 3850–4000 KV [S9][S10][S11]. It also lists only the O3 as a direct fit; other video units need 3D-printed parts [S9]. The O4 Pro's fit in a Bee25 is UNCERTAIN.
- **Also watch:** the Flywoo Explorer LR O4 frame (₹3,575 at FPV Guru, out of stock) [S12]. It is a 4-inch long-range frame. Oscar Liang measured a complete Explorer LR4 at 171 g dry and 239 g with a 4S 720 mAh LiHV, with about 10 minutes of cruising [D2]. It is the best scenic cruiser in this weight class if it comes back into stock. It drifts in gusts, though: above about 32 km/h of wind, a 5- or 7-inch is better [D2].

**Build A parts list (route A1, O4 Pro).** ₹ prices include GST; dates as shown.

| Part | Pick | Weight (g) | ₹ | Where / status | Fit notes | Source |
|---|---|---|---|---|---|---|
| Frame | DeepSpace Seeker 3 frame kit | ≈45 (est.) | ≈6,500–11,000 landed (UNCERTAIN; shipping unread) | Import (US$41.79) | 20×20 / 25.5 mm stack; O4 Pro camera mount; XT30 at rear on the original | [S3][S2][D14] |
| Motors ×4 | AOS Supernova 1404 4000 KV (alt. RCINPOWER GTS V3 1404 3850 KV, ₹7,145) | 40.8 (36) | 7,475 per set | FPV Guru, 2 in stock | 9 mm M2 holes; 1.5 mm shaft; fit to the Seeker 3's motor holes not confirmed | [S11][S10] |
| AIO FC + 4-in-1 ESC | MicoAir H743 AIO V2 45A AM32 | 10 | 7,499 | TujoRC (stock not shown) | 25.5 mm; 3–6S; 12 V BEC for DJI | [S16][S17] |
| Air unit | DJI O4 Air Unit Pro | 32 + 4.2 antennas | 24,750 | TujoRC, only 2 left (27 Nov); ₹31,578 Zbotic (15 Nov) | Powers from 4S directly | [D1][D3][D4] |
| Receiver | SpeedyBee Nano 2.4G ELRS | ≈1 (est.) | 1,399 | TujoRC (15 Nov) | Must match the radio's ELRS major version | [D1][D13] |
| Props | 3-inch tri-blade, e.g. HQ T3×3×3, 3 sets | ≈10 per set (est.) | ≈600–900 (est.) | Import with the frame | T3×3×3 is the Seeker3's stock prop | [S2] |
| Batteries ×2 | BetaFPV LAVA II 4S 680 mAh LiHV | 64.2 each | 4,299 (two) | TujoRC | XT30; charge only in LiHV mode | [S21][S22] |
| Small parts | XT30 pigtail (₹299), strap, small capacitor, M2 screws, heat-shrink | ≈10 (est.) | ≈700 (est.) | TujoRC and others | | [S18] |
| microSD card | V30 or faster, for the O4 Pro (4 GB built in) | ≈0.5 (est.) | ≈500–1,000 (est.; Indian price not read) | Various | Not in the weight total; add ≈0.5 g | [D4] |
| *Optional* GPS | HGLRC M100 Mini (₹1,599) or GOKU GM10 Mini V3 (₹2,299) | ≈5 (est.) | 1,599–2,299 | TujoRC | Adds GPS Rescue; eats margin | [S24] |
| **Total (no GPS)** | | **≈153 dry, ≈217 with one pack** | **≈53,000–55,000 before microSD and shipping beyond the landed range** | | | §4.3 |

**Build A with the O4 Wide instead.**
- Swap the O4 Pro for the O4 Wide (about 14 g, ₹14,475, out of stock at FPV Guru on 27 Nov, so this route depends on a restock) and power it from the AIO's 12 V BEC [D1][D4][S17]. The parts total falls to about ₹43,000–45,000 and dry weight to about 131 g.
- The Seeker 3 frame's camera mount is sized for O4 Pro/O3 cameras. Oscar Liang notes that Flywoo sells adapters that convert the O4 Lite camera to O4 Pro or O3 camera sizes [S1]. Whether that adapter fits the O4 Wide camera was not verified (UNCERTAIN).
- With 23 GB of internal recording, the O4 Wide needs no microSD card. The O4 Pro has only 4 GB built in, so it needs a fast microSD card [D4].

### 3.4 Build B: 3-inch analog quad (cheaper, learner-proof)

**Design intent.** Build B is a cheap, light quad for learning to build, crash and repair. It is not a scenic camera: analog goggles record only a low-resolution DVR. It keeps a large margin under 250 g, so it can carry the cheaper, heavier 850 mAh packs and stay nano.

| Part | Pick | Weight (g) | ₹ | Where / status | Fit notes | Source |
|---|---|---|---|---|---|---|
| Frame | HSKRC 3-inch 140 mm | 32 | 1,261 | Robu, in stock 27 Nov | 3 mm arms; 19 mm camera mount; **stack and motor hole patterns not stated: confirm 25.5 mm (or 20×20) and 9×9 mm before buying** | [S4][S6] |
| Motors ×4 | RCINPOWER GTS V3 1404 3850 KV | 36 | 7,145 per set | FPV Guru, 2 in stock | 9×9 mm holes; 1.5 mm shaft | [S10] |
| AIO FC + ESC | SpeedyBee F405 AIO V2 35A (TujoRC ₹9,499, in stock). The 40A at Robu (₹6,899 on 15 Nov) was out of stock on 27 Nov and is discontinued | 13.6 | 9,499 (6,899 if the 40A returns) | TujoRC / Robu | 25.5 mm; 3–6S; 5 V pad for the analog camera. No 9 V rail on board (external 5/9 V module). VTX supply: see the VTX row | [D18][S13][S15] |
| Camera | Caddx Ant 1200 TVL (₹1,845, FPV Guru) or generic 1200 TVL 2.1 mm (₹1,543, Robocraze) | ≈2–4 (est.) | 1,543–1,845 | 15 Nov | Check the camera width against the 19 mm mount; a 14 mm "nano" camera needs an adapter | [D1] |
| VTX | HGLRC Zeus 800 mW (20×20 or 30×30) | ≈5–7 (est.) | 3,843 | Robocraze, "only 3 left" (27 Nov; ₹3,799 on 15 Nov) | **Set to 25 mW** for India; 20×20 must fit the frame. **Input voltage UNCERTAIN**: Robocraze's page gives none and we did not find HGLRC's spec sheet. Read it, then choose 5 V, the external BEC module or battery | [D1][D13] |
| VTX antenna | Small 5.8 GHz antenna | ≈2 (est.) | ≈200 (est.) | Various | Never power the VTX without it | [D5] |
| Receiver | SpeedyBee Nano 2.4G ELRS | ≈1 (est.) | 1,399 | TujoRC | 2.4 GHz only in India | [D1][D13] |
| Props | 3-inch tri-blade, 3 sets | ≈10 per set (est.) | ≈600–900 (est.) | Import or confirm stock | | §3.2 |
| Batteries ×2 | Tattu R-Line V5 4S 850 mAh | 100 each | 4,598 (two) | TujoRC, in stock | XT30 | [S19][S20] |
| Small parts | XT30 pigtail, strap, screws, heat-shrink | ≈10 (est.) | ≈700 (est.) | | | [S18] |
| **Total** | | **≈114 dry; ≈214 with an 850** | **≈31,000–32,000** (≈28,000 if the 40A returns) | | | §4.3 |

**Alternative frame for B.** If the HSKRC's mounts do not fit, the HGLRC Sector30CR is a better-documented choice. Its Robu listing confirms 20×20 to 25.5×25.5 mm mounts and four prop guards [S5], but it was out of stock on 27 November (₹2,843) [S4]. The TBS Source PodRacer 4-inch (₹2,999, in stock at TujoRC) is a 4-inch "ultralight concept" racing frame for AIO boards, small motors and t-mount props [S7][S30]. Its 4-inch weight (35 g in retailer listings) was not confirmed on an opened page.

**A cheap digital middle option.** FPV Guru lists a Walksnail Ascent HD Lite+ VTX kit at ₹4,875 [S10].
- Ascent Lite+ weighs 10.5 g and has 35 ms average latency, 500 mW and no on-board recording [D4].
- It needs Ascent goggles, which are not compatible with Walksnail Avatar and were not found for sale in India [D4].
- Oscar Liang judges its image noticeably worse than DJI or Avatar [D4].
- It fits Build B's weight budget, but plan the goggles first.

### 3.5 Weight budget and battery options (how honest is the margin?)

**How we built the numbers.** Each weight comes from a manufacturer or retailer listing where we found one. Otherwise it is an estimate marked "est.". Two independent checks agree within about 10 g:

- **Bottom-up (Build A, O4 Pro):** frame ≈45 + motors 40.8 + AIO 10 + O4 Pro 36.2 + receiver ≈1 + props ≈10 + leads, capacitor, strap and screws ≈10 = **≈153 g dry**.
- **Top-down (from the Seeker3):** 178 g dry with 1505 motors, a 20×20 F722 stack and GPS [S2]. Remove GPS (≈5 g est.), and swap 1505s for 1404s (≈15–25 g est.). That gives about 150–160 g. The Seeker3's frame weight is not published, so the ≈45 g frame figure is itself an estimate back-calculated this way (UNCERTAIN).

**Battery table for Build A (dry ≈153 g, range ≈145–165 g).**

| Pack | Pack weight | AUW (centre) | AUW (range) | Class | Source |
|---|---|---|---|---|---|
| LAVA II 4S 580 mAh LiHV | 55 g | ≈208 g | 200–220 g | Nano, ≈30–50 g margin | [S21] |
| LAVA II 4S 680 mAh LiHV | 64.2 g | ≈217 g | 209–229 g | Nano, ≈20–40 g margin | [S21] |
| Sub250 4S 720 mAh LiHV (not seen in India) | 67 g | ≈220 g | 212–232 g | Nano | [S2] |
| Tattu R-Line V5 4S 850 mAh | 100 g | ≈253 g | 245–265 g | **Micro** on most builds | [S20] |
| TujoRC 4S1P 3000 mAh Li-ion | ≈214 g | ≈367 g | 359–379 g | **Micro**; too heavy for 1404 motors (§3.6) | [S23] |

**For Build A with the O4 Wide,** subtract about 22 g (36.2 − 14.1, antenna included). A Tattu 850 then lands at about 231 g (range about 223–243 g) and may stay nano. Weigh to be sure.

**For Build B (dry ≈114 g, range ≈105–125 g),** the Tattu 850 gives about 214 g (205–225 g), and the LAVA II 680 about 178 g.

**Rules of thumb that follow.**
1. **Weigh, don't add up.** Our ranges are ±10–15 g. A ₹500 kitchen scale reading to 1 g settles it. We did not verify a specific scale or price.
2. **The pack sets the class.** A 36 g difference between packs (Tattu 850 vs LAVA II 680) moves Build A across the line [S20][S21].
3. **Every extra is weight.** GPS (≈5 g), an ND filter, a bigger antenna or TPU mounts all eat the margin. DJI's own camera drones show how thin "sub-250" can be: DJI lists the Mini 5 Pro at 249.9 g ± 4 g [D2]. That is a reminder to keep a real margin, not a fraction of a gram.
4. **One build, two classes is a grey zone.** The Rules speak of *maximum* all-up weight [D6]. How DGCA would treat a quad that is nano on one pack and micro on another is not settled in anything we found (UNCERTAIN). The safe course is to own and fly only packs that keep it under 250 g. Carry the heavier packs only for a separate, micro-class build.

### 3.6 How long will it fly, and how does it behave?

**Flight time (derived, UNCERTAIN).**
- *Measured anchor.* Oscar Liang measured 6–7 A of cruise current on the Seeker3, without stating the take-off weight. His flight-time lines are for 4S 850 mAh packs, so the weight was probably about 278 g (178 g plus a 100 g pack), not 245 g. He got about 4–5 minutes of aggressive freestyle, 5–7 minutes on a 4S 850 mAh LiPo, and "up to 15 minutes" on a 4S 3000 mAh Li-ion pack [S2]. Another dossier records about 7 minutes of cruising on 4S 850 [D2].
- *Scaling to our build.* Ideal hover power rises with weight to the power 1.5. Scaling from 245 g (217/245)^1.5 ≈ 0.83 gives about 5–6 A. Scaling from the likelier 278 g anchor, (217/278)^1.5 ≈ 0.69 gives about 4.5–5 A, which would stretch the time to roughly 6.5–7.5 minutes. We keep the cautious 5–6 A estimate (estimate; the weight basis is unstated). The 1404's lower torque may cost some efficiency.
- *Time.* Using 80% of a 680 mAh pack (544 mAh) at 5–6 A gives 0.544 ÷ 5.5 × 60 ≈ **6 minutes** (range about 5.4–6.5 minutes). Landing guidance is 3.5–3.6 V per cell under load [D16].
- *Realistic expectation:* **about 5–7 minutes gentle, 3–4 minutes hard.** The Explorer LR4 4-inch does about 10 minutes on a sub-250 pack [D2]. Bigger, slower props are more efficient, and that is the 4-inch's advantage.

**Li-ion endurance (micro only).**
- A 4S Li-ion pack makes this a micro drone, and our 1404 build is the wrong platform for it. A 214 g pack nearly doubles the take-off weight (≈367 g).
- Oscar Liang's "up to 15 minutes" was on the Seeker3's stronger 1505 motors [S2].
- Thrust-to-weight of 3:1–4:1 is the guide for slow cinematic flight, and 2:1 is the bare minimum [D17]. We could not verify 1404 thrust figures, so whether this build reaches 3:1 at 367 g is UNCERTAIN.
- Li-ion suits 4-inch long-range frames, such as the LR4 at about 365 g with an 18650 pack and almost 30 minutes [D2]. Land Li-ion packs at about 3.0 V per cell [D16].

**Speed and handling.**
- Oscar Liang clocked the 1505-powered Seeker3 at about 150 km/h and found it "fast, nimble" yet "almost vibration-free" [S2].
- With 1404s, expect a softer, more floaty feel: good for smooth cruising, weaker in hard turns [S1].
- The Explorer LR4's best cruise is 45–60 km/h [D2]. That is a realistic scenic cruising speed for this class.

**Wind.**
- Makers rarely publish wind ratings for FPV quads [D15]. Oscar Liang flew the Seeker3 in about 20 mph (≈32 km/h) of wind and says it handled it "surprisingly well" [S2]. His Explorer LR4 review warns of drift in gusts and suggests a 5- or 7-inch above about 20 mph [D2].
- For comparison, DJI rates its 151–377 g goggle drones at 10.7 m/s (38.5 km/h) as the most they can resist, not a comfortable flying wind [D15].
- A light 3-inch with 1404s has less reserve than the Seeker3.
- Practical rule (our judgement): plan scenic flights for forecast gusts under about 20–25 km/h. Fly upwind first, so the trip home is downwind, and stay low near ridges.
- Ground speed into wind is airspeed minus wind [D15]. At a 50 km/h cruise into a 30 km/h gust you cover only 20 km/h over the ground.

**High altitude (Himalaya, Ladakh).**
- **Check the zone first.** Much of Ladakh (Leh town, Nubra, Pangong, Tso Moriri, Hanle, Kargil, Drass) was a red zone on the DigitalSky map on 27 Nov 2026, and for a hobbyist red means no. Fly only at points the map shows green (for example Thiksey, Hemis, Alchi, Lamayuru, Khardung La, Chang La), and check for district orders [D19]. The altitude arithmetic below applies equally to green high-altitude places such as Spiti or Manali.
- Air density at 3,500 m is 70% of sea level [D15]. Ideal hover power rises by about 19% and flight time falls to about 0.84×. A lab test at a 4,500 m equivalent measured +40% power against +32% from theory [D15].
- For Build A on a 680 pack: 6 min × 0.84 ≈ **5 minutes** at 3,500 m, less in wind.
- Motors spin faster in thin air, so thrust falls less than density [D15]. But a 1404 build already has a modest thrust margin. A 1505 build, or a 4-inch, keeps more reserve in the mountains (our assessment). This is a reason to prefer the 1505 route for mountain trips if 1505s can be bought or imported.
- Cold cuts battery capacity: a cell giving 100% at 27 °C gives about 50% at −18 °C [D15]. Keep packs warm until take-off.

**Heat (Indian plains).**
- DJI rates the O4, O4 Wide and O4 Pro for −10 to 40 °C [D15].
- From a cold start at 25 °C, the O4 and O4 Wide last only about 2.5–3 minutes on the ground before thermal protection. The O4 Pro lasts up to 20 minutes [D4][D15].
- In summer, power the drone only when ready to take off, and do bench work under a fan [D18].
- LiPo cycle life falls about 40% at 40 °C against use at 20 °C [D16].

### 3.7 Compatibility checklist (what must match)

| Interface | Build A | Build B | Why it matters | Source |
|---|---|---|---|---|
| Stack/AIO mount | 25.5×25.5 mm (Seeker 3 also takes 20×20) | 25.5 mm AIO; **confirm the HSKRC holes** | Board must bolt to the frame | [S3][S6] |
| Motor mount | 9×9 mm M2 (1404) | Same | Frame arm holes must match | [S10][S11][S9] |
| Shaft and props | 1.5 mm shaft; 3-inch tri-blade with matching hub | Same | Prop hub must fit the shaft | [S10] |
| Cell count and KV | 4S, 3850–4000 KV (Oscar: 4000–4500 KV for 4S 3-inch) | Same | KV is chosen for one voltage | [S1] |
| Battery connector | XT30 | XT30 | Seeker3 and LAVA II use XT30; the Li-ion pack has XT60 | [S2][S21][S23] |
| Video power | O4 Pro: battery voltage OK (7.4–26.4 V). O4 Wide or O4: ≤13.2 V, so use the AIO's 9–12 V BEC | Analog camera and VTX: 5 V or battery as rated | Over-voltage kills the air unit | [D5][S17] |
| Video and goggles | DJI goggles only (Goggles 3, N3, 2, Integra) | Any analog 5.8 GHz goggles | Systems do not cross-talk | [D4] |
| Radio link | ELRS 2.4 GHz receiver on a full UART; same ELRS major version as the radio (4.x does not talk to 3.x) | Same | No link means no flight | [D13][D5] |
| ESC firmware | AM32 (MicoAir) or Bluejay (SpeedyBee) | Bluejay | Open firmware keeps being updated | [S1][S17][S13] |
| India radio settings | 2.4 GHz control; 5.8 GHz video inside 5725–5875 MHz; 25 mW is the clearly lawful video power | Same; set the analog VTX to 25 mW and avoid edge channels | WPC rules | [D13] |

### 3.8 Tools, skills and what is harder than a 5-inch build

**Tools.**
- The general kit from the first-build dossier applies: temperature-controlled iron, 63/37 or 60/40 rosin-core solder, flux, multimeter and smoke stopper. It costs about ₹5,900 bare-minimum or ₹9,650 recommended [D5].
- Additions for a 3-inch:
  - **A fine-tip iron.** The Miniware TS21 (₹1,999 at TujoRC) is "fantastic" for drones of 3 inches and smaller but struggles on big joints. It needs a USB-C PD source of 100 W or more [D5].
  - **Smoke stopper set to 1 A** for 3-inch and smaller [D5].
  - Fine tweezers, 1.5 mm and 2 mm hex drivers (M2 screws), a magnifier or bright lamp, and a 1 g scale.
- Charger: a 4S-capable charger with a **LiHV (4.35 V per cell) mode** if you buy LAVA II packs [D16][S21].

**What is harder than a 5-inch.**
1. **Small pads.** AIO motor pads are small and lift off if heated too long. Low heat can make it worse, because the iron stays on longer [D5]. Plan 12 motor joints plus the XT30 and receiver wires.
2. **AIO risk.** One burnt ESC channel on an AIO means replacing the whole board, flight controller included [D18]. Use the smoke stopper on first power-up.
3. **Tight space.**
   - The O4 Pro's coaxial camera cable and the U.FL antenna connectors are fragile [D20].
   - In a 3-inch everything sits within a few millimetres of a spinning prop. Route the antennas and the XT30 lead away from props; the Seeker3 mounts its XT30 at the rear for this reason [S2].
4. **Weight discipline.** Every gram of solder, glue and zip-tie counts (§3.5). On a 5-inch nobody notices 10 g; here it can change your legal class.
5. **Voltage traps.** Feeding an O4 Wide straight from a 4S pack destroys it [D5]. One Seeker3 owner warns exactly this [S2] (reader comment, Tier C).
6. **Setup quirks.** Oscar Liang's Seeker3 notes show three small traps [S2]:
   - the receiver powering only from the battery;
   - a current sensor needing a scale of 275;
   - an OSD canvas stuck on analog until re-selected.
   Expect a similar evening of settings on any 3-inch.

**Time.** For an AIO build with soldered motors, the first-build dossier estimates 2–4 hours of soldering plus 1–3 hours of setup for a first-timer [D5]. A 3-inch AIO is close to that pattern. Allow a full weekend.

### 3.9 Where to buy: India first, import the gaps as parts

**Buy in India.**
- Motors (1404), the AIO, the DJI air unit (O4 Pro ₹24,750 in India against a US list of US$229–289), the receiver, batteries, charger, tools and goggles [D1][D14][S10][S11][S16].
- LiPos especially. Of ten foreign stores checked, none clearly ships LiPos to India [D10].

**Import as loose parts.**
- The frame (when no suitable Indian stock exists) and 3-inch props. Possibly 1505 motors, if you want the stronger Build A.
- A personal import by post or courier pays 30.98% duty, plus about 4.13% card fee. That makes the landed floor 1.351 × the foreign price, before shipping [D14].

**Keep parcels to "parts", not "a drone".**
- DGFT prohibits importing drones in built (CBU), semi-knocked-down (SKD) or completely-knocked-down (CKD) form. There is no weight exception, so sub-250 g drones are covered [D10].
- Components remain "Free" [D10].
- Under the classification rule for incomplete articles, an unassembled set with the essential character of the drone is classed as the drone [D10]. So **do not order frame, motors, AIO, air unit and receiver together from one foreign shop.** Import only the missing pieces.

**A friend travelling to India.**
- The evidence memo concludes that a friend may lawfully carry loose FPV parts. Duty is 35% on value above the ₹75,000 free allowance; the memo's 38.5% figure was corrected to 35% [D11][D12].
- A complete matched kit can be treated as a knocked-down drone.
- Radios, VTXs and goggles carry an unsettled WPC-licence question [D11].
- A friend must never bring a complete sub-250 g drone (a Seeker3 or a bind-and-fly whoop) [D11].

**Ready-made alternative in India.** Zbotic listed the BetaFPV Pavo20 Pro II (2.2-inch, O4 Pro, 168–177 g with a 4S pack) at ₹49,063, in stock on 15 November [D3][D2]. That is about the same money as Build A's parts. Building is a learning choice, not a saving. The registration gate (§3.10) applies to both.

### 3.10 What staying nano changes legally (from the law dossiers; not re-researched)

**What nano removes.**
- No type certificate to operate (Rule 13(2)(b)).
- No remote pilot certificate (Rule 36(a)).
- No third-party insurance (Rule 44(1) proviso) [D6][D9].

A non-commercial micro drone also needs no pilot certificate. But it does need third-party insurance [D9], and a type certificate unless it qualifies as a "model RPAS" [D6].

**Goggles.**
- The nano exemption from type certification has no visual-line-of-sight (VLOS) condition, and no rule requires VLOS. Flying a nano with goggles is therefore not prohibited, though a spotter is the wise default [D8].
- A micro drone without a type certificate can fly only as a "model", which must be "operated within visual line of sight". Goggles-only flight almost certainly fails that condition [D8].
- **For a learner whose dream is goggle flying, staying nano, once the drone has a UIN, is the cleanest legal position the Rules offer.** It is also why the battery choice in §3.5 matters. Until it has a UIN, the drone cannot lawfully fly (see below).

**What nano does not remove.**
- *UIN registration.* Rule 14 bars flying without a UIN unless exempted, and nano has no exemption [D7].
  - DGCA "temporarily suspended" registration of non-type-certified drones on or about 19 November 2025. The notice was still live on 27 November 2026 (DGCA Drones page banner, last updated that day) [D7].
  - The only advertised route is an email route for "locally manufactured non-TC UAS in India (Nano/Model; under Rule 13)". It is not settled whether a quad assembled at home from imported parts counts, or who would issue its serial number [D7].
  - In plain words: today there is no routine way for an individual to register a home-built nano. **Until DGCA reopens registration, or confirms that its email route covers home builds, you cannot lawfully fly this drone anywhere in India, even in a green zone (Rule 14). Check DGCA's drone notices before you buy parts.**
- *Airspace zones.* The red, yellow and green zones apply regardless of weight. Rule 22 has no weight exemption [D19]. Check DigitalSky before every flight (Rule 21) [D6].
  - **Where can I fly it?** Green zones only, which need no permission. At most 400 ft (120 m) above ground, and only 200 ft in the 8–12 km band around an airport (Rules 3 and 22) [D19]. District police orders, protected places (national parks, ASI monuments), private land and crowds can still rule out a green spot. Check the map and local orders before every flight. See the airspace, police-orders and protected-places dossiers (india-airspace-map-zones, india-police-orders-and-security-areas, india-protected-places-heritage-wildlife).
- *Dangerous flying.* Wilfully flying so as to endanger people or property is an offence under the Bharatiya Vayuyan Adhiniyam (s.26): up to 2 years, a fine of up to ₹1 crore, or both [D6]. Ordinary unsafe flying is a Rule 26 contravention.
- *Radio law.* The WPC rules on bands and power apply to every transmitter on the drone (§3.7) [D13].
- *Registration paperwork.* If registration reopens, swapping the flight controller or radio of a registered drone needs an update within 7 days [D6]. A tinkerer's build will meet this rule.

## 4. Data tables

### 4.1 Prices and stock read for this dossier (₹ incl. GST)

| Item | ₹ | Retailer | Stock | Date | Source |
|---|---|---|---|---|---|
| HSKRC 3-inch 140 mm frame | 1,261 | Robu | In stock | 2026-11-27 | [S4] |
| HSKRC 3-inch 140 mm frame | 1,140 | Zbotic | Out of stock | 2026-11-27 | [S6] |
| HGLRC Sector30CR 3-inch frame | 2,843 | Robu | Out of stock | 2026-11-27 | [S4][S5] |
| HF150 3-inch frame | 1,589 | Robu | Out of stock | 2026-11-27 | [S4] |
| GEPRC CL30 frame | 2,809 | Robu | Out of stock | 2026-11-27 | [S4] |
| SpeedyBee Bee35 3.5-inch frame (too heavy for nano) | 5,419 | Robu | In stock | 2026-11-27 | [S4] |
| SpeedyBee Bee25 2.5-inch frame | 3,499 | TujoRC | Add-to-cart shown | 2026-11-27 | [S8] |
| TBS Source PodRacer 4-inch frame | 2,999 | TujoRC | In stock | 2026-11-27 | [S7] |
| Flywoo Explorer LR O4 frame (4-inch) | 3,575 | FPV Guru | Out of stock | 2026-11-27 | [S12] |
| DeepSpace Seeker 3 frame kit | US$41.79 (≈₹5,320 landed floor) | NewBeeDrone | Listed | 2026-11-27 | [S3][D14] |
| RCINPOWER GTS V3 1404 3850 KV ×4 | 7,145 | FPV Guru | 2 in stock | 2026-11-27 | [S10] |
| AOS Supernova 1404 4000 KV ×4 | 7,475 | FPV Guru | 2 in stock | 2026-11-27 | [S11] |
| MicoAir H743 AIO V2 45A AM32 | 7,499 | TujoRC | Not shown | 2026-11-27 | [S16] |
| SpeedyBee F405 AIO V2 35A | 9,499 | TujoRC | In stock | 2026-11-27 | [S15] |
| GEPRC F722 45A AIO V2 | 9,499 | TujoRC | Not checked | 2026-11-27 | [S15] |
| SpeedyBee F405 AIO 40A (discontinued) | 6,899 | Robu | Out of stock | 2026-11-27 | [D18] |
| DJI O4 Air Unit Pro | 24,750 / 31,578 | TujoRC / Zbotic | TujoRC only 2 left (27 Nov); Zbotic in stock (15 Nov) | 2026-11-27 / 11-15 | [D1][D3] |
| DJI O4 Wide | 14,475 | FPV Guru | **Out of stock** | 2026-11-27 | [D1] |
| HGLRC Zeus 800 mW VTX | 3,843 | Robocraze | Only 3 left | 2026-11-27 | [D1] |
| DJI O4 Air Unit | 20,999 | Zbotic | In stock | 2026-11-15 | [D3] |
| Walksnail Ascent HD Lite+ VTX kit | 4,875 | FPV Guru | Listed | 2026-11-27 | [S10] |
| SpeedyBee Nano ELRS receiver | 1,399 | TujoRC | Listed | 2026-11-15 | [D1] |
| Tattu R-Line V5 4S 850 mAh | 2,299 | TujoRC | In stock | 2026-11-27 | [S19] |
| BetaFPV LAVA II 4S 680 mAh (1 / 2) | 2,299 / 4,299 | TujoRC | Not shown | 2026-11-27 | [S22] |
| GEPRC 4S 530 mAh HV | 2,299 | TujoRC | Listed | 2026-11-27 | [S18] |
| LAVA 4S 450 mAh | 1,799 | TujoRC | Listed | 2026-11-27 | [S18] |
| TujoRC 4S1P 3000 mAh Li-ion (Molicel) | 4,499 | TujoRC | In stock | 2026-11-27 | [S23] |
| 4S whoop pigtail (XT30) | 299 | TujoRC | Listed | 2026-11-27 | [S18] |
| HGLRC M100 Mini GPS / GOKU GM10 Mini V3 GPS | 1,599 / 2,299 | TujoRC | Listed | 2026-11-27 | [S24] |

### 4.2 Weight budgets (grams)

| Part | Build A (O4 Pro) | Build A (O4 Wide) | Build B (analog) | Basis |
|---|---|---|---|---|
| Frame | ≈45 (est.) | ≈45 (est.) | 32 | Back-calculated from [S2]; [S6] |
| Motors ×4 | 40.8 (AOS) | 40.8 | 36 (RCINPOWER) | [S11][S10] |
| AIO | 10 (MicoAir) | 10 | 13.6 (SpeedyBee) | [S17][S13] |
| Video | 32 + 4.2 antennas | ≈14.1 (13.3 + 0.75 antenna) | Camera ≈3 + VTX ≈6 + antenna ≈2 (est.) | [D4]; estimates |
| Receiver | ≈1 (est.) | ≈1 | ≈1 | Estimate |
| Props (one set) | ≈10 (est.) | ≈10 | ≈10 | Estimate |
| Leads, XT30, capacitor, strap, screws | ≈10 (est.) | ≈10 | ≈10 | Estimate |
| **Dry weight** | **≈153** | **≈131** | **≈114** | Sum |
| + LAVA II 4S 680 (64.2) | ≈217 | ≈195 | ≈178 | [S21] |
| + Tattu 4S 850 (100) | ≈253 (micro) | ≈231 | ≈214 | [S20] |
| Uncertainty | ±10–15 | ±10–15 | ±10 | Our judgement |

### 4.3 Cost arithmetic (₹)

**Build A, O4 Pro (route A1).**
- Low: 6,500 (frame landed) + 7,475 + 7,499 + 24,750 + 1,399 + 600 (props) + 4,299 (two packs) + 700 (small parts) = 53,222.
- High: frame 8,000 and props 900 = 55,022.
- Frame low/high reflect the older ₹6,500–8,000 landed estimate; with unread shipping the frame could reach about ₹11,000, which would lift the high total to about 58,000. Not included: a microSD card (about ₹500–1,000, estimate).
- **≈ ₹53,000–55,000 (shipping-dependent, see above).** With the O4 Wide (−₹10,275; out of stock at FPV Guru on 27 Nov): **≈ ₹43,000–44,700.** Optional GPS: +₹1,599–2,299.

**Build B, analog.**
- Old low (Robu 40A at ₹6,899, now out of stock): 1,261 + 7,145 + 6,899 + 1,543 + 3,799 + 200 (antenna) + 1,399 + 600 + 4,598 + 700 = 28,144.
- Current low (V2 35A ₹9,499, Zeus ₹3,843, generic camera): 1,261 + 7,145 + 9,499 + 1,543 + 3,843 + 200 + 1,399 + 600 + 4,598 + 700 = 30,788.
- High (V2 ₹9,499, Caddx Ant, Zeus ₹3,843, props 900): 1,261 + 7,145 + 9,499 + 1,845 + 3,843 + 200 + 1,399 + 900 + 4,598 + 700 = 31,390.
- **≈ ₹31,000–32,000** (about ₹28,000 only if the 40A returns). The VTX power source is unresolved and may add a small BEC.

**All-in for a learner starting from nothing** (radio, goggles, charger, tools and simulator from [D1][D3][D5]).

| | Build A (O4 Pro) | Build B (analog) |
|---|---|---|
| Parts | 53,000–55,000 | 31,000–32,000 |
| Radio (RadioMaster Pocket ELRS) | 7,504–10,559 | 7,504–10,559 |
| Goggles | 38,986 (N3, Zbotic, backorder) – 47,999 (Goggles 2) | 11,049–11,499 (EV800) |
| Charger (4S, LiHV mode) | 3,399–5,499 | 3,399–5,499 |
| Tools | 5,900–9,650 (+1,999 for a TS21) | 5,900–9,650 |
| Simulator (Liftoff, Steam India) | 899 | 899 |
| **Total** | **≈ ₹1.10–1.32 lakh** | **≈ ₹59,000–70,000** |

Arithmetic (A low): 53,222 + 7,504 + 38,986 + 3,399 + 5,900 + 899 = 109,910. (A high): 55,022 + 10,559 + 47,999 + 5,499 + 9,650 + 1,999 + 899 = 131,627. (B low): 30,788 + 7,504 + 11,049 + 3,399 + 5,900 + 899 = 59,539. (B high): 31,390 + 10,559 + 11,499 + 5,499 + 9,650 + 899 = 69,496. Build A totals use the old frame range and exclude the microSD card.

### 4.4 Video-system options for a sub-250 g 3-inch

| System | Air-side weight | ₹ in India | Goggles | Notes | Source |
|---|---|---|---|---|---|
| DJI O4 Pro | 32 g + 4.2 g antennas | 24,750–31,578 | DJI Goggles 3, N3, 2, Integra | Best picture; 4K/120 to microSD; runs on 4S | [D1][D3][D4] |
| DJI O4 Wide | ≈14.1 g (13.3 + antenna) | 14,475 (out of stock at FPV Guru, 27 Nov) | Same | 159° lens; 23 GB internal; ≤13.2 V | [D1][D4] |
| DJI O4 (Lite) | ≈9.9 g (8.2 g plus lens mount and antenna) | 20,999 | Same | Phase-out rumoured, unconfirmed (Nov 2026) | [D3][D4] |
| Walksnail Ascent Lite+ | 10.5 g | 4,875 (kit) | Ascent goggles only (not found in India) | No on-board recording | [S10][D4] |
| HDZero Race V3 / ECO | 5.5 g / 4.5 g | Not found in India | HDZero goggles | Racing-first, 25/200 mW | [D4] |
| Analog (Zeus VTX + 1200 TVL camera) | ≈10 g (est.) | ≈5,300–5,600 | Any analog | Cheapest; set to 25 mW | [D1][D13] |

## 5. India-specific notes

- **Frames are the bottleneck.** Light 3-inch frames were mostly out of stock at Robu and absent at TujoRC on 27 November 2026 [S4][S28]. The parts most likely to need importing are the frame and 3-inch props. Both are lawful component imports.
- **Motors exist, but in small numbers.** Both 1404 sets at FPV Guru showed "2 in stock" [S10][S11]. Buy all four motors (one set) plus a spare set if you can.
- **Discontinued boards still on shelves.** SpeedyBee's own store marks its F405 AIO 40A and AIO V2 "Discontinued" while Indian shops still sell them [S13][S14][S15]. They work, but spares will dry up. The MicoAir AM32 board is the more future-proof choice for digital (DJI) builds, but it has no analog OSD, so it is not for Build B [S17][S1].
- **LiPos must be bought in India.** Foreign stores rarely ship them here [D10]. TujoRC had suitable 4S packs on 27 November [S18][S19].
- **Heat.** O4 and O4 Wide units overheat within about 3 minutes on the ground at 25 °C [D4][D15]. Indian summers need short bench sessions and a fan.
- **Mountains.** A light 3-inch loses about 16% of flight time at 3,500 m before wind [D15]. Plan 4–5 minute flights at that height. Much of Ladakh (Leh town, Nubra, Pangong, Kargil, Drass) is a red zone on the DigitalSky map as of Nov 2026; fly only at green points such as Thiksey, Hemis or Alchi [D19].
- **Law.** Nano is the best class for goggle flying under the Drone Rules, but registration is suspended and home builds are unresolved, so you cannot yet lawfully fly one [D7][D8]. Zone checks apply to every weight [D19].
- **Radio.** Set every transmitter to Indian-lawful bands and powers: ELRS 2.4 GHz, video within 5725–5875 MHz, and 25 mW where in doubt [D13].

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "My 3-inch is sub-250 because the frame is." | The battery decides: the Seeker3 is 245 g with a 67 g pack and about 278 g with a 100 g 850 mAh pack [S2][S20]. |
| "Sub-250 means no rules in India." | Nano skips the type certificate, pilot certificate and insurance, but still needs a UIN, zone checks and WPC-lawful radios [D6][D7][D13][D19]. |
| "I can import a Seeker3 or Pavo20 because it is under 250 g." | India's import ban on complete drones has no weight exception [D10]. |
| "Importing all the parts in one box is fine because they are parts." | A complete matched set can be classed as a knocked-down drone [D10][D11]. Import only what India lacks. |
| "Any O4 unit can plug into the battery." | Only the O4 Pro takes 7.4–26.4 V; the O4 and O4 Wide need ≤13.2 V from a BEC [D5]. |
| "Bigger motors are always better." | 1505s give punch but cost weight; 1404s are better for efficient cruising [S1]. |
| "Li-ion makes a sub-250 quad fly 15 minutes." | A 4S Li-ion pack weighs about 200 g or more, so the quad becomes micro [S23][D2]. |
| "C rating tells you which pack is best." | Oscar Liang calls C ratings "made up numbers nowadays"; buy from reputable makers [S2]. |
| "A 3-inch is easier to build because it is smaller." | Smaller pads, AIO boards and the weight budget make it harder than a 5-inch (§3.8). |

## 7. Uncertainty, disagreements, fast-changing items

- **Frame weights.**
  - The Seeker 3 frame's weight is unpublished; our 45 g figure is back-calculated.
  - The HSKRC's mount patterns are unstated.
  - The Sector30CR weight (42.2 g) and PodRacer 4-inch weight (35 g) appeared only in search snippets, not on opened pages.
- **Estimated part weights:** receiver, props, analog camera, VTX and small parts (§4.2).
- **Fits not confirmed:**
  - 1404 motors in the Seeker 3 frame;
  - an O4 Wide camera in the Seeker 3 frame (adapter);
  - an O4 Pro in the Bee25;
  - Bee25 KV recommendation (4300–4800) against Indian-stock 1404s (3850–4000 KV).
- **Stock.** Stock at TujoRC for the MicoAir AIO and LAVA II packs was not shown. Several items had two or three units left. Stock moves daily.
- **Import shipping.** NewBeeDrone's shipping cost and India availability were not read.
- **Analog VTX supply voltage.** The Zeus 800 mW's rated input is not sourced.
- **Props.** No Indian price for 3-inch open props was read; Quadkart was bot-walled.
- **Flight time** is scaled from one reviewer's current figure. It is not measured on these builds.
- **Thrust-to-weight** of the 1404 builds is not verified.
- **Law.**
  - Registration of home builds is unresolved [D7].
  - How "maximum all-up weight" treats a quad flown on different packs is unresolved.
  - The draft Civil Drone Bill 2025 would replace the Drone Rules with new rules not yet written; no introduction in Parliament had been found [D8].
- **Re-check after 1 Jan 2027,** when the Bharatiya Vayuyan Niyam, 2026 comes into force. Its effect on drones is unverified.
- **Stock.** The O4 Wide (FPV Guru) and the SpeedyBee 40A AIO (Robu) were out of stock on 27 Nov; the O4 Pro at TujoRC had 2 left.
- **Prices.** They move with the rupee (₹94.20/$ on 13 November 2026) and the Budget on 1 February [D14]. Refresh by 15 February 2027.

## 8. Teaching hooks

- **"The battery is the passport."** One quad, three batteries, two legal classes. A widget could put the drone on a scale and let the learner swap packs (55 g, 64.2 g, 100 g, 214 g). The needle crosses 250 g, and a panel shows what changes: insurance, model-RPAS VLOS condition, flight time.
  - Variables: dry weight D, pack weight P, AUW = D + P, class = nano if AUW ≤ 250.
- **Weight-budget builder.** Drag parts into a tray (frame, motors, AIO, air unit, receiver, props, wiring, GPS, ND filter) and watch the running total against 250 g and the remaining margin. Use the §4.2 numbers with ± ranges, to teach that estimates have error bars.
- **Flight-time calculator.** t (min) = 0.8 × capacity (Ah) ÷ current (A) × 60. Current scales with (AUW/245)^1.5 × 6.5 A. Add an altitude slider multiplying t by √(ρ/ρ₀). Show 680 mAh at sea level (≈6 min) against 3,500 m (≈5 min).
- **Voltage-trap diagram.** A 4S pack at 16.8 V; arrows to the O4 Pro (OK up to 26.4 V) and the O4 Wide (≤13.2 V, must go through the 12 V BEC). A red X on the direct wire.
- **"Buy here, import that" map.** Two columns of parts with a shopping-cart icon for India and a parcel icon for import. A warning stamp shows when the parcel column becomes "a whole drone".
- **Analogy.** A sub-250 build is like packing a cabin bag with a weight limit. The bag (frame) is light, but what you put in it (battery, camera) decides whether you pass the check-in scale.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Which 3-Inch Micro FPV Drone with DJI O4 Should I Buy? — Oscar Liang | https://oscarliang.com/best-3inch-micro-fpv-drone/ | article | 2025-10-10 | beginner–intermediate | GOOD | Why 3-inch; motor sizes, KV for 4S, ESC rating, open ESC firmware; weights of five quads | Ready-made quads, not a build; US shops; affiliate links |
| R2 | Review: DeepSpace Seeker3 3-Inch FPV Drone — Oscar Liang | https://oscarliang.com/deepspace-seeker3/ | review | 2025-11-05 (upd. 2026-10-23) | intermediate | GOOD | The reference sub-250 O4 Pro 3-inch: weights, battery choice for 250 g, cruise current, setup quirks | Ready-made; 1505 motors; comments mix fact and opinion |
| R3 | Sub250 Huma25 Review — Joshua Bardwell | https://www.fpvknowitall.com/sub250-huma25-review/ | review | 2026-10-29 | intermediate | GOOD | How 60–70 g packs keep a 2.5-inch under 250 g; durability of guards | Cinewhoop; ready-made; judged via [D2], not re-opened here |
| R4 | Review: Flywoo Explorer LR4 with DJI O4 Pro — Oscar Liang | https://oscarliang.com/flywoo-explorer-lr4-o4-pro/ | review | 2025-06-04 | intermediate | GOOD | The scenic-cruise end of sub-250: 10 min, 45–60 km/h, wind caveat | 4-inch; judged via [D2], not re-opened here |

**Is existing material good enough?** Partly. Oscar Liang's 3-inch guide and Seeker3 review explain the class, motor sizes and battery-versus-250 g trade-off well, and the learner should read R1 and R2. Nothing we found gives a sub-250 g *build* parts list priced from Indian shops. Nothing gives an honest weight budget with error bars, or explains the Indian legal effect of crossing 250 g with a heavier battery, or the import line between parts and a "kit". **We must build:**
- the Indian parts lists (§3.3–3.4);
- the weight-budget and battery-class teaching (§3.5, §8);
- the "buy here, import that" guidance (§3.9).

## 10. Open questions

1. What does the DeepSpace Seeker 3 frame kit weigh, and do 9×9 mm 1404 motors bolt to it?
2. What are the HSKRC 3-inch 140 mm frame's stack and motor hole patterns?
3. Does any Indian shop stock 3-inch open tri-blade props (HQ T3×3×3, Gemfan 3016) or 1505 motors? Quadkart blocked automated reading. A web-search result showed an HQProp T3.5×2.5×3 (3.5-inch) at FPV Guru, but we did not open it.
4. Does the Flywoo O4-Lite-to-O4-Pro camera adapter fit the O4 Wide in a Seeker 3 frame?
5. What thrust do 1404 3850–4000 KV motors make on 3-inch props on 4S, so that thrust-to-weight at 217 g and 367 g can be stated?
6. Will DGCA's email route accept a home-built nano assembled from imported parts? (Owner: india-registration-uin-egca.)
7. How is "maximum all-up weight" applied to a drone flown with packs of different weights? (Owner: law topics.)
8. Is the HGLRC Sector30CR at Indian Robo Store (pre-order, seen only in a search snippet) real stock?

## 11. Sources

Retailer pages are Tier B for ₹ price and availability only. "D" entries are earlier project dossiers, cited for facts already sourced there; we did not re-open their sources.

[S1] Which 3-Inch Micro FPV Drone with DJI O4 Should I Buy? Specs Comparison and Buyer's Guide — Oscar Liang — https://oscarliang.com/best-3inch-micro-fpv-drone/
     Published/updated: 2025-10-10 · Accessed: 2026-11-27 · Tier: B
     Supports: 3-inch "typically weigh under 250g including battery", 4–6 min; 4000–4500 KV for 4S; ESC 30 A or more adequate; prefer AM32/Bluejay; 1404 best for "efficiency and endurance flights"; PNP weights 139–199 g; Flywoo camera adapters for O4 Lite.
[S2] Review: DeepSpace Seeker3 3-Inch FPV Drone — Oscar Liang — https://oscarliang.com/deepspace-seeker3/
     Published/updated: 2025-11-05 (updated 2026-10-23 per [D3]) · Accessed: 2026-11-27 · Tier: B (reader comments Tier C)
     Supports: 139 mm wheelbase; 1505 4000 KV; HQ T3×3×3; XT30; 4S 650–850 mAh; 178 g without battery incl. O4 Pro; 720 mAh LiHV 67 g as largest sub-250 pack; cruise 6–7 A; 5–7 min on 850; up to 15 min on 3000 Li-ion; ~150 km/h; ~20 mph wind handled; C ratings "made up numbers"; setup quirks; a reader warns 4S is too much for the O4.
[S3] DeepSpace SEEKER 3 Frame Kit — NewBeeDrone — https://newbeedrone.com/a/p/products/deepspace-seeker-3-frame-kit
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: US$43.99 list, US$41.79 sale; for DJI O4 Pro and O3; 20×20 and 25.5×25.5 mm stacks; forward GPS mount; "sub-250g target weight (when fully built)".
[S4] Search "3 inch frame" — Robu.in (rendered) — https://robu.in/?s=3+inch+frame&post_type=product
     Published/updated: 2026-11-27 · Accessed: 2026-11-27 · Tier: B
     Supports: Bee35 ₹5,419 in stock; HSKRC 3-inch 140 mm ₹1,261 in stock; Sector30CR ₹2,843, HF150 ₹1,589, GEPRC CL30 ₹2,809, Axisflying C30 ₹3,219–6,909, Rekon35 ₹2,259–2,389, all out of stock.
[S5] HGLRC Sector30CR Freestyle Ultralight FPV Frames — Robu.in — https://robu.in/product/hglrc-sector30cr-freestyle-ultralight-fpv-frames/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: ₹2,843 incl. GST; "Availability: Out of Stock"; 150 mm wheelbase; supports 20×20–25.5×25.5 mounting; includes 4 × 3-inch prop guards.
[S6] HSKRC 3 Inch 140mm Carbon Fiber Racing Frame — Zbotic — https://zbotic.in/product/hskrc-3-inch-140mm-carbon-fiber-racing-frame/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: ₹1,140, out of stock; wheelbase 140 mm; arm 3 mm; weight 32 g; plates 3/1.5 mm; camera mount 19 mm; frame height 30 mm.
[S7] TBS Source PodRacer 4 Inch — TujoRC — https://tujorc.com/product/tbs-source-podracer-4-inch/
     Published/updated: 2026-11-27 (Last-Modified) · Accessed: 2026-11-27 · Tier: B
     Supports: ₹2,999 inc GST; "In stock".
[S8] SpeedyBee Bee25 2.5 INCH CINEWHOOP Frame — TujoRC — https://tujorc.com/product/speedybee-bee25-wireless-tuning-frame/
     Published/updated: 2026-11-27 (Last-Modified) · Accessed: 2026-11-27 · Tier: B
     Supports: ₹3,499 inc GST; Standard and New Pro versions; add-to-cart shown.
[S9] SpeedyBee Bee25 2.5" Frame – Standard Version — Pyrodrone (rendered) — https://pyrodrone.com/products/speedybee-bee25-wireless-tuning-2-5-inch-frame-standard-version
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: 120 mm; 2 mm plates; camera mount 19/20 mm; 25.5×25.5 mm stack; O3 fits, other VTXs need 3D-printed parts; 9×9 mm motor holes; 68±2 g; 1404/1504/1505; 4S 4300–4800 KV; 4S 650–1100 mAh.
[S10] RCINPOWER GTS V3 1404 Plus 3850KV FPV Drone Motor — FPV Guru — https://fpvguru.in/product/rcinpower-gts-v3-1404-plus-3850kv-fpv-drone-motor/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: ₹7,145 incl. GST, "Set of 4"; "2 in stock"; about 9 g; 1.5 mm shaft; 9×9 mm holes; for 3-inch; related item "Caddx Walksnail Ascent HD Lite+ VTx Kit ₹4,875".
[S11] AOS RC Supernova 1404 4000KV Brushless Motor — FPV Guru — https://fpvguru.in/product/aos-rc-supernova-1404-4000kv-brushless-motor/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: ₹7,475 incl. GST, "Set of 4"; "2 in stock"; 3–4S, 2.5–4-inch props; 10.2 g; 1.5 mm shaft; 9 mm M2 holes.
[S12] Flywoo Explorer LR O4 Frame Kit — FPV Guru — https://fpvguru.in/product/flywoo-explorer-lr-o4-frame-kit/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: ₹3,575 incl. GST; out of stock; fits DJI O3, O4 and O4 Pro; O4/O4 Pro version changes only camera and antenna mounts; 4-inch props.
[S13] SpeedyBee F405 AIO 40A Bluejay 25.5x25.5 3-6S Flight Controller — SpeedyBee — https://www.speedybee.com/speedybee-f405-aio-40a-bluejay-25-5x25-5-3-6s-flight-controller/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A
     Supports: US$55.99, "Discontinued"; 9 V BEC "None (comes with an external BEC module, can switch between 5V and 9V)", 2 A total; DJI 6-pin direct plug; weight 13.6 g (search-result summary of the same page; the weight line was not printed in our fetch).
[S14] SpeedyBee F405 AIO V2 35/40A Bluejay 25.5x25.5 3-6S Flight Controller — SpeedyBee — https://www.speedybee.com/speedybee-f405-aio-v2-35-40a-bluejay-25-5x25-5-3-6s-flight-controller/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A
     Supports: US$56.99, "Discontinued".
[S15] SpeedyBee F405 AIO V2 35 Bluejay — TujoRC — https://tujorc.com/product/speedybee-f405-aio-v2-35-bluejay-25-5x25-5-3-6s-flight-controller/ and search "aio" — https://tujorc.com/?s=aio&post_type=product
     Published/updated: 2026-11-27 · Accessed: 2026-11-27 · Tier: B
     Supports: SpeedyBee F405 AIO V2 35 ₹9,499, "In stock"; MicoAir H743 AIO V2 45A ₹7,499; GEPRC F722 45A AIO V2 ₹9,499.
[S16] MicoAir H743 AIO V2 45A AM32 3-6S Flight Controller & ESC – 25×25mm — TujoRC — https://tujorc.com/product/micoair-h743-aio-v2-45a-am32-3-6s-flight-controller-esc-25x25mm/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: product listed (₹7,499 from [S15]); no stock line shown.
[S17] MicoAir H743 V2 45A AIO AM32 — Rotorama — https://www.rotorama.com/product/micoair-h743-v2-45a-aio-am32
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: €85.99; input 3–6S 10–27 V; BEC 5 V 2 A and 12 V 2 A; 25.5 mm holes; AM32 firmware; 36×36×8 mm; 10 g.
[S18] Searches "4s 650", "4s 850", "4s 720" — TujoRC — https://tujorc.com/?s=4s+650&post_type=product
     Published/updated: 2026-11-27 · Accessed: 2026-11-27 · Tier: B
     Supports: Tattu R-Line V5 850 4S ₹2,299; LAVA II 4S 680 ₹2,299–4,299; GEPRC 4S 530 HV ₹2,299; LAVA 4S 450 ₹1,799; Turnigy Graphene 4S 450 ₹1,999; TujoRC Li-ion 4S1P 2800 ₹3,999 and 3000 ₹4,499; 4S XT30 pigtail ₹299.
[S19] Tattu R-Line Version 5.0 850mAh 4S 150C — TujoRC — https://tujorc.com/product/tattu-r-line-version-5-0-850mah-4s-150c-14-8v-lipo-battery-pack-with-xt30u-f-plug/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: "In stock" (₹2,299 from [S18]).
[S20] Tattu R-Line V5.0 850mAh 4S 150C XT30 — Rotor Village — https://rotorvillage.ca/tattu-r-line-v5-0-850mah-4s-150c-xt30/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: weight 100 g; 59×30×32 mm; US$33.99.
[S21] LAVA II 4S 580mAh Battery (580/680 mAh) — BETAFPV — https://betafpv.com/products/lava-ii-4s-battery
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A
     Supports: LiHV; XT30 18 AWG; 55 g (580 mAh), 64.2 g (680 mAh); 680 mAh 2-pack US$31.99; 4.35 V per cell maximum for LiHV.
[S22] BETAFPV LAVA II 4S Battery — TujoRC — https://tujorc.com/product/betafpv-lava-ii-4s-battery/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: options 1 PCS / 2 PCS (₹2,299–4,299 from [S18]).
[S23] TUJORC Li-ion 3000mAh 14.8V 4S1P 44.4Wh Molicel — TujoRC — https://tujorc.com/product/tujorc-li-ion-3000mah-14-8v-4s1p-44-4wh-molicel/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: B
     Supports: "In stock"; ~214 g; XT60 discharge plug; made in India (₹4,499 from [S18]).
[S24] Search "f405 mini" — TujoRC — https://tujorc.com/?s=f405+mini&post_type=product
     Published/updated: 2026-11-27 · Accessed: 2026-11-27 · Tier: B
     Supports: GOKU GM10 Mini V3 GPS ₹2,299; HGLRC M100 Mini GPS ₹1,599; SpeedyBee F405 AIO V2 35 ₹9,499.
[S26] Searches "1505", "1404", "gemfan 3018", "hqprop t3", "podracer", "bee25" — TujoRC — https://tujorc.com/?s=1505&post_type=product
     Published/updated: 2026-11-27 · Accessed: 2026-11-27 · Tier: B
     Supports: no 1404/1505 motors listed; TBS Source PodRacer 4" ₹2,999 and Bee25 frame ₹3,499 found; props found only for 5-inch, whoops and Avata 2.
[S27] Searches "1505", "1404", "3 inch propeller" — FPV Guru — https://fpvguru.in/?s=1404&post_type=product
     Published/updated: 2026-11-27 · Accessed: 2026-11-27 · Tier: B
     Supports: "1505" no products; "1404" two motor sets (₹7,145, ₹7,475); "3 inch propeller" showed 7-inch and 2.5-inch ducted props.
[S28] Search "3inch" and category "Micro Frames 2″–3″" — TujoRC — https://tujorc.com/?s=3inch&post_type=product
     Published/updated: 2026-11-27 · Accessed: 2026-11-27 · Tier: B
     Supports: no 3-inch frame in results; the micro-frames category page returned "Not found".
[S30] source_podracer README — ps915 / Team BlackSheep (GitHub) — https://github.com/ps915/source_podracer
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A (frame's own project page)
     Supports: "ultralight concept frame for 4 and 5 inch propellers" using small t-mount props, motors and AIO boards; listed specs (200 mm, 47 g) are the 5-inch version.
[S32] Search "gemfan 3 inch propeller" — Robu.in (rendered) — https://robu.in/?s=gemfan+3+inch+propeller&post_type=product
     Published/updated: 2026-11-27 · Accessed: 2026-11-27 · Tier: B
     Supports: no 3-inch Gemfan props among 10 results.

Internal dossiers (cited as [D#]; facts as sourced there):
[D1] research/dossiers/reference-builds-2026.md (Indian prices of O4 Pro, O4 Wide, receivers, analog VTX and cameras, goggles, radio, chargers; 15 Nov 2026)
[D2] research/dossiers/fpv-size-classes.md (sub-250 3–4-inch class data: Seeker3, Explorer LR4, Huma25, Bee25; 6S 3.5-inch never sub-250)
[D3] research/dossiers/beginner-products-2026.md (O4 family line-up; Zbotic prices for O4, O4 Pro, Goggles N3, Pavo20 Pro II)
[D4] research/dossiers/fpv-video-systems-2026.md (O4 weights and input voltages, standby heat, Ascent, HDZero weights)
[D5] research/dossiers/first-build-skills-tools-and-time.md (tools and prices, O4 voltage rule, small-pad technique, smoke-stopper settings, build times)
[D6] research/dossiers/india-drone-law-in-force.md (weight classes, nano exemptions, UIN rule, zone check, penalties)
[D7] research/dossiers/india-registration-uin-egca.md (UIN requirement, non-TC suspension, "locally manufactured" email route, home builds)
[D8] research/dossiers/india-fpv-goggles-vlos-legality.md (VLOS and model RPAS; nano goggle flying)
[D9] research/dossiers/india-insurance-liability-privacy.md (nano insurance exemption)
[D10] research/dossiers/india-import-customs.md (DGFT ban on CBU/SKD/CKD drones, components Free, GIR 2(a), LiPo shipping)
[D11] research/notes/friend-import-customs-evidence.md (friend-carried parts vs matched kits; 35% baggage duty correction; WPC question)
[D12] research/dossiers/buying-abroad-friend-import.md (35% baggage duty, SWS exemption)
[D13] research/dossiers/india-wireless-wpc.md (2.4 GHz, 5725–5875 MHz, 25 mW, ELRS version compatibility)
[D14] research/dossiers/india-prices-taxes-landed-cost.md (₹94.20/$, 1.351× landed floor, DHL fee)
[D15] research/dossiers/flying-environment-india.md (air density and flight-time penalty at altitude, heat, cold, wind ratings)
[D16] research/dossiers/batteries-energy-flight-time.md (LiPo/LiHV/Li-ion voltages and landing guidance; heat and cycle life)
[D17] research/dossiers/motors-props-escs.md (thrust-to-weight guidance)
[D18] research/dossiers/flight-controllers-and-firmware.md (AIO vs stack; BLHeli_32 frozen; Robu SpeedyBee AIO price; bench heat)
[D19] research/dossiers/india-airspace-map-zones.md (no weight exemption from zones)
[D20] research/dossiers/crashes-maintenance-repair.md (fragile O4 camera cables and U.FL antennas on sub-250 digital quads)

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| v2 | Devil's advocate | 17 findings (2 high, 6 medium, 9 low) | see log | See "Review log (v2, 27 Nov 2026)" below |

## Review log (v2, 27 Nov 2026)

Source: research/reviews/sub-250-build-2026.v2-review.md. No new fetches changed any finding; I tried to read the HGLRC Zeus input voltage (Robocraze page, HGLRC site) and found nothing, so finding 6 stays open.

| # | Sev. | Finding | What I did |
|---|---|---|---|
| 1 | High | Ladakh advice ignored red zones | FIXED. Added a zone check at the top of the high-altitude section and in §5: Leh, Nubra, Pangong, Kargil, Drass red; fly only at green points (Thiksey, Hemis, Alchi); Spiti or Manali also suit the altitude arithmetic. |
| 2 | High | Home-built nano cannot lawfully fly until registration reopens | FIXED. Plain sentence added to the summary and §3.10; "cleanest legal position" qualified with "once it has a UIN"; suspension date updated to 27 Nov 2026 in K26, §3.10 and §5. |
| 3 | Med | O4 Wide out of stock at FPV Guru | FIXED. Marked out of stock in the summary, K16, K23, §3.3, §4.1 and §4.4; the ₹43–45k route is now stated as dependent on a restock. No other confirmed Indian seller was found. |
| 4 | Med | SpeedyBee 40A out of stock and discontinued | FIXED. Build B now uses the V2 35A at ₹9,499: parts about ₹31,000–32,000 (₹28,000 only if the 40A returns). §3.2, §3.4, §4.1, §4.3 and the all-in table (B total about ₹59,000–70,000) updated. |
| 5 | Med | MicoAir ships ArduPilot and has no analog OSD | FIXED. Added the flash-Betaflight note and "digital builds only, not Build B" in §3.3 and §5. |
| 6 | Med | Zeus VTX supply voltage unsourced; price moved | PARTLY FIXED, LEFT OPEN. Price updated to ₹3,843 (27 Nov) and the voltage marked UNCERTAIN in the parts table and §7. The rated input was not found, so the pad choice is still unknown. |
| 7 | Med | Import landed cost leaves out shipping | PARTLY FIXED, LEFT OPEN. Range widened to about ₹6,500–11,000 and labelled UNCERTAIN, with the duty-on-shipping point. NewBeeDrone's real shipping price was not read. The Build A cost total still uses the old frame range, with a note that it could reach about ₹58,000. |
| 8 | Med | No basic "where can I fly" rules | FIXED. Added the "Where can I fly it?" bullet to §3.10 (green only, 400 ft, 200 ft near airports, local orders, protected places) with cross-references to the three dossiers. |
| 9 | Low | microSD missing for the O4 Pro | FIXED. Line added to the Build A table; §3.3 now says 4 GB built in. Price is an estimate (not read). |
| 10 | Low | 6–7 A anchor weight is wrong | FIXED. Text now says the weight is unstated and probably about 278 g, shows both scalings, and keeps the cautious 5–6 A estimate. The "6 minutes" figure is unchanged. |
| 11 | Low | O4 Wide and O4 weights exclude antennas or mount | FIXED. Uses about 14.1 g and 9.9 g; subtraction is now about 22 g; budgets in §3.5 and §4.2 adjusted by 1 g. |
| 12 | Low | "Production reported stopped" contradicts its source | FIXED. Now "phase-out rumoured, unconfirmed (Nov 2026)". |
| 13 | Low | Three Build A weight ranges | FIXED. Uses 209–229 g throughout. |
| 14 | Low | Offence overstated | FIXED. Now "wilfully" flying so as to endanger (Adhiniyam s.26); ordinary unsafe flying is a Rule 26 contravention. |
| 15 | Low | Bharatiya Vayuyan Niyam 2026 date missing | FIXED. Re-check-after-1-Jan-2027 bullet added to §7. |
| 16 | Low | Stale prices and stock | FIXED. O4 Pro "only 2 left", Zeus ₹3,843, re-dated to 27 Nov in §4.1, K16 and the parts tables. |
| 17 | Low | 13.6 g can be upgraded | FIXED. K14 marked verified on the page, "including CNC" noted. The Sources entry [S13] still says the weight came from a search summary; that wording is now out of date. |

Rejected: none. The reviewer's "not checked" list (Bee25 specs, Drone Rules numbers, WPC claims, Pavo20 price) is carried forward unchanged.
