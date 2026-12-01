# W639: archived copies for the dead IIHF citations, and larger rink player tokens

**Date:** 1 December 2026. **Written after the last `content/` and `site/` edit**, once every agent had finished.

## Owner rulings carried out
- **1 Dec, W431 (1):** re-point the dead IIHF URL if a live official one exists, otherwise keep it and label it archived. No live IIHF URL exists, so the archived branch applies.
- **1 Dec, rink labels:** "both, module by module". This commit is step 1 only, the player-token letters. The label floor follows in later waves, one module each.

## What changed

### content/ (38 files)
**IIHF archived copies**
- **What was found:** the whole `blob.iihf.com` host is NXDOMAIN at the authoritative Cloudflare zone, and www.iihf.com is a "We're building a new website" holding page. That makes 123 citations to five IIHF documents dead.
- **What was added:** 105 of them now carry an `([archived copy](https://web.archive.org/web/<ts>/<original>))` link after the original. Each original link and its link text are unchanged.

| Document | Wayback capture | How it was proven to be the edition the corpus read |
|---|---|---|
| 2025/26 rulebook v1.1 | `20261116100957` | MD5 `ca5e829a…`, the same as the 28 Aug 2026 fetch |
| 2026/27 rule book | `20261028182404` | `-layout` extraction byte-identical to `iihf_rules_2026-27.txt` |
| 2025/26 Situation Handbook v1.1 | `20250903051640` | extraction byte-identical to `iihf_situations_v1.1.txt` |
| 2026 Disciplinary Regulations | `20260318215815` | PDF byte-identical to the copy on disk |

- **Not linked:** the 2026/27 Situation Handbook. Its only capture is truncated at 5 MiB of 32 MB, so its 18 citations (in 17 files) stay dead. That is a plan row.

**Disclosure updates** (non-negotiable 4: updated, not stripped)
- `goaltender.md`'s trailer now says that the IIHF document host no longer resolves, that archived copies are linked where a complete one exists, and that the 2026/27 Handbook has no complete copy.
- Four trailers no longer say the IIHF "publishes" current editions on its Rules & Regulations page. They now say it "listed" them until November 2026 (Wayback: 200 on 5 Nov, 301 from 6 Nov; live it now answers 302 to `/`), with the last good capture linked. The four are `equipment`, `team_play_and_culture`, `defender` and `faceoffs`.

**finding_more_ice.md:142** (body, voiced)
- The sentence used to send a reader to the IIHF associations page, which now lands on the holding page.
- It now leads with "Search for your country's national ice hockey federation by name". It then offers the archived list, capture `20261031123030`, which lists 84 associations; two country pages were sampled and both resolve.

### site/scripts/lib/rink.mjs
- One-character forward ids (F, C, W, P, H, N, B, S, R, A, M, T) now render at font-size 3.9, up from 3, with `dy = 0.35·fs`. That is about 10.9 px on a half sheet at 320 px, up from 8.4. 348 tokens in 139 SVGs change.
- Two-character ids and the D triangles are unchanged, because they cannot grow inside the asserted r = 2.9.
- W clears the circle's inner edge by about 0.21 ft, the ceiling at this size, measured in SF Pro, Helvetica Neue and Arial.

### Coordinator edits
- `scripts/fetch_sources.sh`: four IIHF lines now fetch from the Wayback `id_` captures. The 2026/27 Handbook line carries a "truncated, no complete copy" comment. The existing `iihf_rules` overwrite warning stands.
- `sources/README.md`: a dated block records all five documents. Its scope is the `blob.iihf.com` host; the `www.iihf.com` links are a separate row.
- `project/verification/link_baseline.tsv`: the six `blob.iihf.com` rows now read NXDOMAIN, keeping their previous notes. The rules-hub row now reads "redirect to holding page". Four new rows record the cited Wayback URLs.

## Reviews (each by a fresh agent, never the author)

