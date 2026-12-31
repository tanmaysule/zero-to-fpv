# Project Charter — "Zero to FPV" (India edition)

> Every agent working on this project reads this file first. It is the single source of truth for
> *why* we are doing this, *who* it is for, and *how* we work.

## 1. The learner and the dream

The learner is an adult in **India** with **zero** experience of drones, electronics or aviation.
They want to start **FPV (First-Person View) drones as a lifelong hobby**. The dream:

> Go to a scenic place, put on goggles, and fly a drone around as if *I* were the one flying.

**The learner's chosen path (November 2026): learn by building.** They want to build their own
FPV drone and treat building as part of the learning. India bans importing complete drones but not
parts, so the guide puts the build path (simulator → a ready-made tiny whoop bought in India →
their own build from parts) at its centre, with ready-made and DJI routes as alternatives.

They are curious, motivated and willing to read deeply — but today they are "pretty new and confused".
Our job is to build their **mental model from scratch** and get it *right*.

## 2. North Star (the goal every agent serves)

Build a **trustworthy, interactive, beginner-first website** that takes this learner from zero to the
point where they:

1. **See the whole map** — know the types of drones that exist and exactly which corner FPV occupies.
2. **Understand how FPV drones work** — physics, energy, electricity, radio/video — well enough to
   reason about trade-offs instead of memorising them.
3. **Know the legal reality in India** (and the basics abroad) — what needs a licence/registration,
   where they may fly, what can be imported or carried in.
4. **Choose a path with confidence** — buy vs. build, which ecosystem, what gear, what it costs in ₹,
   which brands are trusted.
5. **Know how to learn to fly** — modes, simulators, the realistic timeline, safe practice.
6. **Have a concrete roadmap to the dream** — scenic, cinematic FPV flying, done safely and legally.

When in doubt, ask: *"Does this move the learner closer to confidently starting FPV in India and
flying a scenic place safely and legally?"* If not, it is out of scope.

## 3. The learner's own questions (must ALL be answered, explicitly)

1. How many types of drones are there?
2. What are the tiny drones, and what are the bigger ones?
3. How long (and how far) can each type fly?
4. How much do they weigh?
5. Which ones need a licence in India?
6. Which ones can be imported, or brought in from abroad? (A friend travelling to India could
   bring one.)
7. How do the different companies compare in reviews and reputation?
8. Should I build one myself? How long would it take me to build one?
9. What does each option cost? How long would it take to learn, and to build one?
10. What basics do I need to read up on and understand — aerodynamics? voltage? energy?
11. How long does it take to learn to fly?
12. How many flight modes are there, and what does each company offer?
13. Even though I'm only interested in FPV, what other types of drones exist — so I know which
    sub-area I belong to?
14. Everything else a newcomer needs but didn't know to ask.

## 4. Non-negotiable principles

1. **Truth first.** Every non-trivial fact is traceable to a trustworthy, *current* source
   (see `process/standards/sourcing-standard.md`). Uncertainty is labelled, never hidden.
   Volatile facts (laws, prices, products, firmware, import rules) carry an **"as of"** date.
2. **Beginner first.** No unexplained jargon. Intuition → picture → numbers → formula.
3. **India first, world-aware.** Indian law, ₹ prices, Indian retailers, Indian geography and
   climate — plus what matters when buying or flying abroad.
