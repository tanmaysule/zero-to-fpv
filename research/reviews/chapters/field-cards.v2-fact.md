# Fact review (devil's advocate): site/reference/field-cards.html

- **Reviewer:** fact reviewer, domain-sceptic and currency lens · **Date:** 27 Nov 2026
- **Page reviewed:** `site/reference/field-cards.html` (9 cards, 19 sources), written 27 Nov 2026
- **Binding inputs:** `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`, `process/roles/fact-reviewer.md`
- **Fetches:** about 20 distinct primary or official sources, all with `tools/fetch`; two PDFs and a few pages needed a retry. Where I could not re-confirm a point, I say so.

## Verdict: REVISE (0 critical, 6 major, 14 minor)

The page is careful and mostly right. The "Flying lawfully today" box is word for word decision 002 section 6 (I diffed it). The legal numbers, radio numbers, battery numbers and travel numbers match the register and, where I re-read the primary, the primary. No number a beginner would act on is outright wrong.

REVISE rests on six major findings:

- F1: the failsafe step is written as if every drone runs Betaflight, but the learner's first drone does not.
- F2: nothing says that green on the map is not permission for protected places.
- F3: nothing covers the indoor whoop step that decision 002 recommends.
- F4: the Mumbai order is uncited and expires 13 Dec.
- F5: the Air India drone line is now contradicted by Air India's own page.
- F6: the wind limits skip the learner's own build.

No CRITICAL finding: nothing on the page would lead the learner to break a law or get hurt that the page itself does not already warn about.

---

## Major findings

### F1 · MAJOR · Cards 3, 4 and 8 · Failsafe is described as Betaflight behaviour, but the first whoop is not Betaflight

- **Claim (card 4):** "Failsafe: arm, raise the throttle to a quarter, switch the radio's transmitter module off. Motors stop in about 1.5 s." Card 3: "Betaflight stops the motors 1.5 s after the last good signal". Card 8: "a lost link ends in a fall (Betaflight default: 1.5 s)".
- **Problem:** Card 4 is for "a new or rebuilt quad" and gives the 1.5 s result without a Betaflight condition. Decision 002 section 4 says the Aquila20 kit "does not run Betaflight", and section 3 step 2 says to "test what it does when you switch the radio off, props off, because its failsafe is not documented". The learner's first drone is the Aquila20, so the card tells them to expect a stop in 1.5 s on a drone whose behaviour nobody has documented. Card 3 has the same gap ("tested on the bench (card 4)"). The Rule 30 point in card 8 has the same cause: a lost link on a drone with an unknown failsafe may not end in a fall.
- **Exact fix (card 4, last item):** "**Failsafe:** arm, raise the throttle to a quarter, switch the radio off. On a Betaflight quad the motors stop in about 1.5 s (1.0 s on Betaflight 4.4 builds) and stay off until you disarm and re-arm. On the Aquila20 and any drone that does not run Betaflight the failsafe is not documented: write down what it does and treat it as unknown (it may keep spinning or fly on)." Card 3 failsafe item: "tested on the bench (card 4). Betaflight: motors stop 1.5 s after the last good signal. Other drones: unknown until you have tested." Card 8 item: "(Betaflight default: 1.5 s; other firmware: unknown)".
- **Source:** decision 002 sections 3 and 4. Betaflight wiki, Failsafe (read 27 Nov): Stage 1 "1.5s by default in 4.5, 1.0s in 4.4"; by default "the craft immediately disarms and drops".
- **Checked correct:** the 1.5 s and drop default match CF-41. "Restore the link with arm still on: no restart" is right. The wiki says "the quad will not automatically re-arm itself" and the arm switch must be dropped to disarm before re-arming. Raising the throttle first is also right: the wiki warns that "Just Disarm" applies if throttle was low for 10 s before the test.

### F2 · MAJOR · Cards 1 and 2 · "Fly only in green" is presented as the whole zone test; protected places are missing

