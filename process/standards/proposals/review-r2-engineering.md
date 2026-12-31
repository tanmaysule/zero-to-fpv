# Engineering review, round 2 — `site-architecture.md` v1.1

| | |
|---|---|
| **Lens** | Architecture feasibility and robustness: `file://` pitfalls, load order and initialisation races, component contracts that parallel builders could read differently, directive coverage, work-package overlaps and gaps, testability, accessibility, performance |
| **Reviewed** | `process/standards/site-architecture.md`, version 1.1 of 15 November 2026 (4,358 lines), against `PROJECT.md`, `hosting-and-devices.md`, `engineer.md`, `engineering-reviewer.md`, `lesson-spec-format.md`, both round-1 reviews and the seven work packages |
| **Date** | 15 November 2026 |
| **Verdict** | **REVISE** — no critical issues, 3 major, 24 minor |

## Overall assessment

Version 1.1 is a large step forward. Every round-1 item has a resolution, most adopted as proposed. What I
re-ran holds up — `boot.js`, the 404 rule and every contrast figure — and the forced-colours token block,
the load-time rule and the store now read correctly. The laws, the three kinds of region, the scaffold, the
store's `update`, the print interface and the scenario runner are sound, and the document now says what was
verified and how. The direction does not need to change, and the typo policy (Law 7, the scaffold report,
§10 step 4, `text/learner-questions`) is clear.

Three contract gaps stop a PASS. I measured or reproduced each one:

1. **Forced colours protect the tokens but not the controls.** In emulated forced colours the custom range
   slider — the main control of every interactive — disappears, pressed and unpressed chips look identical,
   and the icon rule that §3.9 specifies paints icons in the author's colour instead of the forced one.
2. **Law 2 is enforced only while `init` runs.** A handler error leaves a component enhanced with its
   authored content hidden, and the undo after a failed `init` deletes authored header text, keeps replaced
   tags and leaves listeners running.
3. **Sticky positioning has no shared offset.** The binding phone view and `.duo` stick at the top of the
   viewport, under the sticky header, in exactly the layouts where the header is sticky, and no probe runs
   there.

Most minor issues are contract precision that parallel builders would otherwise settle differently. Five
are measured defects: the layout-shift probe sees nothing on `file://`, Escape in full-screen slides closes
two layers at once, media queries ignore the Text size setting, an `Intl`-based month name changes with the
ICU version, and `test.js`'s filter matches the whole path.

## What I ran

All browser probes ran in my own throw-away headless Chrome profile (Node built-ins and CDP only), never in
the shared browser. Scripts and probe pages are in the session scratchpad.

| Check | Result |
|---|---|
| `node --check` on `tools/smoke.js`, `tools/render.js`, `tools/research-digest.js`, `tools/reddit.js` | All pass. `tools/check-site.js` and `tools/test.js` do not exist yet (phase 0), so there is no site checker or test suite to run. |
| Every contrast ratio claimed in §3.2, §3.3 and §7.2, recomputed with the WCAG 2.x formula | **182 claims, all reproduce.** Not claimed but checked: every strong diagram role on every callout tint and on `--c-surface-2` (lowest 3.57:1, `journey` in light, above 3:1); visited links and focus rings on the two new tints. One new finding: the selected-chip fill `--c-accent-soft` is only 1.03–1.37:1 against the page, plates and wells (MAJOR 1). |
| `boot.js`, extracted from §2.6 | 2,036 bytes, no ES2015 syntax. Run in Node with stub objects: a first visit sets `js` and `data-intro`; a returning reader in mid-chapter gets `data-theme` and `data-resume` and no note; blocked storage sets neither hint. |
| `tools/test.js`, copied verbatim from §8.3, in a scratch tree with four tests and one fixture | Fixtures are skipped correctly, but the filter matches the absolute path (MINOR 8). |
| The 404 rule of §2.3 on 13 sample paths | All as intended, except a mistyped nested path on a user site, which no rule can resolve. |
| `Intl` in Node 25.9 (ICU 78.3, CLDR 48) | `en-IN` and `en-GB` abbreviate September as "Sept", not "Sep" (MINOR 7). Indian grouping is as documented. |
| Headless Chrome 157: Reading-settings text size and breakpoints | With `html { font-size: 125% }` at 1,100 px, `(min-width: 64em)` matched (64em is still 1,024 px), while a 700 px container did **not** match `@container (min-width: 36rem)` (36rem became 720 px) (MINOR 6, MAJOR 3). |
| Headless Chrome 157: Escape with a manual popover open inside a modal dialog | No handling: both closed. `preventDefault()` on the Escape `keydown`: only the popover closed. `preventDefault()` on the dialog's `cancel`: both closed, unless the page had received a click first (MINOR 3). |
| Headless Chrome 157: emulated `forced-colors: active`, the §3.10 controls | Pressed and unpressed chips both computed `rgb(0, 0, 0)`; the range slider vanished (`background-image: none`, thumb black on black); a borderless teal button became bare text; with the §3.9 rule an icon in a link computed `rgb(10, 92, 124)` while the link computed `rgb(255, 255, 0)`. The fixes proposed in MAJOR 1 were verified in the same run. A colour probe with `color: var(--svg-air)` (`LinkText`) resolved to the system colour, so §5.6's `stage.color()` design is sound. |
| Headless Chrome 157: layout shift, 360 × 640 | A test page modelled on the chapter head, whose deferred script prepends "Chapter 6 of 32" at `DOMContentLoaded`: **CLS 0 on `file://`, 0.178 from a local HTTP server** (with no added delay, and again with a 600 ms script delay) (MINOR 1). |

