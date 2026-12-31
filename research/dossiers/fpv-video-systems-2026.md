# Video systems and goggles in 2026: analog, DJI, Walksnail, HDZero and newcomers

- **Topic ID:** fpv-video-systems-2026
- **Part:** D. FPV systems and components
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

Your goggles show what a small camera on the drone sees. A video transmitter (VTX; in digital systems the camera and VTX together are an "air unit") sends the picture to a receiver in the goggles. In 2026 there are three families:

- **Analog** sends the camera's old TV-style signal straight over the air. Cheap, light and quick, but grainy; it fades *gradually* into static as the signal weakens.
- **Compressed digital** (DJI O4, Walksnail Avatar, and budget newcomers such as Walksnail Ascent, BetaFPV ArtLynk and HGLRC Draco) sends a compressed HD picture. Far clearer but slightly slower; when the signal fails, the picture blocks up or freezes.
- **HDZero** is digital *without* compression: fixed, very low delay and analog-like "sparkles". Racers love it.

The systems do not talk to each other, so **the goggles you buy decide which drones you can fly**, and goggles outlive many drones. DJI O4 has the best picture and signal. On 15 November 2026 it was not listed at the Indian retailer Robu.in. Two other Indian shops (Indian Hobby Center, UAVstore.in) list DJI O4 or Goggles 3 pages, but both showed "sold out" on 27 November 2026. DJI FPV hardware is no longer sold new in the US. Robu.in stocks Walksnail Avatar Goggles L (₹33,969, still listed 27 Nov 2026). Goggles X (₹84,049 on 15 Nov) could not be re-confirmed on 27 Nov: UNCERTAIN.

**Analog is not obsolete:** it is still the cheapest way to learn on a tiny whoop.

Two safety rules: **never power a VTX without its antenna**, and **don't let it cook on the bench**. Legal channels and power levels in India are covered in `india-wireless-wpc`.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | DJI O4 Air Unit launch and weight | Launched Jan 2025; 8.2 g with camera (9.2 g with lens mount); 1/2-inch sensor; 23 GB internal storage; 3.7–13.2 V input | VERIFIED | [S2][S4][S6][S7] | 2026-11 |
| K2 | DJI O4 Wide Air Unit launch and weight | Launched late Jun 2026 (firmware dated 2026-06-25); 13.3 g with camera; 159° FOV; 23 GB internal; 3.7–13.2 V | VERIFIED | [S2][S5][S6][S7] | 2026-11 |
| K3 | DJI O4 Air Unit Pro weight and input | 32 g with camera, plus 2 antennas of about 2.1 g each; 7.4–26.4 V (2S–6S); 4 GB internal; microSD up to 512 GB | VERIFIED | [S2] | 2026-11 |
| K4 | DJI's rated minimum latency, O4 / O4 Wide | 20 ms (Goggles 3, Racing Mode, 1080p/100fps); 24 ms (N3); <35 ms (Goggles 2/Integra) | VERIFIED | [S2] | 2026-11 |
| K5 | DJI's rated minimum latency, O4 Pro | 15 ms (Goggles 3, Racing Mode); 19 ms (N3); <30 ms (Goggles 2/Integra) | VERIFIED | [S2] | 2026-11 |
| K6 | Measured end-to-end latency, Oscar Liang's 240 fps camera method (±4 ms) | DJI O4 Wide/Pro + Goggles 3: 28 ms (100 fps), 44 ms (60 fps), 20 ms (Race Mode); Walksnail Avatar + Goggles X (100 fps): 28 ms; analog (Air65 + SKY04X Pro + RapidFire): 20 ms; ArtLynk P1 + VR04 HD: 64–68 ms | PROBABLE | [S17] | 2026-10 |
| K7 | HDZero latency depends on definition | Manufacturer: link <1 ms, "3 ms glass-to-glass sub-frame"; full-frame camera-to-goggle about 14 ms (manufacturer page 14.1 ms; reviewer 14 ms) | VERIFIED | [S35][S41][S44] | 2026-11 |
| K8 | DJI O4 published maximum range by region | O4 and O4 Wide: 10 km (FCC/IC), 6 km (CE/SRRC); O4 Pro: 15 km (FCC), 8 km (CE/SRRC) | VERIFIED | [S2] | 2026-11 |
| K9 | DJI O4 EIRP limits by region | 5.8 GHz: O4 <30 dBm (1 W) FCC (O4 Wide: IC instead of FCC), <14 dBm (25 mW) CE, <30 dBm SRRC; O4 Pro <33 dBm (2 W) FCC; 5.1 GHz <23 dBm (200 mW), listed for CE only | VERIFIED | [S2] | 2026-11 |
| K10 | How DJI sets the region mode | DJI Assistant 2 sets the air unit to the radio mode of the current region automatically; linked goggles and remote update to match | VERIFIED | [S4][S13] | 2026-11 |
| K11 | Which DJI goggles work with O4 air units | Goggles 3 and N3 (with FPV Remote Controller 3); Goggles 2 and Integra (with FPV Remote Controller 2); no third-party goggles | VERIFIED | [S2][S3] | 2026-11 |
| K12 | DJI Racing Mode needs Goggles 3 or N3 | Fixed 1080p/100fps (4:3), manual channels only (up to 8, varies by region), anti-interference off | VERIFIED | [S4] | 2025-01 |
| K13 | DJI Goggles N3 cannot fly the O3 Air Unit | O3 works with Goggles 3, Integra, Goggles 2 and FPV Goggles V2 | VERIFIED | [S13][S1] | 2026-11 |
| K14 | DJI goggles cannot show analog or other systems | Goggles 3 FAQ: no analog; none of G3, N3, G2 or Integra has HDMI input or analog support | VERIFIED | [S10][S16] | 2026-11 |
| K15 | DJI FPV hardware is not sold new in the US in 2026 | FCC Covered List from 22 Dec 2025; O4 Wide not sold or serviced in the US or Puerto Rico; DJI's US store showed O4 and O4 Pro out of stock and Goggles 3 "discontinued" | VERIFIED | [S1][S3][S6][S14] | 2026-11-15 |
| K16 | Walksnail Ascent cannot work with Avatar | Separate system launched Nov 2025; Caddx says Ascent goggles and the Lite+ VTX are not compatible with Avatar | VERIFIED | [S1][S29][S30][S31] | 2026-11 |
| K17 | Walksnail Ascent specifications | Goggles US$149 (average 32 ms, 1080p60, >4 km); Lite+ kit US$39.99 (10.5 g, average 35 ms, 500 mW, no onboard recording) | VERIFIED | [S29][S30] | 2026-11 |
| K18 | Walksnail Avatar latency and goggles | Average 22 ms claimed; Goggles X US$459 (290 g, 100 Hz OLED, HDMI in/out, AV in); Goggles L US$199.99 (60 Hz, no HDMI in, no analog) | VERIFIED | [S25][S33][S16] | 2026-11 |
| K19 | HDZero Goggle 2 (2025) | US$699.99; built-in analog receiver plus module bay; HDMI in/out; 1080p 90 Hz OLED, 46° FOV; open-source firmware support merged Jul–Aug 2025 | VERIFIED | [S35][S36][S43][S16] | 2026-11 |
| K20 | HDZero VTX weights and power | Whoop V2 5.3 g, Race V3 5.5 g, ECO 4.5 g, Freestyle V2 22.3 g; 25 or 200 mW (Freestyle V2: 500/900 mW only with an amateur-licence unlock) | VERIFIED | [S37] | 2026-11 |
| K21 | BetaFPV ArtLynk P1 specifications | 6.8 g; about 60 ms claimed (64–68 ms measured); ≤200 mW (FCC), <25 mW (CE); US$37.99; VR04 HD goggles US$148.99 | VERIFIED | [S45][S46][S18] | 2026-11 |
| K22 | HGLRC Draco status | Artosyn-based system on sale since Mar 2026: A1 Lite+ US$92.99, A1 Pro US$149.99, A2 Pro US$169.99, ground unit US$149.99; no independent latency figure found | PROBABLE | [S49][S19][S1] | 2026-11 |
| K23 | OpenIPC latency | Glass-to-glass about 26–67 ms with a dedicated ground station; 45–65 ms with goggles that have a built-in receiver (user-reported, not measured by OpenIPC) | COMMUNITY | [S21][S20] | 2026-11 |
| K24 | Analog latency varies with the camera | End-to-end typically 10–20 ms; the camera alone ranges from 4 to 50 ms | PROBABLE | [S1][S17][S23] | 2026-10 |
| K25 | VTX safety: never power without an antenna | With no antenna the RF energy has nowhere to go; heat builds in the transmitter and can damage it | PROBABLE | [S22][S38] | 2024-05 |
| K26 | O4 bench standby time at 25 °C (ground low-power mode) | O4 and O4 Wide: about 2.5–3 min; O4 Pro: up to 20 min; above 25 °C ambient, DJI advises external cooling | VERIFIED | [S3][S4] | 2026-11 |
| K27 | India shelf check, Robu.in, prices include GST | Walksnail Goggles X ₹84,049 and Goggles L ₹33,969 in stock; DJI Goggles 2 ₹72,479 and Integra ₹58,599 out of stock; no DJI O4, Goggles 3 or N3 listings (single-retailer snapshot). Re-check 27 Nov: Goggles L, Goggles 2 and Integra prices unchanged; Goggles X not re-confirmed (UNCERTAIN); other Indian shops list O4 (₹16,499, sold out) and Goggles 3 (out of stock) [S63][S64] | PROBABLE | [S52][S53][S63][S64] | 2026-11-27 |
| K28 | Indian retail price versus US list price | 10 goggles at Robu.in cost 1.56–1.94× (median 1.76×) the US list price converted at ₹94.20/US$ (derived ratio) | PROBABLE | [S52][S56][S14][S16][S25] | 2026-11-15 |
| K29 | HDZero has no listed Indian dealer | HDZero's authorised-dealer page lists no dealer in India | VERIFIED | [S42] | 2026-11-15 |

## 3. Detailed findings

### 3.0 A thirty-second glossary

- **Camera and VTX / air unit.** The camera makes the picture and the video transmitter (VTX) radios it down. Digital systems sell the two as a matched "air unit" [S1].
- **Goggles or VRX.** The goggles contain the video receiver (VRX) and the screen. Some systems also sell a stand-alone receiver with HDMI output that can feed other goggles [S1][S16].
- **Slim versus box goggles.** Slim (binocular) goggles have two small screens, adjustable eye spacing (IPD) and a premium price, typically US$500–800. Box goggles have one larger LCD. They are cheaper, often roomier for spectacles and usually lower in image quality [S16].
- **Latency.** The delay from something happening in front of the lens to you seeing it on the goggle screen ("glass-to-glass") [S17].
- **DVR.** Recording, inside the goggles, of what you saw on screen. It is different from onboard HD recording on the drone [S16].
- **OSD.** On-screen display: battery voltage, timer and warnings drawn over the video [S51].
- **EIRP, dBm and mW.** Radiated power. Each +3 dB doubles the power, and 14 dBm ≈ 25 mW, 23 dBm ≈ 200 mW, 30 dBm = 1 W, 33 dBm ≈ 2 W. (Arithmetic: P(mW) = 10^(dBm/10).)

### 3.1 How do analog and digital video differ physically, and what does that mean for latency and breakup?

**Analog** systems transmit the camera's CVBS signal, which is ordinary PAL or NTSC composite video, on channels in the 5.8 GHz band [S50]. HDZero's technical notes make the same distinction: what makes a link "analog" or "digital" is its base-band modulation, and analog FPV uses traditional CVBS (NTSC/PAL) modulation [S41]. Nothing is compressed or packetised, so the radio adds essentially no buffering delay. An analog channel occupies about 30 MHz [S24].

Most of an analog system's latency comes from the camera's image processing and from the goggles' display. Analog cameras alone range from about 4 ms to 50 ms [S17][S23], and Oscar Liang puts analog end-to-end latency at "around 10–20 ms" [S1].

As the signal weakens, noise is simply added to the picture, so the image degrades gradually into static. If the timing (sync) pulses are lost, the picture rolls or tears. Premium receivers rebuild sync pulses and blend the two diversity antennas' feeds to hide this [S16]. That gradual fade is the famous analog "early warning": you see it getting worse before it fails.

**Compressed digital** systems (DJI, Walksnail, the Artosyn group, OpenIPC) run the picture through a video encoder (H.264 or H.265) and send the data with OFDM digital modulation [S41][S25][S6]. Compression creates three behaviours a beginner should understand:

