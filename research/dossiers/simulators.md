# Simulators on Indian hardware, plus a practice curriculum

- **Topic ID:** simulators
- **Part:** G. Learning to fly
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

An FPV simulator ("sim") is a computer or phone program that lets you fly a virtual drone, ideally
with the same hand-held radio you will later use on a real one. It is the cheapest place to crash,
which is why expert guides tell beginners to start there [S52][S56][S59].

As of 15 November 2026 the best-supported choices are Liftoff (₹899 on Steam India), Uncrashed
(₹690), TRYP FPV (₹770, still unfinished "Early Access"), VelociDrone (sold directly for £16.99,
about ₹2,060), the free FPV.SkyDive, and two newcomers: The Zone (₹650) and the free,
browser-based WebFPV [S11][S22][S24][S32][S27][S31][S38]. Steam's Indian prices already include
GST and are roughly half the US prices [S44][S11][S46].

Your computer matters more than reviews. Liftoff now needs a gaming graphics card on Windows and
does not support Intel "integrated" graphics (graphics built into the processor rather than a
separate card). VelociDrone, The Zone and WebFPV are designed to run without a separate card
[S11][S32][S31][S40]. On a phone, VelociDrone Mobile (₹799–₹850) and FPV.SkyDive (free) are the
realistic choices [S36][S37][S42].

Connect your radio with a USB cable and choose "Joystick" [S48][S52]. A game controller is fine
for a first taste, not for real training [S17][S52]. DJI stopped maintaining its FPV simulator,
DJI Virtual Flight, on 21 March 2024; its newer DJI Simulator app is for camera drones only
[S1][S3][S4].

Simulator hours do not convert one-to-one into real skill [S52]. Decide when you are ready with
pass criteria, not hours.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | DJI Virtual Flight is no longer maintained | DJI stopped maintenance on 21 Mar 2024; installed copies still work; supports DJI FPV and DJI Avata (first generation) only; last iOS version 1.4.3, dated 25 Mar 2024 | VERIFIED | [S1][S2] | 2026-11 |
| K2 | Scope of the new DJI Simulator app | Camera drones only (DJI Mini 5 Pro, Air 3S, Lito 1, Lito X1); needs a DJI RC-N2 or RC-N3 controller; on-screen sticks not supported | VERIFIED | [S3][S4] | 2026-11 |
| K3 | DJI Simulator platforms | App Store India: free, "Only for iPhone", iOS 13+, first released 23 Apr 2026, v1.4.1 (23 Jun 2026). DJI's own download centre also offers an Android APK v1.4.1 (Android 10+); it is not on Google Play | VERIFIED | [S3][S4] | 2026-11 |
| K4 | DJI FPV Remote Controller 3 works with PC simulators | DJI names Liftoff, Uncrashed, DRL and DCL, and says to practise Manual mode in simulators first | VERIFIED | [S5][S6] | 2026-03 (manual v1.2) |
| K5 | DJI Goggles 3, Goggles N3 and RC Motion 3 and simulators | None of them supports flight simulators | VERIFIED | [S7][S8][S9] | 2026-11 |
| K6 | Liftoff: FPV Drone Racing price and maintenance | ₹899 on Steam India (US $19.99); latest update 1.7.8 on 16 Nov 2026 (controller calibration and button-mapping fixes); Physics 6.0 with wind simulation since 10 Feb 2026 | VERIFIED | [S11][S13][S15][S69] | 2026-11-27 |
| K7 | Liftoff minimum PC | Windows: RTX 2060 / RX Vega 56 with 4 GB video memory, 8 GB RAM, 25 GB disk; Intel integrated graphics not supported. macOS: Apple M1 minimum, or an Intel Mac with a separate Nvidia/AMD card (4 GB); "only playable with a game or radio controller" (no keyboard) | VERIFIED | [S11] | 2026-11-15 |
| K8 | Liftoff's minimum graphics card has risen | In June 2023 the minimum was a GTX 960 / Radeon HD 7750 (2 GB) with 4 GB RAM | VERIFIED | [S12][S11] | 2023-06 vs 2026-11 |
| K9 | Liftoff: Micro Drones (tiny-whoop sim) | ₹730; left Early Access on 4 Aug 2025; Physics 6.0 on 1 Jun 2026; integrated Intel HD graphics not recommended | VERIFIED | [S19][S20] | 2026-11-15 |
| K10 | Uncrashed | ₹690; Physics 3.0 with tiny whoops, PID tuning and turtle mode on 21 Oct 2026; minimum GTX 770 (2 GB) | VERIFIED | [S22][S23] | 2026-11-15 |
| K11 | TRYP FPV | ₹770 (35% off, ₹500, on 27 Nov 2026 during Black Friday sales); still Early Access (since 30 Jun 2022); last major update 2 Jun 2026; minimum GTX 960 / RX 460 | VERIFIED | [S24][S25][S71] | 2026-11-27 |
| K12 | FPV.SkyDive | Free base game (Windows, Mac, Linux, Android); paid add-ons ₹300–₹530 each; complete bundle ₹1,710; patched 28 Oct 2026 | VERIFIED | [S27][S42] | 2026-11-15 |
| K13 | VelociDrone (desktop) | Not on Steam; £16.99 (about ₹2,060 at the ECB cross-rate of 26 Nov 2026; it was ₹2,118 on 13 Nov, so the rupee price drifts) plus £4–£8 add-on packs; minimum graphics Intel HD 530, 4 GB RAM, 37 GB installed (55 GB while installing) | VERIFIED | [S32][S46] | 2026-11-27 |
| K14 | VelociDrone Mobile price | ₹850 on Google Play India; ₹799 on the App Store India; both updated Oct 2026 | VERIFIED | [S36][S37] | 2026-11-15 |
| K15 | Radios and iPhones | iOS does not accept FPV radios over USB or Bluetooth unless Apple-approved (MFi); VelociDrone instead connects over ExpressLRS (3.4 or later) or Crossfire/Tracer Wi-Fi | VERIFIED | [S34][S37][S52] | 2026-11 |
| K16 | The Zone | ₹650; Early Access since 7 Mar 2025; minimum graphics AMD Vega 8 / Intel Iris Plus G7 (both integrated); 97% of 492 English Steam reviews positive | VERIFIED | [S31] | 2026-11-15 |
| K17 | WebFPV | Free browser simulator running Betaflight 4.5.1 compiled to WebAssembly; first flew 11 Aug 2026; Steam edition (Windows only) launches 27 Nov 2026 at ₹509 (US $9.99), so only the browser version is free; Steam minimum graphics Intel UHD 620 | VERIFIED | [S38][S39][S40][S70] | 2026-11-27 |
| K18 | DRL Simulator status | Still sold (₹349) but no developer announcement since 18 May 2023; servers reported shut since Jan 2026 | PROBABLE | [S29][S52][S30] | 2026-11-15 |
| K19 | GST in Steam India prices | 18% GST, included in the displayed price | VERIFIED | [S44] | 2026-11 |
| K20 | Steam India price versus US price | Liftoff, Uncrashed, TRYP and Micro Drones cost 48–49% of their US price at ₹94.24 per US$ | VERIFIED (derived) | [S11][S19][S22][S24][S46] | 2026-11-15 |
| K21 | Steam refund rule | Refund on request within 14 days of purchase if played for under 2 hours | VERIFIED | [S43] | 2026-11 |
| K22 | Next Steam sales | Black Friday discounts hub 26–30 Nov 2026 (Steam runs no festival of its own, only a hub page for developers' discounts); Winter Sale 17 Dec 2026 – 4 Jan 2027 | VERIFIED | [S45] | 2026-11 |
| K23 | EdgeTX radios as USB joysticks | USB Mode choices: Ask, Joystick, Storage, Serial. Classic joystick maps CH1–CH8 to axes (11-bit) and CH9–CH32 to buttons; turn RF modules off; mixer then runs at 1,000 Hz | VERIFIED | [S47][S48][S50] | 2026-11 (v2.12 docs) |
| K24 | ExpressLRS Bluetooth joystick | ESP32-based ExpressLRS transmitter modules offer a "BLE Joystick" mode for simulators | VERIFIED | [S51] | 2026-11 |
| K25 | Gamepads versus radios | Gamepad sticks have limited sensitivity and spring back to centre; Oscar Liang advises against gamepads; DJI requires a throttle that does not re-centre for Manual mode | VERIFIED | [S17][S52][S5] | 2026-11 |
| K26 | Beginner camera angle | 10–15° to start (also suits tiny whoops); 20–35° for general freestyle | PROBABLE | [S54] | 2026-10 |
| K27 | One expert's minimum sim time before a first real FPV flight | "10+ hours" (Oscar Liang, 2023) | PROBABLE | [S56] | 2023-05 |
| K28 | Frame-rate target | At least the screen's refresh rate; Liftoff warns below 30 fps; 30, 60 and 120 fps mean 33, 16.7 and 8.3 ms per frame (1000 ÷ fps) | VERIFIED | [S52][S17] | 2026-11 |
| K29 | Sim-to-real transfer | Not one-to-one; no published conversion ratio for human FPV pilots found; sims leave out wind, real latency, video glitches and nerves | UNCERTAIN (ratio) | [S52][S57][S62] | 2026-11 |
| K30 | Devices used in India (web traffic share) | Android 94.8% of mobile traffic; Windows 81.4% of desktop traffic; macOS about 5.9% | PROBABLE | [S60][S61] | 2026-10 |

## 3. Detailed findings

### 3.1 Which simulators are maintained in 2026, and what do they cost in ₹?

**Method.** "Maintained" here means the developer published an update or announcement in the 12
months before 15 November 2026, checked on each game's Steam news feed or the developer's own news
page. Prices are from Steam's India store on 15 November 2026 and include 18% GST [S44]. Table 4.1
has the full list.

**Actively maintained and well established.**
- **Liftoff: FPV Drone Racing** (LuGus Studios, in development since 2015 [S16]): ₹899; the
  "Ultimate Collection" with add-ons is ₹2,129 [S11]. Physics 6.0 (10 Feb 2026) added dynamic wind,
  realistic motor-power limits and a lens-distortion effect [S13]; update 1.7.8 shipped on 16 Nov
  2026 [S69] (1.7.7 was 28 Oct [S15]); a refreshed "Liftoff 2.0" interface and track builder is in public testing, with full
  release planned before the end of 2026 [S16]. Oscar Liang calls it the best simulator for
  beginners because of its tutorials and content [S52].
- **Liftoff: Micro Drones**: a separate game for tiny whoops; ₹730; left Early Access on 4 Aug 2025
  [S19]; received Physics 6.0 on 1 Jun 2026 [S20].
- **Uncrashed** (Luminite): ₹690 [S22]. Its "Physics 3.0" update (21 Oct 2026) added a new flight
  model, BETAFPV tiny whoops and an Office map, PID tuning, turtle mode and simulated analog and
  digital video signals [S23].
- **TRYP FPV** (Undead Battery): ₹770; still in Early Access, Steam's label for an unfinished game,
  since 30 Jun 2022 [S24]. A Dec 2025 update reworked physics and visuals [S26]; a Jun 2026 update
  added battery voltage sag, prop-wash and "prop grip" models, Betaflight-style switch set-up and
  lens presets that imitate a DJI O4 camera or a wide analog lens [S25].
- **FPV.SkyDive** (Orqa): free to play; paid add-ons cost ₹300–₹530 each and the complete bundle
  ₹1,710 [S27]. It was patched on 28 Oct 2026 [S27] and gained mouse and keyboard control schemes in
  May 2026 [S28]. Oscar Liang rates its physics "mediocre" and notes much content is paywalled [S52].
- **VelociDrone**: sold only on velocidrone.com for £16.99, with add-on packs at £4–£8 [S32].
  Desktop patches appeared in Nov 2025, Jan 2026 and Apr 2026, and a new launcher for Apple-Silicon
  Macs in Sep 2026 [S33]. Oscar Liang rates it best for racing, with "relatively low PC
  requirements" [S52].
- **The Zone** (a one-person project): ₹650, Early Access since 7 Mar 2025, 97% of 492 English
  reviews positive; it added a 75 mm whoop on 18 Oct 2026 and a replay mode on 8 Nov 2026 [S31].
- **EreaDrone**: ₹850 (Windows), racing and e-sports focused, updated in Oct 2026 [S41].

**Genuine 2025–2026 newcomers (too new to judge; details in Table 4.1).** WebFPV (free, in the
browser; Steam edition, Windows only, ₹509, launching 27 Nov 2026) [S38][S39][S40]; XFlight (version 1.0 on 12 May 2026, with
a 36-lesson course), FPV Labs and SPLIT FPV (both Early Access with "Mixed" reviews), Mountain Surfer
Drone Racing Game (simulates mountain winds) and SITL Forge (Early Access; a ₹900 add-on runs real
Betaflight firmware for tuning, so it is a laboratory, not a trainer) [S41]; and DJI Simulator
(camera drones; see 3.6) [S3]. TrueFlight and Sky Safari are listed as coming soon [S41]. A Steam
search for "FPV" also returns war-themed drone games; they are not hobby trainers and are excluded
here [S68].

**Stale or dead.**
- **DRL Simulator**: still on sale at ₹349, but its last developer announcement was DRL SIM 4.1 on
  18 May 2023 [S29]. On 17 Jan 2026 Oscar Liang warned readers not to buy it because the servers had
  shut down and offline play did not work either [S52]; Steam reviews from Sep–Nov 2026 repeat that
  the servers are gone [S30]. **Do not buy.**
- **DCL – The Game**: ₹1,159; last update 13 Jan 2025 [S41]; Oscar Liang calls its physics
  unrealistic [S52].
- **No update for over a year:** FPV Logic (last 10 Jun 2025), CurryKitten (Apr 2022), FPV Freerider
  and Freerider Recharged (Steam, Apr 2021) and AI Drone Simulator (Oct 2023); FlowState, in Early
  Access since Feb 2020, has posted no Steam announcements [S41].
- **Tiny Whoop GO** has not been free since about 2025, according to Oscar Liang [S52]; its website
  did not load on 15 Nov 2026, so its status is unverified.
- **DJI Virtual Flight**: unmaintained since 21 Mar 2024 [S1].

**What the ₹ prices mean.** Steam uses regional pricing. At the ECB reference rates of 13 Nov 2026
(₹94.24 per US$) [S46], Liftoff's US price of $19.99 equals ₹1,884, so ₹899 is 48% of it; Uncrashed
(49%), TRYP (48%) and Micro Drones (48%) follow the same pattern [S11][S19][S22][S24]. VelociDrone,
priced in pounds, gets no such discount: £16.99 × ₹121.14 per £ (26 Nov rate) ≈ ₹2,060, before any
foreign-currency charge from your card [S32][S46]. Steam refunds a purchase made within 14 days and
played for less than two hours [S43]; that is how to test a paid sim on your own laptop. Steam's
Black Friday discounts run 26–30 Nov 2026 and its Winter Sale 17 Dec 2026 – 4 Jan 2027 [S45].

### 3.2 Which run on laptops without a discrete GPU, or on phones?

A "discrete GPU" is a separate graphics card; laptops without one use the processor's integrated
graphics. Developers state their minimums plainly, and they split the field into three groups (Table
4.2).

- **Designed for integrated graphics.** VelociDrone lists an Intel HD 530 and 4 GB RAM as its
  minimum, though its Freestyle add-on needs at least a budget discrete card [S32]. The Zone lists
  AMD Vega 8 or Intel Iris Plus G7 [S31]. WebFPV runs in Chrome, Edge, Firefox or Safari with WebGL
  and hardware acceleration on, and its Steam edition (launching 27 Nov 2026) lists Intel UHD 620 and 4 GB RAM [S38][S40][S70].
  CurryKitten is "designed to run on low-end systems" but has not been updated since 2022 [S41].
- **Possible at low settings.** FPV.SkyDive lists a GTX 650 but says its graphics settings can be
  lowered for weaker devices [S27]. Asked about a non-gaming PC, Oscar Liang suggested VelociDrone
  first, then FPV.SkyDive, including on an Android phone [S52].
- **Not for integrated graphics.** Liftoff states "Intel integrated graphics not supported" and now
  lists an RTX 2060-class card [S11]; in June 2023 it listed only a GTX 960 [S12]. Liftoff: Micro
  Drones and FPV Freerider say integrated Intel graphics are "not recommended" [S19][S41]. Uncrashed,
  TRYP and the other sims in Table 4.2 list discrete cards, up to an RTX 3070 for Mountain Surfer
  [S22][S24][S41]; Oscar Liang warns that TRYP and Uncrashed need a powerful PC [S52].
- **Apple-Silicon Macs are the exception.** Liftoff, Uncrashed, TRYP, FPV Logic, XFlight and The Zone
  name an M1 chip in their Mac requirements, and VelociDrone ships an M-series launcher
  [S11][S22][S24][S31][S33][S41]. Micro Drones, FPV.SkyDive and CurryKitten support macOS without
  naming a chip [S19][S27][S41]. Oscar Liang practises on an M1 Pro MacBook and calls VelociDrone the
  safest choice on a Mac [S52].

**Frame rate decides whether a sim is usable.** Oscar Liang advises a frame rate at or above the
screen's refresh rate, and found that Liftoff felt "floaty and unresponsive" until he lowered
settings on a slow PC [S52]. Liftoff shows a red triangle when it runs below 30 frames per second
[S17]. Each frame lasts 1000 ÷ fps milliseconds: 33 ms at 30 fps, 16.7 ms at 60 fps and 8.3 ms at
120 fps. A practical order for a modest laptop: try WebFPV in the browser and the free FPV.SkyDive,
then buy one paid sim and keep the two-hour refund window in mind [S43].

**Phones.** VelociDrone Mobile costs ₹850 on Android and ₹799 on iPhone and iPad, with 5-inch, micro,
mega and toothpick classes on simple low-polygon maps [S34][S35][S36][S37]; Oscar Liang names it the best
smartphone sim [S52]. Its manual advises setting the target frame rate to the screen's refresh rate
(120 fps on a 120 Hz screen "feels much better") and lowering frame rate or physics rate if the
phone overheats [S35]. Other Android options: FPV.SkyDive (free, 5 lakh+ downloads), FPV Freerider
(₹260) and Recharged (₹520, "requires a powerful device") and FeelFPV (free with ads) [S42]. WebFPV
also works in an Android browser with a compatible controller [S52].

**Connecting a radio to a phone.** On Android, a radio plugged in through a USB OTG adapter usually
appears as a controller; Bluetooth also works, including ExpressLRS BLE [S35]. On an iPhone, iOS does
not accept FPV radios over USB or Bluetooth because they are not Apple-approved; VelociDrone works
around this with ExpressLRS (3.4 or later) or Crossfire/Tracer Wi-Fi [S34][S37], which Oscar Liang
warns may add latency [S52]. Touch-screen sticks do not build real-world skill [S52][S42].

### 3.3 How is a radio connected and calibrated? Is a gamepad acceptable? Do DJI controllers work?

**The normal method: a USB cable.** On an EdgeTX radio the "USB Mode" setting offers Ask, Joystick,
Storage or Serial when a cable is plugged in [S48]. In Joystick mode the radio appears to the
computer as a game controller: in the default "Classic" layout, channels 1–8 become axes and channels
9–32 become buttons [S47], each axis with 11-bit resolution [S50]. EdgeTX advises turning both
internal and external RF modules off; the mixer then runs at 1,000 Hz [S47]. Oscar Liang's steps:
power the radio on, plug into the *data* USB port, choose USB Joystick, open the sim's controller
settings, follow its calibration prompts, and confirm each stick moves the right axis [S52]. He
recommends a dedicated sim model on the radio, made by duplicating your drone's model (which keeps
the same switches), with RF turned off to save battery; a USB connection also charges the radio as
you fly [S52].

