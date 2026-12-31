# Teaching review, round 1: site architecture

| | |
|---|---|
| **Document** | `process/standards/site-architecture.md`, version 1.0 (15 November 2026) |
| **Lens** | Teaching: does this framework serve teaching and the learner? |
| **Round** | 1 |
| **Date** | 15 November 2026 |
| **Read against** | `PROJECT.md`, `process/roles/teacher.md`, `process/roles/teaching-reviewer.md`, `process/standards/lesson-spec-format.md`, `process/standards/hosting-and-devices.md` |
| **Verdict** | **REVISE**: 0 critical, 6 major, 13 minor |

Line numbers refer to the current file (version 1.0).

---

## 1. Overall assessment

This is a thoughtful, learner-aware architecture, and most of it should be kept exactly as it is. The
foundations are right for teaching:

- every learning block still works with no JavaScript (a paper quiz, an anchor-linked wizard, a readable
  flashcard list, stacked slides, interactive fallbacks), so content is never lost to a script error;
- the reading experience is calm and tuned for long reading on a phone;
- the affordance language is consistent (teal means "try me", marigold means "your journey", warm
  colours are kept for caution, and a word always accompanies a colour);
- glossary popovers dock as bottom sheets on phones and say where a term is explained;
- "as of" stamps visibly age;
- the journey is visible from the home-page map down to "Chapter 6 of 32".

The scaffold copies the teacher's words mechanically and flags typos so that engineers fix them instead
of preserving them, which protects what teachers write.

The problems sit where the framework either **hides teaching the teacher already wrote** or **would
undercut it on a phone**:

1. With JavaScript on, quizzes show only one or two of the teacher's answer explanations (T-1).
2. A link card can ship without "what to look for" or "how long it takes", contrary to the charter
   (T-2).
3. Interactives have no required "try this" and no visible "what to notice", and learners often reach
   them out of context (T-3). On a phone, the stage scrolls away from the control being moved (T-4).
4. Below 80em (phones, tablets, small laptops) the learner loses track of where they are inside a
   chapter (T-5).
5. Worked examples, a core teaching move, have no component, and the directive set is about to be
   frozen (T-6).

None of these is expensive. Most need one contract line, one checker rule or a few lines of CSS. They are
far cheaper before the v1.0 freeze than after it, when every change needs a change request, a version
bump and a re-sync of every page.

**Spelling.** A dictionary pass over the document's prose found no typos. The rules that engineers fix
typos and never preserve them (§8.5 item 4, §10 step 4) and the `text/learner-questions` check are right
and should stay.

---

## 2. What already teaches well (keep it)

- **Progressive enhancement as a teaching guarantee** (§0.1 laws 1–2, §4.0 rule 5). Print and no-JS
  readers get every word, every explanation and every fallback.
- **Typography for long reading on a phone** (§3.5): 17–19 px serif body, 1.6 line height, a 38rem
  measure, system fonts that render instantly, a sans-serif option, `rem` units that honour the reader's
  text size, and a header that scrolls away on phones so the text gets the screen.
- **An honest, calm visual language** (§3.1–§3.3): safety and legal content is unmistakable and always
  labelled in words. There is no hype styling, and the "Night flight" dark theme is good for reading in
  the evening.
- **Glossary popovers** (§6.3, §5.5): a dotted underline distinct from links, a 44 px hit area, a bottom
  sheet on phones, never hover-only, and "Also called", "See also" and "Explained in" inside, so a
  definition is also a path to the explanation.
- **Quizzes** (§4.3): a "Check answer" button instead of check-on-select, the kind wording "Not quite",
  a "right first time" score, retries, and a fixed "Check your understanding" heading in the outline.
- **Flashcards** with "I knew it" and "Not yet" (growth-minded wording) and re-queuing within a
  session.
- **Wizards** that show one question at a time, with a "Your answers so far" trail, "Back", "Start
  over" and the legal disclaimer on every result.
- **The interaction-design standard** (§5.6): one relationship per widget, at most four or five
  controls in view, presets drawn only from the spec's scenarios, Reset, "Show as a table", one live
  summary sentence, and labels on the drawing rather than legends.
