# Fact review: india-commercial-line-and-rpc, round 1 (source auditor)

- **Dossier:** `research/dossiers/india-commercial-line-and-rpc.md` (status in-review, last verified 2026-11-15)
- **Lens:** source auditor. I opened every cited source and checked that it loads, its publisher, date and tier, that the quoted passage exists, and that it is current enough for the fact.
- **Review date:** 2026-11-15
- **Verdict:** **REVISE**: 1 CRITICAL, 2 MAJOR, 10 MINOR

## Overall assessment

This is a careful dossier, and its legal core is accurate. I opened all 47 cited sources and 7 more official pages. Every cited URL loads. None is fabricated, and publishers and tiers are right. Every legal statement I checked matches the primary text:

- Rule 36 and Rules 3, 5, 6, 8–9, 13, 31–35, 40, 44, 46, 50 and 53;
- the 2022 and 2023 amendments;
- the three eGCA manuals;
- DTC 01/2026, DTC 02/2022, DTC 03/2022 and DTC 01/2023 Issue 02;
- DGCA's September 2026 timelines;
- the BVLOS notice.

Every RPTO and RPC count also matches its source. That includes the per-year RPC chart on DGCA's live dashboard, which I read from the page's own chart data.

The problems are in the money and marketing layer, where the dossier summarises material from training schools:

1. A quotation from the IGRUA–Drone Destination brochure is cut short before "except Nano". As printed, it makes the brochure say something about nano drones that it does not say (CRITICAL).
2. The IGRUA food-and-stay rate, and the ₹72,000 worked example built on it, come from the brochure's Drone Instructor course page, not the RPC course (MAJOR).
3. A DGCA notice is cited as having "flagged" the "licence for every drone" myth. It says nothing about that (MAJOR).

The ten MINOR items are precision fixes: a syllabus count, a confidence label, two incomplete paraphrases, a dead official link that learners are still sent to, and some source dates. None of them changes the legal answers.

## Method and limits

- All URLs were opened on 2026-11-15. I used `tools/fetch` for HTML and PDF text, with OCR where needed, and `node tools/render.js` for DGCA pages that load by script. For the DGCA dashboard, I read the chart data from the page itself rather than from a screenshot.
- **No web search was possible.** The session's shared WebSearch budget had already run out at my first query. Independent checks therefore came from following links on official sites (DGCA drone menus, MoCA document pages). I could not find the official draft Civil Drone Bill on MoCA's document pages, so K28 should stay PROBABLE.
- Extra pages opened:
  - DGCA's drone menu page;
  - DGCA's "Public Notice-Drone" list (10 items);
  - DGCA's drone "Important URL links" page;
  - `digitalsky.dgca.gov.in/training-organizations` (dead, see issue 8);
  - MoCA's home page;
  - MoCA's Rules and Notifications document pages.

## Issues

### 1. CRITICAL: the IGRUA brochure quotation is cut short, and that changes its meaning

- **Where:**
  - §5, bullet "RPTOs market heavily to hobbyists";
  - §6, myth 1 (citation [S36]);
  - §8, "Myth-buster cards";
  - §9, R11, "Gaps or caveats";
  - §11, [S36] "Supports".
- **Claims:**
  - §5 says the brochure "says an RPC is 'MANDATORY with IMMEDIATE effect for flying all drones'".
  - R11 says: "Brochure says an RPC is mandatory 'for flying all drones', which is wrong under Rule 36".
  - §8 says: "Show the brochure line 'mandatory... for flying all drones' next to Rule 36."
- **Problem:** the sentence in the brochure continues. In full, it reads: "REMOTE PILOT CERTIFICATE is MANDATORY with IMMEDIATE effect for flying all drones **except Nano** under new 'Drone Rules 2021'".
  - Cut before "except Nano", the quote makes a Ministry of Civil Aviation (MoCA) training academy appear to say that even a sub-250 g drone needs an RPC. It does not say that.
  - The brochure is still wrong, because it ignores the Rule 36(b) exemption for non-commercial micro flying. But that is a different and smaller error than the one the dossier reports.
  - Showing the cut-down line on a myth-buster card would misrepresent a government institution. Any reader who opens the PDF would see what was left out.
