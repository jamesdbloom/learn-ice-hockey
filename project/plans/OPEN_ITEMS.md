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

- **(Deferred by the owner until about 7 Feb 2027, recheck then.) Published audio that still voices a claim the corpus has since corrected in the cheaper direction.** On 27 Dec 2026 the owner chose to skip re-recording for now because of the cost, and to consider it again in about six weeks. Owner decision on whether to re-record or re-script: it costs ElevenLabs credits (plan in `PODCAST_MANUAL_STEPS.md`). Found by three `safety-reviewer` passes in the project-health sweep of 26 Dec 2026, each reading the scripts against the corrected documents and `sources/`. Re-test each against the current document before acting.
  - **Basics (scripts read):** *skating*: an escape turn is voiced without the open-ice "never your back" limb (the hit-from-behind hazard). *playing-centre*: a helmet clash at the dot is voiced with no penalty, where the corpus now prices it as pre-drop contact and, under USA Hockey, head contact. *teamwork*: the thresholds for seeking help are narrower than `mental_game.md`'s current ones ("or someone else"; low mood lasting weeks; drinking to cope). Every Basics script puts "never your back" "near the boards" only.
  - **Playing principles (the two-voice audio, recorded from `podcast_style_b/detailed/v2/`):** minor price understatements for USA Hockey readers in *playing_without_the_puck* and *team_play_and_culture* (a hard check with no play on the puck ejects, Casebook Standard of Play Situation 17), and in *uk_rules* (third man in voiced as discretionary where the IIHF Situation Handbook 46.11 assesses a game misconduct).
  - **Conversation (NotebookLM; no transcripts exist, so these are inference from the exact uploaded bundles):** at risk in *time_and_space* and *zone_entries* (a turn away from pressure without "never your back" in open ice), *body_contact_and_battles* (two strides read as safe under USA Hockey), *uk_rules* (a willing fight read as no ejection outside the Elite League). The cheapest test is a transcription pass over those four, searching for the old wording.
  - Unverified, needs its source before anything is done: the Northern Ireland exception to "call 111" (*uk_rules*, *conditioning_and_recovery*), whose source is not on disk.
- **special_teams Overview prices a certain penalty as a chance.** (project-health 27 Dec 2026) "A puck over the glass, or flipped out to buy a whistle, can be a second penalty." Putting it out deliberately is a mandatory minor in all six books (USA Hockey 610(c), CARHA 75(b), Hockey Canada 10.1(ii), NHL and IIHF 63.2, PWHL 65.2); only the accidental half depends on the book. The body, facts, Common Mistakes and KT9 are right. Split the two acts without lengthening the Overview.
- **getting_started limits the insurance warning to England.** (project-health 27 Dec 2026) Key focus, Overview, the question list and KT8 say "in England you are insured only in sanctioned hockey" (or the same in other words), so a Scottish or Northern Irish listener hears that it does not apply to them. The 2026-27 NIHL, WNIHL and junior Rules of Competition all say IHUK insurance covers only what IHUK has "formally sanctioned or approved", and finding_more_ice already says Britain. Also the body's "ask whether it is EIH-sanctioned" and the Common Mistakes insurance clause. Keep the suspension-and-fine rule scoped to England Ice Hockey: that one is its own.

## 2. Factual errors and contradictions

- **special_teams KT9 bans icing at even strength.** (project-health 27 Dec 2026) "A man up or level, never" was meant for the moment a penalty expires (the body: "Never do it once an expiry leaves you level"). Voiced alone it tells a trapped 5-on-5 player never to ice it, against breakouts ("take the icing if you have to") and risk_management's checklist step 8. Simplest: go back to "a man up, never".
- **getting_started says registration closes on 31 January for everyone but U10.** (project-health 27 Dec 2026) Four sites. The quotation in the registration section stops just before the source's next sentence, "All other registrations are accepted year-round" (EIH R&R 10.4), and the WNIHL Rules of Competition 2026-27 still permit insurance-only registration after that date. A February beginner is told the door is shut. Scope it to league play and restore the sentence; have `rules-verifier` settle what "all other" covers first. Worth doing before 31 January.
- **getting_started says it will not guess the cost, but the page it cites prints the fees.** (project-health 27 Dec 2026) `sources/eih_web_get-involved_2026-10-22.txt` lists 2024-2025 membership fees. Body only: give three or four, dated, plus "club fees also apply", and say to ask for the current figure. `source-verifier` first.

## 3. Readability: heard aloud

- **getting_started, Key focus and KT2: "Arrive dressed" is the wrong instruction.** (project-health 27 Dec 2026) The body says to arrive early in order to get dressed. Delete "dressed" at both sites; it gets shorter.
- **getting_started never answers "is there body checking?" for Britain.** (project-health 27 Dec 2026) It only says to ask, while body_contact_and_battles' "If you play in Britain" has the age bands and leagues. Add one body sentence with those bands, keep "ask, and until you know, hit nobody" for the rest. Check the U12/U14 line in `sources/ihuk_junior_roc_layout.txt`.
- [Dropped under the 23 Nov bar: about 45 rule numbers that are still read digit by digit ("twenty-nine point one eight") are understandable aloud, and fixing them in content adds words. The late-fight shared line (goaltender :1181 = special_teams :437) reads clearly, and the remaining near-cap facts lines are dense but accurate.]

## 4. Readability: restatement and length

**Measure, then cut. Use a layer test, and keep the one copy a player meets in play.** W629 closed the page-by-page restatement rows.


## 5. Diagrams

- None open.

## 6. Sources and tooling

- **PWHL 2026-27, remainder.** The Sources trailers that cite the 2025-26 PDF record what was read and when, so they are accurate provenance and stay as they are. Re-point a trailer only when its rule is re-read in the new book. [The "summary layers built on the old rule" sweep is dropped under the 23 Nov bar: it is a speculative sweep with no named defect.]
- **Remove the `css-what` and `domutils` overrides in `site/package.json`** once an `svgo` release depends on `css-select@^7` (svgo 4.1.0 asks for css-select ^6, which wants css-what ^7 and domutils ^3). They close Dependabot alerts #43–45 and #48 and are silent pins until removed. Check with `npm view svgo@latest dependencies`. After removing them, confirm `npm audit` is clean and that `npm ls` resolves domutils ≥4.1.0 and css-what ≥8.1.0, because css-select 7's own ranges still allow vulnerable versions. (W656, W658)

## Owner-only actions

- **Go-ahead needed for three small control fixes (C12).** (project-health 27 Dec 2026) (1) CI has failed on `main` since fb1bc2eb because one case in `.claude/hooks/git-guard.test.sh`, `git rc`, uses an alias that exists only in the owner's own git config; the fix defines a test alias inside the suite. (2) CodeQL alert 5 (high, `py/bad-tag-filter`) on `scripts/check_callout_flow.py`: the script-stripping pattern misses a closing tag written `</script >`. It reads only our own built pages, so nothing is exposed. (3) `scripts/check_plan_rows.py` finds 0 rows and passes, because it only recognises `- [ ]` rows and this plan now uses plain bullets; it should count the bullets in the numbered sections and fail when it finds none.
- iVoox is live (confirmed 27 Dec 2026); iHeartRadio and Luminary were dropped by the owner on 24 Dec 2026. (W657)

[Dropped by the owner on 1 Dec 2026: W398 (3), W391 (3), W396 (1), Decision B, W377 (6), SG181, SG165. They can be recovered from the triage snapshot.]
