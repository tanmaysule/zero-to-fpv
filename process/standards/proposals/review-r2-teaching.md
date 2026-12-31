# Teaching review, round 2: site architecture

| | |
|---|---|
| **Document** | `process/standards/site-architecture.md`, version 1.1 (15 November 2026) |
| **Lens** | Teaching: does this framework serve teaching and the learner? |
| **Round** | 2 |
| **Date** | 15 November 2026 |
| **Read against** | `PROJECT.md`, `process/roles/teacher.md`, `process/roles/teaching-reviewer.md`, `process/standards/lesson-spec-format.md`, `process/standards/hosting-and-devices.md`, and the round-1 teaching review (`proposals/review-r1-teaching.md`) |
| **Verdict** | **REVISE**: 0 critical, 4 major, 7 minor |

Line numbers refer to version 1.1. New issues are numbered T2-1 onwards, so they cannot be confused with
round 1's T-1 to T-19.

---

## 1. Overall assessment

Version 1.1 is a careful revision. I checked every round-1 teaching issue against the body of the
document, not only against the decision record, and all nineteen are resolved there (§2 below). Several
resolutions are better than what I proposed: the disclosure's "Close" button appears by measured height
rather than by word count, the flashcards and slides sit inside the right outline sections, and the link
card's title stays plain text, so term and citation buttons never sit inside a link.

The directives now render as teaching devices, not just as widgets:

- a quiz shows every explanation the teacher wrote and points back to the lesson;
- a link card says why to go, what to look for and how long it takes, and ends with its action;
- every interactive says what to try and, afterwards, what to notice;
- a worked example has one scannable shape, from "Given" to "Your turn";
- an analogy cannot ship without its limit, and a myth can say why it seems true;
- flashcards space themselves and have an end state;
- the learner can see where they are at every width.

What remains sits mostly where two round-1 fixes meet, and where the new deep links lead:

1. The new "How this guide works" note stays above every chapter until it is dismissed. It pushes the
   hook off the first phone screen, and the binding hook probe does not say whether the note is showing
   (T2-1).
2. The sticky phone view keeps the stage and the number in sight, but not the widget's messages, which
   carry the teacher's thresholds and warnings. Screen readers never hear them either (T2-2).
3. The same view shrinks tall `scale` stages, so their labels fall to 9–11 px, below the 14 px floor that
   round 1 secured (T2-3).
4. "Continue where you left off" and the home page's "Continue" can be moved by any deep link, and the
   home page's rule is not defined at all (T2-4).

Each fix is small, but every one of them touches the frozen template, the widget toolkit or the meaning
of stored progress, so all four belong before the v1.0 freeze. The seven minor issues are in §5.

**Spelling.** A dictionary pass over the prose of version 1.1 found no typos. The rules that never
preserve a typo, whether a teacher's or the learner's, are right and should stay (Law 7, §8.5 item 5,
§10 step 4, and `text/learner-questions`, which now also covers the questions quoted in chapter heads).

---

## 2. Round 1, verified in the body