- **Evidence:** https://igrua.gov.in//sites/default/files/2024-01/BrochureDroneTraining.pdf, page 6.
  - Both the PDF's text layer and a separate OCR pass read "...for flying all drones except Nano under new 'Drone Rules 2021'".
  - The PDF was created on 2024-01-09. It is still linked as "Course Brochure" from https://igrua.gov.in/drone-training (page updated 12-11-2026).
- **Fix:**
  - Quote the full sentence wherever it appears: §5, §8, R11 and [S36].
  - Reword the analysis. The brochure says every drone over 250 g needs an RPC, which ignores Rule 36(b). Its page 12 also still says RPCs are issued "through Digital Sky Platform", which has been out of date since July 2025.
  - For §6 myth 1 ("before flying any drone"), cite [S40] alone as the example.
  - Consider a separate myth card, "Every drone over 250 g needs an RPC", with [S36] as its example.
  - Do not show the shortened version anywhere.

### 2. MAJOR: the IGRUA food-and-stay rate is for the instructor course, so the ₹72,000 worked example is unsupported

- **Where:**
  - §3.3, "Fees (dated)", the worked example;
  - Table 4.4, row "IGRUA with Drone Destination | Food and stay | ₹1,200 + GST per day";
  - §4.4 summary: "Add up to ~₹7,000 for 5 days' stay at IGRUA rates";
  - §8, Interactive 2 (the stay rate is pre-filled from Table 4.4).
- **Claim:** "Food and stay for 5 days: ₹1,200 × 1.18 × 5 = ₹7,080. Total ≈ ₹72,000 plus travel [S36]."
- **Problem:** the brochure gives no food or stay rate for the RPC course.
  - Its RPC fee page (page 12) lists only "Small: Rs. 55,000 + GST", "Medium: Rs. 65,000 + GST" and a ₹100 licence fee.
  - The "Rs. 1200 + GST per pilot per day" line is on page 16. That page is headed "COURSE FEES FOR DRONE INSTRUCTOR COURSE: SMALL, ROTORCRAFT" and adds "This training is only available at Manesar, Gurugram Location".
  - The brochure also says the RPC ground school is online: "GROUND SCHOOL: ONLINE · FLYING & SIM SESSIONS: AT TRAINING SITE". On its day plan, the simulator and flying sessions are on Days 3–5. So even an assumed rate would not apply for 5 days.
  - The ₹7,080 stay cost and the ₹72,000 total are therefore not supported by the cited source. They are money figures a learner would budget with.
- **Evidence:** same PDF. Pages 11–12 give the RPC day plan and fees. Page 16 gives the instructor-course fees and the food-and-accommodation rate, for Manesar only.
- **Fix:**
  - Delete the ₹1,200-per-day row for the RPC, or relabel it: "instructor-course rate at Manesar; IGRUA publishes no stay rate for RPC trainees".
  - Cut the worked example back to the supported figure: ₹55,000 × 1.18 = ₹64,900 for the course, plus travel, with stay not published.
  - For a published example of stay costs, use Bombay Flying Club [S37]. It charges a "₹35,000" training fee, with food and stay for 3 days and 2 nights booked directly with the resort, or "₹50,000 (All Inclusive)".
  - In the cost estimator, make the stay rate something the learner types in, with no IGRUA pre-fill.

### 3. MAJOR: DGCA's notice [S32] did not flag the "licence for every drone" myth

- **Where:** §6, myth 1: "The myth is spread by marketing [S36][S40], which DGCA itself has flagged [S32]."
- **Problem:** the notice says candidates "often get misleading information about RPTOs and TTTs authorized by DGCA, their scope of approval, address, infrastructure etc".
  - That is about misleading claims on a school's own authorisation and facilities. It says nothing about who needs an RPC.
  - As written, the dossier credits the regulator with a position it has not taken.
- **Evidence:** https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Mandatory%20Public%20Disclosure%20by%20RPTO.pdf (Public Notice dated 29 May 2025, para 2).
- **Fix:**
  - Rewrite as: "DGCA has separately warned that candidates get misleading information about RPTOs' authorisation, scope and facilities [S32], and that some RPTOs misuse the State Emblem in advertising [S33]. It has not commented on claims that every drone needs an RPC."
  - Keep the §5 bullet ("acknowledge misleading information and misuse of the State Emblem"), which is accurate.

### 4. MINOR: Aerophile's ₹41,300 includes accommodation and food, which the dossier leaves out