- **Wayfinding scaffolding** (§2.7, §4.2, §4.4, §6.1, §6.6): part kicker, "Chapter 6 of 32", the
  part's mini-trail, "Continue where you left off", "Up next", the pager, an explicit "Chapter complete",
  "Coming soon" entries so the whole map is always visible, and the home journey map that ends at the
  first scenic flight.
- **Trust signals** (§4.1, §6.4): bracketed citations that read "Source 3", source popovers, a
  bibliography with "Cited in" links, "From the community" labelling, and stale "as of" stamps that say
  "may be out of date".

---

## 3. Directive-by-directive verdict

| Directive | Teaches well? | Notes |
|---|---|---|
| `hook` | With fixes | Pushed towards the bottom of the first phone screen; italic paragraph (T-14) |
| `objectives` | Yes | — |
| `callout` | Yes | Labels and icons make types unmistakable; add a density guard (T-15) |
| `myth` | With fixes | Add an optional "why it seems true" row (T-11) |
| `deeper`, `nerd` | With fixes | No length cue; no easy way out of a long box on a phone (T-12) |
| `link` | **No, until fixed** | Charter-required fields optional (T-2); weak "go" moment on a phone (T-7) |
| `figure` | With fixes | Labels about 13 px on phones and fixed regardless of text size (T-17) |
| `interactive` | **No, until fixed** | No required guidance or closure (T-3); stage leaves the screen on phones (T-4) |
| `table` | Yes | Sort, filter, scroll cue and sticky first column are right for comparisons |
| `steps` | Yes, for procedures | Not a home for arithmetic (T-6) |
| `timeline` | Yes | Vertical everywhere, readable at 320 px |
| `checklist` | With fixes | "Clear all" has no undo; field use without signal (T-13) |
| `wizard` | With fixes | Results cannot be bookmarked or revisited (T-13) |
| `quiz` | **No, until fixed** | Hides most explanations with JavaScript on (T-1); no route back to the lesson (T-9) |
| `flashcards` | With fixes | No spacing across sessions; storage shape blocks it later; no end state; crowded controls (T-9, T-15) |
| `slides` | Yes | "Present" is presenter language for a solo learner (T-16) |
| `takeaways`, `for-you` | With fixes | Order relative to the quiz is not fixed (T-10); teal stripe on a static block (T-15) |
| `next` | Yes | Whole-card hit area, one link: good |
| `glossary-additions`, `[[term]]` | With fixes | "Explained in" heuristic; mid-chapter entry (T-8) |
| `[^n]`, `{asof}` | Yes | — |

---

## 4. Answers to the review questions

**Will every directive teach well?** Most will. Three will not until fixed: the quiz (T-1), the link
card (T-2) and the interactive (T-3, T-4). These are the three devices that carry this guide's charter:
retrieval practice, "link or build", and explorable explanations.

**Is reading calm, beautiful and readable on a phone?** The typography and visual language are
excellent. The weak points are specific: the opening screen of a chapter (T-14), stacked interactives
(T-4), small diagram labels (T-17), and component toolbars and callout runs that can crowd a 360 px
screen (T-15).

**Will the learner always know where they are and what's next?** "What's next" is answered well (Up
next, pager, bottom-bar Next, Continue). "Where am I" is answered at chapter level, but not *inside* a
chapter below 80em (T-5). Chapters also do not yet show the learner which of their own questions they
answer, or whether the prerequisites have been read (T-19).

**What great teaching needs that is missing:** a worked-example block (T-6); a retrieval loop that
reaches back to the lesson and forward in time (T-9); homes for analogies with their limits, "if unsure"
defaults, the recurring journey thread and prediction prompts (T-11); and a short orientation to how the
guide works (T-18).

---

## 5. Issues

### MAJOR

#### T-1 · MAJOR · Quizzes hide most of the teacher's explanations once JavaScript runs

**Location.** §4.3 `:::quiz`, Behaviour (lines 1329–1335); §4.0 rule 5 (line 943); Appendix A, Quiz
row.

**Problem.** The enhanced quiz shows "the explanation of the chosen option and, if wrong, the explanation
of the right one". The authored `<details class="quiz__answer">`, which holds an explanation for *every*
option, is hidden once the component is ready. A learner who answers correctly sees one explanation out
of three or four; one who answers wrongly sees two. The no-JS paper quiz shows them all, so the enhanced
quiz gives the reader *less* teaching than the fallback. Also, because the correct explanation is shown
after the first wrong attempt, "Try again" asks the learner to retrieve an answer they have just been
given.

