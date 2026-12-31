# Zero to FPV — India edition

A beginner-first, interactive field guide to FPV (first-person view) drones, built by a team of
research, review, teaching, engineering and leadership agents. Works on desktop and mobile.

## Read it

- **On this computer:** open `site/index.html` in a browser (double-click works; no internet or
  installation needed).
- **On the web:** <https://tanmaysule.github.io/zero-to-fpv/> — on any device. On a phone, use the
  browser's "Add to Home Screen" to install it, and "Save the guide for offline use" (in the footer) to
  read it with no signal.

## How it is published

GitHub Pages publishes only the `site/` folder, using GitHub Actions (repository **Settings → Pages →
Source: GitHub Actions**). Every push to `main` runs `.github/workflows/pages.yml`: it runs the site checks
and unit tests, rebuilds the offline file list, and then deploys `site/` to
<https://tanmaysule.github.io/zero-to-fpv/>, usually within two minutes. The **Actions** tab shows progress.

All links inside `site/` are relative, so the guide works under the `/zero-to-fpv/` sub-path, from a local
server and from a double-clicked file alike.

## What is where

- `site/` — the website (this is what gets published).
- `PROJECT.md` — why and how it was made: goal, the learner's questions, principles, team, process.
- `research/dossiers/` — one research dossier per topic, every fact cited;
  `research/reviews/` — the devil's-advocate review trail.
- `teaching/` — curriculum, style guide, lesson designs and teaching reviews.
- `guardians/` — leadership reports, decisions and status.
- `process/` — the instructions each agent role followed, plus the standards.
- `tools/` — `check-site.js` (site checker), `test.js` (unit tests), `smoke.js` (headless-Chrome
  smoke test and screenshots), `research-digest.js` (research overviews).

## Developer checks

```bash
node tools/check-site.js
```

```bash
node tools/test.js
```

```bash
node tools/smoke.js site/index.html --widths 360,1280 --both-themes
```

After changing any file in `site/`, refresh the offline file list (the deploy workflow also rebuilds it;
`node tools/check-site.js` warns while it is out of date):

```bash
node tools/build-offline.js
```

Offline mode (the service worker `site/sw.js` and the "Save the guide for offline use" control) only runs
over http(s), never on `file://`. To try it the way GitHub Pages serves it, run `node tools/serve.js` and open
`http://localhost:8123/repo/`. The end-to-end test saves the guide, goes offline and checks pages, a
calculator, a checklist, search and a new-build update in headless Chrome:

```bash
node tools/smoke-offline.js
```

## Status

**v2 is complete (27 November 2026).** 19 chapters (new: "Scenic India: where to fly"), a reference section
(questions answered, roadmap, glossary, field cards, about), full-text search, offline mode on GitHub Pages,
and a research library of 63 fact-checked dossiers. Every chapter was fact-reviewed, teaching-reviewed and
revised against one facts register (`guardians/canonical-facts-v2.md`) and one path decision
(`guardians/decisions/002-learner-path-v2.md`). See `guardians/release-v2.md` for what changed, the honest
status and the backlog (`guardians/release-v1.md` for v1).

- **Open it locally:** double-click `site/index.html` (works from `file://`, no server or internet).
- **Publish it:** push to `main`; see "How it is published" above.
