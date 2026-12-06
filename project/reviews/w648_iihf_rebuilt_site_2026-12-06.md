# W648: the IIHF's rebuilt site: the 2026/27 books are back, the coaching drills are gone

**Date:** 6 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished. The final build (site/dist 06:05) ran after the last content/ edit; only project/, sources/ and scripts/ files changed after it.

## Owner direction
- **"keep going"**, then **"chrome extension now fixed"** (6 Dec 2026): work the two IIHF source rows that needed a real browser.
- **"yes"** to downloading two PDFs from content-delivery-api.iihf.com: the 2026/27 Situation Handbook (2.98 MB) and the 2026/27 Rule Book (9.27 MB).

## What was found (a real Chrome browser, 6 Dec 2026)
- **www.iihf.com has been rebuilt.** It is no longer a holding page or a robot challenge.
- **The current documents are on a new host,** `content-delivery-api.iihf.com`, linked from `/rules-regulations` and `/officiating`. Robots get 200 there.
- **2026/27 Rule Book and 2026/27 Situation Handbook:** both PDFs were downloaded. Their `pdftotext -layout` output is **byte-identical** to `sources/iihf_rules_2026-27.txt` and `sources/iihf_situations_2026-27.txt`. These are the same June 2026 editions, so re-pointing changes no claim.
- **Disciplinary Regulations:** byte-identical to `sources/iihf_disciplinary_regs_2026.pdf` (sha256 and `cmp`, by the reviewer).
- **Not on the new site:** the 2025/26 books, and the coaching drill library. The four cited drills (19519, 19527, 19530, 19545) return a real 404.
- **Redirects:** the old Rules & Regulations page (`statichub/4719`) now redirects to the live `/rules-regulations`. `/en/associations` redirects to a live list of 84 associations, but the five association pages checked show no visible link to the national body's own site. The two news articles cited redirect to the live IIHF Archive.

## What changed
| Where | Change |
|---|---|
| content/, 27 files | Link targets only: 31 2026/27 Rule Book links (archived copy kept beside each), 18 2026/27 Situation Handbook links, 1 Disciplinary Regulations link, all from dead `blob.iihf.com` to `content-delivery-api.iihf.com`. No 2025/26 link and no Wayback URL changed |
| content/, 8 sentences (one agent) | **goaltender.md** trailer: only the 2025/26 books are dead now. **skating.md**: the three drill pages no longer exist; the links stay as a record of what was cited. **finding_more_ice.md**: the live list is linked; the archived list is the quicker route to each federation. **getting_started.md**: the archived list links each national body (the cell is 171 chars against the 200 cap; the agent's first draft at 240 would have dropped the whole table from the audio). **equipment, team_play_and_culture, defender, faceoffs**: one claim, kept identical; the page link now goes to the live `/rules-regulations`, and the archived copy is labelled "from November 2026" |
| project/verification/link_baseline.tsv | 17 rows appended: the new URLs, the browser observations and the dead blob URLs |
| scripts/fetch_sources.sh | The two 2026/27 books and the Disciplinary Regulations now fetch from the new host |
| sources/README.md | Both 2026/27 rows now carry the new source URL, and there is a dated note on the rebuilt site. The "no complete archived copy" bullet is marked superseded |
| project/plans/OPEN_ITEMS.md | Both IIHF browser rows are closed |

## Review (a fresh agent, never an author)
| Reviewer | Scope | Result |
|---|---|---|
| source-verifier | Refetched all three PDFs and confirmed identity; every swapped URL, HEAD against tree; the 8 sentences against the recorded observations; any other stale availability sentence | 0 critical, 0 major. Swaps clean. Disciplinary file hashed identical (M1, acted on outside content/). Minors acted on: m6 (the plan contradicted itself), m7 (a stale README bullet). Minors not acted on, judged too subtle: m2, "no longer on the IIHF's website" is slightly broader than two pages checked; m3, five of 84 association pages sampled; m4, two Sources trailers still cite the redirecting `/en/associations`; m5, a ")))" nest that already existed at HEAD |

## Gates (on the final tree)
- **Build:** `npm run build` (absolute binary) exits 0; check-links is clean.
- **Checkers:** check_links 0, check_facts 0, check_absolutes 0, check_geometry 0, check_secrets 0, check_counts 0.
- **check_tables `--near`:** the getting_started table at :601 has 29 chars and 6 rows of headroom, so it is still read aloud.

## Dimension coverage
| # | Dimension | Checked? | By whom | Notes |
|---|---|---|---|---|
| D1–D5 | Rules, citations, provenance | Yes, for the links | source-verifier | Edition identity proved by extraction and hash. No quoted rule text changed |
| D6–D13 | Safety, layers, read-aloud, folklore | Out of scope | — | Only Sources trailers and the verification notes changed, plus one table cell checked against the audio cap |
| D14 | Cross-links | Yes | check_links, build | |
| D15 | Rendered site | Build only | — | Trailer text; no layout change |

## What this method could not have found
- **Site claims rest on one browser session.** That /rules-regulations omits 2025/26, that association pages lack federation links, and that the drills 404 were each seen once, by the coordinator, and not repeated by the reviewer.
- **The visible PDF pages.** An identical text layer does not prove identical images or diagrams.
- **Stability.** The new URLs are opaque media IDs on a newly launched CMS, and no archived copy of them exists yet.
