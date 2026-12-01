# W642: rink label floor on the remaining 22 modules, which completes it across the site

**Date:** 1 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished.

## Owner ruling
1 Dec 2026, "both, module by module": raise rink role and zone labels to about 11 px on a 320 px phone. W640 (zone_entries) and W641 (four modules) shipped as e5aac025 and ce5ac388. This wave covers every remaining half-sheet play diagram.

## Method
- Eight agents, each owning its modules outright. None ran `build-diagrams`: each rendered HEAD plus only its own modules into scratch, using build-diagrams' call shape including `onRelax`. The shared brief is in this session's scratchpad (`w642_brief.md`).
- Every module set then went to a fresh diagram-reviewer, which rendered HEAD and HEAD plus that set only (shared brief `w642_review_brief.md`). Every fix a reviewer asked for was applied and rendered by the author.
- The coordinator ran one full build after all agents finished, then a site-reviewer checked the built site.
- No change to rink.mjs, CSS or content.

## Result
- **153 of 154 half sheets are floored.** That is 96 in this wave, as one `labelFloor: true` per spec. The coordinator measured this on the build, and the gate confirmed 96 three ways: rendered sheets (57 → 153), flags in the specs (60 → 156), and the table below. Before this wave, 97 half sheets were unfloored, including the excluded map.
- **The only exclusion is `rink-map-end-zone`,** a `kind: 'rink'` vocabulary map drawn by rinkSvg, which the flag does not reach. It is a plan row: it needs a redesign.
- **Site review at 320 px:** every word label on all 27 diagram-hosting pages is 11.06 px, in light and dark. No page mixes sizes, except rink_map with the excluded map.

| Module set | Half sheets | Ambiguous labels, HEAD → now | Removed labels (W405) | Rewordings |
|---|---|---|---|---|
| goaltender | 10 | 0 → 0 | — | — |
| defensive_zone_coverage | 8 | 3 → 0 | dz-collapse-corner D "on the puck" | "puck carrier" → "carrier" (section :408) |
| faceoffs | 8 | 2 → 1 (clean-loss "to the near point"; margin better than HEAD) | "boards-side D" in BOTH alignment diagrams | — |
| playing_without_the_puck + puck_support_and_spacing | 14 | 11 → 2 (both at HEAD, both leadered) | defensive-zone-support D1 "carrier"; layer-not-converge F2 "layers" | — |
| body_contact_and_battles + risk_management + scanning_and_anticipation | 14 | 5 → 2 (both at HEAD, both leadered) | cross-ice F1 "seals D1"; never-both A1 "battles for it" | — |
| center, winger, defender, switching_positions, game_management | 13 | 2 → 1 (delayed-penalty "you": 0.3 ft, directly under its D on a leader, kept on review) | — | — |
| passing, time_and_space, puck_handling, shooting, practice, rules_primer, skating, on_ice_communication | 18 | 4 → 0 | — | — |
| rink_map_and_glossary (play specs only) | 11 | 0 → 0 | — | — |

**Every removal was judged by a fresh reviewer.** Each one either sat nearest the wrong player at the floor size with no placement available, or had already done so at HEAD (never-both). In every case the caption, the describe or the owning prose carries what it said, and each reviewer checked every host page. The faceoffs reviewer tested the alternatives: "boards D" is a term the corpus never uses and found no safe slot, and a per-label 2.8 ft opt-out still favoured the right player by only 1.5 ft.

## Reviewer-driven fixes after the first pass
- **rink_map:**
  - "the half-wall" ran along the stretch rink_map.md says is NOT the half-wall. It now sits level with the dot.
  - "goalmouth" hid the box it defines (found by the site reviewer). It now sits in front of the box. ⚠️ This last fix was looked at after the change only by the coordinator and the commit gate, not by a fresh diagram-reviewer. Both found the whole box visible and the word reading as the box's name. It sits on ice other pages call the low slot, with no leader, so a reader check is still wanted (plan row).
- **goaltender:** rim-stop "kill it" had a hash-mark tick in front of it.
- **center:** out-of-the-middle "first" sat on the puck.
- **defensive_zone_coverage:**
  - walk-down-man had a two-label stack and a 0.7 ft margin;
  - both collapse frames had "the goalmouth" under the opposition forward.