## Round-1 resolutions

I re-checked the resolutions of M1, M2, M3, M5, m1, m6, m7, m8, m11, m13, m15 and m24 against the text and,
where possible, by running them; they hold. Two need follow-up: m4 (layout shift) is undone by the probe's
setup (MINOR 1), and the forced-colours icon rule adopted for m25 does not work (MAJOR 1). M5's popover fixes
leave four details open (MINOR 14) and an Escape-order defect (MINOR 3).

---

## MAJOR issues

### MAJOR 1 — Forced colours: the tokens are mapped, the controls are not, and the icon rule paints the author's colour

- **Where:** `site-architecture.md:857–859` (§3.4: "The other `--c-*` tokens need no mapping"),
  `:1017–1019` (§3.9 icon rule), `:1035–1040` (§3.10: chips with `aria-pressed`, the custom range track and
  thumb), `:743` (`--c-accent-soft`, "Selected chips"), `:1931` (the completion toggle, "a tick that fills
  when pressed"), `:3534` (the `--forced-colors` probe reads tokens only), `:3896–3903` (WP1's definition of
  done).
- **Problem:** Forcing colours replaces author backgrounds and drops gradients. That is fine for text and
  borders, but it erases every control or state drawn with a fill. Measured in Chrome 157 with emulated
  forced colours (dark scheme), using the shapes §3.10 describes:
  - a pressed chip and an unpressed chip both compute `background-color: rgb(0, 0, 0)` and look identical,
    so preset chips, filters and toggles lose their state. Even without forced colours, the selected fill is
    only 1.03–1.37:1 against the page, plates and wells, below the 3:1 that WCAG 1.4.11 asks of a state
    indicator, unless something else changes too;
  - the custom range slider disappears completely: the filled track computes to `background-image: none`
    and the thumb is painted black on black. Every interactive's main control is invisible; only its focus
    ring and value text remain;
  - a teal button with `border: 0` becomes bare text with no edge, and a marigold progress fill vanishes;
  - the §3.9 rule `forced-color-adjust: none; background-color: currentColor` paints icons in the author's
    colour: inside a link that computes to `rgb(255, 255, 0)`, the icon's `color` and background compute to
    `rgb(10, 92, 124)`, the light-theme link colour, which is 2.83:1 on the black canvas. An element with
    `forced-color-adjust: none` inherits its parent's unforced colour, so the rule's promise ("icons inside
    links, buttons and selected chips match their text") does not hold.

  Nothing catches this: `tokens.test.js` and the `--forced-colors` probe read custom properties only.
- **Fix** (each part verified in the same run):
  - `base.css` (WP1) gets one forced-colours block for the base controls:
    - icons: `.icon { forced-color-adjust: none; background-color: CanvasText; }` plus context rules —
      `a .icon { background-color: LinkText; }`, `.btn .icon, .icon-btn .icon, .chip .icon
      { background-color: ButtonText; }`, `[aria-pressed="true"] .icon { background-color: HighlightText; }`
      (measured: yellow inside a link, white inside a button);
    - every `.btn`, `.icon-btn` and `.chip` has a border, `1px solid transparent` where none should show,
      so forced colours draws the edge (measured);
    - pressed, selected and current states use `forced-color-adjust: none; background: Highlight;
      color: HighlightText; border-color: Highlight` (measured: the pressed chip stands out). Outside forced
      colours, give pressed chips a second cue, such as a check icon or an accent border of at least 3:1;
    - range inputs return to `appearance: auto`, thumb included, under forced colours, or style thumb and
      track with `ButtonText` and `Highlight` in both engines' pseudo-elements (measured: the native slider
      is visible);
    - progress fills (the completion tick, the progress-summary bar) use `forced-color-adjust: none` with a
      `Highlight` fill and a `CanvasText` outline.
  - Replace the §3.9 code and its comment, and correct the §3.4 sentence.
  - Extend WP1's forced-colours scenario and add one to WP5's gallery: a pressed and an unpressed chip have
    different computed backgrounds; a range input's computed `appearance` is not `none`; an icon's computed
    background equals its parent's computed colour; every `.btn` has a non-zero border width. The smoke
    `--forced-colors` probe can run the last two on every page.