**Why it matters for the learner.** The spec format requires an explanation for every option because
distractors encode real misconceptions (teacher.md principle 9: "why each answer is right or wrong";
lesson-spec-format §6). A learner who guessed right, or chose right for the wrong reason, never meets the
explanation of the tempting wrong answer, which is exactly where the misconception gets corrected.

**Fix.**
1. On a wrong answer: "Not quite", the explanation of the chosen option only, and two actions: "Try
   again" and "Show the answer" (already in Appendix A). This keeps a second, effortful retrieval
   attempt.
2. Once the answer is correct or revealed, list every option's explanation, lettered, with the chosen
   and correct options marked in words (new canonical copy, e.g. "Your answer" and "Correct answer").
3. The score stays "right first time".
4. WP4 "done when": the gallery shows all explanations after answering. A checker note is not needed;
   the rule "as many explanations as options" already exists.

#### T-2 · MAJOR · A link card can ship without "what to look for" or "how long it takes"

**Location.** §4.3 `:::link` (line 1113: "`Why` is required; `Look for` and `Caveat` are optional";
checker, lines 1118–1120, which do not check `duration`).

**Problem.** The charter makes the LINK decision the learner's explicit instruction: tell them plainly to
go read or watch it "with a one-line *why* and *what to look for*" (`PROJECT.md` §4, principle 9).
teacher.md specifies the card's contents as "what it is, why it's worth their time, how long it takes,
what to look for, and any caveat". The contract makes "Look for" optional and never checks the
duration.

**Why it matters for the learner.** "Look for" is what turns a 14-minute video into a guided activity
for a beginner who cannot yet tell what matters in it; the duration lets them decide whether to go now
or save it for later. Without both, a LINK section risks becoming "here is a video, good luck".

**Fix.** `reading/link` fails (error) when "Look for" is missing, and requires `duration` for `video`,
`course` and `article` (a warning for `docs`, `tool` and `interactive`, where a time may not apply).
Make the scaffold report list cards missing either. `Caveat` stays optional. Ask the teacher lead to
state the same in `lesson-spec-format.md` (§6 of this review).

#### T-3 · MAJOR · Interactives: no required "try this", and "what to notice" vanishes when the widget works

**Location.** §4.3 `:::interactive`, "Prompt: optional" (line 1164); §5.6 table, "Learning goal → the
page's prompt line (optional) and the reviewer's checklist" (line 1750); widget lifecycle step 2,
"…then hide the fallback" (lines 1894–1896); calculators hub cards built from "the prompt line"
(line 2298); search entries built from "title and prompt" (line 2276).

**Problem.** The spec's learning goal never reaches the learner, the "try this" line is optional, and
the only place where the key insight is written in words (the fallback) is hidden as soon as the widget
mounts. Learners also reach widgets **out of context**: the calculators hub, search results and deep
links scroll straight to the widget and mount it, skipping the prose before it. Because the hub card and
the search entry are built from the prompt, a widget without one appears there as a bare title.

**Why it matters for the learner.** Unguided exploration is a well-documented failure mode for novices
(Kirschner, Sweller and Clark, 2006; Mayer, 2004): they move a slider, see a number change and miss the
relationship. "One widget teaches one relationship" (§5.6, standard item 1) works only if the learner is
told what to try and, afterwards, what they should have seen.

**Fix.**
1. Make the prompt required on chapter pages (checker error; the scaffold report flags it), and ask the
   teacher lead to make `Prompt:` a required spec line.
2. Add a `Notice:` spec line (one or two sentences stating the relationship). Render it after the
   controls as a closed disclosure, "What to notice", that stays available with JavaScript on, so
   discovery comes first and confirmation follows. If the spec has no `Notice:`, fall back to the first
   paragraph of the No-JS fallback.
3. Show both in the golden spec, the WP5 reference widgets and the calculators hub.

#### T-4 · MAJOR · On a phone, the learner cannot see the effect of the control they are moving

**Location.** §4.3 `:::interactive`, layouts (lines 1165–1167); §5.6 stage options (lines 1924–1926)
and interaction-design standard items 1, 5 and 7 (lines 1972–1981); `.duo` sticky only from 64em
(line 799); §9.2, Phones (line 2833).

