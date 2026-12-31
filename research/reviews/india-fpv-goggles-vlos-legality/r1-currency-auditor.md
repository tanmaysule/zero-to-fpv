# Review r1 — currency auditor — india-fpv-goggles-vlos-legality

- **Reviewer lens:** currency auditor (devil's advocate)
- **Round:** 1 of at most 3
- **Date:** 2026-11-15
- **Dossier reviewed:** `research/dossiers/india-fpv-goggles-vlos-legality.md` (status in-review, last verified 2026-11-15)
- **Verdict:** **REVISE** (1 CRITICAL, 2 MAJOR, 7 MINOR)

## Method and limits

The shared WebSearch budget for this run was already exhausted when this review started (every search
call returned "web search budget is used up"). I therefore did not query any search engine. Instead I
browsed the official listings directly and opened every document cited below myself on 15 Nov 2026:

- DGCA's drones page (`RPAS.jsp`), its "Public Notice-Drone" index (10 notices), its "Drone Circulars"
  listing and the PDFs those pages link to;
- MoCA's Rules, Notifications, Circulars and Orders listings;
- the Parliament bills database (Digital Sansad API, Civil Aviation ministry, 46 bills);
- the DigitalSky portal (now `digitalsky.aai.aero`), its FAQ and "What's New" pages;
- PIB, EASA, UK CAA and FAA pages; DJI spec pages;
- sibling dossiers (`india-drone-law-in-force`, `india-registration-uin-egca`, `india-drone-law-watch`,
  `india-police-orders-and-security-areas`, `goggle-drones-and-dji-route`) as **leads only**; every
  fact below was re-opened at its source, except where I say otherwise.

Court orders and RTI replies could not be searched systematically without a search engine. Indian
Kanoon was not used, because its site search is itself a search engine.

## Overall assessment

The dossier's reading of the Drone Rules text is careful. Its structure is sound: weight class first,
three readings of "operated within visual line of sight", and confidence labels. But it has one
critical currency failure. On **4 July 2026 DGCA issued a public notice on "Unauthorized Beyond Visual
Line of Sight (BVLoS) Operations"**. It tells "the general public, remote pilots" and everyone else
that no regulatory framework permits BVLOS, and that "No person or entity shall conduct ... BVLoS drone
operations unless specifically authorized, approved or exempted". DGCA's public SOP on safe and legal
drone use (January 2026) also lists "Conducting unauthorized BVLOS operations" as a common violation.
That SOP is linked from the very DGCA page the dossier cites as [S11].

The dossier says no official clarification exists (K17, Q4). It labels "FPV is BVLOS, BVLOS needs DGCA
permission" a myth (§6). Its first piece of practical advice is that a nano "takes the VLOS question
out of the Drone Rules entirely" (Q6). DGCA's own 2026 documents contradict that framing. The nano
conclusions, the myth table, the scenario confidences and the observer hand-off to
`flying-among-people-india` all need to be reworked.

Two further currency gaps are MAJOR:

- The dossier treats the Aircraft Act, 1934 as live. It was repealed on 1 Jan 2025 by the Bharatiya
  Vayuyan Adhiniyam, 2024, which also adds a dangerous-flying offence (up to 2 years and/or ₹1 crore)
  that the dossier's consequences list omits.
- It did not read DGCA's November 2025 non-TC registration document behind the banner it cites. That
  document contains a VLOS declaration and an e-mail registration route for locally made nano/model
  drones.

The rest of the issues are smaller updates: DigitalSky's move, the promised BVLOS framework, the Bill's
extended comment window, the DJI line-up, the 2024 amendment date, recent court orders and the
"as of" status of the Certification Scheme.

## Issues

### 1. CRITICAL — DGCA's 4 July 2026 BVLOS notice (and its January 2026 SOP) missed; nano conclusions, myth table and "no official clarification" finding are outdated

**Claims affected (quoted):**
- §1: "**Nano (250 g or less):** its exemption does not depend on VLOS, and no rule requires VLOS.
  Flying a nano with goggles is not prohibited."
- K17: "No DGCA or MoCA FAQ, circular, notice or clarification on FPV goggles or spotters for hobby
  flights was found". Q4: "**None was found.**" and "this suggests the VLOS condition has not been an
  enforcement focus".
- Q6 practice 1: "For goggle flying, choose a nano ... This takes the VLOS question out of the Drone
  Rules entirely." Practice 2: for a nano a spotter "answers anyone who wrongly believes every flight
  must be VLOS".
- Q6 scenario table: "Nano, goggles alone | Not prohibited by the text ... | Moderate" and "Any drone
  flown beyond the spotter's sight | ... Nano: not prohibited by the text".
- Q6 observer hand-off: "**For nano drones:** no observer is legally required by the Drone Rules
  (confidence high)".
- §6 myth rows: "'Indian law says every drone must be flown within visual line of sight.'" and "'FPV is
  BVLOS, BVLOS needs DGCA permission, so FPV needs permission.'", answered with "The Rules contain no
  BVLOS permission procedure".
- §5: "A web full of confident, wrong answers ... that FPV is BVLOS and needs DGCA permission".
- Table 4.2, type-certified row: goggles alone "Disputed among lawyers"; §7 "Law firms disagree on
  whether any drone may fly BVLOS today"; the "Can I fly this with goggles?" widget spec ("For a nano,
  show 'not prohibited by the Drone Rules' with high or moderate confidence").

**Problem.** Two DGCA documents from 2026 state DGCA's position that BVLOS flight without specific
authorisation is prohibited for everyone, with no weight or purpose exception. The dossier does not
mention either. The Drone Rules' *text* still has no general VLOS rule, so the dossier's textual
analysis is not wrong. But by presenting DGCA's own stated position as a "myth", and by telling a
beginner that a nano "takes the VLOS question out ... entirely", it could lead the learner to fly a
nano goggles-only, or beyond anyone's sight, believing it is plainly lawful. DGCA says such flights
attract "penalties, suspension or cancellation of approvals or certificates".

**Evidence.**
- **DGCA Public Notice, File DGCA-31017/78/2025-DRONE-Dte, dated 4 July 2026,** "Unauthorized Beyond
  Visual Line of Sight (BVLoS) Operations by Unmanned Aircraft Systems". It is listed as item 10,
  "Public Notice 4th July 2026", on DGCA's Public Notice-Drone index
  (https://www.dgca.gov.in/digigov-portal/?baseLocale=en_US?page=5069/4996/servicename; the row's
  data-url is `jsp/dgca/topHeader/drone/Public Notice 4th July 2026.pdf`). PDF:
  https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Public%20Notice%204th%20July%202026.pdf
  (server Last-Modified 9 Jul 2026; scanned, read by OCR). Para 2 is addressed to "The general public,
  remote pilots, manufacturers, Remote Pilot Training Organizations and all stakeholders" and says:
  (i) MoCA or DGCA "has not notified any regulatory framework permitting BVLoS operations under the
  Drone Rules, 2021"; (ii) DGCA has issued no type certificate for BVLOS, and a type certificate "shall
  not be construed as authorization to conduct BVLoS operations"; (iii) existing RPCs "do not authorize
  BVLoS operations". It continues: "No person or entity shall conduct, advertise, promote or offer BVLoS
  drone operations unless specifically authorized, approved or exempted by the Competent Authority".
  Violators are "liable for enforcement action under the applicable provisions of the Drone Rules,
  2021", including penalties and suspension or cancellation. The notice does not define BVLOS and does
  not mention FPV, goggles, observers, nano or model drones. Its stated trigger was delivery and
  logistics flights.
- **DGCA "Standard Operating Procedure (SOP) for public sensitization on Safe and Legal Use of
  Drones"**, linked as "Standard Operating Procedure" from DGCA's drones page (the dossier's [S11] page:
  https://www.dgca.gov.in/digigov-portal/jsp/dgca/InventoryList/headerblock/drones/RPAS.jsp →
  https://www.dgca.gov.in/digigov-portal/jsp/dgca/homePage/viewPDF.jsp?page=topHeader/drone/SOP%20for%20legal%20operation%20of%20drone.pdf).
  File:
  https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/SOP%20for%20legal%20operation%20of%20drone.pdf
  (undated; server Last-Modified 22 Jan 2026). Section 7, "Common violations observed during drone
  usage", includes "Conducting unauthorized BVLOS operations". Section 4 also advises: "Avoid flying in
  ... poor visibility".
- Corroboration (Tier B): Sigma Chambers, "Drone Law Brief | July–August 2026" (21 Aug 2026),
  https://www.sigmachambers.in/post/drone-law-brief-july-august-2026-india-bvlos-us-china-drone-trade-measures:
  "Until a framework is issued, a specific authorisation, approval or exemption remains the only route."

**Fix.**
1. Add both documents to Sources (Tier A), to Q4's "checked" list and to table 4.1 ("Where VLOS
   appears in Indian texts"). Rewrite K17 and Q4's answer: there is an official DGCA position on
   BVLOS (July 2026), but no FPV-, goggle- or observer-specific clarification. Delete "this suggests
   the VLOS condition has not been an enforcement focus", or replace it with the opposite evidence.
2. Add a key fact: "DGCA's position since 4 Jul 2026: no BVLOS operation of any drone without specific
   authorisation; the notice does not define BVLOS" (VERIFIED, Tier A, as of 2026-11). Then explain
   the interaction. The notice is a public notice, not an amendment to the Rules, and its legal basis
   for a nano is unclear (the Rules contain no general VLOS rule). It does not define BVLOS. Under DTC
   01/2026 para 2.7 and the Certification Scheme, an observer-assisted flight is a "VLOS operation" and
   so is arguably not a "BVLoS operation". Under para 2.6, goggle flight even with an observer could be
   called BVLOS.
3. Re-grade the nano rows. "Nano, goggles alone" should drop to *low to moderate* (the Rules' text
   does not prohibit it; DGCA's stated position treats unaided-sight-less flight as unauthorised BVLOS).
   "Nano, goggles plus spotter" should become *moderate to high* rather than *high*. "Nano beyond
   everyone's sight" should read "DGCA treats it as unauthorised BVLOS (July 2026 notice); not
   addressed by the Rules' text".
4. Rewrite Q6 practice 1. Choosing a nano removes the type-certificate and model-definition problem,
   but not the VLOS/BVLOS question. Practice 2 should say a spotter is the main legal safeguard for
   **every** goggle flight, nano included, not just good manners. Update the observer hand-off to
   `flying-among-people-india`: for nano drones, the Rules' text requires no observer, but given
   DGCA's July 2026 notice, an observer who keeps unaided sight is the practical minimum for any goggle
   flight (state a confidence level).
5. Rewrite §6 myth rows 1 and 6 and the §5 "confident, wrong answers" bullet. "Every drone must be VLOS"
   and "BVLOS needs DGCA permission" are not myths about DGCA's position: DGCA said exactly that in
   July 2026. What is unsettled is whether a goggle flight with an observer counts as BVLOS, and
   whether the notice can bind a nano.
6. In table 4.2's type-certified row and in Q3, replace "Disputed among lawyers" with DGCA's position:
   a type certificate does not authorise BVLOS (notice para 2(ii)). In §7 and K27, add that DGCA has
   sided with the "VLOS unless authorised" view, while lawyers' disagreement about the Rules' text
   remains.
7. Update the §6 myth "A remote pilot certificate lets me fly FPV out of sight": DGCA's notice para
   2(iii) says existing RPCs "do not authorize BVLoS operations". This is stronger and newer than the
   current answer.
8. Update the widget logic and the overall confidence paragraph to match.

### 2. MAJOR — The Aircraft Act, 1934 was repealed on 1 Jan 2025; the Adhiniyam's dangerous-flying offence is missing, and the Niyam 2026 is now verifiable

**Claims affected (quoted):**
- Q1: "Rule 3(2) says that words used but not defined in the Drone Rules take the meaning given in the
  Aircraft Act 1934 or the Aircraft Rules 1937 [S1]. Whether those older texts define VLOS could not be
  checked".
- Table 4.1: "Drone Rules 2021, Rule 3(2) | 25 Aug 2021 | Binding | Undefined words take their meaning
  from the Aircraft Act 1934 or Aircraft Rules 1937".
- §7 and open question 3: the Bharatiya Vayuyan Niyam 2026 is "not verified here".
- Q2, "What follows from a breach": the only penalty given is Rule 50's "up to ₹1 lakh".
- Q3 caution 3 and the scenario table rely on "Rule 26's general safety duty" alone.

**Problem.** The Bharatiya Vayuyan Adhiniyam, 2024 (Act No. 16 of 2024) repealed the Aircraft Act,
1934 with effect from 1 Jan 2025. It saves the Drone Rules as if made under the corresponding provisions
of the Adhiniyam (s.43(2)). The dossier never mentions it. As a result:

- Rule 3(2)'s cross-reference is presented as pointing to a live Act.
- The Act half of open question 3 stays open although it can be answered. The Adhiniyam's text
  contains no "visual" or "line of sight" wording at all, so it supplies no VLOS definition.
- The consequences list omits **Adhiniyam s.26**: "Whoever wilfully flies any aircraft in such a manner
  as to cause danger to any person or to any property ... shall be punishable with imprisonment ... up
  to two years, or with fine which may extend to one crore rupees, or with both." That is the exposure
  most relevant to fast goggle flying near people or out of anyone's sight.

The repeal matters in practice: in June 2026 the Kerala High Court stayed a drone prosecution because
police had charged under the repealed 1934 Act. The Niyam, finally, can now be verified. PIB says it
was notified, replaces the Aircraft Rules, 1937 and comes into force on 1 Jan 2027, about six weeks
from today, after which Rule 3(2)'s second limb points to the Niyam.

**Evidence.**
- Bharatiya Vayuyan Adhiniyam, 2024, Gazette of India Extraordinary, 11 Dec 2024 (MoCA copy):
  https://www.civilaviation.gov.in/sites/default/files/2026-05/bharatiya-vayuyan-adhiniyam-2024-2_0.pdf.
  s.43(1): "The Aircraft Act, 1934 is hereby repealed"; s.43(2) is the savings clause; s.26 is quoted
  above. A full-text search finds no "visual" or "sight".
- Kerala High Court stays proceedings: The Times of India, 8 Jun 2026,
  https://timesofindia.indiatimes.com/city/kochi/flying-drone-over-restricted-zone-kerala-hc-stays-proceedings-against-two-us-nationals/articleshow/131590198.cms
  (the petitioners argued that the 1934 Act "had been repealed with effect from Jan 1, 2025"; two-month
  stay granted).
- PIB Backgrounder, "Bharatiya Vayuyan Niyam, 2026: A Modern Rulebook for India's Skies", 4 Nov 2026,
  https://www.pib.gov.in/PressReleasePage.aspx?PRID=2332687: the Niyam replaces the Aircraft Rules,
  1937 and comes into force on 1 Jan 2027. The backgrounder does not mention drones.
- The sibling dossier `india-drone-law-in-force` (K1, K2, K8, K27) already covers this and can be
  cross-referenced.

**Fix.**
1. In Q1 and table 4.1, say that Rule 3(2)'s reference to the Aircraft Act, 1934 now operates through
   the Adhiniyam (s.43 and the General Clauses Act), and that the Adhiniyam does not define VLOS.
   Close that half of open question 3.
2. Update the Niyam to "notified; in force 1 Jan 2027 (PIB, 4 Nov 2026); whether it defines VLOS is
   unverified". Keep the question of whether its text defines VLOS open, and add it to §7 as a dated
   change.
3. Add Adhiniyam s.26 to Q2's "What follows from a breach" and to the Rule 26 discussions in Q3 and
   Q6 (wilfully dangerous flying: up to 2 years and/or ₹1 crore). Make clear this is separate from, and
   far heavier than, Rule 50's ₹1 lakh cap.

### 3. MAJOR — DGCA's November 2025 non-TC registration document not read: it contains a VLOS declaration and an e-mail route that contradicts "cannot currently be registered"

**Claims affected (quoted):**
- Q6 practice 4: "new drones of this kind cannot currently be registered [S11]".
- Open question 5: "the linked notice PDF loads dynamically and could not be retrieved".
- Q4 and table 4.1 list the official documents that mention VLOS; this one is absent.
- Open question 9: "An official DGCA-hosted copy of the 12 August 2025 notice was not located".

**Problem.**

- **(a)** The "click here" document behind the banner the dossier cites is a static PDF and is
  retrievable.
- **(b)** It is another DGCA document, from November 2025, that uses VLOS. Its declaration reads:
  "I will ensure that all R&D operations are conducted in VLOS conditions and within Green Zone areas
  under our control", and "our Model UAS will not be used for any commercial activity". Q4's list of
  official texts misses it.
- **(c)** It keeps a door open: "For registration of locally manufactured non-TC UAS in India
  (Nano/Model; under Rule 13), applicants may contact DGCA at drone.dgca@gov.in". "Cannot currently be
  registered" is therefore overstated. Whether a home build from imported parts is "locally
  manufactured" is unsettled; `india-registration-uin-egca` owns that question.
- **(d)** The server date (19 Nov 2025) gives an approximate start for the suspension, which the
  dossier says is unknown.
- **(e)** DGCA hosts the 12 Aug 2025 notice itself, so the forum-hosted copy in [S9] can be replaced.

**Evidence.**
- "Registration of Non-Type Certified (non-TC) UAS", DGCA:
  https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Registration%20of%20Non-Type%20Certified%20UAS.pdf
  (undated; server Last-Modified 19 Nov 2025 05:15 GMT). Para 2 contains the suspension and the
  e-mail route; declaration items (a) and (b) are quoted above. It is item 5 on DGCA's Public
  Notice-Drone index.
- DGCA-hosted copy of the 12 Aug 2025 notice (File DGCA-31024/4/2023-DRONE-Dte, dated 12.08.2025):
  https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Public-Notice-Cancellation-of-Registration.pdf
  (server Last-Modified 18 Nov 2025). Its content matches the dossier's K15 description.

**Fix.**
1. Add the November 2025 document as a Tier A source.
2. Q6 practice 4: replace "cannot currently be registered" with "routine registration is suspended
   (since about November 2025); DGCA's only stated route is e-mail registration for *locally
   manufactured* nano or model drones, and whether a home build qualifies is unsettled (see
   `india-registration-uin-egca`)".
3. Add the VLOS declaration to table 4.1 and to Q4. It applies to R&D operations, not recreation,
   but it shows DGCA tying VLOS to nano and model registrations in 2025.
4. Close open questions 5 (date and scope, in part) and 9. Replace [S9]'s Team-BHP URL with the DGCA
   URL.

### 4. MINOR — DigitalSky has moved to AAI at `digitalsky.aai.aero`; its FAQ is readable and contains nothing on VLOS

**Claims affected (quoted):** Q4 "Not checked: DigitalSky's FAQs and notices (its TLS certificate was
found expired on 15 November 2026)"; K17 "DigitalSky FAQs unreadable (expired certificate)"; §5
"Official notices are hard to check. DigitalSky's TLS certificate was found expired"; open question 2.

**Problem.** `digitalsky.dgca.gov.in` now returns HTTP 301 to `https://digitalsky.aai.aero/`, which is
run by the Airports Authority of India. DGCA moved drone forms D-1 to D-5 to eGCA in July 2025;
DigitalSky keeps the airspace map and flight plans. The live FAQ (https://digitalsky.aai.aero/faq,
"Last Updated - 11-11-2026") has eight questions, all on airspace configuration and geo-zones, with no
mention of VLOS, model or nano drones, FPV or observers. "What's New"
(https://digitalsky.aai.aero/whats-new) lists only three items, dated 20, 21 and 27 May 2026:
"Minimum Criteria for Authorization of Remote Pilot", "Public Notice eGCA Drone Services" and a zone
creator notice.

**Evidence.** `curl -I https://digitalsky.dgca.gov.in/` → `301`, `location: https://digitalsky.aai.aero/`
(checked 15 Nov 2026); the FAQ and What's New pages were rendered on 15 Nov 2026. The PIB factsheet of
17 Feb 2026 (already the dossier's [S13]) records the eGCA move.

**Fix.** Close open question 2 as a negative finding: the FAQ is readable and contains nothing on VLOS.
Remove "expired certificate" as the reason. In §5, point learners to `digitalsky.aai.aero` for the map
and to eGCA and DGCA's drone page for notices.

### 5. MINOR — The promised BVLOS framework (end-2026) is missing from "fast-changing items" and "what could settle it"

**Claim affected (quoted):** §7: "What could settle it: a DGCA FAQ or circular on model RPAS or FPV; a
Rule 48 exemption order ...; the VLOS and BVLOS rules under a future Drone Act; an RTI reply; or a
court ruling."

**Problem.** A BVLOS framework that does not depend on the Bill is in train and could arrive within
weeks. In October 2025 the DGCA chief said BVLOS rules were "in advance stage" of finalisation. On
19 Aug 2026 the Minister said a BVLOS certification framework would be in place by the end of 2026.
Either could define BVLOS and settle the goggle question.

**Evidence.** Sigma Chambers, Drone Law Brief Oct 2025 (27 Oct 2025),
https://www.sigmachambers.in/post/drone-law-watch-vol-1-september-october-2025 (quotes DG Faiz Ahmed
Kidwai: "in advance stage of finalising beyond visual line of sight ('BVLOS') rules"). Sigma Chambers,
Drone Law Brief July–August 2026 (21 Aug 2026), URL in issue 1 (Minister's statement of 19 Aug 2026,
"a reported policy timeline, not a notified framework").

**Fix.** Add the item to §7 (fast-changing and "what could settle it") and to Q5, with the dates and
"reported, not notified". Flag it for `india-drone-law-watch`.

### 6. MINOR — Draft Bill: comment window extended to 15 Oct 2025; non-introduction is now verifiable

**Claims affected (quoted):** K23 "comments closed 30 Sep 2025"; Q5 "invited comments by 30 September
2025"; Q5 Status: "this session could not verify that independently".

**Problem and evidence.** MoCA extended the comment deadline to 15 Oct 2025 (Sigma Chambers, Oct 2025
brief, URL in issue 5: "This was later extended till 15th October 2025"). Parliament's bills database
for the Ministry of Civil Aviation
(https://sansad.in/api_rs/legislation/getBills?ministryName=CIVIL%20AVIATION&page=1&size=10&locale=en&sortOn=billIntroducedDate&sortBy=desc,
queried 15 Nov 2026) lists 46 bills and no drone bill. The latest entries are dated 6 Feb 2026 and
5 Dec 2025, so the Bill has not been introduced. MoCA's Rules, Notifications, Circulars and Orders
listings (all "Last Updated: 03/11/2026") show no revised draft and no drone item.

**Fix.** Change K23 to "comments closed 15 Oct 2025 (after extension)". Upgrade Q5's status sentence
to "not introduced in Parliament as of 15 Nov 2026 (Parliament bills database)", citing it as a Tier A
source.

### 7. MINOR — DJI goggle line-up out of date: Avata 360 (March 2026) missing; Avata 2's software support ends 31 Dec 2026

**Claims affected (quoted):** Q3 "**DJI goggle products: the answer follows the weight class**", which
covers only Neo 2 and Avata 2; K19 and K20; table 4.2's examples.

**Problem.** DJI's current goggle flagship is missing. The DJI Avata 360 was announced on 26 Mar 2026,
weighs about 455 g (micro) and works with DJI Goggles 3 and N3. DJI's Avata 2 spec page now says
"Guaranteed software updates until 2026/12/31". The analysis does not change (a micro without an Indian
type certificate depends on model status), but a learner comparing DJI options will meet the Avata 360
first. Separately, the sibling dossier `india-registration-uin-egca` (K15) reports that every one of the
398 "Avata" UINs in DGCA's public register is Cancelled or In Active. I did not re-run that register
query. If it holds, it is the practical outcome of the August 2025 notice and belongs in Q3.

**Evidence.** DJI Avata 360 specs, https://www.dji.com/global/avata-360/specs ("Takeoff Weight Approx.
455 g"; features "Only supported when using DJI Goggles 3/N3"), rendered 15 Nov 2026. Launch date per
DJI's press release (26 Mar 2026),
https://www.mynewsdesk.com/uk/dji/pressreleases/dji-avata-360-sets-new-standards-for-immersive-360-fpv-flying-3440013
(cited by `goggle-drones-and-dji-route` [S9]; I did not open it). DJI Avata 2 specs,
https://www.dji.com/global/avata-2/specs ("Guaranteed software updates until 2026/12/31").

**Fix.** Add the Avata 360 (about 455 g, micro) to Q3 and table 4.2, with an "as of Nov 2026" stamp,
and note Avata 2's end of guaranteed updates. Cross-reference the register outcome to
`india-registration-uin-egca` rather than restating it unverified.

### 8. MINOR — 2024 amendment date: notified 21 Aug 2024, not 23 Aug 2024

**Claims affected (quoted):** K1 "G.S.R. 515(E) (23 Aug 2024)"; table 4.3 "G.S.R. 515(E), 23 Aug 2024";
open question 10 ("verified only through a secondary summary").

**Evidence.** Rajya Sabha Unstarred Question 646, answered 10 Feb 2025 (Tier A):
https://sansad.in/getFile/annex/267/AU646_EtBMk0.pdf?source=pqars says "Drone (Amendment) Rules, 2024
has been notified on 21st August, 2024, eliminating the mandatory requirement of passport in form D-2
and D-3". TeamLease ([S4]) gives 23 Aug 2024, which is probably the date of Gazette publication or
commencement.

**Fix.** Write "dated 21 Aug 2024 (RS answer); reported in force 23 Aug 2024". Add the Rajya Sabha
answer as the Tier A source and partly close open question 10.

### 9. MINOR — 2025–2026 High Court orders exist (none on VLOS); the "court orders not searched" gap should record them

**Claims affected (quoted):** Q4 "RTI replies and court orders ... not searched"; Q2 Rule 49(3)
analysis: "this might help after an unplanned loss of sight, such as a fly-away".

**Problem and evidence.** Two recent drone orders are relevant to this topic, although neither concerns
VLOS or goggles:

- **Karnataka High Court, order of 24 Feb 2026** (Justice M Nagaprasanna). It quashed an FIR over a
  research drone that landed in a residential area after a fault, saying police cannot "convert a
  mechanical event into an offence involving mens rea". This is directly relevant to the dossier's
  fly-away analysis (The Indian Express, 9 Apr 2026,
  https://indianexpress.com/article/legal-news/karnataka-high-court-quashes-drone-fir-new-space-research-mens-rea-10627575/).
- **Kerala High Court interim stay, June 2026.** See issue 2.

No VLOS, FPV or goggle ruling was found in the sources I could browse, but without a search engine this
is not a systematic search.

**Fix.** Add both orders, dated, to Q4's checked list. Cite the Karnataka order beside the Rule 49(3)
analysis as an example of a court rejecting liability for a mechanical failure; it was decided under
the criminal law (BNS), not Rule 49(3). Keep "no VLOS ruling found (search limited)".

### 10. MINOR — "Later revisions not checked" for the Certification Scheme can now be upgraded; DMC 01/2025 is another 2025 DGCA text to list

**Claims affected (quoted):** K10 "2022-01 (later revisions not checked)"; R3 "later revisions not
checked"; open question 8.

**Evidence.**
- DGCA Drone Manufacturing Circular 01 of 2025, dated 30 Oct 2025:
  https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=cQD1BJJQmgS%2FfSMsOeSwJg%3D%3D.
  It still cites the Certification Scheme "issued vide S.O.347(E) dated 26th January, 2022". It lists
  "VLOS – Visual Line of Sight Operation" only as an acronym, and its type-certification tests include
  items "applicable for BVLOS operations".
- Rajya Sabha Unstarred Question 2417, answered 10 Aug 2026:
  https://sansad.in/getFile/annex/271/AU2417_Gfy0x2.pdf?source=pqars. The Ministry still cites the
  Certification Scheme "notified ... on 26th January 2022".
- DigitalSky's Regulations menu links the same 2022 PDF (232917.pdf).

**Fix.** Re-stamp K10–K12 as "2022 text, still the operative version as of Aug 2026 (no revision
found)". Add DMC 01/2025 to table 4.1 as "acronym only". Narrow open question 8 accordingly.

## Checked and correct (no change needed)

1. **No Drone Rules amendment in 2025–2026 (K3).** MoCA's Rules page (https://www.civilaviation.gov.in/ministry-documents/rules,
   "Last Updated: 03/11/2026") lists 2025–2026 rules (Demolition of Obstructions 2026, Accident Rules
   First Amendment 2026, Dangerous Goods 2026, Aircraft Objects 2026, RTR 2025), but no drone
   amendment after 2022. Its Notifications, Circulars and Orders pages contain no drone item.
2. **DTC 01/2026 (K13, K14).** E-File DGCA-31018/3/2022-DRONE-Dte, Issue 01 dated 7 May 2026, effective
   13 May 2026. Para 2.6 (unaided vision; pilot-centred) and para 2.7 ("remote pilot or UAS observer
   maintains direct unaided visual contact") are as quoted; it "supersedes the Drone Training Circular
   01 of 2022". DGCA's Drone Circulars listing (15 Nov 2026) shows it as the newest drone circular.
3. **DTC 02/2022 syllabus still current.** The same listing still shows "DRONE TRAINING CIRCULAR 02 OF
   2022, Syllabus", so the "FPV Flying" simulator-exercise point ([S7], §6) is not superseded.
4. **Non-TC registration suspension banner (K16)** is still live on DGCA's site (page "Last Updated Date
   - 15 Nov 2026").
5. **12 Aug 2025 notice content (K15).** On the DGCA-hosted copy it describes "Model RPAS"
   misclassification by purpose and unauthorised import, and never mentions VLOS, as the dossier says.
6. **PIB February 2026 drone factsheet ([S13]).** A full-text check finds no "visual line of sight",
   VLOS, BVLOS, model, FPV or observer wording, as claimed.
7. **Draft Bill not introduced** (Parliament bills database, 15 Nov 2026). This confirms the guardian
   spot check; see issue 6 for the wording upgrade.
8. **EASA FAQ (K24, [S27])**, read 15 Nov 2026 (server Last-Modified 15 Nov 2026). FPV in the open
   category requires a UA observer "alongside you" who can "immediately communicate"; goggles "do not
   enable VLOS"; the FAQ cites Article 4(d) of Regulation (EU) 2019/947. It is still current. (Optional:
   EASA also lists a follow-me exception for C0/C1 or sub-250 g drones, which is not relevant here.)
9. **UK CAA Drone Code (K25, [S28], [S29]).** "If you want to fly using first-person view, you must have
   an observer with you"; the observer stands next to you; you must be able to talk at all times; the
   observer needs no Flyer ID but must be told what to look out for; video goggles do not count as
   direct sight. The updates page shows March 2026 as the latest amendment.
10. **FAA recreational page (K26, [S33]).** "use a visual observer who is co-located (physically next
    to) and in direct communication with you" is still on the page.
11. **K18 (untraceable "DGCA 2026 clarification").** The UAVMODEL post still makes the claim (fetched
    15 Nov 2026). DGCA's notice index holds no FPV or observer notice. The only 2026 DGCA notice on the
    subject (4 Jul 2026, issue 1) says nothing about observers. K18 stays correct, but should mention
    the July notice as the nearest real document.
12. **Bharatiya Vayuyan Niyam, 2026** exists and starts 1 Jan 2027 (PIB, 4 Nov 2026). The dossier
    reported this correctly as a topic-map claim; it is now verified (issue 2).
13. **Certification Scheme scope note and observer definitions (K10–K12)** are unrevised as of August
    2026 (issue 10).

## Hand-off notes

- `flying-among-people-india` should not consume the current "for nano drones: no observer legally
  required (confidence high)" hand-off until issue 1 is fixed.
- `india-drone-law-watch` should track the end-2026 BVLOS framework (issue 5), which may define BVLOS
  and decide the goggle question.