### MAJOR 2 — Law 2 holds only while `init` runs

- **Where:** `:44–45` (Law 2), `:1122–1130` (§4.0 rule 5), `:2024–2029` and `:2047–2067` (§5.2; `made.stop()`
  in `finally`), `:2184`, `:2187`, `:2190` (`track`, `on`, `replaceTag`), `:2236–2241` (`watch` adds its
  listener with `window.addEventListener` directly), `:2736–2738` (§5.8), `:1581–1583` and `:3733` (sort
  buttons that hold the header text), `:2519–2520` (§5.6, step 6).
- **Problem:**
  - **Handler errors are logged, not contained.** §5.8 catches them, but the component stays enhanced with
    its authored markup still marked `data-fallback`. If the quiz's "Check answer" handler throws (a bad
    stored shape in `recordQuiz`, a cloning bug), the reader keeps a quiz whose options, explanations and
    answer are hidden on screen: information is lost, against Law 2. The same holds for the wizard,
    flashcards and slides. For widgets, §5.6 contains errors in `draw` and `tick`, but not in `compute`,
    `messages` or `describe` during an update, which would leave stale numbers with the fallback hidden.
  - **Nothing is left to undo after `init`:** the tracker stops when `init` returns.
  - **The undo after a failed `init` is incomplete:**
    - it removes `data-enhanced` nodes, but the table contract puts authored header text *inside* an
      enhanced sort button (§9.4 calls them "the sort buttons that hold header text"). Undoing a table
      `init` that failed after wrapping deletes the column headers' text;
    - `replaceTag` is not recorded, so a `terms` or `cites` init that throws midway leaves a mix of links and
      buttons, and the buttons are dead if the delegated listener was to be attached last;
    - listeners, `FPV.store.watch` subscriptions, observers and timers added before the throw stay active.
      A search component that registered Ctrl+K and then failed would keep intercepting the shortcut.
- **Fix:**
  1. Keep each component instance's record for the instance's lifetime. Besides `ui`, `reveal` and
     `fallback`, record `replaceTag` (undo swaps back), node moves through a new
     `FPV.dom.move(node, parent, before)` (undo moves back), and the listeners, watches, observers and
     timers created through `FPV.dom.on`, `el(…, { on })`, `FPV.on`, `FPV.store.watch` and the stage helpers
     (undo removes them).
  2. Run every handler installed through those helpers inside a guard. On an error: log it, run the
     instance's undo, set `data-state="error"` and add the name to `data-failed`. For widgets, an error in
     `compute`, `messages` or `describe` during an update fails the interactive and restores the fallback;
     `draw` and `tick` errors keep today's behaviour, since the numbers stay right.
  3. Add the rule: an enhanced node never holds an authored node unless it was moved there with
     `FPV.dom.move`. Components that delegate (`terms`, `cites`) attach their listener before replacing tags.
  4. Give WP2's throwing demo component two siblings — one that throws in a click handler after a successful
     `init`, one that throws after a `replaceTag` and a `move` — with scenarios asserting that the authored
     markup is visible and complete afterwards. WP3 adds a table fixture whose `init` fails after wrapping:
     the header text must survive.

### MAJOR 3 — Sticky positioning has no shared offset

- **Where:** `:1521–1531` (§4.3: `.interactive__view` is sticky "at the top of the viewport"), `:944–947`
  (`.duo` makes the whole interactive sticky), `:956–958` (scroll padding), `:669` and `:927` (the header is
  sticky from 48em when the viewport is at least 36em tall), `:916` (`--z-header: 20`), `:1059` (Text size),
  `:3520–3528` (the phone probes run only below 600 px), `:4351` (`overflow: clip` as a harmless
  enhancement).
- **Problem:**
  - **The sticky view sits under the header.** The binding phone rule switches on by *container* width
    (below 40rem), not by device. Where the header is sticky, a view stuck at `top: 0` lies under it
    (z-index 20), which hides the top 3.5rem of the stage. That happens in every `.duo` from 64em, whose
    columns are at most about 27rem wide, and — because container queries follow the root font size while media
    queries do not (measured, see MINOR 6) — for almost every interactive on tablets and laptops when Text
    size is Large or Larger (40rem is 800 px at 125%).
  - **`.duo` sticks whole widgets taller than the screen.** A widget with a stage, readouts and four or five
    controls is often taller than a laptop viewport. While it is stuck, its lower controls stay below the
    fold until the text column ends, and keyboard focus can land on a control that stays out of view
    (WCAG 2.4.11).
  - **Nobody owns the offset.** WP1 (`.duo`, scroll padding), WP2 (header, sidebar, TOC rail) and WP5 (the
    view) each own sticky elements, so each will choose its own `top`. Nothing tests it: the phone probes
    run below 600 px, where the header is not sticky.
  - **Ancestors can switch sticky off.** Every sticky element also needs ancestors without `overflow`. A
    common way to stop sideways scrolling, `overflow-x: hidden` on `body` or `.page`, disables all of them
    silently, and so does `overflow: clip` written after a `hidden` fallback, on Safari 15.
