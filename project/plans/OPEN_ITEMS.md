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

- None in flight. W649 shipped with record `w649_search_and_podcast_visibility_2026-12-07.md`. W648 shipped with record `w648_iihf_rebuilt_site_2026-12-06.md`. W647 shipped with record `w647_leftover_diagram_rows_2026-12-04.md`. W646 shipped in two commits: the www.iihf.com citations (record `w646_iihf_citations_and_butterfly_slide_2026-12-03.md`) and the bigger triangle for two-character ids (record `w646_bigger_triangle_two_character_ids_2026-12-03.md`).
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

- None open.

## 6. Sources and tooling

- **PWHL 2026-27, remainder.** The Sources trailers that cite the 2025-26 PDF record what was read and when, so they are accurate provenance and stay as they are. Re-point a trailer only when its rule is re-read in the new book. [The "summary layers built on the old rule" sweep is dropped under the 23 Nov bar: it is a speculative sweep with no named defect.]
- **The IHUK-distributed compressed IIHF PDF.** It bears on the In-House edition contradiction. It needs an unfiltered network, so the owner must fetch it.
- **Remove the `css-what` and `domutils` overrides in `site/package.json`** once an `svgo` release depends on `css-select@^7` (svgo 4.1.0 asks for css-select ^6, which wants css-what ^7 and domutils ^3). They close Dependabot alerts #43–45 and #48 and are silent pins until removed. Check with `npm view svgo@latest dependencies`. After removing them, confirm `npm audit` is clean and that `npm ls` resolves domutils ≥4.1.0 and css-what ≥8.1.0, because css-select 7's own ranges still allow vulnerable versions. (W656, W658)

## Owner-only actions

- **Podcast: set the trailer in Spotify for Creators.** The trailer is in the feed (W661, guid `learn-ice-hockey:trailer`). Once Spotify shows it, choose it under the show's trailer setting in place of "Positions 5 · Defender — Conversation", which Spotify picked by itself.
- **Podcast feed CORS: run `terraform plan` then `terraform apply` in `infra/`.** W659 added a feed-only headers policy (`feed_cors`) and a `/feed/*` behaviour to `infra/cloudfront.tf`, and `terraform validate` passes. Podnews reports "this feed is unavailable to browsers" until it is applied. Afterwards, `curl -sI -H 'Origin: https://example.org' https://learn-ice-hockey.com/feed/podcast.xml` should show `access-control-allow-origin: *`. (W657, W659)
- **Podcast directories:** submit the feed to iVoox, Luminary and iHeartRadio. Each needs the owner's own account. (W657)

[Dropped by the owner on 1 Dec 2026: W398 (3), W391 (3), W396 (1), Decision B, W377 (6), SG181, SG165. They can be recovered from the triage snapshot.]