- **Where:** K24; Table 4.4, Aerophile Small RPC row; [S41] "Supports"; §4.4 summary range.
- **Problem:** the page lists "Accommodation & Food Included" next to the ₹41,300 price ("The above mentioned price is including 18% GST").
  - Leaving this out understates Aerophile's value. It also makes IGRUA-style "add your stay" arithmetic look as if it applies to every school.
  - Among the courses checked, Aerophile has the lowest published all-inclusive price. Bombay Flying Club's all-inclusive price is ₹50,000.
- **Evidence:** https://aerophileacademy.com/dgca-certified-drone-pilot-training/ (modified 2026-02-02).
- **Fix:** add "incl. 18% GST, accommodation and food" to K24, Table 4.4 and [S41].

### 5. MINOR: "FPV Flying" appears twice in DTC 02/2022, not once

- **Where:** K18 ("appears once"); §3.5 ("The single mention of FPV").
- **Problem:** exercise A1.S.10, "FPV Flying", appears in the Cat-1 aeroplane simulator block (Annexure IV) and again in the Cat-2 aeroplane simulator block (Annexure IX). Both are aeroplane simulator exercises, so the conclusion stands: there is no multirotor FPV or acro training.
- **Evidence:** DTC 02/2022, https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=2JGOk%2F9sRM7GQbUYGKkthw%3D%3D. Annexure IV (page 11) and Annexure IX (page 26).
- **Fix:** write "'FPV Flying' appears only as a simulator exercise (A1.S.10) in the aeroplane syllabi, Cat-1 and Cat-2."

### 6. MINOR: the 15 July 2025 date in K13 is labelled VERIFIED, but rests on one Tier B source that another contradicts

- **Where:** K13; §3.3, "The move matters"; Table 4.3, row "15 Jul 2025".
- **Problem:**
  - The date comes only from TeamLease RegTech [S28], a Tier B source.
  - Sigma Chambers [S29], also Tier B, says DGCA migrated drone services "to the unified eGCA portal on 3 July 2025". That is the date of the notice.
  - The DGCA notice itself is not on DGCA's current drone public-notice list (10 items, checked 15 Nov 2026), so it could not be read.
  - PIB [S12] confirms the migration but gives no date.
  - Under the sourcing standard, one Tier B source makes the date PROBABLE, not VERIFIED.
- **Fix:** split K13 into two facts.
  - "RPCs are generated on eGCA after the RPTO files D-4" stays VERIFIED [S1][S4][S12].
  - "Fresh RPC generation moved on 15 Jul 2025" becomes PROBABLE [S28].
  - In §7, note that [S29] dates the migration to 3 July 2025, the date of the notice.

### 7. MINOR: the paraphrase of [S6] leaves out DGCA's alternative route

- **Where:** §3.2, point 2; §5, bullet "'Commercial' also decides type certification"; §6, myth 5.
- **Claim:** "DGCA has also suspended registration of non-type-certified drones 'until further notice'".
- **Problem:** the same notice offers a route for "locally manufactured non-TC UAS in India (Nano/Model; under Rule 13)". Applicants email DGCA with documents and a declaration that the model drone "will not be used for any commercial activity".
  - The form is written for organisations: it asks for a seal and for R&D activity reports.
  - The dossier's point, that commercial use needs a type certificate, still holds. The declaration actually strengthens it.
  - But "suspended" on its own suggests no self-built drone can be registered at all. That question belongs to india-registration-uin-egca and should not be implied here.
- **Evidence:** https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Registration%20of%20Non-Type%20Certified%20UAS.pdf, para 2 and the declaration.
- **Fix:** add a clause: "...suspended until further notice, apart from an email application route for nano or model drones whose owners declare no commercial use [S6]; see india-registration-uin-egca."

### 8. MINOR: learners are sent to an official RPTO list that is now a dead link

- **Where:** §6, pitfall 9 ("cross-check DGCA's list [S32][S33]"); §3.3, "Before paying a school"; §10, question 10.
- **Problem:** the dossier rightly says the list could not be reached, but pitfall 9 still sends learners to it.
  - On 15 Nov 2026, https://digitalsky.dgca.gov.in/training-organizations redirected to https://digitalsky.aai.aero/not-found, which shows "404 Page Not Found". The site's TLS certificate has expired.
  - DGCA's drone "Important URL links" page offers no RPTO directory. It lists only QCI, the DigitalSky home page and the DGFT import notification.