- **Fix:**
  - WP1 defines `--sticky-top` in `layout.css`: `0` by default, and `var(--header-h)` under
    `(min-width: 48em) and (min-height: 36em)`, the sticky-header query. Every sticky element uses
    `top: var(--sticky-top)` plus its own gap, and `scroll-padding-top` becomes
    `calc(var(--sticky-top) + var(--sp-4))` on every width.
  - `.duo` sticks the whole interactive only when it fits: the stage helper, which already measures the
    view, sets `data-fits` when the panel is shorter than the viewport minus `--sticky-top`; otherwise only
    `.interactive__view` sticks.
  - `ban/css` rejects `overflow` values other than `visible` (or a lone `clip`) on `html`, `body`, `.page`,
    `.page__main` and `.main`.
  - WP5's scenarios place a widget in a `.duo` and run at 1,280 × 800 and at 768 × 1,024 with Text size
    Larger: the stuck view never intersects the header, and every focused control is fully visible.

---

## MINOR issues

1. **The layout-shift probe cannot see shifts on `file://`.**
   - *Where:* `:3530–3531`, `:3716–3722`, `:1245–1246`, `:449` and `:526–530`, `:994–995`, `:1535–1537`.
   - *Problem:* Measured (see "What I ran"): the same inline insertion scored CLS 0 on `file://`, where the
     deferred scripts ran before the first paint, and 0.178 over HTTP — the shift readers of the published
     site will see. The probe therefore passes pages that fail the 0.05 budget. Two more additions shift after
     paint on the published site: "Chapter 6 of 32", which can wrap the meta row on a phone, and the intro's
     "Got it", which is authored `hidden` and revealed after the note is painted, so §2.2's "never shifts the
     page after it is painted" does not quite hold. Finally, `scroll-behavior: smooth` on `:root` animates
     programmatic scrolls, so the compensation for late mounts and `details.js`'s re-scroll would glide.
   - *Fix:* Run the CLS probe in `verify.js --smoke` against `serve.js` over HTTP (optionally with
     `Network.emulateNetworkConditions`) and make a score above 0.05 an error. Reserve the chapter number (a
     one-line slot under `.js`, or let the scaffold write it and `page/chapter-head` keep it in step with
     the registry) and the "Got it" row (reserve `--target` at the end of `[data-intro] .intro`). Compensation
     and re-scroll calls pass `behavior: 'instant'`.

2. **The hook probe and the intro note conflict on a first visit.**
   - *Where:* `:1242–1243`, `:1290–1291`, `:441–450`, `:526–530`, `:3526`.
   - *Problem:* The note sits above the chapter head and is shown from first paint until dismissed. At
     360 × 640, the header (56 px), the note (a title, four list items and "Got it": roughly 350 px at
     14 px text in a 328 px column) and a chapter head with a two-line title, the answers disclosure and a
     reserved actions row add up to about 700 px, so on such chapters the hook starts below the first
     screen. `smoke.js` starts every run with a fresh profile — a first visit — and §8.7 does not say which
     storage state the probes use, so the probe either fails on many chapters, where engineers cannot fix
     it (the note is frozen), or hides the problem.
   - *Fix:* Decide and record one of two options: (a) the hook probe runs as a returning reader
     (`intro: 'done'`), and a second probe caps the note's height on phones; or (b) on phones the note
     becomes a one-line disclosure ("New here? How this guide works") or moves below the objectives. State
     the storage state of every built-in probe.

3. **Escape in full-screen slides closes two layers.**
   - *Where:* `:2311–2312`, `:1844–1847`, `:1178` (slide bullets are a markup context, so they hold term and
     citation buttons).
   - *Problem:* Measured: with a manual popover open inside a modal dialog, one Escape closed both. Calling
     `preventDefault()` on the Escape `keydown` kept the dialog open; calling it on the dialog's `cancel`
     event was ignored unless the page had already received a click, because Chrome honours a cancelable
     `cancel` only after user activation and Escape does not count as one. A reader who opens a definition
     from a full-screen slide and presses Escape loses full screen as well.
   - *Fix:* The popover's Escape handler calls `preventDefault()` and `stopPropagation()` on the `keydown`
     (never relying on `cancel`). State the rule: Escape closes only the innermost layer (popover, then
     sheet, then dialog). WP4 scenario: Escape once closes the popover and returns focus to the term; Escape
     again leaves full screen.

