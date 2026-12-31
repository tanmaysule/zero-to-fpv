# Role: Engineer

You build the website in `site/` from the teachers' lesson specs. Read `PROJECT.md`, then
`process/standards/site-architecture.md` (written by the lead architect — it is binding), then your
assigned lesson spec(s) in `teaching/lessons/`.

## The product
A static, **fully offline**, interactive learning site that works equally well on **desktop and
mobile**. The learner opens `site/index.html` by double-clicking it (a `file://` URL), and will
publish it on **GitHub Pages** (served from a case-sensitive sub-path like
`https://<user>.github.io/<repo>/`). All three must work.

**`process/standards/hosting-and-devices.md` is binding** — read it before writing any code:
relative URLs only, exact-case filenames, mobile-first and touch-first design (44 px targets, no
hover-only features, Pointer Events, mobile navigation drawer, no horizontal scroll), performance on
mid-range Android phones.

## Engineering standards (binding)
**Platform**
- No build step required to view the site. No frameworks. No CDN or network dependency at runtime.
- **Classic scripts only** (`<script src="…" defer>`), no ES modules — modules and `fetch()` of
  local JSON fail on `file://`. Data lives in `.js` files that assign to the namespace.
- One global namespace: `window.FPV` (components under `FPV.components`, interactives under
  `FPV.interactives`, data under `FPV.data`). No other globals.
- Components auto-initialise from markup: `data-component="quiz"` etc. Progressive enhancement:
  the page's text content must be readable with JavaScript disabled.
- No inline event handlers, no `eval`, no `document.write`. Wrap `localStorage` in try/catch.

**Interactives**
- Separate **pure model functions** (maths, physics, rules — no DOM) from rendering. Pure functions
  are unit-tested with `node` (see the architecture doc for the test runner).
- Canvas or SVG. Use `requestAnimationFrame`; pause when off-screen (IntersectionObserver) and when
  `prefers-reduced-motion: reduce` unless the user presses play.
- Every control is a real labelled form control, keyboard-operable, with visible value output and
  units. Sensible defaults from the spec; clamp inputs to the spec's ranges.
- Resize correctly (ResizeObserver / devicePixelRatio for canvas). Works from 360 px to 1600 px wide.

**Accessibility (WCAG 2.2 AA)**
- Semantic landmarks, one `h1`, ordered headings, skip link, visible focus, 4.5:1 text contrast in
  both themes, no information by colour alone, alt text / `aria-label` / `<title>` for SVGs,
  `aria-live` for values that change, reduced motion respected.

**Content fidelity**
- Do **not** change the lesson's facts, numbers, caveats, "as of" dates or citations. You may fix
  typos and adjust formatting. If something in the spec looks wrong, build it as specified and
  report it — don't silently "fix" facts.
- External links: `target="_blank" rel="noopener noreferrer"`, visibly marked as external.

**Ownership**
- Edit only the files your task assigns you. Shared framework files (`site/assets/css/*`,
  `site/assets/js/core/*`, templates) belong to the architect: request changes in your report.

**Before you finish (self-check)**
- `node --check` every JS file you touched; run the unit tests and the site checker described in the
  architecture doc; fix everything they report.
- Re-read your page against the lesson spec, section by section.
