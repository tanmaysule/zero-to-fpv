# India's drone airspace map: zones, distances, permissions and the pre-flight check

- **Topic ID:** india-airspace-map-zones
- **Part:** B. Indian law and where you may fly
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

India divides the sky above the country into three colours. **Green** means you may fly without asking anyone, up to 400 ft (about 120 m), provided you check the official map first. **Yellow** means you need permission from air traffic control. **Red** means only the Central Government can allow a flight; for a hobbyist, treat red as "no". These colours are defined in Rule 3 and governed by Rules 19–25 of the Drone Rules, 2021; we found no amendment to them from 2021 to November 2026.

The official map is now run by the Airports Authority of India at **digitalsky.aai.aero/digital-sky-map**. It needs no login and works on a phone, although the first load is slow. The old DGCA address shows an expired-certificate warning, so don't use it.

Every airport has the same pattern: red within 5 km, yellow from 5 to 8 km, and from 8 to 12 km you may fly up to 200 ft. Beyond 12 km the sky is green unless something else is marked. In practice, most land within 10 km of a big-city centre is red, so plan to travel out: the nearest fully green land was 3–19 km from the centres we measured.

The map changes every week. Police can add a temporary red zone for up to 96 hours, sometimes with only half an hour's notice. So check the map on the day, at the site, and keep screenshots. Green on the map is necessary but not sufficient: other laws and local orders still apply.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Official airspace map address | https://digitalsky.aai.aero/digital-sky-map (DigitalSky, content managed by the Airports Authority of India); it embeds https://digitalsky.aai.aero/maps/map | VERIFIED | [S9][S11] | 2026-11-15 |
| K2 | Login needed to view the map | No. Viewing is open; filing a flight plan needs an eGCA ID login | VERIFIED | [S5][S9][S11] | 2026-11-15 |
| K3 | Old DGCA address | digitalsky.dgca.gov.in redirects (HTTP 301) to digitalsky.aai.aero, but its TLS certificate expired on 2026-09-20 at 13:13 GMT, so browsers show a security warning first | VERIFIED | [S13] | 2026-11-15 |
| K4 | New host certificate | Valid 2026-10-11 to 2027-04-26 | VERIFIED | [S13] | 2026-11-15 |
| K5 | Map on a phone | Renders at 375 × 812 px; took about 15–20 s to draw on a fast link; about 4.7 MB of uncompressed scripts load before any map data | VERIFIED (direct test) | [S11] | 2026-11-15 |
| K6 | Where zone details appear | Tapping a point on /digital-sky-map opens a "Visualization of Zones" panel (type, validity, height in "ft AGL"); the bare /maps/map page shows no details | VERIFIED (direct test) | [S11] | 2026-11-15 |
| K7 | Green zone (Rule 3) | Up to 400 ft (120 m) where not red or yellow, plus up to 200 ft (60 m) over the band 8–12 km from an operational airport's perimeter | VERIFIED | [S1][S5] | 2026-11 |
| K8 | Yellow zone | Above 400 ft over green land; above 200 ft in the 8–12 km band; from the ground up in the 5–8 km band. ATC permission needed | VERIFIED | [S1][S5][S10] | 2026-11 |
| K9 | Airport red zone | Within 5 km of an airport. Central Government permission needed | VERIFIED | [S6][S10][S12] | 2026-11 |
| K10 | International border band | A 25 km band inside India along the land borders, shown as a restricted (red) zone | VERIFIED | [S6][S10][S12] | 2026-11-15 |
| K11 | Rule 21 | Before every operation the remote pilot must check DigitalSky for notifications or restrictions in the intended area | VERIFIED | [S1] | 2026-11 |
| K12 | Rule 22 | Prior permission is needed for red and yellow zones and none for green (subject to Rule 21). No weight exemption | VERIFIED | [S1] | 2026-11 |
| K13 | Rule 23 | A change of zone takes effect no sooner than 7 days after the map is updated | VERIFIED | [S1] | 2026-11 |
| K14 | Rule 24 temporary red zone | Declared by a State, UT or law-enforcement agency (officer of SP rank or above), for at most 96 h at a time, notified on DigitalSky and shown on the map | VERIFIED | [S1][S10] | 2026-11 |
| K15 | Amendments to Rules 19–25 | None found from 2021 to Nov 2026. The 2022, 2023 and 2024 amendments changed licence wording, forms and ID documents | VERIFIED | [S2][S3][S4][S6] | 2026-11 |
| K16 | Who approves yellow-zone flights | The concerned ATC (AAI, IAF, Navy, HAL etc.) plus IAF Air Defence Clearance through DigitalSky | VERIFIED | [S5][S15] | 2026-11 |
| K17 | Who approves red-zone flights | The Ministry of Civil Aviation and the owner of the red zone | VERIFIED | [S6][S7] | 2026-11 |
| K18 | What a flight-plan application needs | eGCA ID login, the drone's UIN, a Remote Pilot Certificate matching the drone class, and police station selection (interface text also mentions NOCs near aerodromes) | PROBABLE | [S9][S14] | 2026-11-15 |
| K19 | Official processing time for yellow or red permission | None published. Interface text hints at 24–72 h for ATC and at least 30 days for MoCA (unverified) | UNCERTAIN | [S1][S14] | 2026-11 |
| K20 | Green share of India's airspace | About 86% (Rajya Sabha, 3 Feb 2025); "nearly 90%" was the 2021 launch claim, still repeated in 2026 | VERIFIED | [S6][S7][S8] | 2025-02 |
| K21 | Zone counts (Rajya Sabha annexure, source AAI) | 9,969 red zones; 147 airport red (0–5 km); 147 airport yellow (5–8 km); 147 airport yellow (8–12 km); 1 border band (25 km) | VERIFIED | [S6] | 2025-02 |
| K22 | Noida International Airport (Jewar) | Commercial flights since 2026-06-15; on the map as airport zone VIND (number 148) | VERIFIED | [S12][S17][S19] | 2026-11-15 |
| K23 | Navi Mumbai International Airport | Commercial flights since 2025-12-25; on the map as "D. B. Patil International Airport" (VANM, number 149) | VERIFIED | [S12][S21] | 2026-11-15 |
| K24 | Temporary red zones live on 15 Nov 2026 | 8 in all: six in Pune (14 Nov 16:00 to 18 Nov 15:59 IST, about 5 km radius each) and two in Jodhpur (13 Nov 23:00 to 16 Nov 08:00 IST) | VERIFIED (observation) | [S12] | 2026-11-15 |
| K25 | Shortest notice seen for a temporary red zone | About 35 min (created 09:55 UTC, active 10:30 UTC, 14 Nov 2026) | VERIFIED (observation) | [S12] | 2026-11-15 |
| K26 | Large IAF red zones | Created 4 Oct–12 Dec 2024, valid 3 years (to Oct–Dec 2027), up to 99,999 ft; "RED ZONE PUNE" alone has an outer boundary of about 50,000 km² | VERIFIED (observation) | [S12] | 2026-11-15 |
| K27 | Share of land that is red within 10 km of a city centre | Delhi 61%, Mumbai 99%, Bengaluru 63%, Pune 100%, Hyderabad 66%, Chennai 75%, Kolkata 57%, Panaji 19% | VERIFIED (own computation from official data) | [S12] | 2026-11-15 |
| K28 | Distance from centre to nearest fully green land | Panaji 3.2 km, Chennai 5.0 km, Bengaluru 7.0 km, Hyderabad 7.1 km, Kolkata 7.2 km, Delhi 8.5 km, Pune 12.7 km, Mumbai 18.9 km | VERIFIED (own computation, spot-checked) | [S12] | 2026-11-15 |
| K29 | How the 400 ft limit is measured | The Rules say "vertical distance" above the land with no datum; the map labels heights "ft AGL"; no DGCA guidance found. Best reading: height above the ground directly below the drone | UNCERTAIN | [S1][S11][S15] | 2026-11 |
| K30 | Penalty today for breaking the zone rules | Up to ₹1 lakh (Rule 50). Also, Rule 49(2) already makes a Rule 22 breach (flying in red or yellow without permission) a cognizable, non-compoundable offence, so police can act without a court warrant. Rule 50 cites section 10A of the old Aircraft Act, which the Bharatiya Vayuyan Adhiniyam, 2024 replaced from 1 Jan 2025; the Rules continue under it, but we did not check the new Act's penalty clause (UNCERTAIN) | VERIFIED (Rules text); UNCERTAIN (new Act) | [S1][S22] | 2026-11-27 |

## 3. Detailed findings

### 3.1 The legal skeleton: definitions and Rules 19–25

The Drone Rules, 2021 define all three zones in one clause, Rule 3(1)(l) [S1]:

- **Green zone:** airspace above India's land or territorial waters "upto a vertical distance of 400 feet or 120 metre" that is not designated red or yellow, plus airspace up to 200 ft (60 m) "above the area located between" 8 and 12 km from the perimeter of an operational airport [S1].
- **Yellow zone:** airspace where operations are restricted and "shall require permission from the concerned air traffic control authority". The airspace above 400 ft in a green zone and above 200 ft in the 8–12 km band is yellow by definition [S1].
- **Red zone:** airspace (including installations or notified port limits beyond territorial waters) where operations "shall be permitted only by the Central Government" [S1].

| Rule | What it says (paraphrase) | Why a hobby pilot cares |
|---|---|---|
| 19 | The Central Government publishes on DigitalSky a map splitting all Indian airspace into red, yellow and green, at 10 m or finer horizontal resolution [S1] | One national map; it is the legal reference |
| 20 | The map must be interactive and reachable through a machine-readable API, so pilots can plot a flight and see its zone [S1] | Tools other than DigitalSky could in principle use the data (see 3.7) |
| 21 | "Before commencing an unmanned aircraft system operation, a remote pilot shall mandatorily verify the digital sky platform for any notification or restriction" [S1] | The pre-flight check is a legal duty, every flight |
| 22 | No red or yellow operation without prior permission; no permission needed in green, subject to Rule 21 [S1] | No exemption by weight: a 30 g whoop is covered too |
| 23 | Zones can be changed, and a change "shall come into effect no sooner than seven days after the date of such update" [S1] | Permanent changes should give a week's notice (but see 3.2) |
| 24 | A State, UT or law-enforcement agency may declare a temporary red zone for up to 96 h at a time, through DigitalSky, by an officer of SP rank or above; agencies should try to tell UIN holders within 5 km, but not being told "shall not absolve a remote pilot" of the duty to check [S1] | Explains why yesterday's check is not enough |
| 25 | Nodal officers of states, UTs and law-enforcement agencies get direct access to DigitalSky [S1] | Many agencies, not only DGCA, draw zones |