4. **`::backdrop` cannot read the tokens on most floor browsers.**
   - *Where:* `:2330–2333`, `:726`, `:3289`.
   - *Problem:* Before Chrome 122, Firefox 120 and Safari 17.4, `::backdrop` inherited from nothing, so
     `dialog::backdrop { background: var(--c-scrim) }` computes to transparent on Chrome 102–121, Firefox
     112–119 and Safari 15.5–17.3. The colour-literal rule leaves WP2 no other option, so search, settings,
     the drawer, the sheets, zoom and full-screen slides lose their scrim on many iPhones.
   - *Fix:* `tokens.css` declares the backdrop tokens on `::backdrop` as well as on `:root`, in the light,
     both dark and the forced blocks (`:root, ::backdrop { … }`), and `tokens.test.js` asserts it.

5. **`css/baseline` misses selectors that drop whole rules.**
   - *Where:* `:118–123`, `:4349–4350`, `:2316–2323`.
   - *Problem:* An unknown pseudo-class invalidates the entire rule. The popover has two paths, so a rule
     such as `.popover:popover-open, .popover[data-open] { … }` is likely, and it is dropped in Chrome
     102–113, Safari 15.5–16 and Firefox 112–124 — exactly the browsers that take the fallback path.
     `:modal` has the same problem in Chrome 102–104 and Safari 15.5. In scripts, `matches(':popover-open')`
     or `matches(':modal')` throws a `SyntaxError` there.
   - *Fix:* Add `:popover-open`, `:modal`, `:open`, `::details-content`, `:user-valid`, `:user-invalid` and
     `:state()` to the CSS denylist, with the reason. Style both popover paths through an attribute the
     component sets. Add those selector strings to `js/baseline` unless feature-tested, and have `layer()`
     keep its own stack of open dialogs rather than query `:modal`.

6. **Media queries ignore Text size, and the automated widths miss it.**
   - *Where:* `:920`, `:1059`, `:3246`, `:3675–3676`, `:3768`.
   - *Problem:* Measured: at 125% root size, `(min-width: 64em)` still meant 1,024 px, while
     `@container (min-width: 36rem)` meant 720 px. §3.7's "breakpoints … respond to the reader's font size"
     is true for the browser's own setting, not for Reading settings: at Large or Larger the shell switches
     at the same pixel widths while everything sized in `rem` grows by 12.5–25% (the header's labelled
     buttons, the 17rem sidebar). Text size is tested only at 360 px, and 320 px — the hosting standard's
     floor — is not among the automated widths.
   - *Fix:* Correct the sentence. Add 320 px, and Text size Large and Larger at 768, 1,024 and 1,280 px
     (set through the preferences), to `verify.js --smoke`, with a probe that the header and the bottom bar
     do not overflow.

7. **Dates are not pinned.**
   - *Where:* `:2290`, `:1160`, `:4311`, `:2304–2305`, `:1820–1822`, `:3048`.
   - *Problem:* Measured: Node 25.9 abbreviates September as "Sept" for `en-IN`, so an `Intl`-based
     `fmt.month` writes "as of Sept 2026", unlike Appendix A's three-letter "Mon YYYY", and its output can
     change with the ICU version of the CI's Node or differ in the browser (the "Completed …" line).
     Parsing `YYYY-MM-DD` with `Date` gives UTC midnight, a day early west of UTC. Three packages read the
     clock (progress, as-of staleness, flashcards) with no shared helper, so one may take the UTC date from
     `toISOString()` — the previous day in India until 05:30 — and another the local date.
   - *Fix:* `fmt.month` and `fmt.date` use a fixed month table and parse the string. Add
     `fmt.today(now = new Date())` (the local calendar date) and `fmt.monthsBetween(a, b)`, used by
     `progress.js`, `asof.js` and `flashcards.js`. Test September and a time just after midnight IST.

8. **`test.js`'s filter matches the absolute path.**
   - *Where:* `:3337–3342`, `:3354–3355`.
   - *Problem:* Measured: `node tools/test.js tools` ran all four test files instead of the one under
     `tools/tests/tools/`, and a filter equal to a folder name in the checkout path ran everything. On
     Windows, a filter containing `/` never matches.
   - *Fix:* Filter on `path.relative(DIR, f).split(path.sep).join('/')` and update the listing that WP7
     ships verbatim.

9. **Nested directives and the Markdown subset have no renderer contract.**
   - *Where:* `:3459–3469`, `:3622–3626`, `:4257`; `lesson-spec-format.md:40`; `:735`.
   - *Problem:* (a) `spec.js` parses one level of nesting, but a renderer receives `d.body` as raw text, and
     `ctx.blocks(text)` renders "Markdown prose". Nothing says who renders a nested directive (a figure or
     table inside a callout, a callout inside a Go-deeper box) or which pairs are allowed, so WP3's container
     renderers and WP7's driver can each assume the other does it. (b) The accepted Markdown is not defined.
     Blockquotes (a quoted rule is likely in the India-law chapters), inline code and code blocks (settings
     in a build chapter), images, horizontal rules and `###` subsections have no markup contract, owner or
     entry in §4.5, although the tokens already style "code".
   - *Fix:* Pass renderers `d.children` (parsed blocks) and make `ctx.blocks(children)` dispatch every block,
     directives included, through the driver with `level + 1`. Add a table of allowed nestings, and one
     nested case per container directive to the golden spec. List the accepted Markdown with contracts
     (`blockquote` with a trailing citation, `code`, `pre > code`, `h3` and `h4`); everything else becomes a
     spec problem in the scaffold report. WP3 owns the CSS, WP7 the renderer.

