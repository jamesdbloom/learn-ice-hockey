# W653: the small leftovers from W652

**Date:** 21 December 2026. **Written after the last edit to every file in this commit**; the final `npm run build` started after the last source edit. No `content/` file changed.

## Owner direction
After W652 the owner asked whether every fixable issue was fixed, and was given a list of the small items left. Their reply, typed in session: *"please also fix the small items"*.

## What changed
| Item | Change | File(s) |
|---|---|---|
| New-tab links gave a screen reader no warning | Every external link (1,645 in the build) gets a visually hidden " (opens in a new tab)". It is `data-pagefind-ignore`, so it never shows in a search excerpt, and `user-select: none`, so a hand-copied Sources paragraph does not pick it up. The audio is unaffected, because md_to_speech reads the markdown | `plugins/rehype-corpus.mjs`, `styles/global.css`, `pages/podcast.astro`, `pages/downloads.astro` |
| The inline "On this page" was not a landmark | It is wrapped in `<nav class="toc-inline-nav" aria-label="On this page">`. The wrapper is hidden at ≥78rem with the details, so a wide screen has one such landmark (the aside), not two | `components/TableOfContents.astro`, `styles/global.css` |
| "Pocket Casts" split across lines at 400 px | `.listing-link { white-space: nowrap }` | `podcast.astro`, `downloads.astro` |
| The feed URL broke mid-word ("podca/st.xml") | `<wbr>` after each "/". `word-break: break-all` is dropped, and `overflow-wrap: anywhere` is kept as a last resort | `podcast.astro` |
| One llms.txt description ended "..." | extract-meta now also writes the untruncated opening paragraph as `lead`, only when `description` was cut mid-sentence (8 documents). llms.txt uses whole sentences from it: the first sentence always, then more within about 300 chars. A comma cut would have stripped Body Contact and Battles' disclosure "that is coaching experience, not a counted figure" | `scripts/extract-meta.mjs`, `data/nav.ts`, `pages/llms.txt.ts` |
| The new-tab hint leaked into the downloads | `extractArticle` drops `a.external .visually-hidden`. The EPUB stylesheet has no `.visually-hidden` rule, so the hint showed as plain text 1,639 times in the full EPUB, and it is untrue in an e-reader or a PDF. After the rebuild: 0 in all 8 EPUBs and in the PDFs; 1,645 still on the site | `scripts/build-downloads.mjs` |
| A Conversation episode had no frozen number | `learn-ice-hockey:off-the-ice/practising_on_your_own` was frozen at 7/16, its live value (production feed, pubDate 11 Aug 2026). Both copies of LIVE_NUMBERS changed. The build's NOTE is gone | `scripts/check-podcast-guids.mjs`, `lib/podcast-feed.ts` |
| `fetch_sources.sh` gave only the August HC print's size | A note now records the 10 Sept republication (30,153,556 bytes, sha256 `4628570e…b9c`), byte-matching today's `hc.txt`/`hc_layout.txt`. The August figures stay as the historical measurement they are | `scripts/fetch_sources.sh` |

## Not done, with the reason
- **A `transcript` in the PodcastEpisode JSON-LD.** schema.org's `transcript` takes the transcript *text*, not a URL: 54 KB inlined into one page's head, for a property no search engine documents using. The feed's `<podcast:transcript>` is what podcast apps read, and it shipped in W652.

## A defect caught before shipping
The first sentence splitter (`/[^.!?]+[.!?]+(?=\s|$)/`) broke "1.27 seconds" in Playing Without the Puck. It shipped "…without the puck. 27 seconds." into a build, where the coordinator caught it by reading all eight outputs. It now splits only at a stop followed by whitespace and a capital or opening quote. All 8 outputs were then checked to be exact prefixes of their source paragraph.

## A second defect, caught by the commit gate
The first commit-gate BLOCKED on C10. The new-tab hint went into the EPUBs as visible text, because build-downloads builds chapters from `site/dist`'s `<article>` and the EPUB CSS has no `.visually-hidden`. Neither the site-reviewer nor this record had looked at the downloads. The fix is in the table above. ⚠️ **A change to `rehype-corpus.mjs` reaches the EPUBs and the print PDFs as well as the site. Check `site/dist/downloads/` after any such change.**

## Reviews
| Reviewer | Result |
|---|---|
| commit-gate (first pass) | BLOCK, C10: the EPUB leak above. Fixed and re-gated |
| site-reviewer | Installed Chrome via playwright-core, because the extension refused localhost. 6 pages × 400/1440 × light/dark, plus /search/, 320 px reflow and /llms.txt. **0 critical, 0 major.** Every external link has the hint, with 0 layout shift over 40 links per page per cell. AX names read "<text> (opens in a new tab)". Search excerpts never show the phrase, and the Cite-this copies are clean. There is exactly one "On this page" landmark at 1440. There is no overflow at 320/400. Every llms.txt sentence is verbatim from the corpus. **Minors, both fixed after review:** (M1) hand-copying a Sources paragraph picked up the phrase. The reviewer's own tested fix, `.external > .visually-hidden { user-select: none }`, was applied verbatim. (M2) A comment misquoted "figure" as "statistic" |

## Gates (final tree, after the final build)
- **`npm run build`:** absolute binary, exit 0. check-links is clean. check-podcast-guids passes, with no NOTE.
- **Python gates:** check_links, check_facts, check_absolutes, check_geometry, check_secrets and check_counts all exit 0.

## Dimension coverage
| # | Dimension | Checked? | By whom |
|---|---|---|---|
| D1–D14 | Rules, citations, layers, safety, read-aloud | Out of scope: no `content/` change. The llms.txt sentences are verbatim corpus text | — |
| D15 | Rendered site | Yes | site-reviewer |

## What this method could not have found
- How NVDA, JAWS or VoiceOver announce "(opens in a new tab)", including verbosity on links that already say "(PDF)".
- Safari's and Firefox's copy behaviour with `user-select: none` on clipped text, and their `<wbr>` handling.
- Real phones.
- Whether the CSS fix for M1 behaves in this exact build. The reviewer tested the identical rule by injection into the previous build. The rule is in `dist/_astro/Base.*.css`, but it was not re-tested in a browser after the rebuild.