- **Fix:**
  - Say that the official list link was broken as of November 2026.
  - Tell learners to compare the school's mandatory Annexure-A disclosure [S32] with the DGCA authorisation certificate the school is allowed to display [S33].
  - Tell them to check that the class in the school's scope matches the course, and to ask DGCA's drone directorate if in doubt.
  - Add the redirect evidence to §10, question 10.

### 9. MINOR: the beginner summary states as fact something the body only reports as "not found"

- **Where:** §1: "DGCA ... has issued no guidance, and no court has ruled."
- **Problem:** §3.1 and §7 say the search for case law was limited, and K5 is rated PROBABLE because it rests on absence of evidence. The charter requires uncertainty to be labelled.
- **Fix:** write "...has issued no guidance that we could find, and we found no court ruling."

### 10. MINOR: statements about the draft Bill are attributed imprecisely

- **Where:** K28 ("no weight or purpose exemption in the Bill text"); §3.6 ("It also says the Bill does not repeat Rule 36's nano and non-commercial-micro exemptions ... [S31]"); §9, R9 caveat.
- **Problems:**
  - (a) The Bill text was not opened, so "in the Bill text" overstates what was checked. The phrase is Sigma Chambers' reading in [S29].
  - (b) [S31]'s row on remote pilots does not say the Bill drops the Rule 36 exemptions. In its type-certification row, it says the Bill "is silent" on the nano exemptions. In its insurance row, it says it "remains to be seen" whether nano drones keep them. It also says exemptions are left to future rules. The explicit statement "no exemptions provided for weight or purpose" comes from [S29].
  - (c) R9 notes one error in [S30], but there is a second. [S30] says eGCA "lets candidates apply for their pilot certificate within seven days". In fact the RPTO files Form D-4, not the candidate [S1][S4].
- **Fix:**
  - K28: write "per Sigma Chambers' reading [S29], s.23 has no weight or purpose exemption".
  - §3.6: attribute the no-exemption reading to [S29], and the "left to future rules" point to [S31].
  - Add the second [S30] error to R9.

### 11. MINOR: two source dates are imprecise, and one myth example is described wrongly

- **Where:** [S44] "2025 (per title)"; [S47] "2025"; §6, myth 2 ("An Indian FPV retailer's 2025 guide gets this wrong [S44]").
- **Problems:**
  - The insideFPV post is dated 22 July 2025 on the page. The NASSCOM submission is dated 16 October 2025.
  - The insideFPV guide contradicts itself rather than simply being wrong.
    - Its line "certification is mandatory for Small category and above" supports the myth.
    - But its FAQ says certification is compulsory "for drones over 2kg or for commercial purposes".
    - Its table marks micro drones "No (for non-commercial use)".
- **Fix:** give the exact dates. Reword myth 2: "An Indian FPV retailer's 2025 guide contradicts itself on this [S44]."

### 12. MINOR: the SKRAU page appears to be machine-written, so use it with care

- **Where:** [S43]; Table 4.4; §3.3.
- **Problem:** the page contains lines that read like auto-generated copy, for example:
  - "The supplied institutional content identifies SKRAU as Rajasthan's first government institution...";
  - "The supplied webpage content states that these supporting courses do not require DGCA authorization".

  Its figures (14 h theory, 3 h simulator, 4 h 30 min practical, 5–7 days) are backed up by DTC 02/2022 [S18] and Bombay Flying Club [S37], so no fact needs to change. The page was last modified on 2 Sep 2026.
- **Fix:** add a caveat to [S43], use it only as a supporting source, and add the page date.

### 13. MINOR: the price range says "including GST", but the GST status of its lower end is unknown

- **Where:** §4.4, "Summary range (Nov 2026)": "about ₹30,000–₹65,000 including GST".
- **Problem:** FlapOne's ₹30,000 page does not say whether GST is included. §7 notes this, but the summary does not.
- **Fix:** write "₹30,000 (FlapOne; GST not stated) to ₹64,900 including 18% GST (IGRUA, January 2024 price)".

## Checked and correct

All of the following were accessed on 2026-11-15. Round 2 need not check them again, except where an issue above touches them.

### Legal and regulatory sources (Tier A)