10. **The inline-contexts table is not exhaustive.**
    - *Where:* `:1176–1179`, `:3465–3466`, `:1801–1807`.
    - *Problem:* Renderers pass a context name to `ctx.inline`, but several places have no row: flashcard
      fronts and backs, steps titles, timeline labels, objectives, the link card's kicker and meta line, the
      worked example's Given and Answer rows, myth and analogy rows, and Sources entries. WP4 (flashcards)
      and WP3 (the rest) will each choose.
    - *Fix:* One row per context name used by any renderer (a flashcard front is text-only, its back is
      markup). `inline.js` exports the list and throws on an unknown name.

11. **Language of parts has no convention.**
    - *Where:* `:3666` (§9.1: "`lang="hi"` on Hindi words", verified by "Checker"), `:1427–1428`.
    - *Problem:* Neither the spec format nor §4.1 can mark a Hindi word or a Devanagari place name, and no
      rule checks it, so screen readers read them with an English voice (WCAG 3.1.2).
    - *Fix:* An inline convention (for example `[text]{lang=hi}` → `<span lang="hi">`); the scaffold wraps
      Devanagari runs automatically; a `text/lang` rule rejects Devanagari outside an element with a matching
      `lang`; a link card with `lang` sets `lang` on its title and `hreflang` on its link. Propose the
      convention to the teacher lead (§13).

12. **The resume point can be erased by opening the chapter, and Back shows stale state.**
    - *Where:* `:2836–2837`, `:1248–1253`, `:590–593`, `:2254–2258`.
    - *Problem:* Nothing stops the scroll spy from recording the section in view as soon as it starts, so
      opening a chapter at the top overwrites the saved section before the reader presses "Continue where
      you left off"; leaving or reloading then loses it. Separately, pages restored from the back-forward
      cache (Android Chrome and iOS Safari on the published site) do not re-run `boot.js` and do not receive
      the `storage` events they missed, so after changing the theme or completing a chapter elsewhere, Back
      shows the old theme and ticks.
    - *Fix:* Save the section only after a user-initiated scroll. Add a `pageshow` handler in `fpv.js` that,
      when `persisted`, re-applies the preferences to `<html>` and fires `prefs`, `theme` and `progress`.

13. **Export, import and reset cover only the progress key.**
    - *Where:* `:2848–2852`, `:1062`, `:3043–3050`.
    - *Problem:* Checklists and flashcards keep their own keys, and `FPV.progress.export()` owns only
      `progress`, so a learner who moves to a new phone loses checklist ticks and the spaced-review schedule,
      which §6.8 shaped for a later Review page.
    - *Fix:* Export every `fpv:v1:` key except `debug` as `{ v: 1, keys: { … } }`, validate each key on import
      with its §6.8 validator, and let Reset choose between progress and everything.

14. **UI-primitive details that two builders would fill differently.**
    - *Where:* `:2309–2345`.
    - *Problem and fix:*
      - (a) *Scrolling.* The popover is placed from the trigger's position once; a top-layer popover is
        fixed to the viewport, so it detaches when the page or a table scrolls. Reposition it on `scroll`
        (capture) and `resize` in one animation frame, and close it when the trigger leaves the viewport.
      - (b) *Reading order.* Without the Popover API (VoiceOver on iOS 15 and 16 among others), the popover
        is appended at the end of `layer()`, far from its trigger in swipe order; managing Tab does not help
        screen-reader navigation. When it opens by click, tap or Enter, move focus to its title
        (`tabindex="-1"`) and back on close; hover previews do not move focus.
      - (c) *Toasts.* A `role="status"` element inserted with its text already set is often not announced.
        Make the toast slot the live region, or announce the text through `announce()`.
      - (d) *Initial focus.* Add `FPV.ui.dialog({ initialFocus })`: the search field, the first setting, the
        current chapter in the drawer, the content in zoom and full-screen slides.

15. **`FPV.load` gives up for good after ten seconds.**
    - *Where:* `:2261–2263`, `:3705`, `:2977–2978`.
    - *Problem:* The search index may reach 800 KB, which can take longer than ten seconds on a slow mobile
      connection. Because the script is inserted once and the rejected promise is kept, search then fails
      for the rest of the visit, even after the file arrives.
    - *Fix:* On timeout, keep listening and say "Still loading…"; cache the promise only on success; remove
      a failed script element so that a retry inserts it again.

