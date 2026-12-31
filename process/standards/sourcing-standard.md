# Sourcing Standard

Every fact a beginner will rely on must be traceable to a source that a careful expert would trust,
and that is current enough for the kind of fact it is. This file defines "trustworthy" and "current".

## 1. Source tiers

### Tier A — Primary / authoritative
- **Indian government & regulators:** egazette.gov.in (Gazette notifications), civilaviation.gov.in
  (Ministry of Civil Aviation), dgca.gov.in, digitalsky.dgca.gov.in, pib.gov.in (Press Information
  Bureau), dgft.gov.in (import policy), cbic.gov.in / cbic-gst.gov.in (customs, GST), dot.gov.in & WPC
  wing (radio spectrum), indiacode.nic.in, bcasindia.gov.in, state government / police / forest /
  ASI notifications.
- **Foreign regulators & standards bodies:** faa.gov, easa.europa.eu, caa.co.uk, fcc.gov, ICAO, IATA
  (lithium battery guidance), airline official pages.
- **Manufacturers' official pages, manuals, spec sheets** (dji.com, betafpv.com, emax-usa.com /
  emaxmodel.com, geprc.com, iflight.com / iflight-rc.com, radiomasterrc.com, caddxfpv.com /
  walksnail, divimath.com (HDZero), team-blacksheep.com, etc.) — for that manufacturer's own specs.
- **Official project documentation & release notes:** betaflight.com, expresslrs.org, INAV & ArduPilot
  docs / GitHub releases, edgetx.org, Bluejay / AM32 repos.
- **Academic / educational institutions:** NASA (e.g. grc.nasa.gov), university course material,
  peer-reviewed papers.

### Tier B — Reputable secondary
- Established FPV experts with a long public track record: Oscar Liang (oscarliang.com), Joshua
  Bardwell, Chris Rosser, UAV Tech, and comparable.
- Established retailers' technical knowledge bases (e.g. GetFPV Learn) — for explanations, not for
  "best product" claims.
- Drone/tech journalism: DroneDJ, DroneXL, DPReview, The Verge, Engadget, Tom's Guide, TechRadar,
  Ars Technica.
- Major news outlets: The Hindu, Indian Express, Hindustan Times, Times of India, Economic Times,
  Mint, Business Standard, Moneycontrol, Reuters, Bloomberg, BBC.
- Law-firm or policy explainers on Indian drone law (e.g. PRS Legislative Research, reputable Indian
  law firms) — good for interpretation; the statute itself is Tier A.
- Battery University and similar long-standing technical references.
- Indian retailers' product pages — **for ₹ price and availability data only**.

### Tier C — Community (use with care, label clearly)
- Reddit (r/fpv, r/Multicopter, r/drones, r/IndianDrones-type subs), IntoFPV, RCGroups, Facebook
  groups, Discord, YouTubers without an established track record.
- Allowed **only** for: community consensus on practices and opinions, anecdotal experiences (e.g.
  customs experiences), and "what people commonly recommend". Always labelled as community input.
- **Never** the sole source for legal, safety-critical, or numeric-spec claims.

### Not acceptable
- SEO content farms, auto-generated "Top 10 best drones" listicles without evidence of testing,
  AI-generated sites, pages with no identifiable publisher, affiliate spam.
- Wikipedia as a *final* citation — use it to discover primary sources, then cite those.
- Any source you have not actually opened in this session. **Never cite from memory.**

## 2. Recency rules

| Category | Examples | Rule |
|---|---|---|
| **Volatile** | Laws & rules, import/customs/GST, airspace, prices, product line-ups & availability, firmware features, company status | Must be confirmed with sources dated **2024 or later**, and you must actively search for **2025–2026** changes. State **"as of <Month YYYY>"**. If the governing primary text is older (e.g. Drone Rules 2021), confirm via search whether it has been amended or superseded, and say what you found. |
| **Semi-stable** | Component technology, best practices, learning advice, community norms | Prefer 2022+. Older is acceptable only if still accurate and corroborated. |
| **Stable** | Physics, electricity, battery chemistry fundamentals | Any authoritative source, any date. |

Today is **November 2026**.

## 3. Citation format

In the text: `... is 250 g or less [S3].` Multiple: `[S3][S7]`.

In the **Sources** section, one entry per source:

```
[S3] <Title> — <Publisher / author> — <URL>
     Published/updated: <YYYY-MM-DD | YYYY-MM | "undated"> · Accessed: 2026-11-xx · Tier: A|B|C
     Supports: <short quote (< 25 words) or precise paraphrase of the passage you relied on>
```

## 4. Confidence labels (used in Key Facts tables)

- **VERIFIED** — Tier A source, or two independent Tier B sources agree.
- **PROBABLE** — one Tier B source, nothing contradicting.
- **COMMUNITY** — Tier C consensus (several independent community sources).
- **UNCERTAIN** — sources conflict, are old, or are unclear. Explain the conflict.