- **[S1] Drone Rules 2021** (e-Gazette PDF, 25 Aug 2021). Checked:
  - Rule 36, word for word;
  - Rule 5: the five classes, using "maximum all-up weight including payload";
  - Rule 3(1)(n): the model RPAS definition (up to 25 kg; "educational, research, design, testing or recreational purpose only"; within visual line of sight);
  - Rule 3(2): undefined words take their meaning from the Aircraft Act and Aircraft Rules;
  - Rules 6, 8–9 and 13(2)(a)–(b), and Rules 31 and 32;
  - Rule 33: age 18–65, Class 10, training specified by DGCA;
  - Rule 34(1)–(2): the RPTO sets the tests and files Form D-4 within 7 days;
  - Rule 35(a)–(b) and its refresher-course proviso;
  - Rule 40 (10 years) and the nano proviso in Rule 44;
  - Rule 46: ₹100, ₹1,000 and "market-linked service charges";
  - Rule 50 (up to ₹1 lakh) and Rule 53;
  - the passport field in Form D-4.

  In the English text, "commercial" appears only in Rule 36(b) and "recreational" only in Rule 3(1)(n).
- **[S2] Drone (Amendment) Rules 2022** (MoCA PDF, 11 Feb 2022). Checked:
  - the new Rule 3(1)(t), "Remote Pilot Certificate";
  - "licence" became "certificate" in Part VI, and also in Parts VII, VIII and XII;
  - Rule 34(4) was omitted;
  - in Rule 35(c), "Director General" was replaced by "authorized remote pilot training organization".
- **[S3] G.S.R. 715(E) of 27 Sep 2023.** Item 5 of Form D-4 now accepts a passport, or a government ID plus address proof (Voter ID, Ration Card or Driving License). The PIB note of 5 Oct 2023 is included. Tier A is acceptable: a government site reproducing the Gazette page, and [S10] agrees.
- **[S4] eGCA manual for issuing RPCs** (file dated August 2025). Checked:
  - its restatement of Rule 36, quoted exactly;
  - only an RPTO can file;
  - skill-test reports and the logbook are uploaded;
  - the fee is ₹100;
  - the RPC is valid 10 years from the "Training End Date";
  - numbers follow the format RPYYYY00000001;
  - an RPC is issued only once per pilot.
- **[S5] Aircraft Rules 1937.** Rule 3(1A), "aerial work", and Rule 3(43), "private aircraft", both match word for word. I could not confirm the "Part I updated 2022-05-09" date, which does not matter.
- **[S6] Notice on registering non-type-certified drones.** The quotes are correct, and the PDF was created on 2025-11-18. See issue 7 for the route it also offers.
- **[S7] Public notice of 12 Aug 2025.** The passage on drones wrongly classed as "Model RPAS" is as reported.
- **[S16] DTC 01/2026.**
  - Dates and scope:
    - Issue 01 dated 7 May 2026, effective 13 May 2026; supersedes DTC 01/2022.
    - Scope: VLOS; aeroplane, rotorcraft or hybrid; RPAS sub-category; micro, small and medium classes.
    - Two RPTO categories: Cat-1 (VLOS) and Cat-2 (BVLOS).
  - Minimum resources:
    - 2 instructors (RPIs).
    - 2 type-certified drones "with intended purpose stating RPTO training".
    - 2 simulators that record a flight trail and the trainee's performance.
    - Battery set-up, assembly room and library.
    - A 300 sq ft classroom; online batches capped at 30.
  - Flying field:
    - 60 m × 60 m for rotorcraft; 200 m × 100 m for aeroplane and hybrid.
    - Fenced, with a windsock, and under the RPTO's exclusive control.
    - Ratio of 1 drone : 1 instructor : 10 trainees for bigger batches.
    - Cat-2 land requirements "Reserved"; large-class requirements to be issued separately.
  - Authorisation process:
    - Apply on eGCA (D-5) at least 60 days ahead; DGCA inspects before authorising.
    - Certificate issued on eGCA, valid 10 years, not transferable, renewable for up to 10 years.
    - Changes need 60 days' notice; drones and simulators can be added by declaration.
  - Records and oversight:
    - Logbooks, plus digital flight logs with date, time and location.
    - Insurance on training drones; fire-proof plus digital records kept at least 5 years.
    - A safety management system (ICAO Doc 9859), a quality system and DGCA spot checks.
    - Penalties under Rules 50 and 53.
  - Pilot-facing duties: the Accountable Manager must file Form D-4 within 7 days; instructors are linked to schools on eGCA.