16. **Learner-facing strings outside pages are never spell-checked, and Appendix A has no runtime source.**
    - *Where:* `:3302`, `:4285–4286`, `:1133–1134`, `:2378–2398`.
    - *Problem:* `text/spelling` covers pages and the generated glossary only. Labels, messages and
      `describe` sentences in `*.model.js` files, `actions` labels in views and the framework copy written
      into WP2–WP6's scripts are learner-facing but unchecked, so a typo there ships. Appendix A says
      components "use exactly these strings", but site code cannot load `canon.js`, so each package retypes
      them and nothing compares the two.
    - *Fix:* Put Appendix A in a site data file (for example `site/assets/data/copy.js`, `FPV.data.copy`,
      loaded in the frozen head) generated from `canon.js` or the reverse, and have components read it at
      run time. Extend `text/spelling` and `text/spec-syntax` to string literals in models and views and to
      the copy file, and add a rule rejecting learner-facing string literals in framework scripts.

17. **`data-inputs` has no grammar, and normalisation can hide a wrong annotation.**
    - *Where:* `:1543–1547`, `:2711–2713`.
    - *Problem:* The format of `cells=4 capacity=1500 current=25` is not defined: whether `4` is a number or
      a string, how options and toggles are written, what happens to spaces. `normalize` silently clamps,
      snaps or replaces an unknown option with the default, so an annotation that the model would change
      can pass by coincidence or test a row other than the one shown.
    - *Fix:* Define it: space-separated `name=value`; values parsed by the input's type (a number for range
      and number, matched against `String(option.value)` for select and radio, `true` or `false` for toggles);
      an unknown name, an unparseable value, or a value that `normalize` would change fails the test.

18. **Sources lines with a dash in the title.**
    - *Where:* `lesson-spec-format.md:124`; `:3624–3625`.
    - *Problem:* The line is "Title — Publisher — URL — date — via dossier … [S4]", and titles often contain
      " — " themselves. The split is not specified, and the bibliography sorts and merges on the title.
    - *Fix:* Parse from the right: `[S…]`, `via dossier <id>`, the date and the URL are fixed fields; the
      publisher is the segment before the URL; the title is everything before that. Add fixtures with dashes
      in titles.

19. **The Up-next card's whole-card hit area covers buttons in its description.**
    - *Where:* `:1881`, `:1178`, `:4217`.
    - *Problem:* §4.3 makes the whole `next` card the link's hit area, while the inline-contexts table makes
      `next` descriptions a markup context, so term and citation buttons sit under the link's overlay and
      cannot be pressed. §12 (T-7) dropped the same pattern from link cards for exactly this reason.
    - *Fix:* Drop the whole-card hit area (the title link is at least 44 px tall), or make `next`
      descriptions text-only.

20. **Cross-component calls have no fallback when the instance is missing.**
    - *Where:* `:1143–1145`, `:1928`, `:1932`, `:671`.
    - *Problem:* Rule 10 resolves other components at event time, but only "Recap in {n} slides" says what
      happens when `FPV.instance()` returns `null`. If `toc` failed, the header's "On this page" button and
      the bottom bar's position button become dead buttons, which §2.2 promises never to show.
    - *Fix:* Amend rule 10: a caller that gets `null` falls back (a list built from the page's `h2`s by a
      shared pure helper) or hides itself again. Add a scenario with a throwing `toc`.

21. **The golden test's rule scope and the chapter head's owner.**
    - *Where:* `:3258–3260`, `:3497–3500`, `:1257–1261`, `:3275`.
    - *Problem:* The golden test runs "every structural, platform and component rule", and developer pages
      skip the content rules, so `text/spec-syntax`, `text/placeholder`, `page/chapter-head` and
      `reading/order` never check the scaffold's own output: a renderer that leaves `[^3]` behind passes. The
      chapter head is rendered by WP7, styled and enhanced by WP2 and checked by WP7, and no package is named
      for its golden block.
    - *Fix:* Check the in-memory golden scaffold as a chapter page against a fixture registry entry, with
      every rule except the file-existence parts of `registry/*`. Name WP7 as the owner of the chapter head's
      golden block, with WP2 reviewing.

22. **Scenario robustness, and printing a checklist on a phone.**
    - *Where:* `:3558–3565`, `:1691–1693`, `:3757–3770`.
    - *Problem:* Clicks and taps go to the element's centre, which the sticky header or the bottom bar may
      cover, so scenarios will be flaky. A `tap` needs touch emulation for Pointer Events to report
      `pointerType: 'touch'`. "Print this checklist" is the feature for readers with no signal, who will use
      it on phones (Save as PDF), but it is only tested in desktop headless Chrome; on phones `print()` may
      not block, and if `afterprint` fires before the print snapshot, the whole page prints.
    - *Fix:* Before a click or tap, scroll the target into view (centred, instantly) and hit-test with
      `elementFromPoint`; if another element covers it, fail and name that element. Enable touch emulation
      for `tap`. Add "Print this checklist, then Save as PDF" on Android Chrome and iOS Safari to §9.5.