1. **Frame-based delay.** The receiver must collect and decode compressed frames before showing them. Higher frame rates cut the delay: one frame lasts 10 ms at 100 fps and 16.7 ms at 60 fps (1000/fps). Oscar Liang measured the same DJI O4 setup at 28 ms in 100 fps mode and 44 ms in 60 fps mode [S17].
2. **Errors spread.** Compressed streams use prediction between frames, so a transmission error can corrupt a whole region of the picture. When the scene changes fast the data rate jumps, and errors make the whole image blocky or blurry [S41]. HDZero is the manufacturer making this argument, so treat its framing as interested, but it matches reviewers' descriptions below.
3. **The "cliff".** A compressed link stays clean until the signal crosses a threshold, then fails abruptly to blocks, a freeze or a black screen [S41][S60].

DJI and Walksnail soften the cliff with a **two-way link**: the goggles ask for lost or corrupted packets to be sent again. That makes the picture far more robust to interference, but latency rises when the signal is weak [S1][S61].

**HDZero** is digital but **uncompressed**. It maps the video data directly onto the OFDM signal, a technique HDZero calls joint source-channel coding [S41]. The consequences are a fixed latency that does not change with signal strength (about 3 µs extra per km of distance), errors confined to individual pixels ("sparkles"), and a gradual, analog-like roll-off instead of a cliff [S41][S1]. Betaflight's documentation describes HDZero as a one-way digital system that continues earlier analog techniques and shares analog's Raceband channels [S50].

**What this means for a pilot.** Analog and HDZero give the lowest and most *consistent* latency, which is why racers prefer them [S1]. DJI and Walksnail trade roughly 10–20 ms more delay for a much clearer, more interference-resistant picture. The extra delay is "very flyable" for freestyle and cinematic pilots, and matters mainly to competitive racers [S1].

To make the numbers concrete: at 60 km/h a drone moves 16.7 m/s, so 28 ms of latency means about 0.5 m travelled "blind", and 66 ms means about 1.1 m. That is why Oscar Liang found ArtLynk's 60+ ms forced him to slow down when flying through gaps [S18].

### 3.2 What are latency, range, weight and price for DJI O4, O4 Pro and O4 Wide, Walksnail Avatar and Ascent, HDZero, ArtLynk P1, HGLRC Draco, OpenIPC and analog?

**DJI O4 family (the benchmark).**
- *Line-up.* The O4 Air Unit (Jan 2025), the O4 Air Unit Pro (Jan 2025) and the O4 Wide (late Jun 2026, with the same 1/2-inch sensor as the O4 but a 159° lens) [S2][S6][S7]. DJI's FAQ calls the Wide "an upgrade to DJI O4 Air Unit" aimed at beginners and freestyle [S3]. DroneDJ reported the Wide joins the family rather than replacing anything [S7], but Oscar Liang's October 2026 overview names only the O4 Pro and O4 Wide as DJI's current air units [S1]. Whether the standard O4 is being phased out is unconfirmed (§7).
- *Live view.* 1080p at 30/50/60/100 fps. Racing Mode fixes 1080p/100fps in 4:3, allows manual channels only (up to 8 racing channels, varying by region), switches off anti-interference and lowers the bitrate to cut delay [S2][S4].
- *Latency.* The rated "as low as" figures are in K4 and K5. They are best cases measured in clean open air [S2]. Measured figures are in K6 [S17].
- *Range.* See K8. DJI also imposes a hard distance cap (about 26 km for O4 with Goggles 3) that almost no beginner will reach [S1].
- *Weight and power input.* See K1–K3.
- *Onboard recording.* O4 and O4 Wide record 4K/60 to 23 GB of internal storage. The O4 Pro records up to 4K/120 to microSD [S2]. Recording settings belong to `hd-cameras-and-stabilisation`.
- *Price, US list on DJI's store (15 Nov 2026).* O4 US$109, O4 Pro US$229 [S14]. Oscar Liang gives US$130–160 for the O4 Wide [S1].
- *US status.* The FCC added DJI to its Covered List on 22 Dec 2025, blocking new equipment authorisations [S6]. DJI's own FAQ says the O4 Wide is not sold in the US or Puerto Rico and has no after-sales service there [S3]. Its spec sheet rates the Wide against Canada's IC standard where the other models show FCC [S2]. DJI's US store listed the O4 and O4 Pro as out of stock and the Goggles 3 as "Discontinued" on 15 Nov 2026 [S14]. Oscar Liang states DJI FPV is "not available in the US from 2026; other regions are not affected" [S1]. Previously authorised units remain legal to use in the US [S6]. DroneXL's running tracker lists the O4 Wide as a launch that skipped the US [S58]. **For India this matters mainly because "ask a friend in the US to bring DJI FPV gear" no longer works** (see `buying-abroad-friend-import`).

**Walksnail Avatar (the established DJI alternative).** Caddx makes it.
- *Latency.* Caddx quotes an average of 22 ms at 1080p/100fps with H.265 [S25]. Oscar Liang measured 28 ms with Goggles X at 100 fps [S17].
- *Range.* The Goggles X spec says ">4 km", while the marketing claims up to 10 km depending on environment [S25]. The 2026 GT2 long-range kit (52 g, US$169) claims 20 km [S28].
- *Air units, from small to large:*
  - Mini 1S Lite kit: about 8.6 g by its spec table (6.8 g VTX + 1.8 g camera; the marketing says 7.8 g), up to 500 mW, 8 GB recording, US$89 [S26].
  - Pro kit: 15.4 g, 2S–6S, US$159 [S27].
  - Moonlight kit: 38.5 g without antenna, records 4K/60 to microSD, US$178 [S34].
- *Goggles.* See K18 [S25][S33].
- *Recording and OSD.* Many Avatar VTXs record 1080p to 8 or 32 GB of internal flash, and Betaflight's coloured OSD is fully supported [S50]. Moonlight and GT2 record to microSD [S34][S28].
- *Weaknesses.* Image quality sits a notch below DJI, some promised features are unfinished, and firmware updates need adapters that changed between hardware revisions [S1].

