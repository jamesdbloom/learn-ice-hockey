# Open items

**The list of work still to do, and nothing else.** How to do the work lives in
[`../working_guidance.md`](../working_guidance.md) (and CLAUDE.md above it). Finished work goes to a review
record in [`../reviews/`](../reviews/), and its row is deleted from here in the same edit. Older closed
rows are archived in
[`plan_open_rows_archive_2026-10-22.md`](../reviews/plan_open_rows_archive_2026-10-22.md) and the
`closed_plan_items_*` files in `../reviews/`.

**This plan was cut from about 470 items to the rows below on 23 November 2026, at the owner's instruction:**

> "I want to consider all items in the plan and ensure none of them are going to negatively impact readability, I also don't want to bother with plan items that are too low in importance, I mean really subtle low priority points should be dropped"

**The bar for a row now:** it stays only if it has one of these:
- a place where a reader is told an act is cheaper than the book, or could be hurt;
- a factual error;
- a real readability or teaching gain;
- an owner decision;
- source work that a gate depends on.

Rows that were harsh-direction-only, citation nits, consistency-only, cosmetic, optional, or speculative sweeps were dropped. **No fix may lengthen a summary layer** (Key focus, Overview, Key Takeaways, facts). Fix by substitution or reordering.

The per-item verdicts are in [`plan_triage_2026-11-23.tsv`](../reviews/plan_triage_2026-11-23.tsv), and the full pre-triage plan, with every row's evidence, is `../reviews/plan_snapshot_before_triage_2026-11-23.txt`. A dropped row can be reopened from there if it turns out to matter. **Apply the same bar before adding a new row.**

**Line numbers drift.** Find a line by its text, and re-test a row before acting on it. Short names: bcb = body_contact_and_battles, dzc = defensive_zone_coverage, ozp = offensive_zone_play, pwtp = playing_without_the_puck, dtr = defending_the_rush.

## In flight

- None in flight. W643 shipped with record `w643_end_zone_maps_and_faceoff_d_2026-12-02.md`.
- W641 shipped as ce5ac388 with record `w641_rink_label_floor_four_modules_2026-12-01.md`.
- W640 shipped as e5aac025.
- W639 shipped as 442523c2.
- W638 shipped as 4e984036 with record `w638_owner_rulings_drill_floor_faceoff_labels_2026-12-01.md`.
- W637 shipped with record `w637_diagram_focus_crisis_guard_2026-11-23.md`.
- W636 B shipped as b49e766b, with record `w636b_renderer_rule_numbers_2026-11-23.md`. W636 A shipped as ed2991c8, with record `w636_shared_facts_lines_2026-11-23.md`.
- W635 shipped as fe7dc96a, with record `w635_crisis_numbers_label_facts_lines_2026-11-23.md`. W633–W634 shipped as 3fe0d04d, with record `w634_one_warning_per_unit_2026-11-23.md`. W632 shipped as abdc0da8, with record `w632_pwhl_2026_27_propagation_2026-11-23.md`. W630–W631 shipped as 144a5487, with record `w631_pwhl_helmet_youth_lines_renderer_2026-11-23.md`. W629 shipped as 660e06ba, with record `w629_readability_restatement_diagrams_2026-11-23.md`. W628 shipped as de67466f, with record `w628_plan_groups_1_3_2026-11-23.md`. The plan triage shipped as 15b6d0cc. W626–W627 shipped as 25cf51b3, with record `w627_usah_match_reword_batch3_2026-11-23.md`. The owner's W521(2) USA Hockey match reword is complete (7df277f1, 161ba351, 25cf51b3).

## 1. Cheaper than the book, or a reader could be hurt

- None open. W630 added the young people's crisis line to mental_game, and W631 fixed PWHL helmet removal.

## 2. Factual errors and contradictions

- None open. All four closed in W628.

## 3. Readability: heard aloud

- None open. [Dropped under the 23 Nov bar: about 45 rule numbers that are still read digit by digit ("twenty-nine point one eight") are understandable aloud, and fixing them in content adds words. The late-fight shared line (goaltender :1181 = special_teams :437) reads clearly, and the remaining near-cap facts lines are dense but accurate.]

## 4. Readability: restatement and length

**Measure, then cut. Use a layer test, and keep the one copy a player meets in play.** W629 closed the page-by-page restatement rows.


## 5. Diagrams