| Round 1 | Where it is resolved in version 1.1 | Status |
|---|---|---|
| T-1 Quiz explanations hidden | §4.3 quiz: two-stage feedback, every explanation after a correct or revealed answer; Appendix A; WP4 scenarios | Resolved; one letter-matching gap (T2-8) |
| T-2 Link card without "Look for" or a duration | §4.3 link card; `reading/link`; scaffold placeholders; §13 item 3 | Resolved |
| T-3 No prompt; "What to notice" hidden | §4.3 interactive; §5.6 standard item 8; the calculators hub and search use the prompt | Resolved; a prediction still needs its answer (T2-8) |
| T-4 Stage out of view on phones | §4.3 sticky view; §5.6 item 7; the phone probe | Resolved for the stage and primary readout; messages (T2-2) and label size (T2-3) remain |
| T-5 Position lost below 80em | §2.7; §4.4 `toc`, `toc-button`, `bottom-bar`, `reading-progress` | Resolved |
| T-6 No worked example | §4.3 `:::example`; formula lines (§4.1) | Resolved |
| T-7 The link card's "go" moment | §4.3 action row with the host, `lang`, `checked`; §4.2 video minutes; §6.6 Recommended links | Resolved; lesson versus further reading (T2-5) |
| T-8 "Explained in" and mid-chapter entry | §6.3 `explained`, "Explained in this chapter", one mark per `h2` section | Resolved |
| T-9 The retrieval loop | §4.3 review links, spaced flashcards, end state; §6.8 | Resolved; nothing yet brings the learner back for review (T2-7) |
| T-10 One chapter rhythm | §4.6; `reading/order` | Resolved |
| T-11 Teaching moves without a home | §4.3 the myth's "why" row, `:::analogy`, the `unsure` and `journey` callouts, a static `Predict:` line | Resolved; their colours (T2-6) |
| T-12 Long disclosures | §4.3 reading time and "Close" | Resolved |
| T-13 Checklists and wizards in the field | §4.3 Undo, the field hint, "Print this checklist", the wizard's fragment | Resolved |
| T-14 The hook pushed down on phones | §4.2 compact head; upright hook; smoke check | Resolved for the head; the intro note re-creates the problem (T2-1) |
| T-15 Calm pages | §4.0 rule 9; `reading/callout-density`; "What this means for you" in marigold; the bottom bar after 48 px | Resolved; the density rule could count every boxed block (T2-10) |
| T-16 Two misread labels | Appendix A | Resolved |
| T-17 Small diagram labels | §7.3, §7.4; automatic "Enlarge figure"; a QA item | Resolved for figures; stages shrink in the sticky view (T2-3) |
| T-18 No orientation | §2.1 intro note in the frozen region; §4.4 | Resolved, with a side effect (T2-1) |
| T-19 Prerequisites and the learner's questions | §4.2 ticks and "Answers your questions"; `text/learner-questions` | Resolved |

I accept the decisions that differ from my round-1 proposals, for the reasons the decision record gives:
the plain-text link-card title, the removal of the inline "On this page" disclosure, the measured
"Close", the static `Predict:` line, the deferred Review page (provided the two small steps of T2-7 are
taken), and not remembering the last result of each wizard.

---

## 3. Directive-by-directive verdict

| Directive | Teaches well? | Notes |
|---|---|---|
| `hook` | Yes, once T2-1 is fixed | Upright, after a compact head; the intro note pushes it down |
| `objectives` | Yes | — |
| `callout` (eleven types) | Yes, with T2-6 | Clear labels and icons; `money` looks interactive and `journey` looks like `warning` |
| `myth` | Yes | Muted myth row, prominent reality, optional "Why it seems true" |
| `analogy` | Yes | An analogy cannot ship without its limit |
| `deeper`, `nerd` | Yes | A length cue and "Close" |
| `link` | Yes, with T2-5 | Required guidance and an action at the end; it does not say whether it is the lesson or extra |
| `figure` | Yes | Label minimums and automatic zoom on phones |
| `interactive` | Not yet on phones | Prompt, prediction and notice are right; messages out of sight (T2-2); labels shrink (T2-3) |
| `table` | Yes | — |
| `steps`, `timeline` | Yes | — |
| `example` | Yes | Given → steps → answer → your turn; the colour of its answer rule (T2-6) |
| `checklist` | Yes | Undo, print and the field hint |
| `wizard` | Yes | One question at a time; results can be bookmarked |
| `quiz` | Yes, with T2-8 | Every explanation and review links; option letters; no short check inside a section |
| `flashcards` | Yes within a visit; spacing needs T2-7 | Spaced boxes and an end state, but nothing says when cards are due |
| `slides` | Yes | "Recap in {n} slides" and "Full screen" |
| `takeaways`, `for-you` | Yes | After the quiz; no teal |
| `next` | Yes, with T2-9 | Can point at a "Coming soon" chapter |
| `[[term]]`, `[^n]`, `{asof}` | Yes | — |