**Walksnail Ascent (Caddx's budget system, Nov 2025).** It shares the brand name but **is not cross-compatible with Avatar** [S1][S29][S30].
- *Goggles.* US$149: 4.5-inch 1080p 60 Hz LCD, average 32 ms, maximum bitrate 25 Mbps, >4 km, 2S–6S, DVR to 256 GB [S29].
- *Lite+ air unit.* US$39.99: 10.5 g in total (the VTX is 2.75 g without its cover), average 35 ms, up to 500 mW, no onboard storage. Its 8 km figure was measured one-way on a fixed-wing in ideal conditions [S30].
- *Receivers.* The Ascent VRX (US$99, Jan 2026) and VRX Pro (US$149, Aug 2026) output HDMI to other goggles [S31][S30].
- *Verdict.* Oscar Liang judges Ascent's image quality noticeably worse, its range limited and its latency higher than even Avatar's. Price is its only real advantage today [S1].

**HDZero (racing-first).**
- *Latency.* See K7 [S35][S41][S44].
- *Modes.* 1080p30, 720p60, 540p90 and 540p60 [S35].
- *Current VTXs.* See K20. Prices: Whoop V2 VTX US$54.99, Race V3 US$69.99, Freestyle V2 US$99.99 [S36][S37]. HDZero VTXs have no onboard recording in their published specifications; recording happens in the goggles' DVR [S37][S35].
- *Range.* HDZero claims line-of-sight range up to 7.3 km [S41]. Oscar Liang calls its range and penetration comparable to analog and its interference handling weaker than DJI or Walksnail [S1].
- *Goggles.* Goggle 2 (US$699.99) and BoxPro/BoxPro+ (US$324.99) [S36]. The original Goggle is no longer in HDZero's shop (Nov 2026) [S36].
- *Verdict.* Excellent fixed latency and good low light, but lower image quality than DJI or Walksnail and "debatable value for non-racing use" [S1].

**BetaFPV ArtLynk P1 (Artosyn chipset, Dec 2025).**
- *Air unit.* 6.8 g, 1080p60, about 60 ms claimed, ">5 km" at 200 mW, US$37.99 [S45]. It uses a 6-pin plug with the same pinout as DJI air units but takes only 5 V, while DJI units accept higher voltages. Check the voltage on the flight controller's plug before connecting it [S18].
- *Measured.* Oscar Liang measured 64–68 ms with VR04 HD goggles and 68–80 ms through the P1 receiver into Skyzone goggles [S17]. He flew more than 500 m on a kit rated for 400 m [S18].
- *Goggles.* The only dedicated goggles are the VR04 HD box goggles (4.5-inch 1080p LCD, glasses-friendly, 1080p60 DVR; US$148.99, Pro US$158.99) [S46]. A tiny-whoop flight controller with the P1 built in (Matrix 1S AIO) appeared in Aug 2026 [S1][S62].
- *Verdict.* A big image upgrade over analog at analog-like prices, but its latency makes it better for cruising than for gaps or racing [S18].

**HGLRC Draco (Artosyn, Mar 2026).** HGLRC sells the A1 Lite+ (US$92.99), A1 Pro (US$149.99), A2 Pro night-vision (US$169.99) and a ground unit (US$149.99) as a "Dual 1W" HD system [S49]. Oscar Liang's cost table puts Draco at about US$120 for camera and VTX plus US$190 for the receiver [S1].

BetaFPV says its ArtLynk gear on firmware V2.0.5 or later works with third-party ArtLynk-protocol equipment "such as HGLRC Draco" [S45]. Oscar Liang notes that cross-compatibility among Artosyn systems is on paper only so far [S19]. **No independent Draco latency, weight or range measurement was found.**

**OpenIPC (open source).**
- *What it is.* Firmware that turns supported IP-camera boards plus commodity Realtek Wi-Fi adapters into a video link. The receiver can be a dedicated ground station, a PC or a phone [S21].
- *Latency.* User-reported glass-to-glass figures are in K23; phones and PCs are slower, at 50–100 ms [S21].
- *Reviewer view.* Oscar Liang's 2024 test found breakup, a bitrate of about 4 Mbps at 720p and a real setup hurdle [S20]. In October 2026 he still judges it "not ready for mainstream FPV users" [S1].
- *Legal note.* OpenIPC runs on Wi-Fi-band hardware. Whether a given setup is lawful in India is for `india-wireless-wpc`.

**Analog.**
- *Hardware.* VTXs range from 0.6 g (BetaFPV Air VTX, 25 mW, US$11.99) through camera-plus-VTX all-in-ones (BetaFPV C04, 4.14 g with antenna) to multi-watt long-range units [S48][S22]. Oscar Liang says analog VTXs reach 10 W, "though higher power levels may not be legal in many regions" [S1].
- *Range.* With a good antenna setup, 25 mW can exceed 1 km and 400 mW about 4 km in ideal conditions [S22].
- *Price.* About US$30–80 for camera and VTX and US$80–500 for goggles [S1].
- *Strengths.* No ecosystem lock-in, the simplest setup, and anyone nearby can watch your feed [S1].

### 3.3 Which air units pair with which goggles, and which goggles are discontinued?

The full matrix is Table 4.3. This topic is its single owner, and `ecosystem-compatibility-lock-in` reuses it. The rules in one breath:

- **DJI goggles show only DJI.** There is no analog, no HDMI input and no third-party air unit [S3][S10][S16].
- **O4 air units fly with Goggles 3, N3, Goggles 2 and Integra.** On Goggles 2 and Integra you lose Racing Mode and the 60 MHz channel mode, and latency is higher [S2][S4][S15].
- **The O3 flies with Goggles 3, 2, Integra and FPV Goggles V2, but not with N3** [S13][S1].
- **The first-generation "Air Unit Lite" class (Caddx Vista, RunCam Link)** works with FPV Goggles V1/V2, Goggles 2 and Integra, but not with Goggles 3 or N3. The firmware update that lets one of these units work with Goggles 2 stops it working with V1/V2 goggles [S15][S1][S50]. Whether the full-size original DJI FPV Air Unit works with Goggles 2 or Integra was not verified.
- **Walksnail Avatar air units** work with Goggles X, Goggles L and the Avatar VRX [S25][S33].
- **Walksnail Ascent** works only with Ascent goggles or the Ascent VRX [S29][S30].
- **HDZero air units** work only with HDZero receivers: Goggle 1 and 2, BoxPro, the VRX module, the Monitor and the Event VRX [S36][S40].
- **Artosyn systems** pair within the brand, and possibly across brands after updates (unproven) [S45][S19].
- **Any analog VTX** works with any analog receiver on the same channel [S50].
- **HDMI is the bridge.** Walksnail, HDZero, Ascent and ArtLynk all sell receivers with HDMI output for HDMI-input goggles such as Skyzone, HDZero or Walksnail X, at a latency penalty that depends on the goggles [S16][S1].

**Discontinued or end-of-sale goggles (as of 15 Nov 2026):**
- **DJI FPV Goggles V2:** discontinued in 2024 [S16].
- **DJI Goggles 2 and Integra:** marked "Discontinued" on DJI's US store [S14] and out of stock at Robu.in [S52]. Oscar Liang suggests Goggles 2 mainly at a discount or second-hand [S1]. Both still received bug-fix firmware on 23 Oct 2026 [S8], so owners are not stranded. *Global* end-of-sale is not confirmed by DJI.
- **DJI Goggles 3:** shown as "Discontinued" on the US store only [S14]. It remains current elsewhere: Oscar Liang recommends it in Oct 2026 and DJI shipped firmware on 23 Oct 2026 [S1][S8].
- **Original Walksnail Avatar HD Goggles (V1):** absent from Caddx's catalogue and out of stock at Robu.in [S31][S52]. Probably discontinued.
- **HDZero Goggle 1:** superseded by Goggle 2 in HDZero's shop [S36].
- **HDZero VTXs:** the Whoop, Whoop Lite, Race V1/V2 and Freestyle V1 are listed as discontinued [S37].

### 3.4 What do DJI's region modes change technically (power, range, bands)?

DJI publishes separate limits for FCC (US), CE (Europe), SRRC (China), MIC (Japan) and, for the O4 Wide, IC (Canada) [S2][S9][S11]. The region mode changes five things.

1. **Maximum power per band.** At 5.8 GHz the O4's EIRP cap is under 30 dBm (1 W) in FCC mode but under 14 dBm (25 mW) in CE mode, a 40-fold difference. The O4 Pro goes to under 33 dBm (about 2 W) in FCC mode [S2]. The manual's selectable levels are 25, 50, 100, 200, 400 and 700 mW (O4), plus 1200 mW (O4 Pro). "As regulations vary by country and region, the available transmission power levels are different" [S4].
2. **Which bands are used.** In auto mode the link can pick channels in 5.170–5.250 GHz or 5.725–5.850 GHz [S4]. The air units list 5.1 GHz power only under CE (under 23 dBm, about 200 mW) [S2]. DJI warns that some countries ban 5.1 GHz, 5.8 GHz or both, and that some allow 5.1 GHz only indoors [S9].
3. **Published range.** O4: 10 km (FCC) versus 6 km (CE). O4 Pro: 15 km versus 8 km [S2]. A rough cross-check, idealised and not DJI's method: free-space range grows with the square root of power, so 1 W versus 200 mW would predict √5 ≈ 2.2× the range. DJI's own ratios are 1.7–1.9×.
4. **Racing channels.** "Due to regulatory restrictions, the maximum number of supported racing channels varies by country and region" [S4].
5. **How the region is set.** The region is automatic, not a menu choice. DJI Assistant 2 sets the air unit to "the radio mode of the current region", and linked goggles and remotes follow [S4][S13].

**What DJI applies in India, and whether any DJI mode or community "region unlock" is lawful there, is not established here.** Both belong to `india-wireless-wpc`.

### 3.5 Which goggles accept analog modules or record DVR?

- **Analog receiver modules (module bay).**
  - Built in or included: Skyzone SKY04X Pro and 04O Pro (SteadyView receiver included), HDZero Goggle 2 (built-in receiver plus a side bay), Fat Shark HDO+ and Orqa FPV.One (bay, receiver module not included) [S16][S35].
  - Walksnail Goggles X takes analog through its AV input. Units bought after Oct 2024 need the separately sold Extension Board (US$25.99) as the analog bay, plus an analog module [S32][S25].
  - Box goggles (Cobra X/SD, EV800D, VR02–VR04) have fixed built-in receivers rather than bays [S16][S47].
  - **No analog at all:** DJI Goggles 3, N3, 2 and Integra, Walksnail Goggles L, Walksnail Ascent goggles and BetaFPV VR04 HD [S10][S16][S29][S46].
- **DVR (recording what you see).**
  - DJI Goggles 3 and N3 record 1920×1080 at up to 60 fps, OSD included [S10][S12].
  - Walksnail X and L, Ascent goggles, HDZero Goggle 2 (H.265, on HDZero, analog and HDMI inputs), Skyzone 04X/04O/Cobra and EV800D all record [S16][S29][S35][S44].
  - Budget analog VR04 records only 480p/30 [S47]. BetaFPV VR02 has no DVR [S16].
  - **DVR records the breakup as well.** For scenic footage you want onboard recording (DJI O4 or Walksnail) or an action camera (`hd-cameras-and-stabilisation`).

### 3.6 VTX practicals: heat, antenna, pit mode and OSD essentials

- **Never power a VTX or air unit without an antenna.** With no antenna the RF energy has nowhere to go and heat builds up in the transmitter [S22]. HDZero adds that RF reflected back into the transmitter from nearby carbon fibre or circuit boards can damage the power amplifier, so it asks for at least 5 mm of clearance [S38]. DJI asks for the antenna to sit at least 5 cm from the module, camera, metal and carbon, sticking out of the frame [S4].
  - *U.FL connectors* (the tiny snap-on antenna plugs) are fragile; HDZero says to treat them "as if it's made of glass" and to strain-relieve the cable [S38].
  - *Power supply:* a 200 mW HDZero VTX draws about 5 W and a Freestyle VTX up to 15 W, which some flight-controller power regulators cannot supply. Noisy power shows up as video noise when you throttle up; a large capacitor across the battery leads helps [S39].
- **Heat.** Bench time is the danger, because in flight the propeller airflow cools the unit.
  - DJI O4 and O4 Wide manage only about 2.5–3 minutes of ground standby at 25 °C even in low-power mode, while the O4 Pro manages 20 minutes [S3][S4]. The older O3 dropped from 8 minutes at 25 °C to 5 minutes at 35 °C [S13].
  - When an O4 overheats in flight, recording stops and the bitrate falls (to a 50 Mbps maximum) [S3].
  - DJI rates the air units and goggles for −10 to 40 °C [S2][S9]. Above 25 °C ambient it recommends extra cooling [S3].
  - HDZero VTXs stay hot even in 0.1 mW pit mode, so HDZero suggests 0 mW when idle [S38]. An overheated ArtLynk VTX may not reconnect until power-cycled [S18].
  - Practical rule for Indian conditions: plug in only when ready to fly, point a fan at the quad on the bench, and never leave it powered in the sun.
- **Pit mode and low-power modes** let you power up without blasting other pilots.
  - HDZero: P1MW (0.1 mW), 0MW (off) and LP_MODE (25 mW until armed) [S38].
  - Typical analog VTXs: a pit mode with about 2–3 m range, or "RCE" (pit on boot, then 25 mW). Betaflight can put the VTX into pit mode from a radio switch [S48][S22].
  - DJI air units sit in an automatic ground low-power mode until take-off [S4].
- **VTX control.** Analog VTXs are set from Betaflight through SmartAudio or Tramp, which need a "VTX table", or through MSP. An ExpressLRS backpack can set the goggles' channel to match [S50].
- **OSD essentials.**
  - Analog: a chip on the flight controller (AT7456/MAX7456) burns text into the video, and the OSD format must match the camera's PAL or NTSC [S50][S51].
  - Digital: the flight controller sends OSD data over a serial port using MSP DisplayPort ("Canvas mode" in DJI and Walksnail). The goggles draw it on a 53×20 HD grid [S50][S51].
  - DJI O4 needs Betaflight 4.3 or later; with Configurator 4.4 or later you just set the port to MSP + DisplayPort [S4]. HDZero needs Betaflight 4.4 or later and no longer supports SmartAudio [S38].
  - The OSD fields a beginner must have are battery voltage, link quality or RSSI, a flight timer and Betaflight's warnings element; post-flight statistics are optional [S51]. That list is our recommendation, built on Betaflight's warnings and alarms features.

### 3.7 What should a scenic beginner choose, and is analog obsolete?

**Is analog obsolete? No.**
- Oscar Liang's October 2026 picks still name analog the best choice for tiny whoops, the cheapest proven option and, with HDZero, the racing choice [S1].
- Manufacturers kept releasing analog gear in 2026, for example BetaFPV's 0.6 g Air VTX (Aug 2026) and its re-listed VR04 analog goggles (Feb 2026) [S48][S47][S62].
- Flagship digital goggles keep analog receivers: HDZero Goggle 2 has one built in, and Walksnail Goggles X takes one via its bay [S35][S32].
- In India, analog goggles are what is reliably in stock: Skyzone Cobra SD ₹27,489, Cobra X ₹37,529, SKY04O Pro ₹58,849 and Eachine EV800 ₹11,049 at Robu.in on 15 Nov 2026 [S52].

**But analog is a poor final tool for the scenic dream.** Its picture is "like watching a TV from the 70s" [S1], and goggle DVR footage is not film-grade.

**Recommendation for a scenic beginner in India (as of Nov 2026).** This is our synthesis, not a quoted source. Paths P1–P3 are the guardians' canonical paths.

1. **Buy the goggles once, for the system you will keep.** Goggles are the long-term asset; air units are per-drone [S1][S16]. For scenic flying, image quality and penetration behind trees and ridges matter more than the last 10 ms of latency [S1].
2. **If DJI O4 gear can be bought lawfully in India with a GST invoice and usable warranty, DJI is the strongest scenic choice.** Pair Goggles N3 (US$229 list; wearable over glasses; 60 Hz) [S14][S11][S12], or Goggles 3 (US$499 list; 100 Hz; lowest latency) [S14][S9], with an O4 Wide (wider view, 13.3 g, for 2–3-inch micros) or an O4 Pro (best image, 3-inch and larger frames) [S2][S1][S3]. On 15 Nov 2026 none of these were listed at Robu.in [S52][S53], and Reliance Digital's catalogue had DJI cameras but no FPV goggles or air units [S55]. On 27 Nov 2026 Indian Hobby Center listed the O4 at ₹16,499 (taxes included) and UAVstore.in listed Goggles 3, but both showed sold out, so stock is the problem, not just listing [S63][S64]. A search snippet quoted ₹46,999 for Goggles 3 at UAVstore.in, but the page price could not be confirmed: UNCERTAIN, and well below the indicative range in Table 4.4. Availability through DJI channels in India is for `goggle-drones-and-dji-route`, import rules for `india-import-customs`, and the legality of the region mode for `india-wireless-wpc`.
3. **Otherwise, Walksnail Avatar is the digital system you can buy off an Indian shelf today.**
   - *Goggles L* (₹33,969, in stock): the budget choice. Expect 60 Hz (about 10 ms more delay than Goggles X at 100 fps) and no analog support [S52][S16].
   - *Goggles X* (₹84,049, in stock): OLED, HDMI input, and analog via the add-on bay [S52][S25][S32].
   - Avatar air units also record onboard [S50]. Robu's warranty on Goggles X is 3 months, against Caddx's 2-year limited warranty when bought direct [S52][S25].
4. **For the cheapest path (P1, an analog whoop):** analog box goggles in the ₹11,000–27,500 range (EV800-class to Cobra SD) are in stock in India and teach flying perfectly well [S52]. Budget for buying digital goggles later if your goal is scenic film; the analog set stays useful for indoor whoops and as spectator goggles [S1].
5. **Not recommended as a scenic beginner's main system:**
   - HDZero: racing-oriented, weaker interference handling, US$699.99 goggles and no Indian dealer [S1][S36][S42].
   - ArtLynk and Ascent: cheap, but 32–68 ms of latency, small ecosystems and nothing found in Indian retail [S17][S29][S52].
   - Draco: no independent tests found [S19].
   - OpenIPC: DIY and not yet mainstream [S1][S20].

## 4. Data tables

### 4.1 System comparison (as of 2026-11-15)

| System | Example air unit (weight) | Latency: maker's figure | Latency: measured or reported (Oscar Liang ±4 ms [S17] unless noted) | Range (maker) | How it breaks up | Onboard recording | US list price (air unit / goggles) |
|---|---|---|---|---|---|---|---|
| DJI O4 | O4 8.2 g; O4 Wide 13.3 g; O4 Pro 32 g [S2] | 20 ms (Pro 15 ms), G3 Racing Mode [S2] | 20 ms Race / 28 ms 100 fps / 44 ms 60 fps | 10 km FCC / 6 km CE (Pro 15/8 km) [S2] | Most robust; latency rises, then blocks and freezes [S1][S60] | Yes, 4K (23 GB internal; Pro microSD) [S2] | $109 (O4), $229 (Pro), $130–160 (Wide) / $229 (N3), $499 (G3) [S14][S1] |
| Walksnail Avatar | Mini 1S Lite ≈8.6 g; Pro kit 15.4 g; Moonlight 38.5 g [S26][S27][S34] | 22 ms average [S25] | 28 ms (Goggles X, 100 fps) | >4 km spec; GT2 kit claims 20 km [S25][S28] | Like DJI: latency varies, blocks when weak [S61] | Yes, many VTXs (8/32 GB; Moonlight and GT2 microSD) [S50][S34][S28] | $89–178 / $199.99 (L), $459 (X) [S26][S27][S34][S33][S25] |
| Walksnail Ascent | Lite+ 10.5 g [S30] | 32–35 ms average [S29][S30] | Not measured; "higher than Avatar" [S1] | >4 km (goggles); 8 km fixed-wing ideal [S29][S30] | Digital, compressed (not tested here) | No (goggles DVR only) [S30] | $35.99–39.99 / $149 [S31][S30][S29] |
| HDZero | Whoop V2 5.3 g; Race V3 5.5 g; Freestyle V2 22.3 g [S37] | <1 ms link; 3 ms sub-frame; 14.1 ms full frame [S41][S35] | Reviewer: 14 ms full-frame, 1 ms first pixel [S44] | LOS up to 7.3 km [S41] | Sparkles and static, fixed latency, no cliff [S41][S1] | No (goggles DVR) [S37] | $54.99–99.99 / $699.99 (G2), $324.99 (BoxPro) [S36] |
| BetaFPV ArtLynk P1 | 6.8 g [S45] | About 60 ms [S45] | 64–68 ms (VR04 HD); 68–80 ms via VRX | >5 km at 200 mW [S45] | Yellow/red edge warning when weak [S18] | No (goggles DVR 1080p60) [S18] | $37.99 / $148.99 [S45][S46] |
| HGLRC Draco | Not published in page text | Not found | Not found | Not found ("Dual 1W" in product title) [S49] | Not found | Not found | $92.99–169.99 / $149.99 ground unit [S49] |
| OpenIPC | Varies by camera board | From about 30 ms [S21] | Users report 26–67 ms (dedicated ground station) [S21] | Depends on Wi-Fi adapter [S20] | Glitching and dropped frames (2024 test) [S20] | Varies | Varies [S1] |
| Analog | VTX 0.6 g (25 mW) up; AIO camera+VTX 4.14 g [S48] | None published [S23] | 20 ms (Air65 + SKY04X Pro + RapidFire) | 25 mW >1 km; 400 mW ≈4 km ideal [S22] | Gradual static, rolling on sync loss [S16] | No (goggles DVR) | $30–80 / $80–500 [S1] |

### 4.2 Goggles at a glance (15 Nov 2026)

| Goggles | Display, refresh, FOV | Weight | Analog? | HDMI in? | DVR | US list | India (Robu.in, incl. GST) | Status |
|---|---|---|---|---|---|---|---|---|
| DJI Goggles 3 | micro-OLED 1080p, 100 Hz, 44°; diopter −6 to +2 [S9][S8] | 470 g [S9] | No [S10] | No [S16] | 1080p 50–60 fps [S10] | $499 [S14] | Not listed [S52] | Current; "Discontinued" on US store only [S14][S8] |
| DJI Goggles N3 | single 3.5-inch 1080p, 60 Hz, 54°; wear glasses [S11] | 536 g [S11] | No | No [S12] | 1080p ≤60 fps [S12] | $229 [S14][S57] | Not listed [S52] | Current [S8] |
| DJI Goggles 2 | OLED 100 Hz, 51° [S16] | 290 g without battery [S16] | No | No | Yes | $449 [S14] | ₹72,479, out of stock | End of sale in US; firmware Oct 2026 [S14][S8] |
| DJI Goggles Integra | OLED 100 Hz, 44°; lens inserts [S16] | 410 g [S16] | No | No | Yes | $349 [S14] | ₹58,599, out of stock | As Goggles 2 [S14][S8] |
| Walksnail Goggles X | OLED 1080p, 100 Hz, 50° [S25] | 290 g [S25] | Via AV in + extension bay [S32] | Yes [S25] | Yes | $459 [S25] | ₹84,049, in stock | Current |
| Walksnail Goggles L | LCD 1080p, 60 Hz, 75° [S16] | 350 g [S16] | No | No | Yes [S33] | $199.99 [S33] | ₹33,969, in stock | Current |
| Walksnail Ascent | 4.5-inch LCD 1080p, 60 Hz, 58° [S29] | n/a | No | n/a | Yes, to 256 GB [S29] | $149 [S29] | Not listed | Current (Nov 2025) |
| HDZero Goggle 2 | OLED 1080p, 90 Hz, 46° [S35] | n/a | Built-in plus bay [S35] | Yes (in/out) [S35] | H.265, all inputs [S35][S44] | $699.99 [S36] | Not listed; no Indian dealer [S42] | Current (2025) |
| HDZero BoxPro/BoxPro+ | LCD 100 Hz, 56° [S16] | n/a | Yes [S16] | Yes [S16] | Yes [S16] | $324.99 [S36] | Not listed | Current |
| Skyzone SKY04X Pro (analog) | OLED 1080p, 52° [S16] | 267 g [S16] | Yes, module included [S16] | Yes | Yes | $500 [S16] | ₹73,499, out of stock | Current |
| Skyzone Cobra SD (analog box) | 800×480, 50° [S16] | 332 g [S16] | Built-in diversity receiver | Yes | Yes | ~$170 [S16] | ₹27,489, in stock | Current |
| Eachine EV800D (analog box) | 800×480, 50°+ [S16] | 362 g [S16] | Built-in | No | Yes | ~$99 [S16] | ₹14,559, out of stock (EV800 ₹11,049 in stock) | Mixed quality reports [S16] |
| BetaFPV VR04 (analog box) | 4.3-inch 800×480 [S47] | 425 g [S47] | Built-in, 48 channels | No | 480p30 [S47] | $74.99 [S47] | Not listed | Re-listed Feb 2026 [S47] |
| BetaFPV VR04 HD (ArtLynk) | 4.5-inch LCD 1080p [S46] | 400 g without batteries [S46] | No | No | 1080p60 [S46] | $148.99 [S46] | Not listed | Current (Dec 2025) |

All India prices in this table are from Robu.in [S52].

### 4.3 Pairing matrix: air unit × goggles (single source of truth; as of 2026-11-15)

| Air unit / VTX | DJI G3 | DJI N3 | DJI G2 | DJI Integra | DJI FPV Goggles V2 | Walksnail X / L | Ascent goggles | HDZero G1/G2/BoxPro | Analog goggles | HDMI-in goggles via a VRX |
|---|---|---|---|---|---|---|---|---|---|---|
| DJI O4 / O4 Wide / O4 Pro | ✅ Racing Mode, 60 MHz [S2][S4] | ✅ Racing Mode [S2][S4] | ✅ No Racing Mode, ≤40 MHz [S2][S4] | ✅ as G2 [S2] | ❌ [S15] | ❌ | ❌ | ❌ | ❌ | ❌ (no DJI receiver with HDMI-in route; third-party goggles unsupported) [S3] |
| DJI O3 | ✅ [S13] | ❌ [S13][S1] | ✅ [S13] | ✅ [S13] | ✅ [S13] | ❌ | ❌ | ❌ | ❌ | ❌ |
| Caddx Vista / RunCam Link (DJI "Air Unit Lite" class) | ❌ [S15] | ❌ | ✅ after firmware [S50][S15] | ✅ [S15][S1] | ✅ [S50] | ❌ | ❌ | ❌ | ❌ | ❌ |
| Walksnail Avatar (Mini 1S, V2, Pro, Moonlight, GT/GT2) | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ [S25][S33] | ❌ [S29] | ❌ (Goggle 2 via HDMI + Avatar VRX) [S1] | ❌ | ✅ via Avatar VRX, extra latency [S16] |
| Walksnail Ascent Lite / Lite+ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ [S30] | ✅ [S29] | ❌ | ❌ | ✅ via Ascent VRX / VRX Pro [S30] |
| HDZero VTXs | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ (Goggles X via HDMI + HDZero VRX) [S1] | ❌ | ✅ [S36][S40] | ❌ | ✅ via HDZero VRX module [S16] |
| BetaFPV ArtLynk P1 | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❓ status unknown [S19] | ❌ | ❌ | ✅ via P1 HD VRX (into SKY04X Pro tested) [S17] |
| HGLRC Draco A1/A2 | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❓ | ❌ | ❌ | ✅ via Draco ground unit (HDMI) [S19][S49] |
| Any analog VTX | ❌ [S10] | ❌ | ❌ | ❌ | (community report only [S15]) | Goggles X ✅ via AV/bay [S32]; L ❌ | ❌ | ✅ G2 built-in; G1 via bay [S35][S40] | ✅ [S50] | n/a |

Further notes:
- **DJI controllers.** O4 pairs with FPV Remote Controller 3 on G3/N3 and FPV Remote Controller 2 on G2/Integra. Any other radio needs its own receiver, and the DJI controller requires SBUS on the flight controller [S2][S3].
- **Artosyn cross-brand claim.** BetaFPV says P1 gear on firmware V2.0.5 or later works with other ArtLynk-protocol gear such as Draco, and that V2.0.5 is incompatible with V1 firmware [S45]. This is unverified by any independent test [S19].

### 4.4 Indian shelf prices (snapshot 15 Nov 2026; Robu.in prices include GST; Robocraze prices as listed)

| Item | Retailer | ₹ price | Stock | US list | US list in ₹ at 94.20 | India ÷ US |
|---|---|---|---|---|---|---|
| Walksnail Avatar Goggles X | Robu.in [S52] | 84,049 | In stock (3-month warranty) | $459 [S25] | 43,238 | 1.94 |
| Walksnail Avatar Goggles L | Robu.in [S52] | 33,969 | In stock | $199.99 [S33] | 18,839 | 1.80 |
| DJI Goggles 2 | Robu.in [S52] | 72,479 | Out of stock | $449 [S14] | 42,296 | 1.71 |
| DJI Goggles Integra | Robu.in [S52] | 58,599 | Out of stock (6-month warranty) | $349 [S14] | 32,876 | 1.78 |
| Skyzone SKY04X Pro | Robu.in [S52] | 73,499 | Out of stock | $500 [S16] | 47,100 | 1.56 |
| Skyzone SKY04O Pro | Robu.in [S52] | 58,849 | In stock | $360 [S16] | 33,912 | 1.74 |
| Skyzone Cobra X V4 | Robu.in [S52] | 37,529 | In stock | $220 [S16] | 20,724 | 1.81 |
| Skyzone Cobra SD | Robu.in [S52] | 27,489 | In stock | $170 [S16] | 16,014 | 1.72 |
| Eachine EV800D | Robu.in [S52] | 14,559 | Out of stock | $99 [S16] | 9,326 | 1.56 |
| Orqa FPV.One Pilot | Robu.in [S52] | 1,21,429 | Out of stock | $669.99 [S16] | 63,113 | 1.92 |
| Eachine EV800 (basic) | Robu.in [S52] | 11,049 | In stock | — | — | — |
| DJI O3 Air Unit | Robu.in [S53] | 26,989 | Out of stock | — | — | — |
| HGLRC Zeus analog VTX 800 mW / 1.6 W / 2.5 W | Robocraze [S54] | 3,799 / 5,196 / 6,478 | Listed | — | — | — |
| Generic 25 mW AIO camera + VTX | Robocraze [S54] | 3,199 | Listed | — | — | — |

The exchange rate is the RBI reference rate of ₹94.1997/US$ (13 Nov 2026) [S56]. On 27 Nov 2026 RBI showed ₹92.9139, about 1.4% lower, which would cut every ratio's converted US price by that much and raise the ratios slightly [S56]. The Goggles 3 range below is UNCERTAIN (see §5). **The median India ÷ US ratio is 1.76** (range 1.56–1.94). The US list prices exclude US sales tax, and some US prices come from Oscar Liang's October 2025 guide [S16]. **Indicative only:** applying 1.6–1.9× to items with no Indian listing gives the following ranges. These are not quotes; landed-cost arithmetic belongs to `india-prices-taxes-landed-cost`.

| Item | Indicative Indian retail range (₹) |
|---|---|
| DJI Goggles N3 | 34,500–41,000 |
| DJI Goggles 3 (UNCERTAIN: one Indian listing reportedly near ₹47,000, unconfirmed) | 75,000–89,000 |
| DJI O4 Air Unit | 16,400–19,500 |
| DJI O4 Pro | 34,500–41,000 |
| HDZero Goggle 2 | 1,05,000–1,25,000 |
| Walksnail Ascent goggles | 22,500–26,700 |

### 4.5 Latency arithmetic for teachers (derived)

| Frame rate | Frame time (1000/fps) | Distance flown during 28 ms at 60 km/h | … during 66 ms at 60 km/h |
|---|---|---|---|
| 60 fps | 16.7 ms | 16.7 m/s × 0.028 s = 0.47 m | 16.7 × 0.066 = 1.10 m |
| 90 fps | 11.1 ms | — | — |
| 100 fps | 10.0 ms | — | — |
| 120 fps | 8.3 ms | — | — |

## 5. India-specific notes

- **Availability (15 Nov 2026).**
  - *DJI:* Robu.in had no DJI O4 air unit, Goggles 3 or Goggles N3 listing. On 27 Nov 2026 Indian Hobby Center (O4 ₹16,499) and UAVstore.in (Goggles 3) had pages for them, both sold out [S63][S64]. Its DJI FPV listings (Goggles 2, Integra, O3) were all out of stock [S52][S53]. Reliance Digital's product catalogue included DJI Osmo cameras but no DJI FPV goggles or air units [S55]. Amazon.in and smaller dealers were not checked (§10).
  - *Walksnail Avatar:* Goggles X and L were in stock at Robu.in [S52].
  - *HDZero:* lists no Indian authorised dealer [S42].
  - *Ascent, ArtLynk and Draco:* not found at Robu.in [S52].
  - *Analog:* goggles and VTXs are widely stocked [S52][S54].
- **Price premium.** Indian retail for FPV goggles runs at about 1.6–1.9× the US list price converted at the RBI rate (Table 4.4). Local purchase gives a GST invoice and a domestic return path, but retailer warranties are short: Robu.in offers 3 months on Goggles X and 6 months on Integra [S52].
- **US route closed for DJI FPV.** A friend in the US can no longer simply buy new DJI FPV gear there [S1][S3][S6]. Other regions are unaffected [S1]. See `buying-abroad-friend-import` for traveller rules.
- **Heat.** DJI rates O4 units and goggles only to 40 °C, and its O4 bench time of about 2.5–3 minutes is measured at 25 °C. Above 25 °C it recommends extra cooling [S2][S3][S4]. The O3 lost 3 minutes of standby going from 25 °C to 35 °C [S13]. Keep goggle lenses out of direct sun, because DJI warns of "irreversible damage" [S10][S12]. Heat, sweat and fogging on the face belong to `goggles-fit-comfort-motion-sickness`.
- **Legal boundaries (not answered here).**
  - Channels, power levels, DJI region modes, high-power analog VTXs (1.6–2.5 W VTXs are openly sold in India [S54]), HDZero's amateur-licence power unlock and OpenIPC Wi-Fi hardware: `india-wireless-wpc`.
  - Flying on goggles: `india-fpv-goggles-vlos-legality`.
  - Importing goggles or air units: `india-import-customs`.
- **Community.** Analog's open broadcast lets friends watch on any analog goggles, which helps at meetups [S1]. DJI O4 Racing Mode can share analog Raceband frequencies [S3]. Meetup channel planning belongs to `india-fpv-community-and-getting-help`.

## 6. Misconceptions & beginner pitfalls

- **Myth:** "Analog is obsolete."
  **Reality:** Analog is still the recommended choice for tiny whoops, racing and the cheapest start [S1]. New analog products were released in 2026 [S48][S47][S62], and in India analog goggles are the best-stocked option [S52]. It is a weak *final* tool for scenic filming because of its image quality [S1].
- **Myth:** "Analog has zero latency."
  **Reality:** It is typically 10–20 ms end to end, and analog cameras alone range from 4 to 50 ms [S1][S17]. One measured analog setup (20 ms) equalled DJI O4 in Racing Mode (20 ms) [S17].
- **Myth:** "The latency on the box is what I'll get."
  **Reality:** DJI's figures are "as low as" best cases [S2]. Measured O4 latency is 28 ms at 100 fps and 44 ms at 60 fps [S17]. HDZero's "3 ms" is a sub-frame figure (the first part of the image arriving), while a full frame takes about 14 ms [S35][S41][S44]. Walksnail's 22 ms measured 28 ms [S25][S17].
- **Myth:** "Walksnail is Walksnail."
  **Reality:** Ascent and Avatar cannot talk to each other [S29][S30].
- **Myth:** "I'll use my DJI goggles for an analog whoop too."
  **Reality:** No DJI goggles show analog or third-party video [S10][S3][S16].
- **Myth:** "Goggles 2 or Integra are a cheap way into O4."
  **Reality:** They work, but without Racing Mode, without 60 MHz bandwidth and with higher latency, and they appear to be end-of-sale [S2][S4][S14][S15].
- **Myth:** "N3 can fly my friend's O3 quad."
  **Reality:** It can't [S13][S1].
- **Myth:** "More VTX power is always better."
  **Reality:** Doubling range takes four times the power. More power also means more heat and interference for others, and legal limits apply [S22]. See `rf-antennas-fundamentals` and `india-wireless-wpc`.
- **Pitfall:** Powering up on the bench without an antenna, or leaving a DJI O4 powered while you fiddle.
  **Reality:** Either can kill or throttle the unit. The O4 has about 2.5–3 minutes of standby at 25 °C [S22][S3][S4].
- **Pitfall:** Plugging an ArtLynk P1 into a flight-controller port wired for a DJI air unit's higher voltage. The P1 takes only 5 V [S18].
- **Myth:** "Goggle DVR is my cinematic footage."
  **Reality:** DVR records the breakup too. Use onboard recording or an action camera [S16][S61].
- **Myth:** "Region mode is just a setting to unlock range."
  **Reality:** It changes power limits and bands, and DJI sets it automatically by location [S2][S4]. Whether any change is lawful in India is a legal question (`india-wireless-wpc`).
- **Myth:** "Buy it in the US, it's cheaper."
  **Reality:** DJI FPV gear is not sold new in the US in 2026 [S1][S3][S14].

## 7. Uncertainty, disagreements, fast-changing items

- **Is the standard O4 Air Unit still current?** DJI's support FAQ describes a three-model series and its June 2026 firmware covers the O4 [S3][S5]. Oscar Liang's October 2026 overview names only the O4 Pro and O4 Wide as current, though another line on the same page still mentions an "O4 Lite" [S1]. DroneDJ said the Wide replaced nothing [S7]. Treat the standard O4 as possibly being phased out.
- **Goggles 2 and Integra end-of-sale.** The evidence is DJI's US store and one Indian retailer, both of which may reflect regional rather than global status [S14][S52]. Firmware support continues [S8].
- **DJI and the US.** Status depends on FCC proceedings and DJI's Ninth Circuit petition (Case 26-1029) [S6]. US availability could change.
- **HDZero latency definitions.** HDZero's own pages give both "<3 ms" (sub-frame) and "14.1 ms" (full-frame) figures [S41][S35]. Present both with their definitions.
- **Measured latencies come mostly from one reviewer** using a ±4 ms method [S17]. Community comments report 9 ms for one analog goggle and 13.5 ms for a Skyzone model on unreleased firmware (Tier C) [S17].
- **The Artosyn group (ArtLynk, Draco, possibly Skyzone, TJRCFPV, StartRC) is moving fast.** Cross-compatibility is claimed but unproven, and Draco is untested [S19][S45].
- **OpenIPC numbers are user-reported** [S21]. The detailed reviewer test dates from January 2024 [S20].
- **Prices fluctuate.** November 2026 Black Friday sales were running on Caddx's store [S25]. All ₹ figures are a single-day snapshot.
- **Gap.** India-specific DJI channels were not verified (see §10).

## 8. Teaching hooks

- **Analogy for the three families.** Analog is like an old FM radio: you hear static creep in as you drive away, but it keeps playing. Compressed digital is like a video call: crisp until the network struggles, then it blurs, blocks and freezes. HDZero is a live broadcast with no compression: always on time, with crackle instead of freezes.
- **Mental model: "goggles are the passport."** Each video system is an island and the goggles are its passport. HDMI receivers are ferries between some islands, and every ferry adds delay. DJI's island has no ferries.
- **Widget 1: latency stacker.** Sliders for camera (4–50 ms), encode/transmit/decode (0 ms for analog; for digital, 1–3 frames at 1000/fps ms each, a modelling assumption to calibrate against the measured presets), and display refresh (1000/Hz ms; 60, 90 or 100 Hz). Show the total, then the distance flown blind, d = v × t, at speed v (km/h ÷ 3.6). Preset buttons for the measured systems in K6 [S17].
- **Widget 2: breakup simulator.** One slider for signal-to-noise. Show analog (snow increasing smoothly), compressed digital (clean, then blocks, then a freeze at a threshold), and HDZero (sparkles increasing, frame always on time) [S41][S1][S16].
- **Widget 3: pairing checker.** Pick an air unit and goggles from Table 4.3. Output works or doesn't, features lost (for example "O4 + Goggles 2: no Racing Mode, ≤40 MHz"), and the source.
- **Widget 4: region-mode explorer.** A dBm ↔ mW converter, P = 10^(dBm/10). Show 25 mW (CE 5.8 GHz), 200 mW (CE 5.1 GHz), 1 W and 2 W (FCC), and free-space relative range ∝ √P (4× power gives 2× range) [S2][S22]. It must carry a banner: "what is legal in India → `india-wireless-wpc`".
- **Widget 5: ecosystem cost-of-ownership.** Total = goggles + n × air unit (or n × BNF-quad premium). Compare N3 + n × O4, Goggles L + n × Mini 1S Lite, and analog goggles + n × AIO, at US prices and with the Indian multiplier from Table 4.4.
- **Diagram ideas.**
  - The video chain: lens → sensor → (encoder) → VTX → antenna ~ air ~ antenna → VRX → (decoder) → screen → eye. Mark where the OSD joins: in-line through the FC chip for analog, and in parallel via MSP DisplayPort, drawn by the goggles, for digital [S50].
  - A photo-style "breakup gallery".
  - A bench-heat infographic: DJI standby minutes at 25 °C and 35 °C [S3][S13].

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Which FPV System Should You Buy in 2026? — Oscar Liang | https://oscarliang.com/fpv-system/ | article | 2026-10-22 | beginner to intermediate | EXCELLENT | The most current independent overview. Read the pros and cons and the "For Beginners" section | Affiliate links; US-centric; no India availability or legality; one internal inconsistency on the O4 line-up |
| R2 | FPV System Latency: Test Results and How to Measure It Yourself — Oscar Liang | https://oscarliang.com/fpv-system-latency/ | article | 2026-10-17 | intermediate | EXCELLENT | Measured latencies, and a home method anyone can repeat with a 240 fps action camera (or a phone with true 240 fps capture) | ±4 ms resolution; one tester; HDZero not included |
| R3 | Ultimate FPV Goggles Guide — Oscar Liang | https://oscarliang.com/fpv-goggles/ | article | 2025-10-18 | beginner to intermediate | GOOD | Goggle tables by system, analog modules, diversity, DVR, HDMI | A year old: no O4 Wide or Ascent goggles; some prices dated |
| R4 | Which DJI FPV Goggles Should You Get? — Oscar Liang | https://oscarliang.com/which-dji-fpv-goggles-g3-g2-integra-n3-v2/ | article | 2024-12-08 | beginner | OUTDATED (partly) | DJI goggle trade-offs | Predates O4 Wide; written when O4 support on Goggles 2 was still pending |
| R5 | DJI O4 Air Unit Series specs and FAQ — DJI | https://www.dji.com/support/product/o4-air-unit | docs | live, checked 2026-11-15 | intermediate to deep | EXCELLENT (reference) | Official latency, range, power by region, compatibility and heat guidance | Marketing "as low as" numbers; not a tutorial |
| R6 | DJI O4 Air Unit User Manual v1.0 — DJI | https://hobbydrone.cz/user/related_files/dji_o4_air_unit_series_user_manual_v1_en.pdf | docs (PDF) | 2025-01 | intermediate | GOOD | Installation, antennas, heat, Racing Mode, Canvas OSD steps | Third-party host copy; v1.0, written before O4 Wide |
| R7 | VTX (Getting started → Hardware) — Betaflight docs | https://betaflight.com/docs/wiki/getting-started/hardware/vtx | docs | 2026 | beginner to intermediate | GOOD | A neutral history and explanation of analog vs digital, plus how the OSD works in each | Brief; partly out of date on DJI (no O4) |
| R8 | HDZero docs: VTX Getting Started — HDZero | https://hdzero-docs.pages.dev/vtx-general.html | docs | 2026 | intermediate | GOOD | Pit, LP and 0 mW modes, mounting clearance, U.FL care, MSP OSD set-up | HDZero-specific |
| R9 | Choosing the Best VTX — Oscar Liang | https://oscarliang.com/video-transmitter/ | article | 2024-05-06 | beginner | GOOD | Antenna-before-power rule, pit mode, power vs heat, connectors, noise | Product picks dated; analog-heavy; legality only generic |
| R10 | Review: BetaFPV Artlynk FPV System — Oscar Liang | https://oscarliang.com/betafpv-artlynk/ | article | 2026-01-04 (updated May 2026) | intermediate | GOOD | Honest look at a budget digital system: latency, DVR quirks, 5 V warning | One system; still evolving |
| R11 | 5.8GHz FPV Channels & Frequency Chart — Oscar Liang | https://oscarliang.com/fpv-channels/ | article | 2026-09-24 | intermediate | GOOD | Analog bands, channel spacing, how many pilots can share | Not India-specific on legality |
| R12 | HDZero Goggles 2 Review — Unmanned Tech blog | https://blog.unmanned.tech/hdzero-fpv-goggles-2-review-enhanced-optics-analog-wifi/ | article | about 2025 (undated) | intermediate | GOOD | What Goggle 2 changed; full-frame vs first-pixel latency | Retailer blog; no exact date |
| R13 | OpenIPC: Open video links (FPV page) — OpenIPC | https://openipc.org/low-latency | docs | live, 2026 | deep | GOOD (for tinkerers only) | How an open digital link works; user-reported latencies by ground station | Not beginner material; numbers user-reported |
| R14 | DJI O4 Wide Air Unit … Skips the US Market — DroneXL | https://dronexl.co/2026/06/30/dji-o4-wide-air-unit-skips-us-market/ | news | 2026-06-30 | beginner | GOOD (context) | Why DJI FPV gear vanished from the US | Opinionated; US-centric |
| R15 | FPV goggle buying guide 2026 — Zbotic (Indian retailer blog) [S59] | https://zbotic.in/fpv-goggle-buying-guide-2026-dji-goggles-vs-walksnail/ | article | 2026-03-11 | beginner | AVOID | — | Line-up out of date (centres on O3 and V2, omits O4 and N3); ₹ "approximately" ranges not tied to listings; generic, unsourced legal statements |

**Verdict: link for the global picture, build for the India-specific beginner.** For a beginner in India, the best existing material is good but incomplete. Oscar Liang's October 2026 overview (R1) and latency article (R2) are current and trustworthy enough to link as "read next". DJI's specs and manual (R5, R6) are the right references for O4 owners.

We must **build our own** for:
1. A beginner-first explanation of *why* analog fades, digital freezes and HDZero sparkles, and what latency numbers mean. Existing pages assert this but don't teach it.
2. The **pairing matrix** (Table 4.3). Nothing on the web combines all systems, discontinued goggles and the features you lose.
3. **India availability and ₹ prices.** The only India-focused page found (R15) is outdated.
4. A neutral explanation of **DJI region modes** that hands legality to `india-wireless-wpc`.
5. **Heat and VTX safety** for Indian conditions.
6. The **scenic-beginner recommendation** in §3.7.

## 10. Open questions

1. Which DJI region mode (FCC, CE, SRRC or other) does DJI software assign in India, and is the 5.1 GHz band enabled there? Not verified. The legality of whatever applies belongs to `india-wireless-wpc`.
2. Is the standard DJI O4 Air Unit discontinued or being phased out globally? Sources conflict (§7).
3. Are DJI Goggles 2 and Integra discontinued worldwide, or only in some channels?
4. Can DJI O4 air units, Goggles 3 or Goggles N3 be bought through any authorised Indian channel, and at what ₹ price? Not found at Robu.in or Reliance Digital. Amazon.in, DJI's Indian dealer list and smaller FPV shops were not checked. Some Indian FPV shops (for example quadkart.in) were behind bot-verification pages and were not accessed. Cross-check with `goggle-drones-and-dji-route`.
5. HGLRC Draco: weight, latency and range have no independent measurement. Specifications are published only as images on HGLRC's page.
6. Walksnail Ascent: no independent latency measurement found, only the maker's 32–35 ms and Oscar Liang's qualitative "higher than Avatar".
7. Does Artosyn cross-brand pairing (ArtLynk ↔ Draco, possibly Ascent, Skyzone or StartRC) work in practice?
8. What is the exact announcement date of HDZero Goggle 2? We infer mid-2025 from open-source firmware commits (Jul–Aug 2025) and an October 2025 guide listing it.
9. What are Indian prices for HDZero, ArtLynk P1/VR04 HD, Ascent and DJI O4? There are no Indian listings; Table 4.4 gives derived estimates only.
10. **Research limit.** The session's shared web-search budget ran out partway through research. Items 4–7 could benefit from further targeted searches in a revision round.

## 11. Sources

[S1] Which FPV System Should You Buy in 2026? Analog, DJI, HDZero, Walksnail, Ascent, Artlynk, OpenIPC — Oscar Liang — https://oscarliang.com/fpv-system/
     Published/updated: 2026-10-22 · Accessed: 2026-11-15 · Tier: B
     Supports: DJI is the top pick; O4 Pro and O4 Wide current; DJI "Not available in the US from 2026"; Ascent is a separate system not cross-compatible with Avatar; analog/HDZero 10–20 ms vs DJI/Walksnail 20–45 ms; OpenIPC not ready for mainstream; analog VTXs to 10 W; cost table.

[S2] DJI O4 Air Unit Series — Specs — DJI — https://www.dji.com/o4-air-unit/specs
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: weights (8.2/13.3/32 g); EIRP by region (5.8 GHz FCC <30/<33 dBm, CE <14 dBm; 5.1 GHz CE <23 dBm); latency by goggles; range FCC/IC/CE/SRRC; input voltages; storage; supported goggles and remotes; O4 Wide rated "IC".

[S3] Support for DJI O4 Air Unit Series (specs and FAQ) — DJI — https://www.dji.com/support/product/o4-air-unit
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: three-model series; O4 Wide "not sold in the U.S. and Puerto Rico" and no after-sales there; third-party goggles not supported; Racing Mode compatible with Race Band; ground standby 2.5 min (O4/Wide) and 20 min (Pro) at 25 °C; extra cooling above 25 °C; overheat stops recording and caps bitrate at 50 Mbps.

[S4] DJI O4 Air Unit User Manual v1.0 (2025.01) — DJI (copy hosted by hobbydrone.cz) — https://hobbydrone.cz/user/related_files/dji_o4_air_unit_series_user_manual_v1_en.pdf
     Published/updated: 2025-01 · Accessed: 2026-11-15 · Tier: A
     Supports: power levels 25–700 mW (Pro to 1200 mW), varying by region; auto channel selection across 5.170–5.250 and 5.725–5.850 GHz; DJI Assistant 2 sets the radio mode of the current region; Racing Mode needs Goggles 3 or N3; antenna ≥5 cm from module, metal and carbon; Canvas Mode needs Betaflight 4.3+; standby 20 min (Pro) and 2.5 min (O4).

[S5] DJI O4 Air Unit Series Release Notes — DJI (copy hosted by xcopter.com) — https://xcopter.com/download/DJI_O4_Air_Unit_Series_Release_Notes_en_260702.pdf
     Published/updated: 2026-07-02 · Accessed: 2026-11-15 · Tier: A
     Supports: O4 Wide and O4 firmware v01.00.0400 dated 2026-06-25; O4 Pro v01.00.07.00 dated 2026-07-02.

[S6] DJI O4 Wide Air Unit Brings 159-Degree FPV Vision, But Skips The US Market Entirely — DroneXL (Haye Kesteloo) — https://dronexl.co/2026/06/30/dji-o4-wide-air-unit-skips-us-market/
     Published/updated: 2026-06-30 · Accessed: 2026-11-15 · Tier: B
     Supports: O4 debuted Jan 2025 at 8.2 g; Wide about 13 g, 159°, 1080p/100 H.265 live view, 10 km, 20 ms; FCC Covered List 22 Dec 2025 blocks new authorisations; existing hardware stays legal; Ninth Circuit Case 26-1029.

[S7] DJI gives tiny FPV drones a much bigger view — DroneDJ (Ishveena Singh) — https://dronedj.com/2026/06/29/dji-air-unit-wide-fpv/
     Published/updated: 2026-06-29 · Accessed: 2026-11-15 · Tier: B
     Supports: O4 family debuted Jan 2025; Wide 13 g for 2-inch and smaller; joins the family "rather than replacing any existing product"; Racing Mode as low as 15 ms on supported configurations.

[S8] Four DJI FPV goggles just got firmware updates — DroneDJ (Ishveena Singh) — https://dronedj.com/2026/10/23/dji-fpv-goggle-firmware-update/
     Published/updated: 2026-10-23 · Accessed: 2026-11-15 · Tier: B
     Supports: firmware for Goggles 2 (v01.14.0000), Integra (v01.10.0000), Goggles 3 (01.00.1600) and N3 (v01.00.1300); N3 supports the O4 Air Unit series.

[S9] DJI Goggles 3 — Specs — DJI — https://www.dji.com/goggles-3/specs
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: 470 g; 0.49-inch 1080p screens at up to 100 Hz; IPD 56–72 mm; diopter −6.0 to +2.0; FOV 44°; some regions prohibit 5.1 or 5.8 GHz, or allow 5.1 GHz indoors only; −10 to 40 °C.

[S10] Support for DJI Goggles 3 (FAQ) — DJI — https://www.dji.com/support/product/goggles-3
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: "Does DJI Goggles 3 support analog video transmission? No."; records 1920×1080 at 60–50 fps with OSD; keep lenses out of direct sunlight to avoid irreversible damage.

[S11] DJI Goggles N3 — Specs — DJI — https://www.dji.com/goggles-n3/specs
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: 536 g; single 3.5-inch 1920×1080 screen up to 60 Hz; FOV 54°; no IPD or diopter adjustment (use your own glasses); latency 31 ms with Avata 2; −10 to 40 °C.

[S12] Support for DJI Goggles N3 (FAQ) — DJI — https://www.dji.com/support/product/goggles-n3
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: no HDMI port; records 1920×1080 at up to 60 fps; compatible with Avata 2 and Neo with RC Motion 3 or FPV RC 3; sunlight warning.

[S13] Support for DJI O3 Air Unit — DJI — https://www.dji.com/support/product/o3-air-unit
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A
     Supports: supported goggles are Goggles 3, Integra, Goggles 2 and FPV Goggles V2; standby 8 min at 25 °C and 5 min at 35 °C; DJI Assistant 2 tunes settings to local regulations.

[S14] DJI Store (default US storefront) product pages: Goggles 3, Goggles N3, Goggles 2, Goggles Integra, O4 Air Unit, O4 Air Unit Pro — DJI — https://store.dji.com/product/dji-goggles-3 (and /dji-goggles-n3, /dji-goggles-2, /dji-goggles-integra, /dji-o4-air-unit, /dji-o4-air-unit-pro)
     Published/updated: live pages · Accessed: 2026-11-15 · Tier: A (DJI's own US list prices and availability flags)
     Supports: list prices US$499, 229, 449, 349, 109 and 229; schema availability "Discontinued" (G3, G2, Integra) and "OutOfStock" (N3, O4, O4 Pro) on the US storefront.

[S15] Which DJI FPV Goggles Should You Get? G3 / G2 / Integra / N3 / V2 — Oscar Liang — https://oscarliang.com/which-dji-fpv-goggles-g3-g2-integra-n3-v2/
     Published/updated: 2024-12-08 · Accessed: 2026-11-15 · Tier: B
     Supports: G3 does not support older Vista; G2 supports Vista, O3 and O4 (50 Mbps with O4); Integra has lens inserts instead of diopter adjustment; V2 discontinued and incompatible with O4.

[S16] Ultimate FPV Goggles Guide — Oscar Liang — https://oscarliang.com/fpv-goggles/
     Published/updated: 2025-10-18 · Accessed: 2026-11-15 · Tier: B
     Supports: goggle spec and price tables (DJI, Walksnail, analog, HDZero); no DJI goggles support analog or HDMI-in; Goggles L adds about 10 ms in 100 fps mode; VRX/HDMI latency penalty; RapidFire/Fusion sync-pulse reconstruction; DVR notes; V2 discontinued in 2024.

[S17] FPV System Latency: Test Results and How to Measure It Yourself — Oscar Liang — https://oscarliang.com/fpv-system-latency/
     Published/updated: 2026-10-17 · Accessed: 2026-11-15 · Tier: B (reader comments Tier C)
     Supports: analog 20 ms; DJI O4 Wide/Pro 28 ms (100 fps), 44 ms (60 fps), 20 ms (Race); ArtLynk 64–68 ms with VR04 HD; 68–80 ms via P1 VRX into SKY04X Pro (standard mode 76–80, race mode 68–76); Walksnail 28 ms; 240 fps gives ±4.17 ms; author's reply notes analog cameras vary from 4 to 50 ms.

[S18] Review: BetaFPV Artlynk FPV System — Oscar Liang — https://oscarliang.com/betafpv-artlynk/
     Published/updated: 2026-01-04 (May 2026 update) · Accessed: 2026-11-15 · Tier: B
     Supports: 64 ms measured; no onboard recording; DVR at 1080p60, 8–24 Mbps; P1 takes 5 V only; edge warning colours when weak; may not reconnect after VTX overheats; 25–200 mW; flew beyond 500 m.

[S19] BetaFPV Artlynk Will Be Compatible with Other Artosyn-Based FPV Systems! — Oscar Liang — https://oscarliang.com/artosyn-fpv-system-cross-compatible-betafpv-artlynk/
     Published/updated: 2026-04-09 · Accessed: 2026-11-15 · Tier: B
     Supports: ArtLynk, HGLRC Draco, TJRCFPV and Skyzone "may become compatible"; Ascent status unknown; Draco already on sale with A1, A2 and an HDMI receiver; compatibility "on paper" only.

[S20] Exploring OpenIPC: Is Open Source Digital System the Future of FPV? — Oscar Liang — https://oscarliang.com/openipc/
     Published/updated: 2024-01-02 · Accessed: 2026-11-15 · Tier: B
     Supports: best case about 25 ms; bitrate capped around 4 Mbps at 720p; random glitching and dropped frames; setup "a technical hurdle"; Wi-Fi adapter cost from US$6 to about US$40.

[S21] Open video links for machines that can't wait (FPV page) — OpenIPC — https://openipc.org/low-latency (reached from https://openipc.org/fpv)
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: A (project; latency figures user-reported)
     Supports: "Glass-to-glass from about 30 ms on supported hardware"; reported 26–67 ms (dedicated ground station), 45–65 ms (goggles with VRX), 50–100 ms (phone), 60–100 ms (PC); commodity Realtek adapters.

[S22] Choosing the Best VTX (Video Transmitter) for FPV Drones – The Ultimate Beginner Guide — Oscar Liang — https://oscarliang.com/video-transmitter/
     Published/updated: 2024-05-06 · Accessed: 2026-11-15 · Tier: B
     Supports: "Never Power Up VTX without an Antenna" (heat builds and damages the VTX); pit mode; higher power means heat and interference; four times the power to double range; 25 mW >1 km and 400 mW >4 km ideal; BEC powering; U.FL fragility.

[S23] FPV Drone Latency Explained: What It Is and How to Reduce It — Oscar Liang — https://oscarliang.com/fpv-drone-latency/
     Published/updated: 2024-10-15 · Accessed: 2026-11-15 · Tier: B
     Supports: analog cameras 4–30 ms; analog/HDZero 10–20 ms vs DJI/Walksnail 30–50 ms end to end; 100 fps lowers digital latency.

[S24] 5.8GHz FPV Channels & Frequency Chart (Analogue & Digital) — Oscar Liang — https://oscarliang.com/fpv-channels/
     Published/updated: 2026-09-24 · Accessed: 2026-11-15 · Tier: B
     Supports: analog channel about 30 MHz wide; Raceband 37 MHz spacing; bands A, B, E, F and R; some frequencies not legal everywhere.

[S25] Walksnail Avatar HD Goggles X Only (product page) — CaddxFPV — https://www.caddxfpv.com/products/walksnail-avatar-hd-goggles-x-only
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: US$459; 290 g; 50° FOV; 1080p/100 fps; H.265; average 22 ms; >4 km spec ("up to 10 km" marketing); HDMI in/out; AV in "support analog signals"; 7–25.2 V; 2-year limited warranty; Black Friday sale banner.

[S26] Walksnail Avatar HD Mini 1S Lite Kit — CaddxFPV — https://www.caddxfpv.com/products/walksnail-avatar-hd-mini-1s-lite-kit
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: US$89; VTX 6.8 g plus camera 1.8 g (marketing "7.8g"); up to 500 mW (FCC <27 dBm); average 22 ms; 8 GB storage; 3.1–13 V (V3).

[S27] Walksnail Avatar HD Pro Kit — CaddxFPV — https://www.caddxfpv.com/products/walksnail-avatar-hd-pro-kit
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: US$159; 15.4 g; 1/1.8-inch Starvis II; average 22 ms; up to 4 km; 6–25.2 V.

[S28] Walksnail Avatar GT2 Kit — CaddxFPV — https://www.caddxfpv.com/products/walksnail-avatar-gt2-kit
     Published/updated: live page (published 2026-04-13 per catalogue) · Accessed: 2026-11-15 · Tier: A
     Supports: US$169; 52 g without antenna; "20km Range & 22ms Latency" claim; fan cooling; Avatar-only ecosystem.

[S29] Walksnail Ascent HD Goggles — CaddxFPV — https://www.caddxfpv.com/products/walksnail-ascent-goggles
     Published/updated: live page (published 2025-11-06 per catalogue) · Accessed: 2026-11-15 · Tier: A
     Supports: US$149; 4.5-inch 1080p 60 Hz LCD; 58° FOV; average 32 ms; >4 km; maximum 25 Mbps; 2S–6S; SD to 256 GB; "Not compatible with Avatar systems".

[S30] Walksnail Ascent HD Lite+ Kit — CaddxFPV — https://www.caddxfpv.com/products/walksnail-ascent-hd-lite-plus-kit
     Published/updated: live page (published 2026-08-18 per catalogue) · Accessed: 2026-11-15 · Tier: A
     Supports: US$39.99; 10.5 g; VTX 2.75 g without cover; up to 500 mW; average 35 ms; 8 km "one-way … fixed-wing … ideal conditions"; no onboard storage; not compatible with Avatar; Ascent VRX/VRX Pro HDMI.

[S31] CaddxFPV online store catalogue (product feed with titles, prices and publish dates) — CaddxFPV — https://www.caddxfpv.com/products.json
     Published/updated: live feed · Accessed: 2026-11-15 · Tier: A
     Supports: Ascent goggles and Lite kit published 2025-11-06; Ascent VRX US$99 (Jan 2026) and VRX Pro US$149 (Aug 2026); Avatar VRX US$219; GT2 (Apr 2026); no original Avatar HD Goggles listing.

[S32] Goggles X Extension Board — CaddxFPV — https://www.caddxfpv.com/products/goggle-x-extension-board
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: US$25.99; Goggles X bought after Oct 2024 need this module "when using analog functions" (analog receiver bay).

[S33] Walksnail Avatar HD Goggles L Only — CaddxFPV — https://www.caddxfpv.com/products/walksnail-avatar-hd-goggles-l-only
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: US$199.99; 1920×1080 at 60 Hz; built-in head tracking; microSD recording; compatible with all Walksnail HD VTXs; 6–25.2 V.

[S34] Walksnail Avatar Moonlight Kit Only — CaddxFPV — https://www.caddxfpv.com/products/walksnail-moonlight-kit-only
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: US$178; 4K/60 recording; 22 ms; gross weight 38.5 g without antenna; FCC <30 dBm, CE <14 dBm.

[S35] HDZero Goggle 2 (product page) — HDZero / Divimath — https://www.hd-zero.com/product-page/hdzero-goggle-2
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: US$699.99; built-in analog receiver; add-on analog module bay; HDMI in/out; H.265 DVR; 1080p 90 Hz OLED; FOV 46°; IPD 58–72 mm; "3ms glass-to-glass"; modes 1080p30, 720p60, 540p90 and 540p60; 2S–6S.

[S36] HDZero Shop — HDZero / Divimath — https://www.hd-zero.com/shop
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: Goggle 2 US$699.99; BoxPro/BoxPro+ US$324.99; Whoop V2 VTX US$54.99; Race V3 US$69.99; Freestyle V2 US$99.99; cameras US$28.99–69.99; VRX out of stock; only Goggle 2 listed.

[S37] HDZero VTX Products (docs) — HDZero — https://hdzero-docs.pages.dev/vtx-summary.html
     Published/updated: live docs · Accessed: 2026-11-15 · Tier: A
     Supports: Whoop V2 5.3 g, Race V3 5.5 g, Freestyle V2 22.3 g, ECO 4.5 g; 25/200 mW (Freestyle V2 500/900 mW with ham-licence unlock); MSP OSD; list of discontinued VTXs.

[S38] HDZero VTX Getting Started (docs) — HDZero — https://hdzero-docs.pages.dev/vtx-general.html
     Published/updated: live docs ("last edited 4 months ago") · Accessed: 2026-11-15 · Tier: A
     Supports: U.FL "treat it as if it's made of glass"; reflected RF can damage the amplifier, so keep 5 mm clearance; BEC powering; Betaflight 4.4+ MSP + DisplayPort; SmartAudio not supported; PIT_MODE P1MW (0.1 mW) and 0MW; LP_MODE; still hot in P1mW.

[S39] HDZero VTX FAQ (docs) — HDZero — https://hdzero-docs.pages.dev/vtx-faq.html
     Published/updated: live docs · Accessed: 2026-11-15 · Tier: A
     Supports: a 200 mW VTX draws about 5 W and Freestyle up to 15 W, and some FCs cannot supply enough current; throttle-linked video noise from noisy power, with a ≥350 µF 50 V capacitor across the battery leads as a fix; how the OSD reaches the goggles over MSP.

[S40] HDZero Goggles introduction (docs) — HDZero — https://hdzero-docs.pages.dev/goggles-introduction
     Published/updated: live docs · Accessed: 2026-11-15 · Tier: A
     Supports: Goggle 1 features (add-on analog bay, HDMI in/out, H.265 DVR) and Goggle 2 additions (built-in analog receiver, Wi-Fi, enclosed optics).

[S41] HDZero technology pages (Technology; Fixed Low Latency; Novel Digital Transmission; Motion Clarity; Smart de-Noise) — HDZero / Divimath — https://www.hd-zero.com/technology , https://www.hd-zero.com/fixed-low-latency , https://www.hd-zero.com/better-transmiition , https://www.hd-zero.com/motion-clarity , https://www.hd-zero.com/smart-de-noisy
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (manufacturer claims)
     Supports: analog uses CVBS (NTSC/PAL) modulation while DJI/OpenHD/HDZero use OFDM; HDZero sends uncompressed video via JSCC; link <1 ms; glass-to-glass "as low as 14.1ms"; latency fixed (+3 µs/km); traditional digital suffers the "cliff effect"; errors isolated to pixels; LOS up to 7.3 km.

[S42] HDZero Authorized Dealers — HDZero / Divimath — https://www.hd-zero.com/dealers
     Published/updated: live page · Accessed: 2026-11-15 · Tier: A
     Supports: dealers listed for Australia, Europe, North America, East Asia, Russia, Mongolia and Vietnam; none in India.

[S43] hd-zero/hdzero-goggle repository — commit history and releases — HDZero (GitHub) — https://github.com/hd-zero/hdzero-goggle
     Published/updated: commits 2025-07-18 ("merge goggle2"), PR #553 merged 2025-08-06; release v9.6.0-rc1 2026-08-24 · Accessed: 2026-11-15 · Tier: A
     Supports: Goggle 2 support merged into the open-source firmware in Jul–Aug 2025 (consistent with a 2025 launch); BoxPro and Goggle codebases merged.

[S44] HDZero FPV Goggles 2 Review: Same Shell, New Tricks, Best FPV Goggle Still? — Unmanned Tech Blog (credits Mads Tech) — https://blog.unmanned.tech/hdzero-fpv-goggles-2-review-enhanced-optics-analog-wifi/
     Published/updated: undated (shown as "a year ago" on 2026-11-15) · Accessed: 2026-11-15 · Tier: B
     Supports: "latency as low as 14ms full-frame and 1ms first pixel" (Nano 90, 540p90); integrated analog receiver; DVR records all inputs including HDMI.

[S45] P1 Air Unit HD VTX — BetaFPV — https://betafpv.com/products/p1-air-unit-hd-vtx
     Published/updated: published 2025-12-26 · Accessed: 2026-11-15 · Tier: A
     Supports: US$37.99; 6.8 g; about 60 ms; 1080p60; >5 km at 200 mW; EIRP <200 mW (FCC/SRRC), <25 mW (CE); 5.1–5.9 GHz; Artosyn AR803X; firmware V2.0.5+ for third-party ArtLynk gear such as HGLRC Draco.

[S46] VR04 HD FPV Goggles — BetaFPV — https://betafpv.com/products/vr04-hd-fpv-goggles
     Published/updated: published 2025-12-25 · Accessed: 2026-11-15 · Tier: A
     Supports: VR04 HD US$148.99 and HD Pro US$158.99; 4.5-inch 1920×1080 LCD; 400 g without batteries; 1080p60 recording; glasses-friendly; ArtLynk only.

[S47] VR04 FPV Goggles (analog) — BetaFPV — https://betafpv.com/products/vr04-fpv-goggles
     Published/updated: published 2026-02-05 · Accessed: 2026-11-15 · Tier: A
     Supports: US$74.99; 4.3-inch 800×480; 48 channels; 425 g; DVR 480p30; 2000 mAh.

[S48] BetaFPV analog VTX product pages (A02 25–800mW, A03 400mW, Air VTX, C04 Camera and VTX Module) — BetaFPV — https://betafpv.com/products/a02-25-800mw-5-8g-vtx , https://betafpv.com/products/a03-400mw-5-8g-vtx , https://betafpv.com/products/air-vtx , https://betafpv.com/products/c04-camera-and-vtx-module
     Published/updated: Air VTX published 2026-08-18; others older · Accessed: 2026-11-15 · Tier: A
     Supports: pit mode range "2-3m"; RCE mode forces pit on boot, then 25 mW; Air VTX 0.6 g, 25 mW, US$11.99; C04 4.14 g with antenna.

[S49] HGLRC Draco 5.8Ghz HD VTX Dual 1W FPV Air Unit — HGLRC — https://www.hglrc.com/products/hglrc-draco-a1-a2-hd-vtx (catalogue feed https://www.hglrc.com/products.json)
     Published/updated: published 2026-03-31 · Accessed: 2026-11-15 · Tier: A
     Supports: Draco variants and prices (A1 Lite+ US$92.99, A1 Pro US$149.99, A2 Pro US$169.99, ground unit US$149.99). Detailed specifications are published as images only.

[S50] VTX (Getting started → Hardware) — Betaflight docs — https://betaflight.com/docs/wiki/getting-started/hardware/vtx
     Published/updated: 2026 (live docs) · Accessed: 2026-11-15 · Tier: A
     Supports: "Analogue video systems transmit a CVBS signal in either PAL or NTSC"; AT7456 OSD on the FC; SmartAudio/Tramp/MSP and VTX tables; ELRS backpack; HDZero one-way and Raceband-compatible; Goggles 2 can run the Air Unit Lite after firmware (then not V1/V2); Walksnail records to 8/32 GB internal flash; digital OSD drawn in the goggles via MSP DisplayPort.

[S51] OSD Tab — Betaflight docs — https://betaflight.com/docs/wiki/app/osd-tab
     Published/updated: 2026 (live docs) · Accessed: 2026-11-15 · Tier: A
     Supports: OSD devices (MAX7456, digital VTX via MSP DisplayPort); PAL 30×16, NTSC 30×13, HD 53×20 grids; warnings, alarms, timers and post-flight statistics.

[S52] Robu.in — FPV Goggles category and product pages (Walksnail Goggles X/L, DJI Goggles 2/Integra, Skyzone, Eachine, BetaFPV, Orqa) — Robu.in (MACFOS Ltd) — https://robu.in/product-category/fpv-goggles/ ; e.g. https://robu.in/product/caddx-walksnail-avatar-hd-goggles-x/ , https://robu.in/product/dji-goggles-integra/
     Published/updated: live pages · Accessed: 2026-11-15 · Tier: B (₹ price and availability only)
     Supports: ₹ prices "(Incl. GST)" and schema availability as tabulated in 4.4; Goggles X 3-month and Integra 6-month warranty; DJI O4, Goggles 3 and N3 product URLs return empty pages.

[S53] Robu.in — FPV Cameras category filtered by brand "dji" — Robu.in — https://robu.in/product-category/fpv-cameras/
     Published/updated: live page · Accessed: 2026-11-15 · Tier: B (availability only)
     Supports: only two DJI items (DJI O3 Air Unit ₹26,989; Axisflying DJI O3 Air Unit ₹35,924), both out of stock; no O4 listings.

[S54] Robocraze — HGLRC Zeus 800mW, Zeus Pro 1.6W, Zeus 2.5W VTX and Mini AIO 25mW camera/VTX product pages — Robocraze — https://robocraze.com/products/hglrc-zeus-800mw-smart-mounting-20-20-30-30-vtx , https://robocraze.com/products/hglrc-zeus-vtx-pro-1-6w , https://robocraze.com/products/hglrc-zeus-vtx-2-5w , https://robocraze.com/products/mini-aio-fpv-camera-5-8g-40ch-25mw-800tvl-video-transmitter
     Published/updated: updated 2026-11-15 · Accessed: 2026-11-15 · Tier: B (₹ price only)
     Supports: ₹3,799 / ₹5,196 / ₹6,478 / ₹3,199.

[S55] Reliance Digital — product sitemaps — Reliance Digital — https://www.reliancedigital.in/sitemap.xml
     Published/updated: live · Accessed: 2026-11-15 · Tier: B (availability only)
     Supports: DJI items listed are Osmo cameras and gimbals; no DJI FPV goggles or air units.

[S56] Reserve Bank of India — reference rates on the home page — RBI — https://www.rbi.org.in/home.aspx
     Published/updated: "As at 1.00pm of November 13, 2026" · Accessed: 2026-11-15 · Tier: A
     Supports: INR / 1 USD: 94.1997.

[S57] DJI Launches Goggles N3 for Enhanced Immersive Drone Flight Experience — DroneLife (Miriam McNabb) — https://dronelife.com/2024/11/06/dji-launches-goggles-n3-for-enhanced-immersive-drone-flight-experience/
     Published/updated: 2024-11-06 · Accessed: 2026-11-15 · Tier: B
     Supports: N3 priced US$229; compatible with Neo and Avata 2; 1080p, 54° FOV; 2.7 h battery; glasses can be worn.

[S58] DJI Store: Launches, Availability and What Skips the US (2026) — DroneXL — https://dronexl.co/drone-companies/dji/dji-store/
     Published/updated: 2026-10-30 · Accessed: 2026-11-15 · Tier: B
     Supports: O4 Wide and Osmo Pocket 4P cited as examples of launches without US price or availability.

[S59] FPV goggle buying guide 2026 — Zbotic (Jayesh Jain) — https://zbotic.in/fpv-goggle-buying-guide-2026-dji-goggles-vs-walksnail/
     Published/updated: 2026-03-11 · Accessed: 2026-11-15 · Tier: C (assessed for §9 only; not used for facts)
     Supports: assessed as AVOID (centred on O3 and V2; approximate ₹ ranges; unsourced legal statements).

[S60] What is HDZero Digital FPV System (Formerly Shark Byte) — Oscar Liang — https://oscarliang.com/hdzero-digital-fpv-system/
     Published/updated: 2023-04-27 · Accessed: 2026-11-15 · Tier: B
     Supports: HDZero's image gets blocky as signal degrades; DJI's feed tends to freeze when signal is lost rather than degrade gradually; HDZero handles interference better than analog but worse than DJI.

[S61] Review: Walksnail Avatar Digital FPV System (Fatshark Dominator HD) — Oscar Liang — https://oscarliang.com/walksnail-avatar-digital-fpv-system/
     Published/updated: 2022-11-28 · Accessed: 2026-11-15 · Tier: B
     Supports: Avatar latency varies when the signal is weak, as with DJI; onboard recording is unaffected by link breakup, while goggle DVR is affected; full-size VTX up to 1200 mW.

[S62] BetaFPV online store catalogue (product feed) — BetaFPV — https://betafpv.com/products.json
     Published/updated: live feed · Accessed: 2026-11-15 · Tier: A
     Supports: Matrix 1S Brushless Flight Controller (AIO P1 HD VTX) published 2026-08-13 (US$84.99); P1 HD VRX Standard US$99.99 and Nano US$89.99; Air VTX published 2026-08-18.

[S63] DJI O4 Air Unit (product page) — Indian Hobby Center — https://www.indianhobbycenter.com/products/dji-o4-air-unit
     Published/updated: live page · Accessed: 2026-11-27 · Tier: B (₹ price and availability only)
     Supports: Rs 16,499, taxes included; marked "Sold out".

[S64] DJI Goggles 3 (product page) — UAVstore.in — https://www.uavstore.in/dji-goggles-3/
     Published/updated: live page, served 2026-11-27 · Accessed: 2026-11-27 · Tier: B (availability only)
     Supports: page exists with "Out of stock"; price not shown in fetched text.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (awaiting first review) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| O4 / O4 Wide / O4 Pro weights, input voltage, EIRP by region (K1–K3, K9) | confirmed | Added: O4 Pro has 4 GB internal; Wide's 30 dBm is IC, not FCC | [S2] |
| DJI rated latency and range figures (K4, K5, K8) | confirmed | None | [S2] |
| O4 bench standby 2.5–3 min, Pro 20 min; 50 Mbps cap; extra cooling above 25 °C (K26) | confirmed | None (DJI's FAQ says 2.5 min, its install notes say 3 min; "about 2.5–3" stands) | [S3] |
| O4 Wide not sold or serviced in US; third-party goggles unsupported | confirmed | None | [S3] |
| FCC Covered List, 22 Dec 2025; Ninth Circuit Case 26-1029 (K15) | confirmed | None; FCC fact sheet and Wiley/DroneLife also give 22 Dec 2025. Scope is all foreign-made drones, not only DJI | [S6] |
| DJI hard range cap 26 km for O4 | confirmed | None | [S1] |
| Goggles 2 / Integra / G3 / N3 firmware on 23 Oct 2026 | confirmed | None | [S8] |
| Robu.in prices: Goggles L ₹33,969; Goggles 2 ₹72,479; Integra ₹58,599 (K27) | confirmed | Still listed 26–27 Nov, unchanged | [S52] |
| Robu.in Goggles X ₹84,049 in stock (K27) | uncertain | Product page empty and absent from category page on 27 Nov; marked UNCERTAIN in summary, §3.7 unchanged. Eachine EV800 now ₹11,099 (was ₹11,049) | [S52] |
| "No DJI O4 / Goggles 3 listing in India" (K27, §5) | outdated | Indian Hobby Center lists O4 at ₹16,499 (sold out); UAVstore.in lists Goggles 3 (out of stock). Summary, K27 and §5 updated; confidence PROBABLE | [S63][S64] |
| Indicative ₹ range for Goggles 3 (₹75,000–89,000) | uncertain | Flagged: a search snippet quoted about ₹46,999 at UAVstore.in; page price not visible, so left as is with a warning | [S64] |
| RBI rate ₹94.1997/US$ and 1.56–1.94× ratios (K28) | outdated | RBI showed ₹92.9139 on 27 Nov 2026; note added, table left as 15 Nov snapshot | [S56] |
| Caddx prices: Goggles X $459, L $199.99, Ascent goggles $149, Lite+ $39.99; Ascent not Avatar-compatible (K16–K18) | confirmed | None (Black Friday discounts running) | [S25][S33][S29][S30] |
| BetaFPV P1 $37.99, 5 V only (K21, pitfall) | confirmed | None | [S45][S18] |
| Never power a VTX without an antenna (K25) | confirmed | None | [S22] |
| HDZero has no Indian dealer (K29) | confirmed | None | [S42] |
| HDZero Goggle 2 US$699.99 | uncertain | Product page no longer shows the price in fetched text; shop page JS-only. Value kept | [S35][S36] |
| DJI US store prices and "Discontinued" flags (K15, Table 4.2) | uncertain | Store pages need JavaScript; could not re-fetch. 15 Nov values kept | [S14] |
| ArtLynk via-VRX latency (K6, §3.2) | corrected | Source gives 76–80 ms standard and 68–76 ms race mode, so range is 68–80 ms; S17 summary clarified | [S17] |
| Oscar Liang names "O4 Lite" and "US not available from 2026" (§7) | confirmed | None | [S1] |
