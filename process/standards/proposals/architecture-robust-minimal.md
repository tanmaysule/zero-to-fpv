# Site architecture proposal: robust and minimal

| | |
|---|---|
| **Status** | Proposal for decision by the lead architect. If adopted, it becomes `process/standards/site-architecture.md` (binding). |
| **Date** | 15 November 2026 |
| **Angle** | Content-first and bullet-proof: as little JavaScript and as few moving parts as possible, native HTML and CSS first, the simplest possible authoring for chapter engineers, and tooling that makes inconsistent pages hard to ship. |
| **Inputs** | `PROJECT.md`, `process/roles/engineer.md`, `process/roles/teacher.md`, `process/standards/lesson-spec-format.md` |

## Contents

0. The proposal on one page
1. Directory layout and file ownership
2. The page template
3. Design system
4. Component contracts
5. JavaScript architecture
6. Data: registry, progress, glossary, citations, search
7. Illustration system
8. Tooling
9. Accessibility, responsive layout, performance, print
10. How to build a chapter from a lesson spec
11. Work packages for the framework build
12. Trade-offs, alternatives and open decisions

---

## 0. The proposal on one page

### 0.1 Ten decisions

1. **HTML is the product; JavaScript is a guest.** A chapter is a static, hand-authored HTML page. Its full text, figures, tables, quiz answers, sources and every interactive's fallback render with JavaScript switched off. Scripts only enhance, and components attach only to elements that carry `data-component`.
2. **Native first.** `<details>` for "Go deeper", nerd boxes and quiz answers; `<dialog>` for search; the Popover API for glossary and citation previews and for the phone navigation drawer; native form controls (styled with `accent-color`) for every interactive input; CSS scroll snap for slide decks.
3. **Nothing to install, nothing to build in order to view.** Classic `defer` scripts, one global (`window.FPV`), data in `.js` files. Node scripts check, test and generate data files; generated files are committed, so the site never needs a build before it can be opened.
4. **One way to do each thing.** Every lesson-spec directive maps to exactly one markup pattern (§4), shown live in the component gallery. `tools/check-site.js` rejects anything else: unknown classes, missing attributes, broken references, banned APIs.
5. **Every page has three kinds of region.** *Frozen* regions (head assets, header, navigation shell, footer) are identical in every page and restored by a tool. *Generated* regions (home contents, glossary list, bibliography, calculator index) are written by `build-data.js`. *Owned* regions (the inside of `<main>` plus the page's own assets) belong to one engineer. A chapter engineer touches exactly `site/chapters/<id>.html` and `site/chapters/<id>/`.
6. **Interactives are declarative and testable.** Everything a spec states in words or numbers (inputs, ranges, defaults, formulas, messages, screen-reader wording, test cases) lives in a pure model file that Node tests directly. The view only draws. The framework builds the labelled controls, outputs, live region, DPR-correct stage, off-screen pausing and reduced-motion handling.
7. **Failures stay local.** A component that throws leaves its static fallback visible and cannot break the page. Chapter CSS lives in its own cascade layer and must be scoped by an id, so it cannot restyle anything else.
8. **A calm "field guide" look.** Warm paper and ink by day, a dusk palette by night, system fonts only, signal orange used sparingly. Every colour pair is verified by a test: at least 4.5:1 for text and 3:1 for graphics, in both themes.
9. **Diagrams are inline SVG themed by CSS roles.** A kit of reusable drone and component drawings is copied into figures (an external SVG sprite does not load on `file://`; verified below) and is also available to widgets as data.
10. **Seven work packages with disjoint files** build the framework in parallel against the contracts in this document. Chapter engineers then work in parallel with a scaffold → transcribe → model → test → check recipe (§10).

### 0.2 Platform facts verified on `file://`

Tested on 15 November 2026 in Chrome 157 on macOS by opening local test pages directly from disk, with no server:

| Behaviour | Result | Consequence for this design |
|---|---|---|
| `fetch()` of a local `.json` file | Blocked by CORS (the page's origin is `null`) | Data lives in `.js` files |
| `import()` of a local module (and therefore `type="module"`) | Blocked | Classic scripts only |
| Inserting `<script src="local.js">` at run time | Works | The search index loads lazily this way |
| External sprite: `<use href="sprite.svg#icon">` | Blocked: "'file:' URLs are treated as unique security origins" | Illustrations are inline SVG; kit parts are copied in |
| `marker-end="url(#id)"` and `fill="url(#id)"` pointing into a hidden `<svg>` elsewhere in the same page | Works | Shared arrowheads and hatch patterns sit in one frozen defs block |
| An `@layer` statement followed by `@import url(…) layer(…)` | Works | Pages link one stylesheet; layer order is fixed in one place |
| A closed `[popover]` element shown by author CSS (`display: block`) | Works | One nav element: static sidebar on desktop, popover drawer on phones |
| Alternative text for generated content: `content: " ↗" / " (opens in a new tab)"` | Supported | External links are marked by CSS alone |
| `localStorage` | Works; in Chrome all local files share one storage area | Keys are namespaced `fpv:v1:…`; storage is never required |
| Popover API | Supported | Used only as an enhancement with a working fallback |

Firefox and Safari were not available in this session; the integration phase repeats this table in both (§11). Browsers differ in how they scope storage for local files, so progress saving is best-effort on `file://` and dependable on a static host.

**Browser policy.** Anything content depends on uses features that are Baseline *widely available* as of November 2026: `details`/`summary`, `dialog`, cascade layers, container queries, `:where()`, `aspect-ratio`, `accent-color`, ResizeObserver, IntersectionObserver, `Intl.NumberFormat`, MathML Core. Newer features — the Popover API (Baseline since April 2024), alternative text for generated content, `text-wrap: balance` — appear only where the page still works without them. No polyfills.

### 0.3 Laws (the rules everything else follows)

1. If it is content, it is in the HTML.
2. If JavaScript fails, the reader loses convenience, never information.
3. There is one documented pattern per job, and the checker enforces it.
4. Shared files have one owner and are frozen after v1; pages own only themselves.
5. Load time only defines things. All work happens after `DOMContentLoaded`, inside error boundaries.
6. Every number the learner sees in a widget comes from a pure function with a test.
7. Mistakes should fail loudly at check time, not quietly in front of the learner.

---

## 1. Directory layout and file ownership

### 1.1 Layout

```
site/
├── index.html                         home page (with generated region "contents")
├── chapters/
│   ├── how-a-quad-flies.html          one page per chapter
│   └── how-a-quad-flies/              assets used only by that chapter
│       ├── thrust-mixer.model.js      pure model: spec inputs, maths, messages, wording
│       ├── thrust-mixer.test.js       node:test unit tests (never loaded by a page)
│       ├── thrust-mixer.js            view: FPV.defineInteractive(…), drawing only
│       ├── how-a-quad-flies.css       optional; @layer chapter; every selector id-scoped
│       ├── glossary.txt               the spec's :::glossary-additions, copied
│       └── img/                       optional raster images (rare; prefer SVG)
├── reference/
│   ├── glossary.html                  generated region "glossary"
│   ├── glossary/terms.txt             the core glossary (source of truth)
│   ├── sources.html                   generated region "bibliography"
│   ├── calculators.html               generated region "calculators"
│   ├── questions.html                 "Your questions answered"
│   ├── roadmap.html  roadmap/         personal roadmap and its assets
│   └── about.html                     how to use the guide, method, disclaimers, privacy
├── assets/
│   ├── css/       fpv.css (the only stylesheet a page links) · tokens · base · layout · utilities
│   │              print · diagrams · content · learning · interactive · navigation   (.css)
│   ├── js/
│   │   ├── core/        boot.js · fmt.js · fpv.js · progress.js
│   │   ├── ui/          popover.js · controls.js · stage.js · interactive.js
│   │   ├── components/  theme-toggle · site-nav · toc · pager · terms · cites · search ·
│   │   │                filter-list · progress-summary · table · checklist · slides ·
│   │   │                quiz · flashcards · wizard   (.js)
│   │   └── data/        chapters.js (hand-edited) · glossary.js · search-index.js · kit.js (generated)
│   ├── kit/             quad-top.svg, lipo-pack.svg, … (illustration kit sources)
│   └── img/             icon.svg and site-wide images
└── dev/                 template.html · components.html (gallery index) · gallery-*.html · kit.html · dev.js
tools/
├── check-site.js · run-tests.js · build-data.js · new-page.js · sync-frozen.js
├── lib/    testing.js · html.js · css.js · regions.js · schema.js · rules/ · spec.js · report.js ·
│           glossary.js · bibliography.js · search-index.js · kit.js
└── tests/  *.test.js · fixtures/
```

**The sibling-folder rule.** Every page `X.html` may have a sibling folder `X/` that holds the assets only it uses. Pages never reference another page's folder, with one exception: reference pages (for example the calculators hub) may load a chapter's model, view and CSS files to embed its widget.

**The depth rule.** Only `index.html` sits at the root. Every other page sits exactly one folder deep, so every chapter and reference page uses the same relative paths (`../assets/…`, `../chapters/…`, `../reference/…`) and the template can be copied without edits. `<html data-root="../">` tells scripts how to build URLs.

### 1.2 Owned, frozen and generated regions

| Kind | What | Who edits | How it stays correct |
|---|---|---|---|
| **Owned** | `<title>`, the meta description, the `<html>` page attributes, the page's own CSS and script tags, and everything inside `<main>` | The page's engineer | Component contracts (§4) and the checker |
| **Frozen** | Head assets, skip link, SVG defs, header, navigation shell, the `<main>` start and end tags, pager and TOC containers, footer | Nobody by hand; `tools/sync-frozen.js` copies them from `site/dev/template.html` | The checker compares each frozen region byte for byte with the template |
| **Generated** | Home contents, glossary list, bibliography, calculator index, kit gallery; the data files `glossary.js`, `search-index.js` and `kit.js` | Nobody by hand; `tools/build-data.js` writes them | `build-data.js --check` (run by the checker) fails if any of them is stale |

Regions are delimited by comments:

```html
<!-- fpv:frozen:head v1 --> … <!-- /fpv:frozen:head -->
<!-- fpv:generated:contents --> … <!-- /fpv:generated:contents -->
```

### 1.3 Ownership table

| Path | Owner during the framework build | Owner after the v1 freeze |
|---|---|---|
| `site/chapters/<id>.html` and `site/chapters/<id>/**` | — | That chapter's engineer, exclusively |
| `site/reference/<page>.html` and `site/reference/<page>/**` | WP6 builds the glossary, sources and calculators shells | The page's engineer; generated regions only via `build-data.js` |
| `site/index.html` | WP2 builds the shell | The home-page engineer; the contents region only via `build-data.js` |
| `site/assets/css/*`, `site/assets/js/core/*`, `site/assets/js/ui/*`, `site/assets/js/components/*` | The work package named in §11 | The architect (change requests only) |
| `site/assets/js/data/chapters.js` | WP6 (seed data) | The integration lead |
| `site/assets/js/data/glossary.js`, `search-index.js`, `kit.js` | Generated | Generated |
| `site/assets/kit/*.svg` and `site/dev/**` | WP2 and the gallery owners | The architect |
| `tools/**` | The work package named in §11 | The architect |
| Frozen regions in every page | WP2 (via `site/dev/template.html`) | The architect, via `sync-frozen.js` |

### 1.4 Changing shared files after the freeze

The framework is tagged `v1.0.0` at the end of the integration phase (§11). After that, shared files change only through **change requests**: an engineer describes the need, the proposed markup or API, and an example in their task report. The architect batches requests, updates the code and the gallery, bumps `FPV.version` (semantic versioning) and the frozen-region version (`v1` → `v2`) when the template changes, runs `sync-frozen.js`, `build-data.js`, the tests and the checker, and announces the change. Chapter engineers never patch around a missing feature with page CSS or ad-hoc scripts; the checker blocks most such patches anyway.

---

## 2. The page template

### 2.1 Chapter page skeleton (exact)

The canonical file is `site/dev/template.html`; `node tools/new-page.js` copies it. Comments mark what is frozen and what the page owns.

```html
<!doctype html>
<html lang="en-IN" data-root="../" data-page="chapter" data-chapter="how-a-quad-flies">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>How a Quadcopter Flies · Zero to FPV</title>
  <meta name="description" content="How four fixed propellers let a drone climb, pitch, roll and yaw.">
  <!-- fpv:frozen:head v1 -->
  <meta name="color-scheme" content="light dark">
  <link rel="icon" href="../assets/img/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/css/fpv.css">
  <script src="../assets/js/core/boot.js"></script>
  <script defer src="../assets/js/core/fmt.js"></script>
  <script defer src="../assets/js/core/fpv.js"></script>
  <script defer src="../assets/js/core/progress.js"></script>
  <script defer src="../assets/js/ui/popover.js"></script>
  <script defer src="../assets/js/ui/controls.js"></script>
  <script defer src="../assets/js/ui/stage.js"></script>
  <script defer src="../assets/js/ui/interactive.js"></script>
  <script defer src="../assets/js/components/theme-toggle.js"></script>
  <script defer src="../assets/js/components/site-nav.js"></script>
  <script defer src="../assets/js/components/toc.js"></script>
  <script defer src="../assets/js/components/pager.js"></script>
  <script defer src="../assets/js/components/terms.js"></script>
  <script defer src="../assets/js/components/cites.js"></script>
  <script defer src="../assets/js/components/search.js"></script>
  <script defer src="../assets/js/components/filter-list.js"></script>
  <script defer src="../assets/js/components/progress-summary.js"></script>
  <script defer src="../assets/js/components/table.js"></script>
  <script defer src="../assets/js/components/checklist.js"></script>
  <script defer src="../assets/js/components/slides.js"></script>
  <script defer src="../assets/js/components/quiz.js"></script>
  <script defer src="../assets/js/components/flashcards.js"></script>
  <script defer src="../assets/js/components/wizard.js"></script>
  <script defer src="../assets/js/data/chapters.js"></script>
  <script defer src="../assets/js/data/glossary.js"></script>
  <!-- /fpv:frozen:head -->
  <!-- Page-owned assets: this page's folder only; models before views. -->
  <link rel="stylesheet" href="how-a-quad-flies/how-a-quad-flies.css">
  <script defer src="how-a-quad-flies/thrust-mixer.model.js"></script>
  <script defer src="how-a-quad-flies/thrust-mixer.js"></script>
</head>
<body>
  <!-- fpv:frozen:top v1 -->
  <a class="skip-link" href="#main">Skip to main content</a>
  <svg class="svg-defs" aria-hidden="true" focusable="false">
    <defs>
      <marker id="fpv-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10"
              markerUnits="userSpaceOnUse" orient="auto"><path class="d-head" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10"
              markerUnits="userSpaceOnUse" orient="auto"><path class="d-head d-head--accent" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-arrow-accent-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10"
              markerUnits="userSpaceOnUse" orient="auto"><path class="d-head d-head--accent-2" d="M0 0 L10 5 L0 10 Z"/></marker>
      <marker id="fpv-dim-start" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="8" markerHeight="8"
              markerUnits="userSpaceOnUse" orient="auto"><path class="d-head d-head--muted" d="M10 0 L0 5 L10 10 Z"/></marker>
      <marker id="fpv-dim-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8"
              markerUnits="userSpaceOnUse" orient="auto"><path class="d-head d-head--muted" d="M0 0 L10 5 L0 10 Z"/></marker>
      <pattern id="fpv-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect class="d-pattern" width="2.5" height="8"/></pattern>
      <pattern id="fpv-dots" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle class="d-pattern" cx="4" cy="4" r="1.5"/></pattern>
    </defs>
  </svg>
  <header class="site-header">
    <a class="brand" href="../index.html">
      <svg class="brand__mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><!-- quad mark --></svg>
      <span class="brand__name">Zero to FPV</span> <span class="brand__edition">India edition</span>
    </a>
    <nav class="site-header__links" aria-label="Site">
      <a href="../index.html#contents">Contents</a>
      <a href="../reference/glossary.html">Glossary</a>
    </nav>
    <div class="site-header__tools js-only">
      <button class="icon-btn site-header__menu" type="button" popovertarget="site-nav">
        <svg aria-hidden="true" focusable="false"><!-- icon --></svg><span class="icon-btn__label">Chapters</span></button>
      <button class="icon-btn" type="button" data-component="search" aria-keyshortcuts="Control+K Meta+K">
        <svg aria-hidden="true" focusable="false"><!-- icon --></svg><span class="icon-btn__label">Search</span></button>
      <button class="icon-btn" type="button" data-component="theme-toggle" aria-pressed="false">
        <svg aria-hidden="true" focusable="false"><!-- icon --></svg><span class="icon-btn__label">Dark theme</span></button>
    </div>
  </header>
  <div class="page">
    <nav class="site-nav" id="site-nav" aria-label="Chapters" popover data-component="site-nav">
      <a class="site-nav__fallback" href="../index.html#contents">All chapters</a>
    </nav>
    <div class="page__main">
      <main id="main" tabindex="-1" data-component="terms cites">
  <!-- /fpv:frozen:top -->

        <!-- OWNED: the chapter's content (§4, §10) -->

  <!-- fpv:frozen:bottom v1 -->
      </main>
      <div class="pager" data-component="pager"></div>
    </div>
    <div class="page__toc" data-component="toc"></div>
  </div>
  <footer class="site-footer">
    <p>Zero to FPV — India edition: an independent, beginner-first field guide. No ads, no affiliate links.</p>
    <p>Facts carry “as of” dates because rules and prices change. This guide is educational, not legal advice.</p>
    <nav aria-label="Footer">
      <a href="../reference/about.html">How to use this guide</a>
      <a href="../reference/questions.html">Your questions answered</a>
      <a href="../reference/sources.html">All sources</a>
    </nav>
    <p class="site-footer__privacy">Your reading progress is stored only in this browser.</p>
  </footer>
  <!-- /fpv:frozen:bottom -->
</body>
</html>
```

Notes:
- **`<html>` attributes** (owned, validated): `lang="en-IN"`; `data-root` (`""` on the home page, `"../"` elsewhere); `data-page` is one of `home`, `chapter`, `reference`, `dev`; on chapter pages `data-chapter` equals the file name.
- **`<title>`** is the `<h1>` text followed by " · Zero to FPV" (the home page uses "Zero to FPV — India edition"). The description is 50–160 characters.
- **Containers that only JavaScript fills** (`.pager`, `.page__toc`) are `<div>` elements; the component creates the `<nav>` inside, so readers without JavaScript never meet an empty landmark.
- **Header tools** are `js-only` (hidden until `boot.js` adds `class="js"`), so they never appear as dead buttons. "Contents" and "Glossary" are plain links that always work.
- **The search shortcut** is Ctrl+K or ⌘K, not a single key: WCAG 2.1.4 does not allow single-character shortcuts that cannot be turned off.
- **The defs SVG** is hidden with zero size and `overflow: hidden`, never with `display: none`, which can stop markers and patterns from rendering.
- **`<main tabindex="-1">`** lets the skip link move focus reliably in every browser; the focus outline is suppressed only for this programmatic focus.

### 2.2 Other page kinds

All pages use the same frozen regions. On `index.html` the sync tool writes them with `data-root=""` paths (`assets/…`, `chapters/…`). Components adapt to `data-page`: the pager renders only on chapter pages, and the TOC renders when a page has at least three `<h2>` headings. Reference pages start `<main>` with a page head:

```html
<header class="page-head">
  <h1>Glossary</h1>
  <p class="page-head__lead">Every term used in the guide, in plain English.</p>
</header>
```

The "Your questions answered" page lists the learner's questions in the clean wording of `PROJECT.md` §3 (never the wording of the original messages), each linking to the sections that answer it.

### 2.3 CSS include order

A page links exactly one framework stylesheet, `assets/css/fpv.css`, then optionally its own. `fpv.css` fixes the cascade-layer order once, so neither file order nor selector specificity can reorder the cascade:

```css
/* assets/css/fpv.css — owner: WP2. The only framework stylesheet a page links. */
@layer tokens, base, layout, components, diagrams, chapter, utilities, print;

@import url("tokens.css") layer(tokens);
@import url("base.css") layer(base);              /* reset, typography, links, forms, focus */
@import url("layout.css") layer(layout);          /* page grid, header, nav, TOC, pager, footer */
@import url("content.css") layer(components);     /* WP3 */
@import url("learning.css") layer(components);    /* WP4 */
@import url("interactive.css") layer(components); /* WP5 */
@import url("navigation.css") layer(components);  /* WP6: search dialog, popovers, nav lists */
@import url("diagrams.css") layer(diagrams);
@import url("utilities.css") layer(utilities);
@import url("print.css") layer(print);
```

A page's own CSS (`chapters/<id>/<id>.css`) declares `@layer chapter { … }`. That layer sits above the components (a widget may style its own internals) and below the utilities and print layers. Because every chapter selector must start with an id on that page (§3.8), chapter CSS cannot reach anything else.

### 2.4 JavaScript include order, and why it cannot go wrong

1. `core/boot.js` is the only blocking script: under 1 KB, run before first paint. It adds `class="js"` to `<html>`, applies a saved theme (so there is no flash of the wrong theme), and creates the namespace with its two registration functions.
2. Every other script is `defer`: downloaded in parallel and run in document order after parsing, before `DOMContentLoaded`.
3. **Load-time purity rule.** At load, a file only *defines* things (`FPV.register`, `FPV.defineInteractive`, `FPV.models[…] = …`, `FPV.data.… = …`). It never touches the DOM, storage or timers at load time; all work happens in `init`, `draw` and event handlers after `DOMContentLoaded`. The only exceptions are `boot.js` (whose whole job is to run before first paint) and one guarded line in `core/fpv.js` that schedules `FPV.init`. As a result, the order of the deferred framework files affects readability only, never correctness, and every file can be loaded in Node for tests.
4. Page-owned scripts come after the frozen block, in the order `../assets/js/data/kit.js` (only if a widget uses the kit) → `*.model.js` → views.
5. Never use `async`, `type="module"`, inline `<script>` blocks, inline event-handler attributes, or `document.readyState` checks. (Deferred scripts run while `readyState` is already `interactive`, so such a check would initialise components before later scripts have registered.)

```js
/* assets/js/core/boot.js — owner: WP1. Synchronous, in <head>. Keep under 1 KB. */
(function () {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  try {
    const theme = JSON.parse(localStorage.getItem('fpv:v1:theme'));
    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);
  } catch (e) { /* storage blocked or unreadable: follow the device setting */ }

  const FPV = window.FPV = { version: '1.0.0', data: {}, components: {}, interactives: {}, models: {}, ui: {} };
  FPV.register = function (name, def) {
    if (FPV.components[name]) throw new Error('FPV: component "' + name + '" is registered twice');
    FPV.components[name] = def;
  };
  FPV.defineInteractive = function (id, def) {
    if (FPV.interactives[id]) throw new Error('FPV: interactive "' + id + '" is defined twice');
    FPV.interactives[id] = def;
  };
}());
```

### 2.5 Reserved names

- **Ids reserved by the template:** `main`, `site-nav`, and every id that starts with `fpv-`. Page ids must not use the `fpv-` prefix.
- **Standard section ids on chapter pages:** `objectives`, `takeaways`, `for-you` and `sources`, plus `check-yourself` for the end-of-chapter quiz. They make deep links predictable: the roadmap and the questions page can link to any chapter's `#for-you`.
- **Landmarks:** one `banner` (the site header); `navigation` (site links, chapters, footer, and the TOC and pager that JavaScript adds); one `main`; one `contentinfo`. Blocks inside `<main>` never create landmarks (§4.0).

---

## 3. Design system

### 3.1 Visual direction: a field guide you can take outdoors

The site should feel like a well-made field guide — the kind of book a birdwatcher or trekker trusts: calm, precise, generous with diagrams and clear about danger — crossed with the instrument readouts an FPV pilot sees in the goggles.

- **Day theme, "field notebook":** warm paper (`#FAF7F0`) and near-black ink (`#1B2129`), thin rules, plenty of white space. Figures and widgets sit on white "plates" with hairline borders, like the illustrated plates in a guide.
- **Night theme, "dusk":** a deep blue-black (`#0F151C`) with soft off-white text, reminiscent of flying at golden hour with the goggles' on-screen display glowing. The accent warms to a lighter orange; links turn sky blue.
- **One signal colour:** high-visibility orange — the colour of props, safety vests and field tape — used sparingly for kickers ("PART B · HOW DRONES FLY"), the current item in navigation, primary buttons, and the *subject* of a diagram (the thrust arrow, the "you are here" drone). It also nods to India's saffron without becoming decoration.
- **Labels like a field guide:** small, letter-spaced uppercase kickers and callout labels, and tabular monospace figures in readouts, which read like telemetry and stay aligned as values change.
- **A quiet landscape motif:** faint topographic contour lines appear only in the home hero and part openers (decorative CSS, hidden in print and in forced-colours mode). No stock photography, no neon gradients, no hype.

Why this suits the learner: they arrive new, confused and wary of jargon, so the interface stays quiet and predictable. Trust matters more than excitement, so the look borrows from reference books rather than gadget stores. Safety and legal content must be unmistakable, so semantic colours are reserved for it and always come with a text label. Numbers (₹, grams, minutes) drive their decisions, so numbers get tabular, scannable treatment. The outdoor motif keeps the dream of scenic flying in view without distracting from the text, and the layout works equally well on a phone in a hostel and on a laptop at home.

### 3.2 Colour tokens

Colours are custom properties in `tokens.css`; hex values appear nowhere else in the CSS (the checker enforces this). The ratios below were computed with the WCAG 2.x formula for every pair the interface uses, and `tools/tests/tokens.test.js` recomputes them from `tokens.css` so they cannot regress.

**Core tokens.** "Worst case" is the lowest ratio over the three backgrounds `--c-bg`, `--c-surface` and `--c-surface-2`.

| Token | Light | Dark | Role | Worst case, light / dark |
|---|---|---|---|---|
| `--c-bg` | `#FAF7F0` | `#0F151C` | Page background | — |
| `--c-surface` | `#FFFFFF` | `#16202A` | Cards, panels, diagrams | — |
| `--c-surface-2` | `#F2EDE3` | `#1D2833` | Sunken areas: table heads, navigation | — |
| `--c-text` | `#1B2129` | `#E6EBF1` | Body text | 13.89 / 12.48 |
| `--c-text-2` | `#4A5361` | `#A9B4C2` | Captions, metadata | 6.66 / 7.12 |
| `--c-link` | `#0B5FA5` | `#7DBEFF` | Links | 5.63 / 7.61 |
| `--c-accent` | `#B43C0A` | `#FF9E5E` | Kickers, current item, primary buttons | 5.01 / 7.34 (as text) |
| `--c-on-accent` | `#FFFFFF` | `#1A1006` | Text on accent buttons | 5.85 / 9.19 |
| `--c-border` | `#DDD5C7` | `#2A3744` | Decorative rules only | (decorative) |
| `--c-border-strong` | `#857C6D` | `#6F7F92` | Form-control and panel outlines | 3.53 / 3.65 (3:1 needed) |
| `--c-focus` | `#0B5FA5` | `#7DBEFF` | Focus ring | 5.63 / 7.61 |
| `--c-mark` | `#FFE8A3` | `#5C4A12` | Search-match highlight (text on it) | 13.37 / 7.17 |
| `--c-selection` | `#FFD8B8` | `#4A2E14` | Text selection (text on it) | 12.16 / 10.35 |

**Callouts.** Each type has a tint (`--co-<type>-bg`) and an ink (`--co-<type>-ink`) for its label, icon and 4 px left rule. On every tint, body text measures at least 14.05:1 (light) and 12.89:1 (dark), links at least 5.70 and 7.86, and secondary text at least 6.74 and 7.35.

| Type | Label | Light tint / ink | Dark tint / ink | Ink on tint, light / dark |
|---|---|---|---|---|
| `note` | Note | `#EEF3FA` / `#2A4F86` | `#172338` / `#9CC2FF` | 7.35 / 8.68 |
| `tip` | Tip | `#EAF5EE` / `#1F6B3A` | `#14271D` / `#86D4A2` | 5.83 / 8.94 |
| `warning` | Warning | `#FDF3E1` / `#8A4B00` | `#2A2111` / `#F3C26B` | 6.18 / 9.62 |
| `safety` | Safety | `#FCEBEA` / `#A3231B` | `#2C1616` / `#FF9C93` | 6.47 / 8.45 |
| `legal` | Legal | `#F1EDFA` / `#5432A0` | `#221B35` / `#C3AEFF` | 7.79 / 8.48 |
| `money` | Money | `#E7F4F2` / `#0D665C` | `#10282A` / `#7FD6C8` | 6.06 / 9.09 |
| `india` | India | `#FEF0E6` / `#A34100` | `#2C1D12` / `#FFB37A` | 5.68 / 9.28 |
| `asof` | As of | `#F1F1EE` / `#4A5059` | `#1E242B` / `#B8C2CE` | 7.18 / 8.68 |
| `community` | Community | `#F8EDF4` / `#8C2F6C` | `#2A1824` / `#F09CCB` | 6.72 / 8.23 |

**Diagram roles** are listed in §7.2. Each is at least 3:1 against the diagram background in both themes, and the text roles are at least 4.5:1.

**How themes switch.** Light values sit on `:root`. Dark values sit in two identical blocks: one inside `@media (prefers-color-scheme: dark)` for `:root:not([data-theme="light"])`, so the site follows the device even without JavaScript, and one for `:root[data-theme="dark"]`, the reader's explicit choice. A test asserts that the two dark blocks are identical.

```css
/* tokens.css (structure) — owner: WP2 */
:root {
  color-scheme: light;
  --c-bg: #FAF7F0;  --c-surface: #FFFFFF;  --c-surface-2: #F2EDE3;
  --c-text: #1B2129;  --c-text-2: #4A5361;  --c-link: #0B5FA5;  /* …every token in the tables… */
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    --c-bg: #0F151C;  --c-surface: #16202A;  --c-surface-2: #1D2833;  /* … */
  }
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --c-bg: #0F151C;  --c-surface: #16202A;  --c-surface-2: #1D2833;  /* …identical copy… */
}
@media (forced-colors: active) {
  :root { --d-ink: CanvasText; --d-muted: GrayText; --d-bg: Canvas; --d-accent: Highlight;
          --d-accent-2: LinkText; --d-fill: Canvas; /* …every diagram role mapped to a system colour… */ }
}
```

The forced-colours block exists because browsers handle SVG `fill` and `stroke` inconsistently in forced-colours mode; mapping the diagram roles to system colours keeps diagrams visible in Windows high-contrast themes.

### 3.3 Typography

System font stacks only. Nothing is downloaded, text renders instantly, and the ₹ sign renders with the system fonts of every current platform (browsers fall back glyph by glyph).

```css
--font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif;
--font-mono: ui-monospace, "SF Mono", "Cascadia Mono", "Segoe UI Mono", Menlo, Consolas, "Roboto Mono",
             "Noto Sans Mono", monospace;
```

One family (sans) is used for everything, because system serifs vary too much between Android, Windows and Apple devices; hierarchy comes from size, weight and spacing. Monospace appears only in readouts, code and keyboard keys.

| Token | Size at 360 → 1280 px | `clamp()` value | Line height | Use |
|---|---|---|---|---|
| `--fs--1` | 14 → 15 px | `clamp(0.875rem, 0.84rem + 0.15vw, 0.9375rem)` | 1.45 | Captions, metadata, dense tables |
| `--fs-0` | 16 → 17 px | `clamp(1rem, 0.96rem + 0.2vw, 1.0625rem)` | 1.6 | Body text |
| `--fs-1` | 18 → 20 px | `clamp(1.125rem, 1.06rem + 0.3vw, 1.25rem)` | 1.5 | Hook, lead paragraphs, `h4` |
| `--fs-2` | 20 → 24 px | `clamp(1.25rem, 1.12rem + 0.55vw, 1.5rem)` | 1.3 | `h3` |
| `--fs-3` | 24 → 30 px | `clamp(1.5rem, 1.32rem + 0.8vw, 1.875rem)` | 1.25 | `h2` |
| `--fs-4` | 30 → 40 px | `clamp(1.875rem, 1.6rem + 1.25vw, 2.5rem)` | 1.15 | `h1` |
| `--fs-5` | 36 → 52 px | `clamp(2.25rem, 1.85rem + 1.9vw, 3.25rem)` | 1.1 | Home hero only |
| `--fs-label` | 12.5 px | `0.78rem`, uppercase, `letter-spacing: 0.06em`, weight 600 | 1.3 | Kickers, callout labels |

- **Weights:** 400 for body text, 600 for labels, `h3` and `h4`, 700 for `h1` and `h2`. Headings get `text-wrap: balance` as an enhancement.
- **Measure:** prose is capped at `--measure: 68ch` (about 640 px at 17 px). Wide blocks (interactives, tables, wide figures) may use `--wide: 56rem`.
- Numbers in readouts and tables use `font-variant-numeric: tabular-nums` (the `.num` utility).
- Type is set in `rem`, so the reader's browser font size and zoom are always honoured.

### 3.4 Spacing, radii, borders, shadows

| Group | Tokens |
|---|---|
| Spacing (4 px base) | `--sp-1` 0.25rem · `--sp-2` 0.5rem · `--sp-3` 0.75rem · `--sp-4` 1rem · `--sp-5` 1.5rem · `--sp-6` 2rem · `--sp-7` 3rem · `--sp-8` 4rem |
| Rhythm | `--flow: 1em` between prose elements · `--flow-block: var(--sp-6)` around blocks · `h2` gets `margin-block-start: var(--sp-7)` |
| Gutter | `--gutter: clamp(1rem, 0.5rem + 2vw, 2rem)` (16 px on a 360 px phone, 32 px on a desktop) |
| Radii | `--r-1` 4px (inputs, tags) · `--r-2` 8px (callouts, cards, tables) · `--r-3` 14px (interactive panels, dialogs) · `--r-pill` 999px (chips, switches) |
| Borders | `--bw` 1px · callout rule 4px · focus ring `3px solid var(--c-focus)` with `outline-offset: 2px` |
| Shadows | `--shadow-1: 0 1px 2px rgb(27 33 41 / 0.08)` · `--shadow-2: 0 8px 24px rgb(27 33 41 / 0.14)`; in the dark theme `0 1px 2px rgb(0 0 0 / 0.5)` and `0 12px 32px rgb(0 0 0 / 0.55)`. Only floating things (popovers, dialogs, the drawer) get a shadow; cards use borders, which keeps the paper look. |
| Layout sizes | `--header-h: 3.25rem` · `--nav-w: 16rem` · `--toc-w: 13rem` · `--page-max: 100rem` |

### 3.5 Breakpoints and page layout

Breakpoints are in `em`, so they respond to the reader's font size. CSS cannot read custom properties inside media queries, so these are fixed constants, and the checker flags any other value.

| Name | Query | Layout |
|---|---|---|
| base | below 30em (480 px) | One column; 16 px gutters; the header shows icons only; the chapter list is a popover drawer; the on-page TOC is a collapsible "On this page" box at the top of `<main>` |
| `sm` | `(min-width: 30em)` | Roomier blocks; checklists may use two columns |
| `md` | `(min-width: 48em)` | The header shows button labels |
| `lg` | `(min-width: 64em)` | The chapter list becomes a sticky sidebar column (`--nav-w`); the drawer button is hidden |
| `xl` | `(min-width: 80em)` | The on-page TOC becomes a sticky right-hand column (`--toc-w`) |
| max | `(min-width: 100em)` | The page grid stops growing at `--page-max` (1600 px) and is centred |

Components respond to their own width through container queries; for example, an interactive puts its controls beside the stage when its container is at least 40rem wide. The header is sticky only when the viewport is tall enough, `(min-height: 36em)`, so landscape phones keep their screen space, and `scroll-padding-top` then keeps focused elements and anchor targets clear of it.

### 3.6 Motion

| Token | Value | Use |
|---|---|---|
| `--dur-1` | 120ms | Hover, press, focus |
| `--dur-2` | 200ms | Popovers, disclosure markers, switches |
| `--dur-3` | 320ms | Drawer, card flip, slide change |
| `--ease` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | All transitions |

Motion never carries information on its own. Nothing animates for more than five seconds without a visible pause control. Smooth scrolling applies only when the reader has not asked for reduced motion. `base.css` contains the single sanctioned use of `!important`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important; scroll-behavior: auto !important;
  }
}
```

Widget animations follow the same preference through the stage helper (§5.5).

### 3.7 Icons

There are about 16 icons on a 24 × 24 grid with a 2 px round stroke, drawn in the same style as the illustration kit. Header icons are inline SVG in the frozen header. Callout, link-card and status icons are CSS `mask-image` data URIs coloured with `background-color: currentColor`, so they follow the theme and need no extra requests. Icons are always decorative: a text label carries the meaning, so nothing is lost when masks are unavailable or forced colours remove them.

**Never draw India's national outline or borders** in icons or diagrams; maps of India's boundaries are legally sensitive. The "India" callout uses a location pin, and diagrams use pins and place names.

### 3.8 CSS rules

- **Layers** as in §2.3. No `!important` except in the reduced-motion block.
- **Naming:** BEM-style `.block`, `.block__part`, `.block--variant`. State lives in ARIA and data attributes (`[aria-expanded="true"]`, `[aria-current]`, `[data-state="ready"]`), never in `.is-*` classes.
- **Specificity:** framework selectors use at most one class plus one attribute or element; framework CSS contains no id selectors; base element styles sit inside `:where()`, so any class beats them.
- **Units:** `rem` for type and spacing, `em` in media queries, `px` only for borders and hairlines. Logical properties (`margin-inline`, `padding-block`) throughout.
- **Colour** comes only from tokens.
- **Chapter CSS** (`chapters/<id>/<id>.css`, at most 8 KB): everything sits inside `@layer chapter { }`; every selector starts with an id that exists on that page (normally the widget's root id); every class it introduces starts with `ch-`; no colour literals, `!important`, `@import`, `@font-face`, `position: fixed` or new breakpoints. Most chapters need no CSS at all.

```css
/* chapters/how-a-quad-flies/how-a-quad-flies.css */
@layer chapter {
  #thrust-mixer .ch-motor-ring { stroke-dasharray: 4 3; }
  #thrust-mixer .ch-motor-ring[data-spin="ccw"] { stroke: var(--d-accent-2); }
}
```

---

## 4. Component contracts

### 4.0 How directives map to markup

1. **The root class is the directive's name.** The exceptions are `:::link` → `link-card`, `:::figure` → `<figure class="figure">`, and the Sources section → `sources`. Directives with behaviour (`interactive`, `table`, `checklist`, `slides`, `quiz`, `flashcards`, `wizard`) also carry `data-component` with the same name.
2. **Directive attributes** become `data-*` attributes with the same name (`type=safety` → `data-type="safety"`, `persist=true` → `data-persist`, `sortable=true` → `data-sortable`) or their native equivalents (`id` → `id`, `title` → the block's heading, `caption` → `<caption>`, `alt` → the SVG `<title>`).
3. **Spec ids are used verbatim** (kebab-case). Ids of stateful components (quiz, checklist, flashcards, wizard, interactive) must be unique across the whole site, because saved progress is keyed by them.
4. **Block titles are headings** one level below the section that contains them (usually `<h3>`). The standard end sections are `<h2>` with fixed ids (§2.5).
5. **Static markup is the fallback.** A component hides authored markup (with CSS keyed on `data-state="ready"`) and adds enhanced UI next to it; it never deletes authored content. If it fails, the authored markup simply stays visible. Print styles show the authored markup.
6. **No landmark noise:** blocks are `<div>`, `<details>` or `<figure>` — never `<section aria-labelledby>` or `<aside>`, which would add a landmark per block.
7. **Every `<h2>` and `<h3>` has an id** equal to `FPV.fmt.slug(heading text)` (standard sections excepted). Teachers can therefore write cross-links to sections they have never seen built, and the checker verifies them.

**Standard UI wording,** so every page says the same thing: "Check answer", "Try again", "Show the answer", "Reset", "Play animation" / "Pause animation", "Previous" / "Next", "Back", "Start over", "Flip card", "Shuffle", "Clear ticks", "Print this checklist", "Mark this chapter as done".

### 4.1 Inline conventions

| Spec | HTML | Notes |
|---|---|---|
| `[[LiPo]]` | `<a class="term" href="../reference/glossary.html#term-lipo">LiPo</a>` | The slug is `FPV.fmt.slug(term)`, prefixed `term-`. Mark the first use in a chapter only. |
| `[[KV\|motor KV rating]]` | `<a class="term" href="../reference/glossary.html#term-kv">motor KV rating</a>` | The display text may differ from the term. |
| `[^3]` | `<a class="cite" href="#src-3">3</a>` | Several in a row are adjacent links: `<a class="cite" href="#src-3">3</a><a class="cite" href="#src-7">7</a>`. CSS adds brackets and superscript styling. |
| `{asof: 2026-11}` | `<time class="asof" datetime="2026-11">as of Nov 2026</time>` | Right after the sentence and its citations. The text must equal "as of " + `FPV.fmt.month(datetime)`. |
| `[text](chapter:id#slug)` | `<a href="id.html#slug">text</a>` | From reference pages: `../chapters/id.html#slug`. |
| `**bold**`, `*italic*` | `<strong>`, `<em>` | |
| Number and unit | `1500&nbsp;mAh`, `25&nbsp;A`, `₹1,25,000` | A no-break space keeps number and unit together; ₹ amounts use Indian digit grouping. |
| Plain formula | `<p class="formula">energy (Wh) = cells × 3.7 V × capacity (mAh) ÷ 1000</p>` | Words and symbols as the spec writes them. |
| Formula with fractions or powers | MathML Core: `<math display="block"><mi>t</mi><mo>=</mo><mfrac>…</mfrac></math>` | Native in current browsers, offline, and read correctly by screen readers. |

### 4.2 Front matter and the chapter head

| Front matter | Where it goes |
|---|---|
| `id` | File name `chapters/<id>.html`, folder `chapters/<id>/`, `<html data-chapter>`, registry `id` |
| `title` | `<h1>`, `<title>` and registry `title` (all must match) |
| `part` | The chapter-head kicker; registry `part` |
| `order` | The position in the registry array (set by the integration lead) |
| `reading_time_min` | Chapter-head metadata; registry `minutes` |
| `prerequisites` | "Before this:" links in the chapter head; registry `prerequisites` |
| `learning_objectives` | Rendered through the `:::objectives` block |
| `dossiers`, `link_or_build` | Not rendered: each source keeps `data-dossier`, and link-or-build decisions become link cards and built sections |

```html
<header class="chapter-head">
  <p class="chapter-head__part">Part B · How drones fly</p>
  <h1>How a Quadcopter Flies</h1>
  <p class="chapter-head__meta"><span>12-minute read</span>
    <span>Before this: <a href="what-is-fpv.html">What Is FPV?</a></span></p>
</header>
```

The checker compares the title, part, reading time and prerequisites with the registry and, with `--specs`, with the lesson spec's front matter.

### 4.3 Directive contracts

Each contract shows the markup an engineer writes, followed by its **behaviour**, its **no-JS** form, its **accessibility** and the **checker** rules. "CSS only" means no JavaScript is involved at all. The class index in §4.5 lists every class and attribute in one place.

#### `:::hook`

```html
<div class="hook">
  <p>You're at a viewpoint in Spiti. Why does the drone feel sluggish up here?</p>
</div>
```

- **Behaviour:** CSS only — `--fs-1` text with an accent rule on the inline-start side; no box.
- **No JS:** identical. **Accessibility:** plain paragraphs.
- **Checker:** at most one per page, placed before the first `<h2>`.

#### `:::objectives`

```html
<div class="objectives">
  <h2 id="objectives">What you'll learn</h2>
  <ul>
    <li>Explain how four fixed propellers can make a drone pitch, roll, yaw and climb</li>
  </ul>
</div>
```

- **Behaviour:** CSS only — a plate with a target icon for each item.
- **Checker:** exactly one per chapter, before the first content section, with at least one item.

#### `:::callout{type title}`

```html
<div class="callout" data-type="safety" role="note">
  <p class="callout__head"><span class="callout__label">Safety</span> Charge on a fire-safe surface</p>
  <p>Prose from the spec…</p>
</div>
```

- **Types and labels:** `tip` Tip · `note` Note · `warning` Warning · `safety` Safety · `legal` Legal · `money` Money · `india` India · `asof` As of · `community` Community. Without a title, the head holds only the label.
- **Behaviour:** CSS only — a tinted plate, with a 4 px left rule and an icon in the type's ink (§3.2).
- **No JS:** identical. **Accessibility:** `role="note"`; the visible label is real text, so it is read aloud and printed, and meaning never depends on colour.
- **Checker:** `data-type` is one of the nine types; the label text matches the type; `callout__head` is the first child.

#### `:::myth`

```html
<div class="myth">
  <p class="myth__row myth__row--myth"><span class="myth__label">Myth</span> Statement from the spec.</p>
  <p class="myth__row myth__row--reality"><span class="myth__label">Reality</span> Correction from the spec. <a class="cite" href="#src-4">4</a></p>
</div>
```

- **Behaviour:** CSS only — two-tone rows with cross and tick icons, side by side when the container is at least 34rem wide. Pairs may repeat inside one block.
- **Accessibility:** the "Myth" and "Reality" labels are text; the icons are decorative.
- **Checker:** rows alternate myth → reality, starting with a myth and ending with a reality.

#### `:::deeper{title}` and `:::nerd{title}`

```html
<details class="deeper">
  <summary><span class="deeper__label">Go deeper</span> Why props have two or three blades</summary>
  <div class="deeper__body">
    <p>…</p>
  </div>
</details>

<details class="nerd">
  <summary><span class="nerd__label">Nerd box</span> The flight-time formula</summary>
  <div class="nerd__body">
    <p class="formula">…</p>
  </div>
</details>
```

- **Behaviour:** native disclosure. The core opens a closed `<details>` when a link targets something inside it, and opens all of them before printing (restoring them afterwards).
- **No JS:** fully functional. **Accessibility:** native; the summary includes the label, so it reads "Go deeper: Why props have…".
- **Checker:** `<summary>` is the first child and contains the label and a non-empty title.

#### `:::link{url title creator kind duration date verdict}` — the link card

```html
<div class="link-card" data-kind="video" data-verdict="excellent">
  <p class="link-card__kicker"><span class="link-card__action">Go watch this</span> · Video · 14 min</p>
  <p class="link-card__title"><a href="https://example.org/resource" target="_blank" rel="noopener noreferrer">Title of the resource</a></p>
  <p class="link-card__meta">Creator name · <time datetime="2025-08">Aug 2025</time> · <span class="link-card__verdict">Our verdict: excellent</span></p>
  <dl class="link-card__notes">
    <dt>Why</dt><dd>One line on why it is worth the learner's time.</dd>
    <dt>Look for</dt><dd>What to pay attention to.</dd>
    <dt>Caveat</dt><dd>For example: US prices, or screenshots of older firmware.</dd>
  </dl>
</div>
```

- **Kinds and action text:** `video` "Go watch this"; `article` and `docs` "Go read this"; `course` "Go take this course"; `interactive` and `tool` "Go try this". **Verdicts:** `excellent` or `good`.
- **Behaviour:** CSS only — a prominent plate. Only the title is a link (there is no whole-card click, so there is one clear target), and CSS appends the external-link mark.
- **No JS:** identical. **Accessibility:** one link whose text is the resource title; "(opens in a new tab)" comes from the CSS alternative text.
- **Checker:** exactly one external link, in the title, with `target="_blank"` and `rel="noopener noreferrer"`; valid kind, verdict and `datetime`; the action text matches the kind; "Why" is present.

#### `:::figure{id alt kind=svg-diagram}`

```html
<figure class="figure" id="fig-four-forces">
  <svg class="diagram diagram--m" viewBox="0 0 400 260" role="img" aria-labelledby="fig-four-forces-title">
    <title id="fig-four-forces-title">Alt text from the spec, describing what the diagram shows.</title>
    <!-- drawing: §7 -->
  </svg>
  <figcaption>Caption from the spec.</figcaption>
</figure>
```

- For a complex diagram, add a long description inside the figure, after the SVG: `<details class="figure__desc"><summary>Describe this diagram in words</summary><p>…</p></details>`.
- Raster images (rare): `<img src="how-a-quad-flies/img/name.webp" alt="…" width="800" height="450" loading="lazy" decoding="async">`.
- **Behaviour:** CSS only. **No JS:** identical.
- **Accessibility:** `role="img"` with `aria-labelledby` pointing to the `<title>`; decorative SVGs carry `aria-hidden="true"` instead.
- **Checker:** `viewBox` present; the SVG has `diagram` and one size class (`diagram--s`, `--m` or `--l`); `<title>` is the first child and non-empty; no colour literals, `style` attributes, `<style>` or `<script>` inside the SVG; ids inside the SVG start with the figure id; `<figcaption>` present.

#### `:::interactive{id title}`

```html
<div class="interactive" data-component="interactive" id="flight-time-calculator" data-layout="side">
  <h3>How long will my battery last?</h3>
  <p class="interactive__goal">Change the battery and the current draw, and watch the flight time respond.</p>
  <div class="interactive__fallback">
    <p>The key insight in words, from the spec's "No-JS fallback".</p>
    <table>…a static table of representative results…</table>
  </div>
</div>
```

- **Behaviour:** the `interactive` component initialises lazily, when the block comes within about 600 px of the viewport. It looks up `FPV.interactives[id]` and its model and builds the panel described in §5.5, hiding the fallback only once the panel works.
- **No JS, or any error:** the fallback stays visible. **Print:** the fallback is printed.
- **Accessibility:** see §5.5 — labelled native controls, values with units, a debounced live summary, and a stage exposed as an image whose name is the live summary.
- **Layouts:** `data-layout="side"` (the default: controls beside the stage when wide, stacked when narrow) or `"stack"` (always stage → readouts → controls).
- **Checker:** id unique across the site; a script included by the page defines it (`FPV.defineInteractive('<id>'`), and the model it names is included before that script; heading present; fallback non-empty.

#### `:::table{caption sortable filterable}`

```html
<div class="table" data-component="table" data-sortable data-filterable>
  <table>
    <caption>Flight time at an average draw of 25 A (example values)</caption>
    <thead>
      <tr><th scope="col">Pack</th><th scope="col" data-sort="number">Capacity (mAh)</th><th scope="col" data-sort="number">Flight time (min)</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Small</th><td data-value="1300">1300</td><td data-value="2.5">≈ 2.5</td></tr>
      <tr><th scope="row">Medium</th><td data-value="1500">1500</td><td data-value="2.9">≈ 2.9</td></tr>
    </tbody>
  </table>
</div>
```

- **Behaviour:** if the table overflows, JavaScript makes the wrapper a focusable, labelled scroll region. `data-sortable` adds sort buttons inside the column headers, keeps `aria-sort` up to date, and sorts by `data-value` when present, otherwise by the parsed text (₹, commas and ≈ are ignored for numbers). `data-filterable` adds a labelled filter field and a live "Showing 5 of 12 rows" count.
- **No JS:** a normal table inside a horizontally scrollable wrapper, with sticky row headers; nothing else on the page scrolls sideways.
- **Accessibility:** `<caption>`, `scope` on every `th`, sort state in `aria-sort`, and a polite live count.
- **Checker:** caption present; every `th` has `scope`; `data-sort` is `number`, `text` or `none`; every cell in a numeric column parses as a number or has `data-value`.

#### `:::steps{title}`

```html
<div class="steps">
  <h3>Your first charge</h3>
  <ol class="steps__list">
    <li><p class="steps__title">Check the pack</p><p>Text from the spec.</p></li>
  </ol>
</div>
```

- **Behaviour:** CSS only — large counter numerals joined by a thin rule. **Accessibility:** ordered-list semantics.
- **Checker:** every item starts with `.steps__title`.

#### `:::timeline{title}`

```html
<div class="timeline">
  <h3>Your first three months</h3>
  <ol class="timeline__list">
    <li><p class="timeline__when">Weeks 1–2</p><p>Description from the spec.</p></li>
  </ol>
</div>
```

- **Behaviour:** CSS only — a vertical line with markers; in wide containers the "when" label sits in a left-hand column.
- **Checker:** every item starts with `.timeline__when`.

#### `:::checklist{id title persist}`

```html
<div class="checklist" data-component="checklist" id="pre-flight-checklist" data-persist>
  <h3>Pre-flight checklist</h3>
  <ul class="checklist__items">
    <li><label><input type="checkbox"> Props tight and on the correct motors</label></li>
  </ul>
</div>
```

- **Behaviour:** restores and saves ticks under `fpv:v1:checklist:<id>`; each item is keyed by a hash of its text, so reordering items does not scramble saved ticks. Shows a live "3 of 8 done" and adds "Clear ticks" and "Print this checklist", which prints only this checklist — useful in the field.
- **No JS:** working checkboxes that are not saved; printing gives empty boxes.
- **Accessibility:** native checkboxes wrapped in labels; polite live progress.
- **Checker:** `id` required with `data-persist` and unique across the site; every item is `label > input[type=checkbox]` followed by text.

#### `:::wizard{id title}`

```html
<div class="wizard" data-component="wizard" id="do-i-need-permission">
  <h3>Do I need permission to fly here?</h3>
  <div class="wizard__node" id="do-i-need-permission--q1" data-start>
    <p class="wizard__q">How much does your drone weigh, take-off weight?</p>
    <ul class="wizard__options">
      <li><a href="#do-i-need-permission--q2">250 g or less</a></li>
      <li><a href="#do-i-need-permission--q3">More than 250 g, up to 2 kg</a></li>
    </ul>
  </div>
  <!-- …more question nodes… -->
  <div class="wizard__node wizard__result" id="do-i-need-permission--r-nano-green">
    <p>Result text from the spec, with its citations and as-of stamp.</p>
  </div>
  <p class="wizard__disclaimer">This tool is educational, not legal advice. Check the current rules before you fly.</p>
</div>
```

- Node ids are `<wizard-id>--<node>`; spec node names are converted to kebab-case (`r_nano_green` → `r-nano-green`).
- **Behaviour:** shows only the current node, a "Your answers so far" trail, and "Back" and "Start over" buttons. Choosing an option shows the target node and moves focus to its text. The URL does not change.
- **No JS:** every node is visible as a list; option links jump to the next node and `:target` highlights it, so the decision tree works with no script at all. The disclaimer is always visible.
- **Accessibility:** options are links in both modes (they lead somewhere); focus moves to the new node; the trail is a list.
- **Checker:** exactly one `data-start`; every option targets a node of the same wizard; every node is reachable from the start; no cycles; every question has at least two options; at least one result; disclaimer present. The graph check reuses the wizard's own pure helper (§11, WP4).

#### `:::quiz{id}`

```html
<div class="quiz" data-component="quiz" id="quad-flight-quiz">
  <h2 id="check-yourself">Check yourself</h2>
  <ol class="quiz__items">
    <li class="quiz__item">
      <p class="quiz__question">Why do two of a quad's propellers spin clockwise and two anticlockwise?</p>
      <ol class="quiz__options">
        <li>To make it faster</li>
        <li data-correct>So their torques cancel and the drone doesn't spin</li>
        <li>Because the motors are cheaper that way</li>
      </ol>
      <details class="quiz__answer">
        <summary>Show the answer</summary>
        <ol class="quiz__explanations">
          <li>Explanation for option A, from the spec.</li>
          <li>Explanation for option B.</li>
          <li>Explanation for option C.</li>
        </ol>
      </details>
    </li>
  </ol>
</div>
```

- CSS letters both the options and the explanations A, B, C, so a reader without JavaScript can match them.
- **Behaviour:** each item becomes a `<fieldset>` with the question as `<legend>`, one radio per option, and "Check answer". Feedback appears in a polite live region: a "Correct" or "Not quite" label with an icon, the explanation of the chosen option and, if the choice was wrong, the explanation of the right one. After the last item the quiz shows "You got 4 of 5" and "Try again", and saves the best score through `FPV.progress`.
- **No JS:** the questions with lettered options; "Show the answer" reveals all explanations.
- **Accessibility:** fieldset and legend, native radios, and feedback given as text plus icon, never colour alone.
- **Checker:** `id` unique across the site; 3–6 items; exactly one `data-correct` per item; as many explanations as options.

#### `:::flashcards{id}`

```html
<div class="flashcards" data-component="flashcards" id="quad-flight-cards">
  <h3>Flashcards</h3>
  <dl class="flashcards__list">
    <div class="flashcards__card"><dt>Thrust</dt><dd>Back of the card, from the spec.</dd></div>
  </dl>
</div>
```

- **Behaviour:** a one-card deck with a large card button ("Flip card"), "Previous", "Next", "Shuffle" and a "Card 3 of 12" counter. When the card flips, the back text is announced politely. The ← and → keys work while the deck has focus. Reduced motion swaps the faces without the 3D turn.
- **No JS:** a readable list of terms and definitions.
- **Checker:** `id` unique across the site; at least three cards; each card has exactly one `dt` and one `dd`.

#### `:::slides{title}`

```html
<div class="slides" data-component="slides">
  <h3>This chapter in five slides</h3>
  <div class="slides__track">
    <div class="slide">
      <h4>Slide title</h4>
      <ul><li>Up to five bullets</li></ul>
    </div>
  </div>
</div>
```

- **Behaviour:** the track is a CSS scroll-snap strip showing one slide at a time, so swiping works even without JavaScript. Scripts add "Previous", "Next", a live "Slide 2 of 5" counter, the ← and → keys while the deck has focus, `role="group"` with `aria-roledescription="slide"` and `aria-label="2 of 5"` on each slide, and keyboard focus for the track. Slides never advance on their own.
- **Print:** slides stack vertically as cards.
- **Checker:** every slide has a heading; more than five bullets is a warning.

#### `:::takeaways` and `:::for-you`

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

- **Behaviour:** CSS only — distinctive plates. The "for you" plate carries the accent rule, because this is where the decisions are.
- **Checker:** exactly one of each per chapter; takeaways has 3–7 bullets (otherwise a warning).

#### `:::next{chapter}`

```html
<div class="next">
  <p class="next__label">Up next</p>
  <p class="next__title"><a href="motors-and-props.html">Motors and Propellers</a></p>
  <p>One line on why, from the spec.</p>
</div>
```

- **Behaviour:** CSS only. It works without JavaScript, unlike the pager, which adds previous and next links from the registry at the bottom of every chapter.
- **Checker:** the target chapter exists and the link text equals its registry title; a warning if it is not the next chapter in reading order (teachers may point elsewhere on purpose).

#### Sources (the required end section)

```html
<div class="sources">
  <h2 id="sources">Sources</h2>
  <ol class="sources__list">
    <li id="src-1" data-dossier="example-dossier" data-sid="S4">
      <cite>Example source title</cite> — Publisher —
      <a href="https://example.org/page" target="_blank" rel="noopener noreferrer">example.org</a> —
      <time datetime="2026-02">Feb 2026</time>
    </li>
  </ol>
  <p class="sources__all"><a href="../reference/sources.html">All sources used in this guide</a></p>
</div>
```

- `id="src-n"` matches the list position (1, 2, 3 and so on). `data-dossier` and `data-sid` keep the chain back to the research (§6.4).
- **Checker:** last block in `<main>`; ids sequential from 1; every `a.cite` resolves; an uncited source is a warning; external-link attributes present.

#### `:::glossary-additions`

Not rendered in the chapter. The lines are copied verbatim (with typos fixed) into `site/chapters/<id>/glossary.txt`, and `build-data.js` merges them into the glossary (§6.3).

### 4.4 Page-level components (in the frozen regions)

| Component | Element | Behaviour with JavaScript | Without JavaScript |
|---|---|---|---|
| `theme-toggle` | Header button | Switches `data-theme`, stores the choice, keeps `aria-pressed` in sync and fires `fpv:themechange` | The site follows the device setting |
| `search` | Header button | Opens the search dialog (also on Ctrl+K or ⌘K) and lazy-loads the index (§6.5) | Hidden; the "Contents" and "Glossary" links remain |
| `site-nav` | `<nav id="site-nav" popover>` | Renders parts and chapters from the registry with done ticks, `aria-current="page"`, and one `<details>` per part (the current part open). A sidebar from `lg` up, a popover drawer below that; closes the drawer if the window widens | The "All chapters" link |
| `toc` | `div.page__toc` | Lists the page's `<h2>` headings and marks the current one with `aria-current="true"` while scrolling; below `xl` it also inserts an "On this page" `<details>` after the chapter head | Nothing (the page is still complete) |
| `pager` | `div.pager` | Previous and next chapters (titles from the registry) and a "Mark this chapter as done" toggle button | The `:::next` block |
| `terms` | `<main>` | Glossary popovers on `a.term` (§6.3) | Links to the glossary page |
| `cites` | `<main>` | Source popovers on `a.cite`; adds `aria-label="Source 3"` | A jump to `#src-3` |
| `filter-list` | Reference pages | A labelled filter field and live count for long lists | The full list |
| `progress-summary` | Home page and roadmap | "7 of 32 chapters done · Continue with …" | Hidden |

### 4.5 Class and attribute index

| Component | Classes the author writes | Classes added by JavaScript | Attributes |
|---|---|---|---|
| hook | `hook` | — | — |
| objectives | `objectives` | — | — |
| callout | `callout`, `callout__head`, `callout__label` | — | `data-type`, `role="note"` |
| myth | `myth`, `myth__row`, `myth__row--myth`, `myth__row--reality`, `myth__label` | — | — |
| deeper, nerd | `deeper`, `deeper__label`, `deeper__body`; `nerd`, `nerd__label`, `nerd__body` | — | — |
| link card | `link-card`, `link-card__kicker`, `link-card__action`, `link-card__title`, `link-card__meta`, `link-card__verdict`, `link-card__notes` | — | `data-kind`, `data-verdict` |
| figure | `figure`, `figure__desc`, `diagram`, `diagram--s`, `diagram--m`, `diagram--l`, diagram classes (§7.2) | — | `data-kit` on kit parts |
| interactive | `interactive`, `interactive__goal`, `interactive__fallback` | `interactive__panel`, `interactive__stage`, `interactive__readouts`, `readout`, `interactive__message`, `interactive__controls`, `control`, `control--range` (and the other control types), `control__head`, `control__help`, `interactive__actions`, `interactive__status` | `data-component`, `data-layout`, `data-state`; `data-level` on the message |
| table | `table` | `table__filter`, `table__count`, `table__sort` | `data-component`, `data-sortable`, `data-filterable`, `data-sort`, `data-value` |
| steps | `steps`, `steps__list`, `steps__title` | — | — |
| timeline | `timeline`, `timeline__list`, `timeline__when` | — | — |
| checklist | `checklist`, `checklist__items` | `checklist__progress`, `checklist__actions` | `data-component`, `data-persist` |
| wizard | `wizard`, `wizard__node`, `wizard__result`, `wizard__q`, `wizard__options`, `wizard__disclaimer` | `wizard__trail`, `wizard__nav` | `data-component`, `data-start` |
| quiz | `quiz`, `quiz__items`, `quiz__item`, `quiz__question`, `quiz__options`, `quiz__answer`, `quiz__explanations` | `quiz__form`, `quiz__check`, `quiz__feedback`, `quiz__score` | `data-component`, `data-correct` |
| flashcards | `flashcards`, `flashcards__list`, `flashcards__card` | `flashcards__deck`, `flashcards__face`, `flashcards__nav`, `flashcards__count` | `data-component` |
| slides | `slides`, `slides__track`, `slide` | `slides__nav`, `slides__count` | `data-component` |
| takeaways, for-you, next | `takeaways`; `for-you`; `next`, `next__label`, `next__title` | — | — |
| sources | `sources`, `sources__list`, `sources__all` | — | `data-dossier`, `data-sid` |
| inline | `term`, `cite`, `asof`, `formula` | — | — |
| page heads | `chapter-head`, `chapter-head__part`, `chapter-head__meta`; `page-head`, `page-head__lead` | — | — |
| utilities | `visually-hidden`, `js-only`, `no-js-only`, `wide`, `nowrap`, `num` | — | — |

---

## 5. JavaScript architecture

### 5.1 The `window.FPV` namespace

`FPV` is the only global. Everything else lives inside one IIFE per file.

| Member | Defined in | Purpose |
|---|---|---|
| `FPV.version` | `core/boot.js` | Framework version (semantic versioning) |
| `FPV.register(name, def)` | `core/boot.js` | Register a component |
| `FPV.defineInteractive(id, def)` | `core/boot.js` | Register an interactive's view |
| `FPV.components`, `FPV.interactives`, `FPV.models`, `FPV.data`, `FPV.ui` | `core/boot.js` | Registries and the helper namespace |
| `FPV.init(root)` | `core/fpv.js` | Initialise the components under `root` (runs automatically on `DOMContentLoaded`) |
| `FPV.page`, `FPV.url(path)` | `core/fpv.js` | `{ root, kind, chapter }` read from `<html>`; URLs that work on `file://` |
| `FPV.dom` | `core/fpv.js` | `$`, `$$`, `el`, `svg`, `on`, `uid`, `announce` |
| `FPV.store` | `core/fpv.js` | Guarded storage |
| `FPV.media` | `core/fpv.js` | `reducedMotion()` and `theme()`; fires `fpv:motionchange` and `fpv:themechange` |
| `FPV.log` | `core/fpv.js` | `warn`, `error`, and the error list shown in debug mode |
| `FPV.fmt` | `core/fmt.js` | Pure number, unit, ₹, date and slug formatting (the Node tools use it too) |
| `FPV.progress` | `core/progress.js` | Reading progress and quiz scores |
| `FPV.ui.popover` | `ui/popover.js` | One anchored popover, used by `terms` and `cites` |
| `FPV.ui.normalize`, `FPV.ui.controls` | `ui/controls.js` | Clamp and snap input values; build labelled controls |
| `FPV.ui.stage`, `FPV.ui.colors`, `FPV.ui.kit` | `ui/stage.js` | Drawing surface, theme colours for canvas, kit parts |

Events, dispatched on `document`: `fpv:ready` after the first initialisation pass; `fpv:themechange` with `{ theme }`; `fpv:motionchange` with `{ reduced }`; `fpv:progress` with `{ chapter }`.

### 5.2 Lifecycle

1. `boot.js` (synchronous): `class="js"`, the saved theme, the namespace.
2. The deferred files run and only register (§2.4).
3. `DOMContentLoaded` → `FPV.init(document)` visits every `[data-component]` element in document order. The attribute may name several components (`data-component="terms cites"`).
4. Each component's `init(el)` runs inside its own `try`/`catch`. Success sets `data-state="ready"`; failure sets `data-state="error"`, logs the error, and leaves the authored markup untouched.
5. Components marked `lazy: true` (the interactive) initialise when they come within 600 px of the viewport.
6. `fpv:ready` fires. Later initialisations are idempotent.

```js
/* assets/js/core/fpv.js (excerpt) — owner: WP1 */
(function (FPV) {
  'use strict';
  const states = new WeakMap();                      // element → { componentName: 'ready' | 'error' }
  const names = (el) => el.getAttribute('data-component').trim().split(/\s+/);

  function initOne(el, name) {
    const state = states.get(el) || {};
    if (state[name]) return;                         // idempotent
    states.set(el, state);
    try {
      const def = FPV.components[name];
      if (!def || typeof def.init !== 'function') throw new Error('Unknown component "' + name + '"');
      def.init(el);
      state[name] = 'ready';
    } catch (err) {
      state[name] = 'error';
      FPV.log.error(name, err, el);                  // console + debug overlay; the page carries on
    }
    el.setAttribute('data-state', Object.values(state).includes('error') ? 'error' : 'ready');
  }

  FPV.init = function (root = document) {
    const lazy = [];
    FPV.dom.$$('[data-component]', root).forEach((el) => {
      names(el).forEach((name) => {
        const def = FPV.components[name];
        if (def && def.lazy && 'IntersectionObserver' in window) lazy.push(el);
        else initOne(el, name);
      });
    });
    if (lazy.length) {
      const io = new IntersectionObserver((entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e) => {
          io.unobserve(e.target);
          names(e.target).forEach((name) => initOne(e.target, name));
        });
      }, { rootMargin: '600px 0px' });
      lazy.forEach((el) => io.observe(el));
    }
    document.dispatchEvent(new CustomEvent('fpv:ready'));
  };

  // The framework's one load-time side effect, guarded so that the file also loads in Node.
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => FPV.init(document));
  }
}(FPV));
```

### 5.3 Writing a component

A component file registers one definition, `{ init(el), lazy?: boolean }`. It reads its configuration from the element's attributes, adds enhanced UI with `FPV.dom.el`, and never deletes authored markup. Pure helpers (scoring, sorting, graph checks) are attached to the definition, so Node can test them.

```js
/* assets/js/components/checklist.js — owner: WP3; contract: §4.3 */
(function (FPV) {
  'use strict';

  FPV.register('checklist', {
    init(root) {
      const boxes = FPV.dom.$$('input[type="checkbox"]', root);
      const key = 'checklist:' + root.id;
      const persist = root.hasAttribute('data-persist');
      const ids = boxes.map((box) => FPV.fmt.hash(box.closest('label').textContent.trim()));
      const status = FPV.dom.el('p', { class: 'checklist__progress', 'aria-live': 'polite' });

      function update(save) {
        const done = boxes.filter((box) => box.checked).length;
        status.textContent = done + ' of ' + boxes.length + ' done';
        if (save && persist) FPV.store.set(key, ids.filter((id, i) => boxes[i].checked));
      }

      if (persist) {
        const saved = FPV.store.get(key, []);
        boxes.forEach((box, i) => { box.checked = saved.includes(ids[i]); });
      }
      boxes.forEach((box) => box.addEventListener('change', () => update(true)));
      root.append(status);
      update(false);
    }
  });
}(FPV));
```

### 5.4 Utilities

**`FPV.dom`** never parses HTML:

| Function | Behaviour |
|---|---|
| `$(selector, root = document)` and `$$(…)` | The first match, and an array of all matches |
| `el(tag, attrs, children)` | Creates an element. `attrs.text` sets `textContent`; `attrs.on` is `{ click: fn }`; `true` adds a boolean attribute; `false`, `null` and `undefined` are skipped; anything else goes through `setAttribute`. Children are nodes or strings (strings become text nodes). |
| `svg(tag, attrs, children)` | The same, in the SVG namespace |
| `on(target, type, handler, options)` | Adds a listener and returns a function that removes it |
| `uid(prefix)` | A unique id on this page: `prefix-1`, `prefix-2` and so on |
| `announce(text, politeness = 'polite')` | Speaks through one shared, visually hidden live region |

**`FPV.store`** guards every access, so blocked storage, private windows and full quotas never throw:

```js
/* in core/fpv.js */
const PREFIX = 'fpv:v1:';
const memory = new Map();                            // fallback for this page view
function storage() { try { return window.localStorage; } catch (e) { return null; } }

FPV.store = {
  get(key, fallback) {
    if (memory.has(key)) return memory.get(key);
    try {
      const raw = storage()?.getItem(PREFIX + key);
      if (raw != null) return JSON.parse(raw);
    } catch (e) { /* blocked or corrupt: use the fallback */ }
    return fallback;
  },
  set(key, value) {
    memory.set(key, value);
    try { storage().setItem(PREFIX + key, JSON.stringify(value)); return true; } catch (e) { return false; }
  },
  remove(key) {
    memory.delete(key);
    try { storage().removeItem(PREFIX + key); } catch (e) { /* nothing to do */ }
  }
};
```

**`FPV.fmt`** is a set of pure functions in `core/fmt.js`, loaded by both the browser and Node, so widgets, tools and tests format numbers identically. The `num`, `unit`, `inr`, `inrWords` and `slug` results below were produced by the prototype in Node 25 with full ICU, and the `month` and `date` results by `Intl.DateTimeFormat` directly; the remaining rows specify the required behaviour:

| Call | Result | Rule |
|---|---|---|
| `fmt.num(2.875, 1)` | `2.9` | Fixed decimals, Indian locale |
| `fmt.num(-0.04, 1)` | `0.0` | Never prints `-0` (raw `Intl` output would be `-0.0`) |
| `fmt.num(1500)` | `1500` | No separator below 10,000 |
| `fmt.num(125000)` | `1,25,000` | Indian grouping from 10,000 up |
| `fmt.unit(1500, 'mAh')` | `1500 mAh` | A no-break space between number and unit |
| `fmt.unit(4, 'S')` | `4S` | No space for `S` (cells), `%` and `°` (one constant, easy to change if the style guide differs) |
| `fmt.unit(2.88, 'min', 1)` | `2.9 min` | |
| `fmt.approx('2.9 min')` | `≈ 2.9 min` | |
| `fmt.range(2, 4, 'min')` | `2–4 min` | En dash |
| `fmt.inr(1500)` and `fmt.inr(125000)` | `₹1,500` and `₹1,25,000` | Whole rupees, always grouped |
| `fmt.inrWords(125000)` and `fmt.inrWords(25000000)` | `₹1.25 lakh` and `₹2.5 crore` | Spelled out, because `Intl`'s compact form ("1.3L") is not beginner-friendly |
| `fmt.inrRange(8000, 12000)` | `₹8,000–₹12,000` | |
| `fmt.pct(0.8)` | `80%` | |
| `fmt.month('2026-11')` and `fmt.date('2026-11-15')` | `Nov 2026` and `15 Nov 2026` | Day–month order |
| `fmt.minutes(75)` | `1 h 15 min` | |
| `fmt.slug('Thrust in one picture')` | `thrust-in-one-picture` | Heading ids, glossary anchors |
| `fmt.hash('Props tight')` | A short base-36 string | Stable keys for checklist items |

**`FPV.progress`** (`core/progress.js`): `visit(chapterId)`, `setDone(chapterId, done)`, `isDone(chapterId)`, `saveQuiz(quizId, { chapter, score, total })`, `quiz(quizId)`, `snapshot()` and `reset()`; every change fires `fpv:progress`. The schema is in §6.2.

**`FPV.media`**: `reducedMotion()` and `theme()` (the effective theme, `light` or `dark`). The core listens to both media queries and fires `fpv:motionchange` or `fpv:themechange` when they change (the theme event only when the reader has not chosen a theme explicitly).

### 5.5 The interactive-widget API

The design goal: **a widget engineer transcribes the spec into a model and writes only drawing code.** Each section of a spec's interactive block has exactly one home:

| Spec section | Lives in | Tested by |
|---|---|---|
| Learning goal | `<p class="interactive__goal">` in the HTML | Reviewer |
| Layout | `data-layout` (`side` or `stack`); any custom positioning in chapter CSS | Reviewer |
| Inputs (table) | `model.inputs`, one object per row | The generic model test (§8.3) |
| Model (formulas, units) | `model.compute(input)` | Chapter tests |
| Outputs (formats, thresholds, messages) | `model.outputs` and `result.message` | Chapter tests |
| Visual | The view's `draw` and optional `animate` | Reviewer, gallery |
| Edge cases | `FPV.ui.normalize` (clamping, snapping) and `compute` | Chapter tests |
| Data (tables with `[^n]`) | Constants in the model, each commented with its source | Chapter tests, fact-integrity review |
| Accessibility (live wording) | `model.describe(input, result)` | Chapter tests |
| No-JS fallback | `.interactive__fallback` in the HTML | Checker, reviewer |
| Test cases | `<widget>.test.js`, one `test()` per row | `run-tests.js` |

**The model** is pure, one per file, and depends only on `FPV.fmt`:

```js
/* chapters/batteries-and-flight-time/flight-time.model.js — PURE: no DOM, timers or randomness */
FPV.models['flight-time'] = (function () {
  'use strict';
  const CELL_V = 3.7;                      // nominal volts per LiPo cell (spec "Model", source [^4])
  const USABLE = 0.8;                      // plan to use 80 % of capacity (spec "Model")

  const inputs = [                         // spec "Inputs", row by row
    { name: 'cells', label: 'Battery cells', control: 'select', options: [1, 2, 3, 4, 6], value: 4, unit: 'S' },
    { name: 'capacity', label: 'Capacity', control: 'range', min: 300, max: 3000, step: 50, value: 1500, unit: 'mAh' },
    { name: 'current', label: 'Average current', control: 'range', min: 1, max: 60, step: 1, value: 25, unit: 'A' }
  ];

  const outputs = [                        // spec "Outputs"
    { name: 'minutes', label: 'Flight time', unit: 'min', digits: 1, approx: true },
    { name: 'energyWh', label: 'Energy in the pack', unit: 'Wh', digits: 1 }
  ];

  function compute(input) {                // spec "Model" and "Edge cases"
    const minutes = (input.capacity / 1000) * USABLE / input.current * 60;
    return {
      minutes,
      energyWh: input.cells * CELL_V * input.capacity / 1000,
      message: minutes < 2 ? { level: 'warn', text: 'Message wording from the spec.' } : null
    };
  }

  function describe(input, result) {       // spec "Accessibility" wording
    const f = FPV.fmt;
    return 'A ' + f.unit(input.cells, 'S') + ' ' + f.unit(input.capacity, 'mAh') + ' pack at ' +
      f.unit(input.current, 'A') + ' lasts about ' + f.unit(result.minutes, 'min', 1) + '.';
  }

  return { CELL_V, USABLE, inputs, outputs, compute, describe };
}());
```

(The values are the illustrative example from `lesson-spec-format.md`; real numbers always come from the spec.)

**The view** contains drawing only:

```js
/* chapters/batteries-and-flight-time/flight-time.js */
(function (FPV) {
  'use strict';
  FPV.defineInteractive('flight-time-calculator', {
    model: 'flight-time',
    stage: { type: 'svg', width: 400, height: 120, label: 'Battery gauge' },
    draw(stage, input, result) {
      const full = 360;
      const filled = full * Math.min(1, result.minutes / 10);   // gauge scale from the spec's "Visual"
      stage.clear();
      stage.svg('rect', { x: 20, y: 30, width: full, height: 36, rx: 6, class: 'd-fill' });
      stage.svg('rect', { x: 20, y: 30, width: filled, height: 36, rx: 6, class: 'd-fill-accent' });
      stage.svg('text', { x: 20, y: 98, class: 'd-label', text: FPV.fmt.approx(FPV.fmt.unit(result.minutes, 'min', 1)) });
    }
  });
}(FPV));
```

**Definition fields:** `model` (required: a key in `FPV.models`); `stage` (optional: `{ type: 'svg' | 'canvas', width, height, label }`); `draw(stage, input, result)`; `animate(stage, dt, input, result)` (optional; return `false` to stop); `setup(api)` (an optional escape hatch for unusual interaction such as dragging on the stage — any such interaction must also be possible with a labelled control); `inputs` and `outputs` (optional overrides; by default they come from the model).

**Input fields**, one object per row of the spec's Inputs table:

| Field | Controls | Meaning |
|---|---|---|
| `name` | all | The key in the `input` object passed to `compute` |
| `label` | all | The visible label, in the spec's wording |
| `control` | — | `range`, `number`, `select`, `radio` (2–5 choices) or `toggle` |
| `value` | all | The default from the spec |
| `min`, `max`, `step` | range, number | Clamping and snapping |
| `options` | select, radio | Values, or `{ value, label }` objects |
| `unit` | all but toggle | Shown after the value and spoken through `aria-valuetext` |
| `digits` | range, number | Display precision |
| `help` | any | A hint under the control, linked with `aria-describedby` |
| `entry` | range | `true` adds a paired number box for typing an exact value |

**What the framework builds** (illustrative output for one range input):

```html
<div class="interactive__panel">
  <div class="interactive__stage"><svg class="diagram" role="img" aria-label="…">…</svg></div>
  <dl class="interactive__readouts">
    <div class="readout"><dt>Flight time</dt><dd><output aria-live="off">≈ 2.9 min</output></dd></div>
  </dl>
  <p class="interactive__message" data-level="warn" hidden>…</p>
  <fieldset class="interactive__controls">
    <legend class="visually-hidden">Inputs</legend>
    <div class="control control--range">
      <div class="control__head">
        <label for="flight-time-calculator--capacity">Capacity</label>
        <output for="flight-time-calculator--capacity" aria-live="off">1500 mAh</output>
      </div>
      <input type="range" id="flight-time-calculator--capacity" name="capacity"
             min="300" max="3000" step="50" value="1500" aria-valuetext="1500 mAh">
    </div>
  </fieldset>
  <div class="interactive__actions"><button type="button">Reset</button></div>
  <p class="interactive__status visually-hidden" aria-live="polite"></p>
</div>
```

**The lifecycle of one widget:**
1. Validate the definition, its model, and the shape of `inputs` and `outputs`. Anything missing puts the widget in the error state, and the fallback stays.
2. Build the panel; set `input = FPV.ui.normalize(model.inputs, {})` (the defaults) and `result = model.compute(input)`; render the outputs; draw.
3. On every input event: normalise → compute → update the outputs and message at once → `stage.requestDraw()` (coalesced to the next frame) → after 600 ms without changes, write `describe()` to the polite status region and to the stage's `aria-label`. The outputs use `aria-live="off"`, so dragging a slider is not noisy.
4. Resizing and theme changes redraw with the same state.
5. Animation runs only while playing and on screen. Errors thrown by `draw` or `animate` are caught and logged, and stop the animation; the controls and numbers keep working.
6. Message levels map to callout styles with text labels: `info` → "Note", `ok` → "Good", `warn` → "Careful", `danger` → "Danger".

**The stage helper.** `FPV.ui.stage(container, { type, width, height, label })` returns:

| Member | Meaning |
|---|---|
| `el`, `type` | The `<svg>` or `<canvas>` element (`role="img"`, labelled) |
| `width`, `height` | The *design* size. Both stage types draw in these fixed units, like an SVG `viewBox`, at any screen size. |
| `scale`, `dpr` | CSS pixels per design unit, and the device pixel ratio in use (capped at 2) |
| `svg(tag, attrs, parent)` | Creates an SVG element (SVG stages); the stage SVG has `class="diagram"`, so the §7 classes apply |
| `ctx` | The canvas 2D context, already transformed by `dpr × scale`, so canvas code also draws in design units |
| `clear()`, `requestDraw()` | Clear; schedule one redraw on the next animation frame |
| `play()`, `pause()`, `playing` | Animation control, wired to the Play/Pause button |
| `setLabel(text)` | Updates the accessible name |

The stage watches its container with a ResizeObserver, keeping the aspect ratio and resizing the canvas backing store to `round(cssWidth × dpr)`. It pauses when off-screen (IntersectionObserver) or when the tab is hidden (`visibilitychange`), and caps the frame time (`dt` at most 0.05 s), so returning to a tab never causes a jump. With `prefers-reduced-motion: reduce`, animations never start by themselves: the stage shows a representative still frame, and a visible "Play animation" button lets the reader opt in. Canvas cannot read CSS variables, so `FPV.ui.colors()` returns the current `--d-*` values, cached until `fpv:themechange`. `FPV.ui.kit(name, parent, { x, y, scale })` inserts a kit part (§7.5) into an SVG stage.

### 5.6 Pure models and Node tests

Model files are classic scripts like everything else. `tools/lib/testing.js` runs them inside a function whose parameters shadow the browser globals with `undefined`, so a model that touches `document`, `window`, storage or timers fails its own tests immediately. This harness was prototyped and run under Node 25 for this proposal:

```js
/* tools/lib/testing.js — owner: WP1 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const SITE = path.resolve(__dirname, '../../site');
// Browser globals are shadowed with `undefined`: a model that touches the DOM fails its tests.
const SHADOWED = ['window', 'self', 'globalThis', 'document', 'navigator', 'location', 'localStorage',
  'sessionStorage', 'fetch', 'XMLHttpRequest', 'requestAnimationFrame', 'setTimeout', 'setInterval'];

function newNamespace() {
  const FPV = { version: 'test', data: {}, components: {}, interactives: {}, models: {}, ui: {} };
  FPV.register = (name, def) => { FPV.components[name] = def; };
  FPV.defineInteractive = (id, def) => { FPV.interactives[id] = def; };
  return FPV;
}

function loadScripts(relPaths, FPV = newNamespace()) {
  for (const rel of relPaths) {
    const file = path.join(SITE, rel);
    // The one-line prefix keeps stack-trace line numbers identical to the source file.
    const wrapped = '(function (FPV, ' + SHADOWED.join(', ') + ') {' + fs.readFileSync(file, 'utf8') + '\n})';
    new vm.Script(wrapped, { filename: file }).runInThisContext()(FPV);
  }
  return FPV;
}

function loadModel(rel) {
  const FPV = loadScripts(['assets/js/core/fmt.js', 'assets/js/ui/controls.js', rel]);
  const ids = Object.keys(FPV.models);
  assert.equal(ids.length, 1, rel + ' must define exactly one model');
  const model = FPV.models[ids[0]];
  const run = (values) => {                // the same pipeline the page runs
    const input = FPV.ui.normalize(model.inputs, values);
    const result = model.compute(input);
    return { input, result, text: model.describe(input, result) };
  };
  return { FPV, model, run };
}

function near(actual, expected, tolerance) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected} ± ${tolerance}, got ${actual}`);
}