---

## 4. Answers to the review questions

**Will every lesson directive render in a way that teaches well?** All but one. Link cards, quizzes,
flashcards, glossary popovers, myth and reality, Go-deeper and nerd boxes, wizards, slides, checklists,
timelines and worked examples now render with their teaching intact: every explanation shown, guidance
required, a way back to the lesson. The interactive is the exception on a phone, where its messages
drop out of sight (T2-2) and tall stages shrink their labels (T2-3).

**Is the reading experience calm, beautiful and readable on a phone?** The typography, the measure, the
plates and the quiet shell are right, and the field-guide look suits this learner. Four things still
disturb it: the orientation note above every chapter until it is dismissed (T2-1), stage labels at
9–11 px (T2-3), a colour code that some callouts break (T2-6), and runs of boxed blocks that no rule
limits (T2-10).

**Will the learner always know where they are in the journey and what's next?** *Where:* yes, at every
width; round 1's T-5 is fully resolved. *What's next:* yes, within a visit. On return, "Continue" can be
moved by any deep link, and the home page's choice of chapter is undefined (T2-4). At the end of a
chapter, "Up next" and the pager can name different chapters (T2-9).

**Is anything missing that great teaching needs?** Four things, all small: a short retrieval check
inside a long section, and an answer for every prediction (T2-8); a cue that brings the learner back
when flashcards are due (T2-7); a visible difference between a link that is the lesson and a link for
going further (T2-5); and one place that gathers the "If you're unsure" recommendations (T2-11).

---

## 5. Issues

### MAJOR

#### T2-1 · MAJOR · The orientation note pushes the hook off the first phone screen, on every chapter, until it is dismissed

**Location.** §2.1, frozen top region (lines 441–450); §2.2 (lines 526–530); `boot.js` (line 648); §4.4
`intro` (line 1936); §4.2 (lines 1242–1243); §4.3 `:::hook`, checker (lines 1290–1291); §8.7 built-in
probes (lines 3526–3528); §8.9 item 1.

**Problem.**
- The note is the first thing in `<main>`, above the chapter head, on every chapter page, from first
  paint until the reader presses "Got it". Its four lines hold 384 characters. With its title, its
  button and its plate, it needs roughly 400 px or more of a 328 px column (11–14 lines of text,
  depending on the type size WP2 chooses). Add the 56 px header and a chapter head of about 250–350 px,
  and the first line of the hook lands below the bottom of a 360 × 640 screen.
- Nothing retires the note if the reader ignores it, as many readers do with notes like this. It then
  sits above every chapter title for good.
- The hook probe is part of the definition of done (§8.9 item 1), but it does not say whether the note
  is showing. A headless run with empty storage has no saved preferences, so `boot.js` shows the note
  and, by the estimate above, the probe fails on every chapter. The obvious workaround, seeding
  `intro: 'done'`, means that the first visit, the layout that matters most, is never tested.

**Why it matters for the learner.** The hook carries the motivation (`teacher.md` principle 1), and the
first chapter a newcomer opens is where it matters most. The note re-creates round 1's T-14 exactly
there, and permanently for anyone who never presses "Got it".

**Fix.**
1. Keep the full note on the home page, where most readers start. On chapter pages, show a compact
   version: one line, "New here? How this guide works", that opens in place to the same four lines and
   "Got it" (a native `<details>`). Both versions can live in the frozen region, with CSS choosing one by
   `data-page` before first paint, so nothing shifts.
2. Retire the note even if it is never dismissed: count the pages on which it was shown (for example
   `prefs.introSeen`) and stop setting `data-intro` after three, or once any chapter is complete.
