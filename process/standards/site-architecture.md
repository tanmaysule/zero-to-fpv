# Site architecture — Zero to FPV (India edition)

| | |
|---|---|
| **Status** | **Binding.** Version 1.2, 15 November 2026: the round-1 and round-2 engineering and teaching reviews are addressed (§12, "Round 1 reviews" and "Round 2 reviews") |
| **Owner** | Lead architect. Changes only through the change process in §1.6 |
| **Applies to** | Everything in `site/` and all framework tooling in `tools/` |
| **Builds on** | `PROJECT.md`; `process/standards/hosting-and-devices.md` (binding); `process/roles/engineer.md` (binding); `process/roles/teacher.md`; `process/standards/lesson-spec-format.md` |
| **Replaces** | The two proposals in `process/standards/proposals/`, kept for the record (see the decision record, §12) |

**How to read this document.** "Must" and "never" are rules. "Should" is a strong default that needs a
reason in your report to break. Anything marked *illustrative* is example content, never lesson content:
real wording, numbers and citations always come from the lesson spec. Nothing here relaxes the hosting
standard or `engineer.md`; where this document is stricter, the stricter rule applies. When code and this
document disagree, the code changes, unless the architect amends this document on purpose (§1.6).

## Contents

0. The architecture on one page
1. Directory layout and file ownership
2. The page template
3. Design system
4. Component contracts
5. JavaScript architecture
6. Data: registry, progress, glossary, citations, search
7. Illustration system
8. Tooling
9. Accessibility, responsive strategy, performance, print
10. How to build a chapter from a lesson spec
11. Work packages for the framework build
12. Decision record
13. Open items and requests to other owners
- Appendix A — Canonical UI copy
- Appendix B — Canonical lists (mirrored by `tools/lib/canon.js`)

---

## 0. The architecture on one page

### 0.1 Laws

1. **If it is content, it is in the HTML.** Every word, figure, table, quiz answer and source, and every
   interactive's fallback, is readable with JavaScript switched off. Scripts only enhance.
2. **If JavaScript fails, the reader loses convenience, never information.** A failing component leaves its
   authored markup visible and cannot break the rest of the page — whether it fails while initialising or
   later, in one of its event handlers (§5.2).
3. **One documented pattern per job.** Every lesson-spec directive maps to exactly one markup contract
   (§4). The checker rejects anything else.
4. **One file, one owner.** Framework files are frozen after v1.0. A chapter engineer owns one page, one
   asset folder and one test folder, nothing else (§1).
5. **Load time only defines things.** At load a file reads nothing but `FPV` itself and adds only its own
   members. All work happens after `DOMContentLoaded`, inside error boundaries, so the order of framework
   scripts never matters and every script also loads in Node (§2.5; `globals.test.js` enforces it).
6. **Every number the learner sees in a widget comes from a pure function with a test,** including the
   numbers in its no-JS fallback table (§5.7).
7. **Facts are never retyped.** The scaffold copies the teacher's prose, numbers, citations and dates from
   the spec mechanically. Engineers fix typos, never facts, and never preserve anyone's typos: not a
   teacher's in a spec, and not the learner's from their original messages, which the guide quotes only in
   the clean wording of `PROJECT.md` §3 (§8.5, §10).
8. **Mistakes fail loudly at check time,** not quietly in front of the learner. Behaviour that only a
   browser can show is checked in a browser, by scenario files (§8.7).

### 0.2 The main decisions

| # | Decision | Why |
|---|---|---|
| 1 | Hand-authored static HTML pages; classic `defer` scripts; one global, `window.FPV`; data in `.js` files | Works when double-clicked (`file://`), on the GitHub Pages sub-path and on any static host, with no build step to view |
| 2 | Every page has **frozen**, **generated** and **owned** regions; a sync tool writes the frozen ones and the checker compares them byte for byte | Forty pages edited in parallel still share an identical shell |
| 3 | A chapter starts life as a **scaffold of its lesson spec** (`tools/new-page.js`): prose and every non-visual directive become canonical markup mechanically | Consistency and fidelity; engineers spend their time on figures and interactives, where people add value |
| 4 | Each directive's contract (markup, CSS, JavaScript, scaffold renderer, checker rule) has **one owner**; the inline conventions (terms, citations, as-of stamps, links, formulas) belong to WP3 too | The renderer, the styles and the checks cannot drift apart |
| 5 | **Declarative interactives**: a pure model holds the spec's inputs, maths, messages and wording; the view only draws; the toolkit builds labelled controls, readouts, the live summary and a stage that handles device pixel ratio, resizing, off-screen pausing and reduced motion | Every widget behaves the same way, is accessible by construction and is testable in Node |
| 6 | A calm **field-guide** look: warm paper, ink, a serif reading face, teal for "you can touch this", marigold for "your journey"; every colour pair verified for WCAG AA in both themes by a test | Trustworthy, calm, readable on a phone; safety and legal notes unmistakable |
| 7 | Diagrams are inline SVG coloured only through **semantic roles** (force, air, power, signal…); kit parts are pasted into figures | Dark mode is free; a thrust arrow looks the same in every chapter; external sprites do not load on `file://` |
| 8 | Sidebar, table of contents, pager and progress render from **one registry** | Adding or reordering a chapter is a one-line change |
| 9 | Glossary, bibliography, contents, calculator index and search index are **generated by Node** and committed | Nothing is retyped, and the site still opens without a build |
| 10 | **Seven work packages with disjoint files** build v1.0 in parallel against this document | Parallel work without collisions |
| 11 | **One print and no-JS interface:** components mark authored markup they replace with `data-fallback` and everything they add with `data-enhanced`; generic rules hide and show them | Print, failures and no-JS readers get the authored content without five packages' class lists in one file |
| 12 | **Browser behaviour has regression tests:** scenario files of keys, clicks and expectations, run in headless Chrome by `smoke.js` with Node built-ins only | Focus, keyboard, ARIA state and layout rules survive change requests after the freeze |

### 0.3 Platform facts verified on `file://`

Verified on 15 November 2026 in Chrome 157 (macOS, headless) by opening probe pages directly from disk.
The integration phase repeats this table in Firefox and Safari on macOS from `file://`, and checks the same
rows in Safari on iOS and Samsung Internet over `serve.js` and on the published site, because phones cannot
open a local multi-file site (§9.5, §11.1).

| Behaviour | Result | Consequence |
|---|---|---|
| `fetch()` of a local `.json` file | Blocked by CORS (origin `null`) | Data lives in `.js` files that assign to `FPV.data` |
| `<script type="module" src>` of a local file | Blocked by CORS (origin `null`) | Classic scripts only; no `import()` either |
| A `<script src>` inserted at run time | Loads and runs | The search index is loaded lazily this way |
| `localStorage` | Works | Guarded anyway; storage is never required (§5.4) |
| External sprite `<use href="parts.svg#id">` | Not rendered | Kit parts are pasted into figures (§7.7) |
| Same-document `<use href="#id">` | Rendered | Allowed, but only for ids inside the same figure |
| `marker-end="url(#id)"` attribute pointing into a hidden `<svg>` elsewhere in the page | Rendered | Shared arrowheads and patterns live in the frozen defs block (§7.5) |
| `marker-end: url(#id)` set from an external stylesheet | Rendered in Chrome only so far | Not relied on: markers and pattern fills are always written as attributes |
| `<dialog>`, `inert`, Popover API | Available | `<dialog>` and `inert` are in the mustard test; the Popover API is used when present (§5.5) |
| `localStorage` written by a page in another folder | Visible (`self.origin` is `"null"` for every local page) | Progress works across pages in Chrome; other browsers may scope it differently, so a missing value is always normal (§5.4) |
| The `storage` event when another `file://` tab writes | Delivered | Checklists, progress and settings follow other open tabs (§5.4) |
| A closed `<details>` and a fragment pointing inside it | Chrome opens it | `details.js` also opens it where the browser does not, then re-scrolls to the target (§4.3) |
| `container-type: inline-size` on an ancestor | Does not contain `position: fixed` children | The popover fallback is appended to `<body>` anyway (§5.5), because older engines differ |
| `position: sticky` inside a `container-type: inline-size` block with rounded corners and no `overflow` | Sticks to the viewport | The phone stage view of interactives (§4.3); verified at 360 × 640 |
| Emulated forced colours with a dark scheme or `data-theme="dark"` | Tokens from the dark blocks beat a forced-colours block on plain `:root`; a selector list as specific as the dark blocks wins in all six scheme and theme combinations | §3.4 |
| Emulated forced colours on the base controls (measured by the round-2 engineering review) | Pressed and unpressed chips compute the same background; a custom range slider disappears; a borderless button becomes bare text; an icon with `forced-color-adjust: none` keeps the author's colour | The forced-colours block for base controls (§3.10) |
| Layout shift from a script that adds text at `DOMContentLoaded` | Not measurable on `file://` (scripts run before the first paint); the same page scored 0.178 over HTTP | The layout-shift probe runs over `serve.js` (§8.7) |

Still to be verified on `file://` during integration (§11.1), and not relied on until then: a fragment-only
`history.replaceState` (the wizard, §4.3) and a download from a Blob URL (progress export, §6.2). If either
fails in a floor browser, the component keeps working without it: the wizard simply does not update the
address, and Export still offers "Copy".

### 0.4 Browser support

- **The floor** is every browser that passes the mustard test in `boot.js`, which requires
  `HTMLDialogElement.prototype.showModal`, `ResizeObserver`, `IntersectionObserver` and `inert`: Chrome and
  Edge 102, Samsung Internet 19, Safari 15.5 and Firefox 112, or later. iOS 15.8 is the last version for
  the iPhone 6s, 7 and first-generation SE, which are common second-hand phones, so Safari 15.5 is a real
  reader. A browser that fails the test gets the complete no-JS page instead of half-working widgets — the
  worst failure of progressive enhancement.
- **JavaScript** may use ES2022 syntax except class static blocks (Safari added them in 16.4), and only the
  built-in APIs that every floor browser has. Node accepts newer syntax and has newer APIs, so tests could
  pass while a widget throws on an older phone; `js/baseline` (§8.2) therefore rejects the RegExp `v` flag,
  duplicate named groups, `using`, decorators, the change-by-copy array methods (`toSorted` and others),
  `Object.groupBy`, `Promise.withResolvers`, the new `Set` methods, iterator helpers, `AbortSignal.timeout`,
  `requestIdleCallback`, `Intl.Segmenter` and the rest of the denylist in `canon.js` (Appendix B). A newer
  API is allowed only behind a feature test, marked on its line with `// baseline-ok: <reason>`. `boot.js`
  itself is ES5.
- **CSS** may use what every floor browser supports: cascade layers, `:is()` and `:where()`,
  `aspect-ratio`, `accent-color`, `clamp()`, logical properties, `:focus-visible`, `position: sticky`,
  `scroll-margin` and `scroll-padding`. `css/baseline` rejects nesting, `:has()`, `color-mix()`,
  `light-dark()`, range media syntax (`width >= …`), `subgrid`, `@property`, `@scope`, the individual
  transform properties and trigonometric functions. The viewport units `svh`, `lvh` and `dvh` and container
  query units are allowed only after a fallback declaration of the same property in the same rule.
- **An unknown selector drops the whole rule,** every selector in its list included. So `css/baseline` also
  rejects the pseudo-classes and pseudo-elements that floor browsers do not know — `:popover-open` (before
  Chrome 114, Safari 17 and Firefox 125, exactly the browsers that take the popover fallback), `:modal`
  (before Chrome 105 and Safari 15.6), `:open`, `::details-content`, `:user-valid`, `:user-invalid` and
  `:state()` — and components style such states through an attribute they set themselves (§5.5). In
  scripts, `matches()`, `closest()` and `querySelector()` throw a `SyntaxError` on the same selectors, so
  `js/baseline` rejects them in selector strings unless the line is feature-tested
  (`// baseline-ok: <reason>`). Vendor pseudo-elements (`::-webkit-slider-thumb`, `::-moz-range-thumb`)
  each go in a rule of their own for the same reason.
- **Container queries are an enhancement.** They arrived in Chrome 105, Safari 16 and Firefox 110, after the
  floor. Every `@container` rule uses `min-width` only, so the styles outside the rules are always the narrow
  layout: stacked widget controls, the compact figure shown and the large one hidden. A browser without
  container queries gets that usable narrow layout everywhere. They are deliberately not in the mustard
  test: CSS applies whatever the test decides, so the `min-width` rule is what protects those browsers, and
  failing them would only take away search, progress and quizzes.
- **Newer features appear only as harmless enhancements**, each with its fallback: the Popover API (§5.5),
  alternative text in CSS `content` (after a plain declaration, §3.12), `text-wrap: balance`,
  `overflow-anchor` (§9.3) and `forced-colors` media queries.
- A browser too old for cascade layers ignores the stylesheets and shows unstyled HTML; the text is still
  complete. We accept this.
- No polyfills, no external requests, ever.

### 0.5 Words used in this document

| Term | Meaning |
|---|---|
| **Framework** | Every shared file a page relies on: CSS, core JavaScript, components, widget toolkit, kit, data generators, templates, tooling |
| **WP** | Work package: one builder's slice of the framework build (§11) |
| **Frozen region** | Part of every page copied verbatim from `site/dev/template.html` by `tools/sync-frozen.js` |
| **Generated region / file** | Written only by `tools/build-data.js`; never edited by hand |
| **Owned region** | The part of a page its engineer writes: `<title>`, description, `<html>` attributes, page assets and the inside of `<main>` |
| **Contract** | The exact markup, behaviour and checks for one directive (§4) |
| **Scaffold** | `tools/new-page.js chapter <id>`: turns a lesson spec into a draft page (§8.5) |
| **Gallery** | A developer page in `site/dev/` that shows components in every state |
| **Golden page** | `site/dev/golden.html`: the scaffold's output for a spec that uses every directive, with a finished figure and interactive in place of placeholders; written only by `new-page.js golden` (§8.5) |
| **Scenario** | A JSON list of browser steps (focus, key, click, tap) and expectations, run in headless Chrome by `smoke.js --scenario` (§8.7) |
| **Enhanced / fallback** | `data-enhanced` marks what a component adds; `data-fallback` marks authored markup it replaces on screen (§4.0) |
| **Integrator** | The architect or a named delegate: maintains the registry, runs the generators after merges and the strict check before a release |

---

## 1. Directory layout and file ownership

### 1.1 Tree

```
site/                                   ← published by GitHub Pages (only this folder)
├── .nojekyll                           exists (hosting standard)
├── 404.html                            self-contained, inline CSS (WP1)
├── index.html                          home page (built later); generated region "contents"
├── index/                              home-page-only assets, e.g. the journey map (built later)
├── chapters/
│   ├── how-a-quad-flies.html           one page per chapter                   [chapter engineer]
│   └── how-a-quad-flies/               assets only this chapter uses          [chapter engineer]
│       ├── thrust-mixer.model.js       pure model: spec inputs, maths, messages, wording
│       ├── thrust-mixer.js             view: FPV.defineInteractive(…), drawing only
│       ├── how-a-quad-flies.css        optional; @layer chapter; every selector id-scoped
│       └── img/                        rare raster images (prefer SVG)
├── reference/                          built later, one engineer per page
│   ├── glossary.html                   generated region "glossary"
│   ├── sources.html                    generated region "bibliography"
│   ├── calculators.html                generated region "calculators"
│   ├── links.html                      "Recommended links"; generated region "links"
│   ├── questions.html                  "Your questions answered"
│   ├── roadmap.html                    "Your roadmap"
│   ├── about.html                      how to use the guide, method, disclaimers, privacy
│   └── <page>/                         page-only assets, if any
├── assets/
│   ├── css/      tokens · icons · base · layout · utilities · print            (WP1)
│   │             shell (WP2) · content (WP3) · learning (WP4) · widgets (WP5) · diagrams (WP6)
│   ├── js/
│   │   ├── core/        boot · fmt · fpv · progress · ui · dev                 (WP2)
│   │   ├── shell/       header · nav · page                                    (WP2)
│   │   ├── search/      search · search-core                                   (WP2)
│   │   ├── components/  terms · cites · asof · details · table · filter-list   (WP3)
│   │   │                quiz · flashcards · wizard · checklist · slides        (WP4)
│   │   ├── widgets/     values · controls · stage · svg · chart · interactive  (WP5)
│   │   └── kit/         kit · figures                                          (WP6)
│   ├── data/     chapters.js (integrator) · copy.js (WP7) · glossary.js · search-index.js · kit.js (generated)
│   └── img/      icon.svg, brand mark, contour artwork                         (WP1)
└── dev/                                developer pages: published, unlinked, noindex
    ├── components.html                 gallery index (lesson-spec-format.md links here)  (WP7)
    ├── golden.html     + golden/       scaffold output for the golden spec; finished model and view (WP7)
    ├── template.html                   the canonical shell; source of every frozen region (WP2)
    ├── foundations.html  + foundations/          type, colour, spacing, controls       (WP1)
    ├── shell.html        + shell/                header, navigation, search, settings  (WP2)
    ├── gallery-reading.html  + gallery-reading/                                         (WP3)
    ├── gallery-learning.html + gallery-learning/                                        (WP4)
    ├── gallery-widgets.html  + gallery-widgets/  two reference widgets                  (WP5)
    └── gallery-kit.html      + gallery-kit/      every kit part, both themes            (WP6)
tools/
├── check-site.js · test.js             CI entry points; names fixed by the hosting standard (WP7)
├── verify.js · new-page.js · build-data.js · sync-frozen.js · serve.js · smoke.js       (WP7)
├── kit.js                              illustration-kit command line                           (WP6)
├── research-digest.js · reddit.js · render.js · github.js · fetch · pdftext.swift · bin/ · ops/
│                                       existing research and operations tools; not part of the framework
│                                       (`tools/render.js`, the headless-Chrome page reader, is not `tools/lib/render.js`)
├── lib/          html · css · spec · render · check · site · regions · report · testing · canon · write (WP7)
├── check/
│   ├── rules/                          generic checker rules                                   (WP7)
│   └── components/   reading.js (WP3) · learning.js (WP4) · widgets.js (WP5) · figures.js (WP6)
├── scaffold/         inline.js · reading.js (WP3) · learning.js (WP4) · widgets.js (WP5) · figures.js (WP6)
├── gen/              contents.js · search-index.js (WP2) · glossary.js · bibliography.js · links.js · unsure.js (WP3)
│                     calculators.js (WP5) · kit.js (WP6)
├── kit/parts/*.svg                     illustration-kit sources                                (WP6)
└── tests/
    ├── design/ (WP1) · core/ · shell/ · search/ (WP2) · reading/ (WP3) · learning/ (WP4)
    ├── widgets/ (WP5) · kit/ (WP6) · tools/ (WP7; fixtures, the golden spec and its assets live here)
    ├── <area>/scenarios/*.json         browser scenarios for that area's galleries (§8.7), same owner
    └── chapters/<chapter-id>/          one test file per model; optional scenarios   [chapter engineer]
```

### 1.2 Three kinds of region

| Kind | What | Who edits | How it stays correct |
|---|---|---|---|
| **Owned** | `<title>`, the meta description, the `<html>` attributes, the page's own CSS and script tags, everything inside `<main>` | The page's engineer | Component contracts (§4) and the checker (§8.2) |
| **Frozen** | Head assets, skip link, SVG defs, header, the sidebar, the `<main>` start with the "How this guide works" note, the `<main>` end, pager and TOC containers, bottom bar, footer | Nobody by hand: `tools/sync-frozen.js` copies them from `site/dev/template.html` | `page/frozen` compares every frozen region byte for byte with the template (on the home page with its two adjustments: paths without `../`, and the note open, §2.2) |
| **Generated** | The home contents, glossary list, bibliography, calculator index, recommended-links and "If you're unsure" regions; `glossary.js`, `search-index.js`, `kit.js`; the `<main>` of `site/dev/golden.html` | Nobody by hand: `tools/build-data.js` writes the data and regions, `tools/new-page.js golden` the golden page | `build-data.js --check` and `new-page.js golden --check` (both run by the checker) fail if anything is stale or hand-edited |

Regions are delimited by comments that must not be edited:

```html
<!-- fpv:frozen:head v1 --> … <!-- /fpv:frozen:head -->
<!-- fpv:generated:glossary --> … <!-- /fpv:generated:glossary -->
```

### 1.3 Ownership

| Path | During the framework build | After the v1.0 freeze |
|---|---|---|
| `site/chapters/<id>.html`, `site/chapters/<id>/**`, `tools/tests/chapters/<id>/**` | — | That chapter's engineer, exclusively |
| `site/index.html`, `site/index/**` | — (built later) | The home-page engineer; the `contents` region only through `build-data.js` |
| `site/reference/<page>.html`, `site/reference/<page>/**` | — (built later) | That page's engineer; generated regions only through `build-data.js` |
| Framework files (§11.2 lists every path) | The owning work package | The architect, through change requests |
| `site/assets/data/chapters.js` | WP2 (seed) | The integrator |
| Generated files and regions | Their generator's work package owns the generator; nobody edits the output | Nobody edits the output |
| Frozen regions in every page | WP2, through `site/dev/template.html` | The architect, through `sync-frozen.js` |
| `teaching/**` (lesson specs, `teaching/glossary.md`) | Teachers | Teachers. Engineers report problems; they never edit specs |

### 1.4 Placement rules

- **The sibling-folder rule.** Every page `X.html` may have a sibling folder `X/` holding assets that only
  it uses. Nothing else may reference that folder, with one exception: a chapter page may load another
  chapter's `*.model.js` (models only, never views or CSS; the model stays owned by the chapter that
  introduced it, and the reusing chapter adds its own tests). Reference pages never embed a chapter's
  interactive: they link to it (`../chapters/<id>.html#<interactive-id>`), so interactive ids stay unique
  across the site and every widget is met in its teaching context. If three or more chapters need the same
  model, the architect may promote it to `site/assets/js/models/` as a framework file.
- **The depth rule.** Only `index.html` and `404.html` sit at the site root. Every other page sits exactly
  one folder deep (`chapters/`, `reference/`, `dev/`), so every non-home page uses the same relative
  prefix `../` and the template copies without edits. `<html data-root="../">` tells scripts how to build
  URLs (`""` on the home page).
- **What a page may load in its owned head slot:** files in its own folder; `../assets/data/kit.js` (when a
  widget uses the kit); the exceptions above. Nothing else — the checker enforces it (`page/owned-assets`).
- **Names:** every file and folder is lowercase kebab-case with one of the extensions `.html`, `.css`,
  `.js`, `.svg`, `.webp`, `.png`, `.jpg`. Paths must match the disk exactly, including case.

### 1.5 Identifiers

| Thing | Pattern | Example |
|---|---|---|
| `h2`/`h3` heading | `slug(text)`, then `-2`, `-3` for duplicates on the page | `thrust-in-one-picture` |
| Standard chapter sections | Fixed | `objectives`, `takeaways`, `for-you`, `check-your-understanding`, `sources` |
| Figure | `fig-` + spec id (never doubled) | `fig-four-forces` |
| Interactive, quiz, checklist, wizard, flashcards | The spec id, verbatim; unique across the whole site | `flight-time-calculator` |
| Wizard node | `<wizard-id>--<node>`, node kebab-cased | `do-i-need-permission--r-nano-green` |
| Go-deeper and nerd boxes | `deeper-<slug(title)>`, `nerd-<slug(title)>` | `deeper-why-props-spin-in-pairs` |
| Chapter source entry | `src-<n>` (n = number in the spec's Sources list) | `src-3` |
| Glossary entry (glossary page) | `term-<slug(term)>` | `term-kv` |
| Learner question (questions page) | `q-<n>`, n from `PROJECT.md` §3 | `q-5` |
| Compact figure variant | `<figure-id>-compact-title` for its `<title>`; every other id inside it starts with `<figure-id>-compact-` | `fig-drone-sizes-compact-title` |
| Bibliography entry | `source-<dossier>-<sid>`, lower case | `source-india-drone-rules-current-s3` |
| Part on the home page | `part-<letter>` | `part-b` |
| Model | Keyed by the id of the interactive it serves (the first one, if shared) | `FPV.models['flight-time-calculator']` |
| Ids created by JavaScript | `fpv-` + `FPV.dom.uid()` | `fpv-12` |

- **Reserved:** `main`, `site-nav`, `contents` (home page), and every id starting with `fpv-`. Owned
  content never uses the `fpv-` prefix.
- A heading that opens a block which has its own spec id (interactive, checklist, wizard, flashcards)
  carries no id of its own: link to the block id instead. The quiz heading always carries the fixed id
  `check-your-understanding` (`-2`, `-3` for further quizzes on the page), and a quick check's `h3` the id
  `quick-check` (`-2`, `-3` …; §4.3).
- `slug()` exists once, as `FPV.fmt.slug` in `site/assets/js/core/fmt.js`, and the Node tools load that
  same file (§5.7). Teachers' cross-links (`chapter:id#section-slug`) therefore use exactly the ids the
  pages have, and a renamed heading breaks loudly in the checker instead of silently in the browser.
- An id may start with a digit (`fmt.slug('2.4 GHz vs 5.8 GHz')` is `2-4-ghz-vs-5-8-ghz`). That is valid
  HTML but not a valid CSS selector, so code finds elements by id only with `getElementById` (or
  `FPV.dom.target()` for the URL fragment), never with `querySelector('#' + id)` or
  `querySelector(location.hash)`; `ban/js` rejects both (§5.9).

### 1.6 Changing shared files after v1.0

The framework is tagged `v1.0.0` at the end of integration (§11.1). After that, shared files change only
through **change requests**: an engineer describes the need, the proposed markup or API and an example
in their task report; they never patch around a missing feature with page CSS or page scripts. The
architect batches requests, updates code, galleries and this document (adding a line to the change log
at the end of §13), bumps `FPV.version` (semantic versioning) and, if the template changed, the frozen
region version (`v1` → `v2`), then runs `sync-frozen.js`, `build-data.js`, the tests and the checker, and
announces the change.

---

## 2. The page template

### 2.1 Chapter page skeleton (exact)

The canonical file is `site/dev/template.html` (WP2). `tools/new-page.js` copies it; `tools/sync-frozen.js`
keeps every page's frozen regions identical to it. Owned parts are shown with *illustrative* values.

```html
<!doctype html>
<html lang="en-IN" class="no-js" data-root="../" data-page="chapter" data-chapter="how-a-quad-flies" data-spec-hash="3f9a1c0b7e2d">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>How a Quadcopter Flies — Zero to FPV</title>
  <meta name="description" content="How four fixed propellers let a drone climb, pitch, roll and yaw.">
  <!-- fpv:frozen:head v1 -->
  <meta name="color-scheme" content="light dark">
  <link rel="icon" href="../assets/img/icon.svg" type="image/svg+xml">
  <script src="../assets/js/core/boot.js"></script>
  <link rel="stylesheet" href="../assets/css/tokens.css">
  <link rel="stylesheet" href="../assets/css/icons.css">
  <link rel="stylesheet" href="../assets/css/base.css">
  <link rel="stylesheet" href="../assets/css/layout.css">
  <link rel="stylesheet" href="../assets/css/shell.css">
  <link rel="stylesheet" href="../assets/css/content.css">
  <link rel="stylesheet" href="../assets/css/learning.css">
  <link rel="stylesheet" href="../assets/css/widgets.css">
  <link rel="stylesheet" href="../assets/css/diagrams.css">
  <link rel="stylesheet" href="../assets/css/utilities.css">
  <link rel="stylesheet" href="../assets/css/print.css" media="print">
  <script defer src="../assets/js/core/fmt.js"></script>
  <script defer src="../assets/js/core/fpv.js"></script>
  <script defer src="../assets/js/core/progress.js"></script>
  <script defer src="../assets/js/core/ui.js"></script>
  <script defer src="../assets/js/shell/header.js"></script>
  <script defer src="../assets/js/shell/nav.js"></script>
  <script defer src="../assets/js/shell/page.js"></script>
  <script defer src="../assets/js/search/search.js"></script>
  <script defer src="../assets/js/components/terms.js"></script>
  <script defer src="../assets/js/components/cites.js"></script>
  <script defer src="../assets/js/components/asof.js"></script>
  <script defer src="../assets/js/components/details.js"></script>
  <script defer src="../assets/js/components/table.js"></script>
  <script defer src="../assets/js/components/filter-list.js"></script>
  <script defer src="../assets/js/components/quiz.js"></script>
  <script defer src="../assets/js/components/flashcards.js"></script>
  <script defer src="../assets/js/components/wizard.js"></script>
  <script defer src="../assets/js/components/checklist.js"></script>
  <script defer src="../assets/js/components/slides.js"></script>
  <script defer src="../assets/js/widgets/values.js"></script>
  <script defer src="../assets/js/widgets/controls.js"></script>
  <script defer src="../assets/js/widgets/stage.js"></script>
  <script defer src="../assets/js/widgets/svg.js"></script>
  <script defer src="../assets/js/widgets/chart.js"></script>
  <script defer src="../assets/js/widgets/interactive.js"></script>
  <script defer src="../assets/js/kit/kit.js"></script>
  <script defer src="../assets/js/kit/figures.js"></script>
  <script defer src="../assets/data/chapters.js"></script>
  <script defer src="../assets/data/copy.js"></script>
  <script defer src="../assets/data/glossary.js"></script>
  <!-- /fpv:frozen:head -->
  <!-- Page-owned assets (§1.4): CSS, then kit data if used, then models, then views. -->
  <link rel="stylesheet" href="how-a-quad-flies/how-a-quad-flies.css">
  <script defer src="../assets/data/kit.js"></script>
  <script defer src="how-a-quad-flies/thrust-mixer.model.js"></script>
  <script defer src="how-a-quad-flies/thrust-mixer.js"></script>
</head>
<body>
  <!-- fpv:frozen:top v1 -->
  <a class="skip-link" href="#main">Skip to main content</a>
  <svg class="svg-defs" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <!-- Arrowheads, one per role (§7.5). Use them as attributes: marker-end="url(#fpv-arrow-force)". -->
      <marker id="fpv-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--ink" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-ink-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--ink-2" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--accent" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-force" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--force" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-air" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--air" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-power" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--power" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-signal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--signal" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-good" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--good" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--bad" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--warn" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-journey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--journey" d="M0 0 L10 5 L0 10 Z"/></marker>
      <!-- Dimension lines: marker-start="url(#fpv-dim-start)" marker-end="url(#fpv-dim-end)". -->
      <marker id="fpv-dim-start" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--ink-2" d="M10 0 L0 5 L10 10 Z"/></marker>
      <marker id="fpv-dim-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="fpv-marker fpv-marker--ink-2" d="M0 0 L10 5 L0 10 Z"/></marker>
      <!-- Patterns, used as fill="url(#fpv-hatch-bad)" and so on. -->
      <pattern id="fpv-hatch-ink" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="fpv-pattern fpv-pattern--ink-2" width="2" height="8"/></pattern>
      <pattern id="fpv-hatch-bad" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="fpv-pattern fpv-pattern--bad" width="2" height="8"/></pattern>
      <pattern id="fpv-hatch-warn" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect class="fpv-pattern fpv-pattern--warn" width="2" height="8"/></pattern>
      <pattern id="fpv-dots-ink" width="8" height="8" patternUnits="userSpaceOnUse"><circle class="fpv-pattern fpv-pattern--ink-2" cx="4" cy="4" r="1.5"/></pattern>
    </defs>
  </svg>
  <header class="site-header">
    <div class="site-header__bar">
      <button class="icon-btn site-header__menu" type="button" data-component="nav-menu" aria-haspopup="dialog" hidden>
        <span class="icon" data-icon="menu" aria-hidden="true"></span><span class="icon-btn__label">Chapters</span>
      </button>
      <a class="brand" href="../index.html">
        <span class="icon brand__mark" data-icon="brand" aria-hidden="true"></span>
        <span class="brand__name">Zero to FPV</span> <span class="brand__edition">India edition</span>
      </a>
      <div class="site-header__tools">
        <a class="site-header__link" href="../reference/glossary.html">Glossary</a>
        <button class="icon-btn site-header__toc" type="button" data-component="toc-button" aria-haspopup="dialog" hidden>
          <span class="icon" data-icon="toc" aria-hidden="true"></span><span class="icon-btn__label">On this page</span>
        </button>
        <button class="icon-btn" type="button" data-component="search" aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" hidden>
          <span class="icon" data-icon="search" aria-hidden="true"></span><span class="icon-btn__label">Search</span>
        </button>
        <button class="icon-btn" type="button" data-component="theme-toggle" aria-pressed="false" hidden>
          <span class="icon" data-icon="moon" aria-hidden="true"></span><span class="icon-btn__label">Dark theme</span>
        </button>
        <button class="icon-btn" type="button" data-component="settings" aria-haspopup="dialog" hidden>
          <span class="icon" data-icon="settings" aria-hidden="true"></span><span class="icon-btn__label">Settings</span>
        </button>
      </div>
    </div>
    <div class="reading-progress" data-component="reading-progress" aria-hidden="true" hidden><span class="reading-progress__bar"></span></div>
  </header>
  <div class="page">
    <nav class="site-nav" id="site-nav" aria-label="Chapters" data-component="site-nav">
      <p class="site-nav__fallback"><a href="../index.html#contents">All chapters</a></p>
    </nav>
    <div class="page__main">
      <main id="main" class="main" tabindex="-1" data-component="terms cites asof details figures xrefs">
        <details class="intro" data-component="intro" data-search="skip">
          <summary class="intro__summary">New here? How this guide works</summary>
          <ul class="intro__list">
            <li>A word with a dotted underline opens a short definition. A number in brackets, like [3], opens its source.</li>
            <li>Teal marks things you can try: buttons, sliders and calculators. Marigold marks your journey and your progress.</li>
            <li>When you finish a chapter, press “Mark this chapter as complete”.</li>
            <li>Your progress is saved only in this browser. Reading on another device? Move your progress in Settings → Your progress.</li>
          </ul>
          <p class="intro__foot"><button class="btn btn--quiet intro__close" type="button" hidden>Got it</button></p>
        </details>
  <!-- /fpv:frozen:top -->

        <header class="chapter-head" data-component="chapter-head">
          <p class="chapter-head__part"><a href="../index.html#part-b">Part B · How drones fly</a></p>
          <div class="chapter-head__number"></div>
          <h1>How a Quadcopter Flies</h1>
          <p class="chapter-head__meta"><span>12 min read</span> <span>14 min of video in this lesson</span> <span>Read first: <a href="what-is-fpv.html">What Is FPV?</a></span></p>
          <details class="chapter-head__answers">
            <summary>Answers your questions</summary>
            <ul>
              <li><a href="../reference/questions.html#q-10">What basics do I need to read up on and understand — aerodynamics? voltage? energy?</a></li>
            </ul>
          </details>
          <div class="chapter-head__actions" data-slides="5"></div>
        </header>

        <!-- OWNED: the chapter, in spec order (§4, §10), ending with the Sources block. -->

  <!-- fpv:frozen:bottom v1 -->
      </main>
      <div class="pager" data-component="pager"></div>
    </div>
    <div class="page__toc" data-component="toc"></div>
  </div>
  <div class="bottom-bar" data-component="bottom-bar"></div>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <p class="site-footer__about"><strong>Zero to FPV — India edition</strong> is an independent, beginner-first field guide. No ads, no affiliate links, no tracking.</p>
      <nav class="site-footer__nav" aria-label="Footer">
        <ul>
          <li><a href="../index.html#contents">All chapters</a></li>
          <li><a href="../reference/questions.html">Your questions answered</a></li>
          <li><a href="../reference/roadmap.html">Your roadmap</a></li>
          <li><a href="../reference/calculators.html">Calculators</a></li>
          <li><a href="../reference/links.html">Recommended links</a></li>
          <li><a href="../reference/glossary.html">Glossary</a></li>
          <li><a href="../reference/sources.html">All sources</a></li>
          <li><a href="../reference/about.html">About and help</a></li>
        </ul>
      </nav>
      <p class="site-footer__note">Facts carry “as of” dates because rules and prices change. This guide is educational, not legal advice.</p>
      <p class="site-footer__privacy">Your progress and settings are stored only in this browser.</p>
    </div>
  </footer>
  <!-- /fpv:frozen:bottom -->
</body>
</html>
```

### 2.2 Notes on the skeleton

- **`<html>` attributes** (owned, validated): `lang="en-IN"`; `class="no-js"` (`boot.js` swaps it for
  `js`); `data-root` (`""` on the home page, `"../"` elsewhere); `data-page` ∈ `home`, `chapter`,
  `reference`, `dev`; on chapter pages `data-chapter` (equals the file name) and `data-spec-hash` (written
  by the scaffold: the first 12 hex digits of the SHA-256 of the spec file, used by `spec/drift`).
- **`<title>`** is the `<h1>` text followed by " — Zero to FPV"; the home page uses "Zero to FPV — India
  edition". The **description** is one plain sentence of 50–160 characters.
- **Viewport.** `viewport-fit=cover` extends the hosting standard's required content so that
  `env(safe-area-inset-*)` works for the bottom bar on notched phones. Zoom is never disabled; the checker
  rejects `maximum-scale` and `user-scalable=no`.
- **JavaScript-only controls are authored with `hidden`.** Their component reveals them with
  `FPV.dom.reveal()` (which also marks them `data-enhanced`) only after a successful initialisation. Without
  JavaScript, in a browser that fails the mustard test, or when a component throws, the reader never meets a
  dead button. `base.css` therefore contains `[hidden] { display: none !important; }`. Components never
  use `hidden` to hide *authored content*: they mark it `data-fallback` instead (§4.0), so print can show it.
- **Containers that only JavaScript fills** (`.pager`, `.page__toc`, `.bottom-bar`, `.chapter-head__number`,
  `.chapter-head__actions`) are `<div>`s. The component creates any `<nav>` inside, so readers without JavaScript never meet an empty
  landmark.
- **Landmarks:** one `banner` (the site header), one `main`, one `contentinfo`; navigation landmarks
  "Chapters" (sidebar or drawer) and "Footer", plus "On this page", "Chapter" (pager) and "Quick
  navigation" (bottom bar) created by scripts. Blocks inside `<main>` never create landmarks (§4.0).
- **`<main tabindex="-1">`** lets the skip link move focus reliably; the outline is suppressed only for
  programmatic focus (`.main:focus:not(:focus-visible) { outline: none; }`).
- **The defs SVG** is hidden with zero size — `width="0" height="0"` attributes, so it stays invisible even
  when the stylesheets fail or are ignored, plus `position: absolute; overflow: hidden` in CSS — never
  `display: none`, which can stop markers and patterns from rendering.
- **"How this guide works"** (`details.intro`, §4.4) is part of the frozen top region. CSS shows it only
  while `<html>` carries `data-intro`, which `boot.js` sets before first paint — only on the home page and
  chapter pages, only when the scripts will run, and only until the note retires: when the reader presses
  "Got it", after three pages have shown it, or once any chapter is complete (§2.6). On chapter pages it is
  a closed disclosure, one line ("New here? How this guide works"), so the hook still starts in the first
  phone screen (§4.3); on the home page, where most readers start, `sync-frozen.js` writes it with `open`, so
  the four lines show in full (the home page's second adjustment, after its paths). The "Got it" row is
  reserved before first paint (`[data-intro] .intro__foot { min-height: var(--target); }`), so revealing the
  button shifts nothing. Readers without JavaScript keep the footer's "About and help" link.
- **The search shortcut** is Ctrl+K or ⌘K. There are no single-character shortcuts (WCAG 2.1.4).
- **Links to pages that do not exist yet** (the home page and reference pages while they are being built,
  chapters still `planned`) are allowed while the registry says `planned` (§6.1): the checker warns
  instead of failing, `--strict` fails, and with JavaScript the `xrefs` component marks them "Coming
  soon" instead of letting them 404.

### 2.3 Other page kinds

| Kind | `data-page` | Differences from the chapter skeleton |
|---|---|---|
| Home (`site/index.html`) | `home` | `data-root=""` and paths without `../` (`sync-frozen.js` rewrites them); title "Zero to FPV — India edition"; `<main>` holds a hero, the progress summary, `<h2 id="contents">All chapters</h2>` followed by the generated region `contents` (§6.6), and quick links. Page-owned assets go in `site/index/` |
| Reference (`site/reference/*.html`) | `reference` | `<main>` starts with a page head (§4.2) instead of a chapter head. The glossary, sources, calculators and recommended-links pages contain one generated region each (§6.7). "Your questions answered" lists the learner's questions in the clean wording of `PROJECT.md` §3, never the wording of the original messages, each as an `h2` with the id `q-<n>`; the checker verifies this (`text/learner-questions`). Reference pages link to interactives; they never embed them (§1.4) |
| Developer (`site/dev/*.html`) | `dev` | The owned head adds `<meta name="robots" content="noindex">`; `<main>` starts with `<p class="dev-banner">Developer page — not part of the guide.</p>`; demo data may be loaded from the page's own folder. The checker applies structural rules only. `node tools/new-page.js dev <name>` creates one with current frozen regions |
| Not found (`site/404.html`) | — | Self-contained: inline CSS using the same colours and fonts, a friendly message, a link home computed by a tiny inline script from `location.pathname` (below), and a plain `<a href="/">` fallback for readers without JavaScript. The only page allowed inline `<style>`, an inline `<script>` and a root-absolute link |

The 404 page cannot know where the guide starts, so it derives the base from the missing path: everything
before the first `/chapters/`, `/reference/`, `/dev/`, `/assets/` or `/index/` segment; failing that, the
first folder of a path that has one (a GitHub Pages project site, `/<repo>/`, or `serve.js`'s `/site/`);
otherwise `/` (a user site or a custom domain). This was checked in Node against eleven sample paths:

```js
// site/404.html (inline, ES5) — owner: WP1. Rewrites the plain fallback link <a id="home" href="/">.
var m = /^(.*?\/)(?:chapters|reference|dev|assets|index)\//.exec(location.pathname);
var parts = location.pathname.split('/').filter(Boolean);
var base = m ? m[1] : (parts.length > 1 ? '/' + parts[0] + '/' : '/');
document.getElementById('home').setAttribute('href', base + 'index.html');
```

`tools/serve.js` answers a miss under `/site/` with `site/404.html` and status 404, as GitHub Pages does, so
the page can be tested locally.

### 2.4 CSS include order and cascade layers

Pages link the framework stylesheets in the fixed order shown in §2.1. The **first line of `tokens.css`**
declares the layer order once:

```css
@layer tokens, base, layout, shell, components, diagrams, chapter, utilities;
```

| File | Layer | Owner |
|---|---|---|
| `tokens.css`, `icons.css` | `tokens` | WP1 |
| `base.css` (reset, typography, prose, links, forms, base controls, focus) | `base` | WP1 |
| `layout.css` (page grid, content widths, `.l-wide`, `.l-full`, `.duo`) | `layout` | WP1 |
| `shell.css` (header, sidebar, drawer, TOC, pager, bottom bar, footer, chapter and page heads, popovers, dialogs, search, settings) | `shell` | WP2 |
| `content.css`, `learning.css`, `widgets.css` | `components` | WP3, WP4, WP5 |
| `diagrams.css` | `diagrams` | WP6 |
| A page's own CSS | `chapter` | The page's engineer |
| `utilities.css` (`.visually-hidden`, `.nowrap`, `.num` …, and the screen-only `[data-fallback]` rule of §4.0) | `utilities` | WP1 |
| `print.css` (generic print interface, §9.4) | **unlayered**, `media="print"` | WP1 |

Every framework file wraps all its rules in its layer (`@layer components { … }`); the checker verifies
this. Layers end specificity wars between files written by different builders: a widget's chapter CSS can
adjust its own internals without `!important`, utilities always win, and unlayered print rules beat
everything when printing.

### 2.5 JavaScript include order, and why it cannot go wrong

1. `core/boot.js` is the only blocking script. It runs before first paint: it creates `window.FPV` with its
   two registration functions, runs the mustard test, swaps `no-js` for `js`, applies saved reading
   preferences (theme, text size, font, motion) so there is no flash of the wrong theme, and sets the two
   layout hints `data-intro` and `data-resume` (§2.6) so nothing shifts later.
2. Every other script is `defer`: downloaded in parallel, run in document order after parsing and before
   `DOMContentLoaded`.
3. **The load-time purity rule.** At load, a file only *defines* things: `FPV.register(…)`,
   `FPV.defineInteractive(…)`, `FPV.models[…] = …`, `FPV.data.… = …`, `FPV.ui.<its own member> = …`,
   helper functions. **At load a file reads nothing but `FPV` itself and the members `boot.js` creates, and
   adds only its own members.** It never reads a member another file defines — not even to destructure
   `FPV.dom` into local names — and never touches the DOM, storage or timers. Other files' members are read
   inside `init`, `draw`, event handlers and helper functions, which run after `DOMContentLoaded` (or, in
   Node, when a test calls them). The only exceptions are `boot.js` and one guarded line in `core/fpv.js`
   that schedules `FPV.init`. Consequently the order of deferred framework files affects readability only,
   never correctness, and every file loads in Node on its own. `globals.test.js` enforces this by loading
   each script alone and the whole list in reverse order (§5.7).
4. Page-owned scripts follow the frozen block in this order: `../assets/data/kit.js` (only if a widget
   uses the kit), then models (`*.model.js`), then views.
5. **Never** use `async`, `type="module"`, inline `<script>` blocks (except in `404.html`), inline
   event-handler attributes, or `document.readyState` checks (deferred scripts run while `readyState` is
   already `interactive`, so such a check would initialise components before later scripts register).
6. **Lazy assets** are loaded with `FPV.load(path)`, which inserts a classic `<script>` and returns a
   promise (§5.4): `search/search-core.js` and `data/search-index.js` on the first search, `core/dev.js` in
   debug mode. The path is always a string literal, so the asset rules can check it (§8.2).

### 2.6 `boot.js` (complete)

```js
/* assets/js/core/boot.js — owner: WP2. Synchronous, first script in <head>. ES5 only; keep it under 2.5 KB. */
(function (w, d) {
  'use strict';
  var html = d.documentElement;
  var FPV = w.FPV = {
    version: '1.0.0',
    root: html.getAttribute('data-root') || '',
    data: {}, components: {}, interactives: {}, models: {}, ui: {}
  };
  FPV.register = function (name, def) {
    if (FPV.components[name]) throw new Error('FPV: component "' + name + '" is registered twice');
    FPV.components[name] = def;
  };
  FPV.defineInteractive = function (id, def) {
    if (FPV.interactives[id]) throw new Error('FPV: interactive "' + id + '" is defined twice');
    FPV.interactives[id] = def;
  };
  // Cut the mustard: without these, keep the complete no-JS page (no half-working widgets).
  FPV.ok = !!(w.HTMLDialogElement && w.HTMLDialogElement.prototype.showModal && w.ResizeObserver &&
    w.IntersectionObserver && w.HTMLElement && 'inert' in w.HTMLElement.prototype);
  if (FPV.ok) html.className = html.className.replace(/\bno-js\b/, 'js');
  try {
    var s = w.localStorage;
    var p = JSON.parse(s.getItem('fpv:v1:prefs')) || {};
    if (p.theme === 'light' || p.theme === 'dark') html.setAttribute('data-theme', p.theme);
    if (p.text === 'l' || p.text === 'xl') html.setAttribute('data-text', p.text);
    if (p.font === 'sans') html.setAttribute('data-font', 'sans');
    if (p.motion === 'reduce' || p.motion === 'allow') html.setAttribute('data-motion', p.motion);
    // Layout hints (§2.2, §4.2), only when the scripts will run.
    var kind = html.getAttribute('data-page'), id = html.getAttribute('data-chapter');
    var cs = FPV.ok ? (JSON.parse(s.getItem('fpv:v1:progress')) || {}).chapters || {} : {};
    var k, done = false;
    for (k in cs) if (cs[k] && cs[k].done) done = true;
    // The note retires when dismissed, after three pages that showed it, or once any chapter is complete.
    if (FPV.ok && p.intro !== 'done' && !(p.introSeen >= 3) && !done && (kind === 'home' || kind === 'chapter')) html.setAttribute('data-intro', '');
    var c = id && cs[id];
    if (c && (c.section || c.done)) html.setAttribute('data-resume', '');
  } catch (e) { /* storage blocked or unreadable: follow the device settings */ }
}(window, document));
```

`data-intro` shows "How this guide works" (§4.4); the `intro` component adds one to `prefs.introSeen` on
every page that shows it. `data-resume` reserves the chapter head's action row when the reader has read
part of this chapter ("Continue where you left off") or finished it (its completion date and due
flashcards, §4.2). Version 1.1 of this file (2,036 bytes), together with the lifecycle in §5.2, was run in headless
Chrome: components registered by a script loaded *before* `fpv.js` initialised correctly; a throwing
component on an element shared with another component was recorded in `data-failed` while the other
component still initialised and the authored fallback stayed visible; a lazy component stayed untouched
until scrolled near; a `hidden` control appeared only after its successful initialisation; and the hints
followed the saved preferences and progress. This version (2,278 bytes) was run in Node with stub `window`
and `document` objects for thirteen cases: a first visit on a chapter and on the home page sets `js` and
`data-intro`; `introSeen` of 2 still shows the note and 3 retires it; a completed chapter anywhere retires
it; a dismissed note with a dark theme sets only `data-theme`; a returning reader in mid-chapter and a
reader of a finished chapter get `data-resume`; a reference page, blocked storage and corrupt progress set
no hint; a browser that fails the mustard test keeps `no-js`. When storage is blocked or the progress data is corrupt,
neither hint is set: the note stays hidden rather than reappearing on every page, and no row is reserved.

### 2.7 Shell behaviour by device

| Element | Phone (< 48em) | Tablet and small laptop (48–80em) | Desktop (≥ 80em) | Without JavaScript |
|---|---|---|---|---|
| Header | Menu, brand, search, theme, settings as icon buttons (labels visually hidden); scrolls away with the page | Sticky when the viewport is at least 36em tall; the "Glossary" link; "Chapters" (below 64em) and "On this page" (chapter pages) keep visible labels, the other buttons show visible labels from 64em | Sticky; no menu button (the sidebar is visible); labels visible | Brand, plus the "Glossary" link from 48em |
| Chapter list | Drawer (`<dialog>`) from the menu button or the bottom bar | Drawer from the menu button below 64em; sticky left sidebar (`--nav-w`) from 64em | Sticky left sidebar, parts as `<details>`, the current part open | The "All chapters" link (shown as a slim bar on every width) |
| On this page | The bottom bar's button, labelled with the position ("3 of 7"), opens a bottom sheet listing the `h2` sections with the current one marked | The header's "On this page" button opens the same list as a sheet | Sticky right rail (`--toc-w`) with scroll spy | Not shown; the headings remain |
| Bottom bar | Chapters · On this page (with the position) · Search · Next; hides while scrolling down; returns after 48 px of upward scrolling, at the end of the page and whenever focus is inside it; padded by `env(safe-area-inset-bottom)` | — | — | Not shown |
| Pager | Full-width previous and next buttons, at least 56 px tall, after `<main>` | Same | Same | The spec's "Up next" card remains |
| Reading progress | A 3 px marigold line fixed to the top edge of the viewport, so it stays visible after the header scrolls away (decorative) | Same, above the sticky header | Same | Not shown |

On every width, mid-chapter, the reader can see where they are and open the section list with one tap;
WP2's scenarios check this at 360, 768 and 1,024 px (§11.2).

---

## 3. Design system

### 3.1 Visual direction: a field guide you can take outdoors

The site should feel like a well-made **naturalist's field guide crossed with a pilot's kneeboard**: calm,
precise, generous with drawings, honest about danger — with a wink to the on-screen display an FPV pilot
sees in the goggles.

- **Paper and ink.** Warm off-white paper (`#FAF7F0`) and near-black ink (`#1B2129`), thin rules and plenty
  of white space. It reads like a printed book, not an app or a gaming site.
- **Plates.** Figures and widgets sit on white plates with hairline borders and short captions, like the
  illustration plates of a field guide, all drawn in one technical-illustration hand (§7).
- **A reading face and a working face.** Long-form text is set in the system serif (Charter, Sitka or
  Cambria, Noto Serif): comfortable for long chapters and book-like. Headings, labels, controls and
  diagram text use the system sans-serif for clarity. Readouts use monospace with tabular figures, like
  telemetry in the goggles.
- **One colour for "you can touch this".** Deep lake teal marks everything interactive: buttons, sliders,
  selected chips, and in diagrams the quantity the learner is changing. Learners quickly learn that teal
  means "try me". Links are a related deep blue-teal and always underlined.
- **One colour for "your journey".** Marigold — the colour of props, high-visibility gear and Indian
  marigolds — marks progress, position and the learner's own path: the reading-progress line, completed
  chapters, the current chapter in the sidebar, part kickers, the trail on the home page, "What this means
  for you" and the "On your journey" callout. Teal is never used on a block that cannot be touched.
- **Warm colours are reserved for caution.** Amber and red appear only in warnings, safety notes and
  "not allowed" diagram roles, always with a text label, so safety content is unmistakable and never
  confused with a button.
- **Field-guide labels.** Small, letter-spaced uppercase kickers ("PART B · HOW DRONES FLY", "INTERACTIVE",
  "SAFETY").
- **A quiet landscape motif.** Faint topographic contour lines appear only in the home hero and part
  openers — never behind body text, never in print or forced-colours mode.
- **Night flight.** The dark theme is a deep blue-black with soft off-white ink and brighter teal and
  marigold, like flying at dusk with the display glowing. Diagrams re-colour through role tokens, so no
  figure needs a dark version.
- **No** stock photography, neon gradients, glassmorphism or hype.

**Why this suits our learner.** They arrive new, confused and wary of jargon, so the interface stays quiet
and predictable and lowers cognitive load. Trust matters more than excitement, so the look borrows from
reference books rather than gadget stores, and citations and "as of" dates are visible. Safety and legal
content must be unmistakable, so semantic colours are reserved for it and always carry a word. Numbers
(₹, grams, minutes) drive their decisions, so numbers get tabular, scannable treatment. The trail and the
mountains keep the dream — a first scenic flight — in view without distracting from the text, and the
same page works on a phone in a hostel and on a laptop at home.

### 3.2 Colour tokens

Colours are custom properties in `tokens.css`; colour literals appear nowhere else in the framework CSS
(the checker enforces it). Every ratio below was computed with the WCAG 2.x formula while this document
was written, and `tools/tests/design/tokens.test.js` (WP1) recomputes all of them from `tokens.css` so
they cannot regress. "Worst" is the lowest ratio over `--c-bg`, `--c-surface` and `--c-surface-2`.

| Token | Light | Dark | Role | Worst ratio, light / dark | Needed |
|---|---|---|---|---|---|
| `--c-bg` | `#FAF7F0` | `#0F151C` | Page paper | — | — |
| `--c-surface` | `#FFFFFF` | `#16202A` | Plates, cards, dialogs, figures | — | — |
| `--c-surface-2` | `#F2EDE3` | `#1D2833` | Sunken areas: table heads, code, wells, sidebar | — | — |
| `--c-text` | `#1B2129` | `#E6EBF1` | Body text | 13.89 / 12.48 | 7 (we aim for AAA) |
| `--c-text-2` | `#4A5361` | `#A9B4C2` | Captions, metadata, secondary text | 6.66 / 7.12 | 4.5 |
| `--c-link` | `#0A5C7C` | `#7CC8E8` | Links (always underlined in prose) | 6.35 / 8.04 | 4.5 |
| `--c-link-visited` | `#6B3F8C` | `#C3A6E8` | Visited links | 6.63 / 7.08 | 4.5 |
| `--c-accent` | `#0E6B6B` | `#46B9B1` | Interactive: buttons, slider fill, selected state | 5.40 / 6.29 | 3 (UI) |
| `--c-accent-hover` | `#0B5A5A` | `#5FC9C1` | Hover and pressed accent | — | — |
| `--c-on-accent` | `#FFFFFF` | `#0A1414` | Text on accent fills | 6.30 / 7.87 on accent; 8.00 / 9.45 on hover | 4.5 |
| `--c-accent-soft` | `#DDEEEB` | `#173431` | Selected chips (with a check icon and an accent border, §3.10), text selection | text on it 13.50 / 11.14 | 7 |
| `--c-accent-ink` | `#0B5858` | `#7FD6CF` | Accent-coloured text | 7.06 / 8.85 | 4.5 |
| `--c-journey` | `#C2620A` | `#F39A3C` | Marigold: progress, trail, current position (graphics) | 3.57 / 6.77 | 3 (graphics) |
| `--c-journey-ink` | `#9A4A00` | `#F7B266` | Marigold text (kickers, "Completed") | 5.37 / 8.20 | 4.5 |
| `--c-focus` | `#1F5FD1` | `#8AB4FF` | Focus ring: 3 px, offset 2 px | 4.98 / 7.16 | 3 |
| `--c-border` | `#DDD5C7` | `#2A3744` | Decorative hairlines only | decorative | — |
| `--c-border-strong` | `#857C6D` | `#6F7F92` | Form-control and panel outlines | 3.53 / 3.65 | 3 (UI) |
| `--c-mark` | `#FFE8A3` | `#5C4A12` | Search-match highlight (text on it) | text on it 13.37 / 7.17 | 7 |
| `--c-scrim` | `rgb(27 33 41 / 0.5)` | `rgb(0 0 0 / 0.6)` | The backdrop behind dialogs, sheets and the drawer | decorative | — |

The focus ring sits 2 px outside the element on the page background, so it stays visible on teal buttons.

### 3.3 Callout colours

Each callout type has an **ink** (`--co-<type>-ink`: label, icon), a **tint** (`--co-<type>-bg`) and a
**line** (`--co-<type>-line`: the 4 px stripe on the inline-start edge). Body text inside callouts stays
`--c-text`, links stay `--c-link`. The type is never conveyed by colour alone: every callout has a visible
text label and an icon. The `journey` callout's stripe is dashed, like the trail on the home page, which
also keeps it apart from the orange of `india`; its tint is a warm neutral rather than amber, so it can never
read as a warning. `money` is olive, not the interactive teal, because teal is kept for things that can be
touched (§3.1).

| Type | Label | Light ink / tint / line | Dark ink / tint / line |
|---|---|---|---|
| `unsure` | If you’re unsure | `#363E9C` / `#EEEFFB` / `#6670CC` | `#B9BEFF` / `#1C1F3A` / `#7C85E6` |
| `journey` | On your journey | `#9A4A00` / `#F0EEE8` / `#C2620A` (dashed) | `#F7B266` / `#25231F` / `#F39A3C` (dashed) |
| `note` | Note | `#1D4F8C` / `#EAF1FA` / `#4F7FC0` | `#A8C8F2` / `#152235` / `#5C8FD6` |
| `tip` | Tip | `#1F6B3A` / `#E8F4EC` / `#3E8E5A` | `#86D4A2` / `#13271B` / `#3FA862` |
| `warning` | Warning | `#8A4B00` / `#FDF1DE` / `#B06E00` | `#F3C26B` / `#2A2111` / `#D99B2B` |
| `safety` | Safety | `#A3231B` / `#FCEAE8` / `#D2453D` | `#FF9C93` / `#2C1616` / `#E0574E` |
| `legal` | Legal | `#5432A0` / `#F1ECFA` / `#8466C4` | `#C3AEFF` / `#221B35` / `#9479D6` |
| `money` | Money | `#55600A` / `#F1F3DF` / `#7E8A1E` | `#D2DB8A` / `#22260F` / `#A3AE3A` |
| `india` | In India | `#A34100` / `#FEEEE2` / `#C95F0C` | `#FFB37A` / `#2C1D12` / `#E8843A` |
| `asof` | Time-sensitive | `#3F4C5C` / `#EEF1F4` / `#7D8A99` | `#BCC6D2` / `#1C2128` / `#7F8B99` |
| `community` | From the community | `#8C2F6C` / `#F9ECF4` / `#C2508F` | `#F09CCB` / `#2A1824` / `#D0629F` |

Measured contrast (light / dark), all thresholds met:

| Type | Ink on tint (≥ 4.5) | Text on tint (≥ 7) | Secondary text on tint (≥ 4.5) | Link on tint (≥ 4.5) | Line on tint (≥ 3) |
|---|---|---|---|---|---|
| note | 7.24 / 9.30 | 14.24 / 13.35 | 6.83 / 7.62 | 6.51 / 8.60 | 3.60 / 4.84 |
| tip | 5.77 / 8.96 | 14.34 / 13.13 | 6.88 / 7.49 | 6.56 / 8.46 | 3.56 / 5.24 |
| warning | 6.09 / 9.62 | 14.51 / 13.23 | 6.97 / 7.55 | 6.64 / 8.52 | 3.71 / 6.55 |
| safety | 6.42 / 8.45 | 13.94 / 14.20 | 6.69 / 8.10 | 6.38 / 9.15 | 3.88 / 4.57 |
| legal | 7.74 / 8.48 | 13.98 / 13.73 | 6.71 / 7.83 | 6.39 / 8.84 | 3.87 / 4.67 |
| money | 6.08 / 10.53 | 14.37 / 12.96 | 6.90 / 7.39 | 6.57 / 8.35 | 3.36 / 6.41 |
| india | 5.60 / 9.28 | 14.31 / 13.56 | 6.86 / 7.74 | 6.54 / 8.74 | 3.62 / 6.03 |
| asof | 7.72 / 9.36 | 14.29 / 13.50 | 6.86 / 7.70 | 6.53 / 8.70 | 3.10 / 4.67 |
| community | 6.69 / 8.23 | 14.14 / 13.96 | 6.79 / 7.97 | 6.47 / 8.99 | 3.79 / 4.73 |
| unsure | 7.90 / 9.09 | 14.18 / 13.41 | 6.80 / 7.65 | 6.48 / 8.64 | 3.86 / 4.86 |
| journey | 5.40 / 8.60 | 13.96 / 13.08 | 6.70 / 7.46 | 6.38 / 8.43 | 3.59 / 7.09 |

The `unsure`, `journey` and `money` rows were computed with the same formula, which reproduces every other
row exactly; their visited links (≥ 6.67 / 7.35) and focus rings (≥ 5.01 / 7.43) on the tint also pass.

**Distinct colours, not only contrast.** A colour code teaches only if it holds, so `tokens.test.js` also
measures colour differences (CIEDE2000, ΔE) in both themes. These pass with the values above (lowest value
in brackets, light / dark):

- every callout tint differs from `--c-accent-soft` by ΔE ≥ 3 (`tip` 3.08 / 6.67), and every callout ink and
  line from `--c-accent`, `--c-accent-hover` and `--c-accent-ink` by ΔE ≥ 10 (17.6 / 13.9), so no callout
  looks like a control;
- the tints of `warning` and `safety` differ from every other callout tint by ΔE ≥ 4 (4.24 / 5.59), so a
  real warning keeps standing out;
- every pair of strong diagram roles (`accent`, `force`, `air`, `power`, `signal`, `good`, `bad`, `warn`,
  `journey`, `ground`) differs by ΔE ≥ 6 (`power`–`warn` 6.8 in light; `force`–`journey` 10.2 in dark, where
  `power`–`warn` was 3.9 before the dark `power` changed in this version, §7.2).

As a rule of thumb, a ΔE below about 2 is barely visible and one below about 5 is easily confused at a
glance; light tints sit close together by nature, so the tint thresholds are lower and the label, icon and
stripe carry the type (§4.3).

The same palette provides feedback colours: quiz "Correct" and the widget message level `ok` use `tip`;
"Not quite" and `warn` use `warning`; `danger` uses `safety`; `info` uses `note`. Diagram role colours are
in §7.2.

### 3.4 Themes, print and forced colours

Light values sit on `:root`. The dark values appear in two identical blocks: one inside
`@media (prefers-color-scheme: dark)` for `:root:not([data-theme="light"])`, so the site follows the device
even without JavaScript, and one for `:root[data-theme="dark"]`, the reader's explicit choice. Both are
wrapped in `@media screen`, so print always uses the light palette. A test asserts that the two dark blocks
are identical and that every token exists in both themes.

**Every token block also matches `::backdrop`.** Before Chrome 122, Firefox 120 and Safari 17.4, a dialog's
`::backdrop` inherited from nothing, so `background: var(--c-scrim)` was transparent there and search,
settings, the drawer, sheets, zoom and full-screen slides lost their scrim. Each block's selector list
therefore names the backdrop as well (`:root, ::backdrop`; `:root:not([data-theme="light"]),
:root:not([data-theme="light"]) ::backdrop`; and so on, the forced-colours block included). Each backdrop
form is as much more specific than the light one as its `:root` form, so the backdrop resolves the blocks
exactly as the root does; `tokens.test.js` asserts that every block names both forms.

```css
/* tokens.css (structure) — owner: WP1 */
@layer tokens, base, layout, shell, components, diagrams, chapter, utilities;

@layer tokens {
  :root, ::backdrop {
    color-scheme: light;
    --c-bg: #FAF7F0; --c-surface: #FFFFFF; --c-surface-2: #F2EDE3;
    --c-text: #1B2129; --c-text-2: #4A5361; --c-link: #0A5C7C;   /* …every token in §3.2, §3.3, §7.2… */
    --svg-paper: var(--c-surface); --svg-ink: var(--c-text); --svg-ink-2: var(--c-text-2);
    --svg-accent: var(--c-accent); --svg-journey: var(--c-journey);
    /* theme-independent tokens: type, space, radii, motion, sizes (§3.5–§3.8) */
  }
  @media screen and (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]), :root:not([data-theme="light"]) ::backdrop { color-scheme: dark; --c-bg: #0F151C; /* … */ }
  }
  @media screen {
    :root[data-theme="dark"], :root[data-theme="dark"] ::backdrop { color-scheme: dark; --c-bg: #0F151C; /* …identical copy… */ }
  }
  /* Forced colours: LAST in the file, and matching with the same specificity as the dark blocks (0,2,0),
     so it wins by source order in every scheme and theme. Every token is listed by name. */
  @media (forced-colors: active) {
    :root, :root:not([data-theme="light"]), :root[data-theme="dark"],
    ::backdrop, :root:not([data-theme="light"]) ::backdrop, :root[data-theme="dark"] ::backdrop {
      --svg-paper: Canvas; --svg-ink: CanvasText; --svg-ink-2: GrayText; --svg-grid: GrayText;
      --svg-fill: Canvas; --svg-fill-2: Canvas;
      --svg-accent: Highlight; --svg-air: LinkText;
      --svg-force: CanvasText; --svg-power: CanvasText; --svg-signal: CanvasText; --svg-good: CanvasText;
      --svg-bad: CanvasText; --svg-warn: CanvasText; --svg-journey: CanvasText; --svg-ground: CanvasText;
      --svg-accent-soft: Canvas; --svg-force-soft: Canvas; --svg-air-soft: Canvas; --svg-power-soft: Canvas;
      --svg-signal-soft: Canvas; --svg-good-soft: Canvas; --svg-bad-soft: Canvas; --svg-warn-soft: Canvas;
      --svg-ground-soft: Canvas; --svg-terrain: Canvas; --svg-sky: Canvas; --svg-water: Canvas;
      --series-1: CanvasText; --series-2: LinkText; --series-3: Highlight;
      --series-4: CanvasText; --series-5: LinkText; --series-6: Highlight;
      --co-note-bg: Canvas; /* …and every other --co-<type>-bg, so label halos in callouts follow */
    }
  }
}
```

`light-dark()` would remove the duplicated block, but it is newer than the browser floor (§0.4); the
duplicate plus a parity test is boring and safe.

**Forced colours.** Chrome does not force SVG `fill` and `stroke`, so diagrams take their colours from the
tokens, and the forced-colours block maps every diagram token to a system colour: dash styles, patterns
and direct labels keep the roles apart, and chart lines are labelled at their ends (§5.6). The block must
match with at least the specificity of the dark blocks: a block on plain `:root` (0,1,0) loses to them
(0,2,0) inside the same layer, which left the dark role colours on a forced background (about 1.2:1 for
labels). With the selector list above, headless Chrome 157 with emulated forced colours gave `CanvasText`
for every role in all six combinations of device scheme (light, dark) and `data-theme` (none, light,
dark); the v1.0 block failed three of the six. Callouts set `--svg-paper: var(--co-<type>-bg)`, never a
literal, so mapping the `--co-*-bg` tokens to `Canvas` makes their label halos follow too. Canvas widgets
read colours through `stage.color()`, which resolves them to real colours (§5.6). The other `--c-*` tokens
are not mapped: browsers force the text, background and border colours of HTML elements themselves. That is
enough for text and borders, but not for anything drawn with a fill: forcing drops author backgrounds and
gradients, so pressed chips look like unpressed ones, a custom slider disappears and a borderless button
becomes bare text. `base.css` therefore has its own forced-colours block for the base controls (§3.10).

`tools/tests/design/tokens.test.js` asserts that the forced-colours rule is the last rule in the tokens
layer, that its selector list contains `:root:not([data-theme="light"])` and `:root[data-theme="dark"]`,
and that it names every `--svg-*`, `--series-*` and `--co-*-bg` token. WP1's scenario runs the foundations
gallery with forced colours in both schemes and every `data-theme` value and reads the computed tokens and
the base controls: a pressed and an unpressed chip have different computed backgrounds, a range input's
computed `appearance` is not `none`, every icon's computed background equals its parent's computed colour,
and every `.btn`, `.icon-btn` and `.chip` has a non-zero border width (§8.7).

### 3.5 Typography

System fonts only; nothing is downloaded, text renders instantly, and where a font lacks the ₹ glyph the
browser borrows that one glyph from another system font.

```css
--font-serif: Charter, "Bitstream Charter", "Sitka Text", Cambria, "Noto Serif", "DejaVu Serif", Georgia, serif;
--font-sans:  system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif;
--font-mono:  ui-monospace, "SF Mono", "Cascadia Mono", "Segoe UI Mono", Menlo, Consolas, "Roboto Mono",
              "Noto Sans Mono", "DejaVu Sans Mono", monospace;
--font-body: var(--font-serif);   /* Reading settings "Sans-serif" (data-font="sans") switches it to --font-sans */
--font-ui:   var(--font-sans);    /* headings, labels, captions, controls, diagram labels */
```

| Token | Size at 360 → 1280 px | Value | Line height | Use |
|---|---|---|---|---|
| `--fs--1` | 14 → 15 px | `clamp(0.875rem, 0.84rem + 0.15vw, 0.9375rem)` | 1.45 | Captions, metadata, UI text, dense tables (never smaller for sentences) |
| `--fs-0` | 17 → 19 px | `clamp(1.0625rem, 1rem + 0.28vw, 1.1875rem)` | 1.6 | Body text |
| `--fs-1` | 19 → 22 px | `clamp(1.1875rem, 1.1rem + 0.4vw, 1.375rem)` | 1.45 | Hook, lead paragraphs, `h4` |
| `--fs-2` | 21 → 26 px | `clamp(1.3125rem, 1.2rem + 0.55vw, 1.625rem)` | 1.3 | `h3` |
| `--fs-3` | 25 → 34 px | `clamp(1.5625rem, 1.35rem + 0.95vw, 2.125rem)` | 1.2 | `h2` |
| `--fs-4` | 31 → 46 px | `clamp(1.9375rem, 1.6rem + 1.6vw, 2.875rem)` | 1.15 | `h1` |
| `--fs-5` | 38 → 64 px | `clamp(2.375rem, 1.8rem + 2.8vw, 4rem)` | 1.05 | Home hero only |
| `--fs-label` | 13 px | `0.8125rem`, uppercase, `letter-spacing: 0.06em`, weight 600 | 1.3 | Kickers, callout labels |
| `--fs-readout` | 22 → 28 px | `clamp(1.375rem, 1.25rem + 0.6vw, 1.75rem)`, monospace, tabular | 1.1 | The primary widget readout |

- **Weights:** body 400; `h1` and `h2` 700; `h3`, `h4`, labels and buttons 600. Headings use `--font-ui`
  and `text-wrap: balance` where supported.
- **Measure:** prose is capped at `--measure: 38rem` (about 66–74 characters of the body serif at
  17–19 px). The measure is in `rem`, not `ch`, so headings, paragraphs and blocks share one left edge.
  Wide blocks may use `--wide: 56rem` (§3.7).
- **Numbers** in readouts and tables use `font-variant-numeric: tabular-nums` (the `.num` utility).
- **Form controls** use at least 16 px text so iOS never zooms on focus.
- Type is set in `rem`, so the browser's font size, zoom and the Reading settings text size are honoured.

### 3.6 Space, shape, depth and sizes

| Group | Tokens |
|---|---|
| Space (4 px base) | `--sp-1` 0.25rem · `--sp-2` 0.5rem · `--sp-3` 0.75rem · `--sp-4` 1rem · `--sp-5` 1.5rem · `--sp-6` 2rem · `--sp-7` 3rem · `--sp-8` 4rem · `--sp-9` 6rem |
| Rhythm | `--flow: 1em` between prose elements; `--flow-block: var(--sp-6)` around blocks; `h2` gets `margin-block-start: var(--sp-7)`, `h3` `var(--sp-6)` |
| Gutter | `--gutter: clamp(1rem, 0.5rem + 2vw, 2rem)` (16 px on a 360 px phone, 32 px on a desktop) plus safe-area insets |
| Radii | `--r-1` 4px (inputs, chips, tags) · `--r-2` 8px (callouts, cards, tables, figures) · `--r-3` 14px (interactives, dialogs, drawer) · `--r-pill` 999px |
| Borders | hairline `1px`; callout stripe `4px`; focus ring `3px solid var(--c-focus)`, `outline-offset: 2px` |
| Shadows (light) | `--shadow-1: 0 1px 2px rgb(27 33 41 / 0.08)` · `--shadow-2: 0 2px 4px rgb(27 33 41 / 0.06), 0 8px 24px rgb(27 33 41 / 0.12)` · `--shadow-3: 0 24px 64px rgb(27 33 41 / 0.22)` |
| Shadows (dark) | `0 1px 2px rgb(0 0 0 / 0.5)` · `0 2px 4px rgb(0 0 0 / 0.4), 0 12px 32px rgb(0 0 0 / 0.55)` · `0 24px 64px rgb(0 0 0 / 0.7)`, plus a 1 px `--c-border` outline, because shadows barely show on dark backgrounds |
| Use of shadows | Only floating things: popovers (`-2`), dialogs and the drawer (`-3`), the bottom bar (`-2`). Cards and plates use borders, which keeps the paper look |
| Touch target | `--target: max(44px, 2.75rem)`: the minimum size of every button, link row, chip, summary, slider and checkbox row (hosting standard §2) |
| Layout sizes | `--header-h: 3.5rem` · `--nav-w: 17rem` · `--toc-w: 14rem` · `--bottom-bar-h: 3.5rem` · `--measure: 38rem` · `--wide: 56rem` · `--page-max: 100rem` · `--sticky-top` (the offset of every sticky element, set in `layout.css`, §3.7) |
| Stacking | `--z-header: 20` · `--z-progress: 25` · `--z-bottom-bar: 30` · `--z-popover: 50` (only when the Popover API is missing) · `--z-toast: 70`; dialogs and popovers otherwise use the top layer, and toasts and announcements move into the topmost open dialog (`FPV.ui.layer()`, §5.5) |

### 3.7 Breakpoints and layout

Breakpoints are in `em`, so they follow the browser's own font-size setting and zoom. They do **not** follow
the Text size of Reading settings (§3.11), which changes the root font size: media queries resolve `em`
against the initial font size, while container queries and everything sized in `rem` follow the root (at
125%, `(min-width: 64em)` still means 1,024 px, but `@container (min-width: 36rem)` means 720 px). At Large
and Larger the shell therefore switches at the same pixel widths while its `rem`-sized parts — the header's
labelled buttons, the 17rem sidebar — grow by 12.5–25%, so `verify.js --smoke` checks the header and the
bottom bar at those sizes (§8.7). CSS cannot use custom properties in media queries, so these values are
written literally; the checker warns about any other value.

| Name | Query | Layout |
|---|---|---|
| base | below 30em (designed at 360 px, must reflow at 320 px) | One column; gutters of 16 px; header icons only; drawer; bottom bar; figures may bleed to the screen edge |
| `sm` | `(min-width: 30em)` | Roomier blocks; checklists may use two columns |
| `md` | `(min-width: 48em)` | The "Glossary" link and the header's "On this page" button; sticky header when `(min-height: 36em)`; no bottom bar |
| `lg` | `(min-width: 64em)` | The chapter list becomes a sticky sidebar; no menu button; every header button label visible; `.duo` goes side by side |
| `xl` | `(min-width: 80em)` | The on-page TOC becomes a sticky right rail and the header's "On this page" button goes |
| `max` | `(min-width: 100em)` | The page grid stops growing at `--page-max` (1600 px) and is centred |

```css
/* layout.css (essentials) — owner: WP1 */
:root { --sticky-top: 0px; scroll-padding-top: calc(var(--sticky-top) + var(--sp-4)); }
@media (min-width: 48em) and (min-height: 36em) { :root { --sticky-top: var(--header-h); } }   /* the sticky-header query */
.page { display: grid; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 64em) { .page { grid-template-columns: var(--nav-w) minmax(0, 1fr); } }
@media (min-width: 80em) { .page { grid-template-columns: var(--nav-w) minmax(0, 1fr) var(--toc-w); } }
@media (min-width: 100em) { .page { max-width: var(--page-max); margin-inline: auto; } }
.main { padding-inline: max(var(--gutter), env(safe-area-inset-left)) max(var(--gutter), env(safe-area-inset-right)); }
.main > * { max-width: var(--measure); margin-inline: auto; }
.main > .l-wide { max-width: var(--wide); }   /* interactives, wide figures, tables */
.main > .l-full { max-width: none; }          /* rare: hero illustrations */
```

- **One sticky offset.** The header is sticky only under `(min-width: 48em) and (min-height: 36em)`, so
  `layout.css` (WP1) defines `--sticky-top: 0px` (with its unit: a unitless `0` would make every `calc()`
  that adds to it invalid) and, under exactly that query, `--sticky-top: var(--header-h)`. Every sticky element — the sidebar and TOC rail (WP2), `.duo` (WP1) and the interactive's
  phone view (WP5) — uses `top: calc(var(--sticky-top) + <its own gap>)`, so nothing sticks under the header,
  and `scroll-padding-top: calc(var(--sticky-top) + var(--sp-4))` holds on every width.
- **Nothing above a sticky element clips.** `position: sticky` stops working silently when any ancestor
  sets `overflow` (a common way to stop sideways scrolling is `overflow-x: hidden` on `body`), and on Safari
  15 also when `overflow: clip` follows a `hidden` fallback. `ban/css` therefore rejects any `overflow`
  value other than `visible`, or a lone `clip`, on `html`, `body`, `.page`, `.page__main` and `.main`.
- **`.duo`** puts an explanation beside its interactive on wide screens (hosting standard: "interactives can
  sit beside their explanation"): `<div class="duo l-wide"><div class="duo__text">…prose…</div>` followed by
  the interactive, then `</div>`. From 64em it is two equal columns; below, it stacks. The whole interactive
  sticks (`.duo > [data-fits]`) only when it fits: the `interactive` component (WP5) sets `data-fits` while
  the block is shorter than the viewport minus `--sticky-top` and `--sp-4`, and re-measures on resize.
  Otherwise only its view sticks (§4.3), so lower controls never stay out of sight while focused (WCAG
  2.4.11).
- **Components respond to their own width** with container queries (`.interactive`, `.figure`, `.table`,
  `.myth`, `.analogy`, `.timeline`, `.checklist` are `container-type: inline-size`), so the same widget works
  in the text column and in a `.duo`. For example an interactive puts its controls beside the stage when its
  container is at least 40rem wide.
- **Container queries only add.** Every `@container` rule uses `min-width`, never `max-width` or range
  syntax, so the styles outside the rules are the narrow layout and a browser without container queries
  (§0.4) gets a usable page; `css/baseline` enforces it. Containers never set `overflow` other than
  `visible`, so `position: sticky` inside them keeps working (§4.3). The one exception is `.table`, which is
  itself the sideways scroller of its table; its sticky first column sticks inside it, as intended.
- `scroll-padding-bottom: var(--bottom-bar-h)` on phones, with the `scroll-padding-top` above, so anchors and
  focused elements are never hidden (WCAG 2.4.11).
- Nothing may scroll the page sideways at any width from 320 px. Wide tables and slide decks scroll inside
  their own containers.

### 3.8 Motion

| Token | Value | Use |
|---|---|---|
| `--dur-1` | 120ms | Hover, press, focus |
| `--dur-2` | 200ms | Popovers, disclosure markers, switches |
| `--dur-3` | 320ms | Drawer, sheets, card reveal, slide change |
| `--dur-4` | 900ms | Drawing the home-page trail |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Most transitions |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Tweens between values |

- Motion explains change (a value gliding to its new position, a path drawing itself); it never decorates
  and never carries information on its own. CSS animates only `transform` and `opacity`.
- Reduced motion is honoured from the operating system (`prefers-reduced-motion: reduce`) or from Reading
  settings (`data-motion="reduce"`); `data-motion="allow"` lets a reader opt back in. `base.css` holds the
  rule, one of the two sanctioned uses of `!important`. The selector lists include `:root` itself, because
  page-level `scroll-behavior` lives on `<html>`, and smooth scrolling is switched on only where motion is
  welcome:

```css
@media (prefers-reduced-motion: reduce) {
  :root:not([data-motion="allow"]), :root:not([data-motion="allow"]) *,
  :root:not([data-motion="allow"]) *::before, :root:not([data-motion="allow"]) *::after {
    animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important; scroll-behavior: auto !important;
  }
}
:root[data-motion="reduce"], :root[data-motion="reduce"] *,
:root[data-motion="reduce"] *::before, :root[data-motion="reduce"] *::after {
  animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important; scroll-behavior: auto !important;
}
@media (prefers-reduced-motion: no-preference) { :root:not([data-motion="reduce"]) { scroll-behavior: smooth; } }
:root[data-motion="allow"] { scroll-behavior: smooth; }
```

- Durations become 0.01 ms rather than 0 so `transitionend` still fires. Widget animations follow the same
  preference through the stage helper (§5.6): they start paused with a visible Play button.
- Smooth scrolling is for the reader's own jumps (anchors, "Continue where you left off"). Scrolls that
  keep the page still — the compensation for a late mount (§4.3), `details.js` re-scrolling to a fragment,
  scenario set-up — pass `behavior: 'instant'`, because the `:root` rule would otherwise make them glide.
- Nothing flashes more than three times a second; no parallax; nothing auto-advances; nothing animates for
  more than five seconds without a visible pause control.

### 3.9 Icons

About 40 icons on a 24 × 24 grid with a 2 px round stroke, drawn in the same style as the illustration
kit, live in `icons.css` (WP1) as custom properties holding `data:` URIs and are drawn as CSS masks in
`currentColor`. Markup is always the same: `<span class="icon" data-icon="search" aria-hidden="true"></span>`.

```css
/* icons.css — owner: WP1. Everything inside the tokens layer, like every framework rule. */
@layer tokens {
  :root { --icon-search: url("data:image/svg+xml,…"); /* …one custom property per icon… */ }
  .icon { display: inline-block; inline-size: 1.25em; block-size: 1.25em; flex: none;
          background-color: currentColor;
          -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat; }
  .icon[data-icon="search"] { --icon: var(--icon-search); }
}
```

**Icons in forced colours** are coloured by `base.css` (§3.10), not here. Forced colours would paint the
mask's background as `Canvas`, so icons need `forced-color-adjust: none`; but an element that opts out
inherits its parent's *unforced* colour, so `background-color: currentColor` would paint the author's colour
(measured: an icon in a link computed the light-theme link colour, 2.83:1 on the black canvas, while the
link itself computed the system `LinkText`). The base block therefore names a system colour for each context
instead.

The set: `brand`, `menu`, `close`, `search`, `sun`, `moon`, `settings`, `toc`, `chevron-left`,
`chevron-right`, `chevron-down`, `external`, `check`, `cross`, `play`, `pause`, `reset`, `enlarge`, `print`,
`shuffle`, `flag`, `target`, `clock`, `book`, `sigma`, `signpost` (What this means for you), `bulb`
(analogy), `pencil` (worked example); callout icons `note`, `tip`, `warning`, `safety`, `legal`, `money`,
`india` (a map pin), `asof` (a clock), `community`, `unsure` (the flag), `journey` (a trail); link kinds
`video`, `article`, `docs`, `course`, `interactive`, `tool`. Icons are always decorative; a text label
always carries the meaning.
**Never draw India's national outline or borders** in icons or diagrams; maps of India's boundaries are
legally sensitive. Use a map pin and place names instead.

### 3.10 Base controls (WP1, `base.css`)

So that no component restyles them: `.btn`, `.btn--primary` (teal fill), `.btn--quiet`, `.icon-btn`,
`.chip` (with `aria-pressed`), `.badge`; `.meter` with `.meter__fill` (every progress bar: the progress
summary, the reading-progress line); native `input`, `select`, `textarea`, checkboxes and radios (native,
coloured with `accent-color: var(--c-accent)`); range sliders (custom track and thumb, a 44 px tall hit area,
a 28 px thumb, a filled track drawn from `--fill`); inline `code` and `kbd`; `:focus-visible` rings; link
underlines (`text-underline-offset: 0.18em`; always underlined in prose, WCAG 1.4.1); `::selection`
(`--c-accent-soft`); the external-link mark, declared twice so that browsers without alternative text in
`content` (Safari before 17.4, Firefox before 128) keep the plain arrow instead of dropping the whole
declaration:

```css
a[target="_blank"]::after { content: " ↗"; content: " ↗" / " (opens in a new tab)"; }
```

plus `[hidden]` (§2.2); a print-safe `.visually-hidden` lives in `utilities.css`. Primary buttons are for
the next learning step only (§4.0, rule 9).

- **`--fill`** is a percentage with its unit, set on the range `<input>` itself (`--fill: 42.5%`), and the
  controls helper (WP5) updates it on every input, `set`, `reset` and preset, so WP1's track and WP5's
  helper agree.
- **Every `.btn`, `.icon-btn` and `.chip` has a border,** `1px solid transparent` where none should show, so
  forced colours can draw its edge.
- **A pressed chip never relies on its fill,** which is only 1.03–1.37:1 against the page, plates and wells:
  it also shows the `check` icon before its label and a 2 px `--c-accent` border (at least 5.40:1 against
  every background, WCAG 1.4.11).
- **Forced colours.** One block in `base.css` restores what forcing erases (each part was verified by the
  round-2 engineering review in Chrome 157 with emulated forced colours). Its selectors follow the
  specificity rule of §3.12:

```css
/* base.css (forced-colours block for base controls) — owner: WP1 */
@media (forced-colors: active) {
  .icon { forced-color-adjust: none; background-color: CanvasText; }   /* opted out, so name a system colour */
  a .icon { background-color: LinkText; }
  button .icon { background-color: ButtonText; }
  [aria-pressed="true"] .icon, [aria-current="page"] .icon { background-color: HighlightText; }
  [aria-pressed="true"], [aria-current="page"], [aria-current="location"] {
    forced-color-adjust: none; background: Highlight; color: HighlightText; border-color: Highlight;
  }
  input[type="range"] { appearance: auto; }                             /* the native slider, in system colours */
  .meter { forced-color-adjust: none; background: Canvas; outline: 1px solid CanvasText; }
  .meter__fill { background: Highlight; }
}
/* Vendor pseudo-elements each in a rule of their own: an unknown one would drop the whole rule (§0.4). */
@media (forced-colors: active) { input[type="range"]::-webkit-slider-thumb { appearance: auto; } }
@media (forced-colors: active) {   /* Firefox: system colours on its own pseudo-elements; checked at integration (§11.1) */
  input[type="range"]::-moz-range-thumb { forced-color-adjust: none; background: ButtonText; border-color: ButtonText; }
}
```

### 3.11 Reading settings

The **Settings** button in the header opens a dialog (WP2). Choices are stored in `fpv:v1:prefs` and
applied by `boot.js` before first paint.

| Setting | Choices | Applied as |
|---|---|---|
| Theme | Match my device · Light · Dark | `data-theme` on `<html>` (absent = match the device) |
| Text size | Standard · Large · Larger | `data-text="l"` or `"xl"` → root font size 112.5% or 125%; every informative figure then offers "Enlarge figure" (§4.3), because diagram labels scale with the drawing, not with the text size. Breakpoints do not move with it (§3.7) |
| Body font | Serif · Sans-serif | `data-font="sans"` |
| Motion | Match my device · Reduce motion · Allow motion | `data-motion="reduce"` or `"allow"` |
| Your progress | Export · Import · Reset (progress only, or everything) | §6.2: every saved key, not only progress |

The header's theme button toggles directly between light and dark (`aria-pressed` reflects dark);
"Match my device" lives in the dialog.

### 3.12 CSS rules

- **Layers** as in §2.4. No `!important` except the reduced-motion block and `[hidden]`.
- **Naming:** BEM-style `.block`, `.block__part`, `.block--variant`. State lives in ARIA and data attributes
  (`[aria-expanded="true"]`, `[aria-current]`, `[aria-pressed]`, `[data-fallback]`, `[data-enhanced]`),
  never in `.is-*` classes. JavaScript hooks are `data-component` and `data-*` attributes, never style
  classes. CSS never keys on `data-state` or `data-failed`: one element may host several components, and
  those attributes exist for the debug overlay, the galleries and the smoke tests.
- **Specificity:** framework selectors use at most one class plus one attribute or element, plus, where
  needed, one condition on the root element (`.js`, `[data-theme]`, `[data-intro]`, `[data-resume]`,
  `[data-text]`); framework CSS has no id selectors; base element styles sit inside `:where()`, so any class
  beats them. The forced-colours token block (§3.4) is the one deliberate exception. Pseudo-classes and
  pseudo-elements a floor browser does not know never appear (§0.4): states are styled through attributes
  the component sets (`[data-open]`, `[aria-expanded]`).
- **Enhanced states are screen-only.** Rules that lay out a component's enhanced UI over its authored markup
  (a carousel, a one-node-at-a-time wizard, a filtered table) sit inside `@media screen`, so print always
  gets the authored layout (§9.4).
- **`content` with alternative text** (`content: "↗" / "…"`) always follows a plain `content` declaration
  in the same rule, because older browsers drop the whole declaration (§3.10). The same applies to the
  citation brackets.
- **Baseline:** only the CSS of §0.4; `css/baseline` checks it.
- **Units:** `rem` for type and space, `em` in media queries, `px` only for borders, hairlines and the touch
  minimum. Logical properties (`margin-inline`, `padding-block`) throughout.
- **Colour** comes only from tokens.
- **Chapter CSS** (`site/chapters/<id>/<id>.css`, at most 8 KB; most chapters need none): everything inside
  `@layer chapter { }`; every selector starts with an id that exists on that page (normally the widget's or
  figure's root id); every class it introduces starts with `ch-`; no colour literals, `!important`,
  `@import`, `@font-face`, `position: fixed` or new breakpoints. Say why you needed it in your report.

```css
/* site/chapters/how-a-quad-flies/how-a-quad-flies.css — illustrative */
@layer chapter {
  #thrust-mixer .ch-motor-ring { stroke-dasharray: 4 3; }
}
```

---

## 4. Component contracts

### 4.0 How directives map to markup

1. **The root class is the directive's name** (`:::callout` → `class="callout"`). Exceptions: `:::link` →
   `link-card`, `:::figure` → `<figure class="figure">`, the Sources section → `sources`. Directives with
   behaviour also carry `data-component` with the same name (`interactive`, `table`, `checklist`,
   `wizard`, `quiz`, `flashcards`, `slides`).
2. **Directive attributes** become `data-*` attributes with the same name (`type=safety` →
   `data-type="safety"`; `persist=true` → `data-persist`; `sortable=true` → `data-sortable`) or their
   native equivalents (`id` → `id`, `title` → the block's heading, `caption` → `<caption>`, `alt` → the
   SVG `<title>`).
3. **Spec ids are used verbatim** (kebab-case). Ids of stateful blocks (quiz, checklist, flashcards,
   wizard, interactive) must be unique across the whole site, because saved state is keyed by them.
4. **Headings.** A block's title becomes a heading one level below the section that contains it (normally
   `h3`; `h4` inside an `h3` section); the scaffold computes the level. Fixed exceptions: the standard
   sections `objectives`, `takeaways`, `for-you`, `sources` and the quiz are always `h2` with fixed ids
   (§1.5). `hook`, callouts, myths, analogies, link cards, disclosures and `next` have no heading, so they
   never clutter the outline or the TOC.
5. **Static markup is the fallback.** A component never deletes authored content. When it replaces authored
   markup on screen with enhanced UI, it marks that markup with `FPV.dom.fallback(el)`, which sets
   `data-fallback`, and `utilities.css` hides `[data-fallback]` inside `@media screen` only. Every element it
   adds is created with `FPV.dom.ui()` (or revealed with `FPV.dom.reveal()`), which sets `data-enhanced`.
   **An enhanced node never holds an authored node** unless it was moved there with `FPV.dom.move()` (the
   table's sort buttons hold the header text that way), and attributes of authored elements change only
   through `FPV.dom.attr()`. Every one of these calls, and every listener, watch, observer and timer the
   component creates, is recorded for the component's whole life. If `init` throws, or any of its handlers
   throws later, the lifecycle undoes the record — moved nodes go back, replaced tags are swapped back,
   listeners and timers stop, enhanced nodes go and the `data-fallback` marks are cleared (§5.2) — so the
   authored markup is visible and complete again. Print shows the authored markup and hides enhanced UI
   (§9.4). **The one sanctioned replacement** is inline: a glossary term's or a citation's `<a>` becomes a
   `<button>` with the same text and classes (`FPV.dom.replaceTag`), and a run of adjacent citations becomes
   one button (§4.1); the delegated listener is attached before any tag is replaced.
6. **No landmark noise.** Blocks are `<div>`, `<details>` or `<figure>` — never `<section>` with a name or
   `<aside>`, which would add a landmark per block. Scroll containers use `role="group"`, never `region`.
7. **Words on buttons, labels and messages** come from the spec or from the canonical UI copy
   (Appendix A). Framework code invents no other learner-facing wording.
8. **Inline conventions appear only where they can work** (§4.1, "Inline contexts"): never inside link
   text, labels, headings, `summary` or option text, so the page never nests a link in a link or a button in a
   label.
9. **One next step.** A learning component shows at most one `.btn--primary` at a time: the next learning
   step ("Check answer"; "Try again" after a wrong answer; "Show answer" on a flashcard). Equal choices,
   such as "I knew it" and "Not yet", are plain `.btn`; every other button is `.btn--quiet`, and secondary
   actions (Shuffle, Start again, Reset, Show as a table) sit in a quieter second row on phones. The smoke
   test reports any block with two visible primary buttons (§8.7).
10. **No component depends on another's initialisation.** Initialisation runs in document order, so a
    component that needs another's API resolves it when the reader acts (`FPV.instance()` inside the event
    handler) or on `fpv:ready`, never during its own `init` (§5.2). **`null` is a normal answer:** the other
    component may have failed. Every caller defines what it does then — it falls back to a simpler
    behaviour or hides itself again — and never leaves a dead button (§2.2). "Recap in {n} slides" scrolls
    to the deck; the header's "On this page" and the bottom bar's position button open a plain section
    list built by the shared helper `FPV.dom.sections(main)` (the `h2` headings, without the current
    position); a caller with no possible fallback hides its control with `FPV.dom.attr(el, 'hidden', '')`.

### 4.1 Inline conventions

Inline rendering has one owner. WP3 writes the renderers for terms, citations, as-of stamps, links,
emphasis and formula lines in `tools/scaffold/inline.js`; `tools/lib/render.js` (WP7) handles block
structure and calls them for every piece of text, passing the context it is rendering. WP3 also owns the
CSS, `terms.js`, `cites.js`, `asof.js` and the `reading/*` rules for the same markup.

| Spec | Markup the page contains | With JavaScript | Without JavaScript | Checker |
|---|---|---|---|---|
| `[[LiPo]]` | `<a class="term" href="../reference/glossary.html#term-lipo">LiPo</a>` | Replaced by `<button type="button" class="term" data-term="lipo" aria-expanded="false">LiPo</button>`, which opens the definition popover (§6.3) | A link to the glossary entry | The term exists in the glossary sources (§6.3); marked at most once per `h2` section (`reading/term-repeat`, warning) |
| `[[KV\|motor KV rating]]` | `<a class="term" href="../reference/glossary.html#term-kv">motor KV rating</a>` | Same | Same | Same |
| `[^3]` | `<a class="cite" href="#src-3"><span class="visually-hidden">Source </span>3</a>` | Replaced by a button that opens the source popover (§6.4) | Jumps to the Sources list; Back returns | `#src-3` exists on the page |
| `[^3][^7]` | A run: `<span class="cites">` holding two such `a.cite` elements, with no space between them | The run becomes one button, shown "[3, 7]" and named "Sources 3, 7", whose popover lists both entries, so enlarged hit areas never overlap | Two links | Same; a run of more than three citations is a warning |
| `{asof: 2026-11}` | `<time class="asof" datetime="2026-11">as of Nov 2026</time>`, right after the sentence and its citations | If the reader's clock is 12 or more months later, appends a visible " · may be out of date" (marked `data-print`, so it prints) | Static stamp | `datetime` is `YYYY-MM`, not in the future; the text is "as of " + `FPV.fmt.month(datetime)` |
| `[text](chapter:id#slug)` | `<a href="id.html#slug">text</a>` (from reference pages `../chapters/id.html#slug`) | Links to `planned` chapters get a "Coming soon" badge and do not navigate | Plain link | File and fragment exist (`planned` target: warning; `--strict`: error) |
| `[text](https://…)` | `<a href="https://…" target="_blank" rel="noopener noreferrer">text</a>` | — | CSS adds "↗" with the alternative text "(opens in a new tab)" (§3.10) | Attributes present; `http:` is a warning |
| `**bold**`, `*italic*`, lists | `<strong>`, `<em>`, `<ul>`, `<ol>` | — | — | — |
| `` `code` `` | `<code>`, its text verbatim (no inline conventions inside) | — | — | — |
| `[सुरक्षा]{lang=hi}`, and any run of Devanagari | `<span lang="hi">सुरक्षा</span>`: the scaffold wraps every Devanagari run in `<span lang="hi">` by itself; `{lang=…}` marks any other language of a part (`[jugaad]{lang=hi-Latn}`), and may follow plain text, a term or a link | — | Same | `text/lang` (E): no Devanagari outside an element whose `lang` is a Devanagari-script language (`hi`, `mr`, `ne`, `sa`, `kok`); `lang` values are valid BCP 47 tags (WCAG 3.1.2) |
| Number and unit | `1500&nbsp;mAh`, `25&nbsp;A`, `₹1,25,000` — a no-break space keeps them together; ₹ amounts use Indian digit grouping | — | — | A breaking space between a number and its unit, or "Rs." or "INR" in prose, is a warning |
| `Formula: …` line | `<p class="formula">` split into unbreakable parts (below) | — | Same | No LaTeX left over (`text/spec-syntax`) |

CSS draws citation numbers as bracketed superscripts ("[3]"), because a bare superscript 3 reads as an
exponent in a physics guide. The brackets come from `::before`/`::after` with empty alternative text,
each declared after a plain fallback (§3.12), so screen readers say "Source 3".

**Inline contexts.** Terms become buttons, citations become buttons and links are links, so each convention
renders as markup only where that markup is valid and usable. Everywhere else the scaffold reduces it, and
`reading/inline-context` (error) rejects any term, citation, stamp or link found in a text-only context of
a page. Every renderer passes one of these context names to `ctx.inline(text, context)`; there is no
default, `tools/scaffold/inline.js` exports the list as `CONTEXTS`, and an unknown name throws, so two
packages can never pick different rules for the same place:

| Context name | Mode | Where it is used |
|---|---|---|
| `prose` | Markup | Paragraphs and list items in prose and in the bodies of callouts, disclosures and quotes; objectives; myth and analogy rows after their label; the worked example's Given, step, Answer and "Your turn" rows and the hidden answer; steps and timeline descriptions; wizard questions and results; interactive prompts, predictions, notices and fallback text; takeaways and "What this means for you"; slide bullets |
| `cell` | Markup | Table data cells (`td`) |
| `caption` | Markup | `caption`, `figcaption` |
| `note` | Markup | Link-card notes (Why, Look for, Caveat); quiz explanations and review lines; `next` descriptions |
| `back` | Markup | Flashcard backs |
| `formula` | Markup, with citations and stamps at the end only | Formula lines (below) |
| `heading` | Text only | `h1`–`h4`, block titles, slide titles, steps titles (`steps__title`), timeline labels (`timeline__when`) |
| `summary` | Text only | Every `summary` (disclosure titles, "Show the answer") |
| `link-text` | Text only | Cross-link text, link-card titles, `next` titles, wizard options |
| `question` | Text only | Quiz questions and options |
| `label` | Text only | Checklist items |
| `header-cell` | Text only | Table header cells (`th`), which sort buttons wrap |
| `front` | Text only | Flashcard fronts (they key the saved state, §4.3) |
| `meta` | Text only | The link card's kicker and meta line (creator, date, verdict) |
| `alt` | Text only | SVG `<title>`, diagram labels, `alt` attributes |
| `definition` | Text only | Glossary definitions (a `[[term]]` mention becomes plain text and a "See also" entry, §6.3) |
| `source` | Text only | Sources entries (§4.3), whose title is already a link |

In a markup context, terms and links are rendered, and so are citations and as-of stamps. In a text-only
context, terms and links are reduced to their display text, and the scaffold report lists each one;
citations and stamps are not rendered: the scaffold puts a `data-todo` placeholder right after the element,
holding the citation or stamp, so the page fails `text/placeholder` until someone moves it (§8.5).
`{lang=…}` spans and Devanagari spans are allowed in every context, because a `<span>` is valid everywhere.

A placeholder is resolved by moving the citation or stamp into the nearest markup context of the same
block — the option's explanation, the text after a checklist item's label (the checklist contract allows
it), the first paragraph under a heading — and telling the teacher, who updates the spec. Moving a citation
is placement, not a change of fact.

Enhanced inline elements keep working wherever they are moved or copied: `terms.js` and `cites.js` each use
one delegated listener on `document`, never one listener per button, and every copy of authored content
(quiz feedback, popover content) is made with `FPV.dom.cloneContent()`, which drops `id` attributes so
nothing is duplicated.

**Formula lines.** A paragraph of one line that starts with `Formula:` (in prose, disclosure bodies and
worked examples) becomes a formula. Formulas are plain text with real operators — one of the two forms
`lesson-spec-format.md` allows today; §13 asks the teacher lead to drop the other, "simple LaTeX-like
notation", because nothing converts it. The renderer only typesets them:

```text
Formula: energy (Wh) = cells × 3.7 V × capacity (mAh) ÷ 1000 [^4]
```

```html
<p class="formula"><span class="formula__part">energy (Wh) =</span> <span class="formula__part">cells ×</span> <span class="formula__part">3.7&nbsp;V ×</span> <span class="formula__part">capacity (mAh) ÷</span> <span class="formula__part">1000</span> <a class="cite" href="#src-4"><span class="visually-hidden">Source </span>4</a></p>
```

- The line is split after each top-level ` = `, ` ≈ `, ` × `, ` ÷ `, ` + ` and ` − `; each part is
  `white-space: nowrap`, so on a 328 px column a long formula breaks only after an operator, and
  continuation lines are indented.
- `^2` or `^{−1}` becomes `<sup>`, `_cell` or `_{max}` becomes `<sub>`; ` * `, ` / ` and ` - ` between spaces
  become ×, ÷ and − (U+2212). Numbers and units get no-break spaces like prose.
- LaTeX is not accepted: `\frac`, `\times`, `\sqrt`, `$$` or `\(` in a spec is reported by the scaffold
  as a placeholder, and `text/spec-syntax` catches anything left on a page. MathML is not used in v1 (§12).

### 4.2 Front matter, the chapter head and the page head

| Front matter | Where it goes |
|---|---|
| `id` | File name `chapters/<id>.html`, folder `chapters/<id>/`, `<html data-chapter>`, registry `id` |
| `title` | `<h1>`, `<title>` and registry `title` (all must match) |
| `part` (`"B. How drones fly"`) | The chapter-head kicker "Part B · How drones fly", linking to `../index.html#part-b`; registry `part: 'b'` |
| `order` | Registry `order`; the registry array is sorted by it |
| `reading_time_min` | "12 min read"; registry `minutes` |
| Link cards of kind `video` with a `duration` and the role `lesson` (computed) | "14 min of video in this lesson" in the same meta row, so the time cost of the LINK decisions is visible up front; videos for going further are not counted |
| `prerequisites` | "Read first:" links; registry `prerequisites` |
| `answers` (proposed, §13) | "Answers your questions": a closed disclosure listing those questions from `PROJECT.md` §3, in its clean wording, each linking to `../reference/questions.html#q-<n>`; registry `answers` |
| `learning_objectives` | Metadata only (the visible list comes from `:::objectives`); the first objective is the meta description (cut at a word boundary to 160 characters, the scaffold reporting the cut) — the only source, because hooks often run longer |
| `dossiers` | Not rendered. Each source keeps `data-dossier` |
| `link_or_build` | Not rendered as such. Each link card inside a section with a LINK decision gets `data-role="lesson"`, one inside a BOTH section `data-role="further"` (§4.3); a card in a section with no decision or a BUILD decision is `further` and is reported. The scaffold also reports any LINK decision that has no link card |

```html
<header class="chapter-head" data-component="chapter-head">
  <p class="chapter-head__part"><a href="../index.html#part-b">Part B · How drones fly</a></p>
  <div class="chapter-head__number"></div>
  <h1>How a Quadcopter Flies</h1>
  <p class="chapter-head__meta"><span>12 min read</span> <span>14 min of video in this lesson</span> <span>Read first: <a href="what-is-fpv.html">What Is FPV?</a></span></p>
  <details class="chapter-head__answers">
    <summary>Answers your questions</summary>
    <ul>
      <li><a href="../reference/questions.html#q-10">What basics do I need to read up on and understand — aerodynamics? voltage? energy?</a></li>
    </ul>
  </details>
  <div class="chapter-head__actions" data-slides="5"></div>
</header>
```

The head stays compact on a phone, so the hook starts in the first screen (checked by the smoke test at
360 × 640 on a first visit and for a returning reader, §8.7). The `chapter-head` component (WP2) works in
place:

- It writes "Chapter 6 of 32", from the registry, into the empty `.chapter-head__number` line, so
  renumbering chapters never touches chapter files. The line is reserved before first paint
  (`.js .chapter-head__number { min-height: calc(var(--fs-label) * 1.3); }`, a one-line label), so filling
  it shifts nothing.
- It marks each prerequisite the reader has completed with a tick and a visually hidden "(read)".
- It fills the empty `.chapter-head__actions` row with "Continue where you left off" (a link to the saved
  section, only when a section was saved from reading and the chapter is not complete, §6.2) and "Recap in
  {n} slides" (only when `data-slides` is present; on click it resolves the slides instance and calls
  `present()`, or scrolls to the deck if there is none). The row's height is reserved before first paint —
  `[data-resume] .chapter-head__actions` and `.js .chapter-head__actions[data-slides]` get
  `min-height: var(--target)` — and it takes no space otherwise, so nothing below it shifts.
- On a completed chapter it fills the same row with "Completed {D Mon YYYY}" and, when cards of the
  chapter's decks are due (§4.3), "{n} flashcards due", linking to the deck. `boot.js` reserves the row for
  completed chapters too (`data-resume`, §2.6), so this shifts nothing either.
- The decorative mini-trail of the part's chapters is not in the head: it sits beside "Mark this chapter as
  complete" at the end of the chapter (§4.4).

The scaffold writes the head: the empty number line always, the video minutes only when the chapter has
`lesson` video cards with durations, the answers disclosure only when the front matter has `answers`, and
the empty actions row always, with `data-slides` (the number of slides) only when the chapter has a slides
block. `page/chapter-head` (WP7) compares the head with the registry, the spec's front matter, the link
cards, the slides block and the wording of `PROJECT.md` §3. WP7 renders the head and owns its block on the
golden page; WP2, which styles and enhances it, reviews that block (§8.5).

Reference pages start with a page head instead:

```html
<header class="page-head">
  <p class="page-head__kicker">Reference</p>
  <h1>Glossary</h1>
  <p class="page-head__lead">Every term used in the guide, in plain English.</p>
</header>
```

### 4.3 Directive contracts

Each contract gives the markup the page contains (the scaffold writes it; engineers fix it only where the
contract says so), then **behaviour**, **no JS**, **accessibility**, **checker** and the owning work
package. "CSS only" means no JavaScript is involved.

#### `:::hook` (WP3)

```html
<div class="hook">
  <p>You're at a viewpoint in Spiti. Why does the drone feel sluggish up here?</p>
</div>
```

- **Behaviour:** CSS only — `--fs-1` serif lead text, upright (a whole italic paragraph is slower to read on
  a small screen), with a marigold rule on the inline-start side.
- **No JS:** identical. **Accessibility:** plain paragraphs, no heading.
- **Checker:** at most one per page, between the chapter head and the first `h2`; `reading/order` warns when
  a chapter has none (`teacher.md` principle 1). The smoke test checks that its first line is inside the
  first 360 × 640 viewport, both on a first visit, with the closed "How this guide works" line above the
  head, and for a returning reader who dismissed it (§8.7).

#### `:::objectives` (WP3)

```html
<div class="objectives">
  <h2 id="objectives">What you’ll learn</h2>
  <ul class="objectives__list">
    <li>Explain how four fixed propellers can make a drone pitch, roll, yaw and climb</li>
  </ul>
</div>
```

- **Behaviour:** CSS only — a plate with a target icon per item.
- **Checker:** exactly one per chapter, before the first content `h2`, with at least one item.

#### `:::callout{type title}` (WP3)

```html
<div class="callout" data-type="safety" role="note">
  <p class="callout__head"><span class="callout__label">Safety</span> Charge on a fire-safe surface</p>
  <p>Prose from the spec…</p>
</div>
```

- **Types and labels:** `tip` Tip · `note` Note · `warning` Warning · `safety` Safety · `legal` Legal ·
  `money` Money · `india` In India · `asof` Time-sensitive · `community` From the community ("From the
  community" is how Tier C input is visibly labelled, as the sourcing standard requires) · `unsure` If
  you’re unsure (the recommended default after a set of options, `teacher.md` principle 13) · `journey` On
  your journey (the recurring thread from the first simulator session to the first scenic flight, principle
  16). Without a `title`, the head holds only the label. The last two types are proposed to the teacher lead
  (§13); the scaffold accepts them now.
- **Behaviour:** CSS only — a tinted plate with a 4 px stripe (dashed for `journey`) and an icon in the
  type's ink (§3.3). Callouts set `--svg-paper: var(--co-<type>-bg)`, so label halos in a figure inside a
  callout match, also in forced colours (§3.4).
- **No JS:** identical. **Accessibility:** `role="note"`; the label is real text, so it is read aloud,
  printed and never conveyed by colour alone.
- **Nesting:** a callout may contain prose, lists, tables, quotes, code and a `figure` of size `s` or `m`,
  nothing else (the nesting table is in §8.5).
- **Checker:** `data-type` is one of the eleven; the label text matches the type; `callout__head` is the
  first child. `reading/box-density` warns about more than two callouts in a row, more than three boxed
  blocks in a row with no prose paragraph between them (callouts, myths, analogies, worked examples and link
  cards all count), or more than three callouts in one `h2` section: a page of boxes stops being calm, on a
  phone it fills screens with plates and no prose, and the boxes stop standing out.

#### `:::myth` (WP3)

```html
<div class="myth">
  <p class="myth__row myth__row--myth"><span class="myth__label">Myth</span> Statement from the spec.</p>
  <p class="myth__row myth__row--reality"><span class="myth__label">Reality</span> Correction from the spec. <a class="cite" href="#src-4"><span class="visually-hidden">Source </span>4</a></p>
</div>
```

- **Optional third row** (proposed to the teacher lead, §13; the scaffold accepts it now): a spec line
  `Why it seems true:` after the reality becomes
  `<p class="myth__row myth__row--why"><span class="myth__label">Why it seems true</span> …</p>`, in smaller
  type. Refutations work better when they also explain why the myth is believable.
- **Behaviour:** CSS only — the myth row muted with a cross icon, the reality row in ink with a tick icon;
  myth and reality side by side when the container is at least 34rem wide, the "why" row full width below.
  Groups may repeat inside one block.
- **Accessibility:** "Myth", "Reality" and "Why it seems true" are visible words; icons are decorative.
- **Checker:** rows come in groups of myth → reality, optionally followed by one "why" row; the block starts
  with a myth.

#### `:::analogy` (WP3)

Proposed to the teacher lead (§13); the scaffold accepts it now. It gives an analogy and its limit the same
shape every time (`teacher.md` principle 7). The spec body has two lines, `Think of it like:` and
`Where it breaks:`.

```html
<div class="analogy">
  <p class="analogy__row analogy__row--like"><span class="analogy__label">Think of it like</span> A battery is a water tank…</p>
  <p class="analogy__row analogy__row--breaks"><span class="analogy__label">Where it breaks</span> Unlike water, …</p>
</div>
```

- **Behaviour:** CSS only — the myth block's shape, with a `bulb` icon; the two rows side by side when the
  container is at least 34rem wide.
- **No JS:** identical. **Accessibility:** both labels are visible words; no heading.
- **Checker:** exactly one "like" row followed by exactly one "breaks" row (an analogy without its limit is
  an error).

#### `:::deeper{title}` and `:::nerd{title}` (WP3)

```html
<details class="deeper" id="deeper-why-props-have-two-or-three-blades">
  <summary><span class="deeper__label">Go deeper</span> Why props have two or three blades <span class="deeper__time">2 min</span></summary>
  <div class="deeper__body"><p>…</p></div>
</details>

<details class="nerd" id="nerd-the-flight-time-formula">
  <summary><span class="nerd__label">Nerd box</span> The flight-time formula</summary>
  <div class="nerd__body"><p class="formula">…</p></div>
</details>
```

- **Length cue:** when a body has more than 150 words, the scaffold appends its reading time to the summary
  (`.deeper__time` or `.nerd__time`, at 200 words a minute, rounded up), so the reader knows how long the
  detour is before opening it.
- **Behaviour:** native disclosure. The `details` component opens a closed `<details>` when the URL
  fragment targets it or something inside it (on load and on `hashchange`; Chrome already does this), then
  re-scrolls to the target, because opening moves the layout. It opens all of them before printing
  (restoring them afterwards). When an open body is taller than the viewport, it adds a "Close this box"
  button at the end of the body (visible text "Close"), which collapses the box, scrolls its summary back
  into view and focuses it, so a phone reader never has to scroll back up to get out. `summary` is at least
  44 px tall. Nerd boxes use a sunken plate and allow a more technical register.
- **No JS:** fully functional; the browser's find-in-page opens matches. **Accessibility:** native; the
  summary reads "Go deeper, Why props have two or three blades, 2 min".
- **Checker:** `<summary>` is the first child and contains the label and a non-empty title; the time, when
  present, matches the body's length; the id follows §1.5.

#### `:::link{url title creator kind duration date verdict}` — the link card (WP3)

```html
<div class="link-card" data-kind="video" data-verdict="excellent" data-role="lesson" data-lang="hi">
  <p class="link-card__kicker">Part of this lesson · Video · 14 min · In Hindi</p>
  <p class="link-card__title">Title of the resource</p>
  <p class="link-card__meta">Creator name · <time datetime="2025-08">Aug 2025</time> · <span class="link-card__verdict">Our verdict: Excellent</span> <time class="asof" datetime="2026-11">as of Nov 2026</time></p>
  <dl class="link-card__notes">
    <div><dt>Why</dt><dd>One line on why it is worth the learner's time.</dd></div>
    <div><dt>Look for</dt><dd>What to pay attention to.</dd></div>
    <div><dt>Caveat</dt><dd>For example: US prices, or screenshots of older firmware.</dd></div>
  </dl>
  <p class="link-card__go"><a href="https://www.youtube.com/watch?v=example" hreflang="hi" target="_blank" rel="noopener noreferrer">Go watch this on youtube.com · 14 min<span class="visually-hidden">: Title of the resource</span></a></p>
</div>
```

- **Lesson or further.** In a section whose `link_or_build` decision is LINK, the card *is* the teaching:
  the scaffold writes `data-role="lesson"` and the kicker starts "Part of this lesson". In a BOTH section it
  is a way to go deeper: `data-role="further"`, "To go further" (§4.2). Only `lesson` videos count towards
  the chapter head's minutes; the Recommended links page and search show the role (§6.5, §6.6).
- **The card ends with its action.** The one link is a full-width row at the end ("Go watch this on
  youtube.com · 14 min ↗"), at least 44 px tall, in the accent colour, with a visited colour
  (`--c-link-visited`), so a phone reader who has read the notes does not have to scroll back up, sees the
  time cost again where they decide, and later sees what they have already opened. The title above is plain
  text. The host comes from the URL (the scaffold writes it, without `www.`), so the reader knows where the
  link leads.
- **Kinds and action text:** `video` "Go watch this"; `article`, `docs` "Go read this"; `course` "Take this
  course"; `interactive`, `tool` "Go try this". **Verdicts:** `excellent` or `good` only (teachers link only
  what the dossier rates EXCELLENT or GOOD).
- **Required, as `PROJECT.md` §4 principle 9 and `teacher.md` say:** `Why` and `Look for` (errors when
  missing), and `duration` for `video`, `course` and `article` (an error; a warning for `docs`, `tool` and
  `interactive`, where a time may not apply). `Caveat` is optional. A missing required line becomes a
  `data-todo` placeholder in the scaffold, so the page cannot ship until the teacher supplies it.
- **Optional attributes** (proposed, §13): `lang`, the resource's language when it is not English (a BCP 47
  tag; shown in the kicker as "In Hindi", written as `data-lang` on the card and `hreflang` on its link), and
  `checked="YYYY-MM"`, the month the verdict was last confirmed, rendered as an as-of stamp after the
  verdict. It ages like any stamp (" · may be out of date") and appears in `--report asof`, so a verdict
  never silently outlives the resource. The title gets a `lang` of its own only when it is written in that
  language (Devanagari is wrapped automatically, §4.1): a Hindi video often has an English title.
- **Behaviour:** CSS only — a prominent plate with the kind icon. One link, one clear target.
- **No JS:** identical. **Accessibility:** the link's name starts with its visible text and adds the title
  ("Go watch this on youtube.com · 14 min: Title of the resource"), so a list of links stays unambiguous;
  "(opens in a new tab)" is the CSS alternative text of the arrow.
- **Checker:** exactly one external `https` link, in `.link-card__go`, with `target="_blank"` and
  `rel="noopener noreferrer"`; its visible text is the kind's action plus "on <host>" with the real host,
  plus " · {n} min" when the card has a `duration`; valid kind, verdict, role, `datetime` and `lang`
  (`hreflang` equal to it); "Why" and "Look for" present; `duration` as above; a warning when `checked` is
  missing, so verdicts are re-confirmed.

#### `:::figure{id alt kind=svg-diagram}` (WP6)

```html
<figure class="figure" id="fig-four-forces">
  <svg class="diagram diagram--m" viewBox="0 0 400 260" role="img" aria-labelledby="fig-four-forces-title">
    <title id="fig-four-forces-title">Alt text from the spec, describing what the diagram shows.</title>
    <!-- the drawing: §7 -->
  </svg>
  <figcaption>Caption from the spec.</figcaption>
</figure>
```

- **Sizes:** `diagram--s`, `diagram--m` (default) or `diagram--l` (§7.4). A `diagram--l` figure also gets
  `class="figure figure--l l-wide"` and must contain a second, compact drawing after the large one:

  ```html
  <svg class="diagram diagram--compact" viewBox="0 0 400 480" role="img" aria-labelledby="fig-drone-sizes-compact-title">
    <title id="fig-drone-sizes-compact-title">The same alt text from the spec.</title>
    <!-- a rearranged drawing; its own ids start with fig-drone-sizes-compact- -->
  </svg>
  ```

  The compact variant is the default: it shows outside any container query, and the large one shows instead
  only inside `@container (min-width: 36rem)`. A browser without container queries therefore always gets
  the compact drawing (§0.4). The hidden variant is `display: none`, so it leaves the accessibility tree;
  each variant has its own `<title>` (the same alt text), and neither references an id inside the other,
  because gradients, clip paths and markers inside a `display: none` SVG do not render.
- **Long description** for complex diagrams, after the SVG:
  `<details class="figure__desc"><summary>Describe this figure in words</summary><p>…</p></details>`.
- **Zoom:** the `figures` component gives every informative figure an "Enlarge figure" button, an icon
  button overlaid in the figure's top corner (so adding it never shifts the page). CSS shows it below 30em,
  whenever Text size is Large or Larger (`[data-text]`), and on every width for figures marked
  `data-zoom` (detailed diagrams such as wiring). It moves the SVG into a full-screen `<dialog>` and back on
  close (moved, not cloned, so ids stay unique); for a `diagram--l` figure it moves the large variant, which
  the dialog always shows at full size, with pinch-zoom available.
- **Raster images** (rare): `<img src="how-a-quad-flies/img/name.webp" alt="…" width="800" height="450" loading="lazy" decoding="async">`.
- **Behaviour:** CSS only, except zoom (`figures` component). **No JS:** identical, without zoom.
- **Accessibility:** `role="img"` with `aria-labelledby` pointing at the `<title>`; decorative SVGs carry
  `aria-hidden="true"` instead.
- **Checker:** `viewBox` present; `diagram` plus exactly one size class; `<title>` first and non-empty; no
  colour literals, `style` attributes, `<style>` or `<script>` inside; every id inside starts with the
  figure id; `<figcaption>` present; `diagram--l` has its compact variant, whose title id and other ids
  follow §1.5 and which shares no id references with the large one; labels use label classes and meet the
  size minimum (§7.3, §7.4).

#### `:::interactive{id title}` (WP5)

```html
<div class="interactive l-wide" data-component="interactive" id="flight-time-calculator" data-layout="side">
  <h3>How long will my battery last?</h3>
  <p class="interactive__prompt">Try a bigger battery, then a heavier throttle hand.</p>
  <p class="interactive__predict"><span class="interactive__label">Predict</span> If you double the capacity, what happens to the flight time?</p>
  <div class="interactive__fallback">
    <p>The key insight in words, from the spec's "No-JS fallback".</p>
    <div class="table" data-component="table"><table>
      <caption>Flight time at an average draw of 25 A</caption>
      <thead><tr><th scope="col">Pack</th><th scope="col">Flight time</th></tr></thead>
      <tbody><tr data-inputs="cells=4 capacity=1500 current=25"><th scope="row">4S 1500 mAh</th><td data-output="minutes">≈&nbsp;2.9&nbsp;min</td></tr></tbody>
    </table></div>
  </div>
  <details class="interactive__notice">
    <summary>What to notice</summary>
    <p>The relationship in one or two sentences, from the spec's "Notice:" line.</p>
  </details>
</div>
```

*(Illustrative wording.)*

- **Prompt (required on chapter pages):** the "try this" line, from the spec's `Prompt:` line (proposed as a
  required line, §13). Without one the scaffold writes a `data-todo` placeholder, so the page cannot ship.
  The calculators hub and the search index show the prompt, so a widget met out of context still tells the
  reader what to do.
- **What to notice:** a closed disclosure after the widget, from the spec's `Notice:` line (proposed, §13)
  or, when the spec has none, the first paragraph of the No-JS fallback, copied by the scaffold. It is
  authored markup outside the fallback, so it stays available with JavaScript: the reader discovers first and
  confirms afterwards.
- **Predict (optional):** from a `Predict:` line (proposed, §13), shown above the controls as a static
  question. Predicting before trying improves learning; recording the guess is a later change request (§13).
  A `Predict:` line requires a `Notice:` line written to answer it: without one the scaffold writes a
  `data-todo` placeholder in the notice, so a prediction is never left unresolved.
- **Layouts:** `data-layout="side"` (default: controls beside the stage when the container is at least
  40rem wide, stacked below that) or `"stack"` (always stage → readouts → controls, controls in the thumb
  zone). Add `data-osd` to overlay the primary readout on the stage like a goggle display.
- **On a phone, cause and effect stay in view (binding).** On a 360 × 640 viewport the stage — or at least
  the primary readout —, the widget's current message and the control being used are visible together.
  Below a 40rem container width, and while the viewport is at least 34em tall (`@media (min-height: 34em)`;
  in a landscape phone the panel simply scrolls, because a sticky view would cover most of the screen), the
  toolkit makes `.interactive__view` (the stage, the primary readout and the message line, §5.6)
  `position: sticky` at `top: var(--sticky-top)` (§3.7), within the block, so it never sits under a sticky
  header, and caps the stage at 40% of the viewport height (`max-height: 40vh; max-height: 40svh;`, fallback
  first), while the controls scroll beneath it. Every focusable control gets
  `scroll-margin-top: calc(var(--sticky-top) + var(--view-h) + var(--sp-3))`, where the stage helper keeps
  `--view-h` equal to the view's height, so keyboard focus never lands under the view (WCAG 2.4.11). A
  readouts-only calculator keeps just its primary readout and message line sticky. The v1.1 form of this
  rule was verified in headless Chrome 157 at 360 × 640 with five controls: the stage, the readout and the
  focused control stayed visible together from the first control to the last. The margin must sit on the
  focusable element itself, not on its wrapper, and neither `.interactive` nor its panel may set
  `overflow`, which would stop `sticky` working. The rule applies wherever the container is narrow, so also
  in a `.duo` on a laptop and at a larger Text size (§3.7), which the smoke probes check.
- **Stages that stack must not shrink.** The 40% cap would scale a tall `fit: 'scale'` stage down, and its
  labels with it (a 360 × 450 stage would show 16-unit labels at about 9 px), so a `scale` stage is at most
  0.7 × its width (for example 360 × 250, which stays under the cap on a 360 × 640 screen); a taller drawing
  uses `fit: 'fluid'` and lays out a compact arrangement when `stage.h` is small (§5.6, §7.4).
- **Behaviour:** the `interactive` component initialises lazily, when the block comes within 600 px of the
  viewport. It looks up `FPV.interactives[id]` and its model, builds the panel (§5.6) before the fallback,
  and only then marks the fallback `data-fallback`. If the block is above the viewport when it mounts (the
  reader jumped past it), the visible content must not move: browsers with scroll anchoring
  (`CSS.supports('overflow-anchor', 'auto')`) handle it, and elsewhere the toolkit scrolls by the change in
  height with `behavior: 'instant'` (§3.8). It also sets `data-fits` for `.duo` (§3.7).
- **No JS, or any error:** the fallback stays visible. **Print:** the fallback and the opened notice print;
  the panel does not.
- **Accessibility:** labelled native controls, values with units, a debounced live summary sentence, and a
  stage exposed as an image whose name is that summary (§5.6). "Show as a table" reveals the fallback as a
  text alternative.
- **The fallback's numbers are tested (Law 6).** Every fallback-table row that shows model results carries
  its inputs in `data-inputs` (inputs not named take their defaults), and every such cell names its output
  in `data-output`. `models.test.js` recomputes those rows with the model and compares the cell text with
  the readout formatting (§5.7), so the table a reader sees without JavaScript, in print and under "Show as
  a table" can never drift from the widget.
- **The `data-inputs` grammar.** Space-separated `name=value` pairs with no spaces inside a pair; each value
  is parsed by its input's control: a decimal number for `range` and `number`; for `select` and `radio`,
  the option whose `String(option.value)` equals the text; `true` or `false` for `toggle`. An unknown name,
  a value that does not parse, a repeated name, or a value that `FPV.ui.normalize` would change (clamp,
  snap or replace) fails the test, so a row can never pass by coincidence or test a different row from the
  one shown.
- **Checker:** id unique across the site; a script included by the page defines it
  (`FPV.defineInteractive('<id>'`) and the model it names is loaded before that script; heading present;
  prompt present on chapter pages; fallback non-empty; notice present; `data-inputs` and `data-output` name
  real inputs and outputs of the model. (That the element hosts no other component is checked once, by the
  generic `component/known`.)

#### `:::table{caption sortable filterable}` and plain Markdown tables (WP3)

```html
<div class="table" data-component="table" data-sortable data-filterable role="group" tabindex="0" aria-labelledby="flight-time-at-an-average-draw-of-25-a">
  <table>
    <caption id="flight-time-at-an-average-draw-of-25-a">Flight time at an average draw of 25 A (example values)</caption>
    <thead>
      <tr><th scope="col">Pack</th><th scope="col" data-sort="number">Capacity (mAh)</th><th scope="col" data-sort="number">Flight time (min)</th><th scope="col" data-sort="inr">Price</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Small</th><td data-value="1300">1300</td><td data-value="2.5">≈ 2.5</td><td data-value="2400">₹2,400</td></tr>
    </tbody>
  </table>
</div>
```

- A plain Markdown table in the spec becomes the same markup without `data-sortable`/`data-filterable` and
  without a caption; the scaffold gives its `<table>` an `aria-labelledby` pointing at the nearest heading.
- **Wide tables scroll with the keyboard, even without JavaScript.** For a table with more than three
  columns, the scaffold writes `role="group"`, `tabindex="0"` and `aria-labelledby` (the caption, which gets
  a page-unique id from its text) on the wrapper, because Safari does not make scrolling boxes focusable on
  its own. `role="group"` names the box without adding a landmark (§4.0, rule 6).
- **Sort types** (`data-sort`): `text` (default), `number`, `inr`, `none`. Cells may carry `data-value` (a
  raw number) so "≈ 22 g" or "₹8,000–₹12,000" sort correctly; without it, the first number in the text is
  used (₹, commas and ≈ ignored).
- **Behaviour:** a `ResizeObserver` (through `FPV.dom.observe`) re-checks overflow whenever the wrapper's
  size changes: an overflowing wrapper gets the group role, `tabindex="0"`, its label and a fade cue at the
  edge (set with `FPV.dom.attr`); one that fits loses the tab stop, so keyboard users are not sent through
  boxes that do not scroll. `data-sortable` moves each sortable header's text into a button with
  `FPV.dom.move` ("Sort by Capacity (mAh)", marked `data-print` so the header still prints as text), so a
  failure puts the text back before the button goes (§4.0, rule 5), and keeps `aria-sort` current. `data-filterable` adds a labelled "Filter rows" field and a
  polite "Showing 5 of 12 rows" count; rows it hides carry `data-filtered`, which is hidden on screen only,
  so print shows every row. The pure helpers `parseSortValue(text, type)` and `compare(a, b, type)` are
  attached to the component for Node tests.
- **No JS:** a normal table inside a horizontally scrollable wrapper with a sticky first column; nothing
  else on the page scrolls sideways.
- **Accessibility:** caption (or `aria-labelledby`), `scope` on every `th`, sort state in `aria-sort`,
  polite live count.
- **Checker:** caption or label present; every `th` has `scope`; `data-sort` values valid; every cell in a
  numeric column parses as a number or has `data-value`; wrappers of tables with more than three columns
  carry `role="group"`, `tabindex="0"` and a resolving `aria-labelledby` (`role="region"` is rejected
  page-wide by `ban/html`).

#### `:::steps{title}` (WP3)

```html
<div class="steps">
  <h3 id="your-first-charge">Your first charge</h3>
  <ol class="steps__list">
    <li><p class="steps__title">Check the pack</p><p>Text from the spec.</p></li>
  </ol>
</div>
```

- **Behaviour:** CSS only — large numbered markers joined by a thin line (real list numbers for assistive
  technology). **Checker:** every item starts with `.steps__title` (from the spec's `**Title** — text`).

#### `:::timeline{title}` (WP3)

```html
<div class="timeline">
  <h3 id="your-first-three-months">Your first three months</h3>
  <ol class="timeline__list">
    <li><p class="timeline__when">Weeks 1–2</p><p>Description from the spec.</p></li>
  </ol>
</div>
```

- **Behaviour:** CSS only — a vertical line with marigold markers; when the container is at least 36rem
  wide the "when" label sits in a left column. Vertical everywhere, readable at 320 px.
- **Checker:** every item starts with `.timeline__when` (from the spec's `Label :: description`).

#### `:::example{title}` — the worked example (WP3)

Proposed to the teacher lead as a backwards-compatible directive (§13); the scaffold accepts it now. It
gives "real numbers, with the arithmetic shown" (`teacher.md` principle 6) one scannable shape in every
chapter: given → steps with units → answer, then "your turn". Spec body:

```text
:::example{title="Flight time of a 4S 1500 mAh pack"}
Given: a 4S 1500 mAh pack; the quad draws 25 A on average.
1. Plan to use 80% of the capacity.
   Formula: 1500 mAh × 0.8 = 1200 mAh = 1.2 Ah
2. Divide by the current and turn hours into minutes.
   Formula: 1.2 Ah ÷ 25 A × 60 ≈ 2.9 min
Answer: about 2.9 minutes of flying [^4].
Your turn: How long would a 1300 mAh pack last at the same current?
Your turn answer: 1.3 Ah × 0.8 ÷ 25 A × 60 ≈ 2.5 min.
:::
```

*(Illustrative numbers, the example of `lesson-spec-format.md` §4.)*

```html
<div class="example">
  <p class="example__kicker">Worked example</p>
  <h3 id="flight-time-of-a-4s-1500-mah-pack">Flight time of a 4S 1500 mAh pack</h3>
  <p class="example__given"><span class="example__label">Given</span> a 4S 1500&nbsp;mAh pack; the quad draws 25&nbsp;A on average.</p>
  <ol class="example__steps">
    <li><p>Plan to use 80% of the capacity.</p><p class="formula">…</p></li>
    <li><p>Divide by the current and turn hours into minutes.</p><p class="formula">…</p></li>
  </ol>
  <p class="example__answer"><span class="example__label">Answer</span> about 2.9 minutes of flying <a class="cite" href="#src-4"><span class="visually-hidden">Source </span>4</a>.</p>
  <div class="example__try">
    <p><span class="example__label">Your turn</span> How long would a 1300&nbsp;mAh pack last at the same current?</p>
    <details><summary>Show the answer</summary><p class="formula">…</p></details>
  </div>
</div>
```

- **Behaviour:** CSS only — a plate with the `pencil` icon; numbered steps; formula lines in tabular
  figures (§4.1, so long ones break only after an operator); the answer row set off by a rule in ink
  (`--c-text`), not marigold, which marks only the learner's journey and progress (§3.1). "Your turn" hides
  its answer in a native disclosure, so the reader tries first.
- **No JS:** identical; prints with the disclosure opened.
- **Accessibility:** a real heading and list; labels are visible words.
- **Checker:** kicker, heading and at least one step present; exactly one answer row; "Your turn", when
  present, has its answer in the disclosure.

#### `:::checklist{id title persist}` (WP4)

```html
<div class="checklist" data-component="checklist" id="pre-flight-checklist" data-persist>
  <h3>Pre-flight checklist</h3>
  <ul class="checklist__items">
    <li><label><input type="checkbox" value="props-tight-and-on-the-correct-motors"> Props tight and on the correct motors</label></li>
  </ul>
</div>
```

- Each checkbox `value` is `slug(item text)`, so fixing a typo in one item does not scramble saved ticks
  for the others. Item text is a text-only context (§4.1); a citation or as-of stamp for an item goes after
  its `<label>`, inside the same `<li>`.
- **Behaviour:** with `data-persist`, restores ticks from `fpv:v1:checklist:<id>`, saves each tick with
  `FPV.store.update` (so ticks made in two tabs merge) and follows other tabs through `FPV.store.watch`
  (§5.3 is this component). Adds a polite "3 of 8 done", "Clear all" and "Print this checklist". "Clear all"
  is replaced in place by "Undo", which restores the ticks and stays until the next tick — a mis-tap
  halfway through a pre-flight check costs nothing, and a toast would vanish too soon. Under persistent
  checklists the component also shows the hint "No signal where you fly? Print this checklist or save it as a
  PDF before you go." "Print this checklist" sets `data-print-only` on `<html>` and `data-print-keep` on
  this checklist and its ancestors inside `<main>`, then calls `print()`; `print.css` then prints only this
  checklist, with empty boxes (§9.4). On phones `print()` may return at once and `afterprint` may fire before
  the browser takes its print snapshot, so the attributes, which affect print media only, are removed not
  on `afterprint` but on the reader's next `pointerdown` or `keydown`, or on a `beforeprint` that this
  button did not start (printing from the browser's menu prints the whole page). §9.5 tests it on phones.
- **No JS:** working checkboxes that are not saved; printing gives the whole page with the boxes as ticked.
- **Accessibility:** native checkboxes wrapped in labels; each row at least 44 px tall and fully clickable;
  focus moves from "Clear all" to "Undo" and back, so it is never lost.
- **Checker:** `id` required with `data-persist` and unique across the site; items are
  `label > input[type=checkbox]` plus text, optionally followed by citations or stamps outside the label;
  values unique within the list.

#### `:::wizard{id title}` (WP4)

```html
<div class="wizard" data-component="wizard" id="do-i-need-permission">
  <h3>Do I need permission to fly here?</h3>
  <ol class="wizard__nodes">
    <li class="wizard__node" id="do-i-need-permission--q1" data-start>
      <p class="wizard__q">How much does your drone weigh at take-off?</p>
      <ul class="wizard__options">
        <li><a href="#do-i-need-permission--q2">250 g or less</a></li>
        <li><a href="#do-i-need-permission--q3">More than 250 g, up to 2 kg</a></li>
      </ul>
    </li>
    <!-- …more question nodes… -->
    <li class="wizard__node wizard__result" id="do-i-need-permission--r-nano-green">
      <p>Result text from the spec, with its citations and as-of stamp.</p>
      <p class="wizard__disclaimer">This tool is educational, not legal advice. Rules change: check the current official rules before you fly.</p>
    </li>
  </ol>
</div>
```

*(Illustrative wording.)* Spec node names are kebab-cased (`r_nano_green` → `r-nano-green`). Every result
node ends with the canonical disclaimer, which `lesson-spec-format.md` §5 requires: the scaffold appends it,
so teachers leave it out of their result text (§13 asks the teacher lead to change that line of the spec
format), and the scaffold reports any result whose own last sentence mentions legal advice or the official
rules as a probable duplicate.

- **Behaviour:** shows only the current node (the others carry `data-fallback`, so print shows them all), a
  "Your answers so far" trail, and "Back" and "Start over" buttons. Choosing an option shows its target node
  and moves focus to the new question or result (`tabindex="-1"`), so screen readers read it without a live
  region. "Back" restores the earlier choice (WCAG 3.3.7). The component writes the current node's id to
  the URL fragment with `history.replaceState` (no new history entry, no scrolling; skipped if it throws,
  §0.3), so a result can be bookmarked, shared and reopened: on load, a fragment naming one of the wizard's
  nodes shows that node (with "Start over"; the trail only covers choices made in this visit).
- **No JS:** every node is visible as an ordered list; option links jump to the next node and `:target`
  highlights it, so the decision tree works with no script at all.
- **Accessibility:** options stay links in both modes (they lead somewhere); option text is a text-only
  context (§4.1); the trail is a list.
- **Checker:** exactly one `data-start`; every option targets a node of the same wizard; every node is
  reachable; no cycles; every question has at least two options; at least one result; every result ends
  with the disclaimer. The graph check reuses the component's pure helper
  `FPV.components.wizard.validateGraph(graph)`.

#### `:::quiz{id}` (WP4)

```html
<div class="quiz" data-component="quiz" id="quad-flight-quiz">
  <h2 id="check-your-understanding">Check your understanding</h2>
  <ol class="quiz__items">
    <li class="quiz__item">
      <p class="quiz__question">Why do two of a quad's propellers spin clockwise and two anticlockwise?</p>
      <ol class="quiz__options" type="A">
        <li>To make it faster</li>
        <li data-correct>So their torques cancel and the drone doesn't spin</li>
        <li>Because the motors are cheaper that way</li>
      </ol>
      <details class="quiz__answer">
        <summary>Show the answer</summary>
        <ol class="quiz__explanations" type="A">
          <li>Explanation of option A, from the spec.</li>
          <li data-correct>Explanation of option B.</li>
          <li>Explanation of option C.</li>
        </ol>
        <p class="quiz__review"><a href="#thrust-in-one-picture">Review this: Thrust in one picture</a></p>
      </details>
    </li>
  </ol>
</div>
```

- Options and explanations are lettered A, B, C by the browser (`type="A"`), so a reader without
  JavaScript can match them. The spec's `- [x] option — explanation` lines are split at the first " — ".
  Questions and options are text-only contexts (§4.1); explanations are markup.
- **Review line (optional; proposed, §13):** a `Review: chapter:id#slug` (or `#slug`) line after a
  question's options becomes the `quiz__review` link, "Review this: <section title>", with the title taken
  from the target heading, so a wrong answer leads back to the teaching.
- **Behaviour:** each item becomes a `<fieldset>` with the question as `<legend>`, one radio per option,
  and a "Check answer" button (primary; never check-on-select: arrow keys move between radios). Each
  option's label keeps its letter (`<span class="quiz__letter">A</span>` before the text, part of the
  label's name), and every explanation shown in feedback starts with the same letter and the option's text,
  so an explanation can always be matched to its option. Feedback appears in a `role="status"` region, in
  two stages, so every explanation the teacher wrote is read:
  - **Wrong:** "Not quite" with an icon, the explanation of each chosen option only (marked "Your answer";
    for "Choose all that apply", every option chosen), the review link if there is one, and two actions:
    "Try again" (primary), which clears the choice for a second, effortful attempt, and "Show the answer"
    (quiet). The right answer is not given away.
  - **Correct, or after "Show the answer":** "Correct" (or "The answer") with an icon, then the full list of
    explanations, lettered, each option marked in words "Your answer" and "Correct answer" where they
    apply. The item is then finished.

  Explanations are copied from the authored list with `FPV.dom.cloneContent()`, so terms and citations in
  them keep working and no id is duplicated. After the last item: "You got 4 of 5 right first time" and
  "Retry quiz"; the score counts only answers right at the first check, and the scores of the first attempt,
  the best attempt and the latest attempt go to `FPV.progress.recordQuiz`. When a result is stored, the
  quiz shows "Last time: 4 of 5 right first time" above its first question, so a learner who retries can see
  how they did. More than one `data-correct` renders checkboxes and the hint "Choose all that apply"; an
  answer is right when the chosen set equals the correct set. Focus never lands on a removed or hidden
  element.
- **Quick check** (proposed to the teacher lead, §13; the scaffold accepts it now): `:::quiz{id kind=check}`
  with one or two questions is a short retrieval check inside a content section, not a chapter section. It
  renders as `<div class="quiz" data-component="quiz" data-kind="check" id="…">` with an `h3`
  "Quick check" (id `quick-check`, §1.5) one level below its section, the same items, behaviour and
  feedback, and is recorded like a quiz. It is exempt from the 3–6 count, from `reading/order` and from the
  rule that prose after a quiz needs a new `h2`. Short tests between parts of a lesson keep attention and
  improve learning (Szpunar, Khan and Schacter, 2013).
- **No JS:** a paper quiz: lettered options, and "Show the answer" reveals all explanations and the review
  link.
- **Accessibility:** fieldset and legend, native inputs, feedback as words plus icon, never colour alone.
- **Checker:** `id` unique across the site; 3–6 items (warning outside that range), or 1–2 for a quick check;
  each item has at least two options, at least one `data-correct`, and exactly as many explanations as
  options, with `data-correct` on the same positions; review links resolve. A quiz that is not a quick check
  must not be followed by prose without a new `h2`. `reading/order` warns when a chapter has no quiz
  (`teacher.md` principle 9).

#### `:::flashcards{id}` (WP4)

```html
<div class="flashcards" data-component="flashcards" id="quad-flight-cards">
  <h3>Flashcards</h3>
  <dl class="flashcards__list">
    <div class="flashcards__card"><dt>Thrust</dt><dd>Back of the card, from the spec.</dd></div>
  </dl>
</div>
```

- **Behaviour:** a deck showing one card at a time: "Show answer" (the primary button; `aria-expanded`; the
  answer appears below the term and is announced politely), then "I knew it" or "Not yet", two equal
  buttons. "Previous card", "Next card" and "Card 3 of 12" form a quieter row; "Shuffle" and "Start again"
  sit in the secondary row (§4.0, rule 9). ← and → work while the deck has focus; swiping is optional sugar
  (the buttons are always there). A flip animation runs only when motion is allowed. The authored list
  carries `data-fallback`.
- **Spaced review.** Each card is keyed by `slug(front)`. "I knew it" moves the card up one box, and it is
  due again after 1, 3, 7 and then 21 days; "Not yet" puts it back in the first box, so it returns later in
  this session. Opening the deck shows the cards that are due (all of them the first time). The state lives
  in `fpv:v1:flashcards:<id>` as `{ v: 1, chapter, cards: { <slug>: { box, due, seen } } }` (§6.8), where
  `chapter` is `FPV.page.chapter`, so the progress summary, the chapter head and a later cross-chapter
  Review page (§13) can link to the deck without a lookup. The pure helpers `nextCard(state, deck, today)`,
  `rate(state, slug, knew, today)`, `due(state, today)` (the number of due cards) and `valid(value)` are
  attached to the component for Node tests and for the shell; `today` is always a parameter, and the
  component takes it from `FPV.fmt.today()` (§5.4).
- **Bringing the learner back.** Spacing works only if the learner returns at the right time, so the due
  cards are surfaced outside the deck: the progress summary on the home page and the roadmap says "12
  flashcards are due for review: How a Quadcopter Flies (5), Batteries and Flight Time (7)", each chapter
  linking to its deck, and a completed chapter's head shows "5 flashcards due" (§4.2, §4.4). Both count from
  storage alone, with `FPV.components.flashcards.due`, and say nothing when `flashcards.js` is missing.
- **End state.** After the last due card: "You knew 9 of 12" · "Review the 3 ‘Not yet’ cards" · "Start
  again". When nothing is due on opening: "Nothing to review today. Cards you knew come back after 1, 3, 7
  and 21 days." with "Review all cards".
- **No JS:** a readable list of terms and definitions.
- **Checker:** `id` unique across the site; at least three cards; each card has exactly one `dt` and one
  `dd`; fronts unique within the deck (they key the saved state).

#### `:::slides{title}` (WP4)

```html
<div class="slides" data-component="slides">
  <h3 id="this-chapter-in-five-slides">This chapter in five slides</h3>
  <ol class="slides__deck">
    <li class="slide"><h4 class="slide__title">Slide title</h4><ul><li>Up to five bullets</li></ul></li>
  </ol>
</div>
```

- **Behaviour:** an inline carousel following the APG carousel pattern (`aria-roledescription="carousel"`
  on the deck, each slide a group labelled "2 of 5", "Previous slide" and "Next slide", a polite "Slide 2
  of 5"; never auto-advancing; ← and → while focused; swipe as sugar). Slides other than the current one
  carry `data-fallback`, and the carousel layout is screen-only, so print shows every slide. **Full screen**
  (the chapter head offers the same as "Recap in {n} slides") moves the deck into a full-screen `<dialog>`
  with large type: ←/→, Page Up/Page Down, Space, Home, End, swipe, Esc or "Exit full screen" to leave. The
  deck moves back on close (with `FPV.dom.move`). The instance API exposes `present()`. Slide bullets can
  hold term and citation buttons: Escape with a definition open closes only the definition and returns
  focus to its term; a second Escape leaves full screen (§5.5).
- **No JS:** the slides stack vertically as cards. **Print:** cards.
- **Checker:** at least two slides, each with a title; more than five bullets is a warning.

#### `:::takeaways` and `:::for-you` (WP3)

```html
<div class="takeaways">
  <h2 id="takeaways">Key takeaways</h2>
  <ul><li>…</li></ul>
</div>

<div class="for-you">
  <h2 id="for-you">What this means for you</h2>
  <p>…</p>
</div>
```

- **Behaviour:** CSS only — distinctive plates. Takeaways get marigold ticks; "What this means for you"
  gets a marigold stripe and the `signpost` icon, because this is where the learner's own decisions are.
  Neither uses teal, which is kept for things that can be touched (§3.1).
- **Checker:** exactly one of each per chapter; takeaways has 3–7 bullets (warning otherwise); their place
  in the chapter follows §4.6.

#### `:::next{chapter}` (WP3)

```html
<div class="next">
  <p class="next__label">Up next</p>
  <p class="next__title"><a href="motors-and-props.html" rel="next">Motors and Propellers</a></p>
  <p>One line on why, from the spec.</p>
</div>
```

- **Behaviour:** CSS only — a large card with one link, its title, at least 44 px tall. The card itself is
  not a hit area, because its description is a markup context that may hold term and citation buttons,
  which must never sit under a link's overlay (the same reason as the link card's plain title, §12). The
  `pager` component inserts "Mark this chapter as complete", its status line and the part's mini-trail just
  before this block (§4.4).
- **A planned target.** When the chapter it names is still `planned`, the link shows "Coming soon" (`xrefs`)
  and the `pager` adds one line to the end of the card: "Coming soon. Until then, continue with: <next
  published chapter>" (one link, the same chapter as the pager's "Next"), so the learner never sees two
  different next chapters, the more prominent of which leads nowhere. Without JavaScript the card stays as
  authored.
- **Checker:** the target chapter exists in the registry and the link text equals its title; a warning if
  it is not the next chapter in reading order (teachers may point elsewhere on purpose).

#### Sources (the required end section; WP3)

```html
<div class="sources">
  <h2 id="sources">Sources</h2>
  <ol class="sources__list">
    <li id="src-1" data-dossier="india-drone-rules-current" data-sid="S3">
      <cite><a href="https://example.org/page" target="_blank" rel="noopener noreferrer">Example source title</a></cite>
      — Publisher — <time datetime="2026-02">Feb 2026</time>
    </li>
  </ol>
  <p class="sources__all"><a href="../reference/sources.html">All sources used in this guide</a></p>
</div>
```

- One entry per line of the spec's Sources list, in order; `id="src-n"` matches the spec's number (use
  `<li value="n">` if the spec skips one). `data-dossier` and `data-sid` keep the chain back to the
  research and feed the global bibliography (§6.4). Undated sources say "undated".
- **Checker:** the last block in `<main>`; every `a.cite` resolves; an uncited source is a warning;
  external-link attributes present; `https`; `data-dossier` is one of the spec's `dossiers`.

#### Plain Markdown: the accepted subset (CSS WP3; renderer WP7)

A spec's prose may use exactly this Markdown, and nothing else. Anything outside it — images (figures and
rare raster images go through `:::figure`), horizontal rules, raw HTML, headings below `####`, footnote
definitions — is a spec problem: the scaffold writes a `data-todo` placeholder and lists it in its report.

| Spec | Markup | Contexts and notes |
|---|---|---|
| `## Title`, `### Title`, `#### Title` | `h2`, `h3`, `h4` with ids (§1.5) | `heading`. `#` is the chapter title and comes from the front matter |
| Paragraphs, `**bold**`, `*italic*`, `-` and `1.` lists (one level of nesting) | `p`, `strong`, `em`, `ul`, `ol` | `prose` |
| GFM tables | The `:::table` markup without sorting or filtering (§4.3) | `cell`, `header-cell` |
| `> quoted text` lines, optionally ending with `> — Who said it [^n]` | `<blockquote class="quote"><p>…</p><p class="quote__source">— Who said it <a class="cite" …>…</a></p></blockquote>` | `prose`; for the rules and official statements that the India-law chapters quote. The source line is printed and read as text, never only styled |
| `` `code` `` | `<code>` | Verbatim; no inline conventions inside |
| A fenced block (```) | `<pre class="code"><code>…</code></pre>` | Verbatim; it wraps (`white-space: pre-wrap`) and never scrolls, so it needs no tab stop; for settings and command lines in build chapters |

`base.css` (WP1) styles inline `code` and `kbd` (§3.10); `content.css` (WP3) styles `.quote` and `.code`;
`tools/lib/render.js` (WP7) writes the markup, calling `ctx.inline` for every piece of text.

#### `:::glossary-additions`

Not rendered in the chapter. `tools/build-data.js` reads these blocks straight from
`teaching/lessons/*.md` and merges them into the glossary (§6.3), so no one retypes a definition. A line may
name the section that really explains the term with `{explained="chapter-id#slug"}` (§6.3). Typos in
them are fixed by the teacher in the spec (engineers report them); the checker's spelling rule also scans
the generated glossary.

### 4.4 Page-level components

These live in the frozen regions or are added by the shell. Engineers write none of them.

| Component | Element | Owner | With JavaScript | Without |
|---|---|---|---|---|
| `theme-toggle` | Header button | WP2 | Toggles light and dark, stores the choice, keeps `aria-pressed` and the icon in sync, fires `fpv:theme` | Follows the device |
| `settings` | Header button | WP2 | Opens the Reading settings dialog (§3.11) | Hidden |
| `search` | Header button | WP2 | Opens the search dialog (also Ctrl+K / ⌘K) and lazy-loads the index (§6.5) | Hidden; "Glossary" and "All chapters" remain |
| `nav-menu` | Header button | WP2 | Opens the chapter drawer below 64em | Hidden |
| `site-nav` | `nav#site-nav` | WP2 | Renders parts and chapters from the registry, with completed ticks (plus visually hidden "completed"), `aria-current="page"`, and one `<details>` per part (the current part open; open parts remembered in `fpv:v1:nav`); planned chapters shown as "Coming soon" without a link; quick links to the reference pages | The "All chapters" link |
| `reading-progress` | Header bar | WP2 | A 3 px marigold line fixed to the top edge of the viewport, showing how far through the page you are (§2.7) | Hidden |
| `toc-button` | Header button | WP2 | On chapter pages from 48em to 80em: "On this page" opens the section list as a sheet; it resolves the `toc` instance when pressed, and if that is `null` opens a plain list from `FPV.dom.sections(main)` (§4.0, rule 10) | Hidden |
| `chapter-head` | `header.chapter-head` | WP2 | "Chapter 6 of 32", ticks on read prerequisites, "Continue where you left off", "Recap in {n} slides"; on a completed chapter, its date and due flashcards (§4.2) | The authored head |
| `toc` | `div.page__toc` | WP2 | Lists the page's `h2` headings: as a sticky rail from 80em (`top: var(--sticky-top)`), and as the sheet opened from the bottom bar or the header button below that, with the current section marked; scroll spy sets `aria-current="location"` and the position ("3 of 7"), and saves the section only from reading (§6.2) | Nothing; headings remain |
| `pager` | `div.pager` | WP2 | Previous and next chapters from the registry (planned chapters skipped). On chapter pages it also inserts, before `.next` (or before `.sources`), the "Mark this chapter as complete" toggle (`<button class="btn" aria-pressed>` with the `check` icon, so forced colours show its state, §3.10), a status line such as "Completed 16 Nov 2026" and the part's decorative mini-trail with its text equivalent; when the `.next` target is planned, the "Until then, continue with" line (§4.3) | The spec's "Up next" card |
| `bottom-bar` | `div.bottom-bar` | WP2 | Phone-only quick navigation with the reader's position (§2.7); without a `toc` instance, its section button opens the plain list and shows no position | Hidden |
| `xrefs` | `<main>` | WP2 | Marks links to `planned` pages anywhere on the page (content, header, sidebar, footer) "Coming soon" and shows a toast instead of navigating. One delegated click handler covers links added later; it re-scans for badges on every `fpv:ready` | Plain links |
| `contents` | Home page contents region | WP2 | Adds progress states (not started, in progress, complete; §6.2) to the generated contents list | The plain list |
| `progress-summary` | `<div class="progress-summary" data-component="progress-summary" hidden></div>` on the home page and roadmap | WP2 | "7 of 32 chapters complete · Continue: …" (the rule is in §6.2) with a marigold `.meter`, and, when flashcards are due, "{n} flashcards are due for review:" with one link per chapter's deck (§4.3) | Hidden |
| `intro` | `details.intro` in the frozen top region | WP2 | On each page that shows the note, adds one to `prefs.introSeen`; reveals "Got it" in its reserved row, which stores `intro: 'done'` in the preferences, removes `data-intro` and moves focus to `<main>` | Not shown |
| `terms`, `cites`, `asof`, `details` | `<main>` | WP3 | §4.1, §4.3, §6.3, §6.4 | Links and native disclosures |
| `filter-list` | Reference pages | WP3 | A labelled filter field and a live count for long lists: `<div class="filter-list" data-component="filter-list" data-for="glossary-list" data-label="Filter terms"></div>` before the list it filters | The full list |
| `figures` | `<main>` | WP6 | "Enlarge figure" for informative figures (§4.3) | No zoom |

The "On this page" disclosure that v1.0 inserted after the chapter head is gone: it pushed the hook down a
phone screen and shifted the page after first paint, and the bottom bar, the header button and the rail now
cover every width.

### 4.5 Class and attribute index

| Block | Classes the page contains | Classes added by JavaScript | Attributes |
|---|---|---|---|
| hook | `hook` | — | — |
| objectives | `objectives`, `objectives__list` | — | — |
| callout | `callout`, `callout__head`, `callout__label` | — | `data-type`, `role="note"` |
| myth | `myth`, `myth__row`, `myth__row--myth`, `myth__row--reality`, `myth__row--why`, `myth__label` | — | — |
| analogy | `analogy`, `analogy__row`, `analogy__row--like`, `analogy__row--breaks`, `analogy__label` | — | — |
| worked example | `example`, `example__kicker`, `example__given`, `example__label`, `example__steps`, `example__answer`, `example__try` | — | — |
| deeper, nerd | `deeper`, `deeper__label`, `deeper__time`, `deeper__body`; `nerd`, `nerd__label`, `nerd__time`, `nerd__body` | `details__close` | `id` |
| link card | `link-card`, `link-card__kicker`, `link-card__title`, `link-card__meta`, `link-card__verdict`, `link-card__notes`, `link-card__go` | — | `data-kind`, `data-verdict`, `data-role`, `data-lang`; `hreflang` on the link |
| figure | `figure`, `figure--l`, `figure__desc`, `diagram`, `diagram--s/m/l/compact`, diagram classes (§7.3), `kit`, `kit-<part>` | `figure__zoom` | `data-zoom`, `data-kit` |
| interactive | `interactive`, `interactive__prompt`, `interactive__predict`, `interactive__label`, `interactive__fallback`, `interactive__notice` | `interactive__kicker`, `interactive__panel`, `interactive__view`, `interactive__stage`, `interactive__osd`, `interactive__readouts`, `readout`, `interactive__flag`, `interactive__messages`, `interactive__message`, `interactive__presets`, `interactive__controls`, `interactive__more`, `control`, `control__head`, `control__label`, `control__value`, `control__input`, `control__entry`, `control__unit`, `control__help`, `interactive__actions`, `interactive__summary`, `interactive__status` | `data-component`, `data-layout`, `data-osd`, `data-fits` (added); `data-inputs` on fallback rows and `data-output` on their cells; `data-level` on messages and the flag; `data-type` on controls; `data-primary` on readouts; `--fill` on range inputs |
| table | `table` | `table__filter`, `table__count`, `table__sort` | `data-component`, `data-sortable`, `data-filterable`, `data-sort`, `data-value`; `role="group"`, `tabindex`, `aria-labelledby` on wide wrappers; `data-filtered` on rows (added) |
| steps | `steps`, `steps__list`, `steps__title` | — | — |
| timeline | `timeline`, `timeline__list`, `timeline__when` | — | — |
| checklist | `checklist`, `checklist__items` | `checklist__progress`, `checklist__actions`, `checklist__hint` | `data-component`, `data-persist`, `value` |
| wizard | `wizard`, `wizard__nodes`, `wizard__node`, `wizard__result`, `wizard__q`, `wizard__options`, `wizard__disclaimer` | `wizard__trail`, `wizard__nav` | `data-component`, `data-start` |
| quiz | `quiz`, `quiz__items`, `quiz__item`, `quiz__question`, `quiz__options`, `quiz__answer`, `quiz__explanations`, `quiz__review` | `quiz__form`, `quiz__letter`, `quiz__check`, `quiz__feedback`, `quiz__retry`, `quiz__reveal`, `quiz__score`, `quiz__last` | `data-component`, `data-correct`, `data-kind="check"` |
| flashcards | `flashcards`, `flashcards__list`, `flashcards__card` | `flashcards__deck`, `flashcards__face`, `flashcards__nav`, `flashcards__count`, `flashcards__end` | `data-component` |
| slides | `slides`, `slides__deck`, `slide`, `slide__title` | `slides__nav`, `slides__count`, `slides-present` | `data-component` |
| takeaways, for-you, next | `takeaways`; `for-you`; `next`, `next__label`, `next__title` | `chapter-done`, `chapter-done__status`, `chapter-done__trail` | — |
| sources | `sources`, `sources__list`, `sources__all` | — | `data-dossier`, `data-sid` |
| inline | `term`, `cite`, `cites`, `asof`, `formula`, `formula__part` | `asof__stale`, `badge` | `data-term`, `data-cites` (on the buttons) |
| heads | `chapter-head`, `chapter-head__part`, `chapter-head__meta`, `chapter-head__answers`, `chapter-head__actions`; `page-head`, `page-head__kicker`, `page-head__lead` | `chapter-head__number`, `chapter-head__read`, `chapter-head__continue`, `chapter-head__recap` | `data-component="chapter-head"`; `data-slides` on the actions row |
| intro (frozen) | `intro`, `intro__title`, `intro__list`, `intro__close` | — | `data-component="intro"`, `data-search="skip"` |
| layout and utilities | `l-wide`, `l-full`, `duo`, `duo__text`, `visually-hidden`, `nowrap`, `num`, `dev-banner` | — | `hidden`, `data-fallback`, `data-enhanced`, `data-print`; on `<html>` `data-print-only`, and `data-print-keep` on what it keeps |
| chapter CSS | `ch-*` only, defined in that chapter's CSS | — | — |

### 4.6 The order of a chapter

So that thirty-odd chapters by different teachers share one rhythm, a chapter's blocks come in this order
(proposed to the teacher lead, §13): the chapter head; the hook; the objectives; the content sections;
**Check your understanding** (the quiz, then the flashcards if any, as an `h3` inside that section); **Key
takeaways** (then the slides if any, as an `h3` inside that section); **What this means for you**;
"Mark this chapter as complete" (inserted by the pager); **Up next**; **Sources**. The learner retrieves
first and only then reads the summary, so the quiz never tests a list read seconds before, and every review
tool sits under the right heading in the outline. `reading/order` (WP3) warns about any other order;
blocks that a chapter does not have are simply skipped.

---

## 5. JavaScript architecture

### 5.1 The `window.FPV` namespace

`FPV` is the only global (`engineer.md`). Every file is one IIFE: `(function (FPV) { 'use strict'; … }(FPV));`.
Model files use `FPV.models['id'] = (function () { 'use strict'; … }());`.

| Member | Defined in (owner) | Purpose |
|---|---|---|
| `FPV.version`, `FPV.root`, `FPV.ok` | `core/boot.js` (WP2) | Framework version; site-root prefix from `data-root`; mustard-test result |
| `FPV.register(name, def)`, `FPV.defineInteractive(id, def)` | `core/boot.js` | Register a component; register an interactive's view |
| `FPV.components`, `FPV.interactives`, `FPV.models`, `FPV.data`, `FPV.ui` | `core/boot.js` | Registries, data and the UI helper namespace |
| `FPV.init(root)`, `FPV.instance(el, name)` | `core/fpv.js` (WP2) | Initialise components under `root` (automatic on `DOMContentLoaded`); a component instance's API |
| `FPV.on(name, fn)`, `FPV.emit(name, detail)` | `core/fpv.js` | Events (`fpv:<name>` CustomEvents on `document`) |
| `FPV.dom`, `FPV.store`, `FPV.prefs`, `FPV.load`, `FPV.log`, `FPV.url`, `FPV.page` | `core/fpv.js` | Utilities (§5.4) |
| `FPV.fmt` | `core/fmt.js` (WP2) | Pure number, unit, ₹, date and slug formatting, shared with the Node tools |
| `FPV.progress` | `core/progress.js` (WP2) | Reading progress and quiz scores, with a pure model for tests |
| `FPV.ui.popover`, `.dialog`, `.sheet`, `.layer`, `.announce`, `.toast` | `core/ui.js` (WP2) | Shared UI primitives (§5.5) |
| `FPV.search` | `search/search-core.js` (WP2, lazy) | Pure tokenizer, stemmer and ranking, shared with the index builder |
| `FPV.ui.normalize`, `.formatOutput` | `widgets/values.js` (WP5) | Pure: complete and clamp a widget's inputs; format an output exactly as its readout shows it (§5.6). Loaded by every model test |
| `FPV.ui.controls`, `.stage`, `.svg`, `.tween`, `.scale`, `.chart` | `widgets/*.js` (WP5) | The rest of the interactive toolkit (§5.6) |
| `FPV.ui.kit` | `kit/kit.js` (WP6) | Inserts illustration-kit parts into SVG stages (§7.7) |
| `FPV.models['<id>']` | `site/chapters/<id>/*.model.js` | Pure models |
| `FPV.data.course`, `.glossary`, `.searchIndex`, `.kit` | `site/assets/data/*.js` | Registry and generated data (§6) |

**Events** (listen with `FPV.on('theme', fn)`): `ready` `{ root }` after each initialisation pass and after
each lazy initialisation; `prefs` `{ prefs }`; `theme` `{ theme }` (the effective theme changed); `motion`
`{ reduced }`; `progress` `{ chapter }` (also when another tab changed progress); `section` `{ id, index,
count }` (scroll spy); `quiz` `{ id, score, total }`.

### 5.2 Lifecycle and component registry

1. `boot.js` (synchronous): namespace, mustard test, `js` class, saved preferences, layout hints.
2. The deferred files run and only register (§2.5).
3. On `DOMContentLoaded`, `FPV.init(document)` visits every `[data-component]` element in document order.
   The attribute may name several components (`data-component="terms cites asof"`).
4. Each component's `init(el, options)` runs inside its own `try`/`catch`. Success stores the returned API
   (`FPV.instance(el, name)`). Failure logs the error with `console.error` (so `tools/smoke.js` fails the
   page) and undoes that init's work: the `data-enhanced` nodes it created are removed, the controls it
   revealed are hidden again and its `data-fallback` marks are cleared, so the authored markup shows. The
   element then carries `data-state="ready"` or `"error"`, and `data-failed` names every component on it
   that failed.
5. A component marked `lazy: true` (the interactive) initialises when its element comes within 600 px of
   the viewport. An element that hosts a lazy component hosts nothing else (`component/known` enforces it).
6. `fpv:ready` fires after each pass and after each lazy initialisation. Calling `FPV.init(root)` again (for
   example after the search dialog renders) is idempotent per element and component.
7. Initialisation follows document order, so **no component depends on another's initialisation**
   (§4.0, rule 10): the chapter head decides on "Recap in {n} slides" from its markup and resolves the slides
   instance only on click; `xrefs` handles clicks with one delegated listener and re-scans for badges on every
   `fpv:ready`.

```js
/* assets/js/core/fpv.js (excerpt) — owner: WP2. Run in headless Chrome while this revision was written. */
(function (FPV) {
  'use strict';
  const instances = new WeakMap();                    // element → { [componentName]: api | null }
  const names = (el) => (el.getAttribute('data-component') || '').trim().split(/\s+/).filter(Boolean);
  const isLazy = (el) => names(el).some((n) => FPV.components[n] && FPV.components[n].lazy);

  function initOne(el, name) {
    const done = instances.get(el) || {};
    if (name in done) return;                         // idempotent: each component inits once per element
    instances.set(el, done);
    const made = FPV.dom.track();                     // records this init's data-fallback marks and data-enhanced nodes
    try {
      const def = FPV.components[name];
      if (!def || typeof def.init !== 'function') throw new Error('unknown component "' + name + '"');
      done[name] = def.init(el, FPV.dom.options(el, def.options)) || {};
    } catch (err) {
      done[name] = null;                              // null marks a failed init
      made.undo();                                    // remove what it added, show what it hid: the authored markup stays
      FPV.log.error(name + (el.id ? '#' + el.id : ''), err, el);
    } finally {
      made.stop();
    }
    const failed = Object.keys(done).filter((n) => done[n] === null);
    el.setAttribute('data-state', failed.length ? 'error' : 'ready');
    if (failed.length) el.setAttribute('data-failed', failed.join(' '));
    else el.removeAttribute('data-failed');
  }
  FPV.instance = (el, name) => (instances.get(el) || {})[name] || null;

  let io = null;
  FPV.init = function (root) {
    if (!FPV.ok) return;                              // failed the mustard test: keep the no-JS page
    root = root || document;
    const all = root.nodeType === 1 && root.hasAttribute('data-component') ? [root] : [];
    all.push(...root.querySelectorAll('[data-component]'));
    all.forEach((el) => {
      if (!isLazy(el)) { names(el).forEach((name) => initOne(el, name)); return; }
      if (instances.has(el)) return;                  // a lazy element waits as a whole, once
      io = io || new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        names(e.target).forEach((n) => initOne(e.target, n));
        FPV.emit('ready', { root: e.target });
      }), { rootMargin: '600px 0px' });
      io.observe(el);
    });
    FPV.emit('ready', { root });
  };

  // …FPV.log, FPV.on/emit, FPV.dom, FPV.store, FPV.prefs, FPV.load (§5.4)…

  // The framework's only load-time side effect, guarded so the file also loads in Node.
  if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', () => FPV.init(document));
}(FPV));
```

**A component definition** is `{ init(el, options), options?, lazy? }`:

| Field | Meaning |
|---|---|
| `init(el, options)` | Enhances `el`. Reads configuration from attributes and other files' members (`FPV.dom`, `FPV.store`, `FPV.ui`), adds UI with `FPV.dom.ui`, marks authored markup it replaces with `FPV.dom.fallback`, never deletes authored markup. May return an API object (for example `{ present() }` for slides, `{ destroy() }` for anything that installs observers or listeners). |
| `options` | Attributes to parse into `options`: `{ persist: 'bool', layout: 'string', start: 'number' }` reads `data-persist`, `data-layout`, `data-start` |
| `lazy` | `true` to initialise only near the viewport |
| other properties | Pure helpers (sorting, scoring, graph checks) attached for Node tests, for example `validateGraph` |

### 5.3 Writing a component

The pattern every component follows. At load the file only defines: it reads nothing but `FPV`, so it
loads in any order and in Node. Other files' members are read inside `init`. Saved state is read with a
validator, and every change goes through `FPV.store.update`, which starts from what is stored now, so two
open tabs never overwrite each other. Calls to `FPV.store` always spell `FPV.store.<method>(` with a literal
key or a literal prefix, so `js/store-keys` can check them.

```js
/* assets/js/components/checklist.js (excerpt) — owner: WP4; contract §4.3 */
(function (FPV) {
  'use strict';
  // At load, read nothing but FPV itself and add only this file's member (§2.5).
  const isList = (v) => Array.isArray(v) && v.every((s) => typeof s === 'string');
  const toggle = (list, value, on) => (on ? [...new Set([...list, value])] : list.filter((v) => v !== value));

  FPV.register('checklist', {
    options: { persist: 'bool' },
    init(root, opts) {
      const { $$, el, ui, on } = FPV.dom;                 // other files' members: read inside init, never at load
      const boxes = $$('input[type="checkbox"]', root);
      const status = ui('p', { class: 'checklist__progress', role: 'status' });
      const clear = el('button', { type: 'button', class: 'btn btn--quiet', text: 'Clear all' });
      const undo = el('button', { type: 'button', class: 'btn btn--quiet', text: 'Undo', hidden: true });
      let before = null;                                     // the ticks just before "Clear all", for Undo
      const render = () => {
        status.textContent = boxes.filter((b) => b.checked).length + ' of ' + boxes.length + ' done';
        clear.hidden = before !== null;
        undo.hidden = before === null;
      };
      const restore = () => {                                // from storage, so ticks made in other tabs appear too
        const saved = FPV.store.get('checklist:' + root.id, [], isList);
        boxes.forEach((b) => { b.checked = saved.includes(b.value); });
        render();
      };
      const setAll = (values) => {
        boxes.forEach((b) => { b.checked = values.includes(b.value); });
        if (opts.persist) FPV.store.set('checklist:' + root.id, values);
      };
      const offs = [
        on(root, 'change', (e) => {
          const box = e.target;
          if (box.type !== 'checkbox') return;
          before = null;                                     // a new tick ends the chance to undo
          if (opts.persist) {
            FPV.store.update('checklist:' + root.id, (list) => toggle(list, box.value, box.checked), [], isList);
          }
          render();
        }),
        on(clear, 'click', () => { before = boxes.filter((b) => b.checked).map((b) => b.value); setAll([]); render(); undo.focus(); }),
        on(undo, 'click', () => { setAll(before); before = null; render(); clear.focus(); }),
      ];
      if (opts.persist) { restore(); offs.push(FPV.store.watch('checklist:' + root.id, restore)); }
      root.append(ui('div', { class: 'checklist__actions' }, [clear, undo]), status);
      render();
      return { destroy: () => offs.forEach((off) => off()) };
    },
  });
}(FPV));
```

This excerpt (the print button and the field hint are left out) ran in two headless Chrome tabs on
`file://` while this revision was written, loaded *before* `fpv.js` and the utilities: ticks made in both
tabs merged, the second tab followed the first through the `storage` event, and "Clear all" then "Undo"
restored the ticks in both tabs.

### 5.4 Utilities

**`FPV.dom`** never parses HTML strings:

| Function | Behaviour |
|---|---|
| `$(selector, root = document)`, `$$(…)` | The first match; an array of all matches |
| `el(tag, attrs, children)` | Creates an element. `attrs.text` sets `textContent`; `attrs.on` is `{ click: fn }`; `true` adds a boolean attribute; `false`, `null` and `undefined` are skipped; anything else goes through `setAttribute`. `children` is an array of nodes and strings, or one string (strings become text nodes); passing a single node throws a `TypeError`, so a parent can never be moved inside the new element by mistake |
| `svg(tag, attrs, children)` | The same, in the SVG namespace. Every element factory in the framework has this signature (§5.6) |
| `ui(tag, attrs, children)` | `el()` plus `data-enhanced`: use it for every element a component adds to the page (print hides them, §9.4) |
| `reveal(el)` | Removes `hidden` from an authored JavaScript-only control and marks it `data-enhanced` |
| `fallback(el, on = true)` | Marks authored markup the component replaces on screen (`data-fallback`), or unmarks it (`on = false`, for example "Show as a table") |
| `track()` | Used by the lifecycle (§5.2): records the `ui`, `reveal` and `fallback` calls of one `init` and returns `{ undo(), stop() }` |
| `cloneContent(el)` | A deep copy of `el`'s children as a fragment, with every `id` removed (quiz feedback, popover content) |
| `target()` | The element the URL fragment points at, found with `getElementById(decodeURIComponent(location.hash.slice(1)))`, or `null` (also for a malformed fragment). Ids may start with a digit, so fragments never go through `querySelector` (§1.5) |
| `on(target, type, handler, options)` | Adds a listener and returns a function that removes it |
| `options(el, schema)` | Parses `data-*` attributes as `'string'`, `'number'` or `'bool'` |
| `uid(prefix = 'fpv')` | A page-unique id: `fpv-1`, `fpv-2` … |
| `replaceTag(el, tag)` | Replaces an element with a new one of another tag, keeping children, classes and `data-*` (used only for terms and citations, §4.0 rule 5) |
| `focus(el)` | Focuses any element, adding `tabindex="-1"` if needed, with `preventScroll` when the element is already visible |

**`FPV.store`** guards every access, so blocked storage, private windows and full quotas never throw.
Keys are prefixed `fpv:v1:`; values are JSON. **Storage is always read first**: the in-memory map is used
only for keys that storage could not take (blocked, or full), so a page never works from a stale copy of
what another tab has since written. Every read can take a validator, so corrupt, older or imported data
falls back instead of throwing inside a component. Every change that depends on the stored value goes
through `update`, which re-reads, applies a pure transition and writes in one synchronous step (this
narrows the cross-tab race to that step; it does not make storage transactional, which reading progress
does not need). Browsers scope storage for `file://` pages differently, so code never assumes that another
page's writes are visible: a missing value is always a normal state.

```js
/* in core/fpv.js */
const PREFIX = 'fpv:v1:';
function makeStore(getStorage) {
  const memory = new Map();                   // only for keys the real storage could not take
  const area = () => { try { return getStorage() || null; } catch (e) { return null; } };
  const read = (key) => {
    const s = area();
    if (s) {
      try { const raw = s.getItem(PREFIX + key); if (raw !== null) return JSON.parse(raw); }
      catch (e) { /* blocked, or corrupt JSON: fall through */ }
    }
    return memory.get(key);                   // undefined when nothing is stored
  };
  const checked = (value, fallback, isValid) =>
    (value === undefined || (isValid && !isValid(value)) ? fallback : value);
  const write = (key, value) => {
    try { area().setItem(PREFIX + key, JSON.stringify(value)); memory.delete(key); return true; }
    catch (e) { memory.set(key, value); return false; }   // blocked or full: keep this page working
  };
  return {
    get: (key, fallback, isValid) => checked(read(key), fallback, isValid),
    set: write,
    // Read, apply a pure transition, write: always starts from what is stored now, never from a stale copy.
    update(key, fn, fallback, isValid) { const next = fn(checked(read(key), fallback, isValid)); write(key, next); return next; },
    remove(key) { memory.delete(key); try { area().removeItem(PREFIX + key); } catch (e) { /* nothing to do */ } },
    keys(prefix = '') {
      const out = new Set([...memory.keys()].filter((k) => k.startsWith(prefix)));
      try { const s = area(); for (let i = 0; i < s.length; i++) { const k = s.key(i); if (k && k.startsWith(PREFIX + prefix)) out.add(k.slice(PREFIX.length)); } }
      catch (e) { /* blocked: memory only */ }
      return [...out].sort();
    },
    // Another tab changed a key under this prefix (the `storage` event never fires in the tab that wrote).
    watch(prefix, fn) {
      if (typeof window === 'undefined') return () => {};
      const handler = (e) => { if (e.key === null || e.key.startsWith(PREFIX + prefix)) fn(e.key === null ? null : e.key.slice(PREFIX.length)); };
      window.addEventListener('storage', handler);
      return () => window.removeEventListener('storage', handler);
    },
    create: makeStore,                        // tests: FPV.store.create(() => fakeStorage)
  };
}
FPV.store = makeStore(() => window.localStorage);
```

Transitions passed to `update` are pure and return new values; they never mutate their argument. In a Node
test with two stores over one shared fake storage (two tabs), interleaved updates by both lost nothing,
while the v1.0 design, which read its memory copy first, lost the other tab's "Chapter complete"; wrong
shapes and corrupt JSON fell back, and blocked storage fell back to memory. WP2's `store.test.js` keeps
those cases.

**`FPV.prefs`**: `get()`, `set(patch)` (stores `fpv:v1:prefs` through `update`, updates the `<html>`
attributes, fires `prefs`), `theme()` (the effective theme, `'light'` or `'dark'`), `reducedMotion()` (true
when `data-motion="reduce"`, or when the device asks for reduced motion and the reader has not chosen
"Allow motion"). It listens to both media queries and to other tabs (`FPV.store.watch('prefs')`), and fires
`theme` and `motion` when the effective value changes. Besides the four settings, the preferences hold
`intro: 'done'` once "How this guide works" is dismissed.

**`FPV.load(path)`** inserts `<script src="${FPV.root}${path}">` once and returns a promise that resolves
on load and rejects on error or after 10 seconds, so callers can show a fallback. `path` is always a string
literal (§2.5).

**`FPV.url(path)`** returns `FPV.root + path`, a relative URL that works on `file://` and under any
sub-path. **`FPV.page`** is `{ kind, chapter }` read from `<html>`.

**`FPV.log`**: `error(where, err, el)` (records the error for the debug overlay and calls `console.error`),
`warn(where, message)`.

**`FPV.fmt`** is a set of pure functions in `core/fmt.js`, loaded by the browser and by Node, so widgets,
tools and tests format numbers identically. Every example below except `spoken` and `compare` was run in
Node 25 while this document was written; "␣" stands for a no-break space (U+00A0).

| Call | Result | Rule |
|---|---|---|
| `fmt.num(2.875, 1)` | `2.9` | Fixed decimals, rounded with `Math.round(value × 10^digits)` |
| `fmt.num(-0.04, 1)` | `0.0` | Never prints "-0" (raw `Intl` output would be "-0.0") |
| `fmt.num(1500)`, `fmt.num(9999)` | `1500`, `9999` | No separator below 10,000 (so "1500 mAh", like battery labels) |
| `fmt.num(10000)`, `fmt.num(125000)` | `10,000`, `1,25,000` | Indian grouping from 10,000 up (`Intl.NumberFormat('en-IN')`) |
| `fmt.unit(1500, 'mAh')` | `1500␣mAh` | A no-break space between number and unit |
| `fmt.unit(4, 'S')` | `4S` | No space for `S`, `P`, `%` and `°` (one constant; the teaching style guide may change it) |
| `fmt.unit(2.88, 'min', 1)` | `2.9␣min` | |
| `fmt.approx('2.9 min')` | `≈␣2.9 min` | |
| `fmt.range(2, 4, 'min')` | `2–4␣min` | En dash |
| `fmt.inr(1500)`, `fmt.inr(125000)`, `fmt.inr(12499.6)` | `₹1,500`, `₹1,25,000`, `₹12,500` | Whole rupees, always grouped |
| `fmt.inrWords(85000)`, `(125000)`, `(1000000)`, `(25000000)` | `₹85,000`, `₹1.25␣lakh`, `₹10␣lakh`, `₹2.5␣crore` | Spelled out from one lakh, rounded in whole hundredths; `Intl`'s compact form ("1.3L") is not beginner-friendly |
| `fmt.inrRange(8000, 12000)` | `₹8,000–₹12,000` | |
| `fmt.pct(0.8)` | `80%` | No space before % |
| `fmt.month('2026-11')`, `fmt.date('2026-11-15')` | `Nov 2026`, `15 Nov 2026` | Day–month order |
| `fmt.minutes(75)`, `fmt.minutes(12)` | `1␣h 15␣min`, `12␣min` | |
| `fmt.slug('Thrust in one picture')` | `thrust-in-one-picture` | Heading ids, glossary anchors, checklist values |
| `fmt.slug('What you’ll learn')`, `fmt.slug('2.4 GHz vs 5.8 GHz')`, `fmt.slug('Motors & props')` | `what-youll-learn`, `2-4-ghz-vs-5-8-ghz`, `motors-and-props` | Accents stripped, apostrophes dropped, `&` → "and" |
| `fmt.spoken(1500, 'mAh')` | `1500 milliamp-hours` | Spoken units for `aria-valuetext` (a table of unit names: A amps, V volts, W watts, Wh watt-hours, g grams, min minutes, km/h kilometres per hour, S "cells in series", ₹ rupees …) |
| `fmt.hash('Props tight')` | a short base-36 string | Stable keys |
| `fmt.compare(a, b)` | `-1`, `0` or `1` | The one sort order of every generator and index: code-unit order of the NFC-normalised, lower-cased strings, ties broken by the raw strings. Never `localeCompare`, whose result depends on ICU and the machine's locale |

**`FPV.progress`** (§6.2): `visit(chapterId)`, `setSection(chapterId, sectionId)`,
`setDone(chapterId, done)`, `isDone(chapterId)`, `chapter(chapterId)` → `{ status, section, done }`,
`recordQuiz(quizId, { chapter, score, total })`, `quiz(quizId)`, `summary()`, `export()`,
`import(text)`, `reset()`. Every change goes through `FPV.store.update` and fires `progress`; changes made in
other tabs fire it too. The state transitions live in the pure `FPV.progress.model` (`empty`, `migrate`,
`visit`, `setSection`, `setDone`, `recordQuiz`, `summary`), which Node tests exercise directly. Every
transition takes the date as an explicit last argument (`setDone(state, id, true, '2026-11-16')`); only the
wrapper in `progress.js` reads the clock, so the model stays pure.

### 5.5 Shared UI primitives (`core/ui.js`, WP2)

- **`FPV.ui.popover`** — one shared, non-modal popover for glossary terms and citations:
  `open(trigger, content, { label })`, `close()`, `isOpen()`. The trigger keeps `aria-expanded` and
  `aria-controls` in sync. Escape closes it and returns focus to the trigger; a click or tap outside, or
  focus leaving both trigger and popover, closes it. Positioned below the trigger (above if there is no
  room), clamped to the viewport. On devices that can hover with a fine pointer, hovering a trigger for
  300 ms previews it, and it closes 200 ms after the pointer leaves both the trigger and the popover
  (WCAG 1.4.13: dismissible, hoverable, persistent). It is never hover-only.
  - **Placement and Tab order.** With the Popover API, the popover element is inserted right after its
    trigger and shown with `popover="manual"` (top layer: never clipped by a scrolling table), so Tab moves
    from the trigger into the popover's links and on into the page. Without it (Safari 15.5–16, Chrome
    102–113 and Firefox 112–124 pass the mustard test without it), the popover is appended to
    `FPV.ui.layer()` — the body, or the open modal dialog — with absolute positioning computed from the
    trigger, because `position: fixed` breaks inside transformed ancestors such as a flipping card; the
    component then manages Tab itself: trigger → first link in the popover → after the last link, the next
    focusable element after the trigger; Shift+Tab from the first link returns to the trigger.
  - **A trigger inside the popover** (a "See also" term, a citation inside a definition) replaces the
    popover's content in place. The original trigger stays the anchor and the focus-return target, and focus
    moves to the new content's title. A popover is never inserted after a trigger that lives inside it,
    which would throw `HierarchyRequestError`.
  - **Phones.** Below 30em it docks as a bottom sheet, at most half the viewport tall. If that would cover
    the trigger, the page first scrolls so the trigger sits above the sheet (WCAG 2.4.11).
- **`FPV.ui.dialog({ title, className, onClose })`** → `{ el, body, open(), close() }` — wraps a native
  `<dialog>` opened with `showModal()` (focus containment, Escape, inert background, top layer), with a
  labelled title, a "Close" button, focus return to the opener, scroll lock, and close on a backdrop
  click. Every dialog it builds contains its own visually hidden live region and toast slot. Used by search,
  settings, the chapter drawer, the section sheet, figure zoom and full-screen slides.
- **`FPV.ui.sheet(…)`** — the same dialog docked to the bottom of the screen on phones (the section list
  from the bottom bar and the header button).
- **`FPV.ui.layer()`** — the topmost open modal dialog, or `document.body`. A modal makes everything outside
  it inert and paints above it, so anything shown while one is open must live inside it.
- **`FPV.ui.announce(text, politeness = 'polite')`** — writes to the visually hidden live region of
  `FPV.ui.layer()`: the page's own, or the open dialog's. Announcements made during search, settings, figure
  zoom or full-screen slides are therefore heard.
- **`FPV.ui.toast(text)`** — a short non-blocking message ("Progress exported", "This chapter is coming
  soon") with `role="status"`, shown in the toast slot of `FPV.ui.layer()`, so "Progress exported", fired
  from the Settings dialog, appears above that dialog and is announced. It stays four seconds and pauses
  while hovered or focused. WP2's scenarios check both with a dialog open (§8.7).

### 5.6 The interactive-widget API

**Goal: a widget engineer transcribes the spec into a model and writes only drawing code.** Each part of a
spec's `:::interactive` block has exactly one home:

| Spec section | Lives in | Tested by |
|---|---|---|
| Learning goal | Reaches the learner as the prompt line (required on chapter pages), the optional "Predict" line and the "What to notice" disclosure (§4.3); also the reviewer's checklist | Checker (present), reviewer (faithful) |
| Layout | `data-layout` / `data-osd` on the block; `.duo` around it if it sits beside text; rarely chapter CSS | Reviewer, the phone smoke probe (§8.7) |
| Inputs (table) | `model.inputs`, one object per row (the scaffold writes them) | Generic model test (§5.7) |
| Model (formulas, units) | `model.compute(input)` | Chapter tests |
| Outputs (formats, thresholds, messages) | `model.outputs` and `model.messages(input, result)` | Chapter tests |
| Visual | The view's `draw` (and `tick` if the spec asks for motion) | Reviewer, gallery |
| Edge cases | `FPV.ui.normalize` (clamping, snapping) and `compute` | Chapter tests |
| Data (tables with `[^n]`) | Constants in the model, each commented with its source | Chapter tests, fact-integrity review |
| Accessibility (live wording) | `model.describe(input, result)` | Chapter tests |
| No-JS fallback | `.interactive__fallback` in the HTML, its computed numbers annotated with `data-inputs` and `data-output` | `models.test.js` (the numbers), checker, reviewer |
| Test cases | `tools/tests/chapters/<chapter>/<id>.test.js`, one `test()` per row | `node tools/test.js` |

**The model** (`site/chapters/<chapter>/<id>.model.js`) is pure, one per file, and depends only on
`FPV.fmt`, which it reads inside its functions, never at load. This example ran under the Node test harness
while this revision was written; its values are the illustrative example from `lesson-spec-format.md` —
real numbers always come from the spec.

```js
/* site/chapters/batteries-and-flight-time/flight-time-calculator.model.js — PURE: no DOM, timers, Date or randomness */
FPV.models['flight-time-calculator'] = (function () {
  'use strict';
  const CELL_V = 3.7;                      // nominal volts per LiPo cell (spec "Model" [^4])
  const USABLE = 0.8;                      // plan to use 80% of capacity (spec "Model")

  const inputs = [                         // spec "Inputs", row by row
    { name: 'cells', label: 'Battery cells', control: 'select', options: [1, 2, 3, 4, 6], value: 4, unit: 'S' },
    { name: 'capacity', label: 'Capacity', control: 'range', min: 300, max: 3000, step: 50, value: 1500, unit: 'mAh' },
    { name: 'current', label: 'Average current', control: 'range', min: 1, max: 60, step: 1, value: 25, unit: 'A' },
  ];
  const outputs = [                        // spec "Outputs"
    { name: 'minutes', label: 'Flight time', unit: 'min', digits: 1, approx: true, primary: true },
    { name: 'energyWh', label: 'Energy in the pack', unit: 'Wh', digits: 1 },
  ];
  function compute(input) {                // spec "Model" and "Edge cases"
    const minutes = (input.capacity / 1000) * USABLE / input.current * 60;
    return { minutes, energyWh: input.cells * CELL_V * input.capacity / 1000 };
  }
  function messages(input, result) {       // spec "Outputs" thresholds
    return result.minutes < 2 ? [{ level: 'warn', text: 'Message wording from the spec.' }] : [];
  }
  function describe(input, result) {       // spec "Accessibility" wording
    const f = FPV.fmt;
    return 'A ' + f.unit(input.cells, 'S') + ' ' + f.unit(input.capacity, 'mAh') + ' pack at ' +
      f.unit(input.current, 'A') + ' lasts about ' + f.unit(result.minutes, 'min', 1) + '.';
  }
  return { inputs, outputs, compute, messages, describe };
}());
```

**Model fields.** Required: `inputs`, `outputs`, `compute`, `describe`. Optional: `presets`, `messages`.

| Input field | Controls | Meaning |
|---|---|---|
| `name` | all | Key in the `input` object |
| `label` | all | Visible label, in the spec's wording |
| `control` | — | `range`, `number`, `select`, `radio` (2–5 choices) or `toggle` |
| `value` | all | The spec's default |
| `min`, `max`, `step` | range, number | Clamping and snapping |
| `options` | select, radio | Values, or `{ value, label }` objects |
| `unit` | all but toggle | Shown after the value and spoken through `aria-valuetext` |
| `digits` | range, number | Display precision |
| `help` | any | A hint under the control, linked by `aria-describedby` |
| `entry` | range | `true` adds a paired number box for typing an exact value |
| `advanced` | any | `true` puts the control under "More controls" |

| Output field | Meaning |
|---|---|
| `name`, `label`, `unit`, `digits` | Which result property to show, how to label and format it |
| `approx` | Prefix "≈" |
| `primary` | The big readout (OSD style, and the one kept in view on phones); exactly one output may be primary |
| `format(value, result)` | Optional pure formatter returning a string (for ₹, ranges, words). An output with `format` may be a text result, such as a verdict; one without it must be a finite number |

`FPV.ui.formatOutput(output, result)` (pure, in `values.js`) turns an output into exactly the text its
readout shows: `format()` when present, otherwise `FPV.fmt.unit(value, unit, digits)`, prefixed with "≈" when
`approx` is set. The readouts, the fallback check and the chapter tests all use it.

`presets: [{ label: 'Tiny whoop', values: { cells: 1, capacity: 300, current: 4 } }]` become "Try these"
chips (`aria-pressed` on the active one) — only scenarios the spec names. `messages(input, result)`
returns `[{ level, text }]` with `level` ∈ `info`, `ok`, `warn`, `danger`, shown with the labels "Note",
"Good", "Careful", "Danger" and the callout colours.

**The view** (`site/chapters/<chapter>/<id>.js`) contains drawing only:

```js
/* site/chapters/batteries-and-flight-time/flight-time-calculator.js — illustrative */
(function (FPV) {
  'use strict';
  FPV.defineInteractive('flight-time-calculator', {
    model: 'flight-time-calculator',
    stage: { type: 'svg', fit: 'scale', width: 360, height: 120, label: 'Battery gauge' },
    draw(stage, input, result) {
      const full = 320, filled = full * Math.min(1, result.minutes / 10);   // gauge scale from the spec's "Visual"
      stage.clear();
      stage.svg('rect', { x: 20, y: 30, width: full, height: 36, rx: 6, class: 'f-fill' });
      stage.svg('rect', { x: 20, y: 30, width: filled, height: 36, rx: 6, class: 'f-power s-none' });
      stage.svg('text', { x: 20, y: 98, class: 'lbl', text: FPV.fmt.approx(FPV.fmt.unit(result.minutes, 'min', 1)) });
    },
  });
}(FPV));
```

| View field | Meaning |
|---|---|
| `model` | Required: a key of `FPV.models` (loaded before the view) |
| `stage` | Options for `FPV.ui.stage` (below); omit for a readouts-only calculator |
| `setup(stage, api)` | Optional; once, after mounting (create persistent SVG nodes here) |
| `draw(stage, input, result, api)` | Called on every change, resize, pixel-ratio change and theme change |
| `tick(stage, input, result, t, dt, api)` | Optional animation step; its presence adds "Play animation"/"Pause animation"; return `false` to stop |
| `actions` | Optional `[{ label, run(api) }]` extra buttons, worded from the spec |

`api` offers `get()` (the current input), `result()`, `set(name, value)` (for example when a handle on
the stage is dragged), `reset()` and `announce(text)`.

**What the framework builds** (classes in §4.5; illustrative output for one range input):

```html
<div class="interactive__panel" data-enhanced>
  <div class="interactive__view">
    <div class="interactive__stage"><svg class="diagram stage" role="img" aria-label="A 4S 1500 mAh pack at 25 A lasts about 2.9 min.">…</svg></div>
    <dl class="interactive__readouts">
      <div class="readout" data-primary><dt>Flight time</dt><dd><output aria-live="off">≈ 2.9 min</output></dd></div>
    </dl>
  </div>
  <dl class="interactive__readouts">
    <div class="readout"><dt>Energy in the pack</dt><dd><output aria-live="off">22.2 Wh</output></dd></div>
  </dl>
  <div class="interactive__messages"></div>
  <fieldset class="interactive__controls">
    <legend class="visually-hidden">Inputs</legend>
    <div class="control" data-type="range">
      <div class="control__head">
        <label class="control__label" for="flight-time-calculator--capacity">Capacity</label>
        <output class="control__value" for="flight-time-calculator--capacity" aria-live="off">1500 mAh</output>
      </div>
      <input class="control__input" type="range" id="flight-time-calculator--capacity" name="capacity"
             min="300" max="3000" step="50" value="1500" aria-valuetext="1500 milliamp-hours">
    </div>
  </fieldset>
  <div class="interactive__actions">
    <button type="button" class="btn btn--quiet">Reset</button>
    <button type="button" class="btn btn--quiet" aria-expanded="false">Show as a table</button>
  </div>
  <p class="interactive__summary" aria-live="polite">A 4S 1500 mAh pack at 25 A lasts about 2.9 min.</p>
</div>
```

`<output>` elements are exposed as status roles by browsers, so per-control outputs are `aria-live="off"`;
the one summary sentence is the only live region, so dragging a slider is never noisy. The view (the stage
and the primary readout) comes first so that, below a 40rem container width, it can stay in view while the
controls scroll beneath it (§4.3).

**The lifecycle of one widget** (run by the `interactive` component; chapter code never wires events):

1. *Mount* (lazily, near the viewport): validate the view and model (labels present, `min < max`, the
   default inside its range, known fields). Anything wrong puts the block in the error state and the
   fallback stays.
2. *Build* the panel before the fallback; `input = FPV.ui.normalize(model.inputs, {})` (the defaults);
   `result = model.compute(input)`; render readouts and messages; call `setup` then `draw`; write the
   summary; then mark the fallback with `FPV.dom.fallback()`.
3. *Update* on every input event or preset: normalise → compute → readouts and messages at once →
   `stage.requestDraw()` (coalesced to the next animation frame) → after 600 ms without changes, write
   `describe()` to the summary (live) and the stage's `aria-label`.
4. *Redraw* with the same state on resize, pixel-ratio change and theme change.
5. *Animate* only with `tick`, only while playing, on screen and with the tab visible. Under reduced motion
   it starts paused on a representative still frame, with a visible "Play animation" button.
6. *Contain errors:* an error in `draw` or `tick` is logged and stops the animation; controls and numbers
   keep working.
7. *Destroy* releases observers, listeners and loops (used by the galleries). There is no full-screen mode
   for interactives in v1; a `.duo` gives wide screens the side-by-side view.

**`FPV.ui.normalize(inputs, values)`** (pure, in `widgets/values.js`) returns a complete input object:
missing values take the default; numbers are clamped to `[min, max]` and snapped to `step` from `min` (with
floating-point noise removed); unknown options fall back to the default; toggles become booleans.
`values.js` depends on nothing at load, so every model test loads it with `fmt.js` alone (§5.7).

**`FPV.ui.controls(container, inputs, { idPrefix, onInput })`** builds the control markup above and returns
`{ values(), set(name, value), reset() }`. Every control is a real, labelled form control with a visible
value and unit; range inputs show an `<output>`, carry `aria-valuetext` from `FPV.fmt.spoken`, and update
the `--fill` custom property of the track; `entry: true` adds a number box labelled "<label>, exact value";
`help` text is linked with `aria-describedby`; selects show formatted options ("4S").

**`FPV.ui.stage(container, options)`** solves sizing, pixel ratio, off-screen pausing, hidden tabs, reduced
motion and theme changes once, for every widget.

| Option | Meaning |
|---|---|
| `type` | `'svg'` (default) or `'canvas'` |
| `fit` | `'scale'` (default): a fixed coordinate system of `width × height` design units scaled to fit, like an SVG `viewBox`. `'fluid'`: one unit is one CSS pixel; the drawing is laid out from `stage.w` and `stage.h` on every draw, so labels keep their true size on phones and monitors (charts use this) |
| `width`, `height` | `'scale'` only. Design at `width: 360` (a phone's width, so 1 unit ≈ 1 px on phones) and a height up to 1.25 × the width |
| `maxWidth` | `'scale'` only. Largest display width; default `'30rem'` |
| `aspect`, `minHeight`, `maxHeight` | `'fluid'` only. Height = `clamp(width / aspect, minHeight, maxHeight)`; defaults 16/9, 180, 480 |
| `label` | Initial accessible name (replaced by the summary) |
| `draw(stage)` | Called whenever a redraw is needed |

| Member | Meaning |
|---|---|
| `el`, `type` | The `<svg class="diagram stage">` or `<canvas>`, with `role="img"` and a label |
| `w`, `h` | The coordinate system: the design size (`'scale'`) or the current CSS size (`'fluid'`) |
| `scale`, `dpr` | CSS pixels per unit; the device pixel ratio in use (capped at 2) |
| `svg(tag, attrs, children)` | Creates an SVG element with `FPV.dom.svg`'s signature and appends it to the stage's drawing (SVG stages); diagram classes (§7.3) apply inside the stage |
| `ctx` | Canvas 2D context, already transformed by `dpr × scale`, so canvas code also draws in units |
| `clear()`, `requestDraw()` | Clear; schedule one redraw on the next animation frame |
| `color(role)` | The colour of `--svg-<role>` for canvas drawing, resolved to a real colour through the computed `color` of a hidden probe element (so the forced-colours keyword `CanvasText` becomes the reader's actual system colour); cached until the theme or `(forced-colors: active)` changes. Canvases cannot read CSS variables themselves |
| `pointer(handlers)` | Pointer Events in stage units (below) |
| `loop(tick)` | `{ play(), pause(), playing }`; runs `tick(t, dt)` only while playing, visible and in a visible tab; `dt` is capped at 0.05 s so returning to a tab never causes a jump |
| `setLabel(text)`, `destroy()` | Update the accessible name; release everything |

Canvas sizing: the backing store is `round(cssWidth × dpr)` × `round(cssHeight × dpr)`, re-measured by a
`ResizeObserver` on the container and when `matchMedia('(resolution: <n>dppx)')` reports a pixel-ratio
change (moving a window between screens). Pausing uses an `IntersectionObserver` and `visibilitychange`.
Stages reserve their height with `aspect-ratio` before mounting, so nothing jumps. On phones the stage also
keeps `--view-h` (the height of the sticky view, §4.3) current with a `ResizeObserver`.

**One signature for element factories.** `FPV.dom.el`, `FPV.dom.svg` and `stage.svg` all take
`(tag, attrs, children)`, and `children` must be an array or a string (a single node throws), so a parent
can never be passed where children are expected. Helpers that draw *into* something take that parent as their
**first** argument:

**`FPV.ui.svg`**: `text(parent, x, y, string, cls = 'lbl')`, `arrow(parent, x1, y1, x2, y2, role = 'ink', cls)`
(a line with `marker-end` set to the shared `#fpv-arrow-<role>`; an unknown role throws, because
`FPV.ui.svg.ARROWS` lists exactly the arrowheads in the template's defs, and a test compares that list with
`canon.js` and the template), `group(parent, cls, transform)`.

**`FPV.ui.tween({ from, to, duration = 320, ease, onUpdate, onDone })`** → `cancel()`: values glide to new
positions; instant under reduced motion.

**`FPV.ui.scale`** (pure): `linear(domain, range)` → a function with `.invert()`; `ticks(domain, count)` →
"nice" tick values. **`FPV.ui.chart(stage, { x: { domain, label, unit, ticks }, y: {…}, margin })`** (SVG,
`fit: 'fluid'`) draws axes with titles that include units and tick labels formatted by `FPV.fmt`, and
returns `{ x(value), y(value), line(id, points, { role, label }), point(id, [x, y], { role, label }),
band(id, [x0, x1], { role, label }), rule(id, { x } | { y }, { role, label }), update() }`. Marks are keyed
by id and updated in place (smooth, no re-render). Lines are labelled directly at their ends; there are no
legends. One chart style for the whole site.

**Dragging** (SVG stages only): `stage.pointer({ handles: '.ix-handle', onDown(p, el), onMove(p, el),
onUp(p, el) })` gives positions `p = { x, y }` in stage units, with pointer capture. Handles carry the
class `ix-handle` (CSS: `touch-action: none; cursor: grab`) and a transparent hit circle of at least
22 CSS px radius (a 44 px target). The stage itself keeps `touch-action: pan-y pinch-zoom`, so the page
still scrolls when the finger is not on a handle. Every drag calls `api.set(name, value)` on an existing
labelled control, so nothing can only be dragged (WCAG 2.5.7).

**Interaction-design standard** (binding; reviewers check it):

1. One widget teaches one relationship. The learner changes a variable and sees the effect within one
   frame. No gimmicks (`PROJECT.md` principle 7).
2. Show the numbers and the shape: readouts with units, and the current point on its curve.
3. Same colour, same meaning everywhere: forces `force`; airflow and wind `air`; electricity, energy and
   batteries `power`; radio and video links `signal`; the quantity being changed `accent`; your position
   or progress `journey`.
4. Defaults tell the spec's story; presets offer the spec's scenarios; Reset always works.
5. At most four or five controls in view; the rest go under "More controls".
6. Label directly on the drawing; avoid legends.
7. Phone first: stage, then readouts, then controls in the thumb zone; nothing wider than the screen. **On a
   360 × 640 viewport the stage (or at least the primary readout) and the control being used are visible
   together** — the toolkit's sticky view does this (§4.3), and the smoke test measures it for every widget
   (§8.7).
8. Tell, then confirm: every widget on a chapter page says what to try (the prompt) and, afterwards, what
   to notice (the disclosure), so a learner who arrives from the calculators hub, search or a deep link
   still learns the relationship.
9. One next step: at most one primary button (§4.0, rule 9).

### 5.7 Pure models and Node tests

Model files are classic scripts like everything else. `tools/lib/testing.js` (WP7) runs them inside a
function whose parameters shadow the browser globals with `undefined`, so a model that touches `document`,
`window`, storage or timers fails its own tests at once. It runs the code in Node's own realm
(`runInThisContext`), so `assert.deepStrictEqual` compares model results reliably. This harness, with the
§5.6 model, `values.js` and the test below, ran under Node 25 while this revision was written (three of three
tests pass); WP7 ships it verbatim on day one. A model test loads only `fmt.js` and `values.js`, both pure,
so it never depends on a DOM file.

```js
/* tools/lib/testing.js — owner: WP7 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const SITE = path.resolve(__dirname, '../../site');
// Browser globals are shadowed with `undefined`, so a pure file that touches them fails its tests.
const SHADOWED = ['window', 'self', 'globalThis', 'document', 'navigator', 'location', 'localStorage',
  'sessionStorage', 'fetch', 'XMLHttpRequest', 'requestAnimationFrame', 'setTimeout', 'setInterval'];

// Exactly the members boot.js creates (globals.test.js compares the two lists).
function newNamespace() {
  const FPV = { version: 'test', root: '', ok: false, data: {}, components: {}, interactives: {}, models: {}, ui: {} };
  FPV.register = (name, def) => { FPV.components[name] = def; };
  FPV.defineInteractive = (id, def) => { FPV.interactives[id] = def; };
  return FPV;
}

function loadScripts(relPaths, FPV = newNamespace()) {
  for (const rel of relPaths) {
    const file = path.join(SITE, rel);
    // Same realm (runInThisContext), so deepStrictEqual works on returned objects.
    // The wrapper adds no line, so stack traces keep the source file's line numbers.
    const wrapped = '(function (FPV, ' + SHADOWED.join(', ') + ') {' + fs.readFileSync(file, 'utf8') + '\n})';
    new vm.Script(wrapped, { filename: file }).runInThisContext()(FPV);
  }
  return FPV;
}

function loadModel(rel) {
  const FPV = loadScripts(['assets/js/core/fmt.js', 'assets/js/widgets/values.js', rel]);
  const ids = Object.keys(FPV.models);
  assert.equal(ids.length, 1, rel + ' must define exactly one model');
  const model = FPV.models[ids[0]];
  const run = (values = {}) => {                       // the same pipeline the page runs
    const input = FPV.ui.normalize(model.inputs, values);
    const result = model.compute(input);
    const shown = Object.fromEntries(model.outputs.map((o) => [o.name, FPV.ui.formatOutput(o, result)]));
    return { input, result, shown, text: model.describe(input, result) };
  };
  return { FPV, model, run };
}

function near(actual, expected, tolerance) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected} ± ${tolerance}, got ${actual}`);
}

module.exports = { SITE, newNamespace, loadScripts, loadModel, near };
```

A chapter's test file transcribes the spec's test-case table row by row (the scaffold writes the
skeleton). This one passed while this revision was written:

```js
/* tools/tests/chapters/batteries-and-flight-time/flight-time-calculator.test.js — illustrative */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadModel, near } = require('../../../lib/testing.js');

const { run } = loadModel('chapters/batteries-and-flight-time/flight-time-calculator.model.js');

test('spec test case: cells=4, capacity=1500, current=25 A gives about 2.9 min', () => {
  const out = run({ cells: 4, capacity: 1500, current: 25 });
  near(out.result.minutes, 2.88, 0.01);
  assert.equal(out.shown.minutes, '≈\u00A02.9\u00A0min');       // exactly what the readout shows
  assert.match(out.text, /about 2\.9\u00A0min/);
});
test('the defaults reproduce the spec test case', () => { near(run().result.minutes, 2.88, 0.01); });
test('edge case: out-of-range and off-step inputs are clamped and snapped', () => {
  assert.deepEqual(run({ cells: 5, capacity: 1523, current: 0 }).input, { cells: 4, capacity: 1500, current: 1 });
});
```

Two framework tests make every model and every script safe without anyone writing extra tests:

- **`tools/tests/widgets/models.test.js` (WP5)** finds every `*.model.js` under `site/` and checks that
  inputs are well formed (labels; units where needed; defaults inside their ranges; steps that fit; options
  that include the default); that `compute` returns, for every declared output, a finite number (or, for an
  output with `format`, a value that formats to non-empty text) at every combination of each input's
  minimum, default and maximum; that `messages` returns valid levels; and that `describe` returns a
  non-empty sentence. When there are more than 2,000 combinations it takes every *k*-th combination in a
  fixed lexicographic order (*k* = ⌈combinations ÷ 2,000⌉) plus all-minimum, all-default and all-maximum —
  deterministic, so a failure always reproduces. It also parses every page that loads a model with
  `tools/lib/html.js`, runs the model for each fallback row with `data-inputs`, and requires every
  `data-output` cell's text (spaces normalised) to equal `formatOutput` for that output (Law 6).
- **`tools/tests/tools/globals.test.js` (WP7)** enforces the load-time rule of §2.5 with three checks, each
  tried in Node 25 while this revision was written:
  1. each site script is run alone in a fresh `node:vm` context whose only global is a namespace with
     exactly the `boot.js` members (`newNamespace()`), and must not throw — this catches a file that
     destructures `FPV.dom` at load;
  2. the global object is compared before and after (a stray top-level `var` or function), and the same
     script is run a second time in the same context with a fresh namespace, which throws "Identifier … has
     already been declared" for a top-level `let`, `const` or `class` — declarations that would collide
     between classic scripts in the browser;
  3. the frozen head's script list is loaded in reverse order into one context, and must not throw.

  It also runs `boot.js` with stub `window` and `document` objects and checks that `newNamespace()` has
  exactly the members `boot.js` creates.

Pure helpers attached to components (`table.parseSortValue`, `wizard.validateGraph`, `quiz.score`,
`flashcards.nextCard` and `rate`), `FPV.progress.model`, `FPV.search`, `FPV.ui.scale`, `FPV.ui.normalize` and
`FPV.ui.formatOutput` are tested the same way, by loading their files with `loadScripts`. There is no
browser DOM in Node (no npm, so no jsdom); DOM behaviour is tested in a real browser by the scenarios of
§8.7, and seen in the galleries.

### 5.8 Errors and debug mode

- Every component `init`, every widget `draw` and `tick`, and every handler the framework installs runs
  inside `try`/`catch`; a failure is logged with the component's name and element and never stops other
  components.
- Add `?debug` to a page URL (or set `fpv:v1:debug` to `true`) to lazy-load `core/dev.js`: a small overlay
  listing initialisation errors (with the component names from `data-failed`) and timings, red outlines on
  `[data-state="error"]`, glossary terms with no definition, elements wider than the viewport, and draft
  chapters marked in the navigation.

### 5.9 Coding rules

- One IIFE per file; `'use strict'`; ES2022 at most, without class static blocks, and only the APIs of the
  browser floor (§0.4; `js/baseline`); no top-level declarations outside the IIFE.
- **At load, read nothing but `FPV` and add only your own members** (§2.5). Read other files' members —
  including `FPV.dom`, `FPV.store`, `FPV.ui`, `FPV.fmt` — inside functions only.
- Classic scripts only. Never `import`/`export`, `require` (site code), `async` scripts, `fetch`,
  `XMLHttpRequest`, `eval`, `new Function`, `document.write`, inline handlers, `alert`/`confirm`/`prompt`,
  `debugger`, leftover `console.log`, or direct `localStorage`/`sessionStorage` (use `FPV.store`).
- Call storage as `FPV.store.<method>('<literal key>' …)` or with a literal prefix
  (`'checklist:' + root.id`); never alias `FPV.store` or pass a key held in a variable, so `js/store-keys` can
  check every key against §6.8. Read with a validator; change stored values with `update`.
- Find elements by id with `getElementById` or `FPV.dom.target()`; never build a selector by concatenating
  `'#'` with an id, and never pass `location.hash` to `querySelector` (§1.5).
- No `innerHTML`, `outerHTML` or `insertAdjacentHTML`: build the DOM with `FPV.dom.el`/`ui` and clear with
  `replaceChildren()`. Strings are always text nodes, so a search query can never become markup.
- JavaScript animation only through `stage.loop()` or `FPV.ui.tween()`; never `setInterval`.
- Models: no DOM, no `FPV.dom`/`FPV.store`, no timers, no `Math.random`, no `Date` — results must be
  reproducible.
- Text shown to readers comes from the spec (in the HTML or the model) or from Appendix A.
- `node --check` passes on every file you touch.

---

## 6. Data: registry, progress, glossary, citations, search

### 6.1 Chapter registry

`site/assets/data/chapters.js` is small and hand-edited by the integrator (seeded by WP2). **The array
order is the reading order**, and it must also be sorted by `order` (the spec's front matter), so the two
cannot disagree.

```js
/* site/assets/data/chapters.js — owner: the integrator. Array order = reading order. Illustrative entries. */
FPV.data.course = {
  v: 1,
  parts: [
    { id: 'b', letter: 'B', title: 'How drones fly', blurb: 'One line from the curriculum.' },
  ],
  chapters: [
    { id: 'how-a-quad-flies', title: 'How a Quadcopter Flies', part: 'b', order: 6, minutes: 12,
      status: 'published', summary: 'One line for the contents list.', prerequisites: ['what-is-fpv'],
      answers: [10] },
    { id: 'motors-and-props', title: 'Motors and Propellers', part: 'b', order: 7, minutes: 14,
      status: 'planned', summary: '…' },
  ],
  pages: [
    { id: 'home', path: 'index.html', title: 'Home', status: 'planned' },
    { id: 'glossary', path: 'reference/glossary.html', title: 'Glossary', status: 'planned' },
    { id: 'sources', path: 'reference/sources.html', title: 'All sources', status: 'planned' },
    { id: 'calculators', path: 'reference/calculators.html', title: 'Calculators', status: 'planned' },
    { id: 'links', path: 'reference/links.html', title: 'Recommended links', status: 'planned' },
    { id: 'questions', path: 'reference/questions.html', title: 'Your questions answered', status: 'planned' },
    { id: 'roadmap', path: 'reference/roadmap.html', title: 'Your roadmap', status: 'planned' },
    { id: 'about', path: 'reference/about.html', title: 'About and help', status: 'planned' },
  ],
};
```

- **`status`**: `planned` (not ready for readers: listed as "Coming soon" without a link; links to it are
  warnings, errors under `--strict`), `draft` (the file exists and is linked; marked in debug mode; not
  allowed under `--strict`) or `published`. An engineer usually builds a page while its entry is still
  `planned`, so a `planned` entry *with* a file is a warning (`registry/planned-file`; an error under
  `--strict`), and a file with no entry at all is an error.
- **`answers`** (optional) lists the numbers of the learner's questions in `PROJECT.md` §3 that the chapter
  answers, copied from the spec's front matter; the chapter head shows them (§4.2) and the questions page
  may use them.
- **Previous and next** follow array order and skip `planned` chapters. The chapter number shown ("Chapter
  6 of 32") is the position among all chapters, planned ones included, so it stays stable as chapters land.
- **Part titles, blurbs and summaries** come from the curriculum (teachers); placeholders are never
  published.
- **The checker** requires every chapter file to have an entry and every non-planned entry to have a file,
  with matching title, part, order, minutes, prerequisites and answers (and, from the spec's front matter,
  the same values again: `spec/drift`).

### 6.2 Progress

Progress lives only in the reader's browser, under `fpv:v1:progress`:

```json
{
  "v": 1,
  "chapters": {
    "how-a-quad-flies": { "first": "2026-11-15", "last": "2026-11-16", "section": "thrust-in-one-picture", "done": "2026-11-16" }
  },
  "quizzes": {
    "quad-flight-quiz": { "chapter": "how-a-quad-flies", "first": 4, "best": 5, "total": 5, "at": "2026-11-16" }
  }
}
```

- A chapter is *visited* when opened and *done* when the reader presses "Mark this chapter as complete" —
  an explicit act, which finishing the quiz suggests. The scroll spy stores the last section read
  (throttled), which powers "Continue where you left off".
- **One key, safe across tabs.** Every change is a pure transition of `FPV.progress.model` applied with
  `FPV.store.update('progress', …)`, which re-reads the stored state first. A chapter completed in one tab,
  or an Import done in another tab's Settings, therefore survives the next scroll-spy save of any other tab.
  `progress.js` also watches the key and fires `progress` when another tab changes it, so ticks and the
  "Mark this chapter as complete" toggle follow. (Per-chapter keys were considered and not needed, §12.)
- Checklists and flashcards keep their own keys (§6.8). The `v` field allows migration if the schema
  changes; `FPV.progress.model.migrate` is also the validator, so corrupt or foreign data is ignored, never
  thrown. Nothing ever leaves the device.
- **Surfaces:** completed ticks in the sidebar and drawer, the chapter head's "Continue", the home
  contents and progress summary, the roadmap page.
- **Export and import** (Reading settings → Your progress): "Export" shows the JSON in a read-only text
  box with "Copy" and "Download file" (a Blob URL, which works offline); "Import" accepts a pasted code or
  a chosen file and validates it with `FPV.progress.model.migrate`; "Reset" asks for confirmation in a
  `<dialog>`. These exist because browsers scope storage for `file://` pages differently and a lifelong
  learner will change phones.

### 6.3 Glossary

**Sources of truth are the teachers' own words**, in the spec's line format:

1. `teaching/glossary.md` — the core glossary, curated by the teachers (confirm: §13);
2. every `:::glossary-additions` block in `teaching/lessons/*.md`.

```text
LiPo :: A rechargeable lithium-polymer battery, the usual power source for FPV drones.
KV {aka="motor KV rating" see="RPM" explained="motors-and-props#what-kv-means"} :: How many revolutions per minute a motor adds per volt, with no load.
```

*(Illustrative definitions.)* One `Term :: definition` per line; at most 30 words; an optional attribute
block `{aka="…" see="…" explained="chapter-id#slug"}` (comma-separated lists; backwards-compatible, §13); a
definition may mention other terms as `[[Term]]`; lines starting with `#` are comments. The term id is
`FPV.fmt.slug(term)`. The same id defined twice with different text is an error naming both files and lines,
for the teachers to resolve. The checker resolves `[[…]]` against these sources (parsed by the same code as
the generator), not against the generated file, so a chapter whose new terms have not been generated yet
still passes `reading/term`; only `generated/fresh` reports the stale data (§8.4).

**Generated data** (`tools/gen/glossary.js`, WP3 → `site/assets/data/glossary.js`, loaded on every page):

```js
/* GENERATED by tools/build-data.js — do not edit. */
FPV.data.glossary = {
  v: 1,
  terms: {
    kv: { term: 'KV', def: 'How many revolutions per minute a motor adds per volt, with no load.',
          aka: ['motor KV rating'], see: ['rpm'],
          home: 'chapters/motors-and-props.html#what-kv-means', homeTitle: 'Motors and Propellers' },
  },
};
```

`[[…]]` mentions inside definitions are resolved to plain text and added to `see`. `home` ("Explained in")
is the section named by `explained` when the line has one — the chapter that really teaches the term, which
may not be the first to mention it. Otherwise it is the first published chapter, in reading order, that
marks the term, with the id of the section around that first mark. The checker verifies that an `explained`
target exists.

**The popover** (`components/terms.js`, WP3, using `FPV.ui.popover`): each `a.term` is replaced by a
button (§4.1) underlined with a dotted `--c-text-2` line, distinct from solid link underlines, and with an
invisible 44 × 44 px hit area. One delegated listener serves every term button on the page, including
copies. Activating it shows the term, the definition, "Also called: …", "See also:" (each replaces the
popover's content in place, §5.5), "Explained in: <chapter>" and "Open in the glossary". On the term's home
chapter the line reads "Explained in this chapter: <section>" and links to that section instead of to the
page the reader is on. If a term is missing from the data (which the checker prevents), the popover says
"Definition not found." and links to the glossary page.

**Marking terms.** Learners often enter a chapter in the middle (Continue, the section list, search, a deep
link from the calculators hub), so a term may be marked once in each `h2` section, not only once per
chapter: `reading/term-repeat` warns only about a second mark within one section. The teacher lead is asked
to adopt the same convention in the spec format (§13).

**The glossary page** (built later) holds the generated region `glossary`: A–Z jump links (44 px targets)
and `<dl class="glossary" id="glossary-list">` with one `<div class="glossary__entry" id="term-kv">` per
term (`<dt>`, `<dd>` with the definition, "Also called", "See also" links and "Explained in"). It reads
completely without JavaScript; `filter-list` adds a "Filter terms" box with a live count.

### 6.4 Citations, footnotes and the global sources page

- **In a chapter:** `a.cite` points to `li#src-n` in the chapter's own Sources list (§4.3), which mirrors the
  spec's Sources section exactly. Without JavaScript it is an ordinary footnote jump; Back returns.
- **With JavaScript** (`components/cites.js`, WP3): each citation becomes a button opening a popover with
  the entry's title (linked, external), publisher and date — the list item's children copied into a `<div>`
  with `FPV.dom.cloneContent()`, so no second copy of the data exists and no id is duplicated — plus "Go to
  the list". A run of adjacent citations (`span.cites`) becomes one button whose popover lists every entry
  of the run. One delegated listener serves every citation button, including copies.
- **The global bibliography** (`tools/gen/bibliography.js`, WP3) reads every published chapter's Sources
  list, merges entries with the same `data-dossier` and `data-sid` (or, failing that, the same normalised
  URL), and writes the generated region `bibliography` of `reference/sources.html`: one entry per source,
  sorted by title with `FPV.fmt.compare`, id `source-<dossier>-<sid>`, each with "Cited in" links back to
  `../chapters/<id>.html#src-n`. The page's own introduction explains in plain words how sources are chosen
  (tiers, "as of" dates, community labelling); `process/` itself is not published.
- **Dated facts:** `node tools/check-site.js --report asof` lists every as-of stamp on the site, oldest
  first, and warns about stamps older than 12 months: the maintenance worklist that keeps the guide
  durable.

### 6.5 Search

**Index format** (`site/assets/data/search-index.js`, generated by `tools/gen/search-index.js`, WP2;
loaded only on the first search):

```js
/* GENERATED by tools/build-data.js — do not edit. */
FPV.data.searchIndex = {
  v: 1,
  // [kind, title, url (relative to the site root), context, snippet]
  // kind: s = section, p = page introduction, t = glossary term, i = interactive, l = link card, q = learner question
  docs: [
    ['s', 'Thrust in one picture', 'chapters/how-a-quad-flies.html#thrust-in-one-picture', 'Part B › How a Quadcopter Flies', 'Each propeller pushes air down…'],
    ['t', 'LiPo', 'reference/glossary.html#term-lipo', 'Glossary', 'A rechargeable lithium-polymer battery…'],
  ],
  // token → [docIndex, weight, docIndex, weight, …]; tokens come from FPV.search.tokens()
  postings: { thrust: [0, 14], lipo: [1, 20] },
};
```

**One tokenizer, two runtimes.** `search/search-core.js` (pure, WP2) defines `FPV.search.normalize`,
`tokens`, `stem`, `query(index, text, { limit })` and `highlight(text, query)`. The index builder loads
the same file through `tools/lib/testing.js`, so indexing and querying can never disagree.

- **Normalisation:** lower case; accents stripped; British and American spellings folded (licence/license,
  colour/color, metre/meter, centre/center, -ise/-ize, aluminium/aluminum, tyre/tire); a small suffix
  stemmer (plurals, -ing, -ed). A short synonym list expands queries for the hobby's shorthand (quad ↔
  quadcopter, ELRS ↔ ExpressLRS, VTX ↔ video transmitter, RPC ↔ remote pilot certificate, LiPo ↔ lithium
  polymer).
- **The builder** parses every published chapter and reference page with `tools/lib/html.js`: one document
  per `h2`/`h3` section of `<main>` (text up to the next heading; navigation, scripts, SVG internals, the
  Sources block and `[data-search="skip"]` excluded; text inside closed `<details>` included), one per page
  introduction, one per glossary term (with its aliases), one per interactive (title and prompt), one per
  link card (title, creator, "Why"), and one per question on the questions page. Weights: title 10;
  heading context and aliases 6; body 1 per occurrence, capped at 5. Snippets are about 160 characters.
  Output is sorted with `FPV.fmt.compare`, contains no timestamps and is byte-for-byte reproducible on any
  machine (§8.4), so `--check` can compare it.
- **Ranking:** documents must match every query token (the last token also matches as a prefix, for search
  as you type); scores are summed weights; an exact glossary-term match ranks first; ties go to reading
  order. At most 40 results.
- **The UI** (`search/search.js`): the header button or Ctrl+K/⌘K opens a `<dialog>` with a
  `<form role="search">`, a labelled `<input type="search">`, a `role="status"` line and results grouped
  as Chapters, Glossary, Calculators, Recommended links and Your questions. Each result shows its title, a
  breadcrumb and a snippet with matches wrapped in `<mark>` (built from text nodes). On first open it calls
  `FPV.load('assets/js/search/search-core.js')` and `FPV.load('assets/data/search-index.js')` and says
  "Loading the search index…"; on failure: "Search could not load. Use the contents or the glossary
  instead." Typing filters after an 80 ms pause; ↓ moves from the field into the results; ↑ and ↓ move
  between them; Enter follows; Escape closes. The status line announces "8 results for “kv”". Without
  JavaScript the button stays hidden, and the Glossary and All chapters links remain.

### 6.6 Calculators hub, recommended links and home contents

- **Calculators** (`tools/gen/calculators.js`, WP5): the generated region `calculators` of
  `reference/calculators.html` lists every interactive on published chapters, grouped by part: a card with
  the title linking to `../chapters/<id>.html#<interactive-id>` (the tool is met in its teaching context),
  the prompt line (required, §4.3) and "In: <chapter title>". Opening a chapter at an interactive's id
  scrolls to it and mounts it at once.
- **Recommended links** (`tools/gen/links.js`, WP3): the generated region `links` of
  `reference/links.html` lists every link card on published chapters, grouped by part — the "link" half of
  link-or-build in one place. Each entry shows the title, the kind, the duration, the host, the verdict
  with its as-of stamp and the "Why" line, links to the resource with the same external-link rules as the
  card, and adds "In: <chapter title>" linking back to the card's chapter.
- **Contents** (`tools/gen/contents.js`, WP2): the generated region `contents` of `index.html`:

```html
<ol class="contents" data-component="contents">
  <li class="contents__part" id="part-b">
    <h3 class="contents__part-title">Part B · How drones fly</h3>
    <p class="contents__blurb">One line from the curriculum.</p>
    <ol class="contents__chapters">
      <li class="contents__chapter" data-chapter="how-a-quad-flies"><a href="chapters/how-a-quad-flies.html">How a Quadcopter Flies</a> <span class="contents__meta">12 min</span> <p class="contents__summary">…</p></li>
      <li class="contents__chapter" data-status="planned"><span>Motors and Propellers</span> <span class="badge">Coming soon</span></li>
    </ol>
  </li>
</ol>
```

  Planned chapters are listed as "Coming soon", so the learner always sees the whole map. With JavaScript,
  `contents` adds progress states. On the home page (built later), the same list becomes the **journey
  map**: with CSS alone a vertical trail (a dashed marigold line with waypoint markers); with the home
  page's own script, a winding SVG path through the waypoints that fills as chapters are completed (drawn
  in with `--dur-4` unless motion is reduced) and ends at the summit — the learner's first scenic flight,
  safe and legal.

### 6.7 Generated artefacts

| Artefact | Built from | Generator (owner) | Read by |
|---|---|---|---|
| `assets/data/kit.js` | `tools/kit/parts/*.svg` | `tools/gen/kit.js` (WP6) | `FPV.ui.kit` in widgets |
| `assets/data/glossary.js` | `teaching/glossary.md`, spec glossary additions, published chapters (for "Explained in") | `tools/gen/glossary.js` (WP3) | `terms.js`, the search builder |
| Region `glossary` in `reference/glossary.html` | The same | `tools/gen/glossary.js` (WP3) | Readers (no JavaScript needed) |
| Region `contents` in `index.html` | `chapters.js` | `tools/gen/contents.js` (WP2) | Readers |
| Region `calculators` in `reference/calculators.html` | Every interactive on published chapters | `tools/gen/calculators.js` (WP5) | Readers |
| Region `bibliography` in `reference/sources.html` | Every published chapter's Sources list | `tools/gen/bibliography.js` (WP3) | Readers |
| Region `links` in `reference/links.html` | Every link card on published chapters | `tools/gen/links.js` (WP3) | Readers |
| `assets/data/search-index.js` | All published pages, the glossary | `tools/gen/search-index.js` (WP2) | `search.js` (lazy) |

Every generated output starts with "GENERATED by tools/build-data.js — do not edit" (an HTML comment in
regions) and is deterministic on every machine: every list is sorted with `FPV.fmt.compare`, every
directory listing is sorted before use, lines end with `\n`, files are UTF-8 without a byte-order mark and
end with one newline. Writes go through `tools/lib/write.js` (§8.4): under a lock, as a temporary file
renamed into place, and only if the target has not changed since it was read. A region whose page does not
exist yet is skipped with a note.

### 6.8 Storage keys

All keys are prefixed `fpv:v1:`. A new key needs an entry here and in `tools/lib/canon.js`; the checker
rejects `FPV.store` calls whose literal key or prefix is not listed, and calls without a literal key
(§5.9). Every key has a validator, defined next to its owner and passed to every read and update, so data
of the wrong shape (older, corrupt or imported) falls back to the default instead of throwing.

| Key | Owner | Shape | Valid when |
|---|---|---|---|
| `prefs` | `core/fpv.js`, read by `boot.js` | `{ theme, text, font, motion, intro }` | An object; unknown or invalid fields are ignored one by one |
| `progress` | `core/progress.js` | §6.2 | `FPV.progress.model.migrate` returns a state |
| `checklist:<id>` | `components/checklist.js` | Array of checked values | An array of strings |
| `flashcards:<id>` | `components/flashcards.js` | `{ v: 1, cards: { <slug(front)>: { box, due, seen } } }`: `box` 0–4, `due` `YYYY-MM-DD`, `seen` a count | `v` is 1 and `cards` an object; a card with a bad entry starts again in box 0 |
| `nav` | `shell/nav.js` | `{ openParts: string[] }` | `openParts` is an array of strings |
| `debug` | `core/fpv.js` | `true` | `true` |

---

## 7. Illustration system

### 7.1 Style

Flat, precise technical drawings in the field-guide manner: clean ink outlines, flat role fills, one
highlight for the subject, orthographic views (top, side, front) like field-guide plates, rounded line
joins, generous white space, and every part labelled directly in the interface font. No gradients, drop
shadows or filters inside drawings; no brand shapes or logos. Every diagram is inline SVG, so it themes
with the page, prints sharply, stays crisp at any zoom and costs no request. Drawings explain; they are
never decoration.

### 7.2 Palette roles

Diagrams never contain colour values. They use classes from `diagrams.css` (§7.3), which map to these role
tokens (defined in `tokens.css`). Role colours are for strokes and fills; **labels are always `--svg-ink`
or `--svg-ink-2`**, never a role colour (black labels on coloured drawings, field-guide style), because
role colours meet 3:1 for graphics but not always 4.5:1 for text. Every value was computed while this
document was written; `tokens.test.js` re-checks them.

| Role token | Meaning | Light | Dark | Contrast vs plate / page, light | dark |
|---|---|---|---|---|---|
| `--svg-ink`, `--svg-ink-2` | Outlines and labels; secondary labels, dimension lines | = `--c-text`, `--c-text-2` | = `--c-text`, `--c-text-2` | 16.20, 7.77 | 13.75, 7.84 |
| `--svg-paper` | Figure background; label halos | = `--c-surface` (callouts set their tint) | = `--c-surface` | — | — |
| `--svg-fill`, `--svg-fill-2` | Neutral bodies (frames, packs); shading | `#EFE9DD`, `#DDD5C5` | `#243140`, `#2E3B4B` | fills (text on them ≥ 11.11; secondary ≥ 5.33) | fills (≥ 9.50; ≥ 5.42) |
| `--svg-accent` (+ `-soft`) | The quantity the learner is changing | = `--c-accent` (`--c-accent-soft`) | same | 6.30 / 5.89 | 6.93 / 7.72 |
| `--svg-force` (+ `-soft`) | Thrust, weight, drag, any force | `#C2410C` (`#F8D9C8`) | `#FF8A4C` (`#3D2418`) | 5.18 / 4.84 | 7.06 / 7.86 |
| `--svg-air` (+ `-soft`) | Airflow, wind, prop wash | `#2470B0` (`#D6E8F6`) | `#6CB4F0` (`#172C40`) | 5.22 / 4.88 | 7.40 / 8.24 |
| `--svg-power` (+ `-soft`) | Electricity, energy, batteries | `#9A6700` (`#F5E6B8`) | `#E8B93A` (`#352A0F`) | 4.87 / 4.55 | 8.97 / 9.99 |
| `--svg-signal` (+ `-soft`) | Radio control link, video link, RF | `#7A4BC2` (`#E5DAF6`) | `#B79AF0` (`#2A2140`) | 5.81 / 5.43 | 6.98 / 7.77 |
| `--svg-good`, `--svg-bad`, `--svg-warn` (+ `-soft`) | Allowed or safe; not allowed or dangerous; caution — always with a word, an icon or a pattern | `#2E7D32`, `#C62828`, `#A35C00` (`#DDEFDE`, `#F8DADA`, `#FBE7C6`) | `#6CC274`, `#FF7B72`, `#F2B640` (`#1B3020`, `#3A1C1C`, `#33270F`) | 5.13, 5.62, 5.14 / 4.79, 5.25, 4.80 | 7.54, 6.54, 9.06 / 8.39, 7.28, 10.08 |
| `--svg-journey` | Your position, the trail | = `--c-journey` | same | 4.16 / 3.89 | 7.45 / 8.30 |
| `--svg-ground`, `--svg-ground-soft`, `--svg-terrain`, `--svg-sky`, `--svg-water` | Scenery | `#8A6A43`, `#E9DFCC`, `#D3E0C8`, `#E3EEF6`, `#C6E0EE` | `#B8926A`, `#2C261E`, `#22301F`, `#16222E`, `#15303D` | ground 4.97 / 4.65 | ground 5.77 / 6.43 |
| `--svg-grid` | Chart grid lines (decorative) | = `--c-border` | = `--c-border` | — | — |
| `--series-1` … `--series-6` | Chart series, in this order | `#0F6E8C #C2410C #6D4BB8 #2E7D32 #9A6700 #B0306E` | `#5BB8DE #FF8A4C #B79AF0 #6CC274 #E8B93A #F07AB4` | ≥ 4.87 on plate | ≥ 6.39 on plate |

Further verified pairs: ink and ink-2 on every soft and scenery fill ≥ 11.11 and ≥ 5.33 (light), ≥ 9.50
and ≥ 5.42 (dark); every strong role on its own soft fill ≥ 3.88 (light) and ≥ 5.62 (dark). In forced
colours every token in this table maps to a system colour, whatever the theme (§3.4). Teachers name these
roles in `:::figure` descriptions ("thrust arrows: force"); §13 proposes adding the vocabulary to the spec
format.

### 7.3 Classes (`diagrams.css`, WP6)

| Class | Effect |
|---|---|
| (default) | Shapes inside `.diagram` get `fill: none; stroke: var(--svg-ink); stroke-width: 2px; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke` from a zero-specificity `:where()` rule, so any class overrides it. Lines therefore have the same weight in every figure, at every size |
| `s-ink`, `s-ink-2`, `s-accent`, `s-force`, `s-air`, `s-power`, `s-signal`, `s-good`, `s-bad`, `s-warn`, `s-journey`, `s-ground`, `s-grid`, `s-none` | Stroke colour (`s-none`: no stroke) |
| `f-none`, `f-paper`, `f-fill`, `f-fill-2`, `f-ink`, `f-ink-2`; strong `f-accent`, `f-force`, `f-air`, `f-power`, `f-signal`, `f-good`, `f-bad`, `f-warn`, `f-journey`; soft `f-accent-soft`, `f-force-soft`, `f-air-soft`, `f-power-soft`, `f-signal-soft`, `f-good-soft`, `f-bad-soft`, `f-warn-soft`; scenery `f-sky`, `f-terrain`, `f-water`, `f-ground`, `f-ground-soft` | Fill colour |
| `ln-hair` 1 · `ln-thin` 1.5 · (default 2) · `ln-bold` 3 · `ln-heavy` 4 | Stroke width in CSS pixels |
| `ln-dash` (`6 4`), `ln-dot` (`0.1 5`, round caps), `ln-hidden` (`4 4`, `--svg-ink-2`), `ln-dim` (hairline, `--svg-ink-2`) | Line styles, so roles stay distinguishable without colour: airflow is conventionally dashed, radio links dotted |
| `lbl` (the size's minimum, `--lbl`, §7.4; weight 500, `--svg-ink`), `lbl-lg` (1.25 × `--lbl`, weight 600), `lbl-strong` (weight 600), `lbl-muted` (`--svg-ink-2`), `lbl-num` (tabular figures), `lbl-mid`, `lbl-end` (text anchor) | Labels, in `--font-ui`, with a `--svg-paper` halo (`paint-order: stroke`, 4 px) so text stays readable where it crosses lines; `lbl-nohalo` removes it. There is no smaller label class, and `font-size` attributes on `<text>` are rejected |
| `fpv-marker--<role>`, `fpv-pattern--<role>` | Colours of the shared arrowheads and patterns (§7.5); used only in the frozen defs |
| `kit`, `kit-<part>` | Kit parts (§7.7) |

### 7.4 Sizes, strokes and labels

Labels must never render below the site's smallest text, 14 px (`--fs--1`), on a 360 px phone, where the
column is 328 px wide. Each size therefore sets its own minimum, `--lbl`, which `lbl` uses:

| Size class | `viewBox` width | Maximum display width | Minimum label size (`--lbl`) | On a 360 px phone |
|---|---|---|---|---|
| `diagram--s` | 240 | 15rem (240 px) | 14 units | 14 px (full size) |
| `diagram--m` (default) | 400 | 30rem (480 px) | 18 units | about 14.8 px |
| `diagram--l` | 640 | 40rem (640 px), in `.l-wide` | 16 units | not shown: the compact variant replaces it below 36rem (it shows at 576 px or more, so labels stay above 14 px) |
| `diagram--compact` | ≤ 400 | 30rem | 18 units | about 14.8 px or more |
| Widget stage, `fit: 'scale'` (360 units) | 360 | `maxWidth` | 16 units | about 14.6 px |
| Widget stage, `fit: 'fluid'` | CSS px | — | 14 px | 14 px |

Diagram labels scale with the drawing, not with the reader's text size, so the "Enlarge figure" button
appears on every informative figure on phones and whenever Text size is Large or Larger (§4.3).

- Design at the `viewBox` width with any height up to 1.25 × the width; prefer `diagram--m`. For wide content
  (a line-up of eight drone sizes, say), either draw `diagram--l` with a compact variant or compose several
  small SVGs in a CSS grid that reflows on phones.
- Work on an 8-unit grid with 16 units of padding inside the `viewBox`.
- **Labels** are sentence case, at most about four words, with units in brackets ("Thrust (g)"), and
  numbers formatted like body text. Longer explanations belong in the caption or the long description. To
  tie a label to a coloured element, place it next to the element or use a key swatch.
- **Never rely on colour alone.** Pair colours with a label, a pattern, a dash style or an icon. Every
  diagram should also pass a quick look in greyscale and under a deuteranopia simulation.
- No animation and no flashing inside figures; motion belongs to interactives, which honour reduced
  motion.

### 7.5 Arrows and patterns: the shared defs

The frozen top region of every page holds one hidden `<svg class="svg-defs">` with the arrowheads and
patterns (exact markup in §2.1): `#fpv-arrow-<role>` for `ink`, `ink-2`, `accent`, `force`, `air`, `power`,
`signal`, `good`, `bad`, `warn` and `journey` — every role that has a stroke; `#fpv-dim-start` and
`#fpv-dim-end` for dimension lines; and the patterns `#fpv-hatch-ink`, `#fpv-hatch-bad`, `#fpv-hatch-warn`
and `#fpv-dots-ink`. `canon.js` lists them, `FPV.ui.svg.arrow()` refuses any other role, and
`figures/*` rejects a `url(#fpv-…)` reference to anything not in the list.

- **Write marker and pattern references as attributes,** never in CSS: `marker-end="url(#fpv-arrow-force)"`,
  `fill="url(#fpv-hatch-bad)"`. Fragment URLs in external stylesheets are only verified in Chrome; the
  attribute form resolves against the document everywhere.
- The arrow's colour comes from the marker; give the line the matching stroke class
  (`class="s-force ln-bold" marker-end="url(#fpv-arrow-force)"`).
- Markers use `markerUnits="userSpaceOnUse"`, so arrowheads scale with the drawing, like its text.
- Never define markers or patterns inside a figure: a duplicate id would break the page. If a figure needs
  its own gradient or clip path, its id must start with the figure id.

### 7.6 Accessibility of diagrams

Every informative SVG has `role="img"` and `aria-labelledby` pointing at its `<title>`, which holds the
spec's alt text. Complex diagrams add the "Describe this figure in words" disclosure (§4.3). Decorative SVGs
get `aria-hidden="true"`. In forced-colours mode every role maps to a system colour in every theme
(§3.4), and dash styles, patterns and labels keep the roles apart; WP6's gallery shows every part in forced
colours, and its scenario reads the computed role colours there (§8.7).

### 7.7 The illustration kit

A library of reusable, generic parts, each drawn once to this guide's standard, so that forty chapters'
figures look as if one illustrator drew them.

**Initial parts (WP6):** quadcopter top view (X frame, 5-inch freestyle) and side view; cinewhoop top view
(ducted); tiny whoop top view; generic folding camera drone top view; fixed-wing side view; brushless motor
side and top; two- and three-blade propellers (top, with rotation arrow) and side; clockwise and
anticlockwise rotation arrows; LiPo pack with balance lead; XT60 connector; flight controller; ESC (4-in-1);
video transmitter with antenna; FPV camera; action camera; receiver with antenna; dipole and patch antennas;
box and slim goggles; radio transmitter with gimbals; charger; multimeter; soldering iron; pilot and spotter
figures; tree; mountain ridge; building; phone; laptop with simulator; wind sock; signal waves; wind lines and
airflow streamlines; ground line; compass rose; scale bar; map pin. Every part is generic: no brand shapes
or logos.

**Source format** (`tools/kit/parts/<part>.svg`, WP6): one standalone SVG per part, role classes only (no
colours, no `style`, no text, no ids, no `<use>`), one view per part, drawn on its own grid, with a
version that is bumped on every visual change and optional anchor points for composing parts:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" data-kit="quad-top" data-version="1"
     data-anchors="m1:24,24 m2:96,24 m3:96,96 m4:24,96 centre:60,60">
  <title>Quadcopter, top view (X frame)</title>
  <g class="kit kit-quad-top">
    <circle class="f-fill" cx="24" cy="24" r="18"/>
    <!-- … -->
  </g>
</svg>
```

**Sharing that works on `file://`.** External sprites do not load from local files (§0.3), so the kit is
shared in two ways that do:

1. **Static figures paste parts in.** `node tools/kit.js snippet quad-top --x 140 --y 40 --scale 1.2`
   prints `<g class="kit kit-quad-top" data-kit="quad-top@1" transform="translate(140 40) scale(1.2)">…</g>`
   ready to paste. `data-kit` keeps every copy traceable: the checker warns when a pasted part is older
   than the kit's current version. `kit-<part>` classes have no CSS rule of their own, so
   `component/known` accepts a `kit-<part>` class exactly when `tools/kit/parts/<part>.svg` exists (WP6's
   part list). `node tools/kit.js figure fig-<id> [--size s|m|l]` prints a complete figure skeleton
   (with a compact variant for `l`), and `node tools/kit.js list` lists parts with their sizes, anchors
   and versions. `site/dev/gallery-kit.html` shows every part in both themes and in forced colours.
2. **Widgets build parts as data.** `tools/gen/kit.js` turns the sources into
   `site/assets/data/kit.js` (`FPV.data.kit = { 'quad-top': { v: 1, w: 120, h: 120, anchors: {…},
   shapes: [['circle', { class: 'f-fill', cx: 24, cy: 24, r: 18 }], …] } }`) — shapes as data, so no HTML
   is ever parsed. A page that needs it includes `../assets/data/kit.js` in its owned head slot, and
   `FPV.ui.kit(parent, name, { x, y, scale, rotate, cls })` builds the part as live SVG in a stage and
   returns its `<g>` (a helper that draws into something takes it first, §5.6).

### 7.8 Example figure

```html
<figure class="figure" id="fig-props-spin">
  <svg class="diagram diagram--m" viewBox="0 0 400 260" role="img" aria-labelledby="fig-props-spin-title">
    <title id="fig-props-spin-title">A quadcopter seen from above. The front-left and rear-right propellers spin clockwise; the other two spin anticlockwise.</title>
    <g class="kit kit-quad-top" data-kit="quad-top@1" transform="translate(110 40) scale(1.5)"><!-- pasted part --></g>
    <path class="s-accent ln-bold" d="M120 52 A26 26 0 0 1 160 70" marker-end="url(#fpv-arrow-accent)"/>
    <text class="lbl" x="20" y="30">Clockwise</text>
    <line class="ln-dim" x1="110" y1="236" x2="290" y2="236" marker-start="url(#fpv-dim-start)" marker-end="url(#fpv-dim-end)"/>
  </svg>
  <figcaption>Opposite corners spin the same way, so the motors' twisting forces cancel.</figcaption>
</figure>
```

*(Illustrative wording; real alt text, labels and captions come from the spec.)*

---

## 8. Tooling

All tools are plain Node scripts using built-ins only, with **no API newer than Node 24 LTS** (the CI
version). They run from the project root, print `file:line` messages and exit non-zero on failure.

### 8.1 Commands

| Command | Who runs it | What it does |
|---|---|---|
| `node tools/new-page.js chapter <id>` | Chapter engineers | Scaffolds the chapter from `teaching/lessons/<id>.md` (§8.5); never overwrites. Options: `--dry-run` (report only), `--diff` (what changed in the spec since the page was built), `--rehash` (after applying a spec revision by hand: rewrites only `data-spec-hash`) |
| `node tools/new-page.js reference <name> --title "…"` | Reference-page engineers | A reference page from the template, with a page head and the right generated region |
| `node tools/new-page.js dev <name> --title "…"` | Every work package | A developer page (a gallery) from the template, with current frozen regions and the dev banner |
| `node tools/new-page.js golden [--check]` | Any work package; the golden test | Regenerates the `<main>` of `site/dev/golden.html` from the golden spec, using the finished figure and interactive of the fixtures; prints which blocks changed. `--check` writes nothing and fails if the page is stale (§8.5) |
| `node tools/check-site.js [page …]` | Everyone; CI | The static checker (§8.2). Page arguments narrow page rules; site rules always run. `--strict` (warnings fail; release), `--json`, `--report asof` |
| `node tools/test.js [filter]` | Everyone; CI | Runs every `tools/tests/**/*.test.js` (filtered by a path substring) with `node --test` (§8.3) |
| `node tools/build-data.js [--check] [--only a,b]` | The integrator writes; everyone else uses `--check` | Regenerates every generated file and region (§8.4). `--check` writes nothing and fails if anything is stale |
| `node tools/verify.js [page …] [--smoke]` | Everyone, before every hand-off | Syntax-compiles all JS, runs the tests, the checker and the freshness checks; with `--smoke` also `smoke.js` at 360, 390, 768 and 1280 px in both themes plus 360 px with JavaScript off, the scenarios for the given pages (all of them when no page is given), and the print and forced-colours runs, saving screenshots to `qa/screenshots/` |
| `node tools/smoke.js <pages> --widths 360,390,768,1280 --both-themes --shots qa/screenshots/<id>` | Everyone | Headless Chrome: JS errors, failed loads, horizontal overflow, small touch targets, the built-in probes and scenarios of §8.7, screenshots (existing tool, extended) |
| `node tools/kit.js list` · `snippet <part> …` · `figure <fig-id> …` | Chapter engineers | The illustration kit (§7.7) |
| `node tools/sync-frozen.js [--check]` | WP2 during the build; the architect after v1 | Copies the frozen regions from `site/dev/template.html` into every page (§8.6) |
| `node tools/serve.js [--port 8000] [--host 0.0.0.0]` | Anyone | Serves `site/` at `http://localhost:8000/site/`, mimicking the GitHub Pages sub-path, with case-sensitive paths and GitHub's 404 behaviour; `--host 0.0.0.0` lets a phone on the same network open it (§8.7) |
| `node --check <file>` | Anyone | Syntax-checks one file (the checker compiles every JS file anyway) |

### 8.2 `tools/check-site.js`

Built on a small, strict HTML parser (`tools/lib/html.js`) that records the line and column of every node.
It requires **well-formed** HTML — every non-void element explicitly closed, every attribute value quoted,
no duplicate attributes — which keeps the tooling simple and catches unclosed tags that would silently
break a layout. Developer pages get the structural, platform and component rules but not the content
rules (`text/*`, `page/chapter-head`, `registry/*`, `reading/order`); `404.html` is exempt from the
inline-code and relative-URL rules. CSS is read with `tools/lib/css.js`, a small parser that keeps rules,
at-rules, layers and declarations in order.

Rules and severities (E = error, fails the run; W = warning). The generic rules live in
`tools/check/rules/` (WP7); the component rules live in `tools/check/components/` and belong to the work
package that owns the component.

| Group | Rule id | Sev. | What it checks |
|---|---|---|---|
| **Document** (WP7) | `html/well-formed` | E | Balanced, properly nested, quoted, no duplicate attributes |
| | `page/root` | E | Doctype; `<html>` attributes per §2.2; `data-root` matches the depth; `data-chapter` equals the file name |
| | `page/head` | E | Charset first; viewport includes `width=device-width` and `initial-scale=1`, never `maximum-scale` or `user-scalable=no`; title format; description of 50–160 characters; `noindex` on developer pages |
| | `page/frozen` | E | Every frozen region is byte-identical to the template's (paths adjusted) and on the current version |
| | `page/owned-assets` | E | The owned head slot loads only what §1.4 allows, in the order CSS → kit data → models → views |
| | `page/headings` | E | Exactly one `h1`; no skipped levels; heading ids follow §1.5 |
| | `page/chapter-head` | E | Chapters: the chapter head is the first block of owned content; it matches the registry and the spec's front matter (title, part, minutes, prerequisites); its video minutes match the link cards; `data-slides` matches the slides block; its answers are questions of `PROJECT.md` §3 in their clean wording. The standard sections themselves are WP3's `reading/*` rules |
| | `site/nojekyll`, `site/404` | E | Both exist; `404.html` is self-contained |
| **Ids and links** (WP7) | `id/unique`, `id/format` | E | Unique, kebab-case ids (`--` allowed in compound ids); no `fpv-` prefix in owned content |
| | `id/global` | E | Ids of interactives, quizzes, checklists, flashcards and wizards, and model names, are unique across the site |
| | `ref/exists` | E | Every `href="#…"`, `for`, `aria-labelledby`, `aria-describedby`, `aria-controls` and SVG `url(#…)` attribute resolves |
| | `link/internal` | E | Relative links resolve to existing files with the **exact case** (each path segment compared with an `fs.readdirSync` listing, as the hosting standard requires) and their fragments exist; a target the registry marks `planned` is a warning (an error with `--strict`) |
| | `link/relative` | E | No root-absolute, protocol-relative or `file:` URLs and no hard-coded domain of our own |
| | `link/real-file` | E | No extension-less links and no links to bare folders |
| | `link/external` | E | `http(s)` links have `target="_blank"` and `rel="noopener noreferrer"`; internal links never set `target`; plain `http:` is a warning |
| | `link/text` | W | Link text is not empty, "here", "click here", "link" or "read more" |
| | `net/offline` | E | No external resource anywhere: no remote script, stylesheet, font, image, iframe or CSS `url(http…)` |
| **Platform** (WP7) | `ban/html` | E | `type="module"`; inline `<script>`; `on…=` attributes; `javascript:` URLs; `style` attributes; `tabindex` above 0; `autoplay`; `<iframe>`, `<embed>`, `<object>`, `<base>`, `<font>`, `<center>`; `role="region"` inside `<main>` |
| | `ban/js` | E | `import`/`export`; `require(` in site code; `fetch(`; `XMLHttpRequest`; `import(`; `eval(`; `new Function`; `document.write`; `innerHTML`, `outerHTML`, `insertAdjacentHTML`; `localStorage`/`sessionStorage` outside `core/boot.js` and `core/fpv.js`; `alert(`, `confirm(`, `prompt(`; `debugger`; `querySelector`/`querySelectorAll`/`closest` with `location.hash` or with a selector built by concatenating `'#'` (§1.5). Warnings: `setInterval`, `console.log` |
| | `ban/model` | E | In `*.model.js`: `document`, `window`, `addEventListener`, `querySelector`, `FPV.dom`, `FPV.store`, `Math.random`, `Date`, `setTimeout`, `setInterval`, `requestAnimationFrame` |
| | `ban/css` | E | `!important` outside the two sanctioned rules; colour literals outside `tokens.css` and `icons.css`; `@font-face`; `@import`; framework rules outside their layer; chapter CSS outside `@layer chapter`, with unscoped selectors, unprefixed classes, `position: fixed` or over 8 KB; selectors on `[data-state]` or `[data-failed]`; `content` with alternative text not preceded by a plain `content` in the same rule. Warning: a breakpoint not in §3.7 |
| | `js/syntax` | E | Every `.js` file under `site/` and `tools/` compiles (`vm.Script`, like `node --check`) |
| | `js/baseline` | E | Site scripts use no syntax or API on the denylist in `canon.js` (§0.4): class static blocks, the RegExp `v` flag, duplicate named groups, `using`, decorators, the change-by-copy array methods, `Object.groupBy`, `Promise.withResolvers`, the new `Set` methods, iterator helpers, `AbortSignal.timeout`, `requestIdleCallback`, `Intl.Segmenter` and the rest of the list; a line marked `// baseline-ok: <reason>` (a feature-tested use) is exempt. `boot.js` must also be ES5 |
| | `css/baseline` | E | Framework and chapter CSS use no feature on the CSS denylist (§0.4); `svh`/`lvh`/`dvh` and container units only after a fallback declaration of the same property in the same rule; `@container` rules use `min-width` only |
| | `js/globals` | E | Loading every site script defines no global except `FPV` (the full load-time tests are in `globals.test.js`, §5.7) |
| | `js/store-keys` | E | Every `FPV.store.<method>(` call has a string literal key, or a literal prefix followed by `+`, and that key or prefix is in §6.8; `FPV.store` is never aliased |
| **Components** | `component/known` (WP7) | E | Every `data-component` value is registered by a framework script or a script the page includes; an element with a lazy component (the interactive) hosts no other; every class exists in the framework CSS, is a `ch-` class defined in the page's CSS, or is a `kit-<part>` class whose part exists in `tools/kit/parts/` (this catches typos such as `callot`) |
| | `reading/*` (WP3) | E/W | The contracts of §4.1 and §4.3 for hook, objectives, callout, myth, analogy, worked example, disclosure, link card, table, steps, timeline, takeaways, for-you, next and sources, including exactly one objectives, takeaways, for-you and sources block per chapter with sources last; `reading/inline-context` (E: no term, citation, stamp or link in a text-only context, §4.1); `reading/term` (E: the term exists in the glossary sources and the `href` matches), `reading/term-repeat` (W: a second mark within one `h2` section), `reading/cite` (E), `reading/cite-unused` (W), `reading/asof` (E: format, not in the future, text matches), `reading/asof-stale` (W: older than 12 months), `reading/link` (E: "Why", "Look for" and, for video, course and article, `duration`; W: `duration` for the other kinds), `reading/callout-density` (W), `reading/order` (W: the chapter order of §4.6) |
| | `learning/*` (WP4) | E/W | Quiz, flashcards, wizard (graph checked with `FPV.components.wizard.validateGraph`), checklist and slides contracts, including review links that resolve |
| | `widgets/*` (WP5) | E | Interactive contract: defined by an included script, model loaded first, heading, prompt (chapter pages) and notice present, fallback non-empty, layout values valid, `data-inputs` and `data-output` naming real inputs and outputs |
| | `figures/*` (WP6) | E/W | Figure contract; no colour literals in SVG; ids prefixed; compact variants as in §4.3; `url(#fpv-…)` references only to the shared defs that exist; no `font-size` attributes on `<text>`; labels use label classes (W); pasted kit parts are on the current version (W) |
| **Text** (WP7) | `text/spec-syntax` | E | Leftover spec syntax, matched exactly so ordinary English never trips it: a line starting with `:::`; `[[` … `]]`; `[^` followed by a digit; `{asof:`; `](chapter:` and `href="chapter:`; LaTeX left in text (a backslash followed by letters, `$$`, `^{`, `_{`) |
| | `text/placeholder` | E | `data-todo`, `TODO`, `TBD`, `FIXME` or "lorem ipsum" on a learner-facing page |
| | `text/spelling` | W | A curated list of common English misspellings (each with its correction) and the canonical spellings of hobby names (LiPo, ExpressLRS, Betaflight, EdgeTX, DJI, HDZero, Walksnail, RadioMaster…), applied to pages and to the generated glossary |
| | `text/unit-space`, `text/rupee` | W | A number separated from its unit by a breaking space; "Rs." or "INR" in prose instead of ₹ |
| | `text/learner-questions` | E | On `reference/questions.html`, the question headings are exactly the questions of `PROJECT.md` §3, in its clean wording, all of them, with ids `q-<n>`; every learner question quoted elsewhere (chapter heads) uses the same clean wording |
| **Assets and budgets** (WP7) | `asset/exists`, `asset/naming`, `asset/orphan` | E, E, W | Referenced files exist, including every literal `FPV.load('…')` path (a non-literal path is an error); lowercase kebab-case names with allowed extensions; files under `site/` that nothing uses, counting `FPV.load` paths as uses (`dev/` excepted) |
| | `budget/*`, `site/size` | E | The budgets in §9.3; `site/` under 15 MB |
| **Data** (WP7) | `registry/*` | E | The registry parses, is sorted by `order`, and matches the files: every chapter file has an entry and every non-planned entry a file; titles, parts, minutes, prerequisites and answers agree with the pages. `registry/planned-file` (W; E with `--strict`): a `planned` entry already has a file |
| | `generated/fresh` | E | `build-data.js --check` and `new-page.js golden --check` pass (a warning when page arguments are given) |
| | `spec/drift` | W | A chapter's `data-spec-hash` differs from its current spec, or the registry or page disagrees with the spec's front matter |

The output is one line per finding, clickable in editors, then a summary; the exit code is 0 (clean),
1 (errors) or 2 (the checker itself failed):

```text
site/chapters/how-a-quad-flies.html:212:9  error  reading/term   Glossary term "esc-firmwares" not found (did you mean "esc-firmware"?)
site/chapters/how-a-quad-flies.html:340:3  warn   reading/cite-unused  Source 7 is never cited
✖ 1 error, 1 warning — 3 pages, 1,204 links, 88 ids checked in 0.4 s
```

Every rule has fixtures: a good fixture that must pass and a bad fixture that must trigger exactly that
rule, in the owning package's test folder.

### 8.3 The test runner

`tools/test.js` is the CI entry point named by the hosting standard. It finds the test files itself,
because passing a directory to `node --test` does not work reliably across Node versions. This file ran
under Node 25 while this document was written; WP7 ships it verbatim on day one.

```js
#!/usr/bin/env node
// Runs every unit test: node tools/test.js [filter]   (CI gate; Node built-ins only)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const DIR = path.join(__dirname, 'tests');
const filter = process.argv[2] || '';
const files = fs.readdirSync(DIR, { recursive: true })
  .map((f) => path.join(DIR, String(f)))
  .filter((f) => f.endsWith('.test.js') && !f.split(path.sep).includes('fixtures') && f.includes(filter))
  .sort();
if (!files.length) { console.error(`No test files match "${filter}".`); process.exit(filter ? 1 : 0); }
const r = spawnSync(process.execPath, ['--test', ...files], { stdio: 'inherit' });
process.exit(r.status === null ? 1 : r.status);
```

- Test files are CommonJS, use only `node:test` and `node:assert/strict`, and load site code through
  `tools/lib/testing.js` (§5.7).
- Folders and owners are listed in §1.1: `tools/tests/<area>/` per work package, and
  `tools/tests/chapters/<chapter-id>/` per chapter. Fixtures live in a `fixtures/` folder inside the owning
  area and are never run as tests; browser scenarios live in a `scenarios/` folder (`*.json`) and are run by
  `smoke.js`, not by `test.js`, because CI has no browser.
- During parallel work, run your own slice (`node tools/test.js chapters/<id>` or
  `node tools/test.js widgets`) while building and the whole suite before hand-off. If someone else's test
  fails, report it; do not edit their files.

### 8.4 `tools/build-data.js` and the generators

`build-data.js` (WP7) loads every generator module in `tools/gen/` (listed and sorted), orders them by their
`after` lists (kit → glossary → contents → calculators → links → bibliography → search index), runs them,
and either writes the results or, with `--check`, compares them in memory. Generators are pure functions of
their inputs and return strings, so tests exercise them without touching the disk.

```js
/* tools/gen/<name>.js — the generator interface (one module per generator) */
module.exports = {
  id: 'glossary',
  after: ['kit'],                     // ids that must run first (optional)
  run(ctx) {                          // never writes; returns outputs
    return [
      { file: 'site/assets/data/glossary.js', content: '/* GENERATED … */ …' },
      { file: 'site/reference/glossary.html', region: 'glossary', content: '<dl class="glossary" …>…</dl>' },
    ];
  },
};
// ctx: { root, read(rel), pages() → parsed site pages (§8.8), specs() → parsed lesson specs,
//        registry, load(scripts) → FPV namespace via tools/lib/testing.js, canon, outputs(id) → earlier results }
```

Regions are replaced by `tools/lib/regions.js`, which refuses to write if a region's markers are missing or
duplicated. The search-index builder (`tools/gen/search-index.js`, WP2) is specified in §6.5.

**Byte-identical on every machine.** A generated file that differs between a Mac and the Linux CI would
fail `generated/fresh` and block deployment, so: lists are sorted with `FPV.fmt.compare` (code-unit order of
NFC lower-cased keys, never `localeCompare`, whose result depends on ICU and the locale); every
`readdirSync` result is sorted before use (APFS and ext4 list files in different orders); line endings are
`\n`; files are UTF-8 without a byte-order mark and end with one newline; there are no timestamps. `--check`
is then an exact comparison.

**Safe writes in a shared working tree.** There is no version control and many people edit at once, so every
tool that rewrites files (`build-data.js`, `sync-frozen.js`, `new-page.js golden`) writes only through
`tools/lib/write.js`:

1. it takes a lock file (`tools/.write.lock`, created with the `wx` flag; a lock older than ten minutes is
   reported, never silently broken), so two writers never run at once;
2. it remembers a hash of each target as read, and just before renaming the new content into place it
   hashes the target again: if someone changed the file in between, that file is skipped and reported
   ("changed while generating; run again"), so an edit is never overwritten;
3. it writes a temporary file and renames it, so a reader never sees half a file.

Only the integrator runs `build-data.js` without `--check` once pages are being built; chapter engineers run
`build-data.js --check` to see what would change, and the checker resolves glossary terms from the sources
(§6.3), so a new term does not block them.

### 8.5 `tools/new-page.js`: the scaffold

The scaffold is why chapters start consistent and faithful: the shell comes from the template and the
registry, and the content comes from the spec, mechanically.

`node tools/new-page.js chapter <id>` reads `teaching/lessons/<id>.md` with `tools/lib/spec.js` and writes:

1. **`site/chapters/<id>.html`** — the template with the owned head (title, description from the hook or
   first objective, `data-spec-hash`), the chapter head (§4.2, with the video minutes, the answers and
   `data-slides`), every prose block and every non-visual directive in its §4 markup, in spec order, then
   the Sources block. Glossary terms, citations, runs of citations, as-of stamps, cross-links and formula
   lines are converted according to their context (§4.1); heading levels and ids are computed (§1.5, §4.0);
   disclosures over 150 words get their reading time; link cards get their host; wide tables get their
   keyboard attributes.
2. **For each `:::interactive`:** the block with its heading, prompt, prediction, fallback and "What to
   notice" (§4.3); the model skeleton `site/chapters/<id>/<interactive-id>.model.js` with `inputs`
   transcribed from the spec's Inputs table (names, controls, ranges, steps, defaults, units, labels) and
   `outputs`, `compute` and `describe` marked `TODO`; the view skeleton
   `site/chapters/<id>/<interactive-id>.js`; the test skeleton
   `tools/tests/chapters/<id>/<interactive-id>.test.js` with one `test()` per row of the spec's Test cases,
   each failing with "TODO: transcribe the expected value" until done; and the script tags in the owned
   head slot.
3. **For each `:::figure`:** the `<figure>` with the alt text in `<title>`, the caption (from a `Caption:`
   line when the spec gives one) and a `data-todo` placeholder holding the spec's drawing description as an
   HTML comment.
4. **Placeholders for spec problems.** Anything the page must not ship without, but the spec does not
   supply, becomes a `data-todo` placeholder with a message, so the checker fails until it is resolved: a
   missing interactive prompt, a link card without "Look for" or a required `duration`, a citation or
   as-of stamp in a text-only context (§4.1), LaTeX in a formula, a review link or an `explained` target
   that does not resolve.
5. **A report:** figures and interactives to build (with spec line numbers) and which one is the hero;
   every placeholder of item 4, with what to ask the teacher; glossary terms that do not exist yet; terms
   and links reduced to text in text-only contexts; **suspected typos** with suggested corrections (fix
   them in the page and list them for the teacher — never preserve a typo, whoever made it); citations
   without a source and sources never cited; LINK decisions without a link card; differences between the
   spec's front matter and the registry, with a suggested registry entry for the integrator; spec syntax
   problems.

The scaffold refuses to overwrite existing files. `--dry-run` prints the report only. `--diff` compares an
existing page's text, block by block, with a fresh scaffold of the current spec, to show what the teacher
changed after the page was built; after applying those changes by hand, `--rehash` rewrites the page's
`data-spec-hash` and nothing else, so `spec/drift` stops warning. `TODO` and `data-todo` placeholders make
the checker and tests fail until they are replaced, so an unfinished page cannot ship.

**The renderer interface.** `tools/lib/spec.js` and `tools/lib/render.js` (WP7) handle front matter, the
chapter head, block structure (headings, paragraphs, lists, plain tables) and the Sources list. All inline
rendering is WP3's (§4.1): `render.js` passes every piece of text, with its context, to
`tools/scaffold/inline.js`. Each component work package renders its own directives in
`tools/scaffold/<area>.js`:

```js
/* tools/scaffold/learning.js — owner: WP4. Exports one renderer per directive. */
module.exports = {
  quiz(d, ctx) {          // d: { name, attrs, body (raw text), line }
    // parse d.body's "Q:" and "- [ ]/[x] option — explanation" lines, then return the §4.3 markup
    return '<div class="quiz" data-component="quiz" id="' + ctx.esc(d.attrs.id) + '">…</div>';
  },
};
// ctx: { meta (front matter), level (heading level for this block),
//        inline(text, context = 'prose') → HTML (WP3's inline renderer, §4.1, escaped; context names a row of
//        the inline-contexts table, e.g. 'heading', 'option', 'label', 'summary', 'link-text', 'cell'),
//        blocks(text) → HTML (Markdown prose), slug(text), id(base) → page-unique id, esc(text),
//        copy (Appendix A), warn(message), error(message), todo(kind, message, specText) → placeholder HTML,
//        write(rel, content) → extra file (refuses to overwrite) }
```

| Directive | Renderer |
|---|---|
| Inline conventions in every context: terms, citations and their runs, as-of stamps, cross-links, external links, emphasis, formula lines; the inline-contexts table | `tools/scaffold/inline.js` (WP3) |
| `hook`, `objectives`, `callout`, `myth`, `analogy`, `example`, `deeper`, `nerd`, `link`, `table`, `steps`, `timeline`, `takeaways`, `for-you`, `next`; plain Markdown tables (`table` with no attributes) and the Sources block (`sources`, given the spec's Sources lines) | `tools/scaffold/reading.js` (WP3) |
| `checklist`, `wizard`, `quiz`, `flashcards`, `slides` | `tools/scaffold/learning.js` (WP4) |
| `interactive` (block plus model, view and test skeletons) | `tools/scaffold/widgets.js` (WP5) |
| `figure` | `tools/scaffold/figures.js` (WP6) |
| Front matter and the chapter head, headings, paragraphs, lists (calling `ctx.inline` for their text); `glossary-additions` is skipped | `tools/lib/render.js` (WP7) |

So each markup contract has one renderer, written by the package that owns its CSS and JavaScript; the
driver calls `reading.table` for plain tables and `reading.sources` for the Sources block.

**The golden page and its test** pin the whole contract between spec, scaffold, markup and checker.

- `tools/tests/tools/fixtures/golden-spec.md` (WP7) is a spec that uses every directive, with clearly
  marked illustrative content. Its figure and interactive are finished, so the page needs no placeholder:
  the figure's drawing lives in `tools/tests/tools/fixtures/golden/<figure-id>.svg`, and the interactive's
  finished model and view live in `site/dev/golden/` (WP7 writes them against the §5.6 API, using only
  what the golden spec asks for; WP5 reviews them). The golden interactive's own test is in
  `tools/tests/tools/`, never in `tools/tests/chapters/`.
- `node tools/new-page.js golden` scaffolds the golden spec in "golden mode": instead of writing skeletons
  and `data-todo` placeholders, it takes the finished figure and loads the finished model and view, then
  rewrites only the `<main>` of `site/dev/golden.html` (through `write.js`) and prints which blocks changed.
  Any work package may run it after changing its renderer, so the golden page never waits on WP7; the page is
  a generated file and nobody edits it by hand.
- The golden test (`tools/tests/tools/golden.test.js`) asserts that the golden spec, scaffolded in memory,
  passes every structural, platform and component rule with zero findings, and that `site/dev/golden.html`
  is current (`new-page.js golden --check`). `verify.js --smoke` also runs the golden page, so every
  package sees its blocks in a browser.
- Each work package's definition of done includes "the golden blocks you own match your contract":
  regenerated, checked with zero findings and looked at in the browser (§11.2).

### 8.6 `tools/sync-frozen.js`

Copies each frozen region from `site/dev/template.html` into every page, rewriting `../` paths for the
home page. It rewrites only the text between frozen markers and writes through `tools/lib/write.js`
(§8.4): under the lock, and never over a page that changed since it was read, which is skipped and reported
instead. After v1 only the architect runs it, at integration points. `--check` lists differences without
writing.

### 8.7 `smoke.js`, `serve.js` and `verify.js`

**`tools/smoke.js`** (existing) stays backwards compatible: its options, output and exit codes keep working.
It drives headless Chrome over the DevTools protocol with Node built-ins only (the probes behind this
revision used the same approach). WP7 adds:

- **Options:** `--no-js` (`Emulation.setScriptExecutionDisabled`); `--reduced-motion` and
  `--forced-colors` (emulated media; forced colours runs every `data-theme` value in both schemes); `--print`
  (print media); `--height <px>` (the existing defaults stay; the built-in phone probes below always use a
  640 px tall viewport, so they measure a 360 × 640 screen); `--scenario <file>` (below).
- **Built-in probes,** run on every page at every width, so chapters get them without writing anything:
  - an error for any element left with `data-state="error"`, naming the components in `data-failed`;
  - the enlarged hit areas of `.term` and `.cite` buttons measured instead of their text boxes, and a note
    for any two enlarged hit areas that overlap;
  - at widths below 600 on chapter pages: the first line of the hook inside the first viewport; and, for
    every mounted interactive, each control scrolled into view in turn while its stage or primary readout
    stays in the viewport (the phone rule of §4.3);
  - a note for any learning block showing two visible `.btn--primary` buttons (§4.0, rule 9);
  - cumulative layout shift during load, measured with a buffered `PerformanceObserver` for
    `layout-shift`, reported when it exceeds 0.05 (§9.3);
  - with `--print`: no visible `[data-enhanced]` element without `data-print`, and every `[data-fallback]`
    element visible;
  - with `--forced-colors`: every `--svg-*` and `--series-*` token on `<html>` computes to a system colour.
- **Scenarios** test behaviour that only a browser can show — focus return, Escape, keyboard use, ARIA
  state, layout at a given size. A scenario file is JSON:

  ```json
  {
    "page": "site/dev/gallery-learning.html",
    "scenarios": [
      {
        "name": "quiz: a wrong answer shows only the chosen explanation",
        "width": 360, "height": 640, "media": { "prefers-color-scheme": "dark" },
        "steps": [
          { "click": "#demo-quiz .quiz__item:nth-child(1) input[value='0']" },
          { "click": "#demo-quiz .quiz__item:nth-child(1) .quiz__check" },
          { "expect": { "selector": "#demo-quiz .quiz__item:nth-child(1) .quiz__feedback", "text": "Not quite" } },
          { "expect": { "count": "#demo-quiz .quiz__item:nth-child(1) .quiz__feedback li", "equals": 1 } },
          { "key": "Tab" },
          { "expect": { "focus": "#demo-quiz .quiz__item:nth-child(1) .quiz__retry" } }
        ]
      }
    ]
  }
  ```

  Steps: `focus` (selector), `click` and `tap` (real `Input.dispatchMouseEvent` and
  `Input.dispatchTouchEvent` at the element's centre), `key` (`Input.dispatchKeyEvent`: "Tab",
  "Shift+Tab", "Escape", "Enter", " ", "ArrowRight" …), `type` (text), `scroll` (a selector or a `y`),
  `set` (an attribute on an element, for setup such as `data-theme`), `wait` (milliseconds, at most 2,000)
  and `print` (switch to print media). Expectations: `{ selector, attr, value }`, `{ selector, text }`
  (contains), `{ selector, visible }`, `{ focus }` (the active element matches), `{ count, equals }`,
  `{ inViewport: [selectors] }` (all of them at least partly visible together), `{ eval, equals }` (a
  read-only expression, for computed styles and tokens). Each work package keeps its scenarios in
  `tools/tests/<area>/scenarios/*.json` and runs them against its own gallery; a chapter engineer may add
  scenarios for a widget in `tools/tests/chapters/<id>/scenarios/`. `verify.js --smoke` runs every scenario
  whose page is being verified; the integration gate runs them all (§11.1). (Scenario files are input for a
  tool and live in `tools/`; the rule against JSON data files concerns what pages load.)

**`tools/serve.js`** serves the `site/` folder, and only that folder, at `http://localhost:8000/site/` with
Node's `http` module (no dependencies), so the GitHub Pages sub-path is mimicked and nothing outside the
published folder is exposed. A request whose path differs in case from the files on disk gets a 404, so case
mistakes show up on a Mac exactly as they would on GitHub Pages; a miss under `/site/` is answered with
`site/404.html` and status 404, as GitHub Pages does (§2.3). It listens on `127.0.0.1` by default;
`--host 0.0.0.0` (with a printed warning) lets a phone on the same network open the guide, which is how
phones are tested (§9.5).

**`tools/verify.js`** is the one command before every hand-off (§8.1).

### 8.8 Shared tooling APIs (WP7)

**`tools/lib/html.js`**: `parse(source, { file })` returns a tree, or throws a `html/well-formed` error with
a line and column. Nodes have `type` (`element`, `text`, `comment`, `doctype`), `tag`, `attrs`, `children`,
`parent`, `line`, `col`, and the methods `text()` (decoded text, excluding scripts and styles),
`attr(name)`, `hasClass(name)`, `find(selector)`, `findAll(selector)` and `closest(selector)`. Selectors
support tags, `.class`, `#id`, `[attr]`, `[attr=value]`, `[attr~=value]`, `[attr^=value]`, `[attr$=value]`,
compound selectors, descendant and child (`>`) combinators, and comma lists.

**Checker rules** (`tools/check/rules/*.js` and `tools/check/components/*.js`) export a rule or an array of
rules:

```js
module.exports = [{
  id: 'learning/quiz', level: 'error', scope: 'page', kinds: ['chapter', 'reference', 'dev'],
  description: 'Quizzes follow the contract in site-architecture.md §4.3.',
  check(page, site, report) {
    for (const quiz of page.doc.findAll('.quiz')) {
      const n = quiz.findAll('.quiz__item').length;
      if (n < 3 || n > 6) report(quiz, `has ${n} questions; 3–6 expected`, 'warn');
    }
  },
}];
// page: { file, rel, kind, chapter, doc, source }
// site: { root, pages(), page(rel), registry, glossary (parsed from the teachers' sources, §6.3),
//         files (exact-case listing, sorted), kitParts (names in tools/kit/parts/), questions (PROJECT.md §3),
//         canon, specs(), load(scripts), css(rel) → parsed stylesheet (tools/lib/css.js) }
// report(nodeOrLine, message, level = rule.level); scope 'site' rules receive (site, report)
```

Tests call `checkSource(html, { rel, rules })` from `tools/lib/check.js` and assert on the findings.

**`tools/lib/css.js`**: `parse(source, { file })` returns the stylesheet as an ordered list of rules and
at-rules (`@layer`, `@media`, `@container`, `@supports`), each with its selectors or prelude, its
declarations in order and line numbers. `ban/css`, `css/baseline`, `tokens.test.js` and the budget rules use
it. It is part of M1 (§11.3), because WP1's token tests need it from the first day.

**`tools/lib/write.js`**: `writeFiles([{ file, content }], { root })` takes the lock, checks each target's
hash just before renaming a temporary file over it, and returns the files written and the files skipped
because they changed meanwhile (§8.4).

**`tools/lib/spec.js`**: `parseFile(path)` returns `{ meta, blocks, sources, glossary, notes, errors }`. Front
matter is a YAML subset (scalars, inline and block lists, lists of maps). Blocks are headings (with computed
ids), paragraphs, lists, GFM tables and directives (`{ name, attrs, body, line }`; one level of nesting).
Sources entries are parsed from the `## Sources` lines into `{ n, title, publisher, url, date, dossier, sid }`.
Every node keeps its line number.

**`tools/lib/canon.js`**: the machine-readable lists of Appendix B, which tools and rules import instead of
retyping them.

### 8.9 Definition of done for any page

1. `node tools/verify.js <page> --smoke` reports no errors, including the built-in phone probes at
   360 × 640; every remaining warning is explained in the hand-off report.
2. Every row of every spec test-case table is a passing test, and every computed number in a fallback table
   is annotated and matches its model (§4.3).
3. The manual pass of §9.5 is done, phone screenshots first.
4. The page has been re-read against the spec, section by section (§10, step 13).

---

## 9. Accessibility, responsive strategy, performance, print

### 9.1 WCAG 2.2 AA

| Criterion | How the framework meets it | Verified by |
|---|---|---|
| 1.1.1 Non-text content | Figure `<title>` required; stages are `role="img"` named by the live summary; decorative SVG hidden; "Show as a table" | Checker; review |
| 1.3.1 Info and relationships | Semantic markup in every contract: lists, `th scope`, `fieldset`/`legend`, `details`, `dl` | Checker |
| 1.3.2 Meaningful sequence | DOM order is reading order; the grid never reorders content | Template |
| 1.4.1 Use of colour | Links underlined; callouts, myths, quiz feedback and widget messages labelled with words and icons; diagrams use labels, dashes and patterns | Contracts; review |
| 1.4.3, 1.4.11 Contrast | Every token pair of §3 and §7.2 at 4.5:1 for text and 3:1 for UI and graphics, in both themes | `tokens.test.js` |
| 1.4.4, 1.4.10, 1.4.12 Resize, reflow, text spacing | `rem` and `em` units; one column at 320 CSS px with no sideways scrolling except inside tables and slide decks; no fixed-height text boxes; Reading settings for larger text | Smoke at 360 px; manual at 320 px and 400% zoom |
| 1.4.13 Content on hover or focus | Popovers are dismissible (Escape), hoverable and persistent; never hover-only; a trigger inside the popover replaces its content without losing the anchor | Contract; WP2 and WP3 scenarios |
| 2.1.1, 2.1.2 Keyboard, no trap | Native controls; documented keys; dialogs and popovers close with Escape and return focus; the popover fallback manages Tab explicitly | Scenarios (every package); manual |
| 2.1.4 Character key shortcuts | Search uses Ctrl+K or ⌘K; arrow keys act only inside a focused component | Contract |
| 2.2.2 Pause, stop, hide | Nothing advances on its own; animations have Play/Pause, stop off-screen and start paused under reduced motion | Stage helper |
| 2.3.1 Three flashes | No flashing; diagrams never animate | Review |
| 2.4.1 Bypass blocks | Skip link to `<main>` | Template |
| 2.4.2, 2.4.6 Titles, headings and labels | Title and heading rules | Checker |
| 2.4.4 Link purpose | Link-text rule; a link card's one link names its action, host and resource title | Checker |
| 2.4.7, 2.4.11 Focus visible, not obscured | 3 px focus ring with offset; `scroll-padding` under the sticky header and above the bottom bar; `scroll-margin-top` on widget controls under the sticky phone view; the bottom-sheet popover scrolls its trigger above the sheet | `base.css`; smoke phone probe; scenarios |
| 2.5.3 Label in name | Visible labels start the accessible names ("Dark theme", "Search", "Go watch this on youtube.com: …") | Contract |
| 2.5.7 Dragging movements | No drag-only interaction; every handle maps to a labelled control | Widget API |
| 2.5.8 Target size | At least 44 × 44 px for every target (hosting standard); inline terms and citations through enlarged hit areas, with a run of citations merged into one button so hit areas never overlap | CSS; smoke notes |
| 3.1.1, 3.1.2 Language | `lang="en-IN"`; `lang="hi"` on Hindi words | Checker; review |
| 3.2.6 Consistent help | "About and help" in the same place in every footer | Template |
| 3.3.2 Labels or instructions | Every control labelled, with units and hints | Controls helper |
| 3.3.7 Redundant entry | The wizard's Back keeps earlier answers | Contract |
| 4.1.2 Name, role, value | Native elements; `aria-pressed`, `aria-expanded`, `aria-sort`, `aria-current` kept in sync | Scenarios; review |
| 4.1.3 Status messages | One summary live region per widget; `role="status"` for quiz feedback, search counts, table filters and checklist progress; toasts and announcements go to the topmost open dialog (`FPV.ui.layer()`), so they are heard while a dialog is open | Contracts; WP2 scenarios |

### 9.2 Responsive strategy (320–1600 px and beyond)

- Mobile-first CSS: the base styles are the 360 px phone layout; breakpoints only add (§3.7). Reflow is
  verified at 320 CSS px. Test widths: 320, 360, 390, 768, 1024, 1280, 1600.
- **Phones:** one column; 16 px gutters plus safe-area insets; the chapter drawer and the bottom bar with
  the reader's position; the reading-progress line fixed to the top edge; interactives stacked (stage →
  readouts → controls in the thumb zone), with the stage and primary readout kept in view while the
  controls scroll (§4.3); tables and slide decks scroll only inside their own containers; wide figures swap
  to their compact variants, and every informative figure offers "Enlarge figure"; 44 px targets
  everywhere.
- **Tablets and small laptops (48–80em):** the same flow with a sticky header that carries "On this page";
  interactives go side by side when *their container* is at least 40rem wide.
- **Laptops and desktops:** the sidebar from 1024 px and the TOC rail from 1280 px; prose capped at 38rem
  and wide blocks at 56rem; `.duo` puts an interactive beside its explanation; from 1600 px the page is
  centred.
- Media and diagrams scale with `width: 100%; height: auto` up to their maximum size; stages reserve their
  space with `aspect-ratio`, so nothing jumps when they mount.

### 9.3 Performance budget

Enforced by the checker (sizes uncompressed, as on `file://`):

| Item | Budget |
|---|---|
| External requests | 0 |
| Framework CSS (all files) | ≤ 90 KB |
| Framework JS loaded on every page (core, shell, search UI, components, widgets, kit runtime) | ≤ 130 KB |
| Data loaded on every page (`chapters.js` + `glossary.js`) | ≤ 100 KB |
| One chapter's HTML, inline SVG included | ≤ 200 KB (warning above 150 KB) |
| One inline SVG figure | ≤ 40 KB |
| A page's own JS / own CSS | ≤ 80 KB / ≤ 8 KB |
| One raster image / all raster images on a page | ≤ 150 KB (WebP, with `width`, `height`, `loading="lazy"`) / ≤ 400 KB |
| `kit.js` (opt-in) / `search-index.js` (lazy) | ≤ 60 KB / ≤ 800 KB |
| The whole `site/` folder | < 15 MB (hosting standard) |
| Web fonts | None |

Run-time targets, measured in Chrome DevTools with 4× CPU throttling on a representative chapter:
initialisation under 50 ms; no long task over 100 ms during load; input-to-redraw within one frame in
widgets; animations at least 45 fps on a mid-range phone; cumulative layout shift under 0.05 (also reported
by every smoke run, §8.7); usable within about 1 s from a local file. The practices that get us there:
deferred scripts, no fonts to download, lazy interactives, a lazy search index, reserved stage space,
animation only while visible, and a pixel-ratio cap of 2 on canvases.

**Nothing moves after first paint.** Layout shift comes from what scripts add near the top of a page, so:
`boot.js` sets `data-intro` and `data-resume` before first paint and CSS reserves the space they need (the
intro note, the chapter head's action row); the only other addition above the hook is "Chapter 6 of 32",
inline in the meta row; the "On this page" disclosure is gone (§4.4); "Enlarge figure" is overlaid, not
inserted; a lazy interactive that mounts above the viewport keeps the visible content still (scroll anchoring
where `overflow-anchor` is supported, otherwise the toolkit scrolls by the change in height); and
`details.js` re-scrolls to a fragment's target after opening its box.

### 9.4 Print

Print uses one interface that every package already follows (§4.0, rule 5), so `print.css` (WP1) never has
to list another package's classes:

| Attribute | Set by | On screen | In print |
|---|---|---|---|
| `data-fallback` | A component, on authored markup it replaces with enhanced UI (`FPV.dom.fallback`) | Hidden (`utilities.css`, inside `@media screen`) | Shown, in its authored layout |
| `data-enhanced` | A component, on everything it adds (`FPV.dom.ui`, `FPV.dom.reveal`) | Shown | Hidden (`[data-enhanced]:not([data-print])`) |
| `data-print` | A component, on an addition that belongs on paper: the " · may be out of date" note, the sort buttons that hold header text | Shown | Shown (buttons styled as plain text) |
| `data-print-only` on `<html>`, `data-print-keep` | `checklist.js`, for "Print this checklist", removed on `afterprint` | — | Only the kept checklist prints, with empty boxes |

Enhanced-state layout rules are screen-only (§3.12), so the authored markup prints in its no-JS layout. On
top of the generic rules, `print.css`:

- uses light tokens only (the dark blocks are screen-only); ink on a white `--c-surface` background; an
  11 pt serif body;
- hides the frozen shell around the content: skip link, header tools, sidebar, TOC rail, pager, bottom bar,
  popovers and the "How this guide works" note (classes from the template in §2.1);
- prints the URL after external links in link cards and Sources lists only
  (`.link-card a[href^="http"]::after, .sources a[href^="http"]::after { content: " (" attr(href) ")"; }`),
  since paper cannot be clicked; other external links keep their arrow;
- gives callouts their label and a solid border instead of relying on the tint; `break-inside: avoid` for
  callouts, figures, link cards, worked examples, steps, quiz items and table rows; headings stay with what
  follows;
- under `html[data-print-only]`, hides everything that is neither marked `data-print-keep` nor inside the
  kept checklist, and draws the checkboxes as empty squares (`appearance: none` with a border);
- adds a short footer line: "Printed from Zero to FPV — check the as-of dates; rules and prices change."

`details.js` opens every disclosure before printing (including "What to notice" and "Your turn") and
restores them afterwards. `smoke.js --print` checks every gallery and page: no visible `data-enhanced`
element without `data-print`, every `data-fallback` element visible (§8.7).

### 9.5 Manual QA matrix (every page, before review)

- **Desktop:** `file://` (double-click) and `http://localhost:8000/site/` (`tools/serve.js`) in Chrome,
  Firefox and Safari.
- **Phones:** Chrome and Samsung Internet on Android, Safari on iOS, opened over the local network
  (`node tools/serve.js --host 0.0.0.0`, then `http://<computer's address>:8000/site/`) or on the published
  site. Phones cannot open a local multi-file site from `file://` — iOS has no way to, and Android file
  managers hand the browser a `content://` address where relative files do not load — so `file://` is a
  desktop mode only.
- **Everywhere:** 320, 360, 390, 768, 1280 and 1600 px · light and dark · keyboard only · a screen-reader
  spot check (TalkBack or VoiceOver, plus NVDA where available) · reduced motion · JavaScript disabled
  (every word, figure and fallback must be there) · 200% and 400% zoom · Text size "Larger" at 360 px
  (figures offer "Enlarge figure", nothing overflows) · forced colours · print preview.

`smoke.js` and the scenarios cover the automatable part; the screenshots are for human (or agent) eyes —
look at the phone ones first.

---

## 10. How to build a chapter from a lesson spec

You own `site/chapters/<id>.html`, `site/chapters/<id>/` and `tools/tests/chapters/<id>/`. Nothing else.

1. **Read** `PROJECT.md`, `process/roles/engineer.md`, `process/standards/hosting-and-devices.md`, this
   document (at least §2, §4, §5.6–§5.7 and §7) and your spec in full, including the teacher's notes. List
   every figure and interactive and note which interactive is the hero. Keep `site/dev/components.html`
   open beside you.
2. **Check the registry.** Your chapter must have an entry in `site/assets/data/chapters.js` (`planned` is
   fine; the checker warns about a planned entry with a file until the integrator changes it). If it has no
   entry, ask the integrator; do not edit the registry.
3. **Scaffold:** `node tools/new-page.js chapter <id>`. Read the whole report.
4. **Fix typos, never facts.** Correct the spelling mistakes and typos the report lists (and any others you
   notice) in the page, and list them in your report so the teacher fixes the spec too — never preserve a
   typo, whoever made it. If the learner is quoted, use the clean wording of `PROJECT.md` §3. Never change a
   fact, number, caveat, "as of" date or citation: if something looks wrong, build it as written and report
   it. Glossary terms the report says are missing go to the teacher; do not invent definitions.
5. **Resolve the spec placeholders** (§8.5, item 4). A citation or as-of stamp the scaffold could not place
   (a quiz option, a checklist item, a heading) moves into the nearest markup context of the same block —
   the explanation, the text after the checklist label, the first paragraph of the section — and goes in
   your report for the teacher. A missing prompt, "Look for" or duration is the teacher's to supply: ask,
   and leave the placeholder until the spec has it.
6. **First check:** `node tools/check-site.js site/chapters/<id>.html`. Expect only `text/placeholder`
   errors for the figures, interactives and spec gaps still open (and warnings for links to planned
   chapters).
7. **Figures.** For each placeholder, draw the SVG by §7: start from `node tools/kit.js figure fig-<id>`,
   paste kit parts with `node tools/kit.js snippet …`, add lines and labels with role classes and arrows
   with marker attributes, keep the spec's alt text in `<title>`, add the caption and, for complex diagrams,
   a long description. Check it at 360 px, where labels must not fall below the size minimum (§7.4). A
   `diagram--l` needs its compact variant, with its own title and ids. Remove the placeholder.
8. **Interactives,** in this order:
   1. **Model** (`<interactive-id>.model.js`): check the transcribed `inputs` against the spec's Inputs
      table; write `compute`, `messages` and `describe` from the Model, Outputs, Edge cases and Accessibility
      sections; turn the Data section into commented constants with their `[^n]`.
   2. **Tests:** fill in every row of the test skeleton from the spec's Test cases and add the spec's edge
      cases. Run `node tools/test.js chapters/<id>` until it passes.
   3. **View** (`<interactive-id>.js`): `draw` (and `tick` only if the spec asks for motion), with role
      classes and kit parts; presets and layout as the spec says.
   4. **Fallback:** check the fallback text and table against the spec's "No-JS fallback", and annotate
      every row that shows model results with `data-inputs` and every such cell with `data-output`, so
      `models.test.js` checks the numbers (§4.3). Check the prompt and "What to notice". Remove the
      placeholder.
   5. **Optionally,** add a scenario for anything the spec asks of the widget that only a browser can show
      (`tools/tests/chapters/<id>/scenarios/`, §8.7).
9. **Glossary:** run `node tools/build-data.js --check` to see your spec's new terms; the checker already
   resolves them from the specs. Ask the integrator to regenerate, which brings them to the popovers and
   search; never run the generators without `--check` yourself.
10. **Chapter CSS** only if unavoidable (§3.12); say why in your report.
11. **Verify:** `node tools/verify.js site/chapters/<id>.html --smoke`. Fix every error; justify every
    remaining warning.
12. **Look at it:** open the screenshots in `qa/screenshots/<id>/`, phone first. Then do the manual pass
    (§9.5): double-click the file, keyboard only, reduced motion, JavaScript off, dark theme, 200% zoom,
    print preview, and the page on a real phone over `serve.js --host 0.0.0.0`.
13. **Fidelity pass:** re-read the page against the spec, section by section, with the spec open. Every
    section, callout, figure, interactive, quiz, link card, citation and as-of stamp must be present and
    faithful.
14. **Report:** the files you created; test and checker results; typos you fixed and citations you moved
    (for the teacher); problems in the spec (facts that look wrong, missing data, ambiguous wording, gaps
    left as placeholders); requests for the integrator (registry status, regenerating data), the glossary
    owner (missing terms) and the architect (change requests).

**Never:** edit framework, generated or other pages' files; write content; add a dependency or a network
request; use colours outside tokens and roles; invent `data-component` names or classes; copy another
chapter's widget code instead of using the toolkit; patch around a missing feature (raise a change request).

**Cheat sheet**

| In the spec | On the page |
|---|---|
| `## Section title` | `<h2 id="section-title">Section title</h2>` |
| `[[Term]]`, `[[Term\|text]]` | `<a class="term" href="../reference/glossary.html#term-<slug>">…</a>` |
| `[^n]` | `<a class="cite" href="#src-n"><span class="visually-hidden">Source </span>n</a>` |
| `[^3][^7]` | `<span class="cites">` holding both links |
| `{asof: YYYY-MM}` | `<time class="asof" datetime="YYYY-MM">as of Mon YYYY</time>` |
| `(chapter:id#slug)` | `href="id.html#slug"` |
| `Formula: …` | `<p class="formula">` in unbreakable parts (§4.1) |
| `:::name{…}` | The §4.3 contract for `name` (written by the scaffold) |
| Interactive Prompt / Predict / Notice | `.interactive__prompt` / `.interactive__predict` / `details.interactive__notice` |
| Interactive Inputs / Model / Outputs / Accessibility / Test cases | `model.inputs` / `compute` / `outputs`, `messages` / `describe` / `tools/tests/chapters/<id>/<interactive-id>.test.js` |
| Interactive "No-JS fallback" | `.interactive__fallback`, with `data-inputs` and `data-output` on computed numbers |
| `:::glossary-additions` | Nothing on the page; `build-data.js` reads it from the spec |
| `## Sources` | The `.sources` block with `src-n` ids |

---

## 11. Work packages for the framework build

### 11.1 Phases

| Phase | Who | Output |
|---|---|---|
| 0. Contracts | The architect | This document; the empty folder tree; a one-line placeholder file (a comment naming its owner) for every framework file the template loads, so pages load with no missing files from the first day |
| 1. Build | Seven builders in parallel (§11.2) | Framework files, galleries, scenarios, tests, renderers, rules and generators, each against the contracts in this document |
| 2. Integration | The architect with engineering reviewers and the work-package owners | Every gallery and the golden page green under `verify.js --smoke`, including every package's scenarios and the print and forced-colours runs; the golden page current; §0.3 repeated in Firefox, Safari (macOS, iOS 15 and current iOS) and Samsung Internet; an accessibility pass (keyboard, screen readers, zoom, forced colours); a performance spot check; contract mismatches fixed by changing code to match this document (or by amending it on purpose); the `v1.0.0` tag and the freeze |
| 3. Pilot | One chapter engineer | One real chapter built with the §10 recipe; a short retrospective; fixes as v1.0.x |
| 4. Pages | Chapter engineers in parallel, one chapter each; engineers for the home page and the reference pages | Pages built with the recipe; the integrator updates the registry and runs `build-data.js` after merges, and `check-site.js --strict` and every scenario before each release |

After the freeze, a change request must keep every scenario passing, and one that changes behaviour updates
or adds the scenario that pins it. That is the regression net for framework files used by forty pages.

### 11.2 The seven packages

Each builder edits only the paths listed for their package. The lists are disjoint, and every framework path
in §1.1 belongs to exactly one package. Besides its own items, every package is done only when its gallery
passes `verify.js --smoke` (the built-in probes and the `--print` run), its scenarios pass, and the golden
blocks it owns match its contract (§8.5). Relative sizes: WP2 and WP7 are the largest and the most
foundational — give them the strongest builders.

**WP1 — Design system**
- **Owns:** `site/assets/css/tokens.css`, `icons.css`, `base.css`, `layout.css`, `utilities.css`,
  `print.css`; `site/assets/img/**`; `site/404.html`; `site/dev/foundations.html`, `site/dev/foundations/**`;
  `tools/tests/design/**` (including its scenarios).
- **Provides:** §3 complete — every token, including the callout tokens of all eleven types and the
  diagram-role and series tokens of §7.2, with the forced-colours block of §3.4; icons, including `toc`,
  `signpost`, `bulb`, `pencil`, `unsure` and `journey`; base controls, with the external-link mark declared
  twice; the page grid, content widths, `.l-wide`, `.l-full`, `.duo`; utilities, with the screen-only
  `[data-fallback]` rule; the reduced-motion block of §3.8. Also the print interface of §9.4, the layer
  declaration of §2.4 and the 404 page of §2.3.
- **Consumes:** `tools/lib/css.js`, the checker, `serve.js`, `new-page.js dev` and `sync-frozen.js` (WP7,
  all at M1); the template's class names (WP2, §2.1), for the print rules and the gallery.
- **Done when:** `tokens.test.js` passes — every pair in §3.2, §3.3 and §7.2; dark-block parity; every token
  in both themes; the forced-colours rule last, at least as specific as the dark blocks, and naming every
  `--svg-*`, `--series-*` and `--co-*-bg` token; the foundations gallery shows type, colours, all eleven
  callout palettes, spacing, controls and icons in both themes from 320 to 1600 px with no overflow and passes
  the checker; the forced-colours scenario reads system colours for every role in both schemes and all
  three `data-theme` states; `404.html` finds the home page from any depth on a `*.github.io/<repo>/` URL,
  on a user site and under `serve.js`; `smoke.js --print` passes on the foundations gallery and on a
  print-interface fixture (fallback shown, enhanced hidden, `data-print` kept, print-only checklist).

**WP2 — Core runtime, page template, navigation, search and data**
- **Owns:** `site/assets/js/core/**`; `site/assets/js/shell/**`; `site/assets/js/search/**`;
  `site/assets/css/shell.css`; `site/assets/data/chapters.js` (the seed, handed to the integrator at the
  freeze) and `site/assets/data/search-index.js` (generated); `site/dev/template.html`;
  `site/dev/shell.html`, `site/dev/shell/**`; `tools/gen/contents.js`, `tools/gen/search-index.js`;
  `tools/tests/core/**`, `tools/tests/shell/**`, `tools/tests/search/**` (including their scenarios).
- **Provides:** §2 (the template and every frozen region exactly as in §2.1, including the intro note and the
  header's "On this page"; `boot.js`); §5.1–§5.5 (the lifecycle with its failure clean-up; `FPV.dom` with
  `ui`, `reveal`, `fallback`, `track`, `cloneContent` and `target`; `FPV.store` with validators, `update`,
  `watch` and `create`; `prefs`; events; `load`; `log`; `fmt` with `compare`; `progress` with explicit
  dates; the UI primitives with `layer()`; the debug overlay); every shell component in §4.4
  (`theme-toggle`, `settings`, `search`, `nav-menu`, `site-nav`, `reading-progress`, `toc-button`,
  `chapter-head`, `toc`, `pager`, `bottom-bar`, `xrefs`, `contents`, `progress-summary`, `intro`), with the
  styles of the chapter head and page head (§4.2); the Reading settings of §3.11; §6.1, §6.2, §6.5 and the
  contents region of §6.6. Runs `sync-frozen.js` whenever the template changes during the build.
- **Consumes:** tokens (WP1); `html.js`, `write.js` and the generator interface (WP7).
- **Done when:** every `FPV.fmt` example in §5.4 is a passing test; store tests cover blocked storage,
  corrupt and wrong-shaped data, validators, and two stores over one fake storage with no update lost;
  progress tests cover migration, explicit dates and an export/import round trip; search tests cover
  normalisation, stemming, spelling folds, synonyms, ranking and byte-identical index builds; scenarios cover
  focus return from every dialog, Escape, the popover (a trigger inside it, the fallback Tab order, the
  bottom sheet never covering its trigger), a toast and an announcement while a dialog is open, the bottom
  bar and the header's "On this page" at 360, 768 and 1,024 px mid-chapter (the position visible and the
  section list one tap away), "Mark this chapter as complete" and its status line, and dismissing the intro
  note; the shell works without JavaScript and with `FPV.ok` forced to `false`; a throwing demo component
  leaves the rest of `shell.html` working and its fallback visible; the template passes the checker;
  everything works on `file://` and under `serve.js`.

**WP3 — Reading components, inline rendering and reference data**
- **Owns:** `site/assets/css/content.css`; `site/assets/js/components/terms.js`, `cites.js`, `asof.js`,
  `details.js`, `table.js`, `filter-list.js`; `site/assets/data/glossary.js` (generated);
  `site/dev/gallery-reading.html`, `site/dev/gallery-reading/**`; `tools/gen/glossary.js`,
  `tools/gen/bibliography.js`, `tools/gen/links.js`; `tools/check/components/reading.js`;
  `tools/scaffold/inline.js`, `tools/scaffold/reading.js`; `tools/tests/reading/**` (including its
  scenarios).
- **Provides:** §4.1 complete — the inline renderers and the inline-contexts table, citation runs and
  formula lines, with the styles and delegated behaviour of terms, citations and as-of stamps; the contracts
  for hook, objectives, callout (eleven types), myth, analogy, worked example, deeper, nerd, link card,
  table, steps, timeline, takeaways, for-you, next and Sources; `filter-list`; the chapter order of §4.6;
  §6.3 and §6.4 (glossary data, popovers, the glossary, bibliography and recommended-links regions); their
  renderers and checker rules.
- **Consumes:** the core, `FPV.dom` and `FPV.ui.popover` (WP2); `html.js`, the renderer context, the rule
  interface and `write.js` (WP7); tokens (WP1).
- **Done when:** every contract appears in the gallery in every state (without JavaScript, ready, error) at
  360 and 1280 px in both themes; every inline context has renderer fixtures (rendered, reduced to text,
  placeholder) and `reading/inline-context` fixtures; scenarios cover popovers by keyboard, touch and mouse
  (WCAG 1.4.13), "See also" inside a popover, a copied term in quiz feedback that still opens, a citation
  run, the disclosure "Close" button, a fragment inside a closed box, and a wide table's tab stop appearing
  and going as the width changes; the table helpers are tested; the generators are deterministic on a
  fixture site; every renderer and rule has good and bad fixtures; the golden page's reading blocks match.

**WP4 — Learning components**
- **Owns:** `site/assets/css/learning.css`; `site/assets/js/components/quiz.js`, `flashcards.js`,
  `wizard.js`, `checklist.js`, `slides.js`; `site/dev/gallery-learning.html`, `site/dev/gallery-learning/**`;
  `tools/check/components/learning.js`; `tools/scaffold/learning.js`; `tools/tests/learning/**` (including
  its scenarios).
- **Provides:** the checklist, wizard, quiz, flashcards and slides contracts, including the two-stage quiz
  feedback that shows every explanation, review links, spaced flashcards with their end state, the wizard's
  URL fragment, full-screen slides, "Clear all" with "Undo", and "Print this checklist"; the pure helpers
  `wizard.validateGraph`, `quiz.score`, `flashcards.nextCard` and `flashcards.rate`; their renderers and
  checker rules.
- **Consumes:** the core, `FPV.dom`, `FPV.store`, `FPV.progress`, `FPV.ui.dialog` and `FPV.ui.layer` (WP2);
  the print-only interface of `print.css` (WP1); the WP7 interfaces; tokens (WP1).
- **Done when:** each component works by keyboard, touch and screen reader, degrades to its no-JS form,
  prints its authored form and saves state through `FPV.store` (with validators and `update`) and
  `FPV.progress`; scenarios cover a wrong quiz answer showing only the chosen explanation, a right one
  showing every explanation marked "Your answer" and "Correct answer", and focus after each step; the
  wizard's Back and its fragment; rating flashcards, spacing with a fixed date, and the end state; slides in
  full screen with Escape and focus return; a checklist ticked in two tabs, "Clear all" and "Undo", and
  "Print this checklist" printing only that checklist; at most one primary button per block; the helpers are
  tested with explicit dates; renderers and rules have fixtures; the golden page's learning blocks match.

**WP5 — Interactive-widget toolkit**
- **Owns:** `site/assets/css/widgets.css`; `site/assets/js/widgets/**` (including `values.js`);
  `site/dev/gallery-widgets.html`, `site/dev/gallery-widgets/**` (two reference widgets with their models and
  views); `tools/gen/calculators.js`; `tools/check/components/widgets.js`; `tools/scaffold/widgets.js`;
  `tools/tests/widgets/**` (including `models.test.js`, the reference widgets' tests and the scenarios).
- **Provides:** §5.6 complete — the `interactive` component with its prompt, prediction and notice;
  `normalize` and `formatOutput` in `values.js`; `controls`; `stage` with the sticky phone view and
  `color()` resolved through a probe; `svg` with one factory signature and checked arrow roles; `tween`,
  `scale`, `chart` and dragging; the interactive contract, including the fallback annotations that
  `models.test.js` checks; the model/view/test skeleton writer; the calculators region of §6.6.
- **Consumes:** the core, `FPV.dom`, `FPV.prefs` and events (WP2); `FPV.ui.kit` (WP6, optional in
  widgets); the WP7 interfaces; tokens (WP1).
- **Done when:** the two reference widgets — an SVG calculator with a chart (`fit: 'fluid'`) and preset
  chips, and an animated canvas such as a spinning propeller (`fit: 'scale'`) — show every §5.6 behaviour: a
  sharp canvas at 2× and after a pixel-ratio change, correct resizing, pausing off-screen and in hidden tabs,
  no autoplay under reduced motion, keyboard-operable controls with spoken values, a single live summary, a
  drag handle with its control equivalent, "Show as a table", the prompt and "What to notice", and the stage
  and primary readout in view at 360 × 640 while each control is used; scenarios pin these; canvas colours
  resolve in forced colours; `models.test.js` passes on them, annotated fallback tables included; `values.js`,
  `scale` and the deterministic sweep are tested; the skeleton writer handles the golden spec; the golden
  page's interactive block matches.

**WP6 — Illustration kit and figures**
- **Owns:** `site/assets/css/diagrams.css`; `site/assets/js/kit/**`; `site/assets/data/kit.js`
  (generated); `site/dev/gallery-kit.html`, `site/dev/gallery-kit/**`; `tools/kit.js`; `tools/kit/**`;
  `tools/gen/kit.js`; `tools/check/components/figures.js`; `tools/scaffold/figures.js`; `tools/tests/kit/**`
  (including its scenarios).
- **Provides:** §7 complete (diagram classes, marker and pattern colours for every arrow role, sizes and
  label minimums, compact variants, the kit parts, the command line, `FPV.ui.kit`), the figure contract
  including the automatic "Enlarge figure" (`figures` component), its renderer and checker rules, and the
  kit part list that `component/known` reads.
- **Consumes:** tokens (WP1); the exact defs block in the template (WP2, §2.1); the WP7 interfaces.
- **Done when:** every initial part exists and passes the part rules; the gallery shows every part in both
  themes and in forced colours, and its forced-colours scenario reads system colours for every role in
  every theme; `snippet` and `figure` output passes the checker; `FPV.ui.kit` builds parts identical to
  pasted snippets; zoom works by keyboard and touch and appears on phones and with larger text; example
  figures render correctly at 360 and 1280 px with labels at or above the minimum; a fixture without
  container-query support shows the compact variant only; the golden page's figure block matches.

**WP7 — Tooling and tests**
- **Owns:** `tools/check-site.js`, `tools/test.js`, `tools/verify.js`, `tools/new-page.js`,
  `tools/build-data.js`, `tools/sync-frozen.js`, `tools/serve.js`, `tools/smoke.js`; `tools/lib/**`;
  `tools/check/rules/**`; `tools/tests/tools/**` (including the fixtures, the golden spec and its finished
  figure); `site/dev/components.html`, `site/dev/golden.html`, `site/dev/golden/**` (the golden interactive's
  finished model and view).
- **Provides:** §8 complete: the HTML, CSS and spec parsers; the block renderer and the chapter head; the
  checker driver with every generic rule (including `js/baseline`, `css/baseline`, `page/chapter-head`, the
  exact `text/spec-syntax`, the literal-key `js/store-keys`, and asset rules that read `FPV.load`) and the
  loader for component rules; the scaffold driver with the loader for component renderers, golden mode and
  `--rehash`; the generator driver; `regions.js`, `report.js`, `write.js`, `testing.js` (verbatim from §5.7),
  `test.js` (verbatim from §8.3), `canon.js` (Appendix B); `globals.test.js`; the golden page, its assets and
  its test; the `smoke.js` extensions (options, built-in probes, scenario runner), `serve.js` and
  `verify.js`; the gallery index.
- **Consumes:** `core/fmt.js` (WP2) and `widgets/values.js` (WP5) through the harness; WP3's inline
  renderers; the component rules, renderers and generators through their interfaces; WP6's part list (the
  folder listing).
- **Done when:** every generic rule has a good and a bad fixture; `globals.test.js` fails on fixtures that
  read `FPV.dom` at load, declare a top-level `const` or `var`, or break the reverse-order load; the golden
  test passes; the whole site checks in under 3 s; `new-page.js` produces chapter, reference, developer and
  golden pages; `build-data.js` and `sync-frozen.js` are idempotent, give byte-identical output whatever
  order the file system lists files in, and never overwrite a file changed during their run; the scenario
  runner executes every step and expectation type against a fixture page; `smoke.js` keeps its existing
  options working; `serve.js` serves only `site/`, answers misses with `404.html` and rejects wrong-case
  paths.

**Outside the framework** (not in any package): `site/index.html` and `site/index/**`, `site/chapters/**`,
`site/reference/**` and `tools/tests/chapters/**` (built in phase 4); `site/.nojekyll`,
`.github/workflows/pages.yml`, `tools/research-digest.js` and `README.md` (existing; unchanged by the build).

### 11.3 Milestones and dependencies

**Milestone M1** (about the first fifth of phase 1) front-loads what others code against:

- **WP2:** `boot.js` (verbatim from §2.6), `fmt.js`, the lifecycle and utilities in `fpv.js` (including
  `FPV.dom`'s `ui`, `reveal`, `fallback` and `track`, and `FPV.store`), the popover, dialog and `layer()` in
  `ui.js`, and `template.html` with every frozen region.
- **WP7:** `testing.js` and `test.js` (verbatim), `html.js`, `css.js`, `check.js` with the rule loader,
  `spec.js`, `render.js` and `new-page.js` with the renderer loader and the `dev` command, `build-data.js`
  with the generator loader, `write.js`, `sync-frozen.js`, `serve.js` and `canon.js`.
- **WP1:** `tokens.css`, `icons.css`, `base.css` and `utilities.css`, so every gallery looks right and the
  fallback rule exists.
- **WP5:** `values.js` (`normalize` and `formatOutput`) with its tests, because every model test loads it.
- **WP3:** `tools/scaffold/inline.js` with its fixtures, because `render.js` calls it for every piece of
  text.

Until M1 lands, the other builders work on CSS, gallery markup and pure helpers, which need neither.

```
WP1 tokens, icons, base, utilities ──────► everyone's CSS and galleries
WP2 boot, fpv, fmt, ui, template ────────► WP3, WP4, WP5, WP6 (namespace, dom, store, popover, dialog, layer, frozen shell)
WP7 testing, test, html, css, spec,      ► everyone (tests, rules, renderers, generators, galleries, scenarios)
    render, check, build-data, write,
    sync-frozen, serve, new-page dev
WP5 values.js ───────────────────────────► WP7's harness and every model test
WP3 inline.js ───────────────────────────► WP7's render.js and every renderer (ctx.inline)
WP4 wizard.validateGraph ────────────────► WP4's own checker rule
WP6 FPV.ui.kit, data/kit.js, part list ──► WP5 reference widgets (optional), WP7 component/known
All galleries, scenarios and golden page ► Phase 2 integration ─► v1.0.0 freeze ─► pilot ─► pages
```

### 11.4 Interfaces between packages

| Interface | Provider | Consumers | Defined in |
|---|---|---|---|
| Tokens, icons, base controls, layout classes; the print interface | WP1 | Everyone's CSS; every component (print attributes) | §3, §9.4 |
| `FPV` core: lifecycle, `dom` (`ui`, `reveal`, `fallback`, `cloneContent`, `target`), `store` (`update`, `watch`, validators), `prefs`, events, `load`, `log`, `fmt`, `progress` | WP2 | WP3–WP6, chapters | §5.1–§5.4, §6.2 |
| `FPV.ui.popover`, `dialog`, `sheet`, `layer`, `announce`, `toast` | WP2 | WP3, WP4, WP5, WP6 | §5.5 |
| The template and its frozen regions (including the SVG defs and the intro note) | WP2 | WP7 (`sync-frozen`, `new-page`), WP1 (print rules), everyone's galleries | §2.1 |
| The registry format | WP2, then the integrator | WP2 shell, WP3 and WP5 generators, WP7 checker | §6.1 |
| Glossary data format and the sources parser | WP3 | WP2 (search builder), WP7 (checker) | §6.3 |
| Inline renderers and the inline-contexts table | WP3 | WP7 (`render.js`), WP4–WP6 renderers through `ctx.inline` | §4.1 |
| `values.js` (`normalize`, `formatOutput`) | WP5 | WP7 (harness), chapter tests | §5.6, §5.7 |
| Interactive toolkit | WP5 | Chapters | §5.6 |
| `FPV.ui.kit`, `data/kit.js` and the part list | WP6 | WP5, chapters; WP7 (`component/known`) | §7.7 |
| `tools/lib/testing.js`, `tools/test.js` | WP7 | Everyone's tests, chapters | §5.7, §8.3 |
| `html.js`, `css.js`, rule interface, `checkSource` | WP7 | WP1 tests; WP3, WP4, WP5, WP6 rules | §8.8 |
| `spec.js`, renderer interface and context | WP7 | WP3, WP4, WP5, WP6 renderers | §8.5, §8.8 |
| Generator interface and `write.js` | WP7 | WP2, WP3, WP5, WP6 generators | §8.4 |
| Scenario format and runner | WP7 | Every package's scenarios, chapters | §8.7 |
| Component markup | This document | Everyone | §4 |
| Canonical lists and copy | This document, mirrored by `canon.js` (WP7) | Everyone | Appendices A and B |

**Integration rule:** when code and this document disagree, the code changes, unless the architect amends
the document on purpose and records it in the change log (§13).

---

## 12. Decision record

**The base: the robust-minimal proposal.** It was the stronger foundation on the criteria that are hardest
to fix later: robustness on `file://` (a table of behaviours verified on local files, the load-time purity
rule, per-component error isolation, a well-formed-HTML parser), consistency under parallel authoring
(frozen, generated and owned regions, byte-compared and restored by a sync tool; one markup pattern per
directive with a complete class index), maintainability (a chapter is one page plus one folder; models
declare the spec's inputs so a single generic test sweeps every widget), and a same-realm test harness that
makes deep-equality assertions reliable. Its structure — laws, regions, template, lifecycle, utilities,
harness and checker — is the skeleton of this document.

**Grafted from the rich-explorable proposal**, which had the better learner experience and the better
authoring pipeline:

| Graft | Why |
|---|---|
| The spec-to-page scaffold, the golden test and `--diff` | Facts are never retyped; 25–40 chapters start identical; spec revisions are easy to apply. (The robust proposal deferred this as a stretch goal.) |
| The mustard test in `boot.js` | Old in-app browsers get the complete readable page instead of half-working widgets |
| Teal for "you can touch this", marigold for "your journey", a serif reading face, Reading settings with progress export and import | A clearer affordance language, warm colours kept for caution, comfortable long reading, control for the reader, and a backup for per-browser storage |
| Semantic diagram roles (force, air, power, signal…), chart series and the interaction-design standard | A thrust arrow means the same thing in every chapter, whoever drew it |
| Toolkit richness: presets, messages, animation with `tick`, the chart helper and scales, SVG helpers, tweening, drag handles with control equivalents, "More controls", "Show as a table", the OSD layout and `.duo`; the fluid stage mode | Explorable-explanation quality without bespoke code; labels stay legible on phones |
| The phone bottom bar, reading progress, chapter number and mini-trail, "Continue where you left off", the slides presentation mode, flashcards with "I knew it" and "Not yet" | Thumb-first navigation and real retrieval practice for a learner who returns often |
| Search with one shared tokenizer, stemming, spelling folds and an inverted index | Better results, and the builder and the browser can never disagree |
| The glossary built straight from the teachers' specs | No copying step to forget; one source of truth |
| Citation markup that says "Source 3" without JavaScript; terms and citations become buttons when enhanced | Correct semantics with and without scripts |
| A visible "may be out of date" note on stale as-of stamps | Honesty that survives years on a static host |
| One owner per directive contract (renderer, checker rule, CSS and JavaScript), with plug-in interfaces | Balances the build across packages and stops renderer, styles and checks drifting apart |

**Kept from the robust proposal where the rich one differed:** chapter assets in a sibling folder rather
than five shared asset folders; shared arrowheads and patterns in the frozen defs rather than per-figure
definitions; all non-home pages one folder deep rather than reference pages at the root; inputs declared in
the model rather than in the view; frozen regions compared byte for byte; a bibliography merged per source
with "Cited in" links; fixed ids for the standard sections.

**Changed from both:** stylesheets are linked individually in the frozen head (no `@import` waterfall) with
the layer order declared once in `tokens.css`, and print is unlayered; JavaScript-only controls are authored
with `hidden` and revealed only after a successful initialisation; kit sources are SVG files compiled to
shape data (editable in any SVG editor, no `innerHTML` anywhere); the test runner is `tools/test.js`, the
name the hosting standard and CI require (the robust proposal's `run-tests.js` would have broken the
deployment workflow); markers and patterns are referenced only by attributes; the measure is in `rem` so
every block shares one left edge.

**Rejected:** a chapter-level "Facts checked" date (it could overclaim; the inline as-of stamps carry the
truth); a tricolour stripe on India callouts (a map pin instead; no national-symbol decoration); a separate
search results page (the dialog suffices); lazy loading of the glossary (eager is simpler and within
budget); a 3D card flip as the main flashcard interaction (a reveal is clearer and accessible); and, as both
proposals concluded, web components, a Markdown build step, external SVG sprites and JSON data files.

**Answers to the proposals' open questions:** "80%" without a space; planned chapters are shown as "Coming
soon"; progress export and import are in Reading settings; the drafting tool is the scaffold, core from day
one; the core glossary lives in `teaching/glossary.md` (to be confirmed, §13); `viewport-fit=cover` is
adopted; the `smoke.js` extensions belong to WP7; the canonical UI copy is Appendix A, approved once by the
teacher lead.

**Round 1 reviews (version 1.1).** The engineering review (10 major, 25 minor issues) and the teaching
review (6 major, 13 minor) both asked for revision, not redesign. Every issue is resolved below. "Fixed"
means adopted as proposed; where this revision chose a different means or declined part of a proposal, the
reason is given. Where the document says a behaviour "ran" or was "verified", it was run again for this
revision: the forced-colours mapping, the sticky phone view, `boot.js` and the lifecycle with its failure
clean-up, the §5.3 component in two tabs, the store against the two-tab race, the test harness with
`values.js`, the three `globals.test.js` checks, the 404 rule and the new callout contrasts — each with a
control run of the v1.0 design where there was a bug to reproduce.

*Engineering review*

| Issue | Resolution |
|---|---|
| M1 Forced colours lost to the dark blocks | Fixed (§3.4): a selector list as specific as the dark blocks, last in the file, naming every token; test and scenario. For callout label halos, the `--co-*-bg` tokens are mapped to `Canvas` instead of adding a second, `not (forced-colors: active)` rule in the components layer: the callouts already take their `--svg-paper` from those tokens, so one mechanism covers every case |
| M2 Load-time read of `FPV.dom`; the harness crashes | Fixed (§2.5, §5.3, §5.7, §5.9): the rule is explicit; §5.3 is rewritten and was run loaded before `fpv.js`; `normalize` moved to the pure `values.js`, delivered at M1 and loaded by `loadModel`; `globals.test.js` loads each script alone and the list in reverse |
| M3 `FPV.store` memory shadowed storage; tabs overwrote each other | Fixed (§5.4, §6.2, §6.8): storage first, memory only as a fallback; `update`, `watch`, validators and `create`; the two-store test. Per-chapter and per-quiz keys were considered and not adopted: with `update` the single key loses nothing (verified against a control that lost an update), and one key keeps export, import and migration simple |
| M4 No inline contexts; split ownership | Fixed (§4.0 rule 5, §4.1, §8.5): the contexts table and `reading/inline-context`; delegated listeners; `cloneContent` drops ids; WP3 owns all inline rendering through `inline.js`. One refinement: a citation or stamp in a text-only context becomes a placeholder that must be placed, not plain text with a warning, because a silently dropped citation is a lost source |
| M5 Holes in the UI primitives | Fixed (§5.5): (a) a trigger inside the popover replaces its content; (b) `FPV.ui.layer()` hosts toasts and announcements; (c) the fallback popover is absolutely positioned in `FPV.ui.layer()` — not always `<body>`, so it also works inside full-screen slides — with explicit Tab order; (d) the trigger is scrolled above the bottom sheet |
| M6 The browser floor was not enforced | Fixed (§0.4, §3.7, §8.2): `js/baseline` and `css/baseline` with denylists in `canon.js`; `@container` rules use `min-width` only, so the default is always the narrow layout. Not adopted: container queries in the mustard test — CSS applies whatever the test decides, so it would protect nothing and would only take search, progress and quizzes from iOS 15 readers |
| M7 The golden page had unowned assets and no regeneration | Fixed (§8.5, §11.2): `site/dev/golden/**` belongs to WP7 (WP5 reviews the widget), golden fixtures stay out of `tools/tests/chapters/`, `new-page.js golden [--check]` may be run by any package, and every package's definition of done includes its golden blocks |
| M8 Print had one owner and no interface | Fixed (§4.0, §9.4): `data-fallback`, `data-enhanced` and `data-print`; the print-only checklist attributes; enhanced layouts are screen-only; the `--print` probe |
| M9 Nothing converted "LaTeX-like" formulas | Option (b), refined (§4.1): plain-text `Formula:` lines with a tiny typesetting step (parts that break only after operators; `^` and `_` for super- and subscripts); LaTeX is a spec placeholder and `text/spec-syntax` catches leftovers; MathML is not used in v1. A converter would be a sub-project to own and test for formulas a beginner guide rarely needs, and block MathML does not wrap on a phone. The teacher lead is asked to amend the spec format (§13) |
| M10 No automated DOM regression tests | Fixed (§8.7, §11): scenarios run by `smoke.js` over CDP, built-in probes for every page, scenarios in every definition of done and the integration gate. Scenario files live in `tools/tests/<area>/scenarios/` rather than `site/dev/`, so the published folder carries no test data |
| m1 404 base and `serve.js` | Fixed (§2.3, §8.7), with a rule that also handles mistyped nested paths on project sites and `serve.js`'s `/site/` |
| m2 One `data-state` for several components | Fixed (§5.2, §3.12): `data-failed`; CSS never keys on `data-state`; a lazy component is alone on its element |
| m3 Initialisation order | Fixed (§4.0 rule 10, §5.2) as proposed |
| m4 Layout shift after first paint | Fixed (§9.3): `boot.js` hints reserve space before first paint; the inline "On this page" disclosure is gone; zoom is overlaid; scroll anchoring or compensation for late mounts; `details.js` re-scrolls; a CLS probe |
| m5 Selectors built from ids | Fixed (§1.5, §5.4, §8.2) |
| m6 Reduced motion did not reach `<html>` | Fixed (§3.8) |
| m7 External-link mark and print URLs | Fixed (§3.10, §9.4) |
| m8 Table scroll regions | Fixed (§4.3): `role="group"`, a `ResizeObserver`, and keyboard attributes written by the scaffold for tables with more than three columns |
| m9 Adjacent citations overlapped | Fixed (§4.1, §8.7) |
| m10 Three SVG factory signatures | Fixed (§5.4, §5.6): one `(tag, attrs, children)` signature, children that cannot be a single node, parent-first drawing helpers (`FPV.ui.kit` included) |
| m11 Missing arrowheads | Fixed (§2.1, §7.5): `warn` and `ink-2` added; `arrow()` refuses unknown roles |
| m12 The large-figure contract | Fixed (§4.3, §1.5) |
| m13 Top-level `let`, `const`, `class` | Fixed (§5.7): the second run in one context; verified |
| m14 Rules that would misfire | Fixed (§8.2) as proposed |
| m15 Sorting not reproducible | Fixed (§5.4, §8.4): `FPV.fmt.compare`, sorted listings, `\n` |
| m16 WP1's dependencies; a thin M1 | Fixed (§11.2, §11.3); M1 also gains `values.js` (WP5) and `inline.js` (WP3) |
| m17 Duplicate section checks | Fixed (§8.2): `page/sections` became `page/chapter-head`; the sections are WP3's |
| m18 `component/known` and kit classes | Fixed (§7.7, §8.2) |
| m19 Fallback numbers never checked | Fixed (§4.3, §5.7) as proposed |
| m20 Unstated model and progress assumptions | Fixed (§5.4, §5.6, §5.7, §6.8) as proposed |
| m21 Widget scope | Fixed (§1.4, §5.6): no full-screen interactives in v1 (a `.duo` gives wide screens room); reference pages link, never embed |
| m22 Registry status and the spec hash | Fixed (§6.1, §8.1) |
| m23 Concurrent writers | Fixed (§8.4, §8.6, §10): the lock and the last-moment hash in `write.js`; engineers use `--check`; the checker reads glossary sources, so they are not blocked |
| m24 `file://` on phones | Fixed (§9.5): desktop only; phones over `serve.js --host 0.0.0.0` or the published site, and `serve.js` serves only `site/` |
| m25 Small robustness items | Fixed (§2.1, §3.9, §5.6) |

*Teaching review*

| Issue | Resolution |
|---|---|
| T-1 Quizzes hid most explanations | Fixed (§4.3) as proposed, with the copy in Appendix A |
| T-2 Link cards without "Look for" or a duration | Fixed (§4.3): errors, and placeholders from the scaffold; the spec-format change is requested (§13) |
| T-3 No required prompt; "what to notice" hidden | Fixed (§4.3, §5.6): a required prompt, a "What to notice" disclosure (from `Notice:` or the fallback's first paragraph) that stays with JavaScript, both in the golden spec and the reference widgets; the hub and search use the prompt |
| T-4 Stage out of view on phones | Fixed (§4.3, §5.6): a binding rule, the sticky view (verified at 360 × 640), `scroll-margin-top` for keyboard focus, a smoke probe for every widget |
| T-5 Lost position below 80em | Fixed (§2.7, §4.4): the progress line fixed to the viewport, the position in the bottom bar, "On this page" in the header from 48em to 80em, WP2 scenarios at 360, 768 and 1,024 px |
| T-6 No worked-example block | Fixed (§4.3): `:::example`, accepted by the scaffold now and proposed to the teacher lead; formula lines break only after operators; MathML is not used |
| T-7 The link card's "go" moment | Adopted (§4.3, §4.2, §6.6): the one link is an action row at the end with the host; `lang` and `checked`; video minutes in the chapter head; a Recommended links page. The title became plain text instead of the whole card becoming the hit area, because the notes may contain term and citation buttons, which must not sit inside a link's hit area |
| T-8 "Explained in" and mid-chapter entry | Adopted (§6.3): `explained`, "Explained in this chapter", one mark per `h2` section; the convention is requested of the teacher lead |
| T-9 The retrieval loop | Adopted (§4.3, §6.8): review links; per-card state with intervals of 1, 3, 7 and 21 days, decided before the freeze; an end state. The cross-chapter Review page is a later change request; the storage shape already serves it |
| T-10 One chapter rhythm | Adopted with one change (§4.6): flashcards sit inside "Check your understanding" and slides inside "Key takeaways", so their `h3` headings fall in the right outline sections rather than under "What this means for you"; `reading/order` warns; confirmation requested |
| T-11 Teaching moves without a home | Adopted (§3.3, §4.3): the myth's "why" row, `:::analogy`, the `unsure` and `journey` callouts with computed palettes. `Predict:` is a static line in v1; choices that record a guess are a later change request, because they would add state and UI to every widget for an optional line |
| T-12 Long disclosures | Adopted (§4.3): reading time over 150 words; "Close" at the end of bodies taller than the viewport — measured, rather than by word count, because what matters is having to scroll back |
| T-13 Checklists and wizards in the field | Adopted (§4.3): inline Undo, the field hint, the wizard's fragment. Remembering the last result per wizard is not adopted: the bookmarkable fragment covers revisiting without another storage key |
| T-14 The hook pushed down on phones | Adopted (§4.2, §4.3): a compact meta row; "Continue" only when useful; the mini-trail moved to the end; the hook upright; a smoke check. The "On this page" disclosure was removed rather than moved below the objectives, because the bottom bar, the header button and the rail now cover every width |
| T-15 Calm pages | Adopted (§4.0 rule 9, §4.3, §2.7) |
| T-16 Two misread labels | Adopted (Appendix A) |
| T-17 Small diagram labels | Adopted (§7.3, §7.4, §4.3, §9.5): an 18-unit minimum for `diagram--m` and compact variants, minimums for stages, `lbl-sm` removed, automatic zoom on phones and with larger text, a QA item |
| T-18 No orientation | Adopted (§2.1, §4.4): the note in the frozen region, shown from first paint, dismissed for good |
| T-19 Prerequisites and the learner's questions | Adopted (§4.2, §6.1): ticks on read prerequisites; `answers` shown as a closed "Answers your questions" disclosure, so the head stays compact on a phone, in the clean wording of `PROJECT.md` §3 |

**Also in this revision.** No typo is ever preserved on the site — not a teacher's in a spec and not the
learner's in their original messages, which the guide quotes only in the clean wording of `PROJECT.md` §3
(Law 7, §8.5, §10); `text/learner-questions` now also checks the questions quoted in chapter heads.

---

## 13. Open items and requests to other owners

1. **Teacher lead:** confirm `teaching/glossary.md` as the core glossary, in the glossary-additions line
   format of §6.3.
2. **Teacher lead:** approve the learner-facing wording of Appendix A once, including the copy added in
   version 1.1; it is binding until amended.
3. **Teacher lead — two rule changes to `lesson-spec-format.md`,** which this architecture already enforces
   (the scaffold writes a placeholder when they are missing): link cards must have `Look for:` and, for
   videos, courses and articles, a `duration` in minutes; interactives must have a `Prompt:` line.
4. **Teacher lead — backwards-compatible additions,** which the scaffold accepts now:
   - in interactives, `Prompt:`, `Notice:`, `Predict:` and `Presets:` lines;
   - in figures, `Caption:` and `size=l`, and the palette-role vocabulary of §7.2 in descriptions;
   - in link cards, `lang` and `checked="YYYY-MM"`;
   - in quizzes, a `Review: chapter:id#slug` line per question;
   - in glossary lines, `{aka="…" see="…" explained="chapter-id#slug"}`;
   - in the front matter, `answers: [n, …]` (numbers from `PROJECT.md` §3);
   - new blocks: `:::example` (§4.3), `:::analogy` with `Think of it like:` and `Where it breaks:`, a
     `Why it seems true:` row in `:::myth`, and the callout types `unsure` and `journey`;
   - formulas as `Formula:` lines in plain text, with ×, ÷, ≈, −, `^` and `_`, replacing "simple LaTeX-like
     notation", which the scaffold now reports as a spec problem (§4.1);
   - one level of directive nesting (for example a callout inside a Go-deeper box).
5. **Teacher lead — conventions:** mark a term's first use in each `h2` section (§6.3), and the chapter
   order of §4.6.
6. **Curriculum:** part titles, part blurbs and one-line chapter summaries for the registry.
7. **Teaching style guide:** confirm the unit-spacing exceptions (`S`, `P`, `%`, `°`) and "80%" style, or
   change the one constant in `fmt.js`.
8. **Integration:** repeat §0.3 in Firefox, Safari (macOS, iOS 15 and current iOS) and Samsung Internet,
   and record the results here.
9. **Owner of `hosting-and-devices.md`:** note that `viewport-fit=cover` extends the required viewport
   content (zoom stays enabled); that `tools/serve.js` replaces `python3 -m http.server` for sub-path checks
   (it serves only `site/` and answers misses like GitHub Pages); and that phones are tested over the local
   network or on the published site, since they cannot open a local multi-file site.
10. **README owner:** after v1.0, add `node tools/verify.js` to "Developer checks".
11. **Later change requests, decided against for v1:** a cross-chapter "Review" page that serves due
    flashcards from completed chapters (the storage shape is ready, §6.8); recording the learner's guess for
    `Predict:` lines; remembering the last result of each wizard; a full-screen mode for interactives.

**Change log**

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-11-15 | First binding version, built on the robust-minimal proposal with the grafts listed in §12 |
| 1.1 | 2026-11-15 | Round-1 engineering and teaching reviews addressed (§12): forced colours, the load-time rule and `values.js`, the store's `update` and validators, inline contexts, UI-primitive fixes, the browser floor, the golden page, the print interface, formula lines, browser scenarios; quiz explanations, required link-card and interactive guidance, the phone stage view, position below 80em, worked examples, and the smaller teaching items |

---

## Appendix A — Canonical UI copy

Learner-facing words used by the framework, in Indian English (colour, metre, licence). Components use
exactly these strings; the scaffold reads them from `tools/lib/canon.js`.

| Where | Copy |
|---|---|
| Skip link, header | Skip to main content · Chapters · On this page · Search · Glossary · Dark theme · Settings |
| How this guide works | How this guide works · A word with a dotted underline opens a short definition. A number in brackets, like [3], opens its source. · Teal marks things you can try: buttons, sliders and calculators. Marigold marks your progress. · When you finish a chapter, press “Mark this chapter as complete”. · Your progress is saved only in this browser. Reading on another device? Move your progress in Settings → Your progress. · Got it |
| Navigation | All chapters · Coming soon · completed (visually hidden) |
| Chapter head | {n} min read · {m} min of recommended videos · Read first: · (read) (visually hidden) · Answers your questions · Chapter {n} of {N} · Continue where you left off · Recap in {n} slides |
| Standard sections | What you’ll learn · Key takeaways · What this means for you · Check your understanding · Sources · All sources used in this guide · Up next |
| End of chapter, pager | Mark this chapter as complete · Completed {D Mon YYYY} · Previous · Next · Back to all chapters |
| On-page navigation, bottom bar | On this page · On this page: section {n} of {N} (the visible part is "{n} of {N}") · Chapters · Search · Next |
| Callout labels | Tip · Note · Warning · Safety · Legal · Money · In India · Time-sensitive · From the community · If you’re unsure · On your journey |
| Myth, analogy | Myth · Reality · Why it seems true · Think of it like · Where it breaks |
| Worked example | Worked example · Given · Answer · Your turn · Show the answer |
| Disclosures | Go deeper · Nerd box · {n} min · Close · this box (visually hidden, after "Close") |
| Link cards | Go watch this · Go read this · Take this course · Go try this · on {host} · In {language} · Our verdict: Excellent · Our verdict: Good · Why · Look for · Caveat |
| Figures | Enlarge figure · Close · Describe this figure in words |
| Interactives | Interactive · Predict · What to notice · Try these · More controls · Reset · Play animation · Pause animation · Show as a table · Hide the table · Note · Good · Careful · Danger · Inputs |
| Tables | Filter rows · Showing {n} of {N} rows · No rows match · Sort by {column} |
| Checklists | {n} of {N} done · Clear all · Undo · Print this checklist · No signal where you fly? Print this checklist or save it as a PDF before you go. |
| Wizard | Back · Start over · Your answers so far · This tool is educational, not legal advice. Rules change: check the current official rules before you fly. |
| Quiz | Check answer · Correct · Not quite · The answer · Your answer · Correct answer · Try again · Show the answer · Review this: {section} · You got {n} of {N} right first time · Retry quiz · Choose all that apply |
| Flashcards | Flashcards · Show answer · Hide answer · I knew it · Not yet · Previous card · Next card · Card {n} of {N} · Shuffle · Start again · You knew {k} of {n} · Review the {m} ‘Not yet’ cards · Nothing to review today. Cards you knew come back after 1, 3, 7 and 21 days. · Review all cards |
| Slides | Full screen · Exit full screen · Previous slide · Next slide · Slide {n} of {N} |
| Popovers | Open in the glossary · Explained in: · Explained in this chapter: · Also called: · See also: · Source {n} · Sources {list} · Go to the list · Definition not found. |
| As-of stamps | as of {Mon YYYY} · may be out of date |
| External links | (opens in a new tab) |
| Search | Search the guide · Type at least 2 characters · {n} results for “{q}” · No results for “{q}”. Try a simpler word, or browse the glossary. · Loading the search index… · Search could not load. Use the contents or the glossary instead. · Chapters · Glossary · Calculators · Recommended links · Your questions |
| Settings | Settings · Theme: Match my device / Light / Dark · Text size: Standard / Large / Larger · Body font: Serif / Sans-serif · Motion: Match my device / Reduce motion / Allow motion · Your progress: Export / Import / Reset · Copy · Download file · Reset all progress? This cannot be undone. · Cancel · Done |
| Progress | {n} of {N} chapters complete · Start the journey · Continue: {chapter} · Not started · In progress · Complete · Progress exported · This chapter is coming soon |
| Developer pages | Developer page — not part of the guide. |
| Print footer | Printed from Zero to FPV — check the as-of dates; rules and prices change. |

## Appendix B — Canonical lists (mirrored by `tools/lib/canon.js`)

| List | Values |
|---|---|
| Page kinds (`data-page`) | `home`, `chapter`, `reference`, `dev` |
| Registry statuses | `planned`, `draft`, `published` |
| Reference pages | `glossary`, `sources`, `calculators`, `links`, `questions`, `roadmap`, `about` |
| Layer order | `tokens`, `base`, `layout`, `shell`, `components`, `diagrams`, `chapter`, `utilities` (print unlayered) |
| Framework stylesheets and scripts | Exactly as in the frozen head of §2.1, in that order |
| Block components (`data-component` in owned content) | `interactive`, `table`, `checklist`, `wizard`, `quiz`, `flashcards`, `slides`, `filter-list`, `chapter-head`, `contents`, `progress-summary` |
| Lazy components (alone on their element) | `interactive` |
| Frozen-region components | `nav-menu`, `search`, `theme-toggle`, `settings`, `toc-button`, `reading-progress`, `site-nav`, `intro`, `terms`, `cites`, `asof`, `details`, `figures`, `xrefs`, `pager`, `toc`, `bottom-bar` |
| Callout types → labels | `tip` Tip, `note` Note, `warning` Warning, `safety` Safety, `legal` Legal, `money` Money, `india` In India, `asof` Time-sensitive, `community` From the community, `unsure` If you’re unsure, `journey` On your journey |
| Link kinds → action | `video` Go watch this; `article`, `docs` Go read this; `course` Take this course; `interactive`, `tool` Go try this |
| Link kinds that require a duration | `video`, `course`, `article` (a warning for `docs`, `tool`, `interactive`) |
| Link verdicts | `excellent`, `good` |
| Standard section ids | `objectives`, `takeaways`, `for-you`, `check-your-understanding`, `sources` |
| Chapter order (§4.6) | chapter head, hook, objectives, content sections, check-your-understanding (quiz, then flashcards), takeaways (then slides), for-you, "Mark this chapter as complete", next, sources |
| Inline contexts | Defined in §4.1 and implemented in `tools/scaffold/inline.js` (WP3), which exports them; not duplicated here |
| Interactive layouts; message levels | `side`, `stack` (plus `data-osd`); `info`, `ok`, `warn`, `danger` |
| Control types | `range`, `number`, `select`, `radio`, `toggle` |
| Table sort types | `text`, `number`, `inr`, `none` |
| Figure sizes and label minimums | `diagram--s` (240, labels ≥ 14 units), `diagram--m` (400, ≥ 18), `diagram--l` (640, ≥ 16, with `diagram--compact` ≤ 400, ≥ 18); stages: `scale` ≥ 16 units, `fluid` ≥ 14 px |
| Diagram roles | `ink`, `ink-2`, `paper`, `fill`, `fill-2`, `accent`, `force`, `air`, `power`, `signal`, `good`, `bad`, `warn`, `journey`, `ground`, `terrain`, `sky`, `water`, `grid`, `series-1` … `series-6` |
| Arrow roles | `ink`, `ink-2`, `accent`, `force`, `air`, `power`, `signal`, `good`, `bad`, `warn`, `journey` |
| Shared defs | `fpv-arrow-{ink, ink-2, accent, force, air, power, signal, good, bad, warn, journey}`, `fpv-dim-start`, `fpv-dim-end`, `fpv-hatch-ink`, `fpv-hatch-bad`, `fpv-hatch-warn`, `fpv-dots-ink` |
| Storage key prefixes | `prefs`, `progress`, `checklist:`, `flashcards:`, `nav`, `debug` (all under `fpv:v1:`) |
| Flashcard review intervals | 1, 3, 7 and 21 days (boxes 1–4); box 0 returns in the same session |
| Reading time | 200 words a minute, rounded up; shown on disclosures over 150 words |
| Print attributes | `data-fallback`, `data-enhanced`, `data-print`; on `<html>` `data-print-only`, with `data-print-keep` |
| JavaScript denylist (`js/baseline`) | Syntax: class static blocks, the RegExp `v` flag, duplicate named capture groups, `using` and `await using`, decorators. APIs: `Array.prototype.toSorted`, `toReversed`, `toSpliced`, `with`; `Array.fromAsync`; `Object.groupBy`, `Map.groupBy`; `Promise.withResolvers`; `Set.prototype.union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`; iterator helpers (`Iterator.from` and `.map`/`.filter`/`.take`/`.drop`/`.flatMap`/`.reduce`/`.toArray` on iterators); `String.prototype.isWellFormed`, `toWellFormed`; `AbortSignal.timeout`, `AbortSignal.any`; `URL.canParse`; `requestIdleCallback`; `scheduler.postTask`; `Intl.Segmenter`; `Intl.NumberFormat` `roundingMode`, `roundingIncrement`, `trailingZeroDisplay` and `formatRange`; `Element.prototype.checkVisibility`; the Popover API outside a feature test |
| CSS denylist (`css/baseline`) | Nesting; `:has()`; `color-mix()`; `light-dark()`; range media and container syntax (`<`, `>`, `<=`, `>=` in a query); `subgrid`; `@property`; `@scope`; `@starting-style`; the `translate`, `rotate` and `scale` properties; `sin()`, `cos()`, `tan()` and the other trigonometric functions; `@container` with `max-width`. Only after a fallback declaration: `svh`, `lvh`, `dvh` and their width forms, container units (`cqi`, `cqw` …) |
| Harmless enhancements (allowed, each with its fallback) | The Popover API (feature-tested); alternative text in `content` (after a plain `content`); `text-wrap: balance`; `overflow-anchor`; `forced-colors` media queries; `overflow: clip`; `scrollbar-gutter`; `overscroll-behavior` |
| Breakpoints (em) | `sm` 30, `md` 48, `lg` 64, `xl` 80, `max` 100 |
| Touch target | 44 CSS px minimum |
| Budgets | §9.3 |
| Generated regions | `contents` (`index.html`), `glossary` (`reference/glossary.html`), `bibliography` (`reference/sources.html`), `calculators` (`reference/calculators.html`), `links` (`reference/links.html`); the golden page's `<main>` is generated by `new-page.js golden` |
| Frozen regions | `head`, `top`, `bottom` (version `v1`) |
| Tight units (no space) | `S`, `P`, `%`, `°` |
| Scenario steps; expectations (§8.7) | `focus`, `click`, `tap`, `key`, `type`, `scroll`, `set`, `wait`, `print`; `{ selector, attr, value }`, `{ selector, text }`, `{ selector, visible }`, `{ focus }`, `{ count, equals }`, `{ inViewport }`, `{ eval, equals }` |
