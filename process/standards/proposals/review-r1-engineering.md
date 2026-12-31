# Engineering review, round 1 — `site-architecture.md` v1.0

| | |
|---|---|
| **Lens** | Architecture feasibility and robustness (`file://`, load order, component contracts, work packages, testability, accessibility, performance) |
| **Reviewed** | `process/standards/site-architecture.md`, version 1.0 of 15 November 2026 (3,284 lines), against `PROJECT.md`, `hosting-and-devices.md`, `engineer.md`, `lesson-spec-format.md` and the seven work packages |
| **Date** | 15 November 2026 |
| **Verdict** | **REVISE** — no critical issues, 10 major, 25 minor |

## Overall assessment

This is a strong, buildable architecture. The laws, the frozen/generated/owned regions, the
spec-to-page scaffold, the per-component error boundary, the hidden-until-ready rule for
JavaScript-only controls, the single live summary per widget and the colour system are all sound,
and most of the "verified" claims hold up when re-run. The direction does not need to change.

What stops a PASS is a set of contract defects that parallel builders will hit in the first week,
and several of them I could reproduce:

- The forced-colours mapping is overridden by the dark-theme blocks (reproduced in Chrome 157).
- The only worked component example reads `FPV.dom` at load time, which breaks the document's own
  load-order law and makes every chapter model test crash in the Node harness (reproduced).
- `FPV.store` lets its memory copy shadow real storage, so two open tabs overwrite each other's
  progress.
- Glossary terms and citations have no rules for where they may appear, so the scaffold will
  produce links inside links and buttons inside labels, and their ownership is split between two
  packages.
- The shared popover, toast and live-region primitives fail in situations the document itself
  creates ("See also" inside a popover, a toast fired from the Settings dialog).
- The browser floor promised by the mustard test is not enforced anywhere.
- The golden page, print and formulas have no complete owner or interface, and DOM behaviour has no
  automated regression test, although the project already drives Chrome without dependencies.

Every issue below has a concrete fix. Most are a paragraph of contract text plus a test or checker
rule.

## What I ran

| Check | Result |
|---|---|
| `node --check tools/smoke.js tools/research-digest.js` | Both pass. `tools/check-site.js` and `tools/test.js` do not exist yet (phase 0), so there is no site checker or unit-test run to report. |
| All contrast ratios in §3.2, §3.3 and §7.2, recomputed with the WCAG 2.x formula (Node script) | **170 pairs; every claimed value reproduces and meets its threshold** in both themes. I also checked visited links and the focus ring on every callout tint (not claimed in the document): all pass. |
| §5.7 `testing.js` and §8.3 `test.js` copied verbatim, with the §5.6 model and its test | **3 of 3 tests pass** and the `fixtures/` test is correctly skipped, *when* `widgets/controls.js` reads `FPV.dom` lazily. With a `controls.js` written like the §5.3 example, the test file dies at load: `TypeError: Cannot destructure property 'el' of 'FPV.dom' as it is undefined` (MAJOR 2). |
| Headless Chrome 157 on `file://` (CDP, Node built-ins only) | `localStorage` written by a page in one folder is read by a page in another folder (`self.origin` is `"null"`), so cross-page progress works in Chrome. A closed `<details>` opens on fragment navigation to an element inside it. `container-type: inline-size` does not capture `position: fixed` children. **Forced colours: the role tokens keep their dark-theme values whenever a dark block matches** (MAJOR 1). |
| Node 25 `vm` | `new vm.Script()` (what `js/syntax` uses) accepts class static blocks, the RegExp `v` flag, duplicate named groups and `using` declarations (MAJOR 6). A before/after diff of the global object catches a stray top-level `var` but not a top-level `const` or `class`; running the same script twice in one context does catch them (MINOR 13). |

---

## MAJOR issues

### MAJOR 1 — Forced colours: the dark-theme blocks override the system-colour mapping

- **Where:** `site-architecture.md:681–718` (§3.4; the forced-colours block is at 708–711),
  `:2365–2392` (§7.2), `:2444–2449` (§7.6), `:1053` (callouts set `--svg-paper`).