module.exports = { SITE, loadScripts, loadModel, near };
```

Running the code with `runInThisContext`, rather than in a separate context, keeps arrays and objects in Node's own realm, so strict deep-equality assertions compare model results reliably. A chapter's test file transcribes the spec's test-case table row by row:

```js
/* chapters/batteries-and-flight-time/flight-time.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadModel, near } = require('../../../tools/lib/testing.js');

const { run } = loadModel('chapters/batteries-and-flight-time/flight-time.model.js');

test('spec test case: cells=4, capacity=1500, current=25 A gives about 2.9 min', () => {
  const out = run({ cells: 4, capacity: 1500, current: 25 });
  near(out.result.minutes, 2.88, 0.01);
  assert.match(out.text, /about 2\.9 min/);
});

test('the defaults reproduce the spec test case', () => {
  near(run({}).result.minutes, 2.88, 0.01);
});

test('edge case: out-of-range and off-step inputs are clamped and snapped', () => {
  const out = run({ cells: 5, capacity: 1523, current: 0 });
  assert.deepEqual(out.input, { cells: 4, capacity: 1500, current: 1 });
});
```

### 5.7 Error isolation and debug mode

- Every component `init`, every widget `draw` and `animate`, and every event handler the framework installs runs inside `try`/`catch`. A failure is logged with the component's name and element, and never stops other components.
- Add `?debug` to any page URL (or set `fpv:v1:debug` to `true` in storage) to get a small overlay that lists initialisation errors and timings and outlines failed components.
- `tools/tests/globals.test.js` loads every site script into a stub browser context and fails if any global other than `FPV` appears. (In the prototype, it caught a stray top-level `var`.)

### 5.8 Coding rules

- One IIFE per file: `(function (FPV) { 'use strict'; … }(FPV));`. Model files use `FPV.models['id'] = (function () { 'use strict'; … }());`.
- Modern syntax is fine (`const`, arrow functions, optional chaining). ES-module syntax, `require`, `async` scripts and dynamic `import()` are not allowed in site code.
- No `innerHTML`, `outerHTML` or `insertAdjacentHTML`, except inside `FPV.ui.kit` (trusted, generated kit data); build the DOM with `FPV.dom.el`.
- No `eval`, `new Function`, `document.write`, inline handlers, `alert`, `confirm`, `prompt`, `setInterval` (use the stage loop), leftover `console.log`, or direct `localStorage` access (use `FPV.store`).
- Model files: no DOM, no timers, no `Math.random`, no `Date` — results must be reproducible.
- Text shown to readers comes from the spec (in the HTML or the model) or from the standard UI wording (§4.0); framework code invents no other copy.

---

## 6. Data: registry, progress, glossary, citations, search

### 6.1 Chapter registry

`site/assets/js/data/chapters.js` is hand-edited by the integration lead. **The array order is the reading order**, so there is no separate order number to keep in sync.

```js
/* Chapter registry. Owner: integration lead. Array order = reading order. */
FPV.data.parts = [
  { id: 'A', title: 'The landscape' },
  { id: 'B', title: 'How drones fly' }
];
FPV.data.chapters = [
  { id: 'what-is-fpv', title: 'What Is FPV?', part: 'A', minutes: 10, status: 'published' },
  { id: 'how-a-quad-flies', title: 'How a Quadcopter Flies', part: 'B', minutes: 12,
    prerequisites: ['what-is-fpv'], status: 'published' }
];
FPV.data.reference = [
  { path: 'reference/glossary.html', title: 'Glossary' },
  { path: 'reference/calculators.html', title: 'Calculators' }
];
```

`status` is `planned` (listed as "coming soon", without a link), `draft` (linked, and marked in debug mode) or `published`. Previous and next links skip planned chapters. The checker requires every chapter file to have an entry and every non-planned entry to have a file, with matching title, part, minutes and prerequisites. (The part titles above are placeholders; the curriculum decides them.)

### 6.2 Progress tracking

Progress is stored only in the reader's browser, under `fpv:v1:progress`:

```json
{
  "v": 1,
  "chapters": { "how-a-quad-flies": { "visited": "2026-11-15", "done": "2026-11-16" } },
  "quizzes": { "quad-flight-quiz": { "chapter": "how-a-quad-flies", "best": 4, "last": 3, "total": 5 } }
}
```

Checklists are stored separately (`fpv:v1:checklist:<id>`). A chapter is *visited* when it is opened and *done* when the reader presses "Mark this chapter as done" — an explicit act, which finishing the quiz suggests. The sidebar shows ticks, and the home page and roadmap show a summary and a "Continue with …" link. The roadmap page offers "Reset my progress" behind a confirmation `<dialog>`. The `v` field allows a migration if the schema ever changes. Nothing leaves the device.

### 6.3 Glossary

**Sources of truth** are plain text in the same format as the spec, so copying is mechanical:
- `site/reference/glossary/terms.txt` — the core glossary, owned by the glossary engineer;
- `site/chapters/<id>/glossary.txt` — each chapter's `:::glossary-additions`, owned by that chapter's engineer.

```text
# Glossary additions for how-a-quad-flies (copied from the lesson spec)
Thrust :: The push a propeller makes by throwing air downwards.
Yaw :: Turning left or right around the drone's vertical axis, like shaking your head.
```

Rules: one `Term :: definition` per line; at most 30 words; a definition may reference other terms as `[[Term]]`; `#` starts a comment; the slug is `FPV.fmt.slug(term)`; and a term may be defined only once across all files (a duplicate is an error for the glossary owner to resolve).