## 5. Copyright

Paraphrase. Direct quotes stay under 25 words and are attributed. Never copy tables, images or
long passages from sources.

## 6. Practical tools

**Preferred, most reliable (this machine is in India; WebFetch runs from overseas and is often
refused by Indian government and news sites):**
- `tools/fetch <url>` — readable text of any HTML or PDF page, with final URL, HTTP status and
  Last-Modified; `tools/fetch <url> --grep "phrase"` to find the exact passage you are citing;
  `tools/fetch <url> 300 401` to page through long documents.
  It also reads PDFs that portals send as base64 inside JSON (CBIC's `CONTENTREPO` links and
  `taxinformation.cbic.gov.in/api/.../download/...`) — no need to decode them yourself.
- `tools/bin/pdftext <file.pdf> [first] [last]` — PDF text with automatic OCR for scanned pages.
- `node tools/github.js releases|notes|tags|commits|ls|file <owner/repo> …` — GitHub release lists
  (dates, Latest/Pre-release), release notes, folders and files, read from github.com pages. Never
  script `api.github.com`: 60 requests per hour for this whole Mac, shared by every agent.
- `node tools/reddit.js search "<query>" [--sub a,b] [--after YYYY-MM-DD] [--comments]` and
  `node tools/reddit.js thread <url-or-id>` — Reddit via public archives (reddit.com blocks scripts).
- `node tools/render.js <url>` — the text of a page *after its JavaScript runs* (map viewers, portals
  such as DigitalSky/eGCA, script-loaded prices, "Loading…" pages) in a private headless Chrome;
  `--links` lists document links, `--grep`, `--eval "js"` for selects/clicks. Never use the shared
  browser for this. If it reports a jump to a different site (shop/ad/spam), the source is unusable.

**Shell gotchas (zsh on macOS — the most common failures; full list in `PROJECT.md` §10):**
- Never `echo =====` (a word starting with `=` fails *and skips the rest of the command*): write
  `echo '====='` or `echo ---`. Quote URLs and globs, options too (`grep -r --include='*.md'`).
  Never name a shell variable `path`.
- There is no `timeout` command: `timeout 120 node tools/render.js …` silently runs nothing. Our
  tools stop by themselves; for anything else use the Bash tool's `timeout` parameter.
- Never use the shared browsers (`mcp__Claude_Browser__*`, `mcp__claude-in-chrome__*`), never open
  a PDF with the Read tool, never call `mcp__ccd_turn__update_plan` (you are a subagent).

The tools below remain useful:

- `WebSearch` (load with ToolSearch `select:WebSearch`): use `mode: "standard"` by default; use
  `"extended"` for niche, very recent, India-specific or hard-to-find facts. The search backend is
  US-centric — add "India", "site:gov.in", "site:pib.gov.in", "site:egazette.gov.in", "2025", "2026"
  etc. to steer it.
- `WebFetch` (load with ToolSearch `select:WebFetch`): returns a small model's answer about a page,
  not the raw page. Ask it precise questions and ask for **exact quotes** and the page's
  **published/updated date**.
- Raw-text fallback (use for decisive checks or when WebFetch is vague): `tools/fetch "<url>"`
  (`--grep "phrase"`) is this curl|textutil check with fallbacks and clear errors — prefer it. Plain
  `curl -sL --max-time 30 "<url>" | textutil -convert txt -stdin -stdout -format html | sed -n '1,400p'`
  still works when you need the raw HTML; check the HTTP status (`-w '%{http_code}'`) and run `file`
  on a download before parsing it (bot walls and error pages arrive as HTML or JSON).
- **PDFs** (Gazette notifications, DGFT/CBIC notices, Acts — most Indian primary law is PDF):
  `d=$(mktemp -d) && curl -sL -A "Mozilla/5.0" --max-time 60 -o "$d/doc.pdf" "<url>" && /Users/Tanmay/Documents/Drone/tools/bin/pdftext "$d/doc.pdf" | sed -n '1,300p'`
  (`tools/bin/pdftext <file> [firstPage] [lastPage]` uses macOS PDFKit; there is no `pdftotext`.
  If it says "not a readable PDF", the server returned an HTML error page — check with `file`.)
- **Slow or blocked government sites** (indiacode.nic.in, egazette.gov.in and others often time out
  from scripts): try `WebFetch` (it uses a different network path), then mirrors that carry the same
  primary text — egazette.gov.in, indiankanoon.org, prsindia.org, cbic-gst.gov.in, dgft.gov.in —
  and cite the primary document either way. Keep curl timeouts at 30–60 s; don't loop on a dead site.
- **Be polite to websites.** At most one request every 2–3 seconds to the same site, never bulk-scrape
  a retailer's catalogue (sample a few product pages instead), and on HTTP 429 "Too Many Requests"
  stop hitting that site for at least 10 minutes or switch to another source (web.archive.org
  rate-limits this machine after a few quick requests).
