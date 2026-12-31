# Site v1 handbook: how to write a chapter page

The short guide for chapter authors (November 2026). It replaces the full framework in
`site-architecture.md` for v1; only that document's §3 design system is in force. Binding as well:
`hosting-and-devices.md` (file://, GitHub Pages, phones).

**See every component working, with copyable markup:** open `site/dev/components.html`.
**Start every chapter from:** `site/dev/template.html`.

## 1. Where things live

| What | Where | Who edits |
|---|---|---|
| Your chapter | `site/chapters/<chapter-id>.html` (id from `teaching/curriculum-v1.json`) | You |
| Your glossary terms | `site/assets/data/glossary/<chapter-id>.js` (already created, empty) | You only |
| Your interactive code, if long | `site/chapters/<chapter-id>.js` (optional) | You |
| Your images, if any | `site/chapters/img/<chapter-id>-<name>.svg` (prefer inline SVG) | You |
| Design system, behaviour, widgets | `site/assets/css/site.css`, `site/assets/js/site.js`, `site/assets/js/widgets.js` | Site kit owner — request changes in your report |
| Chapter list, menu, prev/next | `site/assets/data/course.js` — generated, never edit | `node tools/build-course.js` |
| Seed glossary | `site/assets/data/glossary.js` | Site kit owner |
| Research library | `site/library/` — generated | `node tools/build-library.js` |

Rules from the hosting standard: lowercase kebab-case file names; **relative URLs only** (`../assets/…`,
never `/assets/…`); link real files (`../chapters/x.html`, never a folder); no `type="module"`, no
`fetch()`, no CDNs, no fonts, no external scripts. Everything must work by double-clicking the file.

## 2. Start from the template

1. Copy `site/dev/template.html` to `site/chapters/<chapter-id>.html`. Paths are already right
   (both folders are one level below `site/`).
2. Set `<body data-chapter="<chapter-id>">`, the `<title>` (“Chapter title · Zero to FPV”),
   the `<meta name="description">` (the curriculum summary) and the glossary script:
   `<script src="../assets/data/glossary/<chapter-id>.js"></script>`.
3. Fill the chapter header: kicker `Part X · Part title · Chapter N`, the `<h1>` (exactly one per
   page), the lede (curriculum summary), minutes, the as-of badge, 3–5 “What you’ll learn” outcomes
   and the learner questions it answers (wording in `course.js` → `questions`).
4. Keep the **v1 draft** note right after the header.
5. Replace every CAPITALISED placeholder. Delete what you don’t use.

You do not write the menu, the on-page contents, the reading-progress bar, prev/next links or the
“Mark chapter done” button: `site.js` builds them from `course.js` and your headings.

**Order of a chapter:** header → draft note → hook (1–2 paragraphs) → sections (`h2`, with `h3`
inside) → “Check yourself” (quiz and/or flashcards) → Key takeaways → What this means for you →
Sources. Give every `h2`/`h3` a short, unique, lowercase `id` (`id="flight-time"`); search and the
contents use them. Headings inside callouts, cards, quizzes and expanders are left out of the contents.

## 3. Components (exact markup is in the gallery)

| Component | Root markup | Notes |
|---|---|---|
| Chapter header | `<header class="chapter-head">` with `.kicker`, `h1`, `.lede`, `ul.chapter-meta`, `.learn` | One per chapter |
| Draft note | `<p class="status-note"><span class="badge badge--draft">v1 draft</span><span>…</span></p>` | Keep in v1 |
| As-of badge | `<span class="badge badge--asof"><time datetime="2026-11">As of Nov 2026</time></span>` | On every volatile fact block |
| Callout | `<div class="callout callout--TYPE" role="note"><p class="callout__title">Label</p><p>…</p></div>` | TYPE: `tip`, `note`, `warning`, `safety`, `legal`, `money`, `india`, `asof`, `community` (and `unsure`). Optional short title: `<p class="callout__title">Warning <span>Cheap chargers</span></p>` |
| Myth vs reality | `<div class="myth" role="note">` → `.myth__head`, `.myth__pair` → `.myth__side--myth` / `.myth__side--real` each with `.myth__label` | One myth per block |
| Go read / watch this | `<article class="link-card">` → `.link-card__kicker` (“Go watch this” + `<span class="badge">Video · 12 min</span>`), `.link-card__title > a`, `.link-card__meta` (creator · date), `dl.link-card__notes` with `Why`, `Look for`, `Caveat` (`<div class="caveat">`) | Exact title; never invent a URL |
| Go deeper / nerd box | `<details class="deeper"><summary><span class="deeper__kind">Go deeper</span> Title</summary><div class="deeper__body">…</div></details>`; nerd box adds `deeper--nerd` and kind “Nerd box” | Chapter must read fine with them closed |
| Figure | `<figure class="figure" id="fig-x"><div class="figure__art"><svg viewBox="0 0 400 …" role="img" aria-labelledby="…"><title/><desc/>…</svg></div><figcaption><strong>Figure N.</strong> …</figcaption></figure>` | See §4 |
| Table | `<div class="table-wrap"><table class="table" data-sortable><caption>…</caption>…</table></div>` | Always wrapped (scrolls on phones). `th scope`, `class="num"` for numbers, `data-value` for sort values, `data-sort="none"` to disable a column. `table--compare` for comparison tables |
| Steps | `<ol class="steps"><li><p class="steps__title">…</p><p>…</p></li></ol>` | Numbered automatically |
| Timeline | `<ol class="timeline"><li><p class="timeline__when">Week 1</p><p>…</p></li></ol>` | |
| Checklist | `<div class="checklist" data-component="checklist" id="check-…"><p class="checklist__title">…</p><ul><li><label><input type="checkbox"> …</label></li></ul></div>` | `id` required (ticks are saved in the browser); `checklist--columns` for two columns |
| Quiz | `<div class="quiz" data-component="quiz" id="quiz-…">` → `fieldset.quiz__item` → `legend.quiz__q`, `ul.quiz__options` → `li.quiz__opt` (`data-correct` on the right one) with `<label><input type="radio" name="UNIQUE"> …</label><p class="quiz__why">…</p>` | Every option gets its own explanation. Radio `name` unique per question |
| Flashcards | `<div class="flashcards" data-component="flashcards" id="cards-…"><p class="flashcards__title kicker">…</p><dl class="flashcards__list"><div class="flashcard"><dt>Term</dt><dd>Meaning</dd></div>…</dl></div>` | 5–12 cards |
| Key takeaways | `<section class="takeaways" aria-labelledby="takeaways"><h2 id="takeaways">Key takeaways</h2><ul>…</ul></section>` | 3–6 bullets |
| What this means for you | `<section class="for-you" aria-labelledby="for-you"><h2 id="for-you">What this means for you</h2>…</section>` | The decision for a beginner in India |
| Citation | `<a class="cite" href="#src-3">[3]</a>` right after the punctuation; several: `[3][5]` as two links | Opens the source in a popover; links to the list |
| Sources | `<section class="sources-section" aria-labelledby="sources"><h2 id="sources">Sources</h2><ol class="sources"><li id="src-1">…</li></ol></section>` | Numbered in order of first citation; `id="src-N"` must match position (checked) |
| Glossary term | `<a class="term" data-term="lipo" href="../reference/glossary.html#term-lipo">LiPo</a>` | Link a term at its first use in each section, not every time |

**Links.** Every external link: `target="_blank" rel="noopener noreferrer"` (checked). Links inside
the guide are relative: `../chapters/power-and-batteries.html#flight-time`.

**Colour means something.** Teal = you can touch it; marigold = your journey/progress; amber and
red = caution only. Don’t colour text yourself; use the components.

## 4. Figures (inline SVG)

- `viewBox` about **400 units wide** (≤ 480). Text is 16 units by default (`t-small` = 13), so it
  stays readable on a 360 px phone. Wider drawings make text too small on phones.
- Colour only with role classes, so dark mode works with no extra drawing: stroke `s-ink`, `s-muted`,
  `s-accent` (the thing the reader changes), `s-journey`, `s-force`, `s-air`, `s-power`, `s-signal`,
  `s-good`, `s-bad`, `s-warn`, `s-ground`, `s-grid`; fill `f-…` with the same names plus `f-paper`,
  `f-soft`, `f-sky`, `f-accent-soft`, `f-none`; text `t-muted`, `t-small`, `t-bold`, `t-accent`,
  `t-journey`; helpers `dashed`, `w-1`/`w-2`/`w-3`. No colour literals.
- Always `<title>` and `<desc>`, and a caption that says what to notice. Prefix every `id` inside
  the SVG with the figure id (`fig-axes-arrow`) so ids never clash.
- **Never draw India’s national outline or borders.** Use a map pin and place names.

## 5. Interactives with widgets.js

An interactive is a `figure.widget` with a no-JavaScript fallback, plus a short script at the end of
`<body>` (or in `site/chapters/<chapter-id>.js`, loaded with `<script src="<chapter-id>.js">`).
Only build one when it teaches a relationship (principle 7). Full working example: the
thrust-to-weight demo in the gallery.

```html
<figure class="widget" id="flight-time-widget" aria-labelledby="flight-time-widget-title">
  <div class="widget__head"><p class="kicker">Interactive</p>
    <p class="widget__title" id="flight-time-widget-title">How battery size changes flight time</p></div>
  <p class="widget__fallback" data-fallback>Turn on JavaScript to try this. In short: …</p>
  <figcaption>Try: …</figcaption>
</figure>
<script>
(function () {
  var W = FPV.widgets, fmt = FPV.fmt;
  var p = W.panel('#flight-time-widget');            // controls beside the view on wide screens
  var cap = W.slider(p.controls, { label: 'Battery capacity', min: 300, max: 2000, step: 50, value: 1300, unit: 'mAh' });
  var cells = W.select(p.controls, { label: 'Cells', options: [['4', '4S'], ['6', '6S']], value: '6' });
  var hd = W.toggle(p.controls, { label: 'Carry an HD camera', value: false });
  var out = W.output(p.outputs, { label: 'Flight time', unit: 'min', primary: true });
  var chart = W.chart(p.view, { type: 'line', title: 'Flight time vs capacity', x: { label: 'mAh' }, y: { label: 'minutes', min: 0 } });
  W.bind([cap, cells, hd], function (v) {             // runs now and on every change
    var minutes = /* your model */ 0;
    out.set(fmt.num(minutes, 1), minutes < 3 ? 'warn' : null, 'optional note');
    chart.update([{ name: 'Your quad', data: [[300, 1], [2000, 6]], markers: [[v[0], minutes]] }]);
  });
})();
</script>
```

- **Controls:** `W.slider`, `W.select`, `W.toggle` — each has `.value`, `.set(v)`, `.on(fn)`; labels,
  units, live values and 44 px targets are built in. `W.output(parent, {label, unit, primary, note})`
  → `.set(text, level, note)`; level `good` | `warn` | `bad` colours the readout (always with words).
- **Chart:** `W.chart(parent, {type: 'line' | 'bar', title, x, y, series})` → `.update(series)`. Line
  series `{name, data: [[x, y]…], markers, dashed}`; bar series `{data: [[label, value, {series: 1-4}]…]}`.
  Axis `{label, min, max, format}`. Lines are labelled at their ends; the summary becomes the SVG’s
  accessible name.
- **Canvas:** `W.stage(parent, {height | aspect, animate, label, draw(ctx, w, h, t, dt)})` → `.redraw()`,
  `.play()`, `.pause()`, `.color('--svg-accent')` (resolve theme colours; never hard-code). It caps
  devicePixelRatio at 2, resizes itself, pauses off-screen and in hidden tabs, and starts paused with a
  Play button when the reader prefers reduced motion. Call `.redraw()` after inputs change.
- **Numbers:** `fmt.num(150000)` → `1,50,000`; `fmt.inr(150000)` → `₹1,50,000`;
  `fmt.inrShort(150000)` → `₹1.5 lakh`; `fmt.sig(x, 3)`. Always Indian digit grouping.
- Put any non-trivial maths in a pure function; if it matters, add a test as
  `site/chapters/<chapter-id>.test.js` (it is picked up by `node tools/test.js`).
- Pointer events only; no hover-only behaviour; sliders are `touch-action: pan-y`, so the page
  still scrolls.

## 6. Glossary terms

Each chapter owns one file, so parallel authors never edit the same file:
`site/assets/data/glossary/<chapter-id>.js`.

```js
FPV.addTerms('power-and-batteries', {
  'internal-resistance': { term: 'Internal resistance', def: 'Resistance inside a battery that turns some energy into heat and makes voltage sag under load.' },
  'lihv': { term: 'LiHV', def: 'A LiPo variant charged to 4.35 V per cell instead of 4.2 V, for a little more energy.', aka: ['high-voltage lipo'] },
});
```

- Keys: lowercase-kebab, unique across the whole guide. **Check the seed list first**
  (`site/assets/data/glossary.js`, about 55 terms: fpv, lipo, mah, cell-count, c-rating, kv, esc,
  flight-controller, vtx, elrs, acro-mode, angle-mode, uin, rpc, digitalsky …) and link to those
  instead of redefining them. A duplicate key is an error.
- `def`: plain English, at most 25 words, no undefined jargon.
- Your page loads your file in `<head>`; `site.js` loads every other chapter’s file in the
  background, so you may link terms defined by other chapters.
- The checker fails on a `data-term` that is not defined anywhere.

## 7. Writing for phones

The learner often reads on a 360 px phone. Keep paragraphs short; tables narrow (or accept the
sideways scroll); figures ~400 units wide; no content that needs hover. Don’t add CSS unless you
must; if you do, put it in a `<style>` block scoped to your widget’s id, using only tokens
(`var(--c-…)`, `var(--svg-…)`), and say why in your report.

## 8. Checks to run before you hand in

```sh
node tools/build-course.js       # after adding a chapter file: puts it in the menu, home page and prev/next
node tools/check-site.js         # links, exact case, anchors, glossary terms, sources numbering, one h1 …
node tools/test.js               # unit tests
node tools/build-search.js       # refresh the search index
node tools/smoke.js site/chapters/<id>.html --widths 360,390,768,1280 --both-themes --shots qa/screenshots/<id>
```

Smoke must show zero errors and no horizontal overflow. “Touch targets < 44px: input 20x20” notes
are expected for checkboxes and radios: the whole 44 px label row is the target. **Open the phone
screenshots and look at them.** Then try the page by double-clicking it (file://): open a glossary
term, a citation, the quiz, the menu on a narrow window, and the dark theme.