**Generated outputs** (`node tools/build-data.js`):
- `site/assets/js/data/glossary.js`: `FPV.data.glossary = { "lipo": { "term": "LiPo", "def": "…", "see": ["c-rating"], "from": "batteries-and-flight-time" }, … }`, with `[[…]]` references resolved to plain text and listed in `see`.
- The generated region of `reference/glossary.html`: an A–Z list, `<dl class="glossary"><div class="glossary__entry" id="term-lipo"><dt>LiPo</dt><dd><p>…</p><p class="glossary__from">Introduced in <a href="../chapters/…">…</a></p></dd></div>…</dl>`, with jump links and a `filter-list`. Because this page is static, every term link works without JavaScript.

**Popover behaviour** (`components/terms.js`, using `FPV.ui.popover`):
- **Click, tap or Enter** opens a popover with the term, its definition, "See also" links and "Open in the glossary". A plain click does not navigate; Ctrl-click, ⌘-click and middle-click keep normal link behaviour.
- **Hover**, only on devices with a fine pointer that can hover, opens the popover after 300 ms and closes it 200 ms after the pointer leaves both the term and the popover, so the popover itself can be hovered (WCAG 1.4.13).
- There is one shared `popover="auto"` element, so Escape and light dismiss come free. The element is moved in the DOM to just after the active term, so Tab moves into its links, and closing returns focus to the term. The term carries `aria-expanded` and `aria-controls`.
- The popover is positioned below the term (above it if there is no room) and clamped to the viewport; below 30em it docks as a bottom sheet.
- **Fallback:** without the Popover API or without JavaScript, the term is an ordinary link to its glossary entry.

