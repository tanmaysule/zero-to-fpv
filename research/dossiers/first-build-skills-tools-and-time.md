# Your first build: soldering, tools, wiring, first power-up and how long it takes

- **Topic ID:** first-build-skills-tools-and-time
- **Part:** I. Building your own
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

Building an FPV drone is mostly careful assembly plus one craft skill: soldering. You need a temperature-controlled iron (not the plain ₹90–430 irons sold for household repairs), leaded rosin-core solder, flux, a multimeter and a "smoke stopper" that cuts the power if you have made a short circuit. A sensible starter toolkit cost about ₹5,900–9,700 in India in November 2026.

An expert assembles a plug-together micro drone in about half an hour. For a first 5-inch drone, a UK shop says two to three hours if you can already solder; Oscar Liang warns it "may take hours, or even days". Plan 6–15 hours at the bench over 2–5 sessions, after 2–3 practice sessions.

The first power-up is a fixed ritual: inspect the joints, check for shorts with the multimeter, remove the propellers, and connect the first battery through a smoke stopper. Most first-build failures are the same few mistakes: weak battery-pad joints, swapped receiver wires, motors or propellers turning the wrong way, a video transmitter powered without its antenna, and motor screws that are too long.

In India the calendar matters more than the workbench. Parts in stock at Indian shops arrive in 1–7 days; imports take one to seven weeks plus customs paperwork, and batteries must be bought locally. A first build takes about 2–4 weeks if everything is in stock in India and 2–11 weeks with imports, and a part replaced from abroad can add up to two months.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Bench time for a first 5-inch build: a shop's claim | "around two to three hours for a first-timer with basic soldering skills" (a retailer's claim; what it includes is not stated). UNCERTAIN: this wording was not found when the page was re-read on 27 Nov 2026, though a search snippet still shows it; two other low-tier guides give 4–8 h and 6–12 h for a first build | UNCERTAIN | [S35] | 2026-04 |
| K2 | Bench time for a first 5-inch build: an expert's warning | First build "may take hours, or even days, to complete" | PROBABLE | [S1] | 2026-10 |
| K3 | Expert assembly time for a plug-together 1S micro | About 23–30 min (Bardwell's Matrix P1 whoop, 23 min of recording; Oscar Liang's 1S 3-inch toothpick, 30 min; neither needed soldering) | VERIFIED | [S28][S19] | 2026-10 |
| K4 | Pilots without electronics experience do learn to build | 147 of 515 surveyed pilots (28.54%) had no prior electronics background; all had built at least one drone, and 61.22% of them had built five or more (2020 online survey, self-selected) | VERIFIED (dated) | [S54] | 2020 |
| K5 | Minimum iron specification | Temperature-controlled; at least 30 W, 60 W or more preferable; maximum temperature at least 400 °C | VERIFIED | [S6][S26] | 2026-11 |
| K6 | Recommended solder | 63/37 (or 60/40) leaded, rosin-core, 0.6–0.8 mm diameter, from a known brand | VERIFIED | [S6][S27][S12] | 2026-11 |
| K7 | Iron temperature with leaded solder (expert rule of thumb) | About 350 °C for signal wires, 400 °C for motor wires, 450 °C for XT60 and battery pads on a portable iron; sources differ by ±50 °C (see §4.4) | UNCERTAIN (sources disagree) | [S8][S5][S1][S33][S53] | 2026-11 |
| K8 | Price in India of a 230 V temperature-controlled iron | ₹2,150 (Yihua 908D, 65 W, 90–480 °C, ThinkRobotics) and ₹2,154 (Noel 90 W, 200–500 °C, Robocraze); both in stock | VERIFIED (retailer pages) | [S58][S57] | 2026-11-15 |
| K9 | Price in India of the HGLRC RC2 portable iron (sold abroad as the Sequre SI012) | ₹6,499 (TujoRC, one left; unchanged on 27 Nov) to ₹7,402 (Robocraze on 27 Nov; ₹7,325 on 15 Nov), against US$40.99–41.99 at a US retailer (≈ ₹3,860–3,955 at ₹94.20/US$ on 15 Nov; the rate fell to ₹92.48 by 26 Nov, so ≈ ₹3,790–3,883) | VERIFIED | [S59][S56][S63][S55][S6] | 2026-11-15 |
| K10 | Price in India of a smoke stopper | VIFLY ShortSaver 2: ₹1,399 (TujoRC, in stock), against US$17.49 (≈ ₹1,648) in the US | VERIFIED | [S59][S63][S55] | 2026-11-15 |
| K11 | Price in India of a multimeter with a continuity buzzer | ₹834 (UNI-T UT33D+ at Quartz Components, re-checked 27 Nov) to ₹886 (Mastech MS830L at Robocraze on 27 Nov; ₹840 on 15 Nov) | VERIFIED | [S62][S57] | 2026-11-27 |
| K12 | Starter toolkit cost in India (our sum of in-stock items) | Bare minimum ≈ ₹5,900; recommended ≈ ₹9,650; portable-iron kit ≈ ₹17,600 plus a USB-C PD charger (§4.2) | PROBABLE (derived) | [S57][S58][S59] | 2026-11-15 |
| K13 | Indian shop prices include GST | Robocraze "Incl. GST"; RC Mumbai "Tax included"; TujoRC "inc GST"; ThinkRobotics and Quartz pages do not say | VERIFIED | [S56][S61][S59] | 2026-11-15 |
| K14 | Main 5-inch capacitor | Low-ESR electrolytic, 680–1,000 µF; voltage rating 1.5–2× the full pack voltage (6S = 25.2 V → 35 V or 50 V); soldered at the ESC battery pads with the shortest possible leads (Bardwell: at most 30 mm) | VERIFIED | [S16][S43][S27][S1] | 2026-11 |
| K15 | Receiver wiring | Receiver TX to FC RX and receiver RX to FC TX, on the same UART; power from a 5 V (or 4.5 V) pad; one device per UART | VERIFIED | [S38][S1] | 2026-11 |
| K16 | Voltage rails on an FC | MCU 3.3 V; receivers, cameras and low-power VTXs 5 V; HD video 9/10/12 V or battery voltage as the maker specifies | VERIFIED | [S39] | 2026-11 |
| K17 | DJI O4 input voltage | O4 Air Unit Pro 7.4–26.4 V (can take 6S battery voltage); the two lighter O4 units 3.7–13.2 V (must not take 4S or 6S battery voltage) | VERIFIED | [S41] | 2026-11 |
| K18 | Wire gauges on a 6S 5-inch | 14 AWG battery lead, 18–20 AWG motor wires, 26–30 AWG signal wires | VERIFIED | [S17][S27] | 2026-11 |
| K19 | Continuity test on the battery lead | A short beep that stops is the capacitors charging; a continuous beep means a short, so do not connect a battery | VERIFIED | [S1][S15] | 2026-09 |
| K20 | Smoke-stopper settings | VIFLY ShortSaver 2 trip at 1 A for 3-inch and smaller (if the VTX is not power hungry), 2 A for 5-inch; a 12 V bulb limits current to roughly bulb watts ÷ battery volts (27 W at 12.6 V ≈ 2.1 A) | PROBABLE | [S14][S13] | 2024-11 |
| K21 | Repair-shop evidence on first-build faults | Cold joints, reversed motor wires, wrong propeller direction and loose battery straps cause "roughly 70%" of "my drone won't fly" repairs (UK shop's own tally of about 200 repairs) | PROBABLE (single, unaudited) | [S32] | 2026-05 |
| K22 | Powering a VTX without its antenna | Can destroy the amplifier within seconds | VERIFIED | [S32][S42][S20] | 2026-11 |
| K23 | Domestic delivery in India (one large retailer) | Orders confirmed before 3 pm IST ship the same day (re-checked 27 Nov). The 1–3 day (metro) and 3–7 day (elsewhere) delivery times were seen on 15 Nov but were no longer on the page on 27 Nov | UNCERTAIN (single retailer) | [S56] | 2026-11-27 |
| K24 | Import lead times promised by foreign stores | Express: 5–10 days (BetaFPV; marked "temporarily suspended" when checked on 15 Nov 2026), 5–8 working days (iFlight), 7–10 working days after up to 7 working days' processing (RadioMaster). Post: 10–20 working days (RadioMaster), 12–30 days (BetaFPV), 25–35 working days (iFlight) | VERIFIED (store policies) | [S44][S45][S46] | 2026-11 |
| K25 | LiPo batteries from foreign stores | BetaFPV lists India as battery-restricted; RadioMaster says battery shipping does not apply to India; Unmanned Tech ships loose LiPos only by road courier | VERIFIED | [S44][S46][S37] | 2026-11 |
| K26 | Courier and postal imports need KYC | Any one of Aadhaar, passport, PAN or voter ID that shows both identity and address (Chennai Customs postal FAQ, Q15); BetaFPV asks Indian buyers for Aadhaar, PAN or a KYC number | VERIFIED | [S48][S44] | 2026-11 |
| K27 | Uncleared courier imports | Detained, and sold or disposed of after a notice, if not cleared within 30 days of arrival (Courier Regulations 2010, reg. 5(5), re-read 27 Nov) | VERIFIED | [S47] | 2026-11 |
| K28 | Calendar time for a first build in India (our model) | About 2–4 weeks if everything is bought in India and in stock; 2–7.5 weeks with express imports; 3–11 weeks with postal imports. One replacement part adds about 1 week (Indian stock), 1–4.5 weeks (express) or 2–8 weeks (post) | UNCERTAIN (derived, §4.6; customs time assumed 0–1 week) | [S56][S44][S45][S46] | 2026-11 |
| K29 | Health risk of flux fume | Rosin-based solder flux fume "is a top cause of occupational asthma" (UK HSE); bench-mounted extractor boxes are of limited use unless fitted with a HEPA filter | VERIFIED | [S49][S50] | 2024-09 |
| K30 | Underpowered irons sold in India | TS80P (30 W maximum) at ₹6,499 (RC Mumbai, in stock on 27 Nov; ₹6,999 on 15 Nov); unregulated 230 V 25–35 W irons at ₹89–434 (Robocraze); neither suits XT60 work | VERIFIED | [S11][S61][S57][S6] | 2026-11-15 |

## 3. Detailed findings

### 3.1 How many hours does a first build take, and how does that fall with experience?

**What the sources say.** There is no systematic study of build times. The data points are few and come from very different people, so they are best read as a range.

- **A retailer's figure.** Unmanned Tech, a UK shop that also repairs drones, says a 5-inch build "takes around two to three hours for a first-timer with basic soldering skills" [S35]. The same article lists only six steps and does not say whether configuration and testing are included. It is also selling the parts. Treat it as a best case for someone who can already solder well.
- **An expert's warning.** Oscar Liang's current 5-inch guide (first published 31 March 2026, updated 17 October 2026) says a first build "will be quite challenging. It may take hours, or even days", and that beginners may need to ask experienced pilots or work through trial and error [S1]. In a 2017 article (updated 2024) he wrote that "after you've built 1 or 2, things will get much easier" [S24].
- **Expert floor.** Joshua Bardwell built a BetaFPV Matrix P1 whoop with plug-in motor connectors and remarked "I've only been recording for 23 minutes" (October 2026). Even he made first-build slips: he did not check motor rotation before mounting the motors, and he had to take every screw out again [S28]. Oscar Liang assembled a plug-and-play 1S 3-inch toothpick in 30 minutes with no soldering [S19].
- **How long debugging can take.** Reader comments on Oscar Liang's guide show the tail. One builder spent "a couple of days" on a missing OSD (October 2024). Another found a dead flight controller, waited for a replacement and then hit a new receiver problem (July 2025) [S2]. On the IntoFPV forum, a novice described two months of failures, burnt parts and "hundreds of $$$" spent on replacement ESCs, FCs and receivers, all traced to poor soldering until he learned to tin properly (February 2021, community anecdote) [S64].
- **People without a background do succeed.** In a 2020 survey of 515 FPV pilots, 147 (28.54%) had no prior electronics background, and all of them had built at least one drone; 61.22% of those had built five or more [S54]. The sample is self-selected and only counts people who stayed in the hobby, so it shows that beginners *can* learn, not how many give up.

**Why first builds take longer.** The work itself is short: a digital 5-inch quad needs only about 20 solder joints (12 motor wires, 2 battery-lead wires, 2 capacitor legs and 4 receiver wires; more if you make the XT60 pigtail or wire an analog camera and video transmitter) [S1][S4]. The time goes into reading manuals and dry-fitting parts [S1], getting each joint right (the battery pads are the hardest step [S1]), rework when something is wrong, learning the configuration software, and waiting for answers when you are stuck [S1][S2].

**Planning model (our estimate, not a measured result).** The table below turns the evidence into planning figures. The "first build" column assumes a beginner who has done 2–3 practice sessions (§3.3) and is following a good written guide. The "experienced" column uses the expert figures above. The middle values are interpolations, labelled UNCERTAIN.

| Build | Approx. solder joints | First build: bench time | Configuration and bench tests | 2nd–3rd build | Experienced builder |
|---|---|---|---|---|---|
| AIO whoop with plug-in motors | 0–2 (battery lead, if not fitted) | 1–2 h | 1–3 h | ≈1 h | ≈0.5 h [S28][S19] |
| AIO whoop, motors soldered to pads | 12 small + 2 battery | 2–4 h | 1–3 h | 1–2 h | 0.5–1 h |
| 5-inch stack with a plug-in digital air unit | ≈20 | 6–15 h over 2–5 sessions | 2–5 h | 3–6 h | 2–3 h (cf. the shop's figure [S35]) |
| 5-inch stack, analog | ≈27 (adds camera and video transmitter) | 7–16 h | 2–5 h | 3–7 h | 2–3 h |

Add 0–10+ hours of debugging. Common faults take minutes to fix once found — the repair shop says most are "fixable in under ten minutes" [S32] — but finding them can take days [S2].

### 3.2 Which iron, tips, solder and tools are needed, and what do they cost in India?

**The iron.** Everyone agrees on the essential: a *temperature-controlled* iron, because it reaches a set temperature quickly and holds it on both tiny pads and big XT60 joints [S26]. Oscar Liang recommends at least 30 W, preferably 60 W or more, and a maximum of at least 400 °C [S6]. Adafruit's general guide accepts a 25 W pencil iron for small kits [S53], but FPV battery pads draw heat away much faster than kit components.

There are three families of iron. India prices are as of 15 November 2026; the full list is in §4.1.

1. **Mains-powered temperature-controlled pencil irons and stations.** These plug straight into a 230 V socket and are the cheapest good option in India. The Yihua 908D (AC 220 V/50 Hz, 65 W, 90–480 °C, digital display, stand and brass cleaner included) costs ₹2,150 at ThinkRobotics [S58]. The Noel 90 W digital iron (230 V, 200–500 °C) costs ₹2,154 at Robocraze [S57]. Soldron's temperature-controlled stations (₹2,830–5,544) were out of stock that day [S57].
2. **Portable DC and USB-C irons** (TS100/TS101 family, Sequre/HGLRC, Miniware TS21). These need a separate power source: a 12–25 V supply, a 3S–6S LiPo or a USB-C Power Delivery (PD) charger. How the iron is powered changes how much power it really gets:
   - The TS101 gives up to 65 W from its DC jack but only 45 W from USB-C PD [S10].
   - The HGLRC RC3 peaked at 70–72 W on 25 V DC but drew only about 50 W over USB-C [S8].
   - The Miniware TS21 needs a USB-C PD source of 100 W or more. It heats to 450 °C in under 5 s, but its tiny tip overheated a pad on an XT60 job. Oscar Liang calls it "fantastic" for drones of 3 inches and smaller [S9].
   - In India, the TS21 costs ₹1,999 (TujoRC) [S59], and the HGLRC RC2 (sold abroad as the Sequre SI012, 68 W) costs ₹6,499–7,402 [S59][S56][S6].
3. **Irons to avoid for drone work.** Unregulated 230 V irons of 25–35 W cost ₹89–434 in Indian shops [S57]. They have no temperature control and too little power for battery pads [S6][S26]. Also avoid underpowered "smart" irons. The TS80P (30 W maximum [S11]) costs ₹6,499 at RC Mumbai (27 Nov; ₹6,999 on 15 Nov) [S61], about three times the price of a 65 W mains iron.

**Current tool picks change.** Joshua Bardwell's tool list, updated 12 November 2026, recommends the Sequre SQ-D60B as the cheapest iron worth having. Its change log (entries dated "Oct 20"; the year is not shown, but the page was last modified on 12 November 2026) records adding JBC-style irons — the Sugon T21, about US$100 from AliExpress, which he reviewed in January 2026, and the Alientek T90B, about 140 W over USB-PD — and dropping the TS101 and the Hakko FX-888D [S26][S31]. Product picks go out of date quickly; the specification above does not.

**Tips.** A bevel (chisel) tip of about 2–3 mm does almost everything on an FPV drone, including XT60 joints. A cone tip is for very fine work [S6][S33]. A longer, heavier tip holds more heat and melts big pads faster [S8]. Bardwell uses a large C245-C3.8 bevel tip for XT60 wires [S26]. Replacement tips for 936-type mains stations cost ₹115–166 at Robocraze [S57].

**Solder.**
- **Alloy.** Use 63/37 or 60/40 tin-lead rosin-core solder, 0.6–0.8 mm [S6][S27]. 63/37 hardens almost instantly, which makes "disturbed" joints less likely if your hand moves while the joint cools [S6]. Bardwell calls it "hands-down superior" [S27].
- **Lead-free.** Lead-free solder needs more heat and more flux. Adafruit suggests about 400 °C for lead-free against 370 °C for 60/40 [S53], and Bardwell and Oscar Liang both find lead-free harder to work with [S27][S12].
- **Brand.** Unknown-brand solder can take more than 15 s to melt at 400 °C on a large pad, against "a few seconds" for brand-name solder [S12].
- **India.** The 60/40 options seen in Indian shops were Noel (50 g, ≈0.7 mm, ₹358) [S57] and AUSTOR (20 g, 0.8 mm, ₹299) [S59]. TujoRC also sells TBS solder (100 g, 0.8 mm, ₹1,199) [S59], but its alloy was not checked. No 63/37 listing was found at the Indian shops checked.

**Flux.** Flux cleans oxide off the metal and helps the solder flow. Extra flux is essential for rework and for big pads [S6][S1][S27]. A "951" no-clean flux pen costs ₹164–230 in India [S57][S58], and TBS flux costs ₹799 [S59]. Never use acid-core plumbing solder [S33]. The safe Indian rule is to buy flux labelled for electronics (rosin or no-clean), not the general "soldering paste" sold for metalwork; whether particular cheap Indian pastes are acidic was not verified (§10).

**The rest of the toolkit.** The core list is consistent across Oscar Liang [S7][S1], Joshua Bardwell [S26] and Unmanned Tech [S33]:

- **Hex drivers** of 1.5, 2.0 and 2.5 mm (3.0 mm is rarely needed) [S7]. Bardwell says an old IKEA key "won't" do and that proper drivers are "a gift to your wrists" [S26].
- **Nut drivers:** 5.5 mm for M3 nylon-lock nuts, 4.0 mm for M2 nuts, and an 8 mm driver or prop tool for 5-inch prop nuts [S7][S26].
- **Cutting and holding:** side cutters, a wire stripper (or careful scissors), tweezers and forceps, and helping hands or mounting putty (Blu-Tack) [S7][S26].
- **A multimeter with a continuity buzzer.** A basic one costs about US$10 abroad [S15]; in India, ₹650–840 [S57][S58][S62].
- **A smoke stopper** [S7][S14][S26].
- **Supplies:** heat-shrink tubing in assorted sizes, Kapton and electrical tape, 2–3 mm zip ties, threadlocker for motor screws (never on prop nuts) and isopropyl alcohol of 91% or stronger for cleaning flux [S7][S1][S27].
- **Silicone stranded wire.** On a 6S 5-inch: 14 AWG battery lead, 18–20 AWG motor wires and 26–30 AWG signal wires [S17][S27].

Indian prices for all of these are in §4.1, and three costed kits are in §4.2.

**The Indian twists.**
1. FPV-specific tools carry a large Indian premium. The RC2 costs 1.6–1.9 times its US price (US shop's listed price; the page says "Taxes included"; shipping and Indian import costs not added). A local 230 V iron costs about a third of an RC2.
2. Some items are cheaper in India: the VIFLY ShortSaver 2 costs 0.85 times its US price [S59][S63][S55].
3. Stock is patchy. On 15 November 2026, most of RC Mumbai's FPV tools were out of stock: the TS100, the Sequre SQ-D60B, the hex drivers, the TBS smoke stopper and the prop tools [S61]. The RC2 at TujoRC showed "only 1 left" [S59]. Check stock before you plan a build weekend.

### 3.3 What technique works for XT60 pads versus small pads, and what are the common joint faults?

**The universal method** is the same in all the guides [S5][S33][S29]:

1. **Prepare.** Remove the battery and secure the board. Mask nearby parts with Kapton or masking tape, because hot solder can spit across the board [S5][S33][S21].
2. **Strip and tin the wire.** Strip only as much as the pad needs (about 2 mm for motor wires), twist the strands and tin the end [S1][S33].
3. **Tin the pad.** Flux the pad and put a small dome of solder on it [S1][S5].
4. **Join.** Lay the tinned wire on the tinned pad and heat both until they flow together. Remove the iron and *hold the wire still* until the joint solidifies [S5][S33].
5. **Inspect.** Use a magnifier, give a gentle tug, and check neighbouring pads for bridges with the multimeter's continuity mode [S33][S15].

A good joint is shiny, smooth and concave and wets both wire and pad. If you can still see the individual wire strands, there is not enough solder [S1][S5]. Unmanned Tech warns that shape and wetting are better evidence than shine alone [S33].

**Big pads: XT60 and ESC battery pads.** The ESC's battery pads are joined to large copper planes inside the board, which pull heat away. Thick 12–14 AWG wire adds more metal. So the job needs heat *delivery*, not just a high number on the display [S1][S5][S33].

- **Tip and power.** Use a broad bevel tip, an iron that is getting its full power, and plenty of flux [S5][S33][S8].
- **Temperature.** Oscar Liang uses 450 °C for motor wires and XT60 joints [S1]. Unmanned Tech's soldering guide gives 400–450 °C for battery leads [S33].
- **Time on the joint.** The aim is a few seconds per joint [S33]. If nothing flows promptly, stop and fix the tip, flux or power before raising the temperature [S5][S33]. A community rule of thumb is that small joints should take about a second and only the battery-lead joint should take noticeably longer [S64].
- **Connector trick.** When soldering wires into an XT60 plug, keep a mating XT60 plugged in so the hot plastic cannot let the contacts move [S5].
- **Lead length.** Oscar Liang's build uses about 9–10 cm of battery lead [S1].
- **Too small an iron.** An iron with a small tip fails here. The TS21's tiny tip needed so long on an XT60 pad that the pad overheated [S9].
- **Bad solder.** Low-grade solder makes battery pads "a massive PITA" [S12].

**Small pads: whoop motors, receiver and signal wires.**

- **Settings.** Use a small bevel or cone tip, lower settings (about 350–390 °C) and very little solder [S33][S8][S5].
- **Be quick.** Small pads lift off the board if heated too long. Low heat can make this *worse*, because the iron must stay on the pad longer [S5][S3].
- **Mask the board.** Cover neighbouring components [S33].
- **Wire length.** On a whoop, cut motor wires to about 28–29 mm and leave a little slack, so the joint is not under strain [S3].
- **Plugs versus soldering.** Plug-in motor connectors avoid soldering, but they add resistance and weight; soldering direct performs better [S3][S28].

**Learning to solder: a practice plan (our proposal).** Every guide says to learn on a practice board or scrap, not on the flight controller [S26][S5][S33]. None says how long that takes. FPV practice boards were not found at the Indian shops checked, but cheap substitutes are: spare XT60 pairs at ₹29 [S57], offcuts of wire, and old circuit boards. We suggest three sessions of 1–2 hours, done while the parts are in transit:

1. **Session 1 — basics.** Tin wires and pads, then make wire-to-pad joints with thin 26–30 AWG signal wire.
2. **Session 2 — motor wires and rework.** Make joints with 20 AWG motor wire, and remove solder with wick.
3. **Session 3 — big joints.** Solder two XT60 pigtails with 14 AWG wire, and make one joint onto a large copper area.

**Readiness gate:** ten joints in a row that pass the inspection in the universal method above — shape, wetting, tug and no bridge — with no lifted pad, and battery-size joints that flow within a few seconds [S33][S52]. The fixed elements are sourced; the session count and the gate are our estimate (§10).

**Temperature is a disagreement, and power is why.** The figures range from 300 °C for delicate jobs to 450 °C for XT60 joints (§4.4). The sources reconcile on one principle: what matters is *heat transfer*. That depends on the iron's power, the tip's size and mass, its cleanliness, and fresh flux [S5][S6][S33].

- A powerful iron with a good tip can work cooler. Bardwell's JBC-style iron tins 12 AWG wire at only 325 °C [S26].
- A 2017 commenter on Oscar Liang's guide made the same point: a 65 W+ iron should not need the very high settings a 35–50 W iron needs, and higher temperatures make tips oxidise faster [S5].
- One of the UK Health and Safety Executive's (HSE) top tips for solderers is "Never overheat the soldering iron" [S49].

**Common joint faults.** Adafruit's photo guide names the standard faults [S52]: disturbed, cold, overheated, insufficient wetting of the pad or the pin, solder-starved, too much solder, solder bridges and lifted pads. FPV sources add splayed strands (Unmanned Tech), burnt-out flux that leaves spikes (Bardwell) and a dirty tip (Oscar Liang) [S32][S33][S27][S5]. §4.5 gives each fault's look, cause and fix.

**Fume and workshop safety.**
- **Flux fume is the real health issue.** The visible smoke is mainly burning flux [S26][S27]. The UK HSE says rosin-based solder flux fume "is a top cause of occupational asthma". It can also cause dermatitis; symptoms include coughing, wheezing, runny eyes or nose, and a tight chest [S49][S50]. Oscar Liang notes that some people become sensitised to rosin flux fume [S7].
- **HSE advice.** Keep your face out of the plume, use extraction, and do not overheat the iron. Bench-mounted extractor boxes "are of limited use unless fitted with a HEPA filter" [S49][S50].
- **Lead: the sources disagree.** Bardwell says soldering temperatures are "far, far too cold to vaporize lead" and that the main risk is lead on your hands [S27]. Adafruit says leaded solder "can release lead fumes when heated", though in amounts too low to cause immediate harm [S53]. HSE lists soldering among work that can create lead dust, fume or vapour. It names swallowing — eating, drinking or smoking without washing — as a route into the body, and tells workers to wash hands and face before eating [S51]. Whatever the truth about fume, the practical rules are not in dispute: wash your hands, keep food and drink off the bench, and keep solder away from your mouth [S27][S33][S51].
- **Heat, fire and eyes.**
  - Rest the iron in a stand [S53].
  - Use the iron's sleep and standby timers if it has them. Oscar Liang sets the RC3 to drop to 200 °C after 30 s and to stop heating after 120 s, and warns that the tip stays hot after that [S8].
  - Solder can spit [S5]. Wearing safety glasses is our recommendation; no source quantifies the risk.
- **For a small Indian flat** (our application of HSE's advice; not separately sourced):
  - Solder next to an open window, with a table fan pulling the fume away from your face and towards the window. Do not solder in a closed air-conditioned room where the fume recirculates.
  - Do not solder on the dining or kitchen table.
  - Keep the bench, solder and flux residue out of children's reach.
  - Unless a bench extractor box has a HEPA filter, treat it as a fan, not a filter [S49]. The filter type of the ₹2,000 Yihua 948DQ sold in India [S58] was not checked.

### 3.4 How are a 5-inch stack and an AIO whoop wired?

**A "stack" versus an "AIO".** A stack is a separate flight controller (FC) and 4-in-1 ESC, joined by a short cable. An AIO ("all-in-one") puts them on one board. AIOs mean fewer joints and simpler wiring, and suit micros and whoops. Stacks suit 5-inch and larger quads, where ESC heat and repairing one board without replacing both matter more [S36].

**5-inch stack (Oscar Liang's 2026 reference build; SpeedyBee F405 V4 stack diagram)** [S1][S23]:

1. **Power entry.**
   - Solder a 14 AWG XT60 lead to the ESC's battery pads, observing + and −. The battery pads normally face the back [S1][S4][S17].
   - Solder the low-ESR capacitor across the *same* pads with short leads. The stripe marks the negative leg [S1][S16].
   - Put heat-shrink over the capacitor legs to prevent shorts [S1].
   - Rating: 35 V 1,000 µF for 6S [S1][S23].
   - Placement: the closer the capacitor sits to the ESC, the cleaner the gyro signal; SpeedyBee shows this in its own logs [S43].
2. **Motors.**
   - Solder each motor's three wires to the ESC pads. The order does not matter, because motor direction is set later in software [S1][S35].
   - Dry-fit everything first, to judge wire lengths and positions [S1].
   - Tape the wires to the arms so propellers cannot cut them [S1].
3. **ESC to FC.**
   - Join the boards with the supplied 8-pin cable. It is plug-and-play, but check the pinout [S1].
   - Mount the FC on its rubber grommets and tighten the nylon nuts only by hand, so the soft-mounting still works [S1].
   - Oscar Liang advises metal bolts rather than nylon standoffs for the stack, because nylon breaks in crashes [S4].
4. **Receiver** (ExpressLRS).
   - Connect 5 V (or 4.5 V) to the receiver's V pad and GND to G [S1][S38].
   - Connect the FC's T1 to the receiver's R, and the FC's R1 to the receiver's T [S1][S38][S23].
   - Twist the wires, keep them off the top of the FC (vibration reaches the gyro), and use a consistent colour code [S1][S21].
5. **Video, digital (DJI O4 Pro).**
   - Plug in the supplied cable [S1].
   - If you control the drone with ExpressLRS, remove the cable's SBUS wire (Oscar Liang removes its GND wire too). Those wires are meant for a DJI remote and can conflict with a device on the same UART [S1][S38].
6. **Video, analog.**
   - Camera: red to 5 V, black to GND, yellow to the CAM pad [S4].
   - Video transmitter: connect it to its pads, and put its SmartAudio or Tramp control wire on a UART [S4][S40].
7. **Antennas.**
   - Fit the video antenna before any power-up [S32][S20].
   - Keep the active ends of the receiver antenna away from carbon fibre, the battery, the ESC and FC, high-current wires and the video transmitter. The coax cable can run along the frame [S18].

**AIO whoop (BetaFPV Air 5-in-1 or Matrix 5-in-1 class)** [S3][S42]. Oscar Liang calls a tiny whoop "a great first project" if you want something small and inexpensive [S25].

- **What is on the board.** One board carries the FC, ESC, OSD, video transmitter and ExpressLRS receiver; it weighs about 4–5 g [S3][S42].
- **Battery lead.** Solder the 1S BT2.0 lead. On Oscar Liang's build, blue is + and white is − [S3].
- **Motors.** Either plug them into the board's JST 1.25 connectors (no soldering) or cut the plugs off and solder three wires per motor to the pads (12 small joints) [S3][S42][S28].
- **Camera.** It plugs in [S3].
- **Antenna.** BetaFPV says to connect and install the video antenna before powering the board, or to set transmit power to 0, "to avoid burnout" [S42].
- **Battery.** These boards are 1S only [S42].
- **Typical slips** in Oscar Liang's build: a camera mounted upside down, and a canopy that knocks the antenna's U.FL connector off in crashes (he trims the canopy and adds a dab of E6000 glue) [S3].

**Voltage rails: what may go where.**
- Every device must get a voltage inside its rated range [S39][S15].
- The FC's MCU and sensors run at 3.3 V. Receivers, cameras and low-power video transmitters run at 5 V. Most HD video needs a 9, 10 or 12 V regulator [S39], or battery voltage where the maker allows it [S41].
- Example boards and air units:
  - The SpeedyBee F405 V4 provides 5 V at 3 A, 9 V at 3 A, 4.5 V at 1 A and 3.3 V at 0.5 A from a 3–6S input [S23].
  - The BetaFPV Matrix AIO provides a 5 V supply of up to 3 A [S42].
  - DJI's O4 Air Unit Pro accepts 7.4–26.4 V (direct from 6S is fine). The two lighter O4 units accept only 3.7–13.2 V, so on a 4S (16.8 V full) or 6S (25.2 V full) quad they must not be connected to battery voltage [S41][S16].
- **Overload.** Overloading a regulator (for example, with many LEDs on 5 V) can make the electronics misbehave or destroy the regulator and the parts connected to it [S39].
- **Check before you connect.** After a first power-up, measure the 5 V and 9 V outputs with a multimeter before connecting expensive parts [S15].

**UART rules (the cause of many "my receiver doesn't work" posts).**
- A UART is a TX/RX pair; only one device can use it, for one function [S38].
- The receiver's TX goes to the FC's RX of the *same* UART number, and RX goes to TX [S38].
- Avoid the UART a board maker reserves for SBUS receivers. Its pad often has a pull-down resistor that holds an ExpressLRS receiver in bootloader mode (solid LED) [S38].
- In Betaflight, enabling both MSP and Serial RX on the same UART causes a conflict [S40].
- Unmanned Tech's typical 5-inch plan is UART1 for the receiver, UART2 for VTX control, UART3 for GPS and UART4 for LEDs or telemetry [S34].
- Wired to the wrong UART, a receiver may still bind to the radio but show no stick movement in Betaflight [S32]. Swapping TX and RX does no damage; it simply does not work until corrected [S34].

### 3.5 What is the first power-up routine?

The routine below merges Oscar Liang's build guide and checklists, the ExpressLRS and Betaflight documentation, BetaFPV's manual and the repair shop's advice [S1][S20][S15][S38][S40][S42][S32]. Configuration beyond these bench checks belongs to `first-day-setup`.

**Before any battery**

1. **Test the FC before soldering anything to it.** Plug it into the computer by USB. It is better to find a dead board before it is buried in a build. Use a real data cable; some USB cables only charge [S21][S2].
2. **Inspect every joint under magnification.** Clean off flux residue with isopropyl alcohol: a lot of residue between XT60 pads can conduct at higher voltages [S5][S33].
3. **Check for shorts with the multimeter in continuity mode.**
   - Across the XT60 + and − terminals or the ESC power pads [S1][S15].
   - A short beep that stops after a second or two is the capacitors charging. A continuous beep means a short: do not connect a battery [S1][S15].
   - Check neighbouring signal pads for bridges [S15].
4. **Check the motor pads by spinning each motor by hand.** A motor that coasts freely is fine. One that stops almost at once, as if damped, has shorted pads. A multimeter can mislead here, because a motor's windings measure under 100 mΩ [S22].
5. **Check that motor screws do not touch the windings.** Too-long screws short the motor; Oscar Liang calls this probably "the #1 cause of motor related issues" [S21][S20][S32].
6. **Check the antennas and propellers.**
   - Video antenna on [S32][S42].
   - Receiver not yet shrink-wrapped, because you must see its LED [S38].
   - **All propellers off.** Props stay off for every bench test [S1][S40][S20].

**First battery**

7. **Connect the first battery through a smoke stopper** [S1][S14][S20].
   - An electronic stopper (VIFLY ShortSaver 2) trips at a set current. Use 1 A for 3-inch and smaller and 2 A for 5-inch; raise the delay if a 6S pack's inrush trips it falsely [S14].
   - Use a small pack: a big pack's inrush current causes false trips [S14].
   - A DIY 12 V bulb stopper limits current to roughly bulb watts ÷ battery volts: 7 W ≈ 0.5 A and 27 W ≈ 2.1 A on 3S [S13].
   - A current-limited bench power supply also works [S14][S65]. For scale, one 4S quad drew about 0.4 A at idle with motors stopped (community) [S65].
   - A smoke stopper only *limits* current; wrongly wired parts can still be damaged by the small current that flows [S13].
8. **Watch and listen.** The ESC should play its start-up tones [S1]. The ExpressLRS receiver should blink slowly while waiting for the radio [S38]. If its LED stays dark, unplug at once and recheck the wiring [S38]. Unplug at any smell, smoke or heat; an on/off switch on the smoke stopper makes that quick [S14].
9. **Measure the 5 V and 9 V outputs** with the multimeter before connecting the air unit or other expensive parts, if you have not already [S15].

**Bench checks in Betaflight (props still off)**

10. **Check orientation.** The 3D model must move the same way as the drone [S20][S40].
11. **Check the receiver.** Bind it; the channel bars must follow the sticks [S1][S40].
12. **Check motor order and direction.**
    - In the Motors tab, spin each motor slowly with its slider (below about 1,100) [S1].
    - Fix the motor order with "Reorder motors" and the direction in software, not by resoldering [S1][S40].
    - Do not run motors fast for long without propellers [S20].
13. **Check failsafe.** Without propellers, confirm it triggers. Then do the tilt test: at about 30% throttle, tilt the drone and confirm the motors push back [S40].
14. **Limit the video transmitter's bench time.**
    - A VTX gets hot quickly, and hotter without airflow, so use a desk fan and do not leave it on for long [S20][S7].
    - Use the lowest power or pit mode on the bench. BetaFPV even suggests transmit power 0 if no antenna is fitted [S42].
    - Apply India's legal radio settings (see `india-wireless-wpc`).
15. **Fit propellers only at the flying site.** Check each prop's direction; a prop on the wrong motor flips the quad on take-off [S20][S32].

### 3.6 What are the most common first-build mistakes?

**Repair-shop evidence (May 2026).** Unmanned Tech, a UK retailer with a repair bench, published a tally from about 200 repairs of customers' builds and its own test rigs [S32]. Its numbers are its own estimates, not audited, and the article promotes the shop's tool kit and iron. With that caveat, the list matches every other source checked.

| Mistake (from the repair shop's list) | Shop's frequency claim | Corroborated by | Prevention |
|---|---|---|---|
| Cold solder joints, mainly on big power pads with an underpowered iron | "Single biggest problem"; one of four errors behind "roughly 70%" of "won't fly" repairs | [S5][S52][S64][S12] | Temperature-controlled iron, broad tip, flux; tug test |
| Reversed motor direction or a propeller on backwards | "Ninety percent of the time" when a quad flips on take-off | [S20][S35][S28] | Check direction props-off in Betaflight; check prop orientation |
| Loose battery strap | Among the four errors behind about 70% | — | Pre-flight check |
| Splayed wire strands before tinning | Named | [S33][S5] | Twist, tin, then solder |
| UART on the wrong pads, TX and RX swapped, signal wires routed beside power leads | "Intermittent... works on the bench but glitches in flight" | [S38][S35][S1] | Trace every wire against the diagram before power |
| FC hard-mounted on bare carbon, so the gyro picks up vibration | Named | [S1][S21] | Grommets or foam; nuts hand-tight |
| Antenna wires pinched between frame plates | Named | [S18] | Route before closing the frame |
| Motor screws too long, touching the windings | Named | [S20][S21] | Use the screws supplied with the motor |
| Video transmitter powered without its antenna | "More [replaced] than we can count"; dies "in seconds" | [S42][S20] | Antenna on first, or pit mode / power 0 |
| No low-ESR capacitor across the battery pads | Named | [S16][S43] | Fit the supplied capacitor at the pads |

The same shop's 5-inch guide adds four more: too much heat lifting pads, swapped receiver TX/RX, the wrong ESC protocol, and not checking motor direction before fitting props [S35].

**Other well-sourced first-build mistakes:**
- Not testing the FC before soldering, or using a charge-only USB cable [S21].
- Putting the receiver on the SBUS-reserved UART, or leaving the DJI cable's SBUS wire connected [S38][S1].
- Enabling MSP and Serial RX on the same UART [S40].
- Feeding a device the wrong voltage, or overloading a 5 V regulator [S39][S41].
- Soldering a capacitor in reverse (it "might even explode") or using one with too low a voltage rating [S16].
- Leaving long capacitor leads [S43].
- Practising on the flight controller instead of a practice board [S26].
- Never learning to tin, which cost the novice in [S64] two months.
- Using cheap unknown solder [S12].
- Mounting the camera upside down [S3].
- Mounting the motors before checking which way each turns [S28].

**India-specific mistakes (our synthesis of §3.2 and §3.7):**
- Buying a ₹90–430 unregulated iron [S57][S6] or a 30 W "smart" iron for XT60 work [S11][S61].
- Using metalwork flux [S33].
- Planning to import LiPos with the parts [S44][S46].
- Not having KYC documents ready for a courier [S48].
- Planning a build weekend around a part that is out of stock [S61].

### 3.7 How many calendar weeks does a first build take in India, and what dominates?

**The phases.** A first build has six phases. Some can overlap.

1. Ordering the parts. The parts list itself belongs to `reference-builds-2026`.
2. Waiting for tools and parts. You should practise soldering during this wait.
3. Bench work.
4. Configuration and bench tests.
5. The first flight and fixing whatever it reveals.
6. Sometimes, waiting for a replacement part.

**Lead-time evidence**

*Domestic.*
- **Robocraze:** orders placed before 3 pm ship the same day (re-checked 27 Nov). On 15 Nov its page also gave delivery of 1–3 days to metros and 3–7 days elsewhere; that line was gone on 27 Nov, so treat those delivery times as UNCERTAIN [S56].
- **TujoRC:** orders usually ship within one business day, by Delhivery, DTDC, FedEx, Bluedart, DHL or Speedpost [S60].
- **RC Mumbai:** most orders ship the same day, but processing can take 2–3 business days [S61].
- **The catch is stock.** Many FPV tools and parts were out of stock on 15 November 2026 [S61][S59]. A build list split across several shops waits for the slowest item.

*Imported.* These are the stores' own promises:
- **BetaFPV:** express 5–10 days, but suspended "due to increased customs inspections"; standard post 12–30 days; processing 1–2 business days [S44].
- **RadioMaster:** processing up to 7 working days, then expedited 7–10 working days or standard 10–20 working days [S46].
- **iFlight:** air post usually 25–35 working days. Since 28 October 2026, express is offered only on orders of US$250 or more or with a BNF kit, citing "fewer FPV shipping channels and rising international freight costs" [S45].
- **Unmanned Tech (UK):** standard airmail about 5–10 days [S37].

*Customs and KYC.* Couriers and India Post need a KYC document [S48]; BetaFPV asks Indian buyers for Aadhaar, PAN or a KYC number [S44]. Courier goods not cleared within 30 days of arrival are detained and sold or disposed of [S47]. Legality and classification belong to `india-import-customs`; duty belongs to `india-prices-taxes-landed-cost`.

*Batteries and holidays.* LiPos must be bought in India. None of the three stores checked will send loose LiPo packs to India: BetaFPV and RadioMaster exclude India, and Unmanned Tech sends loose packs only by road courier [S44][S46][S37]. BetaFPV also notes that packages are not delivered on national holidays and festivals [S44]. Allow extra time around major festivals such as Diwali (our application of that note).

**Three scenarios (our model; arithmetic shown in §4.6)**

Each total adds the slowest part's arrival, 0–1 week for customs and KYC on imports (an assumption: no data on Indian holds were found, §10), 1–2 weeks of building, configuration and bench tests, and 0–1 week for the first flight and small fixes.

- **A — Everything bought in India and in stock: about 2–4 weeks.**
  - Week 1: tools and parts arrive in 1–7 days [S56]; 2–3 practice sessions.
  - Weeks 2–3: 2–5 build sessions, configuration and bench tests.
  - First flight at the end of week 2 or 3.
- **B — Key parts imported by express: about 2–7.5 weeks.**
  - Parts take about 1–3.5 weeks, depending on the store's processing and transit times [S46][S45]. BetaFPV's express service was suspended [S44].
  - Then customs, building and testing.
- **C — Key parts imported by post: about 3–11 weeks.**
  - Post takes about 2–7 weeks [S44][S46][S45], then customs, building and testing.

**A replacement part** adds about 1 week if it is in stock in India [S56], 1–4.5 weeks if it comes by express, and 2–8 weeks if it comes by post. That is why a burnt part ordered from abroad can add up to two months.

**What dominates.** Waiting dominates, not building. Bench and configuration work for a first 5-inch is roughly 8–20 hours (§3.1): two to four evenings plus a weekend. In a four-week scenario B build that is 8–20 h out of 672 h, or 1–3% of the elapsed time. The largest single risk is a destroyed part that has to be re-ordered from abroad. Typical part-killing mistakes are a video transmitter powered without its antenna, a short or reversed polarity, and a pad lifted by overheating (§3.6).

**How to shorten it.**
1. Order the tools first and practise while the parts travel.
2. Check stock at two or three Indian shops before choosing parts. India's patchy stock decides more than the parts list does.
3. Buy a spare of the cheap, easily killed parts (an XT60 pair, a capacitor, a receiver antenna).
4. Use a smoke stopper and fit the video antenna first. These are the two cheapest ways to avoid a replacement wait.
5. Keep KYC documents ready.
6. Avoid festival weeks for imports.

The guardians' build route P5 puts a self-built 3.5–5-inch quad at about month 6. Ordering tools and practising soldering in month 5 hides most of this calendar.

## 4. Data tables

### 4.1 Toolkit with ₹ prices in India (snapshot 15 November 2026)

Prices are the retailers' own listings: Robocraze, RC Mumbai and TujoRC say their prices include GST, while ThinkRobotics and Quartz do not say [S56][S61][S59]. "OOS" means out of stock. Abroad prices are given only where a like-for-like listing was opened. Priorities: E = essential, R = strongly recommended, N = nice to have.

| Item | Spec to look for | India example(s) — price, shop, stock | Abroad reference | Priority | Sources |
|---|---|---|---|---|---|
| Soldering iron, 230 V mains | Temperature-controlled, ≥60 W, ≥400 °C, swappable tips | Yihua 908D (220 V/50 Hz, 65 W, 90–480 °C; stand and brass cleaner included) ₹2,149.99, ThinkRobotics, in stock (re-checked 27 Nov). Noel 90 W digital (230 V, 200–500 °C) ₹2,154, Robocraze, in stock on 15 Nov (UNCERTAIN: not found on Robocraze's iron pages on 27 Nov). Soldron SID60A 60 W ₹2,830; Soldron 936/938 stations ₹4,005/₹5,544 (all OOS) | — | E (or the portable option below) | [S58][S57][S6] |
| Soldering iron, portable DC/USB-C | ≥65 W on DC; know its USB-C PD limit | HGLRC RC2 ₹6,499 (TujoRC, 1 left) or ₹7,402 (Robocraze, 27 Nov; ₹7,325 on 15 Nov). TS21 ₹1,999 (TujoRC, in stock; best for ≤3-inch). TS80P ₹6,499 (RC Mumbai, 27 Nov; ₹6,999 on 15 Nov; 30 W max, avoid for 5-inch). Sequre SQ-D60B ₹2,591 (RC Mumbai, OOS) | Sequre SI012 (= RC2) US$40.99–41.99 (RDQ) | Alternative to the above | [S59][S56][S61][S63][S9][S11] |
| Power for a portable iron | USB-C PD charger (TS21: ≥100 W; RC3 draws ≈50 W over USB-C) or a 12–25 V supply or 3S–6S LiPo | Not priced in this check | — | E if portable | [S9][S8][S10] |
| Iron to avoid | No temperature control, 25–35 W | ₹89–434 (Noel and generic, Robocraze) | — | Avoid | [S57][S6] |
| Bevel tips | 2–3 mm bevel, plus a cone | 900M-T series tips for 936-type stations ₹115–166 (Robocraze) | — | R | [S57][S6] |
| Solder | 63/37 or 60/40 rosin-core leaded, 0.6–0.8 mm | Noel 60/40 0.7 mm 50 g ₹358 (Robocraze). AUSTOR 60/40 0.8 mm 20 g ₹299; TBS 0.8 mm 100 g ₹1,199 (TujoRC) | — | E | [S57][S59][S6] |
| Flux | Electronics no-clean or rosin; flux pen | "951" flux pen ₹164 (Robocraze) or ₹229.99 (ThinkRobotics); TBS Flux ₹799 (TujoRC) | — | E | [S57][S58][S59] |
| Desoldering wick | Fluxed copper braid | ₹15–28 (Robocraze); ₹89.99 (ThinkRobotics) | — | E | [S57][S58] |
| Tip cleaner | Brass wool, not kitchen scourers | ₹199.99–229.99 (ThinkRobotics); included with the Yihua 908D | — | E | [S58][S6] |
| Stand and heat-resistant mat | — | Iron stands ₹49–64 (Robocraze); ESD heat-resistant mat ₹189.99 (ThinkRobotics) | — | R | [S57][S58] |
| Helping hands | Clips or magnetic arms; or mounting putty | Helping hand with magnifier and LED ₹436 (Robocraze) | — | R | [S57][S26] |
| Multimeter | Continuity buzzer; DC volts | Mastech MS830L ₹886 (Robocraze, 27 Nov; ₹840 on 15 Nov); UNI-T UT33D+ ₹834 (Quartz); Aneng SZ818 Pro ₹649.99 (ThinkRobotics) | "Around $10" for a basic meter | E | [S57][S62][S58][S15] |
| Smoke stopper | Electronic trip with XT60/XT30, or a bulb | VIFLY ShortSaver 2 ₹1,399 (TujoRC, in stock); TBS Smoke Stopper ₹681 (RC Mumbai, OOS) | VIFLY ShortSaver 2 US$17.49 (RDQ) | E | [S59][S61][S63] |
| Hex drivers | 1.5 / 2.0 / 2.5 mm (3.0 rarely) | FlyFishRC set (1.5/2/2.5 + 8 mm nut driver) ₹1,999 (TujoRC, in stock). Budget: L-key set 1.5–10 mm ₹222 (Robocraze) | — | E | [S59][S57][S7] |
| FPV tool kit | Hex drivers, prop wrench, cutters, tweezers | FlyFishRC 9-piece kit ₹2,999 (TujoRC, in stock: 1.5/2/2.5 mm hex, 8 mm prop wrench and socket, side cutter, tweezers, scissors, knife, case). NewBeeDrone Tool Kit V1.7 ₹6,999 (TujoRC). Flywoo kit with multimeter and iron ₹7,228.97 (RC Mumbai, OOS) | — | R | [S59][S61] |
| Nut driver / prop tool | 5.5 mm (M3), 8 mm (5-inch prop nuts) | Ethix prop tool ₹1,499 (TujoRC); 4-piece socket set incl. 5.5 mm ₹555 (RC Mumbai, OOS) | — | E for 5-inch | [S59][S61][S26] |
| Cutters and strippers | Flush cutter; stripper for 12–30 AWG | ₹58–296 (Robocraze) | — | E | [S57] |
| Tweezers | Fine; cross-lock is handy | ₹34–242 (Robocraze) | — | R | [S57][S26] |
| Heat-shrink | Assortment, 2–30 mm | 530-piece assortment ₹265; 1 m tubes ₹11–25 (Robocraze) | — | E | [S57][S27] |
| Heat gun | Small 300 W is enough | ₹899 (TujoRC, in stock); 300 W ₹974.52 (RC Mumbai, OOS) | — | N | [S59][S61][S26] |
| XT60 connectors | Genuine Amass | ₹29 per pair (Robocraze); Amass 5 pairs ₹299 (RC Mumbai) | — | E (spares and practice) | [S57][S61] |
| Fume handling | Window plus fan; HEPA if you buy a box | YIHUA 948DQ fume extractor ₹1,999.99 (ThinkRobotics; filter type not checked; HSE: boxes of limited use without HEPA) | — | R | [S58][S49] |
| Not priced | Kapton and electrical tape, 2–3 mm zip ties, threadlocker, IPA ≥91%, safety glasses, silicone wire by gauge | — | — | E/R | [S7][S27] |

### 4.2 Three costed starter kits (our arithmetic from §4.1, in-stock items, 15 November 2026)

| Kit | Contents | Sum (₹) |
|---|---|---|
| Bare minimum | Yihua 908D 2,150 + Noel solder 358 + flux pen 164 + wick 28 + Mastech MS830L 840 + ShortSaver 2 1,399 + L-key set 222 + stripper/cutter 220 + 6-piece tweezer set 242 + heat-shrink 265 | **≈ 5,888** |
| Recommended | Bare minimum without the L-keys, stripper and tweezers (−684), plus FlyFishRC 9-piece kit 2,999, helping hands 436, 4 XT60 pairs 116 and heat gun 899 | **≈ 9,654** |
| Portable-iron kit | HGLRC RC2 6,499 + TBS solder 1,199 + TBS flux 799 + UT33D+ 834 + ShortSaver 2 1,399 + FlyFishRC 9-piece 2,999 + fume extractor 2,000 + heat gun 899 + mat 190 + helping hands 436 + heat-shrink 265 + wick 90 | **≈ 17,609 + a USB-C PD charger or bench supply** |

Arithmetic for the recommended kit: 5,888 − 222 − 220 − 242 + 2,999 + 436 + 116 + 899 = 9,654.

Update, 27 Nov 2026: the MS830L rose to ₹886 (+₹46) and the RC2 at Robocraze to ₹7,402. The kit totals are otherwise unchanged; allow about ₹50 more for the bare-minimum and recommended kits.

### 4.3 India versus abroad (15 November 2026; ₹94.1997/US$, FBIL, 13 November 2026 [S55])

Note, 27 Nov 2026: the RBI/FBIL reference rate fell to ₹92.48/US$ on 26 November (RBI reference-rate archive on MSEI). At that rate the RC2's US price is ≈ ₹3,883 and the ShortSaver 2's ≈ ₹1,617, so the ratios below move to about 1.67–1.91 and 0.87.

| Item | India | Abroad | Ratio India ÷ abroad | Note | Sources |
|---|---|---|---|---|---|
| HGLRC RC2 / Sequre SI012 | ₹6,499–7,325 (15 Nov); Robocraze ₹7,402 on 27 Nov | US$41.99 ≈ ₹3,955 | 1.64–1.85 (15 Nov) | US price excludes shipping and Indian import costs (the US page says "Taxes included"); Indian price includes GST | [S59][S56][S63] |
| VIFLY ShortSaver 2 | ₹1,399 | US$17.49 ≈ ₹1,648 | 0.85 | Cheaper in India | [S59][S63] |
| Temperature-controlled 230 V iron | ₹2,150 | — | — | About a third of the RC2's Indian price | [S58][S57] |

### 4.4 Soldering temperatures: what each source says (leaded solder)

| Source | Small/signal | Motor wires | XT60 / battery pads | Context |
|---|---|---|---|---|
| Oscar Liang, RC3 review (Nov 2026) | 350 °C | 400 °C | 450 °C | 70 W-class portable iron, long T12 tip [S8] |
| Oscar Liang, soldering guide (2023) | 300 °C delicate, 390 °C signal | — | 450 °C | Good 63/37 [S5] |
| Oscar Liang, build guide (2026) | 380 °C | 450 °C | 450 °C | [S1] |
| Unmanned Tech soldering guide (Apr 2026) | 350–390 °C | 380–420 °C | 400–450 °C | "Starting points, not laws" [S33] |
| Unmanned Tech mistakes article (May 2026) | — | — | 320–350 °C "with a chisel tip" | Same shop, conflicting figure [S32] |
| Adafruit (general electronics) | 370 °C (60/40); 400 °C (lead-free) | — | — | Through-hole kits [S53] |
| Joshua Bardwell | — | — | Tins 12 AWG at 325 °C | JBC-style high-power iron [S26] |
| IntoFPV community (2021) | ≈400 °C "fine" | — | Longer on battery leads | Tier C [S64] |

**Reading the table.** The lower figures come with powerful irons and large tips; the higher figures with portable irons. Fix tip, flux and power before raising the temperature [S5][S33].

### 4.5 Joint faults: look, cause and fix

| Fault | Looks like | Usual cause | Fix | Sources |
|---|---|---|---|---|
| Cold joint | Grainy, dull, lumpy | Solder not fully melted; iron too weak or tip too small for the pad | Reheat with flux and a bigger tip or more power | [S52][S5][S32] |
| Disturbed joint | Frosted, crystalline | Wire moved while the solder set | Reheat and hold still; 63/37 sets faster | [S52][S6] |
| Overheated joint | Burnt flux, poor flow | Too long or too hot; dirty tip | Clean with IPA, add flux, redo quickly | [S52][S5] |
| Insufficient wetting | Solder balled on the wire, not bonded to the pad | Dirty pad, or only the wire was heated | Clean, flux, heat the pad and wire together | [S52][S33] |
| Solder-starved | Wire strands visible, thin | Too little solder | Add solder until the strands are covered | [S52][S1][S5] |
| Too much solder | Big blob; wetting unclear | Over-feeding | Draw off excess with the iron or wick | [S52] |
| Solder bridge | Two pads joined | Excess solder; spatter | Flux, then wick | [S52][S5][S33] |
| Lifted pad | Copper torn from the board | Overheating or over-working | Stop; repair needs care; avoid with quick, hot-enough joints | [S52][S5][S33] |
| Stray strands | Single strands reaching a neighbour | Strands not twisted and tinned | Twist and tin before joining | [S33][S32] |
| Spiky peaks / solder sticks to the tip | Points left when the iron is removed | Flux burnt off | Add fresh flux | [S5][S27] |

### 4.6 Calendar scenarios for a first build in India (our model)

Conversions: 5 working days ≈ 1 calendar week. Bench and configuration work is assumed at 2–3 sessions of about 3 hours per week. The 0–1 week for customs and KYC is an assumption, because no data on Indian hold times were found (§10).

| Phase | A: all domestic, in stock | B: key parts imported by express | C: key parts imported by post |
|---|---|---|---|
| Tools arrive (domestic) and practice | Days 1–7 [S56] | Same, overlapping the import wait | Same, overlapping |
| Parts arrive | Days 1–7 (≤1 week) [S56] | RadioMaster: 0–7 + 7–10 working days ≈ 1.4–3.4 weeks [S46]. iFlight express (orders ≥US$250 or with a BNF): 5–8 working days ≈ 1–1.6 weeks [S45]. BetaFPV express suspended [S44]. Range ≈ 1–3.5 weeks | RadioMaster: 0–7 + 10–20 working days ≈ 2–5.4 weeks [S46]. BetaFPV: 1–2 business days + 12–30 days ≈ 2–4.7 weeks [S44]. iFlight: 25–35 working days ≈ 5–7 weeks [S45]. Range ≈ 2–7 weeks |
| Customs and KYC (assumed) | — | 0–1 week [S48][S47] | 0–1 week [S48][S47] |
| Bench build, configuration and bench tests (8–20 h) | 1–2 weeks | 1–2 weeks | 1–2 weeks |
| First flight and small fixes | 0–1 week | 0–1 week | 0–1 week |
| **Total (sum of minima – sum of maxima)** | **≈ 2–4 weeks** | **≈ 2–7.5 weeks** | **≈ 3–11 weeks** |
| Add if one part must be replaced | ≈ +1 week (Indian stock) | +1–4.5 weeks (express) or ≈ +1 week (Indian stock) | +2–8 weeks (post) or ≈ +1 week (Indian stock) |

Arithmetic: B = (1 to 3.5) + (0 to 1) + (1 to 2) + (0 to 1) = 2 to 7.5 weeks. C = (2 to 7) + (0 to 1) + (1 to 2) + (0 to 1) = 3 to 11 weeks.

### 4.7 Voltage reference for the wiring exercises

| Thing | Value | Sources |
|---|---|---|
| Full-charge pack voltage | 2S 8.4 V; 3S 12.6 V; 4S 16.8 V; 6S 25.2 V; 8S 33.6 V | [S16] |
| Capacitor voltage rating | 1.5–2× full pack voltage (4S: 25 or 35 V; 6S: 35 or 50 V) | [S16] |
| SpeedyBee F405 V4 rails | 5 V 3 A; 9 V 3 A; 4.5 V 1 A; 3.3 V 0.5 A; input 3–6S | [S23] |
| BetaFPV Matrix 1S AIO | 5 V regulator up to 3 A; 1S only; UART2 VTX, UART3 receiver | [S42] |
| DJI O4 Air Unit Pro | 7.4–26.4 V | [S41] |
| DJI O4 (lighter units) | 3.7–13.2 V | [S41] |
| ExpressLRS receiver | 5 V or 4.5 V pad | [S38] |

## 5. India-specific notes

- **Mains irons and imported irons.**
  - Indian mains irons are rated 220–230 V: the Yihua 908D at 220 V/50 Hz [S58], Noel and Soldron at 230 V [S57]. Household supply, earthing and plug types belong to `charging-and-lipo-safety-india`.
  - An iron made only for 110–120 V must never be plugged into Indian mains. A heater's power rises with the square of the voltage, so 230 V on a 115 V element gives (230/115)² = 4 times its rated power, and on a 110 V element about 4.4 times.
  - Portable irons avoid the question, because their supply or USB-C charger does the conversion. Check the adapter's input rating and plug: Oscar Liang notes that the TS80P's supplied power supply has a Chinese plug [S11], and RC Mumbai sells a TS80 with an EU plug [S61].
- **The cheapest irons are the wrong irons.** The cheapest irons at the Indian electronics shop checked are unregulated 25–35 W models at ₹89–434 [S57]. They lack the temperature control and power that FPV battery pads need [S6][S26]. A temperature-controlled 230 V iron at about ₹2,150 was the best value found [S58][S57].
- **The FPV-brand premium.** FPV-branded portable irons cost 1.6–1.9 times US prices [S59][S56][S63]. A smoke stopper was cheaper in India than in the US [S59][S63].
- **Stock-outs are normal.** On 15 November 2026, RC Mumbai's FPV tools were mostly out of stock and TujoRC had one RC2 left [S61][S59]. Some leading Indian FPV shops (Robu.in and Zbotic) showed bot-verification pages to automated checks and could not be assessed (§10).
- **GST.** Prices at Robocraze, RC Mumbai and TujoRC include GST [S56][S61][S59]. The tax rates themselves belong to `india-prices-taxes-landed-cost`.
- **Fume safety in Indian homes.**
  - Flats are small, and families often share the room.
  - Air-conditioned rooms are kept sealed in summer, which concentrates flux fume. Solder by an open window with a fan blowing the fume away from you and others.
  - Never solder on a kitchen or dining surface. Wash your hands afterwards, and keep children away from the bench and the solder.
  - These rules apply HSE, Bardwell and Adafruit [S49][S50][S27][S53] to Indian conditions; no Indian source was found.
- **Power cuts.** Use an iron with automatic sleep and standby [S8], and never walk away from a hot iron when the power has just come back on (our advice). Portable irons can run from a 3S–6S LiPo [S8][S10]. That is convenient during a power cut, but it means a flight battery near a hot iron: see `charging-and-lipo-safety-india`.
- **Imports.**
  - LiPos must be bought in India [S44][S46][S37].
  - Keep a KYC document ready (Aadhaar, passport, PAN or voter ID) [S48][S44].
  - Clear courier parcels within 30 days [S47].
  - Expect slower deliveries around festivals [S44].
  - Whether complete drones or kits may be imported at all belongs to `india-import-customs`.
- **Registration.** Registering a self-built drone belongs to `india-registration-uin-egca`. Settle that question *before* you buy parts.

## 6. Misconceptions & beginner pitfalls

| Myth | Reality | Sources |
|---|---|---|
| "Any soldering iron will do." | Use a temperature-controlled iron of ≥30 W, preferably 60 W or more. Battery pads defeat weak irons. | [S6][S26][S32] |
| "If the solder won't melt, turn the temperature up." | Fix the tip, flux and power first. Low heat can damage pads by making you hold the iron on longer. | [S5][S33] |
| "Shiny means good." | Shape and wetting matter more than shine. Visible strands mean too little solder. | [S33][S1] |
| "Solder smoke is lead vapour." | The smoke is mostly flux, a recognised cause of asthma. Sources disagree on lead fume, but all say wash your hands. | [S49][S27][S53][S51] |
| "A fume-extractor box makes soldering indoors safe." | HSE: bench-mounted boxes are of limited use without a HEPA filter. Ventilate and keep your face out of the plume. | [S49] |
| "A beep in continuity mode means a short." | A brief beep that stops is the capacitors charging; only a continuous beep means a short. | [S1][S15] |
| "My multimeter shows the motor pads are shorted." | Motor windings measure under 100 mΩ; spin each motor by hand instead. | [S22] |
| "Connect the receiver's TX to the FC's TX." | Cross them: TX to RX on the same UART. | [S38] |
| "Motor spinning backwards? Resolder two wires." | Reverse it in software. | [S1][S35] |
| "Plug-in connectors mean no skills needed." | Plugs add resistance; battery leads and repairs still need soldering. | [S28][S3] |
| "A smoke stopper makes it foolproof." | It only limits current; check continuity first. | [S13][S15] |
| "A first-timer builds a 5-inch in an afternoon." | Shop claim: 2–3 h for someone who already solders; expert: "hours, or even days". Plan 6–15 h plus practice. | [S35][S1] |
| "I'll learn to solder on the real flight controller." | Learn on a practice board or scrap first. | [S26][S5][S33] |
| "I'll import batteries with my parts." | None of the three stores checked will send loose LiPos to India; buy batteries in India. | [S44][S46][S37] |

## 7. Uncertainty, disagreements, fast-changing items

- **Build-time data are thin.** No systematic measurement exists. The retailer's 2–3 h [S35] and the expert's "hours, or even days" [S1] bracket a wide range. Our planning figures (§3.1) are estimates and should be checked against learner experience.
- **Soldering temperature.** Sources span 300–450 °C, depending on iron and tip; even one shop gives two different figures [S32][S33]. Teach the principle (heat transfer), not one number.
- **Lead fume.** Bardwell says there is none at soldering temperatures [S27]; Adafruit says there can be [S53]; HSE lists soldering among lead-exposure processes [S51]. The precautions are the same either way.
- **Smoke-stopper types.** One IntoFPV member ranks a current-limited bench supply first, then a bulb, then electronic stoppers, citing reports that no-name electronic stoppers trip too slowly and naming the VIFLY ShortSaver as the exception; Oscar Liang's readers also suggest a lab supply [S65][S14]. No lab test was found.
- **Quality of the repair shop's numbers.** The "≈70%" and "90%" figures are Unmanned Tech's own unaudited tally, and the article promotes its products [S32]. The same shop's wiring guide contains imprecise statements: it says DShot needs a 5 V wire to each ESC, and that the power pads "should read open circuit" without the capacitor-beep nuance [S34]. Use its mistake list, not its wiring guide.
- **Fast-changing items.**
  - Indian prices and stock (snapshot 15 November 2026).
  - Shipping policies: BetaFPV's suspended express service, and iFlight's 28 October 2026 changes citing "fewer FPV shipping channels" [S44][S45].
  - Tool picks: Bardwell changed his iron list in October 2026 [S26].
  - Software naming: the Betaflight documentation now refers to the "App" (2026.6.1 and later) where most tutorials say "Configurator" [S40]. The latest Betaflight release on 27 Nov 2026 is 2026.6.2 (16 Sept 2026) [S68]. Versions belong to `flight-controllers-and-firmware`.
- **Supply risk.** Fewer shipping channels and export controls may lengthen import lead times. Supply-chain risk belongs to `india-spares-repairs-used-market`.

## 8. Teaching hooks

**Analogies and mental models**
- *Heat the job, not the solder.* The iron heats the pad and wire, and solder flows to heat like water downhill [S5]. A battery pad is a "heat bucket": a small iron empties into it without filling it. That is why power and tip size beat a higher temperature [S1][S8].
- *A UART is a two-lane road with no overtaking.* One lane carries commands, the other telemetry, so one side's TX must meet the other side's RX. This is ExpressLRS's own image [S38].
- *The capacitor is the drone's shock absorber* — Oscar Liang's image [S16]. A short, fat connection works best [S43].
- *A smoke stopper is a fuse you can reuse.* A bulb version shows the limit as light [S13].
- *The calendar is a relay race.* Bench hours are the short sprint; parts and replacements are the long legs.

**Diagrams**
1. Power tree: battery → XT60 → ESC pads (+ capacitor) → 8-pin cable → FC regulators (3.3/5/9/12 V) → devices.
2. UART crossover close-up.
3. Cross-sections of good and bad joints, matching §4.5.
4. First power-up flowchart with STOP branches.
5. Gantt chart of scenarios A, B and C.

**Widget 1 — Wiring Explorer (full specification)**

- *Learning goals.* The learner can:
  1. route battery power and the capacitor correctly;
  2. match every device to a voltage rail within its range;
  3. wire a UART device with the crossover;
  4. choose a free, suitable UART;
  5. run the first power-up checks in the right order and predict what a fault would do.
- *Presets.* Each preset uses example parts. A visible banner says: "Example boards — always follow your own board's manual."
  - (a) 5-inch digital: SpeedyBee F405 V4-style stack, DJI O4 Pro, ExpressLRS receiver.
  - (b) 5-inch analog: same stack, analog camera and video transmitter.
  - (c) AIO whoop with plug-in motors.
  - (d) AIO whoop with motors soldered to the pads.
  - (e) Free build.
- *Data model.* Each component has pins with these attributes: `name`, `role` (power-in, ground, signal-tx, signal-rx, video, motor-phase, sbus), `v_min`, `v_max`, `i_draw`. Each FC pad has: `name`, `role`, `v_out` or `uart_id`, `i_max`, `flags` (for example `sbus_pulldown`, `usb_powered`). Default values:
  - stack rails from [S23];
  - Matrix AIO from [S42];
  - DJI O4 ranges from [S41];
  - receiver 5 V / 4.5 V from [S38];
  - pack voltages from [S16].
- *Interaction.*
  - Desktop: drag from a component pin to an FC pad.
  - Phone: tap a pin, then tap a pad. Wires are listed in a text panel.
  - Keyboard: Tab to a pin, Enter, arrow keys to a pad, Enter.
  - Every wire has a text equivalent for screen readers, for example "Receiver TX → FC RX1 (UART1)".
- *Live validation rules* (shown as you wire, and again at "Power up"):

| ID | Condition | Severity | Message (summary) | Source |
|---|---|---|---|---|
| V1 | Device pin `v_max` < pad voltage (e.g. a lighter O4 unit on 6S battery voltage) | Fatal | "Over-voltage: this destroys the device." | [S41][S39] |
| V2 | Device `v_min` > pad voltage (e.g. HD unit on 5 V) | Error | "Under-voltage: brownouts or no boot." | [S39] |
| V3 | Σ `i_draw` on a rail > `i_max` | Error | "Regulator overload: resets, or a burnt regulator." | [S39][S23] |
| U1 | Receiver TX → FC TX (or RX → RX) | Error (no damage) | "No stick movement; swap TX and RX." | [S38][S34] |
| U2 | Two devices on one UART | Error | "One device per UART." | [S38] |
| U3 | ExpressLRS receiver on a pad with `sbus_pulldown` | Error | "Receiver stuck in bootloader (solid LED); use another UART." | [S38] |
| U4 | DJI cable SBUS wire connected while ExpressLRS is on that UART | Warning | "Remove the SBUS wire." | [S1][S38] |
| U5 | MSP and Serial RX on the same UART | Error | "Betaflight conflict." | [S40] |
| C1 | Capacitor reversed | Fatal | "Reversed electrolytic: it may vent or explode." | [S16] |
| C2 | `cap_rating` < 1.5 × `v_pack_max` | Warning | "Too little voltage margin." | [S16] |
| C3 | Capacitor lead length > 30 mm | Info | "Shorter leads filter better." | [S27][S43] |
| A1 | VTX powered with no antenna | Fatal | "Amplifier burns out in seconds." | [S32][S42] |
| P1 | Battery connected without the continuity check done | Warning | "Check for shorts first." | [S1][S15] |
| P2 | Props on during bench tests | Fatal (safety) | "Props off on the bench." | [S20][S40] |

- *Simulated power-up.* Pressing "Power up" runs the checks in §3.5 order:
  1. a continuity meter (a beep that stops when caps are present; continuous on a short);
  2. a smoke stopper (trips at the 1 A or 2 A setting; a bulb glows as I = P/V);
  3. rail voltages shown on a virtual multimeter;
  4. ESC tones and the receiver LED state;
  5. Betaflight bench checks.
  
  A fatal rule produces a calm visual (a puff and greyed-out part) plus the explanation and the source link. Gimmicks are avoided.
- *Formulas.*
  - `v_pack_max = 4.20 V × S` (LiPo) [S16]
  - capacitor check `cap_rating ≥ 1.5 × v_pack_max` [S16]
  - rail budget `Σ i_draw ≤ i_max` [S39]
  - bulb stopper `I_limit ≈ P_bulb / V_batt` [S13]
  - wire-gauge hint from Oscar Liang's indicative table, labelled "indicative" [S17]
  - optional "wrong mains" lesson: `P_actual / P_rated = (V_mains / V_rated)²`
- *Acceptance tests.* Presets (a)–(d) wired as in [S1][S3][S4] produce no errors. Each rule V1–P2 can be triggered and shows its message and source. The whole widget works at 375 px width without horizontal scrolling. Every wire action has a keyboard equivalent.

**Widget 2 — Joint Doctor.** Ten photographs or illustrations of joints. The learner names the fault and the fix, using the taxonomy in §4.5 [S52][S5][S33]. Teaches seeing before powering.

**Widget 3 — India Build Calendar.**
- *Inputs:* for each part, "domestic in stock / domestic out of stock / import express / import post"; tool arrival; practice sessions; bench hours and sessions per week; "include one replacement" (on/off; domestic, express or post).
- *Output:* a Gantt chart and the total in weeks.
- *Formula:*

```
T = max(tools + practice, parts_max)
    + ceil(bench_h / (h_per_session × sessions_per_week))
    + config
    + flight_fix
    + replacement
```

- *Default lead times* from §4.6 [S56][S44][S45][S46]. Teaches that waiting, not building, dominates.

**Widget 4 — Toolkit Builder (₹).** Tick items from §4.1. Shows the running total, stock status and snapshot date, and warns about "avoid" items (25 W irons, a 30 W iron for XT60 work). Reads from a dated data file so it is easy to update.

**Widget 5 — Heat-budget toy (qualitative).** Sliders for iron power, tip size and set temperature; pad size and wire gauge. Shows how long until the solder flows and whether the pad overheats. It teaches "power and tip beat temperature" [S5][S8][S9]. It must be labelled as illustrative, with no fake precision.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Build an FPV Drone Tutorial (DJI O4 Pro Air Unit) — Oscar Liang | https://oscarliang.com/how-to-build-fpv-drone/ | article | 2026-03 (upd. 2026-10) | beginner | EXCELLENT | Complete current 5-inch build: wiring diagram, capacitor, XT60, continuity check, smoke stopper, Motors tab, receiver crossover, DJI SBUS wire | Affiliate links; US/China shops; no ₹ or India stock; DJI-route parts; says "Configurator" where Betaflight now says "App" |
| R2 | How to Build a Tiny Whoop From Scratch — Oscar Liang | https://oscarliang.com/how-to-build-tiny-whoop/ | article | 2024-10 (upd. 2026-08) | beginner | GOOD | The cheapest first build: only motor wires to solder; small-pad technique; typical slips | Parts are 2024 picks; ESC-firmware advice is beyond a beginner |
| R3 | Most FPV pilots need to watch this soldering tutorial — Joshua Bardwell | https://www.youtube.com/watch?v=GoPT69y98pY | video (50 min) | 2021-11 | beginner | EXCELLENT | Iron choice, flux, tip care, temperature, wire prep, good versus bad joints, in close-up | Product picks dated; technique is not; US links |
| R4 | A Beginner's Guide to Soldering for FPV Drones — Oscar Liang | https://oscarliang.com/soldering-guide/ | article | 2023-03 (upd. 2025-11) | beginner | GOOD | Tinning, small versus large pads, XT60 steps, cleaning, common mistakes | Temperature figures are on the high side for powerful irons |
| R5 | Adafruit Guide to Excellent Soldering: Common Problems — Adafruit | https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems | article with photos | 2012 (guide edited 2024-05) | beginner | GOOD | The clearest photo catalogue of joint faults with repair and prevention | Through-hole electronics, not FPV pads |
| R6 | How to Solder Electronics — CuriousInventor | https://www.youtube.com/watch?v=IpkkfK937mU | video (7 min) | 2015-05 | beginner | GOOD | Magnified views of how solder wets a joint; recommended by Bardwell [S66][S29] | Through-hole; old but physics-stable |
| R7 | FPV Shopping List: Must-Have Tools — Joshua Bardwell (with the Supplies page) | https://www.fpvknowitall.com/ultimate-fpv-shopping-list-tools/ | curated list | upd. 2026-11-12 | beginner | GOOD | The most current tool picks and reasons (JBC-style irons, fume note, practice boards, drivers) | US-centric, affiliate links, no ₹ or India availability |
| R8 | FPV Tools and Materials — Oscar Liang | https://oscarliang.com/fpv-tools/ | article | 2024-06 | beginner | GOOD | Essential versus nice-to-have list, hex sizes, wire gauges, IPA | Product links dated (June 2024) |
| R9 | Soldering Tools 101 — Oscar Liang | https://oscarliang.com/soldering-iron-buyers-guide/ | article | 2023-03 | beginner | GOOD (principles) / OUTDATED (picks) | Power, temperature, tips, 63/37 versus 60/40, flux, wick | Iron picks superseded (see R7, Bardwell's Oct 2026 changes) |
| R10 | How to Use a Multimeter to Test Your FPV Drone — Oscar Liang | https://oscarliang.com/multimeter-fpv/ | article | 2026-09 | beginner | EXCELLENT | Continuity, the capacitor-beep nuance, checking BEC outputs, current-measurement warnings | — |
| R11 | Why Capacitors Are Important For FPV Drones — Oscar Liang | https://oscarliang.com/capacitors-mini-quad/ | article | 2026-02 (upd. 2026-10) | beginner–intermediate | EXCELLENT | Size and voltage tables, placement, polarity | — |
| R12 | Receiver Wiring — ExpressLRS | https://www.expresslrs.org/quick-start/receivers/wiring-up/ | official docs | live (2026-11) | beginner | EXCELLENT | UART crossover, SBUS-pad trap, LED codes, DJI SBUS wire | Assumes some vocabulary |
| R13 | Setup Guide (Final Testing and Safety) — Betaflight | https://betaflight.com/docs/wiki/getting-started/setup-guide | official docs | current (App 2026.6.1) | beginner | EXCELLENT | Props-off motor test and bench failsafe and tilt checks | Configuration detail belongs to `first-day-setup` |
| R14 | 15 Things You Must Do After Building a Mini Quad — Oscar Liang | https://oscarliang.com/things-to-do-after-building-mini-quad/ | article | 2018-06 (upd. 2024-10) | beginner | GOOD | Post-build checklist (props off, screws, orientation, motors, VTX antenna) | Some items dated (32K looptime, FrSky) |
| R15 | Review: VIFLY Short Saver V2 — Oscar Liang | https://oscarliang.com/vifly-short-saver-2/ | article | 2021-02 (upd. 2024-11) | beginner | GOOD | Why and how to use a smoke stopper; 1 A and 2 A settings | Product-specific |
| R16 | After 200 Repairs, These Are the FPV Build Mistakes We See Every Week — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-build-mistakes-common-errors-after-200-repairs | article | 2026-05 | beginner | GOOD (as evidence) | Real repair-bench pattern of first-build faults | Retailer; unaudited percentages; product promotion |
| R17 | How to Build a 5-Inch FPV Freestyle Drone — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-build-5-inch-fpv-freestyle-drone-guide | article | 2026-04 | beginner | AVOID (as a primary guide) | — | Thin; optimistic time claim; advises a "fine-tip iron" against its own XT60 advice |
| R18 | FPV Drone Wiring Guide — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-wiring-guide-how-to-connect-all-components | article | 2026-04 | beginner | AVOID | — | Imprecise statements (DShot "plus ground and 5V"; "open circuit" test) |
| R19 | Solderer (occupational asthma) and Solder Fume and You (INDG248) — UK HSE | https://www.hse.gov.uk/asthma/solderers.htm | official guidance | 2024-09 / 2015-09 | beginner | GOOD | Why flux fume matters and what controls work | Workplace-oriented; not hobby or India-specific |
| R20 | I Built a BetaFPV Matrix P1 Whoop — Joshua Bardwell | https://www.fpvknowitall.com/betafpv-matrix-p1-whoop-build/ | article (+ video) | 2026-10 | beginner | GOOD | A realistic expert AIO build, plug versus solder trade-off, first-build slips | Digital P1 parts; light on wiring detail |
| R21 | Best Antenna Position & Alignment — Oscar Liang | https://oscarliang.com/antenna-positioning/ | article | 2026-10 | beginner | GOOD | Where to put receiver antennas, and why carbon matters | — |
| R22 | The Ultimate Soldering Practice Board — muteFPV | https://www.youtube.com/watch?v=czXJevPWIsA | video | 2021-02 | beginner | GOOD | What an FPV practice board trains (Bardwell recommends it) [S67][S29] | Product-specific; not found at the Indian shops checked |
| R23 | How to Build FPV Drones: A Collection of Build Logs — Oscar Liang | https://oscarliang.com/how-to-build-fpv-drones/ | index | 2026-09 | beginner | GOOD | Index of current build logs (whoop, 3-inch, 5-inch, 7-inch, wings) [S25] | Index only |
| R24 | HOW TO USE A MULTIMETER to verify polarity and voltage — Joshua Bardwell | https://www.youtube.com/watch?v=Cgtsorabhsg | video (14 min) | 2017-04 | beginner | GOOD | A hands-on demonstration of checking polarity and voltage before connecting anything [S30] | Old, but multimeter use has not changed; R10 is the current written equivalent |

**Is existing material good enough?** For *technique* and *general build steps*, yes: link R3 (soldering video), R1 (5-inch), R2 (whoop), R5 (joint faults), R10–R13 (multimeter, capacitor, UART, bench tests). Their content is current or physics-stable. No resource covers the Indian side, so we must build our own:

1. A ₹-priced, stock-checked toolkit with the 230 V and USB-C PD power choices.
2. Small-flat fume and bench safety.
3. An end-to-end calendar estimator using Indian domestic and import lead times, KYC and the LiPo restriction.
4. An interactive wiring explorer; none exists.
5. A single consolidated first power-up checklist.
6. An honest time-expectation page that reconciles "2–3 hours" with "hours or days".

Avoid R17 and R18 as teaching sources.

## 10. Open questions

1. **Search limits.** The session's shared web-search budget ran out at the first query. All pages were reached by direct navigation (site maps, catalogue pages and links from opened pages), so some good resources may have been missed. Reddit was not used: its archive search tool would have counted as a workaround of the search limit.
2. **Indian retailers not assessed.** Robu.in and Zbotic returned bot-verification pages and were not assessed; no attempt was made to bypass them. Amazon.in and Flipkart were not checked. Their tool prices and stock are unknown.
3. **Measured first-build and learning times.** No systematic data were found on first-build hours or on how long a beginner needs to learn to solder. A small learner survey or log would let us replace the planning estimates in §3.1 and the practice plan in §3.3.
4. **63/37 solder in India.** No 63/37 listing was found at the shops checked, and the TBS solder's alloy was not checked.
5. **Cheap Indian flux pastes.** Whether the low-cost "soldering paste" products (e.g., ₹19–40) are acid-free electronics fluxes was not verified.
6. **USB-C PD chargers and bench supplies** in India were not priced.
7. **Indian customs holds.** Typical hold durations for FPV parts and the frequency of KYC requests were not quantified. No Indian community evidence was gathered.
8. **Soldering practice boards** were not found at the Indian shops checked.
9. **Electronic smoke stoppers.** No independent lab test of trip speed was found.
10. **The 4.5 V receiver pad.** Whether it is powered from USB on common FCs (so a receiver can be bound without a battery) was not verified across boards.

## 11. Sources

[S1] How to Build an FPV Drone Tutorial (DJI O4 Pro Air Unit) — Oscar Liang — https://oscarliang.com/how-to-build-fpv-drone/
     Published/updated: 2026-03-31 / 2026-10-17 · Accessed: 2026-11-15 · Tier: B
     Supports: first build "may take hours, or even days"; parts dry-fit; strip about 2 mm; XT60 is "the most challenging step"; 9–10 cm battery leads; 450 °C for motor wires and XT60, 380 °C for signal wires; 35 V 1,000 µF for 6S, stripe is negative, heat-shrink the legs; continuity check and capacitor beep; smoke stopper; props off; Motors tab, slider under 1,100, Reorder motors; receiver 5V→V, G→G, T1→R, R1→T; remove SBUS and GND wires on the O4 cable with ExpressLRS; FC nuts hand-tight; no threadlocker on prop nuts.

[S2] Reader comments on [S1] — Oscar Liang's site (comments by readers) — https://oscarliang.com/how-to-build-fpv-drone/
     Published/updated: comments dated 2024-10-25 and 2025-07-25 · Accessed: 2026-11-15 · Tier: C
     Supports: an OSD fault took "a couple of days" (Oct 2024); a first FC "would not connect to USB" and was replaced, then a new receiver problem appeared (Jul 2025).

[S3] How to Build a Tiny Whoop From Scratch for Only $130 — Oscar Liang — https://oscarliang.com/how-to-build-tiny-whoop/
     Published/updated: 2024-10-31 / 2026-08-03 · Accessed: 2026-11-15 · Tier: B
     Supports: AIO with FC, ESC, OSD, VTX and receiver (4.9 g); "only need to solder the motors... just three pads per motor"; BT2.0 lead, blue +, white −; motor wires cut to 28–29 mm; work quickly to avoid lifted pads; plugs add weight and resistance; camera upside-down slip; canopy knocks off the U.FL connector, add E6000.

[S4] How to Build an FPV Drone Tutorial (Analog FPV System) — Oscar Liang — https://oscarliang.com/how-to-build-fpv-drone-analog/
     Published/updated: 2024-04-24 / 2026-08-03 · Accessed: 2026-11-15 · Tier: B
     Supports: camera red→5V, black→GND, yellow→CAM; VTX control on a UART (IRC Tramp); ESC power pads face backwards; avoid nylon standoffs for the stack; continuity check and smoke stopper before the first battery.

[S5] A Beginner's Guide to Soldering for FPV Drones — Oscar Liang — https://oscarliang.com/soldering-guide/
     Published/updated: 2023-03-12 / 2025-11-09 · Accessed: 2026-11-15 · Tier: B (comments C)
     Supports: practise on a cheap practice board; solder can spit, so mask the board; 390 °C small and 450 °C large joints; tinning; XT60 steps including mating a connector while soldering; IPA cleaning; overheating lifts copper; cold joints, bridges, dirty tip; low heat increases overheating risk; 300/390/450 °C guideline; a 2017 commenter on iron wattage.

[S6] Soldering Tools 101: A Comprehensive Buyer's Guide for FPV Drone Pilots — Oscar Liang — https://oscarliang.com/soldering-iron-buyers-guide/
     Published/updated: 2023-03-11 / 2024-07-09 · Accessed: 2026-11-15 · Tier: B
     Supports: "a minimum of 30W is recommended, with 60W or higher being preferable"; maximum temperature at least 400 °C; cone and bevel tips; 0.6–0.8 mm solder; 63/37 "shorter plastic phase"; avoid unknown brands; flux, wick, brass cleaner (not kitchen scourers); fume extractor; HGLRC RC2/Sequre SI012 at $45 and 68 W.

[S7] FPV Tools and Materials for Building Drones and Fixed Wings — Oscar Liang — https://oscarliang.com/fpv-tools/
     Published/updated: 2024-06-20 (product links June 2024) / 2026-10-17 · Accessed: 2026-11-15 · Tier: B
     Supports: hex drivers 1.5/2.0/2.5/3.0 mm; nut drivers 4.0 mm (M2) and 5.5 mm (M3); prop tool (8 mm); multimeter; smoke stopper; "Some people can become sensitized to flux fumes"; desk fan; Kapton tape; zip ties; wire gauges; threadlocker; IPA ≥91%.

[S8] Review: HGLRC RC3 Soldering Iron — Oscar Liang — https://oscarliang.com/hglrc-rc3-soldering-iron/
     Published/updated: 2026-11-02 / 2026-11-04 · Accessed: 2026-11-15 · Tier: B
     Supports: 9–26 V or 3S–6S, 100–450 °C; peak 70–72 W on 25 V (RC2 74–75 W); "only drew up to 50W maximum through USB-C"; long T12 tip melted large pads faster; uses 350/400/450 °C; sleep 30 s to 200 °C and standby 120 s; tip stays hot.

[S9] Review: Miniware TS21 Soldering Iron — Oscar Liang — https://oscarliang.com/miniware-ts21-soldering-iron/
     Published/updated: 2025-09-06 · Accessed: 2026-11-15 · Tier: B
     Supports: 18–100 W USB-C PD, needs a ≥100 W bank; 450 °C in under 5 s; tiny tip "struggles with large solder joints", overheated an XT60 pad; "fantastic for micro drones (3-inch and smaller)".

[S10] Review: TS101 Soldering Iron — Oscar Liang — https://oscarliang.com/ts101-soldering-iron/
     Published/updated: 2022-11-29 / 2024-07-09 · Accessed: 2026-11-15 · Tier: B
     Supports: DC 9–24 V up to 65 W; USB-C PD 9–20 V, 45 W maximum; can run from a LiPo.

[S11] Review: TS80P Soldering Iron — Oscar Liang — https://oscarliang.com/ts80p-solder-iron/
     Published/updated: 2020-07-08 · Accessed: 2026-11-15 · Tier: B
     Supports: "Max Power: 30W"; supplied power supply has a Chinese plug.

[S12] DON'T BUY Low Quality Solder for Building FPV Drones — Oscar Liang — https://oscarliang.com/avoid-lead-free-solder/
     Published/updated: 2018-04-03 / 2021-04-24 · Accessed: 2026-11-15 · Tier: B
     Supports: unknown-brand solder needed 15+ s at 400 °C on an XT60/AIO pad versus a few seconds with brand-name solder; buy known brands.

[S13] Build a Smoke Stopper for Mini Quad and Drones — Oscar Liang — https://oscarliang.com/smoke-stopper/
     Published/updated: 2018-05-15 / 2021-04-14 · Accessed: 2026-11-15 · Tier: B
     Supports: current limit = bulb watts ÷ battery voltage (27 W at 12.6 V ≈ 2.1 A; 7 W ≈ 500 mA); use 3S; not "bulletproof", since a small continuous current can still damage misconnected parts; about 20 minutes to build.

[S14] Review: Vifly Short Saver V2 — Must Have For New Builds — Oscar Liang (with reader comments) — https://oscarliang.com/vifly-short-saver-2/
     Published/updated: 2021-02-18 / 2024-11-20 · Accessed: 2026-11-15 · Tier: B (comments C)
     Supports: cuts power above a set current; 2 A for 5-inch, 1 A for 3-inch or smaller; adjustable delay against inrush; on/off button; a large pack causes larger inrush; readers prefer a lab supply.

[S15] Tutorial: How to Use a Multimeter to Test Your FPV Drone — Oscar Liang — https://oscarliang.com/multimeter-fpv/
     Published/updated: 2026-09-25 · Accessed: 2026-11-15 · Tier: B
     Supports: a basic meter costs about $10; continuity across the battery leads before the first power-up; a brief beep from capacitors is normal, a continuous beep is a short; check bridges; verify 5 V/9 V BEC outputs; current-mode warnings.

[S16] Why Capacitors Are Important For FPV Drones — Oscar Liang — https://oscarliang.com/capacitors-mini-quad/
     Published/updated: 2026-02-18 / 2026-10-17 · Accessed: 2026-11-15 · Tier: B
     Supports: 5-inch 680–1,000 µF; rating 1.5–2× pack voltage, table 2S 8.4 V … 6S 25.2 V → 35/50 V; place at the ESC power pads; longer leg +, stripe −; reversed "might even explode"; whoops generally don't need one, above 3-inch recommended.

[S17] Everything You Need to Know About Electrical Wires and Connectors in FPV Drones — Oscar Liang — https://oscarliang.com/wires-connectors/
     Published/updated: 2026-09-01 · Accessed: 2026-11-15 · Tier: B
     Supports: silicone stranded wire only; 6S 5-inch: 14 AWG XT60 lead, 18–20 AWG motor wires, 28 AWG signals; indicative current ratings by gauge.

[S18] Best Antenna Position & Alignment for FPV Drone Transmitter and Receiver — Oscar Liang — https://oscarliang.com/antenna-positioning/
     Published/updated: 2026-10-13 / 2026-10-14 · Accessed: 2026-11-15 · Tier: B
     Supports: keep active antenna elements away from carbon fibre, battery, ESC/FC, high-current wires and the VTX; coax may run along the frame; mounting suggestions.

[S19] Building a 1S 3inch Toothpick Under 30 Minutes — Oscar Liang — https://oscarliang.com/1s-3inch-analog-build/
     Published/updated: 2026-09-27 / 2026-10-11 · Accessed: 2026-11-15 · Tier: B
     Supports: "it only took me 30 minutes to put together"; plug-and-play, no soldering.

[S20] 15 Things You Must Do After Building a Mini Quad — Oscar Liang — https://oscarliang.com/things-to-do-after-building-mini-quad/
     Published/updated: 2018-06-29 / 2024-10-29 · Accessed: 2026-11-15 · Tier: B
     Supports: no props on the bench; check motor screws; use a smoke stopper; check FC orientation; test motors one by one and don't run them fast without props; don't power a VTX without an antenna (can burn "within minutes if not seconds"); props on the right motors.

[S21] Quadcopter Tips and Tricks on Building, Maintenance and Flying — Oscar Liang — https://oscarliang.com/quadcopter-building-flying-tips-tricks/
     Published/updated: 2019-07-02 / 2024-10-29 · Accessed: 2026-11-15 · Tier: B
     Supports: "Test your FC by connecting it to the computer before soldering anything on it"; use a data USB cable; avoid wires over the FC; motor screws touching windings "probably the #1 cause of motor related issues"; cover electronics with tape when soldering.

[S22] How to Check If ESC Motor Pads are Short-Circuited — Oscar Liang — https://oscarliang.com/check-esc-motor-pads-short/
     Published/updated: 2024-06-09 / 2024-08-09 · Accessed: 2026-11-15 · Tier: B
     Supports: motor resistance "often less than 100 milliohms" fools a multimeter; spin the motor by hand, and damping indicates shorted pads.

[S23] SpeedyBee F405 V4 Stack review — Oscar Liang — https://oscarliang.com/speedybee-f405-v4/
     Published/updated: 2024-04-12 / 2026-08-03 · Accessed: 2026-11-15 · Tier: B
     Supports: input 3–6S; 6 UARTs; 5 V 3 A, 9 V 3 A, 3.3 V 500 mA, 4.5 V 1 A BEC outputs; 35 V 1,000 µF low-ESR capacitor included; DJI plug-and-play cables; $69.99.

[S24] Building Your First Mini Quad After Flying a RTF Drone — Oscar Liang — https://oscarliang.com/building-first-quadcopter-flying-drone/
     Published/updated: 2017-05-29 / 2024-05-01 · Accessed: 2026-11-15 · Tier: B
     Supports: "after you've built 1 or 2, things will get much easier"; needs basic electronics, soldering and wiring-diagram skills.

[S25] How to Build FPV Drones: A Collection of Build Logs and Tutorials — Oscar Liang — https://oscarliang.com/how-to-build-fpv-drones/
     Published/updated: 2026-09-06 / 2026-09-27 · Accessed: 2026-11-15 · Tier: B
     Supports: index of current build tutorials; a tiny whoop is "a great first project".

[S26] FPV Shopping List: Must-Have Tools — Joshua Bardwell (FPV Know-It-All) — https://www.fpvknowitall.com/ultimate-fpv-shopping-list-tools/
     Published/updated: 2019-10-28 / 2026-11-12 · Accessed: 2026-11-15 · Tier: B
     Supports: temperature control is the most important feature; Sequre SQ-D60B cheapest worth having; change log entries dated "Oct 20" (year not shown) add the Alientek T90B (~140 W USB-PD) and Sugon T21 (~$100) and remove the TS101 and Hakko FX-888D; tins 12 AWG at 325 °C; C245-C3.8 for XT60; fume extractor note; practice boards "Learn on these, not on your FC"; hex drivers; 8 mm and 5.5 mm nut drivers; forceps; VIFLY ShortSaver.

[S27] FPV Shopping List: Essential Materials and Supplies — Joshua Bardwell (FPV Know-It-All) — https://www.fpvknowitall.com/fpv-shopping-list-supplies/
     Published/updated: 2019-10-28 / 2026-11-12 · Accessed: 2026-11-15 · Tier: B
     Supports: 63/37 "hands-down superior"; rosin-core leaded; "Soldering temperatures are far, far too cold to vaporize lead"; wash hands after soldering; flux pen for rework (spiky peaks without flux); heat-shrink; wire gauges (30 AWG signals, 20 AWG motors on 5-inch, 24 AWG on sub-250, capacitor leads ≤30 mm in 18 AWG, 14 AWG battery leads).

[S28] I Built a BetaFPV Matrix P1 Whoop. How Much Slower Is Digital? — Joshua Bardwell (FPV Know-It-All) — https://www.fpvknowitall.com/betafpv-matrix-p1-whoop-build/
     Published/updated: 2026-10-05 / 2026-10-25 · Accessed: 2026-11-15 · Tier: B
     Supports: "I've only been recording for 23 minutes"; motor rotation not checked before mounting; screws redone; "first build. You're going to make some mistakes"; plugs have higher resistance than direct soldering.

[S29] Most FPV pilots need to watch this soldering tutorial — Joshua Bardwell (YouTube) — https://www.youtube.com/watch?v=GoPT69y98pY
     Published/updated: 2021-11-06 · Accessed: 2026-11-15 · Tier: B
     Supports: 50-minute tutorial with chapters on practice boards, iron choice, solder, flux, brass cleaning, tip styles, temperature, technique, wire preparation and good versus bad joints.

[S30] HOW TO USE A MULTIMETER to verify polarity and voltage — Joshua Bardwell (YouTube) — https://www.youtube.com/watch?v=Cgtsorabhsg
     Published/updated: 2017-04-25 · Accessed: 2026-11-15 · Tier: B
     Supports: title and date (13.6-minute tutorial linked from Bardwell's tools list); reviewed as a resource, not cited for facts.

[S31] The best soldering iron at INSANE price: Sugon T21 — Joshua Bardwell (YouTube) — https://www.youtube.com/watch?v=s_ukBrMZ3qA
     Published/updated: 2026-01-27 · Accessed: 2026-11-15 · Tier: B
     Supports: the JBC-style iron recommendation dates from January 2026.

[S32] After 200 Repairs, These Are the FPV Build Mistakes We See Every Week — Unmanned Tech (UK retailer and repair bench) — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-build-mistakes-common-errors-after-200-repairs
     Published/updated: 2026-05-09 · Accessed: 2026-11-15 · Tier: B (retailer; own tally)
     Supports: cold joints, reversed motor wires, wrong prop direction and loose straps cause "roughly 70%" of "won't fly" repairs, most fixable in under ten minutes; 320–350 °C chisel tip; splayed strands; flips "Ninety percent of the time" from props/motor direction; UART on wrong pads or TX/RX swapped; FC on bare carbon; pinched antennas; long motor screws; VTX without antenna "destroys VTX amplifiers in seconds"; missing low-ESR capacitor; five-minute inspection.

[S33] How to Solder FPV Drone Components (beginner guide) — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-solder-fpv-drone-components-beginner-guide
     Published/updated: 2026-04-20 · Accessed: 2026-11-15 · Tier: B
     Supports: 2–3 mm bevel tip rather than a needle tip; starting temperatures 350–390 / 380–420 / 400–450 °C by job; 0.8 mm tin-lead rosin core; "never substitute acid-core plumbing solder"; ventilation and hand-washing; wire-to-pad method; shape and wetting over shine; "Practise first on scrap hardware"; avoid routine trace scraping.

[S34] FPV Drone Wiring Guide: How to Connect All Components — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-wiring-guide-how-to-connect-all-components
     Published/updated: 2026-04-18 · Accessed: 2026-11-15 · Tier: B
     Supports: typical UART plan (UART1 receiver, UART2 VTX, UART3 GPS, UART4 LEDs/telemetry); swapping TX/RX does no damage; also contains imprecise statements (DShot "plus ground and 5V"; the "open circuit" test) noted in §7.

[S35] How to Build a 5-Inch FPV Freestyle Drone — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-build-5-inch-fpv-freestyle-drone-guide
     Published/updated: 2026-04-20 · Accessed: 2026-11-15 · Tier: B
     Supports: "The full build takes around two to three hours for a first-timer with basic soldering skills"; motor wire order fixed later; common errors (lifting pads with too much heat, TX/RX mix-up, wrong ESC protocol, not checking motor direction).

[S36] AIO vs Stack Flight Controllers: Pros and Cons — Unmanned Tech — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/aio-vs-stack-flight-controllers-pros-and-cons
     Published/updated: 2026-03-23 · Accessed: 2026-11-15 · Tier: B
     Supports: AIO means fewer solder joints and simpler wiring, best for micros and whoops; stacks better for 5-inch (heat, repair flexibility).

[S37] Shipping Policy — Unmanned Tech — https://www.unmannedtechshop.co.uk/policies/shipping-policy
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (store's own policy)
     Supports: "We Ship Worldwide"; standard airmail 5–10 days approx.; express couriers; loose LiPos only on certain road-based couriers, not by air or post.

[S38] Receiver Wiring — ExpressLRS — https://www.expresslrs.org/quick-start/receivers/wiring-up/
     Published/updated: Last-Modified 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: CRSF "two-lane, no-counterflow highway"; one device per UART; GND to ground, VCC to 5 V (or 4v5), TX→RX and RX→TX of the same UART; avoid manufacturer receiver UARTs with SBUS pull-downs (solid LED/bootloader); check shorts, don't shrink-wrap yet; LED codes; remove the SBUS/DJI HDL wire with DJI air units.

[S39] Hardware (Getting started) — Betaflight — https://betaflight.com/docs/wiki/getting-started/hardware
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: MCU and sensors 3.3 V; receivers, cameras, low-power VTXs 5 V; HD video 9/10/12 V regulators ("12V is recommended nowadays"); overloaded regulators can stop electronics working or destroy the regulator and connected parts; many LEDs can overload 5 V.

[S40] Setup Guide — Betaflight — https://betaflight.com/docs/wiki/getting-started/setup-guide
     Published/updated: current (refers to App 2026.6.1) · Accessed: 2026-11-15 · Tier: A
     Supports: MSP and Serial RX on one UART conflict; SmartAudio/Tramp setup; "Remove propellers before testing motors"; motor direction and remap; bench failsafe test without props; 30% throttle tilt tests; do not fly if a test fails.

[S41] DJI O4 Air Unit Series — Specs — DJI — https://www.dji.com/o4-air-unit/specs
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: O4 Air Unit Pro input 7.4–26.4 V; the other O4 units listed input 3.7–13.2 V; operating temperature −10 to 40 °C.

[S42] Matrix 1S Brushless Flight Controller (5IN1) — BetaFPV — https://betafpv.com/products/matrix-1s-brushless-flight-controller
     Published/updated: listing updated 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: integrated FC, VTX, OSD, ESC and receiver; motor connectors, "no welding required"; "Connect and install the image transmission antenna before powering on... or set transmission power to 0 to avoid burnout"; 5 V BEC max 3 A; UART2 VTX, UART3 receiver; JST1.25 motor connectors; BT2.0; 1S only; US$49.99.

[S43] The Impact of Capacitor Wire Length on Gyroscopes — SpeedyBee support — https://speedybee.zendesk.com/hc/en-us/articles/22722846255131-The-Impact-of-Capacitor-Wire-Length-on-Gyroscopes
     Published/updated: 2024-03-06 · Accessed: 2026-11-15 · Tier: A (manufacturer)
     Supports: "The shorter the capacitor wires and the closer they are to the ESC, the better the filtering effect", with gyro-noise comparison.

[S44] Shipping Policy — BetaFPV — https://betafpv.com/pages/shipping-policy
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (store's own policy)
     Supports: expedited 5–10 days via DHL/FedEx "temporarily suspended due to increased customs inspections"; standard 12–30 days; processing 1–2 business days; India on the battery-restricted list; India Aadhaar/PAN/KYC for clearance; India may impose extra customs fees; no delivery on national holidays and festivals.

[S45] Shipping Tips (Help Centre) — iFlight — https://shop.iflight.com/help-center-shipping.html
     Published/updated: latest entry 2026-10-28 · Accessed: 2026-11-15 · Tier: A (store's own policy)
     Supports: air post "normally... 25-35 working days"; express via DHL/FedEx/UPS for orders of $250+ or with BNF kits; "fewer FPV shipping channels and rising international freight costs"; customers pay customs taxes.

[S46] Shipping & Delivery — RadioMaster — https://www.radiomasterrc.com/pages/shipping-delivery
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (store's own policy)
     Supports: processing within 7 working days; standard 10–20 working days; expedited (DHL/FedEx/UPS/TNT) 7–10 working days; batteries only with a radio; battery shipping does not apply to India.

[S47] Courier Imports and Exports (Electronic Declaration and Processing) Regulations, 2010 — regulation 5 — CBIC Tax Information Portal — https://taxinformation.cbic.gov.in/content/html/tax_repository/customs/regulations/courier_imports_and_export_regulations_2010/active/regulation5_v1.00.html
     Published/updated: as amended (portal text) · Accessed: 2026-11-15 · Tier: A
     Supports: goods "not taken clearance after the expiry of a period of thirty days of its arrival, shall be detained" and sold or disposed of after notice.

[S48] FAQs on Imports through Postal Mode — Chennai Customs — https://chennaicustoms.gov.in/wp-content/uploads/2025/10/FAQs-on-Import-through-Postal-Mode.pdf
     Published/updated: 2025-10 (file Last-Modified 2026-08-27) · Accessed: 2026-11-15 · Tier: A
     Supports: KYC with any one of Aadhaar, passport, PAN or voter ID; duty collected by the postal authorities on delivery.

[S49] Solderer (Asthma: your trade) — UK Health and Safety Executive — https://www.hse.gov.uk/asthma/solderers.htm
     Published/updated: 2024-09-09 · Accessed: 2026-11-15 · Tier: A (foreign regulator)
     Supports: rosin-based solder flux fume "is a top cause of occupational asthma"; never overheat the iron; use fume extraction; keep your head out of the plume; bench-mounted boxes "of limited use unless fitted with a HEPA filter".

[S50] Solder fume and you (INDG248 rev2) — UK Health and Safety Executive — https://www.hse.gov.uk/pubns/indg248.pdf
     Published/updated: 2015-09 (file Last-Modified 2024-12-06) · Accessed: 2026-11-15 · Tier: A
     Supports: colophony-based flux "can cause asthma and dermatitis"; symptoms (coughing, wheezing, runny eyes or nose, tight chest); keep your face out of the fume; local exhaust ventilation.

[S51] Lead: When are you most at risk? — UK Health and Safety Executive — https://www.hse.gov.uk/lead/mostatrisk.htm
     Published/updated: 2024-11-01 · Accessed: 2026-11-15 · Tier: A
     Supports: soldering listed among processes creating lead dust, fume or vapour; swallowing lead by eating, drinking or smoking without washing; wash hands and face before eating.

[S52] Adafruit Guide to Excellent Soldering — Common Problems — Adafruit — https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems
     Published/updated: guide published 2012-09-06, edited 2024-05-01 (page 2012-08-30) · Accessed: 2026-11-15 · Tier: B
     Supports: disturbed, cold, overheated, insufficient-wetting, solder-starved, too-much-solder, bridge and lifted-pad faults with repair and prevention.

[S53] Adafruit Guide to Excellent Soldering — Tools; Preparation — Adafruit — https://learn.adafruit.com/adafruit-guide-excellent-soldering/tools ; https://learn.adafruit.com/adafruit-guide-excellent-soldering/preparation
     Published/updated: last edited 2024-05-01 · Accessed: 2026-11-15 · Tier: B
     Supports: 25 W minimum pencil iron for kits; stand; 60/40 rosin core easiest; lead-free "generally considered safer"; leaded solder "can release lead fumes when heated", amounts too low for immediate issues; ventilate if doing more than a few joints; 370 °C (60/40) and 400 °C (lead-free) settings.

[S54] Let's Fly! An Analysis of Flying FPV Drones Through an Online Survey — Tezza, Laesker, Caprio, Andujar (CEUR-WS Vol-2617) — https://ceur-ws.org/Vol-2617/paper6.pdf
     Published/updated: 2020 · Accessed: 2026-11-15 · Tier: A (peer-reviewed workshop paper)
     Supports: 93.40% of surveyed pilots built their own drone; 147 (28.54%) had no electronics background and all built at least one, 90 (61.22%) of them five or more.

[S55] Reserve Bank of India — FBIL reference rate — https://www.rbi.org.in/
     Published/updated: rate as at 1.00 pm, 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: INR/1 USD 94.1997 (Source: FBIL).

[S56] HGLRC RC2 Electric Soldering Iron (product page with shipping policy) — Robocraze — https://robocraze.com/products/hglrc-rc2-electric-soldering-iron
     Published/updated: live listing, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B (Indian retailer; price and availability)
     Supports: ₹7,325 "Incl. GST"; same-day shipping for orders before 3 pm; delivery 1–3 days in metros, 3–7 days elsewhere; free delivery above ₹999.

[S57] Robocraze catalogue pages — Robocraze — https://robocraze.com/collections/soldering-irons ; https://robocraze.com/collections/soldering ; https://robocraze.com/collections/soldering-stations ; https://robocraze.com/collections/flux-sponge ; https://robocraze.com/collections/multimeters ; https://robocraze.com/collections/hand-tools ; https://robocraze.com/collections/heat-shrinks ; https://robocraze.com/collections/wires-and-connectors ; product pages https://robocraze.com/products/noel-adjustable-90w-soldering-iron-with-temperature-control , https://robocraze.com/products/noel-solder-wire-60-40-50gm-pack , https://robocraze.com/products/951-soldering-flux-pen , https://robocraze.com/products/original-mastech-mas830l-digital-pocket-multimeter-with-probes
     Published/updated: live listings, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price and availability)
     Supports: Noel 90 W 230 V 200–500 °C ₹2,154; unregulated 25–35 W irons ₹89–434; Soldron temperature-controlled irons and stations ₹2,830–5,544 out of stock; 900M-T tips ₹115–166; Noel 60/40 22 SWG (≈0.7 mm) rosin core 50 g ₹358; 951 flux pen ₹164; wick ₹15–28; stands ₹49–64; helping hand ₹436; Mastech MS830L with continuity buzzer ₹840; L-key set ₹222; cutters/strippers ₹58–296; tweezers ₹34–242; heat-shrink 530 pcs ₹265; XT60 pair ₹29.

[S58] ThinkRobotics catalogue pages — ThinkRobotics — https://thinkrobotics.com/products/947-soldering-iron-kit ; https://thinkrobotics.com/collections/soldering-tools-online ; https://thinkrobotics.com/collections/multimeters-and-usb-testers-online
     Published/updated: live listings, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price and availability; GST not stated)
     Supports: Yihua 908D AC 220 V/50 Hz, 65 W, 90–480 °C, with stand and YH-08B cleaner, ₹2,149.99; YIHUA 948DQ fume extractor ₹1,999.99; 951 flux pen ₹229.99; tip cleaner ₹199.99–229.99; heat-resistant pad ₹189.99; solder wick ₹89.99; Aneng SZ818 Pro ₹649.99.

[S59] TujoRC product and category pages — TujoRC — https://tujorc.com/product/ts21-precision-soldering-iron/ ; https://tujorc.com/product/hglrc-rc2-soldering-iron/ ; https://tujorc.com/product/vifly-shortsaver-2-smart-smoke-stopper-xt60-xt30/ ; https://tujorc.com/product/flyfishrc-tool-kit-9pcs/ ; https://tujorc.com/product/flyfishrc-hex-screw-driver-titanium-wrench-tools-kit/ ; https://tujorc.com/product/heat-gun/ ; https://tujorc.com/product/ethix-prop-tool/ ; https://tujorc.com/product-category/tools/soldering-welding/
     Published/updated: live listings, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price and availability)
     Supports: prices "inc GST"; TS21 ₹1,999 in stock; HGLRC RC2 ₹6,499 "Only 1 left"; VIFLY ShortSaver 2 ₹1,399 in stock; FlyFishRC 9-piece kit ₹2,999 (contents listed); FlyFishRC hex set ₹1,999; heat gun ₹899; Ethix prop tool ₹1,499; AUSTOR 60/40 0.8 mm 20 g ₹299; TBS solder 0.8 mm 100 g ₹1,199; TBS Flux ₹799; NewBeeDrone Tool Kit V1.7 ₹6,999.

[S60] Shipping Policy — TujoRC — https://tujorc.com/shipping-policy/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: orders "typically ship within 1 business day"; same day before 3 pm IST where possible; carriers Delhivery, DTDC, FedEx, Bluedart, DHL, Speedpost; free surface shipping over ₹9,999.

[S61] RC Mumbai catalogue and policy pages — RC Mumbai — https://rcmumbai.com/collections/gear-hardware-hardware-accessories-tools ; https://rcmumbai.com/collections/gear-hardware-hardware-accessories-connectors ; https://rcmumbai.com/products/ts80p-smart-soldering-iron-main-with-b02-tip ; https://rcmumbai.com/policies/shipping-policy
     Published/updated: live listings, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price and availability)
     Supports: "Tax included"; TS80P ₹6,999 in stock; TS80 (EU plug) ₹8,199; TS100, Sequre SQ-D60B (₹2,591), SQ-001, 4-in-1 hex driver (₹1,419.48), socket set (₹555), TBS smoke stopper (₹681), Flywoo tool kit (₹7,228.97), prop tools and 300 W heat gun out of stock; Amass XT60 5 pairs ₹299; ships most orders the same day, processing up to 2–3 business days.

[S62] UNI-T UT33D+ Digital Palm Size Multimeter — Quartz Components — https://quartzcomponents.com/products/uni-t-ut33d-digital-palm-size-multi-meter
     Published/updated: live listing, snapshot 2026-11-15 · Accessed: 2026-11-15 · Tier: B (GST not stated)
     Supports: Rs. 834, 5 in stock; continuity test included.

[S63] Sequre SI012 Soldering Iron; ViFly Short Saver 2 — RaceDayQuads (US) — https://www.racedayquads.com/products/sequre-si012-soldering-iron-choose-version ; https://www.racedayquads.com/products/vifly-short-saver-2-smoke-stopper-xt30-xt60
     Published/updated: live listings, 2026-11-15 · Accessed: 2026-11-15 · Tier: B (US retailer; price only)
     Supports: Sequre SI012 US$40.99–41.99; ViFly Short Saver 2 US$17.49.

[S64] Soldering for novices — IntoFPV forum — https://intofpv.com/archive/index.php/thread-15783.html
     Published/updated: posts 2021-02-24 to 2021-02-26 · Accessed: 2026-11-15 · Tier: C (community; consulted for reference only)
     Supports: a novice's two months of failed joints and "hundreds of $$$" in replaced ESCs, FCs and receivers until learning to tin; members' rules of thumb (about 400 °C; small joints about a second; battery leads longer).

[S65] Smoke stopper effectiveness — IntoFPV forum — https://intofpv.com/archive/index.php/thread-15775.html
     Published/updated: posts 2021-02-23 to 2021-02-24 · Accessed: 2026-11-15 · Tier: C (community; consulted for reference only)
     Supports: a member ranks a current-limited bench supply, then a bulb, then solid-state stoppers, citing reports of slow no-name stoppers with the VIFLY as an exception; a 4S quad drew about 0.4 A at idle.

[S68] Betaflight Configurator releases — Betaflight (GitHub release list, read through tools/github.js) — https://github.com/betaflight/betaflight-configurator/releases
     Published/updated: 2026.6.2 released 2026-09-16 (Latest); 2026.6.1 released 2026-08-02 · Accessed: 2026-11-27 · Tier: A
     Supports: latest version of the Betaflight app as of 27 Nov 2026.

[S69] RBI reference rate archive — Metropolitan Stock Exchange of India (MSEI) — https://www.msei.in/markets/currency/historical-data/rbireferenceratearchives
     Published/updated: rates to 2026-11-26 · Accessed: 2026-11-27 · Tier: B (exchange copy of the RBI/FBIL reference rate)
     Supports: USD/INR 92.4799 on 26 Nov 2026; 92.4895 on 25 Nov; 93.3461 on 19 Nov.

[S66] How to Solder Electronics — CuriousInventor (YouTube) — https://www.youtube.com/watch?v=IpkkfK937mU
     Published/updated: 2015-05-25 · Accessed: 2026-11-15 · Tier: B (educational channel; recommended in [S29])
     Supports: 7-minute tutorial with magnified views of the joint (resource listing).

[S67] The Ultimate Soldering Practice Board that can improve your soldering skills — muteFPV (YouTube) — https://www.youtube.com/watch?v=czXJevPWIsA
     Published/updated: 2021-02-21 · Accessed: 2026-11-15 · Tier: C (YouTuber; product video)
     Supports: an FPV-specific practice board exists and is recommended in [S29] (resource listing).

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| 0 | — | Initial draft submitted for fact review | — | — |

## Fact-check log (v2, 27 Nov 2026)

Method: each claim was re-read against its cited page with a grep, and moving items against a 27 Nov 2026 page or list. Checked 22 claims.

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K27: uncleared courier goods detained, sold or disposed of after 30 days | confirmed | Added "after a notice" (reg. 5(5)); the 30 days are counted from arrival | [S47] |
| K26: courier and postal imports need KYC | corrected | Added the postal FAQ's detail: any one of Aadhaar, passport, PAN or voter ID, as long as it shows both identity and address | [S48] |
| K24: BetaFPV express 5–10 days, suspended; post 12–30 days | confirmed | None; the "temporarily suspended" notice is still live | [S44] |
| K24: iFlight express 5–8 days (orders ≥US$250 or BNF), air post 25–35 working days; 28 Oct 2026 change | confirmed | None | [S45] |
| K24: RadioMaster 7 working days' processing, express 7–10, standard 10–20 working days | confirmed | None | [S46] |
| K25: LiPos cannot be sent loose to India | confirmed | None; BetaFPV lists India under "Batteries Restricted", RadioMaster excludes India, Unmanned Tech allows loose LiPos only by road courier | [S44][S46][S37] |
| K17: DJI O4 voltage ranges (Pro 7.4–26.4 V; lighter units 3.7–13.2 V) | confirmed | None | [S41] |
| K29 and §3.3: HSE flux-fume quote, HEPA note, "never overheat" | confirmed | None; page last modified 29 Oct 2026 | [S49] |
| K9: HGLRC RC2 price in India | corrected | Robocraze now ₹7,402 (was ₹7,325); TujoRC still ₹6,499, one left; US price still US$41.99; ratio now 1.6–1.9 | [S56][S59][S63] |
| K10: VIFLY ShortSaver 2 price | confirmed | ₹1,399 in stock at TujoRC; US$17.49 at RDQ | [S59][S63] |
| K8: temperature-controlled mains iron prices | uncertain | Yihua 908D ₹2,149.99 confirmed at ThinkRobotics; the Noel 90 W ₹2,154 listing could not be found on Robocraze's iron pages on 27 Nov, so it is marked UNCERTAIN | [S58][S57] |
| K11: multimeter prices | corrected | UT33D+ ₹834 confirmed; Mastech MS830L now ₹886 (was ₹840) | [S62][S57] |
| K30: TS80P price | corrected | Now ₹6,499 and in stock at RC Mumbai (was ₹6,999); "about three times a 65 W mains iron" still holds | [S61] |
| K13: shop prices include GST | confirmed | Robocraze "Incl. GST", TujoRC "inc GST", RC Mumbai "Tax included" all still shown | [S56][S59][S61] |
| §4.3 exchange rate (₹94.20/US$) | outdated | The rate fell to ₹92.48 by 26 Nov; added a note with updated US-price conversions and ratios (about 1.67–1.91 for the RC2, 0.87 for the ShortSaver); 15 Nov figures kept as the snapshot | [S69] |
| K20: smoke-stopper settings (1 A for 3-inch, 2 A for 5-inch) | confirmed | Added Oscar Liang's condition that 1 A is enough only if the VTX is not too power hungry | [S14] |
| K14, K5, K6, K7: capacitor, iron specification and temperatures | confirmed | Re-read: 35 V 1,000 µF for 6S; at least 30 W (60 W or more preferred) and at least 400 °C; 450 °C for motor wires and XT60, 380 °C for signal wires; 1.5–2× voltage headroom. The soldering guide was not re-opened for 63/37 | [S1][S6][S16] |
| K21: "roughly 70%" of "won't fly" repairs from four errors | confirmed | None; the quote, the date (9 May 2026) and "fixable in under ten minutes" match | [S32] |
| K22: VTX without antenna | confirmed | BetaFPV: install the antenna first, or set power to 0 "to avoid burnout" | [S42] |
| K1: "two to three hours for a first-timer" | uncertain | The wording was not found on the page when re-read (its title and text differ now). It is kept, labelled UNCERTAIN; the 6–15 h planning figure is unchanged | [S35] |
| K23: Robocraze same-day shipping and 1–3 / 3–7 day delivery | uncertain | Same-day shipping before 3 pm confirmed; the delivery-time line is no longer on the page, so it is marked UNCERTAIN. The 1–7 day domestic planning range is kept as an estimate | [S56] |
| Latest Betaflight version | outdated | The text cited app 2026.6.1; the latest release on 27 Nov 2026 is 2026.6.2 (16 Sept 2026). Added | [S40][S68] |