- **time_and_space:** attack-the-seam had a new wrong-player read, which the author's metric missed.
- **rules_primer:** icing — the label nicked the faceoff-dot box.
- **passing:** lead-the-receiver — the puck sat on "you".

## A known blind spot in the agents' metric
- **What it is:** every agent measured ownership as label box to glyph centre minus a fixed 2.9 ft radius. A defender triangle reaches about 4 ft toward its corners, so labels near a D are under-measured.
- **What it caused:** attack-the-seam passed the author's check and was caught by its reviewer, who looked at the pictures.
- **How it was covered:** the final reviewer was told about the blind spot and measured labels near triangles with real extents.

## Gates (on the final build, after the last edit)
- **Full `npm run build`:** exit 0. dist/sw.js is dated 21:53:55, after the last source edit (the goalmouth fix).
- **Mechanical checks:**
  - check_links 0, check_facts 0, check_absolutes 0, check_geometry 0, check_secrets 0, check_zones 0, check_leaders 0;
  - check-arrivals: 0 hard, 8 advisory (unchanged).
- **check_label_paint:** 494 lines, against 487 at the start of this wave. It counts each line of a two-line label separately. **`--severe` is 2, the same two as HEAD.**
- **Faceoff-spot knockouts:** exactly two, entry-delay-curl and oz-cycle-rim, the same as HEAD. None in this wave.
- **placeLabels warnings:** the same two route-tag touches as W641, both reviewed.
- **diagrams.json is unmodified,** so no caption, describe or title changed. Every reviewer confirmed this per module.

## Reviews (each by a fresh agent, never the author)

| Reviewer | Scope | Result |
|---|---|---|
| diagram-reviewer ×8 | one per module set (above) | Every set ends at "ship" after its fixes. 0 critical. The one major (rink_map half-wall) is fixed. |
| site-reviewer | built site, 27 pages and getting_started; 320 and 1440; light and dark; 112 loads; ~65 diagrams by eye | 0 critical, 0 major. Every word label is 11.06 px. Captions align at 1440. No wrong-player read found. Console clean. Minor: goalmouth (fixed); region overhangs, small line crossings, 6 px triangle tokens and the 6.72 px excluded map are all plan rows. |

## Dimension coverage

| # | Dimension | Checked? | By whom | Notes / why out of scope |
|---|---|---|---|---|
| D1–D6 | Rules, citations, provenance, negatives | Out of scope | — | No content/ change |
| D7 | Cardinal rule | Out of scope | — | Labels only; the one rewording uses the section's own word |
| D8 | Numeric ownership | Out of scope | — | None |
| D9–D10 | Summary and facts layers | Out of scope | — | No content/ change |
| D11 | Reader safety | Out of scope | — | Label size and placement only |
| D12 | Read-aloud | Out of scope | — | Labels are aria-hidden; diagrams.json is unchanged |
| D13 | Folklore | Out of scope | — | None |
| D14 | Terminology, cross-links | Yes | 8 diagram-reviewers | Every removal and rewording checked against its caption, describe and every host page; rink_map regions checked against rink_map.md |
| D15 | Rendered site | Yes | 8 diagram-reviewers, site-reviewer | 288 px DPR 2 and 400 px DPR 1 per diagram; built site at 320 and 1440, light and dark |

## What this method could not have found
- **Devices and fonts.** Every width and ownership figure uses macOS metrics. There was no Android or Windows font and no real phone.
- **Readers.** Whether readers follow a thin leader rather than nearness. The remaining ambiguous labels (6, all present at HEAD or tied) rely on their leaders. Whether an unlabelled player (the boards-side D, the defensive-zone carrier, F2 "layers") is understood by elimination.
- **Unviewed diagrams.** The site reviewer looked at about 65 of the 235 floored instances by eye. Every diagram was viewed by its own module reviewer.
- **Refused hints.** No checker reports a refused labelHint, so a later rink.mjs change could silently move tight labels. This is already a plan row.