### 6.4 Citations, footnotes and the global sources page

- **In the chapter:** `<a class="cite" href="#src-3">3</a>` points to `<li id="src-3">` in the chapter's Sources list (§4.3). Without JavaScript this is an ordinary footnote jump, and the browser's Back button returns.
- **With JavaScript:** `cites.js` gives each citation `aria-label="Source 3"` and, on activation, shows a popover cloned from the matching list item (title, publisher, date, link) plus "Go to the list". There is no second copy of the data.
- **The global bibliography:** `build-data.js` reads every chapter's Sources list, merges entries with the same `data-dossier` and `data-sid` (or the same normalised URL), and writes the generated region of `reference/sources.html`: one entry per source, sorted by title, each with "Cited in" links back to `chapters/<id>.html#src-n`. Entry ids are `source-<dossier>-<sid>`, in lower case.
- **Dated facts:** `check-site.js --report asof` lists every `time.asof` stamp on the site, oldest first, and warns about stamps older than 12 months. This is the maintenance worklist that keeps the guide durable.

### 6.5 Search

**The index format** (`site/assets/js/data/search-index.js`, generated and deterministic; roughly 0.5–1 MB for 40 chapters):

```js
/* GENERATED by tools/build-data.js — do not edit. */
FPV.data.searchIndex = {
  v: 1,
  pages: [                         // [URL relative to the site root, title, part, kind]
    ['chapters/how-a-quad-flies.html', 'How a Quadcopter Flies', 'B', 'chapter'],
    ['reference/glossary.html', 'Glossary', '', 'reference']
  ],
  entries: [                       // [page index, anchor, heading, text, kind]
    [0, 'thrust-in-one-picture', 'Thrust in one picture', 'A propeller throws air down…', 's'],
    [1, 'term-lipo', 'LiPo', 'A lithium-polymer battery…', 't']
  ]
};
```