**Penalty.** Rule 50 allows a penalty of up to ₹1 lakh for breaking the Rules [S1]. Rule 49(2) also says that flying in a red or yellow zone without permission (Rule 22) is already a cognizable, non-compoundable offence [S1]. Rule 50 cites section 10A of the Aircraft Act, 1934; the Bharatiya Vayuyan Adhiniyam, 2024 replaced that Act on 1 Jan 2025 and the 2021 Rules are described as framed under it [S22]. We did not check the new Act's penalty clause, so treat the exact penalty path as **UNCERTAIN**. (Other laws may also apply; see dossier india-police-orders-and-security-areas.)

**Status in Nov 2026.** The airspace rules in Part V (Rules 19–25) have not been amended. The 2022 amendment changed licence wording, some rules outside Part V and forms [S2]. The 2023 amendment changed only Form D-4 [S3]. The 2024 amendment (21 Aug 2024) changed registration ID documents [S6][S7]. The Ministry's rules pages list no 2025 or 2026 Drone (Amendment) Rules [S4], and a law-firm review of 2025 reports no new amendment beyond the draft Bill [S22]. As of a June 2026 legal analysis it had not been confirmed as enacted, and we found no 2026 amendment to the 2021 Rules. The draft Civil Drone (Promotion and Regulation) Bill, 2025 keeps the three-zone map at 10 m resolution (Sec. 28). It would add a jail term for flying in a red or yellow zone without permission: up to 3 years or a fine up to ₹1 lakh, or both (Sec. 27(8)). The offence is already cognizable and non-compoundable under Rule 49(2) of the 2021 Rules, and it drops the explicit 96-hour cap on temporary red zones [S16]. It was a consultation draft in Sep 2025 [S22]; tracking its status belongs to dossier india-drone-law-watch.

### 3.2 Where is the official map in Nov 2026? Login, phone, reliability (KQ1)

**Address and operator.** The map is part of DigitalSky, which is now branded and content-managed by the **Airports Authority of India (AAI)** at digitalsky.aai.aero; its footer credits a private developer for design and hosting [S9]. The footer link "Airspace Map" opens **https://digitalsky.aai.aero/digital-sky-map**, which embeds the map application at https://digitalsky.aai.aero/maps/map [S11]. DGCA moved drone registration and certification forms (D-1 to D-5) to its eGCA portal on 3 Jul 2025 [S22][S14]. PIB confirms that "flight plan and airspace map continue to be integrated with the Digital Sky Platform" [S8]. The exact date the platform moved to the AAI domain was not found; the AAI site carries notices dated 20, 21 and 27 May 2026 [S9].

**The old address is broken.** PIB's 2021 release and the guides we checked point to digitalsky.dgca.gov.in [S5][S31][S32]. On 15 Nov 2026 every old path we tried answered with an HTTP 301 redirect to digitalsky.aai.aero. However, the old host's certificate (\*.digitalsky.dgca.gov.in) had expired on **20 Sep 2026 at 13:13 GMT**, and a strict client refused to connect ("certificate has expired") [S13]. A browser therefore shows a full-page security warning before it can follow the redirect. Teach learners not to click through, but to type the new address. The new host's certificate is valid from 11 Oct 2026 to 26 Apr 2027 [S13].

**Login.** None is needed to view. PIB promised this in 2021 [S5], and on 15 Nov 2026 the map loaded without any sign-in [S11]. A login is needed only to file flight plans (with an "EGCA ID / Email") [S9], and for zone creators, who must be government officials [S9][S10].

**Phone.** The map rendered correctly at phone size (375 × 812 px) and took about 15–20 s to draw on a fast connection. Its main scripts total about 4.7 MB and were served uncompressed [S11]. On weak mobile data at a hill or beach site, the first load will be slow, so check before losing signal (and again at the site if you can; see 3.12).

**What you can do on it.** You can search by place name, by coordinates (format "latitude,longitude", e.g. 28.61,77.23), or by uploading a .kml, .geojson, .json, .gpx or zipped shapefile [S11][S14]. Layer switches cover Airport Red, Airport Yellow 5–8 km, Airport Yellow 8–12 km, International Boundary 25 km, Red Zone and Temporary Red Zone, and there is a distance and area tool [S14]. A notice on the map reads: "The Airspace map is dynamic in nature. Please check the zone restrictions before every drone flight." [S11]. Tapping a point on the /digital-sky-map page opens a **"Visualization of Zones"** panel listing every zone there, with type, start and end dates and height. For a point in Chandni Chowk, Delhi it listed four "Airspace - Red Zone" entries ("0-400 ft AGL" and "0-50000 ft AGL") and one "Airport Yellow(5-8Km)" [S11]. Two traps: on the bare /maps/map page, taps show nothing; and at a zone-free point, no panel opens at all [S11].

**Is it reliable?** It is authoritative (Rule 21 names DigitalSky) and the data are live, but treat it with care:

1. *It changes weekly.* Zones we examined were created on 3, 4 and 9 Nov 2026, and temporary zones on 12 and 14 Nov 2026 [S12].
2. *It shows changes at once.* A new permanent red zone created at 07:00 UTC on 9 Nov 2026 carried a start time equal to its creation time [S12]. Rule 23's seven-day lead [S1] is not visible on the map, so treat whatever the map shows as binding.
3. *Labels are poor.* Some zone descriptions read "PLEASE APPROVE" or "IB_DESC_1016". The panel shows codes such as DSRZONE00013964, not who owns a zone or why. The 5–8 km airport band displays its height as "0-0 ft AGL" [S11][S12].
4. *The promised API is not documented.* Rule 20 requires a machine-readable API [S1], but the site's "Interactive Maps API" page rendered no content on 15 Nov 2026 [S9].
5. *Maintenance lapses.* The old address has carried an expired certificate for eight weeks [S13].

At national zoom the map looks like this: India tinted green; thousands of small zones shown as dots; large red areas over Ladakh and Jammu & Kashmir; a red band along the land borders; a large red polygon over the Pune–Solapur region; and red boxes offshore [S11].

### 3.3 Exact geometry: airports, military airfields, borders and ports (KQ2)

**Airports.** Every airport has three nested bands. Under all of them, as everywhere, the 400 ft green ceiling applies.

| Distance from the airport boundary | Zone | Up to what height without permission | Sources |
|---|---|---|---|
| 0–5 km | Airport Red | none (Central Government permission) | [S6][S10][S12] |
| 5–8 km | Yellow from the ground up | none (ATC permission) | [S5][S10] |
| 8–12 km | Green up to 200 ft (60 m), yellow above | 200 ft | [S1][S5][S10] |
| beyond 12 km | Green (unless another zone applies) | 400 ft (120 m) | [S1] |

- The Rules and PIB measure the bands from the "perimeter of an operational airport" [S1][S5]; the DigitalSky FAQ says "within a 5 km radius of the airport" [S10]. Points about 10 km from the centre of the new Noida and Navi Mumbai airports still fell in their 5–8 km bands, which fits measurement from a large airport boundary [S12]. Practical rule: trust the polygons on the map, not a ruler from the terminal.
- The 2021 Rules and PIB release do not spell out the 0–5 km band. The Rajya Sabha annexure lists it as "Airport Red ZONE (airport region 5-KM)" [S6], and the FAQ and map show it as Airport Red [S10][S12].
- "Airport" here is broad. On the map it includes civil airports (e.g. IGI, VIDP), defence airfields (Hindan VIDX, Yelahanka VOYK, Hakimpet VOHK, Dundigal VODG, Tambaram VOTX), HAL's Bengaluru airport (VOBG), flying clubs (Safdarjung) and heliports (ONGC Helibase, Mumbai) [S12].
- There were 147 airports in each band layer in Feb 2025 [S6]. The two new airports are numbered 148 (Noida) and 149 (Navi Mumbai) on the map [S12]. Our count of airport red polygons at low zoom gave 144–165, depending on how overlapping zones are merged [S12].
- Yellow-zone permission at an airport comes from whichever body runs its ATC: "AAI, IAF, Navy, HAL etc." [S5].

**Military airfields and other defence airspace.** Defence airfields get the same 5/8/12 km bands [S12]. Four other kinds of defence zone appear on the map [S12]:

1. Named Air Force stations as red zones, e.g. "Air Force Station Hindan is a defence establishment", Rajokri (created Mar 2025) and Arjangarh.
2. IAF command-wide red zones ("IAF SWAC", "IAF WAC", "IAF SAC", "RED ZONE PUNE", "IAF RED ZONE" at Hyderabad, and "RED ZONE" polygons in NCR and Uttarakhand). These were created between 4 Oct and 12 Dec 2024, run 0–99,999 ft and are valid for three years (table 4.5).
3. Aviation danger areas, e.g. "IAF SAC DANGER AREA (VAD-13)" off Goa.
4. Indian Navy zones (created May 2025, valid to Apr–May 2028, up to 10,000 ft; some are 3 km-radius circles and some extend offshore).

**Borders.** A single zone named "International Boundary" (code DSBRZONE0001) forms a band labelled 25 km inside India along the land borders. The map draws it in red, and the FAQ lists international boundaries as a zone class [S10][S12][S14]. The Rajya Sabha annexure counts it as "coastal area India region_25 KM: 1" [S6], but the map's own code labels the same layer "International Border (25km)" [S14], so the "coastal" wording is a misnomer. Sample points inside the band include the Wagah–Attari crossing, Ferozepur, Jammu, Petrapole, Siliguri, Raxaul, Agartala, Moreh, Tawang, Darjeeling and Gangtok. Barmer town and Dholavira were outside it at our sample points [S12]. Ladakh also has large Intelligence Bureau zones (for example "Nubra and Changthang" at Pangong Tso) [S12].

**Ports and the sea.** The definitions cover territorial waters, and "any installation or notified port limits" beyond them [S1]. There is no separate port layer. The major ports we sampled (JNPT, Mormugao, Kandla, Paradip) were red through Intelligence Bureau (IB), Navy or airport zones [S12]. Offshore, a point 5 km off Chennai's Marina was inside a Navy red zone, and an IB zone covers an offshore area west of Mumbai ("Mumbai-7-2"). A point 20 km off Mumbai had no zone [S12].

### 3.4 How an individual gets yellow- or red-zone permission, and how long it takes (KQ3)

**Who decides.** For yellow zones, the concerned ATC authority decides [S1][S5]. Under the national UTM framework, the IAF's Air Defence Authority also gives Air Defence Clearance through DigitalSky [S15]. For red zones, the Ministry of Civil Aviation and the red-zone owner must both agree [S6][S7]. In an airport red zone, ATC and air-defence clearance follow only after Central Government permission [S15].