- **Rink diagram labels on a phone (measured W639, 1 Dec; the OWNER chose "both, module by module" on 1 Dec).** Every size is a per-call literal in `site/scripts/lib/rink.mjs` (no floor). At 320 px on a half sheet: role labels 7.84 px, D tokens 7.28, two-character D 6.02, rink-map vocabulary 6.72. 197 of 201 rink diagrams have text under 11 px. The proposal:
  - (1) DONE in W639: one-character forward tokens fs 3 → 3.9 (10.9 px on a half sheet at 320; ~12.2 px on a full sheet, which is held at 640 px), 348 tokens in 139 SVGs, nothing else moved;
  - (2) DONE in W640 for zone_entries and in W641 for offensive_zone_play, positions, forechecking_systems and special_teams: `LABEL_MIN = 3.95` ft for role and zone labels (10.9 px at 320 in a 288 px column), behind a per-spec `labelFloor` flag, with two-line wrapping, a label gap and a guarded spot knockout. The other modules follow;
  - (3) DONE in W640: a CSS width cap of 560 px on FLOORED half sheets only, so desktop labels stay at ~21 px;
  - excluded: route tags (collisions). The rinkSvg end-zone maps were redesigned separately in W643 and are floored through rinkSvg's own `labels` config.

  Simulated cost of (2): 0 collisions, but 110 of 154 half sheets change and 218 labels move. +43 labels sit nearer another glyph (the W405 wrong-player risk), so each changed diagram needs a diagram-reviewer read. Two-character tokens and D triangles can't grow without a bigger glyph (radius 2.9 is asserted by check-arrivals and check_geometry). The worklist and data are in that session's scratchpad (`w639_rink/worklist_P3.95_F3.9.tsv`); regenerate them if they are gone.
- **`playSvg` placement depends on whether `onRelax` is passed (W641, forechecking agent).** `placeLabels` sets `relax`, which also gates wrapping, only when `onRelax` is present. So a checker or review script that calls `playSvg(spec, opts)` without it measures a picture the build does not ship; forecheck-212's "first option" moved ~20 ft. Fix in rink.mjs (decouple relax from the callback) or document the required call shape. Every W641 review script passed onRelax.
- **A refused labelHint is silent (W641).** No checker flags a hint the placer refused, so a later rink.mjs change can silently move a label back into an ambiguous slot (pp-overload's "corner" fits with 0.05 ft). A warning from placeLabels when a hint is refused would catch it.
- **Rink label floor: DONE across the site (W640–W643).** 153 of 154 half sheets are floored by playSvg; the end-zone vocabulary map was split into two rinkSvg maps in W643 at ~11 px (zone names ~10.4 px).
- **Two possible wrong-player reads left after W641 (site review, minor).** (1) winger-dz-reverse (positions.mjs): "arriving behind you" is leaderless and sits under RW. Logic says it is the D's, but by eye it is about as close to RW; add a short leader to the D. The halo of its "i" also nicks the faceoff dot. (2) forecheck-pinch: "the rim" shares a baseline with F1, so it reads "(F1) the rim"; it names the route, which softens it. Also cosmetic, pre-existing: lines show through word gaps where halos don't reach ("apex — highest", "holds the line").
- **Smallest text on the site is now D1/D2/A1-style tokens at 6.0 px on a phone (W641 site review).** This goes with the two-character token row below.
- **Zone labels placed by `labelDx`/`labelDy` are checked against nothing (W642, bcb agent).** A zone label sits at a fixed offset, so unlike a role label nothing tests it against glyphs or the boards. Floored, net-front-walk-out's "goal frame" ran into A1 and the end boards and was caught only by eye. Either make zone labels go through the collision tests or add a checker. Floored modules with labelled zones near glyphs may hide more.
- **faceoff-dzone-tie-up: the top arrow starts between the boards-side W and D, slightly nearer the D (W643 site review; pre-existing).** The caption names the D. Start the arrow from the triangle so it cannot be read as the winger's.
- **Left/right perspective on rink_map.md (W643 site review).** faceoff-dzone-alignment's caption calls the top circle "the right-hand circle" (the defending team's view); the end-zone map on the same page defines left/right "as the attacking team sees them". Nothing on the page connects the two frames. Decide whether a short clause is needed; readability first.
- **Hash marks cross faceoff-alignment labels (W643 site review; pre-existing).** Red hash ticks run through "inside winger", touch "boards-side winger" and cross "slot D". Readable; check_label_paint does not flag hash ticks as severe.
- **End-zone map 2: "top of circle" on the lower circle sits below its dot (W643 final diagram review).** Whether a beginner reads "top" as page-up needs a reader test; the caption and describe define it as the blue-line edge.
- **End-zone map 1: the lower "half wall" is not a mirror of the upper (W643).** The placer refuses the exact mirror (its reservation box is centred on the baseline); a placer change to use ink extents would allow it but touches every diagram.
- **End-zone map 2: "corner" is printed across the faceoff-circle arc (W643 diagram review).** The dots at (82, ±34) are outside the circle as rink_map.md §5 requires; the words are not. About 60 hints tried: no slot at 3.85 ft clears the arc. Options are authoring calls: a smaller per-label size, or label the corners differently.
- **check_zones.py treats a leading "the" as a different name (W643).** "high slot"/"the high slot" and "low slot"/"the low slot" now pair as same-ice-different-name noise. Normalise the article in the tool (coordinator, between waves).
- **rink_map "goalmouth" now sits in front of its box on low-slot ice, with no leader (W642).** rink_map.md :383 warns that confusing goalmouth with slot blows assignments. A diagram-reviewer or reader check is wanted; consider a short leader to the box.
- **Rink-map region labels overhang their regions at the floor size (W642 site review, minor).** "the high slot" runs into the low slot, "the low slot" starts over the high slot and ends over the crease, and "trapezoid" crosses the goal line. Each stays centred on its shaded box. Could be fixed by wrapping zone labels or by a smaller zone floor on the defining page.
- **Triangle tokens D1/D2/A1/A3/A4 are 6.02 px on a phone (48 instances), and one-character triangle tokens are 7.28 px (W642 site review).** They are the smallest text left on floored sheets. Goes with the two-character wing-token row below.
- **Two-character wing tokens cross their circle (pre-existing, made more visible by W639).** At fs 3, `RW` reaches ~0.17 ft past the circle's inner edge (14 glyphs). `LW` (9) and `W1`/`W2` (30) effectively touch it at phone scale. Next to the now-clear one-character letters, the cramping shows. A possible fix is a narrower size for RW/LW (~2.7) or condensed spacing, in `playSvg`. The radius 2.9 must not change.
- **Drill near-touches left after W638 (minor).** At 320 px: `turns-circle-pivots`' "always facing this way ↑" sits on the left circle's arc; `lemons-forwards`/`-backwards` "touch" grazes the orange arc (as at HEAD); `explosive-v-start` badge 1 covers the V's apex. Several fixes leave 3–5 CSS px margins judged on macOS system-ui, and Android Roboto is untested.
- **Cosmetic, carry only if a module is edited anyway:** in `cross-ice-in-your-own-end`, F3's curve hugs the circle line. (W623)