**Problem.** Below 40rem every widget stacks stage → readouts → controls. On the contract's own numbers,
a `fit: 'scale'` stage may be up to 1.25 × its width (about 410 px tall in a 328 px column), and a
fluid chart is at least 180 px. Add the heading and prompt, readouts, messages, the presets row, up to
five controls of about 80 px each and the action row, and a widget is roughly 850–1,050 px tall. A
360 × 640 phone shows roughly 560–600 px of page below the browser's own bars. With a tall stage, five
controls, or a message and presets, the stage and the lower controls no longer fit on one screen: while
dragging the lower sliders, the learner sees at most a sliver of the stage, or none of it. With
`data-osd` the primary readout goes with it. The standard's rule "the learner changes a variable and
sees the effect within one frame" is met technically, but not visibly.

**Why it matters for the learner.** Seeing cause and effect together is the whole teaching value of an
explorable explanation, and the phone is where this learner reads most (teacher.md, "Phone first").

**Fix.**
1. Add a binding phone rule to the interaction-design standard: "On a 360 × 640 viewport, the stage (or
   at least the primary readout) and the control being used are visible together."
2. Implement it once in the toolkit. Below a 40rem container width, the stage and the primary readout
   are `position: sticky` at the top of the viewport *within* the `.interactive` block, with a height
   cap of about 40svh (the stage scales down to fit), while the controls scroll beneath. As a minimum
   alternative, echo the primary readout in a compact sticky bar above the controls.
3. Cap stage height on phones (for example 1.0 × width or 45svh, whichever is smaller).
4. Add a gallery state and a smoke-test measurement at 360 × 640 for every widget.

#### T-5 · MAJOR · Below 80em, the learner loses track of where they are inside a chapter

**Location.** §2.1 markup: the progress bar sits inside the header (line 385); §2.7 (lines 561–568:
phone header "scrolls away with the page", line 563; "On this page" is only a disclosure after the
chapter head on tablets, line 565); §3.7 (lines 780–782); §4.4 `toc`, `bottom-bar`, `reading-progress`
(lines 1455–1459).

**Problem.**
- **Phones:** the reading-progress bar lives inside the header, and the header scrolls away, so the
  only at-a-glance "how far am I" cue disappears after the first screen, exactly where a 12-minute
  chapter needs it. When the bottom bar returns, it shows four generic buttons and no position.
- **48–80em (768–1,279 CSS px):** this covers tablets in both orientations and many laptops at 125–150 %
  scaling. There is no bottom bar and no TOC rail, and "On this page" exists only as a disclosure after
  the chapter head. Mid-chapter, the learner has to scroll back to the top to see the sections or jump
  between them, and scroll spy has nothing visible to update.

**Why it matters for the learner.** Signposting and chunking (teacher.md principles 3 and 10) work only
if the learner can see which chunk they are in and how much is left. That is the moment they decide "one
more section, or stop here and come back".

**Fix.**
1. Phones: draw the 3 px progress line fixed at the top edge of the viewport, or along the top edge of
   the bottom bar. It is decorative and `aria-hidden`, so this costs nothing in accessibility.
2. The bottom bar's "On this page" button shows the position, e.g. "On this page · 3 of 7", and the
   sheet highlights the current section.
3. From 48em to 80em, add an "On this page" button to the sticky header that opens the same sheet.
4. WP2 "done when": at 360, 768 and 1,024 px, mid-chapter, the learner can see their position and open
   the section list in one tap.

#### T-6 · MAJOR · Worked examples, a core teaching move, have no component

**Location.** §4.3 (no directive for worked examples); §4.1 `p.formula` and block MathML (lines
964–965); §0.1 law 3 (line 46: "The checker rejects anything else"); teacher.md principles 2 and 6.

**Problem.** teacher.md requires "Worked examples with real numbers … Show the arithmetic", and the
concreteness-fading ladder runs "intuition → picture → real numbers → (optional) formula". Several of the
learner's own questions (cost in ₹, flight time, weight, how long to learn) are answered by arithmetic.
The framework offers no block for this. Teachers can only use prose with formula lines, `:::steps`
(designed for procedures) or a `:::nerd` box (which hides core content behind a disclosure). Law 3 means
that after the freeze nobody can add one without a change request. Block MathML does not wrap, so a long
expression will overflow a 328 px column; the smoke test flags the overflow, but the framework offers no
remedy.

