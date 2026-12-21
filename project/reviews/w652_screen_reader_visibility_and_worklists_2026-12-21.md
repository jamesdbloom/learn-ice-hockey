# W652: screen-reader pass, visibility, the Hockey Canada PDF and three worklist findings

**Date:** 21 December 2026. **Written after the last edit to every file in this commit.** The final build started after the last source edit, and every changed file's mtime is older than `site/dist`.

## Owner direction (21 Dec 2026, typed in session)
- *"please use the screen reader your selve and check the full web site using chrome"*
- *"also do all of the following with maximum parallelism"*. This covered three items:
  - fetch the Hockey Canada PDF;
  - fix F3's curve;
  - run the worklist checkers for new candidates that pass the 23 Nov bar.
- *"consider what you are able to do to increase the visibility of both the website and the podcasts autonomously without my input"*

## 1. Screen-reader pass (W472 (2), partly closed)
- **Method:** Chrome on the live site, all 52 sitemap pages plus /search/, /404.html and /offline/.
  - Structural audit of the HTML: lang, title, one `main`, skip link, one h1, heading order, img alt, unnamed `role=img` SVGs, link and button names, form labels, ARIA id references, duplicate ids, dead in-page anchors, tables without `th`, positive tabindex, vague link text.
  - Chrome's accessibility tree on representative pages.
  - Keyboard focus order with a visible outline.
  - WCAG contrast of every rendered text node, in light and dark, on five page types.
  - Live behaviour of search, the Essentials toggle and the episode chooser.
- **Defects found and fixed:**
  - `systems/forechecking_systems.md`: "The one row coaches genuinely disagree on…" skipped from h2 to h4. It is now h3, and the anchor is unchanged.
  - **/search/:** Pagefind's "N results for X" is a plain `<p>`, so a screen-reader user was never told results arrived. A visually hidden `role=status` region (`#search-status`) now repeats it, with a 600 ms debounce (`search.astro`, `public/search-page.js`).
- **Clean:** everything else, including contrast in both themes (0 failures) and diagrams named by `<title>`/`<desc>` under `role=img`.
- **Left open:** listening with VoiceOver or NVDA, which browser tools cannot do. The row is reworded as optional.