- **Problem:** The dark blocks use `:root:not([data-theme="light"])` and `:root[data-theme="dark"]`
  (specificity 0,2,0). The forced-colours block uses `:root` (0,1,0). Inside one layer, specificity
  wins over source order, so whenever a dark block matches, every token it defines keeps its dark
  value. That covers every role token (`--svg-force`, `--svg-air` and the rest), and also
  `--svg-ink` and `--svg-paper`, because the parity test requires every token in both themes.
  Chrome does not force SVG `fill` and `stroke` itself, so these values reach the drawing.
  Reproduced in headless Chrome 157 with the §3.4 structure and emulated `forced-colors: active`:
  - device dark: `--svg-force` stays `#FF8A4C`, `--svg-ink` stays `#E6EBF1`, and the line's stroke
    is `rgb(255, 138, 76)`;
  - device light plus `data-theme="dark"` (the reader chose Dark): the same dark values on a light
    forced background, so ink labels are about 1.2:1 and role strokes 1.8–2.4:1 (`--svg-power`
    `#E8B93A` is 1.84:1). The diagrams effectively disappear;
  - only device light with no theme choice maps correctly.

  Most Windows 11 contrast themes are dark, so the mapping §3.4 and §7.6 promise rarely applies.
  Arrowheads and patterns (`fpv-marker--*`, `fpv-pattern--*`) are affected the same way. Separately,
  callouts set `--svg-paper` in the `components` layer, which beats the `tokens` layer, so label
  halos keep the tint in forced colours.
- **Fix:** Give the forced-colours rule a selector list that matches with at least the same
  specificity, and keep it last in the file:
  `@media (forced-colors: active) { :root, :root:not([data-theme="light"]), :root[data-theme="dark"] { … } }`.
  List every `--svg-*` and `--series-*` token explicitly rather than by comment. Set the callout
  `--svg-paper` only under `@media not (forced-colors: active)`. In `tokens.test.js`, assert that the
  forced-colours selectors are at least as specific as the dark ones and that the block names every
  role and series token. Add a smoke run of the kit gallery with `forced-colors: active` in both
  schemes and every `data-theme` value, reading the computed tokens.

### MAJOR 2 — The canonical component pattern has a load-time dependency; the Node harness crashes

- **Where:** `:1604` (§5.3 `const { $$, el, on } = FPV.dom;` at the top of the IIFE), `:505–510`
  (§2.5 load-time purity rule), `:554–557` (§2.6 claim), `:2022–2033` (`loadModel` loads
  `widgets/controls.js` with only `fmt.js` before it), `:2072–2078` (helpers tested through
  `loadScripts`), `:3097–3106` (M1).
- **Problem:** Law 5 and §2.5 promise that the order of framework files never matters and that
  every file loads in Node. Yet the only worked example of a component reads another file's member
  when it loads, and builders will copy it. `loadModel()` loads `controls.js` (WP5) without `fpv.js`,
  so if `controls.js` follows §5.3, **every chapter model test fails at load**. I reproduced this
  with the harness and test copied verbatim (see "What I ran"). The same applies to every pure helper
  loaded through `loadScripts`: `table.parseSortValue`, `quiz.score`, `flashcards.nextCard` and
  `wizard.validateGraph`, which WP4's checker rule also calls at check time. Finally, `normalize` is
  needed by every model test from day one, but it lives in a DOM file owned by WP5, which is not in
  M1.
- **Fix:**
  1. Rewrite §5.3 so that `FPV.dom`, `FPV.ui` and `FPV.store` are read inside `init`, and state the
     rule plainly: *at load, a file may only read `FPV` itself and add its own members.*
  2. Enforce it in `globals.test.js`: load each site script alone into a namespace holding only the
     `boot.js` members, then load the frozen-head list in reverse order; any throw fails the test.
  3. Move `FPV.ui.normalize` into a pure file (for example `assets/js/widgets/normalize.js`, listed
     in the frozen head before `controls.js`), deliver it at M1, and have `loadModel` load that file
     instead of `controls.js`.

### MAJOR 3 — `FPV.store`'s memory copy shadows real storage, so tabs overwrite each other's progress

- **Where:** `:1647–1671` (§5.4, lines 1659 and 1665), `:2150–2177` (§6.2), `:1255–1256`
  (checklist follows other tabs through the `storage` event), `:1616–1619` (restore without a shape
  check), `:2338–2350` (§6.8).