| Reviewer | Scope | Result |
|---|---|---|
| source-verifier | all four captures, the diff, and the scripts/sources/baseline edits | All four captures re-downloaded and verified. The diff is purely additive (stripping the annotations reproduces HEAD in 32 of the 38 files; the other six differ only on the six prose lines below). Nothing is voiced. F1 (www.iihf.com deep links dead) is a plan row; F2 (baseline rows) done; F4 (stale goaltender disclosure) fixed. F3 and F5 minor, not taken up. |
| content-reviewer | the six prose changes | 0 critical, 0 major. M1–M5 (goaltender note) and M6 (finding_more_ice) fixed. M7 (19 Handbook citations, only one explained) added to the plan row. M8 (four trailers) passes. |
| diagram-reviewer | rink.mjs token change | 0/0. Built HEAD and the tree independently: 348 `<text>` elements differ, with only font-size and y changed. W and M stay clear of the stroke, letters stay centred, and nothing crowds. Pre-existing: RW/LW/W1 cross or touch the stroke (new plan row). |

The final wording of the two tightened lines (goaltender :1810 and finding_more_ice :142) is the content-reviewer's own sketch, applied after its review and checked against the surrounding text by the author.

## Gates, after the last edit
- `check_links --quiet` 0, `check_facts` 0, `check_absolutes` 0, `check_geometry` 0, `check_secrets` 0, counts match.
- Diagram checks (token agent): `check_zones` 0, `check_label_paint` 454 (baseline 454), `check-arrivals` 0 hard / 8 advisory.
- `check_callout_flow --bare`: 0.
- `check_marker_pairs`: 1 LOST, in goaltender.md's Sources-trailer paragraph, where the ⚠️ was dropped from the dead-link notice at the content-reviewer's request. The trailer is not voiced: the goaltender render's billed character count was unchanged and the SSML has 0 hits for the note. So no spoken "Important." is lost.
- Full `npm run build` (absolute binary): exit 0, check-links clean, run after the last edit.

## Dimension coverage

| # | Dimension | Checked? | By whom | Notes / why out of scope |
|---|---|---|---|---|
| D1 | Rules accuracy | Out of scope | — | No rule claim changed |
| D2 | Rules travelling without exceptions | Out of scope | — | No rule claim changed |
| D3 | Rule-set divergence | Out of scope | — | No rule claim changed |
| D4 | Citation integrity | Yes | source-verifier | Every annotation pairs its own document and timestamp; every link of the four documents is annotated; none on the 2026/27 Handbook |
| D5 | Provenance | Yes | source-verifier | Byte identity or extraction identity to the edition on disk, for all four |
| D6 | Negative existence claims | Yes | source-verifier, content-reviewer | "No live IIHF URL": DNS and holding page re-measured. "No complete copy" of the 2026/27 Handbook: CDX and Content-Length |
| D7 | The cardinal rule | Out of scope | — | No coaching claim changed |
| D8 | Numeric ownership | Out of scope | — | No owned figure changed |
| D9 | The summary layer | Out of scope | — | No summary layer touched |
| D10 | The key-facts layer | Out of scope | — | No facts line touched; `check_facts` passes |
| D11 | Reader safety | Out of scope | — | Links and token size only |
| D12 | Read-aloud integrity | Yes | content-reviewer, source-verifier | All 41 documents rendered: "archived" is voiced only in finding_more_ice's body bullet, by design. Trailers are unvoiced |
| D13 | Folklore | Out of scope | — | None |
| D14 | Structure, style, terminology, cross-links | Yes | content-reviewer | NN4 and NN6 hold; disclosures updated, not stripped; `check_links` passes |
| D15 | The rendered site | Partial | diagram-reviewer | Token change rendered at phone and desktop widths. The trailer annotations were not viewed in a browser; they are plain Markdown links and `check-links` passes on dist |

## What this method could not have found
- A live official IIHF copy at a new domain or CDN path; only DNS and www.iihf.com were tested.
- Android and Windows fonts for the larger W: it was measured in SF Pro, Helvetica Neue and Arial only.
- Whether readers read the mixed token sizes (3.9 / 3.0 / 2.6) as a hierarchy.
- The ~8 `www.iihf.com/en/...` deep links: only three were fetched. That is a plan row.