The kinds are `p` (a page's introduction, the text before its first `<h2>`), `s` (a section, split at `<h2>` and `<h3>`), `t` (a glossary term), `i` (an interactive's title and goal) and `q` (a question on the "Your questions answered" page). Text inside closed `<details>` is included; navigation, scripts, SVG internals and Sources sections are not.

**The generator** (`tools/lib/search-index.js`, run by `build-data.js`) parses every page with the shared HTML parser (§8), walks `<main>`, splits it at headings with ids, collapses whitespace, and adds glossary entries from the glossary sources. Its output is sorted and contains no timestamps, so `--check` can compare it byte for byte.

**The UI** (`components/search.js`):
- The header button (or Ctrl+K / ⌘K) opens a modal `<dialog>` containing a `<form role="search">` with a labelled `<input type="search">`, a status line (`role="status"`) and an ordered list of result links. `showModal()` provides focus containment and Escape.
- On first opening, the component inserts `<script src="…/search-index.js">` (verified to work on `file://`) and shows "Loading the index…". If loading fails, it says: "Search could not load. Use the contents or the glossary instead."
- **Matching:** the query and the index are lower-cased and stripped of accents; British and American spellings are folded together (licence/license, colour/color, metre/meter); a small synonym list covers the hobby's shorthand (quad and quadcopter, ELRS and ExpressLRS). Every query word must match the start of a word in a heading or text.
- **Ranking:** an exact glossary-term match scores 12; a heading word match 10 (a prefix match 6); a page-title match 4; each occurrence in the text 1, up to 5. The top 30 results are shown, glossary definitions first, each with a breadcrumb ("Part B › How a Quadcopter Flies › Thrust in one picture") and a snippet of about 160 characters with the matches in `<mark>` (built from text nodes, never from HTML strings).
- **Keyboard:** typing filters (with an 80 ms debounce); ↓ and ↑ move between results; Enter in the field opens the first result; Escape closes. The status line announces, for example, "8 results for kv".