- **Claim (card 1):** "Zone: pin your exact take-off spot on the DigitalSky map. Fly only in green…" There is no item about protected places anywhere on the page. Card 8 mentions forest, defence or airport land only for recovering a crashed drone.
- **Problem:** Green is the first check, not a permission. Rule 49(4) says the Rules are "in addition to, and not in derogation of" any other law, and many places a beginner wants to fly sit in green airspace but are barred by other rules. The dossier summary says that at ASI monuments, protected wildlife areas, temple complexes and pilgrimage routes in season "there is no realistic route to permission", and gives enforcement cases (₹1 lakh at Pilibhit Tiger Reserve, Aug 2025; Tirumala, Apr 2025; Kedarnath, Apr 2026). A beginner who reads "green" as "go" and flies at a fort, a lake sanctuary or a temple town is breaking other law. The card names "listed sites" only inside the red-zone item.
- **Exact fix (add to card 1 after "Zone", and one line to card 2):** "**Green is not permission.** Green only covers airspace. Forts and ASI monuments, national parks, sanctuaries and tiger reserves, temples and pilgrimage routes in season have their own bans; assume no, and do not fly there. Ask the landowner, the temple trust or the forest office." Card 2 take-off item: "Not inside a monument, park, sanctuary or temple area."
- **Source:** `india-protected-places-heritage-wildlife` K1, K8 and section 1; Drone Rules Rule 49(4), cited in that dossier K1. I did not re-fetch the ASI visitor code (the dossier marks its text as a draft dated 21 Jul 2025). The "assume no" wording is the safe reading, not a quote.

### F3 · MAJOR · Whole page · No indoor or whoop checks, though decision 002 makes an indoor whoop step 2

- **Problem:** Decision 002 step 2 tells the learner to buy the Aquila20 and says "indoors only, and only if you accept that indoor flying is legally unsettled", with "a large clear room on premises you control, with nobody in the flight area". Every one of the nine cards is outdoor or bench. Card 2 "At the field" does not fit a room. Nothing says what to check indoors: people, pets, ceiling fans, glass, packs left to charge. The page also never carries the CF-06 wording (UNCERTAIN, "never write lawful") except in the top box. If the learner flies indoors, nothing on the cards is for that.
- **Exact fix:** add a short card, "Indoor whoop session (legally unsettled, see the box above)", with: "premises you control, large clear room, nobody in the flight area; pets and children out; fans off, windows and doors shut; nothing breakable or glass in the flight path; props guarded or the room soft-floored; spotter or someone to hear; one pack at a time, charge away from the flight area; the cards 3, 5 and 6 still apply". If a tenth card is out of scope, fold it into card 2 as "At the field or in the room". Do not call it lawful.
- **Source:** decision 002 sections 2, 3 (step 2) and 6; CF-06.

### F4 · MAJOR · Card 1 · The Mumbai order has no source on the page and dies on 13 Dec; only one city is named

- **Claim:** "Local orders: check for a police order (BNSS s.163); they bind every size. Mumbai's runs to 13 Dec."
- **Problem:**
  - I confirmed the fact: the order, ref. CP/XI(6)/163/(11)/2026, signed 5 Nov 2026, bans drones "from 14/11/2026 to 13/12/2026" in Brihanmumbai, punishable under BNS s.223. It is correct as of today.
  - It is a dated claim on a page meant to be printed and kept in a kit bag. After 13 Dec 2026 the card is stale (Mumbai renews about monthly, so the next order is likely, but is not on the page).
  - The Sources list has no entry for the order or for BNSS s.163, so the claim is uncited.
  - It names only Mumbai. The dossier notes that Delhi, Hyderabad, Bengaluru, Ahmedabad, Amritsar and others issue orders, and that many are published only in newspapers. "They bind every size" is stronger than CF-14, which says "none examined exempts nano"; the Mumbai order itself exempts nothing by weight.