**Why it matters for the learner.** The worked-example effect is one of the best-supported findings for
novices. Without a component, more than thirty chapters by different teachers will each lay out
arithmetic differently. There will be no consistent "given → steps with units → answer" shape the
learner can scan, and no "your turn" practice.

**Fix.**
1. Before the freeze, add `:::example{title}` (WP3, CSS only), and propose it to the teacher lead as a
   backwards-compatible directive. It contains:
   - a "Worked example" kicker;
   - a "Given" line or list;
   - numbered steps, each a sentence plus an optional formula line with units and tabular figures;
   - a highlighted "Answer" row;
   - an optional "Your turn" problem whose answer sits in a native "Show the answer" disclosure.

   It prints well and needs no JavaScript.
2. Define formula behaviour on phones: `p.formula` breaks only after `=` and operators, and block MathML
   scrolls inside its own container with the table's fade cue.
3. If the directive cannot be added now, document a sanctioned pattern (steps + formula lines + an
   answer line) in the golden spec and the reading gallery, so every chapter at least looks the same.

### MINOR

#### T-7 · MINOR · Link card: make the "go" moment actionable and trustworthy on a phone

**Location.** §4.3 `:::link` (lines 1096–1120); chapter-head meta from `reading_time_min` (line 979);
§6.6.

**Problem.**
- The action text ("Go watch this") is a small kicker, and the only tap target is the title at the top.
  The card *ends* with Why / Look for / Caveat and no action, so on a phone the learner reads to the
  bottom and must scroll back up to go.
- The card does not say where the link leads (the YouTube app, a forum, a PDF), what language the
  resource is in, or when its verdict was last checked. The resource date ages, but "Our verdict:
  Excellent" never does.
- "12 min read" ignores, say, 28 minutes of recommended video.
- There is no single place that lists every recommended resource, the "link" half of link-or-build.