### 6.6 Generated artefacts

| Artefact | Built from | Read by |
|---|---|---|
| `assets/js/data/glossary.js` | `reference/glossary/terms.txt`, `chapters/*/glossary.txt` | `terms.js`, search |
| The glossary list in `reference/glossary.html` | The same | Readers (no JavaScript needed) |
| `assets/js/data/search-index.js` | All pages, glossary sources | `search.js` (lazy) |
| The bibliography in `reference/sources.html` | Every chapter's Sources list | Readers |
| The contents in `index.html` | `chapters.js` | Readers (the no-JS navigation) |
| The calculator index in `reference/calculators.html` | Every `[data-component~="interactive"]` (title, goal, link) | Readers |
| `assets/js/data/kit.js` and the gallery in `dev/kit.html` | `assets/kit/*.svg` | Widgets, engineers |

Every generated output starts with "GENERATED by tools/build-data.js — do not edit" and is written atomically (to a temporary file, then renamed), so overlapping runs never leave a half-written file.

---

## 7. Illustration system

### 7.1 Style

Flat, precise technical drawings in the field-guide manner: ink outlines, light neutral fills, one highlight colour for the subject of the diagram, and short labels set in the interface font. No gradients, shadows or filters. Every diagram is inline SVG, so it themes with the page, prints sharply, stays crisp at any zoom and costs no request.

### 7.2 Palette roles and classes

Diagrams never contain colour values. They use classes from `diagrams.css`, which map to these role tokens:

| Role token | Light | Dark | Contrast with `--d-bg`, light / dark | Typical use |
|---|---|---|---|---|
| `--d-bg` | `#FFFFFF` | `#16202A` | — | The diagram background (the plate) |
| `--d-ink` | `#1B2129` | `#E6EBF1` | 16.20 / 13.75 | Outlines and **all text** |
| `--d-muted` | `#6B7280` | `#8D99A8` | 4.83 / 5.69 | Dimension lines, grids, secondary labels |
| `--d-fill` | `#EDE7DB` | `#243140` | (fill; ink on it 13.16 / 11.03) | Neutral bodies: frames, batteries |
| `--d-fill-2` | `#DCE8F5` | `#1F3550` | (fill; ink on it 13.04 / 10.41) | Secondary bodies, sky, water |
| `--d-accent-tint` | `#FDE3D3` | `#3A2414` | (fill; ink on it 13.20 / 12.15) | The highlighted body |
| `--d-accent` | `#D9480F` | `#FF8A3D` | 4.30 / 7.03 | The subject: thrust, "you are here" |
| `--d-accent-2` | `#1C6FD1` | `#5AA9FF` | 4.95 / 6.71 | The contrasting element: airflow, the control link |
| `--d-accent-3` | `#7048E8` | `#B197FC` | 5.55 / 6.83 | A third series: the video link, radio waves |
| `--d-good` | `#2B8A3E` | `#51CF66` | 4.37 / 8.21 | Allowed or safe (always with a label) |
| `--d-bad` | `#C92A2A` | `#FF6B6B` | 5.46 / 5.94 | Not allowed or dangerous (with hatching or a label) |
| `--d-warn` | `#B35C00` | `#FCC419` | 4.72 / 10.24 | Caution (with dots or a label) |

| Class | Effect |
|---|---|
| (default) | Shapes inside `.diagram` get `fill: none; stroke: var(--d-ink); stroke-width: 2px; stroke-linecap: round; stroke-linejoin: round` from a zero-specificity `:where()` rule, so any class overrides it |
| `d-muted`, `d-accent`, `d-accent-2`, `d-accent-3`, `d-good`, `d-bad`, `d-warn` | Stroke colour |
| `d-fill`, `d-fill-2`, `d-fill-accent`, `d-fill-ink`, `d-fill-good`, `d-fill-bad`, `d-fill-warn` | Fill colour |
| `d-hatch`, `d-dots` | Fill with the shared patterns `#fpv-hatch` and `#fpv-dots` |
| `d-w1`, `d-w3`, `d-w4` | Stroke widths of 1, 3 and 4 px (2 px is the default) |
| `d-dash`, `d-dot` | Dashed (`6 4`) and dotted (`0.1 5` with round caps) strokes |
| `d-arrow`, `d-arrow-accent`, `d-arrow-accent-2` | `marker-end` with the matching arrowhead |
| `d-dim` | A dimension line: muted, 1 px, with arrowheads at both ends |
| `d-label`, `d-label-strong`, `d-label-small`, `d-label-muted` | Text: 15 units at weight 500; weight 600; 13 units; muted colour |
| `d-halo` | A background-coloured outline behind text (`paint-order: stroke`), so labels stay readable where they cross lines |

### 7.3 Sizes, strokes, labels and markers

| Class | `viewBox` width | Maximum display width | Label size | Label size on a 360 px phone |
|---|---|---|---|---|
| `diagram--s` | 240 | 15rem (240 px) | 14 units | 14 px |
| `diagram--m` (default) | 400 | 30rem (480 px) | 15 units | about 12.3 px |
| `diagram--l` | 640 | 40rem (640 px) | 22 units | about 11.3 px |

- Design at the `viewBox` width and any height up to 1.25 times the width, and prefer `diagram--m`. For wide content (for example a line-up of eight drone sizes), compose several small SVGs in a CSS grid so the layout reflows on phones, instead of drawing one wide picture.
- **Strokes** use `vector-effect: non-scaling-stroke`, so a 2 px line is 2 px at every size and in every diagram on the site.
- **Labels** are in sentence case and at most about four words long; longer explanations belong in the caption or the long description. Text is always `--d-ink` or `--d-muted`, never an accent colour: accent colours meet 3:1 for graphics but not always 4.5:1 for text. To tie a label to a coloured element, place it next to the element or use a key swatch.
- **Arrows** use the `d-arrow*` classes, which point to the frozen markers (`#fpv-arrow`, `#fpv-arrow-accent`, `#fpv-arrow-accent-2`, `#fpv-dim-start`, `#fpv-dim-end`). The markers use `markerUnits="userSpaceOnUse"`, so arrowheads scale with the drawing, like its text. Never redefine markers inside a figure: duplicate ids would break the page.
- **Never rely on colour alone.** Pair colours with a label, a pattern (`d-hatch`, `d-dots`), a dash style or an icon. Every diagram should also pass a quick look under a greyscale or deuteranopia simulation.

### 7.4 Accessibility of diagrams

