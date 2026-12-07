# W649: search visibility and podcast discoverability

**Date:** 7 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished. The final build ran after the last source edit. No content/ file changed.

## Owner direction
- **The question:** "is there anything we can do to improve SEO and the visibility of this content and the podcast content that doesn't require manual steps".
- **The answer:** six proposed items, and the owner replied **"lets do items 1 to 6"**.
- **Already in place, so not redone:** canonical URLs, per-page descriptions and share images, Article and Breadcrumb structured data, the sitemap, the RSS and podcast feeds, and IndexNow on deploy.
- **Left to the owner, because each needs a manual step:** directory submission (Apple, Spotify) and the search consoles.

## Method
- **Two agents worked on disjoint files, and neither ran a build.**
  - (A) BaseHead, consts, Base, the page routes, the sitemap, extract-meta and deploy.yml.
  - (B) the new /podcast/ page, the podcast feed, podcast-feed.ts, the footer and downloads.
- **The coordinator** added /podcast/ to the sitemap, the series `url`, and build-og's copy of the description. It then built once, after both agents had finished.
- **Two fresh reviewers, neither an author:**
  - a site-reviewer, in headless Chrome over the debugging protocol, because the extension was not connected;
  - a code reviewer, using throwaway clones in the scratchpad.

## What changed
| Item | Change |
|---|---|
| 1. Titles | `<title>` is now "<page> — Learn Ice Hockey" (new `SITE_NAME`, which matches the domain and the manifest). Before, "Skating — Learning to Play the Game" never named the sport. The home page title, the header brand, og:title and the JSON-LD headline are unchanged. The longest title is 54 chars |
| 2. Dates | extract-meta.mjs reads each document's last commit date from git into docs-meta.json. That date becomes the Article `dateModified` and the sitemap `<lastmod>` (documents only). **A shallow clone, missing git, or a failed git log emits no date rather than a wrong one.** deploy.yml's deploy job checks out with `fetch-depth: 0`, since a depth-1 clone would have dated every page at HEAD. There is no `datePublished`, because splits and renames make first-commit dates unreliable |
| 3. Episode markup | Each document page's JSON-LD gains a PodcastEpisode node for each episode that is in the feed: an AudioObject with the enclosure URL, the ISO duration, and a PodcastSeries with `url` /podcast/ and `webFeed`. There is no transcript and no "reading" claim, because the episodes are not readings of the page. Every page's head links to the podcast feed |
| 4. /podcast/ | A new page built from `feedItems()`: the show description, the feed URL, and all 95 episodes in 8 seasons, each linking to its page. It is linked from the footer and from /downloads/ (not the header, which is full on a phone). It is in the sitemap and has its own share card |
| 5. Feed | `xmlns:podcast` and `<podcast:guid>0d8a4938-…`, the UUIDv5 per the Podcast Index spec, recomputed by both the author and the reviewer. **No `podcast:transcript`:** the hypothesis was refuted, because no genuine published transcript exists. No `podcast:locked`, which is an owner decision |
| 6. Descriptions | Each episode already linked back to its page. The link now reads "Read the full guide, with diagrams and sources", replacing "Full text", which implied a written copy of the episode. `SITE_DESCRIPTION` is now reader-facing ("A free guide to learning ice hockey: …") in place of "A documentation corpus …". build-og's hard-coded copy changed in step |

**Feed integrity:**
- All 95 items keep the same guid, pubDate, enclosure, season, number, order and title. The reviewer diffed them item by item against the live HEAD feed.
- check-podcast-guids passes.

## Reviews (each a fresh agent, never an author)
| Reviewer | Result |
|---|---|
| site-reviewer | 0 critical, 0 major. /podcast/ is clean at 320, 400 and 1440, light and dark: no sideways scroll, a clean console, and all 57 links resolve. **Minors acted on:** no share card; "start with The Basics" pointed at the last season with no link (now an anchor link); no route for Spotify listeners (the downloads link now names it). **Not acted on:** PODCAST_DESCRIPTION's "Every topic now comes in two formats" is contradicted by The Basics on this page. It is the owner's wording, so it is raised with the owner. Three site names coexist, and "Reading Ice Hockey Diagrams — Learn Ice Hockey" repeats words (judged acceptable). The wide line length at 1440 is the shared shell. The "corpus" wording on /downloads/ predates this change |
| code reviewer | No blocking defect. **All 41 dates match `git log -1`**, and the shallow, no-git and no-repository cases emit 0 dates. 82 PodcastEpisode nodes match the feed in URL, duration and title. Every `<title>` names Ice Hockey except Astro's two noindex redirect stubs. **Acted on:** a new TS2614 (BaseHead `Props` was not exported; astro check is now back to its one error from before this change); `git log` sat outside the try; a comment named the wrong feed title. **Not acted on:** merge-commit divergences that no commit exercises; `[...slug].astro` re-derives the feed filter rather than importing it; `DocMeta` lacks `dateModified` (casts) |

## Gates (on the final tree)
- **Build:** `npm run build` (absolute binary) exits 0. check-links is clean, check-podcast-guids passes, and extract-meta reports 0 warnings.
- **`astro check`:** 1 error. It is the existing `[...slug].astro` unterminated-string error, and the same error is there at HEAD.
- **Python gates:** check_links 0, check_facts 0, check_absolutes 0, check_geometry 0, check_secrets 0, check_counts 0.

## Dimension coverage
| # | Dimension | Checked? | By whom | Notes |
|---|---|---|---|---|
| D1–D14 | Rules, citations, layers, safety, read-aloud, cross-links | Out of scope | — | No content/ change |
| D15 | Rendered site | Yes | site-reviewer | 320/400/1440, light and dark, headless Chrome |

## What this method could not have found
- **Search engines:** whether Google uses PodcastEpisode markup on an Article page; the Rich Results Test was not run.
- **Podcast apps:** whether Podcast Index or the apps react to a new channel guid on an already-indexed feed.
- **CI:** `fetch-depth: 0` and the git dates on a real Actions runner. They were tested only on local clones, so the first deploy's build log is the check: extract-meta should report 0 warnings.
- **What a date covers:** `dateModified` follows the markdown only. A diagram or site change leaves the date where it was, so it understates rather than fabricates.
- **The browser extension:** it was not connected, so the theme toggle and keyboard focus went untested.