**How, in Nov 2026.** DigitalSky's home page now offers online flight planning: "Create Flight Plan → Submit Request → Get Approval → Fly" [S9]. Pilots sign in with an eGCA ID [S9]. The flight-plan module asks for the drone's UIN and the pilot's Remote Pilot Certificate, checks that the certificate's endorsement matches the drone's category and class, and asks the pilot to choose police stations [S14]. Its interface text also mentions NOCs from the AAI station or airport director near aerodromes, but that text sits beside the illustrative examples described below, so treat it as unconfirmed [S14]. The platform has approver roles for ATC, for "AFMLU" (Air Force) units and for MoCA [S14], matching the UTM framework's ATC approval plus IAF Air Defence Clearance [S15]. A red zone's approver is the person its creator named when drawing it [S10]. *Implication:* a hobbyist without a registered drone (UIN) and an RPC cannot even start an application (see dossiers india-registration-uin-egca and india-commercial-line-and-rpc).

**How long.** No official processing time is published in the Rules, the FAQ or the UTM framework [S1][S10][S15]. The flight-plan screen's code contains text such as "Clearance issued by Chennai ATC — typically 48 hrs", "At least 72 hrs before flight via DigitalSky portal" and "Only MoCA can grant entry — minimum 30 days processing" [S14]. These look like sample or illustrative text, not published policy, so they are **UNCERTAIN**. We could not gather pilots' real experiences (see Open questions).

**What this means for a beginner.** Plan to fly in green zones only. In the 8–12 km airport band you may fly without permission as long as you stay at or below 200 ft [S1]. As a planning assumption (ours, not an official figure), treat yellow-zone permission as taking days to weeks, if it is granted at all, and red-zone permission as not available to hobbyists.

### 3.5 How temporary red zones are published (KQ4)

**The mechanism.** A State Government, UT administration or law-enforcement agency, through an officer of Superintendent of Police rank or above, declares the zone "by notifying it through the digital sky platform and highlighting it on the airspace map", for at most 96 hours at a time [S1]. The DigitalSky FAQ repeats that "The maximum validity for such a zone is 96 hours" [S10]. The zone-creator screen enforces this: "For a Temporary redzone, the end date cannot exceed 96 hours from the start date", while permanent zones must last "at least three years" [S14]. Agencies "endeavour" to inform UIN holders within 5 km, but not receiving a notice is no excuse [S1]. The UTM framework lists many central and state "Airspace Management Agencies" with these rights [S15].

**What it looks like in practice (live, 15 Nov 2026).** The Temporary Red Zone layer held 8 zones (table 4.4) [S12]:

- **Pune:** six zones created by the Anti Terrorism Squad around named venues (a hotel, a heritage institute, the Zilla Parishad building, an industrial site, an association office and the Lohegaon technical area). Each has a 5,000 m radius and runs 0–50,000 ft, from 14 Nov 10:30 UTC to 18 Nov 10:29 UTC (96 hours less one minute). All six were **created about 35 minutes before they began** [S12].
- **Jodhpur:** two zones covering the police commissionerate area, up to 5,000 ft, from 13 Nov 23:00 IST to 16 Nov 08:00 IST (57 h), created about 30 hours ahead [S12]. Their agency field reads "Town Planning Department Rajasthan", another sign of rough data entry.

**Longer restrictions are different.** Industry reporting describes a red zone across J&K, Delhi, Punjab, Haryana, Rajasthan and Gujarat from 14 May to 13 Jun 2025, with prior approval from central authorities required [S25][S23]. At a month long, this exceeds Rule 24's 96 hours, so it was not a Rule 24 temporary zone. How it appeared on the map was not verified. Police prohibitory orders (city-wide bans, event orders) are often published only in newspapers or on social media and may not appear on the map at all. They belong to dossier india-police-orders-and-security-areas [S23].

### 3.6 What the map looks like around the eight cities (KQ5)

**Method (our own analysis of the official data, 15 Nov 2026, 15:05–15:15 IST).** We downloaded the public map tiles that the official map uses for Airport Red, Airport Yellow 5–8 km, Airport Yellow 8–12 km, Red Zone, Temporary Red Zone and the border band. We then classified a 1 km grid (about 5,000 points) within 40 km of each city centre, over land only, using the map's own state boundaries as the land mask. Each point was classed in order of precedence: temporary red, red (permanent, airport red or border), yellow (5–8 km), green ≤200 ft (8–12 km) and green ≤400 ft (no zone) [S12]. On eight test points the classifier matched the official point lookup exactly. All eight "nearest green" points were re-checked with the official lookup and showed no zone [S12]. Limits: a 1 km grid misses tiny zones (some are 100 m wide), so red shares are slight underestimates (about ±2 percentage points). It is a snapshot, and Pune's figures include temporary zones live that week. Full figures are in table 4.2.

**The headline.** India is "approximately 86%" green overall [S6], but city cores are not. Within 10 km of the centre, 57–100% of the land is red in the seven metros (Kolkata 57%, Delhi 61%, Bengaluru 63%, Hyderabad 66%, Chennai 75%, Mumbai 99%, Pune 100%); Panaji is 19% [S12]. The nearest fully green land (no zone, 400 ft allowed) is 3–19 km from the centre [S12].

- **Delhi NCR (Connaught Place).** Within 10 km of Connaught Place, 61% of land is red, 19% yellow and 16% green up to 200 ft. Within 40 km the split is 21% red and 63% fully green. The red comes from several layers [S12]:
  - dozens of Intelligence Bureau zones loaded at launch in 2021 (up to 50,000 ft, valid to Sep 2029);
  - a "NEW DELHI DISTRICT" red zone (0–400 ft, from 11 Apr 2025);
  - 0–400 ft zones over markets, hospitals, temples, metro stations, waterworks and Delhi University (the one we inspected, Chandni Chowk, was created from a Delhi Police account on 1 Dec 2025 and is valid to Nov 2028);
  - IGI, Safdarjung and Hindon airport zones, and Air Force Stations Rajokri and Arjangarh;
  - IAF Western Air Command and IAF "RED ZONE" polygons (Dec 2024 to Dec 2027);
  - BPCL sites (3 km circles, 2026), including a pipeline-valve zone near Damdama Lake created on 9 Nov 2026.

  Greenest directions (10–40 km ring): north-west (91% fully green), north (89%) and south (69%). The nearest fully green point is 8.5 km north of Connaught Place (28.7038, 77.1860, Model Town area). Noida Sector 150, Greater Noida (Pari Chowk) and Sohna showed no zone. Yamuna Biodiversity Park and Okhla fall in 8–12 km bands, so green only up to 200 ft (and wildlife rules apply; dossier india-protected-places-heritage-wildlife) [S12].
- **Mumbai (Dadar).** Over half of the 40 km circle is sea. On land, 99% is red within 10 km, 83% within 20 km and 45% within 40 km [S12]. Drivers: the IAF SWAC red zone (Oct 2024 to Oct 2027), IB zones (plus "Mumbai-13", created 3 Nov 2026), Indian Navy zones (May 2025 to Apr 2028), BPCL sites (Sewree, the "Mumbai refinery", a data centre and an R&D centre; 2026), CSMIA (VABB), the ONGC Helibase, and the Navi Mumbai airport (VANM) [S12]. Greenest: south across the harbour (85%), north (65%) and south-east (58%); north-west 0%. The nearest fully green land is 18.9 km north-east (19.1082, 72.9998, east of Thane Creek), and the nearest green-to-200 ft land is 13 km north-east [S12].
- **Bengaluru (MG Road).** Red is 63% within 10 km and 14% within 40 km (68% fully green). Drivers: IB zones, HAL airport (VOBG), Yelahanka AFS (VOYK), Kempegowda (VOBL) and the "IAF SAC RED ZONE" (Dec 2024 to Dec 2027, e.g. around Jalahalli) [S12]. Greenest: south-west (100%), west (98%) and south (91%); north (25%) and north-east (31%) towards the airport are worst. The nearest fully green point is 7.0 km west (12.9756, 77.5405) [S12].
- **Pune (Shaniwar Wada).** All land within 10 km is red, even ignoring temporary zones; during 14–18 Nov 2026, 60% of it was also under temporary zones. Within 40 km, 69% is red and 31% fully green [S12]. There is **no** yellow or 8–12 km green band at all, because the IAF's "RED ZONE PUNE" covers Lohegaon airport's bands. That zone runs from 4 Dec 2024 to 3 Dec 2027, and its outer boundary spans roughly 73.5–76.7°E and 16.8–19.3°N (about 50,000 km² before holes), reaching Baramati, Ahmednagar and Solapur [S12]. Greenest: south-west (95%), south (84%) and west (74%), the Sahyadri side. Sinhagad, Mulshi, Bhor, Lonavala, Mahabaleshwar, Panchgani and Satara all showed no zone; north, north-east and east are 0% [S12]. The nearest fully green point is 12.7 km south-west (18.4381, 73.7700).
- **Hyderabad (Charminar).** Red is 66% within 10 km and 22% within 40 km (58% fully green). Drivers: IB zones, RGIA (VOHS), Begumpet (VOHY), Hakimpet (VOHK), Dundigal (VODG) and an "IAF RED ZONE" (Oct 2024 to Oct 2027) [S12]. Greenest: east (94%), west (92%) and south-east (84%); north is 10%. The nearest fully green point is 7.1 km east (17.3526, 78.5406) [S12].
- **Chennai (Chennai Central).** About 46% of the circle is sea. On land, red is 75% within 10 km and 35% within 40 km (54% fully green). Drivers: IB zones, Indian Navy zones (May 2025 to May 2028, including offshore), Chennai airport (VOMM), Tambaram AFS (VOTX) and BPCL sites, one created on 4 Nov 2026 [S12]. Greenest: north-west (87%) and north (83%); south and south-west are 15–18%. The nearest fully green point is 5.0 km north-west (13.1189, 80.2430) [S12].
- **Kolkata (BBD Bagh).** The most open metro: red is 57% within 10 km but only 10% within 40 km (76% fully green). Drivers: IB zones (including "WestBengal-15", created 3 Nov 2026), Netaji Subhas Chandra Bose airport (VECC), Behala (VEBA) and an Indian Navy zone [S12]. Greenest: north-west (100%), south-east (98%) and west (86%). The nearest fully green point is 7.2 km north-west (22.6269, 88.3108) [S12].
- **Goa (Panaji).** About 45% of the circle is sea. On land, red is 19% within 10 km and 12% within 40 km (70% fully green). Drivers: Dabolim (VOGO), Mopa, IB zones and Indian Navy zones; an IAF danger area lies offshore [S12]. Greenest: east (99%), north-west (97%) and south-east (80%); the south (42%, Dabolim) and north (35%, Mopa) are tighter. The nearest fully green point is 3.2 km east of Panaji (15.4999, 73.8558); Calangute beach showed no zone [S12].

"Fully green" is only the airspace layer. Police orders, protected places, private land and crowds can still rule a site out (see 3.12 and section 5).

### 3.7 Are third-party map apps accurate? (KQ6)