## 6. Sources and tooling

- **`www.iihf.com` citations now redirect to the holding page (W639 source-verifier, 1 Dec).** About 24 citations (~8 unique URLs) in 17 content/ files, including coaching-drill pages whose content the corpus describes: `/en/coaching/19519/butterfly-slide`, `/en/events/2021/wm/news/26308/new_rule_book_for_global_game` and `/en/associations` all redirect 302 to `/` (the 43,469-byte holding page). The baseline still records them as 200. Next: re-fetch all ~8 URLs, find Wayback captures, and verify the described drill content against each capture before adding an archived-copy link.
- **IIHF 2026/27 Situation Handbook has no complete archived copy (W639).** Its 18 citations in 17 content/ files are still dead `blob.iihf.com` links, and only goaltender.md's trailer tells the reader so. Treat all 18 as one claim when this closes. A 5 MiB prefix capture might cover the cited sections; that is untested. The only Wayback capture (`20260815095500`) is truncated at 5 MiB of 32 MB. Re-test when the new IIHF site launches, or find a complete copy elsewhere (archive.today, a federation mirror). 
- **PWHL 2026-27, remainder.** The Sources trailers that cite the 2025-26 PDF record what was read and when, so they are accurate provenance and stay as they are. Re-point a trailer only when its rule is re-read in the new book. [The "summary layers built on the old rule" sweep is dropped under the 23 Nov bar: it is a speculative sweep with no named defect.]
- **Hockey Canada PDF.** The PDF itself is still not in sources/; only its two extractions are. The Appendix D scramble note was added to sources/README.md on 23 Nov. Fetch the PDF only if a page needs it. (W385 (8))
- **The IHUK-distributed compressed IIHF PDF.** It bears on the In-House edition contradiction. It needs an unfiltered network, so the owner must fetch it.

## Owner-only actions

- **Podcasts.** An ear test of a sample of the two-voice episodes.
- **Screen reader.** A real screen-reader pass of the site. (W472 (2))

[Dropped by the owner on 1 Dec 2026: W398 (3), W391 (3), W396 (1), Decision B, W377 (6), SG181, SG165. They can be recovered from the triage snapshot.]