- **[S17] MoCA RPTO page.** Its summary is sourced to DTC 01/2026 of 7 May 2026, and applications go through eGCA. Site last updated 3 Nov 2026.
- **[S18] DTC 02/2022** (15 Feb 2022).
  - Course length and content:
    - Cat-1 is 2 days of theory plus 3–6 days of practical training, so 5–8 days.
    - Ground school is 2 days of 7 hours with 11 subjects; the theory test is 40 minutes.
    - Rotorcraft simulator training is 2 h 45 min across 11 exercises; the simulator test is 15 minutes.
    - Assembly and maintenance take 2 hours.
    - Practical flying is 4 h 10 min over days 3–5; the final flying test is 20 minutes.
    - The list of flying exercises matches the dossier.
  - Other points:
    - Cat-2 is about 150 hours (106 theory plus 44 practical).
    - Credit for prior experience, with exams still compulsory.
    - Competency-based assessment and invigilated exams; the agriculture SOP note.
    - The syllabus block is headed "Cat 1 [VLOS] Micro, Small, Medium".
    - The 24 h 10 min total is correct.
- **[S19] DTC 03/2022.** Each RPTO's training manual must cover progress and skill tests, test and retest procedures, and refresher training.
- **[S20] DTC 01/2023 Issue 02** (dated 5 Jun 2026, effective 22 Jun 2026).
  - Instructor eligibility: a degree, a 3-year diploma, or a PPL, CPL or AME licence, plus a valid RPC and 20 hours of flying.
  - A DGCA oral exam.
  - Master Instructors need 200 hours, including 100 hours of instruction, and 100 trained candidates.
  - A refresher every 2 years; a 2-year ban for falsified documents.
- **[S21] DGCA drone circulars list.** It holds exactly the five circulars named; DTC 01/2022 is not on it.
- **[S22] DGCA drone rules list.** It holds the 2021 Rules, the 2022, 2023 and 2024 amendments, the UAS Certification Scheme and the PLI scheme. There is no 2025 or 2026 amendment. The URL loads, in the Hindi interface.
- **[S23] eGCA registration manual.** The prerequisites and the 400 × 400 px photo size are as stated.
- **[S24] Renewal manual.** The RPTO files on Form D-4 with skill-test reports and logbook details; the fee is ₹100.
- **[S25] Endorsement manual.** Only for existing RPC holders; filed by the RPTO on Form D-4.
- **[S26] eGCA login page.** The link "Get eGCA ID(For Drone Users Only)" is present. I did not re-open the list of user types; [S40] supports the "Remote Pilot" type.
- **[S27] DGCA Indicative Timelines** (September 2026). Items 192–196 and 199 match Table 4.6.
- **[S32] and [S33]** (notices of 29 May 2025). The Annexure-A disclosure items, the warning on misuse of the State Emblem and the list URL are as cited.
- **[S34]** (BVLOS notice of 4 Jul 2026). No BVLOS framework has been notified, and existing RPCs "do not authorize BVLoS operations".

### Official counts (Tier A)

- **[S10] MoCA SDIT page** (last updated 22 Oct 2026). As of 17 Oct 2026: 294 RPTOs, 178 type-certified models, 44,577 registered drones (UINs) and 54,156 RPCs. It says an RPC is "sufficient to operate a drone in India". It confirms the Bharatiya Vayuyan Adhiniyam 2024 replaced the Aircraft Act and that the Drone Rules continue.
- **[S11] DGCA dashboard** (15 Nov 2026, 07:30 IST).
  - RPTO approvals total 298: 42 in 2023, 74 in 2024, 85 in 2025 and 65 in 2026.
  - RPCs issued per year (male / female): 5,811 / 765; 11,562 / 1,933; 13,339 / 2,150; 14,790 / 2,542.
  - All derived totals and shares are correct, as are the pace of about 1,650 a month and the figure of 32 approvals before 2023.