23. **One unfinished chapter blocks every deployment.**
    - *Where:* `:3444–3448`, `:2803–2807`; `.github/workflows/pages.yml`.
    - *Problem:* Placeholders and failing `TODO` tests in any chapter fail `check-site.js` and `test.js`,
      which the Pages workflow runs before every deployment. Chapters are built in parallel and the registry
      is designed for publishing in stages ("Coming soon"), so one page in progress stops every update of
      the published guide.
    - *Fix:* Decide and write it down: either the learner publishes only from a fully green tree, or a
      `planned` chapter's `text/placeholder` findings and skeleton tests are warnings in CI and errors under
      `--strict` (as links to planned pages already are), with `test.js` reading the registry to skip them.

24. **Small items.**
    - `--fill` (`:1037–1038`, `:2531–2532`) has no defined format or element: specify a percentage with its
      unit on the `<input>` (`--fill: 42.5%`), updated on input, `set`, `reset` and presets, so WP1's track
      and WP5's helper agree.
    - `.table` is listed as a container (`:948–949`) and also scrolls sideways (`:1587`), against "containers
      never set `overflow` other than `visible`" (`:954–955`): exempt it, or scroll an inner element.
    - §0.3 (`:82`) repeats the `file://` table on iOS and Samsung Internet, which §9.5 (`:3761–3765`) says
      cannot open `file://`: say those rows are checked over `serve.js`. Add rows for a fragment-only
      `history.replaceState` (the wizard) and a Blob download (progress export) on `file://`.
    - The meta description comes from the first objective (`:1224`) or from "the hook or first objective"
      (`:3413`): pick one; hooks often exceed 160 characters.
    - Every wizard result ends with the canonical disclaimer (`:1723–1724`), while
      `lesson-spec-format.md:106` asks teachers to write the caveat themselves: say that the scaffold appends
      it and teachers leave it out, or results will say it twice.
    - `serve.js` (`:3571–3577`) can listen on `0.0.0.0`: state the containment (decode the path, reject `..`
      and NUL, resolve symbolic links and require the real path to stay under `site/`). "Copy" in Export
      (`:2849`) cannot use `navigator.clipboard` on `http://<LAN address>`, which is not a secure context:
      fall back to selecting the text.
    - `tools/` also holds research and operations tools (`fetch`, `reddit.js`, `render.js`, `pdftext.swift`,
      `bin/`, `ops/`) that §1.1 and §11.2 do not list as outside the framework (`:209`, `:4042–4044`), and
      `tools/render.js` — the headless-Chrome reader that `PROJECT.md` documents — shares its name with WP7's
      `tools/lib/render.js`: list them, and always write `lib/render.js` for the latter. Add
      `tools/.write.lock` to `.gitignore`.

---

## Work-package check

The ownership lists in the task's work-package JSON match §11.2 path for path, and no path has two owners.
Gaps, splits and interfaces:

| Kind | Finding | Issue |
|---|---|---|
| Gap | No owner for the sticky offset that WP1 (`.duo`, scroll padding), WP2 (header, sidebar, TOC rail) and WP5 (the widget view) all need | MAJOR 3 |
| Contract | WP1's forced-colours work covers tokens and icons, not the base controls every package uses | MAJOR 1 |
| Interface | `track()` (WP2) records less than components do: `replaceTag` and the sort buttons (WP3), listeners and watches (WP2–WP6) | MAJOR 2 |
| Interface | Nested directives: WP7's driver against WP3–WP6's container renderers | MINOR 9 |
| Interface | `ctx.inline` context names (WP3) used by WP4–WP7 | MINOR 10 |
| Interface | One clock for `progress` (WP2), `asof` (WP3) and `flashcards` (WP4) | MINOR 7 |
| Interface | Escape order between the popover and dialogs (WP2) and full-screen slides (WP4) | MINOR 3 |
| Interface | `--fill` between WP1's slider styles and WP5's controls helper | MINOR 24 |
| Split | Chapter head: rendered and checked by WP7, styled and enhanced by WP2; the golden block has no named owner | MINOR 21 |
| Gap | Appendix A has no runtime source; WP2–WP6 each retype the copy | MINOR 16 |
| Outside | Research and operations tools in `tools/` are not listed as outside the framework; `render.js` name clash | MINOR 24 |

## Verdict

**REVISE.** The architecture is sound and close to binding quality. Fix the three major issues — a
forced-colours block for the base controls with a working icon rule, an error boundary and undo that last
for a component's lifetime, and one shared sticky offset — each a short contract amendment plus a test or
scenario. The minor issues can be folded into the same revision; MINOR 1, 3, 6, 7 and 8 were measured,
and each needs only a few lines of contract or code.