- **Legally, no app can replace DigitalSky.** Rule 21 requires checking "the digital sky platform" [S1].
- **They cannot easily stay current.** Rule 20 promises an API [S1], but the public "Interactive Maps API" page was empty [S9], and the official data change weekly, with temporary zones appearing at about 35 minutes' notice [S12]. Any copy is out of date within days.
- **What we checked:**
  - *DJI FlySafe* uses DJI's own GEO-zone database. DJI tells pilots to follow local laws and says some restricted zones do not appear on its web map [S30]. It is not India's legal map.
  - *AerooTribe's "airspace map"* is a sign-up planning page with a static demo. Its FAQ wrongly says flights in the 8–12 km band "require ATC clearance" [S33]; in fact the Rules allow up to 200 ft there without permission [S1].
  - *Zbotic (Apr 2026)* says yellow zones "extend 25 to 45 kilometres from international airports" (the pre-2021 figure, cut to 12 km in 2021 [S5]). It also claims small drones need a filed flight plan in green zones, which contradicts Rule 22(2) [S1][S32].
  - *insideFPV (Dec 2023)* has the 2021 zone definitions roughly right but points to the dead DGCA address and omits the airport red band and temporary zones [S31].
- **Verdict:** use other apps only as extra warnings. If any app disagrees with DigitalSky, DigitalSky wins. The search budget ran out before more Indian apps could be checked (see Open questions).

### 3.8 How is the 400 ft ceiling measured over hills, cliffs and valleys? (KQ7)

**What the text says.** The Rules never name a datum (reference point). They define the green zone as airspace "above the land areas or territorial waters of India, upto a vertical distance of 400 feet" and the 8–12 km band as "upto a vertical distance of 200 feet ... above the area located between" 8 and 12 km [S1]. Read naturally, this is a layer that follows the surface (land or water) beneath it, not a flat ceiling set at the take-off point.

**Other official usage points the same way.** PIB described the 5–8 km yellow band as starting "above ground" [S5][S34]. The UTM framework defines drone airspace as "Very Low Level (VLL) airspace up to 1000 feet above ground level" [S15]. The official map's zone panel gives every height in "ft AGL" (above ground level), e.g. "0-400 ft AGL" [S11]. We found no DGCA rule, circular or FAQ on sloping ground, and the DigitalSky FAQ is silent [S10]. The web-search budget ran out before a wider search could be made.

**How others do it.** The US FAA uses height above ground level ("cannot be higher than 400 feet above ground level") [S27]. EASA's open-category pages also say "120m above ground level" [S29]. The UK CAA measures from "the closest point of the earth's surface" and warns pilots to adjust their path over hills, mountains and cliffs [S28].

**Our reading and confidence.**

- India's 400 ft is height above the ground beneath the drone, not height above the take-off point: **PROBABLE**. This is an interpretation of the Tier A text, consistent with three official usages, with no contrary source.
- Which ground point counts at a cliff edge (directly below, or nearest): **UNCERTAIN**. India has not adopted the UK's "closest point" test.

**Worked numbers (for teachers).**

- *Cliff:* take off at the top of a 150 m sea cliff, climb 10 m and fly 50 m out to sea. The drone's own altitude readout says about 10 m, but it is about 160 m (525 ft) above the water directly below: above 400 ft, so yellow by the AGL reading. (Under the UK's closest-point test it would be about 51 m from the cliff top, which would be fine.)
- *Valley:* holding altitude while flying off a ridge over ground that falls 200 m adds 656 ft above ground.
- *Slope rule of thumb:* on ground falling with gradient *g*, flying a horizontal distance *x* at constant altitude adds *g × x* of height above the ground. On a 10% slope, that is 10 m for every 100 m. Starting 30 m above ground on a 20% slope, you reach 122 m above ground after (122 − 30) ÷ 0.2 = 460 m.
- *Up-slope:* hugging a 30% slope 30 m above the ground, you can be 300 m above the take-off point after 1 km while still being only 30 m (about 100 ft) above ground. That fits the AGL reading, but visual line of sight still applies (dossier india-fpv-goggles-vlos-legality).
- Drone altitude readouts are normally referenced to the take-off point and cannot sense the ground below without extra terrain data. This is our inference; dossier gps-failsafe-recovery notes terrain-following only in INAV 10.0 release candidates. **So the number on screen is not your height above ground in hilly terrain.**

**Safe practice to teach.** Keep within 400 ft (120 m) of the ground directly below the drone (200 ft in an 8–12 km airport band). Don't fly out over big drops at altitude; follow the terrain down instead. Where the ground below is uncertain (cliffs, gorges, over water from height), stay low.

### 3.9 Do cantonments, defence establishments and other sensitive sites appear as red zones? (KQ8)

**Not systematically.** No "cantonment" layer exists, and cantonments are not marked as a class. Defence and other sensitive sites reach the map in several ways [S12]:

- airfields as airport zones;
- named Air Force stations (Hindan, Rajokri, Arjangarh);
- IAF command-wide zones and Navy zones;
- unnamed Intelligence Bureau zones loaded at launch;
- small 0–400 ft zones over city sites (markets, hospitals, metro stations, waterworks, the Vidhan Sabha); the one we inspected (Chandni Chowk) was created from a Delhi Police account in Dec 2025;
- PSU installations (BPCL depots, a refinery, pipeline valves).

**Spot checks** (one point per site; a small zone elsewhere in a cantonment could be missed) [S12]:

- *Red through other zones:*
  - Delhi Cantonment: IGI airport red.
  - Secunderabad and Bolarum: Begumpet and Hakimpet airport red.
  - Pune NDA and Khadki: IAF Pune zone.
  - Fort William and Barrackpore: IB zones, and a Navy zone at Fort William.
  - Navy Nagar, Colaba: IB and Navy zones.
  - Bengaluru ASC Centre area: HAL airport red and an IB zone.
  - AF Station Jalahalli: IAF SAC zone.
  - Fort St George: IB and Navy zones.
  - Ambala Cantonment: IB zone.
  - Dalhousie (IAF WAC, about 40 km²), Lansdowne and Ranikhet (IAF zones of about 1,900 km² and about 6,700 km² outer area).
- *Yellow only:* Lucknow Cantonment (airport 5–8 km band).
- *No zone at the sample point:* Mhow, the IMA area at Dehradun, Kasauli, Landour (Mussoorie) and Wellington (Nilgiris).

**So:** in the metros, cantonments are usually red because they sit inside other zones. Several hill cantonments are green on the map. Green on the map does **not** mean you may fly over a defence area: other laws and orders apply (dossier india-police-orders-and-security-areas).

### 3.10 New airports: Noida (Jewar) and Navi Mumbai (must-cover)

- **Navi Mumbai International Airport:** Phase 1 was inaugurated on 8 Oct 2025 [S20], and commercial flights began on 25 Dec 2025 [S21]. On the map it appears as "D. B. Patil International Airport" (ICAO VANM, airport zone number 149) with its red and yellow bands. A point about 6.5 km north was in its 5–8 km yellow band [S12]. Nearby IB and BPCL zones (sample points at JNPT and 15 km south-east were red) leave little fully green land close to the new airport [S12].
- **Noida International Airport (Jewar):** DGCA granted the aerodrome licence on 6 Mar 2026 [S17]. The Prime Minister inaugurated Phase I on 28 Mar 2026 [S18], and commercial flights began on 15 Jun 2026 [S19]. On the map it is airport zone 148 (VIND). Points about 6.5 km north and 10.5 km east were in its 5–8 km yellow band, while a point 15 km south had no zone [S12]. While it was under construction, the area had already been declared a red zone (reported Apr 2025) [S26][S23].
- **Lesson:** a new airport brings a new set of 5/8/12 km bands as soon as it is on the map, even before flights start. Check the map, not an old memory of where the airports are.

### 3.11 The Rajya Sabha figures, verified (must-cover)

Rajya Sabha Unstarred Question No. 22 was answered on **3 Feb 2025** by the Minister of State for Civil Aviation, Murlidhar Mohol. Apart from the specified red and yellow zones, "approximately 86% of the airspace is green and available for drone operations" [S6]. Its annexure ("Source: Airports Authority of India") counts [S6]:

- 9,969 "Airspace - Red Zone";
- 147 "Airport Red ZONE (airport region 5-KM)";
- 147 "Airport Yellow (5-8KM)";
- 147 "Airport Yellow (8-12KM)";
- 1 "coastal area India region_25 KM", which is in fact the 25 km international-border band (see 3.3).

MediaNama reported the same 86% figure [S24].

**Corrections to the brief's wording:**

- "As of September 2024" in that answer refers to the **10,208 type-certified drones registered**, not to the zone counts. The zone counts and the 86% are current as of the answer (Feb 2025) [S6].
- The 2021 launch claim of "nearly 90%" green [S7] is still repeated in a Feb 2026 PIB paper [S8]. Prefer the 86% figure, which is newer and based on counted zones.
- Since Feb 2025 many more zones have been added: Navy (May 2025), the New Delhi district (Apr 2025), Delhi Police (Dec 2025), BPCL (2026), IB batches (Nov 2026) and AF stations (2025) [S12]. The true green share today is therefore probably below 86%; we did not recompute it.

### 3.12 Rule 21's mandatory pre-flight check, and a screenshot-based routine (must-cover)

Rule 21 makes the check a legal duty before *every* operation [S1]. Two facts shape the routine: temporary zones can appear with about 35 minutes' notice [S12], and Rule 24(3) says not being told is no excuse [S1]. The routine below is our specification for teachers and engineers. It is a recommendation; the Rules prescribe no method and no record-keeping.

**Spec: the "map-check record"**

*Inputs:* launch point (latitude, longitude to 4 decimals); planned flight area (radius or outline); planned maximum height; date and time window.

*When:*
- (a) a planning check the day before or that morning;
- (b) a go/no-go check at the site, within 30 minutes before the first take-off;
- (c) a fresh check before each new site, or if more than about 2 hours pass. (These timings are our recommendation; Rule 21 says only "before commencing" [S1].)

*Steps:*
1. Open **https://digitalsky.aai.aero/digital-sky-map** in a fresh tab. If the browser shows a certificate warning, you are on the old DGCA address; stop and type the new one [S13].
2. Wait until the map has drawn (allow up to a minute on mobile data) [S11]. Choose "Coordinates" and enter "lat,lon" [S14]; a marker appears.
3. Open the layer menu and make sure every zone layer is on: Airport Red, Airport Yellow 5–8, Airport Yellow 8–12, International Boundary 25 km, Red Zone and Temporary Red Zone [S14].
4. **Point check.** Tap the launch point and read the "Visualization of Zones" panel [S11]:
   - only an Airport Yellow 8–12 km entry listed: green up to 200 ft;
   - "Airspace - Red Zone", "Airport Red", "Airport Yellow(5-8Km)", a temporary red zone or the international boundary listed: **do not fly without permission**;
   - no panel opens: zone-free (green up to 400 ft), *but only after step 5 confirms the lookup works*.
