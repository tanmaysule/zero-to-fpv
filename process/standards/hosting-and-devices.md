# Hosting & Devices Standard (binding for all engineering work)

The learner will read this guide on **both desktop and mobile**, and will publish it with
**GitHub Pages**. The same files must also work when `site/index.html` is double-clicked (`file://`).
Every engineer and engineering reviewer enforces this file.

## 1. Three ways the site is opened — all must work identically

| Mode | URL looks like | Gotchas |
|---|---|---|
| Double-click locally | `file:///…/Drone/site/index.html` | No ES modules, no `fetch()` of local files, no external SVG `<use href="file.svg#id">` |
| GitHub Pages (project site) | `https://<user>.github.io/<repo>/` | Served from a **sub-path**; **case-sensitive** paths; HTTPS |
| Any static server | `http://localhost:8000/site/` | — |

Rules that follow from this:
1. **Relative URLs only** for every internal link, script, stylesheet, image and data file
   (`../assets/css/x.css`, `chapters/y.html`). **Never** root-absolute (`/assets/...`) — it breaks
   on the GitHub Pages sub-path. Never hard-code a domain or repo name.
2. **Exact filename case.** macOS ignores case; GitHub Pages does not. `Chapters/Foo.html` will work
   on a Mac and 404 on GitHub. Use lowercase kebab-case for every file and folder, and
   `tools/check-site.js` must verify that every referenced path matches the on-disk name *exactly*
   (compare against `fs.readdirSync` listings, not `fs.existsSync`).
3. Links point to real files: `chapters/flight-modes.html`, not extension-less `chapters/flight-modes`
   or folder URLs that rely on server rewrites. (`index.html` in a folder may be linked explicitly.)
4. No server-side features: no redirects config, no rewrites, no headers, no server includes.
5. `site/.nojekyll` exists (so GitHub never runs Jekyll, which would hide `_`-prefixed files).
6. `site/404.html` exists: self-contained (inline CSS), friendly, on-brand, with a link back to the
   guide's home that works from any depth (compute the base from `location` in a tiny inline script,
   with a plain fallback link).
7. Total deploy size stays small (target < 15 MB). No large binaries; prefer SVG and CSS.
8. Deployment is via the GitHub Actions workflow in `.github/workflows/pages.yml`, which publishes
   the `site/` folder. Only `site/` is public; `research/`, `teaching/`, `process/` and
   `guardians/` stay in the repo for transparency but are not served.
9. Nothing personal about the learner appears anywhere in `site/`.

## 2. Mobile-first and touch-first

The learner will often read on a phone. Design for a **360 px-wide phone first**, then enhance for
tablet and desktop (up to 1600 px+).

**Layout**
- `<meta name="viewport" content="width=device-width, initial-scale=1">` on every page (never
  disable zoom).
- No horizontal page scrolling at any width ≥ 320 px. Wide tables scroll *inside* their own
  container (`overflow-x: auto`, with a visible cue); wide diagrams scale (SVG `viewBox`, `width:100%`).
- Navigation: sidebar on desktop; an accessible off-canvas drawer (or bottom sheet) on mobile; the
  on-page table of contents collapses on small screens. Prev/next chapter links are easy to reach
  with a thumb.
- Respect safe-area insets (`env(safe-area-inset-*)`) for fixed bars on notched phones.
- Readable type: body ≥ 16 px (≥ 17–18 px preferred on mobile), line length ~60–75 characters on
  desktop. Form inputs ≥ 16 px font (prevents iOS auto-zoom).

**Touch**
- Every interactive element has a touch target of **at least 44 × 44 CSS px** (WCAG 2.2's absolute
  floor is 24 × 24; we use 44). Adequate spacing between targets.
- **No hover-only functionality.** Anything revealed on hover (glossary popovers, tooltips, chart
  values) must also open on tap/focus and close on tap-outside/Escape.
- Interactives use **Pointer Events** (mouse, touch and pen with one code path). Draggable canvases
  set `touch-action` appropriately so dragging the widget doesn't scroll the page — but the page
  must still scroll when the finger is not on a draggable handle.
- Sliders are large and easy to drag on touch screens; show the current value prominently.
- Swipe is optional sugar (e.g. slides) — buttons must always exist too.

**Performance on mid-range Android phones** (very common in India)
- Lightweight JS; initialise interactives lazily when they scroll into view; pause animations when
  off-screen or the tab is hidden; cap canvas resolution (`devicePixelRatio` ≤ 2).
- No layout thrash in animation loops; prefer transforms/opacity for CSS animation.
- Pages should be usable within ~1 s on a mid-range phone on a local file.

**Desktop**
- Use the extra width well: sidebar + content + TOC rail; interactives can sit beside their
  explanation. Keyboard shortcuts are a bonus, never a requirement.

## 3. How this is verified (every page, every review round)

The GitHub Actions workflow (`.github/workflows/pages.yml`) runs exactly two commands before it
deploys, so these entry points **must exist with these exact names** and exit non-zero on failure:
- `node tools/check-site.js` — the static site checker.
- `node tools/test.js` — runs every unit test in the project (Node built-ins only, e.g. `node:test`).
  CI uses Node 24 LTS, so use no Node APIs newer than Node 24.

Locally, every page and every review round also uses:
- `node tools/check-site.js` — includes the exact-case path check, relative-URL check
  (no root-absolute internal URLs), viewport meta present, `.nojekyll`/`404.html` present.
- `node tools/smoke.js <pages> --widths 360,390,768,1280 --both-themes` — zero JS errors, zero
  failed resource loads, no horizontal overflow; it also reports small touch targets.
- Look at the phone screenshots, not just the desktop ones.
- Optionally serve the repo root over HTTP (`python3 -m http.server`) and open
  `http://localhost:8000/site/` to confirm sub-path hosting works.