- **[S12] PIB backgrounder** (17 Feb 2026). It gives 39,890 RPCs and 244 RPTOs. It says services moved to eGCA while flight plans and the airspace map stay on DigitalSky. It calls the RPC "issued by the DGCA".
- **[S13] PIB** (25 Mar 2026, Lok Sabha reply). It gives 251 RPTOs and 42,412 pilots trained. Namo Drone Didi includes 15 days of training, and 500 members are certified. PMKVY had trained 25,791 by 31 Dec 2025.
- **[S14] PIB** (26 Jul 2024; Rajya Sabha reply of 22 Jul 2024). 116 RPTOs and 16,000 RPCs.
- **[S15] PIB** (3 Aug 2023). 63 RPTOs as on 25 Jul 2023, and more than 5,500 RPCs.
- **[S46] PIB** (25 Mar 2026, Rajya Sabha reply). NSTI Ramanthapur is an RPTO, and DGT has an MoU with Mahindra & Mahindra for "Drone Sakhi" training.

### Other regulators, for contrast (Tier A)

- **[S8] FAA page** (updated 29 Oct 2026). All three quotes and the examples are as stated.
- **[S9] EASA FAQ.** It says the EU rules "do not distinguish between leisure or commercial activities".

### Secondary sources (Tier B and C)

- **[S28] TeamLease** (7 Jul 2025). Form D-1 moved on 4 Jul; D-2, D-3 and fresh D-4 on 15 Jul. Offline RPCs ended, and DTC 02/2023 was withdrawn.
- **[S29] Sigma Chambers year-end review** (5 Jan 2026). The Bill was released on 16 Sep and consultation closed on 15 Oct. The section 23 quote is word for word. The Indian Aeromodellers Association objection is as stated.
- **[S30] Sigma Chambers May 2026 brief** (8 Jun 2026). The quote "extends the validity of school authorisations" is correct.
- **[S31] Sigma Chambers analysis of the Bill** (25 Sep 2025). Sections 23(1) and 24(1), and the savings clause in section 51(2), are as stated.
- **[S47] NASSCOM.** It gives 5 Sep 2025 as the release date.
- **[S35] IGRUA page** (updated 12 Nov 2026). Checked:
  - a 5-day course at seven sites;
  - Small and Medium classes;
  - a "Medical Certificate of Fitness" is required;
  - the programme covers "Micro & Small" drones;
  - the brochure link.
- **[S36] IGRUA brochure.** Small ₹55,000 + GST and Medium ₹65,000 + GST are correct. See issues 1 and 2 for the rest.
- **[S37] Bombay Flying Club** (modified 25 Sep 2026). Checked:
  - authorisation 74/2024, ROTORCRAFT RPAS SMALL VLOS;
  - a 5-day course with 4 h 30 min of flying;
  - ₹35,000 plus stay, or ₹50,000 all inclusive;
  - Agribot A6 and A5 training drones;
  - a medical certificate and passport copy are requested;
  - theory is taught online.
- **[S38] FlapOne Small RPC.** ₹30,000, shown against ₹40,000; 5 days; GST not stated.
- **[S39] FlapOne FPV course.** Checked:
  - ₹41,300 for 3 days;
  - Angle, Horizon and Acro modes;
  - FPV goggles;
  - a "Certificate of Completion";
  - the Medium RPC at ₹41,300, 5 days, listed on the same page.
- **[S40] FlapOne blog** (30 Oct 2026). The closing line is quoted correctly.
- **[S41] Aerophile RPC course.** ₹41,300 including 18% GST; 6 days; 35 hours; a Small-category training drone. Published 23 Jan 2026, modified 2 Feb 2026. See issue 4.
- **[S42] Aerophile FPV course.** ₹64,900 including GST; 10 working days; acro, racing and cinematic flying; building and configuring a quad. Modified 9 Jul 2026.
- **[S43] SKRAU.** Medium RPC; 5–7 days; 14 h theory, 3 h simulator, 4 h 30 min practical; fee on request. See issue 12.
- **[S44] insideFPV.** The "Small category and above" line and the description of issue through DigitalSky are both present. See issue 11.
- **[S45] Indian Institute of Drones.** It reproduces CAR Series X Part I of 1 Dec 2018. The page was last modified in December 2022.

### Other checks

- All the links in §9 (R1 to R14) load.
- No cited source is fabricated, dead or given the wrong tier. The only dead link is DGCA's own RPTO list (issue 8), which the dossier already reported as unreachable.