5. **Control tap.** Tap any visibly coloured zone nearby; its panel must open. If it does not, the lookup isn't working; treat this as "could not verify" [S11].
6. **Area sweep.** Zoom out to show at least 5 km around the launch point (temporary zones seen were about 5 km in radius [S12]; Rule 24 notifies UIN holders within 5 km [S1]). Tap any temporary red zone there and note its start and end times. Tap 3–5 points on the edge of the planned flight area.
7. **Screenshots.** Each must show the address bar or site header, the marker, the scale bar and the device clock:
   - A, the context view (about 5 km radius);
   - B, the point-check panel (or the empty state) plus the control-tap panel;
   - C, any temporary zone's details.
8. **Log.** Record the date, the check time (IST), coordinates, the result (Green 400 / Green 200 / Not allowed), zone codes listed, the nearest temporary zone and its end time, the planned maximum height, and the screenshot file names. Keep the record with your flight log; we suggest at least one year (our recommendation; no legal retention rule found).

*What the record proves:* that you met Rule 21 at a stated time. It is not a permission, and it says nothing about police orders, protected places or private land.

**When the portal is unreachable**

1. Is it the address? A certificate warning means the old DGCA link [S13]; use digitalsky.aai.aero/digital-sky-map.
2. Retry: reload, switch between Wi-Fi and mobile data, or try another browser or device. Allow up to a minute for the first load of about 4.7 MB [S11].
3. Still down:
   - **No successful check today: do not fly.** Rule 21 cannot be met.
   - **A successful check earlier today, with screenshots:** the Rules set no time limit on the check, so this is legally grey. But a temporary zone can appear within about 35 minutes [S12], and missing a notice is no excuse [S1]. Our recommendation is **don't fly**. If teachers choose to describe any exception, it must be labelled as a judgement call, never as legal clearance.
   - Report the outage to DigitalSky's toll-free numbers, 1800-120-7202 or 1800-120-7208 (9 am–6 pm, Monday–Friday) [S9]. This is of little use at weekends.
4. Never substitute a third-party app or an old screenshot from another day [S1].

## 4. Data tables

### 4.1 Vertical limits by area (no permission needed up to the "green ceiling")

| Where you are | Green ceiling | Above it | Sources |
|---|---|---|---|
| Ordinary green area (no zone on the map) | 400 ft (120 m) | Yellow (ATC permission) | [S1] |
| 8–12 km from an airport boundary | 200 ft (60 m) | Yellow | [S1][S10] |
| 5–8 km from an airport boundary | 0 (yellow from the ground) | Yellow | [S5][S10] |
| 0–5 km from an airport boundary | 0 (Airport Red) | Red | [S6][S10] |
| Any Red Zone, Temporary Red Zone or the 25 km border band | 0 | Red | [S1][S12] |