- **Problem:** `get()` returns the in-memory value whenever this page has written the key, even
  when `localStorage` works. All progress lives in one key, and that key is rewritten on every visit,
  every throttled scroll-spy update, every "Chapter complete" and every quiz. With two tabs open —
  common when chapters are opened from the sidebar — each tab keeps writing its own stale snapshot:
  - chapter 2, marked complete in tab B, is erased the next time tab A's scroll spy saves;
  - a progress Import done in the Settings dialog of one tab is undone by any other open tab.

  The checklist's "follows changes from other tabs" cannot work through `FPV.store.get`, which keeps
  returning the memory copy. Separately, stored values are used without shape checks: in §5.3,
  `saved.includes(…)` throws on a non-array, so corrupt, older or imported data turns into a
  component error.
- **Fix:** Use memory only as a fallback: `get` reads storage first and falls back to memory only
  when storage is unavailable. Add `FPV.store.update(key, fn, fallback)`, which re-reads, applies a
  pure transition and writes, and use it for every progress mutation. Consider per-item keys
  (`progress:<chapter>`, `quiz:<id>`) so tabs rarely write the same key; export and import then
  iterate the keys. Have `FPV.progress` listen to `storage` and fire `progress`. Give each key in
  §6.8 a validator (`get(key, fallback, isValid)`). Test two store instances over one fake storage:
  no update may be lost.

### MAJOR 4 — Glossary terms and citations have no context rules; enhancement creates invalid nesting, dead clones and duplicate ids; ownership is split

- **Where:** `:951–969` (§4.1), `:943–945` (§4.0 rule 5, "never deletes authored content", against
  `replaceTag` at `:1644`), `:1272–1274` (wizard options are links), `:1307–1335` (quiz options
  become labels; feedback shows explanations), `:1101` and `:1406` (link-card and Up-next titles are
  links), `:1202` (sort buttons inside `th`), `:1248` (checklist labels), `:1076–1083` (`summary`),
  `:2229–2233` (the citation popover clones the list item), `:2715–2723` (WP7's `render.js` renders
  the inline conventions) against decision 4 at `:64`.
- **Problem:** Teachers must mark the first use of every term and cite every non-trivial fact, so
  `[[…]]` and `[^n]` will appear in quiz options and explanations, wizard options and results,
  checklist items, link titles, table headers, headings, Go-deeper titles and alt text. The document
  never says what the renderer does in those places, and literal rendering breaks:
  - **links inside links** (wizard options, link-card and Up-next titles) — the HTML parser splits
    them, so the strict checker rejects the scaffold's own output;
  - **buttons inside labels** after enhancement (quiz, checklist: a second labelable element), inside
    sort buttons, and inside `<summary>`;
  - **dead clones:** if quiz feedback clones the chosen explanation, the term and citation buttons in
    the clone have no listeners;
  - **duplicate ids:** the citation popover clones `li#src-n`, which duplicates the id and puts an
    `<li>` outside a list.

  On top of that, WP7 renders this markup while WP3 owns its CSS, JavaScript and rules, which breaks
  decision 4 exactly where the markup is most frequent.
- **Fix:**
  1. Add an "inline contexts" table to §4.1, saying where the conventions render as markup (prose,
     list items, table cells, callout, explanation and result bodies, captions) and where they are
     reduced to plain text with a warning (headings, `summary`, link text, quiz and wizard option
     text, checklist labels, `th`, SVG `<title>`, glossary definitions). Enforce it with a
     `reading/inline-context` rule.
  2. Require `terms.js` and `cites.js` to use one delegated listener, so that moved or cloned buttons
     still work.
  3. Require clones to drop ids: the popover takes the list item's children inside a `div`.
  4. Give inline rendering one owner: WP3 exports `inline.term`, `cite`, `asof` and `xref`, and
     `render.js` calls them.
  5. Amend §4.0 rule 5 to name the term and citation tag replacement as the only sanctioned
     exception.

### MAJOR 5 — The shared UI primitives (WP2) have holes that their consumers will hit

