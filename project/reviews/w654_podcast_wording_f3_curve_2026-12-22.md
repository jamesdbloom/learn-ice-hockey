# W654: the "single narrator" wording and F3's curve (owner rulings, 22 December 2026)

**Written after the last edit to every file in this commit.** The final `npm run build` started after the last source edit. No `content/` file changed.

## Owner direction
- On the "a single narrator" row: *"please fix the following in a clear and sensible way"*.
- On F3 (W623): *"for 2 lets pick b but make sure it is still correct from an ice hockey game play perspective"*.
- On the screen-reader listening row: *"lets skip the screen reader"*.

## What changed
| Item | Change | File(s) |
|---|---|---|
| PODCAST_DESCRIPTION said Playing principles is "a single narrator explaining plainly what to do and why" | It now reads "Playing principles, which sets out plainly what to do and why". Git history shows the 39 episodes of the time remade as two-voice on 26 Oct (a4adbde1 "completing all 39"), and Practising on Your Own was published two-voice on 28 Oct (1cff0a3a). That makes 40 of 41, and the voicing of the 41st was not confirmed. So the new wording makes no voice-count claim and is true of every episode. It also does not say "shorter": Playing principles median 51.6 min, Conversation 41.9 min (measured from the JSON). The text reaches the feed (`description`, `itunes:summary`), /podcast/ and /llms.txt, which is still ASCII-only. "single narrator" is in no file in `site/dist` | `site/src/consts.ts` |
| A stale module comment said Playing principles is "one voice" | Updated to say a coach and a player since the 26 Oct remake. Comment only | `site/src/data/podcast.ts` |
| W623: F3's route in `cross-ice-in-your-own-end` ran along the faceoff circle's paint | `XI_F3_TO` moved from `faceoff-dot:left` dx −6, dy −7 to dx −3, dy −5, and `bow` changed from −5 to −3. The route now crosses into the circle at about 51°, under F3's own glyph, instead of running along the line (0.6 ft within 1 ft of the paint, down from 3.1 ft). The design comment was rewritten to the new geometry. The caption and `describe` text are unchanged, and the built `<desc>` is identical | `site/src/diagrams/risk_management.mjs` |
| The plan | The "single narrator", screen-reader and F3 rows are closed, and Owner-only actions now reads "None open" | `project/plans/OPEN_ITEMS.md` |

## The hockey, for W623
The tip ends at (66, −27), 10.44 ft from W2. It is up-ice and inside him, about 29° off the way he faces to take the pass, and the route approaches from in front of his shoulder line. This is the weak-side forechecker sliding across with the puck to pin the receiver facing the boards. That is the claim at `content/hockey-iq/risk_management.md:220`: the pass "usually puts your teammate under immediate pressure facing the boards, because the forecheck slid across with the puck". The diagram-reviewer judged the old tip and the new one equally defensible as hockey. The move changes the picture's legibility, not its teaching.

## Reviews
| Reviewer | Result |
|---|---|
| Fixing agent (general-purpose) | Confirmed the 21 Dec finding (bow alone cannot fix it) and moved the tip. Gates exit 0 |
| diagram-reviewer | **0 critical, 0 major.** The hockey is right and the caption and describe text are still true. Every comment figure was recomputed independently with the renderer's control-point formula. Checked at 900 px and 400 px, on light and dark pages. **Minor M1, fixed after review:** the comment said "~46 deg, 2.6 ft out"; the drawn curve crosses at ~51°, 2.5 ft out. The comment now names the drawn curve, not the chord. M2 (the bars are nearer the dot and the pass line, but still clearly apart at 400 px) is a trade-off, not a defect |
| commit-gate (first pass) | **CLEAR.** Three non-blocking notes were then acted on. (1) The new `podcast.ts` comment made the universal two-voice claim the description avoids, so it now says "Most were remade with two voices". (2) The empty "## 5. Diagrams" heading now reads "- None open.", like its siblings. (3) `podcast-principles.json`'s `note` still says "one voice". That is outside this diff and left for a later pass. Both edits are a comment and plan text, so no build output changes. Re-gated |
| Wording | The new description sentence removes a claim rather than adding one. Its facts (episode counts, durations) were measured from git history and the podcast JSON, as recorded above |

## Gates (final tree, after the final build)
- `npm run build` (absolute binary): exit 0, and check-links is clean.
- check_links, check_facts, check_absolutes, check_geometry, check_secrets, check_counts and check-arrivals all exit 0.

## Dimension coverage
| # | Dimension | Checked? | By whom |
|---|---|---|---|
| D1–D14 | Rules, citations, layers, safety, read-aloud | Out of scope: no `content/` change. The diagram caption and describe text are unchanged | — |
| Diagram | Tactical correctness and agreement with the owning section | Yes | diagram-reviewer |
| D15 | Rendered site | Partly: the diagram was rendered at two widths and on two backgrounds. The description string was checked in the built feed, /podcast/ and llms.txt by grep. No browser pass, because it is one sentence of plain text | diagram-reviewer, coordinator |

## What this method could not have found
- Whether a coach would draw the weak-side forechecker arriving from inside rather than straight up the wall.
- How directories that cache the feed (Apple, Spotify) display the new description, and how long they take to refresh it.
- Which voice the 41st Playing principles episode uses. The wording was chosen so the answer does not matter.