3. Run the hook probe in both states, with no saved preferences (a first visit) and with
   `intro: 'done'`; both must pass. Add the first-visit state to WP2's scenarios.

#### T2-2 · MAJOR · On a phone, a widget's messages are out of sight while the learner moves the control that triggers them, and screen readers never hear them

**Location.** §5.6, the panel the framework builds (line 2480: `.interactive__messages` sits outside
`.interactive__view`), messages (lines 2430–2433), lifecycle step 3 (line 2513); §4.3 interactive, the
phone rule (lines 1521–1531); §5.6 standard item 7 (lines 2606–2609); §8.7 phone probe (lines
3526–3528); §9.1, criterion 4.1.3 (line 3671).

**Problem.**
- The messages ("Note", "Good", "Careful", "Danger") are where the spec's thresholds speak to the
  learner, such as the warning the §5.6 example model gives when a flight time drops below two minutes.
  On a phone the sticky view holds only the stage and the primary readout. The messages sit below it,
  between the secondary readouts and the controls, so while the learner drags the third, fourth or fifth
  control they have scrolled away under the sticky view. A "Danger" message can appear and disappear
  without ever being seen.
- No space is reserved for a message, so one that appears just above the control being dragged can push
  that control down under the finger.
- The only live region is the summary sentence from `describe()`, so messages are never announced. A
  blind learner does not hear "Careful" or "Danger". A message that appears in response to input is a
  status message, so §9.1's claim for 4.1.3 does not yet hold for widgets.
- The phone probe checks only the stage or primary readout. The panel order also leaves the "Try these"
  presets unplaced.

**Why it matters for the learner.** The messages are the widget's teaching voice: they say what the
number *means*, and sometimes they are its safety voice. Round 1's rule, "see the effect of the control
you move" (T-4), is now met for the number but not for its meaning.

**Fix.**
1. Put the messages inside `.interactive__view`, directly under the primary readout (or over the stage,
   like the OSD readout), in a reserved one-line slot that shows the highest-level message's label and
   first sentence; the full text expands in place or follows below. Nothing moves when a message appears.