Teaching arithmetic: for a point-sized airport, the 12 km disc covers π × 12² = 452 km². Of that, 78.5 km² (17%) is red, 122.5 km² (27%) is the 5–8 km yellow ring and 251.3 km² (56%) is the 8–12 km band. For a real airport, add the perimeter effect (Steiner's formula: area within *r* of a convex outline = A + P·r + π r²). For example, a 4 km × 1 km airfield has 132.5 km² within 5 km, 285.1 km² within 8 km and 576.4 km² within 12 km.

### 4.2 Zones around eight cities (land only, 1 km grid, 15 Nov 2026 about 15:10 IST) [S12]

| City (centre point) | Within 10 km: red / yellow / green ≤200 ft / green ≤400 ft (%) | Within 40 km: red / yellow / green ≤200 ft / green ≤400 ft (%) | Sea share of 40 km circle | Nearest fully green land | Greenest directions (green ≤400 ft share of land 10–40 km out) |
|---|---|---|---|---|---|
| Delhi (Connaught Place, 28.6315, 77.2167) | 60.9 / 18.9 / 16.4 / 3.8 | 20.7 / 5.8 / 10.4 / 63.1 | 0% | 8.5 km N | NW 91%, N 89%, S 69% |
| Mumbai (Dadar, 19.0178, 72.8478) | 99.4 / 0.6 / 0.0 / 0.0 | 45.0 / 5.2 / 10.3 / 39.6 | 51% | 18.9 km NE | S 85%, N 65%, SE 58% |
| Bengaluru (MG Road, 12.9756, 77.6050) | 63.1 / 12.3 / 18.6 / 6.0 | 13.9 / 6.8 / 11.1 / 68.2 | 0% | 7.0 km W | SW 100%, W 98%, S 91% |
| Pune (Shaniwar Wada, 18.5195, 73.8553) | 100.0 (59.6 temporary) / 0 / 0 / 0 | 69.3 (4.7 temporary) / 0 / 0 / 30.7 | 0% | 12.7 km SW | SW 95%, S 84%, W 74% |
| Hyderabad (Charminar, 17.3616, 78.4747) | 65.9 / 13.9 / 17.7 / 2.5 | 22.4 / 8.4 / 11.1 / 58.0 | 0% | 7.1 km E | E 94%, W 92%, SE 84% |
| Chennai (Chennai Central, 13.0827, 80.2707) | 74.8 / 5.0 / 7.4 / 12.9 | 34.7 / 4.7 / 7.0 / 53.7 | 46% | 5.0 km NW | NW 87%, N 83%, W 61% |
| Kolkata (BBD Bagh, 22.5726, 88.3497) | 56.7 / 10.2 / 28.0 / 5.1 | 10.1 / 4.4 / 9.4 / 76.1 | 1% | 7.2 km NW | NW 100%, SE 98%, W 86% |
| Goa (Panaji, 15.4909, 73.8278) | 19.2 / 8.4 / 19.6 / 52.8 | 11.5 / 6.1 / 12.4 / 70.0 | 45% | 3.2 km E | E 99%, NW 97%, SE 80% |

### 4.3 Platform facts (15 Nov 2026)

| Item | Value | Sources |
|---|---|---|
| Map page to use | https://digitalsky.aai.aero/digital-sky-map | [S9][S11] |
| Map application (no details panel) | https://digitalsky.aai.aero/maps/map | [S11] |
| Old address | digitalsky.dgca.gov.in: 301 to the new host; certificate expired 2026-09-20 13:13 GMT | [S13] |
| New-host certificate | Valid 2026-10-11 to 2027-04-26 | [S13] |
| Login to view | None | [S11] |
| Login to file a flight plan | eGCA ID or email plus password | [S9] |
| Search modes | Keyword (place), Coordinates ("lat,lon"), Files (.kml/.geojson/.json/.gpx/.zip) | [S11][S14] |
| Layers | Airport Red; Airport Yellow 5–8 km; Airport Yellow 8–12 km; International Boundary 25 km; Red Zone; Temporary Red Zone; sub-district boundaries | [S14] |
| First-load size | About 4.7 MB of uncompressed scripts, plus map tiles | [S11] |
| Support | 1800-120-7202 and 1800-120-7208, 9 am–6 pm, Monday–Friday | [S9] |

### 4.4 Temporary red zones live on 15 Nov 2026 [S12]

| Place | Number | Recorded agency | Ceiling | Start (IST) | End (IST) | Duration | Created | Size |
|---|---|---|---|---|---|---|---|---|
| Pune (six named venues) | 6 | Anti Terrorism Squad | 50,000 ft | 14 Nov 16:00 | 18 Nov 15:59 | 96 h less 1 min | 14 Nov 15:25–15:26 (about 35 min before) | 5,000 m radius each |
| Jodhpur (commissionerate area) | 2 | "Town Planning Department Rajasthan" | 5,000 ft | 13 Nov 23:00 | 16 Nov 08:00 | 57 h | 12 Nov 16:39 | About 5 km radius |

### 4.5 Large IAF red zones (all 0–99,999 ft, permanent, three-year validity) [S12]

| Zone title on the map | Start | End | Where we met it |
|---|---|---|---|
| IAF SWAC RED ZONE | 4 Oct 2024 (Mumbai record); 7 Oct 2024 (Jaisalmer record) | 3 Oct 2027; 6 Oct 2027 | Around CSMIA, Mumbai; Pune; Jaisalmer |
| IAF RED ZONE | 7 Oct 2024 | 6 Oct 2027 | Hyderabad |
| RED ZONE PUNE | 4 Dec 2024 | 3 Dec 2027 | Pune, NDA, Khadki, Baramati, Ahmednagar, Solapur (outer boundary about 50,000 km²) |
| RED ZONE | 4 Dec 2024 | 3 Dec 2027 | SE of Delhi near Faridabad; Ranikhet (about 6,700 km²); Lansdowne (about 1,900 km²) |
| IAF SAC RED ZONE | 5 Dec 2024 | 4 Dec 2027 | Bengaluru (e.g. Jalahalli) |
| IAF WAC RED ZONE | 12 Dec 2024 | 11 Dec 2027 | Delhi area; Dalhousie (about 40 km²) |

(Areas are for the outer boundary of the polygon that contains our sample point. Holes inside the polygon are not subtracted.)

### 4.6 Spot checks at scenic places: zone status only, one sample point each, 15 Nov 2026 [S12]

These are not destination verdicts (see dossiers destination-atlas-himalaya and destination-atlas-rest-of-india).

| Map result at the sample point | Places |
|---|---|
| No zone (green up to 400 ft) | Munnar, Ooty, Kodaikanal, Madikeri (Coorg), Hampi, Gokarna, Udaipur, Varkala, Swaraj Dweep (Havelock), Manali, Rishikesh, Mussoorie (Mall Road), Kaza (Spiti), Lonavala, Mahabaleshwar, Panchgani, Mulshi, Sinhagad, Bhor, Satara, Nashik, Calangute |
| IB red zone | Nainital, Shillong; Shimla (plus the Shimla airport 8–12 km band) |
| Airport red plus IB zone | Leh |
| IB zone "Nubra and Changthang" | Pangong Tso (Lukung) |
| 25 km border band | Darjeeling, Tawang; Gangtok (plus an IB zone and the Pakyong airport 8–12 km band) |
| IAF red zones | Dalhousie, Lansdowne, Ranikhet; Jaisalmer (plus airport red and IB); Ahmednagar, Baramati, Solapur (Solapur also airport red) |

## 5. India-specific notes

- **Everything here is Indian law,** and the map is national, but the zones are drawn by many agencies: AAI (airports), IAF, Navy, the Intelligence Bureau, state police and PSUs such as BPCL [S12][S15]. Expect zones to appear wherever an agency decides to protect something, including markets, hospitals, metro stations and pipelines [S12].
- **Big-city reality:** India is about 86% green [S6], but metro cores are mostly red. A Delhi, Bengaluru, Hyderabad or Kolkata flyer usually needs a 7–9 km drive in the right direction for fully green land; Mumbai needs about 19 km, Pune about 13 km, and Chennai and Panaji only 3–5 km (table 4.2) [S12].
- **Scenic regions are patchy.** Large IAF zones cover hill areas in Kumaon and Garhwal (Ranikhet, Lansdowne) and much of the Deccan east of Pune. Meanwhile, the Western Ghats west of Pune, the Nilgiris, Munnar and Coorg sample points were green [S12]. The destination atlases must check each spot.
- **Coasts:** zones continue over the sea. A point 5 km off Chennai's Marina was inside a Navy red zone; IB zones cover sea areas off Mumbai; and an IAF danger area lies off Goa [S12]. So check the over-water part of any beach flight too (see also dossier destination-atlas-rest-of-india).
- **Connectivity:** the map's first load is about 4.7 MB [S11]. Many scenic sites have weak data, so do the planning check at home and keep the screenshots.
- **Events and VIP visits** drive temporary zones (the Pune venues of Nov 2026) [S12]. Festival seasons, elections and visits are when to expect them; the police side (prohibitory orders) is covered in dossier india-police-orders-and-security-areas.
- **2027 cliff edge:** the large IAF zones expire between Oct and Dec 2027 unless renewed [S12]. Re-verify the city and destination findings then.
- **Platform split:** registration, UIN and RPC are on eGCA (DGCA), while the map and flight plans are on DigitalSky (AAI) [S8][S22].

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "No drones within 25–45 km of an airport." | The yellow zone was cut from 45 km to 12 km in 2021 [S5]; the bands are now 5, 8 and 12 km [S10]. Some 2026 web pages still repeat 45 km [S32]. |
| "The 8–12 km ring needs ATC clearance." | It is green up to 200 ft (60 m); only above that needs ATC [S1][S10]. |
| "My 250 g (or 30 g) drone is exempt from zones." | Rule 22 has no weight exemption [S1]. |
| "The map is at digitalsky.dgca.gov.in." | It moved to digitalsky.aai.aero; the old address shows an expired-certificate warning [S13][S9]. |
| "It was green last week, so it's green today." | New zones appear weekly, and a temporary red zone can appear about 35 minutes before it starts [S12]. |
| "Green zone means I'm allowed to fly here." | Green means only that no airspace permission is needed. Police orders, protected places, private land, VLOS and registration still apply (see the dossiers named in section 3). |
| "86% of India is green, so most places near me are." | Within 10 km of metro centres, 57–100% of land is red [S12]. |
| "400 ft is measured from where I took off." | The Rules measure "vertical distance" above the land, and the map gives heights in ft AGL [S1][S11]. Flying off a cliff can put you far above 400 ft AGL. |
| "If tapping shows nothing, the spot is green." | On the bare /maps/map page, taps never show anything. On the right page, no panel can also mean a failed lookup, so do a control tap on a coloured zone [S11]. |
| "A red zone can never be flown." | Legally, MoCA and the zone owner can permit it [S6]; in practice this is not a hobby route. |
| "An app says green, so I'm fine." | Rule 21 requires checking DigitalSky itself [S1]. |
| "Yellow-zone permission is instant." | It needs an eGCA login, UIN and RPC, plus ATC and IAF clearance; no timeline is published [S14][S15]. |
| "The panel's '0-0 ft AGL' for the 5–8 km band means no limit." | It is a display quirk; the 5–8 km band is yellow from the ground up [S5][S11]. |

## 7. Uncertainty, disagreements, fast-changing items

- **400 ft datum:** there is no official definition and no DGCA guidance was found (section 3.8). The AGL reading is PROBABLE; the cliff-edge treatment is UNCERTAIN.
- **Rule 23 versus the map:** the Rule promises 7 days' notice of changes [S1], but the map shows new permanent zones from the moment they are created [S12]. Which governs legally is unclear; we advise treating the map as binding.
- **"Perimeter" versus "radius":** the Rules and PIB measure airport bands from the perimeter [S1][S5]; the FAQ says "radius" [S10]. Our observations fit the perimeter reading [S12].
- **Processing times:** none are published. The interface text ("typically 48 hrs", "minimum 30 days") is unverified [S14].
- **Data flags:** many displayed permanent zones carry an "is_active: false" flag in the map's data, while temporary zones show "true". Its meaning is undocumented, and the zones are still drawn and listed as red [S12].
- **86% versus 90%:** official sources give both; 86% (Feb 2025, from counted zones) is newer [S6][S7][S8]. Neither reflects zones added in 2025–2026.
- **Fast-changing:** IAF zones expire Oct–Dec 2027, the Delhi Police zone we inspected (Chandni Chowk) in Nov 2028, and the IB 2021 zones in Sep 2029 [S12]. The draft Bill could replace the Rules [S16]. The old DGCA domain may be fixed or retired [S13], and the exact date of the AAI switchover is unknown.
- **Our city numbers:** a single-afternoon snapshot on a 1 km grid; tiny zones are under-counted; the land mask follows the map's state boundaries [S12].
- **Spot checks:** each place was tested at one point only; a nearby zone could exist [S12].

## 8. Teaching hooks

- **The airspace layer cake.** Picture a transparent green slab, 400 ft thick, lying on India and following every hill and valley. Around each airport a red cylinder 5 km out, a yellow ring to 8 km, and a thinner (200 ft) green slab out to 12 km. Above the slab, everything is yellow. A side-view diagram shows this best.
- **Widget 1, "Airport rings":** inputs are the distance from the airport boundary *d* (km) and the planned height *h* (ft). The rule:
  - if d < 5, red;
  - else if d < 8, yellow;
  - else if d < 12 and h ≤ 200, green;
  - else if d < 12, yellow;
  - else if h ≤ 400, green;
  - else yellow.

  Add a toggle for "inside a red or temporary zone", which forces red. Show the permission needed (none, ATC + IAF, or MoCA + owner).
- **Widget 2, "Cliff and slope":** inputs are terrain profile (flat, slope % or cliff height), take-off point, flight path and height above take-off. Plot the ground, the drone path, the 400 ft-AGL line and the readout ("altitude above take-off"). Formula: AGL = (take-off ground elevation + height above take-off) − ground elevation under the drone. Teach that the readout ≠ AGL.
- **Widget 3, "City reality":** stacked bars (red / yellow / green ≤200 / green ≤400) within 10, 20 and 40 km for the eight cities (table 4.2), with the "nearest green" distance. A good counterweight to "86% green".
- **Widget 4, "Check like a pilot":** a guided checklist that implements the map-check record (section 3.12) with timers for "last check" and "temporary zone ends", and outputs go or no-go. Don't embed or mirror the official map: Rule 21 requires checking DigitalSky itself, and a copy would go stale.
- **Timeline demo:** a temporary zone created at 15:25 IST and active at 16:00 IST for 96 hours, to show why the at-site check exists [S12].
- **Analogy:** the map is the traffic signal for the sky. Green lets you go, but you still obey other road rules (police orders, private land).
- **Area arithmetic:** use Steiner's formula (A + P·r + π r²) to show why a long runway adds so much yellow and red (section 4.1).

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | DigitalSky Airspace Map — AAI | https://digitalsky.aai.aero/digital-sky-map | interactive | live (Nov 2026) | beginner | EXCELLENT (as the tool) | The only legal check (Rule 21); layers; "Visualization of Zones" panel | No tutorial; slow first load; details only on this page; codes, not names |
| R2 | DigitalSky FAQ — AAI | https://digitalsky.aai.aero/faq | docs | undated (live Nov 2026) | beginner | GOOD | Airport sub-zones; temporary red zone up to 96 h; zones appear after approval | Written for zone creators; nothing on 400 ft, hobby permissions or the old URL |
| R3 | "Ministry of Civil Aviation releases India's airspace map for drone operations" — PIB | https://pib.gov.in/PressReleasePage.aspx?PRID=1757850 | article | 2021-09-24 | beginner | GOOD (definitions) | Its "top 10 features" list is still the clearest official summary of green and yellow | Old DGCA address; no airport red band, temporary zones or 2024–26 changes |
| R4 | Drone Rules, 2021 (Gazette) — MoCA | https://egazette.gov.in/WriteReadData/2021/229221.pdf | docs | 2021-08-25 (Part V unamended) | deep | EXCELLENT (primary) | Rule 3 definitions and Rules 19–25 | Legal text; no diagrams |
| R5 | National UTM Policy Framework — MoCA | https://digitalsky.aai.aero/pdf/UTM-Policy-Framework.pdf | docs | 2021-10-24 | deep | GOOD | Who approves what: ATC, IAF Air Defence Clearance, zone agencies | Policy, not a how-to |
| R6 | Rajya Sabha USQ 22 (with annexure) — MoCA | https://sansad.in/getFile/annex/267/AU22_f8JInJ.pdf?source=pqars | docs | 2025-02-03 | intermediate | GOOD | The 86% figure and zone counts | Snapshot; misleading "coastal" label |
| R7 | "India's Drone Ecosystem" — PIB Research Unit | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf | article | 2026-02-17 | beginner | GOOD | eGCA versus DigitalSky split | Repeats the 2021 "90%" claim |
| R8 | "Drone Law in 2025: India & Global Year in Review" — Sigma Chambers | https://www.sigmachambers.in/post/2025-drone-law-wrap | article | 2026-01-05 | intermediate | GOOD | Context: eGCA move, draft Bill | No map guidance |
| R9 | "What is the Air Space Map of India?" — insideFPV | https://insidefpv.com/blogs/blogs/what-is-the-air-space-map-of-india | article | 2023-12-04 | beginner | OUTDATED | Readable overview of the 2021 zones | Dead DGCA URL; no airport red band or temporary zones |
| R10 | "Indian Airspace Zones: Where Can You Fly Your Drone" — Zbotic | https://zbotic.in/indian-airspace-zones-where-can-you-fly-your-drone/ | article | 2026-04-01 | beginner | AVOID | — | Pre-2021 "25–45 km" yellow zones; invented green-zone flight-plan duty; dead URL |
| R11 | "Drone Airspace Compliance & Pre-Flight Planner" — AerooTribe | https://www.aerootribe.com/airspace-map | interactive (demo) | undated | beginner | AVOID | — | Marketing page; static demo; wrong on the 8–12 km band |
| R12 | GEO Zone Information — DJI FlySafe | https://fly-safe.dji.com/nfz/nfz-query | interactive | undated | beginner | GOOD (DJI owners only) | Understanding DJI's own geofence warnings | Not India's legal map; some zones hidden |
| R13 | "Where you can fly (points 3 to 9)" — UK CAA | https://www.caa.co.uk/drones/open-category/drone-code/where-you-can-fly-points-3-to-9/ | article | undated | beginner | GOOD (concept only) | Clear plain-English treatment of height over hills and cliffs | UK law, not India |

**Is existing material good enough?** Only partly. The official map (R1), the FAQ (R2), the PIB definitions (R3) and the Rules (R4) should be linked, and the learner told to use R1 before every flight. But no existing explainer is current, accurate and beginner-friendly on what changed in 2025–2026: the AAI address and the expired DGCA certificate, the 0–5 km airport red band, how temporary zones appear and how fast, the large IAF zones, what the map means around Indian cities, how to measure 400 ft in hills, how to get permission in practice, and a check routine for when the portal fails. The popular Indian web pages are outdated or wrong (R9–R11). **We must build our own** lesson, diagrams and the "map-check record" routine, linking to R1–R4 for the authoritative parts. No videos were evaluated (search budget exhausted).

## 10. Open questions

1. When exactly did DigitalSky move to AAI's digitalsky.aai.aero, and will the old DGCA domain's certificate be renewed or the domain retired?
2. Has DGCA or MoCA issued any guidance on measuring the 400 ft and 200 ft limits over sloping terrain, cliffs or water? None was found, but the search was cut short by the shared search budget.
3. What are real processing times and approval rates for yellow-zone flight plans filed by individuals on the new DigitalSky? No official SLA exists, and community reports were not gathered.
4. Do the interface texts ("typically 48 hrs", "minimum 30 days processing", "72 hrs before flight") reflect any actual policy?
5. What does the "is_active: false" flag on displayed permanent zones mean, and does Rule 23's 7-day lead apply anywhere in practice?
6. What is the current national green share and red-zone count after the 2025–2026 additions? Not recomputed.
7. How did the 14 May–13 Jun 2025 north-west India red zone appear on the map, and under what legal instrument?
8. Will the large IAF zones be renewed when they expire (Oct–Dec 2027)?
9. Is there a documented public API for third parties (Rule 20)? A Swagger path exists in the site code, but the "Interactive Maps API" page was empty.
10. Which other Indian third-party apps claim to show DigitalSky zones, and how accurate are they? Does DJI's GEO database include any DigitalSky red zones in India? Not checked (search budget).
11. Are there good current video tutorials on using the AAI map? Not evaluated.

## 11. Sources

[S1] Drone Rules, 2021 (G.S.R. 589(E)) — Ministry of Civil Aviation, Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 3(1)(l) definitions; Rule 19 (map, ≤10 m resolution); Rule 20 (interactive, API); Rule 21 (mandatory pre-flight verification); Rule 22 (prior permission red/yellow); Rule 23 ("no sooner than seven days"); Rule 24 (temporary red zone ≤96 h, officer ≥ SP, 5 km notice, no absolution); Rule 25; Rule 50 (≤₹1 lakh).

[S2] Drone (Amendment) Rules, 2022 — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2025-11/drone-amendment-rules-2022-dated-11-feb-2022.pdf
     Published/updated: 2022-02-11 · Accessed: 2026-11-15 · Tier: A
     Supports: amends Rule 3 (RPC definition), Rule 16, Parts VI–VIII and XII ("licence" to "certificate"), Rules 34, 35, 53 and forms; nothing in Part V.

[S3] Drone (Amendment) Rules, 2023 — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2023-10/Drone%20(Amendment)%20Rules,%202023.pdf
     Published/updated: 2023-09-27 · Accessed: 2026-11-15 · Tier: A
     Supports: only Form D-4 identity documents changed.

[S4] Rules (current list and archive) — Ministry of Civil Aviation — https://www.civilaviation.gov.in/ministry-documents/rules ; https://www.civilaviation.gov.in/ministry-documents/rules/archive-document
     Published/updated: undated listing pages · Accessed: 2026-11-15 · Tier: A
     Supports: drone-rule items listed are the 2022 and 2023 amendments; no 2025 or 2026 Drone (Amendment) Rules listed.

[S5] "Ministry of Civil Aviation releases India's airspace map for drone operations" — PIB Delhi — https://pib.gov.in/PressReleasePage.aspx?PRID=1757850
     Published/updated: 2021-09-24 · Accessed: 2026-11-15 · Tier: A
     Supports: yellow includes "above ground in the area located between 5-8 km"; yellow permission from "AAI, IAF, Navy, HAL etc."; yellow cut from 45 km to 12 km; map "freely available ... without any login requirements"; points to digitalsky.dgca.gov.in.

[S6] Rajya Sabha Unstarred Question No. 22, "Drones registered in the country" (with Annexure) — Ministry of Civil Aviation (MoS Murlidhar Mohol) — https://sansad.in/getFile/annex/267/AU22_f8JInJ.pdf?source=pqars
     Published/updated: 2025-02-03 · Accessed: 2026-11-15 · Tier: A
     Supports: "approximately 86% of the airspace is green"; annexure (9,969 red; 147 airport red 5 km; 147 yellow 5–8; 147 yellow 8–12; 1 "coastal area India region_25 KM"; source AAI); 10,208 type-certified drones registered till Sep 2024; ATC for yellow, MoCA and red-zone owners for red; Drone (Amendment) Rules, 2024 notified 21 Aug 2024.

[S7] Rajya Sabha Unstarred Question No. 670, "Initiatives for drone industry in the country" — Ministry of Civil Aviation — https://sansad.in/getFile/annex/266/AU670_JXczmg.pdf?source=pqars
     Published/updated: 2024-12-02 · Accessed: 2026-11-15 · Tier: A
     Supports: map of 24 Sep 2021 "opening up nearly 90% of Indian airspace as a green zone"; ATC for yellow; MoCA and red-zone owners for red; 2023 and 2024 amendments concern ID documents.

[S8] "India's Drone Ecosystem: From Policy to Public Service Transformation" — PIB Research Unit — https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf
     Published/updated: 2026-02-17 · Accessed: 2026-11-15 · Tier: A
     Supports: registration, RPC, type certification and RPTO authorisation moved to eGCA; "flight plan and airspace map continue to be integrated with the Digital Sky Platform"; repeats "Nearly 90%".

[S9] DigitalSky home, login and "Interactive Maps API" pages — Airports Authority of India — https://digitalsky.aai.aero/home ; https://digitalsky.aai.aero/auth/login ; https://digitalsky.aai.aero/api-documentation
     Published/updated: footer "Last Updated - 11-11-2026"; notices dated 2026-05-20, 2026-05-21, 2026-05-27 · Accessed: 2026-11-15 · Tier: A
     Supports: "Website Content Managed by AIRPORTS AUTHORITY OF INDIA"; online flight-plan approvals; zone creators only government officials; login "EGCA ID / Email"; toll-free numbers and hours; the API page rendered no content.

[S10] DigitalSky — Frequently Asked Questions — Airports Authority of India — https://digitalsky.aai.aero/faq
     Published/updated: undated (live 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: "Airport Red Zone: Within a 5 km radius"; 5–8 km yellow; 8–12 km "flight restriction of up to 200 ft"; zones appear only after approval; "The maximum validity for such a zone is 96 hours"; zone classes include international boundaries.

[S11] DigitalSky Airspace Map — Airports Authority of India — https://digitalsky.aai.aero/digital-sky-map (embeds https://digitalsky.aai.aero/maps/map)
     Published/updated: live map, used 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: opens without login; Airspace Notice text; coordinate search; "Visualization of Zones" panel with zone type, validity and "Height 0-400 ft AGL"; no panel on the bare map page or at zone-free points; renders at 375 × 812; about 4.7 MB uncompressed scripts; national view.

[S12] DigitalSky map zone data: the public point-lookup and vector-tile services used by S11 — Airports Authority of India — https://digitalsky.aai.aero/maps/server_8000/api/fetch_click_data ; https://digitalsky.aai.aero/maps/dataserver_5000/<layer>/{z}/{x}/{y}
     Published/updated: live data, queried 2026-11-15 between about 14:55 and 15:40 IST · Accessed: 2026-11-15 · Tier: A
     Supports: zone records (title, agency or owner code, upper limit, start and end, radius); temporary red zones of 15 Nov 2026; Noida (VIND, 148) and Navi Mumbai (VANM, 149) zones; IAF, Navy, IB, police and BPCL zones; our city analysis (table 4.2) and spot checks (3.9, 4.6). Personal fields in records (official email addresses) were deliberately not reproduced.

[S13] TLS certificate and redirect checks (openssl s_client and curl) — direct observation — https://digitalsky.dgca.gov.in/ ; https://digitalsky.aai.aero/
     Published/updated: observed 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: old host certificate \*.digitalsky.dgca.gov.in (eMudhra emSign SSL CA – G1), valid 2025-08-26 to 2026-09-20 13:13:22 GMT, "certificate has expired"; HTTP 301 from old paths to digitalsky.aai.aero; new host certificate (Amazon RSA 2048 M01) valid 2026-10-11 to 2027-04-26.

[S14] DigitalSky web-application code (public JavaScript served by digitalsky.aai.aero and its /maps/ application) — Airports Authority of India — https://digitalsky.aai.aero/ (e.g. main-WNNEEUE7.js and /maps/_app/immutable/ bundles)
     Published/updated: build served 2026-11-15 · Accessed: 2026-11-15 · Tier: A (official platform; interface text, not policy)
     Supports: layer list; "latitude,longitude (e.g. 28.61,77.23)"; upload types; "For a Permanent redzone, the end date must be at least three years ... Temporary ... cannot exceed 96 hours"; flight plan requires UIN and pilot RPC, endorsement check, police stations, NOCs; ATC, AFMLU and MoCA roles; illustrative "typically 48 hrs" and "minimum 30 days processing"; "International Border (25km)" label; D-1 to D-5 services migrated to eGCA.

[S15] National Unmanned Aircraft System Traffic Management (UTM) Policy Framework — Ministry of Civil Aviation — https://digitalsky.aai.aero/pdf/UTM-Policy-Framework.pdf
     Published/updated: 2021-10-24 · Accessed: 2026-11-15 · Tier: A
     Supports: "Very Low Level (VLL) airspace up to 1000 feet above ground level"; Airspace Management Agencies demarcate red, yellow and 96-hour temporary red zones; ATC approves yellow-zone flights; IAF Air Defence Clearance through DigitalSky; airport red zone clearance after Central Government permission.

[S16] Draft Civil Drone (Promotion and Regulation) Bill, 2025 — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2025-09/Draft%20Civil%20Drone%20(Promotion%20and%20Regulation)%20Bill%202025.pdf
     Published/updated: 2025-09 · Accessed: 2026-11-15 · Tier: A (draft)
     Supports: Sec. 27 (red zones by order; permissions; cognizable, non-compoundable offence, up to 3 years and/or ₹1 lakh); Sec. 28 (map at ≤10 m resolution; temporary red zone "for such period ... as specified"); Sec. 29 (AAI to develop UTM).

[S17] "Aerodrome License Granted to Noida International Airport" — PIB Delhi — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2236062
     Published/updated: 2026-03-06 · Accessed: 2026-11-15 · Tier: A
     Supports: DGCA granted the aerodrome licence for Noida International Airport at Jewar.

[S18] "PM inaugurates Phase I of Noida International Airport, developed with an investment of around ₹11,200 crore" — PMIndia — https://www.pmindia.gov.in/en/news_updates/pm-inaugurates-phase-i-of-noida-international-airport-developed-with-an-investment-of-around-%E2%82%B911200-crore/
     Published/updated: 2026-03-28 · Accessed: 2026-11-15 · Tier: A
     Supports: Phase I inaugurated on 28 Mar 2026.

[S19] "Noida International Airport starts functioning as first flight from Lucknow lands" — The Hindu (PTI) — https://www.thehindu.com/news/national/noida-international-airport-passenger-flights-indigo-aircraft-on-june-15-2026/article71103450.ece
     Published/updated: 2026-06-16 · Accessed: 2026-11-15 · Tier: B
     Supports: commercial flight operations began on 15 Jun 2026.

[S20] "Mumbai gets its second wind as PM inaugurates Navi Mumbai airport's first phase" — India Today — https://www.indiatoday.in/india/story/pm-modi-inaugurates-phase-1-of-the-navi-mumbai-international-airport-2799777-2025-10-08
     Published/updated: 2025-10-08 · Accessed: 2026-11-15 · Tier: B
     Supports: Phase 1 inaugurated on 8 Oct 2025.

[S21] "1st flight lands at Navi Mumbai airport as commercial ops begin" — The Indian Express — https://indianexpress.com/article/cities/mumbai/navi-mumbai-international-airport-passengers-first-flight-lands-at-8-am-10438161/
     Published/updated: 2025-12-25 · Accessed: 2026-11-15 · Tier: B
     Supports: commercial operations began with the first scheduled flight at 8 am on 25 Dec 2025.

[S22] "Drone Law in 2025: India & Global Year in Review" — Sigma Chambers (A. Goyal, K. Sindhu, A. Singh, S. Asthana, N. Godha) — https://www.sigmachambers.in/post/2025-drone-law-wrap
     Published/updated: 2026-01-05 · Accessed: 2026-11-15 · Tier: B
     Supports: drone services migrated from DigitalSky to eGCA on 3 Jul 2025; draft Bill released for consultation on 16 Sep 2025; restricted-zone violations would become cognizable and non-compoundable.

[S23] "Timeline of key drone regulatory and industry developments in India" — Sigma Chambers — https://www.sigmachambers.in/post/timeline-of-key-drone-regulatory-and-industry-developments-in-india
     Published/updated: 2025-05-11, last updated 2025-11-14 (entries to May 2026) · Accessed: 2026-11-15 · Tier: B
     Supports: 2025 city and state drone bans by police orders; 14 May 2025 north-western states red zone (media-reported); 27 Apr 2025 Noida airport "Red Zone".

[S24] "India Registered Over 10,000 Drones Until Sept 2024" (86% airspace open) — MediaNama (Sakshi Sadashiv K) — https://www.medianama.com/2025/02/223-india-registers-over-10000-commercial-drones-86-percent-airspace-open/
     Published/updated: 2025-02-04 · Accessed: 2026-11-15 · Tier: B
     Supports: reports "approximately 86%" green from the Rajya Sabha answer and links the Sansad PDF.

[S25] "Drone Red Zone Declared in NW India: No-Fly Order from May 14 to June 13" — Drone Federation India (DFI News Desk) — https://www.dronefederation.in/media-hub/drone-red-zone-declared-in-nw-india-no-fly-order-from-may-14-to-june-13
     Published/updated: 2025-05-15 · Accessed: 2026-11-15 · Tier: B
     Supports: red zone across J&K, Delhi, Punjab, Haryana, Rajasthan and Gujarat, 14 May–13 Jun 2025; prior approval from central authorities.

[S26] "Red Zone Declared as Noida International Airport Nears Completion" — Drone Federation India (DFI News Desk) — https://www.dronefederation.in/media-hub/red-zone-declared-as-noida-international-airport-nears-completion
     Published/updated: 2025-04-29 · Accessed: 2026-11-15 · Tier: B
     Supports: area around the under-construction Noida airport declared a red zone banning drone activity.

[S27] 14 CFR 107.51, Operating limitations for small unmanned aircraft — eCFR (US FAA rule) — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-14?part=107&section=107.51
     Published/updated: current text · Accessed: 2026-11-15 · Tier: A
     Supports: "cannot be higher than 400 feet above ground level", with a 400-ft-radius structure exception.

[S28] "Where you can fly (points 3 to 9)" — UK Civil Aviation Authority (Drone and Model Aircraft Code) — https://www.caa.co.uk/drones/open-category/drone-code/where-you-can-fly-points-3-to-9/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 120 m measured "from the closest point of the earth's surface"; adjust the flight path over hills, mountains or cliffs.

[S29] "Open category – low risk – civil drones" — EASA — https://www.easa.europa.eu/en/domains/drones-air-mobility/operating-drone/open-category-low-risk-civil-drones
     Published/updated: undated (table applicable since 2024-01-01) · Accessed: 2026-11-15 · Tier: A
     Supports: "Maintain flight altitude below 120m above ground level."

[S30] "GEO Zone Information" — DJI FlySafe — https://fly-safe.dji.com/nfz/nfz-query
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (for DJI's own system)
     Supports: DJI GEO zone types; pilots must follow local laws; some restricted zones are not shown on the web map.

[S31] "What is the Air Space Map of India?" — insideFPV (insideFPV Admin) — https://insidefpv.com/blogs/blogs/what-is-the-air-space-map-of-india
     Published/updated: 2023-12-04 · Accessed: 2026-11-15 · Tier: C (evaluated only)
     Supports: overview of 2021 zones pointing to digitalsky.dgca.gov.in; no airport red band or temporary zones.

[S32] "Indian Airspace Zones: Where Can You Fly Your Drone" — Zbotic — https://zbotic.in/indian-airspace-zones-where-can-you-fly-your-drone/
     Published/updated: 2026-04-01 · Accessed: 2026-11-15 · Tier: C (evaluated only; cited for its errors)
     Supports: claims yellow zones "extend 25 to 45 kilometres from international airports" and that small and medium drones need a flight plan in green zones; uses the old URL.

[S33] "Drone Airspace Compliance & Pre-Flight Planner" — AerooTribe — https://www.aerootribe.com/airspace-map
     Published/updated: undated · Accessed: 2026-11-15 · Tier: C (evaluated only; cited for its errors)
     Supports: FAQ says flights between 8 and 12 km "require ATC clearance"; static demo; sign-up needed.

[S34] "Backgrounder: The Drone Rules, 2021" — PIB — https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/jan/doc202212810701.pdf
     Published/updated: 2022-01 · Accessed: 2026-11-15 · Tier: A
     Supports: restates the zone definitions using "vertical distance", and "above ground" for the 5–8 km band.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| v1 | v1 critical-claims check (2026-11-15) | Checked K1–K30 and the legal, safety and money claims in the Beginner summary against sources. Confirmed from the primary text: zone definitions (Rule 3), Rules 19–25 (7-day change, 96 h, SP rank, 5 km notice), Rule 50 penalty of up to ₹1 lakh, the DigitalSky FAQ bands and 96 h, PIB 2021 (no login, 45 to 12 km), Rajya Sabha figures (86%, 9,969, 147 x3, 1 border band), UTM Air Defence Clearance, old-host certificate expiry (20 Sep 2026) with 301 redirect, Noida (15 Jun 2026) and Navi Mumbai (25 Dec 2025) opening dates. Searched for 2025–2026 amendments: no Drone (Amendment) Rules and no enacted drone bill found; the Civil Drone Bill 2025 is still a draft. Not re-verified: live-map observations K5, K6, K24–K28 (own data, 15 Nov 2026). | Low | 1 wording fix: summary now says colours are defined in Rule 3 and governed by Rules 19–25 (was 'Rules 19–24'). No UNCERTAIN flags added; K19 and K29 stay UNCERTAIN. |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| Rule 3(1)(l): green 400 ft; 200 ft in 8–12 km band; yellow above; red = Central Govt only | confirmed | Nothing. Matched Gazette text | [S1] |
| Rule 21 pre-flight check; Rule 22 permission, no weight exemption | confirmed | Nothing | [S1] |
| Rule 23: zone change effective no sooner than 7 days | confirmed | Nothing | [S1] |
| Rule 24: temporary red zone up to 96 h, SP rank or above, 5 km notice, no excuse | confirmed | Nothing | [S1] |
| Penalty up to ₹1 lakh (Rule 50) | corrected | Added Rule 49(2) (Rule 22 breach already cognizable, non-compoundable) and a note that Rule 50 cites the repealed Aircraft Act; new Act's penalty clause UNCERTAIN | [S1][S22] |
| Draft Bill "would make" zone breach cognizable and non-compoundable | corrected | That is already true under Rule 49(2). The Bill adds up to 3 years' jail or fine up to ₹1 lakh (Sec. 27(8)) | [S1][S16] |
| No amendment to Rules 19–25 through Nov 2026; Bill status | confirmed | Ministry rules page lists no drone amendment after 2022 in its drone entries; search found no 2026 amendment; added that Bill enactment is unconfirmed | [S4][S22] |
| 2024 amendment dated 21 Aug 2024 | confirmed | Nothing | [S7] |
| 86% green and zone counts (9,969 / 147 / 147 / 147), 3 Feb 2025 | confirmed | Nothing | [S6] |
| "Nearly 90%" is the 2021 claim and still repeated | confirmed | Also repeated in Dec 2024 Rajya Sabha answer; PIB Feb 2026 paper checked | [S7][S8] |
| Yellow zone cut from 45 km to 12 km; 5–8 km yellow "above ground"; map needs no login | confirmed | Nothing | [S5] |
| Old DGCA host certificate expired 20 Sep 2026; 301 to AAI; new certificate 11 Oct 2026 to 26 Apr 2027 | confirmed | Re-checked live on 27 Nov 2026: same dates, redirect still in place | [S13] |
| Helpline 1800-120-7202 / 1800-120-7208, 9 am–6 pm Mon–Fri | confirmed | Re-checked on the live home page | [S9] |
| eGCA took over drone services on 3 Jul 2025; flight plan and airspace map stay on DigitalSky | confirmed | Nothing | [S22][S8] |
| Noida airport: licence 6 Mar 2026, inaugurated 28 Mar 2026, commercial flights 15 Jun 2026 | confirmed | Nothing | [S17][S18][S19] |
| Navi Mumbai: inaugurated 8 Oct 2025, commercial flights 25 Dec 2025 | confirmed | Nothing | [S20][S21] |
| Yellow/red permission processing times (24–72 h, 30 days) | uncertain | Still no official figure; a 2026 blog claim of 24 h is unofficial. Left as UNCERTAIN | [S14] |
| 400 ft measured as AGL | uncertain | No new official guidance found; left PROBABLE / UNCERTAIN | [S1][S11] |