- **Exact fix:** "**Local orders:** police can ban drones of every size in a city or district (BNSS s.163), often for a few days around events and festivals. Mumbai renews a city-wide ban about monthly (14 Nov to 13 Dec 2026 at the last check). Ask the local police station; carry any permission in writing." Add to Sources: "Commissioner of Police, Greater Mumbai, order under s.163 BNSS, ref. CP/XI(6)/163/(11)/2026" (https://mumbaipolice.gov.in/files/PressRelease/4080.pdf). Keep the date out of the card line if the page will be printed.
- **Source:** the Mumbai Police order PDF (read 27 Nov, file dated 5 Nov 2026); `india-police-orders-and-security-areas` K8, K9; CF-14 (re-check due 13 Dec).

### F5 · MAJOR · Card 9 · Air India's own page now says a nano drone with a Li battery is carry-on only; the card says "in the hold"

- **Claim:** "**The drone:** in the hold, no batteries, hard case. IndiGo and Air India Express: hold only; Air India: up to 2 kg in either. Confirm yours."
- **Problem:** The learner's likely drone is nano (the Aquila20, about 120 g). Air India's restricted-baggage page (page header dated 27 Nov 2026; I read it today) says for domestic flights: "Nano drones with Li batteries can only be accepted as carry-on baggage", and drones with a battery over 100 Wh "cannot be taken as either cabin or checked-in baggage" (cargo with prior approval). The same page also lists drones up to 2 kg as "Allowed on both" in its table, so Air India's page contradicts itself, and the guide cannot tell which line the airport staff will follow. The dossier (K13, section 7) records the nano line as "not found on Air India's page on 15 Nov 2026" and marks it UNCERTAIN; it is on the page now. BCAS's own list says "Drones of all size" are cabin "No", hold "Yes", with spare batteries cabin only, so a nano with a battery installed on Air India sits between two rules.
- **Exact fix:** "**The drone:** BCAS lists drones as hold-only, no batteries, hard case; IndiGo and Air India Express say the same. Air India's page says up to 2 kg in either, but also that a nano drone with a Li battery is accepted 'only as carry-on': they disagree, so ask Air India in writing before you fly with a nano drone." Update the "As of" to 27 Nov for this item.
- **Source:** Air India, restricted baggage page (https://www.airindia.com/in/en/travel-information/baggage-guidelines/restricted-baggage.html), read 27 Nov. BCAS list via Delhi airport (cabin No, hold Yes for "Drones of all size"). IndiGo's table lists "Drone camera" with the battery not above 160 Wh and was not fully re-read. Dossier `travel-with-gear-and-batteries` K13.

### F6 · MAJOR · Card 1 · The wind limits are the guide's own rules of thumb, miss the learner's builds, and use m/s only

- **Claim:** "forecast gusts under your limit: whoop 3 m/s, 150 g class 4–5, 5-inch 8 on open ground (half near ridges)."
- **Problem:**
  - The numbers match the dossier's Table M, but the dossier says they are "our synthesis, not a manufacturer rating" and that makers publish none for FPV quads. The page presents them as limits without saying so.
  - The learner's own drones fall between the rows. The Aquila20 is about 120 g; the first build (Build B) is a 3-inch of about 214 g. Neither is a "whoop", a "150 g class" or a "5-inch". A learner on a 3-inch who sees "5-inch 8" may take 8 m/s as theirs. The dossier's nearest row (Avata-class and 2.5–3.5-inch cinewhoops, 300–450 g) is "≲5–6 m/s".
  - Indian forecasts and phone apps show km/h, not m/s. A learner cannot compare "3 m/s" with "gusts 15 km/h".
- **Exact fix:** "Forecast gusts under your limit (our rules of thumb, not a maker's rating): whoop under 75 mm, 3 m/s (11 km/h); Aquila20 and other 100–150 g drones, 4 m/s (14 km/h); sub-250 3-inch, 5 m/s (18 km/h); 5-inch, 8 m/s (29 km/h) on open ground, half of that near ridges, trees or buildings. Use the gust figure, not the mean." The 3-inch and Aquila20 rows are my reading of Table M, not a sourced figure: label them so, or have the guardian confirm.
- **Source:** `flight-safety-checklists` Table M and §3.3; `flying-environment-india` Table E (the dossier's own synthesis).

---

## Minor findings

### F7 · MINOR · Card 4 · "Polarity" item: the negative-reading line hides the point of the test
- **Claim:** "**Polarity:** multimeter on DC volts; a negative reading means swapped probes."
- **Problem:** True as a statement (Oscar Liang: "a negative reading… means the probes are reversed"), but the item does not say what to measure. The test exists to catch a reversed plug on the pack or the quad's battery lead. As written, a learner who gets a minus sign just swaps probes and never learns the plug is backwards.
- **Fix:** "**Polarity:** meter on DC volts, red probe on the pin that should be positive (the red wire of the pack plug, then the quad's lead). You should read about 16.8 V on a full 4S pack. A minus sign means probes swapped or the plug wired backwards: swap once and re-check; if it is still minus, the plug is wrong." 
- **Source:** Oscar Liang, multimeter guide (read 27 Nov); the "before connecting power, always make sure polarity and voltage are correct" passage.

### F8 · MINOR · Card 2 · The "10 mm cable shows only from about 8 m" figure is a modelled number for DJI HD, not for analog
- **Claim:** "In goggles a 10 mm cable shows only from about 8 m."
- **Problem:** The dossier derives 8.1 m from "our geometry" for a 155° DJI camera at 1080p (Table C) and warns "Analog video has fewer pixels, so it is worse." The learner's goggles are analog (VR04), where a 10 mm cable fills a pixel at a much shorter distance. The card states one calculated number as a fact for "goggles".
- **Fix:** "In goggles a thin cable can be invisible until you are a few metres away (we calculate about 8 m for a 10 mm cable in DJI HD, less in analog)."
- **Source:** `flight-safety-checklists` section 4 Table C.

### F9 · MINOR · Card 3 · "25 mW (counts antenna gain)" is easy to misread
- **Claim:** "**VTX power:** 25 mW (counts antenna gain)."
- **Problem:** The register says 25 mW e.i.r.p. (CF-17), where "e.i.r.p. includes antenna gain". "Counts antenna gain" does not say that the limit is on radiated power, so a high-gain antenna on a 25 mW setting can exceed it. A beginner will not parse it.
- **Fix:** "**VTX power:** 25 mW as radiated power (e.i.r.p.): a high-gain antenna uses up some of that, so keep the VTX at 25 mW or lower with the stock antenna."
- **Source:** CF-17; G.S.R. 1047(E), 1048(E).

### F10 · MINOR · Card 8 · Reporting line and callout: "within 48 hours" versus "immediately", and "not on DigitalSky" versus Rule 30
- **Claim:** "a serious crash or a missing drone goes to DGCA within 48 hours (Rule 30)"; callout: "it is not 'on DigitalSky'"; "a State design or operational approval".
- **Problems:**
  1. Rule 30 reads: "No later than forty-eight hours after an accident… the remote pilot… shall report the accident to the Director General through the digital sky platform." The text names the platform. The register's "route unclear" is still right (the dossier found no report function on DigitalSky since eGCA, K13: UNCERTAIN), but "it is not on DigitalSky" states a negative the rules text contradicts. Say what we found.
  2. DGCA's non-TC notice has the applicant declare that any accident or incident "will be reported to DGCA immediately". So if the e-mail route ever works for the learner, the duty is stricter than 48 h.
  3. "A State design or operational approval" will read to an Indian beginner as a state government. The dossier quotes "design or operational approval given by a State" without saying what "State" means; do not paraphrase it.
- **Fix:** Callout: "Rule 30 says to report through 'the digital sky platform', but we found no report function there since the move to eGCA, so the route is unclear; see Indian drone law. The 2025 Accident Rules' 24-hour notice covers only drones with a 'design or operational approval given by a State'; whether that reaches hobby drones is UNCERTAIN." Checklist item: "…within 48 hours (Rule 30; the non-TC e-mail route says 'immediately')."
- **Source:** Drone Rules Rule 30 and the "accident" definition (DGCA copy, read 27 Nov: includes "significant damage or goes missing or is completely inaccessible"); DGCA notice declaration (e); `india-legal-status-matrix` K12–K14.

### F11 · MINOR · Card 8 · "Radio off makes a powered quad beep" needs a buzzer
- **Claim:** "Radio off makes a powered quad beep."
- **Problem:** True only if a buzzer is fitted and the lost-signal beeper is on (Betaflight default RX_LOST sequence). Many whoops and some all-in-one builds have no buzzer. A learner who relies on it will not find the drone, and the Aquila20's firmware is not Betaflight (F1).
- **Fix:** "If a buzzer is fitted, switching the radio off makes a powered Betaflight quad beep. Fit one on your build; do not rely on it for a whoop."
- **Source:** `flight-safety-checklists` Table D (`RX_LOST` beeper); decision 002 section 4.

### F12 · MINOR · Card 3 · Failsafe time depends on the Betaflight version
- **Claim:** "Betaflight stops the motors 1.5 s after the last good signal."
- **Problem:** The wiki says Stage 1 is "1.5s by default in 4.5, 1.0s in 4.4". CF-41 uses 1.5 s, which is right for current firmware (2026.6.2), but a second-hand or old-firmware quad is 1.0 s.
- **Fix:** "about 1.5 s on current Betaflight (1.0 s on version 4.4)".
- **Source:** Betaflight wiki, Failsafe (read 27 Nov).

### F13 · MINOR · Card 1 · Yellow is named but never defined
- **Claim:** "**Red and yellow:** no flight without permission (red: within 5 km of an airport, the 25 km border band, listed sites)."
- **Problem:** A beginner reads the zone map in colours and needs to know yellow. The Rules define it: above 400 ft (200 ft between 8 and 12 km of an airport), and from the ground at 5–8 km (CF-12). The card defines only red.
- **Fix:** "yellow: 5–8 km from an airport from the ground up, and above 400 ft (200 ft at 8–12 km); permission from air traffic control."
- **Source:** Drone Rules definition of "yellow zone" (DGCA copy, read 27 Nov: "require permission from the concerned air traffic control authority"); CF-12.

### F14 · MINOR · Card 1 · The UIN item gives no penalty; the ₹1 lakh sits only on red and yellow
- **Claim:** "**UIN:** no UIN, no outdoor flight. Registration is suspended today (box above)."
- **Problem:** The ₹1 lakh figure (Rule 50, "a penalty not exceeding rupees one lakh") is attached only to the red and yellow item. Rule 50 is the general penalty for contravening the Rules, and Rule 49(2) makes only the red or yellow breach cognizable. A learner may think that flying without a UIN in green carries no penalty. I am not claiming a specific figure for that case; the Rules text allows a penalty up to ₹1 lakh for any contravention. Verify wording with the law chapter before adding it.
- **Fix:** "…no outdoor flight. Flying without a UIN breaks Rule 14 and can be penalised (up to ₹1 lakh, Rule 50). Registration is suspended today (box above)."
- **Source:** Drone Rules Rule 50 (read 27 Nov); `india-legal-status-matrix` K15.

### F15 · MINOR · Card 2 · "Over 250 g" has no insurance line
- **Claim:** "**Over 250 g:** keep it in sight, goggles or not."
- **Problem:** CF-09 says the Rules require third-party insurance for micro drones (Rule 44), and the 5-inch alternative is micro. The card tells the 5-inch pilot about line of sight but not insurance.
- **Fix:** "**Over 250 g (micro):** keep it in sight, goggles or not, and note that the Rules require third-party insurance (Rule 44; we found no enforcement against hobbyists)." This is the CF-09 wording.
- **Source:** CF-09, CF-11.

### F16 · MINOR · Card 6 · Missing sand bucket; "balance lead always plugged in" does not apply to 1S packs
- **Problem:** Card 7 says "water or sand" for a tiny fire, and the dossier's charging checklist says "keep a bucket of dry sand within reach", but card 6 (charging) does not list sand. Also "balance lead always plugged in" is for 2S and up; 1S whoop packs have none, and the Aquila20 uses proprietary 2S packs (decision 002 section 4).
- **Fix:** Add to "Place": "a bucket of dry sand within reach". Change to: "cell count right; on a pack with a balance lead, plug it in".
- **Source:** `charging-and-lipo-safety-india` section 4 (step 3 and the sand note); decision 002 section 4.

### F17 · MINOR · Card 1 · NDMA wording: "after the last" should say "after the last thunder"
- **Claim:** "Thunder within 30 s of lightning: go indoors, and stay 30 minutes after the last."
- **Problem:** NDMA's text is "Go indoors if, after seeing lightning, you cannot count to 30 before hearing thunder. Stay indoors for 30 minutes after hearing the last clap of thunder." The card's "the last" has no noun. Also, by the NDMA rule the trigger is a count under 30, which the card has as "within 30 s".
- **Fix:** "Count from the flash to the thunder: under 30 s, go indoors, and stay in for 30 minutes after the last thunder."
- **Source:** NDMA, Guidelines on thunderstorm and lightning, section on the 30/30 rule (read 27 Nov).

### F18 · MINOR · Card 4 · Smoke-stopper setting needs the "unless the VTX is power-hungry" caveat
- **Claim:** "1 A for a 3-inch or smaller, 2 A for a 5-inch".
- **Problem:** Oscar Liang says 1 A is enough for 3-inch builds "if the VTX isn't too power hungry". The learner's later Build A uses a DJI O4 Pro, and a 6S inrush can trip the device falsely (his V2 review). Decision 002 says "smoke stopper set to 1 A" for Build B (analog), which fits.
- **Fix:** "1 A for a 3-inch or smaller with an analog VTX, 2 A for a 5-inch or a power-hungry digital VTX (if it trips with no fault, raise the delay or the current)."
- **Source:** Oscar Liang, Vifly Short Saver V2 review (read 27 Nov); `first-build-skills-tools-and-time` K20 (marked PROBABLE, 2024-11).

### F19 · MINOR · Lede and "How to use" · Both read as if the learner can fly now
- **Claim:** lede "Tick them on your phone at the flying spot, or print them for your kit bag."
- **Problem:** Decision 002 section 6 bans language that suggests flying outdoors is lawful today. The legal box follows the lede, so the page is compliant overall, but the first sentence a reader sees points at a "flying spot". On a printed copy, only the cover sheet has the legal box; cards 2 to 9 do not.
- **Fix:** lede: "…at the flying spot once you hold a UIN, or on the bench today." And add the one-line version of section 6 as the first line under the heading of card 2 and card 3 (it is already the first item of card 1): "As of 27 Nov 2026 DGCA has suspended registration of drones without a type certificate, so no hobby drone can be flown outdoors lawfully in India; indoor flying is legally unsettled."
- **Source:** decision 002 section 6 (the one-line version).

### F20 · MINOR · Sources list · The "not official" note is incomplete, and a travel source is old
- **Problem:** "Items 8 to 12 are useful but not official texts." Item 15 (a Free Press Journal news report of an MSEDCL advisory) is also not an official text, and it is the only support for the "never retrieve anything caught on a line" rule. Item 17 is the BCAS list hosted by Delhi airport (file dated 7 Dec 2023), not a BCAS page; the card cites it for 2026 baggage rules. The card's travel line is marked "As of 15 Nov 2026" while the Air India page changed (F5).
- **Fix:** "Items 8 to 12 and 15 are useful but not official texts. Item 17 is a 2023 copy of the BCAS list." Date the Air India item 27 Nov. Optional: cite the MSEDCL advisory itself or the electricity company's own safety page.
- **Source:** the PDF header (Last-Modified 7 Dec 2023); the source list on the page.

---

## Notes for the guardian (not edits to this page)

1. **CF-03 and the non-TC e-mail route.** The DGCA notice's declaration, which every applicant signs, says all operations will be "in VLOS conditions and within Green Zone areas under our control", no commercial use, and that any accident will be reported "immediately". Even if the route accepts a hobbyist's home build, the conditions are narrower than "fly in any green zone". If the guardian agrees, CF-03 could carry one line on this, and card 1's "Zone" and card 8's "Report" items would follow.
2. **CF-43 and Air India.** The dossier's "UNCERTAIN" on Air India's nano-drone rule is resolved against the card (F5): the line is on Air India's page as of 27 Nov. CF-43 says "wants drones in the hold, without batteries" and should say Air India differs. Re-check date is 5 Jan 2027.
3. **Wind limits** are not in the register. F6 needs either a new CF entry or the label "our rules of thumb".
4. I could not re-confirm the DGCA home-page banner (the page renders by script and my fetch returned no matching text). I did re-read the underlying notice (file dated 19 Nov 2025, "temporarily suspended until further notice"), so the page's CF-02 wording stands on that document; the banner check rests on the guardian's 27 Nov reading.

---

## What I checked and found correct (do not redo)

**Against the primary, read 27 Nov 2026:**
- The "Flying lawfully today" box: identical to decision 002 section 6 (programmatic diff, no differences).
- Suspension notice: "Registration of Non-Type Certified (non-TC) UAS has been temporarily suspended until further notice"; e-mail drone.dgca@gov.in for "locally manufactured non-TC UAS in India (Nano/Model; under Rule 13)"; file dated 19 Nov 2025 (CF-02, CF-03).
- Drone Rules: green 400 ft / 120 m, and 200 ft / 60 m between 8 and 12 km of an operational airport (definitions of green and yellow zone); temporary red zone at most 96 hours, by an officer not below Superintendent of Police, through the digital sky platform (Rule 24); Rule 30, 48 hours, and the "accident" definition (fatal or serious injury, significant damage, or "goes missing or is completely inaccessible"); Rule 50, penalty "not exceeding rupees one lakh" (CF-12, CF-13, CF-15).
- Mumbai order: 14 Nov to 13 Dec 2026, whole Brihanmumbai Commissionerate, BNS s.223, exceptions only police surveillance or written DCP permission (CF-14).
- NDMA 30/30 rule (the 30 s count and the 30 minutes): correct apart from the wording in F17.
- Betaflight Failsafe wiki: hold 300 ms, Stage 1 1.5 s (4.5), Drop default, no auto re-arm with the arm switch still on, "Just Disarm" test trap (CF-41); the card's "no restart" item is right.
- Smoke stopper: 1 A for 3-inch and smaller, 2 A for 5-inch; 12 V bulb on 3S (12.6 V) (F18 for the caveat); Oscar Liang continuity advice (steady beep or near-zero ohms is a short; a brief beep is capacitors).
- BCAS list: "Each person is limited to a maximum of 02 spare batteries", Li-ion up to 100 Wh; drones of all size hold "Yes", cabin "No".
- DGCA Dangerous Goods Advisory Circular 01/2025: power banks and spare batteries in hand baggage only, not in overhead bins, no use or charging of power banks in flight.
- IATA DGR 67th edition: 20 spare batteries (carry-on only); 68th edition: 18 spare batteries, power banks separate (≤100 Wh) (CF-43).
- Watt-hours arithmetic: 4S 1,500 mAh = 14.8 × 1.5 = 22.2 Wh; 6S 1,300 mAh = 22.2 × 1.3 = 28.9 Wh; up to 100 Wh needs no airline approval.
- Analog channel lists (CF-18): I recomputed from the standard band table. A1 5865 and B8 5866 sit at the 5875 edge, A8 5725, B1 5733 and R3 5732 at the 5725 edge; R1 5658, R2 5695, R7 5880, R8 5917, F8 5880 and band E are outside 5725–5875. The card's usable and avoid lists agree.

**Against the register and decision 002 (no contradiction found):** CF-01, CF-02, CF-06 (indoor), CF-08, CF-11, CF-12, CF-13, CF-14, CF-15, CF-16, CF-17, CF-18, CF-41, CF-42 (4.20 V, 4.35 V LiHV, 3.80–3.85 V storage, 1C, 0–45 °C, DJI 5–40 °C, 3.5–3.6 V landing, Li-ion 3.0 V, 112), CF-43. Land at 3.5–3.6 V and the 1S "recover to about 3.5 V" line match the dossier's Betaflight defaults (3.50 V warning, 3.30 V critical).

**Against the dossier only (not re-fetched):** manja seasons (January–February, 15 August); forest-fire season November–June nationally (FSI); AQI above 300 as the no-fly line (the dossier's own go/no-go, India's Very Poor band starts at 301); no sun 12:00–15:00 on heat-wave days; 20-minute cool running water for burns (standard first aid); Air India Express and IndiGo hold-only; CPCB "not airtight" container advice. I did not verify the 1912 electricity helpline: it exists in several states, but Delhi's private distributors and some other states use different numbers, so the "or your DISCOM" wording on the card is the safe part.

**Links:** every `../chapters/*.html` and `../reference/glossary.html` link resolves, and `#registration` exists in `indian-drone-law.html`. The page is not yet listed in `course.js` (0 matches); that is for the shared-asset owner, not this review.