## 2. Owner's three items
- **Hockey Canada PDF:** fetched to `sources/hc.pdf` (gitignored like every PDF), 30,153,556 bytes, sha256 `4628570e0db6…b9c`. Re-extraction is byte-identical to `hc.txt` and `hc_layout.txt`, so it is the 10 Sept 2026 republication. `sources/README.md` records it. The row is closed. `scripts/fetch_sources.sh` still records the August print's size (30,185,748). That is noted here, not changed.
- **F3 curve (W623):** not fixable within "control points only". F3 starts on the circle's up-ice edge, so every outward `bow` runs along the line, and bows of −3.5 or less fail the arrival standard. It is now an owner decision row with three choices.
- **Worklists:** every gate and all 27 worklists ran (the agent's read-only report). Three candidates cleared the bar, and all three are fixed here:
  - `defending_the_rush.md` 1-on-1 facts line: rewritten to lead with what the player does (details below).
  - `rink_map.md`: the site's only amber panel. The marker moved onto the hazard clause "Any unnecessary or avoidable contact with the goalie draws a penalty…", with no word change. `--panels` is now 0 site-wide, and `check_marker_pairs` reports 0 lost.
  - **Dead citations:**
    - CSA helmet FAQ (`equipment.md`): now the Internet Archive capture of 10 Sept 2025.
    - HockeyShare drill 189345 (`defending_the_rush.md`): the drill moved. The new address was re-read, the quoted sentence is verbatim, and the stale "(HTTP 200)" note is corrected.
    - HockeyShare drill 7043 (`defensive_zone_coverage.md`): repointed to HockeyShare's drill of that name, with a disclosure that identity cannot be confirmed.
    - `link_baseline.tsv` has 6 rows appended.

## The rush facts line
Before:

> Rule: Boarding is not only about a defenceless opponent — NHL, IIHF and PWHL 41.1 and Hockey Canada 7.2 write it that way, but USA Hockey 603 asks no such question, and those four name the obvious icing or offside race by name; USA Hockey's 624(d) penalises needless contact on an obvious icing

After (299/300):

> Rule: Make no needless contact with anyone in an obvious icing or offside race: NHL, IIHF and PWHL 41.1 and Hockey Canada 7.2 make it boarding if it sends them into the boards, defenceless or not, and charging otherwise. USA Hockey penalises it on icing (624(d)), and its Rule 603 needs no defencelessness

- **rules-verifier: CLEAR.** All four books carry the icing/offside sentence with no defencelessness condition. IIHF 42.1 repeats it. USA Hockey 624(d) covers icing only. 603 has no defencelessness test. "anyone" is broader than "a player playing the puck", which is the strict direction.
- **safety-reviewer: CLEAR**, with one minor. The first rewrite's "if it sends them into the boards" left out the charging limb every book prints next to it. The coordinator added "and charging otherwise", and the same reviewer re-cleared that wording, voiced alone (chunk 025).
- **Not filed:** three pre-existing harsh-direction-only overstatements the agent found in the same file (Key Takeaway 4, Key focus 4, and the "asks no such question" wording at the sibling lines). Harsh-direction-only items fail the 23 Nov bar.

## 3. Visibility (site-only)
- **`/llms.txt`** (`pages/llms.txt.ts`): generated from nav, structure and docs-meta, with each section's blurb and each document's own description.
  - ASCII-only by construction, and the build throws on anything else. A static build drops the Response charset, and the deploy's `s3 sync` serves `.txt` with no charset, so the site-reviewer saw em dashes turn to mojibake.
  - A description capped by extract-meta is cut back to its last whole sentence; one with no sentence break keeps "...".
  - The Basics description is now one constant (`BASICS_DESCRIPTION` in `data/podcast.ts`), used by the page and the file.
- **Listing links:**
  - Apple Podcasts was verified via the iTunes Lookup API, with feedUrl equal to this feed. Pocket Casts was verified with the show title and site URL in its page data. Spotify was already known.
  - They are held in `PODCAST_LISTINGS` (`consts.ts`) and shown on /podcast/ ("Listen on…") and /downloads/.
  - Overcast and Podcast Index could not be checked automatically: a login redirect, and a script-rendered page with a 401 API.
- **Glossary:** 93 entries get `id="term-<slug>"` and a DefinedTermSet JSON-LD on that page only (new `markGlossaryTerms` pass in `remark-corpus.mjs`; JSON-LD in `[...slug].astro`). Descriptions are verbatim. No rich result is expected from this; the gain is deep links and passage matching. It adds about 74 KB to that one page.
- **Transcripts:** W649's "no genuine transcript" was re-tested for Playing principles.
  - Exactly one episode, Practising on Your Own, is proven verbatim. All 29 dialogue chunk keys from the committed script are in the render cache, and their joined PCM is byte-identical to the master whose sha256 the manifest records.
  - That episode gets `<podcast:transcript type="text/plain">` (`lib/podcast-transcripts.ts` pins guid, audio and file hash, and fails the build on drift; `pages/transcripts/[...slug].txt.ts`).
  - The other 40, the 41 Conversations and the 13 Basics are NO. They have no matching cache.
- **Dependency:** Vite 8.3.5 → 8.4.5 (`npm update vite`, within range), clearing the critical Dependabot alert, which affects only the dev server. The lock also moves rolldown 1.2.15 → 1.5.1 (with its platform bindings; deduplicated out of `astro/node_modules`), `@oxc-project/types` 0.155.0 → 0.163.0, postcss 8.5.31 → 8.5.35 and source-map-js 1.2.2 → 1.3.0. It drops the wasm32 binding's nested `@emnapi`/`@napi-rs` copies and adds one optional transitive dependency, `napi-windows-process-start-time`. All of them resolve from registry.npmjs.org with integrity hashes. css-what (3 moderate alerts) is not changed: the fix is a major version svgo does not allow, and it parses only this site's own CSS at build time.

## Reviews (fresh agents, never the author)
| Reviewer | Scope | Result |
|---|---|---|
| rules-verifier | rush facts line | CLEAR |
| safety-reviewer | all 5 content files; re-check of the final line | CLEAR (minor fixed, re-cleared) |
| source-verifier | the three Sources-trailer repairs | CLEAR, after a first commit-gate BLOCK on C5 because they had not been independently refetched |
| site-reviewer | 9 surfaces at 400/1440, light and dark, Chrome extension | 0 critical. 1 major (llms.txt charset) fixed. Minors: /downloads/ subscribe wording (fixed), llms.txt cut-off descriptions (fixed), the "single narrator" description (owner row), and two cosmetic items not acted on (wrapping at 400 px; no new-tab hint on external links, same as before) |

## Gates (final tree, after the final build)
- **`npm run build`:** absolute binary, exit 0. check-links is clean and check-podcast-guids passes.
- **Python gates:** check_links, check_facts, check_absolutes, check_geometry, check_secrets and check_counts all exit 0. check-arrivals exits 0, with the 7 advisories already known.

## Dimension coverage
| # | Dimension | Checked? | By whom |
|---|---|---|---|
| D1–D3 | Rules, citations, provenance | Yes | rules-verifier (rush line); source-verifier (all three citation repairs refetched; 5 of 5 quotations located verbatim; CSA capture and both HockeyShare pages 200, all three old URLs genuine 404s; poster "Sean Madill" as shown, with "hockeysean" absent; the 7043 "cannot be compared" disclosure upheld) |
| D4–D14 | Layers, safety, read-aloud, cross-links | Yes, for the five changed content files | safety-reviewer |
| D15 | Rendered site | Yes | site-reviewer |

## What this method could not have found
- How VoiceOver or NVDA actually speak the pages: the accessibility tree is what they read, but nobody listened.
- What production sends for Content-Type on `.txt`. This is inferred from robots.txt and deploy.yml. The ASCII rule makes the answer not matter for llms.txt.
- Whether the new HockeyShare 7043 page is the old drill.
- Whether Google, Apple or any answer engine uses llms.txt, the DefinedTermSet or the transcript.
- Whether ElevenLabs spoke every word of the proven transcript. The proof is about input text, not output speech.
- Layer tests for the rush claim beyond the icing/offside race wording. A summary layer built on "defenceless is not the whole test" with no shared words would pass.