Every informative SVG has `role="img"` and `aria-labelledby` pointing to its `<title>` (the spec's `alt`). Complex diagrams add the "Describe this diagram in words" disclosure (§4.3). Decorative SVGs get `aria-hidden="true"`. In forced-colours mode the roles map to system colours (§3.2). Diagrams contain no flashing and no animation; animation belongs to interactives, which honour reduced motion.

### 7.5 The illustration kit

The kit is a library of about 30 reusable parts, each drawn once to this guide's standard: a quadcopter from above (X frame) and from the side, a ducted "whoop" from above, two- and three-blade propellers, clockwise and anticlockwise rotation arrows, a brushless motor, a LiPo pack with balance lead, an XT60 connector, an ESC, a flight controller, a receiver with antenna, a video transmitter with antenna, box and slim goggles, a radio transmitter, an FPV camera, an action camera, a pilot, a spotter, a tree, a mountain ridge, a building, signal waves, wind lines, airflow streamlines, the ground, a scale bar and a map pin.

**Format:** one standalone SVG file per part in `site/assets/kit/`, using only diagram classes (no colours, no styles):

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" data-kit="quad-top" data-kit-version="1">
  <title>Quadcopter, top view (X frame)</title>
  <g class="kit kit-quad-top">
    <circle class="d-fill" cx="24" cy="24" r="18"/>
    <!-- … -->
  </g>
</svg>
```

**Sharing that works on `file://`.** An external `<use href="kit.svg#part">` does not load from local files (verified, §0.2), so the kit is shared in two ways that do work:
1. **Static figures copy the part in.** The engineer copies the `<g class="kit …">` element from the kit file, or from the gallery (`site/dev/kit.html`, which shows every part in both themes with a "Copy markup" button), and positions it: `<g class="kit kit-quad-top" data-kit="quad-top" transform="translate(140 40) scale(1.2)">…</g>`. The `data-kit` attribute keeps every copy traceable for later updates.
2. **Widgets insert parts as data.** `build-data.js` converts the kit into `site/assets/js/data/kit.js` (`FPV.data.kit = { "quad-top": { "w": 120, "h": 120, "svg": "<g …>…</g>" } }`). A page that needs it includes `kit.js` among its owned scripts, and `FPV.ui.kit('quad-top', parent, { x, y, scale })` inserts the part into an SVG stage.

### 7.6 Example figure

```html
<figure class="figure" id="fig-props-spin">
  <svg class="diagram diagram--m" viewBox="0 0 400 260" role="img" aria-labelledby="fig-props-spin-title">
    <title id="fig-props-spin-title">A quadcopter seen from above. The front-left and rear-right propellers spin clockwise; the other two spin anticlockwise.</title>
    <g class="kit kit-quad-top" data-kit="quad-top" transform="translate(110 40) scale(1.5)"><!-- copied part --></g>
    <path class="d-arrow-accent d-accent d-w3" d="M120 52 A26 26 0 0 1 160 70"/>
    <text class="d-label d-halo" x="20" y="30">Clockwise</text>
    <line class="d-dim" x1="110" y1="236" x2="290" y2="236"/>
  </svg>
  <figcaption>Opposite corners spin the same way, so the motors' twisting forces cancel.</figcaption>
</figure>
```

(The wording of the example is illustrative; real alt text, labels and captions come from the spec.)

---

## 8. Tooling

### 8.1 Commands

All tools are plain Node scripts with no dependencies, run from the project root.

| Command | Who runs it | What it does |
|---|---|---|
| `node tools/new-page.js chapter <id>` | Chapter engineers | Scaffolds `site/chapters/<id>.html` from the template and the registry (title, part, reading time, prerequisites, and the standard sections with `TODO` markers) and creates the folder with an empty `glossary.txt`. It never overwrites a file. |
| `node tools/check-site.js [page …]` | Everyone, before every hand-off | Validates the site (§8.2). Page arguments narrow the page-level rules; site-wide rules always run. Options: `--strict` (warnings fail), `--specs` (compare with the lesson specs), `--report asof`. |
| `node tools/run-tests.js [filter]` | Everyone | Runs every `node:test` suite (§8.3); a filter narrows them by path. |
| `node tools/build-data.js [--check] [--only glossary,search,…]` | Anyone, and the integration lead before each release | Regenerates every artefact in §6.6. `--check` writes nothing and fails if anything is stale. |
| `node tools/sync-frozen.js [--check]` | The architect only, at integration points | Copies the frozen regions from `site/dev/template.html` into every page, adjusting the paths for the home page. |
| `node --check <file>` | Anyone | Syntax-checks one file (the checker compiles every JS file anyway). |

### 8.2 `tools/check-site.js`

The checker is built on a small, strict HTML tokenizer (`tools/lib/html.js`) that records the line and column of every node. It requires **well-formed** HTML — every non-void element explicitly closed and every attribute value quoted — which keeps the tooling simple and catches unclosed tags that would silently break the layout. Dev pages are checked too, except for the content rules (`text/*`, `page/sections` and `registry/*`).

Rules and their severity (E = error, which fails the run; W = warning):

| Group | Rule id | Sev. | What it checks |
|---|---|---|---|
| **Page** | `html/well-formed` | E | Balanced, properly nested tags; no duplicate or unquoted attributes |
| | `page/root` | E | Doctype; `lang="en-IN"`; `data-root` matches the page's depth; valid `data-page`; `data-chapter` equals the file name |
| | `page/head` | E | Charset first; viewport; `<title>` is the `<h1>` text plus " · Zero to FPV"; a description of 50–160 characters |
| | `page/frozen` | E | Every frozen region is byte-identical to the template's (after path adjustment) and on the current version |
| | `page/owned-assets` | E | A page loads CSS and JS only from its own folder or `data/kit.js` (reference pages may also load chapter models, views and CSS); models before views |
| | `page/headings` | E | Exactly one `<h1>`; no skipped levels; `<h2>` and `<h3>` ids equal the slug of their text (standard sections excepted) |
| | `page/sections` | E | Chapters contain objectives, takeaways, for-you and sources, with sources last |
| **Ids and links** | `id/unique`, `id/format` | E | Unique, kebab-case ids (`--` allowed in compound ids); no `fpv-` prefix in owned content |
| | `id/global` | E | The ids of quizzes, checklists, flashcards, wizards and interactives are unique across the site |
| | `ref/exists` | E | Every `href="#…"`, `for`, `aria-labelledby`, `aria-describedby`, `aria-controls`, `popovertarget` and SVG `url(#…)` resolves |
| | `link/internal` | E | Relative links resolve to existing files with the **exact case** (static hosts are case-sensitive even when a laptop's disk is not), and their fragments exist; no root-relative (`/…`) or `file:` links; no links to bare folders |
| | `link/external` | E | `http` and `https` links have `target="_blank"` and `rel="noopener noreferrer"`; plain `http:` is a warning |
| | `net/offline` | E | No external resource anywhere: no remote `src`, stylesheet, font, image or iframe, and no CSS `url(http…)` |
| | `link/text` | W | Link text is not empty, "here", "click here" or "link" |
| **Components** | `component/known` | E | Every `data-component` is registered; every class exists in the framework CSS or is a `ch-` class defined in the page's own CSS (this catches typos such as `callot`) |
| | `component/contract` | E | Each block follows its §4 contract: required children, attributes, allowed values and counts (a quiz has 3–6 items, each with exactly one correct answer and matching explanations; wizard graph integrity; link-card kind and verdict; figure title; table caption and scopes; and so on) |
| | `interactive/defined` | E | Every interactive has a definition in a script the page includes, and its model is loaded before that script |
| **Inline conventions** | `term/exists` | E | Every `a.term` points to `reference/glossary.html#term-<slug>` and the slug exists in the glossary sources |
| | `term/first-use` | W | The same term is marked more than once on a page |
| | `cite/exists` | E | Every `a.cite` resolves to `#src-n` on the same page, and its text is `n` |
| | `cite/unused` | W | A source is never cited |
| | `asof/format` | E | `datetime` is `YYYY-MM` and the text reads "as of Mon YYYY" |
| | `asof/stale` | W | A stamp older than 12 months |
| | `text/spec-syntax` | E | Leftover spec syntax on a page: `:::`, `[[`, `[^`, `{asof:` |
| | `text/placeholder` | E | `TODO`, `TBD`, `FIXME` or "lorem ipsum" on a published page |
| | `text/spelling` | W | A curated list of common misspellings, and the canonical spellings of hobby terms (LiPo, ExpressLRS, Betaflight, DJI, HDZero, Walksnail and so on) |
| | `text/unit-space`, `text/rupee` | W | A number separated from its unit by a breaking space; "Rs." or "INR" in prose instead of ₹ |
| **Banned patterns** | `ban/html` | E | `type="module"`; inline `<script>`; `on…=` attributes; `javascript:` URLs; `style` attributes; `tabindex` above 0; `autoplay`; `<iframe>`, `<base>`, `<font>`, `<center>` |
| | `ban/js` | E | `import` and `export` statements; `require(` in site code (tests excepted); `fetch(`; `XMLHttpRequest`; `eval(`; `new Function`; `document.write`; `localStorage` or `sessionStorage` outside `core/`; `innerHTML`, `outerHTML` and `insertAdjacentHTML` outside the allow-list; `alert(`, `confirm(`, `prompt(`; `debugger`. Warnings: `setInterval`, `console.log` |
| | `ban/model` | E | In `*.model.js`: `document`, `window`, `addEventListener`, `querySelector`, `Math.random`, `Date` and timers |
| | `ban/css` | E | `!important` (except in the reduced-motion block); colour literals outside `tokens.css`; `@font-face`; `@import` in page CSS; unscoped chapter selectors or unprefixed chapter classes; non-standard breakpoints (W) |
| **Assets and budgets** | `asset/exists`, `asset/orphan` | E / W | Referenced files exist; files under `site/` that nothing uses (tests, `.txt` sources and `dev/` excepted) |
| | `js/syntax` | E | Every `.js` file under `site/` and `tools/` compiles (with `vm.Script`, equivalent to `node --check`) |
| | `budget/*` | E | The budgets in §9.3 |
| **Data** | `registry/*` | E | Chapter files and registry entries match one to one; titles, parts, minutes and prerequisites agree; ids are unique |
| | `glossary/*` | E | Source lines are well-formed; at most 30 words; unique terms and slugs; `[[…]]` references resolve |
| | `generated/fresh` | E | `build-data.js --check` passes |
| | `spec/drift` | W | (With `--specs`.) The registry and page agree with the lesson spec's front matter, and `glossary.txt` matches the spec's block |

The output is one line per finding, clickable in editors, followed by a summary. The exit code is 0 (clean), 1 (errors) or 2 (the checker itself failed):

```text
site/chapters/how-a-quad-flies.html:212:9  error  term/exists  Glossary term "esc-firmwares" not found (did you mean "esc-firmware"?)
site/chapters/how-a-quad-flies.html:340:3  warn   cite/unused  Source 7 is never cited
✖ 1 error, 1 warning — 3 pages, 1,204 links, 88 ids checked in 0.4 s
```

The rules live in `tools/lib/rules/*.js`, one file per group, each with fixtures: `tools/tests/fixtures/good/*.html` must pass, and each `fixtures/bad/<rule-id>.html` must trigger exactly that rule. The component contracts are encoded once, in `tools/lib/schema.js`, and the tests also check the schema against the gallery pages, so the gallery, the schema and this document cannot drift apart unnoticed.

### 8.3 Tests

`node tools/run-tests.js` finds `site/**/*.test.js` and `tools/tests/**/*.test.js` and runs them with Node's built-in runner (`node --test <files>`), passing its output and exit code through. Test files are CommonJS, use only `node:test` and `node:assert/strict`, and load site code through `tools/lib/testing.js`.

The framework suites, each owned by the work package that owns the code under test:

| Suite | Checks |
|---|---|
| `fmt.test.js` | Every row of the `FPV.fmt` table in §5.4, including `-0`, the 10,000 grouping threshold, lakh and crore |
| `store.test.js`, `progress.test.js` | Storage that throws, returns garbage or is missing; the in-memory fallback; schema migration |
| `globals.test.js` | Loading every site script adds no global except `FPV` |
| `tokens.test.js` | Every required colour pair meets its ratio in both themes; the two dark-token blocks are identical |
| `models.test.js` | **Every** `*.model.js` on the site, automatically: well-formed inputs (defaults inside their ranges, steps that fit the ranges, labels and units present); `compute` returns finite numbers for every combination of each input's minimum, default and maximum (sampled when there are more than 2,000 combinations); every declared output exists in the result; `describe` returns a non-empty sentence |
| `controls.test.js` | `FPV.ui.normalize`: clamping, snapping, floating-point clean-up, invalid options |
| `table.test.js`, `quiz.test.js`, `wizard.test.js`, `search-ranking.test.js` | The pure helpers attached to those components |
| `html.test.js`, `css.test.js`, `check-site.test.js` | The parsers and every checker rule, against fixtures |
| `glossary.test.js`, `bibliography.test.js`, `search-index.test.js` | The generators, against small fixture sites |

Chapter suites (`site/chapters/<id>/*.test.js`) transcribe the spec's test-case table row by row (§5.6) and add the spec's edge cases. `models.test.js` adds a safety net that no chapter has to write.

### 8.4 `tools/build-data.js` and the search-index builder

One command builds every generated artefact (§6.6) from its sources, in a fixed order: glossary → kit → contents → calculators → bibliography → search index. Each generator is a pure function in `tools/lib/` (`glossary.js`, `kit.js`, `bibliography.js`, `search-index.js`) that takes parsed inputs and returns strings, so tests can exercise it without touching the disk. Generated regions are replaced through `tools/lib/regions.js`, which refuses to write if a region's markers are missing or duplicated. Output is deterministic (sorted, without timestamps), which makes `--check` an exact comparison.

### 8.5 Scaffolding and template sync

- `new-page.js` is why most chapters start out correct: the head, the frozen regions, the chapter head and the standard sections come from the template and the registry, never from memory. The `TODO` markers it leaves make the checker fail until they are replaced.
- `sync-frozen.js` is how the shared shell changes after v1 without 45 hand edits. It rewrites only the text between frozen markers, so it is safe even on pages that are being edited, but by convention the architect runs it only at integration points.

### 8.6 Definition of done for any page

1. `node tools/check-site.js <page>` reports no errors, and every remaining warning is explained in the hand-off report.
2. `node tools/run-tests.js` passes, including a test for every row of every spec test-case table.
3. `node tools/build-data.js --check` passes (run `build-data.js` without `--check` if it does not).
4. The manual pass in §9.1 and step 11 of §10 is done.

---

## 9. Accessibility, responsive layout, performance, print

### 9.1 WCAG 2.2 AA

| Criterion | How the framework meets it | Verified by |
|---|---|---|
| 1.1.1 Non-text content | Figure `<title>` required; the stage is `role="img"` named by `describe()`; decorative SVG hidden | Checker; reviewer |
| 1.3.1 Info and relationships | Semantic markup in every contract; `th` with `scope`; fieldset and legend; lists | Checker |
| 1.3.2 Meaningful sequence | DOM order is reading order; the grid never reorders content | Template |
| 1.4.1 Use of colour | Text labels on callouts, myths, quiz feedback and messages; patterns and labels in diagrams | Contracts; reviewer |
| 1.4.3 and 1.4.11 Contrast | Token pairs of at least 4.5:1 for text and 3:1 for outlines, the focus ring and diagram roles, in both themes | `tokens.test.js` |
| 1.4.4, 1.4.10 and 1.4.12 Resize, reflow, text spacing | `rem` units; one column at 320 CSS px with no sideways scrolling except inside table and slide containers; no fixed-height text boxes | Manual (zoom to 400%) |
| 1.4.13 Content on hover or focus | Popovers are dismissible (Escape), hoverable and persistent | Contract |
| 2.1.1 and 2.1.2 Keyboard, no trap | Native controls; documented keys; dialogs and popovers close with Escape | Manual |
| 2.1.4 Character key shortcuts | Search uses Ctrl+K or ⌘K; arrow keys act only inside focused components | Contract |
| 2.2.2 Pause, stop, hide | Nothing advances on its own; animations have Play/Pause and stop off-screen | Stage helper |
| 2.3.1 Three flashes | Interactives must not flash | Reviewer |
| 2.4.1 Bypass blocks | Skip link to `<main>` | Template |
| 2.4.2 and 2.4.6 Page titles, headings and labels | Title and heading rules | Checker |
| 2.4.4 Link purpose | The link-text rule; link cards use the resource title | Checker |
| 2.4.7 and 2.4.11 Focus visible, focus not obscured | A 3 px focus ring with offset; `scroll-padding-top` under the sticky header; popovers placed so that they do not cover the focused term | `base.css`; manual |
| 2.5.3 Label in name | Visible labels start the accessible names ("Dark theme", "Search") | Contract |
| 2.5.7 Dragging movements | No drag-only interaction; every draggable value also has a control | Widget API |
| 2.5.8 Target size (minimum) | At least 24 × 24 px everywhere, and 44 × 44 px for primary touch targets | CSS; manual |
| 3.1.1 and 3.1.2 Language | `lang="en-IN"`; `lang` on non-English phrases | Checker |
| 3.2.6 Consistent help | "How to use this guide" in the same place in every footer | Template |
| 3.3.2 Labels or instructions | Every control labelled, with units and hints | Controls helper |
| 4.1.2 Name, role, value | Native elements; `aria-pressed` and `aria-expanded` kept in sync | Contracts |
| 4.1.3 Status messages | Live regions for widget summaries, quiz feedback, search counts, table filters and checklist progress | Contracts |

**The manual pass for every page:** keyboard only; a screen-reader smoke test (VoiceOver on macOS or iOS, NVDA on Windows, TalkBack on Android — at least one desktop and one mobile screen reader per release); zoom to 200% and 400%; forced colours; reduced motion; both themes; JavaScript disabled.

### 9.2 Responsive strategy (360–1600 px)

- Mobile-first CSS: the base styles are the 360 px phone layout, and breakpoints only add to it (§3.5). Reflow is verified down to 320 CSS px.
- **Phones:** one column, 16 px gutters, the chapter list in a popover drawer (`popover="auto"` gives Escape, light dismiss and a sensible focus order for free), the TOC as a collapsible box, interactives stacked (stage → readouts → controls), tables and slide decks scrolling sideways only inside their own containers, and 44 px touch targets.
- **Tablets:** the same flow with labelled header buttons; interactives switch to side-by-side when *their container* is at least 40rem wide.
- **Laptops and desktops:** the sidebar appears at 1024 px and the TOC column at 1280 px; prose is capped at 68ch and wide blocks at 56rem; from 1600 px everything is centred.
- Media and diagrams scale with `width: 100%; height: auto` up to their maximum size, and interactive stages reserve their space with `aspect-ratio`, so nothing jumps when they load.

### 9.3 Performance budget

Enforced by the checker (sizes uncompressed, as they are on `file://`):

| Item | Budget |
|---|---|
| External requests | 0 |
| Framework CSS (all files) | ≤ 80 KB |
| Framework JS loaded on every page (core, ui, components) | ≤ 100 KB |
| Data loaded on every page (`chapters.js` + `glossary.js`) | ≤ 90 KB |
| One chapter page's HTML, inline SVG included | ≤ 250 KB |
| A chapter's own JS / CSS | ≤ 60 KB / ≤ 8 KB |
| One raster image / all raster images on a page | ≤ 150 KB / ≤ 400 KB |
| `kit.js` (opt-in) / `search-index.js` (lazy) | ≤ 60 KB / ≤ 1.5 MB |
| Web fonts | None |

Run-time targets, measured in Chrome DevTools with 4× CPU throttling on a representative chapter: framework initialisation under 50 ms; no long task over 100 ms during load; input-to-redraw under 16 ms in widgets; cumulative layout shift under 0.05. The practices that get us there: deferred scripts, no fonts to download, lazy interactives, a lazy search index, `loading="lazy"` with `width` and `height` on images, reserved stage space, animation only while visible, and a device-pixel-ratio cap of 2 on canvases.

### 9.4 Print

`print.css` is the last layer, so it always wins:
- It forces the light tokens and black text on white, and hides the header tools, sidebar, TOC, pager, search, popovers and every `js-only` element.
- It shows authored markup instead of enhanced UI: interactives print their fallback, quizzes print their questions with lettered options, wizards print every node, and slides stack as cards. All `<details>` elements are opened before printing and restored afterwards (a small `beforeprint`/`afterprint` handler in the core).
- It prints the URL after external links in link cards and Sources lists (`a[href^="http"]::after { content: " (" attr(href) ")"; }`), since paper cannot be clicked.
- Callouts keep their label and get a solid border instead of relying on the tint. `break-inside: avoid` applies to callouts, figures, link cards and table rows, and headings avoid breaking away from the text that follows them.
- "Print this checklist" prints a single checklist with empty boxes — a pre-flight list to take to the field.
- A short print footer reads: "Printed from Zero to FPV — check the as-of dates; rules and prices change."

---

## 10. How to build a chapter from a lesson spec

You own `site/chapters/<id>.html` and `site/chapters/<id>/`. Nothing else.

1. **Read the whole spec** (`teaching/lessons/<id>.md`), including the teacher's notes. List every directive it uses, its interactives and their test cases, and note the chapter's "hero" interactive. Open the gallery (`site/dev/components.html`) beside it.
2. **Scaffold:** run `node tools/new-page.js chapter <id>`. Check that the generated title, part, reading time and prerequisites match the spec's front matter; if the registry disagrees with the spec, report it (do not edit the registry).
3. **Fill in the head:** the meta description is one plain sentence drawn from the hook or the first objective.
4. **Transcribe the prose section by section,** in the spec's order. Each `##` heading becomes an `<h2>` whose id is the slug of its text. Apply §4.1 for terms, citations, as-of stamps, cross-links, numbers and units. Copy the teacher's words exactly, but fix spelling mistakes and typos as you go (the engineer standard allows it); never change a fact, number, caveat, as-of date or citation. If something looks wrong, build it as written and report it.
5. **Blocks:** for each directive, copy the pattern from the gallery and replace the content. Never invent markup; if no pattern fits, raise a change request.
6. **Figures:** draw each `:::figure` as inline SVG following §7, starting from kit parts. The alt text becomes the `<title>`; add a long description if the diagram needs one.
7. **Interactives,** in this order:
   1. Write `<widget>.model.js`: the Inputs table becomes `inputs`; the Model becomes `compute`; the Outputs and their messages become `outputs` and `result.message`; the Accessibility wording becomes `describe`; the Data becomes commented constants with their `[^n]`.
   2. Write `<widget>.test.js` with one `test()` per row of the spec's test-case table, plus its edge cases. Run `node tools/run-tests.js <id>` until it passes.
   3. Write the view `<widget>.js`: `FPV.defineInteractive(id, { model, stage, draw })`, adding `animate` only if the spec asks for motion.
   4. Write the HTML block with the learning goal and the spec's no-JS fallback.
   5. Add the scripts to the page's owned slot (the model before the view, and `kit.js` first if used) and, only if needed, `<id>.css`.
8. **Glossary:** copy the spec's `:::glossary-additions` lines into `site/chapters/<id>/glossary.txt`, then run `node tools/build-data.js` so that popovers and search include them.
9. **Sources:** transcribe the spec's Sources list (§4.3), with sequential `src-n` ids, `data-dossier`, `data-sid` and the external-link attributes.
10. **Check:** run `node tools/check-site.js site/chapters/<id>.html`, `node tools/run-tests.js` and `node tools/build-data.js --check`. Fix everything, and justify any warning that remains.
11. **Look at it** by double-clicking the file (`file://`): in both themes; at 360, 768, 1280 and 1600 px; with the keyboard only; with reduced motion; with JavaScript disabled (every word, figure and fallback must still be there); and in print preview.
12. **Review it against the spec,** section by section: every section, callout, figure, interactive, quiz, link card, citation and as-of stamp must be present and faithful.
13. **Report:** what you built; the checker and test results; problems found in the spec (facts that look wrong, missing data, ambiguous wording) for the teacher; and change requests for the framework.

**Cheat sheet**

| In the spec | On the page |
|---|---|
| `## Section title` | `<h2 id="section-title">Section title</h2>` |
| `[[Term]]` or `[[Term\|text]]` | `<a class="term" href="../reference/glossary.html#term-<slug>">…</a>` |
| `[^n]` | `<a class="cite" href="#src-n">n</a>` |
| `{asof: YYYY-MM}` | `<time class="asof" datetime="YYYY-MM">as of Mon YYYY</time>` |
| `(chapter:id#slug)` | `href="id.html#slug"` |
| `:::name{…}` | The §4.3 pattern for `name` |
| Interactive "Inputs", "Model", "Outputs", "Accessibility", "Test cases" | `model.inputs`, `compute`, `outputs` and `message`, `describe`, `*.test.js` |
| Interactive "No-JS fallback" | `.interactive__fallback` |
| `:::glossary-additions` | `chapters/<id>/glossary.txt` |
| `## Sources` | The `.sources` list with `src-n` ids |

---

## 11. Work packages for the framework build

### 11.1 Phases

| Phase | Who | Output |
|---|---|---|
| 0. Contracts | The architect | This document adopted as `process/standards/site-architecture.md`; the empty directory tree; a registry seed with placeholder chapters |
| 1. Build | Seven builders in parallel (below) | Framework files, gallery pages, tests |
| 2. Integration | The integration lead with engineering reviewers | Every tool green on every gallery page; the §0.2 table repeated in Firefox and Safari; an accessibility pass; the `v1.0.0` tag and the freeze |
| 3. Pages | Chapter engineers in parallel, one chapter each; reference-page engineers for the questions, roadmap and about pages and the home-page content | Pages built with the §10 recipe |

During phase 1, every builder codes against the APIs and markup in §2–§8, not against each other's unfinished code. Two small dependencies are front-loaded: WP1 delivers `boot.js`, `fpv.js` and `fmt.js` first (in roughly the first quarter of the phase), and WP7 delivers `tools/lib/html.js` and `regions.js` first, because WP6's generators parse pages with them. Until then, builders work on CSS, markup, gallery pages and pure helpers, which need neither.

### 11.2 The seven work packages

Each builder edits only the files listed for their package.

**WP1 — Core runtime and test harness**
- **Owns:** `site/assets/js/core/boot.js`, `core/fpv.js`, `core/fmt.js`, `core/progress.js`; `tools/lib/testing.js`, `tools/run-tests.js`; `tools/tests/fmt.test.js`, `store.test.js`, `progress.test.js`, `globals.test.js`, `models.test.js`.
- **Provides:** §2.4, §5.1–§5.4, §5.6 and §5.7, and the generic model test.
- **Done when:** every `FPV.fmt` example in §5.4 is a passing test; an error thrown in a demo component leaves the rest of a gallery page working; the debug overlay works; `globals.test.js` passes on the whole site.

**WP2 — Design system, page template and illustration kit**
- **Owns:** `site/assets/css/fpv.css`, `tokens.css`, `base.css`, `layout.css`, `utilities.css`, `print.css`, `diagrams.css`; `site/assets/js/components/theme-toggle.js`; `site/assets/img/*`; `site/assets/kit/*.svg`; `site/dev/template.html`, `site/dev/components.html`, `site/dev/dev.js` and `site/dev/kit.html` (except its generated region); the shell of `site/index.html` (except its generated region); `tools/tests/tokens.test.js`.
- **Provides:** §2.1–§2.3, §3 and §7: the frozen regions, the tokens and the kit parts.
- **Done when:** the template passes the checker; type, colour and spacing specimens appear in both themes on `components.html`; the kit gallery shows every part in both themes and in forced colours; `tokens.test.js` passes.

**WP3 — Content blocks**
- **Owns:** `site/assets/css/content.css`; `site/assets/js/components/table.js`, `checklist.js`, `slides.js`; `site/dev/gallery-content.html`; `tools/tests/table.test.js`, `checklist.test.js`.
- **Provides:** the contracts for the hook, objectives, callouts (all nine types), myth, deeper, nerd, link card, figure frame, formula, table, steps, timeline, checklist, slides, takeaways, for-you, next and sources blocks, and the inline term, citation and as-of styles.
- **Done when:** every contract appears in the gallery in every state (including the no-JS and error states) at 360 and 1280 px in both themes.

**WP4 — Learning blocks**
- **Owns:** `site/assets/css/learning.css`; `site/assets/js/components/quiz.js`, `flashcards.js`, `wizard.js`; `site/dev/gallery-learning.html`; `tools/tests/quiz.test.js`, `wizard.test.js`.
- **Provides:** the quiz, flashcard and wizard contracts, plus the pure helper `FPV.components.wizard.validateGraph(graph)`, which the checker reuses.
- **Done when:** each component works with the keyboard and with a screen reader, degrades to its no-JS form, and saves quiz scores through `FPV.progress`.

**WP5 — Interactive-widget framework**
- **Owns:** `site/assets/js/ui/controls.js`, `ui/stage.js`, `ui/interactive.js`; `site/assets/css/interactive.css`; `site/dev/gallery-widgets.html` and the folder `site/dev/gallery-widgets/`, holding two reference widgets with models and tests (an SVG calculator like the one in §5.5, and a canvas animation, such as a spinning propeller, that demonstrates DPR handling, resizing, off-screen pausing and reduced motion); `tools/tests/controls.test.js`.
- **Provides:** §5.5 (`FPV.ui.normalize`, `controls`, `stage`, `colors` and `kit`) and the `interactive` component.
- **Done when:** the reference widgets show every §5.5 behaviour, including a sharp canvas on a 2× display, pausing when scrolled away, and no autoplay under reduced motion.

**WP6 — Wayfinding, glossary, citations, search and data generators**
- **Owns:** `site/assets/js/ui/popover.js`; `site/assets/js/components/site-nav.js`, `toc.js`, `pager.js`, `terms.js`, `cites.js`, `search.js`, `filter-list.js`, `progress-summary.js`; `site/assets/css/navigation.css`; `site/assets/js/data/chapters.js` (the seed); `tools/build-data.js`; `tools/lib/glossary.js`, `bibliography.js`, `search-index.js`, `kit.js`; `site/reference/glossary.html`, `sources.html`, `calculators.html` and `site/reference/glossary/terms.txt` (with about ten sample terms); `site/dev/gallery-wayfinding.html`; `tools/tests/glossary.test.js`, `bibliography.test.js`, `search-index.test.js`, `search-ranking.test.js`.
- **Provides:** §4.4 and §6.
- **Done when:** on a fixture site of three chapters, the glossary, bibliography, contents, calculator index and search index generate deterministically; popovers, the drawer and search work with a keyboard, by touch and with a screen reader; and everything falls back to plain links without JavaScript.

**WP7 — Quality tooling**
- **Owns:** `tools/check-site.js`, `tools/new-page.js`, `tools/sync-frozen.js`; `tools/lib/html.js`, `css.js`, `regions.js`, `schema.js`, `spec.js`, `report.js` and `tools/lib/rules/*`; `tools/tests/html.test.js`, `css.test.js`, `check-site.test.js` and `tools/tests/fixtures/**`.
- **Provides:** §8.1, §8.2 and §8.5.
- **Done when:** every rule in §8.2 has a passing good fixture and a triggering bad fixture, and the whole site (galleries and template) is checked in under two seconds.

### 11.3 Dependency map

```
WP1 core (boot, fpv, fmt) ─────────► everyone (namespace, dom, store, fmt)
WP2 tokens and template ───────────► WP3, WP4, WP5, WP6 (token names fixed by §3; template by §2)
WP7 html.js and regions.js ────────► WP6 (build-data parses pages and writes regions)
WP4 wizard.validateGraph ──────────► WP7 (the checker reuses it)
WP3, WP4, WP5, WP6 gallery pages ──► WP7 (the schema is tested against the galleries)
All ───────────────────────────────► Phase 2 integration ─► v1.0.0 freeze ─► pages
```

---

## 12. Trade-offs, alternatives and open decisions

### 12.1 Trade-offs we accept

| Choice | Cost | Why it is still right |
|---|---|---|
| The sidebar and pager are rendered by JavaScript from the registry | Without JavaScript, navigation goes through "Contents" on the home page | Static navigation would put a copy of the chapter list in 45 files, and every reordering would touch pages that other engineers are editing |
| Kit parts are copied into figures | Improving a kit part does not update existing figures | External sprites do not work on `file://`; figures are bespoke anyway; `data-kit` makes the copies easy to find |
| About 25 separate framework scripts, no bundle | More requests on a static host | No build step, readable stack traces and one owner per file; HTTP/2 and `file://` make the cost negligible, and the frozen region keeps the list consistent |
| Well-formed HTML is required | Slightly more verbose markup | A small, dependency-free parser can then check everything reliably, and unclosed tags are caught early |
| Generated files are committed | Someone must run `build-data.js` | The site opens with no build, and the checker catches staleness |
| Strict chapter CSS | Occasional change requests | Pages stay consistent, and one chapter cannot break another chapter or the framework |
| No MathJax or KaTeX | Formulas are limited to MathML Core and plain text | Beginner formulas are simple, and there is no external dependency or download |

### 12.2 Alternatives considered

- **Web components (custom elements).** They work as classic scripts, but authored custom tags mean nothing without JavaScript and need extra effort to stay accessible. Rejected: content first wins.
- **A Markdown-to-HTML static-site generator.** It would remove transcription work, but it adds a build step and a parser to maintain, and the spec format is richer than plain Markdown. The markup contracts here are generator-friendly, though, so a **one-shot drafting tool** (`tools/draft-from-spec.js`, which turns a lesson spec into a first draft of `<main>` using the §4 patterns, to be checked and finished by hand) is a good stretch goal for WP7 after v1. It would raise fidelity further without making the site depend on a build.
- **External SVG sprites with `<use>`.** Verified broken on `file://` (§0.2).
- **A folder of JSON data files.** `fetch()` of local files fails on `file://` (§0.2).

### 12.3 Decisions for the lead architect

1. **Spacing before %:** "80%" (common in Indian English) or "80 %" (SI style, as in the spec format's example)? It is one constant in `fmt.js` either way; the teaching style guide should decide.
2. **Planned chapters in the navigation:** show them as "coming soon" (which sets expectations) or hide them until they are published?
3. **Progress backup:** add "Download my progress" (a JSON file built with a Blob URL, which works offline) to the roadmap page, given that storage on `file://` depends on the browser?
4. **The drafting tool** (§12.2): schedule it for after v1, or not at all?