**Calibration problems seen in 2026.** Liftoff update 1.7.2 told players their old calibration
"will likely not work anymore" and to re-calibrate [S14]; update 1.7.7 fixed calibration bugs [S15].
After changing EdgeTX joystick settings, unplug and reconnect the cable; EdgeTX advises trying Classic
mode first [S49]. If a Mac does not detect the radio, Oscar Liang found that a USB-C-to-USB-C cable
failed where a USB-A-to-USB-C cable worked [S52].

**Wireless and legacy options.** ESP32-based ExpressLRS transmitter modules have a "BLE Joystick"
mode for connecting to a computer by Bluetooth [S51]. A flight controller with a receiver can act as
a USB game controller (Betaflight's `usb_hid_cdc` setting), which lets almost any radio fly a sim;
older radios can use trainer-port dongles [S53]. Oscar Liang notes that wireless links may add
latency [S52].

**Is a gamepad acceptable for the first weeks?** Sources disagree, so this is a judgement:
- Against: Liftoff says gamepads give "a slight handicap" because of "limited sensitivity and sticks
  that snap back to the center", which makes throttle control harder [S17]. Oscar Liang does not
  recommend gamepads or keyboards because the skills "rarely translate" to a real radio [S52]. DJI
  tells pilots to tighten the throttle stick so it stops re-centring before using Manual mode [S5]:
  manual flying depends on a throttle that stays where you leave it, which a gamepad cannot do.
- For: developers increasingly welcome newcomers without radios. FPV.SkyDive added mouse and keyboard
  flying in May 2026 [S28]; WebFPV says "the keyboard works for learning" [S40]; Liftoff's console
  edition offers assist modes that, its developer says, make a game controller "considerably more
  viable" [S17].
- **Dossier verdict:** a gamepad is fine for the first few sessions, to learn the sim and find out
  whether you enjoy FPV. Switch to a radio before acro training and before any readiness test in 3.7.
  Choosing the radio belongs to radio-control-link-and-transmitters.

**Do DJI controllers work with PC simulators?**
- *DJI FPV Remote Controller 3*: yes. DJI's March 2026 manual says it supports Liftoff, Uncrashed,
  DRL and DCL [S5]. Oscar Liang reports the RC2 and RC3 as plug-and-play with mainstream sims [S52],
  and a 2026 sim lists both as supported controllers [S41].
- *Original DJI FPV controller*: Liftoff confirms it works, but only if it is paired and registered
  to a DJI FPV aircraft; otherwise it sends no input [S17]. Whether the RC2 or RC3 has the same
  requirement is unverified.
- *DJI RC Motion 3*: no simulator support [S9].
- *DJI Goggles 3 and Goggles N3*: cannot be used with flight simulators, so they cannot serve as a
  sim display [S7][S8].
- *DJI RC-N2 and RC-N3 (camera-drone controllers)*: only with the DJI Simulator app [S3][S4].
- Phone apps differ: FPV Freerider lists DJI FPV radios as working, while FeelFPV says DJI
  controllers lack a gamepad function [S42].

### 3.4 Which settings make practice transfer?

The aim is to make the virtual quad behave, and look, like the one you will fly. Rate values belong
to rates-stick-modes-angle-vs-acro; this section covers what to match.

- **Camera angle.** Start at 10–15°, which keeps speeds manageable and suits tiny whoops. Raise it
  a few degrees at a time (Oscar Liang: "even a 5° increase can dramatically change how fast
  everything feels"); 20–35° is typical for general freestyle [S54]. A higher angle makes the quad
  fly faster to keep the horizon in view [S54]. Sims expose this setting, for example Liftoff: Micro
  Drones' drone editor [S20], The Zone's arrow keys [S31] and Uncrashed's on-screen display [S23].
- **Field of view and lens.** Match your planned camera: TRYP offers neutral, "WIDE" (DJI O4-like)
  and "STRONG" (wide analog) lens presets plus a one-click goggles view [S25]; The Zone has field-of-
  view and fisheye keys [S31]; Liftoff has optional lens distortion [S13].
- **Rates and stick feel.** Most sims use Betaflight-style rates, so you can copy your real quad's
  values [S55]. Oscar Liang calls rates "one important setting to customize early" [S52]. Keep the
  radio's sim model plain: in Classic mode the radio's channel outputs go straight to the sim's axes
  [S47], so expo or reduced weights left on the radio would distort what the sim receives. Uncrashed
  now matches Betaflight's throttle-mid, throttle-expo and hover-point behaviour [S23].
- **Quad class, weight and power.** Pick the class you will fly (a 65–75 mm whoop, a 3–3.5-inch
  quad or a 5-inch) rather than tuning physics numbers: beginners should keep defaults or copy proven
  settings [S52]. Sims differ: Oscar Liang finds Micro Drones' whoops heavier than real ones and TRYP's
  quads slightly heavy [S52]. Liftoff's Physics 6.0 now limits unrealistic motor-and-battery
  combinations [S13]; The Zone lets you change weight and power [S31].
- **Switches.** Put arm, flight mode and turtle mode on the same switches as on your real quad. TRYP
  copies Betaflight's switch set-up [S25]; Uncrashed added turtle mode [S23].
- **Realism toggles.** Liftoff simulates propeller damage, which can be disabled [S52]; use its "god
  mode" (props cannot be damaged) in the first weeks only [S17]. Later, add wind (Liftoff: five
  presets, single-player free flight only) [S13], battery sag (TRYP) [S25] and simulated analog or
  digital video effects (Uncrashed, The Zone, TRYP) [S23][S31][S26].
- **Graphics and posture.** Use low graphics settings for the highest frame rate. Stand if you will
  stand in the field, and use a neck strap if you will use one [S52].
- **Goggles.** Optional. Goggles with an HDMI input can act as a monitor, but Oscar Liang finds a
  normal monitor easier on the eyes [S52]. DJI Goggles 3 and N3 cannot be used [S7][S8].

### 3.5 Which simulators best mimic whoops, 5-inch and cinematic flying?

- **Tiny whoops (paths P1, P2).** Liftoff: Micro Drones is Oscar Liang's best whoop sim, though its
  whoops carry slightly more momentum than real ones [S52][S19]. Other options: Uncrashed's BETAFPV
  whoops and Office map (Oct 2026) [S23]; The Zone's 75 mm whoop [S31]; VelociDrone's Micro pack (£4),
  with a throttle profile added in Nov 2025 to help height control [S32][S33]; FPV.SkyDive's Micro
  Drone Edition (₹480) [S27]; WebFPV's 65 mm whoop on indoor tracks [S38].
- **5-inch.** VelociDrone (racing; its developer says MultiGP uses it) [S52][S63], Liftoff
  (all-round) [S52], The Zone (5-inch freestyle; developer claims its physics match real logs "within
  a few percentage points", which is unverified) [S31], and Uncrashed and TRYP for freestyle [S52].
- **Cinematic (P3, the scenic dream).** TRYP is Oscar Liang's best cinematic sim: real-world spots and
  moving objects to follow [S52][S26]. Uncrashed has car chases and simulated video signal [S52][S23].
  The Zone's camera system sets shutter speed and ND filters for motion blur and can export replays
  [S31]. Mountain Surfer simulates mountain updrafts and downdrafts but needs an RTX 3070-class PC
  [S41].
- **DJI-style.** Liftoff's free "DJI FPV" add-on gives a DJI FPV drone with Manual mode and a Normal
  mode "without assist features"; it is "not a full simulation" of DJI's system [S21].

### 3.6 Practising for the DJI route now that DJI Virtual Flight is unmaintained

**What changed.** DJI's download centre states that DJI Virtual Flight "will stop maintenance on
March 21st, 2024", that installed copies still work, and that pilots can choose third-party
simulators; it supported only the DJI FPV and the first DJI Avata [S1]. The Indian App Store still
lists it free; its last version, 1.4.3, is dated 25 Mar 2024 [S2].

**The newer DJI Simulator is not an FPV trainer.** It is a free app for camera drones (Mini 5 Pro,
Air 3S, Lito 1, Lito X1) that needs a physical RC-N2 or RC-N3; on-screen sticks are "not yet
supported" [S3][S4]. On the App Store it is "Only for iPhone", first released 23 Apr 2026, v1.4.1 on
23 Jun 2026 [S4]. **Correction to a common claim:** DJI's own download centre also offers an
Android APK v1.4.1 (Android 10 or later), though not on Google Play [S3]. "iPhone-only" is true of
the App Store listing, not of DJI's distribution. The DJI Store app also advertises a "Virtual
Flight" practice feature whose scope this dossier did not verify [S10].

**What a goggle-drone learner (path P4) can do.**
1. **Own an FPV Remote Controller 3?** Use it with a PC sim. DJI names Liftoff, Uncrashed, DRL and DCL
   [S5][S6], but DRL's servers are reported down and DCL is stale (3.1), so use Liftoff or Uncrashed.
   Liftoff's free DJI FPV add-on adds a DJI-like drone [S21].
2. **Only a motion controller (RC Motion 3)?** It does not work with any simulator [S9]. A gamepad
   or radio in a self-level mode can still teach orientation (3.3).
3. **Planning Manual mode?** DJI says to practise in simulators first and to tighten the throttle
   stick so it no longer re-centres [S5]. Manual mode is acro flying, so the full curriculum in 3.7
   applies. Liftoff's DJI "Normal mode" has no assists [S21], whereas DJI's real Normal mode adds
   positioning aids (visual positioning on the Avata 2) [S6], so the sim version is harder than its
   name suggests.
4. Model details, including whether DJI Neo 2 has Manual mode, belong to goggle-drones-and-dji-route.

### 3.7 What does a week-by-week plan look like, and what signs show readiness?

**Design.** The plan runs on criteria, not hours: a learner moves on when a week's pass criteria are
met, and repeats the week otherwise. The drills adapt Oscar Liang's exercise ladder, which he says
can all be done in a sim [S55], plus his list of what to practise in sims [S52]. **No authoritative
pass standard exists; the thresholds below are this dossier's proposal** and should be refined by
teachers and reviewers. Assumed load: 5 sessions × 25 minutes per week, so 8 weeks = 1,000 minutes
≈ 16.7 hours, comfortably above Oscar Liang's "10+ hours" minimum [S56]. Timelines belong to
learning-curve-timeline; real-world drills belong to skill-ladder-and-practice-plan.

| Week | Focus | Set-up | Drills | Pass criteria (proposal) |
|---|---|---|---|---|
| 0 (two sessions) | Set-up | Pick the sim for your device (Tables 4.2–4.5); radio in USB Joystick mode, a dedicated sim model with RF off [S47][S52]; calibrate; arm and reset on switches; camera 10–15° [S54]; low graphics | Move every stick to its ends; check directions | All four axes reach full travel and re-centre; arming works from a switch; frame rate steady at or above the screen's refresh rate, never below 30 fps [S17][S52] |
| 1 | Hands and throttle | Self-level ("angle") mode allowed; open map; god mode on [S17] | Take off to 1–2 m, hover, land; fly to a marker and back [S55] | Hover 30 s inside a 2 m box; five soft landings in a row; disarm before every reset, every time [S52] |
| 2 | First acro | Acro ("rate") mode at default or beginner rates (rates topic); open map [S57] | Climb to 5–10 m; straight lines; gentle turns; 20 m out-and-back with landing [S55] | Five out-and-back runs in a row without a crash; height steady on the straights |
| 3 | Circuits | Acro; open map | 50 × 50 m square both ways [S55]; big circles | Three squares each way at steady height; five minutes of continuous flight without a reset |
| 4 | Orbits and figure-8 | Acro; map with trees or poles | Orbit a tree keeping it centred; figure-8 round two trees [S55] | Two full orbits each way with the object centred; five figure-8s in a row |
| 5 | Precision | Acro; god mode off; an easy track | Sharp 180° turns; gaps and wide gates [S55] | Ten gate passes in a row; three clean laps of an easy track |
| 6 | Your path | Class-matched quad (below) | Path drills (below) | Path pass (below) |
| 7 | When things go wrong | Wind on [S13]; battery sag [S25]; simulated video effects [S23][S31] | Recover from a tumble at 10 m or higher; repeat Week 4 in moderate wind; turtle mode after a crash [S23] | Five out of five recoveries to level flight; Week 4 pass repeated in wind |
| 8 | Readiness test | Real rates, switch layout and camera angle; a map like your first real site; god mode off | Three consecutive 3-minute flights | See readiness criteria below |

**Week 6 by canonical path.**
- **P1 and P2 (whoop indoors first):** Liftoff: Micro Drones, or a whoop in Uncrashed, The Zone,
  VelociDrone or WebFPV, on an indoor map. Pass: a loop through two doorways, landing on a marked spot,
  three times in a row.
- **P3 (sub-250 g cinematic quad outdoors):** a light 3–3.5-inch quad on an outdoor map; slow orbits
  at constant speed, a "reveal" (rising over a wall or tree line) and following a moving car
  (Uncrashed or TRYP chases [S52]). Pass: 60 seconds of continuous flight with no jerky corrections,
  judged on replay (The Zone records the last 10 minutes [S31]). Then raise the camera 5° [S54] and
  repeat.
- **P4 (DJI goggle drone):** with an FPV Remote Controller 3, fly Liftoff's DJI FPV drone [S21], then
  repeat Weeks 2–5 in Manual mode with the throttle tightened as DJI instructs [S5]. With only a
  motion controller there is no simulator [S9].
- **P5 (build later):** as P1/P2 now; add a 5-inch quad (VelociDrone, Liftoff or The Zone) in a second
  pass through Weeks 5–8 before the build is finished.

**Readiness criteria for the first real flight (all must hold).**
1. **The test:** three consecutive 3-minute sim flights, each with take-off, an out-and-back, one
   orbit each way, a figure-8 and a controlled landing, with zero crashes and zero resets. Three
   minutes is a deliberately modest target; real flight times are in batteries-energy-flight-time.
2. **Same set-up as the real quad:** same radio, switch positions, flight mode, rates, camera angle
   and size class.
3. **Reflexes:** you disarm at once when you crash or lose control [S52][S57], and arm and disarm
   without looking at the radio.
4. **Recovery:** after a tumble or disorientation you can level out, climb and slow down.
5. **Comfort:** hovering and turns no longer need conscious thought about which stick does what. UAV
   Coach puts the goal as muscle memory that makes first flights "feel familiar instead of
   overwhelming" [S59].

**Signs you are not ready yet:** frequent resets, hard landings, losing orientation after turns,
or needing god mode. Even after passing, expect the first real flights to feel harder and to
crash; Oscar Liang's advice is not to judge acro by the first few packs [S57]. The sim stays useful
afterwards, in the monsoon, in winter and on bad-air days [S52].

### 3.8 Do simulator hours transfer one-to-one?

No, and no source gives a conversion ratio.
- **What sims leave out.** Oscar Liang lists physics, wind, latency and video glitches, which make
  real flying less predictable, plus nerves about damage or onlookers, which "simulators can never
  really prepare you for" [S52].
- **Sims disagree with each other.** Liftoff can feel "floaty", Micro Drones' whoops heavy and TRYP's
  quads slightly heavy [S52]. Developers keep revising their physics (Liftoff 5.0 to 6.0; Uncrashed
  3.0; TRYP's rework), so no single sim is ground truth [S13][S23][S25].
- **Expert guidance is qualitative.** Practise acro in a sim until comfortable, then expect crashes
  on a real drone [S57]; spend at least 10 hours in a sim first [S56].
- **An analogy from robotics, not humans.** A 2023 Nature paper on an AI drone-racing pilot reports
  that a control policy trained purely in simulation "yields poor performance on physical hardware"
  until real-world data corrects the simulator [S62]. Human learning is different, but the "reality
  gap" idea explains why sim skill needs real-world calibration.
- **Developers' realism claims are marketing.** Examples: "the most accurate FPV physics on the
  market" (Liftoff) [S13], "best physics of any FPV simulator" (VelociDrone) [S63], "the same feeling
  as a real flight" (Uncrashed) [S22]. No independent test was found.

**Practical reading (this dossier's synthesis).** Sim hours transfer well for stick coordination,
orientation, line choice and habits such as disarming on a crash. They transfer partly for throttle
feel, depending on matched rates and quad class. They transfer poorly for wind, prop wash, battery
sag, real video break-up, judging distance by eye, crash consequences and nerves. Legal and
pre-flight habits do not transfer at all.

## 4. Data tables

### 4.1 Desktop simulators: status and ₹ price (Steam India unless noted; 15 Nov 2026)

| Simulator (developer) | Platforms | ₹ price | US price | Last update / status | English Steam reviews | Strength | Verdict for an Indian beginner |
|---|---|---|---|---|---|---|---|
| Liftoff: FPV Drone Racing (LuGus Studios) | Win, Mac, Linux | ₹899; Ultimate Collection ₹2,129 | $19.99 | 1.7.8, 16 Nov 2026; 2.0 interface due by end-2026 [S15][S16] | 95% of 7,237 | All-round; tutorials | Best first sim **if** the PC meets the RTX 2060-class minimum or you own an M-series Mac |
| Liftoff: Micro Drones (LuGus Studios) | Win, Mac, Linux | ₹730 | $15.99 | 1.1.2, 14 Sep 2026 | 93% of 1,513 | Tiny whoops indoors | Best whoop sim (P1, P2); same hardware caveat |
| Uncrashed (Luminite) | Win, Mac | ₹690 | $14.99 | Physics 3.0, 21 Oct 2026 | 94% of 2,510 | Freestyle, chases, whoops | Strong all-rounder on a gaming PC |
| TRYP FPV (Undead Battery) | Win, Mac | ₹770 | $16.99 | Major update 2 Jun 2026; Early Access | 85% of 1,296 | Cinematic, real-world spots | For P3 learners with strong PCs |
| VelociDrone (direct sale) | Win, Mac, Linux | £16.99 ≈ ₹2,060 (26 Nov); packs £4–£8 | — | Desktop patch Apr 2026; Mac launcher Sep 2026 | not on Steam | Racing physics, low requirements | Best paid choice for integrated graphics; priced in pounds |
| FPV.SkyDive (Orqa) | Win, Mac, Linux, Android | Free; add-ons ₹300–₹530; bundle ₹1,710 | Free | Patch 28 Oct 2026 | 84% of 1,927 | Free start; Flight School course | Good free start; physics rated "mediocre" [S52] |
| The Zone (Nils Vollenbruch) | Win, Mac, Linux | ₹650 | $13.99 | 8 Nov 2026; Early Access | 97% of 492 | 5-inch freestyle; 75 mm whoop | Best Steam option for integrated graphics; one-person project |
| WebFPV (Mathew Harvey) | Browser; Steam edition (Windows) launches 27 Nov 2026 | Free in browser; ₹509 on Steam | US $9.99 on Steam | First flew 11 Aug 2026 | — | No install; needs a browser with WebGL and hardware acceleration | Try first on modest hardware; physics still maturing [S52] |
| EreaDrone (EreaStudio) | Win | ₹850 | not checked | Oct 2026 | not checked | Racing e-sports | Niche |
| XFlight (Lingsrealm) | Win, Mac | ₹1,500 (₹1,350 on sale) | $24.99 | 1.0 on 12 May 2026 | 76% of 26 | 36-lesson course | Too new to judge |
| FPV Labs | Win | ₹949 | $19.99 | Sep 2026; Early Access | 65% of 106 ("Mixed") | Detailed drone configurator | Too new; mixed reviews |
| SPLIT FPV | Win, Linux | Free | Free | 11 Nov 2026; Early Access | 66% of 129 ("Mixed") | — | Too new; GTX 1060 minimum |
| Mountain Surfer Drone Racing Game | Win | ₹549 | not checked | 12 Nov 2026 | none yet | Mountain winds, scenery | Needs an RTX 3070-class PC |
| DRL Simulator | Win, Mac | ₹349 | $9.99 | Last announcement 18 May 2023; servers reported down | 84% overall; 50% of 10 recent | — | **Do not buy** |
| DCL – The Game | Win, Mac | ₹1,159 | $29.99 | 13 Jan 2025 | 79% of 953 | DCL racing | Not recommended |
| FPV Logic | Win, Mac | ₹880 | $19.99 | 10 Jun 2025; Early Access | 89% of 747 | Freestyle maps | Stalled |
| CurryKitten | Win, Mac, Linux | ₹85 | $1.99 | Apr 2022 | 81% of 58 | Runs on almost anything | Stale; last resort |
| FPV Freerider / Recharged | Win, Mac | ₹219 / ₹349 | — / $9.99 | Steam: Apr 2021 | 88% of 220 (Recharged) | Simple | Stale |
| FlowState | Win | Free | Free | No Steam announcements; Early Access since 2020 | 83% of 153 | Racing with goggle-like static | Niche |

Sources: [S11][S13]–[S16][S19][S22][S24][S27][S29][S31][S32][S33][S38]–[S41]; US prices from the
same Steam pages viewed with the US store setting. "English Steam reviews" are the store-page
summaries for English-language reviews.

### 4.2 Hardware fit (official minimums; 15 Nov 2026)

| Simulator | Minimum graphics | RAM | Disk | Integrated graphics laptop | Mac | Phone version |
|---|---|---|---|---|---|---|
| Liftoff | RTX 2060 / RX Vega 56, 4 GB | 8 GB | 25 GB | No (Intel: "not supported") | Yes (M1, or an Intel Mac with a separate 4 GB card) | No |
| Liftoff: Micro Drones | Not stated; Intel HD "not recommended" | 3 GB | 15 GB | Not recommended | Yes (chip not stated) | No |
| Uncrashed | GTX 770, 2 GB | 4 GB | 30 GB | Not listed | Yes (M1 recommended) | No |
| TRYP FPV | GTX 960 / RX 460 | 8 GB | 25 GB | Not listed | Yes (M1 minimum) | No |
| VelociDrone | Intel HD 530 | 4 GB | 37 GB (55 GB while installing) | **Yes** (Freestyle pack needs a discrete card) | Yes (Apple M listed) | VelociDrone Mobile |
| FPV.SkyDive | GTX 650, 2 GB; settings "changeable to suit lower end devices" | 8 GB | 2 GB | Possible at low settings | Yes (chip not stated) | Android (free) |
| The Zone | AMD Vega 8 / Intel Iris Plus G7 | 8 GB | 15 GB | **Yes** | Yes (M1 or Intel) | No |
| WebFPV | Browser with WebGL; Steam build: Intel UHD 620 | 4 GB | none (browser); 1 GB (Steam) | **Yes** | In a browser | Android browser |
| FPV Logic | GTX 960 / HD 7750, 2 GB | 8 GB | 10 GB | No | Yes (M1; Intel Macs not supported) | No |
| XFlight | GTX 960 / HD 7750, 2 GB | 8 GB | 5 GB | No | Yes (M1) | No |
| FPV Labs / SPLIT FPV | GTX 1060, 6 GB | 8 GB | 10 GB | No | No | No |
| Mountain Surfer | RTX 3070, 8 GB / RX 6700 XT | 32 GB | 40 GB | No | No | No |
| CurryKitten | None listed ("designed to run on low-end systems") | 2 GB | 1 GB | Yes | Yes (chip not stated) | No |

Sources: [S11][S19][S22][S24][S27][S31][S32][S38][S40][S41].

### 4.3 Phones and tablets (Indian stores, 15 Nov 2026)

| App | Android (Google Play India) | iPhone / iPad (App Store India) | Controller connection | Notes |
|---|---|---|---|---|
| VelociDrone Mobile | ₹850; updated 9 Oct 2026 | ₹799; v1.0.21, 13 Oct 2026; iOS 15+ | Android: USB OTG or Bluetooth (incl. ExpressLRS BLE). iOS: ExpressLRS 3.4+ or Crossfire/Tracer Wi-Fi, or Apple-approved Bluetooth | Best phone sim [S52] [S34]–[S37] |
| FPV.SkyDive | Free; 5 lakh+ downloads; updated 23 Sep 2026 | Reported in 2022 [S52]; not re-verified | USB OTG | [S42] |
| FPV Freerider / Recharged | ₹260 / ₹520; updated 9 Oct 2025 | not checked | Radios over OTG, gamepads, DJI FPV radios | "Requires a powerful device" [S42] |
| FeelFPV | Free with ads and in-app purchases; 10 lakh+; updated 16 Oct 2026 | not checked | Radios over OTG, gamepads; DJI controllers not supported | [S42] |
| WebFPV | Browser, with a compatible controller | Browser (Safari supported) | USB radio or gamepad where the OS allows | Physics still maturing [S38][S52] |
| DJI Simulator | APK v1.4.1 from dji.com (Android 10+); not on Google Play | Free; "Only for iPhone"; iOS 13+ | DJI RC-N2 / RC-N3 only | Camera drones only [S3][S4] |
| DJI Virtual Flight | APK 1.4.0 from dji.com | Free; v1.4.3 (25 Mar 2024) | DJI FPV and first-Avata controllers | Unmaintained since 21 Mar 2024 [S1][S2] |

### 4.4 Ways to connect a controller

| Method | Works with | Notes | Sources |
|---|---|---|---|
| USB cable, radio in Joystick mode (EdgeTX) | Windows, macOS, Linux; Android via OTG | Default method; RF off; mixer at 1,000 Hz; charges the radio | [S47][S48][S52][S35] |
| ExpressLRS BLE Joystick (ESP32 transmitter modules) | Computers with Bluetooth; Android | Wireless; may add latency | [S51][S52][S35] |
| ExpressLRS / Crossfire Wi-Fi | VelociDrone, including on iPhone | About 100 Hz update rate recommended | [S34][S35] |
| Flight controller as USB game controller, plus receiver | Any radio with a matching receiver | DIY; turn the setting off before flying the quad | [S53] |
| Trainer-port USB dongle | Older radios without USB joystick mode | Check compatibility first | [S53] |
| DJI FPV Remote Controller 2 / 3 over USB-C | Liftoff, Uncrashed and other mainstream sims | The original DJI FPV controller must be paired to an aircraft | [S5][S17][S52] |
| DJI RC Motion 3 | None | No simulator support | [S9] |
| DJI RC-N2 / RC-N3 | DJI Simulator app only | Camera drones | [S3][S4] |
| Gamepad (Xbox, PlayStation, generic) | Most sims | Self-centring, low-resolution sticks; taster only | [S17][S52] |
| Keyboard, mouse or touch screen | FPV.SkyDive, WebFPV, phone sims | Taster only | [S28][S40][S52] |

### 4.5 Which simulator for which canonical path

| Path | Gaming PC or M-series Mac | Integrated-graphics laptop | Phone only |
|---|---|---|---|
| P1 analog whoop / P2 digital whoop | Liftoff: Micro Drones; Uncrashed whoops; TRYP lens preset for a digital look | The Zone 75 mm whoop; VelociDrone + Micro pack; WebFPV 65 mm | VelociDrone Mobile (micro class) |
| P3 sub-250 g cinematic | TRYP; Uncrashed; Liftoff | The Zone; VelociDrone; WebFPV | VelociDrone Mobile |
| P4 goggle drone | FPV RC3 with Liftoff (free DJI FPV add-on) or Uncrashed | FPV RC3 with a lighter sim | Nothing official for goggle drones |
| P5 build route | As P1/P2, then 5-inch in VelociDrone, Liftoff or The Zone | VelociDrone; The Zone | VelociDrone Mobile |

Sources: [S5][S11][S19][S21][S23][S25][S31][S32][S36][S38][S52].

## 5. India-specific notes

- **Prices.** Steam prices in ₹ include 18% GST [S44] and run about half the US price (3.1). Of the
  major sims, only VelociDrone is billed in pounds (£16.99 ≈ ₹2,060 on 26 Nov 2026; ₹2,118 on 13 Nov) [S32][S46], so
  card foreign-exchange charges apply; those charges belong to india-prices-taxes-landed-cost.
  VelociDrone Mobile is priced in rupees (₹850 / ₹799) [S36][S37].
- **Free and nearly free options exist.** WebFPV, FPV.SkyDive and the Android FeelFPV are free
  [S38][S27][S42]; the main paid sims cost ₹650–₹899. In every path, the radio, not the sim, is the
  real cost; see radio-control-link-and-transmitters and costs-and-budgets.
- **Devices.** In October 2026, Android carried 94.8% of India's mobile web traffic and iOS 5.1%;
  Windows carried 81.4% of desktop traffic and macOS about 5.9% [S60][S61]. Teaching should therefore
  lead with Windows laptops and Android phones. The iPhone radio problem (3.2) affects a minority.
- **Modest laptops.** If your laptop has no separate graphics card, choose from the "Yes" rows of
  Table 4.2. Liftoff, Uncrashed and TRYP are unsuitable, despite their popularity in blogs. Large sims
  need 25–37 GB of disk (VelociDrone 55 GB while installing), which matters on small SSDs and
  metered connections [S11][S22][S24][S32]. Liftoff and VelociDrone also need an internet connection
  for their online services [S11][S32].
- **Heat.** Phones overheat during long sessions; VelociDrone advises lowering the target frame rate
  or physics rate [S35].
- **Weather.** The sim keeps practice going in the monsoon, in winter and on days of heat or poor
  air [S52][S42]. The practice calendar belongs to skill-ladder-and-practice-plan.
- **DJI in India.** The DJI Simulator and DJI Virtual Flight both appear in the Indian App Store
  [S2][S4]. On Android, install the DJI Simulator APK only from DJI's own download centre [S3].
  Whether DJI drones can lawfully be bought and serviced in India belongs to
  goggle-drones-and-dji-route.
- **Reading Indian store pages.** "5L+ downloads" means 5 lakh (500,000) or more [S42].

## 6. Misconceptions & beginner pitfalls

### Myths and realities

| Myth | Reality |
|---|---|
| "Any laptop can run Liftoff." | Liftoff lists an RTX 2060-class card as its minimum and says Intel integrated graphics are not supported [S11]. |
| "You need a gaming PC for any FPV sim." | VelociDrone (Intel HD 530), The Zone (Iris Plus G7 / Vega 8) and WebFPV (browser) target integrated graphics [S32][S31][S40]. |
| "A gamepad is as good as a radio." | Self-centring, low-resolution sticks handicap throttle control [S17][S52]; DJI requires a non-centring throttle for Manual mode [S5]. |
| "DJI Virtual Flight is the official way to practise for Avata 2 or Neo 2." | It has been unmaintained since 21 Mar 2024 and supports only the DJI FPV and first Avata [S1]. |
| "DJI Simulator is DJI's new FPV simulator." | It covers camera drones (Mini 5 Pro, Air 3S, Lito) with RC-N2/N3 controllers [S3][S4]. |
| "My DJI goggles can be my sim screen." | DJI Goggles 3 and N3 do not support flight simulators [S7][S8]. |
| "Sim hours count the same as real hours." | Real flying adds wind, latency, video glitches and nerves [S52]; expect crashes at first [S57]. |
| "Pick the sim with the most realistic physics." | Enjoyment and consistency matter more; a sim you enjoy keeps you practising [S52][S58]. |
| "DRL is the best beginner sim thanks to its training mode." | Its servers are reported down since Jan 2026; do not buy [S52][S30]. |
| "Free sims are complete." | FPV.SkyDive paywalls much content [S52]; WebFPV's physics are still maturing [S52]. |
| "Train in goggles from day one." | Optional; a monitor is often more comfortable [S52]. |
| "Steam adds GST at checkout in India." | GST is already included in the price shown [S44]. |
| "Practise line-of-sight flying in the sim." | Sims lack depth perception, which limits line-of-sight practice [S52]. |

### Unreliable claims flagged

Claims found in blogs, official pages and community comments that a beginner should not trust as of
15 Nov 2026:

| # | Claim (where, date) | What we found | Verdict |
|---|---|---|---|
| U1 | "DJI Simulator is iPhone-only" (our own brief; the App Store says "Only for iPhone") | DJI's download centre also distributes an Android APK v1.4.1 [S3][S4] | Half true: App Store only |
| U2 | DJI's RC3 manual (Mar 2026) and Avata 2 FAQ recommend DRL and DCL [S5][S6] | DRL: no announcement since May 2023, servers reported down [S29][S30][S52]; DCL last updated Jan 2025 [S41] | Stale official advice |
| U3 | "If your goal is to fly the Avata, the DJI Avata simulator is a must-have" (droneblog, Apr 2023) [S65] | Unmaintained since 21 Mar 2024; supports DJI FPV and first Avata only [S1] | Outdated |
| U4 | DRL praised for its training; "a basic core i5 64-bit laptop with 8GB RAM" is enough (droneblog, 2022–2024) [S64][S66] | Servers reported down in 2026 [S52][S30]; Steam lists a GTX 650 graphics card as minimum [S29] | Outdated; requirement understated |
| U5 | Tiny Whoop GO is free (droneblog, 2023–2024) [S64][S67] | Not free since about 2025 [S52] | Outdated |
| U6 | VelociDrone needs "a high-performance computer" (droneblog, Jun 2023) [S67] | Developer minimum is Intel HD 530 integrated graphics [S32]; Oscar Liang: relatively low requirements [S52] | Wrong for the base game |
| U7 | Liftoff's own support FAQ lists a GTX 960 with 1 GB minimum [S17] | Steam page now lists an RTX 2060 / RX Vega 56 with 4 GB [S11][S12] | Developer FAQ out of date; trust Steam |
| U8 | Liftoff: Micro Drones is "currently available in Early Access" (developer site) [S18] | Left Early Access 4 Aug 2025 [S19] | Out of date |
| U9 | FPV Logic is "actively updated" (Oscar Liang, 2026) [S52] | Last update 10 Jun 2025 [S41] | Out of date |
| U10 | FlowState is "cinematic-focused" (Oscar Liang's summary table) [S52] | Its own page and Oscar's text call it a racing sim that shows goggle-style static [S41][S52] | Internal inconsistency |
| U11 | "DJI - Take off: official DJI simulator" (Oscar Liang's phone table, linking the DJI Store app) [S52] | DJI's official sim app is "DJI Simulator" (Apr 2026); the DJI Store app has a "Virtual Flight" feature [S3][S10] | Mislabelled |
| U12 | A reader comment (Sep 2026) says DJI goggles can run a DJI simulator through DJI Fly and a goggles-menu option [S52] | DJI: Goggles 3 and Goggles N3 do not support flight simulators [S7][S8] | Unreliable community claim |
| U13 | USD prices in round-ups, e.g. Micro Drones "From $5.99" and TRYP "$14.99" [S52] | Steam US now $15.99 and $16.99; Steam India ₹730 and ₹770 [S19][S24] | Prices drift; use ₹ from Steam India |
| U14 | Realism marketing from Liftoff, VelociDrone, Uncrashed and The Zone [S13][S63][S22][S31] | No independent validation; experts find each sim's feel differs [S52] | Unverified |
| U15 | Fixed hour rules ("X sim hours = Y real hours") | No study found; Oscar Liang's "10+ hours" is a floor, not a conversion [S56] | Unsupported |

## 7. Uncertainty, disagreements, fast-changing items

- **Gamepads.** Oscar Liang says no [S52]; sim developers increasingly support gamepads, keyboards and
  mice for newcomers [S28][S40]. This dossier's compromise is in 3.3.
- **Realism.** Each sim's physics differs, and no independent benchmark exists [S52].
- **Fast-changing items.** Liftoff's 2.0 interface (planned before end-2026) [S16]; WebFPV's Steam
  launch (due 27 Nov 2026, ₹509) [S70]; TRYP's road to version 1.0, with tiny whoops promised [S26];
  whether DJI Simulator adds goggle drones or reaches Google Play [S3]; and DRL's status (a
  community-run server is mentioned in a reader comment [S52]). Prices, sales and exchange rates
  change constantly.
- **Not tested.** Actual frame rates of these sims on common integrated-graphics chips (Intel UHD,
  Iris Xe, AMD Radeon) were not measured; only developers' minimums were checked.
- **Unclear technical details.** Whether ExpressLRS 4.x still supports VelociDrone's iPhone Wi-Fi
  connection (documented for 3.4) [S34]; whether DJI's RC2 or RC3 must be linked to an aircraft
  before working as a PC controller [S17].
- **Transfer.** No study of human FPV sim-to-real transfer was located in this session (see open
  questions).

## 8. Teaching hooks

- **Cricket analogy.** The sim is the nets, the field is the match. Nets build technique cheaply,
  but only matches teach pressure, pitch and weather. This is a direct way to explain 3.8.
- **"What transfers?" sorter (interactive).** Drag cards (stick coordination, orientation, throttle
  feel, wind, prop wash, battery sag, video break-up, nerves, legal checks) into "transfers well",
  "partly" and "not at all", then reveal the answers from 3.8.
- **Device-to-simulator chooser (interactive).** Inputs: device (Windows laptop with integrated
  graphics; gaming laptop or PC; Apple-Silicon Mac; Android phone; iPhone), controller (EdgeTX radio,
  ExpressLRS Bluetooth, DJI FPV RC3, gamepad only), path (P1–P5) and budget (free, under ₹1,000, any).
  Output: a ranked list from Tables 4.1–4.5 with ₹ prices dated 15 Nov 2026 and caveats (for
  example, "Liftoff: your graphics are below its minimum; use the 2-hour refund window").
- **Frame-rate feel demo.** Animate a dot at 30, 60 and 120 fps side by side and show frame time =
  1000 ÷ fps (33, 16.7, 8.3 ms). This teaches why a slow PC makes a sim feel "floaty" [S52].
- **Signal-path diagram.** Sticks → EdgeTX mixer → USB joystick (CH1–8 become axes with 11-bit
  resolution, CH9–32 become buttons) → computer → sim calibration → sim rates → virtual flight
  controller [S47][S50]. A second panel can show the wireless options from Table 4.4.
- **Camera-angle visual.** A side view of a quad pitched forward to hold the horizon at camera tilts
  of 10°, 20° and 30°, showing that higher tilt means faster cruising [S54]. Show the relationship
  qualitatively unless the physics topic supplies sourced drag figures.
- **Readiness tracker (interactive).** A checklist of Weeks 0–8 with each pass criterion from 3.7,
  stored in the browser, with a "ready for first real flight" badge when all five readiness criteria
  are ticked.
- **Price calculator.** Compare Steam's ₹ price with a direct-sale price (VelociDrone in £) using an
  editable exchange rate, to show why regional pricing matters [S46].

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang | https://oscarliang.com/fpv-simulator/ | article | 2026-08 (updated 2026-10-27) | beginner | GOOD | The most current overview: pros and cons of each sim, radio connection steps, what to practise, "is real flying harder?" | USD prices; affiliate links; several stale or inconsistent entries (U9–U11, U13); little on integrated-graphics laptops; not India-aware |
| R2 | USB Joystick — EdgeTX manual (v2.12) | https://manual.edgetx.org/color-radios/model-settings/model-setup/usb-joystick | docs | 2026 | intermediate | GOOD | What Joystick mode sends, why RF goes off, Classic versus Advanced | Reference, not a tutorial |
| R3 | How to Connect Any Radio to FPV Simulators — Oscar Liang | https://oscarliang.com/betaflight-fc-fpv-simulator/ | article | 2023-12 (updated 2026-08) | intermediate | GOOD | Radios without USB joystick support; flight controller as joystick; ExpressLRS Bluetooth; dongles | DIY-heavy; affiliate links |
| R4 | FPV camera angle — Oscar Liang | https://oscarliang.com/camera-angle/ | article | 2026-01 (updated 2026-10) | beginner | EXCELLENT | Why to start at 10–15° and raise it gradually | None significant |
| R5 | How to learn flying FPV drones — Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors/ | article | 2023-04 | beginner | GOOD | A drill ladder (out-and-back, squares, orbits, figure-8, gaps) that also works in a sim | Aimed at real flying; heavy on line-of-sight; dated 2023 |
| R6 | Acro vs angle vs horizon modes — Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06 | beginner | GOOD | Why to learn acro in a sim; expect a poor first few packs | The angle-versus-acro decision belongs to the rates topic |
| R7 | Liftoff tutorial and support FAQ — LuGus Studios | https://www.liftoff-game.com/support | in-game tutorial + docs | undated | beginner | GOOD | Gamepad limitations, beginner tips (easy goals, god mode, reset), performance help | The FAQ's system requirements are out of date (U7) |
| R8 | FPV.SkyDive Flight School — Orqa | https://store.steampowered.com/app/2511190/ | interactive course | 2023-11 | beginner | GOOD (provisional; not tested hands-on) | Five units from angle-mode basics to tricks; unit 1 free, the rest ₹530 | Physics rated "mediocre" [S52] |
| R9 | VelociDrone Mobile manual — VelociDrone | https://www.velocidrone.com/mobile_manual | docs | undated (2025–26) | beginner | GOOD | Phone set-up: OTG, Bluetooth, ExpressLRS Wi-Fi, frame rate and overheating | VelociDrone-specific |
| R10 | DJI FPV Remote Controller 3 User Manual (simulator section) — DJI | https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf | docs | 2026-03 | beginner | GOOD | For P4: practise Manual mode in sims first; tighten the throttle | Still recommends DRL and DCL (U2) |
| R11 | WebFPV — Mathew Harvey | https://webfpv.org/ | interactive | 2026 | beginner | GOOD | Free practice in a browser on modest hardware | Very new; physics still maturing [S52] |
| R12 | FPV drones guide — UAV Coach | https://uavcoach.com/fpv-drones/ | article | 2026-06 | beginner | GOOD (general) | Why to start in a sim; control before tricks | Generic; US-centric; no sim specifics |
| R13 | droneblog simulator articles (2022–2024) | https://www.droneblog.com/best-free-drone-simulators/ (and S65–S67) | articles | 2022–2024 | beginner | AVOID | — | Recommend products that have since stopped working, stopped being maintained or changed (U3–U6) |
| R14 | DJI Virtual Flight — DJI | https://www.dji.com/global/downloads/products/dji-virtual-flight | app | 2024-03 (last update) | beginner | OUTDATED | — | Unmaintained; DJI FPV and first Avata only |

**Link or build?** Link to Oscar Liang's round-up (R1, with our caveats), the EdgeTX joystick page
(R2) and the camera-angle article (R4) for the parts they do well. Nothing on the open web is good
enough for three needs, so **we must build**: (1) a dated ₹ and hardware chooser for Indian devices,
especially integrated-graphics laptops and Android phones, where existing guides give only US prices
and say little about these devices; (2) a criteria-based week-by-week sim curriculum with readiness
tests, since existing material offers drill lists but no pass marks; and (3) DJI-route practice
guidance after the end of Virtual Flight, where blogs still recommend non-working or unmaintained
options.

## 10. Open questions

1. Must a DJI FPV Remote Controller 2 or 3 be linked or activated to an aircraft before it works as
   a PC game controller? (Liftoff says the original DJI FPV controller must be [S17].)
2. When did DJI first publish the Android APK of DJI Simulator, and will the app reach Google Play or
   add goggle drones (Avata 2, Avata 360, Neo 2)? [S3]
3. What frame rates do VelociDrone, The Zone, WebFPV and FPV.SkyDive actually reach on Intel UHD,
   Iris Xe and AMD Radeon integrated graphics? Not measured here.
4. Does ExpressLRS 4.x keep the Wi-Fi joystick connection VelociDrone documents for ExpressLRS 3.4
   (needed by iPhone users)? [S34]
5. Is there a controlled study of human FPV simulator-to-real transfer? None was located; this
   session's web-search budget ran out early, so a targeted literature search is still needed.
6. Is DRL Simulator permanently dead, or will its servers return? [S52][S30]
7. What do Tiny Whoop GO and FPV.SkyDive (iOS) cost in India now? Neither could be verified.
8. Which payment methods does Steam accept in India, and do Indian card issuers add cross-border
   fees to Steam's rupee transactions? Not verified.
9. Will WebFPV's Steam build launch in November 2026, and how will it perform? [S40]
10. What does the "Virtual Flight" feature inside the DJI Store app cover? [S10]

## 11. Sources

[S1] DJI Virtual Flight — Download Center — DJI — https://www.dji.com/global/downloads/products/dji-virtual-flight
     Published/updated: undated (notice refers to 2024-03-21) · Accessed: 2026-11-15 · Tier: A
     Supports: "DJI Virtual Flight will stop maintenance on March 21st, 2024. If you have already downloaded this app, you can still use it." Supported devices: DJI FPV, DJI Avata; iOS 1.4.3; Android APK 1.4.0.

[S2] DJI Virtual Flight — Apple App Store (India) — https://apps.apple.com/in/app/dji-virtual-flight/id1541992396
     Published/updated: 2024-03-25 (current version, via Apple's lookup data) · Accessed: 2026-11-15 · Tier: A
     Supports: Free; version 1.4.3; iPhone and iPad; iOS 12 or later.

[S3] DJI Simulator — Download Center — DJI — https://www.dji.com/global/downloads/djiapp/dji-simulator
     Published/updated: 2026-04-23 (page publish date) · Accessed: 2026-11-15 · Tier: A
     Supports: Supported remote controller RC-N2/3; iOS V1.4.1; Android APK V1.4.1 "Requires Android 10.0 or later"; Google Play entry empty; products Air 3S, Mini 5 Pro, Lito X1, Lito 1.

[S4] DJI Simulator — Apple App Store (India) — https://apps.apple.com/in/app/dji-simulator/id6757897210
     Published/updated: first release 2026-04-23; v1.4.1 2026-06-23 · Accessed: 2026-11-15 · Tier: A
     Supports: "Only for iPhone"; Free; supports Mini 5 Pro, Air 3S, Lito, Lito X1 with RC-N2/3; "Virtual joystick is not yet supported."

[S5] DJI FPV Remote Controller 3 User Manual v1.2 — DJI — https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf
     Published/updated: 2026-03 · Accessed: 2026-11-15 · Tier: A
     Supports: "supports flight simulators such as Liftoff, Uncrashed, the Drone Racing League (DRL), and the Drone Champions League (DCL)"; practise Manual mode in simulators first; tighten the screws behind the throttle stick to stop auto-recentring.

[S6] DJI Avata 2 FAQ — DJI — https://www.dji.com/global/avata-2/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: M mode requires DJI FPV Remote Controller 2 or 3; recommends Liftoff, Uncrashed, The Drone Racing League and DCL for Manual-mode practice.

[S7] DJI Goggles 3 FAQ — DJI — https://www.dji.com/global/goggles-3/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "Does DJI Goggles 3 support flight simulators? No."

[S8] DJI Goggles N3 FAQ — DJI — https://www.dji.com/global/goggles-n3/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "Does this product support flight simulators? No."

[S9] DJI RC Motion 3 FAQ — DJI — https://www.dji.com/global/rc-motion-3/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "Does DJI RC Motion 3 support flight simulators? No."; only Normal and Sport modes.

[S10] DJI Store – Try Virtual Flight — Google Play (India) — https://play.google.com/store/apps/details?id=com.dji.overSeaStore
     Published/updated: 2026-11-09 · Accessed: 2026-11-15 · Tier: A
     Supports: "Virtual Flight: Fun practice before the actual flight."; 50 lakh+ downloads.

[S11] Liftoff: FPV Drone Racing — Steam store (India and US views) — https://store.steampowered.com/app/410340/
     Published/updated: store data as of 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: ₹899 (US $19.99); Ultimate Collection ₹2,129; minimum RTX 2060 / RX Vega 56 4 GB, 8 GB RAM, 25 GB, "Intel integrated graphics not supported"; macOS M1 minimum; 95% of 7,237 English reviews positive.

[S12] Liftoff Steam store page, archived 2023-06-08 — Internet Archive — http://web.archive.org/web/20230608020037/https://store.steampowered.com/app/410340
     Published/updated: 2023-06-08 · Accessed: 2026-11-15 · Tier: A (archived primary page)
     Supports: Minimum then: GTX 960 / Radeon HD 7750 2 GB, 4 GB RAM, 20 GB; Intel integrated graphics not supported.

[S13] Milestone 1.7.0 released! — LuGus Studios (Steam News) — https://store.steampowered.com/news/app/410340/view/1823825466508291
     Published/updated: 2026-02-10 · Accessed: 2026-11-15 (text via Steam's public news feed) · Tier: A
     Supports: Physics 6.0; wind simulation with 5 presets (single-player Free Flight only); realistic motor power limits; Lens FX; "the most accurate FPV physics on the market".

[S14] Update 1.7.2 released! — LuGus Studios (Steam News) — https://store.steampowered.com/news/app/410340/view/1830797770233281
     Published/updated: 2026-04-23 · Accessed: 2026-11-15 · Tier: A
     Supports: Existing remote-controller calibration "will likely not work anymore"; re-calibrate.

[S15] Update 1.7.7 released! — LuGus Studios (Steam News) — https://store.steampowered.com/news/app/410340/view/1847920302230231
     Published/updated: 2026-10-28 · Accessed: 2026-11-15 · Tier: A
     Supports: Latest Liftoff update; fixes to assisted controller calibration (at least 4 axes) and axis inversion.

[S16] The Road to Liftoff 2.0 — LuGus Studios (Steam News) — https://store.steampowered.com/news/app/410340/view/1848664643344570
     Published/updated: 2026-11-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Liftoff "has come a long way since 2015"; new UI and track builder on an experimental branch; full update planned before end of year.

[S17] Liftoff support FAQ — LuGus Studios — https://www.liftoff-game.com/support
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Game controllers "have limited sensitivity and sticks that snap back to the center position"; beginner tips (easy goals, god mode, R/T keys); red triangle below 30 fps; DJI FPV controller works if paired and registered to a DJI FPV frame; lists outdated GTX 960 requirements.

[S18] Liftoff: Micro Drones product page — LuGus Studios — https://www.liftoff-game.com/our-products/liftoff-micro-drones
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Page still says the game is "currently available in Early Access".

[S19] Liftoff: Micro Drones — Steam store (India and US views) — https://store.steampowered.com/app/1432320/
     Published/updated: store data as of 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: ₹730 (US $15.99); release 4 Aug 2025, Early Access from 30 Nov 2021; "Integrated Intel HD graphics cards not recommended"; 93% of 1,513 positive.

[S20] Milestone 1.1.0 released — LuGus Studios (Steam News) — https://store.steampowered.com/news/app/1432320/view/1833968530897700
     Published/updated: 2026-06-01 · Accessed: 2026-11-15 · Tier: A
     Supports: Physics 6.0 in Micro Drones; camera angle setting in the drone editor's Frame section.

[S21] Liftoff – DJI FPV (free add-on) — Steam store — https://store.steampowered.com/app/1891780/
     Published/updated: 2022-03-11 · Accessed: 2026-11-15 · Tier: A
     Supports: Flyable DJI FPV drone, HUD and virtual DJI FPV Remote Controller 2; Manual mode and "Normal mode (without assist features)"; "not a full simulation".

[S22] Uncrashed: FPV Drone Simulator — Steam store (India and US views) — https://store.steampowered.com/app/1682970/
     Published/updated: store data as of 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: ₹690 (US $14.99); minimum GTX 770 2 GB, 4 GB RAM, 30 GB; Mac M1 recommended; marketing: "the same feeling as a real flight"; 94% of 2,510 positive.

[S23] PHYSICS 3.0 Is Here: Tiny Whoop, PID Tuning & More! — Uncrashed team (Steam News) — https://store.steampowered.com/news/app/1682970/view/1847286114029592
     Published/updated: 2026-10-21 · Accessed: 2026-11-15 · Tier: A
     Supports: New physics; BETAFPV whoops and Office map; PID tuning; turtle mode; analog and digital video signal simulation; throttle mid/expo/hover updated to match the latest Betaflight; camera angle and FOV in the OSD editor.

[S24] TRYP FPV: Drone Racer Simulator — Steam store (India and US views) — https://store.steampowered.com/app/1881200/
     Published/updated: store data as of 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: ₹770 (US $16.99); Early Access since 30 Jun 2022; minimum GTX 960 / RX 460, 8 GB RAM, 25 GB; Mac M1 minimum; 85% of 1,296 positive.

[S25] MASSIVE UPDATE – New Locations, Battery System, OSD Editor & More — TRYP dev team (Steam News) — https://store.steampowered.com/news/app/1881200/view/1833968530900390
     Published/updated: 2026-06-02 · Accessed: 2026-11-15 · Tier: A
     Supports: Betaflight-style switch management; battery simulation with voltage sag; prop-wash and prop-grip rework; OSD editor; lens presets NONE / WIDE (O4 equivalent) / STRONG (wide analog).

[S26] MAJOR IMMERSION UPDATE — TRYP team (Steam News) — https://store.steampowered.com/news/app/1881200/view/1819386365090550
     Published/updated: 2025-12-18 · Accessed: 2026-11-15 · Tier: A
     Supports: Physics and aerodynamics rework; analog and digital effects with optional input delay; real-world spots; new challenges; tiny whoops on the road to version 1.

[S27] FPV SkyDive: FPV Drone Simulator (with Flight School and Micro Drone Edition add-ons) — Steam store — https://store.steampowered.com/app/1278060/
     Published/updated: store data as of 2026-11-15; patch 2.9.2(a) on 2026-10-28 · Accessed: 2026-11-15 · Tier: A
     Supports: Free to play; minimum GTX 650 2 GB, 2 GB disk, "Graphic settings are changeable to suit lower end devices"; add-ons ₹300–₹530; bundle ₹1,710; Flight School has five units (unit 1 free).

[S28] Fly with a Mouse? Believe it! — Orqa (Steam News) — https://store.steampowered.com/news/app/1278060/view/1832700592801862
     Published/updated: 2026-05-19 · Accessed: 2026-11-15 · Tier: A
     Supports: Mouse-only, keyboard-and-mouse and keyboard-only flight control schemes for newcomers.

[S29] The Drone Racing League Simulator — Steam store and news — https://store.steampowered.com/app/641780/
     Published/updated: store data as of 2026-11-15; last announcement "DRL SIM 4.1" 2023-05-18 · Accessed: 2026-11-15 · Tier: A
     Supports: ₹349 (US $9.99); minimum GTX 650 2 GB; no developer announcement after 18 May 2023; recent reviews 50% positive (10).

[S30] The Drone Racing League Simulator — most recent English reviews — Steam Community — https://steamcommunity.com/app/641780/reviews/?browsefilter=mostrecent&filterLanguage=english
     Published/updated: reviews dated 2026-09-25 to 2026-11-02 · Accessed: 2026-11-15 · Tier: C
     Supports: Reviewers report "Servers shut", "no online server" and "Do not buy!".

[S31] The Zone – FPV Drone Simulator — Steam store and news — https://store.steampowered.com/app/3491280/
     Published/updated: store data as of 2026-11-15; news 2026-10-18 and 2026-11-08 · Accessed: 2026-11-15 · Tier: A
     Supports: ₹650 (US $13.99); Early Access since 7 Mar 2025; minimum AMD Vega 8 / Intel Iris Plus G7, 8 GB, 15 GB; Mac M1 or Intel; 75 mm whoop; camera tilt, FOV, fisheye and ND keys; 10-minute replay; developer claims "within a few percentage points" of real logs.

[S32] VelociDrone shop and system requirements — VelociDrone — https://www.velocidrone.com/shop
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Base licence £16.99; packs £4–£8; minimum 1.7 GHz CPU, Intel HD 530, 4 GB RAM, 37 GB installed (55 GB during install); recommended GTX 1050 Ti; Freestyle pack needs a discrete budget card.

[S33] VelociDrone news — VelociDrone — https://www.velocidrone.com/news
     Published/updated: latest entry 2026-09-15 · Accessed: 2026-11-15 · Tier: A
     Supports: Desktop patches 3 Nov 2025, 13 Nov 2025, Jan 2026 and 17 Apr 2026; M-series launcher (15 Sep 2026); micro-quad ESC profile improving throttle resolution; mobile releases 2025–2026.

[S34] VelociDrone Mobile — VelociDrone — https://www.velocidrone.com/mobile
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: iOS does not support transmitters over USB or Bluetooth as they are not Apple-approved; use ELRS 3.4 or TBS Crossfire/Tracer Wi-Fi; 5-inch, micro, mega and toothpick drones.

[S35] VelociDrone Mobile user manual — VelociDrone — https://www.velocidrone.com/mobile_manual
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Android radios via OTG; Bluetooth including ELRS BLE; ELRS Wi-Fi at about 100 Hz; set target fps to screen Hz; lower fps or physics rate to reduce phone heating; weight adjusted "by feel".

[S36] VelociDrone — Google Play (India) — https://play.google.com/store/apps/details?id=com.velocidrone.velocidrone
     Published/updated: 2026-10-09 · Accessed: 2026-11-15 · Tier: A
     Supports: ₹850; 10K+ downloads; controllers via USB OTG or Bluetooth.

[S37] VelociDrone — Apple App Store (India) — https://apps.apple.com/in/app/velocidrone/id1612444734
     Published/updated: v1.0.21, 2026-10-13 · Accessed: 2026-11-15 · Tier: A
     Supports: ₹799; iOS 15 or later; controllers via ELRS Wi-Fi or an Apple-approved MFi Bluetooth device.

[S38] WebFPV home page — Mathew Harvey — https://webfpv.org/
     Published/updated: undated (live Nov 2026) · Accessed: 2026-11-15 · Tier: A (developer)
     Supports: Free, no install, no account; "Real Betaflight 4.5.1 compiled to WebAssembly", PID loop about 1 kHz; current Chrome, Edge, Firefox or Safari with WebGL; radio or game controller; 65 mm whoop; GPLv3.

[S39] WebFPV, the comic (development story) — Mathew Harvey — https://mathew-harvey.github.io/webFPVPatchNotes/
     Published/updated: 2026 · Accessed: 2026-11-15 · Tier: A (developer)
     Supports: Betaflight compiled to WebAssembly flew on "11 August 2026"; aim of serving people who cannot buy or install a paid sim.

[S40] webFPV — Steam store (coming soon) — https://store.steampowered.com/app/4944190/webFPV/
     Published/updated: release listed "November 2026" · Accessed: 2026-11-15 · Tier: A
     Supports: Minimum Intel Core i3-8100, 4 GB RAM, integrated graphics with WebGL 2 (Intel UHD 620), 1 GB; "The keyboard works for learning."

[S41] Other simulator store pages — Steam (India and US views; news feeds checked for last announcements) — FPV LOGIC https://store.steampowered.com/app/2398030/ ; CurryKitten https://store.steampowered.com/app/1331330/ ; DCL – The Game https://store.steampowered.com/app/964570/ ; FPV Freerider https://store.steampowered.com/app/854250/ ; FPV Freerider Recharged https://store.steampowered.com/app/813530/ ; XFlight https://store.steampowered.com/app/3628070/ ; FPV Labs https://store.steampowered.com/app/4038160/ ; SPLIT FPV https://store.steampowered.com/app/4348580/ ; Mountain Surfer Drone Racing Game https://store.steampowered.com/app/4641670/ ; SITL Forge https://store.steampowered.com/app/4533290/ and its "External FC: Betaflight" add-on (₹900) https://store.steampowered.com/app/4609340/ ; TrueFlight https://store.steampowered.com/app/4569330/ ; Sky Safari: FPV Drone https://store.steampowered.com/app/4537040/ ; EreaDrone https://store.steampowered.com/app/1301060/ ; FlowState https://store.steampowered.com/app/1209750/ ; AI Drone Simulator https://store.steampowered.com/app/1608560/
     Published/updated: store data as of 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: Prices, release dates, minimum requirements, review summaries and last-announcement dates quoted in 3.1 and Tables 4.1–4.2.

[S42] Android simulator listings — Google Play (India) — FPV.SkyDive https://play.google.com/store/apps/details?id=com.Orqa.FPVSkyDive ; FPV Freerider https://play.google.com/store/apps/details?id=com.Freeride.Freerider ; FPV Freerider Recharged https://play.google.com/store/apps/details?id=com.Freeride.FreeriderRecharged ; FeelFPV https://play.google.com/store/apps/details?id=com.FullFocusStudio.FeelFPV
     Published/updated: updated 2026-09-23, 2025-10-09, 2025-10-09 and 2026-10-16 respectively · Accessed: 2026-11-15 · Tier: A
     Supports: SkyDive free, 5L+ downloads; Freerider ₹260 and Recharged ₹520, "requires a powerful device", touch-screen flying "very hard", DJI FPV radios used; FeelFPV free with ads, DJI controllers not supported.

[S43] Steam Refunds — Valve — https://store.steampowered.com/steam_refunds/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Refund "within two weeks of purchase and with less than two hours of playtime".

[S44] Steam Tax FAQ — Valve (Steamworks) — https://partner.steamgames.com/doc/finance/taxfaq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: India, 18%, tax type "Inclusive".

[S45] Upcoming Sales and Events — Valve (Steamworks) — https://partner.steamgames.com/doc/marketing/upcoming_events
     Published/updated: undated (lists 2026–2027 events) · Accessed: 2026-11-15 · Tier: A
     Supports: Winter Sale 2026: 17 Dec 2026 – 4 Jan 2027; Black Friday discounts hub 26–30 Nov 2026.

[S46] Euro foreign exchange reference rates — European Central Bank — https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
     Published/updated: 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: 1 EUR = 1.1052 USD = 0.83559 GBP = 104.1575 INR, giving ₹94.24 per US$ and ₹124.65 per £. Re-read 2026-11-27 (rates of 26 Nov): 1.0975 USD, 0.83755 GBP, 101.4640 INR, giving about ₹92.45 per US$ and ₹121.14 per £.

[S47] USB Joystick — EdgeTX v2.12 manual — https://manual.edgetx.org/color-radios/model-settings/model-setup/usb-joystick
     Published/updated: v2.12 docs · Accessed: 2026-11-15 · Tier: A
     Supports: Classic mode maps channels to axes and buttons; "both internal and external RF modules should be turned off"; mixer runs at 1000 Hz in joystick mode.

[S48] Radio Settings — EdgeTX v2.12 manual — https://manual.edgetx.org/color-radios/radio-settings/radio-settings
     Published/updated: v2.12 docs · Accessed: 2026-11-15 · Tier: A
     Supports: "USB Mode" default action when a cable is plugged in: Ask, Joystick, Storage or Serial.

[S49] Configure Advanced Joystick with EdgeTX — EdgeTX How-To — https://manual.edgetx.org/edgetx-how-to/configure-advanced-joystick-with-edgetx
     Published/updated: v2.12 docs · Accessed: 2026-11-15 · Tier: A
     Supports: "Please try the classic mode first"; after changing joystick configuration, disconnect and reconnect the USB cable.

[S50] Joystick Mapping Information for Game Developers — EdgeTX How-To — https://manual.edgetx.org/edgetx-how-to/joystick-mapping-information-for-game-developers
     Published/updated: v2.12 docs · Accessed: 2026-11-15 · Tier: A
     Supports: Default report: 8 analog axes and 24 buttons; "Analog axis have 11 bit resoultion" [sic].

[S51] ExpressLRS Lua script how-to — ExpressLRS project — https://www.expresslrs.org/quick-start/transmitters/lua-howto/
     Published/updated: current 4.x docs · Accessed: 2026-11-15 · Tier: A
     Supports: "BLE Joystick (ESP32 TXes Only)… allows connection to simulators through the bluetooth of your computer."

[S52] The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang — https://oscarliang.com/fpv-simulator/
     Published/updated: 2026-08-29; updated 2026-10-27 · Accessed: 2026-11-15 · Tier: B (reader comments on the page are Tier C)
     Supports: Per-sim recommendations; DRL warning (17 Jan 2026); gamepads not recommended; RC2/RC3 plug-and-play; connection steps; frame rate at or above refresh rate; Mac cable tip; phones; "Is IRL flying harder" factors.

[S53] How to Connect Any Radio to FPV Simulators – Betaflight HID, ELRS Bluetooth & Dongles — Oscar Liang — https://oscarliang.com/betaflight-fc-fpv-simulator/
     Published/updated: 2023-12-29; updated 2026-08-03 · Accessed: 2026-11-15 · Tier: B
     Supports: Flight controller plus receiver as a USB joystick; ExpressLRS Bluetooth; trainer-port dongles.

[S54] FPV camera angle — Oscar Liang — https://oscarliang.com/camera-angle/
     Published/updated: 2026-01-13; updated 2026-10-22 · Accessed: 2026-11-15 · Tier: B
     Supports: Beginners 10–15°, ideal for tiny whoops; 20–35° for general freestyle; "even a 5° increase can dramatically change how fast everything feels".

[S55] How to learn flying FPV drones — Oscar Liang — https://oscarliang.com/learn-flying-fpv-multirotors/
     Published/updated: 2020-05-22; updated 2023-04-12 · Accessed: 2026-11-15 · Tier: B
     Supports: "You can do all the practices we suggested below in a sim"; drill ladder; rates can be matched in sims.

[S56] Common mistakes FPV beginners make — Oscar Liang — https://oscarliang.com/common-mistakes-fpv-beginners/
     Published/updated: updated 2023-05-30 · Accessed: 2026-11-15 · Tier: B
     Supports: Invest "sufficient stick time (e.g. 10+ hours)" in a simulator before flying a real FPV drone.

[S57] Acro vs angle vs horizon modes — Oscar Liang — https://oscarliang.com/acro-angle-horizon-modes/
     Published/updated: 2026-06-12; updated 2026-06-15 · Accessed: 2026-11-15 · Tier: B
     Supports: Learn acro in a simulator; once comfortable, try a real drone and expect crashes; "Do not judge Acro mode by the first few packs."

[S58] Beginner FPV drone bundles — Oscar Liang — https://oscarliang.com/beginner-fpv-drone-bundles/
     Published/updated: 2026-02-13; updated 2026-10-23 · Accessed: 2026-11-15 · Tier: B
     Supports: Better tutorials "only matters in your first few hours"; find a sim you enjoy; favourites Liftoff, Uncrashed and VelociDrone.

[S59] FPV drones guide — UAV Coach — https://uavcoach.com/fpv-drones/
     Published/updated: 2026-06-11 · Accessed: 2026-11-15 · Tier: B
     Supports: Start in a simulator; the goal is muscle memory so first flights "feel familiar instead of overwhelming".

[S60] Mobile operating system market share, India — StatCounter — https://gs.statcounter.com/os-market-share/mobile/india
     Published/updated: October 2026 data · Accessed: 2026-11-15 · Tier: B
     Supports: Android 94.84%, iOS 5.1% of mobile web traffic.

[S61] Desktop operating system market share, India — StatCounter — https://gs.statcounter.com/os-market-share/desktop/india
     Published/updated: October 2026 data · Accessed: 2026-11-15 · Tier: B
     Supports: Windows 81.42%, Linux 12.26%, macOS 3.33% plus OS X 2.59%.

[S62] Champion-level drone racing using deep reinforcement learning — Kaufmann et al., Nature 620 — https://www.nature.com/articles/s41586-023-06419-4
     Published/updated: 2023 · Accessed: 2026-11-15 · Tier: A
     Supports: "Optimizing a policy purely in simulation yields poor performance on physical hardware if the discrepancies between simulation and reality are not mitigated."

[S63] VelociDrone home page — VelociDrone — https://www.velocidrone.com/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (developer claims)
     Supports: "widely regarded as having the best physics of any FPV simulator on the market and the choice of racing simulator for MultiGP".

[S64] Best Free Drone Simulators (PC & Mac) — droneblog (Peter Karanja) — https://www.droneblog.com/best-free-drone-simulators/
     Published/updated: 2022-10-12; updated 2024-05-03 · Accessed: 2026-11-15 · Tier: C (cited only as an example of outdated claims)
     Supports: Presents Tiny Whoop GO as free and recommends DRL for its training.

[S65] DJI Virtual Flight (DJI Avata Simulator) — droneblog (Peter Karanja) — https://www.droneblog.com/dji-virtual-flight-dji-avata-simulator/
     Published/updated: 2023-04-01 · Accessed: 2026-11-15 · Tier: C (example)
     Supports: Calls DJI Virtual Flight "a must-have tool for practice" for the Avata.

[S66] DRL Simulator review — droneblog (Peter Karanja) — https://www.droneblog.com/drl-simulator/
     Published/updated: 2022-03-30 · Accessed: 2026-11-15 · Tier: C (example)
     Supports: "A basic core i5 64-bit laptop with 8GB RAM and a 1TB hard disk is enough to run it comfortably."

[S67] Best drone simulators for PC — droneblog — https://www.droneblog.com/best-drone-simulators-for-pc/
     Published/updated: 2022-11-30; updated 2023-06-24 · Accessed: 2026-11-15 · Tier: C (example)
     Supports: Says VelociDrone needs "a high-performance computer"; calls Tiny Whoop GO free.

[S69] Update 1.7.8 released — LuGus Studios (Steam News RSS feed) — https://store.steampowered.com/feeds/news/app/410340/
     Published/updated: 2026-11-16 · Accessed: 2026-11-27 · Tier: A
     Supports: Update 1.7.8: controller improvements, more calibration options, smoother button mapping, bug fixes. (Same feed lists 1.7.7 on 2026-10-28.)

[S70] webFPV — Steam store (India) and WebFPV home page — https://webfpv.org/
     Published/updated: 2026-11-26 (page modified) · Accessed: 2026-11-27 · Tier: A
     Supports: "Free in a browser now. On Steam 27 November"; Steam edition for Windows, US $9.99; India store search shows ₹509.

[S71] TRYP FPV — Steam appdetails price data (India) — https://store.steampowered.com/api/appdetails?appids=1881200&cc=in
     Published/updated: store data as of 2026-11-27 · Accessed: 2026-11-27 · Tier: A
     Supports: ₹770 list price with 35% discount, ₹500.

[S68] Steam store search results for "fpv" (India store) — Valve — https://store.steampowered.com/api/storesearch/?term=fpv&l=english&cc=IN
     Published/updated: results as of 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: Top results include war-themed titles such as "Ukrainian Fight Drone Simulator", "FPV Kamikaze Drone" and "Remote Reaper: FPV Combat Drone Simulator" alongside Liftoff and Uncrashed.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | No review rounds yet (initial draft, 2026-11-15) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| Liftoff ₹899 on Steam India (K6) | confirmed | none | [S11] |
| Liftoff latest update 1.7.7, 28 Oct 2026 (K6) | outdated | now 1.7.8, 16 Nov 2026 (controller calibration and mapping fixes) | [S69] |
| Liftoff minimum PC and "Intel integrated not supported" (K7) | corrected | Added: Intel Macs need a separate 4 GB card; Liftoff needs a game or radio controller (no keyboard) | [S11] |
| Uncrashed ₹690, GTX 770 minimum (K10) | confirmed | none | [S22] |
| TRYP ₹770, GTX 960 minimum (K11) | corrected | ₹770 is list price; 35% off (₹500) on 27 Nov | [S71] |
| The Zone ₹650, Vega 8 / Iris Plus G7 minimum (K16) | confirmed | none | [S31] |
| Micro Drones ₹730 (K9) | confirmed | none | [S19] |
| DRL ₹349; last post 18 May 2023 (K18) | confirmed | still PROBABLE for the server shutdown; not re-checked | [S29] |
| WebFPV "free", Steam build "listed for Nov 2026" (K17) | corrected | Browser version free; Steam edition (Windows) launches 27 Nov at ₹509 (US $9.99) | [S70] |
| VelociDrone £16.99 and ₹ conversion (K13) | corrected | Price confirmed; ECB rate moved: about ₹2,060 on 26 Nov (was ₹2,118) | [S32][S46] |
| VelociDrone minimum Intel HD 530, 4 GB, 37 GB (K13) | confirmed | none | [S32] |
| VelociDrone Mobile ₹850 Android / ₹799 iOS (K14) | confirmed | none (iOS app now 1.0.21, 13 Oct 2026) | [S36][S37] |
| iPhone: no USB/Bluetooth radios; ELRS 3.4 or Crossfire Wi-Fi (K15) | confirmed | none | [S34] |
| DJI Virtual Flight updates discontinued (K1) | confirmed | none | [S1] |
| DJI Simulator: iPhone only, v1.4.1, camera drones, RC-N2/3 (K2, K3) | confirmed | none | [S4] |
| DJI Goggles 3 does not support simulators (K5) | confirmed | none | [S7] |
| Steam India prices include 18% GST (K19) | confirmed | none | [S44] |
| Steam refund: 14 days, under 2 hours (K21) | confirmed | none | [S43] |
| Steam sales dates (K22) | corrected | Dates right; Black Friday is only a hub page, not a Steam festival | [S45] |
| Steam price is about half the US price (K20) | uncertain | Holds at the 13 Nov rate; at the 26 Nov rate (about ₹92.45 per US$) Liftoff is about 49% | [S46] |
