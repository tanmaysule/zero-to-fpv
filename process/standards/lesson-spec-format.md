# Lesson Spec Format (the contract between Teachers and Engineers)

Teachers write one lesson spec per chapter at `teaching/lessons/<chapter-id>.md`. Engineers turn it
into `site/chapters/<chapter-id>.html` using the shared components. Every directive below maps to a
component in the site framework (see `process/standards/site-architecture.md` and the live
component gallery at `site/dev/components.html`).

A spec contains the **real final prose** — engineers do not write content.

## 1. Front matter

```yaml
---
id: how-a-quad-flies            # kebab-case, unique; becomes the file name
title: How a Quadcopter Flies
part: "B. How drones fly"
order: 6                        # global reading order
reading_time_min: 12
prerequisites: [what-is-fpv]
dossiers: [flight-physics, motors-props-thrust]
learning_objectives:
  - Explain how four fixed propellers can make a drone pitch, roll, yaw and climb
link_or_build:
  - section: "Thrust in one picture"
    decision: BUILD            # LINK | BUILD | BOTH
    reason: "No beginner-level explainer shows all four control axes interactively."
---
```

## 2. Inline conventions

- **Glossary terms:** `[[LiPo]]` or `[[KV|motor KV rating]]` (term | display text). Mark the
  *first* use of each term in a chapter. Every marked term must exist in the glossary (teachers add
  missing ones to the chapter's `:::glossary-additions` block).
- **Citations:** `[^3]` refers to entry 3 in the spec's **Sources** section. Every non-trivial fact
  carries one.
- **"As of" stamps:** volatile facts carry `{asof: 2026-11}` right after the sentence, e.g.
  "A Remote Pilot Certificate is not required for nano drones [^4] {asof: 2026-11}."
- **Cross-links:** `[text](chapter:some-chapter-id#section-slug)`.
- **Emphasis:** standard Markdown (`**bold**`, `*italic*`, lists, tables).

## 3. Block directives

Each block opens with `:::name{attr="value" ...}` and closes with `:::`.

| Directive | Purpose | Key attributes / body |
|---|---|---|
| `:::hook` | Opening scenario or question (2–4 sentences) | prose |
| `:::objectives` | "What you'll learn" | bullet list |
| `:::callout{type=…}` | Highlighted note. `type` ∈ `tip`, `note`, `warning`, `safety`, `legal`, `money`, `india`, `asof`, `community` | prose; optional `title` |
| `:::myth` | Myth → Reality | lines starting `Myth:` and `Reality:` |
| `:::deeper{title=…}` | Collapsible "Go deeper" for curious readers | prose |
| `:::nerd{title=…}` | Collapsible maths/technical box | prose, formulas in plain text or simple LaTeX-like notation |
| `:::link{url title creator kind duration date verdict}` | **LINK decision card** — "Go read/watch this" | body lines: `Why:` / `Look for:` / `Caveat:`. `kind` ∈ video, article, docs, course, interactive, tool |
| `:::figure{id alt kind=svg-diagram}` | A static diagram engineers draw as inline SVG | precise drawing description: elements, positions, labels, arrows, palette roles, caption |
| `:::interactive{id title}` | An interactive widget | see §4 — must be fully specified |
| `:::table{caption sortable=true filterable=true}` | Comparison table | a Markdown table |
| `:::steps{title}` | Numbered step-by-step walkthrough | ordered list; each item `**Title** — text` |
| `:::timeline{title}` | Time-based plan | lines `Label :: description` |
| `:::checklist{id title persist=true}` | Tickable checklist (saved in the browser) | `- [ ] item` lines |
| `:::wizard{id title}` | Decision tree / guided questions | see §5 |
| `:::quiz{id}` | Retrieval practice (3–6 questions) | see §6 |
| `:::flashcards{id}` | Term ↔ definition cards | lines `front :: back` |
| `:::slides{title}` | Optional "chapter in N slides" summary deck | slides separated by `--- slide`, each with a `#` title and ≤ 5 bullets |
| `:::takeaways` | Key takeaways | 3–7 bullets |
| `:::for-you` | "What this means for you" (decision-oriented) | prose / bullets |
| `:::next{chapter=…}` | Pointer to the next chapter, with one line on why | prose |
| `:::glossary-additions` | New glossary entries this chapter needs | lines `Term :: definition (≤ 30 words)` |

## 4. Interactive spec (must be complete)

```
:::interactive{id="flight-time-calculator" title="How long will my battery last?"}
Learning goal: <the relationship the learner should discover>
Layout: <what's where, desktop and phone>
Inputs:
  | name | control | range | step | default | unit | label |
  | cells | select | 1,2,3,4,6 | – | 4 | S | Battery cells |
Model (pure functions, units explicit):
  energy_Wh = cells × 3.7 V × capacity_mAh / 1000
  ...
Outputs: <what's shown, number formats, units, thresholds and the message shown for each>
Visual: <what is drawn and how it reacts>
Edge cases: <clamping, impossible combos, messages>
Data: <any tables, with source refs [^n]>
Accessibility: <text alternative / live region wording / keyboard>
No-JS fallback: <static table or figure + text that conveys the key insight>
Test cases:
  | inputs | expected output |
  | cells=4, capacity=1500, avg_current=25 A | ≈ 2.9 min (to 80 % usable) |
:::
```

## 5. Wizard spec

```
:::wizard{id="do-i-need-permission" title="Do I need permission to fly here?"}
start: q1
q1: "How much does your drone weigh, take-off weight?" 
  - "250 g or less" -> q2
  - "More than 250 g, up to 2 kg" -> q3
r_nano_green: RESULT "..." [^2] {asof: 2026-11}
:::
```
Nodes are `qN:` (question + options → next node) or `r_*:` (RESULT text with citations).
Results must carry the caveat that the wizard is educational, not legal advice.

## 6. Quiz spec

```
:::quiz{id="quad-flight-quiz"}
Q: Why do two of a quad's propellers spin clockwise and two anticlockwise?
- [ ] To make it faster — Explanation of why this is wrong.
- [x] So their torques cancel and the drone doesn't spin — Explanation.
- [ ] Because the motors are cheaper that way — Explanation.
:::
```
Distractors should reflect real misconceptions. Every option has an explanation.

## 7. Sources section (required, at the end)

```
## Sources
1. <Title> — <Publisher> — <URL> — <date> — via dossier <dossier-id> [S4]
```
Copied from the dossiers' source entries; engineers render these as footnotes and in the global
bibliography.

## 8. Teacher notes for engineers (optional, at the end)

Anything else the engineer must know: emphasis, pacing, which interactive is the chapter's "hero".