4. **Decision-oriented.** Every chapter ends with *what this means for you*.
5. **Honest and independent.** No brand shilling, no affiliate links, trade-offs stated plainly.
6. **Safety and legality are non-negotiable.** We never present an illegal or unsafe shortcut as OK.
7. **Interactive where interaction teaches.** No gimmicks; every widget must teach a relationship.
8. **Durable.** Dated facts, listed sources, easy to update later.
9. **Link or build (the learner's explicit instruction).** For every subsection: if excellent,
   current, trustworthy material already exists on the open web, **link to it** and tell the learner
   plainly to go read/watch it — with a one-line *why* and *what to look for*. If it does not exist
   (outdated, not beginner-friendly, not India-aware, or just not good enough), **we build the best
   material on that topic ourselves**, iterating with as many kinds of agents as it takes. Our own
   material must be better than anything we could have linked to.

## 5. Platform requirements (from the learner)

- **Desktop and mobile:** the guide must be a pleasure to read and use on a phone *and* on a laptop.
- **GitHub Pages:** the learner will publish it on GitHub Pages, so it must be a pure static site
  that works from a sub-path URL — and also when `site/index.html` is simply double-clicked.
- Details: `process/standards/hosting-and-devices.md` (binding for all engineering).

## 6. Today's date and recency

The project runs in **November 2026**. "Current" means *as of November 2026*. Agents must search for
2025–2026 developments on anything volatile and must not present 2021–2023 information as current
without confirming it has not changed.

## 7. Roles (the team)

| Role | File | Job |
|---|---|---|
| Guardian (leadership) | `process/roles/guardian.md` | Keep everyone on the North Star, own the dimension map, find gaps, stop drift |
| Researcher | `process/roles/researcher.md` | Deep-research ONE topic, write a cited dossier |
| Fact reviewer (devil's advocate) | `process/roles/fact-reviewer.md` | Try to break the dossier: sources, recency, correctness |
| Teacher | `process/roles/teacher.md` | Turn verified research into lessons a beginner understands |
| Teaching reviewer | `process/roles/teaching-reviewer.md` | Beginner-persona, pedagogy and fact-integrity review of lessons |
| Engineer | `process/roles/engineer.md` | Build the site and interactives from teachers' specs |
| Engineering reviewer | `process/roles/engineering-reviewer.md` | Review code quality, a11y, correctness, spec-conformance |

## 8. Process (pipeline)

```
Guardians: charter + dimension map  ──►  research/topic-map.json
      │
      ▼
Researchers ⇄ Fact reviewers (multi-round, until PASS or escalated)  ──►  research/dossiers/*.md
      │                                                                 research/reviews/<id>/*.md
      ▼
Guardians: coverage audit → gap topics → more research (loop until dry)
      │
      ▼
Teachers: curriculum (judge panel) → lesson specs ⇄ teaching reviewers  ──►  teaching/
      │
      ▼
Engineers: architecture + design system ⇄ eng reviewers; chapters + interactives
           ⇄ eng reviewers + teacher acceptance + fact-integrity  ──►  site/
      │
      ▼
Guardians: final audit (beginner walkthrough, all questions answered) → fixes → ship
```

## 9. Folder map

```
PROJECT.md                 ← this charter
README.md                  ← how to open the site, what is where
process/roles/*.md         ← role instructions ("prompts") for every agent type
process/standards/*.md     ← sourcing standard, templates, architecture standard
research/topic-map.json    ← the dimension map (owned by guardians)
research/dossiers/<id>.md  ← one verified research dossier per topic
research/reviews/<id>/     ← every review round and response (the audit trail)
teaching/                  ← curriculum, style guide, lesson specs, teaching reviews
site/                      ← the website (open site/index.html; this folder is what GitHub Pages publishes)
guardians/                 ← guardian reports, status, decisions log
tools/                     ← scripts (site checker, smoke tests, unit tests, search index, research digest)
qa/                        ← screenshots and QA artefacts (not published)
.github/workflows/pages.yml← GitHub Pages deployment (publishes site/)
```

## 10. House rules for agents

- Only edit files your task assigns to you. Shared files have an owner; request changes in your report.
- Never fabricate a source, URL, quote, price, spec or legal provision. "Not verified" is an
  acceptable answer; a confident invention is not.
- No git commands in this project.
- Write in plain, correct English. Indian English spelling is fine; be consistent within a file.
- When you quote or paraphrase the learner's questions, use the clean wording in §3 — never
  reproduce typos from their original messages.

### Tooling rules (learned from failures — follow them)
- **You are a subagent.** Never call `mcp__ccd_turn__update_plan` or `mcp__ccd_turn__wrap_up` —
  those belong to the orchestrator's UI and will be rejected.
- **Never use the shared browsers** (`mcp__Claude_Browser__*`, `mcp__claude-in-chrome__*`): they are
  one browser shared with the learner and every other agent. **Pages that need JavaScript** (map
  viewers and portals such as DigitalSky, eGCA and DGCA; prices that load by script; "Loading…"
  pages): `node tools/render.js <url>` — your own private headless Chrome. `--links` lists every link
  (find the PDF), `--grep "pattern"`, `--eval "js"` to select/click (await allowed), `--shot x.png`.
  Our own site pages: `node tools/smoke.js`. Use `mcp__chrome-devtools__*` only if your task
  explicitly assigns it to you.
- **Reading the web from this machine (it is in India):** `tools/fetch <url>` prints readable text
  for HTML and PDF pages, follows redirects, gets past most certificate problems and bot walls
  (expired or self-signed certificates are labelled "TLS: NOT VERIFIED"), and supports
  `--grep "pattern"`. Use it whenever `WebFetch` fails ("unable to fetch", ECONNREFUSED, timeouts,
  certificate errors). If it says the site did not answer, the site is down for us too: don't retry
  it — use a mirror (egazette.gov.in, indiankanoon.org, prsindia.org, pib.gov.in) or another source.
  Dead hosts seen in search results: egazette.nic.in → use egazette.gov.in; future.indiankanoon.org →
  use indiankanoon.org with the same `/doc/<id>/`.
- **PDFs:** never open a PDF with the Read tool (it needs `poppler`, which is not installed). Use
  `tools/fetch <pdf-url>` or `tools/bin/pdftext <file.pdf> [first] [last]` (OCR runs automatically
  on scanned pages; `--ocr` forces it).
- **Reddit:** reddit.com blocks scripts, and WebSearch refuses `allowed_domains: ["reddit.com"]`
  (error 400). Use `node tools/reddit.js search "<query>" [--sub a,b] [--after YYYY-MM-DD]
  [--comments]` and `node tools/reddit.js thread <url-or-id>`.
- **GitHub (firmware releases, configs):** never call `api.github.com` yourself — it allows 60
  requests per hour for this whole Mac, shared by every agent, then returns "API rate limit
  exceeded" instead of data (scripts fail with "string indices must be integers"); `gh` cannot read
  public repos here. Use `node tools/github.js releases <owner/repo>` (dates, Latest/Pre-release),
  `notes <owner/repo> <tag|latest>`, `tags`, `commits <owner/repo> [path]`, `ls <owner/repo> [path]`,
  `file <owner/repo> <path> [--grep "x"]` — they read github.com pages, not the API.
- **The shell is zsh. Never write `echo =====` or `echo ====ARMING`:** a word starting with `=` is a
  command lookup in zsh, so it fails *and everything after it in the command is skipped* (the most
  common failure in this project). Write `echo '====='` or `echo ---` instead.
  Never name a variable `path` (it *is* `$PATH` in zsh and breaks every command); quote URLs and any
  word containing `?`, `*` or `[` — options too: `grep -r --include='*.md'`; a glob that matches
  nothing is an error ("no matches found") and the command does not run; `grep` exiting 1 just
  means "no match".
- **macOS has no `timeout` command:** `timeout 120 node tools/render.js …` runs *nothing*, and with
  `2>&1 | grep …` the error is hidden, so the page looks empty. Don't wrap our tools — render.js
  stops by itself after 100 s and tools/fetch gives up within the Bash tool's 2 minutes. For
  anything else set the Bash tool's `timeout` parameter (up to 600000 ms).
- **Bash tool limits:** foreground `sleep` is blocked — for a long job use `run_in_background: true`
  (you are told when it ends) instead of sleep-and-check. Create files with the Write tool, not big
  `cat > file <<'EOF'` blocks of code (those can trip the shell safety check and be refused).
- **Don't guess URLs or domains.** Find them with WebSearch, then open them.
- **Be polite to websites:** ≤ 1 request every 2–3 s per site; on HTTP 429 stop using that site for
  at least 10 minutes (web.archive.org rate-limits this machine quickly — use it sparingly).
- **No software installs** (brew, pip, npm). If a tool is missing, say so in your report.
- Never put personal data about the learner anywhere.