- **Where:** `:1723–1741` (§5.5), `:2217–2218` ("See also" opens another term's popover),
  `:2173–2176` and Appendix A `:3254` ("Progress exported", fired from Settings), `:1374–1379`
  (slides present mode), `:769` (z-index stacking).
- **Problem:**
  - **(a) Nested trigger.** There is one shared popover, inserted right after its trigger. A
    "See also" link inside the open popover is a trigger *inside* the popover, so inserting the
    popover after it throws `HierarchyRequestError`.
  - **(b) Toast and announce under a modal.** `toast()` and `announce()` are page-level elements
    stacked with z-index, but `showModal()` puts the dialog in the top layer and makes everything
    outside it inert. The "Progress exported" toast fired from the Settings dialog is painted behind
    the modal and is not exposed to screen readers. The same applies to anything announced while
    present mode, figure zoom or search is open.
  - **(c) Fallback positioning.** Without the Popover API — Safari 15.5–16.x, Chrome 102–113 and
    Firefox 112–124 all pass the mustard test — `position: fixed` is relative to any ancestor with a
    transform, filter or `will-change` (flashcard flips, slides), so the popover is mispositioned or
    clipped.
  - **(d) Bottom sheet.** Below 30em the popover docks as a bottom sheet, which can cover a trigger
    in the lower part of the screen. That contradicts §9.1's claim for 2.4.11.
- **Fix:**
  - (a) Specify that a trigger inside the open popover replaces its content in place, and that the
    original trigger stays the anchor and the focus-return target.
  - (b) Add `FPV.ui.layer()`, which returns the topmost open modal dialog (or `body`), and render
    toasts and the shared live region there; test both with a dialog open.
  - (c) In the fallback path, append the popover to `<body>` and manage the Tab order explicitly
    (trigger → popover → next focusable).
  - (d) When docking, scroll the trigger into view above the sheet.

### MAJOR 6 — The browser floor is promised but nothing enforces it

- **Where:** `:91–104` (§0.4), `:2091` (§5.9), `:2573` (`js/syntax` compiles with `vm.Script`),
  `:2572` (`ban/css`), `:801–804` and `:1134–1137` (layouts and figure swap rely on container
  queries).
- **Problem:** The mustard test admits Chrome 102, Safari 15.5 and Firefox 112. iOS 15.8 is the
  last version for the iPhone 6s, 7 and first-generation SE, which are common second-hand phones.
  Nothing checks that code stays inside that floor:
  - **JavaScript syntax:** `js/syntax` compiles with Node 24/25, which accepts class static blocks,
    the RegExp `v` flag, duplicate named groups and `using` (reproduced).
  - **JavaScript APIs:** Node also provides `toSorted`, `Object.groupBy`, `Promise.withResolvers`,
    `Set.prototype.union` and iterator helpers. So the tests pass in Node while the component throws
    on Safari 15 or 16. The error is contained, but the learner loses the widget.
  - **CSS features:** nesting, `:has()`, `color-mix()`, range media syntax, `dvh`, `subgrid`,
    `@property` and `light-dark()` are not banned.
  - **Container queries** arrived in Chrome 105, Safari 16 and Firefox 110. Between the floor and
    those versions, every `@container` rule is ignored, and the document never says what the
    container-query-free default is. With a careless default, both figure variants show, or a phone
    gets the 640-unit drawing, or interactives sit side by side at 360 px.
- **Fix:**
  - Add `js/baseline` and `css/baseline` checker rules, driven by a denylist in `canon.js` covering
    the syntax, APIs and CSS features above.
  - State that every `@container` rule has a usable default outside it (mobile-first: stacked
    controls; the compact figure shown and the large one hidden, swapping only inside
    `@container (min-width: 36rem)`), or add a media-query fallback under
    `@supports not (container-type: inline-size)`.
  - Optionally add `CSS.supports('container-type: inline-size')` to the mustard test. The no-JS page
    is complete, so this costs iOS 15 users only convenience. Record whichever choice you make in
    §0.4.

### MAJOR 7 — The golden page has unowned assets and no way to regenerate it

- **Where:** `:2726–2729` (§8.5), `:162–163` (tree), `:3075–3089` (WP7 owns only `golden.html`),
  `:2676–2682` (interactive skeletons and TODO tests), `:2973` (integration gate).
- **Problem:** The golden spec uses every directive, so it contains an interactive and a figure:
  - the interactive needs a model, a view and script tags to pass `widgets/*`;
  - the scaffold writes a test skeleton that fails with `TODO`;
  - the figure is a `data-todo` placeholder.

  Yet `golden.html` must equal the scaffold output *and* pass the component rules with zero
  findings. `site/dev/golden/**` belongs to no package, and the TODO test would land among the
  chapter tests and fail `node tools/test.js` in CI. Every renderer change by WP3–WP6 changes the
  expected `<main>`, but only WP7 may write `golden.html` and there is no command to regenerate it.
  The golden test will be red for most of phase 1, or WP7 becomes a bottleneck.
- **Fix:**
  - Add `site/dev/golden/**` to WP7: a finished model and view for the golden interactive, written
    with WP5.
  - Keep golden fixtures out of `tools/tests/chapters/`.
  - Define `node tools/new-page.js golden [--check]`, which any package may run, to regenerate the
    golden page's `<main>` from the fixture, taking the finished figure and interactive from fixture
    assets instead of TODO placeholders.
  - Make each package's DoD "the golden blocks you own match".

### MAJOR 8 — Print belongs to five packages but has one owner and no interface

- **Where:** `:2868–2884` (§9.4), `:1255–1258` and `:3038` ("Print this checklist", WP4),
  `:2982–2989` (WP1 owns `print.css` and "consumes nothing"), `:943–945`, `:959`.
- **Problem:**
  - `print.css` (WP1) must hide "every element added by JavaScript" and re-show the authored markup
    that WP2–WP6 hide. It therefore has to enumerate classes owned by five other packages, and keep
    tracking every later change request.
  - "Print this checklist" (WP4) needs `print.css` to print one checklist with empty boxes, but no
    mechanism is defined, so the two builders will invent different ones.
  - "Hide everything added by JavaScript" also hides " · may be out of date", the one addition that
    ought to print.
- **Fix:** Define a print interface:
  - every element a component adds carries `data-enhanced` (set through an `FPV.dom` helper);
  - authored markup a component hides carries `data-fallback`;
  - `print.css` then needs only generic rules: hide `[data-enhanced]:not([data-print])`, restore
    `[data-fallback]`, and `data-print` keeps additions such as the stale note.
  - For one checklist, `checklist.js` sets `data-print-only="<id>"` on `<html>`, calls `print()` and
    clears the attribute on `afterprint`. `print.css` hides everything else and draws empty boxes
    (`appearance: none` with a border).
  - Add a `--print` smoke assertion to every gallery.

### MAJOR 9 — Formulas: the spec format allows "simple LaTeX-like notation", but nothing converts it

- **Where:** `lesson-spec-format.md:53`; `site-architecture.md:964–965` (§4.1 formula rows),
  `:1073–1094` (nerd box), `:2715–2721` (no renderer owns formulas), Law 7 (`:53–54`).
- **Problem:** §4.1 defines the output (`p.formula` with `var`, `sub` and `sup`, or MathML Core) but
  not the input. It does not say how the scaffold recognises a formula, which notation it accepts, or
  who turns `\frac{a}{b}` or `x^2` into MathML. As written, the LaTeX source is copied verbatim
  (`text/spec-syntax` does not catch backslashes), or engineers retype formulas by hand. Hand
  retyping is retyping facts, against Law 7, and it will produce several styles across chapters.
- **Fix:** Choose one of these and record it:
  - **(a)** Define a small accepted notation (a line in `$$…$$` or starting with `Formula:`;
    `^{}`, `_{}`, `\frac`, `\sqrt`, `\times`, `\cdot`, `\approx`, Greek letters, `\text{}`), with
    one named renderer that converts it to MathML, plus tests.
  - **(b)** Ask the teacher lead (§13) to allow only plain-text formulas, render them as `p.formula`,
    and flag `\word`, `^{` or `$$` as spec errors.

  In both cases, extend `text/spec-syntax` to catch leftovers.

### MAJOR 10 — DOM behaviour has no automated regression tests, although the project already drives Chrome

- **Where:** `:2075–2078` ("no browser DOM in Node … no jsdom"), `:2737–2742` (smoke extensions),
  the DoD items at `:3011–3014`, `:3028–3031`, `:3041–3043`, `:3055–3060` and `:3070–3073`.
- **Problem:** The riskiest contracts are checked only by hand, package by package: focus return
  from dialogs and popovers, Escape handling, `aria-expanded`/`pressed`/`sort`/`current` staying in
  sync, keyboard use of the quiz, wizard, flashcards and slides, the popover's WCAG 1.4.13 rules,
  lazy mounting, and the hidden-until-ready rule. After the freeze, change requests edit framework
  files used by 40 pages with no regression net. Yet `tools/smoke.js` already drives headless Chrome
  over CDP with Node built-ins, and the probes in this review used the same approach.
- **Fix:** Add `smoke.js --scenario <file>`. A scenario is a list of steps — focus, key, click, tap,
  then expect an attribute, the active element or the text — executed with `Input.dispatch*Event`
  and `Runtime.evaluate`. Each package ships `site/dev/gallery-*/scenarios.json` for its contracts.
  `verify.js --smoke` runs them, and they join every DoD and the integration gate.

---

## MINOR issues

1. **The 404 home link fails under `serve.js`; `serve.js`'s 404 behaviour is unspecified.**
   `:470`, `:2534`, `:2993`. By §2.3, the base is `/` on any host other than `*.github.io`, but
   `serve.js` serves the repository root, so the home link points at a file that does not exist.
   WP1's DoD ("works under `serve.js`") therefore cannot be met. The rule also fails on a user site
   (`<user>.github.io`), and the no-JS fallback `/` leaves a project site. *Fix:* take the base from
   the path itself — everything before the first `/chapters/`, `/reference/` or `/dev/`, otherwise
   drop the last segment — and say that `serve.js` answers misses under `/site/` with
   `site/404.html` and status 404.
2. **`data-state` is per element, but `<main>` hosts six components.** `:1558`, `:392`, `:1529–1533`.
   One failure marks the whole element, nothing records which component failed, and a lazy plus an
   eager component on one element would hide a fallback early. *Fix:* also record
   `data-failed="<names>"`, never key CSS on a shared element's state, and forbid mixing lazy and
   eager components on one element.
3. **The order of initialisation between components is unspecified.** `:994`, `:1456–1460`,
   `:1528`.
   - The chapter head initialises before the slides block (document order), so `FPV.instance(…)` is
     still null when the chapter head decides on "Present slides".
   - `xrefs` scans once, before the pager, the TOC, the bottom bar and the chapter-head mini-trail
     add their links.

   *Fix:* add a rule that no component depends on another's initialisation: instances are resolved
   at event time or on `fpv:ready`. `xrefs` uses a delegated click handler and re-scans on
   `fpv:ready`. "Present slides" calls `present()` on click and falls back to scrolling to the deck.
4. **Late insertions shift the layout.** `:992–995`, `:1457`, `:1168–1170`, `:2863`.
   - The chapter number, mini-trail, "Continue" link and the "On this page" disclosure are inserted
     at the top of `<main>` after first paint. On phones this probably breaks the CLS < 0.05 target.
   - A lazy interactive mounting above the reading position changes height when its fallback is
     replaced by the panel.

   *Fix:* `boot.js` sets `js` before first paint, so reserve fixed-height slots under `.js`.
   Compensate scrolling when a block above the viewport mounts, since scroll anchoring is not
   available in every engine. `details.js` re-scrolls to the target after opening it.
5. **Selectors are built from ids.** `:1710`, `:1087–1088`. `fmt.slug('2.4 GHz vs 5.8 GHz')` gives
   `2-4-ghz-vs-5-8-ghz`, and `querySelector('#2-4-…')` or `querySelector(location.hash)` then throws
   a `SyntaxError`. *Fix:* require
   `document.getElementById(decodeURIComponent(location.hash.slice(1)))`, and ban selector
   concatenation with `#` and `querySelector(location.hash` in `ban/js`.
6. **The reduced-motion block does not reach the root element.** `:828–838`. `:root … *` does not
   match `<html>`, and `<html>` is where page-level `scroll-behavior` must be set. *Fix:* add
   `:root[data-motion="reduce"]` and `:root:not([data-motion="allow"])` to the selector lists, and
   allow `scroll-behavior: smooth` only under `(prefers-reduced-motion: no-preference)`.
7. **External-link mark.** `:880`, `:2879–2880`.
   - `content: " ↗" / " (opens in a new tab)"` is invalid in Safari before 17.4 and Firefox before
     128. Those browsers drop the whole declaration and show no mark at all (CSS applies even when
     the mustard test fails).
   - §9.4's selector prints the URL after every external link, but the bullet says link cards and
     Sources only.

   *Fix:* declare `content: " ↗";` first and the alternative-text version second, and scope the
   print selector (or change the bullet).
8. **The table scroll region creates landmarks and misses resizes.** `:1200–1201` against
   `:946` and `:450–452`.
   - `role="region"` with a name makes every wide table a landmark, against §4.0 rule 6.
   - The overflow test is not re-run on resize.
   - Without JavaScript, Safari does not make scrolling boxes focusable, so keyboard users cannot
     scroll a wide table.

   *Fix:* use `role="group"`, re-check on `ResizeObserver`, and have the scaffold author
   `tabindex="0"` on tables wider than a set number of columns.
9. **Adjacent citations overlap.** `:958`, `:2216–2217`, `:2741–2742`. `[^3][^7]` gives two buttons
   whose invisible 44 px hit areas overlap each other and the neighbouring words, and measuring the
   enlarged areas hides the overlap. *Fix:* render consecutive citations as one button
   ("Sources 3 and 7") with a combined popover, and make the smoke check report overlapping
   enlarged hit areas.
10. **The three SVG element factories take different third arguments.** `:1640`, `:1935`, `:1948`.
    `FPV.dom.svg(tag, attrs, children)` against `stage.svg(tag, attrs, parent)` and
    `FPV.ui.svg.el(tag, attrs, parent)`: passing a parent where children are expected silently moves
    the parent inside the new element. *Fix:* use one signature everywhere.
11. **The shared defs have gaps.** `:344–360`, `:2383`, `:1949–1950`. `warn` is a role with a
    stroke, a fill and a hatch, but there is no `fpv-arrow-warn`, so `FPV.ui.svg.arrow(…, 'warn')`
    (and `ink-2`) will reference a missing marker. *Fix:* add the marker, and have `arrow()` check
    the role against `canon.js`.
12. **The contract for large figures with a compact variant is incomplete.** `:1134–1142`. It does
    not say:
    - which SVG zoom moves (it should be the large one);
    - whether the compact SVG needs its own `<title>`, which the checker requires;
    - that the two variants must not use each other's internal ids (one is `display: none`);
    - what shows when container queries are unsupported (MAJOR 6).

    *Fix:* state all four in the contract and in `figures/*`.
13. **`globals.test.js` misses top-level `let`, `const` and `class`.** `:2072–2073`. Reproduced:
    diffing the global object catches only `var`. Top-level lexical declarations share one scope
    across classic scripts and collide between files. *Fix:* run each script twice in the same
    context, or check that the top level is a single IIFE statement.
14. **Some checker rules will misfire as written.** `:2575` against `:1610` and `:1615`; `:2581`;
    `:2586`.
    - `js/store-keys`: the canonical example passes a variable as the key.
    - `text/spec-syntax` flags ordinary English such as "…in the next chapter: …".
    - `asset/orphan` will flag files loaded only through `FPV.load('…')`, and typos in those paths
      go unchecked.

    *Fix:* require a literal key, or a literal prefix concatenation, at the call site; match exact
    patterns (`](chapter:`, `href="chapter:`, `[^` followed by a digit, a line starting with `:::`);
    and have the asset rules read the arguments of `FPV.load`.
15. **"Sorted" output is not specified enough to be byte-identical across machines.** `:2279`,
    `:2334–2336`, `:2662`. The default `localeCompare` depends on ICU and locale, and `readdirSync`
    order differs between APFS (macOS) and ext4 (the Linux CI), so `generated/fresh` can fail in CI
    and block deployment. *Fix:* specify the comparator (code-unit order on an NFC, lower-case key),
    sort every directory listing, and use `\n` line endings.
16. **WP1's dependencies are undeclared, and M1 is too thin.** `:2989–2993`, `:3097–3106`, `:2526`,
    `:3088`.
    - WP1 "consumes nothing", yet `tokens.test.js` needs a CSS parser (WP7's `css.js`), its gallery
      must pass the checker, and its 404 page must work under `serve.js`.
    - Every package needs a gallery page with current frozen regions from day one, but M1 has no
      `sync-frozen.js`, and §8.1 has no `new-page.js dev <name>`.

    *Fix:* add `css.js`, `sync-frozen.js` and `new-page.js dev` to WP7's M1, and list them under
    WP1's "Consumes".
17. **Two packages check the same thing.** `:2558` against `:1037`, `:1399` and `:1434`. WP7's
    `page/sections` and WP3's rules both check "exactly one of each standard section, Sources last".
    *Fix:* keep the check in WP3's rules and narrow `page/sections` to "chapter head first".
18. **`component/known` against kit classes.** `:2576`, `:2485`. Pasted kit parts carry
    `kit-<part>` classes that have no CSS rule, so every figure that uses the kit fails. *Fix:*
    validate `kit-*` classes against the part list that WP6 exports.
19. **Fallback numbers are typed by hand and never checked against the model** (Law 6). `:1157–1160`,
    `:1759`. The static table shown without JavaScript, in print and under "Show as a table" can
    drift from `compute()`. *Fix:* each row carries its inputs (for example
    `<tr data-inputs="cells=4 capacity=1500 current=25">`), and `models.test.js` recomputes the row
    and compares the cell text.
20. **The model and progress tests rest on unstated assumptions.** `:1798–1819`, `:2067–2071`,
    `:1718`, `:2348`.
    - The sweep demands a finite number for every output, but outputs with `format()` (₹ ranges,
      verdicts) need not be numeric.
    - "Sampled" must be deterministic.
    - The progress model needs "today" as a parameter to stay pure.
    - The flashcards' known-card key is unspecified.

    *Fix:* allow text outputs, specify seeded or stride sampling, pass `today` to every transition,
    and key known cards by `slug(front)`.
21. **The widget scope has loose ends.** `:803` and `:1905` imply a full-screen mode for
    interactives that has no contract and no copy. `:223–224` lets reference pages load chapter
    views, which conflicts with ids that must be unique across the site (`:936–937`). *Fix:* drop the
    full-screen mention for v1 (or specify it like figure zoom), and say that reference pages link to
    an interactive rather than embedding it.
22. **Registry status and the spec hash.** `:2139–2141` and `:2146` against `:2905`. §6.1 defines
    `planned` as "no file yet", but §10 lets an engineer build the file while the entry is still
    `planned`, and the one-to-one registry check is then undefined. Separately, after applying a
    spec revision found with `--diff`, `data-spec-hash` (`:437`) has to be recomputed by hand.
    *Fix:* make "planned with a file" a warning, and add `new-page.js chapter <id> --rehash`.
23. **Concurrent writers in one shared working tree** (no version control). `:2733–2735`,
    `:2929–2930`, `:2334–2336`. `sync-frozen.js` and `build-data.js` rewrite files that others are
    editing. Atomic rename prevents half-written files, not lost updates: an agent that writes back a
    whole file reverts the sync. §10 step 8 also has every chapter engineer run the generators, which
    contradicts "the integrator runs them". *Fix:* take a lock file (`'wx'`), compare a hash just
    before the rename, and have chapter engineers run `build-data.js --check` while only the
    integrator writes.
24. **The QA matrix asks for `file://` on phones, which is not possible.** `:2888–2889`. iOS cannot
    open a local multi-file site in Safari, and Android file managers hand the browser a
    `content://` URI, where relative assets do not load. *Fix:* treat `file://` as a desktop mode;
    test phones over `serve.js` on the local network (add `--host 0.0.0.0`) or on the published
    site.
25. **Small robustness items.**
    - `:341` — give the defs `<svg>` the attributes `width="0" height="0"`, so it is not a 300 × 150
      blank box when the layered CSS is ignored or fails to load.
    - `:860` — in forced colours, use `background-color: currentColor` for icons, not `CanvasText`,
      so icons in links, buttons and selected chips match their text.
    - `:1938` — `stage.color(role)` returns the raw token, which is the keyword `CanvasText` in
      forced colours, and its cache must also reset when `(forced-colors: active)` changes. Resolve
      colours through a probe element's computed `color`.

---

## Work-package check

The ownership lists in the task's work-package JSON match §11.2 exactly. Gaps and overlaps:

| Kind | Finding | Issue |
|---|---|---|
| Gap | `site/dev/golden/**` (the golden page's model and view) is owned by no package | MAJOR 7 |
| Gap | No interface between `print.css` (WP1) and the components it must hide or show, or "Print this checklist" (WP4) | MAJOR 8 |
| Gap | No owner for converting formulas | MAJOR 9 |
| Split | Inline conventions: renderer in WP7, CSS, JavaScript and rules in WP3 | MAJOR 4 |
| Dependency | `normalize` (WP5, not in M1) is needed by WP7's M1 harness and by every model test | MAJOR 2 |
| Dependency | WP1 depends on WP7 (`css.js`, the checker, `serve.js`); M1 lacks `sync-frozen.js` and `new-page.js dev` | MINOR 16 |
| Overlap | `page/sections` (WP7) and `reading/*` (WP3) check the same thing | MINOR 17 |
| Interface | `component/known` (WP7) needs the kit part list (WP6) | MINOR 18 |
| Process | Generators and sync rewrite files that other builders are editing | MINOR 23 |

## Verdict

**REVISE.** The architecture is sound and close to binding quality. Fix the ten major issues; each
needs a short contract amendment plus a test or rule, and none changes the overall design. The
minor issues can be folded into the same revision.