**Fix.**
1. End the card with its action. Either make the whole card the link's hit area, as `:::next` already
   does (still one link), or move the single link to a full-width action row at the end ("Go watch this
   on youtube.com ↗ · 14 min") and set the title as plain text.
2. Show the destination host, derived by the scaffold from the URL.
3. Add optional `lang` ("In Hindi") and `checked="YYYY-MM"` ("Checked Nov 2026"). The checked date ages
   like an as-of stamp and appears in `--report asof`.
4. Show "12 min read · 2 recommended videos (28 min)" in the chapter head, computed by the scaffold.
5. Generate a "Recommended links" reference page, grouped by part, like the calculators hub.

#### T-8 · MINOR · Glossary: "Explained in" may point to a passing mention, and mid-chapter readers meet unmarked terms

**Location.** §6.3 (lines 2211–2213: `home` is "the first published chapter … that marks the term");
§4.1 term checker, "marked at most once per page" (line 955).

**Problem.**
- The first chapter that *marks* a term can be an early passing mention rather than the chapter that
  explains it.
- Terms are marked once per chapter, but learners often enter mid-chapter (Continue, the TOC, search
  results, calculators-hub deep links). There they meet the term with no popover. On phones the header
  has no Glossary link, so the definition is a search or a drawer away.

**Fix.**
1. Allow an explicit `{explained="chapter-id#slug"}` in glossary lines (the attribute block already
   exists), used in preference to the heuristic.
2. On the term's home chapter, say "Explained in this chapter: <section>" instead of linking to the
   page the learner is on.
3. Permit one marked use per `h2` section: `reading/term-repeat` warns only on repeats within a section.
   Ask the teacher lead to adopt the same convention in the spec format.

#### T-9 · MINOR · Close the retrieval loop: back to the lesson, and forward in time

**Location.** §4.3 quiz and flashcards (lines 1329–1358; "Not yet" cards come back only "later in the
session", line 1354); §6.8, `flashcards:<id>` → `{ known: string[], at }` (line 2348).

**Problem.**
- A wrong quiz answer never points back to the section that teaches it.
- Flashcards marked "I knew it" are retired for good, "Not yet" cards return only within the session,
  and nothing ever brings back earlier chapters' cards or questions.
- The flashcard storage shape (one date per deck) cannot support spacing later without a migration.
- A finished deck has no end state.

**Fix.**
1. Add an optional `Review: chapter:id#slug` line per quiz question, rendered as "Review this:
   <section>" in the feedback for a wrong answer.
2. **Decide before the freeze:** store per-card state, e.g. `{ cards: { <slug>: { known, seen, box } } }`,
   and let known cards return after growing intervals (for example 1, 3, 7 and 21 days). This logic can
   live in the pure, tested `nextCard`.
3. Give the deck an end state: "You knew 9 of 12 · Review the 3 'Not yet' cards · Start again".
4. Later, add a generated "Review" reference page that serves due cards from completed chapters.

Practice testing and distributed practice are the two techniques rated "high utility" by Dunlosky et
al. (2013).

#### T-10 · MINOR · Fix one canonical chapter rhythm, and check it

**Location.** §8.2 `page/sections` (line 2558); §4.3 hook, objectives and quiz placement rules;
teacher.md principle 10.

**Problem.** The checker requires the standard sections to exist, but beyond hook and objectives at the
top and Sources at the end it does not fix their order. Thirty-odd chapters by different teachers can end
differently (quiz before or after the takeaways; flashcards and slides anywhere), so the learner never
settles into a predictable rhythm. And when the takeaways list sits right above the quiz, the quiz tests
a list the learner read seconds ago.

**Fix.** With the teacher lead, fix one end-of-chapter order and have `page/sections` warn about
deviations. Teaching recommendation: sections → Check your understanding → Key takeaways → What this
means for you → flashcards and slides (review tools) → Chapter complete → Up next → Sources. The learner
retrieves first, then the summary confirms.

#### T-11 · MINOR · Teaching moves from teacher.md that have no home yet

**Location.** §4.3 `:::myth` (lines 1059–1071) and callout types (line 1048); §5.6; teacher.md
principles 7, 8, 13 and 16.

**Problem and fix** (each backwards-compatible; propose them to the teacher lead and decide before the
freeze, because each adds a contract under law 3):
- **Misconceptions (principle 8).** Refutation works best when it also explains why the myth is wrong
  or why it seems plausible (Tippett, 2010). Add an optional `Why it seems true:` row to `:::myth`,
  smaller and after Reality.
- **Analogies and their limits (principle 7).** Add `:::analogy` with "Think of it like…" and "Where it
  breaks" rows. It is CSS only and has the same shape as the myth block.
- **Recommended defaults (principle 13).** The "If unsure…" recommendation is the line an overwhelmed
  beginner most needs to find. Add a callout type for it (label "If you're unsure", flag icon); WP1
  chooses and tests the palette.
- **The journey thread (principle 16).** Nothing inside a chapter carries the recurring story from the
  first simulator session to the first scenic flight. Add a `journey` callout ("On your journey") in
  marigold ink, the colour already reserved for the journey.
- **Prediction (optional).** Add a `Predict:` line for interactives: two or three choices shown above
  the controls, with "Make a guess, then try it". Predicting before a demonstration improves learning
  (Crouch et al., 2004).

#### T-12 · MINOR · Disclosures: give a length cue and an easy way out on a phone

**Location.** §4.3 `:::deeper` and `:::nerd` (lines 1073–1094).

**Problem.** The summary does not say how long the detour is. After a long nerd box on a phone, the
learner must scroll back up to the summary to close it, and closing a long box makes the page jump.

**Fix.** The scaffold appends a reading time to summaries of bodies over about 150 words ("Go deeper ·
Why props have two or three blades · 2 min"). The `details` component adds a "Close" button at the end of
long bodies, which collapses the box and returns focus and scroll to its summary. Add the copy to
Appendix A.

#### T-13 · MINOR · Checklists and wizards in the field and on return

**Location.** §4.3 `:::checklist` (lines 1253–1262) and the §5.3 example (lines 1612–1622: "Clear all"
clears at once); §4.3 `:::wizard`, "The URL does not change" (line 1292).

**Problem.**
- "Clear all" acts immediately and cannot be undone, which is easy to hit by mistake halfway through a
  pre-flight check on a phone.
- The pre-flight checklist is meant for the field, but scenic places often have no signal, and the only
  offline route (print) is not suggested.
- A wizard result ("Do I need permission to fly here?") cannot be bookmarked, shared or seen again.

**Fix.**
1. After "Clear all", show an inline "Undo" button that stays until the next tick. Do not use a toast,
   which disappears after four seconds.
2. Add a canonical hint under persistent checklists: "No signal where you fly? Print this checklist or
   save it as a PDF before you go."
3. Write the wizard's current node to the URL fragment with `history.replaceState`, so a result can be
   bookmarked. Optionally remember the last result per wizard.

#### T-14 · MINOR · On a phone, the chapter opening pushes the hook down the screen

**Location.** §4.2 chapter-head additions (lines 992–995); §4.4 `toc`, disclosure inserted "after the
chapter head" (line 1457); §4.3 `:::hook`, "serif italic lead text" (line 1021).

**Problem.** On a 360 × 640 phone, the following all come before the hook: the header, the part kicker,
a two-line `h1`, the meta line and, with JavaScript, the chapter number, the mini-trail, "Continue where
you left off", "Present slides" and the "On this page" disclosure. That is roughly 400 px or more, so
the hook (the motivating scene, teacher.md principle 1) starts near the bottom of the first screen. A
whole paragraph in italic is also slower to read on a small screen.

**Fix.**
1. Fold the chapter-head additions into one compact meta row (e.g. "Chapter 6 of 32 · 12 min · Read
   first: What Is FPV?").
2. Show "Continue" only when a saved section exists and the chapter is not complete.
3. Insert the "On this page" disclosure after the objectives, not before the hook. On phones the bottom
   bar already offers it.
4. Set the hook upright, keeping its size and the marigold rule.
5. Add a smoke assertion: at 360 × 640, the first line of the hook is in the first viewport.

#### T-15 · MINOR · Keep pages calm: one primary action per block, a callout density guard, teal only for touchable things

**Location.** §3.1 (line 588: teal marks "everything interactive"); §3.10; §4.3 `:::for-you` (line 1398:
"the accent stripe"); flashcards (lines 1353–1356); interactive actions; bottom bar (line 566: "returns
on any upward scroll").

**Problem.**
- Some components carry many buttons. Flashcards have Show answer, I knew it, Not yet, Previous card,
  Next card, Shuffle and Start again. Interactives have presets, More controls, Reset, Show as a table
  and Play. The contracts never say which button is primary, so on a 360 px screen a block can turn into
  a toolbar.
- Nothing limits runs of callouts.
- "What this means for you" uses the teal accent, the colour reserved for "you can touch this", on a
  static block, which dilutes the affordance language.
- The bottom bar returns on *any* upward scroll, so it flickers during normal reading.

**Fix.**
1. Rule: each learning component shows at most one `.btn--primary` at a time (the next learning step:
   Check answer, then Show answer, then I knew it / Not yet). All other buttons are `.btn--quiet`, and
   secondary ones (Shuffle, Start again) sit in a quieter second row on phones.
2. Checker warning for more than two callouts in a row, or more than three in one `h2` section.
3. Give "What this means for you" a non-interactive treatment: marigold suits it, since it is about the
   learner's path.
4. Bring the bottom bar back after about 48 px of upward scroll, or at the end of the page.

#### T-16 · MINOR · Canonical copy: two labels a beginner may misread

**Location.** Appendix A (lines 3233, 3235 and 3248); §4.4 `pager` (line 1458).

**Problem.** On an unpressed toggle, "Chapter complete" reads as a statement ("this chapter is
complete") rather than an action. "Present" and "Present slides" are presenter language; this learner
is reviewing alone, often on a phone.

**Fix.**
- Label the toggle "Mark this chapter as complete" (stable accessible name, `aria-pressed`, a tick that
  fills when pressed) and add a short status line beside it ("Completed 16 Nov 2026").
- Rename "Present slides" to "Recap in {n} slides", "Present" to "Full screen" and "Exit presentation"
  to "Exit full screen".
- Add the new copy from T-1, T-3, T-6, T-12 and T-13 to Appendix A in the same approval round (§13
  item 2).

#### T-17 · MINOR · Figures: labels on phones are small and ignore the reader's text size

**Location.** §7.4 (lines 2409–2414: "about 13 px" on a 360 px phone); §3.11 Text size (line 891);
§4.3 figure zoom, opt-in per figure (line 1140).

**Problem.** Diagram labels render at about 13 px on a phone, below the site's smallest text size
(14 px, `--fs--1`, §3.5). Because they are in `viewBox` units, they do not grow when the reader chooses Large or
Larger text: on a phone the figure's width is capped by the screen. Zoom is opt-in per figure.

**Why it matters for the learner.** Dual coding (teacher.md principle 4) fails if the labels on the
picture are hard to read on the main device.

**Fix.**
1. Raise the minimum label size for `diagram--m` and `diagram--compact` to 18 units (about 14.8 px in a
   328 px column).
2. Offer "Enlarge figure" automatically on every informative figure below 30em, and whenever Text size
   is Large or Larger.
3. Add "Larger text at 360 px" to the manual QA matrix (§9.5).

#### T-18 · MINOR · Orientation for a newcomer: say once how the guide works

**Location.** §1.1, `reference/about.html` (line 146); §4.1; §6.2; the footer privacy line (line 425).

**Problem.** The affordance language is consistent but never introduced:
- a dotted underline opens a definition;
- "[3]" opens a source;
- teal means "try me" and marigold means "your progress";
- "Chapter complete" is pressed by hand;
- progress lives in this browser only, so it does not follow a learner who reads on both a phone and a
  laptop, as the charter expects.

All of this is on an "About and help" page that a beginner is unlikely to open first.

**Fix.** Add a framework-owned, dismissible note, "How this guide works", shown on the home page and on
the first chapter visited until it is dismissed (store the dismissal in `prefs`). It needs four or five
lines of canonical copy covering the affordances, plus: "Reading on another device? Move your progress
in Settings → Your progress." Without JavaScript, the footer link to the about page remains.

#### T-19 · MINOR · Connect each chapter to the learner's map: prerequisites and their own questions

**Location.** §4.2 chapter head, "Read first:" (lines 980 and 992–995); §6.1 registry (lines
2116–2136); `reference/questions.html` (§2.3).

**Problem.** "Read first:" does not say whether the learner has read that chapter. The learner's
fourteen questions are answered on a separate page, but a chapter never says which of *their* questions
it answers.

**Fix.**
1. The `chapter-head` component, which already reads progress, marks each prerequisite "✓ Read" or "Not
   read yet".
2. Add `answers: [5, 6]` (question numbers from `PROJECT.md` §3) to the front matter and the registry,
   and show "Answers your questions: Which ones need a licence in India? …" in the chapter head. Use the
   clean wording, checked by `text/learner-questions`, and link to the questions page.

The learner then sees their own questions being answered, chapter by chapter.

---

## 6. Requests to other owners

**Teacher lead (`lesson-spec-format.md`, Appendix A approval).** Please consider the following
additions. All are backwards-compatible except the two marked as a rule change.

- **Rule change:** `Look for:` and `duration` become required on link cards (T-2).
- **Rule change:** `Prompt:` becomes a required line in interactives (T-3).
- New optional lines and attributes:
  - `Notice:` and `Predict:` in interactives (T-3, T-11);
  - `Review:` per quiz question (T-9);
  - `lang` and `checked` on link cards (T-7);
  - `{explained="…"}` in glossary lines (T-8);
  - `answers:` in the front matter (T-19).
- New blocks:
  - `:::example` (T-6);
  - `:::analogy` (T-11);
  - a `Why it seems true:` row in `:::myth` (T-11);
  - callout types for "If you're unsure" and "On your journey" (T-11).
- Conventions:
  - mark a term's first use per `h2` section (T-8);
  - one canonical end-of-chapter order (T-10).
- Appendix A wording changes: T-16.

**Architect.** Of the items above, the ones that change contracts, storage shapes or the directive set
(T-1, T-3, T-4, T-6, T-9 item 2, T-11) are much cheaper before the v1.0 freeze than after it. Please
decide them in this round.

---

## 7. Verdict

**REVISE.** There are no critical issues. Six major issues (T-1 to T-6) concern the three devices that
carry the charter (retrieval practice, link-or-build and explorable explanations), the learner's sense
of place on the devices they use most, and a missing home for worked examples. Each has a small,
concrete fix. The minor issues can be fixed in this round or recorded as change requests, except T-9
item 2 (the flashcard storage shape), which should be settled before the freeze.