2. Append the current messages to the debounced summary sentence ("A 4S 1500 mAh pack at 25 A lasts
   about 2.9 min. Careful: …"). This keeps one live region and makes every message heard.
3. Extend the phone probe: whenever a message is showing, it is in the viewport together with each
   control in turn. Pin this with a scenario on a WP5 reference widget that triggers `warn` and `danger`
   from its last control at 360 × 640.
4. State the panel order, presets included: the view (stage, primary readout, message slot), then the
   presets, controls, actions and summary.

#### T2-3 · MAJOR · The sticky phone view shrinks `scale` stages, so their labels fall far below the 14 px floor

**Location.** §4.3 interactive, the 40% height cap (lines 1521–1525); §5.6 stage options (line 2542:
heights up to 1.25 × the width; `fit: 'scale'` is the default); §7.4 (line 3110: "Labels must never
render below … 14 px"; line 3119: "about 14.6 px"); Appendix B, figure sizes and label minimums
(line 4341); §8.7 probes.

**Problem.** A `fit: 'scale'` stage keeps its aspect ratio, and on phones the sticky view caps its height
at 40% of the viewport: 256 px on a 360 × 640 screen. Any stage taller than about 0.78 × its width
therefore shrinks to fit the cap, and its labels shrink with it. For a 16-unit label (the stage
minimum) in a 328 px column:

| Stage (design units) | Natural height | Shown height | A 16-unit label renders at |
|---|---|---|---|
| 360 × 270 | 246 px | 246 px | about 14.6 px |
| 360 × 360 | 328 px | 256 px | about 11.4 px |
| 360 × 450 (the tallest allowed) | 410 px | 256 px | about 9.1 px |

Any padding inside the widget's plate lowers every row: in a 304 px stage, 16 units is already 13.5 px.
§7.4's "about 14.6 px" assumes a stage that is 328 px wide and never capped, and no rule or probe
measures the labels the learner actually sees.

**Why it matters for the learner.** A stage teaches through its labels (dual coding, `teacher.md`
principle 4), and the phone is the main device. Round 1's T-4 (keep the stage in view) and T-17 (label
minimums) now pull against each other, in the default stage mode.

**Fix.**
1. Add a rule to §5.6 and §7.4: a `scale` stage that stacks on phones is at most about 0.7 × its width
   (for example 360 × 250), which stays uncapped on a 360 × 640 screen. A taller drawing uses
   `fit: 'fluid'`, which lays out in the capped size with labels at their true size, or redraws a
   compact arrangement when `stage.h` is small, as figures do with their compact variants.
2. `widgets/*` warns when a `scale` stage is taller than 0.7 × its width.
3. The phone probe measures every label inside each stage in the sticky state (the rendered text height,
   or the font size times the SVG's screen scale) and reports any below 14 px. The "On a 360 px phone"
   column of §7.4 states its assumption.

#### T2-4 · MAJOR · "Continue" can send a returning learner to the wrong place

**Location.** §6.2 (lines 2835–2837: a chapter is "visited when opened"; "the scroll spy stores the last
section read"); §4.2 (lines 1248–1249); `boot.js` (lines 649–650); §4.4 `contents` and
`progress-summary` (lines 1934–1935); Appendix A, Progress ("Continue: {chapter}"). The deep links:
§6.3 "Explained in" (lines 2888–2900); §4.3 quiz review links (lines 1772–1774); §6.6 calculators hub
and Recommended links (lines 2984–2993); §6.5 search; §4.1 cross-links.

**Problem.**
- The saved section is simply the last section the scroll spy saw, and opening a chapter marks it
  visited. Version 1.1 adds many deep links into other chapters: "Explained in" in every glossary
  popover, "Review this" in quiz feedback, the calculators hub, Recommended links and search. Following
  any of them overwrites that chapter's reading position.
- An example: a learner reading chapter 3 taps a term, follows "Explained in: Motors and Propellers",
  reads two paragraphs and comes back. Chapter 7 now shows "In progress" in the contents. When the
  learner later reaches it in order, its head offers "Continue where you left off", pointing into the
  middle of a chapter they have never read. The same happens within a chapter: a jump to the quiz and
  back moves the saved position to the quiz.
- The home page and the roadmap offer "Continue: {chapter}", but nothing defines which chapter that is.
  If it is the last chapter opened, one glance at chapter 7 replaces the learner's real place in the
  journey.

**Why it matters for the learner.** For a returning learner, "Continue" is the answer to "what's
next?". A wrong answer silently skips teaching, and a beginner trusts it.

**Fix.** These are rules in the pure `FPV.progress.model`, tested in Node, and they should be decided
before the freeze, because they fix what the stored fields mean.
1. Save a section only from reading: ignore the scroll spy's first report after a load or a `hashchange`
   that carries a fragment, and keep the furthest section reached rather than the last one seen.
2. A chapter becomes "In progress" (contents, drawer, home page) only once a section has been saved that
   way. Opening it through a deep link records the visit, but not progress.
3. Define "Continue: {chapter}": the most recently read chapter that is not complete; failing that, the
   first chapter in reading order that is not complete; "Start the journey" when there is no progress.
4. Add a WP2 scenario: an "Explained in" visit to a later chapter changes neither the home page's
   "Continue" nor that chapter's head.

### MINOR

#### T2-5 · MINOR · Link cards: say whether the link is the lesson or a way to go further, and keep "Look for" wherever the card is copied

**Location.** §4.3 `:::link` (lines 1400–1437); §4.2 (line 1221: video minutes; line 1225:
`link_or_build` is "Not rendered"); §6.6 Recommended links (lines 2989–2993); §6.5 search entries for
link cards.

**Problem.**
- In a LINK section the card *is* the teaching, because we deliberately built nothing of our own. In a
  BOTH section it is a way to go deeper. Both render identically ("Go watch this"), and the chapter head
  adds their minutes together ("14 min of recommended videos"). The scaffold knows each section's
  decision from `link_or_build`, but drops it.
- The Recommended links page shows "Why" but not "Look for". A learner who goes straight from that page
  to a 14-minute video loses the guidance that round 1 made required (T-2).
- The duration appears only in the kicker. If that is styled like the other kickers, it is the smallest
  text on the card, and the action row at the end, where the learner decides to go, does not repeat it.
- `checked` is optional and nothing prompts for it, so most verdicts will never age.

**Why it matters for the learner.** A learner on mobile data, or short of time, needs to know which
videos are essential. Skipping a LINK card leaves a hole that the quiz may then test. The charter asks
us to tell the learner *plainly* to go and read or watch (`PROJECT.md` §4, principle 9).

**Fix.**
1. The scaffold marks each card from `link_or_build`: `data-role="lesson"` in LINK sections and
   `data-role="further"` in BOTH sections. The kicker starts with "Part of this lesson" or "To go
   further" (new canonical copy).
2. The chapter head counts lesson links only ("14 min of video in this lesson"). The Recommended links
   page and search show the role.
3. The Recommended links page shows "Look for".
4. The action row repeats the duration ("Go watch this on youtube.com · 14 min", with `reading/link`
   amended to match) and keeps a visited colour, so a returning learner can see what they have already
   opened.
5. `reading/link` warns when `checked` is missing.

#### T2-6 · MINOR · The callout palette breaks the colour code that the guide teaches

**Location.** §3.1 (lines 697–706); §3.3 (lines 762–775); the intro note (line 445; Appendix A); §4.3
worked example (lines 1663–1665); §7.2 (lines 3081 and 3083); `tools/tests/design/tokens.test.js`.

**Problem.** The intro note tells the learner "Teal marks things you can try … Marigold marks your
progress", and §3.1 promises that teal never marks a block that cannot be touched and that warm colours
are kept for caution. Measured with CIEDE2000 (as a rule of thumb, a difference below about 2 is barely
visible and one below about 5 is easily confused at a glance):
- `money` is drawn in the interactive teal. Its tint is ΔE 1.5 from `--c-accent-soft` (the colour of a
  selected chip) and its ink 4.9 from `--c-accent`; in the dark theme its ink is 2.6 from
  `--c-accent-ink`. Money callouts will be frequent in a guide priced in ₹.
- `journey` looks like `warning`: their tints are ΔE 2.5 apart (light) and 3.2 (dark), their inks 4.5.
  Only the dashed stripe differs, and that stripe is ΔE 2.3 from the `india` stripe. Three frequent
  callouts share one amber look, so a real warning stops standing out.
- Marigold also marks the worked example's answer row, which is not progress.
- Among the diagram roles, `warn` and `power` are ΔE 6.8 apart (light) and 3.9 (dark), so in the dark
  theme a battery and a caution zone drawn side by side look alike.

**Why it matters for the learner.** A colour code teaches only if it holds. A teal box that does nothing
teaches the learner to distrust teal, and warnings that look like encouragement get skimmed: exactly the
habituation that the reserved caution colours exist to prevent.

**Fix.**
1. Move `money` off the accent hue (WP1 chooses; an olive or a slate, for example). Give `journey` a
   neutral tint, keeping its dashed marigold stripe and its icon, so it cannot read as a warning.
2. Draw the worked example's answer rule in ink, not marigold, and reword the intro line to "Marigold
   marks your journey and your progress."
3. Add a distinctness check to `tokens.test.js`, with thresholds set by WP1, in both themes: no callout
   colour close to the accent tokens; `warning` and `safety` clearly apart from every other callout; and
   every pair of diagram roles clearly apart.

#### T2-7 · MINOR · Spaced review and past results are stored, but never surfaced

**Location.** §4.3 flashcards, "Spaced review" and "End state" (lines 1816–1825); §6.8 (line 3048); §13
item 11 (lines 4270–4272); §6.2 (lines 2835–2836 and 2846–2847); §4.3 quiz scores (lines 1786–1788).

**Problem.**
- Cards come due after 1, 3, 7 and 21 days, but only a learner who reopens that chapter and scrolls to
  its deck finds out. A learner who has moved on to chapter 12 never learns that chapter 3's cards are
  due. With the Review page deferred, the intervals are invisible in v1.
- The flashcard state does not record its chapter (the quiz state does), so neither a nudge nor the later
  Review page can link to a deck without a lookup that does not exist.
- Quiz results are stored (`first`, `best`) but never shown, so a learner retrying a quiz cannot see how
  they did last time.
- §6.2 says that finishing the quiz "suggests" marking the chapter complete, but no component or copy
  does this.

**Why it matters for the learner.** Spaced practice works only if the learner comes back at the right
time (Dunlosky et al., 2013). Without a cue, the schedule has no trigger.

**Fix.**
1. Before the freeze, add `chapter` to `flashcards:<id>`; the component knows `FPV.page.chapter`.
2. The progress summary on the home page and the roadmap counts due cards from storage alone and links to
   the decks: "12 flashcards are due for review: How a Quadcopter Flies (5), Batteries and Flight Time
   (7)". The head of a completed chapter shows "5 flashcards due", linking to its deck. Add the copy to
   Appendix A.
3. A quiz with a stored result shows "Last time: 4 of 5 right first time" above its first question.
4. Remove the "suggests" claim from §6.2, or add the suggestion. The toggle already sits right after the
   summary, so removing the claim is enough.

#### T2-8 · MINOR · Retrieval inside the chapter, and two small quiz gaps

**Location.** §1.5 and §4.0 rule 4 (the quiz is always an `h2`); §4.3 quiz (lines 1742–1797; line 1796:
"A quiz must not be followed by prose without a new `h2`"); §4.6 (lines 1977–1984); §4.3 interactive,
Predict and Notice (lines 1512–1517); quiz letters and multiple answers (lines 1769–1771, 1775 and
1788–1789).

**Problem.**
- Every quiz is a whole `h2` section, "Check your understanding", and `reading/order` puts it after the
  content. A one- or two-question check at the end of a long section is therefore impossible without
  breaking the outline and the order rule. Short tests interpolated during a lesson reduce mind-wandering
  and improve learning (Szpunar, Khan and Schacter, 2013). This is the one retrieval move the framework
  lacks.
- A `Predict:` line without a `Notice:` line falls back to the fallback's first paragraph, which may not
  answer the prediction, so the learner's guess is never resolved.
- With JavaScript, options become radios, and the contract does not say that they keep the letters A, B,
  C that the feedback uses ("the full list of explanations, lettered"). Without them, the learner cannot
  match an explanation to its option. For "Choose all that apply", "the explanation of the chosen
  option" is undefined when several options are chosen.

**Why it matters for the learner.** Retrieval during reading and closure after a prediction are cheap
and well supported. Explanations that cannot be matched to their options waste the teaching that T-1
rescued.

**Fix.**
1. Add a quick-check variant, for example `:::quiz{id kind=check}` with one or two questions: an `h3`
   "Quick check" inside the current section, with the same component and feedback, exempt from the 3–6
   count, from `reading/order` and from the "new `h2`" rule, and recorded like a quiz. Propose it to the
   teacher lead.
2. A `Predict:` line requires a `Notice:` line (a scaffold placeholder otherwise), written so that it
   answers the prediction.
3. Letter the radio labels (A, B, C) in the enhanced quiz, or repeat each option's text above its
   explanation. For a wrong "Choose all that apply" answer, show the explanation of every option chosen.

#### T2-9 · MINOR · "Up next" and the pager can name two different next chapters

**Location.** §4.3 `:::next` (lines 1871–1885); §4.4 `pager` and `xrefs` (lines 1931 and 1933); §2.2
(lines 532–535); §6.1 (previous and next skip planned chapters).

**Problem.** Chapters will be published out of order. When the next chapter in reading order is still
planned, the "Up next" card shows it with a "Coming soon" badge and does not navigate, while the pager's
"Next" skips to the next published chapter. At the end of the chapter the learner sees two different
next chapters, and the more prominent one leads nowhere.

**Fix.** When the `.next` target is planned, the pager adds one line to the card: "Coming soon. Until
then, continue with: <next published chapter>" (one link; new copy in Appendix A). A WP2 scenario pins
it.

#### T2-10 · MINOR · Let the checker protect the teaching skeleton and the calm

**Location.** §4.3 `:::hook`, checker (line 1290: "at most one per page"); §8.2 `reading/*` (line 3296);
§4.3 quiz checker; `reading/callout-density` (lines 1329–1330).

**Problem.**
- A chapter without a hook or without a quiz passes silently, although `teacher.md` asks for both
  (principles 1 and 9) and the chapter rhythm of §4.6 assumes them.
- The density rule counts only callouts. A run of a myth, an analogy, a link card and a callout is just
  as boxy, and on a phone it fills two screens with plates and no prose.

**Fix.** `reading/order` warns when a chapter has no hook or no quiz. The density rule counts every boxed
block (callout, myth, analogy, worked example, link card) and warns at more than three in a row without
a prose paragraph between them.

#### T2-11 · MINOR · Gather the "If you're unsure" recommendations in one place

**Location.** §4.3 callout type `unsure` (line 1319); §6.6 and §6.7 (generated regions);
`reference/roadmap.html` (§1.1, line 179).

**Problem.** The `unsure` callout holds the line an overwhelmed beginner most needs, such as "If unsure:
start with a simulator and a radio, not a drone" (`teacher.md` principle 13). Link cards and
interactives each have a reference page that gathers them. The recommendations, which together form the
beginner's default path, do not.

**Fix.** Add a generated region, built like `links` (WP3), that lists every `unsure` callout on published
chapters in reading order, each with "In: <chapter>" linking back to its context. It can sit on the
roadmap page when that page is built, or on its own reference page; a region whose page does not exist
yet is already skipped (§6.7).

---

## 6. Requests to other owners

**Teacher lead** (`lesson-spec-format.md` and the Appendix A approval in §13 item 2):
- a quick-check variant of the quiz (T2-8);
- a `Notice:` line required whenever an interactive has `Predict:`, written to answer it (T2-8);
- `checked="YYYY-MM"` on every link card, as a strong recommendation (T2-5);
- new copy for Appendix A: the compact intro line (T2-1); "Part of this lesson" and "To go further"
  (T2-5); the due-flashcards and "Last time" lines (T2-7); "Coming soon. Until then, continue with:"
  (T2-9).

**Architect.** T2-1 to T2-4 change the frozen template, the widget toolkit or the meaning of stored
progress; T2-6 changes tokens; T2-7 item 1 changes a storage shape. All of these are far cheaper before
the v1.0 freeze than after it. The other minor issues can be decided in this round or recorded as change
requests.

---

## 7. Verdict

**REVISE.** There are no critical issues. The four major issues (T2-1 to T2-4) concern the first screen
of every chapter on a phone, what the learner sees and hears while using an interactive on a phone,
whether stage labels stay legible there, and whether "Continue" tells a returning learner the truth.
Each has a small, concrete fix, and each should be settled before the freeze. The seven minor issues can
be fixed now or recorded as change requests, except T2-6 (tokens) and T2-7 item 1 (the flashcard storage
field), which are much cheaper before the freeze.
